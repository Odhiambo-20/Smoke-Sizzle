// Online ordering functionality

class OrderManager {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.orderType = 'delivery';
        this.selectedLocation = 'cbd';
        this.selectedTime = 'asap';
        this.menuItems = this.getMenuItems();
        this.init();
    }

    init() {
        this.setupOrderOptions();
        this.setupMenuCategories();
        this.renderMenuItems();
        this.updateCartDisplay();
        this.setupCheckout();
    }

    getMenuItems() {
        return [
            {
                id: 'truffle-arancini',
                name: 'Truffle Arancini',
                description: 'Crispy risotto balls filled with truffle and parmesan, served with garlic aioli',
                price: 18,
                category: 'appetizers',
                image: 'https://images.pexels.com/photos/1049626/pexels-photo-1049626.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: 'seared-scallops',
                name: 'Seared Scallops',
                description: 'Pan-seared scallops with cauliflower puree and pancetta chips',
                price: 24,
                category: 'appetizers',
                image: 'https://images.pexels.com/photos/1397308/pexels-photo-1397308.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: 'duck-confit',
                name: 'Duck Confit',
                description: 'Slow-cooked duck leg with roasted vegetables and orange glaze',
                price: 42,
                category: 'mains',
                image: 'https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: 'lamb-rack',
                name: 'Herb-Crusted Lamb Rack',
                description: 'Premium lamb rack with rosemary crust, mint jelly, and seasonal vegetables',
                price: 48,
                category: 'mains',
                image: 'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: 'wagyu-ribeye',
                name: 'Wagyu Ribeye',
                description: 'Premium grade 9+ Wagyu ribeye, grilled to perfection with garlic butter',
                price: 85,
                category: 'steaks',
                image: 'https://images.pexels.com/photos/361184/asparagus-steak-veal-steak-veal-361184.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: 'porterhouse',
                name: 'Dry-Aged Porterhouse',
                description: '28-day dry-aged porterhouse steak with truffle mashed potatoes',
                price: 65,
                category: 'steaks',
                image: 'https://images.pexels.com/photos/793785/pexels-photo-793785.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: 'chocolate-souffle',
                name: 'Dark Chocolate Soufflé',
                description: 'Rich dark chocolate soufflé with vanilla bean ice cream',
                price: 16,
                category: 'desserts',
                image: 'https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            {
                id: 'tiramisu',
                name: 'Classic Tiramisu',
                description: 'Traditional Italian tiramisu with espresso-soaked ladyfingers',
                price: 14,
                category: 'desserts',
                image: 'https://images.pexels.com/photos/1098592/pexels-photo-1098592.jpeg?auto=compress&cs=tinysrgb&w=400'
            }
        ];
    }

    setupOrderOptions() {
        // Order type selection
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.orderType = btn.dataset.type;
                this.updateDeliveryFee();
            });
        });

        // Location selection
        const locationSelect = document.querySelector('.location-select');
        if (locationSelect) {
            locationSelect.addEventListener('change', (e) => {
                this.selectedLocation = e.target.value;
            });
        }

        // Time selection
        document.querySelectorAll('.time-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.selectedTime = btn.textContent;
            });
        });
    }

    setupMenuCategories() {
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.filterMenuItems(btn.dataset.category);
            });
        });
    }

    renderMenuItems() {
        const menuGrid = document.getElementById('orderMenuGrid');
        if (!menuGrid) return;

        menuGrid.innerHTML = '';

        this.menuItems.forEach(item => {
            const menuItemElement = this.createMenuItemElement(item);
            menuGrid.appendChild(menuItemElement);
        });
    }

    createMenuItemElement(item) {
        const div = document.createElement('div');
        div.className = 'order-menu-item';
        div.dataset.category = item.category;

        div.innerHTML = `
            <div class="order-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="order-item-content">
                <h4>${item.name}</h4>
                <p>${item.description}</p>
                <div class="order-item-footer">
                    <span class="order-item-price">$${item.price}</span>
                    <div class="quantity-controls">
                        <button class="quantity-btn minus" data-item="${item.id}">-</button>
                        <span class="quantity-display" data-item="${item.id}">0</span>
                        <button class="quantity-btn plus" data-item="${item.id}">+</button>
                    </div>
                </div>
            </div>
        `;

        // Setup quantity controls
        const minusBtn = div.querySelector('.minus');
        const plusBtn = div.querySelector('.plus');
        const quantityDisplay = div.querySelector('.quantity-display');

        minusBtn.addEventListener('click', () => {
            const currentQuantity = this.getItemQuantity(item.id);
            if (currentQuantity > 0) {
                this.updateQuantity(item.id, currentQuantity - 1);
            }
        });

        plusBtn.addEventListener('click', () => {
            const currentQuantity = this.getItemQuantity(item.id);
            if (currentQuantity === 0) {
                this.addToCart(item);
            } else {
                this.updateQuantity(item.id, currentQuantity + 1);
            }
        });

        // Update initial quantity display
        const currentQuantity = this.getItemQuantity(item.id);
        quantityDisplay.textContent = currentQuantity;

        return div;
    }

    filterMenuItems(category) {
        const menuItems = document.querySelectorAll('.order-menu-item');
        
        menuItems.forEach(item => {
            if (category === 'all' || item.dataset.category === category) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    }

    addToCart(item) {
        const existingItem = this.cart.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({ ...item, quantity: 1 });
        }

        this.saveCart();
        this.updateCartDisplay();
        this.updateQuantityDisplays();
    }

    removeFromCart(itemId) {
        this.cart = this.cart.filter(item => item.id !== itemId);
        this.saveCart();
        this.updateCartDisplay();
        this.updateQuantityDisplays();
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
                this.updateQuantityDisplays();
            }
        }
    }

    getItemQuantity(itemId) {
        const item = this.cart.find(cartItem => cartItem.id === itemId);
        return item ? item.quantity : 0;
    }

    updateQuantityDisplays() {
        document.querySelectorAll('.quantity-display').forEach(display => {
            const itemId = display.dataset.item;
            const quantity = this.getItemQuantity(itemId);
            display.textContent = quantity;
        });
    }

    updateCartDisplay() {
        const cartItems = document.getElementById('cartItems');
        const cartSummary = document.getElementById('cartSummary');
        const cartCount = document.querySelector('.cart-count');
        const checkoutBtn = document.getElementById('checkoutBtn');

        if (!cartItems) return;

        // Update cart count
        const totalItems = this.cart.reduce((total, item) => total + item.quantity, 0);
        if (cartCount) {
            cartCount.textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;
        }

        // Update cart items
        if (this.cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <p>Your cart is empty</p>
                    <p>Add items from the menu to get started</p>
                </div>
            `;
            if (cartSummary) cartSummary.style.display = 'none';
            if (checkoutBtn) checkoutBtn.disabled = true;
        } else {
            cartItems.innerHTML = this.cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">$${item.price} each</div>
                    </div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn minus" onclick="orderManager.updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn plus" onclick="orderManager.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                    </div>
                </div>
            `).join('');

            if (cartSummary) cartSummary.style.display = 'block';
            if (checkoutBtn) checkoutBtn.disabled = false;
            this.updateCartSummary();
        }
    }

    updateCartSummary() {
        const subtotal = this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        const deliveryFee = this.orderType === 'delivery' ? 5 : 0;
        const gst = (subtotal + deliveryFee) * 0.1;
        const total = subtotal + deliveryFee + gst;

        document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
        document.getElementById('deliveryFee').textContent = `$${deliveryFee.toFixed(2)}`;
        document.getElementById('gst').textContent = `$${gst.toFixed(2)}`;
        document.getElementById('total').textContent = `$${total.toFixed(2)}`;
    }

    updateDeliveryFee() {
        this.updateCartSummary();
    }

    setupCheckout() {
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                this.proceedToCheckout();
            });
        }
    }

    proceedToCheckout() {
        if (this.cart.length === 0) return;

        // Simulate checkout process
        const orderData = {
            items: this.cart,
            orderType: this.orderType,
            location: this.selectedLocation,
            time: this.selectedTime,
            total: this.cart.reduce((total, item) => total + (item.price * item.quantity), 0)
        };

        // In a real application, this would send data to a payment processor
        console.log('Order data:', orderData);

        // Show success message
        if (window.SmokeAndSizzleApp) {
            const app = new window.SmokeAndSizzleApp();
            app.showNotification('Redirecting to secure checkout...', 'success');
        }

        // Simulate redirect to payment page
        setTimeout(() => {
            alert('In a real application, you would be redirected to a secure payment processor like Stripe or PayPal.');
        }, 1500);
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }
}

// Initialize order manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.order-container')) {
        window.orderManager = new OrderManager();
    }
});