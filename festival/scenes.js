// =========================================================
// FESTIVAL SCENES  (drawings only: hero.js puts them on the page on the festival day)
//   halo   the large round drawing behind Leo and the machine   (400 × 400, centre 0,0)
//   turn   true = the halo turns very slowly
//   edge   what stands along the floor, one 240 × 70 piece, repeated
// One entry for each look in hero.js / hero.css, and "normal" for ordinary days.
// =========================================================
window.ND_SCENES = (function () {
  // the same shape n times around the centre
  const ring = (n, shape, start = 0) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${start + (360 / n) * i})">${shape}</g>`).join("");
  const petal = (from, to, w, fill, more = "") => `<path d="M0 ${-from}C${w} ${-(from + (to - from) * 0.4)} ${w * 0.7} ${-(to - (to - from) * 0.15)} 0 ${-to}C${-w * 0.7} ${-(to - (to - from) * 0.15)} ${-w} ${-(from + (to - from) * 0.4)} 0 ${-from}z" fill="${fill}" ${more}/>`;
  const dot = (r, size, fill) => `<circle cy="${-r}" r="${size}" fill="${fill}"/>`;
  const disc = (r, fill, more = "") => `<circle r="${r}" fill="${fill}" ${more}/>`;
  const line = (r, stroke, w) => `<circle r="${r}" fill="none" stroke="${stroke}" stroke-width="${w}"/>`;
  const at = (x, y, shape, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${shape}</g>`;
  const star = (r, fill) => `<path d="${Array.from({ length: 10 }, (_, i) => { const q = i % 2 ? r * 0.42 : r, a = (i * Math.PI) / 5; return `${i ? "L" : "M"}${(Math.sin(a) * q).toFixed(1)} ${(-Math.cos(a) * q).toFixed(1)}`; }).join("")}z" fill="${fill}"/>`;

  // rangoli: three rings of petals and two rings of dots
  const rangoli = (a, b, c, d) =>
    ring(16, petal(118, 188, 24, a)) + ring(16, dot(180, 5, d), 11.25) + line(116, d, 3) +
    ring(16, petal(62, 112, 17, b), 11.25) + ring(8, petal(8, 78, 26, c)) + ring(8, dot(72, 4.5, d), 22.5) + disc(15, d);

  // small things that stand on the floor (0,0 = bottom centre)
  const pine = (h, fill) => `<path d="M0 ${-h}l${h * 0.2} ${h * 0.34}h${-h * 0.08}l${h * 0.16} ${h * 0.3}h${-h * 0.08}l${h * 0.16} ${h * 0.36}h${-h * 0.72}l${h * 0.16} ${-h * 0.36}h${-h * 0.08}l${h * 0.16} ${-h * 0.3}h${-h * 0.08}z" fill="${fill}"/><path d="M0 ${-h}l${h * 0.12} ${h * 0.2}q${-h * 0.06} ${h * 0.05} ${-h * 0.12} 0t${-h * 0.12} 0z" fill="#fff"/>`;
  const diya = '<g class="glow"><circle cy="-32" r="19" fill="#fbbf24" opacity=".35"/><path d="M0-50q11 15 0 25-11-10 0-25z" fill="#ff922b"/><path d="M0-40q5 8 0 14-5-6 0-14z" fill="#fff3bf"/></g><path d="M-23-24h46q-4 22-23 22T-23-24z" fill="#c2410c"/><path d="M-23-24h46" stroke="#fbbf24" stroke-width="4"/>';
  const marigold = (r, a, b) => disc(r, a) + ring(8, dot(r * 0.78, r * 0.3, a)) + ring(6, dot(r * 0.42, r * 0.26, b)) + disc(r * 0.24, a);
  const lotus = (a, b) => [-62, 62, -34, 34].map((x, i) => `<g transform="rotate(${x})">${petal(0, 42, 13, i < 2 ? a : b)}</g>`).join("") + petal(0, 48, 13, a);
  const pot = (body, trim, top) => `<path d="M-14-44h28v6q18 8 15 22-3 16-20 16H-9q-17 0-20-16-3-14 15-22z" fill="${body}"/><path d="M-28-20h56M-16-41h32" stroke="${trim}" stroke-width="4"/>${top}`;
  const kalash = pot("#c2410c", "#ffd23f", [-52, -26, 0, 26, 52].map((x) => `<g transform="translate(0 -44) rotate(${x})">${petal(0, 24, 7, "#2b8a3e")}</g>`).join("") + '<circle cy="-54" r="9" fill="#7c4a21"/>');
  const foam = '<path d="M-14-44q-4-10 5-10 4-8 11-1 11-3 12 11z" fill="#fff"/>';
  const cone = (fill) => `<path d="M-26 0Q-8-14 0-42 8-14 26 0z" fill="${fill}"/><ellipse rx="30" ry="5" fill="#b45309"/>`;

  return {
    // an ordinary day: calm rings of light with the four printing inks circling them
    normal: {
      turn: true,
      halo: disc(192, "#ffd34a") + disc(154, "#ffe07c") + disc(116, "#ffedb0") + disc(78, "#fff8e2") + line(173, "#fff", 2) +
        [["#00a3e0", 0], ["#e5177b", 90], ["#1638c9", 180], ["#cf1329", 270]].map(([c, a]) => `<circle cx="0" cy="-173" r="13" fill="${c}" stroke="#fff" stroke-width="5" transform="rotate(${a - 38})"/>`).join("") + ring(4, dot(173, 4, "#fff"), 7),
      edge: ""
    },
    party: {
      turn: true,
      halo: ring(24, `<path d="M0-70V-150" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>`) + ring(24, dot(168, 4, "#ff6fae"), 7.5) + ring(12, dot(188, 6, "#5ad1e6")) + ring(12, `<path d="M0-30V-56" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`),
      edge: '<path d="M0 70V36h28V18h30v24h22V8h12V0h8v8h12v40h24V24h36v18h20V30h26v24h22v16z" fill="#130a33"/>' +
        [[36, 28], [48, 28], [36, 42], [88, 18], [100, 18], [88, 34], [100, 48], [146, 34], [160, 34], [146, 50], [196, 40], [208, 40], [10, 46], [222, 60]].map(([x, y], i) => `<rect class="${i % 3 ? "" : "glow"}" x="${x}" y="${y}" width="5" height="7" fill="#ffd23f"/>`).join("")
    },
    kites: {
      turn: true,
      halo: disc(86, "#ffd23f") + ring(20, `<path d="M-9-100 0-${168} 9-100z" fill="#ffd23f"/>`) + ring(20, `<path d="M-5-100 0-134 5-100z" fill="#fff3bf"/>`, 9) + line(74, "#ffb81c", 5),
      edge: '<path d="M0 70V44Q60 14 120 44T240 44V70z" fill="#6cb94b"/><path d="M0 70V58Q60 36 120 56T240 58V70z" fill="#3f9142"/>' + at(60, 68, pot("#c2410c", "#fff3bf", foam), 0.9) +
        [168, 180, 192].map((x, i) => `<path d="M${x} 68V${14 + i * 5}" stroke="#7a9a2e" stroke-width="5"/><path d="M${x} ${20 + i * 5}q12-14 22-8M${x} ${20 + i * 5}q-10-14-18-8" fill="none" stroke="#3f9142" stroke-width="3"/>`).join("")
    },
    india: {
      turn: true,
      halo: line(188, "#ff9933", 15) + line(171, "#ffffff", 15) + line(154, "#138808", 15) + line(118, "#12307a", 9) + ring(24, '<path d="M0-18 4-66 0-112-4-66z" fill="#12307a"/>') + ring(24, dot(110, 4.5, "#12307a"), 7.5) + disc(20, "#12307a"),
      edge: ["#ff9933", "#ffffff", "#138808"].map((c, i) => `<path d="M0 ${22 + i * 15}q60-18 120 0t120 0v16q-60 18-120 0t-120 0z" fill="${c}"/>`).join("")
    },
    flowers: { turn: true, halo: rangoli("#e8590c", "#c2255c", "#fff3bf", "#a3123a"), edge: [[20, "#e8590c", "#ffd23f"], [62, "#fff3bf", "#fab005"], [100, "#c2255c", "#ff8fab"], [140, "#e8590c", "#ffd23f"], [182, "#fff3bf", "#fab005"], [220, "#c2255c", "#ff8fab"]].map(([x, a, b]) => at(x, 58, marigold(20, a, b))).join("") },
    ugadi: { turn: true, halo: ring(18, petal(96, 190, 19, "#1c6b31")) + ring(18, petal(84, 150, 13, "#4caf50"), 10) + ring(12, petal(20, 86, 17, "#fff9db")) + ring(12, dot(84, 5, "#e8590c"), 15) + disc(20, "#fab005"), edge: at(60, 70, kalash, 0.95) + [118, 150, 182, 214].map((x, i) => at(x, 56, marigold(14, i % 2 ? "#fff9db" : "#e8590c", "#fab005"))).join("") + at(6, 56, marigold(14, "#fff9db", "#fab005")) },
    ganesh: { turn: true, halo: rangoli("#c92a2a", "#fff3d6", "#e8590c", "#7a1620"), edge: [0, 80, 160, 240].map((x) => at(x, 72, lotus("#d6336c", "#ffb3cc"), 1.05)).join("") + [40, 120, 200].map((x) => at(x, 60, marigold(12, "#c92a2a", "#ffd23f"))).join("") },
    shiva: {
      halo: disc(150, "#dfeaf6", 'opacity=".1"') + disc(124, "#dfeaf6", 'opacity=".14"') + '<path d="M38-104A112 112 0 1 0 104 62 92 92 0 1 1 38-104z" fill="#eef5fb"/>' + at(118, -120, star(9, "#fff")) + at(-150, -96, star(7, "#fff")) + at(146, -30, star(6, "#fff")),
      edge: '<path d="M0 70V50l36-32 26 24 40-40 44 44 30-24 64 40v8z" fill="#3c5d8f"/><path d="M36 18l12 11-9-1-7 5-8-4zM102 2l16 16-11-2-8 7-9-7-7 3zM176 22l13 8-10 1-7 3-6-3z" fill="#eef5fb"/>'
    },
    krishna: {
      halo: ring(11, '<path d="M0-40V-120" stroke="#7be0d0" stroke-width="3"/><ellipse cy="-150" rx="25" ry="42" fill="#1f9d6b"/><ellipse cy="-156" rx="17" ry="25" fill="#f4c95d"/><circle cy="-158" r="12.500" fill="#22b8cf"/><circle cy="-155" r="6.500" fill="#1e2f8a"/>'),
      turn: true,
      edge: at(60, 70, pot("#c2703a", "#f4c95d", foam), 0.95) + at(140, 72, lotus("#e64980", "#ffb3cc")) + at(206, 72, lotus("#ffffff", "#cfeef0"), 0.85)
    },
    eid: {
      halo: disc(168, "#f2c14e", 'opacity=".08"') + '<path d="M44-138A146 146 0 1 0 138 74 118 118 0 1 1 44-138z" fill="#f2c14e"/>' + at(112, -128, star(28, "#f2c14e")) + at(178, -62, star(10, "#fff")) + at(-166, -118, star(9, "#fff")),
      edge: '<path d="M0 70V54h20V22l5-12 5 12v32h22v-8q0-24 30-38 30 14 30 38v8h22V22l5-12 5 12v32h14q0-18 20-28 20 10 20 28h42v16z" fill="#06302d"/><path class="glow" d="M74 70V56q0-8 8-12 8 4 8 12v14zM174 70v-8q0-6 6-9 6 3 6 9v8z" fill="#f2c14e"/>'
    },
    holi: {
      halo: [[-96, -80, 70, "#ec4899"], [66, -118, 62, "#f59e0b"], [122, 6, 64, "#22c55e"], [-130, 52, 56, "#06b6d4"], [0, -20, 78, "#8b5cf6"]].map(([x, y, r, c]) => `<g transform="translate(${x} ${y})" fill="${c}" opacity=".82">${disc(r * 0.72, c)}${ring(9, `<ellipse cy="${-r * 0.74}" rx="${r * 0.16}" ry="${r * 0.3}"/>`, r)}${ring(5, `<circle cy="${-r * 1.18}" r="${r * 0.07}"/>`, r * 2)}</g>`).join(""),
      edge: [["#ec4899", 30], ["#f59e0b", 90], ["#22c55e", 150], ["#8b5cf6", 210]].map(([c, x]) => at(x, 65, cone(c))).join("")
    },
    lights: { turn: true, halo: disc(190, "#f7a928", 'opacity=".1"') + rangoli("#f7a928", "#e64980", "#ffe08a", "#fff4dc"), edge: [30, 90, 150, 210].map((x) => at(x, 70, diya)).join("") },
    xmas: {
      turn: true,
      halo: '<g opacity=".34" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none">' + ring(6, '<path d="M0 0V-182M0-138 30-170M0-138-30-170M0-88 34-122M0-88-34-122M0-44 20-64M0-44-20-64"/>') + "</g>",
      edge: at(28, 66, pine(58, "#1d7a5a")) + at(76, 66, pine(40, "#17694c")) + at(140, 66, pine(66, "#1d7a5a")) + at(188, 66, pine(46, "#17694c")) + at(226, 66, pine(34, "#1d7a5a")) + '<path d="M0 70V60Q60 48 120 60T240 60V70z" fill="#fff"/>'
    }
  };
})();
