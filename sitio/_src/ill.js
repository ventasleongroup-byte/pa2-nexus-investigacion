// Looping illustrations shown while a panel is closed (cute 3D-look cardboard boxes, 700x340 viewBox).
// Only figures and words taken from the team's own text. Entry animations key on .ip, loops run always.
const GOLD = '#d2aa6a', CU = '#e8895a', ST = '#7ea2bb', LN = '#22394b';
const PAL = {
  or: { f: '#e8895a', t: '#f6b684', s: '#c4683a', o: '#8f4a22', tp: '#e9c98d' },
  am: { f: '#a9803f', t: '#c29a55', s: '#85602a', o: '#56401c', tp: '#8d7a55' },
  st: { f: '#7ea2bb', t: '#a9c6d8', s: '#5b8099', o: '#35566d', tp: '#d2aa6a' },
};
const f1 = (n) => +n.toFixed(1);

// cube(x, y, w): box whose front-face bottom centre is (x, y). o: c palette, h, dp, bd blink delay, dead, face:false
function cube(x, y, w, o = {}) {
  const h = o.h || w * 0.86, dp = o.dp || w * 0.3, c = PAL[o.c || 'or'], x0 = x - w / 2, y0 = y - h, dy = dp * 0.55;
  const sw = 1.4, ln = `stroke="${c.o}" stroke-width="${sw}" stroke-linejoin="round"`;
  let s = `<g${o.cls ? ` class="${o.cls}"` : ''}${o.st ? ` style="${o.st}"` : ''}>`;
  s += `<path d="M${f1(x0 + w)} ${f1(y0)}L${f1(x0 + w + dp)} ${f1(y0 - dy)}V${f1(y - dy)}L${f1(x0 + w)} ${f1(y)}Z" fill="${c.s}" ${ln}/>`;
  s += `<path d="M${f1(x0)} ${f1(y0)}L${f1(x0 + dp)} ${f1(y0 - dy)}H${f1(x0 + w + dp)}L${f1(x0 + w)} ${f1(y0)}Z" fill="${c.t}" ${ln}/>`;
  s += `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(w)}" height="${f1(h)}" rx="1.5" fill="${c.f}" ${ln}/>`;
  const t0 = x0 + w * 0.42, t1 = x0 + w * 0.58;
  s += `<path d="M${f1(t0)} ${f1(y0)}l${f1(dp)} ${f1(-dy)}h${f1(t1 - t0)}l${f1(-dp)} ${f1(dy)}z" fill="${c.tp}" opacity=".9"/>`;
  s += `<rect x="${f1(t0)}" y="${f1(y0)}" width="${f1(t1 - t0)}" height="${f1(h * 0.26)}" fill="${c.tp}" opacity=".92"/>`;
  if (o.face !== false) {
    const ey = y0 + h * 0.56, ex = w * 0.2, r = Math.max(2.4, w * 0.075), ink = '#1a1209';
    if (o.dead) {
      [-1, 1].forEach((k) => { const cx = x + k * ex, d = r * 0.9; s += `<path d="M${f1(cx - d)} ${f1(ey - d)}l${f1(2 * d)} ${f1(2 * d)}M${f1(cx + d)} ${f1(ey - d)}l${f1(-2 * d)} ${f1(2 * d)}" stroke="${ink}" stroke-width="${f1(Math.max(1.4, r * 0.4))}" stroke-linecap="round"/>`; });
      s += `<path d="M${f1(x - w * 0.08)} ${f1(y0 + h * 0.82)}h${f1(w * 0.16)}" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>`;
    } else {
      [-1, 1].forEach((k) => {
        const cx = x + k * ex;
        s += `<g class="bl" style="--bd:${o.bd || 0}s"><ellipse cx="${f1(cx)}" cy="${f1(ey)}" rx="${f1(r)}" ry="${f1(r * 1.25)}" fill="${ink}"/><circle cx="${f1(cx - r * 0.3)}" cy="${f1(ey - r * 0.4)}" r="${f1(r * 0.38)}" fill="#fff"/></g>`;
        if (w >= 30) s += `<ellipse cx="${f1(x + k * w * 0.36)}" cy="${f1(ey + r * 1.7)}" rx="${f1(r * 0.9)}" ry="${f1(r * 0.55)}" fill="#ff8f7a" opacity=".5"/>`;
      });
      s += `<path d="M${f1(x - w * 0.08)} ${f1(y0 + h * 0.8)}q${f1(w * 0.08)} ${f1(w * 0.08)} ${f1(w * 0.16)} 0" stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
    }
  }
  return s + '</g>';
}

const COMMON = `
.bl{transform-box:fill-box;transform-origin:50% 50%;animation:blink 4.2s ease-in-out infinite;animation-delay:var(--bd,0s)}
@keyframes blink{0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.08)}}
.open #ill *{animation-play-state:paused!important}
#ill svg{overflow:visible}
@keyframes bob{50%{transform:translateY(-1.8px)}}
.bb{animation:bob 2.6s ease-in-out infinite;animation-delay:var(--bd,0s)}`;

// ---------- 1 - balance: orange stock outweighs the other pan, gentle sway ----------
const PX = 350, PY = 95;
function pan(cx, inner, cls) {
  return `<g class="pn ${cls}" style="transform-origin:${cx}px ${PY}px">
   <path d="M${cx} ${PY}L${cx - 62} 180M${cx} ${PY}L${cx + 62} 180" stroke="${ST}" stroke-width="2" fill="none"/>${inner}
   <path d="M${cx - 78} 180h156q-10 32 -78 32q-68 0 -78 -32z" fill="${LN}" stroke="${ST}" stroke-width="3"/></g>`;
}
const stock = [-37, 0, 37].map((d, i) => cube(100 + d, 181, 34, { st: `--bd:${i * 0.3}s`, cls: 'bb', bd: i * 0.7 })).join('')
  + [-18.5, 18.5].map((d, i) => cube(100 + d, 152, 34, { st: `--bd:${i * 0.4 + 0.2}s`, cls: 'bb', bd: i * 0.5 + 1 })).join('')
  + cube(100, 123, 34, { cls: 'bb', st: '--bd:.5s', bd: 2 });
const light = [-15, 15].map((d, i) => cube(600 + d, 181, 26, { c: 'st', cls: 'bb', st: `--bd:${i * 0.5}s`, bd: i * 0.8 + 0.4 })).join('');
const balance = `<svg viewBox="0 0 700 340" role="img" aria-label="Balanza con cajas: el inventario acumulado pesa más">
 <path d="M350 ${PY}V300M270 306h160" stroke="${ST}" stroke-width="7" stroke-linecap="round" fill="none"/>
 <g class="beam" style="transform-origin:${PX}px ${PY}px"><path d="M100 ${PY}H600" stroke="${GOLD}" stroke-width="9" stroke-linecap="round"/>
  ${pan(100, stock, 'pl')}${pan(600, light, 'pr')}</g>
 <circle cx="${PX}" cy="${PY}" r="13" fill="${GOLD}" stroke="#8f6a30" stroke-width="2"/><circle cx="${PX}" cy="${PY}" r="4" fill="#8f6a30"/></svg>`;
const balanceCss = `
.beam{animation:sw 4.8s ease-in-out infinite}
.pn{animation:sw2 4.8s ease-in-out infinite}
@keyframes sw{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(-6.5deg)}}
@keyframes sw2{0%,100%{transform:rotate(10deg)}50%{transform:rotate(6.5deg)}}`;

// ---------- 2 - rings 99,1 % / 20,2 %: the big box throws glossy black spheres at the small lifeless box ----------
const R = 70, C = +(2 * Math.PI * R).toFixed(1);
function ring(cx, val, color, label, to, id) {
  return `<g><circle cx="${cx}" cy="108" r="${R}" fill="none" stroke="${LN}" stroke-width="13"/>
   <circle class="rg" cx="${cx}" cy="108" r="${R}" fill="none" stroke="${color}" stroke-width="13" stroke-linecap="round" transform="rotate(-90 ${cx} 108)" style="--to:${f1(C * (1 - val / 100))}"/>
   <text class="num r2" x="${cx}" y="119" data-to="${to}" data-suf=" %">${to} %</text>
   <text class="cap" x="${cx}" y="206">${label}</text></g>`;
}
const balls = [0, 1, 2].map((i) => `<g transform="translate(246 256)"><g class="bx2" style="animation-delay:${f1(0.27 + i * 0.6)}s"><g class="by2" style="animation-delay:${f1(0.27 + i * 0.6)}s"><circle r="7.5" fill="url(#sph)"/><circle cx="-2.4" cy="-2.6" r="2" fill="#fff" opacity=".85"/></g></g></g>`).join('');
const rings = `<svg viewBox="0 0 700 340" role="img" aria-label="99,1 % del sector empresarial formal y 20,2 % del PIB nacional">
 <defs><radialGradient id="sph" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#7a8a96"/><stop offset=".4" stop-color="#14181c"/><stop offset="1" stop-color="#000"/></radialGradient></defs>
 ${ring(175, 99.1, GOLD, 'sector empresarial formal', '99,1')}${ring(525, 20.2, CU, 'PIB nacional', '20,2')}
 <ellipse cx="175" cy="320" rx="72" ry="8" fill="#000" opacity=".28"/><ellipse cx="525" cy="320" rx="40" ry="6" fill="#000" opacity=".28"/>
 <g class="thrower" style="transform-origin:175px 318px">${cube(175, 318, 96, { bd: 0.4 })}
  <g class="arm" style="transform-origin:238px 284px"><path d="M238 284h26" stroke="${PAL.or.s}" stroke-width="12" stroke-linecap="round"/><circle cx="266" cy="284" r="7.5" fill="${PAL.or.f}" stroke="${PAL.or.o}" stroke-width="1.4"/></g></g>
 <g class="hit" style="transform-origin:525px 318px">${cube(525, 318, 54, { c: 'am', dead: true })}</g>
 ${balls}</svg>`;
const ringsCss = `
.r2{font-size:30px}
.rg{stroke-dasharray:${C};stroke-dashoffset:${C}}
.ip .rg{animation:fillr 1.8s .3s cubic-bezier(.3,.7,.2,1) forwards}
@keyframes fillr{to{stroke-dashoffset:var(--to)}}
.arm{animation:throw .6s ease-in-out infinite}
@keyframes throw{0%,60%,100%{transform:rotate(0)}22%{transform:rotate(-78deg)}38%{transform:rotate(26deg)}}
.thrower{animation:squash .6s ease-in-out infinite}
@keyframes squash{0%,100%{transform:scale(1,1)}20%{transform:scale(1.03,.96)}40%{transform:scale(.98,1.03)}}
.bx2,.by2{opacity:0}
.bx2{animation:bx 1.8s linear infinite}
.by2{animation:by 1.8s linear infinite}
@keyframes bx{0%{transform:translateX(0);opacity:1}100%{transform:translateX(254px);opacity:1}}
@keyframes by{0%{transform:translateY(0);opacity:1;animation-timing-function:cubic-bezier(.2,.7,.4,1)}45%{transform:translateY(-82px);opacity:1;animation-timing-function:cubic-bezier(.6,0,.8,.4)}98%{transform:translateY(30px);opacity:1}100%{transform:translateY(30px);opacity:0}}
.hit{animation:hit .6s ease-out infinite;animation-delay:2.07s}
@keyframes hit{0%{transform:none}10%{transform:translateX(4px) scale(.93,1.06)}35%{transform:translateX(-1px)}60%,100%{transform:none}}`;

// ---------- 3 - 86,5 %: pixel-art boxes walk into a building; windows light up (86 of 100 + a half) ----------
const SPR = ['oooooooo', 'ollttllo', 'oaattaao', 'oaeaaeao', 'oaaaaaao', 'oddddddo', 'oooooooo', '.o....o.'];
const SC = { o: '#7a3a1c', a: '#e8895a', l: '#f6b684', d: '#c4683a', t: '#e9c98d', e: '#1a1209' };
function pix(s) {
  let r = `<g shape-rendering="crispEdges">`;
  SPR.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== '.') r += `<rect x="${x * s}" y="${y * s}" width="${s}" height="${s}" fill="${SC[ch]}"/>`; }));
  return r + '</g>';
}
let wins = '';
for (let i = 0; i < 100; i++) {
  const x = 372 + (i % 10) * 17.6, y = 52 + Math.floor(i / 10) * 20;
  if (i < 86) wins += `<rect class="wn on" x="${f1(x)}" y="${y}" width="12" height="14" rx="1.5" style="--d:${f1(i * 0.05)}s"/>`;
  else if (i === 86) wins += `<rect class="wn" x="${f1(x)}" y="${y}" width="12" height="14" rx="1.5"/><rect class="wn on half" x="${f1(x)}" y="${y}" width="6" height="14" rx="1.5" style="--d:${f1(86 * 0.05)}s"/>`;
  else wins += `<rect class="wn" x="${f1(x)}" y="${y}" width="12" height="14" rx="1.5"/>`;
}
const walkers = [0, 1, 2, 3].map((i) => `<g transform="translate(60 252)"><g class="wk" style="animation-delay:${-i * 1.6}s"><g class="hp" style="animation-delay:${-i * 0.13}s">${pix(3.5)}</g></g></g>`).join('');
const dots = `<svg viewBox="0 0 700 340" role="img" aria-label="86,5 % del empleo en el sector privado">
 <text class="num big" x="165" y="166" data-to="86,5" data-suf=" %">86,5 %</text>
 <text class="cap" x="165" y="198">del empleo en el</text><text class="cap" x="165" y="220">sector privado</text>
 <path d="M30 282H670" stroke="${LN}" stroke-width="3" stroke-linecap="round"/>
 <path d="M560 36L590 22V266L560 280Z" fill="#14222e" stroke="${ST}" stroke-width="1.5" stroke-linejoin="round" opacity=".95"/>
 <path d="M360 36L390 22H590L560 36Z" fill="#2c4458" stroke="${ST}" stroke-width="1.5" stroke-linejoin="round"/>
 <rect x="360" y="36" width="200" height="244" fill="#1a2c3b" stroke="${ST}" stroke-width="1.5"/>
 ${wins}
 <rect x="443" y="246" width="34" height="34" rx="2" fill="#070d12" stroke="${ST}" stroke-width="1.5"/>
 ${walkers}</svg>`;
const dotsCss = `
.big{font-size:60px;fill:${GOLD}}
.wn{fill:#1b2c3a}
.ip .wn.on{animation:lit .35s ease-out forwards;animation-delay:var(--d)}
.fin .wn.on{fill:#f4c978}
@keyframes lit{0%{fill:#1b2c3a}60%{fill:#fff0c4}100%{fill:#f4c978}}
.wk{animation:walk 6.4s linear infinite;opacity:0}
@keyframes walk{0%{transform:translateX(0);opacity:0}4%{opacity:1}90%{transform:translateX(375px);opacity:1}100%{transform:translateX(392px);opacity:0}}
.hp{animation:hop .5s ease-in-out infinite}
@keyframes hop{50%{transform:translateY(-4px)}}`;

// ---------- 4 - subtemas as a 3D staircase, a box hops from step to step (no names: no hierarchy) ----------
const BW = 100, DP = 24, GY = 292, HS = [62, 104, 146, 188], CX = [130, 265, 400, 535];
function bar(i) {
  const x0 = CX[i] - BW / 2, y0 = GY - HS[i], dy = DP * 0.55;
  return `<g><path d="M${x0 + BW} ${y0}L${x0 + BW + DP} ${y0 - dy}V${GY - dy}L${x0 + BW} ${GY}Z" fill="#1d3447" stroke="${ST}" stroke-width="1.4" stroke-linejoin="round"/>
   <path d="M${x0} ${y0}L${x0 + DP} ${y0 - dy}H${x0 + BW + DP}L${x0 + BW} ${y0}Z" fill="#3f6079" stroke="${ST}" stroke-width="1.4" stroke-linejoin="round"/>
   <rect x="${x0}" y="${y0}" width="${BW}" height="${HS[i]}" fill="#2a4458" stroke="${ST}" stroke-width="1.4"/>
   <text class="sub4" x="${CX[i]}" y="${y0 + 28}">Subtema ${i + 1}</text></g>`;
}
const P = CX.map((c, i) => ({ x: c + 12, y: GY - HS[i] - 6 }));
function hopKf() {
  const T = [[10, 19], [27, 36], [44, 53]], back = [72, 86];
  const X = [], Y = [], Sq = [];
  X.push(`0%{transform:translateX(0)}`, `10%{transform:translateX(0)}`);
  Y.push(`0%,10%{transform:translateY(0);animation-timing-function:cubic-bezier(.2,.7,.4,1)}`);
  T.forEach(([s, e], k) => {
    const dx = P[k + 1].x - P[0].x, dyv = P[k + 1].y - P[0].y, m = (s + e) / 2, apex = Math.min(P[k].y, P[k + 1].y) - P[0].y - 48;
    X.push(`${e}%{transform:translateX(${dx}px)}`, `${T[k + 1] ? T[k + 1][0] : back[0]}%{transform:translateX(${dx}px)}`);
    Y.push(`${m}%{transform:translateY(${apex}px);animation-timing-function:cubic-bezier(.6,0,.8,.4)}`, `${e}%{transform:translateY(${dyv}px)}`,
      `${T[k + 1] ? T[k + 1][0] : back[0]}%{transform:translateY(${dyv}px);animation-timing-function:cubic-bezier(.2,.7,.4,1)}`);
    Sq.push(`${s - 1.5}%{transform:scale(1.1,.86)}`, `${s + 1}%{transform:scale(.94,1.08)}`, `${e}%{transform:scale(1.12,.84)}`, `${e + 2}%{transform:scale(1,1)}`);
  });
  const dx3 = P[3].x - P[0].x, dy3 = P[3].y - P[0].y;
  X.push(`${back[1]}%{transform:translateX(0)}`, `100%{transform:translateX(0)}`);
  Y.push(`79%{transform:translateY(${dy3 - 62}px);animation-timing-function:cubic-bezier(.6,0,.8,.4)}`, `86%{transform:translateY(0)}`, `100%{transform:translateY(0)}`);
  Sq.push(`70.5%{transform:scale(1.1,.86)}`, `73%{transform:scale(.94,1.08)}`, `86%{transform:scale(1.12,.84)}`, `88%{transform:scale(1,1)}`);
  return `@keyframes hx{${X.join('')}}@keyframes hy{${Y.join('')}}@keyframes hs{0%{transform:scale(1,1)}${Sq.join('')}100%{transform:scale(1,1)}}`;
}
const stairs = `<svg viewBox="0 0 700 340" role="img" aria-label="Escalera de cuatro subtemas con una caja saltando entre los peldaños">
 <path d="M40 ${GY}H660" stroke="${LN}" stroke-width="3" stroke-linecap="round"/>
 ${[0, 1, 2, 3].map(bar).join('')}
 <g transform="translate(${P[0].x} ${P[0].y})"><g class="hx"><g class="hy"><g class="hs" style="transform-origin:0 0">${cube(0, 0, 44, { bd: 0.3 })}</g></g></g></g></svg>`;
const stairsCss = `
.sub4{fill:#fff;font-size:16px;font-weight:700;text-anchor:middle}
.hx{animation:hx 10s linear infinite}.hy{animation:hy 10s linear infinite}.hs{animation:hs 10s linear infinite}
${hopKf()}`;

// ---------- 5 - confused box scratching its head with a pencil, looking at the team checklist (first names only) ----------
const NAMES = ['Natali', 'Fabio', 'Marghiory', 'Franluis'];
const rows = NAMES.map((n, i) => `<rect x="422" y="${118 + i * 44}" width="20" height="20" rx="3" fill="none" stroke="#1f3344" stroke-width="2.4"/><text class="nmx" x="454" y="${135 + i * 44}">${n}</text>${i < 3 ? `<path d="M418 ${148 + i * 44}H548" stroke="#b9c6d4" stroke-width="1"/>` : ''}`).join('');
const checklist = `<svg viewBox="0 0 700 340" role="img" aria-label="Una caja confundida con una lista de verificación con los nombres del equipo">
 <ellipse cx="215" cy="304" rx="110" ry="9" fill="#000" opacity=".28"/>
 <g class="board" style="transform-origin:480px 300px"><rect x="395" y="48" width="170" height="250" rx="10" fill="#2c4458" stroke="${ST}" stroke-width="2"/>
  <rect x="406" y="66" width="148" height="222" rx="4" fill="#eef2f4"/><rect x="450" y="38" width="60" height="26" rx="6" fill="${GOLD}" stroke="#8f6a30" stroke-width="1.5"/>${rows}</g>
 <path d="M292 232Q340 238 400 214" stroke="${PAL.or.s}" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="402" cy="213" r="8" fill="${PAL.or.f}" stroke="${PAL.or.o}" stroke-width="1.4"/>
 <g class="conf" style="transform-origin:215px 304px">
  ${cube(215, 300, 130, { h: 112, dp: 36, face: false })}
  <g class="eyes"><ellipse cx="189" cy="240" rx="13" ry="16" fill="#fff" stroke="${PAL.or.o}" stroke-width="1.4"/><ellipse cx="241" cy="240" rx="13" ry="16" fill="#fff" stroke="${PAL.or.o}" stroke-width="1.4"/>
   <g class="look"><circle cx="189" cy="240" r="6.5" fill="#1a1209"/><circle cx="241" cy="240" r="6.5" fill="#1a1209"/><circle cx="187" cy="237.5" r="2" fill="#fff"/><circle cx="239" cy="237.5" r="2" fill="#fff"/></g></g>
  <path d="M175 216L200 210" stroke="#1a1209" stroke-width="3.5" stroke-linecap="round" class="brow"/><path d="M229 212L254 214" stroke="#1a1209" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M196 274q7-7 14 0t14 0t14 0" stroke="#1a1209" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M150 262L112 222" stroke="${PAL.or.s}" stroke-width="13" stroke-linecap="round" fill="none"/>
  <g class="fore" style="transform-origin:112px 222px"><path d="M112 222L124 168" stroke="${PAL.or.s}" stroke-width="13" stroke-linecap="round" fill="none"/>
   <path d="M116 150L150 176L156 172L124 144Z" fill="#f2c94c" stroke="#8a6d12" stroke-width="1.2" stroke-linejoin="round"/><path d="M150 176L158 182L156 172Z" fill="#2a1d12"/><path d="M116 150L124 144L128 152Z" fill="#e8895a"/>
   <circle cx="123" cy="162" r="8" fill="${PAL.or.f}" stroke="${PAL.or.o}" stroke-width="1.4"/></g></g>
 <g class="q" style="transform-origin:300px 90px"><text x="296" y="112" class="qm">?</text></g>
 <g class="q q2" style="transform-origin:340px 60px"><text x="332" y="72" class="qm s">?</text></g></svg>`;
const checklistCss = `
.nmx{font:700 21px Georgia,serif;fill:#1f3344}
.qm{font:700 54px Georgia,serif;fill:${GOLD}}.qm.s{font-size:34px;opacity:.8}
.conf{animation:conf 5s ease-in-out infinite}
@keyframes conf{0%,100%{transform:rotate(-2.2deg)}50%{transform:rotate(2.2deg)}}
.fore{animation:scr 4s ease-in-out infinite}
@keyframes scr{0%,8%{transform:rotate(0)}12%{transform:rotate(-9deg)}16%{transform:rotate(5deg)}20%{transform:rotate(-9deg)}24%{transform:rotate(5deg)}28%{transform:rotate(-9deg)}32%{transform:rotate(4deg)}36%,100%{transform:rotate(0)}}
.look{animation:look 6s ease-in-out infinite}
@keyframes look{0%,100%{transform:translate(0,0)}15%{transform:translate(5px,-4px)}35%{transform:translate(6px,0)}55%{transform:translate(6px,4px)}75%{transform:translate(4px,6px)}90%{transform:translate(0,-3px)}}
.brow{animation:brow 5s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes brow{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
.eyes{animation:blinkE 5.5s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes blinkE{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.15)}}
.q{animation:qb 2.4s ease-in-out infinite}.q2{animation-delay:-1.2s}
@keyframes qb{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-8px) rotate(6deg)}}
.board{animation:bd 5s ease-in-out infinite}
@keyframes bd{0%,100%{transform:rotate(0)}50%{transform:rotate(-1deg)}}`;

module.exports = {
  1: { svg: balance, css: COMMON + balanceCss },
  2: { svg: rings, css: COMMON + ringsCss },
  3: { svg: dots, css: COMMON + dotsCss },
  4: { svg: stairs, css: COMMON + stairsCss },
  5: { svg: checklist, css: COMMON + checklistCss },
};
