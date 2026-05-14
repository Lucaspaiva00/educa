/**
 * Educa Jaguariúna - Script de Performance Premium
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Inicialização do AOS (Animate on Scroll)
    AOS.init({
        duration: 1000,
        once: true,
        easing: 'ease-out-back'
    });

    // 2. Efeito Scroll no Header
    const header = document.querySelector('.main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Lógica do Contador Animado
    const counters = document.querySelectorAll('.number');
    const speed = 200;

    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Trigger o contador apenas quando a seção estiver visível
    const counterSection = document.querySelector('.counter-section');
    let observerStarted = false;

    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !observerStarted) {
            animateCounters();
            observerStarted = true;
        }
    }, { threshold: 0.5 });

    observer.observe(counterSection);

    // 4. Menu Mobile Toggle
    const menuBtn = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('.nav-menu');

    menuBtn.addEventListener('click', () => {
        nav.classList.toggle('active');
        menuBtn.querySelector('i').classList.toggle('fa-bars');
        menuBtn.querySelector('i').classList.toggle('fa-times');
    });

    // 5. Validação de Formulário Premium
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerHTML;

            // Estética de carregamento
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Sucesso!';
                btn.style.background = '#28a745';

                alert('Mensagem enviada com sucesso para a unidade Educa Jaguariúna! Em breve um consultor entrará em contato via WhatsApp.');

                setTimeout(() => {
                    btn.disabled = false;
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    form.reset();
                }, 2000);
            }, 1500);
        });
    });

    // 6. Smooth Scroll para Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});

const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});