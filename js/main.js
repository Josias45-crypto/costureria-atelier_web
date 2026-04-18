/* ═══════════════════════════════════════════════════════════════
   ATELIER FIORELLA — JAVASCRIPT PRINCIPAL
   Animaciones, interacciones y efectos visuales
════════════════════════════════════════════════════════════════ */

'use strict';

// ─── LOADER ───────────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 1800);
});

// ─── CURSOR PERSONALIZADO ─────────────────────────────────────
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

if (cursor && follower && window.innerWidth > 768) {
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  const animFollower = () => {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animFollower);
  };
  animFollower();
}

// ─── NAVBAR SCROLL ────────────────────────────────────────────
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (navbar) navbar.classList.toggle('scrolled', scrollY > 60);
  if (backToTop) backToTop.classList.toggle('show', scrollY > 400);
}, { passive: true });

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ─── HAMBURGER MENU ───────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const isOpen = navLinks.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    // Animación hamburger → X
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(4px, -4px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Cerrar al hacer click en enlace
  navLinks.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
}

// ─── SCROLL REVEAL ────────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .service-card, .gallery__item, .process__step');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ─── ESTADÍSTICAS ANIMADAS (contador) ─────────────────────────
const statNums = document.querySelectorAll('.hero__stat-num');

const animateCounter = (el) => {
  const raw    = el.textContent.replace(/[^0-9]/g, '');
  const prefix = el.textContent.replace(/[0-9]/g, '').split('').find(c => c === '+') || '';
  const suffix = el.textContent.replace(/[0-9+]/g, '');
  const target = parseInt(raw, 10);
  if (isNaN(target)) return;

  let current = 0;
  const duration = 2000;
  const step = target / (duration / 16);

  const tick = () => {
    current = Math.min(current + step, target);
    el.textContent = prefix + Math.round(current) + suffix;
    if (current < target) requestAnimationFrame(tick);
  };
  tick();
};

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => statsObserver.observe(el));

// ─── TESTIMONIOS SLIDER ───────────────────────────────────────
const track = document.getElementById('testimonialsTrack');
const dots  = document.querySelectorAll('.dot');
let currentSlide = 0;
let autoSlide;

window.goToTestimonial = (index) => {
  currentSlide = index;
  const testimonials = track.querySelectorAll('.testimonial');
  const offset = -(index * (100 / testimonials.length));
  track.style.transform = `translateX(${index * -100}%)`;
  dots.forEach((d, i) => d.classList.toggle('dot--active', i === index));
};

if (track) {
  const testimonials = track.querySelectorAll('.testimonial');
  track.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

  autoSlide = setInterval(() => {
    const next = (currentSlide + 1) % testimonials.length;
    goToTestimonial(next);
  }, 5000);

  // Touch/Swipe
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      const testimonials = track.querySelectorAll('.testimonial');
      const next = diff > 0
        ? Math.min(currentSlide + 1, testimonials.length - 1)
        : Math.max(currentSlide - 1, 0);
      goToTestimonial(next);
      clearInterval(autoSlide);
    }
  }, { passive: true });
}

// ─── FORMULARIO ───────────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const btnText = btn.querySelector('span');
    
    // Validación básica
    const required = contactForm.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = '#c0392b';
        field.addEventListener('input', () => {
          field.style.borderColor = '';
        }, { once: true });
      }
    });
    if (!valid) return;

    // Simular envío
    btnText.textContent = 'Enviando...';
    btn.disabled = true;
    btn.style.opacity = '0.7';

    await new Promise(r => setTimeout(r, 1800));

    contactForm.reset();
    btn.disabled = false;
    btn.style.opacity = '';
    btnText.textContent = 'Enviar mensaje';

    if (formSuccess) {
      formSuccess.classList.add('show');
      setTimeout(() => formSuccess.classList.remove('show'), 5000);
    }
  });
}

// ─── PARALLAX SUTIL EN HERO ───────────────────────────────────
const heroImg = document.querySelector('.hero__img');
if (heroImg && window.innerWidth > 768) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroImg.style.transform = `scale(1.08) translateY(${scrollY * 0.18}px)`;
    }
  }, { passive: true });
}

// ─── SMOOTH SCROLL PARA ANCLAS INTERNAS ──────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  });
});

// ─── ACTIVE LINK EN SCROLL ────────────────────────────────────
const sections  = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav__link:not(.nav__link--cta)');

const activeLinkObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinkEls.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}` ? 'var(--gold)' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => activeLinkObserver.observe(s));

// ─── LOG ──────────────────────────────────────────────────────
console.log('%c Atelier Fiorella 🪡 ', 'background:#C9A96E;color:#1A1209;font-size:14px;padding:8px 16px;font-weight:bold;');
console.log('%c Desarrollado con ❤️ por TuEmpresa Software', 'color:#C9A96E;font-size:12px;');
