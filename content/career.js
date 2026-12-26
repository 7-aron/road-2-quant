/* Units, role tracks, projects, year-by-year map, interview material. Programme dates were checked on 25 December 2026. */
const UNITS = [
 {n:1,title:'Foundations',goal:'Fast numbers, the algebra and calculus you need, and Python from zero.'},
 {n:2,title:'Probability',goal:'The language of every quant interview, from counting dice to random walks.'},
 {n:3,title:'Statistics and data',goal:'Turn messy data into a claim you can defend.'},
 {n:4,title:'Markets and risk',goal:'What is traded, how it is priced, and how firms avoid blowing up.'},
 {n:5,title:'Trading, research and code',goal:'Algorithms, simulation, betting, market making and honest backtests.'},
 {n:6,title:'Getting hired',goal:'Applications, online tests, video interviews, live problems and assessment centres.'},
];
const SKILLS = {mental:'Mental maths',maths:'Maths',prob:'Probability',stats:'Statistics',python:'Python',sql:'SQL',ml:'Machine learning',markets:'Markets and options',risk:'Risk',algos:'Algorithms',cpp:'C++',trading:'Trading games',interview:'Interviewing'};
/* need: the skill level (0 to 100) that counts as ready to apply for this role */
const TRACKS = {
 risk:{name:'Quant risk',blurb:'Measure and challenge the risks a bank or fund takes. The most open of the four to people without a master\'s, and a base you can move on from.',
  need:{mental:45,maths:60,prob:65,stats:70,python:65,sql:55,ml:45,markets:60,risk:75,interview:70}},
 trade:{name:'Trading',blurb:'Set prices and take positions. Tests speed, probability and calm decisions. Very competitive.',
  need:{mental:80,maths:60,prob:80,stats:55,python:45,markets:65,algos:40,trading:75,interview:75}},
 research:{name:'Quant research',blurb:'Find and test signals. The most mathematical role, and many firms prefer a master\'s or PhD.',
  need:{mental:50,maths:75,prob:80,stats:80,python:75,ml:70,markets:55,algos:55,interview:70}},
 dev:{name:'Quant developer',blurb:'Build the systems the others rely on. Closest to software engineering, with markets on top.',
  need:{mental:35,maths:50,prob:50,stats:40,python:75,sql:55,markets:40,algos:75,cpp:70,interview:70}},
};
const PROJECTS = [
 {id:'pj-dice',unit:2,tracks:'all',title:'Probability checker',time:'3 to 4 hours',why:'Your first finished piece of code, and a tool you will use for the rest of the path.',
  steps:['Pick five problems from the bank that you got wrong or guessed.','For each, write a Python function that simulates one round.','Run 100,000 rounds and report the average with its standard error.','Compare with the exact answer. Is it within two standard errors?','Write a short README: what it does, one thing that surprised you, one thing it can\'t do.'],
  good:'Clear function names, a fixed seed, and an error bar on every result.'},
 {id:'pj-var',unit:4,tracks:'risk',title:'VaR engine and backtest',time:'10 to 15 hours',why:'The best single project for a quant risk application. It covers most of what a junior risk quant does.',
  steps:['Get about 5 years of daily prices for 4 or 5 shares or funds from a free source you\'re allowed to use. Note where they came from.','Clean the data. Write down every problem you find.','Compute one-day 99% VaR three ways: formula, historical and Monte Carlo.','Add an EWMA version that reacts to volatility.','Backtest each: breaches, Basel zone, and whether breaches cluster.','Compute 97.5% expected shortfall and compare.','Write one page for a risk manager: which would you use, and when will it fail?'],
  good:'No look-ahead in the backtest, an honest limitations section, and a recommendation in the first paragraph.'},
 {id:'pj-credit',unit:4,tracks:'risk',title:'Default scorecard',time:'8 to 12 hours',why:'Shows you can do credit risk, and that you understand what makes a model acceptable to a bank.',
  steps:['Find a public loan dataset and read its licence.','Split by time if there are dates, and never scale before splitting.','Fit a logistic regression with fewer than 10 inputs.','Test ranking (AUC, Gini) and calibration separately.','Write a one-page validation of your own model, as if someone else had built it.'],
  good:'Fewer inputs, each explained. A calibration chart. A real criticism in the validation.'},
 {id:'pj-option',unit:4,tracks:'trade research',title:'Option pricer three ways',time:'8 to 12 hours',why:'Proves that you understand pricing, because all three answers have to agree.',
  steps:['Write Black-Scholes for calls and puts.','Write a binomial tree and show that it converges to it.','Write a Monte Carlo price with a standard error and one variance reduction trick.','Check put-call parity in an automated test.','Add an American put and explain why it\'s worth more.'],
  good:'Tests that would fail if you broke something, and a convergence chart.'},
 {id:'pj-mm',unit:5,tracks:'trade',title:'Market-making simulator',time:'8 to 10 hours',why:'Turns the interview game into something you can study.',
  steps:['Simulate a hidden value that drifts, with informed and random traders.','Build a market maker with a fixed spread. Measure P&L and inventory.','Add inventory skew. Then widen when flow looks informed.','Run each version 1,000 times and compare averages with error bars.','Write up which rule helped most, and why.'],
  good:'One change at a time, with an error bar on every comparison.'},
 {id:'pj-signal',unit:5,tracks:'research',title:'One signal, tested honestly',time:'12 to 15 hours',why:'Researchers are hired for judgement. A careful negative result is a strong project.',
  steps:['Choose one idea and write down why it might work before looking at any data.','Hold back the last 2 years and don\'t touch them.','Build the signal with a one-day lag, and include trading costs.','Report Sharpe with a confidence interval, turnover and drawdown.','Test once on the held-back data and report whatever you find.'],
  good:'The idea is written down first. You say how many versions you tried.'},
 {id:'pj-book',unit:5,tracks:'dev',title:'Limit order book in C++',time:'15 to 20 hours',why:'The classic project for a developer role, and a source of endless interview conversation.',
  steps:['Support add, cancel and match, with price-time priority.','Write tests first, including partial fills and cancelling something already filled.','Measure the average and the 99th percentile time per operation.','Change one data structure, measure again, and explain the difference.','Write a README with your design and your measurements.'],
  good:'Tests, measurements before and after, and no raw ~new~ or ~delete~.'},
];
/* Year-by-year map for a three-year degree that starts in autumn. year = academic year 1, 2 or 3. */
const YEARS = [
 {y:1,title:'First year',goal:'Build the base and get your foot in a door.',terms:[
  {t:'Now to March',items:[['y1a','Do 20 to 30 minutes of the daily trainer, five days a week'],['y1b','Finish unit 1 and start unit 2'],['y1c','Apply for spring insight programmes that are still open (see the list below)'],['y1d','Get a one-page CV checked by your university careers service']]},
  {t:'April to June',items:[['y1e','Finish unit 2 and the probability checker project'],['y1f','Join a finance, maths or coding society and take on a real job in it'],['y1g','Do well in your exams. Many firms ask for a first or a strong 2:1']]},
  {t:'Summer',items:[['y1h','Work through unit 3 properly. This is your best block of free time'],['y1i','Build your first main project for your track'],['y1j','Write your list of 15 firms, with the opening dates from last year'],['y1k','Choose your main track for real']]}]},
 {y:2,title:'Second year',goal:'Win a summer internship. This is the year that matters most.',terms:[
  {t:'August to October',items:[['y2a','Apply for summer internships in the first weeks that they open'],['y2b','Sit three full mock online tests before you do a real one'],['y2c','Finish unit 4'],['y2d','Record at least five practice video interviews']]},
  {t:'November to February',items:[['y2e','Finish units 5 and 6'],['y2f','Do two live mock interviews a week while you\'re in processes'],['y2g','Practise an assessment centre group task with other people']]},
  {t:'March to summer',items:[['y2h','No offer yet? Try smaller firms, risk teams, fintech, a research placement or a university project'],['y2i','During the internship, ask early what a good result looks like']]}]},
 {y:3,title:'Third year',goal:'Turn it into a graduate job, or choose a master\'s on purpose.',terms:[
  {t:'August to November',items:[['y3a','If you have a return offer, decide on it. If not, apply for graduate jobs as they open'],['y3b','Refresh probability and coding with two weeks of daily mocks'],['y3c','Decide on a master\'s. It\'s most useful for research, and optional for risk, trading and development']]},
  {t:'December to June',items:[['y3d','Keep applying to rolling and off-cycle roles'],['y3e','Use your dissertation as a project. Choose something with data in it'],['y3f','Finish the degree well']]}]},
];
/* Checked 25 December 2026. src says who published the date. */
const PROGRAMMES = [
 {f:'Jane Street',p:'First-Year Trading and Technology Program, London',who:'First-year students, STEM subjects',d:'2027-01-03',when:'21 to 25 March 2027',url:'https://www.janestreet.com/apply-fttp-ldn/',src:'Deadline from two student guides. Jane Street\'s form is live but doesn\'t show a closing date'},
 {f:'D. E. Shaw',p:'London Insight Programme',who:'Graduating in 2029, UK or EU',d:'2027-01-04',url:'https://quantvault.org/quant-early-insight-programs-2027.html',src:'Deadline from a third-party list'},
 {f:'Nomura',p:'Discover Nomura spring programme, London',who:'Early-year students, several divisions',d:'2027-01-10',url:'https://www.ibprep.co.uk/tracker/spring-weeks',src:'Deadline from a third-party tracker. Reviewed as applications arrive'},
 {f:'Five Rings',p:'QT Connect',who:'Early-year students',d:'2027-01-18',url:'https://github.com/HugoCC06/uk-finance-internships',src:'Deadline from a student-run list checked on 18 December 2026'},
 {f:'DRW',p:'Discover DRW',who:'Early-year students',d:'2027-01-22',url:'https://github.com/HugoCC06/uk-finance-internships',src:'Deadline from a student-run list checked on 18 December 2026'},
 {f:'Citadel',p:'Discover Citadel, London',who:'First and second years in Europe',d:'2027-01-29',url:'https://quantvault.org/quant-early-insight-programs-2027.html',src:'Deadline from a third-party list'},
 {f:'Citadel Securities',p:'Discover Citadel Securities',who:'Early-year students',d:'2027-01-29',url:'https://github.com/HugoCC06/uk-finance-internships',src:'Deadline from a student-run list checked on 18 December 2026'},
 {f:'Optiver',p:'FutureFocus: Quants',who:'Early-year students',d:'2027-02-01',url:'https://github.com/HugoCC06/uk-finance-internships',src:'Deadline from a student-run list checked on 18 December 2026'},
 {f:'Citadel Securities',p:'Spark, London',who:'Second years (check whether first years on three-year degrees qualify)',d:'2027-02-09',url:'https://quantvault.org/quant-early-insight-programs-2027.html',src:'Listed as 9 or 19 February depending on location'},
 {f:'Morgan Stanley',p:'Careers Across Finance, Risk and Business Services, Glasgow',who:'Early-year students interested in risk',d:'2027-03-21',when:'7 April 2027',url:'https://cogniprep.app/application-tracker/spring-week-deadlines',src:'Deadline from a third-party tracker. May close early'},
 {f:'IMC',p:'Launchpad, Amsterdam',who:'STEM, earlier than penultimate year, EU and UK',d:null,url:'https://the-trackr.com/blog/spring-week-timeline-2027-when-uk-finance-firms-open-applications/',src:'Expected to open around 16 January 2027'},
 {f:'SIG',p:'Discovery Programme',who:'Early-year students',d:null,url:'https://the-trackr.com/blog/spring-week-timeline-2027-when-uk-finance-firms-open-applications/',src:'Open since October. No closing date published'},
 {f:'Maven Securities',p:'Trading Spring Week',who:'Early-year students',d:null,url:'https://job-boards.greenhouse.io/mavensecuritiesholdingltd',src:'Open on the same student-run list. No closing date'},
];
const VIDEO_QS = [
 {k:'why',q:'Why do you want to work in quant risk?',t:'risk',look:'A real reason in the first sentence, evidence from something they did, and an understanding of what risk teams actually do.'},
 {k:'why',q:'Why trading, and why now?',t:'trade',look:'A specific moment they enjoyed deciding under uncertainty. Not money, not "fast-paced".'},
 {k:'why',q:'What makes a research question worth your time?',t:'research',look:'A clear view with an example. Curiosity and scepticism together.'},
 {k:'why',q:'What is the best piece of code you have written, and why?',t:'dev',look:'A specific design decision, a trade-off, and what they would change.'},
 {k:'why',q:'Why this firm and not one of its competitors?',t:'all',look:'One fact about the firm that wouldn\'t fit a rival, tied to what they want.'},
 {k:'you',q:'Tell us about a time you solved a hard problem with data.',t:'all',look:'STAR shape, more than half on their own actions, a measurable result.'},
 {k:'you',q:'Tell us about a mistake you made and what you did next.',t:'all',look:'A real mistake, owned plainly, fixed quickly, with a habit that changed.'},
 {k:'you',q:'Describe a time you disagreed with someone in a team.',t:'all',look:'Respect for the other view, evidence used to settle it, and a result.'},
 {k:'you',q:'Tell us about something difficult you taught yourself.',t:'all',look:'How they learnt, how they knew they had understood it, and persistence.'},
 {k:'you',q:'Tell us about a time you had too much to do.',t:'all',look:'How they chose what to drop, and who they told.'},
 {k:'explain',q:'Explain value at risk to someone who has never worked in finance.',t:'risk',look:'Correct (a loss you expect to exceed only rarely, not a maximum), plain words, an everyday comparison, and a mention of what it misses.'},
 {k:'explain',q:'Explain what a p-value is to a manager.',t:'all',look:'Correct direction: how surprising the data would be if nothing were going on. Not the chance that the result is false.'},
 {k:'explain',q:'Explain correlation and causation with an example of your own.',t:'all',look:'An original example, a hidden common cause, and what you would need to be sure.'},
 {k:'explain',q:'Explain an option to a friend, without using the word "derivative".',t:'all',look:'Right without duty, a price paid up front, an everyday example like a deposit.'},
 {k:'judge',q:'A senior trader asks you to delay reporting a limit breach until tomorrow. What do you do?',t:'risk',look:'Don\'t delay. Check the number, stay polite, escalate now, write it down.'},
 {k:'judge',q:'Your model says one thing and an experienced colleague says another. What do you do?',t:'all',look:'Find out what each knows that the other doesn\'t, test it, and don\'t give in or dig in automatically.'},
 {k:'judge',q:'What recent market event interested you, and what did you learn from it?',t:'all',look:'A specific event, cause and effect, a view of their own, and honesty about uncertainty.'},
 {k:'judge',q:'You find an error in a report that went to a regulator last week. What do you do?',t:'risk',look:'Tell your manager at once, size the impact, correct it formally, then fix the process.'},
];
const LIVE_KINDS = [
 {id:'prob',name:'Probability and brainteasers',lessons:['counting','bayes','ev','linearity','markov','walks','distributions','clt','reasoning','events','counting2','symmetry','geomprob','orderstats','condexp','poissonproc','stopping','stationary','logic','modular','proofs','branching','mgf','reflection']},
 {id:'risk',name:'Risk and statistics',lessons:['var','backtestvar','credit','modelrisk','variance','estimation','testing','regression','timeseries','mle','covmat','arma','garch','logistic','varmethods','tails','liquidity','merton','capital']},
 {id:'opt',name:'Options and markets',lessons:['markets','options','binomial','blackscholes','greeks','betting','marketmaking','bonds','curve','forwards','swaps','portfolio','spreads','riskneutral','volsmile','gammapnl','exotics','orderbook','auctions','american','ratemodels','brownian','ito']},
 {id:'trade',name:'Trading and games',lessons:['betting','marketmaking','games','kelly2','orderbook','auctions','execution','stopping','logic']},
 {id:'code',name:'Coding in a shared pad',code:true},
];
const CASES = [
 {id:'limit',title:'The limit increase',mins:15,mates:['Priya','Sam'],
  brief:'You are the risk committee. The Equity Options desk wants its one-day 99% VaR limit raised from £2.0m to £3.0m. You have 15 minutes to agree a recommendation for the Chief Risk Officer.',
  facts:[['Profit this quarter','£14.0m, against a £6.0m target'],['Share of profit from the best two days','£9.8m (70%)'],['VaR breaches in the last 250 days','9 (99% model, so 2.5 expected)'],['Average use of the current limit','92%'],['Market volatility','up from 14% to 22% in six weeks'],['Desk head','joined four months ago, came with an excellent record'],['Competitor','raised a similar limit last month']],
  key:'Nine breaches is the Basel amber zone, so the VaR number itself can\'t be trusted. Profit is concentrated in two days (£9.8m of £14.0m). Rising volatility uses up the limit by itself. The competitor fact is a distraction. A good answer doesn\'t grant £3.0m now, offers a smaller or temporary step with conditions, fixes the model, and sets a review date.',
  styles:'Priya is commercial, supports the increase, and pushes the profit figure hard, but listens to numbers. Sam is quiet, has spotted that the profit came from two days, and only says so if invited in or asked directly.'},
 {id:'model',title:'Two scorecards',mins:15,mates:['Leila','Tom'],
  brief:'A bank must choose one model to approve personal loans. Agree which one to recommend, and what conditions to attach.',
  facts:[['Model A (logistic regression)','AUC 0.74, 8 inputs, each decision can be explained'],['Model B (boosted trees)','AUC 0.79, 212 inputs, hard to explain'],['Last year\'s defaults','A predicted 3.1%, actual was 3.2%. B predicted 2.2%, actual was 3.2%'],['Loans a year','40,000, averaging £6,000'],['Loss given default','60%'],['Input in model B','postcode is its third most important input'],['Launch','B needs 5 more months of work, A is ready']],
  key:'B ranks better but is badly calibrated: it predicts 2.2% against 3.2% actual. On £240m of lending with 60% LGD that understates loss by about £1.4m a year. Postcode raises a fairness risk. Explaining refusals to customers matters. A good answer launches A now, keeps developing B with recalibration and a fairness review, and sets the test B must pass.',
  styles:'Leila likes model B because its AUC is higher and thinks calibration is a detail. Tom worries about regulators but can\'t say exactly why, and goes along with whoever is confident.'},
 {id:'stress',title:'Bad news on Monday',mins:12,mates:['Ade','Grace'],
  brief:'It\'s Sunday evening. A surprise announcement means that markets will probably open sharply lower. You are the on-call risk team. Agree the three things you\'ll do before 7am, and who you will tell.',
  facts:[['Trading book equity exposure','£180m net long'],['Stress test: shares down 10%','loses £18m before options, £11m after'],['Options protection','expires on Tuesday'],['Largest single client loan','£45m, secured on shares worth £52m'],['Cash available','£60m'],['Data feed','Friday\'s closing prices only'],['Press enquiry','a journalist has emailed the team']],
  key:'The share-backed loan is the hidden danger: a 10% fall takes £52m of security to £46.8m, leaving only £1.8m of cover, and 14% wipes it out. The hedge expires on Tuesday, so protection is about to vanish. The journalist goes to the press office and gets no other reply. A good answer picks three priorities, names people to call, and says what they don\'t know.',
  styles:'Ade wants to sell everything at the open and talks fast. Grace is careful, keeps asking for more data, and needs help to decide without it.'},
];
/* Facts for the interval game. Each is a fixed or calculable quantity. */
const ESTIMATES = [
 ['How many seconds are there in a week?',604800],['What is 2 to the power 20?',1048576],['How many prime numbers are there below 1,000?',168],
 ['How many ways can you deal a 5-card hand from 52 cards?',2598960],['How many keys are on a standard full-size piano?',88],['How long is a marathon, in metres?',42195],
 ['What is the speed of light in a vacuum, in km per second?',299792],['How many minutes are there in a 365-day year?',525600],['How many different ways can 8 people queue?',40320],
 ['£1,000 grows at 7% a year for 30 years. What is it worth, in pounds?',7612],['How many trailing zeros does 100 factorial have?',24],['How high is Mount Everest, in metres?',8849],
 ['How many squares of any size are on a chessboard?',204],['A fair coin is flipped 1,000 times. What is the standard deviation of the number of heads?',15.8],['What is the sum of all whole numbers from 1 to 500?',125250],
 ['How many dots are there in total on two dice?',42],['How many days are there from 1 January to 1 October in a non-leap year?',273],['What is the square root of 5,000, to the nearest whole number?',71],
 ['How many edges does a 4 by 4 grid of unit squares have (counting each unit edge once)?',40],['In a group of how many people does a shared birthday first become more likely than not?',23],
];
