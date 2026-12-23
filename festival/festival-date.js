// =========================================================
// FESTIVAL DATE LOGIC  (which day is it, and what is on?)
// Knows nothing about how the page looks: hero.js listens with onChange().
// Everything is compared as an India date, "YYYY-MM-DD" in Asia/Kolkata.
// =========================================================
window.NDFestivalDate = (function () {
  const { FIXED, MOVABLE, DAYS_BEFORE } = window.ND_FESTIVALS;
  const listeners = [];
  let clockOffset = 0;         // real time minus this device's clock, in ms
  let source = "device clock";
  let testDate = null;         // only kept in memory: a refresh always returns to today
  let shown = null;

  const formatter = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" });
  function indiaDate(date) {
    const p = {};
    formatter.formatToParts(date).forEach((x) => (p[x.type] = x.value));
    return `${p.year}-${p.month}-${p.day}`;
  }
  function isDate(ymd) {
    if (!/^\d{4}-\d\d-\d\d$/.test(ymd || "")) return false;
    const d = new Date(ymd + "T00:00:00Z");
    return !isNaN(d) && d.toISOString().slice(0, 10) === ymd;
  }
  const dayNumber = (ymd) => Date.parse(ymd + "T00:00:00Z") / 864e5;

  const realToday = () => indiaDate(new Date(Date.now() + clockOffset));
  const today = () => testDate || realToday();

  // Every festival with its real dates around that day. The years either side are included,
  // so lead-ups and festivals that cross 31 December work.
  function around(ymd) {
    const year = Number(ymd.slice(0, 4));
    return [
      ...FIXED.flatMap((f) => [year - 1, year, year + 1].map((yr) => {
        const to = f.to || f.from;
        return { f, d: { from: `${yr}-${f.from}`, to: `${to < f.from ? yr + 1 : yr}-${to}` } };
      })),
      ...MOVABLE.flatMap((f) => Object.values(f.dates).map((d) => ({ f, d })))
    ];
  }

  // Every festival on that day (more than one when they overlap).
  // Shorter festivals come first, so a one-day festival inside a long one leads.
  function festivalsOn(ymd) {
    return around(ymd)
      .filter(({ d }) => ymd >= d.from && ymd <= (d.to || d.from))
      .map(({ f, d }) => {
        const day = dayNumber(ymd) - dayNumber(d.from);
        return { ...f, title: (f.days && f.days[day]) || f.name, check: d.check || "", length: dayNumber(d.to || d.from) - dayNumber(d.from) };
      })
      .sort((a, b) => a.length - b.length);
  }

  // What the website should show that day. Only ever one thing:
  //   stage "day"     it is the festival itself (this always wins)
  //   stage "before"  the nearest festival is `daysLeft` days away, inside its lead-up
  //   stage ""        an ordinary day
  function statusOn(ymd) {
    const festivals = festivalsOn(ymd);
    if (festivals.length) return { date: ymd, stage: "day", daysLeft: 0, festivals };
    const [next] = around(ymd)
      .map(({ f, d }) => ({ f, left: dayNumber(d.from) - dayNumber(ymd) }))
      .filter(({ f, left }) => f.look && left > 0 && left <= (f.before ?? DAYS_BEFORE))
      .sort((a, b) => a.left - b.left);
    return next
      ? { date: ymd, stage: "before", daysLeft: next.left, festivals: [{ ...next.f, title: next.f.name, check: "" }] }
      : { date: ymd, stage: "", daysLeft: 0, festivals: [] };
  }

  function update(force) {
    const now = today();
    if (!force && now === shown) return;
    shown = now;
    listeners.forEach((fn) => fn({ ...statusOn(now), testing: !!testDate }));
  }

  // The website's own server sends the real time with every reply, so a wrong clock on
  // the customer's phone doesn't matter. No internet, or no reply in 3 s → device clock.
  async function syncClock() {
    try {
      const stop = new AbortController();
      const timer = setTimeout(() => stop.abort(), 3000);
      const res = await fetch("favicon.ico?now=" + Date.now(), { method: "HEAD", cache: "no-store", signal: stop.signal });
      clearTimeout(timer);
      const t = Date.parse(res.headers.get("date"));
      if (t) { clockOffset = t - Date.now(); source = "website server"; }
    } catch (e) { /* offline, or opened as a file */ }
  }

  // Page left open overnight: check again when the customer comes back to it
  document.addEventListener("visibilitychange", () => { if (!document.hidden) update(); });

  // ...and switch by itself at midnight in India (UTC+5:30) if the page stays open
  function atMidnight() {
    const india = Date.now() + clockOffset + 198e5;
    setTimeout(() => { update(); atMidnight(); }, 864e5 - (india % 864e5) + 1000);
  }

  const ready = syncClock();
  ready.then(atMidnight);
  return {
    ready, today, realToday, festivalsOn, statusOn,
    clockSource: () => source,
    isTesting: () => !!testDate,
    setTestDate(ymd) {
      if (ymd !== null && !isDate(ymd)) return false;
      testDate = ymd;
      update(true);
      return true;
    },
    // calls fn now-ish (once the real date is known) and again whenever the day changes
    onChange(fn) {
      listeners.push(fn);
      ready.then(() => { shown = today(); fn({ ...statusOn(shown), testing: !!testDate }); });
    }
  };
})();
