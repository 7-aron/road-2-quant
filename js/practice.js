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
function trainView(jump) {
  const due = dueItems(), done = today().train;
  $('#main').innerHTML = `<section class="band"><h1>Practice</h1>
   <div class="modes"><button class="mode u1" id="go">${icon('clock', 28)}<b>${done ? 'Daily trainer: done today' : 'Daily trainer'}</b><span>About 15 minutes: a sprint, ${due.length ? plural(due.length, 'question') + ' you\'re about to forget' : 'number sequences'} and something new.</span></button><a class="mode u2" href="#cards">${icon('cards', 28)}<b>Flashcards</b><span>Quick recall from lessons you've finished.</span></a><a class="mode u3" href="#build">${icon('q', 28)}<b>Build a test</b><span>Choose the topics, level and length.</span></a><a class="mode u5" href="#drills">${icon('loop', 28)}<b>Drills</b><span>${Object.keys(V).length} question types with new numbers every time.</span></a><a class="mode u4" href="#mistakes">${icon('pen', 28)}<b>Mistake log</b><span>${(n => n ? plural(n, 'question') + ' to put right.' : 'What you miss, why, and the pattern.')(Object.entries(S.items).filter(([id, o]) => P[id] && o.last === 0).length)}</span></a><a class="mode u6" href="#greenbook">${icon('book', 28)}<b>Green Book guide</b><span>Each section matched to lessons and original problems.</span></a><a class="mode u1" href="#papers">${icon('flag', 28)}<b>Timed papers</b><span>Five online-test formats, against the clock.</span></a></div>
   <div class="row"><span><b>Short drills:</b></span><button class="btn line" data-d="sprint">2-minute sprint</button><button class="btn line" data-d="seq">10 number sequences</button><span class="note">Best sprint: ${S.best.sprint?.v || 0} right a minute. ${plural(streak(), 'day')} in a row.</span></div><div id="run"></div></section>
   <section class="band" id="bank" style="padding-top:0"></section>`;
  $('#go').onclick = daily; $$('[data-d]').forEach(b => b.onclick = () => { tidy(); const r = $('#run'); r.scrollIntoView({block: 'center'}); b.dataset.d === 'sprint' ? sprint(r, 120, x => { r.innerHTML = sprintDone(x); }) : seqDrill(r, 10, () => {}); });
  bankView($('#bank')); if (jump) $('#bank').scrollIntoView();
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
let bank = {skills: [], tier: '', show: 'all', q: '', n: 12};
const problemsView = () => trainView(true);
const topicList = (on, count = true) => { const ks = [...new Set(LESSONS.filter(l => PROBLEMS.some(p => p.lesson === l.id)).map(l => l.skill))]; return `<ul class="topics">${ks.map(k => `<li><label><input type="checkbox" value="${k}" ${on.includes(k) ? 'checked' : ''}><span>${SKILLS[k]}</span>${count ? `<small>${PROBLEMS.filter(p => skillOf(p) === k).length}</small>` : ''}</label></li>`).join('')}</ul>`; };
const levels = (v, all = true) => `<div class="segs" role="group" aria-label="Level">${[['', 'All'], ['1', TIER[1]], ['2', TIER[2]], ['3', TIER[3]]].slice(all ? 0 : 1).map(([k, t]) => `<button type="button" data-l="${k}" aria-pressed="${k === v}">${t}</button>`).join('')}</div>`;
function bankView(host) {
  host.innerHTML = `<div class="bank"><div><h2>Topics</h2>${topicList(bank.skills)}</div><div><div class="head"><h2>Problems <small id="cnt"></small></h2>${levels(bank.tier)}</div><p class="note">Original problems in the style of quant interviews. Try each one on paper first.</p><form class="filters" onsubmit="return false"><label>Show <select id="fw"><option value="all">All</option><option value="new">Not tried</option><option value="miss">Got wrong</option></select></label><label>Contains <input id="fq" type="search"></label></form><div class="plist" id="pl"></div><div class="row"><button class="btn line" id="more">Show more</button></div><div class="offer"><p><b>Turn these into a test.</b> No hints, marked at the end.</p><button class="btn" id="mkt">Start a test</button></div></div></div>`;
  $('#fw').value = bank.show; $('#fq').value = bank.q; let r = [];
  const draw = () => { r = PROBLEMS.filter(p => (!bank.skills.length || bank.skills.includes(skillOf(p))) && (!bank.tier || p.tier === +bank.tier) && (bank.show === 'all' || (bank.show === 'new' ? !S.items[p.id] : S.items[p.id]?.last === 0)) && (p.title + p.q).toLowerCase().includes(bank.q.toLowerCase()));
    $('#cnt').textContent = r.length; $('#more').hidden = r.length <= bank.n; $('.offer', host).hidden = r.length < 3; $('#pl').innerHTML = r.slice(0, bank.n).map(p => { const o = S.items[p.id]; return `<details data-id="${p.id}"><summary><span class="st ${o ? (o.last ? 'ok' : 'no') : ''}">${o ? (o.last ? 'Solved' : 'Missed') : 'New'}</span><b>${esc(p.title)}</b><span class="tier t${p.tier}">${TIER[p.tier]}</span><span class="tp">${esc(L[p.lesson].title)}</span></summary></details>`; }).join('') || '<p>Nothing matches. Try fewer filters.</p>';
    $$('#pl details').forEach(d => d.ontoggle = () => { if (d.open && !d.dataset.in) { d.dataset.in = 1; d.append(questionCard(P[d.dataset.id], {head: false})); } }); };
  const set = o => { bank = {...bank, n: 12, ...o}; draw(); };
  $$('.topics input', host).forEach(c => c.onchange = () => set({skills: $$('.topics input:checked', host).map(x => x.value)})); $$('[data-l]', host).forEach(b => b.onclick = () => { $$('[data-l]', host).forEach(x => x.setAttribute('aria-pressed', x === b)); set({tier: b.dataset.l}); });
  $('#fw').onchange = e => set({show: e.target.value}); $('#fq').oninput = e => set({q: e.target.value}); $('#more').onclick = () => { bank.n += 24; draw(); }; $('#mkt').onclick = () => runTest(shuffle(r).slice(0, 10)); draw();
}

/* ---------- a test you build yourself ---------- */
function buildView() {
  let lv = '2', n = 10; $('#main').innerHTML = `<section class="band"><p class="crumb"><a href="#train">Practice</a></p><h1>Build a test</h1><p class="lead">No hints and one try each. Everything you miss goes into your daily reviews.</p><div class="bank"><div><h2>Topics</h2><p class="note">Leave them all clear for a mix.</p>${topicList([], false)}</div><div><h2>Level</h2>${levels(lv, false)}<h2>Length</h2><div class="segs" role="group" aria-label="Length" id="len">${[5, 10, 20].map(x => `<button type="button" data-n="${x}" aria-pressed="${x === n}">${x} questions</button>`).join('')}</div><div class="offer"><p id="sum" role="status"></p><button class="btn" id="go">Start the test</button></div></div></div></section>`;
  const pool = () => { const k = $$('.topics input:checked').map(x => x.value); return PROBLEMS.filter(p => p.tier === +lv && (!k.length || k.includes(skillOf(p)))); }, say = () => { const c = Math.min(n, pool().length); $('#sum').textContent = c ? `${plural(c, 'question')}, ${c * 2.5 % 1 ? (c * 2.5).toFixed(1) : c * 2.5} minutes.` : 'No problems match. Pick another level or more topics.'; $('#go').disabled = !c; };
  const press = (sel, f) => $$(sel).forEach(b => b.onclick = () => { $$(sel).forEach(x => x.setAttribute('aria-pressed', x === b)); f(b); say(); }); press('[data-l]', b => lv = b.dataset.l); press('[data-n]', b => n = +b.dataset.n); $$('.topics input').forEach(c => c.onchange = say); say(); $('#go').onclick = () => runTest(shuffle(pool()).slice(0, n));
}
function runTest(qs, secs = qs.length * 150, done) {
  tidy(); $('#main').innerHTML = '<section class="band"><p class="crumb"><a href="#train">Practice</a></p><h1>Your test</h1><div id="run"></div></section>'; scrollTo(0, 0);
  quiz($('#run'), qs, secs, (ok, miss) => (done?.(ok), `<strong>${ok} of ${qs.length}.</strong> <span>${ok === qs.length ? 'Every one right.' : 'What you missed is in your daily reviews.'}</span> <button class="btn" onclick="route()">Back</button></div>${miss.length ? '<h2>Look at these again</h2><ul class="res">' + miss.map(p => `<li><a href="#problem-${p.id}">${icon('q')}<span>${esc(p.title)}</span><small>${esc(L[p.lesson].title)}</small></a></li>`).join('') + '</ul>' : ''}<div>`));
}

/* ---------- flashcards from finished lessons. You mark yourself, so they never move your skill levels. ---------- */
function cardsView() {
  const ids = LESSONS.filter(l => lessonDone(l.id)).map(l => l.id), from = ids.length ? ids : LESSONS.slice(0, 3).map(l => l.id), when = c => S.ticks['fc' + c.id]?.t || 0, deck = shuffle(from.flatMap(i => L[i].checks)).sort((a, b) => when(a) - when(b)).slice(0, 10); let k = 0, knew = 0, todo = deck.length;
  $('#main').innerHTML = `<section class="band"><p class="crumb"><a href="#train">Practice</a></p><h1>Flashcards</h1><p class="lead">${ids.length ? 'Answer in your head or out loud, then turn the card over.' : 'You haven\'t finished a lesson yet, so these come from the first three.'}</p><div class="prog" style="max-width:760px"><i></i></div><div id="run"></div></section>`; const run = $('#run');
  const show = () => { $('.prog i').style.width = 100 * k / todo + '%'; const c = deck[k];
    if (!c) { const d = today(); d.cards = (d.cards || 0) + 1; d.q++; save(); run.innerHTML = `<div class="donebar" style="max-width:760px"><strong>Finished.</strong> <span>You knew ${knew} of ${todo} first time.</span> <button class="btn" id="ag">Another ten</button></div>`; $('#ag').onclick = cardsView; return; }
    run.innerHTML = `<article class="fcard u${L[c.lesson].unit}"><small class="tag">${esc(L[c.lesson].title)}</small>${mdo(c.q)}<div class="fa" hidden><p><b>${mdi(answerText(c.a))}</b></p>${mdo(c.ex)}</div></article><div class="row"><button class="btn" id="fl">Turn over</button></div>`;
    $('#fl').onclick = () => { $('.fa', run).hidden = false; $('.row', run).innerHTML = '<button class="btn" id="yes">I knew it</button><button class="btn line" id="no">Not yet</button>'; const go = y => { if (k < todo && y) knew++; if (y) S.ticks['fc' + c.id] = {v: 1, t: now()}; else if (k < todo) deck.push(c); k++; save(); show(); }; $('#yes').onclick = () => go(true); $('#no').onclick = () => go(false); $('#yes').focus({preventScroll: true}); }; }; show();
}

/* Questions one at a time against a clock, one try each. done(right, missed) returns the closing message. */
function quiz(run, qs, secs, done, opts = {}) {
  let k = 0, ok = 0, over = false; const miss = []; run.innerHTML = '<div class="meter"><span class="clock"></span><span class="count"></span></div><div class="slot"></div>'; const c = countdown(secs, $('.clock', run), () => end());
  const nx = () => { if (over) return; if (k >= qs.length) return end(); const it = qs[k]; $('.count', run).textContent = `Question ${k + 1} of ${qs.length}`; const s = $('.slot', run); s.innerHTML = ''; s.append(questionCard(it, {hints: false, tutor: false, ...opts, onDone: r => { if (r) ok++; else if (PROBLEMS.includes(it)) miss.push(it); k++; const b = document.createElement('button'); b.className = 'btn'; b.textContent = k >= qs.length ? 'Finish' : 'Next'; b.onclick = nx; $('.fb', s).append(b); }})); };
  const end = () => { if (over) return; over = true; c.stop(); run.innerHTML = '<div class="donebar">' + done(ok, miss) + '</div>'; }; nx();
}

/* ---------- unit checkpoint: 10 questions, no hints, 25 minutes, 70% to pass ---------- */
const passed = u => !!S.ticks['cp' + u]?.v;
function checkpointView(u) {
  const les = coreLessons(u).map(l => l.id), pool = shuffle(PROBLEMS.filter(p => les.includes(p.lesson))), ch = shuffle(les.flatMap(id => L[id].checks)), qs = shuffle([...pool.slice(0, 7), ...ch].slice(0, 10)), main = $('#main');
  main.innerHTML = `<section class="band"><p class="crumb"><a href="#path">Path</a></p><h1>Checkpoint: ${esc(UNITS[u - 1].title)}</h1><p class="lead">${qs.length} mixed questions, 25 minutes, one try each and no hints. You need 70% to pass. Use pen and paper, not a calculator.</p><button class="btn" id="go">Start the clock</button><div id="run"></div></section>`;
  $('#go').onclick = () => { $('#go').remove(); quiz($('#run'), qs, 1500, ok => { const pass = ok / qs.length >= .7; if (pass) tick('cp' + u, 1); return `<strong>${ok} of ${qs.length}. ${pass ? 'Passed.' : 'Not yet.'}</strong> <span>${pass ? 'Unit complete once your lessons are done.' : 'Look back at what you missed. Those questions are now in your daily reviews.'}</span> <a class="btn" href="#path">Back to the path</a>`; }); };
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
