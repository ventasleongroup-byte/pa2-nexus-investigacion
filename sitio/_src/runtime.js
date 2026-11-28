/*CFG*/
var app=document.getElementById('app'),hd=document.getElementById('hd'),bd=document.getElementById('bd'),tx=document.getElementById('tx'),Q=location.search;
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
var n=0,K=0;
function parse(s){var out=[],after=0;
 s.split(/(\[\[|\]\]|<<|>>|§\d)/).forEach(function(t){
  if(t==='[['){out.push('<mark'+(V===5&&/verificada/.test(s)?' class="ok"':'')+' style="--i:'+n+'">')}
  else if(t===']]')out.push('</mark>');
  else if(t==='<<')out.push('<cite>');else if(t==='>>')out.push('</cite>');
  else if(/^§\d$/.test(t)){out.push('<i class="tg"></i>');after=1}
  else t.split(/(\s+)/).forEach(function(w,j){if(!w)return;if(/^\s+$/.test(w)){out.push(' ');return}
   if(j===0&&out.length>2&&/^<\/(mark|cite)>$/.test(out[out.length-1])){var pm=w.match(/^[^\s\w«»(]+/);if(pm){out[out.length-2]=out[out.length-2].replace('</span>',esc(pm[0])+'</span>');w=w.slice(pm[0].length);if(!w)return}}
   out.push('<span class="w'+(after?' nm':'')+'" style="--i:'+(n++)+'">'+esc(w)+'</span>');after=0})});
 return out.join('')}
function build(){var h='';
 TXT.forEach(function(p){
  if(V===2){p.replace(/\. /g,'.\u0001').split('\u0001').forEach(function(sn){h+='<span class="sn" style="--k:'+(K++)+'">'+parse(sn)+'</span>'})}
  else h+='<p>'+parse(p)+'</p>'});
 tx.innerHTML=h;
 document.getElementById('ill').innerHTML=ILL;fitIll()}
var AR=788/382;
function fitIll(){var il=document.getElementById('ill'),fr=il.querySelector('.fr');if(!fr)return;var w=Math.min(il.clientWidth,il.clientHeight*AR);fr.style.width=w+'px';fr.style.height=(w/AR)+'px';fr.style.fontSize=(w/100)+'px'}
function vids(on){var v=document.querySelector('#ill video');if(!v)return;if(on){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()}
/* largest text size (22..13 px) that fits the open panel without scrolling */
function fitText(){var fs=22;app.classList.add('meas');tx.style.setProperty('--fs',fs+'px');
 while(fs>13&&bd.scrollHeight>bd.clientHeight+1){fs--;tx.style.setProperty('--fs',fs+'px')}app.classList.remove('meas')}
var timers=[];
function counters(){timers.forEach(clearTimeout);timers=[];
 document.querySelectorAll('#ill [data-to]').forEach(function(el){
  var to=el.getAttribute('data-to'),suf=el.getAttribute('data-suf')||' %',end=parseFloat(to.replace(',','.')),dec=/,/.test(to)?1:0;
  el.textContent='0'+(dec?',0':'')+suf;
  timers.push(setTimeout(function(){var a=performance.now();(function f(){var k=Math.min(1,(performance.now()-a)/1800);
   el.textContent=(end*(1-Math.pow(1-k,3))).toFixed(dec).replace('.',',')+suf;if(k<1)requestAnimationFrame(f);else el.textContent=to+suf})()},300))})}
function illPlay(){app.classList.remove('ip');void app.offsetWidth;app.classList.add('ip');counters();vids(!app.classList.contains('open'))}
function wordsPlay(){app.classList.remove('go');void app.offsetWidth;app.classList.add('go')}
/* ---- pixel-art box on the toggle: waits, grabs the edge and pulls the panel down, then vanishes ---- */
var kid=document.createElement('div');kid.id='kid';kid.className='sit';
(function(){var M=['oooooooooooo','ollllttllllo','oaaaattaaaao','oaaaattaaaao','oaaaaaaaaaao','oaaaaaaaaaao','oaaaaddaaaao','oaaaaaaaaaao','oddddddddddo','oooooooooooo','..oo....oo..'],
 C={o:'#7a3a1c',a:'#e8895a',l:'#f6b684',d:'#c4683a',t:'#e9c98d'},r='<svg viewBox="-2 -6 16 19"><g class="arms"><rect x="-1" y="-5" width="1" height="7" fill="#7a3a1c"/><rect x="12" y="-5" width="1" height="7" fill="#7a3a1c"/><rect x="-1" y="-6" width="2" height="1" fill="#f6b684"/><rect x="11" y="-6" width="2" height="1" fill="#f6b684"/></g><g class="kb">';
 M.forEach(function(row,y){for(var x=0;x<12;x++){var c=row[x];if(c!=='.')r+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+C[c]+'"/>'}});
 r+='<g class="ey"><rect x="3" y="4" width="2" height="2" fill="#1a1209"/><rect x="7" y="4" width="2" height="2" fill="#1a1209"/><rect x="3" y="4" width="1" height="1" fill="#fff"/><rect x="7" y="4" width="1" height="1" fill="#fff"/></g></g></svg>';
 kid.innerHTML=r})();
app.appendChild(kid);
var ver=0,rm=false;
function rel(el){var a=app.getBoundingClientRect(),b=el.getBoundingClientRect();return{l:b.left-a.left,t:b.top-a.top,w:b.width,h:b.height}}
function sitPos(){var c=rel(document.querySelector('.chev'));return{x:c.l+c.w/2-24,y:c.t-57+8}}
function place(x,y,s,o){kid.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) scale('+s+')';kid.style.opacity=o}
function kidSit(){var p=sitPos();kid.className='sit';place(p.x,p.y,1,1)}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function run(d,f,done){var my=++ver,a=performance.now();(function s(n){if(my!==ver)return;var k=Math.min(1,(n-a)/d);f(k);if(k<1)requestAnimationFrame(s);else if(done)done()})(a)}
function openAnim(){var st=document.getElementById('stage'),s0=sitPos(),sr=rel(st),hx=sr.l+sr.w-64,hy=sr.t;
 bd.style.clipPath='inset(0 0 100% 0)';
 run(300,function(k){kid.className='sit';place(s0.x+(hx-s0.x)*k,s0.y+(hy-s0.y)*k-34*Math.sin(Math.PI*k),1,1)},function(){
  kid.className='hang';wordsPlay();
  run(1000,function(k){var p=ease(k);bd.style.clipPath='inset(0 0 '+((1-p)*100).toFixed(1)+'% 0)';place(hx,hy+p*(sr.h-20),1,1)},function(){
   bd.style.clipPath='';run(220,function(k){place(hx,hy+sr.h-20,1-k,1-k)},function(){kid.style.opacity=0})})})}
function closeAnim(){var p=sitPos();kid.className='sit';
 run(420,function(k){var b=1+.25*Math.sin(Math.PI*k);place(p.x,p.y+(1-ease(k))*30,Math.min(1,.2+k*1.2)*b/(b>1.05?1.05:1),k<.15?k/.15:1)},function(){kidSit()})}
function setOpen(o){app.classList.toggle('open',o);hd.setAttribute('aria-expanded',o?'true':'false');if(o)vids(false);
 if(o){fitText();if(rm||app.classList.contains('fin')){ver++;bd.style.clipPath='';kid.style.opacity=0;wordsPlay()}else openAnim()}
 else{app.classList.remove('go');bd.style.clipPath='';illPlay();if(rm||app.classList.contains('fin')){ver++;kidSit()}else closeAnim()}}
hd.onclick=function(){setOpen(!app.classList.contains('open'))};
addEventListener('resize',function(){fitIll();if(app.classList.contains('open'))fitText();else{ver++;kidSit()}});
build();kidSit();addEventListener('load',function(){if(!app.classList.contains('open')&&!/[?&]end/.test(Q)){ver++;kidSit()}});
if(/[?&]end/.test(Q)){app.classList.add('fin');setOpen(true)}
else if(/[?&]ill/.test(Q)){app.classList.add('fin');illPlay();document.querySelectorAll('#ill [data-to]').forEach(function(e){e.textContent=e.getAttribute('data-to')+(e.getAttribute('data-suf')||' %')})}
else if(/[?&]now/.test(Q)||!('IntersectionObserver' in window))illPlay();
else{var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();illPlay()}},{threshold:.3});io.observe(app)}
if(/[?&]size/.test(Q)){app.classList.add('open');tx.style.setProperty('--fs','20px');bd.style.overflow='visible';
 var need=hd.offsetHeight+tx.getBoundingClientRect().height+22+20+14+30;document.title='NEED='+Math.round(need)}
