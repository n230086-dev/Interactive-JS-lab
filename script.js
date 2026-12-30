// ==================================
// SPORTS ARENA CANTEEN
// ==================================


// Shopping Cart

let cart = [];


// Add Food Item to Cart

function addToCart(name, price) {

    let existing = cart.find(item => item.name === name);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    displayCart();
}



// Display Cart Items

function displayCart() {

    let cartHTML = "";
    let subtotal = 0;

    cart.forEach((item, index) => {

        let amount = item.price * item.quantity;

        subtotal += amount;

        cartHTML += `
            <tr>

                <td>${item.name}</td>

                <td>₹${item.price.toFixed(2)}</td>

                <td>

                    <button onclick="changeQuantity(${index}, -1)">
                        -
                    </button>

                    ${item.quantity}

                    <button onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                </td>

                <td>₹${amount.toFixed(2)}</td>

                <td>

                    <button onclick="removeItem(${index})">
                        Remove
                    </button>

                </td>

            </tr>
        `;

    });


    // Display Cart

    document.getElementById("cartItems").innerHTML = cartHTML;


    // GST Calculation

    let gst = subtotal * 0.05;


    // Discount Calculation

    let discount = 0;

    if (subtotal >= 200) {

        discount = subtotal * 0.10;

    }


    // Final Bill Calculation

    let finalAmount = subtotal + gst - discount;


    // Display Bill

    document.getElementById("total").innerHTML =
        "Subtotal: ₹" + subtotal.toFixed(2);

    document.getElementById("gst").innerHTML =
        "GST (5%): ₹" + gst.toFixed(2);

    document.getElementById("discount").innerHTML =
        "Discount (10%): ₹" + discount.toFixed(2);

    document.getElementById("finalTotal").innerHTML =
        "Final Bill: ₹" + finalAmount.toFixed(2);

}



// Change Quantity

function changeQuantity(index, value) {

    cart[index].quantity += value;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    displayCart();

}



// Remove Food Item

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();

}



// Place Order

function placeOrder() {

    if (cart.length === 0) {

        document.getElementById("orderResult").innerHTML =
            "Your Cart Is Empty! Please Add Food Items.";

        return;

    }

    document.getElementById("orderResult").innerHTML =
        "Order Placed Successfully! Thank You For Visiting Sports Arena Canteen.";

    cart = [];

    displayCart();

}



// Search Food Items

document.getElementById("searchInput").addEventListener("input", function() {

    let search = this.value.toLowerCase();

    document.querySelectorAll(".food-card").forEach(card => {

        let foodName = card.querySelector("h3").textContent.toLowerCase();

        if (foodName.includes(search)) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

});



// ==================================
// JAVASCRIPT LIBRARY 1: TYPED.JS
// ==================================

if (typeof Typed !== "undefined") {

    new Typed("#typed-text", {

        strings: [
            "Order Your Favourite Food!",
            "Fresh Food, Happy Campus!",
            "Eat Healthy, Play Strong!",
            "Welcome to Sports Arena!"
        ],

        typeSpeed: 60,

        backSpeed: 35,

        backDelay: 1500,

        loop: true

    });

}



// ==================================
// JAVASCRIPT LIBRARY 2: PARTICLES.JS
// ==================================

if (typeof particlesJS !== "undefined") {

    particlesJS("particles-js", {

        particles: {

            number: {
                value: 50
            },

            color: {
                value: "#35e0c1"
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.5
            },

            size: {
                value: 3,
                random: true
            },

            line_linked: {
                enable: true,
                distance: 150,
                color: "#35e0c1",
                opacity: 0.4,
                width: 1
            },

            move: {
                enable: true,
                speed: 2
            }

        },

        interactivity: {

            events: {

                onhover: {
                    enable: true,
                    mode: "grab"
                },

                onclick: {
                    enable: true,
                    mode: "push"
                }

            },

            modes: {

                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 1
                    }
                },

                push: {
                    particles_nb: 4
                }

            }

        },

        retina_detect: true

    });

}



// ==================================
// JAVASCRIPT LIBRARY 3: VANILLA TILT
// ==================================

if (typeof VanillaTilt !== "undefined") {

    VanillaTilt.init(
        document.querySelectorAll(".food-card"),
        {

            max: 10,

            speed: 400,

            glare: true,

            "max-glare": 0.2

        }
    );

}



// Initialize Cart

displayCart();


console.log("Sports Arena Canteen Loaded Successfully!");

console.log("Three JavaScript Libraries Integrated:");
console.log("1. Typed.js");
console.log("2. Particles.js");
console.log("3. Vanilla Tilt.js");
