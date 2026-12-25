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
