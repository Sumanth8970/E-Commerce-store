/**
 * LUMEN & CO. - E-Commerce Store Frontend Application Logic
 * Pure Vanilla JavaScript (No Frameworks)
 */

// ==========================================
// 1. PRODUCT CATALOG DATASET
// ==========================================
const PRODUCTS = [
  {
    id: 1,
    title: "Aura Studio ANC Headphones",
    category: "tech",
    categoryLabel: "Audio & Tech",
    price: 189.00,
    originalPrice: 229.00,
    badge: "bestseller",
    badgeText: "Bestseller",
    rating: 4.9,
    reviewsCount: 142,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&auto=format&fit=crop&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=700&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=700&auto=format&fit=crop&q=80"
    ],
    description: "Engineered with 40mm custom acoustic drivers and hybrid active noise cancellation. Features memory-foam lambskin earcups and 38-hour battery longevity.",
    specs: [
      "Hybrid Active Noise Cancelling (ANC)",
      "38-Hour Battery with Quick USB-C Fast Charge",
      "Acoustic Transparency & Spatial Audio Mode",
      "Ultra-lightweight aerospace aluminium frame"
    ],
    inStock: true
  },
  {
    id: 2,
    title: "Nordic Minimalist Mechanical Watch",
    category: "lifestyle",
    categoryLabel: "Lifestyle & Carry",
    price: 245.00,
    originalPrice: 290.00,
    badge: "sale",
    badgeText: "Sale -15%",
    rating: 4.8,
    reviewsCount: 98,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&auto=format&fit=crop&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700&auto=format&fit=crop&q=80"
    ],
    description: "Brushed 316L surgical stainless steel casing with sapphire crystal glass and genuine Italian vegetable-tanned bridle leather strap.",
    specs: [
      "Automatic Miyota Japanese Movement (No battery)",
      "5 ATM / 50M Water Resistance",
      "Scratch-resistant Sapphire Crystal Glass",
      "Interchangeable quick-release leather strap"
    ],
    inStock: true
  },
  {
    id: 3,
    title: "Artisanal Ceramic Pour-Over Set",
    category: "home",
    categoryLabel: "Home & Living",
    price: 68.00,
    originalPrice: null,
    badge: "new",
    badgeText: "New Arrival",
    rating: 5.0,
    reviewsCount: 46,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=700&auto=format&fit=crop&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=700&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&auto=format&fit=crop&q=80"
    ],
    description: "Handcrafted matte basalt stoneware coffee dripper paired with heat-resistant borosilicate glass carafe for the ultimate morning brew ritual.",
    specs: [
      "Handmade matte stoneware clay finish",
      "600ml thermal shock resistant borosilicate carafe",
      "Compatible with standard V60 #02 coffee filters",
      "Dishwasher and food safe certified"
    ],
    inStock: true
  },
  {
    id: 4,
    title: "Ultrasonic Stone Aroma Diffuser",
    category: "home",
    categoryLabel: "Home & Living",
    price: 85.00,
    originalPrice: 105.00,
    badge: "sale",
    badgeText: "Sale",
    rating: 4.7,
    reviewsCount: 84,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=700&auto=format&fit=crop&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=700&auto=format&fit=crop&q=80"
    ],
    description: "Hand-sculpted ceramic stone shell diffuser that fills living spaces with soothing aromatherapy mist. Features warm ambient glow lighting.",
    specs: [
      "Whisper-quiet 2.4MHz ultrasonic vapor technology",
      "Continuous & intermittent mist run modes (up to 8h)",
      "Auto shut-off when water level is depleted",
      "Warm ambient LED soothing night light"
    ],
    inStock: true
  },
  {
    id: 5,
    title: "Heritage Full-Grain Leather Weekender",
    category: "lifestyle",
    categoryLabel: "Lifestyle & Carry",
    price: 320.00,
    originalPrice: 380.00,
    badge: "bestseller",
    badgeText: "Top Pick",
    rating: 4.9,
    reviewsCount: 112,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&auto=format&fit=crop&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&auto=format&fit=crop&q=80"
    ],
    description: "Full-grain saddle leather duffle bag designed for weekend getaways and everyday carry. Develops a gorgeous rich natural patina over time.",
    specs: [
      "Hand-selected full-grain vegetable tanned leather",
      "Solid antique brass YKK dual zippers & hardware",
      "Dedicated padded 16\" laptop storage compartment",
      "Reinforced base with metal protective feet"
    ],
    inStock: true
  },
  {
    id: 6,
    title: "Ergonomic Walnut Wireless Keyboard",
    category: "tech",
    categoryLabel: "Audio & Tech",
    price: 165.00,
    originalPrice: null,
    badge: "new",
    badgeText: "New",
    rating: 4.8,
    reviewsCount: 65,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700&auto=format&fit=crop&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700&auto=format&fit=crop&q=80"
    ],
    description: "Low-profile mechanical switches with solid American walnut wood palm rest and multi-device Bluetooth & 2.4GHz wireless connectivity.",
    specs: [
      "Gateron Low-profile Tactile Quiet switches",
      "Triple Connectivity (Bluetooth 5.2, 2.4Ghz, USB-C)",
      "Up to 3 months battery life per single charge",
      "Cross-platform Mac / Windows auto-mapping"
    ],
    inStock: true
  },
  {
    id: 7,
    title: "Merino Wool Relaxed Overshirt",
    category: "apparel",
    categoryLabel: "Apparel",
    price: 145.00,
    originalPrice: 175.00,
    badge: "sale",
    badgeText: "Sale -17%",
    rating: 4.7,
    reviewsCount: 53,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&auto=format&fit=crop&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&auto=format&fit=crop&q=80"
    ],
    description: "Tailored from 100% natural extra-fine Merino wool in sage green. Naturally temperature regulating, odor-resistant, and luxuriously soft.",
    specs: [
      "100% Traceable Ethical Merino Wool",
      "Natural horn button closures & dual chest pockets",
      "Wrinkle-resistant and naturally breathable weave",
      "Tailored relaxed modern silhouette"
    ],
    inStock: true
  },
  {
    id: 8,
    title: "Travertine Sculptural Table Lamp",
    category: "home",
    categoryLabel: "Home & Living",
    price: 195.00,
    originalPrice: null,
    badge: null,
    badgeText: "",
    rating: 4.9,
    reviewsCount: 71,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700&auto=format&fit=crop&q=80",
    thumbnails: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700&auto=format&fit=crop&q=80"
    ],
    description: "Natural honed Italian travertine stone cylinder base paired with an opal frosted glass globe diffuser that casts a gentle, warming glow.",
    specs: [
      "Solid natural travertine marble column",
      "Hand-blown frosted opal glass sphere",
      "Integrated rotary brass dimmer control switch",
      "Includes warm 2700K energy-efficient LED bulb"
    ],
    inStock: true
  }
];

