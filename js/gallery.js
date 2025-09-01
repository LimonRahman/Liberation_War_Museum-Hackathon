// Gallery Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeGallery();
    setupGalleryFilters();
    setupLightbox();
    setupGalleryInteractions();
});

// Initialize gallery functionality
function initializeGallery() {
    // Add intersection observer for gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                animateGalleryItem(entry.target);
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    });
    
    galleryItems.forEach(item => {
        observer.observe(item);
    });
    
    // Initialize gallery data
    setupGalleryData();
}

// Setup gallery filters
function setupGalleryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter gallery items
            filterGalleryItems(filter, galleryItems);
        });
    });
}

// Filter gallery items based on category
function filterGalleryItems(filter, items) {
    items.forEach(item => {
        const category = item.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            item.classList.remove('filtered-out');
            item.classList.add('filtered-in');
        } else {
            item.classList.add('filtered-out');
            item.classList.remove('filtered-in');
        }
    });
    
    // Animate filtered items
    setTimeout(() => {
        const visibleItems = document.querySelectorAll('.gallery-item.filtered-in');
        visibleItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, index * 100);
        });
    }, 300);
}

// Setup lightbox functionality
function setupLightbox() {
    // Create lightbox container if it doesn't exist
    if (!document.getElementById('lightbox')) {
        const lightbox = document.createElement('div');
        lightbox.id = 'lightbox';
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close" onclick="closeLightbox()">
                    <i class="fas fa-times"></i>
                </button>
                <div class="lightbox-image">
                    <img id="lightbox-img" src="" alt="">
                </div>
                <div class="lightbox-info">
                    <h3 id="lightbox-title"></h3>
                    <p id="lightbox-description"></p>
                    <div class="lightbox-meta">
                        <span id="lightbox-date"></span>
                        <span id="lightbox-category"></span>
                    </div>
                </div>
                <div class="lightbox-navigation">
                    <button class="nav-btn prev" onclick="previousImage()">
                        <i class="fas fa-chevron-left"></i>
                    </button>
                    <button class="nav-btn next" onclick="nextImage()">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(lightbox);
    }
    
    // Close lightbox on background click
    const lightbox = document.getElementById('lightbox');
    lightbox.addEventListener('click', function(e) {
        if (e.target === this) {
            closeLightbox();
        }
    });
    
    // Close lightbox on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });
}

// Setup gallery interactions
function setupGalleryInteractions() {
    // Gallery card hover effects
    const galleryCards = document.querySelectorAll('.gallery-card');
    
    galleryCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotateX(5deg) rotateY(5deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
        });
    });
    
    // Zoom button interactions
    const zoomButtons = document.querySelectorAll('.zoom-btn');
    zoomButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const imageId = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            openLightbox(imageId);
        });
    });
}

// Setup gallery data
function setupGalleryData() {
    // Gallery exhibit database
    window.galleryData = {
        'rifle-1971': {
            title: 'Liberation War Rifle',
            description: 'Standard issue rifle used by freedom fighters during the liberation war. This weapon was crucial in the guerrilla warfare tactics employed by the Mukti Bahini.',
            date: '1971',
            category: 'Weapons',
            image: 'images/weapons/rifle-1971.jpg',
            details: {
                type: 'Military Weapon',
                origin: 'Various sources',
                condition: 'Historical artifact'
            }
        },
        'grenade': {
            title: 'Hand Grenade',
            description: 'Explosive device used in guerrilla warfare operations. These grenades were used in surprise attacks against Pakistani military positions.',
            date: '1971',
            category: 'Weapons',
            image: 'images/weapons/grenade.jpg',
            details: {
                type: 'Explosive Device',
                origin: 'Military supply',
                condition: 'Historical artifact'
            }
        },
        'independence-declaration': {
            title: 'Declaration of Independence',
            description: 'Original document declaring Bangladesh\'s independence from Pakistan. This historic document marked the beginning of the Liberation War.',
            date: 'March 26, 1971',
            category: 'Documents',
            image: 'images/documents/independence-declaration.jpg',
            details: {
                type: 'Historical Document',
                author: 'Major Ziaur Rahman',
                significance: 'Foundational document'
            }
        },
        'march7-speech': {
            title: 'March 7 Speech Transcript',
            description: 'Original transcript of Sheikh Mujibur Rahman\'s historic speech at Racecourse Ground. This speech prepared the nation for the struggle ahead.',
            date: 'March 7, 1971',
            category: 'Documents',
            image: 'images/documents/march7-speech.jpg',
            details: {
                type: 'Speech Transcript',
                author: 'Sheikh Mujibur Rahman',
                significance: 'Historic speech'
            }
        },
        'freedom-fighters': {
            title: 'Freedom Fighters in Action',
            description: 'Photograph of Mukti Bahini fighters during the liberation war. This image captures the determination and courage of the freedom fighters.',
            date: '1971',
            category: 'Photographs',
            image: 'images/photos/freedom-fighters.jpg',
            details: {
                type: 'Historical Photograph',
                photographer: 'Unknown',
                location: 'Various battlefields'
            }
        },
        'refugee-camp': {
            title: 'Refugee Camp in India',
            description: 'Bangladeshi refugees seeking shelter in neighboring India. This image shows the humanitarian crisis during the war.',
            date: '1971',
            category: 'Photographs',
            image: 'images/photos/refugee-camp.jpg',
            details: {
                type: 'Documentary Photograph',
                photographer: 'International media',
                location: 'India-Bangladesh border'
            }
        },
        'mujib-diary': {
            title: 'Sheikh Mujib\'s Personal Diary',
            description: 'Personal diary entries from Sheikh Mujibur Rahman during the war. These entries provide insight into his thoughts and experiences.',
            date: '1971',
            category: 'Personal Items',
            image: 'images/personal/mujib-diary.jpg',
            details: {
                type: 'Personal Document',
                author: 'Sheikh Mujibur Rahman',
                significance: 'Personal insights'
            }
        },
        'freedom-fighter-uniform': {
            title: 'Freedom Fighter Uniform',
            description: 'Original uniform worn by Mukti Bahini fighters during the war. This uniform represents the identity and unity of the freedom fighters.',
            date: '1971',
            category: 'Personal Items',
            image: 'images/personal/freedom-fighter-uniform.jpg',
            details: {
                type: 'Military Uniform',
                origin: 'Mukti Bahini',
                condition: 'Historical artifact'
            }
        },
        'radio-transmitter': {
            title: 'Radio Transmitter',
            description: 'Communication equipment used by freedom fighters for coordination. This device was essential for maintaining contact between different units.',
            date: '1971',
            category: 'Artifacts',
            image: 'images/artifacts/radio-transmitter.jpg',
            details: {
                type: 'Communication Equipment',
                origin: 'Military supply',
                condition: 'Historical artifact'
            }
        },
        'medical-kit': {
            title: 'Medical Kit',
            description: 'Medical supplies used to treat wounded freedom fighters. This kit represents the humanitarian aspect of the war effort.',
            date: '1971',
            category: 'Artifacts',
            image: 'images/artifacts/medical-kit.jpg',
            details: {
                type: 'Medical Equipment',
                origin: 'International aid',
                condition: 'Historical artifact'
            }
        }
    };
}

