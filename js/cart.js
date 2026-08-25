/**
 * PlayLand Toy Store - Shopping Cart Module
 */

let cart = JSON.parse(localStorage.getItem('playland_cart')) || [];
let activeDiscountPercent = 0;
let appliedPromoCode = '';
const SHIPPING_FEE = 5.00;

function saveCart() {
  localStorage.setItem('playland_cart', JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId, quantity = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity
    });
  }

  saveCart();
  showToast(`Added "${product.name}" to cart! 🛍️`, 'success');
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  showToast('Removed item from cart', 'error');
}

function updateQuantity(productId, change) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
  }
}

function clearCart() {
  cart = [];
  activeDiscountPercent = 0;
  appliedPromoCode = '';
  saveCart();
  showToast('Cart cleared', 'error');
}

function calculateCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = (subtotal * activeDiscountPercent) / 100;
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal - discountAmount + shipping;

  return {
    subtotal,
    discountAmount,
    shipping,
    total
  };
}

function updateCartUI() {
  const badge = document.getElementById('cartBadge');
  const headerCount = document.getElementById('cartCountHeader');
  const container = document.getElementById('cartItemsContainer');
  
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (badge) badge.textContent = totalItemsCount;
  if (headerCount) headerCount.textContent = totalItemsCount;

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 60px 20px; color: var(--text-muted);">
        <i class="fa-solid fa-bag-shopping" style="font-size: 3.5rem; margin-bottom: 15px; color: var(--gray);"></i>
        <h3>Your shopping bag is empty</h3>
        <p style="font-size: 0.9rem; margin-top: 8px;">Explore our magical catalog and add your favorite toys!</p>
      </div>
    `;
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item-card">
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fa-solid fa-xmark"></i></button>
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">${formatCurrency(item.price)}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
            <span>${item.quantity}</span>
            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Update summary totals
  const totals = calculateCartTotals();
  const subtotalEl = document.getElementById('cartSubtotal');
  const discountEl = document.getElementById('cartDiscount');
  const shippingEl = document.getElementById('cartShipping');
  const totalEl = document.getElementById('cartTotal');

  if (subtotalEl) subtotalEl.textContent = formatCurrency(totals.subtotal);
  if (discountEl) discountEl.textContent = `-${formatCurrency(totals.discountAmount)}`;
  if (shippingEl) shippingEl.textContent = totals.shipping === 0 ? 'FREE 🎉' : formatCurrency(totals.shipping);
  if (totalEl) totalEl.textContent = formatCurrency(totals.total);
}

// Event Listeners for Cart Drawer
document.addEventListener('DOMContentLoaded', () => {
  const cartToggleBtn = document.getElementById('cartToggleBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const clearCartBtn = document.getElementById('clearCartBtn');
  const applyPromoBtn = document.getElementById('applyPromoBtn');

  function openCart() {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('open');
    updateCartUI();
  }

  function closeCart() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('open');
  }

  if (cartToggleBtn) cartToggleBtn.addEventListener('click', openCart);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
  if (clearCartBtn) clearCartBtn.addEventListener('click', clearCart);

  if (applyPromoBtn) {
    applyPromoBtn.addEventListener('click', () => {
      const promoInput = document.getElementById('promoInput');
      const code = promoInput.value.trim().toUpperCase();

      if (code === 'PLAYLAND50' || code === 'TOY10') {
        activeDiscountPercent = 10;
        appliedPromoCode = code;
        showToast('Promo code applied successfully! 10% OFF 🎉', 'success');
        updateCartUI();
      } else {
        showToast('Invalid promo code. Try PLAYLAND50', 'error');
      }
    });
  }

  updateCartUI();
});
