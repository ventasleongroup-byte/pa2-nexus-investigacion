const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const C=['#4fc3f7','#ffd54f','#81c784','#ff8a65'];
const N=[[120,78],[880,66],[150,262],[860,258]];
const L=[[0,1],[1,3],[3,2],[2,0],[0,3],[1,2]];
const lines=L.map(([a,b],i)=>`<path class="ln" style="--i:${i}" pathLength="1" d="M${N[a]} L${N[b]}" stroke="url(#g${a}${b})"/>`).join('');
const defs=L.map(([a,b])=>`<linearGradient id="g${a}${b}" gradientUnits="userSpaceOnUse" x1="${N[a][0]}" y1="${N[a][1]}" x2="${N[b][0]}" y2="${N[b][1]}"><stop offset="0" stop-color="${C[a]}"/><stop offset="1" stop-color="${C[b]}"/></linearGradient>`).join('');
const pulses=L.map(([a,b],i)=>`<circle r="3.5" fill="#fff" opacity="0"><animate attributeName="opacity" values="0;.9;.9;0" keyTimes="0;.1;.9;1" dur="${4+i*.6}s" begin="${3+i*.7}s" repeatCount="indefinite"/><animateMotion dur="${4+i*.6}s" begin="${3+i*.7}s" repeatCount="indefinite" path="M${N[a]} L${N[b]}"/></circle>`).join('');
const nodes=N.map(([x,y],i)=>`<g class="nd" style="--i:${i};transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="22" fill="${C[i]}" opacity=".16"/><circle cx="${x}" cy="${y}" r="9" fill="${C[i]}"/><circle class="rp" cx="${x}" cy="${y}" r="9" fill="none" stroke="${C[i]}" stroke-width="2" style="--i:${i}"/></g>`).join('');
const word=(w,off)=>w.split('').map((ch,i)=>{const k=(i+off)%4;const dx=[-60,0,60,0][k],dy=[0,-46,0,46][k];return `<span class="ch" style="--i:${i+off};--dx:${dx}px;--dy:${dy}px">${ch}</span>`}).join('');
const html=`<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Aprendizaje colaborativo · Equipo Nexus</title><style>
*{margin:0;padding:0;box-sizing:border-box}html,body{height:100%;overflow:hidden;background:#24272b}
#st{position:absolute;left:0;top:0;width:1000px;height:320px;transform-origin:0 0;background:radial-gradient(ellipse at 50% 45%,#34383d,#1d2023 75%);overflow:hidden;font-family:Roboto,"Segoe UI",Arial,sans-serif}
svg{position:absolute;inset:0;width:1000px;height:320px}
.sh{fill:#fff;opacity:.035}
.ln{fill:none;stroke-width:1.6;stroke-dasharray:1;stroke-dashoffset:1;opacity:.55}
.go .ln{animation:draw 1.6s calc(1.6s + var(--i)*.25s) cubic-bezier(.4,.1,.2,1) forwards}
@keyframes draw{to{stroke-dashoffset:0}}
.nd{opacity:0;transform:scale(.4)}.go .nd{animation:pop .7s calc(.3s + var(--i)*.2s) cubic-bezier(.2,.9,.3,1.3) forwards}
@keyframes pop{to{opacity:1;transform:none}}
.rp{opacity:0;transform-box:fill-box;transform-origin:center}.go .rp{animation:ring 3.6s calc(2.4s + var(--i)*.9s) ease-out infinite}
@keyframes ring{0%{opacity:.8;transform:scale(1)}70%,100%{opacity:0;transform:scale(3.4)}}
h1{position:absolute;left:0;right:0;top:50px;text-align:center;font-weight:300;font-size:92px;line-height:96px;color:#fff;letter-spacing:.01em}
h1 span.l{display:block}
.ch{display:inline-block;opacity:0;transform:translate(var(--dx),var(--dy))}
.go .ch{animation:join .8s calc(.5s + var(--i)*.05s) cubic-bezier(.2,.8,.2,1) forwards}
@keyframes join{to{opacity:1;transform:none}}
.ul{position:absolute;left:300px;top:262px;width:400px;height:4px;display:flex;gap:0}
.ul i{flex:1;transform:scaleX(0);transform-origin:50% 50%;opacity:0}
.go .ul i{animation:seg .7s calc(1.9s + var(--i)*.22s) cubic-bezier(.2,.8,.2,1) forwards}
@keyframes seg{from{transform:scaleX(0);opacity:0}to{transform:none;opacity:1}}
</style></head><body><div id="st"><svg viewBox="0 0 1000 320" aria-hidden="true"><defs>${defs}</defs>
<path class="sh" d="M0 320 L260 0 L420 0 L160 320Z"/><path class="sh" d="M1000 0 L760 320 L620 320 L860 0Z"/><circle class="sh" cx="500" cy="380" r="210"/>
${lines}${pulses}${nodes}</svg>
<h1 aria-label="Aprendizaje colaborativo"><span class="l">${word('Aprendizaje',0)}</span><span class="l">${word('colaborativo',3)}</span></h1>
<div class="ul">${C.map((c,i)=>`<i style="--i:${i};background:${c}"></i>`).join('')}</div></div>
<script>var st=document.getElementById('st'),H=document.documentElement;
function fit(){var s=Math.min(innerWidth/1000,innerHeight/320);st.style.transform='translate('+(innerWidth-1000*s)/2+'px,'+(innerHeight-320*s)/2+'px) scale('+s+')'}
fit();addEventListener('resize',fit);
if(/[?&]end/.test(location.search)){var z=document.createElement('style');z.textContent='*{animation:none!important}.ch,.nd{opacity:1!important;transform:none!important}.ln{stroke-dashoffset:0!important}.ul i{opacity:1!important;transform:none!important}';document.head.appendChild(z)}
else{H.className='go'}</script></body></html>`;
fs.mkdirSync(path.join(root,'co-titulo'),{recursive:true});fs.writeFileSync(path.join(root,'co-titulo/index.html'),html);
