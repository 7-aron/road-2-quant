/* Going deeper: stage 3, statistics and data. The last header field says which lesson each one follows. */
addLessons(String.raw`
# describe | stats | 3 | Describing data before you model it | 13 | all | stationary
why: Most bad models start with nobody looking at the data. Two minutes of describing it saves two weeks of explaining it.
[bars -4:0.01,-3:0.03,-2:0.08,-1:0.18,0:0.33,1:0.25,2:0.09,3:0.03]
**Centre:** mean, median
**Spread:** standard deviation, interquartile range
**Shape:** skew (lopsided) and kurtosis (fat tails)
>> Start with three questions. Where is the middle, how wide is it, and what shape is it? The mean uses every value, so one crazy number drags it. The median only cares about order, so it barely moves. When the two disagree, that is your first clue that the data is lopsided.
[table What you see,What it often means;Mean far from median,Skew or a few huge values;Kurtosis well above 3,Extreme days are more common than a normal says;Lots of exact zeros,Missing data stored as zero;A flat line for weeks,A stale price nobody updated]
>> Real financial data has habits. Daily share returns have fat tails: moves of five standard deviations, which a normal curve says you'd see once in thousands of years, turn up every few years. A run of identical prices usually means nobody traded, not that nothing happened.
[]
**Quartiles of 2, 4, 5, 7, 9, 12, 30**
Median 7. Lower quartile 4, upper quartile 12. IQR $= 8$
Common outlier rule: outside $[4 - 12,\ 12 + 12] = [-8, 24]$
**30 is flagged. Now ask why, before you delete it.**
>> The usual rule flags anything more than one and a half interquartile ranges beyond the quartiles. But a flag is a question, not a verdict. In risk work the outlier may be the most important day in the whole file.
worked: Salaries in a team: 30, 32, 33, 35 and 170 thousand pounds. The mean is £60,000 and the median is £33,000. "Average pay is £60k" is true and useless, because nobody earns near it. Report the median, and say that one person is far above the rest.
trap: Deleting outliers to make a chart prettier. A 10% daily fall looks like an error until you remember it happened. Check the source first, and write down anything you remove.
? Find the median of 3, 9, 4, 20, 6. || = 6 || Sorted: 3, 4, 6, 9, 20.
? Five values have mean 12. One value of 10 is corrected to 60. What's the new mean? || = 22 || The total rises by 50, and $50/5 = 10$.
? Which one barely changes if the largest value is recorded ten times too big? || Mean ;; Standard deviation ;; *Median ;; Range || The median only uses the order of the values.

# mle | stats | 3 | Maximum likelihood, step by step | 15 | all | estimation
why: This is how nearly every model you'll meet gets its numbers, from default rates to volatility. Interviewers like it because it's short enough to do on a whiteboard.
[flow Write the chance of the data > Take logs > Differentiate > Set to zero > Check it's a maximum]
Likelihood $L(\theta)$: how probable your data is if the parameter is $\theta$
>> Five steps, always the same. Write down how probable your data would be for a given parameter. Take logs, so products become sums. Differentiate, set to zero, and check you've found a top and not a bottom.
[]
**Waiting times 2, 3, 7 from an exponential with rate $\lambda$**
$\ln L = 3\ln\lambda - 12\lambda$
$\dfrac{3}{\lambda} - 12 = 0 \Rightarrow \hat\lambda = \dfrac14$
>> Three waiting times that add to twelve. The density of each is lambda times e to the minus lambda x. Take logs and add. The slope is three over lambda, minus twelve. Set it to zero and lambda is a quarter: one event every four units, which is just one over the average. That's a good sanity check.
[]
**How sure are you?** Look at how sharply the log-likelihood bends at the top.
Standard error $\approx \dfrac{1}{\sqrt{-(\ln L)''}}$
Here $(\ln L)'' = -3/\lambda^2 = -48$, so SE $\approx 0.144$
>> A sharp peak means the data clearly prefers one value. A flat top means many values fit about equally well. The second derivative measures that sharpness. One over its square root gives an approximate standard error. With only three points it's large: nought point one four on an estimate of nought point two five.
worked: You see defaults of 2, 0, 1, 3 and 4 in five years and model them as Poisson with mean $\lambda$. $\ln L = 10\ln\lambda - 5\lambda + \text{const}$. Slope: $10/\lambda - 5 = 0$, so $\hat\lambda = 2$, the average. For the common one-parameter models the answer is usually something you'd have guessed.
trap: Forgetting the edges. For a uniform on $[0, \theta]$ the likelihood is $1/\theta^n$ as long as $\theta$ is at least the biggest value you saw. It has no flat top. The best $\theta$ is the sample maximum, and calculus won't find it.
? You see 4 successes in 25 independent tries. What is the maximum likelihood estimate of the success chance? || = 0.16 || $4/25$.
? Waiting times 1, 4, 5 and 10 come from an exponential. What's the maximum likelihood estimate of the rate? || = 0.2 || One over the mean: $1/5$.
? Values 3, 8, 5 and 6 are drawn from a uniform on $[0, \theta]$. What's the maximum likelihood estimate of $\theta$? || = 8 || The smallest $\theta$ that still allows every value.

# bayesian | stats | 3 | Learning with priors | 14 | all | mle
why: You rarely start from nothing. Bayesian estimates let you combine what you believed with what you've just seen, which is exactly what you do on a trading floor or with a portfolio that has never defaulted.
[flow Prior: what you believed > Data: what you saw > Posterior: what you believe now]
Posterior $\propto$ prior $\times$ likelihood
>> Bayes' rule works for parameters as well as events. Start with a belief spread over the possible values. Multiply by how well each value explains the data. Rescale so it adds to one. That's your new belief.
[]
**The friendly case: a chance $p$ with a Beta prior**
Prior Beta$(a, b)$ acts like $a$ earlier successes and $b$ failures
After $s$ successes and $f$ failures: Beta$(a+s,\ b+f)$, mean $\dfrac{a+s}{a+b+s+f}$
>> For an unknown probability there's a lovely shortcut. Treat your prior as imaginary data. Beta two, eight is like having already seen two successes and eight failures. Then just add the real counts. No integrals needed.
[]
**Averages work the same way (normal data, normal prior)**
Posterior mean = average of prior and data, weighted by precision $= 1/\text{variance}$
>> With normals, each source gets a weight of one over its variance. If your prior has variance four and your data average has variance one, the data gets four times the weight. More data means a smaller variance, so in the end the data always wins.
worked: A new type of loan has had 0 defaults in 50. Maximum likelihood says the default chance is 0, which no risk committee will accept. Similar loans default about 2% of the time, so use a Beta(1, 49) prior. The posterior mean is $\frac{1}{100} = 1\%$. It's an honest number: lower than the prior, but not zero.
trap: Hiding the prior. If your answer depends heavily on it, say so and show the result under two or three reasonable priors. If the answer hardly moves, say that too, because it's good news.
? The prior for a coin's chance of heads is Beta(1, 1). You see 7 heads and 1 tail. What's the posterior mean? || = 0.8 || $(1+7)/(2+8)$.
? Your prior mean is 10 with variance 4. A measurement of 20 has variance 1. What's the posterior mean? || = 18 || Weights 0.25 and 1: $(2.5 + 20)/1.25$.
? As you collect more and more data, what happens to the effect of a reasonable prior? || It grows ;; *It fades away ;; It stays the same ;; It flips sign || The data's precision keeps growing and the prior's doesn't.

# bootstrap | stats | 3 | The bootstrap: error bars for anything | 13 | all | bayesian
why: There's no simple formula for the uncertainty of a median, a Sharpe ratio or a VaR. The bootstrap gives you one with ten lines of code.
[flow Your sample of n > Draw n with replacement > Compute the number > Repeat 5,000 times > Look at the spread]
>> The idea is almost cheeky. Your sample is the best picture you have of the world, so treat it as the world. Draw a new sample from it, the same size, putting each value back after you pick it. Compute your number. Repeat thousands of times. The spread of the answers is your error bar.
[]
~~~
import numpy as np
rng = np.random.default_rng(0)
boot = [np.median(rng.choice(x, len(x))) for _ in range(5000)]
low, high = np.percentile(boot, [2.5, 97.5])
~~~
>> In NumPy, choice draws with replacement by default. The middle ninety five percent of the bootstrap answers is an approximate confidence interval. Swap the median for any statistic you like.
[]
**Each resample misses some points**
$P(\text{a given point is left out}) = \left(1-\frac1n\right)^n \to \frac1e \approx 37\%$
**When it struggles:** extremes (max, 99.9% VaR), tiny samples, data with memory
>> About thirty seven percent of your points are missing from each resample. That fact also powers random forests. But it has limits. It can't imagine a loss worse than the worst you've seen. And if today depends on yesterday, shuffling single days destroys the pattern, so resample whole blocks of days instead.
worked: You have 250 daily P&L values and a historical 99% VaR of £1.2m. Resample 5,000 times and the middle 95% of the answers runs from £0.9m to £1.9m (your own figures will differ). That's the honest message: with one year of data, a 99% VaR rests on two or three bad days and is very uncertain.
trap: Drawing without replacement. If you draw $n$ from $n$ without putting them back, you just get the same data in a new order, and every answer is identical.
? A sample has 3 values. How many ordered resamples of size 3 are there, with replacement? || = 27 || $3^3$.
? You have 2 data points and draw 2 with replacement. What's the chance a given point is left out? || = 0.25 || $(1/2)^2$.
? Daily returns come in calm and wild spells. Which resampling is best for a statistic that depends on those spells? || Single days ;; *Blocks of days in a row ;; Only the worst days ;; Days without replacement || Blocks keep the short-term pattern.

# multitest | stats | 3 | When you test a hundred things | 13 | all | testing
why: Search hard enough and you'll find something, even in noise. Knowing how to correct for that is the difference between a researcher and a storyteller.
[bars 1 test:0.05,5 tests:0.226,10 tests:0.401,20 tests:0.642,50 tests:0.923]
**Chance of at least one false alarm at the 5% level**
>> One test at five percent gives you a one in twenty false alarm. Run fifty independent tests on pure noise and you're over ninety percent likely to find something that looks real. The best of many is always impressive.
[]
**Family-wise error: any false alarm is bad.** Bonferroni: use $\alpha/m$
**False discovery rate: some mistakes are fine.** Benjamini-Hochberg:
Sort the p-values. Find the largest $k$ with $p_{(k)} \le \dfrac{k}{m}\,q$. Accept the first $k$.
>> Two attitudes. If one false alarm would be a disaster, divide your threshold by the number of tests. If you're screening ideas and can live with, say, one in ten being wrong, control the false discovery rate instead. Sort the p-values and compare each one with a rising line.
[table Rank,p-value,Line at q = 10%;1,0.004,0.02;2,0.030,0.04;3,0.055,0.06;4,0.200,0.08;5,0.700,0.10]
Accept the first **three**. Bonferroni at 10% would accept only the first.
>> Five tests, ten percent false discovery rate. The line goes nought point nought two, nought four, nought six and so on. The third p-value is still under its line, so the first three pass. Bonferroni uses nought point nought two for all of them, so only one passes.
worked: A colleague shows you a strategy with a p-value of 0.01. You ask how many versions they tried. "About 80." With 80 independent useless tries, the chance that at least one reaches 0.01 is $1 - 0.99^{80} \approx 55\%$. So it's no evidence at all. Ask them to test the single chosen version on data nobody has touched.
trap: Only counting the tests you wrote down. Every chart you glanced at, every parameter you nudged and every sample period you switched was a test too.
? You run 40 tests and want at most a 2% chance of any false alarm. What threshold does Bonferroni give for each? || = 0.0005 || $0.02/40$.
? You test 200 useless signals at the 5% level. How many do you expect to look significant? || = 10 || $200 \times 0.05$.
? The p-values are 0.001, 0.012, 0.04 and 0.3. How many pass Benjamini-Hochberg at 5%? || = 2 || The lines are 0.0125, 0.025, 0.0375 and 0.05. The first two pass, and the third is just over.

# regression2 | stats | 3 | Regression II: when the slope lies | 16 | all | regression
why: Anyone can call a fitting function. Interviews test whether you can say what's wrong with the answer.
[]
**Leave out something important and the slope absorbs it**
True: $y = \beta x + \gamma z + \text{noise}$, but you regress on $x$ only
Slope you get: $\beta + \gamma\,\dfrac{\text{Cov}(x,z)}{\text{Var}(x)}$
>> This is omitted variable bias. If you leave out something that affects y and is linked to x, then x takes the credit. Ice cream sales predict drownings, because you left out the temperature. The bias is the missing effect times how strongly the two are linked.
[table Problem,What happens,First fix;Inputs nearly identical,Slopes jump around with huge errors,Drop or combine them;Spread changes with x,Standard errors are wrong,Robust standard errors;Errors linked over time,You look far too sure,Newey-West errors;One extreme point,It drags the whole line,Refit without it and compare]
>> Four things to check every time. Twin inputs fight over the credit. Uneven spread and errors that echo through time don't bias the slope, but they make your error bars wrong, usually too small. And a single extreme point can own the line.
[]
**Noise in $x$ shrinks the slope towards zero**
Slope you get $= \beta \times \dfrac{\text{Var}(x)}{\text{Var}(x) + \text{Var}(\text{noise})}$
>> If x is measured with error, the slope comes out too flat. When a third of the variance you see in x is noise, you only get two thirds of the true slope. People often miss this, and it's a great point to raise in an interview.
worked: Regress $y$ on $x$, then $x$ on $y$. Do the slopes multiply to 1? No. They're $\rho\,\sigma_y/\sigma_x$ and $\rho\,\sigma_x/\sigma_y$, so they multiply to $\rho^2$, which is $R^2$. Only a perfect fit gives 1. If the first slope is 0.5 and the second is 0.72, then $R^2 = 0.36$.
trap: Reading a high $R^2$ as proof. Two series that both drift upwards will fit each other beautifully and mean nothing. A good fit isn't a cause, and it isn't a forecast.
? The true model is $y = 2x + 3z$. $\text{Cov}(x,z) = 0.5$ and $\text{Var}(x) = 1$. You leave out $z$. What slope do you get on $x$? || = 3.5 || $2 + 3\times0.5$.
? The true slope is 4. $x$ has variance 3, plus measurement noise of variance 1. What slope do you expect to estimate? || = 3 || $4\times\frac{3}{4}$.
? Regressing $y$ on $x$ gives slope 0.8, and $x$ on $y$ gives 0.45. What's $R^2$? || = 0.36 || The product of the two slopes.

# covmat | maths | 3 | Covariance matrices and Cholesky | 15 | risk,research,trade | linalg
why: Every portfolio risk number and every multi-asset simulation sits on one matrix. When it's broken, everything above it is wrong.
[]
**Risk of a portfolio** $w^\top \Sigma\, w$
$\Sigma_{ij} = \rho_{ij}\,\sigma_i\,\sigma_j$
A valid $\Sigma$ never gives a negative variance: it's **positive semi-definite**
>> Put variances down the diagonal and covariances everywhere else. Then any portfolio's variance is one line: weights, matrix, weights. Since no portfolio can have negative variance, not every table of correlations is allowed.
[]
**Is this possible?** $\rho_{AB} = 0.9,\ \rho_{BC} = 0.9,\ \rho_{AC} = -0.5$
Given $a, b$, the third must be within $ab \pm\sqrt{(1-a^2)(1-b^2)}$
$0.81 \pm 0.19$, so between 0.62 and 1. **Not possible.**
>> If A moves with B, and B moves with C, then A must move with C to some extent. The formula gives the allowed range. This happens in real life when someone types in stressed correlations by hand, and the risk system then reports nonsense.
[]
**Cholesky: $\Sigma = LL^\top$.** Turn independent noise into correlated noise
$x = z_1, \quad y = \rho z_1 + \sqrt{1-\rho^2}\,z_2$
~x = L @ rng.standard_normal(n)~
>> To simulate linked assets, split the matrix into a triangle times its own transpose. For two assets it's simple. The first follows its own noise. The second follows rho of the first's noise, plus enough of its own to bring the variance back to one.
worked: Two assets have volatilities 20% and 10% with correlation 0.5. Weights are 50/50. Variance: $0.25(0.04) + 0.25(0.01) + 2(0.25)(0.5)(0.2)(0.1) = 0.01 + 0.0025 + 0.005 = 0.0175$. Volatility: $\sqrt{0.0175} = 13.2\%$, below the 15% simple average.
trap: More assets than days. With 500 shares and 250 days of data, the sample matrix can't have full rank. Some portfolios will look perfectly riskless. Shrink it towards something simple, or use a factor model.
? Two shares each have variance 0.04 and correlation 0.5. What's the variance of a 50/50 portfolio? || = 0.03 || $0.04\times\frac{1+0.5}{2}$.
? $\rho_{AB} = 0.8$ and $\rho_{BC} = 0.6$. What's the smallest possible $\rho_{AC}$? || = 0 || $0.48 - \sqrt{0.36\times0.64} = 0.48-0.48$.
? How many different correlations are there between 40 assets? || = 780 || $\binom{40}{2}$.

# arma | stats | 3 | Autocorrelation and AR models | 14 | risk,research,trade | timeseries
why: Does today tell you anything about tomorrow? That's the question behind every trading signal and many risk forecasts.
[plot days since the shock > later | *phi 0.9: 1 0.9 0.81 0.73 0.66 0.59 0.53 0.48 0.43 0.39 0.35 | phi 0.5: 1 0.5 0.25 0.125 0.06 0.03 0.015 0.008 0.004 0.002 0.001]
**AR(1):** $x_t = \phi\,x_{t-1} + \varepsilon_t$
>> The simplest model with memory. Today is a fraction phi of yesterday, plus a fresh surprise. A shock fades by the factor phi each day. With phi nought point nine it takes about a week to halve. With nought point five it's gone in a few days.
[]
**Facts to know for $|\phi| < 1$**
Mean 0, variance $\dfrac{\sigma^2}{1-\phi^2}$, correlation at lag $k$ is $\phi^k$
Half-life $= \dfrac{\ln 0.5}{\ln\phi}$. Forecast $k$ steps ahead: $\phi^k x_t$
>> Three formulas worth memorising. Memory makes the long-run spread wider than the daily surprise. The correlation dies away geometrically. And the best forecast shrinks towards the average, so the further out you look, the less today matters.
[table phi,What it is;0,Pure noise: nothing to forecast;between 0 and 1,Mean-reverting level;exactly 1,Random walk: no pull back, variance grows for ever;below 0,Bounces from side to side]
**Prices are close to $\phi = 1$. Returns are close to $\phi = 0$.**
>> When phi is exactly one there's no pull back at all. That's a random walk, and it's roughly how prices behave. Their changes look like noise. This is why you model returns and not price levels.
worked: A spread follows an AR(1) with $\phi = 0.8$ and daily noise of 0.6. Its long-run standard deviation is $0.6/\sqrt{1-0.64} = 0.6/0.6 = 1$. If it's now 2 above normal, tomorrow's forecast is 1.6 and the half-life is $\ln0.5/\ln0.8 = 3.1$ days.
trap: Finding one autocorrelation outside the error bars and building a strategy on it. With 20 lags at the 5% level, you expect one to stick out in pure noise.
? An AR(1) with $\phi = 0.5$ is at 8, with long-run mean 0. What's the forecast 3 steps ahead? || = 1 || $8\times0.5^3$.
? $\phi = 0.6$ and the noise has standard deviation 4. What's the long-run standard deviation? || = 5 || $4/\sqrt{1-0.36}$.
? You have 400 days of pure noise. Roughly how big can an autocorrelation look by chance, at two standard errors? || = 0.1 || $2/\sqrt{400}$.

# garch | risk | 3 | Volatility that changes: EWMA and GARCH | 15 | risk,trade,research | arma
why: Calm days follow calm days and wild days follow wild ones. A risk number that ignores this is too low exactly when it matters.
[plot 30 trading days > now | *Volatility estimate: 1 1 1.05 1 0.95 1 2.6 2.4 2.5 2.3 2.1 2 1.9 1.8 1.7 1.6 1.55 1.5 1.4 1.35 1.3 1.25 1.2 1.2 1.15 1.1 1.1 1.05 1.05 1 | Simple average: 1 1 1 1 1 1 1.2 1.25 1.3 1.35 1.4 1.4 1.4 1.4 1.4 1.4 1.4 1.4 1.4 1.4 1.4 1.4 1.4 1.4 1.4 1.2 1.2 1.1 1.1 1.1]
>> After a shock, volatility jumps and then fades slowly. A plain average over a window is slow to react. Then it drops off a cliff, weeks later, when the shock leaves the window. We want something that reacts at once and forgets gently.
[]
**EWMA:** $\sigma_t^2 = \lambda\,\sigma_{t-1}^2 + (1-\lambda)\,r_{t-1}^2$, often with $\lambda = 0.94$ for daily data
**GARCH(1,1):** $\sigma_t^2 = \omega + \alpha\,r_{t-1}^2 + \beta\,\sigma_{t-1}^2$
>> EWMA keeps ninety four percent of yesterday's variance and mixes in six percent of yesterday's squared return. GARCH adds one more piece, a constant that pulls volatility back towards a long-run level.
[]
**Long-run variance:** $\dfrac{\omega}{1-\alpha-\beta}$
**Persistence:** $\alpha + \beta$. Shocks fade by this factor each day.
$\alpha+\beta = 0.98$ means a half-life of about 34 days
>> Alpha plus beta tells you how long shocks last. Close to one means they linger for weeks. If the sum reaches one there's no long-run level to return to, and with omega at zero you're back to EWMA.
worked: Yesterday's volatility estimate was 1% and the market then fell 3%. EWMA with $\lambda=0.94$: $0.94(1) + 0.06(9) = 1.48$ in squared percent, so the new volatility is $\sqrt{1.48} = 1.22\%$. One bad day raised the risk estimate by 22%.
trap: Thinking GARCH predicts direction. It forecasts the size of moves, not their sign. And mixing units is the most common slip: keep everything in percent squared, or everything in decimals.
? EWMA with $\lambda = 0.9$. Yesterday's variance was 4 and the return was 6, both in percent. What's today's variance? || = 7.2 || $0.9\times4+0.1\times36$.
? GARCH with $\omega = 0.02$, $\alpha = 0.08$, $\beta = 0.90$ in percent squared. What's the long-run variance? || = 1 || $0.02/0.02$.
? What's the long-run volatility, in percent a day, if $\omega = 0.08$, $\alpha = 0.10$ and $\beta = 0.88$? || = 2 || The variance is $0.08/0.02 = 4$.

# coint | stats | 3 | Pairs that move together: cointegration | 14 | research,trade | garch
why: Correlation says two shares move together day by day. Cointegration says they can't drift apart for ever, which is what a pairs trade needs.
[plot time > later | *Share A: 10 10.6 11.1 10.8 11.6 12.4 12.1 12.9 13.6 13.2 14 14.8 | Share B: 10.4 10.4 10.8 11.3 11.4 12 12.6 12.7 13.2 13.8 13.9 14.5]
Each wanders. **The gap keeps coming home.**
>> Think of a person walking a dog on a lead. Both wander, and you can't say where either will end up. But the distance between them stays small. That's cointegration: two series that each wander, with a combination that doesn't.
[flow Regress A on B > Take the leftover spread > Test if it mean-reverts > Trade its extremes]
Spread $= A - \beta B$. Z-score $= \dfrac{\text{spread} - \text{mean}}{\text{sd}}$
>> Engle and Granger's recipe. Regress one price on the other to get the hedge ratio. Look at what's left over. Test whether it comes back to its average, usually with an augmented Dickey-Fuller test. If it does, you trade when it's stretched.
[]
**Spurious regression**
Two independent random walks often show a high $R^2$ and a huge t-statistic.
**The fix:** regress changes, or test the leftovers
>> Here's the danger. Two random walks with nothing to do with each other will often look strongly related, because both drift. Ordinary t-statistics are useless here. That's why you test the leftover spread, with special critical values.
worked: $A = 52$, $B = 40$, hedge ratio 1.2. Spread: $52 - 48 = 4$. Its history has mean 1 and standard deviation 1.5, so $z = 2$. You sell 1 A and buy 1.2 B, and hope the gap closes. The plan must also say when you're wrong, for example if $z$ passes 4 or one company is being taken over.
trap: Choosing the best pair out of 5,000 and then testing it on the same data. The best-looking pair out of thousands is mostly luck. Pick on one period and test on the next.
? $A = 100$, $B = 60$ and the hedge ratio is 1.5. What's the spread $A - \beta B$? || = 10 || $100 - 90$.
? That spread has mean 4 and standard deviation 3. What's the z-score? || = 2 || $(10-4)/3$.
? Which must be true of a cointegrated pair? || Daily returns are perfectly correlated ;; Both prices are constant ;; *Some combination of the prices keeps returning to its average ;; Both prices always rise || Each can wander. The combination can't.

# cleaning | python | 3 | Cleaning market data | 14 | risk,research,dev | pandas
why: You'll spend more of your first year on this than on models. Take-home tasks often hide errors in the data to see whether you look.
[table Check,What you catch;Duplicates and gaps in dates,Double-counted or missing days;Zero or negative prices,Errors or missing values;A return above 20% in a day,Splits and typos;The same price for 10 days,Stale data;Units and currency,Pence shown as pounds]
>> Before you do any analysis, run the same boring list. Are any dates missing or doubled? Are there impossible prices? Any giant one-day moves? Any flat stretches? And is that price in pounds or in pence? London shares are quoted in pence, and that mistake makes you wrong by a factor of a hundred.
[]
~~~
df = df.sort_values("date").drop_duplicates("date")
r = df["close"].pct_change()
print(df["close"].isna().sum(), (r.abs() > 0.2).sum())
stale = df["close"].diff().eq(0).rolling(10).sum().eq(10)
~~~
>> Four lines cover most of it. Sort first, because everything after depends on the order. Then count the problems before you fix anything, so you can report how bad it was.
[]
**A 2-for-1 split:** 100 shares at £50 become 200 at £25
Raw return: $-50\%$. **True return: 0.** Use adjusted prices.
**Filling gaps:** forward-fill prices, never returns, and never from the future
>> When a company splits its shares the price halves overnight, but nobody lost any money. Adjusted prices fix this. For missing days, carrying the last known price forward is acceptable. Filling from the next day is cheating, because you'd be using tomorrow's information.
worked: A file shows a share at 412, 415, 4.18, 420. The return on day three is −99% and on day four about +9,950%. It's a units slip, pounds in a pence file. Multiply it by 100, note the change in a log, and search for the same slip elsewhere in the file, because errors like this rarely come alone.
trap: Fixing data silently. Keep the raw file untouched, do every fix in code, and write down what you changed. If someone asks why your number is different from theirs, you'll need the answer.
? A share closes at £90 and then does a 3-for-1 split with no other news. At what price does it open, in pounds? || = 30 || Three times the shares, a third of the price.
? A missing price is filled from the next day's price. What's wrong with that in a backtest? || Nothing ;; It changes the units ;; *It uses information from the future ;; It makes the file bigger || You couldn't have known it on the day.
? 250 rows are expected and you have 260, all with valid dates. What do you check first? || *Duplicate dates ;; Currency ;; Volatility ;; The model || More rows than days points to duplicates.

# pandas2 | python | 3 | pandas II: groups, joins and rolling windows | 15 | all | cleaning
why: Four operations do most of the work in a real risk script: group, join, roll and reshape.
[]
~~~
g = trades.groupby("desk")["pnl"].agg(["sum", "std", "count"])
trades["share"] = trades["pnl"] / trades.groupby("desk")["pnl"].transform("sum")
~~~
**agg** gives one row per group. **transform** keeps every row.
>> Group by splits the table, does something to each piece and puts it back together. Use agg when you want one row for each desk. Use transform when you want the group's total written next to every trade, for example to work out each trade's share.
[]
~~~
m = trades.merge(limits, on="ticker", how="left", validate="many_to_one")
m[m["max_value"].isna()]      # trades with no limit
~~~
**After every join, compare the number of rows.**
>> A left join keeps all your trades, and shows a gap where there's no limit. The validate option is a gift: it raises an error if the limits table has the same ticker twice, which would quietly double your trades.
[]
~~~
vol = r.rolling(20).std() * 252 ** 0.5
signal = (r.rolling(5).mean() > 0).shift(1)
wide = df.pivot(index="date", columns="ticker", values="ret")
~~~
>> Rolling computes a number over a moving window. The first nineteen values will be empty, and that's correct. Shift by one pushes your signal to the next day, so you only trade on what you knew. Pivot turns a long list into a grid with one column for each share, ready for a correlation matrix.
worked: You need each desk's worst day. ~df.loc[df.groupby("desk")["pnl"].idxmin()]~ finds the row number of the minimum in each group and picks those rows, so you keep the date as well. Using ~.min()~ would give you the loss but not the day it happened.
trap: Joining on a key that isn't unique on either side. If a ticker appears 3 times in one table and 4 times in the other, you get 12 rows for it, and every total is wrong.
? A rolling mean with window 20 runs over 100 rows. How many results aren't empty? || = 81 || $100-19$.
? A key appears 3 times in the left table and 2 times in the right one. How many rows does a join give for that key? || = 6 || Every pair: $3\times2$.
? You want each trade next to its desk's total, without losing any rows. Which do you use? || agg ;; *transform ;; pivot ;; drop_duplicates || transform returns a value for every original row.

# plots | python | 3 | Charts that make the point | 11 | all | pandas2
why: Senior people see your chart for five seconds. Make sure those five seconds are enough.
[table You want to show,Use;Change over time,Line;Comparing a few groups,"Bars, sorted";Shape of one variable,Histogram;Link between two variables,Scatter;Many correlations at once,Heatmap]
>> Choose the chart from the question, not from what looks clever. Time goes on a line. Groups go in bars, sorted by size and not by alphabet. If you want a pie chart, use bars instead, because people judge length far better than angle.
[]
~~~
fig, ax = plt.subplots(figsize=(8, 4))
ax.plot(dates, pnl.cumsum())
ax.axhline(0, lw=0.8, color="grey")
ax.set_title("Most of the year's profit came in two days")
ax.set_ylabel("Cumulative P&L, £m")
~~~
>> The most useful line here is the title. Don't write "cumulative P and L by date". Write what the reader should see. The title carries the message, the label carries the units, and everything else stays out of the way.
[]
**Honest charts**
Bars start at zero. Lines don't have to, but say so.
Prices over many years: use a **log scale**, so equal steps mean equal percentages.
>> Two rules keep you honest. Bars must start at zero, because we read their length. And for long price histories use a log scale. On a normal scale a move from ten to twenty looks tiny next to a hundred to two hundred, though both are a doubling.
worked: You have a year of daily P&L for five desks. Five lines on one chart is spaghetti. Draw five small charts side by side with the same axes, order them by total P&L, and title it with the finding: "Credit lost money in every month since June".
trap: Two different vertical axes on one chart. By choosing the scales you can make any two lines look related, and careful readers know it.
? On a log scale, which gap is the same size as the one from 10 to 20? || 20 to 30 ;; 100 to 110 ;; *50 to 100 ;; 90 to 100 || Equal ratios give equal distances, and both are doublings.
? A bar chart starts at 90. One bar is 95 and the other is 100. How many times taller does the second one look? || = 2 || It shows 10 against 5, though the real difference is about 5%.
? What should the title of a chart in a report say? || The file name ;; The names of the axes ;; *The finding ;; The date || The title is the one part everyone reads.

# sql2 | sql | 3 | SQL II: joins without surprises | 13 | risk,dev,research | sql
why: Most wrong numbers in a database report come from a join that quietly dropped or doubled rows.
[table Join,Keeps;INNER,Only rows that match on both sides;LEFT,"Everything on the left, with NULL where nothing matches";FULL,Everything from both sides;CROSS,Every pair of rows]
>> Picture two lists being matched. An inner join keeps only the matches. A left join keeps your whole first list and leaves blanks. In risk work you usually want the left join, because the row with no match, the trade with no limit, is exactly the one you need to see.
[]
~~~
SELECT t.id, t.ticker
FROM trades t
LEFT JOIN limits l ON l.ticker = t.ticker
WHERE l.ticker IS NULL;
~~~
**NULL is "unknown".** ~= NULL~ is never true. Use ~IS NULL~.
>> This pattern finds what's missing. Left join, then keep only the rows where the right side is blank. Note the words is null. Null means unknown, and you can't say an unknown equals anything, not even another unknown.
[]
**WHERE** filters rows before grouping. **HAVING** filters groups after.
~~~
SELECT desk, SUM(pnl) AS total
FROM daily
WHERE day >= '2026-11-03'
GROUP BY desk
HAVING SUM(pnl) < 0;
~~~
>> The database works in this order: from, where, group by, having, select, order by. So a condition on single rows goes in where, and a condition on a total goes in having. If you know that order, most error messages make sense.
worked: Trades has 1,000 rows. After joining to limits you have 1,040. What happened? Some tickers appear more than once in limits, so those trades were doubled. Check with ~SELECT ticker, COUNT(*) FROM limits GROUP BY ticker HAVING COUNT(*) > 1~. Fix the limits table, or pick one row per ticker, before you join.
trap: Putting a condition on the right-hand table in ~WHERE~ after a ~LEFT JOIN~. It throws away the blanks and quietly turns it into an inner join. Put that condition in the ~ON~ part.
? A left join runs from 8 trades to a limits table. 5 trades match exactly one limit each and 3 match none. How many rows come back? || = 8 || Every trade is kept.
? How many rows would an inner join give for the same tables? || = 5 || Only the matches.
? Table A has 6 rows and table B has 7. How many rows does a cross join give? || = 42 || $6\times7$.

# sql3 | sql | 3 | SQL III: window functions | 14 | risk,dev,research | sql2
why: Running totals, rankings and day-on-day changes are the classic interview questions, and window functions answer all of them.
[]
~~~
SELECT desk, day, pnl,
       SUM(pnl) OVER (PARTITION BY desk ORDER BY day) AS running
FROM daily;
~~~
**GROUP BY** squashes rows. **OVER** keeps every row and adds a column.
>> A window function looks at a group of rows while keeping each one. Partition by says which rows belong together. Order by says in what order to move through them. With both, a sum becomes a running total.
[table Function,Gives you;ROW_NUMBER(),1 2 3 4 with no ties;RANK(),1 2 2 4 (ties share and leave a gap);DENSE_RANK(),1 2 2 3 (ties share with no gap);LAG(pnl),The previous row's value]
>> Learn these four. The three ranking functions only differ in how they treat ties, and interviewers love to ask about it. Lag fetches the previous row, so today minus lag is the daily change.
[]
~~~
WITH ranked AS (
  SELECT desk, day, pnl,
         ROW_NUMBER() OVER (PARTITION BY desk ORDER BY pnl) AS rn
  FROM daily)
SELECT desk, day, pnl FROM ranked WHERE rn = 1;
~~~
>> The most asked SQL question of all: the top row for each group. Number the rows inside each group, then keep number one. You need the with step, because you can't use a window function directly in where.
worked: Find every day on which a desk lost money twice in a row. In a ~WITH~ step, select ~pnl~ and ~LAG(pnl) OVER (PARTITION BY desk ORDER BY day) AS prev~. Then keep the rows where ~pnl < 0 AND prev < 0~. The first day of each desk has no previous row, so ~prev~ is NULL and the row drops out, which is what you want.
trap: Leaving out ~PARTITION BY~. The running total then carries on from one desk into the next, and the numbers look plausible enough that nobody notices.
? The scores are 50, 40, 40, 30, ranked from high to low. What does ~RANK()~ give the 30? || = 4 || The two 40s share rank 2 and rank 3 is skipped.
? And what does ~DENSE_RANK()~ give it? || = 3 || No gap after the tie.
? Daily P&L is 5, −2, 4. What's the running total on day 3? || = 7 || $5-2+4$.

# logistic | ml | 3 | Logistic regression: predicting yes or no | 14 | risk,research | sql3
why: Default or not, fraud or not, up or down. This is the first model to reach for, and banks have used it for credit scores for decades because people can explain it.
[plot score −4 > score +4 | *Probability: 0.018 0.03 0.047 0.076 0.119 0.182 0.269 0.378 0.5 0.622 0.731 0.818 0.881 0.924 0.953 0.97 0.982]
$p = \dfrac{1}{1+e^{-z}}, \quad z = \beta_0 + \beta_1x_1 + \dots$
>> A straight line can give you a probability of a hundred and thirty percent. So we pass the line through an S-shaped curve that stays between nought and one. A score of zero is fifty fifty. Large positive scores approach one.
[]
**Odds** $= \dfrac{p}{1-p}$, and $\ln(\text{odds}) = z$
Raise $x_1$ by 1 and the odds are multiplied by $e^{\beta_1}$
$\beta_1 = 0.7$: the odds roughly **double**
>> The model is a straight line for the log of the odds. That gives each coefficient a plain meaning: one more unit multiplies the odds by e to the beta. Be careful, it's the odds that double, not the probability.
[table ,Predicted default,Predicted fine;Did default,40 (true positive),10 (missed);Didn't,30 (false alarm),920]
**Precision** $40/70 = 57\%$. **Recall** $40/50 = 80\%$. Accuracy 96%, which says very little.
>> Choose a cut-off and you get four kinds of outcome. Precision asks: of those I flagged, how many were right? Recall asks: of the real defaults, how many did I catch? With rare events, accuracy is a trap. Saying nobody ever defaults would score ninety five percent here.
worked: A model has $z = -3 + 0.5\times(\text{missed payments})$. With no missed payments: $p = 1/(1+e^3) = 4.7\%$. With 4 missed payments $z = -1$ and $p = 26.9\%$. With 6 it's exactly 50%. Each missed payment multiplies the odds by $e^{0.5} = 1.65$.
trap: Using a 0.5 cut-off by habit. If missing a default costs ten times as much as turning away a good customer, the best cut-off is far lower: flag when $p > \frac{1}{1+10} \approx 9\%$.
? The odds of default are 1 to 4. What's the probability? || = 0.2 || $1/(1+4)$.
? A model flags 50 loans and 20 of them default. In total 25 loans default. What's the recall? || = 0.8 || $20/25$.
? A coefficient is $\ln 3$. Odds are 0.5 before $x$ goes up by 1. What's the probability afterwards? || = 0.6 || The odds become 1.5, and $1.5/2.5 = 0.6$.

# regularise | ml | 3 | Ridge, lasso and cross-validation | 14 | research,risk | ml
why: Financial data is mostly noise. Models that are allowed to fit freely will fit the noise, so you put them on a budget.
[]
**Ridge:** minimise $\sum(y-\hat y)^2 + \lambda\sum\beta^2$
**Lasso:** minimise $\sum(y-\hat y)^2 + \lambda\sum|\beta|$
Bigger $\lambda$ = smaller coefficients = more bias, less variance
>> Both add a price for big coefficients. Ridge charges the square, so everything shrinks but nothing quite reaches zero. Lasso charges the size, and that has a sharp corner, so weak inputs drop to exactly zero. Lasso chooses variables. Ridge shares the credit.
[fn ucurve 0 3]
>> With no penalty you fit the noise. With a huge penalty you ignore the data. The error on new data is lowest somewhere in between, and cross-validation is how you find it.
[flow Split into 5 parts in time order > Train on the past > Test on the next part > Move forward > Average the scores]
**For time series: never shuffle.** Always test on data that comes later.
>> Ordinary cross-validation shuffles the rows. With market data that lets the model peek at the future. Walk forward instead: train on the first part, test on the next, and roll on. Leave a gap between the two if your target overlaps in time.
worked: One input, already scaled so that $\sum x^2 = 1$, with least-squares slope 3. Ridge with penalty $\lambda$ gives $3/(1+\lambda)$: with $\lambda = 0.5$ that's 2. Lasso takes $\lambda/2$ off instead: with $\lambda = 2$ that's 2, and with $\lambda = 6$ or more it's exactly 0.
trap: Forgetting to put the inputs on the same scale first. The penalty treats a coefficient on "income in pounds" and one on "income in thousands" completely differently. Standardise, using the training data only.
? One input has $\sum x^2 = 1$ and least-squares slope 6. What does ridge give with $\lambda = 2$? || = 2 || $6/(1+2)$.
? You have 200 inputs and believe only a few matter. Which do you try first? || Ridge ;; *Lasso ;; No penalty ;; More inputs || Lasso sets weak coefficients to exactly zero.
? You use 5-fold cross-validation to compare 8 penalty values. How many models do you fit before the final one? || = 40 || $5\times8$.

# trees | ml | 3 | Trees, forests and boosting | 14 | research,risk | regularise
why: On tables of data, tree models are usually the ones to beat. You should know how they work, and when a regression is still the better choice.
[split All loans; over 2 missed:Risky group:30% default; 2 or fewer:Safer group:2% default]
**A tree** asks yes-or-no questions and picks the split that separates best
>> A decision tree plays twenty questions with your data. At each step it tries every question and keeps the one that makes the groups most different. One tree is easy to read, but let it grow deep and it memorises the training set.
[table ,Random forest,Boosting;How,"Many deep trees, each on a random resample",Small trees one after another;Each tree,Votes independently,Fixes the errors left so far;Main effect,Cuts variance,Cuts bias;Risk,Hard to break,Overfits if you don't stop it]
>> Two ways to combine trees. A forest grows hundreds of different trees and averages them, so their individual mistakes cancel. Boosting builds them in sequence, each one working on what the previous ones got wrong. Boosting is often stronger, but you must control the learning rate and stop early.
[]
**Averaging $n$ trees, each with variance $\sigma^2$ and correlation $\rho$**
$\text{Var} = \rho\sigma^2 + \dfrac{1-\rho}{n}\sigma^2$
More trees kill only the second part. **So make the trees different.**
>> This formula explains the whole design. If the trees all agree, averaging does nothing. That's why a forest gives each split only a random handful of inputs. It makes each tree a bit worse and the average much better. The same formula explains diversification.
worked: Gini impurity of a group with a share $p$ of defaults is $2p(1-p)$. A group of 100 with 20 defaults has $0.32$. A split gives 50 loans with 18 defaults ($0.4608$) and 50 with 2 ($0.0768$). Weighted average $0.2688$, so the split improves impurity by $0.0512$. The tree compares that number across every possible split.
trap: Trusting "feature importance" as an explanation of cause. It says what the model used. Two linked inputs share the credit in arbitrary ways, and inputs with many different values look better than they are.
? What's the Gini impurity $2p(1-p)$ of a group with half defaults? || = 0.5 || $2\times0.5\times0.5$, the worst case.
? Trees each have variance 1 and correlation 0.3. With infinitely many trees, what's the variance of the average? || = 0.3 || Only the shared part is left.
? What does each new tree in boosting try to predict? || The original target again ;; A random target ;; *The errors left by the trees so far ;; The average || Each step corrects what remains.
`);
