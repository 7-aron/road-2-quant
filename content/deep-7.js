/* Chapter 7: algorithms and numerical methods. */
addDeep(String.raw`
@@ algos
goal: Read off the running time of a loop or a recursion ;; Use the master theorem ;; Solve the small classics cleanly
need: Python lists || a[0] is the first item, a[-1] is the last, and len(a) is how many there are.
# Counting steps
We count how the work **grows** when the input grows, and ignore constants.
::graph bigo n=16 | How common running times grow. At n = 16 the difference between n log n and n² is already four times.
::key Three symbols
$O(g)$: grows **no faster** than $g$, up to a constant.
$\Omega(g)$: grows **no slower**.
$\Theta(g)$: both, so exactly that fast.
- One loop over $n$ items: $\Theta(n)$.
- A loop inside a loop: $\Theta(n^2)$, even if the inner one is shorter each time, because $1 + 2 + \cdots + n \approx \frac12n^2$.
- Halving each time: $\Theta(\log n)$.
? A program takes 2 seconds for $n = 1000$ and is $\Theta(n^2)$. How many seconds for $n = 5000$? || = 50 || $5^2$ times longer.
# Recursion
::steps Split in two and do n work to join
T(n) &= 2T\left(\tfrac n2\right) + n || Merge sort
&= 4T\left(\tfrac n4\right) + 2n || Put it into itself
&= 2^kT\left(\tfrac n{2^k}\right) + kn || After $k$ times
&= nT(1) + n\log_2n || Stop when $2^k = n$
::key Master theorem
For $T(n) = a\,T(n/b) + n^d$, compare $a$ with $b^d$:
$a < b^d$: $\Theta(n^d)$. The top level dominates.
$a = b^d$: $\Theta(n^d\log n)$. Every level costs the same.
$a > b^d$: $\Theta(n^{\log_ba})$. The bottom dominates.
::predict $T(n) = 3T(n/2) + n$. How fast does it grow? || $n\log n$ ;; $n$ ;; *$n^{1.585}$ || $a = 3 > b^d = 2$, so $n^{\log_23}$. That's how to multiply big numbers faster than at school.
# Small classics, done well
::ex Swap without a third variable || a = a + b, then b = a − b, then a = a − b. Or with XOR: a ^= b, b ^= a, a ^= b. In Python just write a, b = b, a. The arithmetic version can overflow in C++, and both XOR versions wipe the value if a and b are the same memory.
::ex Remove repeats from a sorted list || Keep a write position. For each item, copy it only if it differs from the last one kept. One pass, no extra memory.
::steps Horner: a polynomial with fewest multiplications
2x^3 - 5x^2 + 4x + 7 &= x(x(2x - 5) + 4) + 7 || Pull out $x$ again and again
x = 3 &: \ 2 \to 1 \to 7 \to 28 || Multiply by 3 and add the next: $6 - 5$, $3 + 4$, $21 + 7$
\text{cost} &= n \text{ multiplications} || Instead of about $\frac12n^2$
%% 2*27-45+12+7==28
::ex Moving average || The average of the last $k$ prices, for every day. Adding $k$ numbers each day costs $nk$. Instead keep a running sum: add the new price and take off the one that leaves. That's $n$ steps, whatever $k$ is.
::ex Copies of the same recursion || Plain recursive Fibonacci costs $T(n) = T(n-1) + T(n-2) + 1$, which grows like $1.618^n$. A loop costs $n$. Repeated squaring of a 2 by 2 matrix costs $\log n$.
::fill Your turn
? $T(n) = T(n/2) + 1$, $T(1) = 0$. $T(1024)$? = 10 || Halve ten times.
? Horner's rule for a degree-8 polynomial. How many multiplications? = 8 || One for each power.
? $T(n) = 4T(n/2) + n$ is $\Theta(n^k)$. $k$? = 2 || $4 > 2$, so $\log_24$.

@@ classics
goal: Explain and compare three sorts ;; Prove the n log n limit ;; Find a best run in one pass
# Sorting, three ways
::graph sort k=ins o=rand t=0 | Insertion sort. Take the next bar and slide it left to its place. Try a list that's already in order, then one in reverse.
::graph sort k=mrg o=rand t=0 | Merge sort. Sort small runs, then join pairs of sorted runs. The count barely depends on the starting order.
::graph sort k=qck o=rand t=0 | Quicksort. Pick a pivot, put smaller ones to the left and larger ones to the right, then repeat on each side.
::predict The list is already sorted. Which is fastest? || Merge sort ;; Quicksort ;; *Insertion sort || One comparison per item: $n - 1$ in all. It's also why real libraries switch to insertion sort for short or nearly sorted pieces.
- **Insertion:** $n$ at best, $\frac14n^2$ on average and $\frac12n^2$ at worst. No extra memory.
- **Merge:** always about $n\log_2n$. Needs a second list. Keeps equal items in order.
- **Quick:** about $1.39\,n\log_2n$ on average and $\frac12n^2$ at worst. In place, and usually the fastest in practice.
# Quicksort's average, by linearity
::steps
X_{ij} &= 1 \text{ if the } i\text{th and } j\text{th smallest are ever compared} || One indicator for each pair
P(X_{ij} = 1) &= \dfrac{2}{j - i + 1} || Compared only if one of those two is the first pivot chosen from $i$ to $j$
E[\text{comparisons}] &= \sum_{i<j}\dfrac{2}{j - i + 1} || Add them up. They're not independent and it doesn't matter
&\approx 2n\ln n || A harmonic sum for each $i$
? In a random quicksort, what's the chance the smallest and largest of 10 items are ever compared? || = 0.2 || $\frac{2}{10}$.
# Why nobody beats n log n
::steps
\text{orders to tell apart} &= n! || Any of them could be the truth
\text{each comparison} &\ \text{has 2 answers} || So $k$ comparisons separate at most $2^k$ cases
2^k \ge n! &\Rightarrow k \ge \log_2n! \approx n\log_2n - 1.44n || Stirling
? The fewest comparisons that could **guarantee** sorting 4 items? || = 5 || $4! = 24$ and $2^4 = 16 < 24 \le 32$.
# Smallest and largest together
Looking for each separately takes $2n - 2$ comparisons. Instead take items **in pairs**: compare the two, then the smaller with the smallest so far, and the larger with the largest. That's 3 comparisons for 2 items, so about $\frac32n$.
# The best run
::graph kadane n=14 | One pass. The best run is the biggest climb of the running total from an earlier low.
::steps
S_j &= x_1 + \cdots + x_j || Running total
\text{sum from } i+1 \text{ to } j &= S_j - S_i || A difference of two totals
\text{best ending at } j &= S_j - \min_{i<j}S_i || Take off the lowest earlier total
::ex The same problem in disguise || "Given daily prices, buy once and sell once for the most profit." The running total **is** the price. Keep the lowest price so far and the best gain so far.
? Prices 7, 3, 5, 9, 2, 6. The most profit from one buy and one later sell? || = 6 || Buy at 3, sell at 9.
::fill Your turn
? Insertion sort on 6 items in reverse order. How many comparisons? = 15 || $5 + 4 + 3 + 2 + 1$.
? 100 items. Comparisons to find both the smallest and largest with the pair trick? = 148 || $50 + 49 + 49$.
? Merging two sorted lists of 5 each. The most comparisons needed? = 9 || Every comparison places one item, and the last is free.

@@ binsearch
goal: Write binary search with no off-by-one bug ;; Search when the size is unknown ;; Search a sorted grid
# Halve it
::graph bsearch k=11 n=0 | Step through the search. Each look throws away half of what's left.
::steps
n \to \tfrac n2 \to \tfrac n4 &\to \cdots \to 1 || Each comparison halves the range
2^k &\ge n || Steps needed
k &= \lceil\log_2n\rceil || A million items take 20 looks
::key The rule that prevents bugs
Say what's always true: **if it's here, it's between lo and hi, both included**.
Loop while lo ≤ hi. Take mid = (lo + hi) // 2. If a[mid] is too small, lo = mid + 1. If it's too big, hi = mid − 1.
Every line keeps the promise true, and the range always shrinks.
::predict What goes wrong with lo = mid in place of lo = mid + 1? || Nothing ;; It skips an item ;; *It can loop for ever || When lo and hi are next to each other, mid equals lo and nothing changes.
In C++ write lo + (hi − lo) / 2, because lo + hi can overflow.
? How many looks at most for a list of 100,000? || = 17 || $2^{17} = 131072$.
# More than lists
Binary search works on any yes-or-no question that switches **once**. What volatility gives this option price? The price rises with volatility, so halve the range until it's close enough. Ten steps give three more decimal places.
::ex Turned round || A sorted list was cut and its halves swapped: 40, 55, 70, 3, 12, 25. Find an item in $\log n$ steps. At each middle, at least one side is in proper order. Check whether the target lies inside that side, and go there or to the other one.
# Unknown size
::ex Doubling || You can ask for item $i$ but not how many there are. Try positions 1, 2, 4, 8 and so on until you pass the target, then binary search the last stretch. If it's at position $p$, that's about $2\log_2p$ looks, **whatever the length of the list**.
# A sorted grid
Rows increase to the right and columns increase downwards. Start at the **top right** corner.
::steps
\text{corner} > \text{target} &: \ \text{drop the whole column} || Everything below it is bigger still
\text{corner} < \text{target} &: \ \text{drop the whole row} || Everything to its left is smaller
\text{each look} &: \ \text{removes one row or column} || So at most $n + m - 1$ looks
? The most looks needed in an 8 by 12 grid? || = 19 || $8 + 12 - 1$.
# Weighing and guessing
Each question with 2 answers at best halves the options, and each weighing on a balance cuts them by 3. So 12 coins with one odd one, heavier or lighter, have 24 cases, and $3^3 = 27 \ge 24$: three weighings may be enough, and they are.
::fill Your turn
? Yes-or-no questions needed to find a number from 1 to 500? = 9 || $2^9 = 512$.
? Halving a range of width 0.8 until it's at most 0.05. How many times? = 4 || 0.4, 0.2, 0.1, 0.05.
? Doubling from 1: how many probes until you reach or pass position 100? = 8 || 1, 2, 4, 8, 16, 32, 64, 128.

@@ shuffle
goal: Shuffle fairly and prove it ;; Sample from a stream of unknown length ;; Spot a biased shuffle
# Fair means every order is equally likely
There are $n!$ orders and each should have chance $\frac1{n!}$.
::key Knuth's shuffle
For $i$ from the last position down to the second: pick $j$ at random from positions $1$ to $i$ and swap items $i$ and $j$.
::steps Why it's fair
\text{last place} &: \ n \text{ equally likely items} || First swap
\text{next} &: \ n - 1 \text{ choices, whatever came before} || Second swap
\text{any one order} &: \ \tfrac1n \cdot \tfrac{1}{n-1}\cdots\tfrac11 = \tfrac{1}{n!} || Multiply
\text{time} &= \Theta(n),\ \text{in place} || One swap for each item
# The popular mistake
::graph shuffle m=bad n=6 | How often each card lands in each place when every swap picks from all n places. An even grid is fair. Switch to the correct method and compare.
::predict Picking $j$ from **all** $n$ positions each time looks just as random. Why is it biased? || The computer's random numbers are poor ;; *$n^n$ equally likely runs can't be shared evenly among $n!$ orders || For 3 cards that's 27 runs and 6 orders, and 27 isn't divisible by 6. Some orders come up 5 times and others 4.
%% sorted(__import__('collections').Counter(tuple((lambda a:[a.__setitem__(slice(None),[a[j] if k==i else a[i] if k==j else a[k] for k in range(3)]) for i,j in enumerate(t)] and a)([0,1,2])) for t in itertools.product(range(3),repeat=3)).values())==[4,4,4,5,5,5]
? With 3 cards and the biased method, what's the chance of its most common order? || = 0.185 ~0.001 || $\frac5{27}$ instead of $\frac16$.
# Sorting by random keys
Give each item a random number and sort by it. That's fair if no two keys are equal, and costs $n\log n$. It's also how you shuffle in a database.
# A stream you can't hold
::ex Pick one fairly || Trades fly past and you can remember only one. At the end, each must have been equally likely to be the one you kept. You don't know how many there'll be.
Keep the first. When the $k$th arrives, replace what you hold with chance $\frac1k$.
::steps Item k is kept at the end with chance 1/n
P(\text{picked at step } k) &= \dfrac1k || By the rule
P(\text{survives step } k+1) &= \dfrac{k}{k+1} || Not replaced
P(\text{kept to the end}) &= \dfrac1k \cdot \dfrac{k}{k+1} \cdot \dfrac{k+1}{k+2}\cdots\dfrac{n-1}{n} || Survive them all
&= \dfrac1n || Everything cancels
To keep $m$ items: take the first $m$, then let item $k$ in with chance $\frac mk$, replacing a random one. It's called **reservoir sampling**.
? Keeping 5 from a stream, what's the chance the 40th item gets in when it arrives? || = 0.125 || $\frac{5}{40}$.
::fill Your turn
? How many swaps to shuffle 52 cards with Knuth's method? = 51 || One for each place but the last.
? 1,000 items passed and you keep one. The chance it's the very first? = 0.001 || Equal for all.
? 4 cards and the biased method. How many equally likely runs? = 256 || $4^4$.

@@ bits
goal: Read and write binary ;; Use three bit tricks ;; Make any chance out of a fair coin
# Numbers as switches
::graph bits x=88 | A number in binary, the number just below it, and the switches they share.
$88 = 64 + 16 + 8 = 1011000$ in binary. Shifting left doubles it and shifting right halves it.
::key The trick that clears the last 1
x & (x − 1) switches off the lowest 1.
So x > 0 is a power of 2 exactly when x & (x − 1) is 0.
::steps Why
x &= \ldots1000 || Whatever's in front, then the lowest 1, then zeros
x - 1 &= \ldots0111 || Borrowing flips that 1 and everything after it
x\ \text{AND}\ (x-1) &= \ldots0000 || The front is unchanged and the rest clears
::ex Counting the ones || Clear the lowest 1 until nothing's left, and count. $88 \to 80 \to 64 \to 0$: three ones. It takes as many steps as there are ones, not as many as there are bits.
%% 88&87==80 and 80&79==64 and 64&63==0
::ex Multiply by 7 without × || $7x = 8x - x$, so shift left by 3 and subtract: (x << 3) − x.
::predict What does XOR-ing a whole list together leave, if every number appears twice except one? || 0 ;; The sum ;; *The odd one out || $a \oplus a = 0$ and $a \oplus 0 = a$, in any order. One pass and one variable of memory.
? 13 XOR 13 XOR 6 XOR 9 XOR 6? || = 9 || The pairs cancel.
# Any chance from a fair coin
::graph coinbits p=0.3 n=3 | Each toss is a binary digit of a random number. Compare it with p, digit by digit, and stop as soon as they differ.
::steps
U &= 0.b_1b_2b_3\ldots \text{ in binary} || Fair tosses make a uniform number
P(U < p) &= p || So "yes" if $U < p$
\text{stop at the first digit that differs} &: \ U \text{ smaller if yours is 0 and } p\text{'s is 1} || The rest can't change it
P(\text{differs at each toss}) &= \tfrac12 || A digit matches half the time
E[\text{tosses}] &= 2 || A geometric wait, whatever $p$ is
? You want chance $\frac13 = 0.010101\ldots$ in binary. Your tosses are 0, 0. Yes or no? (1 for yes, 0 for no) || = 1 || 0.00… is below 0.01….
# One bit per question
::ex The bad bottle || One of 500 bottles is spoiled, and a test strip shows it tomorrow. You have time for one round. How many strips?
Number the bottles in binary. Put a drop of each bottle on strip $i$ if its $i$th digit is 1. The strips that react spell the bad bottle's number. $2^9 = 512 \ge 500$, so **nine strips** do it.
::fill Your turn
? What's 45 in binary, written as a number? = 101101 || $32 + 8 + 4 + 1$.
? 52 & 51? = 48 || $110100$ loses its lowest 1.
? Strips for 2,000 bottles, one of them bad? = 11 || $2^{11} = 2048$.

@@ montecarlo
goal: Turn an average into a program ;; Say how accurate the answer is ;; Make random numbers of any shape
# Replace the integral with an average
::steps
V &= E[f(X)] || An option price, an area, a risk number
V &\approx \dfrac1n\sum_{i=1}^nf(X_i) || Draw many $X$'s and average
\text{standard error} &= \dfrac{s}{\sqrt n} || $s$ is the standard deviation of the $f(X_i)$
::graph mcpi n=1000 | The share of random points inside the quarter circle, times 4. The answer closes in on π, slowly.
::ex How good is that? || Each point is inside with chance $\frac\pi4 = 0.785$. The estimate's standard error is $4\sqrt{\frac{0.785 \times 0.215}{n}} = \frac{1.64}{\sqrt n}$. For two right decimal places (an error of 0.005) you need over 100,000 points.
%% near(4*sqrt(pi/4*(1-pi/4)),1.642,1e-3) and (1.642/.005)**2>1e5
::predict You run 100 times as many samples. How many more correct digits? || 100 ;; 2 ;; *1 || The error falls by $\sqrt{100} = 10$: one digit. The good news is that this doesn't depend on how many random inputs there are. With 50 shares, a grid is hopeless and Monte Carlo doesn't notice.
# Pricing an option
::steps
S_T^{(i)} &= S_0\exp\left(\left(r - \tfrac12\sigma^2\right)T + \sigma\sqrt TZ_i\right) || Simulate the end price. Drift is $r$, never $\mu$
V &\approx \e^{-rT}\dfrac1n\sum\max\left(S_T^{(i)} - K,\ 0\right) || Average and discount
\text{path options} &: \ S_{t+\Delta} = S_t\exp\left((r - \tfrac12\sigma^2)\Delta + \sigma\sqrt\Delta Z\right) || Step along the path
**American options** are harder: at each date you need the value of waiting. The usual answer (Longstaff-Schwartz) works backwards and **estimates** that value by regression.
? The payoffs of 10,000 samples have standard deviation 15. The standard error? || = 0.15 || $15/100$.
# Random numbers of any shape
::steps Inverse transform
F^{-1}(U) &\ \text{has distribution } F || From chapter 4: $P(F^{-1}(U) \le x) = F(x)$
\text{exponential} &: \ X = -\tfrac{\ln U}{\lambda} || Solve $U = \e^{-\lambda x}$
::steps Rejection
f(x) &\le c\,g(x) || Choose an easy $g$ that covers $f$ when scaled by $c$
\text{draw } X \text{ from } g,&\ \text{keep it with chance } \dfrac{f(X)}{c\,g(X)} || Keep points under the curve
\text{share kept} &= \tfrac1c || So choose $c$ as small as you can
::ex Normals || Box-Muller turns two uniforms into two normals: $Z_1 = \sqrt{-2\ln U_1}\cos(2\pi U_2)$, and the same with sin. The radius and angle of a round cloud are easy to draw, as you saw in the polar lesson.
::ex Correlated normals || $X = Z_1$ and $Y = \rho Z_1 + \sqrt{1 - \rho^2}Z_2$. For more than two, use the Cholesky factor: $X = LZ$ where $LL^\top = \Sigma$.
? The density $f(x) = 6x(1-x)$ on $(0, 1)$, drawn by rejection from a uniform. The smallest $c$? || = 1.5 || Its peak, at $x = \frac12$.
::fill Your turn
? The standard error is 0.08 with 5,000 samples. With 20,000? = 0.04 || Four times the samples halves it.
? $U = 0.5$, $\lambda = 0.1$. The exponential draw? = 6.93 ~0.01 || $10\ln2$.
? With $c = 1.25$, how many tries on average for each accepted draw? = 1.25 || $1/P(\text{keep})$.

@@ mc2
goal: Cut the error without more samples ;; Pick the right trick for a payoff ;; Estimate Greeks by simulation
# Six ways to be cleverer
::graph varred m=anti n=100 | Two hundred answers from the plain method, and two hundred from the improved one. Same effort, narrower spread. Switch between the tricks.
::steps 1. Antithetic draws
\text{use } Z \text{ and } -Z &\ \text{as a pair} || Both are equally good draws
\Var\left(\dfrac{A + B}{2}\right) &= \dfrac{\sigma^2}{2}(1 + \rho) || Average of two
\rho < 0 &\Rightarrow \text{better than two separate draws} || True whenever the payoff only goes up (or only down) in $Z$
::steps 2. Control variate
Y &= X - \beta(C - E[C]) || $C$ is something similar whose true average you know
\beta^* &= \dfrac{\Cov(X, C)}{\Var(C)} || The best-hedge ratio, again
\Var(Y) &= (1 - \rho^2)\Var(X) || What's left over
::ex What makes a good control || To price an Asian option on the ordinary average, use the one on the **geometric** average, which has an exact formula. Their correlation is about 0.999, so the variance falls by a factor near 500. The free one is the share itself: you know $E[\e^{-rT}S_T] = S_0$.
%% 400<1/(1-.999**2)<600
::predict Your control has correlation 0.5 with the payoff. How many fewer samples do you need? || Half ;; *A quarter fewer || $1 - 0.25 = 0.75$. Like hedging, it's only spectacular near 1.
**3. Stratify.** Cut $(0, 1)$ into $n$ equal slices and draw one number in each. No slice is missed.
**4. Match the moments.** Shift and scale your normals so their average is exactly 0 and their variance exactly 1.
**5. Importance sampling.** For a rare event, change the chances so it happens often, then multiply by the ratio of the densities.
::steps
E_f[h(X)] &= \int h(x)\dfrac{f(x)}{g(x)}g(x)\dd x || Multiply and divide by $g$
&= E_g\left[h(X)\dfrac{f(X)}{g(X)}\right] || Draw from $g$ and weight
\text{normal shifted by } m &: \ \dfrac fg = \e^{-mX + m^2/2} || The weight
::ex Four standard deviations || $P(Z > 4) = 0.0000317$. With 100,000 plain draws you'd see about three. Draw from $N(4, 1)$ and half of them land there. The error falls by a factor of about 80.
%% near(1-N(4),3.167e-5,1e-7) and near(sqrt((1-N(4))/(exp(16)*st.norm.cdf(-8)-(1-N(4))**2)),83,3)
**6. Quasi-random points.** Sobol or Halton points fill space evenly. The error falls close to $\frac1n$ in place of $\frac{1}{\sqrt n}$ when there aren't too many dimensions.
? Correlation with the control is 0.9. By what factor does the variance shrink? || = 5.26 ~0.01 || $\frac{1}{0.19}$.
# Greeks
::steps Bump and reprice
\Delta &\approx \dfrac{V(S + h) - V(S - h)}{2h} || Middle difference: the bias is only of order $h^2$
\text{same random numbers both times} &\Rightarrow \text{the noise cancels} || Without this the error grows like $\frac1h$
::steps Pathwise: differentiate the payoff
\dfrac{\partial}{\partial S_0}\max(S_T - K, 0) &= \mathbf 1\{S_T > K\}\,\dfrac{S_T}{S_0} || Chain rule, because $S_T$ is proportional to $S_0$
\Delta &= \e^{-rT}E\left[\mathbf 1\{S_T > K\}\dfrac{S_T}{S_0}\right] || One simulation gives price and delta together
For a digital the payoff's slope is 0 almost everywhere, so that method gives 0, which is wrong. Differentiate the **density** instead (the likelihood ratio method).
%% near(si.quad(lambda z:st.norm.pdf(z)*exp(-.02+.2*z)*(exp(-.02+.2*z)>1),.1,8)[0],N(.1),1e-6)
::fill Your turn
? A pair has correlation $-0.6$. The variance of its average, as a share of a single draw's? = 0.2 || $\frac12(1 - 0.6)$.
? $V(101) = 10.8$, $V(99) = 9.7$. Delta? = 0.55 || $1.1/2$.
? $\rho = 0.8$. The share of the variance left after using the control? = 0.36 || $1 - 0.64$.

@@ findiff
goal: Turn a differential equation into a grid ;; Know why a scheme explodes ;; Choose between three schemes
need: Two approximations || Slope: $f' \approx \frac{f(x+h) - f(x-h)}{2h}$. Bend: $f'' \approx \frac{f(x+h) - 2f(x) + f(x-h)}{h^2}$. Both come from Taylor.
# A grid for heat
::steps The explicit scheme for u_t = u_xx
\dfrac{u_j^{n+1} - u_j^n}{\Delta t} &= \dfrac{u_{j+1}^n - 2u_j^n + u_{j-1}^n}{(\Delta x)^2} || Replace both slopes by differences
\alpha &= \dfrac{\Delta t}{(\Delta x)^2} || The one number that matters
u_j^{n+1} &= \alpha u_{j+1}^n + (1 - 2\alpha)u_j^n + \alpha u_{j-1}^n || Each new value is a weighted average of three old ones
\text{weights} &: \ \alpha,\ 1 - 2\alpha,\ \alpha || They add to 1
::graph heat a=0.4 n=12 | A hot spot spreading out. Now slide α above a half and add steps.
::predict What happens when $\alpha = 0.6$? || A bit less accurate ;; *It explodes ;; It spreads faster || The middle weight, $1 - 2\alpha$, is negative. The scheme subtracts where it should average, and errors grow at every step.
Those weights are chances: go up, stay, go down. **The explicit scheme is a trinomial tree**, and it's stable exactly when no chance is negative.
? $\Delta x = 0.1$. The largest $\Delta t$ that's stable? || = 0.005 || $\frac12 \times 0.01$.
::steps Why a half, precisely
u_j^n &= g^n\e^{ikj\Delta x} || Try a wave and see how it grows
g &= 1 - 4\alpha\sin^2\left(\tfrac{k\Delta x}{2}\right) || Substitute and use $2\cos\theta - 2 = -4\sin^2\frac\theta2$
|g| \le 1 \text{ for every } k &\iff \alpha \le \tfrac12 || The worst wave has $\sin^2 = 1$
# The implicit scheme
Use the **new** time level on the right-hand side:
$$-\alpha u_{j+1}^{n+1} + (1 + 2\alpha)u_j^{n+1} - \alpha u_{j-1}^{n+1} = u_j^n$$
Now each step means solving a system. It's tridiagonal, so that takes about $n$ operations. The growth factor is $\frac{1}{1 + 4\alpha\sin^2(\cdot)}$, always below 1, so it's **stable for any step**.
# The best of both
**Crank-Nicolson** averages the two.
- **Explicit:** error $O(\Delta t) + O(\Delta x^2)$. Easy to write, but stable only for tiny steps.
- **Implicit:** the same error, always stable. A good safe choice.
- **Crank-Nicolson:** error $O(\Delta t^2) + O(\Delta x^2)$, always stable. It can wobble near a kink in the payoff, so start with a few implicit steps.
::predict You halve $\Delta x$ in the explicit scheme and keep it just stable. How much more work? || 2 times ;; 4 times ;; *8 times || Twice the points, and four times the steps since $\Delta t \propto (\Delta x)^2$.
# Pricing with a grid
::steps
V(T, S) &= \text{payoff} || Start at expiry
V(t, 0),&\ V(t, S_{\max}) \text{ known} || Conditions at the edges
\text{step backwards to today} & || Use any of the three schemes
\text{American} &: \ V = \max(V,\ \text{payoff}) \text{ at every node} || One extra line
**Grid or simulation?** Grids win with one or two assets, for American options and for smooth Greeks. Simulation wins with many assets or payoffs that depend on the path.
::fill Your turn
? $\alpha = 0.25$ and the three old values are 0, 100, 0. The new middle value? = 50 || $(1 - 0.5) \times 100$.
? With $\alpha = 0.7$, what's the new middle value? = -40 || Heat can't be negative. That's the explosion starting.
? $f(1.1) = 3.32$, $f(1) = 3$, $f(0.9) = 2.70$. $f''(1)$? = 2 || $\frac{0.02}{0.01}$.
`);
