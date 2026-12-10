const FALLBACK_PRODUCTS = [
  {
    id: 1,
    name: "Royal Mukhallat Oud",
    category: "Pure Attars",
    note: "Woody & Oud",
    badge: "Bestseller",
    rating: 4.9,
    reviews: 312,
    inStock: true,
    images: [
      "images/products/oud-1-front.jpg",
      "images/products/oud-1-box.jpg",
      "images/products/oud-1-spray.jpg",
      "images/products/oud-1-angle.jpg"
    ],
    variants: [
      { size: "6ml Roll-On", price: 699, mrp: 999 },
      { size: "12ml Crystal Bottle", price: 1249, mrp: 1799 },
      { size: "24ml Royal Decanter", price: 2299, mrp: 3199 }
    ],
    topNotes: "Kashmiri Saffron, Calabrian Bergamot",
    heartNotes: "Aged Cambodian Oud, Damask Rose",
    baseNotes: "Warm Amber, Mysore Sandalwood",
    description: "Distilled using traditional copper deg-bhapka methods, Royal Mukhallat Oud offers 14+ hours of rich woody projection without alcohol."
  },
  {
    id: 2,
    name: "Velvet Damascus Rose",
    category: "French Perfumes",
    note: "Floral & Rose",
    badge: "Trending",
    rating: 4.8,
    reviews: 198,
    inStock: true,
    images: [
      "images/products/rose-2-front.jpg",
      "images/products/rose-2-box.jpg",
      "images/products/rose-2-angle.jpg"
    ],
    variants: [
      { size: "50ml EDP", price: 1499, mrp: 2199 },
      { size: "100ml EDP", price: 2499, mrp: 3499 }
    ],
    topNotes: "Pink Pepper, Turkish Lychee",
    heartNotes: "Damask Rose, Velvet Peony",
    baseNotes: "White Musk, Cashmere Wood",
    description: "An opulent French-style Eau de Parfum blending velvety rose petals with subtle spice and modern musk."
  },
  {
    id: 3,
    name: "Kashmiri White Musk",
    category: "Pure Attars",
    note: "White Musk",
    badge: "Alcohol-Free",
    rating: 4.7,
    reviews: 145,
    inStock: true,
    images: [
      "images/products/musk-3-front.jpg",
      "images/products/musk-3-angle.jpg"
    ],
    variants: [
      { size: "6ml Roll-On", price: 499, mrp: 799 },
      { size: "12ml Crystal Bottle", price: 899, mrp: 1399 }
    ],
    topNotes: "White Lily, Fresh Aldehydes",
    heartNotes: "Cotton Blossom, Iris",
    baseNotes: "Creamy White Musk, Vanilla Bean",
    description: "Clean, comforting, and pure—ideal for daily wear, office settings, and layering under stronger ouds."
  },
  {
    id: 4,
    name: "Imperial Shahi Gift Box",
    category: "Gift Sets",
    note: "Amber & Spicy",
    badge: "Wedding Special",
    rating: 5.0,
    reviews: 84,
    inStock: true,
    images: [
      "images/products/gift-4-box.jpg",
      "images/products/gift-4-inside.jpg"
    ],
    variants: [
      { size: "4 x 6ml Assorted Box", price: 1999, mrp: 2999 }
    ],
    topNotes: "Cardamom, Cinnamon Bark",
    heartNotes: "Oud, Jasmine Sambac",
    baseNotes: "Benzoin, Aged Amber",
    description: "Presented in a velvet-lined gold-embossed keepsake box with four signature attar flacons."
  }
];

