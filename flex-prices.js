// =========================================================
// FLEX PRICES: the one place they are written (rupees, normal flex).
// First number = width in feet, then  length: price
// These are for the flex only. The design (₹100, in script.js) is added on top, so a size with a
// design comes to ₹100 more:  2 × 3 = 150 + 100 = ₹250
// =========================================================
window.ND_FLEX = {
  table: {
    2:  { 3: 150, 4: 170, 5: 200, 6: 250, 8: 300, 10: 350 },
    3:  { 3: 190, 4: 250, 5: 280, 6: 330, 8: 400, 10: 500 },
    4:  { 3: 250, 4: 300, 5: 350, 6: 400, 8: 530, 10: 650 },
    5:  { 3: 280, 4: 350, 5: 430, 6: 500, 8: 650, 10: 800 },
    6:  { 6: 666, 8: 777, 10: 950, 12: 1130, 15: 1400, 20: 1700 },
    8:  { 8: 1010, 10: 1250, 12: 1340, 15: 1700, 18: 2000, 20: 2222 },
    10: { 10: 1400, 12: 1700, 15: 2150, 18: 2600, 20: 2900, 30: 4444 }
  },
  times: { normal: 1, star: 2, vinyl: 2 }, // star flex and vinyl cost 2 × normal flex
  maxSide: 100,  // longer or wider than this: no price, "Order on WhatsApp" only
  joinFrom: 4,   // narrowest roll joined beside 10 ft pieces: 11 × 11 is printed as 14 × 11

  // Every listed size, for the buttons and the homepage table
  sizes() {
    return Object.entries(this.table).flatMap(([w, row]) => Object.entries(row).map(([h, price]) => ({
      w: +w, h: +h, prices: Object.fromEntries(Object.entries(this.times).map(([q, t]) => [q, price * t]))
    })));
  },

  // One piece from a roll: the listed price, or the next listed length.
  // Longer than the list: the longest listed price, continued at the same price per foot.
  sheet(w, len) {
    const row = this.table[w];
    const lengths = Object.keys(row).map(Number);
    const next = lengths.find((l) => l >= len);
    if (next) return { price: row[next], charged: next };
    const last = lengths[lengths.length - 1];
    return { price: (row[last] * len) / last, charged: len };
  },

  // Price for any size. `sheet` and `rolls` can be replaced for products with other prices.
  // → { ask: true } above the limit, otherwise { price, pieces: [{ w, len, n }], charged }
  quote(a, b, times = 1, rolls = Object.keys(this.table).map(Number), sheet = (w, len) => this.sheet(w, len)) {
    if (a > this.maxSide || b > this.maxSide) return { ask: true };
    const widest = rolls[rolls.length - 1];
    const ways = [[a, b], [b, a]]
      .filter(([side]) => side <= widest || Math.min(a, b) > widest) // join only when one piece can't do it
      .map(([side, len]) => {
        const n = side <= widest ? 0 : Math.floor(side / widest);
        const left = side - n * widest;
        const pieces = n ? [{ w: widest, len, n }] : [];
        if (left > 0) {
          const w = rolls.find((r) => r >= (n ? Math.max(left, this.joinFrom) : left));
          if (n && w === widest) pieces[0].n++; else pieces.push({ w, len, n: 1 });
        }
        const sheets = pieces.map((p) => ({ ...sheet(p.w, p.len), ...p }));
        const sum = (f) => sheets.reduce((t, s) => t + s.n * f(s), 0);
        return { price: sum((s) => Math.round(s.price * times)), area: sum((s) => s.w * s.charged), count: sum(() => 1), pieces, charged: sheets[0].charged };
      });
    // least material, then fewest pieces, then the lower price
    return ways.sort((x, y) => x.area - y.area || x.count - y.count || x.price - y.price)[0];
  }
};
