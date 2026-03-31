let allProducts = [];
let cart = [];
let wishlist = [];

/* FETCH PRODUCTS */

async function fetchProducts() {
  const res = await fetch("https://fakestoreapi.com/products");
  const data = await res.json();
  allProducts = data;
  displayProducts(data);
}

/* DISPLAY PRODUCTS */

function displayProducts(data) {

  const container = document.getElementById("products");
  container.innerHTML = "";

  data.forEach(p => {

    container.innerHTML += `
    <div class="card">

      <div class="card-icons">
        <span onclick="addToWishlist(${p.id})">❤️</span>
        <span onclick="addToCart(${p.id})">🛒</span>
      </div>

      <img src="${p.image}">

      <h4>${p.title.substring(0,40)}...</h4>

      <p class="price">$${p.price}</p>

      <p>⭐ ${p.rating.rate}</p>

      <button onclick="addToCart(${p.id})">Add to Cart</button>

    </div>
    `;

  });

}

/* FILTER SYSTEM */

function applyFilters() {

  let filtered = [...allProducts];

  /* CATEGORY */

  const selected = [...document.querySelectorAll('.cat:checked')]
    .map(c => c.value);

  if (selected.length && !selected.includes("all")) {
    filtered = filtered.filter(p => selected.includes(p.category));
  }

  /* PRICE */

  const maxPrice = document.getElementById("priceRange").value;
  filtered = filtered.filter(p => p.price <= maxPrice);

  /* SORT */

  const sort = document.querySelector('input[name="sort"]:checked')?.value;

  if (sort === "low") filtered.sort((a,b)=>a.price-b.price);
  if (sort === "high") filtered.sort((a,b)=>b.price-a.price);
  if (sort === "rating") filtered.sort((a,b)=>b.rating.rate-a.rating.rate);

  /* SEARCH */

  const search = document.getElementById("search").value.toLowerCase();

  if (search) {
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(search)
    );
  }

  displayProducts(filtered);

}

/* EVENTS */

document.querySelectorAll('.cat').forEach(el =>
  el.addEventListener("change", applyFilters)
);

document.querySelectorAll('input[name="sort"]').forEach(el =>
  el.addEventListener("change", applyFilters)
);

document.getElementById("priceRange").addEventListener("input", e => {

  document.getElementById("priceValue").innerText =
    `$0 - $${e.target.value}`;

  applyFilters();

});

document.getElementById("search").addEventListener("input", applyFilters);

/* CART SYSTEM */

function addToCart(id){

  const product = allProducts.find(p => p.id === id);

  cart.push(product);

  document.getElementById("cartCount").innerText = cart.length;

  renderCart();

}

/* WISHLIST SYSTEM */

function addToWishlist(id){

  const product = allProducts.find(p => p.id === id);

  wishlist.push(product);

  document.getElementById("wishlistCount").innerText = wishlist.length;

  renderWishlist();

}

/* RENDER CART */

function renderCart(){

  const container = document.getElementById("cartItems");

  container.innerHTML = "";

  cart.forEach((item,index)=>{

    container.innerHTML += `

    <div class="drawer-item">

      <img src="${item.image}">

      <div>
        <p>${item.title.substring(0,25)}</p>
        <p>$${item.price}</p>
      </div>

      <button class="remove-btn" onclick="removeCart(${index})">X</button>

    </div>

    `;

  });

}

/* RENDER WISHLIST */

function renderWishlist(){

  const container = document.getElementById("wishlistItems");

  container.innerHTML = "";

  wishlist.forEach((item,index)=>{

    container.innerHTML += `

    <div class="drawer-item">

      <img src="${item.image}">

      <div>
        <p>${item.title.substring(0,25)}</p>
        <p>$${item.price}</p>
      </div>

      <button class="remove-btn" onclick="removeWishlist(${index})">X</button>

    </div>

    `;

  });

}

/* REMOVE CART ITEM */

function removeCart(index){

  cart.splice(index,1);

  document.getElementById("cartCount").innerText = cart.length;

  renderCart();

}

/* REMOVE WISHLIST ITEM */

function removeWishlist(index){

  wishlist.splice(index,1);

  document.getElementById("wishlistCount").innerText = wishlist.length;

  renderWishlist();

}

/* DRAWERS */

function openCart(){

  document.getElementById("cartDrawer").classList.add("active");

  renderCart();

}

function closeCart(){

  document.getElementById("cartDrawer").classList.remove("active");

}

function openWishlist(){

  document.getElementById("wishlistDrawer").classList.add("active");

  renderWishlist();

}

function closeWishlist(){

  document.getElementById("wishlistDrawer").classList.remove("active");

}

/* INIT */

fetchProducts();