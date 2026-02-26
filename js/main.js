// ===================================
// Global Variables
// ===================================
let currentFilter = 'all';
let currentRating = 5;

// ===================================
// DOM Content Loaded
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initMobileMenu();
    loadReferences();
    loadReviews();
    initContactForm();
    initReviewModal();
    initScrollAnimations();
});

// ===================================
// Navigation
// ===================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const mobileMenu = document.getElementById('mobile-menu');
                if (!mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });
}

// ===================================
// Mobile Menu
// ===================================
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });
}

// ===================================
// Load References from Database
// ===================================
async function loadReferences() {
    try {
        const response = await fetch('tables/references?limit=100&sort=-created_at');
        const data = await response.json();
        
        if (data && data.data) {
            displayReferences(data.data);
            initReferenceFilters();
        }
    } catch (error) {
        console.error('Error loading references:', error);
        showToast('레퍼런스를 불러오는데 실패했습니다.');
    }
}

function displayReferences(references) {
    const grid = document.getElementById('references-grid');
    grid.innerHTML = '';
    
    references.forEach((ref, index) => {
        const card = createReferenceCard(ref, index);
        grid.appendChild(card);
    });
}

function createReferenceCard(ref, index) {
    const card = document.createElement('div');
    card.className = 'reference-card';
    card.setAttribute('data-category', ref.category);
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', (index % 3) * 100);
    
    const imageUrl = ref.image_url || 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800';
    
    card.innerHTML = `
        <div class="relative overflow-hidden">
            <img src="${imageUrl}" alt="${ref.title}" onerror="this.src='https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'">
            ${ref.is_featured ? '<span class="reference-featured"><i class="fas fa-star mr-1"></i>주요 레퍼런스</span>' : ''}
        </div>
        <div class="reference-card-content">
            <span class="reference-category">${ref.category}</span>
            <h3 class="text-xl font-bold mb-2">${ref.title}</h3>
            <p class="text-gray-600 mb-3">${ref.description.substring(0, 100)}...</p>
            <div class="flex items-center text-sm text-gray-500">
                <i class="fas fa-building mr-2"></i>
                <span>${ref.client}</span>
            </div>
        </div>
    `;
    
    return card;
}

// ===================================
// Reference Filters
// ===================================
function initReferenceFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.style.background = 'rgba(255, 255, 255, 0.15)';
                b.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            });
            this.classList.add('active');
            this.style.background = 'rgba(251, 191, 36, 0.9)';
            this.style.borderColor = 'rgba(251, 191, 36, 0.5)';
            
            // Filter references
            const filter = this.getAttribute('data-filter');
            currentFilter = filter;
            filterReferences(filter);
        });
    });
}

function filterReferences(category) {
    const cards = document.querySelectorAll('.reference-card');
    
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 10);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

// ===================================
// Load Reviews from Database
// ===================================
async function loadReviews() {
    try {
        const response = await fetch('tables/reviews?limit=100&sort=-created_at');
        const data = await response.json();
        
        if (data && data.data) {
            const visibleReviews = data.data.filter(review => review.is_visible);
            displayReviews(visibleReviews);
        }
    } catch (error) {
        console.error('Error loading reviews:', error);
        showToast('리뷰를 불러오는데 실패했습니다.');
    }
}

function displayReviews(reviews) {
    const grid = document.getElementById('reviews-grid');
    grid.innerHTML = '';
    
    if (reviews.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full text-center py-12">
                <i class="fas fa-star text-6xl text-gray-300 mb-4"></i>
                <p class="text-gray-500 text-lg">첫 번째 리뷰를 작성해주세요!</p>
            </div>
        `;
        return;
    }
    
    reviews.forEach((review, index) => {
        const card = createReviewCard(review, index);
        grid.appendChild(card);
    });
}

function createReviewCard(review, index) {
    const card = document.createElement('div');
    card.className = 'review-card';
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', (index % 3) * 100);
    
    const stars = generateStars(review.rating);
    const initial = review.reviewer_name.charAt(0);
    
    card.innerHTML = `
        <div class="review-quote">"</div>
        <div class="review-stars">${stars}</div>
        <p class="review-text">${review.review_text}</p>
        <div class="review-author">
            <div class="review-avatar">${initial}</div>
            <div>
                <div class="font-bold text-gray-800">${review.reviewer_name}</div>
                <div class="text-sm text-gray-500">${review.course_name}</div>
            </div>
        </div>
    `;
    
    return card;
}

function generateStars(rating) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
        if (i < rating) {
            stars += '<i class="fas fa-star"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// ===================================
// Contact Form
// ===================================
function initContactForm() {
    const form = document.getElementById('contact-form');
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="spinner mr-2"></span>전송 중...';
        submitBtn.disabled = true;
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value,
            status: 'pending',
            inquiry_date: new Date().toISOString()
        };
        
        try {
            const response = await fetch('tables/inquiries', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            
            if (response.ok) {
                showToast('문의가 성공적으로 접수되었습니다!');
                form.reset();
            } else {
                throw new Error('Failed to submit');
            }
        } catch (error) {
            console.error('Error submitting inquiry:', error);
            showToast('문의 전송에 실패했습니다. 다시 시도해주세요.');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// ===================================
// Review Modal
// ===================================
function initReviewModal() {
    const modal = document.getElementById('review-modal');
    const addReviewBtn = document.getElementById('add-review-btn');
    const closeBtns = document.querySelectorAll('.modal-close');
    const reviewForm = document.getElementById('review-form');
    const stars = document.querySelectorAll('#star-rating .star');
    
    // Open modal
    addReviewBtn.addEventListener('click', function() {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    });
    
    // Close modal
    closeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
            reviewForm.reset();
            resetStars();
        });
    });
    
    // Close on backdrop click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
            reviewForm.reset();
            resetStars();
        }
    });
    
    // Star rating
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            currentRating = rating;
            document.getElementById('rating').value = rating;
            updateStars(rating);
        });
        
        star.addEventListener('mouseenter', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            updateStars(rating);
        });
    });
    
    document.getElementById('star-rating').addEventListener('mouseleave', function() {
        updateStars(currentRating);
    });
    
    // Submit review
    reviewForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = reviewForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="spinner mr-2"></span>등록 중...';
        submitBtn.disabled = true;
        
        const formData = {
            reviewer_name: document.getElementById('reviewer_name').value,
            course_name: document.getElementById('course_name').value,
            rating: currentRating,
            review_text: document.getElementById('review_text').value,
            review_date: new Date().toISOString(),
            is_visible: true
        };
        
        try {
            const response = await fetch('tables/reviews', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            
            if (response.ok) {
                showToast('리뷰가 성공적으로 등록되었습니다!');
                modal.classList.add('hidden');
                document.body.style.overflow = 'auto';
                reviewForm.reset();
                resetStars();
                loadReviews(); // Reload reviews
            } else {
                throw new Error('Failed to submit review');
            }
        } catch (error) {
            console.error('Error submitting review:', error);
            showToast('리뷰 등록에 실패했습니다. 다시 시도해주세요.');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

function updateStars(rating) {
    const stars = document.querySelectorAll('#star-rating .star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

function resetStars() {
    currentRating = 5;
    updateStars(5);
}

// ===================================
// Toast Notification
// ===================================
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

// ===================================
// Scroll Animations
// ===================================
function initScrollAnimations() {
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
    
    // Observe elements with data-aos attribute
    document.querySelectorAll('[data-aos]').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
}

// ===================================
// Utility Functions
// ===================================
function formatDate(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}.${month}.${day}`;
}

// ===================================
// Error Handling
// ===================================
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
});