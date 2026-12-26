/* Chapter 4: probability theory. */
addDeep(String.raw`
@@ events
goal: Turn a sentence into sets ;; Use complements and overlaps without double counting ;; Answer by symmetry before calculating
need: Set symbols || $A \cup B$ means A **or** B or both. $A \cap B$ means A **and** B. $A^c$ means **not** A. $P(A)$ is the chance of A.
# Start with the list
An **outcome** is one complete result. The **sample space** is the full list. An **event** is a set of outcomes. If all outcomes are equally likely, a probability is just counting.
::graph dice e=sum t=7 | The sample space for two dice: 36 equally likely squares. Pick an event and count its squares.
::predict Two dice. Which is likelier, a total of 9 or a total of 10? || They're equal ;; *9 ;; 10 || 9 comes from (3,6), (4,5), (5,4), (6,3): 4 squares. 10 comes from (4,6), (5,5), (6,4): 3 squares. (4,6) and (6,4) are different outcomes.
# The rules
::key Rules that never change
$0 \le P(A) \le 1$ and $P(\text{anything}) = 1$
$P(A^c) = 1 - P(A)$
$P(A \cup B) = P(A) + P(B) - P(A \cap B)$
::graph overlap a=0.5 b=0.3 s=0.3 | Two events as bars, with an overlap you can slide. Adding the two chances counts the overlap twice, so take it off once.
::steps How big can the overlap be?
P(A \cup B) &\le 1 || It's a probability
P(A) + P(B) - P(A \cap B) &\le 1 || Substitute
P(A \cap B) &\ge P(A) + P(B) - 1 || The least overlap
P(A \cap B) &\le \min(P(A), P(B)) || It can't be bigger than either event
::ex Two bad events || Loan A defaults with chance 40% and loan B with 70%. What range could the chance of **both** take?
At least $0.4 + 0.7 - 1 = 10\%$ and at most $40\%$. If they were independent it would be 28%. You can't say more without knowing how they move together, and that gap is where credit models live.
? $P(A) = 0.6$ and $P(B) = 0.8$. What's the smallest possible $P(A \cap B)$? || = 0.4 || $0.6 + 0.8 - 1$.
# "At least one" means "not none"
::steps At least one six in four rolls
P(\text{no six in one roll}) &= \tfrac56 || Complement of a six
P(\text{no six in four}) &= \left(\tfrac56\right)^4 = 0.482 || Independent rolls multiply
P(\text{at least one}) &= 1 - 0.482 = 0.518 || Complement again
%% near(1-(5/6)**4,.5177,1e-4)

# Symmetry: the chance without the count
::ex Dealt a card each || You and a friend draw one card each from a 52-card deck without putting it back. What's the chance yours has the higher rank?
::steps
P(\text{same rank}) &= \dfrac{3}{51} = \dfrac1{17} || After yours, 3 of the 51 left match it
P(\text{you}) &= P(\text{friend}) || Swapping you two changes nothing
2P(\text{you}) &= 1 - \dfrac{1}{17} = \dfrac{16}{17} || One of three things happens
P(\text{you}) &= \dfrac{8}{17} || Halve it
%% F(sum(a//4>b//4 for a in range(52) for b in range(52) if a!=b),52*51)==F(8,17)

::ex Three players, one winner || Three people roll a die each, and the highest strictly wins. If the top is shared, they all roll again. What's each one's chance? A third. The rules treat all three alike and somebody wins in the end, so no counting is needed.
::trap
"Two outcomes, so 50-50" is the oldest mistake in probability. Outcomes must be **equally likely** before you count them.
::fill Your turn
? Three coins. The chance of exactly two heads? = 3/8 || HHT, HTH, THH out of 8.
? The chance of at least one tail in five flips? = 31/32 || $1 - \frac1{32}$.
? Two dice. The chance the larger number is exactly 4? = 7/36 ~0.001 || $4^2 - 3^2 = 7$ squares.

@@ geomprob
goal: Draw the region and measure it ;; Set up meeting and triangle problems ;; Use symmetry on a circle
# Probability as area
If a point is equally likely to be anywhere in a square of area 1, the chance it lands in a region is that region's area.
::ex Meeting for lunch || You and a friend each arrive at a random time between 12:00 and 1:00 and wait 15 minutes. What's the chance you meet?
::graph square f=meet t=0.25 | Your arrival along the bottom, your friend's up the side. You meet inside the band. Slide the waiting time.
::steps
\text{meet} &\iff |X - Y| \le \tfrac14 || In hours. This is a band round the diagonal
\text{miss} &= \text{two triangles with sides } \tfrac34 || The two corners outside the band
P(\text{miss}) &= 2 \times \tfrac12 \times \left(\tfrac34\right)^2 = \tfrac9{16} || Area of both
P(\text{meet}) &= 1 - \tfrac9{16} = \tfrac7{16} || Complement
%% F(1)-F(9,16)==F(7,16)

? If you'd each wait 30 minutes instead, what's the chance? || = 0.75 || $1 - \left(\frac12\right)^2$.
# Broken sticks
::ex Can they make a triangle? || Break a stick of length 1 at two random points. What's the chance the three pieces form a triangle?
Three lengths make a triangle exactly when **none is longer than half**.
::graph square f=tri | The two break points. In the shaded parts, no piece is longer than a half.
::steps
\text{say } x < y &: \ \text{pieces } x,\ y - x,\ 1 - y || Work in the upper triangle, area $\frac12$
x < \tfrac12,&\quad y - x < \tfrac12,\quad y > \tfrac12 || No piece over a half
\text{area} &= \tfrac18 || A small triangle with sides $\frac12$
P &= \dfrac{1/8}{1/2} = \tfrac14 || As a share of the upper triangle
::predict Break the stick once at random, then break the **longer** piece at random. Is a triangle more or less likely than 1/4? || Less ;; The same ;; *More || You never waste the second break on the short piece. The answer is $2\ln2 - 1 = 0.386$.
%% near(si.quad(lambda x:(x/(1-x)),0,.5)[0]*2,2*log(2)-1,1e-6)

# Points on a circle
::ex All in one half || Four points land at random on a circle. What's the chance that all four fit inside some half circle?
Start from one point and go clockwise. Say the event "the other three all lie in the half circle clockwise from here". For each starting point the chance is $\left(\frac12\right)^3 = \frac18$.
::steps
A_i &= \text{the rest are within half a turn clockwise of point } i || One event for each point
P(A_i) &= \left(\tfrac12\right)^{3} = \tfrac18 || Three independent points
A_i \cap A_j &= \varnothing || Only the most anticlockwise point can work, so no two happen together
P &= 4 \times \tfrac18 = \tfrac12 || Add them. In general it's $n/2^{n-1}$
%% F(4,8)==F(1,2)

? For 6 points, what's the chance they all fit in a half circle? || = 0.1875 || $6/32$.
# Products and sums
::graph square f=sum t=0.6 | X + Y below a line. For small totals the region is a triangle with area half of t squared.
::ex A product || $X$ and $Y$ are random between 0 and 1. What's the chance $XY < \frac14$?
Below $x = \frac14$ every $y$ works. After that you need $y < \frac1{4x}$. So the area is $\frac14 + \int_{1/4}^1\frac{1}{4x}dx = \frac14 + \frac14\ln4 = 0.597$.
%% near(.25+.25*log(4),.5966,1e-4)
::fill Your turn
? $P(X + Y < 0.6)$? = 0.18 || $\frac12 \times 0.36$.
? $P(X < Y^2)$? = 1/3 ~0.002 || $\int_0^1y^2dy$.
? A coin of diameter 2 cm lands on a floor of 5 cm tiles. The chance it touches no line? = 0.36 || Its centre must land in a 3 by 3 square out of 5 by 5.

@@ counting
goal: Decide "does order matter?" first ;; Derive the formula for combinations ;; Count hands of cards without double counting
# Multiply the choices
If one choice has $a$ options and the next has $b$ whatever you picked first, there are $a \times b$ ways.
::steps Orders and hands
\text{arrange } n \text{ things} &= n(n-1)(n-2)\cdots1 = n! || $n$ choices, then $n - 1$, and so on
\text{arrange } k \text{ of } n &= n(n-1)\cdots(n-k+1) = \dfrac{n!}{(n-k)!} || Stop after $k$ choices
\text{each group of } k &\text{ was counted } k!\text{ times} || Once for every order of the same $k$ things
\binom nk &= \dfrac{n!}{k!(n-k)!} || Divide by $k!$
::graph pascal n=6 k=2 | Each entry is the sum of the two above it. To choose k from n, either the last item is in or it's out.
::steps Why Pascal's rule holds
\text{the last item is in} &: \binom{n-1}{k-1} || Choose the other $k - 1$ from the rest
\text{the last item is out} &: \binom{n-1}{k} || Choose all $k$ from the rest
\binom nk &= \binom{n-1}{k-1} + \binom{n-1}{k} || It's one or the other
# Counting by cases without overlap
::ex Two pairs || How many 5-card hands have exactly two pairs, such as K K 7 7 4?
::steps
\text{two ranks for the pairs} &: \binom{13}{2} = 78 || Together, because K and 7 play the same role
\text{suits for each pair} &: \binom42 \times \binom42 = 36 || 6 ways each
\text{fifth card} &: 44 || Any card of the other 11 ranks
\text{total} &= 78 \times 36 \times 44 = 123{,}552 || Multiply
P &= \dfrac{123552}{2598960} = 4.75\% || Divide by $\binom{52}5$
%% C(13,2)*36*44==123552 and near(123552/C(52,5),.0475,1e-4)

::predict If you choose the first pair's rank (13 ways) and then the second's (12 ways), your answer is... || Right ;; *Twice too big ;; Half as big || "Kings then sevens" and "sevens then kings" are the same hand.
::ex Full house || Here the ranks play **different** roles, so order counts: $13 \times \binom43 \times 12 \times \binom42 = 3744$, about 0.14%.
%% 13*4*12*6==3744
# Paths, words and stars
::ex City blocks || You walk 6 blocks east and 4 north. How many shortest routes?
Each route is a word with six E's and four N's. Choose where the N's go: $\binom{10}4 = 210$.
::ex Sharing identical things || How many ways can 8 identical £1 coins be shared among 3 people?
Draw 8 stars and 2 bars, such as ★★★|★|★★★★. Choose where the bars go: $\binom{10}{2} = 45$.
%% C(10,2)==45 and C(10,4)==210
? How many ways if each person must get at least one? || = 21 || Hand out one each first. Then share 5: $\binom72$.
%% C(7,2)==21
::fill Your turn
? $\binom{8}{3}$? = 56 || $\frac{8 \times 7 \times 6}{6}$.
? How many different 'words' use the letters of LEVEL? = 30 || $\frac{5!}{2!\,2!}$.
? A committee of 2 women and 2 men from 5 women and 4 men? = 60 || $10 \times 6$.

@@ counting2
goal: Use inclusion and exclusion with a clear head ;; Count arrangements where nothing is in its place ;; Turn counting into recursion
need: Binomial theorem || $(x + y)^n = \sum_k\binom nk x^ky^{n-k}$. Each term picks $x$ from $k$ of the $n$ brackets. Setting $x = y = 1$ gives $\sum\binom nk = 2^n$.
# Add, take away, add back
::steps Three events
P(A \cup B \cup C) &= P(A) + P(B) + P(C) || Pairs are counted twice, the triple three times
&\quad - P(AB) - P(AC) - P(BC) || Take pairs off. Now the triple is counted $3 - 3 = 0$ times
&\quad + P(ABC) || So add it back once
::ex Divisible by something || How many of 1 to 300 are divisible by 2, 3 or 5?
$150 + 100 + 60 - 50 - 30 - 20 + 10 = 220$. So 80 aren't. Check: $300 \times \frac12 \times \frac23 \times \frac45 = 80$.
%% sum(n%2==0 or n%3==0 or n%5==0 for n in range(1,301))==220
# Nothing in its place
::ex Shuffled coats || Five people collect coats at random. What's the chance nobody gets their own?
::graph incexc n=5 | Each term over- or undershoots by less than the last. The chance that at least one is right closes in on 1 − 1/e.
::steps
P(\text{person } i \text{ is right}) &= \tfrac1n || And there are $n$ of them, adding to 1
\text{pairs} &: \binom n2\dfrac{1}{n(n-1)} = \dfrac1{2!} || Both right
\text{triples} &: \binom n3\dfrac{1}{n(n-1)(n-2)} = \dfrac1{3!} || All three right
P(\text{at least one}) &= 1 - \dfrac1{2!} + \dfrac1{3!} - \dfrac{1}{4!} + \cdots || Inclusion and exclusion
P(\text{none}) &= \dfrac{1}{2!} - \dfrac1{3!} + \dfrac1{4!} - \dfrac1{5!} = \dfrac{44}{120} || For $n = 5$: 0.3667
P(\text{none}) &\to \e^{-1} \approx 0.3679 || The series for $\e^{-1}$. It barely depends on $n$
%% sum(all(p[i]!=i for i in range(5)) for p in itertools.permutations(range(5)))==44

::predict With 500 coats, the chance nobody gets their own is... || Nearly 0 ;; *Still about 37% ;; Nearly 1 || More people means more chances to match, but each is less likely. The two effects cancel.
# Counting with recursion
::ex Steps || You climb 9 steps, taking 1, 2 or 3 at a time. How many ways?
Look at the **last** move. It came from 1, 2 or 3 below, so $f(n) = f(n-1) + f(n-2) + f(n-3)$. With $f(0) = 1$: 1, 1, 2, 4, 7, 13, 24, 44, 81, **149**.
%% (lambda f:[f.append(f[-1]+f[-2]+f[-3]) for _ in range(7)] and f[9])([1,1,2])==149
# Locks and shared secrets
::ex Any four of seven || A vault must open only if at least 4 of 7 directors are present. How many locks are needed, and how many keys does each hold?
::steps
\text{each group of 3} &\text{ must miss some lock} || Three alone can't open it
\text{different groups} &\text{ miss different locks} || Two different groups of 3 together make at least 4, who must open it
\text{locks} &= \binom73 = 35 || One for each group of 3
\text{keys for lock of group } G &: \ \text{the 4 not in } G || Everyone outside the group holds that key
\text{keys each} &= \binom63 = 20 || Groups of 3 that don't include you
%% C(7,3)==35 and C(6,3)==20

# Draws and brackets
::ex Meeting in a knockout || 16 players of known strength, where the better always wins, are drawn at random in a knockout. What's the chance the best two meet in the final?
The best is somewhere in one half. The second best is equally likely in any of the other 15 places, and 8 are in the other half. So $\frac8{15}$. For $2^n$ players it's $\frac{2^{n-1}}{2^n - 1}$, just over a half.
::fill Your turn
? How many derangements of 4 things? = 9 || $24\left(\frac12 - \frac16 + \frac1{24}\right)$.
? How many ways to tile a 2 × 7 strip with dominoes? = 21 || $f(n) = f(n-1) + f(n-2)$: 1, 2, 3, 5, 8, 13, 21.
? 32 players. The chance the best two meet in the final? = 16/31 ~0.001 || 16 of the other 31 places.

@@ collisions
goal: Estimate a birthday problem in your head ;; Explain why the last coupons take longest ;; Count expected pairs
# People, or pairs?
::graph birthday n=23 d=365 | The chance that at least two people share a birthday. It passes one half at 23. The dashed line is the shortcut you'll derive.
::predict How many people do you need for a better-than-even chance of a shared birthday? || 183 ;; 57 ;; *23 || Count **pairs**, not people. With 23 people there are 253 pairs.
::steps Exact, then approximate
P(\text{all different}) &= \dfrac{365}{365} \cdot \dfrac{364}{365} \cdot \dfrac{363}{365} \cdots || Each new person avoids everyone before
&= \prod_{i=0}^{n-1}\left(1 - \dfrac{i}{365}\right) || Tidy
&\approx \prod \e^{-i/365} = \e^{-n(n-1)/(2 \times 365)} || Because $1 - x \approx \e^{-x}$ for small $x$
\tfrac12 &= \e^{-n^2/730} || Set it to a half
n &\approx \sqrt{730\ln2} \approx 22.5 || In general, about $1.18\sqrt d$
%% near(sqrt(730*log(2)),22.49,.01) and near(1-math.prod(1-i/365 for i in range(23)),.5073,1e-4)

::ex Trade ids || A system gives each trade a random 32-bit id. After how many trades is a clash more likely than not?
$1.18 \times \sqrt{2^{32}} = 1.18 \times 65536 \approx 77{,}000$. A busy desk does that in a day. It's why ids are 128 bits long.
? About how many people for an even chance that two share a birthday **month**, by the shortcut? Round to the nearest whole number. || = 4 ~0.5 || $1.18\sqrt{12} = 4.1$. (Exactly, 5 are needed.)
# Collecting the set
::graph coupon n=10 | The average wait for each new coupon. The last one alone takes N packs.
::steps The coupon collector
\text{holding } k \text{ of } N &: \ P(\text{new}) = \dfrac{N-k}{N} || The next pack is new with this chance
\text{average wait} &= \dfrac{N}{N-k} || Mean of a geometric wait
E[T] &= N\left(\dfrac1N + \dfrac1{N-1} + \cdots + 1\right) || Add the waits
&= N\left(1 + \tfrac12 + \cdots + \tfrac1N\right) \approx N(\ln N + 0.577) || The harmonic sum
N = 6 &: \ 6 \times 2.45 = 14.7 || Rolls to see every face of a die
%% near(6*sum(1/k for k in range(1,7)),14.7)

::ex How many different so far? || After 10 rolls, how many different faces do you expect to have seen?
Use an indicator for each face. A face is missing with chance $\left(\frac56\right)^{10} = 0.1615$, so the answer is $6(1 - 0.1615) = 5.03$.
%% near(6*(1-(5/6)**10),5.03,.01)
# Expected number of clashes
The number of matching pairs has average $\binom n2\frac1d$. For 23 people that's $\frac{253}{365} = 0.69$. The chance of none is about $\e^{-0.69} = 0.5$. That's a Poisson approximation, and it's the fastest way to answer any "is there a coincidence?" question.
::fill Your turn
? Expected number of matching pairs among 50 people? = 3.36 ~0.01 || $\frac{1225}{365}$.
? Expected rolls to see all 4 faces of a four-sided die? = 8.33 ~0.01 || $4\left(1 + \frac12 + \frac13 + \frac14\right)$.
? Of 100 people in 100 random rooms, how many rooms are empty on average? = 36.6 ~0.3 || $100(0.99)^{100}$.

@@ bayes
goal: Condition by shrinking the sample space ;; Run Bayes as a table or as odds ;; Explain base rates in one sentence
# Zoom in
$P(A \mid B)$ means: throw away every outcome where B didn't happen, and ask how much of what's left is A.
::key Conditional probability
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$$
So $P(A \cap B) = P(A \mid B)P(B)$. And A and B are **independent** when $P(A \mid B) = P(A)$.
::ex Two similar sentences || A family has two children. (a) The older is a girl. (b) At least one is a girl. What's the chance both are girls?
::steps
\text{all} &: \ GG,\ GB,\ BG,\ BB || Older first, equally likely
\text{(a) keeps} &: \ GG,\ GB || Older is a girl
P(GG \mid a) &= \tfrac12 || One of two
\text{(b) keeps} &: \ GG,\ GB,\ BG || Only BB is ruled out
P(GG \mid b) &= \tfrac13 || One of three
The two sentences rule out different things. **Always ask exactly what you were told, and how you came to be told it.**
# Bayes as a picture
::graph bayes p=0.1 s=0.9 f=0.2 | A square cut by the prior. The coloured parts are flagged. The answer is the blue area over all the coloured area.
::steps Bayes' rule
P(H \mid E) &= \dfrac{P(H \cap E)}{P(E)} || Definition
P(H \cap E) &= P(E \mid H)P(H) || The blue area
P(E) &= P(E \mid H)P(H) + P(E \mid H^c)P(H^c) || Total probability: blue plus red
P(H \mid E) &= \dfrac{P(E \mid H)P(H)}{P(E \mid H)P(H) + P(E \mid H^c)P(H^c)} || Put them together
::ex A fraud alarm || 1 transaction in 1,000 is fraud. An alarm catches 99% of fraud and wrongly flags 2% of honest ones. It rings. What's the chance it's fraud?
Imagine 100,000 transactions. 100 are fraud and 99 of those are flagged. 99,900 are honest and 1,998 are flagged. So $\frac{99}{99 + 1998} = 4.7\%$.
%% near(99/(99+1998),.0472,1e-4)
::predict What would raise that 4.7% most? || Catching 100% instead of 99% of fraud ;; *Halving the false alarms from 2% to 1% || The first gives 4.8%. The second gives 9.0%. When something is rare, false alarms are what matter.
# Odds: the fast way
::key Bayes in odds
posterior odds = prior odds × likelihood ratio
where the likelihood ratio is $\dfrac{P(E \mid H)}{P(E \mid H^c)}$. Several independent clues just multiply.
::ex Biased coin || A drawer has 9 fair coins and 1 that always lands heads. You pick one, flip it 5 times, and get 5 heads. What's the chance it's the trick coin?
Prior odds 1 : 9. Each head multiplies by $\frac{1}{1/2} = 2$. Five heads give $2^5 = 32$. Odds $32 : 9$, so the chance is $\frac{32}{41} = 78\%$.
? In that example, after how many heads in a row is the trick coin more likely than not? || = 4 || $2^4 = 16 > 9$.
# The host who knows
::ex Three boxes || A prize is in one of three boxes. You pick one. The host, who knows where it is, always opens a different, empty box and offers a swap. Swap or stay?
::steps Suppose you picked box 1 and box 3 was opened
\text{prize in 1} &: \ \tfrac13 \times \tfrac12 = \tfrac16 || The host could open 2 or 3
\text{prize in 2} &: \ \tfrac13 \times 1 = \tfrac13 || The host had to open 3
\text{prize in 3} &: \ \tfrac13 \times 0 = 0 || The host never shows the prize
P(\text{prize in 2}) &= \dfrac{1/3}{1/6 + 1/3} = \tfrac23 || So swap
If the host opened a box **at random** and it happened to be empty, the middle line would be $\frac13 \times \frac12$ and swapping would make no difference. Same picture, different process.
? 10 boxes, one prize. You pick one and the host opens 8 empty ones. What's the chance if you swap? || = 0.9 || Your box keeps its 1 in 10.
::fill Your turn
? 1% prior, 95% true-positive rate, 5% false-positive rate. The posterior? = 0.161 ~0.002 || $\frac{0.0095}{0.0095 + 0.0495}$.
? Two dice total at least 10. The chance of at least one 6? = 5/6 ~0.002 || 6 squares: (4,6), (5,5), (5,6), (6,4), (6,5), (6,6). Five have a 6.
? Two independent clues have ratios 3 and 4, and the prior odds are 1 to 6. The posterior chance? = 2/3 ~0.002 || Odds 12 : 6.

@@ branching
goal: Write a problem in terms of itself ;; Get a fair result from an unfair coin ;; Solve ruin and extinction problems
# Condition on the first thing that happens
Many games restart. After one step you're facing the same game, or a slightly different one. So write $p = $ (what the first step gives) and solve.
::ex Taking turns || Ann and Bo take turns rolling a die, Ann first. The first six wins. What's Ann's chance?
::steps
p &= \tfrac16 + \tfrac56 \times \tfrac56 \times p || Win now, or both miss and we're back at the start
p\left(1 - \tfrac{25}{36}\right) &= \tfrac16 || Collect $p$
p &= \tfrac16 \times \tfrac{36}{11} = \tfrac6{11} || Going first is worth a little
%% F(1,6)/(1-F(25,36))==F(6,11)

# Fair from unfair, and back
::ex An unfair coin || A coin lands heads with unknown chance $p$. How do you use it to make a fair choice?
Flip it **twice**. HT and TH each have chance $p(1 - p)$. Call HT "yes" and TH "no", and if you get HH or TT, start again.
::steps How many flips does that take?
P(\text{decided in a pair}) &= 2p(1-p) || HT or TH
E[\text{pairs}] &= \dfrac{1}{2p(1-p)} || A geometric wait
E[\text{flips}] &= \dfrac{1}{p(1-p)} || Two flips a pair. For $p = 0.7$ it's 4.76
%% near(1/.21,4.76,.01)

::ex Order the matches || You must win two games in a row out of three. You alternate between a strong and a weak opponent. Would you rather play strong-weak-strong or weak-strong-weak?
Let your chances be $s$ (small) and $w$ (large). You must win the **middle** game either way. SWS: $w(s + s - s^2) = sw(2 - s)$. WSW: $s(w + w - w^2) = sw(2 - w)$. Since $s < w$, the first is bigger. Play the strong one twice.
# First to the wall
::graph ruin p=0.48 N=20 i=0.5 | The chance of reaching the target before going broke. A tiny edge against you bends the line a long way down.
::steps Gambler's ruin
u_i &= p\,u_{i+1} + q\,u_{i-1} || $u_i$ is the chance of reaching $N$ from $i$. Condition on one bet
p(u_{i+1} - u_i) &= q(u_i - u_{i-1}) || Write $u_i = pu_i + qu_i$ and rearrange
d_{i+1} &= \tfrac qp\,d_i || The gaps form a geometric sequence
u_i &= d_1\left(1 + r + \cdots + r^{i-1}\right),\ r = \tfrac qp || Add the gaps, from $u_0 = 0$
u_i &= \dfrac{1 - r^i}{1 - r^N} || Fix $d_1$ with $u_N = 1$
\text{fair game} &: \ u_i = \dfrac iN || When $r = 1$ every gap is equal
::predict You have £10 and want £20, betting £1 at a time with a 48% chance on each. What's your chance? || 48% ;; 40% ;; *31% || $r = \frac{0.52}{0.48} = 1.083$ and $\frac{1 - r^{10}}{1 - r^{20}} = 0.31$. Many small bets let the edge grind you down. One bold bet of £10 gives 48%.
%% (lambda r:near((1-r**10)/(1-r**20),.3099,1e-3))(.52/.48)

# Families that die out
::ex Splitting cells || Each cell independently leaves 0, 1 or 2 cells with chances $\frac14, \frac14, \frac12$. What's the chance the line eventually dies out, starting from one?
::steps
x &= \tfrac14 + \tfrac14x + \tfrac12x^2 || For the line to die, every child's line must die
2x^2 - 3x + 1 &= 0 || Multiply by 4 and collect
(2x - 1)(x - 1) &= 0 || Factorise
x &= \tfrac12 || Take the smaller root, because children average 1.25, more than one each
If the average number of children is 1 or less, the only answer is $x = 1$: it always dies out in the end.
::fill Your turn
? Take turns flipping a coin, first head wins. The first player's chance? = 2/3 ~0.002 || $p = \frac12 + \frac14p$.
? Fair game, you have £3 and stop at £12 or 0. Your chance of £12? = 0.25 || $3/12$.
? Cells leave 0 or 2 with chances 0.3 and 0.7. The chance of dying out? = 3/7 ~0.002 || $0.7x^2 - x + 0.3 = 0$ has roots 1 and $\frac37$.

@@ distributions
goal: Recognise each distribution from its story ;; Derive the mean and variance of the big ones ;; Swap one for another safely
need: Two series || $1 + x + x^2 + \cdots = \frac1{1-x}$ and $1 + \lambda + \frac{\lambda^2}{2!} + \cdots = \e^\lambda$.
# Five stories
- **Bernoulli:** one try, success or not. Mean $p$, variance $p(1-p)$.
- **Binomial:** how many successes in $n$ tries. Mean $np$, variance $np(1-p)$.
- **Geometric:** how many tries until the first success. Mean $\frac1p$, variance $\frac{1-p}{p^2}$.
- **Negative binomial:** how many tries until the $r$th success. $r$ times both of those.
- **Poisson:** how many rare events in a fixed time. Mean $\lambda$, variance $\lambda$.
::graph dist d=binom n=10 p=0.3 | The binomial. Slide p towards 0 or 1 and the shape leans over. Slide n up and it becomes a bell.
::steps Where the binomial comes from
P(\text{one order with } k \text{ wins}) &= p^k(1-p)^{n-k} || Independent tries multiply
\text{number of orders} &= \binom nk || Choose which tries win
P(X = k) &= \binom nkp^k(1-p)^{n-k} || Multiply
E[X] &= p + p + \cdots + p = np || $X$ is a sum of $n$ one-or-zero tries
\Var(X) &= np(1-p) || Independent, so variances add
? A trader is right 55% of the time, independently. Over 100 trades, what's the standard deviation of the number right? || = 4.97 ~0.02 || $\sqrt{100 \times 0.55 \times 0.45}$.
# Waiting times forget
::graph dist d=geom p=0.25 | The geometric. Each bar is the same fraction of the one before.
::steps The mean wait
E[T] &= 1 + (1 - p)E[T] || One try happens for sure. If it fails, start again
p\,E[T] &= 1 || Collect
E[T] &= \dfrac1p || Six rolls on average for a six
::predict You've flipped 5 tails in a row with a fair coin. How many more flips until a head, on average? || 1, a head is due ;; *2 ;; 3 || The coin has no memory: $P(T > 5 + k \mid T > 5) = P(T > k)$. Only the geometric (and its continuous twin, the exponential) has this property.
# The Poisson is a binomial in disguise
::steps Many tries, each rarely a success
P(X = k) &= \binom nk\left(\dfrac\lambda n\right)^k\left(1 - \dfrac\lambda n\right)^{n-k} || Binomial with $p = \lambda/n$
\binom nk\dfrac{1}{n^k} &\to \dfrac{1}{k!} || $n(n-1)\cdots$ is close to $n^k$ for large $n$
\left(1 - \dfrac\lambda n\right)^{n} &\to \e^{-\lambda} || The compounding limit
P(X = k) &\to \dfrac{\lambda^k}{k!}\e^{-\lambda} || That's the Poisson
::graph dist d=pois l=3 | The Poisson. Its mean and variance are the same number.
::ex Defaults || A book has 200 loans, each with a 1% chance of default, independent. What's the chance of 5 or more defaults?
$\lambda = 2$. $P(0..4) = \e^{-2}\left(1 + 2 + 2 + \frac43 + \frac23\right) = 0.947$, so 5.3%. The exact binomial gives 5.2%. If the defaults move together, the true chance is far higher, which is the lesson of 2008.
%% near(1-st.poisson.cdf(4,2),.0527,1e-4) and near(1-st.binom.cdf(4,200,.01),.0517,2e-4)

# Without replacement
Drawing from a small pool without putting back gives the **hypergeometric**: $P(k) = \binom Kk\binom{N-K}{n-k}\big/\binom Nn$. The mean is still $n\frac KN$, but the variance is smaller by the factor $\frac{N-n}{N-1}$, because each draw uses up some of the uncertainty.
::fill Your turn
? 10 questions with 4 options each, all guesses. The expected score? = 2.5 || $np$.
? The variance of the rolls needed to get a six? = 30 || $\frac{5/6}{1/36}$.
? Poisson with mean 2. The chance of 0? = 0.135 ~0.001 || $\e^{-2}$.
? Average rolls to get three sixes in total? = 18 || Three waits of 6.

@@ continuous
goal: Read a density as probability per unit ;; Find means and percentiles by integrating ;; Transform one variable into another
# Density is not probability
::graph dist d=normal | Area is probability. The height is only "probability per unit", and it can be bigger than 1.
::key Density and distribution
$P(a \le X \le b) = \int_a^bf(x)\,dx$, with total area 1.
$F(x) = P(X \le x)$ is the area so far, so $f = F'$.
$E[X] = \int xf(x)\,dx$ and $\Var(X) = E[X^2] - E[X]^2$.
::ex A made-up density || $f(x) = c\,x(2 - x)$ on $0 \le x \le 2$. Find $c$, the mean and the variance.
::steps
\int_0^2(2x - x^2)\dd x &= 4 - \tfrac83 = \tfrac43 || Area without $c$
c &= \tfrac34 || Total area must be 1
E[X] &= 1 || The shape is symmetric about 1
E[X^2] &= \tfrac34\int_0^2(2x^3 - x^4)\dd x = \tfrac34\left(8 - \tfrac{32}5\right) = \tfrac65 || Integrate
\Var(X) &= \tfrac65 - 1 = \tfrac15 || Mean of the square minus square of the mean
%% near(si.quad(lambda x:.75*x*x*x*(2-x),0,2)[0]-1,.2,1e-9)

# Three you'll meet daily
::steps Uniform on (a, b)
f &= \dfrac{1}{b - a},\quad E[X] = \dfrac{a+b}{2} || Flat, balanced in the middle
\Var(X) &= \int_{-w/2}^{w/2}\dfrac{x^2}{w}\dd x = \dfrac{w^2}{12},\ w = b - a || Shift the centre to 0 first
::steps Exponential with rate λ
P(T > t) &= \e^{-\lambda t} || The chance nothing has happened yet
f(t) &= \lambda\e^{-\lambda t} || Minus the slope of that
E[T] &= \int_0^\infty P(T > t)\dd t = \dfrac1\lambda || Area under the survival curve
P(T > s + t \mid T > s) &= \dfrac{\e^{-\lambda(s+t)}}{\e^{-\lambda s}} = \e^{-\lambda t} || It forgets how long you've waited
::steps Normal, in standard units
Z &= \dfrac{X - \mu}{\sigma} || How many standard deviations from the mean
P(|Z| < 1) = 68\%,&\quad P(|Z| < 2) = 95.4\% || Learn these
P(Z > 1.645) = 5\%,&\quad P(Z > 2.326) = 1\% || And these, for VaR
%% near(st.norm.ppf(.95),1.645) and near(st.norm.ppf(.99),2.326)

::predict Bulbs last an exponential time with mean 1,000 hours. One has already burned for 3,000. How much longer, on average? || 0 ;; *1,000 hours ;; 500 hours || No memory. That's also why the exponential is a bad model for things that wear out.
# Changing the variable
::ex Squaring a uniform || $U$ is uniform on (0, 1) and $Y = U^2$. What's the density of $Y$?
::steps
P(Y \le y) &= P(U \le \sqrt y) = \sqrt y || Always go through the distribution function
f_Y(y) &= \dfrac{1}{2\sqrt y} || Differentiate
E[Y] &= \int_0^1u^2\dd u = \tfrac13 || You don't need $f_Y$ for the mean
::key The inverse trick
If $F$ is any distribution function and $U$ is uniform, then $F^{-1}(U)$ has distribution $F$.
For the exponential: $T = -\dfrac{\ln U}{\lambda}$. That's how computers make random waiting times.
? $U = 0.2$ and $\lambda = 2$. What's $T = -\ln(U)/\lambda$? || = 0.805 ~0.002 || $\frac{1.609}{2}$.
::fill Your turn
? $f(x) = 3x^2$ on (0, 1). $E[X]$? = 0.75 || $\int3x^3$.
? The median of an exponential with mean 10? = 6.93 ~0.01 || $10\ln2$.
? Variance of a uniform on (2, 8)? = 3 || $\frac{36}{12}$.
? $X \sim N(100, 15^2)$. $P(X > 130)$, to 3 decimal places? = 0.023 ~0.001 || $Z > 2$.

@@ poissonproc
goal: Move between counts and waits ;; Split and merge streams of events ;; Explain why your bus is always late
# One process, three views
Events happen at a steady rate $\lambda$, and the number in one stretch of time tells you nothing about any other.
::key Poisson process with rate λ
**Counts:** the number in time $t$ is Poisson with mean $\lambda t$.
**Waits:** each gap is exponential with mean $\frac1\lambda$, independent of the others.
**The $n$th event:** the sum of $n$ gaps, a gamma with mean $\frac n\lambda$.
::steps Counts tell you the waits
P(\text{first gap} > t) &= P(\text{no events in } t) || Two ways to say the same thing
&= \dfrac{(\lambda t)^0}{0!}\e^{-\lambda t} = \e^{-\lambda t} || Poisson with $k = 0$
&\Rightarrow \text{the gap is exponential} || That's its survival function
? Orders arrive at 3 a minute. What's the chance of none in the next 30 seconds? || = 0.223 ~0.001 || $\e^{-1.5}$.
::ex Changing the time window || The chance of seeing at least one shooting star in an hour is 64%. What about in 20 minutes?
Not 21%. The chance of **none** multiplies: $0.36 = x^3$, so $x = 0.711$ and the answer is 28.9%.
%% near(1-.36**(1/3),.2886,1e-4)
# The long gap finds you
::graph buses x=47 | Random buses. Slide your arrival time. Long gaps cover more of the line, so you land in one more often.
::predict Buses come at random, 10 minutes apart on average. You turn up at a random moment. How long do you wait, on average? || 5 minutes ;; *10 minutes || The process has no memory, so from any moment the wait is exponential with mean 10. The gap you land in averages 20.
::steps For any timetable
P(\text{land in a gap of length } x) &\propto x\,f(x) || Longer gaps catch more people
E[\text{your gap}] &= \dfrac{E[X^2]}{E[X]} || Weighted average
E[\text{wait}] &= \dfrac{E[X^2]}{2E[X]} || Half of it on average
\text{exact 10-minute gaps} &: \ \dfrac{100}{20} = 5 || No randomness, so 5
\text{exponential, mean 10} &: \ \dfrac{200}{20} = 10 || $E[X^2] = 2 \times 10^2$
# Splitting and merging
Mark each event red with chance $p$, independently. Then the reds are a Poisson process with rate $\lambda p$ and the others one with rate $\lambda(1-p)$, and the two are **independent**. In reverse, merging two independent streams adds the rates.
::ex Who's first? || Buy orders come at 4 a minute and sell orders at 6. What's the chance the next order is a buy? And that the next **two** are both buys?
The race between exponentials is won in proportion to the rates: $\frac{4}{4 + 6} = 0.4$. No memory, so $0.4^2 = 0.16$.
::steps Why the race goes by rates
P(A < B) &= \int_0^\infty\lambda_A\e^{-\lambda_At}\,\e^{-\lambda_Bt}\dd t || A happens at $t$ and B hasn't yet
&= \dfrac{\lambda_A}{\lambda_A + \lambda_B} || One exponential integral
# Given how many, where are they?
If you know exactly $n$ events fell in $(0, T)$, their times are just $n$ independent uniform points, sorted.
? You're told exactly one trade happened in an hour. What's the chance it came in the first 15 minutes? || = 0.25 || Uniform over the hour.
::fill Your turn
? Rate 2 an hour. The expected time of the 5th event, in hours? = 2.5 || $5/2$.
? Rate 10 an hour, 30% are errors. The expected errors in 2 hours? = 6 || $10 \times 0.3 \times 2$.
? Three servers finish at rates 1, 2 and 3 a minute. The average time to the first finish, in minutes? = 1/6 ~0.001 || Rates add to 6.

@@ mgf
goal: Build a function whose slopes are the moments ;; Find $E[Z^4]$ and $E[\e^X]$ without heavy integrals ;; Add independent variables by multiplying
# One function, every moment
::steps
M(t) &= E[\e^{tX}] || The moment generating function
&= E\left[1 + tX + \tfrac{t^2X^2}{2!} + \cdots\right] || Expand the exponential
&= 1 + tE[X] + \tfrac{t^2}{2!}E[X^2] + \cdots || Average each term
M'(0) &= E[X],\quad M''(0) = E[X^2] || Differentiate and put $t = 0$
::ex The normal || You showed in the polar lesson that $E[\e^{tZ}] = \e^{t^2/2}$ for a standard normal. Read off its moments.
::steps
\e^{t^2/2} &= 1 + \tfrac{t^2}{2} + \tfrac{t^4}{8} + \tfrac{t^6}{48} + \cdots || Expand
\text{coefficient of } t^n &= \dfrac{E[Z^n]}{n!} || From the line above
E[Z] = E[Z^3] &= 0 || No odd powers
E[Z^2] &= 2! \times \tfrac12 = 1 || As it should be
E[Z^4] &= 4! \times \tfrac18 = 3 || The number that defines "fat tails"
E[Z^6] &= 6! \times \tfrac1{48} = 15 || The pattern is $1 \times 3 \times 5 \times \cdots$
%% near(st.norm.moment(4),3,1e-9) and near(st.norm.moment(6),15,1e-9)

::predict $E[Z^4]$ for returns on a share index, scaled to have variance 1, is usually... || Below 3 ;; About 3 ;; *Well above 3 || Real daily returns have a value like 6 to 20. The excess over 3 is called kurtosis, and it's the size of the fat tails.
# The lognormal mean
::steps
X &\sim N(\mu, \sigma^2) \Rightarrow X = \mu + \sigma Z || Standardise
E[\e^{X}] &= \e^\mu E[\e^{\sigma Z}] || Pull out the constant
&= \e^{\mu + \sigma^2/2} || Use $t = \sigma$
That extra $\frac{\sigma^2}2$ is everywhere in finance. A share whose log-return has mean $\mu$ grows on average at $\mu + \frac{\sigma^2}2$. So if the average growth is $r$, the log-return must drift at $r - \frac{\sigma^2}{2}$.
? Log-returns are $N(0, 0.2^2)$. What's the average of $\e^X$? || = 1.0202 ~0.0002 || $\e^{0.02}$.
# Sums become products
If $X$ and $Y$ are independent, $E[\e^{t(X+Y)}] = E[\e^{tX}]E[\e^{tY}]$.
::steps Adding normals
M_{X+Y}(t) &= \e^{\mu_1t + \sigma_1^2t^2/2}\,\e^{\mu_2t + \sigma_2^2t^2/2} || Multiply
&= \e^{(\mu_1+\mu_2)t + (\sigma_1^2+\sigma_2^2)t^2/2} || Add the powers
&\Rightarrow N(\mu_1 + \mu_2,\ \sigma_1^2 + \sigma_2^2) || It's the function of a normal again
The same trick shows that Poissons add to a Poisson: $\e^{\lambda_1(\e^t - 1)}\e^{\lambda_2(\e^t-1)} = \e^{(\lambda_1+\lambda_2)(\e^t-1)}$.
::fill Your turn
? $M(t) = \frac{1}{1 - 2t}$. $E[X]$? = 2 || $M'(0)$. It's an exponential with mean 2.
? $X \sim N(0, 4)$. $E[X^4]$? = 48 || $3\sigma^4 = 3 \times 16$.
? $E[\e^{2Z}]$ to 2 decimal places? = 7.39 ~0.01 || $\e^{2}$.

@@ clt
goal: State the two big theorems precisely ;; Turn a sum into a z-score in your head ;; Know when they fail
# The average settles
::graph running n=1000 | Running averages of dice rolls. They wander, then settle, inside a band that narrows like one over the square root of n.
::steps Why the band is σ/√n
\Var(X_1 + \cdots + X_n) &= n\sigma^2 || Independent variances add
\Var(\bar X) &= \dfrac{n\sigma^2}{n^2} = \dfrac{\sigma^2}{n} || Dividing by $n$ divides the variance by $n^2$
\text{sd}(\bar X) &= \dfrac{\sigma}{\sqrt n} || To halve the error you need four times the data
::key Two theorems
**Law of large numbers:** $\bar X \to \mu$ as $n$ grows, if the mean exists.
**Central limit theorem:** $\dfrac{\bar X - \mu}{\sigma/\sqrt n} \to N(0, 1)$, if the variance is finite. Whatever shape you started with.
# Any shape becomes a bell
::graph sums n=1 d=skew | The exact distribution of a total of n rolls. Start lopsided, or with only 1s and 6s, and add rolls. The bell appears anyway.
::predict You add 30 rolls of a die that only shows 1 or 6. What does the total look like? || Two humps ;; *Nearly a bell ;; Flat || Only the mean and variance survive the adding. Everything else washes out.
::steps Why, in four lines
Y_i &= \dfrac{X_i - \mu}{\sigma},\quad Z_n = \dfrac{Y_1 + \cdots + Y_n}{\sqrt n} || Standardise
E[\e^{tZ_n}] &= \left(E[\e^{tY/\sqrt n}]\right)^n || Independent, so multiply
&= \left(1 + 0 + \dfrac{t^2}{2n} + \cdots\right)^n || Mean 0, variance 1, and the rest is tiny
&\to \e^{t^2/2} || The compounding limit. That's the normal's function
# Use it in your head
::ex 100 dice || Roll 100 dice. What's the chance the total is over 380?
::steps
\mu &= 350,\quad \sigma^2 = 100 \times \tfrac{35}{12} = 291.7 || Mean 3.5 and variance $\frac{35}{12}$ each
\sigma &= 17.1 || Square root
z &= \dfrac{380.5 - 350}{17.1} = 1.79 || Use 380.5, since totals are whole numbers
P &\approx 3.7\% || From the normal table
%% near(1-N((380.5-350)/sqrt(100*35/12)),.037,1e-3)

::ex How long a track record? || A strategy earns an average of 0.04% a day with a daily standard deviation of 1%. How many days until you'd expect a t-statistic of 2?
$\frac{0.04}{1/\sqrt n} = 2$, so $\sqrt n = 50$ and $n = 2500$ days, about 10 years. That's why nobody trusts one good year.
? A poll of 1,600 people. The standard error of a percentage near 50%, in points? || = 1.25 || $\sqrt{0.25/1600} = 0.0125$.
# When it fails
- **Infinite variance.** Averages of Cauchy values never settle: the average of 1,000 is exactly as wild as one.
- **Dependence.** If the parts move together, the variance of a sum isn't $n\sigma^2$.
- **The far tail.** The theorem is about the middle. Eight standard deviations out, the approximation can be wrong by a factor of thousands.
::fill Your turn
? $\sigma = 20$ and $n = 400$. The standard error of the mean? = 1 || $20/20$.
? 10,000 fair flips. The standard deviation of the number of heads? = 50 || $\sqrt{2500}$.
? How many times more data for a tenth of the error? = 100 || $10^2$.

@@ ev
goal: Compute an average three ways ;; Price a simple game and say what you'd pay ;; Know what expected value hides
# The balance point
::graph balance | Put weights on the faces of a die. The marker is the expected value: the point where the beam balances.
::key Expected value
$E[X] = \sum x\,P(X = x)$, or $\int xf(x)\,dx$.
It's the long-run average, and it needn't be a value you can ever get.
::ex A game with a floor || Roll a die. You're paid the square of the roll, but never less than £5. What's it worth?
::steps
\text{payouts} &= 5,\ 5,\ 9,\ 16,\ 25,\ 36 || Squares are 1, 4, 9, 16, 25, 36, with a floor of 5
E &= \dfrac{96}{6} = 16 || Add and divide
\left(E[\text{roll}]\right)^2 &= 12.25 || Not the same thing at all
%% sum(max(5,k*k) for k in range(1,7))==96

# Tail sums
::steps For whole numbers from 0 up
X &= \sum_{k \ge 1}\mathbf 1\{X \ge k\} || $X = 3$ means three of these are 1
E[X] &= \sum_{k \ge 1}P(X \ge k) || Average each
\text{highest of two dice} &: \ P(M \ge k) = 1 - \left(\tfrac{k-1}{6}\right)^2 || Not both below $k$
E[M] &= 6 - \dfrac{0 + 1 + 4 + 9 + 16 + 25}{36} = 4.47 || Add over $k = 1$ to 6
%% near(sum(max(a,b) for a in range(1,7) for b in range(1,7))/36,161/36,1e-12) and near(6-55/36,161/36,1e-12)

# Loops
::ex A maze || From a room, three doors look the same. One leads out in 2 minutes. One leads back in 3 minutes. One leads back in 5 minutes. You choose at random each time, with no memory. How long to get out?
::steps
T &= \tfrac13(2) + \tfrac13(3 + T) + \tfrac13(5 + T) || Condition on the first door
T &= \tfrac{10}3 + \tfrac23T || Collect
T &= 10 || Three tries on average, each costing 3⅓ minutes
# The function of an average isn't the average of the function
::graph jensen s=1.6 k=sq | A curve that bends up. The average of the two heights sits above the height at the average. Spread the points and the gap grows.
::key Jensen
If $g$ bends upwards, $E[g(X)] \ge g(E[X])$. If it bends downwards, the sign flips.
::predict A call option pays $\max(S - K, 0)$. The average future share price is exactly $K$. What's the average payoff? || Zero ;; *More than zero || The payoff bends upwards, so by Jensen it's worth more than its value at the average. That gap **is** the option's time value.
# What it hides
::ex A great bet you should refuse || Double or lose everything on a coin that lands your way 60% of the time. Each round has expected value $1.2\times$. Play 10 rounds with all your money: the expected value is $1.2^{10} = 6.2$ times. But you're broke with chance $1 - 0.6^{10} = 99.4\%$. Expected value averages over worlds. You live in one.
%% near(1-.6**10,.994,1e-3)
::fill Your turn
? Toss a coin until the first tail and win £2 for each head. The value? = 2 || Heads before the first tail average 1.
? Two dice, paid the product. The value? = 12.25 || Independent, so $3.5^2$.
? $X$ uniform on (0, 1). $E[1/(1+X)]$, to 3 decimal places? = 0.693 ~0.001 || $\ln2$, which is more than $\frac1{1.5}$.

@@ linearity
goal: Split a hard count into easy indicators ;; Average things that depend on each other ;; Spot when linearity turns a page into a line
# It never needs independence
::key Linearity
$$E[X + Y] = E[X] + E[Y]$$
Always. Even if $X$ and $Y$ are tangled together.
::steps Why
E[X + Y] &= \sum_\omega\left(X(\omega) + Y(\omega)\right)P(\omega) || Add over outcomes
&= \sum X(\omega)P(\omega) + \sum Y(\omega)P(\omega) || Split the sum. Nothing about independence was used
So the trick is: write a messy count as $X = \mathbf 1_1 + \mathbf 1_2 + \cdots$, where each indicator is 1 if one small thing happens. The average of an indicator is just a probability.
::ex Neighbours || 10 people sit in a random row, 5 in red and 5 in blue. How many neighbouring pairs have different colours, on average?
::steps
\text{pairs of neighbours} &= 9 || Nine gaps
P(\text{a gap has two colours}) &= \dfrac{5}{9} || Whoever is on the left, 5 of the other 9 people wear the other colour
E &= 9 \times \tfrac59 = 5 || Add them. The gaps aren't independent, and it doesn't matter
%% F(sum(sum(s[i]!=s[i+1] for i in range(9)) for s in [[1 if i in c else 0 for i in range(10)] for c in itertools.combinations(range(10),5)]),252)==5

# Gaps between special cards
::graph gaps m=4 n=48 | Four aces cut the other 48 cards into five gaps. No gap is special, so each has the same average.
::steps How many cards until the first ace?
\text{gaps} &= 5 || Before, between and after the 4 aces
\text{average gap} &= \dfrac{48}{5} = 9.6 || They share 48 cards equally
E[\text{cards to the first ace}] &= 9.6 + 1 = 10.6 || Include the ace itself
%% near(sum(k*C(52-k,3)/C(52,4) for k in range(1,50)),10.6,1e-9)

::predict You deal until the **second** ace. How many cards on average? || 20 ;; *21.2 ;; 26.5 || Two gaps and two aces: $2 \times 10.6$.
# Loops in a bowl
::ex Tying ends || A bowl holds 6 strings. You repeatedly tie two random loose ends together until none are left. How many loops, on average?
::steps
\text{with } n \text{ strings} &: \ 2n \text{ ends} || Pick one end. $2n - 1$ others remain
P(\text{a loop now}) &= \dfrac{1}{2n - 1} || Only its own other end closes a loop
\text{either way} &: \ n - 1 \text{ strings are left} || A loop leaves the bowl, or two strings become one
E &= 1 + \tfrac13 + \tfrac15 + \tfrac17 + \tfrac19 + \tfrac1{11} || Add the indicators for each tie
&\approx 1.88 || Fewer than 2, and it grows very slowly
%% near(sum(1/(2*k-1) for k in range(1,7)),1.878,1e-3)

? A random order of 1 to 20. On average, how many numbers sit in their own place? || = 1 || $20 \times \frac1{20}$.
::fill Your turn
? 30 flips. The expected number of times HH appears in a row (overlaps count)? = 7.25 || $29 \times \frac14$.
? 13 cards from a deck. The expected number of aces? = 1 || $13 \times \frac{4}{52}$.
? 8 people, random seats round a table including 4 couples. The expected number of couples sitting together? = 8/7 ~0.002 || Each couple: 2 of the other 7 seats are next to you, so $4 \times \frac27$.

@@ variance
goal: Compute variance the quick way ;; Add variances correctly when things are linked ;; Derive the best hedge
# Spread
::steps The quick formula
\Var(X) &= E[(X - \mu)^2] || Average squared distance from the mean
&= E[X^2] - 2\mu E[X] + \mu^2 || Expand and average each term
&= E[X^2] - \mu^2 || Because $E[X] = \mu$
\text{one die} &: \ \dfrac{91}{6} - 3.5^2 = \dfrac{35}{12} \approx 2.92 || $1 + 4 + 9 + 16 + 25 + 36 = 91$
Shifting doesn't change spread and scaling squares it: $\Var(aX + b) = a^2\Var(X)$.
# When things are linked
::key Adding with covariance
$\Cov(X, Y) = E[XY] - E[X]E[Y]$
$\Var(X + Y) = \Var(X) + \Var(Y) + 2\Cov(X, Y)$
$\rho = \dfrac{\Cov(X,Y)}{\sigma_X\sigma_Y}$, always between $-1$ and $1$.
::predict $X$ and $Y$ are independent with variance 1 each. What's $\Var(X - Y)$? || 0 ;; 1 ;; *2 || $\Var(X) + (-1)^2\Var(Y)$. Subtracting adds risk, unless the two are positively correlated.
::ex Not independent, yet uncorrelated || $X$ is $-1$, 0 or 1 with equal chance and $Y = X^2$. $E[XY] = E[X^3] = 0$ and $E[X] = 0$, so the covariance is 0. But $Y$ is completely decided by $X$. **Covariance only sees straight lines.**
::steps Variance of n equally correlated things
\Var\left(\tfrac1n\sum X_i\right) &= \dfrac{1}{n^2}\left[n\sigma^2 + n(n-1)\rho\sigma^2\right] || $n$ variances and $n(n-1)$ covariances
&= \rho\sigma^2 + \dfrac{(1-\rho)\sigma^2}{n} || Tidy
&\to \rho\sigma^2 || Diversifying removes the second part, never the first
? 100 shares, each with volatility 30%, all correlated 0.25. The volatility of the equal mix, in percent? || = 15.2 ~0.1 || $\sqrt{0.25 \times 0.09 + 0.75 \times 0.09/100}$.
%% near(sqrt(.25*.09+.75*.09/100),.1522,1e-4)
# The best hedge
::graph hedge r=0.7 a=0.3 b=0.2 | You own A and short h units of B. The variance is a parabola in h with one lowest point.
::steps
V(h) &= \Var(A - hB) = \sigma_A^2 - 2h\rho\sigma_A\sigma_B + h^2\sigma_B^2 || Expand
V'(h) &= -2\rho\sigma_A\sigma_B + 2h\sigma_B^2 = 0 || Flat at the bottom
h^* &= \rho\,\dfrac{\sigma_A}{\sigma_B} = \dfrac{\Cov(A,B)}{\Var(B)} || The same as a regression slope of A on B
V(h^*) &= \sigma_A^2(1 - \rho^2) || What you can't hedge away
With $\rho = 0.7$ you remove 49% of the variance, which is only 29% of the volatility. Hedging needs very high correlation to work well.
? $\rho = 0.95$. What share of the **volatility** is left after the best hedge? || = 0.312 ~0.001 || $\sqrt{1 - 0.9025}$.
::fill Your turn
? $E[X] = 4$ and $E[X^2] = 25$. The variance? = 9 || $25 - 16$.
? $\sigma_X = 3$, $\sigma_Y = 4$, $\rho = 0.5$. $\Var(X + Y)$? = 37 || $9 + 16 + 12$.
? $\sigma_A = 24\%$, $\sigma_B = 16\%$, $\rho = 0.8$. The best $h$? = 1.2 || $0.8 \times 1.5$.

@@ joint
goal: Get one variable's distribution from a joint one ;; Add independent variables by sliding ;; Bound a joint probability
# Two at once
A joint density $f(x, y)$ is a hill over the plane. Its total volume is 1. Flatten it along $y$ and you get $X$'s own density, called the **marginal**.
::steps f(x, y) = x + y on the unit square
\int_0^1\!\!\int_0^1(x + y)\dd x\dd y &= \tfrac12 + \tfrac12 = 1 || A proper density
f_X(x) &= \int_0^1(x + y)\dd y = x + \tfrac12 || Sum out $y$
f_X(x)f_Y(y) &= \left(x + \tfrac12\right)\left(y + \tfrac12\right) \ne x + y || So they're **not** independent
E[XY] &= \int\!\!\int xy(x+y) = \tfrac13 || And $E[X] = E[Y] = \frac7{12}$
\Cov(X, Y) &= \tfrac13 - \tfrac{49}{144} = -\tfrac1{144} || Slightly negative
%% F(1,3)-F(49,144)==F(-1,144)

# Adding two uniforms
::graph square f=sum t=0.6 | All pairs with a total below t. The region is a triangle until t = 1, then the square with a corner missing.
::steps The density of S = X + Y
P(S \le t) &= \tfrac12t^2 \text{ for } t \le 1 || A triangle
P(S \le t) &= 1 - \tfrac12(2 - t)^2 \text{ for } t \ge 1 || One minus the opposite corner
f(t) &= t,\ \text{then } 2 - t || Differentiate: a tent
::ex How many until they pass 1? || Keep adding random numbers between 0 and 1. How many does it take, on average, for the total to pass 1?
::steps
P(X_1 + \cdots + X_n \le 1) &= \dfrac{1}{n!} || $\frac12$ for two (a triangle), $\frac16$ for three (a pyramid), and so on
P(N > n) &= \dfrac{1}{n!} || You need more than $n$ exactly when $n$ of them still total at most 1
E[N] &= \sum_{n \ge 0}P(N > n) = 1 + 1 + \tfrac12 + \tfrac16 + \cdots || Tail sum
&= \e || An answer worth remembering
%% near(sum(1/factorial(n) for n in range(20)),e,1e-12)

# Two normals together
If $(X, Y)$ is jointly normal then every mix $aX + bY$ is normal, and **uncorrelated does mean independent**. That's special to the joint normal.
::steps Predicting one from the other
Y &= \rho X + \sqrt{1 - \rho^2}\,Z || Standard units, $Z$ independent of $X$
E[Y \mid X = x] &= \rho x || $Z$ averages 0
\Var(Y \mid X = x) &= 1 - \rho^2 || What's left
::predict Two shares have correlation 0.6. One just fell 3 standard deviations. Your best guess for the other? || −3 ;; *−1.8 ;; 0 || $0.6 \times 3$. This pull towards the average is why it's called regression.
# Defaults together
::ex How correlated can they be? || Two loans default with chances 10% and 20%. What's the largest possible correlation between the default indicators?
::steps
P(\text{both}) &\le 0.1 || At most the smaller chance
\Cov &\le 0.1 - 0.1 \times 0.2 = 0.08 || $P(\text{both}) - P(A)P(B)$
\sigma_A\sigma_B &= \sqrt{0.09 \times 0.16} = 0.12 || $\sqrt{p(1-p)}$ for each
\rho_{\max} &= \tfrac{0.08}{0.12} = 0.667 || Never 1, because the chances differ
%% near(.08/.12,2/3,1e-9)

? And the lowest possible correlation? || = -1/6 ~0.001 || Both can be 0, since $0.1 + 0.2 < 1$. So $\frac{0 - 0.02}{0.12}$.
::fill Your turn
? $P(X + Y > 1.5)$ for two uniforms? = 0.125 || $\frac12(0.5)^2$.
? $\rho = 0.8$, $X = 2$ in standard units. $E[Y]$? = 1.6 || $\rho x$.
? $P(X_1 + X_2 + X_3 \le 1)$ for uniforms? = 1/6 ~0.001 || $1/3!$.

@@ condexp
goal: Average in two stages ;; Use total variance to split risk ;; Handle a random number of random things
# Average the averages
::key The tower rule
$$E[X] = E\big[E[X \mid Y]\big]$$
Work out the average for each value of $Y$, then average those by how likely each $Y$ is.
::ex A die, then coins || Roll a die and flip that many coins. How many heads on average? Given $N$, it's $\frac N2$. So $\frac{3.5}{2} = 1.75$.
::ex Roll again on a high || Roll a die. On 1, 2 or 3 take that many pounds and stop. On 4, 5 or 6 take the pounds **and roll again**. What's the game worth?
::steps
E &= \tfrac12 \times 2 + \tfrac12(5 + E) || Low rolls average 2, high rolls average 5
E &= 3.5 + \tfrac12E || Collect
E &= 7 || Twice 3.5
Wald's identity explains it: the number of rolls averages 2, each worth 3.5, so $2 \times 3.5 = 7$.
::predict Same game, but stop on 4, 5 or 6 and roll again on 1, 2 or 3. Is it worth more or less? || Less ;; *The same ;; More || $E = \frac12 \times 5 + \frac12(2 + E)$ also gives 7. Wald: the average number of rolls is still 2.
# Splitting variance
::key Total variance
$$\Var(X) = \underbrace{E[\Var(X \mid Y)]}_{\text{spread within}} + \underbrace{\Var(E[X \mid Y])}_{\text{spread between}}$$
::ex A random number of claims || An insurer gets $N$ claims, Poisson with mean 100. Each averages £2k with a standard deviation of £1k, independent. Find the mean and standard deviation of the total.
::steps
E[S] &= E[N]\,\mu = 200 || Tower rule, in £k
\Var(S \mid N) &= N\sigma^2 || Given $N$, a plain sum
\Var(E[S \mid N]) &= \Var(N\mu) = \mu^2\Var(N) || The count is uncertain too
\Var(S) &= E[N]\sigma^2 + \mu^2\Var(N) = 100 + 400 = 500 || Most risk comes from the number of claims
\text{sd} &= \sqrt{500} \approx 22.4 || £22.4k
? If $N$ were fixed at 100, what would the standard deviation be, in £k? || = 10 || $\sqrt{100 \times 1}$.
# The best guess
$E[X \mid Y]$ is the function of $Y$ with the smallest average squared miss. Nothing you can compute from $Y$ predicts $X$ better. That's what a regression is trying to estimate, and what an option price is: the best guess of a payoff given what's known today.
::ex Ants on a stick || 50 ants drop at random on a 1-metre stick, each facing left or right at random, walking 1 metre a minute. When two meet, both turn round. How long until all have fallen off, on average?
Swap the ants' names when they bump, and it's as if they **pass through** each other. So each just walks to its end. The last one falls after the longest of 50 independent uniform walks: $\frac{50}{51}$ of a minute.
%% near(50/51,.98,1e-3)
::fill Your turn
? $N$ is 1 or 3 with equal chance, and $S$ is the total of $N$ dice. $E[S]$? = 7 || $2 \times 3.5$.
? For that $S$, $\Var(S)$? = 18.08 ~0.02 || $2 \times \frac{35}{12} + 3.5^2 \times 1$.
? Two regimes: volatility 10% on 80% of days and 30% on 20%, mean 0. Overall volatility in percent? = 16.1 ~0.1 || $\sqrt{0.8 \times 0.01 + 0.2 \times 0.09}$.

@@ orderstats
goal: Find the law of a maximum or minimum in two lines ;; Use equal gaps for uniforms ;; Work out how extremes move together
# One idea: all of them
::steps The maximum and the minimum of n independent draws
P(\max \le x) &= P(\text{all} \le x) = F(x)^n || The largest is below $x$ only if everything is
P(\min > x) &= P(\text{all} > x) = \left(1 - F(x)\right)^n || Same idea from above
f_{\max}(x) &= nF(x)^{n-1}f(x) || Differentiate
f_{\min}(x) &= n\left(1 - F(x)\right)^{n-1}f(x) || And again
::graph orderstat n=3 | The densities of the lowest and highest of n uniform numbers. More draws push them towards the ends.
::steps For uniforms
E[\max] &= \int_0^1x \cdot nx^{n-1}\dd x = \dfrac{n}{n+1} || Integrate
E[\min] &= \dfrac{1}{n+1} || By symmetry
E[X_{(k)}] &= \dfrac{k}{n+1} || $n$ points cut the line into $n + 1$ gaps, equal on average
? Five random numbers between 0 and 1. What's the expected second largest? || = 2/3 ~0.002 || $\frac46$.
::predict 9 bids are uniform between £0 and £100. The highest bidder pays the second-highest bid. What does the seller get, on average? || £90 ;; *£80 ;; £50 || $\frac{8}{10}$ of £100.
# Minimum of exponentials
$P(\min > t) = \e^{-\lambda_1t}\e^{-\lambda_2t}\cdots$ so the rates **add**. Ten machines that each fail once a year on average will see the first failure in $\frac1{10}$ of a year.
::steps The last to fail
\text{first failure} &: \ \tfrac{1}{n\lambda} || $n$ running
\text{next} &: \ \tfrac{1}{(n-1)\lambda} || No memory, one fewer
E[\max] &= \dfrac1\lambda\left(1 + \tfrac12 + \cdots + \tfrac1n\right) || Coupon collecting again
# Highest and lowest together
::ex Two draws || $X, Y$ uniform on (0, 1). $M$ is the larger and $m$ the smaller. What's their correlation?
::steps
Mm &= XY || Whatever the order. That's the trick
E[Mm] &= E[X]E[Y] = \tfrac14 || Independent
\Cov &= \tfrac14 - \tfrac23 \times \tfrac13 = \tfrac1{36} || Means of the larger and the smaller
E[M^2] &= \int_0^1x^2 \cdot 2x\dd x = \tfrac12 || Density of the larger is $2x$
\Var(M) &= \tfrac12 - \tfrac49 = \tfrac1{18} || And $m$ has the same, by symmetry
\rho &= \dfrac{1/36}{1/18} = \tfrac12 || Positively linked: the smaller can't be above the larger
%% F(1,36)/F(1,18)==F(1,2)

::ex The range || How far apart are the highest and lowest of $n$ uniforms, on average? $\frac{n}{n+1} - \frac1{n+1} = \frac{n-1}{n+1}$. With 10 draws that's $\frac9{11}$.
# Estimating an unknown top
::ex Serial numbers || You see numbers 14, 37, 52 and 80 on tickets drawn at random without replacement from 1 to an unknown $N$. Estimate $N$.
Four tickets cut the line into five gaps, so on average the largest is $\frac45$ of the way (to $N + 1$). Then $N \approx 80 \times \frac54 - 1 = 99$. In the Second World War this estimated enemy tank production far better than spies did.
::fill Your turn
? $E[\max]$ of 4 uniforms? = 0.8 || $4/5$.
? Three dice. $P(\max \le 4)$? = 8/27 ~0.001 || $\left(\frac46\right)^3$.
? Three independent exponentials with mean 6. The expected minimum? = 2 || Rates add.
? And the expected maximum? = 11 || $6\left(1 + \frac12 + \frac13\right)$.
`);
