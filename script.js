// ==================== Configuration ====================
const WEBHOOK_URL = 'https://discord.com/api/webhooks/1424080691817091177/YBemJsQgSZglj1mNE8MQGnd_NVUQdsKsZlsXqCVvOkrNvwaioMwNYpw0811PYFA7vp7g';

// ==================== Products Data ====================
const products = [
    // ماط مزرعة - حيوانات نادرة (5 منتجات)
    { id: 1, name: '', price: 0, category: 'farm', subcategory: 'rare-animals', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 2, name: '', price: 0, category: 'farm', subcategory: 'rare-animals', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 3, name: '', price: 0, category: 'farm', subcategory: 'rare-animals', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 4, name: '', price: 0, category: 'farm', subcategory: 'rare-animals', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 5, name: '', price: 0, category: 'farm', subcategory: 'rare-animals', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },

    // ماط مزرعة - حيوانات عمر (5 منتجات)
    { id: 6, name: '', price: 0, category: 'farm', subcategory: 'age-animals', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 7, name: '', price: 0, category: 'farm', subcategory: 'age-animals', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 8, name: '', price: 0, category: 'farm', subcategory: 'age-animals', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 9, name: '', price: 0, category: 'farm', subcategory: 'age-animals', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 10, name: '', price: 0, category: 'farm', subcategory: 'age-animals', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },

    // ماط مزرعة - نباتات نادرة (5 منتجات)
    { id: 11, name: '', price: 0, category: 'farm', subcategory: 'rare-plants', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 12, name: '', price: 0, category: 'farm', subcategory: 'rare-plants', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 13, name: '', price: 0, category: 'farm', subcategory: 'rare-plants', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 14, name: '', price: 0, category: 'farm', subcategory: 'rare-plants', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 15, name: '', price: 0, category: 'farm', subcategory: 'rare-plants', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    
    // ماط سرقة - سكريبتات (5 منتجات)
    { id: 16, name: '', price: 0, category: 'theft', subcategory: 'scripts', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 17, name: '', price: 0, category: 'theft', subcategory: 'scripts', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 18, name: '', price: 0, category: 'theft', subcategory: 'scripts', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 19, name: '', price: 0, category: 'theft', subcategory: 'scripts', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 20, name: '', price: 0, category: 'theft', subcategory: 'scripts', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },

    // بلوكس فروت - فواكه (5 منتجات)
    { id: 21, name: '', price: 0, category: 'bloxfruits', subcategory: 'fruits', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 22, name: '', price: 0, category: 'bloxfruits', subcategory: 'fruits', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 23, name: '', price: 0, category: 'bloxfruits', subcategory: 'fruits', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 24, name: '', price: 0, category: 'bloxfruits', subcategory: 'fruits', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 25, name: '', price: 0, category: 'bloxfruits', subcategory: 'fruits', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },

    // بلوكس فروت - بيرمات (5 منتجات)
    { id: 26, name: '', price: 0, category: 'bloxfruits', subcategory: 'perms', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 27, name: '', price: 0, category: 'bloxfruits', subcategory: 'perms', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 28, name: '', price: 0, category: 'bloxfruits', subcategory: 'perms', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 29, name: '', price: 0, category: 'bloxfruits', subcategory: 'perms', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 30, name: '', price: 0, category: 'bloxfruits', subcategory: 'perms', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },

    // بلوكس فروت - تضبيط حسابات (5 منتجات)
    { id: 31, name: '', price: 0, category: 'bloxfruits', subcategory: 'account-setup', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 32, name: '', price: 0, category: 'bloxfruits', subcategory: 'account-setup', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 33, name: '', price: 0, category: 'bloxfruits', subcategory: 'account-setup', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 34, name: '', price: 0, category: 'bloxfruits', subcategory: 'account-setup', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 35, name: '', price: 0, category: 'bloxfruits', subcategory: 'account-setup', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },

    // بلوكس فروت - حسابات جاهزة (5 منتجات)
    { id: 36, name: '', price: 0, category: 'bloxfruits', subcategory: 'ready-accounts', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 37, name: '', price: 0, category: 'bloxfruits', subcategory: 'ready-accounts', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 38, name: '', price: 0, category: 'bloxfruits', subcategory: 'ready-accounts', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 39, name: '', price: 0, category: 'bloxfruits', subcategory: 'ready-accounts', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 40, name: '', price: 0, category: 'bloxfruits', subcategory: 'ready-accounts', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },

    // بيس (5 منتجات)
    { id: 41, name: '', price: 0, category: 'bass', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 42, name: '', price: 0, category: 'bass', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 43, name: '', price: 0, category: 'bass', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 44, name: '', price: 0, category: 'bass', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 45, name: '', price: 0, category: 'bass', badge: '', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },

    // باونتي راش (5 منتجات)
    { id: 46, name: '', price: 0, category: 'bounty', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 47, name: '', price: 0, category: 'bounty', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 48, name: '', price: 0, category: 'bounty', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 49, name: '', price: 0, category: 'bounty', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 50, name: '', price: 0, category: 'bounty', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },

    // ببجي (5 منتجات)
    { id: 51, name: '', price: 0, category: 'pubg', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 52, name: '', price: 0, category: 'pubg', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 53, name: '', price: 0, category: 'pubg', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 54, name: '', price: 0, category: 'pubg', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] },
    { id: 55, name: '', price: 0, category: 'pubg', image: '', description: '', rating: 5, reviews: 0, productRatings: [], features: [] }
];

