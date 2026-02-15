// Admin password (you can change this)
const ADMIN_PASSWORD = "admin123";

// Cart array to store items
let cart = [];
let isAdminLoggedIn = false;

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const closeModal = document.getElementById('closeModal');
const checkoutForm = document.getElementById('checkoutForm');
const successMessage = document.getElementById('successMessage');
const continueBtn = document.getElementById('continueBtn');
const overlay = document.getElementById('overlay');
const toastContainer = document.getElementById('toastContainer');

// Admin elements
const adminBtn = document.getElementById('adminBtn');
const adminLoginModal = document.getElementById('adminLoginModal');
const closeAdminLogin = document.getElementById('closeAdminLogin');
const adminLoginForm = document.getElementById('adminLoginForm');
const adminPanel = document.getElementById('adminPanel');
const closeAdminPanel = document.getElementById('closeAdminPanel');
const addProductBtn = document.getElementById('addProductBtn');
const logoutBtn = document.getElementById('logoutBtn');
const exportDataBtn = document.getElementById('exportDataBtn');
const adminProductsList = document.getElementById('adminProductsList');
const productFormModal = document.getElementById('productFormModal');
const closeProductForm = document.getElementById('closeProductForm');
const cancelProductForm = document.getElementById('cancelProductForm');
const productForm = document.getElementById('productForm');
const productFormTitle = document.getElementById('productFormTitle');
const productImageInput = document.getElementById('productImage');
const imagePreview = document.getElementById('imagePreview');

// Load products and cart on page load
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadCart();
});

// ==================== PRODUCT FUNCTIONS ====================

// Load products from JSON
function loadProducts() {
    productsGrid.innerHTML = '';
    if (products.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #7f8c8d;">No products available</p>';
        return;
    }
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.productId = product.id;
    
    // Check if product is in cart
    const cartItem = cart.find(item => item.id === product.id);
    const cartBadge = cartItem ? `<div class="cart-badge">In Cart: ${cartItem.quantity}</div>` : '';
    
    card.innerHTML = `
        ${cartBadge}
        <img src="${product.image}" alt="${product.title}" class="product-image" onerror="this.src='https://via.placeholder.com/500x500?text=Image+Not+Found'">
        <div class="product-info">
            <h3 class="product-title">${product.title}</h3>
            <p class="product-price">₹${product.price}</p>
            <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `;
    return card;
}

// Add to cart with animation
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) {
        showToast('Product not found', 'error');
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
        showToast(`${product.title} quantity increased!`, 'success');
    } else {
        cart.push({ ...product, quantity: 1 });
        showToast(`${product.title} added to cart!`, 'success');
    }

    // Add animation to product card
    const productCard = document.querySelector(`[data-product-id="${productId}"]`);
    if (productCard) {
        productCard.classList.add('adding');
        setTimeout(() => productCard.classList.remove('adding'), 500);
    }

    saveCart();
    updateCart();
    loadProducts(); // Reload to update badges
}

// Update cart display
function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        checkoutBtn.disabled = true;
    } else {
        cartItems.innerHTML = '';
        cart.forEach(item => {
            const cartItem = createCartItem(item);
            cartItems.appendChild(cartItem);
        });
        checkoutBtn.disabled = false;
    }

    updateTotal();
}

// Create cart item
function createCartItem(item) {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/80x80?text=No+Image'">
        <div class="cart-item-info">
            <div class="cart-item-title">${item.title}</div>
            <div class="cart-item-price">₹${item.price}</div>
            <div class="cart-item-quantity">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `;
    return div;
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCart();
            loadProducts(); // Reload to update badges
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    const product = cart.find(item => item.id === productId);
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCart();
    loadProducts(); // Reload to update badges
    if (product) {
        showToast(`${product.title} removed from cart`, 'info');
    }
}

// Update total
function updateTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `₹${total}`;
    document.getElementById('orderTotal').textContent = `₹${total}`;
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('bloombox_cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('bloombox_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
}

// ==================== TOAST NOTIFICATIONS ====================

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ'
    };
    
    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'toastSlide 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ==================== CART SIDEBAR ====================

cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
});

overlay.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    checkoutModal.classList.remove('active');
    adminLoginModal.classList.remove('active');
    adminPanel.classList.remove('active');
    productFormModal.classList.remove('active');
    overlay.classList.remove('active');
});

// ==================== CHECKOUT ====================

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    
    // Update order summary
    const orderItems = document.getElementById('orderItems');
    orderItems.innerHTML = '';
    cart.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <span>${item.title} x ${item.quantity}</span>
            <span>₹${item.price * item.quantity}</span>
        `;
        orderItems.appendChild(orderItem);
    });
    
    updateTotal();
    checkoutModal.classList.add('active');
    overlay.classList.add('active');
});

