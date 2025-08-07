// Gallery functionality

class GalleryManager {
    constructor() {
        this.currentImageIndex = 0;
        this.filteredImages = [];
        this.allImages = [];
        this.init();
    }

    init() {
        this.setupGalleryFilters();
        this.setupLightbox();
        this.collectAllImages();
    }

    setupGalleryFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const galleryItems = document.querySelectorAll('.gallery-item');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const filter = button.dataset.filter;
                this.filterGalleryItems(filter, galleryItems);
            });
        });
    }

    filterGalleryItems(filter, galleryItems) {
        this.filteredImages = [];

        galleryItems.forEach((item, index) => {
            if (filter === 'all' || item.dataset.category === filter) {
                item.classList.remove('hidden');
                this.filteredImages.push({
                    element: item,
                    index: index
                });
            } else {
                item.classList.add('hidden');
            }
        });
    }

    collectAllImages() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        this.allImages = Array.from(galleryItems).map((item, index) => ({
            element: item,
            index: index,
            image: item.querySelector('.gallery-image'),
            title: item.querySelector('.gallery-overlay h3')?.textContent || '',
            description: item.querySelector('.gallery-overlay p')?.textContent || ''
        }));

        this.filteredImages = [...this.allImages];
    }

    setupLightbox() {
        const lightbox = document.getElementById('lightbox');
        const lightboxImage = document.querySelector('.lightbox-image');
        const lightboxTitle = document.querySelector('.lightbox-title');
        const lightboxDescription = document.querySelector('.lightbox-description');
        const lightboxClose = document.querySelector('.lightbox-close');
        const lightboxPrev = document.querySelector('.lightbox-prev');
        const lightboxNext = document.querySelector('.lightbox-next');

        if (!lightbox) return;

        // Open lightbox when clicking on gallery items
        document.querySelectorAll('.gallery-item').forEach((item, index) => {
            item.addEventListener('click', () => {
                this.openLightbox(index);
            });
        });

        // Close lightbox
        if (lightboxClose) {
            lightboxClose.addEventListener('click', () => {
                this.closeLightbox();
            });
        }

        // Close on background click
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                this.closeLightbox();
            }
        });

        // Navigation
        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', () => {
                this.showPreviousImage();
            });
        }

        if (lightboxNext) {
            lightboxNext.addEventListener('click', () => {
                this.showNextImage();
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (lightbox.classList.contains('active')) {
                switch (e.key) {
                    case 'Escape':
                        this.closeLightbox();
                        break;
                    case 'ArrowLeft':
                        this.showPreviousImage();
                        break;
                    case 'ArrowRight':
                        this.showNextImage();
                        break;
                }
            }
        });
    }

    openLightbox(index) {
        const lightbox = document.getElementById('lightbox');
        const imageData = this.allImages[index];
        
        if (!imageData) return;

        this.currentImageIndex = index;
        
        const lightboxImage = document.querySelector('.lightbox-image');
        const lightboxTitle = document.querySelector('.lightbox-title');
        const lightboxDescription = document.querySelector('.lightbox-description');

        if (lightboxImage) {
            lightboxImage.src = imageData.image.src;
            lightboxImage.alt = imageData.image.alt;
        }

        if (lightboxTitle) {
            lightboxTitle.textContent = imageData.title;
        }

        if (lightboxDescription) {
            lightboxDescription.textContent = imageData.description;
        }

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeLightbox() {
        const lightbox = document.getElementById('lightbox');
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    showPreviousImage() {
        this.currentImageIndex = this.currentImageIndex > 0 
            ? this.currentImageIndex - 1 
            : this.allImages.length - 1;
        this.updateLightboxImage();
    }

    showNextImage() {
        this.currentImageIndex = this.currentImageIndex < this.allImages.length - 1 
            ? this.currentImageIndex + 1 
            : 0;
        this.updateLightboxImage();
    }

    updateLightboxImage() {
        const imageData = this.allImages[this.currentImageIndex];
        if (!imageData) return;

        const lightboxImage = document.querySelector('.lightbox-image');
        const lightboxTitle = document.querySelector('.lightbox-title');
        const lightboxDescription = document.querySelector('.lightbox-description');

        if (lightboxImage) {
            lightboxImage.style.opacity = '0';
            setTimeout(() => {
                lightboxImage.src = imageData.image.src;
                lightboxImage.alt = imageData.image.alt;
                lightboxImage.style.opacity = '1';
            }, 150);
        }

        if (lightboxTitle) {
            lightboxTitle.textContent = imageData.title;
        }

        if (lightboxDescription) {
            lightboxDescription.textContent = imageData.description;
        }
    }
}

// Initialize gallery manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.gallery-content')) {
        window.galleryManager = new GalleryManager();
    }
});