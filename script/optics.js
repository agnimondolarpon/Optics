var D=Math.PI/180;
function $(id){return document.getElementById(id)}
function setup(c){var w=c.clientWidth,h=c.clientHeight,k=window.devicePixelRatio||1,x=c.getContext("2d");c.width=w*k;c.height=h*k;x.setTransform(k,0,0,k,0,0);x.font="14px Figtree,sans-serif";x.lineWidth=2;return{x:x,w:w,h:h}}
function path(x,p,col,dash){x.strokeStyle=col;x.setLineDash(dash?[6,5]:[]);x.beginPath();p.forEach(function(q,i){x[i?"lineTo":"moveTo"](q[0],q[1])});x.stroke()}
function cards(a){document.querySelectorAll("input[type=range]").forEach(function(e){$(e.id+"v").textContent=num(+e.value)});$("out").innerHTML=a.map(function(r){return'<div class="box"><small>'+r[0]+"</small><h3>"+r[1]+"</h3></div>"}).join("")}
function num(n){return isFinite(n)?String(Math.round(n*100)/100):"অসীম"}
function solve(u,f){var p=1/f-1/u;return Math.abs(p)<1e-9?Infinity:1/p}
function refract(i,n1,n2){var s=n1*Math.sin(i*D)/n2;return s>1?null:Math.asin(s)/D}
/* object distance that gives signed magnification m */
function objectFor(f,m){return f*(1-1/m)}
if(typeof module!=="undefined")module.exports={solve:solve,refract:refract,objectFor:objectFor};
