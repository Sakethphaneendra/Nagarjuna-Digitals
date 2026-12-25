// ---------- Review data ----------
const reviews = [
  { name: "Mouli", rating: 5, text: "Mahesh Sir helped me a lot with my shop flex board. The designers understood my requirements perfectly and handled everything from design to printing. Excellent quality and service!" },
  { name: "Saketh", rating: 5, text: "Very professional service. Mahesh Sir guided me throughout the process. The flex banner quality, colour combination and finishing were excellent. Highly recommended in Kakinada." },
  { name: "Kiran Kumar", rating: 4, text: "Good experience with shop name board design and flex printing. The team made all the changes patiently and delivered exactly what I wanted." },
  { name: "Prasad", rating: 5, text: "My shop board needed a small repair. Mahesh Sir understood my situation and helped me by fixing it free of cost. Really appreciate their kindness and customer support." },
  { name: "Vamsi Krishna", rating: 5, text: "Excellent flex printing and advertising services. The designers took care of everything from artwork preparation to final printing. Great quality!" },
  { name: "Harika", rating: 5, text: "I had a great experience with their design team. They suggested good colours, layouts and font styles for my business banner. Very friendly staff." },
  { name: "Teja", rating: 4, text: "Good quality flex banners with sharp printing and attractive colours. Mahesh Sir personally followed up on the work. Satisfied with the service." },
  { name: "Anusha", rating: 5, text: "The team helped me design a beautiful shop front board. They understood my ideas and converted them into a professional design. Excellent work!" },
  { name: "Chaitanya", rating: 5, text: "One of the best places for flex banner printing in Kakinada. Good print clarity, professional designs and timely service." },
  { name: "Suresh Babu", rating: 4, text: "Visited Nagarjuna Digitals for shop advertising flex. The designers were helpful and suggested improvements to make the banner look more attractive." },
  { name: "Pavan Kumar", rating: 5, text: "Mahesh Sir and his team handled my entire printing requirement from start to finish. I didn't have to worry about anything. Excellent customer experience." },
  { name: "Manoj", rating: 5, text: "Very good quality flex printing. The colours came out beautifully, and the final banner looked exactly like the approved design." },
  { name: "Durga Prasad", rating: 4, text: "Good service for shop name boards and promotional banners. The team patiently listened to my requirements and completed the work nicely." },
  { name: "Naveen", rating: 5, text: "I really appreciate Mahesh Sir's support. He personally helped me select the right design and size for my shop board. Very professional approach." },
  { name: "Srinivas", rating: 5, text: "Best experience with digital printing and flex banners. Their designers are creative, and the print quality is impressive." },
  { name: "Lakshmi Priya", rating: 5, text: "The design team was very patient and helpful. They made multiple corrections until I was satisfied. Excellent service and finishing." },
  { name: "Abhi Ram", rating: 4, text: "Good place for business flex banners and advertising boards. Quality printing and reasonable service." },
  { name: "Sai Kiran", rating: 5, text: "Mahesh Sir helped me with my shop branding. From selecting the design to installing the flex board, everything was handled professionally." },
  { name: "Ramesh", rating: 5, text: "Excellent printing quality and customer service. The team understands what customers need and provides good suggestions." },
  { name: "Bhavani", rating: 4, text: "Very helpful designers. They created an attractive banner for my business with good colour selection and clear text." },
  { name: "Teja", rating: 5, text: "Great experience with large-format flex printing. The banner quality is excellent, and the team completed the work as promised." },
  { name: "Madhavi", rating: 5, text: "Mahesh Sir was very supportive throughout the process. The designers handled everything from beginning to end. Very happy with the result." },
  { name: "Rajesh Kumar", rating: 4, text: "Good quality shop boards and flex printing. The staff explained the available options and helped me select the right one." },
  { name: "Praveen", rating: 5, text: "Excellent service for shop advertising and outdoor branding. Professional design, vibrant colours and clean finishing." },
  { name: "Keerthi", rating: 5, text: "I approached them for a promotional flex banner. The designers understood my requirements and delivered a beautiful design. Highly recommended!" },
  { name: "Jagadeesh", rating: 4, text: "Good customer support and quality printing. Mahesh Sir was approachable and helped resolve my requirements quickly." },
  { name: "Sai Charan", rating: 5, text: "One-stop solution for flex printing, shop boards and business advertising. The team takes responsibility for the entire process." },
  { name: "Deepika", rating: 5, text: "Loved the final output! The design was neat, the colours were attractive and the printing quality was excellent." },
  { name: "Murali Krishna", rating: 4, text: "Very good experience. The team helped me with banner design, corrections and printing. Good attention to customer requirements." },
  { name: "Nikhil", rating: 5, text: "Highly satisfied with Nagarjuna Digitals. Mahesh Sir and the designers provide excellent support. From initial discussion to final installation, everything was smooth and professional." }
];

// ---------- Helpers ----------
const escapeHTML = (str) =>
  str.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Tab stays inside an open popup
function keepFocusIn(box, e) {
  const all = [...box.querySelectorAll("a[href], button, input, textarea, iframe")].filter((x) => !x.disabled && x.getClientRects().length);
  if (!all.length) return;
  const first = all[0], last = all[all.length - 1];
  if (!box.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function starsHTML(rating) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    html += `<svg class="star${i > rating ? " star--off" : ""}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.53L12 17.49l-5.87 3.08 1.12-6.53L2.5 9.41l6.56-.95L12 2.5z"/></svg>`;
  }
  return html;
}

// =========================================================
// REVIEWS: one large quote; pick a customer's name or use the arrows
// =========================================================
(function () {
  const stage = document.getElementById("quoteStage");
  const names = document.getElementById("names");
  const count = document.getElementById("quoteCount");
  if (!stage || !names) return;
  let at = 0;

  names.innerHTML = reviews.map((r, i) => `<button type="button" data-i="${i}">${escapeHTML(r.name)}</button>`).join("");

  function show(i, user) {
    at = (i + reviews.length) % reviews.length;
    const r = reviews[at];
    stage.innerHTML = `
      <blockquote><p>${escapeHTML(r.text)}</p>
        <footer><cite>${escapeHTML(r.name)}</cite><span class="stars" role="img" aria-label="${r.rating} out of 5 stars">${starsHTML(r.rating)}</span></footer>
      </blockquote>`;
    count.textContent = `${at + 1} of ${reviews.length}`;
    [...names.children].forEach((b, n) => b.setAttribute("aria-pressed", String(n === at)));
    // on phones the names are one sliding row: keep the chosen one in view
    if (user && names.scrollWidth > names.clientWidth) {
      const b = names.children[at];
      names.scrollTo({ left: b.offsetLeft - names.clientWidth / 2 + b.offsetWidth / 2, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }
  names.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) show(Number(b.dataset.i), true); });
  document.getElementById("quotePrev").addEventListener("click", () => show(at - 1, true));
  document.getElementById("quoteNext").addEventListener("click", () => show(at + 1, true));
  show(0);

  // the score and the number of reviews are written in index.html (your real Google numbers: 4.5 from 34 reviews on 25 December 2026; update both when Google changes)
  const score = parseFloat(document.getElementById("avgScore").textContent) || 5;
  document.getElementById("avgStars").innerHTML = `${starsHTML(0)}<i>${starsHTML(5)}</i>`;
  document.querySelector("#avgStars i").style.width = `${(score / 5) * 100}%`; // 4.5 fills 90% of the row
})();

