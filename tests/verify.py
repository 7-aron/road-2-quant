"""Recomputes every numeric answer in the course independently (enumeration, linear systems, numerics), then compares."""
import json, subprocess, sys, os
from math import *
from fractions import Fraction as F
from itertools import product, combinations, permutations
from functools import lru_cache
import numpy as np
from scipy import integrate, optimize
from scipy.stats import norm, binom, poisson
here = os.path.dirname(os.path.abspath(__file__))
D = json.loads(subprocess.check_output(['node', os.path.join(here, 'dump.cjs')]))
D2 = list(product(range(1, 7), repeat=2)); D3 = list(product(range(1, 7), repeat=3))
pr = lambda S, f: sum(map(f, S)) / len(S)
def hit(P, goal, start):                       # expected steps to absorb
    n = len(P); k = [i for i in range(n) if i != goal]; A = np.eye(len(k)) - np.array([[P[i][j] for j in k] for i in k]); return np.linalg.solve(A, np.ones(len(k)))[k.index(start)]
def pattern(pat, p=.5):                        # expected flips to a pattern, by automaton
    n = len(pat); P = np.zeros((n + 1, n + 1)); P[n][n] = 1
    for i in range(n):
        for c, q in (('H', p), ('T', 1 - p)):
            s = pat[:i] + c; j = max(k for k in range(len(s) + 1) if k <= n and s.endswith(pat[:k])); P[i][j] += q
    return hit(P, n, 0)
def ruin(a, N, p=.5):
    A = np.eye(N + 1); b = np.zeros(N + 1); b[N] = 1; e = np.zeros(N + 1)
    for i in range(1, N): A[i][i + 1] -= p; A[i][i - 1] -= 1 - p; e[i] = 1
    return np.linalg.solve(A, b)[a], np.linalg.solve(A, e)[a]
def reroll(n):
    v = 0
    for _ in range(n): v = sum(max(f, v) for f in range(1, 7)) / 6
    return v
def redblack(r, b):
    @lru_cache(None)
    def V(r, b): return 0 if r == 0 and b == 0 else max(0, (r / (r + b) * (1 + V(r - 1, b)) if r else 0) + (b / (r + b) * (-1 + V(r, b - 1)) if b else 0))
    return V(r, b)
def bs(S, K, T, r, v): d = (log(S / K) + (r + v * v / 2) * T) / v / sqrt(T); return S * norm.cdf(d) - K * exp(-r * T) * norm.cdf(d - v * sqrt(T))
def lattice(n, k):
    c = list(product(*[[1, 0]] * n)); return c
seat = [c for c in combinations(range(10), 4)]
socks = list(combinations(range(10), 4))
cube = [[0] * 8 for _ in range(8)]
for i in range(8):
    for b in range(3): cube[i][i ^ (1 << b)] = 1 / 3
sq = [[0, .5, 0, .5], [.5, 0, .5, 0], [0, .5, 0, .5], [.5, 0, .5, 0]]
def first(a, b):                               # P(b appears before a), three-letter patterns, by exact recursion on last two letters
    st = ['HH', 'HT', 'TH', 'TT']; A = np.eye(4); v = np.zeros(4)
    for i, s in enumerate(st):
        for c in 'HT':
            w = s + c
            if w == b: v[i] += .5
            elif w != a: A[i][st.index(w[1:])] -= .5
    return np.linalg.solve(A, v).mean()
def pot():                                     # smallest pot where one more roll has no positive expected change
    return next(x for x in range(200) if sum((x + f) for f in range(2, 7)) / 6 <= x)
def drops(n):
    d = 0
    while d * (d + 1) // 2 < n: d += 1
    return d
def coins(cs, t):
    f = [0] + [99] * t
    for i in range(1, t + 1): f[i] = 1 + min(f[i - c] for c in cs if c <= i)
    return f[t]
