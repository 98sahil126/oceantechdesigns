

document.addEventListener('DOMContentLoaded', () => {
    // Intro animation elements
    const introAnimation = document.querySelector('.intro-animation');
    const header = document.querySelector('header');
    const heroCarousel = document.querySelector('.hero-carousel');
    
    // Navigation elements
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navOverlay = document.querySelector('.nav-overlay');
    
    // Carousel elements
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    let slideInterval;

    // Start intro animation after a short delay
    setTimeout(() => {
        introAnimation.classList.add('animate');
    }, 1000);

    // When intro animation completes, show main website elements
    setTimeout(() => {
        // Hide intro animation
        introAnimation.classList.add('completed');
        
        // Sequentially reveal main elements
        setTimeout(() => {
            header.classList.add('visible');
        }, 300);
        
        setTimeout(() => {
            heroCarousel.classList.add('visible');
        }, 300);
    }, 2500); // Total animation time

    // Navigation toggle functionality with improved animation
    navToggle.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            // Close menu with animation
            navMenu.classList.add('closing');
            navToggle.classList.remove('active');
            navOverlay.classList.remove('active');
            
            // Wait for animation to complete before fully hiding
            setTimeout(() => {
                navMenu.classList.remove('active');
                navMenu.classList.remove('closing');
            }, 500); // Match this with your CSS transition duration
        } else {
            // Open menu
            navToggle.classList.add('active');
            navMenu.classList.add('active');
            navOverlay.classList.add('active');
        }
    });

    // Close menu when clicking on menu items
    const menuItems = navMenu.querySelectorAll('a');
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            navMenu.classList.add('closing');
            navToggle.classList.remove('active');
            navOverlay.classList.remove('active');
            
            setTimeout(() => {
                navMenu.classList.remove('active');
                navMenu.classList.remove('closing');
            }, 500);
        });
    });

    // Close menu when clicking overlay
    navOverlay.addEventListener('click', () => {
        navMenu.classList.add('closing');
        navToggle.classList.remove('active');
        navOverlay.classList.remove('active');
        
        setTimeout(() => {
            navMenu.classList.remove('active');
            navMenu.classList.remove('closing');
        }, 500);
    });






    // Carousel functionality
    function changeSlide(newSlide) {
        // Remove active class from current slide and indicator
        slides[currentSlide].classList.remove('active');
        indicators[currentSlide].classList.remove('active');
        
        // Update current slide
        currentSlide = newSlide;
        
        // Add active class to new slide and indicator
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }

    // Auto-rotate slides
    function startSlideshow() {
        slideInterval = setInterval(() => {
            let nextSlide = (currentSlide + 1) % slides.length;
            changeSlide(nextSlide);
        }, 6000); // Change slide every 6 seconds
    }

    // Add click event to indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            clearInterval(slideInterval); // Stop auto rotation
            changeSlide(index);
            startSlideshow(); // Restart auto rotation
        });
    });

    // Start the slideshow
    startSlideshow();
});