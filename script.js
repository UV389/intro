// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Get Started button functionality
    const getStartedBtn = document.getElementById('get-started-btn');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', function() {
            // Smooth scroll to features section
            document.querySelector('.features').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // Interactive demo functionality
    const demoBtn = document.getElementById('demo-btn');
    const demoResult = document.getElementById('demo-result');
    let clickCount = 0;

    if (demoBtn && demoResult) {
        demoBtn.addEventListener('click', function() {
            clickCount++;
            
            // Array of different messages and styles
            const messages = [
                { 
                    text: "🎉 Great! You clicked the button!", 
                    color: "#27ae60", 
                    bgColor: "#d5f4e6" 
                },
                { 
                    text: "👍 JavaScript is working perfectly!", 
                    color: "#3498db", 
                    bgColor: "#d6eaf8" 
                },
                { 
                    text: "⚡ This is the power of interactive web development!", 
                    color: "#e74c3c", 
                    bgColor: "#fadbd8" 
                },
                { 
                    text: "🚀 You've clicked " + clickCount + " times!", 
                    color: "#9b59b6", 
                    bgColor: "#e8daef" 
                },
                { 
                    text: "✨ Keep exploring web development!", 
                    color: "#f39c12", 
                    bgColor: "#fdebd0" 
                }
            ];

            // Select message based on click count
            const messageIndex = (clickCount - 1) % messages.length;
            const selectedMessage = messages[messageIndex];

            // Update the demo result
            demoResult.innerHTML = selectedMessage.text;
            demoResult.style.color = selectedMessage.color;
            demoResult.style.backgroundColor = selectedMessage.bgColor;
            demoResult.style.border = `2px solid ${selectedMessage.color}`;
            demoResult.style.fontWeight = 'bold';
            demoResult.style.fontSize = '1.1rem';

            // Add a little animation
            demoResult.style.transform = 'scale(0.95)';
            setTimeout(() => {
                demoResult.style.transform = 'scale(1)';
            }, 100);
        });
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add some hover effects to feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Welcome message in console for developers
    console.log('%c🌟 Welcome to Web Programming!', 'color: #3498db; font-size: 20px; font-weight: bold;');
    console.log('%cThis website demonstrates HTML, CSS, and JavaScript working together!', 'color: #27ae60; font-size: 14px;');
    console.log('%cOpen the developer tools to explore the code and learn more!', 'color: #e74c3c; font-size: 14px;');
});