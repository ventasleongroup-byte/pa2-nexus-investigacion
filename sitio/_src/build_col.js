// Builds the "Aprendizaje colaborativo" pieces: one embed per member (3 evidence cards + reflective log).
// Real screenshots live in E:/tmp_ill/col as <key>_<slot>.jpg (slot: cal | meet | chat | chat1 | chat2); a missing file renders an honest "pending" card.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const SRC = 'E:/tmp_ill/col';
const W = (p, s) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), s); };
const HEAD = (t) => `<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t} · Equipo Nexus</title>`;

const M = {
  nat: { dir: 'co-nat', name: 'Natali Daniela Lazo Llamoca', first: 'Natali',
    pal: [['#0f2a4a', '#2a6f9e'], ['#12433f', '#3b9a86'], ['#2d2a5a', '#6a63b8']],
    log: 'Desde el lunes, mis compañeros y yo nos organizamos por chat para acordar el trabajo final y recordarnos las tareas pendientes. Como aspecto positivo, todos mostraron ánimo y separaron tiempo para las reuniones programadas, lo que nos permitió avanzar con constancia; destaco el entusiasmo, la organización, la programación y la creatividad de Franluis León, la experiencia de Fabio Vasquez y el esfuerzo y compromiso de Marghiory. Como aspecto negativo, coordinar los horarios exigió un esfuerzo extra.',
    cards: [
      { slot: 'cal', n: 1, app: 'Google Calendar', imgs: ['nat_cal'], alt: 'Calendario de noviembre de 2026 con la reunión de grupo del sábado 28 y la entrega de PA_4 el domingo 29',
        leg: 'Google Calendar, noviembre de 2026. Se observa la reunión «REUNIÓN DE GRUPO 1» del sábado 28 a las 6 p. m. y la entrega de PA_4 el domingo 29.' },
      { slot: 'chat', n: 2, app: 'Chat del grupo', imgs: ['nat_chat1', 'nat_chat2'], alt: 'Capturas del chat «Grupo 1 Nexus»',
        leg: 'Chat «Grupo 1 Nexus». Se abre el trabajo colaborativo (lunes), se comparte el enlace del sitio en construcción (miércoles), se asignan los subtemas y se proponen las fechas del 27, 28 y 29 de noviembre.' },
    ] },
  fran: { dir: 'co-fran', name: 'Franluis León Sovero', first: 'Franluis',
    pal: [['#3a1f5c', '#8a5bb0'], ['#5a2a14', '#d08a3c'], ['#0f3d3a', '#2f9a8a']],
    log: 'Desde que se abrió el trabajo colaborativo final, nos organizamos por el chat del grupo: se repartieron los subtemas, se propusieron las fechas de entrega y se compartió el enlace del sitio para que todos pudieran revisarlo y sugerir mejoras. Como aspecto positivo, tener los subtemas y las fechas definidos desde el inicio nos permitió avanzar con orden y completar el sitio a tiempo. Como aspecto negativo, coordinar los horarios de cuatro personas exigió un esfuerzo extra para concretar las reuniones.',
    cards: [
      { slot: 'cal', n: 1, app: 'Google Calendar', imgs: [], leg: 'Google Calendar con la reunión del grupo.' },
      { slot: 'meet', n: 2, app: 'Google Meet', imgs: [], leg: 'Google Meet con las cámaras activadas durante la reunión del grupo.' },
      { slot: 'chat', n: 3, app: 'Chat del grupo', imgs: ['fran_chat1', 'fran_chat2'], alt: 'Capturas del chat «Grupo 1 Nexus»',
        leg: 'Chat «Grupo 1 Nexus». Se abre el trabajo colaborativo (lunes), se comparte el enlace del sitio en construcción (miércoles), se asignan los subtemas y se proponen las fechas del 27, 28 y 29 de noviembre.' },
    ] },
  fab: { dir: 'co-fab', name: 'Fabio Vasquez Segura', first: 'Fabio',
    pal: [['#5a1f2a', '#c0586a'], ['#0f2a4a', '#3a7fb0'], ['#3f4a12', '#9aae3c']],
    log: 'Durante la semana mantuve comunicación con el grupo por chat, planteé mis dudas sobre la evaluación final y me guié por los subtemas y las fechas que acordamos. Como aspecto positivo, tener claro mi subtema, la clasificación ABC y el control de existencias, me permitió avanzar con orden y consultar a tiempo lo que no entendía. Como aspecto negativo, al ser un trabajo en línea, las respuestas no siempre llegaban de inmediato y hubo que esperar para confirmar algunos detalles.',
    cards: [
      { slot: 'cal', n: 1, app: 'Google Calendar', imgs: [], leg: 'Google Calendar con la reunión del grupo.' },
      { slot: 'meet', n: 2, app: 'Google Meet', imgs: [], leg: 'Google Meet con las cámaras activadas durante la reunión del grupo.' },
      { slot: 'chat', n: 3, app: 'Chat del grupo', imgs: [], leg: 'Chat de coordinación del grupo «Grupo 1 Nexus».' },
    ] },
  mar: { dir: 'co-mar', name: 'Marghiory Maricielo Villegas Márquez', first: 'Marghiory',
    pal: [['#12433f', '#44a08d'], ['#3a1f5c', '#7a63c0'], ['#5a2a14', '#cf8a45']],
    log: 'Desde la apertura del trabajo final participé en el chat del grupo: confirmé la revisión de la rúbrica y coordiné mi parte, «Primeros pasos digitales para una mype», con el resto del equipo. Como aspecto positivo, el apoyo constante de mis compañeros y los subtemas bien definidos me ayudaron a organizar mi trabajo y a cumplir con las fechas acordadas. Como aspecto negativo, conciliar mis horarios con los de las reuniones me exigió organizarme mejor.',
    cards: [
      { slot: 'cal', n: 1, app: 'Google Calendar', imgs: [], leg: 'Google Calendar con la reunión del grupo.' },
      { slot: 'meet', n: 2, app: 'Google Meet', imgs: [], leg: 'Google Meet con las cámaras activadas durante la reunión del grupo.' },
      { slot: 'chat', n: 3, app: 'Chat del grupo', imgs: [], leg: 'Chat de coordinación del grupo «Grupo 1 Nexus».' },
    ] },
};

