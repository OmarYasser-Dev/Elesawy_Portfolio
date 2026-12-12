/* Dynamic public project showcase for Omar Yasser Portfolio. */
(() => {
  'use strict';

  const grid = document.getElementById('dynamic-projects-grid');
  if (!grid) return;

  const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);

  const lang = () => (window.i18n?.getCurrentLang?.() || document.documentElement.lang || 'ar');
  const localized = (value, fallback = '') => {
    if (typeof value === 'string') return value;
    if (!value || typeof value !== 'object') return fallback;
    return value[lang()] || value.en || value.ar || fallback;
  };
  const asset = (path) => {
    if (!path) return '';
    if (/^(https?:|data:)/i.test(path)) return path;
    return './' + String(path).split('/').map(encodeURIComponent).join('/');
  };

  function renderCard(project) {
    const title = localized(project.title, 'Untitled Project');
    const summary = localized(project.summary, '');
    const type = localized(project.type, project.category || 'Automation Project');
    // Published manifests intentionally contain public items only; older manifests may omit visibility.
    const image = project.cover && project.cover.visibility !== 'private' ? asset(project.cover.path || project.cover.url) : '';
    const tech = (project.technologies || []).slice(0, 5).map(item => `<span class="tech-tag">${escapeHTML(item)}</span>`).join('');
    const featured = project.featured ? ' featured-project' : '';
    const openLabel = lang() === 'ar' ? 'استكشف المشروع' : 'Explore project';
    const caseLabel = lang() === 'ar' ? 'دراسة حالة' : 'Case study';
    const category = escapeHTML(project.category || 'Automation');

    return `
      <article class="project-card dynamic-project-card${featured}">
        <div class="dynamic-project-image-wrap">
          ${image ? `<img class="dynamic-project-image" src="${escapeHTML(image)}" alt="${escapeHTML(localized(project.cover?.alt, title))}" loading="lazy">` : '<div class="dynamic-project-image-placeholder"><span>OY</span></div>'}
          <span class="dynamic-project-category">${category}</span>
        </div>
        <div class="dynamic-project-content">
          <div class="dynamic-project-overline">${caseLabel}</div>
          <h3 class="project-title">${escapeHTML(title)}</h3>
          <p class="project-type">${escapeHTML(type)}</p>
          <p class="project-description">${escapeHTML(summary)}</p>
          <div class="project-tech-stack">${tech}</div>
          <div class="project-footer">
            <a class="btn btn-outline" href="project.html?slug=${encodeURIComponent(project.slug)}">${openLabel}<span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </article>`;
  }

  async function loadProjects() {
    try {
      const response = await fetch('./data/projects.json', { cache: 'no-store' });
      if (!response.ok) throw new Error(`Projects data request failed: ${response.status}`);
      const payload = await response.json();
      const projects = (payload.projects || [])
        .filter(project => project.status === 'published')
        .sort((a, b) => (a.sortOrder ?? 9999) - (b.sortOrder ?? 9999));

      grid.innerHTML = projects.length
        ? projects.map(renderCard).join('')
        : `<p class="projects-empty">${lang() === 'ar' ? 'لا توجد مشاريع منشورة حاليًا.' : 'No published projects yet.'}</p>`;
    } catch (error) {
      console.error(error);
      grid.innerHTML = `<p class="projects-empty">${lang() === 'ar' ? 'تعذر تحميل المشاريع حاليًا.' : 'Projects could not be loaded right now.'}</p>`;
    }
  }

  document.addEventListener('DOMContentLoaded', loadProjects);
  window.addEventListener('portfolio:languagechange', loadProjects);
})();
