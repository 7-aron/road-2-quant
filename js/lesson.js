/* Question cards, the narrated lesson player and the lesson page. */

const WHYS = {setup: 'Didn\'t know how to start', idea: 'Didn\'t know the idea', slip: 'Slipped in the working', read: 'Misread it', time: 'Ran out of time'};
/* Buttons that note why an answer went wrong. They feed the mistake log. */
function whyRow(id) {
  const d = document.createElement('div'); d.className = 'whys'; d.innerHTML = `<p>What went wrong?</p><div class="pills">${Object.entries(WHYS).map(([k, t]) => `<button type="button" class="pill" data-w="${k}" aria-pressed="${S.why[id]?.v === k}">${t}</button>`).join('')}</div>`;
  $$('[data-w]', d).forEach(b => b.onclick = () => { put('why', id, {...S.why[id], v: b.dataset.w}); $$('[data-w]', d).forEach(x => x.setAttribute('aria-pressed', x === b)); }); return d;
}
/* A fresh version of a "same idea, new numbers" question. It moves your level a little and never joins the reviews. */
function variantCard(id, onDone) {
  const it = newVariant(id), card = questionCard(it, {log: false, onDone: s => { const k = skillOf(it), c = CEIL[it.tier] * s; if (c > skill(k)) moveSkill(k, c, .08); const d = today(); d.q++; if (s) d.ok++; save(); const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = 'Another'; b.onclick = () => { const n = variantCard(id, onDone); card.replaceWith(n); $('.ans input', n).focus({preventScroll: true}); }; $('.fb', card).append(b); onDone?.(s); }}); return card;
}
/* One question. opts: hints (default true), tutor (default true), log (default true: save the result), onDone(score), kind, head. */
function questionCard(it, opts = {}) {
  const el = document.createElement('article'); el.className = 'q'; const hints = it.hints || []; let used = 0, tries = 0, over = false;
  const name = 'a' + it.id.replace(/\W/g, '_') + rint(0, 1e6);
  el.innerHTML = `${opts.head === false ? '' : `<header><h3>${esc(it.title || 'Quick check')}</h3>${it.title ? `<span class="tier t${it.tier}">${TIER[it.tier]}</span>` : ''}</header>`}
    <div class="body">${mdo(it.q)}</div><div class="hints"></div>
    <form autocomplete="off">${it.a.type === 'mc' ? `<fieldset><legend class="sr">Choose one</legend>${it.a.opts.map((o, i) => `<label class="opt"><input type="radio" name="${name}" value="${i}"><span>${mdi(o)}</span></label>`).join('')}</fieldset>` : `<label class="ans"><span class="sr">Your answer</span><input id="${name}" inputmode="text" placeholder="Your answer, like 3/4 or 0.75"></label>`}
    <div class="row"><button class="btn">Check</button>${hints.length && opts.hints !== false ? '<button type="button" class="btn line hint">Hint</button>' : ''}${opts.hints !== false ? '<button type="button" class="btn line give">Show solution</button>' : ''}</div></form>
    <div class="fb" role="status"></div>`;
  const fb = $('.fb', el);
  const end = score => {
    over = true; if (opts.log !== false) record(it, score, opts.kind || (it.id.includes('?') ? 'check' : 'q')); $$('form button, form input', el).forEach(b => b.disabled = true); $('.row', el)?.remove();
    fb.className = 'fb ' + (score ? 'good' : 'bad'); fb.innerHTML = `<p><strong>${score === 1 ? 'Correct.' : score ? 'Correct, with help.' : 'The answer is ' + mdi(answerText(it.a)) + '.'}</strong></p>${mdo(it.ex)}`;
    if (AI.sample && opts.tutor !== false) { const r = document.createElement('div'); r.className = 'row'; r.innerHTML = '<button type="button" class="btn line">Ask the tutor about this</button>'; r.firstChild.onclick = () => openTutor(it, score ? 'I got this right, but I\'d like to understand it more deeply.' : 'I got this wrong. Help me see where my thinking goes off track.'); fb.append(r); }
    if (!score && opts.log !== false && opts.tutor !== false && P[it.id]) fb.append(whyRow(it.id));
    const vs = opts.log !== false && opts.tutor !== false && !it.id.includes('?') ? variantsFor(it.lesson) : [];
    if (vs.length) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn line'; b.textContent = 'Same topic, new numbers'; b.onclick = () => { b.remove(); el.after(variantCard(pick(vs).id)); }; (fb.querySelector('.row') || fb).append(b); }
    opts.onDone?.(score);
  };
  $('form', el).onsubmit = e => {
    e.preventDefault(); if (over) return; const v = it.a.type === 'mc' ? $('input:checked', el)?.value : $('.ans input', el).value;
    const ok = v === undefined ? null : isRight(it.a, v);
    if (ok === null) { fb.className = 'fb'; fb.textContent = it.a.type === 'mc' ? 'Choose an answer first.' : 'Type a number, such as 0.25, 1/4 or 25%.'; return; }
    if (ok) return end(tries || used ? 0.6 : 1); tries++;
    if (opts.hints === false || tries >= 3 || (it.a.type === 'mc' && tries >= 2)) return end(0);
    fb.className = 'fb bad'; fb.textContent = used < hints.length ? 'Not quite. Try again, or take a hint.' : 'Not quite. Have another go.';
  };
  const h = $('.hint', el); if (h) h.onclick = () => { $('.hints', el).insertAdjacentHTML('beforeend', '<div class="hintbox">' + mdo(hints[used]) + '</div>'); if (++used >= hints.length) h.remove(); };
  const g = $('.give', el); if (g) g.onclick = () => end(0);
  return el;
}

