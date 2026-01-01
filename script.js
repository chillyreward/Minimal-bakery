// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(254, 254, 254, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(254, 254, 254, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Modal functionality
const modal = document.getElementById('productModal');
const closeBtn = document.querySelector('.close');
const productCards = document.querySelectorAll('.product-card');
const quickViewBtns = document.querySelectorAll('.quick-view');

// Product data
const products = {
    'Chocolate Dream Cake': {
        name: 'Chocolate Dream Cake',
        price: '$85.00',
        description: 'Rich dark chocolate layers with velvety smooth ganache and premium cocoa.',
        images: [
            'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
            'https://images.unsplash.com/photo-1602351447937-745cb720612f?w=600&q=80',
            'https://images.unsplash.com/photo-1547414368-ac947d00b91d?w=600&q=80'
        ]
    },
    'Strawberry Delight': {
        name: 'Strawberry Delight',
        price: '$75.00',
        description: 'Light vanilla sponge with fresh strawberries and whipped cream.',
        images: [
            'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80',
            'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&q=80',
            'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80'
        ]
    }
    // Add more products as needed
};

// Open modal with product details
function openModal(productName) {
    const product = products[productName];
    if (product) {
        document.getElementById('modalProductName').textContent = product.name;
        document.getElementById('modalPrice').textContent = product.price;
        document.getElementById('modalDescription').textContent = product.description;
        document.getElementById('modalMainImage').src = product.images[0];
        
        // Set thumbnails
        const thumbnails = document.querySelectorAll('.thumbnail');
        thumbnails.forEach((thumb, index) => {
            if (product.images[index]) {
                thumb.src = product.images[index];
            }
        });
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close modal
closeBtn.onclick = function() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Add event listeners to product cards
productCards.forEach(card => {
    card.addEventListener('click', (e) => {
        if (!e.target.classList.contains('quick-view')) {
            const productName = card.querySelector('h3').textContent;
            openModal(productName);
        }
    });
});

// Add event listeners to quick view buttons
quickViewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const productName = btn.closest('.product-card').querySelector('h3').textContent;
        openModal(productName);
    });
});

// Change main image in modal
function changeMainImage(thumbnail) {
    const mainImage = document.getElementById('modalMainImage');
    mainImage.src = thumbnail.src;
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
    thumbnail.classList.add('active');
}

// Accordion functionality
document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        item.classList.toggle('active');
    });
});

// Shopping cart functionality
let cartCount = 0;
const cartCountElement = document.querySelector('.cart-count');

function updateCartCount() {
    cartCountElement.textContent = cartCount;
}

document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        cartCount++;
        updateCartCount();
        
        // Add animation
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.product-card, .category-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Newsletter form
document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Show success message (you can replace this with actual form submission)
    alert(`Thank you for subscribing with ${email}!`);
    e.target.reset();
});

// Lazy loading for images
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// Add loading skeleton
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});