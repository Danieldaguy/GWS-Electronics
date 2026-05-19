const ADMIN_USERNAME_HASH = 'a038affa27f928a8b7debb7d31638a0de8c82c3734594359346cacfe15eb5da6'; // gwselectro
const ADMIN_PASSWORD_HASH = '46dc5a4c9ca39c628727770a5f150c27830dabf9b4e36ec32815a2af36ec5449'; // GWS@dmin2026!
const LISTINGS_STORAGE_KEY = 'gwselectronics_products';

const loginSection = document.getElementById('login-section');
const dashboardSection = document.getElementById('dashboard-section');
const loginForm = document.getElementById('admin-login-form');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('admin-logout-btn');
const listingCategory = document.getElementById('listing-category');
const categorySpecsContainer = document.getElementById('category-specs');
const saveListingBtn = document.getElementById('save-listing-btn');
const clearListingBtn = document.getElementById('clear-listing-btn');
const feedbackMessage = document.getElementById('listing-feedback');
const listingTable = document.getElementById('listing-table');
const emptyListingMessage = document.getElementById('empty-listing-message');
const listingSearch = document.getElementById('listing-search');
const listingFilter = document.getElementById('listing-filter');
const exportListingsBtn = document.getElementById('export-listings-btn');
const clearAllListingsBtn = document.getElementById('clear-all-listings-btn');
const dashboardCards = document.getElementById('dashboard-cards');
const listingCondition = document.getElementById('listing-condition');
const notWorkingReason = document.getElementById('not-working-reason');
const imageDropzone = document.getElementById('listing-image-dropzone');
const imageInput = document.getElementById('listing-image');
const imagePreview = document.getElementById('image-preview');
const previewImg = document.getElementById('preview-img');
const clearImageBtn = document.getElementById('clear-image-btn');

let useApi = true;

