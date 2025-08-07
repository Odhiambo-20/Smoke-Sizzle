// Locations page functionality

class LocationsManager {
    constructor() {
        this.locations = this.getLocationData();
        this.init();
    }

    init() {
        this.setupMapButtons();
        this.initializeMap();
    }

    getLocationData() {
        return [
            {
                id: 'cbd',
                name: 'CBD - George Street',
                address: '123 George Street, Sydney NSW 2000',
                phone: '(02) 9555-0123',
                lat: -33.8688,
                lng: 151.2093,
                hours: {
                    'Mon-Thu': '5:00 PM - 10:00 PM',
                    'Fri-Sat': '5:00 PM - 11:00 PM',
                    'Sunday': '5:00 PM - 9:00 PM'
                }
            },
            {
                id: 'bondi',
                name: 'Bondi - Campbell Parade',
                address: '456 Campbell Parade, Bondi Beach NSW 2026',
                phone: '(02) 9555-0124',
                lat: -33.8906,
                lng: 151.2767,
                hours: {
                    'Mon-Thu': '5:00 PM - 10:00 PM',
                    'Fri-Sat': '5:00 PM - 11:00 PM',
                    'Sunday': '12:00 PM - 9:00 PM'
                }
            },
            {
                id: 'manly',
                name: 'Manly - The Corso',
                address: '789 The Corso, Manly NSW 2095',
                phone: '(02) 9555-0125',
                lat: -33.7969,
                lng: 151.2875,
                hours: {
                    'Mon-Thu': '5:00 PM - 10:00 PM',
                    'Fri-Sat': '5:00 PM - 11:00 PM',
                    'Sunday': '12:00 PM - 9:00 PM'
                }
            },
            {
                id: 'parramatta',
                name: 'Parramatta - Church Street',
                address: '321 Church Street, Parramatta NSW 2150',
                phone: '(02) 9555-0126',
                lat: -33.8150,
                lng: 151.0000,
                hours: {
                    'Mon-Thu': '5:00 PM - 10:00 PM',
                    'Fri-Sat': '5:00 PM - 11:00 PM',
                    'Sunday': '5:00 PM - 9:00 PM'
                }
            }
        ];
    }

    setupMapButtons() {
        document.querySelectorAll('.view-map-btn').forEach(button => {
            button.addEventListener('click', () => {
                const lat = parseFloat(button.dataset.lat);
                const lng = parseFloat(button.dataset.lng);
                this.showLocationOnMap(lat, lng);
            });
        });
    }

    initializeMap() {
        const mapElement = document.getElementById('map');
        if (!mapElement) return;

        // Create a simple map representation
        // In a real application, you would integrate with Google Maps API
        this.createSimpleMap(mapElement);
    }

    createSimpleMap(mapElement) {
        // Create a simple interactive map representation
        mapElement.innerHTML = `
            <div class="simple-map">
                <h3>Sydney Locations</h3>
                <div class="map-locations">
                    ${this.locations.map(location => `
                        <div class="map-location" data-location="${location.id}">
                            <div class="location-marker">📍</div>
                            <div class="location-info">
                                <h4>${location.name}</h4>
                                <p>${location.address}</p>
                                <p>${location.phone}</p>
                                <button class="btn btn-sm btn-primary" onclick="window.open('https://maps.google.com/?q=${encodeURIComponent(location.address)}', '_blank')">
                                    Get Directions
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="map-note">
                    <p>Click "Get Directions" to open in Google Maps</p>
                </div>
            </div>
        `;

        // Add styles for the simple map
        const style = document.createElement('style');
        style.textContent = `
            .simple-map {
                padding: 40px;
                text-align: center;
                background: linear-gradient(135deg, var(--neutral-100), var(--neutral-200));
                border-radius: var(--border-radius);
            }
            .simple-map h3 {
                font-family: var(--font-primary);
                font-size: 24px;
                margin-bottom: 32px;
                color: var(--neutral-900);
            }
            .map-locations {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 24px;
                margin-bottom: 24px;
            }
            .map-location {
                background: white;
                padding: 20px;
                border-radius: var(--border-radius);
                box-shadow: var(--shadow-md);
                transition: var(--transition);
            }
            .map-location:hover {
                transform: translateY(-4px);
                box-shadow: var(--shadow-lg);
            }
            .location-marker {
                font-size: 24px;
                margin-bottom: 12px;
            }
            .location-info h4 {
                font-family: var(--font-primary);
                margin-bottom: 8px;
                color: var(--neutral-900);
            }
            .location-info p {
                margin-bottom: 8px;
                color: var(--neutral-600);
                font-size: 14px;
            }
            .btn-sm {
                padding: 8px 16px;
                font-size: 14px;
            }
            .map-note {
                color: var(--neutral-600);
                font-style: italic;
            }
        `;
        document.head.appendChild(style);
    }

    showLocationOnMap(lat, lng) {
        // In a real application, this would center the Google Map on the location
        // For now, we'll show a notification
        if (window.SmokeAndSizzleApp) {
            const app = new window.SmokeAndSizzleApp();
            app.showNotification('Opening location in Google Maps...', 'info');
        }

        // Open Google Maps in a new tab
        const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
        window.open(mapsUrl, '_blank');
    }

    // Method to integrate with Google Maps API (for future implementation)
    initGoogleMap() {
        // This would be implemented when Google Maps API is available
        // Example implementation:
        /*
        const map = new google.maps.Map(document.getElementById('map'), {
            zoom: 11,
            center: { lat: -33.8688, lng: 151.2093 }
        });

        this.locations.forEach(location => {
            const marker = new google.maps.Marker({
                position: { lat: location.lat, lng: location.lng },
                map: map,
                title: location.name
            });

            const infoWindow = new google.maps.InfoWindow({
                content: `
                    <div>
                        <h3>${location.name}</h3>
                        <p>${location.address}</p>
                        <p>${location.phone}</p>
                    </div>
                `
            });

            marker.addListener('click', () => {
                infoWindow.open(map, marker);
            });
        });
        */
    }
}

// Initialize locations manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.locations-section')) {
        window.locationsManager = new LocationsManager();
    }
});