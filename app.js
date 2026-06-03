/* ==========================================================================
   PRODUCT DATA & CONFIGURATION
   ========================================================================== */
const PRODUCTS = [
  {
    id: "milan-1999",
    name: "AC Milan 1999 Home Jersey",
    category: "club",
    isRetro: true,
    price: 84.99,
    rating: 4.9,
    condition: "9/10",
    image: "asset/retro_milan.png",
    description: "Legendary red & black stripes from the Rossoneri. Worn by Paolo Maldini and Andriy Shevchenko."
  },
  {
    id: "arsenal-2005",
    name: "Arsenal 2005-06 Farewell Kit",
    category: "club",
    isRetro: true,
    price: 94.99,
    rating: 4.95,
    condition: "10/10",
    image: "asset/retro_arsenal.png",
    description: "The iconic redcurrant/maroon farewell kit worn during Arsenal's final historic season at Highbury."
  },
  {
    id: "brazil-2002",
    name: "Brazil 2002 World Cup Jersey",
    category: "international",
    isRetro: true,
    price: 89.99,
    rating: 4.88,
    condition: "9/10",
    image: "asset/retro_brazil.png",
    description: "Pentacampeão! Worn by Ronaldo, Rivaldo, and Ronaldinho in Korea-Japan to secure the fifth star."
  },
  {
    id: "real-madrid-2002",
    name: "Real Madrid 2002 Centenary Jersey",
    category: "club",
    isRetro: true,
    price: 99.99,
    rating: 4.92,
    condition: "9/10",
    image: "asset/retro_real_madrid.png",
    description: "Stunning minimalist white centenary kit. Immortalized by Zidane's Champions League volley."
  },
  {
    id: "france-1998",
    name: "France 1998 World Cup Home Kit",
    category: "international",
    isRetro: true,
    price: 89.99,
    rating: 4.85,
    condition: "8/10",
    image: "asset/retro_france.png",
    description: "The tournament-winning design. Iconic red horizontal stripe across the chest, led by Zinedine Zidane."
  },
  {
    id: "japan-2024",
    name: "Japan 2024 Special Flame Jersey",
    category: "international",
    isRetro: false,
    price: 79.99,
    rating: 4.76,
    condition: "10/10",
    image: "asset/retro_japan.png",
    description: "Stunning modern retro-inspired special edition kit featuring electric blue fire flame sleeve graphics."
  }
];

const CUSTOMIZER_BASES = {
  milan: {
    name: "AC Milan 99",
    bgColor: "#e30613",
    stripeStyle: "repeating-linear-gradient(90deg, transparent, transparent 35px, #000000 35px, #000000 70px)",
    trimColor: "#ffffff",
    fontColor: "#ffffff",
    fontFamily: "block-shadow"
  },
  arsenal: {
    name: "Arsenal 05",
    bgColor: "#6b0f1a",
    stripeStyle: "none",
    trimColor: "#ffd700",
    fontColor: "#ffd700",
    fontFamily: "retro-serif"
  },
  brazil: {
    name: "Brazil 02",
    bgColor: "#fed100",
    stripeStyle: "none",
    trimColor: "#00a859",
    fontColor: "#002d62",
    fontFamily: "modern-sans"
  },
  real_madrid: {
    name: "R. Madrid 02",
    bgColor: "#ffffff",
    stripeStyle: "none",
    trimColor: "#002d62",
    fontColor: "#002d62",
    fontFamily: "retro-serif"
  },
  france: {
    name: "France 98",
    bgColor: "#0f2d8a",
    stripeStyle: "linear-gradient(180deg, transparent 40px, #ffffff 40px, #ffffff 48px, #e30613 48px, #e30613 58px, #ffffff 58px, #ffffff 66px, transparent 66px)",
    trimColor: "#ffffff",
    fontColor: "#ffffff",
    fontFamily: "retro-serif"
  },
  japan: {
    name: "Japan 24",
    bgColor: "#040b21",
    stripeStyle: "radial-gradient(ellipse at bottom, rgba(0, 242, 254, 0.4) 0%, transparent 60%)",
    trimColor: "#00f2fe",
    fontColor: "#ffffff",
    fontFamily: "modern-sans"
  }
};

