// =========================================================
// PHOTOS: the sliding photo strip, and the sheet that shows photos in full.
// Used by the service popup and by Our Work (script.js).
//   ND_PHOTOS.strip(element, onChange)            a row of photos: swipe, drag with the mouse, or go(n)
//   ND_PHOTOS.open({ title, photos, at, onClose }) the sheet; photos: [{ src, alt, text }]
// =========================================================
window.ND_PHOTOS = (function () {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  function strip(track, onChange) {
    const slides = new Map(); // src -> its slide, so a photo is never loaded or drawn twice
    let list = [], at = 0, aim = null;
    const width = () => track.clientWidth;

    function mark(tell) {
      list.forEach((p, i) => {
        const s = slides.get(p.src);
        const img = s.firstElementChild;
        if (Math.abs(i - at) <= 1 && !img.getAttribute("src")) img.src = p.src; // this photo and its neighbours only
        s.inert = i !== at;
      });
      if (tell) onChange(at);
    }
    // the browser slides the row; aim stops the photos passed on the way from being counted
    function go(n, smooth = true) {
      if (!list.length) return;
      const wraps = n < 0 || n >= list.length;
      at = (n + list.length) % list.length;
      const left = at * width();
      const glide = smooth && !wraps && !calm.matches;
      aim = glide && Math.abs(track.scrollLeft - left) > 1 ? left : null;
      track.scrollTo({ left, behavior: glide ? "smooth" : "instant" });
      mark(true);
    }
    function set(photos, n = 0) {
      list = photos;
      const keep = new Set(photos.map((p) => p.src));
      for (const src of slides.keys()) if (!keep.has(src)) slides.delete(src);
      photos.forEach((p, i) => {
        if (slides.has(p.src)) return;
        const s = document.createElement(track.dataset.tap ? "button" : "div");
        s.className = "strip__slide";
        if (track.dataset.tap) { s.type = "button"; s.setAttribute("aria-label", `${track.dataset.tap} ${i + 1}`); }
        const img = new Image();
        img.alt = p.alt || "";
        img.draggable = false;
        img.decoding = "async";
        img.onload = () => s.classList.add("is-ready");
        s.append(img);
        slides.set(p.src, s);
      });
      track.replaceChildren(...photos.map((p) => slides.get(p.src)));
      go(n, false);
    }

    track.addEventListener("scroll", () => {
      if (!list.length || !width()) return;
      if (aim !== null) { if (Math.abs(track.scrollLeft - aim) < 2) aim = null; return; }
      const n = Math.min(list.length - 1, Math.max(0, Math.round(track.scrollLeft / width())));
      if (n !== at) { at = n; mark(true); }
    }, { passive: true });
    // a finger or the wheel takes over from an arrow
    ["touchstart", "wheel"].forEach((ev) => track.addEventListener(ev, () => { aim = null; }, { passive: true }));
    new ResizeObserver(() => { if (list.length && width()) { aim = null; track.scrollTo({ left: at * width(), behavior: "instant" }); } }).observe(track);

    // mouse: hold and drag, like a finger
    let from = null, start = 0, moved = false;
    track.addEventListener("pointerdown", (e) => {
      moved = false;
      if (e.pointerType !== "mouse" || e.button || list.length < 2) return;
      from = e.clientX; start = track.scrollLeft; aim = null;
    });
    track.addEventListener("pointermove", (e) => {
      if (from === null) return;
      const dx = e.clientX - from;
      if (!moved) {
        if (Math.abs(dx) < 6) return;
        moved = true;
        track.classList.add("is-dragging");
        track.setPointerCapture(e.pointerId);
      }
      track.scrollLeft = start - dx;
    });
    const drop = (e) => {
      if (from === null) return;
      const dx = e.clientX - from;
      from = null;
      if (!moved) return;
      const first = Math.round(start / width());
      go(Math.min(list.length - 1, Math.max(0, first + (Math.abs(dx) > 50 ? -Math.sign(dx) : 0))));
      // the row snaps again once it has arrived
      setTimeout(() => track.classList.remove("is-dragging"), calm.matches ? 0 : 420);
    };
    track.addEventListener("pointerup", drop);
    track.addEventListener("pointercancel", drop);
    track.addEventListener("click", (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);

    return { set, go, next: () => go(at + 1), prev: () => go(at - 1), get at() { return at; } };
  }

  // ---------- the sheet ----------
  const sheet = document.getElementById("viewer");
  const $ = (id) => document.getElementById(id);
  const stage = $("viewerStrip");
  const views = sheet.querySelectorAll("[data-view]");
  let photos = [], done = null, closing = 0;

  const row = strip(stage, (n) => {
    $("viewerText").textContent = photos[n].text || "";
    $("viewerCount").textContent = `${n + 1} of ${photos.length}`;
  });
  function setView(view) {
    stage.classList.toggle("is-full", view === "full");
    views.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === view)));
  }

  function open(o) {
    if (sheet.open) return;
    photos = o.photos;
    done = o.onClose;
    $("viewerTitle").textContent = o.title;
    sheet.querySelectorAll(".viewer__nav").forEach((b) => { b.hidden = photos.length < 2; });
    setView("full");
    sheet.classList.remove("is-closing");
    sheet.style.transform = "";
    sheet.style.removeProperty("--shade");
    sheet.showModal();
    document.documentElement.style.overflow = "hidden";
    row.set(photos, o.at || 0); // needs its size, so only once it is on screen
  }
  function close() {
    if (!sheet.open || closing) return;
    sheet.classList.add("is-closing");
    sheet.style.transform = "";
    closing = setTimeout(() => sheet.close(), calm.matches ? 0 : 300);
  }
  sheet.addEventListener("close", () => {
    clearTimeout(closing);
    closing = 0;
    sheet.classList.remove("is-closing");
    document.documentElement.style.overflow = "";
    if (done) done(row.at);
    done = null;
  });
  sheet.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  sheet.addEventListener("click", (e) => { if (e.target === sheet && e.clientY < sheet.getBoundingClientRect().top) close(); }); // the dark part above
  sheet.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") row.next();
    if (e.key === "ArrowLeft") row.prev();
  });
  $("viewerClose").addEventListener("click", close);
  $("viewerPrev").addEventListener("click", row.prev);
  $("viewerNext").addEventListener("click", row.next);
  views.forEach((b) => b.addEventListener("click", () => setView(b.dataset.view)));

  // Pull down to close: from the top bar, or anywhere on a photo with a finger.
  // (Sideways finger movements belong to the strip: touch-action in popup.css.)
  let y0 = null, x0 = 0, dy = 0, lastY = 0, lastT = 0, speed = 0;
  sheet.addEventListener("pointerdown", (e) => {
    const bar = e.target.closest(".viewer__bar");
    if (!e.isPrimary || e.button || e.target.closest("button") || !(bar || (e.pointerType !== "mouse" && stage.contains(e.target)))) return;
    y0 = lastY = e.clientY; x0 = e.clientX; lastT = e.timeStamp; dy = speed = 0;
  });
  sheet.addEventListener("pointermove", (e) => {
    if (y0 === null) return;
    dy = Math.max(0, e.clientY - y0);
    if (!sheet.classList.contains("is-dragging")) {
      if (dy < 8 || dy < Math.abs(e.clientX - x0)) return;
      sheet.classList.add("is-dragging");
      sheet.setPointerCapture(e.pointerId);
    }
    if (e.timeStamp > lastT) speed = (e.clientY - lastY) / (e.timeStamp - lastT);
    lastY = e.clientY; lastT = e.timeStamp;
    sheet.style.transform = `translateY(${dy}px)`;
    sheet.style.setProperty("--shade", String(1 - dy / sheet.offsetHeight));
  });
  const release = (e) => {
    if (y0 === null) return;
    y0 = null;
    if (!sheet.classList.contains("is-dragging")) return;
    sheet.classList.remove("is-dragging");
    void sheet.offsetHeight; // glide on from where the finger left it
    if (e.type === "pointerup" && (dy > sheet.offsetHeight * 0.22 || speed > 0.6)) return close();
    sheet.style.transform = "";
    sheet.style.removeProperty("--shade");
  };
  sheet.addEventListener("pointerup", release);
  sheet.addEventListener("pointercancel", release);

  return { strip, open, get isOpen() { return sheet.open; } };
})();
