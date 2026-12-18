// =========================================================
// Personal Portfolio – John Paul Gamo
// Simple interactive features
// =========================================================

// 1. Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

// Close the mobile menu after clicking a link
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", false);
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

// 2. Navbar shadow, back-to-top button, and active link on scroll
const header = document.querySelector(".site-header");
const backToTop = document.querySelector(".back-to-top");
const sections = document.querySelectorAll("main section");
const menuItems = document.querySelectorAll(".nav-links a");

function onScroll() {
  const scrollY = window.scrollY;

  header.classList.toggle("scrolled", scrollY > 20);
  backToTop.classList.toggle("show", scrollY > 400);

  // Highlight the menu link of the section currently on screen
  sections.forEach(function (section) {
    const top = section.offsetTop - 100;
    const bottom = top + section.offsetHeight;
    if (scrollY >= top && scrollY < bottom) {
      menuItems.forEach(function (item) {
        item.classList.toggle("active", item.getAttribute("href") === "#" + section.id);
      });
    }
  });
}

window.addEventListener("scroll", onScroll);
onScroll();

// 3. Fade-in animation when elements scroll into view
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach(function (item) {
    observer.observe(item);
  });
} else {
  revealItems.forEach(function (item) {
    item.classList.add("visible");
  });
}

// 4. Automatically show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
