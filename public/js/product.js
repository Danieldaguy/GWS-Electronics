const PRODUCTS_STORAGE_KEY = 'gwselectronics_products';
const REVIEWS_STORAGE_KEY = 'gwselectronics_reviews';
let useApi = true;

function getStorageProducts() {
    try {
        const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        console.error('Failed to parse local products:', error);
        return [];
    }
}

async function detectApi() {
    try {
        const response = await fetch('/api/products');
        return response.ok;
    } catch (error) {
        return false;
    }
}

async function loadProducts() {
    if (!useApi) {
        return getStorageProducts();
    }
    try {
        const response = await fetch('/api/products');
        if (!response.ok) throw new Error('Failed to load products');
        return await response.json();
    } catch (error) {
        console.error('Error loading products:', error);
        useApi = false;
        return getStorageProducts();
    }
}

function loadReviews() {
    try {
        const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
        return saved ? JSON.parse(saved) : {};
    } catch (error) {
        console.error('Failed to load reviews:', error);
        return {};
    }
}

function saveReviews(reviews) {
    try {
        localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch (error) {
        console.error('Failed to save reviews:', error);
    }
}

function getProductIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

function formatCondition(condition) {
    if (!condition) return 'Unknown';
    return condition.replace('-', ' ').replace(/\b\w/g, (l) => l.toUpperCase());
}

function renderSpecItem(label, value) {
    if (!value) return '';
    return `<div class="product-key-value"><p class="text-sm text-slate-500">${label}</p><p class="mt-2 font-semibold text-slate-900">${value}</p></div>`;
}

function renderProductDetail(product) {
    const imageSrc = product.imageBase64 || product.image || 'https://via.placeholder.com/1200x800?text=No+Image';
    document.getElementById('detail-image').src = imageSrc;
    document.getElementById('detail-image').alt = product.name || product.title || 'Product image';
    document.getElementById('detail-title').textContent = product.name || product.title || 'Product details';
    document.getElementById('detail-price').textContent = Number(product.price).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    document.getElementById('detail-description').textContent = product.description || 'Detailed product information is unavailable.';
    document.getElementById('detail-category').textContent = (product.category || 'Extra').replace('-', ' ').toUpperCase();
    document.getElementById('detail-condition').textContent = formatCondition(product.condition);
    document.getElementById('detail-specs').innerHTML = Object.entries(product.specs || {}).map(([key, value]) => renderSpecItem(key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()), value)).join('');

    const stripeBtn = document.getElementById('stripe-buy-btn');
    if (stripeBtn) stripeBtn.dataset.productId = product.id;
    const ebayBtn = document.getElementById('detail-ebay-btn');
    if (ebayBtn) ebayBtn.dataset.productId = product.id;
    document.getElementById('product-details').classList.remove('hidden');
}

