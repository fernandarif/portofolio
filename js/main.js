/* ==========================================
   MAIN CONTROLLER (js/main.js)
   ========================================== */

import { portfolioData } from './data.js';
import { initAnimations } from './animations.js';
import { renderProfile, renderTechStack, renderProjects, renderExperience } from './renderer.js';

let originalModalBodyHTML = '';
let vantaEffect = null;

// Pastikan refresh selalu mulai dari tampilan awal (atas halaman + preloader).
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

function resetToInitialView() {
  if (window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  window.scrollTo(0, 0);
}

resetToInitialView();
window.addEventListener('load', resetToInitialView);

document.addEventListener('DOMContentLoaded', () => {
  resetToInitialView();

  // 0. Initialize preloader logo draw animation
  setupPreloader();

  // 1. Initialize GSAP + Lenis animations
  initAnimations();

  // 2. Initialize Vanta.js NET Background for Hero
  initHeroVanta();
  setupVantaThemeSync();

  // Store original modal body HTML
  const modalBodyEl = document.querySelector('.modal-body');
  if (modalBodyEl) originalModalBodyHTML = modalBodyEl.innerHTML;

  // Render initial DOM content
  renderProfile();
  renderTechStack();
  renderProjects(portfolioData.projects, openModal);
  renderExperience();
  setupTimelineProgress();

  // Setup interactive features
  setupFilters();
  setupModal();
  setupCertLightbox();
  setupSmoothNavigation();
  setupMobileMenu();
  setupNavbarScroll();
  setupExpandableNavbar();
  setupBottomNavScrollSpy();
});

function setupPreloader() {
  const preloader = document.getElementById('preloaderOverlay');
  if (!preloader) return;
  if (preloader.classList.contains('is-hidden') || preloader.style.display === 'none') return;

  const percentEl = document.getElementById('introPercent');
  const progressFill = document.getElementById('introProgressFill');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Timeline: outline 0–1.1s, logo 0.9–1.8s, hold until 2.4s, lalu exit 0.5s.
  const EXIT_DELAY = prefersReducedMotion ? 250 : 2400;
  const HARD_FALLBACK = prefersReducedMotion ? 800 : 3200;
  const progressDuration = prefersReducedMotion ? 150 : 2400;

  document.body.style.overflow = 'hidden';

  const startTime = performance.now();

  const updateProgress = (now) => {
    if (preloader.style.display === 'none') return;
    const progress = Math.min(100, Math.round(((now - startTime) / progressDuration) * 100));
    if (percentEl) percentEl.textContent = `${progress}%`;
    if (progressFill) progressFill.style.width = `${progress}%`;
    if (progress < 100) requestAnimationFrame(updateProgress);
  };
  requestAnimationFrame(updateProgress);

  let exitStarted = false;

  const hidePreloader = (immediate) => {
    if (exitStarted) return;
    exitStarted = true;

    preloader.classList.add('is-hidden');
    preloader.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (immediate || prefersReducedMotion) {
      preloader.style.display = 'none';
      return;
    }

    let cleaned = false;
    let cleanupTimer = null;

    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      preloader.style.display = 'none';
      preloader.removeEventListener('transitionend', onTransitionEnd);
      if (cleanupTimer) window.clearTimeout(cleanupTimer);
    };

    const onTransitionEnd = (event) => {
      if (event.target === preloader && event.propertyName === 'opacity') {
        cleanup();
      }
    };

    preloader.addEventListener('transitionend', onTransitionEnd);
    cleanupTimer = window.setTimeout(cleanup, 650);
  };

  window.setTimeout(() => hidePreloader(false), EXIT_DELAY);

  // Hard fallback: preloader pasti hilang maksimal 2.5s meskipun koneksi lambat.
  window.setTimeout(() => {
    if (!exitStarted) hidePreloader(true);
    preloader.classList.add('is-hidden');
    preloader.setAttribute('aria-hidden', 'true');
    preloader.style.display = 'none';
    document.body.style.overflow = '';
  }, HARD_FALLBACK);
}