function getStorageItems() {
    try {
        const saved = localStorage.getItem(LISTINGS_STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        console.error('Failed to parse local listings:', error);
        return [];
    }
}

function setStorageItems(items) {
    try {
        localStorage.setItem(LISTINGS_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
        console.error('Failed to save local listings:', error);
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
        return getStorageItems();
    }
    try {
        const response = await fetch('/api/products');
        if (!response.ok) throw new Error('Failed to load products');
        return await response.json();
    } catch (error) {
        console.error('Error loading products:', error);
        useApi = false;
        return getStorageItems();
    }
}

async function saveProduct(product) {
    if (!useApi) {
        const items = getStorageItems();
        items.unshift(product);
        setStorageItems(items);
        return { product };
    }
    try {
        const response = await fetch('/api/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product)
        });
        if (!response.ok) throw new Error('Failed to save product');
        return await response.json();
    } catch (error) {
        console.error('Error saving product:', error);
        useApi = false;
        return saveProduct(product);
    }
}

async function updateProduct(id, product) {
    if (!useApi) {
        const items = getStorageItems();
        const index = items.findIndex(p => String(p.id) === String(id));
        if (index !== -1) {
            items[index] = { ...items[index], ...product };
            setStorageItems(items);
        }
        return { product: items[index] };
    }
    try {
        const response = await fetch(`/api/products/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product)
        });
        if (!response.ok) throw new Error('Failed to update product');
        return await response.json();
    } catch (error) {
        console.error('Error updating product:', error);
        useApi = false;
        return updateProduct(id, product);
    }
}

async function deleteProduct(id) {
    if (!useApi) {
        const items = getStorageItems().filter(p => String(p.id) !== String(id));
        setStorageItems(items);
        return { success: true };
    }
    try {
        const response = await fetch(`/api/products/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Failed to delete product');
        return await response.json();
    } catch (error) {
        console.error('Error deleting product:', error);
        useApi = false;
        return deleteProduct(id);
    }
}

const categoryFields = {
    'desktops': [
        { name: 'cpu', label: 'CPU' },
        { name: 'gpu', label: 'GPU' },
        { name: 'ram', label: 'RAM' },
        { name: 'storage', label: 'Storage' },
        { name: 'operatingSystem', label: 'Operating System' }
    ],
    'laptops': [
        { name: 'cpu', label: 'CPU' },
        { name: 'ram', label: 'RAM' },
        { name: 'storage', label: 'Storage' },
        { name: 'screenSize', label: 'Screen Size' },
        { name: 'operatingSystem', label: 'Operating System' }
    ],
    'phones': [
        { name: 'operatingSystem', label: 'Operating System' },
        { name: 'storage', label: 'Storage' },
        { name: 'screenSize', label: 'Screen Size' },
        { name: 'camera', label: 'Camera' }
    ],
    'tablets': [
        { name: 'operatingSystem', label: 'Operating System' },
        { name: 'storage', label: 'Storage' },
        { name: 'screenSize', label: 'Screen Size' }
    ],
    'consoles': [
        { name: 'model', label: 'Console Model' },
        { name: 'storage', label: 'Storage' },
        { name: 'controllerCount', label: 'Controller Count' },
        { name: 'connectivity', label: 'Connectivity' },
        { name: 'generation', label: 'Generation' }
    ],
    'servers': [
        { name: 'cpu', label: 'CPU' },
        { name: 'ram', label: 'RAM' },
        { name: 'storage', label: 'Storage' },
        { name: 'rackUnits', label: 'Rack Units' },
        { name: 'redundancy', label: 'Redundancy' },
        { name: 'networking', label: 'Networking' }
    ],
    'pc-parts': [
        { name: 'partType', label: 'Part Type' },
        { name: 'compatibility', label: 'Compatibility' },
        { name: 'brand', label: 'Brand' }
    ],
    'camera': [
        { name: 'cameraType', label: 'Camera Type' },
        { name: 'megapixels', label: 'Megapixels' },
        { name: 'videoResolution', label: 'Video Resolution' }
    ],
    'power-supplies': [
        { name: 'wattage', label: 'Wattage' },
        { name: 'efficiency', label: 'Efficiency Rating', type: 'select', options: ['80+ Bronze', '80+ Silver', '80+ Gold', '80+ Platinum', '80+ Titanium'] },
        { name: 'modular', label: 'Modular' },
        { name: 'formFactor', label: 'Form Factor' }
    ],
    'video-games': [
        { name: 'platform', label: 'Platform' },
        { name: 'genre', label: 'Genre' },
        { name: 'format', label: 'Format' },
        { name: 'releaseYear', label: 'Release Year' }
    ],
    'collectibles': [
        { name: 'itemType', label: 'Item Type' },
        { name: 'condition', label: 'Condition' },
        { name: 'rarity', label: 'Rarity' },
        { name: 'includedAccessories', label: 'Included Accessories' }
    ],
    'school-supplies': [
        { name: 'type', label: 'Type' },
        { name: 'purpose', label: 'Purpose' },
        { name: 'gradeLevel', label: 'Grade Level' },
        { name: 'quantity', label: 'Quantity' }
    ],
    'extra': [
        { name: 'detailA', label: 'Detail A' },
        { name: 'detailB', label: 'Detail B' }
    ]
};

let listings = [];

async function hashText(text) {
    const encoder = new TextEncoder();
    const buffer = encoder.encode(text);
    const digest = await crypto.subtle.digest('SHA-256', buffer);
    return Array.from(new Uint8Array(digest)).map(byte => byte.toString(16).padStart(2, '0')).join('');
}

async function verifyCredentials(username, password) {
    const usernameHash = await hashText(username);
    const passwordHash = await hashText(password);
    return usernameHash === ADMIN_USERNAME_HASH && passwordHash === ADMIN_PASSWORD_HASH;
}

function isLoggedIn() {
    return sessionStorage.getItem('gwselectronics_admin_logged_in') === 'true';
}

function setLoggedIn() {
    sessionStorage.setItem('gwselectronics_admin_logged_in', 'true');
}

function clearLogin() {
    sessionStorage.removeItem('gwselectronics_admin_logged_in');
}

async function loadListings() {
    return loadProducts();
}

async function saveListings() {
    // Not needed anymore, saving is done per product.
}

function showSection() {
    if (isLoggedIn()) {
        loginSection.classList.add('hidden');
        dashboardSection.classList.remove('hidden');
        updateDashboardCards();
        renderListingTable();
    } else {
        loginSection.classList.remove('hidden');
        dashboardSection.classList.add('hidden');
    }
}

function getFilteredListings() {
    const query = listingSearchQuery.toLowerCase();
    return listings.filter(listing => {
        const matchesSearch = !query || [listing.title, listing.description, listing.category, listing.specs && Object.values(listing.specs).join(' ')].some(value =>
            value && value.toLowerCase().includes(query)
        );
        const matchesCategory = listingCategoryFilter === 'all' || listing.category === listingCategoryFilter;
        return matchesSearch && matchesCategory;
    });
}

function updateDashboardCards() {
    const totalProducts = listings.length;
    const totalValue = listings.reduce((sum, listing) => sum + Number(listing.price || 0), 0);
    const avgPrice = totalProducts > 0 ? totalValue / totalProducts : 0;
    const categoryCount = Array.from(new Set(listings.map(listing => listing.category))).length;

    const conditionCounts = listings.reduce((counts, listing) => {
        const condition = listing.condition || 'unknown';
        counts[condition] = (counts[condition] || 0) + 1;
        return counts;
    }, {});

    dashboardCards.innerHTML = `
        <div class="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <p class="text-sm text-gray-500">Total Listings</p>
            <p class="mt-4 text-3xl font-bold text-gray-900">${totalProducts}</p>
            <p class="mt-2 text-sm text-gray-500">${conditionCounts['new'] || 0} New, ${conditionCounts['like-new'] || 0} Like New</p>
        </div>
        <div class="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <p class="text-sm text-gray-500">Inventory Value</p>
            <p class="mt-4 text-3xl font-bold text-gray-900">$${totalValue.toFixed(2)}</p>
            <p class="mt-2 text-sm text-gray-500">Current stock value in localStorage</p>
        </div>
        <div class="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <p class="text-sm text-gray-500">Average Price</p>
            <p class="mt-4 text-3xl font-bold text-gray-900">$${avgPrice.toFixed(2)}</p>
            <p class="mt-2 text-sm text-gray-500">Calculated across all listings</p>
        </div>
        <div class="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <p class="text-sm text-gray-500">Categories Active</p>
            <p class="mt-4 text-3xl font-bold text-gray-900">${categoryCount}</p>
            <p class="mt-2 text-sm text-gray-500">${Object.entries(conditionCounts).map(([condition, count]) => `${count} ${condition.replace('-', ' ')}`).join(', ')}</p>
        </div>
    `;
}

function setCategoryFields(category) {
    categorySpecsContainer.innerHTML = '';
    const fields = categoryFields[category] || [
        { name: 'specA', label: 'Specification A' },
        { name: 'specB', label: 'Specification B' }
    ];

    fields.forEach(field => {
        const fieldWrapper = document.createElement('div');
        if (field.type === 'select') {
            const options = field.options.map(opt => `<option value="${opt}">${opt}</option>`).join('');
            fieldWrapper.innerHTML = `
                <label for="spec-${field.name}" class="block text-sm font-medium text-gray-700">${field.label}</label>
                <select id="spec-${field.name}" name="spec-${field.name}" class="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option value="">Select ${field.label.toLowerCase()}</option>
                    ${options}
                </select>
            `;
        } else {
            fieldWrapper.innerHTML = `
                <label for="spec-${field.name}" class="block text-sm font-medium text-gray-700">${field.label}</label>
                <input id="spec-${field.name}" name="spec-${field.name}" type="text" class="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Enter ${field.label.toLowerCase()}" />
            `;
        }
        fieldWrapper.className = 'rounded-2xl bg-white border border-gray-200 p-4';
        categorySpecsContainer.appendChild(fieldWrapper);
    });
}

function handleImageDropzone() {
    imageDropzone.addEventListener('click', () => imageInput.click());
    imageDropzone.addEventListener('dragover', e => {
        e.preventDefault();
        imageDropzone.classList.add('bg-blue-50', 'border-primary');
    });
    imageDropzone.addEventListener('dragleave', () => {
        imageDropzone.classList.remove('bg-blue-50', 'border-primary');
    });
    imageDropzone.addEventListener('drop', e => {
        e.preventDefault();
        imageDropzone.classList.remove('bg-blue-50', 'border-primary');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            imageInput.files = files;
            processImageFile(files[0]);
        }
    });
    imageInput.addEventListener('change', e => {
        if (e.target.files.length > 0) {
            processImageFile(e.target.files[0]);
        }
    });
    clearImageBtn.addEventListener('click', e => {
        e.preventDefault();
        selectedImageFile = null;
        imageInput.value = '';
        imagePreview.classList.add('hidden');
        imageDropzone.classList.remove('hidden');
    });
}

function processImageFile(file) {
    if (!file.type.startsWith('image/')) {
        showFeedback('Please select a valid image file.', 'red');
        return;
    }
    if (file.size > 5 * 1024 * 1024) {
        showFeedback('Image size must be less than 5MB.', 'red');
        return;
    }
    selectedImageFile = file;
    const reader = new FileReader();
    reader.onload = e => {
        previewImg.src = e.target.result;
        imagePreview.classList.remove('hidden');
        imageDropzone.classList.add('hidden');
    };
    reader.readAsDataURL(file);
}

function renderListingTable() {
    listingTable.innerHTML = '';
    const displayedListings = getFilteredListings();

    if (displayedListings.length === 0) {
        emptyListingMessage.classList.remove('hidden');
        emptyListingMessage.textContent = listings.length === 0 ? 'No listings yet. Create one to populate the homepage.' : 'No listings match your search or filter. Try a broader query.';
        return;
    }

    emptyListingMessage.classList.add('hidden');

    displayedListings.forEach(listing => {
        const conditionLabel = listing.condition ? listing.condition.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'N/A';
        const conditionBadge = {
            'new': 'bg-green-100 text-green-800',
            'like-new': 'bg-blue-100 text-blue-800',
            'used': 'bg-yellow-100 text-yellow-800',
            'not-working': 'bg-red-100 text-red-800'
        }[listing.condition] || 'bg-gray-100 text-gray-800';

        const block = document.createElement('div');
        block.className = 'rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-lg';
        block.innerHTML = `
            <div class="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div class="space-y-2">
                    <div class="flex flex-wrap items-center gap-2">
                        <h4 class="text-lg font-semibold text-gray-900">${listing.title}</h4>
                        <span class="rounded-full px-3 py-1 text-xs font-semibold ${conditionBadge}">${conditionLabel}</span>
                    </div>
                    <p class="text-sm text-gray-500">Category: <span class="font-medium text-gray-700">${listing.category}</span></p>
                    <p class="text-sm text-gray-500">Price: <span class="font-medium text-gray-700">$${Number(listing.price).toFixed(2)}</span></p>
                    ${listing.notWorkingDetails ? `<p class="text-sm text-red-700">⚠️ ${escapeHtml(listing.notWorkingDetails)}</p>` : ''}
                </div>
                <div class="flex gap-3 flex-wrap">
                    <button data-id="${listing.id}" class="edit-listing-btn rounded-2xl border border-primary bg-primary text-white px-4 py-2 text-sm font-semibold hover:bg-primary-dark transition">Edit</button>
                    <button data-id="${listing.id}" class="delete-listing-btn rounded-2xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 transition">Remove</button>
                </div>
            </div>
            <div class="mt-4 grid gap-3 md:grid-cols-3">
                <div class="space-y-2">
                    ${listing.imageBase64 ? `<img src="${listing.imageBase64}" alt="${listing.title}" class="w-full h-32 object-cover rounded-lg" />` : '<p class="text-gray-400 text-sm">No image available</p>'}
                    <p class="text-sm text-gray-700">${escapeHtml(listing.description)}</p>
                </div>
                <div class="space-y-2 text-sm text-gray-700">
                    <div class="font-semibold text-gray-900">Specs</div>
                    ${renderSpecsHtml(listing.specs)}
                </div>
                <div class="space-y-2 text-sm text-gray-700">
                    <div class="font-semibold text-gray-900">Details</div>
                    <p><span class="font-medium">ID:</span> ${listing.id}</p>
                    <p><span class="font-medium">Created:</span> ${new Date(listing.createdAt).toLocaleDateString()}</p>
                    ${listing.updatedAt ? `<p><span class="font-medium">Updated:</span> ${new Date(listing.updatedAt).toLocaleDateString()}</p>` : ''}
                </div>
            </div>
        `;
        listingTable.appendChild(block);
    });

    listingTable.querySelectorAll('.edit-listing-btn').forEach(button => {
        button.addEventListener('click', event => {
            event.stopPropagation();
            editListing(button.dataset.id);
        });
    });

    listingTable.querySelectorAll('.delete-listing-btn').forEach(button => {
        button.addEventListener('click', event => {
            event.stopPropagation();
            const listingId = button.dataset.id;
            removeListing(listingId);
        });
    });
}

function renderSpecsHtml(specs) {
    if (!specs || Object.keys(specs).length === 0) {
        return '<p class="text-gray-500">No additional specs provided.</p>';
    }
    return Object.entries(specs).map(([key, value]) => {
        if (!value) return '';
        return `<p><span class="font-medium text-gray-700">${formatSpecLabel(key)}:</span> ${escapeHtml(value)}</p>`;
    }).join('');
}

function formatSpecLabel(key) {
    return key
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, str => str.toUpperCase())
        .replace(/-/g, ' ');
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"]+/g, match => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;'
    })[match]);
}

