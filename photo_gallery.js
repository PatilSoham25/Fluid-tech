document.addEventListener("DOMContentLoaded", () => {
  const headerSlides = document.querySelectorAll('.header-slide');
  let currentHeaderSlide = 0;
  const headerSlideInterval = 4000; // 4 seconds

  if (headerSlides.length > 0) {
    setInterval(() => {
      headerSlides[currentHeaderSlide].classList.remove('active');
      currentHeaderSlide = (currentHeaderSlide + 1) % headerSlides.length;
      headerSlides[currentHeaderSlide].classList.add('active');
    }, headerSlideInterval);
  }
});

document.addEventListener("DOMContentLoaded", () => {
      // Intersection Observer to smoothly fade in the hero text and gallery images
      const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 
      };

      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Trigger only once
          }
        });
      }, observerOptions);

      // Select all elements with the reveal class
      const elementsToReveal = document.querySelectorAll('.reveal-fade');
      elementsToReveal.forEach(el => revealObserver.observe(el));
    });