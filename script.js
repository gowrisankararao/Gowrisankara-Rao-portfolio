// Enhanced Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Enhanced Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Enhanced Navbar background change on scroll with glass effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const scrolled = window.scrollY;
    
    if (scrolled > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.15)';
        navbar.style.backdropFilter = 'blur(25px)';
        navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3)';
        navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.3)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.1)';
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.boxShadow = 'none';
        navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.2)';
    }
});

// Enhanced Scroll animations with stagger effect
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100);
        }
    });
}, observerOptions);

// Observe all sections for scroll animations
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// Enhanced Parallax effect for floating elements
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-element');
    
    parallaxElements.forEach((element, index) => {
        const speed = element.getAttribute('data-speed');
        const yPos = -(scrolled * speed / 10);
        const xPos = Math.sin(scrolled * 0.001 + index) * 20;
        element.style.transform = `translate(${xPos}px, ${yPos}px) rotate(${scrolled * 0.01}deg)`;
    });
});

// Enhanced Typing effect for hero title with cursor blink
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    // Add blinking cursor
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    cursor.textContent = '|';
    element.appendChild(cursor);
    
    function type() {
        if (i < text.length) {
            const charSpan = document.createElement('span');
            charSpan.textContent = text.charAt(i);
            charSpan.style.opacity = '0';
            charSpan.style.transform = 'translateY(20px)';
            element.insertBefore(charSpan, cursor);
            
            // Animate character appearance
            setTimeout(() => {
                charSpan.style.transition = 'all 0.3s ease';
                charSpan.style.opacity = '1';
                charSpan.style.transform = 'translateY(0)';
            }, 50);
            
            i++;
            setTimeout(type, speed);
        } else {
            // Remove cursor after typing is complete
            setTimeout(() => {
                cursor.style.opacity = '0';
                setTimeout(() => cursor.remove(), 300);
            }, 1000);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 50);
    }
});

// Enhanced Hover effects for project cards with 3D effect
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        this.style.boxShadow = '0 25px 50px rgba(78, 205, 196, 0.3)';
    });
    
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        this.style.boxShadow = '0 20px 40px rgba(78, 205, 196, 0.1)';
    });
});

// Enhanced Hover effects for skill categories with ripple effect
document.querySelectorAll('.skill-category').forEach(category => {
    category.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
        this.style.boxShadow = '0 25px 50px rgba(78, 205, 196, 0.2)';
        
        // Add ripple effect
        const ripple = document.createElement('div');
        ripple.className = 'ripple';
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: rippleEffect 0.6s linear;
            pointer-events: none;
        `;
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
    
    category.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 20px 40px rgba(78, 205, 196, 0.1)';
    });
});

// Enhanced Timeline animations with stagger and glow
function animateTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
            
            // Add glow effect
            item.style.boxShadow = '0 0 30px rgba(78, 205, 196, 0.3)';
            setTimeout(() => {
                item.style.boxShadow = 'none';
            }, 1000);
        }, index * 200);
    });
}

// Initialize timeline animations when experience section is visible
const experienceSection = document.querySelector('.experience');
if (experienceSection) {
    const experienceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateTimeline();
                experienceObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    experienceObserver.observe(experienceSection);
}

// Enhanced Certificate hover effects with floating animation
document.querySelectorAll('.certificate-item').forEach(certificate => {
    certificate.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.05) rotate(2deg)';
        this.style.boxShadow = '0 25px 50px rgba(78, 205, 196, 0.2)';
        
        // Add floating animation
        this.style.animation = 'certificateFloat 2s ease-in-out infinite';
    });
    
    certificate.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        this.style.boxShadow = 'none';
        this.style.animation = 'none';
    });
});

// Enhanced Skills attribute animations with rainbow effect
function animateSkills() {
    const attributes = document.querySelectorAll('.attribute');
    
    attributes.forEach((attr, index) => {
        setTimeout(() => {
            attr.style.opacity = '1';
            attr.style.transform = 'translateY(0)';
            
            // Add rainbow border effect
            attr.style.borderImage = `linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #a8e6cf) 1`;
            attr.style.borderImageSlice = '1';
            
            setTimeout(() => {
                attr.style.borderImage = 'none';
            }, 2000);
        }, index * 100);
    });
}