function setupTimelineProgress() {
  const timelineContainer = document.getElementById('timeline-container');
  if (!timelineContainer) return;

  let progressLine = timelineContainer.querySelector('.timeline-progress');
  if (!progressLine) {
    progressLine = document.createElement('div');
    progressLine.className = 'timeline-progress';
  }
  if (timelineContainer.firstElementChild !== progressLine) {
    timelineContainer.insertBefore(progressLine, timelineContainer.firstElementChild);
  }

  const timelineItems = timelineContainer.querySelectorAll('.timeline-item');
  timelineItems.forEach((item) => {
    if (!item.querySelector('.timeline-dot')) {
      const dot = document.createElement('span');
      dot.className = 'timeline-dot';
      dot.setAttribute('aria-hidden', 'true');
      item.appendChild(dot);
    }
  });

  const dots = timelineContainer.querySelectorAll('.timeline-dot');

  const updateTimelineProgress = (progress) => {
    const clamped = Math.min(1, Math.max(0, progress));
    progressLine.style.height = `${clamped * 100}%`;

    const rect = timelineContainer.getBoundingClientRect();
    if (rect.height <= 0) {
      dots.forEach((dot) => dot.classList.remove('active'));
      return;
    }

    const lineBottomY = rect.top + clamped * rect.height;
    dots.forEach((dot) => {
      const dotRect = dot.getBoundingClientRect();
      const dotCenterY = dotRect.top + dotRect.height / 2;
      dot.classList.toggle('active', clamped > 0 && lineBottomY >= dotCenterY);
    });
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    updateTimelineProgress(1);
    return;
  }

  // Animasi berjalan otomatis dan berulang (tidak menunggu scroll).
  const DURATION = 2400;
  const HOLD_AT_END = 800;
  let startTime = null;

  const animateTimeline = (now) => {
    if (startTime === null) startTime = now;
    const elapsed = now - startTime;

    if (elapsed <= DURATION) {
      updateTimelineProgress(elapsed / DURATION);
    } else if (elapsed <= DURATION + HOLD_AT_END) {
      updateTimelineProgress(1);
    } else {
      startTime = now;
      updateTimelineProgress(0);
    }

    window.requestAnimationFrame(animateTimeline);
  };

  updateTimelineProgress(0);
  window.requestAnimationFrame(animateTimeline);
}

function isDarkTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark'
    || (document.body && document.body.getAttribute('data-theme') === 'dark');
}

function getVantaColors(isDark) {
  return {
    backgroundColor: isDark ? 0x160A0D : 0xFDF6F6,
    color: isDark ? 0x7A1C24 : 0xD98C94,
  };
}

function initHeroVanta() {
  const hero = document.getElementById('hero');
  if (!hero || typeof VANTA === 'undefined' || typeof THREE === 'undefined') return;

  const isDark = isDarkTheme();

  vantaEffect = VANTA.NET({
    el: hero,
    THREE: THREE,
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200.00,
    minWidth: 200.00,
    scale: 1.00,
    scaleMobile: 1.00,
    points: 9,
    maxDistance: 21,
    spacing: 19,
    showDots: true,
    ...getVantaColors(isDark),
  });
}

function updateVantaTheme(isDark) {
  if (!vantaEffect) return;
  vantaEffect.setOptions(getVantaColors(isDark));
}

function setupVantaThemeSync() {
  if (!vantaEffect) return;

  // Sync immediately with the current theme
  updateVantaTheme(isDarkTheme());

  // Keep Vanta colors synced whenever the existing theme toggle updates data-theme
  const toggleSelectors = [
    '#themeToggle',
    '#theme-toggle',
    '.theme-toggle',
    '.theme-toggle-btn',
    '[data-theme-toggle]'
  ];

  toggleSelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((toggle) => {
      toggle.addEventListener('click', () => {
        // Let the existing toggle handler update data-theme first
        requestAnimationFrame(() => {
          requestAnimationFrame(() => updateVantaTheme(isDarkTheme()));
        });
      });
    });
  });

  const observer = new MutationObserver(() => {
    updateVantaTheme(isDarkTheme());
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (document.body) {
    observer.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
  }
}

function setupExpandableNavbar() {
  const navbar = document.querySelector('.site-header.navbar') || document.querySelector('.site-header');
  const toggle = navbar?.querySelector('.nav-logo-btn');
  if (!navbar || !toggle) return;

  const groups = Array.from(navbar.querySelectorAll('.nav-group-left, .nav-group-right'));

  const setExpanded = (expanded) => {
    navbar.classList.toggle('expanded', expanded);
    toggle.setAttribute('aria-expanded', String(expanded));
    groups.forEach((group) => {
      if (expanded) {
        group.removeAttribute('inert');
      } else {
        group.setAttribute('inert', '');
      }
    });
  };

  setExpanded(false);

  toggle.addEventListener('click', (event) => {
    event.stopPropagation();
    setExpanded(!navbar.classList.contains('expanded'));
  });

  navbar.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => setExpanded(false));
  });

  document.addEventListener('click', (event) => {
    if (navbar.classList.contains('expanded') && !navbar.contains(event.target)) {
      setExpanded(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navbar.classList.contains('expanded')) {
      setExpanded(false);
      toggle.focus();
    }
  });
}

function setupNavbarScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

function setupFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterButtons.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');

      const filterCategory = e.target.getAttribute('data-filter');
      if (filterCategory === 'all') {
        renderProjects(portfolioData.projects, openModal);
      } else {
        const filtered = portfolioData.projects.filter(p => p.category === filterCategory);
        renderProjects(filtered, openModal);
      }
    });
  });
}

