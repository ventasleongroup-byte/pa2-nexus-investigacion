// Animated illustrations shown while a panel is closed. Only figures and words taken from the team's own text.
// Each entry: svg (string) + css (animations keyed on .ip, which the runtime toggles).
const GOLD = '#d2aa6a', CU = '#e8895a', ST = '#7ea2bb', LN = '#22394b';

// 1 - balance: stock piling up on one pan, empty slot on the other (the "doble vertiente")
function box(x, y, d) {
  return `<g class="bxd" style="--d:${d}s"><rect x="${x}" y="${y}" width="26" height="26" rx="2" fill="${CU}" stroke="#8f4a22" stroke-width="1.5"/><path d="M${x} ${y + 9}h26" stroke="#8f4a22" stroke-width="1.5"/></g>`;
}
function pan(cx, inner, cls) {
  return `<g class="${cls}" style="transform-origin:${cx}px 80px">
   <path d="M${cx} 80L${cx - 42} 160M${cx} 80L${cx + 42} 160" stroke="${ST}" stroke-width="2" fill="none"/>
   <path d="M${cx - 58} 160h116q-8 26 -58 26q-50 0 -58 -26z" fill="${LN}" stroke="${ST}" stroke-width="2.5"/>${inner}</g>`;
}
const balance = `<svg viewBox="0 0 600 260" role="img" aria-label="Balanza con inventario acumulado en un platillo">
 <path d="M300 80V228M236 236h128" stroke="${ST}" stroke-width="5" stroke-linecap="round" fill="none"/>
 <g class="beam" style="transform-origin:300px 80px"><path d="M110 80H490" stroke="${GOLD}" stroke-width="7" stroke-linecap="round"/>
  ${pan(110, box(66, 134, .3) + box(94, 134, .55) + box(122, 134, .8) + box(80, 108, 1.05) + box(108, 108, 1.3) + box(94, 82, 1.55), 'pan pl')}
  ${pan(490, `<rect x="464" y="134" width="26" height="26" rx="2" fill="none" stroke="${ST}" stroke-width="2" stroke-dasharray="4 4" class="ghost"/><rect x="494" y="134" width="26" height="26" rx="2" fill="none" stroke="${ST}" stroke-width="2" stroke-dasharray="4 4" class="ghost"/>`, 'pan pr')}
 </g><circle cx="300" cy="80" r="10" fill="${GOLD}"/></svg>`;
const balanceCss = `
.bxd{opacity:0;transform:translateY(-34px)}
.ip .bxd{animation:drop .5s cubic-bezier(.3,1.4,.5,1) forwards;animation-delay:var(--d)}
@keyframes drop{to{opacity:1;transform:none}}
.ip .beam{animation:tilt 1.8s 1.9s cubic-bezier(.4,0,.2,1) forwards}
.ip .pl,.ip .pr{animation:keep 1.8s 1.9s cubic-bezier(.4,0,.2,1) forwards}
@keyframes tilt{to{transform:rotate(-7deg)}}@keyframes keep{to{transform:rotate(7deg)}}
.ip .ghost{animation:gh 1.6s 3.6s ease-in-out infinite}@keyframes gh{50%{opacity:.25}}`;

// 2 - two rings with the figures of the text: 99,1 % and 20,2 %
function ring(cx, val, label, id) {
  const C = 2 * Math.PI * 78;
  return `<g><circle cx="${cx}" cy="120" r="78" fill="none" stroke="${LN}" stroke-width="16"/>
   <circle class="rg" cx="${cx}" cy="120" r="78" fill="none" stroke="${id ? CU : GOLD}" stroke-width="16" stroke-linecap="round" transform="rotate(-90 ${cx} 120)" stroke-dasharray="${C.toFixed(1)}" style="--c:${C.toFixed(1)};--o:${(C * (1 - val / 100)).toFixed(1)}"/>
   <text class="num" x="${cx}" y="134" data-to="${String(val).replace('.', ',')}">0</text>
   <text class="cap" x="${cx}" y="238">${label}</text></g>`;
}
const rings = `<svg viewBox="0 0 600 260" role="img" aria-label="99,1 % del sector empresarial formal y 20,2 % del PIB">
 ${ring(170, 99.1, 'sector empresarial formal', 0)}${ring(430, 20.2, 'PIB nacional', 1)}</svg>`;
const ringsCss = `
.rg{stroke-dashoffset:var(--c)}
.ip .rg{animation:fillr 2.2s cubic-bezier(.3,.7,.2,1) forwards}@keyframes fillr{to{stroke-dashoffset:var(--o)}}`;

