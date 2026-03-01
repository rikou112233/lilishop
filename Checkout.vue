<template>
    <div>
        <div class="nav-buttons">
            <button @click="goToCart" class="btn-secondary">← Back to Cart</button>
        </div>

        <h2>Complete Your Order</h2>

        <div v-if="success" class="success-message">
            ✓ Order submitted successfully! Check your email for confirmation.
        </div>

        <div v-if="error" class="error-message">
            ✗ {{ error }}
        </div>

        <div v-if="!success" class="checkout-container">
            <!-- Order Summary -->
            <div class="section">
                <h3>Order Summary</h3>
                <div class="order-items">
                    <div v-for="item in cart" :key="item.id" class="item-row">
                        <span>{{ item.name }} x{{ item.quantity }}</span>
                        <span>${{ (item.price * item.quantity).toFixed(2) }}</span>
                    </div>
                </div>
                <div class="order-total">
                    <div class="total-row">
                        <span>Subtotal:</span>
                        <span>${{ subtotal.toFixed(2) }}</span>
                    </div>
                    <div class="total-row">
                        <span>Tax (10%):</span>
                        <span>${{ tax.toFixed(2) }}</span>
                    </div>
                    <div class="total-row final">
                        <span>Total:</span>
                        <span>${{ total.toFixed(2) }}</span>
                    </div>
                </div>
            </div>

            <!-- Contact Information -->
            <div class="section">
                <h3>Delivery Information</h3>
                <div class="info-box">
                    <div class="info-row">
                        <strong>Name:</strong> {{ user.firstName }} {{ user.lastName }}
                    </div>
                    <div class="info-row">
                        <strong>Email:</strong> {{ user.email }}
                    </div>
                    <div class="info-row">
                        <strong>Location:</strong> {{ user.location }}
                    </div>
                </div>
            </div>

            <!-- Payment Methods -->
            <div class="section">
                <h3>Choose Contact Method</h3>
                <p class="subtitle">How would you like to proceed with your order?</p>
                <div class="payment-methods">
                    <button
                        v-for="method in paymentMethods"
                        :key="method.id"
                        @click="selectMethod(method.id)"
                        :class="['method-btn', { selected: selectedMethod === method.id }]"
                    >
                        <div class="method-icon">{{ method.icon }}</div>
                        <div class="method-name">{{ method.name }}</div>
                    </button>
                </div>
            </div>

            <!-- Submit Order Button -->
            <div class="section">
                <button
                    @click="submitOrder"
                    :disabled="!selectedMethod || loading"
                    class="btn-submit"
                >
                    <span v-if="!loading">📧 Complete Order via {{ getMethodName() }}</span>
                    <span v-else>Processing...</span>
                </button>
            </div>

            <!-- Contact Links -->
            <div class="section contact-section">
                <h3>Or Connect Directly</h3>
                <div class="social-links">
                    <a href="https://www.instagram.com" target="_blank" class="social-btn instagram">
                        📷 Instagram
                    </a>
                    <a href="https://wa.me/1234567890" target="_blank" class="social-btn whatsapp">
                        💬 WhatsApp
                    </a>
                    <a href="https://www.facebook.com" target="_blank" class="social-btn facebook">
                        👍 Facebook
                    </a>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
    name: 'Checkout',
    data() {
        return {
            cart: [],
            user: {},
            selectedMethod: null,
            loading: false,
            success: false,
            error: null,
            paymentMethods: [
                { id: 'email', name: 'Email', icon: '📧' },
                { id: 'instagram', name: 'Instagram', icon: '📷' },
                { id: 'whatsapp', name: 'WhatsApp', icon: '💬' },
                { id: 'facebook', name: 'Facebook', icon: '👍' }
            ]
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
        this.loadData()
    },
    methods: {
        loadData() {
            this.cart = JSON.parse(localStorage.getItem('cart') || '[]')
            this.user = JSON.parse(localStorage.getItem('user') || '{}')

            if (!this.user.firstName || this.cart.length === 0) {
                this.$router.push('/login')
            }
        },
        selectMethod(methodId) {
            this.selectedMethod = methodId
            this.error = null
        },
        getMethodName() {
            const method = this.paymentMethods.find(m => m.id === this.selectedMethod)
            return method ? method.name : 'Contact'
        },
        submitOrder() {
            if (!this.selectedMethod) {
                this.error = 'Please select a contact method'
                return
            }

            if (this.selectedMethod === 'email') {
                this.sendEmailOrder()
            } else {
                this.handleSocialMethod()
            }
        },
        sendEmailOrder() {
            this.loading = true
            this.error = null

            const orderData = {
                firstName: this.user.firstName,
                lastName: this.user.lastName,
                email: this.user.email,
                location: this.user.location,
                cartItems: this.cart.map(item => ({
                    name: item.name,
                    quantity: item.quantity,
                    price: item.price
                })),
                totalPrice: this.total.toFixed(2)
            }

            fetch('http://localhost:3000/api/order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(orderData)
            })
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`)
                    }
                    return response.json()
                })
                .then(data => {
                    if (data.success) {
                        this.success = true
                        localStorage.setItem('cart', JSON.stringify([]))
                        setTimeout(() => {
                            this.$router.push('/shop')
                        }, 3000)
                    } else {
                        this.error = data.message || 'Failed to submit order'
                    }
                })
                .catch(error => {
                    console.error('Error:', error)
                    this.error = `Cannot connect to backend: ${error.message}. Make sure the server is running on port 3000.`
                })
                .finally(() => {
                    this.loading = false
                })
        },
        handleSocialMethod() {
            // For social methods, show instructions
            let message = `Order Details:\n\n`
            message += `Customer: ${this.user.firstName} ${this.user.lastName}\n`
            message += `Email: ${this.user.email}\n`
            message += `Location: ${this.user.location}\n\n`
            message += `Items:\n`
            this.cart.forEach(item => {
                message += `- ${item.name} x${item.quantity}: $${item.price}\n`
            })
            message += `\nTotal: $${this.total.toFixed(2)}`

            if (this.selectedMethod === 'whatsapp') {
                const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`
                window.open(whatsappUrl, '_blank')
            } else if (this.selectedMethod === 'instagram') {
                alert('Please send the following order details via Instagram DM:\n\n' + message)
            } else if (this.selectedMethod === 'facebook') {
                alert('Please send the following order details via Facebook Messenger:\n\n' + message)
            }

            this.success = true
            localStorage.setItem('cart', JSON.stringify([]))
            setTimeout(() => {
                this.$router.push('/shop')
            }, 2000)
        },
        goToCart() {
            this.$router.push('/cart')
        }
    }
})
</script>

