/**
 * js/main.js — Morocco Energy & Imports Observatory
 * ─────────────────────────────────────────────────
 * Core UI: dark mode, nav, tabs, scroll animations,
 * language switcher, CSV export, spinner.
 * Runs on every page.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ── Dark Mode ────────────────────────────────────────
  const darkToggle = document.getElementById('darkToggle');
  const savedTheme = localStorage.getItem('mo-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  if (darkToggle) {
    updateToggleIcon(savedTheme);
    darkToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('mo-theme', next);
      updateToggleIcon(next);
      // Redraw charts if on dashboard
      if (typeof redrawChartsForTheme === 'function') redrawChartsForTheme();
    });
  }

  function updateToggleIcon(theme) {
    if (darkToggle) {
      darkToggle.querySelector('.toggle-icon').textContent = theme === 'dark' ? '○' : '◐';
      darkToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  // ── Navbar Scroll ────────────────────────────────────
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 16);
    }, { passive: true });
  }

  // ── Mobile Hamburger ─────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
    // Close on nav link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
    // Close on outside click
    document.addEventListener('click', e => {
      if (!navbar.contains(e.target)) navLinks.classList.remove('open');
    });
  }

  // ── Language Switcher ────────────────────────────────
  const langSwitcher = document.getElementById('langSwitcher');
  if (langSwitcher) {
    const langBtns = langSwitcher.querySelectorAll('.lang-btn');
    const savedLang = localStorage.getItem('mo-lang') || 'en';
    setLang(savedLang, false);

    langBtns.forEach(btn => {
      btn.addEventListener('click', () => setLang(btn.dataset.lang, true));
    });

    function setLang(lang, save) {
      langBtns.forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
      document.documentElement.setAttribute('lang', lang);
      if (lang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
      } else {
        document.documentElement.setAttribute('dir', 'ltr');
      }
      if (save) localStorage.setItem('mo-lang', lang);
      // Placeholder: In a full i18n implementation, swap text content here
      // using a translations object. For now, UI language stays English.
    }
  }

  // ── Dashboard Tabs ───────────────────────────────────
  const dashTabs = document.querySelectorAll('.dash-tab');
  if (dashTabs.length > 0) {
    dashTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.target;
        // Deactivate all tabs and sections in the same tab group
        const tabGroup = tab.closest('.dash-tabs');
        tabGroup.querySelectorAll('.dash-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.dash-section').forEach(s => {
          if (s.id === target) {
            s.classList.add('active');
          } else {
            // Only hide sections that belong to this tab group's context
            const allTargets = Array.from(tabGroup.querySelectorAll('.dash-tab')).map(t => t.dataset.target);
            if (allTargets.includes(s.id)) s.classList.remove('active');
          }
        });
        tab.classList.add('active');
        // Re-run scroll animations for newly visible section
        setTimeout(checkScrollReveal, 100);
      });
    });
  }

  // ── Scroll Reveal Animation ──────────────────────────
  const revealEls = document.querySelectorAll('.scroll-reveal');

  function checkScrollReveal() {
    revealEls.forEach((el, i) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        setTimeout(() => el.classList.add('visible'), i * 60);
      }
    });
  }

  if (revealEls.length > 0) {
    checkScrollReveal(); // Run on load
    window.addEventListener('scroll', checkScrollReveal, { passive: true });
  }

  // ── Export All CSV (dashboard page) ─────────────────
  const exportAllBtn = document.getElementById('exportAllCSV');
  if (exportAllBtn) {
    exportAllBtn.addEventListener('click', () => {
      if (typeof MOROCCO_DATA === 'undefined') return;
      const rows = [
        ['Dataset', 'Year', 'Label', 'Value', 'Unit'],
        ...MOROCCO_DATA.fuelPrices.labels.map((y, i) => ['Gasoil Price', y, 'Gasoil', MOROCCO_DATA.fuelPrices.gasoil[i], 'MAD/L']),
        ...MOROCCO_DATA.fuelPrices.labels.map((y, i) => ['Gasoline Price', y, 'Gasoline', MOROCCO_DATA.fuelPrices.gasoline[i], 'MAD/L']),
        ...MOROCCO_DATA.energyImportsBill.labels.map((y, i) => ['Energy Imports Bill', y, 'Total', MOROCCO_DATA.energyImportsBill.values[i], 'BNAD']),
        ...MOROCCO_DATA.foodImports.labels.map((y, i) => ['Food Imports - Wheat', y, 'Wheat', MOROCCO_DATA.foodImports.wheat[i], 'MT']),
        ...MOROCCO_DATA.foodImports.labels.map((y, i) => ['Food Imports - Sugar', y, 'Sugar', MOROCCO_DATA.foodImports.sugar[i], 'MT']),
        ...MOROCCO_DATA.compensationFund.labels.map((y, i) => ['Compensation Fund', y, 'Total', MOROCCO_DATA.compensationFund.values[i], 'BNAD']),
      ];
      const csv = rows.map(r => r.map(v => `"${v}"`).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `morocco-dashboard-data-${new Date().toISOString().slice(0,10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // ── Active Nav Link ──────────────────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ── Smooth scroll for anchor links ──────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 90; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── Handle hash navigation (e.g., dashboard.html#energy) ──
  const hash = window.location.hash.slice(1);
  if (hash && document.getElementById(hash)) {
    const targetSection = document.getElementById(hash);
    const relatedTab = document.querySelector(`.dash-tab[data-target="${hash}"]`);
    if (relatedTab) {
      relatedTab.click();
    }
    setTimeout(() => {
      const offset = 90;
      const top = targetSection.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }, 300);
  }

  // ── Mini-bar animation (home page preview card) ──────
  const miniBars = document.querySelectorAll('.mbar-fill');
  if (miniBars.length > 0) {
    // Start at 0 then animate to target width
    miniBars.forEach(bar => {
      const targetWidth = bar.style.width;
      bar.style.width = '0%';
      setTimeout(() => { bar.style.width = targetWidth; }, 400);
    });
  }

  // ── Console info ─────────────────────────────────────
  console.info(
    '%c Morocco Energy & Imports Observatory ',
    'background:#0a4a2f;color:#f0c96a;font-size:14px;padding:8px 16px;border-radius:4px;font-weight:bold'
  );
  console.info('Data last updated:', typeof MOROCCO_DATA !== 'undefined' ? MOROCCO_DATA.lastUpdated : 'N/A');
  console.info('To update data: edit js/data.js and push to GitHub Pages.');
  console.info('API integration: see js/api.js for World Bank, IMF, UN Comtrade, EIA.');

});