// Initialize skills animations when skills section is visible
const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkills();
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    skillsObserver.observe(skillsSection);
}

// Enhanced Contact form validation (if you add a form later)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Enhanced Loading animation with progress bar
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Create loading progress bar
    const progressBar = document.createElement('div');
    progressBar.className = 'loading-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 100%);
        z-index: 10000;
        transition: width 0.3s ease;
    `;
    document.body.appendChild(progressBar);
    
    // Simulate loading progress
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                progressBar.style.opacity = '0';
                setTimeout(() => progressBar.remove(), 300);
            }, 500);
        }
        progressBar.style.width = progress + '%';
    }, 100);
});

// Enhanced Smooth reveal animations for sections with stagger
function revealOnScroll() {
    const reveals = document.querySelectorAll('.fade-in');
    
    reveals.forEach((element, index) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            setTimeout(() => {
                element.classList.add('visible');
            }, index * 100);
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// Initialize reveal on scroll
revealOnScroll();

// Enhanced CSS classes for mobile menu with smooth transitions
document.addEventListener('DOMContentLoaded', () => {
    // Add active class to current navigation item
    const currentLocation = location.href;
    const navItems = document.querySelectorAll('.nav-menu a');
    
    navItems.forEach(item => {
        if (item.href === currentLocation) {
            item.classList.add('active');
        }
    });
    
    // Enhanced hover effects to buttons with magnetic effect
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const moveX = (x - centerX) / 10;
            const moveY = (y - centerY) / 10;
            
            this.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0px, 0px) scale(1)';
        });
    });
});

// Enhanced Parallax scrolling effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        const rate = scrolled * -0.3;
        hero.style.transform = `translateY(${rate}px)`;
        
        // Add parallax to background elements
        const floatingElements = hero.querySelectorAll('.floating-element');
        floatingElements.forEach((element, index) => {
            const speed = (index + 1) * 0.5;
            element.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.01}deg)`;
        });
    }
});

// Enhanced CSS for mobile menu and animations
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            flex-direction: column;
            padding: 2rem 0;
            transform: translateY(-100%);
            transition: transform 0.3s ease;
            z-index: 999;
            border-top: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .nav-menu.active {
            transform: translateY(0);
        }
        
        .nav-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .nav-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .nav-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    }
    
    .fade-in {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .fade-in.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .timeline-item {
        opacity: 0;
        transform: translateX(-30px);
        transition: all 0.6s ease;
    }
    
    .attribute {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.6s ease;
    }
    
    .loaded .hero {
        animation: fadeIn 1s ease-out;
    }
    
    .typing-cursor {
        animation: blink 1s infinite;
        color: #4ecdc4;
        font-weight: bold;
    }
    
    @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes certificateFloat {
        0%, 100% { transform: translateY(-15px) scale(1.05) rotate(2deg); }
        50% { transform: translateY(-20px) scale(1.05) rotate(1deg); }
    }
    
    .ripple {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 20px;
        height: 20px;
        margin: -10px 0 0 -10px;
    }
`;

document.head.appendChild(style);

// Enhanced Scroll progress indicator with gradient
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 4px;
    background: linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 50%, #45b7d1 100%);
    z-index: 1001;
    transition: width 0.3s ease;
    box-shadow: 0 0 10px rgba(78, 205, 196, 0.5);
`;

document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = scrolled + '%';
});

// Enhanced Cursor trail effect with multiple particles
const cursorTrails = [];
for (let i = 0; i < 5; i++) {
    const cursorTrail = document.createElement('div');
    cursorTrail.style.cssText = `
        position: fixed;
        width: ${10 - i * 2}px;
        height: ${10 - i * 2}px;
        background: linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 100%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        opacity: ${0.8 - i * 0.15};
        transition: transform 0.1s ease;
        filter: blur(${i * 0.5}px);
    `;
    
    document.body.appendChild(cursorTrail);
    cursorTrails.push(cursorTrail);
}

