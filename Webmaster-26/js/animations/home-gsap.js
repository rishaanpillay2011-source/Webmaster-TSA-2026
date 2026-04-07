// home-gsap.js — SplitText scroll animations for index page
//
// toggleActions: "restart none none reset"
//   - "restart" on enter  → plays the animation fresh every time
//   - "none"   on leave   → stays fully visible as you scroll past (no reverse!)
//   - "none"   on enterBack → stays visible when scrolling back up into view
//   - "reset"  on leaveBack → snaps back to hidden when you fully scroll above it
//                             so re-scrolling down triggers "restart" again

document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap === "undefined" || typeof SplitText === "undefined" || typeof ScrollTrigger === "undefined") {
    console.warn("GSAP / SplitText / ScrollTrigger not loaded — home animations skipped.");
    return;
  }

  gsap.registerPlugin(SplitText, ScrollTrigger);

  // ─── 1. NOTICE BOARD label — chars fly in from center
  const alertsLabel = document.querySelector(".gsap-split-label");
  if (alertsLabel) {
    const splitLabel = SplitText.create(alertsLabel, { type: "chars,words" });
    gsap.fromTo(
      splitLabel.chars,
      { y: 40, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.6,
        ease: "power3.out",
        stagger: { amount: 0.35, from: "center" },
        scrollTrigger: {
          trigger: alertsLabel,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );
  }

  // ─── 2. NOTICE BOARD items — stagger left-to-right slide-in
  const alertItems = document.querySelectorAll(".gsap-alert-item");
  if (alertItems.length) {
    gsap.fromTo(
      alertItems,
      { x: -32, autoAlpha: 0 },
      {
        x: 0,
        autoAlpha: 1,
        duration: 0.7,
        ease: "power3.out",
        stagger: { amount: 0.4, from: "start" },
        scrollTrigger: {
          trigger: ".alerts-list",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );
  }

  // ─── 3. FEATURED HUBS title — chars from left
  const featuredTitle = document.querySelector(".gsap-split-title");
  if (featuredTitle) {
    const splitFeatured = SplitText.create(featuredTitle, { type: "chars,words" });
    gsap.fromTo(
      splitFeatured.chars,
      { y: 60, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.7,
        ease: "power3.out",
        stagger: { amount: 0.4, from: "left" },
        scrollTrigger: {
          trigger: featuredTitle,
          start: "top 85%",
          toggleActions: "restart none none reset",
        },
      }
    );
  }

  // ─── 4. QUOTE section — chars from right
  const missionQuote = document.querySelector(".gsap-split-quote");
  if (missionQuote) {
    const splitQuote = SplitText.create(missionQuote, { type: "chars,words" });
    gsap.fromTo(
      splitQuote.chars,
      { y: 50, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.75,
        ease: "power3.out",
        stagger: { amount: 0.45, from: "right" },
        scrollTrigger: {
          trigger: missionQuote,
          start: "top 85%",
          toggleActions: "restart none none reset",
        },
      }
    );
  }

  // ─── 5. MISSION text paragraphs — fade up staggered
  const missionTexts = document.querySelectorAll(".gsap-split-mission");
  if (missionTexts.length) {
    gsap.fromTo(
      missionTexts,
      { y: 30, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.7,
        ease: "power3.out",
        stagger: { amount: 0.4, from: "start" },
        scrollTrigger: {
          trigger: ".mission-grid",
          start: "top 85%",
          toggleActions: "restart none none reset",
        },
      }
    );
  }
});

// ─── 6. FEATURED ITEMS — called by index.js after rendering
window.animateFeaturedItems = function () {
  const featuredItems = document.querySelectorAll(".featured-item:not([data-gsap-animated])");
  featuredItems.forEach((item, i) => {
    item.setAttribute("data-gsap-animated", "1");
    // Remove scroll-reveal class so GSAP takes over visibility
    item.classList.remove("scroll-reveal");
    gsap.set(item, { autoAlpha: 0, y: 30 });
    gsap.fromTo(
      item,
      { y: 30, autoAlpha: 0 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: i * 0.1,
        scrollTrigger: {
          trigger: item,
          start: "top 85%",
          toggleActions: "restart none none reset",
        },
      }
    );
  });
};
