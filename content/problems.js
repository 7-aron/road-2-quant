/* Original problems, grouped by the lesson that teaches them. Tier 1 beginner, 2 intermediate, 3 advanced.
   Every numeric answer is recomputed independently in tests/verify.py. */
addProblems(String.raw`
## n1 | numbers | 1 | Fee on a trade
A broker charges 0.15% on a £48,000 trade. What is the fee, in pounds?
= 72
- 0.1% of 48,000 is easy. Start there.
> 0.1% is £48 and 0.05% is £24. Total £72.
## n2 | numbers | 1 | Coming back from a loss
A fund falls 20%. What percentage gain does it need to get back to where it started?
= 25
- Imagine it started at 100.
> 100 falls to 80. To gain 20 on 80 is $20/80 = 25\%$. Losses need bigger gains to undo them.
## n3 | numbers | 2 | Three discounts
A price is cut by 10%, then by 20%, then raised by 25%. What percentage of the original price is it now?
= 90
- Multiply the factors.
- $0.8 \times 1.25$ is a nice number.
> $0.9 \times 0.8 \times 1.25 = 0.9 \times 1 = 0.9$, so 90%.
## n4 | numbers | 2 | A quick square
Work out $103^2 - 97^2$ in your head.
= 1200
- Difference of two squares.
> $(103 - 97)(103 + 97) = 6 \times 200 = 1200$.
## a1 | algebra | 1 | Bouncing ball
A ball is dropped from 6 metres and each bounce reaches two thirds of the previous height. How far does it travel in total, in metres?
= 30
- Separate the first drop from the ups and downs that follow.
- After the first drop, each height is travelled twice.
> Drop 6, then $2 \times (4 + \frac83 + \dots) = 2 \times \frac{4}{1 - 2/3} = 24$. Total 30.
## a2 | algebra | 2 | Same growth, different clocks
Fund A grows 21% every two years. Fund B grows 10% every year. After 6 years, what is A's value divided by B's?
= 1
- What does B do in two years?
> $1.1^2 = 1.21$, so they grow at exactly the same rate. The ratio is 1.
## a3 | algebra | 2 | A growing payment
An investment pays £6 in one year's time, and each yearly payment after that is 2% bigger, for ever. The interest rate is 5%. What is it worth today, in pounds?
= 200
- It's a geometric series with ratio $1.02/1.05$.
- The sum simplifies to payment / (rate − growth).
> $\frac{6/1.05}{1 - 1.02/1.05} = \frac{6}{0.05 - 0.02} = 200$.
## c1 | calculus | 1 | Best price for a ticket
At a price of $p$ pounds you sell $120 - 4p$ tickets. What price brings in the most money?
= 15
- Income is price times quantity.
> $R = 120p - 4p^2$, slope $120 - 8p = 0$, so $p = 15$ (income £900).
## c2 | calculus | 2 | Sum fixed, product biggest
Two positive numbers $x$ and $y$ add up to 12. What is the largest possible value of $x y^2$?
= 256
- Substitute $x = 12 - y$.
- Set the slope of $(12 - y)y^2$ to zero.
> $f = 12y^2 - y^3$, $f' = 24y - 3y^2 = 0$ gives $y = 8$, $x = 4$, and $4 \times 64 = 256$.
## c3 | calculus | 3 | Which is bigger?
Decide which is larger, $e^\pi$ or $\pi^e$, without a calculator. Enter 1 for $e^\pi$, or 2 for $\pi^e$.
= 1
- Take logs of both and divide by $\pi e$.
- Where is $\frac{\ln x}{x}$ largest?
> Compare $\frac{\ln e}{e}$ with $\frac{\ln \pi}{\pi}$. The function $\frac{\ln x}{x}$ has slope $\frac{1 - \ln x}{x^2}$, so it peaks at $x = e$. Therefore $\frac1e > \frac{\ln\pi}{\pi}$, which rearranges to $e^\pi > \pi^e$.
## k1 | counting | 1 | Desk photo
Six analysts line up for a photo. The two managers among them must stand at the two ends. How many line-ups are possible?
= 48
- Place the managers first.
> 2 ways for the managers and $4! = 24$ for the rest: 48.
## k2 | counting | 2 | Rising rolls
A fair die is rolled 3 times. What is the probability that each roll is strictly bigger than the one before?
= 5/54
- Choose which 3 different numbers appear. How many orders of them are rising?
> $\binom63 = 20$ sets, each with one rising order, out of $216$. $\frac{20}{216} = \frac{5}{54}$.
## k3 | counting | 2 | Two pairs of socks
A drawer has 5 different pairs of socks. You take 4 socks at random. What is the probability that you have at least one matching pair?
= 13/21
- Count the opposite: all four from different pairs.
> No pair: choose 4 of 5 pairs, then a sock from each: $5 \times 2^4 = 80$ of $\binom{10}{4} = 210$. So $1 - \frac{80}{210} = \frac{13}{21}$.
## k4 | counting | 3 | Seating without neighbours
Ten chairs are in a row. Four people sit down at random. What is the probability that no two of them are next to each other?
= 1/6
- Line up the 6 empty chairs first.
- How many gaps do they create?
> 6 empty chairs make 7 gaps, and people take 4 different gaps: $\binom74 = 35$ of $\binom{10}{4} = 210$. $\frac16$.
## b1 | bayes | 1 | Two boxes
Box A has 3 red and 1 blue ball. Box B has 1 red and 3 blue. You pick a box at random and draw a red ball. What is the probability that it came from box A?
= 3/4
- Prior odds are 1 to 1.
> Red is 3 times as likely from A. Odds $3:1$, probability $\frac34$.
## b2 | bayes | 2 | The late report
A report is late on 10% of days. When it's late, there was a system fault 60% of the time. When it's on time, there was a fault 5% of the time. Today there is a fault. What is the probability that the report will be late?
= 4/7 ~0.002
- Prior odds of late: 1 to 9.
> Odds $\frac{1}{9} \times \frac{0.6}{0.05} = \frac{12}{9}$. Probability $\frac{12}{21} = \frac47$.
## b3 | bayes | 2 | One is a six
Two fair dice are rolled behind a screen. You are told truthfully that at least one shows a 6. What is the probability that both do?
= 1/11
- List the outcomes that are still possible.
> 11 outcomes include a 6 and one is 6-6. $\frac1{11}$, not $\frac16$.
## b4 | bayes | 3 | The coin factory
A coin's probability of heads is equally likely to be anything between 0 and 1. You flip it 4 times and get 4 heads. What is the probability that the next flip is heads?
= 5/6
- Weight each bias $p$ by $p^4$.
- You need $\int p^5 dp \big/ \int p^4 dp$.
> $\frac{1/6}{1/5} = \frac56$. This is Laplace's rule: $\frac{\text{heads} + 1}{\text{flips} + 2}$.
## b5 | bayes | 3 | Three doors, forgetful host
Three doors, one prize. You pick a door. The host has forgotten where the prize is and opens one of the other two at random. By luck there's no prize behind it. What is the probability that you win if you switch?
= 1/2
- How likely is this evidence if you were right, and if you were wrong?
> If your door has the prize ($\frac13$), the host always shows nothing. If not ($\frac23$), he shows nothing half the time. The weights are $\frac13$ and $\frac13$, so it's $\frac12$. In the usual game the host **knows**, which is what makes switching win $\frac23$.
## e1 | ev | 1 | Two dice, keep the difference
You roll two dice and win the difference between them in pounds. What is the fair price of the game, to 2 decimals?
= 1.94 ~0.01
- Count how many of the 36 pairs have difference 1, 2, 3, 4, 5.
> $\frac{10(1) + 8(2) + 6(3) + 4(4) + 2(5)}{36} = \frac{70}{36} = 1.94$.
## e2 | ev | 2 | The bigger die
What is the expected value of the larger of two fair dice, to 2 decimals?
= 4.47 ~0.01
- The probability that the larger equals $k$ is $\frac{2k-1}{36}$.
- Check: smaller + larger must average 7.
> $\sum k \frac{2k-1}{36} = \frac{161}{36} = 4.47$. The smaller averages $2.53$, and they add up to 7.
## e3 | ev | 2 | Push your luck
You roll a die as often as you like, adding each roll to your pot. If you roll a 1 you lose the pot and stop. You can stop at any time. At what pot size does it stop being worth rolling again? Give the smallest pot, in pounds, where one more roll doesn't raise your expected money.
= 20
- One more roll: with probability $\frac16$ you lose the pot, otherwise it grows by 2 to 6.
> Expected change: $\frac{2+3+4+5+6}{6} - \frac{\text{pot}}{6} = \frac{20 - \text{pot}}{6}$. It reaches zero at 20.
## e4 | ev | 3 | Red and black
A deck has 2 red and 2 black cards. Cards are turned over one at a time. Red pays you £1, black costs you £1, and you can stop at any time. What is the value of this game with best play, to 2 decimals?
= 0.67 ~0.01
- Let $V(r, b)$ be the value with $r$ red and $b$ black left. You can always stop for 0 more.
- $V(1,2)$ is worth more than you'd think.
> $V(r,b) = \max\left(0, \frac{r}{r+b}(1 + V(r-1,b)) + \frac{b}{r+b}(-1 + V(r,b-1))\right)$. $V(1,1) = \frac12$, $V(2,1) = \frac23(1 + \frac12) + \frac13(-1 + 2) = \frac43$, $V(1,2) = \max(0, \frac13(1) + \frac23(-1 + \frac12)) = 0$. $V(2,2) = \frac12(1 + 0) + \frac12(-1 + \frac43) = \frac23$. If you play to the end you always get 0. The option to stop is the whole value.
## l1 | linearity | 1 | Lockers
8 people put their phones in a box and each takes one at random. What is the expected number who get their own?
= 1
- Each person has a $\frac18$ chance.
> $8 \times \frac18 = 1$.
## l2 | linearity | 2 | Different faces
You roll a fair die 6 times. What is the expected number of different faces that appear, to 2 decimals?
= 3.99 ~0.01
- Use an indicator for each face: does it ever appear?
> $6\left(1 - (\frac56)^6\right) = 3.99$.
## l3 | linearity | 2 | Cards before the first ace
A 52-card deck is shuffled. On average, how many cards are turned over before the first ace appears (not counting the ace)?
= 9.6
- The 4 aces split the other 48 cards into 5 groups.
> By symmetry each group averages $48/5 = 9.6$.
## l4 | linearity | 3 | Broken stick
A stick 1 metre long is broken at two random points. What is the expected length of the longest piece, in metres, to 2 decimals?
= 0.61 ~0.01
- By symmetry the pieces average $\frac13$, but we want the longest.
- For $n$ pieces the longest averages $\frac1n\left(1 + \frac12 + \dots + \frac1n\right)$.
> $\frac13\left(1 + \frac12 + \frac13\right) = \frac{11}{18} = 0.61$. The shortest averages $\frac19$ and the middle one $\frac{5}{18}$.
## l5 | linearity | 3 | Record highs
100 days of prices are in completely random order. A day is a record if it's higher than every day before it (day 1 counts). What is the expected number of record days, to 1 decimal?
= 5.2 ~0.05
- What's the chance that day $k$ is the highest of the first $k$?
> $\sum_{k=1}^{100}\frac1k \approx \ln 100 + 0.577 = 5.19$.
## v1 | variance | 1 | Two assets
You hold £100 of A and £100 of B. Each has a volatility of 10% and the correlation is 0. What is the volatility of the total, in pounds, to 2 decimals?
= 14.14 ~0.01
- Each has a standard deviation of £10.
> $\sqrt{100 + 100} = 14.14$.
## v2 | variance | 2 | Best hedge
Asset A has volatility 20% and asset B 25%, with correlation 0.5. You hold £100 of A. How many pounds of B should you sell to make the total risk as small as possible?
= 40
- Minimise $\text{Var}(A - hB)$.
- $h = \rho\,\sigma_A/\sigma_B$.
> $h = 0.5 \times 20/25 = 0.4$, so £40. The remaining volatility is $20\sqrt{1 - 0.25} = 17.3\%$.
## v3 | variance | 2 | Safest mix
Two uncorrelated assets have volatilities 10% and 20%. What percentage goes in the first to give the lowest possible volatility?
= 80
- Weight each by $1/\sigma^2$.
> Weights are in proportion to $\frac{1}{100} : \frac{1}{400} = 4:1$, so 80%.
## v4 | variance | 3 | Correlation chain
$X$ and $Y$ have correlation 0.8. $Y$ and $Z$ have correlation 0.6. What is the lowest possible correlation between $X$ and $Z$?
= 0
- The correlation matrix can't have a negative determinant.
- Or think of angles: $\cos^{-1}0.8$ and $\cos^{-1}0.6$.
> The range is $\rho_1\rho_2 \pm \sqrt{(1-\rho_1^2)(1-\rho_2^2)} = 0.48 \pm 0.6 \times 0.8$, which is 0 to 0.96. The angles are $36.9°$ and $53.1°$, which add up to exactly $90°$.
## d1 | distributions | 1 | Quality check
Each trade has a 2% chance of a booking error, independently. In 5 trades, what is the probability of no errors, to 3 decimals?
= 0.904 ~0.001
- All five must be fine.
> $0.98^5 = 0.904$.
## d2 | distributions | 2 | Waiting for a bus
Buses come at random (Poisson), 6 an hour on average. You've already waited 10 minutes. What is the expected extra wait, in minutes?
= 10
- What does "no memory" mean here?
> Exponential waiting times have no memory, so it's still $60/6 = 10$ minutes.
## d3 | distributions | 2 | First to arrive
Buy orders arrive at 4 a minute and sell orders at 2 a minute, independently and at random. What is the probability that the next order is a buy?
= 2/3
- Compare the rates.
> $\frac{4}{4+2} = \frac23$. The minimum of two exponentials is a race won in proportion to the rates.
## d4 | distributions | 3 | Two numbers from 0 to 1
$X$ and $Y$ are independent and uniform on 0 to 1. What is the probability that $X + Y < 1$ **and** $XY < \frac{3}{16}$, to 2 decimals?
= 0.46 ~0.01
- Draw the unit square and the line $x + y = 1$.
- The curve $xy = \frac{3}{16}$ meets the line at $x = \frac14$ and $x = \frac34$.
> The triangle has area $\frac12$. Take away the part above the curve, between $\frac14$ and $\frac34$: $\int (1 - x - \frac{3}{16x})dx = 0.25 - \frac{3}{16}\ln 3 = 0.044$. That leaves $0.456$.
## t1 | clt | 2 | Beating the coin
A fair coin is flipped 100 times. Use the normal approximation, without a continuity correction, to estimate the probability of more than 60 heads, to 3 decimals.
= 0.023 ~0.002
- Standard deviation is 5.
> $z = 2$, and $1 - \Phi(2) = 0.023$.
## t2 | clt | 2 | How many trades?
A strategy earns £2 a trade on average with a standard deviation of £40. How many trades until the expected total is 3 standard deviations above zero?
= 3600
- Compare $2n$ with $3 \times 40\sqrt n$.
> $\sqrt n = 60$, so $n = 3600$.
## m1 | markov | 2 | Three in a row
What is the expected number of fair coin flips to get three heads in a row?
= 14
- Use states for 0, 1 and 2 heads so far.
- There's a pattern: 2, 6, ...
> $E_k = 2E_{k-1} + 2$: 2, 6, 14. In general, $2^{n+1} - 2$.
## m2 | markov | 2 | Ant on a square
An ant stands on one corner of a square and each second walks to one of the two neighbouring corners at random. How many seconds on average until it reaches the opposite corner?
= 4
- By symmetry there are just two unknowns: start and next-door.
> $a = 1 + b$, $b = 1 + \frac12 a$. So $a = 4$.
## m3 | markov | 3 | Ant on a cube
The same ant is now on a corner of a cube, choosing one of 3 edges at random each time. How many steps on average until it reaches the opposite corner?
= 10
- Group corners by their distance from the target: 3, 2, 1, 0.
> $E_3 = 1 + E_2$, $E_2 = 1 + \frac13E_3 + \frac23E_1$, $E_1 = 1 + \frac23E_2$. Solving: $E_3 = 10$, $E_2 = 9$, $E_1 = 7$.
## m4 | markov | 3 | Who gets their pattern first?
A fair coin is flipped until either HHT or THH appears in three flips in a row. What is the probability that THH comes first?
= 3/4
- When can HHT win? Think about how the game has to start.
> If the first two flips are HH, HHT must win, since any later T comes after HH. Otherwise a T comes before the first HH, so THH appears first. $1 - \frac14 = \frac34$.
## w1 | walks | 2 | Even match, uneven banks
You have £30 and a friend has £70. You flip a fair coin for £10 a time until one of you has nothing. What is the probability that you end up with everything?
= 0.3
- Fair game: expected wealth doesn't change.
> $\frac{30}{100}$.
## w2 | walks | 3 | How long will it last?
In the same game, how many flips does it last on average?
= 21
- Work in units of £10.
> 3 units from ruin and 7 from winning: $3 \times 7 = 21$.
## s1 | estimation | 2 | Tank numbers
Serial numbers run from 1 to $N$. You see four at random: 14, 31, 60, 48. The usual estimate is max $+$ max$/n - 1$. What do you get?
= 74
- Largest is 60, $n$ is 4.
> $60 + 15 - 1 = 74$. The average gap below the largest is a fair guess for the gap above it.
## s2 | estimation | 2 | Combining two estimates
Two independent estimates of a fair price are 100 (standard error 1) and 106 (standard error 2). What is the best combined estimate?
= 101.2
- Weight by $1/\text{variance}$.
> Weights 4 to 1: $\frac{4(100) + 1(106)}{5} = 101.2$.
## h1 | testing | 2 | Two funds
Fund A averages 0.5% a month more than fund B over 36 months. The standard deviation of the monthly difference is 3%. What is the t-statistic?
= 1
- Standard error: $3/\sqrt{36}$.
> $0.5/0.5 = 1$. No real evidence, though it adds up to about 6% a year.
## h2 | testing | 3 | Best of fifty
50 useless strategies are tested at the 1% level. What is the probability that at least one looks significant, to 2 decimals?
= 0.39 ~0.01
- Find the opposite.
> $1 - 0.99^{50} = 0.395$.
## r1 | regression | 2 | Two regressions
Regressing $y$ on $x$ gives slope 0.9. Regressing $x$ on $y$ gives slope 0.4. What is the $R^2$?
= 0.36
- Multiply them.
> $0.9 \times 0.4 = 0.36$, so the correlation is 0.6.
## r2 | regression | 3 | Noisy input
The true model is $y = 2x + \text{noise}$, but you measure $x$ with an independent error. $\text{Var}(x) = 4$ and the error's variance is 1. What slope will the regression find with lots of data?
= 1.6
- The covariance with $y$ is unchanged. What happens to the variance of the input?
> $\frac{2 \times 4}{4 + 1} = 1.6$. Noise in the input pulls the slope towards zero.
## r3 | regression | 3 | Adding a useless variable
You add a column of pure random noise to a least-squares regression. What happens to the ordinary $R^2$ on the training data? Enter 1 if it can go down, 2 if it never goes down.
= 2
- The old answer is still available: set the new coefficient to 0.
> It can only stay the same or rise, which is why people use adjusted $R^2$ or test on new data.
## g1 | linalg | 2 | Determinant from eigenvalues
A symmetric $2 \times 2$ matrix has trace 7 and determinant 10. What is its largest eigenvalue?
= 5
- Two numbers that add up to 7 and multiply to 10.
> 5 and 2.
## g2 | linalg | 3 | One common factor
A $4 \times 4$ correlation matrix has 0.5 everywhere off the diagonal. What share of the total variance does the first principal component explain?
= 0.625
- Try the vector (1, 1, 1, 1).
> Its eigenvalue is $1 + 3(0.5) = 2.5$ and the total is 4. $2.5/4 = 62.5\%$.
## y1 | timeseries | 2 | Volatility update
EWMA with $\lambda = 0.9$. Yesterday's volatility was 2% and the market moved 5%. What is the new volatility, in percent, to 2 decimals?
= 2.47 ~0.01
- Work with variances: 4 and 25.
> $0.9(4) + 0.1(25) = 6.1$ and $\sqrt{6.1} = 2.47$.
## y2 | timeseries | 3 | Trending returns
Daily returns have volatility 1% and each day's correlation with the next is 0.2 (and zero beyond that). What is the 2-day volatility in percent, to 2 decimals?
= 1.55 ~0.01
- $\text{Var}(r_1 + r_2)$ includes a covariance.
> $1 + 1 + 2(0.2) = 2.4$ and $\sqrt{2.4} = 1.55$, more than the $\sqrt2 = 1.41$ rule.
## q1 | ml | 2 | Default model
A model flags 200 of 10,000 loans. 150 loans actually default and 60 of those were flagged. What is the precision?
= 0.3
- Of the ones flagged, how many were right?
> $60/200 = 0.3$. Recall is $60/150 = 0.4$. Accuracy would be about 98%, which hides everything.
## x1 | markets | 1 | Crossing the spread
You buy 1,000 shares at the ask of £10.02 and immediately sell at the bid of £9.98. How much have you lost, in pounds?
= 40
- Loss per share is the spread.
> $1000 \times 0.04 = 40$.
## x2 | markets | 2 | Forward arbitrage
A share trades at £80, the one-year rate is 5% and there are no dividends. Someone will buy it from you one year forward at £86. What is your risk-free profit per share in one year, in pounds?
= 2
- Borrow to buy the share now.
> You owe $80 \times 1.05 = 84$ and receive 86.
## x3 | markets | 2 | Two bonds
A one-year bond paying £100 costs £95. A two-year bond paying £100 costs £88. What is the one-year interest rate starting one year from now, in percent, to 1 decimal?
= 8.0 ~0.1
- Investing for two years must equal one year, then another.
> $95/88 - 1 = 7.95\%$.
## o1 | options | 1 | Straddle at expiry
You buy a call and a put, both struck at 50, for £7 in total. The share ends at £61. What is your profit in pounds?
= 4
- Only one of them pays.
> $11 - 7 = 4$.
## o2 | options | 2 | Parity check
No interest or dividends. The share is at £40. A call struck at 38 costs £5. What must the put struck at 38 cost, in pounds?
= 3
- $C - P = S - K$.
> $5 - P = 2$, so $P = 3$.
## o3 | options | 2 | Butterfly bounds
Calls struck at 90, 100 and 110 cost 14, 8 and 5. You buy one 90, sell two 100s and buy one 110. What does it cost, and could it ever lose more than that? Enter the cost.
= 3
- $14 - 2(8) + 5$.
> Cost 3. The payoff is never negative, with a maximum of 10 at 100, so 3 is the most you can lose. If the cost came out negative, there would be free money.
## o4 | options | 3 | Digital from calls
A payment of £1 is made if the share ends above 100. Calls struck at 99 and 101 cost 6.10 and 5.02. Estimate the digital's value in pounds.
= 0.54
- Buy one call and sell the other, then scale.
> A 99/101 call spread pays from 0 up to 2 around 100. Half of one pays about £1: $\frac{6.10 - 5.02}{2} = 0.54$. That is minus the slope of call price with respect to strike.
## i1 | binomial | 2 | One-step put
A share at £80 goes to £100 or £70. No interest. What is a put struck at 90 worth, in pounds, to 2 decimals?
= 13.33 ~0.01
- Risk-neutral probability first.
> $q = \frac{80 - 70}{30} = \frac13$. Put: $\frac23 \times 20 = 13.33$.
## i2 | binomial | 3 | Bait
A share at £100 goes to £110 or £95, with a real-world 80% chance of rising. No interest. What is a call struck at 100 worth, in pounds, to 2 decimals?
= 3.33 ~0.01
- Which number in this question is there to mislead you?
> $q = \frac{5}{15} = \frac13$, so $10/3 = 3.33$. The 80% doesn't matter: you can copy the option without it.
## z1 | blackscholes | 2 | Quick straddle
No interest. The share is at £100 with 16% volatility. Use the 0.4 shortcut to estimate a one-year at-the-money straddle (call plus put), in pounds.
= 12.8 ~0.1
- With no interest, call and put are worth the same at the money.
> $2 \times 0.4 \times 100 \times 0.16 = 12.8$.
## z2 | blackscholes | 3 | Average of the average
What is the variance of $\int_0^1 W_t\,dt$, where $W$ is Brownian motion?
= 1/3
- $\text{Cov}(W_s, W_t) = \min(s, t)$.
> $\int_0^1\int_0^1 \min(s,t)\,ds\,dt = \frac13$.
## z3 | blackscholes | 3 | Will it touch?
Brownian motion starts at 0. What is the probability that it reaches 1 at some time before $t = 1$, to 2 decimals?
= 0.32 ~0.01
- Reflection: after touching 1, up and down are equally likely.
> $2P(W_1 > 1) = 2 \times 0.1587 = 0.317$.
## u1 | greeks | 2 | Gamma at work
You're delta hedged and long gamma of 50 (total, per £1 move). The share jumps £4. Ignoring everything else, what is your approximate profit in pounds?
= 400
- $\frac12\Gamma\,dS^2$.
> $\frac12 \times 50 \times 16 = 400$, whichever way it moved.
## u2 | greeks | 3 | Break-even move
A delta-hedged option position on a £100 share loses £32 a day in theta and has gamma 16. How many pounds must the share move in a day to break even?
= 2
- Set $\frac12\Gamma\,dS^2$ equal to the theta.
> $8\,dS^2 = 32$, so $dS = 2$. That's a 2% daily move, about 32% a year.
## f1 | var | 1 | Normal VaR
A £2m position has a daily volatility of 1.2%. What is the 99% one-day VaR in £ thousands, using $z = 2.326$, to the nearest thousand?
= 56 ~0.5
- $z \times \sigma \times$ value.
> $2.326 \times 0.012 \times 2000 = 55.8$.
## f2 | var | 2 | Two desks
Two desks each have a VaR of £3m and £4m under normal returns, with correlation 0. What is the combined VaR in £m?
= 5
- VaR adds like volatility here.
> $\sqrt{9 + 16} = 5$. Compare with 7 if they moved together perfectly.
## f3 | var | 3 | Lottery bond
A bond loses £1m with probability 3% and otherwise loses nothing. What is its 95% expected shortfall in £ thousands?
= 600
- The worst 5% of outcomes includes the whole 3%, plus 2% of no loss.
> $\frac{3\% \times 1000 + 2\% \times 0}{5\%} = 600$. The 95% VaR is 0, which shows how VaR can hide a real risk.
## f4 | var | 3 | Shortfall of a flat loss
Losses are uniform between 0 and 100. What is the 90% expected shortfall?
= 95
- VaR is 90. What's the average beyond it?
> The average between 90 and 100 is 95.
## j1 | backtestvar | 2 | Clean month
A correct 95% daily VaR model runs for 20 days. What is the probability of no breaches, to 2 decimals?
= 0.36 ~0.01
- $0.95^{20}$.
> $0.358$. A clean month tells you very little.
## j2 | backtestvar | 3 | Is the model broken?
A correct 99% VaR model runs for 250 days. Using a Poisson approximation with mean 2.5, what is the probability of 5 or more breaches, to 2 decimals?
= 0.11 ~0.01
- Add up 0 to 4, then subtract from 1.
> $1 - e^{-2.5}(1 + 2.5 + 3.125 + 2.604 + 1.628) = 0.109$. So a good model still lands in the amber zone about one year in nine.
## p1 | credit | 1 | Loan book
A bank has 1,000 loans of £10,000 each. PD is 3% and LGD is 50%. What is the expected loss in £ thousands?
= 150
- PD × LGD × total exposure.
> $0.03 \times 0.5 \times £10\text{m} = £150\text{k}$.
## p2 | credit | 2 | Fair loan rate
A one-year loan has a PD of 4%, and if it defaults you recover 25% of everything owed. You need 5% expected return. What rate should you charge, in percent, to 2 decimals?
= 8.25 ~0.01
- You get $(1 + c)$ with probability 0.96 and $0.25(1 + c)$ otherwise.
> $(1 + c)(0.96 + 0.04 \times 0.25) = 1.05$, so $1 + c = 1.05/0.97 = 1.0825$.
## p3 | credit | 3 | Both default
Two firms each have a 10% chance of default, and the correlation between their default indicators is 0.3. What is the probability that both default?
= 0.037
- $P(\text{both}) = p^2 + \rho\,p(1-p)$.
> $0.01 + 0.3 \times 0.09 = 0.037$, nearly four times the 1% you'd get if they were independent.
## aa1 | algos | 2 | Finding the light bulb floor
A building has 100 floors. You have 2 identical test devices and want the highest floor they survive a fall from. With the best plan, how many drops guarantee the answer?
= 14
- With $d$ drops, the first test should be from floor $d$, then $d - 1$ higher, and so on.
> $d + (d-1) + \dots + 1 \ge 100$, so $\frac{d(d+1)}{2} \ge 100$ and $d = 14$.
## ab1 | dp | 2 | Fewest coins
Coins are worth 1, 7 and 10. What is the smallest number of coins that makes 14?
= 2
- Taking the biggest coin first isn't always best.
> $7 + 7$. Greedy gives $10 + 1 + 1 + 1 + 1$, five coins.
## ab2 | dp | 3 | Stop on a big roll
You may roll a die up to 4 times and take the last roll you accept. What is the value with best play, to 2 decimals?
= 4.94 ~0.01
- With 3 rolls it's worth 4.667.
> Keep only 5 and 6: $\frac{11}{6} + \frac46(4.667) = 4.94$.
## mc1 | montecarlo | 2 | How many paths?
Your simulated price has a standard error of 0.20 after 5,000 paths. How many paths do you need for 0.05?
= 80000
- Four times more accurate.
> $4^2 \times 5000 = 80{,}000$.
## ba1 | betting | 2 | Spot the edge
A bookmaker offers 7 to 2 on a horse. You think it has a 25% chance. What is your expected profit per £1 staked, in pounds, to 3 decimals?
= 0.125 ~0.001
- You get back £4.50 for each £1 if you win.
> $0.25 \times 4.5 - 1 = 0.125$.
## ba2 | betting | 3 | Three-horse book
Three horses are offered at evens, 3 to 1 and 4 to 1. You bet so that you get the same back whichever wins. What is your guaranteed profit as a percentage of the total stake, to 1 decimal?
= 5.3 ~0.1
- Add up the implied probabilities.
> $\frac12 + \frac14 + \frac15 = 0.95$. Since that's below 1 there's free money: $\frac{1}{0.95} - 1 = 5.26\%$.
## mm1 | marketmaking | 2 | Update your market
You're making a market on the total of 4 dice. Two are revealed: a 5 and a 6. What is your new middle price?
= 18
- Known part plus the average of the rest.
> $11 + 7 = 18$.
## mm2 | marketmaking | 3 | Informed or not?
The value is 100 or 110, equally likely. 40% of traders know which it is and trade the right way. The rest buy or sell at random. Someone buys. What is the fair ask price, meaning the expected value given a buy?
= 107
- $P(\text{buy} \mid 110) = 0.4 + 0.3$. What is $P(\text{buy} \mid 100)$?
> $0.7$ against $0.3$. So $P(110 \mid \text{buy}) = 0.7$ and the value is 107. By symmetry the bid is 103: a spread of 4 made of nothing but adverse selection.
## ga1 | games | 2 | Two thirds
Everyone picks a number from 0 to 100, and the closest to two thirds of the average wins. If the others choose at random (average 50) and there are many of them, what should you choose, to the nearest whole number?
= 33
- You barely affect the average.
> $\frac23 \times 50 = 33.3$.
## ga2 | games | 3 | Pirates' split
Three partners must split £100. The most senior proposes. If at least half of those voting (including the proposer) agree, it passes. If not, they're out and the next one proposes. Each cares only about money, and votes no if it makes no difference. How much does the most senior keep, in pounds?
= 99
- Start with two people. What happens then?
> With two, the proposer's own vote is half, so they keep 100 and the last gets 0. So with three, the senior gives £1 to the last person, who would otherwise get 0, and keeps £99.
## si1 | signals | 2 | How long to prove it?
A strategy has a true Sharpe ratio of 0.5. About how many years of data until you'd expect a t-statistic of 2?
= 16
- $t \approx \text{Sharpe} \times \sqrt{\text{years}}$.
> $\sqrt{\text{years}} = 4$, so 16 years. Most real strategies can't be proven from their own returns.
## si2 | signals | 3 | Two strategies
Two uncorrelated strategies each have a Sharpe ratio of 1.2 and the same volatility. You split your money equally. What is the combined Sharpe ratio, to 2 decimals?
= 1.70 ~0.01
- The return stays the same. What happens to the volatility?
> $1.2 \times \sqrt2 = 1.70$.
`);
