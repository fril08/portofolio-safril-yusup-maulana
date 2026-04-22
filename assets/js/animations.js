(() => {
    const revealElements = document.querySelectorAll('.reveal');
    const cursorGlow = document.getElementById('cursorGlow');
    const parallaxNodes = document.querySelectorAll('.orb');

    // Enhanced Intersection Observer dengan root margin lebih baik
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -60px 0px'
        }
    );

    revealElements.forEach((element) => observer.observe(element));

    // Smooth cursor glow tracking
    let mouseX = 0, mouseY = 0;
    const moveGlow = (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
        if (cursorGlow) {
            cursorGlow.style.left = `${mouseX}px`;
            cursorGlow.style.top = `${mouseY}px`;
        }
    };

    window.addEventListener('mousemove', moveGlow, { passive: true });

    // Smooth parallax effect dengan requestAnimationFrame
    let scrollY = 0;
    const updateParallax = () => {
        parallaxNodes.forEach((node, index) => {
            const factor = (index + 1) * 0.15;
            node.style.transform = `translateY(${scrollY * factor}px)`;
        });
    };

    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
    }, { passive: true });

    // RequestAnimationFrame untuk smooth parallax
    const animate = () => {
        updateParallax();
        requestAnimationFrame(animate);
    };

    animate();
})();
