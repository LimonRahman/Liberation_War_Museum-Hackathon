// Timeline Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeTimeline();
    setupTimelineFilters();
    setupTimelineInteractions();
    setupEventModals();
});

// Initialize timeline functionality
function initializeTimeline() {
    // Add intersection observer for timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                animateTimelineItem(entry.target);
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    });
    
    timelineItems.forEach(item => {
        observer.observe(item);
    });
    
    // Initialize timeline progress
    updateTimelineProgress();
}

// Setup timeline filters
function setupTimelineFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter timeline items
            filterTimelineItems(filter, timelineItems);
        });
    });
}

// Filter timeline items based on category
function filterTimelineItems(filter, items) {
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
        const visibleItems = document.querySelectorAll('.timeline-item.filtered-in');
        visibleItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, index * 100);
        });
    }, 300);
}

// Setup timeline interactions
function setupTimelineInteractions() {
    // Timeline marker hover effects
    const timelineMarkers = document.querySelectorAll('.timeline-marker');
    
    timelineMarkers.forEach(marker => {
        marker.addEventListener('mouseenter', function() {
            this.querySelector('.marker-dot').style.transform = 'scale(1.3)';
        });
        
        marker.addEventListener('mouseleave', function() {
            this.querySelector('.marker-dot').style.transform = 'scale(1)';
        });
    });
    
    // Event card interactions
    const eventCards = document.querySelectorAll('.event-card');
    
    eventCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.btn')) {
                // Show event details modal
                const eventId = this.closest('.timeline-item').getAttribute('data-event-id');
                showEventDetails(eventId);
            }
        });
    });
}

// Setup event modals
function setupEventModals() {
    // Create modal container
    const modalContainer = document.createElement('div');
    modalContainer.className = 'event-modal-container';
    modalContainer.innerHTML = `
        <div class="event-modal">
            <div class="modal-header">
                <h3 class="modal-title"></h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-content"></div>
        </div>
    `;
    document.body.appendChild(modalContainer);
    
    // Close modal functionality
    modalContainer.addEventListener('click', function(e) {
        if (e.target === this || e.target.classList.contains('modal-close')) {
            closeEventModal();
        }
    });
}

