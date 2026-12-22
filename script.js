// =========================================================
// SKELETON LOADING: shimmer on a holder until its image has loaded
// =========================================================
function skeletonImage(img, holder = img.parentElement) {
  if (!img || !holder) return;
  if (img.complete && img.naturalWidth > 0) return;
  holder.classList.add("is-loading");
  const done = () => holder.classList.remove("is-loading");
  img.addEventListener("load", done, { once: true });
  img.addEventListener("error", done, { once: true });
}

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

// ---------- Icons ----------
const STAR_PATH = "M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.53L12 17.49l-5.87 3.08 1.12-6.53L2.5 9.41l6.56-.95L12 2.5z";

const googleIcon = `
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
  </svg>`;

const verifiedIcon = `
  <svg
    class="verified-badge"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="20"
    height="20"
    role="img"
    aria-label="Verified"
  >
    <path
      fill="#1D9BF0"
      d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34z"
    />
    <path
      fill="#FFFFFF"
      d="M10.66 16.59l-3.54-3.54 1.41-1.41 2.13 2.12 4.95-4.95 1.41 1.42-6.36 6.36z"
    />
  </svg>
`;

const avatarColors = [
  "#c62828", "#3f33a6", "#7a2e12", "#1a73e8", "#0f6b35",
  "#7b2fd6", "#d0531c", "#00796b", "#ad1457", "#455a64"
];

// ---------- Helpers ----------
const escapeHTML = (str) =>
  str.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function starsHTML(rating) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    html += `<svg class="star${i > rating ? " star--off" : ""}" viewBox="0 0 24 24" aria-hidden="true"><path d="${STAR_PATH}"/></svg>`;
  }
  return html;
}

function cardHTML(review, index, hidden = false) {
  const initial = review.name.trim().charAt(0).toUpperCase();
  const color = avatarColors[index % avatarColors.length];
  return `
    <article class="review"${hidden ? ' aria-hidden="true"' : ""}>
      <div class="review__avatar" style="background:${color}">
        ${initial}
        <span class="review__google">${googleIcon}</span>
      </div>
      <div class="review__body">
        <h3 class="review__name">${escapeHTML(review.name)} ${verifiedIcon}</h3>
        <div class="review__stars" role="img" aria-label="${review.rating} out of 5 stars">${starsHTML(review.rating)}</div>
        <p class="review__text">${escapeHTML(review.text)}</p>
      </div>
    </article>`;
}

// Render a row, then append a duplicate copy so the CSS loop is seamless
function renderRow(trackId, items, offset) {
  const track = document.getElementById(trackId);
  const original = items.map((r, i) => cardHTML(r, i + offset)).join("");
  const copy = items.map((r, i) => cardHTML(r, i + offset, true)).join("");
  track.innerHTML = original + copy;

  // Keep a constant, comfortable speed regardless of how many cards there are
  const pxPerSecond = window.matchMedia("(max-width: 640px)").matches ? 35 : 45;
  const duration = track.scrollWidth / 2 / pxPerSecond;
  track.style.setProperty("--speed", `${duration}s`);
}

