// Run with: node tests/reviews.test.js
const assert = require("node:assert");
require("../js/config.js");
require("../js/reviews.js");

const { config, createReviewGenerator } = globalThis.ND;
const [service, recommend, print] = config.questions.map((q) => q.options.map((o) => o.id)
  .filter((id) => id !== config.unhappyAnswers[q.id]));
const generate = createReviewGenerator();

let paths = 0;
let fewest = Infinity;
const everything = new Set();

for (const s of service) for (const r of recommend) for (const p of print) {
  {
    const seen = new Set();
    for (let i = 0; i < 400; i++) {
      const cards = generate({ service: s, recommend: r, print: p });
      assert.equal(cards.length, 3);
      assert.equal(cards.filter((c) => c.best).length, 1);
      assert.equal(new Set(cards.map((c) => c.text)).size, 3, "cards must differ");
      for (const { text } of cards) {
        assert.ok(!/[{}]|undefined/.test(text), text);
        assert.ok((text.match(/Nagarjuna Digitals/g) || []).length <= 1, "name stuffed: " + text);
        assert.ok((text.match(/Kakinada/g) || []).length <= 2, "place stuffed: " + text);
        const sentences = text.split(/(?<=\.) /);
        assert.equal(new Set(sentences).size, sentences.length, "repeated sentence: " + text);
        assert.ok(!/flex|vinyl|poster|business card|shop board/i.test(text), "unclaimed product: " + text);
        seen.add(text);
        everything.add(text);
      }
    }
    paths++;
    fewest = Math.min(fewest, seen.size);
  }
}

assert.ok(fewest >= 50, `only ${fewest} variations for one set of answers`);
console.log(`${paths} answer paths checked. Fewest unique reviews on any path: ${fewest}. Total seen: ${everything.size}.`);

const show = (label, a) => {
  console.log("\n" + label);
  generate(a).forEach((c) => console.log(` ${c.best ? "*" : "-"} ${c.text}`));
};
show("Happy", { service: "great", recommend: "yes", print: "both" });
show("Mixed", { service: "okay", recommend: "unsure", print: "price" });
