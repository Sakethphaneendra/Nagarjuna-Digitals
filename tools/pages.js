// =========================================================
// SERVICE PAGES. The website itself needs no build step: this only writes the plain HTML files
//   flex-banner-printing/ visiting-cards/ sunboard-printing/ rollup-standees/ vinyl-stickers/
//   sticker-printing/ poster-printing/ shop-boards/ choose-flex-printing-shop/   (each one an index.html)
// Changed a price or a sentence?   Run:  node tools/pages.js      Then:  node --test tests/*.test.js
// Flex prices come from flex-prices.js. The others are in PRICE below and must match script.js (tests check it).
// =========================================================
const fs = require("node:fs"), path = require("node:path");
const ROOT = path.resolve(__dirname, "..");
const SITE = "https://ndflex.in/";
global.window = global.window || {};
require("../flex-prices.js");
const FLEX = global.window.ND_FLEX;

const PRICE = { cards: 500, sunboard: 150, sunboard2x3design: 1000, standee: 1999, standeeRent: 399, vinyl: 30, a4: 40, a3: 75, design: 100 };
const rs = (n) => "₹" + n.toLocaleString("en-IN");
const flex = (w, h) => rs(FLEX.table[w][h]);
const perFoot = Object.entries(FLEX.table).flatMap(([w, row]) => Object.entries(row).map(([h, p]) => p / (w * h)));
const LOW = rs(Math.floor(Math.min(...perFoot))), HIGH = rs(Math.ceil(Math.max(...perFoot)));

const list = (rows) => `<ul class="pricelist">${rows.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join("")}</ul>`;
const flexSizes = () => `<div class="sizes">${Object.entries(FLEX.table).map(([w, row]) =>
  `<div><h3>${w} ft wide</h3>${list(Object.entries(row).map(([h, p]) => [`${w} × ${h} ft`, rs(p)]))}</div>`).join("\n                ")}</div>`;

// how many w × h cm stickers fit on a sheet with a 1 cm edge, whichever way round holds more
const STICKER_SIZES = [["3 cm round", 3, 3], ["5 × 5 cm", 5, 5], ["7 × 5 cm", 7, 5], ["10 × 5 cm", 10, 5]];
const fit = (w, h, W, H) => Math.max(...[[w, h], [h, w]].map(([a, b]) => Math.floor((W - 2) / a) * Math.floor((H - 2) / b)));

// name, short price and small photo: used for the "other services" links and the footer
const SERVICES = [
  { slug: "flex-banner-printing", name: "Flex banners", foot: "Flex Banner Printing", from: `From ${flex(2, 3)}`, thumb: "banner", order: "banner" },
  { slug: "visiting-cards", name: "Visiting cards", foot: "Visiting Card Printing", from: `${rs(PRICE.cards)} for 500`, thumb: "cards", order: "cards" },
  { slug: "sunboard-printing", name: "Sun boards", foot: "Sun Board Printing", from: `${rs(PRICE.sunboard)} per sq.ft`, thumb: "sunboard", order: "sunboard" },
  { slug: "rollup-standees", name: "Roll-up standees", foot: "Roll-up Standees", from: rs(PRICE.standee), thumb: "standee", order: "standee" },
  { slug: "vinyl-stickers", name: "Vinyl printing", foot: "Vinyl Printing", from: `${rs(PRICE.vinyl)} per sq.ft`, thumb: "vinyl", order: "vinyl" },
  { slug: "sticker-printing", name: "Stickers", foot: "Sticker Printing", from: `From ${rs(PRICE.a4)} a sheet`, thumb: "vinyl", order: "poster" },
  { slug: "poster-printing", name: "Posters", foot: "Poster Printing", from: `From ${rs(PRICE.a4)}`, thumb: "poster", order: "poster" },
  { slug: "shop-boards", name: "Shop and LED boards", foot: "Shop &amp; LED Boards", from: "Free help", thumb: "shopboard", order: "shopboard" }
];
const GUIDE = "choose-flex-printing-shop";

