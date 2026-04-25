# Technical Notes

## Current Behavior

- Root `index.html` is a redirect entry.
- `server.js` serves the maintenance page and enforces bypass logic.
- `public/maintenance/v1.html` is the canonical maintenance screen.
- `maintenance.config.json` controls `enabled`, `retryAfterSeconds`, and `bypassToken`.

## Maintenance Flow

- Public requests receive `503 Service Unavailable`.
- `/healthz` stays available for monitoring.
- A valid `?bypass=` token sets a `maintenance_bypass` cookie.
- Config errors fall back to defaults.

## Code / Structure Notes

- There is no frontend app shell yet for the full learning experience described in `projectSpec.md`.
- The repo still needs `src/components`, `src/data`, `src/styles`, and `src/assets` if it moves toward the graded student experience.
- `TODO.md` tracks the remaining spec work.

## Deployment Notes

- Local run command: `node server.js`
- Default port: `8080`
- This repo currently behaves like a maintenance-only delivery, not the full learning journey from the spec.