// ==================== Subcategories Data ====================
const subcategories = {
    'farm': [
        { value: 'rare-animals', label: 'حيوانات نادرة' },
        { value: 'age-animals', label: 'حيوانات عمر' },
        { value: 'rare-plants', label: 'نباتات نادرة' }
    ],
    'theft': [
        { value: 'scripts', label: 'سكريبتات' }
    ],
    'bloxfruits': [
        { value: 'account-setup', label: 'تضبيط حسابات حسب الطلب' },
        { value: 'perms', label: 'فواكه بيرم' },
        { value: 'fruits', label: 'فواكه' },
        { value: 'ready-accounts', label: 'حسابات بلوكس جاهزة' }
    ]
};

// ==================== Global Variables ====================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let productRatingsData = JSON.parse(localStorage.getItem('productRatings')) || {};
let purchasedProducts = JSON.parse(localStorage.getItem('purchasedProducts')) || [];
let currentUserId = localStorage.getItem('currentUserId') || null;
let isAdmin = localStorage.getItem('isAdmin') === 'true';
let currentFilter = 'all';
let currentSubcategory = 'all';
let currentSort = 'default';
let currentBannerIndex = 0;
let lastScrollY = window.scrollY;
let selectedPaymentMethod = '';

// ==================== Banner Data ====================
const banners = [
   { title: 'شو اكتب', subtitle: 'شو اكتب شو احط صوره', bg: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=1200' },
   { title: 'بلاك ستور يقدم سحب قوي في ديسكورد لحق او ما تلحق⏳', subtitle: 'شو اكتب', bg: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=1200' },
   { title: 'شو اكتب', subtitle: 'شوو احط صوره', bg: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200' }

];

// ==================== Initialization ====================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('pageLoader').classList.add('hidden');
    }, 1000);

    loadProducts();
    initBannerDots();
    setInterval(() => changeBanner(1), 5000);
    window.addEventListener('scroll', handleScroll);
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    observeElements();
    updateCartCount();
    updateFavoritesCount();

    // Hide Discord button initially (first banner)
    const discordBtn = document.querySelector('.discord-btn');
    if (discordBtn) {
        discordBtn.style.display = 'none';
    }
});

// ==================== Products Functions ====================
function loadProducts() {
    const grid = document.getElementById('productsGrid');
    let displayProducts = [...products];

    if (currentFilter !== 'all') {
        displayProducts = displayProducts.filter(p => p.category === currentFilter);

        if (currentSubcategory !== 'all') {
            displayProducts = displayProducts.filter(p => p.subcategory === currentSubcategory);
        }
    } else {
        // في قسم الكل، عرض أول 20 منتج فقط
        displayProducts = displayProducts.slice(0, 20);
    }
    
    if (currentSort === 'price-low') {
        displayProducts.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-high') {
        displayProducts.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'name') {
        displayProducts.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    } else if (currentSort === 'rating') {
        displayProducts.sort((a, b) => {
            const avgA = getProductAverageRating(a.id);
            const avgB = getProductAverageRating(b.id);
            return avgB - avgA;
        });
    }
    
    grid.innerHTML = displayProducts.map(product => {
        const avgRating = getProductAverageRating(product.id);
        return `
        <div class="product-card" onclick="showProductDetails(${product.id})">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            <button class="favorite-btn ${favorites.includes(product.id) ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavorite(${product.id})">
                <i class="fas fa-heart"></i>
            </button>
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${'⭐'.repeat(Math.round(avgRating))}</span>
                    <span class="rating-count">(${getProductRatingsCount(product.id)})</span>
                </div>
                <div class="product-price">${product.price} ر.س</div>
            </div>
            <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                <i class="fas fa-cart-plus"></i>
                <span>أضف للسلة</span>
            </button>
        </div>
    `}).join('');
    
    observeElements();
}

function filterProducts(category) {
    currentFilter = category;
    currentSubcategory = 'all';

    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.closest('.filter-btn').classList.add('active');

    const subcategorySection = document.getElementById('subcategorySection');
    const subcategorySelect = document.getElementById('subcategorySelect');

    // إخفاء الأقسام الفرعية للكل وماب مزرعة
    if (category === 'all' || category === 'farm') {
        subcategorySection.style.display = 'none';
    } else if (subcategories[category]) {
        subcategorySection.style.display = 'flex';
        subcategorySelect.innerHTML = '<option value="all">الكل</option>' +
            subcategories[category].map(sub =>
                `<option value="${sub.value}">${sub.label}</option>`
            ).join('');
    } else {
        subcategorySection.style.display = 'none';
    }

    loadProducts();
}

function filterSubcategory(subcategory) {
    currentSubcategory = subcategory;
    loadProducts();
}

