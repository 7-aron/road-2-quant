/* Part I, chapters 1 to 7, is the route through the course in the order of "A Practical Guide to Quantitative Finance Interviews" (the Green Book).
   Chapter and section numbers match the book. Part II, chapters 8 to 12, is what interviews ask beyond it. The descriptions, lessons, problems and figures are this course's own.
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
 {n: 8, p: 2, t: 'Statistics and data', d: 'Turning messy data into a claim you can defend.', s: [
  ['8.1', 'Learning from a sample', ['describe', 'bounds', 'estimation', 'bootstrap'], 'summaries, what you can promise with no model, confidence intervals, resampling'],
  ['8.2', 'Choosing a model\'s numbers', ['mle', 'bayesian'], 'maximum likelihood, priors and posteriors'],
  ['8.3', 'Testing claims', ['testing', 'multitest'], 'p-values, power, and what goes wrong when you test a hundred things'],
  ['8.4', 'Regression', ['regression', 'regression2', 'regularise', 'logistic'], 'least squares, misleading slopes, ridge and lasso, yes-or-no outcomes'],
  ['8.5', 'Data in time order', ['timeseries', 'arma', 'garch', 'coint'], 'returns, autocorrelation, changing volatility, series that move together'],
  ['8.6', 'Machine learning', ['ml', 'trees', 'nnets', 'optimise'], 'honest testing, trees and boosting, neural networks, finding a minimum']]},
 {n: 9, p: 2, t: 'Risk', d: 'What a risk team measures, how each number is built, and how each one fails.', s: [
  ['9.1', 'Market risk', ['varmethods', 'tails', 'backtestvar'], 'three ways to a VaR, extreme losses, checking the model against what happened'],
  ['9.2', 'Credit risk', ['credit', 'merton', 'cva', 'ifrs9'], 'PD, LGD and EAD, default as an option, counterparties, expected losses'],
  ['9.3', 'The bank as a whole', ['liquidity', 'capital', 'oprisk', 'crises'], 'running out of cash, holding enough capital, mistakes and fraud, six disasters'],
  ['9.4', 'Models under challenge', ['modelrisk', 'validate'], 'how a model goes wrong and how you prove it']]},
 {n: 10, p: 2, t: 'Markets and trading', d: 'Where prices come from, and how people make and lose money on them.', s: [
  ['10.1', 'Fast numbers', ['numbers', 'decimals'], 'mental arithmetic that holds up under a clock'],
  ['10.2', 'Markets and money over time', ['markets', 'tvm', 'curve', 'swaps', 'capm'], 'who trades, discounting, the yield curve, swaps, beta and alpha'],
  ['10.3', 'Edge and size', ['betting', 'kelly2', 'perf', 'games', 'auctions'], 'Kelly, drawdowns, luck against skill, game theory'],
  ['10.4', 'The trading floor', ['marketmaking', 'orderbook', 'execution', 'pairs', 'signals', 'portfolio2'], 'quoting, order books, trading size, relative value, honest signal tests']]},
 {n: 11, p: 2, t: 'Programming', d: 'Python from the first line, SQL from the first table, and the C++ and systems a developer needs.', s: [
  ['11.1', 'Python from zero', ['python1', 'python2', 'python3', 'python4', 'tools'], 'variables to classes, tests, Git'],
  ['11.2', 'Working with data', ['pandas', 'cleaning', 'pandas2', 'plots', 'numerics'], 'NumPy, pandas, bad data, honest charts, rounding error'],
  ['11.3', 'SQL', ['sql', 'sql2', 'sql3'], 'selecting, grouping, joining, window functions'],
  ['11.4', 'Data structures', ['hashing', 'recursion', 'graphs', 'heaps'], 'dictionaries, windows, backtracking, shortest paths, queues'],
  ['11.5', 'C++ and systems', ['cpp', 'cpp2', 'cpp3', 'concurrency', 'sysdesign'], 'memory, ownership, speed, threads, a trading system']]},
 {n: 12, p: 2, t: 'Getting the job', d: 'From an empty CV to an offer, stage by stage.', s: [
  ['12.1', 'Before you apply', ['firms', 'applying', 'cvdeep', 'network', 'commercial'], 'roles, timing, evidence, people, the news'],
  ['12.2', 'The tests and interviews', ['onlinetests', 'videointerview', 'risktech', 'codinground'], 'timed tests, video answers, technical rounds'],
  ['12.3', 'The last stages', ['takehome', 'centres', 'offers'], 'take-homes, assessment centres, offers and the internship']]},
];
const BOOKPOS = {}, BOOKLIST = [];
for (const c of BOOK) for (const s of c.s) s[2].forEach((id, i) => { BOOKPOS[id] = {ch: c, sec: s, no: `${s[0]}.${i + 1}`}; BOOKLIST.push(id); if (!L[id]) console.error('The book route names ' + id + ', which is not a lesson'); });
