// Sample product data - can be replaced with API call
const products = [
    // PC Parts
    { id: 1, name: 'AMD Ryzen 7 5700X', category: 'pc-parts', price: 299.99, image: 'https://picsum.photos/300/300?random=1', description: 'High-performance processor for gaming and productivity' },
    { id: 2, name: 'NVIDIA RTX 4070', category: 'pc-parts', price: 599.99, image: 'https://picsum.photos/300/300?random=2', description: 'Advanced graphics card for gaming and creation' },
    { id: 3, name: '32GB DDR5 RAM Kit', category: 'pc-parts', price: 199.99, image: 'https://picsum.photos/300/300?random=3', description: 'Fast memory for multitasking and gaming' },
    
    // Laptops
    { id: 4, name: 'Dell XPS 13', category: 'laptops', price: 1299.99, image: 'https://picsum.photos/300/300?random=4', description: 'Ultraportable laptop with stunning display' },
    { id: 5, name: 'MacBook Pro M3', category: 'laptops', price: 1999.99, image: 'https://picsum.photos/300/300?random=5', description: 'Powerful laptop for creative professionals' },
    
    // Phones
    { id: 6, name: 'iPhone 15 Pro', category: 'phones', price: 999.99, image: 'https://picsum.photos/300/300?random=6', description: 'Latest flagship smartphone from Apple' },
    { id: 7, name: 'Samsung Galaxy S24', category: 'phones', price: 899.99, image: 'https://picsum.photos/300/300?random=7', description: 'Advanced Android smartphone with great camera' },
    
    // Tablets
    { id: 8, name: 'iPad Pro 12.9', category: 'tablets', price: 1199.99, image: 'https://picsum.photos/300/300?random=8', description: 'Professional tablet with M2 chip' },
    
    // Desktops
    { id: 9, name: 'Pre-built Gaming PC', category: 'desktops', price: 1699.99, image: 'https://picsum.photos/300/300?random=9', description: 'Ready-to-game desktop with RTX 4080' },
    
    // Consoles
    { id: 10, name: 'PlayStation 5', category: 'consoles', price: 499.99, image: 'https://picsum.photos/300/300?random=10', description: 'Latest gaming console from Sony' },
    { id: 11, name: 'Xbox Series X', category: 'consoles', price: 499.99, image: 'https://picsum.photos/300/300?random=11', description: 'Most powerful gaming console' },
    
    // Power Supplies
    { id: 12, name: '1000W Modular PSU', category: 'power-supplies', price: 149.99, image: 'https://picsum.photos/300/300?random=12', description: 'Reliable power supply for high-end builds' },
    
    // Camera
    { id: 13, name: 'Canon EOS R5', category: 'camera', price: 3899.99, image: 'https://picsum.photos/300/300?random=13', description: 'Professional mirrorless camera' },
    
    // Servers
    { id: 14, name: 'Dell PowerEdge R750', category: 'servers', price: 4999.99, image: 'https://picsum.photos/300/300?random=14', description: 'Enterprise-grade server' },
    
    // School Supplies
    { id: 15, name: 'iPad for Education', category: 'school-supplies', price: 329.99, image: 'https://picsum.photos/300/300?random=15', description: 'Educational tablet for students' },
    
    // Video Games
    { id: 16, name: 'Elden Ring', category: 'video-games', price: 59.99, image: 'https://picsum.photos/300/300?random=16', description: 'Award-winning action RPG' },
    
    // Collectibles
    { id: 17, name: 'Limited Edition Gaming Headset', category: 'collectibles', price: 199.99, image: 'https://picsum.photos/300/300?random=17', description: 'Rare collectible gaming headset' },
    
    // Extra
    { id: 18, name: 'USB-C Hub', category: 'extra', price: 49.99, image: 'https://picsum.photos/300/300?random=18', description: 'Multi-port connectivity hub' },
];

let currentFilter = 'all';

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(products);
    setupMobileMenu();
    
    // Add click outside modal to close
    document.getElementById('product-modal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('product-modal')) {
            closeModal();
        }
    });
});

// Filter products
function filterProducts(category) {
    currentFilter = category;
    
    // Update button styles
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active', 'bg-primary', 'text-white');
        btn.classList.add('bg-gray-200', 'text-gray-700');
    });
    
    event.target.classList.add('active', 'bg-primary', 'text-white');
    event.target.classList.remove('bg-gray-200', 'text-gray-700');
    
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
