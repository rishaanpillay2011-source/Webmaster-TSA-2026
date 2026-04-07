// GSAP Smooth Scroll Animation - Practical Examples
// These examples show how to use GSAP with the ScrollTrigger and ScrollSmoother plugins

// ============================================================================
// 1. BASIC SCROLL REVEAL ANIMATION
// ============================================================================
// Fade in elements as they scroll into view

gsap.to(".scroll-reveal", {
  duration: 1,
  opacity: 1,
  y: 0,
  stagger: 0.2, // 0.2 second delay between each element
  scrollTrigger: {
    trigger: ".scroll-reveal",
    start: "top 80%",
    end: "top 20%",
    toggleActions: "play none none reverse"
  }
});

// ============================================================================
// 2. PARALLAX BACKGROUND EFFECT
// ============================================================================
// Background moves slower than foreground for depth effect

gsap.to(".parallax-bg", {
  y: 200,
  scrollTrigger: {
    trigger: ".parallax-bg",
    scroller: "[data-smoother-content]", // Use smoother container
    scrub: 1, // Smooth scrubbing (1 = 1 second lag)
    markers: false // Set to true for debugging
  }
});

// ============================================================================
// 3. TEXT SCALE ON SCROLL
// ============================================================================
// Text grows as you scroll to it

gsap.to(".hero-title", {
  fontSize: "4rem",
  duration: 1,
  scrollTrigger: {
    trigger: ".hero-title",
    start: "top center",
    end: "bottom center",
    scrub: true,
    markers: false
  }
});

// ============================================================================
// 4. PROGRESS BAR / READING INDICATOR
// ============================================================================
// Shows scroll progress on the page

let proxy = { skew: 0 },
    skewSetter = gsap.quickSetter(".progress-bar", "scaleX", "%"),
    clamp = gsap.utils.clamp(-20, 20);

gsap.set(".progress-bar", { transformOrigin: "0%", force3D: true });

ScrollTrigger.create({
  onUpdate: (self) => {
    let skew = clamp(self.getVelocity() / 300);
    if (Math.abs(skew) > Math.abs(proxy.skew)) {
      proxy.skew = skew;
      skewSetter(skew);
    }
  }
});

gsap.set(".progress-bar", { skewY: 0, autoKill: false }, 0);

// ============================================================================
// 5. STAGGERED CARD ANIMATIONS
// ============================================================================
// Cards fade in and slide up with stagger

gsap.to(".featured-item", {
  duration: 0.8,
  opacity: 1,
  y: 0,
  stagger: {
    amount: 0.5, // total time to stagger all items
    ease: "power2.out"
  },
  scrollTrigger: {
    trigger: ".featured-grid",
    start: "top 70%",
    toggleActions: "play none none reverse"
  }
});

// ============================================================================
// 6. PIN SECTION (Keep section visible while scrolling)
// ============================================================================
// Section stays pinned to viewport during scroll

gsap.to(".sticky-section", {
  scrollTrigger: {
    trigger: ".sticky-section",
    start: "top top",
    end: "bottom top",
    pin: true,
    pinSpacing: true,
    markers: false
  }
});

// ============================================================================
// 7. NUMBER COUNTER ON SCROLL
// ============================================================================
// Count up numbers as they enter viewport

gsap.to(".counter", {
  textContent: "100",
  duration: 2,
  ease: "power1.out",
  snap: { textContent: 1 }, // Only update on integers
  scrollTrigger: {
    trigger: ".counter",
    start: "top 80%",
    toggleActions: "play none none reverse"
  }
});

// ============================================================================
// 8. ROTATION ANIMATION
// ============================================================================
// Element rotates as you scroll

gsap.to(".rotating-element", {
  rotation: 360,
  duration: 2,
  scrollTrigger: {
    trigger: ".rotating-element",
    start: "top center",
    end: "bottom center",
    scrub: 1,
    markers: false
  }
});

// ============================================================================
// 9. COLOR CHANGE ON SCROLL
// ============================================================================
// Background color transitions while scrolling

gsap.to(".color-section", {
  backgroundColor: "#ff6b6b",
  duration: 1,
  scrollTrigger: {
    trigger: ".color-section",
    start: "top 50%",
    end: "bottom 50%",
    scrub: 1,
    markers: false
  }
});

// ============================================================================
// 10. MULTIPLE ANIMATIONS TIMELINE
// ============================================================================
// Combine multiple animations in sequence

let tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".animation-section",
    start: "top center",
    end: "bottom center",
    scrub: 1,
    markers: false
  }
});

tl.to(".element-1", { x: 100, duration: 1 })
  .to(".element-2", { y: 100, duration: 1 }, 0) // Start at same time as element-1
  .to(".element-3", { rotation: 180, duration: 1 }, 0.5); // Start halfway through

// ============================================================================
// 11. REFRESH SMOOTHER (Use in dynamic content)
// ============================================================================
// Call this when content changes dynamically

function refreshScrollAnimations() {
  ScrollTrigger.getAll().forEach(trigger => trigger.refresh());
  if (window.smoother) {
    window.smoother.refresh();
  }
}

// Example: After loading new content
document.addEventListener('contentLoaded', () => {
  refreshScrollAnimations();
});

// ============================================================================
// 12. KILL/DISABLE SMOOTH SCROLL (if needed)
// ============================================================================
// Disable smooth scrolling for specific conditions

function disableSmoothScroll() {
  if (window.smoother) {
    window.smoother.kill();
    console.log('Smooth scroll disabled');
  }
}

// Re-enable smooth scroll
function enableSmoothScroll() {
  if (!window.smoother && typeof ScrollSmoother !== 'undefined') {
    window.smoother = ScrollSmoother.create({
      smooth: 1,
      effects: true,
      normalizeScroll: true,
      ignoreMobileResize: true,
    });
    console.log('Smooth scroll enabled');
  }
}

// Disable on mobile if needed
if (window.innerWidth < 768) {
  // Uncomment to disable on mobile:
  // disableSmoothScroll();
}

// ============================================================================
// 13. RESPONSIVE SCROLL ANIMATIONS
// ============================================================================
// Different animations for different screen sizes

let mm = gsap.matchMedia();

// Desktop
mm.add("(min-width: 768px)", () => {
  gsap.to(".parallax-element", {
    y: 300,
    scrollTrigger: {
      trigger: ".parallax-element",
      scrub: 1
    }
  });
});

// Mobile
mm.add("(max-width: 767px)", () => {
  gsap.to(".parallax-element", {
    y: 50, // Reduced parallax on mobile
    scrollTrigger: {
      trigger: ".parallax-element",
      scrub: 1
    }
  });
});

// ============================================================================
// 14. PROGRESS TIMELINE BASED ON SCROLL
// ============================================================================
// Show progress through a section

let progressBar = gsap.to(".progress", {
  width: "100%",
  ease: "none",
  scrollTrigger: {
    trigger: ".section",
    start: "top center",
    end: "bottom center",
    scrub: 0.5,
    onUpdate: (self) => {
      console.log("Scroll Progress:", self.progress.toFixed(2));
    }
  }
});

// ============================================================================
// 15. MOUSE POSITION PARALLAX (Bonus)
// ============================================================================
// Move elements based on mouse position + scroll

gsap.set(".interactive-element", { 
  transformOrigin: "center center",
  force3D: true 
});

document.addEventListener("mousemove", (e) => {
  let x = (e.clientX - window.innerWidth / 2) * 0.02;
  let y = (e.clientY - window.innerHeight / 2) * 0.02;
  
  gsap.to(".interactive-element", {
    x: x,
    y: y,
    duration: 0.3,
    overwrite: "auto"
  });
});

// ============================================================================
// DEBUGGING TIPS
// ============================================================================

// Show scroll trigger markers (uncomment to enable):
// gsap.registerPlugin(ScrollTrigger);
// ScrollTrigger.defaults({
//   markers: true // Show start/end/trigger points
// });

// Log all active scroll triggers:
// console.log(ScrollTrigger.getAll());

// Refresh all triggers (after layout changes):
// ScrollTrigger.refresh();

// Disable all scroll triggers for testing:
// ScrollTrigger.disable();
// ScrollTrigger.enable();

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

// Scroll to element smoothly
function scrollToElement(selector) {
  let element = document.querySelector(selector);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
}

// Get current scroll progress (0 to 1)
function getScrollProgress() {
  let scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  return window.scrollY / scrollHeight;
}

// Animate scroll to specific position
function scrollToPosition(y) {
  gsap.to(window, {
    scrollTo: y,
    duration: 1,
    ease: "power2.inOut"
  });
}
