"""Independent recomputation of the answers in lessons-9.js and problems-3.js. Read by verify.py, which supplies the helpers."""
def J(n):   # circle elimination, simulated
    c = list(range(1, n + 1)); i = 1 % n
    while len(c) > 1: c.pop(i); i = (i + 1) % len(c) if c else 0
    return c[0]
def takeaway(n, m):   # winning first move when the last counter wins, by backwards induction
    w = [None] * (n + 1)
    for k in range(1, n + 1): w[k] = next((t for t in range(1, min(m, k) + 1) if w[k - t] is None), None)
    return w[n]
walks_ = lambda n: product([1, -1], repeat=n)
def ever(n, a): return sum(any(sum(p[:i]) >= a for i in range(n + 1)) for p in walks_(n)) / 2**n
def nonneg(n): return sum(sum(p) == 0 and all(sum(p[:i]) >= 0 for i in range(n + 1)) for p in walks_(n))
def die_out(f):   # iterate generation by generation from q = 0
    q = 0
    for _ in range(20000): q = f(q)
    return q
def hats(b, rounds=12):   # A's possible numbers after "don't know", "don't know"
    W = {(a, c) for a in range(1, 60) for c in range(1, 60) if abs(a - c) == 1}
    W = {w for w in W if len([v for v in W if v[1] == w[1]]) > 1}
    W2 = {w for w in W if len([v for v in W if v[0] == w[0]]) > 1}
    return [c for c in range(1, 50) if [v for v in W2 if v[1] == c] == [(4, c)]]
