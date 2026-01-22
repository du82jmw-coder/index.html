// =======================
// تهيئة السلة
// =======================
let cart = [];

// تحميل السلة من LocalStorage
if (localStorage.getItem("cart")) {
    cart = JSON.parse(localStorage.getItem("cart"));
}

// =======================
// إضافة منتج للسلة
// =======================
function addToCart(name, price) {
    cart.push({ name: name, price: price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("✔️ تمت إضافة المنتج إلى السلة");
}

// =======================
// تحميل السلة في صفحة cart.html
// =======================
document.addEventListener("DOMContentLoaded", function () {

    const cartItems = document.getElementById("cartItems");
    const totalEl = document.getElementById("total");
    const whatsappBtn = document.getElementById("whatsappOrder");

    if (!cartItems) return;

    let total = 0;
    cartItems.innerHTML = "";

    cart.forEach(function (item) {
        cartItems.innerHTML += <p>${item.name} - ${item.price} د.ع</p>;
        total += item.price;
    });

    totalEl.textContent = "المجموع الكلي: " + total + " د.ع";

    let message = "طلب جديد من مهند ستور:%0A%0A";
    cart.forEach(function (item) {
        message += "- " + item.name + " | " + item.price + " د.ع%0A";
    });
    message += "%0Aالمجموع: " + total + " د.ع";

    whatsappBtn.href = "https://wa.me/964XXXXXXXXX?text=" + message;
});

// =======================
// فلترة المنتجات
// =======================
function filterShoes(type) {
    const cards = document.querySelectorAll(".card");

    cards.forEach(function (card) {
        if (type === "all" || card.classList.contains(type)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}