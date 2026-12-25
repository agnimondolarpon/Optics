(function(){
function trace(i,A,n){var r1=refract(i,1,n),r2=A-r1,e=refract(r2,n,1);return{r1:r1,r2:r2,e:e,d:e===null?null:i+e-A}}
function draw(){var A=+$("A").value,i=+$("i").value,n=+$("n").value,s=setup($("c")),x=s.x,H=s.h*.6,T=[s.w/2,s.h*.15],half=H*Math.tan(A*D/2),B=[T[0]-half,T[1]+H],C=[T[0]+half,T[1]+H];
x.fillStyle="#BCD1CA";x.beginPath();x.moveTo(T[0],T[1]);x.lineTo(B[0],B[1]);x.lineTo(C[0],C[1]);x.fill();
var P=[(T[0]+B[0])/2,(T[1]+B[1])/2],nl=Math.atan2(-Math.sin(A*D/2),-Math.cos(A*D/2)),L=s.w*.35;
function go(p,g,l){return[p[0]+l*Math.cos(g),p[1]+l*Math.sin(g)]}
path(x,[go(P,nl-i*D,L),P],"#141413");
var cols=$("white").checked?["#c62828","#ef6c00","#f9a825","#2e7d32","#0277bd","#283593","#6a1b9a"]:["#A3431F"];
cols.forEach(function(col,k){var t=trace(i,A,n+(cols.length>1?(k-3)*.008:0)),g=nl+Math.PI-t.r1*D,dx=Math.cos(g),dy=Math.sin(g);
 var ex=C[0]-T[0],ey=C[1]-T[1],den=dx*ey-dy*ex,q=((T[0]-P[0])*ey-(T[1]-P[1])*ex)/den,w=((T[0]-P[0])*dy-(T[1]-P[1])*dx)/den;
 if(!(q>0&&w>=0&&w<=1)){path(x,[P,go(P,g,H)],col,true);return}
 var Q=[P[0]+q*dx,P[1]+q*dy];path(x,[P,Q],col);
 if(t.e!==null)path(x,[Q,go(Q,-A*D/2+t.e*D,L)],col)});
var t=trace(i,A,n),a=n*Math.sin(A*D/2),dm=a<=1?2*Math.asin(a)/D-A:null;
cards([["r₁",num(t.r1)+"°"],["r₂",num(t.r2)+"°"],["নির্গমন কোণ e",t.e===null?"পূর্ণ অভ্যন্তরীণ প্রতিফলন":num(t.e)+"°"],["বিচ্যুতি δ",t.d===null?"নেই":num(t.d)+"°"],["ন্যূনতম বিচ্যুতি δm",dm===null?"নেই":num(dm)+"° (i = "+num((A+dm)/2)+"°)"]])}
document.querySelectorAll("input").forEach(function(e){e.oninput=draw});window.onresize=draw;draw()})();
