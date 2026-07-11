document.addEventListener('DOMContentLoaded', () => {

  /* ---------- build compass tick marks ---------- */
  const ticksGroup = document.querySelector('.compass-ticks');
  if (ticksGroup) {
    const cx = 100, cy = 100, rOuter = 94, rInner = 86;
    for (let i = 0; i < 36; i++) {
      const angle = (i * 10) * Math.PI / 180;
      const isMajor = i % 3 === 0;
      const rStart = isMajor ? rInner - 6 : rInner;
      const x1 = cx + rStart * Math.sin(angle);
      const y1 = cy - rStart * Math.cos(angle);
      const x2 = cx + rOuter * Math.sin(angle);
      const y2 = cy - rOuter * Math.cos(angle);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', x1.toFixed(2));
      line.setAttribute('y1', y1.toFixed(2));
      line.setAttribute('x2', x2.toFixed(2));
      line.setAttribute('y2', y2.toFixed(2));
      line.setAttribute('stroke', 'currentColor');
      line.setAttribute('stroke-width', isMajor ? '1.4' : '0.7');
      line.style.color = 'var(--ink)';
      line.style.opacity = isMajor ? '0.35' : '0.18';
      ticksGroup.appendChild(line);
    }
  }

  /* ---------- nav: scrolled state + mobile toggle ---------- */
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav-links');

  navToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ---------- scroll progress bar + nav border ---------- */
  const progressFill = document.getElementById('progressFill');
  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressFill) progressFill.style.width = pct + '%';
    nav?.classList.toggle('scrolled', scrollTop > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- generic reveal-on-scroll ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  /* stagger hero lines a touch */
  document.querySelectorAll('.hero [data-reveal]').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.09}s`;
    revealObserver.observe(el);
  });

  /* ---------- timeline fill ---------- */
  const timelineSection = document.querySelector('.timeline-section');
  const timelineFill = document.getElementById('timelineFill');
  if (timelineSection && timelineFill) {
    const tlObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          timelineFill.style.height = '100%';
          tlObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    tlObserver.observe(timelineSection);
  }

  /* ---------- animated skill bars ---------- */
  const skillBars = document.querySelectorAll('.skill-bar');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const level = bar.getAttribute('data-level') || '0';
        const fill = bar.querySelector('.skill-bar-fill');
        requestAnimationFrame(() => {
          if (fill) fill.style.width = level + '%';
        });
        skillObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.4 });
  skillBars.forEach(bar => skillObserver.observe(bar));

  /* ---------- certificate stamps ---------- */
  const certCards = document.querySelectorAll('.cert-card');
  const certObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('is-visible'), idx * 120);
        certObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });
  certCards.forEach(card => certObserver.observe(card));

  /* ---------- smooth-scroll active link highlight (optional nicety) ---------- */
  const sections = document.querySelectorAll('main section[id], .hero[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--ink)' : '';
        });
      }
    });
  }, { threshold: 0.5 });
  sections.forEach(s => sectionObserver.observe(s));

});
