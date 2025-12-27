// ELEMENT REFERENCES
const menuToggle = document.getElementById("menu-toggle");
const icon = menuToggle.querySelector("i");
const navbar = document.getElementById("navbar");
const glass = document.querySelector(".menu-glass");

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("header nav a");
const reveals = document.querySelectorAll(".reveal");

const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.querySelector(".close-modal");

// SPLASH SCREEN
document.addEventListener("DOMContentLoaded", () => {
    const splash = document.getElementById("splash");
    splash.classList.add("show");

    setTimeout(() => {
        splash.classList.replace("show", "hide");
    }, 2000);
});

// MENU TOGGLE
function toggleMenu() {
    const isActive = navbar.classList.toggle("active");

    glass.classList.toggle("active", isActive);
    menuToggle.classList.toggle("active", isActive);

    icon.classList.toggle("fa-bars", !isActive);
    icon.classList.toggle("fa-xmark", isActive);
}

function closeMenu() {
    navbar.classList.remove("active");
    glass.classList.remove("active");
    menuToggle.classList.remove("active");

    icon.classList.add("fa-bars");
    icon.classList.remove("fa-xmark");
}

menuToggle.addEventListener("click", toggleMenu);
glass.addEventListener("click", closeMenu);
navLinks.forEach(link => link.addEventListener("click", closeMenu));

// ACTIVE NAV ON SCROLL
window.addEventListener("scroll", () => {
    let currentSection = "";

    for (const section of sections) {
        const top = section.offsetTop - 150;
        if (window.scrollY >= top) {
            currentSection = section.id;
        }
    }

    navLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.hash === `#${currentSection}`
        );
    });
});

// REVEAL ANIMATION
const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            entry.target.classList.toggle(
                "active",
                entry.isIntersecting
            );
        });
    },
    { threshold: 0.25 }
);

reveals.forEach(el => observer.observe(el));

// EMAIL LINK
document.getElementById("email-link").addEventListener("click", e => {
    e.preventDefault();
    window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=hayunitya549@gmail.com",
        "_blank"
    );
});

// IMAGE MODAL
document.querySelectorAll(".zoomable").forEach(img => {
    img.addEventListener("click", () => {
        modal.classList.add("show");
        modalImg.src = img.src;
        document.body.style.overflow = "hidden"; 
    });
});

closeBtn.addEventListener("click", closeModal);
modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
});

function closeModal() {
    modal.classList.remove("show");
    document.body.style.overflow = "";
}