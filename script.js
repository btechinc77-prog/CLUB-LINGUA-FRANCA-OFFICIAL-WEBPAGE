// Mobile Navigation Toggle - Improved
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Close menu when clicking on a nav link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-menu') && !e.target.closest('.menu-toggle')) {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    }
});

// Add active class to current section in navbar
function highlightNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Add active style for current nav link
document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = `
        .nav-menu a.active {
            background-color: rgba(78, 137, 174, 0.15);
            color: var(--accent-color-1);
        }
        
        .nav-menu a.active::after {
            width: 70%;
        }
    `;
    document.head.appendChild(style);
    
    window.addEventListener('scroll', highlightNavLink);
    highlightNavLink();
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
        });
    });
});

// Carousel functionality for activities section
// Ensure this runs both on DOMContentLoaded and after a small delay
function initializeCarousel() {
    console.log('Initializing carousel...');

    const carouselSlides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;

    // Initialize carousel
    function showSlide(index) {
        if (index < 0) {
            currentSlide = carouselSlides.length - 1;
        } else if (index >= carouselSlides.length) {
            currentSlide = 0;
        } else {
            currentSlide = index;
        }
        
        const offset = -currentSlide * 100 + '%';
        document.querySelector('.carousel-container').style.transform = 'translateX(' + offset + ')';
        
        // Update indicators
        const indicators = document.querySelectorAll('.indicator');
        indicators.forEach((indicator, i) => {
            if (i === currentSlide) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
        
        // Debug information
        console.log('Showing slide:', currentSlide);
        console.log('Total slides:', carouselSlides.length);
        console.log('Transform value:', offset);
    }

    // Set up event listeners for carousel controls
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            console.log('Previous button clicked');
            showSlide(currentSlide - 1);
        });
        
        nextBtn.addEventListener('click', () => {
            console.log('Next button clicked');
            showSlide(currentSlide + 1);
        });
        
        // Set up indicator click events
        const indicators = document.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                console.log('Indicator clicked:', index);
                showSlide(index);
            });
        });
        
        // Auto-advance carousel
        const autoAdvance = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);
        
        // Initialize first slide
        showSlide(0);
        
        // Log carousel initialization
        console.log('Carousel initialized with', carouselSlides.length, 'slides');
    } else {
        console.error('Carousel controls not found!');
    }
}

// Run carousel initialization on DOMContentLoaded
document.addEventListener('DOMContentLoaded', initializeCarousel);

// Also run after a short delay to ensure all elements are properly loaded
window.addEventListener('load', () => {
    setTimeout(initializeCarousel, 500);
});

// Create images folder structure
function createImagesFolderStructure() {
    console.log('Note: Please create an "images" folder in your project directory');
    console.log('Add the following placeholder images:');
    console.log('- hero-bg.jpg (for hero section background)');
    console.log('- dean-placeholder.jpg');
    console.log('- faculty1-placeholder.jpg, faculty2-placeholder.jpg, faculty3-placeholder.jpg');
    console.log('- student1-placeholder.jpg, student2-placeholder.jpg, student3-placeholder.jpg, student4-placeholder.jpg');
    console.log('- activity1-placeholder.jpg, activity2-placeholder.jpg, activity3-placeholder.jpg');
}

