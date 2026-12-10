FROM nginx:1.30.3-alpine
COPY index.html styles.css script.js track.js /usr/share/nginx/html/
RUN mkdir -p /var/log/track && chown nginx:nginx /var/log/track
COPY assets/og-atlas.jpg assets/atlas-noche-1200.webp assets/atlas-noche-2400.webp assets/pronostico-rmsse-corridas.webp assets/pronostico-rmsse-distribucion.webp /usr/share/nginx/html/assets/
COPY assets/fonts/literata-latin-opsz-normal.woff2 assets/fonts/public-sans-latin-wght-normal.woff2 /usr/share/nginx/html/assets/fonts/
COPY output/pdf/cv/Eduardo_Gaitan_CV_A_forecasting_analytics.pdf /usr/share/nginx/html/Eduardo_Gaitan_Resume_2026.pdf
COPY output/pdf/cv/Eduardo_Gaitan_CV_B_applied_ai.pdf /usr/share/nginx/html/Eduardo_Gaitan_CV_AI_Data_Scientist_2026.pdf
COPY output/pdf/cv/ /usr/share/nginx/html/cv/
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
