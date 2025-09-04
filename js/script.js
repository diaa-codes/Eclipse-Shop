// ---------------- Register ----------------
if (document.getElementById("registerForm")) {
  document.getElementById("registerForm").addEventListener("submit", function(e){
    e.preventDefault();

    const user = {
      firstName: document.getElementById("firstName").value,
      lastName: document.getElementById("lastName").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    };

    localStorage.setItem("user", JSON.stringify(user));
    window.location.href = "login.html";
  });
}

// ---------------- Login ----------------
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const user = JSON.parse(localStorage.getItem("user"));

    if(user && user.email === email && user.password === password){
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("firstName", user.firstName);
      window.location.href = "index.html";
    } else {
      alert("Invalid email or password");
    }
  });
}

// ---------------- Navbar ----------------
function renderNavbar(){
  const navActions = document.getElementById("nav-actions");
  const loggedIn = localStorage.getItem("loggedIn");
  const firstName = localStorage.getItem("firstName");

  if(!navActions) return;

  if(loggedIn === "true"){
    navActions.innerHTML = `
      <span class="me-3">Hello, ${firstName}</span>
      <a href="javascript:void(0)" id="miniCartToggle" class="btn btn-outline-dark btn-sm me-2">
        <i class="fa fa-shopping-cart"></i> <span id="cartCount">0</span>
      </a>

      <button id="logoutBtn" class="btn btn-danger btn-sm">Logout</button>
    `;

    document.getElementById("logoutBtn").addEventListener("click", function(){
      localStorage.removeItem("loggedIn");
      localStorage.removeItem("firstName");
      window.location.href = "index.html";
    });
  } else {
    navActions.innerHTML = `
      <a href="login.html" class="btn btn-outline-primary btn-sm">Login</a>
      <a href="register.html" class="btn btn-primary btn-sm ms-2">Register</a>
    `;
  }
}
renderNavbar();

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}
function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const el = document.getElementById("cartCount");
  if (el) el.textContent = count;
}
function updateTotalPrice() {
  const cart = getCart();
  let total = 0;
  cart.forEach(item => {
    total += item.price * (item.quantity || 1);
  });
  const totalPriceEl = document.getElementById("totalPrice");
  if (totalPriceEl) totalPriceEl.textContent = total.toFixed(2);
}

// ---------------- Products Page ----------------
const products = document.querySelectorAll(".product-card");

products.forEach(card => {
  const addToCartBtn = card.querySelector("button");
  const wishlistIcon = card.querySelector(".wishlist");

  if (addToCartBtn) {
    const title = card.querySelector(".card-title").textContent;
    let cart = getCart();
    let existing = cart.find(p => p.title === title);

    if (existing) {
      addToCartBtn.textContent = "Remove from cart";
      addToCartBtn.classList.remove("btn-primary");
      addToCartBtn.classList.add("btn-danger");
    } else {
      addToCartBtn.textContent = "Add to cart";
      addToCartBtn.classList.remove("btn-danger");
      addToCartBtn.classList.add("btn-primary");
    }

    addToCartBtn.addEventListener("click", function () {
      if (localStorage.getItem("loggedIn") !== "true") {
        window.location.href = "login.html";
        return;
      }

      let cart = getCart();
      let existingIndex = cart.findIndex(p => p.title === title);

      if (existingIndex > -1) {
        cart.splice(existingIndex, 1);
        saveCart(cart);
        updateCartCount();

        addToCartBtn.textContent = "Add to cart";
        addToCartBtn.classList.remove("btn-danger");
        addToCartBtn.classList.add("btn-primary");
      } else {
        const product = {
          title,
          price: parseFloat(card.querySelector("p.mb-1").textContent.replace("Price: $", "")),
          img: card.querySelector("img").src,
          quantity: 1
        };

        cart.push(product);
        saveCart(cart);
        updateCartCount();

        addToCartBtn.textContent = "Remove from cart";
        addToCartBtn.classList.remove("btn-primary");
        addToCartBtn.classList.add("btn-danger");
      }
    });
  }

  if(wishlistIcon){
    wishlistIcon.addEventListener("click", function(){
      if(localStorage.getItem("loggedIn") !== "true"){
        window.location.href = "login.html";
        return;
      }

      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
      const product = {
        title: card.querySelector(".card-title").textContent,
        img: card.querySelector("img").src
      };

      const existing = wishlist.findIndex(item => item.title === product.title);
      if (existing > -1) {
        wishlist.splice(existing, 1);
        wishlistIcon.classList.remove("text-danger");
      } else {
        wishlist.push(product);
        wishlistIcon.classList.add("text-danger");
      }

      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    });
  }
});

