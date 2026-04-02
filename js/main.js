document.addEventListener("DOMContentLoaded", () => {
  setupMenu();
  setupDropdowns();
  setupReveal();
  setActiveNav();
});

function setupMenu() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 760) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  });
}

function setupDropdowns() {
  document.querySelectorAll("[data-dropdown]").forEach((dropdown) => {
    const trigger = dropdown.querySelector("[data-dropdown-trigger]");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      if (window.innerWidth > 760) return;
      dropdown.classList.toggle("open");
    });
  });
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  items.forEach((item) => observer.observe(item));
}

function setActiveNav() {
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav] a, .dropdown-menu a").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;
    const target = href.split("/").pop();
    if (target === current) {
      link.classList.add("active");
    }
  });
<<<<<<< HEAD
}
=======
}
>>>>>>> 90f3591832af16f8d99717c01ec6030f815d1d0f
