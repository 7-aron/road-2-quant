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
   ::table title               then lines:  cell | cell | cell   (the first is the heading)
   ::vs title                  then lines:  weak version || strong version || why
   ~~~py title                 raw code to a closing ~~~, with its real output underneath. "py", "sql", "cpp" and "sh"
   ~~~trace title              Python stepped through line by line, showing every variable
   ~~~sql title                a query grown in stages; a line "=== note" ends each stage
                               Outputs come from content/outputs.js, which tests/outputs.py makes by running the code.
   %% python expression        checked by tests/deep.py, never shown
   A block runs until the next blank line. */
const DEEP = {}, OUTS = {}, cells = l => (' ' + l + ' ').split(/ \|(?= )/).map(x => x.trim());
/* A small highlighter for listings. When before is given, lines that weren't in it are marked as new. */
const KW = {py: 'def|return|for|in|if|elif|else|while|import|from|as|class|with|try|except|finally|raise|not|and|or|is|None|True|False|lambda|yield|break|continue|assert|pass|global', cpp: 'int|double|float|char|bool|void|auto|const|constexpr|return|for|if|else|while|class|struct|public|private|virtual|override|template|typename|using|namespace|new|delete|static|unsigned|long|nullptr|true|false|noexcept|default|include', sql: 'SELECT|FROM|WHERE|GROUP|BY|HAVING|ORDER|JOIN|LEFT|INNER|ON|AS|AND|OR|NOT|NULL|IS|IN|WITH|OVER|PARTITION|ROWS|BETWEEN|PRECEDING|CURRENT|ROW|CASE|WHEN|THEN|ELSE|END|DESC|ASC|LIMIT|UNION|ALL|DISTINCT|EXISTS|COALESCE', sh: 'git|python|pip|cd|ls|mkdir|pytest|source'};
function paint(src, k, before) {
  const re = new RegExp((k === 'cpp' ? '(\\/\\/.*)' : k === 'sql' ? '(--.*)' : '(#.*)') + `|("[^"\\n]*"|'[^'\\n]*')|\\b(${KW[k]})\\b|\\b(\\d[\\d_.]*(?:e-?\\d+)?)\\b`, 'g'), old = before?.split('\n');
  return src.split('\n').map(l => { let o = '', at = 0; for (const m of l.matchAll(re)) { if (k === 'cpp' && m[1]?.startsWith('#')) continue; o += esc(l.slice(at, m.index)) + `<span class="${m[1] ? 'hc' : m[2] ? 'hs' : m[3] ? 'hk' : 'hn'}">${esc(m[0])}</span>`; at = m.index + m[0].length; } o += esc(l.slice(at)); return old && !old.includes(l) ? `<span class="hnew">${o}</span>` : o; }).join('\n');
}
/* Algebra on a narrow screen. If any line is too wide, the whole block puts its right-hand sides on their own rows,
   where they can wrap at = and +. A piece that still doesn't fit is set a little smaller. */