// Show event details modal
function showEventDetails(eventId) {
    const modalContainer = document.querySelector('.event-modal-container');
    const modal = modalContainer.querySelector('.event-modal');
    const modalTitle = modal.querySelector('.modal-title');
    const modalContent = modal.querySelector('.modal-content');
    
    // Get event data
    const eventData = getEventData(eventId);
    
    if (eventData) {
        modalTitle.textContent = eventData.title;
        modalContent.innerHTML = eventData.content;
        
        modalContainer.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close event modal
function closeEventModal() {
    const modalContainer = document.querySelector('.event-modal-container');
    modalContainer.classList.remove('active');
    document.body.style.overflow = '';
}

// Get event data
function getEventData(eventId) {
    const eventDatabase = {
        'march7': {
            title: 'Historic Speech at Racecourse Ground',
            content: `
                <div class="event-modal-content">
                    <div class="event-image">
                        <img src="images/march7-speech-large.jpg" alt="March 7 Speech">
                    </div>
                    <div class="event-details">
                        <p><strong>Date:</strong> March 7, 1971</p>
                        <p><strong>Location:</strong> Racecourse Ground (now Suhrawardy Udyan), Dhaka</p>
                        <p><strong>Speaker:</strong> Sheikh Mujibur Rahman</p>
                        <p><strong>Attendance:</strong> Over 2 million people</p>
                        
                        <h4>Historical Significance</h4>
                        <p>This speech is considered one of the most important political speeches in the history of Bangladesh. 
                        Sheikh Mujibur Rahman delivered this address to a massive crowd, calling for civil disobedience and 
                        preparing the nation for the struggle for independence.</p>
                        
                        <h4>Key Points from the Speech</h4>
                        <ul>
                            <li>Call for civil disobedience</li>
                            <li>Preparation for independence struggle</li>
                            <li>Unity among all Bengalis</li>
                            <li>Non-cooperation with Pakistani authorities</li>
                        </ul>
                        
                        <h4>Famous Quote</h4>
                        <blockquote>
                            "The struggle this time is for our freedom. The struggle this time is for our independence."
                        </blockquote>
                        
                        <div class="event-media">
                            <button class="btn btn-primary" onclick="playAudio('march7-speech')">
                                <i class="fas fa-volume-up"></i> Listen to Full Speech
                            </button>
                            <button class="btn btn-outline" onclick="showGallery('march7')">
                                <i class="fas fa-images"></i> View Photos
                            </button>
                        </div>
                    </div>
                </div>
            `
        },
        'searchlight': {
            title: 'Operation Searchlight',
            content: `
                <div class="event-modal-content">
                    <div class="event-image">
                        <img src="images/operation-searchlight-large.jpg" alt="Operation Searchlight">
                    </div>
                    <div class="event-details">
                        <p><strong>Date:</strong> March 25-26, 1971</p>
                        <p><strong>Location:</strong> Dhaka and across East Pakistan</p>
                        <p><strong>Commander:</strong> General Tikka Khan</p>
                        
                        <h4>Operation Overview</h4>
                        <p>Operation Searchlight was a planned military operation carried out by the Pakistani Army 
                        to suppress the Bengali nationalist movement in East Pakistan. The operation targeted 
                        civilians, students, intellectuals, and political leaders.</p>
                        
                        <h4>Key Targets</h4>
                        <ul>
                            <li>Dhaka University</li>
                            <li>Jagannath Hall</li>
                            <li>Rajarbagh Police Lines</li>
                            <li>Pilkhana EPR Headquarters</li>
                            <li>Political leaders' residences</li>
                        </ul>
                        
                        <h4>Casualties</h4>
                        <div class="casualty-stats">
                            <div class="stat">
                                <span class="number">3,000+</span>
                                <span class="label">Lives Lost in Dhaka</span>
                            </div>
                            <div class="stat">
                                <span class="number">10,000+</span>
                                <span class="label">Arrested</span>
                            </div>
                        </div>
                        
                        <h4>Aftermath</h4>
                        <p>The brutal crackdown led to the immediate declaration of independence and the beginning 
                        of the Liberation War. It united the Bengali people against Pakistani oppression.</p>
                        
                        <div class="event-media">
                            <button class="btn btn-primary" onclick="showMap('searchlight-locations')">
                                <i class="fas fa-map"></i> View Locations
                            </button>
                            <button class="btn btn-outline" onclick="showGallery('searchlight')">
                                <i class="fas fa-images"></i> View Photos
                            </button>
                        </div>
                    </div>
                </div>
            `
        },
        'independence': {
            title: 'Declaration of Independence',
            content: `
                <div class="event-modal-content">
                    <div class="event-image">
                        <img src="images/independence-declaration-large.jpg" alt="Independence Declaration">
                    </div>
                    <div class="event-details">
                        <p><strong>Date:</strong> March 26, 1971</p>
                        <p><strong>Location:</strong> Chittagong Radio Station</p>
                        <p><strong>Announcer:</strong> Major Ziaur Rahman</p>
                        
                        <h4>Historical Context</h4>
                        <p>Following the brutal crackdown of Operation Searchlight, Major Ziaur Rahman 
                        broadcast the declaration of independence on behalf of Sheikh Mujibur Rahman 
                        from the Chittagong radio station.</p>
                        
                        <h4>The Declaration</h4>
                        <blockquote>
                            "This is Shadhin Bangla Betar Kendra. I, Major Zia, am speaking on behalf of 
                            our great national leader, Sheikh Mujibur Rahman. In this hour of crisis, 
                            I declare the independence of Bangladesh."
                        </blockquote>
                        
                        <h4>Significance</h4>
                        <p>This broadcast marked the official beginning of the Bangladesh Liberation War 
                        and inspired millions of Bengalis to join the freedom struggle.</p>
                        
                        <div class="event-media">
                            <button class="btn btn-primary" onclick="playAudio('independence-declaration')">
                                <i class="fas fa-volume-up"></i> Listen to Declaration
                            </button>
                            <button class="btn btn-outline" onclick="showGallery('independence')">
                                <i class="fas fa-images"></i> View Photos
                            </button>
                        </div>
                    </div>
                </div>
            `
        }
    };
    
    return eventDatabase[eventId];
}

// Animate timeline item
function animateTimelineItem(item) {
    const marker = item.querySelector('.marker-dot');
    const content = item.querySelector('.timeline-content');
    
    // Animate marker
    marker.style.animation = 'timelineMarkerPulse 1s ease';
    
    // Animate content
    content.style.opacity = '0';
    content.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        content.style.transition = 'all 0.6s ease';
        content.style.opacity = '1';
        content.style.transform = 'translateY(0)';
    }, 300);
}