// photo: [file in Src/Pages, width, height, what it shows]
const PAGES = [
  {
    slug: "flex-banner-printing",
    title: `Flex Banner Printing in Kakinada from ${flex(2, 3)} | ND Flex`,
    description: `Flex and banner printing in Kakinada from ${flex(2, 3)}. See the price of every size, for birthdays, weddings and shops. Order before 8 PM for same-day printing.`,
    h1: "Flex banner printing in Kakinada", te: "ఫ్లెక్స్ బ్యానర్లు", crumb: "Flex banners", type: "Flex banner printing",
    intro: "Outdoor flex banners for birthdays, weddings, shop openings and offers. They are weather-resistant and come with eyelets, ready to hang.",
    facts: [["Starts at", flex(2, 3)], ["Design", rs(PRICE.design)], ["Same-day orders", "Before 8 PM"]],
    photo: ["banner-wedding", 800, 1200, "Save the date wedding banner with a couple on a scooter, lit at a function hall entrance"],
    offers: [{ name: "Flex banner, 2 × 3 ft, normal flex", price: FLEX.table[2][3] }, { name: "Flex banner, 4 × 6 ft, normal flex", price: FLEX.table[4][6] }, { name: "Flex banner, 6 × 10 ft, normal flex", price: FLEX.table[6][10] }, { name: "Flex banner, 10 × 10 ft, normal flex", price: FLEX.table[10][10] }],
    sections: [
      ["Flex banner prices by size", `<p>These are our normal flex prices. Star flex, the premium quality, costs twice as much. A 2 × 3 ft star flex is ${rs(FLEX.table[2][3] * FLEX.times.star)}.</p>
            ${flexSizes()}
            <h3>What is the price per square foot?</h3>
            <p>There is no single rate. In the list above, normal flex works out to between ${LOW} and ${HIGH} per sq.ft, depending on the size. A size that is not listed is charged at the next listed size, so ask for that size before your design is final. You may get a bigger banner for the same money.</p>`],
      ["Which banner size do you need?", `<ul class="points">
                <li><b>Birthday or naming ceremony at home:</b> 4 × 6 ft (${flex(4, 6)}) fits behind a cake table or beside a door.</li>
                <li><b>Function hall entrance:</b> 5 × 8 ft (${flex(5, 8)}) or 6 × 8 ft (${flex(6, 8)}) can be read as guests walk in.</li>
                <li><b>Stage backdrop:</b> 8 × 10 ft (${flex(8, 10)}) or 10 × 15 ft (${flex(10, 15)}). Measure the stage first.</li>
                <li><b>Shop offer or opening:</b> 3 × 6 ft (${flex(3, 6)}) or 3 × 8 ft (${flex(3, 8)}) sits well above a shutter.</li>
            </ul>
            <p>Banners wider than 10 ft are printed in pieces and joined.</p>`],
      ["Birthday, wedding and Telugu event banners", `<p>Send the names, date, place and photos on WhatsApp, in Telugu or English. If you have no design, our designers make one for ${rs(PRICE.design)}. Ask for the design to be sent back to you, and check every name and date before it is printed.</p>
            <p>Send photos as a document, not as a normal WhatsApp picture. WhatsApp makes normal pictures smaller, and that shows on a large banner.</p>`],
      ["Same-day flex printing", `<p>Order before 8 PM for same-day printing. Most orders can be ready within 2 hours. Big orders can take longer, so we confirm the time on WhatsApp.</p>`]
    ],
    photos: [["banner-cinema", 800, 1067, "Tall film banner hung outside a cinema with eyelets and rope", "Tall banner tied through its eyelets"], ["banner-hoarding", 800, 1067, "College admission flex on a roadside frame beside a palm tree", "Roadside flex for a college"], ["banner-arch", 800, 450, "Red printed entrance arch at a business event", "Printed entrance arch"], ["banner-haldi", 697, 1045, "Yellow haldi ceremony welcome design with marigolds", "Haldi ceremony welcome design"]],
    faq: [
      ["What is the difference between normal flex and star flex?", "Star flex is our premium quality and costs twice as much as normal flex. If you are not sure which one suits your place, ask us on WhatsApp."],
      ["Do banners come with eyelets?", "Yes. Our outdoor banners come with eyelets, ready to hang with rope or ties."],
      ["Can I order a size that is not on the list?", `Yes. Open the <a href="../#order-flex">flex price calculator</a>, choose your own size and type the length and height in feet. The price appears straight away.`]
    ],
    related: ["shop-boards", "rollup-standees", "sunboard-printing"], relatedText: `Need something that stands by itself? See <a href="../rollup-standees/">roll-up standees</a>. For a permanent name board with lights, see <a href="../shop-boards/">shop and LED boards</a>.`
  },
  {
    slug: "visiting-cards",
    title: `Visiting Card Printing in Kakinada, ${rs(PRICE.cards)} for 500 | ND Flex`,
    description: `Visiting card printing in Kakinada at ${rs(PRICE.cards)} for 500 cards, in Telugu or English. Send your details on WhatsApp or visit us on Cinema Road.`,
    h1: "Visiting card printing in Kakinada", te: "విజిటింగ్ కార్డులు", crumb: "Visiting cards", type: "Visiting card printing",
    intro: "Sharp visiting cards in Telugu or English, for shops, offices, doctors, agents and new businesses.",
    facts: [["500 cards", rs(PRICE.cards)], ["Minimum order", "500"], ["Languages", "Telugu, English"]],
    photo: ["cards-telugu", 800, 1075, "Two stacks of purple visiting cards printed in Telugu for a food business"],
    offers: [{ name: "500 visiting cards", price: PRICE.cards }],
    sections: [
      ["Visiting card prices", `<p>Cards are sold in packs of 500. Every 500 cards cost ${rs(PRICE.cards)}.</p>
            ${list([500, 1000, 1500, 2000].map((n) => [`${n.toLocaleString("en-IN")} cards`, rs(n / 500 * PRICE.cards)]))}
            <p>Need a design? Our designers charge ${rs(PRICE.design)}. If your design is ready, send us the file.</p>`],
      ["What to put on your card", `<ul class="points">
                <li><b>Your name and what you do.</b> People should understand your work in one look.</li>
                <li><b>One main phone number.</b> Print your WhatsApp number clearly.</li>
                <li><b>Your address with a landmark.</b> In Kakinada a landmark helps more than a door number.</li>
                <li><b>A QR code, if it helps.</b> It can open your Google Maps place, WhatsApp or website. Scan it yourself before printing.</li>
            </ul>
            <p>Leave some empty space. A crowded card is hard to read, and small Telugu letters need more room than English ones.</p>`],
      ["Check these before you print", `<p>500 cards with one wrong digit are 500 wasted cards. Read the phone number aloud, check the spelling in both languages, and ask someone else to read it too. Tell us it is right only after that.</p>`]
    ],
    photos: [["cards-stack", 800, 1000, "White and red visiting card stacks for a food brand", "Two-colour cards for a food brand"], ["cards-shaped", 800, 800, "Folding card cut in the shape of a burger", "An idea: a card cut to shape. Ask us for the price"]],
    faq: [
      ["Can I order fewer than 500 cards?", "No. The minimum order is 500 cards."],
      ["Can you print the card in Telugu?", "Yes. We print visiting cards in Telugu or English."],
      ["Can I get a card in a special shape?", "Special shapes are not in the price list. Send us a picture on WhatsApp and we will tell you if we can make it, and the price."]
    ],
    related: ["poster-printing", "shop-boards", "vinyl-stickers"], relatedText: `Starting a new shop? Most new shops also need a <a href="../shop-boards/">name board</a> and an <a href="../flex-banner-printing/">opening banner</a>.`
  },
  {
    slug: "sunboard-printing",
    title: `Sun Board Printing in Kakinada, ${rs(PRICE.sunboard)} per sq.ft | ND Flex`,
    description: `Sun board (foam board) printing in Kakinada at ${rs(PRICE.sunboard)} per sq.ft, cut to any shape. Photo cut-outs, welcome boards and shop displays.`,
    h1: "Sun board printing and cut-outs in Kakinada", te: "సన్ బోర్డులు", crumb: "Sun boards", type: "Sun board (foam board) printing",
    intro: "A premium printed sticker on 3mm foam board, cut to the shape you want and finished, ready to display.",
    facts: [["Price", `${rs(PRICE.sunboard)} per sq.ft`], ["Board", "3mm foam"], ["Shape cutting", "Included"]],
    photo: ["sunboard-boy", 800, 1211, "Life-size sun board cut-out of a small boy in a blue suit"],
    offers: [{ name: "Sun board, 2 × 3 ft", price: 6 * PRICE.sunboard }, { name: "Sun board, 4 × 3 ft", price: 12 * PRICE.sunboard }, { name: "Sun board, 6 × 4 ft", price: 24 * PRICE.sunboard }],
    sections: [
      ["Sun board prices", `<p>You pay for the size of the board: width × height in feet × ${rs(PRICE.sunboard)}. Shape cutting is included.</p>
            ${list([["2 × 3 ft (6 sq.ft)", rs(6 * PRICE.sunboard)], ["2 × 3 ft with our design", rs(PRICE.sunboard2x3design)], ["4 × 3 ft (12 sq.ft)", rs(12 * PRICE.sunboard)], ["6 × 4 ft (24 sq.ft)", rs(24 * PRICE.sunboard)]])}`],
      ["What people use sun boards for", `<ul class="points">
                <li><b>Photo cut-outs.</b> A life-size standing cut-out for a first birthday, naming ceremony or retirement.</li>
                <li><b>Festival figures.</b> Little Krishnas for Krishnashtami, or a character for a theme party.</li>
                <li><b>Welcome boards.</b> Names at the entrance of a haldi, reception or housewarming.</li>
                <li><b>Shop displays.</b> Offer boards at the counter, price boards and product cut-outs.</li>
            </ul>`],
      ["Choosing a photo for a cut-out", `<p>Use a clear, full-length photo with the feet and hair inside the frame. A plain background is easier to cut around. Send the original photo as a WhatsApp document, so it keeps its full quality.</p>
            <p>Tell us the finished height you want. A cut-out can be made at real height, or larger for a stage.</p>`],
      ["Sun board or flex?", `<p>A sun board is stiff, light and neat, so it suits indoor displays and photos. A <a href="../flex-banner-printing/">flex banner</a> costs less for large sizes, rolls up and is better outdoors in wind and rain.</p>`]
    ],
    photos: [["sunboard-krishna", 800, 875, "Two sun board cut-outs of small children dressed as Krishna", "Little Krishna cut-outs"], ["sunboard-offer", 715, 1117, "Festival offer board held up in a phone shop", "Festival offer board"], ["sunboard-drink", 736, 981, "Oversized cold coffee cut-out held by a woman", "Oversized product cut-out"]],
    faq: [
      ["Is a sun board the same as a foam board?", "Yes, people use both names. Ours is a printed premium sticker on a 3mm foam board."],
      ["Does shape cutting cost extra?", `No. Shape cutting and finishing are included in the ${rs(PRICE.sunboard)} per sq.ft price.`],
      ["Can I keep a sun board outdoors?", "It is best indoors or under a roof. For a board that stays outside, a flex banner or a shop board is the better choice."]
    ],
    related: ["flex-banner-printing", "rollup-standees", "poster-printing"], relatedText: `For a wedding or birthday, a cut-out goes well with a <a href="../flex-banner-printing/">flex backdrop</a>.`
  },
  {
    slug: "rollup-standees",
    title: `Roll-up Standee in Kakinada, ${rs(PRICE.standee)} Complete | ND Flex`,
    description: `Roll-up standee, 3 × 6 ft, ${rs(PRICE.standee)} in Kakinada with printed flex, rolling stand and design. Rent one for ${rs(PRICE.standeeRent)}. Order on WhatsApp.`,
    h1: "Roll-up standees in Kakinada", te: "స్టాండీలు", crumb: "Roll-up standees", type: "Roll-up standee printing",
    intro: "A complete standee for counters, exhibitions, clinics and events. The price covers the printed flex, the rolling stand and the design.",
    facts: [["3 × 6 ft, complete", rs(PRICE.standee)], ["Rent", rs(PRICE.standeeRent)], ["Design", "Free"]],
    photo: ["standee-hiring", 800, 1067, "Roll-up standee for a hiring event with openings at Kakinada"],
    offers: [{ name: "Roll-up standee, 3 × 6 ft, with flex, stand and design", price: PRICE.standee }],
    sections: [
      ["Standee price and what is included", `${list([["Roll-up standee, 3 × 6 ft", rs(PRICE.standee)], ["Rent, for just a day", rs(PRICE.standeeRent)]])}
            <ul class="points">
                <li><b>Black-back flex.</b> It blocks light from behind, so the colours stay strong even in front of a window.</li>
                <li><b>Rolling stand.</b> The flex rolls down into the base when you pack it.</li>
                <li><b>Design.</b> Our designers make it at no extra cost.</li>
            </ul>`],
      ["Buy or rent?", `<p>Rent if you need it for a single day, such as a seminar, a college fest or a one-day camp. Ask us on WhatsApp if one is free on your date.</p>
            <p>Buy if you will use it more than a few times. Clinics, coaching centres, showrooms and banks often keep one near the entrance all year.</p>`],
      ["Making a standee people can read", `<ul class="points">
                <li><b>Put the main message at eye level.</b> The bottom third is often hidden by chairs and people.</li>
                <li><b>Use one big photo</b> instead of many small ones.</li>
                <li><b>Keep the words short.</b> People read a standee while walking past it.</li>
                <li><b>Place a QR code at waist height or above</b>, so it is easy to scan.</li>
            </ul>`]
    ],
    photos: [["standee-health", 800, 1067, "Roll-up standee for a diabetes awareness talk in a hospital lobby", "Health talk standee in a lobby"], ["standee-expo", 800, 1200, "Blue roll-up standee at a business expo", "Standee at an expo"]],
    faq: [
      [`Does ${rs(PRICE.standee)} include the stand?`, "Yes. It covers the printed flex, the rolling stand and the design."],
      ["What size is the standee?", "3 feet wide and 6 feet high."],
      ["Can I rent a standee?", `Yes. Renting is ${rs(PRICE.standeeRent)} if you need one for just a day. Ask us on WhatsApp with your date.`]
    ],
    related: ["flex-banner-printing", "sunboard-printing", "poster-printing"], relatedText: `Planning an event? See <a href="../flex-banner-printing/">flex banners</a> for the stage and entrance.`
  },
  {
    slug: "vinyl-stickers",
    title: `Vinyl Printing in Kakinada, ${rs(PRICE.vinyl)} per sq.ft | ND Flex`,
    description: `Vinyl printing in Kakinada at ${rs(PRICE.vinyl)} per sq.ft for shop glass, walls, cars and machines, cut to any shape. See size prices and order on WhatsApp.`,
    h1: "Vinyl printing in Kakinada", te: "వినైల్ ప్రింటింగ్", crumb: "Vinyl printing", type: "Vinyl printing",
    intro: "Printed vinyl for shop glass, walls, vehicles, machines and product labels, cut to any shape.",
    facts: [["Price", `${rs(PRICE.vinyl)} per sq.ft`], ["2 × 3 ft", rs(6 * PRICE.vinyl)], ["Cutting", "Any shape"]],
    photo: ["vinyl-wall", 600, 580, "Bright printed vinyl graphics along an office corridor"],
    offers: [{ name: "Vinyl sticker, 2 × 3 ft", price: 6 * PRICE.vinyl }, { name: "Vinyl sticker, 4 × 3 ft", price: 12 * PRICE.vinyl }, { name: "Vinyl sticker, 6 × 4 ft", price: 24 * PRICE.vinyl }],
    sections: [
      ["Vinyl sticker prices", `${list([["2 × 3 ft (6 sq.ft)", rs(6 * PRICE.vinyl)], ["4 × 3 ft (12 sq.ft)", rs(12 * PRICE.vinyl)], ["6 × 4 ft (24 sq.ft)", rs(24 * PRICE.vinyl)]])}
            <p>Vinyl comes in rolls 2, 3, 4, 6, 8 and 10 ft wide. Your print is charged at the roll width it needs. The <a href="../#order-vinyl">price calculator</a> does this for you.</p>
            <p>For small labels, see A4 and A3 <a href="../sticker-printing/">sticker sheets</a>. They start at ${rs(PRICE.a4)}.</p>`],
      ["Where vinyl works well", `<ul class="points">
                <li><b>Shop glass and doors.</b> Your name, timings and offers at eye level.</li>
                <li><b>Walls.</b> Large graphics for offices, schools, gyms and cafés.</li>
                <li><b>Cars, autos and bikes.</b> Business names, and stickers for wedding cars.</li>
                <li><b>Products and machines.</b> Labels, warning signs and QR code stickers.</li>
            </ul>`],
      ["Getting the surface ready", `<p>Vinyl holds best on a clean, dry and smooth surface. Wipe off dust and oil first. Fresh paint should be fully dry. Rough or damp walls do not hold vinyl well, so send us a photo of the wall before you order.</p>
            <p>Measure the full height and width of the glass or wall, and note any handles, switches or joints. A photo with the sizes written on it is enough.</p>`]
    ],
    photos: [["vinyl-car", 800, 1210, "Telugu wedding sticker being placed on the back glass of a white car", "Wedding car sticker in Telugu"], ["vinyl-peel", 800, 597, "Hands peeling the backing from a printed vinyl sheet", "Peeling the backing from a print"]],
    faq: [
      ["Can you cut stickers to a shape?", "Yes. Vinyl stickers can be cut to any shape."],
      ["What is the smallest vinyl order?", `Our listed vinyl sizes start at 2 × 3 ft for ${rs(6 * PRICE.vinyl)}. If you need a few small stickers, an A4 <a href="../sticker-printing/">sticker sheet</a> at ${rs(PRICE.a4)} may suit you better.`],
      ["Which is better for my shop front, vinyl or flex?", "Vinyl sticks flat on glass and smooth walls. Flex hangs or goes on a frame. Send us a photo of your shop and we will help you choose."]
    ],
    related: ["sticker-printing", "shop-boards", "flex-banner-printing"], relatedText: `Doing up a shop front? Pair glass stickers with a <a href="../shop-boards/">lit shop board</a>.`
  },
  {
    slug: "sticker-printing", share: "vinyl-stickers",
    title: `Sticker Printing in Kakinada, ${rs(PRICE.a4)} an A4 Sheet | ND Flex`,
    description: `Sticker printing in Kakinada: A4 sheet ${rs(PRICE.a4)}, A3 sheet ${rs(PRICE.a3)}, large vinyl ${rs(PRICE.vinyl)} per sq.ft. See how many labels fit on a sheet, then order on WhatsApp.`,
    h1: "Sticker printing in Kakinada", te: "స్టిక్కర్ ప్రింటింగ్", crumb: "Stickers", type: "Sticker and label printing",
    intro: "Product labels, QR code stickers, name stickers and vehicle stickers. Order a single sheet, or large vinyl by the square foot.",
    facts: [["A4 sheet", rs(PRICE.a4)], ["A3 sheet", rs(PRICE.a3)], ["Smallest order", "1 sheet"]],
    photo: ["vinyl-uses", 800, 1200, "Sticker ideas: bottle label, café door, laptop, helmet, warning sign, payment QR code and jar label"],
    offers: [{ name: "A4 sticker sheet", price: PRICE.a4 }, { name: "A3 sticker sheet", price: PRICE.a3 }, { name: "Vinyl sticker, 2 × 3 ft", price: 6 * PRICE.vinyl }],
    sections: [
      ["Sticker prices", `${list([["A4 sheet (21 × 29.7 cm)", rs(PRICE.a4)], ["A3 sheet (29.7 × 42 cm)", rs(PRICE.a3)], ["Vinyl sticker, 2 × 3 ft", rs(6 * PRICE.vinyl)], ["Larger vinyl", `${rs(PRICE.vinyl)} per sq.ft`]])}
            <p>Our designers make a sticker design for ${rs(PRICE.design)}. If your file is ready, send it on WhatsApp.</p>`],
      ["How many stickers fit on one sheet?", `<p>One sheet can hold many small stickers, so the price of each one is low. This table leaves a 1 cm edge around the sheet.</p>
            <div class="tablewrap"><table class="compare">
                <thead><tr><th scope="col">Sticker size</th><th scope="col">On A4</th><th scope="col">On A3</th><th scope="col">Each, on A4</th></tr></thead>
                <tbody>
${STICKER_SIZES.map(([name, w, h]) => `                <tr><th scope="row">${name}</th><td>${fit(w, h, 21, 29.7)}</td><td>${fit(w, h, 29.7, 42)}</td><td>About ₹${(PRICE.a4 / fit(w, h, 21, 29.7)).toFixed(2)}</td></tr>`).join("\n")}
                </tbody></table></div>
            <p>These are the most that fit side by side. Gaps for cutting lower the number a little. Tell us if you want the sheet whole or the stickers cut, and we will confirm the price.</p>`],
      ["Sheet or vinyl?", `<ul class="points">
                <li><b>A4 or A3 sheet:</b> small labels, return gift tags, school names and QR codes, when you need a few or a few hundred.</li>
                <li><b><a href="../vinyl-stickers/">Vinyl</a>:</b> shop glass, walls, cars, autos and machines. It is charged by size and can be cut to any shape.</li>
            </ul>
            <p>Will the sticker touch water, oil or strong sun? Tell us when you order, so we can suggest the right material.</p>`],
      ["Making a sticker that is easy to read", `<ul class="points">
                <li><b>Measure the bottle or box first.</b> Cut a piece of paper to that size and hold it in place. The label should stay on the straight part, clear of the neck and the lid.</li>
                <li><b>Give a QR code room.</b> Make it at least 2 × 2 cm with a white border, and scan the design on a phone before printing.</li>
                <li><b>Extend the background colour</b> 2 to 3 mm past the cutting line, so no white edge shows.</li>
                <li><b>Send the original file.</b> PDF is best. A logo copied from a WhatsApp photo often prints soft.</li>
            </ul>`]
    ],
    photos: [["vinyl-car", 800, 1210, "Telugu wedding sticker being placed on the back glass of a white car", "Wedding car sticker in Telugu"], ["vinyl-peel", 800, 597, "Hands peeling the backing from a printed vinyl sheet", "Peeling the backing from a print"]],
    faq: [
      ["Can I order only one sheet of stickers?", `Yes. One A4 sheet is ${rs(PRICE.a4)} and one A3 sheet is ${rs(PRICE.a3)}.`],
      ["Can you print different stickers on the same sheet?", "Send us one page with all the designs placed on it. It is printed as a single sheet, so the sheet price stays the same."],
      ["Do you print stickers for cars and shop glass?", `Yes, on vinyl at ${rs(PRICE.vinyl)} per sq.ft. See <a href="../vinyl-stickers/">vinyl printing</a>.`]
    ],
    related: ["vinyl-stickers", "poster-printing", "visiting-cards"], relatedText: `Starting a food or home business? Labels go well with <a href="../visiting-cards/">visiting cards</a>.`
  },
  {
    slug: "poster-printing",
    title: `Poster Printing in Kakinada, A4 ${rs(PRICE.a4)} and A3 ${rs(PRICE.a3)} | ND Flex`,
    description: `Poster printing in Kakinada: A4 ${rs(PRICE.a4)}, A3 ${rs(PRICE.a3)}. Choose paper, sticker or 300 GSM board at the same price. Order on WhatsApp.`,
    h1: "Poster printing in Kakinada", te: "పోస్టర్లు", crumb: "Posters", type: "Poster printing",
    intro: "Bright A4 and A3 posters for rooms, shops, schools and events. Paper, sticker or thick board, all at the same price.",
    facts: [["A4", rs(PRICE.a4)], ["A3", rs(PRICE.a3)], ["Materials", "3, same price"]],
    photo: ["poster-wall", 800, 1071, "Wall of small film posters above a green sofa"],
    offers: [{ name: "A4 poster", price: PRICE.a4 }, { name: "A3 poster", price: PRICE.a3 }],
    sections: [
      ["Poster prices", `${list([["A4 (21 × 29.7 cm)", rs(PRICE.a4)], ["A3 (29.7 × 42 cm)", rs(PRICE.a3)], ["Two A4 posters", rs(2 * PRICE.a4)], ["Ten A3 posters", rs(10 * PRICE.a3)]])}
            <p>Each poster is charged the same, whichever material you choose.</p>`],
      ["Paper, sticker or board?", `<ul class="points">
                <li><b>Normal poster paper</b> is good for walls and notice boards, put up with tape or pins.</li>
                <li><b><a href="../sticker-printing/">Sticker</a></b> goes straight on a cupboard, laptop, glass or smooth wall.</li>
                <li><b>300 GSM board</b> is thick and stiff. It suits frames, certificates and table displays.</li>
            </ul>`],
      ["Files that print well", `<p>Send a PDF or the original image. For a sharp A4 print, a picture should be about 2,480 × 3,508 pixels. For A3, about 3,508 × 4,961 pixels. A screenshot is much smaller and will look soft.</p>
            <p>Keep names and dates at least 1 cm away from the edge, so nothing important is trimmed.</p>`],
      ["Need something larger than A3?", `<p>Large posters are usually printed on flex or vinyl. A 2 × 3 ft <a href="../flex-banner-printing/">flex print</a> is ${flex(2, 3)}, and a 2 × 3 ft <a href="../vinyl-stickers/">vinyl sticker</a> is ${rs(6 * PRICE.vinyl)}.</p>`]
    ],
    photos: [["poster-cricket", 800, 1071, "Cricket posters arranged on a bedroom wall", "Cricket poster wall"], ["banner-haldi", 697, 1045, "Yellow haldi ceremony welcome design with marigolds", "Haldi ceremony welcome design"]],
    faq: [
      ["Can I order just one poster?", `Yes. A single A4 poster is ${rs(PRICE.a4)} and a single A3 poster is ${rs(PRICE.a3)}.`],
      ["Is a sticker poster more expensive?", "No. Normal paper, sticker and 300 GSM board cost the same."],
      ["Do you make the design?", `Yes. Our designers charge ${rs(PRICE.design)} for a design. If your file is ready, send it on WhatsApp.`]
    ],
    related: ["vinyl-stickers", "visiting-cards", "sunboard-printing"], relatedText: `Want a poster on a stiff board that stands up? See <a href="../sunboard-printing/">sun boards</a>.`
  },
  {
    slug: "shop-boards",
    title: "Shop Board Printing &amp; LED Boards in Kakinada | ND Flex",
    description: "Shop board printing in Kakinada with front light, back light or no light, plus hoardings. Designed, printed and fixed by our team. Free help on WhatsApp.",
    h1: "Shop board printing and LED sign boards in Kakinada", te: "షాప్ బోర్డులు, LED బోర్డులు", crumb: "Shop boards", type: "Shop name board and LED sign board making",
    intro: "Name boards for shops, clinics, offices and cafés. Our team designs, prints and fixes them.",
    facts: [["Lights", "Front or back"], ["Fixing", "By our team"], ["Price", "Free quote"]],
    photo: ["board-backlit", 800, 1027, "Orange backlit sign board glowing at night above a bank entrance"],
    offers: [],
    sections: [
      ["Which light suits your board?", `<ul class="points">
                <li><b>Back light (glow sign or light box).</b> The light is inside, behind backlit flex, so the whole board glows. Good for shops open after dark.</li>
                <li><b>Front light.</b> Lamps shine on the board from outside. This works well for larger boards.</li>
                <li><b>No light.</b> The simplest choice for daytime shops, or where the street is already bright.</li>
            </ul>
            <p>Not sure? Tell us your shop timings and send a photo of the front. We will suggest one.</p>`],
      ["What does a shop board cost?", `<p>It depends on the size, the light, the frame and where it is fixed, so we do not print one fixed price here. Send these four things on WhatsApp and we will help you with the size, design and price:</p>
            <ol class="points">
                <li>A photo of your shop front, taken from across the road.</li>
                <li>The width and height of the space, in feet.</li>
                <li>Front light, back light or no light.</li>
                <li>Whether you want us to fix it, or need only the board.</li>
            </ol>`],
      ["Hoardings and billboards", `<p>For land, building sites, colleges and showrooms, we print large hoardings that are seen from a distance. Keep the wording very short. A common rule for signs is about 1 inch of letter height for every 10 feet of distance, so letters read from 100 feet away should be about 10 inches tall.</p>
            <p>If your frame is already there and only the print is old, measure the frame. You may need just a new <a href="../flex-banner-printing/">flex print</a>.</p>
            <p>A hoarding on a public road or a rented site may need permission. Please check with the owner of the site and the municipal office before you order.</p>`],
      ["Planning a name board that brings people in", `<p>Put the shop name first and make it the largest thing on the board. Add what you sell in two or three words. Telugu and English together help everyone. Use strong contrast, such as white on red or yellow on dark blue, so the board can be read from a moving bike.</p>`]
    ],
    photos: [["board-menu", 800, 800, "Four lit menu boards on a café wall", "Backlit menu boards for a café"], ["board-pavement", 640, 960, "Black pavement sign on wheels for a salon", "Pavement sign for a salon"], ["board-hoarding", 800, 1445, "Two people fixing a large motorcycle showroom hoarding", "Fixing a large showroom hoarding"]],
    faq: [
      ["Do you fix the board at my shop?", "Yes. Tell us you need fixing when you ask for a price, and our team will help you."],
      ["What is the difference between an LED board and a glow sign board?", "People use both names for a board with a light inside. The light shines through the printed face, so the whole board glows at night."],
      ["How soon will someone reply?", "Our team contacts you within 30 minutes, based on availability."]
    ],
    related: ["flex-banner-printing", "vinyl-stickers", "visiting-cards"], relatedText: `Opening soon? Add <a href="../vinyl-stickers/">glass stickers</a> with your timings and an <a href="../flex-banner-printing/">opening banner</a>.`
  },
  {
    slug: GUIDE, guide: true, share: "guide",
    title: "How to Choose a Flex Printing Shop in Kakinada | ND Flex",
    description: "Comparing flex printing shops in Kakinada? Check the material, full price, eyelets, delivery time and design proof before you order. A short, honest guide.",
    h1: "How to choose a flex printing shop in Kakinada", crumb: "Buying guide",
    intro: "Kakinada has many flex and banner printing shops, especially around Cinema Road. These checks help you compare any of them fairly, including us.",
    sections: [
      ["1. Compare the same material", `<p>A cheaper price is often a different material. Ask which flex is used, and whether it is normal or premium. For a standee, ask if the flex is black-back. For a lit board, ask for backlit flex. Touch a sample if you can.</p>`],
      ["2. Ask for the full price", `<p>A rate per square foot is only part of the bill. Ask about these as well:</p>
            <ul class="points">
                <li>The smallest size or lowest bill they charge.</li>
                <li>How sizes are rounded up. A 3.5 ft banner is often printed on a 4 ft roll.</li>
                <li>Eyelets, frame, fixing and transport.</li>
                <li>Design work, and how many corrections are included.</li>
            </ul>
            <p>Our own flex prices are listed <a href="../flex-banner-printing/">size by size</a>, and design is ${rs(PRICE.design)}.</p>`],
      ["3. See the design before it is printed", `<p>Always ask for the final design on WhatsApp. Check names, dates, phone numbers and Telugu spelling. After printing, a mistake means paying again.</p>`],
      ["4. Agree on the time, not just the day", `<p>“Today” can mean 5 PM or 10 PM. For a function, ask for an hour, and keep some time in hand. With us, order before 8 PM for same-day printing. We confirm the time on WhatsApp, because big orders take longer.</p>`],
      ["5. Look at real work and recent reviews", `<p>Ask for photos of similar jobs, then look at the shop on Google Maps. Read the newest reviews, not only the star rating. If possible, visit once and look at a print up close. The letters should have clean edges, and dark colours should look even.</p>`],
      ["6. Choose the right product first", `<div class="tablewrap"><table class="compare">
                <thead><tr><th scope="col">You need</th><th scope="col">Good choice</th><th scope="col">Our price</th></tr></thead>
                <tbody>
                <tr><th scope="row">Birthday, wedding or offer banner</th><td><a href="../flex-banner-printing/">Flex banner</a></td><td>From ${flex(2, 3)}</td></tr>
                <tr><th scope="row">Photo cut-out or indoor display</th><td><a href="../sunboard-printing/">Sun board</a></td><td>${rs(PRICE.sunboard)} per sq.ft</td></tr>
                <tr><th scope="row">Something to stand at an event</th><td><a href="../rollup-standees/">Roll-up standee</a></td><td>${rs(PRICE.standee)}</td></tr>
                <tr><th scope="row">Glass, wall or vehicle</th><td><a href="../vinyl-stickers/">Vinyl sticker</a></td><td>${rs(PRICE.vinyl)} per sq.ft</td></tr>
                <tr><th scope="row">Small prints for a room or notice</th><td><a href="../poster-printing/">Poster</a></td><td>From ${rs(PRICE.a4)}</td></tr>
                <tr><th scope="row">Permanent shop name</th><td><a href="../shop-boards/">Shop or LED board</a></td><td>Ask for a price</td></tr>
                </tbody></table></div>`],
      ["Who wrote this guide", `<p>This guide is by ND Flex by Nagarjuna Digitals, a flex and digital printing shop on Cinema Road, Kakinada. We are one of the shops you may be comparing, so please use the same checks on us.</p>`]
    ],
    related: ["flex-banner-printing", "sunboard-printing", "shop-boards"], relatedText: ""
  }
];

