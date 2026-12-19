
// ======================================
// LOCAL LAUNCH - INTERACTIONS
// ======================================

// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// Close navigation after clicking a link
document.querySelectorAll("#nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// WhatsApp integration
const whatsappButton = document.getElementById("whatsapp-link");

const whatsappNumber = "919095974807";

const message = encodeURIComponent(
    "Hello LOCAL LAUNCH! I'm interested in building a website for my business."
);

whatsappButton.href =
    `https://wa.me/${whatsappNumber}?text=${message}`;

whatsappButton.target = "_blank";
whatsappButton.rel = "noopener noreferrer";

// Footer year
const footerText = document.querySelector("footer p");

footerText.textContent =
    `© ${new Date().getFullYear()} LOCAL LAUNCH. Built with purpose.`;

console.log("LOCAL LAUNCH is running successfully!");
