/* =====================================================
   Saadat Ali Portfolio - JavaScript Functionality
   Author: Saadat Ali
   Description: Interactive features and animations
===================================================== */

// ==========================================
// DOM Content Loaded Event
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
  // Initialize all functions
  initMobileMenu();
  initScrollEffects();
  initSmoothScrolling();
  initScrollToTop();
  initAnimations();
  updateYear();
});

// ==========================================
// Mobile Menu Toggle
// ==========================================
function initMobileMenu() {
  const toggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!toggle || !mobileMenu) return;

  function closeMenu() {
    mobileMenu.classList.remove('active');
    mobileMenu.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    const lines = toggle.querySelectorAll('.nav-toggle-line');
    lines[0].style.transform = 'none';
    lines[1].style.opacity = '1';
    lines[2].style.transform = 'none';
  }

  toggle.addEventListener('click', function() {
    const isExpanded = this.getAttribute('aria-expanded') === 'true';

    this.setAttribute('aria-expanded', !isExpanded);
    mobileMenu.classList.toggle('active');
    mobileMenu.setAttribute('aria-hidden', isExpanded);

    const lines = this.querySelectorAll('.nav-toggle-line');
    if (!isExpanded) {
      lines[0].style.transform = 'rotate(45deg) translateY(7px)';
      lines[1].style.opacity = '0';
      lines[2].style.transform = 'rotate(-45deg) translateY(-7px)';
    } else {
      lines[0].style.transform = 'none';
      lines[1].style.opacity = '1';
      lines[2].style.transform = 'none';
    }
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', function(event) {
    if (!toggle.contains(event.target) && !mobileMenu.contains(event.target)) {
      if (mobileMenu.classList.contains('active')) {
        closeMenu();
      }
    }
  });
}

// ==========================================
// Scroll Effects (Animate on Scroll)
// ==========================================
function initScrollEffects() {
  window.addEventListener('scroll', function() {
    animateOnScroll();
  });
}

// ==========================================
// Animate Elements on Scroll
// ==========================================
function initAnimations() {
  // Initial check for elements in viewport
  animateOnScroll();
}

function animateOnScroll() {
  const elements = document.querySelectorAll('.education-card, .project-card, .cert-card, .interest-card, .about-mini-card, .skill-category');
  
  elements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementBottom = element.getBoundingClientRect().bottom;
    const windowHeight = window.innerHeight;

    // Check if element is in viewport
    if (elementTop < windowHeight * 0.85 && elementBottom > 0) {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }
  });

  // Set initial state for elements not yet in viewport
  elements.forEach(element => {
    if (element.getBoundingClientRect().top > window.innerHeight) {
      element.style.opacity = '0';
      element.style.transform = 'translateY(30px)';
      element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    }
  });
}

// ==========================================
// Smooth Scrolling for Navigation Links
// ==========================================
function initSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Skip if href is just "#"
      if (href === '#') {
        e.preventDefault();
        return;
      }

      const target = document.querySelector(href);
      
      if (target) {
        e.preventDefault();

        const targetPosition = target.offsetTop - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ==========================================
// Scroll to Top Button
// ==========================================
function initScrollToTop() {
  const scrollTopBtn = document.getElementById('scrollTop');
  
  if (scrollTopBtn) {
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    // Scroll to top when clicked
    scrollTopBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// ==========================================
// Update Copyright Year
// ==========================================
function updateYear() {
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// ==========================================
// Active Navigation Link Highlighting
// ==========================================
function initActiveNavigation() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.pageYOffset + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// Initialize active navigation
initActiveNavigation();

// ==========================================
// Performance: Debounce Function
// ==========================================
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply debounce to scroll events for better performance
const debouncedAnimateOnScroll = debounce(animateOnScroll, 100);
window.addEventListener('scroll', debouncedAnimateOnScroll);

// ==========================================
// Console Welcome Message
// ==========================================
console.log('%c👋 Welcome to Saadat Ali\'s Portfolio!', 'color: #7c3aed; font-size: 20px; font-weight: bold;');
console.log('%c🚀 Built with HTML, CSS, and JavaScript', 'color: #a78bfa; font-size: 14px;');
console.log('%c💼 Interested in working together? Contact me!', 'color: #22c55e; font-size: 14px;');

// ==========================================
// Service Worker Registration (Optional - for PWA)
// ==========================================
/*
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => console.log('SW registered:', registration))
      .catch(error => console.log('SW registration failed:', error));
  });
}
*/