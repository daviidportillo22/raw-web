(async()=>{const R=RAW,E=R.esc,$=i=>document.getElementById(i);
R.menu();
try{sessionStorage.setItem('raw-intro','1')}catch(_){}
const [bn,vc,rd,ft,cs,co,nf]=await Promise.all(['banner','videoclips','redes','fotos','cortos','color','influencers'].map(R.get));
const suave=R.reduce?'auto':'smooth';

/* inicio */
{const B=bn||{},reel=$('reel'),cr=$('credit'),h=$('heroT');
 if(B.titulo)h.innerHTML=B.titulo.match(/[^.!?]+[.!?]*/g).map(s=>`<span>${E(s.trim())}</span>`).join('');
 if(B.bajada)$('heroS').textContent=B.bajada;
 const mob=matchMedia('(max-width:600px)').matches,src=(mob&&B.videoMovil)||B.video,fotos=(B.imagenes||[]).filter(x=>x&&x.foto);
 if(!fotos.length)fotos.push({foto:'img/f-smoke.webp'});
 let cur=0,video=false;const credito=()=>{cr.textContent=video?(B.credito||''):(fotos[cur].credito||'')};
 const pasar=()=>{ /* cada foto se pide recién cuando le toca */
  const poner=k=>{let i=reel.querySelector(`[data-k="${k}"]`);if(!i){const t=document.createElement('template');t.innerHTML=R.img(fotos[k].foto,{lazy:false,cls:k?'':'on'});i=t.content.firstChild;i.dataset.k=k;reel.prepend(i)}return i};
  poner(0);credito();if(R.reduce||fotos.length<2)return;
  setInterval(async()=>{if(document.hidden||video||scrollY>innerHeight)return;const s=(cur+1)%fotos.length,i=poner(s);try{await i.decode()}catch(_){}reel.querySelectorAll('img').forEach(x=>x.classList.toggle('on',x===i));cur=s;credito()},4200)};
 const yt=R.ytId(B.youtube);
 if(src&&!yt&&!R.reduce){const v=document.createElement('video');Object.assign(v,{muted:true,loop:true,autoplay:true,playsInline:true,src});if(B.poster)v.poster=B.poster;v.addEventListener('error',()=>{v.remove();video=false;pasar()},{once:true});reel.append(v);v.play().catch(()=>{});video=true;credito()}
 else{pasar();if(yt&&!R.reduce&&!R.lento)R.fondo(reel,yt,{alVer:x=>{video=x;credito()}})}
}

/* obras */
const L=R.obras(vc);
{const pl=String((vc&&vc.playlist)||'').match(/list=([\w-]+)/),id=pl?pl[1]:(vc&&vc.playlist)||'';
 if(id)$('plLink').href='https://www.youtube.com/playlist?list='+encodeURIComponent(id);
 let D=L.filter(c=>c.destacado).slice(0,7);if(!D.length)D=L.slice(0,5);
 $('obras').innerHTML=D.map((c,k)=>`<a class="work ${'abc'[k%3]}" href="${R.url(c)}" data-bg="${c.color}" data-k="${k}" aria-label="${E(c.titulo)}, ${E(c.artista||'')}">
<div class="media" data-t="${E(c.titulo)}">${R.portada(c,{alt:`Fotograma de ${c.titulo}`,sizes:'(min-width:901px) 62vw, 100vw'})}</div>
<div class="txt"><h3>${R.renglones(c.titulo,k%3?10:20).map(r=>`<span>${E(r)}</span>`).join('')}</h3></div>
<div class="row"><p class="credits">${E([c.artista,c.anio].filter(Boolean).join(', '))}<br><span class="soft">${E(c.rol||'')}</span></p><span class="go">Ver proyecto</span></div></a>`).join('');
 R.cuidar($('obras'));
 document.querySelectorAll('.work h3').forEach(h=>R.ajustar(h,n=>Math.min(innerWidth*.13,innerHeight*(n>1?.15:.2))));
 /* vista previa: solo la obra que está en pantalla, después de un momento quieta */
 if(!R.reduce&&!R.lento){let espera,cerrar=null,activa=null;const parar=()=>{clearTimeout(espera);if(cerrar){cerrar();cerrar=null}};
  const io=new IntersectionObserver(es=>es.forEach(e=>{const w=e.target;
   if(e.isIntersecting){activa=w;parar();const c=D[+w.dataset.k],m=w.querySelector('.media');
    espera=setTimeout(()=>{if(c.clip){const v=document.createElement('video');Object.assign(v,{muted:true,loop:true,playsInline:true,src:c.clip});v.addEventListener('error',()=>v.remove());m.append(v);v.play().catch(()=>{});cerrar=()=>v.remove()}
     else if(c.id)cerrar=R.fondo(m,c.id,{inicio:Math.max(0,parseInt(c.inicio,10)||30)})},900)}
   else if(activa===w){activa=null;parar()}}),{rootMargin:'-49% 0px -49% 0px'});
  document.querySelectorAll('.work').forEach(w=>io.observe(w))}
 /* lista */
 const ix=$('index'),peek=$('peek');
 ix.innerHTML=L.map((c,k)=>`<li><a href="${R.url(c)}" data-k="${k}">${R.portada(c,{sizes:'84px',chica:true})||'<i></i>'}<b>${E(c.titulo)}</b><span class="w">${E(c.artista||'')}</span><span class="y">${E(c.anio||'')}</span></a></li>`).join('');
 ix.querySelectorAll('img[data-yt]').forEach(i=>i.addEventListener('error',()=>{i.style.visibility='hidden'}));
 if(matchMedia('(hover:hover) and (min-width:901px)').matches){
  const ver=e=>{const a=e.target.closest('a');if(!a)return;const c=L[+a.dataset.k];peek.innerHTML=R.portada(c,{sizes:'30vw',lazy:false});const i=peek.firstChild;if(i)i.onerror=()=>peek.classList.remove('on');peek.classList.toggle('on',!!i);R.tema(c.color)};
  const no=()=>{peek.classList.remove('on');R.tema('#000000')};
  ix.addEventListener('mouseover',ver);ix.addEventListener('focusin',ver);ix.addEventListener('mouseleave',no);ix.addEventListener('focusout',no)}
}

/* visor para clips de marcas y cortos */
const lb=$('lb'),abrir=(html,t,vert)=>{lb.classList.toggle('vert',!!vert);$('lbVid').innerHTML=html;$('lbT').textContent=t||'';lb.showModal()};
lb.addEventListener('close',()=>{$('lbVid').innerHTML=''});lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});$('lbX').addEventListener('click',()=>lb.close());

