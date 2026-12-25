/* Going deeper: stage 4, markets and risk. The last header field says which lesson each one follows.
   Facts about real events and rules were checked against the linked official sources on 25 December 2026. */
addLessons(String.raw`
# tvm | markets | 4 | Money over time: discounting and compounding | 13 | all | markets
why: Every price in finance is future money brought back to today. Get this fluent and bonds, swaps and options all become the same idea.
[plot today > 30 years | *£100 at 3%: 100 91.5 83.7 76.6 70.1 64.1 58.7 53.7 49.2 45 41.2 | £100 at 8%: 100 79.4 63 50 39.7 31.5 25 19.9 15.8 12.5 9.9]
$PV = \dfrac{C}{(1+r)^t}$
>> A hundred pounds in thirty years is worth about forty one pounds today at three percent, and under ten pounds at eight percent. The further away the money and the higher the rate, the less it's worth now. That one picture explains why long bonds are so sensitive to interest rates.
[]
**How often does interest compound?** 6% a year on £100
Yearly: £106.00. Monthly: $100\left(1+\frac{0.06}{12}\right)^{12} = £106.17$
Continuously: $100\,e^{0.06} = £106.18$
>> A rate means nothing until you say how often it compounds. Quants like continuous compounding because the maths is clean: rates simply add up over time, and discounting is e to the minus r t.
[]
**A payment for ever:** $PV = \dfrac{C}{r}$
**Growing at $g$ for ever:** $PV = \dfrac{C}{r-g}$
**For $n$ years:** $PV = \dfrac{C}{r}\left(1 - \dfrac{1}{(1+r)^n}\right)$
>> Three shortcuts. A payment that lasts for ever is worth the payment over the rate. If it grows, subtract the growth. If it stops after n years, it's a payment for ever minus another one that starts n years from now.
worked: Would you rather have £1,000 a year for ever, or £18,000 today, if rates are 5%? The perpetuity is worth $1000/0.05 = £20{,}000$, so take the payments. At 6% it's worth £16,667 and you'd take the cash. The breakeven rate is $1000/18000 = 5.56\%$.
trap: Mixing the rate and the period. A yearly rate with monthly payments needs converting first. Dividing by 12 is fine for a quoted nominal rate, but not for an effective annual rate.
? What's £121 in two years worth today at 10% a year, in pounds? || = 100 || $121/1.21$.
? A payment of £30 a year for ever, with rates at 4%. What's it worth in pounds? || = 750 || $30/0.04$.
? A dividend of £2 arrives next year and grows 3% a year for ever. The discount rate is 8%. What's the share worth in pounds? || = 40 || $2/(0.08-0.03)$.

# bonds | markets | 4 | Bonds: yield, duration and convexity | 16 | all | tvm
why: Rates risk is one of the largest risks a bank runs. Duration is the first number anyone will ask you for.
[fn bond 0 0.12]
A 10-year bond with a 5% coupon. **Yield up, price down, along a curve.**
>> A bond is a list of payments. Its price is all of them discounted at one rate, called the yield. When the yield equals the coupon, the bond costs a hundred. When yields rise, those fixed payments are worth less, so the price falls. And notice that it's a curve, not a straight line.
[]
**Duration:** % price change for a 1 point change in yield
$\dfrac{\Delta P}{P} \approx -D\,\Delta y + \dfrac12\,C\,(\Delta y)^2$
A bond with $D = 8$: yields up 0.5% means a price fall of about **4%**
>> Duration is the slope. A duration of eight means a one point rise in yields costs you about eight percent. The second term is convexity, the bend, and it helps the holder both ways: you lose a bit less when yields rise and gain a bit more when they fall.
[]
**DV01:** money lost if yields rise by 0.01%
$\text{DV01} = D \times P \times 0.0001$
£10m of that bond: $8 \times 10\text{m} \times 0.0001 = £8{,}000$
>> Desks don't talk about duration, they talk about DV01, the pounds they lose for one basis point. It adds up across positions. If your DV01 is eight thousand pounds and yields jump twenty basis points, you're down about a hundred and sixty thousand.
worked: Hedge £10m of a bond with duration 8 using a bond with duration 5. Match the DV01: $8 \times 10 = 5 \times x$, so sell £16m of the second. You're now safe if all yields move together. You're not safe if long yields rise more than short ones. That leftover is called curve risk.
trap: Thinking "government bond" means "no risk". It may carry almost no default risk, and still lose a third of its value if it has 30 years to run and rates rise sharply.
? A bond has duration 6 and yields rise by 0.25%. By what percentage does its price fall, ignoring convexity? || = 1.5 || $6\times0.25$.
? A £20m position has duration 5. What's its DV01 in pounds? || = 10000 || $5\times20{,}000{,}000\times0.0001$.
? Duration is 10 and convexity is 120. Yields fall by 1 point. Estimate the percentage gain, including convexity. || = 10.6 || $10 + \frac12\times120\times0.0001 = 10\% + 0.6\%$.

# curve | markets | 4 | The yield curve and forward rates | 14 | risk,trade,research | bonds
why: There isn't one interest rate. There's a different one for every date, and the shape says what the market expects.
[plot 1 year > 30 years | *Normal curve: 3 3.3 3.6 3.9 4.1 4.3 4.4 4.5 4.55 4.6 | Inverted curve: 5 4.7 4.4 4.2 4.05 3.95 3.9 3.85 3.85 3.85]
>> Plot the yield against the time to maturity. Usually it slopes up, because lenders want paying for locking their money away. Sometimes it slopes down. That usually means the market expects rates to be cut, often because it fears a recession.
[]
**Zero rate** $z_t$: the rate for one payment at time $t$
**Forward rate:** the rate for a future period, fixed today
$(1+z_2)^2 = (1+z_1)(1+f_{1,2})$
$z_1 = 3\%,\ z_2 = 4\% \Rightarrow f = 5.01\%$
>> Invest for two years, or invest for one and roll over. Those must cost the same, or there's free money. So if one year pays three and two years pays four, the second year on its own must pay about five. The forward has to run above the average to pull it up. Same as your exam marks.
[table Move,What happens,Who loses;Parallel shift,All rates up together,Anyone holding bonds;Steepening,Long rates rise most,Holders of long bonds;Flattening,The gap closes,Banks that borrow short and lend long]
>> Most daily moves in the curve come down to three shapes: everything shifts, the slope changes, or the middle bends. The first shape alone usually explains most of the movement. That's why principal component analysis is so popular on rates desks.
worked: Bootstrapping. A 1-year bond yields 4%. A 2-year bond pays a 5% yearly coupon and costs exactly £100. Find the 2-year zero rate: $100 = \frac{5}{1.04} + \frac{105}{(1+z)^2}$. So $\frac{105}{(1+z)^2} = 95.19$ and $z = 5.03\%$. Each maturity uses the ones already solved.
trap: Reading a forward rate as a forecast. It's the rate that rules out free money today. It includes a reward for risk, so it can be a poor guide to what happens.
? The 1-year zero rate is 2% and the 2-year is 3%. What's the forward rate for year two, in percent, to one decimal place? || = 4.0 ~0.06 || $1.03^2/1.02 - 1 = 4.01\%$.
? With continuous compounding, the 2-year zero rate is 3% and the 5-year is 4.2%. What's the forward rate for years 2 to 5, in percent? || = 5 || $(21-6)/3$.
? A bond paying £100 in one year costs £96. What's the one-year discount factor? || = 0.96 || The price of £1 paid then.

# forwards | markets | 4 | Forwards, futures and what it costs to carry | 14 | all | curve
why: Forward pricing is the cleanest no-arbitrage argument there is. If you can explain it, you understand how traders think.
[flow Borrow the price today > Buy the asset > Hold it > Deliver it > Repay the loan]
$F = S\,(1+r)^T$, or $S\,e^{rT}$
>> What's a fair price to agree today for a share delivered next year? Not your forecast. You could borrow money, buy it now and hold it. So the forward price is today's price plus the cost of holding. Any other price lets somebody lock in free money.
[]
**Income lowers it, storage raises it**
$F = S\,e^{(r - q + u)T}$, with $q$ = dividend yield, $u$ = storage cost
**Currencies:** $F = S\,\dfrac{1+r_{\text{home}}T}{1+r_{\text{foreign}}T}$
>> Owning the asset may pay you or cost you. Dividends go to the holder, so they lower the forward. Oil needs a tank, so storage raises it. A currency earns foreign interest, so the forward depends on the gap between two interest rates. That's covered interest parity.
[table ,Forward,Future;Traded,Privately,On an exchange;Terms,Whatever you agree,Standard sizes and dates;Gains and losses,Settled at the end,Settled every day;If the other side fails,Your problem,The clearing house stands between you]
>> Economically they're close to the same thing. The difference is plumbing. Futures settle gains and losses every day through margin. You're protected from the other side failing, but you need cash ready on bad days. Several famous blow-ups were right in the end and ran out of cash on the way.
worked: Gold is £2,000, rates are 5% and storage is 1% a year. The one-year forward is about $2000 \times 1.06 = £2{,}120$. If the market quotes £2,180, borrow £2,000, buy gold, pay for storage and sell forward. You lock in £60. When lots of people do it, spot rises, the forward falls and the gap closes.
trap: Saying the forward price is what the market expects. For a share it depends only on today's price, rates and dividends. Two people with opposite views agree on the same forward.
? A share costs £80 and pays no dividend. The one-year rate is 5%. What's the one-year forward price in pounds? || = 84 || $80\times1.05$.
? An index is at 4,000. Rates are 4% and the dividend yield is 4%. What's the one-year forward? || = 4000 || The income exactly pays for the borrowing.
? £1 = $1.25. One-year rates are 5% in the UK and 3% in the US. What's the one-year forward in dollars per pound? Three decimal places. || = 1.226 ~0.0006 || $1.25\times\frac{1.03}{1.05}$. The currency with the higher rate is weaker forward.

# swaps | markets | 4 | Interest rate swaps | 15 | risk,trade,research | forwards
why: Swaps are the main tool banks and companies use to manage rates risk. The idea is far simpler than the name.
[table ,A pays,A receives;Every year,Fixed 4%,The floating rate;If rates go to 5%,4%,5%: A gains;If rates go to 3%,4%,3%: A loses]
Nobody exchanges the £100m. Only the difference in interest changes hands.
>> A swap is an agreement to trade a fixed rate for a floating one, on a pretend sum of money. If you have a loan at a floating rate and rising rates worry you, you pay fixed on a swap. The two floating rates cancel, and you've turned your loan into a fixed one.
[]
**The fair fixed rate makes both sides worth the same today**
$s = \dfrac{1 - DF_n}{DF_1 + DF_2 + \dots + DF_n}$
$DF$ = value today of £1 paid in that year
>> The floating side is worth the pretend sum minus the value of getting it back at the end. That's the top. The bottom is the value of one pound paid each year, called the annuity. Divide them and you have the fair rate. It costs nothing to enter and gains or loses value afterwards.
[]
**Later, value is easy:**
$V_{\text{pay fixed}} = (s_{\text{now}} - s_{\text{agreed}}) \times \text{annuity} \times \text{notional}$
>> Suppose you agreed to pay four percent and the same swap now costs five. You're saving one percent a year, for all the years left. Multiply by the annuity and the notional. That's what your swap is worth, and it's how a desk marks its book every evening.
worked: Discount factors are 0.96, 0.92 and 0.88. The 3-year swap rate is $\frac{1-0.88}{0.96+0.92+0.88} = \frac{0.12}{2.76} = 4.35\%$. If you pay 4.35% on £10m and the market rate jumps to 4.85% right away, you gain about $0.005 \times 2.76 \times 10\text{m} = £138{,}000$, using the same discount factors as an estimate.
trap: Quoting the notional as the risk. "£5bn of swaps" sounds terrifying, but the money at risk is the change in value and the chance that the other side fails to pay, which are far smaller.
? You have a £10m floating-rate loan and want fixed payments. What do you do? || Receive fixed on a swap ;; *Pay fixed on a swap ;; Buy more loans ;; Nothing can be done || You receive floating, which cancels your loan's floating payments.
? Discount factors for years 1 and 2 are 0.95 and 0.90. What's the 2-year swap rate in percent? Two decimal places. || = 5.41 ~0.01 || $0.10/1.85$.
? You pay 3% on a £50m swap with annuity 4. The market rate is now 3.5%. What's your gain in £m? || = 1 || $0.005\times4\times50$.

# portfolio | markets | 4 | Diversification and the efficient frontier | 15 | all | swaps
why: Adding a risky asset can make you safer. Once you can show why, portfolio questions stop being scary.
[plot volatility 0% > number of assets grows | *ρ = 0: 100 70.7 57.7 50 44.7 40.8 37.8 35.4 33.3 31.6 | ρ = 0.3: 100 80.6 73 69 66.3 64.5 63.2 62.2 61.5 60.8 | ρ = 0.8: 100 94.9 93.1 92.2 91.7 91.3 91 90.8 90.7 90.6]
>> Hold equal amounts of more and more assets and watch the risk fall. If they're unrelated it keeps falling. If they share a correlation, written rho, it stops falling at a floor. You can diversify away the private stories of each company, but not the part they all share.
[]
**Two assets:** $\sigma_p^2 = w^2\sigma_1^2 + (1-w)^2\sigma_2^2 + 2w(1-w)\rho\sigma_1\sigma_2$
**Least-risk weight:** $w = \dfrac{\sigma_2^2 - \rho\sigma_1\sigma_2}{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}$
>> Everything about two assets sits in this formula. Differentiate it and you get the weight with the least risk. If the correlation is low enough, the best mix has less risk than either asset on its own.
[]
**Efficient frontier:** the most return for each level of risk
**With a risk-free asset:** hold cash plus one best portfolio, the one with the highest Sharpe ratio
Best weights $\propto \Sigma^{-1}(\mu - r)$
>> Once you can also hold cash, something neat happens. Everyone should hold the same risky mix, the one with the highest return per unit of risk, and just choose how much cash to add. The weights are the inverse covariance matrix times the extra returns.
worked: Asset A has volatility 20% and B has 30%, with zero correlation. The least-risk weight in A is $\frac{0.09}{0.04+0.09} = 69\%$. The variance is $\frac{0.04\times0.09}{0.13} = 0.0277$, so the volatility is 16.6%. That's below the safer asset alone, and yet you've added the riskier one.
trap: Trusting an optimiser with raw estimates. Tiny errors in expected returns turn into huge positive and negative weights. Practitioners shrink the estimates, limit the weights, or ignore the returns and only control risk.
? You hold 25 unrelated assets in equal amounts, each with volatility 20%. What's the portfolio's volatility in percent? || = 4 || $20/\sqrt{25}$.
? Two assets each have volatility 10% and correlation −1. What's the lowest volatility a mix can have, in percent? || = 0 || A 50/50 mix cancels exactly.
? Independent assets have volatilities of 10% and 20%. What weight goes in the first for the least risk? || = 0.8 || $0.04/(0.01+0.04)$.

# capm | markets | 4 | Beta, alpha and factor models | 13 | all | portfolio
why: "Is that skill, or did you just take more market risk?" Beta is how you answer.
[scatter 0.7 line]
$r_i - r_f = \alpha + \beta\,(r_m - r_f) + \varepsilon$
>> Plot a share's returns against the market's. The slope is beta, how much it moves when the market moves by one percent. The height of the line is alpha, the part that beta doesn't explain. The scatter around the line is private to the company.
[]
$\beta = \dfrac{\text{Cov}(r_i, r_m)}{\text{Var}(r_m)} = \rho\,\dfrac{\sigma_i}{\sigma_m}$
**CAPM says** $E[r_i] = r_f + \beta\,(E[r_m] - r_f)$
>> The capital asset pricing model says only market risk gets rewarded, because you could have diversified the rest away for free. It's a neat idea that fits the data badly. But beta itself is used everywhere, above all for hedging.
[table Factor,Long,Short;Size,Small companies,Large companies;Value,Cheap against accounts,Expensive;Momentum,Recent winners,Recent losers;Quality,Steady profits,Weak profits]
>> Later work found other patterns that seemed to pay over long periods. A fund that calls itself brilliant may just be holding cheap small companies. Regress its returns on these factors, and see what alpha is left. Usually it's a lot less than the brochure says.
worked: A fund made 14% when the market made 10% and cash paid 4%. Its beta is 1.5. CAPM expects $4 + 1.5\times6 = 13\%$, so its alpha is 1%. The fund beat the market by 4 points, but 3 of them were just extra market risk, which you could have bought cheaply.
trap: Reading a low beta as low risk. A gold miner or a biotech can swing wildly and still have a small beta, because its moves have little to do with the market.
? A share has volatility 30%, the market 20%, and their correlation is 0.6. What's the share's beta? || = 0.9 || $0.6\times30/20$.
? The risk-free rate is 3%, the expected market return is 8% and beta is 1.2. What does CAPM expect, in percent? || = 9 || $3+1.2\times5$.
? You hold £2m of shares with beta 1.3. How much of the index do you sell to remove the market risk, in £m? || = 2.6 || $1.3\times2$.

# spreads | markets | 4 | Reading and building option positions | 14 | trade,risk,research | options
why: Interviewers draw a payoff shape and ask you to build it, or name a view and ask how you'd trade it.
[payoff +C100@5 +P100@5]
**Straddle:** buy the call and the put at the same strike. You want a big move, either way.
>> Buy a call and a put at a hundred, for five each. You need the share to move by more than ten, up or down, to make money. You're not betting on direction at all. You're betting that it will move more than the market expects.
[payoff +C90@12 -C100@6 -C100@6 +C110@2]
**Butterfly:** buy 90, sell two 100s, buy 110. You want it to finish near 100.
>> Now the opposite. A butterfly pays most if the share finishes at the middle strike. It costs little and can't lose more than you paid. And here's a lovely fact: its price tells you how likely the market thinks it is that the share finishes near a hundred.
[table View,Position;Up a bit and I want it cheap,Call spread;Down and I own the shares,Buy a put (insurance);Big move either way,Straddle or strangle;Nothing will happen,"Sell a straddle: small gains, rare huge losses";I own it and don't expect much,Covered call]
>> Match the shape to the view. And always say what could go wrong. Selling options feels like free money for months, and then one day takes all of it back.
worked: Build a payoff that pays £1 if the share finishes above 100 and nothing otherwise. Buy a call at 99.5 and sell a call at 100.5. Above 100.5 it pays exactly £1, below 99.5 it pays nothing, and in between it slopes. Narrow the gap (and trade more of them) and you get the digital option. This is how desks hedge digitals in practice.
trap: Forgetting the premium. "It pays off above 100" and "it makes money above 100" are different sentences. The breakeven of a call is the strike plus what you paid.
? You buy a 50 call for £3 and a 50 put for £2. Above what share price do you make money at expiry? || = 55 || $50+3+2$.
? A butterfly has strikes 90, 100 and 110 and costs £2. What's the most it can make, in pounds? || = 8 || It's worth 10 at 100, less the cost.
? You buy a 100/120 call spread for £7. What's your largest possible profit in pounds? || = 13 || $20-7$.

# riskneutral | markets | 4 | Risk-neutral pricing, explained properly | 14 | trade,research,risk | binomial
why: Why don't option prices depend on whether you think the share will go up? It's one of the deepest questions in the field, and a very common one.
[]
**A bet on a race, two horses**
The bookmaker pays £2 for £1 on horse A. You think A wins 60% of the time.
The **price** of "£1 if A wins" is still 50p, because that's what it costs to copy.
>> A price is set by what it costs to build the same payoff, not by what anyone believes. If you can replicate an option by trading the share, its price must equal the cost of doing so. Your opinion about the share never enters.
[]
**The trick:** find probabilities $q$ under which every asset earns the risk-free rate
$\text{Price} = e^{-rT}\,E^{q}[\text{payoff}]$
These aren't real chances. They're prices in disguise.
>> Risk-neutral probabilities are a bookkeeping device. Pretend every asset just earns interest. Work out the average payoff in that pretend world and discount it. You get the true replication cost. It isn't because people don't care about risk. Their worry about risk is already inside today's share price.
[table Use real-world probabilities,Use risk-neutral probabilities;VaR and stress tests,Pricing a derivative;Forecasting returns,Working out what the market implies;Credit losses for accounting,Default chances read from spreads]
>> Keep the two worlds apart. For risk, you want to know what will really happen, so use the real world. For pricing, use the risk-neutral one. Mixing them up is a real mistake that validators find in real models.
worked: A share at 100 will be 130 or 90 in a year, with rates at 5%. You believe the up move has a 70% chance. The risk-neutral chance solves $130q + 90(1-q) = 105$, so $q = 37.5\%$. A call struck at 100 is worth $0.375\times30/1.05 = £10.71$. Your 70% matters for whether you'd like to own it, not for what it costs to copy.
trap: Saying "investors are risk-neutral". They aren't. The method works because the hedge removes the risk, so nobody needs paying for it.
? A share at 50 goes to 60 or 45, with no interest. What's the risk-neutral chance of the up move? || = 1/3 || $(50-45)/(60-45)$.
? Using that, what's a put struck at 50 worth? || = 10/3 || It pays 5 with chance $2/3$.
? Everybody suddenly becomes more optimistic, but today's share price, volatility and rates don't change. What happens to the call price? || It rises ;; It falls ;; *Nothing ;; It doubles || The cost of copying it hasn't changed.

# volsmile | markets | 4 | Implied volatility and the smile | 14 | trade,risk,research | greeks
why: Traders quote options in volatility, not in pounds. The smile is the market admitting that Black-Scholes is wrong.
[plot strike 70 > strike 130 | *Implied volatility: 34 31 28.5 26.2 24.2 22.5 21.2 20.3 19.8 19.6 19.8 20.2 20.8 | Black-Scholes: 22 22 22 22 22 22 22 22 22 22 22 22 22]
>> Take the market price of each option, and ask what volatility you'd have to type into Black-Scholes to get it. If the model were right you'd get one number for every strike. You don't. For share indices, low strikes have much higher volatility. That's the skew.
[]
**Why low strikes cost more**
1. Markets fall faster than they rise
2. People pay up for crash insurance
3. Volatility jumps when prices drop
>> Three reasons. Crashes happen faster than rallies. Pension funds want protection and will pay for it. And when prices fall, volatility goes up, which makes those low strikes more valuable just when you need them.
[]
**Implied** = what the market charges. **Realised** = what happens.
Daily move implied by yearly volatility $\sigma$: $\sigma/\sqrt{252} \approx \sigma/16$
Implied vol of 32% means a typical day of about **2%**
>> Here's a shortcut you'll use every week. Divide the yearly volatility by sixteen and you have a typical daily move. If options say thirty two percent, the market is pricing days of about two percent. If you think days will be calmer than that, options are expensive.
worked: An at-the-money 3-month option on a £100 share costs £4. What's the implied volatility? Use $C \approx 0.4\,S\,\sigma\sqrt T$: $4 = 0.4\times100\times\sigma\times0.5$, so $\sigma = 20\%$. Being able to turn that around in your head impresses people on a trading floor.
trap: Calling implied volatility a forecast. It's usually a bit higher than what then happens, because sellers want paying for the risk. That gap is why selling options makes money most of the time, and loses a lot sometimes.
? Implied volatility is 24% a year. Roughly what daily move does it suggest, in percent? Use the rule of 16. || = 1.5 || $24/16$.
? An at-the-money one-year option on a £50 share costs £6. What's the implied volatility in percent, using $0.4S\sigma\sqrt T$? || = 30 || $6/(0.4\times50)$.
? For a share index, which option usually has the highest implied volatility? || *A put far below today's price ;; An at-the-money call ;; A call just above today's price ;; They're all the same || Crash insurance is in demand.

# gammapnl | markets | 4 | Where a hedged option makes its money | 15 | trade,risk,research | volsmile
why: This links gamma, theta and volatility in one line, and it's the best single thing to know before a trading interview.
[]
**Hold an option, hedge its delta. Over one day:**
$\text{P\&L} \approx \dfrac12\,\Gamma\,S^2\left(\left(\dfrac{\Delta S}{S}\right)^2 - \sigma^2\,\Delta t\right)$
What happened **minus** what you paid for
>> You own an option and you hedge the delta. Direction is gone. What's left compares two numbers: the squared move that happened, and the squared move that implied volatility was charging you for. If the share moves more than implied, you win. Less, and you lose.
[plot move of −3 > move of +3 | *Long gamma day: 3.5 2.1 1 0.13 -0.5 -0.87 -1 -0.87 -0.5 0.13 1 2.1 3.5]
Small moves: you pay theta. Big moves: gamma pays you.
**Breakeven move** $= \sigma S/16$
>> This is the shape of your day. On a quiet day you lose a little, that's the rent. On a wild day in either direction you gain. The breakeven is one day's worth of implied volatility, about the yearly number over sixteen.
[]
**How you lock it in:** gamma scalping
Share rises, your delta grows, **sell** some. Share falls, **buy** some back.
Long gamma makes you sell high and buy low. Short gamma does the opposite.
>> When you're long gamma, re-hedging makes you sell after rises and buy after falls. That's a pleasant habit. When you're short gamma you must buy as it rises and sell as it falls, which hurts, and when lots of people are short together it makes market moves bigger.
worked: A £100 share, implied volatility 16%, so the breakeven day is £1. You hold a position with $\Gamma = 50$ shares per pound. The share moves £2. Gain from gamma: $\frac12\times50\times4 = £100$. Theta cost: $\frac12\times50\times1 = £25$. Net: +£75. If it hadn't moved you'd have lost the £25.
trap: Thinking you must win if realised volatility ends above implied. When it happens matters too. If the big moves come after the share has drifted away from your strike, your gamma has gone and you miss them.
? A share is at £200 with implied volatility of 32%. What's the breakeven daily move in pounds? Use the rule of 16. || = 4 || 2% of 200.
? $\Gamma = 20$ and the share moves £3. What does gamma earn you before theta, in pounds? || = 90 || $\frac12\times20\times9$.
? You're short gamma and the market falls sharply. What must you do to stay hedged? || Buy ;; *Sell ;; Nothing ;; Buy more options only || You sell into a falling market, which is the pain of being short gamma.

# exotics | markets | 4 | Exotic options and how to price them | 13 | trade,research,risk | gammapnl
why: You won't be asked to memorise formulas. You'll be asked whether a barrier option is worth more or less than a plain one, and why.
[table Option,Pays on,Against the plain version;Barrier (knock-out),The end price unless a level is touched,Cheaper: it can die;Asian,The average price,Cheaper: averages move less;Lookback,The best price seen,Dearer: perfect hindsight;Digital,A fixed sum above the strike,Different shape: a jump]
>> Exotics change when or how you're paid. Before any maths, ask one question: is this better or worse for me than the plain version? More rights cost more. More conditions cost less.
[]
**In + out = plain**
A knock-in and a knock-out with the same barrier add up to the ordinary option.
If the plain call costs £8 and the knock-out £5, the knock-in costs **£3**.
>> One idea solves many of these. Either the barrier is touched or it isn't, so holding both versions always leaves you with the plain option. That gives you one price from the other two, with no model.
[flow Simulate many paths > Work out the payoff on each > Average > Discount > Report the error]
>> When there's no formula, simulate. But be careful with barriers. If you only check the price once a day, you'll miss touches between the checks, and your knock-out will look too expensive.
worked: A digital call pays £10 if a share ends above 100. The risk-neutral chance of that is 45% and there's no interest. It's worth $10\times0.45 = £4.50$. Easy to price, but horrible to hedge: just before expiry with the share at 100, a tiny move swings the value by £10 and the hedge you need explodes. Desks replace it with a slightly wider call spread to stay safe.
trap: Quoting a knock-out as "a bargain". It's cheap because it vanishes in exactly some of the cases where you'd have wanted it.
? A plain put costs £9 and the knock-in version costs £4. What does the matching knock-out cost, in pounds? || = 5 || In plus out equals plain.
? With no interest, a digital paying £20 costs £7. What's the risk-neutral chance that it pays? || = 0.35 || $7/20$.
? Same strike, same expiry. Which is usually worth the least? || A lookback call ;; A plain call ;; *An Asian (average price) call ;; They're equal || The average moves less than the final price.

# varmethods | risk | 4 | Building a VaR by hand | 15 | risk,trade,research | var
why: "How would you calculate VaR for this portfolio?" is close to a certainty in a market risk interview. Walk through it, don't recite it.
[flow List the risk factors > Get 500 days of moves > Reprice today's portfolio on each > Sort > Read off the loss]
**Historical simulation, start to finish**
>> Start with what moves your portfolio: share prices, rates, currencies, volatilities. Take five hundred past days of moves. Apply each day's move to today's portfolio and revalue it. That gives five hundred imaginary profits and losses. Sort them. The fifth or sixth worst is your ninety nine percent VaR, and you should say which rule you use.
[]
**Delta-gamma shortcut** (instead of full repricing)
$\Delta V \approx \Delta\,\delta S + \frac12\,\Gamma\,(\delta S)^2$
Short options: gamma is negative, so big moves hurt **more** than delta suggests
>> Repricing thousands of options five hundred times is slow. So people approximate with delta and gamma. It's fine for small moves and poor for large ones, which is awkward, because the tail is made of large ones. Always test it against full repricing on a few bad days.
[table Choice,If you pick it wrong;Window length,Short: jumpy. Long: slow to notice a change;Weights on recent days,None: old calm days hide a new crisis;Missing risk factors,The risk is real but reads as zero;Scaling to 10 days,Square root of time fails when moves cluster]
>> The hard part isn't the formula, it's the choices. A risk factor that isn't in the model shows as no risk at all. That's how a number can look small the day before a disaster. Good candidates talk about these choices without being asked.
worked: Two positions have 99% VaRs of £3m and £4m. What's the total? With correlation 1 it's £7m. With zero correlation and normal returns it's $\sqrt{9+16} = £5\text{m}$. With correlation 0.5: $\sqrt{9+16+12} = £6.08\text{m}$. The gap from £7m is the diversification benefit, and it's the first thing to disappear in a crisis.
trap: Adding a new position's own VaR to the total. What counts is how the whole portfolio changes. A new trade that hedges the book lowers VaR, however risky it looks alone.
? Two uncorrelated desks have VaRs of £6m and £8m, with normal returns. What's the combined VaR in £m? || = 10 || $\sqrt{36+64}$.
? A position has delta 100 and gamma −20. The price falls by 5. Use delta-gamma to find the change in value. || = -750 || $100(-5)+\frac12(-20)(25) = -500-250$.
? A desk trades a new product that isn't mapped to any risk factor. What does VaR show for it? || Its true risk ;; *Zero ;; The maximum loss ;; An error every time || Unmapped risk is invisible, which is why validators look for it.

# tails | risk | 4 | Fat tails and extreme losses | 13 | risk,research | varmethods
why: The days that decide whether a firm survives aren't in the middle of the distribution. You need to say something sensible about them with very little data.
[table Move,Normal says once in,In real markets;3 sd down,3 years,A few times a year in bad years;4 sd down,125 years,Every few years;5 sd down,"14,000 years",Most careers include one]
>> With a normal curve, a fall of five standard deviations should happen once in about fourteen thousand years. Real markets do it far more often. So a normal model isn't slightly wrong in the tail, it's wrong by a factor of thousands.
[]
**Power-law tail:** $P(L > x) \approx \left(\dfrac{x_0}{x}\right)^{\alpha}$
Double the loss, and the chance falls by $2^\alpha$. For share returns $\alpha$ is often near 3.
>> Large losses often follow a power law. With an exponent of three, a loss twice as big is eight times rarer. With a normal curve, going from three to six standard deviations makes it over a million times rarer. That difference is the whole story of tail risk.
[flow Pick a high threshold > Keep only losses beyond it > Fit a tail curve > Read off extreme quantiles]
**Peaks over threshold**, from extreme value theory
>> Extreme value theory gives a principled way to extend the tail beyond your data. Keep only the bad days, fit a special curve to them, and extrapolate. The choice of threshold matters a lot, so show the answer for several, and be humble about it.
worked: Your model says $P(\text{daily loss} > £10\text{m}) = 1\%$, with a tail exponent of 3. What's $P(\text{loss} > £20\text{m})$? $1\%/2^3 = 0.125\%$, or about one day in 800. A normal curve would say $P(Z > 4.65) \approx 0.00017\%$, about one day in 600,000. For the same data, the answers differ by a factor of about 750.
trap: "It was a 10-sigma event." If you see a 10-sigma event, it's nearly always your sigma that's wrong, not your luck.
? A tail has exponent 2 and $P(L > 5) = 4\%$. What's $P(L > 10)$, in percent? || = 1 || Doubling divides by $2^2$.
? $P(L > 1) = 1\%$ with exponent 3. What's the loss that's exceeded 0.0125% of the time ($1/80$ as often)? Two decimal places. || = 4.31 ~0.01 || $80^{1/3} = 4.31$.
? Why does historical simulation struggle at 99.9%? || It's too slow ;; *Almost no past days are that extreme ;; It assumes normal returns ;; It ignores the mean || With 500 days you expect half a day beyond that level.

# crises | risk | 4 | Six disasters and what they teach | 15 | all | backtestvar
why: "Tell me about a risk failure" comes up again and again. Know a few well enough to say what you'd have asked beforehand.
[table What happened,The lesson;"JPMorgan ""London Whale"", 2012: at least $6.2bn lost",A new VaR model cut the reported risk and limits were ignored;"Archegos, 2021: Credit Suisse lost about $5.5bn","Margins didn't grow with the positions, and breaches were left open"]
>> Two trading losses. At JPMorgan a credit portfolio breached its limits, and a new model made the risk look smaller. At Credit Suisse, one client built giant positions through swaps, with margins that shrank as the positions grew. In both, the warning signs were in the reports. Nobody made them stop.
[table What happened,The lesson;"Silicon Valley Bank, 2023: over $40bn left in one day",Long bonds paid for by deposits that could leave at once;"UK pension funds, 2022: the Bank of England bought £19.3bn of gilts",Hedges that need cash at the worst moment]
>> Two liquidity stories. Silicon Valley Bank held long bonds that lost value as rates rose, and most of its deposits weren't insured. When people worried, they moved their money within hours. In the UK, pension funds had borrowed to hedge. When gilt yields jumped they had to find cash quickly, sold gilts, and pushed yields up even more.
[table What happened,The lesson;"LTCM, 1998: a fund with huge borrowing",Trades that looked separate all lost together;"Mortgage securities, 2007 to 2008",Models assumed house prices wouldn't fall everywhere at once]
**The pattern:** borrowing + crowded positions + a model nobody questioned
>> And two about correlation. In calm times trades look unrelated. In a panic everyone sells the same things, and correlations go towards one. If you remember one line, remember this: borrowing turns a bad day into the last day.
worked: How to answer "tell me about a risk failure" in 60 seconds. What it was: "Credit Suisse and Archegos in 2021." Why it happened: "Margins were fixed at the start, so cover shrank as the positions grew, and limit breaches were discussed for months without action." What I'd have asked: "If this client fails tomorrow, how many days would it take us to sell, and at what loss?" Then stop.
trap: Blaming "bad luck" or "one rogue person". Interviewers want the control that should have caught it and why it didn't.
? What did Silicon Valley Bank mainly get wrong? || It traded exotic options ;; *It funded long-dated bonds with deposits that could leave quickly ;; It had too few customers ;; Its loans all defaulted || Interest rate risk met liquidity risk.
? In Archegos, why did the bank's protection shrink as the client's positions grew? || Interest rates fell ;; *The margin was fixed at the start instead of being updated ;; The client paid too much margin ;; Regulators cut it || Its own review describes swaps that were statically margined.
? A fund holds £1bn of its own money and borrows £24bn. What percentage fall in its assets wipes it out? || = 4 || $1/25$.
link: Federal Reserve: review of Silicon Valley Bank | https://www.federalreserve.gov/publications/2023-april-svb-executive-summary.htm
link: Credit Suisse: independent report on Archegos | https://sec.gov/Archives/edgar/data/1159510/000137036821000064/a210729-ex992.htm
link: Bank of England: the 2022 gilt purchases, in its quarterly report | https://www.bankofengland.co.uk/asset-purchase-facility/2022/2022-q4
link: US Senate: the JPMorgan "Whale" trades | https://www.hsgac.senate.gov/subcommittees/investigations/rep/senate-investigations-subcommittee-holds-hearing-and-releases-report-on-jpmorgan-chase-whale-trades/

# liquidity | risk | 4 | Liquidity: running out of cash | 13 | risk,trade | crises
why: Banks rarely die of losses alone. They die when they can't pay on the day. This is its own team, with its own graduate jobs.
[table Kind,The question;Funding liquidity,Can we pay what we owe today?;Market liquidity,Can we sell this without crushing the price?]
**They feed each other.** You sell to raise cash, the price falls, and lenders want more.
>> Two kinds of liquidity, and they make each other worse. If you need cash you sell. If you sell fast the price drops. Then your lenders ask for more collateral, so you need more cash. This loop is behind most financial crises.
[]
**Liquidity coverage ratio** $= \dfrac{\text{high-quality liquid assets}}{\text{net outflows over 30 stressed days}} \ge 100\%$
**Net stable funding ratio:** long-term assets need long-term funding
>> After two thousand and eight, regulators added two rules. The first asks: could you survive a nasty month? You need enough easily sold assets to cover the money that would leave. The second asks whether your long-term lending is paid for by money that won't run away.
[]
**Cost of selling a position**
Half the spread, plus price impact that grows with your share of trading
$\text{Days to sell} = \dfrac{\text{position}}{\text{share of volume you can take} \times \text{daily volume}}$
>> For any large position, work out how long it takes to get out. If you hold ten million shares, two million trade each day, and you can be a fifth of that without moving the price, you need twenty five days. A one-day VaR on that position is close to meaningless.
worked: A bank holds £12bn of liquid assets. In the stress, £20bn of deposits lose 25%, and £8bn of short-term borrowing doesn't get renewed at all. Inflows are £3bn. Net outflow: $5 + 8 - 3 = £10\text{bn}$. The ratio is $120\%$. It passes. But if 40% of the deposits left instead, outflows would be £13bn and it would fail, which is why the assumption matters more than the formula.
trap: Counting assets that are already promised. If a bond has been pledged as collateral, you can't sell it in a crisis.
? You hold 6m shares. 4m trade a day and you'll take at most 25% of that. How many days does it take to sell? || = 6 || $6/(0.25\times4)$.
? Liquid assets are £45bn and stressed net outflows are £36bn. What's the coverage ratio, in percent? || = 125 || $45/36$.
? Which funding is most likely to vanish in a panic? || Insured savings accounts ;; A 5-year bond the bank issued ;; *Overnight borrowing from other firms ;; Shareholders' money || It has to be renewed every day.

# merton | risk | 4 | Default as an option: Merton and CDS | 14 | risk,research | credit
why: Two ideas that connect credit to everything else you've learnt: a company's shares are a call option, and default insurance has a market price.
[payoff +C100@0]
Company assets $V$, debt $D$ due at the end
Shareholders get $\max(V - D, 0)$: **a call on the company**
>> If the company is worth more than its debt, the shareholders pay the debt and keep the rest. If it's worth less, they walk away and lose nothing more. That's exactly a call option on the company, with the debt as the strike. And lenders have in effect sold a put.
[]
**Distance to default** $\approx \dfrac{\ln(V/D) + (\mu - \frac12\sigma^2)T}{\sigma\sqrt T}$
How many standard deviations the company is from trouble
>> So you can turn share prices into a default risk. Count how many standard deviations the company's value sits above its debt. More borrowing or more volatility brings default closer. The raw normal probability comes out too low, so firms map the distance to real default records instead.
[]
**CDS: insurance on a bond.** You pay a spread, and get the loss if it defaults.
$\text{spread} \approx \text{hazard rate} \times \text{LGD}$
Survival to time $T$: $e^{-hT}$
>> A credit default swap is insurance. You pay a yearly premium, and if the company defaults you're paid the loss. The premium tells you the default rate the market is charging for. Three percent a year with a sixty percent loss implies a hazard rate of five percent a year.
worked: A 5-year CDS trades at 1.2% with LGD 60%. The hazard rate is $0.012/0.6 = 2\%$ a year. The 5-year survival chance is $e^{-0.1} = 90.5\%$, so the implied default chance is 9.5%. That's a risk-neutral number, so expect real default rates to be lower.
trap: Forgetting who sold the insurance. Protection bought from a firm that fails at the same time is worth nothing. That's called wrong-way risk.
? A CDS spread is 2.4% and LGD is 60%. What's the implied hazard rate, in percent a year? || = 4 || $2.4/0.6$.
? Company assets are worth £70m and debt of £100m is due today. What are the shares worth, in £m? || = 0 || The call finishes out of the money.
? In Merton's picture, the company takes on riskier projects without changing its value today. Who gains? || Lenders ;; *Shareholders ;; Nobody ;; Both equally || A call is worth more with more volatility, at the lenders' expense.

# cva | risk | 4 | Counterparty risk and CVA | 13 | risk,trade | merton
why: If your trade is making money but the other side goes bust, you don't have a profit. Pricing that is a whole desk at a large bank.
[plot today > end of a 10-year swap | *Expected exposure: 0 1.3 1.9 2.3 2.5 2.6 2.5 2.3 1.9 1.1 0 | 95% bad case: 0 3.9 5.6 6.7 7.3 7.5 7.3 6.6 5.3 3.2 0]
>> With a loan you know what you're owed. With a swap, it depends on where rates go. Today it's worth nothing. In five years it might be worth a lot. Then it shrinks again, because few payments are left. That hump is the classic exposure shape for a swap.
[]
**Credit valuation adjustment**
$\text{CVA} \approx \text{LGD} \times \sum_i \text{expected exposure}_i \times PD_i \times DF_i$
The price of the chance that they don't pay you
>> CVA is expected loss applied to a derivative. For each year, multiply how much they might owe you by the chance they default in that year, by the share you'd lose. Add it up, discounted. Subtract it from the trade's value, and charge the client for it.
[flow Netting: offset all trades with them > Collateral: they post cash as it moves > Clearing: a central house stands between]
>> Three ways to cut the risk. Netting means you only lose the net amount across all your trades. Collateral means cash moves as values change. Clearing puts a well-protected house in the middle. None is perfect. Collateral arrives a few days late, and prices can jump in those days.
worked: Two trades with a client who defaults: +£10m and −£7m. Without netting, you're owed 10 and might recover 40% of it, while still paying your 7. With netting, they owe you £3m and you lose $0.6\times3 = £1.8\text{m}$ instead of £6m. That's why lawyers check netting agreements before anyone trades.
trap: Assuming exposure and default are unrelated. If an oil producer has sold you protection on the price of oil, the day it owes you the most is the day oil has crashed and it's in trouble.
? Your trades with one client are worth +8, −3 and −1 (£m), with netting. What's your exposure in £m? || = 4 || $8-3-1$.
? Expected exposure is £5m, the chance of default is 2% and LGD is 60%. Ignoring discounting, what's the CVA in £ thousands? || = 60 || $5{,}000\times0.02\times0.6$.
? Your net position with a client is −£4m and there's no collateral. What's your current exposure in £m? || = 0 || You owe them, so there's nothing to lose if they fail.

# capital | risk | 4 | Capital: why banks hold it and how much | 14 | risk | cva
why: Nearly every risk number ends up as a capital requirement. If you can explain that chain simply, you'll stand out from other graduates.
[table A simple bank,£bn;Loans and other assets,100;Paid for by deposits and borrowing,94;**Paid for by shareholders (capital)**,6]
A 6% fall in the assets and the shareholders are gone.
>> Capital isn't money in a vault. It's the part of the bank paid for by its owners, and it takes losses first. If assets fall by four, the owners lose four and depositors are fine. If they fall by seven, the bank has failed.
[]
**Risk-weighted assets:** risky things count for more
CET1 ratio $= \dfrac{\text{highest-quality capital}}{\text{risk-weighted assets}}$, minimum **4.5%**, plus buffers on top
£50bn mortgages at 20% + £30bn loans at 100% = **£40bn RWA**
>> A government bond isn't as risky as a loan to a start-up, so each asset gets a weight. Add the weighted amounts and compare the best capital to it. The global minimum is four and a half percent, but with buffers and extra requirements, large UK banks have to hold well above that.
[]
**Leverage ratio:** a backstop that ignores the weights
$\dfrac{\text{Tier 1 capital}}{\text{total exposure}}$. UK minimum 3.25%. In 2026 the Bank of England proposed cutting it to 3%.
**Why both?** Models and weights can be wrong. A simple ratio catches that.
>> The leverage ratio just divides capital by everything, with no weights. It's crude on purpose. If the clever measure is badly wrong, the crude one still bites. The minimum in the UK is three and a quarter percent, and a cut to three was proposed in twenty twenty six. Check whether it has happened before your interview.
worked: A bank has £9bn of CET1 capital and £60bn of RWAs, so its ratio is 15%. A stress test shows £3bn of losses while RWAs rise to £75bn. The stressed ratio is $6/75 = 8\%$. Note that both parts moved the wrong way. That's typical: in a downturn you lose capital and your assets become riskier together.
trap: Saying banks "hold" capital like a pile of cash. Capital is a source of funding. It's already invested in loans and bonds.
? A bank has £12bn of CET1 capital and £80bn of risk-weighted assets. What's its CET1 ratio, in percent? || = 15 || $12/80$.
? It holds £40bn of mortgages at a 25% weight and £20bn of loans at 100%. What are its RWAs in £bn? || = 30 || $10+20$.
? Total exposure is £200bn and the leverage requirement is 3.25%. How much Tier 1 capital does it need, in £bn? || = 6.5 || $200\times0.0325$.
link: Bank of England: 2026 review of the bank capital framework | https://www.bankofengland.co.uk/financial-stability-in-focus/2026/fsif-outcomes-of-the-fpcs-review-of-the-bank-capital-framework

# ifrs9 | risk | 4 | Expected credit losses: IFRS 9 | 13 | risk | capital
why: Large UK banks set aside money for loans before they go bad. Building and checking those models hires a lot of graduates.
[table Stage,The loan,Set aside;1,Performing,Losses expected from default in the next 12 months;2,Much riskier than when it was made,Losses expected over its whole life;3,In default,Whole-life losses]
>> The old rule was to wait until a loan went bad. That was too late in two thousand and eight. Now every loan has some money set aside from day one. If its risk rises significantly, you move it to stage two and cover the whole remaining life. That jump can be large.
[]
$\text{ECL} = \sum_t PD_t \times LGD_t \times EAD_t \times DF_t$
**Averaged over several economic scenarios**, not just the most likely one
>> The formula is one you know: default chance, loss, exposure, discounting, added over the years. The new part is scenarios. You work it out for a good, a middling and a bad economy and take the weighted average. Because losses bend upwards in bad times, the average is higher than the loss in the average economy.
[flow History of defaults > Link to the economy > Forecast scenarios > ECL > Expert overlay, written down]
>> In practice you link default rates to things like unemployment, run the scenarios, then add an expert adjustment for what the model can't see. A validator's favourite question is whether that adjustment is evidence or wishful thinking.
worked: A £10,000 loan has two years left, no repayments until the end, PD 2% in year one and 3% in year two (counted from today), and LGD 50%. In stage 1 you set aside $0.02\times0.5\times10{,}000 = £100$. In stage 2 it's $(0.02+0.03)\times0.5\times10{,}000 = £250$, before discounting. The loan hasn't defaulted, but the provision went up by two and a half times.
trap: Mixing this up with regulatory capital. IFRS 9 covers expected losses, under current conditions, in the accounts. Capital covers unexpected losses, using its own definitions. Same letters, different numbers.
? Scenarios give ECLs of £2m, £3m and £9m with weights 30%, 50% and 20%. What's the reported ECL in £m? || = 3.9 || $0.6+1.5+1.8$.
? A performing £200,000 loan has a 12-month PD of 1% and LGD of 30%. What's the stage 1 provision in pounds? || = 600 || $200{,}000\times0.01\times0.3$.
? What moves a loan from stage 1 to stage 2? || It's one year old ;; *A significant rise in credit risk since it was made ;; It has defaulted ;; Interest rates fell || Stage 3 is for default.

# oprisk | risk | 4 | Operational risk: people, systems and mistakes | 11 | risk | ifrs9
why: Fraud, failed systems, wrong trades and fines. It's less mathematical, but interviewers use it to test common sense.
[table Likely and cheap,Rare and ruinous;Typing errors,Rogue trading;Small card fraud,A week-long system failure;Late payments,A huge fine]
Frequency and severity need **different** models
>> Operational risk comes in two flavours. Small things that happen every day and are easy to count. And disasters that you've hopefully never had. You can't estimate the second from your own data, so banks use shared industry data, scenarios and expert judgement.
[]
**Loss distribution approach**
Number of losses $N$ (often Poisson) $\times$ size of each $X$ (heavy tail)
Mean yearly loss $= E[N]\,E[X]$. **The tail comes from one giant loss.**
>> The maths is a random sum, which you've met. How many events, and how big is each? With heavy tails, a terrible year nearly always means one enormous event, and not lots of medium ones.
[flow What could go wrong? > What stops it? > How would we know? > Who owns it?]
**Controls:** two people approve, separate duties, limits, daily checks
>> The most useful tool isn't a formula, it's a list of controls. The person who trades mustn't be the person who books and checks the trade. Many famous losses come down to one person being able to do both.
worked: A payments team makes 100,000 payments a day with an error rate of 1 in 50,000 and an average cost of £4,000 an error. Expected yearly cost over 250 days: $2\times250\times4{,}000 = £2\text{m}$. A check that catches 80% of errors costs £500,000 a year. It saves £1.6m, so do it.
trap: Relying on "we've never had one". A year with no fires tells you little about the chance of a fire. Look at near misses, and at what has happened to others.
? Losses arrive 6 times a year on average, with a mean size of £50,000. What's the expected yearly loss, in £ thousands? || = 300 || $6\times50$.
? An event happens on average once in 20 years. What's the chance of at least one in the next 10 years, as a Poisson process? Two decimal places. || = 0.39 ~0.005 || $1-e^{-0.5}$.
? A trader also approves and books their own trades. What's the main problem? || It's too slow ;; *Nobody independent checks them ;; It costs more ;; VaR will be too high || Separating duties is the most basic control.

# validate | risk | 4 | Validating a model, start to finish | 15 | risk,research | modelrisk
why: Validation teams often hand candidates a model and ask, "What would you check?" Here's how to give a complete answer in ten minutes.
[flow Read what it's for > Check the data > Rebuild a small version > Test it to destruction > Write one clear page]
>> A validator is paid to disagree politely, with evidence. Start with what the model is for, because a fair criticism depends on the purpose. Then check what goes in, build your own simple version, push it until it breaks, and write it up so a manager can act.
[table Test,What it finds;Rebuild it yourself,Coding errors;Move each input a little,Inputs that matter most and strange jumps;Extreme inputs,Negative prices and crashes;Compare with a simple model,Complexity that adds nothing;Use later data,Overfitting]
>> Five tests to name in an interview. My favourite is comparing with something simple. If a model with fifty inputs barely beats one with three, that's a finding. Someone has to maintain those fifty inputs.
[]
**A finding has four parts**
What's wrong. Why it matters, **with a number**. What to do. By when.
"VaR leaves out dividend risk. In March that would have added £0.8m, 12% of the limit. Add the factor by June. Until then, hold a reserve of £1m."
>> And the skill that gets people promoted. Don't write that the assumption may not hold. Everybody knows that. Say how much it matters, in pounds, and what to do about it. A finding without a number gets ignored.
worked: "Validate this: a model predicts a 2% default rate, and 30 of 1,000 loans defaulted." If the model is right, the expected number is 20 with standard deviation $\sqrt{1000\times0.02\times0.98} = 4.43$. The gap is $10/4.43 = 2.3$ standard deviations, so luck is unlikely. But defaults are linked through the economy, which makes the real spread wider. So say it's evidence of a problem, then check whether the misses sit in one year or one region.
trap: Listing twenty small problems with equal weight. Put the one that could lose money first. If everything is important, nothing is.
? A model predicts 5% of 400 accounts will default. What's the standard deviation of the number of defaults, assuming independence? Two decimal places. || = 4.36 || $\sqrt{400\times0.05\times0.95}$.
? 28 of them default. How many standard deviations is that above the prediction? Two decimal places. || = 1.84 ~0.01 || $8/4.36$.
? A complex model has an AUC of 0.78, and a three-input version has 0.77. What's the best finding? || Reject both ;; The complex one is better, approve it ;; *Ask whether 0.01 is worth the extra cost and risk ;; AUC isn't useful || Benefit has to be weighed against complexity.
`);
