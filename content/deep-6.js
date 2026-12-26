/* Chapter 6: finance. */
addDeep(String.raw`
@@ options
goal: Draw the payoff of a call and a put ;; Derive put-call parity ;; Find limits on a price with no model at all
need: Two words || **Long** means you own it. **Short** means you've sold it and owe it.
# The two contracts
A **call** lets you buy a share at a fixed price $K$ on date $T$. A **put** lets you sell it. You'd only use either if it helps, so the payoffs are $\max(S_T - K, 0)$ and $\max(K - S_T, 0)$.
::graph payoff legs=+C100 | A call struck at 100. The straight line is the payoff at expiry. The curve is its value before then.
::graph payoff legs=+P100 | A put struck at 100. It pays when the share falls.
::predict The share price rises and nothing else changes. What happens to a call and a put? || Both rise ;; *The call rises and the put falls ;; Only the call moves || A call is a bet on up and a put on down. More volatility, on the other hand, lifts **both**.
::key What moves the price (European, no dividends)
Share price up: call ↑, put ↓
Strike up: call ↓, put ↑
Volatility up: call ↑, put ↑
Interest rate up: call ↑, put ↓
Time to expiry up: call ↑, put can go either way
# Put-call parity
::graph parity S=130 | Two portfolios side by side. Slide the final share price: the totals always match.
::steps Same payoff, same price
\text{A: call} + \text{cash } K\e^{-rT} &\to \max(S_T - K, 0) + K = \max(S_T, K) || The cash grows to $K$
\text{B: put} + \text{share} &\to \max(K - S_T, 0) + S_T = \max(S_T, K) || Same in every case
c + K\e^{-rT} &= p + S || Otherwise buy the cheap one and sell the dear one
With dividends worth $D$ today, replace $S$ by $S - D$: holding the option, you miss them.
::ex Free money || $S = 100$, $K = 100$, $r = 5\%$, $T = 1$. The call is £10 and the put £4. What do you do?
Parity says $c - p = 100 - 95.12 = 4.88$. The market says 6. The call is dear against the put. Sell the call, buy the put, buy the share and borrow £95.12. You pocket £1.12 now, and at expiry everything cancels.
%% near(100-100*exp(-.05),4.877,1e-3)
? $S = 50$, $K = 52$, $r = 0$, and the call costs £3. What does the put cost? || = 5 || $p = c - S + K$.
# Limits that need no model
::steps
c &\le S || A right to buy a share can't beat owning it
c &\ge \max\left(S - K\e^{-rT}, 0\right) || From parity, since $p \ge 0$
p &\le K\e^{-rT} || It can never pay more than $K$
p &\ge \max\left(K\e^{-rT} - S, 0\right) || From parity, since $c \ge 0$
**Across strikes:** a higher strike makes a call cheaper, and by no more than the discounted gap: $0 \le c(K_1) - c(K_2) \le (K_2 - K_1)\e^{-rT}$. The price is also **convex** in $K$, which you'll prove in the spreads lesson.
::fill Your turn
? $S = 100$, $K = 90$, $r = 0$. The lowest a call can cost? = 10 || $S - K$.
? $c = 7$, $p = 5$, $S = 60$, $r = 0$. What's $K$? = 58 || $K = S - c + p$.
? You own a call and a short put, both struck at 40. The share ends at 33. Your payoff? = -7 || $S - K$, a forward.

@@ american
goal: Prove an American call shouldn't be exercised early ;; See why a put sometimes should ;; Use the bounds between them
# The right to go early
A **European** option can be used only at expiry. An **American** one can be used any day. The extra right can't hurt, so $C \ge c$ and $P \ge p$.
::steps An American call, no dividends
C &\ge c \ge S - K\e^{-rT} || The lower limit from the last lesson
&> S - K || Because $r > 0$ and $T > 0$
&\Rightarrow \text{selling beats exercising} || Exercising gets you only $S - K$
C &= c || A right you'd never use is worth nothing
::predict You're sure the share is about to fall. Should you exercise your in-the-money American call? || Yes, before it falls ;; *No, sell the call, or keep it and short the share || Exercising early pays $K$ today when you could pay it later, and throws away the protection if you turn out to be wrong.
Three reasons to wait: you keep the cash and earn interest on it, you keep the insurance, and there's nothing to gain from holding the share when it pays no dividend. A **big dividend** is the one good reason to exercise, just before it's paid.
::ex Jensen's version || $g(S) = \max(S - K, 0)$ bends upwards and $g(0) = 0$, so $g(S) \le \e^{-rt}E[g(S_t)]$ when $S$ is the discounted average of $S_t$. Waiting is worth at least as much as exercising.
# A put is different
::ex A nearly dead company || $K = 100$ and the share has fallen to £1. Exercise and you have £99 **now**. Wait, and the most you could ever get is £100, later. With $r = 5\%$ and a year to go, £99 today grows to £104. Take it.
::graph tree n=3 t=ap s=0.3 r=0.08 | An American put worked backwards. Marked nodes are where exercising beats waiting. Switch to the European put and see the value drop.
::steps The put's upper hand
P &\ge \max(K - S, 0) || You can always exercise now
p &\ge K\e^{-rT} - S || The European can sit **below** $K - S$, since it has to wait
# Parity becomes a range
$$S - K \le C - P \le S - K\e^{-rT}$$
::steps The right-hand side
P &\ge p || The American is worth at least the European
C - P &\le c - p || And $C = c$ with no dividends
&= S - K\e^{-rT} || European parity
The left side: a European call plus cash $K$ is worth at least an American put plus a share, because the cash covers the strike whenever the put is used.
? $S = 100$, $K = 100$, $r = 0$. What must $C - P$ be? || = 0 || Both limits meet.
::fill Your turn
? $S = 40$, $K = 60$. The lowest possible American put price? = 20 || Exercise now.
? With $r = 0$, how much more is an American put worth than a European one? = 0 || No interest to gain from going early.
? $S = 50$, $K = 45$, $r = 10\%$, $T = 1$. The lowest call price? = 9.28 ~0.02 || $50 - 45\e^{-0.1}$.

@@ binomial
goal: Price an option by copying it ;; Find the risk-neutral chance ;; Work a tree back by hand
# Copy the option
A share is 100. Tomorrow it's 120 or 90. A call is struck at 100, so it pays 20 or 0. Interest is zero.
::graph onestep u=120 d=90 r=0 p=0.7 | Hold some shares, borrow some cash, and match the call in both outcomes. Then slide the real chance of an up move and watch the price ignore it.
::steps
120\Delta - B &= 20 || Match the up case: $\Delta$ shares, and $B$ to repay
90\Delta - B &= 0 || Match the down case
30\Delta &= 20 \Rightarrow \Delta = \tfrac23 || Subtract
B &= 60 || From the second line
c &= \tfrac23(100) - 60 = 6.67 || What the copy costs today
::predict The share has a 90% chance of going up. The call is now worth... || About £18 ;; *Still £6.67 || The copy matches in both cases and costs £6.67, whatever the chances. If you believe the 90%, buy the share itself. It's cheap too.
# The shortcut: made-up chances
::steps
\Delta S - \text{borrowing} &= \e^{-r\Delta t}\left[q\,c_u + (1 - q)c_d\right] || Rearrange the copy
q &= \dfrac{\e^{r\Delta t}S - S_d}{S_u - S_d} || The $q$ that makes it work
\text{here} &: \ \dfrac{100 - 90}{30} = \tfrac13 || No probability was used
c &= \tfrac13(20) + \tfrac23(0) = 6.67 || The same price
And with that $q$, the share's own average return is exactly the interest rate. That's why it's called the **risk-neutral** chance.
? $S = 50$, up to 60 or down to 45, $r = 0$. What's $q$? || = 1/3 ~0.001 || $\frac{5}{15}$.
# Many steps
::graph tree n=3 t=ep s=0.3 r=0.08 | Fill in the right-hand edge with payoffs. Then each earlier node is the discounted q-average of the two after it.
::steps Choosing u and d to match a volatility
u &= \e^{\sigma\sqrt{\Delta t}},\ d = \tfrac1u || Up then down comes back, so the tree stays small
q &= \dfrac{\e^{r\Delta t} - d}{u - d} || Risk-neutral chance
V &= \e^{-r\Delta t}\left(qV_u + (1-q)V_d\right) || At every node, right to left
V_{\text{American}} &= \max(\text{exercise now},\ V) || Only this line changes
::ex Two steps by hand || $S = 100$, $u = 1.1$, $d = 0.9$, $r = 0$. A call at 100.
$q = \frac{1 - 0.9}{0.2} = \frac12$. Ends: 121, 99, 81 pay 21, 0, 0. Middle: 10.5 and 0. Today: **5.25**. Deltas: $\frac{10.5 - 0}{110 - 90} = 0.525$ now, then $\frac{21}{22} = 0.95$ or 0. The hedge changes as you go, and that is dynamic hedging.
As the steps shrink, the tree's price converges to Black-Scholes.
::fill Your turn
? $S = 100$, up 125 or down 80, $r = 0$. $q$? = 0.444 ~0.001 || $\frac{20}{45}$.
? A put struck at 100 on that share? = 11.11 ~0.02 || $\frac59 \times 20$.
? Its delta? = -0.444 ~0.001 || $\frac{0 - 20}{45}$.

@@ riskneutral
goal: Say precisely what "risk-neutral" means ;; Price odd payoffs in one line ;; Change the measuring stick
# Two sets of chances
The **real** chances describe the world. The **risk-neutral** ones are the only set that makes every price equal its discounted average. They already contain the reward for risk.
::key The pricing rule
$$V_0 = \e^{-rT}E^Q[\text{payoff}]$$
Under $Q$ every asset grows at $r$ on average: $\dd S = rS\,\dd t + \sigma S\,\dd B$.
::steps Why the drift becomes r
\dd S &= \mu S\dd t + \sigma S\dd B || Real world
\dd B &= \dd\tilde B - \dfrac{\mu - r}{\sigma}\dd t || Tilt the chances so that $\tilde B$ is fair
\dd S &= rS\dd t + \sigma S\dd\tilde B || $\mu$ cancels. The volatility doesn't change
\dfrac{\mu - r}{\sigma} &= \text{Sharpe ratio} || The price of one unit of risk
::predict Two shares have the same volatility. One is expected to grow 20% a year and the other 2%. Which has the dearer call? || The 20% one ;; *Neither || $\mu$ appears nowhere. The higher growth is payment for risk, and the hedger doesn't carry that risk.
# One-line prices
::steps A payoff of ln S
\ln S_T &= \ln S_0 + \left(r - \tfrac12\sigma^2\right)T + \sigma\sqrt T Z || Under $Q$
E^Q[\ln S_T] &= \ln S_0 + \left(r - \tfrac12\sigma^2\right)T || $Z$ averages 0
V_0 &= \e^{-rT}\left(\ln S_0 + \left(r - \tfrac12\sigma^2\right)T\right) || Discount
::steps A payoff of S to a power n
S_T^n &= S_0^n\,\e^{n(r - \sigma^2/2)T + n\sigma\sqrt TZ} || Raise it
E^Q[S_T^n] &= S_0^n\,\e^{n(r - \sigma^2/2)T + n^2\sigma^2T/2} || Lognormal mean
V_0 &= S_0^n\,\e^{(n-1)(r + n\sigma^2/2)T} || Discount and tidy
n = 1 &: \ S_0 || A good check
n = -1 &: \ \tfrac{1}{S_0}\e^{(-2r + \sigma^2)T} || A claim on $\frac1S$
%% (lambda S,r,s,T,n: near(exp(-r*T)*S**n*exp(n*(r-s*s/2)*T+n*n*s*s*T/2), S**n*exp((n-1)*(r+n*s*s/2)*T)))(2.,.05,.3,1.5,-1)
? $S_0 = 10$, $r = 0$, $\sigma = 20\%$, $T = 1$. The price of a claim paying $S_T^2$? || = 104.08 ~0.02 || $100\e^{0.04}$.
# Changing the measuring stick
Prices can be measured in pounds, in bonds or in shares. Any traded asset $N$ with a positive price can be the **numeraire**, and then
$$\frac{V_0}{N_0} = E^N\left[\frac{V_T}{N_T}\right].$$
::ex Asset or nothing || A claim pays one **share** if $S_T > K$. Measure in shares: it pays 1 or 0, so its value is $S_0P^S(S_T > K)$. In the share's measure, the drift of $\ln S$ rises by $\sigma^2$, to $r + \frac12\sigma^2$. That chance is $N(d_1)$. The Black-Scholes formula is one such claim minus $K$ cash-or-nothing claims: two measuring sticks, two chances.
::fill Your turn
? $r = 0$. A claim pays £100 with risk-neutral chance 0.3. Its price? = 30 || Discounting changes nothing.
? $\mu = 12\%$, $r = 4\%$, $\sigma = 20\%$. The market price of risk? = 0.4 || $8/20$.
? $S_0 = 1$, $r = 0$, $\sigma = 30\%$, $T = 1$. The price of $1/S_T$? = 1.094 ~0.001 || $\e^{0.09}$.

@@ blackscholes
goal: Derive the formula from one integral ;; Say what every symbol means ;; Estimate a price in your head
# The assumptions
Constant volatility and interest. No jumps. No costs, taxes or dividends. You can trade any amount at any time, and short too. Each is false, and knowing which one hurts is most of a trader's job.
# The derivation
::steps
c &= \e^{-rT}E^Q[\max(S_T - K, 0)] || Risk-neutral pricing
&= \e^{-rT}E^Q[S_T;\,S_T > K] - K\e^{-rT}P^Q(S_T > K) || Split it where it pays
S_T > K &\iff Z > -d_2,\ \ d_2 = \dfrac{\ln\frac{S_0}{K} + \left(r - \frac12\sigma^2\right)T}{\sigma\sqrt T} || Take logs and solve for $Z$
P^Q(S_T > K) &= P(Z > -d_2) = N(d_2) || Symmetry of the bell
E^Q[S_T;\,Z > -d_2] &= S_0\e^{(r - \sigma^2/2)T}\int_{-d_2}^\infty\e^{\sigma\sqrt Tz}\varphi(z)\dd z || Write the average as an integral
&= S_0\e^{rT}\int_{-d_2}^\infty\varphi(z - \sigma\sqrt T)\dd z || Complete the square
&= S_0\e^{rT}N(d_2 + \sigma\sqrt T) = S_0\e^{rT}N(d_1) || Shift the bell
c &= S_0N(d_1) - K\e^{-rT}N(d_2) || Put them together
::key Black-Scholes
$$d_1 = \frac{\ln\frac{S_0}K + \left(r + \frac12\sigma^2\right)T}{\sigma\sqrt T},\qquad d_2 = d_1 - \sigma\sqrt T$$
$N(d_2)$ is the risk-neutral chance of finishing in the money.
$N(d_1)$ is the delta: the shares you hold in the copy.
Put: $p = K\e^{-rT}N(-d_2) - S_0N(-d_1)$.
::graph option y=price S=100 s=0.25 T=0.5 r=0.04 | The price against the share price. Slide volatility and time: the curve lifts off its payoff.
%% near(bs(100,100,.2,1,.05),10.45,.01)

# In your head
::steps An at-the-money option with r = 0
d_1 &= \tfrac12\sigma\sqrt T,\ d_2 = -\tfrac12\sigma\sqrt T || $\ln1 = 0$
c &= S\left[N(d_1) - N(-d_1)\right] || Because $K = S$
&\approx S \times 2d_1 \times \varphi(0) || The bell is flat near 0
c &\approx 0.4\,S\sigma\sqrt T || Since $\frac{1}{\sqrt{2\pi}} = 0.399$
::ex Quick quote || A 3-month at-the-money option on a £200 share with volatility 25%: $0.4 \times 200 \times 0.25 \times 0.5 = £10$. The exact answer is £9.97.
%% near(bs(200,200,.25,.25),9.97,.01)
::predict Volatility doubles. An at-the-money option's price... || Rises a bit ;; *Roughly doubles ;; Rises four times || It's linear in $\sigma$. And with four times as long to run, it also doubles.
? At the money, $S = 100$, $\sigma = 20\%$, one year, $r = 0$. The price by the shortcut? || = 8 || $0.4 \times 20$. The exact value is 7.97.
# With dividends
A share paying a steady yield $q$ is like having fewer shares at the end. Put $S_0\e^{-qT}$ wherever you see $S_0$. With $q$ as the foreign interest rate, the same formula prices currency options.
::fill Your turn
? $\sigma = 30\%$, $T = 0.25$. $\sigma\sqrt T$? = 0.15 || $0.3 \times 0.5$.
? $d_1 = 0.35$ and $\sigma\sqrt T = 0.15$. $d_2$? = 0.2 || $d_1 - \sigma\sqrt T$.
? $S \to \infty$. The call's delta tends to? = 1 || It becomes the share minus a loan.

@@ bspde
goal: Derive the equation by hedging ;; Read it as "gamma pays for theta" ;; Check any candidate price
# Hedge away the randomness
::steps
\dd V &= \left(V_t + \mu SV_S + \tfrac12\sigma^2S^2V_{SS}\right)\dd t + \sigma SV_S\dd B || Itô's lemma on $V(t, S)$
\Pi &= V - \Delta S || Own the option and short $\Delta$ shares
\dd\Pi &= (\cdots)\dd t + \sigma S(V_S - \Delta)\dd B || Subtract $\Delta\,\dd S$
\Delta &= V_S || Choose this and the randomness is gone
\dd\Pi &= \left(V_t + \tfrac12\sigma^2S^2V_{SS}\right)\dd t || And $\mu$ went with it
\dd\Pi &= r\Pi\,\dd t = r(V - SV_S)\dd t || No risk, so it must earn the interest rate
V_t + rSV_S + \tfrac12\sigma^2S^2V_{SS} &= rV || Set the two equal
::key The Black-Scholes equation
$$\underbrace{V_t}_{\text{theta}} + \underbrace{\tfrac12\sigma^2S^2V_{SS}}_{\text{gamma}} + rSV_S - rV = 0$$
It holds for **every** claim on the share. Only the edge conditions change: a call has $V(T, S) = \max(S - K, 0)$.
::predict Which of these solve the equation? || Only calls and puts ;; *$V = S$, $V = \e^{rt}$, and calls and puts too || The share and cash are claims as well. Check $V = S$: $0 + rS + 0 - rS = 0$.
# Check a candidate
::ex Something odd || Could $V = S^{-2r/\sigma^2}$ be the price of something? Try $V = S^n$, which doesn't depend on time.
::steps
rn S^n + \tfrac12\sigma^2n(n-1)S^n &= rS^n || Substitute
(n - 1)\left(r + \tfrac12\sigma^2n\right) &= 0 || Move everything over and factorise
n = 1 &\text{ or } n = -\dfrac{2r}{\sigma^2} || The share, and one more
::ex Paid when it gets there || A share at 50 pays no dividend. A claim pays £1 the moment it first touches 80, with no expiry. What's it worth?
Holding $\frac1{80}$ of a share gives exactly £1 at that moment, and costs $\frac{50}{80} = £0.625$. In the equation, the answer is $AS + BS^{-2r/\sigma^2}$. It must be 0 at $S = 0$, so $B = 0$, and 1 at 80, so $A = \frac1{80}$. The same answer twice.
? For a claim that pays £10 when a £30 share first touches £40? || = 7.5 || $10 \times \frac{30}{40}$.
# It's the heat equation
With $x = \ln S$, time running backwards and the discounting stripped out, the equation becomes $u_\tau = \frac12\sigma^2u_{xx}$: the spread of heat along a rod. The payoff is the starting temperature and the price is what's left after it has spread.
::graph heat a=0.4 n=12 | A hot spot spreading. Option values smooth out from their payoff in exactly the same way.
::steps The link with averages (Feynman-Kac)
M_t &= \e^{-rt}V(t, S_t) || The discounted price
\dd M &= \e^{-rt}\left(V_t + rSV_S + \tfrac12\sigma^2S^2V_{SS} - rV\right)\dd t + (\cdots)\dd\tilde B || Itô, under the risk-neutral drift
&= (\cdots)\dd\tilde B || The equation says that bracket is 0
V_0 &= \e^{-rT}E^Q[V(T, S_T)] || So it's a martingale, and the two methods agree
::fill Your turn
? $r = 0$, $\sigma = 0.2$, $S = 100$, gamma 0.02. Theta per year? = -4 || $-\frac12 \times 0.04 \times 10000 \times 0.02$.
? $r = 2\%$ and $\sigma = 20\%$. The other power $n$ that solves it? = -1 || $-\frac{0.04}{0.04}$.
? For $V = S$, what's $V_{SS}$? = 0 || A straight line.

@@ greeks
goal: Define the Greeks and sketch each one ;; Derive delta the short way ;; Know how each changes with time
# Five slopes
- **Delta** $\Delta = V_S$: how much the price moves when the share moves £1.
- **Gamma** $\Gamma = V_{SS}$: how much delta moves.
- **Theta** $\Theta = V_t$: what a day costs you.
- **Vega** $V_\sigma$: what one point of volatility is worth.
- **Rho** $V_r$: what one point of interest is worth.
::graph option y=delta S=100 s=0.25 T=0.5 r=0.04 | Delta runs from 0 to 1. Shorten the time and it becomes a step at the strike.
::steps Delta, without the mess
c &= SN(d_1) - K\e^{-rT}N(d_2) || Black-Scholes
S\varphi(d_1) &= K\e^{-rT}\varphi(d_2) || The key identity. Check it by writing out both bells
\dfrac{\partial d_1}{\partial S} &= \dfrac{\partial d_2}{\partial S} = \dfrac{1}{S\sigma\sqrt T} || They differ by a constant
\Delta &= N(d_1) + \left[S\varphi(d_1) - K\e^{-rT}\varphi(d_2)\right]\dfrac{1}{S\sigma\sqrt T} || Product rule
&= N(d_1) || The bracket is zero
\Gamma &= \dfrac{\varphi(d_1)}{S\sigma\sqrt T},\quad \text{vega} = S\varphi(d_1)\sqrt T || Differentiate once more
%% (lambda d1,d2: near(100*st.norm.pdf(d1),95*exp(-.03*.7)*st.norm.pdf(d2),1e-9))((log(100/95)+(.03+.045)*.7)/(.3*sqrt(.7)),(log(100/95)+(.03-.045)*.7)/(.3*sqrt(.7)))
Calls and puts share the same gamma and vega, by parity. A put's delta is $N(d_1) - 1$.
# Gamma and theta
::graph option y=gamma S=100 s=0.25 T=0.1 r=0.04 | Gamma is tallest at the money, and grows sharper as expiry nears.
::predict It's the last hour. The share is right at the strike. What's a short option position like? || Safe, almost over ;; *The most dangerous it ever is || Delta flips between 0 and 1 on tiny moves, so you can't hedge it. Traders call it pin risk.
::graph option y=theta S=100 s=0.25 T=0.5 r=0.04 | Theta is nearly always negative for a buyer, and worst at the money.
**When is theta positive?** A deep in-the-money European put: you're waiting for cash, so each day brings it closer. Also a deep in-the-money call on a share with a big dividend.
# Vega and time
::graph option y=vega S=100 s=0.25 T=0.5 r=0.04 | Vega grows with the square root of time. Long options are about volatility and short ones about movement.
::ex Reading a book || You're long 100 calls with delta 0.6, gamma 0.03 and vega 0.2 each. Short 60 shares and you're delta neutral. If the share jumps £2 your delta becomes $100 \times 0.03 \times 2 = +6$, so you sell 6 more. **Long gamma makes you sell high and buy low.** You pay theta for that.
? How many calls with delta 0.4 hedge a short position of 200 shares? || = 500 || $200/0.4$.
::fill Your turn
? A call's delta is 0.72. The put's with the same strike and date? = -0.28 || Subtract 1.
? Delta 0.5, gamma 0.04. The share rises £3. The new delta? = 0.62 || $0.5 + 0.12$.
? $S = 100$, $T = 0.25$. At-the-money vega per 1 point of volatility, to 2 decimal places? = 0.2 ~0.005 || $100 \times 0.4 \times 0.5 \times 0.01$.

@@ gammapnl
goal: Derive the hedger's daily profit ;; Turn an implied volatility into a daily move ;; Explain what an option trader really bets on
# What's left after hedging
::graph gammapnl i=0.25 m=2.5 T=0.25 | One day of a long, delta-hedged option. The curve is what you earn from the move, minus the day's rent.
::steps
\dd V &\approx \Delta\,\dd S + \tfrac12\Gamma(\dd S)^2 + \Theta\,\dd t || Taylor
\dd V - \Delta\,\dd S &= \tfrac12\Gamma(\dd S)^2 + \Theta\,\dd t || The hedge removes the first term
\Theta &= -\tfrac12\Gamma S^2\sigma_{\text{imp}}^2 || The Black-Scholes equation, with interest left out
\text{profit} &= \tfrac12\Gamma S^2\left[\left(\tfrac{\dd S}{S}\right)^2 - \sigma^2_{\text{imp}}\dd t\right] || Put it in
\text{over time} &= \int\tfrac12\Gamma S^2\left(\sigma^2_{\text{real}} - \sigma^2_{\text{imp}}\right)\dd t || Add up the days
Once you hedge, the direction doesn't matter. **You own actual movement and pay for expected movement.**
::key Rule of 16
A year has about 252 trading days and $\sqrt{252} \approx 16$.
Break-even daily move = implied volatility ÷ 16. So 32% implied means 2% a day.
::predict You're long gamma at 16% implied. Over five days the share moves 0.5%, 0.5%, 0.5%, 0.5% and 3%. Did you make money? || No, four of the five were small ;; *Yes || Squares: $4 \times 0.25 + 9 = 10$ against a rent of $5 \times 1$. One large move pays for many quiet days.
%% 4*.25+9==10
::ex In pounds || $S = 100$, $\Gamma = 0.05$, implied 32%. The share moves 3 today. You earn $\frac12(0.05)(9) = £0.225$ and pay $\frac12(0.05)(100^2)\frac{0.32^2}{252} = £0.102$. Net £0.123 per option.
%% near(.5*.05*9-.5*.05*1e4*.32**2/252,.1234,1e-3)
? $S = 50$, $\Gamma = 0.08$, a move of 2 and rent of £0.10. The day's profit? || = 0.06 || $\frac12 \times 0.08 \times 4 - 0.10$.
# It depends on the path
Two shares can have the same realised volatility and give different profits, because $\Gamma S^2$ is large only near the strike. If the big moves come when you're far away, you collect nothing for them. That's why banks trade **variance swaps**, whose gamma in pounds is the same everywhere.
::steps How often to hedge?
\text{hedging error} &\propto \dfrac{\text{vega} \times \sigma}{\sqrt N} || $N$ hedges over the life
\text{cost} &\propto \sqrt N || More trades, more spread paid
&\Rightarrow \text{hedge on moves, not on the clock} || Most desks use bands: re-hedge when delta drifts too far
::fill Your turn
? Implied volatility 24%. The break-even daily move, in percent? = 1.5 || $24/16$.
? The share moves about 1.25% a day. Its yearly volatility, in percent? = 20 ~0.2 || $\times16$.
? You're **short** gamma 0.1. The share moves £4 and you collect £0.50 of theta. The profit? = -0.3 || $-0.8 + 0.5$.

@@ volsmile
goal: Say what implied volatility is, and isn't ;; Explain the skew of share indices ;; Get the whole distribution from option prices
# The wrong number in the wrong formula
**Implied volatility** is the $\sigma$ that makes Black-Scholes give the market price. A call's price always rises with $\sigma$, so there's exactly one. It's a way of quoting a price.
::graph smile k=-0.3 c=0.6 | Implied volatility by strike. Share indices slope down. Currencies usually smile.
::predict If Black-Scholes were exactly right, this graph would be... || A smile ;; *A flat line ;; A straight slope || One share has one volatility. The curve is the market pricing in what the model leaves out.
# Why does it slope?
- **Fear of crashes.** Investors buy puts for protection and few people like selling them.
- **Leverage.** When a share falls, the company's debt looms larger and the share gets riskier.
- **Jumps and changing volatility.** Both make big moves more likely than the bell curve says.
::steps Uncertain volatility lifts the wings
c &= E\left[c_{BS}(\sigma)\right] || Suppose $\sigma$ is random but independent of the share
\text{at the money} &: \ c_{BS} \text{ is nearly straight in } \sigma || So the average hardly matters
\text{far from it} &: \ c_{BS} \text{ bends up in } \sigma || By Jensen, the average is above the value at the average
&\Rightarrow \text{implied volatility is higher in the wings} || That's a smile
# The market's own distribution
::steps From calls to a density
c(K) &= \e^{-rT}\int_K^\infty(s - K)f(s)\dd s || Risk-neutral pricing with an unknown density
\dfrac{\partial c}{\partial K} &= -\e^{-rT}\int_K^\infty f(s)\dd s = -\e^{-rT}P^Q(S_T > K) || Differentiate under the integral
\dfrac{\partial^2c}{\partial K^2} &= \e^{-rT}f(K) || And again. The density appears
::ex Reading it off quotes || With $r = 0$ and strikes 95, 100 and 105, calls cost 8.0, 5.0 and 2.8. The butterfly costs $8.0 - 10.0 + 2.8 = 0.8$. Its payoff is a triangle with area 25, so the density near 100 is about $\frac{0.8}{25} = 0.032$ per pound.
? If that butterfly cost **less** than zero, how many arbitrages would there be, at least? || = 1 || A density can't be negative. Buy it: you're paid to take a payoff that's never below 0.
::ex The slope matters for a digital || A digital's price is $-\frac{\dd c}{\dd K}$. When $\sigma$ changes with $K$: $-\frac{\partial c}{\partial K} - \text{vega} \times \frac{\dd\sigma}{\dd K}$. A downward slope makes the last part **positive**, so with a skew a digital call is worth more than the flat formula says. Banks have lost real money forgetting that.
::fill Your turn
? $r = 0$. Calls at 99 and 101 cost 6.1 and 5.1. $P^Q(S_T > 100)$, roughly? = 0.5 || $\frac{1.0}{2}$.
? Calls at 90, 100, 110 cost 12, 5, 1. The butterfly's cost? = 3 || $12 - 10 + 1$.
? And the density near 100? = 0.03 || $3/10^2$.

@@ spreads
goal: Build a payoff from calls and puts ;; Read bounds straight off the picture ;; Choose the right shape for a view
# Building blocks
::graph payoff legs=+C90,-C110 | Bull spread: buy the 90 call and sell the 110. You gain if it rises, up to a limit.
::steps What a bull spread must cost
\text{payoff} &\text{ is between } 0 \text{ and } K_2 - K_1 || Look at the picture
0 \le c(K_1) - c(K_2) &\le (K_2 - K_1)\e^{-rT} || So its price is between those too
\text{with } K_2 - K_1 = 1 &: \ \approx \e^{-rT}P^Q(S_T > K) || A narrow spread prices a chance
::graph payoff legs=+C100,+P100 | Straddle: long a call and a put. You win on a big move either way.
::ex A straddle's price || At the money with $r = 0$, call and put each cost about $0.4S\sigma\sqrt T$, so the straddle is $0.8S\sigma\sqrt T$. That's exactly $E|S_T - S|$: the market's average move. A £100 share with a one-month straddle at £6 is expected to move 6%.
::predict Results are due tomorrow and everyone expects a big move. Is buying a straddle a good bet? || Yes, a big move is coming ;; *Only if the move beats what's priced in || The price already contains the expected move, and implied volatility collapses the moment the news is out.
# The butterfly and convexity
::graph payoff legs=+C90,-C100,-C100,+C110 | Butterfly: buy one 90, sell two 100s, buy one 110. It pays if the share stays near the middle.
::steps Why call prices are convex in the strike
\text{payoff} &\ge 0 \text{ everywhere} || Look at the picture
c(K_1) - 2c(K_2) + c(K_3) &\ge 0 || So it can't cost less than 0
c(K_2) &\le \tfrac12\left[c(K_1) + c(K_3)\right] || Equal gaps between strikes
c\left(\lambda K_1 + (1-\lambda)K_3\right) &\le \lambda c(K_1) + (1-\lambda)c(K_3) || The same for any gaps
::ex Find the free money || Calls at 50, 60 and 70 cost £14, £10 and £5. The average of the outer two is £9.50, less than £10. Buy the 50 and the 70 and sell two 60s. You receive £1 now and can never lose at expiry.
? Calls at 80 and 100 cost £22 and £10. The most a 90 call can cost? || = 16 || The average.
# Any shape you like
Every payoff made of straight lines is a mix of calls: read it from left to right, and **each change of slope is that many calls at that strike**.
::ex Read this one || Flat at 0 until 40, slope $+1$ to 50, slope $-1$ to 70, then flat. Changes: $+1$ at 40, $-2$ at 50, $+1$ at 70. It ends at $10 - 20 = -10$. So buy one 40 call, sell two 50s and buy one 70.
::fill Your turn
? Long a 100 call and short a 120 call. The payoff if the share ends at 113? = 13 || Only the first pays.
? A straddle at 80 costs £7. The upper break-even? = 87 || $80 + 7$.
? $r = 0$. A 90/100 call spread costs £6. The implied chance of ending above roughly 95? = 0.6 || $6/10$.

@@ exotics
goal: Price and hedge a digital ;; Price the right to swap two assets ;; Handle a barrier with the mirror
# Digital options
A **digital call** pays £1 if $S_T > K$. Its price is $\e^{-rT}N(d_2)$.
::graph digital e=8 T=0.1 | The step is the digital. The ramp is a call spread that approximates it. Narrow the ramp and watch the delta near the strike explode.
::predict It's a minute before expiry and the share is a penny below the strike. How do you hedge a £1m digital you've sold? || Hold the delta exactly ;; *You can't. Hedge a slightly wider call spread from day one || A penny up you'd need a huge number of shares, and a penny later none. So traders price and book it as a call spread just wide enough to manage.
::steps The hedge
\text{sell £}1\text{m digital at } 100 &\to \text{treat as spread } 98/100 || Wider, and on the safe side
\text{calls needed} &= \dfrac{1{,}000{,}000}{2} = 500{,}000 || The payoff ramps up over £2
\text{spread payoff} &\ge \text{digital payoff} || It's never short of what you owe
? To cover a digital paying £200,000 with a spread £4 wide, how many call spreads? || = 50000 || $200000/4$.
# Swapping one asset for another
::graph margrabe a=0.3 b=0.25 r=0.5 | The value of the right to give up asset 2 and get asset 1. It depends on how the two move **apart**.
::steps The exchange option
\text{payoff} &= \max(X_T - Y_T, 0) || Give up $Y$, get $X$
&= Y_T\max\left(\tfrac{X_T}{Y_T} - 1,\ 0\right) || Measure everything in units of $Y$
R = \tfrac XY &\text{ has no drift in that measure} || It's a traded price in units of $Y$
\sigma_R^2 &= \sigma_X^2 + \sigma_Y^2 - 2\rho\sigma_X\sigma_Y || Volatility of a difference of logs
V &= X_0N(d_1) - Y_0N(d_2),\ \ d_{1,2} = \dfrac{\ln(X_0/Y_0) \pm \frac12\sigma_R^2T}{\sigma_R\sqrt T} || Black-Scholes with strike 1 and **no interest rate**
? $\sigma_X = 30\%$, $\sigma_Y = 40\%$, $\rho = 0$. $\sigma_R$ in percent? || = 50 || $\sqrt{900 + 1600}$.
::predict The two assets become **more** correlated. The right to swap them is worth... || More ;; *Less || They move together, so the gap between them stays small. Options on spreads are short correlation.
# Barriers and paths
**Knock-in + knock-out = ordinary option.** One of the two is always alive.
::ex A one-touch || With no drift, a claim paying £1 if the share **ever** touches $H$ before $T$ costs about twice the digital paying £1 if it **ends** beyond $H$. That's the mirror principle from chapter 5.
**Asian** options pay on the average price. The average is less volatile (about $\frac{\sigma}{\sqrt3}$), so they're cheaper and harder to manipulate. **Lookbacks** pay on the best price so far, so they're dear, roughly twice an at-the-money option.
::fill Your turn
? A knock-out call costs £3 and the ordinary call £8. The knock-in? = 5 || They add up.
? $r = 0$ and $d_2 = 0$. A digital paying £100 costs? = 50 || $N(0) = \frac12$.
? Volatility 30%. Roughly what volatility, in percent, for the average price over the period? = 17.3 ~0.1 || $30/\sqrt3$.

@@ portfolio
goal: Find the least risky mix of two assets ;; Build the best mix with a risk-free asset ;; See what the optimiser gets wrong
# Two assets
::graph frontier r=0.3 w=0.5 a=0.12 b=0.25 | Every mix of two assets. Lower the correlation and the curve bends to the left: less risk for the same return.
::steps The least risky mix
V(w) &= w^2\sigma_1^2 + (1-w)^2\sigma_2^2 + 2w(1-w)\rho\sigma_1\sigma_2 || Weight $w$ in asset 1
V'(w) = 0 &\Rightarrow w^* = \dfrac{\sigma_2^2 - \rho\sigma_1\sigma_2}{\sigma_1^2 + \sigma_2^2 - 2\rho\sigma_1\sigma_2} || Differentiate and collect
\rho = 0 &: \ w^* = \dfrac{\sigma_2^2}{\sigma_1^2 + \sigma_2^2} || Weight by one over variance
\rho = -1 &: \ w^* = \dfrac{\sigma_2}{\sigma_1 + \sigma_2},\ V = 0 || A perfect hedge
::ex Numbers || $\sigma_1 = 10\%$, $\sigma_2 = 20\%$, $\rho = 0.2$. $w^* = \frac{0.04 - 0.004}{0.05 - 0.008} = 0.857$. The volatility is 9.56%, **less than either asset**.
%% (lambda w: near(sqrt(w*w*.01+(1-w)**2*.04+2*w*(1-w)*.004),.0956,1e-4))(.036/.042)
::predict $\sigma_1 = 10\%$, $\sigma_2 = 20\%$ and $\rho = 0.7$. What's the least risky mix? || 80% in asset 1 ;; *More than 100% in asset 1, and short asset 2 || $\rho > \frac{\sigma_1}{\sigma_2}$ makes the top line $0.04 - 0.014$ bigger than the bottom, $0.05 - 0.028$. Asset 2 becomes a hedge.
# Many assets
::steps The least risky mix, any number of assets
\min\ \tfrac12w^\top\Sigma w &\ \text{ with } \mathbf 1^\top w = 1 || Fully invested
\Sigma w &= \lambda\mathbf 1 || Lagrange
w &= \dfrac{\Sigma^{-1}\mathbf 1}{\mathbf 1^\top\Sigma^{-1}\mathbf 1} || Solve, then scale to add to 1
\text{best Sharpe} &: \ w \propto \Sigma^{-1}(\mu - r\mathbf 1) || The same with excess returns on the right
Add cash and every sensible investor holds the **same** risky mix, with more or less cash. The straight line from cash through that mix is the best on offer.
? Two uncorrelated assets with excess returns 4% and 6% and volatilities 10% and 20%. In the best mix, what's the weight of the first? || = 0.727 ~0.002 || $\frac{4}{1} : \frac{6}{4}$, so $\frac{4}{5.5}$.
# Risk and reward in one number
::steps Combining independent strategies
\text{Sharpe} &= \dfrac{\mu - r}{\sigma} || Reward per unit of risk
S^2 &= S_1^2 + S_2^2 + \cdots || Best mix of uncorrelated strategies
n \text{ strategies of Sharpe } 0.5 &: \ 0.5\sqrt n || 16 of them give a Sharpe of 2
\text{beta} &= \dfrac{\Cov(R_i, R_m)}{\Var(R_m)} || The best-hedge ratio again
# The catch
The inverse of $\Sigma$ blows up small errors: two nearly identical shares get a huge long and a huge short. In practice people shrink the estimates, limit the weights, or simply spread the money evenly, which is surprisingly hard to beat.
::fill Your turn
? Volatilities 10% and 30%, uncorrelated. The least-risk weight of the first? = 0.9 || $\frac{9}{10}$.
? Two uncorrelated strategies with Sharpe 0.6 and 0.8. The best together? = 1 || $\sqrt{0.36 + 0.64}$.
? Covariance with the market 0.03, market variance 0.04. Beta? = 0.75 || Divide.

@@ var
goal: Compute VaR three ways ;; Show why VaR can punish diversifying ;; Use expected shortfall
# The loss you'll rarely beat
::graph tail c=0.95 v=4 | A spread of daily results. VaR is the edge of the worst 5%. Expected shortfall is the average inside it.
::key Value at risk
The 95% one-day VaR is the loss you'd expect to exceed on only 1 day in 20.
For a normal: $\text{VaR} = z\sigma V - \mu V$, with $z = 1.645$ at 95% and $2.326$ at 99%.
::ex Quick VaR || A £10m book has a daily volatility of 1.2%. The 99% one-day VaR is $2.326 \times 0.012 \times 10 = £279{,}000$. For 10 days, multiply by $\sqrt{10}$: £883,000, **if** days are independent.
%% near(2.326*.012*1e7,279120,1) and near(279120*sqrt(10),882655,50)
::steps Combining books
\text{VaR}_{A+B} &= \sqrt{\text{VaR}_A^2 + \text{VaR}_B^2 + 2\rho\,\text{VaR}_A\text{VaR}_B} || Normal case: they combine like volatilities
3 \text{ and } 4,\ \rho = 0 &: \ 5 || Less than 7
? VaRs of £6m and £8m, correlation 1. Combined, in £m? || = 14 || They just add.
# Three ways to get it
- **Formula:** assume a normal. Fast, but blind to fat tails and options.
- **History:** replay the last 500 days on today's book. No shape assumed, but only what has happened can happen.
- **Simulation:** invent thousands of scenarios. Handles anything, and is only as good as the scenarios.
# Two flaws
::ex It doesn't see the size of the tail || Book A loses £10m on 1% of days, book B loses £1bn on 1% of days. With 95% confidence both have a VaR of zero.
::ex It can punish diversifying || Two independent bonds each default with chance 4% and lose £100. Each alone has a 95% VaR of 0. Hold half of each and the chance of at least one default is $1 - 0.96^2 = 7.8\%$, so the VaR is £50. Spreading the risk made the number worse.
%% near(1-.96**2,.0784)
::predict Which rule of a sensible risk measure does that break? || Bigger positions have more risk ;; *Risk of a sum is at most the sum of risks || It's called subadditivity. Expected shortfall always obeys it, which is why bank rules moved from VaR to expected shortfall.
# Expected shortfall
::steps For a normal
\text{ES}_c &= E[\text{loss} \mid \text{loss} > \text{VaR}] || The average of the worst $1 - c$
&= \sigma\,\dfrac{\varphi(z)}{1 - c} || Integrate $z\varphi(z)$ over the tail
c = 97.5\% &: \ \dfrac{0.0584}{0.025} = 2.34\sigma || Nearly the same as a 99% VaR of $2.33\sigma$
%% near(st.norm.pdf(st.norm.ppf(.975))/.025,2.338,1e-3)
With fat tails the ratio of ES to VaR grows, and that gap is itself a warning light.
::fill Your turn
? A £2m book with 1% daily volatility. The 95% one-day VaR in £? = 32900 ~50 || $1.645 \times 20000$.
? Over 250 days, how many breaches of a good 99% VaR do you expect? = 2.5 || 1%.
? The worst five of 100 scenarios lose 4, 5, 6, 9 and 16. The 95% expected shortfall? = 8 || $40/5$.

@@ bonds
goal: Move between price and yield ;; Use duration, DV01 and convexity ;; Copy a floating-rate note
# Price and yield
::steps
P &= \sum\dfrac{C}{(1+y)^t} + \dfrac{F}{(1+y)^n} || Every payment, discounted
\text{if } C/F = y &: \ P = F || A bond paying the going rate trades at par
y \uparrow &\Rightarrow P \downarrow || Bigger discounts
::graph bond c=4 n=20 y=0.04 d=0.02 | The curve is the true price. The straight line is the duration guess. Convexity adds the bend.
::steps Duration and convexity
\dfrac{\dd P}{\dd y} &= -\sum t\,C_t\,\e^{-yt} || Continuous yield, differentiated term by term
D &= -\dfrac1P\dfrac{\dd P}{\dd y} = \sum t\,\dfrac{C_t\e^{-yt}}{P} || So duration is the **average time** you wait for your money
\dfrac{\Delta P}{P} &\approx -D\,\Delta y + \tfrac12\text{Conv}\,(\Delta y)^2 || Taylor to second order
\text{DV01} &= D \times P \times 0.0001 || Pounds per basis point
::ex A quick estimate || A bond with duration 8 and convexity 90. Yields rise 1%: $-8\% + \frac12(90)(0.0001) = -8\% + 0.45\% = -7.55\%$. If they fall 1%: $+8.45\%$. **Convexity helps you both ways.**
::predict Which has the longest duration? || A 10-year bond paying 8% ;; A 10-year bond paying 2% ;; *A 10-year bond paying nothing until the end || All its money comes at year 10, so its duration is exactly 10. Coupons bring the average forward.
? A zero-coupon bond has 7 years to run. Its duration with a continuous yield? || = 7 || One payment.
# Hedging
::ex Two bonds || You own £10m of a bond with duration 9. Hedge with a bond of duration 4.5: sell £20m. Now small parallel moves cancel. But you've sold the convexity of the big position and are exposed if short and long yields move differently.
? Own £5m with duration 6 and hedge with duration 10. How many £m do you sell? || = 3 || $30/10$.
# Floating and inverse floating
::steps A floater is worth par
\text{at each reset} &: \ \text{it pays the going rate} || A bond paying the going rate is worth 100
D_{\text{floater}} &\approx \text{time to next reset} || Almost no interest-rate risk
::steps An inverse floater paying 10% − rate
\text{inverse} + \text{floater} &= \text{two fixed bonds paying } 5\% || Add the coupons: $10\% - r + r$ on a total face of 200
\text{inverse} &= 2 \times \text{fixed}_{5\%} - \text{floater} || So this is the copy
D_{\text{inv}} &\approx \dfrac{2P_{\text{fixed}}D_{\text{fixed}}}{P_{\text{inv}}} || The floater has almost none, so the inverse gets it all, twice
? The fixed bonds are at par with duration 4. The inverse floater's duration, roughly? || = 8 || $\frac{2 \times 100 \times 4}{100}$. Orange County, in California, lost 1.6 billion dollars in 1994 on positions like this.
::fill Your turn
? Price £95m, duration 6. DV01 in £? = 57000 || $6 \times 95\text{m} \times 0.0001$.
? One year, 5% coupon, face 100, yield 5%. The price? = 100 || Coupon equals yield.
? Duration 5, yields fall 0.4%. The rough gain in percent? = 2 || $5 \times 0.4$.

@@ forwards
goal: Price a forward by carrying the asset ;; Explain futures against forwards ;; Work out what an old contract is worth
# Carry it yourself
A **forward** fixes today the price for a trade later. No money changes hands now.
::graph carry r=0.05 q=0.02 T=1 m=106 | The fair forward against time. If the market is off the line, there's a trade.
::steps The only fair price
\text{borrow } S,&\ \text{buy the asset, hold it to } T || Costs nothing now
\text{you owe } S\e^{rT}&\ \text{and own the asset} || At delivery
F &= S\e^{rT} || Any other price is free money for someone
\text{income } q &: \ F = S\e^{(r - q)T} || Dividends reduce the cost of holding
\text{storage } u &: \ F = S\e^{(r + u)T} || Storage raises it
::ex Free money || Gold is 2,000, interest is 5% and the one-year forward trades at 2,150. Fair value is $2000\e^{0.05} = 2102.54$. Borrow 2,000, buy gold and sell it forward. In a year deliver, collect 2,150 and repay 2,102.54. You keep 47.46.
%% near(2000*exp(.05),2102.54,.01)
::predict The forward price of a share is above today's price. Does the market expect it to rise? || Yes ;; *That doesn't tell you || It's just the interest cost of carrying it. A forward is a copy, not a forecast.
# Currencies
$F = X\e^{(r_d - r_f)T}$, where $r_d$ is the rate of the currency you're paying in. The higher-interest currency is always cheaper forward. If it weren't, everyone would borrow the low one, lend the high one and lock in the profit.
? A pound costs 1.25 dollars, dollar rate 5%, pound rate 3%, one year. The forward? || = 1.2753 ~0.0005 || $1.25\e^{0.02}$.
# An old contract
::steps
\text{you agreed to buy at } K &,\ \text{the forward is now } F || Time $T$ left
\text{sell a new forward at } F &\Rightarrow \text{lock in } F - K \text{ at } T || The asset passes straight through
V &= (F - K)\e^{-rT} = S - K\e^{-rT} || Discount. It's also $c - p$ from parity
# Futures settle every day
A future is a forward on an exchange, with gains and losses paid **daily**. If interest rates never change, the two prices are equal. If they move, it depends on the correlation.
::steps
\text{asset and rates rise together} &: \ \text{you get paid when rates are high} || Reinvest the gains at a good rate
&\ \ \text{you pay when rates are low} || Borrow for the losses cheaply
&\Rightarrow \text{futures price} > \text{forward price} || A future is nicer to be long, so it costs more
\text{they move oppositely} &\Rightarrow \text{futures} < \text{forward} || For example, futures on bonds
::fill Your turn
? $S = 80$, $r = 6\%$, dividend yield 2%, half a year. $F$? = 81.62 ~0.02 || $80\e^{0.02}$.
? You agreed to buy at 95. The one-year forward is now 105, and $r = 0$. The value? = 10 || $F - K$.
? Spot 50, two-year forward 55. The implied yearly carry, in percent? = 4.77 ~0.02 || $\frac12\ln1.1$.

@@ ratemodels
goal: Read a mean-reverting model at a glance ;; Solve Vasicek ;; Compare four famous models
need: Itô isometry || $\Var\left(\int g(t)\dd B\right) = \int g(t)^2\dd t$.
# Rates get pulled back
A share can go anywhere. Interest rates of 80% don't last. So a rate model needs a pull towards some level.
::graph rates m=vas a=0.8 s=0.015 r=0.06 | Ten years of simulated rates. Raise the pull and the paths hug the dashed level. Switch to plain Brownian motion and they wander off.
::key Vasicek
$\dd r = a(b - r)\dd t + \sigma\,\dd B$
$b$ is the level it's pulled to, $a$ is how hard, and $\sigma$ is the noise. A gap halves in $\dfrac{\ln2}{a}$ years.
::steps Solve it
\dd\left(\e^{at}r\right) &= a\e^{at}r\,\dd t + \e^{at}\dd r || Product rule. $\e^{at}$ is the integrating factor
&= ab\,\e^{at}\dd t + \sigma\e^{at}\dd B || The $r$ terms cancel
r_t &= r_0\e^{-at} + b\left(1 - \e^{-at}\right) + \sigma\int_0^t\e^{-a(t-s)}\dd B_s || Integrate and divide by $\e^{at}$
E[r_t] &= b + (r_0 - b)\e^{-at} || The gap dies away
\Var(r_t) &= \sigma^2\int_0^t\e^{-2a(t-s)}\dd s = \dfrac{\sigma^2}{2a}\left(1 - \e^{-2at}\right) || Itô isometry
&\to \dfrac{\sigma^2}{2a} || The spread settles, unlike Brownian motion's
? $r_0 = 2\%$, $b = 5\%$, $a = 0.5$. The expected rate in 2 years, in percent? || = 3.90 ~0.01 || $5 - 3\e^{-1}$.
::predict What's the most criticised flaw of Vasicek? || It can't be solved ;; It has too much pull ;; *The rate can go negative || It's a normal, so any value is possible. Then in the 2010s several countries had negative rates, and the flaw became a feature.
# Four models
- **Vasicek:** $\dd r = a(b - r)\dd t + \sigma\dd B$. Simple formulas, and can go negative.
- **CIR:** $\dd r = a(b - r)\dd t + \sigma\sqrt r\,\dd B$. The noise fades near zero. It never goes negative, and never touches 0 if $2ab \ge \sigma^2$.
- **Ho-Lee:** $\dd r = \theta(t)\dd t + \sigma\dd B$. $\theta(t)$ is chosen to match today's bond prices exactly, but there's no pull.
- **Hull-White:** $\dd r = (\theta(t) - ar)\dd t + \sigma\dd B$. Vasicek with a moving target: pull **and** a perfect fit to today's prices.
::graph rates m=cir a=0.8 s=0.015 r=0.02 | CIR. The paths calm down as they near zero.
**Equilibrium** models (the first two) say what today's bond prices ought to be. **No-arbitrage** models (the last two) take them as given and price options on top. A trading desk needs the second kind: a model that misprices the bond can't hedge the option on it.
# From a short rate to a bond
$P(0, T) = E^Q\left[\e^{-\int_0^Tr\,\dd t}\right]$. By Jensen this is **more** than $\e^{-\int E[r]\dd t}$, so uncertainty about rates makes long bonds dearer. That's convexity again.
::fill Your turn
? $a = 0.35$. The half-life of a gap, in years? = 1.98 ~0.01 || $0.693/0.35$.
? $\sigma = 1\%$, $a = 0.5$. The long-run standard deviation of the rate, in percent? = 1 || $\frac{\sigma}{\sqrt{2a}}$.
? CIR with $a = 0.4$, $b = 0.05$. The largest $\sigma$ that keeps it off zero? = 0.2 || $\sqrt{2ab}$.
`);
