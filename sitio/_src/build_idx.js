// Builds the Contenido académico entry pieces: ca-titulo (animated title banner) and ca-1 / ca-2 (index paragraphs with a looping 3D render).
// Text = the team's own subtema titles (from the team guides); nothing else is written.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const W = (p, s) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), s); };
const HEAD = (t) => `<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t} · Equipo Nexus</title>`;
const FIT = (w, h) => `function fit(){var s=Math.min(innerWidth/${w},innerHeight/${h});st.style.transform='translate('+(innerWidth-${w}*s)/2+'px,'+(innerHeight-${h}*s)/2+'px) scale('+s+')'}fit();addEventListener('resize',fit);`;

// ---- banner: title with a sweeping shine, gold line and cardboard cubes turning slowly on each side (pure CSS 3D) ----
const cube = (sz, x, y, d, t) => `<div class="fl" style="left:${x}px;top:${y}px;--s:${sz}px;animation-delay:${-d}s"><div class="cu" style="animation-duration:${t}s;animation-delay:${-d}s">${['f', 'b', 'r', 'l', 'u', 'd'].map((k) => `<i class="${k}"></i>`).join('')}</div></div>`;
W('ca-titulo/index.html', HEAD('Contenido académico') + `
<style>
*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%;overflow:hidden;background:#0e1c28}
#st{position:absolute;left:0;top:0;width:1000px;height:220px;transform-origin:0 0;background:linear-gradient(180deg,#132b3d,#0e1c28 70%);perspective:700px;font-family:Georgia,"Times New Roman",serif}
h1{position:absolute;left:0;top:70px;width:1000px;text-align:center;font-size:58px;line-height:1.1;font-weight:700;letter-spacing:.01em;color:#fff;
 background:linear-gradient(100deg,#ecefe9 0,#ecefe9 38%,#f2b880 50%,#ecefe9 62%,#ecefe9 100%) 0 0/250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:shine 5s ease-in-out infinite}
@keyframes shine{0%{background-position:100% 0}60%,100%{background-position:-60% 0}}
.ln{position:absolute;left:50%;top:158px;height:4px;width:300px;margin-left:-150px;border-radius:2px;background:linear-gradient(90deg,transparent,#d2aa6a,transparent);animation:ln 5s ease-in-out infinite}
@keyframes ln{0%,100%{transform:scaleX(.35);opacity:.6}50%{transform:scaleX(1);opacity:1}}
.fl{position:absolute;width:var(--s);height:var(--s);animation:fl 5s ease-in-out infinite}
@keyframes fl{50%{transform:translateY(-14px)}}
.cu{position:absolute;inset:0;transform-style:preserve-3d;animation:sp 14s linear infinite}
@keyframes sp{from{transform:rotateX(-22deg) rotateY(0)}to{transform:rotateX(-22deg) rotateY(360deg)}}
.cu i{position:absolute;inset:0;border:1.5px solid #8a5222;backface-visibility:hidden;background:repeating-linear-gradient(0deg,#0000 0 5px,#0000001a 5px 6px),#e08a4a}
.cu .f{transform:translateZ(calc(var(--s)/2))}.cu .b{transform:rotateY(180deg) translateZ(calc(var(--s)/2));background-color:#c4743c}
.cu .r{transform:rotateY(90deg) translateZ(calc(var(--s)/2));background-color:#cf7d41}.cu .l{transform:rotateY(-90deg) translateZ(calc(var(--s)/2));background-color:#cf7d41}
.cu .u{transform:rotateX(90deg) translateZ(calc(var(--s)/2));background-color:#f2a56a}.cu .d{transform:rotateX(-90deg) translateZ(calc(var(--s)/2));background-color:#b0642f}
.cu .f:after,.cu .u:after{content:"";position:absolute;left:41%;width:18%;top:0;bottom:0;background:#efd3a0aa}
</style></head><body><div id="st"><h1>Contenido académico</h1><div class="ln"></div>
${cube(54, 48, 52, 0, 14)}${cube(34, 122, 124, 1.6, 11)}${cube(24, 30, 146, 3, 9)}${cube(54, 898, 52, 2, 13)}${cube(34, 844, 124, 0.6, 10)}${cube(24, 946, 146, 3.6, 8)}
</div><script>var st=document.getElementById('st');${FIT(1000, 220)}</script></body></html>`);

