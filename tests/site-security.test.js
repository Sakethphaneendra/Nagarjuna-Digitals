// Headers, 404 status, private files, secrets and unsafe code.   Run:  node --test tests/
const { test, before, after } = require("node:test");
const assert = require("node:assert");
const http = require("node:http"), fs = require("node:fs"), path = require("node:path");
const { execFileSync } = require("node:child_process");
const { handler, ROOT } = require("./serve.js");
let server, port;
before(() => new Promise((ok) => { server = http.createServer(handler).listen(0, "127.0.0.1", () => { port = server.address().port; ok(); }); }));
after(() => server.close());
const get = (p, method = "GET") => new Promise((ok, no) => http.request({ port, path: p, method, agent: false }, (r) => {
  let body = ""; r.on("data", (d) => (body += d)).on("end", () => ok({ status: r.statusCode, headers: r.headers, body }));
}).on("error", no).end());
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const own = execFileSync("git", ["ls-files", "-co", "--exclude-standard"], { cwd: ROOT, encoding: "utf8" })
  .split("\n").filter((f) => /\.(html|css|js|txt|xml)$/.test(f) && !f.startsWith("tests/") && fs.existsSync(path.join(ROOT, f)));

test("security headers are on pages, files and error pages", async () => {
  for (const p of ["/", "/script.js", "/no-such-page"]) {
    const { headers: h } = await get(p);
    const csp = h["content-security-policy"];
    assert.match(csp, /default-src 'none'/); assert.match(csp, /script-src 'self' https:\/\/www\.googletagmanager\.com\/gtm\.js https:\/\/www\.clarity\.ms\/tag\/ https:\/\/scripts\.clarity\.ms;/); assert.match(csp, /connect-src 'self' https:\/\/www\.google-analytics\.com https:\/\/\*\.clarity\.ms;/); assert.match(csp, /frame-ancestors 'none'/);
    assert.doesNotMatch(csp.replace("https://*.clarity.ms", ""), /unsafe-|\*/); // Clarity's receiving address changes, so all of its own are allowed
    assert.match(h["strict-transport-security"], /max-age=31536000/);
    assert.equal(h["x-content-type-options"], "nosniff");
    assert.equal(h["x-frame-options"], "DENY");
    assert.equal(h["referrer-policy"], "strict-origin-when-cross-origin");
    assert.match(h["permissions-policy"], /camera=\(\)/);
  }
});
test("unknown addresses give the custom page with status 404", async () => {
  for (const p of ["/no-such-page", "/a/b/c", "/index.php", "/%E0%A4%A", "/api/users", "/admin"]) {
    const r = await get(p);
    assert.equal(r.status, 404, p); assert.match(r.body, /This print went missing/, p);
  }
});
test("project files are not served, and folders cannot be escaped", async () => {
  for (const p of ["/docs/SECURITY-AUDIT.md", "/tests/serve.js", "/tools/pages.js", "/Src/Feedback/tests/reviews.test.js", "/.git/config", "/.gitignore", "/.env", "/_headers", "/..%2f..%2fwindows/win.ini"]) assert.equal((await get(p)).status, 404, p);
});
test("only GET and HEAD are answered", async () => assert.equal((await get("/", "POST")).status, 405));
test("no inline scripts, handlers or styles (the policy would block them)", () => {
  for (const f of own.filter((x) => x.endsWith(".html"))) {
    const s = read(f);
    assert.doesNotMatch(s, /\s(on[a-z]+|style)\s*=\s*["']/i, f); assert.doesNotMatch(s, /<style|javascript:/i, f);
    for (const [, attrs] of s.matchAll(/<script\b([^>]*)>/g)) assert.match(attrs, /src="|application\/ld\+json/, f);
  }
  for (const f of own.filter((x) => x.endsWith(".js"))) assert.doesNotMatch(read(f), /\beval\(|new Function|document\.write|insertAdjacentHTML/, f);
});
test("the Google tag is on every page once, first in the head, and hides WhatsApp messages from Google", () => {
  const pages = own.filter((f) => f.endsWith(".html") && !/^(google\w+|feedback\/index|Src\/Feedback\/Feedback)\.html$/.test(f)); // the last two only redirect
  assert.ok(pages.length >= 13);
  for (const f of pages) {
    const s = read(f);
    assert.match(s, /<head>\s*<script async src="\/google-tag\.js"><\/script>\s*<script async src="\/clarity\.js"><\/script>/, f); assert.equal(s.split("clarity.js").length, 2, f); assert.equal(s.split("google-tag.js").length, 2, f);
  }
  const tag = read("google-tag.js");
  assert.match(tag, /ndflex\\\.in\$\/\.test\(location\.hostname\)\) return/); assert.ok(tag.indexOf('type, hide, true') < tag.indexOf("gtm.js?id=GTM-M2JBFX36"));
  for (const [, sent] of tag.matchAll(/\bcount\("\w+", (\{[^}]*\})\)/g)) assert.doesNotMatch(sent, /: href|\.href|text|message/);   // only fixed names are counted
});
test("what customers type is hidden from Clarity recordings", () => {
  const s = read("index.html");
  for (const id of ["orderForm", "svcContactForm", "svcCta", "feedbackHost"]) assert.match(s, new RegExp(`id="${id}" data-clarity-mask="true"`), id);
  assert.match(read("clarity.js"), /ndflex\\\.in\$\/\.test\(location\.hostname\)\) return/);
});
test("links that open a new tab are isolated", () => {
  for (const [tag] of read("index.html").matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) assert.match(tag, /rel="[^"]*noopener/);
});
test("nothing that looks like a secret is in the website's files", () => {
  const bad = /AKIA[0-9A-Z]{16}|AIza[\w-]{35}|sk[-_](live|test|ant)[-_]\w+|gh[pousr]_\w{30,}|-----BEGIN [A-Z ]*PRIVATE KEY|(password|secret|api_?key|token)\s*[:=]\s*["'][^"']{6,}/i;
  for (const f of own) assert.doesNotMatch(read(f), bad, f);
});
test(".env files are ignored by Git", () => {
  for (const f of [".env", ".env.local"]) assert.equal(execFileSync("git", ["check-ignore", f], { cwd: ROOT, encoding: "utf8" }).trim(), f);
});
test("every file the pages ask for exists", async () => {
  for (const f of ["index.html", "404.html", "services/index.html", "our-work/index.html", "contact/index.html", "privacy/index.html", ...require("../tools/pages.js").PAGES.map((p) => p.slug + "/index.html")]) for (const [, u] of read(f).matchAll(/(?:src|href)="([^"#:]+?)(?:\?[^"]*)?"/g)) {
    const p = new URL(u, "http://site/" + f).pathname;
    assert.equal((await get(p)).status, p === "/feedback/" ? 302 : 200, f + " → " + u);
  }
});
