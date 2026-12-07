/* Distribuciones (Z, t, χ², F): densidades, acumuladas, inversas y gráfico SVG. Sin dependencias. */
(function () {
  const LANCZOS = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  function lgamma(z) {
    if (z < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * z))) - lgamma(1 - z);
    z -= 1; let x = LANCZOS[0];
    for (let i = 1; i < 9; i++) x += LANCZOS[i] / (z + i);
    const t = z + 7.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }
  function gammaP(a, x) { // gamma incompleta regularizada inferior
    if (x <= 0) return 0;
    if (x < a + 1) {
      let ap = a, sum = 1 / a, del = sum;
      for (let n = 0; n < 500; n++) { ap++; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-15) break; }
      return sum * Math.exp(-x + a * Math.log(x) - lgamma(a));
    }
    let b = x + 1 - a, c = 1 / 1e-300, d = 1 / b, h = d;
    for (let i = 1; i < 500; i++) {
      const an = -i * (i - a); b += 2;
      d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300;
      c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300;
      d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-15) break;
    }
    return 1 - Math.exp(-x + a * Math.log(x) - lgamma(a)) * h;
  }
  function betacf(a, b, x) {
    const qab = a + b, qap = a + 1, qam = a - 1; let c = 1, d = 1 - qab * x / qap;
    if (Math.abs(d) < 1e-300) d = 1e-300; d = 1 / d; let h = d;
    for (let m = 1; m <= 500; m++) {
      const m2 = 2 * m; let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300;
      d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300;
      d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-15) break;
    }
    return h;
  }
  function ibeta(x, a, b) { // beta incompleta regularizada
    if (x <= 0) return 0; if (x >= 1) return 1;
    const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b;
  }
  const D = {
    z: {
      pdf: (x) => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI),
      cdf: (x) => x >= 0 ? 0.5 + 0.5 * gammaP(0.5, x * x / 2) : 0.5 - 0.5 * gammaP(0.5, x * x / 2),
      sym: true, lo: -4.2, hi: 4.2,
    },
    t: {
      pdf: (x, v) => Math.exp(lgamma((v + 1) / 2) - lgamma(v / 2) - 0.5 * Math.log(v * Math.PI) - (v + 1) / 2 * Math.log(1 + x * x / v)),
      cdf: (x, v) => { const ib = ibeta(v / (v + x * x), v / 2, 0.5); return x >= 0 ? 1 - 0.5 * ib : 0.5 * ib; },
      sym: true, lo: -4.5, hi: 4.5,
    },
    chi2: {
      pdf: (x, k) => x <= 0 ? 0 : Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.log(2) - lgamma(k / 2)),
      cdf: (x, k) => gammaP(k / 2, x / 2), sym: false, lo: 0,
    },
    F: {
      pdf: (x, a, b) => x <= 0 ? 0 : Math.exp(0.5 * (a * Math.log(a * x) + b * Math.log(b) - (a + b) * Math.log(a * x + b)) - Math.log(x) - (lgamma(a / 2) + lgamma(b / 2) - lgamma((a + b) / 2))),
      cdf: (x, a, b) => x <= 0 ? 0 : ibeta(a * x / (a * x + b), a / 2, b / 2), sym: false, lo: 0,
    },
  };
  function cdf(dist, x, p1, p2) { return D[dist].cdf(x, p1, p2); }
  function pdf(dist, x, p1, p2) { return D[dist].pdf(x, p1, p2); }
  function ppf(dist, p, p1, p2) {
    let lo = dist === 'z' || dist === 't' ? -60 : 0, hi = dist === 'z' || dist === 't' ? 60 : 10;
    if (lo === 0) while (cdf(dist, hi, p1, p2) < p && hi < 1e7) hi *= 2;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (cdf(dist, m, p1, p2) < p) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  /* p-valor según cola. tail: 'two' | 'left' | 'right' */
  function pvalue(dist, obs, tail, p1, p2) {
    const F = cdf(dist, obs, p1, p2);
    if (tail === 'left') return F;
    if (tail === 'right') return 1 - F;
    if (D[dist].sym) return 2 * Math.min(F, 1 - F);
    return Math.min(1, 2 * Math.min(F, 1 - F));
  }
  function criticals(dist, alpha, tail, p1, p2) {
    if (tail === 'left') return { li: ppf(dist, alpha, p1, p2) };
    if (tail === 'right') return { ls: ppf(dist, 1 - alpha, p1, p2) };
    return { li: ppf(dist, alpha / 2, p1, p2), ls: ppf(dist, 1 - alpha / 2, p1, p2) };
  }
  const fmt = (x, d = 3) => {
    if (!isFinite(x)) return '∞';
    if (Math.abs(x) > 0 && Math.abs(x) < 0.0001) return '< 0,0001';
    return x.toFixed(d).replace('.', ',');
  };
  /* Gráfico SVG de la distribución con zona de rechazo sombreada y estadístico observado */
  function curveSVG(o) {
    const { dist, df1, df2, tail = 'two', alpha = 0.05, obs, label } = o;
    const W = 680, H = 230, PL = 18, PR = 18, PT = 22, PB = 42;
    const cr = criticals(dist, alpha, tail, df1, df2);
    let lo, hi;
    if (D[dist].sym) { lo = D[dist].lo; hi = D[dist].hi; if (obs != null) { lo = Math.min(lo, -Math.abs(obs) - 0.6); hi = Math.max(hi, Math.abs(obs) + 0.6); } }
    else { lo = 0; hi = Math.max(ppf(dist, 0.997, df1, df2), (cr.ls || 0) * 1.25); if (obs != null) hi = Math.max(hi, obs * 1.12); hi = Math.min(hi, Math.max((cr.ls || 1) * 3, obs != null ? obs * 1.12 : 0, ppf(dist, 0.997, df1, df2))); }
    const N = 240, pts = [];
    for (let i = 0; i <= N; i++) { const x = lo + (hi - lo) * i / N; let y = pdf(dist, D[dist].sym ? x : Math.max(x, 1e-6), df1, df2); pts.push([x, isFinite(y) ? y : 0]); }
    const cutoff = lo + (hi - lo) * 0.03;
    let ymax = Math.max(...pts.filter(p => p[0] >= cutoff || D[dist].sym).map(p => p[1]));
    ymax *= 1.08;
    const sx = (x) => PL + (x - lo) / (hi - lo) * (W - PL - PR);
    const sy = (y) => H - PB - Math.min(y, ymax) / ymax * (H - PB - PT);
    const path = pts.map((p, i) => (i ? 'L' : 'M') + sx(p[0]).toFixed(1) + ' ' + sy(p[1]).toFixed(1)).join(' ');
    const area = (a, b) => {
      const seg = pts.filter(p => p[0] >= a && p[0] <= b);
      if (!seg.length) return '';
      return 'M' + sx(seg[0][0]).toFixed(1) + ' ' + sy(0) + ' ' + seg.map(p => 'L' + sx(p[0]).toFixed(1) + ' ' + sy(p[1]).toFixed(1)).join(' ') + ' L' + sx(seg[seg.length - 1][0]).toFixed(1) + ' ' + sy(0) + ' Z';
    };
    let shade = '';
    if (cr.li != null) shade += `<path d="${area(lo, cr.li)}" class="rej"/>`;
    if (cr.ls != null) shade += `<path d="${area(cr.ls, hi)}" class="rej"/>`;
    const tick = (x, txt, cls = '') => `<g class="tick ${cls}"><line x1="${sx(x)}" x2="${sx(x)}" y1="${sy(0)}" y2="${sy(0) + 6}"/><text x="${sx(x)}" y="${sy(0) + 20}" text-anchor="middle">${txt}</text></g>`;
    let ticks = '';
    if (cr.li != null) ticks += tick(cr.li, fmt(cr.li), 'crit');
    if (cr.ls != null) ticks += tick(cr.ls, fmt(cr.ls), 'crit');
    let obsMark = '';
    if (obs != null && obs >= lo && obs <= hi) {
      const X = sx(obs);
      obsMark = `<g class="obs"><line x1="${X}" x2="${X}" y1="${PT - 6}" y2="${sy(0)}"/><text x="${Math.min(Math.max(X, 70), W - 70)}" y="${PT - 9}" text-anchor="middle">OBS = ${fmt(obs)}</text></g>`;
    } else if (obs != null) {
      obsMark = `<g class="obs"><text x="${W - 20}" y="${PT - 9}" text-anchor="end">OBS = ${fmt(obs)} →</text></g>`;
    }
    const name = { z: 'N(0,1)', t: `t con ${df1} gl`, chi2: `χ² con ${df1} gl`, F: `F(${df1}; ${df2})` }[dist];
    const tailTxt = { two: 'bilateral', left: 'unilateral izquierda', right: 'unilateral derecha' }[tail];
    return `<figure class="curve"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${name}, ${tailTxt}, alfa ${alpha}">
      <line class="axis" x1="${PL}" x2="${W - PR}" y1="${sy(0)}" y2="${sy(0)}"/>
      ${shade}<path d="${path}" class="pdf"/>${ticks}${obsMark}
      <text class="cap" x="${PL}" y="${H - 6}">${name} · ${tailTxt} · NS = ${fmt(alpha, 2)}</text>
    </svg>${label ? `<figcaption>${label}</figcaption>` : ''}</figure>`;
  }
  window.Stats = { cdf, pdf, ppf, pvalue, criticals, curveSVG, fmt, ibeta, gammaP };
})();
