// Guåhan.TECH Interactive Scripts

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Hero buttons functionality
    const heroButtons = document.querySelectorAll('.hero-buttons button');
    heroButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent.includes('Services')) {
                document.querySelector('#services').scrollIntoView({
                    behavior: 'smooth'
                });
            } else if (this.textContent.includes('Community')) {
                document.querySelector('#contact').scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Service buttons functionality
    const serviceButtons = document.querySelectorAll('.btn-service');
    serviceButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Scroll to contact section and highlight appropriate option
            document.querySelector('#contact').scrollIntoView({
                behavior: 'smooth'
            });
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // Contact option selection
    const contactOptions = document.querySelectorAll('.contact-option');
    contactOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all options
            contactOptions.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to clicked option
            this.classList.add('active');
            
            // Update form placeholder based on selection
            const formType = this.getAttribute('data-form');
            updateFormPlaceholder(formType);
        });
    });

    // Navigation background opacity on scroll
    const nav = document.querySelector('.nav-container');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            nav.style.background = 'rgba(10, 10, 10, 0.98)';
        } else {
            nav.style.background = 'rgba(10, 10, 10, 0.95)';
        }
        
        // Hide nav on scroll down, show on scroll up
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // Add glow effect to service cards on hover
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 0 30px rgba(0, 212, 255, 0.5), inset 0 0 20px rgba(0, 212, 255, 0.1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });

    // Parallax effect for hero background
    const heroBackground = document.querySelector('.hero-background');
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        heroBackground.style.transform = `translateY(${rate}px)`;
    });

    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const fullText = 'Welcome to Guåhan.TECH';
        const beforeHighlight = 'Welcome to ';
        const highlightText = 'Guåhan.TECH';
        
        heroTitle.innerHTML = '';
        heroTitle.style.borderRight = '2px solid #00d4ff';
        
        let i = 0;
        function typeWriter() {
            if (i < beforeHighlight.length) {
                heroTitle.innerHTML = beforeHighlight.substring(0, i + 1);
                i++;
                setTimeout(typeWriter, 50);
            } else if (i < fullText.length) {
                const highlightPart = highlightText.substring(0, i - beforeHighlight.length + 1);
                heroTitle.innerHTML = beforeHighlight + '<span class="highlight">' + highlightPart + '</span>';
                i++;
                setTimeout(typeWriter, 50);
            } else {
                setTimeout(() => {
                    heroTitle.style.borderRight = 'none';
                }, 500);
            }
        }
        
        // Start typing effect after page load
        setTimeout(typeWriter, 1000);
    }

    // Add intersection observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe service cards, news sections, and other elements
    const animatedElements = document.querySelectorAll('.service-card, .news-column, .lawrence-quote, .contact-option');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });

    // Add click effects to buttons
    const buttons = document.querySelectorAll('button, .btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(0, 212, 255, 0.6);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Mobile menu toggle (if needed later)
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Form validation and enhancement (for future form implementation)
    function updateFormPlaceholder(formType) {
        const formContainer = document.querySelector('.form-container .placeholder-content h3');
        const formDescription = document.querySelector('.form-container .placeholder-content p');
        
        if (formContainer && formDescription) {
            switch(formType) {
                case 'training':
                    formContainer.textContent = 'Training Request Form';
                    formDescription.textContent = 'Request information about our AI education programs';
                    break;
                case 'services':
                    formContainer.textContent = 'Service Request Form';
                    formDescription.textContent = 'Get a consultation for your digital transformation needs';
                    break;
                case 'community':
                    formContainer.textContent = 'Community Registration Form';
                    formDescription.textContent = 'Join our growing tech community across multiple platforms';
                    break;
                default:
                    formContainer.textContent = 'Contact Form';
                    formDescription.textContent = 'Form integration with Tally.so or similar service';
            }
        }
    }

    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-nav');
    });

    // Performance optimization: Debounce scroll events
    let scrollTimer = null;
    const originalScrollHandler = window.onscroll;
    
    window.addEventListener('scroll', function() {
        if (scrollTimer !== null) {
            clearTimeout(scrollTimer);
        }
        scrollTimer = setTimeout(function() {
            // Scroll handling code here
        }, 10);
    });

    console.log('Guåhan.TECH initialized successfully! 🏝️⚡');
});

// Add ripple animation CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    .keyboard-nav *:focus {
        outline: 2px solid var(--accent-blue);
        outline-offset: 2px;
    }
    
    .contact-option.active {
        border-color: var(--accent-cyan);
        background: linear-gradient(135deg, var(--tertiary-bg), rgba(0, 212, 255, 0.1));
        transform: translateY(-3px);
        box-shadow: 0 0 30px rgba(0, 212, 255, 0.5);
    }
`;
document.head.appendChild(rippleStyle);