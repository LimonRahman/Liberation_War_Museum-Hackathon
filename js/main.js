// Main JavaScript for Liberation War Museum

// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const languageToggle = document.getElementById('language-toggle');
const searchToggle = document.getElementById('search-toggle');
const searchBar = document.getElementById('search-bar');
const searchInput = document.getElementById('search-input');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const scrollProgress = document.createElement('div');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    initializeAOS();
    setupScrollProgress();
    setupCounters();
});

// Initialize the application
function initializeApp() {
    // Set initial theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    // Set initial language
    const savedLanguage = localStorage.getItem('language') || 'en';
    updateLanguage(savedLanguage);
    
    // Add scroll progress bar
    scrollProgress.className = 'scroll-progress';
    document.body.appendChild(scrollProgress);
    
    // Initialize navigation active state
    setActiveNavigation();
}

// Setup event listeners
function setupEventListeners() {
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Language toggle
    languageToggle.addEventListener('click', toggleLanguage);
    
    // Search toggle
    searchToggle.addEventListener('click', toggleSearch);
    
    // Search input
    searchInput.addEventListener('input', handleSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Mobile menu toggle
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Close search bar when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchBar.contains(e.target) && !searchToggle.contains(e.target)) {
            closeSearch();
        }
    });
    
    // Smooth scrolling for anchor links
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
    
    // Window scroll events
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
}

// Theme functionality
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Add transition effect
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 300);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// Language functionality
function toggleLanguage() {
    const currentLang = localStorage.getItem('language') || 'en';
    const newLang = currentLang === 'en' ? 'bn' : 'en';
    
    updateLanguage(newLang);
    localStorage.setItem('language', newLang);
}

function updateLanguage(lang) {
    const langText = languageToggle.querySelector('span');
    langText.textContent = lang.toUpperCase();
    
    // Update page content based on language
    updatePageContent(lang);
}

function updatePageContent(lang) {
    // This would contain translations for different languages
    const translations = {
        en: {
            'nav-home': 'Home',
            'nav-timeline': 'Timeline',
            'nav-gallery': 'Gallery',
            'nav-heroes': 'Heroes',
            'nav-map': 'Map',
            'nav-quiz': 'Quiz',
            'nav-stories': 'Stories',
            'nav-education': 'Education',
            'nav-events': 'Events',
            'nav-about': 'About'
        },
        bn: {
            'nav-home': 'হোম',
            'nav-timeline': 'সময়রেখা',
            'nav-gallery': 'গ্যালারি',
            'nav-heroes': 'বীরগণ',
            'nav-map': 'মানচিত্র',
            'nav-quiz': 'কুইজ',
            'nav-stories': 'গল্প',
            'nav-education': 'শিক্ষা',
            'nav-events': 'ইভেন্ট',
            'nav-about': 'সম্পর্কে'
        }
    };
    
    // Update navigation text
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const key = link.getAttribute('data-translate');
        if (key && translations[lang][key]) {
            link.textContent = translations[lang][key];
        }
    });
}

// Search functionality
function toggleSearch() {
    if (searchBar.classList.contains('active')) {
        closeSearch();
    } else {
        openSearch();
    }
}

function openSearch() {
    searchBar.classList.add('active');
    searchInput.focus();
    searchToggle.classList.add('active');
}

function closeSearch() {
    searchBar.classList.remove('active');
    searchInput.value = '';
    searchToggle.classList.remove('active');
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    
    // Real-time search functionality
    if (query.length > 2) {
        performSearch(query);
    }
}

function performSearch(query = null) {
    const searchTerm = query || searchInput.value.toLowerCase();
    
    if (searchTerm.length < 3) return;
    
    // Search through different sections
    const results = searchContent(searchTerm);
    displaySearchResults(results);
}

function searchContent(query) {
    // This would search through your content
    // For now, we'll simulate search results
    const mockResults = [
        { title: 'March 7 Speech', type: 'timeline', url: 'timeline.html#march7' },
        { title: 'Operation Searchlight', type: 'timeline', url: 'timeline.html#searchlight' },
        { title: 'Sheikh Mujibur Rahman', type: 'hero', url: 'heroes.html#mujib' },
        { title: 'Liberation War Documents', type: 'gallery', url: 'gallery.html#documents' }
    ];
    
    return mockResults.filter(result => 
        result.title.toLowerCase().includes(query)
    );
}

function displaySearchResults(results) {
    // Create and display search results modal
    const modal = document.createElement('div');
    modal.className = 'search-results-modal';
    modal.innerHTML = `
        <div class="search-results-content">
            <div class="search-results-header">
                <h3>Search Results</h3>
                <button class="close-results">&times;</button>
            </div>
            <div class="search-results-list">
                ${results.map(result => `
                    <a href="${result.url}" class="search-result-item">
                        <span class="result-type">${result.type}</span>
                        <span class="result-title">${result.title}</span>
                    </a>
                `).join('')}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    modal.querySelector('.close-results').addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Mobile menu functionality
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Scroll functionality
function handleScroll() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // Update scroll progress
    scrollProgress.style.width = scrollPercent + '%';
    
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    if (scrollTop > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Animate counters when in view
    animateCountersOnScroll();
}

function handleResize() {
    // Close mobile menu on resize
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
}

// AOS (Animate On Scroll) initialization
function initializeAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }
}

// Scroll progress setup
function setupScrollProgress() {
    // Already added in initializeApp()
}

// Counter animation setup
function setupCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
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
        
        // Start animation when counter is in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

function animateCountersOnScroll() {
    const counters = document.querySelectorAll('.counter:not(.animated)');
    counters.forEach(counter => {
        const rect = counter.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            counter.classList.add('animated');
            // Trigger counter animation
        }
    });
}

// Navigation active state
function setActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === 'index.html' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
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

// Throttled scroll handler
const throttledScrollHandler = throttle(handleScroll, 16);

// Export functions for use in other modules
window.MuseumApp = {
    toggleTheme,
    toggleLanguage,
    performSearch,
    setActiveNavigation
};
