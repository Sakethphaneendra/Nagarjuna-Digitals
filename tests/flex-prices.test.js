// Flex price list and joined sizes.   Run:  node --test tests/*.test.js
const { test } = require("node:test");
const assert = require("node:assert");
global.window = global.window || {};
require("../flex-prices.js");
const flex = window.ND_FLEX;
const price = (a, b, t) => flex.quote(a, b, t).price;
const cuts = (a, b) => flex.quote(a, b).pieces.map((p) => `${p.n}x ${p.w}x${p.len}`).join(" + ");

const LIST = `2x3 100 2x4 120 2x5 150 2x6 199 2x8 250 2x10 299 3x3 150 3x4 199 3x5 250 3x6 299 3x8 350 3x10 450
4x3 199 4x4 250 4x5 299 4x6 350 4x8 450 4x10 550 5x3 250 5x4 299 5x5 399 5x6 450 5x8 550 5x10 699
6x6 666 6x8 777 6x10 899 6x12 999 6x15 1399 6x20 1666 8x8 999 8x10 1199 8x12 1299 8x15 1666 8x18 1899 8x20 2222
10x10 1000 10x12 1566 10x15 2000 10x18 2333 10x20 2666 10x30 4444`.split(/\s+/);

test("all 42 listed prices, typed either way round", () => {
  assert.equal(LIST.length, 84); assert.equal(flex.sizes().length, 42);
  for (let i = 0; i < LIST.length; i += 2) {
    const [w, h] = LIST[i].split("x").map(Number), p = Number(LIST[i + 1]);
    assert.equal(price(w, h), p, LIST[i]); assert.equal(price(h, w), p, "turned " + LIST[i]);
    assert.equal(price(w, h, 2), p * 2, "star " + LIST[i]);
  }
});
test("a size between two listed sizes is charged as the next one", () => {
  assert.equal(price(2, 7), 250); assert.equal(price(1, 1), 100); assert.equal(price(7, 9), 1199); assert.equal(price(10, 11), 1566);
});
test("wider than 10 ft is joined from 10 ft pieces, never a 1 ft strip", () => {
  assert.equal(cuts(40, 40), "4x 10x40"); assert.equal(cuts(30, 40), "3x 10x40"); assert.equal(cuts(30, 30), "3x 10x30");
  assert.equal(price(30, 30), 3 * 4444);
  assert.equal(cuts(11, 11), "1x 10x11 + 1x 4x11"); assert.equal(price(11, 11), 1566 + 605);
  assert.equal(cuts(19, 19), "2x 10x19"); assert.equal(cuts(10, 40), "1x 10x40");
});
test("up to 100 × 100 has a price, anything more is asked on WhatsApp", () => {
  assert.ok(price(100, 100) > 0); assert.equal(cuts(100, 100), "10x 10x100");
  for (const [a, b] of [[101, 5], [5, 100.5], [150, 150]]) assert.deepEqual(flex.quote(a, b), { ask: true });
  for (let a = 0.5; a <= 100; a += 1.5) for (let b = 0.5; b <= 100; b += 3.5) {
    const q = flex.quote(a, b); assert.ok(Number.isInteger(q.price) && q.price > 0, `${a}x${b}`);
  }
});
