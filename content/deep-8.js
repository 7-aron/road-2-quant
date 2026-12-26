/* Chapter 8: statistics and data in time order. */
addDeep(String.raw`
@@ describe
goal: Sum up a column of numbers without misleading anyone ;; Know which summaries one bad value can wreck ;; Spot shape before you model
need: Sigma notation || $\sum x_i$ means add up all the $x$ values. $\bar x$ is their average.
# Centre: two answers to "what's typical?"
The **mean** is the balance point. The **median** is the middle value once they're sorted. They agree when the data is symmetric, and part ways when it isn't.
::graph outlier | Eight people's pay. Drag the red one to the right and watch who follows it.
::predict Seven people earn about £33k. The eighth moves from £38k to £120k. What happens to the median? || It jumps with the mean ;; *It doesn't move at all ;; It falls || The median only cares which value is in the middle. The eighth person was already above it, so their exact pay is irrelevant.
::key Robust or not
**Fragile:** mean, standard deviation, correlation. One value can drag them anywhere.
**Robust:** median, quartiles, interquartile range. Half the data must be wrong before the median breaks.
# Spread
::steps Standard deviation of 2, 4, 4, 10
\bar x &= \dfrac{2+4+4+10}{4} = 5 || The mean first
\sum (x_i-\bar x)^2 &= 9 + 1 + 1 + 25 = 36 || Square each distance from it
s^2 &= \dfrac{36}{4-1} = 12 || Divide by $n-1$, not $n$
s &= \sqrt{12} \approx 3.46 || Back to the original units
%% near(np.std([2,4,4,10],ddof=1),3.464)

Why $n-1$? The mean was computed from the same data, so the points sit a little closer to it than to the true mean. Dividing by $n-1$ corrects for exactly that.
::steps Where the $n-1$ comes from
\sum (x_i - \bar x)^2 &= \sum (x_i-\mu)^2 - n(\bar x-\mu)^2 || Expand round the true mean $\mu$
E\left[\sum (x_i - \mu)^2\right] &= n\sigma^2 || One variance for each point
E\left[n(\bar x - \mu)^2\right] &= n \cdot \dfrac{\sigma^2}{n} = \sigma^2 || The mean's own variance is $\sigma^2/n$
E\left[\sum (x_i - \bar x)^2\right] &= (n-1)\,\sigma^2 || Subtract. So divide by $n-1$

# Shape
::table Reading shape from summaries
What you see | What it means | Example
mean well above median | a long right tail | pay, insurance claims
mean well below median | a long left tail | returns from selling options
kurtosis well above 3 | rare, extreme values | daily share returns
two humps | two groups mixed together | loans to people and to firms
::ex Same summary, different data || Two funds have mean return 5% and standard deviation 10%. Are they alike?
Not at all, necessarily. One could earn a steady bell-shaped return. The other could earn a little every year and lose half its value once a decade. Two numbers can't tell them apart. Plot the histogram first, always.
::ex The average of averages || Desk A made 2% on £10m. Desk B made 6% on £90m. What did the bank make?
Not 4%. Weight by size: $0.1 \times 2 + 0.9 \times 6 = 5.6\%$.
? A sample has $\sum(x_i-\bar x)^2 = 200$ and 9 points. What is $s$? || = 5 || $\sqrt{200/8} = 5$.
::trap
Don't delete an outlier because it's ugly. Ask what it is. A typing error goes. A real market crash stays, because it's the most important row you have.
::fill Your turn
? The median of 7, 1, 9, 4? = 5.5 || Sorted: 1, 4, 7, 9. Halfway between 4 and 7.
? Variance of 1, 3, 5 dividing by $n-1$? = 4 || $(4+0+4)/2$.
? Ten values average 6. One value of 8 should have been 18. The right mean? = 7 || The total rises by 10.

@@ bounds
goal: Say something true without knowing the distribution ;; Prove Markov and Chebyshev in two lines each ;; Get the direction of Jensen right every time
need: Expected value || $E[X]$ is the long-run average of $X$.
# Markov: only the mean, and nothing negative
::ex Rich people || Average pay is £30k and nobody earns less than nothing. How many people can earn £150k or more?
::steps Markov's inequality
E[X] &\ge E[X \cdot 1_{X \ge a}] || Throwing away the part below $a$ can only lower it, as $X \ge 0$
E[X \cdot 1_{X\ge a}] &\ge a\,P(X \ge a) || In the part you kept, $X$ is at least $a$
P(X \ge a) &\le \dfrac{E[X]}{a} || Divide by $a$
P(X \ge 150) &\le \dfrac{30}{150} = 20\% || Any more and they alone would push the mean over £30k

# Chebyshev: add the variance
Apply Markov to the squared distance from the mean, which is never negative.
::steps Chebyshev's inequality
P(|X-\mu| \ge k\sigma) &= P\big((X-\mu)^2 \ge k^2\sigma^2\big) || Square both sides
&\le \dfrac{E[(X-\mu)^2]}{k^2\sigma^2} || Markov with $a = k^2\sigma^2$
&= \dfrac{\sigma^2}{k^2\sigma^2} = \dfrac{1}{k^2} || That expectation is the variance
::graph cheby k=2 | The limit holds for every distribution that has a variance. The price of assuming nothing is that it's often far too cautious.
::predict Daily losses have standard deviation £1m. With no idea of the shape, at most how often is a day 10 standard deviations from the mean? || 0.1% ;; *1% ;; 10% || $1/10^2 = 1\%$. A bell curve would say practically never. The truth for real markets lies between.
::say
"With no assumption about the shape, I can still promise at most 1 in $k^2$. That's a worst case, so I'd use it as a sanity check on a model, not as the model."
# Jensen: averages and curves
If $f$ curves upwards (convex), the average of $f$ is at least $f$ of the average.
::steps Why, using a tangent line
f(x) &\ge f(\mu) + f'(\mu)(x-\mu) || A convex curve sits above its tangent at $\mu$
E[f(X)] &\ge f(\mu) + f'(\mu)\,E[X-\mu] || Take the average of both sides
E[f(X)] &\ge f(\mu) || As $E[X - \mu] = 0$
::graph jensen | The chord sits above a curve that bends upwards. The gap between them is Jensen's gap.
::table Three places it shows up
Curve | What Jensen says | Why you care
$x^2$, convex | $E[X^2] \ge (E[X])^2$ | variance is never negative
$\max(S-K, 0)$, convex | average payoff $\ge$ payoff at the average | options are worth more than their intrinsic value
$\ln x$, concave | $E[\ln X] \le \ln E[X]$ | typical growth is below average growth
::ex The cost of a round trip || You drive 60 miles out at 30 mph and back at 60 mph. Your average speed?
$120$ miles in $2 + 1 = 3$ hours is 40 mph, not 45. Time is $1/\text{speed}$, a convex curve, so averaging speeds hides the slow leg.
%% 120/(60/30+60/60)==40

? $X$ is 0 or 10 with equal chance. By how much does $E[X^2]$ beat $(E[X])^2$? || = 25 || $50 - 25$, which is the variance.
::trap
Markov needs $X \ge 0$. For a profit that can be negative it tells you nothing.
::fill Your turn
? $E[X] = 4$, $X \ge 0$. The most $P(X \ge 20)$ can be? = 0.2 || $4/20$.
? At most what share lies 5 or more standard deviations out? = 0.04 || $1/25$.
? At least what share lies within 2 standard deviations? = 0.75 || $1 - 1/4$.

@@ estimation
goal: Put an error bar on any average ;; Say what 95% confidence does and doesn't mean ;; Work out how much data you need
need: Variance of a sum || For independent $X$ and $Y$: $\text{Var}(X+Y) = \text{Var}(X) + \text{Var}(Y)$, and $\text{Var}(cX) = c^2\,\text{Var}(X)$.
# How wrong could an average be?
::steps The standard error
\bar X &= \tfrac1n (X_1 + \dots + X_n) || The average of independent draws
\text{Var}(\bar X) &= \tfrac{1}{n^2}\left(\sigma^2 + \dots + \sigma^2\right) || The $1/n$ comes out squared
&= \dfrac{n\sigma^2}{n^2} = \dfrac{\sigma^2}{n} || There are $n$ of them
\text{SE} &= \dfrac{\sigma}{\sqrt n} || Square root. In practice use $s$ for $\sigma$

::key The interval to know by heart
$\bar x \pm 1.96\,\dfrac{s}{\sqrt n}$ for 95%, when $n$ is large
::graph cis n=25 | Forty studies of the same thing. About 2 in 40 miss, and the people who ran them can't tell. Raise n and the bars shrink, but the share that miss stays the same.
::predict You go from 95% to 99% confidence with the same data. The interval gets... || narrower ;; *wider ;; no different || To be right more often you must claim less. Tighter **and** surer needs more data.
# What the 95% is about
The true mean doesn't move. The interval does. "95%" is a promise about the **method**: 95 of 100 such intervals catch the truth. It isn't the chance that this particular one did, though people say so all the time.
::ex How much data? || Daily returns have standard deviation 1%. How many days until you know the mean to within 0.02% at 95%?
::steps
1.96 \times \dfrac{1}{\sqrt n} &\le 0.02 || Half-width at most 0.02, in percent
\sqrt n &\ge \dfrac{1.96}{0.02} = 98 || Rearrange
n &\ge 98^2 = 9604 || Square it. That's 38 years of trading days
%% near((1.96/.02)**2,9604,1) and near(9604/252,38.1,.1)

That's why nobody can measure an expected return well, and why volatility, which settles in months, is so much easier.
# Judging an estimator
::table
Word | Meaning | Test
unbiased | right on average | $E[\hat\theta] = \theta$
consistent | closes in with more data | the error goes to 0 as $n$ grows
efficient | little spread for the data used | smallest variance among rivals
::steps Error splits in two
E[(\hat\theta - \theta)^2] &= \text{Var}(\hat\theta) + (E[\hat\theta] - \theta)^2 || Variance plus bias squared
So a slightly biased estimator with much less variance can win. Ridge regression and shrinkage are built on that.
# Small samples
With few points, $s$ itself is shaky, so use the **t distribution**. For 10 points the multiplier is 2.26, not 1.96. By 30 points it's 2.05 and by 100 it hardly matters.
%% near(st.t.ppf(.975,9),2.262) and near(st.t.ppf(.975,29),2.045)

? 36 loans lose £12k on average with $s = £9k$. The standard error, in £k? || = 1.5 || $9/\sqrt{36}$.
::trap
The $\sqrt n$ rule needs **independent** data. If each day's value is nearly a copy of yesterday's, 250 days may hold only 20 days' worth of information.
::fill Your turn
? You want an interval a third as wide. Multiply the data by? = 9 || $\sqrt 9 = 3$.
? A 95% half-width with $s = 10$, $n = 400$? = 0.98 ~0.01 || $1.96 \times 10/20$.
? A bias of 3 and a variance of 16. The mean squared error? = 25 || $16 + 9$.

@@ mle
goal: Turn "which parameter fits best?" into calculus ;; Derive the estimates you're expected to know ;; Know when the calculus route fails
need: Logs of products || $\ln(ab) = \ln a + \ln b$ and $\ln(a^k) = k \ln a$. A log turns a product into a sum.
# The question
You've seen the data. For each possible parameter, ask how likely that data would have been. Choose the parameter that makes it most likely.
::graph like k=7 n=20 | Seven defaults in twenty. The curve shows how well each default chance explains that. Drag the red point to compare.
::steps The three-step recipe, for $k$ successes in $n$
L(p) &= p^k (1-p)^{n-k} || **1. Likelihood.** Multiply the chances
\ln L &= k\ln p + (n-k)\ln(1-p) || **2. Log.** Same peak, easier slope
\dfrac{k}{p} - \dfrac{n-k}{1-p} &= 0 || **3. Slope zero**
k(1-p) &= (n-k)p || Multiply out
\hat p &= \dfrac{k}{n} || The $kp$ terms cancel. The obvious answer, now earned
::predict Why take logs before differentiating? || It changes the best value to a nicer one ;; *The peak stays put and products become sums ;; Likelihoods are always negative || Log is increasing, so whatever maximises $L$ maximises $\ln L$. On a computer it also stops a thousand small numbers multiplying to zero.
# The normal, both parameters
::steps
\ln L &= -\tfrac n2 \ln(2\pi\sigma^2) - \dfrac{1}{2\sigma^2}\sum(x_i-\mu)^2 || Log of $n$ bell curves multiplied
\dfrac{\partial}{\partial\mu}: \quad \dfrac{1}{\sigma^2}\sum(x_i-\mu) &= 0 \;\Rightarrow\; \hat\mu = \bar x || The mean
\dfrac{\partial}{\partial\sigma^2}: \quad -\dfrac{n}{2\sigma^2} + \dfrac{\sum(x_i-\mu)^2}{2\sigma^4} &= 0 || Treat $\sigma^2$ as one symbol
\hat\sigma^2 &= \dfrac{1}{n}\sum(x_i - \bar x)^2 || Divided by $n$, so slightly too small on average
This is also why least squares is so common. If errors are normal, the most likely line is the one with the smallest squared misses.
# An exponential: how long between defaults?
::steps
L(\lambda) &= \prod \lambda e^{-\lambda x_i} = \lambda^n e^{-\lambda \sum x_i} || Independent waits
\ln L &= n\ln\lambda - \lambda\sum x_i || Logs
\dfrac n\lambda &= \sum x_i \;\Rightarrow\; \hat\lambda = \dfrac{1}{\bar x} || One over the average wait

# When calculus fails
::ex The largest number || Values come from a uniform on 0 to $\theta$. You see 4, 9 and 6. What's the likeliest $\theta$?
The likelihood is $1/\theta^3$ when $\theta \ge 9$, and **zero** below 9, since a 9 would be impossible. $1/\theta^3$ falls all the way, so the best is the smallest allowed value, $\hat\theta = 9$. The slope is never zero. Look at the edges first.
# How sure is it?
A sharp peak means the data rules out nearby values. The curvature at the peak gives the error bar.
::key
$\text{SE}(\hat\theta) \approx \dfrac{1}{\sqrt{-\,(\ln L)''(\hat\theta)}}$
For a proportion this gives $\sqrt{\hat p(1-\hat p)/n}$
%% (lambda p,k,n: near(1/sqrt(k/p**2+(n-k)/(1-p)**2), sqrt(p*(1-p)/n),1e-9))(.35,7,20)

? 12 defaults in 300 loans. The maximum likelihood estimate of the default chance? || = 0.04 || $12/300$.
::trap
Likelihood isn't the probability of the parameter. It's the probability of the **data**, read as a function of the parameter. To speak of the chance of a parameter you need a prior.
::fill Your turn
? Waits of 2, 3 and 7 days. $\hat\lambda$ per day? = 0.25 || $1/4$.
? Values 1 and 5 from a normal. $\hat\sigma^2$, dividing by $n$? = 4 || $(4+4)/2$.
? Uniform on $[0, \theta]$, data 2, 11, 7. $\hat\theta$? = 11 || The largest value.

@@ bayesian
goal: Blend what you believed with what you saw ;; Use the beta and normal shortcuts ;; Explain a prior to someone who distrusts them
need: Bayes' rule || $P(A\mid B) = \dfrac{P(B\mid A)\,P(A)}{P(B)}$. Here $A$ is the parameter and $B$ is the data.
# Belief in, belief out
::steps
P(\theta \mid \text{data}) &= \dfrac{P(\text{data}\mid\theta)\,P(\theta)}{P(\text{data})} || Bayes, with a parameter in it
\text{posterior} &\propto \text{likelihood} \times \text{prior} || The bottom doesn't depend on $\theta$, so drop it and rescale at the end

# The beta shortcut
A Beta$(a, b)$ prior acts like $a$ successes and $b$ failures that you've already seen.
::steps
\text{prior} &\propto p^{a-1}(1-p)^{b-1} || The beta's shape
\text{likelihood} &\propto p^{k}(1-p)^{m} || $k$ successes, $m$ failures
\text{posterior} &\propto p^{a+k-1}(1-p)^{b+m-1} || Add the powers. That's Beta$(a+k,\; b+m)$
E[p \mid \text{data}] &= \dfrac{a+k}{a+b+k+m} || The mean of that beta
::graph betapost | Grey is what you believed. Blue is what you believe now. Add data and the blue curve leaves the grey one behind.
::predict Two analysts start with different priors, Beta(2, 8) and Beta(8, 2). After 10,000 observations their estimates will be... || still far apart ;; *almost the same ;; both equal to 50% || Ten imaginary observations against ten thousand real ones. Data drowns any reasonable prior.
# It's a weighted average
::steps
\dfrac{a+k}{a+b+n} &= w \cdot \dfrac kn + (1-w)\cdot\dfrac{a}{a+b} || With $w = \dfrac{n}{a+b+n}$
$w$ is the share of the evidence that's real. Every Bayesian answer in an interview has this shape: **data average, pulled towards the prior**.
%% (lambda a,b,k,n: F(a+k,a+b+n)==F(n,a+b+n)*F(k,n)+F(a+b,a+b+n)*F(a,a+b))(2,8,9,15)

::ex Is this trader good? || Traders win 50% of days on average, and most lie between 45% and 55%. A new one wins 14 of their first 20 days. Your estimate?
That spread is like Beta(200, 200), whose standard deviation is about 2.5%. The posterior mean is $214/420 = 51\%$. Not 70%. Twenty days against four hundred imaginary ones barely moves you.
%% near(st.beta(200,200).std(),.025,1e-3) and near(214/420,.5095)

# The normal version
Prior mean $m$ with variance $v$. A measurement $x$ with variance $s^2$. Weight each by its **precision**, one over its variance.
::key
$\text{posterior mean} = \dfrac{m/v + x/s^2}{1/v + 1/s^2}$, and $\dfrac{1}{\text{posterior variance}} = \dfrac1v + \dfrac{1}{s^2}$
::ex Two estimates of volatility || Your model says 20 with standard error 2. The market says 26 with standard error 1. Combine them.
Precisions are $1/4$ and $1$. The mean is $\dfrac{20 \times 0.25 + 26 \times 1}{1.25} = 24.8$. The combined variance is $1/1.25 = 0.8$, smaller than either.
%% near((20*.25+26)/1.25,24.8)

? Prior Beta(1, 9). You see 2 defaults in 10 loans. The posterior mean? || = 0.15 || $3/20$.
::say
"I'd state my prior and its weight, then show the answer under a different one. If the conclusion flips, we need more data, and it's better to know that."
::trap
A prior of exactly zero can never be moved. If you say something is impossible, no evidence will change your mind.
::fill Your turn
? Beta(3, 7) prior, then 6 successes in 10. Posterior mean? = 0.45 || $9/20$.
? Prior mean 0 with variance 1, measurement 6 with variance 2. Posterior mean? = 2 || $(0 + 3)/(1.5)$.
? How many imaginary observations is a Beta(5, 15) worth? = 20 || $a + b$.

@@ bootstrap
goal: Get an error bar when there's no formula ;; Resample correctly when data has memory ;; Know what the bootstrap can't do
# The idea
If you could collect the data again and again, you'd see how much your statistic wobbles. You can't. But your sample is the best picture you have of the population, so draw new samples **from it**, with replacement.
::graph boot s=mean | Twenty daily returns, resampled thousands of times. For the mean, the bootstrap agrees with the formula. For the median there is no simple formula, and it works all the same.
~~~py Every bootstrap looks like this
import numpy as np
rng = np.random.default_rng(1)
x = np.array([-3.1, -2.2, -1.4, -0.6, -0.1, 0.2, 0.5, 0.9, 1.3, 1.8, 2.4, 4.6])

stat = np.median
boot = [stat(rng.choice(x, size=len(x))) for _ in range(5000)]

print("median", round(stat(x), 3))
print("standard error", round(np.std(boot), 3))
print("95% interval", np.round(np.percentile(boot, [2.5, 97.5]), 2))
~~~
Change "np.median" to anything: a Sharpe ratio, a correlation, a 95% VaR. Three lines don't care which.
::predict Why draw **with** replacement? || It's faster ;; *Without it, every resample is the same data ;; To remove outliers || Taking 20 from 20 without replacement returns the same 20 values in a new order, and the statistic never changes.
# How much of the data gets used
::steps The chance a given point is left out
P(\text{missed by one draw}) &= 1 - \tfrac1n || $n$ equal choices
P(\text{missed by all } n) &= \left(1-\tfrac1n\right)^n || Independent draws
&\to e^{-1} \approx 36.8\% || As $n$ grows
So each resample leaves out over a third of the points. Random forests use those left-out points as a free test set.
%% near((1-1/1000)**1000,exp(-1),1e-3)

# Data with memory
Shuffling days one at a time destroys the calm and wild spells. Resample **blocks** of consecutive days instead.
::ex Which resampling? || You want an error bar on the worst 10-day loss in ten years of daily returns. Single days or blocks?
Blocks, longer than ten days. Bad days cluster. Single-day resampling spreads them out and makes ten-day crashes look rarer than they are.
# Where it breaks
::table
Trying to estimate | Does it work? | Why
mean, median, correlation | yes | they depend on the bulk of the data
95% VaR from 1,000 days | roughly | about 50 points inform it
99.9% VaR from 250 days | no | the answer lies beyond your data
the maximum | no | no resample can exceed the largest value you saw
? 500 days of data. How many of them lie beyond the 99% VaR, on average? || = 5 || $1\%$ of 500. That's all the evidence there is.
::trap
The bootstrap measures sampling noise. It says nothing about bias. If the sample missed 2008, every resample misses it too.
::fill Your turn
? Ordered resamples of size 2 from 2 points? = 4 || $2^2$.
? Chance a given point is left out when $n = 3$? = 8/27 ~0.001 || $(2/3)^3$.
? 2,000 resamples. How many lie below the lower end of a 95% interval? = 50 || 2.5% of 2,000.

@@ testing
goal: Run a test in four steps ;; State a p-value correctly under pressure ;; Work out the sample a test needs
need: Standard error || The spread of an estimate, $s/\sqrt n$ for a mean.
# The logic
Assume there's **no effect**. Work out how surprising your data would be. If it's surprising enough, stop believing there's no effect.
::steps Does this strategy make money? 250 days, mean 0.06%, s = 0.8%
H_0 &: \mu = 0 || **1.** The dull explanation
\text{SE} &= \dfrac{0.8}{\sqrt{250}} = 0.0506 || **2.** How much the mean wobbles, in percent
t &= \dfrac{0.06 - 0}{0.0506} = 1.19 || **3.** Distance from dull, in standard errors
P(|t| \ge 1.19) &\approx 24\% || **4.** The p-value, both sides
A useless strategy would look this good (or this bad) in one year out of four. No evidence yet.
%% near(.06/(.8/sqrt(250)),1.186) and near(2*(1-N(1.186)),.2356)

::key What a p-value is
The chance of data at least this extreme, **if there were no effect**.
It is **not** the chance that there's no effect.
::predict A p-value of 0.04 means... || there's a 4% chance the strategy is useless ;; there's a 96% chance it works ;; *a useless strategy would look at least this good 4% of the time || The first two need a prior: how many strategies work in the first place? See the example below.
# Why the difference matters
::ex One strategy in twenty is real || You test 1,000 ideas. 50 are real and you catch 80% of those. You use a 5% level. What share of your "discoveries" are real?
::steps
\text{real and caught} &= 50 \times 0.8 = 40 || Power
\text{useless but flagged} &= 950 \times 0.05 = 47.5 || False alarms
P(\text{real}\mid\text{flagged}) &= \dfrac{40}{87.5} \approx 46\% || Bayes. More than half are wrong, at p < 0.05
%% near(40/87.5,.457)

# Two ways to be wrong
::graph power | The red area is a false alarm. The blue area is a real effect that you catch. Move the line and one improves as the other gets worse. More data improves both.
::table
 | Nothing there | Something there
You say "yes" | **Type I**, false alarm, chance $\alpha$ | right, chance = power
You say "no" | right | **Type II**, missed it
::steps How big a sample do you need?
\delta\sqrt n &= z_{\alpha} + z_{\text{power}} || $\delta$ is the effect in standard deviations
n &= \left(\dfrac{1.645 + 0.842}{\delta}\right)^2 || One-sided 5%, power 80%
\delta = 0.063: \quad n &= \left(\dfrac{2.487}{0.063}\right)^2 \approx 1558 || A Sharpe ratio of 1 is $1/\sqrt{252} = 0.063$ a day. That's over six years
%% near((2.487/.063)**2,1558,2) and near(1/sqrt(252),.063)

So a true Sharpe of 1 needs about six years to prove at this level. Say that when someone shows you eight good months.
? The mean is 3 standard errors above zero. Is the two-sided p-value above or below 1%? Give 1 for above, 0 for below. || = 0 || It's about 0.27%.
%% near(2*(1-N(3)),.0027,1e-4)

::trap
"Not significant" doesn't mean "no effect". It may mean "not enough data". Look at the interval, not just the verdict.
::fill Your turn
? Mean 1.5, $s = 6$, $n = 144$. The t-statistic? = 3 || $1.5/(6/12)$.
? 1,000 useless ideas at a 1% level. Expected false alarms? = 10 || $1000 \times 0.01$.
? Power is 80%. The chance of missing a real effect? = 0.2 || $1 - 0.8$.

@@ multitest
goal: See why the best of many always looks good ;; Apply Bonferroni and Benjamini-Hochberg by hand ;; Ask the one question that deflates a backtest
# Luck, multiplied
::steps Chance of at least one false alarm in $m$ useless tests
P(\text{none}) &= (1-\alpha)^m || Each stays quiet with chance $1-\alpha$
P(\text{at least one}) &= 1 - (1-\alpha)^m || Complement
\alpha = 0.05,\ m = 20: \quad &1 - 0.95^{20} = 64\% || With 100 tests it's 99.4%
%% near(1-.95**20,.6415) and near(1-.95**100,.994)

::graph manytests | A hundred tests, ten of them real. Try each rule and count the grey dots that get through.
::predict With 100 tests and 10 real signals, "each at 5%" lets through about how many false ones? || 0.5 ;; *4.5 ;; 45 || 90 useless tests at 5% each.
# Two repairs
**Bonferroni:** use $\alpha/m$ for each test. The chance of *any* false alarm is then at most $\alpha$. Very strict.
::steps Why it works
P(A_1 \cup \dots \cup A_m) &\le \sum P(A_i) || Chances of a union never exceed the sum
&= m \cdot \dfrac{\alpha}{m} = \alpha || No independence needed

**Benjamini-Hochberg:** accept that a few will be wrong, but control the **share** that are.
::steps Six p-values at 5%: 0.001, 0.009, 0.021, 0.032, 0.041, 0.60
\text{line for rank } i &= \tfrac{i}{6}\times 0.05 || 0.0083, 0.0167, 0.025, 0.033, 0.042, 0.05
0.001 \le 0.0083 &\;\checkmark || Rank 1
0.041 \le 0.042 &\;\checkmark || Rank 5 passes, so check the largest rank that does
0.60 \not\le 0.05 & || Rank 6 fails
\text{accept ranks } 1 \text{ to } 5 & || Everything up to the last pass. Bonferroni, at 0.0083, would keep only 1
%% [p<=(i+1)/6*.05 for i,p in enumerate([.001,.009,.021,.032,.041,.60])]==[True,True,True,True,True,False]

# The best of many backtests
Test $N$ strategies with no skill. Each one's yearly Sharpe over $T$ years has standard deviation about $1/\sqrt T$. The best will be near:
::key
$\text{best Sharpe by luck} \approx \sqrt{\dfrac{2\ln N}{T}}$, a slight over-estimate
::ex A Sharpe of 1.5 || Someone tried 200 settings on 5 years of data and shows you the best, with a Sharpe of 1.5. Impressed?
Luck alone gives up to about $\sqrt{2\ln 200/5} = 1.46$. So it's roughly what you'd expect from pure noise. (The settings are usually similar to each other, which softens this. The question to ask is how many *different* things were tried.)
%% near(sqrt(2*log(200)/5),1.456)

~~~py Check it by simulation
import numpy as np
rng = np.random.default_rng(0)
days, tries = 5 * 252, 200
best = []
for _ in range(300):
    r = rng.normal(0, 0.01, (tries, days))        # no skill at all
    sharpe = r.mean(1) / r.std(1) * 252 ** 0.5
    best.append(sharpe.max())
print("average best Sharpe from pure noise:", round(np.mean(best), 2))
~~~
::say
"How many versions did you try before this one?" Ask it kindly. It's the most useful question in quantitative research.
? 50 tests, and you want at most a 5% chance of any false alarm. Bonferroni's level for each? || = 0.001 || $0.05/50$.
::trap
The tests you ran and forgot count too. So do the ones your colleague ran on the same data.
::fill Your turn
? Expected false alarms in 60 useless tests at 5%? = 3 || $60 \times 0.05$.
? Chance of at least one in 2 useless tests at 10%? = 0.19 || $1 - 0.9^2$.
? BH at 10% with 5 tests. The line for rank 2? = 0.04 || $\frac25 \times 0.1$.

@@ regression
goal: Derive the slope, not just quote it ;; Read a regression table line by line ;; Say what breaks when assumptions fail
need: Covariance || $\text{Cov}(x,y) = E[(x-\bar x)(y-\bar y)]$. Positive when they tend to be high together.
# Best means smallest squared misses
::graph lever | The green lines are the misses. The blue line makes their squares add to as little as possible. Drag the red point far right and see how much power it has.
::steps The slope, from scratch
S(a,b) &= \sum (y_i - a - bx_i)^2 || Total squared miss
\dfrac{\partial S}{\partial a} = -2\sum(y_i - a - bx_i) &= 0 \;\Rightarrow\; a = \bar y - b\bar x || The line passes through the average point
\dfrac{\partial S}{\partial b} = -2\sum x_i(y_i - a - bx_i) &= 0 || The misses are unrelated to $x$
\sum x_i\big((y_i-\bar y) - b(x_i-\bar x)\big) &= 0 || Put in $a$
b &= \dfrac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2} = \dfrac{\text{Cov}(x,y)}{\text{Var}(x)} || Solve for $b$
b &= \rho\,\dfrac{\sigma_y}{\sigma_x} || As $\text{Cov} = \rho\sigma_x\sigma_y$

::predict In the graph, put the red point at the far right but **on** the grey line. What does it do to the slope? || Drags it down ;; *Nothing ;; Doubles it || It has high leverage but no surprise. Influence needs both.
# How much is explained
::steps
\sum(y_i-\bar y)^2 &= \sum(\hat y_i - \bar y)^2 + \sum(y_i-\hat y_i)^2 || Total = explained + left over
R^2 &= 1 - \dfrac{\text{left over}}{\text{total}} || With one input, $R^2 = \rho^2$

# Read the output like a professional
::table A share's daily return on the market's, 500 days
Term | Estimate | Std error | t | What to say
Intercept | 0.01% | 0.05% | 0.2 | no sign of alpha
Market | 1.30 | 0.06 | 21.7 | beta clearly above 1: $(1.30-1)/0.06 = 5$
$R^2$ | 0.49 | | | half the variance is the market's
::steps The slope's error bar
\text{SE}(b) &= \dfrac{s_{\text{miss}}}{\sigma_x\sqrt n} || Less noise, more spread in $x$ and more data all help
::ex Hedge it || You hold £2m of that share. What do you sell, and what's left?
Sell $1.30 \times 2 = £2.6\text{m}$ of the index. The hedged position keeps $\sqrt{1-R^2} = \sqrt{0.51} = 71\%$ of the original volatility. An $R^2$ of a half sounds high, and it still leaves most of the risk.
%% near(sqrt(.51),.714)

# More than one input
::key
$\hat\beta = (X^\top X)^{-1}X^\top y$
Each slope is the effect of its input **with the others held fixed**
# When it goes wrong
::table
Problem | How you'd spot it | What it damages
curved relationship | misses form a curve | the slope itself
uneven noise | misses fan out | the error bars
misses linked in time | misses follow each other | the error bars, badly
inputs that copy each other | slopes swing when you drop one | each slope, not the forecast
one extreme point | the slope changes without it | everything
? $\rho = 0.8$, $\sigma_y = 5$, $\sigma_x = 2$. The slope of $y$ on $x$? || = 2 || $0.8 \times 5/2$.
::trap
Regress one rising price on another and you'll find a wonderful $R^2$ between unrelated things. Use **returns**, not price levels.
::fill Your turn
? Slope 0.5, $\bar x = 10$, $\bar y = 12$. The intercept? = 7 || $12 - 5$.
? A correlation of 0.3. $R^2$? = 0.09 || $0.3^2$.
? Estimate 0.8, standard error 0.2. The t-statistic against 1? = -1 || $(0.8-1)/0.2$.

@@ regression2
goal: Work out the bias from a missing input ;; Explain a slope that changes sign ;; Correct for noisy measurements
need: The slope formula || $b = \text{Cov}(x,y)/\text{Var}(x)$ for one input.
# The slope that changes sign
::graph simpson | All the points together slope up. Now show the groups. Inside every group the slope is down. Slide how much the group matters.
Bigger firms have a higher $x$ and a higher $y$. Leave size out, and $x$ gets the credit for it.
::predict Hospital A cures more patients than hospital B among mild cases **and** among severe cases. Can B have the higher overall rate? || No, that's impossible ;; *Yes, if A takes far more severe cases ;; Only if the data is wrong || That's Simpson's paradox. The mix differs, so the totals compare unlike things.
# Exactly how big is the bias?
::steps The truth is $y = \beta_1 x + \beta_2 z + \varepsilon$, but you leave out $z$
b &= \dfrac{\text{Cov}(x, y)}{\text{Var}(x)} || What you'll estimate
&= \dfrac{\text{Cov}(x,\ \beta_1x + \beta_2 z + \varepsilon)}{\text{Var}(x)} || Put in the truth
&= \beta_1 + \beta_2\,\dfrac{\text{Cov}(x,z)}{\text{Var}(x)} || $\varepsilon$ is unrelated to $x$, so it drops
::key
$\text{bias} = (\text{effect of the missing thing}) \times (\text{slope of the missing thing on } x)$
No bias if either is zero
::ex Does a debt coach help? || Among borrowers, those who saw a debt coach default **more**. Does coaching cause default?
People in trouble see coaches. Trouble raises default ($\beta_2 > 0$) and goes with coaching ($\text{Cov} > 0$). The bias is positive and can hide a real benefit. Compare people in equal trouble, or better, offer coaching at random.
# Noisy inputs shrink slopes
::steps You see $x^* = x + u$, where $u$ is measurement noise
\text{Cov}(x^*, y) &= \text{Cov}(x, y) = \beta\,\text{Var}(x) || The noise is unrelated to $y$
\text{Var}(x^*) &= \text{Var}(x) + \text{Var}(u) || But it adds spread
b &= \beta\,\dfrac{\text{Var}(x)}{\text{Var}(x)+\text{Var}(u)} || Always pulled towards zero

# Inputs that copy each other
::steps
\text{Var}(b_1) &= \dfrac{\sigma^2}{n\,\text{Var}(x_1)} \times \dfrac{1}{1-\rho^2} || $\rho$ is the correlation between the two inputs
\rho = 0.95: \quad \dfrac{1}{1-0.9025} &= 10.3 || Ten times the variance, so error bars 3.2 times wider
%% near(1/(1-.95**2),10.26,.01) and near(sqrt(10.26),3.2,.01)

The forecast can still be fine. It's the *separate* slopes you can't trust.
# Linked misses
Overlapping windows and slow-moving data make the misses follow each other. Ordinary error bars then come out much too small. Use Newey-West errors, or data that doesn't overlap.
? Truth: $y = x + 4z$. $\text{Cov}(x,z) = 0.3$, $\text{Var}(x) = 0.6$. The slope if you omit $z$? || = 3 || $1 + 4 \times 0.5$.
::trap
Adding every input you can find isn't the cure. Controlling for something that $x$ *causes* removes part of the very effect you want to measure.
::fill Your turn
? True slope 6, $\text{Var}(x) = 2$, noise variance 1. The slope you'd see? = 4 || $6 \times 2/3$.
? Two inputs with correlation 0.6. Variance is multiplied by? = 1.5625 ~0.01 || $1/(1-0.36)$.
? The slope of $y$ on $x$ is 0.9 and of $x$ on $y$ is 0.4. $R^2$? = 0.36 || Multiply them.

@@ regularise
goal: Trade a little bias for a lot less noise ;; See why lasso gives exact zeros and ridge doesn't ;; Choose the penalty without cheating
need: Least squares || Choose slopes to minimise $\sum(y_i - \hat y_i)^2$.
# The problem
With many inputs, least squares fits noise as eagerly as signal. So add a cost for large slopes.
::graph shrink | The same four slopes under both penalties. Ridge scales everything down. Lasso subtracts, and slopes hit zero one by one.
::steps Ridge, one input with $\sum x^2 = 1$ and least-squares slope $\hat b$
\min_b\ &(b-\hat b)^2 + \lambda b^2 || Fit cost plus penalty
2(b-\hat b) + 2\lambda b &= 0 || Slope zero
b &= \dfrac{\hat b}{1+\lambda} || Shrinks, but never reaches zero
::steps Lasso, same setting, $\hat b > 0$
\min_b\ &(b-\hat b)^2 + \lambda |b| || The penalty now has a corner at zero
2(b-\hat b) + \lambda &= 0 || For $b > 0$ the penalty's slope is a constant $\lambda$
b &= \hat b - \tfrac{\lambda}{2} || If that's positive. Otherwise the best $b$ is exactly 0

::predict You have 500 inputs and suspect 10 matter. You also need to explain the model to a committee. First try? || Ridge ;; *Lasso ;; Least squares on everything || Lasso sets most slopes to zero, so you can list what's left. If groups of inputs are near copies, mix the two (elastic net), as lasso picks one of each group almost at random.
# Why bias can help
::steps Ridge's error at $\lambda$, with true slope $\beta$ and estimate variance $v$
\text{bias} &= \dfrac{\beta}{1+\lambda} - \beta = -\dfrac{\lambda\beta}{1+\lambda} || Pulled towards zero
\text{variance} &= \dfrac{v}{(1+\lambda)^2} || Shrinking shrinks the noise too
\text{error} &= \dfrac{\lambda^2\beta^2 + v}{(1+\lambda)^2} || Bias squared plus variance
\text{best } \lambda &= \dfrac{v}{\beta^2} || Set the slope in $\lambda$ to zero. More noise, more shrinkage
%% (lambda l: near(sp.nsimplify(sp.solve(sp.diff((l**2*4+3)/(1+l)**2,l),l)[0]),sp.Rational(3,4)))(sp.symbols('l',positive=True))

It is never $\lambda = 0$ when there's any noise. A little shrinkage always helps.
# Choosing the penalty
::graph overfit y=e | Error on the data it saw keeps falling. Error on new data falls and then climbs. You want the bottom of the red curve.
**Cross-validation:** split the data into 5 parts. Fit on 4, score on the fifth, rotate, and average. Do that for each $\lambda$, choose the best, and refit on everything.
::ex Time matters || You predict tomorrow's return. Can you shuffle the days into 5 random parts?
No. You'd train on Wednesday to predict Tuesday. Train on the past and test on what follows, moving the window forward, and leave a gap if your targets overlap.
? 10 penalties, 5 folds, then the final fit. How many models? || = 51 || $10 \times 5 + 1$.
::trap
Scale your inputs first. The penalty treats all slopes alike, so an input measured in pounds is punished differently from the same input in millions.
::fill Your turn
? Ridge, slope 8, $\lambda = 3$? = 2 || $8/4$.
? Lasso, slope 5, $\lambda = 4$? = 3 || $5 - 2$.
? Lasso, slope 1.5, $\lambda = 4$? = 0 || $1.5 - 2$ is below zero, so it stops at 0.

@@ logistic
goal: Move between odds, log-odds and probability ;; Explain a coefficient in one sentence ;; Judge a classifier when defaults are rare
need: Odds || Odds $= p/(1-p)$. A chance of 20% is odds of 0.25, or "1 to 4".
# From a line to a probability
A straight line runs below 0 and above 1. So let the line predict the **log-odds** instead, which can be any number.
::steps
\ln\dfrac{p}{1-p} &= z = \beta_0 + \beta_1 x || Log-odds are linear
\dfrac{p}{1-p} &= e^{z} || Undo the log
p &= e^z - p\,e^z || Multiply out
p &= \dfrac{e^z}{1+e^z} = \dfrac{1}{1+e^{-z}} || Gather $p$
::graph logit | Drag along the curve. The odds multiply by the same amount for each step in x, but the probability moves fastest in the middle.
::predict A coefficient is 0.7, and $e^{0.7} \approx 2$. One more missed payment... || adds 70% to the chance of default ;; doubles the chance of default ;; *doubles the odds of default || Doubling the odds takes 1% to about 2%, but 50% to 67%. "Doubles the chance" is only nearly right when the chance is small.
# How it's fitted
::steps Maximum likelihood again
\ln L &= \sum \big[y_i\ln p_i + (1-y_i)\ln(1-p_i)\big] || $y_i$ is 1 for a default, 0 if not
\dfrac{\partial \ln L}{\partial \beta} &= \sum (y_i - p_i)\,x_i = 0 || A tidy result: misses unrelated to inputs, just as in regression
There's no formula for $\beta$, but the surface has a single peak, so any uphill method finds it. With an intercept in, the model's average $p$ equals the actual default rate.
# Judging it
::graph roc | Slide the cut-off, then switch to the ROC curve. Every cut-off is one point on it.
::table 1,000 loans, 50 defaults, at some cut-off
 | Defaulted | Repaid
Flagged | 35 | 95
Not flagged | 15 | 855
::steps
\text{accuracy} &= \dfrac{35+855}{1000} = 89\% || Sounds good. But flagging nobody scores 95%
\text{recall} &= \dfrac{35}{50} = 70\% || Of the defaults, how many did you catch?
\text{precision} &= \dfrac{35}{130} = 27\% || Of the flags, how many were right?
%% near(35/130,.269) and 35+95+15+855==1000

**AUC** is the chance that a random defaulter scores worse than a random good payer. 0.5 is a coin flip. Credit people quote **Gini** $= 2\,\text{AUC} - 1$.
# Choose the cut-off with money
::ex Where to draw the line || A good loan earns £200. A default costs £3,800. At what default chance do you stop lending?
::steps
(1-p)\times 200 &= p \times 3800 || Break even
p &= \dfrac{200}{4000} = 5\% || Nowhere near 50%

? AUC is 0.8. What's the Gini? || = 0.6 || $1.6 - 1$.
::trap
A model can rank loans perfectly and still get the probabilities wrong. Pricing and capital need the probabilities, so check **calibration** too: of loans given 5%, did about 5% default?
::fill Your turn
? $z = 0$. What is $p$? = 0.5 || $1/(1+1)$.
? Odds of 3. The probability? = 0.75 || $3/4$.
? Odds are 0.1 and a coefficient of $\ln 5$ applies once. New odds? = 0.5 || Multiply by 5.

@@ timeseries
goal: Turn prices into returns that behave ;; Scale volatility through time, and know when you can't ;; Name the patterns real returns share
need: Logs || $\ln(a/b) = \ln a - \ln b$, and for small $x$, $\ln(1+x) \approx x$.
# Prices to returns
::steps Log returns add up
r_t &= \ln\dfrac{P_t}{P_{t-1}} || Definition
r_1 + r_2 + \dots + r_n &= \ln\dfrac{P_1}{P_0} + \ln\dfrac{P_2}{P_1} + \dots || Add them
&= \ln\dfrac{P_n}{P_0} || Everything in the middle cancels
::table Which return?
 | Simple, $P_t/P_{t-1} - 1$ | Log, $\ln(P_t/P_{t-1})$
adds up over time | no | **yes**
adds up across a portfolio | **yes** | no
for a 1% move | 1.000% | 0.995%
for a 50% fall | −50% | −69.3%
%% near(100*log(1.01),.995) and near(100*log(.5),-69.3,.02)

::predict A share falls 20% one day. What rise gets it back? || 20% ;; *25% ;; 22.3% || $1/0.8 = 1.25$. In logs the moves are equal: $-0.223$ and $+0.223$.
# Square root of time
::steps
\text{Var}(r_1+\dots+r_n) &= n\sigma^2 || If the days are independent, variances add
\sigma_n &= \sigma\sqrt n || So volatility grows with the root
1\% \text{ a day} &\to 1\% \times \sqrt{252} = 15.9\% \text{ a year} || 252 trading days
The *mean* grows with $n$ and the volatility with $\sqrt n$. So over a day noise swamps the mean, and over decades the mean wins.
::ex When it fails || Daily returns have autocorrelation $+0.2$. Is the two-day volatility above or below $\sigma\sqrt2$?
$\text{Var}(r_1+r_2) = 2\sigma^2(1 + 0.2)$, so volatility is $\sigma\sqrt{2.4} = 1.55\sigma$ against $1.41\sigma$. Trending returns are riskier over time than they look day by day. This matters for assets whose prices are smoothed, such as property.
%% near(sqrt(2.4),1.549)

# What real returns look like
::graph garch k=5 | Direction is hard to forecast. Size isn't: big moves come in clumps.
::table The usual facts
Fact | What you'd see | Who it hurts
returns barely predict themselves | autocorrelation near 0 | trend followers with high costs
**size** does predict itself | squared returns correlated for weeks | anyone using one fixed volatility
heavy tails | far more 4-sigma days than a bell curve | anyone using normal VaR
crashes are sharper than rallies | negative skew | anyone who sold options
correlation rises in crises | everything falls together | anyone relying on diversification
# Stationary or not
A series is **stationary** if its mean, spread and memory don't drift. Returns roughly are. Prices aren't. Most methods assume it, so difference first, and check.
? 2% a day. Volatility over 25 independent days, in percent? || = 10 || $2 \times 5$.
::trap
Never put prices into a correlation. Two unrelated random walks often show a correlation above 0.7 by accident.
::fill Your turn
? Simple returns of +10% then −10%. Total, in percent? = -1 || $1.1 \times 0.9 = 0.99$.
? 16% a year over 256 trading days. Daily volatility, in percent? = 1 || $16/16$.
? Log returns 0.03, −0.01, 0.02. The total log return? = 0.04 || Add.

@@ arma
goal: Read an autocorrelation plot ;; Forecast an AR(1) and give its error bar ;; Tell slow return from no return
need: Geometric series || $1 + r + r^2 + \dots = \dfrac{1}{1-r}$ when $|r| < 1$.
# One number of memory
$x_t = \phi x_{t-1} + \varepsilon_t$. Today is a share of yesterday plus something new.
::graph ar f=0.8 | Start it far from home and watch it return. Then set the memory to 1 and see it wander off.
::steps Its long-run spread
\text{Var}(x_t) &= \phi^2\,\text{Var}(x_{t-1}) + \sigma^2 || Independent new noise
V &= \phi^2 V + \sigma^2 || Settled, so both sides match
V &= \dfrac{\sigma^2}{1-\phi^2} || Only makes sense if $|\phi| < 1$
::steps Its autocorrelation
\text{Cov}(x_t, x_{t-1}) &= \text{Cov}(\phi x_{t-1} + \varepsilon_t,\ x_{t-1}) = \phi V || The noise is new, so unrelated
\rho_1 &= \phi, \quad \rho_k = \phi^k || Each step back multiplies by $\phi$ again

# Forecasting
::steps
E[x_{t+k}] &= \phi^k x_t || The gap from home shrinks by $\phi$ each step
\text{Var}(x_{t+k}\mid x_t) &= \sigma^2(1 + \phi^2 + \dots + \phi^{2(k-1)}) || Noise piles up, but older noise fades
&= \sigma^2\,\dfrac{1-\phi^{2k}}{1-\phi^2} || Sum of a geometric series. It tends to $V$
\text{half-life} &= \dfrac{\ln 0.5}{\ln\phi} || Solve $\phi^k = \tfrac12$
%% (lambda f,k: near(sum(f**(2*i) for i in range(k)),(1-f**(2*k))/(1-f*f),1e-9))(.8,5)

::predict $\phi$ goes from 0.90 to 0.95. What happens to the half-life? || Grows by about 5% ;; *About doubles ;; Halves || $6.6$ days to $13.5$. Near 1, small changes in $\phi$ matter enormously, and that's just where it's hard to estimate.
%% near(log(.5)/log(.9),6.58,.01) and near(log(.5)/log(.95),13.51,.01)

# The other half: moving averages
An **MA(1)**, $x_t = \varepsilon_t + \theta\varepsilon_{t-1}$, remembers one shock for one step and then forgets it.
::table Which model? Look at the plots
 | Autocorrelation (ACF) | Partial autocorrelation (PACF)
AR(p) | fades slowly | stops dead after lag $p$
MA(q) | stops dead after lag $q$ | fades slowly
ARMA | both fade | both fade
pure noise | nothing outside $\pm 2/\sqrt n$ | same
~~~py Estimate phi with one regression
import numpy as np
rng = np.random.default_rng(3)
x = [0.0]
for _ in range(999):
    x.append(0.9 * x[-1] + rng.normal())
x = np.array(x)

phi = (x[:-1] @ x[1:]) / (x[:-1] @ x[:-1])
print("phi", round(phi, 3))
print("half-life", round(np.log(0.5) / np.log(phi), 1), "days")
~~~
? $\phi = 0.7$, now at 10, long-run mean 0. The forecast 2 steps ahead? || = 4.9 || $10 \times 0.49$.
::trap
You can't tell $\phi = 0.99$ from $\phi = 1$ with a year of data. One comes home and the other never does. If your trade depends on the difference, say so.
::fill Your turn
? $\phi = 0.8$, noise variance 9. Long-run variance? = 25 || $9/0.36$.
? $\rho_1 = 0.6$ in an AR(1). $\rho_2$? = 0.36 || $0.6^2$.
? 2,500 days of noise. Two standard errors for an autocorrelation? = 0.04 || $2/50$.

@@ garch
goal: Update a volatility estimate by hand ;; Forecast volatility several days out ;; Say what GARCH adds and what it misses
need: Variance, not volatility || All the recursions are in variances. Take the square root only at the end.
# Yesterday matters more
::graph garch | Hit it with a shock on day 90. GARCH drifts back to its own long-run level. EWMA has no home and just forgets.
::steps EWMA is a weighted average of all past squared returns
\sigma_t^2 &= \lambda\sigma_{t-1}^2 + (1-\lambda)r_{t-1}^2 || The daily update
&= (1-\lambda)\big(r_{t-1}^2 + \lambda r_{t-2}^2 + \lambda^2 r_{t-3}^2 + \dots\big) || Keep substituting
\text{weights add to} &\ (1-\lambda)\cdot\dfrac{1}{1-\lambda} = 1 || Geometric series
\text{average age} &= \dfrac{1}{1-\lambda} \approx 17 \text{ days at } \lambda = 0.94 || So it listens to about the last month

# GARCH adds a home
::steps Where it settles
\sigma_t^2 &= \omega + \alpha r_{t-1}^2 + \beta\sigma_{t-1}^2 || The model
E[r_{t-1}^2] &= E[\sigma_{t-1}^2] = V || On average the squared return is the variance
V &= \omega + (\alpha+\beta)V || Average both sides
V &= \dfrac{\omega}{1-\alpha-\beta} || Needs $\alpha + \beta < 1$
::steps The forecast $k$ days out
E[\sigma_{t+1}^2] - V &= (\alpha+\beta)(\sigma_t^2 - V) || Subtract $V = \omega + (\alpha+\beta)V$
E[\sigma_{t+k}^2] &= V + (\alpha+\beta)^k(\sigma_t^2 - V) || The gap closes by the same factor each day

::ex A month ahead || Long-run variance 1, today's 4 (so 2% a day). $\alpha + \beta = 0.95$. What's the forecast variance 20 days out?
$1 + 0.95^{20} \times 3 = 1 + 0.358 \times 3 = 2.08$, or 1.44% a day. Scaling today's 2% by $\sqrt{20}$ would overstate the month's risk.
%% near(1+.95**20*3,2.075) and near(sqrt(2.075),1.44)

::predict After one 6% shock on a normally 1% day, EWMA with $\lambda = 0.94$ gives a volatility near... || 1.1% ;; *1.8% ;; 6% || $\sqrt{0.94 + 0.06 \times 36} = \sqrt{3.1} = 1.76\%$. One day, and the risk number jumps by three quarters.
%% near(sqrt(.94+.06*36),1.76)

~~~py Both, side by side
r = [0.5, -0.8, 0.3, -6.0, 1.9, -2.2, 0.7, 0.4]     # daily returns, percent
ewma = garch = 1.0                                   # variances
print("  r    EWMA  GARCH")
for x in r:
    ewma = 0.94 * ewma + 0.06 * x**2
    garch = 0.05 + 0.10 * x**2 + 0.85 * garch
    print(f"{x:5.1f} {ewma**0.5:6.2f} {garch**0.5:6.2f}")
~~~
# What it misses
::table
Real markets | Plain GARCH | Fix
falls raise volatility more than rises | treats both alike, since $r^2$ has no sign | GJR or EGARCH adds a term for falls
still heavy-tailed after scaling | assumes normal shocks | Student-t shocks
jumps before news days | reacts only afterwards | implied volatility from options
? $\omega = 0.03$, $\alpha = 0.07$, $\beta = 0.90$. The long-run variance? || = 1 || $0.03/0.03$.
::trap
Volatility estimates from GARCH react **after** the shock. They'd never have warned you about it.
::fill Your turn
? $\lambda = 0.9$, yesterday's variance 1, yesterday's return 0. Today's variance? = 0.9 || Quiet days pull it down.
? $\alpha+\beta = 0.5$, today's variance 9, long-run 1. Forecast 2 days on? = 3 || $1 + 0.25 \times 8$.
? Long-run variance 2.25, in percent squared. The daily volatility in percent? = 1.5 || Square root.

@@ coint
goal: Tell cointegration from correlation ;; Build and test a spread ;; Plan the exit before the entry
need: Random walk || A path whose steps are independent. It has no level to return to, and its spread grows like $\sqrt t$.
# A dog on a lead
A person wanders, and so does their dog. Neither path is predictable, but the distance between them stays bounded. That's **cointegration**: two series that wander, with a combination that doesn't.
::graph pair | Look at the prices, then the spread. Now set the leftover share to 1 and see a pair with no lead at all.
::table Correlated or cointegrated?
 | Correlation | Cointegration
about | daily **moves** | long-run **levels**
question | do they move together today? | does the gap come back?
can fail while the other holds? | yes: they agree daily, yet drift apart by 0.01% a day | yes: weak daily link, but the gap always closes
::predict Two shares have a return correlation of 0.95. Is the pair safe to trade when the gap widens? || Yes, 0.95 is nearly 1 ;; *Not from that alone ;; Only if both are rising || A tiny, steady difference in their drifts makes the gap grow for ever, while the daily correlation stays at 0.95.
# The two-step test
::steps Engle and Granger
A_t &= \alpha + \beta B_t + e_t || **1.** Regress one price on the other. $\beta$ is the hedge ratio
\Delta e_t &= \gamma\,e_{t-1} + u_t || **2.** Does the leftover come home? You want $\gamma$ clearly below 0
\phi &= 1 + \gamma || The share of the gap still there a day later
\text{half-life} &= \dfrac{\ln 0.5}{\ln(1+\gamma)} || How long you'd wait
The usual t-table doesn't apply in step 2. Under "no cointegration" the statistic follows its own distribution, with a 5% cut-off near $-3.4$ instead of $-1.65$.
~~~py From two prices to a z-score
import numpy as np
rng = np.random.default_rng(5)
n = 750
B = 50 + np.cumsum(rng.normal(0, 0.5, n))
gap = np.zeros(n)
for t in range(1, n):
    gap[t] = 0.92 * gap[t - 1] + rng.normal(0, 0.4)
A = 5 + 1.3 * B + gap

beta, alpha = np.polyfit(B, A, 1)
e = A - alpha - beta * B
de, lag = np.diff(e), e[:-1]
gamma = (lag @ de) / (lag @ lag)
se = np.std(de - gamma * lag) / np.sqrt(lag @ lag)
print("hedge ratio", round(beta, 2))
print("test statistic", round(gamma / se, 1), " (want below -3.4)")
print("half-life", round(np.log(0.5) / np.log(1 + gamma), 1), "days")
print("z-score today", round(e[-1] / e.std(), 2))
~~~
# Is it worth trading?
::ex After costs || The spread has standard deviation £1. You enter at $z = 2$ and leave at 0. Both legs, in and out, cost £0.60 in total. The half-life is 8 days. What do you make?
About $£2 - £0.60 = £1.40$ a round trip. It takes two or three half-lives to fall from 2 towards 0, so perhaps 20 days. That's around 12 round trips a year *if* there were always one waiting. In fact $|z| > 2$ is true about 5% of the time.
# Plan the exit
::table
Exit | Rule | Why
target | $z$ back near 0 | the reason for the trade has gone
stop | $z$ beyond 4 | the link may have broken
time | 3 half-lives passed | it isn't behaving like your model
news | takeover, split, changed business | the history no longer applies
? The spread's $\gamma$ is $-0.5$. What share of a gap is left after 2 days? || = 0.25 || $0.5^2$.
::trap
Search 1,000 pairs and 50 will pass a 5% test with no real link. Start from a reason (same industry, same oil price, same parent), then test.
::fill Your turn
? $A = 80$, $B = 50$, $\beta = 1.5$, $\alpha = 2$. The leftover $e$? = 3 || $80 - 2 - 75$.
? Leftover 3, standard deviation 1.2. The z-score? = 2.5 || $3/1.2$.
? You're short 200 of A with hedge ratio 1.5. How many B do you hold? = 300 || $200 \times 1.5$, bought.
`);
