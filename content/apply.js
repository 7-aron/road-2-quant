/* The applying workshop: example CVs, bullet verbs, story prompts and outreach messages. The people are invented. */
const CVS = [
 {id: 'risk', t: 'First year, quant risk', note: 'No finance internship, and that\'s normal. Projects and evidence carry it.', html: String.raw`### Amira Osei
amira.osei@example.com | London | github.com/example
### Education
**BSc Mathematics with Statistics**, 2026 to 2029. ==First-year average so far 71%[1]==. Modules: Probability, Linear Algebra, Programming in Python
**A levels:** Mathematics A*, Further Mathematics A, Economics A
### Projects
- ==Built a one-day 99% VaR model in Python for a five-stock portfolio on 8 years of prices, then backtested it: 31 breaches against 20 expected[2]==
- ==Traced the excess to volatility clustering, switched to an EWMA estimate, and cut breaches to 22[3]==. Code, charts and a two-page model note on GitHub
- Wrote 12 SQL queries to reconcile 40,000 public loan records, and found 3 columns that leaked the outcome
### Experience
**Shift supervisor**, café, 2025 to now. ==Cash-up for a till of about £2,000 a day. Found a repeated £15 gap, and traced it to a mis-set discount button[4]==
**Volunteer maths tutor**, 2024 to 2026. Taught 6 GCSE students each week. 5 went up at least one grade
### Skills
Python (NumPy, pandas), SQL, Excel, Git. ==Learning: C++ (basic)[5]==`, notes: ['A mark so far is fine. Leave it off only if it hurts you, and expect to be asked.', 'What you built, on what data, and a number that a risk manager would ask for. The model failed its test, and she says so.', 'She found the cause and fixed it. That\'s the whole job in one line.', 'An ordinary job, told as a control problem. Risk teams love this.', 'Honest levels. Anything on this line can become a question.']},
 {id: 'trade', t: 'Second year, trading', note: 'Shows fast decisions under uncertainty, with results that include a loss.', html: String.raw`### Daniel Reyes
daniel.reyes@example.com | Manchester
### Education
**BSc Physics**, 2025 to 2028. First-year average 74%. Modules: Statistical Mechanics, Mathematical Methods, Computing
### Trading and games
- ==Placed 41st of 380 teams in a student algorithmic trading contest. Wrote the market-making strategy in Python[1]==
- ==Lost a third of our profit on day two by holding too much inventory. Added a position limit and finished the week up[2]==
- Play online poker for small stakes. Logged 22,000 hands and review the ten biggest decisions each month
### Projects
- ==Forecast 60 football matches with a Poisson model and logged every prediction before kick-off. Calibration chart on GitHub[3]==
### Experience
**Society treasurer**, 2026 to now. Ran a £9,000 budget and moved ticketing online, which ended a £600 yearly loss
### Skills
Python, Excel, Spanish (native). ==Mental arithmetic: 62 net in an 80-question, 8-minute practice test[4]==`, notes: ['A position out of a total. "Top 11%" is fine too, but keep the raw numbers.', 'A loss, its cause and the change. This is the line they\'ll ask about first.', 'Logged before the event, so it can\'t be fitted afterwards. Traders notice.', 'Unusual, but relevant and checkable. Only include it if it\'s strong.']},
 {id: 'dev', t: 'Second year, research or developer', note: 'Depth in one thing, with tests and measurements.', html: String.raw`### Mei Tan
mei.tan@example.com | Bristol | github.com/example
### Education
**MEng Computer Science and Mathematics**, 2025 to 2029. First-year average 78%
### Projects
- ==Wrote a limit order book in C++ that handles add, cancel and match. Median 310 ns an operation on a laptop, measured over 10 million events[1]==
- ==Replaced a map with a flat array of price levels after profiling, which made it 4 times faster[2]==. 94 unit tests
- ==Tested a momentum signal on 15 years of index data. After costs the Sharpe ratio fell from 0.9 to 0.2, so I wrote up why it doesn't work[3]==
### Experience
**Software intern**, local logistics company, summer 2026. Cut a nightly report from 40 minutes to 6 by rewriting two SQL joins
### Skills
==C++17 (18 months), Python (4 years), SQL, Linux, Git[4]==`, notes: ['A number, and how it was measured. Without the second half, nobody believes the first.', 'Profiled first, then changed. That order is what they want to hear.', 'A negative result, reported honestly. It\'s worth more than a suspiciously good backtest.', 'Months and years say more than "proficient".']},
];
const STORY = [
 {id: 'lead', t: 'You led something', q: 'Tell me about a time you led a group through something difficult.', c: ['Leadership', 'Communication']},
 {id: 'fail', t: 'You failed', q: 'Tell me about a time you failed. What did you change?', c: ['Self-awareness', 'Learning']},
 {id: 'team', t: 'You disagreed with someone', q: 'Tell me about a disagreement in a team, and how it ended.', c: ['Teamwork', 'Communication']},
 {id: 'error', t: 'You spotted a mistake', q: 'Tell me about a time you found an error that others had missed.', c: ['Attention to detail', 'Integrity']},
 {id: 'press', t: 'You worked under pressure', q: 'Tell me about a time you had too much to do and too little time.', c: ['Resilience', 'Prioritising']},
 {id: 'learn', t: 'You learned something hard, fast', q: 'Tell me about a time you had to learn something difficult quickly.', c: ['Learning', 'Curiosity']},
 {id: 'persu', t: 'You changed someone\'s mind with evidence', q: 'Tell me about a time you persuaded someone using data.', c: ['Analysis', 'Communication']},
];
const OUTREACH = [
 {id: 'alum', t: 'To someone from your university', s: 'A [YOUR UNI] student with one question about your work', b: 'Hi [NAME],\n\nI\'m a [YEAR] [SUBJECT] student at [YOUR UNI], and I saw that you went from there to [FIRM]. I\'m working towards [ROLE], and just finished [ONE THING YOU BUILT].\n\nCould I ask you a few questions about how you got started? Fifteen minutes on the phone would be a huge help, and I\'m happy to fit around you. If you\'d rather answer one by message: [ONE SPECIFIC QUESTION]\n\nThank you,\n[YOUR NAME]'},
 {id: 'event', t: 'After a firm event', s: 'Thank you for [EVENT]', b: 'Hi [NAME],\n\nThank you for your time at [EVENT] on [DAY]. What you said about [SOMETHING THEY SAID] stuck with me, and I\'ve since [WHAT YOU DID ABOUT IT].\n\nI\'m planning to apply for [PROGRAMME]. Is there anything you wish applicants understood better about the team?\n\nBest wishes,\n[YOUR NAME]'},
 {id: 'recruit', t: 'To a recruiter with one question', s: 'Question about [PROGRAMME] eligibility', b: 'Hello [NAME],\n\nI\'m a [YEAR] [SUBJECT] student at [YOUR UNI], graduating in [YEAR OF GRADUATION]. I couldn\'t find the answer to this on your site: [QUESTION, SUCH AS WHETHER A THREE-YEAR DEGREE QUALIFIES]?\n\nThank you for your help,\n[YOUR NAME]'},
 {id: 'chase', t: 'A polite chase', s: 'Following up: [ROLE] application', b: 'Hello [NAME],\n\nI interviewed for [ROLE] on [DATE] and enjoyed talking about [TOPIC]. I\'m still very interested. Could you tell me when I might expect to hear?\n\nI should mention that I have a decision to make elsewhere by [DATE, ONLY IF TRUE].\n\nKind regards,\n[YOUR NAME]'},
];
/* The Green Book, section by section. Topic names are described in our own words. Nothing from the book is reproduced. */
const GREENBOOK = [
 ['1', 'How to behave in the room', [['1', 'Listening, thinking aloud, sensible assumptions', 'liveproblems fermi']]],
 ['2', 'Puzzles', [['2.1', 'Make the problem smaller', 'logic reasoning'], ['2.2', 'Logic and working backwards', 'logic games'], ['2.3', 'Looking at it from a new angle', 'reasoning fermi'], ['2.4', 'Using symmetry', 'symmetry'], ['2.5', 'Adding up series', 'algebra patterns'], ['2.6', 'More items than boxes', 'reasoning proofs'], ['2.7', 'Remainders and invariants', 'modular reasoning'], ['2.8', 'Proof by induction', 'proofs'], ['2.9', 'Proof by contradiction', 'proofs logic']]],
 ['3', 'Calculus and matrices', [['3.1', 'Limits and derivatives', 'calculus'], ['3.2', 'Integration', 'integrals'], ['3.3', 'Several variables', 'multivar integrals'], ['3.4', 'Taylor series, Newton\'s method, constraints', 'taylor multivar optimise'], ['3.5', 'Differential equations', 'odes'], ['3.6', 'Matrices and their factorisations', 'linalg linsys covmat']]],
 ['4', 'Probability', [['4.1', 'Outcomes and events', 'events counting'], ['4.2', 'Counting', 'counting counting2 collisions'], ['4.3', 'Conditional probability and Bayes', 'bayes branching'], ['4.4', 'Discrete and continuous distributions', 'distributions continuous geomprob poissonproc'], ['4.5', 'Averages, variance and correlation', 'ev linearity variance condexp mgf'], ['4.6', 'Highest and lowest of a group', 'orderstats']]],
 ['5', 'Random processes', [['5.1', 'Markov chains', 'markov stationary'], ['5.2', 'Martingales and random walks', 'walks reflection'], ['5.3', 'Dynamic programming', 'stopping dp'], ['5.4', 'Brownian motion and Itô', 'brownian ito']]],
 ['6', 'Finance', [['6.1', 'Pricing options', 'options binomial blackscholes american riskneutral'], ['6.2', 'The Greeks', 'greeks gammapnl'], ['6.3', 'Spreads and exotic options', 'spreads exotics'], ['6.4', 'Portfolios, VaR, bonds, forwards and rate models', 'portfolio var bonds forwards ratemodels']]],
 ['7', 'Algorithms and numerical methods', [['7.1', 'Core algorithms', 'algos binsearch classics hashing'], ['7.2', 'Bits and powers of two', 'bits'], ['7.3', 'Numerical methods', 'montecarlo mc2 findiff numerics']]],
];
