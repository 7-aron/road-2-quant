"""Recomputes the answers of content/variants.js by a different route: 25 random versions of each. Run: python3 tests/variants.py"""
import json, os, subprocess, sys
from itertools import combinations, product
from math import *
import numpy as np
from scipy import optimize
from scipy.stats import norm, binom, poisson
here = os.path.dirname(os.path.abspath(__file__))
js = r"""const fs=require('fs'),vm=require('vm');const rd=f=>fs.readFileSync(process.argv[1]+'/'+f,'utf8');const c={console,Math,Number,String,Object};vm.createContext(c);
vm.runInContext("const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)],plural=(n,w)=>n+' '+w+(n===1?'':'s');"+rd('content/variants.js')+";globalThis.out=JSON.stringify(Object.keys(V).map(k=>[k,Array.from({length:25},()=>newVariant(k))]))",c);console.log(c.out)"""
D = json.loads(subprocess.run(['node', '-e', js, here + '/..'], capture_output=True, text=True, check=True).stdout)
def ruin(k, n):
    A = np.eye(n + 1); b = np.zeros(n + 1); b[n] = 1; t = np.zeros(n + 1)
    for i in range(1, n): A[i, i - 1] = A[i, i + 1] = -.5; t[i] = 1
    return np.linalg.solve(A, b)[k], np.linalg.solve(A, t)[k]
def coupon(n):
    e = 0.
    for have in range(n - 1, -1, -1): e += n / (n - have)
    return e
root = lambda f, a, b: optimize.brentq(f, a, b)
def win(n, m):
    w = [0] * (n + 1)
    for k in range(1, n + 1): w[k] = next((t for t in range(1, min(m, k) + 1) if not w[k - t]), 0)
    return w[n]
F = {
 'evens': lambda w, l: root(lambda p: p * w - (1 - p) * l, 0, 1), 'kelly': lambda b, p: 100 * optimize.minimize_scalar(lambda f: -(p / 100 * log(1 + b * f) + (1 - p / 100) * log(1 - f)), bounds=(0, .99), method='bounded', options={'xatol': 1e-10}).x,
 'bayes': lambda a, s, f: 1 / (1 + (1 - a / 100) / (a / 100) * f / s), 'dice': lambda s: sum(a + b == s for a, b in product(range(1, 7), repeat=2)) / 36, 'atleast': lambda n, k: 1 - binom.pmf(0, n, 1 / k),
 'teams': lambda n, k: len(list(combinations(range(n), k))), 'letters': lambda a, b, c: factorial(a + b + c) / factorial(a) / factorial(b) / factorial(c), 'reroll': lambda n: np.mean([max(x, (n + 1) / 2) for x in range(1, n + 1)]),
 'maxdice': lambda n: n * sum((np.arange(4000) + .5)**n / 4000.**n) / 4000, 'coupon': coupon, 'pairs': lambda r, b: np.mean([sum(i in s and i + 1 not in s or i not in s and i + 1 in s for i in range(r + b - 1)) for s in map(set, combinations(range(r + b), r))]) if r + b < 13 else 2 * r * b / (r + b),
 'varsum': lambda a, b, c: sqrt(np.ones(2) @ np.array([[a * a, a * b * c], [a * b * c, b * b]]) @ np.ones(2)), 'geo': lambda k: sum(j / k * (1 - 1 / k)**(j - 1) for j in range(1, 3000)), 'poisson': lambda r, t: poisson.pmf(0, r * t), 'zscore': lambda n, h: (h - n * .5) / sqrt(n * .25),
 'ruin': lambda k, n: ruin(k, n)[0], 'ruintime': lambda k, n: ruin(k, n)[1], 'twostate': lambda a, b: np.linalg.solve(np.array([[a / 10, -b / 10], [1, 1]]), [0, 1])[0],
 'se': lambda s, n: sqrt(s * s / n), 'slope': lambda c, sy, sx: c * sx * sy / sx**2, 'annual': lambda d: sqrt(256 * d * d), 'ewma': lambda s, r, l: sqrt(s * s + (1 - l) * (r * r - s * s)), 'varnorm': lambda m, s, c: m * s / 100 * norm.ppf(c / 100),
 'varadd': lambda a, b, c: a + b - sqrt(np.ones(2) @ np.array([[a * a, a * b * c], [a * b * c, b * b]]) @ np.ones(2)), 'breach': lambda d, c: binom.mean(d, 1 - c / 100), 'el': lambda e, pd, l: e * (pd / 100) * (l / 100), 'spreadpd': lambda s, l: root(lambda p: p / 100 * l / 100 - s / 1e4, 0, 100), 'ratio': lambda c, w: 100 * c / w,
 'parity': lambda S, K, c: c - (S - K), 'onestep': lambda S, u, d, K: (lambda D: D * S - (D * (S - d) - max(0, S - d - K)))((max(0, S + u - K) - max(0, S - d - K)) / (u + d)), 'hedge': lambda n, d: n * 100 * d, 'move': lambda d, g, m: m * (d + g * m / 2),
 'pv': lambda c, r, n: c * exp(-n * log(1 + r / 100)), 'dur': lambda p, d, b: p * 1e6 * d * b * 1e-4 / 1e3, 'fwd': lambda a, b: root(lambda f: (1 + a / 100) * (1 + f / 100) - (1 + b / 100)**2, -20, 40), 'sharpe': lambda m, s: m / s, 'mcerr': lambda e, k, n: root(lambda x: e * sqrt(n / x) - e / k, n, n * 100),
 'mmpnl': lambda m, w, a, b, t: a * t - b * t - a * (m - w) + b * (m + w), 'power': lambda a, n: a**n % 10, 'nim': win, 'bm': lambda a, b: root(lambda p: a * p - b * (1 - p), 0, 1)}
bad = 0
for k, qs in D:
    if k not in F: print('NOT CHECKED', k); bad += 1; continue
    for q in qs:
        g = float(F[k](*q['p'])); a = q['a']
        if abs(g - a['v']) > a['tol'] * .6 + 1e-9 or abs(eval(a['show']) - a['v']) > a['tol'] + 1e-9 or 'undefined' in q['q'] + q['ex'] or 'NaN' in q['q'] + q['ex']: print('MISMATCH', k, q['p'], a, g); bad += 1; break
print(len(D), 'question makers, 25 versions each,', bad, 'problems'); sys.exit(bad > 0)
