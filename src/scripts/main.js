// Intersection Observer for reveal animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 },
);

// Observe all elements with 'reveal' class
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});

// Copy account number functionality
function copyAcct(btn, num) {
  navigator.clipboard.writeText(num).then(() => {
    btn.classList.add("copied");
    btn.querySelector("span").textContent = "Copied!";
    setTimeout(() => {
      btn.classList.remove("copied");
      btn.querySelector("span").textContent = "Copy Account Number";
    }, 2000);
  });
}

// Smooth scrolling for anchor links
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});
