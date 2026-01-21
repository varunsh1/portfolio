// Mobile menu toggle
const navBtn = document.getElementById("navBtn");
const navLinks = document.getElementById("navLinks");

navBtn?.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

navLinks?.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => navLinks.classList.remove("show"));
});

// Footer year
document.getElementById("year").textContent = String(new Date().getFullYear());

// Contact form -> opens mail app (no backend required)
const form = document.getElementById("contactForm");

form?.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();

  const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
  const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);

  // ✅ Change this to YOUR email
  const to = "youremail@example.com";

  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
});
