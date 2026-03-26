/* ============================================================
   MAIN.JS — Social Growth Presentation Logic
   Uses GSAP + ScrollTrigger for all scroll-driven animations
   ============================================================ */

'use strict';

/* ── Wait for DOM + GSAP ── */
document.addEventListener('DOMContentLoaded', async () => {
  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger);

  // Initialize shared utilities
  const Core = window.SocialGrowthCore;
  Core.initProgressBar();
  Core.initNav();
  Core.initVideoAutoplay();
  Core.initVideoHover();

  // Load data and populate
  try {
    const res = await fetch('/data/social-growth.json');
    const data = await res.json();
    populatePage(data);

    // Init after data populated
    Core.initCounters(gsap);
    Core.initStaggerFade(gsap);
    Core.initGrowthChart(data.chartData);
    initScrollAnimations();
    initPinnedSections();

  } catch(err) {
    console.warn('Data load failed, using static fallback:', err);
    initScrollAnimations();
    initPinnedSections();
    Core.initCounters(gsap);
    Core.initStaggerFade(gsap);
  }
});

/* ─── Populate dynamic content from JSON ─── */
function populatePage(data) {

  // KPI counters
  const kpiWrap = document.getElementById('kpi-grid');
  if (kpiWrap) {
    kpiWrap.innerHTML = data.stats.map(s => `
      <div class="kpi-item">
        <span class="kpi-value"
              data-counter="${s.value}"
              data-prefix="${s.prefix}"
              data-suffix="${s.suffix}">0</span>
        <p class="kpi-label">${s.label}</p>
      </div>
    `).join('');
  }

  // Problems
  const problemsWrap = document.getElementById('problems-grid');
  if (problemsWrap) {
    problemsWrap.innerHTML = data.problems.map(p => `
      <div class="problem-card fade-in">
        <span class="card-icon">${p.icon}</span>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-desc">${p.desc}</p>
      </div>
    `).join('');
  }

  // Opportunities
  const oppWrap = document.getElementById('opportunity-grid');
  if (oppWrap) {
    oppWrap.innerHTML = data.opportunities.map(o => `
      <div class="opportunity-stat fade-in">
        <span class="opportunity-number">${o.stat}</span>
        <p class="opportunity-label">${o.label}</p>
      </div>
    `).join('');
  }

  // Credentials
  const credWrap = document.getElementById('credentials-grid');
  if (credWrap) {
    credWrap.innerHTML = data.credentials.map(c => `
      <div class="credential-item fade-in">
        <div class="credential-icon">${c.icon}</div>
        <div class="credential-content">
          <h3 class="credential-title">${c.title}</h3>
          <p class="credential-desc">${c.desc}</p>
        </div>
      </div>
    `).join('');
  }

  // Cases
  const casesWrap = document.getElementById('cases-grid');
  if (casesWrap) {
    casesWrap.innerHTML = data.cases.map(c => `
      <div class="case-card fade-in">
        <div class="case-metric">${c.metric}</div>
        <div class="case-metric-label">${c.metricLabel}</div>
        <h3 class="case-name">${c.name}</h3>
        <span class="case-niche">${c.niche}</span>
        <p class="case-result">${c.result}</p>
        <div style="margin-top:1rem;">
          <span class="platform-tag">📱 ${c.platform}</span>
        </div>
      </div>
    `).join('');
  }

  // Errors
  const errorsWrap = document.getElementById('errors-list');
  if (errorsWrap) {
    errorsWrap.innerHTML = data.errors.map(e => `
      <div class="error-item">${e}</div>
    `).join('');
  }

  // System steps
  const systemWrap = document.getElementById('system-steps');
  if (systemWrap) {
    systemWrap.innerHTML = data.system.map(s => `
      <div class="step-item fade-in">
        <span class="step-num">${s.step}</span>
        <div>
          <h3 class="step-title">${s.title}</h3>
          <p class="step-desc">${s.desc}</p>
        </div>
      </div>
    `).join('');
  }

  // Program modules
  const modulesWrap = document.getElementById('modules-grid');
  if (modulesWrap) {
    modulesWrap.innerHTML = data.programModules.map(m => `
      <div class="module-card fade-in">
        <div class="module-num">MÓDULO ${m.num}</div>
        <h3 class="module-title">${m.title}</h3>
        <div class="module-items">
          ${m.items.map(i => `<div class="module-item">${i}</div>`).join('')}
        </div>
      </div>
    `).join('');
  }

  // For who
  const forWhoWrap = document.getElementById('forwho-grid');
  if (forWhoWrap) {
    forWhoWrap.innerHTML = data.forWho.map(f => `
      <div class="forwho-card fade-in">
        <span class="forwho-icon">${f.icon}</span>
        <h3 class="forwho-role">${f.role}</h3>
        <p class="forwho-desc">${f.desc}</p>
      </div>
    `).join('');
  }

  // Benefits
  const benefitsWrap = document.getElementById('benefits-list');
  if (benefitsWrap) {
    benefitsWrap.innerHTML = data.benefits.map(b => `
      <div class="checklist-item">${b}</div>
    `).join('');
  }

  // Re-init fade-ins after DOM populate
  window.SocialGrowthCore.initFadeIns();
}

