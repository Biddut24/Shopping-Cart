


// Sample products
const products = [
  { id: 1, name: "Laptop", price: 800, img: "images/c08502053_500x367.jpg" },
  { id: 2, name: "Headphone", price: 100, img: "images/big_264205.jpg" },
  { id: 3, name: "Keyboard", price: 50, img: "images/keyboards.jpg" }
];

let cart = [];

// Show products dynamically
const productList = document.getElementById("product-list");

function displayProducts() {
  productList.innerHTML = "";
  products.forEach(product => {
    const div = document.createElement("div");
    div.className = "product-card";
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}" width="150">
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
}

// Render cart
function renderCart() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="empty-cart">Your cart is empty 🛒</p>`;
  }

  cart.forEach(item => {
    total += item.price * item.qty;

    const div = document.createElement("div");
    div.className = "cart-row";
    div.innerHTML = `
      <span>${item.name} (x${item.qty})</span>
      <div class="actions">
        <button class="remove" onclick="removeFromCart(${item.id})">-</button>
        <button class="add" onclick="addToCart(${item.id})">+</button>
        <span class="item-total">$${item.price * item.qty}</span>
      </div>
    `;
    cartItems.appendChild(div);
  });

  cartTotal.textContent = total;
}

// Remove from cart
function removeFromCart(id) {
  const item = cart.find(p => p.id === id);
  if (item.qty > 1) {
    item.qty -= 1;
  } else {
    cart = cart.filter(p => p.id !== id);
  }
  renderCart();
}

// Initialize
displayProducts();
