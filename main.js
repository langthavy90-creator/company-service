/* ============================================================
   LHM COMPUTER — main.js  (merged + fixed)
   ============================================================ */

// ═══════════════════════════════════════════
//  🛡️ SAFE STORAGE
//  FIX: localStorage throws "SecurityError: localStorage is not
//  available for opaque origins" when an HTML file is opened
//  directly (file:// — e.g. double-clicking product.html instead
//  of running it through a local server). That error happened on
//  a top-level statement (`let cart = ...localStorage...`), which
//  STOPPED the entire main.js script — so renderProductPage()
//  (and the DOMContentLoaded listener that calls it) never ran,
//  leaving "Loading product…" stuck forever. safeStorage falls
//  back to an in-memory store so the page still works.
// ═══════════════════════════════════════════
if (!window.safeStorage) {
  const _memoryStore = {};
  window.safeStorage = {
    getItem(key) {
      try {
        return localStorage.getItem(key);
      } catch {
        return _memoryStore[key] ?? null;
      }
    },
    setItem(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch {
        _memoryStore[key] = String(value);
      }
    },
    removeItem(key) {
      try {
        localStorage.removeItem(key);
      } catch {
        delete _memoryStore[key];
      }
    },
  };
}
var safeStorage = window.safeStorage;

const IMGS = {
  asus_tuf: "./images/TUFA15.png",
  asus_vivo: "./images/asusvivobook15.png",
  asus_gaming: "./images/Asus vivobook.png",
  msi_modern: "./images/Msi 14.png",
  msi_thin: "./images/Msi.png",
  lenovo_leg: "./images/lenovo.png",
  lenovo_yoga: "./images/lenovou7.png",
  logitech_h: "./images/G733.png",
  logitech_m: "./images/G502.png",
  rog_mon:"./images/rogmon.png",
  hp_victus: "./images/Victus.png",
  tp_link: "./images/tp.png",
};


const newArrivals = [
  {
    id: "lenovo-leg-001",
    brand: "Lenovo",
    img: IMGS.lenovo_leg,
    badge: "new",
    name: "Legion 5 15IRX10 Core i7 14700HX — 16GB — 512GB — RTX 5060 — 15-inch OLED — Eclipse Black",
    price: "$1,449.00",
    priceNum: 1449.0,
  },
  {
    id: "lenovo-yoga-002",
    brand: "Lenovo",
    img: IMGS.lenovo_yoga,
    badge: "new",
    name: "Yoga Slim 7i Aura 14ILL10 Luna Grey — Core U7 258V — 32GB — 1TB — 14-inch OLED",
    price: "$1,239.00",
    priceNum: 1239.0,
  },
  {
    id: "msi-modern-003",
    brand: "MSI",
    img: IMGS.msi_modern,
    badge: "new",
    name: "Modern 14 F13MG Core i5 1334U — 8GB — 512GB — Iris Xe — 14-inch FHD 60Hz — Color Gray",
    price: "$489.00",
    priceNum: 489.0,
  },
  {
    id: "msi-thin-004",
    brand: "MSI",
    img: IMGS.msi_thin,
    badge: "new",
    name: "Thin A15 B7VE Ryzen 7 7735HS — 16GB DDR5 — 512GB — RTX4050 6GB — 15.6-inch FHD — Cosmos Gray",
    price: "$919.00",
    priceNum: 919.0,
  },
  {
    id: "asus-vivo-005",
    brand: "ASUS",
    img: IMGS.asus_vivo,
    badge: "new",
    name: "Vivobook 15 X1504VA QuietBlue Core7 150U — 16GB DDR4 — 1TB — Intel Graphics — 15.6-inch FHD",
    price: "$799.00",
    priceNum: 799.0,
  },
  {
    id: "asus-gaming-006",
    brand: "ASUS",
    img: IMGS.asus_gaming,
    badge: "new",
    name: "Vivobook Go14 E1404FA Black AMD R5 40 — 8GB — 512GB — AMD Radeon — 14-inch FHD",
    price: "$479.00",
    priceNum: 479.0,
  },
  {
    id: "hp-victus-007",
    brand: "HP",
    img: IMGS.hp_victus,
    badge: "new",
    name: "Victus 15 i7-13700H — 16GB — 512GB SSD — RTX4060 — 15.6-inch FHD IPS 144Hz — Win11H",
    price: "$899.00",
    priceNum: 899.0,
  },
  {
    id: "asus-tuf-008",
    brand: "ASUS",
    img: IMGS.asus_tuf,
    badge: "new",
    name: "TUF Gaming A15 FA506NCG Ryzen 7 7445HS — 8GB DDR5 — 512GB — RTX 3050 4GB — 15.6-inch",
    price: "$799.00",
    priceNum: 799.0,
  },
];

