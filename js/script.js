/* ============================================
   ROTA SECRETA DO EMAGRECIMENTO
   JavaScript — Interatividade & Animações
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* ---- NAVBAR SCROLL ---- */
    const navbar = document.querySelector('.navbar');

    const handleScroll = () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run on load

    /* ---- HAMBURGER MENU ---- */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            const icon = hamburger.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });

        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                const icon = hamburger.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            });
        });

        // Close on backdrop click
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
                navLinks.classList.remove('open');
                const icon = hamburger.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        });
    }

    /* ---- AOS (Animate On Scroll) — Custom ---- */
    const aosElements = document.querySelectorAll('[data-aos]');

    const observerOptions = {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    };

    const aosObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = el.getAttribute('data-delay') || 0;

                setTimeout(() => {
                    el.classList.add('aos-animate');
                }, parseInt(delay));

                aosObserver.unobserve(el);
            }
        });
    }, observerOptions);

    aosElements.forEach(el => aosObserver.observe(el));

    /* ---- FAQ ACCORDION ---- */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all
            faqItems.forEach(i => i.classList.remove('active'));

            // Open clicked if it wasn't open
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    /* ---- COUNTDOWN TIMER ---- */
    function initCountdown() {
        // Set a target time (23:59:47 from now or from stored value)
        const storageKey = 'rota_secreta_countdown_target';
        let target = localStorage.getItem(storageKey);

        if (!target) {
            // 24 hours from now
            target = Date.now() + (23 * 3600 + 59 * 60 + 47) * 1000;
            localStorage.setItem(storageKey, target);
        } else {
            target = parseInt(target);
            // If expired, reset
            if (target < Date.now()) {
                target = Date.now() + (23 * 3600 + 59 * 60 + 47) * 1000;
                localStorage.setItem(storageKey, target);
            }
        }

        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (!hoursEl || !minutesEl || !secondsEl) return;

        function updateCountdown() {
            const now = Date.now();
            const diff = Math.max(0, target - now);

            const hours = Math.floor(diff / 3600000);
            const minutes = Math.floor((diff % 3600000) / 60000);
            const seconds = Math.floor((diff % 60000) / 1000);

            hoursEl.textContent = String(hours).padStart(2, '0');
            minutesEl.textContent = String(minutes).padStart(2, '0');
            secondsEl.textContent = String(seconds).padStart(2, '0');

            if (diff === 0) {
                // Reset when expired
                localStorage.removeItem(storageKey);
            }
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    initCountdown();

    /* ---- SMOOTH SCROLL para links internos ---- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    /* ---- EFEITO PARALLAX SUAVE NO HERO ---- */
    const heroContent = document.querySelector('.hero-content');
    const heroShapes = document.querySelectorAll('.shape');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.25}px)`;
            heroContent.style.opacity = 1 - (scrolled / (window.innerHeight * 0.8));
        }

        heroShapes.forEach((shape, i) => {
            const speed = 0.05 + (i * 0.03);
            shape.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }, { passive: true });

    /* ---- NÚMERO ANIMADO NAS ESTATÍSTICAS ---- */
    function animateNumber(el, target, suffix = '', duration = 1500) {
        const start = performance.now();
        const isFloat = String(target).includes('.');

        const update = (timestamp) => {
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            const current = eased * target;

            el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };

        requestAnimationFrame(update);
    }

    // Observe stats section
    const statsEl = document.querySelector('.hero-stats');
    if (statsEl) {
        // Stats are immediately visible in hero
        setTimeout(() => {
            const statNumbers = document.querySelectorAll('.stat-number');
            const values = [2800, 4.9, 30];
            const suffixes = ['+', ' ★', ' dias'];

            statNumbers.forEach((el, i) => {
                setTimeout(() => {
                    animateNumber(el, values[i], suffixes[i], 2000);
                }, i * 300);
            });
        }, 1200);
    }

    /* ---- CURSOR PERSONALIZADO (desktop) ---- */
    if (window.matchMedia('(pointer: fine)').matches) {
        const cursor = document.createElement('div');
        cursor.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: rgba(232, 115, 154, 0.8);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.15s ease, opacity 0.3s ease;
            transform: translate(-50%, -50%);
        `;

        const cursorRing = document.createElement('div');
        cursorRing.style.cssText = `
            position: fixed;
            width: 36px;
            height: 36px;
            border: 1.5px solid rgba(232, 115, 154, 0.4);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            transition: transform 0.35s ease, width 0.3s ease, height 0.3s ease, opacity 0.3s ease;
            transform: translate(-50%, -50%);
        `;

        document.body.appendChild(cursor);
        document.body.appendChild(cursorRing);

        let mouseX = 0, mouseY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
            cursorRing.style.left = mouseX + 'px';
            cursorRing.style.top = mouseY + 'px';
        });

        document.querySelectorAll('a, button, .faq-question, .who-card, .benefit-card').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorRing.style.width = '56px';
                cursorRing.style.height = '56px';
                cursorRing.style.borderColor = 'rgba(232, 115, 154, 0.7)';
                cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            });

            el.addEventListener('mouseleave', () => {
                cursorRing.style.width = '36px';
                cursorRing.style.height = '36px';
                cursorRing.style.borderColor = 'rgba(232, 115, 154, 0.4)';
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            });
        });
    }

    /* ---- TOAST DE PROVA SOCIAL (notificações flutuantes) ---- */
    const socialProofs = [
        { name: 'Mariana S.', city: 'São Paulo', action: 'acabou de comprar o e-book' },
        { name: 'Juliana M.', city: 'Rio de Janeiro', action: 'deixou 5 estrelas ⭐⭐⭐⭐⭐' },
        { name: 'Camila R.', city: 'Belo Horizonte', action: 'perdeu 4kg esse mês!' },
        { name: 'Fernanda L.', city: 'Curitiba', action: 'acabou de comprar o e-book' },
        { name: 'Amanda P.', city: 'Fortaleza', action: 'está lendo o Capítulo 3 agora' },
        { name: 'Patrícia W.', city: 'Porto Alegre', action: 'recomendou para 3 amigas' },
        { name: 'Luciana F.', city: 'Recife', action: 'acabou de comprar o e-book' },
        { name: 'Carla M.', city: 'Brasília', action: 'perdeu 6kg com o método!' },
    ];

    let toastIndex = 0;

    function showToast() {
        const proof = socialProofs[toastIndex % socialProofs.length];
        toastIndex++;

        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            bottom: 100px;
            left: 24px;
            background: white;
            border-radius: 14px;
            padding: 14px 20px;
            display: flex;
            align-items: center;
            gap: 14px;
            box-shadow: 0 8px 40px rgba(0,0,0,0.15);
            border-left: 4px solid #E8739A;
            z-index: 998;
            max-width: 300px;
            transform: translateX(-120%);
            transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
            font-family: 'Jost', sans-serif;
        `;

        toast.innerHTML = `
            <div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#E8739A,#C94F79);display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:1rem;flex-shrink:0;">${proof.name[0]}</div>
            <div>
                <div style="font-weight:600;font-size:0.87rem;color:#2A1A22;">${proof.name}, ${proof.city}</div>
                <div style="font-size:0.8rem;color:#7A6070;margin-top:2px;">${proof.action}</div>
            </div>
        `;

        document.body.appendChild(toast);

        requestAnimationFrame(() => {
            setTimeout(() => {
                toast.style.transform = 'translateX(0)';
            }, 50);
        });

        setTimeout(() => {
            toast.style.transform = 'translateX(-120%)';
            setTimeout(() => toast.remove(), 600);
        }, 4000);
    }

    // First toast after 5 seconds
    setTimeout(() => {
        showToast();
        // Then every 8 seconds
        setInterval(showToast, 8000);
    }, 5000);

    /* ---- PROGRESS BAR NO TOPO ---- */
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #E8739A, #C9A86C, #C94F79);
        z-index: 2000;
        transition: width 0.1s ease;
        width: 0%;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    }, { passive: true });

    /* ---- HIGHLIGHT SECTION NA NAVEGAÇÃO ---- */
    const sections = document.querySelectorAll('section[id], header[id]');
    const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navItems.forEach(link => {
                    link.style.color = '';
                    if (link.getAttribute('href') === '#' + entry.target.id) {
                        if (!link.classList.contains('nav-cta')) {
                            link.style.color = 'var(--pink-medium)';
                        }
                    }
                });
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(section => sectionObserver.observe(section));

});
