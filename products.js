// Default products data
let products = [
    {
        id: 1,
        title: "Red Roses Bouquet",
        price: 599,
        image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=500&h=500&fit=crop"
    },
    {
        id: 2,
        title: "Sunflower Bundle",
        price: 449,
        image: "https://images.unsplash.com/photo-1597848212624-e530d1e6e1db?w=500&h=500&fit=crop"
    },
    {
        id: 3,
        title: "Tulip Mix",
        price: 699,
        image: "https://images.unsplash.com/photo-1615472164818-f94c1d93f7b3?w=500&h=500&fit=crop"
    },
    {
        id: 4,
        title: "Lavender Delight",
        price: 549,
        image: "https://images.unsplash.com/photo-1595899381553-112990d5fb00?w=500&h=500&fit=crop"
    },
    {
        id: 5,
        title: "Lily Elegance",
        price: 799,
        image: "https://images.unsplash.com/photo-1604869515882-4d10fa4b0492?w=500&h=500&fit=crop"
    },
    {
        id: 6,
        title: "Orchid Paradise",
        price: 899,
        image: "https://images.unsplash.com/photo-1609041748826-02507f59a126?w=500&h=500&fit=crop"
    },
    {
        id: 7,
        title: "Carnation Charm",
        price: 399,
        image: "https://images.unsplash.com/photo-1589826004780-74e7dc4ff072?w=500&h=500&fit=crop"
    },
    {
        id: 8,
        title: "Daisy Fresh",
        price: 349,
        image: "https://images.unsplash.com/photo-1574184451574-1e93d66c0edf?w=500&h=500&fit=crop"
    },
    {
        id: 9,
        title: "Peony Perfection",
        price: 999,
        image: "https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=500&h=500&fit=crop"
    },
    {
        id: 10,
        title: "Mixed Seasonal",
        price: 649,
        image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=500&h=500&fit=crop"
    },
    {
        id: 11,
        title: "Gerbera Joy",
        price: 499,
        image: "https://images.unsplash.com/photo-1572271876814-e76c891f9deb?w=500&h=500&fit=crop"
    },
    {
        id: 12,
        title: "Chrysanthemum Bliss",
        price: 549,
        image: "https://images.unsplash.com/photo-1603214916927-416f18f5c5b5?w=500&h=500&fit=crop"
    }
];

// Load products from localStorage if available
function loadProductsFromStorage() {
    const savedProducts = localStorage.getItem('bloombox_products');
    if (savedProducts) {
        try {
            products = JSON.parse(savedProducts);
        } catch (e) {
            console.error('Error loading products:', e);
        }
    }
}

// Save products to localStorage
function saveProductsToStorage() {
    localStorage.setItem('bloombox_products', JSON.stringify(products));
}

// Initialize products
loadProductsFromStorage();