// ==========================================================================
// Main JavaScript
// ==========================================================================

'use strict';

// DOM Elements
const burger = document.querySelector('.nav__burger');
const navMenu = document.querySelector('.nav__menu');
const header = document.querySelector('.header');

// ==========================================================================
// Mobile Menu Toggle
// ==========================================================================

if (burger) {
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav') && navMenu?.classList.contains('active')) {
        burger?.classList.remove('active');
        navMenu?.classList.remove('active');
        document.body.classList.remove('menu-open');
    }
});

// ==========================================================================
// Smooth Scroll
// ==========================================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = header?.offsetHeight || 0;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu?.classList.contains('active')) {
                    burger?.classList.remove('active');
                    navMenu?.classList.remove('active');
                    document.body.classList.remove('menu-open');
                }
            }
        }
    });
});

// ==========================================================================
// Scroll Effects
// ==========================================================================

let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 10) {
        header?.classList.add('scrolled');
    } else {
        header?.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ==========================================================================
// Intersection Observer for Animations
// ==========================================================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for fade-in animation
document.querySelectorAll('.feature-card, .features__image, .clients__logo').forEach(el => {
    observer.observe(el);
});

// ==========================================================================
// Button Ripple Effect
// ==========================================================================

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// ==========================================================================
// Logo Animation on Hover
// ==========================================================================

document.querySelectorAll('.clients__logo').forEach(logo => {
    logo.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(2deg)';
    });
    
    logo.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
});

// ==========================================================================
// Dashboard Preview Parallax Effect
// ==========================================================================

const dashboardPreview = document.querySelector('.dashboard-preview');

if (dashboardPreview) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        dashboardPreview.style.transform = `translateY(${rate}px)`;
    });
}

// ==========================================================================
// Lazy Loading Images
// ==========================================================================

if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src || img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ==========================================================================
// Performance: Reduce motion for users who prefer it
// ==========================================================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    document.documentElement.style.scrollBehavior = 'auto';
}

// ==========================================================================
// Console Easter Egg
// ==========================================================================

console.log('%c👋 Hello Developer!', 'color: #3B82F6; font-size: 20px; font-weight: bold;');
console.log('%cSpaatz - Built with ❤️', 'color: #64748B; font-size: 14px;');
