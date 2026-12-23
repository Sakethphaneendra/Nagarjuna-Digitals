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
test("business details for Google are valid", () => {
  const data = JSON.parse(html.match(/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(data["@graph"][0].address.addressLocality, "Kakinada");
});
