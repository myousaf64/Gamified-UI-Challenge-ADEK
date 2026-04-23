# Gamified-UI-Challenge-ADEK
A gamified learning path interface for elementary and middle school science and math topics, focused on guiding students through interactive lessons and challenges. The design incorporates visual elements inspired by the UAE’s national identity to create a familiar and engaging learning experience.

## Maintenance Mode (V1 Only)

This repository is set to a single maintenance page flow.

- Public users see `public/maintenance/v1.html` while maintenance is enabled.
- You can still bypass maintenance privately using a token.
- No extra progression pages are included.

## Project Structure

- `server.js`: HTTP server + maintenance gate logic
- `maintenance.config.json`: one-file control switch
- `public/index.html`: normal website placeholder (shown when maintenance disabled)
- `public/maintenance/v1.html`: active maintenance page

## Run Locally

1. Open terminal in project folder.
2. Start server:

```bash
node server.js
```

3. Open in browser:

- Active site view: `http://localhost:8080/`
- Health endpoint: `http://localhost:8080/healthz`

## Control Maintenance Mode

Edit `maintenance.config.json`:

```json
{
	"enabled": true,
	"retryAfterSeconds": 3600,
	"bypassToken": "change-me-now"
}
```

### Meaning

- `enabled`: `true` keeps public users on maintenance page
- `retryAfterSeconds`: informs clients when to retry
- `bypassToken`: private token for builder access

## Builder Bypass Access

When maintenance is enabled, use this once in browser:

```text
http://localhost:8080/?bypass=change-me-now
```

After first use, a cookie keeps your browser bypassed while public users still see maintenance.

## Production Notes

- Returns HTTP `503 Service Unavailable` during maintenance.
- Sends `Retry-After` header based on config.
- Keeps health check route available for monitoring.
- Supports route allowlist and builder-only bypass.
