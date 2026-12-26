/* The graph engine. Each graph is a function in GR that returns its controls, its axes and how to draw itself.
   Plot.mount() puts it on the page with sliders, draggable points, a hover read-out and a live formula underneath.
   Everything is SVG drawn at the size of its box, so it stays sharp and follows light and dark mode. */
const GR = {};
const M = {
  Phi: x => Vis.Phi(x), phi: x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI),
  lg(x) { const g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, .1208650973866179e-2, -.5395239384953e-5]; let y = x, t = x + 5.5; t -= (x + .5) * Math.log(t); let s = 1.000000000190015; for (const c of g) s += c / ++y; return -t + Math.log(2.5066282746310005 * s / x); },
  C: (n, k) => k < 0 || k > n ? 0 : Math.round(Math.exp(M.lg(n + 1) - M.lg(k + 1) - M.lg(n - k + 1))),
  binom: (n, p, k) => p <= 0 ? +(k === 0) : p >= 1 ? +(k === n) : Math.exp(M.lg(n + 1) - M.lg(k + 1) - M.lg(n - k + 1) + k * Math.log(p) + (n - k) * Math.log(1 - p)),
  rng: seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; },
  gauss: r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()),
  bs(S, K, s, T, r = 0, q = 0, call = true) { const v = s * Math.sqrt(T); if (v < 1e-9) return Math.max((call ? 1 : -1) * (S * Math.exp(-q * T) - K * Math.exp(-r * T)), 0); const d1 = (Math.log(S / K) + (r - q + s * s / 2) * T) / v, d2 = d1 - v, k = call ? 1 : -1; return k * (S * Math.exp(-q * T) * M.Phi(k * d1) - K * Math.exp(-r * T) * M.Phi(k * d2)); },
};
const Plot = (() => {
  const f1 = (x, d = 2) => { if (!Number.isFinite(x)) return '∞'; const s = (Math.abs(x) >= 1e5 ? Math.round(x).toLocaleString('en-GB') : x.toFixed(d)); return (/\./.test(s) ? s.replace(/\.?0+$/, '') : s).replace(/^-0$/, '0'); };
  const lab = (x, d) => f1(x, d).replace('-', '−');
  function ticks(lo, hi, n) { const r = (hi - lo) / Math.max(1, n), p = 10 ** Math.floor(Math.log10(r)), m = r / p, s = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p, o = []; for (let x = Math.ceil(lo / s - 1e-9) * s; x <= hi + s * 1e-9; x += s) o.push(+x.toPrecision(10)); return o; }
  class B {
    constructor(w, h, v) { Object.assign(this, {w, h, v, o: [], series: [], handles: []}); const L = v.raw ? 0 : v.ylab === false ? 12 : 46, R = v.raw ? 0 : 14, T = v.raw ? 0 : v.yl ? 26 : 16, Bt = v.raw ? 0 : v.xl ? 42 : 28; this.box = [L, T, w - R, h - Bt]; }
    X(x) { if (this.v.raw) return x; const [a, b] = this.v.x, [l, , r] = this.box; return l + (x - a) / (b - a) * (r - l); }
    Y(y) { if (this.v.raw) return y; const [a, b] = this.v.y, [, t, , d] = this.box; return d - (y - a) / (b - a) * (d - t); }
    iX(p) { const [a, b] = this.v.x, [l, , r] = this.box; return a + (p - l) / (r - l) * (b - a); }
    iY(p) { const [a, b] = this.v.y, [, t, , d] = this.box; return a + (d - p) / (d - t) * (b - a); }
    raw(s) { this.o.push(s); return this; }
    axes() {
      const {v, box: [l, t, r, d]} = this, tx = v.xt || ticks(v.x[0], v.x[1], this.w < 460 ? 5 : 8), ty = v.yt || ticks(v.y[0], v.y[1], 5), fx = v.fx || (x => lab(x, 4)), fy = v.fy || (x => lab(x, 4));
      let s = ty.map(y => `<path class="g-grid" d="M${l} ${this.Y(y).toFixed(1)}H${r}"/>` + (v.ylab === false ? '' : `<text class="g-t" x="${l - 7}" y="${(this.Y(y) + 4).toFixed(1)}" text-anchor="end">${esc(fy(y))}</text>`)).join('');
      s += tx.map(x => `<text class="g-t" x="${this.X(x).toFixed(1)}" y="${d + 17}" text-anchor="middle">${esc(fx(x))}</text>`).join('');
      const y0 = clamp(0, v.y[0], v.y[1]); s += `<path class="g-axis" d="M${l} ${this.Y(y0).toFixed(1)}H${r}"/>`; if (v.x[0] < 0 && v.x[1] > 0 && !v.cat) s += `<path class="g-axis" d="M${this.X(0).toFixed(1)} ${t}V${d}"/>`;
      if (v.xl) s += `<text class="g-l" x="${(l + r) / 2}" y="${this.h - 5}" text-anchor="middle">${esc(v.xl)}</text>`; if (v.yl) s += `<text class="g-l" x="${v.ylab === false ? l : 4}" y="11">${esc(v.yl)}</text>`;
      return this.raw(s);
    }
    pts(f, lo, hi, n = 160) { const [a, b] = this.v.y, pad = (b - a) * .6, out = []; let run = []; for (let i = 0; i <= n; i++) { const x = lo + (hi - lo) * i / n, y = f(x); if (Number.isFinite(y) && y > a - pad && y < b + pad) run.push([x, y]); else if (run.length) { out.push(run); run = []; } } if (run.length) out.push(run); return out; }
    d(p) { return 'M' + p.map(q => this.X(q[0]).toFixed(1) + ' ' + this.Y(q[1]).toFixed(1)).join('L'); }
    fn(f, c = 'a', {lo = this.v.x[0], hi = this.v.x[1], name = '', dash = false, n = 160, thin = false} = {}) { for (const r of this.pts(f, lo, hi, n)) this.raw(`<path class="g-c s-${c}${dash ? ' g-dash' : ''}${thin ? ' g-thin' : ''}" clip-path="url(#CLIP)" d="${this.d(r)}"/>`); if (name) this.series.push({f, c, lo, hi, name}); return this; }
    area(f, lo, hi, c = 'a', g = () => 0) { const n = 80, p = [], q = []; for (let i = 0; i <= n; i++) { const x = lo + (hi - lo) * i / n; p.push([x, f(x)]); q.unshift([x, g(x)]); } return this.raw(`<path class="f-${c}" clip-path="url(#CLIP)" d="${this.d([...p, ...q])}Z"/>`); }
    path(p, c = 'a', {dash = false, thin = false} = {}) { return this.raw(`<path class="g-c s-${c}${dash ? ' g-dash' : ''}${thin ? ' g-thin' : ''}" clip-path="url(#CLIP)" d="${this.d(p)}"/>`); }
    poly(p, c = 'a', cls = '') { return this.raw(`<path class="f-${c} ${cls}" d="${this.d(p)}Z"/>`); }
    line(x1, y1, x2, y2, c = 's', dash = false) { return this.raw(`<path class="g-c g-thin s-${c}${dash ? ' g-dash' : ''}" clip-path="url(#CLIP)" d="${this.d([[x1, y1], [x2, y2]])}"/>`); }
    arrow(x1, y1, x2, y2, c = 'a') { const a = this.X(x1), b = this.Y(y1), e = this.X(x2), f = this.Y(y2), n = Math.hypot(e - a, f - b); if (n < 4) return this; const u = (e - a) / n, v = (f - b) / n, k = Math.min(10, n * .5); return this.raw(`<path class="g-c s-${c}" d="M${a.toFixed(1)} ${b.toFixed(1)}L${(e - u * k * .8).toFixed(1)} ${(f - v * k * .8).toFixed(1)}"/><path class="p-${c}" d="M${e.toFixed(1)} ${f.toFixed(1)}L${(e - u * k - v * k * .5).toFixed(1)} ${(f - v * k + u * k * .5).toFixed(1)}L${(e - u * k + v * k * .5).toFixed(1)} ${(f - v * k - u * k * .5).toFixed(1)}Z"/>`); }
    pt(x, y, c = 'a', r = 5, tip = '') { return this.raw(`<circle class="p-${c} g-ring" cx="${this.X(x).toFixed(1)}" cy="${this.Y(y).toFixed(1)}" r="${r}"${tip ? ` data-tip="${esc(tip)}"` : ''}/>`); }
    txt(x, y, s, {a = 'middle', dx = 0, dy = 0, b = false, c = ''} = {}) { return this.raw(`<text class="g-n${b ? ' g-b' : ''} ${c}" x="${(this.X(x) + dx).toFixed(1)}" y="${(this.Y(y) + dy).toFixed(1)}" text-anchor="${a}">${esc(String(s).replace(/^-/, '−'))}</text>`); }
    /* A bar from the zero line, in graph units, with a hover label. */
    bar(x, y, wd, c = 'a', tip = '', y0 = 0) { const x1 = this.X(x - wd / 2), x2 = this.X(x + wd / 2), g = Math.min(2, (x2 - x1) * .15), a = this.Y(Math.max(y, y0)), h = Math.abs(this.Y(y) - this.Y(y0)); return this.raw(`<rect class="p-${c}" x="${(x1 + g / 2).toFixed(1)}" y="${a.toFixed(1)}" width="${Math.max(.5, x2 - x1 - g).toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(3, (x2 - x1) / 5, h / 2).toFixed(1)}"${tip ? ` data-tip="${esc(tip)}"` : ''}/>`); }
    /* A rectangle in graph units. */
    rect(x1, y1, x2, y2, c = 'a', cls = 'f', tip = '') { const a = this.X(Math.min(x1, x2)), b = this.X(Math.max(x1, x2)), t = Math.min(this.Y(y1), this.Y(y2)), d = Math.max(this.Y(y1), this.Y(y2)); return this.raw(`<rect class="${cls}-${c}" x="${a.toFixed(1)}" y="${t.toFixed(1)}" width="${Math.max(0, b - a).toFixed(1)}" height="${Math.max(0, d - t).toFixed(1)}"${tip ? ` data-tip="${esc(tip)}"` : ''}/>`); }
    /* A labelled box or disc in pixels, for trees, chains and arrays. */
    node(x, y, s, {r = 20, c = '', box = 0, sub = '', tip = ''} = {}) { const k = c ? `p-${c}` : 'g-node', t = tip ? ` data-tip="${esc(tip)}"` : ''; return this.raw((box ? `<rect class="${k} g-box" x="${(x - box / 2).toFixed(1)}" y="${(y - r).toFixed(1)}" width="${box.toFixed(1)}" height="${2 * r}" rx="6"${t}/>` : `<circle class="${k}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"${t}/>`) + `<text class="g-n g-b${c ? ' g-on' : ''}" x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="middle" pointer-events="none">${esc(String(s).replace(/^-/, '−'))}</text>` + (sub ? `<text class="g-t" x="${x.toFixed(1)}" y="${(y + r + 15).toFixed(1)}" text-anchor="middle">${esc(sub)}</text>` : '')); }
    drag(x, y, fn, c = 'a') { this.handles.push({px: this.X(x), py: this.Y(y), fn}); return this.raw(`<circle class="g-hit" cx="${this.X(x).toFixed(1)}" cy="${this.Y(y).toFixed(1)}" r="22"/><circle class="p-${c} g-grab" cx="${this.X(x).toFixed(1)}" cy="${this.Y(y).toFixed(1)}" r="9"/>`); }
    /* A surface z = f(x, y), drawn back to front. rot is in degrees. */
    surf(f, [x0, x1], [y0, y1], [z0, z1], rot = 35, n = 22, extra = () => {}) {
      const a = rot * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), k = Math.min(this.w * .36, this.h * .5), cx = this.w / 2, cy = this.h * .56;
      const pr = (x, y, z) => { const u = (x - x0) / (x1 - x0) * 2 - 1, v = (y - y0) / (y1 - y0) * 2 - 1, q = (z - z0) / (z1 - z0) - .5, rx = u * ca - v * sa, ry = u * sa + v * ca; return [cx + rx * k, cy + ry * k * .42 - q * k * .95, ry]; }; this.pr = pr;
      const c = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const xs = [i, i + 1, i + 1, i].map(t => x0 + (x1 - x0) * t / n), ys = [j, j, j + 1, j + 1].map(t => y0 + (y1 - y0) * t / n), p = xs.map((x, m) => pr(x, ys[m], clamp(f(x, ys[m]), z0, z1))), z = xs.reduce((s, x, m) => s + clamp(f(x, ys[m]), z0, z1), 0) / 4; c.push([p.reduce((s, q) => s + q[2], 0), p, (z - z0) / (z1 - z0)]); }
      const base = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(q => pr(q[0], q[1], z0)); this.raw(`<path class="g-floor" d="M${base.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L')}Z"/>`);
      c.sort((p, q) => p[0] - q[0]).forEach(([, p, z]) => this.raw(`<path class="g-face" style="--z:${(18 + 74 * clamp(z, 0, 1)).toFixed(0)}%" d="M${p.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L')}Z"/>`)); extra(pr); return this;
    }
  }
  let uid = 0;
  /* spec: "name key=value ..." Values that match a control set where it starts. */
  function mount(host, spec, caption = '') {
    const [name, ...kv] = spec.trim().split(/\s+/), args = Object.fromEntries(kv.map(x => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
    if (!GR[name]) { host.innerHTML = '<p class="note">This graph is missing.</p>'; console.error('No graph called ' + name); return; }
    const def = GR[name](args), id = 'gr' + ++uid, p = {}, st = {seed: 7, args}, ctl = def.ctl || [];
    for (const c of ctl) if (c.k) p[c.k] = args[c.k] === undefined ? c.v : c.opts ? args[c.k] : +args[c.k];
    host.className = 'graph'; host.innerHTML = `<figure><div class="gbox"><div class="gsvg"></div><div class="gtip" hidden></div></div>${def.key ? `<ul class="gkey">${def.key.map(k => `<li><i class="b-${k[0]}"></i>${mdi(k[1])}</li>`).join('')}</ul>` : ''}
      <div class="gctl">${ctl.map((c, i) => c.btn ? `<button type="button" class="btn line" data-i="${i}">${esc(c.btn)}</button>` : c.opts ? `<div class="gopt" role="group" aria-label="${esc(c.label)}"><span>${mdi(c.label)}</span><div class="segs">${c.opts.map(o => `<button type="button" data-i="${i}" data-v="${esc(o[0])}" aria-pressed="${String(p[c.k]) === String(o[0])}">${esc(o[1])}</button>`).join('')}</div></div>` : `<div class="gsl"><label for="${id}${c.k}">${mdi(c.label)}</label><output for="${id}${c.k}"></output><input type="range" id="${id}${c.k}" data-i="${i}" min="${c.min}" max="${c.max}" step="${c.step || 'any'}" value="${p[c.k]}">${c.play ? `<button type="button" class="gplay" data-p="${i}">Play</button>` : ''}</div>`).join('')}</div>
      <div class="gread" aria-live="off"></div>${caption ? `<figcaption>${mdi(caption)}</figcaption>` : ''}</figure>`;
    const box = $('.gsvg', host), tip = $('.gtip', host), rd = $('.gread', host); let b, held = null, raf = 0, timer = 0, W = 0;
    const show = () => ctl.forEach(c => { if (!c.k) return; if (c.opts) $$(`[data-v]`, host).filter(x => ctl[x.dataset.i] === c).forEach(x => x.setAttribute('aria-pressed', x.dataset.v === String(p[c.k]))); else { const e = $('#' + id + c.k); if (document.activeElement !== e || held) e.value = p[c.k]; const t = c.fmt ? c.fmt(p[c.k]) : lab(p[c.k], 3); e.setAttribute('aria-valuetext', t); e.previousElementSibling.textContent = t; e.style.setProperty('--f', 100 * (p[c.k] - c.min) / (c.max - c.min) + '%'); } });
    const draw = () => {
      raf = 0; const w = Math.max(260, Math.min(box.clientWidth || 600, 760)), v = typeof def.view === 'function' ? def.view(p, st, w) : def.view || {raw: true}, h = v.square ? Math.min(w, 400) : typeof v.h === 'function' ? v.h(w) : v.h || (w < 460 ? 260 : 330);
      b = new B(v.square ? Math.min(w, 400 + (v.wide || 0)) : w, h, v); def.draw(b, p, st); const alt = typeof def.alt === 'function' ? def.alt(p, st) : def.alt || name, [l, t, r, d] = b.box;
      box.innerHTML = `<svg width="${b.w}" height="${h}" viewBox="0 0 ${b.w} ${h}" role="img" aria-label="${esc(alt)}"><defs><clipPath id="${id}-clip"><rect x="${l}" y="${Math.max(0, t - 6)}" width="${Math.max(0, r - l)}" height="${Math.max(0, d - t + 8)}"/></clipPath></defs>${b.o.join('').replace(/url\(#CLIP\)/g, v.raw ? 'none' : `url(#${id}-clip)`)}<g class="g-hv"></g></svg>`;
      if (v.raw) box.querySelectorAll('[clip-path="none"]').forEach(e => e.removeAttribute('clip-path'));
      const t2 = def.read ? def.read(p, st) : ''; rd.innerHTML = t2 ? md(t2) : ''; rd.hidden = !t2; show();
    };
    const again = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (host.isConnected) draw(); }); };
    const stop = () => { clearInterval(timer); timer = 0; $$('.gplay', host).forEach(x => x.textContent = 'Play'); };
    host.addEventListener('input', e => { const c = ctl[e.target.dataset?.i]; if (c && e.target.type === 'range') { stop(); p[c.k] = +e.target.value; def.on?.(c.k, p, st); again(); } });
    host.addEventListener('click', e => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.p) { const c = ctl[t.dataset.p]; if (timer) return stop(); if (p[c.k] >= c.max - 1e-9) p[c.k] = c.min; t.textContent = 'Pause'; const n = Math.max(1, (c.max - c.min) / (c.step || (c.max - c.min) / 100)), ms = Math.max(40, c.play * 1000 / n), inc = (c.max - c.min) / (c.play * 1000 / ms); let x = p[c.k]; timer = setInterval(() => { if (!host.isConnected) return stop(); x += inc; p[c.k] = Math.min(c.max, c.step ? +(Math.round((x - c.min) / c.step) * c.step + c.min).toFixed(8) : x); def.on?.(c.k, p, st); again(); if (x >= c.max) stop(); }, ms); return; }
      const c = ctl[t.dataset.i]; if (!c) return; stop(); if (c.opts) { p[c.k] = typeof c.v === 'number' ? +t.dataset.v : t.dataset.v; def.on?.(c.k, p, st); } else c.go(st, p); again();
    });
    const at = e => { const r = box.firstChild.getBoundingClientRect(), k = b.w / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; };
    box.addEventListener('pointerdown', e => { const [x, y] = at(e); let best = 26, n = -1; b.handles.forEach((h, i) => { const d = Math.hypot(h.px - x, h.py - y); if (d < best) { best = d; n = i; } }); if (n >= 0) { stop(); held = n; box.setPointerCapture(e.pointerId); e.preventDefault(); } });
    box.addEventListener('pointermove', e => {
      const [x, y] = at(e); if (held !== null) { b.handles[held].fn(b.v.raw ? x : b.iX(x), b.v.raw ? y : b.iY(y)); for (const c of ctl) if (c.k && !c.opts && !Number.isNaN(p[c.k])) p[c.k] = clamp(c.step ? +(Math.round((p[c.k] - c.min) / c.step) * c.step + c.min).toFixed(8) : p[c.k], c.min, c.max); again(); return; }
      const hv = $('.g-hv', box), m = e.target.closest?.('[data-tip]'); let html = '';
      if (m) html = esc(m.dataset.tip); else if (b.series.length && x >= b.box[0] && x <= b.box[2]) { const u = b.iX(x), s = b.series.filter(q => u >= q.lo && u <= q.hi && Number.isFinite(q.f(u))); hv.innerHTML = s.length ? `<path class="g-cross" d="M${x.toFixed(1)} ${b.box[1]}V${b.box[3]}"/>` + s.map(q => { const Y = b.Y(q.f(u)); return Y >= b.box[1] - 4 && Y <= b.box[3] + 4 ? `<circle class="p-${q.c} g-ring" cx="${x.toFixed(1)}" cy="${Y.toFixed(1)}" r="5"/>` : ''; }).join('') : ''; if (s.length) html = `<b>${esc((b.v.fx || (z => lab(z, 2)))(u))}</b>` + s.map(q => `<span><i class="b-${q.c}"></i>${esc(q.name)} ${lab(q.f(u), 3)}</span>`).join(''); } else hv.innerHTML = '';
      if (m) hv.innerHTML = ''; tip.hidden = !html; if (html) { tip.innerHTML = html; const k = box.firstChild.getBoundingClientRect().width / b.w, off = box.firstChild.offsetLeft || 0, bw = box.parentNode.clientWidth; tip.style.left = clamp(x * k + off + 14, 0, Math.max(0, bw - tip.offsetWidth - 4)) + 'px'; tip.style.top = Math.max(0, y * k - tip.offsetHeight - 12) + 'px'; }
    });
    const up = () => { held = null; }; box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up); box.addEventListener('pointerleave', () => { tip.hidden = true; const g = $('.g-hv', box); if (g) g.innerHTML = ''; });
    const ro = new ResizeObserver(() => { if (Math.abs(box.clientWidth - W) > 4) { W = box.clientWidth; again(); } }); ro.observe(box); onLeave(() => { ro.disconnect(); clearInterval(timer); }); W = box.clientWidth; draw();
    return {p, st, draw, def};
  }
  return {mount, ticks, f1, lab, B};
})();