// =========================================================
// FLOATING BUTTONS  (Get Directions + Call panels; on phones the panels are sheets you can pull down)
// =========================================================
(function () {
  const overlay = document.getElementById("spOverlay");
  const triggers = document.querySelectorAll("[data-open]");
  const isSheet = () => window.innerWidth < 1024; // same width as in popup.css
  let activePanel = null;
  let lastFocus = null;

  function openPanel(id) {
    if (activePanel) closePanel(false);
    const panel = document.getElementById(id);

    // Load the map only the first time it is opened (keeps the page fast)
    const iframe = panel.querySelector("iframe[data-src]");
    if (iframe && !iframe.getAttribute("src")) iframe.src = iframe.dataset.src;

    lastFocus = document.activeElement;
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    overlay.classList.add("is-open");
    if (isSheet()) document.documentElement.style.overflow = "hidden"; // the page behind stays still
    panel.classList.toggle("can-drag", isSheet() && panel.scrollHeight <= panel.clientHeight + 1);
    triggers.forEach((b) => b.setAttribute("aria-expanded", String(b.dataset.open === id)));
    activePanel = panel;

    setTimeout(() => panel.querySelector(".sp-close").focus(), 50);
  }

  function closePanel(restoreFocus = true) {
    if (!activePanel) return;
    activePanel.classList.remove("is-open");
    activePanel.setAttribute("aria-hidden", "true");
    overlay.classList.remove("is-open");
    document.documentElement.style.overflow = "";
    triggers.forEach((b) => b.setAttribute("aria-expanded", "false"));
    activePanel = null;
    if (restoreFocus && lastFocus) lastFocus.focus();
  }

  // Pill buttons toggle their panel
  triggers.forEach((btn) =>
    btn.addEventListener("click", () => {
      const id = btn.dataset.open;
      activePanel && activePanel.id === id ? closePanel() : openPanel(id);
    })
  );

  // Pull the sheet down to close it: far enough, or with a quick flick. Otherwise it springs back.
  document.querySelectorAll(".sp-panel").forEach((panel) => {
    let from = null, dy = 0, lastY = 0, lastT = 0, speed = 0;
    panel.addEventListener("pointerdown", (e) => {
      if (!isSheet() || panel !== activePanel || !e.isPrimary || e.button || e.target.closest(".sp-close")) return;
      if (!panel.classList.contains("can-drag") && e.target !== panel && !e.target.closest(".sp-panel__head")) return;
      from = lastY = e.clientY; lastT = e.timeStamp; dy = speed = 0;
    });
    panel.addEventListener("pointermove", (e) => {
      if (from === null) return;
      dy = Math.max(0, e.clientY - from);
      if (!panel.classList.contains("is-dragging")) {
        if (dy < 8) return; // still a tap
        panel.classList.add("is-dragging");
        overlay.classList.add("is-dragging");
        panel.setPointerCapture(e.pointerId);
      }
      if (e.timeStamp > lastT) speed = (e.clientY - lastY) / (e.timeStamp - lastT);
      lastY = e.clientY; lastT = e.timeStamp;
      panel.style.transform = `translateY(${dy}px)`;
      overlay.style.opacity = String(1 - dy / panel.offsetHeight);
    });
    const release = (e) => {
      if (from === null) return;
      from = null;
      if (!panel.classList.contains("is-dragging")) return;
      const close = e.type === "pointerup" && (dy > panel.offsetHeight * 0.25 || speed > 0.6);
      panel.classList.remove("is-dragging");
      overlay.classList.remove("is-dragging");
      void panel.offsetHeight; // glide on from where the finger left it
      panel.style.transform = overlay.style.opacity = "";
      if (close) closePanel();
      // the finger lifted over a button: that was a pull, not a tap
      const stop = (c) => { c.preventDefault(); c.stopPropagation(); };
      panel.addEventListener("click", stop, { capture: true, once: true });
      setTimeout(() => panel.removeEventListener("click", stop, true), 50);
    };
    panel.addEventListener("pointerup", release);
    panel.addEventListener("pointercancel", release);
    panel.addEventListener("dragstart", (e) => e.preventDefault()); // links are not dragged away
  });

  // Close: X button, overlay click, Escape key
  document.querySelectorAll(".sp-close").forEach((b) => b.addEventListener("click", () => closePanel()));
  overlay.addEventListener("click", () => closePanel());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePanel();
    if (e.key === "Tab" && activePanel) keepFocusIn(activePanel, e);
  });
})();

// ---------- Contact picker: switch between Mahesh and Office ----------
(function () {
  const options = document.querySelectorAll(".sp-contact");
  const numberEl = document.getElementById("spPhoneNumber");
  const callBtn = document.getElementById("spCallBtn");
  const callText = document.getElementById("spCallText");

  options.forEach((opt) =>
    opt.addEventListener("click", () => {
      options.forEach((o) => {
        o.classList.toggle("is-active", o === opt);
        o.setAttribute("aria-checked", String(o === opt));
      });

      numberEl.textContent = opt.dataset.display;
      callBtn.href = "tel:" + opt.dataset.tel;
      callText.textContent = "Call " + opt.dataset.call;

      // replay the small swap animation
      numberEl.classList.remove("is-changing");
      void numberEl.offsetWidth;
      numberEl.classList.add("is-changing");
    })
  );
})();