closeModal.addEventListener('click', () => {
    checkoutModal.classList.remove('active');
    overlay.classList.remove('active');
});

// ==================== FORM VALIDATION ====================

const formFields = {
    name: {
        validate: (value) => value.trim().length >= 3,
        error: 'Name must be at least 3 characters'
    },
    phone: {
        validate: (value) => /^[0-9]{10}$/.test(value),
        error: 'Enter a valid 10-digit phone number'
    },
    email: {
        validate: (value) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        error: 'Enter a valid email address'
    },
    address: {
        validate: (value) => value.trim().length >= 10,
        error: 'Address must be at least 10 characters'
    },
    city: {
        validate: (value) => value.trim().length >= 2,
        error: 'Enter a valid city name'
    },
    pincode: {
        validate: (value) => /^[0-9]{6}$/.test(value),
        error: 'Enter a valid 6-digit pincode'
    }
};

// Real-time validation
Object.keys(formFields).forEach(fieldName => {
    const field = document.getElementById(fieldName);
    const errorSpan = document.getElementById(fieldName + 'Error');
    
    if (field && errorSpan) {
        field.addEventListener('blur', () => {
            const value = field.value;
            const config = formFields[fieldName];
            
            if (value && !config.validate(value)) {
                field.classList.add('error');
                errorSpan.textContent = config.error;
            } else {
                field.classList.remove('error');
                errorSpan.textContent = '';
            }
        });
        
        field.addEventListener('input', () => {
            if (field.classList.contains('error')) {
                const value = field.value;
                const config = formFields[fieldName];
                
                if (config.validate(value)) {
                    field.classList.remove('error');
                    errorSpan.textContent = '';
                }
            }
        });
    }
});

// Submit order
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate all fields
    let isValid = true;
    Object.keys(formFields).forEach(fieldName => {
        const field = document.getElementById(fieldName);
        const errorSpan = document.getElementById(fieldName + 'Error');
        const config = formFields[fieldName];
        
        if (field && errorSpan) {
            const value = field.value;
            
            if (field.hasAttribute('required') && !value) {
                field.classList.add('error');
                errorSpan.textContent = 'This field is required';
                isValid = false;
            } else if (value && !config.validate(value)) {
                field.classList.add('error');
                errorSpan.textContent = config.error;
                isValid = false;
            }
        }
    });
    
    if (!isValid) {
        showToast('Please fix the errors in the form', 'error');
        return;
    }
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        pincode: document.getElementById('pincode').value,
        notes: document.getElementById('notes').value,
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        orderDate: new Date().toLocaleString()
    };
    
    // In a real application, you would send this to a server
    console.log('Order placed:', formData);
    
    // Save to localStorage for demo
    const orders = JSON.parse(localStorage.getItem('bloombox_orders') || '[]');
    orders.push(formData);
    localStorage.setItem('bloombox_orders', JSON.stringify(orders));
    
    // Clear cart
    cart = [];
    saveCart();
    updateCart();
    loadProducts();
    
    // Close modal and show success
    checkoutModal.classList.remove('active');
    successMessage.classList.add('active');
    
    // Reset form
    checkoutForm.reset();
    
    // Clear error states
    Object.keys(formFields).forEach(fieldName => {
        const field = document.getElementById(fieldName);
        const errorSpan = document.getElementById(fieldName + 'Error');
        if (field && errorSpan) {
            field.classList.remove('error');
            errorSpan.textContent = '';
        }
    });
});

// Continue shopping
continueBtn.addEventListener('click', () => {
    successMessage.classList.remove('active');
    overlay.classList.remove('active');
    cartSidebar.classList.remove('active');
});

// ==================== ADMIN PANEL ====================

adminBtn.addEventListener('click', () => {
    if (isAdminLoggedIn) {
        loadAdminProducts();
        adminPanel.classList.add('active');
        overlay.classList.add('active');
    } else {
        adminLoginModal.classList.add('active');
        overlay.classList.add('active');
    }
});

closeAdminLogin.addEventListener('click', () => {
    adminLoginModal.classList.remove('active');
    overlay.classList.remove('active');
});

adminLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const password = document.getElementById('adminPassword').value;
    
    if (password === ADMIN_PASSWORD) {
        isAdminLoggedIn = true;
        adminLoginModal.classList.remove('active');
        loadAdminProducts();
        adminPanel.classList.add('active');
        showToast('Admin login successful!', 'success');
        adminLoginForm.reset();
    } else {
        showToast('Invalid password!', 'error');
    }
});

