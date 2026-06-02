// ── SCROLL REVEAL ──
// Anime les éléments avec la classe "reveal" quand ils entrent dans l'écran

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

// On observe tous les éléments avec la classe "reveal"
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


// ── NAVIGATION ACTIVE ──
// Met en surbrillance le lien de navigation correspondant à la section visible

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul a');

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.style.color = link.getAttribute('href') === `#${id}`
                    ? '#e8c547'
                    : '#9090a8';
            });
        }
    });
}, { threshold: 0.5 });

sections.forEach(section => navObserver.observe(section));


// ── SMOOTH SCROLL ──
// Empêche le saut brusque lors du clic sur les liens de navigation

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});