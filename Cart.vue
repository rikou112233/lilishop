<template>
    <div>
        <div class="nav-buttons">
            <button @click="goToShop" class="btn-secondary">← Back to Shop</button>
            <button v-if="cart.length > 0" @click="goToCheckout" class="btn-primary">Proceed to Checkout →</button>
        </div>

        <h2>Shopping Cart</h2>

        <div v-if="cart.length === 0" class="empty-state">
            <p>Your cart is empty</p>
            <button @click="goToShop" class="btn-primary">Continue Shopping</button>
        </div>

        <div v-else>
            <table class="cart-table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in cart" :key="item.id">
                        <td>{{ item.name }}</td>
                        <td>${{ item.price.toFixed(2) }}</td>
                        <td>
                            <div class="quantity-control">
                                <button @click="decreaseQuantity(item.id)" class="btn-qty">-</button>
                                <span>{{ item.quantity }}</span>
                                <button @click="increaseQuantity(item.id)" class="btn-qty">+</button>
                            </div>
                        </td>
                        <td>${{ (item.price * item.quantity).toFixed(2) }}</td>
                        <td>
                            <button @click="removeFromCart(item.id)" class="btn-danger">Remove</button>
                        </td>
                    </tr>
                </tbody>
            </table>

            <div class="cart-summary">
                <div class="summary-row">
                    <span>Subtotal:</span>
                    <span>${{ subtotal.toFixed(2) }}</span>
                </div>
                <div class="summary-row">
                    <span>Tax (10%):</span>
                    <span>${{ tax.toFixed(2) }}</span>
                </div>
                <div class="summary-row total">
                    <span>Total:</span>
                    <span>${{ total.toFixed(2) }}</span>
                </div>
            </div>

            <div class="checkout-section">
                <button @click="goToCheckout" class="btn-primary" style="width: 100%;">
                    Proceed to Checkout →
                </button>
            </div>
        </div>
    </div>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
    name: 'Cart',
    data() {
        return {
            cart: []
        }
    },
    computed: {
        subtotal() {
            return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        },
        tax() {
            return this.subtotal * 0.1
        },
        total() {
            return this.subtotal + this.tax
        }
    },
    mounted() {
        this.loadCart()
    },
    methods: {
        loadCart() {
            this.cart = JSON.parse(localStorage.getItem('cart') || '[]')
        },
        saveCart() {
            localStorage.setItem('cart', JSON.stringify(this.cart))
        },
        increaseQuantity(productId) {
            const item = this.cart.find(product => product.id === productId)
            if (item) {
                item.quantity += 1
                this.saveCart()
            }
        },
        decreaseQuantity(productId) {
            const item = this.cart.find(product => product.id === productId)
            if (item && item.quantity > 1) {
                item.quantity -= 1
                this.saveCart()
            }
        },
        removeFromCart(productId) {
            this.cart = this.cart.filter(item => item.id !== productId)
            this.saveCart()
        },
        goToShop() {
            this.$router.push('/shop')
        },
        goToCheckout() {
            if (this.cart.length === 0) {
                alert('Your cart is empty!')
                return
            }
            this.$router.push('/checkout')
        }
    }
})
</script>

<style scoped>
h2 {
    margin-bottom: 30px;
    color: #333;
}

.nav-buttons {
    display: flex;
    gap: 10px;
    margin-bottom: 30px;
}

.btn-secondary {
    background: #6c757d;
    color: white;
    padding: 12px 30px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
    font-weight: 600;
}

.btn-secondary:hover {
    background: #5a6268;
}

.btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 12px 30px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
    font-weight: 600;
    transition: transform 0.2s, box-shadow 0.2s;
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.cart-table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 20px;
    background: white;
}

.cart-table th {
    background: #f5f5f5;
    padding: 15px;
    text-align: left;
    font-weight: 600;
    border-bottom: 2px solid #ddd;
}

.cart-table td {
    padding: 15px;
    border-bottom: 1px solid #eee;
}

.quantity-control {
    display: flex;
    align-items: center;
    gap: 10px;
}

.btn-qty {
    background: #f0f0f0;
    border: 1px solid #ddd;
    padding: 5px 10px;
    cursor: pointer;
    border-radius: 3px;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.btn-qty:hover {
    background: #e0e0e0;
}

.btn-danger {
    background: #ff6b6b;
    color: white;
    border: none;
    padding: 8px 15px;
    border-radius: 3px;
    cursor: pointer;
    font-size: 14px;
    transition: background 0.2s;
}

.btn-danger:hover {
    background: #ff5252;
}

.cart-summary {
    background: #f5f5f5;
    padding: 20px;
    border-radius: 5px;
    margin-bottom: 20px;
}

.summary-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
    font-size: 16px;
}

.summary-row.total {
    font-size: 20px;
    font-weight: bold;
    color: #667eea;
    border-top: 2px solid #ddd;
    padding-top: 10px;
    margin-top: 10px;
}

.empty-state {
    text-align: center;
    padding: 40px 20px;
    color: #999;
}

.empty-state button {
    margin-top: 20px;
    width: 100%;
}

@media (max-width: 768px) {
    .cart-table {
        font-size: 14px;
    }

    .cart-table th,
    .cart-table td {
        padding: 10px;
    }
}
</style>
