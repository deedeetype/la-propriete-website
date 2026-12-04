/* ─── app.js — La Propriété V3 ─── */

/* ═══════════════════════════════════════════════════
   0. HELPERS
═══════════════════════════════════════════════════ */
const qs = s => document.querySelector(s);
const qsa = s => document.querySelectorAll(s);
const isMobile = () => window.innerWidth < 768;

/* ═══════════════════════════════════════════════════
   1. LOADER
═══════════════════════════════════════════════════ */
(function initLoader() {
  const loader = qs('#loader');
  const fill   = qs('#loaderFill');
  let  pct = 0;

  const tick = setInterval(() => {
    pct += Math.random() * 18 + 4;
    if (pct >= 100) { pct = 100; clearInterval(tick); }
    fill.style.width = pct + '%';
    if (pct === 100) {
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('loading');
        startHeroAnimation();
      }, 400);
    }
  }, 60);
})();

/* ═══════════════════════════════════════════════════
   2. GSAP — enregistrement ScrollTrigger
═══════════════════════════════════════════════════ */
gsap.registerPlugin(ScrollTrigger);

/* ═══════════════════════════════════════════════════
   3. CUSTOM CURSOR
═══════════════════════════════════════════════════ */
(function initCursor() {
  if (isMobile()) return;
  const c  = qs('#cursor');
  const cf = qs('#cursorFollower');
  let mx = 0, my = 0, fx = 0, fy = 0;

  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    gsap.set(c, { x: mx, y: my });
  });

  // Follower lag
  (function followLoop() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    gsap.set(cf, { x: fx, y: fy });
    requestAnimationFrame(followLoop);
  })();
})();

/* ═══════════════════════════════════════════════════
   4. NAV — sticky + scroll behaviour
═══════════════════════════════════════════════════ */
(function initNav() {
  const nav = qs('#nav');
  ScrollTrigger.create({
    start: 'top -60',
    onEnter:  () => nav.classList.add('scrolled'),
    onLeaveBack: () => nav.classList.remove('scrolled'),
  });

  // Mobile menu
  const burger = qs('#navBurger');
  const menu   = qs('#mobileMenu');
  let   open   = false;

  burger.addEventListener('click', () => {
    open = !open;
    menu.classList.toggle('open', open);
    // Animate burger spans
    const spans = burger.querySelectorAll('span');
    if (open) {
      gsap.to(spans[0], { rotation: 45, y: 6.5, duration: .3, ease: 'power2.out' });
      gsap.to(spans[1], { rotation: -45, y: -6.5, duration: .3, ease: 'power2.out' });
    } else {
      gsap.to(spans, { rotation: 0, y: 0, duration: .3, ease: 'power2.out' });
    }
  });

  qsa('.mm-link').forEach(l => l.addEventListener('click', () => {
    open = false;
    menu.classList.remove('open');
    const spans = burger.querySelectorAll('span');
    gsap.to(spans, { rotation: 0, y: 0, duration: .3 });
  }));
})();

/* ═══════════════════════════════════════════════════
   5. MARQUEE — velocité pilotée par scroll
═══════════════════════════════════════════════════ */
(function initMarquee() {
  const track = qs('#marqueeTrack');
  if (!track) return;
  let x = 0;
  const speed = 0.6;
  const totalW = track.scrollWidth / 2;

  gsap.ticker.add(() => {
    x -= speed;
    if (Math.abs(x) >= totalW) x = 0;
    track.style.transform = `translateX(${x}px)`;
  });
})();

