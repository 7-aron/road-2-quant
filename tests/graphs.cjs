/* Draws every graph at many settings and reports errors, missing numbers and labels that leave the picture. */
const fs = require('fs'), vm = require('vm'), path = require('path'), root = path.join(__dirname, '..');
const ctx = {document: {querySelector: () => null, querySelectorAll: () => []}, localStorage: {getItem: () => null, setItem() {}}, window: {}, console, setTimeout, clearTimeout, dispatchEvent() {}}; vm.createContext(ctx);
const files = ['js/core.js', 'js/visuals.js', 'js/plot.js', 'js/graphs-1.js', 'js/graphs-2.js', 'js/graphs-3.js', 'js/graphs-4.js', 'js/graphs-5.js'];
vm.runInContext(files.map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n') + `;globalThis.R=(${() => {
  const bad = [], alts = {product: [''], slopes: ['cube', 'lnx', 'sq'], tangent: ['sq', 'exp', 'sin', 'ln', 'cube'], riemann: ['sq', 'inv', 'exp'], surface: ['bowl', 'saddle', 'bell'], taylor: ['exp', 'sin', 'cos', 'ln', 'sqrt'], newton: ['sq', 'bad'], square: ['meet', 'sum', 'tri', 'prod']}; let n = 0;
  for (const name in GR) for (const f of alts[name] || (name === 'ode' ? ['decay', 'logistic', 'revert', 'linear', 'bell'] : name === 'dist' ? ['binom', 'geom', 'nbinom', 'pois', 'unif', 'normal', 'expo', 'gamma', 'beta'] : name === 'chain' ? ['weather', 'ruin', 'hh', 'ht', 'credit'] : name === 'payoff' ? ['+C100', '+C90,-C110', '+C100,+P100', '-C100,+S100', '+D100', '+C90,-2C100,+C110'] : [''])) {
    const a = {}; a[{ode: 'eq', dist: 'd', chain: 'c', payoff: 'legs'}[name] || 'f'] = f; if (!f) delete a.f; const d = GR[name](a), p = {}, st = {seed: 7, args: a};
    for (const c of d.ctl || []) if (c.k) p[c.k] = c.v;
    const go = (q, w, tag) => { n++; try { const v = typeof d.view === 'function' ? d.view(q, st, w) : d.view, h = v.square ? Math.min(w, 400) : typeof v.h === 'function' ? v.h(w) : v.h || 300, b = new Plot.B(v.square ? h : w, h, v); d.draw(b, q, st); const s = b.o.join('') + (d.read ? d.read(q, st) : ''); if (/NaN|undefined|Infinity/.test(s)) bad.push([name, f, tag, s.match(/.{0,70}(NaN|undefined|Infinity).{0,30}/)[0]]); for (const m of s.matchAll(/<text[^>]* x="([-\d.]+)" y="([-\d.]+)"/g)) if (+m[1] < -1 || +m[1] > b.w + 1 || +m[2] < 6 || +m[2] > h + 2) { bad.push([name, f, tag, 'label off the picture', m[0].slice(0, 90)]); break; } } catch (e) { bad.push([name, f, tag, String(e.stack).split('\n').slice(0, 2).join(' ')]); } };
    for (const w of [310, 700]) { go({...p}, w, 'start ' + w); for (const c of d.ctl || []) if (c.k) for (const v of c.opts ? c.opts.map(o => o[0]) : [c.min, c.max, (c.min + c.max) / 2].map(x => c.step ? +(Math.round((x - c.min) / c.step) * c.step + c.min).toFixed(6) : x)) go({...p, [c.k]: v}, w, c.k + '=' + v + ' ' + w); else c.go(st, p); }
  }
  return {n, graphs: Object.keys(GR).length, bad};
}})()`, ctx);
console.log(ctx.R.graphs + ' graphs, ' + ctx.R.n + ' drawings, ' + ctx.R.bad.length + ' problems'); ctx.R.bad.slice(0, 60).forEach(b => console.log(b.join(' | '))); process.exitCode = ctx.R.bad.length ? 1 : 0;
