function solve(u, f, h) {
  var p = 1 / f - (u === Infinity ? 0 : 1 / u);
  if (Math.abs(p) < 1e-6) return { v: Infinity, m: Infinity, hi: Infinity };
  var v = 1 / p, m = u === Infinity ? 0 : -v / u;
  return { v: v, m: m, hi: m * h };
}
function refract(i, n1, n2) {
  var s = n1 * Math.sin(i * Math.PI / 180) / n2;
  return s > 1 ? null : Math.asin(s) * 180 / Math.PI;
}
if (typeof module !== "undefined") module.exports = { solve: solve, refract: refract };
