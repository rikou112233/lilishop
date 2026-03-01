<template>
    <header>
        <div class="header-content">
            <h1>✨ Ayoub Accessories</h1>
            <div class="header-right" v-if="!isLoginPage">
                <div class="cart-icon" @click="goToCart" style="cursor: pointer;">
                    <span>🛒</span>
                    <span class="cart-count" v-if="cartCount > 0">{{ cartCount }}</span>
                </div>
            </div>
        </div>
    </header>
    <main>
        <router-view :key="$route.fullPath" />
    </main>
</template>

<script>
import { defineComponent } from 'vue'
import { useRouter } from 'vue-router'

export default defineComponent({
    name: 'App',
    setup() {
        const router = useRouter()
        
        return {
            goToCart: () => router.push('/cart')
        }
    },
    computed: {
        isLoginPage() {
            return this.$route.path === '/login'
        },
        cartCount() {
            const cart = JSON.parse(localStorage.getItem('cart') || '[]')
            return cart.length
        }
    },
    watch: {
        '$route.path'() {
            this.$forceUpdate()
        }
    }
})
</script>

<style scoped>
header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 20px 0;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.header-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

h1 {
    font-size: 28px;
    font-weight: 300;
    letter-spacing: 1px;
}

.header-right {
    display: flex;
    align-items: center;
    gap: 30px;
}

.cart-icon {
    font-size: 24px;
    position: relative;
    display: flex;
    align-items: center;
    gap: 8px;
}

.cart-count {
    background: #ff6b6b;
    color: white;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: bold;
}

main {
    flex: 1;
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
    padding: 20px;
}
</style>
