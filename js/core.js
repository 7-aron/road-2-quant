/* Shared helpers: text rendering, content parsing, saved progress, skill model. Loaded before everything else. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const pick = a => a[Math.floor(Math.random() * a.length)];
const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rint(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const dayKey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const niceDate = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'}); };
const daysUntil = k => { const [y, m, d] = k.split('-').map(Number), n = new Date(); return Math.round((new Date(y, m - 1, d) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); };
const fmt = (x, dp = 2) => Number.isInteger(x) ? x.toLocaleString('en-GB') : x.toLocaleString('en-GB', {maximumFractionDigits: dp});

/* ---------- text: a small safe Markdown with KaTeX. Everything is escaped before it becomes HTML. ---------- */
/* \ca, \cb and \cc colour a term to match the same thing in a figure. Only those three classes are trusted. */
const TEXMAC = {'\\ca': '\\htmlClass{ka}{#1}', '\\cb': '\\htmlClass{kb}{#1}', '\\cc': '\\htmlClass{kc}{#1}', '\\Var': '\\operatorname{Var}', '\\Cov': '\\operatorname{Cov}', '\\Corr': '\\operatorname{Corr}', '\\dd': '\\,\\mathrm{d}', '\\e': '\\mathrm{e}'};
function tex(src, block) {
  if (window.katex) try { return katex.renderToString(src, {displayMode: block, throwOnError: false, strict: false, macros: {...TEXMAC}, trust: c => c.command === '\\htmlClass' && /^k[abc]$/.test(c.class)}); } catch (e) {}
  return '<code>' + esc(src) + '</code>';
}
/* Course content writes code as ~x~ and ~~~ so it can live in template strings. Text from Claude uses backticks. */
const own = s => String(s).replace(/~~~/g, '```').replace(/~([^~\n]+)~/g, '`$1`');
function md(text, {lines = false} = {}) {
  const keep = [], hold = h => '\u0001' + (keep.push(h) - 1) + '\u0002';
  let s = String(text ?? '').replace(/[\u0001\u0002]/g, '').replace(/\r/g, '');
  s = s.replace(/```[a-z+]*\n?([\s\S]*?)```/gi, (_, c) => hold('<pre><code>' + esc(c.replace(/\n$/, '')) + '</code></pre>'));
  s = s.replace(/`([^`\n]+)`/g, (_, c) => hold('<code>' + esc(c) + '</code>'));
  s = s.replace(/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]/g, (_, a, b) => hold('<div class="tex">' + tex(a || b, true) + '</div>'));
  s = s.replace(/\$([^$\n]+?)\$|\\\((.+?)\\\)/g, (_, a, b) => hold(tex(a || b, false)));
  s = esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|\s)\*([^*\n]+)\*/g, '$1<em>$2</em>').replace(/\{([abc]):([^{}]+)\}/g, '<span class="w$1">$2</span>');
  const out = []; let list = null;
  for (const raw of s.split('\n')) {
    const l = raw.trim(), m = l.match(/^(?:([-•*])|(\d+)[.)])\s+(.*)$/);
    if (m && !lines) { const t = m[1] ? 'ul' : 'ol'; if (list !== t) { if (list) out.push('</' + list + '>'); out.push('<' + t + (t === 'ol' && +m[2] !== 1 ? ' start="' + +m[2] + '"' : '') + '>'); list = t; } out.push('<li>' + m[3] + '</li>'); continue; }
    if (list) { out.push('</' + list + '>'); list = null; }
    if (!l) continue;
    const h = l.match(/^#{1,4}\s+(.*)$/);
    out.push(h ? '<h4>' + h[1] + '</h4>' : /^\u0001\d+\u0002$/.test(l) && /^<(pre|div)/.test(keep[+l.slice(1, -1)]) ? l : (lines ? '<div class="ln">' : '<p>') + l + (lines ? '</div>' : '</p>'));
  }
  if (list) out.push('</' + list + '>');
  let h = out.join('');
  for (let i = 0; i < 3 && /\u0001/.test(h); i++) h = h.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[+i]);
  return h;
}
const mdi = t => md(own(t)).replace(/^<p>([\s\S]*)<\/p>$/, '$1');   // course text, inline when it's one paragraph
const mdo = t => md(own(t));

/* ---------- content ----------
   Lesson:  # id | skill | unit | title | minutes | tracks | after (optional: the lesson it follows)      then  why:, steps, worked:, trap:, ? checks, link:
   Step:    [visual spec]  board lines  >> narration
   Check:   ? question || = number ~tolerance || explanation     or  || option ;; *right option ;; option || explanation
   Problem: ## id | lesson | tier | title   then text, = answer, - hints, > solution */
const LESSONS = [], PROBLEMS = [], CODE = [], L = {}, P = {}, C = {};
function parseNum(s) { s = String(s).trim(); const f = s.match(/^(-?[\d.]+)\s*\/\s*([\d.]+)$/); return f ? f[1] / f[2] : Number(s); }
function parseAns(s) {
  const m = s.trim().replace(/^=\s*/, '').split('~'), v = parseNum(m[0]);
  return {type: 'num', v, show: m[0].trim(), tol: m[1] ? +m[1] : Number.isInteger(v) ? 1e-6 : Math.max(1e-9, Math.abs(v) * 0.005)};
}
function addLessons(src) {
  for (const block of src.split(/\n(?=# \S+ \|)/)) {
    const lines = block.trim().split('\n'); if (!/^# \S+ \|/.test(lines[0])) continue;
    const [id, skill, unit, title, mins, tr, after] = lines[0].slice(2).split('|').map(x => x.trim());
    const o = {id, skill, unit: +unit, title, mins: +mins, tracks: tr, steps: [], checks: [], links: []};
    let cur = null, code = false;
    for (const l of lines.slice(1)) {
      if (/^~~~/.test(l)) code = !code;
      let m;
      if (code || (cur && /^~~~/.test(l))) { cur.board.push(l); continue; }
      if (m = l.match(/^why: (.*)/)) o.why = m[1];
      else if (m = l.match(/^worked: (.*)/)) { o.worked = m[1]; cur = null; }
      else if (m = l.match(/^trap: (.*)/)) { o.trap = m[1]; cur = null; }
      else if (m = l.match(/^link: (.*) \| (.*)/)) o.links.push({t: m[1], u: m[2]});
      else if (m = l.match(/^\? (.*)/)) {
        const [q, a, ex] = m[1].split(' || ');
        const c = {id: id + '?' + o.checks.length, q, ex, lesson: id, tier: 1};
        c.a = /^\s*=/.test(a) ? parseAns(a) : {type: 'mc', opts: a.split(' ;; ').map(x => x.trim().replace(/^\*/, '')), v: a.split(' ;; ').findIndex(x => x.trim()[0] === '*')};
        o.checks.push(c); P[c.id] = c; cur = null;
      }
      else if (m = l.match(/^\[(.*)\]$/)) { cur = {vis: m[1], board: [], say: ''}; o.steps.push(cur); }
      else if (cur && /^>> /.test(l)) { cur.say = l.slice(3); }
      else if (cur && l.trim()) cur.board.push(l);
    }
    const at = after ? LESSONS.findIndex(x => x.id === after) : -1; if (after && at < 0) console.error('Lesson ' + id + ' follows ' + after + ', which does not exist');
    at < 0 ? LESSONS.push(o) : LESSONS.splice(at + 1, 0, o); L[id] = o;
  }
}
function addProblems(src) {
  for (const block of src.split(/\n(?=## )/)) {
    const ls = block.trim().split('\n'); if (!ls[0].startsWith('## ')) continue;
    const [id, lesson, tier, title] = ls[0].slice(3).split('|').map(x => x.trim());
    const p = {id, lesson, tier: +tier, title, q: '', hints: [], ex: ''};
    for (const l of ls.slice(1)) {
      if (l.startsWith('= ')) p.a = parseAns(l); else if (l.startsWith('- ')) p.hints.push(l.slice(2));
      else if (l.startsWith('> ')) p.ex = l.slice(2); else p.q += (p.q ? '\n' : '') + l;
    }
    PROBLEMS.push(p); P[id] = p;
  }
}
function addCode(a) { for (const c of a) { CODE.push(c); C[c.id] = c; } }
const skillOf = it => L[it.lesson]?.skill;
const TIER = ['', 'Beginner', 'Intermediate', 'Advanced'];

/* Marks a typed or chosen answer. Accepts 3/4, 0.75, 75%, £1,200. */
function isRight(a, given) {
  if (a.type === 'mc') return +given === a.v;
  let s = String(given).trim().replace(/[£$€,\s]|degrees?|°/gi, '').replace('−', '-'); if (!s) return null;
  const pc = /%$/.test(s); s = s.replace(/%$/, '');
  const v = parseNum(s); if (!Number.isFinite(v)) return null;
  const ok = x => Math.abs(x - a.v) <= a.tol + 1e-12;
  return ok(v) || (pc && ok(v / 100));
}
const answerText = a => a.type === 'mc' ? a.opts[a.v] : a.show;

/* ---------- saved progress ----------
   Kept in this browser at once, and in the person's private part of the page's database when that's available,
   so it follows them between devices. Every entry has a time, and merging keeps the newer one. */
const KEY = 'road2quant.v1';
const blank = () => ({epoch: 0, prefs: {}, lessons: {}, items: {}, skills: {}, days: {}, mocks: {}, ticks: {}, best: {}, code: {}, apps: {}, stories: {}, why: {}, takes: {}});
let S = blank();
const now = () => Date.now();
const newer = (a, b) => { const o = {...a}; for (const k in b) if (!o[k] || (b[k].t || 0) > (o[k].t || 0)) o[k] = b[k]; return o; };
function merge(a, b) {
  if (!b) return a; if ((b.epoch || 0) > (a.epoch || 0)) return {...blank(), ...b}; if ((b.epoch || 0) < (a.epoch || 0)) return a;
  const o = {epoch: a.epoch || 0}; for (const k of ['prefs', 'lessons', 'items', 'skills', 'mocks', 'ticks', 'best', 'code', 'apps', 'stories', 'why', 'takes']) o[k] = newer(a[k] || {}, b[k] || {});
  o.days = {...(a.days || {})}; for (const d in b.days || {}) { const x = o.days[d] || {}, y = b.days[d]; o.days[d] = {}; for (const f of ['q', 'ok', 'sec', 'train', 'cards']) o.days[d][f] = Math.max(x[f] || 0, y[f] || 0); }
  return o;
}
/* Pasted progress is only accepted when every part has the shape this app writes. */
const goodSave = o => { const obj = x => x && typeof x === 'object' && !Array.isArray(x); return obj(o) && obj(o.lessons) && obj(o.items) && obj(o.skills) && Object.keys(blank()).every(k => k === 'epoch' ? o[k] === undefined || Number.isFinite(o[k]) : o[k] === undefined || (obj(o[k]) && Object.values(o[k]).every(obj))) && Object.values(o.skills).every(x => Number.isFinite(x.v)); };
try { S = merge(blank(), JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (e) {}
const Cloud = {
  db: null, doc: null, ready: false, busy: false, dirty: false, state: 'local',
  async start() {
    if (!window.claude?.use) return;
    try {
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
      const id = db && user && await user.id(); if (!id) return;
      this.db = db; this.doc = db.doc('data/users/' + id + '/progress');
      this.doc.onSnapshot(snap => {
        if (snap.metadata?.fromCache) return;                // wait for the real answer before saving over anything
        const remote = snap.exists ? JSON.parse(JSON.stringify(snap.data())) : null;
        const before = JSON.stringify(S); S = merge(S, remote?.s ? JSON.parse(remote.s) : null);
        const changed = JSON.stringify(S) !== before; keepLocal();
        const first = !this.ready; this.ready = true; this.set('saved');
        if (changed) dispatchEvent(new CustomEvent('progress'));
        if (first && JSON.stringify(S) !== (remote?.s || '')) this.push();
      }, () => this.set('local'));
    } catch (e) { this.set('local'); }
  },
  set(s) { this.state = s; const e = $('#sync'); if (e) e.textContent = s === 'saved' ? 'Progress saved to your account' : s === 'saving' ? 'Saving' : 'Progress saved in this browser only. To move it to another device, copy it below and add it there.'; },
  push() { this.dirty = true; clearTimeout(this.timer); this.timer = setTimeout(() => this.flush(), 1200); },
  async flush() {
    if (!this.ready || this.busy || !this.dirty) return;
    this.busy = true; this.dirty = false; this.set('saving');
    try { await this.doc.set({s: JSON.stringify(S), t: now()}); this.set('saved'); this.wait = 0; }
    catch (e) { this.dirty = true; this.set('local'); this.wait = Math.min(60000, (this.wait || 2000) * 2); this.timer = setTimeout(() => this.flush(), this.wait); this.busy = false; return; }
    this.busy = false; if (this.dirty) this.push();
  }
};
function keepLocal() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function save() { keepLocal(); Cloud.push(); }
const track = () => TRACKS[S.prefs.track?.v] ? S.prefs.track.v : 'risk';
const setPref = (k, v) => { S.prefs[k] = {v, t: now()}; save(); };
const pref = (k, d) => S.prefs[k]?.v ?? d;
const ticked = id => !!S.ticks[id]?.v;
const tick = (id, v) => { S.ticks[id] = {v: v ? 1 : 0, t: now()}; save(); };
const today = () => S.days[dayKey()] || (S.days[dayKey()] = {q: 0, ok: 0, sec: 0, train: 0});

/* ---------- learning model ----------
   A skill runs from 0 to 100. Right answers pull it towards the ceiling for that difficulty, so easy questions alone
   can never make you "ready". Wrong answers pull it down, more for easy questions. Items come back at growing gaps. */
const CEIL = [0, 58, 82, 100], GAPS = [0, 1, 3, 7, 16, 35, 70];
const skill = k => S.skills[k]?.v || 0;
function moveSkill(k, target, rate) { if (!k) return; const v = skill(k); S.skills[k] = {v: +clamp(v + (target - v) * rate, 0, 100).toFixed(2), t: now()}; }
function record(item, score, kind = 'q') {     // score: 1 unaided, 0.6 with help, 0 not solved
  const k = skillOf(item), v = skill(k), c = CEIL[item.tier] * (score || 0);
  if (score > 0) { if (c > v) moveSkill(k, c, kind === 'check' ? 0.15 : 0.25); } else if (v) moveSkill(k, 0, 0.08 * (4 - item.tier) / 3);
  const o = S.items[item.id] || {n: 0, ok: 0, box: 0}, box = score === 1 ? Math.min(6, (o.box || 0) + 1) : score > 0 ? Math.max(1, o.box || 0) : 0;
  const due = new Date(); due.setHours(0, 0, 0, 0); due.setDate(due.getDate() + (score ? GAPS[box] : 1));
  S.items[item.id] = {n: o.n + 1, ok: o.ok + (score > 0 ? 1 : 0), box, due: +due, last: score, t: now()};
  const d = today(); d.q++; if (score > 0) d.ok++; save();
}
const dueItems = () => Object.entries(S.items).filter(([id, o]) => P[id] && o.due <= now()).sort((a, b) => a[1].due - b[1].due).map(([id]) => P[id]);
const lessonDone = id => !!S.lessons[id]?.done;
const inTrack = (o, t = track()) => o.tracks === 'all' || o.tracks.split(/[ ,]+/).includes(t);
const coreLessons = (u, t) => LESSONS.filter(l => (!u || l.unit === u) && inTrack(l, t));
const need = (t = track()) => TRACKS[t].need;
function readiness(t = track()) { const n = need(t), ks = Object.keys(n); return Math.round(100 * ks.reduce((s, k) => s + Math.min(1, skill(k) / n[k]), 0) / ks.length); }
function streak() { let n = 0; const d = new Date(); if (!S.days[dayKey(d)]?.q) d.setDate(d.getDate() - 1); while (S.days[dayKey(d)]?.q) { n++; d.setDate(d.getDate() - 1); } return n; }
/* Things the person writes: applications, stories, take-home drafts. Removing one leaves a dated marker, so another device doesn't bring it back. */
const put = (store, id, o) => { S[store][id] = {...o, t: now()}; save(); };
const drop = (store, id) => put(store, id, {gone: 1});
const all = store => Object.entries(S[store]).filter(([, o]) => !o.gone).map(([id, o]) => ({id, ...o}));
const mocks = kind => Object.values(S.mocks).filter(m => !kind || m.kind === kind).sort((a, b) => b.t - a.t);
function addMock(kind, title, score, note) {   // score out of 5
  S.mocks['m' + now()] = {kind, title, score: +score.toFixed(1), note: String(note || '').slice(0, 400), t: now()};
  const old = mocks().slice(80); for (const id in S.mocks) if (old.includes(S.mocks[id])) delete S.mocks[id];
  if (['video', 'live', 'case'].includes(kind)) moveSkill('interview', score * 20, 0.25);
  if (['market', 'bet', 'interval'].includes(kind)) moveSkill('trading', score * 20, 0.2);
  today().q++; save();
}

/* ---------- Claude: tutor, interviewer, voice ---------- */
const AI = {sample: null, tts: null, dict: null, known: false,
  async start() { if (window.claude?.use) { [this.sample, this.tts, this.dict] = await Promise.all(['sample', 'tts', 'dictation'].map(n => claude.use(n).catch(() => null))); } else { this.sample = m => Web.ask(m); this.tts = Web.tts(); this.dict = Web.dictation(); } this.known = true; dispatchEvent(new CustomEvent('ai')); },
  why(e) { const c = e?.code; return c === 'cancelled' ? 'Cancelled. Nothing was sent.' : ON_WEB ? 'That reply couldn\'t be read. Copy Claude\'s whole reply and try again.' : c === 'rate_limited' ? 'Claude is busy or you\'ve reached a usage limit. Try again in a few minutes.' : c === 'not_granted' ? 'This page isn\'t allowed to ask Claude. Allow it when Claude asks, then reload.' : 'Claude didn\'t answer. Try again.'; },
  async ask(messages, opts = {}) { if (!this.sample) throw {code: 'none'}; return (await this.sample(messages, opts)).text; },
  async json(prompt, opts) { const t = await this.ask(prompt, opts), m = t.match(/\{[\s\S]*\}/); if (!m) throw {code: 'format'}; return JSON.parse(m[0]); },
  say(text) { if (!this.tts || !pref('voice', true)) return Promise.reject({code: 'off'}); return this.tts.speak(text.slice(0, 1900), {language: 'en', rate: pref('rate', 1)}); },
  hush() { try { this.tts?.stop(); } catch (e) {} }
};
const noAI = () => ON_WEB ? '<p class="note">On this website you copy each request into your own Claude chat and paste the reply back.</p>' : !AI.known ? '<p class="note">Connecting to Claude.</p>' : AI.sample ? '' : '<p class="note">This part needs Claude. Open this page on claude.ai while you\'re signed in, and allow it to ask Claude when it asks.</p>';
/* A microphone button that types what you say into a text box. */
function micFor(box, slot) {
  if (!AI.dict || !slot) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'btn line'; b.textContent = 'Speak'; slot.append(b);
  let on = false, base = ''; const d = AI.dict;
  const offs = [d.onPartial?.(({text}) => { if (on) box.value = base + text; }), d.onFinal?.(({text}) => { if (on) { base = (base + text).replace(/\s*$/, ' '); box.value = base; box.dispatchEvent(new Event('input')); } }),
    d.onState?.(({state}) => { if (state === 'idle' && on) { on = false; b.textContent = 'Speak'; b.classList.remove('live'); } })];
  b.onclick = () => { if (on) { d.stop(); return; } AI.hush(); base = box.value ? box.value.replace(/\s*$/, ' ') : ''; on = true; b.textContent = 'Stop listening'; b.classList.add('live'); d.start().catch(() => { on = false; b.textContent = 'Speak'; b.classList.remove('live'); }); };
  onLeave(() => { offs.forEach(f => typeof f === 'function' && f()); if (on) d.stop(); }); return {start: () => { if (!on) b.click(); }, stop: () => { if (on) b.click(); }};
}
/* Things to tidy up when the person moves to another view. */
let leaving = []; const onLeave = f => leaving.push(f);
const tidy = () => { const l = leaving; leaving = []; l.forEach(f => { try { f(); } catch (e) {} }); AI.hush(); };
function countdown(sec, el, done) { const end = now() + sec * 1000; const go = () => { const s = Math.max(0, Math.ceil((end - now()) / 1000)); el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); el.classList.toggle('low', s <= 10); if (!s) { clearInterval(t); done(); } }; const t = setInterval(go, 250); go(); const stop = () => clearInterval(t); onLeave(stop); return {stop, left: () => Math.max(0, (end - now()) / 1000)}; }
const TEMP = {};   // unfinished interviews, handed over when the page updates itself
