// =========================================================
// HERO: Leo, the two chips and the festival looks
// (dates and names live in festival/festivals.js)
// =========================================================
(function () {
  const hero = document.getElementById("home");
  const header = document.querySelector(".site-header");
  const leo = document.getElementById("leo");
  const say = document.getElementById("leoSay");
  const rig = document.getElementById("rig");
  const chipBox = document.getElementById("heroChips");
  if (!hero || !header || !leo || !say || !rig || !chipBox) return;

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  // =======================================================
  // LEO: lives on top of the machine. He strolls after the mouse, points at the
  // buttons, and gives a tip when tapped. On phones: tap the machine to call him.
  // =======================================================
  const Leo = (function () {
    // What he says when tapped, one after another. Edit freely.
    const TIPS = [
      "Flex prints start at just ₹100!",
      ...(window.ND_OFFER.active ? ["We're 15! Add code ND15 to your order for 15% off."] : []),
      "No design yet? We'll make one for ₹99 with your flex order.",
      "Design ready? Send it to us on WhatsApp.",
      "We've been printing in Kakinada for 15+ years.",
      "Shop boards, banners, visiting cards: we print them all.",
      "In a hurry? Order before 8 PM for same-day printing!"
    ];
    const LEFT = 0.15, RIGHT = 0.8; // how far he can walk on the machine (0 to 1)
    let x = 0.3, tip = 0, walking = false, next = null, busyUntil = 0, poseTimer, sayTimer;
    let hello = "Hi, I'm Leo! Tap me.";
    const SIGN = "Flex from ₹100"; // written on his little banner whenever he isn't talking

    const place = () => {
      leo.style.setProperty("--x", x.toFixed(3));
      leo.dataset.side = x < 0.55 ? "right" : "left"; // speech bubble on the roomier side
    };
    function pose(name, ms) {
      clearTimeout(poseTimer);
      leo.dataset.pose = name;
      if (ms) poseTimer = setTimeout(() => (leo.dataset.pose = "hello"), ms);
    }
    function talk(text, ms = 4500) {
      clearTimeout(sayTimer);
      say.textContent = text;
      say.classList.add("is-on");
      sayTimer = setTimeout(() => { say.textContent = SIGN; }, ms);
    }
    function jump() {
      if (still) return;
      leo.classList.remove("is-jumping");
      void leo.offsetWidth; // restart the animation
      leo.classList.add("is-jumping");
    }
    leo.addEventListener("animationend", (e) => { if (e.animationName === "leo-jump") leo.classList.remove("is-jumping"); });

    async function walkTo(to) {
      to = Math.min(RIGHT, Math.max(LEFT, to));
      if (walking) { next = to; return; }
      const px = Math.abs(to - x) * rig.offsetWidth;
      if (px < 20) return;
      if (still) { x = to; place(); return; }
      walking = true;
      clearTimeout(sayTimer);
      say.classList.remove("is-on");
      leo.dataset.face = to < x ? "left" : "right";
      pose("walk");
      const ms = Math.min(1800, (px / rig.offsetWidth) * 2600);
      leo.style.transitionDuration = ms + "ms";
      x = to;
      place();
      await wait(ms);
      walking = false;
      say.textContent = SIGN;
      say.classList.add("is-on");
      leo.dataset.face = "left";
      pose("hello");
      if (next !== null) { const n = next; next = null; await walkTo(n); }
    }

    // go to the end nearest the text and point at the buttons
    async function pointAtButtons(text) {
      busyUntil = Date.now() + 3500;
      const phone = window.innerWidth < 1000;
      if (!phone) { next = null; await walkTo(LEFT); if (walking) return; }
      leo.dataset.face = "left";
      pose("wave", 2600);
      talk(text, 3500);
    }

    leo.querySelector(".leo__tap").addEventListener("click", (e) => {
      e.stopPropagation();
      if (walking) return;
      busyUntil = Date.now() + 3000;
      pose("wink", 2200);
      jump();
      talk(TIPS[tip++ % TIPS.length]);
    });
    // tap or click anywhere on the machine: he walks over
    rig.addEventListener("click", (e) => {
      const r = rig.getBoundingClientRect();
      walkTo((e.clientX - r.left) / r.width);
    });

    // stroll after the mouse, once it settles somewhere else
    if (hasMouse && !still) {
      let mouseX = 0, timer = 0;
      hero.addEventListener("pointermove", (e) => {
        mouseX = e.clientX;
        if (timer) return;
        timer = setTimeout(() => {
          timer = 0;
          if (walking || Date.now() < busyUntil || leo.classList.contains("is-waiting")) return;
          const r = rig.getBoundingClientRect();
          const want = Math.min(RIGHT, Math.max(LEFT, (mouseX - r.left) / r.width));
          if (Math.abs(want - x) * r.width > 110) walkTo(want);
        }, 450);
      }, { passive: true });
    }

    const react = (sel, fn) => hero.querySelectorAll(sel).forEach((el) => {
      el.addEventListener("mouseenter", fn);
      el.addEventListener("focus", () => { if (el.matches(":focus-visible")) fn(); });
    });
    react(".btn--primary", () => pointAtButtons("Good choice! See your price in seconds."));
    react(".btn--ghost", () => pointAtButtons("Call us or drop by. We're on Cinema Road!"));

    // first visit: walk in from the right, then say hello. Waits until he can be
    // seen (on phones he is further down) and until his pictures have loaded.
    function enter() {
      leo.classList.remove("is-waiting");
      if (still) { place(); return talk(hello, 6000); }
      x = 1.15; place(); void leo.offsetWidth;
      walkTo(0.32).then(() => { pose("wave", 2400); talk(hello, 6000); });
    }
    if (!still) leo.classList.add("is-waiting");
    function start() {
      const pics = [...leo.querySelectorAll("img")];
      pics.forEach((i) => { if (i.dataset.src) { i.src = i.dataset.src; i.removeAttribute("data-src"); } });
      Promise.all(pics.map((i) => i.decode().catch(() => {}))).then(() => {
        if (!("IntersectionObserver" in window)) return enter();
        new IntersectionObserver((en, io) => { if (en.some((v) => v.isIntersecting)) { io.disconnect(); enter(); } }, { threshold: 0.5 }).observe(rig);
      });
    }
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return {
      // new festival (or back to normal): change his greeting, and say it if he is already here
      setHello(text, cheerful) {
        hello = text;
        if (leo.classList.contains("is-waiting") || walking) return;
        if (cheerful) { pose("wink", 2200); jump(); }
        talk(text);
      },
      cheer(text) { if (!walking) { busyUntil = Date.now() + 3000; pose("wink", 2200); jump(); if (text) talk(text); } }
    };
  })();

  // =======================================================
  // THE TWO BADGES
  // =======================================================
  const ICONS = {
    medal: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.500-7"/>',
    pin: '<path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
    heart: '<path d="M12 20S4 15 4 9.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15 12 20 12 20z"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.600 5.600l2.900 2.900M15.500 15.500l2.900 2.900M18.400 5.600l-2.900 2.900M8.500 15.500l-2.900 2.900"/>',
    flag: '<path d="M6 21V4M6 4h13v10H6"/><circle cx="12.500" cy="9" r="1.800"/>',
    book: '<path d="M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>',
    glasses: '<circle cx="6.500" cy="13" r="3.500"/><circle cx="17.500" cy="13" r="3.500"/><path d="M10 12.500c1-1 3-1 4 0M3 12 4 7M21 12l-1-5"/>',
    tree: '<path d="m12 3 5 7h-3l4 6H6l4-6H7zM12 16v5"/>',
    kite: '<path d="m12 2 7 8-7 8-7-8zM12 2v16M5 10h14M12 18c2 1 0 3 2 4"/>',
    flower: '<circle cx="12" cy="12" r="2.500"/><path d="M12 9.500c-3-3-2-6 0-6.500 2 .5 3 3.500 0 6.500zM12 14.500c-3 3-2 6 0 6.500 2-.5 3-3.500 0-6.500zM9.500 12c-3-3-6-2-6.500 0 .5 2 3.500 3 6.500 0zM14.500 12c3-3 6-2 6.500 0-.5 2-3.500 3-6.500 0z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    trident: '<path d="M12 22V3M6 4v4a6 6 0 0 0 12 0V4M9 17h6"/>',
    moon: '<path d="M16 3.500A9 9 0 1 0 20.500 15 7.500 7.500 0 0 1 16 3.500z"/>',
    drop: '<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11zM9.500 15a2.500 2.500 0 0 0 2.500 2.500"/>',
    dove: '<path d="M3 13c4 1 5-1 6-4 1-3 4-4 6-3l3-1-1 3c1 6-3 10-8 10l-4 3 1-4c-1.500-1-2.500-2-3-4z"/>',
    leaf: '<path d="M5 20C4 10 10 4 20 4c0 10-6 16-15 16zM5 20l9-9"/>',
    bow: '<path d="M7 3c9 3 9 15 0 18M7 3v18M3 12h18M18 9l3 3-3 3"/>',
    pot: '<path d="M8 8h8M7 5h10M8.500 5v3C5 10 4 13 5 16c1 3 3 5 7 5s6-2 7-5c1-3 0-6-3.500-8V5"/>',
    feather: '<path d="M12 22V11M12 2c5 3 6 10 0 14-6-4-5-11 0-14z"/><circle cx="12" cy="9" r="2"/>',
    modak: '<path d="M12 3c1 4 8 7 8 12 0 4-4 6-8 6s-8-2-8-6c0-5 7-8 8-12zM12 9v11M8.500 12c-1 3-1 5 0 7.500M15.500 12c1 3 1 5 0 7.500"/>',
    diya: '<path d="M3 13h18c-1 5-4 7-9 7s-8-2-9-7zM12 3c3 3 3 6 0 7-3-1-3-4 0-7z"/>'
  };
  const HINT = { trust: "see why", map: "get directions", cheer: "celebrate with Leo", flex: "see flex prices", leo: "hear from Leo" };
  let sky = null;        // falling pieces of the current festival (null on normal days)
  let leoLine = "";

  const chips = [...chipBox.querySelectorAll(".chip")];
  function setChip(el, { icon, text, action }) {
    const old = el.querySelector(".chip__face:not(.is-out)");
    el.dataset.action = action;
    if (old.textContent.trim() !== text) {
      const face = document.createElement("span");
      face.className = "chip__face";
      face.innerHTML = `<span class="chip__icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[icon] || ICONS.heart}</svg></span><span class="chip__text"></span>`;
      face.querySelector(".chip__text").textContent = text;
      if (still) old.remove();
      else {
        face.classList.add("is-in");
        old.classList.add("is-out");
        setTimeout(() => old.remove(), 400);
      }
      el.append(face);
    }
    el.setAttribute("aria-label", HINT[action] ? `${text} (${HINT[action]})` : text);
  }
  chips.forEach((el) => el.addEventListener("click", (e) => {
    const action = el.dataset.action;
    if (action === "trust") document.getElementById("why")?.scrollIntoView({ behavior: still ? "auto" : "smooth" });
    if (action === "flex") document.querySelector('.hero [data-svc-open="flex"]')?.click();
    if (action === "map") { e.stopPropagation(); document.querySelector('[data-open="spMap"]')?.click(); }
    if (action === "cheer") {
      const r = el.getBoundingClientRect();
      sky?.burst(r.left + r.width / 2, r.bottom, 30);
      Leo.cheer();
    }
    if (action === "leo") Leo.cheer(leoLine);
  }));

  // =======================================================
  // FESTIVAL LOOKS: colours are in hero.css under [data-look="…"]
  //   hang  what hangs under the header      fall  what drifts behind the text
  // =======================================================
  const LOOKS = {
    party:   { hang: "bulbs",    fall: "confetti", colors: ["#ffd23f", "#ff6fae", "#5ad1e6", "#ffffff"], rockets: true, wear: "hat" },
    kites:   { hang: "marigold", fall: "kite",     colors: ["#dc2626", "#f97316", "#1d4ed8", "#15803d", "#be185d"], wear: "kite" },
    india:   { hang: "flags",    fall: "confetti", colors: ["#ff9933", "#138808", "#1e3a8a"], wear: "rosette" },
    flowers: { hang: "marigold", fall: "petal",    colors: ["#e8590c", "#c2255c", "#fff3bf"], wear: "mala" },
    ugadi:   { hang: "mango",    fall: "leaf",     colors: ["#2f9e44", "#1c6b31", "#fff9db"], wear: "mala" },
    ganesh:  { hang: "modak",    fall: "petal",    colors: ["#c92a2a", "#e8590c", "#fff3bf"], wear: "mala" },
    shiva:   { hang: "bilva",    fall: "leaf",     colors: ["#8ce0a4", "#dfeaf6"] },
    krishna: { hang: "feathers", fall: "petal",    colors: ["#f4c95d", "#7be0d0", "#ffffff"] },
    eid:     { hang: "moons",    fall: "star",     colors: ["#f2c14e", "#ffffff"] },
    holi:    { hang: "poms",     fall: "powder",   colors: ["#ec4899", "#8b5cf6", "#22c55e", "#f59e0b", "#06b6d4"] },
    lights:  { hang: "diyas",    fall: "spark",    colors: ["#ffb93b", "#ff8a3c", "#ffe08a"], rockets: true, wear: "diya" },
    xmas:    { hang: "bulbs",    fall: "snow",     colors: ["#ffffff"], wear: "santa" }
  };

  // ---------- What Leo wears or holds on the day itself (drawn over his 100 × 100 picture) ----------
  const WEAR = {
    hat: '<path d="M37 21 47-8 59 19Q48 25 37 21z" fill="#cf1329"/><path d="m40 12 15-6 2 5-19 8zM44 1l5-2 2 5-9 4z" fill="#ffd23f"/><circle cx="47" cy="-9" r="4" fill="#fff"/>',
    santa: '<path d="M33 19C34 3 45-7 57-4c8 2 12 9 13 16-4-4-7-5-9-4l1 10z" fill="#c8102e"/><path d="M31 17q17-7 33 0l-1 7q-16-6-31 0z" fill="#fff"/><circle cx="70" cy="14" r="4.500" fill="#fff"/>',
    rosette: '<path d="m45 74-4 15 6-3 4 5 1-16zM53 74l5 15-6-3" fill="#138808"/><circle cx="49" cy="70" r="10" fill="#ff9933"/><circle cx="49" cy="70" r="7" fill="#fff"/><circle cx="49" cy="70" r="4" fill="#138808"/>',
    kite: '<path d="M88 66Q101 40 94 14" fill="none" stroke="#0b1537" stroke-width=".8"/><path d="m94-14 13 13-13 15L81-1z" fill="#dc2626"/><path d="M94-14 107-1H81z" fill="#ffd23f"/><path d="M94-14v28M81-1h26" stroke="#0b1537" stroke-width=".8"/><path d="m94 14-4 7h8z" fill="#15803d"/>',
    mala: Array.from({ length: 13 }, (_, i) => { const t = i / 12; return `<circle cx="${(22 + 56 * t).toFixed(1)}" cy="${(60 + 88 * t * (1 - t)).toFixed(1)}" r="4.300" fill="${i % 2 ? "#ffb81c" : "#e8590c"}"/>`; }).join(""),
    diya: '<path d="M96 70q9 11 0 18-9-7 0-18z" fill="#ff922b"/><path d="M96 78q4 6 0 9-4-3 0-9z" fill="#fff3bf"/><path d="M80 88h32q-3 11-16 11T80 88z" fill="#b3400f"/><path d="M80 88h32" stroke="#ffd23f" stroke-width="2"/>'
  };
  function dressLeo(item) {
    leo.querySelector(".leo__wear")?.remove();
    if (!item) return;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("class", "leo__wear");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = WEAR[item];
    leo.querySelector(".leo__body").append(svg);
  }

  // ---------- Garland: one 120px piece, repeated ----------
  const y = (x) => { const t = x / 120; return 2 + 40 * t * (1 - t); }; // height of the string at x
  const thread = (x, len) => `<path d="M${x} ${y(x)}v${len}" stroke="#a16207" stroke-width="1"/>`;
  const HANG = {
    bulbs: (x, i, c) => `<g class="glow" data-delay="${-i * 0.37}"><circle cx="${x}" cy="${y(x) + 11}" r="9" fill="${c}" opacity=".25"/><ellipse cx="${x}" cy="${y(x) + 11}" rx="4.6" ry="6.4" fill="${c}"/></g><rect x="${x - 2.5}" y="${y(x)}" width="5" height="5" rx="1" fill="#374151"/>`,
    marigold: (x, i) => (i % 2 ? HANG.mango(x) : [6, 17, 27].map((d, n) => `<circle cx="${x}" cy="${y(x) + d}" r="${7 - n}" fill="${n % 2 ? "#fff3bf" : "#e8590c"}"/><circle cx="${x}" cy="${y(x) + d}" r="${3.6 - n * 0.5}" fill="${n % 2 ? "#fab005" : "#c92a2a"}"/>`).join("")),
    mango: (x) => `<path d="M${x} ${y(x)}q9 14 0 31q-9-17 0-31z" fill="#2b8a3e"/><path d="M${x} ${y(x) + 3}v24" stroke="#b2f2bb" stroke-width="1"/>`,
    bilva: (x) => thread(x, 8) + [-38, 0, 38].map((a) => `<path d="M${x} ${y(x) + 9}q6 8 0 17q-6-9 0-17z" transform="rotate(${a} ${x} ${y(x) + 9})" fill="#69db7c" stroke="#1c6b31" stroke-width=".8"/>`).join(""),
    modak: (x, i) => (i % 2 ? HANG.mango(x) : thread(x, 7) + `<path d="M${x} ${y(x) + 6}c1 6 10 8 10 15 0 6-20 6-20 0 0-7 9-9 10-15z" fill="#fff3d6" stroke="#b45309" stroke-width="1.2"/><path d="M${x} ${y(x) + 11}v14M${x - 5} ${y(x) + 16}q-1.500 5 0 9M${x + 5} ${y(x) + 16}q1.500 5 0 9" fill="none" stroke="#b45309" stroke-width="1"/>`),
    feathers: (x) => thread(x, 6) + `<ellipse cx="${x}" cy="${y(x) + 19}" rx="8.500" ry="13" fill="#2f9e44"/><ellipse cx="${x}" cy="${y(x) + 21}" rx="5.800" ry="7.500" fill="#f4c95d"/><circle cx="${x}" cy="${y(x) + 22}" r="4.200" fill="#22b8cf"/><circle cx="${x}" cy="${y(x) + 23}" r="2.200" fill="#1e3a8a"/>`,
    flags: (x, i) => `<path d="M${x - 11} ${y(x - 11)}L${x + 11} ${y(x + 11)}L${x} ${y(x) + 25}z" fill="${["#ff9933", "#ffffff", "#138808"][i % 3]}" stroke="${i % 3 === 1 ? "#94a3b8" : "none"}" stroke-width=".8"/>${i % 3 === 1 ? `<circle cx="${x}" cy="${y(x) + 9}" r="4" fill="none" stroke="#1e3a8a" stroke-width="1.300"/><circle cx="${x}" cy="${y(x) + 9}" r="1" fill="#1e3a8a"/>` : ""}`,
    diyas: (x, i) => thread(x, 14) + `<g class="glow" data-delay="${-i * 0.5}"><circle cx="${x}" cy="${y(x) + 17}" r="10" fill="#fbbf24" opacity=".4"/><path d="M${x} ${y(x) + 9}q6 8 0 13q-6-5 0-13z" fill="#ff922b"/><path d="M${x} ${y(x) + 14}q3 4 0 7q-3-3 0-7z" fill="#fff3bf"/></g><path d="M${x - 11} ${y(x) + 21}h22q-2 10-11 10t-11-10z" fill="#c2410c"/><path d="M${x - 11} ${y(x) + 21}h22" stroke="#fbbf24" stroke-width="2"/>`,
    moons: (x, i) => (i % 2
      ? thread(x, 12) + `<path d="M${x} ${y(x) + 12}l2.400 5 5.600.7-4.100 3.800 1.100 5.500-5-2.800-5 2.800 1.100-5.500-4.100-3.800 5.600-.7z" fill="#f2c14e"/>`
      : thread(x, 10) + `<path d="M${x + 5} ${y(x) + 11}a10 10 0 1 0 4 15a8 8 0 1 1-4-15z" fill="#f2c14e"/>`),
    poms: (x, i, c) => `<circle cx="${x}" cy="${y(x) + 9}" r="9" fill="${c}"/><circle cx="${x - 3}" cy="${y(x) + 6}" r="3" fill="#fff" opacity=".45"/>`
  };
  function hangGarland(look) {
    const colors = look.hang === "bulbs" ? ["#ef4444", "#22c55e", "#f59e0b", "#3b82f6"] : look.colors;
    const pieces = Math.ceil(Math.max(screen.width, innerWidth) / 84) + 1;
    let html = "", n = 0;
    for (let k = 0; k < pieces; k++) {
      html += '<svg viewBox="0 0 120 58"><path d="M0 2Q60 22 120 2" fill="none" stroke="#a16207" stroke-width="1.600"/>' +
        [15, 45, 75, 105].map((x) => { const i = n++; return `<g class="sway" data-delay="${(-i * 0.43).toFixed(2)}">${HANG[look.hang](x, i, colors[i % colors.length])}</g>`; }).join("") + "</svg>";
    }
    const g = document.createElement("div");
    g.className = "fest-garland";
    g.setAttribute("aria-hidden", "true");
    g.innerHTML = html;
    g.querySelectorAll("[data-delay]").forEach((e) => (e.style.animationDelay = e.dataset.delay + "s"));
    header.prepend(g);
  }

  // ---------- Scene: the round drawing behind Leo, and what stands along the floor ----------
  const visual = hero.querySelector(".hero__visual");
  function setScene(name) {
    hero.querySelectorAll(".fest-halo, .fest-edge").forEach((e) => e.remove());
    const scene = name && window.ND_SCENES?.[name];
    if (!scene) return;
    const add = (cls, html, parent) => {
      const d = document.createElement("div");
      d.className = cls;
      d.setAttribute("aria-hidden", "true");
      d.innerHTML = html;
      parent.prepend(d);
    };
    add("fest-halo" + (scene.turn ? " is-turning" : ""), `<svg viewBox="-200 -200 400 400">${scene.halo}</svg>`, rig);
    const pieces = Math.ceil(Math.max(screen.width, innerWidth) / 170) + 1;
    if (!scene.edge) return; // the ordinary day keeps the floor clean
    const edge = `<svg viewBox="0 0 240 70">${scene.edge}</svg>`.repeat(pieces);
    add("fest-edge fest-edge--step", edge, visual); // on the step the machine stands on
    add("fest-edge", edge, visual);                 // along the floor
  }

  // ---------- Falling pieces: a canvas between the wall and the text ----------
  // Runs only while the hero is on screen, and is removed completely on normal days.
  const SIZE = { kite: [13, 23], powder: [10, 30], snow: [2, 5], petal: [6, 10], leaf: [7, 12], confetti: [6, 10], star: [5, 10], spark: [2, 4] };
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[(Math.random() * a.length) | 0];

  function makeSky(look) {
    const cv = document.createElement("canvas");
    cv.className = "fest-canvas";
    cv.setAttribute("aria-hidden", "true");
    hero.prepend(cv);
    const ctx = cv.getContext("2d");
    const rises = look.fall === "spark"; // sparks rise like lamp light
    let W = 0, H = 0, bits = [], raf = 0, last = 0, rocket = 1200, onScreen = true;

    const resizer = new ResizeObserver(() => {
      const d = Math.min(devicePixelRatio || 1, 1.5);
      W = hero.clientWidth; H = hero.clientHeight;
      cv.width = W * d; cv.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      if (!bits.length) for (let i = 0; i < want() * 0.7; i++) bits.push(drifting(true));
    });
    const watcher = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; onScreen ? play() : pause(); });

    const want = () => Math.min(34, Math.round(W / 40)); // fewer on phones
    const drifting = (anywhere) => ({
      c: pick(look.colors), s: rnd(...SIZE[look.fall]), x: rnd(0, W), y: anywhere ? rnd(0, H) : rises ? H + 20 : -30,
      vx: rnd(-10, 10), vy: (rises ? -1 : 1) * rnd(22, 58), a: rnd(0, 6.3), va: rnd(-1.4, 1.4), sway: rnd(0, 6.3), life: 9
    });
    function burstAt(x, y0, n, power) {
      for (let i = 0; i < n; i++) {
        const an = rnd(0, 6.3), v = rnd(0.35, 1) * power;
        bits.push({ c: pick(look.colors), s: rnd(...SIZE[look.fall]) * 0.85, x, y: y0, vx: Math.cos(an) * v, vy: Math.sin(an) * v, a: an, va: rnd(-5, 5), sway: 0, life: rnd(0.8, 1.4), burst: true });
      }
    }
    // pieces go faint behind the words: the left side on wide screens, the upper part on phones
    const clear = (b) => (b.burst ? 1 : Math.min(1, Math.max(0.22, W >= 1000 ? (b.x / W - 0.36) / 0.1 : (b.y / H - 0.46) / 0.1)));
    function draw(b) {
      const s = b.s, kind = look.fall;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.fillStyle = ctx.strokeStyle = b.c;
      ctx.globalAlpha = clear(b) * Math.min(1, b.life * 1.6) * (kind === "powder" ? 0.5 : kind === "snow" ? 0.85 : 1);
      ctx.beginPath();
      if (kind === "kite") {
        ctx.rotate(Math.sin(b.a) * 0.35);
        ctx.moveTo(0, -s); ctx.lineTo(s * 0.8, 0); ctx.lineTo(0, s); ctx.lineTo(-s * 0.8, 0); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(0, s); ctx.quadraticCurveTo(s * 0.8, s * 1.7, 0, s * 2.3); ctx.stroke();
        ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(0, s); ctx.moveTo(-s * 0.8, 0); ctx.lineTo(s * 0.8, 0); ctx.stroke();
      } else if (kind === "petal") {
        ctx.rotate(b.a); ctx.ellipse(0, 0, s, s * 0.5, 0, 0, 6.3); ctx.fill();
      } else if (kind === "leaf") {
        ctx.rotate(b.a); ctx.moveTo(0, -s); ctx.quadraticCurveTo(s * 0.7, 0, 0, s); ctx.quadraticCurveTo(-s * 0.7, 0, 0, -s); ctx.fill();
      } else if (kind === "confetti") {
        ctx.rotate(b.a); ctx.scale(1, Math.cos(b.a * 2)); ctx.rect(-s / 2, -s * 0.35, s, s * 0.7); ctx.fill();
      } else if (kind === "star") {
        ctx.rotate(b.a * 0.4);
        for (let i = 0; i < 10; i++) { const r = i % 2 ? s * 0.45 : s, an = (i * Math.PI) / 5; ctx.lineTo(Math.sin(an) * r, -Math.cos(an) * r); }
        ctx.fill();
      } else { // snow, powder, spark
        ctx.arc(0, 0, s, 0, 6.3); ctx.fill();
        if (kind === "spark") { ctx.globalAlpha *= 0.25; ctx.beginPath(); ctx.arc(0, 0, s * 2.8, 0, 6.3); ctx.fill(); }
      }
      ctx.restore();
    }
    function frame(t) {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      ctx.clearRect(0, 0, W, H);
      if (bits.length < want() && Math.random() < 0.08) bits.push(drifting());
      if (look.rockets && (rocket -= dt * 1000) < 0) {
        rocket = rnd(2600, 4800);
        burstAt(rnd(W * 0.35, W * 0.95), rnd(H * 0.1, H * 0.3), 24, 190);
      }
      bits = bits.filter((b) => {
        if (b.burst) { b.life -= dt; b.vy += 190 * dt; b.vx *= 1 - 1.2 * dt; }
        b.sway += dt; b.a += b.va * dt;
        b.x += (b.vx + (b.burst ? 0 : Math.sin(b.sway) * 16)) * dt;
        b.y += b.vy * dt;
        if (b.life <= 0) return false;
        draw(b);
        return rises && !b.burst ? b.y > -30 : b.y < H + 60;
      });
      raf = requestAnimationFrame(frame);
    }
    function play() { if (!raf && onScreen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    function pause() { cancelAnimationFrame(raf); raf = 0; }
    const onHide = () => (document.hidden ? pause() : play());
    const burst = (cx, cy, n = 16) => { const r = hero.getBoundingClientRect(); burstAt(cx - r.left, cy - r.top, n, 200); };
    const onTap = (e) => burst(e.clientX, e.clientY);

    resizer.observe(hero);
    watcher.observe(hero);
    document.addEventListener("visibilitychange", onHide);
    hero.addEventListener("pointerdown", onTap, { passive: true });
    return {
      burst,
      remove() {
        pause(); resizer.disconnect(); watcher.disconnect();
        document.removeEventListener("visibilitychange", onHide);
        hero.removeEventListener("pointerdown", onTap);
        cv.remove();
      }
    };
  }

  // =======================================================
  // PUT IT ON THE PAGE  (runs once the date is known, and when it changes)
  // =======================================================
  // The day itself:  full colours, falling pieces, garland, and Leo dressed for it.
  // The days before: the ordinary day with the garland and a countdown.
  // Ordinary days:   the brand's own calm scene. Solemn days: nothing moves.
  let current = null, garland = "";
  function setLook(name, theDay, solemn) {
    const scene = theDay && name ? name : solemn ? "" : "normal";
    if (garland !== name) {
      garland = name;
      header.querySelectorAll(".fest-garland").forEach((g) => {
        g.classList.add("is-leaving");
        setTimeout(() => g.remove(), still ? 0 : 450);
      });
      if (name) hangGarland(LOOKS[name]);
    }
    if (scene === current) return;
    current = scene;
    sky?.remove();
    sky = null;
    setScene(scene);
    dressLeo(LOOKS[scene]?.wear);
    if (scene && scene !== "normal") hero.dataset.look = scene;
    else hero.removeAttribute("data-look");
    if (LOOKS[scene] && !still) sky = makeSky(LOOKS[scene]);
  }

  let first = true;
  window.NDFestivalDate.onChange(({ stage, daysLeft, festivals }) => {
    const main = festivals[0];
    if (stage === "day") {
      const solemn = !main.look; // a solemn day stays plain, even when another festival overlaps
      const look = solemn ? "" : festivals.find((f) => LOOKS[f.look])?.look || "";
      setLook(look, !!look, solemn);
      leoLine = main.leo;
      setChip(chips[0], { icon: main.icon, text: festivals.map((f) => f.title).join(" & "), action: solemn ? "leo" : "cheer" });
      setChip(chips[1], { icon: "heart", text: main.chip, action: "leo" });
      Leo.setHello(main.leo, !solemn);
    } else if (stage === "before") {
      setLook(LOOKS[main.look] ? main.look : "", false);
      const when = daysLeft === 1 ? "tomorrow" : `in ${daysLeft} days`;
      leoLine = `${main.name} is ${when}. Need a banner in time?`;
      setChip(chips[0], { icon: main.icon, text: `${main.name} ${when}`, action: "leo" });
      setChip(chips[1], { icon: "spark", text: "Order your festival print", action: "flex" });
      Leo.setHello(leoLine);
    } else {
      setLook("", false);
      window.ND_FESTIVALS.normalChips.forEach((c, i) => setChip(chips[i], c));
      if (!first) Leo.setHello("Back to a normal day!");
    }
    first = false;
  });
})();

// Date tester (.datechecker): on your own computer, or with ?datechecker in the address
(function () {
  const local = ["", "localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  if (!local && !new URLSearchParams(location.search).has("datechecker")) return;
  const s = document.createElement("script");
  s.src = "festival/datechecker.js";
  document.body.append(s);
})();
