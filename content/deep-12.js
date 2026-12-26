/* Chapters 9 and 10: mental maths, markets and trading. */
addDeep(String.raw`
@@ numbers
goal: Break any two-digit multiplication into easy pieces ;; Swap hard sums for easy twins ;; Estimate the size before the answer
# Every multiplication is a rectangle
::graph area a=47 b=36 | Slide the numbers. The picture never changes: one big easy piece, two middle ones and a small corner.
::steps Say it from the left
47 \times 36 &= 47 \times 30 + 47 \times 6 || Split one number only
&= 1410 + 282 || Two easy ones
&= 1692 || Biggest first, so you always have a rough answer
%% 47*36==1692

::predict Quickest route to $49 \times 24$? || $49\times20 + 49\times4$ ;; *$50 \times 24 - 24$ ;; Long multiplication || $1200 - 24 = 1176$. One below a round number? Overshoot and come back.
# Six swaps that save seconds
::table
Trick | Why it works | Example
double and halve | $ab = (2a)(b/2)$ | $45 \times 14 = 90 \times 7 = 630$
times 5 | $\times 10 \div 2$ | $86 \times 5 = 430$
times 25 | $\times 100 \div 4$ | $36 \times 25 = 900$
times 11 | $10a + a$ | $63 \times 11 = 693$
ends in 5, squared | $(10n+5)^2 = 100n(n+1) + 25$ | $75^2 = 5625$
same distance from a middle | $(m-d)(m+d) = m^2 - d^2$ | $68 \times 72 = 4900 - 4 = 4896$
%% 45*14==630 and 36*25==900 and 63*11==693 and 75**2==5625 and 68*72==4896

::steps Why the "ends in 5" trick works
(10n+5)^2 &= 100n^2 + 100n + 25 || Expand the bracket
&= 100\,n(n+1) + 25 || So multiply $n$ by the next number and write 25 after it
# Adding and taking away
Work from the left, not the right. $487 + 365$: 700, then 840, then 852. To take away, **count up**: $1000 - 637$ is 3 to 640, then 360 more, so 363.
%% 487+365==852 and 1000-637==363

# Percentages
$x\%$ of $y$ equals $y\%$ of $x$. Build others from 10%, 5% and 1%.
::ex 17.5% of 640 || No paper.
10% is 64. 5% is 32. 2.5% is 16. Total **112**.
? $24\%$ of 75 || = 18 || $75\%$ of 24.
::say
"It's a bit under 1,700. Exactly, 1,692." The rough answer first shows you control the size, even if you slip on the last digit.
::trap
Changes in percent don't add. Up 20% then down 20% is $1.2 \times 0.8 = 0.96$, a loss of 4%.
::fill Your turn
? $52 \times 48$ = 2496 || $50^2 - 2^2$.
? $35 \times 18$ = 630 || $70 \times 9$.
? $85^2$ = 7225 || $8 \times 9 = 72$, then 25.
? $19 \times 26$ = 494 || $520 - 26$.

@@ decimals
goal: Place the decimal point without fear ;; Compare and add fractions fast ;; Divide by finding an easy twin
# Powers of ten first, digits second
::steps $0.035 \times 0.4$
35 \times 4 &= 140 || Ignore the points
3 + 1 &= 4 \text{ decimal places} || Count them in both numbers
140 &\to 0.0140 || Put four back
::steps $0.42 \div 0.007$
&= 420 \div 7 || Multiply both by 1,000. The answer doesn't change
&= 60 || Dividing by something small makes it bigger
%% near(.035*.4,.014) and near(.42/.007,60)

::predict Is $0.6 \div 0.05$ bigger or smaller than 0.6? || Smaller ;; *Much bigger ;; About the same || It asks how many 0.05s fit in 0.6. The answer is 12.
# Fractions you should know on sight
::table
Fraction | Decimal | Fraction | Decimal
$\frac16$ | 0.1667 | $\frac19$ | 0.1111
$\frac17$ | 0.1429 | $\frac1{11}$ | 0.0909
$\frac18$ | 0.125 | $\frac1{12}$ | 0.0833
$\frac38$ | 0.375 | $\frac1{15}$ | 0.0667
$\frac58$ | 0.625 | $\frac1{16}$ | 0.0625

Sevenths are the same six digits going round: $\frac17 = 0.142857\ldots$, $\frac27 = 0.285714\ldots$, $\frac37 = 0.428571\ldots$
%% near(3/7,.428571,1e-6)

# Which is bigger?
::graph fracs a=5 b=8 c=7 d=11 | They look the same. Cut both into the same small pieces and one wins by a sliver.
::steps Compare without a common bottom
\frac ab > \frac cd &\iff ad > bc || Multiply both sides by $bd$, which is positive
\frac{7}{12} \text{ or } \frac{4}{7}: &\quad 49 > 48 || So $\frac7{12}$ is bigger
When both are near 1, compare the **gaps**: $\frac{14}{15}$ misses by $\frac1{15}$ and $\frac{17}{18}$ by only $\frac1{18}$. So $\frac{17}{18}$ is bigger.
# Dividing without dividing
~~~trace Long division, the way your head should do it
n, d = 10, 7                 # one seventh, digit by digit
out = ""
for _ in range(6):
    digit = n // d
    out += str(digit) + " "
    n = (n - digit * d) * 10
print(out)
~~~
Better: change the question. $\div 15$ is double then $\div 30$. $\div 16$ is halve four times. $\div 0.75$ is $\times 4$ then $\div 3$. $\div 99$: $\frac{1}{99} \approx 0.0101$, so nearly $\div 100$ and add 1%.
? $\frac{17}{20}$ as a percentage || = 85 || $\times 5$ top and bottom.
::trap
$\frac12 + \frac13$ is not $\frac25$. Adding tops and bottoms gives something between the two, but the sum has to be bigger than both.
::fill Your turn
? $0.08 \times 0.25$ = 0.02 || $8 \times 25 = 200$, four places.
? $9 \div 0.15$ = 60 || $900 \div 15$.
? $\frac56 - \frac34$ as a decimal, 4 places = 0.0833 ~0.0001 || $\frac{10}{12} - \frac9{12}$.
? $1{,}260 \div 35$ = 36 || $2520 \div 70$.

@@ markets
goal: Say who is on each side of a trade ;; Tell the main instruments apart by their cash flows ;; Follow a trade from click to cash
# A price is two prices
::graph ladder s=buy q=300 | Nobody quotes "the price". There's the best buyer, the best seller and a gap. Now raise the shares.
::steps What it costs to go in and out at once
\text{buy at the ask, sell at the bid} &= \text{lose the spread} || Say 100.02 and 100.00
\text{so one trade costs} &\approx \text{half the spread} || Measured from the middle
\dfrac{0.01}{100.01} &\approx 0.01\% = 1 \text{ basis point} || One hundredth of 1%
::predict When does the spread get wider? || When lots of people trade ;; *When prices jump around ;; On quiet days for big shares || The market maker might be stuck with it while it moves. More danger, more charge.
# The five building blocks, by their cash
::table
You hold | You pay | You get | You're hoping
share | price today | dividends, then the sale | profits grow
bond | price today | fixed coupons, then the face value | rates fall, issuer survives
future | nothing up front except a deposit | the change in price, every day | the price goes your way
option | a premium today | a payoff if it ends well, otherwise nothing | a big move your way
swap | a fixed rate | a floating rate | rates rise
# Bonds: price down, yield up
::graph bond c=4 n=10 y=0.05 d=0.01 | A fixed set of payments. If the market now wants 5%, a 4% bond must sell below 100.
# What happens after you click
**1.** Order goes to an exchange or dealer. **2.** It matches with someone. **3.** A **clearing house** often steps in between, so each side faces it and not the other. **4.** Cash and shares swap: one business day later in the US, and the UK and EU are due to move from two days to one in October 2027.
# Buy side and sell side
::table
 | Who | Paid by | Quants do
Sell side | banks, market makers | spreads and fees from clients | pricing, risk, market making
Buy side | asset managers, hedge funds, pensions | fees on money they manage | research, portfolios, risk
::ex Who's the customer? || A pension fund buys a 20-year swap from a bank. The bank then trades with others to cancel its risk. Who wanted what?
The fund wants certainty, because it owes pensions for decades. The bank wants the spread, not the view. A quant prices the swap, another works out the hedge and risk checks both.
? A share is 49.98 bid, 50.02 ask. The cost of buying 1,000 and selling at once, in pounds? || = 40 || $0.04 \times 1000$.
::say
"I'd expect a trading desk to earn the spread, and a fund to earn from being right. So the first cares about speed and inventory. The second cares about evidence."
::trap
"The market maker wants the price to rise." No. They want to buy at the bid and sell at the ask, many times, and end the day flat.
::fill Your turn
? A bond pays £5 a year for ever and yields 4%. Its price? = 125 || $5/0.04$.
? One basis point of £30 million, in pounds? = 3000 || $0.0001 \times 30{,}000{,}000$.
? Bid 19.95, ask 20.05. The mid? = 20 || Halfway.

@@ tvm
goal: Move money through time in either direction ;; Derive the perpetuity and annuity, not memorise them ;; Compare rates quoted differently
# One idea: £1 now beats £1 later
::graph compound d=f r=0.06 t=12 m=1 | Interest on interest bends the line upwards. Then switch to "worth today" and see the same curve upside down.
::steps Forwards and backwards
\text{after 1 year}: \quad &C(1+r) || Add the interest
\text{after } t \text{ years}: \quad &C(1+r)^t || Each year multiplies
\text{so } PV &= \dfrac{C}{(1+r)^t} || Undo it by dividing
# Compounding more often
::steps From monthly to all the time
\Big(1 + \frac rm\Big)^{mt} &\to e^{rt} || As $m$ grows: this is one definition of $e$
1 + r_{\text{year}} &= e^{r_c} || The same growth, two languages
r_c &= \ln(1 + r_{\text{year}}) || 5% a year is 4.879% continuous
%% near(log(1.05),.04879,1e-5)

::predict A card charges 2% a month. The yearly rate is... || 24% ;; *26.8% ;; 20.4% || $1.02^{12} = 1.268$. The 24% ignores interest on interest.
%% near(1.02**12,1.2682,1e-4)

# A payment for ever
::steps Derive it in three lines
S &= \dfrac{C}{1+r} + \dfrac{C}{(1+r)^2} + \dots || Every payment, brought back
(1+r)S &= C + S || Multiply through: the first payment pops out and the rest is $S$ again
S &= \dfrac{C}{r} || Solve
::steps A payment for $n$ years
\text{for ever, from now} &= \dfrac Cr || All of it
\text{for ever, starting after year } n &= \dfrac Cr \cdot \dfrac{1}{(1+r)^n} || The same, further away
\text{difference} &= \dfrac Cr\left(1 - \dfrac{1}{(1+r)^n}\right) || That leaves the first $n$
::ex A 25-year mortgage || £200,000 at 0.4% a month, 300 payments. How much a month?
Annuity factor: $\dfrac{1 - 1.004^{-300}}{0.004} = 174.5$. So $200{,}000/174.5 \approx$ **£1,146**. In total you pay about £344,000.
%% near((1-1.004**-300)/.004,174.5,.05) and near(200000/((1-1.004**-300)/.004),1146,.6)

~~~py Check it month by month
owed, rate, pay = 200_000, 0.004, 1145.96
interest_paid = 0
for month in range(300):
    interest = owed * rate
    interest_paid += interest
    owed += interest - pay
print(f"left after 25 years: £{owed:.0f}, interest paid: £{interest_paid:,.0f}")
~~~
? What rate doubles money in 9 years, roughly, in percent? || = 8 ~0.1 || Rule of 72: $72/9$.
::trap
The perpetuity formula assumes the first payment is **one period from now**. If it's paid today as well, add $C$.
::fill Your turn
? Value today of £133.10 in 3 years at 10%? = 100 || $1.1^3 = 1.331$.
? £50 a year for ever, growing 2%, rate 7%? = 1000 || $50/0.05$.
? Continuous rates of 3% then 5%, a year each. Total growth, as a power of $e$? = 0.08 || They add.

@@ curve
goal: Pull discount factors out of market prices ;; Turn them into forwards ;; Say what a curve trade bets on
# Three curves, one truth
::graph curve s=0.03 l=0.05 h=0 t=5 | Zero, forward and par rates say the same thing in three ways. Make the curve slope down and see the forwards fall fastest.
**Discount factor** $DF_t$: what £1 at time $t$ is worth today. Everything else comes from it.
::steps The three rates from discount factors
DF_t &= \dfrac{1}{(1+z_t)^t} || Zero rate: one payment
1 + f_{t,t+1} &= \dfrac{DF_t}{DF_{t+1}} || Forward: from $t$ to $t+1$
c_n &= \dfrac{1 - DF_n}{DF_1 + \dots + DF_n} || Par rate: the coupon that makes a bond worth 100
::predict The zero curve rises from 3% to 4% in year two. The one-year forward is... || 4% ;; 3.5% ;; *about 5% || The second year has to pull the **average** up from 3 to 4, so it must be about 5. Exactly like needing 5 on your second test.
# Bootstrapping: one bond at a time
::steps Prices of 100: a 1-year bond with coupon 4%, a 2-year with 5%
100 &= 104\, DF_1 \Rightarrow DF_1 = 0.96154 || Only one payment
100 &= 5\,DF_1 + 105\,DF_2 || Two payments, and one is known
DF_2 &= \dfrac{100 - 4.8077}{105} = 0.90659 || Solve for the new one
z_2 &= 0.90659^{-1/2} - 1 = 5.03\% || A bit above the coupon
%% near(100/104,.96154,1e-5) and near((100-5*100/104)/105,.90659,1e-5) and near(((100-5*100/104)/105)**-.5-1,.0503,1e-4)

~~~py Five bonds in, one curve out
coupons = [0.040, 0.050, 0.052, 0.053, 0.0535]     # par bonds, 1 to 5 years
df = []
for c in coupons:
    df.append((1 - c * sum(df)) / (1 + c))
for t, d in enumerate(df, 1):
    before = df[t - 2] if t > 1 else 1.0
    zero, forward = d ** (-1 / t) - 1, before / d - 1
    print(f"year {t}: DF {d:.4f}  zero {zero:.2%}  forward {forward:.2%}")
~~~
# Reading the shape
::table
Shape | Usual story | Who minds
upward | lenders want paying to wait, or rises expected | normal
flat | change is coming, nobody's sure which | banks earn less
inverted | cuts expected, often a slowdown | banks: they borrow short and lend long

Shape isn't only a forecast. Part of a long rate is a **term premium**, extra pay for risk. So a forward isn't simply what people expect.
# Trading the shape
::ex A steepener || You think the gap between 2-year and 10-year rates will widen. The 2-year loses £190 per basis point per £1m and the 10-year £800. How do you bet on the gap only?
Buy the 2-year and sell the 10-year, in sizes where a parallel move cancels: $800/190 = 4.2$ times as much of the 2-year. If both rise by 10bp, you make nothing. If the 10-year rises by 10bp more than the 2-year, you gain.
%% near(800/190,4.21,.01)

? $DF_3 = 0.90$ and $DF_4 = 0.86$. The forward for year four, in percent to one decimal? || = 4.7 ~0.06 || $0.90/0.86 - 1$.
::trap
Discounting everything at the bond's own yield. That's one average rate. For anything with unusual payments, use a separate $DF$ for each date.
::fill Your turn
? 1-year zero 2%, 2-year zero 4%. The forward, in percent to 1 decimal? = 6 ~0.06 || $1.04^2/1.02 - 1 = 6.04\%$.
? $DF_2 = 0.25$ for a very high rate. The 2-year zero rate in percent? = 100 || $0.25^{-1/2} = 2$.
? Trade sizes: legs lose £300 and £900 per bp per £1m. £1m of the second needs how many £m of the first? = 3 || Match the pounds per bp.

@@ swaps
goal: Price a swap from discount factors ;; Value one later and give its DV01 ;; Explain who uses it and what can go wrong
# Two loans that cancel
Pay fixed and receive floating is the same as **owning a floating-rate bond and owing a fixed one**. The £100m at the end cancels. That's why it never changes hands.
::steps The fair fixed rate
\text{floating bond} &= 1 || Just after a payment it's worth face value: it always pays the going rate
\text{fixed bond} &= s\,(DF_1 + \dots + DF_n) + DF_n || Coupons, plus the face value back
1 &= sA + DF_n || Equal today, with $A$ for the annuity
s &= \dfrac{1 - DF_n}{A} || The same as a par bond's coupon
::ex Three years || $DF$ = 0.97, 0.94, 0.90. The fair rate?
$A = 2.81$, so $s = 0.10/2.81 = $ **3.56%**.
%% near(.10/2.81,.03559,1e-5)

# Later, rates have moved
::graph swapv w=pay k=0.04 r=0.05 n=5 | Paying fixed gains when rates rise. Switch to "receive fixed" and the line flips.
::steps Value of an old swap
\text{keep the old one and take the opposite new one} & || The floating sides cancel
\text{you're left with } (s_{\text{now}} - s_{\text{old}}) &\text{ a year for the years left} || A plain annuity
V &= (s_{\text{now}} - s_{\text{old}}) \times A \times N || $N$ is the notional
::predict A 10-year and a 2-year swap, same size. Rates rise 0.5%. Which changes more in value? || The same ;; The 2-year ;; *The 10-year, about four to five times as much || Value is the rate gap times the annuity, and ten years of payments beat two.
# DV01: the number a rates desk lives by
**DV01** is the change in value for one basis point.
::steps
\text{DV01} &\approx A \times N \times 0.0001 || One hundredth of a percent, for each year left
&= 8 \times 100{,}000{,}000 \times 0.0001 || A 10-year swap with an annuity near 8
&= £80{,}000 || Per basis point. A 25bp day is £2 million
%% near(8*1e8*1e-4,80000)

~~~py Price it, then bump it
def curve(z):
    return [(1 + z) ** -t for t in range(1, 6)]

def value(fixed, z, notional=100e6):
    df = curve(z)
    return (1 - df[-1] - fixed * sum(df)) * notional       # pay fixed

fair = (1 - curve(.04)[-1]) / sum(curve(.04))
print(f"fair rate {fair:.4%}, value at the start £{value(fair, .04):.0f}")
print(f"after rates rise to 5%: £{value(fair, .05):,.0f}")
print(f"DV01: £{value(fair, .0401) - value(fair, .04):,.0f}")
~~~
# Who, and what goes wrong
::table
Who | Does | Because
company with a floating loan | pays fixed | wants certainty
pension fund | receives fixed for decades | owes fixed-like pensions
bank with fixed mortgages | pays fixed | its deposits cost a floating rate
::ex UK pension funds, autumn 2022 || They received fixed with borrowed exposure. Gilt yields jumped by more than a percentage point in days. What happened?
Their swaps and gilt repos lost value, so they had to hand over cash **now**, even though higher rates also shrank what they owed later. They sold gilts to raise it, which pushed yields up again. The Bank of England stepped in to buy. The lesson: a good hedge can still kill you through **cash calls**.
Since the end of LIBOR, sterling swaps use **SONIA**, an average of overnight rates, compounded over the period.
? Annuity 4.5, notional £20m, rates are 0.4% above your fixed rate and you pay fixed. Value in £ thousands? || = 360 || $0.004 \times 4.5 \times 20{,}000{,}000$.
::trap
"Notional £100m, so I could lose £100m." No, only the interest difference is at stake. But over 30 years and a big move, that's still tens of millions.
::fill Your turn
? $DF$s are 0.98 and 0.95. The 2-year swap rate, in percent to 1 decimal? = 2.6 ~0.06 || $0.05/1.93$.
? Annuity 7, notional £50m. DV01 in pounds? = 35000 || $7 \times 50{,}000{,}000 \times 0.0001$.
? You receive fixed 5% and the market is now 4%. Annuity 3, £10m. Your gain in £ thousands? = 300 || $0.01 \times 3 \times 10{,}000{,}000$.

@@ capm
goal: Estimate beta and hedge with it ;; Derive why only market risk is paid ;; Test an alpha claim
# A line through a cloud
::graph capmfit b=1.2 a=0.3 e=5 h=no | Sixty months of data. Press "Another 5 years" and watch the fitted alpha jump about while the true one stands still.
::steps Beta is a regression slope
\beta &= \dfrac{\text{Cov}(r_i, r_m)}{\text{Var}(r_m)} || Least squares
&= \rho\,\dfrac{\sigma_i}{\sigma_m} || Since covariance is $\rho\sigma_i\sigma_m$
\sigma_i^2 &= \underbrace{\beta^2\sigma_m^2}_{\text{market}} + \underbrace{\sigma_\varepsilon^2}_{\text{private}} || Two parts that don't overlap
::ex Split the risk || Volatility 30%, beta 1.2, market volatility 15%. How much is private?
Market part: $1.2 \times 15 = 18\%$. Private: $\sqrt{30^2 - 18^2} = $ **24%**. In variance, 36% is market and 64% is private.
%% near((900-324)**.5,24) and near(324/900,.36)

# Why private risk isn't paid
::steps Hold $n$ shares equally, private risks independent
\text{private variance} &= \dfrac{1}{n^2}\sum\sigma_{\varepsilon}^2 = \dfrac{\bar\sigma_\varepsilon^2}{n} || Shrinks away
\text{market variance} &= \bar\beta^2\sigma_m^2 || Doesn't
\text{risk you can drop for free} &\Rightarrow \text{no reward} || That's the whole argument
::steps How much is market risk paid?
\text{market pays } E[r_m] - r_f &\text{ for } \beta = 1 || The price of one unit
E[r_i] - r_f &= \beta_i\,(E[r_m] - r_f) || So a share with $\beta_i$ units earns that many times as much
::predict Two shares each have volatility 40%. One has beta 0.3, the other 1.5. Under CAPM... || they earn the same ;; *the second earns more ;; the first earns more || Same total risk, but the first is mostly private risk, which you can spread away.
# Hedging with beta
::steps Hold £2m of a share with $\beta = 1.4$
\text{market exposure} &= 1.4 \times £2\text{m} = £2.8\text{m} || What it moves like
\text{sell} &= £2.8\text{m of index futures} || Now a market move cancels
\text{left} &= \alpha + \varepsilon || Your view on the company, alone
Turn on "Hedge out the market" in the graph above: the cloud goes flat.
# Is it really alpha?
More factors explain more. A fund that beats the market by 3% a year may just own small, cheap companies.
~~~py A star manager, unmasked
import numpy as np
rng = np.random.default_rng(3)
n = 120                                                      # ten years of months
mkt, size, value = rng.normal([.5, .2, .3], [4.2, 2.5, 2.5], (n, 3)).T
fund = 0.0 + 1.0 * mkt + 0.6 * size + 0.5 * value + rng.normal(0, 1, n)

def alpha(*factors):
    X = np.column_stack([np.ones(n), *factors])
    b, *_ = np.linalg.lstsq(X, fund, rcond=None)
    e = fund - X @ b
    se = np.sqrt(e @ e / (n - X.shape[1]) * np.linalg.inv(X.T @ X)[0, 0])
    return b[0], b[0] / se

print("market only:   alpha %.2f%% a month, t = %.1f" % alpha(mkt))
print("three factors: alpha %.2f%% a month, t = %.1f" % alpha(mkt, size, value))
~~~
The fund was built with no alpha. The one-factor test credits it with skill that belongs to two well-known patterns.
? $\rho = 0.5$, share volatility 36%, market 18%. Beta? || = 1 || $0.5 \times 2$.
::trap
Beta isn't fixed. Companies change, and in a crash most betas and correlations rise together. Quote the period you used.
::fill Your turn
? $r_f = 2\%$, market expected 7%, $\beta = 0.8$. CAPM's answer in percent? = 6 || $2 + 0.8 \times 5$.
? £5m portfolio, beta 0.9. £ millions of futures to sell? = 4.5 || $0.9 \times 5$.
? Volatility 25%, beta 1, market 20%. Private volatility in percent? = 15 || $\sqrt{625-400}$.

@@ betting
goal: Turn odds into probabilities and find the edge ;; Derive the Kelly bet ;; Update and resize when news arrives
# A price is a probability in disguise
::table Three ways to write 25%
Style | Looks like | Probability
fractional | 3 to 1 | $\dfrac{1}{3+1}$
decimal | 4.00 | $\dfrac1{4}$
contract | pays £1, costs 25p | the price
::steps Edge on a £1 stake
E &= p\cdot b - (1-p)\cdot 1 || Win $b$ or lose the stake
&= p(b+1) - 1 || Tidy
E > 0 &\iff p > \dfrac{1}{b+1} || Your chance beats the chance in the price
::ex The bookmaker's cut || Three horses at 1 to 1, 2 to 1 and 4 to 1. What do the implied chances add to?
$\frac12 + \frac13 + \frac15 = 1.033$. The extra 3.3% is the bookmaker's margin. Divide each by 1.033 for their real view.
%% near(1/2+1/3+1/5,1.0333,1e-4)

# How much? The curve that matters most
::graph kelly p=0.6 b=1 f=0.1 | Slide your bet. Too small wastes the edge. Past double the best size, you lose money on a winning game.
::steps Derive it
\text{after one bet}: \quad &\times(1+bf) \text{ or } \times(1-f) || Your money multiplies
g(f) &= p\ln(1+bf) + q\ln(1-f) || Growth per bet, with $q = 1-p$
g'(f) &= \dfrac{pb}{1+bf} - \dfrac{q}{1-f} = 0 || The top of the hill
pb(1-f) &= q(1+bf) || Cross-multiply
f^* &= \dfrac{pb - q}{b} || Collect the $f$ terms, using $p+q=1$
In words: **edge divided by odds**.
::predict You think $p = 0.55$ at even money, but it's really 0.52. You bet what you believe is full Kelly, 10%. What happens over time? || You grow, more slowly ;; Nothing ;; *You shrink || True Kelly is 4%. You're betting $2\frac12$ times that, past the point where growth turns negative.
# Why half?
::steps Near the top the hill is a parabola
g(f) &\approx g^* - c\,(f - f^*)^2 || For small bets
g(f^*/2) &\approx \tfrac34 g^* || Half the distance down, a quarter of the drop
You give up a quarter of the growth for half the swings, and you're protected if your guess at $p$ is too high.
# News arrives
::ex Resize || A contract pays £100 if two of three coins land heads (or more). It trades at 50. The first coin shows heads. What now?
You need at least one head from two: $1 - \frac14 = 75\%$. Fair value is £75. If it still trades at 60, buy: each £60 wins £40, so $b = \frac23$ and Kelly says $f = \dfrac{0.75\times\frac23 - 0.25}{2/3} = 37.5\%$. Half of that is plenty.
%% near((.75*2/3-.25)/(2/3),.375)

::say
"My fair was 50. A head came, so it's now 75. You're offering at 60, which is an edge of 15. I'll buy, but not everything, because I might have missed something."
? Decimal odds of 5.00. The implied chance, in percent? || = 20 || $1/5$.
::trap
Never bet your whole bank, however good the odds. $\ln(1-f)$ goes to minus infinity as $f \to 1$: one loss ends the game.
::fill Your turn
? $p = 0.5$, odds 2 to 1. Kelly, in percent? = 25 || $(1 - 0.5)/2$.
? $p = 0.25$, odds 4 to 1. Expected profit per £1? = 0.25 || $0.25 \times 5 - 1$.
? $p = 0.4$, even money. How much do you bet, in percent? = 0 || No edge.

@@ kelly2
goal: See a winning strategy lose ;; Measure and survive drawdowns ;; Compute the chance of going broke
# Same coin, different sizes
::graph bank p=0.55 f=0.1 | The coin favours you in every picture. Slide the bet to 20%, then 40%, and watch the middle line.
::steps Average against typical
E[\text{bank}] &= \big(1 + f(2p-1)\big)^n || The average grows with $f$, always
\text{middle outcome} &= e^{n g(f)} || What usually happens
f = 0.3,\ p = 0.55: \quad E &= 1.03^{200} = 369, \quad \text{middle} = 0.039 || The average is a few enormous winners. You're probably not one
%% near(1.03**200,369,1) and near(exp(200*(.55*log(1.3)+.45*log(.7))),.039,.001)

::predict A strategy's **average** result is excellent. What else must you ask? || Nothing ;; *What does the middle outcome look like? ;; Who designed it? || If the average comes from rare huge wins, most people who follow it lose.
# Losses aren't symmetric
::steps
\text{lose } d, \text{ then need } x: \quad (1-d)(1+x) &= 1 || Back to the start
x &= \dfrac{d}{1-d} || 10% needs 11%, 50% needs 100%, 90% needs 900%
# Drawdown: how far from the top?
::graph drawdown S=1 v=0.1 | Five years with real skill. The shaded part is time spent below the best point, which is most of it.
::steps How big is normal? Growth $\mu$, volatility $\sigma$
P(\text{a fall of } d \text{ from today, ever}) &= e^{-2\mu d/\sigma^2} || For a drifting random walk
\mu = 10\%,\ \sigma = 10\%: \quad &e^{-20d} || A Sharpe ratio of 1
d = 10\%: \quad &e^{-2} = 13.5\% || Quite likely, even when all is well
%% near(exp(-2),.1353,1e-4)

At full Kelly the chance of ever falling to a fraction $x$ of your money is $x$ itself. So a **50% chance of halving** at some time. At half Kelly it's $x^3$, or 12.5%.
%% .5**3==.125

# Going broke with fixed bets
::steps Chance of ever losing $a$ units, winning each with chance $p > \frac12$
h_1 &= q + p\,h_1^2 || Lose now, or win and then lose two
0 &= p h_1^2 - h_1 + q || A quadratic, with roots 1 and $q/p$
h_1 &= \dfrac qp, \quad h_a = \Big(\dfrac qp\Big)^a || Losing $a$ units means losing one, $a$ times
~~~py Check it
import random
random.seed(2)
def broke(a, p, cap=60):
    while 0 < a < cap:                 # from 60 up, ruin is almost impossible
        a += 1 if random.random() < p else -1
    return a == 0
runs = 20_000
print("simulated", round(sum(broke(5, .55) for _ in range(runs)) / runs, 3))
print("formula  ", round((.45 / .55) ** 5, 3))
~~~
# Rules people actually use
::table
Rule | Stops
bet half Kelly or less | overestimating your edge
a hard cap on any one position | the thing you didn't think of
cut size after a set drawdown | digging deeper
never add to a loser without **new** information | turning a small loss into a large one
::ex Long-Term Capital Management, 1998 || Clever trades, borrowed about 25 times its capital. Spreads widened when Russia defaulted. The trades mostly came right later. Why did it fail?
At 25 times, a 4% fall wipes you out. They were right, but not solvent long enough to see it. Size, not direction, killed them.
%% 1/25==.04

? A 60% loss needs what gain to recover, in percent? || = 150 || $0.6/0.4$.
::trap
Doubling after each loss. You win a little, nearly always, until the one run that takes everything. The expected value never improves.
::fill Your turn
? $p = 0.6$, 3 units. Chance of ever going broke, 3 decimals? = 0.296 ~0.001 || $(2/3)^3$.
? Full Kelly: the chance of ever falling to a fifth of today's money, in percent? = 20 || It's $x$.
? A fund falls 25%. Gain needed, in percent, to 1 decimal? = 33.3 ~0.1 || $0.25/0.75$.

@@ perf
goal: Compute a Sharpe ratio and say how sure you are ;; Spot a flattering track record ;; Explain where a return came from
# Return for each unit of worry
::steps Why $\sqrt{252}$?
\text{yearly mean} &= 252\,\mu_d || Means add
\text{yearly sd} &= \sqrt{252}\,\sigma_d || Variances add, if days are independent
\text{Sharpe}_y &= \dfrac{252\mu_d}{\sqrt{252}\,\sigma_d} = \sqrt{252}\,\dfrac{\mu_d}{\sigma_d} || About 15.9 times the daily one
# How sure are you?
::graph skill S=0.5 T=3 | After three years, a manager with a true Sharpe of 0.5 could easily show a loss, or look like a star.
::steps
\text{t-statistic} &= \dfrac{\mu T}{\sigma\sqrt T} = \text{Sharpe} \times \sqrt T || Total gain over its own noise
\text{to reach } 1.96: \quad T &= \Big(\dfrac{1.96}{\text{Sharpe}}\Big)^2 || Sharpe 0.5: over 15 years. Sharpe 2: one year
::predict A fund shows a Sharpe of 1 over 1 year. What's the 95% range for the truth? || 0.9 to 1.1 ;; 0.5 to 1.5 ;; *about −1 to 3 || The error is $1/\sqrt{1} = 1$, doubled each way. One year tells you nearly nothing.
# Ways to look good
::table
Trick | Why the Sharpe looks great | Catch it with
selling insurance | small steady gains | worst day, skew, "what if it crashes 20%?"
prices that rarely update | volatility looks tiny | returns that follow yesterday's
picking the start date | the bad year is missing | the full history
closing the losers | only survivors are shown | ask about dead funds
~~~py A lovely Sharpe that ends badly
import numpy as np
rng = np.random.default_rng(0)
shape = (20000, 60)                                    # 20,000 funds, 60 months
month = np.where(rng.random(shape) < 0.02, -0.25, 0.01) + rng.normal(0, .004, shape)
calm = month[(month > -0.1).all(axis=1)]               # five years, no crash yet
sr = lambda x: np.sqrt(12) * x.mean() / x.std()
print(f"no crash seen in 5 years: {len(calm) / 20000:.0%} of funds, Sharpe {sr(calm):.1f}")
print(f"all funds: Sharpe {sr(month):.1f}, average {12 * month.mean():.1%} a year")
~~~
%% near(.98**60,.2976,1e-3)

Three in ten such funds go five years without trouble and show a Sharpe near 9. The truth, with the 1-in-50 disasters included, is 0.5.
# Where did it come from?
::steps Split a return
r - r_f &= \alpha + \beta(r_m - r_f) + \text{factors} + \varepsilon || Regress on what's cheap to buy
12\% &= 3\% + 1.1 \times 7\% + 1.3\% || Alpha 3, market 7.7, the rest noise
%% near(3+1.1*7+1.3,12)

Pay high fees for the 3, not for the 7.7. An index fund sells that part for nearly nothing.
**Information ratio** = alpha divided by the volatility of $\varepsilon$. It asks: is the skill steady?
? Daily mean 0.04%, daily volatility 0.8%. Yearly Sharpe, 2 decimals? || = 0.79 ~0.01 || $0.05 \times 15.87$.
::trap
Comparing Sharpe ratios with different time steps. A monthly 0.3 and a daily 0.07 are nearly the same: $0.3\sqrt{12} = 1.04$ and $0.07\sqrt{252} = 1.11$.
%% near(.3*12**.5,1.04,.005) and near(.07*252**.5,1.11,.005)
::fill Your turn
? True Sharpe 1. Years to reach $t = 3$? = 9 || $3^2$.
? Return 14%, risk-free 4%, volatility 20%. Sharpe? = 0.5 || $10/20$.
? Alpha 2%, private volatility 5%. Information ratio? = 0.4 || $2/5$.

@@ games
goal: Find a Nash equilibrium in a small table ;; Compute a mixed strategy and its value ;; Reason in levels about other people
# Best replies
::steps A pricing game: each shop chooses High or Low
\text{both High}: 10, 10 \quad &\text{both Low}: 6, 6 || Profits, you then them
\text{you Low, they High}: 14, 3 \quad &\text{you High, they Low}: 3, 14 || Undercutting pays
\text{if they're High, Low gives you } 14 > 10 &\quad \text{if they're Low, } 6 > 3 || Low is better either way
\text{(Low, Low)} & || Nobody gains by moving alone. That's the equilibrium, though both prefer (High, High)
::predict The game will be played many times, with no known last round. What changes? || Nothing ;; *Cooperation can hold, because cheating is punished later ;; The higher number wins || "I'll stay high while you do" works if the future matters enough. With a **known** last round, it unravels from the end.
# When being predictable loses
::graph mixed a=3 b=1 m=2 x=0.6 | Two lines: your average if they show heads, and if they show tails. A clever opponent always gives you the lower one. So go to the crossing.
::steps Matching coins: win 3 on heads-heads, 1 on tails-tails, lose 2 otherwise
\text{they show heads}: \quad &3p - 2(1-p) = 5p - 2 || Your average, showing heads with chance $p$
\text{they show tails}: \quad &-2p + (1-p) = 1 - 3p || The other line
5p - 2 = 1 - 3p &\Rightarrow p = \tfrac38 || Cross them
\text{value} &= 1 - \tfrac98 = -\tfrac18 || You lose 12.5p a game, whatever they do
The offer sounded fair: "you win 3 or 1, I win 2, and it averages 2". It isn't. Show it's a trap by finding the opponent's own $\frac38$.
~~~py Any two-by-two game
def solve(a, b, c, d):
    """You pick a row, they pick a column. Your winnings are [[a, b], [c, d]]."""
    low, high = max(min(a, b), min(c, d)), min(max(a, c), max(b, d))
    if low == high:
        return "one fixed choice is best", low
    p = (d - c) / (a - b - c + d)
    return f"play row 1 with chance {p:.3f}", round(a * p + c * (1 - p), 3)

print(solve(3, -2, -2, 1))
print(solve(4, 2, 1, 0))
~~~
# Thinking about thinkers
::ex Guess two-thirds of the average || Everyone picks 0 to 100. Closest to two-thirds of the average wins. What do you pick?
If everyone's random, the average is 50 and you'd say 33. If they all think that, 22. Keep going and you reach 0, the only equilibrium. But real groups don't get there. First-time groups usually land with a winning number somewhere from the high teens to the mid twenties. **Best answer: say where the theory ends, then where people stop.**
# Working backwards
When players take turns, solve the end first and then step back. One move from the end is easy. Each earlier state asks "what will they do next?" The puzzles in chapter 2 train exactly this.
? In the shops game, what does each lose by both playing Low and not both High? || = 4 || $10 - 6$.
::trap
Confusing "best for us" with "stable". An equilibrium only means nobody wants to move **alone**.
::fill Your turn
? You win 1 if coins match and lose 1 if they don't. Best chance of heads? = 0.5 || By symmetry.
? The value of that game? = 0 || Fair.
? Win 4 on heads-heads, 1 on tails-tails, lose 2 on a mismatch. Value? = 0 || $4p-2(1-p) = -2p+(1-p)$ gives $p=\frac13$ and value 0.

@@ auctions
goal: Know what to bid in each type of auction ;; Derive bid shading ;; Correct for the winner's curse
# Second price: just tell the truth
::steps Your value is $v$, the best rival bid is $m$. You win if you bid above $m$, and pay $m$
\text{bid too high matters only if } v < m < b: \quad &\text{you win and lose money} || Bad
\text{bid too low matters only if } b < m < v: \quad &\text{you miss a profit} || Also bad
\text{otherwise} &\text{ nothing changes} || So bid exactly $v$
Your bid decides **whether** you win, never **what** you pay.
# First price: shade
::graph shade v=0.8 n=4 x=0.75 | Bid your value and you win often but earn nothing. The best bid sits below it, by less when there are more rivals.
::steps Values spread evenly on 0 to 1, and rivals bid a fraction $k$ of theirs
P(\text{I beat one rival}) &= P(k v_j < b) = \dfrac bk || One rival
P(\text{I win}) &= \Big(\dfrac bk\Big)^{n-1} || All $n-1$
\text{profit} &= (v - b)\,\dfrac{b^{n-1}}{k^{n-1}} || Gain times chance
0 &= -b^{n-1} + (v-b)(n-1)b^{n-2} || Differentiate
b &= \dfrac{n-1}{n}\,v || Solve. And $k = \frac{n-1}n$ makes everyone consistent
::predict Which auction earns the seller more on average here: first price or second price? || First ;; Second ;; *The same || Second price: people bid higher but pay the runner-up. First price: they shade by exactly that much. This is the **revenue equivalence** result, and it needs private, independent values.
::steps The seller's average, both ways, with $n$ bidders
\text{second price} &= E[\text{second highest of } n] = \dfrac{n-1}{n+1} || Order statistics of uniforms
\text{first price} &= \dfrac{n-1}{n}\,E[\text{highest}] = \dfrac{n-1}{n}\cdot\dfrac{n}{n+1} || Shaded highest value
&= \dfrac{n-1}{n+1} || The same
# The winner's curse
Oil fields, companies, a jar of coins: the thing is worth the **same** to everyone, and nobody knows how much.
::graph curse n=8 s=12 d=0 | Each guess is right on average. The highest guess is not. Add bidders, then add a discount until the winner breaks even.
~~~py How far to shade
import random, statistics as st
random.seed(2)
def overbid(n, spread, runs=20_000):
    return st.mean(max(random.gauss(0, spread) for _ in range(n)) for _ in range(runs))
for n in (2, 5, 10, 20):
    print(f"{n:2d} bidders: the winner's guess is {overbid(n, 10):.1f} too high")
~~~
The spread of guesses here is 10. With 20 bidders, take off nearly two whole spreads.
::ex Quoting is an auction too || A client asks five banks for a price and deals with the best one. You win. What have you learnt?
The other four thought it was worth less than you'd pay. So a bank's hit rate alone means little: winning **more** often can mean you're the one who's wrong. Desks check how prices move after they win.
? First price, 5 bidders, value £50, uniform values. Best bid? || = 40 || $\frac45 \times 50$.
::say
"First, is the value private or the same for all of us? If it's private, I shade by one over $n$. If it's common, I first ask what winning would tell me."
::trap
More bidders pull in two directions. In a private-value first-price auction, bid closer to your value. In a common-value one, the curse gets worse, so shade your **estimate** more.
::fill Your turn
? Second-price auction, value £70, the next bid is £55. Your profit in £? = 15 || You pay 55.
? 3 bidders, uniform 0 to 100. The seller's average revenue? = 50 || $100 \times \frac{2}{4}$.
? 2 bidders, uniform values, yours is 0.6, first price. Your bid? = 0.3 || Half.

@@ marketmaking
goal: Quote, get hit and move the right way ;; Set a width from the people you face ;; Control your position
# Four numbers in your head
Fair value. Width. Position. Reason for the last trade. Say each quote as "bid **at** ask", low first.
::graph quote w=2 i=5 k=0.25 v=50 | You're long 5. Lean your quotes down: your ask looks tempting, your bid doesn't, and you're likely to sell.
::steps The lean
\text{middle} &= \text{fair} - k \times \text{position} || Long: move down. Short: move up
\text{bid} &= \text{middle} - w, \quad \text{ask} = \text{middle} + w || Same width around the new middle
\text{fair } 50,\ k = 0.25,\ \text{position } 5: &\quad 46.75 \text{ at } 50.75 || You'd still sell above fair
%% 50-.25*5-2==46.75 and 50-.25*5+2==50.75

# How wide? Pay for the informed
::steps Some traders know the value, some don't
\text{worth 60 or 40, equally likely} &\Rightarrow \text{fair } 50 || Before anyone trades
\text{a share } \mu \text{ know which} & || They buy at 60s and sell at 40s. The rest are random
P(\text{buy} \mid 60) &= \mu + \tfrac{1-\mu}{2}, \quad P(\text{buy} \mid 40) = \tfrac{1-\mu}{2} || Informed ones only buy when it's 60
P(60 \mid \text{buy}) &= \tfrac{1+\mu}{2} || Bayes
\text{ask} &= 50 + 10\mu, \quad \text{bid} = 50 - 10\mu || Fair value **given** that trade
So the spread is $20\mu$, even with no costs and no profit. If 30% know, quote 47 at 53 just to break even.
::predict They buy from you twice in a row at your ask. Under this model with $\mu = 0.3$, what's fair now? || 53 ;; *about 55.5 ;; 60 || Odds multiply: $\left(\frac{1.3}{0.7}\right)^2 = 3.45$, so $P(60) = 77.5\%$ and fair is $40 + 20 \times 0.775 = 55.5$.
%% near((1.3/.7)**2,3.449,.001) and near(40+20*3.449/4.449,55.5,.01)

~~~py Learn from every trade
def quotes(p60, mu):
    buy60, buy40 = mu + (1 - mu) / 2, (1 - mu) / 2
    after = lambda a, b: p60 * a / (p60 * a + (1 - p60) * b)
    up, down = after(buy60, buy40), after(1 - buy60, 1 - buy40)
    return 40 + 20 * down, 40 + 20 * up, down, up

p = 0.5
for trade in ["buy", "buy", "sell", "buy", "buy"]:
    bid, ask, down, up = quotes(p, 0.3)
    print(f"quote {bid:5.2f} at {ask:5.2f}   they {trade}")
    p = up if trade == "buy" else down
~~~
# A round of the game
::ex Heads in twenty flips || You're asked for a market on the number of heads in 20 flips. The first five are then shown: all heads. Walk through it.
**Before:** fair 10, standard deviation $\sqrt{20 \times \frac14} \approx 2.2$. Quote "9.5 at 10.5". They buy at 10.5, so you're short 1 and nudge up: "9.75 at 10.75". **Five heads appear:** fair is $5 + 7.5 = 12.5$. Fifteen flips are left, so you're a little surer. Quote "12 at 13". You're short from 10.5 and would like to buy: lean to "12.25 at 13.25".
%% near(5**.5,2.236,.001)

::table
They do | You do | Say
buy once | move up a little | "You bought, so I'll be a bit higher"
keep buying | move up more each time | "You're telling me something"
nothing for a while | tighten | "I'll go tighter"
ask for more size | widen, or offer a smaller size | "For a hundred, I'm wider"
? Position is short 4, lean 0.5 for each unit, fair 20. Your middle? || = 22 || $20 + 2$.
::say
"I'm 48 at 52. Mine is 50, and I'm two wide each side because I've only seen one card."
::trap
Moving your **fair value** because of your position. Being long doesn't make it worth less. It only makes you keener to sell. Keep the two apart, and say which one moved.
::fill Your turn
? 40% informed, value 0 or 100 equally likely. Break-even ask? = 70 || $50 + 50 \times 0.4$.
? You buy at 47 and sell at 51. Profit on 10 units? = 40 || $4 \times 10$.
? Two dice, one shows 5. Fair value of the sum? = 8.5 || $5 + 3.5$.

@@ orderbook
goal: Work out what a market order really pays ;; Estimate the value of a place in the queue ;; Read pressure from the book
# Walk up the book
::graph ladder s=buy q=900 | Your order takes the best price first, then climbs. The first 300 are cheap. The rest aren't.
::steps Buy 900 from the book above
300 \times 100.02 + 500 \times 100.03 + 100 \times 100.04 &= 90{,}025 || Level by level
\div\, 900 &= 100.0278 || Average price
- \text{ mid } 100.01 &= 1.78\text{p a share} || Or £16 on the order
%% near(300*100.02+500*100.03+100*100.04,90025) and near(90025/900,100.02778,1e-5)

# Who gets served first?
Best price wins. At the same price, first in the queue wins. So **being early is worth something**.
~~~trace A tiny matching engine
from collections import deque
asks = {101: deque([["Ann", 2], ["Bob", 5]]), 102: deque([["Cat", 4]])}
want = 6
while want and asks:
    price = min(asks)
    order = asks[price][0]
    take = min(want, order[1])
    print("buy", take, "from", order[0], "at", price)
    want -= take
    order[1] -= take
    if order[1] == 0:
        asks[price].popleft()
        if not asks[price]:
            del asks[price]
~~~
::predict You join the back of the queue to buy at the bid. When are you most likely to be filled? || When the price is about to rise ;; *When the price is about to fall ;; At random || To reach you, sellers must clear everyone in front. That happens when many people are selling.
# What a resting order earns
::steps Expected gain from a limit order
\text{gain} &= P(\text{fill}) \times \big(\text{half-spread} - E[\text{move against you} \mid \text{fill}]\big) || Both parts matter
\text{front of the queue}: &\quad 0.6 \times (1.0 - 0.6) = +0.24\text{p} || Filled by ordinary sellers
\text{back of the queue}: &\quad 0.3 \times (1.0 - 1.4) = -0.12\text{p} || Filled mostly when it's bad
%% near(.6*.4,.24) and near(.3*-.4,-.12)

Example numbers, but the shape is real. It's why firms spend fortunes to arrive a microsecond sooner.
# Pressure
::steps Lean the mid towards the thin side
I &= \dfrac{Q_b}{Q_b + Q_a} || Share of size on the bid
\text{microprice} &= I \times \text{ask} + (1-I) \times \text{bid} || More buyers: closer to the ask
600 \text{ bid at } 100.00,\ 300 \text{ asked at } 100.02: &\quad \tfrac23(100.02) + \tfrac13(100.00) = 100.0133 || Above the mid of 100.01
%% near(2/3*100.02+1/3*100,100.0133,1e-4)

It's a real signal over the next few moments, and usually smaller than the spread. So it helps you decide **when** to trade, not whether to.
::table
Order | Trades | Use when
market | now, at any price | you must be done
limit | at your price or better, maybe never | you can wait
immediate-or-cancel | what's there now, drop the rest | take a level without leaving a trace
post-only | only if it rests | you want the maker's rebate
stop | becomes a market order at a trigger | a safety net, but it can fill far away
? The book has 100 at 10.00 and 300 at 10.02. You buy 200. Your average price? || = 10.01 || Half at each.
::trap
Backtests that fill you at the mid, or whenever the price touches your order. Touching isn't filling: there was a queue.
::fill Your turn
? 800 on the bid, 200 on the ask. Imbalance? = 0.8 || $800/1000$.
? Bid 50.00, ask 50.10, imbalance 0.8. Microprice? = 50.08 || $0.8 \times 50.10 + 0.2 \times 50$.
? You sell 500: 200 at 9.99 and 300 at 9.98. Average, 3 decimals? = 9.984 ~0.0005 || $(1998 + 2994)/500$.

@@ execution
goal: Balance pushing the price against waiting ;; Derive the best trading time in a simple model ;; Measure cost honestly
# Two costs that pull apart
::graph execost q=0.2 v=0.02 u=0.6 T=1 | Fast: you push the price. Slow: it wanders without you. Drag the time to find the bottom.
::steps The best time, in a simple model
\text{impact} &= \sigma\sqrt{\dfrac{Q}{VT}} || Your share of the day's volume, square-rooted
\text{risk} &= \lambda\,\sigma\sqrt{\dfrac T3} || Spread of the average price while you sell steadily
0 &= -\dfrac{\sigma}{2}\sqrt{\dfrac QV}\,T^{-3/2} + \dfrac{\lambda\sigma}{2\sqrt3}\,T^{-1/2} || Slope of the total
T^* &= \dfrac{\sqrt{3\,Q/V}}{\lambda} || Volatility cancels: it raises both
::predict The order is four times as big. The best time is... || the same ;; *twice as long ;; four times as long || $T^*$ goes with the square root of size.
# Where does the "third" come from?
::steps You sell evenly over time $T$, so the shares left fall in a straight line
\text{left at time } t &= 1 - \dfrac tT || From everything to nothing
\text{Var} &= \sigma^2\int_0^T\Big(1 - \dfrac tT\Big)^2 dt || Only what's left is at risk
&= \dfrac{\sigma^2T}{3} || Integrate the square
# Slice it
::table
Method | Slices by | Good when | Weakness
TWAP | the clock | volume is odd or thin | predictable
VWAP | the usual pattern of volume | you'll be judged on the day's average | today may be different
share of volume | what's trading now | no view on time | may not finish
arrival price | a cost model, more at the start | you fear the price leaving | needs good estimates
~~~py Follow the day's usual pattern
usual = [18, 11, 8, 7, 7, 8, 11, 30]                 # % of volume in each hour
order = 50_000
plan = [round(order * u / 100) for u in usual]
prices = [100, 100.2, 100.4, 100.3, 100.5, 100.4, 100.6, 100.8]
vwap = sum(p * q for p, q in zip(prices, plan)) / sum(plan)
twap = sum(prices) / len(prices)
print(plan)
print(f"VWAP plan {vwap:.3f}, equal slices {twap:.3f}, arrival {prices[0]:.3f}")
~~~
Volume is heavy at the open and the close, so that's where a big order hides best.
# Measure from when you decided
::steps Implementation shortfall: want 10,000 at 50.00, buy 8,000 at 50.20, the rest never, price ends at 50.60
\text{paid too much} &= 8{,}000 \times 0.20 = £1{,}600 || On what you bought
\text{missed} &= 2{,}000 \times 0.60 = £1{,}200 || On what you didn't
\text{total} &= £2{,}800 = 56 \text{ basis points} || Of the £500,000 you wanted
%% near(2800/500000,.0056)

Measuring only the 8,000 makes a trader who gave up look good.
::ex Does the strategy survive? || Expected gain 0.5% a trade. Volatility 2% a day. At 1% of daily volume, impact each way is $2\% \times 0.1 = 0.2\%$. How big can you go before it's worthless?
In and out costs $2 \times 2\%\sqrt{x}$. Set equal to 0.5%: $\sqrt x = 0.125$, so $x = 1.6\%$ of daily volume. That's the **capacity**, and spread makes it smaller.
%% near((.005/.04)**2,.0156,1e-4)

? Volatility 1.5%, order 9% of a day's volume. Impact by the rule, in percent to 2 decimals? || = 0.45 || $1.5 \times 0.3$.
::trap
Judging yourself against the day's VWAP when you **are** much of the day's volume. You'd match it by definition, however much you moved the price.
::fill Your turn
? $Q/V = 0.12$, $\lambda = 0.6$. Best time in days? = 1 || $\sqrt{0.36}/0.6$.
? Buy at 20.10, decided at 20.00. Shortfall in basis points? = 50 || $0.10/20$.
? Impact is 0.2% at size $x$. At $9x$, in percent? = 0.6 || Three times.

@@ pairs
goal: Build a hedged pair and a z-score ;; Fit the speed of the return to normal ;; Work out what each trade earns after costs
# Together on average, apart today
::graph pair f=0.94 | Two prices tied together, with the gap below. Lower the pull and see how long you'd wait.
::steps From two prices to one signal
s_t &= Y_t - h X_t || The gap, with hedge ratio $h$ from a regression
z_t &= \dfrac{s_t - \bar s}{\sigma_s} || How unusual is today?
z > 2: &\ \text{sell } Y, \text{ buy } h \text{ of } X || Bet that it closes
::predict The gap widens from 2 to 3 standard deviations after you enter. What does the **model** say? || Close it ;; *It's an even better trade ;; Nothing || That's exactly the danger. The model says buy more, right up to the point where the link has broken. So decide your stop **before** you enter.
# How fast does it close?
::steps Fit $s_t = \phi s_{t-1} + \varepsilon_t$ (gap measured from its mean)
E[s_{t+k}] &= \phi^k s_t || Each day keeps a share $\phi$
\phi^k = \tfrac12 &\Rightarrow k = \dfrac{\ln\frac12}{\ln\phi} || Half-life
\phi = 0.94 &\Rightarrow 11.2 \text{ days} || Two weeks or so
\text{Var}(s) &= \dfrac{\sigma_\varepsilon^2}{1-\phi^2} || How wide it usually swings
%% near(log(.5)/log(.94),11.2,.01)

# What's it worth?
::steps Enter at $2\sigma_s$, leave at 0
\text{gain} &= 2\sigma_s - \text{costs} || Four trades: in and out, on two legs
\sigma_s = £0.80,\ \text{cost } £0.05 \text{ a leg}: &\quad 1.60 - 0.20 = £1.40 || Before the ones that never come back
\text{break-even failure rate} &: \ 1.40(1-x) = 1.80x \Rightarrow x = 44\% || If a stop at $4\sigma_s$ loses 1.60 plus 0.20
%% near(1.4/3.2,.4375)

~~~py Trade a simulated pair
import numpy as np
rng = np.random.default_rng(5)
n, phi = 2500, 0.94
gap = np.zeros(n)
for t in range(1, n):
    gap[t] = phi * gap[t - 1] + rng.normal(0, 0.27)
sd, pos, pnl, trades = gap[:500].std(), 0, 0.0, 0
for t in range(500, n - 1):
    z = gap[t] / sd
    want = -np.sign(z) if abs(z) > 2 else (0 if pos * z >= 0 else pos)
    if want != pos:
        pnl -= 0.10; trades += 1            # both legs
    pos = want
    pnl += pos * (gap[t + 1] - gap[t])      # tomorrow's move, today's position
print(f"{trades} changes of position, profit {pnl:.1f} on a gap that swings by {sd:.2f}")
~~~
The first 500 days set the scale and the rest are traded, so nothing leaks from the future.
# Finding pairs without fooling yourself
500 shares make $\binom{500}{2} = 124{,}750$ pairs. At the 5% level, over 6,000 look tied together by luck alone. So start from a **reason**: two share classes of one company, a parent and its listed subsidiary, two banks with the same business.
%% 500*499//2==124750 and 124750*.05>6000

::ex August 2007 || Many quant funds held similar pairs. One had to sell in a hurry. What did the others see?
Gaps widened everywhere at once, with no news. Each fund's stops made it sell, which widened the gaps for the next. Prices came back within days, for those still in. **Crowding** is a risk no single backtest shows.
? A gap has mean 4 and sd 0.5. Today it's 5.2. The z-score? || = 2.4 || $1.2/0.5$.
::trap
High correlation isn't enough. Two shares can move together day by day and still drift apart for ever. You need the **gap** to come back. Test that.
::fill Your turn
? $\phi = 0.5$. Half-life in days? = 1 || $\ln0.5/\ln0.5$.
? $\sigma_\varepsilon = 0.6$, $\phi = 0.8$. Usual size of the gap $\sigma_s$? = 1 || $0.6/\sqrt{1-0.64}$.
? Hedge ratio 1.5, and you sell 200 of Y. How many X do you buy? = 300 || $1.5 \times 200$.

@@ signals
goal: Judge a backtest against the luck of many tries ;; Turn forecast quality into a Sharpe ratio ;; Find the holding period that survives costs
# The best of fifty coin flippers
::graph bestof k=50 T=4 | None of these strategies works. Pick the best of 50 and it still looks fundable.
::steps How high is lucky?
\hat S \text{ of a useless strategy} &\sim N\Big(0, \dfrac1T\Big) || Over $T$ years
E[\text{best of } n] &\approx \sqrt{\dfrac{2\ln n}{T}} || A rough upper guide, for large $n$
n = 50,\ T = 4: &\quad 1.40 \text{ (exact: } 1.12) || Your bar starts here, not at zero
%% near((2*log(50)/4)**.5,1.40,.005)

::predict A colleague shows a backtest with a Sharpe of 1.5 over 3 years. First question? || What broker? ;; *How many versions did you try? ;; How much money? || One try: $t = 2.6$, interesting. Two hundred tries: that's about what luck gives.
%% near(1.5*3**.5,2.598,.001)

# Where a Sharpe ratio comes from
::steps The fundamental law
\text{one bet}: \quad \text{Sharpe} &\approx IC || Correlation between forecast and result
N \text{ independent bets}: \quad &\text{mean} \times N,\ \text{sd} \times \sqrt N || Means add, variances add
IR &\approx IC\sqrt N || So breadth can make up for weak forecasts
::ex Two managers || One makes 4 brilliant calls a year with IC 0.3. Another makes 2,000 dull ones with IC 0.02.
$0.3 \times 2 = 0.6$ against $0.02 \times 44.7 = 0.89$. The dull one wins, **if** the 2,000 are really independent. Usually they aren't, and the true $N$ is far lower.
%% near(.02*2000**.5,.894,.001)

# Costs choose the speed
::graph holding a=0.6 h=6 c=0.2 H=4 | Trade daily and the signal is strongest but costs eat it. Hold too long and it's faded. Drag to the peak.
# A test that isn't rigged
~~~py Walk forward: decide with the past, score on the future
import numpy as np
rng = np.random.default_rng(8)
n, k = 1500, 20
X = rng.normal(size=(n, k))
y = 0.08 * X[:, 0] + rng.normal(size=n)                 # only the first input matters

def sharpe(pnl): return np.sqrt(252) * pnl.mean() / pnl.std()
b_all = np.linalg.lstsq(X, y, rcond=None)[0]
print(f"fit and test on the same days: {sharpe(np.sign(X @ b_all) * y):.2f}")

pnl = []
for start in range(500, n, 100):
    past, future = slice(0, start), slice(start, start + 100)
    b = np.linalg.lstsq(X[past], y[past], rcond=None)[0]
    pnl.append(np.sign(X[future] @ b) * y[future])
print(f"walk forward:                  {sharpe(np.concatenate(pnl)):.2f}")
~~~
::table A checklist before you believe it
Question | Why
Did I know this at the time? | figures get revised, and are published late
Are dead companies in the data? | the survivors flatter you
Is it traded at a price I could get? | not the close you used to decide
What are costs at my real size? | spread, impact, borrowing the shares
Does it work next door? | other markets, nearby settings
Why would someone be on the losing side? | no answer usually means no edge
? IC 0.04 and 625 independent bets. The information ratio? || = 1 || $0.04 \times 25$.
::say
"I tried 12 versions. The best had a Sharpe of 1.3. I'd expect about 0.8 from luck alone, so I'd call it promising and test it on data I haven't touched."
::trap
Tuning on the test set, one peek at a time. Write down how many things you tried, **including the ones you forgot to mention**.
::fill Your turn
? 100 unrelated useless signals at the 5% level. How many pass? = 5 || $100 \times 0.05$.
? A signal earns 0.3% a trade before a 0.1% cost. 100 trades. Net percent, simply added? = 20 || $100 \times 0.2$.
? IR is 0.8 with 400 bets. The IC? = 0.04 || $0.8/20$.

@@ portfolio2
goal: Clean a raw signal before you trade it ;; Split risk between assets ;; Fix a covariance matrix that can't be trusted
# From a number to a position
::steps One day, four shares
\text{raw}: \ 8,\ 2,\ -1,\ -5 & || Whatever units
\text{take off the mean } (1): \ 7,\ 1,\ -2,\ -6 & || Now it adds to zero: no market bet
\div \text{ volatility } (20, 10, 20, 30\%): \ 35,\ 10,\ -10,\ -20 & || Risky shares get less money
\div \text{ total size } 75: \ 47\%,\ 13\%,\ -13\%,\ -27\% & || Scale to the size you want
%% near(35/75,.467,.001) and near(20/75,.267,.001)

After dividing by volatility it no longer adds to zero (it's +20% long). In practice you fix both together, with an optimiser.
# Money isn't risk
::graph riskshare w=0.6 s=0.16 t=0.06 r=0.2 | "60/40" sounds balanced. By risk it's about 90/10. Slide the money until the red bars match.
::steps Risk contributions add up
\sigma_p &= \sqrt{w^\top\Sigma w} || Portfolio volatility
\dfrac{\partial\sigma_p}{\partial w_i} &= \dfrac{(\Sigma w)_i}{\sigma_p} || Effect of a little more of asset $i$
\sum_i w_i\,\dfrac{(\Sigma w)_i}{\sigma_p} &= \sigma_p || So $w_i(\Sigma w)_i/\sigma_p^2$ are shares of 100%
::predict Two assets with equal risk shares. Volatilities 20% and 5%. The money split is... || 50/50 ;; *20/80 ;; 5/95 || Weight goes with $1/\sigma$: 5 to 20. For two assets the correlation doesn't matter.
# Why the "best" portfolio is the worst
::steps The unconstrained answer
w &\propto \Sigma^{-1}\mu || Needs an inverse
\Sigma^{-1} &= \sum_i \dfrac{1}{\lambda_i}v_iv_i^\top || Divides by eigenvalues
\text{small, badly known } \lambda_i &\to \text{enormous bets} || It loves exactly what you know least about
~~~py Shrinking, tested on data it hasn't seen
import numpy as np
rng = np.random.default_rng(4)
k, n = 40, 60                                              # 40 shares, 60 days
size = np.linspace(.7, 1.6, k)                             # some calmer than others
true = 0.0002 * (0.3 + 0.7 * np.eye(k)) * np.outer(size, size)
def min_var(S):
    w = np.linalg.solve(S, np.ones(k)); return w / w.sum()
vol = lambda w: np.sqrt(252 * w @ true @ w)
res = {d: [] for d in (0, .1, .3, .6, 1)}
for _ in range(200):
    S = np.cov(rng.multivariate_normal(np.zeros(k), true, n).T)
    for d in res: res[d].append(vol(min_var((1 - d) * S + d * np.diag(np.diag(S)))))
for d in res: print(f"shrink {d:.0%}: true volatility {np.mean(res[d]):.1%}")
print(f"equal weights:    {vol(np.ones(k) / k):.1%}")
print(f"perfect knowledge: {vol(min_var(true)):.1%}")
~~~
Read the first line. With no shrinking, the "minimum variance" portfolio is far from minimum. A middling dose is best, and even that doesn't reach perfect knowledge.
# Costs: don't chase every wiggle
::table
Rule | Effect
trade only if the target moves by more than a band | far fewer tiny trades
move part of the way each day | smoother, a little late
add a turnover penalty to the optimiser | it weighs the gain against the cost
::ex Is the trade worth it? || Moving from 4% to 5% in a share would add 0.02% expected return. Costs are 0.1% of what you trade.
You trade 1% of the portfolio, so the cost is $0.1\% \times 1\% = 0.001\%$. Worth it, twenty times over. But if the signal fades in a day, you pay again tomorrow.
%% near(.02/.001,20)

? Equal risk between volatilities 24% and 6%. Money share of the first, in percent? || = 20 || $6/(24+6)$.
::trap
Reporting in-sample portfolio risk. The optimiser picked the weights that looked calmest in that very data, so its own estimate is always too low.
::fill Your turn
? Volatility target 10%, portfolio volatility 16%. Multiply positions by? = 0.625 || $10/16$.
? 200 shares. How many different numbers in the covariance matrix? = 20100 || $200 \times 201/2$.
? Shrink a covariance of 0.06 towards 0 by 25%. The result? = 0.045 || $0.75 \times 0.06$.
`);
