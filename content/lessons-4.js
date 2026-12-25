/* Stage 5: trading, research and code. Stage 6: getting hired. */
addLessons(String.raw`
# algos | algos | 5 | Algorithms and how fast is fast enough | 16 | dev,research,trade
why: Live coding rounds test whether you can pick a sensible approach and explain its cost. A small set of patterns covers most questions.
[bars n=10:0.03,log:0.02,n log n:0.12,n²:1]
**Big O:** how the work grows as the input grows
$O(1) < O(\log n) < O(n) < O(n\log n) < O(n^2) < O(2^n)$
Double $n$: an $O(n^2)$ method takes 4 times as long.
>> Big O describes how the work grows. If you double the data, does the time double, or go up four times? For a million items, an n squared method is a trillion steps, which is hopeless. An n log n method is about twenty million, which is a blink.
[table Pattern,Use it when,Turns this into that;Hash map,have I seen this?,n² → n;Two pointers,data is sorted,n² → n;Sliding window,best run of neighbours,n² → n;Binary search,sorted or yes/no flips once,n → log n;Heap,keep the top k,n log n → n log k]
>> Five patterns cover most interview questions. Hash map: have I seen this before? Two pointers: walk in from both ends of sorted data. Sliding window: the best stretch of neighbours. Binary search: anything that flips once from no to yes. And a heap to keep the top few.
[]
**Best single trade:** buy once, sell later
~~~
def best_trade(prices):
    low, best = prices[0], 0
    for p in prices:
        best = max(best, p - low)
        low = min(low, p)
    return best
~~~
One pass, $O(n)$ time, $O(1)$ memory
>> Here's one you'll definitely meet. What's the most you could make from buying once and selling later? Checking every pair is n squared. Instead walk along once, remembering the lowest price so far. At each point, the best sale is today's price minus that low.
[flow Clarify > Example > Simple version > Improve > Code > Test]
>> And the routine matters as much as the answer. Ask what the inputs look like. Do a small example by hand. Say the simple slow solution first, with its cost. Improve it. Then write the code, and test it on an awkward case. Interviewers are marking every one of those steps.
worked: "Find the first day a running total of losses goes past a limit, for a million different limits." Scanning for each limit is $10^6 \times n$. If losses are never negative the running total only goes up, so build it once and **binary search** each limit: $n + 10^6\log n$.
trap: Coding in silence. If you go quiet for three minutes, nobody can give you credit or help you.
? An $O(n^2)$ method takes 2 seconds for $n = 1{,}000$. Roughly how many seconds for $n = 10{,}000$? || = 200 || Ten times the data, a hundred times the work.
? You need the 10 largest of 10 million values with little memory. What is best? || Sort everything ;; *A heap of size 10 ;; Nested loops ;; A dictionary || $O(n \log 10)$ time and just 10 items stored.
? Binary search on 1,000,000 sorted items takes about how many comparisons at most? || = 20 || $2^{20} \approx 1.05$ million.

# dp | algos | 5 | Dynamic programming | 14 | dev,trade
why: It is the same idea as pricing an option on a tree: work backwards, and never solve the same thing twice.
[flow Big problem > Smaller versions > Save each answer > Reuse]
1. What is the **state**?  2. What **choices** do I have?
3. How do they **link**?  4. What's the **base case**?
>> Dynamic programming just means breaking a problem into smaller versions of itself and saving the answers. Ask four questions. What do I need to know to carry on? What can I do next? How does that link to a smaller problem? And where does it stop?
[]
**Climbing $n$ stairs, 1 or 2 at a time**
$f(n) = f(n-1) + f(n-2)$, with $f(0) = f(1) = 1$
~~~
def ways(n):
    a, b = 1, 1
    for _ in range(n - 1):
        a, b = b, a + b
    return b
~~~
>> How many ways can you climb a staircase taking one or two steps at a time? The last move was either a one or a two. So the answer for n is the answer for n minus one plus the answer for n minus two. Keep the last two numbers and you're done.
[]
**Optimal stopping is DP too**
Roll a die up to 3 times, keep the last roll you accept
$V_1 = 3.5$, $V_2 = 4.25$, $V_3 = \tfrac16(5 + 6) + \tfrac46(4.25) = 4.67$
>> Remember the re-roll game? That was dynamic programming. With one roll left, it's worth three and a half. With two, four and a quarter. With three, you only stop on a five or six, since four is less than four and a quarter. That gives about four point six seven. Same method as an American option.
worked: "Fewest coins to make 11 from coins 1, 5 and 6?" Greedy takes $6 + 5 = 11$, two coins, and is right here. For 10 greedy gives $6 + 1+1+1+1$, five coins, but $5 + 5$ is two. So use $f(n) = 1 + \min f(n - c)$ over the coins. Knowing when greedy fails is the real question.
trap: Writing the recursion without saving answers. Plain recursive Fibonacci recomputes the same values exponentially often.
? How many ways are there to climb 6 stairs, 1 or 2 at a time? || = 13 || 1, 2, 3, 5, 8, 13.
? In the 3-roll game, what is the lowest first roll you should keep? || = 5 || Carrying on is worth 4.25, so 4 isn't enough.
? How many shortest paths go from one corner to the opposite corner of a 3 by 3 grid of squares? || = 20 || $\binom{6}{3}$. Or add up from the left and above.

# cpp | cpp | 5 | C++: enough to be dangerous | 18 | dev
why: Trading systems and many pricing libraries are written in C++. Developer interviews go deep. Risk and research roles usually only want the basics, if that.
[]
~~~
#include <vector>
#include <iostream>

double average(const std::vector<double>& xs) {
    double total = 0.0;
    for (double x : xs) total += x;
    return total / xs.size();
}
~~~
You declare types. The compiler catches mistakes before you run.
>> C plus plus looks stricter than Python. You say what type everything is, and the compiler checks before it runs. Look at the function's input: const means I promise not to change it, and the ampersand means use the original, don't copy it. You'll write that pattern constantly.
[table Pass by,Syntax,Copies?,Can change caller's data?;Value,vector v,yes,no;Reference,vector& v,no,yes;Const reference,const vector& v,no,no]
>> Three ways to pass something to a function. By value makes a copy, which is slow for big data. By reference shares the original, so changes show up outside. By const reference shares it, read only. The default for anything large is const reference.
[]
**Stack:** fast, cleaned up automatically
**Heap:** flexible, somebody must free it
~~~
auto p = std::make_unique<Order>(100, 5);
// freed automatically when p goes out of scope
~~~
**RAII:** tie a resource to an object's lifetime
>> Memory is where C plus plus differs most. Things on the stack vanish when the function ends. Things on the heap live until they're freed. Modern code almost never frees by hand. A smart pointer owns the memory and releases it when it goes out of scope. That principle is called R A I I, and it's the answer to about a third of all C plus plus interview questions.
[]
~~~
struct Instrument {
    virtual double price() const = 0;
    virtual ~Instrument() = default;   // don't forget
};
~~~
**Virtual:** choose the function at run time, at a small cost
>> Virtual functions let you hold different instruments behind one interface, and call the right pricing function at run time. If a class has virtual functions, give it a virtual destructor, or deleting through a base pointer goes wrong. The cost is an indirect call, which very fast systems avoid.
[table Container,Good for,Lookup;vector,almost everything,O(1) by position;unordered_map,find by key,O(1) on average;map,keys in order,O(log n)]
**Cache matters:** neighbours in memory are read together, so ~vector~ often beats cleverer structures.
>> And use vector by default. The processor reads memory in chunks, so walking through neighbours is extremely fast. A linked list with better theory often loses to a plain vector in practice. Saying that in a developer interview shows you understand real machines.
worked: "What's wrong with returning a reference to a local variable?" The variable lives on the stack and disappears when the function ends, so the caller holds a reference to nothing. It may even appear to work, which is worse. Return by value instead. Modern compilers usually avoid the copy.
trap: Integer division: ~5 / 2~ is ~2~ in C++. Write ~5.0 / 2~ for ~2.5~.
? Which is the usual way to pass a large vector you only read? || By value ;; By pointer ;; *By const reference ;; By reference || No copy, and a promise not to change it.
? What does ~int x = 7 / 2;~ store? || = 3 || Integer division throws away the remainder.
? When is a ~unique_ptr~'s memory released? || When you call delete ;; *When it goes out of scope ;; When the program ends ;; When memory runs low || That is RAII.

# montecarlo | python | 5 | Monte Carlo simulation | 14 | risk,research,dev,trade
why: If you can describe it, you can simulate it. It is also how you check your own probability answers.
[flow Describe one random run > Repeat many times > Average > Error bar]
~~~
import numpy as np
rng = np.random.default_rng(1)
rolls = rng.integers(1, 7, size=(100_000, 2))
(rolls.sum(axis=1) >= 9).mean()    # close to 10/36
~~~
>> Monte Carlo is simple. Write code for one random run. Do it a hundred thousand times. Take the average. Here we check the chance of two dice totalling nine or more. The answer should be close to ten out of thirty six. Do this for every probability problem you solve, and you'll never be unsure of an answer again.
[converge]
**Always report the error**
$\text{standard error} = \dfrac{s}{\sqrt n}$
>> Never report a simulated number without its error bar. It's the standard deviation of your results divided by the square root of the number of runs. If somebody gives you a simulated price with no error, ask for it.
[walk 6]
**Pricing an option**
$S_T = S_0 \exp\!\left((r - \tfrac12\sigma^2)T + \sigma\sqrt T\,Z\right)$
Price $= e^{-rT}\times$ average payoff
>> To price an option, simulate where the share might end up, using the interest rate as the drift, work out the payoff each time, take the average, and discount it. For a simple call you'd use the formula. But for options that depend on the whole path, or on ten shares at once, this is often the only way.
[]
**Get more from the same runs**
Antithetic: use $Z$ and $-Z$ together
Control variate: simulate something you know the answer to, and correct by its error
**Fix the seed** so others can repeat your result.
>> Since error falls so slowly, there are tricks. Use each random draw and its mirror image, so luck on one side cancels the other. Or simulate something with a known answer alongside, see how far off it was, and correct your result. And set the seed, so that someone else can get the same number.
worked: Your simulation of 10,000 paths gives a price of 5.20 with payoff standard deviation 8. Standard error: $8/\sqrt{10{,}000} = 0.08$. So the price is $5.20 \pm 0.16$ at 95%. To get within a penny (standard error 0.005), you need $(8/0.005)^2 = 2.56$ million paths, which is why variance reduction matters.
trap: Simulating share prices with real-world drift when pricing. Use the risk-free rate for pricing, real-world drift for risk forecasts.
? Payoff standard deviation 10, 40,000 paths. What is the standard error? || = 0.05 || $10/200$.
? You drop 100,000 random points into a unit square. What fraction lands inside the quarter circle of radius 1, to 2 decimals? || = 0.79 ~0.006 || $\pi/4 = 0.785$.
? Error is 0.1 with 1,000 paths. How many paths for 0.05? || = 4000 || Half the error needs four times the paths.

# betting | trading | 5 | Betting, edge and position size | 15 | trade,research
why: Final rounds at trading firms often involve games with real decisions. They're watching your sizing, not only your arithmetic.
[]
**Edge** = your probability $\times$ payout $-$ stake
Odds of 3 to 1 imply a probability of $\dfrac{1}{3 + 1} = 25\%$
If you believe 30%: edge $= 0.3 \times 4 - 1 = +20\%$
>> Every price contains a probability. Three to one says a quarter. If you think it's thirty percent, you've found an edge: for each pound staked, you expect one pound twenty back. No difference between your probability and the market's, no bet.
[fn kelly 0 1]
**Kelly:** the stake that grows money fastest
$f^* = \dfrac{bp - q}{b}$, with odds $b$ to 1, $q = 1 - p$
Even money at 60%: $f^* = 0.6 - 0.4 = 20\%$
>> How much should you bet? This curve shows long-run growth against stake size, for a sixty percent chance at even money. It peaks at twenty percent of your bank. Bet more and you grow slower. Bet beyond about double that and you shrink, even though every single bet is in your favour. That's the most important picture in betting.
[]
**In practice, bet less than Kelly**
Half Kelly: about 75% of the growth, half the volatility
Your probability is a guess. Overestimating it is costly.
>> Professionals usually bet a fraction of Kelly. Half the stake gets you about three quarters of the growth with half the swings. And your probability is only an estimate. The curve is much kinder to betting too little than too much.
[]
**New information? Update, then resize.**
What would I pay? What would I sell at? Has that changed?
>> When something is revealed in a game, stop and update. Say your new probability out loud, then your new fair price, then your new size. People who fail these games often do the maths correctly, then leave their old bet exactly where it was.
worked: You have £100. A game pays even money with a 55% chance, 20 rounds. Kelly says $0.55 - 0.45 = 10\%$, so start at £10 or somewhat less, then rescale as your bank changes. Betting everything has the highest expected value each round and leaves you broke with probability $1 - 0.55^{20}$, which is almost certain.
trap: Being too cautious also fails. With a clear edge, betting tiny amounts tells the interviewer you don't trust your own numbers.
? Odds are 4 to 1. What is the implied probability? || = 0.2 || $1/(4+1)$.
? You win even-money bets 52% of the time. What share of your bank does Kelly suggest? || = 0.04 || $0.52 - 0.48$.
? Odds are 2 to 1 and you believe the chance is 40%. What is the Kelly fraction? || = 0.1 || $(2 \times 0.4 - 0.6)/2 = 0.1$.

# marketmaking | trading | 5 | Making a market | 16 | trade
why: "Make me a market on..." is the classic trading interview. It tests estimation, confidence and how you react when someone trades with you.
[book]
"I'm **48 at 52**" means I'll buy at 48 and sell at 52
Middle = my best guess. Width = my uncertainty.
>> When somebody asks you to make a market, you give two prices. I'm forty eight at fifty two. You'd buy at forty eight, and sell at fifty two. The middle is your best guess. The width is how unsure you are. Say the lower number first, and be ready to trade at both.
[flow Estimate > Quote around it > They trade > What do they know? > Move]
**They bought from you. Move up.**
>> Now the real test. They buy at fifty two. Why? Maybe they know something. So move your prices up. If they buy again, move again, and by more. If you leave your prices still while someone keeps buying, you're giving away money.
[]
**Two reasons to move your price**
**Information:** someone trading with you is evidence
**Inventory:** if you're already short, you'd rather buy than sell more
>> There are two separate reasons to shift. One is information: their trade tells you something. The other is inventory: if you've sold a lot, you want to buy, so raise both prices to attract sellers. Say which one you're doing. That single sentence shows you understand the game.
[]
**How wide?**
Wider if: you're unsure, they're better informed, or it moves a lot
Tighter if: you're confident, or someone is competing with you
**Adverse selection:** you get traded with most when you're wrong
>> How wide should you be? You earn the spread from people who know nothing and lose to people who know more. The more of the second kind, the wider you go. That's adverse selection. The trades you get are not a random sample. They're the ones someone else wanted.
worked: "Make a market on the total of three dice." Mean 10.5, standard deviation $\sqrt{3 \times 35/12} \approx 2.96$. Quote 10 at 11. You're told the first die is a 6: the new mean is $6 + 7 = 13$, and the spread should shrink, because only two dice are left. Quote 12.7 at 13.3.
trap: Quoting very wide to be safe. The interviewer will ask you to tighten. A market of 0 at 100 isn't a market.
? You quote 20 at 24, and someone buys from you. At what price did you sell? || = 24 || They lift your ask.
? The total of 4 dice. What is the fair middle price? || = 14 || $4 \times 3.5$.
? You've sold several times and are very short. Which way should you move your quotes? || Down ;; *Up ;; Leave them ;; Only widen || Both reasons agree: buyers may know something, and you want to buy back.
link: Figgie, Jane Street's trading card game: how to play | https://figgie.com/how-to-play

# games | trading | 5 | Game theory and thinking about others | 13 | trade
why: Markets are games against thinking opponents. Interviewers use small games to see whether you ask what the other person will do.
[table ,They stay quiet,They confess;You stay quiet,-1 and -1,-10 and 0;You confess,0 and -10,-5 and -5]
**Nash equilibrium:** nobody gains by changing alone
Here: both confess, even though both would prefer quiet
>> A Nash equilibrium is a set of choices where nobody can do better by changing on their own. In this famous game, confessing is better for you whatever the other person does. So both confess, and both end up worse off than if they'd cooperated.
[]
**Mixed strategy:** choose your odds so the other side doesn't care
I win £2 on heads-heads, £1 on tails-tails, lose £1.50 on a mismatch
Show heads with probability $p$: $2p - 1.5(1-p) = -1.5p + 1(1-p)$
$\Rightarrow p = \tfrac{2.5}{6} = \tfrac{5}{12}$
>> Sometimes any predictable choice loses. Then you randomise, and you set your odds so that the other player is indifferent between their options. Write down your result for each of their moves, set the two equal, and solve. Here you show heads five times in twelve, and the game's value is slightly below zero for you.
[]
**Auctions:** in a sealed-bid second-price auction, bid your true value
**Winner's curse:** when all bidders guess the same unknown value, the winner is the one who guessed too high
>> Auctions come up a lot. If the winner pays the second highest bid, just bid what it's worth to you. If everyone's guessing the same unknown value, like a jar of coins, the winner is usually whoever overestimated most. So shade your bid down. Winning is bad news about your estimate.
worked: A company is worth $V$, uniform on 0 to 100, known to the seller but not to you. It's worth $1.5V$ to you. The seller accepts any bid $b \ge V$. If accepted, $V$ averages $b/2$, so it's worth $0.75b$ to you and you paid $b$. Every positive bid loses. Best bid: **zero**. Being accepted is information.
trap: Assuming everybody reasons perfectly. "Guess two thirds of the average" has an equilibrium of 0, and answering 0 against real people loses.
? In the coin game above, what is the value to you per round, in pounds, to 3 decimals? || = -0.042 ~0.001 || $2(5/12) - 1.5(7/12) = -1/24$.
? A second-price sealed auction. The item is worth £80 to you. What should you bid, in pounds? || = 80 || Bidding your value is never worse than any alternative.
? In the takeover example, the company is worth $2.5V$ to you instead. What now? || Bid 0 ;; *Bid 100 ;; Bid 50 ;; It doesn't matter || Expected gain is $\frac{b}{100}(1.25b - b)$, which grows with $b$, up to 100.

# signals | ml | 5 | Testing a trading signal honestly | 16 | research
why: A quant researcher's main skill isn't finding patterns. It's refusing to believe them too early.
[flow Idea with a reason > Clean data > Signal > Costs > New data > Small live test]
>> Start with a reason, not a search. Why would this work, and who's losing the money you make? If you can't say, you've probably found noise. Then go step by step, and be ready to stop at any stage.
[]
**Sharpe ratio** $= \dfrac{\text{mean excess return}}{\text{volatility}} \times \sqrt{252}$ from daily data
t-statistic $\approx \text{Sharpe} \times \sqrt{\text{years}}$
Sharpe 1 needs about **4 years** to reach $t = 2$
>> The Sharpe ratio is return per unit of risk, scaled to a year. And there's a lovely link: the t-statistic is roughly the Sharpe ratio times the square root of the number of years. So a Sharpe of one needs four years of data before it's even borderline convincing.
[table Trap,What it looks like;Look-ahead,uses data not known yet;Survivorship,failed companies missing;Overfitting,50 versions tried and one shown;Costs ignored,great until you trade it;Crowding,worked until everyone knew]
>> Five ways a backtest lies to you. Using information you didn't have yet. Testing only on companies that survived. Trying fifty versions and showing the best. Forgetting trading costs. And assuming nobody else has noticed. If you're handed a backtest in an interview, go through these five in order.
[]
**Many small, independent edges**
$\text{IR} \approx \text{IC} \times \sqrt{\text{breadth}}$
IC $= 0.03$, 2,500 independent bets a year: IR $= 1.5$
>> Finally, why quant funds trade so many things. The fundamental law says performance is skill times the square root of the number of independent bets. A tiny skill, a correlation of just nought point nought three, becomes a strong strategy if you can use it two and a half thousand times. The hard word there is independent.
worked: A signal earns 0.04% a trade before costs, and trades once a day in each direction with a cost of 0.03% per one-way trade. Buying and selling costs 0.06%. The strategy loses 0.02% each round trip. Always work out the break-even cost first: here 0.02% each way.
trap: Reusing the test set. Every time you look at it and adjust, it becomes a bit more of a training set.
? Average daily excess return 0.05%, daily volatility 1%. What is the annualised Sharpe ratio, to 2 decimals? || = 0.79 ~0.01 || $0.05 \times \sqrt{252} = 0.794$.
? A Sharpe of 2 over 1 year gives roughly what t-statistic? || = 2 || $2 \times \sqrt1$.
? IC 0.05 and 400 independent bets a year. What is the information ratio? || = 1 || $0.05 \times 20$.

# applying | interview | 6 | Applying: CV, projects and timing | 15 | all
why: Most rejections happen before anyone has seen you solve anything. This stage is cheap to fix and almost everybody underrates it.
[flow First year: insight programmes > Second year: summer internship > Final year: graduate job]
**Applications open far earlier than you expect.**
Summer internships often open from late summer the year **before**
>> The path most people take has three steps. Insight programmes in your first year, a summer internship after your second, and a graduate job after your third, often an offer from that internship. Applications open nearly a year ahead and many firms fill places as they go. Being early is a real advantage, and it's free.
[]
**One page. Every line: did what, how, with what result.**
Weak: "Worked on a Python project about risk"
Strong: "Built a VaR model in Python for a 5-share portfolio; found it missed 9 breaches against 2.5 expected, and fixed it with EWMA volatility"
>> Your CV gets less than a minute. One page. Each line should say what you did, how, and what came of it. Compare these two. The second one is a conversation the interviewer wants to have. And every word on that page is fair game, so only write what you can defend for ten minutes.
[table Project,Shows,Good for;VaR and backtest,"stats, Python, judgement",risk;Option pricer with Monte Carlo check,"maths, testing",research and trading;Market-making simulator,"probability, games",trading;Limit order book in C++,"systems, speed",developer]
**Two finished projects beat ten half-done ones.**
>> Do two proper projects and finish them. Put the code online with a short explanation: the question, what you did, what you found, what's wrong with it. That last part matters. A page called limitations tells people more about you than the chart does.
[]
**"Why us?"** One fact about them you can't say about a competitor
**"Why this role?"** A moment you did something like it and enjoyed it
**Track everything:** firm, role, date, stage, next step
>> For motivation questions, be specific. If your answer still works with a rival's name in it, rewrite it. And keep a simple tracker, because by November you'll have fifteen applications at five different stages.
worked: Turn "society treasurer" into evidence: "Managed a £4,200 budget for a 120-member society, moved it from paper to a spreadsheet with monthly checks, and found £310 of duplicate payments." Numbers, action, result, and it says "risk" without using the word. Only ever use your own true numbers.
trap: Listing every module and every software package. If you write "C++", expect a C++ question.
? You start a three-year degree in autumn 2026. When would you typically apply for a penultimate-year summer internship? || Summer 2027, after exams ;; *From about August to November 2027 ;; Spring 2028 ;; Autumn 2028 || You'd apply early in second year for summer 2028. Many places go before Christmas.
? Which CV line is strongest? || Interested in finance and coding ;; Used Python and pandas ;; *Tested 3 volatility models on 10 years of data; EWMA cut breaches from 9 to 4 ;; Hard-working team player || Action, method, result.
link: UK spring week and insight programme dates (Trackr) | https://the-trackr.com/blog/spring-week-timeline-2027-when-uk-finance-firms-open-applications/

# onlinetests | interview | 6 | Online tests | 12 | all
why: This is the biggest filter in the process, and the most trainable one.
[table Test,Typical format,Train with;Arithmetic,short and very fast,Daily trainer: sprint;Sequences,find the next number,Daily trainer: sequences;Probability,10 to 30 minutes,Timed problem bank;Coding,1 to 3 tasks,Code lab;Numerical reasoning,tables and charts,Daily trainer: percentages]
>> Here are the tests you'll meet. Trading firms lean on arithmetic, sequences and probability. Research and developer roles lean on coding. Banks often use numerical reasoning, situational judgement, or both. Read your invitation carefully, and train for the test you've actually been given.
[]
**Optiver's arithmetic test, as candidates report it**
80 questions, 8 minutes, no calculator, marks off for wrong answers
That's **6 seconds each**. Optiver doesn't publish the scoring.
>> The most famous one is reported as eighty questions in eight minutes. That's six seconds each, with marks taken off for mistakes. The firm doesn't publish how it's scored, so treat the details as reported, not official. You can take a version of it in this app.
[]
**Sequences: check in this order**
1. Differences  2. Ratios  3. Differences of differences
4. Two sequences woven together  5. Squares, cubes, primes  6. Add the previous two
>> For sequences, always check in the same order. Differences first, then ratios, then the differences of the differences. If it jumps about, it's probably two sequences woven together. Having a fixed routine saves you from staring.
[flow Practise untimed > 95% right > Add the clock > Full mock > Rest the day before]
>> And train in this order. Get accurate, then get fast, then do full mocks in one sitting. Fifteen minutes a day for six weeks beats a weekend of cramming. And do the real test early in the day, somewhere quiet, on a proper keyboard with a charger plugged in.
worked: 3, 8, 6, 14, 12, 26, ? The jumps are $+5, -2, +8, -2, +14$. The $-2$ repeats, so it's a rule in two parts: double and add 2 ($3 \to 8$, $6 \to 14$, $12 \to 26$), then subtract 2. Next: $26 - 2 = 24$.
trap: Guessing when wrong answers cost marks. If you can rule out half of the options, a guess can still pay. Otherwise skip it.
? What comes next: 2, 6, 12, 20, 30, ? || = 42 || Differences 4, 6, 8, 10, 12. Also $n(n+1)$.
? What comes next: 5, 10, 7, 14, 11, 22, ? || = 19 || Double, then subtract 3.
? A test gives +1 for right and −1 for wrong, with 4 options. You can rule out 2. What is the expected value of guessing? || = 0 || $\frac12 - \frac12$. No gain. Move on unless you lean towards one.

# videointerview | interview | 6 | Video interviews | 14 | all
why: You talk to a camera, on a timer, with no one reacting. It feels strange to everybody, and practice removes nearly all of it.
[]
**What to expect**
Hirevue says most have 5 to 8 questions and take 20 to 30 minutes
Your invitation says how long you get, and whether you can re-record
>> In a recorded interview a question appears, you get a moment to think, and then it records you. Hirevue, the best known provider, says most have five to eight questions and take twenty to thirty minutes. Rules on retakes differ, so read the invitation and assume you'll get one go.
[bars Situation:0.15,Task:0.1,Action:0.55,Result:0.2]
**STAR**, with the time where it belongs
More than half your answer is **what you did**. Say "I", not "we".
>> For questions about your experience, use STAR. Situation, task, action, result. Most people spend a minute setting the scene and ten seconds on what they did. Flip that. More than half your time belongs to the action, and say I, not we.
[flow Point > Reason > Example > Point again]
**For opinions and "explain this" questions**
Answer in the first sentence. Then back it up.
>> For everything else, answer first. If they ask why you want to work in risk, your first sentence is the reason. Then an example that proves it. Then stop. Two clear minutes beat three wandering ones.
[]
**Prepare 6 stories, use them for everything**
A hard problem you solved · a mistake you owned · a disagreement
Something you taught yourself · working under pressure · leading something
**Setup:** camera at eye level, light in front, notes as 3 bullet points
>> You don't need fifty answers. You need about six true stories that you know well, each of which can answer several questions. Put the camera at eye level with a light in front of you. Look at the lens, not at yourself. Keep three bullet points nearby, never a script, because people can hear reading.
worked: "Tell me about a mistake." Situation, one line: a coursework model gave great results. Action: you noticed the results were too good, found that you'd used future data, told your group before the deadline, fixed it and added a check. Result: a weaker number that was true, and a habit you still have. Mistake owned, fixed and learned from.
trap: Memorising answers word for word. If you lose one line, you lose the lot. Memorise the bullet points.
? In a 2-minute STAR answer, about how many seconds should go on the action? || = 65 ~8 || More than half. Between 57 and 73 seconds counts.
? What should your first sentence be when asked "Why risk?" || Some background on you ;; *Your actual reason ;; A thank you ;; A definition of risk || Answer first, evidence second.
link: Hirevue: candidate FAQ | https://www.hirevue.com/candidates/faq

# liveproblems | interview | 6 | Solving problems out loud | 15 | all
why: In a live round they aren't checking whether you know the answer. They're finding out what it's like to solve something with you.
[flow Repeat it back > Ask > Small case > Plan > Solve > Check]
>> Here's your routine for any live problem. Say it back in your own words. Ask about anything unclear. Try a small case. Say your plan before you start. Solve it. Then check the answer makes sense. Practise until you do it without thinking, because it'll carry you when you're nervous.
[table Stuck? Say this,Why it works;"Let me try it with 2 instead of 10",small cases show patterns;"By symmetry, these should be equal",halves the work;"What if I work backwards?",good for games and options;"Can I count the opposite?",at-least-one questions;"I'm going to guess, then test it",shows judgement]
>> Everyone gets stuck. Strong candidates get unstuck out loud. Here are five sentences to have ready. Small cases, symmetry, working backwards, counting the opposite, and guess then test. Saying one of these also buys you thirty seconds.
[]
**Hints are part of it.** Take them, use them, say what changed.
Citadel tells candidates: if you get stuck, say so, ask questions and take hints.
Jane Street lists "correct your mistakes" and "ask why" as advice.
>> Taking a hint isn't losing. Citadel's own guide tells candidates to say when they're stuck and to take hints. Jane Street's advice is to correct your mistakes and ask why. What they don't want is someone who ignores a hint, or argues with it for five minutes.
[]
**In a shared coding pad**
Write the function name and an example first
Talk about cost before you optimise
Test by reading your code line by line with real numbers
>> In a shared editor, write the function name and one example first, so you both agree on the question. Get something simple working. Then improve it. And test by walking through with real numbers, out loud, rather than saying it looks right.
worked: "What's the angle between clock hands at 3:15?" Out loud: "The minute hand is at 90 degrees. The trap is that the hour hand has moved past 3. It moves 30 degrees an hour, so a quarter of that is 7.5. So the angle is 7.5 degrees. Check: small and not zero, which fits the picture."
trap: Going silent, then giving a wrong answer with total confidence. Say how sure you are.
? What is the angle between clock hands at 9:30, in degrees? || = 105 || Hour hand: $285°$. Minute hand: $180°$.
? The interviewer says "are you sure about that step?" What's the best reply? || Yes, I'm sure ;; Sorry, I'll start over ;; *Let me re-check that step out loud ;; What do you think? || Sometimes you're right and they're testing you. Checking works in both cases.
link: Jane Street: how trading interviews work, with a mock interview video | https://janestreet.com/trading-interviews
link: Citadel: the quantitative research interview process | https://www.citadel.com/careers/career-perspectives/our-quantitative-research-interview-process/

# centres | interview | 6 | Assessment centres and final rounds | 16 | all
why: A full day, several exercises, several assessors. You don't have to win every one. You have to be someone they'd like on the desk.
[table Exercise,What they look for;Group task,do you make the group better?;Case study,can you find what matters and decide?;Presentation,can you explain it simply?;Trading game,do you update and size sensibly?;Technical interview,do you reason out loud?;Conversation with a senior,would I trust you?]
>> A final day mixes several of these. Banks lean on group tasks, cases and presentations. Trading firms lean on games and back to back problem solving. You're scored separately on each one, so a bad half hour doesn't end your day. Let it go, and start the next one fresh.
[]
**In the group task, be the person who:**
starts the clock and suggests a structure
brings in the quiet one: "What do you think about the second option?"
sums up: "So we agree on A, and we're split on B"
changes their mind when shown a good reason
>> In the group task nobody wins by talking most. The assessors are listening for the person who makes the group work better. Watch the time. Invite the quiet person in. Sum up where you've got to. And if someone makes a good point against you, say so. That scores higher than winning the argument.
[flow Read the question first > Find 3 key facts > Decide > Risks > Next step]
**Case study: 20 minutes, one page**
Start with your recommendation. Give 3 reasons. Name the main risk.
>> For a case study, read the question before the data. Usually only three facts really matter, and there's a deliberate distraction. Start your answer with the recommendation, give your reasons, admit the biggest risk, and say what you'd do next. Finish on time, even if it's rough.
[]
**Have 3 questions ready that show you've thought**
"What does a good first six months look like here?"
"When did risk last change a decision on the desk?"
"What do new joiners find hardest?"
>> And have proper questions ready. Good ones ask about real work. The answers also tell you whether you want the job, which is what the day is for on your side of the table.
worked: Case: a desk wants its limit raised from £2m to £3m after a great quarter. Key facts: 9 VaR breaches in 250 days, profits came from two days, volatility is rising. Recommendation: not yet. Reasons: amber zone, results aren't steady, and the timing is poor. Offer: fix the model, review in 6 weeks, and allow a short-term £2.2m limit with daily reporting. It says no, and gives them a way to get to yes.
trap: Treating the other candidates as rivals. Most firms can take several of you or none of you.
? In a group task, two people disagree and time is short. What is the best move? || Pick the louder one ;; *Sum up both, suggest a quick test, and propose a decision ;; Stay out of it ;; Ask the assessor || It moves the group on and respects both sides.
? Where does your recommendation go in a one-page case answer? || At the end ;; *At the start ;; In the middle ;; Only if they ask || Senior people may only read the first line.
`);
