  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  // ── Loading ──
  window.addEventListener('load', () => {
    gsap.to('#loading', { opacity: 0, duration: .5, onComplete: () => { document.getElementById('loading').classList.add('hide'); } });
    initHero();
    ScrollTrigger.refresh();
  });

  // ── Header scroll ──
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveNav();
  });

  function updateActiveNav() {
    const ids = ['hero','counter','services','portfolio','resume','tools','contact'];
    let cur = 'hero';
    ids.forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 100) cur = id; });
    document.querySelectorAll('.header-nav a').forEach(a => {
      const href = a.getAttribute('href');
      a.classList.toggle('active', href === '#' + cur || (href === '#hero' && cur === 'hero'));
    });
  }

  // ── Mobile menu ──
  const toggle = document.getElementById('menuToggle');
  const nav    = document.getElementById('headerNav');
  toggle.addEventListener('click', () => { toggle.classList.toggle('open'); nav.classList.toggle('open'); });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { toggle.classList.remove('open'); nav.classList.remove('open'); }));

  // ── Smooth scroll ──
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); gsap.to(window, { duration: 1, scrollTo: { y: t, offsetY: 80 }, ease: 'power2.inOut' }); }
    });
  });
  ['scrollDownBtn','scrollDownTxt'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => gsap.to(window, { duration: 1, scrollTo: { y: '#marquee', offsetY: 0 }, ease: 'power2.inOut' }));
  });

  // ── Hero timeline ──
  function initHero() {
    // set initial positions BEFORE timeline starts
    gsap.set('.hero-greeting,.hero-title,.hero-desc,.hero-btn', { opacity: 0, y: 30 });
    gsap.set('.hero-image-wrap', { opacity: 0, x: 40 });
    gsap.timeline()
      .to('.hero-greeting',  { opacity: 1, y: 0, duration: .8, ease: 'power2.out' })
      .to('.hero-title',     { opacity: 1, y: 0, duration: .8, ease: 'power2.out' }, '-=.5')
      .to('.hero-desc',      { opacity: 1, y: 0, duration: .7, ease: 'power2.out' }, '-=.4')
      .to('.hero-btn',       { opacity: 1, y: 0, duration: .6, ease: 'power2.out' }, '-=.3')
      .to('.hero-image-wrap',{ opacity: 1, x: 0, duration: 1,  ease: 'power2.out' }, '-=.8');
  }

  // ── Scroll fade-up ──
  document.querySelectorAll('.gsap-fade').forEach(el => {
    gsap.fromTo(el,
      { y: 50, opacity: 0 },
      { scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        y: 0, opacity: 1, duration: .8, ease: 'power2.out' }
    );
  });

  // ── Counter ──
  document.querySelectorAll('.counter-num').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const dec    = target % 1 !== 0;
    ScrollTrigger.create({
      trigger: el, start: 'top 82%', once: true,
      onEnter: () => {
        const obj = { val: 0 };
        gsap.to(obj, { val: target, duration: 2, ease: 'power2.out',
          onUpdate() { el.textContent = (dec ? obj.val.toFixed(1) : Math.floor(obj.val)) + suffix; },
          onComplete() { el.textContent = (dec ? target.toFixed(1) : target) + suffix; }
        });
      }
    });
  });

  // ── Services accordion ──
  document.querySelectorAll('.svc-item:not(.active) .svc-body').forEach(b => b.style.maxHeight = '0');
  document.querySelectorAll('.svc-hrow').forEach(row => {
    row.addEventListener('click', () => {
      const item = row.closest('.svc-item');
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.svc-item').forEach(i => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });

  // ── Portfolio slider ──
  let pIdx = 0;
  const track = document.getElementById('portfolioTrack');
  const dots  = document.querySelectorAll('.pdot');

  function slidesPerView() {
    return window.innerWidth > 992 ? 3 : window.innerWidth > 640 ? 2 : 1;
  }
  function slideGap() { return 20; }
  function slideW() {
    const slides = track.querySelectorAll('.portfolio-slide');
    return slides[0] ? slides[0].offsetWidth + slideGap() : 0;
  }
  function goTo(i) {
    const total = track.querySelectorAll('.portfolio-slide').length;
    const max   = total - slidesPerView();
    pIdx = Math.max(0, Math.min(i, max));
    gsap.to(track, { x: -pIdx * slideW(), duration: .6, ease: 'power2.out' });
    dots.forEach((d, j) => d.classList.toggle('active', j === pIdx));
  }
  dots.forEach(d => d.addEventListener('click', () => goTo(+d.dataset.i)));
  setInterval(() => {
    const total = track.querySelectorAll('.portfolio-slide').length;
    const max   = total - slidesPerView();
    goTo(pIdx >= max ? 0 : pIdx + 1);
  }, 4500);
  window.addEventListener('resize', () => goTo(0));

  // Animate portfolio slides on scroll
  gsap.fromTo(track.querySelectorAll('.portfolio-slide'),
    { y: 50, opacity: 0 },
    { scrollTrigger: { trigger: track, start: 'top 85%', once: true },
      y: 0, opacity: 1, duration: .6, stagger: .12, ease: 'power2.out' }
  );

  // ── Resume tabs ──
  document.querySelectorAll('.rtab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.rtab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.rpanel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById('panel-' + tab.dataset.panel);
      if (panel) {
        panel.classList.add('active');
        gsap.from(panel.querySelectorAll('.resume-item'), { y: 20, opacity: 0, duration: .4, stagger: .08, ease: 'power2.out' });
      }
    });
  });

  // ── Tool bars ──
  document.querySelectorAll('.tool-fill').forEach(bar => {
    ScrollTrigger.create({
      trigger: bar, start: 'top 88%', once: true,
      onEnter: () => gsap.to(bar, { width: bar.dataset.w + '%', duration: 1.5, ease: 'power2.out' })
    });
  });

  // ── Contact form ──
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const btn = e.target.querySelector('[type=submit]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
    btn.style.background = 'linear-gradient(90deg,#22c55e,#16a34a)';
    setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; e.target.reset(); }, 3000);
  });
