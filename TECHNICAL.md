# Technical Notes

## Current Behavior

- Root `index.html` now boots a Vite + React frontend app.
- Primary experience follows onboarding -> dashboard -> lessons -> quiz -> progress -> profile.
- Mock progress state persists in localStorage (`nukhba-quest-progress-v1`).

## Frontend Structure

- `src/components` contains screen and shared UI components.
- `src/data/mockData.js` contains modules, challenge questions, and avatar data.
- `src/styles/global.css` contains design tokens, responsive layout, and motion rules.
- `src/App.jsx` orchestrates flow, state, rewards, and navigation.

## UX/Design Notes

- UAE-inspired palette and motifs integrated with restraint.
- Accessibility baseline includes semantic landmarks, focus states, and reduced-motion support.
- Bilingual readiness included through RTL-safe spacing and labeling strategy.

## Legacy Maintenance Flow

- Legacy maintenance screen preserved at `public/maintenance/v1.html`.
- `server.js` and `maintenance.config.json` still support maintenance-mode fallback.
- Health endpoint remains available at `/healthz` when maintenance server is used.