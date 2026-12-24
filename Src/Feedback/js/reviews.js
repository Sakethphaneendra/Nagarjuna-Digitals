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
      "Had a wonderful experience at Nagarjuna Digitals in Kakinada.",
      "Really impressed with the customer service at Nagarjuna Digitals.",
      "A great experience with this digital printing shop in Kakinada.",
      "Nagarjuna Digitals made my printing experience smooth and easy.",
      "Very happy with the service I received at this Kakinada printing shop.",
      "Excellent customer service and a pleasant experience at Nagarjuna Digitals.",
      "One of my best experiences with a printing shop in Kakinada.",
      "Really pleased with the way Nagarjuna Digitals handled my order.",
      "Great experience from start to finish at Nagarjuna Digitals.",
      "A friendly and professional printing service in Kakinada."
    ],
    follow: [
      "The team was friendly and helpful throughout.",
      "Everything was handled professionally.",
      "They understood my requirements perfectly.",
      "Really appreciated their quick and helpful service.",
      "The overall experience was smooth and satisfying.",
      "Happy with the way they handled my printing work.",
      "Their customer service made the experience even better."
    ],
    compact: [
      "Excellent customer service",
      "Very happy with the experience",
      "Friendly and professional service",
      "Great experience at Nagarjuna Digitals"
    ]
  },

  good: {
    lead: [
      "Had a good experience at Nagarjuna Digitals, Kakinada.",
      "Happy with the service at this local printing shop.",
      "Nagarjuna Digitals provided a good overall experience.",
      "A reliable place for digital printing in Kakinada.",
      "Satisfied with the way my order was handled.",
      "Good customer service from the Nagarjuna Digitals team.",
      "My experience with this Kakinada printing shop was positive.",
      "A pleasant experience getting my printing work done here."
    ],
    follow: [
      "The team handled my requirements well.",
      "Everything went smoothly.",
      "The staff were helpful and polite.",
      "Overall, I had no major complaints.",
      "Good service and a comfortable experience.",
      "They did a good job with my order."
    ],
    compact: [
      "Good customer service",
      "Satisfied with the experience",
      "Helpful and friendly team",
      "Good experience in Kakinada"
    ]
  },

  okay: {
    lead: [
      "Had an average experience at Nagarjuna Digitals in Kakinada.",
      "My experience with this printing shop was okay.",
      "Nagarjuna Digitals provided a decent service, with room to improve.",
      "An average experience getting my printing work done here.",
      "The overall experience was alright.",
      "Some parts of the service at Nagarjuna Digitals could be improved.",
      "A decent local printing shop, although my experience was mixed."
    ],
    follow: [
      "There is some room for improvement.",
      "I hope the experience gets better next time.",
      "Some aspects could have been handled better.",
      "The experience was acceptable overall.",
      "I would like to see improvements in the service."
    ],
    compact: [
      "Average customer experience",
      "Service was okay",
      "Room for improvement",
      "Decent overall experience"
    ]
  },

  poor: {
    lead: [
      "My experience at Nagarjuna Digitals in Kakinada was disappointing.",
      "I faced some issues with the service at this printing shop.",
      "My recent experience with Nagarjuna Digitals could have been better.",
      "There are a few things this Kakinada printing shop could improve.",
      "I expected a better overall experience with my order."
    ],
    follow: [
      "I hope they take customer feedback seriously.",
      "Better communication would improve the experience.",
      "I hope my next experience is better.",
      "There is room to improve customer satisfaction."
    ],
    compact: [
      "Service needs improvement",
      "Disappointing experience",
      "Could have been better",
      "Room for improvement"
    ]
  }
};

