/* Fourteen more lessons, covering topics that classic interview preparation books expect and the first versions left out.
   Every explanation, example and question is original. Numeric answers are recomputed in tests/checks3.py. */
addLessons(String.raw`
# logic | maths | 1 | Logic puzzles: work backwards, weigh information | 13 | all | reasoning
why: Interviewers use logic puzzles to watch how you organise a mess. Two habits solve most of them: start from the end, and count what each step can tell you.
[flow Shrink it > Solve the tiny case > Add one more > Spot the rule]
>> When a puzzle feels impossible, make it smaller. Five players becomes one, then two, then three. Solve the tiny case completely, then ask what changes when one more person joins. The pattern usually shows up by the third case.
[]
**Work backwards.** Two players take 1 to 4 counters in turn. Whoever takes the last one wins.
5 left on your turn: **you lose**. Whatever you take, they finish.
So leave your opponent on 5, 10, 15, 20, ...
>> Here's the backwards habit in action. If there are five counters and it's your turn, you lose, because whatever you take, the other player can finish. So your aim is to hand over five. And to be sure of that, hand over ten, and fifteen. The end of the game decides every earlier move.
[]
**How much can one weighing tell you?**
A balance has 3 results: left heavy, right heavy, level
$k$ weighings separate at most $3^k$ cases
>> Information is the other habit. A yes or no question splits the possibilities into two groups. A balance splits them into three. So with k weighings you can never tell apart more than three to the power k cases. Count the cases first and you know the best anyone could do.
[table Clue,What it really tells you;"I can't tell","Every case where they could tell is gone";"Now I can tell","Their view has shrunk to one case";Nobody moves,"Silence is information too"]
>> The last type is about what people know. If a clever person says they can't work it out, cross off every case where they could have. That single sentence changes what everyone else knows. Do it slowly, one statement at a time.
worked: Nine parcels look the same, but one is heavier. You have a balance. There are 9 cases and each weighing splits into 3, so 2 weighings could be enough, since $3^2 = 9$. Now show that they are. Weigh 3 against 3. The heavy group is the one that drops, or the three left out if it's level. Then weigh 1 against 1 from that group in the same way. Two weighings, and you've proved nobody can do better.
trap: Guessing a clever trick before writing down the cases. A small table of possibilities beats inspiration, and it gives the interviewer something to follow.
? You take 1 to 4 counters in turn and the last counter wins. There are 23 counters and it's your move. How many do you take? || = 3 || Leave a multiple of 5: 20.
? One of 27 coins is heavier. What's the fewest weighings on a balance that always finds it? || = 3 || $3^3 = 27$ cases.
? A friend picks a whole number from 1 to 200. How many yes or no questions guarantee that you find it? || = 8 || $2^7 = 128$ is too few and $2^8 = 256$ is enough.

# modular | maths | 1 | Remainders: the clock trick | 12 | all | logic
why: Remainders turn huge numbers into tiny ones. They crack "what's the last digit", "who wins" and "can this ever happen" questions in seconds.
[table Number,Divided by 7 leaves;15,1;16,2;15 + 16 = 31,1 + 2 = 3;15 × 16 = 240,1 × 2 = 2]
>> Think of a clock. Only the remainder matters. Fifteen leaves one when you divide by seven, and sixteen leaves two. Their sum leaves three and their product leaves two. So you can add and multiply remainders and never touch the big numbers.
[]
**Last digit of $3^{50}$?** Only the remainder after dividing by 10 matters
$3, 9, 7, 1, 3, 9, 7, 1, \dots$ repeats every 4
$50 = 4\times12 + 2$, so it's the second: **9**
>> Powers always fall into a loop. The last digits of the powers of three go three, nine, seven, one, and then round again. Fifty is two more than a multiple of four, so we land on the second one, which is nine.
[]
**Why adding digits tests for 9**
$10 \equiv 1 \pmod 9$, so $10^k \equiv 1$
$572 = 5(100)+7(10)+2 \equiv 5+7+2 = 14 \equiv 5$
>> Ten leaves one when divided by nine. So does a hundred, and a thousand. That's why a number and the sum of its digits always leave the same remainder. It's a lovely check on arithmetic: if the digits disagree, you've slipped.
[]
**Something that never changes**
Each move turns 2 red counters into 1 blue, or 1 blue into 2 red
Red + 2 × blue stays the same for ever
So its remainder can prove that a target is out of reach
>> In puzzles with repeated moves, hunt for a quantity that never changes, or whose remainder never changes. If the start and the target have different remainders, the answer is no, and you've proved it in one line.
worked: Is $47 \times 83 = 3{,}891$? Check with nines. $47 \to 4+7 = 11 \to 2$ and $83 \to 11 \to 2$, so the product should leave $4$. But $3+8+9+1 = 21 \to 3$. They disagree, so it's wrong. The right answer is 3,901, and $3+9+0+1 = 13 \to 4$. This catches most slips, though not swapped digits, since those keep the same sum.
trap: Dividing remainders. You can add, subtract and multiply them freely, but dividing isn't always allowed. $6 \equiv 2 \pmod 4$, yet halving gives 3 and 1, which don't match.
? What's the last digit of $2^{30}$? || = 4 || The loop is 2, 4, 8, 6, and $30 = 4\times7+2$.
? What remainder does $1{,}234{,}567$ leave when you divide it by 9? || = 1 || The digits add to 28, and 28 leaves 1.
? Today is Tuesday. Which day is it in 100 days? || Wednesday ;; *Thursday ;; Friday ;; Monday || $100 = 98+2$, so two days on.

# proofs | maths | 1 | Proving it: induction and contradiction | 13 | trade research | modular
why: "Are you sure?" is the most common follow-up in a quant interview. Two proof methods answer it.
[flow Prove the first case > Assume case n > Show case n + 1 follows > Every case is true]
>> Induction is a row of dominoes. Knock over the first one. Then show that any domino knocks over the next. After that, they all fall, however long the row is.
[]
**Claim:** $1 + 3 + 5 + \dots + (2n-1) = n^2$
First: $1 = 1^2$ ✓
Assume it's true for $n$. Add the next odd number: $n^2 + (2n+1) = (n+1)^2$ ✓
>> The sum of the first n odd numbers is n squared. It's true for one. If it's true for n, add the next odd number, which is two n plus one. That gives n plus one, all squared. So it's true for the next case, and the next, for ever.
[]
**Contradiction:** suppose the opposite, and break something
Claim: there's no largest even number
Suppose $N$ is the largest. But $N+2$ is even and bigger. ✗
>> Contradiction works the other way. Pretend that the claim is false, and follow the logic until something impossible happens. Suppose there's a largest even number. Add two. It's even, and bigger. That's impossible, so there wasn't a largest one after all.
[table You're asked,Reach for;"True for every n?",Induction;"Show that it can't happen",Contradiction or a quantity that never changes;"Show that there must be one",Pigeonholes: more things than boxes;"Is it always the best?","Assume something better exists, then break it"]
>> Here's how to choose. Every n suggests induction. Can't happen suggests contradiction. There must be one suggests pigeonholes. You don't need formal language in an interview. Clear steps are enough.
worked: Draw $n$ straight lines on paper, no two parallel and no three through one point. How many regions? Small cases: 1, 2, 4, 7, 11 for $n = 0$ to $4$. A new line number $n$ crosses the $n-1$ earlier ones, so it passes through $n$ regions and cuts each in two, adding $n$. So the count is $1 + (1+2+\dots+n) = 1 + \frac{n(n+1)}{2}$. For $n = 4$ that gives 11, which matches.
trap: Checking five cases and calling it proof. Patterns can break. Points joined on a circle give 1, 2, 4, 8, 16 regions, and then 31.
? Ten lines, no two parallel and no three through one point. How many regions do they make? || = 56 || $1 + 55$.
? What's the sum of the first 20 odd numbers? || = 400 || $20^2$.
? To prove that something can never happen, what's usually the best start? || Test a thousand cases ;; *Suppose that it does happen, and find something impossible ;; Prove the first case ;; Draw it || That's proof by contradiction.

# odes | maths | 1 | Differential equations: when change depends on where you are | 14 | trade research | multivar
why: Interest, decay, mean reversion and option prices are all described by equations about change. Two patterns cover most interview questions.
[plot time > later | *grows, dy/dt = 0.3y: 1 1.35 1.82 2.46 3.32 4.48 | decays, dy/dt = -0.5y: 4 2.43 1.47 0.89 0.54 0.33]
$\dfrac{dy}{dt} = ky \;\Rightarrow\; y = y_0 e^{kt}$
>> A differential equation tells you how fast something changes, given where it is now. The simplest says the speed is proportional to the size. The answer is always an exponential. Positive k grows, like money earning interest. Negative k decays.
[]
**Separate and integrate:** $\dfrac{dy}{dx} = 2xy$
$\dfrac{dy}{y} = 2x\,dx \;\Rightarrow\; \ln y = x^2 + c \;\Rightarrow\; y = A e^{x^2}$
>> Pattern one is separation. Get every y on one side and every x on the other, then integrate both sides. The constant becomes a multiplier once you take the exponential, and the starting value tells you what it is.
[]
**Pulled towards a level:** $\dfrac{dy}{dt} = a(b - y)$
$y = b + (y_0 - b)e^{-at}$
Half the gap closes every $\dfrac{\ln 2}{a}$
>> Pattern two is a pull towards a level b. The further away you are, the harder the pull. The gap shrinks exponentially, and it halves every log two over a. This is the heart of mean reversion, for volatility and for interest rates.
[]
**Second order:** $y'' - 5y' + 6y = 0$
Try $y = e^{rx}$: $\;r^2 - 5r + 6 = 0$, so $r = 2, 3$
$y = Ae^{2x} + Be^{3x}$
>> When the second derivative appears, try an exponential. The calculus turns into a quadratic. Each root gives one solution, and you add them. If the roots are complex, you get sines and cosines instead.
worked: A cup of tea at 80 degrees sits in a 20 degree room. After 10 minutes it's 50. When is it 35? The gap started at 60 and it's now 30, so it halves every 10 minutes. At 35 degrees the gap is 15, which is two halvings. So 20 minutes. You didn't need the formula, only the fact that the gap shrinks exponentially.
trap: Forgetting the constant when you integrate, or adding it at the very end. It belongs there as soon as you integrate, before you take the exponential.
? $\frac{dy}{dt} = -0.5y$ with $y(0) = 8$. What's $y(2)$? || = 2.943 ~0.01 || $8e^{-1}$.
? A rate is pulled towards 4% with $a = 0.5$ a year. It's at 6% now, with no randomness. Where is it in 2 years, in %? || = 4.736 ~0.01 || $4 + 2e^{-1}$.
? $y'' - 7y' + 12y = 0$. What's the larger root $r$? || = 4 || $(r-3)(r-4) = 0$.

# branching | prob | 2 | Problems that contain themselves | 13 | all | stopping
why: Families that die out, games that restart, a fair result from an unfair coin. In all of them, a smaller copy of the problem sits inside the problem.
[flow Take one step > Spot the same problem again > Write one equation > Solve it]
>> Some problems repeat themselves. After one step, you're either finished or facing exactly the same question again. So give the answer a name, write one equation where that name appears on both sides, and solve it.
[]
**Two players take turns to roll. First 6 wins.**
$p = \frac16 + \left(\frac56\right)^2 p$
$p = \dfrac{1/6}{1 - 25/36} = \dfrac{6}{11}$
>> Let p be the chance that the first player wins. They win at once with probability a sixth. Otherwise both players must miss, and then we're back at the start. Solve that and the first player wins six times in eleven.
[]
**Will a family die out?** Each member leaves 0, 1 or 2 children with chances ¼, ¼, ½
$q = \frac14 + \frac14 q + \frac12 q^2$
$2q^2 - 3q + 1 = 0$, so $q = \frac12$ or $1$
**Take the smaller root: ½**
>> Now a family tree. Let q be the chance that the whole line dies out. If someone has two children, both of their lines must die out, which is q squared. That gives a quadratic with two roots. One is always a root. If the average number of children is above one, the smaller root is the right answer.
[]
**A fair result from a biased coin**
Flip twice. HT: call it heads. TH: call it tails. Otherwise start again.
$P(HT) = p(1-p) = P(TH)$
>> One more. Someone hands you a coin that you don't trust. Flip it twice. Heads then tails is exactly as likely as tails then heads, whatever the bias. So use those two, and throw the other pairs away. You've made a fair coin from an unfair one.
worked: A cell splits into two with chance 0.6 and dies with chance 0.4. Will the line survive for ever? The average number of offspring is 1.2, above 1, so it might. $q = 0.4 + 0.6q^2$ gives $0.6q^2 - q + 0.4 = 0$, so $q = 1$ or $q = \frac23$. The chance it dies out is $\frac23$, so it lasts for ever with chance $\frac13$. If the average were 1 or less, it would die out for certain.
trap: Always answering 1 because it solves the equation. It always does. Check the average number of children first.
? Two players take turns to flip a fair coin. The first to get heads wins. What's the chance that the player who starts wins? || = 2/3 || $p = \frac12 + \frac14p$.
? Each member leaves 2 children with chance 0.75, otherwise none. What's the chance that the line dies out? || = 1/3 || $q = 0.25 + 0.75q^2$ has roots $\frac13$ and 1.
? A coin lands heads 80% of the time. With the two-flip method, how many flips do you need on average for one fair result? || = 6.25 || Each pair works with chance $2(0.8)(0.2) = 0.32$, and $2/0.32 = 6.25$.

# mgf | prob | 2 | Moments, and one function that holds them all | 13 | trade research | joint
why: "What's the fourth moment of a normal?" and "what's the mean of $e^X$?" come up a lot, because every option price rests on them.
[]
**Moments:** $E[X],\; E[X^2],\; E[X^3],\; E[X^4], \dots$
1st: centre · 2nd: spread · 3rd: lopsidedness · 4th: fat tails
>> Moments are averages of powers. The first is the centre and the second gives you the spread. The third shows whether one side is longer, and the fourth tells you how heavy the tails are. Risk people care a great deal about the last one.
[]
**One function holds them all:** $M(t) = E[e^{tX}]$
Differentiate $n$ times, set $t = 0$, and out comes $E[X^n]$
>> The moment generating function packs every moment into one formula. Expand e to the t X as a series and each power of X appears. Differentiate once and put t equal to zero, and you get the mean. Differentiate twice and you get the average square.
[normal 0 1 -1 1]
Standard normal: $M(t) = e^{t^2/2}$
$E[Z^2] = 1,\quad E[Z^4] = 3,\quad E[Z^6] = 15$, odd ones are 0
>> For a standard normal it's e to the t squared over two. The odd moments are zero, because the curve is symmetric. The even ones are one, then one times three, then one times three times five. A fourth moment of three is the benchmark that people compare fat tails with.
[]
**The one to know by heart:** if $X \sim N(\mu, \sigma^2)$ then
$E[e^X] = e^{\mu + \sigma^2/2}$
>> And put t equal to one for a general normal. The average of e to the X is e to the mu plus half sigma squared. The extra half sigma squared is why the average share price grows faster than the typical share price. It's all over option pricing.
worked: A share's log return over a year is normal with mean 5% and standard deviation 20%. The median growth is $e^{0.05} = 1.051$. The average growth is $e^{0.05 + 0.02} = e^{0.07} = 1.073$. A few very good years pull the average up. If someone asks "what return should I expect?", ask whether they mean average or typical.
trap: Saying $E[e^X] = e^{E[X]}$. The exponential curves upwards, so the average is always larger (Jensen's inequality).
? $Z$ is standard normal. What's $E[Z^4]$? || = 3 || $1\times3$.
? $X$ is normal with mean 0 and variance 0.36. What's $E[e^X]$? || = 1.197 ~0.003 || $e^{0.18}$.
? $X$ is normal with mean 0 and standard deviation 2. What's $E[X^4]$? || = 48 || $3\sigma^4 = 3\times16$.

# reflection | prob | 2 | The mirror trick for random walks | 14 | trade research | branching
why: "What's the chance that it never drops below zero?" sounds hopeless until you flip the path in a mirror.
[walk 5]
Every up-down path is equally likely, so **count paths**
>> A fair random walk of n steps has two to the n equally likely paths. So probability is only counting. The hard part is counting paths that touch a certain level on the way, and there's a beautiful trick for that.
[]
**The mirror:** a path hits the line, then ends at some point
Flip everything after the first touch
Paths that touch the line and end **below** it match paths that end **above** it, one for one
>> Take a path that touches a line. From the first touch onwards, flip it in a mirror. A path that finished below the line now finishes the same distance above it. Every touching path has exactly one partner, so counting the touching paths becomes counting endpoints. And endpoints are easy.
[]
**Highest point of a walk**
$P(\text{reach } a \text{ by step } n) = P(S_n \ge a) + P(S_n > a)$
For large $n$: about $2 \times P(S_n > a)$
>> So the chance that a walk ever reaches level a is the chance that it finishes at or above a, plus the chance that it finishes strictly above. Roughly double. Traders use exactly this for a barrier: touching a level is about twice as likely as finishing beyond it.
[]
**Never below zero, and back at zero after $2n$ steps**
$\dfrac{1}{n+1}\dbinom{2n}{n}$ paths: 1, 2, 5, 14, 42, ...
>> And if the walk must return to zero without ever going below, the counts are one, two, five, fourteen, forty two. These are the Catalan numbers. They also count balanced brackets and lots of queue puzzles, so it's worth knowing the first five.
worked: You flip a fair coin 10 times, winning or losing £1 each time. What's the chance that you're ever £4 up? Endings are even numbers. $P(S\ge4)$ needs at least 7 heads: $(120+45+10+1)/1024 = 176/1024$. $P(S>4)$ needs at least 8 heads: $56/1024$. Total $232/1024 = 22.7\%$. You finish at £4 or more only 17.2% of the time, so plenty of players were £4 up and gave it back.
trap: Doubling $P(S_n \ge a)$ exactly. Paths that end precisely on the line are their own case. Count them once.
? 6 fair £1 flips. In how many of the 64 paths do you finish level without ever being below zero? || = 5 || Catalan number with $n = 3$: $\frac14\binom63$.
? After 4 fair £1 flips, what's the chance that you were £2 up at some point? || = 3/8 || $P(S\ge2) = 5/16$ and $P(S>2) = 1/16$.
? A share follows a driftless Brownian motion. The chance that it finishes above a level is 12%. About what's the chance that it touches the level first, in %? || = 24 || Double it.

# brownian | markets | 4 | Brownian motion: the continuous coin toss | 14 | risk trade research | blackscholes
why: Every pricing model starts from this one object. Interviewers check whether you can calculate with it, or only say its name.
[walk 5]
**$W_0 = 0$** · independent steps · $W_t - W_s \sim N(0,\, t-s)$ · no jumps
>> Brownian motion is what a coin-flip walk becomes when the steps are tiny and very frequent. It starts at zero. What it does next doesn't depend on the past. Over any gap in time, the change is normal, with a variance equal to the length of the gap. And it never jumps.
[]
**Spread grows with the square root of time**
$W_4 \sim N(0,4)$: standard deviation 2
$W_{100}$: standard deviation 10
>> Variance grows in line with time, so the standard deviation grows with the square root. Four times as long means twice the spread. That's the rule behind scaling a one-day risk number up to ten days.
[]
**Two times on one path**
$\text{Cov}(W_s, W_t) = \min(s, t)$
$W_2$ and $W_8$: covariance 2, correlation $\dfrac{2}{\sqrt{2\times8}} = 0.5$
>> Two points on the same path share a history. They have in common everything up to the earlier time. So the covariance is just the smaller of the two times. To see it, write the later value as the earlier value plus an independent step.
[]
**Hitting times.** Start at 0, stop at $+a$ or $-b$
$P(\text{hit } +a) = \dfrac{b}{a+b}$, average time $= ab$
>> And the walk results carry straight over. The chance of hitting plus a before minus b is b over a plus b, and the average time is a times b. The proof uses two fair games: the path itself, and the path squared minus time. A fair game stays fair when you stop it sensibly.
worked: What's $P(W_1 > 0 \text{ and } W_2 > 0)$? Both $W_1$ and the next step $D = W_2 - W_1$ are standard normal and independent, so the point $(W_1, D)$ is equally likely to be at any angle. We need $W_1 > 0$ and $D > -W_1$. That's the wedge from $-45°$ to $90°$, which is $135°$ of $360°$. The answer is $\frac38$. Independent steps would have given $\frac14$. A shared history makes agreement more likely.
trap: Treating $W_1$ and $W_2$ as independent. The **steps** are independent. The **values** aren't.
? What's the covariance of $W_3$ and $W_7$? || = 3 || The smaller time.
? What's the variance of $W_1 + W_2$? || = 5 || $1 + 2 + 2\times1$.
? A Brownian motion starts at 0. What's the chance that it hits $+3$ before $-1$? || = 1/4 || $b/(a+b) = 1/4$.

# ito | markets | 4 | Itô's lemma without fear | 15 | risk trade research | brownian
why: It's the chain rule for random paths, with one extra term. That term is where option value comes from.
[]
**Ordinary chain rule:** $df = f'(x)\,dx$
**Random path:** $df = f'(W)\,dW + \frac12 f''(W)\,dt$
>> With smooth paths, tiny steps squared are too small to matter. With Brownian motion they do matter. A step over a small time dt has size about the square root of dt, so its square is about dt. That's why there's one extra term, half the second derivative times dt.
[]
**Rules of thumb**
$dW\,dW = dt \qquad dW\,dt = 0 \qquad dt\,dt = 0$
>> Three small rules do all the work. d W times d W is d t. Everything smaller vanishes. Write the Taylor series to second order, apply the rules, and Itô's lemma falls out. You never need to memorise it.
[]
**Try it:** $f = W^2$, so $f' = 2W$, $f'' = 2$
$d(W^2) = 2W\,dW + dt$
So $W_t^2 - t$ has no drift: it's a fair game
>> Take W squared. The first term has no drift. The extra term adds dt every instant, so on average W squared grows at rate one, which matches its variance. Subtract t and the drift is gone. That's how you test for a martingale: use Itô and check that the dt part is zero.
[]
**A share:** $dS = \mu S\,dt + \sigma S\,dW$. Let $f = \ln S$
$d(\ln S) = \left(\mu - \frac12\sigma^2\right)dt + \sigma\,dW$
>> Now the famous one. For a share, take the log. The second derivative of log S is minus one over S squared, so the correction is minus half sigma squared. The typical share grows at mu minus half sigma squared, even though the average grows at mu. Volatility eats into compound growth.
worked: Is $W_t^3$ a fair game? $f' = 3W^2$ and $f'' = 6W$, so $d(W^3) = 3W^2\,dW + 3W\,dt$. The dt part isn't zero, so no, even though $E[W_t^3] = 0$. To fix it, find something to subtract: $W_t^3 - 3tW_t$ has $d = 3W^2dW + 3W\,dt - 3W\,dt - 3t\,dW$, and the dt parts cancel. So $W_t^3 - 3tW_t$ is a martingale.
trap: "The mean is constant, so it's a martingale." The mean of $W^3$ is always 0, but from today's value it's expected to drift.
? For $f = W^2$, what's the coefficient of $dt$ in $df$? || = 1 || $\frac12\times2$.
? A share has $\mu = 8\%$ and $\sigma = 30\%$ a year. What's the drift of its log, in % a year? || = 3.5 || $8 - \frac12\times9$.
? For $f = e^{W}$, the $dt$ part of $df$ is a number times $e^W$. What's the number? || = 0.5 || $\frac12 f'' = \frac12e^W$.

# american | markets | 4 | American options: when to exercise early | 13 | risk trade research | spreads
why: "Would you ever exercise an American call early?" is close to a guaranteed question in an options interview. The reasons matter more than the answer.
[payoff +C100@0]
Holding a call: you keep the choice, and you pay the strike **later**
>> An American option can be exercised on any day. So when should you? Start with a call on a share that pays no dividends. If you exercise, you pay the strike now and you give up the choice. If you wait, your cash earns interest, and you're protected if the share falls.
[]
**Call, no dividends: never early**
Exercise now: $S - K$
Worth alive: at least $S - Ke^{-rT} > S - K$
**If you want out, sell it.**
>> The proof takes one line. A live call is always worth at least the share minus the discounted strike, and that's more than the share minus the strike. So selling the option beats exercising it. The early exercise right is worth nothing, and the American call costs the same as the European one.
[]
**Put: sometimes yes**
Share collapses to £1, strike £50
Exercise: £49 now, and it earns interest
Wait: at most £1 more to gain, and £49 arrives later
>> Puts are different, because exercising brings cash in. If the share has collapsed, there's almost nothing left to gain by waiting, and interest is slipping away. So deep in the money puts are worth exercising early, and an American put is worth more than a European one.
[table What makes you exercise early?,Call,Put;High interest rates,No,Yes;A big dividend coming,"Yes, just before it",No;High volatility,"No, the choice is valuable","No, the choice is valuable"]
>> Here's the summary. Dividends tempt call holders to exercise just before the payment. High rates tempt put holders. High volatility makes everyone wait, because the choice itself is worth more.
worked: A call has strike £90 and one day left. The share is £100 and pays a £3 dividend tomorrow, which will drop the price by about £3. Exercise today: $100 - 90 = £10$ and you collect the dividend on the share. Wait: tomorrow the share is about £97 and the call is worth about £7. So exercise today. Without the dividend you'd wait, or sell. Compare the dividend with the interest on the strike plus the value of the choice you give up.
trap: Saying "exercise when it's profitable". In the money isn't a reason. The comparison is with **selling** the option, not with letting it expire.
? A share pays no dividends. An American call costs £4.20. What does the matching European call cost, in pounds? || = 4.20 || The right to exercise early is worth nothing here.
? A share is £120, a call has strike £100, rates are 5% and one year is left. No dividends. What's the least that the call can be worth, in pounds? || = 24.88 ~0.05 || $120 - 100e^{-0.05}$.
? Which change makes early exercise of a put more attractive? || Lower interest rates ;; *Higher interest rates ;; Higher volatility ;; More time left || The cash from the strike earns more.

# ratemodels | markets | 4 | How interest rates move: Vasicek and friends | 13 | risk research | swaps
why: Rates can't wander off like shares. They get pulled back. The standard models are three short equations, and risk teams talk about them all the time.
[plot years > 5 | *start 1%: 1 1.97 2.69 3.23 3.62 3.91 | normal 4.75%: 4.75 4.75 4.75 4.75 4.75 4.75 | start 8%: 8 7.16 6.53 6.07 5.73 5.48]
$dr = a(b - r)\,dt + \sigma\,dW$
>> Shares can drift anywhere. Interest rates tend to come back to a normal level. The Vasicek model says that in one line. The pull is a times the distance from the normal level b, plus some noise. High rates tend to fall and low rates tend to rise.
[]
**Expected rate:** $E[r_t] = b + (r_0 - b)e^{-at}$
**Half-life of a gap:** $\dfrac{\ln 2}{a}$
**Long-run spread:** $\dfrac{\sigma}{\sqrt{2a}}$
>> Three results are worth knowing. The expected gap shrinks exponentially. The time to close half of it is log two over a. And in the long run the rate settles into a band whose width depends on the fight between noise, sigma, and pull, a.
[table Model,Equation,Point;Vasicek,dr = a(b - r)dt + σ dW,"Pulled back, can go negative";CIR,dr = a(b - r)dt + σ√r dW,Noise shrinks near zero;Ho-Lee,dr = θ(t)dt + σ dW,Fits today's curve but no pull;Hull-White,dr = a(b(t) - r)dt + σ dW,Pull and fits today's curve]
>> Four names come up. Vasicek is the simplest, and it allows negative rates. CIR multiplies the noise by the square root of the rate, so noise fades as rates approach zero. Ho-Lee matches today's curve but has no pull. Hull-White does both, which is why banks use it.
[]
**Two kinds of model**
Describe rates with a few fixed numbers: may not match today's prices
Take today's curve as given: matches prices, then models the changes
>> There's a deeper choice underneath. The first two models produce their own yield curve, which may disagree with the market. The other two start from today's curve. If you're pricing a trade, disagreeing with the market's own bonds is awkward, so desks prefer the second kind.
worked: Rates are 1%, the normal level is 5% and $a = 0.2$. Where do you expect them in 3 years? The gap is $-4\%$. It shrinks by $e^{-0.6} = 0.549$, so it becomes $-2.2\%$, and the rate is expected to be 2.8%. The half-life is $\ln2/0.2 = 3.5$ years, so after 3 years a bit less than half the gap has closed. The two answers agree.
trap: Calling negative rates impossible and dismissing Vasicek. Several countries had them in the 2010s. Say what the model allows, and whether that matters for the job in hand.
? Rates are 7%, the normal level is 3% and $a = 0.35$. What rate do you expect in 2 years, in %? || = 4.986 ~0.02 || $3 + 4e^{-0.7}$.
? $a = 0.1$ a year. What's the half-life of a gap, in years? || = 6.93 ~0.05 || $\ln2/0.1$.
? Which model matches today's curve and also pulls rates back? || Vasicek ;; CIR ;; Ho-Lee ;; *Hull-White || That mix is why banks use it.

# linsys | maths | 3 | Solving many equations at once: LU, QR and least squares | 14 | research dev | linalg
why: Regression, curve building and pricing grids all end with "solve this system". How you solve it decides whether the answer is right and how long it takes.
[]
**Solve $Ax = b$.** Don't compute $A^{-1}$
Split $A = LU$: lower triangle times upper triangle
Solve $Ly = b$ downwards, then $Ux = y$ upwards
>> The first rule is never to invert a matrix just to solve equations. Split it into a lower triangle and an upper triangle instead. Triangles are easy. The first equation has one unknown, the next has two, and you walk through them in order.
[table Method,Use it when,Rough cost;LU,Any square system,2n³/3;Cholesky,Symmetric and positive definite,n³/3;QR,Least squares,2mn²;Tridiagonal sweep,Pricing grids,About 8n]
>> There's a tool for each shape. LU for a general square system. Cholesky for covariance matrices, at half the cost. QR for regression. And a tridiagonal sweep for pricing grids, where the cost grows with n instead of n cubed. That difference is seconds against hours.
[]
**Least squares:** too many equations, no exact answer
Normal equations: $X^TX\beta = X^Ty$
Safer: $X = QR$, then solve $R\beta = Q^Ty$
>> With more equations than unknowns there's usually no exact solution, so we make the total squared error as small as possible. The textbook route squares the matrix, and that squares its sensitivity too. QR avoids that. Q has perpendicular columns, so it falls away and leaves a triangle.
[]
**Condition number:** how much an input error can grow
Near 1: safe. $10^8$ and above: be suspicious
Two nearly identical inputs give a huge one
>> The condition number says how much small errors in the input can blow up in the answer. If two columns are nearly copies of each other, it explodes and your coefficients jump around. That's the numerical face of multicollinearity.
worked: Solve $2x + y = 5$ and $4x + 5y = 13$. Subtract twice the first from the second: $3y = 3$, so $y = 1$ and $x = 2$. You've just done an LU split. $U = \begin{pmatrix}2&1\\0&3\end{pmatrix}$ holds what's left, and $L = \begin{pmatrix}1&0\\2&1\end{pmatrix}$ remembers the "twice". And the determinant is $2\times3 = 6$, the product of the diagonal of $U$.
trap: ~np.linalg.inv(A) @ b~. It's slower and less accurate than ~np.linalg.solve(A, b)~, and interviewers notice.
? $U$ has 2, 3 and 4 on its diagonal and $L$ has ones. What's the determinant of $A$? || = 24 || Multiply the diagonal of $U$.
? Solving an LU system costs about $n^3$. If $n$ grows from 100 to 300, how many times longer does it take? || = 27 || $3^3$.
? Which split suits a covariance matrix best? || LU ;; *Cholesky ;; QR ;; The inverse || It's symmetric and positive definite, so Cholesky costs half as much.

# classics | algos | 5 | The small algorithms everyone asks | 14 | all | hashing
why: A handful of short routines turn up in coding rounds again and again. Learn the idea behind each and you can rebuild it from scratch.
[]
**Best run of days**, in one pass
~~~
best = run = pnl[0]
for x in pnl[1:]:
    run = max(x, run + x)
    best = max(best, run)
~~~
>> Which stretch of days made the most money? The slow way tries every start and end. The fast way walks through once. At each day, either extend the current run or start a new one, whichever is better. If the run so far is negative, drop it.
[]
**A fair shuffle**
~~~
for i in range(n - 1, 0, -1):
    j = random.randint(0, i)
    a[i], a[j] = a[j], a[i]
~~~
>> To shuffle fairly, go from the end to the start and swap each place with a random one at or before it. Every order is equally likely. The common mistake is choosing from the whole list every time, which makes some orders more likely than others.
[]
**Pick one item from a stream of unknown length**
Keep the first. Swap to item $k$ with chance $\frac1k$
At the end, each has chance $\frac1n$
>> Suppose that items arrive one at a time and you don't know how many there'll be. Keep the first. When the kth arrives, switch to it with probability one over k. At the end every item is equally likely to be the one you hold. You only ever store one.
[table Task,Trick,Cost;Rolling average,"Add the new one, drop the old one",O(1) a step;Smallest and largest together,Compare in pairs first,3n/2 comparisons;Value of a polynomial,Nest it: ((ax + b)x + c)x + d,n multiplications;Fibonacci,Keep only the last two,O(n)]
>> Four more to recognise. A rolling average updates in one step. Comparing in pairs finds the smallest and largest with a quarter fewer comparisons. Nesting a polynomial saves multiplications. And Fibonacci only needs the last two values, not a tree of repeated calls.
worked: Daily P&L: 3, -5, 4, -1, 6, -8, 2. Walk through with (run, best): 3 gives (3, 3). -5 gives (-2, 3). 4 is better alone than $-2+4$, so (4, 4). -1 gives (3, 4). 6 gives (9, 9). -8 gives (1, 9). 2 gives (3, 9). The best stretch made 9, from 4, -1, 6. One pass, two numbers in memory.
trap: Starting ~best~ at 0. If every day lost money, the answer should be the smallest loss, not zero. Ask whether an empty stretch is allowed.
? Daily P&L is 2, -3, 5, -1, 3, -6, 4. What's the best total from consecutive days? || = 7 || 5, -1, 3.
? You find the smallest and largest of 100 numbers by pairing them first. How many comparisons does it take? || = 148 || 50 to pair them, then 49 and 49.
? Naive recursive Fibonacci takes about 1.618 times longer for each step up. If ~fib(40)~ takes 10 seconds, about how many seconds does ~fib(42)~ take? || = 26.2 ~0.5 || $10\times1.618^2$.

# bits | algos | 5 | Bits and the power of two | 12 | trade dev | classics
why: Computers count in twos. A few bit tricks make fast code, and they solve puzzles that have nothing to do with computers.
[table Number,8,4,2,1;13,1,1,0,1;8,1,0,0,0;7,0,1,1,1]
>> Every whole number is a sum of powers of two, written with ones and zeros. Thirteen is eight plus four plus one. Notice eight and seven. A power of two has a single one, and the number just below it is all ones.
[]
**Useful moves**
~x & (x - 1)~ removes the lowest 1. It's zero for a power of two
~x << 3~ multiplies by 8, ~x >> 1~ halves
~x ^ x~ is 0, so XOR cancels pairs
>> Three tricks. X and x minus one clears the lowest bit, so it's zero exactly when x is a power of two. Shifting left multiplies by two each time. And exclusive or cancels matching pairs. So if every trade ID appears twice except one, XOR them all together and the odd one is what's left.
[]
**Label things in binary**
$k$ yes-or-no tests can separate $2^k$ cases
100 accounts, one is faulty: 7 combined tests, since $2^7 = 128$
>> Here's the puzzle use. Number the cases in binary. Test one covers every case with a one in the first position, test two the second position, and so on. The pattern of results spells out the number of the faulty one. Seven tests cover a hundred and twenty eight cases, and they can all run at once.
[]
**Any probability from a fair coin**
Read flips as binary digits: 0.1011...
Compare with $p$, digit by digit. Stop when they differ
**2 flips on average**
>> And one elegant idea. You want an event with probability p, but you only have a fair coin. Treat the flips as the binary digits of a random number between zero and one. Compare them with the digits of p, and stop at the first difference. That takes two flips on average, whatever p is.
worked: Simulate probability $\frac13$ with a fair coin. In binary $\frac13 = 0.010101...$. Flip and compare. The first digit is 0: if you flip 1, your number is bigger, so the answer is no. If you flip 0 it matches, so go on. The second digit is 1: if you flip 0, your number is smaller, so yes. A quick check: $P(\text{yes}) = \frac14 + \frac1{16} + \dots = \frac{1/4}{3/4} = \frac13$.
trap: Using ~^~ for powers. In Python and C++ it means XOR, so ~2 ^ 3~ is 1. Use ~**~ in Python.
? What's 13 XOR 7? || = 10 || 1101 and 0111 differ in the places worth 8 and 2.
? One of 1,000 files is corrupt. A test on any group of files says whether it's in that group. All tests are chosen in advance. How many do you need? || = 10 || $2^{10} = 1024$.
? How many ones are there in the binary form of 100? || = 3 || $64 + 32 + 4$.
`);
