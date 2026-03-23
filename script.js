/* ─── LuxeNest Realty – script.js ───────────────────────── */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. NAVBAR scroll effect ──────────────────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });


  /* ── 2. HAMBURGER menu ────────────────────────────────── */
  const hamburger  = document.getElementById('hamburger');
  const navLinks   = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });


  /* ── 3. PROPERTY FILTER tabs ──────────────────────────── */
  const tabs     = document.querySelectorAll('.tab');
  const cards    = document.querySelectorAll('.prop-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      cards.forEach(card => {
        if (filter === 'all' || card.dataset.type === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeUp 0.45s ease both';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });


  /* ── 4. SCROLL REVEAL ─────────────────────────────────── */
  const revealEls = document.querySelectorAll(
    '.why-card, .prop-card, .cat-card, .testi-card, ' +
    '.about-grid, .inquiry-grid, .contact-grid, .section-title, .section-label'
  );

  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay for grid children
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${idx * 0.08}s`;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));


  /* ── 5. ACTIVE nav link on scroll ────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(a => {
          a.style.color = '';
          if (a.getAttribute('href') === '#' + entry.target.id) {
            a.style.color = 'var(--gold)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));


  /* ── 6. HERO SEARCH button ────────────────────────────── */
  document.querySelector('.btn-search').addEventListener('click', () => {
    const loc   = document.querySelector('.search-bar select:nth-of-type(1)').value;
    const type  = document.querySelector('.search-bar select:nth-of-type(2)').value;
    const budget = document.querySelector('.search-bar select:nth-of-type(3)').value;

    // Scroll to properties + filter if type selected
    document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });

    if (type) {
      setTimeout(() => {
        const matchTab = [...tabs].find(t => t.dataset.filter === type.toLowerCase());
        if (matchTab) matchTab.click();
      }, 700);
    }
  });


  /* ── 7. INQUIRY form submit ───────────────────────────── */
  const form  = document.getElementById('inquiryForm');
  const toast = document.getElementById('toast');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');

    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending…';
    btn.disabled  = true;

    setTimeout(() => {
      form.reset();
      btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Enquiry';
      btn.disabled  = false;

      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 4000);
    }, 1800);
  });


  /* ── 8. SMOOTH SCROLL for anchor links ───────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 72; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  /* ── 9. NUMBER counter animation ─────────────────────── */
  function animateCount(el, target, suffix = '') {
    let current = 0;
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    const interval = duration / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current).toLocaleString('en-IN') + suffix;
    }, interval);
  }

  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) {
    const statsObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        document.querySelectorAll('.stat strong').forEach(el => {
          const text = el.textContent;
          if (text.includes('2,400')) animateCount(el, 2400, '+');
          else if (text.includes('1,800')) animateCount(el, 1800, '+');
          else if (text.includes('15'))   animateCount(el, 15, '+');
        });
        statsObserver.disconnect();
      }
    }, { threshold: 0.5 });
    statsObserver.observe(statsSection);
  }


  /* ── 10. CATEGORY card click → scroll + filter ────────── */
  document.querySelectorAll('.cat-card').forEach((card, i) => {
    const types = ['apartment', 'villa', 'commercial', 'plot'];
    card.addEventListener('click', () => {
      document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const t = [...tabs].find(tab => tab.dataset.filter === types[i]);
        if (t) t.click();
      }, 700);
    });
  });

});
function setVH() {
  let vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
}

setVH();
window.addEventListener('resize', setVH);