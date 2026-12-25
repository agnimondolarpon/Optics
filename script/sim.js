(function () {
  var $ = function (id) { return document.getElementById(id); };
  var lens = document.body.dataset.kind === "lens", type = "convex", inf = false;
  var c = $("c"), x = c.getContext("2d"), view = {};
  var fmt = function (n) { return isFinite(n) ? (Math.round(n * 10) / 10).toString() : "অসীম"; };
  function focal() {
    if (type === "plane") return Infinity;
    var s = type === "convex" ? 1 : -1;
    if (!lens) return -s * +$("R").value / 2;
    var k = (+$("nl").value / +$("nm").value - 1) * 2 / +$("R").value * s;
    return k ? 1 / k : Infinity;
  }
  function line(a, b, col, dash) {
    x.strokeStyle = col; x.setLineDash(dash ? [6, 5] : []); x.beginPath(); x.moveTo(view.X(a[0]), view.Y(a[1])); x.lineTo(view.X(b[0]), view.Y(b[1])); x.stroke();
  }
  function arrow(px, h, col, label, dash) {
    var d = h < 0 ? -1 : 1, a = view.X(px), t = view.Y(h);
    line([px, 0], [px, h], col, dash);
    x.fillStyle = col; x.beginPath(); x.moveTo(a, t); x.lineTo(a - 6, t + 10 * d); x.lineTo(a + 6, t + 10 * d); x.fill();
    x.fillText(label, a + 8, t + 4);
  }
  function draw() {
    var u = +$("u").value, h = +$("h").value, f = focal(), r = solve(inf ? Infinity : u, f, h);
    var W = c.clientWidth, H = c.clientHeight, k = window.devicePixelRatio || 1;
    c.width = W * k; c.height = H * k; x.setTransform(k, 0, 0, k, 0, 0); x.lineWidth = 2; x.font = "13px Figtree,sans-serif";
    var af = isFinite(f) ? Math.abs(f) : 20;
    var xm = 1.15 * Math.max(u, 2.2 * af, isFinite(r.v) ? Math.min(Math.abs(r.v), 4 * u + 2 * af) : 0);
    var ym = 1.4 * Math.max(h, isFinite(r.hi) ? Math.min(Math.abs(r.hi), 5 * h) : 0);
    view = { X: function (a) { return W / 2 + a / xm * W / 2; }, Y: function (b) { return H / 2 - b / ym * H / 2; }, xm: xm };
    line([-xm, 0], [xm, 0], "#D1CFC5");
    var top = ym * 0.85;
    x.lineWidth = 3;
    if (type === "plane") line([0, -top], [0, top], "#141413");
    else {
      var bulge = (type === "convex" ? 1 : -1) * 14;
      x.strokeStyle = "#141413"; x.setLineDash([]);
      [-1, 1].forEach(function (s) {
        if (!lens && s > 0) return;
        var edge = lens ? (type === "convex" ? 0 : 14) : (type === "convex" ? -14 : 14);
        var mid = lens ? bulge + edge : 0;
        x.beginPath(); x.moveTo(W / 2 + s * edge, view.Y(top));
        x.quadraticCurveTo(W / 2 + s * (2 * mid - edge), H / 2, W / 2 + s * edge, view.Y(-top)); x.stroke();
      });
      x.fillStyle = "#5E5D59";
      if (isFinite(f)) [[af, "F"], [2 * af, lens ? "2F" : "C"]].forEach(function (p) {
        [-1, 1].forEach(function (s) {
          if (!lens && s !== (type === "concave" ? -1 : 1)) return;
          x.fillRect(view.X(s * p[0]) - 2, H / 2 - 3, 4, 6); x.fillText(p[1], view.X(s * p[0]) - 6, H / 2 + 18);
        });
      });
    }
    x.lineWidth = 1.6;
    var I = isFinite(r.v) ? [lens ? r.v : -r.v, r.hi] : null, side = lens ? 1 : -1;
    var ys = [h, 0, type === "plane" || !isFinite(f) || Math.abs(u - f) < 0.5 ? h / 2 : -h * f / (u - f)];
    if (inf) ys = [h, 0, -h];
    ys.forEach(function (y, n) {
      if (Math.abs(y) > ym) return;
      var P = [0, y], col = ["#C15F3C", "#2E7D6B", "#6B5B95"][n];
      line(inf ? [-xm, y] : [-u, h], P, col);
      var d = !I ? [side * u, -h] : r.v > 0 ? [I[0], I[1] - y] : [-I[0], y - I[1]];
      var t = d[0] ? xm / Math.abs(d[0]) : 0;
      line(P, [d[0] * t, y + d[1] * t], col);
      if (I && r.v < 0) line(P, I, col, true);
    });
    x.lineWidth = 3;
    if (!inf) arrow(-u, h, "#141413", "বস্তু");
    if (I) { if (Math.abs(r.hi) > 0.05) arrow(I[0], r.hi, "#C15F3C", "বিম্ব", r.v < 0); else { x.fillStyle = "#C15F3C"; x.beginPath(); x.arc(view.X(I[0]), view.Y(0), 5, 0, 7); x.fill(); } }
    var nature = !I ? "বিম্ব অসীমে গঠিত" : (r.v > 0 ? "বাস্তব" : "অবাস্তব") + (inf ? ", অত্যন্ত খর্বিত (বিন্দুবৎ)" : (r.m < 0 ? ", উল্টো" : ", সোজা") + (Math.abs(Math.abs(r.m) - 1) < 0.02 ? ", সমান আকার" : Math.abs(r.m) > 1 ? ", বিবর্ধিত" : ", খর্বিত"));
    var rows = [["বস্তুর দূরত্ব u", inf ? "অসীম" : fmt(u) + " cm"], ["ফোকাস দূরত্ব f", fmt(f) + (isFinite(f) ? " cm" : "")], ["বিম্বের দূরত্ব v", fmt(r.v) + (I ? " cm" : "")], ["বিম্বের দৈর্ঘ্য", I ? fmt(Math.abs(r.hi)) + " cm" : "অসীম"], ["বিবর্ধন |m|", I ? (Math.round(Math.abs(r.m) * 100) / 100) : "অসীম"], ["প্রকৃতি", nature]];
    if (lens) rows.push(["ক্ষমতা P", isFinite(f) ? (Math.round(10000 / f) / 100) + " D" : "0 D"]);
    $("out").innerHTML = rows.map(function (a) { return '<div class="box"><small>' + a[0] + "</small><h3>" + a[1] + "</h3></div>"; }).join("");
    $("uv").textContent = u; $("hv").textContent = h; if (type !== "plane") $("Rv").textContent = $("R").value;
  }
  function press(sel, el) { document.querySelectorAll(sel + " button").forEach(function (b) { b.setAttribute("aria-pressed", b === el); }); }
  document.querySelectorAll("#types button").forEach(function (b) { b.onclick = function () { type = b.dataset.t; press("#types", b); draw(); }; });
  document.querySelectorAll("#presets button").forEach(function (b) {
    b.onclick = function () {
      var f = Math.abs(focal()); if (!isFinite(f)) f = 20;
      inf = b.dataset.p === "inf";
      if (!inf) $("u").value = Math.round(f * +b.dataset.p);
      press("#presets", b); draw();
    };
  });
  ["u", "h", "R", "nl", "nm"].forEach(function (id) { if ($(id)) $(id).addEventListener("input", function () { if (id === "u") inf = false; press("#presets"); draw(); }); });
  var drag = false;
  function move(e) { if (!drag) return; var b = c.getBoundingClientRect(), a = ((e.clientX - b.left) / b.width * 2 - 1) * view.xm; $("u").value = Math.round(-a); inf = false; press("#presets"); draw(); }
  c.onpointerdown = function (e) { drag = true; c.setPointerCapture(e.pointerId); };
  c.onpointermove = move; c.onpointerup = c.onpointercancel = function () { drag = false; };
  if ($("ai")) {
    var snell = function () {
      var i = +$("ai").value, n1 = +$("s1").value, n2 = +$("s2").value, r = refract(i, n1, n2);
      $("sn").innerHTML = "আপতন কোণ <b>" + i + "°</b> → " + (r === null ? "<b>পূর্ণ অভ্যন্তরীণ প্রতিফলন</b>" : "প্রতিসরণ কোণ <b>" + r.toFixed(1) + "°</b>") + (n1 > n2 ? " (সংকট কোণ " + (Math.asin(n2 / n1) * 180 / Math.PI).toFixed(1) + "°)" : "");
      var o = (r === null ? 180 - i : r) * Math.PI / 180, a = i * Math.PI / 180;
      $("sl").setAttribute("points", (150 - 90 * Math.sin(a)) + "," + (100 - 90 * Math.cos(a)) + " 150,100 " + (150 + 90 * Math.sin(o)) + "," + (100 + 90 * Math.cos(o)));
    };
    ["ai", "s1", "s2"].forEach(function (id) { $(id).addEventListener("input", snell); }); snell();
  }
  window.addEventListener("resize", draw); draw();
})();
