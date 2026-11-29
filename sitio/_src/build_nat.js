// Builds the Natali subpage pieces: na-titulo (hologram header) and na-1..na-7 (text, figures, video, references).
// Text = Natali's own wording (unchanged); only APA 7 / netiquette fixes and the figure/video sources were added.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const W = (p, s) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), s); };
const HEAD = (t) => `<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t} · Equipo Nexus</title>`;
const ATT = 'disablepictureinpicture disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback" tabindex="-1"';

// ---------- hologram header ----------
W('na-titulo/index.html', HEAD('Natali · Control interno') + `
<style>
/* 1000x430 stage scaled to fit; every edge fades out so the page's solid background image shows around it. ?end = final state */
*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%;overflow:hidden;background:transparent}
#st{position:absolute;left:0;top:0;width:1000px;height:430px;transform-origin:0 0;font-family:"Segoe UI Light","Segoe UI",Roboto,Arial,sans-serif;
 -webkit-mask-image:linear-gradient(90deg,transparent,#000 11%,#000 89%,transparent),linear-gradient(180deg,transparent,#000 12%,#000 88%,transparent);-webkit-mask-composite:source-in;
 mask-image:linear-gradient(90deg,transparent,#000 11%,#000 89%,transparent),linear-gradient(180deg,transparent,#000 12%,#000 88%,transparent);mask-composite:intersect}
video{position:absolute;inset:0;width:1000px;height:430px;object-fit:cover;pointer-events:none;transition:filter 1.6s ease,transform 1.6s ease}
video::-webkit-media-controls{display:none!important}
.blur video{filter:blur(4.5px) brightness(.72) saturate(1.15);transform:scale(1.03)}
.shade{position:absolute;left:0;bottom:0;width:100%;height:62%;background:linear-gradient(180deg,#0e1c2800,#0e1c28cc 70%);opacity:0;transition:opacity 1.6s}
.blur .shade{opacity:1}
/* projected hologram: title rises from a glowing base, scanlines + soft flicker */
.base{position:absolute;left:50%;bottom:40px;width:760px;height:46px;margin-left:-380px;border-radius:50%;background:radial-gradient(closest-side,#5fe3ff88,#5fe3ff22 60%,transparent);opacity:0;transform:scaleX(.2)}
.blur .base{animation:base 1.4s .9s cubic-bezier(.2,.8,.2,1) forwards}
@keyframes base{to{opacity:1;transform:none}}
.beam{position:absolute;left:50%;bottom:62px;width:700px;margin-left:-350px;height:170px;background:linear-gradient(0deg,#5fe3ff30,transparent);clip-path:polygon(8% 100%,92% 100%,100% 0,0 0);opacity:0}
.blur .beam{animation:beam 1.6s 1s ease forwards}
@keyframes beam{to{opacity:.55}}
.ti{position:absolute;left:60px;width:880px;bottom:74px;text-align:center;color:#dffaff;font-size:40px;line-height:1.14;font-weight:300;letter-spacing:.02em;text-wrap:balance;
 text-shadow:0 0 6px #5fe3ffcc,0 0 18px #2bbfe8aa,0 0 42px #1597c1;opacity:0;clip-path:inset(100% 0 0 0)}
.ti:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,#0e1c2833 0 2px,transparent 2px 4px);pointer-events:none}
.blur .ti{animation:rise 1.5s 1.2s cubic-bezier(.3,.7,.2,1) forwards,flick 4.5s 3s infinite}
@keyframes rise{0%{opacity:0;clip-path:inset(100% 0 0 0);transform:translateY(26px);filter:blur(5px)}60%{opacity:1;filter:blur(0)}100%{opacity:1;clip-path:inset(-20% -5% -20% -5%);transform:none}}
@keyframes flick{0%,92%,96%,100%{opacity:1}93%{opacity:.78}94%{opacity:1}95%{opacity:.86}}
.sweep{position:absolute;left:60px;width:880px;height:3px;bottom:74px;background:linear-gradient(90deg,transparent,#c9f6ff,transparent);box-shadow:0 0 14px #5fe3ff;opacity:0}
.blur .sweep{animation:sweep 1.6s 1.2s ease-in forwards}
@keyframes sweep{0%{opacity:1;bottom:74px}100%{opacity:0;bottom:170px}}
.fin .base,.fin .beam,.fin .ti,.fin .sweep{animation:none!important}.fin .base{opacity:1;transform:none}.fin .beam{opacity:.55}.fin .ti{opacity:1;clip-path:none}
.fin video,.fin .shade{transition:none}
</style></head><body><div id="st"><video ${ATT} muted loop playsinline preload="auto" poster="ill_holo.jpg" aria-label="Hologramas 3D de control interno: un sello de verificación rodeado de carpetas, documentos, gráfico, monitor y personas"><source src="ill_holo.mp4" type="video/mp4"></video>
<div class="shade"></div><div class="beam"></div><div class="base"></div><div class="sweep"></div>
<h1 class="ti">Control interno y confiabilidad de los registros de inventario</h1></div>
<script>var st=document.getElementById('st'),v=st.querySelector('video'),Q=location.search;
function fit(){var s=Math.min(innerWidth/1000,innerHeight/430);st.style.transform='translate('+(innerWidth-1000*s)/2+'px,'+(innerHeight-430*s)/2+'px) scale('+s+')'}fit();addEventListener('resize',fit);
function go(){st.classList.add('blur');}
if(/[?&]end/.test(Q)){st.classList.add('fin','blur')}
else if('IntersectionObserver' in window){var on=false;new IntersectionObserver(function(e){if(e[0].isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){});if(!on){on=true;setTimeout(go,2200)}}else v.pause()},{threshold:.3}).observe(st)}
else{v.play();setTimeout(go,2200)}</script></body></html>`);

