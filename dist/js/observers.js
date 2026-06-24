// observers.js
function initObservers() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial check for elements already in view
    setTimeout(() => {
        document.querySelectorAll('.reveal').forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                el.classList.add('active');
            } else {
                observer.observe(el);
            }
        });
    }, 100);

    // Active Pill Sync with Scroll
    const ecosystemSections = document.querySelectorAll('.portal-showcase');
    const pills = document.querySelectorAll('.ecosystem-pill');

    if (ecosystemSections.length > 0 && pills.length > 0) {
        const pillObserverOptions = {
            root: null,
            rootMargin: '-20% 0px -60% 0px',
            threshold: 0
        };

        const pillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.parentElement.id;
                    pills.forEach(pill => {
                        pill.classList.remove('active', 'bg-white/10', 'text-white');
                        pill.classList.add('text-[#A0B0A6]');
                        if (pill.getAttribute('href') === `#${id}`) {
                            pill.classList.add('active');
                            pill.classList.remove('text-[#A0B0A6]', 'hover:text-white');
                        } else {
                            pill.classList.add('hover:text-white');
                        }
                    });
                }
            });
        }, pillObserverOptions);

        ecosystemSections.forEach(section => {
            pillObserver.observe(section);
        });

        // Smooth scroll for pills
        pills.forEach(pill => {
            pill.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerOffset = 100;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}