// ---------- shared pieces ----------
const wa = (text) => `https://wa.me/919063933933?text=${encodeURIComponent(text)}`;
const DIRECTIONS = "https://www.google.com/maps/dir//NAGARJUNA+DIGITALS,+MEJISTIC+COMPLEX,+Cinema+Rd,+Suryanarayana+Puram,+Kakinada,+Andhra+Pradesh+533001/";
const plain = (s) => s.replace(/&amp;/g, "&");
// the main photo has a 640 wide copy for phones (Src/Pages/small)
const small = (file, w) => fs.existsSync(path.join(ROOT, `Src/Pages/small/${file}.webp`)) ? ` srcset="../Src/Pages/small/${file}.webp 640w, ../Src/Pages/${file}.webp ${w}w" sizes="(max-width: 760px) 92vw, 40vw"` : "";
const footer = (up) => `    <footer class="site-footer">
        <div class="wrap">
            <div class="site-footer__cols">
                <p><strong>ND Flex by Nagarjuna Digitals</strong><br>Nagarjuna Digitals, Majistic Complex, Cinema Road, Suryanarayana Puram, Kakinada, Andhra Pradesh 533001</p>
                <nav aria-label="Services">
${SERVICES.map((s) => `                    <a href="${up}${s.slug}/">${s.foot}</a>`).join("\n")}
                    <a href="${up}${GUIDE}/">How to choose a printing shop</a>
                </nav>
                <div>
                    <a href="tel:+919063933933">Office (primary): 90639 33933</a>
                    <a href="tel:+919000606262">Mahesh (Owner): 90006 06262</a>
                    <a href="${up}privacy/">Privacy</a>
                </div>
            </div>
        </div>
    </footer>`;
