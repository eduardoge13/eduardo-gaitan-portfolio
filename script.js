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
      'others.engineering': 'Engineering, by the numbers',
      'ntl.title': 'Night lights and municipal poverty',
      'ntl.meta': '2023 to 2026. Public data. Book chapter under review at UNAM for publication by PUED.',
      'ntl.q': 'How closely does the map of light seen at night from space match the map of poverty in each municipality?',
      'ntl.d': 'Night-time light from NASA’s VIIRS satellite (Black Marble) for 2019 to 2024, CONEVAL’s share of people in poverty by municipality (2020) and INEGI’s municipal boundaries, for all 2,469 municipalities. All 2,469 codes match the 2020 Marco Geoestadístico in all six years, with none missing: 14,814 municipality-year records.',
      'ntl.m': 'A geospatial pipeline in Python and R computes the mean light of each municipality. Models that account for neighbouring municipalities (SLX, spatial-lag and spatial-error models) test whether the relationship holds once geography is considered. Because the 2019 and 2020 light comes on a different scale from 2021 onwards, each year is compared by rank (quantiles), not by value. The atlas is built with Next.js and MapLibre; the map of the 2,469 municipalities is served as a single 23 MB tile file (PMTiles).',
      'ntl.r': 'More light usually goes with less poverty, but not always. Auditing my own analysis, I found three calculation errors in the light data: a normalisation with the wrong divisor, which produced standardised values (z-scores) up to 1,252 when anything past 3 or 4 is already unusual; the logarithm of zero, which gives minus infinity; and a double average that reordered the ranking of municipalities. They are fixed and exposed in an errata section inside the atlas, which also shows the faulty data, and 72 automated tests cover them and pass.',
      'ntl.fig': 'ρ = −0.26',
      'ntl.mean': 'Rank correlation (Spearman) between 2024 light and 2020 poverty: negative and weak. Brighter municipalities tend to be less poor, with many exceptions.',
      'ntl.l': 'The latest municipal poverty measurement is from 2020, so the light of later years has no official counterpart. In the brightest municipalities the light saturates and no longer tells them apart. A correlation does not show that one thing causes the other.',
      'market.title': 'Demand, competition and capital for a restaurant',
      'market.meta': 'September and October 2026. Confidential client.',
      'market.q': 'Where is the demand, who competes for it, and how much capital does opening take?',
      'market.d': 'INEGI’s business directory (DENUE) to locate competitors, other INEGI data and the client’s operations.',
      'market.m': 'An attraction model that splits demand by distance and by how attractive each location is (Huff model), calibrated and tested by leaving out one municipality at a time (8 municipalities), so it is always scored on data it was not fitted on. Regressions that account for neighbouring areas (OLS, SAR and SEM), validated by geographic blocks so the model is not rewarded for mere proximity. Competitor clustering, time-series forecasts (ETS and SARIMA) and 20,000 simulated scenarios (Monte Carlo) for the capital plan, with an analysis of which assumption weighs most on the result (Sobol sensitivity).',
      'market.r': 'On data it had not seen, the demand model’s median error was 23%, against 74% for a simple baseline. In validation by 5 geographic blocks, the simple regression (OLS) explained 74.5% of the variation (R² 0.745), the same as the spatial one (SAR, 0.743) and more than LightGBM (0.714), so the simple one was chosen. A neural network on Sentinel-2 satellite images (ResNet-18) was tested and dropped because its gain was not reliable; the negative result is published in the study. Delivered as a reproducible Python report and an investor deck.',
      'market.fig': '23%',
      'market.mean': 'In half of the cases the model was off by 23% or less; a simple rule, by 74%. It is about three times as accurate as that baseline.',
      'market.l': 'The business data belongs to the client; only the methods, the validation metrics and aggregate orders per day are published here.',
      'market.whyTitle': 'Checked against reality',
      'market.why': 'Twenty-eight days after opening, the study was compared with what happened: 6.2 orders a day against 5.6 expected by the simulation, within the forecast range. The 7-day BI forecast failed: its mean percentage error (MAPE) was 83% and the naive forecast (repeat the last value) beat it, because it overfitted the opening weekend. The failure was reported as is. The estimated break-even point is 9.8 orders a day.',
      'housing.title': 'Housing prices in Monterrey',
      'housing.meta': 'August 2026. Public data. A 17-slide deck for developers.',
      'housing.q': 'What explains the listed price of a house across 12 municipalities in the Monterrey area?',
      'housing.d': 'Out of 9,653 published listings, collected with Playwright, 936 clean houses remained across 12 municipalities.',
      'housing.m': 'A hedonic price regression: it estimates how much each feature of the house and its location adds to the price. It was validated in 5 parts (KFold cross-validation): the model is fitted on four fifths of the data and scored on the fifth it has not seen, five times over.',
      'housing.r': 'The model explains about 85% of the variation in prices (R² of 0.85) and, on houses it had not seen, its median error was 19%. A square metre of land in San Pedro Garza García is listed at 5.7 times the price in Cadereyta Jiménez.',
      'housing.fig': '19%',
      'housing.mean': 'For half of the houses the model had not seen, the estimate landed within 19% of the listed price.',
      'housing.l': 'These are asking prices, not sale prices. The model describes associations between price and features; they are not causal effects.',
      'yoga.text': 'A reproducible study by channel, of price elasticity and of income geography with INEGI data, plus the online store.',
      'forecast.title': 'Demand forecasting for a distributor',
      'forecast.meta': 'September 2025 to May 2026. With SmartCFO AI. Private client systems.',
      'forecast.q': 'How many boxes will each branch sell over the next 52 weeks?',
      'forecast.d': 'The distributor’s sales and inventory history, measured in boxes, in BigQuery, with the Mexican calendar as a feature. A full run reads 91.4 million inventory rows and launches 87,498 model tasks (350 chunks, 7 parallel Dask workers, Prophet and XGBoost); the forecasting stage took 255.9 minutes and the output is a table of 6,744,172 forecast rows for BigQuery.',
      'forecast.m': 'Candidate models (Prophet and XGBoost, with SARIMA as a benchmark; for intermittent sales with many zero weeks, also Croston/SBC) are compared by their error on 4 weeks the model had not seen, and a new model only replaces the current one if it makes smaller errors. Validation was repeated over several runs. It all lives in a 22-step Kedro pipeline, orchestrated with Prefect and run on Cloud Build. There is a history of 96 runs in MLflow (April 2026 report) and 13 forecast bundles stored in the model registry, each with its manifest and its validation.',
      'forecast.r': 'In the latest validation, in April 2026, each SKU’s time series was scored with each of the 3 models (about 27,000 forecasts in total) on 4 held-out weeks: the mean RMSSE was 0.74 and the median 0.56, and 8 in 10 came in below 1. The first run, in February 2026, scored 2.1, worse than the naive forecast; model selection and tuning brought it down to 0.67 two days later, and it stayed between 0.67 and 0.78 in later runs. The mean absolute error was 6.3 boxes per forecast week.',
      'forecast.fig': 'RMSSE 0.74',
      'forecast.mean': 'RMSSE compares the model’s error with that of a naive forecast (repeat the last value): below 1 beats the naive one; 0.74 ≈ 26% less error. The first run scored 2.1.',
      'forecast.l': 'The 4-week validation window is short next to the 52-week horizon. One evaluated forecast in ten still has an RMSSE of 1.41 or more (90th percentile): there the model does not yet beat the naive forecast. The data and code belong to the client.',
      'forecast.fig1Alt': 'Line chart of mean RMSSE per validation run: 2.1 on 8 February, 0.67 on 10 and 0.68 on 11 February, 0.78 on 18 February and 0.74 on 8 and 9 April 2026; April also shows the median, 0.56, and the 90th percentile, 1.41.',
      'forecast.fig1Cap': 'Screenshot of the MLflow monitoring. Mean RMSSE in each validation run: from 2.1 on 8 February 2026 to 0.74 in April. Read it against 1: below it, the model makes smaller errors than the naive forecast. April also logged the median (0.56) and the 90th percentile (1.41).',
      'forecast.fig2Alt': 'Histogram and cumulative curve of validation RMSSE per forecast: most values sit between 0.2 and 1, with a long right tail; the cumulative curve passes 0.8 near an RMSSE of 1.',
      'forecast.fig2Cap': 'Screenshot of the MLflow monitoring. Validation on 4 held-out weeks in an April 2026 run: 27,248 forecasts evaluated and 86,233 observations. On the left, each bar counts how many forecasts fall in that RMSSE range; on the right, the cumulative share. Mean 0.743, median 0.562, 90th percentile 1.41: about 8 in 10 come in below 1.',
      'forecast.whyTitle': 'Why RMSSE and not percentage error (MAPE)?',
      'forecast.why': 'Each product sells on a different scale: some sell tenths of a box a week, others dozens. A percentage error explodes on small sales: forecasting one box when a tenth was sold is already a 900% error. In this validation MAPE came out around 800%, a number that says nothing useful, so it was dropped. RMSSE measures each series’ error against its own historical variation, so it can be averaged across large and small products.',
      'forecast.note2Title': 'What I learned: winning on the metric is not enough',
      'forecast.note2': 'In one validation, SARIMA “won” in 88% of product-and-branch combinations (RMSSE 1.155 against 1.208 for Prophet), but its forecasts were flat: almost the same number every week. Added up, they gave about 14 million units on the dashboard indicator, against a real 5 to 7 million. It was removed with an explicit rule in the query and in the configuration, and documented.',
      'pos.title': 'Bear & Chimps point of sale',
      'pos.meta': 'July to October 2026. In production.',
      'pos.q': 'How do you coordinate orders from the website and delivery platforms across kitchen, packing and delivery?',
      'pos.d': 'Orders from the website and delivery platforms, arriving through signed webhooks (automatic notices with a verifiable signature), and card payments.',
      'pos.m': 'A Fastify, SQLite and React system with one screen per station (kitchen, packing and delivery) and Telegram operations bots. Deployments run through a script that checks the result and can roll the change back.',
      'pos.r': 'The system is in production. Its automated tests include 64 business-rule files and 39 smoke tests (quick runs in a real browser to check the basics work); a single command runs them all and stops if any fails. Photos of purchase receipts go through a reader built on the Claude API that returns the data in a fixed format (structured outputs), with a local Qwen3-VL fallback and human approval before anything is recorded.',
      'pos.fig': '64 + 39',
      'pos.mean': 'Automated test files: 64 for business rules and 39 browser runs. They check, on every change, that what already worked still works. These are file counts, not a run result.',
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
      'tide.r': 'It works without a server: no data leaves the phone. It has 71 automated tests, all passing.',
      'tide.fig': '6 cycles',
      'tide.mean': 'From the sixth logged cycle, the prediction gives recent months more weight; before that it uses the median, which copes better with one unusual cycle.',
      'tide.l': 'The estimates are statistical: with few logged cycles they are less certain, and they do not replace medical advice.',
      'flights.title': 'Flight radar: a Telegram quoting bot, price collectors and a landing page',
      'flights.meta': '2026. Data product.',
      'flights.q': 'When is a flight price genuinely low for a given route?',
      'flights.d': 'Google Flights prices gathered from two sources (SearchApi and the fast-flights library) by a collector running as a service on a Windows PC, which sends them to an API on a server.',
      'flights.m': 'Each route has its own threshold: the mean of its prices minus one standard deviation for domestic routes, or minus two for international ones. To avoid being blocked, the collector waits 1 to 3 seconds between queries, runs each in an isolated process with a 120-second limit, queries every 4 or 8 hours, respects a monthly cap on the paid source and handles 429 errors (too many requests). A FastAPI API stores the data and n8n uploads an Excel report to Google Drive.',
      'flights.r': 'A watchlist that flags routes below their threshold, with its Excel report. On top of it, a Telegram bot quotes trips: with “/cotizar MEX MAD 2026-10-18 2026-10-28 2” it replies with up to five options, each with a validated Google Flights link, price, airline and stops, and builds a PDF proposal with the agency’s branding and a QR code. The Blue Sky Travel landing page (Astro, nginx and Docker) leads to that conversation on WhatsApp.',
      'flights.fig': '1 or 2 σ',
      'flights.mean': 'σ is the standard deviation: how much that route’s price normally moves. A price one or two σ below the mean is unusually low for that route.',
      'flights.l': 'It is a rule on past prices, not a forecast: it flags low prices but does not predict whether they will drop further. Bot usage and price accuracy are not measured, and the PDF in the image is a demo. The API has 15 routes and 15 test functions written.',
      'sentinel.text': 'Server monitoring with a Claude incident analyst; nothing runs without human approval and a second factor.',
      'agents.title': 'Coding agents',
      'agents.text': 'Assigns tasks to Claude and Codex, runs their tests and opens draft pull requests; it never merges or deploys on its own.',
      'bots.title': 'Sales and support bots',
      'bots.text': 'Telegram and WhatsApp for recording sales and commissions, with Google Sheets, Drive and n8n.',
      'bots.date': '2025 to 2026',
      'puntoclave.text': 'A Next.js store with live Stripe payments, 3D Secure and SPEI.',
      'smartcfo.text': 'Contributed to an MVP for business valuation and financial projections; private product.',
      'others.engineeringIntro': 'Counts taken from the code. A commit is a change saved to the history; a test case is an automated check. These are counts, not runs, except where it says “pass”.',
      'eng.forecastTitle': 'Demand forecasting',
      'eng.forecast': 'A 22-step pipeline (Kedro, orchestrated with Prefect), 565 commits and 205 test functions in 31 files of the forecasting module.',
      'eng.core': 'The shared base of the point-of-sale systems: 743 test cases in 63 files.',
      'eng.runTitle': 'Tests that pass',
      'eng.run': '72 in the night-lights atlas and 71 in Tide, run for this page.',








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
      'gal.ntl.label': 'Screenshots of the night-light and poverty atlas',
      'gal.ntl.1.alt': 'Atlas screenshot: map of Mexico with municipalities coloured by night-time light, controls on the left and a scatter plot on the right.',
      'gal.ntl.1.cap': 'National view of the atlas: mean night-time light by municipality in 2024, with the light-versus-poverty chart on the right.',
      'gal.ntl.2.alt': 'Atlas screenshot with Cuauhtémoc highlighted on a uniformly coloured map and a notice about the brightest class.',
      'gal.ntl.2.cap': 'Zoom on Cuauhtémoc, Mexico City: in the brightest class light no longer tells municipalities apart, and the atlas says so.',
      'gal.ntl.3.alt': 'Atlas screenshot with 152 municipalities selected in the scatter plot and highlighted on the night map of Mexico.',
      'gal.ntl.3.cap': 'The “bright and poor” selection: 152 municipalities with a lot of light and 60% or more poverty. Dragging over the chart lights them up on the map.',
      'gal.ntl.4.alt': 'Atlas reading screenshot with text on the left and a map of the Chiapas highlands on the right.',
      'gal.ntl.4.cap': 'Guided reading: Chamula and Zinacantán exceed 96% poverty and sit at the 81st and 91st percentiles of light; light measures where people and street lighting are, not how much they earn.',
      'gal.ntl.5.alt': 'Screenshot of the atlas errata page, with a “Says” versus “Should say” table.',
      'gal.ntl.5.cap': 'Public errata page: the three errors in the original analysis, with what it said, what it should say and the fix.',
      'gal.market.label': 'Charts from the market study',
      'gal.market.1.alt': 'Map by area around a central point: blues and reds for restaurants in excess or in shortage.',
      'gal.market.1.cap': 'Unserved demand by area (AGEB) around the restaurant: blue where there are more restaurants than the area supports, red where there are fewer. Spatial lag model, 400 areas.',
      'gal.market.2.alt': 'Map with areas in red (high-high) and blue (low-low) around the restaurant.',
      'gal.market.2.cap': 'High-value areas: clusters of the socioeconomic index by area (LISA), with 999 permutations and a 5% false discovery rate control.',
      'gal.market.3.alt': 'Bar chart of monthly eating-out spending, survey versus model, for five groups.',
      'gal.market.3.cap': 'Spending check: what the ENIGH 2024 survey reports against what the model computes, by eating-out spending group. The two highest-spending groups land within 7%; the lowest-spending one lands 25% below.',
      'gal.housing.label': 'Charts from the housing analysis',
      'gal.housing.1.alt': 'Horizontal bar chart of houses for sale by municipality in the Monterrey area.',
      'gal.housing.1.cap': 'Houses listed for sale by municipality, as counted by the portal: 9,653 across 12 municipalities. Monterrey and San Pedro highlighted.',
      'gal.housing.2.alt': 'Dot chart with ranges by municipality; San Pedro Garza García is the highest.',
      'gal.housing.2.cap': 'List price per square metre of land by municipality: the dot is the median and the bar the interquartile range.',
      'gal.housing.3.alt': 'Bar chart of ten neighbourhoods with price per m², number of listings and lot size.',
      'gal.housing.3.cap': 'Ten neighbourhoods with their median price per square metre of land; median lot size is shown beside: the smaller the lot, the higher the price per m² for the same product.',
      'gal.housing.4.alt': 'Scatter plot of price against land area with points for six types of zone.',
      'gal.housing.4.cap': 'List price against land area, on a log scale, by type of zone. These are associations between listings, not causal effects.',
      'gal.pos.label': 'Screens from the point-of-sale system',
      'gal.pos.1.alt': 'Screenshot of the point-of-sale kitchen screen, with order cards.',
      'gal.pos.1.cap': 'Kitchen screen: the orders to prepare, with no customer names or phone numbers.',
      'gal.pos.2.alt': 'Hexagon map around the restaurant with driving minutes and delivery zones in orange.',
      'gal.pos.2.cap': 'Delivery coverage by hexagon: the number is driving time in minutes, computed with OpenStreetMap; orange where delivery is offered.',
      'gal.pos.3.alt': 'Line chart of daily orders with forecast, bars by weekday and a heat map by hour.',
      'gal.pos.3.cap': 'Automatic analysis in the reports panel: daily orders with a 14-day forecast and an 80% probability band, Saturday as the strongest day and the peak hour.',
      'gal.pos.4.alt': 'Heat map of orders by day and hour, and bars with the total per hour.',
      'gal.pos.4.cap': 'Orders by weekday and hour: the busiest hour is 7 to 8 pm; the hourly total is used to plan shifts.',
      'gal.prev': 'Previous',
      'gal.next': 'Next',
      'gal.tide.label': 'Screens from the Tide app with sample data',
      'gal.tide.1.alt': 'Mobile screenshot of the Tide app: a ring showing day 10 of about 30 and the follicular phase.',
      'gal.tide.1.cap': 'The “Today” screen with sample data: the cycle day, the phase and an estimate of the next period, in plain words.',
      'gal.tide.2.alt': 'Mobile screenshot of the Tide calendar with days marked by colour.',
      'gal.tide.2.cap': 'Calendar with period, estimated ovulation and fertile days; estimates are drawn with a dashed line, not as facts.',
      'gal.tide.3.alt': 'Mobile screenshot of the Tide summary with cards for mean and median cycle and a bar chart.',
      'gal.tide.3.cap': 'Summary computed on the phone: mean and median cycle, and bars per cycle; unusual cycles are striped and weigh less.',
      'gal.clinic.label': 'Screens from the consultation system with demo data',
      'gal.clinic.1.alt': 'Screenshot of the patient and vital-signs form of an outpatient system, with demo data.',
      'gal.clinic.1.cap': 'Patient and vital signs entry, with a demo patient: each field shows its normal range.',
      'gal.clinic.2.alt': 'Screenshot of the assessment step with reason for visit and review of systems, demo data.',
      'gal.clinic.2.cap': 'The consultation in four steps (patient, assessment, plan and close), with autosave.',
      'gal.clinic.3.alt': 'Screenshot of the ICD-10 diagnosis search with results for pharyngitis.',
      'gal.clinic.3.cap': 'Diagnosis search in the ICD-10 catalogue: typing “faringitis” suggests codes with their category.',
      'gal.forecast.label': 'Monitoring screenshots from MLflow',
      'gal.flights.label': 'Flight radar pieces: PDF proposal and landing page',
      'gal.flights.1.alt': 'Blue Sky Travel flight proposal from Mexico City to Madrid, with an estimated total price, a detail table and a QR code.',
      'gal.flights.1.cap': 'Quote PDF built by the bot: route, dates, airline, price per person and a QR code to the validated search. It is a demo and the person’s name is covered.',
      'gal.flights.2.alt': 'Top of the Blue Sky Travel page on desktop, with a mountain photograph, and on mobile.',
      'gal.flights.2.cap': 'The live Blue Sky Travel landing page, on desktop and mobile: a single Astro page that leads to the WhatsApp conversation.',
      'link.bluesky': 'Blue Sky Travel landing page',
      'hl.1': 'The error of a demand forecast, measured against a naive forecast (RMSSE), fell from 2.1 to 0.74 between February and April 2026.',
      'hl.2': 'One forecasting run reads 91.4 million rows and launches 87,498 model tasks in 255.9 minutes, on 7 parallel workers.',
      'hl.3': 'Median error of a market model on municipalities it had not seen, against a naive forecast: leave-one-municipality-out validation.',
      'hl.4': '2,469 municipalities over 6 years in the night-light atlas; every code matches the INEGI framework and three of my own errors were fixed and published.',
      'hl.5': 'When a BI forecast failed against reality I reported it as such: 83% MAPE and worse than the naive forecast.',
      'hl.title': 'Highlights',
      'gal.shops.label': 'Online stores: Punto Clave and Yoga Verde',
      'gal.shops.1.alt': 'Mobile screenshot of the Punto Clave store with an iPhone 17 on sale and a pay-by-card button.',
      'gal.shops.1.cap': 'Punto Clave: product card on mobile, with photo, price, availability and card or WhatsApp checkout. Public capture from 4 November 2026, with no purchase made.',
      'gal.shops.2.alt': 'Mobile screenshot of the Yoga Verde store with a coconut-milk body cream.',
      'gal.shops.2.cap': 'Yoga Verde: product page of the public store, with its listing, breadcrumb and cart.',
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

  // Image carousels: swipe/scroll works without JS; buttons, arrow keys and the counter are added here.
  document.querySelectorAll('.galeria').forEach((gallery) => {
    const track = gallery.querySelector('.galeria-pista');
    const slides = [...track.children];
    const controls = gallery.querySelector('.galeria-control');
    const prev = gallery.querySelector('.galeria-prev');
    const next = gallery.querySelector('.galeria-next');
    const count = gallery.querySelector('.galeria-cuenta');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const step = () => slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth;
    const current = () => Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / step())));
    const go = (index) => track.scrollTo({ left: Math.min(slides.length - 1, Math.max(0, index)) * step(), behavior: reduce.matches ? 'auto' : 'smooth' });
    const update = () => {
      const index = current();
      count.textContent = (index + 1) + ' / ' + slides.length;
      prev.disabled = index === 0;
      next.disabled = index === slides.length - 1;
    };
    controls.hidden = false;
    prev.addEventListener('click', () => go(current() - 1));
    next.addEventListener('click', () => go(current() + 1));
    track.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); go(current() - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); go(current() + 1); }
    });
    track.addEventListener('scroll', () => window.requestAnimationFrame(update), { passive: true });
    update();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  document.querySelector('.language-switch').hidden = false;
  render();
  writeLocation('replace');
})();
