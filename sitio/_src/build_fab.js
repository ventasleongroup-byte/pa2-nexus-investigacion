// Builds the Fabio subpage pieces: na-titulo (hologram header) and na-1..na-7 (text, figures, video, references).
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
  ar: 'AR Racking - Storage Solutions. (25 de febrero de 2026). <i>Método ABC de inventarios | Qué es y cómo aplicarlo en tu almacén</i> [Video]. YouTube. <a href="https://www.youtube.com/watch?v=RBKT1OR56Xc" target="_blank" rel="noopener">https://www.youtube.com/watch?v=RBKT1OR56Xc</a>',
  romanenko: 'Romanenko, A. (4 de diciembre de 2023). <i>Interior of a warehouse in Riga</i> [Fotografía]. Wikimedia Commons. <a href="https://commons.wikimedia.org/wiki/File:Interior_of_a_warehouse_in_Riga.jpg" target="_blank" rel="noopener">https://commons.wikimedia.org/wiki/File:Interior_of_a_warehouse_in_Riga.jpg</a>',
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
  'fa-6': { t: 'Figura 1', body: `
<div class="k">Imágenes</div>
<figure class="fg fw"><div class="fh"><b>Figura 1</b><i>Clasificación ABC: pocos artículos concentran la mayor parte del valor del inventario</i></div><div class="dgw"><svg viewBox="0 0 600 372" width="600" height="372" role="img" aria-label="Esquema de la clasificación ABC: curva del valor acumulado según los artículos ordenados de mayor a menor valor, con las zonas A, B y C"><rect class="zn" style="--i:0" x="78" y="24" width="147.0" height="268" fill="#e8873f" fill-opacity=".16"/><rect class="zn" style="--i:1" x="225.0" y="24" width="147.0" height="268" fill="#d2aa6a" fill-opacity=".2"/><rect class="zn" style="--i:2" x="372.0" y="24" width="196.0" height="268" fill="#5aa7d6" fill-opacity=".16"/><path d="M78 24 V292 H568" fill="none" stroke="#33414f" stroke-width="2"/><path d="M73 292.0 H78" stroke="#33414f" stroke-width="2"/><text x="68" y="296.0" text-anchor="end" class="ax">0 %</text><path d="M73 225.0 H78" stroke="#33414f" stroke-width="2"/><text x="68" y="229.0" text-anchor="end" class="ax">25 %</text><path d="M73 158.0 H78" stroke="#33414f" stroke-width="2"/><text x="68" y="162.0" text-anchor="end" class="ax">50 %</text><path d="M73 91.0 H78" stroke="#33414f" stroke-width="2"/><text x="68" y="95.0" text-anchor="end" class="ax">75 %</text><path d="M73 24.0 H78" stroke="#33414f" stroke-width="2"/><text x="68" y="28.0" text-anchor="end" class="ax">100 %</text><path class="cv" pathLength="1" d="M78.0 292.0 L86.2 280.5 L94.3 269.4 L102.5 258.5 L110.7 248.0 L118.8 237.7 L127.0 227.8 L135.2 218.1 L143.3 208.7 L151.5 199.6 L159.7 190.8 L167.8 182.3 L176.0 174.0 L184.2 166.0 L192.3 158.3 L200.5 150.9 L208.7 143.7 L216.8 136.7 L225.0 130.0 L233.2 123.6 L241.3 117.4 L249.5 111.4 L257.7 105.7 L265.8 100.3 L274.0 95.0 L282.2 90.0 L290.3 85.2 L298.5 80.6 L306.7 76.3 L314.8 72.1 L323.0 68.2 L331.2 64.5 L339.3 60.9 L347.5 57.6 L355.7 54.5 L363.8 51.5 L372.0 48.7 L380.2 46.2 L388.3 43.7 L396.5 41.5 L404.7 39.4 L412.8 37.5 L421.0 35.7 L429.2 34.1 L437.3 32.6 L445.5 31.3 L453.7 30.1 L461.8 29.0 L470.0 28.1 L478.2 27.3 L486.3 26.5 L494.5 25.9 L502.7 25.4 L510.8 25.0 L519.0 24.7 L527.2 24.4 L535.3 24.2 L543.5 24.1 L551.7 24.0 L559.8 24.0 L568.0 24.0" fill="none" stroke="#0f2a4a" stroke-width="4" stroke-linecap="round"/><g class="zl" style="--i:3"><text x="178" y="240" text-anchor="middle" class="zt" fill="#b9531a">A</text><text x="298.5" y="240" text-anchor="middle" class="zt" fill="#8a6a1f">B</text><text x="470.0" y="240" text-anchor="middle" class="zt" fill="#1f6aa0">C</text></g><g class="zl" style="--i:4"><text x="178" y="262" class="zs">pocos artículos</text><text x="178" y="277" class="zs">de más valor</text><text x="298.5" y="262" class="zs">cantidad y valor</text><text x="298.5" y="277" class="zs">intermedios</text><text x="470.0" y="262" class="zs">muchos artículos</text><text x="470.0" y="277" class="zs">de menos valor</text></g><text x="323.0" y="326" text-anchor="middle" class="ax2">Artículos ordenados de mayor a menor valor</text><text transform="translate(18 158.0) rotate(-90)" text-anchor="middle" class="ax2">Valor acumulado</text></svg></div><p class="nt"><i>Nota.</i> Elaboración propia. Esquema ilustrativo de la clasificación ABC; no representa datos reales.</p></figure>` },
  'fa-7': { t: 'Figura 2', body: `
<div class="k">Imágenes</div>
<figure class="fg fw"><div class="fh"><b>Figura 2</b><i>Interior de un almacén con la mercadería agrupada en estanterías y pasillos</i></div><div class="im"><img src="fig2.jpg" alt="Pasillo de un almacén con estanterías metálicas cargadas de cajas y paquetes" width="800" height="602"></div><p class="nt"><i>Nota.</i> Tomado de Romanenko (2023), <i>Interior of a warehouse in Riga</i> [Fotografía], Wikimedia Commons, licencia <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener">CC BY-SA 4.0</a>, <a href="https://commons.wikimedia.org/wiki/File:Interior_of_a_warehouse_in_Riga.jpg" target="_blank" rel="noopener">https://commons.wikimedia.org/wiki/File:Interior_of_a_warehouse_in_Riga.jpg</a></p></figure>` },
  'fa-8': { t: 'Video', body: `
<div class="k">Video</div>
<figure class="fg vd"><div class="fh"><b>Video</b><i>Método ABC de inventarios: qué es y cómo aplicarlo en tu almacén</i></div><div class="yt"><iframe src="https://www.youtube.com/embed/RBKT1OR56Xc?rel=0" title="Método ABC de inventarios: qué es y cómo aplicarlo en tu almacén" allow="accelerometer; encrypted-media; gyroscope; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe></div><p class="nt"><i>Nota.</i> AR Racking - Storage Solutions. (25 de febrero de 2026). <i>Método ABC de inventarios | Qué es y cómo aplicarlo en tu almacén</i> [Video]. YouTube. <a href="https://www.youtube.com/watch?v=RBKT1OR56Xc" target="_blank" rel="noopener">https://www.youtube.com/watch?v=RBKT1OR56Xc</a></p></figure>` },
  'fa-5': { t: 'Referencias de Fabio', body: `
<div class="k">Referencias de Fabio</div>
${[REF.ar, REF.meic, REF.rivero, REF.romanenko].sort((a, b) => a.localeCompare(b, 'es')).map((r) => `<p class="ref">${r}</p>`).join('\n')}` },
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
.rd,.bl{background-repeat:no-repeat;background-position:0 100%;background-size:0 2px;transition:background-size .9s ease;transition-delay:var(--hd,2s)}
.rd{background-image:linear-gradient(#C62828aa,#C62828aa)}.bl{background-image:linear-gradient(#1565C0aa,#1565C0aa)}
.go .rd,.go .bl{background-size:100% 2px}
.rf,.ref{font:15px/1.55 Arial,Helvetica,sans-serif;color:#33414f;padding-left:2em;text-indent:-2em;margin-top:16px;word-break:break-word;opacity:0;transform:translateY(10px);transition:opacity .8s var(--rd,2s),transform .8s var(--rd,2s)}
.ref{font-size:17px;margin-top:0;margin-bottom:14px}
.go .rf,.go .ref{opacity:1;transform:none}
a{color:#0b4f9c}
.dgw{background:#fff;border:1px solid #cdd5dc;border-radius:6px;padding:14px 16px;box-shadow:0 10px 28px #0f2a4a2e}
.dgw svg{display:block;width:100%;height:auto}
.dgw .ax{font:12px Arial,sans-serif;fill:#33414f}.dgw .ax2{font:600 14px Arial,sans-serif;fill:#33414f}
.dgw .zt{font:700 40px Georgia,serif}.dgw .zs{font:600 12.5px Arial,sans-serif;fill:#33414f;text-anchor:middle}
.zn,.zl{opacity:0}.cv{stroke-dasharray:1;stroke-dashoffset:1}
.go .zn{animation:zin .8s ease forwards;animation-delay:calc(.6s + var(--i)*.45s)}
.go .cv{animation:draw 2s 1s cubic-bezier(.4,.1,.2,1) forwards}
.go .zl{animation:zin .8s ease forwards;animation-delay:calc(1.4s + var(--i)*.7s)}
@keyframes zin{to{opacity:1}}@keyframes draw{to{stroke-dashoffset:0}}
.bq{margin:14px 0 18px 44px;font-size:21px;line-height:1.55;text-align:left}
.fg.fw{width:680px}.fw .im{width:100%}

.fg.dg{width:640px}
.dgw{background:#fff;border:1px solid #cdd5dc;border-radius:6px;padding:14px 20px;box-shadow:0 10px 28px #0f2a4a2e}
.dgw svg{display:block;width:100%;height:auto}
.dgw .t{font:700 15px "Segoe UI",Arial,sans-serif;fill:#fff}
.nd,.ar{opacity:0}
.nd{transform-box:fill-box;transform-origin:50% 60%;transform:scale(.7) translateY(14px)}
.ar{fill:none;stroke:#ff8a4c;stroke-width:3.4;stroke-linecap:round;stroke-dasharray:1 9;stroke-dashoffset:0}
.go .nd{animation:npop .6s cubic-bezier(.2,.9,.3,1.25) forwards;animation-delay:calc(.6s + var(--i)*.38s)}
.go .ar{animation:arin .5s ease forwards;animation-delay:calc(.9s + var(--i)*.38s + .15s)}
@keyframes npop{to{opacity:1;transform:none}}
@keyframes arin{to{opacity:1}}
.go .nd rect:nth-of-type(2){animation:glow 12s ease-in-out infinite;animation-delay:calc(3.4s + var(--i)*2s)}
@keyframes glow{0%,12%,100%{filter:none}4%,8%{filter:brightness(1.35) drop-shadow(0 0 7px #27a9ec)}}

.fg{width:600px;margin:0 auto}
.fh{opacity:0;transform:translateY(10px);transition:opacity .7s .5s,transform .7s .5s}.fh b{display:block;font:700 17px Arial,sans-serif}.fh i{display:block;font-size:18px;margin:3px 0 12px;line-height:1.35}
.im{position:relative;overflow:hidden;border-radius:4px;box-shadow:0 10px 28px #0f2a4a2e;width:509px;max-width:100%}
.im img{display:block;width:100%;height:auto;clip-path:inset(0 100% 0 0);transform:scale(1.07)}
.im:after{content:"";position:absolute;top:0;bottom:0;width:60px;left:-80px;background:linear-gradient(90deg,transparent,#ffffffaa,transparent);transform:skewX(-14deg)}
.go .im img{animation:wipe 1.3s .7s cubic-bezier(.2,.7,.2,1) forwards}
.go .im:after{animation:shine 1.4s 1.5s ease-in-out forwards}
@keyframes wipe{to{clip-path:inset(0 0 0 0);transform:scale(1)}}
@keyframes shine{to{left:110%}}
.go .fh{opacity:1;transform:none}
.nt{font:15px/1.5 Arial,Helvetica,sans-serif;color:#33414f;margin-top:12px;word-break:break-word;opacity:0;transform:translateY(10px);transition:opacity .8s 2s,transform .8s 2s}.go .nt{opacity:1;transform:none}
.fg.vd{width:720px}
.yt{position:relative;width:720px;height:405px;border-radius:4px;overflow:hidden;background:#000;box-shadow:0 10px 28px #0f2a4a38;clip-path:inset(0 0 100% 0);transform:scale(.96)}.yt iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.go .yt{animation:drop 1.1s .6s cubic-bezier(.2,.7,.2,1) forwards}
@keyframes drop{to{clip-path:inset(0);transform:none}}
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
if(/[?&]end/.test(Q)){var z=document.createElement('style');z.textContent='*{transition:none!important;animation:none!important}.w,.k,.rf,.ref,.fh,.nt{opacity:1!important;transform:none!important;filter:none!important}.k:after,#st:before{transform:none!important}.rd,.bl{background-size:100% 2px!important}.im img{clip-path:none!important}.cv{stroke-dashoffset:0!important}.zn,.zl{opacity:1!important}.nd,.ar{opacity:1!important;transform:none!important}.yt{clip-path:none!important;transform:none!important}.im:after{display:none}';document.head.appendChild(z);H.className='go'}
else if('IntersectionObserver' in window){new IntersectionObserver(function(e){if(e[0].isIntersecting)H.className='go'},{threshold:.15}).observe(st)}
else H.className='go';</script></body></html>`);
  console.log(dir);
}
for (const [f, d] of [['fig_a2.jpg', 'fa-7/fig2.jpg']]) { const sp = path.join('E:/tmp_ill/nat', f); if (fs.existsSync(sp)) fs.copyFileSync(sp, path.join(root, d)); }
