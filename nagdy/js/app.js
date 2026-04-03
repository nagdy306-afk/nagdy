const productData = [
  {
    id: 1,
    name: "Ember Smart Lamp",
    price: 89,
    category: "Home",
    description: "A stylish LED lamp with warm glow controls and gesture-ready brightness.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Horizon Headphones",
    price: 159,
    category: "Audio",
    description: "Over-ear headphones with active noise cancellation and crisp studio sound.",
    image: "https://images.unsplash.com/photo-1518366080475-2f9b327c5f5a?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "Atlas Travel Pack",
    price: 129,
    category: "Travel",
    description: "Lightweight daypack with organized storage for every commute and weekend adventure.",
    image: "https://images.unsplash.com/photo-1519838264761-1dc464fb2a57?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    name: "Solstice Coffee Set",
    price: 74,
    category: "Kitchen",
    description: "A premium coffee set with porcelain cups and insulated carafe for ritual mornings.",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    name: "Aurora Yoga Mat",
    price: 59,
    category: "Fitness",
    description: "Eco-friendly mat with extra support and anti-slip texture for every practice.",
    image: "https://images.unsplash.com/photo-1508606572321-901ea4437077?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    name: "Orbit Wireless Mouse",
    price: 45,
    category: "Office",
    description: "Ergonomic mouse with silent clicks, fast tracking, and rechargeable battery.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 7,
    name: "Luna Desk Organizer",
    price: 39,
    category: "Home",
    description: "Minimal desktop organizer with compartments for chargers, pens, and notes.",
    image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 8,
    name: "Prism LED Floor Lamp",
    price: 129,
    category: "Lighting",
    description: "Modern floor lamp with adjustable color temperature and ambient glow.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 9,
    name: "Terra Plant Care Kit",
    price: 49,
    category: "Garden",
    description: "Complete care kit for indoor plants with tools, nutrients, and labels.",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 10,
    name: "Echo Portable Speaker",
    price: 99,
    category: "Audio",
    description: "Compact Bluetooth speaker with deep bass and 12-hour battery life.",
    image: "https://images.unsplash.com/photo-1518449071689-7a24b1d29b1f?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 11,
    name: "Zephyr Travel Jacket",
    price: 89,
    category: "Apparel",
    description: "Lightweight jacket with weather-resistant shell and hidden pockets.",
    image: "https://images.unsplash.com/photo-1511485977113-f97bd6a1fc30?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 12,
    name: "Solstice Phone Stand",
    price: 29,
    category: "Accessories",
    description: "Aluminum phone stand with multi-angle support and clean desk appeal.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80"
  }
];

function getCart() {
  return JSON.parse(localStorage.getItem("novaCart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("novaCart", JSON.stringify(cart));
}

function formatCurrency(amount) {
  return `$${amount.toFixed(2)}`;
}

function updateCartCount() {
  const countEl = document.querySelectorAll(".cart-count");
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  countEl.forEach(el => el.textContent = totalItems);
}

function addToCart(productId, quantity = 1) {
  const cart = getCart();
  const product = productData.find(item => item.id === productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id: productId, quantity });
  }
  saveCart(cart);
  updateCartCount();
  alert(`${product.name} added to cart.`);
}

