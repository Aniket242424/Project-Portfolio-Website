// ===== Year in footer =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Sticky nav shadow on scroll =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== Mobile menu toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const open = navToggle.classList.toggle('open');
  navLinks.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = window.matchMedia('(hover: none)').matches;

// ===== Projects marquee: clone the track for a seamless loop (desktop only) =====
const marquee = document.getElementById('projectsMarquee');
if (marquee && !prefersReduced && !isTouch) {
  const track = marquee.querySelector('.marquee__track');
  track.querySelectorAll('.project').forEach(card => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('a').forEach(a => a.setAttribute('tabindex', '-1'));
    track.appendChild(clone);
  });
  marquee.classList.add('marquee--ready');
}

// ===== Reveal-on-scroll (spring + CSS-var stagger) =====
const revealEls = document.querySelectorAll(
  '.about, .service-card, .skill-card, .tl-item, .marquee, .contact__inner, .section__title'
);
revealEls.forEach(el => el.classList.add('reveal'));

// Give grid items a per-group index so they cascade (singletons stay at 0).
const STAGGER_GROUPS = ['service-card', 'skill-card', 'tl-item'];
const groupCounters = {};
revealEls.forEach(el => {
  const grp = STAGGER_GROUPS.find(c => el.classList.contains(c));
  if (grp) {
    groupCounters[grp] = groupCounters[grp] || 0;
    el.style.setProperty('--i', groupCounters[grp]++ % 6);
  } else {
    el.style.setProperty('--i', 0);
  }
});

const revealNow = el => el.classList.add('visible');
if (prefersReduced || !('IntersectionObserver' in window)) {
  revealEls.forEach(revealNow);
} else {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { revealNow(entry.target); obs.unobserve(entry.target); }
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  revealEls.forEach(el => observer.observe(el));
  // Safety net: content must NEVER stay hidden if the observer misfires.
  setTimeout(() => revealEls.forEach(revealNow), 1800);
}

// ===== Project card cursor-follow spotlight =====
// Writes --spot-x / --spot-y so .project::after radial-gradient tracks the cursor.
// Skipped under reduced-motion and on touch/coarse pointers.
if (!prefersReduced && !window.matchMedia('(hover: none)').matches) {
  document.querySelectorAll('.project').forEach(card => {
    let raf = null, lastE = null;
    card.addEventListener('pointermove', (e) => {
      lastE = e;
      if (raf) return;                       // coalesce events: one paint per frame
      raf = requestAnimationFrame(() => {
        raf = null;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', ((lastE.clientX - r.left) / r.width) * 100 + '%');
        card.style.setProperty('--spot-y', ((lastE.clientY - r.top) / r.height) * 100 + '%');
      });
    });
    card.addEventListener('pointerleave', () => {
      if (raf) { cancelAnimationFrame(raf); raf = null; }
      card.style.setProperty('--spot-x', '50%');
      card.style.setProperty('--spot-y', '-20%');
    });
  });
}

// ===== Active nav link highlight =====
const sections = document.querySelectorAll('section[id]');
const navAnchors = navLinks.querySelectorAll('a');
const spy = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });   // activates whichever section crosses viewport center (works for tall sections)
sections.forEach(s => spy.observe(s));