// Available Promo Codes
const PROMO_CODES = {
  "LUMEN10": { discount: 0.10, type: "percent", label: "10% Off" },
  "SAVE20": { discount: 20.00, type: "fixed", label: "$20 Off" },
  "AURAFIRST": { discount: 0.15, type: "percent", label: "15% Off" }
};

const FREE_SHIPPING_THRESHOLD = 80.00;

// ==========================================
// 2. STATE MANAGEMENT & STORAGE
// ==========================================
const State = {
  cart: JSON.parse(localStorage.getItem('lumen_cart')) || [
    { id: 1, quantity: 1 } // sample default item
  ],
  wishlist: JSON.parse(localStorage.getItem('lumen_wishlist')) || [2],
  appliedCoupon: JSON.parse(localStorage.getItem('lumen_coupon')) || null,
  orders: JSON.parse(localStorage.getItem('lumen_orders')) || [],
  
  // Filter States
  currentCategory: 'all',
  maxPrice: 350,
  searchQuery: '',
  sortBy: 'featured',

  saveCart() {
    localStorage.setItem('lumen_cart', JSON.stringify(this.cart));
    updateCartUI();
  },

  saveWishlist() {
    localStorage.setItem('lumen_wishlist', JSON.stringify(this.wishlist));
    updateWishlistUI();
    renderProducts();
  },

  saveCoupon() {
    localStorage.setItem('lumen_coupon', JSON.stringify(this.appliedCoupon));
    updateCartUI();
  },

  saveOrder(order) {
    this.orders.unshift(order);
    localStorage.setItem('lumen_orders', JSON.stringify(this.orders));
  }
};

// ==========================================
// 3. DOM ELEMENTS
// ==========================================
const productsGrid = document.getElementById('productsGrid');
const emptyProductsState = document.getElementById('emptyProductsState');
const productCountDisplay = document.getElementById('productCountDisplay');
const categoryPills = document.getElementById('categoryPills');
const priceSlider = document.getElementById('priceSlider');
const priceDisplay = document.getElementById('priceDisplay');
const sortSelect = document.getElementById('sortSelect');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const activeFiltersContainer = document.getElementById('activeFiltersContainer');
const filterTagsList = document.getElementById('filterTagsList');
const resetAllFiltersBtn = document.getElementById('resetAllFiltersBtn');

