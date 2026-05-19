const PRODUCTS_STORAGE_KEY = 'gwselectronics_products';
let products = [];
let currentFilter = 'all';
let searchTerm = '';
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

function setStorageProducts(items) {
    try {
        localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
        console.error('Failed to save local products:', error);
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

function saveProducts() {
    try {
        setStorageProducts(products);
    } catch (error) {
        console.error('Failed to save products:', error);
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', async () => {
    useApi = await detectApi();
    products = await loadProducts();
    updateDisplay();
    setupMobileMenu();
    updateHearts();
    
    // Search input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchTerm = e.target.value.toLowerCase();
            updateDisplay();
        });
    }
    
    // Add click outside modal to close
    const modal = document.getElementById('product-modal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
});

// Update display based on filters and search
function updateDisplay() {
    let filtered = products;
    if (currentFilter === 'favorites') {
        const favorites = JSON.parse(localStorage.getItem('gwselectronics_favorites') || '[]');
        filtered = filtered.filter(p => favorites.includes(p.id));
    } else if (currentFilter !== 'all') {
        filtered = filtered.filter(p => p.category === currentFilter);
    }
    if (searchTerm) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchTerm) || 
            p.description.toLowerCase().includes(searchTerm)
        );
    }
    displayProducts(filtered);
}

// Filter products
function filterProducts(event, category) {
    currentFilter = category;
    
    // Update button styles
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active', 'bg-primary', 'text-white');
        btn.classList.add('bg-gray-200', 'text-gray-700');
    });
    
    const clickedBtn = event.currentTarget || event.target;
    if (clickedBtn) {
        clickedBtn.classList.add('active', 'bg-primary', 'text-white');
        clickedBtn.classList.remove('bg-gray-200', 'text-gray-700');
    }
    
    updateDisplay();
}

// Display products in grid
function displayProducts(productsToDisplay) {
    const grid = document.getElementById('products-grid');
    const noProducts = document.getElementById('no-products');
    
    if (productsToDisplay.length === 0) {
        grid.innerHTML = '';
        noProducts.classList.remove('hidden');
        return;
    }
    
    noProducts.classList.add('hidden');
    grid.innerHTML = productsToDisplay.map(product => {
        const imageSrc = product.imageBase64 || product.image || 'https://via.placeholder.com/400x300?text=No+Image';
        const title = product.name || product.title || 'Untitled Product';
        const conditionClass = product.condition === 'used' ? 'bg-yellow-100 text-yellow-800' : product.condition === 'like-new' ? 'bg-blue-100 text-blue-800' : product.condition === 'not-working' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800';
        const conditionLabel = product.condition ? product.condition.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'Unknown';
        const isFavorite = JSON.parse(localStorage.getItem('gwselectronics_favorites') || '[]').includes(product.id);

        return `
        <div class="product-card bg-white rounded-3xl shadow-md overflow-hidden cursor-pointer" onclick="goToProductPage(${product.id})">
            <div class="relative overflow-hidden h-60">
                <img src="${imageSrc}" alt="${title}" class="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                <div class="absolute left-4 top-4 rounded-full bg-slate-900/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    ${product.category ? product.category.replace('-', ' ').toUpperCase() : 'GENERAL'}
                </div>
                <div class="absolute right-4 top-4">
                    <i class="fa-heart heart-icon ${isFavorite ? 'fas text-red-500' : 'far text-white'} text-xl cursor-pointer" onclick="toggleFavorite(event, ${product.id})"></i>
                </div>
            </div>
            <div class="p-5 card-content">
                <div class="flex items-center justify-between gap-3 mb-3">
                    <h4 class="font-semibold text-gray-900 text-lg line-clamp-2">${title}</h4>
                    <span class="product-condition ${product.condition || 'new'}">${conditionLabel}</span>
                </div>
                <p class="text-sm text-gray-600 line-clamp-3 mb-4">${product.description || 'No description available.'}</p>
                <div class="flex items-center justify-between gap-3">
                    <span class="text-xl font-bold text-primary">${Number(product.price).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</span>
                    <button onclick="event.stopPropagation(); openModal(${product.id})" class="rounded-full bg-slate-900 text-white px-4 py-2 text-sm font-semibold hover:bg-slate-800 transition">
                        Quick View
                    </button>
                </div>
            </div>
        </div>
    `;
    }).join('');
}

