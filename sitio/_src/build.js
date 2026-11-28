// Generates sitio/p1..p5/index.html: one embed per paragraph = a collapsible panel.
// Closed: title bar + an animated illustration. Open: the user's own text with its own word animation.
// Text comes from the S array in sitio/presentacion/index.html (no new wording). Run: node sitio/_src/build.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const rd = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');
const src = fs.readFileSync(path.join(root, 'presentacion/index.html'), 'utf8');
const S = new Function('return ' + src.match(/var S=(\[[\s\S]*?\n\]);\s*\r?\nvar ESC/)[1])();
const ILL = require('./ill.js');
const variants = {}; // split variants.css on /*Vn*/ markers
rd('variants.css').split(/\/\*V(\d)\*\//).forEach((v, i, a) => { if (i % 2 === 1) variants[a[i]] = a[i + 1]; });
const RUNTIME = rd('runtime.js'), BASE = rd('style.css');

for (let i = 0; i < 5; i++) {
  const v = i + 1, s = S[i], dir = path.join(root, 'p' + v);
  fs.mkdirSync(dir, { recursive: true });
  const cfg = `var V=${v},TXT=${JSON.stringify(s.x)},ILL=${JSON.stringify(ILL[v].svg)};`;
  const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${s.t} · Equipo Nexus</title>
<style>${BASE}${variants[v]}${ILL[v].css}</style></head><body>
<main id="app"><button id="hd" aria-expanded="false" aria-controls="bd"><span>${s.t}</span><span class="chev" aria-hidden="true"></span></button>
<div id="stage"><div id="ill" aria-hidden="false"></div><div id="bd"><div id="tx"></div></div></div></main>
<script>${RUNTIME.replace('/*CFG*/', cfg)}</script></body></html>`;
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  for (const [a, b] of [['ill' + v + '.mp4', 'ill.mp4'], ['ill' + v + '.jpg', 'ill.jpg']]) if (fs.existsSync(path.join(__dirname, 'ill', a))) fs.copyFileSync(path.join(__dirname, 'ill', a), path.join(dir, b));
  console.log('p' + v, s.t);
}
