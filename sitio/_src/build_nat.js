// Builds the Natali subpage pieces: na-titulo (hologram header) and na-1..na-7 (text, figures, video, references).
// Text = Natali's own wording (unchanged); only APA 7 / netiquette fixes and the figure/video sources were added.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const W = (p, s) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), s); };
const HEAD = (t) => `<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t} · Equipo Nexus</title>`;
const ATT = 'disablepictureinpicture disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback" tabindex="-1"';

// ---------- hologram header ----------
// Letters only (transparent page): every letter materialises on its own, then keeps shimmering independently. Two fixed lines, fitted to the embed.
W('na-titulo/index.html', HEAD('Natali · Control interno') + `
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
</style></head><body><div id="st"><h1 aria-label="Control interno y confiabilidad de los registros de inventario"><span class="l">Control interno y confiabilidad</span><span class="l">de los registros de inventario</span></h1></div>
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
  aniceto: 'Aniceto Gonzales, L. M. (2024). <i>El control interno y su incidencia en la gestión administrativa de las pequeñas empresas del Perú, sector comercio: Dinogas Estaciones y Servicios S.A.C., Chimbote – 2023</i> [Tesis de maestría, Universidad Católica Los Ángeles de Chimbote]. Repositorio Institucional ULADECH Católica. <a href="https://repositorio.uladech.edu.pe/handle/20.500.13032/38880" target="_blank" rel="noopener">https://repositorio.uladech.edu.pe/handle/20.500.13032/38880</a>',
  its: 'Its Software. (s. f.). <i>Gestión de inventarios</i> [Infografía].',
  lenis: 'Lenis, A. (15 de diciembre de 2022). <i>¿Qué es un sistema de control interno y cómo implementarlo?</i> HubSpot. <a href="https://blog.hubspot.es/marketing/sistema-control-interno" target="_blank" rel="noopener">https://blog.hubspot.es/marketing/sistema-control-interno</a>',
  shillmann: 'Shillmann Gonzales, A. E. (28 de julio de 2022). <i>Importancia del control interno en los inventarios de las MYPES - RSU</i> [Video]. YouTube. <a href="https://www.youtube.com/watch?v=O7AAfxucob8" target="_blank" rel="noopener">https://www.youtube.com/watch?v=O7AAfxucob8</a>',
  jacob: 'Beatriz Jacob. (9 de enero de 2025). <i>¿Qué es el kardex y para qué sirve? Control de inventario explicado fácil</i> [Video]. YouTube. <a href="https://www.youtube.com/watch?v=CLxEByUTT5w" target="_blank" rel="noopener">https://www.youtube.com/watch?v=CLxEByUTT5w</a>',
  microsyst: 'MicroSYST Systemelectronic GmbH. (9 de abril de 2019). <i>Kommissionieren mit Barcode-Scanner Regallager</i> [Imagen]. Wikimedia Commons. <a href="https://commons.wikimedia.org/wiki/File:Kommissionieren_mit_Barcode-Scanner_Regallager.png" target="_blank" rel="noopener">https://commons.wikimedia.org/wiki/File:Kommissionieren_mit_Barcode-Scanner_Regallager.png</a>',
  mike: 'MikeVdP. (23 de enero de 2025). <i>ACME Visual File page</i> [Fotografía]. Wikimedia Commons. <a href="https://commons.wikimedia.org/wiki/File:ACME_Visual_File_page.jpg" target="_blank" rel="noopener">https://commons.wikimedia.org/wiki/File:ACME_Visual_File_page.jpg</a>',
};
const PAGES = {
  'na-1': { t: 'Subtema e introducción', body: `
<div class="k">Subtema</div><p class="v">Control interno y confiabilidad de los registros de inventario</p>
<p class="v au"><b>Autor:</b> Lazo Llamoca, Natali Daniela</p>
<div class="k">Introducción</div><p class="v">Una MYPE compra y vende todos los días, por lo que necesita saber con exactitud qué mercadería tiene. El control interno es el conjunto de reglas y registros que permite comprobar que los saldos del inventario coinciden con la realidad y que las compras se deciden con datos confiables. Cuando falta ese control, aparecen faltantes, excesos y estados financieros poco fiables. Por eso este subtema analiza por qué la confiabilidad de los registros es la base antes de usar cualquier herramienta digital.</p>` },
  'na-2': { t: 'Cita directa', body: `
<div class="k">Cita directa</div><p class="v">Un ejemplo de por qué los registros de inventario deben ser confiables aparece en el caso de una pequeña empresa de artículos de limpieza de Trujillo. ${R('Rivero Sánchez et al. (2026)')} explican que el control de existencias de esa empresa se llevaba en una hoja Excel que ${B('“no siempre refleja los movimientos reales de entrada y salida de materiales”')} ${R('(p.&nbsp;56)')}.</p>
<p class="rf"><b>Referencia:</b> ${REF.rivero}</p>` },
  'na-3': { t: 'Cita parafraseada', body: `
<div class="k">Cita parafraseada</div><p class="v">En las pequeñas empresas comerciales, llevar un control confiable del inventario es esencial para tomar buenas decisiones. ${R('Aniceto Gonzales (2024)')} halló que la empresa comercial que estudió, al no contar con un sistema de control interno, presentaba debilidades como la pérdida de documentos, saldos de inventarios que no reflejaban la realidad y estados financieros poco confiables; por ello, concluyó que implementarlo era necesario para fortalecer su gestión. En este sentido, antes de aplicar herramientas digitales para gestionar inventarios, es importante que los registros sean confiables, pues cualquier análisis dependerá de la calidad de esos datos.</p>
<p class="rf"><b>Referencia:</b> ${REF.aniceto}</p>` },
  'na-4': { t: 'Análisis o reflexión', body: `
<div class="k">Análisis o reflexión</div><p class="v">Ambos casos muestran el mismo problema: los registros no reflejaban lo que realmente había, ya sea por una hoja de Excel desactualizada o por la falta de un sistema de control interno. Un registro solo sirve si es confiable. Por eso, antes de invertir en herramientas digitales, una MYPE debería definir quién registra, quién revisa y cada cuánto compara el registro con el inventario físico; solo así tendrá datos sólidos para decidir.</p>` },
  'na-6': { t: 'Figura 1', body: `
<div class="k">Imágenes</div>
<figure class="fg"><div class="fh"><b>Figura 1</b><i>¿Qué es un sistema de control interno y cómo implementarlo?</i></div><div class="im"><img src="fig1.jpg" alt="Una persona revisa con una lupa una hoja de registros sobre una pila de documentos" width="509" height="339"></div><p class="nt"><i>Nota.</i> Tomado de Lenis (2022), <i>¿Qué es un sistema de control interno y cómo implementarlo?</i>, HubSpot, <a href="https://blog.hubspot.es/marketing/sistema-control-interno" target="_blank" rel="noopener">https://blog.hubspot.es/marketing/sistema-control-interno</a></p></figure>` },
  'na-7': { t: 'Video', body: `
<div class="k">Video</div>
<figure class="fg vd"><div class="fh"><b>Video</b><i>Importancia del control interno en los inventarios de las MYPES</i></div><div class="yt"><iframe src="https://www.youtube.com/embed/O7AAfxucob8?rel=0" title="Importancia del control interno en los inventarios de las MYPES" allow="accelerometer; encrypted-media; gyroscope; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe></div><p class="nt"><i>Nota.</i> Shillmann Gonzales, A. E. (28 de julio de 2022). <i>Importancia del control interno en los inventarios de las MYPES - RSU</i> [Video]. YouTube. <a href="https://www.youtube.com/watch?v=O7AAfxucob8" target="_blank" rel="noopener">https://www.youtube.com/watch?v=O7AAfxucob8</a></p></figure>` },
  'na-8': { t: 'Figura 2', body: `
<div class="k">Imágenes</div>
<figure class="fg dg"><div class="fh"><b>Figura 2</b><i>Gestión de inventarios</i></div><div class="dgw"><svg viewBox="0 0 600 392" width="600" height="392" role="img" aria-label="Gestión de inventarios en seis pasos: recepción de mercancía, clasificación y almacenamiento, registro de movimientos, control de niveles de stock, auditorías y recuentos físicos, análisis y reportes"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d63d9"/><stop offset="1" stop-color="#0a3d9c"/></linearGradient></defs><path class="ar" style="--i:0" d="M188 76 H 218"/><path class="ar" style="--i:1" d="M383 76 H 413"/><path class="ar" style="--i:2" d="M495 171 V 205 H 105 V 225"/><path class="ar" style="--i:3" d="M188 318 H 218"/><path class="ar" style="--i:4" d="M383 318 H 413"/><g class="nd" style="--i:0"><rect x="37" y="27" width="150" height="112" rx="16" fill="#27a9ec"/><rect x="30" y="20" width="150" height="112" rx="16" fill="url(#cg)"/><text x="105" y="72" text-anchor="middle" class="t">Recepción</text><text x="105" y="92" text-anchor="middle" class="t">de Mercancía</text><g class="ic" transform="translate(105 138)"><circle r="25" fill="#19a0ea"/><path d="M-13 -8h17v14h-17z M4 -4h8l5 5v5h-13z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><circle cx="-6" cy="8" r="3" fill="#19a0ea" stroke="#fff" stroke-width="2"/><circle cx="10" cy="8" r="3" fill="#19a0ea" stroke="#fff" stroke-width="2"/></g></g><g class="nd" style="--i:1"><rect x="232" y="27" width="150" height="112" rx="16" fill="#27a9ec"/><rect x="225" y="20" width="150" height="112" rx="16" fill="url(#cg)"/><text x="300" y="72" text-anchor="middle" class="t">Clasificación y</text><text x="300" y="92" text-anchor="middle" class="t">Almacenamiento</text><g class="ic" transform="translate(300 138)"><circle r="25" fill="#19a0ea"/><path d="M-14 -11h28l-10 12v11l-8 -4v-7z" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></g></g><g class="nd" style="--i:2"><rect x="427" y="27" width="150" height="112" rx="16" fill="#27a9ec"/><rect x="420" y="20" width="150" height="112" rx="16" fill="url(#cg)"/><text x="495" y="72" text-anchor="middle" class="t">Registro de</text><text x="495" y="92" text-anchor="middle" class="t">movimientos</text><g class="ic" transform="translate(495 138)"><circle r="25" fill="#19a0ea"/><path d="M-6 12v-22m-6 6l6 -6l6 6 M6 -12v22m-6 -6l6 6l6 -6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g></g><g class="nd" style="--i:3"><rect x="37" y="269" width="150" height="112" rx="16" fill="#27a9ec"/><rect x="30" y="262" width="150" height="112" rx="16" fill="url(#cg)"/><text x="105" y="314" text-anchor="middle" class="t">Control de</text><text x="105" y="334" text-anchor="middle" class="t">Niveles de Stock</text><g class="ic" transform="translate(105 254)"><circle r="25" fill="#19a0ea"/><path d="M-12 -7h24M-12 0h24M-12 7h24" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="-5" cy="-7" r="3" fill="#19a0ea" stroke="#fff" stroke-width="2"/><circle cx="6" cy="0" r="3" fill="#19a0ea" stroke="#fff" stroke-width="2"/><circle cx="-2" cy="7" r="3" fill="#19a0ea" stroke="#fff" stroke-width="2"/></g></g><g class="nd" style="--i:4"><rect x="232" y="269" width="150" height="112" rx="16" fill="#27a9ec"/><rect x="225" y="262" width="150" height="112" rx="16" fill="url(#cg)"/><text x="300" y="314" text-anchor="middle" class="t">Auditorías y</text><text x="300" y="334" text-anchor="middle" class="t">Recuentos Físicos</text><g class="ic" transform="translate(300 254)"><circle r="25" fill="#19a0ea"/><circle cx="-3" cy="-3" r="9" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M4 4l9 9" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g></g><g class="nd" style="--i:5"><rect x="427" y="269" width="150" height="112" rx="16" fill="#27a9ec"/><rect x="420" y="262" width="150" height="112" rx="16" fill="url(#cg)"/><text x="495" y="314" text-anchor="middle" class="t">Análisis y</text><text x="495" y="334" text-anchor="middle" class="t">Reportes</text><g class="ic" transform="translate(495 254)"><circle r="25" fill="#19a0ea"/><path d="M-10 -12h14l6 6v18h-20z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><path d="M-6 0h12M-6 5h12M-6 -5h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g></g></svg></div><p class="nt"><i>Nota.</i> Adaptado de Its Software (s. f.), <i>Gestión de inventarios</i> [Infografía].</p></figure>` },
  'na-5': { t: 'Referencias de Natali', body: `
<div class="k">Referencias de Natali</div>
${[REF.aniceto, REF.its, REF.lenis, REF.rivero, REF.shillmann].map((r) => `<p class="ref">${r}</p>`).join('\n')}` },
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
  W(dir + '/index.html', HEAD('Natali · ' + c.t) + `\n<style>${CSS}</style></head><body><div id="st">${c.body}</div>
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
if(/[?&]end/.test(Q)){var z=document.createElement('style');z.textContent='*{transition:none!important;animation:none!important}.w,.k,.rf,.ref,.fh,.nt{opacity:1!important;transform:none!important;filter:none!important}.k:after,#st:before{transform:none!important}.rd,.bl{background-size:100% 100%!important}.im img{clip-path:none!important}.nd,.ar{opacity:1!important;transform:none!important}.yt{clip-path:none!important;transform:none!important}.im:after{display:none}';document.head.appendChild(z);H.className='go'}
else if('IntersectionObserver' in window){new IntersectionObserver(function(e){if(e[0].isIntersecting)H.className='go'},{threshold:.15}).observe(st)}
else H.className='go';</script></body></html>`);
  console.log(dir);
}
for (const f of ['ill_holo.mp4', 'ill_holo.jpg']) { const s = path.join(__dirname, 'ill', f); if (fs.existsSync(s)) fs.copyFileSync(s, path.join(root, 'na-titulo', f)); }
for (const f of ['fig1.jpg']) { const sp = path.join('E:/tmp_ill/nat', f); if (fs.existsSync(sp)) fs.copyFileSync(sp, path.join(root, 'na-6', f)); }