const did=v=>{const m=String(v||'').match(/(?:\/d\/|[?&]id=)([\w-]{20,})/);return m?m[1]:''};

/* influencers: cada colaboración aparece cuando tiene su video (link de Instagram, Drive o archivo) */
{const ig=v=>{const m=String(v||'').match(/instagram\.com\/(?:[\w.]+\/)?(?:reels?|p|tv)\/([\w-]+)/);return m?m[1]:''};
 const N=((nf&&nf.items)||[]).filter(x=>x&&x.nombre).map(x=>({...x,ig:ig(x.instagram),d:did(x.drive)})).filter(x=>x.ig||x.d||x.video||/^https:\/\/(www\.)?instagram\.com\//.test(x.instagram||''));
 if(!N.length)$('influencers').remove();else{$('influencers').hidden=false;$('navInflu').hidden=false;
 const col=x=>/^#[0-9a-f]{6}$/i.test(x.color||'')?x.color:'#d6336c';
 $('collabs').innerHTML=N.map((x,k)=>`<button type="button" class="collab" data-k="${k}" style="--c:${col(x)};--ci:${R.tinta(col(x))}" aria-label="Ver el video con ${E(x.nombre)}"><div class="v${x.foto||x.adelanto?'':' sin'}">${x.adelanto?`<video muted loop playsinline preload="none" ${x.foto?`poster="${E(x.foto)}"`:''} src="${E(x.adelanto)}"></video>`:(x.foto?R.img(x.foto,{sizes:'(min-width:901px) 45vw, 100vw'}):'')+(x.foto&&x.foto2?R.img(x.foto2,{cls:'p2'}):'')}<div class="nm"><h3>${E(x.nombre).split(/\s+/).map(p=>`<span>${p}</span>`).join('')}</h3></div></div><span class="credits">${E(x.contexto||'')}</span>${x.usuario||x.seguidores?`<span class="soft">${E([x.usuario,x.seguidores].filter(Boolean).join(', '))}</span>`:''}</button>`).join('');
 document.querySelectorAll('.collab h3').forEach(h=>R.ajustar(h,()=>innerWidth*(innerWidth>900?.12:.24)));
 if(!R.reduce){const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target.querySelector('video');e.target.classList.toggle('alt',e.isIntersecting);if(v)e.isIntersecting?v.play().catch(()=>{}):v.pause()}),{threshold:.6});document.querySelectorAll('.collab').forEach(c=>io.observe(c))}
 $('collabs').addEventListener('click',e=>{const b=e.target.closest('.collab');if(!b)return;const x=N[+b.dataset.k],t=E('Video con '+x.nombre);
  if(!x.video&&!x.d&&!x.ig){window.open(x.instagram,'_blank','noopener');return} /* los links cortos /share/ no se pueden mostrar adentro */
  abrir(x.video?`<video controls autoplay playsinline ${x.foto?`poster="${E(x.foto)}"`:''} src="${E(x.video)}"></video>`:x.d?`<iframe src="https://drive.google.com/file/d/${x.d}/preview" title="${t}" allow="autoplay; fullscreen" allowfullscreen></iframe>`:`<iframe src="https://www.instagram.com/reel/${x.ig}/embed/" title="${t}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen style="background:#fff"></iframe>`,x.nombre,true)})}
}

