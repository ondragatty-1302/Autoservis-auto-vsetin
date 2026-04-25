// ===== HEADER SCROLL EFFECT =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ===== HERO BG ZOOM IN =====
const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
    const img = new Image();
    img.src = 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1400&h=900&fit=crop&q=80';
    img.onload = () => heroBg.classList.add('loaded');
    img.onerror = () => heroBg.classList.add('loaded');
}

// ===== REVEAL ON SCROLL =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            const siblings = entry.target.closest('.services-grid, .kontakt-info');
            let delay = 0;
            if (siblings) {
                const allReveal = [...siblings.querySelectorAll('.reveal')];
                delay = allReveal.indexOf(entry.target) * 80;
            }
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, delay);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const headerHeight = header.offsetHeight;
            const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');

    function validateEmail(val) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    }

    function validatePhone(val) {
        if (!val) return true;
        return /^[\d\s\-\+\(\)]+$/.test(val) && val.replace(/\D/g, '').length >= 9;
    }

    function setInputState(input, valid) {
        input.style.borderColor = valid ? '' : '#ff4444';
        input.style.boxShadow = valid ? '' : '0 0 0 3px rgba(255,68,68,0.12)';
    }

    emailInput?.addEventListener('blur', () => {
        if (emailInput.value) {
            setInputState(emailInput, validateEmail(emailInput.value));
        }
    });

    phoneInput?.addEventListener('blur', () => {
        if (phoneInput.value) {
            setInputState(phoneInput, validatePhone(phoneInput.value));
        }
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            alert('Prosím vyplňte všechna povinná pole (Jméno, Email, Zpráva)');
            return;
        }

        if (!validateEmail(email)) {
            alert('Prosím zadejte platný email');
            emailInput.focus();
            return;
        }

        if (phone && !validatePhone(phone)) {
            alert('Prosím zadejte platné telefonní číslo');
            phoneInput.focus();
            return;
        }

        const subject = `Dotaz z webu - ${name}`;
        const body = `Jméno: ${name}\nEmail: ${email}\nTelefon: ${phone || 'Neuvedeno'}\n\nZpráva:\n${message}`;
        const mailtoLink = `mailto:autovsetin@seznam.cz?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoLink;

        setTimeout(() => {
            contactForm.reset();
            alert('Děkujeme za vaši zprávu! Brzy se vám ozveme.');
        }, 100);
    });
}

console.log('Autoservis Auto Vsetín - website loaded successfully!');