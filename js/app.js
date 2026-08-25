/**
 * PlayLand Toy Store - Main Application Logic & Modals
 */

// Countdown Timer for Deals Section
function initCountdown() {
  // Set target 2 days from now or static future time
  let timeRemaining = 2 * 24 * 60 * 60 + 14 * 3600 + 45 * 60 + 30; // seconds

  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  if (!daysEl) return;

  setInterval(() => {
    if (timeRemaining > 0) timeRemaining--;

    const d = Math.floor(timeRemaining / (3600 * 24));
    const h = Math.floor((timeRemaining % (3600 * 24)) / 3600);
    const m = Math.floor((timeRemaining % 3600) / 60);
    const s = timeRemaining % 60;

    daysEl.textContent = String(d).padStart(2, '0');
    hoursEl.textContent = String(h).padStart(2, '0');
    minutesEl.textContent = String(m).padStart(2, '0');
    secondsEl.textContent = String(s).padStart(2, '0');
  }, 1000);
}

// Testimonial Slider
function initTestimonials() {
  const track = document.getElementById('testimonialTrack');
  const dots = document.querySelectorAll('.testimonial-dots .dot');
  if (!track || dots.length === 0) return;

  let currentIndex = 0;
  const totalSlides = dots.length;

  function goToSlide(index) {
    currentIndex = index;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      goToSlide(index);
    });
  });

  // Auto slide every 5 seconds
  setInterval(() => {
    currentIndex = (currentIndex + 1) % totalSlides;
    goToSlide(currentIndex);
  }, 5000);
}

// Quick View Modal
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  const modal = document.getElementById('quickViewModal');
  const content = document.getElementById('quickViewContent');
  if (!product || !modal || !content) return;

  const starHtml = generateStarRating(product.rating);
  const isWishlisted = isInWishlist(product.id);

  content.innerHTML = `
    <div class="modal-header">
      <h3>Quick View</h3>
      <button class="modal-close-btn" onclick="closeQuickView()">&times;</button>
    </div>
    <div class="quick-view-grid">
      <div>
        <img src="${product.image}" alt="${product.name}" class="quick-view-img">
      </div>
      <div class="quick-view-details">
        <div class="product-category-age">
          <span>${product.category}</span>
          <span>Ages ${product.ageGroup}</span>
        </div>
        <h2>${product.name}</h2>
        <div class="product-rating">
          <div class="stars-rating">${starHtml}</div>
          <span class="review-count">(${product.reviews} reviews)</span>
        </div>
        <div class="price-box">
          <span class="current-price" style="font-size: 1.8rem;">${formatCurrency(product.price)}</span>
          ${product.originalPrice > product.price ? `<span class="original-price" style="font-size: 1.1rem;">${formatCurrency(product.originalPrice)}</span>` : ''}
        </div>
        <p>${product.description}</p>
        <p style="font-size: 0.85rem; color: #27ae60; font-weight: 600; margin-bottom: 15px;">
          <i class="fa-solid fa-check"></i> In Stock (${product.stock} available)
        </p>
        <div class="modal-qty-row">
          <label for="quickQty">Quantity:</label>
          <select id="quickQty">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
        </div>
        <div style="display: flex; gap: 10px;">
          <button class="btn btn-primary" onclick="addQuickViewToCart(${product.id})" style="flex: 1;">
            <i class="fa-solid fa-bag-shopping"></i> Add to Cart
          </button>
          <button class="btn btn-outline" onclick="toggleWishlist(${product.id})">
            <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('open');
}

function closeQuickView() {
  const modal = document.getElementById('quickViewModal');
  if (modal) modal.classList.remove('open');
}

function addQuickViewToCart(productId) {
  const qtySelect = document.getElementById('quickQty');
  const qty = qtySelect ? parseInt(qtySelect.value) : 1;
  addToCart(productId, qty);
  closeQuickView();
}

// Product Details Modal / View
function openProductDetails(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  const modal = document.getElementById('productDetailsModal');
  const content = document.getElementById('productDetailsContent');
  if (!product || !modal || !content) return;

  const starHtml = generateStarRating(product.rating);
  const isWishlisted = isInWishlist(product.id);

  content.innerHTML = `
    <div class="modal-header">
      <h3>Toy Details</h3>
      <button class="modal-close-btn" onclick="closeProductDetails()">&times;</button>
    </div>
    <div style="padding: 30px;">
      <div class="quick-view-grid" style="align-items: start; margin-bottom: 30px;">
        <div>
          <img src="${product.image}" alt="${product.name}" class="quick-view-img">
        </div>
        <div>
          <div class="product-category-age">
            <span>${product.category}</span>
            <span>Ages ${product.ageGroup}</span>
          </div>
          <h2 style="font-size: 2rem; margin-bottom: 10px;">${product.name}</h2>
          <div class="product-rating" style="margin-bottom: 15px;">
            <div class="stars-rating">${starHtml}</div>
            <span class="review-count">(${product.reviews} verified reviews)</span>
          </div>
          <div class="price-box" style="margin-bottom: 20px;">
            <span class="current-price" style="font-size: 2rem;">${formatCurrency(product.price)}</span>
            ${product.originalPrice > product.price ? `<span class="original-price" style="font-size: 1.2rem;">${formatCurrency(product.originalPrice)}</span>` : ''}
            ${product.discount > 0 ? `<span class="badge-discount" style="margin-left: 10px;">Save ${product.discount}%</span>` : ''}
          </div>
          <p style="color: var(--text-muted); line-height: 1.7; margin-bottom: 20px;">${product.description}</p>
          <div style="background: var(--gray-light); padding: 15px; border-radius: var(--radius-sm); margin-bottom: 20px; font-size: 0.9rem;">
            <p><strong>Specifications:</strong> ${product.specifications}</p>
            <p style="margin-top: 6px;"><strong>Material:</strong> ${product.material}</p>
            <p style="margin-top: 6px;"><strong>Safety Note:</strong> ${product.safety}</p>
          </div>
          <div style="display: flex; gap: 15px;">
            <button class="btn btn-primary btn-lg" onclick="addToCart(${product.id}); closeProductDetails();" style="flex: 1;">
              <i class="fa-solid fa-bag-shopping"></i> Add to Cart
            </button>
            <button class="btn btn-outline btn-lg" onclick="toggleWishlist(${product.id})">
              <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i> Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('open');
}

