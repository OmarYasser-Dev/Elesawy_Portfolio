(() => {
  'use strict';
  const root = document.getElementById('project-detail-main');
  const safe = (v='') => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const lang = () => window.i18n?.getCurrentLang?.() || 'ar';
  const val = (v, fallback='') => typeof v === 'string' ? v : (v?.[lang()] || v?.en || v?.ar || fallback);
  const asset = p => !p ? '' : (/^(https?:|data:)/i.test(p) ? p : './' + p.split('/').map(encodeURIComponent).join('/'));
  const word = (ar,en) => lang()==='ar' ? ar : en;
  const validHttpUrl = value => { try { const u=new URL(value, location.href); return ['http:','https:'].includes(u.protocol); } catch { return false; } };
  const slug = new URLSearchParams(location.search).get('slug');

  function render(p) {
    const title = val(p.title, 'Project');
    // The public catalogue is already filtered server-side; missing visibility means public here.
    const cover = p.cover && p.cover.visibility !== 'private' ? asset(p.cover.path || p.cover.url) : '';
    document.title = `${title} | Omar Yasser`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', val(p.summary, title));
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', `${title} | Omar Yasser`);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', val(p.summary, title));
    if (cover) document.querySelector('meta[property="og:image"]')?.setAttribute('content', new URL(cover, location.href).href);
    document.getElementById('back-label').textContent = word('كل المشاريع','All projects');
    const technologies = (p.technologies || []).map(t => `<span class="tech-tag">${safe(t)}</span>`).join('');
    const story = (label, text) => text ? `<article class="detail-story"><div class="detail-story-label">${label}</div><p>${safe(val(text))}</p></article>` : '';
    const sections = (p.sections || []).filter(s => s.visibility !== 'private').map(s => `<section class="detail-section"><h2>${safe(val(s.title, ''))}</h2><p class="detail-section-copy">${safe(val(s.body, ''))}</p></section>`).join('');
    const features = (p.features || []).map(f => `<div class="detail-feature">${safe(val(f))}</div>`).join('');
    const gallery = (p.gallery || []).filter(g => g.visibility !== 'private').map(g => `<img src="${safe(asset(g.path || g.url))}" alt="${safe(val(g.alt, title))}" loading="lazy">`).join('');
    const publicResources = (p.resources || []).filter(r => r.visibility === 'public');
    const resources = publicResources.filter(r => r.kind !== 'link').map(r => {
      const ext = (r.fileName || '').split('.').pop().slice(0,5).toUpperCase() || 'FILE';
      const href = r.url || r.downloadUrl || '';
      if (!href || !validHttpUrl(href)) return '';
      return `<article class="detail-resource"><div class="detail-resource-icon">${safe(ext)}</div><div class="detail-resource-copy"><strong>${safe(val(r.name, r.fileName || 'Resource'))}</strong><small>${safe([r.category, val(r.description,'')].filter(Boolean).join(' · '))}</small></div><a href="${safe(href)}" target="_blank" rel="noopener noreferrer">${word('فتح','Open')} ↗</a></article>`;
    }).join('');
    const resourceLinks = publicResources.filter(r => r.kind === 'link' && r.url && validHttpUrl(r.url)).map(r => `<a class="btn btn-outline" href="${safe(r.url)}" target="_blank" rel="noopener noreferrer">${safe(val(r.name, r.category || 'Open link'))} ↗</a>`);
    const legacyLinks = (p.links || []).filter(l => l.visibility === 'public' && l.url && validHttpUrl(l.url)).map(l => `<a class="btn btn-outline" href="${safe(l.url)}" target="_blank" rel="noopener noreferrer">${safe(val(l.label, l.kind || 'Open link'))} ↗</a>`);
    const links = [...resourceLinks, ...legacyLinks].join('');

    root.innerHTML = `
      <header class="detail-hero">
        <div class="detail-eyebrow">${safe(p.category || 'Automation Case Study')}</div>
        <h1 class="detail-title">${safe(title)}</h1>
        <p class="detail-lead">${safe(val(p.summary,''))}</p>
        <div class="detail-meta"><span class="detail-pill">${safe(val(p.type,''))}</span>${(p.technologies||[]).slice(0,4).map(t=>`<span class="detail-pill">${safe(t)}</span>`).join('')}</div>
      </header>
      ${cover ? `<img class="detail-cover" src="${safe(cover)}" alt="${safe(val(p.cover?.alt,title))}">` : ''}
      <section class="detail-stories">${story(word('المشكلة','Problem'),p.problem)}${story(word('الحل','Solution'),p.solution)}${story(word('النتيجة والأثر','Results & Impact'),p.result)}</section>
      ${features ? `<section class="detail-section"><h2>${word('القدرات الأساسية','Key Features')}</h2><div class="detail-features">${features}</div></section>` : ''}
      ${sections}
      ${technologies ? `<section class="detail-section"><h2>${word('التقنيات والأدوات','Technology Stack')}</h2><div class="detail-tech">${technologies}</div></section>` : ''}
      ${gallery ? `<section class="detail-section"><h2>${word('معرض المشروع','Project Gallery')}</h2><div class="detail-gallery">${gallery}</div></section>` : ''}
      ${resources ? `<section class="detail-section"><h2>${word('ملفات وموارد المشروع','Project Resources')}</h2><div class="detail-resources">${resources}</div></section>` : ''}
      ${links ? `<section class="detail-section"><h2>${word('روابط المشروع','Project Links')}</h2><div class="detail-links">${links}</div></section>` : ''}
    `;
  }

  async function load() {
    if (!slug) { root.innerHTML = `<p class="detail-error">${word('رابط المشروع غير مكتمل.','Project URL is incomplete.')}</p>`; return; }
    try {
      const res = await fetch('./data/projects.json', {cache:'no-store'});
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const project = (data.projects || []).find(p => p.slug === slug && p.status === 'published');
      if (!project) throw new Error('Project not found');
      render(project);
    } catch (err) {
      console.error(err);
      root.innerHTML = `<p class="detail-error">${word('المشروع غير موجود أو تعذر تحميله.','This project could not be found or loaded.')}<br><a href="index.html#projects">${word('العودة للمشاريع','Back to projects')}</a></p>`;
    }
  }
  document.addEventListener('DOMContentLoaded', load);
  window.addEventListener('portfolio:languagechange', load);
  document.addEventListener('DOMContentLoaded', () => {
    const t = document.getElementById('theme-toggle');
    const saved = localStorage.getItem('omar_portfolio_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    t?.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('omar_portfolio_theme', next);
    });
  });
})();
