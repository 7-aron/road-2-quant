/* Daily trainer, sprints, sequences, problem bank, unit checkpoints and timed tests. */

/* ---------- generators ---------- */
const GEN = {
  arith(lv) {      // lv 1 to 3
    const t = rint(0, lv === 1 ? 3 : lv === 2 ? 6 : 8), a = rint(12, lv === 1 ? 59 : 199), b = rint(6, lv === 1 ? 40 : 150); let q, v;
    if (t === 0) { q = `${a} + ${b}`; v = a + b; } else if (t === 1) { const [x, y] = a > b ? [a, b] : [b, a]; q = `${x} − ${y}`; v = x - y; }
    else if (t === 2) { const x = rint(3, lv === 1 ? 12 : 29), y = rint(3, 12); q = `${x} × ${y}`; v = x * y; } else if (t === 3) { const x = rint(3, 12), y = rint(3, lv === 1 ? 12 : 35); q = `${x * y} ÷ ${x}`; v = y; }
    else if (t === 4) { const p = pick([5, 10, 12.5, 15, 20, 25, 30, 40, 75]), n = pick([40, 80, 120, 160, 200, 240, 400]); q = `${p}% of ${n}`; v = p * n / 100; }
    else if (t === 5) { const x = rint(11, 99) / 10, y = rint(11, 99) / 10; q = `${x.toFixed(1)} + ${y.toFixed(1)}`; v = +(x + y).toFixed(1); }
    else if (t === 6) { const x = rint(3, 12), y = rint(6, 25); q = `? × ${x} = ${x * y}`; v = y; }
    else if (t === 7) { const x = rint(2, 19) / 10, y = rint(3, 12); q = `${x.toFixed(1)} × ${y}`; v = +(x * y).toFixed(1); }
    else { const [n, d] = pick([[1, 2], [1, 4], [3, 4], [2, 5], [3, 5], [3, 8], [5, 8]]), m = d * rint(6, 24); q = `${n}/${d} of ${m}`; v = n * m / d; }
    return {q, v};
  },
  options(v) { const s = new Set([v]), dec = Number.isInteger(v) ? 0 : (String(v).split('.')[1] || '').length, u = 10 ** -dec; while (s.size < 4) { const x = +(v + pick([1, -1, 2, -2, 10, -10, 9, -9, 5, -5]) * u).toFixed(dec); if (x > 0 || v <= 0) s.add(x); } return shuffle([...s]); },
  seq(lv) {
    const f = [
      () => { const a = rint(1, 20), d = rint(3, 15) * pick([1, -1]); return [[0, 1, 2, 3, 4, 5].map(i => a + d * i), `Add ${d} each time.`.replace('Add -', 'Subtract ')]; },
      () => { const a = rint(1, 5), r = pick([2, 3]); return [[0, 1, 2, 3, 4, 5].map(i => a * r ** i), `Multiply by ${r} each time.`]; },
      () => { const a = rint(1, 9), d = rint(1, 5), g = rint(1, 4); const o = [a]; for (let i = 0; i < 5; i++) o.push(o[i] + d + g * i); return [o, `The gaps grow by ${g}: ${o.slice(1).map((x, i) => x - o[i]).join(', ')}.`]; },
      () => { const a = rint(1, 6), b = rint(2, 9), o = [a, b]; for (let i = 0; i < 4; i++) o.push(o[i] + o[i + 1]); return [o, 'Each number is the sum of the two before it.']; },
      () => { const a = rint(1, 10), b = rint(30, 50), p = rint(2, 6), q = rint(2, 6); return [[0, 1, 2, 3, 4, 5, 6].map(i => i % 2 ? b - q * (i - 1) / 2 : a + p * i / 2), `Two sequences woven together: one adds ${p}, the other subtracts ${q}.`]; },
      () => { const c = rint(-3, 6), s = rint(1, 4); return [[0, 1, 2, 3, 4, 5].map(i => (i + s) ** 2 + c), `Square numbers${c ? (c > 0 ? ' plus ' : ' minus ') + Math.abs(c) : ''}.`]; },
      () => { const a = rint(2, 6), k = rint(1, 5) * pick([1, -1]), o = [a]; for (let i = 0; i < 5; i++) o.push(o[i] * 2 + k); return [o, `Double, then ${k > 0 ? 'add' : 'subtract'} ${Math.abs(k)}.`]; },
      () => { const k = rint(2, 5), o = [rint(3, 9)]; for (let i = 0; i < 6; i++) o.push(i % 2 ? o[i] - k : o[i] * 2); return [o, `Double, then subtract ${k}, and repeat.`]; },
      () => { const s = rint(0, 5), p = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37].slice(s, s + 6), k = rint(0, 4); return [p.map(x => x + k), k ? `Prime numbers plus ${k}.` : 'Prime numbers.']; }];
    const [s, why] = f[rint(0, lv === 1 ? 3 : 8)](); return {q: s.slice(0, -1).join(', ') + ', ?', v: s.at(-1), why};
  }
};
const sprintLevel = () => skill('mental') < 30 ? 1 : skill('mental') < 60 ? 2 : 3;

