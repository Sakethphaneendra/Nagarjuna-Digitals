// Cuts Leo (Src/Feedback/assets/pet/stand.webp) into the parts that js/pet.js moves:
// body, face, one ear, one arm, one leg (each is mirrored for the other side) and the thumbs-up paw.
// Run by hand only when the drawing changes (needs ffmpeg):   node tools/leo-parts.js
const { execFileSync } = require("child_process");
const path = require("path");
const PET = path.join(__dirname, "..", "Src", "Feedback", "assets", "pet");
const W = 700, H = 600;

const load = (name) => execFileSync("ffmpeg", ["-v", "error", "-i", path.join(PET, name), "-f", "rawvideo", "-pix_fmt", "rgba", "-"], { maxBuffer: 1 << 26 });
const src = load("stand.webp"), winkSrc = load("wink.webp");

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

// colour + alpha at any point, blended between pixels
function at(img, x, y) {
  const x0 = Math.floor(x), y0 = Math.floor(y), out = [0, 0, 0, 0];
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    const px = x0 + i, py = y0 + j;
    if (px < 0 || py < 0 || px >= W || py >= H) continue;
    const k = (py * W + px) * 4, w = (i ? x - x0 : 1 - x + x0) * (j ? y - y0 : 1 - y + y0), a = img[k + 3] / 255 * w;
    out[0] += img[k] * a; out[1] += img[k + 1] * a; out[2] += img[k + 2] * a; out[3] += a;
  }
  if (out[3] > 0) for (let c = 0; c < 3; c++) out[c] /= out[3];
  return out;
}

// ---- the round body is an ellipse ----
const B = { x: 351, y: 317, rx: 233, ry: 219 };
function body(x, y) { // distance to its edge (minus = inside) and the outward direction
  const dx = x - B.x, dy = y - B.y, e = Math.hypot(dx / B.rx, dy / B.ry) || 1e-6;
  let nx = dx / B.rx ** 2, ny = dy / B.ry ** 2; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
  return { d: (e - 1) / (l / e), nx, ny };
}
const hash = (n) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
const fuzz = (x, y) => { const a = Math.atan2(y - B.y, x - B.x) * 60, i = Math.floor(a), t = a - i; return (mix(hash(i), hash(i + 1), t * t * (3 - 2 * t)) - 0.5) * 4; };

// ---- face patch: the smooth light-blue area plus everything drawn on it ----
const EYES = [[250.5, 260, 70, 75.5], [456, 260.5, 68.5, 75.5]];
const inEye = (x, y, grow) => EYES.some(([cx, cy, rx, ry]) => Math.hypot((x - cx) / (rx + grow), (y - cy) / (ry + grow)) < 1);
const inMouth = (x, y) => x > 318 && x < 390 && y > 262 && y < 346;
function blur(a, r) {
  const pass = (s, dx, dy) => { const o = new Float32Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let t = 0, n = 0; for (let k = -r; k <= r; k++) { const px = x + k * dx, py = y + k * dy; if (px >= 0 && py >= 0 && px < W && py < H) { t += s[py * W + px]; n++; } } o[y * W + x] = t / n; } return o; };
  return pass(pass(a, 1, 0), 0, 1);
}
// its outline, traced from the drawing (points joined by smooth curves)
const EDGE = [[159, 262], [163, 225], [180, 193], [208, 172], [250, 164], [295, 170], [325, 182], [352, 189], [379, 182], [410, 170], [455, 163], [497, 171], [525, 193], [541, 225], [545, 268], [540, 305], [522, 336], [495, 360], [455, 379], [405, 389], [352, 392], [300, 389], [248, 378], [208, 357], [180, 328], [165, 297]];
const line = EDGE.flatMap((p1, i) => {
  const n = EDGE.length, p0 = EDGE[(i + n - 1) % n], p2 = EDGE[(i + 1) % n], p3 = EDGE[(i + 2) % n];
  return Array.from({ length: 10 }, (_, j) => { const t = j / 10; return [0, 1].map((c) => 0.5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t * t + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t ** 3)); });
});
const face = new Float32Array(W * H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  let odd = false;
  for (let i = 0, j = line.length - 1; i < line.length; j = i++) { const [ax, ay] = line[i], [bx, by] = line[j]; if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) odd = !odd; }
  face[y * W + x] = odd ? 1 : 0;
}

