<template>
    <div>
        <div class="nav-buttons">
            <button @click="goToCart" class="btn-view-cart">🛒 View Cart ({{ cartCount }} items)</button>
        </div>

        <h2>Welcome {{ userName }}! Browse Our Accessories</h2>

        <div v-if="loading" style="text-align: center; padding: 40px;">
            <p>Loading products...</p>
        </div>

        <div v-else-if="error" class="error-message">
            {{ error }}
            <br />
            <small>Make sure the backend server is running on http://localhost:3000</small>
        </div>

        <div v-else class="product-grid">
            <div v-for="product in products" :key="product.id" class="product-card">
                <img :src="product.image" :alt="product.name" class="product-image" />
                <div class="product-info">
                    <div class="product-name">{{ product.name }}</div>
                    <div class="product-description">{{ product.description }}</div>
                    <div class="product-price">${{ product.price.toFixed(2) }}</div>
                    <button @click="addToCart(product)" class="btn-add">Add to Cart</button>
                </div>
            </div>
        </div>

        <div v-if="!loading && !error && products.length === 0" class="empty-state">
            <p>No products available</p>
        </div>
    </div>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
    name: 'Shop',
    data() {
        return {
            products: [],
            loading: true,
            error: null,
            userName: ''
        }
    },
    computed: {
        cartCount() {
            const cart = JSON.parse(localStorage.getItem('cart') || '[]')
            return cart.length
        }
    },
    mounted() {
        this.checkAuth()
        this.fetchProducts()
    },
    methods: {
        checkAuth() {
            const user = JSON.parse(localStorage.getItem('user'))
            if (!user) {
                this.$router.push('/login')
            } else {
                this.userName = user.firstName
            }
        },
        fetchProducts() {
            this.loading = true
            this.error = null

            fetch('http://localhost:3000/api/products')
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`)
                    }
                    return response.json()
                })
                .then(data => {
                    if (data.success) {
                        this.products = data.products
                    } else {
                        this.error = 'Failed to load products'
                    }
                })
                .catch(error => {
                    console.error('Error fetching products:', error)
                    this.error = `Cannot connect to backend: ${error.message}. Make sure server is running on port 3000.`
                })
                .finally(() => {
                    this.loading = false
                })
        },
        addToCart(product) {
            const cart = JSON.parse(localStorage.getItem('cart') || '[]')
            
            // Check if product already in cart
            const existingItem = cart.find(item => item.id === product.id)
            
            if (existingItem) {
                existingItem.quantity += 1
            } else {
                cart.push({
                    ...product,
                    quantity: 1
                })
            }
            
            localStorage.setItem('cart', JSON.stringify(cart))
            alert(`${product.name} added to cart!`)
            this.$forceUpdate()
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
    font-weight: 300;
}

.nav-buttons {
    display: flex;
    gap: 10px;
    margin-bottom: 30px;
}

.btn-view-cart {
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

.btn-view-cart:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
}

.product-card {
    background: white;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    transition: transform 0.3s, box-shadow 0.3s;
}

.product-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 20px rgba(0,0,0,0.15);
}

.product-image {
    width: 100%;
    height: 200px;
    object-fit: cover;
    background: #f0f0f0;
}

.product-info {
    padding: 15px;
}

.product-name {
    font-weight: 600;
    color: #333;
    margin-bottom: 5px;
}

.product-description {
    font-size: 13px;
    color: #666;
    margin-bottom: 10px;
}

.product-price {
    font-size: 20px;
    color: #667eea;
    font-weight: bold;
    margin-bottom: 10px;
}

.btn-add {
    width: 100%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 10px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 600;
    transition: transform 0.2s, box-shadow 0.2s;
}

.btn-add:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.error-message {
    background: #f8d7da;
    border: 1px solid #f5c6cb;
    color: #721c24;
    padding: 15px;
    border-radius: 5px;
    margin-bottom: 20px;
}

.empty-state {
    text-align: center;
    padding: 40px 20px;
    color: #999;
}

@media (max-width: 768px) {
    .product-grid {
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    }
}
</style>
