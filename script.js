// Header scroll effect
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
        header.style.padding = '0';
    } else {
        header.style.boxShadow = 'none';
        header.style.padding = '10px 0';
    }
});

// Mobile menu logic
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenuOverlay = document.getElementById('mobile-menu');
const closeMenuBtn = document.getElementById('close-menu-btn');
const mobileLinks = document.querySelectorAll('.mobile-link');

if(mobileMenuBtn && mobileMenuOverlay && closeMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeMenuBtn.addEventListener('click', () => {
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
}

// Number Counter Animation for Results Section
const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // The lower the slower

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
}

// Trigger counter animation on scroll
const resultsSection = document.getElementById('results');
let counterStarted = false;

window.addEventListener('scroll', () => {
    if(counterStarted || !resultsSection) return;
    
    const sectionPos = resultsSection.getBoundingClientRect().top;
    const screenPosition = window.innerHeight;

    if(sectionPos < screenPosition) {
        animateCounters();
        counterStarted = true;
    }
});

// Comparison Slider
const slider = document.getElementById('slider');
const figure = document.querySelector('.comparison-slider figure');
const divisor = document.getElementById('divisor');

function moveDivisor() {
    if (figure && divisor && slider) {
        figure.style.width = slider.value + '%';
        divisor.style.left = slider.value + '%';
    }
}

// Slider Image Responsive Fix
function resizeSliderImage() {
    const sliderContainer = document.querySelector('.comparison-slider');
    const figureImg = document.querySelector('.comparison-slider figure img');
    if(sliderContainer && figureImg) {
        figureImg.style.width = sliderContainer.offsetWidth + 'px';
    }
}
window.addEventListener('resize', resizeSliderImage);
// Add a small timeout to ensure DOM is fully rendered
setTimeout(resizeSliderImage, 100);

// Initial set
moveDivisor();

// Form validation and API request
const form = document.getElementById('volunteer-form');
const formStatus = document.getElementById('form-status');

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML;
        
        // Get form values
        const data = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            telegram: document.getElementById('telegram').value,
            age: document.getElementById('age').value,
            reason: document.getElementById('reason').value
        };
        
        submitBtn.innerHTML = '<i data-lucide="loader-2" class="spin"></i> Yuborilmoqda...';
        lucide.createIcons();
        
        try {
            // Agar fayl orqali ochilgan bo'lsa localhost, aks holda /submit api ishlatiladi
            const apiUrl = window.location.protocol === 'file:' ? 'http://localhost:3000/submit' : '/submit';
            
            // Send request to the targeted backend
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            if (response.ok) {
                form.reset();
                formStatus.innerHTML = '<div class="status-success">Rahmat! Arizangiz ma\'lumotlar fayliga saqlandi. 🌿</div>';
            } else {
                formStatus.innerHTML = `<div class="status-success" style="color: red; background: rgba(255,0,0,0.1)">Xatolik: ${result.error}</div>`;
            }
        } catch (error) {
            console.error("So'rovda xatolik:", error);
            // Agar server o'chiq bo'lsa
            formStatus.innerHTML = '<div class="status-success" style="color: red; background: rgba(255,0,0,0.1)">Xatolik yuz berdi. Backend server (server.js) ishga tushirilganini tekshiring!</div>';
        } finally {
            submitBtn.innerHTML = originalText;
            lucide.createIcons();
            
            setTimeout(() => {
                formStatus.innerHTML = '';
            }, 5000);
        }
    });
}

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const btn = item.querySelector('.faq-btn');
    btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all others
        faqItems.forEach(i => i.classList.remove('active'));
        
        // Open the clicked one if it wasn't already active
        if(!isActive) {
            item.classList.add('active');
        }
    });
});

// --- UI / UX Additions ---

// Scroll Animations (Intersection Observer)
const animatedElements = document.querySelectorAll('.section-header, .glass-panel, .goal-card, .stat-card, .photo-card, .leader-card, .faq-item, .comparison-slider');
animatedElements.forEach(el => el.classList.add('fade-up'));

const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

animatedElements.forEach(el => observer.observe(el));

// Back to Top Button
const backToTopBtn = document.getElementById('back-to-top');
if(backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
