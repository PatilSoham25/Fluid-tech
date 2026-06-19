document.addEventListener("DOMContentLoaded", () => {
  
  /* --- 1. SCROLL REVEAL ANIMATIONS (Your existing code) --- */
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const elementsToReveal = document.querySelectorAll('.reveal-up');
  elementsToReveal.forEach(el => revealObserver.observe(el));


  /* --- 2. WHATSAPP FORM SUBMISSION & VALIDATION --- */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      // Prevent the page from refreshing
      e.preventDefault();

      // Get values from the form
      const name = document.getElementById('userName').value.trim();
      const phone = document.getElementById('userPhone').value.trim();
      const email = document.getElementById('userEmail').value.trim();
      const topic = document.getElementById('userTopic').value;
      const message = document.getElementById('userMessage').value.trim();

      // --- VALIDATIONS ---
      
      // 1. Email Validation (Standard format check)
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert("Please enter a valid email address (e.g., name@example.com).");
        return; // Stops the script if invalid
      }

      // 2. Phone Validation (Checks for exactly 10 digits)
      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(phone)) {
        alert("Please enter a valid 10-digit phone number without spaces or country codes.");
        return; // Stops the script if invalid
      }

      // --- WHATSAPP REDIRECTION ---
      
      // The target WhatsApp number (Include Country Code, NO '+', NO spaces)
      // I used the first number from your contact panel (+91 72619 62201)
      const whatsappNumber = "917261962201"; 

      // Format the message with line breaks (%0A)
      const whatsappText = `*New Website Inquiry*%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Email:* ${email}%0A*Topic:* ${topic}%0A*Message:* ${message}`;

      // Create the final URL
      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

      // Open WhatsApp in a new tab/app
      window.open(whatsappURL, '_blank');
      
      // Optional: Clear the form after sending
      contactForm.reset();
    });
  }

});


document.addEventListener("DOMContentLoaded", () => {
      
      // 1. Scroll Reveal Animation
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px' });

      document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

      // 2. Dynamic Business Hours Logic (Checks IST Time)
      function checkBusinessHours() {
        // Get current time
        const now = new Date();
        
        // Convert local time to IST (Indian Standard Time: UTC + 5:30)
        const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
        const ist = new Date(utc + (3600000 * 5.5));

        const day = ist.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
        const hours = ist.getHours();
        const minutes = ist.getMinutes();
        
        // Convert time to a decimal format (e.g., 9:30 AM = 9.5)
        const timeFloat = hours + (minutes / 60); 

        // DOM Elements
        const badgeElement = document.getElementById('storeStatusBadge');
        const textElement = document.getElementById('storeStatusText');
        
        let isOpen = false;

        // Check if day is Mon-Fri (1 to 5)
        if (day >= 1 && day <= 5) {
            // Check if time is between 9:30 AM (9.5) and 6:30 PM (18.5)
            if (timeFloat >= 9.5 && timeFloat < 18.5) {
                isOpen = true;
            }
        }

        // Apply styles based on status
        if (isOpen) {
            badgeElement.className = 'status-badge open';
            textElement.innerText = 'Open Now';
        } else {
            badgeElement.className = 'status-badge closed';
            textElement.innerText = 'Closed';
        }
      }

      // Run check immediately, then update every minute
      checkBusinessHours();
      setInterval(checkBusinessHours, 60000);

    });