/* The narrated walkthrough. Claude's voice reads each step when it's available, otherwise the steps are timed to reading speed. */
function player(les, host, onEnd, onPart) {
  host.innerHTML = `<div class="stage"><div class="screen" aria-live="off"></div><p class="cap"></p>
    <div class="bar"><div class="ticks">${les.steps.map((_, i) => `<button type="button" aria-label="Go to part ${i + 1}" data-i="${i}"><i></i></button>`).join('')}</div>
    <div class="ctl"><button type="button" class="btn play">Play</button><button type="button" class="btn ghost prev">Back</button><button type="button" class="btn ghost next">Next</button>
    <label class="spd">Speed <select id="spd"><option>0.8</option><option>1</option><option>1.2</option><option>1.5</option></select></label>
    <span class="spd pn"></span><label class="spd vo"><input type="checkbox" id="vo"> Voice</label></div></div></div>`;
  const scr = $('.screen', host), cap = $('.cap', host), pb = $('.play', host); let i = pref('at', {})?.id === les.id ? clamp(pref('at').i, 0, les.steps.length - 1) : 0, on = false, run = 0, timer;
  $('#spd', host).value = String(pref('rate', 1)); $('#vo', host).checked = pref('voice', true);
  const vo = () => { $('.vo', host).hidden = !AI.tts; }; vo(); const av = () => vo(); addEventListener('ai', av); onLeave(() => { removeEventListener('ai', av); run++; clearTimeout(timer); });
  const secs = () => Math.max(6, les.steps[i].say.split(/\s+/).length / 2.6) / pref('rate', 1);
  const draw = live => {
    const st = les.steps[i], w = scr.clientWidth - 40; scr.classList.toggle('live', live); scr.style.setProperty('--d', secs() + 's');
    scr.innerHTML = (st.vis ? '<div class="vis">' + Vis.draw(st.vis, w) + '</div>' : '') + '<div class="board">' + md(own(st.board.join('\n')), {lines: true}) + '</div>';
    const ls = $$('.board>*', scr); ls.forEach((l, k) => l.style.setProperty('--at', (secs() * .7 * k / ls.length + .2).toFixed(2) + 's'));
    cap.textContent = st.say; $('.pn', host).textContent = `Part ${i + 1} of ${les.steps.length}`; $$('.ticks button', host).forEach((b, k) => { b.className = k < i ? 'was' : k === i ? 'is' : ''; b.toggleAttribute('aria-current', k === i); }); onPart?.(i); $('.prev', host).disabled = !i; $('.next', host).textContent = i === les.steps.length - 1 ? 'Finish' : 'Next';
  };
  const mark = () => { if (!lessonDone(les.id)) setPref('at', {id: les.id, i, n: les.steps.length}); };
  const stop = () => { on = false; run++; clearTimeout(timer); AI.hush(); pb.textContent = 'Play'; host.firstChild.classList.remove('on'); };
  const finish = () => { stop(); onEnd?.(); };
  const step = async () => {
    const me = ++run; draw(true); host.firstChild.classList.add('on'); const wait = s => new Promise(r => timer = setTimeout(r, s * 1000));
    const t0 = now(); try { await AI.say(les.steps[i].say); if (me === run) await wait(.5); } catch (e) { if (me !== run) return; await wait(Math.max(.5, secs() - (now() - t0) / 1000)); }
    if (me !== run) return; if (i < les.steps.length - 1) { i++; mark(); step(); } else finish();
  };
  const go = k => { i = clamp(k, 0, les.steps.length - 1); mark(); if (on) { AI.hush(); step(); } else draw(false); };
  pb.onclick = () => { if (on) stop(); else { on = true; pb.textContent = 'Pause'; mark(); step(); } };
  $('.prev', host).onclick = () => go(i - 1); $('.next', host).onclick = () => i === les.steps.length - 1 ? finish() : go(i + 1);
  $$('.ticks button', host).forEach(b => b.onclick = () => go(+b.dataset.i));
  $('#spd', host).onchange = e => { setPref('rate', +e.target.value); if (on) go(i); }; $('#vo', host).onchange = e => { setPref('voice', e.target.checked); if (on) go(i); };
  let lw = 0; const ro = new ResizeObserver(() => { const w = scr.clientWidth; if (Math.abs(w - lw) > 8 && !on) { lw = w; draw(false); } }); ro.observe(scr); onLeave(() => ro.disconnect()); draw(false);
}

