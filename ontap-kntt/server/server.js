/*
 * Máy chủ SaoÔn cho VPS: đăng nhập bằng VNSKILLS ID (OAuth 2.0 / OpenID Connect, có PKCE)
 * và lưu tiến độ học của từng tài khoản. Không cần thư viện ngoài (Node.js 18+).
 *
 * Chạy:  node server/server.js   (cấu hình bằng biến môi trường, xem server/.env.example)
 * Trước đó build app: node scripts/build-single.js  → dist/saoon.html
 */
'use strict';
const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// ---------- Cấu hình ----------
loadEnv(path.join(__dirname, '.env'));
const E = process.env;
const CFG = {
  port: +(E.PORT || 8080),
  host: E.HOST || '127.0.0.1',
  base: (E.BASE_URL || 'http://localhost:8080').replace(/\/$/, ''),
  mode: E.AUTH_MODE || 'oidc', // 'oidc' | 'dev' (chỉ để thử trên máy, KHÔNG dùng thật)
  issuer: E.OIDC_ISSUER || '',
  authUrl: E.OIDC_AUTH_URL || '',
  tokenUrl: E.OIDC_TOKEN_URL || '',
  userinfoUrl: E.OIDC_USERINFO_URL || '',
  clientId: E.OIDC_CLIENT_ID || '',
  clientSecret: E.OIDC_CLIENT_SECRET || '',
  scope: E.OIDC_SCOPE || 'openid profile email',
  provider: E.PROVIDER_NAME || 'VNSKILLS ID',
  secret: E.SESSION_SECRET || '',
  dataDir: path.resolve(E.DATA_DIR || path.join(__dirname, 'data')),
  app: path.resolve(E.APP_FILE || path.join(__dirname, '..', 'dist', 'saoon.html')),
  imgDir: path.resolve(path.join(path.dirname(E.APP_FILE || path.join(__dirname, '..', 'dist', 'saoon.html')), 'img')),
  days: +(E.SESSION_DAYS || 30),
};
if (!CFG.secret || CFG.secret.length < 32) fail('Cần SESSION_SECRET dài ít nhất 32 kí tự (ví dụ: openssl rand -hex 32).');
if (CFG.mode === 'oidc' && !CFG.clientId) fail('Cần OIDC_CLIENT_ID (lấy từ plugin OAuth server trên WordPress).');
if (CFG.mode === 'dev' && CFG.base.startsWith('https://')) fail('AUTH_MODE=dev chỉ dùng để thử trên máy, không bật trên tên miền thật.');
const SECURE = CFG.base.startsWith('https://');
fs.mkdirSync(path.join(CFG.dataDir, 'users'), { recursive: true });

function fail(msg) { console.error('[SaoÔn] ' + msg); process.exit(1); }
function loadEnv(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}

// ---------- Tìm địa chỉ OAuth (OpenID discovery) ----------
async function discover() {
  if (CFG.mode !== 'oidc' || (CFG.authUrl && CFG.tokenUrl)) return;
  if (!CFG.issuer) fail('Cần OIDC_ISSUER hoặc đủ OIDC_AUTH_URL + OIDC_TOKEN_URL.');
  const r = await fetch(CFG.issuer.replace(/\/$/, '') + '/.well-known/openid-configuration').catch((e) => fail('Không kết nối được ' + CFG.issuer + ': ' + (e.cause ? e.cause.code || e.cause.message : e.message)));
  if (!r.ok) fail('Không đọc được ' + CFG.issuer + '/.well-known/openid-configuration');
  const d = await r.json();
  CFG.authUrl = CFG.authUrl || d.authorization_endpoint;
  CFG.tokenUrl = CFG.tokenUrl || d.token_endpoint;
  CFG.userinfoUrl = CFG.userinfoUrl || d.userinfo_endpoint || '';
  if ((d.scopes_supported || []).includes('full_access') && !(d.scopes_supported || []).includes('openid'))
    console.warn('[SaoÔn] CẢNH BÁO: máy chủ OAuth này chỉ có quyền full_access (quản trị). Hãy dùng plugin OAuth/OpenID dành cho người dùng, chỉ cấp openid/profile.');
}

