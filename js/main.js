// ============================================================
//  Simone Pasqualini — Portfolio
//  Aurora premium: GSAP + ScrollTrigger + Lenis, cursore custom,
//  sfondo aurora in canvas, tilt 3D, bottoni magnetici.
// ============================================================

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;
const hasGsap = !!window.gsap;
const hasLenis = !!window.Lenis;

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

// ---------------- Base: sempre attivo ----------------
const navToggle = $('#navToggle');
const navLinks = $('#navLinks');

function setMenu(open) {
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
}

navToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
$$('a', navLinks).forEach((link) => link.addEventListener('click', () => setMenu(false)));

$('#year').textContent = new Date().getFullYear();

// ---------------- Sfondo aurora (canvas, vanilla) ----------------
function initAurora() {
    const canvas = $('#aurora');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const scale = 0.55; // risoluzione ridotta: con il blur CSS resta morbida e leggera
    const colors = [[129, 140, 248], [34, 211, 238], [167, 139, 250]];
    let w, h, blobs = [];
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    function resize() {
        w = canvas.width = Math.floor(window.innerWidth * scale);
        h = canvas.height = Math.floor(window.innerHeight * scale);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = window.innerWidth < 760 ? 4 : 7;
    for (let i = 0; i < count; i++) {
        blobs.push({
            x: Math.random(), y: Math.random(),
            r: Math.random() * 0.22 + 0.20,
            c: colors[i % colors.length],
            vx: (Math.random() - 0.5) * 0.0006,
            vy: (Math.random() - 0.5) * 0.0006,
            a: Math.random() * 0.28 + 0.22,
        });
    }

    window.addEventListener('pointermove', (e) => {
        mouse.tx = e.clientX / window.innerWidth;
        mouse.ty = e.clientY / window.innerHeight;
    }, { passive: true });

    function frame() {
        mouse.x += (mouse.tx - mouse.x) * 0.05;
        mouse.y += (mouse.ty - mouse.y) * 0.05;
        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'lighter';
        blobs.forEach((b, i) => {
            b.x += b.vx; b.y += b.vy;
            if (b.x < -0.3 || b.x > 1.3) b.vx *= -1;
            if (b.y < -0.3 || b.y > 1.3) b.vy *= -1;
            const par = (i % 2 ? 1 : -1) * 0.05;
            const cx = (b.x + (mouse.x - 0.5) * par) * w;
            const cy = (b.y + (mouse.y - 0.5) * par) * h;
            const rad = b.r * Math.max(w, h);
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
            g.addColorStop(0, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},${b.a})`);
            g.addColorStop(1, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.fill();
        });
        requestAnimationFrame(frame);
    }
    frame();
}

if (!prefersReduced) initAurora();

// ---------------- Fallback senza GSAP o con motion ridotto ----------------
function revealFallback() {
    const els = $$('[data-reveal]');
    if ('IntersectionObserver' in window && !prefersReduced) {
        const obs = new IntersectionObserver((entries, o) => {
            entries.forEach((en) => {
                if (en.isIntersecting) {
                    en.target.style.transition = 'opacity .6s ease, transform .6s ease';
                    en.target.style.opacity = '1';
                    en.target.style.transform = 'none';
                    o.unobserve(en.target);
                }
            });
        }, { threshold: 0.15 });
        els.forEach((el) => obs.observe(el));
    } else {
        els.forEach((el) => { el.style.opacity = '1'; el.style.transform = 'none'; });
    }
}

if (prefersReduced || !hasGsap) {
    revealFallback();
} else {
    initPremium();
}

// ---------------- Esperienza completa (GSAP) ----------------
function initPremium() {
    gsap.registerPlugin(ScrollTrigger);

    // Smooth scroll con Lenis, sincronizzato con ScrollTrigger
    let lenis = null;
    if (hasLenis) {
        lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, smoothWheel: true });
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);
    }

    // Scroll fluido sugli ancoraggi
    $$('a[href^="#"]').forEach((a) => {
        a.addEventListener('click', (e) => {
            const id = a.getAttribute('href');
            if (id.length < 2) return;
            const target = $(id);
            if (!target) return;
            e.preventDefault();
            setMenu(false);
            if (lenis) lenis.scrollTo(target, { offset: -70 });
            else target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Navbar: ombra dopo lo scroll
    const navbar = $('.navbar');
    const onScroll = (y) => navbar.classList.toggle('scrolled', y > 8);
    if (lenis) lenis.on('scroll', ({ scroll }) => onScroll(scroll));
    else window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });

    // Barra di avanzamento
    gsap.to('.scroll-progress', {
        scaleX: 1, ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    });

    // Entrata coreografata della hero
    const heroTitle = $('#heroTitle');
    const words = splitWords(heroTitle);
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero__badge', { y: 24, opacity: 0, duration: 0.6 })
        .from(words, { yPercent: 60, opacity: 0, rotateX: -45, transformOrigin: '0 100%', duration: 0.8, stagger: 0.06 }, '-=0.2')
        .from('.hero__role', { y: 20, opacity: 0, duration: 0.6 }, '-=0.45')
        .from('.hero__desc', { y: 20, opacity: 0, duration: 0.6 }, '-=0.45')
        .from('.hero__actions', { y: 20, opacity: 0, duration: 0.6 }, '-=0.45')
        .from('.hero__avatar', { scale: 0.85, opacity: 0, duration: 1.1, ease: 'power2.out' }, '-=1.1')
        .from('.scroll-hint', { opacity: 0, duration: 0.6 }, '-=0.3');

    // Reveal a cascata delle sezioni
    ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%',
        onEnter: (batch) => gsap.fromTo(batch,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: 'power3.out', overwrite: true }),
    });

    // Parallax leggero
    $$('[data-parallax]').forEach((el) => {
        const amt = parseFloat(el.dataset.parallax) || 0.1;
        gsap.to(el, {
            yPercent: -amt * 100, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        });
    });

    // Interazioni col puntatore (solo mouse/trackpad)
    if (finePointer) {
        initCursor();
        initTilt();
        initMagnetic();
    }

    // Ricalcola dopo il caricamento dei font (cambia l'altezza dei testi)
    window.addEventListener('load', () => ScrollTrigger.refresh());
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
}

// Divide il testo in "parole" animabili, preservando i figli (es. lo span gradiente)
function splitWords(el) {
    const frag = document.createDocumentFragment();
    Array.from(el.childNodes).forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
            node.textContent.split(/(\s+)/).forEach((tok) => {
                if (!tok) return;
                if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(tok)); return; }
                const w = document.createElement('span');
                w.className = 'word';
                w.textContent = tok;
                frag.appendChild(w);
            });
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            const w = document.createElement('span');
            w.className = 'word';
            w.appendChild(node.cloneNode(true));
            frag.appendChild(w);
        }
    });
    el.innerHTML = '';
    el.appendChild(frag);
    return el.querySelectorAll('.word');
}

// Cursore personalizzato + alone luminoso
function initCursor() {
    const dot = $('.cursor-dot');
    const ring = $('.cursor-ring');
    const glow = $('.cursor-glow');
    document.body.classList.add('using-cursor');

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
    const dx = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3' });
    const dy = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3' });
    const rx = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3' });
    const ry = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3' });
    const gx = gsap.quickTo(glow, 'x', { duration: 0.5, ease: 'power3' });
    const gy = gsap.quickTo(glow, 'y', { duration: 0.5, ease: 'power3' });

    let shown = false;
    window.addEventListener('pointermove', (e) => {
        if (!shown) { glow.style.opacity = '1'; shown = true; }
        dx(e.clientX); dy(e.clientY);
        rx(e.clientX); ry(e.clientY);
        gx(e.clientX); gy(e.clientY);
    }, { passive: true });

    $$('a, button, [data-cursor], [data-tilt]').forEach((el) => {
        el.addEventListener('pointerenter', () => ring.classList.add('is-hover'));
        el.addEventListener('pointerleave', () => ring.classList.remove('is-hover'));
    });
}

// Inclinazione 3D + spotlight delle card
function initTilt() {
    $$('[data-tilt]').forEach((card) => {
        const strength = 9;
        card.addEventListener('pointermove', (e) => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            card.style.setProperty('--mx', `${px * 100}%`);
            card.style.setProperty('--my', `${py * 100}%`);
            gsap.to(card, {
                rotateY: (px - 0.5) * strength * 2,
                rotateX: -(py - 0.5) * strength * 2,
                transformPerspective: 900,
                duration: 0.4, ease: 'power2.out',
            });
        });
        card.addEventListener('pointerleave', () => {
            gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power3.out' });
        });
    });
}

// Bottoni magnetici
function initMagnetic() {
    $$('[data-magnetic]').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
            const r = el.getBoundingClientRect();
            const x = e.clientX - (r.left + r.width / 2);
            const y = e.clientY - (r.top + r.height / 2);
            gsap.to(el, { x: x * 0.35, y: y * 0.35, duration: 0.4, ease: 'power3.out' });
        });
        el.addEventListener('pointerleave', () => {
            gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
        });
    });
}