const social = (p, share) => `<meta property="og:type" content="website">
    <meta property="og:site_name" content="ND Flex by Nagarjuna Digitals">
    <meta property="og:locale" content="en_IN">
    <meta property="og:title" content="${p.title}">
    <meta property="og:description" content="${p.description}">
    <meta property="og:url" content="${SITE}${p.slug}/">
    <meta property="og:image" content="${SITE}Src/Share/${share}.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="ND Flex by Nagarjuna Digitals, Cinema Road, Kakinada">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${p.title}">
    <meta name="twitter:description" content="${p.description}">
    <meta name="twitter:image" content="${SITE}Src/Share/${share}.jpg">`;

const BUSINESS = { "@type": "LocalBusiness", "@id": SITE + "#business", name: "Nagarjuna Digitals", alternateName: ["ND Flex", "ND Flex by Nagarjuna Digitals"], url: SITE, image: SITE + "logo-512.png",
  address: { "@type": "PostalAddress", streetAddress: "Majistic Complex, Cinema Road, Suryanarayana Puram", addressLocality: "Kakinada", addressRegion: "Andhra Pradesh", postalCode: "533001", addressCountry: "IN" } };
function schema(p) {
  const url = SITE + p.slug + "/";
  const trail = [["Home", SITE], ["Services & prices", SITE + "services/"], [p.crumb, url]];
  const graph = [{ "@type": "BreadcrumbList", itemListElement: trail.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) }];
  if (p.guide) graph.push({ "@type": "Article", headline: p.h1, description: plain(p.description), url, mainEntityOfPage: url, image: `${SITE}Src/Share/${p.share}.jpg`, inLanguage: "en-IN", datePublished: "2026-12-25", author: { "@type": "Organization", name: "ND Flex by Nagarjuna Digitals", url: SITE }, publisher: { "@id": SITE + "#business" } }, BUSINESS);
  else {
    const service = { "@type": "Service", "@id": url + "#service", name: p.h1, serviceType: p.type, description: plain(p.description), url, image: `${SITE}Src/Pages/${p.photo[0]}.webp`, areaServed: { "@type": "City", name: "Kakinada" }, provider: { "@id": SITE + "#business" } };
    if (p.offers.length) service.offers = p.offers.map((o) => ({ "@type": "Offer", name: o.name, price: o.price, priceCurrency: "INR", url }));
    graph.push(service, BUSINESS);
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

function render(p) {
  const me = SERVICES.find((s) => s.slug === p.slug);
  const share = p.share || p.slug;
  const message = p.guide ? "Hello Nagarjuna Digitals, I need help choosing a print." : `Hello Nagarjuna Digitals, I am interested in ${p.crumb.toLowerCase()}.`;
  const help = me && me.order === "shopboard";
  const buttons = `<div class="page__more">
                    <a class="btn btn--primary" href="${wa(message)}" target="_blank" rel="noopener">${p.guide || help ? "Ask on WhatsApp" : "Order on WhatsApp"}</a>
                    ${me ? `<a class="btn btn--light" href="../#order-${me.order}">${help ? "Get free help" : "Check price &amp; order"}</a>` : `<a class="btn btn--light" href="../services/">See prices</a>`}
                </div>`;
  const [file, w, h, alt] = p.photo || [];
  return `<!DOCTYPE html>
<!-- Written by tools/pages.js. Change the text there, then run: node tools/pages.js -->
<html lang="en-IN">

<head>
    <script async src="/google-tag.js"></script>
    <script async src="/clarity.js"></script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${p.title}</title>
    <meta name="description" content="${p.description}">
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
    <link rel="canonical" href="${SITE}${p.slug}/">
    <meta name="theme-color" content="#ffffff">
    <link rel="icon" type="image/x-icon" sizes="16x16 32x32 48x48" href="../favicon.ico">
    <link rel="icon" type="image/png" sizes="96x96" href="../favicon-96.png">
    <link rel="apple-touch-icon" sizes="180x180" href="../apple-touch-icon.png">
    ${social(p, share)}
    <script type="application/ld+json">${schema(p)}</script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Telugu:wdth,wght@75..125,300..800&display=swap">
    <link rel="stylesheet" href="../style.css">
    <link rel="stylesheet" href="../page.css">
</head>

<body>
    <a class="skip" href="#main">Skip to content</a>
    <header class="page-bar">
        <div class="wrap">
            <a class="brand" href="../">
                <img class="brand__logo" src="../Src/ND_Logo_128.webp" alt="" width="48" height="48">
                <span class="brand__text"><strong>Nagarjuna Digitals</strong><small lang="te">నాగార్జున డిజిటల్స్</small></span>
            </a>
            <nav class="page-nav" aria-label="Main">
                <a href="../">Home</a>
                <a href="../services/">Services &amp; prices</a>
                <a href="../our-work/">Our work</a>
                <a href="../contact/">Contact</a>
                <a href="../feedback/">Feedback</a>
            </nav>
        </div>
    </header>

    <main class="wrap page service" id="main">
        <nav class="crumbs" aria-label="Breadcrumb">
            <ol><li><a href="../">Home</a></li><li><a href="../services/">Services &amp; prices</a></li><li aria-current="page">${p.crumb}</li></ol>
        </nav>
        <div class="service__top${p.photo ? "" : " service__top--text"}">
            <div>
                <h1>${p.h1}</h1>${p.te ? `\n                <p class="service__te" lang="te">${p.te}</p>` : ""}
                <p class="page__intro">${p.intro}</p>${p.facts ? `
                <dl class="facts">${p.facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>` : ""}
                ${buttons}
                <p class="service__call"><a href="tel:+919063933933">Call 90639 33933</a> <a href="${DIRECTIONS}" target="_blank" rel="noopener">Get directions</a></p>
                <p class="service__by">ND Flex by Nagarjuna Digitals, Cinema Road, Kakinada.</p>
            </div>${p.photo ? `
            <img src="../Src/Pages/${file}.webp"${small(file, w)} alt="${alt}" width="${w}" height="${h}" fetchpriority="high" decoding="async">` : ""}
        </div>

${p.sections.map(([title, body]) => `        <section class="service__part">
            <h2>${title}</h2>
            <div>
            ${body}
            </div>
        </section>`).join("\n")}
${p.photos ? `
        <section class="service__photos">
            <h2>Ideas and examples</h2>
            <div class="photos">
${p.photos.map(([f, pw, ph, a, cap]) => `                <figure><img src="../Src/Pages/${f}.webp" alt="${a}" width="${pw}" height="${ph}" loading="lazy" decoding="async"><figcaption>${cap}</figcaption></figure>`).join("\n")}
            </div>
            <a class="textlink" href="../our-work/">See more photos</a>
        </section>
` : ""}${p.faq ? `
        <section class="faq">
            <div class="faq__grid">
                <h2>Common questions</h2>
                <div>
${p.faq.map(([q, a], i) => `                    <details${i ? "" : " open"}><summary>${q}</summary><p>${a}</p></details>`).join("\n")}
                </div>
            </div>
        </section>
` : ""}
        <section class="service__next">
            <h2>${p.guide ? "Start with these" : "You may also need"}</h2>${p.relatedText ? `
            <p>${p.relatedText}</p>` : ""}
            <ul class="related">
${p.related.map((slug) => SERVICES.find((s) => s.slug === slug)).map((s) => `                <li><a href="../${s.slug}/"><img src="../Src/Home/thumb/${s.thumb}.webp" alt="" width="132" height="132" loading="lazy" decoding="async"><span><b>${s.name}</b> <span>${s.from}</span></span></a></li>`).join("\n")}
            </ul>${p.guide ? "" : `
            <p>Comparing shops? Read <a href="../${GUIDE}/">how to choose a flex printing shop in Kakinada</a>, or see <a href="../services/">all services and prices</a>.</p>`}
            <div class="page__more">
                <a class="btn btn--primary" href="${wa(message)}" target="_blank" rel="noopener">${p.guide || help ? "Ask on WhatsApp" : "Order on WhatsApp"}</a>
                <a class="btn btn--light" href="tel:+919063933933">Call 90639 33933</a>
                <a class="btn btn--light" href="${DIRECTIONS}" target="_blank" rel="noopener">Get directions</a>
            </div>
        </section>
    </main>

${footer("../")}
</body>

</html>
`;
}

module.exports = { PAGES, SERVICES, PRICE, GUIDE, render, footer, social, BUSINESS, ROOT };
if (require.main === module) for (const p of PAGES) {
  fs.mkdirSync(path.join(ROOT, p.slug), { recursive: true });
  fs.writeFileSync(path.join(ROOT, p.slug, "index.html"), render(p));
  console.log("written", p.slug + "/", plain(p.title).length, plain(p.description).length);
}
