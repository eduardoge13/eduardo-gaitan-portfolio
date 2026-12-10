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

      // Generated note keys (gen_notes.py).
      'label.question': 'Question',
      'label.data': 'Data',
      'label.method': 'Method',
      'label.methodShow': 'Show the method',
      'label.result': 'Result',
      'label.limit': 'Limit',
      'link.repo': 'Analysis repository',
      'link.business': 'Business website',
      'link.store': 'Store',
      'link.code': 'Code',
      'others.research': 'Other research work',
      'others.production': 'Other systems',
      'ntl.title': 'Night lights and municipal poverty',
      'ntl.meta': '2023 to 2026. Public data. Book chapter under review at UNAM for publication by PUED.',
      'ntl.q': 'How closely does the map of light seen at night from space match the map of poverty in each municipality?',
      'ntl.d': 'Night-time light from NASA’s VIIRS satellite (Black Marble) for 2019 to 2024, CONEVAL’s share of people in poverty by municipality (2020) and INEGI’s municipal boundaries, for all 2,469 municipalities.',
      'ntl.m': 'A geospatial pipeline in Python and R computes the mean light of each municipality. Models that account for neighbouring municipalities (SLX, spatial-lag and spatial-error models) test whether the relationship holds once geography is considered. Because the 2019 and 2020 light comes on a different scale from 2021 onwards, each year is compared by rank (quantiles), not by value. The atlas is built with Next.js, MapLibre and PMTiles.',
      'ntl.r': 'More light usually goes with less poverty, but not always. Reviewing the original analysis found three calculation errors in the light data; they are corrected and documented in an errata section inside the atlas.',
      'ntl.fig': 'ρ = −0.26',
      'ntl.mean': 'Rank correlation (Spearman) between 2024 light and 2020 poverty: negative and weak. Brighter municipalities tend to be less poor, with many exceptions.',
      'ntl.l': 'The latest municipal poverty measurement is from 2020, so the light of later years has no official counterpart. In the brightest municipalities the light saturates and no longer tells them apart. A correlation does not show that one thing causes the other.',
      'market.title': 'Demand, competition and capital for a restaurant',
      'market.meta': 'September and October 2026. Confidential client.',
      'market.q': 'Where is the demand, who competes for it, and how much capital does opening take?',
      'market.d': 'INEGI’s business directory (DENUE) to locate competitors, other INEGI data and the client’s operations.',
      'market.m': 'An attraction model that splits demand by distance and by how attractive each location is (Huff model), calibrated and tested on data it was not fitted on. Regressions that account for neighbouring areas (OLS, SAR and SEM), validated by geographic blocks so the model is not rewarded for mere proximity. Competitor clustering, time-series forecasts (ETS and SARIMA) and 20,000 simulated scenarios (Monte Carlo) for the capital plan, with an analysis of which assumption weighs most on the result (Sobol sensitivity).',
      'market.r': 'On data it had not seen, the demand model’s median error was 23%, against 74% for a simple baseline. Delivered as a reproducible Python report and an investor deck.',
      'market.fig': '23%',
      'market.mean': 'In half of the cases the model was off by 23% or less; a simple rule, by 74%. It is about three times as accurate as that baseline.',
      'market.l': 'The business data and figures belong to the client; only the methods and validation metrics are published here.',
      'housing.title': 'Housing prices in Monterrey',
      'housing.meta': 'August 2026. Public data. A 17-slide deck for developers.',
      'housing.q': 'What explains the listed price of a house across 12 municipalities in the Monterrey area?',
      'housing.d': '9,653 public listings collected with Playwright. After cleaning, 936 houses remained across 12 municipalities, and 791 observations went into the model.',
      'housing.m': 'A hedonic price regression: it estimates how much each feature of the house and its location adds to the price. It was validated in 5 parts (KFold cross-validation): the model is fitted on four fifths of the data and scored on the fifth it has not seen, five times over.',
      'housing.r': 'The model explains about 85% of the variation in prices (R² of 0.85) and, on houses it had not seen, its median error was 19%.',
      'housing.fig': '19%',
      'housing.mean': 'For half of the houses the model had not seen, the estimate landed within 19% of the listed price.',
      'housing.l': 'These are asking prices, not sale prices. The model describes associations between price and features; they are not causal effects.',
      'yoga.text': 'A reproducible study by channel, of price elasticity and of income geography with INEGI data, plus the online store.',
      'forecast.title': 'Demand forecasting for a distributor',
      'forecast.meta': 'September 2025 to May 2026. With SmartCFO AI. Private client systems.',
      'forecast.q': 'How much will each branch sell of each manufacturer’s products over the next 52 weeks?',
      'forecast.d': 'About 4,940 sales series, one for each branch and manufacturer pair, in BigQuery, with the Mexican calendar as a feature.',
      'forecast.m': 'Candidate models (Prophet and XGBoost, with SARIMA as a benchmark; for intermittent sales with many zero weeks, also Croston/SBC) are compared by their error on 4 weeks the model had not seen, and a new model only replaces the current one if it makes smaller errors. Validation was repeated over several runs. It all lives in a Kedro pipeline running on Cloud Build; MLflow records every run (96 logged) and the model versions. Vectorising the code (processing series in bulk instead of one by one) made the pipeline run 93 times faster, and a bug that produced flat forecasts was documented and fixed.',
      'forecast.r': 'In the latest validation, in April 2026, about 27,000 forecasts were evaluated on 4 held-out weeks: the mean RMSSE was 0.74 and the median 0.56, and 8 in 10 came in below 1. The first run, in February 2026, scored 2.1, worse than the naive forecast; model selection and tuning brought it down to 0.67 two days later, and it stayed between 0.67 and 0.78 in later runs. The mean absolute error was 6.3 boxes per forecast week.',
      'forecast.fig': 'RMSSE 0.74',
      'forecast.mean': 'RMSSE compares the model’s error with that of a naive forecast (repeat the last value): below 1 beats the naive one; 0.74 ≈ 26% less error. The first run scored 2.1.',
      'forecast.l': 'The 4-week validation window is short next to the 52-week horizon. One evaluated forecast in ten still has an RMSSE of 1.41 or more (90th percentile): there the model does not yet beat the naive forecast. The data and code belong to the client.',
      'forecast.whyTitle': 'Why RMSSE and not percentage error (MAPE)?',
      'forecast.why': 'Each product sells on a different scale: some sell tenths of a box a week, others dozens. A percentage error explodes on small sales: forecasting one box when a tenth was sold is already a 900% error. In this validation MAPE came out around 800%, a number that says nothing useful, so it was dropped. RMSSE measures each series’ error against its own historical variation, so it can be averaged across large and small products.',
      'forecast.fig1Alt': 'Line chart of mean RMSSE per validation run: 2.1 on 8 February, 0.67 on 10 and 0.68 on 11 February, 0.78 on 18 February and 0.74 on 8 and 9 April 2026; April also shows the median, 0.56, and the 90th percentile, 1.41.',
      'forecast.fig1Cap': 'Screenshot of the MLflow monitoring. Mean RMSSE in each validation run: from 2.1 on 8 February 2026 to 0.74 in April. Read it against 1: below it, the model makes smaller errors than the naive forecast. April also logged the median (0.56) and the 90th percentile (1.41).',
      'forecast.fig2Alt': 'Histogram and cumulative curve of validation RMSSE per forecast: most values sit between 0.2 and 1, with a long right tail; the cumulative curve passes 0.8 near an RMSSE of 1.',
      'forecast.fig2Cap': 'Screenshot of the MLflow monitoring. Validation on 4 held-out weeks in an April 2026 run: 27,248 forecasts evaluated and 86,233 observations. On the left, each bar counts how many forecasts fall in that RMSSE range; on the right, the cumulative share. Mean 0.743, median 0.562, 90th percentile 1.41: about 8 in 10 come in below 1.',
      'receipt.title': 'Receipt reader with Claude',
      'receipt.meta': 'Bear & Chimps, July to October 2026. In production.',
      'receipt.q': 'How do you get a kitchen’s purchase receipts into the books without typing them in by hand?',
      'receipt.d': 'Photos of the business’s purchase receipts.',
      'receipt.m': 'The Claude API reads each photo and returns the data in a fixed format (structured outputs), which is checked against a schema before it is saved. Every call has a cost control, and there is a local fallback model (Qwen3-VL).',
      'receipt.r': 'The reader is in production and costs about US$0.02 per receipt.',
      'receipt.fig': 'US$0.02',
      'receipt.mean': 'Reading 100 receipts costs about 2 dollars in model calls.',
      'receipt.l': 'The model proposes and a person approves before anything is recorded.',
      'pos.title': 'Bear & Chimps point of sale',
      'pos.meta': 'July to October 2026. In production.',
      'pos.q': 'How do you coordinate orders from the website and delivery platforms across kitchen, packing and delivery?',
      'pos.d': 'Orders from the website and delivery platforms, arriving through signed webhooks (automatic notices with a verifiable signature), and card payments.',
      'pos.m': 'A Fastify, SQLite and React system with one screen per station (kitchen, packing and delivery) and Telegram operations bots. Deployments run through a script that checks the result and can roll the change back.',
      'pos.r': 'The system is in production, covered by more than 1,300 automated tests.',
      'pos.fig': '1,300+',
      'pos.mean': 'Automated tests that check, on every change, that what already worked still works.',
      'pos.l': 'It is built for a single business’s operations.',
      'naturgy.title': 'Outliers and automation at Naturgy',
      'naturgy.meta': 'January to July 2025. Data science specialist.',
      'naturgy.q': 'How do you flag unusual cases in the data and take hours of manual work off the finance team?',
      'naturgy.d': 'Internal company data, working with the Economics and Finance teams.',
      'naturgy.m': 'I led a team to build an outlier-detection model end to end (Isolation Forest): ETL, orchestration, hyperparameter tuning and performance analysis in H2O and R. I also modernised a customer-segmentation model (K-Means) and built an annual natural-gas consumption model that combines XGBoost with seasonality.',
      'naturgy.r': 'Seven manual finance processes went from 5 hours per task to under 1 minute. The modernised segmentation improved its accuracy by 15% and trains 10% faster.',
      'naturgy.fig': '< 1 min',
      'naturgy.mean': 'What each of those seven tasks takes now; it used to take 5 hours.',
      'naturgy.l': 'Internal company data and models: no public code or data.',
      'clinic.title': 'Clinical records',
      'clinic.meta': '2025 to 2026. A clinic’s private system.',
      'clinic.q': 'How do you record a full consultation without losing what was typed, and with the diagnosis properly coded?',
      'clinic.d': 'Consultations, prescriptions and the complete ICD-10 diagnosis catalogue.',
      'clinic.m': 'Express, PostgreSQL and React. Recording follows 8 steps with autosave, digital prescriptions and a change log. Tests that simulate a person using the system from start to finish (Playwright) and automated deployment (CI/CD).',
      'clinic.r': 'The system guides the consultation in 8 steps, saves as you type and looks up the diagnosis in a catalogue of 14,498 codes.',
      'clinic.fig': '14,498',
      'clinic.mean': 'Diagnosis codes from the International Classification of Diseases (ICD-10), loaded in full so they are searched rather than typed.',
      'clinic.l': 'A private client system: no public code or data.',
      'tide.title': 'Tide',
      'tide.meta': 'October 2026. Public code under a non-commercial licence.',
      'tide.q': 'Can the next menstrual cycle be estimated without sending intimate data to a server?',
      'tide.d': 'What the person logs on their phone: cycle dates and, if they use them, ovulation tests (LH).',
      'tide.m': 'An installable web app (PWA) in React and TypeScript that keeps everything on the phone. With few cycles, the prediction uses the median; with six or more, an average that weighs recent cycles more; confidence rules show how sure each estimate is. Ovulation is estimated from the LH tests. Tested with Vitest and published on GitHub Pages.',
      'tide.r': 'It works without a server: no data leaves the phone.',
      'tide.fig': '6 cycles',
      'tide.mean': 'From the sixth logged cycle, the prediction gives recent months more weight; before that it uses the median, which copes better with one unusual cycle.',
      'tide.l': 'The estimates are statistical: with few logged cycles they are less certain, and they do not replace medical advice.',
      'flights.title': 'Flight price monitor',
      'flights.meta': '2026. Data product.',
      'flights.q': 'When is a flight price genuinely low for a given route?',
      'flights.d': 'Per-route prices gathered by a collector running as a service on a Windows PC.',
      'flights.m': 'Each route has its own threshold: the mean of its prices minus one standard deviation for domestic routes, or minus two for international ones. A FastAPI API stores the data on the server and n8n uploads an Excel report to Google Drive.',
      'flights.r': 'A watchlist that flags routes below their threshold, with its Excel report.',
      'flights.fig': '1 or 2 σ',
      'flights.mean': 'σ is the standard deviation: how much that route’s price normally moves. A price one or two σ below the mean is unusually low for that route.',
      'flights.l': 'It is a rule on past prices, not a forecast: it flags low prices but does not predict whether they will drop further.',
      'sentinel.text': 'Server monitoring with a Claude incident analyst; nothing runs without human approval and a second factor.',
      'agents.title': 'Coding agents',
      'agents.text': 'Assigns tasks to Claude and Codex, runs their tests and opens draft pull requests; it never merges or deploys on its own.',
      'bots.title': 'Sales and support bots',
      'bots.text': 'Telegram and WhatsApp for recording sales and commissions, with Google Sheets, Drive and n8n.',
      'bots.date': '2025 to 2026',
      'puntoclave.text': 'A Next.js store with live Stripe payments, 3D Secure and SPEI.',
      'smartcfo.text': 'Contributed to an MVP for business valuation and financial projections; private product.',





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
