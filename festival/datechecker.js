// =========================================================
// DATE CHECKER  (for testing only: preview any festival)
//
// Appears on your own computer (localhost, or the file opened directly).
// On the live website customers never see or download it. To use it there, add
// ?datechecker to the address, for example  https://your-site/?datechecker
//
// The test date is kept in memory only: refreshing the page returns to today.
// =========================================================
(function () {
  const api = window.NDFestivalDate;
  const { FIXED, MOVABLE } = window.ND_FESTIVALS;

  document.head.append(Object.assign(document.createElement("link"), { rel: "stylesheet", href: "festival/datechecker.css" }));

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "datechecker";
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "dcPanel");

  const panel = document.createElement("div");
  panel.className = "dc-panel";
  panel.id = "dcPanel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Test a festival date");
  panel.innerHTML = `
    <label>Test date<input type="date" id="dcDate"></label>
    <label>Or jump to a festival<select id="dcList"></select></label>
    <div class="dc-row"><button type="button" id="dcPrev">Previous</button><button type="button" id="dcNext">Next</button></div>
    <p class="dc-info" id="dcInfo" role="status"></p>
    <button type="button" class="dc-reset" id="dcReset">Reset to today</button>`;
  document.body.append(btn, panel);
  const $ = (id) => document.getElementById(id);

  // every festival day on file, in date order
  const years = [...new Set(MOVABLE.flatMap((f) => Object.keys(f.dates)))].sort();
  const stops = [];
  const add = (from, to) => { for (let t = Date.parse(from); t <= Date.parse(to || from); t += 864e5) stops.push(new Date(t).toISOString().slice(0, 10)); };
  years.forEach((yr) => {
    FIXED.forEach((f) => add(`${yr}-${f.from}`, f.to && `${yr}-${f.to}`));
    MOVABLE.forEach((f) => f.dates[yr] && add(f.dates[yr].from, f.dates[yr].to));
  });
  const days = [...new Set(stops)].sort();
  const names = (d) => api.festivalsOn(d).map((f) => f.title).join(" & ");
  $("dcList").innerHTML = '<option value="">Choose…</option>' + days.map((d) => `<option value="${d}">${d}  ${names(d)}</option>`).join("");

  function step(dir) {
    const now = api.today();
    const to = dir > 0 ? days.find((d) => d > now) || days[0] : [...days].reverse().find((d) => d < now) || days[days.length - 1];
    api.setTestDate(to);
  }
  $("dcPrev").addEventListener("click", () => step(-1));
  $("dcNext").addEventListener("click", () => step(1));
  $("dcDate").addEventListener("change", (e) => { if (e.target.value) api.setTestDate(e.target.value); });
  $("dcList").addEventListener("change", (e) => { if (e.target.value) api.setTestDate(e.target.value); });
  $("dcReset").addEventListener("click", () => api.setTestDate(null));

  const toggle = (open) => {
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    if (open) $("dcDate").focus();
  };
  btn.addEventListener("click", () => toggle(panel.hidden));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { toggle(false); btn.focus(); } });

  api.onChange(({ date, stage, daysLeft, festivals, testing }) => {
    btn.classList.toggle("is-testing", testing);
    btn.textContent = testing ? `TEST DATE ${date}` : "Test date";
    $("dcDate").value = date;
    $("dcList").value = days.includes(date) ? date : "";
    $("dcReset").disabled = !testing;
    const lines = [
      testing ? `Showing ${date} (test)` : `Showing today, ${date}`,
      stage === "day" ? festivals.map((f) => f.title + (f.look ? "" : " (solemn: no decorations)")).join("\n")
        : stage === "before" ? `Lead-up: ${festivals[0].title} in ${daysLeft} day${daysLeft > 1 ? "s" : ""}` : "No festival: normal website"
    ];
    festivals.filter((f) => f.check).forEach((f) => lines.push(`Check the date: ${f.check}`));
    if (!years.includes(date.slice(0, 4))) lines.push(`Moon-based festivals are not on file for ${date.slice(0, 4)}, only fixed dates.`);
    if (testing) lines.push(`Real date: ${api.realToday()} (from ${api.clockSource()})`);
    $("dcInfo").textContent = lines.join("\n");
  });
})();
