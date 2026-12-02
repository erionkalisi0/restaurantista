let currentIndex = 0;      // first visible item in the window
let selectedIndex = 0;     // currently selected food
const visibleItemsCount = 3;
let currentFoodPrice = 0;
let currentQuantity = 1;
let foodData = [];

async function fetchData() {
    try {
        const response = await fetch("js/foods.json");
        const data = await response.json();

        foodData = data.categories["Lunch"];
        console.log("Items in carousel:", foodData.length);

        renderFoodCarousel(foodData);
        selectFood(0);
    } catch (error) {
        console.error("Error loading food data:", error);
    }
}

function renderFoodCarousel(foods) {
    const foodItemsContainer = document.querySelector(".food-items");
    foodItemsContainer.innerHTML = "";

    foods.forEach((food, index) => {
        const foodItem = document.createElement("div");
        foodItem.classList.add("food-item");

        foodItem.innerHTML = `
            <img src="${food.image}" width="100px" alt="${food.name}">
            <p>
                ${food.name} <br>
                <span class="item-price">
                    <span class="valute">$</span> ${food.price}
                </span>
            </p>
        `;

        foodItem.addEventListener("click", () => selectFood(index));

        foodItemsContainer.appendChild(foodItem);
    });
}

// Select a food: updates hero, price, highlight and visible window
function selectFood(index) {
    if (!foodData.length) return;

    selectedIndex = index;
    const food = foodData[selectedIndex];

    updateHeroImage(food);

    currentFoodPrice = Number(food.price);
    currentQuantity = 1;
    updateQuantity(currentQuantity);

    document.querySelectorAll(".food-item").forEach((item, i) => {
        item.classList.toggle("selected", i === selectedIndex);
    });

    scrollToSelected();
}
function scrollToSelected() {
    const container = document.querySelector(".food-items");
    const item = container.querySelectorAll(".food-item")[selectedIndex];
    if (!item) return;

    const c = container.getBoundingClientRect();
    const r = item.getBoundingClientRect();

    // put the selected item fully in view, with the previous one peeking out half
    const target = container.scrollLeft + (r.left - c.left) - item.offsetWidth / 2;

    container.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
}

function updateTotalPrice() {
    const totalPriceElement = document.querySelector(".order-info-total .price");
    const total = currentFoodPrice * currentQuantity;
    totalPriceElement.textContent = `$${total.toFixed(2)}`;
}

function updateQuantity(newQuantity) {
    currentQuantity = newQuantity;

    const quantityElement = document.getElementById("quantity");
    if (quantityElement) {
        quantityElement.textContent = currentQuantity;
    }

    updateTotalPrice();
}

function updateHeroImage(food) {
    const heroImage = document.querySelector(".hero-main-image");
    const foodTitle = document.querySelector(".food-title p:first-of-type");
    const foodRating = document.querySelector(".food-title p:last-of-type");
    const preparationTime = document.querySelector(".prepare-time");

    heroImage.src = food.image;
    heroImage.alt = food.name;
    foodTitle.textContent = food.name;
    foodRating.innerHTML = `<i class="fa-solid fa-star"></i><span id="rating">${food.rating}</span>`;
    preparationTime.innerHTML = `<i class="fa-regular fa-clock"></i>${food.preparationTime}`;
}

function setupArrowNavigation() {
    const leftArrow = document.querySelector(".left-arrow");
    const rightArrow = document.querySelector(".right-arrow");

    leftArrow.type = "button";
    rightArrow.type = "button";

    leftArrow.addEventListener("click", (event) => {
        event.preventDefault();
        if (!foodData.length) return;
        const prev = selectedIndex > 0 ? selectedIndex - 1 : foodData.length - 1;
        selectFood(prev);
    });

    rightArrow.addEventListener("click", (event) => {
        event.preventDefault();
        if (!foodData.length) return;
        const next = selectedIndex < foodData.length - 1 ? selectedIndex + 1 : 0;
        selectFood(next);
    });
}

function updateVisibleItems() {
    const count = getVisibleCount();

    // keep the window valid if the screen size changed
    const maxIndex = Math.max(0, foodData.length - count);
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (selectedIndex >= currentIndex + count) {
        currentIndex = selectedIndex - count + 1;
    }

    document.querySelectorAll(".food-item").forEach((item, index) => {
        const isVisible = index >= currentIndex && index < currentIndex + count;
        item.style.display = isVisible ? "" : "none";
    });
}

function setupAddToCart() {
    document.querySelector(".add-to-cart").addEventListener("click", () => {
        addToCart({
            name: document.querySelector(".food-title p:first-of-type").textContent,
            price: currentFoodPrice,
            image: document.querySelector(".hero-main-image").src,
        });
    });
}

function addToCart(selectedFood) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItemIndex = cart.findIndex(
        (item) => item.name === selectedFood.name
    );

    if (existingItemIndex !== -1) {
        cart[existingItemIndex].quantity += currentQuantity;
    } else {
        cart.push({
            name: selectedFood.name,
            price: selectedFood.price,
            image: selectedFood.image,
            quantity: currentQuantity,
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartBadge();

    Toastify({
        text: `${selectedFood.name} added to the cart!`,
        duration: 3000,
        close: true,
        gravity: "bottom",
        position: "center",
        backgroundColor: "#ff7a00",
        stopOnFocus: true,
    }).showToast();
}

function updateCartBadge() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    document.getElementById("cart-badge").textContent = cart.length;
}

document.addEventListener("DOMContentLoaded", () => {
    setupArrowNavigation(); // always runs, even if foods.json fails

    document.getElementById("increase").addEventListener("click", () => {
        updateQuantity(currentQuantity + 1);
    });

    document.getElementById("decrease").addEventListener("click", () => {
        if (currentQuantity > 1) {
            updateQuantity(currentQuantity - 1);
        }
    });

    setupAddToCart();
    fetchData();
    updateCartBadge();
});