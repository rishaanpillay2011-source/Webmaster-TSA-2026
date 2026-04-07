/* ============================================================
   marketplace.js
   Handles: sample data, auth state (localStorage), listing
   grid, category/search filters, post modal, detail modal.
   ============================================================ */

// ── Auth helpers ────────────────────────────────────────────
const AUTH_KEY = "nova-mkt-user";

function getUser() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (_) { return null; }
}

// ── Sample listings ─────────────────────────────────────────
// To add real product images later, replace the `image` value
// with the path to your asset, e.g.:
//   image: "./assets/marketplace/oak-desk.jpg"
// Leave image as null to show the placeholder icon.

const isSubPage = window.location.pathname.includes("/html/");
const assetPrefix = isSubPage ? "../assets/" : "./assets/";

const SAMPLE_LISTINGS = [
  {
    id: "ml-001",
    title: "Solid Oak Writing Desk",
    category: "Furniture",
    price: 120,
    type: "sale",         // "sale" | "trade" | "free"
    condition: "Good",
    description: "Beautiful solid oak writing desk in good condition. Minor surface scratches on top. Dimensions: 55\" W × 28\" D × 30\" H. Self-pickup in Reston preferred.",
    location: "Reston, VA",
    image: `${assetPrefix}solid-oak-writing-desk.jpg`,
    seller: { name: "Margaret H.", rating: 4.8, reviews: 23 },
    posted: "2026-03-15"
  },
  {
    id: "ml-002",
    title: "iPhone 14 — 128 GB, Midnight",
    category: "Electronics",
    price: 480,
    type: "sale",
    condition: "Like New",
    description: "Excellent condition iPhone 14 in Midnight. Used for 8 months, always in a case. Battery health 97%. Comes with original box and charger.",
    location: "Arlington, VA",
    image: `${assetPrefix}iphone14.jpeg`,
    seller: { name: "David K.", rating: 4.5, reviews: 11 },
    posted: "2026-03-28"
  },
  {
    id: "ml-003",
    title: "Winter Puffer Jacket — Women's M",
    category: "Clothing",
    price: 35,
    type: "sale",
    condition: "Good",
    description: "North Face puffer in navy, women's medium. Kept in great shape — small fade on left sleeve, otherwise excellent. Warm down fill.",
    location: "Falls Church, VA",
    image: `${assetPrefix}puffer-jacket.jpeg`,
    seller: { name: "Priya S.", rating: 5.0, reviews: 7 },
    posted: "2026-03-20"
  },
  {
    id: "ml-004",
    title: "Engineering Calculus Textbook Bundle",
    category: "Books",
    price: 0,
    type: "free",
    condition: "Fair",
    description: "Three calculus and diff-eq textbooks from 2019–2022 editions. Some highlighting throughout. Perfect for students. First come first served — DM to arrange pickup in Fairfax.",
    location: "Fairfax, VA",
    image: `${assetPrefix}engineering-calculus.jpeg`,
    seller: { name: "James T.", rating: 4.2, reviews: 5 },
    posted: "2026-04-01"
  },
  {
    id: "ml-005",
    title: "DeWalt 20V Cordless Drill Set",
    category: "Tools",
    price: 75,
    type: "trade",
    condition: "Good",
    description: "DeWalt DCD777 with two batteries and charger. Looking to trade for a circular saw or similar. Will also consider cash offers. Works perfectly.",
    location: "Manassas, VA",
    image: `${assetPrefix}dewalt-20v.jpeg`,
    seller: { name: "Carlos M.", rating: 4.9, reviews: 34 },
    posted: "2026-03-10"
  },
  {
    id: "ml-006",
    title: "Raised Garden Bed (Cedar, 4×8)",
    category: "Garden",
    price: 55,
    type: "sale",
    condition: "Good",
    description: "Cedar raised garden bed, 4 ft × 8 ft × 11 in. Used one season. Sturdy and rot-resistant. Needs to be disassembled for transport. Soil not included.",
    location: "Leesburg, VA",
    image: `${assetPrefix}raised-garden-bed.jpeg`,
    seller: { name: "Sarah W.", rating: 4.7, reviews: 18 },
    posted: "2026-03-25"
  },
  {
    id: "ml-007",
    title: "IKEA KALLAX Shelf Unit 4×4",
    category: "Furniture",
    price: 60,
    type: "sale",
    condition: "Good",
    description: "IKEA KALLAX 4×4 in white. Minor scuff on one corner, otherwise great. Comes with two fabric cube inserts. Buyer must disassemble and transport.",
    location: "Alexandria, VA",
    image: `${assetPrefix}ikea-shelf.jpeg`,
    seller: { name: "Nina R.", rating: 3.9, reviews: 8 },
    posted: "2026-03-30"
  },
  {
    id: "ml-008",
    title: "Sony WH-1000XM4 Headphones",
    category: "Electronics",
    price: 160,
    type: "sale",
    condition: "Like New",
    description: "Industry-leading noise cancelling. Bought last year, rarely used. Comes with original box and charger. Battery health 97%. Comes with original box and charger.",
    location: "McLean, VA",
    image: `${assetPrefix}sony-headphones.jpeg`,
    seller: { name: "Amir F.", rating: 4.6, reviews: 15 },
    posted: "2026-03-18"
  },
  {
    id: "ml-009",
    title: "Kids' Bikes (2) — Ages 5–8",
    category: "Free",
    price: 0,
    type: "free",
    condition: "Fair",
    description: "Two 16\" kids' bikes — one pink, one blue. Both need a tune-up (brakes and chain). Helmets included. Free to a good home, pickup in Sterling.",
    location: "Sterling, VA",
    image: `${assetPrefix}kid-bike.jpg`,
    seller: { name: "Lisa B.", rating: 4.3, reviews: 9 },
    posted: "2026-04-02"
  },
  {
    id: "ml-010",
    title: "Potted Hosta Plant Collection",
    category: "Garden",
    price: 15,
    type: "sale",
    condition: "New",
    description: "Five 1-gallon potted hostas, mix of varieties including Sum and Substance and Halcyon. Grown organically in our backyard. Ready for spring planting.",
    location: "Herndon, VA",
    image: `${assetPrefix}hosta-plants.jpeg`,
    seller: { name: "Tom & Ella G.", rating: 5.0, reviews: 12 },
    posted: "2026-04-02"
  }
];