const hotDeals = [
  {
    id: "asus-tuf-deal-009",
    brand: "ASUS",
    img: IMGS.asus_tuf,
    badge: "sale",
    name: "TUF Gaming A15 FA506NCG — Ryzen 7 7445HS — 8GB DDR5 — 512GB — RTX 3050 4GB — 15.6-inch FHD",
    price: "$799.00",
    priceNum: 799.0,
    old: "$849.00",
  },
  {
    id: "logi-mouse-010",
    brand: "Logitech",
    img: IMGS.logitech_m,
    badge: "hot",
    name: "G502 X Plus Wireless Gaming Mouse — High Performance — Black",
    price: "$139.00",
    priceNum: 139.0,
    old: "$169.00",
  },
  {
    id: "asus-rog-011",
    brand: "ASUS",
    img: IMGS.rog_mon,
    badge: "sale",
    name: "ROG Swift 27-inch WQHD 240Hz G-SYNC Gaming Monitor PG27AQN",
    price: "$449.00",
    priceNum: 449.0,
    old: "$549.00",
  },
  {
    id: "logi-head-012",
    brand: "Logitech",
    img: IMGS.logitech_h,
    badge: "sale",
    name: "G733 LIGHTSPEED Wireless Gaming Headset — RGB — White",
    price: "$89.00",
    priceNum: 89.0,
    old: "$119.00",
  },
  {
    id: "hp-victus-deal-013",
    brand: "HP",
    img: IMGS.hp_victus,
    badge: "hot",
    name: "Victus 15 i7-13700H — 16GB — RTX 4060 — 15.6-inch FHD 144Hz — Win11H",
    price: "$899.00",
    priceNum: 899.0,
    old: "$999.00",
  },
  {
    id: "tplink-014",
    brand: "TP-Link",
    img: IMGS.tp_link,
    badge: "hot",
    name: "Archer AX73 AX5400 Dual Band Wi-Fi 6 Router",
    price: "$79.00",
    priceNum: 79.0,
    old: "$99.00",
  },
  {
    id: "msi-modern-deal-015",
    brand: "MSI",
    img: IMGS.msi_modern,
    badge: "sale",
    name: "Modern 14 F13MG Core i5 1334U — 8GB — 512GB — 14-inch FHD 60Hz — Color Gray",
    price: "$449.00",
    priceNum: 449.0,
    old: "$489.00",
  },
  {
    id: "asus-vivo-deal-016",
    brand: "ASUS",
    img: IMGS.asus_vivo,
    badge: "sale",
    name: "Vivobook 15 X1504VA Core7 150U — 16GB DDR4 — 1TB — Intel Graphics — FHD Win11H",
    price: "$749.00",
    priceNum: 749.0,
    old: "$799.00",
  },
];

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

let cart = JSON.parse(safeStorage.getItem("lhm_cart") || "[]");

function addToCart(productId, qty = 1) {
  const product = allProducts.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      brand: product.brand,
      name: product.name,
      img: product.img,
      price: product.price,
      priceNum: product.priceNum,
      qty: qty,
    });
  }

  safeStorage.setItem("lhm_cart", JSON.stringify(cart));
  updateAllBadges();
  showToast(`✅ ${product.brand} បានបញ្ចូល Cart x${qty}!`);
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  safeStorage.setItem("lhm_cart", JSON.stringify(cart));
  updateAllBadges();
  renderCartModal();
}

function changeQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  safeStorage.setItem("lhm_cart", JSON.stringify(cart));
  updateAllBadges();
  renderCartModal();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.priceNum * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function clearCart() {
  cart = [];
  safeStorage.setItem("lhm_cart", JSON.stringify(cart));
  updateAllBadges();
  renderCartModal();
}

function updateAllBadges() {
  const count = getCartCount();
  document
    .querySelectorAll(".cart-badge")
    .forEach((el) => (el.textContent = count));
  safeStorage.setItem("psc_cart", count);
}