// =========================================================
// OUR SERVICES  (cards + product popup)
// =========================================================
(function () {
  // WhatsApp number that receives orders and enquiries (country code + number, no +)
  const WHATSAPP_NUMBER = "919063933933";

  // ---------- Default settings for "order" services ----------
  // A service uses these unless it sets its own value (see Posters / Vinyl below).
  const DEFAULTS = {
    unit: "ft",              // shown as "2×3 ft"
    unitLabel: "Feets",     // shown on the size buttons
    sizes: window.ND_FLEX.sizes(),   // prices: flex-prices.js
    byWidth: true,           // choose the width first, then the length
    qualityLabel: "Flex Quality",
    qualities: [
      { id: "normal", label: "Normal Flex" },
      { id: "star", label: "Star Flex", tag: "Premium" }
    ],
    custom: true,                                   // show the "Custom Size" option
    // Design add-on (or { free: true } when designing is included): 1st design ₹100, each extra design +₹50, never more than ₹500 in total
    design: { mrp: 249, first: 100, extra: 50, max: 500 }
  };

  // Popup images: each service has its own folder in Src/Services, up to 10 images each
  //   e.g. Src/Services/FlexPrinting/FlexPrintingServiceImg1.webp ... 10.webp
  // Missing files are skipped automatically.
  const IMAGE_FOLDER = "Src/Services";
  const IMAGE_COUNT = 10;
  const LEFT_OUT = ["BannersServiceImg5"]; // shows another print shop's name
  const imagesFor = (file) =>
    Array.from({ length: IMAGE_COUNT }, (_, i) => `${IMAGE_FOLDER}/${file}/${file}ServiceImg${i + 1}.webp`)
      .filter((src) => !LEFT_OUT.some((name) => src.includes(`/${name}.`)));

  // ---------- Services ----------
  // Homepage list: `te` is the Telugu name, `line` the short text, `price` what is shown on
  // the right, `photo` a file in Src/Home. Services without a `line` are not in that list
  // (Flex Printing and Shop Boards have their own large blocks above it).
  // `features` (optional) is the short tick list in the popup.
  // type: "order"   → sizes, quality, quantity, design and price
  //       "enquiry" → no price list; "contact us for the best price" + WhatsApp enquiry
  //       "help"    → lighting / fixing questions + WhatsApp help request (call back in 30 min)
  const services = [
    {
      id: "flex", file: "FlexPrinting", name: "Flex Printing",
      type: "order",
      desc: "High-resolution flex printing for shop fronts, events and promotions. Vibrant colours that stay bright outdoors.",
      qualities: [
        { id: "normal", label: "Normal Flex" },
        { id: "star", label: "Star Flex", tag: "Premium" },
        { id: "vinyl", label: "Vinyl" }
      ]
    },
   
    {
      id: "banner", te: "బ్యానర్లు", line: "Outdoor banners with eyelets, ready to hang",
      price: "From ₹150", photo: "banner", alt: "Printed entrance arch and banners at an event",
      file: "Banners", name: "Banners",
      type: "order",
      desc: "Weather-resistant outdoor banners with eyelets, ready to hang for sales, openings and events."
    },
    {
      id: "cards", te: "విజిటింగ్ కార్డులు", line: "Sharp cards in Telugu or English. Minimum 500",
      price: "₹500 for 500", photo: "cards", alt: "Stacks of purple visiting cards printed in Telugu",
      file: "VisitingCards", name: "Visiting Cards",
      type: "order",
      desc: "Sharp, professional visiting cards that leave a lasting first impression.",
      features: ["Minimum Order – 500 Cards", "₹500 for every 500 cards"],
      byWidth: false,
      pack: 500, packName: "cards",    // sold in packs: 500, 1000, 1500...
      custom: false,
      qualities: [{ id: "card", label: "Visiting cards" }],
      sizes: [{ label: "Visiting cards", prices: { card: 500 } }]
    },
    {
      id: "sunboard", te: "సన్ బోర్డులు", line: "3mm foam board, cut to any shape",
      price: "₹150 per sq.ft", photo: "sunboard", alt: "Large sun board display for a Diwali festival",
      file: "SunBoards", name: "Sun Boards",
      type: "order",
      desc: "Premium Sun Board printing with a premium sticker applied to a 3mm foam board. Includes professional shape cutting and final finishing.",
      features: ["Premium sticker on 3mm foam board", "Custom shape cutting included", "Professional finishing, ready to display", "2 × 3 ft: ₹900, or ₹1,000 with our design"],
      qualityLabel: "Material",
      qualities: [{ id: "sunboard", label: "3mm Sun Board", tag: "₹150 / sq.ft" }],
      byWidth: false,
      byArea: true,                    // price = exact width × height × rate, no roll widths
      customRate: { sunboard: 150 },
      sizes: [{ w: 2, h: 3 }, { w: 4, h: 3 }, { w: 6, h: 4 }]
    },
    {
      id: "standee", te: "స్టాండీలు", line: "Printed flex, rolling stand and design included",
      price: "₹1,999", photo: "standee", alt: "Roll-up standee for a hiring event",
      file: "Standees", name: "Roll-up Standees",
      type: "order",
      desc: "A complete, ready-to-use standee for exhibitions, counters and shop entrances. ₹1,999 covers both the printed flex and the rolling stand. Need one for just a day? Renting is ₹399, ask us on WhatsApp.",
      features: ["Top-class black-back flex that blocks sunlight, so colours look vibrant", "Premium rolling stand mechanism", "Complete and ready to use", "Free professional designing"],
      byWidth: false,
      custom: false,
      qualityLabel: "Included",
      qualities: [{ id: "standee", label: "Black-back flex + rolling stand" }],
      sizes: [{ w: 3, h: 6, prices: { standee: 1999 } }],
      design: { free: true }
    },
    {
      id: "poster", te: "పోస్టర్లు", line: "A4 ₹40, A3 ₹75, on paper, sticker or board",
      price: "From ₹40", photo: "poster", alt: "Wall of film posters above a sofa",
      file: "Posters", name: "Posters & Stickers",
      type: "order",
      desc: "Bright, crisp posters and stickers for promotions, offers, events and décor. Same price on every material.",
      byWidth: false,
      custom: false,
      qualityLabel: "Material (same price)",
      qualities: [
        { id: "normal", label: "Normal poster" },
        { id: "sticker", label: "Sticker" },
        { id: "board", label: "300 GSM board" }
      ],
      sizes: [
        { label: "A4", prices: { normal: 40, sticker: 40, board: 40 } },
        { label: "A3", prices: { normal: 75, sticker: 75, board: 75 } }
      ]
    },
    {
      id: "vinyl", te: "వినైల్ ప్రింటింగ్", line: "For glass, walls, vehicles and products",
      price: "From ₹180", photo: "vinyl", alt: "Hands peeling the backing from a printed vinyl sheet",
      file: "VinylPrinting", name: "Vinyl Printing",
      type: "order",
      desc: "Vinyl prints and stickers for glass, walls, vehicles and products — custom cut to any shape.",
      qualityLabel: "Material",
      qualities: [{ id: "vinyl", label: "Vinyl Sticker", tag: "₹30 / sq.ft" }],
      byWidth: false,
      customRate: { vinyl: 30 }, rollWidths: [2, 3, 4, 6, 8, 10],
      // no prices here → price = width × height × ₹30  (2×3 = ₹180)
      sizes: [{ w: 2, h: 3 }, { w: 4, h: 3 }, { w: 6, h: 4 }]
    },
     {
      id: "billboard", te: "బిల్ బోర్డులు", line: "Hoardings that get noticed from a distance",
      price: "Free help", photo: "billboard", alt: "Two people fixing a large outdoor board",
      file: "BillBoards", name: "Billboards",
      type: "help", requestName: "Bill Board",
      desc: "Large-format hoardings and bill boards that get your brand noticed from a distance. Tell us what you need and our team will guide you."
    },
    {
      id: "shopboard", file: "ShopBoards", name: "Shop Boards",
      type: "help", requestName: "Shop Board",
      desc: "Eye-catching shop name boards — designed, printed and installed by our team. Tell us what you need and we'll guide you."
    }
  ];
  services.forEach((s) => (s.images = imagesFor(s.file)));

  // ---------- Homepage: flex rate table (each price opens that exact order) ----------
  const flex = services.find((s) => s.id === "flex");
  const rupees = window.ND_OFFER.rupees;
  document.getElementById("rateHead").innerHTML =
    `<tr><th scope="col">Size in feet</th>${flex.qualities.map((q) => `<th scope="col">${q.label.replace(" Flex", "")}</th>`).join("")}</tr>`;
  flex.sizes = DEFAULTS.sizes;
  const widths = Object.keys(window.ND_FLEX.table).map(Number);
  const widthButtons = widths.map((w) => `<button type="button" data-width="${w}">${w} ft</button>`).join("");
  const rateWidths = document.getElementById("rateWidths");
  function showRates(width) {
    rateWidths.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.width) === width)));
    document.getElementById("rateBody").innerHTML = flex.sizes
      .map((s, i) => s.w !== width ? "" : `<tr><th scope="row">${s.w} × ${s.h}</th>${flex.qualities
        .map((q) => `<td><button type="button" data-svc-open="flex" data-size="${i}" data-quality="${q.id}" aria-label="${s.w} by ${s.h} feet, ${q.label}, ${rupees(s.prices[q.id])}">${rupees(s.prices[q.id])}</button></td>`)
        .join("")}</tr>`)
      .join("");
  }
  rateWidths.innerHTML = widthButtons;
  rateWidths.addEventListener("click", (e) => { const b = e.target.closest("[data-width]"); if (b) showRates(Number(b.dataset.width)); });
  showRates(widths[0]);

  // ---------- Homepage: service list with a photo that follows the row you point at ----------
  const list = document.getElementById("serviceList");
  const view = document.getElementById("serviceView");
  const listed = services.filter((s) => s.line);
  const rowHTML = (s, attrs, tag = "button") => `
    <li><${tag} class="row" ${attrs}>
      <img src="Src/Home/thumb/${s.photo}.webp" alt="" width="160" height="160" loading="lazy" decoding="async">
      <span class="row__name">${escapeHTML(s.name)} <span lang="te">${s.te}</span></span>
      <span class="row__line">${s.line}</span>
      <span class="row__price">${s.price}</span>
    </${tag}></li>`;
  list.innerHTML =
    listed.map((s, i) => rowHTML(s, `type="button" data-svc-open="${s.id}" data-row="${i}" aria-haspopup="dialog"`)).join("") +
    rowHTML(
      { name: "Something Else", te: "మీకు కావలసినట్టుగా", line: "Something else in mind? Send us the idea. We work on it.", price: "Ask us", photo: "custom" },
      `href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nagarjuna Digitals, I need a customized print. ")}" target="_blank" rel="noopener" data-row="${listed.length}"`, "a");

  const shots = [...listed.map((s) => [s.photo, s.alt]), ["custom", ""]];
  view.innerHTML = shots.map(([p]) => `<img data-src="Src/Home/${p}.webp" alt="" decoding="async">`).join("");
  const showShot = (i) => {
    [...view.children].forEach((img, n) => {
      if (n === i && img.dataset.src) { img.src = img.dataset.src; img.removeAttribute("data-src"); }
      img.classList.toggle("is-on", n === i);
    });
    list.querySelectorAll(".row").forEach((r, n) => r.classList.toggle("is-on", n === i));
  };
  // the large photo exists only on wide screens; phones show a small one in each row
  if (window.matchMedia("(min-width: 1000px)").matches) showShot(0);
  window.matchMedia("(min-width: 1000px)").addEventListener("change", (e) => { if (e.matches) showShot(0); });
  ["pointerover", "focusin"].forEach((ev) =>
    list.addEventListener(ev, (e) => { const r = e.target.closest("[data-row]"); if (r && view.offsetWidth) showShot(Number(r.dataset.row)); }));

  // ---------- Homepage: shop board light switch ----------
  const boardSwitch = document.getElementById("boardSwitch");
  boardSwitch.addEventListener("click", () => {
    const on = boardSwitch.getAttribute("aria-checked") !== "true";
    boardSwitch.setAttribute("aria-checked", String(on));
    document.getElementById("boardCard").classList.toggle("is-off", !on);
  });

  // ---------- Popup elements ----------
  const $ = (id) => document.getElementById(id);
  const modal = $("svcModal");
  const el = {
    title: $("svcTitle"), tabs: $("svcTabs"), more: $("svcMore"), fast: $("svcFast"), widths: $("svcWidths"), desc: $("svcDesc"), features: $("svcFeatures"),
    unit: $("svcPriceUnit"), sizeLabel: $("svcSizeLabel"), dHint: $("svcDesignHint"), bill: $("svcBill"),
    coupon: $("svcCoupon"), couponText: $("svcCouponText"), couponBtn: $("svcCouponBtn"), was: $("svcWas"),
    modeOrder: $("svcModeOrder"), modeEnquiry: $("svcModeEnquiry"), modeHelp: $("svcModeHelp"),
    form: $("svcContactForm"), name: $("svcName"), notes: $("svcNotes"),
    price: $("svcPrice"), note: $("svcPriceNote"),
    sizes: $("svcSizes"), qualityLabel: $("svcQualityLabel"), qualities: $("svcQualities"),
    custom: $("svcCustom"), len: $("svcLen"), hei: $("svcHei"),
    qty: $("svcQty"), minus: $("svcQtyMinus"), plus: $("svcQtyPlus"),
    dMrp: $("svcDesignMrp"), dPrice: $("svcDesignPrice"), dOff: $("svcDesignOff"),
    dToggle: modal.querySelectorAll("[data-design]"), dCount: $("svcDesignCount"),
    dBreak: $("svcDesignBreak"), dQty: $("svcDesQty"), dMinus: $("svcDesMinus"), dPlus: $("svcDesPlus"),
    offer: $("svcOffer"), offerPrice: $("svcOfferPrice"), offerText: $("svcOfferText"),
    helpGroups: modal.querySelectorAll("[data-help]"),
    summary: $("svcSummary"), total: $("svcTotal"), totalNote: $("svcTotalNote"),
    cta: $("svcCta"), ctaText: $("svcCtaText"),
    strip: $("svcStrip"), fit: $("svcFit"), count: $("svcCount"), empty: $("svcImgEmpty"), thumbs: $("svcThumbs"), prev: $("svcPrev"), next: $("svcNext")
  };

  const OFFER = window.ND_OFFER;
  const inr = OFFER.rupees;
  const num = (n) => (Number.isInteger(n) ? String(n) : String(+n.toFixed(2)));

  // ---------- Service menu at the top of the popup ----------
  const TABS = ["flex", "cards", "sunboard", "standee", "poster"];   // the rest go under "Other"
  const others = services.filter((s) => !TABS.includes(s.id));
  const tab = (id, name) => `<button type="button" data-svc-open="${id}">${name}</button>`;
  el.tabs.innerHTML = TABS.map((id) => tab(id, services.find((s) => s.id === id).name)).join("") +
    `<button type="button" data-svc-open="${others[0].id}" data-other>Other</button>`;
  el.more.innerHTML = others.map((s) => tab(s.id, s.name)).join("") +
    `<a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Nagarjuna Digitals, I need a customized print. ")}" target="_blank" rel="noopener">Something Else</a>`;
  function markTab(id) {
    const other = !TABS.includes(id);
    el.more.hidden = !other;
    [el.tabs, el.more].forEach((row) => row.querySelectorAll("button").forEach((b) => {
      const on = b.dataset.other != null ? other : b.dataset.svcOpen === id;
      on ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current");
      if (on) row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
    }));
  }

  let state = null;
  let lastFocus = null;
  let galleryToken = 0;

  // ---------- Open / close ----------
  // `pick` (optional) opens it with a size and quality already chosen
  function openService(id, pick = {}) {
    const svc = services.find((s) => s.id === id);
    if (!svc) return;
    const cfg = { ...DEFAULTS, ...svc };
    const fullName = svc.sub ? `${svc.name} ${svc.sub}` : svc.name;

    state = {
      svc, cfg, fullName,
      size: pick.size === "custom" ? "custom" : Number(pick.size) || 0,
      quality: pick.quality || cfg.qualities[0].id, qty: 1,
      design: false, designs: 1,
      coupon: false, // never added by itself: the customer adds or removes it
      help: { lighting: "Not sure", fixing: "Yes, need fixing" },
      images: [], img: 0
    };

    state.width = cfg.byWidth ? (cfg.sizes[state.size] || cfg.sizes[0]).w : null;

    el.title.textContent = fullName;
    markTab(svc.id);
    el.desc.textContent = svc.desc || "";
    el.features.hidden = !svc.features;
    el.features.innerHTML = (svc.features || []).map((f) => `<li>${f}</li>`).join("");
    el.name.value = "";
    el.notes.value = "";

    el.modeOrder.hidden = el.fast.hidden = cfg.type !== "order";
    el.modeEnquiry.hidden = cfg.type !== "enquiry";
    el.modeHelp.hidden = cfg.type !== "help";
    el.form.hidden = cfg.type === "order";

    el.coupon.hidden = cfg.type !== "order" || !OFFER.active;
    el.was.textContent = "";
    if (cfg.type === "order") setupOrder(cfg);
    if (cfg.type === "enquiry") {
      el.offer.hidden = !cfg.offer;
      if (cfg.offer) {
        el.offerPrice.textContent = cfg.offer.price;
        el.offerText.textContent = cfg.offer.text;
      }
    }

    renderGallery();
    update();

    modal.querySelector(".svc-modal__dialog").scrollTop = 0;
    modal.querySelector(".svc-info").scrollTop = 0;
    if (modal.classList.contains("is-open")) return; // changed service from the menu: stay on it

    lastFocus = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    markTab(svc.id); // now that it is on screen, bring its tab into view
    setTimeout(() => modal.querySelector(".svc-close").focus(), 60);
  }

  function setupOrder(cfg) {
    document.querySelectorAll(".svc-unit").forEach((u) => (u.textContent = cfg.unit));

    el.widths.hidden = !cfg.byWidth;
    if (cfg.byWidth) el.widths.innerHTML = widthButtons;
    drawSizes(cfg);

    // packs (visiting cards) have nothing to choose but the quantity
    [el.sizeLabel, el.sizes, el.qualityLabel, el.qualities].forEach((e) => (e.hidden = !!cfg.pack));
    el.unit.textContent = cfg.pack ? `/ ${cfg.pack} ${cfg.packName}` : "/ piece";

    el.qualityLabel.textContent = cfg.qualityLabel;
    el.qualities.innerHTML = cfg.qualities
      .map((q) => `<button type="button" class="svc-chip" data-quality="${q.id}">${q.label}${q.tag ? ` <em>${q.tag}</em>` : ""}</button>`)
      .join("");

    const d = cfg.design;
    el.dMrp.hidden = el.dOff.hidden = !!d.free;
    el.dHint.textContent = d.free ? "Included with your standee at no extra charge" : "Optional · our designers create it for you";
    el.dPrice.textContent = d.free ? "FREE" : inr(d.first);
    if (d.free) return;
    el.dMrp.textContent = inr(d.mrp);
    el.dOff.textContent = Math.round((1 - d.first / d.mrp) * 100) + "% OFF";
  }

  function drawSizes(cfg) {
    el.sizes.innerHTML =
      cfg.sizes
        .map((s, i) => cfg.byWidth
          ? s.w !== state.width ? "" : `<button type="button" class="svc-chip svc-chip--price" data-size="${i}">${s.w}×${s.h} ft <small></small></button>`
          : `<button type="button" class="svc-chip" data-size="${i}">${s.label || `${s.w}×${s.h} ${cfg.unitLabel}`}</button>`)
        .join("") +
      (cfg.custom
        ? `<button type="button" class="svc-chip svc-chip--custom" data-size="custom">
             <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
             Custom Size</button>`
        : "");
  }

  function closeService() {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  // ---------- Prices ----------
  // Price of a ready-made size: its own price, or width × height × rate
  function sizePrice(cfg, s, quality) {
    if (s.prices && s.prices[quality] != null) return s.prices[quality];
    return s.w * s.h * cfg.customRate[quality];
  }

  // Custom size. Flex uses the price list (flex-prices.js); vinyl uses ₹ per sq.ft on its rolls;
  // byArea services are charged on the exact square feet.
  // Wider than a 10 ft roll: printed in pieces and joined. Above 100 ft: `ask`, no price shown.
  function customPrice(cfg, L, H, quality) {
    const u = cfg.unit, FLEX = window.ND_FLEX, rate = cfg.customRate && cfg.customRate[quality];
    if (!(L > 0 && H > 0)) {
      return { price: null, sizeText: "Custom size", note: "Enter length and height to see your price." };
    }
    const sizeText = `${num(L)}×${num(H)} ${u}`;
    if (L > FLEX.maxSide || H > FLEX.maxSide) return { price: null, ask: true, sizeText, note: "" };
    if (cfg.byArea) {
      return { price: Math.round(L * H * rate * 100) / 100, sizeText, note: areaNote(cfg, L, H, rate) };
    }
    const q = rate
      ? FLEX.quote(L, H, rate, cfg.rollWidths, (w, len) => ({ price: w * len, charged: len }))
      : FLEX.quote(L, H, FLEX.times[quality]);
    const [first] = q.pieces;
    if (q.count > 1) {
      const cuts = q.pieces.map((p) => `${p.n > 1 ? `${p.n} pieces of ` : ""}${num(p.w)}×${num(p.len)} ${u}`).join(" + ");
      const full = q.pieces.reduce((t, p) => t + p.w * p.n, 0);
      return { price: q.price, sizeText, joined: cuts, note: `Printed as ${cuts} and joined together · ${num(full)}×${num(first.len)} ${u} in total` };
    }
    const exact = first.w * q.charged === L * H;
    return { price: q.price, sizeText, note: exact ? "Price for 1 piece" : `Your size ${sizeText} · charged as ${num(first.w)}×${num(q.charged)} ${u}` };
  }

  const areaNote = (cfg, w, h, rate) =>
    `${num(w)} × ${num(h)} ${cfg.unit} = ${num(w * h)} sq.${cfg.unit} × ${inr(rate)}`;

  // 1st design ₹100, every extra design +₹50, capped at ₹500
  function designCost(d, n) {
    if (d.free) return 0;
    return Math.min(d.max, d.first + d.extra * (n - 1));
  }

  // ---------- Update everything ----------
  function update() {
    const { cfg } = state;
    if (cfg.type === "order") updateOrder();
    else if (cfg.type === "enquiry") updateEnquiry();
    else updateHelp();
  }

  function updateOrder() {
    const { cfg } = state;
    const quality = cfg.qualities.find((q) => q.id === state.quality);
    let price, sizeText, note, ask, joined;

    if (state.size === "custom") {
      ({ price, sizeText, note, ask, joined } = customPrice(cfg, parseFloat(el.len.value), parseFloat(el.hei.value), state.quality));
    } else {
      const s = cfg.sizes[state.size];
      price = sizePrice(cfg, s, state.quality);
      sizeText = s.label || `${s.w}×${s.h} ${cfg.unit}`;
      note = cfg.pack ? `Minimum order: ${cfg.pack} ${cfg.packName}`
        : cfg.byArea ? areaNote(cfg, s.w, s.h, cfg.customRate[state.quality])
        : `Price for 1 piece · ${quality.label}`;
    }

    el.custom.hidden = state.size !== "custom";
    el.price.parentElement.hidden = !!ask;   // very large sizes: no price, only "Order on WhatsApp"
    el.coupon.hidden = !OFFER.active || !!ask;
    el.sizes.querySelectorAll(".svc-chip--price").forEach((b) => (b.lastElementChild.textContent = inr(cfg.sizes[b.dataset.size].prices[state.quality])));
    el.price.textContent = price == null ? "—" : inr(price);
    el.note.textContent = note;
    const count = state.qty * (cfg.pack || 1);
    const countText = cfg.pack ? `${count.toLocaleString("en-IN")} ${cfg.packName}` : `${count} pc`;
    el.qty.textContent = cfg.pack ? count.toLocaleString("en-IN") : count;

    // design add-on
    const d = cfg.design;
    const dCost = state.design ? designCost(d, state.designs) : 0;
    el.dCount.hidden = !state.design || !!d.free;
    el.dQty.textContent = state.designs;
    el.dToggle.forEach((b) => {
      const on = (b.dataset.design === "yes") === state.design;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-checked", on);
    });
    if (d.free) {
      el.dBreak.textContent = "";
    } else if (state.designs === 1) {
      el.dBreak.textContent = `1 design · ${inr(d.first)}  (each extra +${inr(d.extra)}, max ${inr(d.max)})`;
    } else if (d.first + d.extra * (state.designs - 1) >= d.max) {
      el.dBreak.textContent = `${state.designs} designs · ${inr(d.max)} max — no extra charge for more`;
    } else {
      el.dBreak.textContent = `${inr(d.first)} + ${state.designs - 1} × ${inr(d.extra)} = ${inr(dCost)}`;
    }

    // totals
    const print = price == null ? null : price * state.qty;
    const total = print == null ? null : print + dCost; // before the coupon
    const saving = state.coupon && total != null ? OFFER.discount(total) : 0;
    const toPay = total == null ? null : Math.round((total - saving) * 100) / 100;
    const designText = state.design ? ` + ${state.designs} design${state.designs > 1 ? "s" : ""}` : "";
    el.summary.textContent = (cfg.pack ? countText : `${sizeText} · ${quality.label} · ${countText}`) + designText;
    el.total.textContent = toPay == null ? "—" : inr(toPay);
    el.was.textContent = saving ? inr(total) : "";
    el.total.parentElement.classList.remove("is-text");
    el.totalNote.textContent = d.free ? "Flex, stand and design included"
      : state.design ? `Includes ${inr(dCost)} design` : "Printing only · design optional";
    if (ask) {
      el.total.textContent = "Large size order";
      el.total.parentElement.classList.add("is-text");
      el.totalNote.textContent = "We will reply with the price";
    }
    updateCoupon(total, saving);

    // the bill, line by line
    const rows = total == null ? [] : [
      [cfg.pack ? countText : `${sizeText} × ${state.qty}`, inr(print)],
      ["Design", d.free ? "Free" : state.design ? inr(dCost) : "Not added"],
      ...(saving ? [[`Coupon ${OFFER.code} (${OFFER.percent}% off)`, `−${inr(saving)}`]] : []),
      ["Total", inr(toPay)]
    ];
    el.bill.hidden = !rows.length;
    el.bill.innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");

    if (cfg.byWidth) markActive(el.widths, "width", state.size === "custom" ? "" : String(state.width));
    markActive(el.sizes, "size", String(state.size));
    markActive(el.qualities, "quality", state.quality);

    if (ask) {
      setCta([
        `Hello Nagarjuna Digitals, I would like to order:`, ``,
        `Service: ${state.fullName}`, `Size: ${sizeText}`, `${cfg.qualityLabel}: ${quality.label}`, `Quantity: ${count}`,
        `Design: ${state.design ? "Yes, needed" : "Not needed (I have my own design)"}`, ``,
        `Please share the price for this size.`
      ].join("\n"), "Order on WhatsApp");
    } else if (total == null) {
      setCta(null, "Order on WhatsApp");
    } else {
      const sizeShort = sizeText.replace(/\s*(in|ft|inches|feet)$/i, "");   // "2×3 in" → "2×3"
      const printLine = cfg.pack ? `Print Price: ${inr(print)}` : state.qty > 1
        ? `${sizeShort} Print Price: ${inr(price)} × ${state.qty} = ${inr(print)}`
        : `${sizeShort} Print Price: ${inr(price)}`;
      const designLines = d.free
        ? (state.design ? `Design: Yes, needed (free with this order)` : `Design: Not needed (I have my own design)`)
        : state.design
        ? `Design: Yes, needed (${state.designs} design${state.designs > 1 ? "s" : ""})\n` +
          `Design Price Included: Yes (${inr(dCost)})`
        : `Design: Not needed (I have my own design)\n` +
          `Design Price Included: No`;
      const msg = [
        `Hello Nagarjuna Digitals, I would like to order:`,
        ``,
        `Service: ${state.fullName}`,
        ...(cfg.pack ? [] : [`Size: ${sizeText}`, ...(joined ? [`Printed as: ${joined}, joined together`] : []), `${cfg.qualityLabel.replace(/ \(.*/, "")}: ${quality.label}`]),
        `Quantity: ${cfg.pack ? countText : count}`,
        printLine,
        ``,
        designLines,
        ``,
        ...(saving ? [
          `Order Total: ${inr(total)}`,
          `${OFFER.code} Code Applied (${OFFER.percent}% OFF): -${inr(saving)}`,
          `*Final Total: ${inr(toPay)}*`
        ] : [`*Estimated Total: ${inr(total)}*`])
      ].join("\n");
      setCta(msg, "Order on WhatsApp");
    }
  }

  // Coupon row above the total
  function updateCoupon(total, saving) {
    const { code, percent, minOrder, maxDiscount } = OFFER;
    const short = total != null && total < minOrder;
    const more = short ? `Add ${inr(minOrder - total)} more to use it` : "";
    el.coupon.classList.toggle("is-on", saving > 0);
    el.couponText.innerHTML = saving
      ? `<b>${code} applied</b> You save ${inr(saving)}${saving === maxDiscount ? " (maximum)" : ""}`
      : state.coupon && short ? `<b>${code} needs ${inr(minOrder)}</b> ${more}`
      : `<b>${percent}% OFF with ${code}</b> ${short ? more : "15th anniversary offer"}`;
    el.couponBtn.textContent = state.coupon ? "Remove" : `Add ${code}`;
    el.couponBtn.setAttribute("aria-label", state.coupon ? `Remove coupon ${code}` : `Add coupon ${code}`);
    el.couponBtn.disabled = !state.coupon && (total == null || short);
  }

  function contactLines() {
    const name = el.name.value.trim();
    const notes = el.notes.value.trim();
    const lines = (name ? `Name: ${name}\n` : "") + (notes ? `Details: ${notes}\n` : "");
    return lines ? lines + "\n" : "";
  }

  function updateEnquiry() {
    const { cfg } = state;
    el.summary.textContent = "Enquiry · reply on WhatsApp";
    el.total.textContent = cfg.offer ? `From ${cfg.offer.price}` : "Best price";
    el.total.parentElement.classList.toggle("is-text", !cfg.offer);
    el.totalNote.textContent = "Custom prices shared by our team";
    const msg =
      `Hello Nagarjuna Digitals,\n\n` +
      `Enquiry about the Service: ${state.fullName}\n\n` +
      contactLines() +
      `Please contact me with the details and prices.`;
    setCta(msg, "Send Enquiry");
  }

  function updateHelp() {
    const { cfg } = state;
    el.helpGroups.forEach((g) => markActive(g, "value", state.help[g.dataset.help]));
    el.summary.textContent = "Free help request";
    el.total.textContent = "Call back in 30 min";
    el.total.parentElement.classList.add("is-text");
    el.totalNote.textContent = "Based on team availability";
    const msg =
      `Hello Nagarjuna Digitals,\n\n` +
      `Help Request: ${cfg.requestName}\n\n` +
      `Lighting: ${state.help.lighting}\n` +
      `Fixing / Installation: ${state.help.fixing}\n\n` +
      contactLines() +
      `Please contact me and help me with this.`;
    setCta(msg, "Request Help");
  }

  function markActive(group, key, value) {
    group.querySelectorAll(`[data-${key}]`).forEach((b) => {
      const on = b.dataset[key] === value;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on);
    });
  }

  function setCta(message, label) {
    el.ctaText.textContent = label;
    if (!message) {
      el.cta.classList.add("is-disabled");
      el.cta.setAttribute("aria-disabled", "true");
      el.cta.removeAttribute("href");
      return;
    }
    el.cta.classList.remove("is-disabled");
    el.cta.removeAttribute("aria-disabled");
    el.cta.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  // ---------- Image gallery (only images that exist are shown) ----------
  function renderGallery() {
    const token = ++galleryToken;
    const srcs = state.svc.images || [];
    const loaded = new Array(srcs.length).fill(false);

    state.images = [];
    el.thumbs.innerHTML = "";
    strip.set([]);
    el.strip.hidden = el.fit.hidden = true;
    el.empty.hidden = false;
    el.prev.hidden = el.next.hidden = el.thumbs.hidden = el.count.hidden = true;

    // skeleton shimmer until the first image arrives (or none exist)
    const main = el.strip.parentElement;
    let pending = srcs.length;
    main.classList.toggle("is-loading", pending > 0);
    const settle = () => { if (token === galleryToken && --pending <= 0) main.classList.remove("is-loading"); };

    srcs.forEach((src, i) => {
      const probe = new Image();
      probe.onerror = settle;
      probe.onload = () => {
        if (token !== galleryToken) return; // another service was opened meanwhile
        main.classList.remove("is-loading");
        loaded[i] = true;
        const current = state.images[state.img];
        state.images = srcs.filter((_, n) => loaded[n]);
        drawThumbs();
        // keep image 1 first until the customer browses themselves
        el.empty.hidden = true;
        el.strip.hidden = el.fit.hidden = false;
        strip.set(photoList(), state.browsed ? state.images.indexOf(current) : 0);
      };
      probe.src = src;
    });
  }

  function drawThumbs() {
    const multi = state.images.length > 1;
    el.prev.hidden = el.next.hidden = el.thumbs.hidden = el.count.hidden = !multi;
    el.thumbs.innerHTML = state.images
      .map((src, i) => `<button type="button" class="svc-thumb" data-img="${i}" aria-label="Show image ${i + 1}"><img src="${src}" alt="" loading="lazy"></button>`)
      .join("");
  }

  // the strip moved to another photo: by a swipe, an arrow, a key or a small photo
  const strip = ND_PHOTOS.strip(el.strip, (n) => {
    state.img = n;
    el.count.textContent = `${n + 1} / ${state.images.length}`;
    const thumbs = el.thumbs.querySelectorAll(".svc-thumb");
    thumbs.forEach((t, k) => t.classList.toggle("is-active", k === n));
    const t = thumbs[n];
    if (t) el.thumbs.scrollTo({ left: t.offsetLeft - (el.thumbs.clientWidth - t.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
  });
  const altText = (n) => `${state.fullName} in Kakinada by Nagarjuna Digitals, image ${n + 1}`;
  const photoList = () => state.images.map((src, n) => ({ src, alt: altText(n) }));

  // round button on the photo: fill the box (cover) or show all of it (full). The choice stays for every service.
  function setFit(full) {
    el.strip.classList.toggle("is-full", full);
    el.fit.setAttribute("aria-pressed", String(full));
    el.fit.title = full ? "Fill the box" : "Show the full photo";
  }

  // ---------- Events ----------
  // Buttons anywhere on the page: data-svc-open="flex" opens that service's popup
  // (add data-size="1" data-quality="star" to choose an option too)
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-svc-open]");
    if (!btn) return;
    e.preventDefault();
    openService(btn.dataset.svcOpen, { size: btn.dataset.size, quality: btn.dataset.quality });
  });
  // Links from the service pages: ndflex.in/#order-cards opens that service's popup
  function openFromAddress() {
    const asked = location.hash.match(/^#order-([a-z]+)$/);
    if (!asked) return;
    history.replaceState(null, "", location.pathname + location.search);
    openService(asked[1]);
  }
  document.addEventListener("DOMContentLoaded", openFromAddress);
  window.addEventListener("hashchange", openFromAddress);

  el.sizes.addEventListener("click", (e) => {
    const b = e.target.closest("[data-size]");
    if (!b) return;
    state.size = b.dataset.size === "custom" ? "custom" : Number(b.dataset.size);
    update();
    // focus the length box on desktop only (avoids popping the keyboard on phones)
    if (state.size === "custom" && window.matchMedia("(pointer: fine)").matches) el.len.focus();
  });

  el.widths.addEventListener("click", (e) => {
    const b = e.target.closest("[data-width]");
    if (!b) return;
    state.width = Number(b.dataset.width);
    state.size = state.cfg.sizes.findIndex((s) => s.w === state.width);
    drawSizes(state.cfg);
    update();
  });

  el.qualities.addEventListener("click", (e) => {
    const b = e.target.closest("[data-quality]");
    if (!b) return;
    state.quality = b.dataset.quality;
    update();
  });

  el.len.addEventListener("input", update);
  el.hei.addEventListener("input", update);

  el.minus.addEventListener("click", () => { state.qty = Math.max(1, state.qty - 1); update(); });
  el.plus.addEventListener("click", () => { state.qty = Math.min(999, state.qty + 1); update(); });

  el.dToggle.forEach((b) =>
    b.addEventListener("click", () => { state.design = b.dataset.design === "yes"; update(); })
  );
  el.couponBtn.addEventListener("click", () => { state.coupon = !state.coupon; update(); });

  el.dMinus.addEventListener("click", () => { state.designs = Math.max(1, state.designs - 1); update(); });
  el.dPlus.addEventListener("click", () => { state.designs = Math.min(50, state.designs + 1); update(); });

  el.helpGroups.forEach((g) =>
    g.addEventListener("click", (e) => {
      const b = e.target.closest("[data-value]");
      if (!b) return;
      state.help[g.dataset.help] = b.dataset.value;
      update();
    })
  );

  el.name.addEventListener("input", update);
  el.notes.addEventListener("input", update);

  const browse = (i) => { state.browsed = true; strip.go(i); };
  ["pointerdown", "wheel"].forEach((ev) => el.strip.addEventListener(ev, () => { state.browsed = true; }, { passive: true }));
  el.fit.addEventListener("click", () => setFit(!el.strip.classList.contains("is-full")));
  // a tap on the photo opens the sheet with all of them; closing it leaves the popup on the photo last seen
  el.strip.addEventListener("click", (e) => {
    if (!e.target.closest(".strip__slide")) return;
    ND_PHOTOS.open({ title: state.fullName, photos: photoList(), at: state.img, onClose: (n) => strip.go(n, false) });
  });
  el.prev.addEventListener("click", () => browse(state.img - 1));
  el.next.addEventListener("click", () => browse(state.img + 1));
  el.thumbs.addEventListener("click", (e) => {
    const t = e.target.closest("[data-img]");
    if (t) browse(Number(t.dataset.img));
  });

  modal.querySelectorAll("[data-svc-close]").forEach((b) => b.addEventListener("click", closeService));
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open") || ND_PHOTOS.isOpen) return; // the photo sheet has its own keys
    if (e.key === "Escape") closeService();
    if (e.key === "Tab") keepFocusIn(modal.querySelector(".svc-modal__dialog"), e);
    const typing = e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA";
    if (e.key === "ArrowRight" && !typing) browse(state.img + 1);
    if (e.key === "ArrowLeft" && !typing) browse(state.img - 1);
  });
})();