// Cart Elements
const cartBtn = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartCountBadge = document.getElementById('cartCount');
const cartDrawerCount = document.getElementById('cartDrawerCount');
const cartItemsList = document.getElementById('cartItemsList');
const cartFooter = document.getElementById('cartFooter');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartDiscountEl = document.getElementById('cartDiscount');
const discountLineEl = document.getElementById('discountLine');
const cartShippingEl = document.getElementById('cartShipping');
const cartGrandTotalEl = document.getElementById('cartGrandTotal');
const shippingProgressText = document.getElementById('shippingProgressText');
const shippingProgressBar = document.getElementById('shippingProgressBar');
const couponInput = document.getElementById('couponInput');
const applyCouponBtn = document.getElementById('applyCouponBtn');
const couponTag = document.getElementById('couponTag');
const couponNameEl = document.getElementById('couponName');
const couponDiscountPercentEl = document.getElementById('couponDiscountPercent');
const removeCouponBtn = document.getElementById('removeCouponBtn');
const clearCartBtn = document.getElementById('clearCartBtn');
const openCheckoutBtn = document.getElementById('openCheckoutBtn');

// Wishlist Elements
const wishlistBtn = document.getElementById('wishlistBtn');
const wishlistDrawer = document.getElementById('wishlistDrawer');
const closeWishlistBtn = document.getElementById('closeWishlistBtn');
const wishlistCountBadge = document.getElementById('wishlistCount');
const wishlistDrawerCount = document.getElementById('wishlistDrawerCount');
const wishlistItemsList = document.getElementById('wishlistItemsList');

// Modal Elements
const modalBackdrop = document.getElementById('modalBackdrop');
const quickViewModal = document.getElementById('quickViewModal');
const closeQuickViewBtn = document.getElementById('closeQuickViewBtn');
const quickViewContent = document.getElementById('quickViewContent');

// Checkout Modal
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
const shippingForm = document.getElementById('shippingForm');
const paymentForm = document.getElementById('paymentForm');
const orderSuccessContent = document.getElementById('orderSuccessContent');
const step1Indicator = document.getElementById('step1Indicator');
const step2Indicator = document.getElementById('step2Indicator');
const step3Indicator = document.getElementById('step3Indicator');
const checkoutItemsList = document.getElementById('checkoutItemsList');
const checkoutSubtotal = document.getElementById('checkoutSubtotal');
const checkoutDiscountLine = document.getElementById('checkoutDiscountLine');
const checkoutDiscount = document.getElementById('checkoutDiscount');
const checkoutShipping = document.getElementById('checkoutShipping');
const checkoutGrandTotal = document.getElementById('checkoutGrandTotal');
const btnPayAmount = document.getElementById('btnPayAmount');

// Toast Container
const toastContainer = document.getElementById('toastContainer');

// ==========================================
// 4. PRODUCT RENDERING & FILTERING
// ==========================================

