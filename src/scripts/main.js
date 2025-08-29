// Main JavaScript for loading sections
document.addEventListener('DOMContentLoaded', function() {
    // Section loading function
    async function loadSection(sectionId, htmlFile) {
        try {
            const response = await fetch(`./sections/${htmlFile}`);
            const html = await response.text();
            const container = document.getElementById(sectionId);
            if (container) {
                container.innerHTML = html;
            }
        } catch (error) {
            console.error(`Error loading ${htmlFile}:`, error);
        }
    }

    // Load all sections
    const sections = [
        { id: 'header-container', file: 'header.html' },
        { id: 'hero-container', file: 'hero.html' },
        { id: 'features-container', file: 'features.html' },
        { id: 'usecase-container', file: 'usecase.html' },
        { id: 'usersvoice-container', file: 'usersvoice.html' },
        { id: 'faq-container', file: 'faq.html' },
        { id: 'footer-container', file: 'footer.html' }
    ];

    // Load all sections
    sections.forEach(section => {
        loadSection(section.id, section.file);
    });

    // Initialize interactive components after sections are loaded
    setTimeout(() => {
        initializeSliders();
        initializeFAQ();
        initializeMobileMenu();
    }, 500);
});

// Slider functionality
function initializeSliders() {
    // Use Case Slider
    const useCaseSlider = document.querySelector('.usecase-slider');
    if (useCaseSlider) {
        let currentSlide = 0;
        const slides = useCaseSlider.querySelectorAll('.slide');
        const totalSlides = slides.length;

        function showSlide(index) {
            const track = useCaseSlider.querySelector('.slider-track');
            const offset = -index * 100;
            track.style.transform = `translateX(${offset}%)`;
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            showSlide(currentSlide);
        }

        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            showSlide(currentSlide);
        }

        // Add event listeners
        const nextBtn = useCaseSlider.querySelector('.next-btn');
        const prevBtn = useCaseSlider.querySelector('.prev-btn');
        
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);

        // Auto-slide
        setInterval(nextSlide, 5000);
    }

    // Users Voice Slider
    const voiceSlider = document.querySelector('.voice-slider');
    if (voiceSlider) {
        let currentIndex = 0;
        const cards = voiceSlider.querySelectorAll('.voice-card');
        const totalCards = cards.length;
        const maxIndex = Math.max(0, totalCards - 3);

        function updateSlider() {
            const track = voiceSlider.querySelector('.voice-track');
            const offset = -currentIndex * (100 / 3);
            track.style.transform = `translateX(${offset}%)`;
            
            // Update pagination dots
            const dots = voiceSlider.querySelectorAll('.pagination-dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        }

        function nextVoice() {
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateSlider();
            }
        }

        function prevVoice() {
            if (currentIndex > 0) {
                currentIndex--;
                updateSlider();
            }
        }

        function goToSlide(index) {
            currentIndex = Math.min(index, maxIndex);
            updateSlider();
        }

        // Add event listeners
        const nextBtn = voiceSlider.querySelector('.voice-next');
        const prevBtn = voiceSlider.querySelector('.voice-prev');
        
        if (nextBtn) nextBtn.addEventListener('click', nextVoice);
        if (prevBtn) prevBtn.addEventListener('click', prevVoice);

        // Pagination dots
        const dots = voiceSlider.querySelectorAll('.pagination-dot');
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => goToSlide(index));
        });
    }
}

// FAQ accordion functionality
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            question.addEventListener('click', () => {
                const isOpen = item.classList.contains('active');
                
                // Close all FAQ items
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    if (otherAnswer) {
                        otherAnswer.style.maxHeight = '0';
                    }
                });
                
                // Toggle current item
                if (!isOpen) {
                    item.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
            });
        }
    });
}

// Mobile menu functionality
function initializeMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            // Add mobile menu logic here
            console.log('Mobile menu clicked');
        });
    }
}

// Smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});