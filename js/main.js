// ============================================================
//  Simone Pasqualini — Portfolio
//  Interazioni base: menu mobile, scroll, reveal, anno footer.
// ============================================================

// --- Menu mobile (hamburger) ---
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

function setMenu(open) {
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
}

navToggle.addEventListener('click', () => {
    setMenu(!navLinks.classList.contains('open'));
});

// Chiude il menu dopo aver scelto una voce
navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
});

// --- Ombra sulla navbar dopo lo scroll ---
const navbar = document.querySelector('.navbar');
const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// --- Anno corrente nel footer ---
document.getElementById('year').textContent = new Date().getFullYear();

// --- Reveal degli elementi quando entrano nella viewport ---
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealEls.forEach((el) => observer.observe(el));
} else {
    // Fallback: mostra tutto se l'API non è disponibile
    revealEls.forEach((el) => el.classList.add('is-visible'));
}
