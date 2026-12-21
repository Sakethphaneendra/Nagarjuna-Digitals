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