// ---------- Phiên đăng nhập (cookie kí HMAC) ----------
const b64u = (b) => Buffer.from(b).toString('base64url');
const sign = (s) => crypto.createHmac('sha256', CFG.secret).update(s).digest('base64url');
function seal(obj, maxAgeSec) { const p = b64u(JSON.stringify({ ...obj, exp: Date.now() + maxAgeSec * 1000 })); return p + '.' + sign(p); }
function unseal(v) {
  if (!v || !v.includes('.')) return null;
  const [p, s] = v.split('.');
  const good = sign(p);
  if (s.length !== good.length || !crypto.timingSafeEqual(Buffer.from(s), Buffer.from(good))) return null;
  try { const o = JSON.parse(Buffer.from(p, 'base64url').toString()); return o.exp > Date.now() ? o : null; } catch (e) { return null; }
}
const cookies = (req) => Object.fromEntries((req.headers.cookie || '').split(';').map((c) => c.trim().split('=')).filter((x) => x[0]).map(([k, ...v]) => [k, decodeURIComponent(v.join('='))]));
const setCookie = (name, val, maxAge) => `${name}=${encodeURIComponent(val)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${SECURE ? '; Secure' : ''}`;
const userOf = (req) => unseal(cookies(req).saoon_s);

// ---------- Lưu tiến độ ----------
const fileOf = (sub) => path.join(CFG.dataDir, 'users', crypto.createHash('sha256').update(String(sub)).digest('hex') + '.json');
function readUser(sub) { try { return JSON.parse(fs.readFileSync(fileOf(sub), 'utf8')); } catch (e) { return null; } }
function writeUser(sub, rec) { const f = fileOf(sub), t = f + '.tmp'; fs.writeFileSync(t, JSON.stringify(rec)); fs.renameSync(t, f); }

