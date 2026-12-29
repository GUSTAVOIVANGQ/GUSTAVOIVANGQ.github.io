// Estado global de idioma y filtro activo
let currentLang = 'es';
let currentFilter = 'all';

// Diccionario de traducciones ES / EN
const translations = {
  es: {
    'meta.title': 'Gustavo Iván García Quiroz | Ingeniería de datos, NLP y desarrollo',
    'meta.description': 'Portafolio de Gustavo Iván García Quiroz: ingeniería de datos, procesamiento de lenguaje natural y desarrollo web y móvil. Autor de FlowCode para Android.',
    'nav.skip': 'Saltar al contenido',
    'nav.about': 'Sobre mí',
    'nav.projects': 'Proyectos',
    'nav.experience': 'Experiencia',
    'nav.stack': 'Stack',
    'nav.contact': 'Contacto',
    'hero.badge': 'Disponible para proyectos y oportunidades de ingeniería',
    'hero.headline': 'Ingeniería en Sistemas Computacionales · Datos, NLP y desarrollo full-stack y móvil',
    'hero.bio': 'Construyo pipelines de datos en Python y R, modelos de lenguaje natural con BERT y RoBERTa, automatización documental con OCR, aplicaciones web y herramientas para Android en Flutter.',
    'hero.ctaProjects': 'Ver proyectos',
    'hero.copyEmail': 'Copiar correo',
    'projects.eyebrow': 'Portafolio Técnico',
    'projects.title': 'Proyectos Destacados',
    'projects.subtitle': 'Una app para Android, modelos de lenguaje natural y sistemas de datos hechos en el trabajo y en la carrera.',
    'filter.all': 'Todos',
    'filter.mobile': 'Móvil',
    'filter.nlp': 'NLP & IA',
    'filter.data': 'Datos & Web',
    'exp.eyebrow': 'Trayectoria',
    'exp.title': 'Experiencia y Formación',
    'exp.crt.org': 'Comisión Reguladora de Telecomunicaciones (CRT)',
    'exp.crt.role': 'Enlace de Apoyo en Prestaciones · Funciones de ingeniería de datos y desarrollo web',
    'exp.crt.date': 'Mar 2026 – Actualidad',
    'exp.crt.subrole': 'Enlace de Apoyo en Prestaciones (Jun 2026 – Actualidad) · Estancia Profesional (Mar – May 2026)',
    'exp.crt.b1': 'Diseño y mantenimiento de pipelines de datos en Python y R para procesamiento estadístico a gran escala.',
    'exp.crt.b2': 'Contenerización y despliegue de flujos de automatización sobre Red Hat Enterprise Linux (RHEL) con Docker y Podman.',
    'exp.crt.b3': 'Desarrollo de herramientas web interactivas en producción para consulta y visualización de indicadores.',
    'exp.cenac.org': 'Centro Nacional de Cálculo (CENAC - IPN)',
    'exp.cenac.role': 'Desarrollador de IA y NLP (Servicio Social)',
    'exp.cenac.date': 'Mar – Dic 2026',
    'exp.cenac.b1': 'Desarrollo de un sistema multiagente en Python con Azure OpenAI para leer documentos administrativos y extraer sus datos.',
    'exp.cenac.b2': 'Integración de OCR y técnicas de NLP para automatizar la captura estructurada de documentos administrativos.',
    'exp.escom.org': 'Escuela Superior de Cómputo (ESCOM - IPN)',
    'exp.escom.role': 'Ingeniería en Sistemas Computacionales',
    'exp.escom.date': 'IPN · México',
    'exp.escom.desc': 'Formación en ingeniería de software, sistemas distribuidos, compiladores, inteligencia artificial y procesamiento de lenguaje natural. Inglés B2 (CENLEX-IPN), por cursar el nivel Avanzado 6.',
    'stack.eyebrow': 'Tecnologías',
    'stack.title': 'Stack Tecnológico',
    'stack.languages': 'Lenguajes',
    'stack.ai': 'IA, Datos & NLP',
    'stack.web': 'Móvil & Web',
    'stack.devops': 'Infraestructura & DevOps',
    'contact.eyebrow': 'Contacto Directo',
    'contact.title': '¿Hablamos sobre un proyecto o vacante?',
    'contact.subtitle': 'Si deseas conversar sobre ingeniería de datos, NLP, desarrollo full-stack/móvil o colaboraciones técnicas, escríbeme por correo, WhatsApp, Telegram o LinkedIn.',
    'contact.copyBtn': 'Copiar',
    'contact.emailBtn': 'Enviar correo',
    'footer.privacy': 'Privacidad de FlowCode',
    'toast.copied': 'Correo copiado al portapapeles',
  },
  en: {
    'meta.title': 'Gustavo Iván García Quiroz | Data engineering, NLP and development',
    'meta.description': 'Portfolio of Gustavo Iván García Quiroz: data engineering, natural language processing, and web and mobile development. Author of FlowCode for Android.',
    'nav.skip': 'Skip to content',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.stack': 'Stack',
    'nav.contact': 'Contact',
    'hero.badge': 'Open to engineering roles & technical collaborations',
    'hero.headline': 'Computer Systems Engineering · Data, NLP, full-stack and mobile development',
    'hero.bio': 'I build data pipelines in Python and R, natural language models with BERT and RoBERTa, OCR document automation, web applications, and Android tools in Flutter.',
    'hero.ctaProjects': 'View projects',
    'hero.copyEmail': 'Copy email',
    'projects.eyebrow': 'Technical Portfolio',
    'projects.title': 'Featured Projects',
    'projects.subtitle': 'An Android app, natural language models, and data systems built at work and during my degree.',
    'filter.all': 'All',
    'filter.mobile': 'Mobile',
    'filter.nlp': 'NLP & AI',
    'filter.data': 'Data & Web',
    'exp.eyebrow': 'Background',
    'exp.title': 'Experience & Education',
    'exp.crt.org': 'Comisión Reguladora de Telecomunicaciones (CRT)',
    'exp.crt.role': 'Benefits Support Liaison · Data engineering and web development duties',
    'exp.crt.date': 'Mar 2026 – Present',
    'exp.crt.subrole': 'Benefits Support Liaison (Jun 2026 – Present) · Professional Internship (Mar – May 2026)',
    'exp.crt.b1': 'Designed and maintained Python and R data pipelines for large-scale statistical processing.',
    'exp.crt.b2': 'Containerized and deployed automated workflows on Red Hat Enterprise Linux (RHEL) using Docker and Podman.',
    'exp.crt.b3': 'Built interactive production web tools for querying and visualizing key indicators.',
    'exp.cenac.org': 'Centro Nacional de Cálculo (CENAC - IPN)',
    'exp.cenac.role': 'AI & NLP Developer (Social Service)',
    'exp.cenac.date': 'Mar – Dec 2026',
    'exp.cenac.b1': 'Built a multi-agent system in Python with Azure OpenAI to read administrative documents and extract their data.',
    'exp.cenac.b2': 'Integrated OCR and NLP techniques to automate structured data capture from administrative documents.',
    'exp.escom.org': 'Escuela Superior de Cómputo (ESCOM - IPN)',
    'exp.escom.role': 'Computer Systems Engineering (B.S. program)',
    'exp.escom.date': 'IPN · Mexico',
    'exp.escom.desc': 'Coursework in software engineering, distributed systems, compilers, artificial intelligence, and natural language processing. English B2 (CENLEX-IPN), about to take level Advanced 6.',
    'stack.eyebrow': 'Technologies',
    'stack.title': 'Tech Stack',
    'stack.languages': 'Languages',
    'stack.ai': 'AI, Data & NLP',
    'stack.web': 'Mobile & Web',
    'stack.devops': 'Infrastructure & DevOps',
    'contact.eyebrow': 'Direct Contact',
    'contact.title': 'Let’s talk about a project or role',
    'contact.subtitle': 'If you would like to discuss data engineering, NLP, full-stack/mobile development, or technical collaborations, reach out by email, WhatsApp, Telegram, or LinkedIn.',
    'contact.copyBtn': 'Copy',
    'contact.emailBtn': 'Send email',
    'footer.privacy': 'FlowCode privacy policy',
    'toast.copied': 'Email copied to clipboard',
  },
};