function renderProducts(targetId, productList) {
  const container = document.getElementById(targetId);
  if (!container) return;
  container.innerHTML = productList.map(product => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <div class="product-card-body">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-actions">
          <a class="card-btn view" href="product.html?id=${product.id}">View</a>
          <button class="card-btn add" data-product-id="${product.id}">Add</button>
        </div>
        <span class="price">${formatCurrency(product.price)}</span>
      </div>
    </article>
  `).join("");
}

function renderFeatured() {
  renderProducts("featured-products", productData.slice(0, 4));
}

function renderAllProducts() {
  renderProducts("product-grid", productData);
}

function getProductFromQuery() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get("id"));
}

function renderProductDetails() {
  const target = document.getElementById("product-detail");
  const productId = getProductFromQuery();
  const product = productData.find(item => item.id === productId) || productData[0];
  if (!target) return;
  target.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <div class="product-detail-content">
      <p class="eyebrow">${product.category}</p>
      <h1>${product.name}</h1>
      <p>${product.description}</p>
      <p class="price">${formatCurrency(product.price)}</p>
      <button class="btn btn-primary" id="detail-add-button">Add to cart</button>
    </div>
  `;
  const addButton = document.getElementById("detail-add-button");
  addButton?.addEventListener("click", () => addToCart(product.id, 1));
}

function renderCartPage() {
  const cartItems = getCart();
  const cartContainer = document.getElementById("cart-items");
  const summaryContainer = document.getElementById("cart-summary");
  if (!cartContainer || !summaryContainer) return;
  if (!cartItems.length) {
    cartContainer.innerHTML = `<p>Your cart is empty. <a href="products.html">Shop products</a></p>`;
    summaryContainer.innerHTML = "";
    return;
  }
  const fullItems = cartItems.map(item => {
    const product = productData.find(product => product.id === item.id);
    return { ...product, quantity: item.quantity };
  });
  cartContainer.innerHTML = fullItems.map(item => `
    <article class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-details">
        <h3>${item.name}</h3>
        <p>${formatCurrency(item.price)} each</p>
        <div class="quantity-control">
          <button data-action="decrease" data-id="${item.id}">-</button>
          <input type="number" min="1" value="${item.quantity}" data-id="${item.id}">
          <button data-action="increase" data-id="${item.id}">+</button>
        </div>
        <div class="summary-row">
          <span>Subtotal</span>
          <strong>${formatCurrency(item.price * item.quantity)}</strong>
        </div>
        <button class="btn btn-secondary" data-action="remove" data-id="${item.id}">Remove</button>
      </div>
    </article>
  `).join("");

  const subTotal = fullItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  summaryContainer.innerHTML = `
    <div class="cart-summary">
      <h2>Order summary</h2>
      <div class="summary-row"><span>Items</span><strong>${cartItems.length}</strong></div>
      <div class="summary-total"><span>Total</span><strong>${formatCurrency(subTotal)}</strong></div>
      <a class="btn btn-primary" href="checkout.html">Proceed to checkout</a>
    </div>
  `;
  cartContainer.addEventListener("click", handleCartAction);
  cartContainer.addEventListener("input", handleQuantityInput);
}

function handleCartAction(event) {
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  const id = Number(button.dataset.id);
  const cart = getCart();
  const itemIndex = cart.findIndex(item => item.id === id);
  if (itemIndex < 0) return;
  if (action === "increase") {
    cart[itemIndex].quantity += 1;
  } else if (action === "decrease") {
    cart[itemIndex].quantity = Math.max(1, cart[itemIndex].quantity - 1);
  } else if (action === "remove") {
    cart.splice(itemIndex, 1);
  }
  saveCart(cart);
  renderCartPage();
  updateCartCount();
}

function handleQuantityInput(event) {
  const input = event.target;
  if (input.tagName !== "INPUT") return;
  const id = Number(input.dataset.id);
  const value = Number(input.value);
  const cart = getCart();
  const item = cart.find(item => item.id === id);
  if (!item) return;
  item.quantity = Math.max(1, value || 1);
  saveCart(cart);
  renderCartPage();
  updateCartCount();
}

function renderOrderSummary() {
  const summaryContainer = document.getElementById("order-summary");
  const cart = getCart();
  if (!summaryContainer) return;
  if (!cart.length) {
    summaryContainer.innerHTML = `<p>Your cart is empty. Add items before checkout.</p>`;
    return;
  }
  const fullItems = cart.map(item => {
    const product = productData.find(product => product.id === item.id);
    return { ...product, quantity: item.quantity };
  });
  const total = fullItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  summaryContainer.innerHTML = `
    <h2>Order summary</h2>
    ${fullItems.map(item => `
      <div class="summary-row">
        <span>${item.name} x${item.quantity}</span>
        <strong>${formatCurrency(item.price * item.quantity)}</strong>
      </div>
    `).join("")}
    <div class="summary-total"><span>Total</span><strong>${formatCurrency(total)}</strong></div>
  `;
}

function handleCheckoutForm() {
  const form = document.getElementById("checkout-form");
  const successEl = document.getElementById("checkout-success");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const cart = getCart();
    if (!cart.length) {
      successEl.textContent = "Your cart is empty. Add items before checkout.";
      return;
    }
    saveCart([]);
    updateCartCount();
    successEl.textContent = "Order placed successfully! Thank you for your purchase.";
    form.reset();
    setTimeout(() => {
      window.location.href = "index.html";
    }, 2500);
  });
}

function handleContactForm() {
  const form = document.getElementById("contact-form");
  const successEl = document.getElementById("contact-success");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    form.reset();
    successEl.textContent = "Message sent! We will reply shortly.";
  });
}

function attachAddButtons() {
  const buttons = document.querySelectorAll("button[data-product-id]");
  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.productId);
      addToCart(id, 1);
    });
  });
}

function setupMobileMenu() {
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
}

function initPage() {
  const page = document.body.dataset.page;
  updateCartCount();
  setupMobileMenu();
  if (page === "home") {
    renderFeatured();
    attachAddButtons();
  }
  if (page === "products") {
    renderAllProducts();
    attachAddButtons();
  }
  if (page === "product-details") {
    renderProductDetails();
  }
  if (page === "cart") {
    renderCartPage();
  }
  if (page === "checkout") {
    renderOrderSummary();
    handleCheckoutForm();
  }
  if (page === "contact") {
    handleContactForm();
  }
}

window.addEventListener("DOMContentLoaded", initPage);
