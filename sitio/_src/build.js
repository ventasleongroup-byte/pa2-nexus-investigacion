// Generates sitio/p1..p5/index.html: one embed per paragraph, each with its own text animation.
// Text comes from the user's own S array in sitio/presentacion/index.html (no new wording).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'presentacion/index.html'), 'utf8');
const m = src.match(/var S=(\[[\s\S]*?\n\]);\s*\r?\nvar ESC/);
const S = new Function('return ' + m[1])();

// W x H = design size of the embed (what to type in Sites). v = animation variant.
const CFG = [
  { v: 1, W: 600, H: 690 }, { v: 2, W: 600, H: 640 }, { v: 3, W: 600, H: 755 },
  { v: 4, W: 600, H: 720 }, { v: 5, W: 600, H: 665 },
];
const CSS = `
*{margin:0;padding:0;box-sizing:border-box}
html,body{height:100%;overflow:hidden;background:#0b1620}
:root{--bg:#0b1620;--card:#122433;--line:#22394b;--ink:#ecefe9;--mut:#98a9b5;--gold:#d2aa6a;--hl:#f2b880;--cite:#9ec1d8}
#st{position:absolute;left:0;top:0;transform-origin:0 0}
.card{position:absolute;inset:0;padding:34px 36px;color:var(--ink);font-family:Georgia,"Times New Roman",serif;
 background:radial-gradient(120% 80% at 80% 0%,#173247 0%,var(--card) 45%,var(--bg) 100%);border:1px solid var(--line);overflow:hidden}
.card:before{content:"";position:absolute;left:0;top:0;width:100%;height:3px;background:linear-gradient(90deg,#e8895a,var(--gold),transparent)}
h2{font:700 30px/1.15 Georgia,serif;letter-spacing:.01em;margin-bottom:8px;color:#fff}
.rule{height:2px;width:72px;background:var(--gold);margin:12px 0 22px;transform-origin:0 50%}
p,.sn{font-size:20px;line-height:1.6;color:var(--ink);margin-bottom:16px}
mark{background:none;color:var(--hl);font-weight:700}
cite{font-style:normal;color:var(--cite)}
.w{display:inline-block}
.tg{display:none}
#rp{position:absolute;right:12px;top:12px;width:32px;height:32px;border-radius:99px;border:1px solid #ffffff44;background:#0b162099;color:#fff;font:15px system-ui;cursor:pointer;opacity:.5;z-index:5}
#rp:hover{opacity:1}
.fin *,.fin *:before,.fin *:after{animation-duration:.001s!important;animation-delay:0s!important}
@media (prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.001s!important;animation-delay:0s!important}}
`;
const V = {
1: `/* ink: blur-in word by word + counting figures */
.w{opacity:0;filter:blur(4px);transform:translateY(10px)}
.go .w{animation:ink .75s cubic-bezier(.2,.7,.2,1) forwards;animation-delay:calc(var(--i)*38ms)}
@keyframes ink{to{opacity:1;filter:blur(0);transform:none}}
h2{opacity:0;letter-spacing:.28em}.go h2{animation:tin1 1s ease forwards}@keyframes tin1{to{opacity:1;letter-spacing:.01em}}
.rule{transform:scaleX(0)}.go .rule{animation:rl .8s .4s ease forwards}@keyframes rl{to{transform:none}}
mark{background:linear-gradient(var(--hl),var(--hl)) no-repeat 0 96%/0 2px}
.go mark{animation:sw .7s ease forwards;animation-delay:calc(var(--i)*38ms + 450ms)}@keyframes sw{to{background-size:100% 2px}}`,
2: `/* curtain: each sentence slides in as a block with a growing gold bar */
.sn{display:block;position:relative;padding-left:16px;opacity:0;transform:translateX(-26px);clip-path:inset(0 100% 0 0)}
.sn:before{content:"";position:absolute;left:0;top:.2em;bottom:.2em;width:3px;background:var(--gold);transform:scaleY(0);transform-origin:50% 0}
.go .sn{animation:cur 1s cubic-bezier(.2,.7,.2,1) forwards;animation-delay:calc(var(--k)*1500ms + 300ms)}
.go .sn:before{animation:bar .7s ease forwards;animation-delay:calc(var(--k)*1500ms + 300ms)}
@keyframes cur{to{opacity:1;transform:none;clip-path:inset(0 0 0 0)}}@keyframes bar{to{transform:none}}
h2{opacity:0;transform:translateX(-30px)}.go h2{animation:tin2 .8s ease forwards}@keyframes tin2{to{opacity:1;transform:none}}
.rule{transform:scaleX(0)}.go .rule{animation:rl .8s .3s ease forwards}@keyframes rl{to{transform:none}}
mark{background:linear-gradient(var(--hl),var(--hl)) no-repeat 0 96%/0 2px}
.go mark{animation:sw .7s ease forwards;animation-delay:calc(var(--k)*1500ms + 1000ms)}@keyframes sw{to{background-size:100% 2px}}`,
3: `/* flip: 3D flap of each word (rotateX) in a cascade */
.card{perspective:900px}
.w{opacity:0;transform:rotateX(-100deg);transform-origin:50% 100%}
.go .w{animation:flip .6s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(var(--i)*34ms)}
@keyframes flip{60%{opacity:1}to{opacity:1;transform:none}}
h2{opacity:0;transform:rotateX(-90deg);transform-origin:0 100%}.go h2{animation:tin3 .8s ease forwards}@keyframes tin3{to{opacity:1;transform:none}}
.rule{transform:scaleX(0)}.go .rule{animation:rl .8s .4s ease forwards}@keyframes rl{to{transform:none}}
.go mark{animation:gl 1.2s ease forwards;animation-delay:calc(var(--i)*34ms + 500ms)}@keyframes gl{50%{text-shadow:0 0 14px #f2b880aa}}`,
4: `/* stairs: words climb diagonally; a mini staircase fills as each author's name is read */
.w{opacity:0;transform:translate(-16px,24px)}
.go .w{animation:up .6s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(var(--i)*30ms)}
@keyframes up{to{opacity:1;transform:none}}
.w.nm{color:var(--gold);font-weight:700}
h2{opacity:0;transform:translateY(20px)}.go h2{animation:tin4 .8s ease forwards}@keyframes tin4{to{opacity:1;transform:none}}
.rule{transform:scaleX(0)}.go .rule{animation:rl .8s .4s ease forwards}@keyframes rl{to{transform:none}}
#es{position:absolute;right:56px;top:30px;display:flex;align-items:flex-end;gap:5px;height:48px}
#es i{display:block;width:16px;border-radius:2px 2px 0 0;background:#22394b;transition:background .5s,transform .5s}
#es i:nth-child(1){height:14px}#es i:nth-child(2){height:25px}#es i:nth-child(3){height:36px}#es i:nth-child(4){height:48px}
#es i.on{background:var(--gold);transform:translateY(-3px)}`,
5: `/* redaction: bars cover the words and slide away left to right */
.w{position:relative}
.w:after{content:"";position:absolute;left:-1px;right:-1px;top:.12em;bottom:.04em;background:#2c4458;transform-origin:100% 50%}
.go .w:after{animation:rd .5s cubic-bezier(.7,0,.2,1) forwards;animation-delay:calc(var(--i)*34ms)}
@keyframes rd{0%{transform:scaleX(1);background:#2c4458}35%{background:var(--gold)}100%{transform:scaleX(0);background:var(--gold)}}
h2{position:relative;display:inline-block}h2:after{content:"";position:absolute;inset:0;background:#2c4458;transform-origin:100% 50%}
.go h2:after{animation:rd .7s ease forwards}
.rule{transform:scaleX(0)}.go .rule{animation:rl .8s .5s ease forwards}@keyframes rl{to{transform:none}}
mark.ok:after{content:" \\2713";color:var(--gold);opacity:0}.go mark.ok:after{animation:ck .5s ease forwards;animation-delay:calc(var(--i)*34ms + 1100ms)}@keyframes ck{to{opacity:1}}`,
};
const JS = `
var W=__W__,H=__H__,V=__V__;
var TXT=__TXT__;
var st=document.getElementById('st'),card=document.getElementById('card'),Q=location.search;
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
var n=0,K=0;
function parse(s){var out=[],after=0;
 s.split(/(\\[\\[|\\]\\]|<<|>>|§\\d)/).forEach(function(t){
  if(t==='[['){out.push('<mark'+(V===5&&/verificada/.test(s)?' class="ok"':'')+' style="--i:'+n+'">')}
  else if(t===']]')out.push('</mark>');
  else if(t==='<<')out.push('<cite>');else if(t==='>>')out.push('</cite>');
  else if(/^§\\d$/.test(t)){out.push('<i class="tg" data-n="'+t[1]+'"></i>');after=1}
  else t.split(/(\\s+)/).forEach(function(w,j){if(!w)return;if(/^\\s+$/.test(w)){out.push(' ');return}
   if(j===0&&out.length>2&&/^<\\/(mark|cite)>$/.test(out[out.length-1])){var pm=w.match(/^[^\\s\\w«»(]+/);if(pm){out[out.length-2]=out[out.length-2].replace('</span>',esc(pm[0])+'</span>');w=w.slice(pm[0].length);if(!w)return}}
   out.push('<span class="w'+(after?' nm':'')+'" style="--i:'+(n++)+'">'+esc(w)+'</span>');after=0})});
 return out.join('')}
function build(){var h='';
 TXT.forEach(function(p){
  if(V===2){p.replace(/\\. /g,'.\\u0001').split('\\u0001').forEach(function(sn){h+='<span class="sn" style="--k:'+(K++)+'">'+parse(sn)+'</span>'})}
  else h+='<p>'+parse(p)+'</p>'});
 document.getElementById('tx').innerHTML=h}
function fit(){var s=Math.min(innerWidth/W,innerHeight/H);st.style.width=W+'px';st.style.height=H+'px';
 st.style.transform='translate('+(innerWidth-W*s)/2+'px,'+(innerHeight-H*s)/2+'px) scale('+s+')'}
var timers=[];
function counters(){timers.forEach(clearTimeout);timers=[];
 if(V!==1)return;
 document.querySelectorAll('mark .w').forEach(function(el){
  var t=el.getAttribute('data-t')||el.textContent;el.setAttribute('data-t',t);
  if(!/^\\d+,\\d$/.test(t))return;
  var end=parseFloat(t.replace(',','.')),i=+el.style.getPropertyValue('--i'),t0=i*38;
  el.textContent='0,0';
  timers.push(setTimeout(function(){var a=performance.now();(function f(){var k=Math.min(1,(performance.now()-a)/900);
   el.textContent=(end*(1-Math.pow(1-k,3))).toFixed(1).replace('.',',');if(k<1)requestAnimationFrame(f);else el.textContent=t})()},t0))})}
function stairs(){if(V!==4)return;
 var es=document.getElementById('es').children;[].forEach.call(es,function(e){e.classList.remove('on')});
 timers.forEach(clearTimeout);timers=[];
 document.querySelectorAll('.tg').forEach(function(g){var w=g.nextElementSibling;if(!w)return;
  var i=+w.style.getPropertyValue('--i'),k=+g.getAttribute('data-n');
  timers.push(setTimeout(function(){es[k]&&es[k].classList.add('on')},i*30+250))})}
function play(){card.classList.remove('go');void card.offsetWidth;card.classList.add('go');counters();stairs()}
build();fit();addEventListener('resize',fit);
if(/[?&]end/.test(Q)){card.classList.add('fin');card.classList.add('go');document.querySelectorAll('#es i').forEach(function(e){e.classList.add('on')})}
else if(/[?&]now/.test(Q)||!('IntersectionObserver' in window))play();
else{var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();play()}},{threshold:.3});io.observe(st)}
if(/[?&]size/.test(Q)){var tx=document.getElementById('tx'),k=st.getBoundingClientRect().height/H;document.title='NEED='+Math.round((tx.getBoundingClientRect().bottom-st.getBoundingClientRect().top)/k+16+34)}
document.getElementById('rp').onclick=play;
`;
CFG.forEach((c, i) => {
  const s = S[i], dir = path.join(root, 'p' + (i + 1));
  fs.mkdirSync(dir, { recursive: true });
  const js = JS.replace('__W__', c.W).replace('__H__', c.H).replace('__V__', c.v).replace('__TXT__', JSON.stringify(s.x));
  const es = c.v === 4 ? '<div id="es" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' : '';
  const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${s.t} · Equipo Nexus</title>
<style>${CSS}${V[c.v]}</style></head><body>
<div id="st"><div class="card" id="card">${es}<h2>${s.t}</h2><div class="rule"></div><div id="tx"></div></div>
<button id="rp" aria-label="Repetir animación" title="Repetir">↻</button></div>
<script>${js}</script></body></html>`;
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log('p' + (i + 1), s.t, c.W + 'x' + c.H);
});