// ---------- Tiện ích HTTP ----------
const SEC_HEADERS = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin', 'X-Frame-Options': 'DENY' };
function send(res, code, body, type = 'text/html; charset=utf-8', extra = {}) { res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store', ...SEC_HEADERS, ...extra }); res.end(body); }
const json = (res, code, obj, extra) => send(res, code, JSON.stringify(obj), 'application/json; charset=utf-8', extra);
const redirect = (res, to, extra = {}) => { res.writeHead(302, { Location: to, 'Cache-Control': 'no-store', ...SEC_HEADERS, ...extra }); res.end(); };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function body(req, limit) {
  return new Promise((ok, no) => {
    let n = 0; const chunks = [];
    req.on('data', (c) => { n += c.length; if (n > limit) { no(new Error('too big')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => ok(Buffer.concat(chunks).toString('utf8')));
    req.on('error', no);
  });
}

function loginPage(msg) {
  const dev = CFG.mode === 'dev';
  return `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vika Edu – Đăng nhập</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:system-ui,sans-serif;background:#eef3ff;color:#1d2540}
.c{background:#fff;border-radius:20px;padding:32px 28px;max-width:360px;width:90%;text-align:center;box-shadow:0 10px 30px rgba(40,70,160,.12)}
.s{font-size:44px}h1{margin:8px 0 4px;font-size:24px}p{color:#5b6585;line-height:1.5}
a.b,button{display:block;width:100%;box-sizing:border-box;margin-top:18px;padding:14px;border:0;border-radius:14px;background:#3d6ae0;color:#fff;font-size:17px;font-weight:700;text-decoration:none;cursor:pointer}
input{width:100%;box-sizing:border-box;padding:12px;border:1px solid #ccd5ee;border-radius:12px;font-size:16px;margin-top:14px}.e{color:#c0392b}</style></head>
<body><main class="c"><div class="s">⭐</div><h1>Vika Edu</h1><p>Ôn bài lớp 3 theo sách Kết nối tri thức.<br>Đăng nhập để lưu kết quả học trên mọi thiết bị.</p>
${msg ? `<p class="e">${esc(msg)}</p>` : ''}
${dev ? `<form method="post" action="/dev-login"><input name="name" placeholder="Tên bé (chế độ thử)" required maxlength="40"><button>Vào app (chế độ thử)</button></form>`
    : `<a class="b" href="/login">Đăng nhập bằng ${esc(CFG.provider)}</a>`}
</main></body></html>`;
}

// Chèn thông tin người dùng + bật đồng bộ vào app
let APP_CACHE = { mtime: 0, html: '' };
function appHtml(user) {
  const st = fs.statSync(CFG.app);
  if (st.mtimeMs !== APP_CACHE.mtime) APP_CACHE = { mtime: st.mtimeMs, html: fs.readFileSync(CFG.app, 'utf8') };
  const boot = `<script>window.SAOON_SERVER=${JSON.stringify({ name: user.name, provider: CFG.provider, uid: crypto.createHash('sha256').update(CFG.secret + user.sub).digest('hex').slice(0, 16) }).replace(/</g, '\\u003c')};</script>`;
  return APP_CACHE.html.replace('<head>', '<head>' + boot);
}

// ---------- Định tuyến ----------
async function handle(req, res) {
  const url = new URL(req.url, CFG.base);
  const p = url.pathname;

  if (p === '/healthz') return send(res, 200, 'ok', 'text/plain');

  if (p === '/login' && CFG.mode === 'oidc') {
    const state = b64u(crypto.randomBytes(16)), verifier = b64u(crypto.randomBytes(32)), nonce = b64u(crypto.randomBytes(16));
    const challenge = crypto.createHash('sha256').update(verifier).digest('base64url');
    const q = new URLSearchParams({ response_type: 'code', client_id: CFG.clientId, redirect_uri: CFG.base + '/callback', scope: CFG.scope, state, nonce, code_challenge: challenge, code_challenge_method: 'S256' });
    return redirect(res, CFG.authUrl + (CFG.authUrl.includes('?') ? '&' : '?') + q, { 'Set-Cookie': setCookie('saoon_o', seal({ state, verifier }, 600), 600) });
  }

  if (p === '/callback' && CFG.mode === 'oidc') {
    const o = unseal(cookies(req).saoon_o);
    if (url.searchParams.get('error')) return send(res, 400, loginPage('Đăng nhập bị huỷ hoặc lỗi: ' + url.searchParams.get('error')));
    if (!o || o.state !== url.searchParams.get('state')) return send(res, 400, loginPage('Phiên đăng nhập đã hết hạn, vui lòng thử lại.'));
    try {
      const form = new URLSearchParams({ grant_type: 'authorization_code', code: url.searchParams.get('code') || '', redirect_uri: CFG.base + '/callback', client_id: CFG.clientId, code_verifier: o.verifier });
      const headers = { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' };
      if (CFG.clientSecret) headers.Authorization = 'Basic ' + Buffer.from(encodeURIComponent(CFG.clientId) + ':' + encodeURIComponent(CFG.clientSecret)).toString('base64');
      const tr = await fetch(CFG.tokenUrl, { method: 'POST', headers, body: form });
      const tok = await tr.json().catch(() => ({}));
      if (!tr.ok || !tok.access_token) throw new Error('token ' + tr.status + ' ' + (tok.error || ''));
      let info = {};
      if (CFG.userinfoUrl) {
        const ur = await fetch(CFG.userinfoUrl, { headers: { Authorization: 'Bearer ' + tok.access_token, Accept: 'application/json' } });
        if (ur.ok) info = await ur.json();
      }
      if (!info.sub && tok.id_token) { try { info = { ...JSON.parse(Buffer.from(tok.id_token.split('.')[1], 'base64url').toString()), ...info }; } catch (e) { /* bỏ qua */ } }
      const sub = info.sub || info.ID || info.id || info.user_login;
      if (!sub) throw new Error('không có mã người dùng (sub) trong userinfo');
      const name = info.name || info.display_name || info.preferred_username || info.nickname || info.user_login || 'Bạn nhỏ';
      const rec = readUser(sub) || { created: Date.now(), progress: {} };
      writeUser(sub, { ...rec, name, lastLogin: Date.now() });
      return redirect(res, '/', { 'Set-Cookie': [setCookie('saoon_s', seal({ sub: String(sub), name }, CFG.days * 86400), CFG.days * 86400), setCookie('saoon_o', '', 0)] });
    } catch (e) {
      console.error('[SaoÔn] lỗi đăng nhập:', e.message);
      return send(res, 502, loginPage('Không đăng nhập được với ' + CFG.provider + '. Vui lòng thử lại sau.'));
    }
  }

  if (p === '/dev-login' && CFG.mode === 'dev' && req.method === 'POST') {
    const name = (new URLSearchParams(await body(req, 2000)).get('name') || '').trim().slice(0, 40) || 'Bé';
    const sub = 'dev:' + name.toLowerCase();
    const rec = readUser(sub) || { created: Date.now(), progress: {} };
    writeUser(sub, { ...rec, name, lastLogin: Date.now() });
    return redirect(res, '/', { 'Set-Cookie': setCookie('saoon_s', seal({ sub, name }, CFG.days * 86400), CFG.days * 86400) });
  }

  if (p === '/logout') return redirect(res, '/', { 'Set-Cookie': setCookie('saoon_s', '', 0) });

  const user = userOf(req);

  if (p.startsWith('/api/')) {
    if (!user) return json(res, 401, { error: 'login' });
    if (p === '/api/me') return json(res, 200, { name: user.name });
    if (p === '/api/progress' && req.method === 'GET') { const r = readUser(user.sub); return json(res, 200, { progress: (r && r.progress) || {}, at: (r && r.savedAt) || 0 }); }
    if (p === '/api/progress' && req.method === 'PUT') {
      if (!/application\/json/.test(req.headers['content-type'] || '')) return json(res, 415, { error: 'json' });
      if (req.headers.origin && req.headers.origin !== CFG.base) return json(res, 403, { error: 'origin' });
      let data;
      try { data = JSON.parse(await body(req, 2 * 1024 * 1024)); } catch (e) { return json(res, 400, { error: 'bad json' }); }
      const prog = data && data.progress;
      if (!prog || typeof prog !== 'object' || Array.isArray(prog) || Object.keys(prog).some((k) => !/^[a-zA-Z0-9_:.-]{1,60}$/.test(k) || typeof prog[k] !== 'string')) return json(res, 400, { error: 'bad progress' });
      const rec = readUser(user.sub) || { created: Date.now() };
      writeUser(user.sub, { ...rec, progress: prog, savedAt: Date.now() });
      return json(res, 200, { ok: true });
    }
    return json(res, 404, { error: 'not found' });
  }

  if (p.startsWith('/img/')) {
    const f = path.resolve(CFG.imgDir, '.' + decodeURIComponent(p.slice(4)));
    if (!f.startsWith(CFG.imgDir + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) return send(res, 404, 'Not found', 'text/plain');
    const type = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' }[path.extname(f).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'public, max-age=604800', ...SEC_HEADERS });
    return fs.createReadStream(f).pipe(res);
  }

  if (p === '/' || p === '/index.html') return user ? send(res, 200, appHtml(user)) : send(res, 200, loginPage());
  return send(res, 404, 'Not found', 'text/plain');
}

discover().then(() => {
  http.createServer((req, res) => handle(req, res).catch((e) => { console.error(e); send(res, 500, 'Lỗi máy chủ', 'text/plain'); }))
    .listen(CFG.port, CFG.host, () => console.log(`[SaoÔn] chạy tại ${CFG.base} (cổng ${CFG.port}, chế độ ${CFG.mode})`));
});