/* marcas */
{ const M=((rd&&rd.items)||[]).map(r=>r&&{...r,d:did(r.drive)||(/drive\.google\./.test(r.video||'')?did(r.video):'')}).filter(r=>r&&(r.d||r.video));
 if(!M.length){$('redes').remove();$('navRedes').remove()}else{
 const rl=$('reels'),ch=$('chips'),tipos=[...new Set(M.map(r=>r.tipo).filter(Boolean))];
 if(tipos.length>1)ch.innerHTML=['Todos',...tipos].map((t,k)=>`<button type="button" aria-pressed="${!k}">${E(t)}</button>`).join('');else ch.remove();
 rl.innerHTML=M.map((r,k)=>`<button type="button" class="reel-c${r.formato==='Horizontal'?' h':''}" data-k="${k}" data-t="${E(r.tipo||'')}" aria-label="Ver ${E(r.titulo||'video')}"><div class="v">${r.video&&!r.d?`<video muted loop playsinline preload="none" ${r.poster?`poster="${E(r.poster)}"`:''} src="${E(r.video)}"></video>`:`${R.img(r.poster||`https://drive.google.com/thumbnail?id=${r.d}&sz=w1000`)}${r.poster2?R.img(r.poster2,{cls:'p2'}):''}`}</div><b>${E(r.titulo||'')}</b><span class="soft">${E(r.cliente||'')}</span></button>`).join('');
 const tj=[...rl.children];
 if(!R.reduce){const vis=new Set();const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target.querySelector('video');if(e.isIntersecting){vis.add(e.target);if(v)v.play().catch(()=>{})}else{vis.delete(e.target);if(v)v.pause()}}),{threshold:.6});tj.forEach(c=>io.observe(c));
  let n=0;setInterval(()=>{const a=[...vis];if(a.length&&!document.hidden)a[n++%a.length].classList.toggle('alt')},1100)}
 ch.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;[...ch.children].forEach(x=>x.setAttribute('aria-pressed',x===b));tj.forEach(c=>{c.hidden=b.textContent!=='Todos'&&c.dataset.t!==b.textContent});rl.scrollTo({left:0})});
 rl.addEventListener('click',e=>{const c=e.target.closest('.reel-c');if(!c)return;const r=M[+c.dataset.k];abrir(r.d?`<iframe src="https://drive.google.com/file/d/${r.d}/preview" title="${E(r.titulo||'Video')}" allow="autoplay; fullscreen" allowfullscreen></iframe>`:`<video controls autoplay playsinline src="${E(r.video)}"></video>`,[r.titulo,r.cliente].filter(Boolean).join(', '),r.formato!=='Horizontal')});
 const ir=d=>{const c=tj.find(x=>!x.hidden);rl.scrollBy({left:d*(c.offsetWidth+16)*2,behavior:suave})};
 $('rPrev').addEventListener('click',()=>ir(-1));$('rNext').addEventListener('click',()=>ir(1))}
}

