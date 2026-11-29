// Illustrations shown while a panel is closed: looping Blender renders (sitio/_src/ill/illN.mp4 + illN.jpg),
// built from blender_ill/scene*.py. HTML overlays carry only the user's own figures and words (counters, captions).
const ov = (x, y, cls, txt, extra = '') => `<div class="ov ${cls}" style="left:${x}%;top:${y}%"${extra}>${txt}</div>`;
const num = (x, y, to, cls) => ov(x, y, 'num ' + cls, to + ' %', ` data-to="${to}" data-suf=" %"`);
const vid = (n, label) => `<div class="fr"><video class="iv" disablepictureinpicture disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback" tabindex="-1" muted loop playsinline preload="auto" poster="ill.jpg" aria-label="${label}"><source src="ill.mp4" type="video/mp4"></video>`;
const CSS = `
.fr{position:relative;flex:none}
.iv{pointer-events:none;display:block;width:100%;height:100%;object-fit:cover;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent),linear-gradient(180deg,transparent,#000 6%,#000 94%,transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent),linear-gradient(180deg,transparent,#000 6%,#000 94%,transparent);mask-composite:intersect}
.ov{position:absolute;transform:translate(-50%,-50%);color:#fff;font-family:Georgia,"Times New Roman",serif;text-align:center;white-space:nowrap;line-height:1.15;text-shadow:0 2px 10px #0009}
.ov.num{font-weight:700}
.ov.r2{font-size:4.1em}.ov.big{font-size:9.4em;color:#d2aa6a}
.ov.cp{font-size:2.05em;color:#98a9b5;font-weight:400}
`;
module.exports = {
  1: { svg: vid(1, 'Balanza con cajas: el inventario acumulado pesa más') + '</div>', css: CSS },
  2: { svg: vid(2, 'Una caja lanza esferas negras a otra caja pequeña entre dos anillos: 99,1 % y 20,2 %') +
      num(18.7, 27.7, '99,1', 'r2') + num(81.3, 27.7, '20,2', 'r2') +
      ov(18.7, 59, 'cp', 'sector empresarial formal') + ov(81.3, 59, 'cp', 'PIB nacional') + '</div>', css: CSS },
  3: { svg: vid(3, 'Cajitas entran a un edificio cuyas ventanas se encienden: 86,5 % del empleo en el sector privado') +
      num(27, 44, '86,5', 'big') + ov(27, 59, 'cp', 'del empleo en el') + ov(27, 66, 'cp', 'sector privado') + '</div>', css: CSS },
  4: { svg: vid(4, 'Escalera de cuatro subtemas con una caja saltando entre los peldaños') + '</div>', css: CSS },
  5: { svg: vid(5, 'Una caja confundida se rasca la cabeza frente a la lista de verificación del equipo') + '</div>', css: CSS },
};
