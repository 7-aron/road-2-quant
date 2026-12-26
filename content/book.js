/* The route through the course in the order of "A Practical Guide to Quantitative Finance Interviews" (the Green Book).
   Chapter and section numbers match the book. The descriptions, lessons, problems and figures are this course's own.
   [section number, title, lessons, what it covers] */
const BOOK = [
 {n: 1, t: 'General principles', d: 'How to attack a problem you\'ve never seen, out loud, with someone watching.', s: [
  ['1.1', 'Working a problem out loud', ['liveproblems', 'fermi'], 'clarify, try small cases, name your assumptions, estimate, check']]},
 {n: 2, t: 'Brain teasers', d: 'Short puzzles that test whether you simplify, look for structure and prove what you claim.', s: [
  ['2.1', 'Problem simplification', ['simplify'], 'small cases first, backward induction, ordering who moves, recursive squares and roots'],
  ['2.2', 'Logic reasoning', ['logic'], 'weighing, burning ropes, trailing zeros, common knowledge, the best schedule'],
  ['2.3', 'Thinking outside the box', ['lateral'], 'colouring boards, digit sums, sharing a secret total, two locks, extra channels of information'],
  ['2.4', 'Application of symmetry', ['symmetry'], 'equal piles by flipping, mislabelled boxes, one-bit protocols, answers from symmetry alone'],
  ['2.5', 'Series summation', ['algebra', 'patterns', 'series'], 'sums of integers and squares, missing numbers, weighing by labels, dropping two eggs'],
  ['2.6', 'The pigeonhole principle', ['reasoning'], 'pigeonholes, six people at a party, points in a square, weights in base three'],
  ['2.7', 'Modular arithmetic', ['modular'], 'parity hats, divisibility tests, invariants mod 3'],
  ['2.8', 'Mathematical induction', ['proofs'], 'splitting piles, breaking bars, circular routes'],
  ['2.9', 'Proof by contradiction', ['contradiction'], 'irrational roots, impossible colourings, guaranteed guesses']]},
 {n: 3, t: 'Calculus and linear algebra', d: 'The working tools: rates, areas, approximations, equations of change and matrices.', s: [
  ['3.1', 'Limits and derivatives', ['calculus', 'maxmin', 'lhopital'], 'derivative rules, log differentiation, maxima and minima, limits of ratios'],
  ['3.2', 'Integration', ['integrals', 'intapps'], 'substitution, parts, volumes by slices, expected values as integrals'],
  ['3.3', 'Partial derivatives and multiple integrals', ['multivar', 'polar'], 'partials, the chain rule, polar coordinates, the bell-curve integral'],
  ['3.4', 'Important calculus methods', ['taylor', 'newton', 'lagrange'], 'Taylor series and error, Newton, bisection, secant, constrained optimisation'],
  ['3.5', 'Ordinary differential equations', ['odes', 'odes2'], 'separable, homogeneous, first-order linear, second-order linear'],
  ['3.6', 'Linear algebra', ['vectors', 'linsys', 'linalg', 'psd', 'covmat'], 'angles as correlation, QR and least squares, determinants, eigenvalues, positive matrices, LU and Cholesky']]},
 {n: 4, t: 'Probability theory', d: 'The heart of the interview: counting, conditioning, distributions and expected values.', s: [
  ['4.1', 'Basic definitions and set operations', ['events', 'geomprob'], 'outcomes, events, set algebra, symmetry between players, points on a circle'],
  ['4.2', 'Combinatorial analysis', ['counting', 'counting2', 'collisions'], 'permutations, combinations, inclusion and exclusion, derangements, birthdays, coupons'],
  ['4.3', 'Conditional probability and Bayes', ['bayes', 'branching'], 'conditioning, total probability, Bayes, fair results from unfair coins, ruin'],
  ['4.4', 'Discrete and continuous distributions', ['distributions', 'continuous', 'poissonproc', 'mgf', 'clt'], 'the standard distributions, meeting problems, Poisson arrivals, moments of the normal'],
  ['4.5', 'Expected value, variance and covariance', ['ev', 'linearity', 'variance', 'joint', 'condexp'], 'linearity, indicators, the hedge ratio, conditional expectation, correlation limits'],
  ['4.6', 'Order statistics', ['orderstats'], 'maximum, minimum, and how they move together']]},
 {n: 5, t: 'Stochastic processes and calculus', d: 'Chance that unfolds over time, from board games to Brownian motion.', s: [
  ['5.1', 'Markov chains', ['markov', 'stationary'], 'first-step equations, patterns of coins, absorbing states, long-run shares'],
  ['5.2', 'Martingales and random walks', ['walks', 'martingales', 'reflection'], 'fair games, stopping, Wald, ruin, the mirror trick'],
  ['5.3', 'Dynamic programming', ['stopping', 'dpgames', 'dp'], 'working backwards, rerolls, series bets, card games with a choice to stop'],
  ['5.4', 'Brownian motion and stochastic calculus', ['brownian', 'hitting', 'ito'], 'Brownian properties, hitting times, Itô\'s lemma, spotting martingales']]},
 {n: 6, t: 'Finance', d: 'Options from first principles, then the Greeks, portfolios and interest rates.', s: [
  ['6.1', 'Option pricing', ['options', 'american', 'binomial', 'riskneutral', 'blackscholes', 'bspde'], 'bounds, parity, early exercise, trees, Black-Scholes three ways'],
  ['6.2', 'The Greeks', ['greeks', 'gammapnl', 'volsmile'], 'delta, gamma, theta, vega, hedged profit, implied volatility and the smile'],
  ['6.3', 'Option portfolios and exotic options', ['spreads', 'exotics'], 'spreads, straddles, digitals, swapping one asset for another'],
  ['6.4', 'Other finance questions', ['portfolio', 'var', 'bonds', 'forwards', 'ratemodels'], 'portfolio choice, VaR, duration and convexity, forwards and futures, short-rate models']]},
 {n: 7, t: 'Algorithms and numerical methods', d: 'What a program costs, the classics, and pricing by simulation and on grids.', s: [
  ['7.1', 'Algorithms', ['algos', 'classics', 'binsearch', 'shuffle'], 'growth rates, the master theorem, searching, sorting, random shuffles, largest runs'],
  ['7.2', 'The power of two', ['bits'], 'bit tricks, coins as binary digits, testing in binary'],
  ['7.3', 'Numerical methods', ['montecarlo', 'mc2', 'findiff'], 'Monte Carlo, making it less noisy, finite differences and when they explode']]},
];
const BOOKPOS = {}, BOOKLIST = [];
for (const c of BOOK) for (const s of c.s) s[2].forEach((id, i) => { BOOKPOS[id] = {ch: c, sec: s, no: `${s[0]}.${i + 1}`}; BOOKLIST.push(id); if (!L[id]) console.error('The book route names ' + id + ', which is not a lesson'); });
