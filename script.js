document.addEventListener('DOMContentLoaded', () => {
    // Mark that JavaScript has loaded
    document.body.classList.add('js-loaded');
    
    lucide.createIcons();

    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('a[href^="#"]');

    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

    // Simple scroll animation without framer-motion dependency
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.scroll-target');
        elements.forEach(element => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        entry.target.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });
            observer.observe(element);
        });
    };

    // Staggered animation for cards
    const animateCards = (selector) => {
        const cards = document.querySelectorAll(selector);
        cards.forEach((card, index) => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                            entry.target.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
                        }, index * 200);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.2 });
            observer.observe(card);
        });
    };

    // Initialize animations
    animateOnScroll();
    animateCards('.feature-card');
    animateCards('.usage-card');

    // Fallback: Show all content after 2 seconds if animations fail
    setTimeout(() => {
        const hiddenElements = document.querySelectorAll('.scroll-target, .feature-card, .usage-card');
        hiddenElements.forEach(element => {
            if (element.style.opacity !== '1') {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
                element.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
            }
        });
    }, 2000);
});