/* ─── Scroll Animations ─── */
function initScrollAnimations() {

  // Hero entrance
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  heroTl
    .from('.hero__eyebrow', { opacity: 0, y: 20, duration: 0.8 }, 0.3)
    .from('.hero__title', { opacity: 0, y: 50, duration: 1 }, 0.5)
    .from('.hero__subtitle', { opacity: 0, y: 30, duration: 0.8 }, 0.9)
    .from('.hero__ctas', { opacity: 0, y: 20, duration: 0.7 }, 1.1)
    .from('.hero__scroll-hint', { opacity: 0, duration: 0.6 }, 1.5);

  // Section titles animate in
  gsap.utils.toArray('.section-title').forEach(el => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      opacity: 0, y: 40, duration: 0.9, ease: 'power3.out'
    });
  });

  // Section labels
  gsap.utils.toArray('.section-label').forEach(el => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      opacity: 0, x: -20, duration: 0.6, ease: 'power2.out'
    });
  });

  // Section subtitles
  gsap.utils.toArray('.section-subtitle').forEach(el => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      opacity: 0, y: 20, duration: 0.8, delay: 0.2, ease: 'power2.out'
    });
  });

  // Section dividers
  gsap.utils.toArray('.section-divider').forEach(el => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      scaleX: 0, transformOrigin: 'left', duration: 0.6, ease: 'power3.out'
    });
  });

  // KPI section title
  gsap.from('#kpi-section .section-title', {
    scrollTrigger: { trigger: '#kpi-section', start: 'top 70%', once: true },
    opacity: 0, y: 40, duration: 0.9, ease: 'power3.out'
  });
}

/* ─── Pinned Sections ─── */
function initPinnedSections() {

  // Pin the closing section for dramatic entrance
  const closing = document.querySelector('.closing-section');
  if (closing) {
    gsap.timeline({
      scrollTrigger: {
        trigger: closing,
        start: 'top top',
        end: '+=600',
        scrub: 1,
        pin: true
      }
    })
    .from('.closing__logo', { opacity: 0, scale: 0.8, duration: 1 })
    .from('.closing__tagline', { opacity: 0, y: 20, duration: 0.6 }, 0.4)
    .from('.closing__ctas', { opacity: 0, y: 20, duration: 0.6 }, 0.7);
  }

  // Hero parallax background
  const hero = document.querySelector('.hero');
  if (hero) {
    gsap.to('.hero__bg-glow', {
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      },
      y: -100,
      opacity: 0
    });
  }

  // Problem section - cards stagger on scroll
  const problemSection = document.querySelector('#problem-section');
  if (problemSection) {
    ScrollTrigger.create({
      trigger: problemSection,
      start: 'top 60%',
      once: true,
      onEnter: () => {
        gsap.from('#problems-grid .problem-card', {
          opacity: 0, y: 50, duration: 0.7,
          stagger: 0.12, ease: 'power3.out'
        });
      }
    });
  }

  // Numbers section
  const kpiSection = document.querySelector('#kpi-section');
  if (kpiSection) {
    ScrollTrigger.create({
      trigger: kpiSection,
      start: 'top 65%',
      once: true,
      onEnter: () => {
        gsap.from('#kpi-grid .kpi-item', {
          opacity: 0, y: 40, duration: 0.6,
          stagger: 0.08, ease: 'power3.out'
        });
      }
    });
  }

  // Cases stagger
  const casesSection = document.querySelector('#cases-section');
  if (casesSection) {
    ScrollTrigger.create({
      trigger: casesSection,
      start: 'top 65%',
      once: true,
      onEnter: () => {
        gsap.from('#cases-grid .case-card', {
          opacity: 0, y: 60, duration: 0.7,
          stagger: 0.1, ease: 'power3.out'
        });
      }
    });
  }

  // System steps sequence
  const systemSection = document.querySelector('#system-section');
  if (systemSection) {
    ScrollTrigger.create({
      trigger: systemSection,
      start: 'top 60%',
      once: true,
      onEnter: () => {
        gsap.from('#system-steps .step-item', {
          opacity: 0, x: -40, duration: 0.6,
          stagger: 0.08, ease: 'power3.out'
        });
      }
    });
  }

  // Modules grid
  const programSection = document.querySelector('#program-section');
  if (programSection) {
    ScrollTrigger.create({
      trigger: programSection,
      start: 'top 65%',
      once: true,
      onEnter: () => {
        gsap.from('#modules-grid .module-card', {
          opacity: 0, y: 40, scale: 0.96, duration: 0.55,
          stagger: 0.07, ease: 'power3.out'
        });
      }
    });
  }

  // For who grid
  const forWhoSection = document.querySelector('#forwho-section');
  if (forWhoSection) {
    ScrollTrigger.create({
      trigger: forWhoSection,
      start: 'top 65%',
      once: true,
      onEnter: () => {
        gsap.from('#forwho-grid .forwho-card', {
          opacity: 0, y: 40, duration: 0.55,
          stagger: 0.07, ease: 'power3.out'
        });
      }
    });
  }

  // Chart section
  const chartSection = document.querySelector('#chart-section');
  if (chartSection) {
    gsap.from('#chart-section .chart-wrap', {
      scrollTrigger: { trigger: chartSection, start: 'top 70%', once: true },
      opacity: 0, y: 30, duration: 0.8, ease: 'power3.out'
    });
  }

  // Credentials
  const credSection = document.querySelector('#credentials-section');
  if (credSection) {
    ScrollTrigger.create({
      trigger: credSection,
      start: 'top 65%',
      once: true,
      onEnter: () => {
        gsap.from('#credentials-grid .credential-item', {
          opacity: 0, x: -30, duration: 0.6,
          stagger: 0.1, ease: 'power3.out'
        });
      }
    });
  }
}
