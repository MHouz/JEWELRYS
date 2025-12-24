// Removed variant data - no longer needed

// DOM Elements
const dom = {
    loader: document.getElementById('loader'),
    loaderBar: document.querySelector('.loader-bar'),
    hamburger: document.getElementById('hamburger'),
    navLinks: document.getElementById('nav-links'),
    navLinksItems: document.querySelectorAll('.nav-links a')
};

// Initialization
window.addEventListener('DOMContentLoaded', () => {
    simulateLoading();
    setupEventListeners();
});

// Loading Simulation
function simulateLoading() {
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 10;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                dom.loader.classList.add('hidden');
            }, 500);
        }
        dom.loaderBar.style.width = `${progress}%`;
    }, 100);
}

// Event Listeners
function setupEventListeners() {
    // Mobile Menu Toggle
    if (dom.hamburger) {
        dom.hamburger.addEventListener('click', () => {
            dom.hamburger.classList.toggle('active');
            dom.navLinks.classList.toggle('active');
        });
    }

    // Navigation Active State & Mobile Close
    dom.navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            // Remove active class from all
            dom.navLinksItems.forEach(item => item.classList.remove('active'));
            // Add active class to clicked
            link.classList.add('active');

            // Close mobile menu
            if (dom.hamburger && dom.hamburger.classList.contains('active')) {
                dom.hamburger.classList.remove('active');
                dom.navLinks.classList.remove('active');
            }
        });
    });
}

// Removed variant switching logic - no longer needed

// GSAP ScrollTrigger for Content Sections
gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray('.content-section').forEach(section => {
    gsap.from(section.children, {
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2
    });
});

// FAQ Accordion Logic
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        // Close other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });

        // Toggle current item
        item.classList.toggle('active');
    });
});

// Review Carousel
let currentReviewIndex = 0;
let reviewCards = [];
let reviewIndicators = [];

// Initialize reviews after DOM is ready
window.addEventListener('DOMContentLoaded', () => {
    reviewCards = document.querySelectorAll('.review-card');
    reviewIndicators = document.querySelectorAll('.indicator');

    if (reviewCards.length > 0) {
        showReview(0);
        // Auto-slide reviews every 4 seconds
        setInterval(nextReview, 4000);
    }

    // Click indicators to jump to review
    reviewIndicators.forEach(indicator => {
        indicator.addEventListener('click', (e) => {
            const index = parseInt(e.target.getAttribute('data-index'));
            showReview(index);
        });
    });
});

function showReview(index) {
    // Remove active class from all cards and indicators
    reviewCards.forEach(card => card.classList.remove('active'));
    reviewIndicators.forEach(ind => ind.classList.remove('active'));

    // Add active class to current card and indicator
    if (reviewCards[index]) {
        reviewCards[index].classList.add('active');
    }
    if (reviewIndicators[index]) {
        reviewIndicators[index].classList.add('active');
    }

    currentReviewIndex = index;
}

function nextReview() {
    currentReviewIndex = (currentReviewIndex + 1) % reviewCards.length;
    showReview(currentReviewIndex);
}