// distance to the face's edge, by repeated sweeps (good enough for a 30px ring)
function distance(mask) {
  const d = new Float32Array(W * H).map((_, i) => (mask[i] ? 1e4 : 0));
  const relax = (k, j, c) => { if (d[j] + c < d[k]) d[k] = d[j] + c; };
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; relax(k, k - 1, 1); relax(k, k - W, 1); relax(k, k - W - 1, 1.414); relax(k, k - W + 1, 1.414); }
  for (let y = H - 2; y > 0; y--) for (let x = W - 2; x > 0; x--) { const k = y * W + x; relax(k, k + 1, 1); relax(k, k + W, 1); relax(k, k + W + 1, 1.414); relax(k, k + W - 1, 1.414); }
  return d;
}
const inside = distance(face), outside = distance(face.map((v) => 1 - v));

// the face without eyes, nose and mouth: colours flow in from around them
const clean = [0, 1, 2].map((c) => { const a = new Float32Array(W * H); for (let i = 0; i < W * H; i++) a[i] = src[i * 4 + c]; return a; });
const hole = [];
for (let y = 150; y < 400; y++) for (let x = 150; x < 556; x++) {
  const k = y * W + x;
  if (inEye(x, y, 9) || inMouth(x, y) || inside[k] < 13 || !face[k]) hole.push(k);   // the fringe too, so no fur sticks to the patch
}
for (const k of hole) { clean[0][k] = 104; clean[1][k] = 170; clean[2][k] = 250; }
const holeBack = hole.slice().reverse();
for (let n = 0; n < 900; n++) for (const a of clean) for (const k of (n & 1 ? hole : holeBack)) a[k] += ((a[k - 1] + a[k + 1] + a[k - W] + a[k + W]) / 4 - a[k]) * 1.6;

// fur for behind the face: the light and shade flow in from around it, the hairs come from the belly
const tone = [0, 1, 2].map((c) => { const a = new Float32Array(W * H); for (let i = 0; i < W * H; i++) a[i] = src[i * 4 + c]; return blur(blur(a, 5), 5); });
const hairs = [0, 1, 2].map((c) => tone[c].slice());
const under = [];
// below the face its shadow lies on the fur, so there the new fur reaches further
const reach = (y) => mix(13, 52, smooth(290, 370, y));
for (let y = 150; y < 450; y++) for (let x = 140; x < 566; x++) { const k = y * W + x; if (outside[k] < reach(y) || face[k]) under.push(k); }
const back = under.slice().reverse();
for (const k of under) { tone[0][k] = 40; tone[1][k] = 128; tone[2][k] = 240; }
for (let n = 0; n < 700; n++) for (const a of tone) for (const k of (n & 1 ? under : back)) a[k] += ((a[k - 1] + a[k + 1] + a[k - W] + a[k + W]) / 4 - a[k]) * 1.6;
const isUnder = new Uint8Array(W * H); for (const k of under) isUnder[k] = 1;

