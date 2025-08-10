 
 
 
 document.addEventListener('DOMContentLoaded', () => {
    // Intro animation elements
    const header = document.querySelector('header');
    
    // Navigation elements
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navOverlay = document.querySelector('.nav-overlay');
    
    setTimeout(() => {
        header.classList.add('visible');
    }, 500);
    
    // Add scroll event listener
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Rest of your existing code...
    // Navigation toggle functionality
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
            }, 500);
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
});



 
 
 
 
 
 
 // In a real implementation, you would replace the placeholder images with your actual images
        // This script demonstrates how you could load the actual images
        document.addEventListener('DOMContentLoaded', function() {
            // Example of how you might load real images - replace with your actual image paths
            const imagePaths = [
                'images/designs/img1.jpg',
                'images/designs/img2.jpg',
                'images/designs/img3.jpg',
                'images/designs/img4.jpg',
                'images/designs/img5.jpg',
                'images/designs/img6.jpg',
                'images/designs/img7.jpg',
                'images/designs/img8.jpg',
                'images/designs/img9.jpg'
            ];
            
            // For demonstration purposes only - you would implement this with real image paths
            // This code is commented out since we're using placeholder images
            /*
            for (let i = 1; i <= 9; i++) {
                const img = document.getElementById('img' + i);
                if (img && i <= imagePaths.length) {
                    img.src = imagePaths[i-1];
                }
            } */
            
            
            // Add a smooth reveal animation when the page loads
            const projects = document.querySelectorAll('.project-item');
            projects.forEach((project, index) => {
                setTimeout(() => {
                    project.style.opacity = '1';
                }, 100 * index);
            });
        });







// Footer Animation
// Enhanced Footer Animation
document.addEventListener('DOMContentLoaded', () => {
    const footer = document.querySelector('.site-footer');
    const footerSections = document.querySelectorAll('.footer-section');
    const contactItems = document.querySelectorAll('.contact-item');
    const footerBottom = document.querySelector('.footer-bottom');
    const contactHeading = document.querySelector('.contact-heading');
    
    // Function to check if element is in viewport with offset
    function isInViewport(element, offset = 100) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) - offset &&
            rect.bottom >= 0
        );
    }
    
    // Function to handle scroll animation with improved timing
    function handleScrollAnimation() {
        if (isInViewport(footer) && !footer.classList.contains('visible')) {
            // Show footer with smooth entrance
            footer.classList.add('visible');
            
            // Animate footer sections with cascading effect
            setTimeout(() => {
                footerSections.forEach((section, index) => {
                    setTimeout(() => {
                        section.classList.add('visible');
                    }, index * 250);
                });
                
                // Add visible class to contact heading for underline animation
                setTimeout(() => {
                    contactHeading.classList.add('visible');
                }, 300);
                
                // Animate contact items with staggered delay for cascade effect
                setTimeout(() => {
                    contactItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('visible');
                        }, index * 180);
                    });
                }, 500);
                
                // Animate footer bottom with slight delay for layered effect
                setTimeout(() => {
                    footerBottom.classList.add('visible');
                }, 900);
            }, 300);
        }
    }
    
    // Initial check on page load
    setTimeout(handleScrollAnimation, 500);
    
    // Check on scroll with debounce for performance
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(handleScrollAnimation, 10);
    });
    
 
    
    // Add subtle hover effects to contact items
    contactItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const icon = item.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1.1)';
            }
        });
        
        item.addEventListener('mouseleave', () => {
            const icon = item.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1)';
            }
        });
    });
});