gh = lambda f, n=80: (lambda x, w: float((w * f(np.sqrt(2) * x)).sum() / sqrt(pi)))(*np.polynomial.hermite.hermgauss(n))
best_run = lambda a: max(sum(a[i:j]) for i in range(len(a)) for j in range(i + 1, len(a) + 1))
def minmax_cost(n): return n // 2 + 2 * (n // 2 - 1)
def eggs2(n): return next(d for d in range(1, 99) if d * (d + 1) // 2 >= n)
def mix(M):   # best mixed strategy of a zero-sum game, row player
    M = np.array(M, float); n, m = M.shape
    r = optimize.linprog([0] * n + [-1], A_ub=np.c_[-M.T, np.ones(m)], b_ub=[0] * m, A_eq=[[1] * n + [0]], b_eq=[1], bounds=[(0, 1)] * n + [(None, None)]); return r.x
def pat(s):   # expected flips to a pattern by solving the chain
    n = len(s); A, b = np.eye(n), np.ones(n)
    for i in range(n):
        for c in 'HT':
            t = s[:i] + c; j = max(k for k in range(n + 1) if t.endswith(s[:k]))
            if j < n: A[i, j] -= .5
    return np.linalg.solve(A, b)[0]
Ck.update({
 'logic?0': takeaway(23, 4), 'logic?1': next(k for k in range(9) if 3**k >= 27), 'logic?2': next(k for k in range(20) if 2**k >= 200), 'modular?0': 2**30 % 10, 'modular?1': 1234567 % 9, 'proofs?0': 1 + sum(range(1, 11)), 'proofs?1': sum(range(1, 40, 2)),
 'odes?0': integrate.solve_ivp(lambda t, y: -.5 * y, (0, 2), [8], rtol=1e-9).y[0, -1], 'odes?1': integrate.solve_ivp(lambda t, y: .5 * (4 - y), (0, 2), [6], rtol=1e-9).y[0, -1], 'odes?2': max(np.roots([1, -7, 12])),
 'branching?0': sum(.5 * .25**k for k in range(60)), 'branching?1': die_out(lambda q: .25 + .75 * q * q), 'branching?2': 2 / (2 * .8 * .2), 'mgf?0': gh(lambda z: z**4), 'mgf?1': gh(lambda z: np.exp(.6 * z)), 'mgf?2': gh(lambda z: (2 * z)**4),
 'reflection?0': nonneg(6), 'reflection?1': ever(4, 2), 'reflection?2': 24, 'brownian?0': 3, 'brownian?1': np.ones(2) @ np.array([[1, 1], [1, 2]]) @ np.ones(2), 'brownian?2': 1 / 4, 'ito?0': 1, 'ito?1': 8 - .5 * .3**2 * 100, 'ito?2': .5,
 'american?0': 4.2, 'american?1': 120 - 100 * exp(-.05), 'ratemodels?0': integrate.solve_ivp(lambda t, y: .35 * (3 - y), (0, 2), [7], rtol=1e-9).y[0, -1], 'ratemodels?1': log(2) / .1, 'linsys?0': np.linalg.det(np.array([[1, 0, 0], [2, 1, 0], [3, 4, 1.]]) @ np.array([[2, 5, 6], [0, 3, 7], [0, 0, 4.]])), 'linsys?1': 27,
 'classics?0': best_run([2, -3, 5, -1, 3, -6, 4]), 'classics?1': minmax_cost(100), 'classics?2': 10 * ((1 + sqrt(5)) / 2)**2, 'bits?0': 13 ^ 7, 'bits?1': next(k for k in range(20) if 2**k >= 1000), 'bits?2': bin(100).count('1'),
})
P.update({
 'bt1': 1 / 4, 'bt2': 100 / 1.6, 'bt3': 100 * optimize.minimize_scalar(lambda f: -(.45 * log(1 + 2 * f) + .55 * log(1 - f)), bounds=(0, .9), method='bounded', options={'xatol': 1e-10}).x, 'bt4': 100 / (1 / 2.15 + 1 / 2.05) - 100, 'bt5': optimize.brentq(lambda s: 500 - s - 1.5 * s, 0, 500),
 'bt6': sum((19/37)**k * 18/37 for k in range(6)) - 63 * (19/37)**6, 'bt7': 1 - binom.cdf(1, 3, .55), 'kd2': 100 * (1 - .9**5), 'kd3': 100 * optimize.brentq(lambda f: .6 * log(1 + f) + .4 * log(1 - f), .25, .9),
 'mk1': 10 * 49 + 6 * 52 - 10 * 48 - 6 * 49, 'mk2': np.mean([a * b for a, b in D2]), 'mk3': 100 - .25 * 6 - 2, 'mk4': sum(k * k * binom.pmf(k, 20, .5) for k in range(21)), 'mk5': np.mean([max(c) for c in combinations(range(1, 11), 2)]),
 'mk6': (110 * (.3 + .35) + 90 * .35) / (.3 + .7), 'mk7': optimize.brentq(lambda s: .8 * s - .2 * (5 - s), 0, 5), 'ob2': (300 * 20.01 + 500 * 20.02 + 200 * 20.05) / 1000, 'ob3': (99 * 100 + 100 * 300) / 400,
 'gm2': takeaway(50, 6), 'gm3': mix([[0, -1, 2], [1, 0, -1], [-2, 1, 0]])[1], 'gm4': 5, 'gm5': mix([[.6, .95], [.9, .7]])[0], 'au2': max(range(101), key=lambda b: integrate.quad(lambda v: 1.5 * v - b, 0, b)[0]),
 'nu1': 48**2, 'nu2': .175 * 240, 'nu3': 998 * 37, 'nu4': (.8 * 1.3 * .9 - 1) * 100, 'dc1': 7 / 8 - 5 / 6, 'pt2': 6 * 7, 'pt3': 31 + 25, 'pt4': 31 + 19, 'fe1': 68e6 * 8 / 2300 / 1000, 'fe2': 10 * 2.5 * 2 * 2 / 3 / .065**3 / 1000,
 'rz1': 40 * 6 - (3 * 30 + 40 / 2), 'rz2': 49 // 2, 'rz3': 48 / (24 / 12 + 24 / 24), 'rz4': comb(10, 2) - 5, 'rz5': J(12), 'lo1': next(k for k in range(9) if 3**k >= 15), 'lo2': eggs2(36), 'lo3': hats(3)[0] if len(hats(3)) == 1 else -1,
 'md1': 7**222 % 10, 'md2': len(str(factorial(60))) - len(str(factorial(60)).rstrip('0')), 'md3': next(n for n in range(1, 200) if n % 3 == 2 and n % 5 == 3 and n % 7 == 2), 'md4': 10 + 14 - 22, 'pf2': 1 + sum(range(8)), 'pf3': 25,
 'od1': 20 + 70 / 8, 'od2': integrate.solve_ivp(lambda t, y: [y[1], 9 * y[0]], (0, 1/3), [2, 0], rtol=1e-10).y[0, -1], 'bc1': sum(1/3 * (1/3)**k for k in range(60)), 'bc2': die_out(lambda q: .5 + .5 * q**3), 'bc3': 2 / .18,
 'mg1': 100 * (exp(.14) - exp(.06)), 'mg2': gh(lambda z: (1 + z)**3), 'rf1': nonneg(8) / comb(8, 4), 'rf2': ever(8, 2), 'bw1': .5 + asin(.5) / pi if 'asin' in globals() else .5 + math.asin(.5) / pi, 'bw2': 10, 'bw3': 1 - 1 / 4,
 'it1': 4 * gh(lambda z: z**4), 'it2': 100 * sqrt(.04 + .09 - .06), 'am1': 60 - 50 * exp(-.04), 'am2': max(5, (50 - 40) / 18 * 13), 'rm1': log(2) / 2, 'rm2': 1.2 / sqrt(.36), 'ls1': np.linalg.det([[2, 1], [6, 8]]) / 2,
 'cx1': best_run([4, -6, 5, 2, -3, 7, -9, 3]), 'cx2': 1/3 * np.prod([1 - 1 / k for k in range(4, 11)]), 'bi1': 5 ^ 9 ^ 12 ^ 9 ^ 5, 'bi2': sum(k * .5**k for k in range(1, 80)),
 'by2': .009 / (.009 + .0495), 'by3': (1 * 1 + .5 * .5) / 1.5, 'by4': .5625 / .625, 'cn1': comb(4, 2)**2, 'cn2': comb(8, 4) / 2, 'cn3': sum(all(b - a > 1 for a, b in zip(c, c[1:])) for c in combinations(range(10), 3)),
 'ev5': 150 / 200 - 2, 'ev6': sum(.5**n * min(64, 2**n) for n in range(1, 200)), 'ev7': sum(1 / factorial(n) for n in range(20)), 'li2': np.mean([1 + sum(a != b for a, b in zip(s, s[1:])) for s in product('HT', repeat=10)]), 'li3': 51 * 3 / 51, 'li4': 10 * .9**10,
 'va5': 45, 'va6': sqrt(4 / 10), 'mv2': .36 / .52, 'mv3': pat('HTH'), 'wk3': comb(10, 5) / 1024, 'os3': integrate.quad(lambda x: x * 20 * x**3 * (1 - x), 0, 1)[0], 'gp3': integrate.quad(lambda b: b * b, 0, 1)[0], 'ds5': poisson.cdf(1, 2),
 'ct3': 100 * (1 - norm.cdf(30 / sqrt(100 * 35 / 12))), 'cl2': 1 - 12 * 11 * 10 * 9 * 8 / 12**5, 'st2': np.mean([next((x for x in p[1:] if x > p[0]), p[-1]) == 3 for p in permutations([1, 2, 3])]),
 'vr5': 1.2 * sqrt(10), 'vr6': sqrt(9 + 1 - 3) - 3, 'vr7': np.mean([9.1, 8, 7.4, 6.6, 5.9]), 'bk3': 249 * 1e-4, 'cr4': .02 * .45 * 3e6, 'cr5': 100 * (1 - .98 * .97), 'cr6': 100 * (1 - binom.cdf(3, 100, .01)), 'mo1': 18 / sqrt(2000 * .03 * .97), 'cp2': 54 - .11 * 400, 'lq2': 90 / 60 * 100, 'if1': 1e5 * .05 * .4,
 'rg4': 10 * sqrt(1 - .36), 'es3': .25 / .01**2, 'gk3': 700, 'gk4': 50 * -3 - 4 * 5, 'op5': max(max(100 - s, 0) - max(90 - s, 0) for s in range(50, 150)) - 3.5, 'bn3': .25 * 21, 'bd3': 1e7 * 6 * 1e-4, 'fw2': 50 * 1.04 - .5, 'ts3': 20, 'gc2': sqrt(.9 * 4 + .1 * 16), 'mc3': 12 / sqrt(14400), 'al2': comb(2000, 2),
 'dp3': sum(1 for n in range(9) for s in product([1, 3], repeat=n) if sum(s) == 8), 'ex2': 5e5 / 2e5, 'pe2': sqrt(12) / 3, 'ml2': 2 * 30 / (80 + 50), 'lg2': 1 / (1 + exp(2)),
})
Q3 = {'plot vas 1': (4.75 - 3.75 * exp(-.9), 3.23), 'cells': (die_out(lambda q: .4 + .6 * q * q), 2/3), 'reach4': (ever(10, 4), .227), 'fin4': (1 - binom.cdf(6, 10, .5), .172), 'growth': (exp(.07), 1.073), 'vas3y': (5 - 4 * exp(-.6), 2.8), 'corr28': (2 / 4, .5), 'both pos': (.25 + math.asin(1 / sqrt(2)) / 2 / pi, .375), '37x': (47 * 83, 3901), 'bernoulli third': (sum(.25**k for k in range(1, 40)), 1/3), 'circle': (1 + comb(6, 2) + comb(6, 4), 31), 'doubling': (64 * (19/37)**6, 1.17), 'best9': (best_run([3, -5, 4, -1, 6, -8, 2]), 9)}
Q2.update(Q3)
