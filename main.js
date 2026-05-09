document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    const handleScroll = () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position

    // Scroll Reveal Observer
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                
                // If it's a stats card, trigger counter
                const counter = entry.target.querySelector('.counter');
                if(counter && !counter.classList.contains('counted')) {
                    startCounter(counter);
                    counter.classList.add('counted');
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    document.querySelectorAll('.reveal, .reveal-right').forEach(el => {
        revealOnScroll.observe(el);
    });

    // Counter Animation
    function startCounter(counterElement) {
        const target = +counterElement.getAttribute('data-target');
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps approx
        
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counterElement.innerText = Math.ceil(current).toLocaleString('fr-FR');
                requestAnimationFrame(updateCounter);
            } else {
                counterElement.innerText = target.toLocaleString('fr-FR');
            }
        };
        
        updateCounter();
    }

    // Subtle Parallax for the Hero Visual
    const heroVisual = document.querySelector('.visual-wrapper');
    const heroSection = document.querySelector('.hero');
    
    if (heroVisual && heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const xPos = (clientX / window.innerWidth - 0.5) * 20; // 20px max movement
            const yPos = (clientY / window.innerHeight - 0.5) * 20;
            
            // Apply slight rotation and translation
            heroVisual.style.transform = `translate(${xPos}px, ${yPos}px) rotateX(${-yPos/2}deg) rotateY(${xPos/2}deg)`;
        });
        
        // Reset on mouse leave
        heroSection.addEventListener('mouseleave', () => {
            heroVisual.style.transform = `translate(0px, 0px) rotateX(0deg) rotateY(0deg)`;
            heroVisual.style.transition = 'transform 0.5s ease';
            
            setTimeout(() => {
                heroVisual.style.transition = '';
            }, 500);
        });
    }

    // Optional: Simple ambient particle generation
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        const createParticle = () => {
            const particle = document.createElement('div');
            
            // Random properties
            const size = Math.random() * 3 + 1;
            const x = Math.random() * window.innerWidth;
            const duration = Math.random() * 20 + 10; // 10-30s
            const delay = Math.random() * 5;
            
            // Styling
            particle.style.position = 'absolute';
            particle.style.bottom = '-10px';
            particle.style.left = `${x}px`;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.backgroundColor = Math.random() > 0.5 ? 'var(--primary)' : 'var(--secondary)';
            particle.style.borderRadius = '50%';
            particle.style.opacity = Math.random() * 0.5 + 0.1;
            particle.style.filter = `blur(${Math.random() * 2}px)`;
            particle.style.boxShadow = `0 0 ${size*2}px ${particle.style.backgroundColor}`;
            
            // Animation
            particle.animate([
                { transform: 'translateY(0) translateX(0)', opacity: 0 },
                { opacity: particle.style.opacity, offset: 0.1 },
                { opacity: particle.style.opacity, offset: 0.9 },
                { transform: `translateY(-${window.innerHeight + 100}px) translateX(${Math.random() * 100 - 50}px)`, opacity: 0 }
            ], {
                duration: duration * 1000,
                delay: delay * 1000,
                easing: 'linear',
                fill: 'forwards'
            });

            particlesContainer.appendChild(particle);
            
            // Cleanup
            setTimeout(() => {
                particle.remove();
            }, (duration + delay) * 1000);
        };

        // Create initial batch
        for(let i=0; i<20; i++) {
            createParticle();
        }

        // Keep generating
        setInterval(createParticle, 2000);
    }

    // Product Filtering Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    if (filterBtns.length > 0 && productCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                // Filter cards
                productCards.forEach(card => {
                    // Reset animation state
                    card.style.animation = 'none';
                    card.offsetHeight; /* trigger reflow */
                    
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'flex';
                        card.style.animation = 'slideUpFade 0.5s ease forwards';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // Countdown Timer Logic
    const countdownElement = document.querySelector('.countdown-timer');
    if (countdownElement) {
        // Set a fake target date: 2 days, 14 hours, 45 minutes from now to keep the demo active
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + 2);
        targetDate.setHours(targetDate.getHours() + 14);
        targetDate.setMinutes(targetDate.getMinutes() + 45);

        const daysEl = document.getElementById('cd-days');
        const hoursEl = document.getElementById('cd-hours');
        const minutesEl = document.getElementById('cd-minutes');
        const secondsEl = document.getElementById('cd-seconds');

        function updateCountdown() {
            const now = new Date().getTime();
            const distance = targetDate.getTime() - now;

            if (distance < 0) {
                return; // timer ended
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            daysEl.innerText = days < 10 ? '0' + days : days;
            hoursEl.innerText = hours < 10 ? '0' + hours : hours;
            minutesEl.innerText = minutes < 10 ? '0' + minutes : minutes;
            secondsEl.innerText = seconds < 10 ? '0' + seconds : seconds;
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');

            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Close all other items
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    otherAnswer.style.maxHeight = null;
                });

                // Toggle current item
                if (!isActive) {
                    item.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }
            });
        });
    }
});
