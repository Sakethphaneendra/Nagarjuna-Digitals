// =========================================================
// 15-YEAR ANNIVERSARY: the emblem counts up and lights one gold mark per year,
// the moments open one by one as you scroll (or when tapped).
// =========================================================
(function () {
  const section = document.getElementById("why");
  const emblem = document.getElementById("emblem");
  const num = document.getElementById("yearNum");
  const strip = document.getElementById("moments");
  const confetti = document.getElementById("confetti");
  if (!section || !emblem || !num || !strip || !confetti) return;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wide = window.matchMedia("(min-width: 1000px)");
  const ticks = [...document.getElementById("yearTicks").children];
  const moments = [...strip.children];

  // ---------- emblem ----------
  let counting = 0;
  function showYear(n) {
    num.textContent = n;
    ticks.forEach((t, i) => t.classList.toggle("is-lit", i < n));
  }
  function count() {
    clearInterval(counting);
    if (still) return showYear(15);
    let n = 1;
    showYear(n);
    counting = setInterval(() => { showYear(++n); if (n >= 15) { clearInterval(counting); throwConfetti(22); } }, 95);
  }

  // ---------- confetti: paper offcuts in the anniversary colours ----------
  const COLORS = ["#d8a63c", "#f4dc9a", "#ffffff", "#cf1329"];
  const rnd = (a, b) => a + Math.random() * (b - a);
  function piece(cls, vars) {
    const i = document.createElement("i");
    i.className = cls;
    i.style.background = COLORS[(Math.random() * COLORS.length) | 0];
    Object.entries(vars).forEach(([k, v]) => i.style.setProperty(k, v));
    confetti.append(i);
    return i;
  }
  function throwConfetti(n) {
    if (still) return;
    const box = section.getBoundingClientRect(), e = emblem.getBoundingClientRect();
    for (let k = 0; k < n; k++) {
      const a = rnd(0, Math.PI * 2), d = rnd(0.55, 1.1) * e.width;
      piece("burst", {
        left: e.left - box.left + e.width / 2 + "px", top: e.top - box.top + e.height / 2 + "px",
        "--dx": Math.cos(a) * d + "px", "--dy": Math.sin(a) * d * 0.8 + 90 + "px", "--r": rnd(-540, 540) + "deg"
      }).addEventListener("animationend", (ev) => ev.target.remove());
    }
  }
  if (!still) for (let k = 0; k < 16; k++) {
    piece("float", { left: rnd(1, 98) + "%", "--r": rnd(180, 700) + "deg", "--dx": rnd(-60, 60) + "px", "animation-duration": rnd(11, 19) + "s", "animation-delay": -rnd(0, 19) + "s" });
  }
  emblem.addEventListener("click", () => { count(); });

  // ---------- moments ----------
  let chosen = false; // once the visitor picks one, scrolling stops changing it
  function open(n) {
    if (moments[n].classList.contains("is-on")) return;
    moments.forEach((m, i) => {
      m.classList.toggle("is-on", i === n);
      m.classList.toggle("is-done", i < n);
      m.querySelector("button").setAttribute("aria-pressed", String(i === n));
    });
  }
  strip.addEventListener("click", (e) => {
    const li = e.target.closest(".moment");
    if (!li || !e.target.closest("button")) return;
    chosen = true;
    open(moments.indexOf(li));
    if (!wide.matches) strip.scrollTo({ left: li.offsetLeft - (strip.clientWidth - li.offsetWidth) / 2, behavior: still ? "auto" : "smooth" });
  });
  // phones: the photo nearest the middle is the open one
  let queued = false;
  const later = (fn) => () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; fn(); }); } };
  strip.addEventListener("scroll", later(() => {
    if (wide.matches) return;
    const mid = strip.scrollLeft + strip.clientWidth / 2;
    const gaps = moments.map((m) => Math.abs(m.offsetLeft + m.offsetWidth / 2 - mid));
    open(gaps.indexOf(Math.min(...gaps)));
  }), { passive: true });
  // wide screens: scrolling past walks through the story
  const onScroll = later(() => {
    if (chosen || !wide.matches) return;
    const r = strip.getBoundingClientRect(), h = innerHeight;
    const p = (h * 0.8 - r.top) / (h * 0.75);
    open(Math.max(0, Math.min(moments.length - 1, Math.floor(p * moments.length))));
  });

  // everything here sleeps while the section is off screen
  if (!("IntersectionObserver" in window)) return showYear(15);
  if (!still) showYear(1);
  new IntersectionObserver(([e]) => {
    section.classList.toggle("is-live", e.isIntersecting);
    window[e.isIntersecting ? "addEventListener" : "removeEventListener"]("scroll", onScroll, { passive: true });
  }).observe(section);
  new IntersectionObserver((en, io) => { if (en.some((e) => e.isIntersecting)) { io.disconnect(); count(); } }, { threshold: 0.5 }).observe(emblem);
})();
