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
 document.getElementById('ill').innerHTML=ILL}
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
function illPlay(){app.classList.remove('ip');void app.offsetWidth;app.classList.add('ip');counters()}
function wordsPlay(){app.classList.remove('go');void app.offsetWidth;app.classList.add('go')}
function setOpen(o){app.classList.toggle('open',o);hd.setAttribute('aria-expanded',o?'true':'false');
 if(o){fitText();wordsPlay()}else{app.classList.remove('go');illPlay()}}
hd.onclick=function(){setOpen(!app.classList.contains('open'))};
addEventListener('resize',function(){if(app.classList.contains('open'))fitText()});
build();
if(/[?&]end/.test(Q)){app.classList.add('fin');setOpen(true)}
else if(/[?&]ill/.test(Q)){app.classList.add('fin');illPlay();document.querySelectorAll('#ill [data-to]').forEach(function(e){e.textContent=e.getAttribute('data-to')+(e.getAttribute('data-suf')||' %')})}
else if(/[?&]now/.test(Q)||!('IntersectionObserver' in window))illPlay();
else{var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();illPlay()}},{threshold:.3});io.observe(app)}
if(/[?&]size/.test(Q)){app.classList.add('open');tx.style.setProperty('--fs','20px');bd.style.overflow='visible';
 var need=hd.offsetHeight+tx.getBoundingClientRect().height+22+20+14+30;document.title='NEED='+Math.round(need)}
