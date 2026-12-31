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

  // WHAT WE COUNT: taps on WhatsApp, phone and directions links, and opening an order popup.
  // Google gets only the names written here (which button, where on the page), never the link or the message.
  function count(name, details) { gtag("event", name, Object.assign({ send_to: "G-547NHLF9YC" }, details)); }
  const PHONES = { "tel:+919063933933": "office", "tel:+919000606262": "owner" };
  function noteTap(e) {
    if (e.type === "auxclick" && e.button !== 1) return;   // a right click opens nothing
    const path = e.composedPath().filter((n) => n.localName);
    const order = path.find((n) => n.dataset.svcOpen);
    if (order) return count("order_popup_open", { service: order.dataset.svcOpen });
    const link = path.find((n) => n.localName === "a" && n.href);
    if (!link) return;
    const href = link.href;
    const place = path.slice(path.indexOf(link)).map((n) => n.id || (/^(header|footer)$/.test(n.localName) ? n.localName : "")).find(Boolean) || "page";
    setTimeout(() => {
      if (e.defaultPrevented) return;                      // an unfinished order: nothing was opened
      if (/^https:\/\/wa\.me\//.test(href)) count("whatsapp_click", { place });
      else if (PHONES[href]) count("phone_click", { place, phone: PHONES[href] });
      else if (/^https:\/\/www\.google\.com\/maps/.test(href)) count("directions_click", { place });
    });
  }
  for (const type of ["click", "auxclick"]) window.addEventListener(type, noteTap, true);

  // Google's file is large, so it is fetched after the page itself has appeared
  function load() {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=GTM-M2JBFX36";
    document.head.append(s);
  }
  if (document.readyState === "complete") load(); else window.addEventListener("load", load, { once: true });
})();
