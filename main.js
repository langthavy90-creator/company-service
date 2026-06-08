/* ══════════════════════════════════════════
   main.js — PSC Computer Shared JavaScript
   Fixed: All 5 Priority Issues
   ══════════════════════════════════════════ */

// ── IMAGE URLS ──
const IMGS = {
  asus_tuf: "images/TUFA15.png",
  asus_vivo: "images/asusvivobook15.png",
  asus_gaming: "images/Asus vivobook.png",
  msi_modern: "images/Msi 14.png",
  msi_thin: "images/Msi.png",
  lenovo_leg: "images/lenovo.png",
  lenovo_yoga: "images/lenovou7.png",
  logitech_h: "images/G733.png",
  logitech_m: "images/G502.png",
  rog_mon: "images/rogmon.png",
  hp_victus: "images/Victus.png",
  tp_link: "images/tp.png",
};

// ── PRODUCT DATA ──
const newArrivals = [
  {
    brand: "Lenovo",
    img: IMGS.lenovo_leg,
    badge: "new",
    name: "Legion 5 15IRX10 Core i7 14700HX — 16GB — 512GB — RTX 5060 — 15-inch OLED — Eclipse Black",
    price: "$1,449.00",
  },
  {
    brand: "Lenovo",
    img: IMGS.lenovo_yoga,
    badge: "new",
    name: "Yoga Slim 7i Aura 14ILL10 Luna Grey — Core U7 258V — 32GB — 1TB — 14-inch OLED",
    price: "$1,239.00",
  },
  {
    brand: "MSI",
    img: IMGS.msi_modern,
    badge: "new",
    name: "Modern 14 F13MG Core i5 1334U — 8GB — 512GB — Iris Xe — 14-inch FHD 60Hz — Color Gray",
    price: "$489.00",
  },
  {
    brand: "MSI",
    img: IMGS.msi_thin,
    badge: "new",
    name: "Thin A15 B7VE Ryzen 7 7735HS — 16GB DDR5 — 512GB — RTX4050 6GB — 15.6-inch FHD — Cosmos Gray",
    price: "$919.00",
  },
  {
    brand: "ASUS",
    img: IMGS.asus_vivo,
    badge: "new",
    name: "Vivobook 15 X1504VA QuietBlue Core7 150U — 16GB DDR4 — 1TB — Intel Graphics — 15.6-inch FHD",
    price: "$799.00",
  },
  {
    brand: "ASUS",
    img: IMGS.asus_gaming,
    badge: "new",
    name: "Vivobook Go14 E1404FA Black AMD R5 40 — 8GB — 512GB — AMD Radeon — 14-inch FHD",
    price: "$479.00",
  },
  {
    brand: "HP",
    img: IMGS.hp_victus,
    badge: "new",
    name: "Victus 15 i7-13700H — 16GB — 512GB SSD — RTX4060 — 15.6-inch FHD IPS 144Hz — Win11H",
    price: "$899.00",
  },
  {
    brand: "ASUS",
    img: IMGS.asus_tuf,
    badge: "new",
    name: "TUF Gaming A15 FA506NCG Ryzen 7 7445HS — 8GB DDR5 — 512GB — RTX 3050 4GB — 15.6-inch",
    price: "$799.00",
  },
];

const hotDeals = [
  {
    brand: "ASUS",
    img: IMGS.asus_tuf,
    badge: "sale",
    name: "TUF Gaming A15 FA506NCG — Ryzen 7 7445HS — 8GB DDR5 — 512GB — RTX 3050 4GB — 15.6-inch FHD",
    price: "$799.00",
    old: "$849.00",
  },
  {
    brand: "Logitech",
    img: IMGS.logitech_m,
    badge: "hot",
    name: "G502 X Plus Wireless Gaming Mouse — High Performance — Black",
    price: "$139.00",
    old: "$169.00",
  },
  {
    brand: "ASUS",
    img: IMGS.rog_mon,
    badge: "sale",
    name: "ROG Swift 27-inch WQHD 240Hz G-SYNC Gaming Monitor PG27AQN",
    price: "$449.00",
    old: "$549.00",
  },
  {
    brand: "Logitech",
    img: IMGS.logitech_h,
    badge: "sale",
    name: "G733 LIGHTSPEED Wireless Gaming Headset — RGB — White",
    price: "$89.00",
    old: "$119.00",
  },
  {
    brand: "HP",
    img: IMGS.hp_victus,
    badge: "hot",
    name: "Victus 15 i7-13700H — 16GB — RTX 4060 — 15.6-inch FHD 144Hz — Win11H",
    price: "$899.00",
    old: "$999.00",
  },
  {
    brand: "TP-Link",
    img: IMGS.tp_link,
    badge: "hot",
    name: "Archer AX73 AX5400 Dual Band Wi-Fi 6 Router",
    price: "$79.00",
    old: "$99.00",
  },
  {
    brand: "MSI",
    img: IMGS.msi_modern,
    badge: "sale",
    name: "Modern 14 F13MG Core i5 1334U — 8GB — 512GB — 14-inch FHD 60Hz — Color Gray",
    price: "$449.00",
    old: "$489.00",
  },
  {
    brand: "ASUS",
    img: IMGS.asus_vivo,
    badge: "sale",
    name: "Vivobook 15 X1504VA Core7 150U — 16GB DDR4 — 1TB — Intel Graphics — FHD Win11H",
    price: "$749.00",
    old: "$799.00",
  },
];

