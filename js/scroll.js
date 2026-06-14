document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
});

ScrollSmoother.create({
  smooth: 1.5,
  effects: true,
  smoothTouch: 0.1,
  normalizeScroll: true,
});

gsap.from(".fade-in", {
  y: 50,
  opacity: 0,
  duration: 0.5,
  ease: "power2.out",
  stragger: 0.3,
});
