// Contact page functionality

class ContactManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupContactForm();
    }

    setupContactForm() {
        const form = document.getElementById('contactForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitContactForm(new FormData(form));
            });
        }
    }

    submitContactForm(formData) {
        const contactData = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            location: formData.get('location'),
            subject: formData.get('subject'),
            message: formData.get('message'),
            timestamp: new Date().toISOString()
        };

        // Validate required fields
        if (!contactData.firstName || !contactData.lastName || !contactData.email || !contactData.subject || !contactData.message) {
            if (window.SmokeAndSizzleApp) {
                const app = new window.SmokeAndSizzleApp();
                app.showNotification('Please fill in all required fields.', 'error');
            }
            return;
        }

        // Validate email
        if (!this.validateEmail(contactData.email)) {
            if (window.SmokeAndSizzleApp) {
                const app = new window.SmokeAndSizzleApp();
                app.showNotification('Please enter a valid email address.', 'error');
            }
            return;
        }

        // Simulate API call
        console.log('Contact form data:', contactData);

        // Show success message
        this.showSuccessMessage();

        // Reset form
        document.getElementById('contactForm').reset();
    }

    showSuccessMessage() {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message show';
        successDiv.innerHTML = `
            <strong>Message Sent Successfully!</strong><br>
            Thank you for contacting us. We'll get back to you within 24 hours.
        `;

        const form = document.getElementById('contactForm');
        form.parentNode.insertBefore(successDiv, form);

        setTimeout(() => {
            successDiv.remove();
        }, 5000);

        // Show notification
        if (window.SmokeAndSizzleApp) {
            const app = new window.SmokeAndSizzleApp();
            app.showNotification('Your message has been sent successfully!', 'success');
        }
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
}

// Initialize contact manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.contact-container')) {
        window.contactManager = new ContactManager();
    }
});