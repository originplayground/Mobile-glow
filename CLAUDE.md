# Mobile Glow concepts

Read `DESIGN.md` before designing or changing a concept — it lists the design skills to use, in order, and the rules every screen follows (phone-first, native fidelity, anti-slop, motion, honesty about prices and placeholders).

- Showcase app: `index.html` + `assets/` (hash routes `#/`, `#/c/<id>/<page>`, `#/compare`, `#/build`, `#/playbook`).
- Phone-first concepts: `concepts/<id>/app.html`, shared kit in `concepts/shared/`, runtime in `runtime/dc-runtime.js`.
- Prices live in `concepts/shared/menu.js` and come from mobileglow.ca. Don't invent prices, reviews or stats.
- Verify with `python3 scripts/audit.py` (serve the repo on :8765 first). Zero overflow, zero console errors.
- Deploys to Vercel from `main` (static, no build).
