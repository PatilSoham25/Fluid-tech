document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Fetch the header.html file
  fetch("header.html")
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to load header");
      }
      return response.text();
    })
    .then(htmlData => {
      // 2. Insert the HTML into the div
      document.getElementById("header").innerHTML = htmlData;

      // 3. Set up Mobile Menu Toggle
      const toggleBtn = document.getElementById("navToggle");
      const navMenu = document.getElementById("navMenu");

      if (toggleBtn && navMenu) {
        toggleBtn.addEventListener("click", () => {
          navMenu.classList.toggle("show");
        });
      }

      // 4. Smart Active Link Logic
      const currentPath = window.location.pathname.split("/").pop(); 
      const navLinks = document.querySelectorAll(".nav-link");

      navLinks.forEach(link => {
        // If current path is empty, assume index.html
        const pageToMatch = currentPath === "" ? "index.html" : currentPath;
        
        if (link.getAttribute("data-page") === pageToMatch) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
    })
    .catch(error => {
      console.error("Error loading the header:", error);
    });
});

// ===============================================

document.addEventListener('DOMContentLoaded', () => {
  // Background Image Slider Logic
  const slides = document.querySelectorAll('.bg-slide');
  let currentSlide = 0;
  const slideInterval = 5000; // 5 seconds per image

  if(slides.length > 0) {
    setInterval(() => {
      // Remove active class from current slide
      slides[currentSlide].classList.remove('active');
      
      // Move to next slide, loop back to 0 if at the end
      currentSlide = (currentSlide + 1) % slides.length;
      
      // Add active class to new slide
      slides[currentSlide].classList.add('active');
    }, slideInterval);
  }
});

// =================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // Set up the Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px', // Triggers slightly before the element fully enters the screen
        threshold: 0.15 
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the 'active' class to trigger CSS animation
                entry.target.classList.add('active');
                
                // Stop observing once the animation has played
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select all elements with the 'reveal' class and observe them
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

});

// ==============================================

document.addEventListener("DOMContentLoaded", () => {
      // Intersection Observer config for scroll animations
      const revealOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 
      };

      const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Run once per reload
          }
        });
      }, revealOptions);

      // Initialize observer on all targeted elements
      const elementsToReveal = document.querySelectorAll('.reveal-up');
      elementsToReveal.forEach(el => scrollObserver.observe(el));
    });

// ============================================

document.addEventListener("DOMContentLoaded", () => {
      const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 
      };

      const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); 
          }
        });
      }, observerOptions);

      const animatedElements = document.querySelectorAll('.reveal-up');
      animatedElements.forEach(el => scrollObserver.observe(el));
    });

// ==========================================

document.addEventListener("DOMContentLoaded", () => {
      
      // 1. Setup Scroll Reveal Observer
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Trigger number counter only when the card is visible
            const counter = entry.target.querySelector('.stat-number');
            if (counter) startCounter(counter);

            observer.unobserve(entry.target); // Run once
          }
        });
      }, { threshold: 0.5 });

      // Observe all stat cards
      document.querySelectorAll('.stat-card').forEach(card => revealObserver.observe(card));

      // 2. Number Counter Logic
      function startCounter(counterElement) {
        const target = +counterElement.getAttribute('data-target');
        const duration = 2000; // Total animation time in milliseconds (2 seconds)
        const frameRate = 1000 / 60; // 60 frames per second
        const totalFrames = Math.round(duration / frameRate);
        const increment = target / totalFrames;
        let currentCount = 0;

        const updateCounter = setInterval(() => {
          currentCount += increment;
          
          if (currentCount >= target) {
            counterElement.innerText = target;
            clearInterval(updateCounter);
          } else {
            counterElement.innerText = Math.ceil(currentCount);
          }
        }, frameRate);
      }

    });

    // ==========================================

    // clients scroller
/* ── Client Auto-Scroller Infinite Loop ───────────────────── */
function initClientScroller() {
  const track = document.getElementById('clientScrollerTrack');
  if (!track) return;

  // Clone the original items to create a seamless infinite loop
  const originalItems = Array.from(track.children);
  
  originalItems.forEach(item => {
    // Deep clone the logo card
    const clone = item.cloneNode(true);
    // Prevents assistive tech from reading the cloned logos twice
    clone.setAttribute('aria-hidden', 'true'); 
    track.appendChild(clone);
  });
}

document.addEventListener('DOMContentLoaded', initClientScroller);

const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');

let currentSlide = 0;

function showSlide(index){

    slides.forEach(slide=>{
        slide.classList.remove('active');
    });

    dots.forEach(dot=>{
        dot.classList.remove('active');
    });

    slides[index].classList.add('active');
    dots[index].classList.add('active');

    currentSlide = index;
}

/* Auto Slide */

setInterval(()=>{

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    showSlide(currentSlide);

},4000);

/* Dot Navigation */

dots.forEach((dot,index)=>{

    dot.addEventListener('click',()=>{

        showSlide(index);

    });

});

// ========================================

document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Fetch the footer.html file
  fetch("footer.html")
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to load footer");
      }
      return response.text();
    })
    .then(htmlData => {
      // 2. Insert the HTML into the div
      document.getElementById("footer-placeholder").innerHTML = htmlData;

      // 3. Scroll to Top Logic
      const topBtn = document.getElementById('scrollTopBtn');
      
      if (topBtn) {
        // Show button when scrolled down 300px
        window.addEventListener('scroll', () => {
          if (window.scrollY > 300) {
            topBtn.classList.add('show');
          } else {
            topBtn.classList.remove('show');
          }
        });

        // Scroll smoothly to top on click
        topBtn.addEventListener('click', () => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
    })
    .catch(error => {
      console.error("Error loading the footer:", error);
    });
});