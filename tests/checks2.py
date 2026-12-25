import math
"""Independent recomputation of the numeric checks in lessons-5 onwards. Read by verify.py, which supplies the helpers."""
rng = np.random.default_rng(1)
def mean_stop(vals):   # optional single re-draw from equally likely values
    m = np.mean(vals); return np.mean([max(v, m) for v in vals])
def stat(P): w, v = np.linalg.eig(np.array(P, float).T); x = np.real(v[:, np.argmax(np.real(w))]); return x / x.sum()
fp = list(permutations(range(4)))
Ck.update({
 'decimals?0': .06 * .9, 'decimals?1': 7.2 / .18, 'decimals?2': F(2, 3) - F(1, 4), 'patterns?0': 5 + sum(3 * k for k in range(1, 6)), 'patterns?1': 2 * 31 + 1, 'patterns?2': 8 + 13,
 'fermi?0': 2e6 / 2.5 / 2 / 1000, 'reasoning?0': 2, 'reasoning?1': next(k for k in range(1, 6) if (50 - k) % 6 == 0), 'reasoning?2': sum(sum(n % d == 0 for d in range(1, n + 1)) % 2 for n in range(1, 201)),
 'integrals?0': integrate.quad(lambda x: 3 * x * x, 0, 2)[0], 'integrals?1': integrate.quad(lambda x: 2 * x * exp(-2 * x), 0, inf)[0], 'integrals?2': integrate.quad(lambda x: 1 / x, 1, e)[0],
 'taylor?0': 1 + .06 / 2, 'taylor?1': 20 * 2 + .5 * 6 * 4, 'multivar?0': (3 * 2.00001**2 * 5 - 3 * 1.99999**2 * 5) / 2e-5, 'multivar?1': max(x * (10 - x) for x in np.linspace(0, 10, 1001)), 'multivar?2': optimize.minimize_scalar(lambda w: .09 * (1 - w)**2 + .03 * w * w).x,
 'python3?0': .02 * sqrt(100), 'python4?0': -5 * 20 + 5 * 23,
 'events?0': pr(list(product('HT', repeat=5)), lambda s: 'H' in s), 'events?1': 1 - .5 * .6, 'events?2': sum(n % 2 == 0 or n % 5 == 0 for n in range(1, 101)),
 'counting2?0': len(set(permutations('BANANA'))), 'counting2?1': sum(a + b <= 7 for a in range(8) for b in range(8)), 'counting2?2': pr(fp, lambda s: all(s[i] != i for i in range(4))),
 'symmetry?0': 13 / 52, 'symmetry?1': np.mean([min(c) for c in combinations(range(1, 11), 2)]), 'symmetry?2': pr(list(permutations(range(3))), lambda s: s[0] == 0),
 'continuous?0': integrate.quad(lambda x: 3 * x * x, 0, .5)[0], 'continuous?1': integrate.quad(lambda x: 3 * x**3, 0, 1)[0], 'continuous?2': integrate.quad(lambda x: x * x, 0, 1)[0],
 'geomprob?0': integrate.quad(lambda x: min(1, x + 1/3) - max(0, x - 1/3), 0, 1, points=[1/3, 2/3])[0], 'geomprob?1': integrate.quad(lambda y: 1 - 2 * y, 0, .5)[0], 'geomprob?2': .5**2,
 'orderstats?0': integrate.quad(lambda x: 1 - x**4, 0, 1)[0], 'orderstats?1': pr(D3, lambda r: max(r) <= 4), 'orderstats?2': integrate.quad(lambda t: exp(-t / 6)**3, 0, inf)[0],
 'joint?0': sqrt(36 + 64), 'joint?1': .6 * 1.5, 'joint?2': 4 + 9, 'condexp?0': .5 * 3.5 + .5 * 7, 'condexp?1': 480, 'condexp?2': .5 + 4.5,
 'poissonproc?0': 60 / 3, 'poissonproc?1': poisson.pmf(0, 1), 'poissonproc?2': integrate.quad(lambda t: 2 * exp(-8 * t), 0, inf)[0],
 'collisions?0': sum(4 / k for k in range(1, 5)), 'collisions?1': comb(20, 2) / 365, 'collisions?2': 1 / (2 / 5),
 'stopping?0': mean_stop(range(1, 21)), 'stopping?1': sum(range(2, 7)) / 6 - 12 / 6, 'stopping?2': integrate.quad(lambda u: max(u, .5), 0, 1, points=[.5])[0],
 'bounds?0': 100 * 30 / 150, 'bounds?1': 100 / 16, 'bounds?2': np.var([1, 3]),
 'stationary?0': stat([[.7, .3], [.2, .8]])[0], 'stationary?1': 1 / stat([[.7, .3], [.2, .8]])[0], 'stationary?2': 3 / 8,
})
def bh(ps, q): ps = sorted(ps); return max([k + 1 for k in range(len(ps)) if ps[k] <= (k + 1) / len(ps) * q], default=0)
def garch_lr(w, a, b):
    v = 5.0
    for _ in range(20000): v = w + (a + b) * v
    return v