function fitMaths(e) {
  let w = 0;
  const fit = () => {
    const ol = $(':scope > ol', e), W = ol.clientWidth; if (!W || W === w) return; w = W;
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
    let raws = null, nr = 0; let sec = null, b = null; const add = x => { if (!sec) d.sec.push(sec = {t: 'Introduction', b: []}); sec.b.push(x); return x; };
    for (const raw of ls.slice(1)) {
      const s = raw.trim(); let m; if (raws) { if (s === '~~~') { raws = null; b = null; } else raws.push(raw); continue; } if (s.startsWith('%%')) continue;
      if (m = s.match(/^~~~(\w+) ?(.*)/)) { b = add({k: m[1], t: m[2], raw: [], no: id + '/' + nr++}); raws = b.raw; continue; }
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
  const tab = (h, rows) => `<div class="scroll"><table class="dt${h.length > 3 && rows.some(r => r.some(x => String(x).length > 22)) ? ' cards' : ''}"><thead><tr>${h.map(c => `<th>${mdi(String(c))}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((x, i) => `<td data-h="${esc(String(h[i]).replace(/[$*]/g, ''))}">${x === null ? '<i>NULL</i>' : mdi(String(x))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const plain = (h, rows) => tableOf(h, rows).replace('<table>', '<table class="dt num">');
  const head = (b, w) => `<h4>${b.t ? mdi(b.t) : w}</h4>`;
  /* Lets a listing be changed and run in the page, in the same background worker as the code lab. */
  const runnable = (e, src, go) => { const bt = $('.ed', e); if (!bt) return; bt.onclick = () => { const box = $('.src', e), t = document.createElement('textarea'); t.className = 'raw'; t.spellcheck = false; t.setAttribute('aria-label', 'Your version of the code'); t.value = src; t.rows = src.split('\n').length + 1; box.replaceWith(t); t.focus({preventScroll: true}); bt.textContent = 'Run'; bt.onclick = async () => { const o = $('.out', e); bt.disabled = true; o.innerHTML = '<p class="note">Running. The first run takes a few seconds to load.</p>'; try { o.innerHTML = await go(t.value); } catch (x) { o.innerHTML = `<p class="note">${esc(String(x.message || x))}</p>`; } bt.disabled = false; }; }; };
  const make = {
    table: b => { const g = b.ls.map(cells); return div('dtab', `${b.t ? `<h4>${mdi(b.t)}</h4>` : ''}${tab(g[0], g.slice(1))}`); },
    vs: b => div('vs', `${head(b, 'Weak and strong')}${b.ls.map(l => { const [w, g, y = ''] = l.split(' || '); return `<div class="vr"><p class="weak"><small>Weak</small>${mdi(w)}</p><p class="strg"><small>Strong</small>${mdi(g)}</p>${y ? `<p class="whyv">${mdi(y)}</p>` : ''}</div>`; }).join('')}`),
    py: b => { const src = b.raw.join('\n'), o = OUTS[b.no] || {}, can = !/^\s*(import|from) (pandas|matplotlib|scipy|sklearn|pytest)/m.test(src), e = div('code', `${head(b, 'Python')}<div class="src"><pre><code>${paint(src, 'py')}</code></pre></div><div class="out">${o.out ? `<small>It prints</small><pre>${esc(o.out)}</pre>` : ''}</div>${can ? '<button type="button" class="btn line ed">Change it and run it</button>' : ''}`); runnable(e, src, async v => { const r = await Py.run({kind: 'py', src: v, tests: '[]'}); return `<small>It prints</small><pre>${esc((r.out || '') + (r.error ? '\n' + r.error : '') || 'Nothing.')}</pre>`; }); return e; },
    cpp: b => { const o = OUTS[b.no] || {}; return div('code', `${head(b, 'C++')}<div class="src"><pre><code>${paint(b.raw.join('\n'), 'cpp')}</code></pre></div><div class="out">${o.out ? `<small>It prints</small><pre>${esc(o.out)}</pre>` : ''}</div>`); },
    sh: b => div('code', `${head(b, 'Terminal')}<div class="src"><pre><code>${paint(b.raw.join('\n'), 'sh')}</code></pre></div>`),
    sql: b => { const st = OUTS[b.no]?.stages || []; let n = 0; const e = div('code sqls', `${head(b, 'A query, one step at a time')}<div class="src"><pre><code></code></pre></div><p class="sn2" role="status"></p><div class="out"></div><div class="row"><button type="button" class="btn line pv">Back</button><button type="button" class="btn line nx">Next step</button><button type="button" class="btn line ed" hidden>Change it and run it</button><span class="note"></span></div>`);
      const show = () => { const x = st[n]; if (!x) return; $('.src code', e).innerHTML = paint(x.q, 'sql', st[n - 1]?.q); $('.sn2', e).innerHTML = mdi(x.note); $('.out', e).innerHTML = plain(x.cols, x.rows); $('.pv', e).disabled = !n; $('.nx', e).hidden = n === st.length - 1; $('.ed', e).hidden = n < st.length - 1; $('.note', e).textContent = `Step ${n + 1} of ${st.length}`; };
      $('.pv', e).onclick = () => { n--; show(); }; $('.nx', e).onclick = () => { n++; show(); }; show();
      if (st.length) runnable(e, st.at(-1).q, async v => { const r = await Py.run({kind: 'sql', setup: SQL_SETUP, src: v, want: v, ordered: true}); return r.error ? `<p class="note">${esc(r.error)}</p>` : plain(r.cols, r.rows); }); $('.ed', e).addEventListener('click', () => { $('.pv', e).hidden = true; $('.note', e).textContent = ''; }, {once: true}); return e; },
    trace: b => { const o = OUTS[b.no] || {steps: []}, T = o.steps, src = b.raw.join('\n'), L2 = paint(src, 'py').split('\n'); let n = 0, timer = 0;
      const e = div('code trc', `${head(b, 'Step through it')}<div class="tg"><pre class="src"><code>${L2.map((l, i) => `<span class="cl" data-l="${i + 1}">${l || ' '}</span>`).join('')}</code></pre><div class="tv"><div class="vars"></div><div class="po"></div></div></div><div class="row"><button type="button" class="btn line pv">Back</button><button type="button" class="btn line nx">Next line</button><button type="button" class="btn line pl">Play</button><input type="range" min="0" max="${Math.max(0, T.length - 1)}" value="0" aria-label="Step"><span class="note"></span></div>`);
      const show = () => { const x = T[n]; if (!x) return; const pr = n ? T[n - 1].v : {}; $$(".cl", e).forEach(l => { l.classList.toggle('on', +l.dataset.l === x.l); l.classList.toggle('was', n > 0 && +l.dataset.l === T[n - 1].l && T[n - 1].l !== x.l); }); const k = Object.keys(x.v); $('.vars', e).innerHTML = k.length ? `<table><tbody>${k.map(q => `<tr class="${pr[q] !== x.v[q] ? 'ch' : ''}"><th>${esc(q)}</th><td>${esc(x.v[q])}</td></tr>`).join('')}</tbody></table>` : '<p class="note">No variables yet.</p>'; $('.po', e).innerHTML = x.o ? `<small>Printed so far</small><pre>${esc(x.o)}</pre>` : ''; $('.pv', e).disabled = !n; $('.nx', e).disabled = n >= T.length - 1; $('input', e).value = n; $('.note', e).textContent = x.l ? `Step ${n + 1} of ${T.length}. About to run line ${x.l}.` : 'Finished.'; };
      const stop = () => { clearInterval(timer); timer = 0; $('.pl', e).textContent = 'Play'; }; onLeave(stop); $('.pv', e).onclick = () => { stop(); if (n) n--; show(); }; $('.nx', e).onclick = () => { stop(); if (n < T.length - 1) n++; show(); }; $('input', e).oninput = x => { stop(); n = +x.target.value; show(); };
      $('.pl', e).onclick = () => { if (timer) return stop(); if (n >= T.length - 1) n = 0; $('.pl', e).textContent = 'Pause'; show(); timer = setInterval(() => { if (!e.isConnected || n >= T.length - 1) return stop(); n++; show(); }, 900); }; show(); return e; },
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
      const rows = b.ls.map(s => { const [m, why = ''] = s.split(' || '), i = splitAt(m); return `<li hidden><span class="lh">${i > 0 ? tex('\\displaystyle ' + m.slice(0, i)) : ''}</span><span class="rh">${tex('\\displaystyle ' + (i < 0 ? m : '{}' + m.slice(i + 1)))}</span><span class="whyv">${mdi(why)}</span></li>`; });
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
