/**
 * PlayLand Toy Store - Wishlist Module
 */

let wishlist = JSON.parse(localStorage.getItem('playland_wishlist')) || [];

function saveWishlist() {
  localStorage.setItem('playland_wishlist', JSON.stringify(wishlist));
  updateWishlistUI();
}

function isInWishlist(productId) {
  return wishlist.some(item => item.id === productId);
}

function toggleWishlist(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const index = wishlist.findIndex(item => item.id === productId);
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast(`Removed "${product.name}" from wishlist`, 'error');
  } else {
    wishlist.push(product);
    showToast(`Added "${product.name}" to wishlist ❤️`, 'heart');
  }
  saveWishlist();
  renderProducts(filteredProducts);
  renderNewArrivals();
}

function updateWishlistUI() {
  const badge = document.getElementById('wishlistBadge');
  const modalCount = document.getElementById('wishlistModalCount');
  
  if (badge) badge.textContent = wishlist.length;
  if (modalCount) modalCount.textContent = wishlist.length;

  renderWishlistModalItems();
}

function renderWishlistModalItems() {
  const container = document.getElementById('wishlistModalBody');
  if (!container) return;

  if (wishlist.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px 20px; color: var(--text-muted);">
        <i class="fa-regular fa-heart" style="font-size: 3rem; margin-bottom: 10px; color: var(--gray);"></i>
        <p>Your wishlist is empty!</p>
        <p style="font-size: 0.85rem; margin-top: 5px;">Click the heart icon on any toy to save it for later.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = wishlist.map(item => `
    <div class="wishlist-item-card">
      <img src="${item.image}" alt="${item.name}" class="wishlist-item-img">
      <div class="wishlist-item-info">
        <div class="wishlist-item-title">${item.name}</div>
        <div class="wishlist-item-price">${formatCurrency(item.price)}</div>
      </div>
      <div class="wishlist-actions">
        <button class="btn btn-primary btn-sm" onclick="moveWishlistToCart(${item.id})">Add to Cart</button>
        <button class="btn btn-outline btn-sm" onclick="toggleWishlist(${item.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>
  `).join('');
}

function moveWishlistToCart(productId) {
  addToCart(productId);
  toggleWishlist(productId);
}

// Event Listeners for Wishlist Modal
document.addEventListener('DOMContentLoaded', () => {
  const wishlistToggleBtn = document.getElementById('wishlistToggleBtn');
  const wishlistModalOverlay = document.getElementById('wishlistModalOverlay');
  const closeWishlistModal = document.getElementById('closeWishlistModal');

  if (wishlistToggleBtn && wishlistModalOverlay) {
    wishlistToggleBtn.addEventListener('click', () => {
      wishlistModalOverlay.classList.add('open');
      renderWishlistModalItems();
    });
  }

  if (closeWishlistModal && wishlistModalOverlay) {
    closeWishlistModal.addEventListener('click', () => {
      wishlistModalOverlay.classList.remove('open');
    });
  }

  if (wishlistModalOverlay) {
    wishlistModalOverlay.addEventListener('click', (e) => {
      if (e.target === wishlistModalOverlay) {
        wishlistModalOverlay.classList.remove('open');
      }
    });
  }

  updateWishlistUI();
});
