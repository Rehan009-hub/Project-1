// CUSTOMER LOGIN

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value;

    if(name.length >= 2 && pass.length >= 4) {
        sessionStorage.setItem("customerName", name);

        document.getElementById("loginPage").classList.add("hidden");
        document.getElementById("website").classList.remove("hidden");

        renderMenu();
    } else {
        document.getElementById("loginError").innerText =
            "Please enter valid login details.";
    }
});

function logout() {
    sessionStorage.removeItem("customerName");

    document.getElementById("website").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");

    loginForm.reset();
}


// FOOD DATA

const foods = [
{
    id: 1,
    name: "Paneer Tikka",
    category: "Starter",
    price: 180,
    image: "Image/paneer tika.jpg" 
},
{
    id: 2,
    name: "Dry Manchurian",
    category: "Starter",
    price: 150,
    image: "Image/dry manchurian.jpg"
},
{
    id: 3,
    name: "Grevy Manchurian",
    category: "Starter",
    price: 140,
    image: "Image/grevy manchurian.jpg"
},
{
    id: 4,
    name: "Veg Biryani",
    price: 180,
    category: "Dal-Rice",
    image: "Image/veg biryani.jpg"
},
{
    id: 5,
    name: "Cheese Pizza",
    category: "Fast Food",
    price: 220,
    image: "Image/pizza.jpg"
},
{
    id: 6,
    name: "Cold Coffee",
    category: "Drinks",
    price: 100,
    image: "Image/cold coffee.jpg"
    },
    {
    id: 7,
    name: "Fresh Juice",
    category: "Drinks",
    price: 80,
    image: "Image/fruit juice.jpg"
},
{
    id: 8,
    name: "Chocolate Cake",
    category: "Dessert",
    price: 120,
    image: "Image/choc cake.jpg"
},
{
    id: 9,
    name: "Aloo Matar",
    category: "Main Course",
    price: 140,
    image: "Image/aloo matar.jpg"
},
{
    id: 10,
    name: "Bhindi Fry",
    category: "Main Course",
    price: 130,
    image: "Image/bhindi fry.jpg"
},
{
    id: 11,
    name: "Bhindi Masala",
    category: "Main Course",
    price: 150,
    image: "Image/bhindi masala.jpg"
},
{
    id: 12,
    name: "Kaju Paneer Masala",
    category: "Main Course",
    price: 260,
    image: "Image/kaju paneer masala.jpg"
},
{
    id: 13,
    name: "Mix Vegetables",
    category: "Main Course",
    price: 170,
    image: "Image/mix veg.jpg"
},
{
    id: 14,
    name: "Paneer Bhurgi",
    category: "Main Course",
    price: 190,
    image: "Image/paneer bhurgi.jpg"
},
{
    id: 15,
    name: "Paneer Butter Masala",
    category: "Main Course",
    price: 250,
    image: "Image/paneer butter masala.jpg"
},
{
    id: 16,
    name: "Paneer Lababdar",
    category: "Main Course",
    price: 240,
    image: "Image/paneer lababdar.jpg"
},
{
    id: 17,
    name: "Paneer Tikka Masala",
    category: "Main Course",
    price: 250,
    image: "Image/paneer tikka.jpg"
},
{
    id: 18,
    name: "Sev Masala",
    category: "Main Course",
    price: 160,
    image: "Image/sev masala.jpg"
},
{
    id: 19,
    name: "Veg Kolhapuri",
    category: "Main Course",
    price: 180,
    image: "Image/veg kohlapuri.jpg"
},
{
    id: 20,
    name: "Veg Tufani",
    category: "Main Course",
    price: 200,
    image: "Image/veg tufani.jpg"
},
{
    id: 21,
    name: "Burger",
    category: "Fast Food",
    price: 120,
    image: "Image/burger.jpg"
},
{
    id: 22,
    name: "Garlic Bread",
    category: "Fast Food",
    price: 100,
    image: "Image/garlic bread.jpg"
},
{
    id: 23,
    name: "Momos",
    category: "Fast Food",
    price: 90,
    image: "Image/momos.jpg"
},
{
    id: 24,
    name: "Noodles",
    category: "Fast Food",
    price: 130,
    image: "Image/noodels.jpg"
},
{
    id: 25,
    name: "Maggi",
    category: "Fast Food",
    price: 60,
    image: "Image/maggi.jpg"
},
{
    id: 26,
    name: "Pasta",
    category: "Fast Food",
    price: 150,
    image: "Image/pasta.jpg"
},
{
    id: 27,
    name: "Sandwich",
    category: "Fast Food",
    price: 100,
    image: "Image/sandwich.jpg"
},
{
    
    id: 28,
    name: "Butter Milk",
    category: "Drinks",
    price: 30,
    image: "Image/butter milk.jpg"
},
{
    id: 29,
    name: "Coffee",
    category: "Drinks",
    price: 50,
    image: "Image/coffee.jpg"
},
{
    id: 30,
    name: "Cold Drinks",
    category: "Drinks",
    price: 40,
    image: "Image/cold drinks.jpg"
},
{
    id: 31,
    name: "Lassi",
    category: "Drinks",
    price: 60,
    image: "Image/lassi.jpg"
},
{
    id: 32,
    name: "Tea",
    category: "Drinks",
    price: 20,
    image: "Image/tea.jpg"
},

{
    id: 33,
    name: "Water Bottle",
    price: 20,
    category: "Drinks",
    image: "Image/water bottel.jpg"
},
{
    id: 34,
    name: "Gujrati Dal",
    category: "Dal-Rice",
    price: 100,
    image: "Image/gujrati daal.jpg"
},
{
    id: 35,
    name: "Dal Fry",
    category: "Dal-Rice",
    price: 120,
    image: "Image/dal fry.jpg"
},
{
    id: 36,
    name: "Jeera Rice",
    category: "Dal-Rice",
    price: 110,
    image: "Image/jeera rice.jpg"
},
{
    id: 37,
    name: "Plain Rice",
    category: "Dal-Rice",
    price: 80,
    image: "Image/plan rice.jpg"
},
{
    id: 38,
    name: "Kaju Paneer Pulao",
    price: 220,
    category: "Dal-Rice",
    image: "Image/kaju paneer pulao.jpg"
},
{
    id: 39,
    name: "Paneer Biryani",
    price: 200,
    category: "Dal-Rice",
    image: "Image/paneer biryani.jpg"
},
{
    id: 40,
    name: "Masala Papad",
    category: "Starter",
    price: 50,
    image: "Image/masala papad.jpg"
},
{
    id: 41,
    name: "Roasted Papad",
    category: "Starter",
    price: 30,
    image: "Image/rosted papad.jpg"
},
{
    id: 42,
    name: "Fried Papad",
    category: "Starter",
    price: 40,
    image: "Image/fry papad.jpg"
},
{
    id: 43,
    name: "Fulka Roti",
    category: "Roti & Naan",
    price: 15,
    image: "Image/fulka roti.jpg"
},
{
    id: 44,
    name: "Tandoori Naan",
    category: "Roti & Naan",
    price: 40,
    image: "Image/tandoori naan.jpg"
},
{
    id: 45,
    name: "Tandoori Roti",
    category: "Roti & Naan",
    price: 25,
    image: "Image/tandoori roti.jpg"
},
{
    id: 46,
    name: "Kulcha",
    category: "Roti & Naan",
    price: 35,
    image: "Image/kulcha.jpg"
},
{
    id: 47,
    name: "Ice Cream",
    category: "Dessert",
    price: 60,
    image: "Image/ice cream.jpg"
},
{
    id: 48,
    name: "Shake",
    category: "Drinks",
    price: 80,
    image: "Image/shakes.jpg"
},
{
    id: 49,
    name: "Paratha",
    category: "Roti & Naan",
    price: 40,
    image: "Image/paratha.jpg"
}
];

