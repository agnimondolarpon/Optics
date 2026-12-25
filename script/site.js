(function(){var b=document.getElementById("menu-btn"),m=document.getElementById("menu");
function set(o){b.setAttribute("aria-expanded",o);m.classList.toggle("open",o)}
b.onclick=function(){set(b.getAttribute("aria-expanded")!=="true")};
document.addEventListener("keydown",function(e){if(e.key==="Escape")set(false)})})();
/* custom dropdown: the hidden <select> still holds the value */
document.querySelectorAll("select").forEach(function(s){
var label=s.parentNode,name=label.firstChild.textContent.trim(),box=document.createElement("div"),btn=document.createElement("button"),list=document.createElement("div");
box.className="dd";btn.type="button";btn.className="dd-btn";btn.setAttribute("aria-haspopup","listbox");list.className="dd-list";list.setAttribute("role","listbox");list.setAttribute("aria-label",name);
var t=document.createElement("span");t.className="dd-label";t.textContent=name;
var items=[].map.call(s.options,function(o,i){var b=document.createElement("button");b.type="button";b.setAttribute("role","option");b.textContent=o.text;
b.onclick=function(){s.selectedIndex=i;sync();open(false);btn.focus();s.dispatchEvent(new Event("input"))};list.appendChild(b);return b});
function sync(){btn.textContent=s.options[s.selectedIndex].text;btn.setAttribute("aria-label",name+": "+btn.textContent);items.forEach(function(b,i){b.setAttribute("aria-selected",i===s.selectedIndex)})}
function open(o){list.hidden=!o;btn.setAttribute("aria-expanded",o);if(o)items[s.selectedIndex].focus()}
btn.onclick=function(){open(list.hidden)};
box.onkeydown=function(e){var i=items.indexOf(document.activeElement);
if(e.key==="Escape"){open(false);btn.focus()}
else if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(list.hidden)open(true);else items[(i+(e.key==="ArrowDown"?1:items.length-1))%items.length].focus()}};
box.addEventListener("focusout",function(e){if(!box.contains(e.relatedTarget))open(false)});
document.addEventListener("click",function(e){if(!box.contains(e.target))open(false)});
s.hidden=true;box.append(t,btn,list,s);label.replaceWith(box);sync();open(false)});