/* ═══════════════════════════════════════════════════
   6. HERO — animation d'entrée (appelée après loader)
═══════════════════════════════════════════════════ */
function startHeroAnimation() {
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

  // Words slide up
  const words = qsa('.hero-title .word');
  tl.to(words, {
    y: 0, duration: 1.1, stagger: 0.08,
  }, 0);

  // Eyebrow + sub + actions
  tl.to(qs('.hero-eyebrow'),
    { opacity: 1, y: 0, duration: 0.8 }, 0.3);
  tl.to(qs('.hero-sub'),
    { opacity: 1, y: 0, duration: 0.8 }, 0.5);
  tl.to(qs('.hero-actions'),
    { opacity: 1, y: 0, duration: 0.8 }, 0.65);

  // Floats
  gsap.from(qsa('.hero-float'), {
    opacity: 0, scale: 0.8, stagger: 0.15, duration: 1, delay: 0.8, ease: 'back.out(1.4)',
  });
  gsap.from(qsa('.hero-stat'), {
    opacity: 0, x: 30, stagger: 0.12, duration: 1, delay: 1, ease: 'power3.out',
  });
}

/* ═══════════════════════════════════════════════════
   7. PARALLAX — hero background + interludes + contact
═══════════════════════════════════════════════════ */
(function initParallax() {
  if (isMobile()) return;

  // Hero bg
  const heroBg = qs('.hero-layer-bg');
  if (heroBg) {
    gsap.to(heroBg, {
      yPercent: 25,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });
  }

  // Hero floating elements
  qsa('[data-parallax-speed]').forEach(el => {
    const speed = parseFloat(el.dataset.parallaxSpeed);
    gsap.to(el, {
      yPercent: speed * 60,
      ease: 'none',
      scrollTrigger: {
        trigger: el.closest('section') || el.parentElement,
        start: 'top bottom', end: 'bottom top', scrub: true,
      },
    });
  });

  // Interlude images
  qsa('.pi-img').forEach(img => {
    gsap.to(img, {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: img.closest('.parallax-interlude'),
        start: 'top bottom', end: 'bottom top', scrub: true,
      },
    });
  });

  // Contact left bg
  const cLeftImg = qs('.contact-left-img');
  if (cLeftImg) {
    gsap.to(cLeftImg, {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.contact-left',
        start: 'top bottom', end: 'bottom top', scrub: true,
      },
    });
  }
})();

/* ═══════════════════════════════════════════════════
   8. SCROLL REVEALS — fade-up + clip-up
═══════════════════════════════════════════════════ */
(function initScrollReveals() {
  qsa('[data-reveal]').forEach(el => {
    const delay = parseFloat(el.dataset.delay || 0);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => {
        setTimeout(() => el.classList.add('revealed'), delay * 1000);
      },
    });
  });
})();

/* ═══════════════════════════════════════════════════
   9. SPLIT CHARS — Cormorant Garamond cinématique
═══════════════════════════════════════════════════ */
(function initSplitChars() {
  qsa('[data-split-chars]').forEach(el => {
    // Wrap each char
    const html = el.innerHTML;
    el.innerHTML = '';
    // Split preserving tags
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;
    el.querySelectorAll; // noop

    function wrapTextNodes(node) {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.textContent.split('').forEach(ch => {
          if (ch === '\n' || ch === ' ') {
            frag.appendChild(document.createTextNode(ch));
          } else {
            const s = document.createElement('span');
            s.className = 'char';
            s.textContent = ch;
            s.style.display = 'inline-block';
            s.style.willChange = 'transform,opacity';
            frag.appendChild(s);
          }
        });
        node.replaceWith(frag);
      } else if (node.nodeType === 1) {
        [...node.childNodes].forEach(wrapTextNodes);
      }
    }

    el.innerHTML = html;
    [...el.childNodes].forEach(wrapTextNodes);

    const chars = el.querySelectorAll('.char');
    gsap.set(chars, { opacity: 0, y: 30 });

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(chars, {
          opacity: 1, y: 0,
          duration: 0.7, stagger: 0.025, ease: 'power3.out',
        });
      },
    });
  });
})();

/* ═══════════════════════════════════════════════════
   10. GALERIE — wipe reveal cinématique
═══════════════════════════════════════════════════ */
(function initGalerieWipe() {
  qsa('.gal-item').forEach(item => {
    const wipe = item.querySelector('.gal-wipe');
    if (!wipe) return;
    const dir  = item.dataset.reveal;
    const delay = parseFloat(item.dataset.delay || 0);
    const originX = dir === 'wipe-right' ? 'left' : 'right';

    gsap.set(wipe, { scaleX: 1, transformOrigin: originX });

    ScrollTrigger.create({
      trigger: item,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(wipe, {
          scaleX: 0, duration: 0.9, delay,
          ease: 'power4.inOut',
        });
      },
    });
  });
})();

