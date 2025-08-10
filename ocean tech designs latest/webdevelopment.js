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






 
 
 
 // Sample data for 6 projects
 const projects = [
    {
        id: 1,
        // title: "E-commerce Platform",
        screenshot: "images/development/pranayshah.jpg",
        // technologies: "React, Node.js, MongoDB",
        link: "#"
    },
    {
        id: 2,
        // title: "Travel Blog",
        screenshot: "images/development/crackca.jpg",
        // technologies: "WordPress, PHP, MySQL",
        link: "#"
    },
    {
        id: 3,
        // title: "Financial Dashboard",
        screenshot: "images/development/indgenius.jpg",
        // technologies: "Vue.js, Firebase, Chart.js",
        link: "#"
    },
    {
        id: 4,
        // title: "Social Media App",
        screenshot: "images/development/skbhavsar.jpg",
        // technologies: "React Native, GraphQL, AWS",
        link: "#"
    },
    {
        id: 5,
        // title: "Restaurant Website",
        screenshot: "images/development/dhaninfinity.jpg",
        // technologies: "HTML, CSS, JavaScript, GSAP",
        link: "#"
    },
    {
        id: 6,
        // title: "Fitness Tracker",
        screenshot: "images/development/icaigandhinagar.jpg",
        // technologies: "Angular, TypeScript, Firebase",
        link: "#"
    }
];

// Function to create portfolio items
function createPortfolioItems() {
    const portfolioGrid = document.getElementById('portfolioGrid');
    
    projects.forEach(project => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        
        // Create screenshot container and full screenshot
        const screenshotContainer = document.createElement('div');
        screenshotContainer.className = 'screenshot-container';
        
        const fullScreenshot = document.createElement('img');
        fullScreenshot.className = 'full-screenshot';
        fullScreenshot.src = project.screenshot;
        fullScreenshot.alt = `${project.title} Screenshot`;
        
        // Add debug handlers for image loading
        fullScreenshot.onload = function() {
            console.log(`Image loaded successfully: ${project.title} screenshot`);
        };
        fullScreenshot.onerror = function() {
            console.error(`Failed to load image: ${project.title} screenshot`);
            this.src = "https://via.placeholder.com/600x2000/cccccc/333333?text=Image+Not+Found";
        };
        
        screenshotContainer.appendChild(fullScreenshot);
        
        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'portfolio-overlay';
        
        const overlayTitle = document.createElement('h3');
        overlayTitle.className = 'overlay-title';
        overlayTitle.textContent = project.title;
        
        const overlayTech = document.createElement('p');
        overlayTech.className = 'overlay-tech';
        overlayTech.textContent = project.technologies;
        
        overlay.appendChild(overlayTitle);
        overlay.appendChild(overlayTech);
        
        // Create visit button
        const visitBtn = document.createElement('button');
        visitBtn.className = 'visit-btn';
        visitBtn.textContent = 'Visit Site';
        visitBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            window.open(project.link, '_blank');
        });
        
        // Append everything to portfolio item
        portfolioItem.appendChild(screenshotContainer);
        portfolioItem.appendChild(overlay);
        portfolioItem.appendChild(visitBtn);
        
        // Add click event to portfolio item
        portfolioItem.addEventListener('click', () => {
            window.open(project.link, '_blank');
        });
        
        // Add to grid
        portfolioGrid.appendChild(portfolioItem);
    });
}

// Initialize portfolio
document.addEventListener('DOMContentLoaded', createPortfolioItems);
 
 
    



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