Ck.update({
 'describe?0': np.median([3, 9, 4, 20, 6]), 'describe?1': (12 * 5 - 10 + 60) / 5, 'mle?0': optimize.minimize_scalar(lambda p: -(4 * log(p) + 21 * log(1 - p)), bounds=(1e-6, .999), method='bounded', options={'xatol': 1e-9}).x,
 'mle?1': optimize.minimize_scalar(lambda r: -(4 * log(r) - 20 * r), bounds=(1e-6, 5), method='bounded', options={'xatol': 1e-9}).x, 'mle?2': 8,
 'bayesian?0': integrate.quad(lambda p: p**8 * (1 - p), 0, 1)[0] / integrate.quad(lambda p: p**7 * (1 - p), 0, 1)[0], 'bayesian?1': optimize.minimize_scalar(lambda m: (m - 10)**2 / 4 + (m - 20)**2).x,
 'bootstrap?0': len(list(product(range(3), repeat=3))), 'bootstrap?1': pr(list(product(range(2), repeat=2)), lambda s: 0 not in s), 'multitest?0': .02 / 40, 'multitest?1': 200 * .05, 'multitest?2': bh([.001, .012, .04, .3], .05),
 'regression2?0': 2 + 3 * .5, 'regression2?1': 4 * 3 / 4, 'regression2?2': .8 * .45, 'covmat?0': np.array([.5, .5]) @ np.array([[.04, .02], [.02, .04]]) @ np.array([.5, .5]),
 'covmat?1': min(r for r in np.linspace(-1, 1, 2001) if np.linalg.eigvalsh([[1, .8, r], [.8, 1, .6], [r, .6, 1]])[0] >= -1e-9), 'covmat?2': comb(40, 2),
 'arma?0': 8 * .5**3, 'arma?1': sqrt(sum(16 * .36**k for k in range(200))), 'arma?2': 2 / sqrt(400), 'garch?0': .9 * 4 + .1 * 36, 'garch?1': garch_lr(.02, .08, .9), 'garch?2': sqrt(garch_lr(.08, .1, .88)),
 'coint?0': 100 - 1.5 * 60, 'coint?1': (10 - 4) / 3, 'cleaning?0': 90 / 3, 'pandas2?0': len(range(20, 101)), 'pandas2?1': 3 * 2, 'plots?1': (100 - 90) / (95 - 90), 'sql2?0': 5 + 3, 'sql2?1': 5, 'sql2?2': 42,
 'sql3?0': 1 + sum(x > 30 for x in [50, 40, 40, 30]), 'sql3?1': 1 + len({x for x in [50, 40, 40, 30] if x > 30}), 'sql3?2': 5 - 2 + 4,
 'logistic?0': 1 / 5, 'logistic?1': 20 / 25, 'logistic?2': 1 / (1 + exp(-(log(.5) + log(3)))), 'regularise?0': optimize.minimize_scalar(lambda b: b * b - 12 * b + 2 * b * b).x, 'regularise?2': 40, 'trees?0': 2 * .25, 'trees?1': .3,
})
# figures quoted in the text of the new lessons: name: (computed, quoted)
Q2 = {'es fwer 50': (1 - .95**50, .923), 'fwer5': (1 - .95**5, .226), 'fwer20': (1 - .95**20, .642), '80 tries': (1 - .99**80, .55), 'mle se': (1 / sqrt(48), .144), 'port vol': (sqrt(.0175), .132), 'half life .8': (log(.5) / log(.8), 3.1), 'half life .98': (log(.5) / log(.98), 34),
 'ewma': (sqrt(.94 + .06 * 9), 1.22), 'logit0': (1 / (1 + exp(3)), .047), 'logit4': (1 / (1 + e), .269), 'e.5': (exp(.5), 1.65), 'gini gain': (.32 - (.4608 + .0768) / 2, .0512), 'gini1': (2 * .36 * .64, .4608), 'outlier mean': (np.mean([30, 32, 33, 35, 170]), 60),
 'units slip': ((420 / 4.18 - 1) * 100, 9950), 'phi.9 half': (log(.5) / log(.9), 6.6), 'corr low': (.81 - .19, .62)}