// Call the function when the page loads
window.addEventListener('load', createImagesFolderStructure);

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Text animation on scroll
document.addEventListener('DOMContentLoaded', () => {
    // Animate text elements when they come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, { threshold: 0.1 });
    
    // Apply observer to animated elements
    document.querySelectorAll('.animated-text').forEach(el => {
        observer.observe(el);
    });
    
    // Celebration Popup Functionality
    const welcomeText = document.getElementById('welcome-text');
    const celebrationPopup = document.getElementById('celebration-popup');
    const closePopup = document.querySelector('.close-popup');
    const confettiContainer = document.querySelector('.confetti-container');
    
    // Function to create confetti
    function createConfetti() {
        const colors = [
            '#ff7e67', // var(--accent-color-1)
            '#ffa36c', // var(--accent-color-2)
            '#7ac7c4', // var(--accent-color-3)
            '#c4edde', // var(--accent-color-4)
            '#ffeb3b', // yellow
            '#ff4081', // pink
            '#2196f3'  // blue
        ];
        
        // Clear previous confetti
        confettiContainer.innerHTML = '';
        
        // Create 200 confetti pieces for full screen effect
        for (let i = 0; i < 200; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            
            // Random position, color, size and animation duration
            const left = Math.random() * 100;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const size = 5 + Math.random() * 10; // Random size between 5-15px
            const animationDuration = 3 + Math.random() * 4; // Longer duration for more variety
            const animationDelay = Math.random() * 2; // More varied delays
            
            confetti.style.left = `${left}%`;
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            confetti.style.backgroundColor = color;
            confetti.style.animation = `confettiFall ${animationDuration}s ease-in-out ${animationDelay}s forwards`;
            
            confettiContainer.appendChild(confetti);
        }
    }
    
    // Function to create balloons
    function createBalloons() {
        const balloonContainer = document.getElementById('balloon-container');
        const colors = [
            '#ff7e67', // var(--accent-color-1)
            '#ffa36c', // var(--accent-color-2)
            '#7ac7c4', // var(--accent-color-3)
            '#c4edde', // var(--accent-color-4)
            '#ffeb3b', // yellow
            '#ff4081', // pink
            '#2196f3'  // blue
        ];
        
        // Clear previous balloons
        balloonContainer.innerHTML = '';
        
        // Create 30 balloons
        for (let i = 0; i < 30; i++) {
            const balloon = document.createElement('div');
            balloon.classList.add('balloon');
            
            // Random position, color, size and animation properties
            const left = Math.random() * 100;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const size = 30 + Math.random() * 30; // Random size between 30-60px
            const randomX = Math.random() * 2 - 1; // Random value between -1 and 1
            const animationDelay = Math.random() * 5; // Delay up to 5 seconds
            
            balloon.style.left = `${left}%`;
            balloon.style.width = `${size * 0.7}px`;
            balloon.style.height = `${size}px`;
            balloon.style.backgroundColor = color;
            balloon.style.setProperty('--random-x', randomX);
            balloon.style.animationDelay = `${animationDelay}s`;
            
            balloonContainer.appendChild(balloon);
        }
    }
    
    // Show popup when welcome text is clicked
    welcomeText.addEventListener('click', () => {
        celebrationPopup.style.display = 'flex';
        createConfetti();
        createBalloons();
        
        // Play celebration sound
        const celebrationSound = new Audio('https://assets.mixkit.co/active_storage/sfx/2409/2409-preview.mp3');
        celebrationSound.volume = 0.5;
        celebrationSound.play().catch(error => {
            console.log('Audio playback error:', error);
        });
        
        // Create new confetti every few seconds for continuous effect
        const confettiInterval = setInterval(() => {
            createConfetti();
        }, 3000); // Create new confetti every 3 seconds
        
        // Stop creating confetti when popup is closed
        const stopConfetti = () => {
            clearInterval(confettiInterval);
        };
        
        // Add event listeners to stop confetti when popup is closed
        closePopup.addEventListener('click', stopConfetti, { once: true });
        celebrationPopup.addEventListener('click', (e) => {
            if (e.target === celebrationPopup) {
                stopConfetti();
            }
        }, { once: true });
    });
    
    // Close popup when X is clicked
    closePopup.addEventListener('click', () => {
        celebrationPopup.style.display = 'none';
    });
    
    // Close popup when clicking outside the content
    celebrationPopup.addEventListener('click', (e) => {
        if (e.target === celebrationPopup) {
            celebrationPopup.style.display = 'none';
        }
    });
    
    // Elements to animate on scroll
    const animateElements = document.querySelectorAll('.section-title, .about-text p, .about-text h3, .faculty-card, .coordinator-card, .activity-info h3, .activity-info p');
    
    animateElements.forEach(element => {
        // Add initial styles
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
    
    // Observe elements with the same observer
    animateElements.forEach(element => {
        observer.observe(element);
    });

    // Add class for animation
    document.addEventListener('scroll', () => {
        document.querySelectorAll('.animate').forEach(element => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });
    });
    
    // Text hover effects for interactive elements
    const interactiveText = document.querySelectorAll('.nav-menu a, .btn, .section-title');
    
    interactiveText.forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.animation = 'textPulse 0.5s ease-in-out';
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.animation = 'none';
            // Trigger reflow to restart animation on next hover
            void element.offsetWidth;
        });
    });
    
    // Special effect for hero text
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        heroTitle.addEventListener('click', () => {
            heroTitle.style.animation = 'none';
            setTimeout(() => {
                heroTitle.style.animation = 'textPulse 0.5s ease-in-out, colorChange 3s infinite';
            }, 10);
        });
    }
});

