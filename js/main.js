/**
 * Global Tech Engineering - Main JavaScript
 * Premium Industrial Manufacturing Website
 */

(function() {
    'use strict';

    // ==========================================================================
    // DOM Elements
    // ==========================================================================
    const DOM = {
        preloader: document.getElementById('preloader'),
        header: document.getElementById('header'),
        navToggle: document.getElementById('navToggle'),
        navMenu: document.getElementById('navMenu'),
        navLinks: document.querySelectorAll('.nav-link'),
        backToTop: document.getElementById('backToTop'),
        contactForm: document.getElementById('contactForm'),
        inquiryForm: document.getElementById('inquiryForm'),
        inquiryModal: document.getElementById('inquiryModal'),
        modalClose: document.getElementById('modalClose'),
        toast: document.getElementById('toast'),
        productSlider: document.getElementById('productSlider'),
        prevBtn: document.getElementById('prevBtn'),
        nextBtn: document.getElementById('nextBtn'),
        sliderDots: document.getElementById('sliderDots'),
        statNumbers: document.querySelectorAll('.stat-number'),
        productBtns: document.querySelectorAll('[data-product]')
    };

    // ==========================================================================
    // Preloader
    // ==========================================================================
    function initPreloader() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                DOM.preloader.classList.add('hidden');
                document.body.classList.remove('no-scroll');
                
                // Initialize AOS after preloader
                AOS.init({
                    duration: 800,
                    easing: 'ease-out-cubic',
                    once: true,
                    offset: 50,
                    disable: 'mobile'
                });
                
                // Start counter animation
                initCounterAnimation();
            }, 500);
        });
    }

    // ==========================================================================
    // Navigation
    // ==========================================================================
    function initNavigation() {
        // Sticky header
        let lastScroll = 0;
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                DOM.header.classList.add('scrolled');
            } else {
                DOM.header.classList.remove('scrolled');
            }
            
            lastScroll = currentScroll;
        });

        // Mobile menu toggle
        DOM.navToggle.addEventListener('click', () => {
            DOM.navToggle.classList.toggle('active');
            DOM.navMenu.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });

        // Close mobile menu on link click
        DOM.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                DOM.navToggle.classList.remove('active');
                DOM.navMenu.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });

        // Active link on scroll
        const sections = document.querySelectorAll('section[id]');
        
        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;
            
            sections.forEach(section => {
                const sectionHeight = section.offsetHeight;
                const sectionTop = section.offsetTop - 150;
                const sectionId = section.getAttribute('id');
                const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                
                if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    DOM.navLinks.forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                }
            });
        });

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ==========================================================================
    // Back to Top Button
    // ==========================================================================
    function initBackToTop() {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                DOM.backToTop.classList.add('visible');
            } else {
                DOM.backToTop.classList.remove('visible');
            }
        });

        DOM.backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================================================
    // Counter Animation
    // ==========================================================================
    function initCounterAnimation() {
        const animateCounter = (element) => {
            const target = parseInt(element.getAttribute('data-count'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += step;
                if (current < target) {
                    element.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    element.textContent = target;
                }
            };
            
            updateCounter();
        };

        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        DOM.statNumbers.forEach(stat => observer.observe(stat));
    }

    // ==========================================================================
    // Product Slider
    // ==========================================================================
    function initProductSlider() {
        if (!DOM.productSlider) return;

        const cards = DOM.productSlider.querySelectorAll('.product-card');
        const totalCards = cards.length;
        let currentIndex = 0;
        let cardsPerView = getCardsPerView();
        let autoSlideInterval;

        function getCardsPerView() {
            if (window.innerWidth < 768) return 1;
            if (window.innerWidth < 992) return 2;
            return 3;
        }

        function createDots() {
            DOM.sliderDots.innerHTML = '';
            const totalDots = Math.ceil(totalCards / cardsPerView);
            
            for (let i = 0; i < totalDots; i++) {
                const dot = document.createElement('span');
                dot.classList.add('slider-dot');
                if (i === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(i));
                DOM.sliderDots.appendChild(dot);
            }
        }

        function updateSlider() {
            const cardWidth = cards[0].offsetWidth;
            const gap = 24; // var(--spacing-xl)
            const offset = currentIndex * (cardWidth + gap);
            DOM.productSlider.style.transform = `translateX(-${offset}px)`;
            
            // Update dots
            const dots = DOM.sliderDots.querySelectorAll('.slider-dot');
            const activeDotIndex = Math.floor(currentIndex / cardsPerView);
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === activeDotIndex);
            });
        }

        function goToSlide(dotIndex) {
            currentIndex = dotIndex * cardsPerView;
            if (currentIndex > totalCards - cardsPerView) {
                currentIndex = totalCards - cardsPerView;
            }
            updateSlider();
            resetAutoSlide();
        }

        function nextSlide() {
            currentIndex++;
            if (currentIndex > totalCards - cardsPerView) {
                currentIndex = 0;
            }
            updateSlider();
        }

        function prevSlide() {
            currentIndex--;
            if (currentIndex < 0) {
                currentIndex = totalCards - cardsPerView;
            }
            updateSlider();
        }

        function startAutoSlide() {
            autoSlideInterval = setInterval(nextSlide, 5000);
        }

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        }

        // Event listeners
        DOM.prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });

        DOM.nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            cardsPerView = getCardsPerView();
            createDots();
            updateSlider();
        });

        // Touch support for mobile
        let touchStartX = 0;
        let touchEndX = 0;

        DOM.productSlider.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        DOM.productSlider.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
                resetAutoSlide();
            }
        }

        // Initialize
        createDots();
        startAutoSlide();
    }

    // ==========================================================================
    // Modal
    // ==========================================================================
    function initModal() {
        // Open modal on product button click
        DOM.productBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const productName = btn.getAttribute('data-product');
                document.getElementById('inquiryProduct').value = productName;
                DOM.inquiryModal.classList.add('active');
                document.body.classList.add('no-scroll');
            });
        });

        // Close modal
        DOM.modalClose.addEventListener('click', closeModal);
        
        DOM.inquiryModal.addEventListener('click', (e) => {
            if (e.target === DOM.inquiryModal) {
                closeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && DOM.inquiryModal.classList.contains('active')) {
                closeModal();
            }
        });

        function closeModal() {
            DOM.inquiryModal.classList.remove('active');
            document.body.classList.remove('no-scroll');
        }
    }

    // ==========================================================================
    // Forms
    // ==========================================================================
    function initForms() {
        // Contact form
        if (DOM.contactForm) {
            DOM.contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                handleFormSubmit(DOM.contactForm);
            });
        }

        // Inquiry form
        if (DOM.inquiryForm) {
            DOM.inquiryForm.addEventListener('submit', (e) => {
                e.preventDefault();
                handleFormSubmit(DOM.inquiryForm);
                DOM.inquiryModal.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        }

        function handleFormSubmit(form) {
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                // Reset form
                form.reset();
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Show success toast
                showToast('Message sent successfully! We will get back to you soon.');
            }, 1500);
        }
    }

    // ==========================================================================
    // Toast Notification
    // ==========================================================================
    function showToast(message) {
        const toastContent = DOM.toast.querySelector('.toast-content span');
        toastContent.textContent = message;
        
        DOM.toast.classList.add('active');
        
        setTimeout(() => {
            DOM.toast.classList.remove('active');
        }, 4000);
    }

    // ==========================================================================
    // Parallax Effect for Hero
    // ==========================================================================
    function initParallax() {
        const hero = document.querySelector('.hero-bg');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            if (scrolled < window.innerHeight) {
                hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });
    }

    // ==========================================================================
    // Lazy Loading Images
    // ==========================================================================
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

    // ==========================================================================
    // Form Validation
    // ==========================================================================
    function initFormValidation() {
        const inputs = document.querySelectorAll('input[required], textarea[required]');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                validateInput(input);
            });

            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    validateInput(input);
                }
            });
        });

        function validateInput(input) {
            const value = input.value.trim();
            let isValid = true;

            if (!value) {
                isValid = false;
            } else if (input.type === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                isValid = emailRegex.test(value);
            }

            if (!isValid) {
                input.classList.add('error');
                input.style.borderColor = '#ef4444';
            } else {
                input.classList.remove('error');
                input.style.borderColor = '';
            }

            return isValid;
        }
    }

    // ==========================================================================
    // Reveal Animations on Scroll
    // ==========================================================================
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // ==========================================================================
    // Cursor Effects (Desktop Only)
    // ==========================================================================
    function initCursorEffects() {
        if (window.matchMedia('(pointer: fine)').matches) {
            const buttons = document.querySelectorAll('.btn, .nav-link, .social-link');
            
            buttons.forEach(btn => {
                btn.addEventListener('mouseenter', () => {
                    btn.style.transform = 'scale(1.02)';
                });
                
                btn.addEventListener('mouseleave', () => {
                    btn.style.transform = '';
                });
            });
        }
    }

    // ==========================================================================
    // Performance Optimizations
    // ==========================================================================
    function initPerformanceOptimizations() {
        // Throttle scroll events
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    // Scroll-based updates here
                    ticking = false;
                });
                ticking = true;
            }
        });

        // Preload critical images
        const criticalImages = [
            'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&h=1080&fit=crop'
        ];

        criticalImages.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }

    // ==========================================================================
    // Accessibility Enhancements
    // ==========================================================================
    function initAccessibility() {
        // Focus trap for modal
        const modal = DOM.inquiryModal;
        const focusableElements = modal.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];

        modal.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusable) {
                        e.preventDefault();
                        lastFocusable.focus();
                    }
                } else {
                    if (document.activeElement === lastFocusable) {
                        e.preventDefault();
                        firstFocusable.focus();
                    }
                }
            }
        });

        // Skip to content link
        const skipLink = document.createElement('a');
        skipLink.href = '#home';
        skipLink.className = 'skip-link';
        skipLink.textContent = 'Skip to main content';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 0;
            padding: 8px 16px;
            background: var(--color-accent-orange);
            color: white;
            z-index: 9999;
            transition: top 0.3s;
        `;
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '0';
        });
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
        });
        document.body.insertBefore(skipLink, document.body.firstChild);

        // Announce dynamic content changes
        const announcer = document.createElement('div');
        announcer.setAttribute('aria-live', 'polite');
        announcer.setAttribute('aria-atomic', 'true');
        announcer.className = 'sr-only';
        announcer.style.cssText = `
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        `;
        document.body.appendChild(announcer);
    }

    // ==========================================================================
    // Initialize All Functions
    // ==========================================================================
    function init() {
        initPreloader();
        initNavigation();
        initBackToTop();
        initProductSlider();
        initModal();
        initForms();
        initFormValidation();
        initParallax();
        initLazyLoading();
        initScrollReveal();
        initCursorEffects();
        initPerformanceOptimizations();
        initAccessibility();
    }

    // Start the application
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
