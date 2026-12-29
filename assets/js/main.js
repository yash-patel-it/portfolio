// Live demo URLs (Vercel) — set these in ONE place after deploying.
// Leave a value empty ("") to hide that project's "Live demo" link.
// Planned project names: yash-netops-lab, yash-helpdesk-ticketing,
// yash-network-monitor (actual *.vercel.app subdomains may differ).
const DEMO_URLS = {
  netopsLab: "",
  helpdesk: "",
  networkMonitor: "",
};

document.querySelectorAll("[data-demo]").forEach((githubLink) => {
  const url = DEMO_URLS[githubLink.dataset.demo];
  if (!url) return;
  const demo = document.createElement("a");
  demo.className = "project-link project-demo-link";
  demo.href = url;
  demo.target = "_blank";
  demo.rel = "noopener noreferrer";
  demo.textContent = "Live demo \u2197";
  githubLink.after(demo);
});

// Yash Patel — Portfolio interactions
// Mobile menu, scroll-reveal, active nav link, footer year.
// No dependencies; respects prefers-reduced-motion.

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Footer year */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Mobile menu */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");

  function closeMenu() {
    if (!toggle || !menu) return;
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var isOpen = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("open")) {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (menu.classList.contains("open") &&
          !menu.contains(event.target) &&
          !toggle.contains(event.target)) {
        closeMenu();
      }
    });
  }

  /* Scroll reveal */
  var revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* Active nav link highlighting */
  var navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
  var sections = [];
  navLinks.forEach(function (link) {
    var section = document.querySelector(link.getAttribute("href"));
    if (section) sections.push({ link: link, section: section });
  });

  if ("IntersectionObserver" in window && sections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sections.forEach(function (item) {
          item.link.classList.toggle("active", item.section === entry.target);
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (item) { navObserver.observe(item.section); });
  }
})();