let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursorTrails() {
    trailX += (mouseX - trailX) * 0.1;
    trailY += (mouseY - trailY) * 0.1;
    
    cursorTrails.forEach((trail, index) => {
        const delay = index * 0.05;
        const x = trailX - (trail.offsetWidth / 2);
        const y = trailY - (trail.offsetHeight / 2);
        
        trail.style.transform = `translate(${x}px, ${y}px) scale(1)`;
    });
    
    requestAnimationFrame(animateCursorTrails);
}

animateCursorTrails();

document.addEventListener('mouseleave', () => {
    cursorTrails.forEach(trail => {
        trail.style.transform = 'scale(0)';
    });
});

// Enhanced Particle effect to hero section with interactive particles
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 100; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: linear-gradient(135deg, rgba(255, 107, 107, 0.8) 0%, rgba(78, 205, 196, 0.8) 100%);
            border-radius: 50%;
            pointer-events: none;
            animation: particleFloat ${3 + Math.random() * 4}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
            filter: blur(${Math.random() * 2}px);
        `;
        
        hero.appendChild(particle);
    }
}

// Enhanced particle animation CSS
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes particleFloat {
        0% {
            transform: translateY(0px) rotate(0deg) scale(1);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg) scale(0);
            opacity: 0;
        }
    }
    
    .particle:hover {
        animation-play-state: paused;
        transform: scale(2);
    }
`;

document.head.appendChild(particleStyle);

// Initialize particles when page loads
window.addEventListener('load', createParticles);

// Enhanced Smooth reveal for project images with zoom effect
document.querySelectorAll('.project-image').forEach(image => {
    image.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    });
    
    image.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.transition = 'transform 0.3s ease';
    });
});

// Enhanced Counter animation for skills with number counting
function animateCounters() {
    const counters = document.querySelectorAll('.skill-tags span');
    
    counters.forEach(counter => {
        const target = counter.textContent;
        let current = 0;
        const increment = target.length / 20;
        
        const updateCounter = () => {
            if (current < target.length) {
                current += increment;
                counter.textContent = target.substring(0, Math.ceil(current));
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Initialize counter animation when skills section is visible
if (skillsSection) {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(animateCounters, 500);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counterObserver.observe(skillsSection);
}

// Add floating action button for quick navigation
const floatingNav = document.createElement('div');
floatingNav.className = 'floating-nav';
floatingNav.innerHTML = `
    <div class="floating-nav-toggle">
        <i class="fas fa-bars"></i>
    </div>
    <div class="floating-nav-menu">
        <a href="#home"><i class="fas fa-home"></i></a>
        <a href="#about"><i class="fas fa-user"></i></a>
        <a href="#projects"><i class="fas fa-code"></i></a>
        <a href="#contact"><i class="fas fa-envelope"></i></a>
    </div>
`;

floatingNav.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    z-index: 1000;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    border-radius: 50px;
    padding: 15px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    transition: all 0.3s ease;
`;

document.body.appendChild(floatingNav);

// Add floating nav styles
const floatingNavStyle = document.createElement('style');
floatingNavStyle.textContent = `
    .floating-nav {
        display: none;
    }
    
    @media (max-width: 768px) {
        .floating-nav {
            display: block;
        }
        
        .floating-nav-menu {
            display: none;
            position: absolute;
            bottom: 100%;
            right: 0;
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            border-radius: 20px;
            padding: 10px;
            margin-bottom: 10px;
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .floating-nav-menu a {
            display: block;
            color: #fff;
            text-decoration: none;
            padding: 10px;
            border-radius: 50%;
            background: rgba(78, 205, 196, 0.2);
            margin: 5px 0;
            transition: all 0.3s ease;
        }
        
        .floating-nav-menu a:hover {
            background: rgba(78, 205, 196, 0.4);
            transform: scale(1.1);
        }
        
        .floating-nav.active .floating-nav-menu {
            display: block;
        }
    }
`;

document.head.appendChild(floatingNavStyle);

// Floating nav toggle functionality
const floatingNavToggle = floatingNav.querySelector('.floating-nav-toggle');
floatingNavToggle.addEventListener('click', () => {
    floatingNav.classList.toggle('active');
});

// Close floating nav when clicking outside
document.addEventListener('click', (e) => {
    if (!floatingNav.contains(e.target)) {
        floatingNav.classList.remove('active');
    }
});