<style scoped>
h2 {
    margin-bottom: 30px;
    color: #333;
}

h3 {
    margin-bottom: 20px;
    color: #333;
    font-size: 18px;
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

.checkout-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;
}

.section {
    background: white;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}

.section:last-child {
    grid-column: 1 / -1;
}

.subtitle {
    color: #666;
    font-size: 14px;
    margin-bottom: 15px;
}

.order-items {
    margin-bottom: 15px;
    border-bottom: 1px solid #eee;
    padding-bottom: 15px;
}

.item-row {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    font-size: 14px;
}

.order-total {
    margin-top: 15px;
}

.total-row {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    font-size: 15px;
}

.total-row.final {
    font-weight: bold;
    font-size: 18px;
    color: #667eea;
    border-top: 2px solid #eee;
    padding-top: 10px;
    margin-top: 10px;
}

.info-box {
    background: #f5f5f5;
    padding: 15px;
    border-radius: 5px;
}

.info-row {
    margin-bottom: 10px;
    font-size: 14px;
    line-height: 1.6;
}

.payment-methods {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
}

.method-btn {
    padding: 20px;
    border: 2px solid #ddd;
    background: white;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}

.method-btn:hover {
    border-color: #667eea;
    background: #f8f9ff;
}

.method-btn.selected {
    border-color: #667eea;
    background: #667eea;
    color: white;
}

.method-icon {
    font-size: 28px;
}

.method-name {
    font-weight: 600;
    font-size: 14px;
}

.btn-submit {
    width: 100%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 15px 30px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
    font-weight: 600;
    transition: transform 0.2s, box-shadow 0.2s;
}

.btn-submit:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.btn-submit:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.contact-section {
    grid-column: 1 / -1;
}

.social-links {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
}

.social-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 15px 20px;
    border-radius: 8px;
    color: white;
    text-decoration: none;
    font-weight: 600;
    font-size: 14px;
    transition: transform 0.2s, box-shadow 0.2s;
    gap: 8px;
}

.social-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

.social-btn.instagram {
    background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
}

.social-btn.whatsapp {
    background: #25d366;
}

.social-btn.facebook {
    background: #1877f2;
}

.success-message {
    background: #d4edda;
    border: 1px solid #c3e6cb;
    color: #155724;
    padding: 15px;
    border-radius: 5px;
    margin-bottom: 20px;
    font-weight: 600;
}

.error-message {
    background: #f8d7da;
    border: 1px solid #f5c6cb;
    color: #721c24;
    padding: 15px;
    border-radius: 5px;
    margin-bottom: 20px;
}

@media (max-width: 1024px) {
    .checkout-container {
        grid-template-columns: 1fr;
    }

    .section:last-child {
        grid-column: 1;
    }
}

@media (max-width: 768px) {
    .payment-methods {
        grid-template-columns: repeat(2, 1fr);
    }

    .social-links {
        grid-template-columns: 1fr;
    }

    .section {
        padding: 15px;
    }
}
</style>
