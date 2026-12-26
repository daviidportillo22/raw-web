/* Entrega los videos por partes (Range / 206). Sin esto Safari y iPhone no los reproducen. */
export async function onRequest({ request, env }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 });
  const res = await env.ASSETS.fetch(new Request(request.url));
  let size = Number(res.headers.get('content-length'));
  const type = res.headers.get('content-type') || '';
  if (res.status !== 200 || type.includes('text/html')) return res;
  const h = new Headers(res.headers);
  h.set('Cache-Control', 'public, max-age=604800');
  const head = request.method === 'HEAD';
  h.set('Accept-Ranges', 'bytes');
  const m = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') || '');
  if (!m || (!m[1] && !m[2])) return new Response(head ? null : res.body, { headers: h });
  let buf = null;
  if (!size) { buf = await res.arrayBuffer(); size = buf.byteLength; } /* sin tamaño informado: se lee entero */
  const a = m[1] ? +m[1] : Math.max(0, size - +m[2]);
  const b = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (a > b) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  h.set('Content-Range', `bytes ${a}-${b}/${size}`);
  h.set('Content-Length', String(b - a + 1));
  h.delete('etag');
  if (head) return new Response(null, { status: 206, headers: h });
  if (buf) return new Response(buf.slice(a, b + 1), { status: 206, headers: h });
  const reader = res.body.getReader();
  let pos = 0;
  const pull = async c => {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return c.close();
      const from = Math.max(0, a - pos), to = Math.min(value.length, b + 1 - pos);
      pos += value.length;
      if (to > from) c.enqueue(value.subarray(from, to));
      if (pos > b) { c.close(); reader.cancel().catch(() => {}); return; }
      if (to > from) return;
    }
  };
  const { readable, writable } = typeof FixedLengthStream === 'function' ? new FixedLengthStream(b - a + 1) : new TransformStream();
  new ReadableStream({ pull, cancel: r => reader.cancel(r) }).pipeTo(writable).catch(() => {});
  return new Response(readable, { status: 206, headers: h });
}