// Catálogo bilingüe de proyectos
const projectsData = [
  {
    id: 'flowcode',
    category: 'mobile',
    badge: { es: 'Google Play · Prueba cerrada', en: 'Google Play · Closed Testing' },
    title: { es: 'FlowCode', en: 'FlowCode' },
    description: {
      es: 'Herramienta técnica para Android que convierte diagramas de flujo ISO 5807 en código C: revisa la estructura y las expresiones antes de generar el programa. Es mi Trabajo Terminal en ESCOM-IPN.',
      en: 'Technical tool for Android that turns ISO 5807 flowcharts into C code, checking structure and expressions before generating the program. It is my capstone project at ESCOM-IPN.',
    },
    tags: ['Flutter', 'Dart', 'Compilers/AST', 'Android', 'C'],
    links: [
      {
        label: { es: 'Sitio de la app', en: 'App site' },
        url: { es: 'https://gustavoivangq.github.io/flowcode/', en: 'https://gustavoivangq.github.io/flowcode/en/' },
        primary: true,
      },
      {
        label: { es: 'Repositorio', en: 'Repository' },
        url: 'https://github.com/GUSTAVOIVANGQ/Trabajo-Terminal',
        primary: false,
      },
      {
        label: { es: 'Política de Privacidad', en: 'Privacy Policy' },
        url: { es: 'https://gustavoivangq.github.io/flowcode/privacidad/', en: 'https://gustavoivangq.github.io/flowcode/en/privacy/' },
        primary: false,
      },
    ],
  },
  {
    id: 'hate-speech',
    category: 'nlp',
    title: { es: 'Detector de discurso de odio', en: 'Hate Speech Detector' },
    description: {
      es: 'Compara 252 configuraciones de aprendizaje automático con BERT, RoBERTa y ELECTRA sobre textos en español (HASCOSVA 2022). RoBERTa obtuvo 0.76 de F1 macro; el mejor modelo tradicional, 0.72.',
      en: 'Compares 252 traditional machine learning setups with BERT, RoBERTa, and ELECTRA on Spanish text (HASCOSVA 2022). RoBERTa reached 0.76 macro F1; the best traditional model, 0.72.',
    },
    tags: ['Python', 'PyTorch', 'BERT', 'RoBERTa', 'Scikit-Learn'],
    links: [
      {
        label: { es: 'Repositorio', en: 'Repository' },
        url: 'https://github.com/GUSTAVOIVANGQ/Natural-Language-Processing/tree/HEAD/Final%20project',
        primary: true,
      },
    ],
  },
  {
    id: 'clickbait',
    category: 'nlp',
    title: { es: 'Detector de Clickbait', en: 'Clickbait Detector' },
    description: {
      es: 'Clasifica tuits en español (corpus TA1C) con modelos tradicionales y BERT, y mide cómo influyen siete formas de normalizar el texto.',
      en: 'Classifies Spanish tweets (TA1C corpus) with traditional models and BERT, and measures the effect of seven text normalization strategies.',
    },
    tags: ['Python', 'BERT', 'spaCy', 'Scikit-Learn'],
    links: [
      {
        label: { es: 'Repositorio', en: 'Repository' },
        url: 'https://github.com/GUSTAVOIVANGQ/Natural-Language-Processing/tree/HEAD/Practice%20IV%20-%20Clickbait%20detection',
        primary: true,
      },
    ],
  },
  {
    id: 'arxiv-pubmed',
    category: 'nlp',
    title: {
      es: 'Clasificador de artículos de arXiv y PubMed',
      en: 'arXiv and PubMed Article Classifier',
    },
    description: {
      es: 'Clasificación de artículos científicos de arXiv y PubMed por sección a partir de título y resumen, con Naive Bayes y regresión logística.',
      en: 'Classification of arXiv and PubMed papers by section from title and abstract, using Naive Bayes and logistic regression.',
    },
    tags: ['Python', 'NLP', 'Scikit-Learn', 'arXiv', 'PubMed'],
    links: [
      {
        label: { es: 'Repositorio', en: 'Repository' },
        url: 'https://github.com/GUSTAVOIVANGQ/Natural-Language-Processing/tree/HEAD/Practice%20III%20-%20Text%20classification',
        primary: true,
      },
    ],
  },
  {
    id: 'ai-agents',
    category: 'nlp',
    title: {
      es: 'Captura documental con agentes de IA',
      en: 'Document Capture with AI Agents',
    },
    description: {
      es: 'Sistema multiagente para el CENAC-IPN que lee documentos administrativos con OCR, extrae sus datos y los deja listos para revisión. Código privado.',
      en: 'Multi-agent system for CENAC-IPN that reads administrative documents with OCR, extracts their data, and prepares it for review. Private code.',
    },
    tags: ['Python', 'Azure OpenAI', 'OCR', 'ASP.NET MVC'],
    links: [],
  },
  {
    id: 'data-web',
    category: 'data',
    title: {
      es: 'Automatización estadística y sistemas web',
      en: 'Statistical Automation & Web Systems',
    },
    description: {
      es: 'Pipelines contenerizados en Red Hat Enterprise Linux para automatización de reportes estadísticos, procesamiento de microdatos a gran escala (INEGI) y herramientas web interactivas en producción.',
      en: 'Containerized pipelines on Red Hat Enterprise Linux for statistical report automation, large-scale microdata processing (INEGI), and interactive production web tools.',
    },
    tags: ['Python', 'R', 'Docker', 'Podman', 'RHEL', 'JavaScript'],
    links: [],
  },
];

