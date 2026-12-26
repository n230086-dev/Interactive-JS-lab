// ======================================
// SPORTS ZONE CANTEEN
// JavaScript - Complete Working Program
// ======================================


// MODULE 1: VARIABLES AND SCOPE

var canteenName = "Sports Zone Canteen";
let cartCount = 0;
const gstRate = 5;

function exploreScope() {
    let message = "Global variable: " + canteenName;

    function innerFunction() {
        let total = 500;
        return " | Lexical scope: " + total;
    }

    if (true) {
        const discountExample = 50;
        message += " | Block scope: " + discountExample;
    }

    document.getElementById("scopeResult").textContent =
        message + innerFunction();

    console.log("var:", canteenName);
    console.log("let:", cartCount);
    console.log("const:", gstRate);
}

document.getElementById("scopeBtn")
    .addEventListener("click", exploreScope);


// MODULE 2: FUNCTIONS

// Function declaration
function declarationExample() {
    document.getElementById("functionResult").textContent =
        "Function Declaration: Welcome to " + canteenName;
}

// Function expression
const expressionExample = function () {
    document.getElementById("functionResult").textContent =
        "Function Expression: Enjoy your food!";
};

// Arrow function
const arrowExample = () => {
    document.getElementById("functionResult").textContent =
        "Arrow Function: GST rate is " + gstRate + "%";
};

// Anonymous function
document.getElementById("anonymousBtn").addEventListener("click",
    function () {
        document.getElementById("functionResult").textContent =
            "Anonymous Function executed successfully!";
    }
);

// IIFE function
function iifeExample() {
    (function () {
        document.getElementById("functionResult").textContent =
            "IIFE: Immediately Invoked Function executed!";
    })();
}

document.getElementById("declarationBtn")
    .addEventListener("click", declarationExample);

document.getElementById("expressionBtn")
    .addEventListener("click", expressionExample);

document.getElementById("arrowBtn")
    .addEventListener("click", arrowExample);

document.getElementById("iifeBtn")
    .addEventListener("click", iifeExample);


// MODULE 3: EVENTS

// Mouse event
document.getElementById("mouseBtn")
    .addEventListener("click", function () {
        alert("Mouse click event triggered!");
    });

// Keyboard event
document.getElementById("keyboardInput")
    .addEventListener("keyup", function () {
        document.getElementById("keyboardResult").textContent =
            "You typed: " + this.value;
    });

// Form event
document.getElementById("sampleForm")
    .addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("studentName").value;

        document.getElementById("formResult").textContent =
            "Welcome, " + name + "!";
    });

// Window event
window.addEventListener("resize", function () {
    document.getElementById("windowResult").textContent =
        "Window size: " + window.innerWidth + " pixels wide.";
});


// MODULE 4: EVENT TRIGGERS

const clickBtn = document.getElementById("clickBtn");
const triggerResult = document.getElementById("triggerResult");

function showClickMessage() {
    triggerResult.textContent = "Click event listener is working!";
}

// addEventListener
clickBtn.addEventListener("click", showClickMessage);

// click() - automatically trigger another button
document.getElementById("autoClickBtn")
    .addEventListener("click", function () {
        clickBtn.click();
        triggerResult.textContent += " Auto click triggered!";
    });

// removeEventListener
document.getElementById("removeBtn")
    .addEventListener("click", function () {
        clickBtn.removeEventListener("click", showClickMessage);
        triggerResult.textContent =
            "Click event listener removed!";
    });

// dispatchEvent
const cartSection = document.getElementById("cart");

cartSection.addEventListener("cartUpdated", function () {
    triggerResult.textContent =
        "Custom cart update event received!";
});

// CustomEvent
document.getElementById("customBtn")
    .addEventListener("click", function () {
        const customEvent = new CustomEvent("orderPlaced", {
            detail: {
                status: "Success",
                message: "Custom order event generated!"
            }
        });

        document.dispatchEvent(customEvent);
    });

document.addEventListener("orderPlaced", function (event) {
    triggerResult.textContent =
        event.detail.message + " Status: " + event.detail.status;
});


// MODULE 5: POPUP BOXES

document.getElementById("alertBtn")
    .addEventListener("click", function () {
        alert("Welcome to Sports Zone Canteen!");
    });

document.getElementById("confirmBtn")
    .addEventListener("click", function () {
        const answer = confirm("Do you want to continue?");

        document.getElementById("popupResult").textContent =
            answer ? "You clicked OK!" : "You clicked Cancel!";
    });

document.getElementById("promptBtn")
    .addEventListener("click", function () {
        const name = prompt("Enter your name:");

        if (name && name.trim() !== "") {
            document.getElementById("popupResult").textContent =
                "Welcome, " + name.trim() + "!";
        } else {
            document.getElementById("popupResult").textContent =
                "No name entered.";
        }
    });


// FOOD MENU AND SHOPPING CART

const foods = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 150 },
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Sandwich", price: 50 },
    { id: 5, name: "Fresh Juice", price: 40 }
];

let cart = [];

const foodList = document.getElementById("foodList");
const cartItems = document.getElementById("cartItems");


