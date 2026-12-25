/* Code lab. Python and SQL run in the browser with Pyodide; tests are [expression, expected value, tolerance].
   C++ can't be compiled in the page: "predict" tasks have checked outputs, "write" tasks go to the tutor for review. */
const R = String.raw;
addCode([
{id:'py-return',lang:'python',lesson:'python1',tier:1,title:'Simple return',
 prompt:'Write ~simple_return(p0, p1)~ that gives the return from price ~p0~ to price ~p1~. From 100 to 105 is ~0.05~.',
 starter:R`def simple_return(p0, p1):
    # your code here
    pass`,
 tests:[['simple_return(100, 105)',0.05,1e-9],['simple_return(80, 60)',-0.25,1e-9],['simple_return(50, 50)',0,1e-9]],
 hint:'New price divided by old price, minus one. Use ~return~, not ~print~.',
 solution:R`def simple_return(p0, p1):
    return p1 / p0 - 1`},
{id:'py-count',lang:'python',lesson:'python1',tier:1,title:'Count the losing days',
 prompt:'Write ~losing_days(pnl)~ that counts how many numbers in the list are below zero. An empty list gives 0.',
 starter:R`def losing_days(pnl):
    count = 0
    # loop through pnl here
    return count`,
 tests:[['losing_days([5, -2, 0, -1, 3])',2],['losing_days([])',0],['losing_days([-1, -1, -1])',3]],
 hint:'~for x in pnl:~ then ~if x < 0:~ then add one to ~count~.',
 solution:R`def losing_days(pnl):
    count = 0
    for x in pnl:
        if x < 0:
            count += 1
    return count`},
{id:'py-max',lang:'python',lesson:'python1',tier:1,title:'Worst loss without min()',
 prompt:'Write ~worst(pnl)~ that returns the smallest number in a list without using ~min~ or ~sort~. For an empty list return ~None~.',
 starter:R`def worst(pnl):
    pass`,
 tests:[['worst([5, -2, 7, -9, 3])',-9],['worst([4])',4],['worst([])',null],['worst([3, 2, 1])',1]],
 hint:'Deal with the empty list first. Then start with the first item as your best guess and improve it.',
 solution:R`def worst(pnl):
    if not pnl:
        return None
    low = pnl[0]
    for x in pnl:
        if x < low:
            low = x
    return low`},
{id:'py-returns',lang:'python',lesson:'python2',tier:1,title:'A list of returns',
 prompt:'Write ~returns(prices)~ that turns a list of prices into a list of simple returns. ~[100, 110, 99]~ gives ~[0.1, -0.1]~. A list with fewer than two prices gives ~[]~.',
 starter:R`def returns(prices):
    pass`,
 tests:[['returns([100, 110, 99])',[0.1,-0.1],1e-9],['returns([100])',[]],['len(returns([1, 2, 3, 4]))',3]],
 hint:'~zip(prices, prices[1:])~ pairs each price with the next.',
 solution:R`def returns(prices):
    return [b / a - 1 for a, b in zip(prices, prices[1:])]`},
{id:'py-net',lang:'python',lesson:'python2',tier:1,title:'Net position by ticker',
 prompt:'Trades arrive as ~(ticker, side, qty)~ where side is ~"buy"~ or ~"sell"~. Write ~net(trades)~ that returns a dictionary of net position by ticker. Leave out tickers whose net is zero.',
 starter:R`def net(trades):
    pos = {}
    return pos`,
 tests:[['net([("AAA","buy",50),("BBB","sell",20),("AAA","sell",10)])',{AAA:40,BBB:-20}],['net([("A","buy",5),("A","sell",5)])',{}],['net([])',{}]],
 hint:'Use ~pos.get(ticker, 0)~, then filter at the end.',
 solution:R`def net(trades):
    pos = {}
    for ticker, side, qty in trades:
        sign = 1 if side == "buy" else -1
        pos[ticker] = pos.get(ticker, 0) + sign * qty
    return {t: q for t, q in pos.items() if q != 0}`},
{id:'py-pair',lang:'python',lesson:'python2',tier:2,title:'Two trades that match a total',
 prompt:'Write ~has_pair(xs, target)~ that returns ~True~ if two **different positions** in the list add up to ~target~. Do it in one pass.',
 starter:R`def has_pair(xs, target):
    seen = set()`,
 tests:[['has_pair([3, 9, 4, 7], 11)',true],['has_pair([5, 1], 10)',false],['has_pair([5, 5], 10)',true],['has_pair([], 0)',false],['has_pair(list(range(0, 200000, 2)), 7)',false]],
 hint:'Check for ~target - x~ in ~seen~ **before** adding ~x~.',
 solution:R`def has_pair(xs, target):
    seen = set()
    for x in xs:
        if target - x in seen:
            return True
        seen.add(x)
    return False`},
{id:'py-dice',lang:'python',lesson:'ev',tier:2,title:'Exact dice distribution',
 prompt:'Write ~total_prob(n, s)~: the exact probability that ~n~ fair dice add up to ~s~. Build it up one die at a time using a dictionary.',
 starter:R`def total_prob(n, s):
    dist = {0: 1.0}      # total -> probability, before any dice
    for _ in range(n):
        new = {}
        # for each total so far and each face, add probability to new
        dist = new
    return dist.get(s, 0.0)`,
 tests:[['total_prob(2, 7)',0.1666666667,1e-8],['total_prob(1, 9)',0,1e-12],['total_prob(3, 10)',0.125,1e-9],['total_prob(2, 12)',0.0277777778,1e-8]],
 hint:'Two loops inside: ~for t, p in dist.items()~ and ~for f in range(1, 7)~.',
 solution:R`def total_prob(n, s):
    dist = {0: 1.0}
    for _ in range(n):
        new = {}
        for t, p in dist.items():
            for f in range(1, 7):
                new[t + f] = new.get(t + f, 0.0) + p / 6
        dist = new
    return dist.get(s, 0.0)`},
{id:'py-std',lang:'python',lesson:'variance',tier:2,title:'Annualised volatility by hand',
 prompt:'Write ~annual_vol(rets)~: the sample standard deviation (divide by $n - 1$) of daily returns, times $\\sqrt{252}$. No NumPy.',
 starter:R`from math import sqrt

def annual_vol(rets):
    pass`,
 tests:[['annual_vol([0.01, -0.01, 0.01, -0.01])',0.18330302779823,1e-9],['annual_vol([0.02, 0.02, 0.02])',0,1e-9]],
 hint:'Mean first. Then add up the squared distances, divide by ~len(rets) - 1~, take the root, then scale.',
 solution:R`from math import sqrt

def annual_vol(rets):
    m = sum(rets) / len(rets)
    var = sum((r - m) ** 2 for r in rets) / (len(rets) - 1)
    return sqrt(var) * sqrt(252)`},
{id:'py-markov',lang:'python',lesson:'markov',tier:3,title:'Expected flips to a pattern',
 prompt:'Write ~run_time(k)~: the expected number of fair flips to get ~k~ heads in a row. Then make it work for any probability of heads: ~run_time(k, p)~.',
 starter:R`def run_time(k, p=0.5):
    pass`,
 tests:[['run_time(1)',2,1e-9],['run_time(3)',14,1e-9],['run_time(2, 0.25)',20,1e-9]],
 hint:'To get ~k~ in a row you first need ~k - 1~, then one more flip. If it fails, you start again: $E_k = (E_{k-1} + 1)/p$.',
 solution:R`def run_time(k, p=0.5):
    e = 0.0
    for _ in range(k):
        e = (e + 1) / p
    return e`},
{id:'py-ols',lang:'python',lesson:'regression',tier:2,title:'Regression from scratch',
 prompt:'Write ~ols(x, y)~ that returns ~(alpha, beta)~ for the least-squares line. Lists in, plain Python only.',
 starter:R`def ols(x, y):
    pass`,
 tests:[['ols([1, 2, 3], [3, 5, 7])',[1,2],1e-9],['ols([0, 1, 2, 3], [1, 0, 3, 4])',[0.2,1.2],1e-9]],
 hint:'Slope is covariance over variance. The $n$s cancel, so just use the sums.',
 solution:R`def ols(x, y):
    mx, my = sum(x) / len(x), sum(y) / len(y)
    sxy = sum((a - mx) * (b - my) for a, b in zip(x, y))
    sxx = sum((a - mx) ** 2 for a in x)
    beta = sxy / sxx
    return (my - beta * mx, beta)`},
{id:'py-port',lang:'python',lesson:'linalg',tier:2,title:'Portfolio volatility with NumPy',
 prompt:'Write ~port_vol(w, vols, corr)~: portfolio volatility from weights, volatilities and a correlation matrix, using NumPy.',
 starter:R`import numpy as np

def port_vol(w, vols, corr):
    w, vols, corr = np.array(w), np.array(vols), np.array(corr)
    # build the covariance matrix, then use w @ cov @ w`,
 tests:[['port_vol([0.5, 0.5], [0.2, 0.2], [[1, 0], [0, 1]])',0.1414213562,1e-8],['port_vol([0.6, 0.4], [0.1, 0.2], [[1, 0.5], [0.5, 1]])',0.1216552506,1e-8]],
 hint:'~cov = corr * np.outer(vols, vols)~',
 solution:R`import numpy as np

def port_vol(w, vols, corr):
    w, vols, corr = np.array(w), np.array(vols), np.array(corr)
    cov = corr * np.outer(vols, vols)
    return float(np.sqrt(w @ cov @ w))`},
{id:'py-ewma',lang:'python',lesson:'timeseries',tier:2,title:'EWMA volatility',
 prompt:'Write ~ewma(rets, var0, lam=0.94)~: start from variance ~var0~, update once for each return, and give back the final **volatility**.',
 starter:R`def ewma(rets, var0, lam=0.94):
    pass`,
 tests:[['ewma([4.0], 1.0)',1.3784048752,1e-8],['ewma([], 4.0)',2,1e-9],['ewma([5.0], 4.0, 0.9)',2.4698178070,1e-8]],
 hint:'~var = lam * var + (1 - lam) * r ** 2~ inside a loop, square root at the end.',
 solution:R`def ewma(rets, var0, lam=0.94):
    var = var0
    for r in rets:
        var = lam * var + (1 - lam) * r ** 2
    return var ** 0.5`},
{id:'py-lookahead',lang:'python',lesson:'pandas',tier:2,title:'Fix the cheating backtest',
 prompt:'This backtest earns today\'s return using today\'s signal. Fix ~pnl(signal, rets)~ so that each day uses the signal from the **day before**. The first day earns nothing. Return the total.',
 starter:R`def pnl(signal, rets):
    total = 0
    for s, r in zip(signal, rets):   # bug: same-day signal
        total += s * r
    return total`,
 tests:[['pnl([1, -1, 1], [10, 20, 30])',-10],['pnl([1], [5])',0],['pnl([1, 1, 1, 1], [1, 1, 1, 1])',3]],
 hint:'Pair ~signal[i - 1]~ with ~rets[i]~. ~zip(signal, rets[1:])~ does it.',
 solution:R`def pnl(signal, rets):
    return sum(s * r for s, r in zip(signal, rets[1:]))`},
{id:'py-bs',lang:'python',lesson:'blackscholes',tier:2,title:'Black-Scholes call',
 prompt:'Write ~bs_call(S, K, T, r, sigma)~. Use ~math.erf~ for the normal: $N(x) = \\frac12(1 + \\text{erf}(x/\\sqrt2))$.',
 starter:R`from math import log, sqrt, exp, erf

def N(x):
    return 0.5 * (1 + erf(x / sqrt(2)))

def bs_call(S, K, T, r, sigma):
    pass`,
 tests:[['bs_call(100, 100, 1, 0.05, 0.2)',10.4505835722,1e-6],['bs_call(50, 50, 1, 0, 0.3)',5.9617692356,1e-6],['bs_call(200, 1, 1, 0, 0.1)',199,1e-6]],
 hint:'~d1 = (log(S / K) + (r + sigma ** 2 / 2) * T) / (sigma * sqrt(T))~ and ~d2 = d1 - sigma * sqrt(T)~.',
 solution:R`from math import log, sqrt, exp, erf

def N(x):
    return 0.5 * (1 + erf(x / sqrt(2)))

def bs_call(S, K, T, r, sigma):
    d1 = (log(S / K) + (r + sigma ** 2 / 2) * T) / (sigma * sqrt(T))
    d2 = d1 - sigma * sqrt(T)
    return S * N(d1) - K * exp(-r * T) * N(d2)`},
{id:'py-tree',lang:'python',lesson:'binomial',tier:3,title:'American put on a tree',
 prompt:'Write ~american_put(S, K, u, d, r, n)~ where ~r~ is the interest per step. Work backwards and compare holding with exercising at every point.',
 starter:R`def american_put(S, K, u, d, r, n):
    q = (1 + r - d) / (u - d)
    values = [max(K - S * u**j * d**(n - j), 0) for j in range(n + 1)]
    # step back from n - 1 to 0
    return values[0]`,
 tests:[['american_put(80, 90, 1.25, 0.875, 0, 1)',13.3333333333,1e-8],['american_put(100, 100, 1.1, 0.9, 0.05, 2)',2.5510204082,1e-8],['american_put(50, 100, 1.1, 0.9, 0.05, 5)',50,1e-8]],
 hint:'At step ~i~, node ~j~ has price ~S * u**j * d**(i - j)~. Its value is the bigger of ~K - price~ and ~(q * values[j + 1] + (1 - q) * values[j]) / (1 + r)~.',
 solution:R`def american_put(S, K, u, d, r, n):
    q = (1 + r - d) / (u - d)
    values = [max(K - S * u**j * d**(n - j), 0) for j in range(n + 1)]
    for i in range(n - 1, -1, -1):
        values = [max(K - S * u**j * d**(i - j),
                      (q * values[j + 1] + (1 - q) * values[j]) / (1 + r))
                  for j in range(i + 1)]
    return values[0]`},
{id:'py-var',lang:'python',lesson:'var',tier:2,title:'Historical VaR and ES',
 prompt:'Write ~var_es(pnl, k)~. Sort the P&L from worst to best. VaR is the size of the ~k~-th worst loss, and ES is the average size of the ~k~ worst. Return both as positive numbers: ~(var, es)~.',
 starter:R`def var_es(pnl, k):
    pass`,
 tests:[['var_es([5, -3, 2, -8, 1, -5, 4, 0], 2)',[5,6.5],1e-9],['var_es([-1, -2, -3, -4], 1)',[4,4],1e-9],['var_es([10, -90, -75, -60, -52, -50, -48], 5)',[50,65.4],1e-9]],
 hint:'~losses = sorted(pnl)[:k]~ gives the ~k~ worst, still negative.',
 solution:R`def var_es(pnl, k):
    worst = sorted(pnl)[:k]
    return (-worst[-1], -sum(worst) / k)`},
{id:'py-breach',lang:'python',lesson:'backtestvar',tier:2,title:'Traffic light',
 prompt:'Given daily P&L and a list of daily VaR numbers (positive), write ~light(pnl, var)~. Count the days where the loss was **bigger** than VaR. Return ~"green"~ for 0 to 4, ~"amber"~ for 5 to 9 and ~"red"~ for 10 or more.',
 starter:R`def light(pnl, var):
    pass`,
 tests:[['light([-5, 1, -3], [4, 4, 4])','green'],['light([-5] * 5, [4] * 5)','amber'],['light([-4] * 12, [4] * 12)','green'],['light([-9] * 10, [4] * 10)','red']],
 hint:'A breach is ~p < -v~. Equal doesn\'t count.',
 solution:R`def light(pnl, var):
    n = sum(1 for p, v in zip(pnl, var) if p < -v)
    if n <= 4:
        return "green"
    return "amber" if n <= 9 else "red"`},
{id:'py-kupiec',lang:'python',lesson:'backtestvar',tier:3,title:'How surprising are the breaches?',
 prompt:'Write ~tail(n, p, k)~: the exact binomial probability of ~k~ or more breaches in ~n~ days when each has probability ~p~.',
 starter:R`from math import comb

def tail(n, p, k):
    pass`,
 tests:[['tail(250, 0.01, 0)',1,1e-9],['tail(250, 0.01, 5)',0.1078114169,1e-6],['tail(10, 0.5, 9)',0.0107421875,1e-9]],
 hint:'One minus the sum of ~comb(n, j) * p**j * (1 - p)**(n - j)~ for ~j~ below ~k~.',
 solution:R`from math import comb

def tail(n, p, k):
    return 1 - sum(comb(n, j) * p**j * (1 - p)**(n - j) for j in range(k))`},
{id:'py-auc',lang:'python',lesson:'credit',tier:3,title:'AUC of a scorecard',
 prompt:'Write ~auc(scores, bad)~, where ~bad~ is 1 for a default. AUC is the chance that a random bad loan has a **higher** risk score than a random good one. Ties count as half.',
 starter:R`def auc(scores, bad):
    pass`,
 tests:[['auc([0.9, 0.8, 0.3, 0.1], [1, 1, 0, 0])',1,1e-9],['auc([0.5, 0.5], [1, 0])',0.5,1e-9],['auc([0.9, 0.2, 0.6, 0.4], [1, 1, 0, 0])',0.5,1e-9]],
 hint:'Compare every bad score with every good score. Add 1 for higher, 0.5 for a tie. Divide by the number of pairs.',
 solution:R`def auc(scores, bad):
    pos = [s for s, b in zip(scores, bad) if b]
    neg = [s for s, b in zip(scores, bad) if not b]
    total = sum(1.0 if p > n else 0.5 if p == n else 0.0
                for p in pos for n in neg)
    return total / (len(pos) * len(neg))`},
{id:'py-mc',lang:'python',lesson:'montecarlo',tier:2,title:'Price a call by simulation',
 prompt:'Write ~mc_call(S, K, T, r, sigma, n, seed)~ that returns ~(price, standard_error)~ using ~n~ NumPy random draws. The tests allow for randomness.',
 starter:R`import numpy as np

def mc_call(S, K, T, r, sigma, n, seed=1):
    rng = np.random.default_rng(seed)
    z = rng.standard_normal(n)
    # end prices, payoffs, discount, then mean and standard error`,
 tests:[['mc_call(100, 100, 1, 0.05, 0.2, 200000)[0]',10.45,0.15],['mc_call(100, 100, 1, 0.05, 0.2, 200000)[1]',0.033,0.003]],
 hint:'~ST = S * np.exp((r - sigma**2 / 2) * T + sigma * np.sqrt(T) * z)~',
 solution:R`import numpy as np

def mc_call(S, K, T, r, sigma, n, seed=1):
    rng = np.random.default_rng(seed)
    z = rng.standard_normal(n)
    ST = S * np.exp((r - sigma**2 / 2) * T + sigma * np.sqrt(T) * z)
    pay = np.exp(-r * T) * np.maximum(ST - K, 0)
    return float(pay.mean()), float(pay.std(ddof=1) / np.sqrt(n))`},
{id:'py-trade',lang:'python',lesson:'algos',tier:2,title:'Biggest drawdown',
 prompt:'Write ~max_drawdown(prices)~: the largest fall from a peak to a later low, as a positive fraction. ~[100, 120, 90, 130]~ gives ~0.25~. One pass only.',
 starter:R`def max_drawdown(prices):
    pass`,
 tests:[['max_drawdown([100, 120, 90, 130])',0.25,1e-9],['max_drawdown([1, 2, 3])',0,1e-9],['max_drawdown([100, 50, 200, 80])',0.6,1e-9]],
 hint:'Same idea as the best trade, turned round: remember the highest price so far.',
 solution:R`def max_drawdown(prices):
    peak, worst = prices[0], 0.0
    for p in prices:
        peak = max(peak, p)
        worst = max(worst, 1 - p / peak)
    return worst`},
{id:'py-window',lang:'python',lesson:'algos',tier:2,title:'Longest calm spell',
 prompt:'Write ~calm(xs, limit)~: the length of the longest run of neighbouring days in which (highest − lowest) is at most ~limit~. A sliding window is enough here; don\'t worry about the fastest version.',
 starter:R`def calm(xs, limit):
    pass`,
 tests:[['calm([1, 2, 4, 7, 8, 8], 3)',3],['calm([5], 0)',1],['calm([], 1)',0],['calm([1, 10, 1, 10], 2)',1],['calm([3, 3, 4, 3], 1)',4]],
 hint:'Grow the right end. While ~max(window) - min(window)~ is above the limit, move the left end along.',
 solution:R`def calm(xs, limit):
    left = best = 0
    for right in range(len(xs)):
        while max(xs[left:right + 1]) - min(xs[left:right + 1]) > limit:
            left += 1
        best = max(best, right - left + 1)
    return best`},
{id:'py-reroll',lang:'python',lesson:'dp',tier:2,title:'The re-roll game',
 prompt:'Write ~value(n)~: the value of rolling a die up to ~n~ times and keeping the last roll you accept.',
 starter:R`def value(n):
    pass`,
 tests:[['value(1)',3.5,1e-9],['value(2)',4.25,1e-9],['value(4)',4.9444444444,1e-8]],
 hint:'With value ~v~ for the remaining rolls, today is worth the average of ~max(face, v)~.',
 solution:R`def value(n):
    v = 0.0
    for _ in range(n):
        v = sum(max(face, v) for face in range(1, 7)) / 6
    return v`},
{id:'py-kelly',lang:'python',lesson:'betting',tier:2,title:'Kelly stake, safely',
 prompt:'Write ~stake(bank, p, odds, fraction=0.5)~: the amount to bet using a fraction of Kelly, at ~odds~ to 1. Never bet if there\'s no edge.',
 starter:R`def stake(bank, p, odds, fraction=0.5):
    pass`,
 tests:[['stake(100, 0.6, 1, 1)',20,1e-9],['stake(100, 0.6, 1)',10,1e-9],['stake(100, 0.4, 1)',0,1e-9],['stake(200, 0.4, 2, 1)',20,1e-9]],
 hint:'$f = (bp - q)/b$, but never below 0.',
 solution:R`def stake(bank, p, odds, fraction=0.5):
    f = (odds * p - (1 - p)) / odds
    return bank * fraction * max(f, 0)`},
{id:'sql-value',lang:'sql',lesson:'sql',tier:1,title:'Biggest positions',
 prompt:'Show ~ticker~ and ~value~ (quantity times price) for every trade on the ~Equity~ desk, largest value first.',
 starter:'SELECT ticker\nFROM trades;',
 solution:R`SELECT ticker, qty * price AS value
FROM trades
WHERE desk = 'Equity'
ORDER BY value DESC;`,hint:'You need ~WHERE~ and ~ORDER BY ... DESC~.',ordered:true},
{id:'sql-group',lang:'sql',lesson:'sql',tier:1,title:'Gross exposure by desk',
 prompt:'For each desk show ~desk~ and ~gross~: the sum of the absolute value of quantity times price.',
 starter:'SELECT desk\nFROM trades\nGROUP BY desk;',
 solution:R`SELECT desk, SUM(ABS(qty * price)) AS gross
FROM trades
GROUP BY desk;`,hint:'~SUM(ABS(...))~'},
{id:'sql-missing',lang:'sql',lesson:'sql',tier:2,title:'Trades with no limit',
 prompt:'List the ~id~ and ~ticker~ of trades whose ticker has no row in ~limits~.',
 starter:'SELECT t.id, t.ticker\nFROM trades t;',
 solution:R`SELECT t.id, t.ticker
FROM trades t
LEFT JOIN limits l ON l.ticker = t.ticker
WHERE l.ticker IS NULL;`,hint:'~LEFT JOIN~, then keep the rows where the right side is ~NULL~.'},
{id:'sql-breach',lang:'sql',lesson:'sql',tier:2,title:'Limit breaches',
 prompt:'For each ticker with a limit, add up quantity times price across all trades. Show ~ticker~ and ~net~ where the absolute net value is above ~max_value~.',
 starter:'SELECT t.ticker, SUM(t.qty * t.price) AS net\nFROM trades t',
 solution:R`SELECT t.ticker, SUM(t.qty * t.price) AS net
FROM trades t
JOIN limits l ON l.ticker = t.ticker
GROUP BY t.ticker, l.max_value
HAVING ABS(SUM(t.qty * t.price)) > l.max_value;`,hint:'~JOIN~, ~GROUP BY~, then ~HAVING~, because the total only exists after grouping.'},
{id:'sql-worst',lang:'sql',lesson:'sql',tier:3,title:'Worst day for each desk',
 prompt:'From ~daily~, show ~desk~, ~day~ and ~pnl~ for each desk\'s single worst day. Use a window function.',
 starter:'SELECT desk, day, pnl\nFROM daily;',
 solution:R`SELECT desk, day, pnl FROM (
  SELECT *, RANK() OVER (PARTITION BY desk ORDER BY pnl) AS rnk
  FROM daily
) WHERE rnk = 1;`,hint:'Rank inside a sub-query, filter outside it.'},
{id:'sql-running',lang:'sql',lesson:'sql',tier:3,title:'Running P&L',
 prompt:'Show ~desk~, ~day~ and ~running~: the cumulative P&L for each desk in date order. Sort by desk, then day.',
 starter:'SELECT desk, day, pnl\nFROM daily\nORDER BY desk, day;',
 solution:R`SELECT desk, day, SUM(pnl) OVER (PARTITION BY desk ORDER BY day) AS running
FROM daily
ORDER BY desk, day;`,hint:'~SUM(pnl) OVER (PARTITION BY ... ORDER BY ...)~',ordered:true},
{id:'cpp-ref',lang:'cpp',mode:'predict',lesson:'cpp',tier:1,title:'Copy or reference?',
 prompt:'What does this print?',
 starter:R`#include <iostream>
#include <vector>
void a(std::vector<int> v)  { v.push_back(9); }
void b(std::vector<int>& v) { v.push_back(9); }
int main() {
    std::vector<int> v{1, 2};
    a(v); b(v); a(v); b(v);
    std::cout << v.size();
}`,answer:'4',explain:'~a~ changes a copy, so nothing happens outside. ~b~ changes the original, twice.'},
{id:'cpp-int',lang:'cpp',mode:'predict',lesson:'cpp',tier:1,title:'A quiet rounding bug',
 prompt:'What does this print?',
 starter:R`#include <iostream>
int main() {
    int wins = 3, total = 4;
    double rate = wins / total;
    std::cout << rate * 100;
}`,answer:'0',explain:'~3 / 4~ is done with whole numbers and gives 0 **before** it becomes a double. Write ~static_cast<double>(wins) / total~.'},
{id:'cpp-virtual',lang:'cpp',mode:'predict',lesson:'cpp',tier:2,title:'Which function runs?',
 prompt:'What does this print?',
 starter:R`#include <iostream>
struct Base {
    virtual int f() const { return 1; }
    int g() const { return 10; }
    virtual ~Base() = default;
};
struct Derived : Base {
    int f() const override { return 2; }
    int g() const { return 20; }
};
int main() {
    Derived d;
    const Base& x = d;
    std::cout << x.f() + x.g();
}`,answer:'12',explain:'~f~ is virtual, so the real object decides: 2. ~g~ isn\'t, so the reference\'s type decides: 10.'},
{id:'cpp-life',lang:'cpp',mode:'predict',lesson:'cpp',tier:2,title:'Order of destruction',
 prompt:'What does this print?',
 starter:R`#include <iostream>
struct T {
    char c;
    T(char x) : c(x) { std::cout << c; }
    ~T() { std::cout << c; }
};
int main() {
    T a('a');
    { T b('b'); }
    T d('d');
}`,answer:'abbdda',explain:'~b~ dies at the end of its inner braces. At the end of ~main~, objects are destroyed in reverse order: ~d~, then ~a~.'},
{id:'cpp-ring',lang:'cpp',mode:'write',lesson:'cpp',tier:3,title:'Rolling average',
 prompt:'Write a class ~Rolling~ built with a window size ~n~. ~add(double x)~ takes a new value and returns the average of the last ~n~ values (or of all of them if there are fewer). Each ~add~ must be $O(1)$ and must not allocate memory after construction.',
 starter:R`#include <vector>
#include <cstddef>

class Rolling {
public:
    explicit Rolling(std::size_t n);
    double add(double x);
private:
};`,hint:'Keep a fixed buffer, a running sum, a position and a count. Subtract the value you overwrite.',
 solution:R`#include <vector>
#include <cstddef>

class Rolling {
public:
    explicit Rolling(std::size_t n) : buf_(n, 0.0) {}
    double add(double x) {
        sum_ += x - buf_[pos_];
        buf_[pos_] = x;
        pos_ = (pos_ + 1) % buf_.size();
        if (count_ < buf_.size()) ++count_;
        return sum_ / static_cast<double>(count_);
    }
private:
    std::vector<double> buf_;
    double sum_ = 0.0;
    std::size_t pos_ = 0, count_ = 0;
};`},
{id:'cpp-book',lang:'cpp',mode:'write',lesson:'cpp',tier:3,title:'Best bid',
 prompt:'Write a class ~BidBook~ with ~add(int price, int qty)~, ~remove(int price, int qty)~ and ~best()~, which returns the highest price that still has quantity, or ~-1~ if there is none. Say what each operation costs.',
 starter:R`#include <map>

class BidBook {
public:
    void add(int price, int qty);
    void remove(int price, int qty);
    int best() const;
private:
};`,hint:'A ~std::map~ keeps prices in order. Erase a level when its quantity reaches zero.',
 solution:R`#include <map>

class BidBook {
public:
    void add(int price, int qty) { levels_[price] += qty; }
    void remove(int price, int qty) {
        auto it = levels_.find(price);
        if (it == levels_.end()) return;
        it->second -= qty;
        if (it->second <= 0) levels_.erase(it);
    }
    int best() const { return levels_.empty() ? -1 : levels_.rbegin()->first; }
private:
    std::map<int, int> levels_;   // add and remove O(log n), best O(1)
};`},
]);
const SQL_SETUP = R`
CREATE TABLE trades(id INTEGER, desk TEXT, ticker TEXT, qty INTEGER, price REAL);
INSERT INTO trades VALUES
 (1,'Rates','GILT',100,98.5),(2,'Equity','AAA',-50,20),(3,'Equity','BBB',30,45),
 (4,'Equity','AAA',10,21),(5,'Rates','BUND',-40,101),(6,'Credit','CORP',60,95),(7,'Equity','CCC',25,12);
CREATE TABLE limits(ticker TEXT, max_value REAL);
INSERT INTO limits VALUES ('GILT',9000),('AAA',1000),('BBB',1200),('CORP',8000);
CREATE TABLE daily(desk TEXT, day TEXT, pnl REAL);
INSERT INTO daily VALUES
 ('Equity','2026-11-02',120),('Equity','2026-11-03',-340),('Equity','2026-11-04',90),
 ('Rates','2026-11-02',-60),('Rates','2026-11-03',210),('Rates','2026-11-04',-15),
 ('Credit','2026-11-02',30),('Credit','2026-11-03',-20),('Credit','2026-11-04',-75);`;
