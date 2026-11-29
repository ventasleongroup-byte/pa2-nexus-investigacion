// "Autoría": title (rendered 3D loop behind per-letter 3D flip) + one profile piece per member (photo, data, links, rendered 3D loop, Symbaloo webmix).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const SRC = 'E:/tmp_ill/col', ILL = path.join(__dirname, 'ill');
const W = (p, s) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), s); };
const cp = (from, d) => { fs.mkdirSync(path.dirname(path.join(root, d)), { recursive: true }); if (fs.existsSync(from)) fs.copyFileSync(from, path.join(root, d)); else console.log('missing', from); };
const HEAD = (t) => `<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t} · Equipo Nexus</title>`;

// ---------- title ----------
const word = 'Autoría'.split('').map((c, i) => `<span class="ch" style="--i:${i}">${c}</span>`).join('');
W('au-titulo/index.html', HEAD('Autoría') + `<style>
*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%;overflow:hidden;background:#24272b}
#st{position:absolute;left:0;top:0;width:1000px;height:420px;transform-origin:0 0;background:radial-gradient(ellipse at 50% 70%,#34383d,#1d2023 78%);overflow:hidden;font-family:Roboto,"Segoe UI",Arial,sans-serif}
video{position:absolute;left:0;top:60px;width:1000px;height:360px;object-fit:cover;-webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(transparent,#000 12%,#000 88%,transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(transparent,#000 12%,#000 88%,transparent);mask-composite:intersect;opacity:0;transition:opacity 1.2s .3s}
.go video{opacity:1}
h1{position:absolute;left:0;right:0;top:14px;text-align:center;font-weight:300;font-size:118px;line-height:130px;color:#fff;perspective:900px;text-shadow:0 6px 24px #0008}
.ch{display:inline-block;opacity:0;transform:rotateX(-100deg) translateY(30px);transform-origin:50% 100%}
.go .ch{animation:flip .9s calc(.5s + var(--i)*.09s) cubic-bezier(.2,.8,.2,1) forwards}
@keyframes flip{to{opacity:1;transform:none}}
</style></head><body><div id="st"><video src="aut.mp4" poster="aut.jpg" autoplay muted loop playsinline></video><h1 aria-label="Autoría">${word}</h1></div>
<script>var st=document.getElementById('st'),H=document.documentElement;
function fit(){var s=Math.min(innerWidth/1000,innerHeight/420);st.style.transform='translate('+(innerWidth-1000*s)/2+'px,'+(innerHeight-420*s)/2+'px) scale('+s+')'}
fit();addEventListener('resize',fit);
if(/[?&]end/.test(location.search)){var z=document.createElement('style');z.textContent='*{animation:none!important;transition:none!important}.ch{opacity:1!important;transform:none!important}video{opacity:1!important}';document.head.appendChild(z)}else H.className='go';</script></body></html>`);
cp(path.join(ILL, 'aut.mp4'), 'au-titulo/aut.mp4'); cp(path.join(ILL, 'aut.jpg'), 'au-titulo/aut.jpg');