const PRINT = {
  both: {
    lead: [
      "Really happy with the flex printing quality and pricing at Nagarjuna Digitals.",
      "Great print quality at a reasonable price in Kakinada.",
      "Impressed with the quality of my prints from Nagarjuna Digitals.",
      "Good quality digital printing without overspending.",
      "A good choice for flex printing and digital printing in Kakinada.",
      "The printing quality and rates both met my expectations.",
      "Got exactly the print quality I was looking for at a fair price.",
      "Happy with the printing work and overall value for money."
    ],
    follow: [
      "The finished prints looked great.",
      "The colours and overall print finish were impressive.",
      "The pricing felt reasonable for the quality.",
      "Very satisfied with the final output.",
      "Would consider them again for my printing needs.",
      "Good value for money."
    ],
    compact: [
      "Great flex printing quality at a fair price",
      "Quality prints and reasonable rates",
      "Happy with the printing and pricing"
    ]
  },

  quality: {
    lead: [
      "The flex printing quality at Nagarjuna Digitals was great, although I found the price slightly high.",
      "Really liked the print finish, but the pricing could be more affordable.",
      "Impressed with the digital printing quality in Kakinada, though the rates were a little higher than expected.",
      "The prints came out beautifully, but I would prefer slightly lower prices.",
      "Good quality printing at Nagarjuna Digitals, with some room for better pricing."
    ],
    follow: [
      "The final print quality was impressive.",
      "I liked the colours and finishing.",
      "The quality met my expectations.",
      "I hope they introduce more affordable pricing options.",
      "Good printing work, although the cost could be lower."
    ],
    compact: [
      "Excellent print quality, slightly expensive",
      "Great prints, pricing could improve",
      "Loved the quality, rates felt high"
    ]
  },

  price: {
    lead: [
      "The pricing at Nagarjuna Digitals was reasonable, although the print quality could improve.",
      "Affordable flex printing in Kakinada, but I expected a better finish.",
      "The rates were good, but the final printing quality was average.",
      "Good pricing for digital printing, with some room to improve the output.",
      "I liked the affordable rates, although the print quality did not fully meet my expectations."
    ],
    follow: [
      "The pricing was reasonable.",
      "I hope they improve the print finish.",
      "The rates were affordable for my order.",
      "A little more attention to print quality would help.",
      "The value was good, but the final output could be better."
    ],
    compact: [
      "Reasonable rates, average print quality",
      "Affordable printing, quality could improve",
      "Good pricing, needs a better finish"
    ]
  },

  neither: {
    lead: [
      "My printing experience at Nagarjuna Digitals could have been better.",
      "I was not fully satisfied with the quality and pricing.",
      "There is room to improve both the printing output and pricing.",
      "I expected better value from my printing order in Kakinada.",
      "The overall printing experience did not meet my expectations."
    ],
    follow: [
      "I hope they work on improving their printing service.",
      "Better quality and more competitive pricing would help.",
      "I hope to see improvements in future orders.",
      "I would appreciate better value for money next time."
    ],
    compact: [
      "Quality and pricing need improvement",
      "Not fully satisfied with the printing",
      "Both could be better"
    ]
  }
};

const RECOMMEND = {
  yes: [
    "I'd definitely recommend Nagarjuna Digitals to friends looking for printing in Kakinada.",
    "I'd happily suggest this local printing shop to others.",
    "Definitely worth recommending for digital printing in Kakinada.",
    "I'd tell my friends to check out Nagarjuna Digitals.",
    "Happy to recommend them to anyone looking for flex printing.",
    "Would gladly recommend this printing shop to others.",
    "I'd definitely share my experience with friends who need printing."
  ],

  probably: [
    "I'd probably recommend Nagarjuna Digitals to someone looking for printing services.",
    "Worth considering for flex printing in Kakinada.",
    "I'd most likely suggest this shop to a friend.",
    "A printing shop worth checking out in Kakinada.",
    "I would probably recommend them for similar printing needs."
  ],

  unsure: [
    "I'd like to try their service again before recommending them.",
    "Still deciding whether I'd recommend this shop to others.",
    "I'd need another experience before making a recommendation.",
    "Not completely sure yet, but there is potential.",
    "I'd like to see how my next order goes."
  ],

  no: [
    "I wouldn't recommend them based on my current experience.",
    "I think there is room for improvement before recommending them.",
    "My experience wasn't good enough for me to recommend the shop.",
    "I'd prefer to see improvements before suggesting them to others."
  ]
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
