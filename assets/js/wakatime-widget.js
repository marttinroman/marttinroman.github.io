/**
 * Lightweight, zero-dependency, bilingual (ES/EN), light/dark Coding Activity widget
 * for marttinroman.github.io. Supports:
 * 1) Distinct color per item
 * 2) Bar <-> Pie chart toggle
 * 3) Expand in window (modal overlay)
 * 4) Expand to fullscreen (requestFullscreen)
 */
(function () {
  const COPY = {
    es: {
      title: 'Actividad de Código',
      subtitle: 'Resumen público agregado (últimos {days} días)',
      hours: 'Horas',
      dailyAvg: 'Promedio / día',
      streak: 'Racha',
      days: 'días',
      topLanguages: 'Principales lenguajes',
      updated: 'Actualizado',
      empty: 'Datos de actividad aún no exportados.',
      bar: 'Barras',
      pie: 'Torta',
      expand: 'Expandir',
      close: 'Cerrar',
      exitFullscreen: 'Salir',
    },
    en: {
      title: 'Coding Activity',
      subtitle: 'Sanitized public summary (last {days} days)',
      hours: 'Hours',
      dailyAvg: 'Avg / day',
      streak: 'Streak',
      days: 'days',
      topLanguages: 'Top languages',
      updated: 'Updated',
      empty: 'Activity data not exported yet.',
      bar: 'Bar',
      pie: 'Pie',
      expand: 'Expand',
      close: 'Close',
      exitFullscreen: 'Exit',
    },
  };

  const PALETTE = [
    '#10b981', // emerald
    '#38bdf8', // sky
    '#a78bfa', // violet
    '#f59e0b', // amber
    '#fb7185', // rose
    '#2dd4bf', // teal
    '#818cf8', // indigo
    '#f97316', // orange
  ];

  const HEAT_COLORS = {
    light: ['#e2e8f0', '#bbf7d0', '#4ade80', '#16a34a', '#166534'],
    dark: ['#1e293b', '#14532d', '#15803d', '#22c55e', '#86efac'],
  };

  const state = {
    mode: 'bar',
    expanded: false,
    isFullscreen: false,
  };

  function detectLang() {
    const htmlLang = (document.documentElement.lang || '').toLowerCase();
    return htmlLang.startsWith('en') ? 'en' : 'es';
  }

  function isDarkMode() {
    return (
      document.documentElement.classList.contains('dark')
      || document.body.classList.contains('dark')
      || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
    );
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll('\'', '&#39;');
  }

  function applyFullscreenStyles(el) {
    const lang = detectLang();
    const t = COPY[lang];
    const dark = isDarkMode();
    const bg = dark ? '#0f172a' : '#ffffff';
    const fg = dark ? '#f1f5f9' : '#0f172a';
    const cardEl = el.querySelector('[data-waka-card]');
    const fsBtn = el.querySelector('[data-waka-fullscreen]');
    const pieWrap = el.querySelector('[data-waka-pie-wrap]');
    const pieSvg = el.querySelector('[data-waka-pie-svg]');
    const langsWrap = el.querySelector('[data-waka-langs-wrap]');
    const isLarge = state.expanded || state.isFullscreen;

    if (cardEl) {
      if (state.isFullscreen) {
        cardEl.style.cssText = `width:100vw;height:100vh;box-sizing:border-box;display:flex;flex-direction:column;overflow:auto;background:${bg};color:${fg};padding:24px;border:none;border-radius:0;`;
      }
      else if (state.expanded) {
        cardEl.style.cssText = `position:fixed;inset:16px;z-index:50;display:flex;flex-direction:column;overflow:hidden;background:${bg};color:${fg};border:1px solid rgba(148,163,184,0.4);border-radius:16px;padding:24px;box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);`;
      }
      else {
        cardEl.style.cssText = `border:1px solid rgba(148,163,184,0.3);border-radius:12px;padding:20px;background:${bg};color:${fg};`;
      }
    }
    if (fsBtn) {
      fsBtn.textContent = state.isFullscreen ? t.exitFullscreen : '⛶';
    }
    if (langsWrap) {
      langsWrap.style.cssText = isLarge ? 'flex:1;min-height:0;display:flex;flex-direction:column;' : '';
    }
    if (pieWrap) {
      pieWrap.style.cssText = isLarge
        ? 'flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;'
        : '';
    }
    if (pieSvg) {
      pieSvg.style.cssText = isLarge
        ? 'display:block;margin:0 auto;width:100%;height:100%;max-height:62vh;'
        : 'display:block;margin:0 auto;width:170px;height:170px;';
    }
  }

  function renderPieSvg(items, size) {
    const total = items.reduce((sum, it) => sum + (Number(it.hours) || Number(it.percent) || 0), 0);
    if (!total) { return ''; }
    const r = 36;
    const c = 2 * Math.PI * r;
    let offset = 0;
    const slices = items
      .map((item, idx) => {
        const val = Number(item.hours) || Number(item.percent) || 0;
        const len = (val / total) * c;
        const color = PALETTE[idx % PALETTE.length];
        const seg = `<circle cx="50" cy="50" r="${r}" fill="none" stroke="${color}" stroke-width="18" stroke-dasharray="${len.toFixed(2)} ${c.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 50 50)"><title>${escapeHtml(item.name)}: ${escapeHtml(item.percent)}%</title></circle>`;
        offset += len;
        return seg;
      })
      .join('');
    return `<svg data-waka-pie-svg="1" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Languages pie chart" style="display:block;margin:0 auto;${size === 'fill' ? 'width:100%;height:100%;max-height:62vh;' : `width:${size}px;height:${size}px;`}">${slices}</svg>`;
  }

  function renderWidget(containerId) {
    const el = document.getElementById(containerId || 'coding-activity');
    if (!el) { return; }

    const lang = detectLang();
    const t = COPY[lang];
    const data = window.WAKATIME_DATA;

    if (!data || !data.totals) {
      el.innerHTML = `<div class="waka-widget-empty">${escapeHtml(t.empty)}</div>`;
      return;
    }

    const dark = isDarkMode();
    const palette = dark ? HEAT_COLORS.dark : HEAT_COLORS.light;
    const heatHtml = (data.heatmap || [])
      .slice(-180)
      .map(
        d =>
          `<span title="${escapeHtml(d.date)}: ${escapeHtml(d.hours)}h" style="display:inline-block;width:11px;height:11px;border-radius:2px;background:${palette[d.level] || palette[0]};"></span>`,
      )
      .join('');

    const langs = (data.languages || []).slice(0, 6);
    let langsBody = '';
    if (langs.length > 0) {
      if (state.mode === 'bar') {
        langsBody = langs
          .map((l, idx) => {
            const color = PALETTE[idx % PALETTE.length];
            return `
              <div style="margin-bottom:8px;">
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px;">
                  <span style="display:inline-flex;align-items:center;gap:6px;">
                    <span style="display:inline-block;width:8px;height:8px;border-radius:999px;background:${color};"></span>
                    ${escapeHtml(l.name)}
                  </span>
                  <span>${escapeHtml(l.hours)}h · ${escapeHtml(l.percent)}%</span>
                </div>
                <div style="height:6px;border-radius:999px;background:rgba(148,163,184,0.25);overflow:hidden;">
                  <div style="height:100%;width:${Math.min(100, Math.max(2, Number(l.percent) || 0))}%;background:${color};border-radius:999px;"></div>
                </div>
              </div>`;
          })
          .join('');
      }
      else {
        const legend = langs
          .map((l, idx) => {
            const color = PALETTE[idx % PALETTE.length];
            return `<span style="display:inline-flex;align-items:center;gap:5px;font-size:11px;"><span style="width:8px;height:8px;border-radius:999px;background:${color};display:inline-block;"></span>${escapeHtml(l.name)} (${escapeHtml(l.percent)}%)</span>`;
          })
          .join('');
        langsBody = `
          <div style="display:flex;flex-direction:column;align-items:center;gap:12px;${state.expanded || state.isFullscreen ? 'flex:1;min-height:0;' : ''}">
            <div data-waka-pie-wrap="1" style="${state.expanded || state.isFullscreen ? 'flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;' : ''}">
              ${renderPieSvg(langs, state.expanded || state.isFullscreen ? 'fill' : 170)}
            </div>
            <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px 14px;flex-shrink:0;">${legend}</div>
          </div>`;
      }
    }

    const bg = dark ? '#0f172a' : '#ffffff';
    const fg = dark ? '#f1f5f9' : '#0f172a';
    const btnStyle
      = 'cursor:pointer;border:1px solid rgba(148,163,184,0.4);border-radius:6px;padding:3px 8px;font-size:11px;background:transparent;color:inherit;';
    const activeBtnStyle
      = 'cursor:pointer;border:1px solid #10b981;border-radius:6px;padding:3px 8px;font-size:11px;background:#10b981;color:#ffffff;';
    const isLarge = state.expanded || state.isFullscreen;
    const cardStyle = state.expanded
      ? `position:fixed;inset:16px;z-index:50;display:flex;flex-direction:column;overflow:hidden;background:${bg};color:${fg};border:1px solid rgba(148,163,184,0.4);border-radius:16px;padding:24px;box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);`
      : state.isFullscreen
        ? `width:100%;height:100%;display:flex;flex-direction:column;overflow:hidden;background:${bg};color:${fg};padding:24px;`
        : `border:1px solid rgba(148,163,184,0.3);border-radius:12px;padding:20px;background:${bg};color:${fg};`;

    const backdrop = state.expanded
      ? '<div data-waka-backdrop="1" style="position:fixed;inset:0;z-index:40;background:rgba(2,6,23,0.65);backdrop-filter:blur(4px);"></div>'
      : '';

    el.innerHTML = `
      ${backdrop}
      <div class="waka-widget" data-waka-card="1" style="${cardStyle}">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <div>
            <h3 style="margin:0;font-size:18px;">${escapeHtml(t.title)}</h3>
            <p style="margin:4px 0 0;font-size:12px;opacity:0.75;">${escapeHtml(t.subtitle.replace('{days}', String(data.windowDays || 365)))} · ${escapeHtml(t.updated)}: ${escapeHtml(data.generatedAt || '')}</p>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" data-waka-mode="bar" style="${state.mode === 'bar' ? activeBtnStyle : btnStyle}">${escapeHtml(t.bar)}</button>
            <button type="button" data-waka-mode="pie" style="${state.mode === 'pie' ? activeBtnStyle : btnStyle}">${escapeHtml(t.pie)}</button>
            <button type="button" data-waka-expand="1" style="${btnStyle}">${escapeHtml(state.expanded ? t.close : t.expand)}</button>
            <button type="button" data-waka-fullscreen="1" style="${btnStyle}">${escapeHtml(state.isFullscreen ? t.exitFullscreen : '⛶')}</button>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px;margin-bottom:16px;">
          <div><div style="font-size:11px;opacity:0.7;">${escapeHtml(t.hours)}</div><div style="font-size:20px;font-weight:600;">${escapeHtml(data.totals.hours)}h</div></div>
          <div><div style="font-size:11px;opacity:0.7;">${escapeHtml(t.dailyAvg)}</div><div style="font-size:20px;font-weight:600;">${escapeHtml(data.totals.dailyAverageHours)}h</div></div>
          <div><div style="font-size:11px;opacity:0.7;">${escapeHtml(t.streak)}</div><div style="font-size:20px;font-weight:600;">${escapeHtml(data.totals.currentStreakDays)} ${escapeHtml(t.days)}</div></div>
        </div>
        ${heatHtml ? `<div style="display:flex;flex-wrap:wrap;gap:3px;margin-bottom:16px;" aria-label="Activity heatmap">${heatHtml}</div>` : ''}
        ${langsBody ? `<div data-waka-langs-wrap="1" style="${isLarge ? 'flex:1;min-height:0;display:flex;flex-direction:column;' : ''}"><div style="font-size:12px;font-weight:600;margin-bottom:8px;flex-shrink:0;">${escapeHtml(t.topLanguages)}</div>${langsBody}</div>` : ''}
      </div>
    `;

    el.querySelectorAll('[data-waka-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.getAttribute('data-waka-mode') || 'bar';
        renderWidget(containerId);
      });
    });

    const expandBtn = el.querySelector('[data-waka-expand]');
    if (expandBtn) {
      expandBtn.addEventListener('click', () => {
        state.expanded = !state.expanded;
        renderWidget(containerId);
      });
    }

    const backdropEl = el.querySelector('[data-waka-backdrop]');
    if (backdropEl) {
      backdropEl.addEventListener('click', () => {
        state.expanded = false;
        renderWidget(containerId);
      });
    }

    const fsBtn = el.querySelector('[data-waka-fullscreen]');
    const cardEl = el.querySelector('[data-waka-card]');
    if (fsBtn && cardEl) {
      fsBtn.addEventListener('click', () => {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        else if (cardEl.requestFullscreen) {
          cardEl.requestFullscreen().catch(() => {});
        }
      });
    }
  }

  window.renderWakaTimeWidget = renderWidget;
  function initWidget() {
    renderWidget('coding-activity');
    if (window.MutationObserver && document.documentElement) {
      const observer = new MutationObserver(() => renderWidget('coding-activity'));
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['lang', 'class'],
      });
    }
    document.addEventListener('fullscreenchange', () => {
      const container = document.getElementById('coding-activity');
      state.isFullscreen = Boolean(document.fullscreenElement);
      if (container && container.querySelector('[data-waka-card]')) {
        // Update styles in-place so we never tear down the active fullscreenElement
        applyFullscreenStyles(container);
      }
      else {
        renderWidget('coding-activity');
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.expanded) {
        state.expanded = false;
        renderWidget('coding-activity');
      }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWidget);
  }
  else {
    initWidget();
  }
})();
