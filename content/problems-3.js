/* A third set of original problems: more betting, market making, brainteasers and risk, and problems for the lessons in
   lessons-9.js. Answers are recomputed in tests/checks3.py. */
addProblems(String.raw`
## bt1 | betting | 1 | Is 3 to 1 enough?
A bet pays 3 to 1: you win £3 for every £1 you stake. What's the lowest chance of winning that breaks even?
= 1/4
- You risk 1 to gain 3.
> Break even when $3p = 1-p$, so $p = \frac14$.
## bt2 | betting | 1 | Reading the odds
A bookmaker offers decimal odds of 1.60, so a £1 bet returns £1.60 if it wins. What chance of winning, in %, makes that bet fair?
= 62.5
- The average return should equal the stake.
> $1/1.60 = 0.625$.
## bt3 | betting | 2 | Size it
A bet wins 45% of the time and pays 2 to 1. What percentage of your bank does the full Kelly rule say to stake?
= 17.5
- Edge over odds.
- The edge is $2(0.45) - 0.55$.
> $f = \frac{2(0.45)-0.55}{2} = \frac{0.35}{2} = 17.5\%$.
## bt4 | betting | 2 | Two bookmakers disagree
One bookmaker offers decimal odds of 2.15 on yes. Another offers 2.05 on no. You split £100 so that you get the same back either way. What's your certain profit, in pounds?
= 4.94 ~0.02
- Stake in proportion to 1 over the odds.
- Add up $1/2.15 + 1/2.05$.
> $\frac1{2.15}+\frac1{2.05} = 0.9529$. £100 spread that way returns $100/0.9529 = £104.94$.
## bt5 | betting | 2 | Lock it in
You hold a ticket that pays £500 if the reds win. You can back the blues at decimal odds of 2.50. How much should you stake on the blues, in pounds, to end up with the same amount whoever wins?
= 200
- Write what you end up with in each case.
> Reds: $500 - s$. Blues: $2.5s - s$. Equal when $2.5s = 500$.
## bt6 | betting | 3 | Doubling after every loss
You bet £1 on red, and double after each loss until you win once or have lost six bets in a row (£63 in total). Red comes up 18 times in 37. What's your expected profit, in pounds? Two decimals.
= -0.17 ~0.006
- You end up at $+1$ or $-63$.
- You lose only if all six miss.
> $(19/37)^6 = 0.0183$. So $1 - 64\times0.0183 = -0.17$. Doubling hides the edge against you in a rare big loss. It doesn't remove it.
## bt7 | betting | 2 | Best of three
You win each £1 bet with chance 0.55. What's the chance that you're ahead after 3 bets?
= 0.575 ~0.002
- You need 2 or 3 wins.
> $3(0.55)^2(0.45) + 0.55^3 = 0.408 + 0.166 = 0.575$. A real edge, and you're still behind 43% of the time.
## kd2 | kelly2 | 1 | Five bad bets
You stake 10% of your current bank on every bet. You lose five in a row. What percentage of your bank have you lost?
= 40.95 ~0.1
- What's left after each loss?
> $1 - 0.9^5 = 0.4095$. Not 50%, because the stakes shrink too.
## kd3 | kelly2 | 3 | Too much of a good thing
You win 60% of the time at even money. If you stake more than a certain share of your bank each time, your long-run growth turns negative, even though every bet is in your favour. About what share, in %?
= 38.9 ~0.5
- Long-run growth is $0.6\ln(1+f) + 0.4\ln(1-f)$.
- It's zero at $f=0$ and again near twice Kelly.
> Kelly is 20%. Growth falls back to zero at about 39%, close to twice Kelly.
## mk1 | marketmaking | 1 | Settle up
You quote 48 bid, 52 offered. Ten lots are sold to you and six lots are bought from you. The value turns out to be 49. What's your total profit?
= 28
- Do the two sides separately.
> $10(49-48) + 6(52-49) = 10 + 18$.
## mk2 | marketmaking | 1 | Multiply the dice
Two fair dice are rolled and you're making a market on their **product**. What's the fair value?
= 12.25
- They're independent.
> $3.5\times3.5$.
## mk3 | marketmaking | 2 | Lean against it
Fair value is 100 and you quote a spread of 4 around your middle price. For each lot you're long, you lower your middle by 0.25. You're long 6 lots. What's your bid?
= 96.5
- Find your new middle first.
> The middle is $100 - 1.5 = 98.5$, so the bid is 96.5. You'd like to sell, so you make both of your prices lower.
## mk4 | marketmaking | 2 | Square of the heads
20 fair coins are flipped. You're making a market on the **square** of the number of heads. What's the fair value?
= 105
- It isn't $10^2$.
- $E[X^2] = \text{Var}(X) + E[X]^2$.
> $5 + 100$. The square of an average is less than the average square.
## mk5 | marketmaking | 2 | Higher of two cards
Ten cards are numbered 1 to 10. Two are drawn without replacement. What's the fair value of the higher one?
= 22/3
- Picture two points splitting the numbers into three equal gaps.
> $\frac23\times11 = \frac{22}{3}$.
## mk6 | marketmaking | 3 | They might know
The true value is 90 or 110, equally likely. 30% of traders know which, and trade the right way. The rest buy or sell at random. What offer price breaks even if someone buys from you?
= 103
- Find the chance of a buy in each case.
- Then update your belief after seeing a buy.
> $P(\text{buy}|110) = 0.3+0.35 = 0.65$ and $P(\text{buy}|90) = 0.35$. So the value after a buy is $0.65(110)+0.35(90) = 103$.
## mk7 | marketmaking | 3 | The least you can charge
20% of your traders know that the price is about to move £5 in their favour. The other 80% trade for no particular reason. You charge a half-spread of $s$ pounds. What value of $s$ makes you break even?
= 1
- You earn $s$ from the rest.
- You lose $5-s$ to the informed.
> $0.8s = 0.2(5-s)$, so $s = 1$.
## ob2 | orderbook | 1 | Walking up the book
The offers are 300 shares at £20.01, 500 at £20.02 and 1,000 at £20.05. You buy 1,000 shares at market. What's your average price, in pounds?
= 20.023 ~0.0006
- You need all of the first two levels.
> $\frac{300(20.01)+500(20.02)+200(20.05)}{1000}$.
## ob3 | orderbook | 2 | Leaning book
The best bid is £99 for 300 shares and the best offer is £100 for 100 shares. A common estimate of fair value weights each price by the size on the **other** side. What does it give, in pounds?
= 99.75
- More buyers waiting means that the price is likelier to rise.
> $\frac{99\times100+100\times300}{400}$. It leans towards the thin side.
## gm2 | games | 2 | First to fifty
Two players take turns to add 1, 2, 3, 4, 5 or 6 to a running total that starts at 0. Whoever says exactly 50 wins. What should the first player add first?
= 1
- Work back from 50. Which totals are safe to leave?
- Safe totals are 7 apart.
> Leave 43, 36, 29, 22, 15, 8, 1. So open with 1.
## gm3 | games | 3 | Rock pays double
In a game of rock, paper, scissors, a win with rock pays £2 and any other win pays £1, always from the loser. How often should you play **paper**?
= 1/2
- Every move should do equally well against your mix.
- Write the three payoffs and set them to zero.
> Rock earns $2s - p$, paper earns $r - s$, scissors earns $p - 2r$. All zero gives $p = 2s$ and $r = s$, so the mix is ¼, ½, ¼. You play more of whatever beats the tempting move.
## gm4 | games | 2 | Two piles
There are two piles, with 4 and 9 stones. Players take turns to remove any number of stones from one pile. Whoever takes the last stone wins. You go first. How many do you take from the larger pile?
= 5
- What position would you love to hand over?
> Leave 4 and 4. After that, copy every move your opponent makes, in the other pile.
## gm5 | games | 3 | Left or right
A penalty taker scores 60% going left if the keeper dives left, and 95% if the keeper dives right. Going right, it's 70% if the keeper dives right and 90% if they dive left. How often should the taker go left?
= 4/11
- Make the keeper's two choices equally good for the keeper.
> $0.6x+0.9(1-x) = 0.95x+0.7(1-x)$, so $0.2 = 0.55x$.
## au2 | auctions | 3 | Only the bad ones sell
A company is worth $V$, equally likely to be anywhere from £0 to £100m. The owner knows $V$ and you don't. Under you it would be worth $1.5V$. You make one offer, and the owner accepts if it's at least $V$. What offer maximises your expected profit, in £m?
= 0
- If they accept your offer $b$, what's the average $V$?
> Given acceptance, $V$ averages $b/2$, worth $0.75b$ to you, and you paid $b$. Every offer loses money on average. Being accepted is bad news.
## nu1 | numbers | 1 | Near fifty
Work out $48^2$ in your head.
= 2304
- $(50-2)^2$.
> $2500 - 200 + 4$.
## nu2 | numbers | 1 | Seventeen and a half
What's 17.5% of 240?
= 42
- 10%, then 5%, then 2.5%.
> $24 + 12 + 6$.
## nu3 | numbers | 2 | Almost a thousand
Work out $998\times37$.
= 36926
- $1000\times37$, then take some away.
> $37{,}000 - 74$.
## nu4 | numbers | 2 | Three moves
A fund falls 20%, rises 30%, then falls 10%. What's the total change, in %?
= -6.4
- Multiply the growth factors.
> $0.8\times1.3\times0.9 = 0.936$.
## dc1 | decimals | 1 | A thin slice
What's $\frac78 - \frac56$?
= 1/24
- Use 24ths.
> $\frac{21}{24}-\frac{20}{24}$.
## pt2 | patterns | 1 | Growing gaps
What comes next: 2, 6, 12, 20, 30, ?
= 42
- Look at the gaps, or at $1\times2$, $2\times3$, ...
> $6\times7$.
## pt3 | patterns | 2 | Gaps with a pattern
What comes next: 1, 2, 6, 15, 31, ?
= 56
- Write the gaps down.
> The gaps are 1, 4, 9, 16, so the next is 25.
## pt4 | patterns | 3 | Family resemblance
What comes next: 5, 7, 12, 19, 31, ?
= 50
- Look at two terms at a time.
> Each term is the sum of the two before it.
## fe1 | fermi | 1 | Hairdressers
Assume 68 million people have 8 haircuts a year each. A hairdresser does 10 cuts a day, 230 days a year. How many hairdressers does that need, in thousands?
= 237 ~2
- Total cuts, divided by cuts per hairdresser.
> $544\text{m}/2300 \approx 236{,}500$.
## fe2 | fermi | 2 | Balls on a bus
A bus is 10 m by 2.5 m by 2 m inside, and seats fill a third of it. Treat each tennis ball as a cube 6.5 cm wide. How many fit, in thousands?
= 121 ~3
- Space left, divided by the space for each ball.
> $33.3 / 0.065^3 = 33.3/0.000275 \approx 121{,}000$. Then say what you ignored: balls pack a bit better than cubes.
## rz1 | reasoning | 1 | Twenty to four
What's the angle, in degrees, between the hands of a clock at 3:40?
= 130
- The hour hand has moved too.
> Minute hand at 240. Hour hand at $90+20 = 110$.
## rz2 | reasoning | 1 | Dominoes on seven by seven
What's the largest number of dominoes that you can place on a 7 by 7 board, each covering two squares, with no overlaps?
= 24
- How many squares are there?
> 49 squares, so one must be left over. 24 does fit.
## rz3 | reasoning | 2 | Average speed
You cycle to town at 12 km an hour and back along the same road at 24. What's your average speed for the trip, in km an hour?
= 16
- Pick a distance.
> Say it's 24 km each way: 2 hours, then 1 hour. $48/3 = 16$. More time is spent at the slower speed.
## rz4 | reasoning | 2 | Five couples
Five couples meet for dinner. Everyone shakes hands once with everyone except their own partner. How many handshakes are there?
= 40
- Start from all possible pairs.
> $\binom{10}{2} - 5$.
## rz5 | reasoning | 3 | Every second one
12 people stand in a circle, numbered 1 to 12. Starting with number 2, every second person still standing leaves, going round until one is left. Which number survives?
= 9
- Try it with 1, 2, 4 and 8 people first.
- With $2^k$ people, number 1 survives.
> After 4 people have gone, 8 remain and it's number 9's turn to be "first". So 9 survives.
## lo1 | logic | 2 | Fifteen parcels
One of 15 identical-looking parcels is heavier. What's the fewest weighings on a balance that always finds it?
= 3
- Each weighing has 3 results.
> $3^2 = 9 < 15 \le 27 = 3^3$, and splitting into fives, then into threes at most, does it.
## lo2 | logic | 2 | Two eggs' worth of floors
You have 2 identical sensors that break if they're dropped from too high. A 36-floor building has a highest safe floor. What's the fewest drops that always finds it?
= 8
- With $d$ drops, start at floor $d$, then go up by $d-1$.
- You can cover $d + (d-1) + \dots + 1$ floors.
> $7\times8/2 = 28 < 36 \le 36 = 8\times9/2$. So 8 drops cover exactly 36 floors.
## lo3 | logic | 3 | What silence says
A and B each have a whole number on their forehead. They see each other's but not their own. Both know that the two numbers are one apart and at least 1. A says "I don't know mine." Then B says "I don't know mine." Then A says "Now I know: mine is 4." What's B's number?
= 3
- When would someone know straight away?
- A sees B's number $b$, so A's is $b-1$ or $b+1$.
> If $b=1$, A would know at once. So after A speaks, $b\ne1$. B sees 4, so B's number is 3 or 5, and B doesn't know. If B's number were 5, A would be choosing between 4 and 6. B would have known if A's were 2 (then B's is 3, as 1 is ruled out). With $b=3$, A is choosing between 2 and 4. B's "I don't know" rules out 2, so A knows it's 4.
## md1 | modular | 2 | A very large power
What's the last digit of $7^{222}$?
= 9
- 7, 9, 3, 1, and round again.
> $222 = 4\times55+2$, so it's the second in the loop.
## md2 | modular | 2 | Zeros at the end
How many zeros does $60!$ end in?
= 14
- Count the factors of 5.
- 25 and 50 each give two.
> $12 + 2$.
## md3 | modular | 3 | Left over
A box of beads leaves 2 over in groups of 3, 3 over in groups of 5, and 2 over in groups of 7. What's the smallest number of beads it could hold?
= 23
- List numbers that leave 2 for both 3 and 7.
> Those are 2, 23, 44, ... and 23 leaves 3 when divided by 5.
## md4 | modular | 2 | Can it be done?
You start with 10 red and 7 blue counters. Each move swaps 2 reds for 1 blue, or 1 blue for 2 reds. How many reds would you have if you ended with exactly 11 blues?
= 2
- Find something that never changes.
> $r + 2b = 24$ always. With $b = 11$, $r = 2$.
## pf2 | proofs | 2 | One more line
How many regions can 7 straight lines make on a page, at most?
= 29
- Each new line adds as many regions as its own number.
> $1 + (1+2+\dots+7) = 29$.
## pf3 | proofs | 2 | Certain to share
What's the smallest number of people that guarantees at least 3 were born in the same month?
= 25
- What's the worst case?
> 24 people could be exactly 2 in each month. One more forces a third.
## od1 | odes | 2 | Cooling server
A server is at 90°C in a 20°C room and cools to 55°C in 8 minutes. The rate of cooling is proportional to the gap. What temperature is it after 24 minutes, in °C?
= 28.75
- Track the gap, not the temperature.
> The gap halves every 8 minutes: 70, 35, 17.5, 8.75.
## od2 | odes | 3 | Two forces
$y'' = 9y$, with $y(0) = 2$ and $y'(0) = 0$. What's $y(\frac13)$?
= 3.086 ~0.01
- Try $e^{rx}$.
- The two constants are equal.
> $y = e^{3x}+e^{-3x}$, so $e + e^{-1}$.
## bc1 | branching | 2 | Shooting for lunch
You and a friend take turns at a basketball shot. You score 1 in 3 and go first. Your friend scores 1 in 2. The first to score wins. What's the chance that it's you?
= 1/2
- If you both miss, it's the same game again.
> $p = \frac13 + \frac23\cdot\frac12p$, so $\frac23p = \frac13$. Going first exactly makes up for being the weaker shot.
## bc2 | branching | 3 | Three or none
Every member of a family line has 3 children with chance ½, and none otherwise. What's the chance that the line dies out?
= 0.618 ~0.002
- $q = \frac12 + \frac12q^3$.
- $q = 1$ is a root, so factor it out.
> $q^3 - 2q + 1 = (q-1)(q^2+q-1)$, so $q = \frac{\sqrt5-1}{2}$.
## bc3 | branching | 2 | Fair from unfair
A coin lands heads 90% of the time. You flip it twice, and use HT as heads and TH as tails, repeating until one of them comes up. How many flips do you need on average?
= 11.11 ~0.03
- Each pair works with chance $2p(1-p)$.
> $2/0.18$. The more biased the coin, the more flips you waste.
## mg1 | mgf | 2 | Typical and average
A share's yearly log return is normal with mean 6% and standard deviation 40%. By how many percentage points does the average yearly growth beat the median yearly growth?
= 8.84 ~0.1
- Median $e^{\mu}$, mean $e^{\mu+\sigma^2/2}$.
> $e^{0.14} - e^{0.06} = 1.1503 - 1.0618$.
## mg2 | mgf | 3 | A mixed-up moment
$X$ is normal with mean 1 and standard deviation 1. What's $E[X^3]$?
= 4
- Write $X = 1 + Z$ and expand.
> $1 + 3E[Z] + 3E[Z^2] + E[Z^3] = 1 + 3$.
## rf1 | reflection | 2 | Always enough change
Eight people queue for £5 tickets. Four have a £5 note and four have a £10 note, in random order. The till starts empty. What's the chance that everyone gets their change straight away?
= 1/5
- A £5 is a step up and a £10 is a step down. Never go below zero.
- Catalan over all orders.
> $\frac{1}{n+1}$ with $n = 4$: 14 good orders out of 70.
## rf2 | reflection | 3 | Were you ever ahead?
You win or lose £1 on each of 8 fair flips. What's the chance that you're ahead by £2 or more at some point?
= 0.508 ~0.003
- Paths that touch +2: count the endpoints at or above, then strictly above.
> $P(S\ge2) = 93/256$ and $P(S>2) = 37/256$. Together $130/256$.
## bw1 | brownian | 2 | Same side
For a Brownian motion, what's the chance that $W_1$ and $W_4$ have the same sign?
= 2/3
- Their correlation is $\frac{1}{\sqrt4}$.
- $P(\text{same sign}) = \frac12 + \frac{\arcsin\rho}{\pi}$.
> $\rho = \frac12$, so $\frac12 + \frac16$.
## bw2 | brownian | 2 | Out of the corridor
A Brownian motion starts at 0. How long does it take on average to first hit $+5$ or $-2$?
= 10
- Use the fair game $W^2 - t$.
> $a\times b$.
## bw3 | brownian | 3 | Halfway there
You're told that a Brownian motion ends at $W_4 = 6$. What's the variance of $W_1$, given that?
= 3/4
- Before you knew the end, it was 1.
- The covariance with $W_4$ is 1.
> $1 - \frac{1^2}{4}$. Its mean is $6\times\frac14 = 1.5$. Knowing the end pins the path down a little.
## it1 | ito | 2 | Find the drift
$X_t = W_t^4$. What's $E[X_t]$ at $t = 2$?
= 12
- The drift of $W^4$ is $6W^2$.
- Integrate the average of that.
> $\int_0^t 6s\,ds = 3t^2 = 12$. It matches $E[Z^4] = 3$ scaled by $t^2$.
## it2 | ito | 3 | The ratio of two shares
Two shares have volatilities of 20% and 30% and a correlation of 0.5. What's the volatility of their price ratio, in %?
= 26.46 ~0.1
- The log of a ratio is a difference of logs.
> $\sqrt{0.04 + 0.09 - 2(0.5)(0.06)} = \sqrt{0.07}$. This is the volatility you'd use to price the right to swap one for the other.
## am1 | american | 2 | Worth waiting for
A share is £60. It pays no dividends. A one-year American call has strike £50 and rates are 4%. What's the least that the call can be worth, in pounds?
= 11.96 ~0.03
- More than £10. Discount the strike.
> $60 - 50e^{-0.04}$.
## am2 | american | 3 | Early or not
A share is £40 and next year will be £50 or £32. Rates are zero. What's an American put with strike £45 worth today, in pounds?
= 7.22 ~0.01
- Find the risk-neutral chance of a rise.
- Compare waiting with exercising now.
> $q = \frac{40-32}{18} = \frac49$. Waiting is worth $\frac59\times13 = 7.22$. Exercising now gives only 5.
## rm1 | ratemodels | 2 | Half the gap
A rate's gap to its normal level halves every 2 years. What's the pull $a$, per year?
= 0.347 ~0.002
- $e^{-2a} = \frac12$.
> $\ln2/2$.
## rm2 | ratemodels | 3 | How wide in the long run?
In a Vasicek model the noise is 1.2% a year and the pull is $a = 0.18$. What's the long-run standard deviation of the rate, in %?
= 2
- $\sigma/\sqrt{2a}$.
> $1.2/\sqrt{0.36}$.
## ls1 | linsys | 2 | Multiply the diagonal
$A = \begin{pmatrix}2&1\\6&8\end{pmatrix}$. In its LU split, with ones on the diagonal of $L$, what's the bottom right entry of $U$?
= 5
- Take three times the first row from the second.
> $8 - 3\times1$. And the determinant is $2\times5 = 10$.
## cx1 | classics | 1 | The best stretch
Daily P&L is 4, -6, 5, 2, -3, 7, -9, 3. What's the most that you could make from a run of consecutive days?
= 11
- Drop a run as soon as it goes negative.
> $5 + 2 - 3 + 7$.
## cx2 | classics | 2 | Keep or swap
You keep one item from a stream. When item $k$ arrives you swap to it with chance $1/k$. What's the chance that item 3 is the one you're holding after 10 items?
= 1/10
- It has to be chosen, then survive.
> $\frac13\times\frac34\times\frac45\times\dots\times\frac9{10} = \frac1{10}$. Everything cancels.
## bi1 | bits | 1 | Odd one out
Order numbers 5, 9, 12, 9, 5 are XORed together. What's the result?
= 12
- Pairs cancel.
> Only 12 appears once.
## bi2 | bits | 2 | Any chance you like
You simulate an event of chance 0.3 by comparing fair flips with the binary digits of 0.3, and stopping at the first difference. What's the average number of flips?
= 2
- What's the chance that you stop at each flip?
> Each flip differs with chance ½, whatever the digit is.
## by2 | bayes | 1 | The alarm went off
1% of trades contain an error. A check catches 90% of errors, but also flags 5% of good trades. A trade is flagged. What's the chance that it really has an error?
= 0.154 ~0.002
- Imagine 10,000 trades.
> 90 real errors flagged and 495 false ones: $90/585$.
## by3 | bayes | 2 | Draw again
One bag has two red balls. Another has one red and one blue. You pick a bag at random, draw a red, and put it back. What's the chance that your next draw from the same bag is red?
= 5/6
- Which bag is it likely to be now?
> The all-red bag has chance $\frac23$. So $\frac23 + \frac13\times\frac12$.
## by4 | bayes | 2 | Two honest-ish witnesses
A fair coin was flipped. Two people, each right 75% of the time and independent of each other, both say heads. What's the chance that it was heads?
= 0.9
- Compare the two ways that they could agree.
> $\frac{0.75^2}{0.75^2+0.25^2}$.
## cn1 | counting | 2 | Through the middle
You walk from one corner of a 4 by 4 grid of streets to the opposite corner, only going right or up. How many routes pass through the exact centre?
= 36
- Split the walk into two halves.
> $\binom42\times\binom42$.
## cn2 | counting | 2 | Two teams
In how many ways can 8 people split into two teams of 4?
= 35
- The teams have no names.
> $\binom84/2$.
## cn3 | counting2 | 3 | Socially distant
In how many ways can you choose 3 chairs from a row of 10 so that no two are next to each other?
= 56
- Place the 7 empty chairs first.
> There are 8 gaps to put 3 people into: $\binom83$.
## ev5 | ev | 1 | Raffle
200 tickets are sold at £2 each. There's one £100 prize and one £50 prize. What's the expected profit from buying one ticket, in pounds?
= -1.25
- The average prize per ticket.
> $150/200 - 2$.
## ev6 | ev | 2 | The bank has a limit
A coin is flipped until it lands heads. If that takes $n$ flips you win £$2^n$, but never more than £64. What's the game worth, in pounds?
= 7
- Each of the first five outcomes adds the same amount.
> $5\times1$, plus £64 with chance $\frac1{32}$, which adds 2. The famous infinite version is worth £7 once the bank has a limit.
## ev7 | ev | 3 | Filling the cup
You add random amounts, each uniform between 0 and 1, until the total goes above 1. How many do you need on average?
= 2.718 ~0.005
- $E[N] = \sum P(N > n)$.
- $n$ numbers add to less than 1 with chance $1/n!$.
> $1 + 1 + \frac12 + \frac16 + \dots = e$.
## li2 | linearity | 2 | Changing your mind
A fair coin is flipped 10 times. How many runs do you expect? (HHTTTH has 3 runs.)
= 5.5
- A new run starts whenever a flip differs from the last one.
> $1 + 9\times\frac12$.
## li3 | linearity | 2 | Matching neighbours
A shuffled deck of 52 is laid in a row. How many neighbouring pairs of the same rank do you expect?
= 3
- 51 pairs. What's the chance that each one matches?
> $51\times\frac{3}{51}$. The cancellation is the fun part.
## li4 | linearity | 2 | Empty desks
10 people each pick one of 10 desks at random, ignoring each other. How many desks do you expect to stay empty?
= 3.487 ~0.01
- What's the chance that one particular desk stays empty?
> $10\times0.9^{10}$.
## va5 | variance | 2 | Scale and combine
$X$ has variance 4 and $Y$ has variance 9. They're independent. What's the variance of $3X - Y + 7$?
= 45
- Constants don't matter, and signs get squared.
> $9\times4 + 9$.
## va6 | variance | 3 | Part of the whole
You flip a fair coin 10 times. What's the correlation between the number of heads in the first 4 flips and the number in all 10?
= 0.632 ~0.002
- The covariance comes only from the flips they share.
> $\frac{4/4}{\sqrt{(4/4)(10/4)}} = \sqrt{0.4}$.
## mv2 | markov | 2 | Deuce
You win each point with chance 0.6. From deuce, you need to get two points ahead. What's the chance that you win the game?
= 0.692 ~0.002
- Look at two points at a time.
> $\frac{0.36}{0.36+0.16} = \frac{9}{13}$.
## mv3 | markov | 3 | Heads, tails, heads
How many flips of a fair coin do you expect before you see heads, tails, heads in a row?
= 10
- States: nothing, H, HT, done.
- After HT, a tail sends you all the way back.
> $E_0 = 2 + E_H$, $E_H = 2 + E_{HT}$, $E_{HT} = 1 + \frac12E_0$. So $E_0 = 10$.
## wk3 | walks | 2 | Back where you started
A fair walk takes 10 steps of $\pm1$. What's the chance that it ends exactly where it began?
= 0.246 ~0.002
- Five up, five down.
> $\binom{10}{5}/1024$.
## os3 | orderstats | 2 | Second best
Five numbers are drawn uniformly between 0 and 1. What's the average of the second highest?
= 2/3
- Five points leave six equal gaps on average.
> $\frac46$.
## gp3 | geomprob | 3 | Real roots
$b$ and $c$ are uniform between 0 and 1. What's the chance that $x^2 + 2bx + c = 0$ has real roots?
= 1/3
- The condition is $b^2 \ge c$.
- That's an area in the square.
> $\int_0^1 b^2\,db$.
## ds5 | distributions | 1 | A quiet week
System faults arrive at an average of 2 a week, at random. What's the chance of at most 1 fault next week?
= 0.406 ~0.002
- Poisson, 0 or 1.
> $e^{-2}(1+2)$.
## ct3 | clt | 2 | A hundred dice
You roll 100 dice. About what's the chance that the total is above 380, in %?
= 4 ~0.4
- Mean 350. Each die has variance $35/12$.
- The standard deviation is about 17.
> $z = 30/17.1 = 1.76$, which leaves about 4%.
## cl2 | collisions | 2 | Same month
Five people are each equally likely to be born in any month. What's the chance that at least two share a month?
= 0.618 ~0.002
- Work out the chance that all are different.
> $1 - \frac{12\cdot11\cdot10\cdot9\cdot8}{12^5}$.
## st2 | stopping | 2 | Three offers
Three job offers arrive in random order. You can only compare each with those before it, and you can't go back. You reject the first and take the next one that beats it (or the last). What's the chance that you get the best?
= 1/2
- Write out all six orders.
> It works for 3 of the 6 orders.
## vr5 | var | 1 | Ten days
One-day 99% VaR is £1.2m. Assume independent days and no change in positions. What's the ten-day VaR, in £m?
= 3.79 ~0.02
- Square root of time.
> $1.2\sqrt{10}$.
## vr6 | var | 2 | The trade that helps
Your desk's VaR is £3.0m. A new trade has a VaR of £1.0m on its own and a correlation of $-0.5$ with the desk. By how much does total VaR change, in £m? (Normal returns.)
= -0.354 ~0.006
- Combine them like standard deviations.
> $\sqrt{9+1-3} = 2.646$. A risky trade can lower your risk.
## vr7 | var | 2 | Beyond the line
The five worst days out of 500 lost £9.1m, £8.0m, £7.4m, £6.6m and £5.9m. Estimate the 99% expected shortfall in £m, as the average of the worst 1% of days.
= 7.4
- 1% of 500 is 5 days.
> $37.0/5$.
## bk3 | backtestvar | 3 | Two in a row
A 99% VaR model is right and its breaches are independent. How many back-to-back pairs of breaches do you expect in 250 days?
= 0.0249 ~0.0003
- How many neighbouring pairs of days are there?
> $249\times0.01^2$. So even one pair is a warning that risk is clustering.
## cr4 | credit | 1 | Multiply three things
A £3m loan has a 2% chance of default this year, and you'd lose 45% if it did. What's the expected loss, in pounds?
= 27000
- PD × LGD × EAD.
> $0.02\times0.45\times3{,}000{,}000$.
## cr5 | credit | 2 | Two years
A borrower has a 2% chance of default in year one, and 3% in year two if it survives year one. What's the chance that it defaults within two years, in %?
= 4.94
- Survive, then survive.
> $1 - 0.98\times0.97$.
## cr6 | credit | 3 | A bad year by luck
100 loans of £1m each have a 1% chance of default, independently. What's the chance of more than 3 defaults, in %?
= 1.84 ~0.08
- Binomial, or Poisson with mean 1.
> $1 - P(0,1,2,3) = 1.84\%$. In real life defaults cluster, so the true figure would be higher.
## mo1 | modelrisk | 2 | Too many defaults?
A model predicts a 3% default rate. Out of 2,000 loans, 78 default. How many standard deviations above the prediction is that, if defaults are independent?
= 2.36 ~0.02
- Expected 60. What's the standard deviation?
> $\sqrt{2000(0.03)(0.97)} = 7.63$, and $18/7.63 = 2.36$. Worth challenging the model.
## cp2 | capital | 1 | Room to spare
A bank has £54m of core capital and £400m of risk-weighted assets. Its minimum ratio is 11%. How much capital does it have above the minimum, in £m?
= 10
- What's 11% of 400?
> $54 - 44$.
## lq2 | liquidity | 1 | Thirty days
A bank holds £90m of liquid assets. Over a stressed month it expects £100m to flow out and £40m to come in. What's its liquidity coverage ratio, in %?
= 150
- Net outflow.
> $90/60$.
## if1 | ifrs9 | 2 | Lifetime loss
A £100,000 loan runs for 3 years. The chance of default is 1% in year one, 2% in year two and 2% in year three, all measured from today. Loss given default is 40%. Ignoring discounting, what's the lifetime expected loss, in pounds?
= 2000
- Add the chances first.
> $100{,}000\times0.05\times0.4$.
## rg4 | regression | 2 | What's left over
$Y$ has a standard deviation of 10 and a correlation of 0.6 with $X$. After a regression on $X$, what's the standard deviation of what's left?
= 8
- $1 - R^2$ is a share of the variance.
> $10\sqrt{1-0.36}$.
## es3 | estimation | 1 | How many to ask?
You want a standard error of 1 percentage point on a proportion near 50%. How many people do you need?
= 2500
- $\sqrt{p(1-p)/n} = 0.01$.
> $0.5/\sqrt n = 0.01$, so $n = 50^2$.
## gk3 | greeks | 1 | How many shares?
You buy 20 call contracts, each on 100 shares, with a delta of 0.35. How many shares do you sell to hedge?
= 700
- Total delta.
> $20\times100\times0.35$.
## gk4 | greeks | 2 | Right on nothing
Your options make £50,000 for each point that volatility rises, and lose £4,000 a day in time decay. Over 5 days volatility falls 3 points and the share doesn't move. What's your P&L, in £ thousands?
= -170
- Vega and theta.
> $-150 - 20$.
## op5 | options | 1 | Put spread
You buy a put with strike £100 for £6.00 and sell a put with strike £90 for £2.50. What's the most you can make, in pounds?
= 6.5
- The most that the spread can pay is the gap between strikes.
> $10 - 3.5$.
## bn3 | binomial | 2 | Two steps
A share at £100 moves up or down 10% each step, for two steps. Rates are zero. What's a two-step call with strike £100 worth, in pounds?
= 5.25
- The risk-neutral chance of a rise is ½.
- Only one ending pays.
> Up twice is £121. Then $\frac14\times21$. Up and down ends at £99, which pays nothing.
## bd3 | bonds | 1 | One basis point
You hold £10m of bonds with a modified duration of 6. About how much do you lose if yields rise by one basis point, in pounds?
= 6000
- Value × duration × 0.0001.
> $10{,}000{,}000\times6\times0.0001$.
## fw2 | forwards | 1 | Carry with income
A share costs £50. Rates are 4% and it pays £0.50 at the end of the year. What's the fair one-year forward price, in pounds? (Simple interest.)
= 51.5
- Grow the price, then take off the income.
> $52 - 0.50$.
## ts3 | timeseries | 1 | Rule of sixteen
A share moves about 1.25% on a typical day. What's its yearly volatility, in %, using the rule of 16?
= 20
- $\sqrt{252}$ is about 16.
> $1.25\times16$.
## gc2 | garch | 1 | After a shock
Yesterday's variance estimate was 4 (in %²). Today's return was 4%. With $\lambda = 0.9$, what's the new EWMA **volatility**, in %?
= 2.28 ~0.01
- Blend the variances, then take the root.
> $\sqrt{0.9(4)+0.1(16)} = \sqrt{5.2}$.
## mc3 | montecarlo | 1 | How good is it?
A simulation's payoffs have a standard deviation of £12. You run 14,400 paths. What's the standard error, in pounds?
= 0.1
- Divide by the root of the number of paths.
> $12/120$.
## al2 | algos | 1 | Every pair
An algorithm compares every pair of 2,000 trades once. How many comparisons is that?
= 1999000
- $n(n-1)/2$.
> $2000\times1999/2$.
## dp3 | dp | 2 | Ones and threes
A robot climbs 8 steps by moving 1 or 3 at a time. How many different ways are there?
= 13
- $f(n) = f(n-1) + f(n-3)$.
> 1, 1, 2, 3, 4, 6, 9, 13 for $n = 1$ to $8$.
## ex2 | execution | 1 | Don't be noticed
You need to sell 500,000 shares and won't trade more than 10% of the daily volume of 2 million. How many days does it take?
= 2.5
- Your daily limit first.
> $500/200$.
## pe2 | perf | 1 | Monthly to yearly
A strategy makes 1% a month over cash, with a monthly standard deviation of 3%. What's its yearly Sharpe ratio?
= 1.155 ~0.006
- Multiply by $\sqrt{12}$.
> $\frac13\times3.464$.
## ml2 | ml | 2 | One score for two mistakes
Out of 1,000 loans, 50 default. A model flags 80, and 30 of those do default. What's its F1 score? (Twice precision times recall, over their sum.)
= 0.4615 ~0.002
- Precision $30/80$, recall $30/50$.
> $\frac{2(0.375)(0.6)}{0.975}$.
## lg2 | logistic | 1 | From log-odds
A logistic model gives a log-odds of $-2$. What's the probability?
= 0.119 ~0.001
- $1/(1+e^{2})$.
> $1/8.389$.
`);
