// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(45, 27, 61, 0.98)';
        } else {
            navbar.style.background = 'rgba(45, 27, 61, 0.95)';
        }
    });
    
    // Intersection Observer for fade-in animations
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
    const animatedElements = document.querySelectorAll('.interest-card, .about-text, .contact-content');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
    
    // Typing effect for hero subtitle
    const subtitle = document.querySelector('.hero-subtitle');
    const originalText = subtitle.textContent;
    subtitle.textContent = '';
    
    function typeWriter(text, element, speed = 100) {
        let i = 0;
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }
    
    // Start typing effect after a short delay
    setTimeout(() => {
        typeWriter(originalText, subtitle, 150);
    }, 1000);
    
    // Parallax effect for background elements
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.stars, .city-lights');
        
        parallaxElements.forEach(element => {
            const speed = element.classList.contains('stars') ? 0.5 : 0.3;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
    
    // Dynamic color change for social links
    const socialLinks = document.querySelectorAll('.social-link');
    const colors = ['#ffb6c1', '#ff69b4', '#ffc0cb', '#dda0dd', '#f8bbd9'];
    
    socialLinks.forEach((link, index) => {
        link.addEventListener('mouseenter', function() {
            this.style.borderColor = colors[index % colors.length];
            this.style.color = colors[index % colors.length];
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.borderColor = '#ffb6c1';
            this.style.color = '#ffb6c1';
        });
    });
    
    // Add floating animation to interest cards
    const interestCards = document.querySelectorAll('.interest-card');
    interestCards.forEach((card, index) => {
        // Add random floating animation delay
        const delay = Math.random() * 2;
        card.style.animationDelay = `${delay}s`;
        card.classList.add('floating');
    });
    
    // Add floating keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        .floating {
            animation: floating 3s ease-in-out infinite;
        }
        
        @keyframes floating {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
        
        .interest-card:nth-child(even) {
            animation-direction: reverse;
        }
    `;
    document.head.appendChild(style);
    
    // Coffee invitation hover effect
    const coffeeInvitation = document.querySelector('.coffee-invitation');
    if (coffeeInvitation) {
        coffeeInvitation.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        coffeeInvitation.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
    
    // Add sparkle effect on profile image hover
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.addEventListener('mouseenter', function() {
            const sparkles = document.createElement('div');
            sparkles.className = 'sparkles';
            sparkles.innerHTML = '✨';
            sparkles.style.position = 'absolute';
            sparkles.style.top = '50%';
            sparkles.style.left = '50%';
            sparkles.style.transform = 'translate(-50%, -50%)';
            sparkles.style.fontSize = '2rem';
            sparkles.style.animation = 'sparkleFloat 1s ease-out forwards';
            sparkles.style.pointerEvents = 'none';
            
            this.appendChild(sparkles);
            
            setTimeout(() => {
                sparkles.remove();
            }, 1000);
        });
    }
    
    // Add sparkle animation
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
        @keyframes sparkleFloat {
            0% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(0);
            }
            50% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1.2);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0) translateY(-50px);
            }
        }
    `;
    document.head.appendChild(sparkleStyle);
    
    // Music player interaction
    const musicPlayer = document.querySelector('.music-player');
    if (musicPlayer) {
        musicPlayer.addEventListener('click', function() {
            const equalizer = this.querySelector('.equalizer');
            equalizer.style.animationPlayState = 
                equalizer.style.animationPlayState === 'paused' ? 'running' : 'paused';
        });
    }
    
    // Add cursor trail effect
    let mouseX = 0;
    let mouseY = 0;
    let trails = [];
    
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Create trail dot
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.position = 'fixed';
        trail.style.left = mouseX + 'px';
        trail.style.top = mouseY + 'px';
        trail.style.width = '4px';
        trail.style.height = '4px';
        trail.style.background = '#ffb6c1';
        trail.style.borderRadius = '50%';
        trail.style.pointerEvents = 'none';
        trail.style.zIndex = '9999';
        trail.style.opacity = '0.8';
        trail.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        document.body.appendChild(trail);
        trails.push(trail);
        
        // Fade out and remove trail
        setTimeout(() => {
            trail.style.opacity = '0';
            trail.style.transform = 'scale(0)';
        }, 50);
        
        setTimeout(() => {
            trail.remove();
            trails = trails.filter(t => t !== trail);
        }, 500);
        
        // Limit number of trails
        if (trails.length > 10) {
            const oldTrail = trails.shift();
            oldTrail.remove();
        }
    });
    
    // Add welcome message
    console.log(`
    🌙 Welcome to Princess Mae's corner of the internet! 🌙
    
    ✨ Built with love, coffee, and city lights ✨
    
    Technologies used:
    - HTML5
    - CSS3 (with custom animations)
    - Vanilla JavaScript
    - Font Awesome icons
    - Google Fonts (Poppins)
    
    Feel free to explore and enjoy the night vibes! 🌃☕
    `);
});

// Add custom cursor for desktop
if (window.innerWidth > 768) {
    document.body.style.cursor = 'none';
    
    const cursor = document.createElement('div');
    cursor.style.position = 'fixed';
    cursor.style.width = '20px';
    cursor.style.height = '20px';
    cursor.style.background = 'rgba(255, 182, 193, 0.5)';
    cursor.style.borderRadius = '50%';
    cursor.style.pointerEvents = 'none';
    cursor.style.zIndex = '10000';
    cursor.style.transition = 'transform 0.1s ease';
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', function(e) {
        cursor.style.left = (e.clientX - 10) + 'px';
        cursor.style.top = (e.clientY - 10) + 'px';
    });
    
    // Enlarge cursor on hover over interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .interest-card, .social-link');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            cursor.style.transform = 'scale(2)';
            cursor.style.background = 'rgba(255, 182, 193, 0.8)';
        });
        
        element.addEventListener('mouseleave', function() {
            cursor.style.transform = 'scale(1)';
            cursor.style.background = 'rgba(255, 182, 193, 0.5)';
        });
    });
}
