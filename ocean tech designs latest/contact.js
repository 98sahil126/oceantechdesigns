 
 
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














document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const nom = document.getElementById('nom').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Here you would typically send the data to a server
    console.log('Form submitted:', { nom, email, message });
    
    // Simple validation feedback
    alert('Merci pour votre message! Nous vous contacterons bientôt.');
    
    // Reset form
    this.reset();
});