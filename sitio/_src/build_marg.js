// Builds the Marghiory subpage pieces: na-titulo (hologram header) and na-1..na-7 (text, figures, video, references).
// Text = Natali's own wording (unchanged); only APA 7 / netiquette fixes and the figure/video sources were added.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const W = (p, s) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), s); };
const HEAD = (t) => `<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t} · Equipo Nexus</title>`;
const ATT = 'disablepictureinpicture disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback" tabindex="-1"';

// ---------- hologram header ----------
// Letters only (transparent page): every letter materialises on its own, then keeps shimmering independently. Two fixed lines, fitted to the embed.
W('ma-titulo/index.html', HEAD('Marghiory · Primeros pasos digitales') + `
<style>
*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%;overflow:hidden;background:transparent}
#st{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:"Segoe UI Semibold","Segoe UI",Roboto,Arial,sans-serif}
h1{font-weight:700;color:#eafcff;text-align:center;line-height:1.12;letter-spacing:.02em;white-space:nowrap}
.l{display:block}.l.s{font-size:.56em;font-weight:600;letter-spacing:.04em;margin-top:.3em;color:#e6fbff}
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
</style></head><body><div id="st"><h1 aria-label="Primeros pasos digitales para una mype: hojas de cálculo compartidas y niveles mínimos y máximos"><span class="l">Primeros pasos digitales para una mype</span><span class="l s">hojas de cálculo compartidas y niveles mínimos y máximos</span></h1></div>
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
  agencia: 'Agencia Peruana de Noticias. (5 de julio de 2025). <i>Fiestas Patrias: ¿Tienes una mype? Aquí 4 consejos para elevar tus ventas</i>. Agencia Andina. <a href="https://andina.pe/agencia/noticia-fiestas-patrias-tienes-una-mype-aqui-4-consejos-para-elevar-tus-ventas-1036186.aspx" target="_blank" rel="noopener">https://andina.pe/agencia/noticia-fiestas-patrias-tienes-una-mype-aqui-4-consejos-para-elevar-tus-ventas-1036186.aspx</a>',
  silver: 'Silver, E. A., Pyke, D. F., &amp; Thomas, D. J. (2017). <i>Inventory and production management in supply chains</i> (4th ed.). CRC Press.',
  torres: 'Luis Torres Accounting. (4 de octubre de 2024). <i>Aprende cómo hacer un Control de Inventarios con Google Sheet</i> [Video]. YouTube. <a href="https://www.youtube.com/watch?v=GIRbtMAIA68" target="_blank" rel="noopener">https://www.youtube.com/watch?v=GIRbtMAIA68</a>',
};
const SHEET = 'https://docs.google.com/spreadsheets/d/1Ly5A6oebunlhtZU-c6OoilhKTu0T0TbB22WEGT63m3M/edit?usp=sharing';
const rows = [['Arroz', 8, 10, 50, 'Reponer', 'rp'], ['Azúcar', 25, 10, 40, 'Mantener', 'mt'], ['Aceite', 5, 8, 30, 'Reponer', 'rp'], ['Leche', 45, 10, 40, 'Revisar exceso', 'ex']];
const table = `<div class="shw"><div class="sht"><span class="shi"></span>INVENTARIO<span class="shs">Hoja 1</span></div><table class="sheet"><thead><tr><th class="rn"></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr></thead><tbody>
<tr style="--i:0"><td class="rn">2</td><td class="hd">Producto</td><td class="hd">Stock actual</td><td class="hd">Mínimo</td><td class="hd">Máximo</td><td class="hd">Acción</td></tr>
${rows.map((r, i) => `<tr style="--i:${i + 1}"><td class="rn">${i + 3}</td><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="ac ${r[5]}">${r[4]}</span></td></tr>`).join('\n')}
</tbody></table></div>`;
// stock level between a maximum and a minimum, replenished each time it touches the minimum
const sw = '<svg viewBox="0 0 600 330" width="600" height="330" role="img" aria-label="Esquema de niveles mínimo y máximo: la existencia baja hasta el nivel mínimo, se repone hasta el máximo y vuelve a bajar">'
  + '<rect class="sl" x="78" y="58" width="492" height="142" fill="#2e7d5b" fill-opacity=".1"/>'
  + '<path class="sl" d="M78 58 H570" stroke="#2e7d5b" stroke-width="2" stroke-dasharray="7 6"/><path class="sl" d="M78 200 H570" stroke="#c0392b" stroke-width="2" stroke-dasharray="7 6"/>'
  + '<path d="M78 24 V270 H570" fill="none" stroke="#33414f" stroke-width="2"/>'
  + '<path class="sw" pathLength="1" d="M78 58 L222 200 L222 58 L360 200 L360 58 L526 214" fill="none" stroke="#0f2a4a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
  + '<g class="sl" style="--d:2.2s"><circle cx="222" cy="200" r="6" fill="#c0392b"/><circle cx="360" cy="200" r="6" fill="#c0392b"/><text x="222" y="224" text-anchor="middle" class="zs">reponer</text><text x="360" y="224" text-anchor="middle" class="zs">reponer</text></g>'
  + '<g class="sl" style="--d:1.2s"><text x="566" y="50" class="zs e" style="fill:#2e7d5b">Nivel máximo</text><text x="86" y="192" class="zs" style="fill:#c0392b;text-anchor:start">Nivel mínimo</text><text x="480" y="96" text-anchor="middle" class="zs" style="fill:#2e7d5b">stock óptimo</text></g>'
  + '<text x="324" y="304" text-anchor="middle" class="ax2">Tiempo</text><text transform="translate(18 147) rotate(-90)" text-anchor="middle" class="ax2">Existencias</text></svg>';
const PAGES = {
  'ma-1': { t: 'Subtema e introducción', body: `
<div class="k">Subtema</div><p class="v">Primeros pasos digitales para una mype: hojas de cálculo compartidas y niveles mínimos y máximos</p>
<p class="v au"><b>Autor:</b> Villegas Márquez, Marghiory Maricielo</p>
<div class="k">Introducción</div><p class="v">Las herramientas digitales hacen que las MYPES se organicen mejor en la programación de sus actividades, también sobre el control de su mercadería de manera más clara y sencilla. Utilizando plataformas como Excel entre otros, los trabajadores de las organizaciones podrán tener un mejor control y actualizar de forma más ordenada sin descuidar ningún aspecto. Lo cual también hace que se les facilite la utilización de estas.</p>` },
  'ma-2': { t: 'Cita directa', body: `
<div class="k">Cita directa</div><p class="v">Es importante considerar las herramientas digitales para todas las áreas laborales, ya que nos hace más factible la utilización de estas.</p>
<p class="v qt">${B('“La digitalización es un factor que facilita la oportunidad a pequeñas y medianas empresas a desenvolverse, fortalecer su esquema de trabajo para dar la talla con empresas más reconocidas y de renombre”')} ${R('(Silver et al., 2017)')}.</p>
<p class="rf"><b>Referencia:</b> ${REF.silver}</p>` },
  'ma-3': { t: 'Cita parafraseada', body: `
<div class="k">Cita parafraseada</div><p class="v">Una pequeña empresa no necesita un sistema costoso para empezar a ordenar sus existencias. Planificar las compras con datos de ventas ayuda a evitar tanto la falta de productos como la acumulación de mercadería, y una hoja de cálculo compartida puede mostrar el inventario disponible en tiempo real ${R('(Agencia Peruana de Noticias, 2025)')}. Por ello, las herramientas digitales sencillas son un buen primer paso para las mypes.</p>
<p class="rf"><b>Referencia:</b> ${REF.agencia}</p>` },
  'ma-4': { t: 'Análisis o reflexión', body: `
<div class="k">Análisis o reflexión</div><p class="v">Las herramientas digitales son hoy en día las más aplicables, dado que todo se va manejando con ello, lo cual hace que las organizaciones tengan mayor control y seguridad con la información se tiene.</p>` },
  'ma-6': { t: 'Figura 1', body: `
<div class="k">Imágenes</div>
<figure class="fg fw"><div class="fh"><b>Figura 1</b><i>Control de inventarios mediante hojas de cálculo compartidas</i></div>${table}<p class="nt"><i>Nota.</i> Elaboración propia en Hojas de cálculo de Google (Google Workspace). <a href="${SHEET}" target="_blank" rel="noopener">${SHEET}</a></p></figure>` },
  'ma-7': { t: 'Figura 2', body: `
<div class="k">Imágenes</div>
<figure class="fg fw"><div class="fh"><b>Figura 2</b><i>Niveles mínimos y máximos para el control de inventarios</i></div><div class="dgw">${sw}</div><p class="nt"><i>Nota.</i> Elaboración conceptual sobre gestión de inventarios basada en Silver et al. (2017).</p></figure>` },
  'ma-8': { t: 'Video', body: `
<div class="k">Video</div>
<figure class="fg vd"><div class="fh"><b>Video</b><i>Cómo crear un control de inventario en Google Sheets</i></div><div class="yt"><iframe src="https://www.youtube.com/embed/GIRbtMAIA68?rel=0" title="Cómo crear un control de inventario en Google Sheets" allow="accelerometer; encrypted-media; gyroscope; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe></div><p class="nt"><i>Nota.</i> Luis Torres Accounting. (4 de octubre de 2024). <i>Aprende cómo hacer un Control de Inventarios con Google Sheet</i> [Video]. YouTube. <a href="https://www.youtube.com/watch?v=GIRbtMAIA68" target="_blank" rel="noopener">https://www.youtube.com/watch?v=GIRbtMAIA68</a></p></figure>` },
  'ma-5': { t: 'Referencias de Marghiory', body: `
<div class="k">Referencias de Marghiory</div>
${[REF.agencia, REF.torres, REF.silver].sort((a, b) => a.localeCompare(b, 'es')).map((r) => `<p class="ref">${r}</p>`).join('\n')}` },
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
.shw{border:1px solid #dadce0;border-radius:6px;background:#fff;box-shadow:0 10px 28px #0f2a4a2e;overflow:hidden}
.sht{font:600 15px Arial,sans-serif;color:#202124;padding:10px 14px;border-bottom:1px solid #dadce0;display:flex;align-items:center;gap:10px}
.shi{width:14px;height:18px;border-radius:2px;background:#188038;display:inline-block}.shs{margin-left:auto;font:13px Arial,sans-serif;color:#5f6368}
.sheet{border-collapse:collapse;width:100%;font:15px Arial,sans-serif;color:#202124}
.sheet th{background:#f1f3f4;color:#5f6368;font-weight:400;font-size:12px;padding:4px;border:1px solid #dadce0;text-align:center}
.sheet td{border:1px solid #dadce0;padding:9px 10px;text-align:center}
.sheet td.rn{background:#f1f3f4;color:#5f6368;font-size:12px;width:34px;padding:4px}
.sheet td.hd{font-weight:600;background:#f8f9fa}
.ac{display:inline-block;padding:2px 10px;border-radius:10px;font-size:13.5px}.ac.rp{background:#fce8e6;color:#a5271c}.ac.mt{background:#e6f4ea;color:#17692f}.ac.ex{background:#fef3d6;color:#8a5a00}
.sheet tbody tr{opacity:0;transform:translateX(-12px)}
.go .sheet tbody tr{animation:rowin .5s ease forwards;animation-delay:calc(.7s + var(--i)*.3s)}
@keyframes rowin{to{opacity:1;transform:none}}
.sw{stroke-dasharray:1;stroke-dashoffset:1}.sl{opacity:0}
.go .sw{animation:draw 3s .9s cubic-bezier(.4,.1,.2,1) forwards}
.go .sl{animation:zin .8s ease forwards;animation-delay:var(--d,.5s)}
.dgw .zs.e{text-anchor:end}.v.qt{margin-top:14px}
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
  W(dir + '/index.html', HEAD('Marghiory · ' + c.t) + `\n<style>${CSS}</style></head><body><div id="st">${c.body}</div>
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
if(/[?&]end/.test(Q)){var z=document.createElement('style');z.textContent='*{transition:none!important;animation:none!important}.w,.k,.rf,.ref,.fh,.nt{opacity:1!important;transform:none!important;filter:none!important}.k:after,#st:before{transform:none!important}.rd,.bl{background-size:100% 2px!important}.im img{clip-path:none!important}.cv{stroke-dashoffset:0!important}.sw{stroke-dashoffset:0!important}.sl{opacity:1!important}.sheet tbody tr{opacity:1!important;transform:none!important}.zn,.zl{opacity:1!important}.nd,.ar{opacity:1!important;transform:none!important}.yt{clip-path:none!important;transform:none!important}.im:after{display:none}';document.head.appendChild(z);H.className='go'}
else if('IntersectionObserver' in window){new IntersectionObserver(function(e){if(e[0].isIntersecting)H.className='go'},{threshold:.15}).observe(st)}
else H.className='go';</script></body></html>`);
  console.log(dir);
}