// ---------- text pieces ----------
const R = (t) => `<b class="rd">${t}</b>`, B = (t) => `<b class="bl">${t}</b>`;
const REF = {
  rivero: 'Rivero Sánchez, J., Otoya Zelada, A. M., Evangelista Benites, G. D., Jiménez Chávez, P. M., & Luna Victoria Chávez, C. A. (2026). <i>Costos bajo control: Cómo reducir costos logísticos con una gestión inteligente de inventarios</i>. Religación Press. <a href="https://doi.org/10.46652/ReligacionPress.424" target="_blank" rel="noopener">https://doi.org/10.46652/ReligacionPress.424</a>',
  aniceto: 'Aniceto Gonzales, L. M. (2024). <i>El control interno y su incidencia en la gestión administrativa de las pequeñas empresas del Perú, sector comercio: Dinogas Estaciones y Servicios S.A.C., Chimbote – 2023</i> [Tesis de maestría, Universidad Católica Los Ángeles de Chimbote]. Repositorio Institucional ULADECH Católica. <a href="https://repositorio.uladech.edu.pe/handle/20.500.13032/38880" target="_blank" rel="noopener">https://repositorio.uladech.edu.pe/handle/20.500.13032/38880</a>',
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
  'na-5': { t: 'Referencias de Natali', body: `
<div class="k">Referencias de Natali</div>
${[REF.aniceto, REF.rivero].map((r) => `<p class="ref">${r}</p>`).join('\n')}` },
};
const CSS = `
*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%;overflow:hidden;background:#f6f3ee}
#st{position:absolute;left:0;top:0;width:1000px;transform-origin:0 0;background:#f6f3ee;color:#16222d;font-family:Georgia,"Times New Roman",serif;padding:34px 52px 38px;border-top:4px solid #0f2a4a}
.k{font:700 13px/1 Arial,Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#5b6b7a;margin:0 0 12px}
.k:not(:first-child){margin-top:22px}
.v{font-size:22px;line-height:1.62;text-align:left}
.v.au{margin-top:10px;font-size:20px}
.rd{color:#C62828;font-weight:700}.bl{color:#1565C0;font-weight:700}
.rf,.ref{font:15px/1.55 Arial,Helvetica,sans-serif;color:#33414f;padding-left:2em;text-indent:-2em;margin-top:16px;word-break:break-word}
.ref{font-size:17px;margin-top:0;margin-bottom:14px}
a{color:#0b4f9c}
.nt{font:15px/1.5 Arial,Helvetica,sans-serif;color:#33414f;margin-top:8px;word-break:break-word}
.figs{display:flex;gap:34px;align-items:flex-start}
figure{flex:none}.f1{width:290px}.f2{width:576px}
.fh b{display:block;font:700 17px Arial,sans-serif}.fh i{display:block;font-size:17px;margin:2px 0 10px;line-height:1.35}
figure img{display:block;width:100%;height:auto;border:1px solid #cdd5dc;border-radius:3px}
.vh b{display:block;font:700 17px Arial,sans-serif}.vh i{display:block;font-size:17px;margin:2px 0 12px}
.yt{position:relative;width:720px;height:405px;margin:0 auto 6px;border-radius:4px;overflow:hidden;background:#000}.yt iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.rise{opacity:0;transform:translateY(14px);transition:opacity .8s ease,transform .8s ease}.go .rise{opacity:1;transform:none}
`;
for (const [dir, c] of Object.entries(PAGES)) {
  W(dir + '/index.html', HEAD('Natali · ' + c.t) + `\n<style>${CSS}</style></head><body><div id="st" class="rise">${c.body}</div>
<script>var st=document.getElementById('st'),Q=location.search;
function fit(){var h=st.offsetHeight,s=Math.min(innerWidth/1000,innerHeight/h);st.style.transform=(st.classList.contains('d')?'':'')+'translate('+(innerWidth-1000*s)/2+'px,'+(innerHeight-h*s)/2+'px) scale('+s+')'}
fit();addEventListener('resize',fit);addEventListener('load',function(){fit();document.title='H='+st.offsetHeight});
if(/[?&]end/.test(Q)){document.documentElement.className='go';st.style.transition='none';st.style.opacity=1}
else if('IntersectionObserver' in window){new IntersectionObserver(function(e){if(e[0].isIntersecting)document.documentElement.className='go'},{threshold:.15}).observe(st)}
else document.documentElement.className='go';</script></body></html>`);
  console.log(dir);
}
for (const f of ['ill_holo.mp4', 'ill_holo.jpg']) { const s = path.join(__dirname, 'ill', f); if (fs.existsSync(s)) fs.copyFileSync(s, path.join(root, 'na-titulo', f)); }