function sortProducts(sortType) {
    currentSort = sortType;
    loadProducts();
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    const grid = document.getElementById('productsGrid');
    
    if (!searchTerm) {
        loadProducts();
        return;
    }
    
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm)
    );
    
    grid.innerHTML = filtered.map(product => {
        const avgRating = getProductAverageRating(product.id);
        return `
        <div class="product-card" onclick="showProductDetails(${product.id})">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            <button class="favorite-btn ${favorites.includes(product.id) ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavorite(${product.id})">
                <i class="fas fa-heart"></i>
            </button>
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${'⭐'.repeat(Math.round(avgRating))}</span>
                    <span class="rating-count">(${getProductRatingsCount(product.id)})</span>
                </div>
                <div class="product-price">${product.price} ر.س</div>
            </div>
            <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                <i class="fas fa-cart-plus"></i>
                <span>أضف للسلة</span>
            </button>
        </div>
    `}).join('');
}

// ==================== Product Rating Functions ====================
function getProductRatings(productId) {
    return productRatingsData[productId] || [];
}

function getProductAverageRating(productId) {
    const ratings = getProductRatings(productId);
    if (ratings.length === 0) return 5;
    const sum = ratings.reduce((acc, r) => acc + r.rating, 0);
    return sum / ratings.length;
}

function getProductRatingsCount(productId) {
    return getProductRatings(productId).length;
}

function getProductRatingBreakdown(productId) {
    const ratings = getProductRatings(productId);
    const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

    ratings.forEach(r => {
        if (breakdown[r.rating] !== undefined) {
            breakdown[r.rating]++;
        }
    });

    return breakdown;
}

function hasUserRatedProduct(productId, userId) {
    const ratings = getProductRatings(productId);
    return ratings.some(r => r.userId === userId);
}

function openProductRating(productId) {
    const modal = document.getElementById('productRatingModal');
    document.getElementById('productRatingId').value = productId;
    modal.classList.add('active');
}

function openSimpleRating(productId) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
        <div class="modal-content">
            <button class="modal-close" onclick="this.closest('.modal').remove()">
                <i class="fas fa-times"></i>
            </button>
            <h2 class="modal-title"><i class="fas fa-star"></i> تقييم المنتج</h2>
            <p style="text-align: center; margin-bottom: 20px; color: var(--text-secondary);">كم نجمة تعطي لهذا المنتج؟</p>
            <div class="star-rating" style="display: flex; justify-content: center; gap: 10px; margin-bottom: 30px;">
                ${[1,2,3,4,5].map(star => `
                    <button class="star-btn" onclick="selectStarRating(${productId}, ${star})" style="background: none; border: none; font-size: 40px; color: #ddd; cursor: pointer; transition: color 0.3s;">
                        ⭐
                    </button>
                `).join('')}
            </div>
            <div style="text-align: center; color: var(--text-secondary); font-size: 14px;">
                انقر على عدد النجوم التي تريدها
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function selectStarRating(productId, rating) {
    if (!productRatingsData[productId]) {
        productRatingsData[productId] = [];
    }

    productRatingsData[productId].push({
        id: Date.now(),
        rating: rating,
        date: new Date().toLocaleDateString('ar-SA'),
        userId: currentUserId || 'anonymous'
    });

    localStorage.setItem('productRatings', JSON.stringify(productRatingsData));

    document.querySelector('.modal').remove();
    showProductDetails(productId);
    loadProducts();

    if (typeof showNotification === 'function') {
        showNotification(`تم تقييم المنتج بـ ${rating} نجمة! شكراً لك`);
    }
}

function closeProductRating() {
    document.getElementById('productRatingModal').classList.remove('active');
    document.getElementById('productRatingForm').reset();
}

function submitProductRating(e) {
    e.preventDefault();

    const productId = parseInt(document.getElementById('productRatingId').value);
    const name = document.getElementById('productRatingName').value;
    const rating = parseInt(document.getElementById('productRatingStars').value);
    const comment = document.getElementById('productRatingComment').value;

    if (!productRatingsData[productId]) {
        productRatingsData[productId] = [];
    }

    productRatingsData[productId].push({
        id: Date.now(),
        name: name,
        rating: rating,
        comment: comment,
        date: new Date().toLocaleDateString('ar-SA'),
        userId: currentUserId || 'anonymous'
    });

    localStorage.setItem('productRatings', JSON.stringify(productRatingsData));

    closeProductRating();
    showNotification('شكراً لتقييمك! تم إضافته بنجاح');

    if (document.getElementById('productModal').classList.contains('active')) {
        showProductDetails(productId);
    }

    loadProducts();
}

function checkAdminAccess() {
    const password = prompt('أدخل كلمة المرور السرية:');
    if (password === 'black123') {
        isAdmin = true;
        localStorage.setItem('isAdmin', 'true');
        showNotification('تم تفعيل وضع الإدارة! يمكنك الآن حذف التعليقات السيئة');
        // إعادة تحميل الصفحة لإظهار أزرار الحذف
        location.reload();
    } else if (password !== null) {
        showNotification('كلمة مرور خاطئة');
    }
}

function deleteReviewAsAdmin(reviewType, reviewId) {
    if (!isAdmin) return;

    if (confirm('هل تريد حذف هذا التعليق نهائياً؟')) {
        if (reviewType === 'store') {
            userReviews.splice(reviewId, 1);
            localStorage.setItem('userReviews', JSON.stringify(userReviews));
            initReviewsSystem();
        } else if (reviewType === 'product') {
            // For product reviews, we'd need productId and reviewIndex
            // This would be called from product details
        }
        showNotification('تم حذف التعليق');
    }
}

