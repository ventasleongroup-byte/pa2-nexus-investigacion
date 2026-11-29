// Builds the Fabio subpage pieces (fa-*): hologram header, text pieces and references.
// Text = Natali's own wording (unchanged); only APA 7 / netiquette fixes and the figure/video sources were added.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const W = (p, s) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), s); };
const HEAD = (t) => `<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t} · Equipo Nexus</title>`;
const ATT = 'disablepictureinpicture disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback" tabindex="-1"';

// ---------- hologram header ----------
// Letters only (transparent page): every letter materialises on its own, then keeps shimmering independently. Two fixed lines, fitted to the embed.
W('fa-titulo/index.html', HEAD('Fabio · Clasificación ABC') + `
<style>
*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%;overflow:hidden;background:transparent}
#st{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:"Segoe UI Semibold","Segoe UI",Roboto,Arial,sans-serif}
h1{font-weight:700;color:#eafcff;text-align:center;line-height:1.12;letter-spacing:.02em;white-space:nowrap}
.l{display:block}
.ch{display:inline-block;opacity:0;white-space:pre;
 text-shadow:0 0 3px #fff,0 0 10px #8aeaff,0 0 22px #2fc6f2,0 0 46px #1597c1;will-change:transform,opacity,filter}
.go .ch{animation:mat .95s cubic-bezier(.2,.8,.2,1) forwards,idle var(--t) var(--dl) ease-in-out infinite;animation-delay:var(--d),calc(var(--d) + 1.1s)}
/* each letter: scans in from a blurred, stretched ghost, flickers twice, then settles */
@keyframes mat{0%{opacity:0;filter:blur(12px) brightness(3);transform:translateY(.45em) scaleY(1.7) skewX(-14deg)}
 30%{opacity:.95;filter:blur(3px) brightness(2.2);transform:translateY(-.06em) scaleY(1.1) skewX(5deg)}
 42%{opacity:.25;filter:blur(0) brightness(1)}52%{opacity:1;filter:brightness(1.8)}64%{opacity:.5}78%{opacity:1;filter:brightness(1.3)}
 100%{opacity:1;filter:none;transform:none}}
@keyframes idle{0%,100%{opacity:1;filter:brightness(1);transform:translateY(0)}
 35%{opacity:1;filter:brightness(1.35) drop-shadow(0 0 8px #5fe3ff);transform:translateY(-.025em)}
 70%{opacity:.88;filter:brightness(.92);transform:translateY(.015em)}}
.fin .ch{animation:none!important;opacity:1}
</style></head><body><div id="st"><h1 aria-label="Clasificación ABC y control de existencias para reducir costos logísticos"><span class="l">Clasificación ABC y control de existencias</span><span class="l">para reducir costos logísticos</span></h1></div>
<script>var st=document.getElementById('st'),h=st.querySelector('h1'),Q=location.search,seed=11,n=0;
function rnd(){seed=(seed*9301+49297)%233280;return seed/233280}
h.querySelectorAll('.l').forEach(function(l){var t=l.textContent;l.textContent='';l.setAttribute('aria-hidden','true');
 t.split('').forEach(function(c){var s=document.createElement('span');s.className='ch';s.textContent=c;
  s.style.setProperty('--d',(n*0.05+rnd()*0.35).toFixed(2)+'s');s.style.setProperty('--t',(2.8+rnd()*2.6).toFixed(2)+'s');s.style.setProperty('--dl','0s');n++;l.appendChild(s)})});
function fitT(){var W=innerWidth*.94,H=innerHeight*.9,lo=10,hi=260,m;
 while(hi-lo>1){m=(lo+hi)/2;h.style.fontSize=m+'px';if(h.scrollWidth<=W&&h.offsetHeight<=H)lo=m;else hi=m}h.style.fontSize=lo+'px'}
fitT();addEventListener('resize',fitT);addEventListener('load',fitT);
function go(){document.documentElement.className='go'}
if(/[?&]end/.test(Q)){document.documentElement.className='fin'}
else if('IntersectionObserver' in window){new IntersectionObserver(function(e){if(e[0].isIntersecting){go()}},{threshold:.3}).observe(st)}
else go();</script></body></html>`);

