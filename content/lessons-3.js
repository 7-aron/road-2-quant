/* Stage 4: markets, derivatives and risk. */
addLessons(String.raw`
# markets | markets | 4 | How markets work | 15 | all
why: You don't need a finance degree. You do need to know what is being traded, by whom, and why the price moves.
[book]
**Bid:** best price someone will pay. **Ask:** best price someone will sell at.
**Spread:** the gap. **Mid:** the middle.
>> This is an order book. On one side, people waiting to buy. On the other, people waiting to sell. The gap is the spread. If you need to trade right now, you cross the spread and pay for the privilege. If you wait, you might earn it, or you might miss out.
[table Who,What they want,How they earn;Market maker,trade both sides,the spread;Asset manager,long-run growth,fees;Hedge fund,an edge,performance;Bank,serve clients,spread and fees;Risk team,no nasty surprises,keeps the firm alive]
>> Different people are here for different reasons. Market makers quote both sides and earn the spread. Funds are looking for returns. Banks serve clients. And risk teams make sure none of them can sink the firm. Knowing which seat you're applying for is the first commercial question you'll be asked.
[table Instrument,What it is;Share,a slice of a company;Bond,a loan that pays interest;Future,an agreed price for later;Option,the right but not the duty to trade;Swap,exchange one set of payments for another]
>> Five building blocks. Shares are ownership. Bonds are loans. Futures lock in a price for a later date. Options give you a choice. Swaps exchange payments, usually fixed interest for floating. Nearly everything complicated is made out of these.
[fn bond 0 0.12]
**Bond price and yield move in opposite directions**
$P = \sum \dfrac{C}{(1+y)^t} + \dfrac{100}{(1+y)^T} \qquad \dfrac{\Delta P}{P} \approx -D_{\text{mod}}\, \Delta y$
>> When yields go up, bond prices fall. The payments are fixed, so if the market wants a better return, the price has to come down. Duration tells you how sensitive it is. With a duration of seven, a rise of one percentage point costs about seven percent.
[]
**Forward price, no arbitrage**
$F = S\,(1 + r)^T$ for something that pays no income
If $F$ is too high: borrow, buy now, sell forward. Free money, so it can't last.
>> The most important idea in finance is no arbitrage. If two things give the same payments, they must cost the same. A forward contract must cost today's price plus the interest to fund it. Not what anyone thinks the price will do. If it were different, somebody would take free money until it wasn't.
worked: A share trades at £50 and pays no dividend. The one-year interest rate is 4%. The forward price is $50 \times 1.04 = £52$. Someone quotes you £53. Borrow £50, buy the share, and agree to sell at £53. In a year deliver it, repay £52 and keep £1 with no risk.
trap: The forward price isn't a forecast. Saying "it's £52 because the market expects a rise" is an instant red flag.
? The best bid is 99.96 and the best ask is 100.04. What is the spread? || = 0.08 || $100.04 - 99.96$.
? A bond with modified duration 5 sees yields rise by 0.4 percentage points. Roughly what is its percentage price change? || = -2 || $-5 \times 0.4\%$.
? A share is at £200, the rate is 5% and there are no dividends. What is the one-year forward, in pounds? || = 210 || $200 \times 1.05$.
link: MIT 18.642: Topics in Mathematics with Applications in Finance | https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/

# options | markets | 4 | Options and put-call parity | 16 | all
why: Options turn up in nearly every trading interview and most market risk ones. Think in pictures first, formulas second.
[payoff +C100@0]
**Call:** the right to **buy** at the strike $K$. Pays $\max(S - K, 0)$
**Put:** the right to **sell** at $K$. Pays $\max(K - S, 0)$
>> A call lets you buy at a fixed price, called the strike. If the share ends above it, you gain the difference. If it ends below, you walk away. The line is flat and then climbs. That kink is the whole story: limited loss, open-ended gain.
[payoff +C100@5]
**Profit** = payoff $-$ premium
Break-even for this call: $100 + 5 = 105$
>> You have to pay for that right, and the price is called the premium. So take it off everywhere. A call struck at a hundred that costs five needs the share to finish above a hundred and five before you make money.
[payoff +C95@7 -C105@2]
**Call spread:** buy the 95 call, sell the 105 call
Costs $7 - 2 = 5$. Best profit $10 - 5 = 5$. Worst: $-5$
>> Now combine them. Buy one call and sell another at a higher strike. You've capped your gain, but made it cheaper. Drawing these quickly is a real skill. Work out the value at each strike and join the dots.
[]
**Put-call parity** (European, no dividends)
$C - P = S - K e^{-rT}$
Call minus put = forward. No model needed.
>> This is the relationship you must know cold. Buy a call and sell a put at the same strike. If the share ends above, you use the call and buy at K. If it ends below, the put is used against you and you buy at K anyway. Either way you buy at K. So the pair must be worth the same as owning the share and owing K.
[]
**What moves an option's price?**
Volatility up: calls and puts both **up**
More time: usually **up** $\qquad$ Share up: calls up, puts down
>> Volatility helps both calls and puts, because you gain from big moves one way and don't suffer from the other. That's why trading options is really trading volatility. Interviewers like to ask what happens to the price if one input changes, so know the direction and be able to say why.
worked: $S = 100$, $K = 100$, no interest. The call trades at £6 and the put at £5. Parity says they should be equal. Sell the call at 6, buy the put at 5 and buy the share at 100. You are out £99 today. At expiry you always receive £100. That's £1 with no risk.
trap: Mixing up payoff and profit. If asked for profit, take off the premium.
? A put with strike 50 cost £3. The share ends at 42. What is the profit in pounds? || = 5 || $\max(50 - 42, 0) - 3 = 5$.
? $S = 100$, $K = 100$, zero interest, and the call costs 8. What should the put cost? || = 8 || $C - P = S - K = 0$.
? You own a straddle: a call and a put, both struck at 100, total cost 12. Above what price do you make a profit on the upside? || = 112 || You need a move bigger than 12.

# binomial | markets | 4 | Pricing by replication | 15 | trade,research,risk
why: The one-step tree contains the big idea behind all derivative pricing. If you understand it, Black-Scholes is a detail.
[lattice 100 1.2 0.9 1]
Share: 100 today, then 120 or 90. No interest.
Call struck at 100 pays 20 or 0. **What is it worth?**
>> A share is at a hundred and will be either a hundred and twenty or ninety. What's a call struck at a hundred worth? Your instinct is to ask how likely the rise is. Surprisingly, you don't need to know.
[]
**Copy the option** with $\Delta$ shares and some borrowing
$\Delta = \dfrac{20 - 0}{120 - 90} = \dfrac23$
Borrow $60$, because $\tfrac23 \times 90 = 60$
Cost: $\tfrac23 \times 100 - 60 = £6.67$
>> Build a copy. Hold two thirds of a share and borrow sixty pounds. If it goes up, you have eighty minus sixty, which is twenty. If it goes down, sixty minus sixty, nothing. That's exactly the option. So the option must cost what the copy costs: six pounds sixty seven.
[]
**Risk-neutral probability**
$q = \dfrac{(1+r) - d}{u - d} = \dfrac{1 - 0.9}{1.2 - 0.9} = \dfrac13$
$C = \dfrac{q \times 20 + (1-q)\times 0}{1 + r} = 6.67$
>> There's a shortcut. Pretend the chance of going up is whatever makes the share a fair bet. Here that's one third. Take the average payoff with that pretend probability and you get the same answer. It isn't the real chance of a rise. It's a pricing tool that builds in the hedge.
[lattice 100 1.1 0.9 2]
**More steps:** start at the end, work backwards
**American options:** at each point, compare holding with exercising now
>> With more steps, do the same thing at each point, starting from the end. If the owner can exercise early, check at every point whether that beats waiting. Add enough steps and this tree turns into Black-Scholes.
worked: Same share, but a put struck at 100. It pays 0 up and 10 down. With $q = \frac13$: $\frac23 \times 10 = 6.67$. The call was also worth 6.67. Put-call parity with no interest says $C - P = S - K = 0$. It checks out, and checking it out loud earns marks.
trap: Using the real-world probability to price an option. If the interviewer tells you "the share rises 80% of the time", it's bait.
? $S = 50$, up to 60 or down to 40, no interest. What is the risk-neutral probability of up? || = 0.5 || $(50 - 40)/(60 - 40)$.
? Same share. What is a call struck at 50 worth? || = 5 || $0.5 \times 10$.
? How many shares hedge one of those calls? || = 0.5 || $(10 - 0)/(60 - 40)$.

# blackscholes | markets | 4 | Brownian motion, Itô and Black-Scholes | 20 | research,trade
why: Research and options roles will test this. For risk roles, know the assumptions and where they break.
[walk 4]
**Brownian motion $W_t$**
$W_0 = 0$, independent steps, $W_t - W_s \sim N(0, t-s)$
>> Take a random walk, make the steps tiny and very frequent, and you get Brownian motion. Each change is normal, with a variance equal to the time that's passed. The path is continuous, but it's so jagged that it has no slope anywhere.
[]
$(dW)^2 = dt$
**Itô's lemma:**
$df = \left(f_t + \mu f_x + \tfrac12\sigma^2 f_{xx}\right)dt + \sigma f_x\, dW$
for $dX = \mu\,dt + \sigma\,dW$
>> Because Brownian motion is so rough, its squared changes don't vanish. They add up to the time passed. So when you use Taylor's formula, the second order term survives. That's all Itô's lemma is: the chain rule with an extra half sigma squared term for the bend.
[]
**Share price model:** $dS = \mu S\,dt + \sigma S\,dW$
$\ln S_T \sim N\!\left(\ln S_0 + (\mu - \tfrac12\sigma^2)T,\ \sigma^2T\right)$
>> Apply it to the log of a share price and you find that the log grows at mu minus half sigma squared. That half sigma squared is a drag from volatility. A stock that goes up and down a lot grows more slowly than its average return suggests. Remember up ten, down ten, from the very first lesson.
[fn bscall 60 140]
$C = S\,N(d_1) - Ke^{-rT}N(d_2)$
$d_{1} = \dfrac{\ln(S/K) + (r + \frac12\sigma^2)T}{\sigma\sqrt T}, \quad d_2 = d_1 - \sigma\sqrt T$
$N(d_2)$: risk-neutral chance of finishing in the money
>> And here's the famous formula. The first part is what you receive, the second is what you pay. N of d two is the pretend probability that the option gets used. N of d one is the hedge, the number of shares to hold. The curve shows the value today, sitting above the hockey stick, and the gap is the value of time.
[]
**At the money shortcut:** $C \approx 0.4\, S\, \sigma\sqrt T$
$S = 100,\ \sigma = 20\%,\ T = 0.25$: about $0.4 \times 100 \times 0.2 \times 0.5 = 4$
**It assumes:** constant volatility, no jumps, no costs. All false.
>> For interviews, learn the shortcut. An at the money option is worth about nought point four times the price, times volatility, times the square root of time. Here, four pounds. And know what the model gets wrong. Real volatility changes, prices jump, and that's why options at different strikes trade at different implied volatilities: the smile.
worked: What is $d(W_t^2)$? Take $f(x) = x^2$ with $f_x = 2x$, $f_{xx} = 2$. Itô gives $d(W^2) = dt + 2W\,dW$. So $W_t^2 - t$ has no drift and is a martingale. That is the same trick that gave us $E[T] = a \cdot b$ for random walks.
trap: Saying the drift $\mu$ matters for the option price. It cancels when you hedge, which is the whole point.
? $\mu = 10\%$, $\sigma = 20\%$. What is the growth rate of the log price, in percent a year? || = 8 || $10\% - \frac12 \times 4\% = 8\%$.
? Estimate an at-the-money call: $S = 50$, $\sigma = 30\%$, $T = 1$, no interest. || = 6 ~0.1 || $0.4 \times 50 \times 0.3 = 6$. Exact: 5.96.
? What is the variance of $W_9 - W_4$? || = 5 || The time gap: $9 - 4$.
link: MIT 18.642, Lecture 24: Stochastic calculus | https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/18642-lecture-24-version-2_mp4/
link: MIT 18.642, Lecture 25: Itô's formula and SDEs | https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/resources/18642-lecture-25-version-2_mp4/

# greeks | markets | 4 | The Greeks and hedging | 15 | trade,risk
why: The Greeks are how desks and risk teams talk to each other every day. Each one answers "what happens to my P&L if this moves?"
[table Greek,Sensitivity to,Sign if you own the option;Delta,share price,call + / put −;Gamma,change in delta,+;Vega,volatility,+;Theta,time passing,usually −;Rho,interest rate,call + / put −]
>> Each Greek is a slope: how much your option's value changes when one thing moves. Delta for the share price. Gamma for how fast delta changes. Vega for volatility. Theta for time. If you own options, you're usually long gamma and vega, and you pay for it in theta.
[fn bscall 60 140]
**Delta** is the slope of this curve. **Gamma** is the bend.
$\Delta P \approx \Delta \cdot dS + \tfrac12 \Gamma\, dS^2$
>> Look at the curve. Delta is how steep it is where you're standing. Gamma is how much it bends. Together they give you the Taylor approximation from the calculus lesson. This is precisely how a risk system estimates the loss from a move without repricing everything.
[]
**Delta hedging:** short $\Delta$ shares per option, adjust as the price moves
Long gamma: you buy low, sell high as you re-hedge
**But** theta takes money away every day
>> A desk that owns options hedges by selling shares. When the price rises, delta rises, so it sells more. When it falls, it buys back. So it buys low and sells high, automatically. That sounds like free money, but every day the option loses a bit of time value. You profit only if the market moves more than the option price assumed.
[]
**Daily P&L of a hedged option**
$\tfrac12\Gamma S^2\left(\sigma_{\text{real}}^2 - \sigma_{\text{implied}}^2\right)dt$
>> Here's the summary formula. A hedged option makes money if the actual volatility beats the implied volatility you paid for. That's why options traders say they trade volatility, not direction. This single line will impress people if you can explain it in plain words.
worked: You hold 100 calls, each on 1 share, with delta 0.4 and gamma 0.05. To hedge, short 40 shares. The share jumps £2. The options make about $100(0.4 \times 2 + \frac12 \times 0.05 \times 4) = 100(0.8 + 0.1) = £90$. The hedge loses £80. Net: $+£10$, all of it from gamma. The new delta is about 0.5, so short 10 more.
trap: Being delta neutral isn't being safe. If you've sold options, a large move in either direction hurts.
? You own 200 puts, each on 1 share, with delta $-0.3$. How many shares should you buy to be delta neutral? || = 60 || Position delta is $-60$, so buy 60.
? Delta 0.5, gamma 0.04, share up £3. What is the approximate change in option value, in pounds? || = 1.68 || $1.5 + \frac12 \times 0.04 \times 9 = 1.68$.
? Which position loses if the market goes completely quiet? || Short straddle ;; *Long straddle ;; Long share ;; No position || You own options, so theta drains you and nothing pays you back.

# var | risk | 4 | Value at risk and expected shortfall | 18 | risk,trade,research
why: This is the core of market risk. If you want a quant risk job, you must be able to define these, calculate them three ways and criticise them.
[loss 0.95]
**99% one-day VaR of £1m**
On 99% of days, we expect to lose less than £1m.
On the other 1%, we expect to lose **more**.
>> Value at risk picks a point in the tail. A ninety nine percent one day VaR of one million pounds means that on ninety nine days in a hundred you expect to lose less than that. It says nothing about how bad the hundredth day is. Not the worst case. A common and expensive misunderstanding. This picture uses ninety five percent so you can see the tail.
[]
**Method 1: formula (parametric)**
$\text{VaR} = z\,\sigma\,V$, with $z_{95\%} = 1.645$, $z_{99\%} = 2.326$
£10m position, daily volatility 1.5%: $2.326 \times 0.015 \times 10\text{m} \approx £349\text{k}$
>> There are three ways to compute it. The first assumes returns are normal. Multiply volatility by a z value and by the size of the position. Quick and easy to explain, but real markets have fatter tails than that, and it copes badly with options.
[table Method,Good,Bad;Formula,fast,assumes normal;Historical,uses real days,only knows the past;Monte Carlo,flexible and handles options,"slow, and depends on your model"]
>> The second is historical simulation. Take today's portfolio, run it through the last few hundred real days, sort the results, and read off the loss. No bell curve needed, but it can't imagine something that hasn't happened. The third is Monte Carlo: invent thousands of scenarios from a model. Flexible, slow, and only as good as the model.
[loss 0.95 es]
**Expected shortfall:** the **average** loss on the days beyond VaR
$\text{ES}_\alpha = E[L \mid L > \text{VaR}_\alpha]$
Normal: $\text{ES}_{97.5\%} \approx 2.34\,\sigma$, close to $\text{VaR}_{99\%} = 2.33\,\sigma$
>> Expected shortfall fixes VaR's blind spot. When we do have a terrible day, how bad is it on average? It looks into the tail instead of stopping at the edge. The new global market risk rules use expected shortfall at ninety seven and a half percent, which for a normal distribution is about the same size as ninety nine percent VaR.
[]
**VaR can punish diversification**
Two independent bonds, each loses £100 with probability 4%
95% VaR of each alone: £0
Together: $1 - 0.96^2 = 7.84\%$ chance of a loss, so 95% VaR is **£100**
>> And a favourite interview question: what's wrong with VaR? Besides ignoring the tail, it can say that combining two risks makes things worse. Each of these bonds has a VaR of zero, but hold both and it jumps to a hundred. Expected shortfall never does this. The word for that property is subadditive.
worked: Ten-day 99% VaR from one-day: multiply by $\sqrt{10} \approx 3.16$. A one-day VaR of £349k becomes about £1.10m. Now say what that assumes: independent days, the same volatility each day and a position you can't change. Listing the assumptions without being asked is what gets you hired.
trap: Saying VaR is "the most you can lose". It's a threshold you expect to break regularly.
? Position £5m, daily volatility 2%, normal returns. What is the 95% one-day VaR in £ thousands, to the nearest thousand? || = 164.5 ~0.6 || $1.645 \times 0.02 \times 5{,}000 = 164.5$.
? You have 500 days of history. The worst six losses, in £k, are 90, 75, 60, 52, 50, 48. If 99% ES is the average of the worst 5, what is it? || = 65.4 || $(90 + 75 + 60 + 52 + 50)/5$.
? One-day VaR is £2m. What is the 25-day VaR under the square-root rule, in £m? || = 10 || $2 \times \sqrt{25}$.

# backtestvar | risk | 4 | Backtesting, stress tests and limits | 15 | risk
why: A risk number nobody checks is decoration. This lesson is the daily work of a market risk team.
[bars 0:0.0811,1:0.2047,2:0.2574,3:0.2150,4:0.1341,5:0.0666,6*:0.0275,7*:0.0097,8*:0.003]
**Count the breaches**
250 days, 99% VaR: expect $250 \times 0.01 = 2.5$ breaches
Number of breaches is Binomial(250, 0.01)
>> To check a VaR model, count how often losses went past it. In a year of about two hundred and fifty days, a ninety nine percent VaR should be broken around two and a half times. This is a binomial, so you can work out how surprising any count would be.
[table Zone,Breaches in 250 days,Meaning;Green,0 to 4,fine;Amber,5 to 9,look into it;Red,10 or more,the model is wrong]
**Basel traffic lights**
>> Regulators turned that into traffic lights. Up to four breaches is green. Five to nine is amber, and you'll be explaining yourself. Ten or more is red, because a correct model would almost never do that. But no breaches at all for years is also a bad sign. It means the VaR is too high, and you're wasting capital.
[]
**When matters as much as how many**
4 breaches spread out: fine
4 breaches in one week: your volatility is too slow to react
>> Also look at the timing. Four breaches spread over a year is healthy. Four in one week means the model isn't keeping up with rising volatility. There are formal tests for both: Kupiec's for the number, and Christoffersen's for the clustering.
[flow VaR: normal bad days > Stress test: what if 2008? > Reverse: what would break us?]
>> VaR covers ordinary bad days. For the rest you use stress tests. Replay a crisis like two thousand and eight, or invent one: rates up two points, shares down thirty percent, both at once. A reverse stress test asks the most useful question of all: what would have to happen for us to fail?
[]
**A limit is breached. What do you do?**
1. Check the data and the number  2. Tell the desk and your manager
3. Reduce, hedge or approve a temporary limit  4. Write it down
>> Finally, a question you will be asked at an assessment centre. A trader has gone over a limit. Don't panic and don't accuse. First make sure the number is right. Then escalate promptly, agree what will be done, and record it. Being calm and firm with a senior trader is half of this job.
worked: Your 99% VaR model had 6 breaches in 250 days. If the model is right, $P(X \ge 6) \approx 4.1\%$. That is evidence against it but not proof. Next steps: look at the dates, check whether new products are missing from the model, and compare with a version that reacts faster to volatility.
trap: Judging a VaR model on one breach. A 99% VaR that never fails isn't a 99% VaR.
? How many breaches of a 95% daily VaR do you expect in 250 days? || = 12.5 || $250 \times 0.05$.
? A correct 99% VaR model. What is the probability of zero breaches in 100 days, to 2 decimals? || = 0.37 ~0.005 || $0.99^{100} = 0.366$.
? Your VaR hasn't been breached once in 5 years at 99%. What is the best conclusion? || The model is excellent ;; *The model is probably too cautious ;; Markets were normal ;; The confidence level should fall || You'd expect about 12 breaches. The chance of none is about 0.0003%.

# credit | risk | 4 | Credit risk: will they pay you back? | 16 | risk
why: Most of a bank's risk is credit risk, and so are many of its entry-level quant jobs.
[flow PD: do they default? > LGD: what share is lost? > EAD: how much is owed?]
$\text{Expected loss} = PD \times LGD \times EAD$
2% × 45% × £1m = **£9,000**
>> Credit risk has three questions. Will they default, how much of it will we lose, and how much will they owe at that moment? Multiply the three to get the expected loss. Two percent, forty five percent, a million pounds: nine thousand. Banks treat that as a cost of doing business and build it into the interest rate.
[loss 0.95 es]
**Expected loss** is covered by pricing
**Unexpected loss** is covered by **capital**
Default correlation is what makes the tail
>> The average loss isn't the danger. The danger is lots of people defaulting at the same time. If defaults were independent, a big loan book would be very predictable. They aren't. Recessions hit everyone together. That correlation creates the long tail, and capital is there to survive it.
[]
**Logistic regression**
$PD = \dfrac{1}{1 + e^{-(\beta_0 + \beta_1x_1 + \dots)}}$
Output always between 0 and 1. Each $\beta$ shifts the **log-odds**.
>> The workhorse for estimating default probability is logistic regression. It squashes a score into something between nought and one. Each coefficient moves the log odds. It's popular because you can explain every decision, to a customer and to a regulator. That often matters more than a bit of extra accuracy.
[]
**Two separate tests of a scorecard**
**Ranking:** do bad loans score worse? AUC, or Gini $= 2\,\text{AUC} - 1$
**Calibration:** if you say 2%, do about 2% default?
>> Check two different things. Ranking: does it put risky people above safe ones? That's AUC, or its rescaled cousin Gini. And calibration: when it says two percent, do two percent really default? A model can rank perfectly and still be badly calibrated. Pricing and capital need both.
[]
**Implied by the market**
$\text{spread} \approx PD \times LGD$ per year
Spread 1.8%, LGD 60%: $PD \approx 3\%$ a year
>> You can also read default risk from market prices. The extra yield on a risky bond should roughly cover the expected loss. A spread of one point eight percent with a sixty percent loss implies about three percent a year. It's a risk-neutral number, so it's usually higher than the real default rate, because investors want paying for the worry.
worked: A bond has a 3% chance of default each year, independent across years. What is the chance it survives 5 years? $0.97^5 \approx 85.9\%$, so a 14.1% chance of default. Note it's not $5 \times 3\% = 15\%$, although that is a decent quick estimate to say first.
trap: Ignoring that PD and LGD rise together. In a recession more people default **and** the collateral is worth less.
? PD 1.5%, LGD 40%, EAD £200,000. What is the expected loss in pounds? || = 1200 || $0.015 \times 0.4 \times 200{,}000$.
? A scorecard has an AUC of 0.8. What is its Gini? || = 0.6 || $2 \times 0.8 - 1$.
? The credit spread is 2.4% and the recovery rate is 40%. What is the implied annual PD, in percent? || = 4 || LGD is 60%: $2.4/0.6$.

# modelrisk | risk | 4 | Model risk and regulation | 13 | risk
why: Model validation is one of the best ways into quant risk: you're paid to find out how other people's models are wrong.
[flow Build > Validate independently > Approve > Monitor > Retire]
**Model risk:** loss from a model that is wrong, or used wrongly
>> Every model is a simplification. Model risk is what happens when people forget that. Banks keep an independent team to challenge each model before it's used, and to keep watching it afterwards. That team hires graduates who can do maths and write clearly.
[]
**A validator's checklist**
1. Purpose: is it being used for what it was built for?
2. Data: clean, relevant, enough?
3. Assumptions: which one, if wrong, hurts most?
4. Outcome: does it work on new data?
5. Rebuild: can I get the same number myself?
>> Here's a checklist you can use in an interview when they hand you any model and ask what you think. Purpose, data, assumptions, outcomes, and can I rebuild it. Work through it out loud. You'll sound like someone who has done the job.
[table Rule,The idea;Basel 3.1,how much capital UK banks must hold (mostly from 1 January 2027);FRTB,the market risk part: uses expected shortfall;FRTB internal models,the UK start is 1 January 2028;IFRS 9,recognise expected credit losses early;SS1/23,the PRA's expectations for model risk management]
**Checked December 2026**
>> Know the names. Basel three point one sets how much capital banks need, and most of it starts in the UK on the first of January twenty twenty seven. The market risk part is called FRTB, and using your own internal models under it starts a year later. IFRS nine is accounting for loan losses. You don't need the detail. You need to know why each exists.
[]
**Explain it to a non-specialist**
What does it do? What could go wrong? What should you decide?
Three sentences. No symbols.
>> And the skill nobody practises: explaining. A senior manager doesn't want your formula. They want to know what it does, what might go wrong, and what you need from them. If you can do that in three sentences, you're ahead of most candidates, including those with better maths.
worked: "Our mortgage default model was built on data from 2012 to 2019. Comments?" Purpose fine. Data: a calm period with low rates and no recession. So the assumption that hurts is that default rates in a downturn look like calm ones. Test it on 2008 to 2010 data if there is any, add a downturn adjustment, and monitor early arrears every month.
trap: Saying a model is "accurate" with no comparison. Accurate compared with what: last year's model, a simple rule, chance?
? Who should validate a pricing model? || The person who built it ;; The traders who use it ;; *A separate team that didn't build it ;; Nobody, if it passed testing || Independence is the whole point.
? Which risk measure does the new market risk framework, FRTB, use for internal models? || 99% VaR ;; *97.5% expected shortfall ;; Volatility ;; Maximum loss || It captures the size of losses in the tail.
? A model built for UK mortgages is used on Spanish ones. What kind of problem is this first? || Coding error ;; *Use outside its purpose ;; Rounding ;; Too little regularisation || The maths may be perfect and the use still wrong.
link: Bank of England: CP9/26 on Basel 3.1 market risk internal models | https://www.bankofengland.co.uk/prudential-regulation/publication/2026/june/basel-3-1-adjustments-to-the-internal-model-approach-for-market-risk-consultation-paper
`);
