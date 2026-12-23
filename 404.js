// The "page not found" page: show which address was asked for, and let visitors fix the misprint.
(function () {
  const sheet = document.getElementById("misprint");
  const fix = document.getElementById("lostFix");
  const line = document.getElementById("lostPath");

  // textContent, never HTML: the address is written by whoever made the link
  let path = location.pathname;
  try { path = decodeURIComponent(path); } catch (e) { /* badly formed address: show it as it is */ }
  if (path !== "/404.html" && path !== "/404") {
    line.querySelector("b").textContent = path.length > 80 ? path.slice(0, 80) + "…" : path;
    line.hidden = false;
  }

  function toggle() {
    const fixed = sheet.classList.toggle("is-fixed");
    fix.setAttribute("aria-pressed", String(fixed));
    fix.textContent = fixed ? "Mess it up again" : "Fix the print";
    document.getElementById("lostSay").textContent = fixed ? "Leo lined up the colours. The page is still missing, though." : "";
  }
  fix.hidden = false;
  fix.addEventListener("click", toggle);
  document.getElementById("lostLeo").addEventListener("click", toggle);
})();
