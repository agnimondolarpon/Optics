(function () {
  var b = document.getElementById("menu-btn"), m = document.getElementById("menu");
  function set(o) { b.setAttribute("aria-expanded", o); m.classList.toggle("open", o); }
  b.addEventListener("click", function () { set(b.getAttribute("aria-expanded") !== "true"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
  document.getElementById("year").textContent = new Date().getFullYear();
  var btns = document.querySelectorAll("[data-set]");
  function lang(l) {
    document.querySelectorAll("[data-lang]").forEach(function (s) { s.hidden = s.dataset.lang !== l; });
    btns.forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.set === l); });
    document.documentElement.lang = l;
  }
  if (btns.length) {
    btns.forEach(function (x) { x.addEventListener("click", function () { history.replaceState(null, "", "#" + x.dataset.set); lang(x.dataset.set); }); });
    lang(location.hash === "#bn" ? "bn" : "en");
  }
})();
