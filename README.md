# 🎀 Ayoub Accessories - E-Commerce Platform

A modern, fully functional e-commerce website built with **Vue.js 3** (frontend) and **Node.js/Express** (backend) with email notification support.

## ✨ Features

- **Login Page**: Collect customer information (First Name, Last Name, Location, Email)
- **Product Shop**: Display accessories with images, descriptions, and prices
- **Shopping Cart**: Add/remove items, adjust quantities, view totals with tax
- **Checkout**: Multiple payment methods (Email, Instagram, WhatsApp, Facebook)
- **Email Notifications**: Automatic order confirmation emails via Nodemailer
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Real-time Updates**: Live cart count and order processing

## 📋 Project Structure

```
project/
├── frontend/                 # Vue.js application
│   ├── src/
│   │   ├── App.vue          # Main app component
│   │   ├── main.js          # Entry point
│   │   ├── router.js        # Vue Router configuration
│   │   └── components/
│   │       ├── Login.vue    # Login page
│   │       ├── Shop.vue     # Product listing
│   │       ├── Cart.vue     # Shopping cart
│   │       └── Checkout.vue # Checkout & payment
│   ├── index.html           # HTML template
│   ├── vite.config.js       # Vite build configuration
│   └── package.json         # Frontend dependencies
├── backend/                  # Node.js server
│   ├── server.js            # Express server
│   ├── package.json         # Backend dependencies
│   └── .env.example         # Environment variables template
└── README.md                # This file
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (optional)

### Step 1: Install Node.js

1. Visit [nodejs.org](https://nodejs.org/)
2. Download the LTS version for Windows
3. Run the installer and follow the setup wizard
4. Open a new terminal (PowerShell or Command Prompt) and verify:
   ```bash
   node --version
   npm --version
   ```

### Step 2: Setup Gmail App Password

To enable email notifications, you need to create a Gmail App Password:

1. **Enable 2-Factor Authentication on your Gmail account:**
   - Go to [myaccount.google.com](https://myaccount.google.com)
   - Click "Security" on the left sidebar
   - Enable "2-Step Verification"

2. **Create an App Password:**
   - Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
   - Select "Mail" and "Windows Computer"
   - Google will generate a 16-character password
   - Copy this password (you'll use it in Step 4)

### Step 3: Install Backend Dependencies

1. Open terminal in the `backend` folder:
   ```bash
   cd backend
   npm install
   ```

2. Create a `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. Edit `.env` with your Gmail credentials:
   ```
   GMAIL_USER=your-email@gmail.com
   GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
   PORT=3000
   ```
   > Replace with your actual Gmail address and the 16-character app password from Step 2

4. Test the email configuration:
   ```bash
   npm start
   ```
   You should see:
   ```
   ✓ Server running on http://localhost:3000
   ✓ Email notifications enabled: your-email@gmail.com
   ```

5. Keep the server running (don't close this terminal)

### Step 4: Install Frontend Dependencies

1. Open a **new terminal** in the `frontend` folder:
   ```bash
   cd frontend
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

   You should see:
   ```
   VITE v5.0.8  ready in X ms

   ➜  Local:   http://localhost:5173/
   ```

### Step 5: Access the Application

1. Open your browser and go to: **http://localhost:5173**
2. You should see the Ayoub Accessories welcome page

## 📝 How to Use

### Login Page
1. Enter your First Name
2. Enter your Last Name
3. Enter your Email address
4. Enter your Location
5. Click "Continue to Shop"

### Shopping Page
1. Browse the accessories
2. Click "Add to Cart" on the products you want
3. Use the cart icon in the header to view your cart
4. Click "Proceed to Checkout" when done

### Cart Page
1. View all items in your cart
2. Adjust quantities with +/- buttons
3. See the total with tax calculation
4. Click "Proceed to Checkout"

### Checkout Page
1. Review your order summary
2. Verify your delivery information
3. Choose a contact method:
   - **Email**: Sends order directly to your email
   - **Instagram**: Share order details via Instagram DM
   - **WhatsApp**: Share order via WhatsApp
   - **Facebook**: Share order via Facebook Messenger
4. Click "Complete Order"

## 🔧 Troubleshooting

### "Cannot connect to backend" error
- ✓ Make sure the backend server is running (`npm start` in the backend folder)
- ✓ The backend must be running on `http://localhost:3000`
- ✓ Check that port 3000 is not blocked by a firewall

### Email not being sent
- ✓ Check that `.env` file has correct Gmail credentials
- ✓ Verify you created an App Password (not your regular Gmail password)
- ✓ Make sure 2-Factor Authentication is enabled on your Gmail
- ✓ Check the terminal for error messages

### "Module not found" errors
- ✓ Run `npm install` in both `frontend` and `backend` folders
- ✓ Delete `node_modules` folder and `package-lock.json`, then run `npm install` again

### Port already in use
- ✓ Backend port 3000: `netstat -ano | findstr :3000` (Windows PowerShell)
- ✓ Frontend port 5173: Change in `frontend/vite.config.js` if needed

## 📧 Email Configuration Details

The application uses **Nodemailer** with Gmail SMTP:
- **Service**: Gmail
- **Port**: 587 (TLS)
- **From**: Your Gmail address
- **To**: Your Gmail address (where you receive order notifications)

### Security Note
- Never commit your `.env` file with real credentials to git
- Use `.env.example` as a template
- App Password is more secure than regular Gmail password

## 🎨 Customization

### Change Shop Email
Edit `backend/server.js` line ~85 to change the recipient email:
```javascript
to: process.env.GMAIL_USER || 'your-email@gmail.com',
```

### Add More Products
Edit `backend/server.js` around line ~20 in the `products` array:
```javascript
const products = [
    {
        id: 7,
        name: 'New Product',
        description: 'Description here',
        price: 29.99,
        image: 'https://via.placeholder.com/300x300?text=Product'
    },
    // ... more products
];
```

### Customize Styling
Edit `frontend/index.html` (CSS section) or individual Vue components (`.vue` files)

## 🚀 Deployment

### Running in Production

**Backend:**
```bash
cd backend
npm install --production
PORT=3000 npm start
```

**Frontend (Build for production):**
```bash
cd frontend
npm run build
```
The built files will be in `frontend/dist` and can be served by the backend.

## 📚 Technology Stack

**Frontend:**
- Vue.js 3
- Vue Router (for navigation)
- Vite (build tool)
- Axios (HTTP client)
- CSS3 (responsive design)

**Backend:**
- Node.js
- Express.js (web server)
- Nodemailer (email service)
- CORS (cross-origin requests)
- dotenv (environment variables)

## 📲 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 💡 Tips

1. **Keep servers running**: Both backend and frontend must be running for full functionality
2. **Check console**: Open browser DevTools (F12) to see any errors
3. **Test email first**: Send a test email before accepting real orders
4. **Clear cache**: If changes don't appear, clear browser cache (Ctrl+Shift+Delete)

## 🤝 Support

For issues with:
- **Gmail App Passwords**: Visit [accounts.google.com/security](https://accounts.google.com/security)
- **Node.js/npm**: Visit [nodejs.org](https://nodejs.org/)
- **Vue.js**: Visit [vuejs.org](https://vuejs.org/)

## 📄 License

ISC License

---

**Made with ❤️ for Ayoub Accessories**

**Happy Selling! 🎉**
