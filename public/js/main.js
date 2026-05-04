const PRODUCTS_STORAGE_KEY = 'gwselectronics_products';
let products = [];
let currentFilter = 'all';

function loadProducts() {
    try {
        const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        console.error('Failed to load saved products:', error);
        return [];
    }
}

function saveProducts() {
    try {
        localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch (error) {
        console.error('Failed to save products:', error);
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    products = loadProducts();
    displayProducts(products);
    setupMobileMenu();
    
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
    
    // Filter and display products
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(product => product.category === category);
        displayProducts(filtered);
    }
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
    grid.innerHTML = productsToDisplay.map(product => `
        <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer" onclick="openModal(${product.id})">
            <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
            <div class="p-4">
                <h4 class="font-semibold text-gray-800 mb-2 line-clamp-2">${product.name}</h4>
                <p class="text-gray-600 text-sm mb-3 line-clamp-2">${product.description}</p>
                <p class="text-lg font-bold text-primary">${product.price.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</p>
            </div>
        </div>
    `).join('');
}

// Open product modal
function openModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    document.getElementById('modal-title').textContent = product.name;
    document.getElementById('modal-image').src = product.image;
    document.getElementById('modal-image').alt = product.name;
    document.getElementById('modal-description').textContent = product.description;
    document.getElementById('modal-price').textContent = product.price.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    
    // Store product ID for order buttons
    document.getElementById('ebay-order-btn').dataset.productId = productId;
    
    document.getElementById('product-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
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
        document.getElementById('product-name').value = product.name;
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