function setupModal() {
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose = document.getElementById('modal-close');
  if (!modalOverlay || !modalClose) return;

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

function openModal(project) {
  const modalOverlay = document.getElementById('modal-overlay');
  const modalBodyEl = document.querySelector('.modal-body');
  if (modalBodyEl && originalModalBodyHTML) {
    modalBodyEl.innerHTML = originalModalBodyHTML;
  }

  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalChallenge = document.getElementById('modal-challenge');
  const modalSolution = document.getElementById('modal-solution');
  const modalMetrics = document.getElementById('modal-metrics');
  const modalGithub = document.getElementById('modal-github');
  const modalDemo = document.getElementById('modal-demo');

  if (modalTitle) modalTitle.textContent = project.title;
  if (modalCategory) modalCategory.textContent = `${project.category.toUpperCase()} • ${project.year}`;
  if (modalChallenge) modalChallenge.textContent = project.challenge;
  if (modalSolution) modalSolution.textContent = project.solution;
  if (modalMetrics) modalMetrics.textContent = project.metrics;
  if (modalGithub) modalGithub.href = project.github;
  if (modalDemo) modalDemo.href = project.demo;

  if (modalOverlay) modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function setupCertLightbox() {
  const certModal = document.getElementById('cert-modal');
  const certImg = document.getElementById('cert-modal-img');
  const certPlaceholder = document.getElementById('cert-modal-placeholder');
  const certCaption = document.getElementById('cert-modal-caption');
  const certClose = document.getElementById('cert-modal-close');
  const certCards = document.querySelectorAll('.cert-card');

  if (!certModal || !certImg || !certClose || certCards.length === 0) return;

  let lastFocusedCard = null;

  const openCertLightbox = (card) => {
    const imageSrc = card.dataset.certImage || '';
    const placeholderText = card.dataset.certPlaceholder || '';
    const title = card.dataset.certTitle || '';

    if (imageSrc) {
      certImg.src = imageSrc;
      certImg.alt = title || 'Sertifikat';
      certImg.hidden = false;
      if (certPlaceholder) certPlaceholder.hidden = true;
    } else {
      certImg.removeAttribute('src');
      certImg.alt = '';
      certImg.hidden = true;
      if (certPlaceholder) {
        certPlaceholder.textContent = placeholderText || 'NEXT MILESTONE';
        certPlaceholder.hidden = false;
      }
    }

    if (certCaption) certCaption.textContent = title;
    lastFocusedCard = card;
    certModal.classList.add('active');
    certModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    certClose.focus();
  };

  const closeCertLightbox = () => {
    if (!certModal.classList.contains('active')) return;
    certModal.classList.remove('active');
    certModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedCard && typeof lastFocusedCard.focus === 'function') {
      lastFocusedCard.focus();
    }
  };

  certCards.forEach((card) => {
    card.addEventListener('click', () => openCertLightbox(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openCertLightbox(card);
      }
    });
  });

  certClose.addEventListener('click', closeCertLightbox);
  certModal.addEventListener('click', (event) => {
    if (event.target === certModal) closeCertLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeCertLightbox();
  });
}

function closeModal() {
  const modalOverlay = document.getElementById('modal-overlay');
  const modalBodyEl = document.querySelector('.modal-body');
  if (!modalOverlay) return;

  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';

  // Restore original modal body after transition if needed or immediately
  setTimeout(() => {
    if (modalBodyEl && originalModalBodyHTML) {
      modalBodyEl.innerHTML = originalModalBodyHTML;
    }
  }, 300);
}

function setupSmoothNavigation() {
  document.querySelectorAll('.nav-link, .bottom-tab-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          document.querySelectorAll('.bottom-tab-link').forEach(l => l.classList.remove('active'));
          if (link.classList.contains('bottom-tab-link')) {
            link.classList.add('active');
          } else {
            const matchingTab = document.querySelector(`.bottom-tab-link[href="${href}"]`);
            if (matchingTab) matchingTab.classList.add('active');
          }
        }
      }
    });
  });
}

function setupBottomNavScrollSpy() {
  const tabLinks = Array.from(document.querySelectorAll('.bottom-tab-link'));
  if (tabLinks.length === 0) return;

  const spyItems = tabLinks.map((link) => {
    const href = link.getAttribute('href') || '';
    const section = href.startsWith('#') ? document.querySelector(href) : null;
    return { link, section };
  }).filter((item) => item.section);

  if (spyItems.length === 0) return;

  let ticking = false;

  const setActiveTab = (activeLink) => {
    tabLinks.forEach((link) => {
      const isActive = link === activeLink;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const updateActiveTab = () => {
    ticking = false;

    const triggerY = window.innerHeight * 0.4;
    let current = spyItems[0];

    spyItems.forEach((item) => {
      const rect = item.section.getBoundingClientRect();
      if (rect.top <= triggerY) {
        current = item;
      }
    });

    // Pastikan tab terakhir (Contact) aktif saat sudah di dasar halaman.
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (nearBottom) {
      current = spyItems[spyItems.length - 1];
    }

    setActiveTab(current.link);
  };

  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateActiveTab);
  };

  updateActiveTab();
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  window.addEventListener('load', requestUpdate);
}

function setupMobileMenu() {
  const toggleBtn = document.querySelector('.nav-toggle-btn');
  const mobileOverlay = document.getElementById('mobile-nav-overlay');
  const closeBtn = document.querySelector('.mobile-nav-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !mobileOverlay) return;

  toggleBtn.addEventListener('click', () => {
    mobileOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  const closeMenu = () => {
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      closeMenu();
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}