function showToast(msg) {
  document.querySelectorAll(".cart-toast").forEach((t) => t.remove());
  const toast = document.createElement("div");
  toast.className = "cart-toast";
  toast.textContent = msg;
  document.body.appendChild(toast);

  if (!document.getElementById("cart-toast-style")) {
    const style = document.createElement("style");
    style.id = "cart-toast-style";
    style.textContent = `
      .cart-toast {
        position: fixed; bottom: 32px; right: 32px;
        background: linear-gradient(135deg, #1e40af, #3b82f6);
        color: #fff; padding: 14px 22px; border-radius: 10px;
        font-size: 14px; font-weight: 500; z-index: 99999;
        box-shadow: 0 8px 24px rgba(59,130,246,0.35);
        animation: lhm-toast-anim 2.8s ease forwards;
      }
      @keyframes lhm-toast-anim {
        0%   { opacity:0; transform:translateY(16px); }
        12%  { opacity:1; transform:translateY(0); }
        80%  { opacity:1; }
        100% { opacity:0; transform:translateY(8px); }
      }
    `;
    document.head.appendChild(style);
  }
  setTimeout(() => toast.remove(), 2800);
}

function openCartModal() {
  let modal = document.getElementById("lhm-cart-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "lhm-cart-modal";
    document.body.appendChild(modal);

    if (!document.getElementById("cart-modal-style")) {
      const style = document.createElement("style");
      style.id = "cart-modal-style";
      style.textContent = `
        #lhm-cart-modal {
          position:fixed; inset:0; z-index:99998;
          background:rgba(0,0,0,0.65); backdrop-filter:blur(4px);
          display:flex; align-items:flex-start; justify-content:flex-end;
          padding:80px 16px 16px;
        }
        .lhm-cart-box {
          background:#141720; border:1px solid #2a2f3e; border-radius:14px;
          width:420px; max-width:100%; max-height:80vh;
          display:flex; flex-direction:column;
          box-shadow:0 20px 60px rgba(0,0,0,0.6);
        }
        .lhm-cart-header {
          display:flex; justify-content:space-between; align-items:center;
          padding:18px 20px; border-bottom:1px solid #2a2f3e;
        }
        .lhm-cart-header h3 { color:#fff; font-size:18px; margin:0; }
        .lhm-cart-close { background:none; border:none; color:#aaa; font-size:22px; cursor:pointer; }
        .lhm-cart-close:hover { color:#fff; }
        .lhm-cart-items { overflow-y:auto; padding:12px 20px; flex:1; }
        .lhm-cart-empty { color:#888; text-align:center; padding:40px 0; font-size:15px; }
        .lhm-cart-item { display:flex; gap:14px; align-items:center; padding:12px 0; border-bottom:1px solid #1e2330; }
        .lhm-cart-item img { width:60px; height:50px; object-fit:contain; background:#1a1f2e; border-radius:8px; flex-shrink:0; }
        .lhm-cart-item-info { flex:1; min-width:0; }
        .lhm-cart-item-brand { color:#3b82f6; font-size:11px; font-weight:600; }
        .lhm-cart-item-name { color:#ddd; font-size:12px; line-height:1.4; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
        .lhm-cart-item-price { color:#fff; font-size:14px; font-weight:700; margin-top:4px; }
        .lhm-cart-item-ctrl { display:flex; align-items:center; gap:8px; margin-top:6px; }
        .lhm-qty-btn { width:24px; height:24px; border-radius:6px; border:1px solid #3b4460; background:#1e2330; color:#fff; font-size:16px; cursor:pointer; display:flex; align-items:center; justify-content:center; }
        .lhm-qty-btn:hover { background:#3b82f6; border-color:#3b82f6; }
        .lhm-qty-num { color:#fff; font-size:14px; min-width:20px; text-align:center; }
        .lhm-remove-btn { background:none; border:none; color:#ef4444; cursor:pointer; font-size:18px; margin-left:auto; padding:0 4px; }
        .lhm-remove-btn:hover { color:#ff6b6b; }
        .lhm-cart-footer { padding:16px 20px; border-top:1px solid #2a2f3e; }
        .lhm-cart-total { display:flex; justify-content:space-between; color:#fff; font-size:16px; font-weight:700; margin-bottom:14px; }
        .lhm-cart-total span:last-child { color:#3b82f6; }
        .lhm-checkout-btn { width:100%; padding:13px; border:none; border-radius:10px; background:linear-gradient(135deg,#1d4ed8,#3b82f6); color:#fff; font-size:15px; font-weight:700; cursor:pointer; transition:opacity .2s; }
        .lhm-checkout-btn:hover { opacity:.88; }
        .lhm-clear-btn { width:100%; padding:9px; margin-top:8px; border-radius:10px; border:1px solid #3b4460; background:transparent; color:#aaa; font-size:13px; cursor:pointer; transition:color .2s; }
        .lhm-clear-btn:hover { color:#ef4444; border-color:#ef4444; }
      `;
      document.head.appendChild(style);
    }
  }

  renderCartModal();
  modal.style.display = "flex";
  modal.onclick = (e) => {
    if (e.target === modal) closeCartModal();
  };
}

