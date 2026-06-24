/* ===================================
   THRIFTY PLANETS – Main JavaScript
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ---- Product Data ----
  const products = {
    readyToWear: [
      {
        id: 1,
        title: 'Ruched Neckline Crop Top – Black',
        price: 1850,
        originalPrice: null,
        image: 'images/product-1.jpeg',
        badge: null,
        category: 'readyToWear'
      },
      {
        id: 2,
        title: 'Asymmetric Cut-Out Tank – Noir',
        price: 2200,
        originalPrice: 3500,
        image: 'images/product-2.jpeg',
        badge: 'Sale',
        category: 'readyToWear'
      },
      {
        id: 3,
        title: 'Striped V-Notch Long Sleeve – Monochrome',
        price: 1650,
        originalPrice: null,
        image: 'images/product-3.jpeg',
        badge: null,
        category: 'readyToWear'
      },
      {
        id: 4,
        title: 'Vintage Band Graphic Tee – Charcoal',
        price: 2400,
        originalPrice: 3800,
        image: 'images/product-4.jpeg',
        badge: 'Sale',
        category: 'readyToWear'
      },
      {
        id: 5,
        title: 'Tie-Dye Drawstring Crop – Emerald',
        price: 1950,
        originalPrice: null,
        image: 'images/product-5.jpeg',
        badge: 'New',
        category: 'readyToWear'
      }
    ],
    women: [
      {
        id: 6,
        title: 'Branded Oversized Crop Tee – Magenta',
        price: 1750,
        originalPrice: 2800,
        image: 'images/product-6.jpeg',
        badge: 'Sale',
        category: 'women'
      },
      {
        id: 7,
        title: 'Ribbed Henley Long Sleeve – Terracotta',
        price: 2100,
        originalPrice: null,
        image: 'images/product-7.jpeg',
        badge: null,
        category: 'women'
      },
      {
        id: 1,
        title: 'Ruched Neckline Crop Top – Black',
        price: 1850,
        originalPrice: null,
        image: 'images/product-1.jpeg',
        badge: null,
        category: 'women'
      },
      {
        id: 3,
        title: 'Striped V-Notch Long Sleeve – Monochrome',
        price: 1650,
        originalPrice: null,
        image: 'images/product-3.jpeg',
        badge: null,
        category: 'women'
      },
      {
        id: 5,
        title: 'Tie-Dye Drawstring Crop – Emerald',
        price: 1950,
        originalPrice: null,
        image: 'images/product-5.jpeg',
        badge: 'New',
        category: 'women'
      }
    ]
  };

  const saleProducts = [
    {
      id: 2,
      title: 'Asymmetric Cut-Out Tank – Noir',
      price: 2200,
      originalPrice: 3500,
      image: 'images/product-2.jpeg',
      badge: 'Sale'
    },
    {
      id: 4,
      title: 'Vintage Band Graphic Tee – Charcoal',
      price: 2400,
      originalPrice: 3800,
      image: 'images/product-4.jpeg',
      badge: 'Sale'
    },
    {
      id: 6,
      title: 'Branded Oversized Crop Tee – Magenta',
      price: 1750,
      originalPrice: 2800,
      image: 'images/product-6.jpeg',
      badge: 'Sale'
    },
    {
      id: 1,
      title: 'Ruched Neckline Crop Top – Black',
      price: 1400,
      originalPrice: 1850,
      image: 'images/product-1.jpeg',
      badge: 'Sale'
    }
  ];

  // ---- Cart State ----
  let cart = [];

  // ---- DOM Elements ----
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const searchBtn = document.getElementById('search-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchDrawer = document.getElementById('search-drawer');
  const searchClose = document.getElementById('search-close');
  const searchInput = document.getElementById('search-input');
  const cartBtn = document.getElementById('cart-btn');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartClose = document.getElementById('cart-close');
  const cartBody = document.getElementById('cart-body');
  const cartFooter = document.getElementById('cart-footer');
  const cartCountEl = document.getElementById('cart-count');
  const quickviewOverlay = document.getElementById('quickview-overlay');
  const quickviewClose = document.getElementById('quickview-close');
  const trendingGrid = document.getElementById('trending-grid');
  const saleGrid = document.getElementById('sale-grid');
  const trendingTabs = document.querySelectorAll('.trending-tab');
  const toast = document.getElementById('toast');

  // ---- Hero Slider ----
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('.hero-dot');
  let currentSlide = 0;
  let heroInterval;

  function showSlide(index) {
    heroSlides.forEach(s => s.classList.remove('active'));
    heroDots.forEach(d => d.classList.remove('active'));
    currentSlide = index;
    if (heroSlides[currentSlide]) heroSlides[currentSlide].classList.add('active');
    if (heroDots[currentSlide]) heroDots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    showSlide((currentSlide + 1) % heroSlides.length);
  }

  function startHeroSlider() {
    heroInterval = setInterval(nextSlide, 5000);
  }

  function stopHeroSlider() {
    clearInterval(heroInterval);
  }

  heroDots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      stopHeroSlider();
      showSlide(i);
      startHeroSlider();
    });
  });

  if (heroSlides.length > 0) {
    showSlide(0);
    startHeroSlider();
  }

  // ---- Mobile Menu ----
  function openMobileMenu() {
    mobileOverlay.classList.add('active');
    mobileDrawer.classList.add('active');
    mobileToggle.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileOverlay.classList.remove('active');
    mobileDrawer.classList.remove('active');
    mobileToggle.classList.remove('active');
    document.body.style.overflow = '';
  }

  mobileToggle.addEventListener('click', () => {
    if (mobileDrawer.classList.contains('active')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  mobileOverlay.addEventListener('click', closeMobileMenu);

  // Mobile drawer close button
  const mobileDrawerClose = document.getElementById('mobile-drawer-close');
  if (mobileDrawerClose) {
    mobileDrawerClose.addEventListener('click', closeMobileMenu);
  }

  // Mobile nav item clicks
  document.querySelectorAll('.mobile-nav-item').forEach(item => {
    item.addEventListener('click', () => {
      closeMobileMenu();
      showToast(`Navigating to ${item.textContent.trim()}…`);
    });
  });

  // ---- Search ----
  function openSearch() {
    searchOverlay.classList.add('active');
    searchDrawer.classList.add('active');
    setTimeout(() => searchInput.focus(), 300);
    document.body.style.overflow = 'hidden';
  }

  function closeSearch() {
    searchOverlay.classList.remove('active');
    searchDrawer.classList.remove('active');
    searchInput.value = '';
    document.body.style.overflow = '';
  }

  searchBtn.addEventListener('click', openSearch);
  searchClose.addEventListener('click', closeSearch);
  searchOverlay.addEventListener('click', closeSearch);

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const query = searchInput.value.trim();
      if (query) {
        showToast(`Searching for "${query}"…`);
        closeSearch();
      }
    }
  });

  // ---- Cart Drawer ----
  function openCart() {
    cartOverlay.classList.add('active');
    cartDrawer.classList.add('active');
    document.body.style.overflow = 'hidden';
    renderCart();
  }

  function closeCart() {
    cartOverlay.classList.remove('active');
    cartDrawer.classList.remove('active');
    document.body.style.overflow = '';
  }

  cartBtn.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  // ---- Cart Operations ----
  function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    updateCartCount();
    showToast(`${product.title} added to cart`);
  }

  function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
  }

  function updateCartQty(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
      item.qty += delta;
      if (item.qty <= 0) {
        removeFromCart(productId);
        return;
      }
    }
    renderCart();
    updateCartCount();
  }

  function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = total;
    cartCountEl.style.display = total > 0 ? 'flex' : 'none';
  }

  function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  }

  function renderCart() {
    if (cart.length === 0) {
      cartBody.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          <p>Your cart is empty</p>
        </div>
      `;
      cartFooter.style.display = 'none';
      return;
    }

    cartBody.innerHTML = cart.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <div class="cart-item-img">
          <img src="${item.image}" alt="${item.title}" loading="lazy">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-title">${item.title}</div>
          <div class="cart-item-price">Rs.${item.price.toLocaleString()}</div>
          <div class="cart-item-qty">
            <button class="qty-minus" data-id="${item.id}" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button class="qty-plus" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
          <button class="cart-item-remove" data-id="${item.id}">Remove</button>
        </div>
      </div>
    `).join('');

    cartFooter.style.display = 'block';
    cartFooter.querySelector('.cart-total-amount').textContent = `Rs.${getCartTotal().toLocaleString()}`;

    // Bind cart item events
    cartBody.querySelectorAll('.qty-minus').forEach(btn => {
      btn.addEventListener('click', () => updateCartQty(Number(btn.dataset.id), -1));
    });

    cartBody.querySelectorAll('.qty-plus').forEach(btn => {
      btn.addEventListener('click', () => updateCartQty(Number(btn.dataset.id), 1));
    });

    cartBody.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => removeFromCart(Number(btn.dataset.id)));
    });
  }

  // ---- Product Card Rendering ----
  function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card fade-up';
    card.innerHTML = `
      <div class="product-img">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <button class="product-wishlist" aria-label="Add to wishlist" data-id="${product.id}">
          <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
        </button>
        <img src="${product.image}" alt="${product.title}" loading="lazy">
      </div>
      <div class="product-info">
        <div class="product-title">${product.title}</div>
        <div class="product-price">
          ${product.originalPrice
            ? `<span class="sale-price">Rs.${product.price.toLocaleString()}</span>
               <span class="original-price">Rs.${product.originalPrice.toLocaleString()}</span>`
            : `<span class="current-price">Rs.${product.price.toLocaleString()}</span>`
          }
        </div>
      </div>
    `;

    // Click → Quick View
    card.querySelector('.product-img img').addEventListener('click', () => openQuickView(product));

    // Wishlist toggle
    card.querySelector('.product-wishlist').addEventListener('click', (e) => {
      e.stopPropagation();
      const btn = e.currentTarget;
      btn.classList.toggle('liked');
      showToast(btn.classList.contains('liked') ? 'Added to wishlist ♥' : 'Removed from wishlist');
    });

    return card;
  }

  // ---- Trending Tabs ----
  function renderTrendingProducts(category) {
    trendingGrid.innerHTML = '';
    const items = products[category] || products.readyToWear;
    items.forEach((product, i) => {
      const card = createProductCard(product);
      trendingGrid.appendChild(card);
      // Stagger fade-up
      setTimeout(() => card.classList.add('visible'), 80 * i);
    });
  }

  trendingTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      trendingTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderTrendingProducts(tab.dataset.category);
    });
  });

  // Initial render
  renderTrendingProducts('readyToWear');

  // ---- Sale Products ----
  function renderSaleProducts() {
    saleGrid.innerHTML = '';
    saleProducts.forEach((product, i) => {
      const card = createProductCard(product);
      saleGrid.appendChild(card);
      setTimeout(() => card.classList.add('visible'), 80 * i);
    });
  }

  renderSaleProducts();

  // ---- Quick View ----
  function openQuickView(product) {
    document.getElementById('qv-img').src = product.image;
    document.getElementById('qv-img').alt = product.title;
    document.getElementById('qv-title').textContent = product.title;
    document.getElementById('qv-price').textContent = product.originalPrice
      ? `Rs.${product.price.toLocaleString()}`
      : `Rs.${product.price.toLocaleString()}`;
    document.getElementById('qv-desc').textContent = `Premium thrifted ${product.title.toLowerCase()}. Carefully curated and quality-checked. Available in limited quantity.`;

    const addBtn = document.getElementById('qv-add-btn');
    addBtn.onclick = () => {
      addToCart(product);
      closeQuickView();
    };

    quickviewOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeQuickView() {
    quickviewOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  quickviewClose.addEventListener('click', closeQuickView);
  quickviewOverlay.addEventListener('click', (e) => {
    if (e.target === quickviewOverlay) closeQuickView();
  });

  // ---- Toast ----
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('active');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('active'), 2500);
  }

  // ---- Checkout Button ----
  document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length > 0) {
      showToast('Proceeding to checkout…');
      closeCart();
    }
  });

  // ---- Fade-Up Observer ----
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

  // ---- Newsletter / WhatsApp Forms ----
  document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input').value.trim();
    if (email) {
      showToast('Thank you for subscribing!');
      e.target.querySelector('input').value = '';
    }
  });

  document.getElementById('whatsapp-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = e.target.querySelector('input').value.trim();
    if (phone) {
      showToast('WhatsApp number registered!');
      e.target.querySelector('input').value = '';
    }
  });

  // ---- Keyboard Escape ----
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileMenu();
      closeSearch();
      closeCart();
      closeQuickView();
    }
  });

  // ---- Initialize cart count ----
  updateCartCount();

  // ---- Category card clicks ----
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const name = card.querySelector('.category-name').textContent;
      showToast(`Browsing ${name}…`);
    });
  });

  // ---- Home Edit card clicks ----
  document.querySelectorAll('.home-edit-card').forEach(card => {
    card.addEventListener('click', () => {
      showToast('Exploring the Home Edit collection…');
    });
  });
});
