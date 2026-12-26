/* Chapter 5: stochastic processes and stochastic calculus. */
addDeep(String.raw`
@@ markov
goal: Draw a chain and write its matrix ;; Solve for hitting chances and waiting times ;; Find how long a pattern takes to appear
# Only today matters
A **Markov chain** moves between states. Where it goes next depends on where it is now, not on how it got there.
::graph chain c=weather n=0 | Three market moods. Arrows carry the chances of tomorrow's state. Press Play and watch the bars settle.
::key Transition matrix
$P_{ij}$ is the chance of moving from state $i$ to state $j$. Each row adds to 1.
$P^n$ holds the chances after $n$ steps.
::steps Two days ahead
P(\text{Calm} \to \text{Wild in 2}) &= \sum_kP_{Ck}P_{kW} || Add over tomorrow's state
&= 0.8(0.05) + 0.15(0.2) + 0.05(0.5) || Row for Calm times column for Wild
&= 0.095 || That's one entry of $P^2$
%% near((np.linalg.matrix_power(np.array([[.8,.15,.05],[.3,.5,.2],[.1,.4,.5]]),2))[0,2],.095)

# First-step analysis
Every "what's the chance" or "how long" question has the same method: **take one step, then you're facing the same question from a new state**.
::key The two equations
Chance of ending in $A$: $\ a_i = \sum_jP_{ij}a_j$, with $a = 1$ in $A$ and 0 in the other end states.
Average steps to finish: $\ t_i = 1 + \sum_jP_{ij}t_j$, with $t = 0$ in the end states.
::ex How long for two heads in a row? || Flip a fair coin until HH appears. How many flips on average?
::graph chain c=hh n=0 | The states are how much of the pattern you've got: nothing, H, or HH.
::steps
t_0 &= 1 + \tfrac12t_H + \tfrac12t_0 || A tail leaves you with nothing
t_H &= 1 + \tfrac12(0) + \tfrac12t_0 || A tail throws you back
t_0 &= 2 + t_H || From the first line
t_0 &= 2 + 1 + \tfrac12t_0 || Put in the second
t_0 &= 6 || And $t_H = 4$
::predict How long until **HT**, on average? || Also 6 ;; *4 ;; 8 || After the first H, another H doesn't hurt: you still have an H. So you wait 2 for an H, then 2 for a T.
::graph chain c=ht n=0 | The same picture for HT. From H, a head keeps you at H instead of sending you back.
? Three heads in a row, on average? || = 14 || $t_n = 2t_{n-1} + 2$ gives 2, 6, 14.
# Patterns racing each other
::ex HHT against THH || Two players watch the same coin. One wins if HHT comes first, the other if THH does. Is it fair?
HHT comes first only if the first two flips are HH. If a tail ever shows up before that, THH is bound to complete before HHT, because any HH after a tail **is** THH. So HHT wins only $\frac14$ of the time.
Stranger still: with patterns of three, for **every** choice your opponent makes there's a reply that beats it. There's no best pattern, just as in rock, paper, scissors.
# States that aren't obvious
::ex Coloured balls || Four balls have four different colours. You pick two at random, in order, and repaint the second with the first's colour. How many steps until they're all the same?
Follow **one** colour with count $i$. It goes up or down with equal chance, so it's a fair walk, and each colour wins with chance $\frac i4$. With some work, or a short program, the average is $(n-1)^2 = 9$ steps.
%% near(np.linalg.solve(np.array([[12, -12, 0, 0], [0, 6, -2, -4], [0, 0, 8, -8], [0, 0, -3, 6]])/12,np.ones(4))[0],9,1e-9)
::fill Your turn
? A frog on a line jumps right with chance 0.7 and stays with 0.3. The average jumps to move 7 places? = 10 || $7/0.7$.
? $t = 1 + 0.6t$. What's $t$? = 2.5 || $1/0.4$.
? Rolls until two sixes in a row, on average? = 42 || $6 + 36$.

@@ stationary
goal: Find the long-run share of time in each state ;; Use balance to avoid algebra ;; Know when a chain settles
# The mix that doesn't change
::graph chain c=weather n=10 | After enough steps the bars stop moving, wherever you started.
::key Stationary distribution
$\pi P = \pi$ with $\sum\pi_i = 1$. If today's chances are $\pi$, so are tomorrow's.
$\pi_i$ is also the long-run share of time in $i$, and $\dfrac1{\pi_i}$ is the average time between visits.
::ex Two states || A borrower is Good or Bad. Good turns Bad with chance 0.05 a month and Bad turns Good with 0.20.
::steps
\pi_G \times 0.05 &= \pi_B \times 0.20 || In the long run, flow out equals flow in
\pi_G &= 4\pi_B || Divide
\pi_G + \pi_B &= 1 || It's a distribution
\pi_G &= 0.8,\ \pi_B = 0.2 || Solve
? On average how many months pass between one Bad month and the next? || = 5 || $1/0.2$. That includes Bad months next to each other.
# Three states by hand
::steps The weather chain in the figure
\pi_C &= 0.8\pi_C + 0.3\pi_M + 0.1\pi_W || Column for Calm
\pi_W &= 0.05\pi_C + 0.2\pi_M + 0.5\pi_W || Column for Wild
2\pi_C &= 3\pi_M + \pi_W || Tidy the first (times 10)
10\pi_W &= \pi_C + 4\pi_M || Tidy the second (times 20)
19\pi_C &= 34\pi_M || Put the second in the first
\pi &\approx (0.531,\ 0.297,\ 0.172) || Scale so they add to 1
%% (lambda v: near(v[0],.5313,1e-3) and near(v[1],.2969,1e-3) and near(v[2],.1719,1e-3))(np.linalg.matrix_power(np.array([[.8,.15,.05],[.3,.5,.2],[.1,.4,.5]]),200)[0])

# Balance on a graph
If you walk at random on a network, choosing each road from a junction equally, then $\pi_i$ is **proportional to the number of roads at $i$**. No equations needed.
::steps Why
\pi_i &= \dfrac{d_i}{2E} || Guess: $d_i$ roads at $i$ and $E$ roads in total
\pi_i \times \dfrac{1}{d_i} &= \dfrac{1}{2E} || Flow along any road, one way
&= \pi_j \times \dfrac{1}{d_j} || It's the same coming back, so everything balances
::ex A king's return || A lone king moves at random on an empty chessboard. Starting in a corner, how many moves until it's back, on average?
Corners have 3 moves (4 squares), edges 5 (24 squares) and the middle 8 (36 squares). Total $12 + 120 + 288 = 420$. So $\pi = \frac{3}{420}$ and the answer is **140**.
%% (4*3+24*5+36*8)/3==140
# When it doesn't settle
- **Periodic:** a walk that must alternate odd and even places never settles, though the long-run shares still exist.
- **Not connected:** if you can't reach every state from every other, the answer depends on where you start.
- **Absorbing:** a default state holds you for good, so in the end all the weight is there.
::fill Your turn
? $P(A \to B) = 0.3$, $P(B \to A) = 0.1$. $\pi_A$? = 0.25 || $0.3\pi_A = 0.1\pi_B$.
? A random walk on a triangle with a tail (roads AB, BC, CA, AD). $\pi_A$? = 0.375 || A has 3 of the 8 road ends.
? The average return time for D in that graph? = 8 || $\pi_D = \frac18$.

@@ walks
goal: Get the chance and the time to hit a wall ;; Use $S_n$ and $S_n^2 - n$ ;; See why distance grows like a square root
# Up one, down one
A **random walk** adds $+1$ or $-1$ each step. $S_n = X_1 + \cdots + X_n$.
::steps Mean and spread
E[S_n] &= 0 || Each step averages 0
\Var(X_i) &= 1 || It's always 1 away from 0
\Var(S_n) &= n || Independent steps add
\text{typical distance} &\approx \sqrt n || Four times the time, twice the distance
# Two walls
::graph walks u=6 l=3 p=0.5 | Walks that stop at the top wall or the bottom one. The nearer wall is hit more often, in exact proportion.
::steps The chance of the top first, starting at 0
a &= \text{upper wall},\ -b = \text{lower wall} || Both are hit eventually
0 = E[S_T] &= a\,p - b(1 - p) || A fair game stays fair, even when you stop
p &= \dfrac{b}{a + b} || Solve
::steps How long it takes
E[S_n^2 - n] &= 0 || The spread grows by exactly 1 a step
E[T] &= E[S_T^2] || So it holds at the stopping time too
&= a^2 \cdot \dfrac{b}{a+b} + b^2 \cdot \dfrac{a}{a+b} || Two possible endings
&= \dfrac{ab(a + b)}{a + b} = ab || Beautifully simple
::ex Off the bridge || Someone is 3 metres from the left end of a 20-metre bridge and takes random 1-metre steps. The chance of leaving on the right is $\frac{3}{20}$, and the average time to leave is $3 \times 17 = 51$ steps.
::predict With walls 10 away on both sides, the average time is 100 steps. Move both to 20 away. The time is now... || 200 ;; *400 ;; 1000 || $ab = 20 \times 20$. Time grows like distance squared.
? Walls at $+5$ and $-10$. The chance of $+5$ first? || = 2/3 ~0.002 || $\frac{10}{15}$.
# One wall only
Take the bottom wall away. The walk still hits $+1$ with certainty, but $E[T] = ab$ with $b \to \infty$ is **infinite**. You're sure to get there, and the average wait is endless. That's why "I'll stop when I'm £1 ahead" sounds foolproof and isn't: it needs unlimited money and time.
# With a drift
If $P(+1) = p \ne \frac12$, use the ruin formula from the last chapter, or this shortcut: $\left(\frac qp\right)^{S_n}$ is a fair game.
::steps Why that's fair
E\left[\left(\tfrac qp\right)^{X}\right] &= p \cdot \tfrac qp + q \cdot \tfrac pq || One step up or one down
&= q + p = 1 || So the average never changes
::ex A small edge || You win each £1 bet with chance 0.52, start with £10 and play forever. What's the chance you ever go broke? $\left(\frac{0.48}{0.52}\right)^{10} = 0.449$. An edge of 4 pence in the pound and you still go bust 45% of the time with only 10 bets of capital.
%% near((.48/.52)**10,.449,1e-3)
::fill Your turn
? 400 fair steps. A typical distance? = 20 || $\sqrt{400}$.
? Fair walk, walls at $+8$ and $-2$. The average time? = 16 || $ab$.
? $p = 0.6$. The chance of ever reaching $-3$? = 0.296 ~0.001 || $\left(\frac23\right)^3$.

@@ martingales
goal: Test whether a process is a fair game ;; Build a martingale to order ;; Use a betting crowd to time a pattern
# A fair game
::key Martingale
$M_n$ is a **martingale** if, given everything up to now,
$$E[M_{n+1} \mid \text{now}] = M_n$$
Your best guess for tomorrow is today's value. It follows that $E[M_n] = M_0$ for every $n$.
It doesn't say the steps are independent, or equal in size, or that you'll stay near where you are.
::steps Three you should know, for a fair walk
S_n &: \ E[S_{n+1} \mid \text{now}] = S_n + 0 || Fair steps
S_n^2 - n &: \ E[S_{n+1}^2 \mid \text{now}] = S_n^2 + 2S_n(0) + 1 || Expand $(S_n + X)^2$. It grows by 1, so take off $n$
\dfrac{\e^{\theta S_n}}{(\cosh\theta)^n} &: \ E[\e^{\theta X}] = \tfrac12(\e^\theta + \e^{-\theta}) = \cosh\theta || Divide by the average growth
::predict Is $S_n^3$ a martingale for a fair walk? || Yes, by symmetry ;; *No || $E[(S+X)^3] = S^3 + 3S^2(0) + 3S(1) + 0 = S^3 + 3S$. It drifts away from zero. $S_n^3 - 3nS_n$ is one.
%% all(sum(((s+x)**3-3*(n+1)*(s+x))for x in (1,-1))/2==s**3-3*n*s for s in range(-4,5) for n in range(5))

# Why finance cares
A fair price is a martingale. If you **knew** the expected price tomorrow was higher than today (after interest), you'd buy now, and buying would push it up until it wasn't. The whole of option pricing is the search for the set of probabilities that makes discounted prices martingales.
# You can't beat a fair game by choosing bets
::steps
W_{n+1} &= W_n + H_n(M_{n+1} - M_n) || $H_n$ is your stake, chosen using only the past
E[W_{n+1} \mid \text{now}] &= W_n + H_n \times 0 || You know $H_n$ already, so it comes outside
&= W_n || Your wealth is a martingale too, whatever your system
? You play 50 fair bets and double your stake after each loss. What's your expected profit? || = 0 || Any system. Zero.
# A crowd of gamblers
::ex How long until HTH? || Before each flip a new gambler arrives with £1 and bets it, at fair odds, on H. If they win they put all £2 on T, then all £4 on H. When HTH appears, everyone stops.
::steps
\text{total paid in} &= T || £1 from each arrival, one a flip
\text{the lucky one} &: \ £8 || They called H, T, H
\text{the last arrival} &: \ £2 || Their first bet, on H, just won
\text{the one between} &: \ £0 || They bet on H and it was a T
E[T] &= 8 + 2 = 10 || Fair game, so average paid in equals average paid out
::key Pattern rule for a fair coin
Add $2^k$ for every length $k$ where the **first** $k$ letters of the pattern equal its **last** $k$.
HHH: $2 + 4 + 8 = 14$. HTH: $2 + 8 = 10$. HHT: just $8$.
%% (lambda f: f('HHH')==14 and f('HTH')==10 and f('HHT')==8)(lambda s:sum(2**k for k in range(1,len(s)+1) if s[:k]==s[-k:]))
::fill Your turn
? Average flips to see HTHT? = 20 || Lengths 2 and 4 match: $4 + 16$.
? Average flips to see HHHHH? = 62 || $2 + 4 + 8 + 16 + 32$.
? A die: average rolls until 6, 6, 6? = 258 || $6 + 36 + 216$.

@@ reflection
goal: Count paths that touch a level ;; Solve ballot problems ;; Find the law of the highest point
# The mirror
Count the walks that touch a level $m$ and end below it. It looks hard, because they can touch at any time.
::graph reflect m=4 | Once the walk first touches the level, flip everything after it. The mirrored walk ends as far above as the original ended below.
::steps The reflection principle
\text{touches } m,&\ \text{ends at } m - k || Take any such path
&\leftrightarrow \text{ends at } m + k || Flip the part after the first touch. Each one has exactly one partner
\#(\text{touch, end at } m - k) &= \#(\text{end at } m + k) || And the right side is a single binomial
::ex Ten steps || A 10-step walk ends at 0. In how many of these does it reach $+2$ or more on the way?
Reflect: ending at 0 is 2 below the level, so its partner ends at $+4$. That needs 7 ups and 3 downs: $\binom{10}3 = 120$. There are $\binom{10}5 = 252$ walks ending at 0, so the chance is 47.6%.
%% sum(1 for c in itertools.combinations(range(10),5) if max(itertools.accumulate(1 if i in c else -1 for i in range(10)))>=2)==120

# Change for a tenner
::ex The queue || 6 people hold a £5 note and 6 hold a £10 note. Each buys a £5 ticket, in random order, and the till starts empty. What's the chance nobody has to wait for change?
Let a £5 be $+1$ and a £10 be $-1$. Trouble means touching $-1$.
::steps
\text{all orders} &= \binom{12}{6} = 924 || Choose places for the £5 notes
\text{bad orders} &= \binom{12}{5} = 792 || Reflect in $-1$: they'd end at $-2$, with 5 ups and 7 downs
\text{good} &= 132 || Subtract
P &= \dfrac{132}{924} = \dfrac17 || In general $\frac{1}{n+1}$. These counts are the Catalan numbers
%% C(12,6)-C(12,5)==132 and F(132,924)==F(1,7)

::predict In an election, A gets 60 votes and B gets 40, counted in random order. What's the chance A is strictly ahead all the way? || 60% ;; 40% ;; *20% || The ballot theorem: $\frac{a - b}{a + b}$.
# The highest point
::steps For a symmetric walk or Brownian motion
P(\max \ge m) &= P(\text{end} \ge m) + P(\text{touch, end} < m) || Two cases
&= P(\text{end} \ge m) + P(\text{end} > m) || Reflect the second
&= 2P(B_T \ge m) || No difference between ≥ and > in continuous time
::ex Touching a barrier || A share has daily moves of 1% with no drift. What's the chance it's up 10% **at some point** in the next 100 days? $2P(Z \ge \frac{10}{10}) = 2 \times 0.159 = 32\%$, twice the chance of being there at the end.
%% near(2*(1-N(1)),.3173,1e-4)
::fill Your turn
? 3 fives and 3 tens in the queue. The chance of no trouble? = 0.25 || $\frac1{n+1}$.
? A 70, B 30. The chance A leads throughout? = 0.4 || $\frac{40}{100}$.
? $P(\max_{t \le 4}B_t \ge 4)$? = 0.0455 ~0.0005 || $2P(Z \ge 2)$.

@@ stopping
goal: Say when you may stop a martingale ;; Use Wald's identity ;; Find the trap in "double until I win"
# Stopping doesn't help
A **stopping time** is a rule that never looks into the future. "Stop when I'm £10 up" is one. "Stop just before the crash" isn't.
::key Optional stopping
If $M$ is a martingale and $T$ is a stopping time, then $E[M_T] = M_0$, as long as one of these holds:
$T$ can't exceed some fixed limit, **or**
$M$ stays inside fixed bounds up to $T$, **or**
$E[T]$ is finite and the steps are bounded.
::steps Double until you win
\text{bets} &: \ 1, 2, 4, 8, \ldots || Double after each loss
\text{profit when you win} &= 2^n - (1 + 2 + \cdots + 2^{n-1}) = 1 || Always £1
E[\text{profit}] = 1 &\ne 0 || It breaks the theorem, so a condition must fail
\text{largest loss on the way} &\to \infty || There's no bound on what you might owe
\text{with a limit of 10 bets} &: \ \tfrac{1023}{1024}(1) - \tfrac{1}{1024}(1023) = 0 || Add any real limit and it's fair again
::predict That strategy wins £1 with chance 99.9%. Which desk's business does it look like? || Market making ;; *Selling far out-of-the-money options || Small steady wins and a rare enormous loss. The average is what matters, and it's zero at best.
# Wald's identity
::steps
S_T &= X_1 + \cdots + X_T || Add a random number of independent terms with mean $\mu$
S_n - n\mu &\ \text{is a martingale} || Take off the average growth
E[S_T] &= \mu E[T] || Stop it at $T$
::ex Roll until the total is at least 30 || On average, how many rolls? The final total overshoots a little. For a die the overshoot averages about 1.67, so $E[T] \approx \frac{30 + 1.67}{3.5} = 9.05$.
%% (lambda g:[g.__setitem__(k,1+sum(g.get(k-i,0) for i in range(1,7))/6) for k in range(1,31)] and near(g[30],9.05,.02))({})

# Three classic uses
- **Which wall?** Stop $S_n$. That gives $\frac b{a+b}$.
- **How long?** Stop $S_n^2 - n$. That gives $ab$.
- **With drift?** Stop $\left(\frac qp\right)^{S_n}$ or, in continuous time, $\e^{-2\mu B/\sigma^2}$.
::ex n heads in a row || Let $f(n)$ be the average wait for $n$ heads in a row. After $n-1$ in a row you flip once more: half the time you're done, half the time you're back to nothing. So $f(n) = f(n-1) + 1 + \frac12f(n)$, which gives $f(n) = 2f(n-1) + 2 = 2^{n+1} - 2$.
? How many flips on average for 7 heads in a row? || = 254 || $2^8 - 2$.
::fill Your turn
? You roll a die until a 6 and add up every roll, the 6 included. The average total? = 21 || $6 \times 3.5$.
? Fair £1 bets from £0, stopping at $+20$ or $-5$. The expected final position? = 0 || Bounded, so the theorem holds.
? The chance you end at $+20$? = 0.2 || $\frac{5}{25}$.

@@ dpgames
goal: Work a game backwards from its last move ;; Find the "stop here" line ;; Price a game by what you could do next
# Start from the end
On the last turn there's nothing to plan, so its value is easy. Then step back one turn and compare **stop now** with **go on and play well**.
::key Dynamic programming
$$V(\text{state}) = \max\big(\text{stop value},\ E[V(\text{next state})]\big)$$
::ex Up to three rolls || Roll a die up to three times. After each roll you may take that many pounds or roll again. What's it worth?
::steps
V_1 &= 3.5 || One roll left: take what comes
\text{with 2 left} &: \ \text{keep 4, 5, 6} || They beat 3.5
V_2 &= \tfrac12(5) + \tfrac12(3.5) = 4.25 || Average of keeping and going on
\text{with 3 left} &: \ \text{keep only 5, 6} || They beat 4.25
V_3 &= \tfrac13(5.5) + \tfrac23(4.25) = 4.67 || Repeat
%% near(5.5/3+4.25*2/3,4.6667,1e-3)
::graph reroll n=3 s=6 | The value with n rolls allowed. It climbs quickly, then flattens. Change the number of sides.
::predict With 3 rolls left you roll a 4. What now? || Keep it, it beats 3.5 ;; *Roll again || Compare with the value of going on, 4.25, and not with the average roll.
# Press your luck
::ex Bust on a six || Roll as often as you like, adding up. Stop whenever you want and take the total. But if a 6 comes, you lose everything. When should you stop?
::steps
\text{have } x,\ \text{roll once more} &: \ \tfrac56x + \tfrac{1 + 2 + 3 + 4 + 5}{6} || A 6 leaves nothing
&= \tfrac56x + 2.5 || Average it
\text{go on if } \tfrac56x + 2.5 &> x || Better than stopping
x &< 15 || So stop at 15 or more
::graph press s=6 | Value of stopping (straight) against rolling once more. Where the lines cross is the stopping point.
Looking only one step ahead is right here because once it's bad to go on, it stays bad: your total only grows.
? A game like this with a 10-sided die, losing everything on a 10. At what total are you indifferent? || = 45 || $\frac{9}{10}x + 4.5 = x$.
# Cards that remember
::ex Red pays, black costs || A shuffled pack has 26 red and 26 black cards, turned one at a time. Red pays you £1 and black costs £1. You can stop any time. What's it worth?
Let $V(r, b)$ be the value with $r$ red and $b$ black left.
::steps
V(0, b) &= 0 || Only black left: stop
V(r, 0) &= r || Only red left: take them all
V(r, b) &= \max\left(0,\ \tfrac{r}{r+b}\left(1 + V(r-1, b)\right) + \tfrac{b}{r+b}\left(-1 + V(r, b-1)\right)\right) || Stop, or turn one card
V(1, 1) &= \max\left(0, \tfrac12(1 + 0) + \tfrac12(-1 + 1)\right) = \tfrac12 || The smallest case
V(26, 26) &\approx 2.62 || A few lines of code fill the table
It's positive, though the whole pack adds to zero, because you can always play to the end and lose nothing. **The right to stop has value.** That's an American option.
%% (lambda V: near(V,2.62,.01))((lambda n: (lambda T:[T.__setitem__((r,b),r if b==0 else 0 if r==0 else max(0,r/(r+b)*(1+T[r-1,b])+b/(r+b)*(-1+T[r,b-1]))) for r in range(n+1) for b in range(n+1)] and T[n,n])({}))(26))
::fill Your turn
? Two rolls of a 20-sided die, keep or reroll. The value? = 13 || Keep 11 to 20: $\frac12(15.5) + \frac12(10.5)$.
? $V(1, 2)$ in the card game? = 0 ~0.001 || $\frac13(1) + \frac23(-1 + 0.5) = 0$.
? $V(2, 1)$? = 1.333 ~0.002 || $\frac23(1 + 0.5) + \frac13(-1 + 2)$.

@@ dp
goal: Spot when a problem repeats itself ;; Fill a table instead of a tree ;; Replicate an awkward bet with simple ones
# Why trees are too big
Fibonacci by plain recursion works out the same small values again and again: over 300,000 calls for $F(25)$. Store each answer once and it's 25 additions.
::key The recipe
**State:** what do I need to know, and nothing more?
**Choice:** what can I do from here?
**Recursion:** value now = best over choices of (reward + value next).
**Order:** fill the table so everything you need is already there.
# A bet that isn't on offer
::ex Best of seven || Your friend wants to stake £64 on Team A to win a best-of-seven series, at even money. The bookmaker takes only bets on **single games**, at even money. How much do you put on game one, and on each game after?
Let $V(i, j)$ be what you must hold when A has $i$ wins and B has $j$. At the end it's $+64$ or $-64$.
::steps
V(i, j) &= \tfrac12V(i+1, j) + \tfrac12V(i, j+1) || Your money after the next game, either way, must be right
V(3, 3) &= 0,\ V(3,2) = 32,\ V(3,1) = 48,\ V(3,0) = 56 || Work back from the end
\text{bet at } (i,j) &= \dfrac{V(i+1, j) - V(i, j+1)}{2} || Half the gap
\text{game one} &= \dfrac{V(1,0) - V(0,1)}{2} = 20 || $V(1, 0) = 20$ and $V(0, 1) = -20$
%% (lambda f:f(f,1,0)==20)(lambda f,i,j:64 if i==4 else -64 if j==4 else (f(f,i+1,j)+f(f,i,j+1))/2)
::graph series n=4 s=v | What you must hold at every score. Work back from the edges. Switch to the bets to see how much to stake at each score.
You've just **delta hedged**. $V$ is the option price, the bet is the delta, and the two unknown futures are an up and a down move. The binomial tree in the next chapter is this table with different numbers.
::predict At 3 games all, how much goes on the last game? || £20 ;; £32 ;; *£64 || The gap is $64 - (-64) = 128$ and half of that is 64. Close to the end and close to the edge, the bet is largest. Options desks call that gamma.
# The cheapest path
::ex Travelling through a grid || You go from the top left to the bottom right of a grid of costs, moving right or down. $C(i, j) = c(i, j) + \min(C(i-1, j), C(i, j-1))$. A 20 by 20 grid has 35 billion paths and 400 states.
%% C(38,19)==35345263800
# Best run of days
::graph kadane n=14 | One pass: keep the best run ending today. It either extends yesterday's best or starts fresh.
::steps
E_j &= \max(E_{j-1} + x_j,\ x_j) || The best run ending exactly on day $j$
\text{best} &= \max_jE_j || The answer ends somewhere
? Daily profits 3, −5, 4, −1, 6, −8, 2. The best run's total? || = 9 || 4 − 1 + 6.
::fill Your turn
? $V(2, 2)$ in the series bet? = 0 || By symmetry.
? $V(2, 0)$, with £64 at stake? = 40 || Average of $V(3,0) = 56$ and $V(2,1) = 24$.
? Coins 1, 5, 8. The fewest coins to make 10? = 2 || Two 5s. Grabbing the 8 first needs three.

@@ brownian
goal: State the four properties ;; Compute covariances and joint chances ;; Know why the path has no slope
# A walk with infinitely many tiny steps
::graph brown n=20 m=0 | Start with a few coarse steps, then slide to 500. The jagged walk becomes Brownian motion. The dashed curve is two standard deviations.
Take steps of size $\sqrt{\Delta t}$ every $\Delta t$. The variance after time $t$ is $\frac{t}{\Delta t} \times \Delta t = t$, however fine you go. Any other step size gives 0 or infinity in the limit.
::key Brownian motion
$B_0 = 0$.
$B_t - B_s \sim N(0, t - s)$ for $t > s$.
Changes over separate stretches are independent.
The path is continuous.
It's written $B_t$ here. The lecture, and many books, write $W_t$ (for Wiener). They're the same thing.
::steps The covariance
\Cov(B_s, B_t) &= \Cov(B_s,\ B_s + (B_t - B_s)) || Split at the earlier time $s$
&= \Var(B_s) + 0 = s || The rest is independent
&= \min(s, t) || In general
\Corr(B_s, B_t) &= \sqrt{s/t} || Divide by $\sqrt s\sqrt t$
? The correlation of $B_1$ and $B_4$? || = 0.5 || $\sqrt{1/4}$.
::predict What's the correlation between $B_t$ and $B_t^2$? || 1 ;; Positive ;; *0 || $E[B^3] = 0$ by symmetry. They're completely dependent, and uncorrelated.
# Signs at two times
::ex Up, then down || What's the chance that $B_1 > 0$ and $B_2 < 0$?
::steps
B_1 &= X,\ B_2 = X + Y || Two independent standard normals
\text{need } X > 0,&\ Y < -X || Fall by more than you rose
\text{the pair } (X, Y) &\text{ points in a random direction} || The joint density is round
\text{the wedge is } 45° &\Rightarrow P = \tfrac{45}{360} = \tfrac18 || An angle, not an integral
%% near(st.multivariate_normal([0,0],[[1,-1],[-1,2]]).cdf([0,0]),.125,1e-4)
? Given $B_1 > 0$, what's the chance $B_2 > 0$? || = 0.75 || $\frac{3/8}{1/2}$.
# Rough at every scale
::steps
\dfrac{B_{t+h} - B_t}{h} &\sim N\left(0, \tfrac1h\right) || Variance $h$ divided by $h^2$
&\to \text{no limit} || The spread blows up as $h \to 0$. There's no slope anywhere
\sum(\Delta B)^2 &\to T || But squared moves add up to exactly the time, with no randomness left
That last line is **quadratic variation**. For a smooth curve it's 0. For Brownian motion it's $T$, and it's the reason calculus needs a new rule.
# A bridge
If you know $B_1 = 0$, the path in between is a **Brownian bridge**: mean 0 and variance $t(1 - t)$, widest in the middle. It's used to fill in simulated paths between known points.
::fill Your turn
? $\Var(B_9 - B_4)$? = 5 || $9 - 4$.
? $\Var(B_1 + B_2)$? = 5 || $1 + 2 + 2 \times 1$.
? $E[B_2B_5]$? = 2 || $\min(2, 5)$.

@@ hitting
goal: Find the chance of one level before another ;; Handle drift with an exponential ;; Get the law of the first hit
# Without drift
Everything from the fair walk carries over. $B_t$ and $B_t^2 - t$ are martingales, so starting at 0 with levels $a$ above and $b$ below:
$$P(\text{up first}) = \frac{b}{a + b},\qquad E[T] = ab.$$
::ex Two alarms || A spread with no drift and variance 1 a day triggers at $+3$ or $-1$. The upper alarm goes first with chance $\frac14$, after 3 days on average.
# With drift
::graph hit a=2 b=4 m=-0.2 | The chance of hitting a above before b below, for each drift. The dot at zero drift is b/(a+b). A little drift changes it a lot.
Let $X_t = \mu t + B_t$. Now $X_t$ isn't fair, but some exponential of it is.
::steps Find the fair exponential
E[\e^{\theta X_t}] &= \e^{\theta\mu t + \theta^2t/2} || Normal with mean $\mu t$ and variance $t$
\theta\mu + \tfrac12\theta^2 &= 0 || Make the growth vanish
\theta &= -2\mu || The non-zero answer. So $\e^{-2\mu X_t}$ is a martingale
::steps Stop it at a or −b
1 &= p\,\e^{-2\mu a} + (1 - p)\e^{2\mu b} || Fair at the start, fair when stopped
p &= \dfrac{\e^{2\mu b} - 1}{\e^{2\mu b} - \e^{-2\mu a}} || Solve for $p$
b \to \infty,\ \mu < 0 &: \ p = \e^{2\mu a} || The chance a falling process **ever** reaches $a$
::ex A losing strategy || Cumulative profit drifts at $-0.1$ a day with daily standard deviation 1. What's the chance it's ever $+5$ up? $\e^{2(-0.1)(5)} = \e^{-1} = 37\%$. A bad strategy often looks good for a while.
? The same strategy: the chance it's ever $+10$? || = 0.135 ~0.001 || $\e^{-2}$.
# When will it hit?
::steps The first time B reaches a
P(\tau_a \le t) &= P(\max_{s \le t}B_s \ge a) || Same event in other words
&= 2P(B_t \ge a) || Reflection
&= 2N\left(-\tfrac{a}{\sqrt t}\right) || Standardise
&\to 1 \text{ as } t \to \infty || It always gets there
E[\tau_a] &= \infty || But with no lower wall, the average wait is infinite
::predict The **median** time for Brownian motion to first reach 1 is about... || 1 ;; *2.2 ;; Infinite || $2N(-1/\sqrt t) = \frac12$ gives $\frac{1}{\sqrt t} = 0.674$, so $t = 2.2$. The median is small and the mean is infinite: a very fat tail.
%% near(1/st.norm.ppf(.75)**2,2.198,1e-3)
With an **upward** drift the average is simple: $E[\tau_a] = \frac a\mu$, by stopping $X_t - \mu t$.
::fill Your turn
? No drift, levels $+4$ and $-6$. The chance of $+4$ first? = 0.6 || $\frac{6}{10}$.
? And the average time? = 24 || $ab$.
? Drift $+0.5$. The average time to first reach 10? = 20 || $a/\mu$.
? Drift $-0.25$. The chance of ever reaching 2? = 0.368 ~0.001 || $\e^{-1}$.

@@ ito
goal: Apply Itô's lemma without fear ;; Solve the equation for a share price ;; Test whether a process is a martingale
need: Taylor to second order || $f(x + h) \approx f(x) + f'(x)h + \frac12f''(x)h^2$. Usually we drop $h^2$. Here we can't.
# The one new rule
$B$ here and $W$ in the lecture are the same Brownian motion. You'll meet both letters.
::steps Why there's an extra term
\dd B &\sim \sqrt{\dd t} || The size of a tiny Brownian move
(\dd B)^2 &= \dd t || Squared moves add up to time, with no randomness
\dd t\,\dd B = 0,&\quad (\dd t)^2 = 0 || These really are too small to matter
\dd f(B) &= f'(B)\dd B + \tfrac12f''(B)(\dd B)^2 || Taylor, keeping what survives
&= f'(B)\dd B + \tfrac12f''(B)\dd t || Itô's lemma in its simplest form
::key Itô's lemma
If $\dd X = \mu\,\dd t + \sigma\,\dd B$ and $V = f(t, X)$, then
$$\dd V = \left(f_t + \mu f_x + \tfrac12\sigma^2f_{xx}\right)\dd t + \sigma f_x\,\dd B$$
::ex The square || $\dd(B^2) = 2B\,\dd B + \dd t$. So $B_t^2 = 2\int_0^tB\,\dd B + t$, and $\int_0^tB\,\dd B = \frac12B_t^2 - \frac12t$. Ordinary calculus would miss the $-\frac12t$.
::predict Is $B_t^2$ a martingale? || Yes ;; *No, it drifts up at rate 1 || The $\dd t$ term is $+1$. Take it off: $B_t^2 - t$ is one.
# The share price
::steps Solve dS = μS dt + σS dB
f(S) &= \ln S,\ f' = \tfrac1S,\ f'' = -\tfrac{1}{S^2} || Try the log, since moves are proportional
\dd\ln S &= \tfrac1S\dd S - \tfrac12\tfrac{1}{S^2}(\dd S)^2 || Itô
(\dd S)^2 &= \sigma^2S^2\dd t || Only the $(\dd B)^2$ part survives
\dd\ln S &= \left(\mu - \tfrac12\sigma^2\right)\dd t + \sigma\dd B || Substitute
S_t &= S_0\exp\left(\left(\mu - \tfrac12\sigma^2\right)t + \sigma B_t\right) || Add up and undo the log
::ex Where the ½σ² goes || Up 20% and then down 20% leaves you at 96, though the average move was 0. The average of $S_t$ grows at $\mu$, but the **typical** (median) path grows at $\mu - \frac12\sigma^2$. With $\mu = 8\%$ and $\sigma = 40\%$ the median doesn't grow at all.
? $\mu = 10\%$ and $\sigma = 30\%$. The median growth rate, in percent? || = 5.5 || $10 - 4.5$.
# Martingale test
A process with no $\dd t$ term (and tame size) is a martingale. So apply Itô and look.
::steps Is B³ − 3tB one?
f &= x^3 - 3tx || Write it as a function
f_t = -3x,&\ f_x = 3x^2 - 3t,\ f_{xx} = 6x || Partial derivatives
f_t + \tfrac12f_{xx} &= -3x + 3x = 0 || No drift. Yes
::steps Is exp(λB − ½λ²t)?
f_t = -\tfrac12\lambda^2f,&\quad f_{xx} = \lambda^2f || Differentiate
f_t + \tfrac12f_{xx} &= 0 || Yes. It's the most useful one in finance
# Integrals and products
::steps The integral of B over time
A = \int_0^1B_t\dd t &\ \text{is normal, mean } 0 || A sum of normals
\Var(A) &= \int_0^1\!\!\int_0^1\min(s,t)\dd s\dd t || Add all the covariances
&= 2\int_0^1\!\!\int_0^ts\dd s\dd t = \tfrac13 || Two equal triangles
%% near(2*si.dblquad(lambda s,t:s,0,1,0,lambda t:t)[0],1/3)
**Product rule:** $\dd(XY) = X\dd Y + Y\dd X + \dd X\,\dd Y$. **Itô isometry:** $\Var\left(\int_0^Tg(t)\dd B\right) = \int_0^Tg(t)^2\dd t$.
::fill Your turn
? The $\dd t$ coefficient of $\dd(B^4)$, when $B = 2$? = 24 || $\frac12 \times 12B^2 = 6B^2$.
? $\Var\left(\int_0^3t\,\dd B\right)$? = 9 || $\int_0^3t^2\dd t$.
? $S$ follows $\mu = 6\%$, $\sigma = 20\%$. The drift of $1/S$, in percent? = -2 || $-\mu + \sigma^2 = -6 + 4$.
`);
