/*
 * Review generator.
 *
 * Rule for every sentence here: say only what the customer's own answers
 * support. No invented details (delivery speed, staff names, order size).
 *
 * Unhappy answers have no sentences: those customers see a thank-you screen
 * and write in their own words.
 *
 *   lead    - first sentence, names the shop
 *   follow  - later sentence, does not name the shop
 *   compact - fragment for the short review
 */
(function (root) {
  const ND = (root.ND = root.ND || {});

  const SERVICE = {
    great: {
      lead: [
        "Very happy with the service at Nagarjuna Digitals.",
        "Excellent service at Nagarjuna Digitals, Kakinada.",
        "Had a really good experience at Nagarjuna Digitals.",
        "Nagarjuna Digitals gave me very good service.",
        "I'm really pleased with how Nagarjuna Digitals handled my printing work.",
        "Great experience with Nagarjuna Digitals in Kakinada.",
      ],
      follow: [
        "The service was excellent.",
        "I'm very satisfied with the service.",
        "Really happy with how they handled my work.",
        "Service was very good from my side.",
        "I had a great experience with them.",
      ],
      compact: ["Excellent service", "Very good service", "Really happy with the service"],
    },
    good: {
      lead: [
        "Good service at Nagarjuna Digitals.",
        "I'm satisfied with the service at Nagarjuna Digitals, Kakinada.",
        "Had a good experience at Nagarjuna Digitals.",
        "Nagarjuna Digitals did a good job with my printing work.",
        "Happy with my visit to Nagarjuna Digitals in Kakinada.",
        "My experience with Nagarjuna Digitals was good.",
      ],
      follow: [
        "The service was good.",
        "I'm satisfied with the service.",
        "They handled my work well.",
        "No complaints about the service.",
        "Overall a good experience.",
      ],
      compact: ["Good service", "Satisfied with the service", "Service was good"],
    },
    okay: {
      lead: [
        "The service at Nagarjuna Digitals was okay.",
        "Had an average experience at Nagarjuna Digitals, Kakinada.",
        "My visit to Nagarjuna Digitals was alright.",
        "Service at Nagarjuna Digitals was decent, with some room to improve.",
        "Nagarjuna Digitals was okay for my printing work.",
        "An okay experience overall at Nagarjuna Digitals in Kakinada.",
      ],
      follow: [
        "The service was okay.",
        "Service was average for me.",
        "The service was alright, but it can improve.",
        "I'd call the service decent.",
        "My experience with the service was just okay.",
      ],
      compact: ["Service was okay", "Average service", "Decent service"],
    },
  };

  const PRINT = {
    both: {
      lead: [
        "Print quality at Nagarjuna Digitals is great and the price is fair.",
        "Nagarjuna Digitals does quality printing at a reasonable price.",
        "Great printing and fair rates at Nagarjuna Digitals, Kakinada.",
        "Very good print quality from Nagarjuna Digitals, and the pricing is reasonable.",
        "Got great quality prints from Nagarjuna Digitals at a fair price.",
      ],
      follow: [
        "The print quality is great and the price was fair.",
        "Printing came out really well, and the rates are reasonable.",
        "Very good print quality for the price.",
        "I liked the print quality, and the pricing felt fair.",
        "The prints look great and I was charged a reasonable price.",
        "Quality and price were both good.",
      ],
      compact: ["great print quality, fair price", "quality prints at a reasonable price", "prints came out well and rates are fair"],
    },
    quality: {
      lead: [
        "Print quality at Nagarjuna Digitals is great, though the price is a bit high.",
        "Nagarjuna Digitals prints very well, but it costs a little more than I expected.",
        "Great printing at Nagarjuna Digitals, Kakinada, with rates slightly on the higher side.",
        "Very good print quality from Nagarjuna Digitals. Pricing could be a little lower.",
        "Got great quality prints from Nagarjuna Digitals, but the price was a bit high for me.",
      ],
      follow: [
        "The print quality is great, though the price is a bit high.",
        "Printing came out really well, but the rates are slightly on the higher side.",
        "Very good print quality. I just wish it cost a little less.",
        "I liked the print quality, but found the pricing a little high.",
        "The prints look great, even if I paid a bit more than I expected.",
        "Quality is very good, and the price could be a little lower.",
      ],
      compact: ["great print quality, price a bit high", "very good prints but slightly costly", "prints came out well, rates a little high"],
    },
    price: {
      lead: [
        "Pricing at Nagarjuna Digitals is good, but the print quality was average.",
        "Nagarjuna Digitals has good rates, though the printing could be better.",
        "Good price at Nagarjuna Digitals, Kakinada, with average print quality.",
        "Fair rates at Nagarjuna Digitals. The print quality was just okay.",
        "Got my printing done at Nagarjuna Digitals at a good price, but the quality was average.",
      ],
      follow: [
        "The price was good, but the print quality was average.",
        "Rates are reasonable, though the printing could be better.",
        "Good price. The print quality has some room to improve.",
        "I liked the pricing, but expected slightly better prints.",
        "The prints were average, but I was charged a fair price.",
        "Price is good and the quality is just okay.",
      ],
      compact: ["good price, average print quality", "fair rates but the prints were just okay", "reasonable price, print quality can improve"],
    },
  };

  const RECOMMEND = {
    yes: [
      "I'd definitely recommend them to my friends.",
      "If you need a printing shop in Kakinada, I recommend this one.",
      "Will surely tell my friends about this shop.",
      "Recommended for digital printing in Kakinada.",
      "I'd happily send my friends here.",
      "Definitely a shop I'd recommend to others.",
      "Friends looking for a printing shop in Kakinada will hear about it from me.",
    ],
    probably: [
      "I'd probably recommend them to friends.",
      "Worth checking if you need a printing shop in Kakinada.",
      "I would likely suggest this shop to a friend.",
      "A shop to consider for digital printing in Kakinada.",
      "I'd most likely mention them to friends who need printing.",
      "Would probably point a friend here.",
    ],
    unsure: [
      "I'm not sure yet if I'd recommend it to friends.",
      "Still deciding whether I'd suggest this shop to others.",
      "I'd want to try them once more before recommending them.",
      "Can't say yet if I would recommend it.",
      "Before suggesting it to friends, I'd like to see how another order goes.",
      "Undecided about recommending it for now.",
    ],
  };

  const COMPACT_LEAD = [
    "{s}, {p}.",
    "{s}. {P}.",
  ];

  const capitalise = (text) => text.charAt(0).toUpperCase() + text.slice(1);
  const fill = (template, values) =>
    template.replace(/\{(\w+)\}/g, (_, key) => values[key]);

  /**
   * Deals items from a list in random order, repeating none until all are used.
   * This keeps the three cards, and each refresh, from sharing sentences.
   */
  function createDealer(random) {
    const decks = new Map();
    return function deal(list) {
      let deck = decks.get(list);
      if (!deck || deck.length === 0) {
        deck = list.slice();
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(random() * (i + 1));
          [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        decks.set(list, deck);
      }
      return deck.pop();
    };
  }

  function createReviewGenerator(random = Math.random) {
    const deal = createDealer(random);

    /**
     * @param {{service: string, recommend: string, print: string}} answers
     * @returns {{id: string, label: string, best: boolean, text: string}[]}
     */
    return function generate(answers) {
      const s = SERVICE[answers.service];
      const p = PRINT[answers.print];
      const r = RECOMMEND[answers.recommend];

      const balanced = [deal(s.lead), deal(p.follow), deal(r)];
      const printFirst = [deal(p.lead), deal(s.follow), deal(r)];

      const print = deal(p.compact);
      const short = [
        fill(deal(COMPACT_LEAD), { s: deal(s.compact), p: print, P: capitalise(print) }),
        deal(r),
      ];

      return [
        { id: "balanced", label: "Covers everything", best: true, text: balanced.join(" ") },
        { id: "print", label: "Print first", best: false, text: printFirst.join(" ") },
        { id: "short", label: "Short", best: false, text: short.join(" ") },
      ];
    };
  }

  ND.createReviewGenerator = createReviewGenerator;
})(globalThis);
