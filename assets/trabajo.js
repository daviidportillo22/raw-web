(async()=>{const R=RAW,E=R.esc;R.menu();
const vc=await R.get('videoclips'),L=R.obras(vc),q=new URLSearchParams(location.search).get('p')||location.hash.slice(1);
const k=L.findIndex(c=>c.slug===q),c=L[k],m=document.getElementById('obra');
if(!c){m.innerHTML='<section class="obra none"><h1 style="white-space:normal;font-size:clamp(36px,7vw,110px)">No encontramos ese trabajo.</h1><a class="btn" href="index.html#trabajos">Ver todos los trabajos</a></section>';return}
document.title=`${c.titulo}, ${c.artista||''} | RAW Audiovisual`.replace(',  |',' |');R.tema(c.color);
const n=L[(k+1)%L.length],cr=String(c.creditos||'').split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const i=l.indexOf(':');return i>0?[l.slice(0,i),l.slice(i+1).trim()]:['',l]});
const fg=(c.fotogramas||[]).filter(f=>f&&f.foto),et=/visualizer/i.test(c.titulo)?'Visualizer':/ep completo/i.test(c.titulo)?'EP completo':'';
const pic=R.portada(c,{alt:`Fotograma de ${c.titulo}`,lazy:false});
m.innerHTML=`<article class="obra"><h1 aria-label="${E(c.titulo)}">${R.renglones(c.titulo,16).map(r=>`<span>${E(r)}</span>`).join('')}</h1>
${c.id?`<button type="button" class="player media" id="pl" data-t="${E(c.titulo)}" style="width:100%">${pic}<span class="tap">Ver el video</span></button>`:`<div class="player">${pic}</div>`}
<div class="ficha"><div><p class="lead"><b>${E(c.artista||'')}</b><br>${E([et,c.anio].filter(Boolean).join(', '))}</p>${c.rol?`<p class="soft" style="margin-top:14px">RAW: ${E(c.rol.replace(/ · /g,', ').toLowerCase())}</p>`:''}${c.texto?`<p style="margin-top:20px;white-space:pre-line">${E(c.texto)}</p>`:''}
<div class="acts"><a class="btn" href="https://wa.me/5491127790355?text=${encodeURIComponent(`Hola RAW, vi «${c.titulo}» y quiero algo así para mi proyecto.`)}" target="_blank" rel="noopener">Quiero algo así</a>${c.id?`<a class="btn" href="https://www.youtube.com/watch?v=${c.id}" target="_blank" rel="noopener">Abrir en YouTube</a>`:''}</div></div>
${cr.length?`<dl class="credits">${cr.map(([a,b])=>`<dt>${E(a)}</dt><dd>${E(b)}</dd>`).join('')}</dl>`:''}</div>
${fg.length?`<div class="gal">${fg.map(f=>R.img(f.foto,{alt:`Fotograma de ${c.titulo}`})).join('')}</div>`:''}</article>
<a class="next" href="${R.url(n)}" style="--nc:${n.color};--ni:${R.tinta(n.color)}"><span>Siguiente trabajo</span><h2>${E(n.titulo)}</h2><span class="credits">${E(n.artista||'')}</span></a>`;
R.cuidar(m);R.ajustar(m.querySelector('h1'),r=>Math.min(innerWidth*.14,innerHeight*(r>1?.2:.3)));
const p=document.getElementById('pl');if(p)p.addEventListener('click',()=>{const d=document.createElement('div');d.className='player';d.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${c.id}?autoplay=1&rel=0" title="${E(c.titulo)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;p.replaceWith(d);d.firstChild.focus()});
})();