// ---- index paragraphs ----
const IDX = {
  'ca-1': { v: 'ill_idxA', label: 'Una caja salta entre los subtemas 1 y 2', items: [['Subtema 1 · Natali', 'Control interno y confiabilidad de los registros de inventario.'], ['Subtema 2 · Franluis', 'Herramientas digitales aplicadas a la gestión de inventarios (software, nube, RFID y hojas de cálculo)']] },
  'ca-2': { v: 'ill_idxB', label: 'Una caja salta entre los subtemas 3 y 4', items: [['Subtema 3 · Fabio', 'Clasificación ABC y control de existencias para reducir costos logísticos.'], ['Subtema 4 · Marghiory', 'Primeros pasos digitales para una mype: hojas de cálculo compartidas y niveles mínimos y máximos']] },
};
const ATT = 'disablepictureinpicture disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback" tabindex="-1"';
for (const [dir, c] of Object.entries(IDX)) {
  let n = 0;
  const words = (s, cls) => s.split(' ').map((w) => `<span class="w${cls ? ' ' + cls : ''}" style="--i:${n++}">${w}</span>`).join(' ');
  const text = c.items.map(([a, b]) => `${words(a, 'nm')} ${words(b)}`).join(' ');
  W(dir + '/index.html', HEAD('Contenido académico · índice') + `
<style>
*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%;overflow:hidden;background:#0e1c28}
#st{position:absolute;left:0;top:0;width:1000px;height:240px;transform-origin:0 0;background:#0e1c28;font-family:Georgia,"Times New Roman",serif;color:#ecefe9}
#st:before{content:"";position:absolute;left:0;top:0;width:100%;height:3px;background:linear-gradient(90deg,#e8895a,#d2aa6a,transparent)}
video{position:absolute;left:14px;top:8px;width:300px;height:225px;pointer-events:none;object-fit:cover;
 -webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent),linear-gradient(180deg,transparent,#000 6%,#000 94%,transparent);-webkit-mask-composite:source-in;
 mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent),linear-gradient(180deg,transparent,#000 6%,#000 94%,transparent);mask-composite:intersect}
p{position:absolute;left:336px;top:0;width:640px;height:240px;display:flex;align-items:center;font-size:19px;line-height:1.55}
p>span.t{display:block}
.w{display:inline-block;opacity:0;filter:blur(4px);transform:translateY(8px)}
.go .w{animation:ink .7s cubic-bezier(.2,.7,.2,1) forwards;animation-delay:calc(var(--i)*40ms)}
@keyframes ink{to{opacity:1;filter:blur(0);transform:none}}
.nm{color:#d2aa6a;font-weight:700}
.fin .w{opacity:1;filter:none;transform:none;animation:none!important}
</style></head><body><div id="st"><video ${ATT} muted loop playsinline preload="auto" poster="${c.v}.jpg" aria-label="${c.label}"><source src="${c.v}.mp4" type="video/mp4"></video>
<p><span class="t">${text}</span></p></div>
<script>var st=document.getElementById('st'),v=st.querySelector('video'),Q=location.search;${FIT(1000, 240)}
if(/[?&]end/.test(Q))st.className='fin';
else if('IntersectionObserver' in window){new IntersectionObserver(function(e){if(e[0].isIntersecting){st.className='go';var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()},{threshold:.3}).observe(st)}
else{st.className='go';v.play()}</script></body></html>`);
  for (const ext of ['mp4', 'jpg']) { const s = path.join(__dirname, 'ill', c.v + '.' + ext); if (fs.existsSync(s)) fs.copyFileSync(s, path.join(root, dir, c.v + '.' + ext)); }
  console.log(dir);
}