function closeCartModal() {
  const modal = document.getElementById("lhm-cart-modal");
  if (modal) modal.style.display = "none";
}

function renderCartModal() {
  const modal = document.getElementById("lhm-cart-modal");
  if (!modal) return;

  const itemsHTML =
    cart.length === 0 ?
      `<div class="lhm-cart-empty">🛒 Cart empty</div>`
    : cart
        .map(
          (item) => `
        <div class="lhm-cart-item">
          <img src="${item.img}" alt="${item.brand}">
          <div class="lhm-cart-item-info">
            <div class="lhm-cart-item-brand">${item.brand}</div>
            <div class="lhm-cart-item-name">${item.name}</div>
            <div class="lhm-cart-item-price">${item.price}</div>
            <div class="lhm-cart-item-ctrl">
              <button class="lhm-qty-btn" onclick="changeQty('${item.id}',-1)">−</button>
              <span class="lhm-qty-num">${item.qty}</span>
              <button class="lhm-qty-btn" onclick="changeQty('${item.id}',1)">+</button>
              <button class="lhm-remove-btn" onclick="removeFromCart('${item.id}')" title="Remove">🗑</button>
            </div>
          </div>
        </div>`,
        )
        .join("");

  const total = getCartTotal().toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

  modal.innerHTML = `
    <div class="lhm-cart-box">
      <div class="lhm-cart-header">
        <h3>🛒 Cart (${getCartCount()} items)</h3>
        <button class="lhm-cart-close" onclick="closeCartModal()">✕</button>
      </div>
      <div class="lhm-cart-items">${itemsHTML}</div>
      ${
        cart.length > 0 ?
          `
        <div class="lhm-cart-footer">
          <div class="lhm-cart-total"><span>Total</span><span>${total}</span></div>
          <button class="lhm-checkout-btn" onclick="window.location.href='checkout.html'">Proceed to Checkout</button>
          <button class="lhm-clear-btn" onclick="clearCart()">Clear Cart</button>
        </div>`
        : ""
      }
    </div>`;
}

let wishCount = parseInt(safeStorage.getItem("psc_wish") || "0");

function updateWishBadge() {
  safeStorage.setItem("psc_wish", wishCount);
  document
    .querySelectorAll(".badge:not(.cart-badge)")
    .forEach((el) => (el.textContent = wishCount));
}

function splitProductName(name) {
  const parts = name.split("—").map((s) => s.trim());
  return { title: parts[0], specs: parts.slice(1) };
}

