# ARISE — Landing Page (Vite + React + Tailwind)

This workspace contains a Vite + React + Tailwind prototype for an ultra‑premium sci‑fi landing page for "Solo Leveling: Arise".

Quick start (Windows PowerShell):

```powershell
# 1. Ensure Node >= 18 is installed
node -v

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open the local dev URL printed by Vite (http://localhost:3000 or 5173)
```

Notes and troubleshooting:
- The project uses ESM in `vite.config.js`. `package.json` includes `"type": "module"` so ESM imports work.
- Do not run `node scripts.js` directly — that file expects DOM APIs; use the dev server instead.
- If you see an error about `@vitejs/plugin-react` being ESM-only, ensure your Node version is recent (Node 18+ recommended).
- If Tailwind styles do not appear, confirm `postcss`/`tailwindcss` are installed and restart the Vite dev server.

Build output is in `dist/`. The site is published to GitHub Pages from the `gh-pages` branch.

Want me to: integrate three.js into the React `Hero` component, add a trailer modal, or produce an 8K hero image optimized for web? Reply with which task you want next.

# Arise-Landing-page