/* A timed run of typed sums. onEnd({right, wrong, perMin}) */
function sprint(host, secs, onEnd) {
  const lv = sprintLevel(); let n = 0, bad = 0, cur; host.innerHTML = `<div class="sprint"><div class="meter"><span class="clock">0:00</span><span class="count">0 right</span></div><p class="sum"></p><form autocomplete="off"><label class="sr" for="spi">Answer</label><input id="spi" inputmode="decimal"><button class="btn">Enter</button><button type="button" class="btn line skip">Skip</button></form><p class="fb" role="status"></p></div>`;
  const inp = $('#spi', host), nx = () => { cur = GEN.arith(lv); $('.sum', host).textContent = cur.q; inp.value = ''; inp.focus(); }, cnt = () => $('.count', host).textContent = n + ' right' + (bad ? ', ' + bad + ' wrong' : '');
  $('form', host).onsubmit = e => { e.preventDefault(); const v = Number(inp.value.replace('−', '-')); if (inp.value.trim() === '' || !Number.isFinite(v)) return; if (Math.abs(v - cur.v) < 1e-9) { n++; $('.fb', host).textContent = ''; } else { bad++; $('.fb', host).textContent = cur.q.replace('?', '□') + (cur.q.includes('?') ? ' : □ = ' : ' = ') + cur.v; } cnt(); nx(); };
  $('.skip', host).onclick = () => { $('.fb', host).textContent = 'Skipped. The answer was ' + cur.v; nx(); };
  const t0 = now(); countdown(secs, $('.clock', host), () => { const m = (now() - t0) / 60000, pm = n / m, acc = n / Math.max(1, n + bad), lvl = clamp(pm * 10 * acc * [0, .6, .85, 1][lv], 0, 100); moveSkill('mental', lvl, .4); const d = today(); d.sec += Math.round(m * 60); d.q++; if ((S.best.sprint?.v || 0) < pm) S.best.sprint = {v: +pm.toFixed(1), t: now()}; save(); onEnd({right: n, wrong: bad, perMin: pm}); }); nx();
}