// ✅ FIX #1 — Combined array សម្រាប់ Portfolio page
const allProducts = [...newArrivals, ...hotDeals];

const categories = [
  { name: "Laptop", count: "245 items", img: IMGS.asus_tuf },
  { name: "Desktop", count: "88 items", img: "images/Desktop.png" },
  { name: "Mouse", count: "120 items", img: IMGS.logitech_m },
  { name: "Keyboard", count: "95 items", img: "images/keybord.png" },
  { name: "Monitor", count: "67 items", img: "images/Monitor.png" },
  { name: "Headset", count: "54 items", img: IMGS.logitech_h },
  { name: "Camera", count: "31 items", img: "images/Camera.png" },
  { name: "Networking", count: "78 items", img: "images/Networking.png" },
  { name: "Printer", count: "42 items", img: "images/Printer.png" },
  { name: "Storage", count: "113 items", img: "images/Storage.png" },
];

const slides = [
  {
    label: "Special Price",
    brand: "ASUS TUF GAMING",
    title: "TUF Gaming A15",
    model: "FA506NCG-HN205W",
    img: IMGS.asus_tuf,
    specs: [
      "Ryzen 7 7445HS",
      "8GB DDR5",
      "512GB M.2",
      "RTX 3050 4GB",
      "15.6-inch FHD",
      "Win11h",
    ],
    price: "$799",
    old: "$849",
  },
  {
    label: "New Arrival",
    brand: "ASUS ZENBOOK",
    title: "Zenbook S16 UM5606GA",
    model: "AMD Ryzen AI 400 Series",
    img: IMGS.lenovo_leg,
    specs: [
      "Ryzen AI 7 445",
      "32GB LPDDR5X",
      "1TB NVMe SSD",
      "ASUS Lumina OLED",
      "16-inch 3K 120Hz",
      "Win11",
    ],
    price: "$1,299",
    old: "$1,449",
  },
  {
    label: "Hot Deal",
    brand: "MSI GAMING",
    title: "MSI Thin A15 B7VE",
    model: "Cosmos Gray",
    img: IMGS.msi_thin,
    specs: [
      "Ryzen 7 7735HS",
      "16GB DDR5",
      "512GB M.2",
      "RTX 4050 6GB",
      "15.6-inch FHD",
      "Win11H",
    ],
    price: "$919",
    old: "$999",
  },
];

const brands = [
  "ASUS",
  "MSI",
  "Lenovo",
  "HP",
  "Dell",
  "Logitech",
  "Panasonic",
  "TP-Link",
  "MikroTik",
  "Canon",
  "Onten",
  "Acer",
  "Razer",
];

// ── HELPERS ──
function buildProductGrid(products, targetId) {
  const badgeMap = { new: "b-new", hot: "b-hot", sale: "b-sale" };
  const el = document.getElementById(targetId);
  if (!el) return;
  el.innerHTML = products
    .map(
      (p) => `
    <div class="prod-card">
      ${p.badge ? `<div class="prod-badge ${badgeMap[p.badge]}">${p.badge}</div>` : ""}
      <div class="prod-img-wrap">
        <img class="prod-img" src="${p.img}" alt="${p.brand}"
          onerror="this.parentElement.style.background='var(--bg4)'">
      </div>
      <div class="prod-brand">${p.brand}</div>
      <div class="prod-name">${p.name}</div>
      <div class="prod-price">${p.price}${p.old ? `<s>${p.old}</s>` : ""}</div>
      <div class="prod-actions">
        <button class="btn-icon" title="Add to cart">
          <svg viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        </button>
        <button class="btn-icon" title="Wishlist">
          <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <button class="btn-details">Details</button>
      </div>
    </div>`,
    )
    .join("");
}

