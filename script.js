(() => {
  'use strict';

  // Spanish is the complete no-JavaScript baseline, read from the page itself.
  // English is a fixed dictionary; every key used in index.html must exist here.
  const copy = {
    es: {
      metaTitle: 'Eduardo Gaitán | Economía, datos espaciales e IA en producción',
      metaDescription: 'Eduardo Gaitán, economista por la UNAM. Investigación sobre luz nocturna y pobreza municipal, estudios espaciales, pronósticos y sistemas con IA en producción. Notas de método y CV.'
    },
    en: {
      metaTitle: 'Eduardo Gaitán | Economics, spatial data and production AI',
      metaDescription: 'Eduardo Gaitán, economist (UNAM). Research on night lights and municipal poverty, spatial studies, forecasting and AI systems in production. Method notes and CV.',
      'skip': 'Skip to content',
      'brand.label': 'Eduardo Gaitán, home',
      'nav.label': 'Sections',
      'nav.research': 'Research',
      'nav.production': 'Data and AI',
      'nav.background': 'Background',
      'nav.contact': 'Contact',
      'language.label': 'Language',
      'newTab': '(opens in a new tab)',

      'hero.title': 'Where the lights are on at night, and where poverty lives',
      'hero.lead': 'Night-time radiance from NASA’s VIIRS satellite for all 2,469 municipalities in Mexico, 2019 to 2024, set against the municipal poverty measured by CONEVAL.',
      'hero.open': 'Open the atlas',
      'hero.sig': 'Research and atlas by',
      'hero.alt': 'Map of Mexico’s municipalities coloured by mean night-time light in 2024: the centre of the country, the border cities and some coasts glow; the southern and northern sierras stay almost dark.',
      'hero.legend': 'Mean night-time light by municipality, 2024. Each shade holds one seventh of the municipalities, from under 0.05 to over 3.21 nW/cm²/sr. Boundaries: INEGI, Marco Geoestadístico 2020.',

      'intro.text': 'Economist from UNAM. I headed the Small Area Estimation Methodologies Department at CONEVAL. Today I do research with spatial data and take forecasting models and AI systems into production for clients in Mexico.',
      'cv.download': 'Download CV',
      'cv.format': 'PDF in English',
      'facts.availability': 'Availability',
      'facts.availabilityText': 'Full-time or long-term contract. On-site or hybrid in Mexico City, or remote from Mexico.',
      'facts.languages': 'Languages',
      'facts.languagesText': 'Native Spanish, fluent English.',
      'facts.tools': 'Tools',
      'facts.toolsText': 'Advanced Python and R, SQL, BigQuery, PostgreSQL, spatial econometrics and the Claude API.',

      'doors.label': 'Two lines of work',
      'doors.research': 'Research and public policy',
      'doors.researchText': 'Poverty, geography and markets, with public data from INEGI, CONEVAL and NASA.',
      'doors.production': 'Data and AI in production',
      'doors.productionText': 'Forecasting, document reading with Claude and systems that businesses in Mexico use.',

      'label.question': 'Question',
      'label.data': 'Data',
      'label.method': 'Method',
      'label.result': 'Result',
      'label.limit': 'Limit',
      'link.repo': 'Analysis repository',
      'link.business': 'Business website',
      'link.store': 'Store',
      'link.code': 'Code',

      'ntl.title': 'Night lights and municipal poverty',
      'ntl.meta': '2023 to 2026. Public data. Book chapter under review at UNAM for publication by PUED.',
      'ntl.q': 'How closely does the map of light seen at night match the map of poverty in each municipality?',
      'ntl.d': 'NASA Black Marble (VIIRS) for 2019 to 2024, CONEVAL’s 2020 municipal poverty and INEGI’s 2020 Marco Geoestadístico boundaries, joined by code for all 2,469 municipalities.',
      'ntl.m': 'A geospatial pipeline in Python and R with Parquet; SLX, spatial-lag and spatial-error models. Because the 2019 and 2020 light comes on a different scale, each year is compared by rank (quantiles), not by value. Atlas built with Next.js, MapLibre and PMTiles.',
      'ntl.r': 'More light usually goes with less poverty, but not always. A review of the original analysis found three calculation errors in the light data; they are corrected and documented in an errata section inside the atlas.',
      'ntl.figure': 'rank correlation between mean light in 2024 and poverty in 2020',
      'ntl.l': 'The most recent municipal poverty measurement is from 2020; later years of light have no official counterpart at the same level. In the brightest municipalities the light saturates and no longer tells them apart.',

      'market.title': 'Demand, competition and capital for a restaurant',
      'market.meta': 'September and October 2026. Confidential client.',
      'market.q': 'Where is the demand, who competes for it, and how much capital does opening take?',
      'market.d': 'Business units from INEGI’s DENUE and other INEGI data, with the client’s operations.',
      'market.m': 'A Huff gravity model calibrated and validated out of sample; OLS, SAR and SEM models with spatial-block cross-validation; competition clustering; ETS and SARIMA forecasts; 20,000 Monte Carlo runs with Sobol sensitivity for the capital plan.',
      'market.r': 'The Huff model had a 23% median absolute error out of sample, against 74% for a naive baseline. Delivered as a reproducible Python report and an investor deck.',
      'market.vs': 'vs',
      'market.figure': 'median out-of-sample error, model and baseline',
      'market.l': 'The business data and figures belong to the client; only the methods and validation metrics are published here.',

      'others.research': 'Other research work',
      'housing.title': 'Housing prices in Monterrey',
      'housing.text': 'A hedonic model on 936 houses across 12 municipalities: R² of 0.85 and a 19% median out-of-sample error.',
      'housing.date': '2026',
      'yoga.text': 'A reproducible study by channel, of price elasticity and of income geography with INEGI data, plus the online store.',

      'forecast.title': 'Demand forecasting for a distributor',
      'forecast.meta': 'September 2025 to May 2026. With SmartCFO AI. Private client systems.',
      'forecast.q': 'How much will each branch sell of each manufacturer’s products over the next 52 weeks?',
      'forecast.d': 'About 4,940 branch-by-manufacturer series in BigQuery, with Mexican calendar features.',
      'forecast.m': 'A Kedro pipeline with Prophet, SARIMA, XGBoost and Croston/SBC; model tracking in MLflow and runs on Cloud Build. Validated on the last 4 weeks.',
      'forecast.r': 'Vectorisation made the pipeline 93 times faster. A regression that produced flat forecasts was documented and fixed.',
      'forecast.figure': 'faster after vectorising',
      'forecast.l': 'The 4-week validation window is short next to the 52-week horizon. The data and code belong to the client.',

      'receipt.title': 'Receipt reader with Claude at Bear & Chimps',
      'receipt.meta': 'July to October 2026. In production.',
      'receipt.q': 'How do you get a kitchen’s purchase receipts into the books without typing them in by hand?',
      'receipt.d': 'Photos of the business’s purchase receipts.',
      'receipt.m': 'The Claude API with structured outputs, schema validation, per-call cost control and a local fallback model (Qwen3-VL). It lives inside the business’s point-of-sale system: Fastify, SQLite and React, with more than 1,300 automated tests and deployments with verification and rollback.',
      'receipt.r': 'The reader is in production and costs about two US cents per receipt.',
      'receipt.figure': 'per receipt read, approximate',
      'receipt.l': 'The model proposes and a person approves before anything is recorded.',

      'others.production': 'Other systems',
      'sentinel.text': 'Server monitoring with a Claude incident analyst; nothing runs without human approval and a second factor.',
      'agents.title': 'Coding agents',
      'agents.text': 'Assigns tasks to Claude and Codex, runs their tests and opens draft pull requests; it never merges or deploys on its own.',
      'flights.title': 'Flight price monitor',
      'flights.text': 'A per-route threshold one or two standard deviations below the mean, a FastAPI API and an Excel report through n8n.',
      'clinic.title': 'Clinical records',
      'clinic.text': 'An 8-step consultation with autosave, prescriptions and the full ICD-10 catalogue; a private system for a clinic.',
      'clinic.date': '2025 to 2026',
      'bots.title': 'Sales and support bots',
      'bots.text': 'Telegram and WhatsApp for recording sales and commissions, with Google Sheets, Drive and n8n.',
      'bots.date': '2025 to 2026',
      'tide.text': 'A serverless menstrual cycle tracker: the data stays on the phone. Public code under a non-commercial licence.',
      'puntoclave.text': 'A Next.js store with live Stripe payments, 3D Secure and SPEI.',
      'smartcfo.text': 'Contributed to an MVP for business valuation and financial projections; private product.',

      'bg.title': 'Education and career',
      'bg.career': 'Career',
      'bg.education': 'Education',
      'bg.publication': 'Publication',
      'bg.certs': 'Certifications',
      'job1.when': '2025 to present',
      'job1.role': 'Independent data scientist and AI engineer',
      'job1.where': 'Own practice, clients in Mexico',
      'job2.when': 'January to July 2025',
      'job2.role': 'Data science specialist, Naturgy',
      'job2.where': 'Anomaly detection with Isolation Forest; 7 finance processes went from 5 hours to under 1 minute.',
      'job3.when': 'January 2024 to January 2025',
      'job3.role': 'Head of the Small Area Estimation Methodologies Department, CONEVAL',
      'job3.where': 'Data pipelines with Docker, Kedro and PostgreSQL; models for the estimation team; contributions to poverty-analysis publications.',
      'job4.when': 'October and November 2023',
      'job4.role': 'Environment, Tourism and Economic Development Coordinator, Mexico City Government (JGCDMX)',
      'job4.where': 'Python ETL, geospatial dashboards and spatial-lag models.',
      'job5.when': 'January 2020 to September 2023',
      'job5.role': 'Python and R developer, Program for Development Studies (PUED), UNAM',
      'job5.where': 'A night-light geospatial pipeline and socioeconomic estimates.',
      'edu.degree': 'B.A. in Economics, UNAM',
      'edu.detail': 'With honours, GPA 9.4 out of 10. October 2024.',
      'pub.text': 'Book chapter with the spatial models of night light and municipal poverty, under review at UNAM for publication by PUED.',
      'certs.text': 'Geographic Data Science with Python (University of Chicago); Machine Learning with Apache Spark and PySpark; Databricks Fundamentals; Intro to Deep Learning and Time Series (Kaggle); Learning Amazon SageMaker (LinkedIn Learning).',

      'contact.text': 'I am looking for a full-time role or a long-term contract in research, public policy or data science, in Mexico City or remote from Mexico.',
      'cv.more': 'Other CV versions',
      'cv.moreNote': 'Three focuses of the same CV, each in Spanish and English.',
      'cv.c': 'Public sector and research',
      'cv.a': 'Analytics and forecasting',
      'cv.b': 'Applied AI',
      'cv.cEs': 'Public sector and research, in Spanish',
      'cv.cEn': 'Public sector and research, in English',
      'cv.aEs': 'Analytics and forecasting, in Spanish',
      'cv.aEn': 'Analytics and forecasting, in English',
      'cv.bEs': 'Applied AI, in Spanish',
      'cv.bEn': 'Applied AI, in English',
      'footer.top': 'Back to top'
    }
  };

  // The single CV button follows the page language.
  const cvFiles = {
    es: '/cv/Eduardo_Gaitan_CV_A_forecasting_analytics_ES.pdf?v=20261208',
    en: '/Eduardo_Gaitan_Resume_2026.pdf?v=20261208'
  };

  const textBindings = [...document.querySelectorAll('[data-i18n]')];
  const attributeBindings = [
    ['data-i18n-label', 'aria-label'],
    ['data-i18n-alt', 'alt']
  ];
  textBindings.forEach((element) => {
    copy.es[element.dataset.i18n] = element.textContent.trim();
  });
  attributeBindings.forEach(([binding, attribute]) => {
    document.querySelectorAll('[' + binding + ']').forEach((element) => {
      copy.es[element.getAttribute(binding)] = element.getAttribute(attribute);
    });
  });

  const languageButtons = [...document.querySelectorAll('[data-language]')];
  const cvLink = document.getElementById('cv-main');

  function storedLanguage() {
    try {
      const value = localStorage.getItem('eg-portfolio-language');
      return value === 'en' || value === 'es' ? value : null;
    } catch { return null; }
  }
  const browserLanguage = () => (
    (navigator.languages?.[0] || navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en'
  );
  function requestedLanguage() {
    const value = new URLSearchParams(location.search).get('lang');
    return value === 'en' || value === 'es' ? value : null;
  }

  let language = requestedLanguage() || storedLanguage() || browserLanguage();

  function render() {
    const dictionary = copy[language];
    document.documentElement.lang = language;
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
    cvLink.href = cvFiles[language];
    languageButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
  }

  // Keep every other query parameter (including ?r= for the visit counter).
  function writeLocation(mode) {
    const url = new URL(location.href);
    url.searchParams.set('lang', language);
    if (url.href !== location.href) {
      history[mode === 'push' ? 'pushState' : 'replaceState'](null, '', url);
    }
  }

  languageButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const chosen = button.dataset.language;
      try { localStorage.setItem('eg-portfolio-language', chosen); } catch { /* Storage can be unavailable. */ }
      if (language === chosen) return;
      language = chosen;
      render();
      writeLocation('push');
    });
  });

  window.addEventListener('popstate', () => {
    language = requestedLanguage() || storedLanguage() || browserLanguage();
    render();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  document.querySelector('.language-switch').hidden = false;
  render();
  writeLocation('replace');
})();
