// =====================================================
// XTREMIS LOGÍSTICA - Script principal
// =====================================================

document.addEventListener('DOMContentLoaded', () => {

    // Header rimpicciolito durante lo scroll
    const header = document.querySelector('.site-header');
    if (header) {
        const onScroll = () => {
            if (window.scrollY > 50) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // Menú móvil
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
        });
        navMenu.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => navMenu.classList.remove('open'));
        });
    }

    // Widget WhatsApp
    const waButton = document.querySelector('.wa-button');
    const waChat = document.querySelector('.wa-chat');
    const waClose = document.querySelector('.wa-close');

    if (waButton && waChat) {
        waButton.addEventListener('click', () => {
            waChat.classList.toggle('open');
        });
    }
    if (waClose && waChat) {
        waClose.addEventListener('click', () => {
            waChat.classList.remove('open');
        });
    }

    // Marcar enlace activo en el menú según la página
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Animación de números en estadísticas
    const stats = document.querySelectorAll('.stat-number[data-target]');
    if (stats.length) {
        const animateStat = (el) => {
            const target = parseInt(el.dataset.target, 10);
            const suffix = el.dataset.suffix || '';
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 60));
            const tick = () => {
                current += step;
                if (current >= target) { el.textContent = target + suffix; return; }
                el.textContent = current + suffix;
                requestAnimationFrame(tick);
            };
            tick();
        };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStat(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });
        stats.forEach(s => observer.observe(s));
    }

    // Formulario de contacto (placeholder)
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('¡Gracias por contactarnos! Te responderemos lo antes posible.');
            form.reset();
        });
    }
});