/* ---------- daily trainer ---------- */
function newItems(n) {
  const open = PROBLEMS.filter(p => !S.items[p.id] && inTrack(L[p.lesson]) && lessonDone(p.lesson)), v = p => Math.abs(CEIL[p.tier] - 12 - skill(skillOf(p)));
  const more = PROBLEMS.filter(p => !S.items[p.id] && p.tier === 1 && L[p.lesson].unit === 1 && !open.includes(p));
  return shuffle(open).sort((a, b) => v(a) - v(b)).concat(more).slice(0, n);
}
function trainView() {
  const due = dueItems(), done = today().train, main = $('#main');
  main.innerHTML = `<section class="band"><h1>Daily trainer</h1><p class="lead">About 15 minutes. A sprint, the questions you're about to forget, and something new.</p>
   <div class="trainrow"><div class="big black"><h2>${done ? 'Done for today' : 'Today\'s session'}</h2><p>2-minute sprint, ${due.length ? plural(Math.min(4, due.length), 'review') : 'no reviews due'}, 2 sequences and 3 new problems.</p><button class="btn" id="go">${done ? 'Do another' : 'Start'}</button></div>
   <dl class="facts"><div><dt>Days in a row</dt><dd>${streak()}</dd></div><div><dt>Reviews due</dt><dd>${due.length}</dd></div><div><dt>Best sprint</dt><dd>${S.best.sprint?.v || 0}<small> right a minute</small></dd></div></dl></div>
   <h2>Or pick one drill</h2><div class="cards"><button class="tile" data-d="sprint"><b>Arithmetic sprint</b><span>2 minutes, typed answers. Gets harder as you do.</span></button><button class="tile" data-d="seq"><b>Number sequences</b><span>10 sequences with the rule explained.</span></button><a class="tile" href="#problems"><b>Problem bank</b><span>${PROBLEMS.length} original problems with hints and solutions.</span></a><a class="tile" href="#iv-test"><b>Full mock test</b><span>80 questions in 8 minutes, marks off for mistakes.</span></a></div>
   <div id="run"></div></section>`;
  $('#go').onclick = daily; $$('[data-d]').forEach(b => b.onclick = () => { tidy(); const r = $('#run'); r.scrollIntoView(); b.dataset.d === 'sprint' ? sprint(r, 120, x => { r.innerHTML = sprintDone(x); }) : seqDrill(r, 10, () => {}); });
}
const sprintDone = x => `<div class="donebar"><strong>${x.right} right, ${x.wrong} wrong.</strong> <span>${x.perMin.toFixed(1)} right a minute. The reported 80-in-8 test needs 10 a minute.</span></div>`;
function seqDrill(host, n, onEnd) {
  let i = 0, ok = 0; const nx = () => {
    if (i++ >= n) { host.innerHTML = `<div class="donebar"><strong>${ok} of ${n} sequences right.</strong></div>`; moveSkill('mental', 100 * ok / n * [0, .5, .8, 1][sprintLevel()], .15); save(); return onEnd(); }
    const s = GEN.seq(sprintLevel()); host.innerHTML = `<div class="sprint"><div class="meter"><span>Sequence ${i} of ${n}</span></div><p class="sum">${s.q}</p><form autocomplete="off"><label class="sr" for="sqi">Next number</label><input id="sqi" inputmode="numeric"><button class="btn">Check</button></form><div class="fb" role="status"></div></div>`;
    const inp = $('#sqi', host); inp.focus(); $('form', host).onsubmit = e => { e.preventDefault(); const v = Number(inp.value.replace('−', '-')); if (inp.value.trim() === '' || !Number.isFinite(v)) return; const r = v === s.v; if (r) ok++; const d = today(); d.q++; if (r) d.ok++; inp.disabled = true; const fb = $('.fb', host); fb.className = 'fb ' + (r ? 'good' : 'bad'); fb.innerHTML = `<p><strong>${r ? 'Correct.' : 'It was ' + s.v + '.'}</strong> ${esc(s.why)}</p><button class="btn">Next</button>`; $('form .btn', host).remove(); $('button', fb).onclick = nx; $('button', fb).focus(); };
  }; nx();
}
function daily() {
  tidy(); const main = $('#main'), due = dueItems().slice(0, 4), fresh = newItems(3), qs = [...due.map(p => [p, 'Review']), ...fresh.map(p => [p, 'New'])], total = qs.length + 2; let k = 0, got = 0; const t0 = now();
  main.innerHTML = `<section class="band"><h1>Today's session</h1><div class="prog"><i></i></div><div id="run"></div></section>`; const run = $('#run'), bar = () => $('.prog i').style.width = 100 * k / total + '%';
  const card = () => { bar(); if (k - 2 >= qs.length) return end(); const [p, tag] = qs[k - 2]; run.innerHTML = `<p class="crumb">${tag} · ${esc(L[p.lesson].title)}</p>`; run.append(questionCard(p, {onDone: s => { if (s) got++; k++; bar(); const b = document.createElement('button'); b.className = 'btn'; b.textContent = k - 2 >= qs.length ? 'Finish' : 'Next'; b.onclick = card; $('.fb', run).append(b); b.focus({preventScroll: true}); }})); };
  const end = () => { const d = today(); d.train++; d.sec += Math.round((now() - t0) / 1000); save(); const tip = pick(['Record one video answer today', 'Solve one problem out loud with the interviewer', 'Do one coding exercise']); const to = {R: '#iv-video', S: '#iv-live', D: '#code'}[tip[0]];
    main.innerHTML = `<section class="band"><h1>Done for today</h1><p class="lead">${got} of ${qs.length} problems solved. ${plural(streak(), 'day')} in a row.</p><p>What you missed comes back tomorrow. What you got right comes back later, at growing gaps.</p><div class="row"><a class="btn" href="#today">Back to today</a><a class="btn line" href="${to}">${tip}</a></div></section>`; };
  sprint(run, 120, x => { k = 1; bar(); run.innerHTML = sprintDone(x) + '<button class="btn" id="n1">Next: sequences</button>'; $('#n1').onclick = () => seqDrill(run, 2, () => { k = 2; bar(); run.insertAdjacentHTML('beforeend', '<button class="btn" id="n2">Next: problems</button>'); $('#n2').onclick = card; }); });
}