// Display food items
function displayFoods(items) {
    foodList.innerHTML = "";

    document.getElementById("noFood").textContent =
        items.length === 0 ? "No food items found." : "";

    items.forEach(function (food) {
        const card = document.createElement("div");
        card.className = "food-card";

        const name = document.createElement("h3");
        name.textContent = food.name;

        const price = document.createElement("p");
        price.textContent = "Price: ₹" + food.price;

        const button = document.createElement("button");
        button.textContent = "Add to Cart";
        button.type = "button";
        button.addEventListener("click", function () {
            addToCart(food.id);
        });

        card.appendChild(name);
        card.appendChild(price);
        card.appendChild(button);

        foodList.appendChild(card);
    });
}


// Add food to cart
function addToCart(foodId) {
    const food = foods.find(function (item) {
        return item.id === foodId;
    });

    if (!food) return;

    const existingItem = cart.find(function (item) {
        return item.id === foodId;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: food.id,
            name: food.name,
            price: food.price,
            quantity: 1
        });
    }

    updateCart();

    cartSection.dispatchEvent(new Event("cartUpdated"));
}


// Increase quantity
function increaseQuantity(foodId) {
    const item = cart.find(function (food) {
        return food.id === foodId;
    });

    if (item) {
        item.quantity++;
        updateCart();
    }
}


// Decrease quantity
function decreaseQuantity(foodId) {
    const item = cart.find(function (food) {
        return food.id === foodId;
    });

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            removeItem(foodId);
        } else {
            updateCart();
        }
    }
}


// Remove item
function removeItem(foodId) {
    cart = cart.filter(function (item) {
        return item.id !== foodId;
    });

    updateCart();
}


// Calculate discount using arrow function
const calculateDiscount = (amount) => {
    return amount >= 200 ? amount * 0.10 : 0;
};


// Update cart and bill
function updateCart() {
    cartItems.innerHTML = "";

    let subtotal = 0;
    cartCount = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(function (item) {
        const itemTotal = item.price * item.quantity;

        subtotal += itemTotal;
        cartCount += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-row";

        const details = document.createElement("span");
        details.textContent =
            item.name + " | ₹" + item.price +
            " × " + item.quantity + " = ₹" + itemTotal;

        const controls = document.createElement("div");

        const minus = document.createElement("button");
        minus.textContent = "−";
        minus.type = "button";
        minus.addEventListener("click", function () {
            decreaseQuantity(item.id);
        });

        const quantity = document.createElement("span");
        quantity.textContent = " " + item.quantity + " ";

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.type = "button";
        plus.addEventListener("click", function () {
            increaseQuantity(item.id);
        });

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.type = "button";
        remove.className = "remove-btn";
        remove.addEventListener("click", function () {
            removeItem(item.id);
        });

        controls.append(minus, quantity, plus, remove);
        row.append(details, controls);
        cartItems.appendChild(row);
    });

    const discount = calculateDiscount(subtotal);
    const taxableAmount = subtotal - discount;
    const gst = taxableAmount * gstRate / 100;
    const finalTotal = taxableAmount + gst;

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("finalTotal").textContent =
        "₹" + finalTotal.toFixed(2);
}


// Search food items
document.getElementById("foodSearch")
    .addEventListener("input", function () {
        const searchText = this.value.toLowerCase().trim();

        const filteredFoods = foods.filter(function (food) {
            return food.name.toLowerCase().includes(searchText);
        });

        displayFoods(filteredFoods);
    });


// Order Food navigation
function goToMenu() {
    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });
}


// Auto add first food item using click()
function autoAddFood() {
    const firstAddButton = foodList.querySelector("button");

    if (firstAddButton) {
        firstAddButton.click();
    }
}


// Place order
document.getElementById("placeOrderBtn")
    .addEventListener("click", function () {

        if (cart.length === 0) {
            alert("Please add food items to your cart first!");
            return;
        }

        const customerName = prompt("Enter your name:");

        if (!customerName || customerName.trim() === "") {
            alert("Please enter your name to continue.");
            return;
        }

        const confirmed = confirm(
            "Hello " + customerName.trim() +
            ", do you want to confirm your order?"
        );

        if (!confirmed) {
            document.getElementById("orderResult").textContent =
                "Order cancelled.";
            return;
        }

        const finalAmount =
            document.getElementById("finalTotal").textContent;

        document.getElementById("customerDisplay").textContent =
            "Customer: " + customerName.trim();

        document.getElementById("orderResult").textContent =
            "Order placed successfully! Thank you, " +
            customerName.trim() + ". Total: " + finalAmount;

        alert("Order placed successfully! Thank you, " +
            customerName.trim() + "!");

        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                customer: customerName.trim(),
                total: finalAmount,
                status: "Success"
            }
        });

        document.dispatchEvent(orderEvent);

        cart = [];
        updateCart();
    });


// Clear cart
document.getElementById("clearCartBtn")
    .addEventListener("click", function () {
        cart = [];
        updateCart();

        document.getElementById("orderResult").textContent =
            "Cart cleared.";
    });


// Initialize website
(function () {
    displayFoods(foods);
    updateCart();

    console.log("Sports Zone Canteen loaded successfully!");
})();