// 3 - 100 dots: 86,5 % of private-sector employment
function dots() {
  let s = '';
  for (let i = 0; i < 100; i++) {
    const x = 318 + (i % 10) * 27, y = 24 + Math.floor(i / 10) * 24;
    const cls = i < 86 ? 'dt on' : i === 86 ? 'dt half' : 'dt';
    s += `<circle class="${cls}" cx="${x}" cy="${y}" r="8.5" style="--i:${i}"/>`;
  }
  return s;
}
const people = `<svg viewBox="0 0 600 260" role="img" aria-label="86,5 % del empleo en el sector privado">
 <text class="num" x="150" y="128" style="font-size:66px;fill:${GOLD}" data-to="86,5" data-suf=" %">0</text>
 <text class="cap" x="150" y="166">del empleo en el</text><text class="cap" x="150" y="190">sector privado</text>
 ${dots()}</svg>`;
const peopleCss = `
.dt{fill:${LN}}
.ip .dt.on{animation:dotf .4s ease forwards;animation-delay:calc(var(--i)*22ms + .3s)}
.ip .dt.half{animation:doth .4s ease forwards;animation-delay:calc(var(--i)*22ms + .3s)}
@keyframes dotf{to{fill:${GOLD}}}@keyframes doth{to{fill:#8a7249}}`;

// 4 - staircase of the four members
const NAMES = ['Natali', 'Fabio', 'Marghiory', 'Franluis'];
function stairs() {
  return NAMES.map((n, i) => {
    const x = 60 + i * 120, h = 50 + i * 45, y = 226 - h;
    return `<g class="st" style="--i:${i};transform-origin:${x + 52}px 226px"><rect x="${x}" y="${y}" width="104" height="${h}" rx="3" fill="${i === 3 ? GOLD : '#2c4458'}" stroke="${GOLD}" stroke-width="1.5" opacity="${(0.55 + i * 0.15).toFixed(2)}"/>
     <text class="cap" x="${x + 52}" y="${y - 10}" style="fill:#ecefe9;font-size:19px;font-weight:700">${n}</text></g>`;
  }).join('') + `<path d="M40 226H560" stroke="${ST}" stroke-width="3" stroke-linecap="round"/>`;
}
const stairsSvg = `<svg viewBox="0 0 600 260" role="img" aria-label="Escala de madurez digital: Natali, Fabio, Marghiory y Franluis">${stairs()}</svg>`;
const stairsCss = `
.st{transform:scaleY(0);opacity:0}
.ip .st{animation:rise .8s cubic-bezier(.2,.9,.3,1.1) forwards;animation-delay:calc(var(--i)*.55s + .2s)}
@keyframes rise{to{transform:none;opacity:1}}`;

// 5 - document being checked line by line
function doc() {
  let s = `<rect x="180" y="14" width="240" height="232" rx="10" fill="#122433" stroke="${ST}" stroke-width="2"/>`;
  const w = [170, 140, 170, 120, 150];
  for (let i = 0; i < 5; i++) {
    const y = 50 + i * 36;
    s += `<rect x="204" y="${y}" width="${w[i]}" height="9" rx="4.5" fill="${LN}"/>
     <path class="ck" d="M386 ${y + 5}l7 7l14 -15" fill="none" stroke="${GOLD}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" pathLength="1" style="--i:${i}"/>`;
  }
  s += `<g class="mag"><circle cx="330" cy="40" r="26" fill="#0b162055" stroke="${GOLD}" stroke-width="5"/><path d="M349 59l22 22" stroke="${GOLD}" stroke-width="7" stroke-linecap="round"/></g>`;
  return s;
}
const docSvg = `<svg viewBox="0 0 600 260" role="img" aria-label="Documento revisado línea por línea">${doc()}</svg>`;
const docCss = `
.ck{stroke-dasharray:1;stroke-dashoffset:1}
.ip .ck{animation:draw .45s ease forwards;animation-delay:calc(var(--i)*.9s + .45s)}@keyframes draw{to{stroke-dashoffset:0}}
.ip .mag{animation:mag 4.6s ease-in-out forwards}
@keyframes mag{0%,8%{transform:translate(0,0)}20%,28%{transform:translate(-24px,36px)}40%,48%{transform:translate(0,72px)}60%,68%{transform:translate(-24px,108px)}80%,100%{transform:translate(0,144px)}}`;

module.exports = {
  1: { svg: balance, css: balanceCss }, 2: { svg: rings, css: ringsCss }, 3: { svg: people, css: peopleCss },
  4: { svg: stairsSvg, css: stairsCss }, 5: { svg: docSvg, css: docCss },
};
