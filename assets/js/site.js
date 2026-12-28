/* Shared UI, Theme, and Bilingual i18n controller for marttinroman.github.io */
(function () {
  const SITE_I18N = {
    en: {
      nav_home: 'Home',
      nav_blog: 'Blog',
      nav_projects: 'Projects',
      footer_hosted: 'Hosted on GitHub Pages',
      footer_remote: 'Remote Ready',
      back_home: 'Back to Home',
      back_blog: 'Back to Blog',
      back_projects: 'Back to Projects',
      read_more_blog: 'Read article',
      read_more_projects: 'View project',
      filter_all: 'All',
      cat_engineering: 'Engineering',
      cat_ai: 'AI',
      cat_robotics: 'Robotics',
      cat_computer_vision: 'Computer Vision',
      cat_independent: 'Own & Open Source',
      cat_enterprise: 'Enterprise',
      badge_enterprise: 'Enterprise',
      badge_nda_review: 'Public Summary',
      label_role: 'Role',
      label_org: 'Organization',
      label_date: 'Published',
      label_read_time: 'Read time',
      label_prev: 'Previous',
      label_next: 'Next',
      btn_inspect_repo: 'Inspect Repository',
      btn_live_demo: 'Live Demo',
      empty_state: 'No entries found for this filter yet.',
      not_found_title: 'Entry not found',
      not_found_desc:
        'The requested article or project does not exist or the link may be outdated.',
      blog_eyebrow: 'Daily Technical Notes',
      blog_title: 'Engineering, AI, Robotics & Computer Vision Blog',
      blog_subtitle:
        'Short daily notes, practical insights, and lessons learned. Click any title to read the full post.',
      projects_eyebrow: 'Portfolio Archive',
      projects_title: 'Projects & Case Studies',
      projects_subtitle:
        'Own open-source projects and public summaries of enterprise engineering work. Click any project to read the full details.',
      badge_video: 'Video',
      watch_on_youtube: 'Watch on YouTube',
      video_file_fallback: 'Open video directly',
      youtube_local_hint:
        'Embedded YouTube players may be restricted on local file:// URLs. Open on YouTube or preview via http://localhost.',
    },
    es: {
      nav_home: 'Inicio',
      nav_blog: 'Blog',
      nav_projects: 'Proyectos',
      footer_hosted: 'Publicado en GitHub Pages',
      footer_remote: 'Disponible para Trabajo Remoto',
      back_home: 'Volver al Inicio',
      back_blog: 'Volver al Blog',
      back_projects: 'Volver a Proyectos',
      read_more_blog: 'Leer artículo',
      read_more_projects: 'Ver proyecto',
      filter_all: 'Todos',
      cat_engineering: 'Ingeniería',
      cat_ai: 'IA',
      cat_robotics: 'Robótica',
      cat_computer_vision: 'Computer Vision',
      cat_independent: 'Propios / Open Source',
      cat_enterprise: 'Empresariales',
      badge_enterprise: 'Empresarial',
      badge_nda_review: 'Resumen Público',
      label_role: 'Rol',
      label_org: 'Organización',
      label_date: 'Publicado',
      label_read_time: 'Lectura',
      label_prev: 'Anterior',
      label_next: 'Siguiente',
      btn_inspect_repo: 'Inspeccionar Repositorio',
      btn_live_demo: 'Ver Demo',
      empty_state: 'No hay entradas para este filtro todavía.',
      not_found_title: 'Entrada no encontrada',
      not_found_desc:
        'El artículo o proyecto solicitado no existe o el enlace puede estar desactualizado.',
      blog_eyebrow: 'Notas Técnicas Diarias',
      blog_title: 'Blog de Ingeniería, IA, Robótica y Computer Vision',
      blog_subtitle:
        'Publicaciones cortas diarias, aprendizajes prácticos y arquitectura. Haz clic en cualquier título para leer el texto completo.',
      projects_eyebrow: 'Archivo de Portafolio',
      projects_title: 'Proyectos y Casos de Estudio',
      projects_subtitle:
        'Proyectos propios open-source y resúmenes públicos de proyectos empresariales. Haz clic en cualquiera para ver el detalle completo.',
      badge_video: 'Video',
      watch_on_youtube: 'Ver en YouTube',
      video_file_fallback: 'Abrir video directamente',
      youtube_local_hint:
        'Los reproductores incrustados de YouTube pueden estar restringidos en URLs locales file://. Ábrelo en YouTube o previsualiza con http://localhost.',
    },
  };

  const listeners = [];

  function readStorage(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    }
    catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    }
    catch {
      // Ignore storage errors (e.g., private browsing / strict file:// policies)
    }
  }

  let currentLocale = readStorage('preferred_locale', 'en') === 'es' ? 'es' : 'en';

  function t(key) {
    const dict = SITE_I18N[currentLocale] || SITE_I18N.en;
    return dict[key] || SITE_I18N.en[key] || key;
  }

  function applyTranslations() {
    document.documentElement.setAttribute('lang', currentLocale);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (SITE_I18N[currentLocale] && SITE_I18N[currentLocale][key]) {
        el.textContent = SITE_I18N[currentLocale][key];
      }
    });

    const langLabel = document.getElementById('lang-label');
    if (langLabel) {
      langLabel.textContent = currentLocale === 'en' ? 'EN ▾' : 'ES ▾';
    }
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function setLanguage(locale) {
    currentLocale = locale === 'es' ? 'es' : 'en';
    writeStorage('preferred_locale', currentLocale);
    applyTranslations();
    listeners.forEach(cb => cb(currentLocale));
    refreshIcons();
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.contains('dark');
    if (isDark) {
      document.documentElement.classList.remove('dark');
      writeStorage('preferred_theme', 'light');
    }
    else {
      document.documentElement.classList.add('dark');
      writeStorage('preferred_theme', 'dark');
    }
    refreshIcons();
  }

  function initControls() {
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setLanguage(currentLocale === 'en' ? 'es' : 'en');
      });
    }

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', toggleTheme);
    }

    applyTranslations();
    refreshIcons();
  }

  window.SiteUI = {
    getLocale: () => currentLocale,
    setLanguage,
    toggleTheme,
    t,
    refreshIcons,
    onLocaleChange: (cb) => {
      if (typeof cb === 'function') { listeners.push(cb); }
    },
    init: initControls,
  };
})();
