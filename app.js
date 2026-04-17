const products = [
    { id: 1, name: "Premium Laptop", price: 55000, img: "💻", category: "Electronics" },
    { id: 2, name: "Smartphone X", price: 22000, img: "📱", category: "Electronics" },
    { id: 3, name: "Smart Watch Pro", price: 4500, img: "⌚", category: "Electronics" },
    { id: 4, name: "Tablet Ultra", price: 32000, img: "📓", category: "Electronics" },
    { id: 5, name: "4K Action Camera", price: 12000, img: "📷", category: "Electronics" },
    { id: 6, name: "ROG Gaming Laptop", price: 145000, img: "🎮", category: "Electronics" },
    { id: 7, name: "Bluetooth Speaker", price: 1800, img: "🔊", category: "Audio" },
    { id: 8, name: "Wireless Earbuds", price: 3000, img: "👂", category: "Audio" },
    { id: 9, name: "Noise Cancel Headphones", price: 15000, img: "🎧", category: "Audio" },
    { id: 10, name: "Studio Microphone", price: 8500, img: "🎙️", category: "Audio" },
    { id: 11, name: "Soundbar System", price: 22000, img: "📻", category: "Audio" },
    { id: 12, name: "Mechanical Keyboard", price: 1500, img: "⌨️", category: "Peripherals" },
    { id: 13, name: "Gaming Mouse", price: 1200, img: "🖱️", category: "Peripherals" },
    { id: 14, name: "UltraWide Monitor", price: 28000, img: "🖥️", category: "Peripherals" },
    { id: 15, name: "3-in-1 Wireless Charger", price: 2100, img: "⚡", category: "Peripherals" },
    { id: 16, name: "65W Power Bank", price: 2500, img: "🔋", category: "Peripherals" },
    { id: 17, name: "Ergonomic Chair", price: 18000, img: "💺", category: "Peripherals" },
    { id: 18, name: "Webcam HD", price: 4000, img: "📹", category: "Peripherals" }
];

let cart = [];
let orders = [];
let discountRate = 0;

// Router
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
}

// Rendering
function renderProducts(items) {
    const list = document.getElementById("productList");
    list.innerHTML = items.map(p => `
        <div class="product-card">
            <small style="color: #64748b">${p.category}</small>
            <div style="font-size: 50px; margin: 15px 0;">${p.img}</div>
            <h3 style="font-size: 1.1rem; margin: 0 0 10px 0;">${p.name}</h3>
            <p style="font-weight: 700; color: var(--primary);">₹${p.price.toLocaleString()}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `).join("");
}

// Search & Filter
function searchProducts() {
    const term = document.getElementById("productSearch").value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(term));
    renderProducts(filtered);
}

function filterProducts(cat) {
    const filtered = cat === 'All' ? products : products.filter(p => p.category === cat);
    renderProducts(filtered);
}

// Cart Logic
function addToCart(id) {
    const p = products.find(i => i.id === id);
    cart.push({...p, cartUid: Date.now() + Math.random()});
    updateCart();
}

function applyDiscount() {
    const code = document.getElementById("promo-input").value;
    if (code === "SAVE10") {
        discountRate = 0.10;
        alert("10% discount applied!");
    } else {
        alert("Invalid code");
        discountRate = 0;
    }
    updateCart();
}

function updateCart() {
    document.getElementById("cart-count").innerText = cart.length;
    const summary = document.getElementById("cart-summary");
    const list = document.getElementById("cartList");

    if (cart.length === 0) {
        list.innerHTML = "<div style='text-align:center; padding: 50px;'>Your bag is empty!</div>";
        summary.style.display = "none";
        return;
    }

    summary.style.display = "block";
    list.innerHTML = cart.map(item => `
        <div style="display:flex; justify-content:space-between; align-items:center; background:white; padding:15px; border-radius:10px; margin-bottom:10px;">
            <span>${item.name}</span>
            <div>
                <span style="margin-right:15px;">₹${item.price}</span>
                <button onclick="removeFromCart(${item.cartUid})" style="width:auto; background:#fee2e2; color:#ef4444; padding:5px 10px;">Remove</button>
            </div>
        </div>
    `).join("");

    const subtotal = cart.reduce((s, i) => s + i.price, 0);
    const savings = subtotal * discountRate;
    
    document.getElementById("subtotal-price").innerText = `₹${subtotal.toLocaleString()}`;
    if (savings > 0) {
        document.getElementById("discount-row").style.display = "block";
        document.getElementById("discount-val").innerText = `₹${savings.toLocaleString()}`;
    } else {
        document.getElementById("discount-row").style.display = "none";
    }
    document.getElementById("total-price").innerText = `₹${(subtotal - savings).toLocaleString()}`;
}

function removeFromCart(uid) {
    cart = cart.filter(i => i.cartUid !== uid);
    updateCart();
}

// Checkout & Orders
function checkout() {
    const newOrder = {
        id: "QK" + Math.floor(Math.random()*9000),
        items: [...cart],
        total: cart.reduce((s, i) => s + i.price, 0) * (1 - discountRate),
        date: new Date().toLocaleDateString()
    };
    orders.unshift(newOrder);
    cart = [];
    discountRate = 0;
    updateCart();
    renderOrders();
    showPage('orders-page');
    alert("Order Successful!");
}

function renderOrders() {
    const container = document.getElementById("orderList");
    if (orders.length === 0) { container.innerHTML = "<p>No orders yet.</p>"; return; }
    
    container.innerHTML = orders.map(o => `
        <div style="background:white; padding:20px; border-radius:12px; margin-bottom:20px; border-left: 5px solid #22c55e;">
            <strong>Order ID: ${o.id}</strong> <span style="float:right">${o.date}</span>
            <p>Items: ${o.items.map(i => i.name).join(", ")}</p>
            <p>Amount Paid: <strong>₹${o.total.toLocaleString()}</strong></p>
            <button onclick="requestReturn('${o.id}')" style="width:auto; background:#f1f5f9; color:#475569;">Return Item</button>
        </div>
    `).join("");
}

function requestReturn(id) {
    alert("Return request for " + id + " has been initiated. Expect a pickup in 48 hours.");
}

// AI Queries
function askQuery() {
    const input = document.getElementById("query-input");
    const chat = document.getElementById("chat-box");
    if (!input.value) return;

    chat.innerHTML += `<div class="msg user">${input.value}</div>`;
    let res = "I'm not sure about that, but our team will email you soon!";
    const q = input.value.toLowerCase();
    
    if (q.includes("return")) res = "Returns are free within 7 days. Go to 'My Orders' to start.";
    else if (q.includes("shipping")) res = "We deliver tech items within 3-5 business days.";
    else if (q.includes("discount")) res = "Use code SAVE10 for 10% off your purchase!";

    setTimeout(() => {
        chat.innerHTML += `<div class="msg bot">${res}</div>`;
        chat.scrollTop = chat.scrollHeight;
    }, 600);
    input.value = "";
}

// Initial Init
renderProducts(products);