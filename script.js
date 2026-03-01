// Redirect to login page if user not logged in
(function(){
    const stored = JSON.parse(localStorage.getItem('userProfile') || '{}');
    if(!stored || !stored.email){
        if(!window.location.pathname.endsWith('login.html')){
            window.location.href = 'login.html';
        }
    }
})();

// Basic interactivity

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const closeMenu = document.querySelector('.close-menu');

function toggleMenu() {
    if (mobileMenu.style.display === 'flex') {
        mobileMenu.style.display = 'none';
        hamburger.classList.remove('active');
    } else {
        mobileMenu.style.display = 'flex';
        hamburger.classList.add('active');
    }
}

// Close when a link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.style.display = 'none';
    });
});

hamburger.addEventListener('click', toggleMenu);
if (closeMenu) {
    closeMenu.addEventListener('click', toggleMenu);
}

// Page transition effect
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Cart system
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
const cartIndicator = document.querySelector('.cart span');
const cartIcon = document.querySelector('.cart');
const cartModal = document.getElementById('cart-modal');
const closeCartBtn = document.querySelector('.close-cart');

// Update cart counter
function updateCartCount() {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    if (cartIndicator) cartIndicator.textContent = totalItems;
}

// Display cart items in modal
function displayCartItems() {
    const cartContent = document.getElementById('cart-items');
    if (!cartContent) return;
    
    if (cartItems.length === 0) {
        cartContent.innerHTML = '<p style="text-align: center; padding: 2rem;">Your cart is empty</p>';
        return;
    }
    
    let totalPrice = 0;
    cartContent.innerHTML = cartItems.map(item => {
        totalPrice += item.price * item.quantity;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" />
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                </div>
                <div class="item-total">$${(item.price * item.quantity).toFixed(2)}</div>
                <button class="remove-item" onclick="removeFromCart('${item.name}')">✕</button>
            </div>
        `;
    }).join('');
    
    cartContent.innerHTML += `<div class="cart-total"><strong>Total: $${totalPrice.toFixed(2)}</strong></div>`;
}

// Add item to cart
function addToCart(name, price, image) {
    const existingItem = cartItems.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({ name, price, image, quantity: 1 });
    }
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartCount();
}

// Remove item from cart
function removeFromCart(name) {
    cartItems = cartItems.filter(item => item.name !== name);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartCount();
    displayCartItems();
}

// Toggle cart modal
if (cartIcon) {
    cartIcon.addEventListener('click', () => {
        if (cartModal) {
            cartModal.style.display = cartModal.style.display === 'block' ? 'none' : 'block';
            displayCartItems();
        }
    });
}

if (closeCartBtn) {
    closeCartBtn.addEventListener('click', () => {
        if (cartModal) cartModal.style.display = 'none';
    });
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (cartModal && e.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

// Attach to all add-to-cart buttons
const cartButtons = document.querySelectorAll('.add-to-cart');
cartButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const productCard = btn.closest('.product-card');
        const name = productCard.querySelector('h3').textContent;
        const price = parseFloat(productCard.querySelector('.price').textContent.replace('$', ''));
        const image = productCard.querySelector('img').src;
        
        addToCart(name, price, image);
        btn.textContent = 'Added!';
        setTimeout(() => btn.textContent = 'Add to Cart', 1000);
    });
});

// Initialize cart count on page load
updateCartCount();

// Accordion for guides
const accordions = document.querySelectorAll('.accordion');
accordions.forEach(acc => {
    acc.addEventListener('click', () => {
        const content = acc.nextElementSibling;
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + 'px';
        }
    });
});

// Lightbox for gallery
const modal = document.getElementById('lightbox-modal');
const modalImg = document.getElementById('lightbox-img');
const images = document.querySelectorAll('.gallery img');

images.forEach(img => {
    img.addEventListener('click', () => {
        modal.style.display = 'block';
        modalImg.src = img.src;
    });
});

if (modal) {
    modal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}

// Counters
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const inc = target / 200;
        if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(updateCount, 20);
        }
    };
    updateCount();
});

// Scroll to top button
const scrollBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollBtn.style.display = 'block';
    } else {
        scrollBtn.style.display = 'none';
    }
});
scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Form validation
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        if (!name.value || !email.value || !message.value) {
            alert('Please fill in all fields.');
        } else {
            alert('Thank you for your message!');
            contactForm.reset();
        }
    });
}

// Interactive heading tilt & click
(function(){
    const headings = document.querySelectorAll('h1, h2');
    headings.forEach(h => {
        h.classList.add('interactive-heading');
        h.addEventListener('mousemove', (e) => {
            const rect = h.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const px = (x / rect.width - 0.5) * 30; // rotateY range
            const py = (0.5 - y / rect.height) * 30; // rotateX range
            h.style.transform = `perspective(600px) rotateY(${px}deg) rotateX(${py}deg)`;
        });
        h.addEventListener('mouseleave', () => {
            h.style.transform = '';
        });
        h.addEventListener('click', () => {
            h.classList.add('clicked');
            setTimeout(() => h.classList.remove('clicked'), 400);
        });
    });
})();

// Social links editor (Contact page)
const igInput = document.getElementById('instagram-input');
const waInput = document.getElementById('whatsapp-input');
const fbInput = document.getElementById('facebook-input');
const igLink = document.getElementById('instagram-link');
const waLink = document.getElementById('whatsapp-link');
const fbLink = document.getElementById('facebook-link');
const saveSocialBtn = document.getElementById('save-social');

function applySocialLinks(links) {
    if (igLink) igLink.href = links.instagram || '#';
    if (waLink) waLink.href = links.whatsapp || '#';
    if (fbLink) fbLink.href = links.facebook || '#';
    if (igInput) igInput.value = links.instagram || '';
    if (waInput) waInput.value = links.whatsapp || '';
    if (fbInput) fbInput.value = links.facebook || '';
}

function loadSocialLinks() {
    try {
        const stored = JSON.parse(localStorage.getItem('socialLinks') || '{}');
        applySocialLinks(stored);
    } catch (e) {
        // ignore
    }
}

function saveSocialLinks() {
    function normInstagram(v) {
        if (!v) return '';
        v = v.trim();
        if (v.startsWith('http')) return v;
        v = v.replace(/^@/, '').replace(/\/$/, '');
        return 'https://www.instagram.com/' + v;
    }
    function normWhatsApp(v) {
        if (!v) return '';
        v = v.trim();
        if (v.startsWith('http')) return v;
        // keep only digits and plus
        const digits = v.replace(/[^0-9+]/g, '');
        // remove leading + for wa.me
        const clean = digits.replace(/^\+/, '');
        return 'https://wa.me/' + clean;
    }
    function normFacebook(v) {
        if (!v) return '';
        v = v.trim();
        if (v.startsWith('http')) return v;
        v = v.replace(/\/$/, '');
        return 'https://www.facebook.com/' + v.replace(/^@/, '');
    }

    const obj = {
        instagram: igInput ? normInstagram(igInput.value) : '',
        whatsapp: waInput ? normWhatsApp(waInput.value) : '',
        facebook: fbInput ? normFacebook(fbInput.value) : ''
    };
    localStorage.setItem('socialLinks', JSON.stringify(obj));
    applySocialLinks(obj);
    if (saveSocialBtn) {
        saveSocialBtn.textContent = 'Saved';
        setTimeout(() => saveSocialBtn.textContent = 'Save Links', 1200);
    }
}

if (igInput && igLink) {
    igInput.addEventListener('input', () => { igLink.href = igInput.value || '#'; });
}
if (waInput && waLink) {
    waInput.addEventListener('input', () => { waLink.href = waInput.value || '#'; });
}
if (fbInput && fbLink) {
    fbInput.addEventListener('input', () => { fbLink.href = fbInput.value || '#'; });
}
if (saveSocialBtn) saveSocialBtn.addEventListener('click', (e) => { e.preventDefault(); saveSocialLinks(); });

loadSocialLinks();

// If a social box has no link yet, prompt user to enter one instead of following '#'
[[igLink, igInput], [waLink, waInput], [fbLink, fbInput]].forEach(([link, input]) => {
    if (!link) return;
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href') || '';
        if (!href || href === '#') {
            e.preventDefault();
            alert('Please enter your account link in the field below and click "Save Links".');
            if (input) input.focus();
        }
    });
});
// ======== PAGINATION ========
const ITEMS_PER_PAGE = 20;
let currentPage = 1;

function initPagination() {
    const products = document.querySelectorAll('.product-card');
    if (products.length === 0) return;
    
    const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
    
    function showPage(pageNum) {
        currentPage = Math.max(1, Math.min(pageNum, totalPages));
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        const end = start + ITEMS_PER_PAGE;
        
        products.forEach((product, index) => {
            product.style.display = index >= start && index < end ? 'block' : 'none';
            if (index >= start && index < end) {
                product.style.animation = 'fadeIn 0.5s ease-in';
            }
        });
        
        // Update button states
        const paginationBtns = document.querySelectorAll('.pagination-btn');
        paginationBtns.forEach(btn => {
            const pageNum = parseInt(btn.getAttribute('data-page'));
            btn.classList.toggle('active', pageNum === currentPage);
        });
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Add click listeners to pagination buttons
    const paginationBtns = document.querySelectorAll('.pagination-btn');
    paginationBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const pageNum = parseInt(btn.getAttribute('data-page'));
            showPage(pageNum);
        });
    });
    
    // Show first page on load
    showPage(1);
}

// Initialize pagination when page loads
document.addEventListener('DOMContentLoaded', initPagination);
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPagination);
} else {
    initPagination();
}