(function(){var b=document.getElementById("menu-btn"),m=document.getElementById("menu");
function set(o){b.setAttribute("aria-expanded",o);m.classList.toggle("open",o)}
b.onclick=function(){set(b.getAttribute("aria-expanded")!=="true")};
document.addEventListener("keydown",function(e){if(e.key==="Escape")set(false)})})();
