// Service pages, their links and Google data.   Run:  node --test tests/*.test.js
const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs"), path = require("node:path");
const { PAGES, SERVICES, PRICE, render, footer, ROOT } = require("../tools/pages.js");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8").replace(/\r\n/g, "\n");   // Git on Windows may change line endings
const ALL = ["services", "our-work", "contact", "privacy", ...PAGES.map((p) => p.slug)];
const shown = (s) => s.replace(/&amp;/g, "&");

test("each page is exactly what tools/pages.js writes (run it after a price change)", () => {
  for (const p of PAGES) assert.equal(read(p.slug + "/index.html"), render(p), p.slug);
});
test("prices on the service pages match the order popup", () => {
  const js = read("script.js");
  for (const code of [`card: ${PRICE.cards}`, `sunboard: ${PRICE.sunboard}`, `standee: ${PRICE.standee}`, `vinyl: ${PRICE.vinyl}`, `normal: ${PRICE.a4}`, `normal: ${PRICE.a3}`, `first: ${PRICE.design}`, `Renting is ₹${PRICE.standeeRent}`, `₹${PRICE.sunboard2x3design.toLocaleString("en-IN")} with our design`]) assert.ok(js.includes(code), code);
});
test("titles, descriptions and headings are unique and a good length", () => {
  const seen = { title: new Set(), desc: new Set(), h1: new Set() };
  for (const slug of ["", ...ALL]) {
    const s = read(path.join(slug, "index.html"));
    const title = shown(s.match(/<title>(.*?)<\/title>/)[1]), desc = shown(s.match(/name="description" content="([^"]*)"/)[1]);
    assert.ok(title.length <= 62, slug + " title " + title.length); assert.ok(desc.length >= 90 && desc.length <= 170, slug + " description " + desc.length);
    assert.match(title, slug ? /ND Flex/ : /Nagarjuna Digitals/, slug); assert.match(s, /ND Flex by Nagarjuna Digitals/, slug);
    assert.equal(s.match(/<h1/g).length, 1, slug);
    seen.title.add(title); seen.desc.add(desc); seen.h1.add(s.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]);
    assert.ok(s.includes(`rel="canonical" href="https://ndflex.in/${slug && slug + "/"}"`), slug);
    assert.match(s, /twitter:card" content="summary_large_image"/); assert.doesNotMatch(s, /noindex/);
    const share = s.match(/og:image" content="https:\/\/ndflex\.in\/([^"]+)"/)[1]; assert.ok(fs.existsSync(path.join(ROOT, share)), share);
  }
  for (const k in seen) assert.equal(seen[k].size, ALL.length + 1, k);
});
test("heading levels are not skipped, and photos have words and sizes", () => {
  for (const p of PAGES) {
    const s = read(p.slug + "/index.html"); let last = 0;
    for (const [, n] of s.matchAll(/<h([1-6])/g)) { assert.ok(+n <= last + 1, p.slug + " h" + n); last = +n; }
    for (const [tag] of s.matchAll(/<img\b[^>]*>/g)) { assert.match(tag, /width="\d+" height="\d+"/); if (tag.includes("Src/Pages/")) assert.match(tag, /alt="[^"]{12,}"/); }
  }
});
test("every page links to every service, and the sitemap lists every page", () => {
  const map = read("sitemap.xml"), home = read("index.html");
  for (const { slug } of SERVICES) { assert.ok(home.includes(`href="${slug}/"`), "home → " + slug); for (const a of ALL) assert.ok(read(a + "/index.html").includes(`href="../${slug}/"`), a + " → " + slug); }
  for (const a of ALL) { assert.ok(map.includes(`<loc>https://ndflex.in/${a}/</loc>`), a); assert.ok(read(a + "/index.html").includes(footer("../")), "footer " + a); }
  for (const [, f] of map.matchAll(/<image:loc>https:\/\/ndflex\.in\/([^<]+)</g)) assert.ok(fs.statSync(path.join(ROOT, f)).size < 400000, f);
  assert.equal(map.match(/<loc>/g).length, ALL.length + 1);
});
test("Google data is valid, matches the page and makes no review or hours claims", () => {
  for (const p of PAGES) {
    const s = read(p.slug + "/index.html"), g = JSON.parse(s.match(/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
    assert.equal(g[0]["@type"], "BreadcrumbList"); assert.equal(g[0].itemListElement.at(-1).item, `https://ndflex.in/${p.slug}/`);
    assert.doesNotMatch(JSON.stringify(g), /aggregateRating|openingHours|FAQPage|telephone/);
    for (const o of g[1].offers || []) assert.ok(s.includes(`<b>₹${o.price.toLocaleString("en-IN")}</b>`), p.slug + " " + o.price);
  }
});
test("every service page can be called and found from the top and the bottom", () => {
  for (const p of PAGES) {
    const main = read(p.slug + "/index.html").split("<main")[1].split("</main>")[0];
    assert.equal(main.split('href="tel:+919063933933"').length, 3, p.slug); assert.equal(main.split("google.com/maps/dir/").length, 3, p.slug);
  }
});
test("the sticker table is right: 5 × 5 cm, 15 on A4 and 40 on A3", () => {
  assert.match(read("sticker-printing/index.html"), /5 × 5 cm<\/th><td>15<\/td><td>40<\/td><td>About ₹2\.67</);
});
test("order buttons on the service pages open a service that exists", () => {
  const js = read("script.js");
  for (const p of PAGES) for (const [, id] of read(p.slug + "/index.html").matchAll(/#order-([a-z]+)/g)) assert.match(js, new RegExp(`id: "${id}"`), id);
});
