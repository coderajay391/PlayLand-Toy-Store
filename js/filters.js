/**
 * PlayLand Toy Store - Filtering, Searching & Sorting Module
 */

let filteredProducts = [...PRODUCTS];

// Render Product Grid
function renderProducts(productsToRender) {
  const grid = document.getElementById('productGrid');
  const noProductsState = document.getElementById('noProductsState');
  const countText = document.getElementById('productCountText');

  if (!grid) return;

  if (countText) {
    countText.textContent = `Showing ${productsToRender.length} of ${PRODUCTS.length} magical toys`;
  }

  if (productsToRender.length === 0) {
    grid.innerHTML = '';
    if (noProductsState) noProductsState.classList.remove('hidden');
    return;
  }

  if (noProductsState) noProductsState.classList.add('hidden');

  grid.innerHTML = productsToRender.map(product => {
    const isWishlisted = isInWishlist(product.id);
    const starHtml = generateStarRating(product.rating);

    return `
      <div class="product-card">
        <div class="product-image-box">
          <div class="product-badges">
            ${product.discount > 0 ? `<span class="badge-discount">-${product.discount}%</span>` : ''}
            ${product.isNew ? `<span class="badge-new">NEW</span>` : ''}
          </div>
          <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})" aria-label="Wishlist">
            <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <button class="quick-view-overlay-btn" onclick="openQuickView(${product.id})">Quick View</button>
        </div>
        <div class="product-content">
          <div class="product-category-age">
            <span>${product.category}</span>
            <span>Ages ${product.ageGroup}</span>
          </div>
          <h3 class="product-title" onclick="openProductDetails(${product.id})">${product.name}</h3>
          <div class="product-rating">
            <div class="stars-rating">${starHtml}</div>
            <span class="review-count">(${product.reviews})</span>
          </div>
          <div class="product-footer">
            <div class="price-box">
              <span class="current-price">${formatCurrency(product.price)}</span>
              ${product.originalPrice > product.price ? `<span class="original-price">${formatCurrency(product.originalPrice)}</span>` : ''}
            </div>
            <button class="add-to-cart-card-btn" onclick="addToCart(${product.id})" aria-label="Add to Cart" title="Add to Cart">
              <i class="fa-solid fa-bag-shopping"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Render New Arrivals Grid
function renderNewArrivals() {
  const container = document.getElementById('newArrivalsGrid');
  if (!container) return;

  const newItems = PRODUCTS.filter(p => p.isNew).slice(0, 4);

  container.innerHTML = newItems.map(product => {
    const isWishlisted = isInWishlist(product.id);
    const starHtml = generateStarRating(product.rating);

    return `
      <div class="product-card">
        <div class="product-image-box">
          <div class="product-badges">
            <span class="badge-new">NEW</span>
          </div>
          <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})" aria-label="Wishlist">
            <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <button class="quick-view-overlay-btn" onclick="openQuickView(${product.id})">Quick View</button>
        </div>
        <div class="product-content">
          <div class="product-category-age">
            <span>${product.category}</span>
            <span>Ages ${product.ageGroup}</span>
          </div>
          <h3 class="product-title" onclick="openProductDetails(${product.id})">${product.name}</h3>
          <div class="product-rating">
            <div class="stars-rating">${starHtml}</div>
            <span class="review-count">(${product.reviews})</span>
          </div>
          <div class="product-footer">
            <div class="price-box">
              <span class="current-price">${formatCurrency(product.price)}</span>
              ${product.originalPrice > product.price ? `<span class="original-price">${formatCurrency(product.originalPrice)}</span>` : ''}
            </div>
            <button class="add-to-cart-card-btn" onclick="addToCart(${product.id})" aria-label="Add to Cart" title="Add to Cart">
              <i class="fa-solid fa-bag-shopping"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Render Category Cards on Homepage
function renderCategories() {
  const container = document.getElementById('categoriesGrid');
  if (!container) return;

  const categories = [
    { name: "Soft Toys", icon: "🧸", desc: "Plush & cuddly companions" },
    { name: "Vehicles", icon: "🚗", desc: "RC cars & speedy racers" },
    { name: "Puzzles", icon: "🧩", desc: "Brain teasers & jigsaws" },
    { name: "Building Blocks", icon: "🧱", desc: "STEM magnetic tiles" },
    { name: "Arts & Crafts", icon: "🎨", desc: "Easel, paint & creative kits" },
    { name: "Educational", icon: "🤖", desc: "Robots, science & learning" },
    { name: "Games", icon: "🎮", desc: "Family board games & playsets" },
    { name: "Dolls", icon: "👧", desc: "Dollhouses & fashion dolls" }
  ];

  container.innerHTML = categories.map(cat => `
    <div class="category-card" onclick="filterByCategoryCard('${cat.name}')">
      <div class="category-icon">${cat.icon}</div>
      <h3>${cat.name}</h3>
      <p>${cat.desc}</p>
    </div>
  `).join('');
}

function filterByCategoryCard(categoryName) {
  const select = document.getElementById('categorySelectFilter');
  if (select) {
    select.value = categoryName;
    applyAllFilters();
    // Scroll to shop section
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
  }
}

// Master Filter & Sort Function
let currentSearchQuery = '';
let selectedCategory = 'all';
let selectedAge = 'all';
let maxPrice = 150;
let inStockOnly = false;
let onSaleOnly = false;
let currentSort = 'featured';

function applyAllFilters() {
  filteredProducts = PRODUCTS.filter(product => {
    // Search filter
    if (currentSearchQuery) {
      const q = currentSearchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchCat = product.category.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      if (!matchName && !matchCat && !matchDesc) return false;
    }

    // Category filter
    if (selectedCategory !== 'all' && product.category !== selectedCategory) {
      return false;
    }

    // Age filter
    if (selectedAge !== 'all' && product.ageGroup !== selectedAge) {
      return false;
    }

    // Price filter
    if (product.price > maxPrice) {
      return false;
    }

    // Stock filter
    if (inStockOnly && product.stock <= 0) {
      return false;
    }

    // Sale filter
    if (onSaleOnly && product.discount <= 0) {
      return false;
    }

    return true;
  });

  // Sorting
  if (currentSort === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  } else if (currentSort === 'newest') {
    filteredProducts.sort((a, b) => b.isNew === a.isNew ? 0 : b.isNew ? 1 : -1);
  } else if (currentSort === 'discount') {
    filteredProducts.sort((a, b) => b.discount - a.discount);
  } else {
    // Featured
    filteredProducts.sort((a, b) => b.isFeatured - a.isFeatured);
  }

  renderProducts(filteredProducts);
}

// Setup Event Listeners for Filters
document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderProducts(PRODUCTS);
  renderNewArrivals();

  // Search Inputs
  const headerSearchInput = document.getElementById('headerSearchInput');
  const headerSearchBtn = document.getElementById('headerSearchBtn');
  const mobileSearchInput = document.getElementById('mobileSearchInput');
  const mobileSearchBtn = document.getElementById('mobileSearchBtn');

  function handleSearch() {
    const val = headerSearchInput ? headerSearchInput.value : (mobileSearchInput ? mobileSearchInput.value : '');
    currentSearchQuery = val.trim();
    applyAllFilters();
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
  }

  if (headerSearchBtn) headerSearchBtn.addEventListener('click', handleSearch);
  if (headerSearchInput) {
    headerSearchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSearch();
    });
  }
  if (mobileSearchBtn) mobileSearchBtn.addEventListener('click', () => {
    handleSearch();
    document.getElementById('mobileNavDrawer').classList.remove('open');
  });

  // Category Dropdown
  const categorySelect = document.getElementById('categorySelectFilter');
  if (categorySelect) {
    categorySelect.addEventListener('change', (e) => {
      selectedCategory = e.target.value;
      applyAllFilters();
    });
  }

  // Sort Dropdown
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      applyAllFilters();
    });
  }

  // Age Pills
  const agePills = document.querySelectorAll('.age-pill');
  agePills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      agePills.forEach(p => p.classList.remove('active'));
      e.target.classList.add('active');
      selectedAge = e.target.getAttribute('data-age');
      applyAllFilters();
    });
  });

  // Price Range Slider
  const priceRange = document.getElementById('priceRange');
  const priceVal = document.getElementById('priceVal');
  if (priceRange) {
    priceRange.addEventListener('input', (e) => {
      maxPrice = parseFloat(e.target.value);
      if (priceVal) priceVal.textContent = maxPrice;
      applyAllFilters();
    });
  }

  // Checkboxes
  const inStockCheckbox = document.getElementById('inStockCheckbox');
  const onSaleCheckbox = document.getElementById('onSaleCheckbox');

  if (inStockCheckbox) {
    inStockCheckbox.addEventListener('change', (e) => {
      inStockOnly = e.target.checked;
      applyAllFilters();
    });
  }

  if (onSaleCheckbox) {
    onSaleCheckbox.addEventListener('change', (e) => {
      onSaleOnly = e.target.checked;
      applyAllFilters();
    });
  }

  // Reset Filters Btn
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const clearSearchFiltersBtn = document.getElementById('clearSearchFiltersBtn');

  function resetAll() {
    currentSearchQuery = '';
    selectedCategory = 'all';
    selectedAge = 'all';
    maxPrice = 150;
    inStockOnly = false;
    onSaleOnly = false;
    currentSort = 'featured';

    if (headerSearchInput) headerSearchInput.value = '';
    if (mobileSearchInput) mobileSearchInput.value = '';
    if (categorySelect) categorySelect.value = 'all';
    if (sortSelect) sortSelect.value = 'featured';
    if (priceRange) priceRange.value = 150;
    if (priceVal) priceVal.textContent = '150';
    if (inStockCheckbox) inStockCheckbox.checked = false;
    if (onSaleCheckbox) onSaleCheckbox.checked = false;

    agePills.forEach(p => p.classList.remove('active'));
    document.querySelector('.age-pill[data-age="all"]').classList.add('active');

    applyAllFilters();
  }

  if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetAll);
  if (clearSearchFiltersBtn) clearSearchFiltersBtn.addEventListener('click', resetAll);

  // Shop Deals Button
  const shopDealsBtn = document.getElementById('shopDealsBtn');
  if (shopDealsBtn) {
    shopDealsBtn.addEventListener('click', () => {
      onSaleOnly = true;
      if (onSaleCheckbox) onSaleCheckbox.checked = true;
      applyAllFilters();
      document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
    });
  }
});