/* ==========================================================================
   APP STATE MANAGEMENT
   ========================================================================== */
let cart = JSON.parse(localStorage.getItem("jersey_junction_cart")) || [];
let activeCategory = "all";
let activeSort = "default";
let searchQuery = "";
let customizerState = {
  base: "milan",
  name: "RONALDINHO",
  number: "10",
  fontStyle: "block-shadow",
  color: "#ffffff",
  size: "L",
  price: 89.99
};

/* ==========================================================================
   DOM ELEMENTS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // App initialization
  initApp();
});

function initApp() {
  renderProductGrid();
  initNavbarScroll();
  initCartDrawer();
  initCustomizer();
  initCheckoutFlow();
  updateCartBadge();
  initHeroVideoInterval();
}

/* ==========================================================================
   NAVBAR & SCROLL BEHAVIOR
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  // Cache offsets to avoid layout thrashing (reflows)
  let sectionOffsets = [];
  function cacheOffsets() {
    sectionOffsets = sections.map(section => ({
      id: section.getAttribute("id"),
      top: section.offsetTop,
      height: section.offsetHeight
    }));
  }
  cacheOffsets();
  window.addEventListener("resize", cacheOffsets);

  let ticking = false;

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollPos = window.scrollY;
        const heroHeight = window.innerHeight;

        // Navbar appearance transition
        if (scrollPos > heroHeight - 80) {
          navbar.classList.add("navbar-scrolled");
        } else {
          navbar.classList.remove("navbar-scrolled");
        }

        // Active link tracking
        let currentId = "";
        const scrollPosWithOffset = scrollPos + 120; // offset

        for (let i = 0; i < sectionOffsets.length; i++) {
          const s = sectionOffsets[i];
          if (scrollPosWithOffset >= s.top && scrollPosWithOffset < s.top + s.height) {
            currentId = s.id;
            break;
          }
        }

        navLinks.forEach(link => {
          if (link.getAttribute("href").substring(1) === currentId) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });

        mobileLinks.forEach(link => {
          if (link.getAttribute("href").substring(1) === currentId || (currentId === "" && link.getAttribute("href") === "#")) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });

        ticking = false;
      });
      ticking = true;
    }
  });
}

/* ==========================================================================
   PRODUCT CATALOG RENDERING & FILTERING
   ========================================================================== */
function renderProductGrid() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  // Filter products
  let filtered = PRODUCTS.filter(p => {
    // Category match
    const categoryMatch = activeCategory === "all" || 
      (activeCategory === "club" && p.category === "club") ||
      (activeCategory === "international" && p.category === "international") ||
      (activeCategory === "retro" && p.isRetro) ||
      (activeCategory === "new" && !p.isRetro);

    // Search query match
    const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.description.toLowerCase().includes(searchQuery.toLowerCase());

    return categoryMatch && searchMatch;
  });

  // Sort products
  if (activeSort === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (activeSort === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (activeSort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (activeSort === "condition") {
    // Simple 10/10 vs 9/10 parsing
    filtered.sort((a, b) => parseFloat(b.condition) - parseFloat(a.condition));
  }

  // Generate HTML
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="cart-empty-message" style="grid-column: span 100%; padding: 60px 0;">
        <p>No shirts matching "${searchQuery}" found in this category.</p>
        <button class="btn btn-secondary" onclick="resetFilters()">Reset Filters</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <article class="product-card" id="product-${product.id}">
      <span class="product-badge-condition">${product.condition} Condition</span>
      
      <div class="product-img-wrapper">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-rating-overlay">
          <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
          <span>${product.rating.toFixed(2)}</span>
        </div>
      </div>
      
      <div class="product-details">
        <span class="product-category-label">${product.category} • ${product.isRetro ? 'Retro Classic' : 'New Drop'}</span>
        <h3 class="product-card-title">${product.name}</h3>
        <p class="product-desc-short">${product.description}</p>
        
        <div class="product-price-row">
          <span class="product-price-val">$${product.price.toFixed(2)}</span>
          <button class="product-btn-add" aria-label="Add ${product.name} to Bag" onclick="addProductToCart('${product.id}')">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

// Category filter click handler
document.getElementById("category-filters")?.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;

  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.getAttribute("data-category");
  renderProductGrid();
});

// Sort select change handler
document.getElementById("sort-select")?.addEventListener("change", (e) => {
  activeSort = e.target.value;
  renderProductGrid();
});

// Search input handler
document.getElementById("search-input")?.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProductGrid();
});

