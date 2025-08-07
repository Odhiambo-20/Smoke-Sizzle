// Main JavaScript functionality for Smoke and Sizzle website

class SmokeAndSizzleApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupChatbot();
        this.setupNewsletterForms();
        this.setupScrollEffects();
        this.setupAnimations();
    }

    // Navigation functionality
    setupNavigation() {
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');

        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navToggle.classList.toggle('active');
                navMenu.classList.toggle('active');
            });

            // Close menu when clicking on a link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    navToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                    navToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            });
        }

        // Header scroll effect
        const header = document.querySelector('.header');
        if (header) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 100) {
                    header.style.background = 'rgba(255, 255, 255, 0.98)';
                } else {
                    header.style.background = 'rgba(255, 255, 255, 0.95)';
                }
            });
        }
    }

    // Chatbot functionality
    setupChatbot() {
        const chatbotToggle = document.querySelector('.chatbot-toggle');
        const chatbot = document.querySelector('#chatbot');
        const chatbotClose = document.querySelector('.chatbot-close');
        const chatInput = document.querySelector('.chat-input');
        const chatSend = document.querySelector('.chat-send');
        const chatBody = document.querySelector('.chatbot-body');

        if (chatbotToggle && chatbot) {
            chatbotToggle.addEventListener('click', () => {
                chatbot.style.display = chatbot.style.display === 'block' ? 'none' : 'block';
            });

            if (chatbotClose) {
                chatbotClose.addEventListener('click', () => {
                    chatbot.style.display = 'none';
                });
            }

            if (chatSend && chatInput && chatBody) {
                const sendMessage = () => {
                    const message = chatInput.value.trim();
                    if (message) {
                        this.addChatMessage(message, 'user', chatBody);
                        chatInput.value = '';
                        
                        // Simulate bot response
                        setTimeout(() => {
                            this.handleBotResponse(message, chatBody);
                        }, 1000);
                    }
                };

                chatSend.addEventListener('click', sendMessage);
                chatInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        sendMessage();
                    }
                });
            }
        }
    }

    addChatMessage(message, sender, chatBody) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${sender}-message`;
        messageDiv.textContent = message;
        chatBody.appendChild(messageDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    handleBotResponse(userMessage, chatBody) {
        const message = userMessage.toLowerCase();
        let response = '';

        if (message.includes('reservation') || message.includes('book')) {
            response = 'I can help you with reservations! You can book a table online through our reservations page or call us at (02) 9555-0123.';
        } else if (message.includes('menu') || message.includes('food')) {
            response = 'Our menu features premium steaks, fresh seafood, and innovative dishes. You can view our full menu online or ask about today\'s specials.';
        } else if (message.includes('location') || message.includes('address')) {
            response = 'We have 4 locations across Sydney: CBD, Bondi, Manly, and Parramatta. Visit our locations page for addresses and directions.';
        } else if (message.includes('hours') || message.includes('open')) {
            response = 'We\'re open Monday-Thursday 5PM-10PM, Friday-Saturday 5PM-11PM, and Sunday 5PM-9PM. Hours may vary by location.';
        } else if (message.includes('order') || message.includes('delivery')) {
            response = 'You can order online for pickup or delivery through our online ordering system. Delivery is available within 10km of each location.';
        } else {
            response = 'Thank you for your message! For specific inquiries, please call us at (02) 9555-0123 or email info@smokeandsizzle.com.au. How else can I help you today?';
        }

        this.addChatMessage(response, 'bot', chatBody);
    }

    // Newsletter form handling
    setupNewsletterForms() {
        document.querySelectorAll('.newsletter-form').forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = form.querySelector('input[type="email"]').value;
                
                if (this.validateEmail(email)) {
                    this.showNotification('Thank you for subscribing to our newsletter!', 'success');
                    form.reset();
                } else {
                    this.showNotification('Please enter a valid email address.', 'error');
                }
            });
        });
    }

    // Scroll effects
    setupScrollEffects() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe elements for scroll animations
        document.querySelectorAll('.feature-card, .gallery-item, .review-card, .news-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    // Animation setup
    setupAnimations() {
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

        // Loading animation for buttons
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                if (this.type === 'submit' || this.classList.contains('loading-btn')) {
                    const originalText = this.textContent;
                    this.innerHTML = '<span class="loading"></span> Processing...';
                    this.disabled = true;

                    setTimeout(() => {
                        this.textContent = originalText;
                        this.disabled = false;
                    }, 2000);
                }
            });
        });
    }

    // Utility functions
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 24px;
            background: ${type === 'success' ? 'var(--success-color)' : type === 'error' ? 'var(--error-color)' : 'var(--primary-color)'};
            color: white;
            padding: 16px 24px;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow-lg);
            z-index: 1002;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
    }

    // Format currency
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-AU', {
            style: 'currency',
            currency: 'AUD'
        }).format(amount);
    }

    // Get current date in YYYY-MM-DD format
    getCurrentDate() {
        return new Date().toISOString().split('T')[0];
    }

    // Get date with offset
    getDateWithOffset(days) {
        const date = new Date();
        date.setDate(date.getDate() + days);
        return date.toISOString().split('T')[0];
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SmokeAndSizzleApp();
});

// Export for use in other modules
window.SmokeAndSizzleApp = SmokeAndSizzleApp;