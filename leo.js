// =========================================================
// LEO on the homepage: he walks, turns sideways, and jumps between the things
// around him: the top of the machine, the step it stands on, and the floor.
//
// How he looks and moves his body is in Src/Feedback/js/pet.js (the same Leo as on
// the feedback page). This file only decides where he goes, and carries him there.
// hero.js uses: ND_LEO.setHello(), .cheer(), .wear()
// =========================================================
(function () {
  const stage = document.querySelector(".hero__stage");
  const visual = document.querySelector(".hero__visual");
  const leo = document.getElementById("leo");
  const say = document.getElementById("leoSay");
  const rig = document.getElementById("rig");
  window.ND_LEO = { setHello() {}, cheer() {}, wear() {} };
  if (!stage || !visual || !leo || !say || !rig) return;

  const V = "?v=3"; // the same number as in feedback.js
  const ENGINE = new URL("Src/Feedback/js/pet.js" + V, document.currentScript.src).href;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const machine = rig.querySelector(".rig__machine"), print = rig.querySelector(".rig__print");
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const rnd = (a, b) => a + Math.random() * (b - a);

  // What he says when tapped, one after another. Edit freely.
  const TIPS = [
    "Flex prints start at just ₹150!",
    ...(window.ND_OFFER?.active ? ["We're 15! Add code ND15 to your order for 15% off."] : []),
    "No design yet? We'll make one for ₹100 with your flex order.",
    "Design ready? Send it to us on WhatsApp.",
    "We've been printing in Kakinada for 15+ years.",
    "Shop boards, banners, visiting cards: we print them all.",
    "In a hurry? Order before 8 PM for same-day printing!"
  ];
  const SIGN = "Flex from ₹150"; // written on his little banner while he stands on the machine

  let pet = null, here = false; // here: he has made his entrance
  let hello = "Hi, I'm Leo! Tap me.", tip = 0, calm = false, clothes = null;

  // =======================================================
  // WHERE HE CAN STAND, measured from the page itself. All sizes in px inside .hero__stage.
  // =======================================================
  let size = 0, width = 0, left = 0, roof = -1e4, places = {};
  const ORDER = ["machine", "step", "floor"]; // from high to low: he jumps from one to the next

  function measure() {
    const s = stage.getBoundingClientRect(), r = rig.getBoundingClientRect(), v = visual.getBoundingClientRect();
    if (!r.width) return;
    const wide = innerWidth >= 1000;
    left = r.left - s.left; width = r.width;
    size = width * (innerWidth <= 640 ? 0.31 : wide ? 0.255 : 0.24);
    const top = r.top - s.top + r.height * 0.114, ground = v.bottom - s.top;
    const step = parseFloat(getComputedStyle(visual, "::before").height) - 1 || 0;
    const at = (share) => left + width * share;

    // he does not jump behind the header, or on phones over the buttons
    roof = wide ? document.querySelector(".site-header").offsetHeight - (s.top + scrollY) : stage.querySelector(".hero__ctas").getBoundingClientRect().bottom - s.top;
    places = { machine: { min: at(0.15), max: at(0.8), y: (x) => top - (x - left) * 0.015, thing: machine } };
    places.step = { min: at(0.09), max: at(0.85), y: () => ground - step + size * 0.07 };

    if (wide) {
      // the words he must never cover
      const words = [...stage.querySelectorAll(".chip, .hero__line, .hero__flex, .hero__lead, .deals > *, .hero__ctas > *")]
        .map((el) => { const b = el.getBoundingClientRect(); return { l: b.left - s.left, r: b.right - s.left, t: b.top - s.top, b: b.bottom - s.top }; });
      const free = (x, y) => words.every((w) => w.r < x - size * 0.42 || w.l > x + size * 0.42 || w.b < y - size * 0.95 || w.t > y - 4);
      const low = ground + size * 0.05;
      let start = at(0.14); // from the step to the left, as far as he covers nothing
      while (start > size / 2 && free(start - 6, low)) start -= 6;
      if (step > size * 0.3 && free(start, low)) places.floor = { min: start, max: at(0.6), y: () => low };
    }
  }

  // =======================================================
  // MOVING: one plan of walks and jumps. A new wish replaces the plan at once, and
  // because speed is kept he bends into the new direction instead of stopping.
  // =======================================================
  let x = 0, y = 0, v = 0, on = "machine", side = 1;
  let plan = [], after = null, jump = null, rest = 0;
  const now = { pace: 0, yaw: 0, rot: 0, air: false, lift: 0, crouch: false, spin: 0, busy: false };

  // on the move, taps go through him to whatever he passes
  function setBusy(is) { now.busy = is; leo.classList.toggle("is-moving", is); }

  function show() {
    leo.style.transform = `translate3d(${(x - size / 2).toFixed(2)}px, ${(y - size * 0.99).toFixed(2)}px, 0)`;
  }

  /** Go to a place, at x (px). `then` runs when he is there, unless he is sent elsewhere first. */
  function go(place, toX, then = null, spin = false) {
    if (!places[place]) place = "machine";
    const end = places[place];
    toX = clamp(toX, end.min, end.max);
    after = then;
    if (still || !pet) { on = place; x = toX; y = end.y(x); v = 0; show(); dressSign(); after = null; then?.(); return; }
    plan = [];
    let at = jump ? jump.x1 : x, from = jump ? jump.to : on;
    while (from !== place) {
      let i = ORDER.indexOf(from), way = Math.sign(ORDER.indexOf(place) - i);
      do i += way; while (!places[ORDER[i]]);
      const next = ORDER[i], a = places[from], b = places[next];
      const aim = clamp(toX, b.min, b.max), reach = size * 1.5;
      const launch = clamp(clamp(at, aim - reach, aim + reach), Math.min(a.min, at), Math.max(a.max, at));
      let land = aim;
      if (Math.abs(aim - launch) < size * 0.3) { // never straight up or down: a little sideways looks alive
        const push = (aim + size * 0.6 <= b.max ? 1 : -1) * size * 0.6;
        land = clamp(launch + push, b.min, b.max);
      }
      if (Math.abs(launch - at) > 3) plan.push({ walk: launch });
      plan.push({ jump: next, x: land, spin });
      at = land; from = next;
    }
    if (Math.abs(toX - at) > 3) plan.push({ walk: toX });
    if (!plan.length) { after = null; then?.(); return; }
    setBusy(true);
    hush();
    pet.play([], 0); // let go of whatever pose he is in
  }

  function begin(step) {
    const x0 = x, y0 = y, y1 = places[step.jump].y(step.x), g = size * 12.5;
    const far = Math.abs(step.x - x0);
    const least = Math.max(0, y0 - y1) + size * 0.22;
    const rise = clamp(least + size * 0.1 + far * 0.12 + (step.spin ? size * 0.25 : 0), least, Math.max(least, y0 - size * (step.spin ? 1.35 : 1) - roof));
    const up = Math.sqrt(2 * g * rise), time = up / g + Math.sqrt((2 * (rise + y1 - y0)) / g);
    side = Math.sign(step.x - x0) || side;
    jump = { t: -0.2, time, up, g, x0, y0, x1: step.x, y1, to: step.jump, spin: step.spin && time > 0.5 };
  }

  function thud(place, force) { // what he lands on gives a little
    pet.thump(clamp(force * 1.5, 1.2, 4.2));
    pet.dust(clamp(force * 0.45, 0.35, 1.1));
    const depth = clamp(force * 1.5, 1, 5);
    places[place].thing?.animate(
      [{ transform: "none" }, { transform: `translateY(${depth}px)`, offset: 0.25 }, { transform: `translateY(${-depth * 0.35}px)`, offset: 0.6 }, { transform: "none" }],
      { duration: 380, easing: "ease-out" }
    );
  }

  // Called by pet.js for every frame, just before it draws him
  function onStep(dt) {
    let left = dt;
    now.crouch = now.air = false;
    now.spin = 0; now.lift = 0; now.rot = 0;
    const top = size * 1.75, push = size * 7.5; // fastest walk, and how quickly he speeds up or slows down

    if (jump) {
      jump.t += left;
      if (jump.t < 0) { // bends his knees first, still gliding out of his walk
        now.crouch = true;
        v *= Math.exp(-dt * 14); x += v * dt; jump.x0 = x;
        now.yaw = side * 38;
      } else if (jump.t < jump.time) {
        const { t, time, up, g } = jump, k = t / time, vy = up - g * t;
        x = jump.x0 + (jump.x1 - jump.x0) * k;
        y = jump.y0 - up * t + (g * t * t) / 2;
        now.air = true;
        now.lift = clamp(vy / (size * 4), -1, 1);
        now.yaw = jump.spin ? side * 50 : side * (k < 0.75 ? 50 : 26);
        now.rot = side * now.lift * -7;
        if (jump.spin) { const s = clamp((k - 0.12) / 0.74, 0, 1); now.spin = side * 360 * s * s * (3 - 2 * s); }
      } else {
        const { to, time, up, g, x1 } = jump;
        on = to; x = x1; y = places[on].y(x); v = 0;
        jump = null; rest = 0.2; plan.shift();
        thud(on, Math.abs(up - g * time) / (size * 4));
      }
    } else if ((rest -= left) <= 0 && plan.length) {
      const step = plan[0];
      if (step.jump) begin(step);
      else { // walk: speed up, keep going, slow down in time to stop on the spot
        const d = step.walk - x, dir = Math.sign(d);
        const runUp = plan[1]?.jump ? 0.35 : 0; // does not brake fully when a jump comes next
        const want = dir * Math.min(top, Math.sqrt(2 * push * Math.abs(d)) + top * runUp);
        v += clamp(want - v, -push * dt, push * dt);
        x += v * dt;
        if (Math.abs(v) > top * 0.06) side = Math.sign(v);
        if (dir * (step.walk - x) <= 0.6) { x = step.walk; if (!runUp) v = 0; plan.shift(); }
        now.yaw = side * 64;
        now.rot = clamp(v / top, -1, 1) * 3.5;
      }
    }
    if (!jump) y = places[on]?.y(x) ?? y;

    if (!jump && !plan.length && rest <= 0) {
      now.yaw = 0; v = 0;
      if (now.busy) { setBusy(false); arrived(); }
    }
    now.pace = now.air || now.crouch ? 0 : Math.abs(v) / (size / 600);
    show();
    if (!now.busy) think(dt);
    return now;
  }

  function arrived() {
    dressSign();
    boredom = 0;
    const then = after;
    after = null;
    then?.();
  }

  // =======================================================
  // TALKING
  // =======================================================
  let talking = false, sayTimer;
  function hush() { clearTimeout(sayTimer); talking = false; say.classList.remove("is-on"); }
  function dressSign() { // the sign, held where it hides nothing
    leo.dataset.side = (x - left) / width < 0.55 ? "right" : "left";
    if (talking) return;
    if (on === "machine") say.textContent = SIGN;
    say.classList.toggle("is-on", on === "machine");
  }
  function talk(text, ms = 4500) {
    clearTimeout(sayTimer);
    talking = true;
    say.textContent = text;
    say.classList.add("is-on");
    sayTimer = setTimeout(() => {
      talking = false;
      if (still) pet?.play([], 0);
      if (!now.busy) dressSign();
    }, ms);
  }

  // =======================================================
  // WHAT HE DOES
  // =======================================================
  const wink = () => pet.react("wink");
  const wave = () => { const { arm, UP } = pet.poses; pet.play([[0, { ...arm("R", UP), rot: -4 }], [0.2, () => pet.hop(40)], [0.3, () => pet.wave("R", true)], [1.7, { openR: 0 }], [2, { openR: 1 }]], 2.3); };
  const point = () => { // both eyes and one arm towards the buttons
    const { arm } = pet.poses;
    pet.play([
      [0, { yaw: -26, turn: -0.5, lookX: -0.9, lookY: 0.55, jaw: 1.1, rot: -5, ...arm("L", [98, 1.3, -8, -10]) }], [0.1, () => pet.hop(30)],
      [0.7, { rot: -1 }], [1, { rot: -6 }], [1.3, { rot: -1 }], [1.6, { rot: -6 }], [1.9, { lookX: 0, lookY: 0, turn: 0, yaw: -8, openR: 0 }], [2.2, { openR: 1 }]
    ], 2.7);
  };
  const flip = () => { // a somersault on the spot
    const p = places[on], step = size * 0.45, to = x + step <= p.max ? x + step : x - step;
    plan = [{ jump: on, x: clamp(to, p.min, p.max), spin: true }];
    setBusy(true);
    pet.play([], 0);
  };

  let boredom = 0, patience = 4, watching = 0, look = 0;
  // Every few seconds he finds something to do by himself
  function think(dt) {
    if (watching > 0) { // follows the light of the print head
      watching -= dt;
      if ((look -= dt) < 0) { look = 0.12; const b = print.getBoundingClientRect(); pet.lookAtPoint(b.left + b.width / 2, b.top + size * 0.6, 0.3); }
    }
    if ((boredom += dt) < patience || !here || talking || pet.playing) return;
    boredom = 0;
    patience = rnd(3.5, 7);
    const p = places[on], stroll = () => go(on, x < (p.min + p.max) / 2 ? rnd(p.min + (p.max - p.min) * 0.55, p.max) : rnd(p.min, p.min + (p.max - p.min) * 0.45));
    if (calm) return stroll();
    // on the step and the floor he stays beside the printed banner, not in front of it
    const beside = (name) => (Math.random() < 0.5 && name === "step" ? places[name].max : places[name].min);
    const ideas = {
      machine: [stroll, stroll, () => go("step", beside("step"), null, Math.random() < 0.4), () => { watching = 2.6; }],
      step: [() => go("machine", left + width * rnd(0.2, 0.75)), () => go("machine", left + width * rnd(0.2, 0.75)), () => go("step", x < left + width / 2 ? p.max : p.min)],
      floor: [() => go("machine", left + width * rnd(0.2, 0.6)), wave]
    }[on];
    if (on !== "floor" && places.floor) ideas.push(() => go("floor", places.floor.min));
    ideas[Math.floor(Math.random() * ideas.length)]();
  }

  // Tapped: a tip, and each time another trick
  const tricks = [wink, () => flip(), () => pet.tickle(), () => pet.react("cool"), () => pet.react("jump")];
  leo.querySelector(".leo__tap").addEventListener("click", (e) => {
    e.stopPropagation();
    if (!here || now.busy) return;
    boredom = 0;
    const trick = tricks[tip % tricks.length];
    (still ? wink : trick)();
    talk(TIPS[tip++ % TIPS.length]);
  });

  // Tap or click the machine: he comes. The upper half means on top of it, the lower half in front of it.
  rig.addEventListener("click", (e) => {
    if (!here) return;
    const r = rig.getBoundingClientRect(), share = (e.clientX - r.left) / r.width;
    go((e.clientY - r.top) / r.height > 0.5 ? "step" : "machine", left + width * share, () => !still && pet.hop(34));
  });

  // With a mouse he comes along, once it settles somewhere else
  if (hasMouse && !still) {
    let mouse = null, timer = 0;
    stage.addEventListener("pointermove", (e) => {
      mouse = e;
      if (timer) return;
      timer = setTimeout(() => {
        timer = 0;
        if (!here || now.busy || talking || pet.playing) return;
        const r = rig.getBoundingClientRect(), share = (mouse.clientX - r.left) / r.width;
        if (share < -0.02) return; // reading the words: he only looks
        const place = (mouse.clientY - r.top) / r.height > 0.62 ? "step" : "machine";
        const want = clamp(left + width * share, places[place].min, places[place].max);
        if (place !== on || Math.abs(want - x) > size * 0.6) go(place, want);
      }, 450);
    }, { passive: true });
  }

  // Someone is at a button: he runs over and points at it
  const near = (sel, text) => stage.querySelectorAll(sel).forEach((el) => {
    const help = () => {
      if (!here) return;
      const act = () => { point(); talk(text, 3500); };
      if (innerWidth < 1000 || on === "floor") { if (!now.busy) act(); } else go("machine", places.machine.min, act);
    };
    el.addEventListener("mouseenter", help);
    el.addEventListener("focus", () => { if (el.matches(":focus-visible")) help(); });
  });
  near(".btn--primary", "Good choice! See your price in seconds.");
  near(".btn--ghost", "Call us or drop by. We're on Cinema Road!");

  // =======================================================
  // ENTRANCE: waits until the page has loaded and he can be seen (on phones he is further down)
  // =======================================================
  leo.classList.add("is-waiting");
  function resize() {
    if (!pet) return;
    const share = width ? (x - left) / width : 0.32;
    measure();
    leo.style.width = leo.style.height = size + "px";
    if (jump) { on = jump.to; jump = null; }
    plan = [];
    if (!places[on]) on = "machine";
    if (here) x = clamp(left + width * share, places[on].min, places[on].max);
    y = places[on].y(x);
    show();
  }
  const covered = () => document.documentElement.classList.contains("fb-open");
  function enter() {
    if (covered()) return document.addEventListener("feedback:toggle", enter, { once: true });
    measure();
    pet.start();
    const greet = () => { still ? wink() : wave(); talk(hello, 6000); };
    leo.classList.remove("is-waiting");
    here = true;
    if (still) return go("machine", left + width * 0.32, greet);
    on = "step"; // runs in from the right, then up on the machine
    x = innerWidth - stage.getBoundingClientRect().left + size * 0.7;
    y = places.step.y(x);
    go("machine", left + width * 0.34, greet);
  }
  function start() {
    const script = document.createElement("script");
    script.src = ENGINE;
    script.onload = async () => {
      pet = window.ND.createPet({ onStep, watch: visual });
      pet.be({}, ["look", "twitch", "tilt", "hello", "bounce"]);
      leo.querySelector(".leo__body").replaceChildren(pet.element);
      leo.classList.add("is-live");
      stage.append(leo); // from the machine to the whole scene, so he can go anywhere in it
      resize();
      if (clothes) pet.wear(...clothes);
      if (!(await pet.ready)) return picture();
      document.addEventListener("feedback:toggle", () => { if (here) covered() ? pet.rest() : pet.start(); });
      let known = stage.offsetWidth + "x" + stage.offsetHeight;
      new ResizeObserver(() => { const is = stage.offsetWidth + "x" + stage.offsetHeight; if (is !== known) { known = is; resize(); } }).observe(stage);
      if (!("IntersectionObserver" in window)) return enter();
      new IntersectionObserver((seen, io) => { if (seen.some((s) => s.isIntersecting)) { io.disconnect(); enter(); } }, { threshold: 0.4 }).observe(rig);
    };
    const picture = () => { // something did not load: a plain picture of him on the machine
      const img = Object.assign(new Image(), { alt: "", src: "Src/Leo/Leo_hello.webp" });
      leo.querySelector(".leo__body").replaceChildren(img);
      leo.classList.remove("is-waiting", "is-live");
      leo.removeAttribute("style");
      rig.append(leo);
    };
    script.onerror = picture;
    document.head.append(script);
  }
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });

  window.ND_LEO = {
    // new festival (or back to normal): change his greeting, and say it if he is already here.
    // cheerful === false: a solemn day, no jumping about
    setHello(text, cheerful) {
      hello = text;
      calm = cheerful === false;
      if (!here || now.busy) return;
      if (cheerful) wink();
      talk(text);
    },
    cheer(text) {
      if (!here || now.busy) return;
      boredom = 0;
      calm || pet.react("jump");
      if (text) talk(text);
    },
    // to try a move in the browser console: ND_LEO.go("step", 0.8, true)
    go(place, share = 0.5, spin = false) { if (here) go(place, left + width * share, null, spin); },
    get places() { return Object.keys(places); },
    wear(on, markup) { clothes = [on, markup]; pet?.wear(on, markup); }
  };
})();
