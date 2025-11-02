// Products Data
const products = [
    {
        id: 1,
        name: "AeroStride Runner Pro",
        category: "running",
        price: 899000,
        image: "images/SR_1.png", // Ganti dengan URL gambar Anda
        description: "Sepatu lari profesional dengan teknologi bantalan udara untuk kenyamanan maksimal."
    },
    {
        id: 2,
        name: "Urban Casual Black",
        category: "casual",
        price: 699000,
        image: "images/SC_1.png", // Ganti dengan URL gambar Anda
        description: "Sepatu kasual dengan desain minimalis yang cocok untuk aktivitas sehari-hari."
    },
    {
        id: 3,
        name: "Sport Elite X",
        category: "sports",
        price: 1099000,
        image: "images/SS_1.png", // Ganti dengan URL gambar Anda
        description: "Sepatu olahraga premium dengan grip maksimal untuk performa terbaik."
    },
    {
        id: 4,
        name: "AeroStride Sprint",
        category: "running",
        price: 849000,
        image: "images/SR_2.png", // Ganti dengan URL gambar Anda
        description: "Sepatu lari ringan dengan desain aerodinamis untuk kecepatan optimal."
    },
    {
        id: 5,
        name: "Classic White Sneaker",
        category: "casual",
        price: 599000,
        image: "images/SC_2.png", // Ganti dengan URL gambar Anda
        description: "Sneaker putih klasik yang timeless dan cocok untuk berbagai gaya."
    },
    {
        id: 6,
        name: "Basketball Pro Max",
        category: "sports",
        price: 1299000,
        image: "images/SS_2.png", // Ganti dengan URL gambar Anda
        description: "Sepatu basket dengan bantalan ekstra dan stabilitas superior."
    },
    {
        id: 7,
        name: "Trail Runner X",
        category: "running",
        price: 949000,
        image: "images/SR_3.png", // Ganti dengan URL gambar Anda
        description: "Sepatu trail running dengan daya cengkram kuat untuk medan sulit."
    },
    {
        id: 8,
        name: "Slip-On Comfort",
        category: "casual",
        price: 549000,
        image: "images/SC_3.png", // Ganti dengan URL gambar Anda
        description: "Sepatu slip-on nyaman untuk gaya santai dan praktis."
    },
    {
        id: 9,
        name: "Tennis Court Elite",
        category: "sports",
        price: 899000,
        image: "images/SS_3.png", // Ganti dengan URL gambar Anda
        description: "Sepatu tenis dengan dukungan lateral terbaik untuk pergerakan cepat."
    }
];

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking a link
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Smooth Scroll Function
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// Format Currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Load Products
function loadProducts(category = 'all') {
    const container = document.getElementById('productsContainer');
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    container.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="openProductModal(${product.id})">
            <div class="img-placeholder">
                ${product.image ? 
                    `<img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">` 
                    : 
                    `<span class="placeholder-icon">👟</span>`
                }
            </div>
            <h3>${product.name}</h3>
            <p class="category">${capitalizeFirstLetter(product.category)}</p>
            <p class="price">${formatCurrency(product.price)}</p>
        </div>
    `).join('');
}

// Capitalize First Letter
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// Filter Tabs
const filterTabs = document.querySelectorAll('.tab-btn');
filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs
        filterTabs.forEach(t => t.classList.remove('active'));
        // Add active class to clicked tab
        tab.classList.add('active');
        // Load products based on category
        const category = tab.getAttribute('data-category');
        loadProducts(category);
    });
});

// Product Modal
const modal = document.getElementById('productModal');
const closeModal = document.querySelector('.close-modal');

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        document.getElementById('modalTitle').textContent = product.name;
        document.getElementById('modalPrice').textContent = formatCurrency(product.price);
        document.getElementById('modalDescription').textContent = product.description;
        
        // Update modal image
        const modalImageContainer = document.querySelector('.modal-image .img-placeholder');
        if (product.image) {
            modalImageContainer.innerHTML = `<img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">`;
        } else {
            modalImageContainer.innerHTML = `<span class="placeholder-icon">👟</span>`;
        }
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Add to Cart Button
document.querySelector('.btn-add-cart').addEventListener('click', () => {
    const size = document.getElementById('sizeSelect').value;
    const color = document.getElementById('colorSelect').value;
    alert(`Produk berhasil ditambahkan ke keranjang!\nSize: ${size}\nColor: ${color}`);
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Contact Form
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Terima kasih! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.');
    contactForm.reset();
});

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add 'scrolled' class when scroll position > 50px
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Animation on Scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.service-card, .product-card, .stat-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    animateOnScroll();
});

// Add smooth fade-in animation for hero section
window.addEventListener('load', () => {
    const heroText = document.querySelector('.hero-text');
    const heroImage = document.querySelector('.hero-image');
    
    heroText.style.opacity = '0';
    heroImage.style.opacity = '0';
    
    setTimeout(() => {
        heroText.style.transition = 'all 1s ease';
        heroImage.style.transition = 'all 1s ease 0.3s';
        heroText.style.opacity = '1';
        heroImage.style.opacity = '1';
    }, 100);
});