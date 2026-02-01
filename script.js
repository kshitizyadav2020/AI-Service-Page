// Toast Notification Function
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.className = 'toast';
    }, 3000);
}

// Form Submission Handler
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validation
    if (!name || !email || !message) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }
    
    // Success message
    showToast('Thank you! We\'ll get back to you soon.', 'success');
    
    // Reset form
    document.getElementById('contactForm').reset();
});

// Smooth Scroll to Contact Section
function scrollToContact() {
    document.getElementById('contact').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Navigation Active Link Handler
const navLinks = document.querySelectorAll('.dark-nav-link');
const sections = document.querySelectorAll('section[id]');

function setActiveNav() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

// Scroll event listener for active nav
window.addEventListener('scroll', setActiveNav);

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
        mainNav.style.display = mainNav.style.display === 'flex' ? 'none' : 'flex';
        if (mainNav.style.display === 'flex') {
            mainNav.style.flexDirection = 'column';
            mainNav.style.position = 'absolute';
            mainNav.style.top = '80px';
            mainNav.style.left = '0';
            mainNav.style.right = '0';
            mainNav.style.background = 'rgba(0, 0, 0, 0.95)';
            mainNav.style.padding = '20px';
            mainNav.style.backdropFilter = 'blur(20px)';
            mainNav.style.borderTop = '1px solid rgba(255, 255, 255, 0.1)';
        }
    });
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 992) {
            mainNav.style.display = 'none';
        }
    });
});

// Service Card Hover Effect Enhancement
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.borderColor = 'var(--brand-primary)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.borderColor = 'var(--border-subtle)';
    });
});

// Testimonial Card Hover Enhancement
const testimonialCards = document.querySelectorAll('.testimonial-card');
testimonialCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.borderColor = 'rgba(0, 255, 209, 0.3)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.borderColor = 'var(--border-subtle)';
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    setActiveNav();
    
    // Add smooth scroll to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 992) {
        mainNav.style.display = 'flex';
        mainNav.style.flexDirection = 'row';
        mainNav.style.position = 'static';
        mainNav.style.background = 'transparent';
        mainNav.style.padding = '0';
        mainNav.style.backdropFilter = 'none';
        mainNav.style.borderTop = 'none';
    } else {
        mainNav.style.display = 'none';
    }
});

// Add subtle parallax effect to hero image
window.addEventListener('scroll', function() {
    const heroImage = document.querySelector('.hero-image-container');
    if (heroImage) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        heroImage.style.transform = `translateY(${rate}px)`;
    }
});

// Form input focus effects
const formInputs = document.querySelectorAll('.form-input, .form-textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.borderColor = 'var(--brand-primary)';
        this.style.boxShadow = '0 0 0 3px rgba(0, 255, 209, 0.1)';
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.style.borderColor = 'var(--border-medium)';
            this.style.boxShadow = 'none';
        }
    });
});

console.log('AI Consulting Landing Page - Professional HTML/CSS/JS Version');