// ── State ────────────────────────────────────────────────────
let listings = JSON.parse(localStorage.getItem("nova-mkt-listings") || "[]");
const allListings = () => [...SAMPLE_LISTINGS, ...listings];

let activeCategory = "All";
let searchQuery = "";

// ── Utilities ────────────────────────────────────────────────
function $(id) { return document.getElementById(id); }

function starsHTML(rating) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push('<span class="star filled">★</span>');
    else if (rating >= i - 0.5) stars.push('<span class="star half">★</span>');
    else stars.push('<span class="star">★</span>');
  }
  return stars.join("");
}

function formatPrice(item) {
  if (item.type === "free") return "Free";
  if (item.type === "trade") return "Trade";
  return `$${Number(item.price).toFixed(2)}`;
}

function badgeHTML(item) {
  const cls = item.type === "free" ? "mkt-badge--free" : item.type === "trade" ? "mkt-badge--trade" : "";
  const label = item.type === "free" ? "Free" : item.type === "trade" ? "Trade" : item.condition;
  return `<span class="mkt-badge ${cls}">${label}</span>`;
}

function imagePlaceholder() {
  return `
    <div class="mkt-card-img-placeholder">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <circle cx="8.5" cy="8.5" r="1.5"/>
        <polyline points="21 15 16 10 5 21"/>
      </svg>
    </div>`;
}

