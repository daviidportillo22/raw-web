// Vuelta de GitHub: cambia el código por una llave y se la pasa al panel.
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const saved = (request.headers.get('Cookie') || '').match(/oauth_state=([^;]+)/);
  let status = 'error';
  let content = { message: 'No se pudo verificar el inicio de sesión. Probá de nuevo.' };
  if (code && saved && saved[1] === state) {
    const r = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'User-Agent': 'raw-web-panel' },
      body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code }),
    });
    const d = await r.json();
    if (d.access_token) { status = 'success'; content = { token: d.access_token, provider: 'github' }; }
    else content = { message: d.error_description || 'GitHub rechazó el inicio de sesión.' };
  }
  const msg = `authorization:github:${status}:${JSON.stringify(content)}`.replace(/</g, '\\u003c');
  const origin = JSON.stringify(url.origin);
  const html = `<!doctype html><meta charset="utf-8"><title>Panel RAW</title><body style="background:#000;color:#fff;font-family:sans-serif">Conectando…<script>
(function(){var o=${origin};function r(e){if(e.origin!==o)return;window.opener.postMessage(${JSON.stringify(msg)},o);window.removeEventListener('message',r);setTimeout(function(){window.close()},300)}
window.addEventListener('message',r,false);window.opener&&window.opener.postMessage('authorizing:github',o)})();
</script></body>`;
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Set-Cookie': 'oauth_state=; Path=/api; Max-Age=0' },
  });
}
