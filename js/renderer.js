/* ==========================================
   DOM RENDERER MODULE (js/renderer.js)
   ========================================== */

import { portfolioData } from './data.js';

export function renderProfile() {
  const profileContainer = document.getElementById('profile-card-content');
  if (!profileContainer) return;

  const { profile } = portfolioData;
  profileContainer.innerHTML = `
    <div>
      <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.25rem;">
        <div class="profile-avatar-wrap" style="margin-bottom: 0; width: 70px; height: 70px; flex-shrink: 0;">
          <img src="${profile.avatar}" alt="${profile.name}" class="profile-avatar">
        </div>
        <div class="profile-info">
          <h3 style="font-size: 1.25rem; line-height: 1.2;">${profile.name}</h3>
          <p style="font-size: 0.75rem; margin-top: 0.2rem;">${profile.role}</p>
        </div>
      </div>
      
      <div style="display: flex; flex-direction: column; gap: 0.75rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
        <p style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--text-muted);">
          📍 Madiun, East Java • Indonesia
        </p>
        <div class="status-badge">
          <span class="status-dot"></span>
          <span>${profile.status}</span>
        </div>
      </div>

      <div style="padding-top: 1rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
        <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.6;">
          Full-stack developer focused on building scalable web solutions <br> 
          and leveraging machine learning for intelligent data systems.
        </p>
      </div>

      <div style="padding-top: 1rem; padding-bottom: 0.5rem;">
        <span class="project-category" style="margin-bottom: 0.5rem; display: block;">Core Pillars</span>
        <div style="display: flex; flex-direction: column; gap: 0.5rem; font-family: var(--font-mono); font-size: 0.75rem; color: var(--text-muted);">
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span style="color: var(--accent-shape); font-weight: 700;">01 /</span>
            <span style="color: var(--text-main);">BACKEND SYSTEMS</span>
          </div>
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span style="color: var(--accent-shape); font-weight: 700;">02 /</span>
            <span style="color: var(--text-main);">APPLIED ML & DSS</span>
          </div>
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span style="color: var(--accent-shape); font-weight: 700;">03 /</span>
            <span style="color: var(--text-main);">MOBILE APPS</span>
          </div>
        </div>
      </div>
    </div>

    <div style="padding-top: 1.25rem; margin-top: 1rem; border-top: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem;">
      <a href="#contact" class="tech-tag" style="text-decoration: none; font-size: 0.75rem; padding: 0.5rem 1rem; background: rgba(172, 197, 166, 0.25); display: inline-flex; align-items: center; gap: 0.4rem;">
        <span>GET IN TOUCH</span>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 11L11 1M11 1H3M11 1V9"/></svg>
      </a>
      <div style="display: flex; gap: 0.75rem; align-items: center;">
        <a href="https://www.instagram.com/fernandarif_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style="color: var(--text-main); opacity: 0.8; transition: opacity 0.2s;" title="Instagram">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
        </a>
        <a href="https://www.tiktok.com/@fernanda_ky29" target="_blank" rel="noopener noreferrer" aria-label="TikTok" style="color: var(--text-main); opacity: 0.8; transition: opacity 0.2s;" title="TikTok">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
        </a>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" style="color: var(--text-main); opacity: 0.8; transition: opacity 0.2s;" title="Facebook">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
        </a>
      </div>
    </div>
  `;
}

export function renderTechStack() {
  const stackContainer = document.getElementById('tech-stack-container');
  if (!stackContainer) return;

  const { techStack } = portfolioData;
  stackContainer.innerHTML = `
    <div>
      <h4 class="stack-cat-title">Backend & Web</h4>
      <div class="stack-tags">
        ${techStack.backendWeb.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
      </div>
    </div>
    <div>
      <h4 class="stack-cat-title">Mobile Systems</h4>
      <div class="stack-tags">
        ${techStack.mobile.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
      </div>
    </div>
    <div>
      <h4 class="stack-cat-title">AI & Data Science</h4>
      <div class="stack-tags">
        ${techStack.aiData.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
      </div>
    </div>
  `;
}

export function renderProjects(projectsToRender, onProjectClick) {
  const gridContainer = document.getElementById('projects-grid');
  if (!gridContainer) return;

  gridContainer.innerHTML = projectsToRender.map(project => `
    <div class="project-item" data-id="${project.id}">
      <div>
        <div class="project-meta-top">
          <span class="project-category">${project.category.toUpperCase()} • ${project.metrics}</span>
          <span class="project-year">${project.year}</span>
        </div>
        <h3 class="project-title" style="margin-top: 1rem;">${project.title}</h3>
        <p class="project-summary" style="margin-top: 0.75rem;">${project.summary}</p>
      </div>
      <div class="project-footer">
        <div class="project-tags">
          ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
        </div>
        <div class="project-arrow">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M1 11L11 1M11 1H3M11 1V9" />
          </svg>
        </div>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.project-item').forEach(card => {
    card.addEventListener('click', () => {
      const projectId = card.getAttribute('data-id');
      const project = portfolioData.projects.find(p => p.id === projectId);
      if (project && onProjectClick) onProjectClick(project);
    });
  });
}

export function renderExperience() {
  const timelineContainer = document.getElementById('timeline-container');
  if (!timelineContainer) return;

  const { experience } = portfolioData;
  timelineContainer.innerHTML = experience.map(item => `
    <div class="timeline-item">
      <div class="timeline-period">${item.period}</div>
      <div class="timeline-role">${item.role}</div>
      <div class="timeline-company">${item.company}</div>
      <p class="timeline-desc">${item.desc}</p>
    </div>
  `).join('');
}

export function renderCertifications(onCertClick) {
  const certContainer = document.getElementById('certifications-container');
  if (!certContainer) return;

  const { certifications } = portfolioData;
  certContainer.innerHTML = certifications.map(cert => `
    <div class="cert-item" data-id="${cert.id}" style="cursor: pointer;">
      <div>
        <span class="cert-year">${cert.year}</span>
        <h4 class="cert-title">${cert.title}</h4>
        <p class="cert-issuer">${cert.issuer}</p>
      </div>
      <div class="cert-action-wrap">
        <button class="cert-link" aria-label="View Certificate" type="button">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M1 13L13 1M13 1H5M13 1V9" />
          </svg>
        </button>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.cert-item').forEach(card => {
    card.addEventListener('click', () => {
      const certId = card.getAttribute('data-id');
      const cert = portfolioData.certifications.find(c => c.id === certId);
      if (cert && onCertClick) onCertClick(cert);
    });
  });
}
