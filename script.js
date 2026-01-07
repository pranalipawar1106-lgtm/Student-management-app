// Sample menu data
const menu = [
    { id: 1, name: 'Margherita Pizza', price: 12.99, image: 'https://via.placeholder.com/280x180?text=Margherita+Pizza' },
    { id: 2, name: 'Cheeseburger', price: 9.99, image: 'https://via.placeholder.com/280x180?text=Cheeseburger' },
    { id: 3, name: 'Caesar Salad', price: 7.99, image: 'https://via.placeholder.com/280x180?text=Caesar+Salad' },
    { id: 4, name: 'Pasta Alfredo', price: 11.99, image: 'https://via.placeholder.com/280x180?text=Pasta+Alfredo' },
    { id: 5, name: 'Chocolate Cake', price: 5.99, image: 'https://via.placeholder.com/280x180?text=Chocolate+Cake' },
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let filteredMenu = [...menu];

// Render menu
function renderMenu() {
    const menuGrid = document.querySelector('.menu-grid');
    menuGrid.innerHTML = '';
    filteredMenu.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'menu-item';
        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>$${item.price.toFixed(2)}</p>
            <button onclick="addToCart(${item.id})"><i class="fas fa-plus"></i> Add</button>
        `;
        menuGrid.appendChild(itemDiv);
    });
}

// Add to cart
function addToCart(id) {
    const item = menu.find(i => i.id === id);
    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    updateCart();
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update cart
function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const totalSpan = document.getElementById('total');
    const cartCount = document.getElementById('cart-count');
    
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            ${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}
            <button onclick="removeFromCart(${index})"><i class="fas fa-trash"></i></button>
        `;
        cartItems.appendChild(li);
        total += item.price * item.quantity;
    });
    totalSpan.textContent = total.toFixed(2);
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Remove from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Search functionality
document.getElementById('search').addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    filteredMenu = menu.filter(item => item.name.toLowerCase().includes(query));
    renderMenu();
});

// Toggle cart
document.getElementById('cart-toggle').addEventListener('click', () => {
    document.getElementById('cart').classList.toggle('hidden');
});

// Checkout
document.getElementById('checkout').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
    } else {
        alert('Order placed! (Demo - integrate payment for real use.)');
        cart = [];
        updateCart();
        localStorage.removeItem('cart');
    }
});

// Initialize
renderMenu();
updateCart();