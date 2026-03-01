<template>
    <div class="container">
        <div class="login-box">
            <h2>Welcome to Ayoub Accessories</h2>
            <p class="subtitle">Please enter your details to continue shopping</p>

            <form @submit.prevent="handleLogin">
                <div class="form-row">
                    <div class="form-group">
                        <label for="firstName">First Name</label>
                        <input
                            id="firstName"
                            v-model="form.firstName"
                            type="text"
                            placeholder="Enter your first name"
                            @blur="validateField('firstName')"
                        />
                        <div v-if="errors.firstName" class="form-error">{{ errors.firstName }}</div>
                    </div>
                    <div class="form-group">
                        <label for="lastName">Last Name</label>
                        <input
                            id="lastName"
                            v-model="form.lastName"
                            type="text"
                            placeholder="Enter your last name"
                            @blur="validateField('lastName')"
                        />
                        <div v-if="errors.lastName" class="form-error">{{ errors.lastName }}</div>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="email">Email Address</label>
                        <input
                            id="email"
                            v-model="form.email"
                            type="email"
                            placeholder="Enter your email"
                            @blur="validateField('email')"
                        />
                        <div v-if="errors.email" class="form-error">{{ errors.email }}</div>
                    </div>
                    <div class="form-group">
                        <label for="location">Location</label>
                        <input
                            id="location"
                            v-model="form.location"
                            type="text"
                            placeholder="Enter your location"
                            @blur="validateField('location')"
                        />
                        <div v-if="errors.location" class="form-error">{{ errors.location }}</div>
                    </div>
                </div>

                <button type="submit" class="btn-primary">👉 Continue to Shop</button>
            </form>
        </div>
    </div>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
    name: 'Login',
    data() {
        return {
            form: {
                firstName: '',
                lastName: '',
                email: '',
                location: ''
            },
            errors: {}
        }
    },
    methods: {
        validateField(field) {
            if (!this.form[field] || this.form[field].trim() === '') {
                this.errors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} is required`
            } else if (field === 'email' && !this.isValidEmail(this.form.email)) {
                this.errors[field] = 'Please enter a valid email address'
            } else {
                delete this.errors[field]
            }
        },
        isValidEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            return re.test(email)
        },
        handleLogin() {
            // Validate all fields
            Object.keys(this.form).forEach(field => {
                this.validateField(field)
            })

            // If no errors, save user data and proceed
            if (Object.keys(this.errors).length === 0) {
                localStorage.setItem('user', JSON.stringify(this.form))
                this.$router.push('/shop')
            }
        }
    }
})
</script>

<style scoped>
.container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 70vh;
    padding: 20px;
}

.login-box {
    background: white;
    padding: 40px;
    border-radius: 10px;
    box-shadow: 0 2px 20px rgba(0,0,0,0.1);
    width: 100%;
    max-width: 500px;
}

h2 {
    text-align: center;
    color: #333;
    margin-bottom: 10px;
    font-size: 24px;
}

.subtitle {
    text-align: center;
    color: #999;
    margin-bottom: 30px;
    font-size: 14px;
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 20px;
}

.form-group {
    margin-bottom: 0;
}

label {
    display: block;
    margin-bottom: 8px;
    font-weight: 500;
    color: #333;
    font-size: 14px;
}

input {
    width: 100%;
    padding: 12px;
    border: 2px solid #e0e0e0;
    border-radius: 5px;
    font-size: 14px;
    transition: border-color 0.3s;
}

input:focus {
    outline: none;
    border-color: #667eea;
}

.form-error {
    color: #ff6b6b;
    font-size: 12px;
    margin-top: 5px;
}

.btn-primary {
    width: 100%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 14px 30px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
    font-weight: 600;
    transition: transform 0.2s, box-shadow 0.2s;
    margin-top: 10px;
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

@media (max-width: 600px) {
    .login-box {
        padding: 30px 20px;
    }

    .form-row {
        grid-template-columns: 1fr;
        gap: 15px;
    }

    h2 {
        font-size: 20px;
    }
}
</style>
