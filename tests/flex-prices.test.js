// Flex price list and joined sizes.   Run:  node --test tests/*.test.js
const { test } = require("node:test");
const assert = require("node:assert");
global.window = global.window || {};
require("../flex-prices.js");
const flex = window.ND_FLEX;
const price = (a, b, t) => flex.quote(a, b, t).price;
const cuts = (a, b) => flex.quote(a, b).pieces.map((p) => `${p.n}x ${p.w}x${p.len}`).join(" + ");

const LIST = `2x3 150 2x4 170 2x5 200 2x6 250 2x8 300 2x10 350
3x3 190 3x4 250 3x5 280 3x6 330 3x8 400 3x10 500
4x3 250 4x4 300 4x5 350 4x6 400 4x8 530 4x10 650
5x3 280 5x4 350 5x5 430 5x6 500 5x8 650 5x10 800
6x6 666 6x8 777 6x10 950 6x12 1130 6x15 1400 6x20 1700
8x8 1010 8x10 1250 8x12 1340 8x15 1700 8x18 2000 8x20 2222
10x10 1400 10x12 1700 10x15 2150 10x18 2600 10x20 2900 10x30 4444`.split(/\s+/);

test("all 42 listed prices, typed either way round", () => {
  assert.equal(LIST.length, 84); assert.equal(flex.sizes().length, 42);
  for (let i = 0; i < LIST.length; i += 2) {
    const [w, h] = LIST[i].split("x").map(Number), p = Number(LIST[i + 1]);
    assert.equal(price(w, h), p, LIST[i]); assert.equal(price(h, w), p, "turned " + LIST[i]);
    assert.equal(price(w, h, 2), p * 2, "star " + LIST[i]);
  }
});
test("flex + ₹100 design = the owner's price list (6x6, 6x8, 10x30 and 8x20 keep their earlier flex price)", () => {
  const design = Number(/first: (\d+)/.exec(require("fs").readFileSync(require("path").join(__dirname, "../script.js"), "utf8"))[1]);
  assert.equal(design, 100);
  const total = "2x3 250 2x4 270 2x5 300 2x6 350 2x8 400 2x10 450 3x3 290 3x4 350 3x5 380 3x6 430 3x8 500 3x10 600 4x3 350 4x4 400 4x5 450 4x6 500 4x8 630 4x10 750 5x3 380 5x4 450 5x5 530 5x6 600 5x8 750 5x10 900 6x10 1050 6x12 1230 6x15 1500 6x20 1800 8x8 1110 8x10 1350 8x12 1440 8x15 1800 8x18 2100 10x10 1500 10x12 1800 10x15 2250 10x18 2700 10x20 3000".split(" ");
  assert.equal(total.length, 76);
  for (let i = 0; i < total.length; i += 2) { const [w, h] = total[i].split("x").map(Number); assert.equal(price(w, h) + design, Number(total[i + 1]), total[i]); }
});
test("a size between two listed sizes is charged as the next one", () => {
  assert.equal(price(2, 7), 300); assert.equal(price(1, 1), 150); assert.equal(price(7, 9), 1250); assert.equal(price(10, 11), 1700);
});
test("wider than 10 ft is joined from 10 ft pieces, never a 1 ft strip", () => {
  assert.equal(cuts(40, 40), "4x 10x40"); assert.equal(cuts(30, 40), "3x 10x40"); assert.equal(cuts(30, 30), "3x 10x30");
  assert.equal(price(30, 30), 3 * 4444);
  assert.equal(cuts(11, 11), "1x 10x11 + 1x 4x11"); assert.equal(price(11, 11), 1700 + 715);
  assert.equal(cuts(19, 19), "2x 10x19"); assert.equal(cuts(10, 40), "1x 10x40");
});
test("up to 100 × 100 has a price, anything more is asked on WhatsApp", () => {
  assert.ok(price(100, 100) > 0); assert.equal(cuts(100, 100), "10x 10x100");
  for (const [a, b] of [[101, 5], [5, 100.5], [150, 150]]) assert.deepEqual(flex.quote(a, b), { ask: true });
  for (let a = 0.5; a <= 100; a += 1.5) for (let b = 0.5; b <= 100; b += 3.5) {
    const q = flex.quote(a, b); assert.ok(Number.isInteger(q.price) && q.price > 0, `${a}x${b}`);
  }
});