const FALLBACK_IMAGE_DATA_URI =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="#F3EFE6"/>
      <rect x="235" y="130" width="130" height="45" rx="8" fill="#161616"/>
      <rect x="255" y="100" width="90" height="32" rx="6" fill="#D4AF37"/>
      <rect x="195" y="185" width="210" height="260" rx="22" fill="#FFFFFF" stroke="#D4AF37" stroke-width="4"/>
      <text x="300" y="270" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="bold" fill="#161616">ANANT PERFUMES</text>
      <text x="300" y="305" text-anchor="middle" font-family="Georgia, serif" font-size="19" font-weight="bold" fill="#161616">FRAGRANCE</text>
      <text x="300" y="338" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#8A6D1B">Photo Coming Soon</text>
      <text x="300" y="495" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#666666">Place image in images/products/</text>
    </svg>
  `);

function handleImageFallback(imgEl) {
  if (!imgEl || imgEl.dataset.fallbackApplied === "true") return;
  imgEl.dataset.fallbackApplied = "true";
  imgEl.src = FALLBACK_IMAGE_DATA_URI;
}

let STORE_PRODUCTS = [...FALLBACK_PRODUCTS];
let cart = JSON.parse(localStorage.getItem("perfume_cart") || "[]");

async function loadCatalogData() {
  if (STORE_CONFIG.googleSheetApiUrl) {
    try {
      const res = await fetch(STORE_CONFIG.googleSheetApiUrl);
      const data = await res.json();
      if (data.products && data.products.length) {
        STORE_PRODUCTS = data.products.map(p => ({
          ...p,
          images: Array.isArray(p.images) && p.images.length
            ? p.images
            : [FALLBACK_IMAGE_DATA_URI]
        }));
      }
    } catch (e) {
      console.warn("Loaded fallback catalog:", e);
    }
  }
  return STORE_PRODUCTS;
}

function injectLayoutShell(activePage) {
  const headerHTML = `
    <div class="bg-[#111111] text-[#D4AF37] text-xs py-2 px-4 text-center tracking-wider uppercase border-b border-zinc-800">
      Free Pan-India Shipping Above ₹999 • Extra ${STORE_CONFIG.comboDiscountPercent}% Off on 2+ Bottles
    </div>
    <header class="sticky top-0 z-40 bg-[#161616] text-white shadow-lg">
      <div class="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <a href="index.html" class="brand-font text-xl md:text-2xl font-bold tracking-widest text-[#D4AF37]">
          ${STORE_CONFIG.brandName}
        </a>

        <form onsubmit="handleGlobalSearch(event)" class="flex-1 max-w-xl order-3 md:order-2 w-full">
          <div class="flex rounded-lg overflow-hidden bg-white text-zinc-900">
            <input type="text" id="globalSearchInput" placeholder="Search attars, oud, rose, gift sets..." class="w-full px-4 py-2 text-sm outline-none" />
            <button type="submit" class="bg-[#D4AF37] text-black px-4 font-bold text-sm hover:bg-[#c5a028]">Search</button>
          </div>
        </form>

        <div class="order-2 md:order-3 flex items-center gap-4">
          <nav class="hidden lg:flex items-center gap-6 text-sm font-medium">
            <a href="index.html" class="${activePage === 'home' ? 'text-[#D4AF37]' : 'text-zinc-300 hover:text-white'}">Home</a>
            <a href="shop.html" class="${activePage === 'shop' ? 'text-[#D4AF37]' : 'text-zinc-300 hover:text-white'}">Shop All</a>
            <a href="about.html" class="${activePage === 'about' ? 'text-[#D4AF37]' : 'text-zinc-300 hover:text-white'}">Our Craft</a>
            <a href="contact.html" class="${activePage === 'contact' ? 'text-[#D4AF37]' : 'text-zinc-300 hover:text-white'}">Contact</a>
          </nav>
          <button onclick="toggleCart(true)" class="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-lg border border-zinc-700 transition">
            <span class="text-sm font-semibold">Bag</span>
            <span id="cartCount" class="bg-[#D4AF37] text-black text-xs font-bold px-2 py-0.5 rounded-full">0</span>
          </button>
        </div>
      </div>
      <div class="lg:hidden bg-[#1F1F1F] border-t border-zinc-800 px-4 py-2 flex justify-around text-xs text-zinc-300">
        <a href="index.html" class="${activePage === 'home' ? 'text-[#D4AF37] font-bold' : ''}">Home</a>
        <a href="shop.html" class="${activePage === 'shop' ? 'text-[#D4AF37] font-bold' : ''}">Shop All</a>
        <a href="about.html" class="${activePage === 'about' ? 'text-[#D4AF37] font-bold' : ''}">Our Craft</a>
        <a href="contact.html" class="${activePage === 'contact' ? 'text-[#D4AF37] font-bold' : ''}">Contact</a>
      </div>
    </header>
  `;

  const footerAndDrawerHTML = `
    <footer class="bg-[#111111] text-zinc-400 border-t border-zinc-800 mt-16">
      <div class="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div>
          <h3 class="brand-font text-lg font-bold text-[#D4AF37] mb-3">${STORE_CONFIG.brandName}</h3>
          <p class="leading-relaxed">100% Alcohol-Free Traditional Attars, Aged Cambodian Ouds, and Long-Lasting Eau de Parfums delivered across India.</p>
        </div>
        <div>
          <h4 class="text-white font-bold uppercase tracking-wider text-xs mb-3">Quick Links</h4>
          <ul class="space-y-2">
            <li><a href="shop.html?cat=Pure%20Attars" class="hover:text-[#D4AF37]">Pure Roll-On Attars</a></li>
            <li><a href="shop.html?cat=French%20Perfumes" class="hover:text-[#D4AF37]">French Perfumes (EDP)</a></li>
            <li><a href="shop.html?cat=Gift%20Sets" class="hover:text-[#D4AF37]">Wedding & Luxury Gift Boxes</a></li>
            <li><a href="about.html" class="hover:text-[#D4AF37]">Our Distillation Heritage</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-white font-bold uppercase tracking-wider text-xs mb-3">Boutique & Support</h4>
          <p>${STORE_CONFIG.storeAddress}</p>
          <p class="mt-2">${STORE_CONFIG.storeHours}</p>
          <a href="https://wa.me/${STORE_CONFIG.whatsappNumber}" target="_blank" class="inline-block mt-3 text-[#25D366] font-semibold hover:underline">
            Chat on WhatsApp →
          </a>
        </div>
      </div>
      <div class="text-center text-xs py-4 border-t border-zinc-900 text-zinc-500">
        © ${new Date().getFullYear()} ${STORE_CONFIG.brandName}. All Rights Reserved.
      </div>
    </footer>

    <div id="cartDrawer" class="fixed inset-0 bg-black/60 z-50 hidden justify-end">
      <div class="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
        <div class="p-5 bg-[#161616] text-white flex justify-between items-center">
          <h2 class="brand-font text-lg font-bold text-[#D4AF37]">Your Fragrance Bag</h2>
          <button onclick="toggleCart(false)" class="text-2xl leading-none">&times;</button>
        </div>
        <div id="cartItems" class="flex-1 overflow-y-auto p-5 space-y-4"></div>
        <div class="p-5 border-t bg-stone-50 space-y-3">
          <div id="priceBreakdown" class="text-sm space-y-1 border-b pb-3"></div>
          <input type="text" id="custName" placeholder="Your Full Name *" class="w-full px-3 py-2 text-sm border rounded-lg" />
          <input type="text" id="custCity" placeholder="City & Pincode *" class="w-full px-3 py-2 text-sm border rounded-lg" />
          <textarea id="custAddress" rows="2" placeholder="Complete Delivery Address *" class="w-full px-3 py-2 text-sm border rounded-lg"></textarea>
          <button onclick="checkoutWhatsApp()" class="w-full py-3 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#1ebe5d] transition shadow-md">
            Complete Order on WhatsApp
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("appHeader").innerHTML = headerHTML;
  document.getElementById("appFooter").innerHTML = footerAndDrawerHTML;
  renderCart();
}