// ── Render ────────────────────────────────────────────────────
function renderGrid() {
  const grid = $("mkt-grid");
  if (!grid) return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = allListings().filter(item => {
    const catMatch = activeCategory === "All" || item.category === activeCategory ||
      (activeCategory === "Free" && item.type === "free");
    const qMatch = !q ||
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.description || "").toLowerCase().includes(q) ||
      (item.location || "").toLowerCase().includes(q);
    return catMatch && qMatch;
  });

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="mkt-empty">
        <h2>No listings found</h2>
        <p>Try a different search or category filter.</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="mkt-card scroll-reveal" data-id="${item.id}" role="button" tabindex="0"
         aria-label="View listing: ${item.title}">
      ${item.image
        ? `<img class="mkt-card-img" src="${item.image}" alt="${item.title}" loading="lazy" />`
        : imagePlaceholder()}
      <div class="mkt-card-body">
        <span class="mkt-card-category">${item.category}</span>
        <h3 class="mkt-card-title">${item.title}</h3>
        <p class="mkt-card-price">${formatPrice(item)}</p>
        <div class="mkt-card-meta">
          <span class="mkt-seller-name">${item.seller.name}</span>
          <span class="star-rating" aria-label="Rating: ${item.seller.rating} out of 5">
            ${starsHTML(item.seller.rating)}
          </span>
          <span class="mkt-rating-count">(${item.seller.reviews})</span>
          ${badgeHTML(item)}
        </div>
      </div>
    </div>
  `).join("");

  // Click / keyboard to open detail
  grid.querySelectorAll(".mkt-card").forEach(card => {
    const open = () => openDetail(card.getAttribute("data-id"));
    card.addEventListener("click", open);
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") open(); });
  });

  if (typeof window.animateMarketplaceItems === "function") {
    window.animateMarketplaceItems();
  } else if (typeof window.observeScrollReveals === "function") {
    window.observeScrollReveals();
  }
}

// ── Detail modal ──────────────────────────────────────────────
function openDetail(id) {
  const item = allListings().find(l => l.id === id);
  if (!item) return;

  const content = $("detail-content");
  content.innerHTML = `
    ${item.image
      ? `<img class="detail-img" src="${item.image}" alt="${item.title}" />`
      : `<div class="detail-img-placeholder">
           <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
             <rect x="3" y="3" width="18" height="18" rx="2"/>
             <circle cx="8.5" cy="8.5" r="1.5"/>
             <polyline points="21 15 16 10 5 21"/>
           </svg>
         </div>`}
    <div class="detail-category">${item.category}</div>
    <h2 class="detail-title" id="detail-title">${item.title}</h2>
    <p class="detail-price">${formatPrice(item)}</p>
    <div class="detail-badges">
      ${badgeHTML(item)}
      ${item.location ? `<span class="mkt-badge">${item.location}</span>` : ""}
    </div>
    <p class="detail-desc">${item.description}</p>
    <div class="detail-seller">
      <div class="detail-seller-avatar">${item.seller.name.charAt(0)}</div>
      <div class="detail-seller-info">
        <span class="detail-seller-name">${item.seller.name}</span>
        <span class="star-rating" aria-label="Rating: ${item.seller.rating} out of 5">
          ${starsHTML(item.seller.rating)}
          <span class="mkt-rating-count">&nbsp;${item.seller.rating} (${item.seller.reviews} reviews)</span>
        </span>
      </div>
    </div>
    <button class="detail-contact-btn" onclick="alert('Contact feature coming soon! Reach out via the community email.')">
      Contact Seller
    </button>
  `;

  $("detail-modal").hidden = false;
  $("detail-backdrop").hidden = false;
  $("detail-modal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeDetail() {
  $("detail-modal").hidden = true;
  $("detail-backdrop").hidden = true;
  $("detail-modal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// ── Post listing modal ─────────────────────────────────────────
function openPostModal() {
  $("mkt-modal").hidden = false;
  $("modal-backdrop").hidden = false;
  $("mkt-modal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closePostModal() {
  $("mkt-modal").hidden = true;
  $("modal-backdrop").hidden = true;
  $("mkt-modal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// ── Image upload preview ───────────────────────────────────────
function initImageUpload() {
  const area = $("img-upload-area");
  const fileInput = $("img-file-input");
  const preview = $("img-preview");
  const inner = $("img-upload-inner");
  if (!area || !fileInput || !preview) return;

  function loadFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = e => {
      preview.src = e.target.result;
      preview.hidden = false;
      if (inner) inner.style.display = "none";
    };
    reader.readAsDataURL(file);
  }

  area.addEventListener("click", () => fileInput.click());
  area.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") fileInput.click(); });

  fileInput.addEventListener("change", () => {
    if (fileInput.files?.[0]) loadFile(fileInput.files[0]);
  });

  area.addEventListener("dragover", e => { e.preventDefault(); area.style.borderColor = "var(--accent)"; });
  area.addEventListener("dragleave", () => { area.style.borderColor = ""; });
  area.addEventListener("drop", e => {
    e.preventDefault();
    area.style.borderColor = "";
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      fileInput.files = e.dataTransfer.files; // not always possible, but try
      loadFile(file);
    }
  });
}

// ── Submit new listing ─────────────────────────────────────────
function handlePostSubmit() {
  const user = getUser();
  if (!user) return;

  const errorEl = $("mkt-modal-error");
  errorEl.textContent = "";

  const title = ($("mkt-field-title")?.value || "").trim();
  const priceRaw = $("mkt-field-price")?.value;
  const category = $("mkt-field-category")?.value || "";
  const type = $("mkt-field-type")?.value || "sale";
  const condition = $("mkt-field-condition")?.value || "Good";
  const description = ($("mkt-field-description")?.value || "").trim();
  const location = ($("mkt-field-location")?.value || "").trim();

  if (!title || !category || !description) {
    errorEl.textContent = "Please fill in all required fields.";
    return;
  }

  const price = type === "free" ? 0 : (parseFloat(priceRaw) || 0);

  // Image: use data-URL from preview if available
  const preview = $("img-preview");
  const image = (!preview.hidden && preview.src && preview.src !== window.location.href) ? preview.src : null;

  const newListing = {
    id: "ml-user-" + Date.now(),
    title,
    category,
    price,
    type,
    condition,
    description,
    location,
    image,
    seller: {
      name: user.name,
      rating: user.rating || 5.0,
      reviews: user.reviews || 0
    },
    posted: new Date().toISOString().slice(0, 10)
  };

  listings.push(newListing);
  try { localStorage.setItem("nova-mkt-listings", JSON.stringify(listings)); } catch (_) {}

  closePostModal();
  renderGrid();

  // Reset form
  $("mkt-field-title").value = "";
  $("mkt-field-price").value = "";
  $("mkt-field-category").value = "";
  $("mkt-field-description").value = "";
  $("mkt-field-location").value = "";
  const previewEl = $("img-preview");
  const innerEl = $("img-upload-inner");
  if (previewEl) { previewEl.hidden = true; previewEl.src = ""; }
  if (innerEl) innerEl.style.display = "";
}

// ── Auth UI ────────────────────────────────────────────────────
function updateAuthUI() {
  const user = getUser();
  const fab = $("mkt-fab");
  const banner = $("mkt-login-banner");

  if (user) {
    if (fab) fab.hidden = false;
    if (banner) banner.hidden = true;
  } else {
    if (fab) fab.hidden = true;
    if (banner) banner.hidden = false;
  }
}

// ── Boot ───────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderGrid();
  updateAuthUI();
  initImageUpload();

  // Category tabs
  document.querySelectorAll("[data-mkt-category]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-mkt-category") || "All";
      document.querySelectorAll("[data-mkt-category]").forEach(b =>
        b.classList.toggle("is-active", b === btn)
      );
      renderGrid();
    });
  });

  // Search
  const searchInput = $("mkt-search");
  if (searchInput) {
    searchInput.addEventListener("input", e => {
      searchQuery = e.target.value || "";
      renderGrid();
    });
  }

  // FAB → open post modal
  const fab = $("mkt-fab");
  if (fab) fab.addEventListener("click", openPostModal);

  // Close post modal
  $("modal-close")?.addEventListener("click", closePostModal);
  $("modal-backdrop")?.addEventListener("click", closePostModal);

  // Submit post
  $("mkt-submit-btn")?.addEventListener("click", handlePostSubmit);

  // Close detail modal
  $("detail-close")?.addEventListener("click", closeDetail);
  $("detail-backdrop")?.addEventListener("click", closeDetail);

  // Escape key closes either modal
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!$("mkt-modal").hidden) closePostModal();
      if (!$("detail-modal").hidden) closeDetail();
    }
  });
});