pv = lambda cf, r: sum(c / (1 + r)**(t + 1) for t, c in enumerate(cf))
def yld(price, cf): return optimize.brentq(lambda r: pv(cf, r) - price, -.5, 2)
f12 = lambda z1, z2: ((1 + z2)**2 / (1 + z1) - 1) * 100
minw = lambda s1, s2, rho=0: optimize.minimize_scalar(lambda w: w * w * s1**2 + (1 - w)**2 * s2**2 + 2 * w * (1 - w) * rho * s1 * s2).x
Ck.update({
 'tvm?0': pv([0, 121], .1), 'tvm?1': 30 / .04, 'tvm?2': sum(2 * 1.03**k / 1.08**(k + 1) for k in range(5000)), 'bonds?0': 6 * .25, 'bonds?1': 5 * 20e6 * 1e-4, 'bonds?2': 100 * (10 * .01 + .5 * 120 * .01**2),
 'curve?0': f12(.02, .03), 'curve?1': (5 * 4.2 - 2 * 3) / 3, 'curve?2': 96 / 100, 'forwards?0': 80 * 1.05, 'forwards?1': 4000 * exp(0), 'forwards?2': 1.25 * 1.03 / 1.05, 'swaps?1': 100 * optimize.brentq(lambda s: s * 1.85 + .9 - 1, 0, 1), 'swaps?2': .005 * 4 * 50,
 'portfolio?0': 20 * sqrt(25 * .04**2), 'portfolio?1': 0, 'portfolio?2': minw(.1, .2), 'capm?0': .6 * 30 / 20, 'capm?1': 3 + 1.2 * 5, 'capm?2': 2.6,
 'spreads?0': next(s for s in np.arange(50, 80, .5) if max(s - 50, 0) + max(50 - s, 0) - 5 >= 0), 'spreads?1': max(max(s - 90, 0) - 2 * max(s - 100, 0) + max(s - 110, 0) for s in range(80, 121)) - 2, 'spreads?2': max(max(s - 100, 0) - max(s - 120, 0) for s in range(80, 200)) - 7,
 'riskneutral?0': (50 - 45) / 15, 'riskneutral?1': 5 * 2 / 3, 'volsmile?0': 24 / 16, 'volsmile?1': 6 / (.4 * 50) * 100, 'gammapnl?0': 200 * .32 / 16, 'gammapnl?1': .5 * 20 * 9, 'exotics?0': 9 - 4, 'exotics?1': 7 / 20,
 'varmethods?0': hypot(6, 8), 'varmethods?1': 100 * -5 + .5 * -20 * 25, 'tails?0': 4 / 2**2, 'tails?1': 80**(1 / 3), 'crises?2': 100 / 25, 'liquidity?0': 6 / 1, 'liquidity?1': 100 * 45 / 36, 'merton?0': 2.4 / .6, 'merton?1': max(70 - 100, 0),
 'cva?0': 8 - 3 - 1, 'cva?1': 5000 * .02 * .6, 'cva?2': max(-4, 0), 'capital?0': 100 * 12 / 80, 'capital?1': 40 * .25 + 20, 'capital?2': 200 * .0325, 'ifrs9?0': .3 * 2 + .5 * 3 + .2 * 9, 'ifrs9?1': 200000 * .01 * .3,
 'oprisk?0': 300, 'oprisk?1': 1 - exp(-.5), 'validate?0': sqrt(400 * .05 * .95), 'validate?1': 8 / sqrt(19),
})
Q2.update({'pv30 3%': (100 / 1.03**30, 41.2), 'pv30 8%': (100 / 1.08**30, 9.9), 'monthly': (100 * 1.005**12, 106.17), 'cont': (100 * exp(.06), 106.18), 'perp6': (1000 / .06, 16667), 'fwd 3 4': (f12(.03, .04), 5.01), 'boot': (100 * (sqrt(105 / (100 - 5 / 1.04)) - 1), 5.03),
 'swap3': (12 / 2.76, 4.35), 'gmv': (minw(.2, .3), .69), 'gmv vol': (sqrt(.04 * .09 / .13), .166), 'rn q': ((105 - 90) / 40, .375), 'rn call': (.375 * 30 / 1.05, 10.71), 'corr.5 var': (sqrt(37), 6.08),
 '3sd': (round(1 / norm.cdf(-3) / 252), 3), '4sd': (1 / norm.cdf(-4) / 252, 125), '5sd': (1 / norm.cdf(-5) / 252, 13850), 'z20m': (norm.sf(2 * norm.ppf(.99)) * 100, .000164), 'days': (1 / norm.sf(2 * norm.ppf(.99)), 609000), 'cds surv': (exp(-.1), .905), 'val sd': (sqrt(1000 * .02 * .98), 4.43),
 'div .3 n10': (100 * sqrt(.3 + .7 / 10), 60.8), 'div .8 n10': (100 * sqrt(.8 + .02), 90.6)})