// Renderizar tarjetas de proyectos según filtro e idioma
function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const filtered =
    currentFilter === 'all'
      ? projectsData
      : projectsData.filter((project) => project.category === currentFilter);

  grid.innerHTML = filtered
    .map((project) => {
      const badgeHtml = project.badge
        ? `<span class="self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 mb-3">
             <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
             ${project.badge[currentLang]}
           </span>`
        : '';

      const tagsHtml = project.tags
        .map(
          (tag) =>
            `<span class="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/70">${tag}</span>`
        )
        .join('');

      const linksHtml = project.links
        .map((link) => {
          const styleClass = link.primary
            ? 'bg-brand-600 hover:bg-brand-700 text-white'
            : 'border border-slate-300 dark:border-slate-700 bg-transparent hover:border-brand-500 text-slate-700 dark:text-slate-200';
          return `
            <a
              href="${link.url[currentLang] || link.url}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${styleClass}"
            >
              <span>${link.label[currentLang]}</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"></path>
              </svg>
            </a>
          `;
        })
        .join('');

      return `
        <article class="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 shadow-sm hover:border-brand-500/60 dark:hover:border-brand-400/50 transition-all">
          <div>
            ${badgeHtml}
            <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-snug">
              ${project.title[currentLang]}
            </h3>
            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
              ${project.description[currentLang]}
            </p>
          </div>
          <div class="space-y-4">
            <div class="flex flex-wrap gap-1.5">
              ${tagsHtml}
            </div>
            <div class="${project.links.length ? 'flex' : 'hidden'} flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
              ${linksHtml}
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

// Aplicar idioma a todos los nodos con data-i18n
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  const dict = translations[lang];
  document.title = dict['meta.title'];
  document.querySelector('meta[name="description"]').content = dict['meta.description'];
  const correoPie = document.getElementById('footer-email');
  correoPie.title = lang === 'en' ? 'Email' : 'Correo';
  correoPie.setAttribute('aria-label', correoPie.title);
  document.getElementById('footer-privacy').href =
    'https://gustavoivangq.github.io/flowcode/' + (lang === 'en' ? 'en/privacy/' : 'privacidad/');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  const langLabel = document.getElementById('lang-label');
  if (langLabel) {
    langLabel.textContent = lang === 'es' ? 'EN' : 'ES';
    langLabel.parentElement.setAttribute('aria-label', lang === 'es' ? 'Switch to English' : 'Cambiar a español');
  }

  renderProjects();
}

// Copiar correo al portapapeles con fallback compatible con iframes
let toastTimeout = null;
function copyEmail() {
  const email = 'garciaquirozgustavoivan@gmail.com';
  const listo = () => showToast(translations[currentLang]['toast.copied']);
  const respaldo = () => {
    const textarea = document.createElement('textarea');
    textarea.value = email;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copiado = document.execCommand('copy');
    textarea.remove();
    // Si el navegador no deja copiar, se muestra el correo
    if (copiado) listo(); else showToast(email);
  };
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(email).then(listo, respaldo);
  } else {
    respaldo();
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;
  toast.classList.remove('toast-leave');
  toast.classList.add('toast-enter');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('toast-enter');
    toast.classList.add('toast-leave');
  }, 2600);
}

// Inicialización de controles e interacciones
document.addEventListener('DOMContentLoaded', () => {
  // Tema Claro / Oscuro (predeterminado: oscuro)
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = htmlEl.classList.toggle('dark');
      try {
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
      } catch (e) {}
    });
  }

  // Cambio de idioma ES / EN
  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const nuevo = currentLang === 'es' ? 'en' : 'es';
      applyLanguage(nuevo);
      try {
        localStorage.setItem('lang', nuevo);
      } catch (e) {}
    });
  }

  // Filtros de proyectos
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilter = btn.getAttribute('data-filter') || 'all';
      filterButtons.forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
        b.className =
          'filter-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-brand-500';
      });
      btn.className =
        'filter-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all bg-brand-600 text-white shadow-sm';
      renderProjects();
    });
  });

  // Menú móvil
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const openIcon = document.getElementById('menu-open-icon');
  const closeIcon = document.getElementById('menu-close-icon');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
      openIcon.classList.toggle('hidden', !isHidden);
      closeIcon.classList.toggle('hidden', isHidden);
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        openIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
      });
    });
  }

  // Idioma inicial: ?lang=en en la dirección, luego la última elección, luego español
  let inicial = new URLSearchParams(location.search).get('lang');
  try {
    inicial = inicial || localStorage.getItem('lang');
  } catch (e) {}
  applyLanguage(inicial === 'en' ? 'en' : 'es');
});