// ---------- members ----------
const MEM = {
  nat: { dir: 'au-nat', name: 'Lazo Llamoca, Natali Daniela', career: 'Contabilidad y Finanzas', born: 'Arequipa, Perú', ac: '#4fc3f7', ac2: '#2a6f9e', ini: 'N',
    photo: 'nat_foto.jpg', vid: 'nat',
    drive: 'https://drive.google.com/drive/folders/1C0XIr_RL7akCILZn1kRU1Mu1hkCHqRSg?usp=sharing',
    webmix: 'https://www.symbaloo.com/shared/AAAABR_pzssAA41_0yjvtQ==', webmixImg: 'webmix.jpg' },
  fran: { dir: 'au-fran', name: 'León Sovero, Franluis Eduardo', career: 'Ingeniería de Sistemas', born: 'Jauja, Junín, Perú', ac: '#ffd54f', ac2: '#8a5bb0', ini: 'F',
    photo: 'fran_foto.jpg', vid: 'fran', drive: null,
    webmix: 'https://www.symbaloo.com/shared/AAAABcrgThUAA41_0yiqcw==', webmixImg: 'fran_webmix.jpg' },
  fab: { dir: 'au-fab', name: 'Vasquez Segura, Fabio', career: 'Ingeniería Industrial', born: null, ac: '#81c784', ac2: '#5a1f2a', ini: 'F',
    photo: 'fab_foto.png', vid: 'fab', drive: null, webmix: null, webmixImg: null },
  mar: { dir: 'au-mar', name: 'Villegas Márquez, Marghiory Maricielo', career: 'Administración y Gestión del Talento Humano', born: 'Ahuac, Chupaca, Perú', ac: '#ff8a65', ac2: '#2c8b7a', ini: 'M',
    photo: 'mar_foto.jpg', vid: 'mar', drive: null,
    webmix: 'https://www.symbaloo.com/shared/AAAACCgwOB0AA42AhbHJQg==', webmixImg: 'mar_webmix.jpg' },
};
const CSS = `
*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%;overflow:hidden;background:#0e1c28}
#st{position:absolute;left:0;top:0;width:1000px;transform-origin:0 0;overflow:hidden;color:#fff;font-family:Georgia,"Times New Roman",serif;padding:40px 48px 40px;background:linear-gradient(135deg,#0e1c28,var(--a2) 220%)}
.orb{position:absolute;border-radius:50%;filter:blur(50px);opacity:.3;animation:drift 14s ease-in-out infinite alternate}
.o1{width:340px;height:340px;left:-100px;top:-80px;background:var(--ac)}.o2{width:300px;height:300px;right:-80px;bottom:-90px;background:var(--ac)}
@keyframes drift{to{transform:translate(50px,34px) scale(1.15)}}
.gr{position:absolute;inset:0;background:linear-gradient(#ffffff09 1px,transparent 1px) 0 0/100% 40px,linear-gradient(90deg,#ffffff09 1px,transparent 1px) 0 0/40px 100%}
.top{position:relative;display:flex;align-items:center;gap:34px}
.ph{width:250px;flex:none;perspective:900px}
.pf{position:relative;width:250px;height:250px;border-radius:14px;padding:5px;background:linear-gradient(135deg,var(--ac),var(--a2));box-shadow:0 20px 44px #0009,0 0 40px color-mix(in srgb,var(--ac) 40%,transparent);opacity:0;transform:rotateY(-80deg);transform-origin:0 50%}
.go .pf{animation:turn 1.1s .3s cubic-bezier(.2,.8,.2,1) forwards,bob 5s 1.6s ease-in-out infinite alternate}
@keyframes turn{to{opacity:1;transform:rotateY(0)}}@keyframes bob{to{transform:translateY(-8px) rotateY(6deg)}}
.pf img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 12%;border-radius:10px}
.inf{flex:1;min-width:0}
.tag{font:700 13px Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--ac);margin-bottom:14px}
.fd{margin-bottom:14px;opacity:0;transform:translateX(-22px)}.go .fd{animation:sl .7s calc(.6s + var(--i)*.2s) cubic-bezier(.2,.8,.2,1) forwards}
@keyframes sl{to{opacity:1;transform:none}}
.fd b{display:block;font:700 12px Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#ffffffa8;margin-bottom:3px}
.fd span{font-size:24px;line-height:1.25}
.btn{display:inline-flex;align-items:center;gap:8px;background:var(--ac);color:#10222e;font:700 15px Arial,sans-serif;padding:9px 16px;border-radius:22px;text-decoration:none;box-shadow:0 8px 20px #0006;transition:transform .2s}.btn:hover{transform:translateY(-2px)}
.vd{position:relative;width:300px;height:300px;flex:none;opacity:0}.go .vd{animation:fi 1s .5s forwards}@keyframes fi{to{opacity:1}}
.vd{-webkit-mask-image:radial-gradient(closest-side,#000 60%,transparent 100%);mask-image:radial-gradient(closest-side,#000 60%,transparent 100%)}.vd video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.55)}
.wm{position:relative;margin-top:26px;display:flex;align-items:center;gap:24px;background:#ffffff14;border:1px solid #ffffff30;border-radius:12px;padding:14px;backdrop-filter:blur(3px);opacity:0;transform:translateY(20px)}
.go .wm{animation:up .8s 1.7s cubic-bezier(.2,.8,.2,1) forwards}@keyframes up{to{opacity:1;transform:none}}
.wm img{width:300px;height:157px;object-fit:cover;border-radius:8px;box-shadow:0 8px 20px #0007;flex:none}
.mos{width:300px;height:157px;flex:none;border-radius:8px;background:#0b1620;padding:8px;display:grid;grid-template-columns:repeat(6,1fr);gap:6px;box-shadow:0 8px 20px #0007}.mos i{border-radius:5px;background:var(--ac);opacity:.25;animation:tile 3.6s calc(var(--i)*.15s) ease-in-out infinite alternate}.mos i:nth-child(3n){background:var(--a2);opacity:.5}@keyframes tile{to{opacity:.95}}
.wm h3{font:600 26px "Segoe UI",Arial,sans-serif;margin-bottom:6px}.wm p{font:15px/1.5 Arial,sans-serif;color:#ffffffc8;margin-bottom:14px}
`;
for (const [k, m] of Object.entries(MEM)) {
  const body = `<div class="orb o1"></div><div class="orb o2"></div><div class="gr"></div>
<div class="top"><div class="ph"><div class="pf"><img src="${m.photo}" alt="Fotografía de ${m.name}"></div></div>
<div class="inf"><div class="tag">Autoría</div>
<div class="fd" style="--i:0"><b>Apellidos y nombres</b><span>${m.name}</span></div>
<div class="fd" style="--i:1"><b>Carrera profesional</b><span>${m.career}</span></div>
${m.born ? `<div class="fd" style="--i:2"><b>Lugar de nacimiento</b><span>${m.born}</span></div>` : ''}
${m.drive || m.webmix ? `<div class="fd" style="--i:3">${m.drive ? `<b>Producción académica</b><a class="btn" href="${m.drive}" target="_blank" rel="noopener">Abrir carpeta de Google Drive ↗</a>` : `<b>Mi PLE en Symbaloo · Producción académica</b><a class="btn" href="${m.webmix}" target="_blank" rel="noopener">Abrir mi PLE ↗</a>`}</div>` : ''}</div>
<div class="vd"><video src="${m.vid}.mp4" poster="${m.vid}.jpg" autoplay muted loop playsinline></video></div></div>
${m.webmix ? `<div class="wm">${m.webmixImg ? `<img src="${m.webmixImg}" alt="Vista previa del Webmix de ${m.name}">` : `<div class="mos" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>`}<div><h3>${m.drive ? 'Mi Webmix' : 'Mi PLE en Symbaloo'}</h3><p>${m.drive ? 'Mi espacio de herramientas y recursos virtuales, organizado en Symbaloo.' : 'Mi entorno personal de aprendizaje, con la categoría «Producción académica».'}</p><a class="btn" href="${m.webmix}" target="_blank" rel="noopener">${m.drive ? 'Abrir mi Webmix ↗' : 'Abrir mi PLE ↗'}</a></div></div>` : ''}`;
  W(m.dir + '/index.html', HEAD('Autoría · ' + m.name) + `<style>${CSS}</style></head><body><div id="st" style="--ac:${m.ac};--a2:${m.ac2}">${body}</div>
<script>var st=document.getElementById('st'),H=document.documentElement;
function fit(){var h=st.offsetHeight,s=Math.min(innerWidth/1000,innerHeight/h);st.style.transform='translate('+(innerWidth-1000*s)/2+'px,'+(innerHeight-h*s)/2+'px) scale('+s+')'}
fit();addEventListener('resize',fit);addEventListener('load',function(){fit();document.title='H='+st.offsetHeight});
if(/[?&]end/.test(location.search)){var z=document.createElement('style');z.textContent='*{animation:none!important;transition:none!important}.pf,.fd,.vd,.wm{opacity:1!important;transform:none!important}';document.head.appendChild(z);H.className='go'}
else if('IntersectionObserver' in window){new IntersectionObserver(function(e){if(e[0].isIntersecting)H.className='go'},{threshold:.1}).observe(st)}else H.className='go';</script></body></html>`);
  cp(path.join(SRC, m.photo), m.dir + '/' + m.photo); if (m.webmixImg) cp(path.join(SRC, m.webmixImg), m.dir + '/' + m.webmixImg);
  cp(path.join(ILL, m.vid + '.mp4'), m.dir + '/' + m.vid + '.mp4'); cp(path.join(ILL, m.vid + '.jpg'), m.dir + '/' + m.vid + '.jpg');
  console.log(m.dir);
}
