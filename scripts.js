const whatsappNumber = "5511999999999";

const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("[data-nav-links]");
const revealElements = document.querySelectorAll(".reveal");
const whatsappLinks = document.querySelectorAll(".js-whatsapp");

function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 20);
}

function closeMenu() {
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
    document.body.classList.remove("menu-open");
}

function buildWhatsappUrl(message) {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

whatsappLinks.forEach((link) => {
    const message = link.dataset.message || "Oi! Quero fazer um pedido.";
    link.href = buildWhatsappUrl(message);

    link.addEventListener("click", () => {
        if (navLinks.classList.contains("open")) {
            closeMenu();
        }
    });
});

navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.classList.toggle("active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
});

document.querySelectorAll(".nav-links a[href^='#']").forEach((link) => {
    link.addEventListener("click", closeMenu);
});

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.16,
        rootMargin: "0px 0px -40px 0px",
    }
);

revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
    observer.observe(element);
});

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
