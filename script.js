// Typed title effect
const titles = [
  "Consultante Business & IA",
  "Développement Commercial BtoB",
  "Solutions IA pour les professionnels",
  "Marketing · Stratégie · Croissance"
];
let ti = 0, ci = 0, deleting = false;
const el = document.getElementById('typed-title');

function type() {
  const current = titles[ti];
  if (!deleting) {
    el.textContent = current.slice(0, ++ci);
    if (ci === current.length) { deleting = true; setTimeout(type, 2000); return; }
  } else {
    el.textContent = current.slice(0, --ci);
    if (ci === 0) { deleting = false; ti = (ti + 1) % titles.length; }
  }
  setTimeout(type, deleting ? 40 : 70);
}
type();

// Intersection Observer for animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate language bars
      entry.target.querySelectorAll('.bar').forEach(bar => bar.classList.add('animated'));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('[data-aos], .edu-card, .skills-block, .voyage-card, .service-card, .passion-card, .ia-card, .ia-header, .ia-cta').forEach(el => observer.observe(el));

// Modals
const backdrop = document.getElementById('modal-backdrop');

document.querySelectorAll('.value-item[data-modal]').forEach(item => {
  item.addEventListener('click', () => {
    const id = 'modal-' + item.dataset.modal;
    document.getElementById(id)?.classList.add('active');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

function closeModal() {
  document.querySelectorAll('.modal.active').forEach(m => m.classList.remove('active'));
  backdrop.classList.remove('active');
  document.body.style.overflow = '';
}

backdrop.addEventListener('click', closeModal);
document.querySelectorAll('.modal-close').forEach(btn => btn.addEventListener('click', closeModal));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Burger menu
const burger = document.getElementById('burger');
const navMenu = document.getElementById('nav-menu');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// Fermer le menu quand on clique sur un lien
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

// Formulaire de contact
const form = document.getElementById('contact-form');
const successMsg = document.getElementById('form-success');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  fetch(form.action, {
    method: 'POST',
    body: data,
    headers: { 'Accept': 'application/json' }
  }).then(r => {
    if (r.ok) {
      form.reset();
      successMsg.classList.add('show');
      setTimeout(() => successMsg.classList.remove('show'), 5000);
    }
  }).catch(() => {
    // Fallback : ouvrir le client mail
    const name = data.get('name'), email = data.get('email');
    const sujet = data.get('sujet'), msg = data.get('message');
    window.location.href = `mailto:cand.g25@hotmail.fr?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(`De: ${name} (${email})\n\n${msg}`)}`;
  });
});

// Compteurs animés
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add('visible');
    const target = +el.querySelector('.stat-number').dataset.target;
    const numEl = el.querySelector('.stat-number');
    let start = 0;
    const duration = 1400;
    const step = timestamp => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      numEl.textContent = Math.floor(ease * target);
      if (progress < 1) requestAnimationFrame(step);
      else numEl.textContent = target;
    };
    requestAnimationFrame(step);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.4 });

document.querySelectorAll('.stat-item').forEach(el => counterObserver.observe(el));

// Bouton retour en haut
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 400);
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Active nav on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
});
