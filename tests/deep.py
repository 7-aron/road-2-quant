"""Checks the assertions written beside the algebra in content/deep-*.js.
Each line starting %% is a Python expression that must be true."""
import glob, itertools, math, os, re, sys
from fractions import Fraction as F
from math import comb as C, factorial, exp, log, sqrt, pi, e
import numpy as np, sympy as sp
import scipy.stats as st, scipy.integrate as si
from scipy.optimize import brentq
N = st.norm.cdf
def bs(S, K, s, T, r=0., q=0., call=True):
    d1 = (log(S / K) + (r - q + s * s / 2) * T) / (s * sqrt(T)); d2 = d1 - s * sqrt(T); k = 1 if call else -1
    return k * (S * exp(-q * T) * N(k * d1) - K * exp(-r * T) * N(k * d2))
def near(a, b, t=1e-3): return abs(a - b) <= t
here = os.path.dirname(os.path.abspath(__file__)); n = bad = 0
for f in sorted(glob.glob(os.path.join(here, '../content/deep-*.js'))):
    for i, line in enumerate(open(f, encoding='utf8'), 1):
        if not line.startswith('%% '): continue
        n += 1
        try: ok = bool(eval(line[3:]))
        except Exception as x: ok = False; print(os.path.basename(f), i, type(x).__name__, x)
        if not ok: bad += 1; print('FALSE', os.path.basename(f), i, line.strip()[:140])
print(n, 'assertions,', bad, 'wrong'); sys.exit(bool(bad))