async function removeListing(listingId) {
    if (!confirm('Are you sure you want to remove this listing?')) {
        return;
    }
    try {
        await deleteProduct(listingId);
        listings = await loadListings();
        updateDashboardCards();
        renderListingTable();
        showFeedback('Listing removed successfully.', 'green');
    } catch (error) {
        showFeedback('Failed to remove listing. Please try again.', 'red');
    }
}

function editListing(listingId) {
    const listing = listings.find(entry => String(entry.id) === String(listingId));
    if (!listing) return;

    editingListingId = listingId;
    document.getElementById('listing-title').value = listing.title;
    listingCategory.value = listing.category;
    setCategoryFields(listing.category);
    document.getElementById('listing-price').value = listing.price;
    listingCondition.value = listing.condition;
    if (listing.condition === 'not-working') {
        notWorkingReason.classList.remove('hidden');
    } else {
        notWorkingReason.classList.add('hidden');
    }
    document.getElementById('not-working-details').value = listing.notWorkingDetails || '';
    document.getElementById('listing-description').value = listing.description;

    Object.entries(listing.specs || {}).forEach(([key, value]) => {
        const field = document.getElementById(`spec-${key}`);
        if (field) field.value = value;
    });

    if (listing.imageBase64 || listing.image) {
        previewImg.src = listing.imageBase64 || listing.image;
        imagePreview.classList.remove('hidden');
        imageDropzone.classList.add('hidden');
    }

    saveListingBtn.textContent = 'Update Listing';
    feedbackMessage.classList.add('hidden');
}

