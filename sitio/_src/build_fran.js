// Builds the Franluis subpage pieces: na-titulo (hologram header) and na-1..na-7 (text, figures, video, references).
// Text = Natali's own wording (unchanged); only APA 7 / netiquette fixes and the figure/video sources were added.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const W = (p, s) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), s); };
const HEAD = (t) => `<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t} · Equipo Nexus</title>`;
const ATT = 'disablepictureinpicture disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback" tabindex="-1"';

// ---------- hologram header (own 3D background, soft faded edges, every letter animated on its own) ----------
W('fr-titulo/index.html', HEAD('Franluis · Herramientas digitales') + `
<style>
*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%;overflow:hidden;background:transparent}
#st{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:"Segoe UI Semibold","Segoe UI",Roboto,Arial,sans-serif;
 -webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent),linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent);-webkit-mask-composite:source-in;
 mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent),linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent);mask-composite:intersect}
video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;transition:filter 1.4s ease,transform 1.4s ease}
video::-webkit-media-controls{display:none!important}
.blur video{filter:blur(3.5px) brightness(.6) saturate(1.15);transform:scale(1.03)}
.shade{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 52%,#0e1c2877,#0e1c28cc 92%);opacity:0;transition:opacity 1.4s}
.blur .shade{opacity:1}
h1{position:relative;font-weight:700;color:#eafcff;text-align:center;line-height:1.12;letter-spacing:.02em;white-space:nowrap}
.l{display:block}.l.s{font-size:.4em;font-weight:600;letter-spacing:.12em;margin-top:.35em;color:#bff3ff}
.ch{display:inline-block;opacity:0;white-space:pre;text-shadow:0 0 3px #fff,0 0 10px #8aeaff,0 0 22px #2fc6f2,0 0 46px #1597c1;will-change:transform,opacity,filter}
.go .ch{animation:mat .95s cubic-bezier(.2,.8,.2,1) forwards,idle var(--t) ease-in-out infinite;animation-delay:var(--d),calc(var(--d) + 1.1s)}
@keyframes mat{0%{opacity:0;filter:blur(12px) brightness(3);transform:translateY(.45em) scaleY(1.7) skewX(-14deg)}
 30%{opacity:.95;filter:blur(3px) brightness(2.2);transform:translateY(-.06em) scaleY(1.1) skewX(5deg)}
 42%{opacity:.25;filter:blur(0) brightness(1)}52%{opacity:1;filter:brightness(1.8)}64%{opacity:.5}78%{opacity:1;filter:brightness(1.3)}
 100%{opacity:1;filter:none;transform:none}}
@keyframes idle{0%,100%{opacity:1;filter:brightness(1);transform:translateY(0)}
 35%{opacity:1;filter:brightness(1.35) drop-shadow(0 0 8px #5fe3ff);transform:translateY(-.025em)}
 70%{opacity:.88;filter:brightness(.92);transform:translateY(.015em)}}
.fin .ch{animation:none!important;opacity:1}.fin video,.fin .shade{transition:none}
</style></head><body><div id="st"><video ${ATT} muted loop playsinline preload="auto" poster="ill_holoB.jpg" aria-label="Hologramas 3D de herramientas digitales: una nube con señales RFID rodeada de hoja de cálculo, chip, código de barras, escáner y gráfico"><source src="ill_holoB.mp4" type="video/mp4"></video>
<div class="shade"></div><h1 aria-label="Herramientas digitales aplicadas a la gestión de inventarios (software, nube, RFID y hojas de cálculo)"><span class="l">Herramientas digitales aplicadas</span><span class="l">a la gestión de inventarios</span><span class="l s">software · nube · RFID · hojas de cálculo</span></h1></div>
<script>var st=document.getElementById('st'),v=st.querySelector('video'),h=st.querySelector('h1'),Q=location.search,seed=5,n=0;
function rnd(){seed=(seed*9301+49297)%233280;return seed/233280}
h.querySelectorAll('.l').forEach(function(l){var t=l.textContent;l.textContent='';l.setAttribute('aria-hidden','true');
 t.split('').forEach(function(c){var s=document.createElement('span');s.className='ch';s.textContent=c;
  s.style.setProperty('--d',(1.5+n*0.045+rnd()*0.35).toFixed(2)+'s');s.style.setProperty('--t',(2.8+rnd()*2.6).toFixed(2)+'s');n++;l.appendChild(s)})});
function fitT(){var W=innerWidth*.8,H=innerHeight*.7,lo=10,hi=260,m;
 while(hi-lo>1){m=(lo+hi)/2;h.style.fontSize=m+'px';if(h.scrollWidth<=W&&h.offsetHeight<=H)lo=m;else hi=m}h.style.fontSize=lo+'px'}
fitT();addEventListener('resize',fitT);addEventListener('load',fitT);
function go(){st.classList.add('blur');document.documentElement.className='go'}
if(/[?&]end/.test(Q)){st.classList.add('blur');document.documentElement.className='fin'}
else if('IntersectionObserver' in window){var on=false;new IntersectionObserver(function(e){if(e[0].isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){});if(!on){on=true;setTimeout(go,900)}}else v.pause()},{threshold:.3}).observe(st)}
else{v.play();setTimeout(go,900)}</script></body></html>`);