/* ═══════════════════════════════════════════════════
   11. COUNTERS — animés quand visibles
═══════════════════════════════════════════════════ */
(function initCounters() {
  qsa('[data-counter]').forEach(el => {
    const target = parseInt(el.dataset.counter);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target, duration: 1.8, ease: 'power2.out',
          onUpdate: function() {
            el.textContent = Math.round(this.targets()[0].val);
          },
        });
      },
    });
  });
})();

/* ═══════════════════════════════════════════════════
   12. PROCESSUS — ligne de progression
═══════════════════════════════════════════════════ */
(function initProcessLine() {
  const lineFill = qs('#processLineFill');
  if (!lineFill) return;
  ScrollTrigger.create({
    trigger: '.process-track',
    start: 'top 70%',
    end: 'bottom 60%',
    scrub: .6,
    onUpdate: self => {
      lineFill.style.width = (self.progress * 100) + '%';
    },
  });
})();

/* ═══════════════════════════════════════════════════
   13. SERVICE CARDS — hover 3D tilt
═══════════════════════════════════════════════════ */
(function initCardTilt() {
  if (isMobile()) return;
  qsa('.svc-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width  - 0.5) * 10;
      const y = ((e.clientY - r.top)  / r.height - 0.5) * -8;
      gsap.to(card, { rotateY: x, rotateX: y, duration: .4, ease: 'power2.out', transformPerspective: 800 });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateY: 0, rotateX: 0, duration: .6, ease: 'power2.out' });
    });
  });
})();

/* ═══════════════════════════════════════════════════
   14. MAGNETIC BUTTONS
═══════════════════════════════════════════════════ */
(function initMagnetic() {
  if (isMobile()) return;
  qsa('[data-magnetic]').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width  / 2) * 0.3;
      const y = (e.clientY - r.top  - r.height / 2) * 0.3;
      gsap.to(el, { x, y, duration: .4, ease: 'power2.out' });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.5)' });
    });
  });
})();

/* ═══════════════════════════════════════════════════
   15. SMOOTH SCROLL (natif + offset nav)
═══════════════════════════════════════════════════ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = 72;
      const y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
})();

/* ═══════════════════════════════════════════════════
   16. CONTACT FORM
═══════════════════════════════════════════════════ */
(function initForm() {
  // Service selector
  qsa('.csvc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      qsa('.csvc-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Submit
  const form = qs('#contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    const textSpan = btn.querySelector('.btn-text');

    // Animate btn
    gsap.to(btn, { scale: 0.97, duration: .15, yoyo: true, repeat: 1 });
    textSpan.textContent = '✓ Envoyé !';
    btn.style.pointerEvents = 'none';

    setTimeout(() => {
      textSpan.textContent = 'Envoyer ma demande';
      btn.style.pointerEvents = '';
      form.reset();
      qsa('.csvc-btn').forEach(b => b.classList.remove('active'));
    }, 3000);
  });
})();

/* ═══════════════════════════════════════════════════
   17. SECTION FADE-IN via IntersectionObserver (fallback)
═══════════════════════════════════════════════════ */
(function initIO() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('in-view');
    });
  }, { threshold: 0.08 });

  qsa('.num-item, .pstep, .temo-card').forEach(el => obs.observe(el));
})();

/* ═══════════════════════════════════════════════════
   18. YEAR
═══════════════════════════════════════════════════ */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ═══════════════════════════════════════════════════
   19. SCROLL PROGRESS BAR (subtile, top de page)
═══════════════════════════════════════════════════ */
(function initProgressBar() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position:fixed;top:0;left:0;height:2px;width:0%;
    background:var(--gold);z-index:9000;pointer-events:none;
    transition:width .05s linear;
  `;
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    bar.style.width = Math.min(pct, 100) + '%';
  });
})();
