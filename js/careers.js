// Careers page functionality

class CareersManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupApplicationButtons();
        this.setupCareerForm();
    }

    setupApplicationButtons() {
        document.querySelectorAll('.apply-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const position = btn.dataset.position;
                this.openApplicationForm(position);
            });
        });
    }

    setupCareerForm() {
        const form = document.getElementById('careerForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitApplication(new FormData(form));
            });
        }
    }

    openApplicationForm(position) {
        // Scroll to application form
        const applicationSection = document.querySelector('.application-section');
        if (applicationSection) {
            applicationSection.scrollIntoView({ behavior: 'smooth' });
        }

        // Pre-fill position
        const positionSelect = document.querySelector('select[name="position"]');
        if (positionSelect) {
            positionSelect.value = position;
        }

        // Show notification
        if (window.SmokeAndSizzleApp) {
            const app = new window.SmokeAndSizzleApp();
            app.showNotification('Please complete the application form below.', 'info');
        }
    }

    submitApplication(formData) {
        const applicationData = {
            position: formData.get('position'),
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            location: formData.get('location'),
            experience: formData.get('experience'),
            availability: formData.get('availability'),
            timestamp: new Date().toISOString(),
            applicationId: this.generateApplicationId()
        };

        // Validate required fields
        if (!applicationData.position || !applicationData.firstName || !applicationData.lastName || 
            !applicationData.email || !applicationData.phone || !applicationData.experience) {
            if (window.SmokeAndSizzleApp) {
                const app = new window.SmokeAndSizzleApp();
                app.showNotification('Please fill in all required fields.', 'error');
            }
            return;
        }

        // Validate email
        if (!this.validateEmail(applicationData.email)) {
            if (window.SmokeAndSizzleApp) {
                const app = new window.SmokeAndSizzleApp();
                app.showNotification('Please enter a valid email address.', 'error');
            }
            return;
        }

        // Simulate API call
        console.log('Application data:', applicationData);

        // Show success message
        this.showSuccessMessage(applicationData.applicationId);

        // Reset form
        document.getElementById('careerForm').reset();
    }

    showSuccessMessage(applicationId) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message show';
        successDiv.innerHTML = `
            <strong>Application Submitted Successfully!</strong><br>
            Your application ID is: ${applicationId}<br>
            We'll review your application and contact you within 5 business days.
        `;

        const form = document.getElementById('careerForm');
        form.parentNode.insertBefore(successDiv, form);

        setTimeout(() => {
            successDiv.remove();
        }, 7000);

        // Show notification
        if (window.SmokeAndSizzleApp) {
            const app = new window.SmokeAndSizzleApp();
            app.showNotification('Application submitted successfully! We\'ll be in touch soon.', 'success');
        }
    }

    generateApplicationId() {
        return 'APP' + Math.random().toString(36).substr(2, 9).toUpperCase();
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
}

// Initialize careers manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.current-openings')) {
        window.careersManager = new CareersManager();
    }
});