// Replace the existing coordinator animation functions with this improved version

// Function to animate coordinator cards one by one with automatic sliding
function animateCoordinatorCards() {
    const cards = document.querySelectorAll('.coordinator-card');
    if (cards.length === 0) return;
    
    // Make all cards visible initially
    cards.forEach(card => {
        card.style.opacity = '1';
        card.style.transform = 'translateX(0)';
        card.classList.add('slide-in');
    });
    
    // Set up sequential animation
    let currentIndex = 0;
    const animationDelay = 300; // Delay between each card animation (milliseconds)
    
    function animateSequentially() {
        // Reset all cards
        cards.forEach(card => {
            card.classList.remove('animate-slide');
        });
        
        // Animate cards one by one with delay
        for (let i = 0; i < cards.length; i++) {
            setTimeout(() => {
                cards[i].classList.add('animate-slide');
            }, i * animationDelay);
        }
    }
    
    // Initial animation
    animateSequentially();
    
    // Set up interval for repeating the animation
    const animationInterval = 5000; // Time between full animation cycles (5 seconds)
    const autoSlideInterval = setInterval(animateSequentially, animationInterval);
    
    // Stop animation when the section is not in view
    const studentsSection = document.getElementById('students');
    if (studentsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    clearInterval(autoSlideInterval);
                } else {
                    // Restart animation when section comes back into view
                    clearInterval(autoSlideInterval);
                    animateSequentially();
                    setInterval(animateSequentially, animationInterval);
                }
            });
        }, {threshold: 0.2});
        
        observer.observe(studentsSection);
    }
    
    return autoSlideInterval;
}

// Function to handle the animation when the section comes into view
function setupCoordinatorAnimation() {
    const studentsSection = document.getElementById('students');
    
    if (!studentsSection) return;
    
    // Start animation when the page loads
    let animationInterval = null;
    
    // Trigger animation when scrolling to the section
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (!animationInterval) {
                    animationInterval = animateCoordinatorCards();
                }
            }
        });
    }, {threshold: 0.2}); // Trigger when 20% of the section is visible
    
    observer.observe(studentsSection);
}

// Call the setup function when the page loads
window.addEventListener('load', setupCoordinatorAnimation);

// Function to handle scroll animations
function handleScrollAnimations() {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {threshold: 0.1});
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Call the function when the page loads
window.addEventListener('load', handleScrollAnimations);

// Logo and text animations
document.addEventListener('DOMContentLoaded', () => {
    const logoContainer = document.querySelector('.logo-container');
    const clubName = document.querySelector('.logo');
    
    // Add entrance animation when page loads
    logoContainer.style.opacity = '0';
    logoContainer.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
        logoContainer.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        logoContainer.style.opacity = '1';
        logoContainer.style.transform = 'translateY(0)';
    }, 300);
    
    // Interactive effect on click
    logoContainer.addEventListener('click', () => {
        // Add a quick pulse effect
        clubName.style.animation = 'none';
        setTimeout(() => {
            clubName.style.animation = 'pulse 0.5s ease-in-out';
        }, 10);
        
        // Add a quick rotate effect to logos
        const logos = logoContainer.querySelectorAll('img');
        logos.forEach(logo => {
            logo.style.animation = 'none';
            setTimeout(() => {
                logo.style.animation = 'rotate 0.5s ease-in-out';
            }, 10);
        });
    });
});

// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.querySelector('.theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme preference or use preferred color scheme
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme based on saved preference or system preference
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    }
    
    // Toggle theme when button is clicked
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        let newTheme;
        
        if (currentTheme === 'dark') {
            newTheme = null; // Use default (light) theme
            document.documentElement.removeAttribute('data-theme');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            newTheme = 'dark';
            document.documentElement.setAttribute('data-theme', 'dark');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
        
        // Save theme preference
        if (newTheme) {
            localStorage.setItem('theme', newTheme);
        } else {
            localStorage.removeItem('theme');
        }
        
        // Add a subtle animation effect during theme change
        document.body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
        document.body.classList.add('theme-transition');
        
        setTimeout(() => {
            document.body.classList.remove('theme-transition');
        }, 500);
    });
});