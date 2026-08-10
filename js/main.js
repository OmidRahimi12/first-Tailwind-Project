const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const header = document.getElementById("header");
const scrollUp = document.getElementById("scroll-up");
const sections = document.querySelectorAll("main section[id]");
const revealItems = document.querySelectorAll(".reveal");

menuBtn.addEventListener("click", () => {
  const open = !navMenu.classList.contains("hidden");
  navMenu.classList.toggle("hidden");
  menuBtn.setAttribute("aria-expanded", String(!open));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.add("hidden");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

function onScroll() {
  const y = window.scrollY;

  header.classList.toggle("shadow-xl", y > 30);
  scrollUp.classList.toggle("hidden", y < 450);

  let current = "home";

  sections.forEach((section) => {
    const top = section.offsetTop - 140;
    const bottom = top + section.offsetHeight;
    if (y >= top && y < bottom) current = section.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

window.addEventListener("scroll", onScroll);
onScroll();

scrollUp.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => observer.observe(item));

document.querySelectorAll(".add-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const added = button.dataset.added === "true";
    button.dataset.added = String(!added);
    button.textContent = added ? "+" : "✓";
    button.title = added ? "Add to cart" : "Added";
  });
});

document.getElementById("newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message");

  message.textContent = `Thanks! ${email} has been subscribed.`;
  message.classList.remove("hidden");
  event.target.reset();
});