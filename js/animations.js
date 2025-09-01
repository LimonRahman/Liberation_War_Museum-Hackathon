// Advanced Animations and Interactive Effects

document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    setupScrollAnimations();
    setupHoverEffects();
    setupParallaxEffects();
    setupCounterAnimations();
});

// Initialize all animations
function initializeAnimations() {
    // Add animation classes to elements
    addAnimationClasses();
    
    // Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100,
            delay: 0
        });
    }
    
    // Setup intersection observers
    setupIntersectionObservers();
}

// Add animation classes to elements
function addAnimationClasses() {
    // Add stagger animations to lists
    const staggerLists = document.querySelectorAll('.stagger-list');
    staggerLists.forEach((list, listIndex) => {
        const items = list.querySelectorAll('li');
        items.forEach((item, itemIndex) => {
            item.style.animationDelay = `${(listIndex * 0.1) + (itemIndex * 0.1)}s`;
        });
    });
    
    // Add hover effects to interactive cards
    const interactiveCards = document.querySelectorAll('.interactive-card');
    interactiveCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Setup scroll animations
function setupScrollAnimations() {
    // Parallax scrolling effect
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-speed') || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
    
    // Scroll-triggered animations
    const scrollElements = document.querySelectorAll('[data-scroll-animation]');
    scrollElements.forEach(element => {
        const animation = element.getAttribute('data-scroll-animation');
        const threshold = element.getAttribute('data-threshold') || 0.5;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    element.classList.add(animation);
                }
            });
        }, { threshold: parseFloat(threshold) });
        
        observer.observe(element);
    });
}

// Setup hover effects
function setupHoverEffects() {
    // Glow effect on hover
    const glowElements = document.querySelectorAll('.glow-on-hover');
    glowElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 0 20px rgba(46, 125, 50, 0.5)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });
    
    // Scale effect on hover
    const scaleElements = document.querySelectorAll('.hover-scale');
    scaleElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Rotate effect on hover
    const rotateElements = document.querySelectorAll('.hover-rotate');
    rotateElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'rotate(5deg)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'rotate(0deg)';
        });
    });
}

// Setup parallax effects
function setupParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    parallaxElements.forEach(element => {
        const speed = element.getAttribute('data-speed') || 0.5;
        
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * speed;
            element.style.transform = `translateY(${rate}px)`;
        });
    });
}

// Setup counter animations
function setupCounterAnimations() {
    const counters = document.querySelectorAll('.counter');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = parseInt(counter.getAttribute('data-duration')) || 2000;
                const increment = target / (duration / 16);
                
                animateCounter(counter, target, increment);
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Animate counter
function animateCounter(counter, target, increment) {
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
    
    updateCounter();
}

// Setup intersection observers
function setupIntersectionObservers() {
    // Fade in elements
    const fadeElements = document.querySelectorAll('.fade-in');
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
            }
        });
    }, { threshold: 0.1 });
    
    fadeElements.forEach(element => {
        fadeObserver.observe(element);
    });
    
    // Slide in elements
    const slideElements = document.querySelectorAll('.slide-in');
    const slideObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-in-visible');
            }
        });
    }, { threshold: 0.1 });
    
    slideElements.forEach(element => {
        slideObserver.observe(element);
    });
    
    // Bounce in elements
    const bounceElements = document.querySelectorAll('.bounce-in');
    const bounceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('bounce-in-visible');
            }
        });
    }, { threshold: 0.1 });
    
    bounceElements.forEach(element => {
        bounceObserver.observe(element);
    });
}

// Advanced animation functions
function animateElement(element, animation, duration = 1000, delay = 0) {
    return new Promise((resolve) => {
        setTimeout(() => {
            element.style.animation = `${animation} ${duration}ms ease-in-out`;
            element.addEventListener('animationend', resolve, { once: true });
        }, delay);
    });
}

function animateSequence(elements, animation, stagger = 100) {
    const promises = elements.map((element, index) => {
        return animateElement(element, animation, 1000, index * stagger);
    });
    
    return Promise.all(promises);
}

// Text animation functions
function typeWriter(element, text, speed = 100) {
    return new Promise((resolve) => {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                resolve();
            }
        }
        
        type();
    });
}

function animateText(element, texts, speed = 2000) {
    let currentIndex = 0;
    
    function animate() {
        typeWriter(element, texts[currentIndex]).then(() => {
            setTimeout(() => {
                currentIndex = (currentIndex + 1) % texts.length;
                animate();
            }, speed);
        });
    }
    
    animate();
}

// Morphing animations
function morphElement(element, targetClass, duration = 500) {
    return new Promise((resolve) => {
        element.style.transition = `all ${duration}ms ease-in-out`;
        element.classList.add(targetClass);
        
        setTimeout(resolve, duration);
    });
}

// Loading animations
function showLoadingSpinner(container) {
    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    container.appendChild(spinner);
    
    return spinner;
}

function hideLoadingSpinner(spinner) {
    if (spinner && spinner.parentNode) {
        spinner.parentNode.removeChild(spinner);
    }
}

// Progress bar animation
function animateProgressBar(progressBar, target, duration = 2000) {
    return new Promise((resolve) => {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        function updateProgress() {
            current += increment;
            if (current < target) {
                progressBar.style.width = current + '%';
                requestAnimationFrame(updateProgress);
            } else {
                progressBar.style.width = target + '%';
                resolve();
            }
        }
        
        updateProgress();
    });
}

// Particle effects
function createParticleEffect(container, count = 50) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random animation delay
        particle.style.animationDelay = Math.random() * 2 + 's';
        
        container.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 3000);
    }
}

// Confetti effect
function createConfettiEffect(container) {
    const colors = ['#2E7D32', '#D32F2F', '#FFD700', '#1976D2', '#7B1FA2'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        
        container.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 5000);
    }
}

// Smooth scroll to element
function smoothScrollTo(element, duration = 1000) {
    const targetPosition = element.offsetTop;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;
    
    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = ease(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }
    
    function ease(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }
    
    requestAnimationFrame(animation);
}

// Page transition effects
function pageTransition(direction = 'fade') {
    const transition = document.createElement('div');
    transition.className = `page-transition ${direction}`;
    document.body.appendChild(transition);
    
    return new Promise((resolve) => {
        setTimeout(() => {
            transition.classList.add('active');
            setTimeout(() => {
                transition.remove();
                resolve();
            }, 500);
        }, 100);
    });
}

// Utility functions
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export animation functions
window.AnimationUtils = {
    animateElement,
    animateSequence,
    typeWriter,
    animateText,
    morphElement,
    showLoadingSpinner,
    hideLoadingSpinner,
    animateProgressBar,
    createParticleEffect,
    createConfettiEffect,
    smoothScrollTo,
    pageTransition,
    debounce,
    throttle
};
