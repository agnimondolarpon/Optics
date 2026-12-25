(function(){var c=document.getElementById("hero");function draw(){var w=c.clientWidth,h=c.clientHeight;c.width=w;c.height=h;var x=c.getContext("2d");x.lineWidth=3;
x.fillStyle="#141413";x.beginPath();x.moveTo(w/2,h*.1);x.lineTo(w*.25,h*.85);x.lineTo(w*.75,h*.85);x.fill();
function l(a,b,d,e,col){x.strokeStyle=col;x.beginPath();x.moveTo(a,b);x.lineTo(d,e);x.stroke()}
l(0,h*.62,w*.37,h*.5,"#C15F3C");["#c62828","#ef6c00","#f9a825","#2e7d32","#0277bd","#283593","#6a1b9a"].forEach(function(col,i){l(w*.37,h*.5,w*.62,h*(.46+i*.012),"#F0EEE6");l(w*.62,h*(.46+i*.012),w,h*(.4+i*.07),col)})}
window.addEventListener("resize",draw);draw()})();
