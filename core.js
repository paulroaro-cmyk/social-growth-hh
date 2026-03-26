/* ============================================================
   CORE.JS — Shared Utilities
   Social Growth Presentation System
   ============================================================ */

'use strict';

/* ─── Animated Counters ─── */
function initCounters(gsap) {
  const counters = document.querySelectorAll('[data-counter]');
  counters.forEach(el => {
    const target = parseFloat(el.dataset.counter);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;

    ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.fromTo(
          { val: 0 },
          { val: target, duration: 2, ease: 'power2.out',
            onUpdate: function() {
              el.textContent = prefix + this.targets()[0].val.toFixed(decimals) + suffix;
            },
            onComplete: () => {
              el.textContent = prefix + target.toFixed(decimals) + suffix;
            }
          }
        );
      }
    });
  });
}

/* ─── Video: autoplay on viewport enter ─── */
function initVideoAutoplay() {
  const videos = document.querySelectorAll('.phone__screen video, [data-autoplay]');
  if (!videos.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const video = entry.target;
      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.4 });

  videos.forEach(v => {
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    observer.observe(v);
  });
}

/* ─── Video: play on hover (cards) ─── */
function initVideoHover() {
  const cards = document.querySelectorAll('[data-video-hover]');
  cards.forEach(card => {
    const video = card.querySelector('video');
    if (!video) return;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    card.addEventListener('mouseenter', () => video.play().catch(() => {}));
    card.addEventListener('mouseleave', () => { video.pause(); video.currentTime = 0; });
  });
}

/* ─── Progress Bar ─── */
function initProgressBar() {
  const bar = document.querySelector('.progress-bar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    document.documentElement.style.setProperty('--progress', `${progress}%`);
  }, { passive: true });
}

/* ─── Nav scroll state ─── */
function initNav() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  const threshold = 60;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > threshold);
  }, { passive: true });
}

/* ─── Fade in on scroll (fallback without GSAP ScrollTrigger) ─── */
function initFadeIns() {
  const els = document.querySelectorAll('.fade-in');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

/* ─── Stagger fade for lists ─── */
function initStaggerFade(gsap) {
  const groups = document.querySelectorAll('[data-stagger]');
  groups.forEach(group => {
    const children = group.children;
    gsap.set(children, { opacity: 0, y: 30 });
    ScrollTrigger.create({
      trigger: group,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.to(children, {
          opacity: 1, y: 0,
          duration: 0.6,
          stagger: parseFloat(group.dataset.stagger) || 0.1,
          ease: 'power3.out'
        });
      }
    });
  });
}

/* ─── Chart.js growth chart ─── */
function initGrowthChart(data) {
  const canvas = document.getElementById('growth-chart');
  if (!canvas || typeof Chart === 'undefined') return;

  const ctx = canvas.getContext('2d');

  const chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.labels,
      datasets: [
        {
          label: 'Con Social Growth',
          data: data.withProgram,
          borderColor: '#C9A84C',
          backgroundColor: 'rgba(201,168,76,0.1)',
          borderWidth: 2.5,
          pointBackgroundColor: '#C9A84C',
          pointRadius: 4,
          pointHoverRadius: 7,
          tension: 0.4,
          fill: true
        },
        {
          label: 'Sin sistema',
          data: data.withoutProgram,
          borderColor: 'rgba(255,255,255,0.2)',
          backgroundColor: 'rgba(255,255,255,0.03)',
          borderWidth: 1.5,
          borderDash: [4, 4],
          pointBackgroundColor: 'rgba(255,255,255,0.3)',
          pointRadius: 3,
          tension: 0.4,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 1800, easing: 'easeOutQuart' },
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          labels: {
            color: '#888',
            font: { family: 'DM Sans', size: 12 },
            usePointStyle: true,
            pointStyleWidth: 8
          }
        },
        tooltip: {
          backgroundColor: '#1a1a1a',
          borderColor: 'rgba(201,168,76,0.3)',
          borderWidth: 1,
          titleColor: '#C9A84C',
          bodyColor: '#E8E4DC',
          padding: 12
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: '#666', font: { family: 'DM Sans', size: 11 } }
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: {
            color: '#666',
            font: { family: 'DM Sans', size: 11 },
            callback: v => v >= 1000 ? (v/1000) + 'K' : v
          }
        }
      }
    }
  });

  // Trigger chart animation on scroll
  ScrollTrigger.create({
    trigger: canvas,
    start: 'top 80%',
    once: true,
    onEnter: () => { chart.update(); }
  });
}

/* ─── Export ─── */
window.SocialGrowthCore = {
  initCounters,
  initVideoAutoplay,
  initVideoHover,
  initProgressBar,
  initNav,
  initFadeIns,
  initStaggerFade,
  initGrowthChart
};