/* The lesson after this one: the next in the book's order while that's the chosen route, otherwise the next on the job path. */
function nextLesson(l) {
  if (byBook() && BOOKPOS[l.id]) { const n = BOOKLIST.slice(BOOKLIST.indexOf(l.id) + 1).find(x => !lessonDone(x) && (BOOKPOS[x].ch.p !== 2 || inTrack(L[x]))); if (n) return L[n]; }
  return LESSONS.slice(LESSONS.indexOf(l) + 1).find(x => inTrack(x)) || (inTrack(l) ? null : coreLessons().find(x => !lessonDone(x.id)));
}
function lessonView(id) {
  const l = L[id], main = $('#main'), probs = PROBLEMS.filter(p => p.lesson === id), codes = CODE.filter(c => c.lesson === id), nx = nextLesson(l), bp = BOOKPOS[id], deep = DEEP[id]?.sec || [];
  const near = byBook() && bp ? bp.ch.s.flatMap(s => s[2]).map(x => L[x]) : LESSONS.filter(x => x.unit === l.unit && (inTrack(x) || x === l)), part = (k, i, t) => `<li><a href="#lesson-${id}" data-go="${k}">${icon(i)}${t}</a></li>`;
  main.innerHTML = `<div class="lgrid u${l.unit}"><nav class="side" aria-label="This lesson"><div>${byBook() && bp ? `<a class="back" href="#book-${bp.ch.n}">${icon('left', 18)}Chapter ${bp.ch.n}, ${esc(bp.ch.t)}</a>` : `<a class="back" href="#unit-${l.unit}">${icon('left', 18)}Unit ${l.unit}, ${esc(UNITS[l.unit - 1].title)}</a>`}<h2>This lesson</h2><ul class="parts">${part('player', 'play', 'Lecture')}${deep.map((s, i) => `<li><a href="#lesson-${id}" data-go="sec${i}"><span class="sn">${i + 1}</span>${mdi(s.t)}</a></li>`).join('')}${part('notes', 'book', 'One more example')}${part('check', 'check', 'Final check')}${codes.length ? part('codes', 'code', 'Write the code') : ''}${probs.length ? part('practise', 'q', 'Problems') : ''}</ul><h2>${byBook() && bp ? 'In this chapter' : 'In this unit'}</h2><ul class="others">${near.map(x => `<li class="${lessonDone(x.id) ? 'ok' : ''}"><a href="#lesson-${x.id}" class="${x === l ? 'cur' : ''}" ${x === l ? 'aria-current="page"' : ''}>${icon(lessonDone(x.id) ? 'check' : 'play', 18)}${esc(x.title)}</a></li>`).join('')}</ul></div></nav>
    <div class="lmain"><section class="band lesson"><header class="lhead"><span class="ruled">${bp ? `Chapter ${bp.ch.n} · ${esc(bp.sec[1])} · Lesson ${bp.no}` : `Unit ${l.unit} · ${esc(UNITS[l.unit - 1].title)}`}</span><h1>${esc(l.title)}</h1><p class="lead">${mdi(l.why)}</p></header><div id="player"></div><div id="deep"></div>
    <div class="cols" id="notes"><div><h2>One more example</h2>${mdo(l.worked)}</div><div class="trap"><h2>Where people slip</h2>${mdo(l.trap)}</div></div>
    ${l.links.length ? `<h2>Watch or read more</h2><ul class="links">${l.links.map(x => `<li><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a></li>`).join('')}</ul>` : ''}</section>
    <section class="band alt" id="check"><h2>Final check</h2><p>Get all ${l.checks.length} right to finish the lesson. You can retry.</p><div class="stack3" id="checks"></div><div id="done"></div></section>
    ${codes.length ? `<section class="band" id="codes"><h2>Write the code</h2><div class="cards">${codes.map(codeTile).join('')}</div></section>` : ''}
    ${probs.length ? `<section class="band alt" id="practise"><h2>Problems</h2><p>Original interview-style problems on this topic, each with hints and a full solution.</p><div class="stack3" id="probs"></div></section>` : ''}</div></div>`;
  deepNotes(id, $('#deep')); requestAnimationFrame(refitAll);
  $$('[data-go]').forEach(a => a.onclick = e => { e.preventDefault(); $('#' + a.dataset.go).scrollIntoView({behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); }); { const o = $('.others'), c = $('.others .cur'); if (c) o.scrollTop += c.getBoundingClientRect().top - o.getBoundingClientRect().top - o.clientHeight / 2; } scrollTo(0, 0);
  player(l, $('#player'), () => $(deep.length ? '#sec0' : '#check').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}));
  const right = new Set(), box = $('#checks');
  const fin = () => { $('#done').innerHTML = `<div class="donebar"><strong>Lesson complete.</strong> ${nx ? `<a class="btn" href="#lesson-${nx.id}">Next: ${esc(nx.title)}</a>` : '<a class="btn" href="#path">Back to the path</a>'}</div>`; };
  const place = (c, i) => { const card = questionCard(c, {head: false, onDone: s => {
    if (s) { right.add(i); if (right.size === l.checks.length) { if (!lessonDone(id)) { S.lessons[id] = {done: now(), t: now()}; save(); } fin(); } }
    else { const b = document.createElement('button'); b.className = 'btn line'; b.textContent = 'Try this one again'; b.onclick = () => card.replaceWith(place(c, i)); $('.fb', card).append(b); } }}); return card; };
  l.checks.forEach((c, i) => box.append(place(c, i))); if (lessonDone(id)) fin();
  probs.forEach(p => $('#probs').append(questionCard(p)));
}