window.resetFilters = function() {
  activeCategory = "all";
  activeSort = "default";
  searchQuery = "";
  
  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.value = "";
  
  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) sortSelect.value = "default";

  document.querySelectorAll(".filter-btn").forEach(b => {
    b.classList.remove("active");
    if (b.getAttribute("data-category") === "all") b.classList.add("active");
  });

  renderProductGrid();
};

/* ==========================================================================
   JERSEY LIVE CUSTOMIZER & 3D TILT
   ========================================================================== */
function initCustomizer() {
  // Render Base Picker Buttons
  const basePicker = document.getElementById("customizer-base-picker");
  if (basePicker) {
    basePicker.innerHTML = Object.entries(CUSTOMIZER_BASES).map(([key, value]) => {
      // Style base representations for picker dots
      const activeClass = key === customizerState.base ? "active" : "";
      
      let miniStripeStyle = "";
      if (value.stripeStyle !== "none") {
        miniStripeStyle = `background: ${value.stripeStyle}, ${value.bgColor};`;
      } else {
        miniStripeStyle = `background: ${value.bgColor};`;
      }

      return `
        <button class="kit-choice-btn ${activeClass}" data-kit-base="${key}">
          <div class="kit-choice-mini-jersey" style="${miniStripeStyle} border-top: 5px solid ${value.trimColor};"></div>
          <span>${value.name}</span>
        </button>
      `;
    }).join("");
  }

  // Base selection listener
  basePicker?.addEventListener("click", (e) => {
    const btn = e.target.closest(".kit-choice-btn");
    if (!btn) return;

    document.querySelectorAll(".kit-choice-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const baseKey = btn.getAttribute("data-kit-base");
    customizerState.base = baseKey;
    
    // Auto-update base specs
    const baseConfig = CUSTOMIZER_BASES[baseKey];
    customizerState.fontStyle = baseConfig.fontFamily;
    customizerState.color = baseConfig.fontColor;

    // Sync input selectors in UI
    const fontSelect = document.getElementById("custom-font-style");
    if (fontSelect) fontSelect.value = baseConfig.fontFamily;

    // Reset color choice highlights
    document.querySelectorAll(".color-choice-btn").forEach(c => {
      c.classList.remove("active");
      if (c.getAttribute("data-color") === baseConfig.fontColor) {
        c.classList.add("active");
      }
    });

    updateCustomizerPreview();
  });

  // Input listeners
  const nameInput = document.getElementById("custom-name");
  nameInput?.addEventListener("input", (e) => {
    // Upper-case filtering and alpha characters check
    let val = e.target.value.toUpperCase().replace(/[^A-Z\s]/g, "");
    e.target.value = val;
    customizerState.name = val || "YOUR NAME";
    updateCustomizerPreview();
  });

  const numInput = document.getElementById("custom-number");
  numInput?.addEventListener("input", (e) => {
    let val = e.target.value.replace(/[^0-9]/g, "");
    e.target.value = val;
    customizerState.number = val || "10";
    updateCustomizerPreview();
  });

  document.getElementById("custom-font-style")?.addEventListener("change", (e) => {
    customizerState.fontStyle = e.target.value;
    updateCustomizerPreview();
  });

  document.getElementById("customizer-color-picker")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".color-choice-btn");
    if (!btn) return;

    document.querySelectorAll(".color-choice-btn").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    customizerState.color = btn.getAttribute("data-color");
    updateCustomizerPreview();
  });

  document.getElementById("customizer-size-picker")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".size-btn");
    if (!btn) return;

    document.querySelectorAll(".size-btn").forEach(s => s.classList.remove("active"));
    btn.classList.add("active");
    customizerState.size = btn.getAttribute("data-size");
  });

  // 3D Card Hover Tilt Interaction
  const container = document.querySelector(".customizer-preview-container");
  const card = document.getElementById("jersey-mockup-card");
  
  if (container && card) {
    let bounds = null;
    
    container.addEventListener("mouseenter", () => {
      bounds = container.getBoundingClientRect();
    });

    container.addEventListener("mousemove", (e) => {
      if (!bounds) return;
      
      const mouseX = e.clientX - bounds.left;
      const mouseY = e.clientY - bounds.top;
      
      // Calculate rotation ranges (-35deg to 35deg)
      const rotateY = ((mouseX / bounds.width) - 0.5) * 35;
      const rotateX = -((mouseY / bounds.height) - 0.5) * 35;
      
      // Use requestAnimationFrame to smooth style mutations
      window.requestAnimationFrame(() => {
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
    });

    container.addEventListener("mouseleave", () => {
      bounds = null;
      card.style.transform = "rotateX(12deg) rotateY(-8deg)";
    });
  }

  // Add customized item to cart action
  document.getElementById("add-custom-to-cart-btn")?.addEventListener("click", () => {
    addCustomItemToCart();
  });

  updateCustomizerPreview();
}

function updateCustomizerPreview() {
  const baseConfig = CUSTOMIZER_BASES[customizerState.base];
  if (!baseConfig) return;

  const baseFill = document.getElementById("jersey-base-fill");
  const stripes = document.getElementById("jersey-stripes");
  const trims = document.getElementById("jersey-trims");
  const previewName = document.getElementById("jersey-preview-name");
  const previewNumber = document.getElementById("jersey-preview-number");

  // Apply colors and textures
  if (baseFill) baseFill.style.backgroundColor = baseConfig.bgColor;
  
  if (stripes) {
    if (baseConfig.stripeStyle !== "none") {
      stripes.style.background = baseConfig.stripeStyle;
      stripes.style.display = "block";
    } else {
      stripes.style.display = "none";
    }
  }

  if (trims) {
    trims.style.borderTopColor = baseConfig.trimColor;
  }

  // Set printing texts
  if (previewName) {
    previewName.textContent = customizerState.name;
    previewName.style.color = customizerState.color;
    
    // Set custom font classes
    previewName.className = "jersey-player-name";
    previewName.classList.add(customizerState.fontStyle);
  }

  if (previewNumber) {
    previewNumber.textContent = customizerState.number;
    previewNumber.style.color = customizerState.color;
    
    // Set custom font classes
    previewNumber.className = "jersey-player-number";
    previewNumber.classList.add(customizerState.fontStyle);
  }
}

/* ==========================================================================
   CART OPERATIONS
   ========================================================================== */
function initCartDrawer() {
  const toggleBtn = document.getElementById("cart-toggle-btn");
  const closeBtn = document.getElementById("cart-close-btn");
  const backdrop = document.getElementById("cart-backdrop");
  const drawer = document.getElementById("cart-drawer");

  const openDrawer = () => {
    drawer.classList.add("active");
    backdrop.classList.add("active");
    drawer.setAttribute("aria-hidden", "false");
    renderCart();
  };

  const closeDrawer = () => {
    drawer.classList.remove("active");
    backdrop.classList.remove("active");
    drawer.setAttribute("aria-hidden", "true");
  };

  toggleBtn?.addEventListener("click", openDrawer);
  closeBtn?.addEventListener("click", closeDrawer);
  backdrop?.addEventListener("click", closeDrawer);
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  const headerCount = document.getElementById("cart-header-count");
  
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  if (badge) badge.textContent = totalQty;
  if (headerCount) headerCount.textContent = totalQty;
}

window.addProductToCart = function(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  // Since standard cards don't pick sizes on list view, we default to "M" or open customizer.
  // Standard addition:
  const cartItemId = `${product.id}-M`;
  const existing = cart.find(item => item.cartId === cartItemId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      cartId: cartItemId,
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: "M",
      isCustom: false,
      quantity: 1
    });
  }

  saveCart();
  updateCartBadge();
  
  // Show notification/Open drawer
  document.getElementById("cart-drawer").classList.add("active");
  document.getElementById("cart-backdrop").classList.add("active");
  renderCart();
};

