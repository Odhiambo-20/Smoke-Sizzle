// Events page functionality

class EventsManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupPackageButtons();
        this.setupEventForm();
    }

    setupPackageButtons() {
        document.querySelectorAll('.package-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const packageType = btn.closest('.package-card').querySelector('h3').textContent;
                this.openPackageInquiry(packageType);
            });
        });
    }

    setupEventForm() {
        const form = document.getElementById('eventInquiryForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitEventInquiry(new FormData(form));
            });
        }

        // Set minimum date to today
        const dateInput = form?.querySelector('input[type="date"]');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
        }
    }

    openPackageInquiry(packageType) {
        // Scroll to inquiry form
        const inquirySection = document.querySelector('.event-inquiry');
        if (inquirySection) {
            inquirySection.scrollIntoView({ behavior: 'smooth' });
        }

        // Pre-fill package type if there's a field for it
        const eventTypeSelect = document.querySelector('select[name="eventType"]');
        if (eventTypeSelect && packageType.toLowerCase().includes('wedding')) {
            eventTypeSelect.value = 'wedding';
        } else if (packageType.toLowerCase().includes('corporate')) {
            eventTypeSelect.value = 'corporate';
        }

        // Show notification
        if (window.SmokeAndSizzleApp) {
            const app = new window.SmokeAndSizzleApp();
            app.showNotification(`Interested in our ${packageType}? Please fill out the inquiry form below.`, 'info');
        }
    }

    submitEventInquiry(formData) {
        const inquiryData = {
            eventType: formData.get('eventType'),
            guests: formData.get('guests'),
            date: formData.get('date'),
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            details: formData.get('details'),
            timestamp: new Date().toISOString(),
            inquiryId: this.generateInquiryId()
        };

        // Validate required fields
        if (!inquiryData.eventType || !inquiryData.guests || !inquiryData.date || 
            !inquiryData.name || !inquiryData.email || !inquiryData.phone) {
            if (window.SmokeAndSizzleApp) {
                const app = new window.SmokeAndSizzleApp();
                app.showNotification('Please fill in all required fields.', 'error');
            }
            return;
        }

        // Validate email
        if (!this.validateEmail(inquiryData.email)) {
            if (window.SmokeAndSizzleApp) {
                const app = new window.SmokeAndSizzleApp();
                app.showNotification('Please enter a valid email address.', 'error');
            }
            return;
        }

        // Simulate API call
        console.log('Event inquiry data:', inquiryData);

        // Show success message
        this.showSuccessMessage(inquiryData.inquiryId);

        // Reset form
        document.getElementById('eventInquiryForm').reset();
    }

    showSuccessMessage(inquiryId) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message show';
        successDiv.innerHTML = `
            <strong>Inquiry Submitted Successfully!</strong><br>
            Your inquiry ID is: ${inquiryId}<br>
            Our events team will contact you within 24 hours.
        `;

        const form = document.getElementById('eventInquiryForm');
        form.parentNode.insertBefore(successDiv, form);

        setTimeout(() => {
            successDiv.remove();
        }, 7000);

        // Show notification
        if (window.SmokeAndSizzleApp) {
            const app = new window.SmokeAndSizzleApp();
            app.showNotification('Event inquiry submitted! We\'ll contact you soon.', 'success');
        }
    }

    generateInquiryId() {
        return 'EVT' + Math.random().toString(36).substr(2, 9).toUpperCase();
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
}

// Initialize events manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.events-overview')) {
        window.eventsManager = new EventsManager();
    }
});