# Silken Reason web deployment

Push to main. The existing GitHub Pages workflow builds the parent site and Veyra with Vite and copies public/akiln to /akiln/ unchanged. Run npm run build to check all three locally.

- Parent: src/pages/Home.tsx
- Veyra: /veyra, routed through the parent app
- Akiln: public/akiln/index.html, lab.css, instrument.css and app.js. Use relative asset URLs.

The existing Cloudflare subdomain uses akiln.mjs as a fixed-origin adapter. No second content deployment or DNS change is required. Only if the adapter logic changes, sync it to the subdomain Worker entry dist/server/index.js. Never put secrets in public/.
