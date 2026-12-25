// Al compartir el link de un proyecto, WhatsApp e Instagram muestran su título y su imagen.
export async function onRequestGet({ request, env, next }) {
  const page = await next();
  try {
    const url = new URL(request.url);
    const p = url.searchParams.get('p');
    if (!p || !(page.headers.get('Content-Type') || '').includes('text/html')) return page;
    const r = await env.ASSETS.fetch(new URL('/content/videoclips.json', url));
    const slug = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ø/g, 'o').replace(/\$/g, 's').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const c = (await r.json()).items.find((x) => slug(x.titulo) === p);
    if (!c) return page;
    const id = (String(c.yt || '').match(/([\w-]{11})(?:[?&].*)?$/) || [])[1];
    const image = c.foto ? new URL('/' + c.foto.replace(/^\//, ''), url).href : id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
    const title = [c.titulo, c.artista].filter(Boolean).join(', ');
    const set = (v) => ({ element(e) { if (v) e.setAttribute('content', v); } });
    return new HTMLRewriter()
      .on('title', { element(e) { e.setInnerContent(`${title} | RAW Audiovisual`); } })
      .on('meta[property="og:title"]', set(title))
      .on('meta[property="og:description"]', set(c.rol ? `RAW Audiovisual: ${c.rol.replace(/ · /g, ', ').toLowerCase()}` : ''))
      .on('meta[property="og:url"]', set(url.href))
      .on('meta[property="og:image"]', set(image))
      .transform(page);
  } catch (_) {
    return page;
  }
}
