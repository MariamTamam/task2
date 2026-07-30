// Welcome Message
console.log("Welcome to Delicious Restaurant");

// Order Buttons
const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach((button) => {
    button.addEventListener("click", () => {
        alert("🍽️ Your order has been received successfully!");
    });
});

// Navbar Active Link
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
    });
});

// Scroll to Top Button
const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";
topBtn.className = "btn btn-warning";
topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.display = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.zIndex = "999";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
});