// Open lightbox
function openLightbox(imageId) {
    const lightbox = document.getElementById('lightbox');
    const imageData = window.galleryData[imageId];
    
    if (imageData) {
        // Update lightbox content
        document.getElementById('lightbox-img').src = imageData.image;
        document.getElementById('lightbox-img').alt = imageData.title;
        document.getElementById('lightbox-title').textContent = imageData.title;
        document.getElementById('lightbox-description').textContent = imageData.description;
        document.getElementById('lightbox-date').textContent = imageData.date;
        document.getElementById('lightbox-category').textContent = imageData.category;
        
        // Store current image ID for navigation
        lightbox.setAttribute('data-current-image', imageId);
        
        // Show lightbox
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Animate lightbox opening
        setTimeout(() => {
            lightbox.style.opacity = '1';
        }, 10);
    }
}

// Close lightbox
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    
    lightbox.style.opacity = '0';
    
    setTimeout(() => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }, 300);
}

// Navigate to previous image
function previousImage() {
    const lightbox = document.getElementById('lightbox');
    const currentImageId = lightbox.getAttribute('data-current-image');
    const imageIds = Object.keys(window.galleryData);
    const currentIndex = imageIds.indexOf(currentImageId);
    const previousIndex = currentIndex > 0 ? currentIndex - 1 : imageIds.length - 1;
    
    openLightbox(imageIds[previousIndex]);
}

// Navigate to next image
function nextImage() {
    const lightbox = document.getElementById('lightbox');
    const currentImageId = lightbox.getAttribute('data-current-image');
    const imageIds = Object.keys(window.galleryData);
    const currentIndex = imageIds.indexOf(currentImageId);
    const nextIndex = currentIndex < imageIds.length - 1 ? currentIndex + 1 : 0;
    
    openLightbox(imageIds[nextIndex]);
}

// Animate gallery item
function animateGalleryItem(item) {
    const card = item.querySelector('.gallery-card');
    
    // Add entrance animation
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        card.style.transition = 'all 0.6s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 100);
}

// Search gallery items
function searchGallery(query) {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const searchTerm = query.toLowerCase();
    
    galleryItems.forEach(item => {
        const title = item.querySelector('h3').textContent.toLowerCase();
        const description = item.querySelector('.exhibit-description').textContent.toLowerCase();
        const tags = Array.from(item.querySelectorAll('.tag')).map(tag => tag.textContent.toLowerCase());
        
        const matches = title.includes(searchTerm) || 
                       description.includes(searchTerm) || 
                       tags.some(tag => tag.includes(searchTerm));
        
        if (matches) {
            item.style.display = 'block';
            item.classList.add('search-match');
        } else {
            item.style.display = 'none';
            item.classList.remove('search-match');
        }
    });
}

// Load more gallery items (for pagination)
function loadMoreItems(page = 1) {
    // This would load more items from a server
    // For now, we'll simulate loading
    const loadingSpinner = document.createElement('div');
    loadingSpinner.className = 'gallery-loading';
    loadingSpinner.innerHTML = '<div class="loading-spinner"></div>';
    
    const galleryGrid = document.getElementById('gallery-grid');
    galleryGrid.appendChild(loadingSpinner);
    
    // Simulate loading delay
    setTimeout(() => {
        loadingSpinner.remove();
        // Add more items here
    }, 2000);
}

// Filter by date range
function filterByDateRange(startDate, endDate) {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        const itemDate = item.querySelector('.exhibit-date').textContent;
        const itemYear = extractYear(itemDate);
        
        if (itemYear >= startDate && itemYear <= endDate) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Extract year from date string
function extractYear(dateString) {
    const yearMatch = dateString.match(/\d{4}/);
    return yearMatch ? parseInt(yearMatch[0]) : 1971;
}

// Export gallery functions
window.GalleryApp = {
    openLightbox,
    closeLightbox,
    previousImage,
    nextImage,
    searchGallery,
    loadMoreItems,
    filterByDateRange
};
