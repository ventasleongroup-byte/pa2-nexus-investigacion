const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const W = (p, s) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), s); };
const HEAD = (t) => `<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t} · Equipo Nexus</title>`;
const C = ['#4fc3f7', '#ffd54f', '#81c784', '#ff8a65'];
// ---------- title ----------
const tl = 'Conclusiones'.split('').map((c, i) => `<span class="ch" style="--i:${i}">${c}</span>`).join('');
const corners = [[0, 0], [1000, 0], [0, 300], [1000, 300]];
const tgt = [500, 248];
const rays = corners.map(([x, y], i) => `<path class="ry" style="--i:${i}" pathLength="1" d="M${x} ${y} Q${(x + tgt[0]) / 2} ${i < 2 ? y + 20 : y - 20} ${tgt[0]} ${tgt[1]}" stroke="${C[i]}"/>`).join('');
W('cn-titulo/index.html', HEAD('Conclusiones') + `<style>
*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%;overflow:hidden;background:#24272b}
#st{position:absolute;left:0;top:0;width:1000px;height:300px;transform-origin:0 0;background:radial-gradient(ellipse at 50% 55%,#353a3f,#1d2023 78%);overflow:hidden;font-family:Roboto,"Segoe UI",Arial,sans-serif}
svg{position:absolute;inset:0;width:1000px;height:300px}
.ry{fill:none;stroke-width:2;stroke-dasharray:1;stroke-dashoffset:1;opacity:.6}.go .ry{animation:dr 1.8s calc(.2s + var(--i)*.2s) cubic-bezier(.4,.1,.2,1) forwards}
.cr{fill:#ffffff10;stroke:#fff;stroke-width:2;opacity:0}.go .cr{animation:fi .6s 2.1s forwards}
.ck{fill:none;stroke:#fff;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1}.go .ck{animation:dr .7s 2.5s ease forwards}
.sh{fill:#fff;opacity:.035}
@keyframes dr{to{stroke-dashoffset:0}}@keyframes fi{to{opacity:1}}
h1{position:absolute;left:0;right:0;top:48px;text-align:center;font-weight:300;font-size:110px;line-height:130px;color:#fff;overflow:hidden}
.ch{display:inline-block;transform:translateY(130%)}.go .ch{animation:up .8s calc(1s + var(--i)*.06s) cubic-bezier(.2,.8,.2,1) forwards}
@keyframes up{to{transform:none}}
</style></head><body><div id="st"><svg viewBox="0 0 1000 300" aria-hidden="true"><path class="sh" d="M0 300 L260 0 L420 0 L160 300Z"/><path class="sh" d="M1000 0 L760 300 L620 300 L860 0Z"/>${rays}<circle class="cr" cx="500" cy="262" r="22"/><path class="ck" pathLength="1" d="M490 262 L497 270 L511 254"/></svg><h1 aria-label="Conclusiones">${tl}</h1></div>
<script>var st=document.getElementById('st'),H=document.documentElement;
function fit(){var s=Math.min(innerWidth/1000,innerHeight/300);st.style.transform='translate('+(innerWidth-1000*s)/2+'px,'+(innerHeight-300*s)/2+'px) scale('+s+')'}
fit();addEventListener('resize',fit);
if(/[?&]end/.test(location.search)){var z=document.createElement('style');z.textContent='*{animation:none!important}.ch{transform:none!important}.ry,.ck{stroke-dashoffset:0!important}.cr{opacity:1!important}';document.head.appendChild(z)}else H.className='go';</script></body></html>`);
// ---------- paragraphs ----------
const P = {
  nat: { n: 'Natali', full: 'Natali Daniela Lazo Llamoca', ac: C[0], bg: 'radial-gradient(circle at 92% 20%,#ffffff1c 0 90px,transparent 91px),linear-gradient(135deg,#0f2a4a,#2a6f9e)',
    t: 'Natali Daniela Lazo Llamoca, estudiante de Contabilidad, concluye que el control interno es la condición para que los registros de inventario de una MYPE sean confiables. En los casos revisados, su ausencia produjo saldos que no reflejaban la realidad y decisiones basadas en datos erróneos. Por ello, antes de adoptar herramientas digitales, las MYPES deben establecer controles básicos que permitan contrastar los registros con el inventario físico.' },
  fran: { n: 'Franluis', full: 'Franluis León Sovero', ac: C[1], bg: 'repeating-linear-gradient(135deg,#ffffff0f 0 2px,transparent 2px 26px),linear-gradient(135deg,#3a1f5c,#8a5bb0)',
    t: 'Franluis León Sovero concluye que la gestión de inventarios en las MYPES mejora cuando las herramientas digitales, como el software de gestión, la nube, la identificación por radiofrecuencia (RFID) y las hojas de cálculo, se eligen según el tamaño y las necesidades del negocio. Estas herramientas reducen los errores del registro manual y permiten consultar las existencias en tiempo real. Por ello, antes de invertir, la MYPE debe definir qué necesita controlar y empezar por la solución más sencilla.' },
  fab: { n: 'Fabio', full: 'Fabio Vasquez Segura', ac: C[2], bg: 'radial-gradient(#ffffff1a 1.5px,transparent 2px) 0 0/22px 22px,linear-gradient(135deg,#5a1f2a,#c0586a)',
    t: 'Fabio Vasquez Segura concluye que ordenar el inventario con la clasificación ABC permite a las MYPES concentrar el control en los pocos artículos que representan la mayor parte del valor. Al revisar con más frecuencia estos artículos y con menos rigor los de menor valor, se reducen el capital inmovilizado, el exceso de existencias y los costos de almacenamiento. Por ello, la MYPE debe clasificar sus existencias antes de decidir cuánto y cuándo reponer.' },
  mar: { n: 'Marghiory', full: 'Marghiory Maricielo Villegas Márquez', ac: C[3], bg: 'linear-gradient(#ffffff12 1px,transparent 1px) 0 0/100% 34px,linear-gradient(90deg,#ffffff12 1px,transparent 1px) 0 0/34px 100%,linear-gradient(135deg,#12433f,#44a08d)',
    t: 'Marghiory Maricielo Villegas Márquez concluye que una MYPE puede iniciar la digitalización de su inventario con herramientas accesibles, como las hojas de cálculo compartidas, que permiten a todo el equipo registrar y consultar las existencias. Definir niveles mínimos y máximos por producto ayuda a decidir cuándo reponer y a evitar tanto el desabastecimiento como el exceso. Por ello, empezar con procesos simples y ordenados es más viable que adoptar sistemas complejos.' },
};
const CSS = `*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%;overflow:hidden;background:#f6f3ee}
#st{position:absolute;left:0;top:0;width:1000px;transform-origin:0 0;padding:14px 20px;background:#f6f3ee}
.pn{position:relative;border-radius:10px;padding:34px 48px 38px;color:#fff;font-family:Georgia,"Times New Roman",serif;box-shadow:0 10px 28px #0f2a4a38;overflow:hidden;opacity:0;transform:translateY(16px);transition:opacity .8s,transform .8s cubic-bezier(.2,.7,.2,1)}
.go .pn{opacity:1;transform:none}
.pn:before{content:"";position:absolute;left:0;top:0;bottom:0;width:7px;background:var(--ac);transform:scaleY(0);transform-origin:0 0;transition:transform 1s .5s}.go .pn:before{transform:none}
.nm{font:700 13px Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--ac);margin-bottom:14px}
p{font-size:22px;line-height:1.62;text-align:left}
.w{display:inline-block;opacity:0;transform:translateY(8px)}.go .w{animation:ink .5s cubic-bezier(.2,.7,.2,1) forwards;animation-delay:calc(.6s + var(--i)*.035s)}
@keyframes ink{to{opacity:1;transform:none}}`;
for (const [k, m] of Object.entries(P)) {
  W('cn-' + k + '/index.html', HEAD('Conclusiones · ' + m.n) + `<style>${CSS}</style></head><body><div id="st"><div class="pn" style="background:${m.bg};--ac:${m.ac}"><div class="nm">${m.full}</div><p>${m.t.split(' ').map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(' ')}</p></div></div>
<script>var st=document.getElementById('st'),H=document.documentElement;
function fit(){var h=st.offsetHeight,s=Math.min(innerWidth/1000,innerHeight/h);st.style.transform='translate('+(innerWidth-1000*s)/2+'px,'+(innerHeight-h*s)/2+'px) scale('+s+')'}
fit();addEventListener('resize',fit);addEventListener('load',function(){fit();document.title='H='+st.offsetHeight});
if(/[?&]end/.test(location.search)){var z=document.createElement('style');z.textContent='*{transition:none!important;animation:none!important}.pn,.w{opacity:1!important;transform:none!important}.pn:before{transform:none!important}';document.head.appendChild(z);H.className='go'}else if('IntersectionObserver' in window){new IntersectionObserver(function(e){if(e[0].isIntersecting)H.className='go'},{threshold:.1}).observe(st)}else H.className='go';</script></body></html>`);
}