function addCustomItemToCart() {
  // Validate custom configurations
  if (!customizerState.name.trim()) {
    alert("Please enter a custom printing name.");
    return;
  }

  const customId = `custom-${customizerState.base}-${customizerState.size}-${Date.now()}`;
  const baseConfig = CUSTOMIZER_BASES[customizerState.base];

  cart.push({
    cartId: customId,
    id: customizerState.base,
    name: `${baseConfig.name} (Custom Kit)`,
    price: customizerState.price,
    image: `asset/retro_${customizerState.base}.png`,
    size: customizerState.size,
    isCustom: true,
    customName: customizerState.name,
    customNumber: customizerState.number,
    quantity: 1
  });

  saveCart();
  updateCartBadge();
  
  // Open cart drawer
  document.getElementById("cart-drawer").classList.add("active");
  document.getElementById("cart-backdrop").classList.add("active");
  renderCart();
}

function saveCart() {
  localStorage.setItem("jersey_junction_cart", JSON.stringify(cart));
}

function renderCart() {
  const container = document.getElementById("cart-items-container");
  const subtotalVal = document.getElementById("cart-subtotal");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-message">
        <p>Your shopping bag is empty.</p>
        <a href="#shop" class="btn btn-secondary" onclick="document.getElementById('cart-close-btn').click();">Browse Shirts</a>
      </div>
    `;
    if (subtotalVal) subtotalVal.textContent = "$0.00";
    return;
  }

  let subtotal = 0;

  container.innerHTML = cart.map(item => {
    const itemCost = item.price * item.quantity;
    subtotal += itemCost;

    return `
      <div class="cart-item-row" data-cart-id="${item.cartId}">
        <div class="cart-item-img">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-details">
          <h4>${item.name}</h4>
          <div class="cart-item-spec">
            Size: <span>${item.size}</span>
            ${item.isCustom ? `<br>Custom Print: <span>${item.customName} #${item.customNumber}</span>` : ""}
          </div>
          <div class="cart-item-action-row">
            <div class="qty-control-wrapper">
              <button class="qty-btn minus" onclick="changeQty('${item.cartId}', -1)" aria-label="Decrease quantity">-</button>
              <span class="qty-value">${item.quantity}</span>
              <button class="qty-btn plus" onclick="changeQty('${item.cartId}', 1)" aria-label="Increase quantity">+</button>
            </div>
            <span class="cart-item-remove-btn" onclick="removeCartItem('${item.cartId}')">Remove</span>
          </div>
        </div>
        <div class="cart-item-price">$${itemCost.toFixed(2)}</div>
      </div>
    `;
  }).join("");

  if (subtotalVal) subtotalVal.textContent = `$${subtotal.toFixed(2)}`;
}

window.changeQty = function(cartId, change) {
  const item = cart.find(i => i.cartId === cartId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.cartId !== cartId);
  }

  saveCart();
  updateCartBadge();
  renderCart();
};

window.removeCartItem = function(cartId) {
  cart = cart.filter(i => i.cartId !== cartId);
  saveCart();
  updateCartBadge();
  renderCart();
};

/* ==========================================================================
   CHECKOUT WIZARD FLOW & CARD ANIMATIONS
   ========================================================================== */
function initCheckoutFlow() {
  const checkoutBtn = document.getElementById("checkout-btn");
  const modalBackdrop = document.getElementById("checkout-modal-backdrop");
  const closeBtn = document.getElementById("checkout-close-btn");
  const successCloseBtn = document.getElementById("success-close-btn");
  
  // Slide panels
  const step1 = document.getElementById("checkout-step-1");
  const step2 = document.getElementById("checkout-step-2");
  const step3 = document.getElementById("checkout-step-3");
  
  // Step indicators
  const ind1 = document.getElementById("step-ind-1");
  const ind2 = document.getElementById("step-ind-2");
  const ind3 = document.getElementById("step-ind-3");

  const openCheckout = () => {
    if (cart.length === 0) {
      alert("Your bag is empty! Add products first.");
      return;
    }
    
    // Close cart drawer
    document.getElementById("cart-close-btn").click();
    
    // Populate summaries
    renderCheckoutSummary();
    
    // Reset steps
    step1.classList.add("active");
    step2.classList.remove("active");
    step3.classList.remove("active");
    
    ind1.className = "step-indicator active";
    ind2.className = "step-indicator";
    ind3.className = "step-indicator";

    modalBackdrop.classList.add("active");
  };

  const closeCheckout = () => {
    modalBackdrop.classList.remove("active");
  };

  checkoutBtn?.addEventListener("click", openCheckout);
  closeBtn?.addEventListener("click", closeCheckout);
  
  // Step 1 Shipping submit handler
  document.getElementById("shipping-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    step1.classList.remove("active");
    step2.classList.add("active");
    ind1.className = "step-indicator done";
    ind2.className = "step-indicator active";
  });

  // Step 2 Back to Step 1 Shipping
  document.getElementById("payment-back-btn")?.addEventListener("click", () => {
    step2.classList.remove("active");
    step1.classList.add("active");
    ind1.className = "step-indicator active";
    ind2.className = "step-indicator";
  });

  // Step 2 Payment submit simulation
  document.getElementById("payment-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const payBtn = document.getElementById("payment-submit-btn");
    const originalText = payBtn.textContent;
    payBtn.disabled = true;
    payBtn.textContent = "Processing Secure Payment...";

    // 2-second mock validation latency
    setTimeout(() => {
      // Clear cart
      cart = [];
      saveCart();
      updateCartBadge();

      // Render Step 3 Success
      payBtn.disabled = false;
      payBtn.textContent = originalText;
      
      step2.classList.remove("active");
      step3.classList.add("active");
      
      ind2.className = "step-indicator done";
      ind3.className = "step-indicator done";
      
      // Order ID generation
      const orderId = "RK-" + Math.floor(10000 + Math.random() * 90000);
      document.getElementById("confirmed-order-id").textContent = `#${orderId}`;

      // Launch Confetti Effect
      triggerConfetti();
    }, 2000);
  });

  // Success complete handler
  successCloseBtn?.addEventListener("click", () => {
    closeCheckout();
    window.location.hash = "#shop";
  });

  // Credit Card Animation listeners
  const cardElement = document.getElementById("credit-card-card");
  
  // Holder sync
  const cardHolderInput = document.getElementById("card-holder");
  cardHolderInput?.addEventListener("input", (e) => {
    const val = e.target.value.toUpperCase();
    document.getElementById("card-holder-preview").textContent = val || "YOUR NAME HERE";
  });

  // Number sync & spacing group formats
  const cardNumInput = document.getElementById("card-number");
  cardNumInput?.addEventListener("input", (e) => {
    let val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let matches = val.match(/\d{4,16}/g);
    let match = matches && matches[0] || '';
    let parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      e.target.value = parts.join(' ');
    } else {
      e.target.value = val;
    }
    
    document.getElementById("card-num-preview").textContent = e.target.value || "•••• •••• •••• ••••";
  });

  // Expiry sync
  const cardExpiryInput = document.getElementById("card-expiry");
  cardExpiryInput?.addEventListener("input", (e) => {
    let val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (val.length >= 2) {
      e.target.value = val.substring(0, 2) + '/' + val.substring(2, 4);
    } else {
      e.target.value = val;
    }
    document.getElementById("card-expiry-preview").textContent = e.target.value || "MM/YY";
  });

  // CVV sync and 3D card flip toggle
  const cardCvvInput = document.getElementById("card-cvv");
  cardCvvInput?.addEventListener("focus", () => {
    cardElement.classList.add("flipped");
  });
  cardCvvInput?.addEventListener("blur", () => {
    cardElement.classList.remove("flipped");
  });
  cardCvvInput?.addEventListener("input", (e) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    e.target.value = val;
    document.getElementById("card-cvv-preview").textContent = val ? "•".repeat(val.length) : "•••";
  });
}

