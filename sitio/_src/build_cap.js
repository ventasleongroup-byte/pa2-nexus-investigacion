// "Aprendizaje colaborativo": 3 shared capture pieces (cap-1..3) + 4 individual log pieces (bi-*). Self-contained, animated, 1000px stage scaled by fit().
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const SRC = 'E:/tmp_ill/col';
const W = (p, s) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), s); };
const cp = (f, d) => { fs.mkdirSync(path.dirname(path.join(root, d)), { recursive: true }); fs.copyFileSync(path.join(SRC, f), path.join(root, d)); };
const HEAD = (t) => `<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t} · Equipo Nexus</title>`;

const BASE = `
*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%;overflow:hidden;background:#14202c}
#st{position:absolute;left:0;top:0;width:1000px;transform-origin:0 0;overflow:hidden;font-family:Georgia,"Times New Roman",serif;color:#fff;background:linear-gradient(135deg,var(--a),var(--b))}
.orb{position:absolute;border-radius:50%;filter:blur(46px);opacity:.38;animation:drift 14s ease-in-out infinite alternate}
.o1{width:340px;height:340px;left:-90px;top:-60px;background:var(--c1)}
.o2{width:300px;height:300px;right:-70px;bottom:-60px;background:var(--c2);animation-delay:-5s}
.o3{width:220px;height:220px;left:46%;top:30%;background:var(--c3);animation-delay:-9s;opacity:.22}
@keyframes drift{to{transform:translate(60px,40px) scale(1.15)}}
.gr{position:absolute;inset:0;background:linear-gradient(#ffffff0b 1px,transparent 1px) 0 0/100% 40px,linear-gradient(90deg,#ffffff0b 1px,transparent 1px) 0 0/40px 100%}
.rel{position:relative}
.tag{font:700 13px Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;opacity:.8}
.ttl{font:300 44px/1.1 "Segoe UI",Roboto,Arial,sans-serif;margin-top:6px}
.lg{font:17px/1.55 Arial,Helvetica,sans-serif;color:#ffffffe6}.lg b{color:#fff}
.in{opacity:0;transform:translateY(18px)}.go .in{animation:up .8s calc(.2s + var(--i,0)*.25s) cubic-bezier(.2,.8,.2,1) forwards}
@keyframes up{to{opacity:1;transform:none}}
`;
const JS = (hh) => `<script>var st=document.getElementById('st'),H=document.documentElement;
function fit(){var h=st.offsetHeight,s=Math.min(innerWidth/1000,innerHeight/h);st.style.transform='translate('+(innerWidth-1000*s)/2+'px,'+(innerHeight-h*s)/2+'px) scale('+s+')'}
fit();addEventListener('resize',fit);addEventListener('load',function(){fit();document.title='H='+st.offsetHeight});
if(/[?&]end/.test(location.search)){var z=document.createElement('style');z.textContent='*{animation:none!important;transition:none!important}.in,.chip{opacity:1!important;transform:none!important}.hl{opacity:.9!important}.ln2{transform:none!important}';document.head.appendChild(z);H.className='go'}
else if('IntersectionObserver' in window){new IntersectionObserver(function(e){if(e[0].isIntersecting)H.className='go'},{threshold:.1}).observe(st)}else H.className='go';</script>`;
const page = (title, vars, css, body) => HEAD(title) + `<style>${BASE}${css}</style></head><body><div id="st" style="${vars}"><div class="orb o1"></div><div class="orb o2"></div><div class="orb o3"></div><div class="gr"></div>${body}</div>${JS()}</body></html>`;

// ---------- captures ----------
cp('nat_cal.jpg', 'cap-1/cal.jpg'); cp('meet.jpg', 'cap-2/meet.jpg'); cp('fran_chat1.jpg', 'cap-3/chat1.jpg');
cp('fran_chat2.jpg', 'cap-3/chat2.jpg');

const WIN = `.win{background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 30px 60px #0000007a,0 0 0 1px #ffffff22}
.wb{height:24px;background:#e9ecef;display:flex;align-items:center;gap:6px;padding:0 10px;font:600 11px Arial,sans-serif;color:#5f6368}.wb i{width:9px;height:9px;border-radius:50%;background:#c4c9ce}.wb span{margin-left:8px}
.win img{display:block;width:100%;height:auto}`;

