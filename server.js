// server.js - Backend for Ayoub Accessories e-commerce
// Requirements: Express, CORS, JSON body parsing, Nodemailer email notifications

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');

// create express app
const app = express();

// enable CORS (Cross-Origin Resource Sharing) so the Vue frontend can talk to this API
app.use(cors());

// parse incoming JSON payloads
app.use(express.json());

// serve static files from frontend build
app.use(express.static(path.join(__dirname, '../frontend/dist')));

// Dummy products data - in production, this would come from a database
const products = [
    {
        id: 1,
        name: 'Gold Necklace',
        description: 'Beautiful gold plated necklace',
        price: 25.99,
        image: 'https://via.placeholder.com/300x300?text=Gold+Necklace'
    },
    {
        id: 2,
        name: 'Silver Earrings',
        description: 'Elegant silver earrings',
        price: 15.99,
        image: 'https://via.placeholder.com/300x300?text=Silver+Earrings'
    },
    {
        id: 3,
        name: 'Diamond Ring',
        description: 'Sparkling diamond ring',
        price: 49.99,
        image: 'https://via.placeholder.com/300x300?text=Diamond+Ring'
    },
    {
        id: 4,
        name: 'Pearl Bracelet',
        description: 'Elegant pearl bracelet',
        price: 35.50,
        image: 'https://via.placeholder.com/300x300?text=Pearl+Bracelet'
    },
    {
        id: 5,
        name: 'Gemstone Pendant',
        description: 'Colorful gemstone pendant',
        price: 29.99,
        image: 'https://via.placeholder.com/300x300?text=Gemstone+Pendant'
    },
    {
        id: 6,
        name: 'Classic Watch',
        description: 'Timeless classic watch',
        price: 59.99,
        image: 'https://via.placeholder.com/300x300?text=Classic+Watch'
    }
];

// Health check route
app.get('/api/health', (req, res) => {
    res.json({ status: 'Server is running' });
});

// GET route to fetch products
app.get('/api/products', (req, res) => {
    res.json({ success: true, products: products });
});

// POST route to receive orders
app.post('/api/order', async (req, res) => {
    const { firstName, lastName, location, email, cartItems, totalPrice } = req.body;

    // basic validation
    if (!firstName || !lastName || !location || !email || !Array.isArray(cartItems) || cartItems.length === 0 || !totalPrice) {
        return res.status(400).json({ success: false, message: 'All fields are required and cartItems must be a non-empty array' });
    }

    try {
        // configure nodemailer transporter using Gmail and App Password
        // Using environment variables for security
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_USER || 'rikou.shop10@gmail.com',
                pass: process.env.GMAIL_APP_PASSWORD || '1515758844555176'
            }
        });

        // build email content
        const itemsList = cartItems.map(item => `- ${item.name} x${item.quantity}: $${item.price}`).join('\n');
        const mailOptions = {
            from: process.env.GMAIL_USER || 'your-email@gmail.com',
            to: process.env.GMAIL_USER || 'rikou.shop10@gmail.com',
            subject: 'New Order from Ayoub Accessories',
            text: `New order received:\n
Customer Name: ${firstName} ${lastName}\nEmail: ${email}\nLocation: ${location}\n\nOrdered Products:\n${itemsList}\n\nTotal Price: $${totalPrice}`
        };

        await transporter.sendMail(mailOptions);
        console.log('Order email sent successfully');
        return res.json({ success: true, message: 'Order sent successfully and email notification received' });
    } catch (error) {
        console.error('Error sending email', error);
        return res.status(500).json({ success: false, message: 'Failed to send order email. Please check server configuration.' });
    }
});

// Health check for order endpoint
app.post('/api/test-email', async (req, res) => {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASSWORD
            }
        });

        const mailOptions = {
            from: process.env.GMAIL_USER,
            to: process.env.GMAIL_USER,
            subject: 'Test Email from Ayoub Accessories',
            text: 'This is a test email. If you received this, your email configuration is working correctly.'
        };

        await transporter.sendMail(mailOptions);
        res.json({ success: true, message: 'Test email sent successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Test email failed: ' + error.message });
    }
});

// Serve the Vue app for any undefined routes (SPA fallback)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

// start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✓ Server running on http://localhost:${PORT}`);
    console.log(`✓ Email notifications enabled: ${process.env.GMAIL_USER || 'Not configured'}`);
});