// ---- each part draws itself into its own box: (x, y) in the drawing → colour ----
const PARTS = {
  body: { box: [108, 86, 486, 462], at(x, y) {
    const { d } = body(x, y);
    const joint = (y < 200 && (x < 305 || x > 397)) || (y > 350 && y < 456 && (x < 178 || x > 524)) || (y > 485 && ((x > 200 && x < 345) || (x > 357 && x < 502)));
    const k = Math.round(y) * W + Math.round(x);
    let c = at(src, x, y);
    const a = c[3] * (joint ? 1 - smooth(-2.5, 2.5, d + fuzz(x, y) + (y > 350 && y < 456 ? 3 : 0)) : 1 - smooth(10, 14, d));
    if (isUnder[k]) {
      const m = Math.round(425 + (y - 160) * 0.32) * W + Math.round(351 + (x - 351) * 0.6);
      const t = face[k] ? 1 : 1 - smooth(reach(y) * 0.45, reach(y) - 1, outside[k]);
      c = [0, 1, 2].map((i) => mix(c[i], tone[i][k] + (src[m * 4 + i] - hairs[i][m]) * 1.15, t));
    }
    return [c[0], c[1], c[2], a];
  } },
  face: { box: [150, 154, 406, 250], at(x, y) {
    const k = Math.round(y) * W + Math.round(x);
    const a = smooth(-1, 3.5, (face[k] ? inside[k] : -outside[k]) + fuzz(x, y) * 0.28);
    return [clean[0][k], clean[1][k], clean[2][k], a];
  } },
  ear: { box: [146, 44, 164, 190], at(x, y) {
    const c = joined(x, y, (px, py) => px < 303 && py < 200, 62);
    c[3] *= 1 - smooth(0.93, 1.03, Math.hypot(Math.max(0, x - 222) / 78, Math.max(0, y - 96) / 104) + Math.max(0, 186 - x) * Math.max(0, y - 150) / 900); // round corners
    return c;
  } },
  leg: { box: [198, 436, 150, 164], at(x, y) { return joined(x, y, (px, py) => px > 209 && px < 345 && py > 480, 58); } },
  // the arm is turned to hang straight down; its hidden half mirrors the paw
  arm: { box: [0, 0, 92, 172], at(x, y) {
    const u = Math.SQRT1_2, CUT = 34, side = x - 46; let t = 126 - y; // t: paw centre 0 → shoulder
    if (t > CUT) t = 2 * CUT - t;
    return at(src, 98 + u * t + u * side, 440 - u * t + u * side);
  } },
  thumb: { box: [552, 226, 112, 150], at(x, y) {
    const c = at(winkSrc, x, y);
    const fist = 1 - smooth(0.95, 1.02, Math.hypot((x - 604) / 46, (y - 325) / 51)), up = smooth(573, 576, x) * (1 - smooth(300, 306, y));
    return [c[0], c[1], c[2], c[3] * Math.max(fist, up)];
  } },
};
// outside the body: the drawing itself; inside it: a mirror image, so a joint never shows a gap
function joined(x, y, where, depth) {
  const { d, nx, ny } = body(x, y);
  const HAIR = 6; // the body's own hairs reach this far out
  if (d >= HAIR) return where(x, y) ? at(src, x, y) : [0, 0, 0, 0];
  const r = 2 * (HAIR - d) + 1, c = where(x + nx * r, y + ny * r) ? at(src, x + nx * r, y + ny * r) : [0, 0, 0, 0];
  c[3] *= 1 - smooth(depth - 14, depth, -d);
  return c;
}

// ---- all parts on one sheet ----
const PLACE = { body: [0, 0], face: [488, 0], ear: [488, 252], leg: [654, 252], arm: [806, 252], thumb: [488, 444] };
const SW = 900, SH = 596, sheet = Buffer.alloc(SW * SH * 4);
for (const [name, part] of Object.entries(PARTS)) {
  const [bx, by, bw, bh] = part.box, [ox, oy] = PLACE[name];
  for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
    const c = part.at(bx + x, by + y), k = ((oy + y) * SW + ox + x) * 4;
    for (let i = 0; i < 3; i++) sheet[k + i] = clamp(Math.round(c[i]), 0, 255);
    sheet[k + 3] = clamp(Math.round(c[3] * 255), 0, 255);
  }
}
execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${SW}x${SH}`, "-i", "-", "-c:v", "libwebp", "-quality", "86", "-compression_level", "6", path.join(PET, "leo-parts.webp")], { input: sheet });
console.log("leo-parts.webp written");
