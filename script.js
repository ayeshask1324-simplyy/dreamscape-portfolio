
/* ==============================
   AYESHA SK PORTFOLIO
================================= */

// Your contact settings
const CONTACT_EMAIL = "ayeshask1324@gmail.com";

// WhatsApp number: country code + number, digits only
const WHATSAPP_NUMBER = "917414961988";

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");

  const isOpen = navMenu.classList.contains("open");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.innerHTML = isOpen ? "✕" : "☰";
});

// Close mobile menu after clicking a navigation link
navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = "☰";
  });
});

// Automatically update copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Connect WhatsApp
const whatsappLink = document.getElementById("whatsappLink");

whatsappLink.href =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi Ayesha! I visited your portfolio and would like to connect with you."
  )}`;

whatsappLink.target = "_blank";
whatsappLink.rel = "noopener noreferrer";

// Scroll reveal animation
const revealElements = document.querySelectorAll(
  ".about, .skills, .projects, .services, .contact, .skill-card, .service, .project-card"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

revealElements.forEach(element => {
  observer.observe(element);
});

// Active navigation feedback
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("#navMenu a");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});
