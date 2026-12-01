
// PRINTSPACE.KZ — WEBSITE FUNCTIONS

let cart = [];
let currentLanguage = "kk";

// ADD PRODUCT TO CART
function addToCart(product) {
    cart.push(product);
    updateCart();

    alert(
        currentLanguage === "kk"
        ? product + " себетке қосылды!"
        : product + " добавлен в корзину!"
    );
}

// UPDATE CART COUNT
function updateCart() {
    document.getElementById("cart-count").textContent = cart.length;
}

// SHOW CART
document.getElementById("cart").addEventListener("click", function() {

    if (cart.length === 0) {
        alert(
            currentLanguage === "kk"
            ? "Себетіңіз әзірше бос."
            : "Ваша корзина пока пуста."
        );
        return;
    }

    let message = currentLanguage === "kk"
        ? "Сіздің тапсырыстарыңыз:\n\n"
        : "Ваши заказы:\n\n";

    cart.forEach((item, index) => {
        message += (index + 1) + ". " + item + "\n";
    });

    message += currentLanguage === "kk"
        ? "\nТапсырысты рәсімдеу үшін бізбен байланысыңыз."
        : "\nСвяжитесь с нами для оформления заказа.";

    alert(message);
});

// LANGUAGE SWITCH
document.getElementById("language").addEventListener("click", function() {

    currentLanguage = currentLanguage === "kk" ? "ru" : "kk";

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-kk]").forEach(element => {

        element.textContent =
            element.getAttribute("data-" + currentLanguage);

    });

    this.textContent = currentLanguage === "kk" ? "RU" : "KZ";
});

// INITIAL CART
updateCart();

console.log("PRINTSPACE.KZ website is ready!");