// ---------- Init ----------
function init() {
  const half = Math.ceil(reviews.length / 2);
  renderRow("row1", reviews.slice(0, half), 0);
  renderRow("row2", reviews.slice(half), 3);

  // Rating summary: the score and review count are written in index.html
  // (your real Google numbers), so only the stars are drawn here.
  const score = parseFloat(document.getElementById("avgScore")?.textContent) || 5;
  const stars = document.getElementById("avgStars");
  if (stars) stars.innerHTML = starsHTML(Math.round(score));
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();

// Rebuild only when crossing the mobile breakpoint (not on every resize)
window.matchMedia("(max-width: 640px)").addEventListener("change", init);






//  Sticky Pill


// =========================================================
// STICKY PILL  (Get Directions + Call panels)
// =========================================================
(function () {
  const overlay = document.getElementById("spOverlay");
  const triggers = document.querySelectorAll("[data-open]");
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
    triggers.forEach((b) => b.setAttribute("aria-expanded", String(b.dataset.open === id)));
    activePanel = panel;

    setTimeout(() => panel.querySelector(".sp-close").focus(), 50);
  }

  function closePanel(restoreFocus = true) {
    if (!activePanel) return;
    activePanel.classList.remove("is-open");
    activePanel.setAttribute("aria-hidden", "true");
    overlay.classList.remove("is-open");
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

  // Close: X button, overlay click, Escape key
  document.querySelectorAll(".sp-close").forEach((b) => b.addEventListener("click", () => closePanel()));
  overlay.addEventListener("click", () => closePanel());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePanel();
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
    sizes: [
      { w: 2, h: 3, prices: { normal: 99, star: 199 } },
      { w: 4, h: 3, prices: { normal: 180, star: 360 } },
      { w: 6, h: 4, prices: { normal: 360, star: 720 } }
    ],
    qualityLabel: "Flex Quality",
    qualities: [
      { id: "normal", label: "Normal Flex" },
      { id: "star", label: "Star Flex", tag: "Premium" }
    ],
    custom: true,                                   // show the "Custom Size" option
    customRate: { normal: 15, star: 30, vinyl: 30 }, // price per sq. unit
    rollWidths: [2, 3, 4, 6, 8, 10],                // available roll widths
    // Design add-on: 1st design ₹99, each extra design +₹50, never more than ₹500 in total
    design: { mrp: 249, first: 99, extra: 50, max: 500 }
  };

  // Popup images: each service has its own folder in Src/Services, 4 images each
  //   e.g. Src/Services/FlexPrinting/FlexPrintingServiceImg1.webp ... 4.webp
  // Missing files are skipped automatically.
  const IMAGE_FOLDER = "Src/Services";
  const IMAGE_COUNT = 4;
  const imagesFor = (file) =>
    Array.from({ length: IMAGE_COUNT }, (_, i) => `${IMAGE_FOLDER}/${file}/${file}ServiceImg${i + 1}.webp`);

  // ---------- Services ----------
  // Card look:
  //   image:  a photo from Src for the card (otherwise a built-in drawing is used)
  //   layout: "CenterDesign" → big image on top, pill bottom-left, title next to the pill
  //           "RightDesign"  → image on the right, title above the pill on the left
  //           (leave it out for the standard small card: icon left, text right)
  //   tone:   card colour: blue, peach, lav, orange, pink, mint, yellow
  // type: "order"   → sizes, quality, quantity, design and price
  //       "enquiry" → no price list; "contact us for the best price" + WhatsApp enquiry
  //       "help"    → lighting / fixing questions + WhatsApp help request (call back in 30 min)
  const services = [
    {
      id: "flex", file: "FlexPrinting", name: "Flex Printing", featured: true, tone: "blue",
      image: "Src/Services/FlexPrinting/flex_serviceImage.png",
      type: "order", pill: "Starts at just ₹99",
      desc: "High-resolution flex printing for shop fronts, events and promotions. Vibrant colours that stay bright outdoors.",
      qualities: [
        { id: "normal", label: "Normal Flex" },
        { id: "star", label: "Star Flex", tag: "Premium" },
        { id: "vinyl", label: "Vinyl" }
      ],
      sizes: [
        { w: 2, h: 3, prices: { normal: 99, star: 199, vinyl: 199 } },
        { w: 4, h: 3, prices: { normal: 180, star: 360, vinyl: 360 } },
        { w: 6, h: 4, prices: { normal: 360, star: 720, vinyl: 720 } }
      ]
    },
    {
      id: "billboard", file: "BillBoards", name: "Bill Boards", tone: "peach",
      layout: "RightDesign", image: "Src/Services/BillBoards/BillBoards_Card.png",
      type: "help", pill: "Get free help", requestName: "Bill Board",
      desc: "Large-format hoardings and bill boards that get your brand noticed from a distance. Tell us what you need and our team will guide you."
    },
    {
      id: "banner", file: "Banners", name: "Banners", tone: "yellow",
      layout: "CenterDesign", image: "Src/Services/Banners/OutdoorBanner_Service.webp",
      type: "order", pill: "Starts at just ₹99",
      desc: "Weather-resistant outdoor banners with eyelets, ready to hang for sales, openings and events."
    },
    {
      id: "cards", file: "VisitingCards", name: "Visiting Cards", tone: "pink",
      layout: "RightDesign", image: "Src/Services/VisitingCards/VisitingCards_Card.png",
      type: "enquiry", pill: "Check Prices",
      desc: "Sharp, professional visiting cards that leave a lasting first impression.",
      offer: { price: "₹300", text: "per 100 visiting cards" }
    },
    {
      id: "sunboard", file: "SunBoards", name: "Sun Boards", tone: "lav",
      layout: "RightDesign", image: "Src/Services/SunBoards/SunBoards_Card.png",
      type: "enquiry", pill: "Get best price",
      desc: "Rigid, lightweight sun boards for indoor signage, displays and name boards."
    },
    {
      id: "standee", file: "Standees", name: "Standies", sub: "(Roll Up)", tone: "mint",
      layout: "RightDesign", image: "Src/Services/Standees/Standees_Card.png",
      type: "enquiry", pill: "Check Prices",
      desc: "Portable roll-up standees for exhibitions, counters and shop entrances. Sets up in seconds.",
      offer: { price: "₹399", text: "Roll-up standee 6×3 ft · includes flex + stand · 1 day rent" }
    },
    {
      id: "poster", file: "Posters", name: "Posters", tone: "yellow",
      layout: "RightDesign", image: "Src/Services/Posters/Posters_Card.png",
      type: "order", pill: "Starts at just ₹50",
      desc: "Bright, crisp posters for promotions, offers, events and décor.",
      custom: false,
      qualityLabel: "Quality",
      qualities: [
        { id: "normal", label: "Normal" },
        { id: "sticker", label: "Sticker" },
        { id: "board", label: "Board" }
      ],
      sizes: [
        { label: "A4", prices: { normal: 50, sticker: 100, board: 150 } },  // Board: placeholder
        { label: "A3", prices: { normal: 100, sticker: 200, board: 300 } } // A3: placeholders
      ]
    },
    {
      id: "vinyl", file: "VinylPrinting", name: "Vinyl Printing", tone: "peach",
      layout: "RightDesign", image: "Src/Services/VinylPrinting/VinylPrinting_Card.png",
      type: "order", pill: "Starts at just ₹180",
      desc: "Vinyl prints and stickers for glass, walls, vehicles and products — custom cut to any shape.",
      qualityLabel: "Material",
      qualities: [{ id: "vinyl", label: "Vinyl Sticker", tag: "₹30 / sq.ft" }],
      // no prices here → price = width × height × ₹30  (2×3 = ₹180)
      sizes: [{ w: 2, h: 3 }, { w: 4, h: 3 }, { w: 6, h: 4 }]
    },
    {
      id: "shopboard", file: "ShopBoards", name: "Shop Boards", tone: "lav",
      layout: "RightDesign", image: "Src/Services/ShopBoards/ShopBoards_Card.png",
      type: "help", pill: "Get free help", requestName: "Shop Board",
      desc: "Eye-catching shop name boards — designed, printed and installed by our team. Tell us what you need and we'll guide you."
    }
  ];
  services.forEach((s) => (s.images = imagesFor(s.file)));

  // ---------- Card illustrations ----------
  const ART = {
    // flex: `<svg viewBox="0 0 220 150" fill="none">
    //   <defs><clipPath id="ndSheet"><path d="M34 58h132l42 86H70z"/></clipPath></defs>
    //   <rect x="14" y="14" width="168" height="48" rx="14" fill="#111827"/>
    //   <rect x="26" y="24" width="120" height="10" rx="5" fill="#374151"/>
    //   <circle cx="162" cy="30" r="6" fill="#22c55e"/>
    //   <rect x="22" y="52" width="152" height="10" rx="5" fill="#4b5563"/>
    //   <path d="M34 58h132l42 86H70z" fill="#fff"/>
    //   <g clip-path="url(#ndSheet)">
    //     <path d="M40 58h26l60 90H96z" fill="#7c3aed"/>
    //     <path d="M66 58h24l62 90h-26z" fill="#ec4899"/>
    //     <path d="M90 58h24l64 90h-26z" fill="#f97316"/>
    //     <path d="M114 58h22l62 90h-24z" fill="#facc15"/>
    //     <path d="M136 58h30l40 90h-8z" fill="#a855f7"/>
    //   </g>
    //   <path d="M34 58h132l42 86H70z" stroke="#e5e7eb" stroke-width="1.5"/>
    // </svg>`,
    billboard: `<svg viewBox="0 0 80 80" fill="none">
      <rect x="37" y="46" width="6" height="26" fill="#374151"/>
      <rect x="26" y="70" width="28" height="5" rx="2.5" fill="#374151"/>
      <rect x="6" y="12" width="68" height="38" rx="4" fill="#1f2937"/>
      <rect x="10" y="16" width="60" height="30" rx="2" fill="#fb923c"/>
      <path d="M10 46 70 16v30z" fill="#f97316"/>
      <rect x="16" y="22" width="26" height="4" rx="2" fill="#fff" opacity=".85"/>
      <rect x="16" y="29" width="18" height="3" rx="1.5" fill="#fff" opacity=".6"/>
    </svg>`,
    cards: `<svg viewBox="0 0 80 80" fill="none">
      <rect x="10" y="34" width="52" height="32" rx="4" fill="#d1d5db" transform="rotate(-14 36 50)"/>
      <rect x="14" y="28" width="52" height="32" rx="4" fill="#9d174d" transform="rotate(-7 40 44)"/>
      <g transform="rotate(-2 44 40)">
        <rect x="18" y="22" width="52" height="32" rx="4" fill="#fff" stroke="#e5e7eb"/>
        <rect x="18" y="22" width="14" height="32" rx="4" fill="#be185d"/>
        <rect x="38" y="30" width="24" height="4" rx="2" fill="#111827"/>
        <rect x="38" y="38" width="18" height="3" rx="1.5" fill="#9ca3af"/>
        <rect x="38" y="44" width="22" height="3" rx="1.5" fill="#9ca3af"/>
      </g>
    </svg>`,
    sunboard: `<svg viewBox="0 0 80 80" fill="none">
      <rect x="6" y="18" width="68" height="46" rx="5" fill="#7c2d12"/>
      <rect x="9" y="21" width="62" height="40" rx="3" fill="#ea580c"/>
      <text x="40" y="38" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="13" font-weight="800" fill="#fde68a">SUN</text>
      <text x="40" y="53" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="11" font-weight="800" fill="#fde68a">BOARD</text>
    </svg>`,
    standee: `<svg viewBox="0 0 80 80" fill="none">
      <rect x="22" y="6" width="36" height="4" rx="2" fill="#1e3a8a"/>
      <rect x="25" y="10" width="30" height="54" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.6"/>
      <path d="M28 58 52 18" stroke="#fff" stroke-width="4" opacity=".9"/>
      <rect x="30" y="16" width="16" height="3" rx="1.5" fill="#1e3a8a" opacity=".5"/>
      <rect x="18" y="64" width="44" height="7" rx="3.5" fill="#1e3a8a"/>
      <path d="M24 71v4M56 71v4" stroke="#1e3a8a" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    poster: `<svg viewBox="0 0 80 80" fill="none">
      <rect x="17" y="6" width="46" height="64" rx="3" fill="#fff" stroke="#e5e7eb" stroke-width="1.5"/>
      <rect x="21" y="10" width="38" height="56" fill="#f97316"/>
      <path d="M21 66 34 42l8 11 8-14 9 27z" fill="#6d28d9"/>
      <circle cx="49" cy="22" r="5" fill="#fde68a"/>
      <circle cx="40" cy="4" r="2.5" fill="#9ca3af"/>
    </svg>`,
    vinyl: `<svg viewBox="0 0 80 80" fill="none">
      <circle cx="40" cy="40" r="32" fill="#fff" stroke="#fecdd3" stroke-width="2"/>
      <path d="M58 64a32 32 0 0 0 14-24H58z" fill="#fecdd3"/>
      <path d="M58 40h14L58 64z" fill="#f1f5f9" stroke="#e2e8f0"/>
      <text x="38" y="32" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">YOUR</text>
      <text x="38" y="43" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">DESIGN</text>
      <text x="38" y="54" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">HERE</text>
    </svg>`,
    shopboard: `<svg viewBox="0 0 80 80" fill="none">
      <rect x="6" y="10" width="68" height="20" rx="3" fill="#0f766e"/>
      <text x="40" y="24" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="10" font-weight="800" fill="#fff" letter-spacing="1">YOUR SHOP</text>
      <path d="M8 30h64l-4 8H12z" fill="#f59e0b"/>
      <path d="M16 30h8l-2 8h-8zM32 30h8l-1 8h-8zM48 30h8l1 8h-8zM64 30h6l-2 8h-6z" fill="#fff" opacity=".7"/>
      <rect x="12" y="38" width="56" height="34" fill="#e5e7eb"/>
      <rect x="17" y="44" width="18" height="28" fill="#93c5fd"/>
      <rect x="41" y="44" width="22" height="16" fill="#93c5fd"/>
    </svg>`
  };

  const ARROW = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  // "Starts at just ₹99" → small lead text + big price
  const pillText = (t) => {
    const m = t.match(/^(.*?)\s*(₹[\d,]+)(.*)$/);
    return m
      ? `<span class="svc-card__pill-lead">${m[1]}</span><b>${m[2]}</b>${m[3]}`
      : `<span class="svc-card__pill-lead">${t}</span>`;
  };
  const cardArt = (s) => (s.image ? `<img src="${s.image}" alt="${s.name.trim()} in Kakinada" width="480" height="480" loading="lazy" decoding="async">` : ART[s.id] || "");

  // ---------- Render cards ----------
  const grid = document.getElementById("servicesGrid");
  grid.innerHTML = services
    .map(
      (s) => `
      <button type="button" class="svc-card svc-card--${s.tone}${s.featured ? " svc-card--featured" : ""}${s.layout ? " " + s.layout : ""}" data-svc="${s.id}" aria-haspopup="dialog">
        <span class="svc-card__inner">
          <span class="svc-card__art" aria-hidden="true">${cardArt(s)}</span>
          <span class="svc-card__body">
            <span class="svc-card__title">${s.name.trim()}${s.sub ? `<small>${s.sub}</small>` : ""}</span>
            <span class="svc-card__pill">
              <span class="svc-card__pill-text">${pillText(s.pill)}</span>
              <span class="svc-card__pill-arrow">${ARROW}</span>
            </span>
          </span>
        </span>
      </button>`
    )
    .join("");
  grid.removeAttribute("aria-busy");
  grid.querySelectorAll(".svc-card__art img").forEach((img) => skeletonImage(img));

  // ---------- Popup elements ----------
  const $ = (id) => document.getElementById(id);
  const modal = $("svcModal");
  const el = {
    title: $("svcTitle"), crumb: $("svcCrumb"), desc: $("svcDesc"),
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
    img: $("svcImg"), count: $("svcCount"), empty: $("svcImgEmpty"), thumbs: $("svcThumbs"), prev: $("svcPrev"), next: $("svcNext")
  };

  const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
  const num = (n) => (Number.isInteger(n) ? String(n) : String(+n.toFixed(2)));

  let state = null;
  let lastFocus = null;
  let galleryToken = 0;

  // ---------- Open / close ----------
  function openService(id) {
    const svc = services.find((s) => s.id === id);
    if (!svc) return;
    const cfg = { ...DEFAULTS, ...svc };
    const fullName = svc.sub ? `${svc.name} ${svc.sub}` : svc.name;

    state = {
      svc, cfg, fullName,
      size: 0, quality: cfg.qualities[0].id, qty: 1,
      design: false, designs: 1,
      help: { lighting: "With lighting", fixing: "Yes, need fixing" },
      images: [], img: 0
    };

    el.title.textContent = fullName;
    el.crumb.textContent = fullName;
    el.desc.textContent = svc.desc || "";
    el.name.value = "";
    el.notes.value = "";

    el.modeOrder.hidden = cfg.type !== "order";
    el.modeEnquiry.hidden = cfg.type !== "enquiry";
    el.modeHelp.hidden = cfg.type !== "help";
    el.form.hidden = cfg.type === "order";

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

    lastFocus = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".svc-modal__dialog").scrollTop = 0;
    modal.querySelector(".svc-info").scrollTop = 0;
    setTimeout(() => modal.querySelector(".svc-close").focus(), 60);
  }

  function setupOrder(cfg) {
    document.querySelectorAll(".svc-unit").forEach((u) => (u.textContent = cfg.unit));

    el.sizes.innerHTML =
      cfg.sizes
        .map((s, i) => `<button type="button" class="svc-chip" data-size="${i}">${s.label || `${s.w}×${s.h} ${cfg.unitLabel}`}</button>`)
        .join("") +
      (cfg.custom
        ? `<button type="button" class="svc-chip svc-chip--custom" data-size="custom">
             <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
             Custom Size</button>`
        : "");

    el.qualityLabel.textContent = cfg.qualityLabel;
    el.qualities.innerHTML = cfg.qualities
      .map((q) => `<button type="button" class="svc-chip" data-quality="${q.id}">${q.label}${q.tag ? ` <em>${q.tag}</em>` : ""}</button>`)
      .join("");

    const d = cfg.design;
    el.dMrp.textContent = inr(d.mrp);
    el.dPrice.textContent = inr(d.first);
    el.dOff.textContent = Math.round((1 - d.first / d.mrp) * 100) + "% OFF";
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

  // Custom size: charged on the cheapest roll width that fits (either orientation)
  function customPrice(cfg, L, H, rate) {
    const u = cfg.unit;
    if (!(L > 0 && H > 0)) {
      return { price: null, sizeText: "Custom size", note: "Enter length and height to calculate your price." };
    }
    const cuts = [];
    cfg.rollWidths.forEach((roll) => {
      if (roll >= L) cuts.push({ roll, cut: H, area: roll * H });
      if (roll >= H) cuts.push({ roll, cut: L, area: roll * L });
    });
    if (!cuts.length) {
      return {
        price: null,
        sizeText: `${num(L)}×${num(H)} ${u}`,
        note: "This size is wider than our rolls. Please contact us for a quotation."
      };
    }
    cuts.sort((a, b) => a.area - b.area);
    const best = cuts[0];
    return {
      price: best.area * rate,
      sizeText: `${num(L)}×${num(H)} ${u}`,
      note: `Your size ${num(L)}×${num(H)} ${u} · charged on ${num(best.roll)}×${num(best.cut)} ${u} roll · ${num(best.area)} sq.${u} × ₹${rate}`
    };
  }

  // 1st design ₹99, every extra design +₹50, capped at ₹500
  function designCost(d, n) {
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
    let price, sizeText, note;

    if (state.size === "custom") {
      ({ price, sizeText, note } = customPrice(cfg, parseFloat(el.len.value), parseFloat(el.hei.value), cfg.customRate[state.quality]));
    } else {
      const s = cfg.sizes[state.size];
      price = sizePrice(cfg, s, state.quality);
      sizeText = s.label || `${s.w}×${s.h} ${cfg.unit}`;
      note = `Price for 1 piece · ${quality.label}`;
    }

    el.custom.hidden = state.size !== "custom";
    el.price.textContent = price == null ? "—" : inr(price);
    el.note.textContent = note;
    el.qty.textContent = state.qty;

    // design add-on
    const d = cfg.design;
    const dCost = state.design ? designCost(d, state.designs) : 0;
    el.dCount.hidden = !state.design;
    el.dQty.textContent = state.designs;
    el.dToggle.forEach((b) => {
      const on = (b.dataset.design === "yes") === state.design;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-checked", on);
    });
    if (state.designs === 1) {
      el.dBreak.textContent = `1 design · ${inr(d.first)}  (each extra +${inr(d.extra)}, max ${inr(d.max)})`;
    } else if (d.first + d.extra * (state.designs - 1) >= d.max) {
      el.dBreak.textContent = `${state.designs} designs · ${inr(d.max)} max — no extra charge for more`;
    } else {
      el.dBreak.textContent = `${inr(d.first)} + ${state.designs - 1} × ${inr(d.extra)} = ${inr(dCost)}`;
    }

    // totals
    const print = price == null ? null : price * state.qty;
    const total = print == null ? null : print + dCost;
    const designText = state.design ? ` + ${state.designs} design${state.designs > 1 ? "s" : ""}` : "";
    el.summary.textContent = `${sizeText} · ${quality.label} · ${state.qty} pc${designText}`;
    el.total.textContent = total == null ? "—" : inr(total);
    el.total.classList.remove("is-text");
    el.totalNote.textContent = state.design ? `Includes ${inr(dCost)} design` : "Printing only · design optional";

    markActive(el.sizes, "size", String(state.size));
    markActive(el.qualities, "quality", state.quality);

    if (total == null) {
      setCta(null, "Order on WhatsApp");
    } else {
      const sizeShort = sizeText.replace(/\s*(in|ft|inches|feet)$/i, "");   // "2×3 in" → "2×3"
      const printLine = state.qty > 1
        ? `${sizeShort} Print Price: ${inr(price)} × ${state.qty} = ${inr(print)}`
        : `${sizeShort} Print Price: ${inr(price)}`;
      const designLines = state.design
        ? `Design: Yes, needed (${state.designs} design${state.designs > 1 ? "s" : ""})\n` +
          `Design Price Included: Yes (${inr(dCost)})`
        : `Design: Not needed (I have my own design)\n` +
          `Design Price Included: No`;
      const msg = [
        `Hello Nagarjuna Digitals, I would like to order:`,
        ``,
        `Service: ${state.fullName}`,
        `Size: ${sizeText}`,
        `${cfg.qualityLabel}: ${quality.label}`,
        `Quantity: ${state.qty}`,
        printLine,
        ``,
        designLines,
        ``,
        `*Estimated Total: ${inr(total)}*`
      ].join("\n");
      setCta(msg, "Order on WhatsApp");
    }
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
    el.total.classList.toggle("is-text", !cfg.offer);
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
    el.total.classList.add("is-text");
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
    el.img.hidden = true;
    el.img.removeAttribute("src");
    el.empty.hidden = false;
    el.prev.hidden = el.next.hidden = el.thumbs.hidden = el.count.hidden = true;

    // skeleton shimmer until the first image arrives (or none exist)
    const main = el.img.parentElement;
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
        if (el.img.hidden || !state.browsed) showImage(0);
        else showImage(state.images.indexOf(current), true);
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

  function showImage(i, silent) {
    const imgs = state.images;
    if (!imgs.length) return;
    state.img = (i + imgs.length) % imgs.length;
    el.empty.hidden = true;
    el.img.hidden = false;
    el.img.alt = `${state.fullName} in Kakinada by Nagarjuna Digitals, image ${state.img + 1}`;
    el.count.textContent = `${state.img + 1} / ${imgs.length}`;
    if (!silent) {
      el.img.src = imgs[state.img];
      el.img.style.animation = "none";
      void el.img.offsetWidth;
      el.img.style.animation = "";
    }
    el.thumbs.querySelectorAll(".svc-thumb").forEach((t, n) => t.classList.toggle("is-active", n === state.img));
  }

  // ---------- Events ----------
  grid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-svc]");
    if (card) openService(card.dataset.svc);
  });
  // Buttons anywhere on the page: data-svc-open="flex" opens that service's popup
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-svc-open]");
    if (!btn) return;
    e.preventDefault();
    openService(btn.dataset.svcOpen);
  });

  el.sizes.addEventListener("click", (e) => {
    const b = e.target.closest("[data-size]");
    if (!b) return;
    state.size = b.dataset.size === "custom" ? "custom" : Number(b.dataset.size);
    update();
    // focus the length box on desktop only (avoids popping the keyboard on phones)
    if (state.size === "custom" && window.matchMedia("(pointer: fine)").matches) el.len.focus();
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

  const browse = (i) => { state.browsed = true; showImage(i); };
  el.prev.addEventListener("click", () => browse(state.img - 1));
  el.next.addEventListener("click", () => browse(state.img + 1));
  el.thumbs.addEventListener("click", (e) => {
    const t = e.target.closest("[data-img]");
    if (t) browse(Number(t.dataset.img));
  });

  modal.querySelectorAll("[data-svc-close]").forEach((b) => b.addEventListener("click", closeService));
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") closeService();
    const typing = e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA";
    if (e.key === "ArrowRight" && !typing) browse(state.img + 1);
    if (e.key === "ArrowLeft" && !typing) browse(state.img - 1);
  });
})();

// =========================================================
// OUR WORK  (photo strip: auto-scrolls right → left, drag / swipe / arrows)
// =========================================================
(function () {
  const viewport = document.getElementById("workViewport");
  const track = document.getElementById("workTrack");
  if (!viewport || !track) return;

  // Photos in Src/OurWork. List ONLY the files that exist (missing files cause errors
  // and slow the page). Add a line for each new photo, e.g. ProofOfWork2.webp.
  // Add a caption by filling in `title` (leave it "" for no caption).
  const PHOTOS = [
    { src: "Src/OurWork/ProofOfWork1.webp", title: "" },
    { src: "Src/OurWork/ProofOfWork2.webp", title: "" },
     { src: "Src/OurWork/ProofOfWork3.webp", title: "" },
      { src: "Src/OurWork/ProofOfWork4.webp", title: "" },
         { src: "Src/OurWork/ProofOfWork5.webp", title: "" },
      { src: "Src/OurWork/ProofOfWork6.webp", title: "" },
         { src: "Src/OurWork/ProofOfWork7.webp", title: "" },
      { src: "Src/OurWork/ProofOfWork8.webp", title: "" },
    { src: "Src/OurWork/ProofOfWork9.webp", title: "" }
  ];
  // repeat the photos so one set is always wider than the screen
  const WORK = [];
  while (WORK.length < 9) WORK.push(...PHOTOS);

  const SPEED = 40;          // auto-scroll speed in pixels per second
  const RESUME_AFTER = 2500; // ms to wait after the customer drags / swipes

  // colourful placeholders (shown until the photo exists)
  const PLACEHOLDERS = [
    "linear-gradient(135deg,#1a73e8,#6366f1)",
    "linear-gradient(135deg,#ec4899,#f97316)",
    "linear-gradient(135deg,#06b6d4,#3b82f6)",
    "linear-gradient(135deg,#f59e0b,#ef4444)",
    "linear-gradient(135deg,#8b5cf6,#ec4899)",
    "linear-gradient(135deg,#10b981,#06b6d4)"
  ];
  const DOTS = ["#06b6d4", "#ec4899", "#facc15", "#1a73e8"];
  const PHOTO_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 16H5V5h14zm-5.1-6.6-2.9 3.7-2-2.4L6 17h12z"/></svg>`;

  const file = (src) => src.split("/").pop();
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Render the set twice so the strip can loop forever
  const itemHTML = (w, i, clone) => `
    <figure class="work__item" style="--ph:${PLACEHOLDERS[i % PLACEHOLDERS.length]};--dot:${DOTS[i % DOTS.length]}"${clone ? ' aria-hidden="true"' : ""} data-file="${file(w.src)}">
      <img src="${w.src}" alt="${w.title ? esc(w.title) : `Nagarjuna Digitals printing work in Kakinada, sample ${(i % PHOTOS.length) + 1}`}" width="300" height="380" loading="lazy" decoding="async" draggable="false">
      ${w.title ? `<figcaption><i></i>${esc(w.title)}</figcaption>` : ""}
    </figure>`;
  track.innerHTML =
    WORK.map((w, i) => itemHTML(w, i, false)).join("") +
    WORK.map((w, i) => itemHTML(w, i, true)).join("");

  // Missing photo → nice placeholder with the file name to upload
  track.querySelectorAll(".work__item img").forEach((img) => {
    skeletonImage(img);
    img.addEventListener("error", () => {
      const fig = img.parentElement;
      fig.classList.add("work__item--empty");
      img.remove();
      fig.insertAdjacentHTML("afterbegin", `${PHOTO_ICON}<span>Photo coming soon<small>${fig.dataset.file}</small></span>`);
    }, { once: true });
  });

  // ---------- motion ----------
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const playBtn = document.getElementById("workPlay");
  let pos = 0;              // our scroll position (float)
  let lastSet = 0;          // last value we wrote to scrollLeft
  let lastT = null;
  let paused = reduceMotion; // paused with the button
  let hovering = false;
  let visible = true;
  let resumeAt = 0;
  let anim = null;          // arrow-button animation
  let drag = null;

  // measure once (and again on resize) instead of on every animation frame
  let periodW = 0, stepW = 0;
  function measure() {
    const items = track.children;
    periodW = items[WORK.length].offsetLeft - items[0].offsetLeft; // width of one set
    stepW = items[1].offsetLeft - items[0].offsetLeft;            // one card + gap
  }
  measure();
  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(viewport);
  else window.addEventListener("resize", measure);
  const period = () => periodW;
  const step = () => stepW;

  function wrap() {
    const p = period();
    if (p <= 0) return;
    while (pos >= p) pos -= p;
    while (pos < 0) pos += p;
  }

  function apply() {
    viewport.scrollLeft = pos;
    lastSet = viewport.scrollLeft;  // the browser may round the value; remember what it kept
  }

  function tick(t) {
    const dt = lastT == null ? 0 : Math.min((t - lastT) / 1000, 0.05);
    lastT = t;

    // customer scrolled with touch / trackpad → follow them, then resume later
    if (!drag && !anim && Math.abs(viewport.scrollLeft - lastSet) > 1.5) {
      pos = viewport.scrollLeft;
      resumeAt = performance.now() + RESUME_AFTER;
    }

    if (anim) {
      const k = Math.min((t - anim.start) / anim.dur, 1);
      const ease = 1 - Math.pow(1 - k, 3);
      pos = anim.from + (anim.to - anim.from) * ease;
      if (k === 1) { anim = null; wrap(); }
      apply();
    } else if (!drag && !paused && !hovering && visible && performance.now() > resumeAt) {
      pos += SPEED * dt;
      wrap();
      apply();
    } else if (!drag) {
      wrap();
      if (Math.abs(viewport.scrollLeft - pos) > 1.5) apply();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  function nudge(dir) {
    const s = step();
    if (dir < 0 && pos < s) pos += period();
    anim = { from: pos, to: pos + dir * s, start: performance.now(), dur: 500 };
    resumeAt = performance.now() + RESUME_AFTER;
  }

  document.getElementById("workPrev").addEventListener("click", () => nudge(-1));
  document.getElementById("workNext").addEventListener("click", () => nudge(1));

  function setPaused(p) {
    paused = p;
    playBtn.setAttribute("aria-pressed", String(p));
    playBtn.setAttribute("aria-label", p ? "Play scrolling" : "Pause scrolling");
  }
  setPaused(paused);
  playBtn.addEventListener("click", () => setPaused(!paused));

  // pause while the mouse is over the photos (desktop)
  viewport.addEventListener("mouseenter", () => (hovering = true));
  viewport.addEventListener("mouseleave", () => (hovering = false));

  // keyboard: ← → when the strip is focused
  viewport.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); nudge(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); nudge(-1); }
  });

  // mouse drag (touch uses the browser's own swipe scrolling)
  viewport.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    anim = null;
    drag = { x: e.clientX, start: pos, moved: false };
    viewport.setPointerCapture(e.pointerId);
  });
  viewport.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 4) { drag.moved = true; viewport.classList.add("is-dragging"); }
    pos = drag.start - dx;
    wrap();
    apply();
  });
  const endDrag = () => {
    if (!drag) return;
    drag = null;
    viewport.classList.remove("is-dragging");
    resumeAt = performance.now() + RESUME_AFTER;
  };
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);

  // only animate while the section is on screen
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(viewport);
  }
})();

