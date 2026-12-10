const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const visibleCount = document.querySelector("#visible-count");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (visibleCount) {
  visibleCount.textContent = String(projectCards.length).padStart(2, "0");
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const revealElements = document.querySelectorAll(
    ".site-header, .hero-copy, .hero-visual, .hero-footnote, .intro-strip, .section-heading, .project-toolbar, .project-card, .services-intro, .service-row, .about-mark, .about-copy, .proof-layout > *, .social-copy, .social-card, .social-preview, .contact-inner, .site-footer",
  );

  revealElements.forEach((element, index) => {
    element.classList.add("scroll-reveal");

    if (element.matches(".project-card")) {
      element.style.setProperty("--reveal-delay", `${(index % 3) * 70}ms`);
    } else if (element.matches(".service-row")) {
      element.style.setProperty("--reveal-delay", `${(index % 4) * 55}ms`);
    }
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
  );

  revealElements.forEach((element) => revealObserver.observe(element));
  document.documentElement.classList.add("has-scroll-effects");

  const parallaxElements = document.querySelectorAll(
    ".hero-visual, .project-image, .about-mark, .proof-image, .social-preview",
  );

  parallaxElements.forEach((element) => element.classList.add("parallax-layer"));

  let parallaxFrame = 0;
  const updateParallax = () => {
    parallaxFrame = 0;
    const viewportHeight = window.innerHeight;
    const viewportCenter = viewportHeight / 2;

    parallaxElements.forEach((element) => {
      const bounds = element.getBoundingClientRect();

      if (bounds.bottom < -100 || bounds.top > viewportHeight + 100) {
        element.style.setProperty("--parallax-y", "0px");
        return;
      }

      const speed = element.matches(".project-image") ? 0.018 : 0.035;
      const distance = (viewportCenter - (bounds.top + bounds.height / 2)) * speed;
      const offset = Math.max(-22, Math.min(22, distance));
      element.style.setProperty("--parallax-y", `${offset.toFixed(1)}px`);
    });
  };

  const scheduleParallax = () => {
    if (!parallaxFrame) {
      parallaxFrame = window.requestAnimationFrame(updateParallax);
    }
  };

  window.addEventListener("scroll", scheduleParallax, { passive: true });
  window.addEventListener("resize", scheduleParallax);
  scheduleParallax();
}

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
  primaryNav?.classList.toggle("is-open", !isExpanded);
});

primaryNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open menu");
    primaryNav.classList.remove("is-open");
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let count = 0;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach((card) => {
      const isVisible = filter === "all" || card.dataset.category === filter;
      card.hidden = !isVisible;
      count += Number(isVisible);
    });

    if (visibleCount) {
      visibleCount.textContent = String(count).padStart(2, "0");
    }
  });
});
