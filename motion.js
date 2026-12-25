// =========================================================
// SECTION TRANSITIONS: each block rises gently into place the first time it is reached.
// Without JavaScript, or with "reduce motion" on, everything is simply there.
// =========================================================
(function () {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const BLOCKS = ".offer .wrap > *, .head, .flexcard, .boardcard, .index, .years__top, .years__promise, .reviews__side, .quote, .faq .wrap > *, .contact__grid > *";
  const waiting = []; // in page order
  function show(el) {
    const i = waiting.indexOf(el);
    if (i < 0) return;
    // everything skipped above it (a menu link, a fast scroll) is simply there
    waiting.splice(0, i + 1).forEach((b) => { io.unobserve(b); b === el ? b.classList.add("is-risen") : b.classList.remove("rises"); });
  }
  const io = new IntersectionObserver((seen) => {
    // blocks that arrive together follow each other
    seen.filter((s) => s.isIntersecting).forEach((s, i) => { s.target.style.animationDelay = Math.min(i, 3) * 90 + "ms"; show(s.target); });
  }, { rootMargin: "0px 0px -9% 0px" });
  // Measure first, change after. A section that is not laid out yet (.later) is measured as a whole.
  const tops = new Map();
  const top = (el) => { if (!tops.has(el)) tops.set(el, el.getBoundingClientRect().top); return tops.get(el); };
  const below = [...document.querySelectorAll(BLOCKS)].filter((el) => {
    const section = el.closest(".later");
    return (section && top(section) >= window.innerHeight) || top(el) >= window.innerHeight; // already on screen: leave it alone
  });
  below.forEach((el) => {
    el.classList.add("rises");
    el.addEventListener("animationend", (e) => { if (e.target === el && e.animationName === "rise") { el.classList.remove("rises", "is-risen"); el.style.animationDelay = ""; } });
    el.addEventListener("focusin", () => show(el), { once: true }); // reached with the keyboard
    waiting.push(el);
    io.observe(el);
  });
})();
