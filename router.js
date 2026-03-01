import { createRouter, createWebHistory } from 'vue-router'
import Login from './components/Login.vue'
import Shop from './components/Shop.vue'
import Cart from './components/Cart.vue'
import Checkout from './components/Checkout.vue'

const routes = [
    {
        path: '/',
        redirect: '/login'
    },
    {
        path: '/login',
        name: 'Login',
        component: Login
    },
    {
        path: '/shop',
        name: 'Shop',
        component: Shop
    },
    {
        path: '/cart',
        name: 'Cart',
        component: Cart
    },
    {
        path: '/checkout',
        name: 'Checkout',
        component: Checkout
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