function exportListings() {
    if (listings.length === 0) {
        showFeedback('No listings to export.', 'red');
        return;
    }

    const payload = listings.map(listing => ({
        ...listing,
        imageBase64: listing.imageBase64 || listing.image,
    }));
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), listings: payload }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `gwselectronics_listings_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    showFeedback('Listings exported successfully.', 'green');
}

async function clearAllListings() {
    if (!confirm('This will remove all listings permanently. Continue?')) {
        return;
    }
    try {
        for (const listing of listings) {
            await deleteProduct(listing.id);
        }
        listings = [];
        updateDashboardCards();
        renderListingTable();
        showFeedback('All listings have been cleared.', 'green');
    } catch (error) {
        showFeedback('Failed to clear listings. Please try again.', 'red');
    }
}

function showFeedback(message, type = 'green') {
    feedbackMessage.textContent = message;
    feedbackMessage.classList.remove('hidden', 'border-green-200', 'bg-green-50', 'text-green-700', 'border-red-200', 'bg-red-50', 'text-red-700');
    if (type === 'red') {
        feedbackMessage.classList.add('border-red-200', 'bg-red-50', 'text-red-700');
    } else {
        feedbackMessage.classList.add('border-green-200', 'bg-green-50', 'text-green-700');
    }
    setTimeout(() => feedbackMessage.classList.add('hidden'), 5000);
}

function gatherListingData() {
    const title = document.getElementById('listing-title').value.trim();
    const category = listingCategory.value;
    const price = document.getElementById('listing-price').value.trim();
    const description = document.getElementById('listing-description').value.trim();
    const condition = listingCondition.value;
    const notWorkingDetails = notWorkingReason.classList.contains('hidden') ? '' : document.getElementById('not-working-details').value.trim();

    const specs = {};
    categorySpecsContainer.querySelectorAll('input, select').forEach(field => {
        const key = field.id.replace('spec-', '');
        specs[key] = field.value.trim();
    });

    return { title, category, price, description, condition, notWorkingDetails, specs };
}

function validateListing(data) {
    if (!data.title) return 'Please provide a listing title.';
    if (!data.category) return 'Please select a category.';
    if (!data.price || Number(data.price) < 0) return 'Please provide a valid price.';
    const existingListing = editingListingId ? listings.find(entry => String(entry.id) === String(editingListingId)) : null;
    const hasImage = selectedImageFile || (existingListing && (existingListing.imageBase64 || existingListing.image));
    if (!hasImage) return 'Please select an image.';
    if (!data.description) return 'Please provide a description.';
    if (!data.condition) return 'Please select a condition.';
    if (data.condition === 'not-working' && !data.notWorkingDetails) return 'Please specify what\'s not working.';
    return '';
}

function clearListingForm() {
    document.getElementById('listing-title').value = '';
    listingCategory.value = '';
    document.getElementById('listing-price').value = '';
    document.getElementById('listing-description').value = '';
    listingCondition.value = '';
    notWorkingReason.classList.add('hidden');
    document.getElementById('not-working-details').value = '';
    selectedImageFile = null;
    imageInput.value = '';
    imagePreview.classList.add('hidden');
    imageDropzone.classList.remove('hidden');
    categorySpecsContainer.innerHTML = '';
    feedbackMessage.classList.add('hidden');
    editingListingId = null;
    saveListingBtn.textContent = 'Save Listing';
}

async function saveListing(data, imageDataUrl) {
    console.log('saveListing called with data:', data);
    const timeStamp = new Date().toISOString();
    try {
        if (editingListingId) {
            console.log('Updating listing:', editingListingId);
            const updatedData = {
                title: data.title,
                name: data.title,
                category: data.category,
                price: Number(data.price),
                imageBase64: imageDataUrl,
                image: imageDataUrl,
                description: data.description,
                condition: data.condition,
                notWorkingDetails: data.notWorkingDetails,
                specs: data.specs,
                updatedAt: timeStamp
            };
            await updateProduct(editingListingId, updatedData);
            showFeedback('Listing updated successfully.', 'green');
        } else {
            console.log('Creating new listing');
            const newListing = {
                id: Date.now(),
                title: data.title,
                name: data.title,
                category: data.category,
                price: Number(data.price),
                imageBase64: imageDataUrl,
                image: imageDataUrl,
                description: data.description,
                condition: data.condition,
                notWorkingDetails: data.notWorkingDetails,
                specs: data.specs,
                createdAt: timeStamp,
                updatedAt: timeStamp
            };
            console.log('New listing object:', newListing);
            await saveProduct(newListing);
            showFeedback('Listing created successfully. It will appear on the homepage.', 'green');
        }

        console.log('Loading listings after save...');
        listings = await loadListings();
        console.log('Listings loaded, updating dashboard');
        updateDashboardCards();
        renderListingTable();
        clearListingForm();
    } catch (error) {
        console.error('saveListing error:', error);
        showFeedback('Failed to save listing. Error: ' + error.message, 'red');
    }
}

async function addListing(event) {
    event.preventDefault();
    const data = gatherListingData();
    const error = validateListing(data);
    if (error) {
        showFeedback(error, 'red');
        return;
    }

    const existingListing = editingListingId ? listings.find(entry => String(entry.id) === String(editingListingId)) : null;
    const existingImage = existingListing ? (existingListing.imageBase64 || existingListing.image) : null;

    if (selectedImageFile) {
        try {
            const imageDataUrl = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = e => resolve(e.target.result);
                reader.onerror = reject;
                reader.readAsDataURL(selectedImageFile);
            });
            await saveListing(data, imageDataUrl);
        } catch (err) {
            console.error('Image reading error:', err);
            showFeedback('Failed to read image file.', 'red');
        }
    } else {
        await saveListing(data, existingImage);
    }
}

async function handleLogin(event) {
    event.preventDefault();
    loginError.classList.add('hidden');
    const username = document.getElementById('admin-username').value.trim();
    const password = document.getElementById('admin-password').value.trim();

    if (!username || !password) {
        loginError.textContent = 'Both username and password are required.';
        loginError.classList.remove('hidden');
        return;
    }

    const valid = await verifyCredentials(username, password);
    if (!valid) {
        loginError.textContent = 'Invalid username or password. Please try again.';
        loginError.classList.remove('hidden');
        return;
    }

    setLoggedIn();
    loginForm.reset();
    showSection();
}

function handleLogout() {
    clearLogin();
    showSection();
}

window.addEventListener('DOMContentLoaded', async () => {
    // Attach login listener first, before loading listings
    loginForm.addEventListener('submit', handleLogin);
    logoutBtn.addEventListener('click', handleLogout);
    listingCategory.addEventListener('change', () => setCategoryFields(listingCategory.value));
    listingCondition.addEventListener('change', () => {
        if (listingCondition.value === 'not-working') {
            notWorkingReason.classList.remove('hidden');
        } else {
            notWorkingReason.classList.add('hidden');
        }
    });
    listingSearch.addEventListener('input', () => {
        listingSearchQuery = listingSearch.value.trim();
        renderListingTable();
    });
    listingFilter.addEventListener('change', () => {
        listingCategoryFilter = listingFilter.value;
        renderListingTable();
    });
    exportListingsBtn.addEventListener('click', exportListings);
    clearAllListingsBtn.addEventListener('click', clearAllListings);
    handleImageDropzone();
    saveListingBtn.addEventListener('click', addListing);
    clearListingBtn.addEventListener('click', clearListingForm);

    useApi = await detectApi();
    if (!useApi) {
        showFeedback('API not available. Running in localStorage mode for Vercel/static hosting.', 'green');
    }

    try {
        listings = await loadListings();
    } catch (error) {
        console.error('Failed to load listings:', error);
        listings = [];
        showFeedback('Could not load listings. Saving will still work locally.', 'red');
    }

    showSection();
});
