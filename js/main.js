/* ==========================================
   MAIN CONTROLLER (js/main.js)
   ========================================== */

import { portfolioData } from './data.js';
import { initAnimations } from './animations.js';
import { renderProfile, renderTechStack, renderProjects, renderExperience, renderCertifications } from './renderer.js';

let originalModalBodyHTML = '';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize GSAP + Lenis animations
  initAnimations();

  // Store original modal body HTML
  const modalBodyEl = document.querySelector('.modal-body');
  if (modalBodyEl) originalModalBodyHTML = modalBodyEl.innerHTML;

  // 2. Render initial DOM content
  renderProfile();
  renderTechStack();
  renderProjects(portfolioData.projects, openModal);
  renderExperience();
  renderCertifications(openCertModal);

  // 3. Setup interactive features
  setupFilters();
  setupModal();
  setupSmoothNavigation();
  setupMobileMenu();
  setupNavbarScroll();
});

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

function openCertModal(cert) {
  const modalOverlay = document.getElementById('modal-overlay');
  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalBodyEl = document.querySelector('.modal-body');

  if (modalTitle) modalTitle.textContent = cert.title;
  if (modalCategory) modalCategory.textContent = `${cert.issuer.toUpperCase()} • ${cert.year}`;

  if (modalBodyEl) {
    modalBodyEl.innerHTML = `
      <div class="modal-pdf-container">
        <iframe src="${cert.pdf}#toolbar=0&navpanes=0&scrollbar=0" class="modal-pdf-viewer" title="${cert.title}">
          <p>Browser Anda tidak mendukung preview PDF.</p>
        </iframe>
      </div>
      <div>
        <h4 class="modal-section-title">Certificate Overview</h4>
        <p class="modal-text">${cert.description}</p>
      </div>
      ${cert.credentialUrl && cert.credentialUrl !== '#' ? `
      <div class="modal-links">
        <a href="${cert.credentialUrl}" target="_blank" rel="noopener noreferrer" class="modal-btn">Verify Credential</a>
      </div>
      ` : ''}
    `;
  }

  if (modalOverlay) modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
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