function renderCheckoutSummary() {
  const listContainer = document.getElementById("mini-summary-items");
  const totalVal = document.getElementById("mini-summary-total-val");
  const totalValSec = document.getElementById("mini-summary-total-val");
  
  if (!listContainer) return;

  let total = 0;
  listContainer.innerHTML = cart.map(item => {
    const cost = item.price * item.quantity;
    total += cost;
    return `
      <div class="mini-item-line">
        <span>${item.quantity}x ${item.name} (${item.size})</span>
        <span>$${cost.toFixed(2)}</span>
      </div>
    `;
  }).join("");

  if (totalVal) totalVal.textContent = `$${total.toFixed(2)}`;
}

/* ==========================================================================
   VISUAL DECORATIVE EFFECTS (CONFETTI)
   ========================================================================== */
function triggerConfetti() {
  const container = document.getElementById("checkout-step-3");
  if (!container) return;

  for (let i = 0; i < 40; i++) {
    const confetti = document.createElement("div");
    confetti.style.position = "absolute";
    confetti.style.width = Math.random() * 8 + 5 + "px";
    confetti.style.height = Math.random() * 12 + 6 + "px";
    confetti.style.background = ["#ffd700", "#00f2fe", "#ff007f", "#10b981"][Math.floor(Math.random() * 4)];
    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.top = "10%";
    confetti.style.zIndex = "10";
    confetti.style.opacity = Math.random() + 0.5;
    confetti.style.borderRadius = "2px";
    
    // Custom random animations
    const duration = Math.random() * 1.5 + 1.5;
    const rotate = Math.random() * 360;
    
    confetti.style.transition = `transform ${duration}s ease-out, opacity ${duration}s ease-out`;
    container.appendChild(confetti);

    // Apply animation frame offsets asynchronously
    setTimeout(() => {
      confetti.style.transform = `translateY(${Math.random() * 200 + 200}px) rotate(${rotate}deg) translateX(${Math.random() * 40 - 20}px)`;
      confetti.style.opacity = "0";
    }, 50);

    // Cleanup elements
    setTimeout(() => {
      confetti.remove();
    }, duration * 1000 + 100);
  }
}

/* ==========================================================================
   VIDEO INTERMEDIATE LOOP INTERVAL
   ========================================================================== */
function initHeroVideoInterval() {
  const video = document.getElementById("hero-video");
  if (!video) return;

  video.addEventListener("ended", () => {
    setTimeout(() => {
      video.currentTime = 0;
      video.play().catch(err => console.log("Video play interrupted:", err));
    }, 10000); // 10 seconds interval delay
  });
}
