let cart = [];

const productsDiv = document.getElementById("products");
const cartDiv = document.getElementById("cart");
const cartCountSpan = document.getElementById("cart-count");
const placeOrderBtn = document.getElementById("place-order");
const orderMessageP = document.getElementById("order-message");

// Load products from backend
fetch("/api/products")
  .then(res => res.json())
  .then(products => {
    products.forEach(p => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML = `
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <p>₹${p.price}</p>
        <button data-id="${p.id}">Add to Cart</button>
      `;
      productsDiv.appendChild(card);
    });

    // Attach click listeners to "Add to Cart" buttons
    productsDiv.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") {
        const id = parseInt(e.target.getAttribute("data-id"));
        const product = products.find(pr => pr.id === id);
        addToCart(product);
      }
    });
  });

// Add product to cart (in memory only)
function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
}

// Show cart items
function renderCart() {
  cartDiv.innerHTML = "";
  let totalItems = 0;
  let totalAmount = 0;

  cart.forEach(item => {
    totalItems += item.qty;
    totalAmount += item.qty * item.price;
    const row = document.createElement("div");
    row.textContent = `${item.name} x ${item.qty} = ₹${item.qty * item.price}`;
    cartDiv.appendChild(row);
  });

  if (cart.length === 0) {
    cartDiv.textContent = "Cart is empty.";
  }

  cartCountSpan.textContent = totalItems;
}

// Fake place order
placeOrderBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    orderMessageP.textContent = "Cart is empty. Add some products.";
    return;
  }
  orderMessageP.textContent = "Order placed successfully! (demo only)";
  cart = [];
  renderCart();
});
