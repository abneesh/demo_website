// Main JavaScript for TechHardware Pro

document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Shopping cart functionality
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    updateCartBadge();

    // Add to cart functionality
    document.addEventListener('click', function(e) {
        if (e.target.closest('.btn') && e.target.closest('.btn').textContent.includes('Add to Cart')) {
            e.preventDefault();
            addToCart(e.target);
        }
    });

    // Search functionality
    const searchBtn = document.querySelector('.btn-outline-light');
    if (searchBtn && searchBtn.querySelector('.fa-search')) {
        searchBtn.addEventListener('click', function() {
            toggleSearch();
        });
    }

    // Product sorting
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortProducts(this.value);
        });
    }

    // Contact form submission
    const contactForm = document.querySelector('form');
    if (contactForm && window.location.pathname === '/contact') {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactForm(this);
        });
    }

    // Smooth scrolling for anchor links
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

    // Lazy loading for images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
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
    }
});

// Shopping Cart Functions
function addToCart(button) {
    const productCard = button.closest('.card');
    const productName = productCard.querySelector('.card-title').textContent;
    const productPrice = productCard.querySelector('.text-primary').textContent;
    const productId = Date.now(); // Simple ID generation

    const product = {
        id: productId,
        name: productName,
        price: productPrice,
        quantity: 1
    };

    // Check if product already exists in cart
    const existingProduct = cart.find(item => item.name === productName);
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push(product);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    showNotification('Product added to cart!', 'success');
    
    // Add loading animation to button
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="loading"></span> Adding...';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, 1000);
}

function updateCartBadge() {
    const badge = document.querySelector('.badge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'inline' : 'none';
    }
}

// Search Functions
function toggleSearch() {
    const searchContainer = document.getElementById('searchContainer');
    if (!searchContainer) {
        createSearchModal();
    } else {
        const modal = new bootstrap.Modal(searchContainer);
        modal.show();
    }
}

function createSearchModal() {
    const modalHTML = `
        <div class="modal fade" id="searchContainer" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Search Products</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="input-group">
                            <input type="text" class="form-control" placeholder="Search for products..." id="searchInput">
                            <button class="btn btn-primary" type="button" onclick="performSearch()">
                                <i class="fas fa-search"></i>
                            </button>
                        </div>
                        <div id="searchResults" class="mt-3"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('searchContainer'));
    modal.show();
}

function performSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const resultsContainer = document.getElementById('searchResults');
    
    if (query.length < 2) {
        resultsContainer.innerHTML = '<p class="text-muted">Please enter at least 2 characters</p>';
        return;
    }
    
    // Simulate search results
    const mockResults = [
        { name: 'Intel Core i9-13900K', category: 'processors', price: '₹58900' },
        { name: 'AMD Ryzen 9 7950X', category: 'processors', price: '₹69900' },
        { name: 'NVIDIA RTX 4090', category: 'graphics', price: '₹159900' }
    ].filter(item => item.name.toLowerCase().includes(query));
    
    if (mockResults.length === 0) {
        resultsContainer.innerHTML = '<p class="text-muted">No products found</p>';
    } else {
        const resultsHTML = mockResults.map(item => `
            <div class="border-bottom py-2">
                <h6>${item.name}</h6>
                <small class="text-muted">${item.category} - ${item.price}</small>
            </div>
        `).join('');
        resultsContainer.innerHTML = resultsHTML;
    }
}

// Product Sorting
function sortProducts(sortBy) {
    const productGrid = document.querySelector('.row.g-4');
    if (!productGrid) return;
    
    const products = Array.from(productGrid.children);
    
    products.sort((a, b) => {
        const aName = a.querySelector('.card-title').textContent;
        const bName = b.querySelector('.card-title').textContent;
        const aPrice = parseFloat(a.querySelector('.text-primary').textContent.replace(/[$,]/g, ''));
        const bPrice = parseFloat(b.querySelector('.text-primary').textContent.replace(/[$,]/g, ''));
        
        switch(sortBy) {
            case 'name':
                return aName.localeCompare(bName);
            case 'price-low':
                return aPrice - bPrice;
            case 'price-high':
                return bPrice - aPrice;
            case 'brand':
                const aBrand = a.querySelector('.badge').textContent;
                const bBrand = b.querySelector('.badge').textContent;
                return aBrand.localeCompare(bBrand);
            default:
                return 0;
        }
    });
    
    // Re-append sorted products
    products.forEach(product => productGrid.appendChild(product));
}

// Contact Form Handler
function handleContactForm(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        form.reset();
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
    }, 2000);
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Utility Functions
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance monitoring
window.addEventListener('load', function() {
    if ('performance' in window) {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
    }
});
