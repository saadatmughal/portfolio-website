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
  initFormValidation();
  initSmoothScrolling();
  initScrollToTop();
  initAnimations();
  updateYear();
  initTypingEffect();
});

// ==========================================
// Mobile Menu Toggle
// ==========================================
function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      
      // Toggle menu
      this.setAttribute('aria-expanded', !isExpanded);
      mobileMenu.classList.toggle('active');
      mobileMenu.setAttribute('aria-hidden', isExpanded);
      
      // Animate hamburger
      const lines = this.querySelectorAll('.hamburger-line');
      if (!isExpanded) {
        lines[0].style.transform = 'rotate(45deg) translateY(10px)';
        lines[1].style.opacity = '0';
        lines[2].style.transform = 'rotate(-45deg) translateY(-10px)';
      } else {
        lines[0].style.transform = 'none';
        lines[1].style.opacity = '1';
        lines[2].style.transform = 'none';
      }
    });

    // Close menu when clicking on a link
    mobileLinks.forEach(link => {
      link.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
        mobileMenu.setAttribute('aria-hidden', 'true');
        menuToggle.setAttribute('aria-expanded', 'false');
        
        // Reset hamburger
        const lines = menuToggle.querySelectorAll('.hamburger-line');
        lines[0].style.transform = 'none';
        lines[1].style.opacity = '1';
        lines[2].style.transform = 'none';
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      if (!menuToggle.contains(event.target) && !mobileMenu.contains(event.target)) {
        if (mobileMenu.classList.contains('active')) {
          mobileMenu.classList.remove('active');
          mobileMenu.setAttribute('aria-hidden', 'true');
          menuToggle.setAttribute('aria-expanded', 'false');
          
          // Reset hamburger
          const lines = menuToggle.querySelectorAll('.hamburger-line');
          lines[0].style.transform = 'none';
          lines[1].style.opacity = '1';
          lines[2].style.transform = 'none';
        }
      }
    });
  }
}

// ==========================================
// Scroll Effects (Header & Animations)
// ==========================================
function initScrollEffects() {
  const header = document.querySelector('.header');
  let lastScroll = 0;

  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;

    // Add shadow to header when scrolled
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Hide/show header on scroll (optional)
    // Uncomment if you want auto-hiding header
    /*
    if (currentScroll > lastScroll && currentScroll > 100) {
      header.style.transform = 'translateY(-100%)';
    } else {
      header.style.transform = 'translateY(0)';
    }
    */

    lastScroll = currentScroll;

    // Animate elements on scroll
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
  const elements = document.querySelectorAll('.timeline-item, .project-card, .cert-card, .interest-card, .highlight-card, .skill-category');
  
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
        
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = target.offsetTop - headerHeight - 20;
        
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
// Contact Form Validation
// ==========================================
function initFormValidation() {
  const form = document.getElementById('contactForm');
  
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form fields
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      
      // Reset previous errors
      clearErrors();
      
      let isValid = true;

      // Validate name
      if (name.value.trim() === '') {
        showError(name, 'Please enter your name');
        isValid = false;
      } else if (name.value.trim().length < 2) {
        showError(name, 'Name must be at least 2 characters');
        isValid = false;
      }

      // Validate email
      if (email.value.trim() === '') {
        showError(email, 'Please enter your email');
        isValid = false;
      } else if (!isValidEmail(email.value.trim())) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
      }

      // Validate message
      if (message.value.trim() === '') {
        showError(message, 'Please enter your message');
        isValid = false;
      } else if (message.value.trim().length < 10) {
        showError(message, 'Message must be at least 10 characters');
        isValid = false;
      }

      // If form is valid, submit it
      if (isValid) {
        // Show success message
        showSuccessMessage();
        
        // Reset form
        form.reset();
        
        // In a real application, you would send the form data to a server here
        // Example: sendFormData(name.value, email.value, message.value);
      }
    });

    // Real-time validation on blur
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', function() {
        if (this.value.trim() !== '') {
          validateField(this);
        }
      });

      // Remove error on input
      input.addEventListener('input', function() {
        if (this.classList.contains('error')) {
          this.classList.remove('error');
          const errorElement = document.getElementById(`${this.id}-error`);
          if (errorElement) {
            errorElement.style.display = 'none';
          }
        }
      });
    });
  }
}

