(() => {
  'use strict';

  // Spanish is the complete no-JavaScript baseline (read from the DOM); English is deterministic.
  const copy = {
    es: {
      metaTitle: 'Eduardo Gaitán | Ciencia de datos e ingeniería de IA',
      metaDescription: 'Portafolio de Eduardo Gaitán. Investigación económica, ciencia de datos, modelos, software y sistemas con IA. Proyectos, experiencia y CV.',
      'count.all': 'Mostrando los {n} casos',
      'count.some': 'Mostrando {n} de {t} casos',
      'door.research': 'Investigación y política pública',
      'door.production': 'Datos e IA en producción'
    },
    en: {
      metaTitle: 'Eduardo Gaitán | Data Science & AI Engineering',
      metaDescription: "Eduardo Gaitán's portfolio. Economic research, data science, models, software and AI systems. Projects, experience and CV.",
      'count.all': 'Showing all {n} cases',
      'count.some': 'Showing {n} of {t} cases',
      skip: 'Skip to content',
      'brand.label': 'Eduardo Gaitán, home',
      'nav.label': 'Main navigation',
      'nav.mobileLabel': 'Mobile navigation',
      'nav.cases': 'Cases',
      'nav.background': 'Background',
      'nav.tools': 'Tools',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'language.label': 'Language',
      menu: 'Menu',
      'ext.new': '(opens in a new tab)',
      'hero.statement': 'Economist (UNAM) and data scientist. I take economic research into production systems: a poverty atlas, demand forecasts and agents built on the Claude API.',
      'hero.background': 'I previously headed a small area estimation department at CONEVAL. I am looking for a full-time role or a long-term contract, in Mexico City or remote from Mexico.',
      'cv.download': 'Download CV',
      'cv.format': 'PDF in English',
      'cv.href': '/Eduardo_Gaitan_Resume_2026.pdf?v=20261208',
      'hero.artAlt': 'Map of nighttime light in each Mexican municipality, from dark brown to pale yellow, with the main cities labelled',
      'hero.caption': 'Nighttime lights and poverty across 2,469 municipalities. NASA VIIRS, INEGI and CONEVAL.',
      'hero.openAtlas': 'Open the atlas',
      'work.intro': 'Four cases in full and the rest in one line each. Private work describes methods and scope without exposing client data.',
      'doors.label': 'Choose where to start',
      'door.research': 'Research and public policy',
      'door.researchText': 'Poverty, geography and spatial econometrics with CONEVAL and INEGI data.',
      'door.production': 'Data and AI in production',
      'door.productionText': 'Forecasting, the Claude API and systems with automated tests.',
      'doors.reset': 'Show all cases',
      'step.question': 'Question',
      'step.data': 'Data',
      'step.method': 'Method',
      'step.result': 'Result',
      'step.limit': 'Limit',
      'figure.vs': 'vs',
      'link.repo': 'View repository',
      'link.store': 'Visit store',

      'case-ntl.title': 'Nighttime lights and poverty',
      'case-ntl.date': '2023 – 2026',
      'case-ntl.scope': 'Research',
      'case-ntl.figure': 'municipalities modelled, 2019 to 2024',
      'case-ntl.question': 'Does nighttime light seen from satellites help explain municipal poverty in Mexico?',
      'case-ntl.data': 'NASA VIIRS Black Marble imagery and CONEVAL municipal poverty data for 2,469 municipalities, 2019 to 2024, with INEGI boundaries.',
      'case-ntl.method': 'SLX, spatial-lag and spatial-error models in Python and R. An atlas built with Next.js, MapLibre and PMTiles.',
      'case-ntl.result': 'A public atlas covering all 2,469 municipalities. The audit of the original analysis documented three errors.',
      'case-ntl.limit': 'The models are for a book chapter that is still under review; the atlas shows the data, not the chapter’s conclusions.',

      'case-market-study.title': 'Spatial market study',
      'case-market-study.date': 'Sep – Oct 2026',
      'case-market-study.scope': 'Restaurant client, confidential',
      'case-market-study.figure': 'median out-of-sample error: Huff model versus a naive baseline',
      'case-market-study.question': 'How much demand and competition would a new food business face, and how much capital does it need?',
      'case-market-study.data': 'INEGI’s DENUE business directory, used to measure and cluster the competition.',
      'case-market-study.method': 'A calibrated Huff gravity model; OLS, SAR and SEM with spatial-block validation; ETS and SARIMA forecasts; 20,000 Monte Carlo simulations with Sobol sensitivity for the capital plan.',
      'case-market-study.result': 'Median out-of-sample error of 23%, against 74% for the baseline. Delivered as a reproducible report and an investor deck.',
      'case-market-study.limit': 'Confidential client: the page shows the model’s methods and metrics, not its data.',

      'case-forecasting.title': 'Demand forecasting',
      'case-forecasting.date': '2025 – 2026',
      'case-forecasting.scope': 'With SmartCFO AI, for a distributor',
      'case-forecasting.figure': 'faster after vectorising the pipeline',
      'case-forecasting.question': 'How much will each branch sell of each manufacturer over the next 52 weeks?',
      'case-forecasting.data': 'Approximately 4,940 branch-by-manufacturer series in BigQuery, with a Mexican calendar.',
      'case-forecasting.method': 'A Kedro pipeline with Prophet, SARIMA, XGBoost and Croston; MLflow tracking and 4-week validation.',
      'case-forecasting.result': 'A 93× speedup through vectorisation and a documented fix for a flat-forecast regression.',
      'case-forecasting.limit': 'Private client systems. Validation covers 4 weeks of a 52-week horizon.',

      'case-receipt-reader.title': 'Bear & Chimps: receipt reader with Claude',
      'case-receipt-reader.date': 'Jul – Oct 2026',
      'case-receipt-reader.scope': 'Production system',
      'case-receipt-reader.figure': 'approximate cost per receipt read',
      'case-receipt-reader.link': 'Visit the business',
      'case-receipt-reader.question': 'Can a purchase receipt reach the accounts without being typed in by hand?',
      'case-receipt-reader.data': 'Purchase receipts from a kitchen that sells through its website and delivery platforms.',
      'case-receipt-reader.method': 'Claude API with structured outputs, cost control and human approval; a local Qwen3-VL fallback.',
      'case-receipt-reader.result': 'In production at about US$0.02 per receipt, inside a point-of-sale system with station screens and more than 1,300 automated tests.',
      'case-receipt-reader.limit': 'The cost is approximate, and I do not publish accuracy metrics for the reader.',
      'case-receipt-reader.alt': 'Bear & Chimps kitchen screen showing received and cooking orders, with actions to mark them ready',
      'case-receipt-reader.caption': 'Kitchen screen from the same point-of-sale system',

      'others.title': 'Other projects',
      'case-housing.title': 'Housing prices in Monterrey',
      'case-housing.line': 'Hedonic model on 791 observations from public listings across 12 municipalities: R² 0.85 and 19% median out-of-sample error.',
      'case-housing.date': 'Aug 2026',
      'case-yoga-verde.line': 'An Astro store with Stripe and a reproducible study of channel unit economics, price elasticity and INEGI income geography.',
      'case-yoga-verde.date': 'Aug – Oct 2026',
      'case-sentinel.line': 'Service monitoring and a Claude incident analyst; nothing runs without human approval and a second factor.',
      'case-agent-control-plane.title': 'Coding agents',
      'case-agent-control-plane.line': 'A dashboard that assigns tasks to Claude and Codex, runs tests and opens draft pull requests; it never merges without human approval.',
      'case-smart-cfo.line': 'Contributed to a SaaS MVP for business valuation and financial projections; private client product.',
      'case-clinic.title': 'Clinical records',
      'case-clinic.line': 'An 8-step consultation flow with autosave, digital prescriptions and the full ICD-10 catalogue (14,498 codes); private system.',
      'case-clinic.date': '2025 – 2026',
      'case-flights.title': 'Flight price monitor',
      'case-flights.line': 'Route thresholds at the mean minus one or two standard deviations, a FastAPI API and Excel reports.',
      'case-bots.title': 'Sales and support bots',
      'case-bots.line': 'Telegram and WhatsApp bots for sales recording, commissions and per-operator reports.',
      'case-bots.date': '2025 – 2026',
      'case-tide.line': 'A serverless menstrual cycle tracker with a statistical prediction engine; public code under a non-commercial license.',
      'case-tide.date': 'Oct 2026',
      'case-punto-clave.line': 'A Next.js store with live Stripe Checkout, 3D Secure and SPEI; private client code.',

      'background.title': 'Education and career',
      'background.education': 'Education',
      'background.degree': 'B.A. in Economics, UNAM. Graduated with honours, GPA 9.4 out of 10.',
      'background.courses': 'Econometrics, statistics, time series, mathematics, linear algebra and game theory.',
      'background.publication': 'Publication',
      'background.chapter': 'A book chapter on nighttime light and municipal poverty, under review at UNAM for publication by PUED.',
      'background.certs': 'Certifications',
      'background.certList': 'Geographic Data Science with Python (University of Chicago); Machine Learning with Apache Spark and PySpark; Databricks Fundamentals; Intro to Deep Learning and Time Series (Kaggle); Learning Amazon SageMaker (LinkedIn Learning).',
      'background.path': 'Career, most recent first',
      'path.independent': 'Data science and AI, own practice with clients in Mexico',
      'path.independentText': 'Forecasting, market studies and production automation on the Claude API.',
      'path.naturgy': 'Naturgy, data science specialist',
      'path.naturgyText': 'Isolation Forest anomaly detection; 7 finance processes automated, from 5 hours per task to under 1 minute.',
      'path.coneval': 'CONEVAL, head of a small area estimation department',
      'path.conevalText': 'Data pipelines with Docker, Kedro and PostgreSQL; models for the technical estimation team; contributions to poverty-analysis publications.',
      'path.cdmx': 'Mexico City government, environment, tourism and economic development coordinator',
      'path.cdmxText': 'Python ETL, geospatial dashboards and spatial-lag models.',
      'path.pued': 'UNAM, Program for Development Studies, Python and R developer',
      'path.puedText': 'A nighttime-lights geospatial pipeline and socioeconomic geospatial estimates.',

      'tools.models': 'Statistics and econometrics',
      'tools.modelsText': 'Advanced Python and R; spatial econometrics, time series, statsmodels, scikit-learn and XGBoost. GeoPandas, sf, MapLibre and PMTiles for maps.',
      'tools.ai': 'AI and automation',
      'tools.aiText': 'Claude API, n8n, Gemini and Ollama/Qwen3-VL. Structured outputs, cost control and human approval.',
      'tools.data': 'Data and deployment',
      'tools.dataText': 'SQL, PostgreSQL, BigQuery, Kedro and MLflow. React, TypeScript, Fastify and FastAPI; Docker Compose, GitHub Actions and testing with pytest, Vitest and Playwright.',

      'about.practice': 'I have worked independently since January 2025. My work includes reproducible research, demand and pricing models, financial analytics and application development. I also have knowledge of Spark/PySpark and Databricks through certification and experimentation.',
      'about.collaboration': 'I work with teams and clients in Mexico and abroad, in Spanish and English. I am looking for a full-time role or a long-term contract in Mexico City (on-site or hybrid) or remote from Mexico, at a company, a government agency, a research center or a university.',

      'contact.availability': 'Open to full-time roles and long-term contracts, in Mexico City or remote from Mexico. Projects welcome too.',
      'cv.more': 'Other CV versions',
      'cv.moreNote': 'The same CV focused on three profiles, in Spanish and English.',
      'cv.a': 'Analytics and forecasting',
      'cv.b': 'Applied AI',
      'cv.c': 'Public sector and research',
      'cv.aEs': 'Analytics and forecasting CV, in Spanish (PDF)',
      'cv.aEn': 'Analytics and forecasting CV, in English (PDF)',
      'cv.bEs': 'Applied AI CV, in Spanish (PDF)',
      'cv.bEn': 'Applied AI CV, in English (PDF)',
      'cv.cEs': 'Public sector and research CV, in Spanish (PDF)',
      'cv.cEn': 'Public sector and research CV, in English (PDF)',
      'footer.top': 'Back to top'
    }
  };

  const textBindings = [...document.querySelectorAll('[data-i18n]')];
  const attributeBindings = [
    ['data-i18n-label', 'aria-label'],
    ['data-i18n-alt', 'alt'],
    ['data-i18n-href', 'href']
  ];
  textBindings.forEach((element) => {
    copy.es[element.dataset.i18n] = element.textContent.trim();
  });
  attributeBindings.forEach(([binding, attribute]) => {
    document.querySelectorAll('[' + binding + ']').forEach((element) => {
      copy.es[element.getAttribute(binding)] = element.getAttribute(attribute);
    });
  });

  const items = [...document.querySelectorAll('[data-doors]')];
  const doorButtons = [...document.querySelectorAll('[data-door]')];
  const languageButtons = [...document.querySelectorAll('[data-language]')];
  const reset = document.querySelector('.reset-button');
  const doors = ['investigacion', 'produccion'];
  // Links shared before the redesign used ?perfil=; map them to the nearest door.
  const legacyProfiles = { datos: 'investigacion', ia: 'produccion', fullstack: 'produccion' };

  function storedLanguage() {
    try {
      const value = localStorage.getItem('eg-portfolio-language');
      return value === 'en' || value === 'es' ? value : null;
    } catch { return null; }
  }
  const browserLanguage = () => (
    (navigator.languages?.[0] || navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en'
  );
  let preferredLanguage = storedLanguage() || browserLanguage();

  function readLocation() {
    const params = new URLSearchParams(location.search);
    const lang = params.get('lang');
    let door = params.get('puerta');
    if (!doors.includes(door)) door = legacyProfiles[params.get('perfil')] || null;
    return { language: lang === 'en' || lang === 'es' ? lang : preferredLanguage, door };
  }
  let state = readLocation();

  function translate() {
    const dictionary = copy[state.language];
    document.documentElement.lang = state.language;
    document.title = dictionary.metaTitle;
    document.querySelector('meta[name="description"]').content = dictionary.metaDescription;
    textBindings.forEach((element) => {
      const value = dictionary[element.dataset.i18n];
      if (typeof value === 'string') element.textContent = value;
    });
    attributeBindings.forEach(([binding, attribute]) => {
      document.querySelectorAll('[' + binding + ']').forEach((element) => {
        const value = dictionary[element.getAttribute(binding)];
        if (typeof value === 'string') element.setAttribute(attribute, value);
      });
    });
    languageButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.language === state.language));
    });
  }

  function render() {
    translate();
    let count = 0;
    items.forEach((item) => {
      const visible = !state.door || item.dataset.doors.split(' ').includes(state.door);
      item.hidden = !visible;
      if (visible) count += 1;
    });
    doorButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.door === state.door));
    });
    const dictionary = copy[state.language];
    const message = (state.door ? dictionary['count.some'] : dictionary['count.all'])
      .replace('{n}', count).replace('{t}', items.length);
    const result = document.getElementById('result-count');
    if (result.textContent !== message) result.textContent = message;
    reset.hidden = !state.door;
  }

  function writeLocation(mode) {
    // Keep every other parameter (for example the ?r= share key) untouched.
    const url = new URL(location.href);
    url.searchParams.delete('perfil');
    url.searchParams.delete('q');
    state.door ? url.searchParams.set('puerta', state.door) : url.searchParams.delete('puerta');
    url.searchParams.set('lang', state.language);
    const target = document.getElementById(url.hash.slice(1))?.closest('[data-doors]');
    if (target?.hidden) url.hash = '';
    if (url.href !== location.href) {
      history[mode === 'push' ? 'pushState' : 'replaceState'](null, '', url);
    }
  }

  doorButtons.forEach((button) => {
    button.addEventListener('click', () => {
      state.door = state.door === button.dataset.door ? null : button.dataset.door;
      render();
      writeLocation('push');
    });
  });
  reset.addEventListener('click', () => {
    state.door = null;
    doorButtons[0].focus({ preventScroll: true });
    render();
    writeLocation('push');
  });
  languageButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const language = button.dataset.language;
      preferredLanguage = language;
      try { localStorage.setItem('eg-portfolio-language', language); } catch { /* Storage can be unavailable. */ }
      if (state.language === language) return;
      state.language = language;
      render();
      writeLocation('push');
    });
  });

  function revealAnchor() {
    const target = document.getElementById(location.hash.slice(1))?.closest('[data-doors]');
    if (!target?.hidden) return;
    state.door = null;
    render();
    writeLocation('replace');
    target.scrollIntoView({ behavior: 'instant', block: 'start' });
  }
  window.addEventListener('popstate', () => {
    state = readLocation();
    render();
    revealAnchor();
  });
  window.addEventListener('hashchange', revealAnchor);

  const menuButton = document.querySelector('.menu-button');
  const mobileNav = document.getElementById('mobile-nav');
  function setMenu(open) {
    mobileNav.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
  }
  menuButton.addEventListener('click', () => setMenu(mobileNav.hidden));
  mobileNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileNav.hidden) {
      setMenu(false);
      menuButton.focus({ preventScroll: true });
    }
  });
  document.addEventListener('click', (event) => {
    if (!mobileNav.hidden && !mobileNav.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
  });
  matchMedia('(min-width: 851px)').addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  document.documentElement.dataset.enhanced = 'true';
  document.querySelector('.language-switch').hidden = false;
  document.querySelector('.doors').hidden = false;
  document.querySelector('.door-status').hidden = false;
  menuButton.hidden = false;
  render();
  revealAnchor();
  writeLocation('replace');
})();
