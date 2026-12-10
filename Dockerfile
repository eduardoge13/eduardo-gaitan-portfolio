FROM nginx:1.30.3-alpine
COPY index.html styles.css script.js track.js /usr/share/nginx/html/
RUN mkdir -p /var/log/track && chown nginx:nginx /var/log/track
COPY assets/og-atlas.jpg assets/atlas-noche-1200.webp assets/atlas-noche-2400.webp assets/pronostico-rmsse-corridas.webp assets/pronostico-rmsse-distribucion.webp /usr/share/nginx/html/assets/
COPY assets/g-atlas-cdmx.webp assets/g-atlas-dispersion.webp assets/g-atlas-erratas.webp assets/g-atlas-lectura.webp assets/g-atlas-pais.webp assets/g-clinica-cie.webp assets/g-clinica-consulta.webp assets/g-clinica-paciente.webp assets/g-mercado-demanda.webp assets/g-mercado-enigh.webp assets/g-mercado-lisa.webp assets/g-pos-heatmap.webp assets/g-pos-mapa.webp assets/g-pos-pronostico.webp assets/g-tide-calendario.webp assets/g-tide-hoy.webp assets/g-tide-resumen.webp assets/g-vivienda-colonias.webp assets/g-vivienda-dispersion.webp assets/g-vivienda-mercado.webp assets/g-vivienda-precio.webp assets/g-vuelos-landing.webp assets/g-vuelos-pdf.webp assets/pos-cocina-limpia.webp assets/punto-clave-catalogo.webp assets/yoga-verde-producto.webp /usr/share/nginx/html/assets/
COPY assets/fonts/literata-latin-opsz-normal.woff2 assets/fonts/public-sans-latin-wght-normal.woff2 /usr/share/nginx/html/assets/fonts/
COPY output/pdf/cv/Eduardo_Gaitan_CV_A_forecasting_analytics.pdf /usr/share/nginx/html/Eduardo_Gaitan_Resume_2026.pdf
COPY output/pdf/cv/Eduardo_Gaitan_CV_B_applied_ai.pdf /usr/share/nginx/html/Eduardo_Gaitan_CV_AI_Data_Scientist_2026.pdf
COPY output/pdf/cv/ /usr/share/nginx/html/cv/
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
