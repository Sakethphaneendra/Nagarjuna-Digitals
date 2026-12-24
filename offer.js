// =========================================================
// 15TH ANNIVERSARY OFFER: the one place its rules are written.
// The homepage section and the total in the order popup both use this.
// To end the offer: set `active` to false (the section and the coupon disappear).
// =========================================================
window.ND_OFFER = {
  active: true,
  code: "ND15",
  percent: 15,
  minOrder: 300,
  maxDiscount: 300,

  // Discount in rupees, to the paisa. Always worked out from the full order total,
  // so it can never be taken off twice.
  discount(orderTotal) {
    if (!this.active || !(orderTotal >= this.minOrder)) return 0;
    return Math.min(Math.round(orderTotal * this.percent) / 100, this.maxDiscount);
  },

  // ₹900, ₹1,999, ₹254.15
  rupees(n) {
    return "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
  }
};

// ---------- Homepage: what the offer is worth on typical orders ----------
if (typeof document !== "undefined") (function () {
  const offer = window.ND_OFFER;
  const section = document.getElementById("offer");
  if (!section) return;
  if (!offer.active) { section.hidden = true; return; }
  document.getElementById("offerSavings").innerHTML = [500, 1000, 1500, 2000]
    .map((t) => `<li><span>${offer.rupees(t)} order</span> <b>Save ${offer.rupees(offer.discount(t))}</b></li>`)
    .join("");
})();