/* ---------- problem bank ---------- */
let bank = {skill: '', tier: '', show: 'all', q: ''};
function problemsView() {
  const ks = [...new Set(PROBLEMS.map(skillOf))];
  $('#main').innerHTML = `<section class="band"><h1>Problem bank</h1><p class="lead">${PROBLEMS.length} original problems in the style of quant interviews. Try each one on paper first.</p>
   <form class="filters" onsubmit="return false"><label>Topic <select id="fs"><option value="">All</option>${ks.map(k => `<option value="${k}">${SKILLS[k]}</option>`).join('')}</select></label><label>Level <select id="ft"><option value="">All</option><option value="1">Beginner</option><option value="2">Intermediate</option><option value="3">Advanced</option></select></label><label>Show <select id="fw"><option value="all">All</option><option value="new">Not tried</option><option value="miss">Got wrong</option></select></label><label>Search <input id="fq" type="search"></label></form><p id="cnt" class="note"></p><div class="plist" id="pl"></div></section>`;
  $('#fs').value = bank.skill; $('#ft').value = bank.tier; $('#fw').value = bank.show; $('#fq').value = bank.q;
  const draw = () => { bank = {skill: $('#fs').value, tier: $('#ft').value, show: $('#fw').value, q: $('#fq').value}; const r = PROBLEMS.filter(p => (!bank.skill || skillOf(p) === bank.skill) && (!bank.tier || p.tier === +bank.tier) && (bank.show === 'all' || (bank.show === 'new' ? !S.items[p.id] : S.items[p.id]?.last === 0)) && (p.title + p.q).toLowerCase().includes(bank.q.toLowerCase()));
    $('#cnt').textContent = plural(r.length, 'problem'); $('#pl').innerHTML = r.map(p => { const o = S.items[p.id]; return `<details data-id="${p.id}"><summary><span class="st ${o ? (o.last ? 'ok' : 'no') : ''}">${o ? (o.last ? 'Solved' : 'Missed') : 'New'}</span><b>${esc(p.title)}</b><span class="tier t${p.tier}">${TIER[p.tier]}</span><span class="tp">${esc(L[p.lesson].title)}</span></summary></details>`; }).join('') || '<p>Nothing matches. Try fewer filters.</p>';
    $$('#pl details').forEach(d => d.ontoggle = () => { if (d.open && !d.dataset.in) { d.dataset.in = 1; d.append(questionCard(P[d.dataset.id], {head: false})); } }); };
  $$('.filters select').forEach(s => s.onchange = draw); $('#fq').oninput = draw; draw();
}

/* ---------- unit checkpoint: 10 questions, no hints, 25 minutes, 70% to pass ---------- */
const passed = u => !!S.ticks['cp' + u]?.v;
function checkpointView(u) {
  const les = coreLessons(u).map(l => l.id), pool = shuffle(PROBLEMS.filter(p => les.includes(p.lesson))), ch = shuffle(les.flatMap(id => L[id].checks)), qs = shuffle([...pool.slice(0, 7), ...ch].slice(0, 10)), main = $('#main');
  main.innerHTML = `<section class="band"><p class="crumb"><a href="#path">Path</a></p><h1>Checkpoint: ${esc(UNITS[u - 1].title)}</h1><p class="lead">${qs.length} mixed questions, 25 minutes, one try each and no hints. You need 70% to pass. Use pen and paper, not a calculator.</p><button class="btn" id="go">Start the clock</button><div id="run"></div></section>`;
  $('#go').onclick = () => { $('#go').remove(); const run = $('#run'); let k = 0, ok = 0, over = false; run.innerHTML = '<div class="meter"><span class="clock"></span><span class="count"></span></div><div class="slot"></div>'; const c = countdown(1500, $('.clock', run), () => end());
    const nx = () => { if (over) return; if (k >= qs.length) return end(); $('.count', run).textContent = `Question ${k + 1} of ${qs.length}`; const s = $('.slot', run); s.innerHTML = ''; s.append(questionCard(qs[k], {hints: false, tutor: false, onDone: r => { if (r) ok++; k++; const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'Next'; b.onclick = nx; $('.fb', s).append(b); }})); };
    const end = () => { if (over) return; over = true; c.stop(); const pass = ok / qs.length >= .7; if (pass) tick('cp' + u, 1); run.innerHTML = `<div class="donebar"><strong>${ok} of ${qs.length}. ${pass ? 'Passed.' : 'Not yet.'}</strong> <span>${pass ? 'Unit complete once your lessons are done.' : 'Look back at what you missed. Those questions are now in your daily reviews.'}</span> <a class="btn" href="#path">Back to the path</a></div>`; }; nx(); };
}