let cart = [];
let savedBooking = null;


// SHOW ONE PAGE AT A TIME

function showPage(pageId) {

    document.querySelectorAll(".page-section").forEach(section => {
        section.classList.add("hidden");
    });

    document.getElementById(pageId).classList.remove("hidden");

    // Home ke saath features bhi dikhao
    if (pageId === "home") {
        document.getElementById("features").classList.remove("hidden");
    }

    if (pageId === "cart") {
        displayCart();
    }

    if (pageId === "payment") {
        updatePaymentSummary();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// DISPLAY MENU

function renderMenu(list = foods) {

    const container = document.getElementById("foodList");
    container.innerHTML = "";

    if (list.length === 0) {
        container.textContent = "No food items found.";
        return;
    }

    list.forEach(food => {

        const card = document.createElement("div");
        card.className = "food-card";

        const img = document.createElement("img");
        img.src = food.image;
        img.alt = food.name;
        img.loading = "lazy";

        const title = document.createElement("h3");
        title.textContent = food.name;

        const category = document.createElement("p");
        category.textContent = food.category;

        const price = document.createElement("p");
        price.textContent = "Price: ₹" + food.price;

        const button = document.createElement("button");
        button.textContent = "Add to Cart";

        button.onclick = () => addToCart(food.id);

        card.append(img, title, category, price, button);
        container.appendChild(card);

    });
}


// FILTER FOOD

function filterFood(category) {

    const result = category === "All"
        ? foods
        : foods.filter(food => food.category === category);

    renderMenu(result);
}


// SEARCH FOOD

function searchFood() {

    const value = document.getElementById("searchFood")
        .value.toLowerCase().trim();

    const result = foods.filter(food =>
        food.name.toLowerCase().includes(value)
    );

    renderMenu(result);
}


// ADD TO CART

function addToCart(id) {

    const food = foods.find(item => item.id === id);

    if (!food) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...food, quantity: 1});
    }

    displayCart();
}


