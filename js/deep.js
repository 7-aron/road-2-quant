/* The written part of each lesson: refreshers, derivations one line at a time, live figures, predictions, worked examples and gap-fills.
   Content lives in content/deep-*.js and is attached to a lesson by its id, so saved progress is untouched.

   @@ lesson-id
   goal: one ;; two            what you'll be able to do
   need: idea || refresher     one line per idea
   # Section title             becomes an entry in the side menu
   plain lines                 paragraphs, "- " lists, $maths$, $$displayed maths$$
   ::graph name k=v | caption
   ::predict question || option ;; *right option || why
   ::steps title               then one line of algebra per line:  left & = right || reason
   ::fill title                then lines:  ? prompt = answer ~tolerance || why
   ::key title                 then lines, set in a ruled box
   ::ex title || question      the solution follows as normal blocks
   ::say / ::trap              then lines
   ? question || = answer || why      a marked question, as in lessons
   %% python expression        checked by tests/deep.py, never shown
   A block runs until the next blank line. */
const DEEP = {};
/* Algebra on a narrow screen. If any line is too wide, the whole block puts its right-hand sides on their own rows,
   where they can wrap at = and +. A piece that still doesn't fit is set a little smaller. */
function fitMaths(e) {
  let w = 0;
  const fit = () => {
    const ol = $('ol', e), W = ol.clientWidth; if (!W || W === w) return; w = W;
    const off = $$('li[hidden]', e); off.forEach(x => x.hidden = false); e.classList.remove('stack'); $$('.lh,.rh', e).forEach(x => x.style.fontSize = '');
    if (ol.scrollWidth > W + 1) { e.classList.add('stack'); $$('.lh,.rh', e).forEach(x => { if (x.scrollWidth > x.clientWidth + 1) x.style.fontSize = Math.max(.7, x.clientWidth / x.scrollWidth * .985) + 'em'; }); }
    off.forEach(x => x.hidden = true);
  };
  e.refit = () => { w = 0; fit(); }; new ResizeObserver(fit).observe(e);
}
function fitDisplay(e) { e.style.fontSize = ''; const W = e.clientWidth; if (W && e.scrollWidth > W + 1) e.style.fontSize = Math.max(.65, W / e.scrollWidth * .98) + 'em'; }
const refitAll = () => { $$('.alg').forEach(e => e.refit?.()); $$('.lmain .katex-display').forEach(fitDisplay); };
if (document.fonts?.addEventListener) { document.fonts.addEventListener('loadingdone', refitAll); addEventListener('resize', refitAll); }
/* Where a line of algebra splits into left and right: the first & that isn't inside a matrix. */
const splitAt = s => { let d = 0; for (const m of s.matchAll(/\\begin|\\end|&/g)) { if (m[0] === '&') { if (!d) return m.index; } else d += m[0] === '\\begin' ? 1 : -1; } return -1; };
function addDeep(src) {
  for (const part of src.split(/\n(?=@@ )/)) {
    const ls = part.trim().split('\n'); if (!ls[0].startsWith('@@ ')) continue; const id = ls[0].slice(3).trim(), d = DEEP[id] = {goal: [], need: [], sec: [], checks: []}, l = L[id];
    if (!l) { console.error('Deep notes for ' + id + ', which is not a lesson'); continue; }
    let sec = null, b = null; const add = x => { if (!sec) d.sec.push(sec = {t: 'Introduction', b: []}); sec.b.push(x); return x; };
    for (const raw of ls.slice(1)) {
      const s = raw.trim(); let m; if (s.startsWith('%%')) continue;
      if (!s || (b?.k === 'steps' && !s.includes(' || '))) b = null; if (!s) continue;      // algebra ends at the first line without a reason
      if (m = s.match(/^goal: (.*)/)) d.goal = m[1].split(' ;; ');
      else if (m = s.match(/^need: (.*)/)) d.need.push(m[1].split(' || '));
      else if (m = s.match(/^# (.*)/)) { d.sec.push(sec = {t: m[1], b: []}); b = null; }
      else if (m = s.match(/^::(\w+) ?(.*)/)) { b = null; const [, k, t] = m;
        if (k === 'graph') { const i = t.indexOf(' | '); add({k, spec: i < 0 ? t : t.slice(0, i), cap: i < 0 ? '' : t.slice(i + 3)}); }
        else if (k === 'predict') { const [q, o, why] = t.split(' || '), op = o.split(' ;; ').map(x => x.trim()); add({k, q, o: op.map(x => x.replace(/^\*/, '')), v: op.findIndex(x => x[0] === '*'), why}); }
        else if (k === 'ex') { const [n, q = ''] = t.split(' || '); add({k, t: n, q}); }
        else b = add({k, t, ls: []}); }
      else if (b?.k !== 'fill' && (m = s.match(/^\? (.*)/))) { const [q, a, ex] = m[1].split(' || '), c = {id: id + '?d' + d.checks.length, q, ex, lesson: id, tier: 1}; c.a = /^\s*=/.test(a) ? parseAns(a) : {type: 'mc', opts: a.split(' ;; ').map(x => x.trim().replace(/^\*/, '')), v: a.split(' ;; ').findIndex(x => x.trim()[0] === '*')}; d.checks.push(c); P[c.id] = c; add({k: 'check', c}); b = null; }
      else if (b) b.ls.push(s); else { const last = sec?.b.at(-1); if (last?.k === 'text' && !last.end) last.ls.push(s); else add({k: 'text', ls: [s]}); }
    }
    const words = d.sec.flatMap(x => x.b).reduce((n, x) => n + JSON.stringify(x).split(/\s+/).length, 0), figs = d.sec.flatMap(x => x.b).filter(x => x.k === 'graph').length;
    l.mins += Math.round(words / 150 + figs * 1.5 + d.checks.length); }
}
/* Builds the written part. Returns the sections, for the side menu. */
function deepNotes(id, host) {
  const d = DEEP[id]; if (!d) return []; const no = BOOKPOS[id]?.no || '', name = (w, i) => `${w} ${no ? no + String.fromCharCode(97 + i) : i + 1}`; let fig = 0, ex = 0;
  const div = (c, h = '') => { const e = document.createElement('div'); e.className = c; e.innerHTML = h; return e; };
  const make = {
    text: b => div('txt', mdo(b.ls.join('\n'))),
    graph: b => { const e = div('fig'); e._go = () => { const n = name('Figure', b.n); Plot.mount(e, b.spec, `**${n}.** ${b.cap}`); }; b.n = fig++; return e; },
    key: b => div('key', `${b.t ? `<h4>${mdi(b.t)}</h4>` : ''}${mdo(b.ls.join('\n'))}`),
    say: b => div('say2', `<h4>${mdi(b.t || 'Say it in the interview')}</h4>${mdo(b.ls.join('\n'))}`),
    trap: b => div('slip', `<h4>${mdi(b.t || 'Where people slip')}</h4>${mdo(b.ls.join('\n'))}`),
    ex: b => div('exm', `<h4><span>${name('Example', ex++)}.</span> ${mdi(b.t)}</h4><p>${mdi(b.q)}</p>`),
    check: b => questionCard(b.c, {head: false}),
    predict: b => { const e = div('pred', `<h4>Predict first</h4><p>${mdi(b.q)}</p><div class="po">${b.o.map((o, i) => `<button type="button" data-i="${i}">${mdi(o)}</button>`).join('')}</div><div class="fb" role="status"></div>`);
      $$('.po button', e).forEach(x => x.onclick = () => { const ok = +x.dataset.i === b.v; $$('.po button', e).forEach((y, i) => { y.disabled = true; y.className = i === b.v ? 'yes' : y === x ? 'no' : ''; }); const f = $('.fb', e); f.className = 'fb ' + (ok ? 'good' : 'bad'); f.innerHTML = `<p><strong>${ok ? 'Yes.' : 'Not this time.'}</strong> ${mdi(b.why)}</p>`; }); return e; },
    steps: b => {
      const rows = b.ls.map(s => { const [m, why = ''] = s.split(' || '), i = splitAt(m); return `<li hidden><span class="lh">${i > 0 ? tex('\\displaystyle ' + m.slice(0, i)) : ''}</span><span class="rh">${tex('\\displaystyle ' + (i < 0 ? m : '{}' + m.slice(i + 1)))}</span><span class="wy">${mdi(why)}</span></li>`; });
      const e = div('alg', `<h4>${mdi(b.t || 'Line by line')}</h4><ol>${rows.join('')}</ol><div class="row"><button type="button" class="btn line nx">Next line</button><button type="button" class="lnk all">Show every line</button><span class="note"></span></div>`), li = $$('li', e); let n = 0;
      const show = k => { for (; n < k; n++) { li[n].hidden = false; li[n].classList.toggle('new', n === k - 1); if (n) li[n - 1].classList.remove('new'); } $('.note', e).textContent = n < li.length ? `Line ${n} of ${li.length}` : ''; if (n >= li.length) { $('.nx', e)?.remove(); $('.all', e)?.remove(); $('.row', e).remove(); } };
      $('.nx', e).onclick = () => { show(n + 1); if (n >= li.length) { li[n - 1].tabIndex = -1; li[n - 1].focus({preventScroll: true}); } }; $('.all', e).onclick = () => show(li.length); show(pref('alg', false) ? li.length : 1); fitMaths(e); return e; },
    fill: b => {
      const rows = b.ls.map(s => { const [q, why = ''] = s.replace(/^\? /, '').split(' || '), i = q.lastIndexOf(' = '); return {q: q.slice(0, i), a: parseAns(q.slice(i + 1)), why}; }), e = div('fill', `<h4>${mdi(b.t || 'Your turn: fill each gap')}</h4><ol></ol>`), ol = $('ol', e);
      const add = k => { if (k >= rows.length) { e.append(div('fdone', '<strong>Done.</strong> That was the whole argument, in your own hands.')); return; } const r = rows[k], li = document.createElement('li'); let miss = 0; li.innerHTML = `<form autocomplete="off"><label>${mdi(r.q)} <input inputmode="text" aria-label="Your answer"></label><button class="btn line">Check</button></form><p class="fw" role="status"></p>`; ol.append(li); const f = $('form', li), w = $('.fw', li), inp = $('input', li);
        f.onsubmit = ev => { ev.preventDefault(); const ok = isRight(r.a, inp.value); if (ok === null) { w.textContent = 'Type a number, such as 0.25, 1/4 or 25%.'; return; } if (!ok && ++miss < 2) { w.className = 'fw no'; w.textContent = 'Not quite. One more go.'; return; } inp.value = ok ? inp.value : r.a.show; inp.disabled = true; $('button', f).remove(); w.className = 'fw ' + (ok ? 'yes' : 'no'); w.innerHTML = (ok ? '✓ ' : `It's ${mdi(r.a.show)}. `) + mdi(r.why); add(k + 1); if (k + 1 < rows.length) $$('input', ol).at(-1).focus({preventScroll: true}); }; }; add(0); return e; },
  };
  if (d.goal.length || d.need.length) { const e = div('intro'); if (d.goal.length) e.append(div('goals', `<h4>By the end you can</h4><ul>${d.goal.map(g => `<li>${mdi(g)}</li>`).join('')}</ul>`)); if (d.need.length) e.append(div('needs', `<h4>Refresh first, if you need to</h4>${d.need.map(n => `<details><summary>${mdi(n[0])}</summary>${mdo(n[1])}</details>`).join('')}`)); host.append(e); }
  /* Figures are drawn as they come near the screen, so long lessons open at once. */
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); x.target._go(); } }), {rootMargin: '900px'}); onLeave(() => io.disconnect());
  d.sec.forEach((s, i) => { const x = document.createElement('section'); x.id = 'sec' + i; x.className = 'dsec'; x.innerHTML = `<h2><span class="sn">${i + 1}</span>${mdi(s.t)}</h2>`; for (const b of s.b) { const e = make[b.k]?.(b); if (!e) { console.error('No block ::' + b.k); continue; } x.append(e); if (e._go) io.observe(e); } host.append(x); });
  return d.sec.map((s, i) => ['sec' + i, s.t]);
}
