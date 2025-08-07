// Menu page functionality

class MenuManager {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.init();
    }

    init() {
        this.setupMenuFilters();
        this.setupCartButtons();
        this.updateCartDisplay();
    }

    setupMenuFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const menuItems = document.querySelectorAll('.menu-item');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const category = button.dataset.category;

                // Filter menu items
                menuItems.forEach(item => {
                    if (category === 'all' || item.dataset.category === category) {
                        item.classList.remove('hidden');
                        item.style.display = 'block';
                    } else {
                        item.classList.add('hidden');
                        setTimeout(() => {
                            if (item.classList.contains('hidden')) {
                                item.style.display = 'none';
                            }
                        }, 300);
                    }
                });
            });
        });
    }

    setupCartButtons() {
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const itemId = button.dataset.item;
                const price = parseFloat(button.dataset.price);
                const itemElement = button.closest('.menu-item');
                const name = itemElement.querySelector('h3').textContent;
                const image = itemElement.querySelector('img').src;

                this.addToCart({
                    id: itemId,
                    name: name,
                    price: price,
                    image: image,
                    quantity: 1
                });

                // Visual feedback
                button.textContent = 'Added!';
                button.style.background = 'var(--success-color)';
                
                setTimeout(() => {
                    button.textContent = 'Add to Cart';
                    button.style.background = 'var(--primary-color)';
                }, 1500);
            });
        });
    }

    addToCart(item) {
        const existingItem = this.cart.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push(item);
        }

        this.saveCart();
        this.updateCartDisplay();
        
        // Show notification
        if (window.SmokeAndSizzleApp) {
            const app = new window.SmokeAndSizzleApp();
            app.showNotification(`${item.name} added to cart!`, 'success');
        }
    }

    removeFromCart(itemId) {
        this.cart = this.cart.filter(item => item.id !== itemId);
        this.saveCart();
        this.updateCartDisplay();
    }

    updateQuantity(itemId, newQuantity) {
        const item = this.cart.find(cartItem => cartItem.id === itemId);
        if (item) {
            if (newQuantity <= 0) {
                this.removeFromCart(itemId);
            } else {
                item.quantity = newQuantity;
                this.saveCart();
                this.updateCartDisplay();
            }
        }
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }

    updateCartDisplay() {
        // This will be implemented in order.js for the cart sidebar
        const cartCount = this.cart.reduce((total, item) => total + item.quantity, 0);
        
        // Update any cart count displays
        document.querySelectorAll('.cart-count').forEach(element => {
            element.textContent = `${cartCount} item${cartCount !== 1 ? 's' : ''}`;
        });
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getCartCount() {
        return this.cart.reduce((total, item) => total + item.quantity, 0);
    }
}

// Initialize menu manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.menu-content') || document.querySelector('.order-content')) {
        window.menuManager = new MenuManager();
    }
});