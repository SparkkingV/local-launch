
// =====================================
// THE FLOUR ROOM - MAIN JAVASCRIPT
// =====================================

const whatsappNumber = "919095974807";

// FLOATING WHATSAPP BUTTON
const floatingWhatsApp = document.getElementById("floatingWhatsApp");

floatingWhatsApp.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi! I'd like to know more about your bakery."
)}`;

floatingWhatsApp.target = "_blank";
floatingWhatsApp.rel = "noopener noreferrer";


// CUSTOM CAKE ORDER FORM
const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const cake = document.getElementById("cakeType").value;
    const size = document.getElementById("cakeSize").value;
    const date = document.getElementById("deliveryDate").value;
    const instructions = document.getElementById("instructions").value.trim();

    const message = `
Hello! I'd like to enquire about a cake order.

Name: ${name}
Cake: ${cake}
Size: ${size}
Preferred Date: ${date}
Special Instructions: ${instructions || "None"}

Please share the availability and pricing.
`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

});


// DYNAMIC COPYRIGHT YEAR
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll reveal animation
const revealElements = document.querySelectorAll(
    ".intro-section, .menu-section, .gallery-section, .about-section, .contact-section"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
});