import itertools, heapq
def ship(ws, days):
    def need(c):
        d, t = 1, 0
        for w in ws:
            if t + w > c: d, t = d + 1, 0
            t += w
        return d
    return next(c for c in range(max(ws), 99) if need(c) <= days)
fp = lambda vs, bid: max(np.arange(0, vs, .5), key=bid)
Ck.update({
 'binsearch?0': math.ceil(math.log2(1000)), 'binsearch?1': __import__('bisect').bisect_left([1, 3, 3, 7], 3), 'binsearch?2': 40 + 60 - 1, 'hashing?0': 3, 'hashing?1': comb(1000, 2),
 'recursion?0': 2**6, 'recursion?1': sum(1 for a in range(6) for b in range(3) for c in range(2) if a + 2 * b + 5 * c == 5), 'recursion?2': 120, 'graphs?0': sum(2**k for k in range(5)), 'graphs?1': 99,
 'heaps?0': min(heapq.nlargest(3, [9, 2, 7, 4, 8])), 'heaps?1': float(np.median([5, 1, 9, 3])), 'heaps?2': round(math.log2(1e6)), 'cpp2?0': 2, 'cpp3?0': 0, 'cpp3?1': 64 / 8, 'concurrency?0': 4 * 1000, 'concurrency?1': 1 / .2, 'sysdesign?0': 50000 * 200 / 1e6,
 'mc2?0': 4, 'mc2?1': 1 - .8**2, 'numerics?0': next(k for k in range(99) if 2.0**-k < .001), 'numerics?1': (4 + 17 / 4) / 2, 'optimise?0': 5 - .1 * 10, 'optimise?1': max(x * (20 - x) for x in range(21)),
 'findiff?0': 6 + .5 * (10 - 12 + 4), 'findiff?1': .4 * 4, 'kelly2?0': (1 / .8 - 1) * 100, 'kelly2?1': float(optimize.minimize_scalar(lambda f: -(.6 * log(1 + f) + .4 * log(1 - f)), bounds=(0, .9), method='bounded', options={'xatol': 1e-9}).x), 'kelly2?2': (4 / 6)**5,
 'orderbook?0': (500 * 99.99 + 400 * 99.98) / 900, 'orderbook?1': (50 * 100 + 52 * 300) / 400, 'execution?0': 3 * sqrt(.01), 'execution?1': 8 - 3 - 4, 'execution?2': 3, 'pairs?0': 5 / 2, 'pairs?1': log(.5) / log(.8),
 'perf?0': .1 * sqrt(252), 'perf?1': (2 / .5)**2, 'perf?2': .02 * sqrt(2500), 'auctions?0': float(max(np.arange(0, 80, .5), key=lambda b: (80 - b) * (b * 4 / 3)**3)), 'auctions?1': F(1, 3),
 'portfolio2?0': (1 / 10) / (1 / 10 + 1 / 40), 'portfolio2?1': 20 - 120 * .1, 'nnets?0': 50 * 10 + 10, 'nnets?1': max(-3, 0),
 'risktech?0': 8000 * .32 / 16 * 2.33, 'risktech?2': 500 * .01, 'codinground?0': max(b - a for a, b in itertools.combinations([3, 8, 2, 5, 9, 1], 2)), 'offers?0': next(n for n in range(1, 99) if 1 - .9**n > .5),
})
_rng = np.random.default_rng(3)
def best50():
    import scipy.integrate as I
    return I.quad(lambda x: x * 50 * norm.pdf(x) * norm.cdf(x)**49, -10, 10)[0]
