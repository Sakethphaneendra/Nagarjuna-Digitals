// Search setup.   Run:  node --test tests/*.test.js
const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs"), path = require("node:path");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const html = read("index.html");

test("Google ownership proofs are in place", () => {
  assert.match(html.split("<body")[0], /name="google-site-verification" content="V0CrgDDNnIJ-/);
  assert.equal(read("google6969f205cae82ab6.html").trim(), "google-site-verification: google6969f205cae82ab6.html");
});
test("title, description, headline and address target the right search", () => {
  const title = html.match(/<title>(.*?)<\/title>/)[1], desc = html.match(/name="description" content="([^"]*)"/)[1];
  assert.match(title, /^Flex Printing in Kakinada/); assert.ok(title.length <= 62, "title length " + title.length);
  assert.ok(desc.length <= 170, "description length " + desc.length);
  assert.equal(html.match(/<h1/g).length, 1);
  assert.match(html, /rel="canonical" href="https:\/\/ndflex\.in\/"/);
});
test("sitemap starts with its XML line, robots allows Google", () => {
  assert.ok(read("sitemap.xml").startsWith("<?xml"));
  assert.match(read("robots.txt"), /Sitemap: https:\/\/ndflex\.in\/sitemap\.xml/); assert.doesNotMatch(read("robots.txt"), /Disallow: \/\s/);
});
test("the Google rating is the same everywhere on the homepage", () => {
  const top = html.match(/<b>([\d.]+) out of 5<\/b> on Google/)[1];
  assert.equal(html.match(/id="avgScore">([\d.]+)</)[1], top);
  assert.match(html, /id="reviewCounts">\d+<\/b> Google reviews/);   // an exact number, never "300+"
});
test("business details for Google are valid", () => {
  const data = JSON.parse(html.match(/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(data["@graph"][0].address.addressLocality, "Kakinada");
});
test("the starting prices Google is given match the price lists", () => {
  global.window = global.window || {}; require("../flex-prices.js");
  const offers = JSON.parse(html.match(/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"][0].hasOfferCatalog.itemListElement;
  const min = (name) => offers.find((o) => o.itemOffered.name === name).priceSpecification.minPrice;
  const flex = Math.min(...Object.values(window.ND_FLEX.table).flatMap((row) => Object.values(row)));
  assert.equal(min("Flex Printing"), flex); assert.equal(min("Banner Printing"), flex);
  const { PRICE } = require("../tools/pages.js");
  assert.equal(min("Vinyl Printing"), 6 * PRICE.vinyl); assert.equal(min("Sticker Printing"), PRICE.a4); assert.equal(min("Poster Printing"), PRICE.a4);
});
test("the main phone Google is given is Mahesh's, as the owner chose", () => {
  for (const f of ["index.html", "contact/index.html"]) {
    const s = read(f), business = JSON.parse(s.match(/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"].find((x) => x["@type"] === "LocalBusiness");
    assert.equal(business.telephone, "+91-9000606262", f);
    assert.match(s.match(/name="description" content="([^"]*)"/)[1], /90006 06262/, f);
  }
});
test("Google gets PNG or ICO icons, the shop's name and its logo", () => {
  const icons = [...html.matchAll(/<link rel="(?:apple-touch-)?icon"[^>]*href="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(icons.length >= 3);
  for (const f of icons) assert.match(f, /\.(png|ico)$/);
  for (const [f, size] of [["favicon-96.png", 96], ["favicon-192.png", 192], ["logo-512.png", 512]]) {
    const png = fs.readFileSync(path.join(__dirname, "..", f));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [size, size], f);
  }
  const site = JSON.parse(html.match(/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"][1];
  assert.equal(site.name, "Nagarjuna Digitals"); assert.equal(site.alternateName.at(-1), "ndflex.in");
});
test("each page has its own title and address, a homepage link and a sitemap line", () => {
  const titles = new Set();
  for (const p of ["services", "our-work", "contact", "privacy"]) {
    const s = read(p + "/index.html");
    titles.add(s.match(/<title>(.*?)<\/title>/)[1]);
    assert.equal(s.match(/<h1/g).length, 1); assert.ok(s.includes(`rel="canonical" href="https://ndflex.in/${p}/"`));
    assert.ok(html.includes(`href="${p}/"`), p); assert.ok(read("sitemap.xml").includes(`<loc>https://ndflex.in/${p}/</loc>`), p);
    JSON.parse(s.match(/ld\+json">([\s\S]*?)<\/script>/)[1]);
  }
  assert.equal(titles.size, 4);
});
test("the price page matches the prices in script.js", () => {
  const js = read("script.js") + read("flex-prices.js"), page = read("services/index.html");
  for (const [code, shown] of [["3: 150,", "₹150"], ["6: 400,", "₹400"], ["10: 950,", "₹950"], ["10: 1400,", "₹1,400"], ["card: 500", "₹500"], ["sunboard: 150", "₹150 per sq.ft"], ["standee: 1999", "₹1,999"], ["normal: 40", "₹40"], ["normal: 75", "₹75"], ["₹30 / sq.ft", "₹30 per sq.ft"]]) {
    assert.ok(js.includes(code), "changed in script.js or flex-prices.js, update services/index.html too: " + code); assert.ok(page.includes(`<b>${shown}</b>`), shown);
  }
});
test("feedback works from any folder, and its own page opens the sheet", () => {
  const js = read("feedback.js");
  assert.match(js, /new URL\("\.", document\.currentScript\.src\)/); assert.doesNotMatch(js, /"\/feedback"/);
  assert.match(read("feedback/index.html"), /url=\.\.\/#feedback/);
});