// Update timeline progress
function updateTimelineProgress() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const totalItems = timelineItems.length;
    let visibleItems = 0;
    
    timelineItems.forEach(item => {
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            visibleItems++;
        }
    });
    
    const progress = (visibleItems / totalItems) * 100;
    
    // Update progress indicator if exists
    const progressBar = document.querySelector('.timeline-progress');
    if (progressBar) {
        progressBar.style.width = progress + '%';
    }
}

// Play audio function
function playAudio(audioId) {
    // This would integrate with an audio player
    console.log('Playing audio:', audioId);
    
    // Show audio player modal
    showAudioPlayer(audioId);
}

// Play video function
function playVideo(videoId) {
    // This would integrate with a video player
    console.log('Playing video:', videoId);
    
    // Show video player modal
    showVideoPlayer(videoId);
}

// Show map function
function showMap(mapId) {
    // This would show an interactive map
    console.log('Showing map:', mapId);
    
    // Show map modal
    showMapModal(mapId);
}

// Show gallery function
function showGallery(galleryId) {
    // This would show a photo gallery
    console.log('Showing gallery:', galleryId);
    
    // Show gallery modal
    showGalleryModal(galleryId);
}

// Show audio player modal
function showAudioPlayer(audioId) {
    const modal = document.createElement('div');
    modal.className = 'audio-player-modal';
    modal.innerHTML = `
        <div class="audio-player">
            <div class="player-header">
                <h3>Audio Player</h3>
                <button class="close-player">&times;</button>
            </div>
            <div class="player-content">
                <audio controls>
                    <source src="audio/${audioId}.mp3" type="audio/mpeg">
                    Your browser does not support the audio element.
                </audio>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close functionality
    modal.querySelector('.close-player').addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Show video player modal
function showVideoPlayer(videoId) {
    const modal = document.createElement('div');
    modal.className = 'video-player-modal';
    modal.innerHTML = `
        <div class="video-player">
            <div class="player-header">
                <h3>Video Player</h3>
                <button class="close-player">&times;</button>
            </div>
            <div class="player-content">
                <video controls>
                    <source src="videos/${videoId}.mp4" type="video/mp4">
                    Your browser does not support the video element.
                </video>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close functionality
    modal.querySelector('.close-player').addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Show map modal
function showMapModal(mapId) {
    const modal = document.createElement('div');
    modal.className = 'map-modal';
    modal.innerHTML = `
        <div class="map-container">
            <div class="map-header">
                <h3>Interactive Map</h3>
                <button class="close-map">&times;</button>
            </div>
            <div class="map-content">
                <div id="map-${mapId}" class="interactive-map"></div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Initialize map (this would integrate with a mapping library)
    initializeMap(mapId);
    
    // Close functionality
    modal.querySelector('.close-map').addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Show gallery modal
function showGalleryModal(galleryId) {
    const modal = document.createElement('div');
    modal.className = 'gallery-modal';
    modal.innerHTML = `
        <div class="gallery-container">
            <div class="gallery-header">
                <h3>Photo Gallery</h3>
                <button class="close-gallery">&times;</button>
            </div>
            <div class="gallery-content">
                <div class="gallery-grid" id="gallery-${galleryId}"></div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Load gallery images
    loadGalleryImages(galleryId);
    
    // Close functionality
    modal.querySelector('.close-gallery').addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Initialize map (placeholder)
function initializeMap(mapId) {
    console.log('Initializing map:', mapId);
    // This would integrate with Google Maps, Leaflet, or similar
}

// Load gallery images (placeholder)
function loadGalleryImages(galleryId) {
    console.log('Loading gallery:', galleryId);
    // This would load images from a database or file system
}

// Scroll to timeline item
function scrollToTimelineItem(itemId) {
    const item = document.querySelector(`[data-event-id="${itemId}"]`);
    if (item) {
        item.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}

// Export functions for global use
window.TimelineApp = {
    showEventDetails,
    playAudio,
    playVideo,
    showMap,
    showGallery,
    scrollToTimelineItem
};