// =========================================================
// OUR WORK: photo wall + full-size viewer
// =========================================================
(function () {
  const wall = document.getElementById("workWall");
  const viewer = document.getElementById("viewer");
  if (!wall || !viewer) return;

  // TO ADD PHOTOS: just put them in Src/OurWork named ProofOfWork12.webp, ProofOfWork13.webp and so on.
  // The page finds them by itself (findNew below). A caption in CAPTIONS is optional.
  const PHOTO_COUNT = 11; // photos known here; anything after this number is looked for
  const PER_PAGE = 9;
  const CAPTIONS = {
    1: "Roll-up standee for a health talk", 2: "Little Krishna sun board cut-outs", 3: "Sale board outside a store",
    4: "Baby photo cut-out", 5: "Roadside hoarding for a college", 6: "Wedding flex design",
    7: "Ring ceremony welcome board", 8: "Festive offer cut-out", 9: "Rolling board for a salon",
    10: "Event backdrop with sponsor logos", 11: "Wedding stage backdrop"
  };
  // optional small copies in Src/Home (faster to load): file, width, height
  const SMALL = {
    1: ["work1", 640, 853], 2: ["work5", 736, 806], 3: ["work3", 640, 757], 4: ["work4", 640, 969], 5: ["flex", 840, 1120],
    6: ["work6", 1024, 1536], 7: ["work7", 640, 1023], 8: ["work8", 640, 648], 9: ["work9", 640, 960],
    10: ["../OurWork/ProofOfWork10", 643, 787], 11: ["../OurWork/ProofOfWork11", 736, 783]
  };
  const photo = (n) => {
    const [small, w, h] = SMALL[n] || [`../OurWork/ProofOfWork${n}`, 640, 853];
    return { img: `ProofOfWork${n}`, small, w, h, text: CAPTIONS[n] || "Printed by Nagarjuna Digitals" };
  };
  const photos = Array.from({ length: PHOTO_COUNT }, (_, i) => photo(i + 1)).concat([
    { img: "../Services/SunBoards/SunBoardsServiceImg1", small: "work10", w: 640, h: 969, text: "Life-size sun board cut-out" },
    { img: "../Services/ShopBoards/ShopBoardsServiceImg2", small: "work14", w: 640, h: 640, text: "Backlit menu boards for a café" },
    { img: "../Services/FlexPrinting/FlexPrintingServiceImg4", small: "work12", w: 572, h: 810, text: "Photo frame standee for a marathon" },
    { img: "../Services/FlexPrinting/FlexPrintingServiceImg6", small: "work11", w: 640, h: 960, text: "Haldi ceremony welcome board" },
    { img: "../Services/VinylPrinting/VinylPrintingServiceImg2", small: "work13", w: 600, h: 580, text: "Vinyl graphics across a wall" }
  ]);

  // Shuffled like a pack of cards: nobody sees a photo again until all have been shown
  const shuffle = (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  let deck = shuffle(photos);
  let all = [];   // every photo in viewing order: the ones on screen first
  function deal() {
    const next = deck.splice(0, PER_PAGE);
    if (next.length < Math.min(PER_PAGE, photos.length)) {
      deck = shuffle(photos.filter((p) => !next.includes(p)));
      next.push(...deck.splice(0, PER_PAGE - next.length));
    }
    all = [...next, ...shuffle(photos.filter((p) => !next.includes(p)))];
    wall.innerHTML = next.map((p, i) => `
      <button type="button" class="shot" data-n="${i}">
        <span class="shot__frame"><img src="Src/Home/${p.small}.webp" alt="" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"></span>
        <span class="shot__text">${escapeHTML(p.text)}</span>
      </button>`).join("");
    rollOut();
  }

  // photos roll out like a fresh print, once, as they come into view
  function rollOut() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((en) => en.forEach((v) => { if (v.isIntersecting) { v.target.classList.add("is-out"); io.unobserve(v.target); } }), { rootMargin: "0px 0px -8% 0px" });
    wall.querySelectorAll(".shot__frame").forEach((f) => { f.classList.add("prints"); io.observe(f.parentElement); });
  }
  deal();

  const more = document.getElementById("workMore");
  let browsed = false;
  more.hidden = photos.length <= PER_PAGE;
  more.addEventListener("click", () => {
    browsed = true;
    deal();
    document.getElementById("our-work").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    wall.querySelector(".shot").focus({ preventScroll: true });
  });

  // Looks for photos added after PHOTO_COUNT, four numbers at a time, until four in a row are missing
  async function findNew() {
    const found = [];
    for (let n = PHOTO_COUNT + 1; n < 400; n += 4) {
      const hits = await Promise.all([n, n + 1, n + 2, n + 3].map((k) =>
        fetch(`Src/OurWork/ProofOfWork${k}.webp`, { method: "HEAD" })
          .then((r) => r.ok && (r.headers.get("content-type") || "").startsWith("image") && k).catch(() => false)));
      if (!hits.some(Boolean)) break;
      found.push(...hits.filter(Boolean).map(photo));
    }
    if (!found.length) return;
    photos.push(...found);
    deck = shuffle([...deck, ...found]);
    all.push(...shuffle(found));
    more.hidden = photos.length <= PER_PAGE;
    // (not while a link is jumping down the page: other photos have other heights, so it would land wrong)
    // nobody has reached the wall yet: deal again so the new photos can be in the first nine
    if (!browsed && !viewer.open && !document.documentElement.classList.contains("is-whole") && wall.getBoundingClientRect().top > window.innerHeight) { deck = shuffle(photos); deal(); }
  }
  // only once the visitor comes towards the wall, so the first screen loads without this
  if (location.protocol.startsWith("http") && "IntersectionObserver" in window) {
    new IntersectionObserver((en, io) => { if (en.some((e) => e.isIntersecting)) { io.disconnect(); findNew(); } }, { rootMargin: "1800px 0px" }).observe(document.getElementById("our-work"));
  }

  // a tap opens the photos in full, starting with the one tapped
  wall.addEventListener("click", (e) => {
    const b = e.target.closest("[data-n]");
    if (b) ND_PHOTOS.open({ title: "Our Work", at: Number(b.dataset.n), photos: all.map((p) => ({ src: `Src/OurWork/${p.img}.webp`, alt: p.text, text: p.text })) });
  });
})();

