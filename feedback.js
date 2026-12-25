// Feedback sheet: the page in Src/Feedback, shown over the website.
// Opens from any [data-feedback] link and from ndflex.in/feedback (see _redirects).
// Its files load only when it is first opened. Back closes it, one step at a time.
(function () {
  const sheet = document.getElementById("feedbackSheet");
  const host = document.getElementById("feedbackHost");
  const status = document.getElementById("feedbackStatus");
  const onSite = location.protocol.startsWith("http"); // false when the file is opened from a folder
  // Full addresses, so it also works when the website is previewed from inside another folder
  const SITE = new URL(".", document.currentScript.src).href;
  const BASE = SITE + "Src/Feedback/";
  const V = "?v=3"; // raise this (and V in leo.js) when a file in Src/Feedback changes, so nobody gets half of an old version
  let loading = null;
  let closing = 0;

  const add = (parent, tag, props) => new Promise((resolve, reject) => {
    parent.append(Object.assign(document.createElement(tag), props, { onload: resolve, onerror: reject }));
  });

  // A shadow root keeps this page's styles and the feedback styles apart
  async function load() {
    const root = host.shadowRoot || host.attachShadow({ mode: "open" });
    const app = document.createElement("div");
    app.id = "app";
    root.replaceChildren();
    window.ND = { root: app };
    add(document.head, "link", { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Baloo+2:wght@500..800&display=swap" }).catch(() => {});
    await Promise.all([
      add(root, "link", { rel: "stylesheet", href: BASE + "css/styles.css" + V }),
      ...["config", "reviews", "components", "pet"].map((f) => add(document.head, "script", { src: `${BASE}js/${f}.js${V}`, async: false })),
    ]);
    root.append(app);
    await add(document.head, "script", { src: BASE + "js/app.js" + V });
  }

  // While the sheet is up, the page behind it stands still: all the phone's power goes to the pet
  function cover(on) {
    document.documentElement.style.overflow = on ? "hidden" : "";
    document.documentElement.classList.toggle("fb-open", on);
    document.dispatchEvent(new Event("feedback:toggle"));
  }

  function show() {
    clearTimeout(closing);
    sheet.classList.remove("is-closing");
    if (!sheet.open) sheet.showModal();
    cover(true);
    if (loading) return;
    status.textContent = "Loading…";
    loading = load().then(() => { status.textContent = ""; }).catch(() => {
      loading = null; // the next opening tries again
      status.textContent = "The feedback page did not load. Please check your internet and open it again.";
    });
  }

  function hide() {
    if (!sheet.open || sheet.classList.contains("is-closing")) return;
    sheet.classList.add("is-closing");
    cover(false);
    closing = setTimeout(() => { sheet.close(); sheet.classList.remove("is-closing"); }, reduceMotion ? 0 : 260);
  }

  // Every step inside the sheet is one entry in the browser's history; `depth` counts them
  function open() {
    if (sheet.open && !sheet.classList.contains("is-closing")) return;
    history.pushState({ feedback: 0, depth: 1 }, "", onSite ? SITE + "feedback" : "");
    show();
    host.dispatchEvent(new Event("feedback:open"));
  }
  function close() {
    hide();
    if (history.state?.depth) history.go(-history.state.depth);
  }

  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-feedback]") || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    open();
  });
  document.getElementById("feedbackClose").addEventListener("click", close);
  sheet.addEventListener("click", (e) => { if (e.target === sheet) close(); });       // the dark area above
  sheet.addEventListener("cancel", (e) => { e.preventDefault(); close(); });          // Escape
  sheet.addEventListener("close", () => cover(false));
  window.addEventListener("popstate", (e) => (e.state?.depth ? show() : hide()));

  if (location.hash === "#feedback") {
    history.replaceState(null, "", location.pathname);
    open();
  }
})();