function buildProductGrid(products, targetId) {
  const badgeMap = { new: "b-new", hot: "b-hot", sale: "b-sale" };
  const el = document.getElementById(targetId);
  if (!el) return;
  el.innerHTML = products
    .map(
      (p) => `
    <div class="prod-card" data-id="${p.id}">
      ${p.badge ? `<div class="prod-badge ${badgeMap[p.badge]}">${p.badge}</div>` : ""}
      <div class="prod-img-wrap" style="cursor:pointer" onclick="location.href='product.html?id=${p.id}'">
        <img class="prod-img" src="${p.img}" alt="${p.brand}" onerror="this.parentElement.style.background='var(--bg4)'">
      </div>
      <div class="prod-brand">${p.brand}</div>
      <div class="prod-name" style="cursor:pointer" onclick="location.href='product.html?id=${p.id}'">${p.name}</div>
      <div class="prod-price">${p.price}${p.old ? `<s>${p.old}</s>` : ""}</div>
      <div class="prod-actions">
        <button class="btn-icon" title="Add to cart" data-id="${p.id}">
          <svg viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        </button>
        <button class="btn-icon" title="Wishlist" data-id="${p.id}">
          <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <button class="btn-details" onclick="location.href='product.html?id=${p.id}'">Details</button>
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

function initFilters() {
  const btns = document.querySelectorAll(".filter-btn");
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
}

let pdQty = 1;

function renderProductPage() {
  const wrap = document.getElementById("productDetail");
  if (!wrap) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const p = allProducts.find((x) => x.id === id);

  if (!p) {
    wrap.innerHTML = `
      <div class="pd-notfound">
        <h2>រកមិនឃើញផលិតផល</h2>
        <p>ផលិតផលនេះប្រហែលជាមិនមាន ឬត្រូវបានដកចេញ។</p>
        <a href="portfolio.html" class="btn-hero-primary" style="margin-top:16px;display:inline-flex">Back to Products</a>
      </div>`;
    return;
  }

  const { title, specs } = splitProductName(p.name);
  const badgeMap = { new: "b-new", hot: "b-hot", sale: "b-sale" };

  document.title = title + " — LHM Computer";

  const bcEl = document.getElementById("pdBreadcrumbName");
  if (bcEl) bcEl.textContent = title;

  wrap.innerHTML = `
    <div class="pd-img-wrap">
      ${p.badge ? `<div class="prod-badge ${badgeMap[p.badge]}">${p.badge}</div>` : ""}
      <img src="${p.img}" alt="${p.brand}" onerror="this.style.opacity='0'">
    </div>
    <div class="pd-info">
      <div class="pd-brand">${p.brand}</div>
      <h1 class="pd-title">${title}</h1>
      <div class="pd-price-row">
        <span class="pd-price">${p.price}</span>
        ${p.old ? `<span class="pd-old-price">${p.old}</span>` : ""}
      </div>
      ${
        specs.length ?
          `
        <div class="pd-specs">
          ${specs.map((sp) => `<div class="pd-spec-item"><span class="spec-dot"></span>${sp}</div>`).join("")}
        </div>`
        : ""
      }
      <div class="pd-qty-row">
        <span class="pd-qty-label">Quantity</span>
        <div class="qty-stepper">
          <button class="qty-btn" onclick="pdChangeQty(-1)">−</button>
          <span class="qty-val" id="pdQtyVal">1</span>
          <button class="qty-btn" onclick="pdChangeQty(1)">+</button>
        </div>
      </div>
      <div class="pd-actions">
        <button class="btn-hero-outline" id="pdAddCart">
          <svg viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          Add to Cart
        </button>
        <button class="btn-hero-primary" id="pdBuyNow">
          <svg viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          Buy Now
        </button>
      </div>
      <p class="pd-note">
        ✓ ធានាគុណភាពពិតប្រាកដ &nbsp;·&nbsp; ✓ ដឹកជញ្ជូនទូទាំងប្រទេស &nbsp;·&nbsp; ✓ ជួសជុលដោយអ្នកជំនាញ
      </p>
    </div>`;

  pdQty = 1;

  document.getElementById("pdAddCart").addEventListener("click", () => {
    addToCart(p.id, pdQty);
  });
  document.getElementById("pdBuyNow").addEventListener("click", () => {
    addToCart(p.id, pdQty);
    window.location.href = "checkout.html";
  });

  const related = allProducts
    .filter((x) => x.brand === p.brand && x.id !== p.id)
    .slice(0, 4);
  if (related.length) {
    buildProductGrid(related, "relatedGrid");
  } else {
    const relSection = document.getElementById("relatedSection");
    if (relSection) relSection.style.display = "none";
  }
}

function pdChangeQty(delta) {
  pdQty = Math.max(1, pdQty + delta);
  const el = document.getElementById("pdQtyVal");
  if (el) el.textContent = pdQty;
}

document.addEventListener("DOMContentLoaded", () => {
  initSlider();
  buildMarquee("marquee");
  buildCategories("catGrid");
  buildProductGrid(newArrivals, "newGrid");
  buildProductGrid(hotDeals, "hotGrid");
  initFilters();

  updateAllBadges();
  updateWishBadge();

  document.querySelectorAll(".nav-btn[title='Cart']").forEach((btn) => {
    btn.style.cursor = "pointer";
    btn.removeAttribute("onclick");
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openCartModal();
    });
  });

  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest(".btn-icon[title='Add to cart']");
    if (addBtn) {
      const id = addBtn.dataset.id;
      if (id) addToCart(id, 1);
    }
    if (e.target.closest(".btn-icon[title='Wishlist']")) {
      wishCount++;
      updateWishBadge();
      showToast("❤️ Added to Wishlist!");
    }
  });

  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a:not(.nav-promo)").forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href") === path) a.classList.add("active");
  });

  renderProductPage();
});

window.changeSlide = changeSlide;
window.goSlide = goSlide;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.changeQty = changeQty;
window.clearCart = clearCart;
window.openCartModal = openCartModal;
window.closeCartModal = closeCartModal;
window.pdChangeQty = pdChangeQty;
