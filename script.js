/* ============================================================
   LUMIÈRE JEWELS — Main Application Script
   ============================================================ */

/* ---------- PRODUCT DATA ---------- */
const PRODUCTS = [
  { id: 1, name: "Aurora Diamond Ring", category: "rings", price: 485, originalPrice: 620, image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80", images: ["https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80","https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80","https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80","https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80"], tag: "sale", description: "A breathtaking solitaire ring featuring a 0.75ct ethically-sourced diamond set in 18K rose gold. The delicate band is designed to catch the light from every angle.", sizes: ["5","6","7","8","9"], bestseller: true, newArrival: false },
  { id: 2, name: "Celestial Pearl Necklace", category: "necklaces", price: 295, image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=80", images: ["https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&q=80","https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80","https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80","https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&q=80"], tag: "new", description: "Freshwater pearls strung on a delicate 18K gold chain. Each pearl is hand-selected for its luminous quality and perfect roundness.", sizes: ["16\"","18\"","20\""], bestseller: true, newArrival: true },
  { id: 3, name: "Rose Gold Hoop Earrings", category: "earrings", price: 175, image: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=600&q=80", images: ["https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=800&q=80","https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&q=80","https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=800&q=80","https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=800&q=80"], description: "Classic medium-sized hoops in polished 18K rose gold. Lightweight and comfortable for everyday wear, with a secure click-top closure.", sizes: ["Small","Medium","Large"], bestseller: true, newArrival: false },
  { id: 4, name: "Diamond Tennis Bracelet", category: "bracelets", price: 895, originalPrice: 1100, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80", images: ["https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80","https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80","https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80","https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80"], tag: "sale", description: "A timeless tennis bracelet featuring 3 carats of brilliant-cut diamonds in a continuous line of 18K white gold. Secured with a hidden clasp.", sizes: ["6.5\"","7\"","7.5\""], bestseller: true, newArrival: false },
  { id: 5, name: "Emerald Heart Pendant", category: "pendants", price: 425, image: "https://images.unsplash.com/photo-1617038260897-41a1f14988c0?w=600&q=80", images: ["https://images.unsplash.com/photo-1617038260898-68d2cf64d27a?w=800&q=80","https://images.unsplash.com/photo-1617038260897-41a1f14988c0?w=800&q=80","https://images.unsplash.com/photo-1617038260897-41a1f14988c0?w=800&q=80","https://images.unsplash.com/photo-1617038260897-41a1f14988c0?w=800&q=80"], tag: "new", description: "A heart-shaped Colombian emerald suspended from a delicate 18K gold chain. Symbol of love, renewal, and timeless beauty.", sizes: ["16\"","18\""], bestseller: false, newArrival: true },
  { id: 6, name: "Vintage Sapphire Ring", category: "rings", price: 720, image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&q=80", images: ["https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80","https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80","https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80","https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80"], description: "An heirloom-inspired ring featuring a deep blue sapphire surrounded by a halo of diamonds. Set in 18K white gold with milgrain detailing.", sizes: ["5","6","7","8"], bestseller: false, newArrival: true },
  { id: 7, name: "Layered Gold Chain Set", category: "necklaces", price: 245, image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80", images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80","https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&q=80","https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80","https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80"], tag: "new", description: "Three delicate 18K gold chains of varying lengths, designed to be worn together or separately. The perfect everyday layering set.", sizes: ["One Size"], bestseller: true, newArrival: true },
  { id: 8, name: "Diamond Stud Earrings", category: "earrings", price: 560, image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&q=80", images: ["https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&q=80","https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=800&q=80","https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&q=80","https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&q=80"], description: "Classic 1-carat total weight diamond studs in 18K white gold. Four-prong setting allows maximum light to enter each stone.", sizes: ["0.5ct","1ct","1.5ct"], bestseller: true, newArrival: false },
  { id: 9, name: "Charm Link Bracelet", category: "bracelets", price: 315, originalPrice: 395, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80", images: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80","https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80","https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80","https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80"], tag: "sale", description: "A playful charm bracelet featuring five hand-crafted 18K gold charms on a delicate cable chain. Each charm tells a story.", sizes: ["6.5\"","7\"","7.5\""], bestseller: false, newArrival: true },
  { id: 10, name: "Initial Letter Pendant", category: "pendants", price: 145, image: "https://images.unsplash.com/photo-1617038260898-68d2cf64d27a?w=600&q=80", images: ["https://images.unsplash.com/photo-1617038260898-68d2cf64d27a?w=800&q=80","https://images.unsplash.com/photo-1617038260897-41a1f14988c0?w=800&q=80","https://images.unsplash.com/photo-1617038260898-68d2cf64d27a?w=800&q=80","https://images.unsplash.com/photo-1617038260898-68d2cf64d27a?w=800&q=80"], description: "Personalize your style with a custom initial pendant in 18K gold. Hand-engraved and finished with a delicate cable chain.", sizes: ["16\"","18\"","20\""], bestseller: false, newArrival: true },
  { id: 11, name: "Eternity Band Ring", category: "rings", price: 1250, image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80", images: ["https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80","https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80","https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80","https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80"], tag: "new", description: "A full eternity band featuring 2 carats of round brilliant diamonds in a shared-prong 18K white gold setting. Pure elegance.", sizes: ["5","6","7","8","9"], bestseller: false, newArrival: true },
  { id: 12, name: "Bar Pendant Necklace", category: "necklaces", price: 185, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&q=80", images: ["https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&q=80","https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80","https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&q=80","https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&q=80"], description: "A minimalist horizontal bar pendant in 18K gold, engraved with a personal message on the reverse. Comes on a delicate 18-inch chain.", sizes: ["16\"","18\""], bestseller: false, newArrival: false },
  { id: 13, name: "Teardrop Pearl Earrings", category: "earrings", price: 225, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&q=80", images: ["https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&q=80","https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=800&q=80","https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&q=80","https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&q=80"], tag: "new", description: "Lustrous teardrop freshwater pearls suspended from delicate 18K gold French wire hooks. Timeless elegance for any occasion.", sizes: ["One Size"], bestseller: false, newArrival: true },
  { id: 14, name: "Cuff Link Bracelet", category: "bracelets", price: 395, image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80", images: ["https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80","https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80","https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80","https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80"], description: "A bold open cuff bracelet in polished 18K gold with tapered ends. Adjustable fit for most wrist sizes.", sizes: ["Small","Medium","Large"], bestseller: true, newArrival: false },
  { id: 15, name: "Moonstone Ring", category: "rings", price: 345, originalPrice: 420, image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=80", images: ["https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&q=80","https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80","https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&q=80","https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&q=80"], tag: "sale", description: "A rainbow moonstone cabochon set in an ornate 18K gold bezel with delicate milgrain edges. Mystical and romantic.", sizes: ["5","6","7","8"], bestseller: false, newArrival: false },
  { id: 16, name: "Chain Link Necklace", category: "necklaces", price: 385, image: "https://images.unsplash.com/photo-1617038260897-41a1f14988c0?w=600&q=80", images: ["https://images.unsplash.com/photo-1617038260897-41a1f14988c0?w=800&q=80","https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80","https://images.unsplash.com/photo-1617038260897-41a1f14988c0?w=800&q=80","https://images.unsplash.com/photo-1617038260897-41a1f14988c0?w=800&q=80"], description: "A bold yet refined chain link necklace in 18K yellow gold. Each link is individually hand-finished for a luxurious feel.", sizes: ["16\"","18\"","20\""], bestseller: false, newArrival: true }
];

/* ---------- STATE MANAGEMENT ---------- */
const state = {
  cart: JSON.parse(localStorage.getItem('lumiere_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('lumiere_wishlist') || '[]'),
  currentRoute: 'home',
  currentFilter: 'all',
  currentSort: 'featured',
  priceFilter: 'all'
};

const saveState = () => {
  localStorage.setItem('lumiere_cart', JSON.stringify(state.cart));
  localStorage.setItem('lumiere_wishlist', JSON.stringify(state.wishlist));
};

/* ---------- UTILITIES ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const formatPrice = (n) => `$${n.toFixed(2)}`;
const escapeHtml = (str) => str.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const showToast = (message, type = 'success') => {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icon = type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle';
  toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
  $('#toastContainer').appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100%)'; }, 2500);
  setTimeout(() => toast.remove(), 3000);
};

/* ---------- ROUTING ---------- */
const navigateTo = (route, options = {}) => {
  state.currentRoute = route;
  $$('.page').forEach(p => p.classList.remove('active'));
  const page = $(`#page-${route}`);
  if (page) page.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Update nav active state
  $$('.nav-list a').forEach(a => a.classList.remove('active'));
  const navLink = $(`.nav-list a[data-route="${route}"]`);
  if (navLink) navLink.classList.add('active');

  // Close mobile menu
  $('#mainNav').classList.remove('open');

  // Render page-specific content
  if (route === 'shop') renderShop(options.filter);
  if (route === 'product') renderProductDetail(options.productId);
  if (route === 'wishlist') renderWishlist();
  if (route === 'cart') renderCart();
  if (route === 'checkout') renderCheckout();

  // Update URL hash
  if (window.location.hash !== `#${route}`) {
    history.pushState(null, '', `#${route}`);
  }
};

/* ---------- PRODUCT CARD RENDERING ---------- */
const renderProductCard = (product) => {
  const inWishlist = state.wishlist.includes(product.id);
  const priceHtml = product.originalPrice
    ? `<span class="price-current">${formatPrice(product.price)}</span><span class="price-original">${formatPrice(product.originalPrice)}</span>`
    : `<span class="price-current">${formatPrice(product.price)}</span>`;

  const tagHtml = product.tag ? `<span class="product-tag ${product.tag}">${product.tag === 'sale' ? 'Sale' : 'New'}</span>` : '';

  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-image">
        ${tagHtml}
        <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy"/>
        <div class="product-actions">
          <button class="product-action-btn ${inWishlist ? 'active' : ''}" data-action="wishlist" data-id="${product.id}" aria-label="Add to wishlist">
            <i class="fas fa-heart"></i>
          </button>
        </div>
        <button class="quick-view-btn" data-action="quickview" data-id="${product.id}">Quick View</button>
      </div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3 class="product-name"><a href="#product" data-route="product" data-product="${product.id}">${escapeHtml(product.name)}</a></h3>
        <div class="product-price">${priceHtml}</div>
        <button class="add-to-cart-btn" data-action="addcart" data-id="${product.id}">Add to Bag</button>
      </div>
    </article>
  `;
};

/* ---------- HOME PAGE ---------- */
const renderHome = () => {
  const bestSellers = PRODUCTS.filter(p => p.bestseller).slice(0, 8);
  const newArrivals = PRODUCTS.filter(p => p.newArrival).slice(0, 8);
  $('#bestSellersGrid').innerHTML = bestSellers.map(renderProductCard).join('');
  $('#newArrivalsGrid').innerHTML = newArrivals.map(renderProductCard).join('');
};

/* ---------- SHOP PAGE ---------- */
const renderShop = (filter = null) => {
  if (filter) {
    state.currentFilter = filter;
    const radio = $(`.shop-filters input[name="category"][value="${filter}"]`);
    if (radio) radio.checked = true;
  }

  let filtered = [...PRODUCTS];

  // Category filter
  if (state.currentFilter !== 'all') {
    filtered = filtered.filter(p => p.category === state.currentFilter);
  }

  // Price filter
  if (state.priceFilter !== 'all') {
    const [min, max] = state.priceFilter.split('-').map(Number);
    filtered = filtered.filter(p => p.price >= min && p.price <= max);
  }

  // Sort
  switch (state.currentSort) {
    case 'price-low': filtered.sort((a, b) => a.price - b.price); break;
    case 'price-high': filtered.sort((a, b) => b.price - a.price); break;
    case 'name': filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
    case 'newest': filtered.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0)); break;
  }

  $('#shopGrid').innerHTML = filtered.length
    ? filtered.map(renderProductCard).join('')
    : `<div class="empty-state" style="grid-column:1/-1;"><i class="fas fa-search"></i><h3>No products found</h3><p>Try adjusting your filters.</p></div>`;
  $('#productCount').textContent = `${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
};

/* ---------- PRODUCT DETAIL ---------- */
const renderProductDetail = (id) => {
  const product = PRODUCTS.find(p => p.id === parseInt(id));
  if (!product) { navigateTo('shop'); return; }

  const inWishlist = state.wishlist.includes(product.id);
  const priceHtml = product.originalPrice
    ? `<span class="price-current">${formatPrice(product.price)}</span> <span class="price-original">${formatPrice(product.originalPrice)}</span>`
    : `<span class="price-current">${formatPrice(product.price)}</span>`;

  $('#productDetail').innerHTML = `
    <div class="pd-gallery">
      <div class="pd-main-image"><img id="pdMainImg" src="${product.images[0]}" alt="${escapeHtml(product.name)}"/></div>
      <div class="pd-thumbs">
        ${product.images.map((img, i) => `<div class="pd-thumb ${i === 0 ? 'active' : ''}" data-img="${img}"><img src="${img}" alt=""/></div>`).join('')}
      </div>
    </div>
    <div class="pd-info">
      <div class="pd-breadcrumb"><a href="#home" data-route="home">Home</a> / <a href="#shop" data-route="shop">Shop</a> / <span>${product.name}</span></div>
      <div class="pd-category">${product.category}</div>
      <h1 class="pd-title">${escapeHtml(product.name)}</h1>
      <div class="pd-price">${priceHtml}</div>
      <p class="pd-desc">${escapeHtml(product.description)}</p>
      <div class="pd-options">
        <h4>Size</h4>
        <div class="size-options">
          ${product.sizes.map((s, i) => `<button class="size-btn ${i === 0 ? 'active' : ''}" data-size="${s}">${s}</button>`).join('')}
        </div>
      </div>
      <div class="pd-quantity">
        <span>Quantity:</span>
        <div class="qty-control">
          <button class="qty-btn" id="qtyMinus">−</button>
          <input type="text" class="qty-input" id="qtyInput" value="1" readonly/>
          <button class="qty-btn" id="qtyPlus">+</button>
        </div>
      </div>
      <div class="pd-actions">
        <button class="btn btn-primary" id="pdAddToCart" data-id="${product.id}">Add to Bag</button>
        <button class="pd-wishlist-btn ${inWishlist ? 'active' : ''}" id="pdWishlist" data-id="${product.id}"><i class="fas fa-heart"></i></button>
      </div>
      <div class="pd-features">
        <div class="pd-feature"><i class="fas fa-truck"></i> Free shipping on orders over $150</div>
        <div class="pd-feature"><i class="fas fa-undo"></i> 30-day easy returns</div>
        <div class="pd-feature"><i class="fas fa-gem"></i> Lifetime warranty included</div>
        <div class="pd-feature"><i class="fas fa-gift"></i> Complimentary gift wrapping</div>
      </div>
    </div>
  `;

  // Thumbnail clicks
  $$('.pd-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      $$('.pd-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      $('#pdMainImg').src = thumb.dataset.img;
    });
  });

  // Size selection
  $$('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Quantity
  $('#qtyMinus').addEventListener('click', () => {
    const input = $('#qtyInput');
    input.value = Math.max(1, parseInt(input.value) - 1);
  });
  $('#qtyPlus').addEventListener('click', () => {
    const input = $('#qtyInput');
    input.value = Math.min(10, parseInt(input.value) + 1);
  });

  // Add to cart
  $('#pdAddToCart').addEventListener('click', () => {
    const size = $('.size-btn.active').dataset.size;
    const qty = parseInt($('#qtyInput').value);
    addToCart(product.id, qty, size);
  });

  // Wishlist
  $('#pdWishlist').addEventListener('click', (e) => {
    toggleWishlist(product.id);
    e.currentTarget.classList.toggle('active');
  });
};

/* ---------- CART ---------- */
const addToCart = (id, qty = 1, size = 'One Size') => {
  const existing = state.cart.find(item => item.id === id && item.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id, qty, size });
  }
  saveState();
  updateBadges();
  const product = PRODUCTS.find(p => p.id === id);
  showToast(`${product.name} added to bag`);
};

const removeFromCart = (id, size) => {
  state.cart = state.cart.filter(item => !(item.id === id && item.size === size));
  saveState();
  updateBadges();
  renderCart();
  showToast('Item removed from bag');
};

const updateCartQty = (id, size, qty) => {
  const item = state.cart.find(i => i.id === id && i.size === size);
  if (item) {
    item.qty = Math.max(1, Math.min(10, qty));
    saveState();
    updateBadges();
    renderCart();
  }
};

const renderCart = () => {
  const items = $('#cartItems');
  const empty = $('#cartEmpty');
  const summary = $('#cartSummary');

  if (state.cart.length === 0) {
    items.innerHTML = '';
    empty.style.display = 'block';
    summary.style.display = 'none';
    return;
  }
  empty.style.display = 'none';
  summary.style.display = 'block';

  items.innerHTML = state.cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if (!product) return '';
    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${escapeHtml(product.name)}"/>
        <div class="cart-item-info">
          <div class="product-category">${product.category}</div>
          <h4>${escapeHtml(product.name)}</h4>
          <div style="font-size:0.85rem;color:var(--text-muted);">Size: ${item.size}</div>
          <div class="cart-item-price">${formatPrice(product.price * item.qty)}</div>
        </div>
        <div class="cart-item-actions">
          <div class="qty-control">
            <button class="qty-btn" data-action="qtyminus" data-id="${item.id}" data-size="${item.size}">−</button>
            <input type="text" class="qty-input" value="${item.qty}" readonly/>
            <button class="qty-btn" data-action="qtyplus" data-id="${item.id}" data-size="${item.size}">+</button>
          </div>
          <button class="remove-btn" data-action="remove" data-id="${item.id}" data-size="${item.size}"><i class="fas fa-trash-alt"></i> Remove</button>
        </div>
      </div>
    `;
  }).join('');

  const subtotal = state.cart.reduce((sum, item) => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  const shipping = subtotal >= 150 ? 0 : 15;
  $('#cartSubtotal').textContent = formatPrice(subtotal);
  $('#cartShipping').textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
  $('#cartTotal').textContent = formatPrice(subtotal + shipping);
};

/* ---------- WISHLIST ---------- */
const toggleWishlist = (id) => {
  if (state.wishlist.includes(id)) {
    state.wishlist = state.wishlist.filter(wid => wid !== id);
    showToast('Removed from wishlist');
  } else {
    state.wishlist.push(id);
    showToast('Added to wishlist');
  }
  saveState();
  updateBadges();
  // Update all heart buttons for this product
  $$(`[data-action="wishlist"][data-id="${id}"]`).forEach(btn => btn.classList.toggle('active'));
  if (state.currentRoute === 'wishlist') renderWishlist();
};

const renderWishlist = () => {
  const grid = $('#wishlistGrid');
  const empty = $('#wishlistEmpty');
  if (state.wishlist.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';
  const products = state.wishlist.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  grid.innerHTML = products.map(renderProductCard).join('');
};

/* ---------- CHECKOUT ---------- */
const renderCheckout = () => {
  if (state.cart.length === 0) {
    navigateTo('cart');
    showToast('Your bag is empty', 'error');
    return;
  }
  const items = state.cart.map(item => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    return p ? `
      <div class="checkout-item">
        <img src="${p.image}" alt=""/>
        <div class="checkout-item-info">
          <strong>${escapeHtml(p.name)}</strong>
          <span>Size: ${item.size} × ${item.qty}</span>
        </div>
        <div><strong>${formatPrice(p.price * item.qty)}</strong></div>
      </div>
    ` : '';
  }).join('');
  $('#checkoutItems').innerHTML = items;
  const subtotal = state.cart.reduce((sum, item) => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  $('#checkoutSubtotal').textContent = formatPrice(subtotal);
  $('#checkoutTotal').textContent = formatPrice(subtotal);
};

/* ---------- QUICK VIEW ---------- */
const openQuickView = (id) => {
  const product = PRODUCTS.find(p => p.id === parseInt(id));
  if (!product) return;
  const inWishlist = state.wishlist.includes(product.id);
  const priceHtml = product.originalPrice
    ? `<span class="price-current">${formatPrice(product.price)}</span> <span class="price-original">${formatPrice(product.originalPrice)}</span>`
    : `<span class="price-current">${formatPrice(product.price)}</span>`;

  $('#quickViewContent').innerHTML = `
    <button class="qv-close" id="qvClose"><i class="fas fa-times"></i></button>
    <div class="qv-image"><img src="${product.image}" alt="${escapeHtml(product.name)}"/></div>
    <div class="qv-info">
      <div class="product-category">${product.category}</div>
      <h2 style="font-family:var(--font-serif);font-size:1.8rem;font-weight:500;margin:0.5rem 0 1rem;">${escapeHtml(product.name)}</h2>
      <div class="pd-price">${priceHtml}</div>
      <p style="color:var(--text-muted);line-height:1.7;margin:1rem 0;">${escapeHtml(product.description)}</p>
      <div style="display:flex;gap:0.75rem;margin-top:1.5rem;">
        <button class="btn btn-primary" style="flex:1;" data-action="addcart" data-id="${product.id}">Add to Bag</button>
        <button class="pd-wishlist-btn ${inWishlist ? 'active' : ''}" data-action="wishlist" data-id="${product.id}"><i class="fas fa-heart"></i></button>
      </div>
      <a href="#product" data-route="product" data-product="${product.id}" class="btn-link" style="margin-top:1rem;">View Full Details →</a>
    </div>
  `;
  $('#quickViewModal').classList.add('active');
  $('#qvClose').addEventListener('click', closeQuickView);
};

const closeQuickView = () => $('#quickViewModal').classList.remove('active');

/* ---------- SEARCH ---------- */
const performSearch = (query) => {
  const results = $('#searchResults');
  if (!query.trim()) { results.innerHTML = ''; return; }
  const q = query.toLowerCase();
  const matches = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  ).slice(0, 6);
  if (matches.length === 0) {
    results.innerHTML = `<p style="padding:1rem;color:var(--text-muted);">No products found for "${escapeHtml(query)}"</p>`;
    return;
  }
  results.innerHTML = matches.map(p => `
    <div class="search-result-item" data-product="${p.id}">
      <img src="${p.image}" alt=""/>
      <div>
        <h5>${escapeHtml(p.name)}</h5>
        <span>${formatPrice(p.price)}</span>
      </div>
    </div>
  `).join('');
};

/* ---------- BADGES ---------- */
const updateBadges = () => {
  $('#cartCount').textContent = state.cart.reduce((sum, i) => sum + i.qty, 0);
  $('#wishlistCount').textContent = state.wishlist.length;
};

/* ---------- EVENT DELEGATION ---------- */
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-route]');
  if (target) {
    e.preventDefault();
    const route = target.dataset.route;
    const options = {};
    if (target.dataset.filter) options.filter = target.dataset.filter;
    if (target.dataset.product) options.productId = target.dataset.product;
    navigateTo(route, options);
    return;
  }

  const action = e.target.closest('[data-action]');
  if (action) {
    e.preventDefault();
    const act = action.dataset.action;
    const id = parseInt(action.dataset.id);
    const size = action.dataset.size;
    if (act === 'addcart') addToCart(id);
    if (act === 'wishlist') toggleWishlist(id);
    if (act === 'quickview') openQuickView(id);
    if (act === 'remove') removeFromCart(id, size);
    if (act === 'qtyminus') {
      const item = state.cart.find(i => i.id === id && i.size === size);
      if (item) updateCartQty(id, size, item.qty - 1);
    }
    if (act === 'qtyplus') {
      const item = state.cart.find(i => i.id === id && i.size === size);
      if (item) updateCartQty(id, size, item.qty + 1);
    }
    return;
  }

  // Search result click
  const searchItem = e.target.closest('.search-result-item');
  if (searchItem) {
    navigateTo('product', { productId: searchItem.dataset.product });
    $('#searchOverlay').classList.remove('active');
    $('#searchInput').value = '';
    $('#searchResults').innerHTML = '';
  }
});

/* ---------- FORMS ---------- */
$('#newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Welcome to the Lumière Circle! ✨');
  e.target.reset();
});

$('#contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Message sent! We\'ll be in touch soon.');
  e.target.reset();
});

$('#checkoutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  // Simulate order placement
  showToast('Order placed successfully! 🎉');
  state.cart = [];
  saveState();
  updateBadges();
  setTimeout(() => navigateTo('home'), 1500);
});

$('#loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Welcome back!');
  e.target.reset();
});

$('#registerForm').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Account created successfully!');
  e.target.reset();
});

$('#showRegister').addEventListener('click', (e) => {
  e.preventDefault();
  $('.account-card').style.display = 'none';
  $('#registerCard').style.display = 'block';
});

/* ---------- FILTERS & SORTING ---------- */
$$('.shop-filters input[name="category"]').forEach(radio => {
  radio.addEventListener('change', (e) => {
    state.currentFilter = e.target.value;
    renderShop();
  });
});

$$('.shop-filters input[name="price"]').forEach(radio => {
  radio.addEventListener('change', (e) => {
    state.priceFilter = e.target.value;
    renderShop();
  });
});

$('#clearFilters').addEventListener('click', () => {
  state.currentFilter = 'all';
  state.priceFilter = 'all';
  state.currentSort = 'featured';
  $('.shop-filters input[name="category"][value="all"]').checked = true;
  $('.shop-filters input[name="price"][value="all"]').checked = true;
  $('#sortSelect').value = 'featured';
  renderShop();
});

$('#sortSelect').addEventListener('change', (e) => {
  state.currentSort = e.target.value;
  renderShop();
});

/* ---------- HEADER INTERACTIONS ---------- */
// Sticky header shadow
window.addEventListener('scroll', () => {
  const header = $('#siteHeader');
  if (window.scrollY > 10) header.style.boxShadow = 'var(--shadow-md)';
  else header.style.boxShadow = 'var(--shadow-sm)';
});

// Mobile menu
$('#mobileToggle').addEventListener('click', () => {
  $('#mainNav').classList.toggle('open');
});

// Mobile dropdown toggle
$$('.has-dropdown > a').forEach(link => {
  link.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      link.parentElement.classList.toggle('open');
    }
  });
});

// Search
$('#searchToggle').addEventListener('click', () => {
  $('#searchOverlay').classList.toggle('active');
  if ($('#searchOverlay').classList.contains('active')) {
    setTimeout(() => $('#searchInput').focus(), 300);
  }
});
$('#searchClose').addEventListener('click', () => {
  $('#searchOverlay').classList.remove('active');
  $('#searchInput').value = '';
  $('#searchResults').innerHTML = '';
});
$('#searchInput').addEventListener('input', (e) => performSearch(e.target.value));

// Modal backdrop close
$('.modal-backdrop').addEventListener('click', closeQuickView);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeQuickView();
});

/* ---------- INITIAL ROUTING ---------- */
const handleHash = () => {
  const hash = window.location.hash.replace('#', '') || 'home';
  if (hash === 'product') {
    navigateTo('home'); // Default to home if no product specified
  } else {
    navigateTo(hash);
  }
};

window.addEventListener('hashchange', handleHash);

/* ---------- INIT ---------- */
renderHome();
updateBadges();
handleHash();