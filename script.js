// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Navbar functionality
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.querySelector('.navbar');

// Toggle mobile menu
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Update active nav link
    updateActiveNavLink();
});

// Update active nav link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

// Counter animation for statistics
function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        // Trigger animation when element comes into view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
}

// Call counter animation
animateCounters();

// Testimonials slider
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function showTestimonial(index) {
    testimonialCards.forEach(card => {
        card.classList.remove('active', 'prev');
    });

    testimonialCards[index].classList.add('active');

    // Add animation class to previous slide
    if (currentTestimonial > index) {
        testimonialCards[index].classList.add('prev');
    }

    currentTestimonial = index;
}

function nextTestimonial() {
    let next = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(next);
}

function prevTestimonial() {
    let prev = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
    showTestimonial(prev);
}

// Auto-slide testimonials every 5 seconds
let testimonialInterval = setInterval(nextTestimonial, 5000);

// Reset interval on manual navigation
const testimonialBtns = [prevBtn, nextBtn];
testimonialBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        clearInterval(testimonialInterval);
        testimonialInterval = setInterval(nextTestimonial, 5000);
    });
});

prevBtn.addEventListener('click', prevTestimonial);
nextBtn.addEventListener('click', nextTestimonial);

// Contact form handling
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);

    // Simulate form submission (in real scenario, this would send to backend)
    formMessage.textContent = 'Sending your message...';
    formMessage.classList.add('success');
    formMessage.style.display = 'block';

    // Simulate delay
    setTimeout(() => {
        formMessage.textContent = '✓ Thank you! Your message has been sent successfully. We\'ll get back to you soon!';
        formMessage.classList.remove('error');
        formMessage.classList.add('success');

        // Reset form
        contactForm.reset();

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }, 1500);
});

// Smooth scroll for buttons
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-appointment').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.classList.contains('btn-appointment') || this.textContent.includes('Book')) {
            e.preventDefault();
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add ripple effect to buttons
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    button.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple to all buttons
document.querySelectorAll('.btn, .service-link, .nav-link').forEach(element => {
    element.addEventListener('click', createRipple);
});

// Service cards interaction
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach((card, index) => {
    card.addEventListener('mouseenter', function() {
        serviceCards.forEach((c, i) => {
            if (i !== index) {
                c.style.opacity = '0.6';
            }
        });
    });

    card.addEventListener('mouseleave', function() {
        serviceCards.forEach(c => {
            c.style.opacity = '1';
        });
    });
});

// Parallax effect for hero section
const hero = document.querySelector('.hero');
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    if (scrollPosition < window.innerHeight) {
        hero.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }
});

// Add ripple effect styling
const style = document.createElement('style');
style.textContent = `
    .btn, .service-link, .nav-link {
        position: relative;
        overflow: hidden;
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.7);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    .nav-link.active {
        color: var(--primary-color);
    }
`;
document.head.appendChild(style);

// Scroll reveal for images
const images = document.querySelectorAll('.image-placeholder');
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            imageObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

images.forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 1s ease-in';
    imageObserver.observe(img);
});

// Add scroll animation to text elements
const textElements = document.querySelectorAll('.hero-title, .hero-subtitle, .section-header h2, .section-header p');
const textObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
        }
    });
}, { threshold: 0.1 });

textElements.forEach(el => {
    textObserver.observe(el);
});

// Add fadeInUp animation
const fadeInUpStyle = document.createElement('style');
fadeInUpStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(fadeInUpStyle);

// Keyboard navigation for testimonials
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevTestimonial();
    } else if (e.key === 'ArrowRight') {
        nextTestimonial();
    }
});

// Handle form input focus effects
const inputs = document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea');
inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });

    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageElements = document.querySelectorAll('[data-src]');
    const imageObserverLazy = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserverLazy.unobserve(img);
            }
        });
    });

    imageElements.forEach(img => imageObserverLazy.observe(img));
}

// Page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease-in';
});

// Prevent body scroll when mobile menu is open
const htmlElement = document.documentElement;
navToggle.addEventListener('click', () => {
    if (navMenu.classList.contains('active')) {
        htmlElement.style.overflow = 'hidden';
    } else {
        htmlElement.style.overflow = 'auto';
    }
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    const isClickOnMenu = navMenu.contains(e.target);
    const isClickOnToggle = navToggle.contains(e.target);

    if (!isClickOnMenu && !isClickOnToggle && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        htmlElement.style.overflow = 'auto';
    }
});

// Performance optimization: Debounce scroll events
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

// Optimize scroll event listener
window.addEventListener('scroll', debounce(() => {
    updateActiveNavLink();
}, 10));

// Add loading animation
const pageLoadAnimation = () => {
    const elements = document.querySelectorAll('[data-aos]');
    elements.forEach((el, index) => {
        el.style.animationDelay = `${index * 50}ms`;
    });
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', pageLoadAnimation);
} else {
    pageLoadAnimation();
}

// Console welcome message
console.log('%c✨ Welcome to SmileCare Dental Clinic ✨', 'color: #2563eb; font-size: 16px; font-weight: bold; text-shadow: 0 0 10px rgba(37, 99, 235, 0.5);');
console.log('%cProfessional dental services at your fingertips', 'color: #0891b2; font-size: 12px;');
console.log('%cBook your appointment today!', 'color: #10b981; font-size: 12px; font-weight: bold;');
