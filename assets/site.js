/* Funciones compartidas por la portada y la página de proyecto */
const RAW=(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lento=!!(navigator.connection&&navigator.connection.saveData);
const get=n=>fetch('content/'+n+'.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ytId=v=>{v=String(v||'').trim();const m=v.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/);return m?m[1]:(/^[\w-]{11}$/.test(v)?v:'')};
const slug=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ø/g,'o').replace(/\$/g,'s').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
/* proyectos, con su dirección propia y sin repetidas */
const obras=vc=>{const usados={};return((vc&&vc.items)||[]).filter(c=>c&&c.titulo).map(c=>{let s=slug(c.titulo)||'proyecto';if(usados[s])s+='-'+(++usados[s]);else usados[s]=1;
 return{...c,id:ytId(c.yt),slug:s,color:/^#[0-9a-f]{6}$/i.test(c.color||'')?c.color:'#1c1c1c'}})};
const url=c=>'trabajo.html?p='+c.slug;
/* blanco o negro, el que más contraste */
const tinta=h=>{const l=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);const L=.2126*l[0]+.7152*l[1]+.0722*l[2];return 1.05/(L+.05)>=(L+.05)/.05?'#ffffff':'#000000'};
const tema=h=>{const r=document.documentElement.style;r.setProperty('--bg',h);r.setProperty('--ink',tinta(h))};
/* imágenes: las de media/web tienen versión chica */
const img=(src,{alt='',sizes='100vw',lazy=true,cls=''}={})=>{const w=/^\/?media\/web\/.+\.webp$/.test(src)&&!/\/(m-|inf-|david)/.test(src);
 return`<img src="${esc(src)}"${w?` srcset="${esc(src.replace(/\.webp$/,'-960.webp'))} 960w, ${esc(src)} 1920w" sizes="${sizes}"`:''} alt="${esc(alt)}"${lazy?' loading="lazy"':' fetchpriority="high"'} decoding="async"${cls?` class="${cls}"`:''}>`};
const portada=(c,o={})=>c.foto?img(c.foto,o):c.id?`<img data-yt="${c.id}" src="https://i.ytimg.com/vi/${c.id}/${o.chica?'mqdefault':'maxresdefault'}.jpg" alt="${esc(o.alt||'')}" loading="lazy" decoding="async">`:'';
/* si YouTube no tiene la miniatura grande devuelve una gris de 120 px: probamos la siguiente y, si no, placa con el título */
const cuidar=root=>root.querySelectorAll('img').forEach(i=>{if(i.dataset.ok)return;i.dataset.ok=1;
 const falla=()=>{if(i.dataset.yt&&!i.dataset.hq){i.dataset.hq=1;i.src=`https://i.ytimg.com/vi/${i.dataset.yt}/hqdefault.jpg`;return}const m=i.closest('.media,.player');i.remove();if(m)m.classList.add('card')};
 const ver=()=>{if(i.dataset.yt&&!i.dataset.hq&&i.naturalWidth<=120)falla()};
 i.addEventListener('error',falla);i.addEventListener('load',ver);if(i.complete)i.naturalWidth?ver():falla()});
/* título en renglones parejos, ajustado al ancho disponible con la letra abierta */
const renglones=(t,max=13)=>String(t).replace(/\s*\((visualizer|ep completo)\)/i,'').split(/\s+[—–|]\s+/).flatMap(x=>{const r=[''];for(const w of x.split(/\s+/)){const u=r[r.length-1];if(u&&(u+' '+w).length>max)r.push(w);else r[r.length-1]=u?u+' '+w:w}return r});
const ajustar=(h,tope)=>{const f=()=>{const q=getComputedStyle(h.parentElement),an=h.parentElement.clientWidth-parseFloat(q.paddingLeft)-parseFloat(q.paddingRight);if(!an)return;const s=h.style;s.animation='none';s.fontStretch='125%';s.fontSize='100px';s.display='inline-block';const w=h.getBoundingClientRect().width,n=h.children.length||1;s.display='';s.animation='';s.fontStretch='';s.fontSize=Math.floor(Math.min(an/w*99,tope(n)))+'px'};
 f();document.fonts&&document.fonts.ready.then(f);let a=0;new ResizeObserver(()=>{if(h.parentElement.clientWidth!==a){a=h.parentElement.clientWidth;f()}}).observe(h.parentElement)};
/* video de YouTube de fondo: solo se ve mientras avanza, así nunca asoma el reproductor */
const fondo=(caja,id,{inicio=0,alVer=()=>{}}={})=>{
 const f=document.createElement('iframe');f.className='ytbg';f.allow='autoplay; encrypted-media';f.title='';f.tabIndex=-1;f.setAttribute('aria-hidden','true');
 f.src=`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&start=${inicio}&controls=0&playsinline=1&rel=0&disablekb=1&iv_load_policy=3&fs=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
 let espera=null,visto=false,ult=-1,t=0,oyo=false;
 const on=()=>{if(visto||espera)return;espera=setTimeout(()=>{espera=null;visto=true;f.classList.add('on');alVer(true)},2600)};
 const off=()=>{clearTimeout(espera);espera=null;if(visto){visto=false;f.classList.remove('on');alVer(false)}};
 const oir=e=>{if(e.source!==f.contentWindow)return;let d;try{d=typeof e.data==='string'?JSON.parse(e.data):e.data}catch(_){return}oyo=true;const i=d&&d.info;if(!i)return;
  if(i.playerState!==undefined&&i.playerState!==1)off();
  if(typeof i.currentTime==='number'){if(i.currentTime>ult+.03&&ult>=0){t=Date.now();on()}else if(i.currentTime<ult)off();ult=i.currentTime}};
 addEventListener('message',oir);
 const p=setInterval(()=>{if(oyo)clearInterval(p);else try{f.contentWindow.postMessage(JSON.stringify({event:'listening',id:'bg'}),'*')}catch(_){}},700);
 const q=setInterval(()=>{if((visto||espera)&&Date.now()-t>1500)off()},500);
 caja.appendChild(f);
 return()=>{removeEventListener('message',oir);clearInterval(p);clearInterval(q);clearTimeout(espera);f.remove()}};
const menu=()=>{const nav=document.querySelector('.nav'),b=document.querySelector('.burger');
 const s=()=>nav.classList.toggle('solid',scrollY>40);s();addEventListener('scroll',s,{passive:true});
 const poner=o=>{document.body.classList.toggle('menu-open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')};
 b.addEventListener('click',()=>poner(!document.body.classList.contains('menu-open')));
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>poner(false)));
 addEventListener('keydown',e=>{if(e.key==='Escape')poner(false)})};
return{reduce,lento,get,esc,ytId,obras,url,tinta,tema,img,portada,cuidar,renglones,ajustar,fondo,menu}})();
