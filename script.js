// YOURWEB STUDIO — update the email address below before publishing.
const STUDIO_EMAIL = "sangharshpandey152@gmail.com"; // Replace with an email address you can access.

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get("name");
  const email = form.get("email");
  const project = form.get("project");
  const details = form.get("details") || "No additional details provided.";
  const subject = encodeURIComponent(`Website enquiry from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nProject type: ${project}\n\nProject details:\n${details}`
  );

  if (STUDIO_EMAIL === "sangharshpandey152@gmail.com") {
    document.getElementById("formNote").textContent =
      "Before publishing, replace STUDIO_EMAIL in script.js with your real email address.";
    return;
  }

  window.location.href = `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`;
});
