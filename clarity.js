// =========================================================
// MICROSOFT CLARITY (recordings and heatmaps of visits, project zzbgh0tamm). Every page loads this once.
// It is a file because the security rules in _headers do not allow code inside the pages.
// Only runs on the real website, so previews and tests are not recorded.
// PRIVACY: everything inside an element with data-clarity-mask="true" is hidden in the recordings
// (the order forms, the WhatsApp buttons and the feedback sheet). Add it wherever customers type.
// =========================================================
(function () {
  if (!/^(www\.)?ndflex\.in$/.test(location.hostname)) return;
  window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };

  // fetched after the page itself has appeared
  function load() {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.clarity.ms/tag/zzbgh0tamm";
    document.head.append(s);
  }
  if (document.readyState === "complete") load(); else window.addEventListener("load", load, { once: true });
})();
