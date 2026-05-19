const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const PRODUCTS_FILE = path.join(__dirname, 'products.json');

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(express.static('public'));

// Ensure products.json exists
if (!fs.existsSync(PRODUCTS_FILE)) {
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify([]));
}

// Get all products
app.get('/api/products', (req, res) => {
    try {
        const data = fs.readFileSync(PRODUCTS_FILE, 'utf8');
        const products = JSON.parse(data);
        res.json(products);
    } catch (error) {
        console.error('Error reading products:', error);
        res.status(500).json({ error: 'Failed to load products' });
    }
});

// Add new product
app.post('/api/products', (req, res) => {
    try {
        const newProduct = req.body;
        const data = fs.readFileSync(PRODUCTS_FILE, 'utf8');
        const products = JSON.parse(data);
        
        // Generate ID if not provided
        if (!newProduct.id) {
            newProduct.id = Date.now();
        }
        
        products.push(newProduct);
        fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
        res.json({ success: true, product: newProduct });
    } catch (error) {
        console.error('Error saving product:', error);
        res.status(500).json({ error: 'Failed to save product' });
    }
});

// Update product
app.put('/api/products/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const updatedProduct = req.body;
        const data = fs.readFileSync(PRODUCTS_FILE, 'utf8');
        let products = JSON.parse(data);
        
        const index = products.findIndex(p => p.id === id);
        if (index === -1) {
            return res.status(404).json({ error: 'Product not found' });
        }
        
        products[index] = { ...products[index], ...updatedProduct };
        fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
        res.json({ success: true, product: products[index] });
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ error: 'Failed to update product' });
    }
});

// Delete product
app.delete('/api/products/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const data = fs.readFileSync(PRODUCTS_FILE, 'utf8');
        let products = JSON.parse(data);
        
        products = products.filter(p => p.id !== id);
        fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
        res.json({ success: true });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ error: 'Failed to delete product' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});