function renderSimilarProducts(product, products) {
    const grid = document.getElementById('similar-products-grid');
    const similar = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);
    if (similar.length === 0) {
        grid.innerHTML = '<p class="text-slate-500">No similar items available yet.</p>';
        return;
    }

    grid.innerHTML = similar.map((item) => {
        const imageSrc = item.imageBase64 || item.image || 'https://via.placeholder.com/640x480?text=No+Image';
        const title = item.name || item.title || 'Untitled';
        return `
            <div class="similar-card">
                <img src="${imageSrc}" alt="${title}" />
                <div class="space-y-3">
                    <h3 class="text-lg font-semibold text-slate-900">${title}</h3>
                    <p class="text-sm text-slate-600 line-clamp-2">${item.description || 'No extra description available.'}</p>
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="text-sm font-semibold text-primary">${Number(item.price).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</span>
                        <button onclick="goToProductPage(${item.id})" class="ml-auto rounded-full bg-slate-900 text-white px-3 py-2 text-sm hover:bg-slate-800 transition">View</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderReviews(productId) {
    const reviews = loadReviews();
    const productReviews = reviews[productId] || [];
    const list = document.getElementById('reviews-list');
    
    if (productReviews.length === 0) {
        list.innerHTML = '<p class="text-gray-500 text-center">No reviews yet. Be the first to review this product!</p>';
        return;
    }
    
    list.innerHTML = productReviews.map(review => {
        const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
        return `
        <div class="bg-white p-6 rounded-lg shadow-md">
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-2">
                    <span class="font-semibold text-gray-900">${review.name}</span>
                    <span class="text-yellow-400">${stars}</span>
                </div>
                <span class="text-sm text-gray-500">${new Date(review.date).toLocaleDateString()}</span>
            </div>
            <p class="text-gray-700">${review.text}</p>
        </div>
        `;
    }).join('');
}

function goToProductPage(productId) {
    window.location.href = `product.html?id=${productId}`;
}

function stripeCheckout(productId) {
    const id = productId || document.getElementById('stripe-buy-btn')?.dataset.productId;
    const products = loadProducts();
    const product = products.find((item) => String(item.id) === String(id));
    if (!product) {
        alert('Unable to load the Stripe purchase flow.');
        return;
    }

    // Replace with your actual Stripe checkout URL
    const stripeLink = 'https://buy.stripe.com/test_4gw8z6eT8gQ6fS0289';
    window.open(stripeLink, '_blank');
}

function orderViaEbay() {
    const productId = document.getElementById('detail-ebay-btn')?.dataset.productId;
    const products = loadProducts();
    const product = products.find((item) => String(item.id) === String(productId));
    if (!product) return;
    alert(`Redirecting to eBay for: ${product.name || product.title}`);
}

async function initProductPage() {
    const allProducts = await loadProducts();
    const id = getProductIdFromUrl();

    if (!id) {
        document.getElementById('product-not-found').classList.remove('hidden');
        return;
    }

    const product = allProducts.find((item) => String(item.id) === String(id));
    if (!product) {
        document.getElementById('product-not-found').classList.remove('hidden');
        return;
    }

    renderProductDetail(product);
    renderSimilarProducts(product, allProducts);
    renderReviews(product.id);
    const loader = document.getElementById('page-loader');
    if (loader) {
        loader.classList.add('loaded');
        setTimeout(() => loader.remove(), 700);
    }
}

function setupThemeToggle() {
    const savedTheme = localStorage.getItem('theme');
    const toggleButton = document.getElementById('theme-toggle');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        if (toggleButton) toggleButton.querySelector('i').className = 'fa-solid fa-sun';
    }
    if (!toggleButton) return;

    toggleButton.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark');
        toggleButton.querySelector('i').className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}

window.addEventListener('DOMContentLoaded', async () => {
    useApi = await detectApi();
    setupThemeToggle();
    initProductPage();
    
    // Star rating functionality
    const stars = document.querySelectorAll('#review-form label');
    stars.forEach((star, index) => {
        star.addEventListener('click', () => {
            document.querySelectorAll('#review-form input[name="rating"]').forEach((radio, i) => {
                radio.checked = i === (4 - index);
            });
            updateStarDisplay(5 - index);
        });
    });
    
    // Review form submission
    const reviewForm = document.getElementById('review-form');
    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(reviewForm);
            const rating = formData.get('rating');
            const name = formData.get('name');
            const text = formData.get('text');
            
            if (!rating || !name || !text) {
                alert('Please fill in all fields.');
                return;
            }
            
            const id = getProductIdFromUrl();
            const reviews = loadReviews();
            if (!reviews[id]) reviews[id] = [];
            reviews[id].push({
                name,
                rating: parseInt(rating),
                text,
                date: new Date().toISOString()
            });
            saveReviews(reviews);
            renderReviews(id);
            reviewForm.reset();
            updateStarDisplay(0);
            alert('Review submitted successfully!');
        });
    }
});

function updateStarDisplay(rating) {
    const stars = document.querySelectorAll('#review-form label i');
    stars.forEach((star, index) => {
        star.className = index < rating ? 'fas fa-star text-yellow-400' : 'far fa-star text-gray-300';
    });
}