Q2.update({'ship': (ship([3, 2, 2, 4, 1, 4], 3), 6), 'fx loop': (1.25 * .9 * .9, 1.0125), 'fx after': (1.0125 * .995**3, .9974), 'amdahl': (1 / (.1 + .9 / 8), 4.7), 'bs atm': (100 * (2 * norm.cdf(.1) - 1), 7.97), 'cv': (1 / (1 - .95**2), 10.26),
 'newton': (.5 * (19 / 6 + 60 / 19), 3.16228), 'minvol': (100 * sqrt(.0064 + .0016), 8.94), 'ruin10': ((45 / 55)**10, .134), 'ruin20': ((45 / 55)**20, .018), 'allin': (1000 * 1.2**10, 6192), '.6^10': (.6**10, .00605), 'mkt buy': ((200 * 100.01 + 300 * 100.02) / 500, 100.016),
 'micro': ((99.99 * 200 + 100.01 * 500) / 700, 100.0043), 'half life': (log(.5) / log(.9), 6.58), 'best of 50': (best50(), 2.25), '20 apps': (1 - .95**20, .6415), '7 apps': (1 - .9**7, .52), '6 apps': (1 - .9**6, .47), 'max of 3 err': (-30 + 60 * 3 / 4, 15), 'rp vol': (sqrt(2) * 3.75, 5.3)})
seq = lambda n: 1 if n == 0 else 2 * seq(n - 1) + 2
der = lambda n: sum(all(p[i] != i for i in range(n)) for p in permutations(range(n)))
stairs = lambda n: 1 if n < 2 else stairs(n - 1) + stairs(n - 2)
def two_exit(a, b):                                    # expected steps to +a or -b
    N = a + b; A = np.eye(N + 1); e = np.zeros(N + 1)
    for i in range(1, N): A[i][i + 1] -= .5; A[i][i - 1] -= .5; e[i] = 1
    return np.linalg.solve(A, e)[b]
