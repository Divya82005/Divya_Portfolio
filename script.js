// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function () {
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
});

// Smooth scrolling for navigation links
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

// Navbar background change on scroll
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.9)';
        navbar.style.boxShadow = 'none';
    }
});

// Text cycling animation for hero section
const textCycle = document.querySelector('.text-cycle');
const texts = ['Build.', 'Design.', 'Deploy.', 'Repeat.'];
let currentIndex = 0;

function cycleText() {
    textCycle.style.opacity = '0';
    textCycle.style.transform = 'translateY(20px)';

    setTimeout(() => {
        currentIndex = (currentIndex + 1) % texts.length;
        textCycle.textContent = texts[currentIndex];
        textCycle.style.opacity = '1';
        textCycle.style.transform = 'translateY(0)';
    }, 300);
}

// Start text cycling after initial load
setTimeout(() => {
    setInterval(cycleText, 2000);
}, 2000);

// Add floating animation to shapes
function createFloatingShapes() {
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        const randomDelay = Math.random() * 2;
        const randomDuration = 4 + Math.random() * 4;
        shape.style.animationDelay = `${randomDelay}s`;
        shape.style.animationDuration = `${randomDuration}s`;
    });
}

createFloatingShapes();

// Form submission handler (only if form exists)
const contactForm = document.querySelector('form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const submitBtn = document.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;

        // Show loading state
        submitBtn.textContent = 'Sending...';
        submitBtn.style.background = 'linear-gradient(45deg, #4facfe, #00f2fe)';

        // Simulate form submission
        setTimeout(() => {
            submitBtn.textContent = 'Message Sent!';
            submitBtn.style.background = 'linear-gradient(45deg, #56ab2f, #a8e6cf)';

            // Reset form
            this.reset();

            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = 'linear-gradient(45deg, #6366f1, #8b5cf6)';
            }, 3000);
        }, 2000);
    });
}

// Scroll to top function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Theme toggle function (placeholder)
function toggleTheme() {
    const btn = event.target;
    btn.style.transform = 'scale(0.8)';
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
    }, 150);
}

// Add parallax effect to floating shapes
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');

    shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        shape.style.transform = `translateY(${yPos}px)`;
    });
});

// Add typing effect to hero subtitle
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Initialize typing effect after page load
window.addEventListener('load', function () {
    setTimeout(() => {
        const subtitle = document.querySelector('.hero-subtitle');
        const originalText = subtitle.textContent;
        typeWriter(subtitle, originalText, 30);
    }, 1000);
});

// Add intersection observer for enhanced animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe all glass cards for enhanced animations
document.querySelectorAll('.glass-card').forEach(card => {
    observer.observe(card);
});

// Add CSS for enhanced animations
const style = document.createElement('style');
style.textContent = `
    .glass-card.animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    
    .text-cycle {
        transition: all 0.3s ease;
    }
`;
document.head.appendChild(style);

// View Resume function
function viewResume() {
    console.log('View Resume button clicked!');
    try {
        // Opens your resume PDF file in a new tab
        window.open('Divya_Resume.pdf', '_blank');
        console.log('Attempting to open: Divya_Resume.pdf');
    } catch (error) {
        console.error('Error opening resume:', error);
        alert('Error opening resume. Please check if the PDF file exists.');
    }
}

// View Project function
function viewProject(projectName) {
    const projectLinks = {
        'dark-mode': 'https://github.com/Divya82005/Dark-Mode-Toggle-Website',
        'alumni': 'https://github.com/Divya82005/Alumni-Assocation-Platform',
        'remedi-pay': 'https://github.com/Divya82005/Remedi-pay'
    };

    const url = projectLinks[projectName];

    if (url) {
        window.open(url, '_blank');
    } else {
        alert('Project link coming soon!');
    }
}