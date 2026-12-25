(function(){function draw(){var n1=+$("n1").value,n2=+$("n2").value,i=+$("i").value,r=refract(i,n1,n2),s=setup($("c")),x=s.x,a=s.w/2,b=s.h/2,l=b*.9;
x.fillStyle=n1>n2?"#BCD1CA":"#E8E6DC";x.fillRect(0,0,s.w,b);x.fillStyle=n2>n1?"#BCD1CA":"#E8E6DC";x.fillRect(0,b,s.w,b);
function at(g,k){return[a+l*Math.sin(g*D),b+k*l*Math.cos(g*D)]}
path(x,[[a,0],[a,s.h]],"#5E5D59",true);path(x,[at(-i,-1),[a,b]],"#A3431F");path(x,[[a,b],r===null?at(i,-1):at(r,1)],"#141413");
cards([["আপতন কোণ",i+"°"],[r===null?"প্রতিফলন কোণ":"প্রতিসরণ কোণ",num(r===null?i:r)+"°"],["সংকট কোণ",n1>n2?num(Math.asin(n2/n1)/D)+"°":"নেই (হালকা থেকে ঘন)"],["অবস্থা",r===null?"পূর্ণ অভ্যন্তরীণ প্রতিফলন":"প্রতিসরণ"],["আপাত গভীরতা (বস্তু প্রথম মাধ্যমে, উপর থেকে দেখা)",num($("d").value*n2/n1)+" cm"]])}
document.querySelectorAll("input,select").forEach(function(e){e.oninput=function(){if(e.type==="range")e.value=Math.round(e.value);draw()}});window.onresize=draw;draw()})();