// ---------- text pieces ----------
const R = (t) => `<b class="rd">${t}</b>`, B = (t) => `<b class="bl">${t}</b>`;
const REF = {
  rivero: 'Rivero Sánchez, J., Otoya Zelada, A. M., Evangelista Benites, G. D., Jiménez Chávez, P. M., & Luna Victoria Chávez, C. A. (2026). <i>Costos bajo control: Cómo reducir costos logísticos con una gestión inteligente de inventarios</i>. Religación Press. <a href="https://doi.org/10.46652/ReligacionPress.424" target="_blank" rel="noopener">https://doi.org/10.46652/ReligacionPress.424</a>',
  meic: 'MEIC CR. (24 de noviembre de 2025). <i>Charla virtual “Inventario inteligente cómo eliminar el sobre “stock” y evitar los faltantes de prod</i> [Video]. YouTube. <a href="https://www.youtube.com/watch?v=ZW34CKNnG9Y" target="_blank" rel="noopener">https://www.youtube.com/watch?v=ZW34CKNnG9Y</a>',
};
const PAGES = {
  'fa-1': { t: 'Subtema e introducción', body: `
<div class="k">Subtema</div><p class="v">Clasificación ABC y control de existencias para reducir costos logísticos</p>
<p class="v au"><b>Autor:</b> Vasquez Segura, Fabio</p>
<div class="k">Introducción</div><p class="v">El libro digital aborda la importancia de la gestión eficiente de inventarios para reducir los costos logísticos y mejorar el funcionamiento de las empresas. Explica herramientas como la clasificación ABC y los modelos de revisión de existencias, y presenta el caso de una pequeña empresa peruana con dificultades de control de inventarios. Aporta conocimientos de planificación, organización y control de existencias aplicables a las micro y pequeñas empresas.</p>` },
  'fa-2': { t: 'Cita directa', body: `
<div class="k">Cita directa</div><p class="v">La gestión de inventarios constituye un aspecto fundamental para el desarrollo de las empresas, ya que permite organizar adecuadamente los recursos, reducir costos innecesarios y garantizar la disponibilidad de productos para satisfacer las necesidades de los clientes. En este sentido, ${R('Rivero Sánchez et al. (2026)')} sostienen que ${B('“La eficiencia en la gestión de inventarios dentro del contexto global contemporáneo ha dejado de ser una mera función operativa para convertirse en un factor estratégico fundamental que determina la capacidad de supervivencia y crecimiento de las organizaciones”')} ${R('(p.&nbsp;17)')}.</p>
<p class="rf"><b>Referencia:</b> ${REF.rivero}</p>` },
  'fa-3': { t: 'Cita parafraseada', body: `
<div class="k">Cita parafraseada</div><p class="v">${R('MEIC CR (2025)')} explica en su charla virtual que la eficiencia en la gestión de inventarios busca que el producto esté siempre disponible sin generar excesos, ya que lo que sobra puede dañarse o vencerse. Según la charla, un manejo eficiente de las existencias también mejora el flujo de caja de la empresa ${R('(3:39)')}.</p>
<p class="rf"><b>Referencia:</b> ${REF.meic}</p>` },
  'fa-4': { t: 'Análisis o reflexión', body: `
<div class="k">Análisis o reflexión</div><p class="v">Para una MYPE, ordenar sus productos por importancia y comprar solo lo necesario no exige grandes inversiones: evita tener dinero detenido en mercadería que no rota y evita perder ventas por faltantes. Ambas fuentes coinciden en que el inventario no es solo una tarea de almacén, sino una decisión que afecta a todo el negocio. Por eso, clasificar el inventario con el método ABC permite que el dueño concentre su atención y su control en los pocos productos que más pesan en sus costos.</p>` },
  'fa-5': { t: 'Referencias de Fabio', body: `
<div class="k">Referencias de Fabio</div>
${[REF.meic, REF.rivero].map((r) => `<p class="ref">${r}</p>`).join('\n')}` },
};
const CSS = `
*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%;overflow:hidden;background:#f6f3ee}
#st{position:absolute;left:0;top:0;width:1000px;transform-origin:0 0;background:#f6f3ee;color:#16222d;font-family:Georgia,"Times New Roman",serif;padding:34px 52px 38px}
#st:before{content:"";position:absolute;left:0;top:0;height:4px;width:100%;background:linear-gradient(90deg,#0f2a4a,#1f5f8b 60%,#d2aa6a);transform:scaleX(0);transform-origin:0 0;transition:transform 1.1s cubic-bezier(.2,.7,.2,1)}
.go #st:before{transform:none}
.k{font:700 13px/1 Arial,Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#5b6b7a;margin:0 0 12px;display:flex;align-items:center;gap:12px;opacity:0;transform:translateX(-14px);transition:opacity .6s .15s,transform .6s .15s}
.k:after{content:"";height:1px;flex:1;background:linear-gradient(90deg,#b9c6d4,transparent);transform:scaleX(0);transform-origin:0 0;transition:transform 1s .4s}
.go .k{opacity:1;transform:none}.go .k:after{transform:none}
.k:not(:first-child){margin-top:22px}
.v{font-size:22px;line-height:1.62;text-align:left}
.v.au{margin-top:10px;font-size:20px}
.rd{color:#C62828;font-weight:700}.bl{color:#1565C0;font-weight:700}
.w{display:inline-block;opacity:0;transform:translateY(10px);filter:blur(3px)}
.go .w{animation:ink .55s cubic-bezier(.2,.7,.2,1) forwards;animation-delay:calc(.35s + var(--i)*var(--d))}
@keyframes ink{to{opacity:1;transform:none;filter:none}}
.rd,.bl{background-repeat:no-repeat;background-position:0 100%;background-size:0 100%;transition:background-size .9s ease;transition-delay:var(--hd,2s)}
.rd{background-image:linear-gradient(#C628281f,#C628281f)}.bl{background-image:linear-gradient(#1565C020,#1565C020)}
.go .rd,.go .bl{background-size:100% 100%}
.rf,.ref{font:15px/1.55 Arial,Helvetica,sans-serif;color:#33414f;padding-left:2em;text-indent:-2em;margin-top:16px;word-break:break-word;opacity:0;transform:translateY(10px);transition:opacity .8s var(--rd,2s),transform .8s var(--rd,2s)}
.ref{font-size:17px;margin-top:0;margin-bottom:14px}
.go .rf,.go .ref{opacity:1;transform:none}
a{color:#0b4f9c}
`;
for (const [dir, c] of Object.entries(PAGES)) {
  W(dir + '/index.html', HEAD('Fabio · ' + c.t) + `\n<style>${CSS}</style></head><body><div id="st">${c.body}</div>
<script>var st=document.getElementById('st'),Q=location.search,H=document.documentElement;
/* split every word of the paragraphs so they appear one after another (nested red/blue spans keep their style) */
var words=[];
function split(el){Array.prototype.slice.call(el.childNodes).forEach(function(c){
 if(c.nodeType===3){var f=document.createDocumentFragment();c.nodeValue.split(/( )/).forEach(function(t){if(t===' ')f.appendChild(document.createTextNode(' '));else if(t){var s=document.createElement('span');s.className='w';s.textContent=t;words.push(s);f.appendChild(s)}});c.parentNode.replaceChild(f,c)}
 else if(c.nodeType===1&&c.tagName!=='A'&&c.tagName!=='IFRAME')split(c)})}
document.querySelectorAll('.v').forEach(split);
var d=Math.min(.045,1.9/Math.max(words.length,1));words.forEach(function(s,i){s.style.setProperty('--i',i)});st.style.setProperty('--d',d+'s');
var tot=.35+words.length*d+.5;document.querySelectorAll('.rd,.bl').forEach(function(e){e.style.setProperty('--hd',tot+'s')});
document.querySelectorAll('.rf,.ref').forEach(function(e,i){e.style.setProperty('--rd',(tot+.3+i*.2)+'s')});
function fit(){var h=st.offsetHeight,s=Math.min(innerWidth/1000,innerHeight/h);st.style.transform='translate('+(innerWidth-1000*s)/2+'px,'+(innerHeight-h*s)/2+'px) scale('+s+')'}
fit();addEventListener('resize',fit);addEventListener('load',function(){fit();document.title='H='+st.offsetHeight});
if(/[?&]end/.test(Q)){var z=document.createElement('style');z.textContent='*{transition:none!important;animation:none!important}.w,.k,.rf,.ref{opacity:1!important;transform:none!important;filter:none!important}.k:after,#st:before{transform:none!important}.rd,.bl{background-size:100% 100%!important}';document.head.appendChild(z);H.className='go'}
else if('IntersectionObserver' in window){new IntersectionObserver(function(e){if(e[0].isIntersecting)H.className='go'},{threshold:.15}).observe(st)}
else H.className='go';</script></body></html>`);
  console.log(dir);
}
for (const f of ['ill_holo.mp4', 'ill_holo.jpg']) { const s = path.join(__dirname, 'ill', f); if (fs.existsSync(s)) fs.copyFileSync(s, path.join(root, 'fa-titulo', f)); }