closeAdminPanel.addEventListener('click', () => {
    adminPanel.classList.remove('active');
    overlay.classList.remove('active');
});

logoutBtn.addEventListener('click', () => {
    isAdminLoggedIn = false;
    adminPanel.classList.remove('active');
    overlay.classList.remove('active');
    showToast('Logged out successfully', 'info');
});

// Load admin products
function loadAdminProducts() {
    adminProductsList.innerHTML = '';
    
    if (products.length === 0) {
        adminProductsList.innerHTML = '<p style="text-align: center; color: #7f8c8d;">No products available</p>';
        return;
    }
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'admin-product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="admin-product-image" onerror="this.src='https://via.placeholder.com/80x80?text=No+Image'">
            <div class="admin-product-info">
                <div class="admin-product-title">${product.title}</div>
                <div class="admin-product-price">₹${product.price}</div>
                <div class="admin-product-id">ID: ${product.id}</div>
            </div>
            <div class="admin-product-actions">
                <button class="edit-btn" onclick="editProduct(${product.id})">Edit</button>
                <button class="delete-btn" onclick="deleteProduct(${product.id})">Delete</button>
            </div>
        `;
        adminProductsList.appendChild(productCard);
    });
}

// Add new product
addProductBtn.addEventListener('click', () => {
    productFormTitle.textContent = 'Add New Product';
    productForm.reset();
    document.getElementById('productId').value = '';
    imagePreview.innerHTML = '<span class="preview-placeholder">Enter image URL to preview</span>';
    productFormModal.classList.add('active');
});

// Edit product
function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    productFormTitle.textContent = 'Edit Product';
    document.getElementById('productId').value = product.id;
    document.getElementById('productTitle').value = product.title;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productImage').value = product.image;
    
    // Show image preview
    imagePreview.innerHTML = `<img src="${product.image}" alt="Preview" onerror="this.parentElement.innerHTML='<span class=\'preview-placeholder\'>Image failed to load</span>'">`;
    
    productFormModal.classList.add('active');
}

// Delete product
function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        const product = products.find(p => p.id === productId);
        products = products.filter(p => p.id !== productId);
        
        // Remove from cart if exists
        cart = cart.filter(item => item.id !== productId);
        
        saveProductsToStorage();
        saveCart();
        loadAdminProducts();
        loadProducts();
        updateCart();
        
        showToast(`${product.title} deleted successfully`, 'success');
    }
}

// Image preview
productImageInput.addEventListener('input', (e) => {
    const url = e.target.value;
    if (url) {
        imagePreview.innerHTML = `<img src="${url}" alt="Preview" onerror="this.parentElement.innerHTML='<span class=\'preview-placeholder\'>Invalid image URL</span>'">`;
    } else {
        imagePreview.innerHTML = '<span class="preview-placeholder">Enter image URL to preview</span>';
    }
});

// Save product
productForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const productId = document.getElementById('productId').value;
    const title = document.getElementById('productTitle').value.trim();
    const price = parseInt(document.getElementById('productPrice').value);
    const image = document.getElementById('productImage').value.trim();
    
    if (!title || !price || !image) {
        showToast('Please fill all required fields', 'error');
        return;
    }
    
    if (productId) {
        // Edit existing product
        const product = products.find(p => p.id === parseInt(productId));
        if (product) {
            product.title = title;
            product.price = price;
            product.image = image;
            
            // Update in cart if exists
            const cartItem = cart.find(item => item.id === parseInt(productId));
            if (cartItem) {
                cartItem.title = title;
                cartItem.price = price;
                cartItem.image = image;
            }
            
            showToast('Product updated successfully!', 'success');
        }
    } else {
        // Add new product
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({
            id: newId,
            title: title,
            price: price,
            image: image
        });
        showToast('Product added successfully!', 'success');
    }
    
    saveProductsToStorage();
    saveCart();
    loadAdminProducts();
    loadProducts();
    updateCart();
    productFormModal.classList.remove('active');
});

closeProductForm.addEventListener('click', () => {
    productFormModal.classList.remove('active');
});

cancelProductForm.addEventListener('click', () => {
    productFormModal.classList.remove('active');
});

// Export data
exportDataBtn.addEventListener('click', () => {
    const data = {
        products: products,
        timestamp: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `bloombox-products-${Date.now()}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    showToast('Products data exported!', 'success');
});