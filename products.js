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

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Horizontal Image Scroller Logic
  const galleries = document.querySelectorAll('.product-gallery');

  galleries.forEach(gallery => {
    const container = gallery.querySelector('.slider-container');
    const prevBtn = gallery.querySelector('.prev-btn');
    const nextBtn = gallery.querySelector('.next-btn');

    // Calculate exact width of one image dynamically
    const scrollAmount = () => container.clientWidth;

    nextBtn.addEventListener('click', () => {
      container.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
      container.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
    });
  });

  // 2. Scroll Animation (Intersection Observer)
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px', // Triggers slightly before it enters the viewport entirely
    threshold: 0.1 
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active'); // This triggers the CSS animations
        observer.unobserve(entry.target);     // Only animate once
      }
    });
  }, observerOptions);

  // Apply observer to all product cards
  const products = document.querySelectorAll('.reveal-on-scroll');
  products.forEach(product => {
    observer.observe(product);
  });

});