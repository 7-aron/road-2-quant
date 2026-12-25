/* Stand-ins for when the course runs as an ordinary website, such as GitHub Pages, instead of inside claude.ai.
   Voice and speech come from the browser. AI feedback is a copy-and-paste hand-off to the person's own Claude chat,
   because a public page has nowhere safe to keep an AI key. */
const ON_WEB = !window.claude?.use;
const Web = {
  tts() {
    const s = window.speechSynthesis; if (!s) return null;
    const voice = () => { const v = s.getVoices().filter(v => /^en/i.test(v.lang)); return v.find(v => /en.GB/i.test(v.lang) && /natural|google|premium|enhanced/i.test(v.name)) || v.find(v => /natural|google|premium|enhanced/i.test(v.name)) || v.find(v => /en.GB/i.test(v.lang)) || v[0]; };
    s.getVoices(); let stopNow = null;
    const stop = () => { const f = stopNow; stopNow = null; s.cancel(); f?.(); };
    return {stop, speak(text, {rate = 1} = {}) {
      stop();
      /* Read a sentence at a time: some browsers cut long passages off part-way. */
      const parts = text.match(/[^.!?]+(?:[.!?]+|$)\s*/g) || [text];
      return new Promise((res, rej) => {
        let i = 0, on = true, t; const fail = code => { if (on) { on = false; clearTimeout(t); rej({code}); } }; stopNow = () => fail('stopped');
        const next = () => { if (!on) return; if (i >= parts.length) { on = false; stopNow = null; return res(); } const u = new SpeechSynthesisUtterance(parts[i++]), v = voice(); if (v) u.voice = v; u.lang = v?.lang || 'en-GB'; u.rate = rate; clearTimeout(t); t = setTimeout(() => { if (!s.speaking) fail('silent'); }, 4000); u.onstart = () => clearTimeout(t); u.onend = next; u.onerror = () => fail('error'); s.speak(u); };
        next();
      });
    }};
  },
  dictation() {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return null;
    const subs = {partial: new Set(), final: new Set(), state: new Set()}, tell = (k, v) => subs[k].forEach(f => f(v)), sub = k => f => { subs[k].add(f); return () => subs[k].delete(f); };
    let r = null, want = false;
    return {onPartial: sub('partial'), onFinal: sub('final'), onState: sub('state'),
      start() { return new Promise((res, rej) => { want = true; const go = () => { r = new R(); r.lang = 'en-GB'; r.continuous = true; r.interimResults = true; r.onstart = res;
        r.onresult = e => { let p = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const x = e.results[i]; if (x.isFinal) tell('final', {text: x[0].transcript.trim()}); else p += x[0].transcript; } if (p) tell('partial', {text: p}); };
        r.onerror = e => { if (e.error !== 'no-speech') { want = false; rej({code: e.error}); } }; r.onend = () => { if (want) go(); else tell('state', {state: 'idle'}); }; r.start(); }; try { go(); } catch (e) { want = false; rej(e); } }); },
      stop() { want = false; try { r?.stop(); } catch (e) {} }};
  },
  /* Shows the request to copy, then waits for the reply to be pasted back. Resolves like Claude's own answer would. */
  ask(input) {
    const text = typeof input === 'string' ? input : input.length === 1 ? input[0].content : input.map((m, i) => i === 0 ? m.content : (m.role === 'user' ? 'STUDENT: ' : 'YOU: ') + m.content).join('\n\n') + '\n\nWrite only your next reply.';
    return new Promise((res, rej) => {
      const d = document.createElement('dialog'); d.className = 'bridge'; d.setAttribute('aria-labelledby', 'brh');
      d.innerHTML = `<form method="dialog"><h2 id="brh">Ask Claude</h2><p>This website can't talk to an AI by itself, so you carry the message across. A free Claude account is enough.</p>
        <ol><li><button type="button" class="btn" id="brc">Copy the request</button></li><li><a class="btn line" href="https://claude.ai/new" target="_blank" rel="noopener">Open Claude</a> and paste it there. Use one chat per exercise.</li><li><label for="brt">Copy Claude's whole reply and paste it here</label><textarea id="brt" rows="6"></textarea></li></ol>
        <details><summary>See the request</summary><p class="note">It can include the answer, so look only if you don't mind that.</p><textarea id="brq" rows="6" readonly></textarea></details>
        <p class="fb bad" id="bre" role="status"></p><div class="row"><button type="button" class="btn" id="bru">Use this reply</button><button type="button" class="btn line" id="brx">Cancel</button></div></form>`;
      document.body.append(d); $('#brq', d).value = text; let done = false;
      const end = f => { if (done) return; done = true; removeEventListener('hashchange', gone); d.close(); d.remove(); f(); }, gone = () => end(() => rej({code: 'cancelled'})); addEventListener('hashchange', gone);
      $('#brc', d).onclick = e => navigator.clipboard.writeText(text).then(() => e.target.textContent = 'Copied', () => { $('details', d).open = true; $('#brq', d).select(); $('#bre', d).textContent = 'Copying was blocked. Copy the selected text yourself.'; });
      $('#bru', d).onclick = () => { const t = $('#brt', d).value.trim(); if (!t) { $('#bre', d).textContent = 'Paste Claude\'s reply first.'; return; } if (t === text.trim()) { $('#bre', d).textContent = 'That\'s the request. Paste Claude\'s reply instead.'; return; } end(() => res({text: t})); };
      $('#brx', d).onclick = gone; d.oncancel = e => { e.preventDefault(); gone(); }; d.showModal();
    });
  }
};