function closeProductDetails() {
  const modal = document.getElementById('productDetailsModal');
  if (modal) modal.classList.remove('open');
}

// Checkout Flow & Validation
function initCheckout() {
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutModal = document.getElementById('checkoutModal');
  const closeCheckoutModal = document.getElementById('closeCheckoutModal');
  const checkoutForm = document.getElementById('checkoutForm');
  const orderSuccessModal = document.getElementById('orderSuccessModal');
  const continueShoppingBtn = document.getElementById('continueShoppingBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');

  if (checkoutBtn && checkoutModal) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        showToast('Your cart is empty! Add toys before checkout.', 'error');
        return;
      }
      // Close cart drawer
      if (cartDrawer) cartDrawer.classList.remove('open');
      if (cartOverlay) cartOverlay.classList.remove('open');

      // Populate summary in checkout modal
      populateCheckoutSummary();
      checkoutModal.classList.add('open');
    });
  }

  if (closeCheckoutModal && checkoutModal) {
    closeCheckoutModal.addEventListener('click', () => {
      checkoutModal.classList.remove('open');
    });
  }

  // Payment method toggle card details
  const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
  const cardDetailsContainer = document.getElementById('cardDetailsContainer');
  paymentRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      if (cardDetailsContainer) {
        cardDetailsContainer.style.display = e.target.value === 'Card' ? 'block' : 'none';
      }
    });
  });

  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic client-side validation
      const name = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const address = document.getElementById('address').value.trim();
      const city = document.getElementById('city').value.trim();
      const zip = document.getElementById('zip').value.trim();

      if (!name || !email || !phone || !address || !city || !zip) {
        showToast('Please fill in all required customer information fields.', 'error');
        return;
      }

      // Generate order success details
      const orderNumber = 'PL-' + Math.floor(100000 + Math.random() * 900000);
      const totals = calculateCartTotals();

      const orderDetailsBox = document.getElementById('orderDetailsBox');
      if (orderDetailsBox) {
        orderDetailsBox.innerHTML = `
          <p><strong>Order Number:</strong> ${orderNumber}</p>
          <p><strong>Customer Name:</strong> ${name}</p>
          <p><strong>Shipping Address:</strong> ${address}, ${city} - ${zip}</p>
          <p><strong>Total Paid:</strong> ${formatCurrency(totals.total)}</p>
          <p><strong>Estimated Delivery:</strong> 3-5 Business Days 🚚</p>
        `;
      }

      // Close checkout modal, open success modal, clear cart
      checkoutModal.classList.remove('open');
      if (orderSuccessModal) orderSuccessModal.classList.add('open');
      clearCart();
    });
  }

  if (continueShoppingBtn && orderSuccessModal) {
    continueShoppingBtn.addEventListener('click', () => {
      orderSuccessModal.classList.remove('open');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

function populateCheckoutSummary() {
  const container = document.getElementById('checkoutSummaryItems');
  const subtotalEl = document.getElementById('checkoutSubtotal');
  const shippingEl = document.getElementById('checkoutShipping');
  const totalEl = document.getElementById('checkoutTotalAmount');

  if (!container) return;

  container.innerHTML = cart.map(item => `
    <div class="summary-item-row">
      <span>${item.name} (x${item.quantity})</span>
      <span>${formatCurrency(item.price * item.quantity)}</span>
    </div>
  `).join('');

  const totals = calculateCartTotals();
  if (subtotalEl) subtotalEl.textContent = formatCurrency(totals.subtotal);
  if (shippingEl) shippingEl.textContent = totals.shipping === 0 ? 'FREE' : formatCurrency(totals.shipping);
  if (totalEl) totalEl.textContent = formatCurrency(totals.total);
}

// Newsletter Form
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  const msg = document.getElementById('newsletterMsg');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      if (emailInput && emailInput.value) {
        if (msg) {
          msg.textContent = "🎉 Thank you for subscribing! Check your inbox for your 10% discount code.";
          msg.style.color = "#ffe66d";
        }
        emailInput.value = '';
        showToast('Successfully subscribed! Enjoy your 10% discount.', 'success');
      }
    });
  }
}

// Mobile Menu & Sticky Header & Back to Top
function initNavigationAndScroll() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const siteHeader = document.getElementById('siteHeader');

  if (mobileMenuBtn && mobileNavDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileNavDrawer.classList.add('open');
    });
  }

  if (closeDrawerBtn && mobileNavDrawer) {
    closeDrawerBtn.addEventListener('click', () => {
      mobileNavDrawer.classList.remove('open');
    });
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNavDrawer) mobileNavDrawer.classList.remove('open');
    });
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      if (backToTopBtn) backToTopBtn.classList.add('show');
    } else {
      if (backToTopBtn) backToTopBtn.classList.remove('show');
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// Initialize all app features on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initTestimonials();
  initCheckout();
  initNewsletter();
  initNavigationAndScroll();
});
