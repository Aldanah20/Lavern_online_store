const addToCartButtons = document.querySelectorAll(".btn-animate");
const cartBody = document.querySelector(".offcanvas-body");
const favorites = document.querySelectorAll(".favorites");
let favoritesList = document.querySelector(".favorites-list");

let cartItems = [];
let favoritesItems = [];


addToCartButtons.forEach(button => {
  button.addEventListener("click", e => {
    e.preventDefault();

    const card = button.closest(".card");
    const title = card.querySelector(".card-title").innerText;
    const price = card.querySelector(".card-text-p").innerText;
    const imgSrc = card.querySelector("img").src;

    addItem(title, price, imgSrc);
  });
});


function addItem(title, price, imgSrc) {
  const existingItem = cartItems.find(item => item.title === title);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cartItems.push({ title, price, imgSrc, quantity: 1 });
  }

  updateCart();
}


function updateCart() {
  if (cartItems.length === 0) {
    cartBody.innerHTML = "<p class='text-center text-muted'>Your bag is empty.</p>";
    document.getElementById("count").innerText = 0;
    localStorage.removeItem('cart');
    return;
  }

  
  cartBody.innerHTML = cartItems.map((item, index) => {
    const numericPrice = parseFloat(item.price.replace(/[^0-9\.]/g, ""));
    const totalPrice = (numericPrice * item.quantity).toFixed(2);

    return `
      <div class="d-flex align-items-center justify-content-between border-bottom pb-2 mb-2" data-index="${index}">
        <div class="d-flex align-items-center">
          <img src="${item.imgSrc}" alt="${item.title}" width="50" height="50" class="rounded me-2">
          <div>
            <h6 class="mb-0">${item.title}</h6>
            <small class="text-muted">${totalPrice} SR</small>
            <div class="d-flex align-items-center mt-1">
              <button class="btn btn-sm btn-outline-secondary decrease">-</button>
              <span class="mx-2 quantity">${item.quantity}</span>
              <button class="btn btn-sm btn-outline-secondary increase">+</button>
            </div>
          </div>
        </div>
        <button class="btn btn-sm btn-outline-danger remove-item">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    `;
  }).join("");

  
  const totalAmount = cartItems.reduce((sum, item) => {
    const numericPrice = parseFloat(item.price.replace(/[^0-9\.]/g, ""));
    return sum + numericPrice * item.quantity;
  }, 0).toFixed(2);

  
  cartBody.innerHTML += `
    <div class="d-flex justify-content-between mt-3 p-2 border-top ">
      <strong>Total:</strong>
      <strong>${totalAmount} SR</strong>
    </div>
  `;

 
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("count").innerText = totalCount;

 
  localStorage.setItem("cart", JSON.stringify(cartItems));
}


cartBody.addEventListener("click", function (e) {
  const parent = e.target.closest("[data-index]");
  if (!parent) return;

  const index = parseInt(parent.dataset.index);

  if (e.target.classList.contains("increase")) {
    cartItems[index].quantity += 1;
    updateCart();
  }

  if (e.target.classList.contains("decrease")) {
    if (cartItems[index].quantity > 1) {
      cartItems[index].quantity -= 1;
    } else {
      cartItems.splice(index, 1);
    }
    updateCart();
  }

  if (e.target.closest(".remove-item")) {
    cartItems.splice(index, 1);
    updateCart();
  }
});


window.addEventListener("DOMContentLoaded", () => {
  const savedCart = JSON.parse(localStorage.getItem("cart"));
  if (savedCart && savedCart.length > 0) {
    cartItems = savedCart;
    updateCart();
  }
});


favorites.forEach(fav => {
  fav.addEventListener("click", e => {
    e.preventDefault();

    const card = fav.closest(".card");
    if (!card) return;

    const title = card.querySelector(".card-title")?.innerText;
    const price = card.querySelector(".card-text-p")?.innerText;
    const imgSrc = card.querySelector("img")?.src;

    if (!title || !price || !imgSrc) return;

    let item = favoritesItems.find(i => i.title === title);
    if (item) {
      item.quantity += 1;
    } else {
      item = { title, price, imgSrc, quantity: 1 };
      favoritesItems.push(item);
    }

    const counter = card.querySelector(".favorites-counter");
    if (counter) counter.innerText = item.quantity;

    updateFavorites();
    fav.style.color = "red";
  });
});




function updateFavorites() {
  const favoritesList = document.querySelector(".favorites-list");
  favoritesList.innerHTML = "";

  
  const totalFavorites = favoritesItems.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("favorites-count").innerText = totalFavorites;

  favoritesItems.forEach((item, index) => {
    const div = document.createElement("div");
    div.classList.add("favorite-item", "d-flex", "align-items-center", "justify-content-between", "border-bottom", "pb-2", "mb-2");
    div.dataset.index = index;
    div.innerHTML = `
      <div class="d-flex align-items-center">
        <img src="${item.imgSrc}" width="50" class="me-2 rounded">
        <div>
          <h6 class="mb-0">${item.title}</h6>
          <small class="text-muted">${item.price} x ${item.quantity}</small>
        </div>
      </div>
      <button class="btn btn-sm btn-outline-danger remove-favorite">
        <i class="bi bi-trash"></i>
      </button>
    `;
    favoritesList.appendChild(div);
  });

  
  const removeButtons = document.querySelectorAll(".remove-favorite");
  removeButtons.forEach(btn => {
    btn.addEventListener("click", e => {
      const parent = btn.closest("[data-index]");
      const index = parseInt(parent.dataset.index);
      favoritesItems.splice(index, 1); 
      updateFavorites(); 
    });
  });
}