// =========================================================
// CONTACT: writes the WhatsApp message while the customer chooses
// =========================================================
(function () {
  const form = document.getElementById("orderForm");
  if (!form) return;
  const NEEDS = ["Flex banner", "Shop board", "Visiting cards", "Posters or stickers", "Standee", "Something else"];
  const notes = document.getElementById("orderNotes");
  const send = document.getElementById("orderSend");
  document.getElementById("orderPicks").innerHTML = NEEDS
    .map((n, i) => `<label><input type="radio" name="need" value="${n}"${i ? "" : " checked"}><span>${n}</span></label>`)
    .join("");

  function write() {
    const need = form.elements.need.value;
    const extra = notes.value.trim();
    const what = need === "Something else" ? "I need something printed" : `I need: ${need}`;
    const msg = `Hi Nagarjuna Digitals, ${what}.${extra ? ` ${extra}` : ""} Please share the price.`;
    document.getElementById("orderText").textContent = msg;
    send.href = `https://wa.me/919063933933?text=${encodeURIComponent(msg)}`;
  }
  form.addEventListener("input", write);
  form.addEventListener("submit", (e) => e.preventDefault());
  write();

  // load the map only when the section is close
  const map = document.querySelector("#visitMap iframe");
  const load = () => { map.src = map.dataset.src; };
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((en, io) => { if (en[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: "400px" }).observe(form);
  } else load();
})();

// =========================================================
// HEADER + MENU + STICKY PILL
// =========================================================
(function () {
  const header = document.querySelector(".site-header");
  const nav = document.getElementById("siteNav");
  const toggle = document.getElementById("navToggle");
  const pill = document.getElementById("stickyPill");
  if (!header || !nav || !toggle) return;

  // phone menu: full screen under the header, the page behind it is switched off
  const behind = [document.getElementById("main"), document.querySelector(".site-footer"), pill];
  const isOpen = () => nav.classList.contains("is-open");
  function setMenu(open) {
    if (open === isOpen()) return;
    if (open) nav.style.setProperty("--top", header.getBoundingClientRect().bottom + "px");
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.documentElement.style.overflow = open ? "hidden" : "";
    behind.forEach((el) => { if (el) el.inert = open; });
  }
  toggle.addEventListener("click", () => setMenu(!isOpen()));
  nav.addEventListener("click", (e) => { if (e.target.closest("a, button")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) { setMenu(false); toggle.focus(); } });
  window.matchMedia("(min-width: 1000px)").addEventListener("change", () => setMenu(false));

  // Home / logo / "Back to top": glide smoothly to the top
  document.querySelectorAll("[data-scroll-top]").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      setMenu(false);
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    })
  );

  // on scroll: header line and current menu link
  const links = [...nav.querySelectorAll('.site-nav__links a[href^="#"]')];
  const sections = links.map((a) => ({ a, el: document.querySelector(a.getAttribute("href")) })).filter((x) => x.el);
  let ticking = false;
  function update() {
    ticking = false;
    const line = window.innerHeight * 0.35;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    let current = sections[0];
    if (window.scrollY > 40) sections.forEach((x) => { if (x.el.getBoundingClientRect().top <= line) current = x; });
    links.forEach((a) => {
      a.classList.toggle("is-active", a === current.a);
      a === current.a ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
    });
  }
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  queue();

  // A link that jumps down the page: lay everything out first, so it lands in the right place
  const whole = () => document.documentElement.classList.add("is-whole");
  if (location.hash.length > 1) whole();
  document.addEventListener("click", (e) => { if (e.target.closest('a[href^="#"]:not([data-scroll-top]), #heroChips button')) whole(); }, true);

  // footer year
  // the web font is requested without blocking the first paint, then switched on here
  document.querySelector("link[data-font]").media = "all";

  document.getElementById("footerYear").textContent = new Date().getFullYear();
})();
