/**
 * Lightweight, zero-dependency, bilingual (ES/EN), light/dark Coding Activity widget
 * for marttinroman.github.io. Reads sanitized data from window.WAKATIME_DATA.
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
    },
  };

  const HEAT_COLORS = {
    light: ['#e2e8f0', '#bbf7d0', '#4ade80', '#16a34a', '#166534'],
    dark: ['#1e293b', '#14532d', '#15803d', '#22c55e', '#86efac'],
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

    const palette = isDarkMode() ? HEAT_COLORS.dark : HEAT_COLORS.light;
    const heatHtml = (data.heatmap || [])
      .slice(-180)
      .map(
        d =>
          `<span title="${escapeHtml(d.date)}: ${escapeHtml(d.hours)}h" style="display:inline-block;width:11px;height:11px;border-radius:2px;background:${palette[d.level] || palette[0]};"></span>`,
      )
      .join('');

    const langsHtml = (data.languages || [])
      .slice(0, 5)
      .map(
        l => `
          <div style="margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px;">
              <span>${escapeHtml(l.name)}</span>
              <span>${escapeHtml(l.percent)}%</span>
            </div>
            <div style="height:6px;border-radius:999px;background:rgba(148,163,184,0.25);overflow:hidden;">
              <div style="height:100%;width:${Math.min(100, Math.max(2, Number(l.percent) || 0))}%;background:#10b981;border-radius:999px;"></div>
            </div>
          </div>`,
      )
      .join('');

    el.innerHTML = `
      <div class="waka-widget" style="border:1px solid rgba(148,163,184,0.3);border-radius:12px;padding:20px;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <div>
            <h3 style="margin:0;font-size:18px;">${escapeHtml(t.title)}</h3>
            <p style="margin:4px 0 0;font-size:12px;opacity:0.75;">${escapeHtml(t.subtitle.replace('{days}', String(data.windowDays || 365)))}</p>
          </div>
          <span style="font-size:11px;opacity:0.7;">${escapeHtml(t.updated)}: ${escapeHtml(data.generatedAt || '')}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px;margin-bottom:16px;">
          <div><div style="font-size:11px;opacity:0.7;">${escapeHtml(t.hours)}</div><div style="font-size:20px;font-weight:600;">${escapeHtml(data.totals.hours)}h</div></div>
          <div><div style="font-size:11px;opacity:0.7;">${escapeHtml(t.dailyAvg)}</div><div style="font-size:20px;font-weight:600;">${escapeHtml(data.totals.dailyAverageHours)}h</div></div>
          <div><div style="font-size:11px;opacity:0.7;">${escapeHtml(t.streak)}</div><div style="font-size:20px;font-weight:600;">${escapeHtml(data.totals.currentStreakDays)} ${escapeHtml(t.days)}</div></div>
        </div>
        ${heatHtml ? `<div style="display:flex;flex-wrap:wrap;gap:3px;margin-bottom:16px;" aria-label="Activity heatmap">${heatHtml}</div>` : ''}
        ${langsHtml ? `<div><div style="font-size:12px;font-weight:600;margin-bottom:8px;">${escapeHtml(t.topLanguages)}</div>${langsHtml}</div>` : ''}
      </div>
    `;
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
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWidget);
  }
  else {
    initWidget();
  }
})();