// ---------------- Display Cart ----------------
function displayCart(){
  const cartItems = document.getElementById("cartItems");
  if(!cartItems) return;

  const cart = getCart();
  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    const card = document.createElement("div");
    card.classList.add("col-md-4");
    card.innerHTML = `
      <div class="card p-3">
        <img src="${item.img}" class="card-img-top" alt="${item.title}">
        <div class="card-body text-center">
          <h5 class="card-title">${item.title}</h5>
          <p class="mb-1">Price: $${item.price}</p>
          <div class="d-flex justify-content-center align-items-center mb-2">
            <button class="btn btn-outline-secondary btn-sm decrease" data-index="${index}">-</button>
            <span class="mx-2 quantity">${item.quantity || 1}</span>
            <button class="btn btn-outline-secondary btn-sm increase" data-index="${index}">+</button>
          </div>
          <button class="btn btn-danger btn-sm remove-cart" data-index="${index}">Remove</button>
        </div>
      </div>
    `;
    cartItems.appendChild(card);
  });

  document.querySelectorAll(".remove-cart").forEach(btn => {
    btn.addEventListener("click", function(){
      let cart = getCart();
      cart.splice(this.dataset.index, 1);
      saveCart(cart);
      displayCart();
      updateCartCount();
    });
  });

  document.querySelectorAll(".decrease").forEach(btn => {
    btn.addEventListener("click", function(){
      let cart = getCart();
      let idx = this.dataset.index;
      if(cart[idx].quantity > 1){
        cart[idx].quantity -= 1;
      }
      saveCart(cart);
      displayCart();
      updateCartCount();
    });
  });

  document.querySelectorAll(".increase").forEach(btn => {
    btn.addEventListener("click", function(){
      let cart = getCart();
      let idx = this.dataset.index;
      cart[idx].quantity += 1;
      saveCart(cart);
      displayCart();
      updateCartCount();
    });
  });

  updateTotalPrice();
}

// ---------------- Display Wishlist ----------------
function displayWishlist(){
  const wishlistItems = document.getElementById("wishlistItems");
  if(!wishlistItems) return;

  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  wishlistItems.innerHTML = "";

  wishlist.forEach((item, index) => {
    wishlistItems.innerHTML += `
      <div class="col-md-4">
        <div class="card">
          <img src="${item.img}" class="card-img-top" alt="${item.title}">
          <div class="card-body text-center">
            <h5 class="card-title">${item.title}</h5>
            <button class="btn btn-danger btn-sm remove-wishlist" data-index="${index}">Remove</button>
          </div>
        </div>
      </div>
    `;
  });

  document.querySelectorAll(".remove-wishlist").forEach(btn => {
    btn.addEventListener("click", function(){
      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
      wishlist.splice(this.dataset.index, 1);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      displayWishlist();
    });
  });
}

// ---------------- Order Now Button ----------------
const orderNowBtn = document.getElementById("orderNowBtn");
if(orderNowBtn){
  orderNowBtn.addEventListener("click", function(){
    window.location.href = "payment.html";
  });
}

// ---------------- Live Search & Filter ----------------
const searchSelect = document.querySelector("select.form-select");
const searchInput = document.querySelector("input.form-control");

if (searchSelect && searchInput) {
  searchInput.addEventListener("input", function () {
    const mode = searchSelect.value;
    const keyword = searchInput.value.trim().toLowerCase();
    const allProducts = document.querySelectorAll(".product-card");

    allProducts.forEach(card => {
      const title = card.querySelector(".card-title").textContent.toLowerCase();
      const category = card.querySelector(".text-muted").textContent.toLowerCase();

      let show = false;

      if (mode === "0") {
        show = title.includes(keyword);
      } else if (mode === "1") {
        show = category.includes(keyword);
      }

      card.parentElement.style.display = show || keyword === "" ? "block" : "none";
    });
  });
}

const miniCart = document.getElementById("miniCart");

document.addEventListener("click", function(e){
  if(e.target.closest("#miniCartToggle")){
    miniCart.style.display = miniCart.style.display === "block" ? "none" : "block";
    displayMiniCart();
  } 
  else if(!miniCart.contains(e.target) && !e.target.closest("#miniCartToggle")){
    miniCart.style.display = "none";
  }
});


function displayMiniCart(){
  const miniCartItems = document.getElementById("miniCartItems");
  if(!miniCartItems) return;

  const cart = getCart();
  miniCartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * (item.quantity || 1);

    miniCartItems.innerHTML += `
      <div class="d-flex align-items-center justify-content-between border-bottom pb-2 mb-2">
        <img src="${item.img}" width="40" height="40" class="rounded me-2" alt="${item.title}">
        <div class="flex-grow-1">
          <h6 class="mb-0">${item.title}</h6>
          <small>$${item.price}</small>
        </div>
        <div class="d-flex align-items-center">
          <button class="btn btn-sm btn-outline-secondary decrease" data-index="${index}">-</button>
          <span class="mx-2">${item.quantity || 1}</span>
          <button class="btn btn-sm btn-outline-secondary increase" data-index="${index}">+</button>
        </div>
      </div>
    `;
  });

  document.getElementById("miniCartTotal").textContent = total.toFixed(2);

  document.querySelectorAll("#miniCart .increase").forEach(btn => {
    btn.addEventListener("click", function(e){
      e.stopPropagation();
      let cart = getCart();
      cart[this.dataset.index].quantity += 1;
      saveCart(cart);
      displayMiniCart();
      updateCartCount();
    });
  });

  document.querySelectorAll("#miniCart .decrease").forEach(btn => {
    btn.addEventListener("click", function(e){
      e.stopPropagation();
      let cart = getCart();
      if(cart[this.dataset.index].quantity > 1){
        cart[this.dataset.index].quantity -= 1;
      }
      saveCart(cart);
      displayMiniCart();
      updateCartCount();
    });
  });
}

window.addEventListener("DOMContentLoaded", () => {
  displayCart();
  displayWishlist();
  updateTotalPrice();
  updateCartCount();
});