// 1) calendar
W('cap-1/index.html', page('Captura 1 · Calendario', '--a:#0f2a4a;--b:#1d6a8f;--c1:#4fc3f7;--c2:#ffd54f;--c3:#81c784', WIN + `
#st{height:660px}
.hd{position:absolute;left:52px;top:36px}
.sc{position:absolute;left:150px;top:128px;width:700px;perspective:1600px}
.tilt{transform:rotateX(9deg) rotateY(-12deg);animation:sway 7s ease-in-out infinite alternate;transform-origin:50% 50%}
@keyframes sway{to{transform:rotateX(5deg) rotateY(-3deg)}}
.hl{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:3px solid #ffd54f;opacity:0}
.go .hl{animation:ping 2.2s calc(1.6s + var(--i)*.5s) ease-out infinite}
@keyframes ping{0%{opacity:.95;transform:scale(.6)}100%{opacity:0;transform:scale(2.4)}}
.chip{position:absolute;background:#ffd54f;color:#1b2430;font:700 14px Arial,sans-serif;padding:7px 12px;border-radius:20px;box-shadow:0 8px 20px #0006;white-space:nowrap;opacity:0;transform:translateY(8px)}
.go .chip{animation:up .6s calc(2.2s + var(--i)*.4s) ease forwards}
.cp{position:absolute;left:52px;right:52px;bottom:34px}
`, `<div class="hd in"><div class="tag">Captura 1</div><div class="ttl">Nos organizamos</div></div>
<div class="sc in" style="--i:1"><div class="tilt"><div class="win rel"><div class="wb"><i></i><i></i><i></i><span>Google Calendar</span></div><div class="rel"><img src="cal.jpg" alt="Calendario de noviembre de 2026 con la reunión de grupo del sábado 28 y la entrega de PA_4 el domingo 29">
<span class="hl" style="left:88.9%;top:64.6%;--i:0"></span><span class="hl" style="left:8.2%;top:85.3%;--i:1"></span>
<span class="chip" style="left:63%;top:55%;--i:0">Sáb 28 · 6 p. m. · Reunión de grupo</span><span class="chip" style="left:12%;top:90%;--i:1">Dom 29 · Entrega de PA_4</span></div></div></div></div>
<p class="cp lg in" style="--i:2"><b>Captura 1.</b> Google Calendar, noviembre de 2026. El equipo agendó la «REUNIÓN DE GRUPO 1» del sábado 28 a las 6 p. m. y tuvo como fecha límite la entrega de PA_4 el domingo 29.</p>`));

// 2) meet
W('cap-2/index.html', page('Captura 2 · Reunión', '--a:#12433f;--b:#2c8b7a;--c1:#9be7c4;--c2:#ffd54f;--c3:#4fc3f7', `
#st{height:640px}
.tx{position:absolute;left:56px;top:56px;width:480px}
.ps{margin-top:26px;display:flex;flex-direction:column;gap:12px}
.pl{display:flex;align-items:center;gap:12px;background:#ffffff1a;border:1px solid #ffffff33;border-radius:30px;padding:8px 16px 8px 8px;font:600 17px Arial,sans-serif;width:max-content;backdrop-filter:blur(4px)}
.pl b{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 16px Arial,sans-serif;color:#10222e}
.ph{position:absolute;right:120px;top:56px;perspective:1400px}
.tilt{transform:rotateY(-16deg) rotateX(4deg) rotateZ(2deg);animation:sway 6s ease-in-out infinite alternate}
@keyframes sway{to{transform:rotateY(-4deg) rotateX(2deg) rotateZ(0)}}
.dev{width:262px;padding:10px;background:#0b0e12;border-radius:34px;box-shadow:0 34px 60px #0008,0 0 0 2px #ffffff30}
.dev img{display:block;width:100%;height:auto;border-radius:24px}
.ring{position:absolute;right:50px;top:150px;width:360px;height:360px;border-radius:50%;border:2px solid #ffffff30;animation:pr 4s ease-out infinite}
.ring.r2{animation-delay:2s}
@keyframes pr{0%{transform:scale(.5);opacity:.8}100%{transform:scale(1.25);opacity:0}}
`, `<div class="ring"></div><div class="ring r2"></div>
<div class="tx"><div class="in"><div class="tag">Captura 2</div><div class="ttl">Nos reunimos</div></div>
<div class="ps">${[['#ffd54f', 'N', 'Natali Daniela'], ['#4fc3f7', 'F', 'Franluis Eduardo'], ['#ff8a65', 'M', 'Marghiory Maricielo']].map(([c, i, n], k) => `<div class="pl in" style="--i:${k + 1}"><b style="background:${c}">${i}</b>${n}</div>`).join('')}</div>
<p class="lg in" style="--i:4;margin-top:28px"><b>Captura 2.</b> Reunión de trabajo del grupo en Google Meet, desde el celular. Participan en la captura Natali Daniela, Franluis Eduardo y Marghiory Maricielo, con los emojis de reacción abiertos durante la llamada.</p></div>
<div class="ph in" style="--i:2"><div class="tilt"><div class="dev"><img src="meet.jpg" alt="Reunión de trabajo en Google Meet con Marghiory Maricielo, Natali Daniela y Franluis Eduardo"></div></div></div>`));