// Validate individual field
function validateField(field) {
  const value = field.value.trim();
  
  if (field.id === 'name') {
    if (value === '') {
      showError(field, 'Please enter your name');
    } else if (value.length < 2) {
      showError(field, 'Name must be at least 2 characters');
    }
  } else if (field.id === 'email') {
    if (value === '') {
      showError(field, 'Please enter your email');
    } else if (!isValidEmail(value)) {
      showError(field, 'Please enter a valid email address');
    }
  } else if (field.id === 'message') {
    if (value === '') {
      showError(field, 'Please enter your message');
    } else if (value.length < 10) {
      showError(field, 'Message must be at least 10 characters');
    }
  }
}

// Show error message
function showError(input, message) {
  input.classList.add('error');
  const errorElement = document.getElementById(`${input.id}-error`);
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.style.display = 'block';
  }
}

// Clear all errors
function clearErrors() {
  const inputs = document.querySelectorAll('.form-input');
  inputs.forEach(input => {
    input.classList.remove('error');
  });
  
  const errors = document.querySelectorAll('.form-error');
  errors.forEach(error => {
    error.style.display = 'none';
  });
}

// Email validation
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Show success message
function showSuccessMessage() {
  const form = document.getElementById('contactForm');
  
  // Create success message element
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message';
  successDiv.style.cssText = `
    padding: 1rem 1.5rem;
    background: linear-gradient(135deg, #10b981, #059669);
    color: white;
    border-radius: 0.75rem;
    margin-top: 1rem;
    font-weight: 600;
    text-align: center;
    animation: fadeInUp 0.5s ease;
  `;
  successDiv.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
      <svg style="width: 1.5rem; height: 1.5rem;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
      </svg>
      <span>Thank you! Your message has been sent successfully.</span>
    </div>
  `;
  
  // Insert after form
  form.parentNode.insertBefore(successDiv, form.nextSibling);
  
  // Remove after 5 seconds
  setTimeout(() => {
    successDiv.style.opacity = '0';
    successDiv.style.transform = 'translateY(-10px)';
    successDiv.style.transition = 'all 0.5s ease';
    setTimeout(() => successDiv.remove(), 500);
  }, 5000);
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
// Typing Effect for Hero Title (Optional)
// ==========================================
function initTypingEffect() {
  const typingElement = document.querySelector('.hero-subtitle');
  
  if (typingElement) {
    const text = typingElement.textContent;
    const roles = [
      'Software Engineer & Front-End Developer',
      'Web Developer & Problem Solver',
      'UI/UX Enthusiast & Coder',
      'Software Engineer & Front-End Developer'
    ];
    
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let currentRole = roles[roleIndex];

    function type() {
      if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      let typeSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 2000; // Pause at end
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        currentRole = roles[roleIndex];
        typeSpeed = 500; // Pause before typing next role
      }

      // Uncomment to enable typing effect
      // setTimeout(type, typeSpeed);
    }

    // Uncomment to start typing effect
    // type();
  }
}

// ==========================================
// Particle Background Effect (Optional)
// ==========================================
function createParticles() {
  const heroSection = document.querySelector('.hero-section');
  
  if (heroSection) {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    particlesContainer.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      pointer-events: none;
      z-index: 0;
    `;
    
    // Create particles
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 6 + 2}px;
        height: ${Math.random() * 6 + 2}px;
        background: rgba(99, 102, 241, ${Math.random() * 0.5 + 0.1});
        border-radius: 50%;
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        animation: float ${Math.random() * 10 + 10}s linear infinite;
        animation-delay: ${Math.random() * 5}s;
      `;
      particlesContainer.appendChild(particle);
    }
    
    // Add CSS for float animation
    if (!document.getElementById('particle-animation')) {
      const style = document.createElement('style');
      style.id = 'particle-animation';
      style.textContent = `
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }
    
    heroSection.insertBefore(particlesContainer, heroSection.firstChild);
  }
}

// Uncomment to enable particles
// createParticles();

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
// Add CSS for Active Navigation
// ==========================================
const activeNavStyle = document.createElement('style');
activeNavStyle.textContent = `
  .nav-link.active {
    color: var(--primary);
  }
  .nav-link.active::after {
    width: 100%;
  }
  .mobile-link.active {
    color: var(--primary);
    font-weight: 600;
  }
`;
document.head.appendChild(activeNavStyle);

// ==========================================
// Lazy Loading Images (Optional)
// ==========================================
function initLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
}

// Uncomment to enable lazy loading
// initLazyLoading();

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
console.log('%c👋 Welcome to Saadat Ali\'s Portfolio!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%c🚀 Built with HTML, CSS, and JavaScript', 'color: #ec4899; font-size: 14px;');
console.log('%c💼 Interested in working together? Contact me!', 'color: #10b981; font-size: 14px;');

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