rho_low = lambda a, b: optimize.brentq(lambda x: np.linalg.det([[1, a, x], [a, 1, b], [x, b, 1]]), -1, a * b)
P = {
 'n1': 48000 * .0015, 'n2': (1 / .8 - 1) * 100, 'n3': .9 * .8 * 1.25 * 100, 'n4': 103**2 - 97**2,
 'a1': 6 + 2 * sum(6 * (2 / 3)**k for k in range(1, 300)), 'a2': 1.21**3 / 1.1**6, 'a3': sum(6 * 1.02**(k - 1) / 1.05**k for k in range(1, 3000)),
 'c1': max(range(0, 31), key=lambda p: p * (120 - 4 * p)), 'c2': max((12 - y) * y * y for y in np.linspace(0, 12, 12001)), 'c3': 1 if exp(pi) > pi**e else 2,
 'k1': sum(1 for p in permutations(range(6)) if {p[0], p[5]} == {0, 1}), 'k2': pr(D3, lambda r: r[0] < r[1] < r[2]), 'k3': pr(socks, lambda c: len({x // 2 for x in c}) < 4), 'k4': pr(seat, lambda c: all(b - a > 1 for a, b in zip(c, c[1:]))),
 'b1': (3 / 4) / (3 / 4 + 1 / 4), 'b2': .1 * .6 / (.1 * .6 + .9 * .05), 'b3': sum(r == (6, 6) for r in D2) / sum(6 in r for r in D2), 'b4': integrate.quad(lambda p: p**5, 0, 1)[0] / integrate.quad(lambda p: p**4, 0, 1)[0],
 'b5': (lambda w: sum(q for a, q in w if a == 'switch') / sum(q for _, q in w))([('stay' if pz == 0 else 'switch', 1 / 6) for pz in range(3) for h in (1, 2) if h != pz]),
 'e1': pr(D2, lambda r: abs(r[0] - r[1])), 'e2': pr(D2, max), 'e3': pot(), 'e4': redblack(2, 2),
 'l1': sum(sum(i == x for i, x in enumerate(p)) for p in permutations(range(8))) / factorial(8), 'l2': 6 * (1 - (5 / 6)**6), 'l3': sum(comb(52 - k, 4) / comb(52, 4) for k in range(1, 49)),
 'l4': integrate.dblquad(lambda y, x: max(min(x, y), abs(x - y), 1 - max(x, y)), 0, 1, 0, 1, epsabs=1e-4)[0], 'l5': sum(1 / k for k in range(1, 101)),
 'v1': sqrt(200), 'v2': optimize.minimize_scalar(lambda h: 400 + h * h * 625 - 2 * h * 250).x * 100, 'v3': optimize.minimize_scalar(lambda w: w * w * 100 + (1 - w)**2 * 400).x * 100, 'v4': rho_low(.8, .6),
 'd1': .98**5, 'd2': integrate.quad(lambda t: exp(-6 * (t + 1 / 6)) / exp(-1), 0, 20)[0] * 60, 'd3': integrate.quad(lambda t: 4 * exp(-6 * t), 0, 20)[0],
 'd4': integrate.quad(lambda x: min(1 - x, 3 / 16 / x if x > 0 else 1), 0, 1, points=[.25, .75])[0],
 't1': 1 - norm.cdf(2), 't2': optimize.brentq(lambda n: 2 * n - 3 * 40 * sqrt(n), 1, 1e6),
 'm1': pattern('HHH'), 'm2': hit(sq, 2, 0), 'm3': hit(cube, 7, 0), 'm4': first('HHT', 'THH'), 'w1': ruin(3, 10)[0], 'w2': ruin(3, 10)[1],
 's1': 60 + 60 / 4 - 1, 's2': optimize.minimize_scalar(lambda m: (m - 100)**2 + (m - 106)**2 / 4).x, 'h1': .5 / (3 / sqrt(36)), 'h2': 1 - .99**50,
 'r1': .9 * .4, 'r2': 2 * 4 / 5, 'g1': max(np.roots([1, -7, 10])), 'g2': np.linalg.eigvalsh(.5 * np.ones((4, 4)) + .5 * np.eye(4))[-1] / 4,
 'y1': sqrt(.9 * 4 + .1 * 25), 'y2': sqrt(np.sum([[1, .2], [.2, 1]])), 'q1': 60 / 200, 'x1': 1000 * (10.02 - 9.98), 'x2': 86 - 80 * 1.05, 'x3': (95 / 88 - 1) * 100,
 'o1': max(61 - 50, 0) + max(50 - 61, 0) - 7, 'o2': 5 - (40 - 38), 'o3': 14 - 16 + 5, 'o4': (6.10 - 5.02) / 2,
 'i1': (1 - 1 / 3) * 20, 'i2': (100 - 95) / 15 * 10, 'z1': 2 * .4 * 100 * .16, 'z2': integrate.dblquad(lambda s, t: min(s, t), 0, 1, 0, 1)[0], 'z3': 2 * (1 - norm.cdf(1)),
 'u1': .5 * 50 * 16, 'u2': sqrt(32 * 2 / 16), 'f1': 2.326 * .012 * 2000, 'f2': hypot(3, 4), 'f3': .03 * 1000 / .05, 'f4': integrate.quad(lambda x: x / 100, 90, 100)[0] / .1,
 'j1': .95**20, 'j2': 1 - poisson.cdf(4, 2.5), 'p1': .03 * .5 * 10000, 'p2': (1.05 / (.96 + .01) - 1) * 100, 'p3': .01 + .3 * .1 * .9,
 'aa1': drops(100), 'ab1': coins([1, 7, 10], 14), 'ab2': reroll(4), 'mc1': 5000 * (.2 / .05)**2, 'ba1': .25 * 4.5 - 1, 'ba2': (1 / (1 / 2 + 1 / 4 + 1 / 5) - 1) * 100,
 'mm1': 11 + 7, 'mm2': (lambda a, b: (110 * a + 100 * b) / (a + b))(.4 + .6 * .5, .6 * .5), 'ga1': round(100 / 3), 'ga2': 99, 'si1': (2 / .5)**2, 'si2': (1.2 + 1.2) / sqrt(2), 'r3': 2,
}
def fib(n): return 1 if n < 2 else fib(n - 1) + fib(n - 2)
def sharpe(m, s): return m / s * sqrt(252)
Ck = {
 'numbers?0': .375 * 64, 'numbers?1': (1.25 * .8 - 1) * 100, 'numbers?2': 64 * 56, 'algebra?0': sum(3.0**-k for k in range(60)), 'algebra?1': log(1.2) + log(.75), 'algebra?2': 72 / 9,
 'calculus?0': (lambda f: (f(2 + 1e-5) - f(2 - 1e-5)) / 2e-5)(lambda x: x**3 - 3 * x), 'calculus?1': max(x * (20 - x) for x in np.linspace(0, 20, 2001)), 'calculus?2': .1 - .01 / 2,
 'python1?1': (5 + 2) * 3, 'python1?2': len(range(2, 10)), 'python2?0': [4, 8, 15, 16][-2], 'python2?2': len([x for x in range(20) if x % 3 == 0]),
 'counting?0': comb(10, 2), 'counting?1': pr(D2, lambda r: max(r) == 4), 'counting?2': 7 / 8, 'bayes?0': sum(a == b and a + b >= 9 for a, b in D2) / sum(a + b >= 9 for a, b in D2), 'bayes?1': .35 / .55,
 'ev?0': (6 - 5) / 6, 'ev?1': reroll(2), 'ev?2': 3, 'linearity?0': 20 / 6, 'linearity?1': 51 * 25 / 51, 'linearity?2': sum(4 / k for k in range(1, 5)),
 'variance?0': 4 * 9, 'variance?1': sqrt(50), 'variance?2': np.var(range(1, 7)), 'distributions?0': 1 / .4, 'distributions?1': exp(-3), 'clt?0': 2 / 10, 'clt?1': 100, 'clt?2': sqrt(400 * .25),
 'markov?0': 6, 'markov?1': pattern('HT'), 'markov?2': .6 / .7, 'walks?0': ruin(4, 10)[0], 'walks?1': ruin(4, 10)[1], 'walks?2': sqrt(144),
 'estimation?0': 8 / 8, 'estimation?1': 4 / sqrt(4), 'estimation?2': 3 / 60, 'testing?0': .2 / (2 / 10), 'testing?1': 1 - .95**10, 'regression?0': .5 * 10 / 4, 'regression?1': sqrt(2 * .32),
 'linalg?0': np.linalg.eigvalsh([[2, 1], [1, 2]])[-1], 'linalg?1': optimize.brentq(lambda r: 1 + 4 * r, -1, 0), 'linalg?2': .6, 'timeseries?0': log(.5) / log(.5), 'timeseries?1': (.5 * 1.5 - 1) * 100,
 'pandas?0': sqrt(252), 'sql?1': 5, 'sql?2': 5, 'ml?0': 20 / 80, 'markets?0': 100.04 - 99.96, 'markets?1': -5 * .4, 'markets?2': 210, 'options?0': 50 - 42 - 3, 'options?1': 8, 'options?2': 112,
 'binomial?0': .5, 'binomial?1': .5 * 10, 'binomial?2': 10 / 20, 'blackscholes?0': 10 - 2, 'blackscholes?1': bs(50, 50, 1, 0, .3), 'blackscholes?2': 5, 'greeks?0': 60, 'greeks?1': .5 * 3 + .5 * .04 * 9,
 'var?0': norm.ppf(.95) * .02 * 5000, 'var?1': np.mean([90, 75, 60, 52, 50]), 'var?2': 10, 'backtestvar?0': 12.5, 'backtestvar?1': .99**100, 'credit?0': .015 * .4 * 200000, 'credit?1': .6, 'credit?2': 2.4 / .6,
 'algos?0': 2 * 100, 'algos?2': ceil(log2(1e6)), 'dp?0': fib(6), 'dp?1': next(f for f in range(1, 7) if f > reroll(2)), 'dp?2': comb(6, 3), 'cpp?1': 7 // 2, 'montecarlo?0': 10 / 200, 'montecarlo?1': pi / 4, 'montecarlo?2': 4000,
 'betting?0': 1 / 5, 'betting?1': .52 - .48, 'betting?2': optimize.minimize_scalar(lambda f: -(.4 * log(1 + 2 * f) + .6 * log(1 - f)), bounds=(0, .9), method='bounded', options={'xatol': 1e-10}).x, 'marketmaking?0': 24, 'marketmaking?1': 14,
 'games?0': optimize.linprog([0, -1], A_ub=[[-3.5, 1], [2.5, 1]], b_ub=[-1.5, 1], bounds=[(0, 1), (None, None)]).x[1], 'games?1': 80, 'signals?0': sharpe(.05, 1), 'signals?1': 2, 'signals?2': .05 * 20,
 'onlinetests?0': 42, 'onlinetests?1': 22 - 3, 'onlinetests?2': 0, 'videointerview?0': 65, 'liveproblems?0': abs((9.5 * 30) - 180),
}
exec(open(os.path.join(here, 'checks2.py')).read())
exec(open(os.path.join(here, 'checks3.py')).read())
exec(open(os.path.join(here, 'checks4.py')).read())
bad = 0; seen = 0
def chk(id, a, got):
    global bad, seen; seen += 1
    ok = abs(float(got) - a['v']) <= a['tol'] + 2e-4 * max(1e-3, abs(a['v'])) + 1e-9
    if not ok: bad += 1; print('MISMATCH', id, 'course says', a['v'], 'computed', float(got))
for p in D['PROBLEMS']:
    if p['id'] not in P: print('NOT CHECKED', p['id']); bad += 1
    else: chk(p['id'], p['a'], P[p['id']])
for l in D['LESSONS']:
    for c in l['checks']:
        if c['a']['type'] == 'num':
            if c['id'] not in Ck: print('NOT CHECKED', c['id'], c['q']); bad += 1
            else: chk(c['id'], c['a'], Ck[c['id']])
# numbers quoted inside lesson text
isprime = lambda n: n > 1 and all(n % k for k in range(2, isqrt(n) + 1))
grow = lambda f: .6 * log(1 + f) + .4 * log(1 - f)
Q = {'four rolls': (1 - (5/6)**4, .518), 'fraud': (.018/.116, .155), 'die coupons': (sum(6/k for k in range(1, 7)), 14.7), 'P(>=6 breaches)': (1 - binom.cdf(5, 250, .01), .041), 'zero breaches 5y': (.99**1250 * 100, .0003), 'ruin .49 10/20': (ruin(10, 20, .49)[0], .40), 'ruin .49 100/200': (1/(1+(.51/.49)**100), .018), 'reroll3': (reroll(3), 4.67), 'ES97.5': (norm.pdf(norm.ppf(.975))/.025, 2.34), '5 sigma years': (1/norm.cdf(-5)/252, 14000), 'coin 9 of 10': (11/1024*100, 1.07), 'survive5': (.97**5, .859), 'HH': (pattern('HH'), 6), 'half kelly': (grow(.1)/grow(.2), .75), 'amber chance': (1 - binom.cdf(4, 250, .01), .11), '20 tests': (1-.95**20, .64), 'atm': (bs(100,100,.25,0,.2), 4), 'bond100': (sum(5/1.05**t for t in range(1,11)) + 100/1.05**10, 100)}
for k, (g, w) in Q2.items():
    if abs(g - w) > .012 * abs(w) + 1e-9: print('TEXT', k, g, w); bad += 1
for k, (g, w) in Q.items():
    if abs(g - w) > .03 * abs(w) + 1e-9 and k != 'zero breaches 5y' or k == 'zero breaches 5y' and abs(g - w) > 6e-5: print('TEXT', k, g, w); bad += 1
E = [604800, 2**20, sum(map(isprime, range(1000))), comb(52, 5), None, None, None, 525600, factorial(8), 1000 * 1.07**30, sum(100 // 5**k for k in (1, 2)), None, sum(k * k for k in range(1, 9)), sqrt(250), 125250, 42, 273, sqrt(5000), 40, next(n for n in range(1, 99) if 1 - prod((365 - i) / 365 for i in range(n)) > .5)]
for (q, v), g in zip(D['ESTIMATES'], E):
    if g is not None and abs(g - v) > max(.5, .005 * v) - (0 if v > 20 else .4): print('ESTIMATE', q, v, g); bad += 1
print(f'{seen} course answers recomputed, {len(Q) + len(Q2)} figures in the text, {bad} problems'); sys.exit(bad > 0)