function handleGlobalSearch(e) {
  e.preventDefault();
  const q = document.getElementById("globalSearchInput").value.trim();
  window.location.href = `shop.html?q=${encodeURIComponent(q)}`;
}

function addItemToCart(productId, variantIndex = 0, qty = 1) {
  const p = STORE_PRODUCTS.find(x => Number(x.id) === Number(productId));
  if (!p) return;
  const v = p.variants[variantIndex] || p.variants[0];
  const key = `${p.id}-${v.size}`;
  const existing = cart.find(item => item.key === key);
  if (existing) existing.qty += qty;
  else cart.push({
    key,
    id: p.id,
    name: p.name,
    image: (p.images && p.images[0]) || FALLBACK_IMAGE_DATA_URI,
    size: v.size,
    price: v.price,
    qty
  });
  saveCart();
  toggleCart(true);
}

function updateCartQty(key, delta) {
  const idx = cart.findIndex(i => i.key === key);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
}

function saveCart() {
  localStorage.setItem("perfume_cart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById("cartCount");
  if (badge) badge.textContent = totalQty;

  const box = document.getElementById("cartItems");
  if (!box) return;
  if (!cart.length) {
    box.innerHTML = `<p class="text-center text-zinc-400 text-sm py-12">Your fragrance bag is empty.</p>`;
    document.getElementById("priceBreakdown").innerHTML = "";
    return;
  }

  box.innerHTML = cart.map(i => `
    <div class="flex gap-3 items-center border-b pb-3">
      <img src="${i.image || FALLBACK_IMAGE_DATA_URI}" alt="${i.name}" onerror="handleImageFallback(this)" class="w-14 h-14 object-cover rounded-lg border" />
      <div class="flex-1">
        <p class="font-bold text-sm">${i.name}</p>
        <p class="text-xs text-zinc-500">${i.size} • ₹${i.price}</p>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="updateCartQty('${i.key}', -1)" class="w-6 h-6 border rounded font-bold">-</button>
        <span class="text-sm font-bold">${i.qty}</span>
        <button onclick="updateCartQty('${i.key}', 1)" class="w-6 h-6 border rounded font-bold">+</button>
      </div>
    </div>
  `).join("");

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = totalQty >= 2 ? Math.round(subtotal * (STORE_CONFIG.comboDiscountPercent / 100)) : 0;
  const total = subtotal - discount;

  document.getElementById("priceBreakdown").innerHTML = `
    <div class="flex justify-between"><span>Subtotal:</span><span>₹${subtotal}</span></div>
    <div class="flex justify-between text-green-700"><span>Combo Discount (${STORE_CONFIG.comboDiscountPercent}%):</span><span>-₹${discount}</span></div>
    <div class="flex justify-between font-bold text-base pt-1"><span>Total Payable:</span><span>₹${total}</span></div>
  `;
}

function toggleCart(open) {
  const el = document.getElementById("cartDrawer");
  if (!el) return;
  el.classList.toggle("hidden", !open);
  el.classList.toggle("flex", open);
}

function checkoutWhatsApp() {
  if (!cart.length) return alert("Please add at least one fragrance to your bag.");
  const name = document.getElementById("custName").value.trim();
  const city = document.getElementById("custCity").value.trim();
  const addr = document.getElementById("custAddress").value.trim();
  if (!name || !city || !addr) return alert("Please enter your Name, City/Pincode, and Address.");

  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = totalQty >= 2 ? Math.round(subtotal * (STORE_CONFIG.comboDiscountPercent / 100)) : 0;
  const total = subtotal - discount;

  const lines = cart.map((i, idx) => `${idx + 1}. *${i.name}* (${i.size}) x ${i.qty} = ₹${i.price * i.qty}`).join("\n");
  const msg = `*NEW ORDER - ${STORE_CONFIG.brandName}*\n\n${lines}\n\n*Subtotal:* ₹${subtotal}\n*Combo Discount:* -₹${discount}\n*Payable Total:* ₹${total}\n\n*Delivery Details:*\nName: ${name}\nCity/Pincode: ${city}\nAddress: ${addr}`;

  window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
}