function getFilteredProducts() {
  return PRODUCTS.filter(p => {
    // Category match
    if (State.currentCategory !== 'all' && p.category !== State.currentCategory) {
      return false;
    }
    // Max Price match
    if (p.price > State.maxPrice) {
      return false;
    }
    // Search query match
    if (State.searchQuery.trim() !== '') {
      const q = State.searchQuery.toLowerCase();
      const matchTitle = p.title.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchCat = p.categoryLabel.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchCat) return false;
    }
    return true;
  }).sort((a, b) => {
    if (State.sortBy === 'price-low') return a.price - b.price;
    if (State.sortBy === 'price-high') return b.price - a.price;
    if (State.sortBy === 'rating') return b.rating - a.rating;
    if (State.sortBy === 'name') return a.title.localeCompare(b.title);
    return 0; // default featured
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();

  if (filtered.length === 0) {
    productsGrid.innerHTML = '';
    emptyProductsState.style.display = 'block';
    productCountDisplay.textContent = '0 products found';
  } else {
    emptyProductsState.style.display = 'none';
    productCountDisplay.textContent = `Showing ${filtered.length} products`;
    
    productsGrid.innerHTML = filtered.map(product => {
      const isWishlisted = State.wishlist.includes(product.id);
      const badgeHtml = product.badge 
        ? `<span class="product-badge ${product.badge}">${product.badgeText}</span>` 
        : '';
      
      const oldPriceHtml = product.originalPrice 
        ? `<span class="old-price">$${product.originalPrice.toFixed(2)}</span>` 
        : '';

      return `
        <article class="product-card" data-id="${product.id}">
          <div class="product-thumb-wrapper">
            ${badgeHtml}
            <button class="wishlist-heart-btn ${isWishlisted ? 'active' : ''}" 
                    onclick="toggleWishlist(${product.id})" 
                    aria-label="Wishlist">
              <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>
            <img src="${product.image}" alt="${product.title}" class="product-img" loading="lazy">
            <button class="quick-view-overlay-btn" onclick="openQuickView(${product.id})">
              <i class="fa-regular fa-eye"></i> Quick View
            </button>
          </div>

          <div class="product-info">
            <span class="product-category">${product.categoryLabel}</span>
            <h3 class="product-title" onclick="openQuickView(${product.id})" style="cursor:pointer;">
              ${product.title}
            </h3>
            
            <div class="product-rating">
              <span>★ ${product.rating}</span>
              <span>(${product.reviewsCount})</span>
            </div>

            <div class="product-bottom-row">
              <div class="product-prices">
                <span class="current-price">$${product.price.toFixed(2)}</span>
                ${oldPriceHtml}
              </div>
              <button class="add-cart-btn" onclick="addToCart(${product.id})" title="Add to Bag" aria-label="Add to cart">
                <i class="fa-solid fa-plus"></i>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  updateActiveFilterChips();
}

function updateActiveFilterChips() {
  const chips = [];
  if (State.currentCategory !== 'all') {
    chips.push({ label: `Category: ${State.currentCategory.toUpperCase()}`, type: 'category' });
  }
  if (State.maxPrice < 350) {
    chips.push({ label: `Max $${State.maxPrice}`, type: 'price' });
  }
  if (State.searchQuery.trim() !== '') {
    chips.push({ label: `Search: "${State.searchQuery}"`, type: 'search' });
  }

  if (chips.length > 0) {
    activeFiltersContainer.style.display = 'flex';
    filterTagsList.innerHTML = chips.map(c => `
      <span class="filter-tag-chip">
        ${c.label}
        <i class="fa-solid fa-xmark" style="cursor:pointer;" onclick="removeFilterChip('${c.type}')"></i>
      </span>
    `).join('');
  } else {
    activeFiltersContainer.style.display = 'none';
  }
}

function removeFilterChip(type) {
  if (type === 'category') {
    filterByCategory('all');
  } else if (type === 'price') {
    State.maxPrice = 350;
    priceSlider.value = 350;
    priceDisplay.textContent = '$350';
    renderProducts();
  } else if (type === 'search') {
    State.searchQuery = '';
    searchInput.value = '';
    clearSearchBtn.style.display = 'none';
    renderProducts();
  }
}

function filterByCategory(category) {
  State.currentCategory = category;
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === category);
  });
  renderProducts();
}

function resetFilters() {
  State.currentCategory = 'all';
  State.maxPrice = 350;
  State.searchQuery = '';
  State.sortBy = 'featured';

  priceSlider.value = 350;
  priceDisplay.textContent = '$350';
  searchInput.value = '';
  clearSearchBtn.style.display = 'none';
  sortSelect.value = 'featured';

  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === 'all');
  });

  renderProducts();
  showToast('All filters have been reset', 'info');
}

// Quick Add for Hero Image
function quickAddHeroProduct(id) {
  addToCart(id);
}

// ==========================================
// 5. SHOPPING CART LOGIC & DRAWER
// ==========================================

function addToCart(productId, qtyToAdd = 1) {
  const existing = State.cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += qtyToAdd;
  } else {
    State.cart.push({ id: productId, quantity: qtyToAdd });
  }

  State.saveCart();
  const product = PRODUCTS.find(p => p.id === productId);
  showToast(`Added <strong>${product ? product.title : 'Item'}</strong> to your bag!`, 'success');
  triggerBadgeBounce(cartCountBadge);
}

function updateCartQuantity(productId, delta) {
  const item = State.cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }
  State.saveCart();
}

function removeFromCart(productId) {
  State.cart = State.cart.filter(i => i.id !== productId);
  State.saveCart();
  showToast('Item removed from your bag', 'info');
}

function clearCart() {
  if (State.cart.length === 0) return;
  State.cart = [];
  State.appliedCoupon = null;
  State.saveCart();
  showToast('Your shopping bag has been cleared', 'info');
}

function calculateCartTotals() {
  let subtotal = 0;
  let totalItemsCount = 0;

  State.cart.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if (product) {
      subtotal += product.price * item.quantity;
      totalItemsCount += item.quantity;
    }
  });

  // Calculate discount
  let discount = 0;
  if (State.appliedCoupon) {
    if (State.appliedCoupon.type === 'percent') {
      discount = subtotal * State.appliedCoupon.discount;
    } else if (State.appliedCoupon.type === 'fixed') {
      discount = Math.min(subtotal, State.appliedCoupon.discount);
    }
  }

  // Shipping
  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = (subtotal === 0 || qualifiesForFreeShipping) ? 0 : 9.99;
  const grandTotal = Math.max(0, subtotal - discount + (qualifiesForFreeShipping ? 0 : shippingCost));

  return {
    subtotal,
    discount,
    shippingCost,
    qualifiesForFreeShipping,
    grandTotal,
    totalItemsCount
  };
}

function updateCartUI() {
  const totals = calculateCartTotals();

  // Update badge count
  cartCountBadge.textContent = totals.totalItemsCount;
  cartDrawerCount.textContent = totals.totalItemsCount;

  // Free shipping progress bar
  if (totals.subtotal >= FREE_SHIPPING_THRESHOLD) {
    shippingProgressText.innerHTML = '🎉 You have unlocked <strong>FREE Standard Shipping</strong>!';
    shippingProgressBar.style.width = '100%';
    shippingProgressBar.style.backgroundColor = 'var(--accent-success)';
  } else {
    const remaining = (FREE_SHIPPING_THRESHOLD - totals.subtotal).toFixed(2);
    const progressPercent = Math.min(100, (totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100);
    shippingProgressText.innerHTML = `Add <strong>$${remaining}</strong> more to unlock <strong>Free Shipping</strong>!`;
    shippingProgressBar.style.width = `${progressPercent}%`;
  }

  // Render items
  if (State.cart.length === 0) {
    cartItemsList.innerHTML = `
      <div class="empty-cart-view">
        <i class="fa-solid fa-bag-shopping"></i>
        <h4>Your bag is currently empty</h4>
        <p>Looks like you haven't added any pieces to your collection yet.</p>
        <button class="btn btn-outline" onclick="closeAllDrawers()">Start Shopping</button>
      </div>
    `;
    cartFooter.style.display = 'none';
  } else {
    cartFooter.style.display = 'block';
    cartItemsList.innerHTML = State.cart.map(item => {
      const p = PRODUCTS.find(prod => prod.id === item.id);
      if (!p) return '';
      return `
        <div class="cart-item-card">
          <img src="${p.image}" alt="${p.title}" class="cart-item-img">
          <div class="cart-item-info">
            <h4 class="cart-item-title">${p.title}</h4>
            <div class="cart-item-price">$${(p.price * item.quantity).toFixed(2)}</div>
            <div class="cart-item-controls">
              <div class="qty-stepper">
                <button class="qty-btn" onclick="updateCartQuantity(${p.id}, -1)">−</button>
                <span class="qty-val">${item.quantity}</span>
                <button class="qty-btn" onclick="updateCartQuantity(${p.id}, 1)">+</button>
              </div>
              <button class="remove-item-btn" onclick="removeFromCart(${p.id})" title="Remove item">
                <i class="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Update breakdown
  cartSubtotalEl.textContent = `$${totals.subtotal.toFixed(2)}`;
  if (totals.discount > 0) {
    discountLineEl.style.display = 'flex';
    cartDiscountEl.textContent = `-$${totals.discount.toFixed(2)}`;
  } else {
    discountLineEl.style.display = 'none';
  }

  cartShippingEl.textContent = totals.qualifiesForFreeShipping ? 'FREE' : `$${totals.shippingCost.toFixed(2)}`;
  cartGrandTotalEl.textContent = `$${totals.grandTotal.toFixed(2)}`;

  // Update Coupon Display
  if (State.appliedCoupon) {
    couponTag.style.display = 'flex';
    couponNameEl.textContent = State.appliedCoupon.code;
    couponDiscountPercentEl.textContent = State.appliedCoupon.label;
  } else {
    couponTag.style.display = 'none';
  }
}

// ==========================================
// 6. WISHLIST MANAGEMENT
// ==========================================

function toggleWishlist(productId) {
  const index = State.wishlist.indexOf(productId);
  const product = PRODUCTS.find(p => p.id === productId);

  if (index > -1) {
    State.wishlist.splice(index, 1);
    showToast(`Removed <strong>${product.title}</strong> from wishlist`, 'info');
  } else {
    State.wishlist.push(productId);
    showToast(`Saved <strong>${product.title}</strong> to wishlist!`, 'success');
    triggerBadgeBounce(wishlistCountBadge);
  }

  State.saveWishlist();
}

function updateWishlistUI() {
  wishlistCountBadge.textContent = State.wishlist.length;
  wishlistDrawerCount.textContent = State.wishlist.length;

  if (State.wishlist.length === 0) {
    wishlistItemsList.innerHTML = `
      <div class="empty-cart-view">
        <i class="fa-regular fa-heart"></i>
        <h4>Your wishlist is empty</h4>
        <p>Save pieces you love by tapping the heart icon on any product.</p>
        <button class="btn btn-outline" onclick="closeAllDrawers()">Explore Catalog</button>
      </div>
    `;
  } else {
    wishlistItemsList.innerHTML = State.wishlist.map(id => {
      const p = PRODUCTS.find(prod => prod.id === id);
      if (!p) return '';
      return `
        <div class="cart-item-card">
          <img src="${p.image}" alt="${p.title}" class="cart-item-img">
          <div class="cart-item-info">
            <h4 class="cart-item-title">${p.title}</h4>
            <div class="cart-item-price">$${p.price.toFixed(2)}</div>
            <div style="display:flex; gap:0.5rem; margin-top:0.4rem;">
              <button class="btn btn-primary btn-sm" onclick="moveWishlistToCart(${p.id})">
                + Add to Bag
              </button>
              <button class="btn btn-ghost btn-sm" onclick="toggleWishlist(${p.id})">
                Remove
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
}

function moveWishlistToCart(productId) {
  addToCart(productId);
  toggleWishlist(productId); // Remove from wishlist
}

// ==========================================
// 7. PRODUCT QUICK VIEW MODAL
// ==========================================

function openQuickView(productId) {
  const p = PRODUCTS.find(prod => prod.id === productId);
  if (!p) return;

  const thumbsHtml = (p.thumbnails || [p.image]).map((thumb, idx) => `
    <img src="${thumb}" alt="${p.title}" class="modal-thumb ${idx === 0 ? 'active' : ''}" 
         onclick="switchModalImage('${thumb}', this)">
  `).join('');

  const specsHtml = p.specs.map(s => `<li><i class="fa-solid fa-check"></i> ${s}</li>`).join('');

  quickViewContent.innerHTML = `
    <div class="modal-gallery">
      <div class="modal-main-img-wrap">
        <img id="modalMainImg" src="${p.image}" alt="${p.title}">
      </div>
      <div class="modal-thumbnails">
        ${thumbsHtml}
      </div>
    </div>

    <div class="modal-product-details">
      <span class="modal-cat-tag">${p.categoryLabel}</span>
      <h2 class="modal-title">${p.title}</h2>
      
      <div class="product-rating">
        <span>★ ${p.rating}</span>
        <span>(${p.reviewsCount} customer reviews)</span>
      </div>

      <div class="modal-price-box">
        <span class="modal-current-price">$${p.price.toFixed(2)}</span>
        ${p.originalPrice ? `<span class="old-price">$${p.originalPrice.toFixed(2)}</span>` : ''}
      </div>

      <p class="modal-desc">${p.description}</p>

      <ul class="modal-specs-list">
        ${specsHtml}
      </ul>

      <div class="modal-action-row">
        <div class="qty-stepper" style="padding: 0.4rem 0.8rem;">
          <button class="qty-btn" onclick="adjustQuickViewQty(-1)">−</button>
          <span class="qty-val" id="quickViewQtyVal">1</span>
          <button class="qty-btn" onclick="adjustQuickViewQty(1)">+</button>
        </div>

        <button class="btn btn-primary" style="flex-grow:1;" onclick="addQuickViewToCart(${p.id})">
          <i class="fa-solid fa-bag-shopping"></i> Add to Shopping Bag
        </button>

        <button class="action-btn" onclick="toggleWishlist(${p.id})" title="Wishlist">
          <i class="${State.wishlist.includes(p.id) ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
        </button>
      </div>
    </div>
  `;

  modalBackdrop.classList.add('active');
  quickViewModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function switchModalImage(src, thumbElement) {
  document.getElementById('modalMainImg').src = src;
  document.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
  thumbElement.classList.add('active');
}

let quickViewQuantity = 1;
function adjustQuickViewQty(delta) {
  quickViewQuantity = Math.max(1, quickViewQuantity + delta);
  const qtyEl = document.getElementById('quickViewQtyVal');
  if (qtyEl) qtyEl.textContent = quickViewQuantity;
}

function addQuickViewToCart(productId) {
  addToCart(productId, quickViewQuantity);
  closeAllModals();
  quickViewQuantity = 1;
}

// ==========================================
// 8. 3-STEP CHECKOUT SYSTEM
// ==========================================

function openCheckout() {
  if (State.cart.length === 0) {
    showToast('Your shopping bag is empty!', 'info');
    return;
  }

  closeAllDrawers();
  goToCheckoutStep(1);
  updateCheckoutSummary();

  modalBackdrop.classList.add('active');
  checkoutModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function goToCheckoutStep(step) {
  shippingForm.style.display = step === 1 ? 'block' : 'none';
  paymentForm.style.display = step === 2 ? 'block' : 'none';
  orderSuccessContent.style.display = step === 3 ? 'block' : 'none';

  step1Indicator.className = `step-badge ${step >= 1 ? 'active' : ''}`;
  step2Indicator.className = `step-badge ${step >= 2 ? 'active' : ''}`;
  step3Indicator.className = `step-badge ${step >= 3 ? 'active' : ''}`;
}

function updateCheckoutSummary() {
  const totals = calculateCartTotals();

  checkoutItemsList.innerHTML = State.cart.map(item => {
    const p = PRODUCTS.find(prod => prod.id === item.id);
    if (!p) return '';
    return `
      <div class="mini-item-row">
        <img src="${p.image}" alt="${p.title}" class="mini-item-img">
        <div class="mini-item-title">${p.title} &times; ${item.quantity}</div>
        <div class="mini-item-price">$${(p.price * item.quantity).toFixed(2)}</div>
      </div>
    `;
  }).join('');

  checkoutSubtotal.textContent = `$${totals.subtotal.toFixed(2)}`;
  if (totals.discount > 0) {
    checkoutDiscountLine.style.display = 'flex';
    checkoutDiscount.textContent = `-$${totals.discount.toFixed(2)}`;
  } else {
    checkoutDiscountLine.style.display = 'none';
  }

  const shippingOption = document.querySelector('input[name="shippingMethod"]:checked');
  const isExpress = shippingOption && shippingOption.value === 'express';
  const shippingFee = isExpress ? 12.00 : (totals.qualifiesForFreeShipping ? 0 : 9.99);

  checkoutShipping.textContent = shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`;
  
  const finalTotal = Math.max(0, totals.subtotal - totals.discount + shippingFee);
  checkoutGrandTotal.textContent = `$${finalTotal.toFixed(2)}`;
  btnPayAmount.textContent = `$${finalTotal.toFixed(2)}`;
}

function processOrderPayment() {
  const submitBtn = document.getElementById('submitOrderBtn');
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing Payment...';

  setTimeout(() => {
    // Generate order ID
    const randomId = 'LMN-' + Math.floor(100000 + Math.random() * 900000);
    const customerName = document.getElementById('shipFirstName').value || 'Collector';
    const email = document.getElementById('shipEmail').value || 'customer@example.com';
    const address = `${document.getElementById('shipAddress').value || '742 Evergreen Terrace'}, ${document.getElementById('shipCity').value || 'New York'}`;
    const totalAmount = checkoutGrandTotal.textContent;

    // Populate Success Screen
    document.getElementById('successOrderId').textContent = randomId;
    document.getElementById('successCustomerName').textContent = customerName;
    document.getElementById('successEmail').textContent = email;
    document.getElementById('successAddress').textContent = address;
    document.getElementById('successAmount').textContent = totalAmount;

    // Save Order to State
    State.saveOrder({
      id: randomId,
      date: new Date().toLocaleDateString(),
      items: [...State.cart],
      total: totalAmount,
      status: 'Order Confirmed - In Preparation'
    });

    // Reset Cart
    State.cart = [];
    State.appliedCoupon = null;
    State.saveCart();

    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fa-solid fa-lock"></i> Authorize & Place Order';

    goToCheckoutStep(3);
    showToast('Payment Authorized! Order Placed Successfully.', 'success');
  }, 1200);
}

function simulateExpressPayment(provider) {
  showToast(`Redirecting to ${provider} secure checkout...`, 'info');
  setTimeout(() => {
    processOrderPayment();
  }, 800);
}

// Order Tracking Lookup
function openOrderLookupModal() {
  closeAllModals();
  const trackModal = document.getElementById('trackOrderModal');
  modalBackdrop.classList.add('active');
  trackModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function performOrderTracking() {
  const input = document.getElementById('trackOrderIdInput').value.trim().toUpperCase();
  const resultDiv = document.getElementById('trackingResult');

  if (!input) {
    showToast('Please enter your order reference ID', 'info');
    return;
  }

  const existingOrder = State.orders.find(o => o.id === input);
  resultDiv.style.display = 'block';

  if (existingOrder) {
    resultDiv.innerHTML = `
      <div style="background: #F0FDF4; border: 1px solid #BBF7D0; padding: 1rem; border-radius: 8px;">
        <strong style="color: #166534;"><i class="fa-solid fa-circle-check"></i> Order Found: ${existingOrder.id}</strong>
        <p style="font-size:0.85rem; margin: 0.5rem 0 0;">Status: <strong>${existingOrder.status}</strong></p>
        <p style="font-size:0.82rem; color: #666;">Placed on: ${existingOrder.date} | Total: ${existingOrder.total}</p>
      </div>
    `;
  } else {
    resultDiv.innerHTML = `
      <div style="background: #F3F4F6; border: 1px solid #E5E7EB; padding: 1rem; border-radius: 8px;">
        <strong><i class="fa-solid fa-truck"></i> Tracking: ${input}</strong>
        <p style="font-size:0.85rem; margin: 0.5rem 0 0;">Status: <strong>In Transit with Express Global Logistics</strong></p>
        <small style="color: #666;">Estimated doorstep arrival in 2-3 business days.</small>
      </div>
    `;
  }
}

// ==========================================
// 9. TOAST NOTIFICATIONS & MICRO-INTERACTIONS
// ==========================================

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icon = type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-info';
  toast.innerHTML = `<i class="${icon}"></i> <span>${message}</span>`;
  
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'toastSlideOut 0.3s forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function triggerBadgeBounce(badgeElement) {
  badgeElement.classList.add('pulse');
  setTimeout(() => badgeElement.classList.remove('pulse'), 300);
}

// ==========================================
// 10. EVENT LISTENERS & INITIALIZATION
// ==========================================

function closeAllDrawers() {
  cartDrawer.classList.remove('open');
  wishlistDrawer.classList.remove('open');
  modalBackdrop.classList.remove('active');
  document.body.style.overflow = '';
}

function closeAllModals() {
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
  closeAllDrawers();
}

// Open/Close Drawers
cartBtn.addEventListener('click', () => {
  closeAllDrawers();
  cartDrawer.classList.add('open');
  modalBackdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
});

closeCartBtn.addEventListener('click', closeAllDrawers);

wishlistBtn.addEventListener('click', () => {
  closeAllDrawers();
  wishlistDrawer.classList.add('open');
  modalBackdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
});

closeWishlistBtn.addEventListener('click', closeAllDrawers);
closeQuickViewBtn.addEventListener('click', closeAllModals);
closeCheckoutBtn.addEventListener('click', closeAllModals);
modalBackdrop.addEventListener('click', closeAllModals);

// Filter Listeners
categoryPills.addEventListener('click', e => {
  if (e.target.classList.contains('category-btn')) {
    filterByCategory(e.target.dataset.category);
  }
});

priceSlider.addEventListener('input', e => {
  State.maxPrice = parseFloat(e.target.value);
  priceDisplay.textContent = `$${State.maxPrice}`;
  renderProducts();
});

sortSelect.addEventListener('change', e => {
  State.sortBy = e.target.value;
  renderProducts();
});

// Live Search with Debounce
let searchTimeout;
searchInput.addEventListener('input', e => {
  clearTimeout(searchTimeout);
  const val = e.target.value;
  clearSearchBtn.style.display = val ? 'block' : 'none';
  searchTimeout = setTimeout(() => {
    State.searchQuery = val;
    renderProducts();
  }, 200);
});

clearSearchBtn.addEventListener('click', () => {
  searchInput.value = '';
  clearSearchBtn.style.display = 'none';
  State.searchQuery = '';
  renderProducts();
});

resetAllFiltersBtn.addEventListener('click', resetFilters);

// Promo Code Apply
applyCouponBtn.addEventListener('click', () => {
  const code = couponInput.value.trim().toUpperCase();
  if (PROMO_CODES[code]) {
    State.appliedCoupon = { code, ...PROMO_CODES[code] };
    State.saveCoupon();
    couponInput.value = '';
    showToast(`Promo code <strong>${code}</strong> applied!`, 'success');
  } else {
    showToast('Invalid promo code. Try "LUMEN10" or "SAVE20"', 'info');
  }
});

removeCouponBtn.addEventListener('click', () => {
  State.appliedCoupon = null;
  State.saveCoupon();
  showToast('Promo code removed', 'info');
});

clearCartBtn.addEventListener('click', clearCart);
openCheckoutBtn.addEventListener('click', openCheckout);

// Payment Tab Switcher
document.querySelectorAll('.payment-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.payment-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const tabType = tab.dataset.tab;
    document.getElementById('cardPaymentContent').style.display = tabType === 'card' ? 'block' : 'none';
    document.getElementById('expressPaymentContent').style.display = tabType === 'express-pay' ? 'block' : 'none';
    document.getElementById('codPaymentContent').style.display = tabType === 'cod' ? 'block' : 'none';
  });
});

// Shipping Method Radio Change
document.querySelectorAll('input[name="shippingMethod"]').forEach(radio => {
  radio.addEventListener('change', updateCheckoutSummary);
});

// Newsletter Form
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    showToast(`Welcome! Use code <strong>LUMEN10</strong> for 10% off your order.`, 'success');
    newsletterForm.reset();
  });
}

// Card Number Formatting Simulation
const cardNumberInput = document.getElementById('cardNumber');
if (cardNumberInput) {
  cardNumberInput.addEventListener('input', e => {
    let v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let matches = v.match(/\d{4,16}/g);
    let match = (matches && matches[0]) || '';
    let parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      e.target.value = parts.join(' ');
    } else {
      e.target.value = v;
    }
  });
}

// Mobile Menu Button (smooth scroll to catalog)
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
  });
}

// Keyboard 'Escape' key closes open modals
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeAllModals();
  }
});

// App Initialization
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  updateWishlistUI();
});
