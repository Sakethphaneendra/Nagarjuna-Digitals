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

  // Rating summary
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  document.getElementById("avgScore").textContent = avg.toFixed(1);
  document.getElementById("avgStars").innerHTML = starsHTML(Math.round(avg));
  document.getElementById("reviewCount").textContent = reviews.length;
}

document.addEventListener("DOMContentLoaded", init);

// Recalculate speed when crossing the mobile breakpoint
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(init, 250);
});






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
  // WhatsApp number that receives orders (country code + number, no +)
  const WHATSAPP_NUMBER = "919063933933";

  // ---------- Default sizes, qualities and prices ----------
  // Every service uses these unless it sets its own (see "Shop Boards" below for an example).
  const DEFAULTS = {
    unit: "in",          // shown as "2×3 in"
    unitLabel: "Inches",   // shown on the size buttons
    sizes: [
      { w: 2, h: 3, prices: { normal: 99, star: 199 } },
      { w: 4, h: 3, prices: { normal: 180, star: 360 } },   // placeholder
      { w: 6, h: 4, prices: { normal: 360, star: 720 } }    // placeholder
    ],
    qualities: [
      { id: "normal", label: "Normal Flex" },
      { id: "star", label: "Star Flex", tag: "Premium" }
    ],
    // Custom size price = Length × Height × rate (per sq.in)
    customRate: { normal: 15, star: 30 },
    // Design charges: shown big with the old price struck out
    design: { mrp: 249, price: 99 }
  };

  // Placeholder photos — replace with your own, e.g. "images/flex-printing-1.jpg"
  const pics = (seed) => [1, 2, 3, 4].map((n) => `https://picsum.photos/seed/nd-${seed}-${n}/900/700`);

  // ---------- Services ----------
  const services = [
    {
      id: "flex", name: "Flex Printing", featured: true, tone: "blue", startsAt: 99,
      desc: "High-resolution flex printing for shop fronts, events and promotions. Vibrant colours that stay bright outdoors.",
      images: pics("flex")
    },
    {
      id: "billboard", name: "Bill Boards", tone: "peach", startsAt: 99,
      desc: "Large-format hoardings and bill boards that get your brand noticed from a distance.",
      images: pics("billboard")
    },
    {
      id: "banner", name: "Outdoor Banners", tone: "lav", startsAt: 99,
      desc: "Weather-resistant outdoor banners with eyelets, ready to hang for sales, openings and events.",
      images: pics("banner")
    },
    {
      id: "cards", name: "Visiting Cards", tone: "pink", startsAt: 99,
      desc: "Sharp, professional visiting cards that leave a lasting first impression.",
      images: pics("cards")
    },
    {
      id: "sunboard", name: "Sun Boards", tone: "orange", startsAt: 99,
      desc: "Rigid, lightweight sun boards for indoor signage, displays and name boards.",
      images: pics("sunboard")
    },
    {
      id: "standee", name: "Standies", sub: "(Roll Up)", tone: "lav", startsAt: 99,
      desc: "Portable roll-up standees for exhibitions, counters and shop entrances. Sets up in seconds.",
      images: pics("standee")
    },
    {
      id: "poster", name: "Posters", tone: "peach", startsAt: 99,
      desc: "Bright, crisp posters for promotions, offers, events and décor.",
      images: pics("poster")
    },
    {
      id: "vinyl", name: "Vinyl Printing", tone: "pink", startsAt: 99,
      desc: "Vinyl prints and stickers for glass, walls, vehicles and products — custom cut to any shape.",
      images: pics("vinyl")
    },
    {
      id: "shopboard", name: "Shop Boards", tone: "mint", startsAt: 99,
      desc: "Eye-catching shop name boards — designed, printed and installed by our team.",
      images: pics("shopboard")
      // Example of per-service settings (uncomment and edit to use):
      // sizes: [{ w: 8, h: 3, prices: { normal: 900, star: 1100 } }],
      // customRate: { normal: 18, star: 24 },
    }
  ];

  // ---------- Card illustrations ----------
  const ART = {
    flex: `<svg viewBox="0 0 220 150" fill="none">
      <defs><clipPath id="ndSheet"><path d="M34 58h132l42 86H70z"/></clipPath></defs>
      <rect x="14" y="14" width="168" height="48" rx="14" fill="#111827"/>
      <rect x="26" y="24" width="120" height="10" rx="5" fill="#374151"/>
      <circle cx="162" cy="30" r="6" fill="#22c55e"/>
      <rect x="22" y="52" width="152" height="10" rx="5" fill="#4b5563"/>
      <path d="M34 58h132l42 86H70z" fill="#fff"/>
      <g clip-path="url(#ndSheet)">
        <path d="M40 58h26l60 90H96z" fill="#7c3aed"/>
        <path d="M66 58h24l62 90h-26z" fill="#ec4899"/>
        <path d="M90 58h24l64 90h-26z" fill="#f97316"/>
        <path d="M114 58h22l62 90h-24z" fill="#facc15"/>
        <path d="M136 58h30l40 90h-8z" fill="#a855f7"/>
      </g>
      <path d="M34 58h132l42 86H70z" stroke="#e5e7eb" stroke-width="1.5"/>
    </svg>`,
    billboard: `<svg viewBox="0 0 80 80" fill="none">
      <rect x="37" y="46" width="6" height="26" fill="#374151"/>
      <rect x="26" y="70" width="28" height="5" rx="2.5" fill="#374151"/>
      <rect x="6" y="12" width="68" height="38" rx="4" fill="#1f2937"/>
      <rect x="10" y="16" width="60" height="30" rx="2" fill="#fb923c"/>
      <path d="M10 46 70 16v30z" fill="#f97316"/>
      <rect x="16" y="22" width="26" height="4" rx="2" fill="#fff" opacity=".85"/>
      <rect x="16" y="29" width="18" height="3" rx="1.5" fill="#fff" opacity=".6"/>
    </svg>`,
    banner: `<svg viewBox="0 0 80 80" fill="none">
      <path d="M4 12 15 22M76 12 65 22M4 70l11-10M76 70 65 60" stroke="#7c2d12" stroke-width="2" stroke-linecap="round"/>
      <rect x="13" y="20" width="54" height="42" rx="3" fill="#c2410c"/>
      <rect x="16" y="23" width="48" height="36" rx="2" fill="#fed7aa"/>
      <path d="M16 59 40 38l24 21z" fill="#fdba74"/>
      <circle cx="16" cy="23" r="2.2" fill="#7c2d12"/><circle cx="64" cy="23" r="2.2" fill="#7c2d12"/>
      <circle cx="16" cy="59" r="2.2" fill="#7c2d12"/><circle cx="64" cy="59" r="2.2" fill="#7c2d12"/>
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

  const CHEVRON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  // ---------- Render cards ----------
  const grid = document.getElementById("servicesGrid");
  grid.innerHTML = services
    .map(
      (s) => `
      <button type="button" class="svc-card svc-card--${s.tone}${s.featured ? " svc-card--featured" : ""}" data-svc="${s.id}" aria-haspopup="dialog">
        <span class="svc-card__art" aria-hidden="true">${ART[s.id] || ""}</span>
        <span class="svc-card__body">
          <span class="svc-card__title">${s.name}${s.sub ? `<small>${s.sub}</small>` : ""}</span>
          <span class="svc-card__pill">Starts at just ₹${s.startsAt} ${CHEVRON}</span>
        </span>
      </button>`
    )
    .join("");

  // ---------- Popup elements ----------
  const $ = (id) => document.getElementById(id);
  const modal = $("svcModal");
  const el = {
    title: $("svcTitle"), crumb: $("svcCrumb"), desc: $("svcDesc"),
    price: $("svcPrice"), note: $("svcPriceNote"),
    sizes: $("svcSizes"), qualities: $("svcQualities"),
    custom: $("svcCustom"), len: $("svcLen"), hei: $("svcHei"),
    qty: $("svcQty"), minus: $("svcQtyMinus"), plus: $("svcQtyPlus"),
    dMrp: $("svcDesignMrp"), dPrice: $("svcDesignPrice"), dOff: $("svcDesignOff"),
    summary: $("svcSummary"), total: $("svcTotal"), cta: $("svcCta"),
    img: $("svcImg"), thumbs: $("svcThumbs"), prev: $("svcPrev"), next: $("svcNext")
  };

  const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
  const num = (n) => (Number.isInteger(n) ? String(n) : String(+n.toFixed(2)));

  let state = null;
  let lastFocus = null;

  function openService(id) {
    const svc = services.find((s) => s.id === id);
    if (!svc) return;
    const cfg = { ...DEFAULTS, ...svc };
    const fullName = svc.sub ? `${svc.name} ${svc.sub}` : svc.name;

    state = { svc, cfg, fullName, size: 0, quality: cfg.qualities[0].id, qty: 1, img: 0 };

    el.title.textContent = fullName;
    el.crumb.textContent = fullName;
    el.desc.textContent = svc.desc || "";
    document.querySelectorAll(".svc-unit").forEach((u) => (u.textContent = cfg.unit));

    // size buttons + custom
    el.sizes.innerHTML =
      cfg.sizes
        .map((s, i) => `<button type="button" class="svc-chip" data-size="${i}">${s.w}×${s.h} ${cfg.unitLabel}</button>`)
        .join("") +
      `<button type="button" class="svc-chip svc-chip--custom" data-size="custom">Custom Size</button>`;

    // quality buttons
    el.qualities.innerHTML = cfg.qualities
      .map((q) => `<button type="button" class="svc-chip" data-quality="${q.id}">${q.label}${q.tag ? ` <em>${q.tag}</em>` : ""}</button>`)
      .join("");

    // design charges
    const d = cfg.design;
    el.dMrp.textContent = inr(d.mrp);
    el.dPrice.textContent = inr(d.price);
    el.dOff.textContent = Math.round((1 - d.price / d.mrp) * 100) + "% OFF";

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

  function closeService() {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  // ---------- Price calculation ----------
  function update() {
    const { cfg } = state;
    const quality = cfg.qualities.find((q) => q.id === state.quality);
    let price = null;
    let sizeText = "";
    let note = "";

   
if (state.size === "custom") {
  const L = parseFloat(el.len.value);
  const H = parseFloat(el.hei.value);

  const rate = cfg.customRate[state.quality];

  // Available flex roll widths in feet
  const availableRollWidths = [2, 3, 4, 6, 8, 10];

  if (L > 0 && H > 0) {

    // Check both possible orientations.
    // Choose the orientation with the lowest billable area.
    const possibleCuts = [];

    availableRollWidths.forEach((rollWidth) => {

      // Original orientation
      if (rollWidth >= L) {
        possibleCuts.push({
          rollWidth: rollWidth,
          cutLength: H,
          area: rollWidth * H
        });
      }

      // Rotated orientation
      if (rollWidth >= H) {
        possibleCuts.push({
          rollWidth: rollWidth,
          cutLength: L,
          area: rollWidth * L
        });
      }

    });

    if (possibleCuts.length > 0) {

      // Find the least expensive usable roll orientation
      possibleCuts.sort((a, b) => a.area - b.area);

      const bestCut = possibleCuts[0];

      const actualWidth = bestCut.rollWidth;
      const actualLength = bestCut.cutLength;
      const billableArea = bestCut.area;

      price = billableArea * rate;

      sizeText = `${num(L)}×${num(H)} ${cfg.unit}`;

      note =
        `Customer size: ${num(L)}×${num(H)} in | ` +
        `Charged roll: ${num(actualWidth)}×${num(actualLength)} in | ` +
        `${num(billableArea)} sq.in × ₹${rate}`;

    } else {

      price = null;
      sizeText = "Roll width unavailable";

      note =
        "This size exceeds our available roll widths. " +
        "Please contact us for a quotation.";

    }

  } else {

    price = null;
    sizeText = "Custom size";

    note = "Enter length and height to calculate your price.";

  }

} else {
  const s = cfg.sizes[state.size];

  price = s.prices[state.quality];

  sizeText = `${s.w}×${s.h} ${cfg.unit}`;

  note = `Price for 1 piece · ${quality.label}`;
}


    el.custom.hidden = state.size !== "custom";
    el.price.textContent = price == null ? "—" : inr(price);
    el.note.textContent = note;
    el.qty.textContent = state.qty;

    const total = price == null ? null : price * state.qty;
    el.summary.textContent = `${sizeText} · ${quality.label} · ${state.qty} pc`;
    el.total.textContent = total == null ? "—" : inr(total);

    // active buttons
    el.sizes.querySelectorAll(".svc-chip").forEach((b) => {
      const on = b.dataset.size === String(state.size);
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on);
    });
    el.qualities.querySelectorAll(".svc-chip").forEach((b) => {
      const on = b.dataset.quality === state.quality;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on);
    });

    // WhatsApp order message
    if (total == null) {
      el.cta.classList.add("is-disabled");
      el.cta.setAttribute("aria-disabled", "true");
      el.cta.removeAttribute("href");
    } else {
      const msg =
        `Hello Nagarjuna Digitals, I would like to order:\n` +
        `Service: ${state.fullName}\n` +
        `Size: ${sizeText}\n` +
        `Quality: ${quality.label}\n` +
        `Quantity: ${state.qty}\n` +
        `Price: ${inr(total)} (+ design charges)`;
      el.cta.classList.remove("is-disabled");
      el.cta.removeAttribute("aria-disabled");
      el.cta.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }
  }

  // ---------- Image gallery ----------
  function renderGallery() {
    const imgs = state.svc.images || [];
    el.thumbs.innerHTML = imgs
      .map((src, i) => `<button type="button" class="svc-thumb" data-img="${i}" aria-label="Show image ${i + 1}"><img src="${src}" alt="" loading="lazy"></button>`)
      .join("");
    const multi = imgs.length > 1;
    el.prev.hidden = el.next.hidden = el.thumbs.hidden = !multi;
    showImage(0);
  }

  function showImage(i) {
    const imgs = state.svc.images || [];
    if (!imgs.length) return;
    state.img = (i + imgs.length) % imgs.length;
    el.img.src = imgs[state.img];
    el.img.alt = `${state.fullName} — image ${state.img + 1}`;
    // restart the fade-in
    el.img.style.animation = "none";
    void el.img.offsetWidth;
    el.img.style.animation = "";
    el.thumbs.querySelectorAll(".svc-thumb").forEach((t, n) => t.classList.toggle("is-active", n === state.img));
  }

  // ---------- Events ----------
  grid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-svc]");
    if (card) openService(card.dataset.svc);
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

  el.prev.addEventListener("click", () => showImage(state.img - 1));
  el.next.addEventListener("click", () => showImage(state.img + 1));
  el.thumbs.addEventListener("click", (e) => {
    const t = e.target.closest("[data-img]");
    if (t) showImage(Number(t.dataset.img));
  });

  modal.querySelectorAll("[data-svc-close]").forEach((b) => b.addEventListener("click", closeService));
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") closeService();
    if (e.key === "ArrowRight" && e.target.tagName !== "INPUT") showImage(state.img + 1);
    if (e.key === "ArrowLeft" && e.target.tagName !== "INPUT") showImage(state.img - 1);
  });
})();