U = lambda f, n: integrate.quad(f, 0, 1)[0]
heads = [(sum(comb(n, k) / 2**n for n in range(1, 7) if k <= n) / 6) for k in range(7)]
mh = sum(k * p for k, p in enumerate(heads))
P.update({
 'pa1': seq(5), 're1': 37 - 1, 're2': 6 * 8 - 1, 'ec1': pr(D3, lambda r: max(r) >= 5), 'ec2': sum(len({a, b, c}) == 3 for a in range(7) for b in range(7) for c in range(7)) / 343,
 'cq1': sum(1 for a in range(11) for b in range(11 - a)), 'cq2': der(5) / 120, 'sy1': 1 / 5, 'sy2': 25 / 51, 'co1': optimize.brentq(lambda m: integrate.quad(lambda x: 2 * x, 0, m)[0] - .5, 0, 1), 'gp1': integrate.quad(lambda x: min(1, x + .25) - max(0, x - .25), 0, 1, points=[.25, .75])[0],
 'gp2': 3 * .25, 'os1': U(lambda x: x * 4 * x**3, 4), 'os2': U(lambda x: x * 4 * x**3, 4) - U(lambda x: x * 4 * (1 - x)**3, 4), 'jo1': 2 * integrate.quad(lambda d: d * norm.pdf(d, scale=sqrt(2)), 0, 30)[0], 'ce1': mh, 'ce2': sum(k * k * p for k, p in enumerate(heads)) - mh**2,
 'pp1': .6**2, 'pp2': poisson.pmf(2, 1) * poisson.pmf(0, 2) / poisson.pmf(2, 3), 'cl1': 1 - sum(len(set(t)) == 4 for t in product(range(10), repeat=4)) / 1e4, 'st1': two_exit(3, 6), 'bo1': 25 / 100, 'sn1': np.linalg.matrix_power(np.array([[.9, .1], [.3, .7]]), 200)[0][0], 'ml1': max(2.1, 3.7, 1.4),
 'by1': integrate.quad(lambda p: p**8 * (1 - p)**3, 0, 1)[0] / integrate.quad(lambda p: p**7 * (1 - p)**3, 0, 1)[0], 'bs1': 1 - .9**10, 'mt1': 200 * .05, 'cm1': optimize.brentq(lambda r: np.linalg.eigvalsh(np.full((3, 3), r) + (1 - r) * np.eye(3))[0], -.9, 0), 'ar1': sum(.36**k for k in range(500)), 'gc1': 100 * sqrt(2e-6 / .02), 'lg1': .75 / 1.75, 'sq1': 3 * 2 + 2,
 'tv1': optimize.brentq(lambda x: pv([x, x], .1) - 1000, 0, 2000), 'bd1': 6, 'bd2': 100 * (1 - exp(-.225) / exp(-.2)), 'cu1': 100 * (3 * .05 - 2 * .045), 'fo1': 50 * exp(.04) - 2 * exp(.02), 'sw1': 15 / 3.64, 'po1': minw(.2, .1, .5), 'ca1': .84, 'sp1': 4 / 10, 'rn1': 9 * (80 - 70) / 30, 'vs1': 16 * sqrt((19 + 25) / 20), 'gm1': 200 * 6.25 - 200, 'ex1': 9 * 100 / 150,
 'vm1': sqrt(100 + 16 - 40), 'ta1': 5**(1 / 3), 'li1': 96 - 5 * (96 - 90), 'me1': 1 - exp(-.03 / .6 * 3), 'cp1': 100 * 11 / 110, 'bn1': math.ceil(math.log(27, 3) - 1e-9), 'rc1': stairs(8), 'mv1': 1 - .6, 'op1': max(x * (60 - 2 * x) for x in range(31)), 'kd1': 100 * 1.5 * .6, 'ob1': 3 / 8, 'xe1': 100 * (.2 / 2)**2, 'pf1': 1 / sqrt(.75), 'au1': 100 * U(lambda x: 2 / 3 * x * 3 * x**2, 3),
})
Q2.update({'cheb true': (2 * binom.cdf(40, 100, .5), .0569), 'normal 95-99': (norm.ppf(.99) / norm.ppf(.95), 1.414)})
