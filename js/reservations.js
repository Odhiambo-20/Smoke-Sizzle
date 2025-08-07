// Reservations functionality

class ReservationManager {
    constructor() {
        this.availabilityData = this.generateMockAvailability();
        this.init();
    }

    init() {
        this.setupDateInput();
        this.setupAvailabilityCheck();
        this.setupReservationForm();
    }

    setupDateInput() {
        const dateInput = document.getElementById('dateInput');
        if (dateInput) {
            // Set minimum date to today
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
            
            // Set maximum date to 30 days from now
            const maxDate = new Date();
            maxDate.setDate(maxDate.getDate() + 30);
            dateInput.max = maxDate.toISOString().split('T')[0];
        }
    }

    setupAvailabilityCheck() {
        const checkBtn = document.getElementById('checkAvailability');
        const resultDiv = document.getElementById('availabilityResult');

        if (checkBtn && resultDiv) {
            checkBtn.addEventListener('click', () => {
                const form = document.getElementById('reservationForm');
                const formData = new FormData(form);
                
                const location = formData.get('location');
                const date = formData.get('date');
                const time = formData.get('time');
                const guests = formData.get('guests');

                if (!location || !date || !time || !guests) {
                    if (window.SmokeAndSizzleApp) {
                        const app = new window.SmokeAndSizzleApp();
                        app.showNotification('Please fill in all required fields first.', 'error');
                    }
                    return;
                }

                // Simulate availability check
                checkBtn.innerHTML = '<span class="loading"></span> Checking...';
                checkBtn.disabled = true;

                setTimeout(() => {
                    const isAvailable = this.checkAvailability(location, date, time, guests);
                    
                    if (isAvailable) {
                        resultDiv.style.display = 'block';
                        resultDiv.innerHTML = `
                            <div class="availability-status">
                                <span class="status-icon">✅</span>
                                <span class="status-text">Table available!</span>
                            </div>
                            <button type="submit" class="btn btn-primary submit-btn">
                                Confirm Reservation
                            </button>
                        `;
                    } else {
                        resultDiv.style.display = 'block';
                        resultDiv.innerHTML = `
                            <div class="availability-status" style="background: var(--error-color);">
                                <span class="status-icon">❌</span>
                                <span class="status-text">Sorry, no tables available at this time.</span>
                            </div>
                            <p style="margin-top: 16px; color: white;">Please try a different time or call us at (02) 9555-0123 for alternative options.</p>
                        `;
                    }

                    checkBtn.textContent = 'Check Availability';
                    checkBtn.disabled = false;
                }, 1500);
            });
        }
    }

    setupReservationForm() {
        const form = document.getElementById('reservationForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitReservation(new FormData(form));
            });
        }
    }

    checkAvailability(location, date, time, guests) {
        // Simulate availability check with 80% success rate
        // In a real application, this would check against a database
        return Math.random() > 0.2;
    }

    submitReservation(formData) {
        const reservationData = {
            location: formData.get('location'),
            date: formData.get('date'),
            time: formData.get('time'),
            guests: formData.get('guests'),
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            requests: formData.get('requests'),
            confirmationNumber: this.generateConfirmationNumber()
        };

        // Simulate API call
        console.log('Reservation data:', reservationData);

        // Show success message
        if (window.SmokeAndSizzleApp) {
            const app = new window.SmokeAndSizzleApp();
            app.showNotification(`Reservation confirmed! Confirmation #${reservationData.confirmationNumber}`, 'success');
        }

        // Reset form
        document.getElementById('reservationForm').reset();
        document.getElementById('availabilityResult').style.display = 'none';
    }

    generateConfirmationNumber() {
        return 'SS' + Math.random().toString(36).substr(2, 9).toUpperCase();
    }

    generateMockAvailability() {
        // Generate mock availability data for the next 30 days
        const availability = {};
        const locations = ['cbd', 'bondi', 'manly', 'parramatta'];
        const times = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'];

        for (let i = 0; i < 30; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i);
            const dateStr = date.toISOString().split('T')[0];

            availability[dateStr] = {};
            
            locations.forEach(location => {
                availability[dateStr][location] = {};
                times.forEach(time => {
                    // Random availability (70% chance of being available)
                    availability[dateStr][location][time] = Math.random() > 0.3;
                });
            });
        }

        return availability;
    }
}

// Initialize reservation manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.reservation-container')) {
        window.reservationManager = new ReservationManager();
    }
});