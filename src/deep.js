// Sample product data
const products = [
  {
    id: 1,
    title: "Men's Casual Shirt",
    price: 29.99,
    category: "men",
    image: "https://via.placeholder.com/300x400?text=Men's+Shirt",
  },
  {
    id: 2,
    title: "Women's Summer Dress",
    price: 39.99,
    category: "women",
    image: "https://via.placeholder.com/300x400?text=Women's+Dress",
  },
  {
    id: 3,
    title: "Kids' T-Shirt",
    price: 14.99,
    category: "kids",
    image: "https://via.placeholder.com/300x400?text=Kids+T-Shirt",
  },
  {
    id: 4,
    title: "Men's Jeans",
    price: 49.99,
    category: "men",
    image: "https://via.placeholder.com/300x400?text=Men's+Jeans",
  },
  {
    id: 5,
    title: "Women's Blouse",
    price: 24.99,
    category: "women",
    image: "https://via.placeholder.com/300x400?text=Women's+Blouse",
  },
  {
    id: 6,
    title: "Kids' Hoodie",
    price: 19.99,
    category: "kids",
    image: "https://via.placeholder.com/300x400?text=Kids+Hoodie",
  },
];

// Shopping cart
let cart = [];

// DOM elements
const productGrid = document.getElementById("product-grid");
const cartCount = document.querySelector(".cart-count");

// Display products
function displayProducts(productsToDisplay) {
  productGrid.innerHTML = "";

  productsToDisplay.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";

    productCard.innerHTML = `
            <img src="${product.image}" alt="${
      product.title
    }" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="add-to-cart" onclick="addToCart(${
                  product.id
                })">Add to Cart</button>
            </div>
        `;

    productGrid.appendChild(productCard);
  });
}

// Filter products by category
function filterProducts(category) {
  if (category === "all") {
    displayProducts(products);
  } else {
    const filteredProducts = products.filter(
      (product) => product.category === category
    );
    displayProducts(filteredProducts);
  }
}

// Add to cart function
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (product) {
    cart.push(product);
    updateCartCount();
    alert(`${product.title} has been added to your cart!`);
  }
}

// Update cart count
function updateCartCount() {
  cartCount.textContent = cart.length;
}

// Initialize the page
document.addEventListener("DOMContentLoaded", () => {
  displayProducts(products);
  updateCartCount();
});