// DISPLAY CART

function displayCart() {

    const box = document.getElementById("cartItems");

    box.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        box.textContent = "Your cart is empty.";
    }

    cart.forEach(item => {

        total += item.price * item.quantity;

        const row = document.createElement("div");
        row.className = "cart-row";

        const name = document.createElement("span");

        name.textContent =
            `${item.name} × ${item.quantity} = ₹${item.price * item.quantity}`;

        const minus = document.createElement("button");
        minus.textContent = "−";
        minus.onclick = () => changeQuantity(item.id, -1);

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.onclick = () => changeQuantity(item.id, 1);

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.onclick = () => removeItem(item.id);

        row.append(name, minus, plus, remove);

        box.appendChild(row);

    });

    document.getElementById("cartTotal").textContent =
        "Total: ₹" + total;

    updateCartCount();
    updatePaymentSummary();
}


// CHANGE QUANTITY

function changeQuantity(id, amount) {

    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(food => food.id !== id);
    }

    displayCart();
}


// REMOVE ITEM

function removeItem(id) {

    cart = cart.filter(food => food.id !== id);

    displayCart();
}


// CART COUNT

function updateCartCount() {

    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    document.getElementById("cartCount").textContent = count;
}


// TOTAL PRICE

function getTotal() {

    return cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );
}


// GO TO BOOKING

function goToBooking() {

    if (cart.length === 0) {
        alert("Please add food to cart first!");
        showPage("menu");
        return;
    }

    showPage("booking");
}


// TABLE BOOKING

document.getElementById("bookingForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const date = document.getElementById("bookDate").value;
    const time = document.getElementById("bookTime").value;

    if (new Date(date + "T" + time) < new Date()) {

        document.getElementById("bookingMessage").textContent =
            "Please select a future date and time.";

        return;
    }

    savedBooking = {

        name: document.getElementById("bookName").value,
        phone: document.getElementById("phone").value,
        date: date,
        time: time,
        guests: document.getElementById("guests").value

    };

    localStorage.setItem(
        "swagatBooking",
        JSON.stringify(savedBooking)
    );

    document.getElementById("bookingMessage").textContent =
        "Booking saved successfully!";

    showPage("payment");

});


// PAYMENT SUMMARY

