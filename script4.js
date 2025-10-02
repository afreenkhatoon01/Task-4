const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 60000, rating: 4.5, img: "https://tse2.mm.bing.net/th/id/OIP.jw-hh-7JWvedyEv-2qekaQHaE3?pid=Api&P=0&h=180" },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000, rating: 4.2, img: "https://tse4.mm.bing.net/th/id/OIP.OctJq06i6wIxTXsGBFIx9AHaHa?pid=Api&P=0&h=180" },
  { id: 3, name: "Sneakers", category: "Fashion", price: 3000, rating: 4.8, img: "https://tse4.mm.bing.net/th/id/OIP.T544Qdf-lY8u-zm_69RyDwAAAA?pid=Api&P=0&h=180" },
  { id: 4, name: "Shirt", category: "Fashion", price: 1200, rating: 4.1, img: "https://i5.walmartimages.com/asr/96eaf332-3851-44b9-8c07-d386495ab0a2_1.bb40bf39fb6ab1fa0406f33c040d07d5.jpeg" },
  { id: 5, name: "Coffee Mug", category: "Home", price: 500, rating: 4.6, img: "https://tse2.mm.bing.net/th/id/OIP.DXa9hUFoYHelHHkFi4_z5wHaHo?pid=Api&P=0&h=180" }
];
const productGrid = document.getElementById("productGrid");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const sortSelect = document.getElementById("sortSelect");
const cartCount = document.getElementById("cartCount");

let cart = [];
function renderProducts(list) {
  productGrid.innerHTML = "";
  if (list.length === 0) {
    productGrid.innerHTML = "<p>No products found.</p>";
    return;
  }

  list.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p class="price">₹${p.price}</p>
      <p>⭐ ${p.rating}</p>
      <button class="btn add-to-cart" data-id="${p.id}">Add to Cart</button>
    `;
    productGrid.appendChild(card);
  });
  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => addToCart(btn.dataset.id));
  });
}
function addToCart(id) {
  const product = products.find(p => p.id == id);
  if (product) {
    cart.push(product);
    cartCount.textContent = cart.length; 
    alert(`${product.name} added to cart!`);
  }
}
function filterProducts() {
  let filtered = [...products];
  const selectedCategory = document.querySelector("input[name='category']:checked")?.value;
  if (selectedCategory) {
    filtered = filtered.filter(p => p.category === selectedCategory);
  }
  const maxPrice = priceRange.value;
  priceValue.textContent = maxPrice;
  filtered = filtered.filter(p => p.price <= maxPrice);

  renderProducts(filtered);
}
function sortProducts(criteria) {
  let sorted = [...products];

  if (criteria === "priceLowHigh") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (criteria === "priceHighLow") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (criteria === "ratingHighLow") {
    sorted.sort((a, b) => b.rating - a.rating);
  }

  renderProducts(sorted);
}
priceRange.addEventListener("input", filterProducts);
document.querySelectorAll("input[name='category']").forEach(el => el.addEventListener("change", filterProducts));
sortSelect.addEventListener("change", e => sortProducts(e.target.value));
renderProducts(products);




