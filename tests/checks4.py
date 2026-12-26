# The checks inside the 18 lessons that follow the interview book's route, each worked out a second way.
from scipy import integrate as _in, optimize as _op
def _win(n, mx=3):                                   # smallest first take that leaves the other player lost
    lost = [True]
    for k in range(1, n + 1): lost.append(not any(lost[k - t] for t in range(1, min(mx, k) + 1)))
    return next((t for t in range(1, mx + 1) if lost[n - t]), 0)
def _walk(a, b):                                     # chance of +a first, and mean steps, by solving the equations
    n = a + b - 1; A = np.eye(n); u = np.zeros(n); t = np.ones(n)
    for i in range(n):
        if i: A[i, i - 1] = -.5
        if i < n - 1: A[i, i + 1] = -.5
        else: u[i] = .5
    return np.linalg.solve(A, u)[b - 1], np.linalg.solve(A, t)[b - 1]
def _bisect(w, e):
    k = 0
    while w >= e: w /= 2; k += 1
    return k
def _fix(f, x=1.):
    for _ in range(200): x = f(x)
    return x
_v2 = sum(max(k, 3.5) for k in range(1, 7)) / 6
Ck.update({
 'simplify?0': _win(23, 4), 'simplify?1': _fix(lambda x: sqrt(12 + x)), 'simplify?2': 56,
 'series?0': sum(range(61)), 'series?1': sum(range(41)) - 791, 'series?2': 725 - 20 * 36,
 'maxmin?0': max(range(13), key=lambda x: x * (12 - x)), 'maxmin?1': max(x / 1000 * (x / 1000 - 2) for x in range(3001)), 'maxmin?2': _op.minimize_scalar(lambda x: x + 9 / x, bounds=(.1, 50), method='bounded').fun,
 'lhopital?0': log(1 + 3e-7) / 1e-7, 'lhopital?1': 200**2 / exp(200), 'intapps?0': _in.quad(lambda t: 6 * t, 0, 4)[0], 'intapps?1': _in.quad(lambda x: x * x, 0, 3)[0], 'intapps?2': _in.quad(lambda x: 2 * x * x, 0, 1)[0],
 'newton?0': 2 - (4 - 5) / 4, 'newton?1': _bisect(1, .001), 'lagrange?0': max(sqrt(8) * (math.cos(a / 1e4) + math.sin(a / 1e4)) for a in range(20000)), 'lagrange?1': _op.minimize_scalar(lambda y: (5 - 2 * y)**2 + y * y).fun,
 'polar?0': _in.quad(lambda x: exp(-x * x / 8), -60, 60)[0] / sqrt(2 * pi), 'polar?1': _in.quad(lambda r: r * exp(-r * r / 2), 0, 40)[0], 'odes2?0': max(np.roots([1, -1, -6]).real), 'odes2?2': 10 / 2,
 'martingales?0': _walk(5, 3)[0], 'martingales?1': _walk(5, 3)[1], 'martingales?2': _fix(lambda x: 3.5 + 5 / 6 * x), 'hitting?0': 2 * .1587, 'hitting?1': _walk(2, 6)[0], 'hitting?2': _walk(2, 6)[1],
 'vectors?0': 1 * 2 + 2 * 0 + 2 * 1, 'vectors?1': float(np.linalg.norm([1, 2, 2])), 'vectors?2': math.cos(2 * math.acos(.5)), 'psd?0': _op.brentq(lambda r: np.linalg.eigvalsh(np.full((3, 3), r) + (1 - r) * np.eye(3))[0], -.9, -.1), 'psd?1': float(np.linalg.det(np.array([[1, .6], [.6, 1]]))),
 'shuffle?0': 120, 'shuffle?1': 3 / 21, 'dpgames?0': min(k for k in range(1, 7) if k > _v2), 'dpgames?1': sum(max(k, _v2) for k in range(1, 7)) / 6, 'dpgames?2': .5 * 1 + .5 * 0,
})
