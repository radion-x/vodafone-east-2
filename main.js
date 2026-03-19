document.addEventListener('DOMContentLoaded', () => {
  // --- Custom Cursor ---
  const cursorDot = document.getElementById('cursor-dot');
  const cursorOutline = document.getElementById('cursor-outline');
  
  // Only init cursor if not on mobile/touch
  if (window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      const px = e.clientX;
      const py = e.clientY;
      
      cursorDot.style.left = `${px}px`;
      cursorDot.style.top = `${py}px`;
      
      cursorOutline.style.left = `${px}px`;
      cursorOutline.style.top = `${py}px`;
    });

    // Add hover effect to interactive elements
    const interactives = document.querySelectorAll('a, button, .hover-glow');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    // Magnetic Buttons
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    magneticBtns.forEach(btn => {
      btn.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;
        
        // Move button slightly
        this.style.transform = `translate(${deltaX * 0.2}px, ${deltaY * 0.2}px)`;
      });
      
      btn.addEventListener('mouseleave', function() {
        this.style.transform = `translate(0px, 0px)`;
      });
    });
  }

  // --- Mobile Menu ---
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.stagger-link');

  function toggleMenu(show) {
    if (show) {
      mobileMenu.classList.add('active');
      document.body.style.overflow = 'hidden';
    } else {
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  mobileMenuBtn.addEventListener('click', () => toggleMenu(true));
  closeMenuBtn.addEventListener('click', () => toggleMenu(false));
  mobileLinks.forEach(link => link.addEventListener('click', () => toggleMenu(false)));

  // --- Sticky Navbar ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  // --- Intersection Observer for Scroll Reveals ---
  const revealElements = document.querySelectorAll('.reveal-up');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  });

  revealElements.forEach(el => observer.observe(el));

  // --- Parallax Effect ---
  const parallaxImg = document.querySelector('.parallax-img');
  window.addEventListener('scroll', () => {
    if (parallaxImg) {
      const scrollY = window.scrollY;
      const rate = scrollY * 0.15;
      parallaxImg.style.transform = `translateY(${rate}px)`;
    }
  });
});
