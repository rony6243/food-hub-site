// ===============================
// INITIAL LOAD
// ===============================
document.addEventListener("DOMContentLoaded", () => {
    renderHome();
    updateCartBadge();
    loadTheme();
});

// ===============================
// CART BADGE COUNTER
// ===============================
function updateCartBadge() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let totalQty = 0;
    cart.forEach(item => totalQty += item.qty);

    const badge = document.getElementById("cartCount");
    if (badge) badge.innerText = totalQty;
}

// ===============================
// ADD TO CART + ANIMATION
// ===============================
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name, price, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartBadge();

    // Remove old animation---------------------------------------------------
    document.querySelectorAll('.add-to-cart-animation').forEach(el => el.remove());

    const animationElement = document.createElement('div');
    animationElement.className = 'add-to-cart-animation';
    animationElement.innerHTML = "❤️‍🔥";
    document.body.appendChild(animationElement);

    const itemBtn = document.querySelector(`button[onclick="addToCart('${name}', ${price})"]`);
    if (!itemBtn) return;

    const rect = itemBtn.getBoundingClientRect();
    animationElement.style.position = "absolute";
    animationElement.style.left = rect.left + "px";
    animationElement.style.top = rect.top + "px";
    animationElement.style.fontSize = "120px";
    animationElement.style.transition = "all 1.8s ease";
    animationElement.style.zIndex = "9999";

    const cartIcon = document.querySelector(".cart-wrapper");
    if (cartIcon) {
        const cartRect = cartIcon.getBoundingClientRect();

        setTimeout(() => {
            animationElement.style.left = cartRect.left + "px";
            animationElement.style.top = cartRect.top + "px";
            animationElement.style.opacity = "0";
            animationElement.style.transform = "scale(0.3)";
            cartIcon.classList.add("cart-bounce");
        }, 50);

        setTimeout(() => {
            cartIcon.classList.remove("cart-bounce");
        }, 500);
    }

    setTimeout(() => animationElement.remove(), 1000);
}

// ===============================------------------------------
// RENDER HOME
// ===============================------------------------------
function renderHome() {
    document.querySelectorAll('.add-to-cart-animation').forEach(el => el.remove());

    document.getElementById("homePage").style.display = "grid";
    document.getElementById("detailsPage").style.display = "none";
    document.getElementById("cartPage").style.display = "none";
}

// ===============================
// RENDER CART
// ===============================
function renderCart() {
    document.querySelectorAll('.add-to-cart-animation').forEach(el => el.remove());

    const cartPage = document.getElementById("cartPage");
    document.getElementById("homePage").style.display = "none";
    document.getElementById("detailsPage").style.display = "none";
    cartPage.style.display = "block";

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let html = "<h2>Your Cart</h2>";
    let total = 0;

    if (cart.length === 0) {
        html += "<p>Your cart is empty.</p>";
    } else {
        cart.forEach(item => {
            html += `
                <div class="cart-item">
                    <span>${item.name} (Qty: ${item.qty})</span>
                    <span>৳${item.price * item.qty}</span>
                    <button onclick="removeFromCart('${item.name}')">Remove</button>
                </div>
            `;
            total += item.price * item.qty;
        });

        html += `<h3>Total: ৳${total}</h3>`;
        html += `<button onclick="checkout()">Checkout</button>`;
    }

    cartPage.innerHTML = html;
}

// ===============================
// REMOVE FROM CART
// ===============================
function removeFromCart(name) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item.name !== name);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
    updateCartBadge();
}

// ===============================
// CHECKOUT
// ===============================
function checkout() {
    alert("🎉 Order Placed Successfully!");
    localStorage.removeItem("cart");
    renderCart();
    updateCartBadge();
}

// ===============================
// VIEW DETAILS
// ===============================
function viewDetails(name, price, img) {
    document.getElementById("homePage").style.display = "none";
    document.getElementById("cartPage").style.display = "none";

    const detailsPage = document.getElementById("detailsPage");
    detailsPage.style.display = "flex";

    detailsPage.innerHTML = `
        <img src="${img}" style="max-width:300px">
        <h2>${name}</h2>
        <p>৳${price}</p>
        
        <button onclick="addToCart('${name}', ${price})">Add to Cart</button>
        <button onclick="addToWishlist('${name}')">❤️ Wishlist</button>
        <button onclick="renderHome()">Back</button>
    `;
}

// ===============================
// WISHLIST
// ===============================
function addToWishlist(name) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    if (!wishlist.includes(name)) {
        wishlist.push(name);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        alert("Added to Wishlist ❤️");
    } else {
        alert("Already in Wishlist");
    }
}

// ===============================
// SEARCH SYSTEM
// ===============================
const searchInput = document.getElementById("searchInput");
if (searchInput) {
    searchInput.addEventListener("keyup", function () {
        let value = this.value.toLowerCase();
        let cards = document.querySelectorAll(".card");

        cards.forEach(card => {
            let title = card.querySelector("h3").innerText.toLowerCase();
            card.style.display = title.includes(value) ? "block" : "none";
        });
    });
}

// ===============================
// LIGHT / DARK MODE
// ===============================
function loadTheme() {
    const themeToggle = document.getElementById("themeToggle");
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        if (themeToggle) themeToggle.innerText = "☀️";
    } else {
        document.body.classList.remove("dark");
        if (themeToggle) themeToggle.innerText = "🌙";
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark");
            if (document.body.classList.contains("dark")) {
                themeToggle.innerText = "☀️";
                localStorage.setItem("theme", "dark");
            } else {
                themeToggle.innerText = "🌙";
                localStorage.setItem("theme", "light");
            }
        });
    }
}

// ===============================
// NAVIGATION LINKS
// ===============================
const homeLink = document.getElementById("homeLink");
const cartLink = document.getElementById("cartLink");

if (homeLink) homeLink.addEventListener("click", e => { e.preventDefault(); renderHome(); });
if (cartLink) cartLink.addEventListener("click", e => { e.preventDefault(); renderCart(); });






