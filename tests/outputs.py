"""Runs every listing in the written lessons and saves what it really prints, so no output on the site is typed by hand.
Python is run here, C++ with g++, SQL with SQLite against the code lab's tables. Traces record every line and variable."""
import contextlib, glob, io, json, os, re, sqlite3, subprocess, sys, tempfile
here = os.path.dirname(os.path.abspath(__file__)); OUT = {}; bad = 0
code = open(here + '/../content/code.js', encoding='utf8').read(); setup = re.search(r'const SQL_SETUP = R`(.*?)`', code, re.S)[1]
def fail(k, why):
    global bad; bad += 1; print('FAIL', k, why)
def show(v):
    if isinstance(v, float): return repr(round(v, 6))
    if hasattr(v, '__dict__') and type(v).__module__ == '__main__': return type(v).__name__ + '(' + ', '.join(f'{k}={show(x)}' for k, x in vars(v).items()) + ')'
    s = repr(v); return s if len(s) < 90 else s[:87] + '...'
def trace(src, k):
    steps, buf = [], io.StringIO(); env = {'__name__': '__main__'}
    def snap(f):
        v = {n: show(x) for n, x in f.f_locals.items() if not n.startswith('__') and not callable(x) and type(x).__name__ != 'module'}
        return v
    def tr(f, ev, arg):
        if f.f_code.co_filename != '<you>': return None
        if ev == 'line' or (ev == 'call' and f.f_code.co_name != '<module>' and not f.f_code.co_name.startswith('<')):
            if ev == 'line' and not f.f_code.co_name.startswith('<l'): steps.append({'l': f.f_lineno, 'v': snap(f), 'o': buf.getvalue()})
        if ev == 'return' and f.f_code.co_name not in ('<module>',) and not f.f_code.co_name.startswith('<'):
            v = snap(f); v['return'] = show(arg); steps.append({'l': f.f_lineno, 'v': v, 'o': buf.getvalue()})
        return tr
    with contextlib.redirect_stdout(buf):
        c = compile(src, '<you>', 'exec'); sys.settrace(tr)
        try: exec(c, env)
        finally: sys.settrace(None)
    v = {n: show(x) for n, x in env.items() if not n.startswith('__') and not callable(x) and type(x).__name__ != 'module'}
    steps.append({'l': 0, 'v': v, 'o': buf.getvalue()})
    if len(steps) > 90: fail(k, f'{len(steps)} steps is too many')
    return {'steps': steps}
for f in sorted(glob.glob(here + '/../content/deep-*.js'), key=lambda x: int(re.search(r'(\d+)\.js', x)[1])):
    for part in re.split(r'\n(?=@@ )', open(f, encoding='utf8').read()):
        m = re.match(r'@@ (\w+)', part)
        if not m: continue
        for i, (kind, title, src) in enumerate(re.findall(r'^~~~(\w+) ?([^\n]*)\n(.*?)^~~~$', part, re.S | re.M)):
            k = f'{m[1]}/{i}'; src = src.rstrip('\n')
            try:
                if kind == 'py':
                    r = subprocess.run([sys.executable, '-W', 'ignore', '-c', src], capture_output=True, text=True, cwd=tempfile.gettempdir(), timeout=60)
                    if r.returncode: fail(k, r.stderr[-300:])
                    OUT[k] = {'out': r.stdout.rstrip()}
                elif kind == 'trace': OUT[k] = trace(src, k)
                elif kind == 'cpp':
                    d = tempfile.mkdtemp(); open(d + '/a.cpp', 'w').write(src); r = subprocess.run(f'g++ -std=c++17 -O1 -Wall -pthread {d}/a.cpp -o {d}/a && {d}/a', shell=True, capture_output=True, text=True, timeout=60)
                    if r.returncode or r.stderr: fail(k, r.stderr[-400:])
                    OUT[k] = {'out': r.stdout.rstrip()}
                elif kind == 'sql':
                    st = []; q = []
                    for l in src.split('\n'):
                        if l.startswith('=== '):
                            db = sqlite3.connect(':memory:'); db.executescript(setup); c = db.execute('\n'.join(q)); rows = [[round(x, 4) if isinstance(x, float) else x for x in r] for r in c.fetchall()][:12]
                            st.append({'q': '\n'.join(q), 'note': l[4:], 'cols': [d[0] for d in c.description], 'rows': rows}); q = []
                        else: q.append(l)
                    if q: fail(k, 'the last stage has no === note')
                    OUT[k] = {'stages': st}
            except Exception as x: fail(k, f'{type(x).__name__}: {x}')
open(here + '/../content/outputs.js', 'w', encoding='utf8').write('/* Made by tests/outputs.py, which ran every listing. Do not edit by hand. */\nObject.assign(OUTS, ' + json.dumps(OUT, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ');\n')
print(len(OUT), 'listings run,', bad, 'problems'); sys.exit(bool(bad))