/* ---------- mock online test, in the format candidates report for Optiver ---------- */
function testView() {
  $('#main').innerHTML = `<section class="band"><p class="crumb"><a href="#interview">Interview</a></p><h1>Mock online test</h1><p class="lead">80 sums, 8 minutes, four options each. One mark for right, minus one for wrong, nothing for a skip.</p><p class="note">Candidates report this format for Optiver's trader test. Optiver doesn't publish the format or a pass mark. Your real test may differ.</p><div class="row"><button class="btn" data-n="80" data-s="480">Start: 80 in 8</button><button class="btn line" data-n="20" data-s="120">Short: 20 in 2</button></div><div id="run"></div>${historyTable('test')}</section>`;
  $$('[data-n]').forEach(b => b.onclick = () => { const n = +b.dataset.n, secs = +b.dataset.s, run = $('#run'); $('.row').remove(); let k = 0, ok = 0, bad = 0, over = false, cur; const miss = [];
    run.innerHTML = `<div class="sprint"><div class="meter"><span class="clock"></span><span class="count"></span></div><p class="sum"></p><div class="mcq"></div><button class="btn line skip">Skip</button><p class="note">Keys 1 to 4 choose, S skips.</p></div>`; const c = countdown(secs, $('.clock', run), () => end());
    const nx = () => { if (k++ >= n) return end(); cur = GEN.arith(k < n * .3 ? 1 : k < n * .7 ? 2 : 3); cur.o = GEN.options(cur.v); $('.sum', run).textContent = cur.q; $('.count', run).textContent = `${k} of ${n}`; $('.mcq', run).innerHTML = cur.o.map((o, i) => `<button type="button" data-i="${i}"><small>${i + 1}</small>${o}</button>`).join(''); };
    const ans = i => { if (over) return; if (cur.o[i] === cur.v) ok++; else { bad++; miss.push(`${cur.q}  →  ${cur.v}`); } nx(); };
    run.onclick = e => { const b = e.target.closest('[data-i]'); if (b) ans(+b.dataset.i); else if (e.target.closest('.skip')) nx(); }; const key = e => { if (over || e.metaKey || e.ctrlKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return; if ('1234'.includes(e.key)) { e.preventDefault(); ans(+e.key - 1); } else if (e.key === 's') nx(); }; addEventListener('keydown', key); onLeave(() => removeEventListener('keydown', key));
    const end = () => { if (over) return; over = true; c.stop(); const sc = ok - bad; moveSkill('mental', clamp(100 * sc / n, 0, 100), .5); addMock('test', n + ' in ' + secs / 60, clamp(5 * sc / n, 0, 5), `Net ${sc}: ${ok} right, ${bad} wrong, ${n - ok - bad} not answered`); run.innerHTML = `<div class="donebar"><strong>Net score ${sc} out of ${n}.</strong> <span>${ok} right, ${bad} wrong, ${n - ok - bad} not answered.</span> <a class="btn" href="#train">Train your weak spots</a></div>${miss.length ? '<h2>What you missed</h2><ul class="miss">' + miss.map(m => `<li>${esc(m)}</li>`).join('') + '</ul>' : ''}`; }; nx(); });
}
const historyTable = kind => { const m = mocks(kind).slice(0, 6); return m.length ? `<h2>Your last tries</h2><div class="scroll"><table><thead><tr><th>When</th><th>What</th><th>Score</th></tr></thead><tbody>${m.map(x => `<tr><td>${new Date(x.t).toLocaleDateString('en-GB', {day: 'numeric', month: 'short'})}</td><td>${esc(x.title)}${x.note ? '<br><small>' + esc(x.note) + '</small>' : ''}</td><td>${x.score}/5</td></tr>`).join('')}</tbody></table></div>` : ''; };
