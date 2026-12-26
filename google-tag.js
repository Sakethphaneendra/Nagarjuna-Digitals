// =========================================================
// GOOGLE TAG (visitor statistics, container GTM-M2JBFX36). Every page loads this file once.
// It is a file because the security rules in _headers do not allow code inside the pages.
// Only runs on the real website, so previews and tests are not counted as visitors.
// =========================================================
(function () {
  if (!/^(www\.)?ndflex\.in$/.test(location.hostname)) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag("js", new Date());

  // PRIVACY: Google notes the address of every outside link that is tapped, and our WhatsApp links carry
  // the customer's order, name and notes. While Google looks at the tap the link is only wa.me/<number>.
  // It is put back before the browser opens it, so the full message still reaches WhatsApp.
  let hidden = null;
  function putBack() {
    if (hidden) hidden.link.href = hidden.href;
    hidden = null;
  }
  function hide(e) {
    putBack();
    // composedPath also sees links inside the feedback sheet
    const link = e.composedPath().find((n) => n.localName === "a" && /^https:\/\/wa\.me\/\d+\?/.test(n.href));
    if (!link) return;
    hidden = { link, href: link.href };
    link.href = link.href.split("?")[0];
    setTimeout(putBack);
  }
  for (const type of ["click", "auxclick"]) {
    window.addEventListener(type, hide, true);   // the first to hear of the tap
    window.addEventListener(type, putBack);      // the last, just before the link opens
  }

  // Google's file is large, so it is fetched after the page itself has appeared
  function load() {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=GTM-M2JBFX36";
    document.head.append(s);
  }
  if (document.readyState === "complete") load(); else window.addEventListener("load", load, { once: true });
})();