function buildCategories(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  el.innerHTML = categories
    .map(
      (c) => `
    <div class="cat-tile">
      <img class="cat-img" src="${c.img}" alt="${c.name}" onerror="this.style.opacity='0'">
      <div class="cat-name">${c.name}</div>
      <div class="cat-count">${c.count}</div>
    </div>`,
    )
    .join("");
}

function buildMarquee(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  el.innerHTML = [...brands, ...brands]
    .map((b) => `<span class="m-brand">${b}</span><span class="m-sep"></span>`)
    .join("");
}

// ── SLIDER ──
let sliderCurrent = 0;
let sliderTimer = null;

function renderSlide(i) {
  const wrap = document.getElementById("slideWrap");
  if (!wrap) return;
  const s = slides[i];
  wrap.innerHTML = `
    <div class="slide-card">
      <span class="slide-label">${s.label}</span>
      <div class="slide-img-wrap">
        <img class="slide-img" src="${s.img}" alt="${s.title}"
          onerror="this.src='https://via.placeholder.com/240x180/141720/3b82f6?text=Laptop'">
      </div>
      <div class="slide-info">
        <div class="slide-brand">${s.brand}</div>
        <div class="slide-title">${s.title}</div>
        <div class="slide-model">${s.model}</div>
        <div class="specs-grid">
          ${s.specs.map((sp) => `<div class="spec-item"><span class="spec-dot"></span>${sp}</div>`).join("")}
        </div>
        <div class="price-row">
          <div class="price-new">${s.price}</div>
          <div class="price-old">${s.old}</div>
        </div>
      </div>
    </div>`;
  renderDots(i);
}

function renderDots(active) {
  const dotsEl = document.getElementById("dots");
  if (!dotsEl) return;
  dotsEl.innerHTML = slides
    .map(
      (_, i) =>
        `<div class="dot${i === active ? " active" : ""}" onclick="goSlide(${i})"></div>`,
    )
    .join("");
}

// ✅ FIX #2 — Slider timer reset ពេល click manual
function changeSlide(dir) {
  sliderCurrent = (sliderCurrent + dir + slides.length) % slides.length;
  renderSlide(sliderCurrent);
  clearInterval(sliderTimer);
  sliderTimer = setInterval(() => changeSlide(1), 5500);
}

function goSlide(i) {
  sliderCurrent = i;
  renderSlide(i);
  clearInterval(sliderTimer);
  sliderTimer = setInterval(() => changeSlide(1), 5500);
}

function initSlider() {
  if (!document.getElementById("slideWrap")) return;
  renderSlide(0);
  sliderTimer = setInterval(() => changeSlide(1), 5500);
}

// ── FILTER BUTTONS ──
function initFilters() {
  const btns = document.querySelectorAll(".filter-btn");
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
}

// ✅ FIX #4 — Cart count persist ដោយ localStorage
let cartCount = parseInt(localStorage.getItem("psc_cart") || "0");
let wishCount = parseInt(localStorage.getItem("psc_wish") || "0");

function updateCartBadge() {
  localStorage.setItem("psc_cart", cartCount);
  document
    .querySelectorAll(".cart-badge")
    .forEach((el) => (el.textContent = cartCount));
}

// ✅ FIX #5 — Wishlist counter
function updateWishBadge() {
  localStorage.setItem("psc_wish", wishCount);
  document
    .querySelectorAll(".badge:not(.cart-badge)")
    .forEach((el) => (el.textContent = wishCount));
}

// ── INIT ──
document.addEventListener("DOMContentLoaded", () => {
  initSlider();
  buildMarquee("marquee");
  buildCategories("catGrid");
  buildProductGrid(newArrivals, "newGrid");
  buildProductGrid(hotDeals, "hotGrid");

  // ✅ FIX #1 — Portfolio ប្រើ allProducts (newArrivals + hotDeals)
  buildProductGrid(allProducts, "portfolioGrid");

  initFilters();

  // ── Sync badges from localStorage on load
  updateCartBadge();
  updateWishBadge();

  // ── Cart button listener
  document.addEventListener("click", (e) => {
    if (e.target.closest(".btn-icon[title='Add to cart']")) {
      cartCount++;
      updateCartBadge();
    }
    // ✅ FIX #5 — Wishlist button listener
    if (e.target.closest(".btn-icon[title='Wishlist']")) {
      wishCount++;
      updateWishBadge();
    }
  });

  // ✅ FIX #3 — Active nav link (skip nav-promo)
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a:not(.nav-promo)").forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href") === path) a.classList.add("active");
  });
});

// Expose for inline onclick
window.changeSlide = changeSlide;
window.goSlide = goSlide;