function updatePaymentSummary() {

    const itemsBox = document.getElementById("paymentItems");

    if (!itemsBox) return;

    itemsBox.innerHTML = "";

    cart.forEach(item => {

        const p = document.createElement("p");

        p.textContent =
            `${item.name} × ${item.quantity} = ₹${item.price * item.quantity}`;

        itemsBox.appendChild(p);

    });

    document.getElementById("paymentTotal").textContent =
        "Total Amount: ₹" + getTotal();

}


// PAYMENT SUCCESS SOUND

function playSuccessSound() {

    const AudioClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioClass) return;

    const audio = new AudioClass();

    const notes = [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((frequency, index) => {

        const oscillator = audio.createOscillator();
        const gain = audio.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        const startTime = audio.currentTime + index * 0.18;

        gain.gain.setValueAtTime(0.001, startTime);

        gain.gain.exponentialRampToValueAtTime(
            0.18, startTime + 0.02
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001, startTime + 0.28
        );

        oscillator.connect(gain);
        gain.connect(audio.destination);

        oscillator.start(startTime);
        oscillator.stop(startTime + 0.3);

    });

    setTimeout(() => audio.close(), 1200);
}


// PAYMENT AND RECEIPT

function payNow() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        showPage("menu");
        return;
    }

    if (!savedBooking) {
        alert("Please complete table booking first!");
        showPage("booking");
        return;
    }

    const method =
        document.getElementById("paymentMethod").value;

    if (!method) {
        alert("Please select payment method!");
        return;
    }

    const customer =
        sessionStorage.getItem("customerName") || savedBooking.name;

    const total = getTotal();

    const orderId =
        "SWG" + Date.now().toString().slice(-8);

    let itemsHTML = "";

    cart.forEach(item => {

        itemsHTML += `
            <p>
                ${escapeHTML(item.name)} × ${item.quantity}
                = ₹${item.price * item.quantity}
            </p>
        `;

    });

    document.getElementById("receiptContent").innerHTML = `

        <h3>🍽️ SWAGAT RESTAURANT</h3>

        <p><b>Payment Status:</b>
        <span class="paid">SUCCESSFUL (DEMO)</span></p>

        <p><b>Customer:</b> ${escapeHTML(customer)}</p>

        <p><b>Order ID:</b> ${orderId}</p>

        <p><b>Booking Date:</b> ${escapeHTML(savedBooking.date)}</p>

        <p><b>Booking Time:</b> ${escapeHTML(savedBooking.time)}</p>

        <p><b>Guests:</b> ${escapeHTML(savedBooking.guests)}</p>

        <hr>

        ${itemsHTML}

        <hr>

        <h3>Total Amount: ₹${total}</h3>

        <p>Payment Method: ${escapeHTML(method)}</p>

        <p>Thank You For Visiting!</p>

    `;

    // Save order details

    const order = {

        orderId: orderId,
        customer: customer,
        booking: savedBooking,
        items: cart,
        total: total,
        paymentMethod: method,
        status: "Successful (Demo)",
        date: new Date().toISOString()

    };

    localStorage.setItem(
        "swagatLastOrder",
        JSON.stringify(order)
    );

    // Empty cart

    cart = [];
    savedBooking = null;

    localStorage.removeItem("swagatBooking");

    displayCart();

    document.getElementById("paymentMessage").textContent =
        "Payment successful! Your order is confirmed.";

    // Play success sound

    playSuccessSound();

    // Show receipt as final step

    showPage("receipt");

}


// SAFE TEXT

function escapeHTML(text) {

    return String(text).replace(/[&<>"']/g, char => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"

    })[char]);

}


// NEW ORDER

function startNewOrder() {

    document.getElementById("bookingForm").reset();

    document.getElementById("paymentMethod").value = "";

    document.getElementById("bookingMessage").textContent = "";

    document.getElementById("paymentMessage").textContent = "";

    showPage("menu");

}


// MINIMUM BOOKING DATE

document.getElementById("bookDate").min =
    new Date().toLocaleDateString("en-CA");


// INITIAL SETUP

renderMenu();

displayCart();

updateCartCount();