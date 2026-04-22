(() => {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = Array.from(document.querySelectorAll('section[id], header[id]'));
    const contactForm = document.getElementById('contactForm');
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    // WhatsApp configuration - UPDATE WITH YOUR NUMBER
    const whatsappNumber = '6281563697423'; // Replace xx with your number (without +)
    const whatsappMessage = 'Halo, saya tertarik untuk berkolaborasi!';
    
    const initWhatsApp = () => {
        const waLink = document.getElementById('waLink');
        const waNumber = document.getElementById('waNumber');
        if (waLink && waNumber) {
            const encodedMessage = encodeURIComponent(whatsappMessage);
            waLink.href = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
            // Format display number
            const formatted = whatsappNumber.replace(/(\d{2})(\d{3})(\d{3})(\d{4})/, '+$1 $2 $3 $4');
            waNumber.textContent = formatted;
        }
    };

    const initTheme = () => {
        const saved = localStorage.getItem('theme') || 'dark';
        html.setAttribute('data-theme', saved);
        if (themeToggle) {
            themeToggle.checked = saved === 'light';
        }
    };

    themeToggle?.addEventListener('change', () => {
        const newTheme = themeToggle.checked ? 'light' : 'dark';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    const onScroll = () => {
        if (window.scrollY > 12) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }

        const marker = window.scrollY + 140;
        sections.forEach((section) => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            if (id && marker >= top && marker < bottom) {
                navLinks.forEach((link) => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    };

    navToggle?.addEventListener('click', () => {
        navMenu?.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navMenu?.classList.remove('active');
            navToggle?.classList.remove('active');
        });
    });

    contactForm?.addEventListener('submit', (event) => {
        event.preventDefault();
        const button = contactForm.querySelector('button[type="submit"]');
        if (!button) {
            return;
        }

        const originalText = button.textContent;
        button.textContent = 'Pesan Terkirim ✓';
        button.disabled = true;

        setTimeout(() => {
            contactForm.reset();
            button.textContent = originalText;
            button.disabled = false;
        }, 1800);
    });

    window.addEventListener('scroll', onScroll);
    initTheme();
    initWhatsApp();
    onScroll();
})();

// Tech Stack Interactive Tooltip
(() => {
    const tooltip = document.getElementById('techTooltip');
    if (!tooltip) return;

    const techItems = document.querySelectorAll('.tech-item');
    
    techItems.forEach(item => {
        item.addEventListener('mouseenter', (e) => {
            const tech = item.dataset.tech;
            const desc = item.dataset.desc;
            
            tooltip.querySelector('.tooltip-name').textContent = tech;
            tooltip.querySelector('.tooltip-desc').textContent = desc;
            
            const rect = item.getBoundingClientRect();
            tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';
            tooltip.style.display = 'flex';
        });
        
        item.addEventListener('mouseleave', () => {
            tooltip.style.display = 'none';
        });
    });
    
    // Update tooltip position on scroll
    window.addEventListener('scroll', () => {
        if (tooltip.style.display !== 'none') {
            tooltip.style.display = 'none';
        }
    });
})();
