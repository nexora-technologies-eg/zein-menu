// Cloudflare Pages Function — /api/menu
// Public GET never exposes any password/secret.
// Protected POST verifies `x-admin-pass` against private KV hash (`zein_admin_pass_hash`) or `env.ADMIN_PASSWORD`.

const PASS_KEY = 'zein_admin_pass_hash';
const MENU_KEY = 'zein_menu_data';

async function sha256(text) {
  const buf = new TextEncoder().encode(String(text));
  const hash = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

function timingSafeEqualHex(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function verifyPassword(env, provided) {
  if (!provided || typeof provided !== 'string') return false;
  const providedHash = await sha256(provided);
  if (env.MENU_KV) {
    const storedHash = await env.MENU_KV.get(PASS_KEY);
    if (storedHash) {
      return timingSafeEqualHex(providedHash, storedHash);
    }
  }
  if (env.ADMIN_PASSWORD) {
    return timingSafeEqualHex(providedHash, await sha256(env.ADMIN_PASSWORD));
  }
  return false;
}

function stripSecrets(obj) {
  if (obj && typeof obj === 'object') {
    if (obj.restaurant && typeof obj.restaurant === 'object') {
      delete obj.restaurant.adminPass;
    }
    if (obj.settings && typeof obj.settings === 'object') {
      delete obj.settings.adminPass;
    }
  }
  return obj;
}

export async function onRequestGet({ env }) {
  const headers = {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store'
  };
  if (!env.MENU_KV) {
    return new Response(JSON.stringify({ ok: false, mode: 'static' }), { status: 200, headers });
  }
  const raw = await env.MENU_KV.get(MENU_KEY);
  if (!raw) {
    return new Response(JSON.stringify({ ok: false, empty: true }), { status: 200, headers });
  }
  try {
    const parsed = stripSecrets(JSON.parse(raw));
    return new Response(JSON.stringify(parsed), { status: 200, headers });
  } catch {
    return new Response(JSON.stringify({ ok: false, empty: true }), { status: 200, headers });
  }
}

export async function onRequestPost({ request, env }) {
  const headers = {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store'
  };
  if (!env.MENU_KV) {
    return new Response(JSON.stringify({ ok: false, error: 'KV_NOT_BOUND' }), { status: 501, headers });
  }
  const providedPass = request.headers.get('x-admin-pass') || '';
  const authorized = await verifyPassword(env, providedPass);
  if (!authorized) {
    return new Response(JSON.stringify({ ok: false, error: 'UNAUTHORIZED' }), { status: 401, headers });
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'INVALID_JSON' }), { status: 400, headers });
  }
  if (!body || !Array.isArray(body.sections)) {
    return new Response(JSON.stringify({ ok: false, error: 'INVALID_DATA' }), { status: 400, headers });
  }
  stripSecrets(body);
  await env.MENU_KV.put(MENU_KEY, JSON.stringify(body));
  return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
}