// =========================================================
// HEADER + HERO + TRUST
// =========================================================
(function () {
  const header = document.querySelector(".site-header");
  const nav = document.getElementById("siteNav");
  const toggle = document.getElementById("navToggle");
  if (!header || !nav || !toggle) return;

  // shadow under the header once the page scrolls
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // mobile menu
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a, button")) setMenu(false); });
  document.addEventListener("click", (e) => { if (!header.contains(e.target)) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Home / logo / "Back to top": glide smoothly to the top
  document.querySelectorAll("[data-scroll-top]").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      setMenu(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    })
  );

  // highlight the nav link of the section on screen (Home until Services is reached)
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links
    .map((a) => ({ a, el: document.querySelector(a.getAttribute("href")) }))
    .filter((x) => x.el);
  let ticking = false;
  function markActive() {
    ticking = false;
    const line = window.scrollY + window.innerHeight * 0.35;
    let current = sections[0];
    sections.forEach((x) => { if (x.el.getBoundingClientRect().top + window.scrollY <= line) current = x; });
    if (window.scrollY < 40) current = sections[0];
    links.forEach((a) => a.classList.toggle("is-active", a === current.a));
  }
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(markActive); } }, { passive: true });
  window.addEventListener("resize", markActive);
  markActive();

  // footer year
  const year = document.getElementById("footerYear");
  if (year) year.textContent = new Date().getFullYear();

  // trust checks tick in when the card comes into view
  const trust = document.querySelector(".trust");
  if (trust) {
    if ("IntersectionObserver" in window) {
      const io2 = new IntersectionObserver((entries, obs) => {
        if (entries[0].isIntersecting) { trust.classList.add("is-visible"); obs.disconnect(); }
      }, { threshold: 0.3 });
      io2.observe(trust);
    } else {
      trust.classList.add("is-visible");
    }
  }
})();
