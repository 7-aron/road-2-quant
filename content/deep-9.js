/* Chapter 9: risk. */
addDeep(String.raw`
@@ varmethods
goal: Build one VaR three ways and explain why they differ ;; Work out expected shortfall by hand ;; Split a total VaR back into its desks
need: Percentiles || The 99% VaR is the loss that's exceeded on 1% of days. $z_{0.99} = 2.326$ and $z_{0.95} = 1.645$.
# What the number claims
"One-day 99% VaR is £2m" means: on 99 days in 100 we expect to lose **less** than £2m. It says nothing about how bad the other day is. That's what **expected shortfall** (ES) adds: the average loss on the days beyond VaR.
::graph varhist | 500 simulated days. Red days are worse than VaR. Switch between heavy tails and a bell curve, then push the confidence up and watch the two VaRs part.
# Method 1: a formula
::steps Two positions, 95% one-day VaR
\sigma_A = 10\text{m} \times 2\% &= £200\text{k} || Share A: £10m at 2% a day
\sigma_B = 5\text{m} \times 3\% &= £150\text{k} || Share B: £5m at 3% a day
\sigma_P^2 &= 200^2 + 150^2 + 2(0.3)(200)(150) || Correlation 0.3
&= 40000 + 22500 + 18000 = 80500 || So $\sigma_P = £283.7\text{k}$
\text{VaR} &= 1.645 \times 283.7 = £467\text{k} || Against $329 + 247 = £576\text{k}$ if you just added them
%% near(sqrt(80500),283.7,.05) and near(1.645*sqrt(80500),466.7,.1) and near(1.645*350,575.75)

The £109k saved is the **diversification benefit**. It rests entirely on that 0.3, which tends to rise towards 1 when you need it most.
# Method 2: replay history
::steps Ten worst of 500 days, in £k: 940, 810, 700, 655, 620, 590, 575, 560, 552, 547
500 \times 1\% &= 5 || Five days should be worse than the 99% VaR
\text{VaR}_{99\%} &= £590\text{k} || So take the sixth worst (some firms take the fifth: say which)
\text{ES}_{99\%} &= \dfrac{940+810+700+655+620}{5} = £745\text{k} || Average of the five beyond it
%% (940+810+700+655+620)/5==745

::predict Tomorrow the day with the £940k loss drops out of the 500-day window, and nothing else changes. What happens to VaR? || Nothing ;; *It falls, though today's risk is the same ;; It rises || The sixth worst becomes the seventh worst, so £575k. That's a **ghost effect**: the number moves because of something that happened two years ago.
# Method 3: simulate
~~~py All three on the same book
import numpy as np
rng = np.random.default_rng(4)
w = np.array([10e6, 5e6])                                # £ held
C = np.array([[1, .3], [.3, 1]]) * np.outer([.02, .03], [.02, .03])

# "History": 500 days with heavier tails than a bell curve
t = rng.multivariate_normal([0, 0], C, 500) / np.sqrt(rng.chisquare(4, (500, 1)) / 4)
hist = t * np.sqrt(2 / 4) @ w

z = 2.326
S = np.cov((t * np.sqrt(2 / 4)).T)
sims = rng.multivariate_normal([0, 0], S, 100_000) @ w
for name, x in [("historical", hist), ("simulated", sims)]:
    v = -np.quantile(x, 0.01)
    print(f"{name:11s} VaR £{v/1e3:5.0f}k  ES £{-x[x < -v].mean()/1e3:5.0f}k")
print(f"formula     VaR £{z * np.sqrt(w @ S @ w)/1e3:5.0f}k")
~~~
The formula and the simulation agree, because both assume a bell curve. History carries the fat tail.
::table Choosing
Method | Good at | Bad at
Formula | speed, seeing what drives risk | options, fat tails
Historical | real tails, no distribution to defend | anything that hasn't happened yet
Monte Carlo | options, long horizons, any shape | slow, and only as good as its assumptions
# Where the risk comes from
::steps Component VaR for position A
\text{share of A} &= \dfrac{\text{Cov}(A, P)}{\sigma_P^2} = \dfrac{200^2 + 0.3(200)(150)}{80500} || A's own variance plus its half of the cross term
&= \dfrac{49000}{80500} = 61\% || B's is 39%, and they add to 100%
%% near(49000/80500,.6087)

# Options: the short cut and its limit
::steps Short 100 calls-worth of gamma: $\Delta = 50$, $\Gamma = -8$
\delta S = -5: \quad &50(-5) + \tfrac12(-8)(25) = -250 - 100 = -350 || Delta alone said −250
\delta S = +15: \quad &50(15) + \tfrac12(-8)(225) = 750 - 900 = -150 || A big **rise** loses money too
Delta alone would call that second move a £750 gain. That's how a short-gamma book hides its risk.
%% 50*-5+.5*-8*25==-350 and 50*15+.5*-8*225==-150

? Portfolio standard deviation £2m a day. The one-day 99% normal VaR in £m, to 2 decimals? || = 4.65 ~0.01 || $2.326 \times 2$.
::trap
Scaling one-day VaR by $\sqrt{10}$ to get ten days assumes independent days, a fixed position and no fat tails. State it as an approximation.
::fill Your turn
? 1,000 days at 99%. How many losses go beyond VaR? = 10 || 1%.
? Losses beyond VaR are 4, 5 and 9. The ES? = 6 || Their average.
? Two desks have VaRs of 5 and 12, uncorrelated and normal. Combined? = 13 || $\sqrt{25+144}$.

@@ tails
goal: Show how wrong a bell curve is far out ;; Use a power law on a real question ;; Stretch a tail with extreme value theory, and stay humble
# The same four standard deviations
::graph tails | The vertical scale is a log, so each gridline is 100 times rarer. Drag the loss out and compare the words underneath.
::predict Going from 3 to 6 standard deviations, how much rarer does each curve say it gets? || Both about 8 times ;; *Over a million times for the bell curve, about ten for a heavy tail ;; Both about a million times || A bell curve falls like $e^{-x^2/2}$. A power law falls like $x^{-\alpha}$. That's a different world.
%% (1-N(3))/st.norm.sf(6)>1e6

# Power laws
::steps From one known point to another
P(L > x) &= C x^{-\alpha} || The power-law tail
\dfrac{P(L > 2x)}{P(L>x)} &= \dfrac{(2x)^{-\alpha}}{x^{-\alpha}} = 2^{-\alpha} || $C$ and $x$ cancel
\alpha = 3: \quad &2^{-3} = \tfrac18 || Double the loss, one eighth the chance, at any size
::ex Loss once a decade || Losses above £4m happen 1% of the time, and the tail exponent is 3. What loss is exceeded 0.1% of the time?
::steps
\left(\dfrac{x}{4}\right)^{-3} &= \dfrac{0.1\%}{1\%} = \dfrac1{10} || Ten times rarer
x &= 4 \times 10^{1/3} = 4 \times 2.154 = £8.6\text{m} || A bell curve would say about £5.3m
%% near(4*10**(1/3),8.618) and near(4*st.norm.ppf(.999)/st.norm.ppf(.99),5.31,.01)

# Which moments exist
If $\alpha \le 2$ the variance is infinite. If $\alpha \le 4$ the kurtosis is. With daily share returns near 3, a sample kurtosis never settles, however much data you collect.
::steps Why the mean needs $\alpha > 1$
E[L] &= \int_1^\infty x \cdot \alpha x^{-\alpha-1}\,dx || Density is minus the slope of $x^{-\alpha}$
&= \alpha\int_1^\infty x^{-\alpha}\,dx = \dfrac{\alpha}{\alpha-1} || Finite only when $\alpha > 1$

# Estimate the exponent: Hill
::steps The likeliest $\alpha$ for losses beyond a threshold $u$
\ln L &= \sum\left(\ln\alpha + \alpha\ln u - (\alpha+1)\ln x_i\right) || Log of $k$ power-law densities
\dfrac k\alpha &= \sum \ln\dfrac{x_i}{u} || Slope zero
\hat\alpha &= \dfrac{k}{\sum\ln(x_i/u)} || One over the average log excess
::ex By hand || Losses beyond £2m were 2.2, 2.6, 3.0 and 5.0. Estimate the exponent.
Logs of the ratios: $0.095 + 0.262 + 0.405 + 0.916 = 1.679$. So $\hat\alpha = 4/1.679 = 2.4$. From four points, that's a hint, not a fact.
%% near(4/sum(log(x/2) for x in [2.2,2.6,3,5]),2.383,.01)

# Extreme value theory
Beyond a high threshold, almost any tail looks like one family, the **generalised Pareto**. Its shape $\xi$ is $1/\alpha$ for power laws and 0 for thin tails.
::key VaR by peaks over threshold
$\text{VaR}_q = u + \dfrac{\beta}{\xi}\left[\left(\dfrac{n}{k}(1-q)\right)^{-\xi} - 1\right]$, with $k$ of $n$ losses above $u$
~~~py Try three thresholds, not one
import numpy as np
rng = np.random.default_rng(8)
loss = np.sort(rng.standard_t(3, 2500))[::-1]        # ten years, true index 3
for k in (50, 100, 250):
    u = loss[k]
    alpha = k / np.log(loss[:k] / u).sum()
    v = u * (k / 2500 / 0.001) ** (1 / alpha)        # 99.9% by power law
    print(f"top {k:3d}: from {u:4.2f}  exponent {alpha:4.2f}  99.9% VaR {v:5.1f}")
print("true 99.9% VaR: 10.2")
~~~
%% near(st.t.ppf(.999,3),10.21,.01)

The exponent drifts as you go further in, because the middle of the data isn't in the tail. Show all three and say what you'd use.
? A tail exponent of 2. Triple the loss. By what factor does the chance fall? || = 9 || $3^2$.
::say
"I wouldn't quote a 99.9% loss from three years of data as a fact. I'd fit the tail, show the range across thresholds, and set a stress scenario beside it."
::trap
"A 25-sigma event" isn't bad luck. It means the model that supplied the sigma was wrong.
::fill Your turn
? $P(L > 10) = 2\%$, exponent 3. $P(L > 20)$ in percent? = 0.25 || Divide by 8.
? Exponent 4. The mean of the power law starting at 1? = 4/3 ~0.005 || $\alpha/(\alpha-1)$.
? 5 excesses with log ratios adding to 2. $\hat\alpha$? = 2.5 || $5/2$.

@@ backtestvar
goal: Count breaches and judge them with a binomial ;; Run the two classic tests by hand ;; Handle a limit breach like a professional
need: Binomial || $P(k \text{ of } n) = \binom nk p^k(1-p)^{n-k}$, mean $np$, variance $np(1-p)$.
# How many breaches is too many?
::graph breach | Set the real risk 40% above what the model thinks, then look at a few years. Then set it right again, but add a wild spell.
::steps A correct 99% VaR over 250 days
\text{expected} &= 250 \times 0.01 = 2.5 || Mean
\text{sd} &= \sqrt{250 \times 0.01 \times 0.99} = 1.57 || Binomial spread
P(\ge 5) &= 10.8\% || A good model still turns yellow in one year out of nine
P(\ge 10) &= 0.03\% || But almost never red
%% near(1-st.binom.cdf(4,250,.01),.108) and near(1-st.binom.cdf(9,250,.01),.0003,1e-4) and near(sqrt(2.475),1.573)

::predict A model has had no breaches of its 99% VaR in 4 years. The best comment? || Excellent model ;; *Probably too cautious. Check it ;; It proves nothing || $0.99^{1000} = 0.004\%$. A VaR that's never broken is too high, so capital is being wasted and nobody will trust it as a warning.
%% 0.99**1000<5e-5

# Test 1: the right number? (Kupiec)
Compare how likely the data is under the model's 1% with how likely it is under the rate you actually saw.
::steps 7 breaches in 250 days
\hat p &= 7/250 = 2.8\% || What happened
LR &= -2\ln\dfrac{0.01^7\,0.99^{243}}{0.028^7\,0.972^{243}} || Twice the log of the likelihood ratio
&= -2\left[7\ln\tfrac{0.01}{0.028} + 243\ln\tfrac{0.99}{0.972}\right] = 5.50 || Take logs
&> 3.84 \Rightarrow \text{reject at } 5\% || Chi-squared, one degree of freedom
%% near(-2*(7*log(.01/.028)+243*log(.99/.972)),5.497,.005) and near(st.chi2.ppf(.95,1),3.84,.01)

# Test 2: do they come in clumps? (Christoffersen)
Compare the chance of a breach the day after a breach with the chance on other days. If they differ, the model reacts too slowly.
::ex Same count, different story || Two models each had 5 breaches. In A they were on days 12, 61, 118, 170 and 233. In B they were on days 90, 91, 93, 94 and 97. Which worries you?
B. In A a breach tells you nothing about tomorrow. In B, after one breach the next day was a breach 2 times out of 5. Volatility rose and the model didn't notice. A faster-reacting volatility (EWMA or GARCH) is the fix.
# Beyond VaR: stress
::table Three kinds
Kind | Question | Example
historical | what if 2008 happened to today's book? | replay the moves of autumn 2008
hypothetical | what if this happened? | rates +2 points, shares −30%, spreads double
reverse | what would sink us? | work back from a loss equal to our capital
::steps A stress by hand: £50m shares with beta 1.2, £80m bonds with duration 6
\text{shares} &= 50 \times 1.2 \times (-30\%) = -£18\text{m} || Market falls 30%
\text{bonds} &= -80 \times 6 \times 1\% = -£4.8\text{m} || Yields rise 1 point
\text{total} &= -£22.8\text{m} || Add. In a stress, don't take credit for diversification
%% near(50*1.2*-.3-80*6*.01,-22.8)

? A 97.5% VaR, 400 days. Breaches expected? || = 10 || $400 \times 0.025$.
::say
"I'd check the position and the prices first, because half of all breaches are data. If it's real I'd tell the desk head and my manager straight away, agree a plan and a time, and write it down."
::trap
Don't blame every breach on the model. Check whether the loss came from market moves on yesterday's positions, or from new trades and fees. Compare like with like.
::fill Your turn
? Standard deviation of breaches for a 95% VaR over 400 days? = 4.36 ~0.01 || $\sqrt{400 \times 0.05 \times 0.95}$.
? Chance of no breach in 5 days at 99%, to 3 decimals? = 0.951 ~0.001 || $0.99^5$.
? £10m of bonds, duration 7, yields up 2 points. Loss in £m? = 1.4 || $10 \times 7 \times 0.02$.

@@ credit
goal: Build expected loss from its three parts ;; Show why correlation, not average, breaks banks ;; Turn a spread into a default chance
need: Normal quantiles || $N(x)$ is the bell curve's running total. $N^{-1}(p)$ goes backwards from a chance to a value.
# Three numbers
::table
Symbol | Question | Typical driver
PD | will they default this year? | income, debt, the economy
LGD | if so, what share do we lose? | collateral, seniority
EAD | how much will they owe by then? | undrawn limits get drawn down
::key
$\text{EL} = PD \times LGD \times EAD$
::steps EAD is more than today's balance
\text{limit } £10\text{k}, &\text{ drawn } £4\text{k} || A credit card
EAD &= 4 + 0.6 \times (10 - 4) = £7.6\text{k} || People in trouble use, say, 60% of what's left
EL &= 0.03 \times 0.8 \times 7600 = £182 || PD 3%, LGD 80%
%% near(.03*.8*7600,182.4)

The interest rate must cover EL. **Capital** covers the bad years, when losses run above it.
# Survival over years
::steps Yearly PDs of 2%, 3% and 5%
P(\text{survive 3 years}) &= 0.98 \times 0.97 \times 0.95 = 0.903 || Multiply survival
P(\text{default within 3}) &= 9.7\% || Complement
P(\text{default in year 3}) &= 0.98 \times 0.97 \times 0.05 = 4.75\% || Must survive two years first
%% near(.98*.97*.95,.9031) and near(.98*.97*.05,.0475)

# The whole book
::predict A bank has 1,000 loans, each with a 2% default chance. In which case is a year with 100 defaults plausible? || When they're independent ;; *When they share the same economy ;; Neither || Independent: mean 20, standard deviation 4.4, so 100 is 18 standard deviations away. With a shared economy it's a bad recession.
%% near(sqrt(1000*.02*.98),4.427)
::graph loanloss | Slide the correlation. The average doesn't move. The bad years do.
::steps Vasicek's one-factor model
A_i &= \sqrt\rho\,M + \sqrt{1-\rho}\,\varepsilon_i || Each firm's health = the economy + its own luck
\text{default} &\iff A_i < N^{-1}(PD) || Bad enough health
P(\text{default}\mid M) &= N\!\left(\dfrac{N^{-1}(PD) - \sqrt\rho\,M}{\sqrt{1-\rho}}\right) || Given the economy, solve for $\varepsilon_i$
M &= -N^{-1}(0.999) || Put in a 1-in-1,000 bad economy
\text{bad-year rate} &= N\!\left(\dfrac{N^{-1}(PD) + \sqrt\rho\,N^{-1}(0.999)}{\sqrt{1-\rho}}\right) || This formula sits inside the Basel capital rules
::ex Put numbers in || PD 1%, correlation 0.2. How bad is the 1-in-1,000 year?
$\dfrac{-2.326 + 0.447 \times 3.090}{0.894} = -1.056$, and $N(-1.056) = 14.6\%$. Fifteen times the average.
%% near(N((st.norm.ppf(.01)+sqrt(.2)*st.norm.ppf(.999))/sqrt(.8)),.1455,.002)

# What spreads say
::steps A bond pays 1.8% above the risk-free rate. LGD is 60%
\text{spread} &\approx PD \times LGD || Extra yield pays for expected loss
PD &\approx \dfrac{1.8\%}{0.6} = 3\% || Per year
That's a **risk-neutral** PD. It includes a reward for bearing risk, so it's usually well above the rate at which such firms really default.
? PD 4%, LGD 50%, EAD £200k. Expected loss in £? || = 4000 || $0.04 \times 0.5 \times 200000$.
::trap
Low average losses for years don't show a safe book. With correlation, most years look better than average and a few look terrible.
::fill Your turn
? 90% survival over a year, twice. Chance of default within two years? = 0.19 || $1 - 0.81$.
? Limit 20, drawn 12, 50% of the rest gets used. EAD? = 16 || $12 + 4$.
? Spread 2.4%, LGD 40%. Implied yearly PD in percent? = 6 || $2.4/0.4$.

@@ merton
goal: See a firm's shares as a call option ;; Work out distance to default ;; Know how it differs from hazard-rate models
need: A call's payoff || $\max(S - K, 0)$. Here the "share" is the whole firm and the "strike" is its debt.
# Who gets what
::steps At time $T$, debt $D$ falls due
\text{shareholders} &= \max(V_T - D,\ 0) || They keep what's left, or walk away
\text{lenders} &= \min(V_T,\ D) || Paid in full, or they get the firm
\min(V_T, D) &= D - \max(D - V_T,\ 0) || Lenders own a safe bond and have **sold a put**
::graph payoff legs=+C100 | The shareholders' payoff, with debt of 100. Limited loss, unlimited gain: exactly a call.
::predict A firm is close to failing. Its managers can choose a safe project or a wild one with the same average. What do shareholders prefer? || The safe one ;; *The wild one ;; No difference || They hold a call, and calls gain from volatility. The lenders, short a put, lose by the same amount. That's why loans come with covenants.
# Distance to default
::steps
\ln V_T &\sim \mathcal N\!\left(\ln V + (r - \tfrac{\sigma^2}{2})T,\ \sigma^2T\right) || Assets follow geometric Brownian motion
P(V_T < D) &= P\!\left(Z < \dfrac{\ln D - \ln V - (r-\sigma^2/2)T}{\sigma\sqrt T}\right) || Standardise
&= N(-d_2), \quad d_2 = \dfrac{\ln(V/D) + (r-\sigma^2/2)T}{\sigma\sqrt T} || The same $d_2$ as in Black-Scholes
::graph merton | The red area is the chance the assets end below the debt. Drag the debt, then raise the volatility.
::ex By hand || Assets £120m, debt £100m due in a year, asset volatility 20%, $r = 3\%$.
$d_2 = \dfrac{0.1823 + 0.03 - 0.02}{0.2} = 0.962$. Default chance $N(-0.962) = 16.8\%$.
%% near((log(1.2)+.01)/.2,.9616) and near(N(-.9616),.1681)

# The assets are hidden
You see the share price and its volatility. Two equations give the two unknowns.
::steps
E &= V N(d_1) - D e^{-rT}N(d_2) || Equity is a call on assets
\sigma_E E &= N(d_1)\,\sigma V || Itô: equity moves $N(d_1)$ for each unit of assets
~~~py Solve for the hidden asset value
from math import log, sqrt, exp, erf
N = lambda x: 0.5 * (1 + erf(x / sqrt(2)))
E, sE, D, r, T = 40.0, 0.60, 100.0, 0.03, 1.0       # what the market shows

V, s = E + D, sE * E / (E + D)
for _ in range(200):
    d1 = (log(V / D) + (r + s*s/2) * T) / (s * sqrt(T)); d2 = d1 - s * sqrt(T)
    V = (E + D * exp(-r*T) * N(d2)) / N(d1)
    s = sE * E / (N(d1) * V)
print(f"assets {V:.1f}, asset volatility {s:.1%}")
print(f"distance to default {d2:.2f}, chance {N(-d2):.2%}")
~~~
# The other approach: intensity
Don't ask why firms fail. Say default arrives at rate $\lambda$, like the first arrival of a Poisson process.
::table
 | Structural (Merton) | Intensity (hazard rate)
default is | foreseeable: assets drift to the line | a surprise
inputs | share price, debt, volatility | bond or CDS spreads
good for | understanding, early warning | pricing
weak at | short horizons, where it says almost zero | explaining why
::steps
P(\tau > t) &= e^{-\lambda t} || Survival
\lambda &\approx \dfrac{\text{spread}}{LGD} || The credit triangle
? CDS spread 3%, LGD 60%. The hazard rate, as a decimal? || = 0.05 || $0.03/0.6$.
::trap
Merton's PD is risk-neutral when you use $r$. For a real-world PD use the firm's expected growth instead.
::fill Your turn
? Assets at the end are 70 and debt is 100. What do the lenders get? = 70 || The whole firm.
? Assets end at 130, debt 100. The shareholders get? = 30 || $130 - 100$.
? $\lambda = 0.1$. Chance of surviving 5 years, to 3 decimals? = 0.607 ~0.001 || $e^{-0.5}$.

@@ cva
goal: Draw an exposure profile and explain its shape ;; Compute a CVA year by year ;; Say what netting and collateral really do
# Only losses count
If a client defaults when the trade is worth $V$ to you:
::steps
V > 0: \quad &\text{you lose about } LGD \times V || They owed you
V < 0: \quad &\text{you still pay what you owe} || No gain from their failure
\text{exposure} &= \max(V, 0) || So it behaves like an option
::graph exposure | A swap's exposure rises and then falls. A currency forward's only rises, because the big payment is at the end. Then turn on collateral.
::predict Why is a swap's exposure highest around a third of the way through? || Rates are most volatile then ;; *Uncertainty grows, but fewer payments remain ;; That's when defaults happen || Two forces: $\sqrt t$ pushes it up, and the shrinking number of payments left, $(T-t)$, pulls it down. $\sqrt t\,(T-t)$ peaks at $t = T/3$.
::steps Check that peak
f(t) &= t^{1/2}(T - t) || Spread of the value at time $t$, up to a constant
f'(t) &= \tfrac12 t^{-1/2}(T-t) - t^{1/2} = 0 || Slope zero
T - t &= 2t \;\Rightarrow\; t = \tfrac T3 || Multiply by $2t^{1/2}$

# Average exposure of a bell curve
::steps $V \sim \mathcal N(0, \sigma^2)$
E[\max(V,0)] &= \sigma\int_0^\infty z\,\phi(z)\,dz || Standardise
&= \sigma\,\phi(0) = \dfrac{\sigma}{\sqrt{2\pi}} \approx 0.4\,\sigma || As $\int z\phi = -\phi$. The same 0.4 as an at-the-money option

# CVA: the price of that risk
::key
$\text{CVA} \approx LGD \times \sum_t EE_t \times P(\text{default in period } t) \times DF_t$
::table A three-year trade, LGD 60%
Year | Average exposure | Default chance | Discount | Product
1 | £3.0m | 2.0% | 0.97 | £58k
2 | £4.0m | 2.0% | 0.94 | £75k
3 | £2.0m | 1.9% | 0.91 | £35k
Sum | | | | £168k

$\text{CVA} = 0.6 \times 168 = £101\text{k}$. That comes straight off the trade's value.
%% near(.6*(3000*.02*.97+4000*.02*.94+2000*.019*.91),100.8,.5)

# Netting and collateral
::ex Five trades || Values to you: +8, −5, +3, −4, +1. The client fails. Compare exposure with and without netting.
Without: $8 + 3 + 1 = 12$. With: $\max(8-5+3-4+1,\ 0) = 3$. A signature on a legal agreement removed three quarters of the risk.
%% sum(max(x,0) for x in [8,-5,3,-4,1])==12 and sum([8,-5,3,-4,1])==3

**Collateral** cuts exposure to the move between their last payment and the day you've closed out. With a 10-day gap that's $\sqrt{10/252} \approx 20\%$ of a year's move, not zero.
%% near(sqrt(10/252),.199)

# When exposure and default go together
**Wrong-way risk:** the client is most likely to fail exactly when they owe you most.
::ex Spot it || (a) A bank sells you protection on its own country's debt. (b) An airline buys oil forward from you. (c) An oil producer sells you oil forward. Which is wrong-way?
(a) is. If the country fails, so does the bank, and that's when it owes you. (b) Oil falls: the airline owes you, but cheap fuel helps it. Right-way. (c) Oil rises: the producer owes you, and is richer. Right-way.
? Average exposure £5m for one year, PD 3%, LGD 40%, no discounting. CVA in £k? || = 60 || $5000 \times 0.03 \times 0.4$.
::trap
Multiplying average exposure by average default chance assumes they're unrelated. That is the very assumption wrong-way risk breaks.
::fill Your turn
? $V \sim \mathcal N(0, 10^2)$. The average exposure, to 1 decimal? = 4 ~0.05 || $0.4 \times 10$.
? Trades worth +6, −9 and +1 under netting. The exposure? = 0 || The sum is −2, so you owe them.
? A 12-year swap. In which year does its exposure peak? = 4 || $T/3$.

@@ ifrs9
goal: Compute a lifetime expected loss ;; Explain the three stages and the cliff between them ;; Blend scenarios properly
# Why it exists
Before 2018, banks booked a loss when it had already happened. In 2008 that was far too late. IFRS 9 makes them set money aside for losses they **expect**.
::table
Stage | When | Set aside | Interest on
1 | performing | next 12 months' expected loss | the full balance
2 | risk has risen a lot since the start | the whole life's expected loss | the full balance
3 | defaulted | the whole life's expected loss | the balance after the allowance
::graph ecl | Switch from stage 1 to stage 2 without changing anything else. That jump is the cliff.
::predict A 10-year loan slides from stage 1 to stage 2 with its yearly PD still at 2%. The allowance... || stays the same ;; doubles ;; *rises several times over || It now covers ten years of possible loss, not one. Nothing about the borrower's PD has to change for the bank's profit to take the hit.
# A lifetime loss by hand
::steps £10,000 for 3 years, yearly PD 4% given survival, LGD 50%, rate 5%
\text{year 1} &= 0.04 \times 5000 / 1.05 = £190 || EAD $\times$ LGD $= £5{,}000$ throughout
\text{year 2} &= 0.96 \times 0.04 \times 5000/1.05^2 = £174 || Must survive year 1
\text{year 3} &= 0.96^2 \times 0.04 \times 5000/1.05^3 = £159 || And year 2
\text{stage 1} &= £190, \quad \text{stage 2} = £524 || Sum of all three. 2.8 times more
%% near(200/1.05,190.5,.1) and near(192/1.05**2,174.1,.1) and near(.96**2*200/1.05**3,159.2,.1) and near(sum(.96**t*200/1.05**(t+1) for t in range(3)),523.8,.1)

# Several futures at once
::steps Weights 50% base, 20% good, 30% bad
\text{ECL} &= 0.5(100) + 0.2(60) + 0.3(300) = £152\text{k} || Loss in each future, times its weight
\text{ECL at the average economy} &\approx £130\text{k} || Lower, because losses grow faster than the economy falls
Losses are a convex function of how bad things get, so Jensen's inequality says: average the losses, don't lose on the average.
%% near(.5*100+.2*60+.3*300,152)

# What counts as "a lot riskier"?
There's no single number in the rule. Banks typically combine a rise in lifetime PD since the start, being on a watch list, and a backstop: more than **30 days** late moves a loan to stage 2 unless you can show otherwise, and **90 days** late is presumed to be default.
::ex Same PD, different stage || Loan A started at 5% PD and is still 5%. Loan B started at 0.5% and is now 3%. Which is in stage 2?
B, although A is riskier today. The test is about the **change** since the start, because A's risk was priced into its rate.
? Yearly PD 10% given survival, LGD 100%, no discounting, 2 years, £1,000. Lifetime expected loss in £? || = 190 || $100 + 0.9 \times 100$.
::trap
Accounting PDs are for the economy as it stands. Capital PDs are averages through good and bad years. Using one for the other is a classic validation finding.
::fill Your turn
? 12-month PD 1%, LGD 40%, EAD £50,000. Stage 1 allowance in £, no discounting? = 200 || Multiply.
? Losses 10 and 90 with equal weights. The weighted allowance? = 50 || Average the losses.
? How many days late presumes stage 2? = 30 || The backstop.

@@ liquidity
goal: Build a liquidity ladder ;; Explain how a solvent bank dies in two days ;; Put a cost and a time on getting out
# Two kinds, one spiral
**Funding liquidity:** can you pay what's due? **Market liquidity:** can you sell without moving the price? Each one breaks the other.
::graph liq | Bars are cash out and in by date. The line is the buffer that's left. Raise the withdrawals until it goes under.
::predict A bank's assets are worth £110bn and it owes £100bn. Can it fail this week? || No, it's worth £10bn ;; *Yes, if the £100bn is wanted before the assets can be sold ;; Only if it lied || Solvent isn't the same as liquid. And selling in a hurry at 88p in the pound turns the £110bn into £97bn, so now it's insolvent too.
# The two ratios
::steps Liquidity coverage ratio
\text{outflows} &= 3\% \times 200 + 40\% \times 50 + 100\% \times 14 = £40\text{bn} || Insured savers, large company deposits, maturing wholesale loans
\text{inflows} &= \min(18,\ 75\% \times 40) = £18\text{bn} || Capped at three quarters of outflows
\text{LCR} &= \dfrac{28}{40 - 18} = 127\% || £28bn of cash and safe bonds. The minimum is 100%
%% near(.03*200+.4*50+14,40) and near(28/22,1.27,.01)

The run-off rates are assumptions. At Silicon Valley Bank in March 2023, customers asked for 42 billion dollars in one day, about a quarter of all deposits. No ratio was built for that.
# The cost of getting out
::steps Square-root impact
\text{cost per share} &\approx \tfrac12\,\text{spread} + Y\sigma\sqrt{\dfrac{Q}{V}} || $Q$ shares against daily volume $V$, and $Y$ about 1
\sigma = 2\%,\ Q/V = 25\%: \quad &0.02 \times \sqrt{0.25} = 1\% || On top of the spread
::steps Liquidity-adjusted VaR, selling evenly over $n$ days
\text{position on day } i &= P\left(1 - \tfrac{i}{n}\right) || Falls to zero
\text{variance} &\approx \sigma^2P^2\sum\left(1-\tfrac in\right)^2 \approx \sigma^2P^2\cdot\dfrac n3 || Sum of squares, as an integral
\text{VaR} &\approx \text{VaR}_1\sqrt{\dfrac n3} || A 27-day exit triples a one-day VaR
%% near(sqrt(27/3),3)

# The spiral, in numbers
::steps A fund: £100 of assets, £10 its own, lenders want 10% margin
\text{prices fall } 3\%: \quad &97 \text{ of assets}, 7 \text{ of its own} || The loss is all its own
\text{allowed} &= 7/0.10 = 70 || At 10% margin
\text{must sell} &= 27 || Over a quarter of everything, into a falling market
\text{margin raised to } 15\%: \quad &7/0.15 = 46.7,\ \text{so sell } 50 || And lenders ask for more just then
Those sales push prices down again, and everyone holding the same things gets the same call.
%% 7/.1==70 and near(97-7/.15,50.3,.1)

? You hold 12m shares, 3m trade a day, and you'll take 20% of volume. Days to sell? || = 20 || $12/(0.2 \times 3)$.
::say
"I'd want to know three things: what must be paid and when, what could be sold in a day without moving the price, and who else holds the same thing."
::trap
A credit line from another bank isn't liquidity. In a panic it's withdrawn on the day you reach for it.
::fill Your turn
? Assets £60bn, outflows £70bn, inflows £20bn. LCR in percent? = 120 || $60/50$.
? 1% volatility, trading 4% of daily volume. Impact in percent? = 0.2 || $1\% \times 0.2$.
? £5 of equity, 20% margin. The most assets you can hold? = 25 || $5/0.2$.

@@ capital
goal: Go from a balance sheet to a ratio and through a stress ;; Say what counts as capital and why ;; Explain Basel 3.1 in a minute
# Capital is on the other side
::graph lev | Assets are paid for with debt and equity. When assets fall, only equity absorbs it, until there's none left.
::steps Leverage multiplies
\dfrac{\text{loss}}{\text{equity}} &= \dfrac{\text{fall} \times A}{E} = \text{fall} \times \dfrac AE || Assets over equity is leverage
30 \times 3\% &= 90\% || At 30 times, a 3% fall nearly ends you
::predict A bank says it "holds £10bn of capital in reserve". Where is it? || In a vault ;; At the Bank of England ;; *Nowhere: it's a source of funds, already lent out || Capital is money owners put in and profits they left in. It's on the liabilities side. The cash is a separate question, and that one is liquidity.
# What counts
::table
Layer | What it is | When it takes losses
CET1 | ordinary shares and kept profits | first, always
Additional Tier 1 | bonds that turn into shares or vanish | when CET1 falls below a trigger
Tier 2 | subordinated debt | when the bank fails
# Weights and a ratio
::steps
\text{RWA} &= 20 \times 0\% + 50 \times 20\% + 30 \times 100\% + 10 \times 150\% || Gilts, good mortgages, companies, risky lending, in £bn
&= 0 + 10 + 30 + 15 = £55\text{bn} || From £110bn of assets
\text{CET1 ratio} &= \dfrac{7.7}{55} = 14\% || £7.7bn of CET1
\text{leverage ratio} &= \dfrac{7.7}{110} = 7\% || No weights
%% near(7.7/55,.14) and near(7.7/110,.07)

::table How a CET1 requirement stacks up (an example large bank)
Piece | Size | Purpose
Minimum | 4.5% | everyone
Pillar 2A | about 2% | risks the formulas miss
Conservation buffer | 2.5% | dividends are limited if you dip into it
Countercyclical buffer | 2% in the UK | built in good times, released in bad
Systemic buffer | 1% to 2.5% | bigger banks do more damage
# Stress it
::graph capital | Losses shrink the top and downgrades swell the bottom. Both happen at once.
::ex Two ways back || CET1 is £7bn on RWAs of £80bn, and the target is 11%. How much must it raise, or shed?
Raise: $0.11 \times 80 - 7 = £1.8\text{bn}$. Or cut RWAs to $7/0.11 = £63.6\text{bn}$, shedding £16.4bn. In a crisis every bank sheds at once, and that's a credit crunch.
%% near(.11*80-7,1.8) and near(80-7/.11,16.36,.01)

# Basel 3.1 in one minute
Most of it applies in the UK from **1 January 2027**. (Checked December 2026.)
::table
Change | Why
New standard weights | the old ones were too crude
Limits on internal models | banks' own models gave very different answers for the same loans
Output floor, rising to 72.5% | model-based RWAs can't fall below that share of the standard ones
Market risk (FRTB) uses 97.5% expected shortfall | VaR ignores how bad the tail is. In the UK, internal models under it start in January 2028

The UK's leverage minimum is 3.25%. The Bank of England proposed cutting it to 3% in 2026 and expects to consult in early 2027, so check before an interview.
? CET1 is £9bn and RWAs are £75bn. The CET1 ratio in percent? || = 12 || $9/75$.
::trap
Comparing two banks by CET1 ratio alone. One may simply use kinder models. Look at RWAs divided by total assets as well.
::fill Your turn
? £40bn of loans at 50%. RWAs in £bn? = 20 || Half.
? Leverage of 25. What fall in assets, in percent, wipes out the equity? = 4 || $1/25$.
? Model RWAs £50bn, standard RWAs £80bn, floor 72.5%. Which RWA figure applies, in £bn? = 58 || $0.725 \times 80$ is above 50.

@@ oprisk
goal: Combine how often with how bad ;; See why the average year misleads ;; Judge a control by numbers
need: Poisson || Counts of rare, independent events. Mean and variance are both $\lambda$. $P(0) = e^{-\lambda}$.
# What it covers
Loss from people, processes, systems and outside events. Wrong payments, fraud, outages, lawsuits, hacks, rogue traders.
::table Two very different kinds
 | Often and small | Rare and huge
Example | mistyped payments | a rogue trader, a mis-selling fine
Data | plenty | almost none
Tool | statistics | scenarios and judgement
Answer | fix the process | limits, separation of duties, insurance
# Frequency and severity
::steps The year's total $S = X_1 + \dots + X_N$, with $N \sim \text{Poisson}(\lambda)$
E[S] &= E[N]\,E[X] = \lambda\,E[X] || Average count times average size
\text{Var}(S) &= E[N]\text{Var}(X) + \text{Var}(N)E[X]^2 || Law of total variance
&= \lambda\left(\text{Var}(X) + E[X]^2\right) = \lambda\,E[X^2] || Poisson has $\text{Var}(N) = E[N]$
::graph oploss | Three thousand simulated years. Make the sizes more uneven and watch the average, the middle and the 1-in-100 separate.
::predict Losses average £2m a year. In a typical (middle) year, how much is lost? || £2m ;; *Less than £2m ;; More than £2m || A few terrible years pull the average up. So "we usually lose less than we budget" is exactly what you'd see before a disaster.
~~~py The loss distribution approach, whole
import numpy as np
rng = np.random.default_rng(11)
lam, mu, sigma = 8, np.log(50_000), 2.0            # 8 losses a year, median £50k

n = rng.poisson(lam, 50_000)
sizes = [rng.lognormal(mu, sigma, k) for k in n]
years = np.array([x.sum() for x in sizes])
top = np.array([x.max() if len(x) else 0 for x in sizes])
print(f"average year   £{years.mean()/1e6:6.2f}m")
print(f"middle year    £{np.median(years)/1e6:6.2f}m")
for q in (0.99, 0.999):
    print(f"{q:.1%} year     £{np.quantile(years, q)/1e6:6.2f}m")
worst = years > np.quantile(years, 0.99)
print(f"in the worst 1% of years, one loss is {np.mean(top[worst] / years[worst]):.0%}")
~~~
# One big loss
With heavy-tailed sizes, a terrible year is nearly always **one** terrible event, not many bad ones.
::steps
P(S > x) &\approx \lambda\,P(X > x) || For large $x$, the total is the biggest one
P(X > x_{99.9}) &\approx \dfrac{0.001}{\lambda} || So you need the severity's far, far tail
With $\lambda = 8$ that's the 1-in-8,000 single loss. Nobody has data for that. Hence scenario analysis.
# Is a control worth it?
::ex A second pair of eyes || 60,000 payments a year, error rate 1 in 3,000, average cost £9,000. A checker costs £55,000 and catches 85%. Hire them?
Errors: 20 a year, costing £180,000. Prevented: £153,000. Minus £55,000 is **£98,000 a year better**, before counting the rare disaster they might stop.
%% near(60000/3000*9000*.85-55000,98000,.1)

::steps Two checks that aren't independent
P(\text{both miss}) &= 0.1 \times 0.1 = 1\% || If they look separately
P(\text{both miss}) &\approx 0.1 \times 0.6 = 6\% || If the second trusts the first and misses 60% of what the first missed
? Losses arrive at 3 a year. The chance of a year with none, to 3 decimals? || = 0.05 ~0.001 || $e^{-3} = 0.0498$.
::trap
Counting only your own losses. The rare huge ones happened at other firms, so banks pool their data. Use it.
::fill Your turn
? $\lambda = 5$ and average loss £20k. Expected yearly loss in £k? = 100 || $5 \times 20$.
? $\lambda = 4$, every loss is exactly £3k. Standard deviation of the total in £k? = 6 || $\sqrt{4 \times 9}$.
? One error in 2,000, and 50,000 trades. Expected errors? = 25 || Divide.

@@ crises
goal: Tell six stories in thirty seconds each ;; Find the same three causes in all of them ;; Turn a story into an answer about risk
# The common shape
::graph lev l=25 d=0.03 | Leverage turns a small fall into a big one. At 25 times, a 4% fall is the end.
::steps Why sales are forced
\text{equity } E,\ &\text{leverage } L,\ \text{assets } LE || The start
\text{fall } f: \quad E' &= E(1 - Lf) || The loss is all yours
\text{assets allowed} &= LE(1-Lf) || To keep the same leverage
\text{must sell} &= LE(1-f) - LE(1-Lf) = LEf(L-1) || Selling grows with leverage **squared**, roughly
%% (lambda L,E,f: near(L*E*(1-f)-L*E*(1-L*f), L*E*f*(L-1),1e-9))(25,4,.03)

::table Six, in one line each
Year | Who | What broke | The lesson
1998 | LTCM | borrowed about 25 times its capital on "safe" gaps that all widened together | diversified in calm isn't diversified in panic
2008 | Lehman | over 30 times leverage, funded day to day | funding dies before capital does
2012 | JPMorgan's London Whale | lost over 6 billion dollars. A new VaR model halved the number as the position grew | question a model that arrives with good news
2021 | Archegos and Credit Suisse | a loss of 5.5 billion dollars on one client with thin margin | know the client's total position
2022 | UK pension funds | hedges needed cash faster than gilts could be sold | a good hedge can kill you on liquidity
2023 | Silicon Valley Bank | long bonds, and deposits that were mostly uninsured | rate risk and flighty funding are one risk
::predict What did LTCM and the 2022 pension funds have in common? || Fraud ;; *A sensible long-run position they couldn't fund in the short run ;; Bets on falling prices || Many of LTCM's gaps did close later, and pension funds were better off with higher yields. Neither helps if you can't pay the margin on Tuesday.
# One worked properly: a bond portfolio in 2022
::ex Silicon Valley Bank's sums, simplified || A bank has £100bn of deposits and £8bn of equity. It buys £60bn of bonds with a duration of 5. Yields rise 3 points.
::steps
\text{loss} &\approx 60 \times 5 \times 3\% = £9\text{bn} || Duration rule
\text{equity after} &= 8 - 9 = -£1\text{bn} || Gone, if the loss is counted
In the accounts, bonds you plan to hold to the end stay at cost, so nobody has to see this. But if depositors leave you must sell, and then the loss is real. Interest rate risk stayed hidden until it became liquidity risk.
# Use it in an interview
::vs Tell me about a risk failure
Lehman went bankrupt in 2008 because of subprime mortgages and greed. || Archegos in 2021. Credit Suisse lent to one client who built huge positions through swaps, and margin didn't rise as the positions grew. When two shares fell, it lost 5.5 billion dollars. The limits had been breached for months. I'd have asked for total exposure across all banks, and for margin tied to how long the position would take to sell. || Names a mechanism, a number and what you'd have done.
VaR failed because it used normal distributions. || The Whale's VaR fell by half because the model changed, not because the risk did. I'd compare every model change against the old one, side by side, and ask why. || Shows you know the difference between risk and the measure of risk.
? A fund holds £2bn of its own and borrows £48bn. What fall in assets, in percent, wipes it out? || = 4 || $2/50$.
::say
"In every case I know of, someone had the right number. What failed was what happened next." Then give the example.
::trap
"Nobody saw it coming." Someone usually did, and wrote it down. Ask why it wasn't acted on.
::fill Your turn
? Leverage 20, assets fall 2%. Equity falls by what percent? = 40 || $20 \times 2$.
? £40bn of bonds, duration 6, yields up 1 point. Loss in £bn? = 2.4 || Multiply.
? £5 of equity at 10 times leverage. Assets fall 4%. To return to 10 times, sell how much, in £? = 18 || $LEf(L-1) = 10 \times 5 \times 0.04 \times 9$.

@@ modelrisk
goal: Find a model's weak point in five questions ;; Size a model's error in pounds ;; Know which rules apply now
# Where models go wrong
::table
Stage | What goes wrong | Real example
Purpose | used for something it wasn't built for | a mortgage model on credit cards
Data | calm years only, survivors only | default models built on 2012 to 2019
Assumptions | correlation, normality, liquidity | mortgage securities before 2008
Code | a bug, a stale spreadsheet | averaging where a sum was meant
Use | trusted outside its range | negative interest rates in a lognormal model
::predict A model has 50 inputs and fits the past perfectly. Compared with a 4-input model that fits well, it's... || safer ;; *riskier until shown otherwise ;; the same || Perfect fit to the past usually means it learned the noise. More inputs also mean more things that can quietly break.
# Put a price on the doubt
::steps How wrong is a VaR if volatility might be 20% higher and correlation 0.7, not 0.3?
\text{base: } \sigma_P &= \sqrt{200^2 + 150^2 + 2(0.3)(200)(150)} = 284 || The two shares from the VaR lesson, in £k
\text{correlation } 0.7: \quad &\sqrt{40000 + 22500 + 42000} = 323 || Up 14%
\text{volatility} +20\%: \quad &323 \times 1.2 = 388 || Up 37% on the base
\text{reserve} &= 2.326 \times (388 - 284) = £242\text{k} || The doubt, in money, at 99%
%% near(sqrt(104500),323.3,.1) and near(1.2*sqrt(104500),387.9,.1) and near(2.326*(387.9-283.7),242.4,1)

::ex Two good models disagree || A barrier option is worth £4.1m under one model and £4.8m under another. Both match every market price. What do you book?
The market can't tell you which is right, so £0.7m is **model uncertainty**. Book near the cautious end, hold a reserve for the gap, and limit how many you'll sell. That's how it's really done.
# How much checking?
::table Tier by what could go wrong
 | Small impact | Large impact
Simple model | light check | normal check
Complex model | normal check | full rebuild, yearly review
# Who does what
**First line:** builds and uses it. **Second line:** challenges it, independently. **Third line:** audit, which checks that the first two did their jobs.
# The rules, as of December 2026
::table
Where | Document | In a sentence
UK | PRA SS1/23, in force since May 2024 | five principles: know your models, govern them, build and use them well, validate independently, limit and correct for their weaknesses
US | SR 26-2, issued April 2026 | replaced the famous SR 11-7 from 2011. Same three pillars, with checking matched to how much each model matters. Leaves generative AI for later guidance

Many books and websites still quote SR 11-7. Knowing that it was replaced is a small thing that makes you sound current.
::vs Our model is 92% accurate. Comments?
That's good, but I'd want to see more data. || Accurate compared with what? If 92% of loans repay, a model that says "everyone repays" scores the same. I'd ask for the AUC against a simple benchmark, on data from after the model was built. || Always bring a benchmark.
? A price is £50m under model A and £46m under model B. The model uncertainty, as a percent of A? || = 8 || $4/50$.
::trap
"All models are wrong" isn't a finding. Which way is this one wrong, by how much, and for whom?
::fill Your turn
? VaR £2m, and a missing risk factor adds 15%. The new VaR in £m? = 2.3 || $2 \times 1.15$.
? 95% of customers repay. The accuracy of a model that always says "repay", in percent? = 95 || Useless, and 95% accurate.
? Which line of defence is the validation team? = 2 || The second.

@@ validate
goal: Run a validation from the purpose to the finding ;; Test calibration, ranking and stability by hand ;; Write a finding that gets acted on
need: Standard deviation of a count || With $n$ loans at default chance $p$: mean $np$, standard deviation $\sqrt{np(1-p)}$.
# Three questions about a PD model
::table
Question | Name | Test
Does it put risky loans above safe ones? | discrimination | AUC or Gini
Are its percentages right? | calibration | predicted against actual, by grade
Is today's population like the one it learned from? | stability | population stability index
::predict You multiply every PD by 3. Which test notices? || Discrimination ;; *Calibration ;; Both || The order is unchanged, so AUC is identical. The percentages are now three times too high. You need both tests.
# Calibration
::graph calib | Each bar is the range a correct model would give. Raise the real defaults, then the number of loans.
::steps Grade D: 600 loans, PD 4%, 36 defaults
\text{expected} &= 600 \times 0.04 = 24 || Mean
\text{sd} &= \sqrt{600 \times 0.04 \times 0.96} = 4.8 || Binomial
z &= \dfrac{36 - 24}{4.8} = 2.5 || Beyond 1.96
\text{verdict} &: \text{too low for this grade} || And in the dangerous direction
%% near(sqrt(600*.04*.96),4.8) and near(12/4.8,2.5)

But that assumed independent loans. In a recession they fail together, and a much wider range is fair. Say so, and check whether **every** grade missed (the economy) or just this one (the model).
# Discrimination
::steps AUC by counting pairs. Bad loans scored 0.9, 0.6. Good ones scored 0.7, 0.4, 0.2
0.9 &: \text{beats } 0.7,\ 0.4,\ 0.2 \to 3 || Bad should score higher
0.6 &: \text{beats } 0.4,\ 0.2 \to 2 || But not 0.7
\text{AUC} &= \dfrac{3+2}{2 \times 3} = 0.83 || Wins over pairs
%% near(sum(b>g for b in [.9,.6] for g in [.7,.4,.2])/6,.8333)

# Stability
::steps Share of loans in each score band, when built and now
\text{PSI} &= \sum (\text{now} - \text{then})\ln\dfrac{\text{now}}{\text{then}} || Zero if nothing moved
&= (0.3-0.4)\ln\tfrac{0.3}{0.4} + (0.35-0.35)\ln 1 + (0.35-0.25)\ln\tfrac{0.35}{0.25} || Low, middle and high risk
&= 0.0288 + 0 + 0.0336 = 0.062 || Below 0.1 is usually called stable, above 0.25 a warning
%% near(-.1*log(.75)+.1*log(1.4),.0624)

~~~py A tiny validation pack
import numpy as np
rng = np.random.default_rng(2)
n = 20_000
score = rng.normal(0, 1, n)
pd_model = 1 / (1 + np.exp(3.2 - 0.9 * score))
default = rng.random(n) < 1 / (1 + np.exp(2.9 - 0.9 * score))   # got worse

bad, good = pd_model[default], pd_model[~default]
auc = np.mean(rng.choice(bad, 200_000) > rng.choice(good, 200_000))
print(f"AUC {auc:.2f}")
print("grade  predicted  actual     z")
for g, ix in enumerate(np.array_split(np.argsort(pd_model), 5), 1):
    p, a = pd_model[ix].mean(), default[ix].mean()
    z = (a - p) / np.sqrt(p * (1 - p) / len(ix))
    print(f"  {g}     {p:6.2%}   {a:6.2%}   {z:5.1f}")
~~~
The ranking is fine. Every grade is too low, by a similar factor. So the fix is a shift to the intercept, not a new model.
# Write it so somebody acts
::vs The finding
The model may under-predict defaults in some grades. || PDs are too low in all five grades, by about a third overall. Expected losses are understated by £2.1m, 9% of this year's budget. Raise the intercept by 0.3 before the March run. Until then, hold £2.1m extra. High severity. Owner: retail modelling. || What, how much, what to do, by when, who.
The documentation could be improved. || The code can't be rerun without its author, who leaves in June. If it breaks, we have no PDs for month end. Have a second person rebuild it by 31 May. || Turns a grumble into a risk.
? 2,000 loans at PD 5%. The standard deviation of defaults, to 1 decimal? || = 9.7 ~0.06 || $\sqrt{95}$.
::trap
Testing on the data the model was built on. It'll always look good. Hold back the most recent year.
::fill Your turn
? 900 loans, PD 10%, 108 defaults. The z-score? = 2 || $(108-90)/9$.
? A bad loan scores 0.5, and good ones score 0.6, 0.3, 0.2 and 0.1. AUC? = 0.75 || Beats 3 of 4.
? AUC 0.75. The Gini? = 0.5 || $2 \times 0.75 - 1$.
`);
