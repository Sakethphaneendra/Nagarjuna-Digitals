// Festival calendar checks.   Run:  node --test tests/
const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");

// Load the two real browser files with a pretend clock. `iso` is the visitor's moment in UTC.
function load(iso) {
  const at = Date.parse(iso);
  class FakeDate extends Date {
    constructor(...a) { super(...(a.length ? a : [at])); }
    static now() { return at; }
  }
  const store = { getItem: () => null, setItem() {}, removeItem() {} };
  const w = { Date: FakeDate, Intl, setTimeout: () => 0, clearTimeout() {}, console, URLSearchParams, AbortController,
    location: { search: "", hostname: "example.com", origin: "https://example.com", href: "https://example.com/" },
    performance: { now: () => 0 }, sessionStorage: store, localStorage: store,
    document: { addEventListener() {}, hidden: false, visibilityState: "visible" }, addEventListener() {},
    fetch: () => Promise.reject(new Error("offline")) };
  w.window = w;
  vm.createContext(w);
  for (const f of ["festivals.js", "festival-date.js"]) vm.runInContext(fs.readFileSync(path.join(__dirname, "../festival", f), "utf8"), w);
  return w;
}
const { NDFestivalDate: api, ND_FESTIVALS: data } = load("2027-06-01T06:00:00Z");
const show = (d) => { const s = api.statusOn(d); return [s.stage, s.festivals[0]?.name, s.daysLeft].filter(Boolean).join(" / "); };

test("New Year: lead-up from 30 December, eve on the 31st, celebration on 1 January", () => {
  assert.equal(show("2026-12-29"), "");
  assert.equal(show("2026-12-30"), "before / New Year / 2");
  assert.equal(show("2026-12-31"), "day / New Year's Eve");
  assert.equal(show("2027-01-01"), "day / New Year");
  assert.equal(show("2027-01-02"), "");
});
test("a festival on 14 January starts its lead-up on the 12th, not the 11th", () => {
  const day = api.statusOn("2027-01-14");
  assert.equal(day.stage, "day");
  assert.equal(show("2027-01-11"), "");
  assert.equal(api.statusOn("2027-01-12").stage, "before");
});
test("Republic Day lead-up and end", () => {
  assert.equal(show("2027-01-23"), "");
  assert.match(show("2027-01-24"), /^before \/ .* \/ 2$/);
  assert.match(show("2027-01-25"), /^before \/ .* \/ 1$/);
  assert.equal(api.statusOn("2027-01-26").stage, "day");
  assert.equal(show("2027-01-27"), "");
});
test("every day of 2026 to 2028 shows at most one stage, and lead-ups never exceed the limit", () => {
  for (let t = Date.UTC(2026, 0, 1); t < Date.UTC(2029, 0, 1); t += 864e5) {
    const d = new Date(t).toISOString().slice(0, 10), s = api.statusOn(d), real = api.festivalsOn(d);
    assert.equal(s.stage === "day", real.length > 0, d);
    if (s.stage === "before") {
      assert.equal(s.festivals.length, 1, d);
      assert.ok(s.festivals[0].look, d + ": a solemn day must not get a lead-up");
      assert.ok(s.daysLeft >= 1 && s.daysLeft <= data.DAYS_BEFORE, d);
    }
  }
});
test("days change at midnight in India, whatever the visitor's own time zone", () => {
  assert.equal(load("2026-12-31T18:29:00Z").NDFestivalDate.today(), "2026-12-31"); // 11:59 pm in India
  assert.equal(load("2026-12-31T18:31:00Z").NDFestivalDate.today(), "2027-01-01"); // 12:01 am in India
});
test("a festival that crosses 31 December is on in both years", () => {
  const w = load("2027-06-01T06:00:00Z");
  w.ND_FESTIVALS.FIXED.push({ name: "Long", from: "12-27", to: "01-03", look: "party" });
  const on = (d) => w.NDFestivalDate.festivalsOn(d).some((f) => f.name === "Long");
  assert.deepEqual(["2026-12-26", "2026-12-27", "2027-01-03", "2027-01-04"].map(on), [false, true, true, false]);
});
