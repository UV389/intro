// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = 80; // Account for fixed header
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Get Started button functionality
    const getStartedBtn = document.getElementById('get-started-btn');
    getStartedBtn.addEventListener('click', function() {
        const aboutSection = document.getElementById('about');
        const headerHeight = 80;
        const targetPosition = aboutSection.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    });

    // Click counter functionality
    let count = 0;
    const counter = document.getElementById('counter');
    const incrementBtn = document.getElementById('increment-btn');
    const resetBtn = document.getElementById('reset-btn');

    incrementBtn.addEventListener('click', function() {
        count++;
        counter.textContent = count;
        
        // Add a little animation
        counter.style.transform = 'scale(1.2)';
        setTimeout(() => {
            counter.style.transform = 'scale(1)';
        }, 200);
    });

    resetBtn.addEventListener('click', function() {
        count = 0;
        counter.textContent = count;
        
        // Add reset animation
        counter.style.transform = 'scale(0.8)';
        setTimeout(() => {
            counter.style.transform = 'scale(1)';
        }, 200);
    });

    // Color changer functionality
    const colorText = document.getElementById('color-text');
    const colorBtn = document.getElementById('color-btn');
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
    let currentColorIndex = 0;

    colorBtn.addEventListener('click', function() {
        currentColorIndex = (currentColorIndex + 1) % colors.length;
        colorText.style.color = colors[currentColorIndex];
        
        // Add color change animation
        colorText.style.transform = 'scale(1.1)';
        setTimeout(() => {
            colorText.style.transform = 'scale(1)';
        }, 300);
    });

    // Contact form functionality
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Simple validation
        if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
            showMessage('Please fill in all fields.', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }

        // Simulate form submission
        showMessage('Thank you for your message! This is a demo, so no actual email was sent.', 'success');
        contactForm.reset();
    });

    function showMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = type === 'success' ? 'success' : 'error';
        formMessage.classList.remove('hidden');

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.classList.add('hidden');
        }, 5000);
    }

    // Add scroll effect to navigation
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(102, 126, 234, 0.95)';
        } else {
            header.style.backgroundColor = '';
        }
    });

    // Add entrance animations for elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.about-item, .example-box');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add a welcome message
    setTimeout(() => {
        console.log('🎉 Welcome to the Web Programming Intro website!');
        console.log('This website demonstrates HTML, CSS, and JavaScript working together.');
        console.log('Try interacting with the examples on the page!');
    }, 1000);
});