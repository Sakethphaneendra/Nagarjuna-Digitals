// ND15 anniversary discount.   Run:  node --test tests/*.test.js
const { test } = require("node:test");
const assert = require("node:assert");
global.window = {};
require("../offer.js");
const offer = window.ND_OFFER;

test("discount matches the published examples", () => {
  for (const [total, off] of [[299, 44.85], [300, 45], [500, 75], [1000, 150], [1500, 225], [1999, 299], [2000, 299], [50000, 299]])
    assert.equal(offer.discount(total), off, `₹${total}`);
});
test("no discount below ₹299 or without a total", () => {
  for (const t of [0, 40, 298, 298.99, null, undefined, NaN]) assert.equal(offer.discount(t), 0);
});
test("never more than ₹299, and the limit is reached near ₹1,993.34", () => {
  assert.equal(offer.discount(1993), 298.95);
  assert.equal(offer.discount(1993.34), 299);
  for (let t = 0; t <= 5000; t += 0.5) assert.ok(offer.discount(t) <= 299);
});
test("switching the offer off removes the discount", () => {
  offer.active = false; assert.equal(offer.discount(1000), 0); offer.active = true;
});
test("amounts show paise only when needed", () => {
  assert.equal(offer.rupees(1999), "₹1,999"); assert.equal(offer.rupees(254.15), "₹254.15"); assert.equal(offer.rupees(562.5), "₹562.50");
});
