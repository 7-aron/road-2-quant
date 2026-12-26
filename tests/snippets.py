"""Runs the code shown inside the lessons: Python with this interpreter, C++ with g++. Prints what each one gives."""
import re, subprocess, sys, glob, os, tempfile
here = os.path.dirname(os.path.abspath(__file__)); bad = 0; n = 0
CALLS = {'binsearch': "assert first_at_least([1,3,3,7],3)==1", 'hashing': "assert longest_unique('abcabcbb')==3 and two_sum([4,9,2,7],11)==(1,2)",
 'recursion': "assert len(subsets(list(range(6))))==64 and ways(5,[1,2,5])==4", 'graphs': "assert steps({'a':['b','c'],'b':['d'],'c':['d'],'d':[]},'a','d')==2",
 'heaps': "assert top_k([9,2,7,4,8],3)==[9,8,7]", 'classics': "assert best==7 and sorted(a)==list(range(10))", 'mc2': "assert abs(better.mean()-7.966)<.1 and call.std()/better.std()>2"}
PRE = {'classics': 'import random\npnl = [2, -3, 5, -1, 3, -6, 4]\nn = 10\na = list(range(10))\n'}
MAIN = {'cpp2': 'int main(){ if(count_owners()!=2||size_after_move()!=1000000||make(3)->id!=3) return 1; }', 'cpp3': '#include <cassert>\nint main(){ std::vector<double> h(3,.5); assert(std::accumulate(h.begin(),h.end(),0)==0); assert(median({5,1,9,3,4})==4); assert(total(h)==1.5); assert(clamp_to(5,1,3)==3); }',
 'concurrency': 'int main(){ std::thread a(work),b(work),c(work),d(work); a.join();b.join();c.join();d.join(); return !(counter==4000&&locked==4000); }'}
for f in sorted(glob.glob(here + '/../content/lessons-*.js')):
    if not f.endswith('-8.js') and not f.endswith('-9.js'): continue
    for les in re.split(r'\n(?=# )', open(f).read()):
        m = re.match(r'# (\w+)', les)
        if not m: continue
        blocks = re.findall(r'~~~\n(.*?)~~~', les, re.S)
        if not blocks: continue
        i = m[1]; code = '\n'.join(blocks); n += 1
        if 'std::' in code or 'template' in code:
            d = tempfile.mkdtemp(); open(d + '/a.cpp', 'w').write(code + '\n' + MAIN[i])
            r = subprocess.run(f'g++ -std=c++17 -Wall -pthread {d}/a.cpp -o {d}/a && {d}/a', shell=True, capture_output=True, text=True)
        else: r = subprocess.run([sys.executable, '-c', PRE.get(i, '') + code + '\n' + CALLS.get(i, '')], capture_output=True, text=True)
        if r.returncode: bad += 1; print('FAIL', i, r.stderr[-600:])
        elif r.stdout or r.stderr: print(i, '->', (r.stdout + r.stderr).strip()[:300])
import sqlite3
import pandas as pd, numpy as np
code = open(here + '/../content/code.js').read(); db = sqlite3.connect(':memory:'); db.executescript(re.search(r'const SQL_SETUP = R`(.*?)`', code, re.S)[1])
rng = np.random.default_rng(0); days = pd.date_range('2026-01-01', periods=60)
env = {'np': np, 'pd': pd, 'x': rng.normal(size=250), 'r': pd.Series(rng.normal(0, .01, 60)), 'df': pd.DataFrame({'date': days, 'close': 100 + rng.normal(size=60).cumsum(), 'ticker': 'AAA', 'ret': .01}),
 'trades': pd.DataFrame({'desk': ['A', 'A', 'B'], 'pnl': [1., 3., 5.], 'ticker': ['X', 'Y', 'Z']}), 'limits': pd.DataFrame({'ticker': ['X', 'Y'], 'max_value': [1, 2]})}
for f in ('5', '6'):
    for les in re.split(r'\n(?=# )', open(here + f'/../content/lessons-{f}.js').read()):
        for b in re.findall(r'~~~\n(.*?)~~~', les, re.S):
            i = les[2:].split(' ')[0]
            if re.match(r'(git|Traceback|README)', b) or 'plt.' in b: continue   # shell, listings and drawing
            n += 1
            try: print(i, '->', db.execute(b).fetchall()) if re.match(r'SELECT|WITH', b) else exec(b, env)
            except Exception as e: bad += 1; print('FAIL', i, repr(e))
print(n, 'pieces of lesson code run,', bad, 'problems'); sys.exit(bool(bad))
