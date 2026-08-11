// Mobile nav toggle
const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");

if (menuBtn && mobileNav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("flex");
    mobileNav.classList.toggle("hidden");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile nav after tapping a link
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.add("hidden");
      mobileNav.classList.remove("flex");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

(function () {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dot");
  const arrows = document.querySelectorAll(".hero-arrow");
  if (!slides.length) return;
 
  let current = 0;
  let timer;
 
  function goTo(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === current));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === current));
  }
 
  function startAuto() {
    timer = setInterval(() => goTo(current + 1), 7000);
  }
 
  function resetAuto() {
    clearInterval(timer);
    startAuto();
  }
 
  arrows.forEach((btn) => {
    btn.addEventListener("click", () => {
      goTo(current + Number(btn.dataset.dir));
      resetAuto();
    });
  });
 
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goTo(Number(dot.dataset.slide));
      resetAuto();
    });
  });
 
  startAuto();
})();