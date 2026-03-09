// Mobile Menu Toggle
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        const navLinks = document.getElementById('navLinks');
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Form submission handler
function submitForm(event) {
    event.preventDefault();
    
    // Get form values
    const form = event.target;
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const phone = form.querySelector('input[type="tel"]').value;
    const message = form.querySelector('textarea').value;
    
    // Simple alert (Replace with actual backend integration)
    alert(`Thank you ${name}! \n\nWe have received your inquiry.\n\nWe will contact you at:\n📞 ${phone}\n📧 ${email}\n\nMessage: ${message}`);
    
    // Reset form
    form.reset();
}

// Sticky header effect on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 2px 20px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    }
});

// Add animation on scroll using Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

// Apply animation to feature cards
document.querySelectorAll('.feature-card, .service-card').forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(card);
});

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('header');
    if (window.scrollY > 100) {
        navbar.style.background = "rgba(255, 255, 255, 0.95)";
    } else {
        navbar.style.background = "#ffffff";
    }
});

// Console welcome message
console.log("%c Welcome to HR Dental Clinic ", "background: #00bcd4; color: white; padding: 10px; font-size: 16px; border-radius: 5px;");
console.log("%c Website Developed by Web Developer ", "background: #005662; color: white; padding: 5px; font-size: 12px;");











// --- GALLERY ---
const images = document.querySelectorAll('.gallery-carousel img');
const dotsContainer = document.getElementById('galleryDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let current = 0;

// Create dots
images.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
});

function goTo(index) {
    images[current].classList.remove('active');
    document.querySelectorAll('.dot')[current].classList.remove('active');
    current = (index + images.length) % images.length;
    images[current].classList.add('active');
    document.querySelectorAll('.dot')[current].classList.add('active');
}

prevBtn.addEventListener('click', () => goTo(current - 1));
nextBtn.addEventListener('click', () => goTo(current + 1));

// Auto scroll every 3 seconds
setInterval(() => goTo(current + 1), 3000);

// Show first image
images[0].classList.add('active');