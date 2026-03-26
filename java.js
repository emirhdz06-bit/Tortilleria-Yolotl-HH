document.addEventListener('DOMContentLoaded', () => {
  // 1. Inicializar iconos
  lucide.createIcons();

  // 2. GSAP Plugins
  gsap.registerPlugin(ScrollTrigger);

  // --- ANIMACIONES DEL HERO ---
  const tl = gsap.timeline();

  tl.from(".hero-title", {
    opacity: 0,
    y: 60,
    duration: 1,
    ease: "power4.out"
  })
  .from(".hero-sub", {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power3.out"
  }, "-=0.6")
  .from(".hero-btns", {
    opacity: 0,
    y: 20,
    duration: 0.8,
    ease: "power3.out"
  }, "-=0.4");

  // --- ANIMACIONES DE LAS TARJETAS ---
  gsap.utils.toArray(".feature-card").forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 90%",
        toggleActions: "play none none none"
      },
      opacity: 0,
      y: 50,
      duration: 0.8,
      delay: i * 0.15,
      ease: "power2.out"
    });
  });

  // --- CONTROL DEL NAVBAR (SCROLL) ---
  const nav = document.getElementById("navbar");
  const navContainer = document.getElementById("nav-container");
  
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      nav.classList.add("bg-white/95", "shadow-md", "py-2");
      nav.classList.remove("bg-white/80", "border-transparent");
      nav.style.borderColor = "#f3f4f6"; // border-gray-100
      navContainer.classList.replace("h-20", "h-16");
    } else {
      nav.classList.remove("bg-white/95", "shadow-md", "py-2");
      nav.classList.add("bg-white/80", "border-transparent");
      navContainer.classList.replace("h-16", "h-20");
    }
  });
});