// 3) chat
W('cap-3/index.html', page('Captura 3 · Chat', '--a:#3a1f5c;--b:#6d4a9e;--c1:#ff8a65;--c2:#4fc3f7;--c3:#ffd54f', WIN + `
#st{height:620px}
.hd{position:absolute;left:52px;top:36px}
.cards{position:absolute;left:0;right:0;top:132px;height:440px;perspective:1500px}
.c{position:absolute;width:450px;top:0}
.c1{left:40px;transform:rotateY(14deg) rotateZ(-2deg)}.c2{left:500px;top:60px;transform:rotateY(-14deg) rotateZ(2deg)}
.fl{animation:flo 5s ease-in-out infinite alternate}.c2 .fl{animation-delay:-2.5s}
@keyframes flo{to{transform:translateY(-12px)}}
.bub{position:absolute;border-radius:16px 16px 16px 4px;background:#ffffff26;border:1px solid #ffffff44;animation:rise 9s linear infinite;opacity:0}
@keyframes rise{0%{transform:translateY(0);opacity:0}15%{opacity:.7}100%{transform:translateY(-560px);opacity:0}}
.cp{position:absolute;left:52px;right:52px;bottom:30px}
`, `${[[30, 640, 46, 28, 0], [150, 660, 30, 20, 3], [880, 650, 54, 30, 1.5], [940, 640, 28, 18, 5], [470, 670, 36, 22, 6]].map(([x, y, w, h, d]) => `<span class="bub" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;animation-delay:${d}s"></span>`).join('')}
<div class="hd in"><div class="tag">Captura 3</div><div class="ttl">Coordinamos</div></div>
<div class="cards"><div class="c c1 in" style="--i:1"><div class="fl"><div class="win"><div class="wb"><i></i><i></i><i></i><span>Chat «Grupo 1 Nexus»</span></div><img src="chat1.jpg" alt="Chat del grupo con la apertura del trabajo y el enlace del sitio"></div></div></div>
<div class="c c2 in" style="--i:2"><div class="fl"><div class="win"><div class="wb"><i></i><i></i><i></i><span>Chat «Grupo 1 Nexus»</span></div><img src="chat2.jpg" alt="Chat del grupo con los subtemas y las fechas de presentación"></div></div></div></div>
<p class="cp lg in" style="--i:3"><b>Captura 3.</b> Chat «Grupo 1 Nexus». Se abrió el trabajo colaborativo (lunes), se compartió el enlace del sitio en construcción (miércoles), se asignaron los subtemas y se acordaron las fechas del 27, 28 y 29 de noviembre.</p>`));

// ---------- logs ----------
const L = {
  nat: { n: 'Natali', full: 'Natali Daniela Lazo Llamoca', ini: 'N', col: ['#0f2a4a', '#2a6f9e', '#4fc3f7', '#ffd54f', '#81c784'],
    t: 'Desde el lunes, mis compañeros y yo nos organizamos por chat para acordar el trabajo final y recordarnos las tareas pendientes. Como aspecto positivo, todos mostraron ánimo y separaron tiempo para las reuniones programadas, lo que nos permitió avanzar con constancia; destaco el entusiasmo, la organización, la programación y la creatividad de Franluis León, la experiencia de Fabio Vasquez y el esfuerzo y compromiso de Marghiory. Como aspecto negativo, coordinar los horarios exigió un esfuerzo extra.' },
  fran: { n: 'Franluis', full: 'Franluis León Sovero', ini: 'F', col: ['#3a1f5c', '#8a5bb0', '#ffd54f', '#4fc3f7', '#ff8a65'],
    t: 'Desde que se abrió el trabajo colaborativo final, nos organizamos por el chat del grupo: se repartieron los subtemas, se propusieron las fechas de entrega y se compartió el enlace del sitio para que todos pudieran revisarlo y sugerir mejoras. Como aspecto positivo, tener los subtemas y las fechas definidos desde el inicio nos permitió avanzar con orden y completar el sitio a tiempo. Como aspecto negativo, coordinar los horarios de cuatro personas exigió un esfuerzo extra para concretar las reuniones.' },
  fab: { n: 'Fabio', full: 'Fabio Vasquez Segura', ini: 'F', col: ['#5a1f2a', '#c0586a', '#81c784', '#ffd54f', '#4fc3f7'],
    t: 'Durante la semana mantuve comunicación con el grupo por chat, planteé mis dudas sobre la evaluación final y me guié por los subtemas y las fechas que acordamos. Como aspecto positivo, tener claro mi subtema, la clasificación ABC y el control de existencias, me permitió avanzar con orden y consultar a tiempo lo que no entendía. Como aspecto negativo, al ser un trabajo en línea, las respuestas no siempre llegaban de inmediato y hubo que esperar para confirmar algunos detalles.' },
  mar: { n: 'Marghiory', full: 'Marghiory Maricielo Villegas Márquez', ini: 'M', col: ['#12433f', '#44a08d', '#ff8a65', '#ffd54f', '#4fc3f7'],
    t: 'Desde la apertura del trabajo final participé en el chat del grupo: confirmé la revisión de la rúbrica y coordiné mi parte, «Primeros pasos digitales para una mype», con el resto del equipo. Como aspecto positivo, el apoyo constante de mis compañeros y los subtemas bien definidos me ayudaron a organizar mi trabajo y a cumplir con las fechas acordadas. Como aspecto negativo, conciliar mis horarios con los de las reuniones me exigió organizarme mejor.' },
};
const ICON = {
  chat: '<path d="M5 6h14v9H10l-4 3v-3H5z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>',
  plus: '<path d="M12 6v12M6 12h12" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>',
  minus: '<path d="M6 12h12" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>',
};
const LCSS = `
#st{padding:40px 52px 44px}
.me{display:flex;align-items:center;gap:20px;margin-bottom:30px}
.av{width:78px;height:78px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:300 40px "Segoe UI",Arial,sans-serif;background:#ffffff22;border:3px solid var(--k);position:relative}
.av:after{content:"";position:absolute;inset:-3px;border-radius:50%;border:3px solid var(--k);animation:pr 3s ease-out infinite;opacity:0}
@keyframes pr{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.7);opacity:0}}
.me .ttl{font-size:34px;margin-top:4px}
.tl{position:relative;padding-left:78px}
.ln2{position:absolute;left:25px;top:24px;bottom:24px;width:3px;background:linear-gradient(var(--k1),var(--k2),var(--k3));transform:scaleY(0);transform-origin:0 0}
.go .ln2{animation:grow 1.6s .6s ease forwards}@keyframes grow{to{transform:none}}
.rw{position:relative;margin-bottom:22px}.rw:last-child{margin-bottom:0}
.ic{position:absolute;left:-78px;top:0;width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 6px #ffffff18}
.ic svg{width:28px;height:28px}
.bx{background:#ffffff17;border:1px solid #ffffff30;border-radius:12px;padding:16px 22px 18px;backdrop-filter:blur(3px)}
.bx h3{font:700 13px Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;margin-bottom:8px}
.bx p{font-size:20px;line-height:1.6}
`;
for (const [k, m] of Object.entries(L)) {
  const mm = m.t.match(/^(.*?)\s*(Como aspecto positivo,.*?)\s*(Como aspecto negativo,.*)$/);
  if (!mm) throw new Error('split ' + k);
  const rows = [['Cómo nos organizamos', mm[1], m.col[2], ICON.chat], ['Lo positivo', mm[2].replace(/^Como aspecto positivo,\s*/, (x) => ''), m.col[3], ICON.plus], ['Lo que costó', mm[3].replace(/^Como aspecto negativo,\s*/, ''), m.col[4], ICON.minus]];
  // keep the member's wording: re-capitalise first letter after dropping the connector
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  W('bi-' + k + '/index.html', page('Bitácora · ' + m.n, `--a:${m.col[0]};--b:${m.col[1]};--c1:${m.col[2]};--c2:${m.col[3]};--c3:${m.col[4]};--k:${m.col[2]};--k1:${m.col[2]};--k2:${m.col[3]};--k3:${m.col[4]}`, LCSS,
    `<div class="rel"><div class="me in"><div class="av">${m.ini}</div><div><div class="tag">Bitácora reflexiva</div><div class="ttl">${m.full}</div></div></div>
<div class="tl"><div class="ln2"></div>${rows.map(([h, tx, c, ic], i) => `<div class="rw in" style="--i:${i + 1}"><div class="ic" style="background:${c}"><svg viewBox="0 0 24 24">${ic}</svg></div><div class="bx"><h3 style="color:${c}">${h}</h3><p>${i === 0 ? tx : cap(tx)}</p></div></div>`).join('')}</div></div>`));
  console.log('bi-' + k);
}
