(function(){
var lens=document.querySelector("[data-kind]").dataset.kind==="lens",c=$("c"),type=1,inf=false,scale=null,drag=false;
function focal(){if(!type)return Infinity;if(!lens)return type*$("R").value/2;var k=($("nl").value/$("nm").value-1)*2/$("R").value*type;return k?1/k:Infinity}
function draw(){
 var u=+$("u").value,h=+$("h").value,f=focal();
 $("Rbox").hidden=!type;$("presets").hidden=!type;
 if(!(u>0&&h>0&&+$("R").value>0))return;
 var v=inf?f:solve(u,f),m=inf?0:-v/u,hi=isFinite(v)&&!inf?m*h:0,side=lens?1:-1,a=isFinite(f)?Math.abs(f):20;
 var s=setup(c),x=s.x;
 if(!drag||!scale)scale={x:1.15*Math.max(inf?0:u,2.2*a,isFinite(v)?Math.min(Math.abs(v),5*a):0),y:1.4*Math.max(h,Math.min(Math.abs(hi),5*h))};
 function P(p,q){return[s.w/2+p/scale.x*s.w/2,s.h/2-q/scale.y*s.h/2]}
 function L(p,q,col,d){path(x,[P(p[0],p[1]),P(q[0],q[1])],col,d)}
 var X=scale.x,Y=scale.y;
 L([-X,0],[X,0],"#D1CFC5");L([0,-Y*.85],[0,Y*.85],"#141413");
 var cx=s.w/2,t=s.h*.075,b=s.h*.925;
 if(type){x.beginPath();x.setLineDash([]);x.strokeStyle="#141413";
  if(lens){var e=type>0?0:14,q=type>0?28:-14;[-1,1].forEach(function(k){x.moveTo(cx+k*e,t);x.quadraticCurveTo(cx+k*q,s.h/2,cx+k*e,b)});x.moveTo(cx-e,t);x.lineTo(cx+e,t);x.moveTo(cx-e,b);x.lineTo(cx+e,b)}
  else{x.moveTo(cx-type*16,t);x.quadraticCurveTo(cx+type*16,s.h/2,cx-type*16,b)}
  x.stroke();
  if(isFinite(f))[[1,"F"],[2,lens?"2F":"C"]].forEach(function(n){(lens?[-1,1]:[-type]).forEach(function(k){var p=P(k*n[0]*a,0);x.fillStyle="#5E5D59";x.fillRect(p[0]-2,p[1]-4,4,8);x.fillText(n[1],p[0]-6,p[1]+20)})})}
 var I=!inf&&isFinite(v)?[side*v,hi]:null;
 var ys=inf?[h,h/2,-h]:[h,0];if(!inf&&isFinite(f)&&Math.abs(u-f)>.5)ys.push(-h*f/(u-f));
 ys.forEach(function(y,n){
  if(Math.abs(y)>Y)return;var col=["#C15F3C","#2E7D6B","#6B5B95"][n],O=[0,y],d;
  L(inf?[-X,y]:[-u,h],O,col);
  if(inf){if(isFinite(f)){d=[side*f,-y];if(f<0){L(O,[side*f,0],col,true);d=[-d[0],-d[1]]}}else d=[side,0]}
  else if(I){d=v>0?[I[0],I[1]-y]:[-I[0],y-I[1]];if(v<0)L(O,I,col,true)}
  else d=[side*u,-h];
  var k=X/Math.abs(d[0]);L(O,[d[0]*k,y+d[1]*k],col)});
 function arrow(p,q,col,t){x.lineWidth=3;L([p,0],[p,q],col);var z=P(p,q),g=q<0?-1:1;x.fillStyle=col;x.beginPath();x.moveTo(z[0],z[1]);x.lineTo(z[0]-6,z[1]+10*g);x.lineTo(z[0]+6,z[1]+10*g);x.fill();x.fillText(t,z[0]+8,z[1]+4);x.lineWidth=2}
 if(!inf)arrow(-u,h,"#141413","বস্তু");if(I)arrow(I[0],hi,"#A3431F","বিম্ব");
 var nat=!isFinite(v)?"বিম্ব অসীমে":inf?(v>0?"বাস্তব, বিন্দুবৎ":"অবাস্তব, বিন্দুবৎ"):(v>0?"বাস্তব, উল্টো":"অবাস্তব, সোজা")+(Math.abs(Math.abs(m)-1)<.01?", সমান":Math.abs(m)>1?", বিবর্ধিত":", খর্বিত");
 var r=[["ফোকাস দূরত্ব f",num(f)+" cm"],["বিম্বের দূরত্ব v",num(v)+" cm"],["বিম্বের দৈর্ঘ্য",isFinite(v)?num(Math.abs(hi))+" cm":"অসীম"],["বিবর্ধন |m|",isFinite(v)?num(Math.abs(m)):"অসীম"],["প্রকৃতি",nat]];
 if(lens)r.push(["ক্ষমতা P",num(isFinite(f)?100/f:0)+" D"]);cards(r);
 var H=+$("H").value,o=[];
 if(H>0)[[-1,"বাস্তব উল্টো"],[1,"অবাস্তব সোজা"]].forEach(function(k){var M=k[0]*H/h,z=isFinite(f)?objectFor(f,M):0;if(z>0)o.push(k[1]+" বিম্ব: u = "+num(z)+" cm")});
 $("inv").textContent=o.join(" | ")||(!isFinite(f)&&H===h?"যেকোনো দূরত্বে (অবাস্তব, সমান)":"এই দৈর্ঘ্যের বিম্ব সম্ভব নয়।")}
function press(el){document.querySelectorAll("#presets button").forEach(function(b){b.setAttribute("aria-pressed",b===el)})}
document.querySelectorAll("#types button").forEach(function(b){b.onclick=function(){type=+b.dataset.v;inf=false;press();document.querySelectorAll("#types button").forEach(function(o){o.setAttribute("aria-pressed",o===b)});draw()}});
document.querySelectorAll("#presets button").forEach(function(b){b.onclick=function(){inf=b.dataset.p==="inf";var f=Math.abs(focal());if(!isFinite(f))return;if(!inf)$("u").value=+(f*b.dataset.p).toFixed(6);press(b);draw()}});
document.querySelectorAll("input,select").forEach(function(e){e.oninput=function(){if(e.id!=="H"&&e.id!=="h"){inf=false;press()}draw()}});
function move(e){if(!drag)return;var r=c.getBoundingClientRect(),p=((e.clientX-r.left)/r.width*2-1)*scale.x;$("u").value=Math.max(1,Math.round(-p));inf=false;press();draw()}
c.onpointerdown=function(e){drag=true;c.setPointerCapture(e.pointerId)};c.onpointermove=move;c.onpointerup=c.onpointercancel=function(){drag=false;draw()};
window.onresize=draw;draw()})();
