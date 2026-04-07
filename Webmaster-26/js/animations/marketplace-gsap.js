// marketplace-gsap.js — GSAP ScrollTrigger animations for marketplace page
// Replays on scroll-up/scroll-down via toggleActions

document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    console.warn("GSAP / ScrollTrigger not loaded — marketplace animations skipped.");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // ── Header Animation
  const header = document.querySelector(".mkt-header");
  if (header) {
    header.classList.remove("scroll-reveal");
    gsap.set(header, { autoAlpha: 0, y: 30 });
    gsap.fromTo(
      header,
      { y: 30, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 1.0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: header,
          start: "top 90%",
          toggleActions: "restart none none reset",
        },
      }
    );
  }

  // ── Toolbar Animation
  const toolbar = document.querySelector(".mkt-toolbar");
  if (toolbar) {
    toolbar.classList.remove("scroll-reveal");
    gsap.set(toolbar, { autoAlpha: 0, y: 20 });
    gsap.fromTo(
      toolbar,
      { y: 20, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.9,
        ease: "power3.out",
        delay: 0.2, // slightly after header
        scrollTrigger: {
          trigger: toolbar,
          start: "top 90%",
          toggleActions: "restart none none reset",
        },
      }
    );
  }
});

// ── Resource cards — called after marketplace.js renders them
window.animateMarketplaceItems = function () {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  const cards = document.querySelectorAll(".mkt-card:not([data-gsap-animated])");
  cards.forEach((card, i) => {
    card.setAttribute("data-gsap-animated", "1");
    card.classList.remove("scroll-reveal");
    gsap.set(card, { autoAlpha: 0, y: 40, scale: 0.98 });

    gsap.fromTo(
      card,
      { y: 40, autoAlpha: 0, scale: 0.98 },
      {
        y: 0,
        autoAlpha: 1,
        scale: 1,
        duration: 0.8,
        ease: "back.out(1.2)",
        delay: (i % 3) * 0.1, // Stagger rows
        scrollTrigger: {
          trigger: card,
          start: "top 92%",
          toggleActions: "restart none none reset",
        },
      }
    );
  });
};
