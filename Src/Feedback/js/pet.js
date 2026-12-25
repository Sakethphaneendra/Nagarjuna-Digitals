/*
 * Leo, the shop's mascot, as a puppet. His parts (assets/pet/leo-parts.webp, cut by
 * tools/leo-parts.js) are drawn on one canvas; eyes, mouth and props are drawn as shapes.
 * Every joint is a spring that chases a target, so one gesture always flows into the next.
 * A script only sets targets over time. With "reduce motion" on he changes pose, nothing more.
 * All sizes are in the units of the original 700 × 600 drawing.
 *
 * Used twice: on the feedback page, and on the homepage (leo.js), where `onStep` moves him
 * through the page and tells this file how fast he goes, which way he faces and if he is in the air.
 */
(function (root) {
  const ND = (root.ND = root.ND || {});
  const SHEET = new URL("../assets/pet/leo-parts.webp" + new URL(document.currentScript.src).search, document.currentScript.src).href;

  // name: [x, y on the sheet, width, height, x, y in the drawing]
  const PARTS = {
    body: [0, 0, 486, 462, 108, 86],
    face: [488, 0, 406, 250, 150, 154],
    ear: [488, 252, 164, 190, 146, 44],
    leg: [654, 252, 150, 164, 198, 436],
    arm: [806, 252, 92, 172, -46, -46], // from the shoulder, hanging down
    thumb: [488, 444, 112, 150, -52, -99], // from the middle of the fist
  };
  const AREA = { x: -210, y: -230, w: 1120, h: 870 }; // what the canvas covers (same in styles.css)
  const MID = 351;
  const ROUND = 233; // how far his body reaches from the middle
  const FACE = { x: MID - ROUND, y: 96, w: ROUND * 2, h: 340 }; // the part of him the face is painted in
  const GROUND = 594;
  const INK = "#0b1533";
  const GRAVITY = 2600;

  // joint: [resting value, speed, damping (1 = no bounce)]
  const JOINTS = {
    yaw: [0, 9.5, 0.8], rot: [0, 9, 0.5], turn: [0, 9, 0.75], nod: [0, 9, 0.75], sq: [0, 21, 0.42],
    earL: [0, 15, 0.42], earR: [0, 15, 0.42],
    armL: [45, 11, 0.55], lenL: [1, 12, 0.7], sxL: [0, 11, 0.8], syL: [0, 11, 0.8], frontL: [0, 16, 1],
    armR: [45, 11, 0.55], lenR: [1, 12, 0.7], sxR: [0, 11, 0.8], syR: [0, 11, 0.8], frontR: [0, 16, 1],
    openL: [1, 26, 0.85], openR: [1, 26, 0.85], bow: [0.9, 20, 1], lid: [0, 14, 0.9], tilt: [0, 12, 0.9],
    lookX: [0, 20, 0.85], lookY: [0, 20, 0.85], pupil: [1, 15, 0.5],
    wide: [27, 18, 0.6], jaw: [0.9, 18, 0.6], smile: [1, 14, 0.75],
    heart: [0, 15, 0.42], shades: [0, 10, 0.6], brow: [0, 12, 1], tear: [0, 5, 1],
    board: [0, 13, 0.58], check1: [0, 11, 0.9], check2: [0, 11, 0.9], check3: [0, 11, 0.9],
    thumb: [0, 17, 0.48], ask: [0, 13, 0.45], rays: [0, 15, 0.45],
  };
  const REST = Object.fromEntries(Object.entries(JOINTS).map(([name, [value]]) => [name, value]));

  // Arm positions, used for either side
  const arm = (side, [angle, len = 1, x = 0, y = 0, front = 0]) =>
    ({ [`arm${side}`]: angle, [`len${side}`]: len, [`sx${side}`]: x, [`sy${side}`]: y, [`front${side}`]: front });
  const DOWN = [45], UP = [138, 1.25, -12, -36], CHIN = [-126, 1.12, 98, 36, 1], CHEST = [-141, 1.08, 104, 104, 1],
    BELLY = [-66, 0.95, 26, 46, 1], HOLD = [74, 1.16], THUMB = [112, 1.15, -8, -14];

  const LAUGH = { openL: 0, openR: 0, bow: 1, jaw: 1.15, wide: 30, smile: 1 };
  const SAD = { board: 0, openL: 1, openR: 1, lid: 0.16, tilt: 0.3, jaw: 0, wide: 19, smile: -1, brow: 1, earL: 62, earR: 62, pupil: 1.12, nod: 0.35, lookY: -0.15, tear: 1, ...arm("L", CHEST), ...arm("R", CHEST) };
  const PONDER = { jaw: 0, wide: 15, smile: -0.7, lookX: 0.5, lookY: -0.85, turn: 0.25, nod: -0.25, rot: 4, ask: 1, earL: -6, earR: 14, ...arm("R", CHIN) };

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (t) => t * t * (3 - 2 * t);
  const RAD = Math.PI / 180;
  const any = (list) => list[Math.floor(Math.random() * list.length)];

  ND.createPet = function createPet({ onStep = null, watch = null } = {}) {
    const make = (tag, name) => Object.assign(document.createElement(tag), { className: name });
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const canvas = make("canvas", "pet__canvas");
    const element = make("div", "pet");
    element.setAttribute("aria-hidden", "true");
    element.append(canvas);
    if (!onStep) {
      const tap = make("div", "pet__tap");
      tap.addEventListener("pointerdown", () => tickle());
      element.append(tap);
    }
    const screen = canvas.getContext("2d");
    const mask = document.createElement("canvas"); // the flat face, before it is wrapped round his body
    const maskCtx = mask.getContext("2d");
    let ctx = screen;
    let wears = null; // festival clothes: { on, shapes }
    let world = null, flight = 0; // what onStep said, and how much he is off the ground (0 to 1)

    const now = { ...REST }; // where every joint is,
    const speed = Object.fromEntries(Object.keys(REST).map((name) => [name, 0])); // how fast it moves
    let aim = { ...REST }; // and where it should go
    let mood = {}; // what he returns to after a gesture
    let queue = []; // the rest of the running script: [time, step]
    let clock = 0, scriptTime = 0, nextFidget = 3, fidgets = [];
    let height = 0, rise = 0, crouch = 0, jumpTo = 0; // jumping
    let walk = null, stride = 0, gait = 0, place = 0; // walking
    let swing = 0, swingAim = 0, swingSide = "R"; // waving
    let shake = 0; // giggling
    let blinkAt = 1.5, blinkT = 9;
    let glance = { x: 0, y: 0, until: 0 };
    let pointer = null;
    let bits = []; // confetti and hearts
    let taps = 0;

    /* ---------- Picture: parts are resized once, so each frame only moves them ---------- */

    const sheet = new Image();
    let parts = null, scale = 0;
    let detail = 1, pace60 = 1 / 60, counted = 0; // weak phones: fewer pixels, same smooth movement
    let loaded = false; // the size is known before the picture has arrived; cutting it then gives empty parts
    const ready = new Promise((resolve) => { sheet.onload = () => { loaded = true; resolve(true); }; sheet.onerror = () => resolve(false); });
    sheet.src = SHEET;

    function fit() {
      const unit = element.clientHeight / 600;
      if (!unit || !loaded) return;
      const size = Math.min(unit * Math.min(devicePixelRatio || 1, 2), 1.2) * detail;
      if (size === scale) return;
      scale = size;
      canvas.width = Math.round(AREA.w * scale);
      canvas.height = Math.round(AREA.h * scale);
      mask.width = Math.ceil(FACE.w * scale);
      mask.height = Math.ceil(FACE.h * scale);
      parts = Object.fromEntries(Object.entries(PARTS).map(([name, [sx, sy, w, hgt]]) => {
        const part = document.createElement("canvas");
        part.width = Math.ceil(w * scale);
        part.height = Math.ceil(hgt * scale);
        const c = part.getContext("2d");
        c.imageSmoothingQuality = "high";
        c.drawImage(sheet, sx, sy, w, hgt, 0, 0, part.width, part.height);
        return [name, part];
      }));
      draw();
    }
    const stamp = (name) => { const [, , w, hgt, x, y] = PARTS[name]; ctx.drawImage(parts[name], x, y, w, hgt); };

    /* ---------- Movement ---------- */

    const set = (targets) => Object.assign(aim, targets);
    const hop = (high = 70) => { if (!height && !jumpTo) { jumpTo = high; crouch = 0.12; } };
    const blink = () => { blinkT = 0; };
    const wave = (side, on) => { if (on) swingSide = side; swingAim = on ? 1 : 0; };

    function burst(kind, count) {
      for (let i = 0; i < count; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.6, v = 420 + Math.random() * 420;
        bits.push({
          kind, x: MID + Math.cos(a) * 170, y: 250 + Math.sin(a) * 130, vx: Math.cos(a) * v * 0.75, vy: Math.sin(a) * v,
          turn: Math.random() * 6, spin: (Math.random() - 0.5) * 9, size: 0.7 + Math.random() * 0.6, age: 0, life: 1.3 + Math.random() * 0.5,
          color: any(["#1677ff", "#7cc3ff", "#ffcb2e", "#ff4d4f"]),
        });
      }
    }
    function dust(force) {
      for (let i = 0; i < 9; i++) {
        const dir = i % 2 ? 1 : -1;
        bits.push({ kind: "dust", x: MID + dir * (60 + Math.random() * 60), y: GROUND - 6, vx: dir * (160 + Math.random() * 260) * force, vy: -30 - Math.random() * 110 * force,
          turn: 0, spin: 0, size: (0.6 + Math.random() * 0.9) * (0.6 + force * 0.5), age: 0, life: 0.4 + Math.random() * 0.3, color: "#fff" });
      }
    }

    /** Runs steps [[seconds, fn or targets], …], then goes back to the mood. */
    function play(steps, length) {
      scriptTime = 0;
      wave("R", false);
      shake = 0;
      aim = { ...REST, ...mood };
      if (reduceMotion.matches) { // the pose, without the acting
        const first = steps.find(([, step]) => typeof step === "object");
        if (first) set(first[1]);
        queue = [];
        return still();
      }
      queue = [...steps.map(([t, step]) => [t, typeof step === "function" ? step : () => set(step)]), [length, () => { aim = { ...REST, ...mood }; wave("R", false); shake = 0; }]];
      nextFidget = clock + length + 1.5 + Math.random() * 2;
      wake();
    }

    function be(newMood, newFidgets = []) {
      mood = newMood;
      fidgets = newFidgets;
      nextFidget = clock + 2.5 + Math.random() * 2;
    }

    // Small things he does by himself while he waits
    const FIDGETS = {
      look: () => play([[0, { turn: -0.6, lookX: -0.8, rot: -2 }], [0.9, { turn: 0.6, lookX: 0.8, rot: 2 }], [0.95, blink]], 1.9),
      twitch: () => play([[0, { earR: 22 }], [0.12, { earR: -8 }], [0.26, { earR: 14 }], [0.4, { earR: 0 }]], 0.6),
      tilt: () => play([[0, { rot: 6, turn: 0.2, earL: -8, earR: 10, lookY: -0.1 }], [0.5, blink]], 1.7),
      options: () => play([[0, { nod: 0.7, lookY: 0.9, lookX: -0.5 }], [0.6, { lookX: 0.5 }], [1.2, { nod: 0, lookY: 0, lookX: 0 }], [1.25, blink], [1.35, { smile: 1, jaw: 1 }]], 1.9),
      bounce: () => play([[0, () => hop(26)], [0, { ...arm("L", [66]), ...arm("R", [66]) }]], 0.7),
      hello: () => play([[0, { ...arm("R", UP), rot: -4, turn: 0.1 }], [0.25, () => wave("R", true)], [1.5, { openR: 0 }], [1.8, { openR: 1 }]], 2.1),
      read: () => play([[0, { nod: 0.4, turn: -0.65, lookX: -0.9, lookY: 0.8, jaw: 0.25 }], [0.7, { lookY: 1 }], [1.3, { nod: 0, turn: 0, lookX: 0, lookY: 0, jaw: 0.9 }], [1.35, blink]], 1.9),
      shine: () => play([[0, { openR: 0, rot: 4 }], [0.05, () => hop(20)]], 0.8),
      sigh: () => play([[0, { nod: 0.7, lookY: 0.7, earL: 74, earR: 74 }], [1.2, { nod: 0.2, lookY: -0.3 }], [1.3, blink]], 2.4),
    };

    const REACTIONS = {
      jump: () => play([
        [0, { heart: 1, jaw: 1.15, wide: 30, rays: 1, ...arm("L", UP), ...arm("R", UP), earL: -8, earR: -8 }],
        [0, () => hop(95)], [0.14, () => burst("heart", 7)], [0.8, () => hop(40)],
      ], 1.5),
      wink: () => play([
        [0, { openR: 0, rot: 5, turn: -0.12, jaw: 1, ...arm("R", THUMB), thumb: 1, rays: 1 }], [0, () => hop(34)],
      ], 1.5),
      think: () => play([[0, PONDER], [0.55, blink]], 1.6),
      sorry: () => play([[0, SAD], [0.1, () => { shake = 0.5; }], [0.5, () => { shake = 0; }]], 1.6),
      cool: () => play([
        [0, { shades: 1, jaw: 0.35, wide: 26, rot: -5, nod: -0.15, ...arm("R", THUMB), thumb: 1 }], [0.35, () => hop(46)], [0.6, () => burst("paper", 10)],
      ], 1.6),
    };

    function tickle() {
      if (walk || !parts) return;
      const sad = mood.tear;
      const turns = [
        () => play([[0, { ...LAUGH, rot: -3, rays: 1, ...arm("L", BELLY), ...arm("R", BELLY) }], [0, () => { hop(30); shake = 1; }]], 1.3),
        () => play([[0, { pupil: 1.18, openL: 1.06, openR: 1.06, jaw: 0.55, wide: 9, ...arm("L", [80]), ...arm("R", [80]) }], [0, () => hop(80)], [0.75, LAUGH]], 1.6),
        () => play([[0, { heart: 1, jaw: 1.1, rot: 4 }], [0, () => { hop(50); burst("heart", 6); }]], 1.6),
      ];
      if (sad) play([[0, { ...SAD, tear: 0, brow: 0, smile: 0.9, jaw: 0.5, wide: 24, earL: 18, earR: 18, tilt: 0, lid: 0 }], [0.05, blink]], 1.8);
      else turns[taps++ % turns.length]();
    }

    /* ---------- One step in time ---------- */

    function advance(dt) {
      clock += dt;
      scriptTime += dt;
      world = onStep ? onStep(dt) : null;
      while (queue.length && queue[0][0] <= scriptTime) queue.shift()[1]();

      // walking: a steady pace that slows down before he stops
      let pace = 0;
      if (walk) {
        walk.t = Math.min(1, walk.t + dt / walk.time);
        const t = walk.t, along = t < 0.72 ? t * 1.18 : 0.8496 + 0.1504 * (1 - (1 - (t - 0.72) / 0.28) ** 2.2);
        const next = walk.from * (1 - along);
        pace = Math.abs(next - place) / dt;
        place = next;
        if (t === 1) { const { done } = walk; walk = null; place = 0; done(); }
      }
      if (world) pace = world.pace;
      stride += (clamp(pace / 420) - stride) * Math.min(1, dt * 12);
      gait += (pace / (world ? 104 + pace * 0.11 : 88)) * dt * Math.PI;

      // jumping: crouch, fly, land
      if (jumpTo && !height) {
        crouch += dt;
        if (crouch > 0.23) { rise = Math.sqrt(2 * GRAVITY * jumpTo); height = 0.01; crouch = 0; jumpTo = 0; }
      }
      if (height) {
        rise -= GRAVITY * dt;
        height += rise * dt;
        if (height <= 0) { speed.sq += -rise * 0.0037; height = 0; rise = 0; }
      }

      // where he looks: at the pointer when it moves, else wherever the script or his mood says
      const target = { ...aim };
      if (pointer && clock < pointer.until && !world?.busy) {
        const box = element.getBoundingClientRect();
        const x = clamp((pointer.x - box.left - box.width / 2) / (box.width * 0.75), -1, 1);
        const y = clamp((pointer.y - box.top - box.height * 0.45) / (box.height * 0.8), -1, 1);
        target.lookX = x; target.lookY = y;
        target.turn += x * 0.55; target.nod += y * 0.45;
      } else if (!queue.length && !world?.busy) {
        if (clock > glance.until) glance = { x: any([0, 0, 0, -0.35, 0.35]), y: any([0, 0, 0.3]), until: clock + 1 + Math.random() * 2.2 };
        target.lookX += glance.x; target.lookY += glance.y; target.turn += glance.x * 0.3;
      }

      // ears and arms trail behind the body
      const lift = world?.air ? world.lift : clamp(rise / 700, -1, 1), lag = clamp(speed.rot * 0.06, -8, 8);
      target.sq = jumpTo || world?.crouch ? 0.14 : height || world?.air ? -Math.abs(lift) * 0.06 : 0;
      if (world) { target.yaw += world.yaw; target.rot += world.rot; }
      flight += ((world?.air ? 1 : 0) - flight) * Math.min(1, dt * 16);
      target.earL += lift * 17 + lag; target.earR += lift * 17 - lag;
      target.armL += -lift * 22 * (1 - target.frontL); target.armR += -lift * 22 * (1 - target.frontR);
      if (stride > 0.02) {
        const s = Math.sin(gait);
        target.armL += s * 24 * stride; target.armR -= s * 24 * stride;
        target.earL += Math.abs(s) * 9 * stride; target.earR += Math.abs(s) * 9 * stride;
      }
      swing += (swingAim - swing) * Math.min(1, dt * 9);
      target[`arm${swingSide}`] += Math.sin(clock * 12.5) * 24 * swing;

      for (let left = dt; left > 1e-5;) { // small steps keep the springs steady at any frame rate
        const step = Math.min(left, 1 / 120);
        left -= step;
        for (const name in JOINTS) {
          const [, w, damping] = JOINTS[name];
          speed[name] += ((target[name] - now[name]) * w * w - 2 * damping * w * speed[name]) * step;
          now[name] += speed[name] * step;
        }
      }

      blinkT += dt;
      if (clock > blinkAt) { blink(); blinkAt = clock + (Math.random() < 0.18 ? 0.28 : 2 + Math.random() * 3.2); }
      if (!queue.length && !walk && !world?.busy && fidgets.length && clock > nextFidget && !(pointer && clock < pointer.until)) FIDGETS[any(fidgets)]();

      bits = bits.filter((b) => (b.age += dt) < b.life);
      for (const b of bits) {
        const drag = Math.exp(-dt * (b.kind === "paper" ? 1.7 : b.kind === "heart" ? 2.6 : 5));
        b.vx *= drag; b.vy = b.vy * drag + { heart: -60, paper: 760, dust: -40 }[b.kind] * dt;
        b.x += b.vx * dt; b.y += b.vy * dt; b.turn += b.spin * dt;
      }
    }

    /* ---------- Drawing ---------- */

    const mirrored = (right, paint) => { ctx.save(); if (right) { ctx.translate(2 * MID, 0); ctx.scale(-1, 1); } paint(); ctx.restore(); };
    const around = (x, y, angle, sx = 1, sy = sx) => { ctx.translate(x, y); ctx.rotate(angle * RAD); ctx.scale(sx, sy); ctx.translate(-x, -y); };
    const stroke = (color, width) => { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = ctx.lineJoin = "round"; ctx.stroke(); };
    const dot = (x, y, rx, ry = rx) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); };

    const facing = () => Math.sin(now.yaw * RAD); // -1 left, 1 right
    /** How much an arm is on the side we see when he is turned: 0 to 1 */
    const near = (side) => ease(clamp((facing() * (side === "L" ? 1 : -1) - 0.25) / 0.4));

    function shoulder(side) {
      const s = Math.abs(facing()), c = Math.cos(now.yaw * RAD), raw = now[`arm${side}`];
      const a = raw * (raw > 0 ? 1 - 0.78 * s * clamp((130 - raw) / 60) : 1) * RAD, len = now[`len${side}`];
      const x = 154.6 + (MID - 154.6) * (1 - c) + now[`sx${side}`], y = 383 + now[`sy${side}`];
      return { x, y, a, len, pawX: x - Math.sin(a) * 80 * len, pawY: y + Math.cos(a) * 80 * len };
    }
    function drawArm(side, front) {
      const alpha = front ? Math.max(clamp(now[`front${side}`]), near(side)) : 1;
      if (alpha < 0.01) return;
      const s = shoulder(side);
      mirrored(side === "R", () => {
        if (front) { // a soft shadow where the paw rests on him
          ctx.globalCompositeOperation = "source-atop";
          ctx.globalAlpha = alpha * 0.2;
          ctx.strokeStyle = "#04245f"; ctx.lineCap = "round";
          for (const width of [84, 92, 100]) { ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(s.x, s.y + 7); ctx.lineTo(s.pawX, s.pawY + 7); ctx.stroke(); }
          ctx.globalCompositeOperation = "source-over";
        }
        ctx.globalAlpha = alpha;
        ctx.translate(s.x, s.y); ctx.rotate(s.a); ctx.scale(1, s.len);
        stamp("arm");
      });
    }

    function heartPath(x, y, r) {
      ctx.beginPath();
      ctx.moveTo(x, y + r);
      ctx.bezierCurveTo(x - r * 1.7, y - r * 0.15, x - r * 0.95, y - r * 1.25, x, y - r * 0.42);
      ctx.bezierCurveTo(x + r * 0.95, y - r * 1.25, x + r * 1.7, y - r * 0.15, x, y + r);
    }

    function drawEye(cx, cy, rx, ry, open, shut, baseX, shineX, side) {
      const o = clamp(open * (1 - shut), 0, 1.1);
      const bow = mix(now.bow, mix(-0.5, 0.9, clamp(o * 1.6)), clamp(open) * clamp(shut * 3)); // laughing eyes curve up, a blink curves down
      const top = [], bottom = [];
      const lidY = cy - ry + clamp(now.lid) * 2 * ry;
      for (let i = 0; i <= 14; i++) {
        const t = Math.PI * (1 - i / 14), c = Math.cos(t), s = Math.sin(t);
        const shutX = cx + rx * 0.66 * c, shutY = cy + 10 - bow * 27 * s;
        const x = mix(shutX, cx + rx * c, o);
        top.push([x, Math.max(mix(shutY, cy - ry * s, o), Math.min(mix(shutY, lidY + c * side * now.tilt * 40, o), mix(shutY, cy + ry * s, o)))]);
        bottom.push([x, mix(shutY, cy + ry * s, o)]);
      }
      const trace = (points, from) => points.forEach(([x, y], i) => (i || !from ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      if (o > 0.03) {
        ctx.save();
        ctx.beginPath(); trace(top, true); trace(bottom.slice().reverse(), false); ctx.closePath();
        const white = ctx.createRadialGradient(cx - 8, cy - 16, ry * 0.3, cx, cy, ry * 1.06);
        white.addColorStop(0, "#ffffff"); white.addColorStop(0.72, "#f3f4f8"); white.addColorStop(1, "#ccd4e4");
        ctx.fillStyle = white; ctx.fill();
        stroke("rgb(38 104 205 / 0.5)", 3);
        ctx.clip();
        const px = cx + baseX + now.lookX * 19, py = cy - 1 + now.lookY * 19;
        const p = now.pupil * clamp(1 - now.heart, 0, 1.2);
        if (p > 0.02) {
          const dark = ctx.createRadialGradient(px - 14, py - 30, 4, px, py, 50 * p);
          dark.addColorStop(0, "#39425f"); dark.addColorStop(0.4, "#0d1430"); dark.addColorStop(1, "#040819");
          dot(px, py, 44 * p, 48.5 * p); ctx.fillStyle = dark; ctx.fill();
          dot(px + shineX * p, py - 28 * p, 10.5 * p, 10 * p); ctx.fillStyle = "rgb(226 231 241 / 0.92)"; ctx.fill();
          if (now.tear > 0.02) { dot(px + 17, py + 23, 8 * now.tear); ctx.fillStyle = "rgb(170 190 225 / 0.6)"; ctx.fill(); }
        }
        if (now.heart > 0.02) {
          const r = 47 * Math.max(0, now.heart) * (1 + Math.sin(clock * 9) * 0.05);
          heartPath(cx + baseX * 0.35, cy + 2, r); ctx.fillStyle = "#f2333d"; ctx.fill();
          dot(cx + baseX * 0.35 - r * 0.45, cy - r * 0.42, r * 0.16, r * 0.11); ctx.fillStyle = "rgb(255 255 255 / 0.75)"; ctx.fill();
        }
        ctx.restore();
      }
      const line = clamp(1 - o / 0.4);
      if (line > 0) { ctx.beginPath(); trace(top, true); ctx.globalAlpha = line; stroke(INK, 10); ctx.globalAlpha = 1; }
    }

    function drawMouth() {
      const cx = 354, cy = 299, up = clamp((now.smile + 1) / 2), w = Math.max(5, now.wide);
      const cornerY = cy + mix(13, 1, up), dipY = cy + mix(-3, 12, up), depth = clamp(now.jaw, 0, 1.4) * 37;
      if (depth > 1.5) {
        const jaw = () => {
          ctx.beginPath();
          ctx.moveTo(cx - w * 0.8, cy + 4);
          ctx.quadraticCurveTo(cx - w * 0.4, dipY, cx, cy);
          ctx.quadraticCurveTo(cx + w * 0.4, dipY, cx + w * 0.8, cy + 4);
          ctx.bezierCurveTo(cx + w * 0.82, cy + depth * 0.7, cx + w * 0.45, cy + depth, cx, cy + depth);
          ctx.bezierCurveTo(cx - w * 0.45, cy + depth, cx - w * 0.82, cy + depth * 0.7, cx - w * 0.8, cy + 4);
        };
        ctx.save();
        jaw(); ctx.fillStyle = INK; ctx.fill(); stroke(INK, 4);
        ctx.clip();
        dot(cx, cy + depth + 1, w * 0.66, depth * 0.48); ctx.fillStyle = "#ee444b"; ctx.fill();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.moveTo(cx - w, cornerY);
      ctx.quadraticCurveTo(cx - w * 0.55, dipY, cx, cy - 1);
      ctx.quadraticCurveTo(cx + w * 0.55, dipY, cx + w, cornerY);
      ctx.moveTo(cx, cy); ctx.lineTo(cx, 284);
      stroke(INK, 5.4);
      dot(cx, 278, 15.5, 9.8); ctx.fillStyle = INK; ctx.fill();
      dot(cx - 3, 273.5, 6, 2.2); ctx.fillStyle = "rgb(150 165 200 / 0.6)"; ctx.fill();
    }

    function drawShades() {
      const g = now.shades;
      if (g < 0.02) return;
      ctx.save();
      ctx.globalAlpha = clamp(g * 1.6);
      ctx.translate(0, (1 - g) * -150);
      for (const [x, flip] of [[250, 1], [456, -1]]) {
        ctx.save(); ctx.translate(x, 254); ctx.scale(flip, 1);
        ctx.beginPath(); ctx.moveTo(-84, -52); ctx.lineTo(80, -46); ctx.quadraticCurveTo(80, 58, 6, 62); ctx.quadraticCurveTo(-74, 62, -84, -52); ctx.closePath();
        const glass = ctx.createLinearGradient(0, -52, 0, 62);
        glass.addColorStop(0, "#2a3350"); glass.addColorStop(0.5, "#0c1229"); glass.addColorStop(1, "#04060f");
        ctx.fillStyle = glass; ctx.fill(); stroke("#070b1a", 9);
        ctx.restore();
        ctx.beginPath(); ctx.moveTo(x - 46, 228); ctx.lineTo(x - 26, 268); stroke("rgb(255 255 255 / 0.2)", 11);
      }
      ctx.beginPath(); ctx.moveTo(326, 212); ctx.quadraticCurveTo(353, 200, 380, 212); stroke("#070b1a", 13);
      ctx.restore();
    }

    function drawBoard() {
      const b = now.board;
      if (b < 0.02) return;
      const paw = shoulder("L");
      ctx.save();
      ctx.translate(paw.pawX + 4, paw.pawY); ctx.rotate((-13 + (1 - b) * -40) * RAD); ctx.scale(b, b);
      ctx.translate(-10, -112); // the paw holds the left edge
      const wood = ctx.createLinearGradient(0, 0, 150, 190);
      wood.addColorStop(0, "#c0733c"); wood.addColorStop(1, "#8f4c22");
      ctx.beginPath(); ctx.roundRect(0, 0, 150, 190, 13); ctx.fillStyle = wood; ctx.fill();
      ctx.beginPath(); ctx.roundRect(10, 13, 130, 166, 6); ctx.fillStyle = "#fbfcff"; ctx.fill();
      ctx.beginPath(); ctx.roundRect(42, -8, 66, 30, 8); ctx.fillStyle = "#2c3550"; ctx.fill();
      dot(75, -8, 12); ctx.fill(); dot(75, -9, 4.5); ctx.fillStyle = "#8b94ad"; ctx.fill();
      [now.check1, now.check2, now.check3].forEach((c, i) => {
        const y = 42 + i * 43;
        ctx.beginPath(); ctx.roundRect(23, y, 25, 25, 5); stroke("#6d7896", 4);
        ctx.beginPath(); ctx.moveTo(63, y + 8); ctx.lineTo(125, y + 8); ctx.moveTo(63, y + 19); ctx.lineTo(108, y + 19); stroke("#c3cbdc", 5);
        const t = clamp(c);
        if (t > 0.02) { // the tick is written, not switched on
          const one = clamp(t / 0.35), two = clamp((t - 0.35) / 0.65);
          ctx.beginPath(); ctx.moveTo(27, y + 11); ctx.lineTo(27 + 9 * one, y + 11 + 10 * one);
          if (two) ctx.lineTo(36 + 20 * two, y + 21 - 27 * two);
          stroke("#1677ff", 7);
        }
      });
      ctx.restore();
      ctx.save(); // his paw, round the edge
      ctx.translate(paw.pawX - 6, paw.pawY + 4); ctx.rotate(24 * RAD); ctx.scale(0.8 * clamp(b, 0, 1.1), 0.5 * clamp(b, 0, 1.1));
      ctx.translate(0, -40);
      stamp("arm");
      ctx.restore();
    }

    function draw() {
      if (!parts) return;
      const move = reduceMotion.matches ? 0 : 1;
      const breath = Math.sin(clock * 1.95) * move, drift = Math.sin(clock * 0.83) * move;
      const yaw = now.yaw * RAD, away = Math.sin(yaw), c = Math.cos(yaw), side = Math.abs(away);
      const step = Math.sin(gait), jitter = Math.sin(clock * 38) * shake;
      const shut = blinkT < 0.07 ? blinkT / 0.07 : blinkT < 0.1 ? 1 : blinkT < 0.25 ? 1 - ease((blinkT - 0.1) / 0.15) : 0;
      const bob = Math.abs(step) * 11 * stride;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(scale, 0, 0, scale, -AREA.x * scale, -AREA.y * scale);
      canvas.style.transform = place ? `translate3d(${(place * element.clientHeight) / 600}px, 0, 0)` : "";

      const far = clamp(1 - height / 260, 0.45, 1) * (1 - flight * 0.98); // his shadow shrinks when he jumps
      ctx.save();
      ctx.translate(MID, GROUND + 1); ctx.scale(190 * far * (1 + now.sq * 0.6) * (1 - side * 0.25) + 0.01, 19 * far + 0.01);
      const shade = ctx.createRadialGradient(0, 0, 0.1, 0, 0, 1);
      shade.addColorStop(0, `rgb(10 26 63 / ${(world ? 0.5 : 0.36) * far})`); shade.addColorStop(1, "rgb(10 26 63 / 0)");
      ctx.fillStyle = shade; ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();

      ctx.save();
      ctx.translate(jitter * 2, -height);
      if (world?.spin) { ctx.translate(0, -78 * Math.abs(Math.sin((world.spin * RAD) / 2))); around(MID, 330, world.spin); } // a somersault

      const air = Math.max(clamp(height / 40), flight), order = away < 0 ? [false, true] : [true, false], ahead = away < 0 || now.turn < -0.3 ? -1 : 1;
      for (const right of order) { // the far leg first
        const s = right ? -step : step;
        const up = Math.max(0, s) * 24 * stride;
        mirrored(right, () => {
          ctx.translate(78 * (1 - c) - Math.cos(gait) * ahead * mix(9, 34, side) * stride + (right ? -1 : 1) * flight * side * 26, -up + air * 9);
          around(273, 520, air * mix(9, 20, side) * (side > 0.4 && right ? -1 : 1) + s * 5 * stride);
          around(273, GROUND, 0, 1 + now.sq * 0.35, 1 - now.sq * 0.45);
          stamp("leg");
        });
      }

      // everything above the legs leans, breathes and squashes together
      const grow = breath * 0.0075;
      ctx.translate(0, -bob + now.sq * 26);
      around(MID, 548, now.rot + drift * 0.7 + step * mix(4.5, 1.6, side) * stride + jitter * 0.7, 1 + now.sq * 0.75 - grow * 0.5, 1 - now.sq + grow);

      const turn = now.turn + drift * 0.05, nod = now.nod;
      const crown = (x) => 317 - 219 * Math.sqrt(1 - (x / ROUND) ** 2); // height of his head at x
      for (const right of order) {
        mirrored(right, () => {
          ctx.translate(123 * (1 - c) - (right ? -1 : 1) * away * 24, crown(123 * c) - crown(123)); // the ears turn with him
          ctx.translate((right ? 1 : -1) * turn * 9, -nod * 6);
          const e = now[right ? "earR" : "earL"] - side * 15;
          ctx.translate(Math.max(0, e) * -0.2, Math.max(0, e) * 0.1);
          around(240, 140, -e + breath * 0.8, 1 - side * 0.18, 1 + (right ? 1 : -1) * turn * 0.05);
          stamp("ear");
        });
      }
      drawArm("L", false); drawArm("R", false);
      stamp("body");

      if (side < 0.015) paintFace(turn, nod, breath, shut);
      else { // turned: the face is wrapped round his body in thin strips, like a label on a jar
        ctx = maskCtx;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, mask.width, mask.height);
        ctx.setTransform(scale, 0, 0, scale, -FACE.x * scale, -FACE.y * scale);
        paintFace(turn, nod, breath, shut);
        ctx = screen;
        ctx.save();
        ctx.beginPath(); ctx.ellipse(MID, 317, ROUND - 4, 215, 0, 0, 7); ctx.clip();
        const STRIPS = Math.round(clamp(scale * 60, 20, 40)), LAP = 1.2, from = -1.3, wide = 2.6 / STRIPS;
        for (let i = 0; i < STRIPS; i++) {
          const a = from + i * wide, b = a + wide;
          if (a + yaw < -Math.PI / 2 || b + yaw > Math.PI / 2) continue;
          const x0 = ROUND * Math.sin(a + yaw), x1 = ROUND * Math.sin(b + yaw), u0 = ROUND * Math.sin(a), u1 = ROUND * Math.sin(b);
          const lap = Math.min(LAP, ROUND + u0, ROUND - u1), grow = Math.min(4, (u1 - u0) / Math.max(0.01, x1 - x0)); // each strip laps over the last, so no seam shows
          const l = Math.min(lap * grow, ROUND + u0);
          ctx.drawImage(mask, (ROUND + u0 - l) * scale, 0, (u1 - u0 + l) * scale, mask.height, MID + x0 - l / grow, FACE.y, x1 - x0 + l / grow, FACE.h);
        }
        ctx.restore();
      }
      drawWear(yaw);

      drawBoard();
      drawArm("L", true); drawArm("R", true);
      drawExtras();
      ctx.restore();
      drawBits();
    }

    function paintFace(turn, nod, breath, shut) {
      ctx.save(); // looking a little aside only slides the face
      ctx.translate(turn * 11, nod * 8 + breath * 0.8);
      around(MID, 275, 0, 1 - Math.abs(turn) * 0.045, 1 - Math.abs(nod) * 0.03);
      stamp("face");
      ctx.translate(turn * 5, nod * 4);
      drawEye(250.5, 260, 70 * (1 + turn * 0.045), 75.5, now.openL, shut, 15.5, -10, -1);
      drawEye(456, 260.5, 68.5 * (1 - turn * 0.045), 75.5, now.openR, shut, -19, -19, 1);
      if (now.brow > 0.02) {
        ctx.globalAlpha = clamp(now.brow);
        ctx.beginPath(); ctx.moveTo(214, 199); ctx.quadraticCurveTo(246, 194, 268, 176); ctx.moveTo(492, 199); ctx.quadraticCurveTo(460, 194, 438, 176);
        stroke(INK, 7.5);
        ctx.globalAlpha = 1;
      }
      ctx.save(); ctx.translate(turn * 5, nod * 5); drawMouth(); ctx.restore();
      if (now.tear > 0.02) { // one slow tear at a time
        const t = (clock * 0.42) % 1, grown = ease(clamp(t / 0.35)), fall = clamp((t - 0.35) / 0.65) ** 2;
        ctx.globalAlpha = clamp(now.tear) * (1 - clamp((t - 0.8) / 0.2)) * 0.9;
        const x = 208, y = 322 + fall * 62, r = 9 * grown;
        ctx.beginPath(); ctx.moveTo(x, y - r * 1.7); ctx.bezierCurveTo(x + r * 1.4, y, x + r, y + r, x, y + r); ctx.bezierCurveTo(x - r, y + r, x - r * 1.4, y, x, y - r * 1.7);
        ctx.fillStyle = "#c9ecff"; ctx.fill(); stroke("rgb(60 140 220 / 0.55)", 1.6);
        ctx.globalAlpha = 1;
      }
      drawShades();
      ctx.restore();
    }

    function drawExtras() {
      if (now.thumb > 0.02) {
        const s = shoulder("R");
        ctx.save();
        ctx.translate(2 * MID - s.pawX, s.pawY - 6); ctx.rotate((now.armR - 112) * -0.4 * RAD); ctx.scale(now.thumb * 1.12, now.thumb * 1.12);
        stamp("thumb");
        ctx.restore();
      }

      if (now.ask > 0.02) {
        ctx.save();
        ctx.translate(588, 118 + Math.sin(clock * 3) * 5); ctx.rotate(9 * RAD); ctx.scale(now.ask, now.ask);
        ctx.beginPath(); ctx.moveTo(-19, -22); ctx.bezierCurveTo(-17, -52, 27, -50, 23, -19); ctx.bezierCurveTo(20, -2, 1, -3, 1, 17); stroke(INK, 13);
        dot(1, 40, 8); ctx.fillStyle = INK; ctx.fill();
        ctx.restore();
      }
      if (now.rays > 0.02) {
        ctx.save(); ctx.translate(562, 128); ctx.rotate(42 * RAD);
        for (const a of [-30, 0, 30]) { const r = now.rays, x = Math.sin(a * RAD), y = -Math.cos(a * RAD); ctx.beginPath(); ctx.moveTo(x * 26, y * 26); ctx.lineTo(x * (26 + 34 * r), y * (26 + 34 * r)); stroke("#ffc21f", 13 * clamp(r)); }
        ctx.restore();
      }
    }

    // Festival clothes were drawn on a 100 × 100 picture of him: ×6.03 fits them to this one
    function drawWear(yaw) {
      if (!wears) return;
      ctx.save();
      const onBody = (x) => Math.asin(clamp(x / ROUND, -1, 1)) + yaw;
      if (wears.on === "paw") { const p = shoulder("R"); ctx.translate(2 * MID - p.pawX - 604, p.pawY - 440); }
      if (wears.on === "chest") { const a = onBody(-10); if (Math.cos(a) < 0.1) return ctx.restore(); ctx.translate(MID + ROUND * Math.sin(a), 0); ctx.scale(Math.cos(a), 1); ctx.translate(-MID, 0); }
      if (wears.on === "head") { ctx.translate(Math.sin(yaw) * 16, 0); around(MID, 110, Math.sin(yaw) * 5 + clamp(-speed.rot * 0.05, -6, 6)); }
      ctx.translate(49.5, 0); ctx.scale(6.03, 6.03);
      for (const { path, x, y, r, fill, line, width } of wears.shapes) {
        if (r && wears.on === "beads") {
          const a = onBody((x - 50) * 6.03);
          if (Math.cos(a) < 0.05) continue;
          ctx.beginPath(); ctx.ellipse(50 + (ROUND * Math.sin(a)) / 6.03, y, r * Math.max(0.4, Math.cos(a)), r, 0, 0, 7);
          ctx.fillStyle = fill; ctx.fill();
          continue;
        }
        if (fill) { ctx.fillStyle = fill; ctx.fill(path); }
        if (line) { ctx.strokeStyle = line; ctx.lineWidth = width; ctx.stroke(path); }
      }
      ctx.restore();
    }

    function drawBits() {
      for (const b of bits) {
        ctx.save();
        ctx.globalAlpha = clamp((b.life - b.age) / 0.45);
        ctx.translate(b.x, b.y);
        const size = b.size * ease(clamp(b.age / 0.16));
        if (b.kind === "heart") { ctx.rotate(Math.sin(b.turn + b.age * 4) * 0.25); heartPath(0, 0, 21 * size); ctx.fillStyle = "#ff4d4f"; ctx.fill(); }
        else if (b.kind === "dust") { ctx.globalAlpha *= 0.55; dot(0, 0, 13 * size); ctx.fillStyle = b.color; ctx.fill(); }
        else { ctx.rotate(b.turn); ctx.scale(size, size * Math.cos(b.age * 9 + b.turn)); ctx.beginPath(); ctx.roundRect(-9, -13, 18, 26, 4); ctx.fillStyle = b.color; ctx.fill(); }
        ctx.restore();
      }
    }

    /* ---------- Running only while he can be seen ---------- */

    let active = false, seen = true, frame = 0, last = 0;
    function tick(time) {
      frame = 0;
      if (!active || !seen || reduceMotion.matches) return;
      pace60 += (Math.min(0.1, (time - last) / 1000) - pace60) * 0.03;
      if (++counted > 150 && pace60 > 0.024 && detail > 0.7) { detail *= 0.84; counted = 0; pace60 = 1 / 60; fit(); }
      if (parts) { advance(clamp((time - last) / 1000, 0.001, 0.05)); draw(); }
      last = time;
      frame = requestAnimationFrame(tick);
    }
    function wake() {
      active = true;
      if (frame || !seen || reduceMotion.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
    function still() { // reduced motion: straight to the pose
      Object.assign(now, aim);
      for (const name in speed) speed[name] = 0;
      height = rise = jumpTo = place = stride = shake = swing = 0; walk = null; bits = []; blinkT = 9;
      draw();
    }

    new ResizeObserver(fit).observe(element);
    new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen && active) wake(); }, { rootMargin: "80px" }).observe(watch || element);
    reduceMotion.addEventListener("change", () => { if (reduceMotion.matches) still(); else if (active) wake(); });
    ready.then(fit);

    const lookAt = (x, y, time = 1.8) => { pointer = { x, y, until: clock + time }; };
    addEventListener("pointermove", (e) => { if (active && e.pointerType === "mouse") lookAt(e.clientX, e.clientY); }, { passive: true });
    addEventListener("pointerdown", (e) => { if (active) lookAt(e.clientX, e.clientY, 0.9); }, { passive: true });

    const holdBoard = (done) => ({ board: 1, check1: done > 0 ? 1 : 0, check2: done > 1 ? 1 : 0, check3: done > 2 ? 1 : 0, ...arm("L", HOLD) });

    return {
      element, ready,
      // for the homepage: the same gestures, one by one
      play, be, blink, burst, dust, tickle, hop, wave, lookAtPoint: lookAt,
      poses: { arm, UP, DOWN, THUMB, BELLY, LAUGH },
      get playing() { return queue.length > 0; },
      start() { fit(); wake(); if (reduceMotion.matches) still(); },
      thump(force) { speed.sq += force; },
      wear(on, markup) { // markup: the inside of an <svg>, only paths and circles
        if (!markup) { wears = null; return; }
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.innerHTML = markup;
        wears = { on, shapes: [...svg.querySelectorAll("path, circle")].map((el) => {
          const get = (name) => el.getAttribute(name), fill = get("fill") === "none" ? null : get("fill") || "#000";
          const path = new Path2D(get("d") || undefined);
          if (get("r")) path.arc(+get("cx"), +get("cy"), +get("r"), 0, 7);
          return { path, x: +get("cx"), y: +get("cy"), r: +get("r"), fill, line: get("stroke"), width: +(get("stroke-width") || 1) };
        }) };
        if (reduceMotion.matches) draw();
      },
      lookAt(target) { const b = target.getBoundingClientRect(); if (active) lookAt(b.left + b.width / 2, b.top + b.height / 2); },

      async enter() {
        await ready;
        fit();
        be({}, ["look", "twitch", "tilt", "options", "hello", "bounce"]);
        if (reduceMotion.matches) return play([[0, arm("R", UP)]], 0);
        const unit = element.clientHeight / 600 || 0.4;
        const from = Math.min((element.getRootNode().host?.clientWidth ?? innerWidth) / 2 / unit + 330, 1500);
        play([[0, { yaw: -50, lookX: -0.4, rot: -3 }]], 60);
        place = from;
        walk = { t: 0, from, time: clamp(from / 520, 1.3, 2.4), done: () => {
          play([
            [0, { rot: 5, yaw: 0, lookX: 0 }], [0.12, () => hop(46)],
            [0.6, { ...arm("R", UP), rot: -4 }], [0.8, () => wave("R", true)], [1.9, { openR: 0 }], [2.2, { openR: 1 }],
          ], 2.5);
        } };
      },
      rest() { active = false; bits = []; },
      greet() { be({}, ["look", "twitch", "tilt", "options", "hello", "bounce"]); if (!walk) FIDGETS.hello(); },
      /** done = how many questions are answered; the clipboard shows them ticked. */
      ask(done) {
        be(holdBoard(done), ["read", "read", "options", "twitch", "tilt", "look"]);
        play([
          [0, { ...holdBoard(done - 1), smile: 1, turn: -0.3 }], [0.2, () => hop(24)],
          [0.45, { ...holdBoard(done), lookX: -0.9, lookY: 0.6, turn: -0.5 }], [1.1, { lookX: 0, lookY: 0, turn: 0 }], [1.15, blink],
        ], 1.6);
      },
      react: (name) => REACTIONS[name](),
      celebrate() {
        be({ smile: 1 }, ["options", "look", "twitch", "bounce", "shine"]);
        play([
          [0, { ...LAUGH, rays: 1, ...arm("L", UP), ...arm("R", UP) }],
          [0, () => hop(110)], [0.16, () => burst("paper", 22)], [0.85, () => hop(70)], [1.5, () => hop(40)],
          [2, { openL: 1, openR: 0, rays: 0, ...arm("L", DOWN), ...arm("R", THUMB), thumb: 1, rot: 4 }],
        ], 3.2);
      },
      thumbsUp() {
        be({ ...arm("R", THUMB), thumb: 1, rot: 2 }, ["shine", "tilt", "twitch", "options"]);
        play([[0, { openR: 0, rays: 1, rot: 5 }], [0, () => hop(46)], [0.2, () => burst("paper", 10)]], 1.4);
      },
      apologise() {
        be(SAD, ["sigh"]);
        play([[0, { lookY: 0.6, nod: 0.7 }], [1.2, { lookY: -0.3, nod: 0.2 }], [1.25, blink]], 2);
      },
    };
  };
})(globalThis);
