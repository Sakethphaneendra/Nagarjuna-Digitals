// ND15 anniversary discount.   Run:  node --test tests/*.test.js
const { test } = require("node:test");
const assert = require("node:assert");
global.window = {};
require("../offer.js");
const offer = window.ND_OFFER;

test("discount matches the published examples", () => {
  for (const [total, off] of [[300, 45], [500, 75], [1000, 150], [1500, 225], [1999, 299.85], [2000, 300], [50000, 300]])
    assert.equal(offer.discount(total), off, `₹${total}`);
});
test("no discount below ₹300 or without a total", () => {
  for (const t of [0, 40, 299, 299.99, null, undefined, NaN]) assert.equal(offer.discount(t), 0);
});
test("never more than ₹300, and the limit is reached at ₹2,000", () => {
  for (let t = 0; t <= 5000; t += 0.5) assert.ok(offer.discount(t) <= 300);
});
test("switching the offer off removes the discount", () => {
  offer.active = false; assert.equal(offer.discount(1000), 0); offer.active = true;
});
test("amounts show paise only when needed", () => {
  assert.equal(offer.rupees(1999), "₹1,999"); assert.equal(offer.rupees(254.15), "₹254.15"); assert.equal(offer.rupees(562.5), "₹562.50");
});
