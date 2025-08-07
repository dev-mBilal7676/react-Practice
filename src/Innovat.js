// --- Mobile Menu Toggle ---
const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");

mobileMenuButton.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// --- Contact Form Submission ---
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Prevent the default form submission

  const name = document.getElementById("name").value;
  formFeedback.innerHTML = `<p class="text-green-600 font-semibold">Thank you, ${name}! Your message has been sent successfully.</p>`;
  contactForm.reset();

  setTimeout(() => {
    formFeedback.innerHTML = "";
  }, 5000);
});

// --- Scroll Animations ---
const revealElements = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  revealElements.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 50) {
      // Reveal when element is 50px into view
      el.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
// Initial check in case elements are already in view on load
revealOnScroll();
