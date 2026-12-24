// =========================================================
// FLEX PRICES: the one place they are written (rupees, normal flex).
// First number = width in feet, then  length: price
// =========================================================
window.ND_FLEX = {
  table: {
    2:  { 3: 100, 4: 120, 5: 150, 6: 199, 8: 250, 10: 299 },
    3:  { 3: 150, 4: 199, 5: 250, 6: 299, 8: 350, 10: 450 },
    4:  { 3: 199, 4: 250, 5: 299, 6: 350, 8: 450, 10: 550 },
    5:  { 3: 250, 4: 299, 5: 399, 6: 450, 8: 550, 10: 699 },
    6:  { 6: 666, 8: 777, 10: 899, 12: 999, 15: 1399, 20: 1666 },
    8:  { 8: 999, 10: 1199, 12: 1299, 15: 1666, 18: 1899, 20: 2222 },
    10: { 10: 1000, 12: 1566, 15: 2000, 18: 2333, 20: 2666, 30: 4444 }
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
