let cart = {};
let total = 0;

function toggleItem(button) {
    const id = button.dataset.id;
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    if (cart[id]) {
        delete cart[id];
        total -= price;
        button.textContent = "Add Item";
        button.classList.remove("remove");
    } else {
        cart[id] = { name, price };
        total += price;
        button.textContent = "Remove Item";
        button.classList.add("remove");
    }
    updateCart();
}

function updateCart() {
    const cartBody = document.getElementById("cartBody");
    const totalAmount = document.getElementById("totalAmount");
    const emptyCart = document.getElementById("emptyCart");

    cartBody.innerHTML = "";
    let i = 1;

    const cartKeys = Object.keys(cart);

    if (cartKeys.length === 0) {
        emptyCart.style.display = "block";
    } else {
        emptyCart.style.display = "none";

        for (let key of cartKeys) {
            cartBody.innerHTML += `
                <tr>
                    <td>${i++}</td>
                    <td>${cart[key].name}</td>
                    <td>₹${cart[key].price}</td>
                </tr>
            `;
        }
    }

    totalAmount.textContent = total;
}


function sendBooking() {
    if (Object.keys(cart).length === 0) {
        alert("Please add at least one service.");
        return;
    }

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const successMsg = document.getElementById("successMsg");

    if (!name || !email || !phone) {
        alert("Please fill all details.");
        return;
    }

    let services = "";
    for (let key in cart) {
        services += `${cart[key].name} - ₹${cart[key].price}\n`;
    }


// ========================= email send==========================

    emailjs.send(
        "service_p9t5p2n",
        "template_75drp3a",
        {
            name,
            email,
            phone,
            services,
            total
        }
    ).then(() => {
        successMsg.style.display = "block";
        successMsg.textContent =
            "Thank you For Booking the Service. We will get back to you soon!";

        cart = {};
        total = 0;
        updateCart();

        document.querySelectorAll(".add-btn").forEach(btn => {
            btn.textContent = "Add Item";
            btn.classList.remove("remove");
        });

        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("phone").value = "";
    });
}


// -------------------------- book service btn click function--------------------
document.addEventListener("DOMContentLoaded", function () {
    const bookBtn = document.getElementById("bookServiceBtn");
    const serviceSection = document.getElementById("services");

    if (bookBtn && serviceSection) {
        bookBtn.addEventListener("click", function () {
            serviceSection.scrollIntoView({
                behavior: "smooth"
            });
        });
    }
});