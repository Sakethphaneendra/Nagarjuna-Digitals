// Local preview that behaves like Netlify: same headers (_headers), same blocked paths
// (_redirects) and 404.html with a real 404 status.   Run:  node tests/serve.js
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".xml": "application/xml", ".txt": "text/plain" };
const lines = (f) => fs.readFileSync(path.join(ROOT, f), "utf8").split(/\r?\n/).filter((l) => l.trim() && !l.trim().startsWith("#"));

const rules = [];
for (const l of lines("_headers")) {
  if (!/^\s/.test(l)) rules.push({ path: l.trim(), set: [] });
  else { const i = l.indexOf(":"); rules[rules.length - 1].set.push([l.slice(0, i).trim(), l.slice(i + 1).trim()]); }
}
const blocked = lines("_redirects").map((l) => l.trim().split(/\s+/)).filter((r) => r[2] === "404!").map((r) => r[0]);
const redirects = lines("_redirects").map((l) => l.trim().split(/\s+/)).filter((r) => r[0].startsWith("/") && /^30[12]!?$/.test(r[2]));
const matches = (rule, p) => (rule.endsWith("*") ? p.startsWith(rule.slice(0, -1)) : p === rule);

function handler(req, res) {
  let p;
  try { p = decodeURIComponent(req.url.split("?")[0]); } catch { p = "/bad-address"; }
  // On plain http://localhost "upgrade-insecure-requests" would break the page, so only that part is left out.
  for (const r of rules) if (matches(r.path, p)) r.set.forEach(([k, v]) => res.setHeader(k, v.replace("; upgrade-insecure-requests", "")));
  if (!["GET", "HEAD"].includes(req.method)) { res.statusCode = 405; res.setHeader("Allow", "GET, HEAD"); return res.end("Method Not Allowed"); }
  const go = redirects.find((r) => matches(r[0], p.replace(/(.)\/$/, "$1")));   // Netlify ignores a slash at the end
  if (go) { res.statusCode = parseInt(go[2], 10); res.setHeader("Location", go[1]); return res.end(); }
  let file = path.normalize(path.join(ROOT, p.endsWith("/") ? p + "index.html" : p));
  if (fs.existsSync(path.join(file, "index.html"))) { res.statusCode = 301; res.setHeader("Location", p + "/"); return res.end(); }   // /services → /services/
  const hidden = p.split("/").some((s) => s.startsWith(".")) || p.startsWith("/_");
  const ok = file.startsWith(ROOT + path.sep) && !hidden && !blocked.some((b) => matches(b, p)) && fs.existsSync(file) && fs.statSync(file).isFile();
  if (!ok) { res.statusCode = 404; file = path.join(ROOT, "404.html"); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  if (req.method === "HEAD") return res.end();
  fs.createReadStream(file).pipe(res);
}
module.exports = { handler, ROOT };
if (require.main === module) http.createServer(handler).listen(8765, "127.0.0.1", () => console.log("http://127.0.0.1:8765"));
