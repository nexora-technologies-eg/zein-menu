// Cloudflare Pages Function — /api/auth
// Verifies login password and supports changing it (stored hashed in private KV key `zein_admin_pass_hash`).
// Zero hardcoded passwords exist in this repository.

const PASS_KEY = 'zein_admin_pass_hash';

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

export async function onRequestPost({ request, env }) {
  const headers = {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store'
  };

  if (!env.MENU_KV && !env.ADMIN_PASSWORD) {
    return new Response(JSON.stringify({ ok: false, error: 'AUTH_NOT_CONFIGURED' }), { status: 500, headers });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'INVALID_JSON' }), { status: 400, headers });
  }

  const action = body?.action || 'login';

  if (action === 'login') {
    const ok = await verifyPassword(env, body?.password);
    if (!ok) {
      return new Response(JSON.stringify({ ok: false, error: 'INVALID_PASSWORD' }), { status: 401, headers });
    }
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  }

  if (action === 'change') {
    if (!env.MENU_KV) {
      return new Response(JSON.stringify({ ok: false, error: 'KV_NOT_BOUND' }), { status: 501, headers });
    }
    const ok = await verifyPassword(env, body?.currentPassword);
    if (!ok) {
      return new Response(JSON.stringify({ ok: false, error: 'INVALID_CURRENT_PASSWORD' }), { status: 401, headers });
    }
    const newPass = typeof body?.newPassword === 'string' ? body.newPassword : '';
    if (newPass.length < 6) {
      return new Response(JSON.stringify({ ok: false, error: 'PASSWORD_TOO_SHORT' }), { status: 400, headers });
    }
    await env.MENU_KV.put(PASS_KEY, await sha256(newPass));
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  }

  return new Response(JSON.stringify({ ok: false, error: 'UNKNOWN_ACTION' }), { status: 400, headers });
}
