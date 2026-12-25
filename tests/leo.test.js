// Leo on the feedback page and on the homepage.   Run:  node --test tests/leo.test.js
const { test } = require("node:test"), assert = require("node:assert/strict"), fs = require("fs"), path = require("path");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const pet = read("Src/Feedback/js/pet.js"), css = read("Src/Feedback/css/styles.css");

test("every answer has a reaction that Leo knows", () => {
  const box = {}; new Function("globalThis", read("Src/Feedback/js/config.js"))(box);
  const known = pet.slice(pet.indexOf("const REACTIONS"), pet.indexOf("function tickle"));
  for (const q of box.ND.config.questions) for (const o of q.options) assert.match(known, new RegExp(`^      ${o.pet}: `, "m"), o.label);
});
test("Leo's parts are one light picture", () => {
  assert.ok(fs.statSync(path.join(__dirname, "../Src/Feedback/assets/pet/leo-parts.webp")).size < 120 * 1024);
});
test("the canvas in the styles matches the area Leo is drawn in", () => {
  const [, x, y, w, h] = pet.match(/AREA = \{ x: (-?\d+), y: (-?\d+), w: (\d+), h: (\d+) \}/).map(Number);
  const rule = css.match(/\.pet__canvas \{([^}]*)\}/)[1], is = (name, v) => assert.ok(Math.abs(parseFloat(rule.match(new RegExp(name + ": (-?[\\d.]+)%"))[1]) - v) < 0.01, name);
  is("left", x / 7); is("top", y / 6); is("width", w / 7); is("height", h / 6);
});
test("reduced motion, a hidden pet and a closed sheet all stop the movement", () => {
  assert.match(pet, /if \(!active \|\| !seen \|\| reduceMotion\.matches\) return;/);
  assert.match(pet, /rest\(\) \{ active = false;/);
  assert.match(read("feedback.js"), /classList\.toggle\("fb-open", on\)/);
});
const home = read("leo.js"), page = read("index.html");
test("homepage Leo uses the same engine version as the feedback page", () => {
  const v = (s) => s.match(/const V = "(\?v=\d+)"/)[1];
  assert.equal(v(home), v(read("feedback.js")));
});
test("leo.js runs before hero.js, and both canvas sizes agree", () => {
  assert.ok(page.indexOf('src="leo.js"') > 0 && page.indexOf('src="leo.js"') < page.indexOf('src="hero.js"'));
  const rule = (s) => s.match(/\.pet__canvas \{([^}]*)\}/)[1], size = (s) => ["left", "top", "width", "height"].map((n) => s.match(new RegExp(`${n}: (-?[\\d.]+%)`))[1]).join();
  assert.equal(size(rule(read("hero.css"))), size(rule(css)));
});
test("his picture is only cut into parts once it has fully arrived", () => {
  assert.match(pet, /if \(!unit \|\| !loaded\) return;/);
});
test("every piece of festival clothing has a place on him, and only shapes he can draw", () => {
  const hero = read("hero.js"), on = hero.match(/WEAR_ON = \{([^}]*)\}/)[1];
  for (const [, item] of hero.matchAll(/wear: "(\w+)"/g)) assert.match(on, new RegExp(`\\b${item}: "(head|chest|paw|beads)"`), item);
  const wear = hero.slice(hero.indexOf("const WEAR = "), hero.indexOf("const WEAR_ON"));
  for (const [, tag] of wear.matchAll(/<(\w+)/g)) assert.ok(["path", "circle"].includes(tag), tag);
});
