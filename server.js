const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const PORT = Number(process.env.PORT || 8080);
const PUBLIC_DIR = path.join(__dirname, 'public');
const CONFIG_FILE = path.join(__dirname, 'maintenance.config.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp'
};

const DEFAULT_CONFIG = {
  enabled: true,
  retryAfterSeconds: 3600,
  bypassToken: 'change-me-now'
};

function validateConfig(rawConfig) {
  const enabled = typeof rawConfig.enabled === 'boolean' ? rawConfig.enabled : DEFAULT_CONFIG.enabled;
  const retryAfterSeconds = Number.isFinite(rawConfig.retryAfterSeconds) && rawConfig.retryAfterSeconds > 0
    ? Math.floor(rawConfig.retryAfterSeconds)
    : DEFAULT_CONFIG.retryAfterSeconds;
  const bypassToken = typeof rawConfig.bypassToken === 'string'
    ? rawConfig.bypassToken
    : DEFAULT_CONFIG.bypassToken;

  return {
    enabled,
    retryAfterSeconds,
    bypassToken
  };
}

function loadConfig() {
  try {
    const parsed = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    return validateConfig({ ...DEFAULT_CONFIG, ...parsed });
  } catch (error) {
    console.warn('[maintenance] Invalid config file, using defaults');
    return validateConfig(DEFAULT_CONFIG);
  }
}

function parseCookies(cookieHeader = '') {
  return cookieHeader
    .split(';')
    .map((part) => part.trim())
    .filter(Boolean)
    .reduce((cookies, pair) => {
      const [name, ...rest] = pair.split('=');
      cookies[name] = decodeURIComponent(rest.join('='));
      return cookies;
    }, {});
}

function resolveRouteAlias(pathname) {
  if (pathname === '/maintenance') return '/maintenance/v1.html';
  if (pathname === '/maintenance/v1') return '/maintenance/v1.html';
  if (pathname === '/') return '/maintenance/v1.html';
  return pathname;
}

function sendText(res, statusCode, body, headers = {}) {
  res.writeHead(statusCode, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    ...headers
  });
  res.end(body);
}

function serveFile(res, filePath, statusCode = 200, extraHeaders = {}) {
  fs.readFile(filePath, (error, content) => {
    if (error) {
      sendText(res, 404, 'Not found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const type = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(statusCode, {
      'Content-Type': type,
      'Content-Length': content.length,
      ...extraHeaders
    });
    res.end(content);
  });
}

function redirectWithoutBypassParam(res, urlObj) {
  urlObj.searchParams.delete('bypass');
  const cleanPath = `${urlObj.pathname}${urlObj.search}`;
  res.writeHead(302, {
    Location: cleanPath || '/',
    'Set-Cookie': 'maintenance_bypass=1; Path=/; HttpOnly; SameSite=Lax'
  });
  res.end();
}

function getMaintenancePagePath() {
  return path.join(PUBLIC_DIR, 'maintenance', 'v1.html');
}

function getPublicFilePath(requestPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(requestPath);
  } catch {
    return null;
  }

  const relativeRequestPath = decoded.replace(/^\/+/, '');
  const absolutePath = path.resolve(PUBLIC_DIR, relativeRequestPath);
  const relativeToPublic = path.relative(PUBLIC_DIR, absolutePath);

  if (relativeToPublic.startsWith('..') || path.isAbsolute(relativeToPublic)) {
    return null;
  }

  return absolutePath;
}

const server = http.createServer((req, res) => {
  const host = req.headers.host || `localhost:${PORT}`;
  const urlObj = new URL(req.url || '/', `http://${host}`);
  const pathname = resolveRouteAlias(urlObj.pathname);
  const config = loadConfig();

  if (pathname === '/healthz') {
    const payload = JSON.stringify({
      ok: true,
      maintenanceEnabled: Boolean(config.enabled)
    });

    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(payload),
      'Cache-Control': 'no-store'
    });
    res.end(payload);
    return;
  }

  if (config.enabled) {
    const bypassParam = urlObj.searchParams.get('bypass');
    if (config.bypassToken && bypassParam && bypassParam === config.bypassToken) {
      redirectWithoutBypassParam(res, urlObj);
      return;
    }

    const cookies = parseCookies(req.headers.cookie);
    const hasBypassCookie = cookies.maintenance_bypass === '1';

    if (!hasBypassCookie) {
      const maintenancePage = getMaintenancePagePath();
      serveFile(res, maintenancePage, 503, {
        'Retry-After': String(config.retryAfterSeconds),
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow'
      });
      return;
    }
  }

  const filePath = getPublicFilePath(pathname);
  if (!filePath) {
    sendText(res, 403, 'Forbidden');
    return;
  }

  fs.stat(filePath, (error, stat) => {
    if (error) {
      sendText(res, 404, 'Not found');
      return;
    }

    if (stat.isDirectory()) {
      const indexPath = path.join(filePath, 'index.html');
      serveFile(res, indexPath);
      return;
    }

    serveFile(res, filePath);
  });
});

server.listen(PORT, () => {
  console.log(`Maintenance server running at http://localhost:${PORT}`);
});
