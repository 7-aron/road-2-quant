/* More original problems, for the lessons added later. Answers are recomputed in tests/checks2.py. */
addProblems(String.raw`
## pa1 | patterns | 1 | Nearly doubling
What comes next: 1, 4, 10, 22, 46, ?
= 94
- Compare each number with twice the one before.
> Double and add 2: $2\times46+2 = 94$.
## re1 | reasoning | 1 | Knockout
37 players enter a knockout tournament. Each match knocks out one player, and some get byes. How many matches are played in total?
= 36
- Don't count rounds. What does each match achieve?
> 36 players must be knocked out, one per match.
## re2 | reasoning | 2 | Snapping chocolate
You break a 6 by 8 bar into single squares. Each snap splits one piece in two along a line, and you can't stack pieces. What's the fewest snaps?
= 47
- What does one snap do to the number of pieces?
> You start with 1 piece and need 48. Each snap adds exactly one, so it's 47 whatever you do.
## ec1 | events | 1 | A five or a six
You roll a fair die 3 times. What's the chance of at least one 5 or 6?
= 19/27
- Work out the chance of none.
> $1 - (2/3)^3 = 1 - 8/27$.
## ec2 | events | 2 | Different days
Three people were each born on a random day of the week. What's the chance that all three days are different?
= 30/49
- Bring people in one at a time.
> $\frac67\times\frac57 = \frac{30}{49}$.
## cq1 | counting2 | 2 | Ten pounds, three charities
You share ten £1 coins between three charities, and some may get nothing. How many ways are there?
= 66
- Put the coins in a row and add dividers.
- 10 coins and 2 dividers.
> $\binom{12}{2} = 66$.
## cq2 | counting2 | 3 | Every letter wrong
Five letters go at random into five addressed envelopes. What's the chance that none is in the right one?
= 11/30
- Count arrangements with no fixed point.
- $D_n = (n-1)(D_{n-1}+D_{n-2})$, with $D_1 = 0$ and $D_2 = 1$.
> $D_3 = 2$, $D_4 = 9$, $D_5 = 44$. So $44/120 = 11/30$, already very close to $1/e$.
## sy1 | symmetry | 2 | Ace before the kings
A pack is shuffled. What's the chance that the ace of spades comes before all four kings?
= 1/5
- Only five cards matter.
> Each of the five is equally likely to come first.
## sy2 | symmetry | 2 | First and last
You shuffle a pack and see that the first card is red. What's the chance that the last card is red?
= 25/51
- Is there anything special about the last position?
> Every other position is alike, with 25 red cards left among 51.
## co1 | continuous | 2 | The middle of a slope
$X$ has density $2x$ between 0 and 1. What's its median, to 2 decimals?
= 0.71 ~0.01
- Find the cumulative probability first.
> $P(X\le m) = m^2 = \frac12$, so $m = 0.707$.
## gp1 | geomprob | 2 | Coffee queue
Two friends each arrive at a random time between 12 and 1. Each waits 15 minutes and then leaves. What's the chance that they meet?
= 7/16
- Draw a square, with one friend's time on each side.
- What area do they miss each other in?
> They miss in two triangles with total area $(3/4)^2 = 9/16$.
## gp2 | geomprob | 3 | Three points on a circle
Three random points are placed on a circle. What's the chance that they all lie within some half of it?
= 3/4
- Let one of the points be the first, going clockwise.
- What must be true of the other two?
> The other two fall in the half-circle after a given point with chance $\frac14$. The three choices of first point can't happen together, so $3\times\frac14$.
## os1 | orderstats | 2 | Best of four
Four people each draw a random number between 0 and 1. What's the expected highest?
= 0.8
- Four points cut the line into five gaps.
> The gaps are equal on average, so the highest sits at $4/5$.
## os2 | orderstats | 3 | The spread between them
With the same four numbers, what's the expected gap between the highest and the lowest?
= 0.6
- How many of the five gaps lie between them?
> Three of the five, so $3/5$.
## jo1 | joint | 3 | Two bell curves apart
$X$ and $Y$ are independent standard normals. What's the average distance between them, $E|X-Y|$, to 2 decimals?
= 1.13 ~0.01
- What's the distribution of $X-Y$?
- For a normal with standard deviation $s$, $E|Z| = s\sqrt{2/\pi}$.
> $X-Y$ has standard deviation $\sqrt2$, so it's $\sqrt2\sqrt{2/\pi} = 2/\sqrt\pi = 1.13$.
## ce1 | condexp | 2 | Roll, then flip
You roll a die and then flip that many fair coins. What's the expected number of heads?
= 1.75
- Fix the roll first.
> $E[N]/2 = 3.5/2$.
## ce2 | condexp | 3 | How much does it vary?
In the same game, what's the variance of the number of heads, to 2 decimals?
= 1.60 ~0.01
- Total variance: average of the variance, plus variance of the average.
> $E[N/4] + \text{Var}(N/2) = 0.875 + \frac{35/12}{4} = 1.604$.
## pp1 | poissonproc | 2 | Buses and trams
Buses arrive at random at 6 an hour and trams at 4 an hour, independently. What's the chance that the next two to arrive are both buses?
= 0.36
- What's the chance that the next one is a bus?
> $\left(\frac{6}{10}\right)^2$. Arrivals have no memory.
## pp2 | poissonproc | 3 | Two calls
Calls arrive at random at 3 an hour. You're told that exactly two came in the last hour. What's the chance that both came in the first 20 minutes?
= 1/9
- Once you know how many, does the rate still matter?
> Given the count, each call's time is uniform over the hour, so $(1/3)^2$.
## cl1 | collisions | 2 | Four picks from ten
Four people each pick a whole number from 1 to 10 at random. What's the chance that at least two match, to 2 decimals?
= 0.50 ~0.005
- Work out the chance that all are different.
> $1 - \frac{10\cdot9\cdot8\cdot7}{10^4} = 0.496$.
## st1 | stopping | 3 | Two exits
A fair coin moves you up £1 or down £1. You stop when you're £3 up or £6 down. How many flips does it take on average?
= 18
- The chance of finishing £3 up comes from fairness.
- $S_n^2 - n$ is a fair game too.
> $P(+3) = 6/9$. Then $E[n] = E[S^2] = \frac23\times9 + \frac13\times36 = 18 = 3\times6$.
## bo1 | bounds | 2 | A promise about coins
You flip a fair coin 100 times. Using only the mean and variance (Chebyshev), what's the most that $P(|\text{heads}-50| \ge 10)$ can be?
= 0.25
- The standard deviation is 5.
> Two standard deviations, so at most $1/2^2$. The true value is about 0.057, so the promise is safe but loose.
## sn1 | stationary | 2 | Calm and stormy
Each day a calm market turns stormy with chance 10%, and a stormy one turns calm with chance 30%. In the long run, what fraction of days are calm?
= 0.75
- In the long run, moves each way must balance.
> $0.1c = 0.3(1-c)$, so $c = 0.75$.
## ml1 | mle | 2 | How long is the ruler?
Numbers are drawn uniformly from 0 to an unknown $\theta$. You see 2.1, 3.7 and 1.4. What's the maximum likelihood estimate of $\theta$?
= 3.7
- The likelihood is $1/\theta^3$. What values of $\theta$ are allowed?
> It falls as $\theta$ grows, so take the smallest allowed value: the largest number seen. It's biased low, which is a good thing to add.
## by1 | bayesian | 2 | Seven out of ten
Before seeing any data you think every win rate from 0 to 1 is equally likely. Then you see 7 wins in 10. What's your new average for the win rate?
= 2/3
- A flat prior is Beta(1, 1).
> Beta(8, 4) has mean $8/12$. It's pulled a little from 0.7 towards a half.
## bs1 | bootstrap | 2 | Will the worst day appear?
You have 10 days of losses and draw a bootstrap sample of 10 with replacement. What's the chance that the single worst day is in it, to 2 decimals?
= 0.65 ~0.005
- What's the chance that one draw misses it?
> $1-0.9^{10} = 0.651$. So in about a third of resamples your worst day isn't there at all.
## mt1 | multitest | 1 | Two hundred ideas
You test 200 useless trading ideas at the 5% level. How many do you expect to look significant?
= 10
- Every one has a 5% chance of fooling you.
> $200\times0.05$.
## cm1 | covmat | 3 | All against all
Three assets all have the same correlation $\rho$ with each other. What's the lowest value $\rho$ can take?
= -0.5
- The variance of any portfolio can't be negative.
- Try equal amounts of each, with volatility 1.
> $\text{Var}(X+Y+Z) = 3 + 6\rho \ge 0$, so $\rho \ge -\frac12$. Three things can't all be opposites of each other.
## ar1 | arma | 2 | A series that forgets
$x_t = 0.6x_{t-1} + \varepsilon_t$, and the shocks have variance 1. What's the long-run variance of $x$? Two decimals.
= 1.56 ~0.005
- In the long run, the variance today equals the variance yesterday.
> $v = 0.36v + 1$, so $v = 1/0.64 = 1.5625$.
## gc1 | garch | 2 | Where volatility settles
A GARCH(1,1) model for daily returns has $\omega = 0.000002$, $\alpha = 0.08$ and $\beta = 0.90$. What long-run daily volatility does it settle to, in percent?
= 1
- Long-run variance is $\omega/(1-\alpha-\beta)$.
> $0.000002/0.02 = 0.0001$, and the square root is 1%.
## lg1 | logistic | 2 | Three times the odds
A customer has a 20% chance of default. A missed payment triples their odds. What's the new chance, as a fraction or to 3 decimals?
= 3/7
- Turn 20% into odds first.
> Odds go from $1/4$ to $3/4$, and $\frac{0.75}{1.75} = \frac37 \approx 43\%$. It isn't 60%.
## sq1 | sql2 | 2 | How many rows?
Table ~trades~ has ticker AAA three times and BBB twice. Table ~limits~ has AAA twice and no BBB. How many rows does ~trades LEFT JOIN limits~ on ticker give?
= 8
- Treat each ticker separately.
- What does a left join do with no match?
> AAA gives $3\times2 = 6$. BBB keeps its 2 rows, with gaps. Total 8.
## tv1 | tvm | 2 | Two equal payments
You borrow £1,000 at 10% a year and pay it back in two equal yearly payments, starting in one year. How big is each one, to the nearest pound?
= 576 ~0.5
- The payments' values today must add up to £1,000.
> $\frac{1000}{1/1.1+1/1.21} = £576.19$.
## bd1 | bonds | 1 | Half short, half long
You put half your money in 2-year zero-coupon bonds and half in 10-year ones. What's your portfolio's duration in years, with continuous compounding?
= 6
- A zero-coupon bond's duration is its maturity.
> $\frac{2+10}{2}$. A 6-year zero has the same duration, but this mix has more convexity.
## bd2 | bonds | 2 | Exact, not approximate
A 5-year zero-coupon bond yields 4% with continuous compounding. The yield jumps to 4.5%. By what percentage does the price fall? Two decimals.
= 2.47 ~0.005
- Write the ratio of the new price to the old one.
> $1 - e^{-5\times0.005} = 2.47\%$. Duration alone says 2.5%, and convexity gives a bit back.
## cu1 | curve | 2 | Year three
With continuous compounding, the 2-year zero rate is 4.5% and the 3-year is 5%. What's the forward rate for year three, in percent?
= 6
- Total growth over 3 years = 2 years' growth plus the last year's.
> $3\times5 - 2\times4.5 = 6$.
## fo1 | forwards | 2 | A dividend on the way
A share costs £50 and pays a £2 dividend in 6 months. Rates are 4%, continuously compounded. What's the fair 1-year forward price, to the nearest 10p?
= 50.0 ~0.05
- Borrow £50. What does the dividend pay off?
> $50e^{0.04} - 2e^{0.02} = 52.04 - 2.04 = £50.00$.
## sw1 | swaps | 2 | Four-year swap
Discount factors for years 1 to 4 are 0.97, 0.93, 0.89 and 0.85. What's the fair 4-year swap rate, in percent to 2 decimals?
= 4.12 ~0.01
- $\frac{1-DF_4}{\text{annuity}}$.
> $\frac{0.15}{3.64} = 4.12\%$.
## po1 | portfolio | 3 | When not to diversify
Asset A has volatility 20%, B has 10%, and their correlation is 0.5. What fraction goes in A for the least risk?
= 0
- Use the least-risk formula, and look at the top line.
> $\sigma_B^2 - \rho\sigma_A\sigma_B = 0.01 - 0.01 = 0$. A second asset only lowers risk if $\rho < \sigma_B/\sigma_A$. This is the exact boundary.
## ca1 | capm | 1 | Watered down
You put 60% of your money in a fund with beta 1.4 and keep 40% in cash. What's your beta?
= 0.84
- What's the beta of cash?
> $0.6\times1.4 + 0$.
## sp1 | spreads | 3 | What a spread tells you
With no interest, a 100/110 call spread costs £4. What's the lowest the risk-neutral chance of finishing above 100 can be?
= 0.4
- What's the most the spread can ever pay, and when?
> It pays at most £10, and only above 100. So $4 \le 10\,P(S>100)$, which gives $P \ge 0.4$.
## rn1 | riskneutral | 2 | Paid if it rises
A share is at 80 and will be 100 or 70, with no interest. What should you pay for a ticket that gives £9 if it rises?
= 3
- Find the chance that makes the share a fair game.
> $100q + 70(1-q) = 80$ gives $q = \frac13$, so $9\times\frac13 = 3$.
## vs1 | volsmile | 3 | Results day
An option has 20 trading days left. On 19 of them the share typically moves 1%, and on results day 5%. What yearly volatility should you quote, in percent? Use 16 as the square root of trading days.
= 23.7 ~0.2
- Variances add up, not volatilities.
> $19\times1^2 + 5^2 = 44$, or 2.2 a day. $\sqrt{2.2} = 1.483$, times 16 is 23.7%. Without results day you'd quote 16%.
## gm1 | gammapnl | 2 | A big day
You hold hedged options that cost you £200 a day if nothing moves. You break even if the share moves £2. Today it moved £5. What did you make, in pounds?
= 1050
- Gamma profit grows with the square of the move.
> At £2, gamma earns £200. At £5 it earns $200\times(5/2)^2 = 1250$. Take off the £200.
## ex1 | exotics | 3 | The touch ticket
A share is at 100, can never go below 0, and moves with no jumps. Rates are zero. A ticket pays £9 the first time the share touches 150, however long that takes. Assume the share ends up near 0 if it never gets there. What's the ticket worth, in pounds?
= 6
- What could you do with $\frac{9}{150}$ of a share?
> Hold $0.06$ shares, worth £6. If it touches 150, they're worth exactly £9. If not, they fade to nothing, just like the ticket. Same payoff, same price.
## vm1 | varmethods | 2 | The trade that helps
Your book has a VaR of £10m. You add a position with a VaR of £4m and a correlation of −0.5 with the book. What's the new VaR in £m, with normal returns? Two decimals.
= 8.72 ~0.01
- Combine them as you'd combine volatilities.
> $\sqrt{100+16-2\times0.5\times10\times4} = \sqrt{76} = 8.72$. Adding a risky trade lowered the risk.
## ta1 | tails | 2 | From 95 to 99
Losses have a power-law tail with exponent 3. The 95% VaR is £1m. What's the 99% VaR in £m? Two decimals.
= 1.71 ~0.01
- The chance must fall by a factor of 5.
> The loss grows by $5^{1/3} = 1.71$. For a normal distribution it would grow by only 1.41.
## li1 | liquidity | 3 | Forced to sell
A fund has £100m of assets and £10m of its own money. Assets fall 4%. Lenders now insist that assets are at most 5 times its own money. How much must it sell, in £m?
= 66
- What's its own money after the fall?
> Assets 96, debt 90, own money 6. It may hold $5\times6 = 30$, so it sells 66. A 4% fall forces it to sell more than two thirds, and that's how prices spiral.
## me1 | merton | 2 | Reading a CDS
A CDS costs 3% a year and LGD is 60%. What's the implied chance of default within 3 years? Two decimals.
= 0.14 ~0.005
- Find the yearly default rate first.
> $h = 5\%$ and $1-e^{-0.15} = 0.139$.
## cp1 | capital | 2 | Stress on both sides
A bank has £14bn of CET1 capital and £100bn of risk-weighted assets. In a stress it loses £3bn and the risk-weighted assets rise by 10%. What's its new CET1 ratio, in percent?
= 10
- Both numbers change.
> $11/110$.
## bn1 | binsearch | 2 | The heavy ball
One of 27 identical-looking balls is heavier. What's the fewest weighings on a balance that will always find it?
= 3
- A balance has three possible results, not two.
> Split into three groups each time: $27 \to 9 \to 3 \to 1$.
## rc1 | recursion | 1 | Up the stairs
You climb 8 stairs, taking 1 or 2 at a time. How many different ways are there?
= 34
- What could your last step have been?
> $w(n) = w(n-1)+w(n-2)$: 1, 2, 3, 5, 8, 13, 21, 34.
## mv1 | mc2 | 2 | Mirror images
You use antithetic pairs, and the two payoffs in each pair have correlation −0.6. Compared with the same number of independent draws, what fraction of the variance is left?
= 0.4
- Work out the variance of the average of one pair.
> $\frac{\sigma^2}{2}(1+\rho)$ against $\frac{\sigma^2}{2}$, so $1-0.6$.
## op1 | optimise | 1 | Fence by a river
You have 60 metres of fence for a rectangular field. One side is a river and needs no fence. What's the largest area, in square metres?
= 450
- Call the two equal sides $x$.
> $x(60-2x)$ is largest at $x = 15$: $15\times30$.
## kd1 | kelly2 | 1 | Up 50%, down 40%
A bet is equally likely to raise your money by 50% or cut it by 40%. You start with £100, win once and lose once. How much do you have, in pounds?
= 90
- Does the order matter?
> $100\times1.5\times0.6$. On average each bet gains 5%, but the typical player loses about 5% a round.
## ob1 | orderbook | 2 | How many sharks?
You earn 3p a share when you trade. If the other person is informed, the price then moves 8p against you. What fraction of informed traders makes you break even?
= 0.375
- Average profit per share is $3 - 8x$.
> $x = 3/8$.
## xe1 | execution | 2 | How big can you go?
Your signal is worth 0.2% a trade. Daily volatility is 2% and impact follows $\sigma\sqrt{\text{share of volume}}$. What percentage of daily volume can you trade before impact eats all of it?
= 1
- Set the impact equal to the signal.
> $2\sqrt{x} = 0.2$, so $x = 0.01$, or 1%.
## pf1 | perf | 3 | Two related strategies
Two strategies each have a Sharpe ratio of 1 and the same volatility, with correlation 0.5. You split your money equally. What's the combined Sharpe ratio? Two decimals.
= 1.15 ~0.01
- What happens to the volatility of the mix?
> It falls to $\sqrt{(1+0.5)/2} = 0.866$ of each one's, so $1/0.866 = 1.155$.
## au1 | auctions | 3 | What the seller expects
Three bidders have private values spread evenly from £0 to £100, and each bids their best in a first-price auction. What does the seller earn on average, in pounds?
= 50
- Each bids two thirds of their value.
- What's the average of the highest of three?
> The highest value averages £75, and $\frac23\times75 = 50$. A second-price auction gives the same: the second highest averages £50.
`);
