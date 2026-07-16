# Static site: index.html + scrub-engine.js + pre-rendered stills/clips.
# nginx-unprivileged runs as non-root (uid 101) and listens on 8080.
FROM nginxinc/nginx-unprivileged:1.29-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY index.html scrub-engine.js /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