const CSS = `
*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%;overflow:hidden;background:#f6f3ee}
#st{position:absolute;left:0;top:0;width:1000px;transform-origin:0 0;background:#f6f3ee;color:#16222d;font-family:Georgia,"Times New Roman",serif;padding:34px 52px 38px}
#st:before{content:"";position:absolute;left:0;top:0;height:4px;width:100%;background:linear-gradient(90deg,#0f2a4a,#1f5f8b 60%,#d2aa6a);transform:scaleX(0);transform-origin:0 0;transition:transform 1.1s cubic-bezier(.2,.7,.2,1)}
.go #st:before{transform:none}
.k{font:700 13px/1 Arial,Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#5b6b7a;margin:0 0 18px;display:flex;align-items:center;gap:12px;opacity:0;transform:translateX(-14px);transition:opacity .6s .15s,transform .6s .15s}
.k:after{content:"";height:1px;flex:1;background:linear-gradient(90deg,#b9c6d4,transparent);transform:scaleX(0);transform-origin:0 0;transition:transform 1s .4s}
.go .k{opacity:1;transform:none}.go .k:after{transform:none}
.cd{margin-bottom:26px;opacity:0;transform:translateY(18px);transition:opacity .8s calc(.5s + var(--i)*.35s),transform .8s calc(.5s + var(--i)*.35s) cubic-bezier(.2,.7,.2,1)}
.go .cd{opacity:1;transform:none}
.bg{border-radius:8px;padding:30px 34px;box-shadow:0 10px 28px #0f2a4a2e;display:flex;justify-content:center;align-items:flex-start;gap:24px;background:linear-gradient(135deg,var(--a),var(--b))}
.bg:before{content:"";position:absolute}
.bg.two{flex-direction:column;align-items:center}.win{background:#fff;border-radius:6px;overflow:hidden;box-shadow:0 14px 34px #0000004d;flex:1;min-width:0;max-width:880px}
.wb{height:24px;background:#e9ecef;display:flex;align-items:center;gap:6px;padding:0 10px;font:600 11px Arial,sans-serif;color:#5f6368}
.wb i{width:9px;height:9px;border-radius:50%;background:#c4c9ce;display:inline-block}.wb span{margin-left:8px}
.win img{display:block;width:100%;height:auto}
.pend{display:flex;align-items:center;justify-content:center;text-align:center;min-height:110px;background:#ffffff14;border:2px dashed #ffffff88;border-radius:6px;color:#fff;font:600 17px/1.5 Arial,sans-serif;padding:24px;flex:1;min-width:0}
.pend small{display:block;font:400 14px Arial,sans-serif;opacity:.85;margin-top:6px}
.lg{font:16px/1.55 Arial,Helvetica,sans-serif;color:#33414f;margin-top:12px;word-break:break-word}.lg b{color:#16222d}
.bt{margin-top:8px;opacity:0;transform:translateY(12px);transition:opacity .9s 1.6s,transform .9s 1.6s}.go .bt{opacity:1;transform:none}
.bt h3{font:700 20px Arial,Helvetica,sans-serif;margin-bottom:10px}
.bt p{font-size:20px;line-height:1.62;text-align:left}
`;
const card = (m, c, i) => {
  const [a, b] = m.pal[i];
  const inner = c.imgs.length
    ? c.imgs.map((f) => `<div class="win"><div class="wb"><i></i><i></i><i></i><span>${c.app}</span></div><img src="${f}.jpg" alt="${c.alt}"></div>`).join('')
    : `<div class="pend"><div>Captura pendiente: ${c.app}<small>Aquí se coloca la captura real de ${m.first}.</small></div></div>`;
  return `<div class="cd" style="--i:${i}"><div class="bg${c.imgs.length>1?" two":""}" style="--a:${a};--b:${b}">${inner}</div><p class="lg"><b>Captura ${c.n}.</b> ${c.leg}</p></div>`;
};
for (const m of Object.values(M)) {
  const body = `<div class="k">${m.name}</div>\n${m.cards.map((c, i) => card(m, c, i)).join('\n')}\n<div class="bt"><h3>Bitácora reflexiva de ${m.first}:</h3><p>${m.log}</p></div>`;
  W(m.dir + '/index.html', HEAD('Aprendizaje colaborativo · ' + m.first) + `\n<style>${CSS}</style></head><body><div id="st">${body}</div>
<script>var st=document.getElementById('st'),Q=location.search,H=document.documentElement;
function fit(){var h=st.offsetHeight,s=Math.min(innerWidth/1000,innerHeight/h);st.style.transform='translate('+(innerWidth-1000*s)/2+'px,'+(innerHeight-h*s)/2+'px) scale('+s+')'}
fit();addEventListener('resize',fit);addEventListener('load',function(){fit();document.title='H='+st.offsetHeight});
if(/[?&]end/.test(Q)){var z=document.createElement('style');z.textContent='*{transition:none!important;animation:none!important}.k,.cd,.bt{opacity:1!important;transform:none!important}.k:after,#st:before{transform:none!important}';document.head.appendChild(z);H.className='go'}
else if('IntersectionObserver' in window){new IntersectionObserver(function(e){if(e[0].isIntersecting)H.className='go'},{threshold:.1}).observe(st)}
else H.className='go';</script></body></html>`);
  for (const c of m.cards) for (const f of c.imgs) { const s = path.join(SRC, f + '.jpg'); if (fs.existsSync(s)) fs.copyFileSync(s, path.join(root, m.dir, f + '.jpg')); }
  console.log(m.dir);
}
