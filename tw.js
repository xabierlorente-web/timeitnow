/* TimeIt widget: temporizador/secuencia en páginas web. data-p = [[etiqueta,segundos],...], data-t = textos, data-adj = 1 para ±1 min */
(function(){
var ac=null;function ctx(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state=="suspended")ac.resume()}catch(e){}return ac}
function tone(f,d,n,gap){var a=ctx();if(!a)return;for(var i=0;i<n;i++){var o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*gap;o.frequency.value=f;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.5,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d+.02)}}
function vib(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
function fmt(s){s=Math.max(0,Math.ceil(s));var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+":"+(m<10?"0":""):(m<10?"0":""))+m+":"+(x<10?"0":"")+x}
var wl=null;function wake(on){try{if(on&&navigator.wakeLock&&!wl)navigator.wakeLock.request("screen").then(function(w){wl=w;w.addEventListener&&w.addEventListener("release",function(){wl=null})}).catch(function(){});else if(!on&&wl){wl.release();wl=null}}catch(e){}}
var T0=document.title;
function init(el){
 var P=JSON.parse(el.getAttribute("data-p")),X=JSON.parse(el.getAttribute("data-t")),adj=el.hasAttribute("data-adj");
 var multi=P.length>1,i=0,L=P[0][1],E=0,R=0,iv=0;
 el.innerHTML=(multi?'<div class="ph"></div>':'')+'<div class="t"></div>'+(multi?'<div class="rd"></div>':'')+'<div class="ctl"><button class="st"></button><button class="sc">'+X.rs+'</button></div>'+(adj?'<div class="adj"><button data-d="-60">−1 min</button><button data-d="60">+1 min</button><button class="fs">'+X.fs+'</button></div>':'<div class="adj"><button class="fs">'+X.fs+'</button></div>');
 var q=function(s){return el.querySelector(s)},t=q(".t"),b=q(".st"),ph=q(".ph"),rd=q(".rd");
 function draw(){t.textContent=fmt(L);if(multi){ph.textContent=P[i][0];rd.textContent=P[i][2]?(el.getAttribute("data-rl")||"")+P[i][2]+" / "+P[P.length-1][2]:(i+1)+" / "+P.length}b.textContent=R?X.pa:(L<P[i][1]||i>0)&&L>0?X.go2:X.st;document.title=R?fmt(L)+(multi?" · "+P[i][0]:"")+" · "+T0:T0}
 function end(){R=0;clearInterval(iv);t.classList.add("end");L=0;draw();if(multi)ph.textContent=X.end;document.title=X.end+" · "+T0;tone(880,.28,6,.35);vib([300,150,300,150,600]);wake(0);b.textContent=X.st}
 function tick(){L=(E-Date.now())/1000;if(L<=0){if(i<P.length-1){i++;L=P[i][1];E=Date.now()+L*1000;tone(i%2?660:990,.25,2,.3);vib(200)}else return end()}draw()}
 b.onclick=function(){ctx();if(R){R=0;clearInterval(iv);L=(E-Date.now())/1000;wake(0);draw();return}if(L<=0){i=0;L=P[0][1]}t.classList.remove("end");R=1;E=Date.now()+L*1000;iv=setInterval(tick,200);wake(1);if(multi)tone(990,.2,1,.3);draw();try{navigator.sendBeacon&&el.getAttribute("data-k")&&navigator.sendBeacon("https://timeitnow.timeit-site.workers.dev/api/e",JSON.stringify({e:"try",id:Math.random().toString(16).slice(2,18).padEnd(16,"0"),l:document.documentElement.lang,p:0,x:el.getAttribute("data-k")}))}catch(e){}};
 q(".sc").onclick=function(){R=0;clearInterval(iv);i=0;L=P[0][1];t.classList.remove("end");wake(0);draw()};
 [].forEach.call(el.querySelectorAll("[data-d]"),function(x){x.onclick=function(){var d=+x.getAttribute("data-d"),n=Math.max(60,Math.min(35940,P[0][1]+d));d=n-P[0][1];P[0][1]=n;if(R)E+=d*1000;else L=Math.max(0,L+d);draw()}});
 q(".fs").onclick=function(){try{if(document.fullscreenElement)document.exitFullscreen();else (el.requestFullscreen||el.webkitRequestFullscreen).call(el)}catch(e){}};
 document.addEventListener("visibilitychange",function(){if(R&&!document.hidden)wake(1)});
 draw()}
[].forEach.call(document.querySelectorAll(".tm[data-p]"),init);
/* cuenta atrás a fecha: data-to="MM-DD" */
[].forEach.call(document.querySelectorAll(".cd[data-to]"),function(el){var md=el.getAttribute("data-to").split("-"),X=JSON.parse(el.getAttribute("data-t"));
 function target(){var n=new Date(),y=n.getFullYear(),d=new Date(y,+md[0]-1,+md[1],0,0,0);if(d-n<-86400000)d=new Date(y+1,+md[0]-1,+md[1]);return d}
 function f(){var ms=target()-new Date();if(ms<=0&&ms>-86400000){el.innerHTML='<div class="cdd">'+X.today+'</div>';return}var s=Math.floor(ms/1000),D=Math.floor(s/86400),H=Math.floor(s%86400/3600),M=Math.floor(s%3600/60),S=s%60;
  el.innerHTML='<div class="cdg"><div><b>'+D+'</b><span>'+X.d+'</span></div><div><b>'+H+'</b><span>'+X.h+'</span></div><div><b>'+M+'</b><span>'+X.m+'</span></div><div><b>'+S+'</b><span>'+X.s+'</span></div></div>'}
 f();setInterval(f,1000)});
})();