// ---------- text pieces ----------
const R = (t) => `<b class="rd">${t}</b>`, B = (t) => `<b class="bl">${t}</b>`;
const REF = {
  agencia: 'Agencia Peruana de Noticias. (5 de julio de 2025). <i>Fiestas Patrias: ¿Tienes una mype? Aquí 4 consejos para elevar tus ventas</i>. Agencia Andina. <a href="https://andina.pe/agencia/noticia-fiestas-patrias-tienes-una-mype-aqui-4-consejos-para-elevar-tus-ventas-1036186.aspx" target="_blank" rel="noopener">https://andina.pe/agencia/noticia-fiestas-patrias-tienes-una-mype-aqui-4-consejos-para-elevar-tus-ventas-1036186.aspx</a>',
  gs1: 'GS1 Mexico. (10 de julio de 2024). <i>Automatización de inventarios en procesos intra-logísticos de almacenes con tecnología RFID</i> [Video]. YouTube. <a href="https://www.youtube.com/watch?v=8JeQ_F9E7PY" target="_blank" rel="noopener">https://www.youtube.com/watch?v=8JeQ_F9E7PY</a>',
  meic: 'MEIC CR. (24 de noviembre de 2025). <i>Charla virtual “Inventario inteligente cómo eliminar el sobre “stock” y evitar los faltantes de prod</i> [Video]. YouTube. <a href="https://www.youtube.com/watch?v=ZW34CKNnG9Y" target="_blank" rel="noopener">https://www.youtube.com/watch?v=ZW34CKNnG9Y</a>',
  rolon: 'Rolón Ramírez, D. A. (2024). Transformación tecnológica en el modelo de gestión de inventarios en las mipymes, revisión bibliográfica. <i>Ciencia Latina Revista Científica Multidisciplinar, 8</i>(1), 3551–3566. <a href="https://doi.org/10.37811/cl_rcm.v8i1.9701" target="_blank" rel="noopener">https://doi.org/10.37811/cl_rcm.v8i1.9701</a>',
  sdepares: 'Sdepares. (29 de agosto de 2014). <i>Capas Software Trazabilidad</i> [Diagrama]. Wikimedia Commons. <a href="https://commons.wikimedia.org/wiki/File:Capas_Software_Trazabilidad.png" target="_blank" rel="noopener">https://commons.wikimedia.org/wiki/File:Capas_Software_Trazabilidad.png</a>',
  anon: 'Anonymous Agent. (16 de abril de 2021). <i>13.56MHz RFID tags</i> [Fotografía]. Wikimedia Commons. <a href="https://commons.wikimedia.org/wiki/File:13.56MHz_RFID_tags.jpg" target="_blank" rel="noopener">https://commons.wikimedia.org/wiki/File:13.56MHz_RFID_tags.jpg</a>',
};
const PAGES = {
  'fr-1': { t: 'Subtema e introducción', body: `
<div class="k">Subtema</div><p class="v">Herramientas digitales aplicadas a la gestión de inventarios (software, nube, RFID y hojas de cálculo)</p>
<p class="v au"><b>Autor:</b> León Sovero, Franluis Eduardo</p>
<div class="k">Introducción</div><p class="v">La transición hacia un sistema de inventario digital no es un salto único, sino un proceso que se desarrolla por etapas. En un extremo se encuentran los registros tradicionales y las hojas de cálculo; en el otro, los sistemas basados en la nube que se actualizan automáticamente mediante lectores de códigos de barras o etiquetas RFID. Para una pequeña o mediana empresa (pyme), la cuestión fundamental no es necesariamente qué herramienta es la más avanzada, sino cuál resulta sostenible en función del presupuesto, el personal y el volumen de ventas de la compañía.</p>` },
  'fr-2': { t: 'Cita directa', body: `
<div class="k">Cita directa</div><p class="v">Las herramientas digitales han transformado la forma en que las pequeñas empresas gestionan sus registros. Tras examinar documentos de la última década, ${R('Rolón Ramírez (2024)')} concluyó:</p>
<blockquote class="bq">${B('En base a la revisión bibliográfica realizada, es posible sostener que la influencia de la innovación tecnológica en la gestión de inventarios de las Micro, Pequeñas y Medianas Empresas ha ejercido un impacto profundo y transformador durante la última década, puesto que, la adopción de recursos digitales, que incluye sistemas de software especializados, tecnología RFID, el uso de la nube, la automatización de almacenes, la inteligencia artificial y la implementación de sensores IoT, ha reformulado completamente la forma en que estas empresas abordan la gestión de sus existencias.')} ${R('(p.&nbsp;3562)')}</blockquote>
<p class="v">La gestión eficiente de inventarios busca ${B('“lograr mejorar lo que es la disponibilidad de un producto sin generar básicamente excesos de inventario”')} ${R('(MEIC CR, 2025, 3:33)')}.</p>
<p class="rf"><b>Referencia:</b> ${REF.rolon}</p>
<p class="rf"><b>Referencia:</b> ${REF.meic}</p>` },
  'fr-3': { t: 'Cita parafraseada', body: `
<div class="k">Cita parafraseada</div><p class="v">Para una micro o pequeña empresa (MYPE) en el Perú, no es necesario adquirir un sistema costoso para realizar la transición hacia operaciones digitales. Según la ${R('Agencia Peruana de Noticias (2025)')}, existen herramientas disponibles para gestionar eficazmente tareas como el control de inventarios y ventas, la emisión de documentos electrónicos, la creación de campañas promocionales y las ventas en línea. Asimismo, es recomendable integrar estas herramientas con métodos de pago digitales, lo cual agiliza las operaciones y genera confianza en los clientes ${R('(párr.&nbsp;8–9)')}.</p>
<p class="rf"><b>Referencia:</b> ${REF.agencia}</p>` },
  'fr-4': { t: 'Análisis o reflexión', body: `
<div class="k">Análisis o reflexión</div><p class="v">Rolón Ramírez explicó el potencial de tecnologías como la RFID, el IoT y la inteligencia artificial, las cuales suponen un cambio sustancial respecto al punto de partida de la mayoría de las micro y pequeñas empresas (MYPE). Entre ambos extremos existe una brecha en términos de costos y curva de aprendizaje; esta brecha no puede salvarse simplemente adquiriendo tecnología, sino mediante una adopción por etapas: primero organizando los datos, luego compartiéndolos a través de la nube y, una vez que la escala lo justifique, automatizando la captura de datos. Una herramienta que sus usuarios no comprenden no eliminará los errores; simplemente los trasladará a otro lugar.</p>` },
  'fr-6': { t: 'Figura 1', body: `
<div class="k">Imágenes</div>
<figure class="fg fw"><div class="fh"><b>Figura 1</b><i>Capas de un software de trazabilidad que recibe datos del mundo físico con RFID y con códigos de barras</i></div><div class="im"><img src="fig1.png" alt="Diagrama de capas: el mundo físico con productos alimenta, mediante RFID y código de barras, al software de trazabilidad, que se comunica con la gestión de la empresa y la base de datos" width="600" height="509"></div><p class="nt"><i>Nota.</i> Tomado de Sdepares (2014), <i>Capas Software Trazabilidad</i> [Diagrama], Wikimedia Commons, licencia <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener">CC BY-SA 4.0</a>, <a href="https://commons.wikimedia.org/wiki/File:Capas_Software_Trazabilidad.png" target="_blank" rel="noopener">https://commons.wikimedia.org/wiki/File:Capas_Software_Trazabilidad.png</a></p></figure>` },
  'fr-7': { t: 'Figura 2', body: `
<div class="k">Imágenes</div>
<figure class="fg fw"><div class="fh"><b>Figura 2</b><i>Etiquetas RFID de 13,56 MHz en formato de tarjeta y de llavero</i></div><div class="im"><img src="fig2.jpg" alt="Dos tarjetas blancas y tres llaveros azules, todos con chip RFID, sobre una mesa gris" width="800" height="600"></div><p class="nt"><i>Nota.</i> Tomado de Anonymous Agent (2021), <i>13.56MHz RFID tags</i> [Fotografía], Wikimedia Commons, licencia <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener">CC BY-SA 4.0</a>, <a href="https://commons.wikimedia.org/wiki/File:13.56MHz_RFID_tags.jpg" target="_blank" rel="noopener">https://commons.wikimedia.org/wiki/File:13.56MHz_RFID_tags.jpg</a></p></figure>` },
  'fr-8': { t: 'Video', body: `
<div class="k">Video</div>
<figure class="fg vd"><div class="fh"><b>Video</b><i>Automatización de inventarios en procesos intra-logísticos de almacenes con tecnología RFID</i></div><div class="yt"><iframe src="https://www.youtube.com/embed/8JeQ_F9E7PY?rel=0" title="Automatización de inventarios en procesos intra-logísticos de almacenes con tecnología RFID" allow="accelerometer; encrypted-media; gyroscope; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe></div><p class="nt"><i>Nota.</i> GS1 Mexico. (10 de julio de 2024). <i>Automatización de inventarios en procesos intra-logísticos de almacenes con tecnología RFID</i> [Video]. YouTube. <a href="https://www.youtube.com/watch?v=8JeQ_F9E7PY" target="_blank" rel="noopener">https://www.youtube.com/watch?v=8JeQ_F9E7PY</a></p></figure>` },
  'fr-5': { t: 'Referencias de Franluis', body: `
<div class="k">Referencias de Franluis</div>
${[REF.anon, REF.agencia, REF.gs1, REF.meic, REF.rolon, REF.sdepares].sort((a, b) => a.localeCompare(b, 'es')).map((r) => `<p class="ref">${r}</p>`).join('\n')}` },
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
  W(dir + '/index.html', HEAD('Franluis · ' + c.t) + `\n<style>${CSS}</style></head><body><div id="st">${c.body}</div>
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
if(/[?&]end/.test(Q)){var z=document.createElement('style');z.textContent='*{transition:none!important;animation:none!important}.w,.k,.rf,.ref,.fh,.nt{opacity:1!important;transform:none!important;filter:none!important}.k:after,#st:before{transform:none!important}.rd,.bl{background-size:100% 2px!important}.im img{clip-path:none!important}.nd,.ar{opacity:1!important;transform:none!important}.yt{clip-path:none!important;transform:none!important}.im:after{display:none}';document.head.appendChild(z);H.className='go'}
else if('IntersectionObserver' in window){new IntersectionObserver(function(e){if(e[0].isIntersecting)H.className='go'},{threshold:.15}).observe(st)}
else H.className='go';</script></body></html>`);
  console.log(dir);
}
for (const f of ['ill_holoB.mp4', 'ill_holoB.jpg']) { const sp = path.join(__dirname, 'ill', f); if (fs.existsSync(sp)) fs.copyFileSync(sp, path.join(root, 'fr-titulo', f)); }
for (const [f, d] of [['fig_f1.png', 'fr-6/fig1.png'], ['fig_f2.jpg', 'fr-7/fig2.jpg']]) { const sp = path.join('E:/tmp_ill/nat', f); if (fs.existsSync(sp)) fs.copyFileSync(sp, path.join(root, d)); }
