// ===============================
// GENERAL REVEAL OBSERVER
// ===============================
// Gallery has its own one-time observer below.
// This observer keeps the existing reveal behaviour for
// the other sections without repeatedly touching gallery cards.
const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    } else {
      entry.target.classList.remove("show");
    }

  });

}, {
  threshold: 0.15,
  rootMargin: "0px 0px -280px 0px"
});

document.querySelectorAll(
  ".reveal:not(.gallery-section):not(.gallery-grid):not(.gallery-item):not(.gallery-extra-item)"
).forEach(el => observer.observe(el));


// ===============================
// GALLERY ONE-TIME REVEAL
// ===============================
// Gallery elements reveal once and stay visible.
// This prevents re-triggering animations whenever the user
// scrolls back over the gallery.
const galleryRevealObserver = new IntersectionObserver((entries, obs) => {

  entries.forEach(entry => {

    if (!entry.isIntersecting) return;

    entry.target.classList.add("show");
    obs.unobserve(entry.target);

  });

}, {
  threshold: 0.12,
  rootMargin: "0px 0px -40px 0px"
});

document.querySelectorAll(
  ".gallery-section.reveal, .gallery-grid.reveal, .gallery-item.reveal, .gallery-extra-section.reveal, .gallery-extra-grid.reveal, .gallery-extra-item.reveal"
).forEach(el => galleryRevealObserver.observe(el));


const wishObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    
    entry.target.classList.add("show");
    wishObserver.unobserve(entry.target);
  });
}, {
  threshold: 0.15
});

/* ==========================================
HERO GIF DELAYED START
============================================= */
document.addEventListener("DOMContentLoaded", () => {
  
  const hero = document.querySelector(".hero-opening");
  const mainText = document.querySelector(".main-text-content");
  const heroGif = document.querySelector(".hero-gif");
  
  if (!hero || !mainText || !heroGif) return;
  
  mainText.addEventListener("animationend", function(event) {
    
    if (event.animationName !== "revealText") return;
    
    heroGif.src = heroGif.dataset.src;
    heroGif.classList.add("show");
    
  }, { once: true });
  
});

/* =========================================
CLOSING SECTION REVEAL OBSERVER
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const closingSection = document.querySelector(".thankyou-section");
  
  if (!closingSection) return;
  
  const closingObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          closingSection.classList.add("closing-visible");
          
          observer.unobserve(closingSection);
        }
      });
    },
    {
      threshold: 0.15
    }
  );
  
  closingObserver.observe(closingSection);
});