function deleteRatingByStars(productId, stars) {
    if (!isAdmin) return;

    const count = getProductRatingBreakdown(productId)[stars];
    if (confirm(`هل تريد حذف جميع تقييمات ${stars} نجمة (${count} تقييم) لهذا المنتج؟`)) {
        if (productRatingsData[productId]) {
            productRatingsData[productId] = productRatingsData[productId].filter(r => r.rating !== stars);
            localStorage.setItem('productRatings', JSON.stringify(productRatingsData));
            showProductDetails(productId);
            loadProducts();
            showNotification(`تم حذف جميع تقييمات ${stars} نجمة`);
        }
    }
}

// ==================== Favorites Functions ====================
function toggleFavorite(id) {
    const index = favorites.indexOf(id);
    if (index > -1) {
        favorites.splice(index, 1);
        showNotification('تم إزالة المنتج من المفضلة');
    } else {
        favorites.push(id);
        showNotification('تم إضافة المنتج للمفضلة');
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoritesCount();
    loadProducts();
}

function updateFavoritesCount() {
    document.getElementById('favoritesCount').textContent = favorites.length;
}

function openFavorites() {
    const modal = document.getElementById('favoritesModal');
    const itemsContainer = document.getElementById('favoritesItems');
    
    if (favorites.length === 0) {
        itemsContainer.innerHTML = `
            <div style="text-align: center; padding: 50px 20px;">
                <i class="fas fa-heart-broken" style="font-size: 60px; color: rgba(255,255,255,0.2); margin-bottom: 15px;"></i>
                <p style="font-size: 18px; color: rgba(255,255,255,0.6);">لا توجد منتجات في المفضلة</p>
            </div>
        `;
    } else {
        const favoriteProducts = products.filter(p => favorites.includes(p.id));
        itemsContainer.innerHTML = favoriteProducts.map(product => `
            <div class="favorite-item">
                <img src="${product.image}" alt="${product.name}">
                <div class="favorite-item-info">
                    <h4>${product.name}</h4>
                    <div class="favorite-item-price">${product.price} ر.س</div>
                </div>
                <div class="favorite-item-actions">
                    <button class="icon-btn small" onclick="addToCart(${product.id}); event.stopPropagation();">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                    <button class="icon-btn small danger" onclick="toggleFavorite(${product.id}); openFavorites(); event.stopPropagation();">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    modal.classList.add('active');
}

function closeFavorites() {
    document.getElementById('favoritesModal').classList.remove('active');
}

// ==================== Product Details ====================
function showProductDetails(id) {
    const product = products.find(p => p.id === id);
    const modal = document.getElementById('productModal');
    const details = document.getElementById('productDetails');
    const ratings = getProductRatings(id);
    const avgRating = getProductAverageRating(id);
    const ratingBreakdown = getProductRatingBreakdown(id);

    // التحقق من أن المستخدم اشترى هذا المنتج
    const hasPurchased = currentUserId && purchasedProducts[currentUserId] && purchasedProducts[currentUserId].includes(id);
    const hasRated = hasUserRatedProduct(id, currentUserId);

    let ratingBreakdownHtml = '';
    if (ratings.length > 0) {
        ratingBreakdownHtml = `
            <div class="rating-breakdown" style="margin: 15px 0; padding: 15px; background: rgba(255,255,255,0.05); border-radius: 10px;">
                <h4 style="margin-bottom: 10px; color: var(--text-primary);">توزيع التقييمات</h4>
                ${[5,4,3,2,1].map(stars => `
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
                        <span>${stars} ⭐</span>
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <span>${ratingBreakdown[stars]} شخص</span>
                            ${isAdmin && ratingBreakdown[stars] > 0 ? `
                                <button class="admin-delete-rating-btn" onclick="deleteRatingByStars(${id}, ${stars})" title="حذف تقييمات ${stars} نجمة" style="background: rgba(255,0,0,0.2); border: 1px solid rgba(255,0,0,0.3); color: #ff6666; padding: 2px 8px; border-radius: 4px; font-size: 12px; cursor: pointer;">
                                    <i class="fas fa-trash"></i>
                                </button>
                            ` : ''}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    details.innerHTML = `
        <div class="product-details-grid">
            <div>
                <img src="${product.image}" alt="${product.name}" class="product-details-image">
            </div>
            <div class="product-details-info">
                <h2>${product.name}</h2>
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-rating" style="margin: 15px 0;">
                    <span class="stars">${'⭐'.repeat(Math.round(avgRating))}</span>
                    <span>(${getProductRatingsCount(id)} تقييم)</span>
                    ${hasPurchased && !hasRated ? `<button class="submit-btn secondary" style="margin-right: 10px; padding: 5px 15px; font-size: 14px;" onclick="openSimpleRating(${id})">
                        <i class="fas fa-star"></i> تقييم المنتج
                    </button>` : ''}
                </div>
                ${ratingBreakdownHtml}
                <div class="product-details-price">${product.price} ر.س</div>
                <p class="product-details-description">${product.description}</p>
                <ul class="product-features">
                    ${product.features.map(f => `<li><i class="fas fa-check"></i> ${f}</li>`).join('')}
                </ul>
                <button class="submit-btn" onclick="addToCart(${product.id}); closeProductModal();">
                    <i class="fas fa-cart-plus"></i>
                    أضف للسلة
                </button>

            </div>
        </div>
    `;

    modal.classList.add('active');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
}

// ==================== Cart Functions ====================
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    const cartBtn = document.querySelector('.cart-btn');
    cartBtn.classList.add('bounce');
    setTimeout(() => cartBtn.classList.remove('bounce'), 800);

    showNotification('تمت إضافة المنتج للسلة بنجاح');
}

function updateCartCount() {
    document.getElementById('cartCount').textContent = cart.length;
}

function openCart() {
    const modal = document.getElementById('cartModal');
    const itemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        itemsContainer.innerHTML = `
            <div style="text-align: center; padding: 50px 20px;">
                <i class="fas fa-shopping-cart" style="font-size: 60px; color: rgba(255,255,255,0.2); margin-bottom: 15px;"></i>
                <p style="font-size: 18px; color: rgba(255,255,255,0.6);">السلة فارغة! ابدأ بإضافة منتجات</p>
            </div>
        `;
    } else {
        itemsContainer.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">${item.price} ر.س</div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
    
    updateCartTotal();
    modal.classList.add('active');
}

function closeCart() {
    document.getElementById('cartModal').classList.remove('active');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    openCart();
    showNotification('تم حذف المنتج من السلة');
}

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('totalPrice').textContent = `${total} ر.س`;
}

// ==================== Checkout Process ====================
function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('السلة فارغة! أضف منتجات أولاً');
        return;
    }
    closeCart();
    document.getElementById('checkoutModal').classList.add('active');
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('active');
}

function selectPaymentMethod(method) {
    selectedPaymentMethod = method;
    document.getElementById('selectedPaymentMethod').value = method;
    closeCheckout();
    closeBalance();
    document.getElementById('orderFormModal').classList.add('active');
}

function showBalanceOptions() {
    closeCheckout();
    document.getElementById('balanceModal').classList.add('active');
}

function closeBalance() {
    document.getElementById('balanceModal').classList.remove('active');
}

function closeOrderForm() {
    document.getElementById('orderFormModal').classList.remove('active');
}

// ==================== Order Submission ====================
function submitOrder(e) {
    e.preventDefault();

    const customerName = document.getElementById('customerName').value;
    const tiktokUser = document.getElementById('tiktokUser').value;
    const robloxUser = document.getElementById('robloxUser').value;

    // إنشاء معرف مستخدم بسيط
    const userId = btoa(customerName + tiktokUser).substring(0, 10);
    currentUserId = userId;
    localStorage.setItem('currentUserId', userId);

    // إضافة المنتجات المشتراة للمستخدم
    const purchasedProductIds = cart.map(item => item.id);
    if (!purchasedProducts[userId]) {
        purchasedProducts[userId] = [];
    }
    purchasedProducts[userId] = [...new Set([...purchasedProducts[userId], ...purchasedProductIds])];
    localStorage.setItem('purchasedProducts', JSON.stringify(purchasedProducts));

    const orderData = {
        customerName: customerName,
        tiktokUser: tiktokUser,
        robloxUser: robloxUser,
        phone: document.getElementById('phone').value || 'غير محدد',
        notes: document.getElementById('notes').value || 'لا توجد ملاحظات',
        paymentMethod: selectedPaymentMethod,
        items: cart.map(item => `${item.name} (${item.price} ر.س)`).join('\n'),
        total: cart.reduce((sum, item) => sum + item.price, 0)
    };

    const embed = {
        content: "🛒 **طلب جديد من المتجر**\n\n" +
                  `👤 **اسم العميل:** ${orderData.customerName}\n` +
                  `🎵 **TikTok:** ${orderData.tiktokUser}\n` +
                  `🎮 **Roblox:** ${orderData.robloxUser}\n` +
                  `📱 **الهاتف:** ${orderData.phone}\n` +
                  `💳 **طريقة الدفع:** ${orderData.paymentMethod}\n` +
                  `💰 **الإجمالي:** ${orderData.total} ر.س\n\n` +
                  `📦 **المنتجات:**\n${orderData.items}\n\n` +
                  `📝 **ملاحظات:** ${orderData.notes}\n\n` +
                  `📅 **التاريخ:** ${new Date().toLocaleString('ar-SA')}`
    };

    fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(embed)
    }).then(() => {
        closeOrderForm();
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        document.getElementById('orderForm').reset();
        document.getElementById('successModal').classList.add('active');
        // إعادة تحميل المنتجات لإظهار أزرار التقييم
        loadProducts();
    }).catch(err => {
        console.error('Error:', err);
        showNotification('حدث خطأ في إرسال الطلب، حاول مرة أخرى');
    });
}

function closeSuccess() {
    document.getElementById('successModal').classList.remove('active');
}

function showReviewModal() {
    closeSuccess();
    document.getElementById('reviewModal').classList.add('active');
}

function closeReviewModal() {
    document.getElementById('reviewModal').classList.remove('active');
}

// ==================== Support Functions ====================
function showSupport() {
    document.getElementById('supportModal').classList.add('active');
}

function closeSupport() {
    document.getElementById('supportModal').classList.remove('active');
}

function submitSupportTicket(e) {
    e.preventDefault();
    
    const supportData = {
        name: document.getElementById('supportName').value,
        contact: document.getElementById('supportContact').value,
        message: document.getElementById('supportMessage').value
    };
    
    const embed = {
        content: "🎧 **تذكرة دعم فني جديدة**\n\n" +
                  `👤 **الاسم:** ${supportData.name}\n` +
                  `📧 **التواصل:** ${supportData.contact}\n` +
                  `💬 **الرسالة:**\n${supportData.message}\n\n` +
                  `📅 **التاريخ:** ${new Date().toLocaleString('ar-SA')}`
    };
    
    fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(embed)
    }).then(() => {
        closeSupport();
        document.getElementById('supportForm').reset();
        showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً');
    }).catch(err => {
        console.error('Error:', err);
        showNotification('حدث خطأ، حاول مرة أخرى');
    });
}

// ==================== Banner Functions ====================
function initBannerDots() {
    const dotsContainer = document.getElementById('bannerDots');
    dotsContainer.innerHTML = banners.map((_, index) => 
        `<div class="banner-dot ${index === 0 ? 'active' : ''}" onclick="goToBanner(${index})"></div>`
    ).join('');
}

function changeBanner(direction) {
    currentBannerIndex = (currentBannerIndex + direction + banners.length) % banners.length;
    updateBanner();
}

function goToBanner(index) {
    currentBannerIndex = index;
    updateBanner();
}

function updateBanner() {
    const banner = document.getElementById('mainBanner');
    const currentBanner = banners[currentBannerIndex];

    banner.classList.add('banner-fade-out');

    setTimeout(() => {
        banner.style.backgroundImage = `linear-gradient(135deg, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5)), url('${currentBanner.bg}')`;
        banner.querySelector('.banner-title').textContent = currentBanner.title;
        banner.querySelector('.banner-subtitle').textContent = currentBanner.subtitle;

        // Show Discord button only in second banner (index 1)
        const discordBtn = banner.querySelector('.discord-btn');
        if (discordBtn) {
            discordBtn.style.display = currentBannerIndex === 1 ? 'inline-flex' : 'none';
        }

        document.querySelectorAll('.banner-dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentBannerIndex);
        });

        banner.classList.remove('banner-fade-out');
        banner.classList.add('banner-fade-in');

        setTimeout(() => {
            banner.classList.remove('banner-fade-in');
        }, 500);
    }, 300);
}

// ==================== Scroll Functions ====================
function handleScroll() {
    const header = document.getElementById('header');
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY && currentScrollY > 100) {
        header.classList.add('hidden');
        header.classList.remove('show');
    } else if (currentScrollY < lastScrollY) {
        header.classList.remove('hidden');
        header.classList.add('show');
    }

    if (currentScrollY <= 50) {
        header.classList.remove('hidden');
        header.classList.add('show');
    }

    lastScrollY = currentScrollY;
}

function scrollToProducts() {
    document.getElementById('productsSection').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
    });
}

// ==================== Animation Observer ====================
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.product-card, .review-card, .feature-card').forEach(el => {
        observer.observe(el);
    });
}

// ==================== Notification ====================
function showNotification(message) {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');
    
    notificationText.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// ==================== Keyboard Shortcuts ====================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            modal.classList.remove('active');
        });
    }
    
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchInput').focus();
    }
});

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.parentElement.classList.remove('active');
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

console.log('%c🎮 مرحباً بك في بلاك ستور!', 'color: #ff0000; font-size: 20px; font-weight: bold;');
// ==================== نظام التعليقات المتفاعل المحسّن ====================
const initialReviews = [
    { id: 1, name: 'أحمد المالكي', rating: 5, message: 'خدمة ممتازة وسريعة! المنتجات وصلت بسرعة والجودة عالية جداً', avatar: 'أ' },
    { id: 2, name: 'فاطمة السعيد', rating: 5, message: 'تعامل راقي ومحترف. أنصح الجميع بالتعامل معهم', avatar: 'ف' },
];

// استخدام localStorage لحفظ التعليقات
let userReviews = JSON.parse(localStorage.getItem('userReviews')) || [];
let currentReviewIndex = 0;
let reviewsPerView = window.innerWidth <= 768 ? 1 : 3;
let touchStartX = 0;
let touchEndX = 0;
let isDragging = false;

function initReviewsSystem() {
    const allReviews = [...userReviews, ...initialReviews];
    const grid = document.getElementById('reviewsGrid');
    const counter = document.getElementById('reviewsCounter');
    
    if (!grid) return;
    
    if (counter) {
        if (window.innerWidth <= 768) {
            counter.textContent = `${allReviews.length} / ${currentReviewIndex + 1}`;
        } else {
            const totalPages = Math.ceil(allReviews.length / 3);
            const currentPage = Math.floor(currentReviewIndex / 3) + 1;
            counter.textContent = `${totalPages} / ${currentPage}`;
        }
    }
    
    grid.innerHTML = allReviews.map((review, index) => `
        <div class="review-card ${index === currentReviewIndex && window.innerWidth <= 768 ? 'active' : ''}" data-index="${index}">
            ${review.isUser ? `
                <div class="review-actions">
                    <button class="review-action-btn edit-btn" onclick="editUserReview(${index})" title="تعديل">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="review-action-btn delete-btn" onclick="deleteUserReview(${index})" title="حذف">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            ` : isAdmin ? `
                <div class="review-actions">
                    <button class="review-action-btn delete-btn admin-delete" onclick="deleteReviewAsAdmin('store', ${index})" title="حذف كأدمن">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            ` : ''}
            <div class="review-stars">${'⭐'.repeat(review.rating)}</div>
            <p class="review-text">${review.message}</p>
            <div class="review-author">
                <div class="author-avatar">${review.avatar || review.name[0]}</div>
                <span>${review.isUser ? '<span class="user-badge">أنت</span>' : ''}${review.name}</span>
            </div>
        </div>
    `).join('');
    
    updateReviewsPosition();
    updateNavigationButtons();
    
    if (window.innerWidth <= 768) {
        grid.removeEventListener('touchstart', handleTouchStart);
        grid.removeEventListener('touchmove', handleTouchMove);
        grid.removeEventListener('touchend', handleTouchEnd);
        
        grid.addEventListener('touchstart', handleTouchStart, { passive: true });
        grid.addEventListener('touchmove', handleTouchMove, { passive: false });
        grid.addEventListener('touchend', handleTouchEnd, { passive: true });
    }
}

function updateReviewsPosition() {
    const grid = document.getElementById('reviewsGrid');
    if (!grid) return;
    
    const allReviews = [...userReviews, ...initialReviews];
    
    if (window.innerWidth <= 768) {
        // في الهاتف: الحركة من اليمين لليسار (RTL)
        const cardWidth = grid.clientWidth;
        const offset = currentReviewIndex * cardWidth;
        grid.style.transform = `translateX(${offset}px)`;
        
        document.querySelectorAll('.review-card').forEach((card, index) => {
            card.classList.toggle('active', index === currentReviewIndex);
        });
    } else {
        // في الشاشات الكبيرة: الحركة من اليمين لليسار (RTL)
        const offset = currentReviewIndex * 33.333;
        grid.style.transform = `translateX(${offset}%)`;
    }
}

function navigateReviews(direction) {
    const allReviews = [...userReviews, ...initialReviews];
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        // السهم الأيمن ← يذهب للتعليق التالي (الأيسر)
        // السهم الأيسر → يذهب للتعليق السابق (الأيمن)
        currentReviewIndex = Math.max(0, Math.min(currentReviewIndex + direction, allReviews.length - 1));
    } else {
        const maxIndex = Math.max(0, allReviews.length - 3);
        currentReviewIndex = Math.max(0, Math.min(currentReviewIndex + (direction * 3), maxIndex));
    }
    
    updateReviewsPosition();
    updateNavigationButtons();
    
    const counter = document.getElementById('reviewsCounter');
    if (counter) {
        if (isMobile) {
            counter.textContent = `${allReviews.length} / ${currentReviewIndex + 1}`;
        } else {
            const totalPages = Math.ceil(allReviews.length / 3);
            const currentPage = Math.floor(currentReviewIndex / 3) + 1;
            counter.textContent = `${totalPages} / ${currentPage}`;
        }
    }
}

function updateNavigationButtons() {
    const allReviews = [...userReviews, ...initialReviews];
    const prevBtn = document.querySelector('.reviews-nav.prev');
    const nextBtn = document.querySelector('.reviews-nav.next');
    
    if (!prevBtn || !nextBtn) return;
    
    if (window.innerWidth <= 768) {
        // في RTL: prev هو السهم الأيسر (→) ويذهب للسابق
        // next هو السهم الأيمن (←) ويذهب للتالي
        prevBtn.disabled = currentReviewIndex === 0;
        nextBtn.disabled = currentReviewIndex >= allReviews.length - 1;
    } else {
        prevBtn.disabled = currentReviewIndex === 0;
        nextBtn.disabled = currentReviewIndex >= allReviews.length - 3;
    }
    
    prevBtn.style.opacity = prevBtn.disabled ? '0.3' : '1';
    nextBtn.style.opacity = nextBtn.disabled ? '0.3' : '1';
    prevBtn.style.cursor = prevBtn.disabled ? 'not-allowed' : 'pointer';
    nextBtn.style.cursor = nextBtn.disabled ? 'not-allowed' : 'pointer';
}

function handleTouchStart(e) {
    touchStartX = e.changedTouches[0].screenX;
    isDragging = true;
}

function handleTouchMove(e) {
    if (!isDragging) return;
    
    const touchCurrentX = e.changedTouches[0].screenX;
    // في RTL: السحب لليمين يعني العودة للخلف، السحب لليسار يعني التقدم
    const diff = touchCurrentX - touchStartX;
    const grid = document.getElementById('reviewsGrid');
    if (!grid) return;
    
    const cardWidth = grid.clientWidth;
    const baseOffset = currentReviewIndex * cardWidth;
    
    grid.style.transition = 'none';
    grid.style.transform = `translateX(${baseOffset + diff}px)`;
    
    const dragProgress = Math.abs(diff) / cardWidth;
    document.querySelectorAll('.review-card').forEach((card, index) => {
        if (index === currentReviewIndex) {
            const opacity = 1 - (dragProgress * 0.5);
            const scale = 1 - (dragProgress * 0.1);
            const blur = dragProgress * 1.5;
            card.style.opacity = Math.max(0.4, opacity);
            card.style.transform = `scale(${Math.max(0.9, scale)})`;
            card.style.filter = `blur(${blur}px)`;
        }
    });
    
    e.preventDefault();
}

function handleTouchEnd(e) {
    if (!isDragging) return;
    
    touchEndX = e.changedTouches[0].screenX;
    isDragging = false;
    
    const grid = document.getElementById('reviewsGrid');
    if (!grid) return;
    
    grid.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    
    document.querySelectorAll('.review-card').forEach(card => {
        card.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        card.style.opacity = '';
        card.style.transform = '';
        card.style.filter = '';
    });
    
    handleSwipe();
}

function handleSwipe() {
    const swipeThreshold = 50;
    // عكس الاتجاه: السحب لليمين = تقدم، السحب لليسار = رجوع
    const diff = touchEndX - touchStartX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // سحب لليمين = تقدم للأمام
            navigateReviews(1);
        } else {
            // سحب لليسار = رجوع للخلف
            navigateReviews(-1);
        }
    } else {
        updateReviewsPosition();
    }
}

function submitReview(e) {
    e.preventDefault();
    const name = document.getElementById('reviewName').value;
    const rating = parseInt(document.getElementById('reviewRating').value);
    const message = document.getElementById('reviewMessage').value;

    userReviews.unshift({
        id: Date.now(),
        name: name,
        rating: rating,
        message: message,
        avatar: name[0],
        isUser: true
    });

    // حفظ التعليقات في localStorage
    localStorage.setItem('userReviews', JSON.stringify(userReviews));

    currentReviewIndex = 0;
    initReviewsSystem();
    closeReviewModal();

    if (typeof showNotification === 'function') {
        showNotification('شكراً لتقييمك! تم إضافته بنجاح');
    }
}

function editUserReview(index) {
    const review = userReviews[index];
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
        <div class="modal-content">
            <button class="modal-close" onclick="this.closest('.modal').remove()">
                <i class="fas fa-times"></i>
            </button>
            <h2 class="modal-title"><i class="fas fa-edit"></i> تعديل التقييم</h2>
            <form onsubmit="saveEditReview(event, ${index})">
                <div class="form-group">
                    <label>التقييم</label>
                    <select id="editRating" required>
                        ${[5,4,3,2,1].map(r => `<option value="${r}" ${review.rating === r ? 'selected' : ''}>${'⭐'.repeat(r)}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>رأيك</label>
                    <textarea id="editMessage" rows="4" required>${review.message}</textarea>
                </div>
                <button type="submit" class="submit-btn">
                    <i class="fas fa-save"></i>
                    حفظ التعديل
                </button>
            </form>
        </div>
    `;
    document.body.appendChild(modal);
}

function saveEditReview(e, index) {
    e.preventDefault();
    userReviews[index].rating = parseInt(document.getElementById('editRating').value);
    userReviews[index].message = document.getElementById('editMessage').value;

    // حفظ التعليقات في localStorage
    localStorage.setItem('userReviews', JSON.stringify(userReviews));

    initReviewsSystem();
    document.querySelector('.modal').remove();

    if (typeof showNotification === 'function') {
        showNotification('تم تحديث تقييمك');
    }
}

function deleteUserReview(index) {
    if (confirm('هل تريد حذف هذا التقييم؟')) {
        userReviews.splice(index, 1);
        currentReviewIndex = Math.max(0, currentReviewIndex - 1);

        // حفظ التعليقات في localStorage
        localStorage.setItem('userReviews', JSON.stringify(userReviews));

        initReviewsSystem();

        if (typeof showNotification === 'function') {
            showNotification('تم حذف التقييم');
        }
    }
}

let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        const newReviewsPerView = window.innerWidth <= 768 ? 1 : 3;
        if (newReviewsPerView !== reviewsPerView) {
            reviewsPerView = newReviewsPerView;
            currentReviewIndex = 0;
            initReviewsSystem();
        }
    }, 250);
});

// استدعاء النظام
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => initReviewsSystem(), 100);
    });
} else {
    setTimeout(() => initReviewsSystem(), 100);
}

// ==================== Anti-DevTools Measures ====================
// Disable common DevTools shortcuts
document.addEventListener('keydown', (e) => {
    // Disable F12, Ctrl+Shift+I/J/C, Ctrl+U
    if (e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
        (e.ctrlKey && e.key === 'U')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
    }
});

// Disable right-click context menu
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    return false;
});

// Detect DevTools and hide sensitive elements
let devtoolsOpen = false;
const checkDevTools = () => {
    const threshold = 160;
    const isOpen = (window.outerHeight - window.innerHeight > threshold) ||
                   (window.outerWidth - window.innerWidth > threshold);

    if (isOpen && !devtoolsOpen) {
        devtoolsOpen = true;
        // Hide sensitive elements
        const sensitiveElements = document.querySelectorAll('.management-section, .features-section');
        sensitiveElements.forEach(el => el.style.display = 'none');
    } else if (!isOpen && devtoolsOpen) {
        devtoolsOpen = false;
        // Show sensitive elements
        const sensitiveElements = document.querySelectorAll('.management-section, .features-section');
        sensitiveElements.forEach(el => el.style.display = '');
    }
};

setInterval(checkDevTools, 500);