function toggleFavorite(event, id) {
    event.stopPropagation();
    let favorites = JSON.parse(localStorage.getItem('gwselectronics_favorites') || '[]');
    if (favorites.includes(id)) {
        favorites = favorites.filter(f => f !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem('gwselectronics_favorites', JSON.stringify(favorites));
    updateHearts();
}

function updateHearts() {
    const favorites = JSON.parse(localStorage.getItem('gwselectronics_favorites') || '[]');
    document.querySelectorAll('.heart-icon').forEach(icon => {
        const card = icon.closest('.product-card');
        const onclickStr = card.getAttribute('onclick');
        const id = parseInt(onclickStr.match(/\d+/)[0]);
        if (favorites.includes(id)) {
            icon.classList.add('fas', 'text-red-500');
            icon.classList.remove('far', 'text-white');
        } else {
            icon.classList.add('far', 'text-white');
            icon.classList.remove('fas', 'text-red-500');
        }
    });
}

function goToProductPage(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// Open product modal
function openModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const imageSrc = product.imageBase64 || product.image || 'https://via.placeholder.com/600x400?text=No+Image';
    const nameText = product.name || product.title || 'Product';

    document.getElementById('modal-title').textContent = nameText;
    document.getElementById('modal-image').src = imageSrc;
    document.getElementById('modal-image').alt = nameText;
    document.getElementById('modal-description').textContent = product.description;
    document.getElementById('modal-price').textContent = Number(product.price).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    
    // Store product ID for order buttons
    document.getElementById('ebay-order-btn').dataset.productId = productId;
    const stripeBtn = document.getElementById('stripe-buy-btn');
    if (stripeBtn) {
        stripeBtn.dataset.productId = productId;
    }
    
    document.getElementById('product-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function stripeCheckout(productId) {
    const id = productId || document.getElementById('stripe-buy-btn')?.dataset.productId;
    const product = products.find(p => p.id === Number(id));
    if (!product) {
        alert('Unable to load the Stripe purchase flow. Please try again.');
        return;
    }
    // Replace with your actual Stripe checkout URL
    const stripeUrl = 'https://buy.stripe.com/test_4gw8z6eT8gQ6fS0289';
    window.open(stripeUrl, '_blank');
}

// Close product modal
function closeModal() {
    document.getElementById('product-modal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Order via eBay (would redirect to eBay listing in real implementation)
function orderViaEbay() {
    const productId = document.getElementById('ebay-order-btn').dataset.productId;
    const product = products.find(p => p.id === productId);
    
    // In a real implementation, this would redirect to an eBay listing
    alert(`Redirecting to eBay for: ${product.name}`);
    // window.open(`https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(product.name)}`);
}

// Show contact form for in-person orders
function showContactForm() {
    const productId = document.getElementById('ebay-order-btn').dataset.productId;
    const product = products.find(p => p.id === parseInt(productId));
    closeModal();
    
    // Auto-fill form fields
    if (product) {
        const categoryMap = {
            'pc-parts': 'PC Parts',
            'laptops': 'Laptops',
            'phones': 'Phones',
            'tablets': 'Tablets',
            'desktops': 'Desktops',
            'consoles': 'Consoles',
            'power-supplies': 'Power Supplies',
            'camera': 'Camera',
            'servers': 'Servers',
            'school-supplies': 'School Supplies',
            'video-games': 'Video Games',
            'collectibles': 'Collectibles',
            'extra': 'Extra'
        };
        
        document.getElementById('product-category').value = categoryMap[product.category] || '';
        document.getElementById('product-name').value = product.name || product.title || '';
    }
    
    openOrderModal(product);
}

// Mobile menu toggle
function setupMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Close menu when a link is clicked
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }
}