/* antes y después: aparece cuando hay cuadros cargados en el panel */
{const C=((co&&co.items)||[]).filter(x=>x&&x.antes&&x.despues);
 if(!C.length)$('color').remove();else{$('cmps').innerHTML=C.map(x=>`<figure><div class="cmp">${R.img(x.antes,{alt:'Sin colorizar'})}<div class="d">${R.img(x.despues,{alt:'Colorizado'})}</div><span class="a1">Cámara</span><span class="a2">Final</span><input type="range" min="0" max="100" value="50" aria-label="Comparar antes y después del color"></div><figcaption>${E(x.titulo||'')}</figcaption></figure>`).join('');
 $('cmps').addEventListener('input',e=>e.target.parentNode.style.setProperty('--x',e.target.value+'%'))}
}

/* fotogramas */
{const F=((ft&&ft.fotogramas)||[]).filter(x=>x&&x.foto),st=$('stills');
 if(!F.length)$('planos').remove();else{st.innerHTML=F.map(x=>`<figure>${R.img(x.foto,{alt:'Fotograma'+(x.credito?': '+x.credito:'')})}<figcaption>${E(x.credito||'')}</figcaption></figure>`).join('');
 const ir=d=>{const w=st.clientWidth,n=F.length,k=Math.round(st.scrollLeft/w);st.scrollTo({left:((k+d+n)%n)*w,behavior:suave})};
 $('prev').addEventListener('click',()=>ir(-1));$('next').addEventListener('click',()=>ir(1));
 st.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();ir(d)}})}
}

/* cortos */
{const C=((cs&&cs.items)||[]).filter(x=>x&&x.titulo);
 if(!C.length){$('cortos').remove();$('navCortos').remove()}else{
 $('films').innerHTML=C.map((c,k)=>{const id=R.ytId(c.yt),s=c.foto?R.img(c.foto,{alt:`Fotograma de ${c.titulo}`,sizes:'(min-width:901px) 58vw, 100vw'}):`<span${id?'':' aria-hidden="true"'}>${E(c.titulo)}</span>`;
  return`<article class="film"><${id?'button type="button"':'div'} class="pic${c.foto?'':' txt'}"${id?` data-k="${k}" aria-label="Ver ${E(c.titulo)}"`:''}>${s}</${id?'button':'div'}><div><h3>${E(c.titulo)}</h3><p class="soft">${E(c.anio||'')}</p><p style="margin-top:10px;max-width:34em">${E(c.sinopsis||'')}</p></div></article>`}).join('');
 $('films').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=C[+b.dataset.k];abrir(`<iframe src="https://www.youtube-nocookie.com/embed/${R.ytId(c.yt)}?autoplay=1&rel=0" title="${E(c.titulo)}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`,c.titulo)})}
}

/* estudio */
{const F=ft||{},p=document.querySelector('#estudio .pic'),tm={Chica:'s',Mediana:'m',Grande:'l'}[F.estudioTamanoMovil]||'l',rc={'Horizontal 16:9':'h','Cuadrado 1:1':'q','Vertical 4:5':'v','Sin recorte':'o'}[F.estudioRecorteMovil]||'h';
 p.classList.add('sz-'+tm,'rc-'+rc);if(F.estudio)p.innerHTML=R.img(F.estudio,{alt:F.estudioAlt||'David Portillo'})}

/* la página toma el color de lo que está en el centro de la pantalla */
{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)R.tema(e.target.dataset.bg)}),{rootMargin:'-50% 0px -50% 0px'});
 document.querySelectorAll('[data-bg]').forEach(s=>io.observe(s))}
if(location.hash){const d=$(location.hash.slice(1));if(d)d.scrollIntoView({behavior:'instant'})}

/* contacto: arma el mensaje de WhatsApp */
{const f=$('f'),send=$('send'),v=i=>$(i).value.trim();
 const armar=()=>{const l=['Hola RAW, quiero contarles un proyecto.'];if(v('n'))l.push('Soy '+v('n')+'.');l.push('Proyecto: '+v('t')+'.');if(v('a'))l.push('Artista o marca: '+v('a')+'.');if(v('d'))l.push('Fecha estimada: '+v('d')+'.');if(v('m'))l.push('Idea: '+v('m'));send.href='https://wa.me/5491127790355?text='+encodeURIComponent(l.join('\n'))};
 f.addEventListener('input',armar);f.addEventListener('submit',e=>e.preventDefault());armar();
 const c=$('contacto');for(const e of['mouseenter','focus'])send.addEventListener(e,()=>c.classList.add('bite'));for(const e of['mouseleave','blur'])send.addEventListener(e,()=>c.classList.remove('bite'))}
})();
