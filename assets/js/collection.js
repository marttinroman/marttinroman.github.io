/* Reusable Collection Engine for Blog & Projects (works on file:// and https://) */
(function () {
  function pickLocalized(value, locale) {
    if (!value) { return ''; }
    if (typeof value === 'string') { return value; }
    return value[locale] || value.en || value.es || '';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(isoDate, locale) {
    if (!isoDate) { return ''; }
    const parsed = new Date(`${isoDate}T12:00:00`);
    if (Number.isNaN(parsed.getTime())) { return isoDate; }
    return parsed.toLocaleDateString(locale === 'es' ? 'es-ES' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  /* Lightweight Markdown fallback when CDN marked.js is unavailable offline */
  function fallbackMarkdownToHtml(md) {
    const lines = String(md || '').split('\n');
    let html = '';
    let inList = false;
    let inCode = false;
    let codeBuf = [];

    const closeList = () => {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
    };

    const inlineFormat = (text) => {
      let out = escapeHtml(text);
      out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
      out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
      return out;
    };

    for (const rawLine of lines) {
      const line = rawLine.trimEnd();
      if (line.startsWith('```')) {
        closeList();
        if (inCode) {
          html += `<pre><code>${escapeHtml(codeBuf.join('\n'))}</code></pre>`;
          codeBuf = [];
          inCode = false;
        }
        else {
          inCode = true;
        }
        continue;
      }
      if (inCode) {
        codeBuf.push(rawLine);
        continue;
      }
      if (!line.trim()) {
        closeList();
        continue;
      }
      if (line.startsWith('### ')) {
        closeList();
        html += `<h3>${inlineFormat(line.slice(4))}</h3>`;
      }
      else if (line.startsWith('## ')) {
        closeList();
        html += `<h2>${inlineFormat(line.slice(3))}</h2>`;
      }
      else if (line.startsWith('# ')) {
        closeList();
        html += `<h1>${inlineFormat(line.slice(2))}</h1>`;
      }
      else if (line.startsWith('> ')) {
        closeList();
        html += `<blockquote><p>${inlineFormat(line.slice(2))}</p></blockquote>`;
      }
      else if (/^[-*]\s+/.test(line)) {
        if (!inList) {
          html += '<ul>';
          inList = true;
        }
        html += `<li>${inlineFormat(line.replace(/^[-*]\s+/, ''))}</li>`;
      }
      else {
        closeList();
        html += `<p>${inlineFormat(line)}</p>`;
      }
    }
    closeList();
    if (inCode && codeBuf.length) {
      html += `<pre><code>${escapeHtml(codeBuf.join('\n'))}</code></pre>`;
    }
    return html;
  }

  function renderMarkdownSafe(md) {
    let rawHtml = '';
    if (window.marked && typeof window.marked.parse === 'function') {
      rawHtml = window.marked.parse(String(md || ''));
    }
    else {
      rawHtml = fallbackMarkdownToHtml(md);
    }

    if (window.DOMPurify && typeof window.DOMPurify.sanitize === 'function') {
      return window.DOMPurify.sanitize(rawHtml, {
        USE_PROFILES: { html: true },
      });
    }
    // Safe fallback if DOMPurify didn't load offline
    return fallbackMarkdownToHtml(md);
  }

  function getSafeMediaUrl(url) {
    if (!url || typeof url !== 'string') { return ''; }
    const trimmed = url.trim();
    if (!trimmed) { return ''; }
    if (/^(?:\/|[\w.-]+\/)/.test(trimmed) && !/^[a-z]+:/i.test(trimmed)) {
      return trimmed;
    }
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.href;
      }
    }
    catch {
      return '';
    }
    return '';
  }

  function extractYouTubeId(input) {
    if (!input || typeof input !== 'string') { return ''; }
    const trimmed = input.trim();
    if (/^[\w-]{11}$/.test(trimmed)) {
      return trimmed;
    }
    try {
      const parsed = new URL(trimmed);
      const host = parsed.hostname.replace(/^www\./, '');
      if (host === 'youtu.be') {
        const id = parsed.pathname.split('/').filter(Boolean)[0] || '';
        return /^[\w-]{11}$/.test(id) ? id : '';
      }
      if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
        const vParam = parsed.searchParams.get('v');
        if (vParam && /^[\w-]{11}$/.test(vParam)) {
          return vParam;
        }
        const segments = parsed.pathname.split('/').filter(Boolean);
        if (segments.length >= 2 && ['embed', 'shorts', 'live'].includes(segments[0])) {
          return /^[\w-]{11}$/.test(segments[1]) ? segments[1] : '';
        }
      }
    }
    catch {
      return '';
    }
    return '';
  }

  function resolveMedia(media, locale) {
    if (!media || typeof media !== 'object') { return null; }
    if (typeof media.type === 'string') {
      return media;
    }
    const localized = media[locale] || media.en || media.es;
    return localized && typeof localized === 'object' && typeof localized.type === 'string'
      ? localized
      : null;
  }

  function renderPreviewMedia(rawMedia, locale, href) {
    const media = resolveMedia(rawMedia, locale);
    if (!media) { return null; }
    const alt = pickLocalized(media.alt, locale) || '';
    const safePoster = getSafeMediaUrl(media.poster);

    if (media.type === 'image') {
      const safeSrc = getSafeMediaUrl(media.src);
      if (!safeSrc) { return null; }
      const link = document.createElement('a');
      link.href = href;
      link.setAttribute('data-media-preview', 'image');
      link.className
        = 'block relative w-full aspect-video rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-800';
      const img = document.createElement('img');
      img.src = safeSrc;
      img.alt = alt;
      img.loading = 'lazy';
      img.className
        = 'w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300';
      link.appendChild(img);
      return link;
    }

    if (media.type === 'youtube') {
      const ytId = extractYouTubeId(media.src);
      if (!ytId) { return null; }
      const thumbUrl = safePoster || `https://i.ytimg.com/vi/${encodeURIComponent(ytId)}/hqdefault.jpg`;
      const link = document.createElement('a');
      link.href = href;
      link.setAttribute('data-media-preview', 'youtube');
      link.className
        = 'block relative w-full aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800';
      const img = document.createElement('img');
      img.src = thumbUrl;
      img.alt = alt;
      img.loading = 'lazy';
      img.className
        = 'w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition duration-300';
      link.appendChild(img);

      const overlay = document.createElement('span');
      overlay.className
        = 'absolute inset-0 flex items-center justify-center bg-slate-950/25 group-hover:bg-slate-950/15 transition';
      overlay.innerHTML
        = `<span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/85 text-white text-xs font-mono font-semibold border border-white/15 shadow-lg"><i data-lucide="play" class="w-3.5 h-3.5 fill-current text-sky-400"></i><span>${escapeHtml(window.SiteUI.t('badge_video'))}</span></span>`;
      link.appendChild(overlay);
      return link;
    }

    if (media.type === 'video') {
      const safeSrc = getSafeMediaUrl(media.src);
      if (!safeSrc) { return null; }
      const link = document.createElement('a');
      link.href = href;
      link.setAttribute('data-media-preview', 'video');
      link.className
        = 'block relative w-full aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 border border-slate-200 dark:border-slate-800';

      if (safePoster) {
        const img = document.createElement('img');
        img.src = safePoster;
        img.alt = alt;
        img.loading = 'lazy';
        img.className
          = 'w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition duration-300';
        link.appendChild(img);
      }

      const overlay = document.createElement('span');
      overlay.className
        = 'absolute inset-0 flex items-center justify-center bg-slate-950/25 group-hover:bg-slate-950/15 transition';
      overlay.innerHTML
        = `<span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/85 text-white text-xs font-mono font-semibold border border-white/15 shadow-lg"><i data-lucide="play" class="w-3.5 h-3.5 fill-current text-sky-400"></i><span>${escapeHtml(window.SiteUI.t('badge_video'))}</span></span>`;
      link.appendChild(overlay);
      return link;
    }

    return null;
  }

  function renderDetailMedia(rawMedia, locale) {
    const media = resolveMedia(rawMedia, locale);
    if (!media) { return ''; }
    const alt = pickLocalized(media.alt, locale) || '';
    const caption = pickLocalized(media.caption, locale) || '';
    const safePoster = getSafeMediaUrl(media.poster);
    const captionHtml = caption
      ? `<figcaption class="text-xs font-mono text-slate-500 dark:text-slate-400 text-center">${escapeHtml(caption)}</figcaption>`
      : '';

    if (media.type === 'image') {
      const safeSrc = getSafeMediaUrl(media.src);
      if (!safeSrc) { return ''; }
      return `
        <figure class="space-y-2" data-media-detail="image">
          <div class="w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950">
            <img src="${escapeHtml(safeSrc)}" alt="${escapeHtml(alt)}" class="w-full h-auto object-cover" loading="eager" />
          </div>
          ${captionHtml}
        </figure>
      `;
    }

    if (media.type === 'youtube') {
      const ytId = extractYouTubeId(media.src);
      if (!ytId) { return ''; }
      const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(ytId)}`;
      const thumbUrl = safePoster || `https://i.ytimg.com/vi/${encodeURIComponent(ytId)}/hqdefault.jpg`;

      if (window.location.protocol === 'file:') {
        return `
          <figure class="space-y-2" data-media-detail="youtube-fallback">
            <a href="${escapeHtml(watchUrl)}" target="_blank" rel="noopener noreferrer" class="block relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 group">
              <img src="${escapeHtml(thumbUrl)}" alt="${escapeHtml(alt)}" class="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition" />
              <span class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-950/40">
                <span class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-semibold shadow-lg transition">
                  <i data-lucide="play" class="w-4 h-4 fill-current"></i>
                  <span>${escapeHtml(window.SiteUI.t('watch_on_youtube'))}</span>
                  <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                </span>
              </span>
            </a>
            <p class="text-[11px] font-mono text-amber-600 dark:text-amber-400 text-center">${escapeHtml(window.SiteUI.t('youtube_local_hint'))}</p>
            ${captionHtml}
          </figure>
        `;
      }

      const embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}`;
      return `
        <figure class="space-y-2" data-media-detail="youtube">
          <div class="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 shadow-inner">
            <iframe
              src="${escapeHtml(embedUrl)}"
              title="${escapeHtml(alt || 'YouTube video player')}"
              class="w-full h-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
          </div>
          ${captionHtml}
        </figure>
      `;
    }

    if (media.type === 'video') {
      const safeSrc = getSafeMediaUrl(media.src);
      if (!safeSrc) { return ''; }
      const posterAttr = safePoster ? ` poster="${escapeHtml(safePoster)}"` : '';
      return `
        <figure class="space-y-2" data-media-detail="video">
          <div class="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 shadow-inner">
            <video controls preload="metadata" playsinline${posterAttr} aria-label="${escapeHtml(alt || 'Video player')}" class="w-full h-full object-contain bg-black">
              <source src="${escapeHtml(safeSrc)}" type="video/mp4" />
              <p class="text-xs text-slate-400 p-4">
                <a href="${escapeHtml(safeSrc)}" target="_blank" rel="noopener noreferrer" class="underline text-sky-400">${escapeHtml(window.SiteUI.t('video_file_fallback'))}</a>
              </p>
            </video>
          </div>
          ${captionHtml}
        </figure>
      `;
    }

    return '';
  }

  function getCategoryStyle(cat) {
    const styles = {
      'engineering':
        'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25',
      'ai': 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/25',
      'robotics':
        'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
      'computer-vision':
        'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
      'independent':
        'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25',
      'enterprise':
        'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
    };
    return styles[cat] || 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/25';
  }

  function getCategoryLabel(cat) {
    const keyMap = {
      'all': 'filter_all',
      'engineering': 'cat_engineering',
      'ai': 'cat_ai',
      'robotics': 'cat_robotics',
      'computer-vision': 'cat_computer_vision',
      'independent': 'cat_independent',
      'enterprise': 'cat_enterprise',
    };
    return window.SiteUI.t(keyMap[cat] || cat);
  }

  function initCollectionPage(config) {
    const {
      dataGlobal,
      mode,
      detailPage,
      listPage,
      categories = [],
      readMoreKey,
      backKey,
      collectionTitleKey,
      isProjects = false,
    } = config;

    const rawItems = Array.isArray(window[dataGlobal]) ? window[dataGlobal] : [];
    const items = [...rawItems].sort((a, b) => String(b.date).localeCompare(String(a.date)));

    let activeCategory = 'all';

    function renderFilters() {
      const filtersEl = document.getElementById('collection-filters');
      if (!filtersEl) { return; }

      const allCats = ['all', ...categories];
      filtersEl.innerHTML = '';

      allCats.forEach((cat) => {
        const isActive = cat === activeCategory;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('data-filter', cat);
        btn.setAttribute('aria-pressed', String(isActive));
        btn.className = isActive
          ? 'px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold bg-sky-600 text-white shadow-sm transition cursor-pointer'
          : 'px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-sky-500 transition cursor-pointer';
        btn.textContent = getCategoryLabel(cat);
        btn.addEventListener('click', () => {
          activeCategory = cat;
          renderFilters();
          renderList();
        });
        filtersEl.appendChild(btn);
      });
    }

    function renderCard(item, locale) {
      const title = pickLocalized(item.title, locale);
      const summary = pickLocalized(item.summary, locale);
      const org = pickLocalized(item.organization, locale);
      const href = `${detailPage}?slug=${encodeURIComponent(item.slug)}`;

      const article = document.createElement('article');
      article.className
        = 'group rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-6 hover:border-sky-500/60 transition-all shadow-sm flex flex-col justify-between gap-4';

      const topRow = document.createElement('div');
      topRow.className = 'flex flex-wrap items-center gap-2 text-[11px] font-mono';

      const catBadge = document.createElement('span');
      catBadge.className = `px-2.5 py-0.5 rounded-md border font-semibold ${getCategoryStyle(item.category)}`;
      catBadge.textContent = getCategoryLabel(item.category);
      topRow.appendChild(catBadge);

      if (item.publicSummaryBadge) {
        const pubBadge = document.createElement('span');
        pubBadge.className
          = 'px-2 py-0.5 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300';
        pubBadge.textContent = window.SiteUI.t('badge_nda_review');
        topRow.appendChild(pubBadge);
      }

      const metaText = document.createElement('span');
      metaText.className = 'text-slate-500 dark:text-slate-400 ml-auto';
      metaText.textContent = [formatDate(item.date, locale), item.readTime]
        .filter(Boolean)
        .join(' • ');
      topRow.appendChild(metaText);

      const contentDiv = document.createElement('div');
      contentDiv.className = 'space-y-2.5';

      const heading = document.createElement('h2');
      heading.className
        = 'text-lg md:text-xl font-bold text-slate-900 dark:text-white leading-snug group-hover:text-sky-600 dark:group-hover:text-sky-400 transition';
      const titleLink = document.createElement('a');
      titleLink.href = href;
      titleLink.textContent = title;
      heading.appendChild(titleLink);
      contentDiv.appendChild(heading);

      if (isProjects && org) {
        const orgEl = document.createElement('p');
        orgEl.className = 'text-xs font-mono text-sky-600 dark:text-sky-400 font-medium';
        orgEl.textContent = org;
        contentDiv.appendChild(orgEl);
      }

      const summaryEl = document.createElement('p');
      summaryEl.className = 'text-sm text-slate-600 dark:text-slate-300 leading-relaxed';
      summaryEl.textContent = summary;
      contentDiv.appendChild(summaryEl);

      const bottomRow = document.createElement('div');
      bottomRow.className
        = 'pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3';

      const tagsWrap = document.createElement('div');
      tagsWrap.className = 'flex flex-wrap gap-1.5 text-[11px] font-mono';
      (item.tags || []).slice(0, 4).forEach((tag) => {
        const span = document.createElement('span');
        span.className
          = 'px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300';
        span.textContent = tag;
        tagsWrap.appendChild(span);
      });
      bottomRow.appendChild(tagsWrap);

      const cta = document.createElement('a');
      cta.href = href;
      cta.className
        = 'inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline shrink-0';
      cta.innerHTML = `<span>${escapeHtml(window.SiteUI.t(readMoreKey))}</span><i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>`;
      bottomRow.appendChild(cta);

      const previewMedia = renderPreviewMedia(item.media, locale, href);
      if (previewMedia) {
        article.appendChild(previewMedia);
      }

      article.appendChild(topRow);
      article.appendChild(contentDiv);
      article.appendChild(bottomRow);
      return article;
    }

    function renderList() {
      const container = document.getElementById('collection-list');
      if (!container) { return; }

      const locale = window.SiteUI.getLocale();
      const filtered
        = activeCategory === 'all' ? items : items.filter(i => i.category === activeCategory);

      container.innerHTML = '';

      if (filtered.length === 0) {
        const empty = document.createElement('div');
        empty.className
          = 'rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-sm text-slate-500 dark:text-slate-400';
        empty.textContent = window.SiteUI.t('empty_state');
        container.appendChild(empty);
        return;
      }

      filtered.forEach((item) => {
        container.appendChild(renderCard(item, locale));
      });

      const countEl = document.getElementById('collection-count');
      if (countEl) {
        countEl.textContent = `${filtered.length}`;
      }

      window.SiteUI.refreshIcons();
    }

    function renderNotFound(container) {
      container.innerHTML = `
        <div class="rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-8 md:p-12 text-center space-y-4">
          <div class="w-12 h-12 mx-auto rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <i data-lucide="file-question" class="w-6 h-6"></i>
          </div>
          <h1 class="text-2xl font-bold text-slate-900 dark:text-white">${escapeHtml(window.SiteUI.t('not_found_title'))}</h1>
          <p class="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">${escapeHtml(window.SiteUI.t('not_found_desc'))}</p>
          <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a href="${escapeHtml(listPage)}" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-medium transition">
              <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i>
              <span>${escapeHtml(window.SiteUI.t(backKey))}</span>
            </a>
            <a href="../index.html" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-mono font-medium hover:border-sky-500 transition">
              <i data-lucide="home" class="w-3.5 h-3.5"></i>
              <span>${escapeHtml(window.SiteUI.t('back_home'))}</span>
            </a>
          </div>
        </div>
      `;
      window.SiteUI.refreshIcons();
    }

    function renderDetail() {
      const container = document.getElementById('detail-container');
      const breadcrumbEl = document.getElementById('detail-breadcrumb');
      const navFooterEl = document.getElementById('detail-pagination');
      if (!container) { return; }

      const locale = window.SiteUI.getLocale();
      const params = new URLSearchParams(window.location.search);
      const slug = params.get('slug') || '';
      const idx = items.findIndex(i => i.slug === slug);

      if (idx === -1) {
        if (breadcrumbEl) { breadcrumbEl.innerHTML = ''; }
        if (navFooterEl) { navFooterEl.innerHTML = ''; }
        renderNotFound(container);
        return;
      }

      const item = items[idx];
      const title = pickLocalized(item.title, locale);
      const summary = pickLocalized(item.summary, locale);
      const body = pickLocalized(item.body, locale);
      const org = pickLocalized(item.organization, locale);
      const role = pickLocalized(item.role, locale);

      document.title = `${title} | Marttin Roman`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && summary) { metaDesc.setAttribute('content', summary); }

      if (breadcrumbEl) {
        breadcrumbEl.innerHTML = `
          <a href="../index.html" class="hover:text-sky-600 dark:hover:text-sky-400 transition">${escapeHtml(window.SiteUI.t('nav_home'))}</a>
          <span class="text-slate-400">/</span>
          <a href="${escapeHtml(listPage)}" class="hover:text-sky-600 dark:hover:text-sky-400 transition">${escapeHtml(window.SiteUI.t(collectionTitleKey))}</a>
          <span class="text-slate-400">/</span>
          <span class="text-slate-800 dark:text-slate-200 font-medium truncate max-w-[260px] sm:max-w-md">${escapeHtml(title)}</span>
        `;
      }

      const extraMetaHtml = isProjects
        ? `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
            ${
  org
    ? `<div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                    <div class="text-[10px] font-mono uppercase tracking-wider text-slate-500">${escapeHtml(window.SiteUI.t('label_org'))}</div>
                    <div class="text-xs font-medium text-slate-800 dark:text-slate-200 mt-0.5">${escapeHtml(org)}</div>
                   </div>`
    : ''
  }
            ${
  role
    ? `<div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                    <div class="text-[10px] font-mono uppercase tracking-wider text-slate-500">${escapeHtml(window.SiteUI.t('label_role'))}</div>
                    <div class="text-xs font-medium text-slate-800 dark:text-slate-200 mt-0.5">${escapeHtml(role)}</div>
                   </div>`
    : ''
  }
          </div>
        `
        : '';

      const actionLinksHtml = [
        item.repoUrl
          ? `<a href="${escapeHtml(item.repoUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-medium transition shadow-sm">
               <span>${escapeHtml(window.SiteUI.t('btn_inspect_repo'))}</span>
               <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
             </a>`
          : '',
        item.demoUrl
          ? `<a href="${escapeHtml(item.demoUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs font-mono font-medium hover:border-sky-500 transition shadow-sm">
               <span>${escapeHtml(window.SiteUI.t('btn_live_demo'))}</span>
               <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
             </a>`
          : '',
      ]
        .filter(Boolean)
        .join('');

      const tagsHtml = (item.tags || [])
        .map(
          tag =>
            `<span class="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-mono">${escapeHtml(tag)}</span>`,
        )
        .join('');

      const detailMediaHtml = renderDetailMedia(item.media, locale);
      const bodyHtml = renderMarkdownSafe(body);

      container.innerHTML = `
        <article class="rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-6 md:p-10 shadow-md space-y-6">
          <header class="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div class="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span class="px-2.5 py-1 rounded-md border font-semibold ${getCategoryStyle(item.category)}">${escapeHtml(getCategoryLabel(item.category))}</span>
              ${
  item.publicSummaryBadge
    ? `<span class="px-2.5 py-1 rounded-md border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${escapeHtml(window.SiteUI.t('badge_nda_review'))}</span>`
    : ''
  }
              <span class="text-slate-500 dark:text-slate-400">${escapeHtml([formatDate(item.date, locale), item.readTime].filter(Boolean).join(' • '))}</span>
            </div>

            <h1 class="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">${escapeHtml(title)}</h1>

            <p class="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(summary)}</p>

            ${extraMetaHtml}

            <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div class="flex flex-wrap gap-2">${tagsHtml}</div>
              ${actionLinksHtml ? `<div class="flex flex-wrap gap-2">${actionLinksHtml}</div>` : ''}
            </div>
          </header>

          ${detailMediaHtml}

          <div class="article-content space-y-4 text-sm md:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            ${bodyHtml}
          </div>
        </article>
      `;

      if (navFooterEl) {
        const prevItem = idx > 0 ? items[idx - 1] : null;
        const nextItem = idx < items.length - 1 ? items[idx + 1] : null;

        navFooterEl.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-3">
            <a href="${escapeHtml(listPage)}" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs font-mono font-medium hover:border-sky-500 transition shadow-sm">
              <i data-lucide="arrow-left" class="w-3.5 h-3.5 text-sky-500"></i>
              <span>${escapeHtml(window.SiteUI.t(backKey))}</span>
            </a>
            <a href="../index.html" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs font-mono font-medium hover:border-sky-500 transition shadow-sm">
              <i data-lucide="home" class="w-3.5 h-3.5 text-sky-500"></i>
              <span>${escapeHtml(window.SiteUI.t('back_home'))}</span>
            </a>
          </div>
          ${
  prevItem || nextItem
    ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  ${
  prevItem
    ? `<a href="${escapeHtml(detailPage)}?slug=${encodeURIComponent(prevItem.slug)}" class="p-4 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-sky-500 transition block">
                           <div class="text-[11px] font-mono text-slate-500 mb-1">← ${escapeHtml(window.SiteUI.t('label_prev'))}</div>
                           <div class="text-sm font-semibold text-slate-900 dark:text-white">${escapeHtml(pickLocalized(prevItem.title, locale))}</div>
                         </a>`
    : '<div></div>'
  }
                  ${
  nextItem
    ? `<a href="${escapeHtml(detailPage)}?slug=${encodeURIComponent(nextItem.slug)}" class="p-4 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-sky-500 transition block sm:text-right">
                           <div class="text-[11px] font-mono text-slate-500 mb-1">${escapeHtml(window.SiteUI.t('label_next'))} →</div>
                           <div class="text-sm font-semibold text-slate-900 dark:text-white">${escapeHtml(pickLocalized(nextItem.title, locale))}</div>
                         </a>`
    : '<div></div>'
  }
                 </div>`
    : ''
  }
        `;
      }

      window.SiteUI.refreshIcons();
    }

    const run = () => {
      if (mode === 'list') {
        renderFilters();
        renderList();
      }
      else {
        renderDetail();
      }
    };

    window.SiteUI.onLocaleChange(run);
    run();
  }

  window.CollectionEngine = { init: initCollectionPage };
})();
