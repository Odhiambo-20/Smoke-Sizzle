// Reviews page functionality

class ReviewsManager {
    constructor() {
        this.currentRating = 0;
        this.init();
    }

    init() {
        this.setupStarRating();
        this.setupReviewForm();
        this.animateRatingBars();
    }

    setupStarRating() {
        const stars = document.querySelectorAll('.star');
        const ratingInput = document.getElementById('ratingInput');

        stars.forEach((star, index) => {
            star.addEventListener('click', () => {
                this.currentRating = index + 1;
                this.updateStarDisplay();
                if (ratingInput) {
                    ratingInput.value = this.currentRating;
                }
            });

            star.addEventListener('mouseover', () => {
                this.highlightStars(index + 1);
            });
        });

        // Reset on mouse leave
        const starRating = document.getElementById('starRating');
        if (starRating) {
            starRating.addEventListener('mouseleave', () => {
                this.updateStarDisplay();
            });
        }
    }

    highlightStars(rating) {
        const stars = document.querySelectorAll('.star');
        stars.forEach((star, index) => {
            if (index < rating) {
                star.textContent = '★';
                star.classList.add('active');
            } else {
                star.textContent = '☆';
                star.classList.remove('active');
            }
        });
    }

    updateStarDisplay() {
        this.highlightStars(this.currentRating);
    }

    setupReviewForm() {
        const form = document.getElementById('reviewForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitReview(new FormData(form));
            });
        }
    }

    submitReview(formData) {
        const reviewData = {
            rating: this.currentRating,
            location: formData.get('location'),
            name: formData.get('name'),
            email: formData.get('email'),
            review: formData.get('review'),
            date: new Date().toISOString()
        };

        if (this.currentRating === 0) {
            if (window.SmokeAndSizzleApp) {
                const app = new window.SmokeAndSizzleApp();
                app.showNotification('Please select a rating before submitting.', 'error');
            }
            return;
        }

        // Simulate API call
        console.log('Review data:', reviewData);

        // Show success message
        this.showSuccessMessage();

        // Reset form
        form.reset();
        this.currentRating = 0;
        this.updateStarDisplay();

        // Add review to the page (simulate)
        this.addReviewToPage(reviewData);
    }

    showSuccessMessage() {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message show';
        successDiv.textContent = 'Thank you for your review! It will be published after moderation.';

        const form = document.getElementById('reviewForm');
        form.parentNode.insertBefore(successDiv, form);

        setTimeout(() => {
            successDiv.remove();
        }, 5000);
    }

    addReviewToPage(reviewData) {
        const reviewsList = document.querySelector('.reviews-list');
        if (!reviewsList) return;

        const reviewElement = document.createElement('div');
        reviewElement.className = 'review-card';
        reviewElement.style.opacity = '0';
        reviewElement.style.transform = 'translateY(20px)';

        const stars = '⭐'.repeat(reviewData.rating);
        const locationNames = {
            'cbd': 'CBD Location',
            'bondi': 'Bondi Location',
            'manly': 'Manly Location',
            'parramatta': 'Parramatta Location'
        };

        reviewElement.innerHTML = `
            <div class="review-header">
                <div class="reviewer-info">
                    <div class="reviewer-avatar">
                        <img src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100" alt="${reviewData.name}">
                    </div>
                    <div class="reviewer-details">
                        <h4>${reviewData.name}</h4>
                        <div class="review-rating">${stars}</div>
                        <span class="review-date">Just now</span>
                    </div>
                </div>
            </div>
            <div class="review-content">
                <p>"${reviewData.review}"</p>
                <div class="review-location">${locationNames[reviewData.location] || 'Unknown Location'}</div>
            </div>
        `;

        // Insert at the beginning of the reviews list
        reviewsList.insertBefore(reviewElement, reviewsList.firstChild);

        // Animate in
        setTimeout(() => {
            reviewElement.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            reviewElement.style.opacity = '1';
            reviewElement.style.transform = 'translateY(0)';
        }, 100);
    }

    animateRatingBars() {
        const ratingBars = document.querySelectorAll('.bar-fill');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 500);
                }
            });
        }, { threshold: 0.5 });

        ratingBars.forEach(bar => {
            observer.observe(bar);
        });
    }
}

// Initialize reviews manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.reviews-content')) {
        window.reviewsManager = new ReviewsManager();
    }
});