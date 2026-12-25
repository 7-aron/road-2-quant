/* Going deeper: stage 1 (foundations) and stage 2 (probability). The last header field says which lesson each one follows. */
addLessons(String.raw`
# decimals | mental | 1 | Decimals, fractions and long division, fast | 13 | all | numbers
why: Online tests mix decimals, fractions and awkward divisions under a clock. A few conversions turn nearly all of them into small whole-number sums.
[]
**Move the point first, think second**
$0.7 \times 0.08 = 7\times 8 \div 1000 = 0.056$
$3.6 \div 0.12 = 360 \div 12 = 30$
>> Decimals look harder than they are. When you multiply, ignore the points, do seven times eight, then put back three decimal places. When you divide, multiply both numbers by the same power of ten until the one you are dividing by is whole. Three point six over nought point one two is just three hundred and sixty over twelve.
[table Divide by,Do this instead;5,double then divide by 10;25,times 4 then divide by 100;125,times 8 then divide by 1000;15,double then divide by 30;0.75,times 4 then divide by 3]
**Swap a nasty division for a friendly one**
$435 \div 15 = 870 \div 30 = 29$
>> Some divisions have a friendlier twin. To divide by five, double and divide by ten. To divide by twenty five, multiply by four and divide by a hundred. For fifteen, double both numbers and you are dividing by thirty. Eight hundred and seventy over thirty is twenty nine, and you never did long division.
[]
**Compare fractions by cross-multiplying**
Is $\frac{5}{8}$ bigger than $\frac{7}{11}$?   $5\times 11 = 55$, $7\times 8 = 56$, so $\frac{7}{11}$ wins, just.
**Add with a common bottom**
$\frac{1}{6}+\frac{3}{8} = \frac{4}{24}+\frac{9}{24} = \frac{13}{24}$
>> To compare two fractions, cross multiply and look at the two products. Fifty five against fifty six tells you seven elevenths is slightly bigger. To add them, find the smallest number both bottoms divide into. For six and eight that is twenty four.
worked: Work out $0.45 \times 0.8 \div 0.06$. Clear the points: $0.45\times 0.8 = 0.36$, and $0.36 \div 0.06 = 36\div 6 = 6$. Doing the steps in an order that keeps numbers small matters more than raw speed.
trap: Losing a factor of ten. Before you type, ask whether the answer should be bigger or smaller than what you started with. Dividing by a number below 1 always makes it bigger.
? $0.06 \times 0.9 = ?$ || = 0.054 ~0.0001 || $6 \times 9 = 54$, with three decimal places in total.
? $7.2 \div 0.18 = ?$ || = 40 || Multiply both by 100: $720 \div 18 = 40$.
? $\frac{2}{3} - \frac{1}{4}$, as a fraction || = 5/12 || $\frac{8}{12} - \frac{3}{12} = \frac{5}{12}$.

# patterns | mental | 1 | Number sequences without panic | 12 | all | decimals
why: Sequence tests are common in trading and bank screens. There are only a handful of patterns, so you win by checking them in a fixed order.
[flow Differences > Ratios > Differences of differences > Every other term > Previous two terms > Squares and primes]
**Always check in the same order.** Most puzzles fall by step three.
>> Sequence questions feel like inspiration, but they reward routine. Look at the differences between neighbours. Then the ratios. Then the differences of the differences. If none of that works, split the sequence into every other term, or see whether each term is built from the two before it.
[table Sequence,Differences,Second differences;3,,;7,4,;13,6,2;21,8,2;31,10,2]
$3, 7, 13, 21, 31, \dots$
Second differences are constant, so the next step is $+12$, giving $43$.
>> Here the gaps are four, six, eight and ten. They are not constant, but they grow by two each time. That is the mark of a quadratic. So the next gap is twelve, and the next term is forty three. Write the gaps down on paper. It is quicker than holding them in your head.
[]
**Mixed rules:** $2, 5, 11, 23, 47$: double and add 1
**Two woven together:** $1, 10, 2, 20, 3, 30$: odd places count up, even places count in tens
**Near misses:** $0, 3, 8, 15, 24$: squares minus 1
>> Three more shapes cover most of the rest. Double and add one. Two sequences woven together, which gives itself away because the numbers jump up and down. And squares or cubes with something small added or taken away. If you know your squares up to twenty, near misses jump out.
worked: Find the next term of $4, 6, 9, 13.5$. Differences are $2, 3, 4.5$, which aren't constant. Ratios are $1.5, 1.5, 1.5$. So the next is $13.5\times 1.5 = 20.25$.
trap: Spending a minute on one sequence. In most tests every question is worth the same, so skip after about 20 seconds and come back.
? Next term: $5, 8, 14, 23, 35, ?$ || = 50 || Differences are 3, 6, 9, 12, so the next is 15. $35+15=50$.
? Next term: $3, 7, 15, 31, ?$ || = 63 || Double and add 1.
? Next term: $2, 3, 5, 8, 13, ?$ || = 21 || Each term is the sum of the two before it.

# fermi | mental | 1 | Estimating things nobody told you | 13 | all | patterns
why: "How many petrol stations are there in the UK?" tests whether you can break up a vague question and put an honest range on the answer.
[flow Say what you're counting > Break into factors > Guess each one > Multiply > Sanity check > Give a range]
**The structure is the answer.** The final number matters less.
>> Estimation questions are not trivia. The interviewer wants to see you break something unknown into pieces you can guess. Say exactly what you are counting. Split it into three to five factors. Guess each one out loud. Multiply. Then check the result another way and give a range.
[]
**How many piano tuners work in a city of 3 million?**
Households: $3\text{m} \div 2.4 \approx 1.25\text{m}$
With a piano: 1 in 30, so about $40{,}000$
Tunings a year: $40{,}000 \times 1$
One tuner does $4$ a day for $250$ days $= 1000$
Answer: about $40$
>> Try the classic. Three million people is around one and a quarter million households. If one in thirty has a piano that is tuned yearly, that is about forty thousand tunings. A tuner doing four a day for two hundred and fifty days does a thousand. So we need around forty tuners.
[]
**Errors multiply, but they also partly cancel**
Four factors, each right to within a factor of $1.5$:
typical error $\approx 1.5^{\sqrt{4}} = 2.25$ times, not $1.5^4 \approx 5$ times
>> Why does this work at all? Because your guesses are wrong in different directions. If you have four independent guesses, each typically off by a factor of one and a half, the errors partly cancel. You usually land within a factor of two or so, not five. That is also a fair range to quote.
worked: How many cups of coffee are sold in the UK each day? About 55 million adults. Say 40% drink coffee out at least sometimes, and those people buy 2 a week. $55\text{m}\times 0.4\times 2/7 \approx 6\text{m}$ a day. A check: that's one shop-bought coffee per person every 11 days, which sounds plausible. Range: 3 to 12 million.
trap: False precision. Saying "6,285,714" after five guesses shows you've stopped thinking. Round hard, and say which factor you're least sure of.
? A city of 2 million has 2.5 people per household. Half the households own a car that needs one service a year. A garage does 5 services a day, 200 days a year. How many garages does the city need? || = 400 || $800{,}000$ households, $400{,}000$ services, $1000$ per garage.
? Which guess should you work hardest on? || The first one ;; *The one you're least sure of ;; The largest number ;; The one that's easiest || Overall uncertainty is dominated by the shakiest factor.
? You estimate four independent factors, each typically off by a factor of 2. Roughly how far off is the product, typically? || a factor of 2 ;; *a factor of 4 ;; a factor of 8 ;; a factor of 16 || Errors add up on a log scale like independent noise: $2^{\sqrt4} = 4$.

# reasoning | maths | 1 | Brainteasers: parity, invariants and pigeonholes | 15 | all | algebra
why: Logic puzzles still turn up in first rounds. Most give way to one of four ideas, and saying which idea you're trying earns credit even if you don't finish.
[table Idea,Ask yourself;Parity,does something switch between odd and even?;Invariant,what never changes?;Pigeonhole,more things than boxes?;Work backwards,what does the last step look like?]
**Four keys.** Try each one before you try to be clever.
>> When a puzzle gives you nothing to calculate, run through four questions. Is something switching between odd and even? Is there a quantity that never changes? Are there more things than boxes to put them in? And what would the very last step have to look like? One of these opens most brainteasers.
[]
**Parity:** 7 cups are upside down. A move turns over exactly 2. Can you get all 7 the right way up?
Cups still upside down: $7 \to$ changes by $-2$, $0$ or $+2$
Always odd, so it can never reach $0$. **No.**
>> Seven cups are upside down and each move flips exactly two. Track how many are still upside down. Every move changes that by minus two, zero or plus two. So if it starts odd, it stays odd. Zero is even, so you can never get there. The invariant did all the work.
[]
**Pigeonhole:** any 5 points in a $2\times 2$ square: two of them are within $\sqrt2$.
Cut it into four $1\times 1$ squares. Five points, four squares, so two share one. Its diagonal is $\sqrt 2$.
>> Pigeonhole says that five pigeons in four holes means two share a hole. The skill is choosing the holes. Cut the square into four unit squares. Two of the five points must land in the same one, and nothing inside a unit square is further apart than its diagonal, root two.
[]
**Work backwards:** 21 matches. Take 1, 2 or 3 each turn. Taking the last one wins.
You want to leave a multiple of $4$: $4, 8, 12, 16, 20$. So take $1$.
>> For games, start at the end. If you leave your opponent four matches, whatever they take, you can finish. So four is a losing position, and so are eight, twelve, sixteen and twenty. From twenty one, take one and always reply to make four in total.
worked: 100 lockers start shut. Person $k$ toggles every $k$th locker. Which end up open? Locker $n$ is toggled once for each divisor of $n$. Divisors pair up ($d$ with $n/d$) unless $n$ is a square. So only squares are toggled an odd number of times: lockers 1, 4, 9, ..., 100. Ten are open.
trap: Going silent while you hunt for the trick. Try the puzzle with 2, 3 and 4 instead of 100, out loud. The pattern usually shows itself.
? 30 people shake hands with some of each other. What's the smallest number of people who must have shaken the same number of hands as someone else in the room? || = 2 || Counts can be 0 to 29, but 0 and 29 can't both happen. So 30 people share at most 29 values, and at least two match.
? There are 50 matches. You take 1 to 5 each turn, and taking the last one wins. How many should you take first? || = 2 || Leave a multiple of 6. $50 - 2 = 48$.
? In the locker puzzle with 200 lockers, how many end up open? || = 14 || Squares up to 200: $14^2 = 196$.

# integrals | maths | 1 | Integration you'll use in probability | 15 | all | calculus
why: Every continuous probability is an area. You need four or five integrals and one trick, by parts, to handle nearly everything in an interview.
[fn expdecay 0 5]
**Area = accumulated amount**
$\int_a^b f(x)\,dx = F(b)-F(a)$ where $F' = f$
$\int_0^\infty e^{-x}dx = 1$
>> Integration adds up infinitely many thin slices. You do it by finding a function whose slope is the thing you started with, then subtracting its values at the two ends. The area under e to the minus x, all the way out, is exactly one. That is why it makes a probability distribution.
[table f(x),Integral;x^n,x^(n+1) / (n+1);1/x,ln x;e^(kx),e^(kx) / k;cos x,sin x]
**The shortlist.** Know these without thinking.
>> The shortlist is small. Raise the power and divide by it. One over x gives the log. E to the k x gives itself over k. Most interview integrals are one of these after a small substitution, so look for something whose derivative is also sitting there.
[]
**By parts:** $\int u\,dv = uv - \int v\,du$
$\int_0^\infty x e^{-x}dx = [-xe^{-x}]_0^\infty + \int_0^\infty e^{-x}dx = 0 + 1 = 1$
That's the average waiting time when the rate is 1.
>> Integration by parts is the product rule run backwards. Use it when you have x times something you can integrate. Take u equal to x, because its derivative is simple. Here the first piece vanishes at both ends, and what is left is an area we already know. The answer, one, is the average wait of an exponential clock.
[normal 0 1 -4 4]
**The bell curve integral:** $\int_{-\infty}^{\infty} e^{-x^2/2}dx = \sqrt{2\pi}$
Odd functions vanish: $\int_{-a}^{a} x^3 e^{-x^2}dx = 0$
>> Two last facts save a lot of time. The area under the bell curve is the square root of two pi, which is why that constant sits in front of the normal distribution. And if a function is odd, meaning its left half is the upside-down mirror of its right half, its integral over a symmetric range is zero. No work needed.
worked: Find $\int_0^1 x\,(1-x)^2dx$. Expand: $x - 2x^2 + x^3$. Integrate: $\frac12 - \frac23 + \frac14 = \frac1{12}$. Expanding is often quicker than anything clever.
trap: Forgetting the limits change when you substitute. If $u = x^2$ and $x$ runs from 0 to 3, then $u$ runs from 0 to 9.
? $\int_0^2 3x^2\,dx = ?$ || = 8 || $[x^3]_0^2 = 8$.
? $\int_0^\infty 2x\,e^{-2x}\,dx = ?$ || = 0.5 || It's the mean of an exponential with rate 2, which is $1/2$.
? $\int_1^{e} \frac{1}{x}\,dx = ?$ || = 1 || $\ln e - \ln 1 = 1$.

# taylor | maths | 1 | Taylor series: every curve is nearly a line | 14 | all | integrals
why: Greeks, duration, delta hedging and mental approximations are all Taylor series. Once you see it, half of quant finance looks like the same sum.
[fn exp -2 2]
$f(x+h) \approx f(x) + f'(x)h + \tfrac12 f''(x)h^2$
Value + slope + bend
>> Zoom in far enough on any smooth curve and it looks straight. Taylor's idea is to describe a function near a point using its value, its slope and its bend. The slope term gives a good first guess. The bend term fixes most of what is left. Traders call those two terms delta and gamma.
[table Function,Near zero;e^x,1 + x + x²/2;ln(1+x),x − x²/2;1/(1−x),1 + x + x²;√(1+x),1 + x/2 − x²/8;cos x,1 − x²/2]
**Learn these five.**
>> Five expansions do most of the work. E to the x is one plus x plus half x squared. The log of one plus x is x minus half x squared. The geometric series. The square root, which moves by about half as much. And cosine. Look at the second column until you can write it from memory.
[]
**Mental maths with it**
$\sqrt{104} = 10\sqrt{1.04} \approx 10(1 + 0.02) = 10.2$   (exact 10.198)
$1.03^{10} = e^{10\ln 1.03} \approx e^{0.2956} \approx 1.344$
>> It makes you quick, too. The square root of one hundred and four is ten times the root of one point oh four, so about ten times one point oh two. And to raise one point oh three to the tenth, take the log, multiply by ten, and use e to the x. You get within a hair of the exact answer.
worked: A position is worth $f(S)$ with slope 50 and second derivative $-4$. The price falls by 3. Change $\approx 50(-3) + \frac12(-4)(9) = -150 - 18 = -168$. The bend made the loss worse. That's what being short gamma feels like.
trap: Trusting the approximation far from where you started. The error grows with a higher power of the move, so a formula that's fine for a 1% move can be badly wrong for 20%.
? Approximate $\sqrt{1.06}$ using the first two terms, $1 + x/2$. || = 1.03 || $1 + 0.03$. The exact value is 1.0296.
? $f$ has slope 20 and second derivative 6 at a point. Estimate the change in $f$ for a move of $+2$, using both terms. || = 52 || $20\times2 + \frac12\times 6\times 4 = 52$.
? Which is the best small-$x$ approximation of $\ln(1+x)$? || $1 + x$ ;; *$x - x^2/2$ ;; $x + x^2/2$ ;; $1/x$ || The log is a little below the line $x$, so the second term is negative.

# multivar | maths | 1 | Several variables: partials, gradients and constraints | 15 | research,risk,trade | taylor
why: Portfolios, regressions and neural networks all minimise a function of many variables. You need partial derivatives and one clean way to handle a constraint.
[]
$f(x,y) = x^2y + 3y$
$\frac{\partial f}{\partial x} = 2xy \qquad \frac{\partial f}{\partial y} = x^2 + 3$
**Freeze everything else, then differentiate as usual.**
>> A partial derivative asks: if I nudge just this one input, how fast does the output move? Freeze the other variables, treat them as plain numbers, and differentiate as usual. Every Greek is a partial derivative. Delta nudges the price and holds volatility still.
[]
**Gradient:** $\nabla f = (\partial f/\partial x,\ \partial f/\partial y)$ points uphill, fastest
**At a smooth minimum:** $\nabla f = 0$
$f = x^2 + y^2 - 4x - 6y$:   $2x-4=0,\ 2y-6=0 \Rightarrow (2,3)$
>> Put the partials together and you get the gradient. It points in the steepest uphill direction. At the bottom of a valley there is no uphill, so the gradient is zero. Set each partial to zero and solve. Gradient descent in machine learning simply walks the other way, a small step at a time.
[]
**With a constraint** (Lagrange): make $\nabla f = \lambda \nabla g$
Minimise $w_1^2 + 4w_2^2$ with $w_1+w_2 = 1$
$2w_1 = \lambda,\ 8w_2=\lambda \Rightarrow w_1 = 4w_2 \Rightarrow w = (0.8,\,0.2)$
>> Often you cannot go wherever you like. Portfolio weights must add up to one. Lagrange's idea is that at the best allowed point, the gradient of your target lines up with the gradient of the constraint. Here that says the first weight is four times the second, so eighty percent and twenty percent. The lower risk asset gets more.
worked: Two independent assets have variances 0.04 and 0.01. Which weights give the least risk? Minimise $0.04w_1^2 + 0.01w_2^2$ with $w_1+w_2=1$. Lagrange gives $0.08w_1 = 0.02w_2$, so $w_2 = 4w_1$ and $w = (0.2, 0.8)$. Weights go as one over variance.
trap: A zero gradient isn't always a minimum. It could be a maximum or a saddle, like the middle of a horse's back. Check the second derivatives, or compare nearby values.
? $f(x,y) = 3x^2y$. What is $\partial f/\partial x$ at $(2, 5)$? || = 60 || $6xy = 6\times2\times5$.
? $x$ and $y$ are positive with $x + y = 10$. What's the largest value of $xy$? || = 25 || The gradient condition gives $y = x$, so both are 5.
? Two independent assets have variances 0.09 and 0.03. What weight goes to the second in the minimum-variance portfolio? || = 0.75 || Weights go as $1/0.09 : 1/0.03 = 1:3$.

# python3 | python | 1 | Functions, errors and tests | 15 | all | python2
why: Interviewers can tell in a minute whether you write code that's meant to be read. Small functions, clear errors and a couple of tests put you ahead of most students.
[]
**One function, one job**
~~~
def annualise(vol, days=252):
    """Turn a daily volatility into a yearly one."""
    return vol * days ** 0.5

annualise(0.01)        # 0.1587
annualise(0.01, 365)   # 0.1911
~~~
>> A good function does one thing and its name says what. Give sensible inputs a default, like two hundred and fifty two trading days, so most calls stay short. And return the answer, do not print it. A printed number cannot be used by the next line of code.
[]
**Read errors from the bottom up**
~~~
Traceback (most recent call last):
  File "risk.py", line 12, in <module>
    total = add_up(prices)
TypeError: unsupported operand: 'int' and 'str'
~~~
The last line says what. The line above says where.
>> Error messages are help, not telling off. Start at the bottom line, which says what went wrong. Here it tried to add a number and some text. Then look at the line above for where. Nearly always, a value is not the type you thought. Print the type, and you have usually found it.
[]
**Test the edges**
~~~
def mean(xs):
    if not xs:
        raise ValueError("mean of an empty list")
    return sum(xs) / len(xs)

assert mean([1, 2, 3]) == 2
assert abs(mean([0.1, 0.2]) - 0.15) < 1e-12
~~~
>> Before you say you are finished, test the awkward cases. An empty list. One item. Negative numbers. Duplicates. An assert does nothing if the claim is true and stops the program if it is not. And never compare decimals with double equals. Check that the difference is tiny instead.
worked: Write a function for the largest fall from a peak. Keep the best value so far, and the worst ratio to it: ~peak = xs[0]; worst = 0~, then for each ~x~: ~peak = max(peak, x)~ and ~worst = min(worst, x / peak - 1)~. Test it on a list that only rises (0), one that only falls, and one with two dips.
trap: A list as a default argument. In ~def f(x, seen=[])~ the same list is reused every call, so old values leak in. Use ~seen=None~ and create it inside.
? What does ~annualise(0.02, 100)~ return, using the function above? || = 0.2 || $0.02\times\sqrt{100}$.
? Which line of a Python traceback tells you what went wrong? || The first ;; The middle ;; *The last ;; It never says || Read from the bottom up.
? Why is ~0.1 + 0.2 == 0.3~ False in Python? || Python has a bug ;; *Most decimals can't be stored exactly in binary ;; Addition is approximate for small numbers only ;; You need brackets || They're stored as very close binary fractions, so compare with a small tolerance.

# python4 | python | 1 | Classes: keeping data and behaviour together | 14 | all | python3
why: Order books, positions, portfolios and pricers are naturally objects. A take-home test that uses one well-chosen class usually reads much better.
[]
**A blueprint and the things made from it**
~~~
class Position:
    def __init__(self, ticker):
        self.ticker = ticker
        self.qty = 0
        self.cash = 0.0

    def trade(self, qty, price):
        self.qty += qty
        self.cash -= qty * price

    def pnl(self, price):
        return self.cash + self.qty * price
~~~
>> A class is a blueprint. This one says that a position has a ticker, a quantity and some cash, and it knows how to trade and how to work out its profit. Self just means this particular position. Init runs once, when you create one, and sets the starting values.
[table After,qty,cash;"p = Position('AAA')",0,0;"p.trade(10, 100)",10,-1000;"p.trade(-4, 105)",6,-580;p.pnl(110),6,80]
**Follow the state**
>> Follow it through. Buy ten at a hundred: quantity ten, cash down a thousand. Sell four at a hundred and five: quantity six, cash up four hundred and twenty. Now mark the rest at one hundred and ten. Six times one ten is six sixty, less five eighty, so the profit is eighty.
[]
**When to use one**
Data that changes together: yes
A single calculation: no, write a function
~~~
from dataclasses import dataclass

@dataclass
class Trade:
    ticker: str
    qty: int
    price: float
~~~
>> Do not reach for a class every time. If you have a single calculation, write a function. Use a class when several pieces of data change together and must stay consistent. For simple records, a data class writes the boring parts for you, including a readable printout and a sensible equals.
worked: How would you design a small limit order book? One ~Order~ data class (id, side, price, quantity). One ~Book~ class that owns the orders and has three methods: ~add~, ~cancel~ and ~best~. The caller never touches the lists inside, so you could change them later without breaking anything.
trap: One giant class that does everything. If you can't describe a class in one sentence without "and", split it.
? A ~Position~ buys 5 at 20, then sells 5 at 23. What does ~pnl(100)~ return? || = 15 || Quantity is 0, so the price doesn't matter. Cash is $-100+115 = 15$.
? What is ~self~? || The class ;; *The particular object the method was called on ;; A built-in Python function ;; The parent class || ~p.trade(10, 100)~ passes ~p~ in as ~self~.
? You need one function that converts a yield to a price. What's the best design? || A class with one method ;; *A plain function ;; A global variable ;; A data class || There's no state to keep, so a function is simpler.

# tools | python | 1 | The terminal, Git and a clean project | 13 | all | python4
why: Your GitHub is your evidence. A tidy project that someone else can run in two minutes says more than a line on a CV.
[table Command,What it does;cd folder,move into a folder;ls,list what's there;python main.py,run a program;pip install numpy,add a library;pytest,run your tests]
**Five commands cover most days.**
>> The terminal is just a way to type instructions instead of clicking. Five commands cover most days. Move into a folder. See what is in it. Run a program. Install a library. Run your tests. Make a separate environment for each project, so one project's libraries cannot break another's.
[flow Edit > git add > git commit > git push > Others can see it]
**A commit is a save point with a reason**
~~~
git add var.py
git commit -m "Add historical VaR with tests"
git push
~~~
>> Git keeps every version of your work. You edit, choose what to save, and commit it with a short message that says why. Pushing sends it to GitHub. Commit small and often. A history of twenty sensible commits also proves that you built the thing yourself.
[]
**What a reviewer opens, in order**
~~~
README.md         what, how to run, results
requirements.txt  exact libraries
src/              the code
tests/            proof that it works
notebooks/        exploration only
~~~
>> A recruiter gives your project about a minute. They open the read me. So the first lines should say what it does, how to run it, and what you found, with one chart. Keep code in one folder and tests in another. Leave notebooks for exploring, not for the final logic.
worked: Turn a messy notebook into a project: 1) move the calculations into ~src/var.py~ as functions, 2) write three tests with answers you worked out by hand, 3) list the libraries, 4) write a README with one chart and one honest limitation, 5) ask a friend to run it without your help. Fix whatever they get stuck on.
trap: Committing secrets or big data files. Never push a password, an API key or data you're not allowed to share. Even if you delete it later, it stays in the history.
? What does ~git commit~ do? || Uploads your code ;; *Saves a snapshot on your computer with a message ;; Deletes old versions ;; Runs your tests || ~git push~ is what uploads it.
? What should the first lines of a README say? || Your full CV ;; The licence ;; *What the project does and how to run it ;; A list of every function || That's what a reader needs first.
? You pushed an API key by mistake. What comes first? || Delete the file and commit ;; *Cancel the key with whoever issued it ;; Rename the repository ;; Nothing, if it's private || It's already in the history, so the key has to stop working.

# events | prob | 2 | Events, complements and overlaps | 13 | all | tools
why: Before any formula, you need to say exactly what can happen. Many wrong interview answers come from a badly defined list of outcomes.
[grid 6 sum>=9]
**1. List equally likely outcomes. 2. Count the good ones.**
$P(\text{total} \ge 9) = \frac{10}{36} = \frac{5}{18}$
>> Probability starts with a list of everything that could happen. If the outcomes are equally likely, you just count. For two dice, treat them as different colours. That gives thirty six equally likely pairs. Totals from two to twelve are not equally likely, so never count those.
[]
**The complement:** $P(\text{at least one}) = 1 - P(\text{none})$
At least one six in 4 rolls: $1 - (5/6)^4 = 0.518$
>> The words at least one should make you think of the opposite. The chance of at least one six in four rolls is messy to count directly. The chance of no sixes is five sixths, four times over. Take that from one and you have the answer: a little better than evens.
[table ,B happens,B doesn't,Total;A happens,0.12,0.18,0.30;A doesn't,0.28,0.42,0.70;Total,0.40,0.60,1.00]
**Overlap:** $P(A\cup B) = P(A) + P(B) - P(A\cap B) = 0.3+0.4-0.12 = 0.58$
**Independent** means $P(A\cap B) = P(A)P(B)$
>> For A or B, add the two chances, then subtract the overlap, because you counted it twice. A small table keeps you honest. Two events are independent when the overlap is exactly the product. Here three tenths times four tenths is twelve hundredths, so these two are independent.
worked: Among 100 students, 40 take maths, 30 take economics and 15 take both. A student is picked at random. $P(\text{neither}) = 1 - (0.40 + 0.30 - 0.15) = 0.45$. For three groups, add singles, subtract pairs, add the triple.
trap: Mixing up "independent" with "can't both happen". If two events with positive chances exclude each other, seeing one tells you the other failed. That's as dependent as it gets.
? What's the probability of at least one head in 5 fair flips? || = 31/32 || $1 - (1/2)^5$.
? $P(A) = 0.5$, $P(B) = 0.4$ and they're independent. What's $P(A\text{ or }B)$? || = 0.7 || $0.5 + 0.4 - 0.2$.
? How many whole numbers from 1 to 100 are divisible by 2 or 5? || = 60 || $50 + 20 - 10$.

# counting2 | prob | 2 | Counting II: groups, repeats and derangements | 15 | all | counting
why: Harder counting questions look different but reuse three patterns: arrangements with repeats, stars and bars, and careful adding and subtracting.
[]
**Repeats:** divide out the copies
LEVEL: $\frac{5!}{2!\,2!} = 30$ arrangements
**Teams:** 9 people into 3 named teams of 3: $\frac{9!}{3!\,3!\,3!} = 1680$
Unnamed teams: divide by $3!$ again $= 280$
>> If some letters are the same, swapping them changes nothing, so divide by the number of ways to swap. The same idea splits people into teams. And ask whether the teams have names. If team A and team B are different, keep them. If they are just groups, divide again by the ways to shuffle the groups.
[]
**Stars and bars:** share $n$ identical things among $k$ people
$\binom{n+k-1}{k-1}$
10 coins, 3 people: $\binom{12}{2} = 66$
Everyone gets at least one: give one each first, $\binom{9}{2} = 36$
★★★ | ★★★★★ | ★★
>> To share ten identical coins between three people, draw ten stars in a row and slip in two dividers. Every picture is one way to share. So you are choosing two positions out of twelve. If everyone must get at least one, hand those out first and share what is left.
[bars 1:0,2:0.5,3:0.333,4:0.375,5:0.3667,6:0.3681]
**Derangements:** nobody gets their own hat
$\frac{D_n}{n!} = 1 - \frac1{1!} + \frac1{2!} - \frac1{3!} + \dots \to \frac1e \approx 0.368$
>> What is the chance that nobody gets their own hat back? Add and subtract overlaps and you get a neat series. It settles almost immediately at one over e, about thirty seven percent. With six people or six million, the answer is the same. That surprise is why interviewers like it.
worked: How many 5-card hands contain exactly one pair? Choose the pair's rank (13), its suits ($\binom42=6$), three other ranks ($\binom{12}{3}=220$), and a suit for each ($4^3=64$). $13\times6\times220\times64 = 1{,}098{,}240$. Divide by $\binom{52}{5} = 2{,}598{,}960$ to get 0.4226.
trap: Counting ordered and unordered at the same time. Decide which one you're using for the top and the bottom of the fraction, and say it out loud.
? How many different arrangements are there of the letters in BANANA? || = 60 || $6!/(3!\,2!) = 720/12$.
? In how many ways can you share 7 identical sweets among 3 children, if some may get none? || = 36 || $\binom{9}{2}$.
? Four letters go into four addressed envelopes at random. What's the probability that none is right? || = 3/8 || $D_4 = 9$ of the 24 arrangements.

# symmetry | prob | 2 | Symmetry: answers without the algebra | 14 | all | counting2
why: The best interview answers are often one sentence long. Symmetry is how you get them, especially with cards, queues and random orders.
[]
**Nobody is special**
A deck is shuffled. $P(\text{the 17th card is an ace}) = \frac{4}{52} = \frac1{13}$
You haven't seen the first 16, so position 17 is like position 1.
>> Shuffle a deck and ask about the seventeenth card. It feels like you should track the first sixteen. You do not. Nothing distinguishes position seventeen from position one, so the chance of an ace is one in thirteen. If you have no information, every position is the same.
[bars 1st gap:0.2,2nd gap:0.2,3rd gap:0.2,4th gap:0.2,5th gap:0.2]
**Gaps are equal on average**
4 aces split the other 48 cards into 5 gaps, each averaging $48/5 = 9.6$
Expected position of the first ace: $9.6 + 1 = 10.6$
>> How many cards until the first ace? The four aces cut the other forty eight cards into five groups. By symmetry, each group has the same average size, forty eight over five. So on average you see nine point six other cards, then the ace. No sums over fifty two cases.
[]
**Three people, one order**
$P(\text{A finishes before B}) = \frac12$, whoever else is in the race
$P(\text{A is the best of the first 5 to arrive}) = \frac15$
>> In a random order, any two people are equally likely to come first. It does not matter how many others there are. Likewise, among any five, each is equally likely to be the best. When a question asks who is first, biggest or last among a few, look only at those few.
worked: 100 passengers board a plane with 100 seats. The first sits at random. Everyone else takes their own seat if it's free, or a random free one. What's the chance the last person gets their own seat? The process only stops mattering when someone picks seat 1 or seat 100. Until then those two are treated identically, so each is equally likely to be taken first. The answer is $\frac12$.
trap: Using symmetry after you've been told something. Once you've seen the first card, the positions are no longer alike.
? A shuffled deck is dealt one card at a time. What's the probability that the last card is a spade? || = 1/4 || Every position is alike.
? 2 red and 8 black cards are shuffled. What's the expected number of cards you turn over up to and including the first red? || = 11/3 || Three gaps share 8 black cards: $8/3 + 1$.
? Seven runners finish in a random order. What's the probability that Ann beats both Bob and Cat? || = 1/3 || Only those three matter, and each is equally likely to be first.

# continuous | prob | 2 | Continuous random variables | 15 | all | distributions
why: Prices, waiting times and errors aren't whole numbers. Density and cumulative distribution are the two views you need, and switching between them solves most questions.
[normal 0 1 -1 1]
**Density $f$:** area is probability. $P(a<X<b) = \int_a^b f(x)dx$
**Cumulative $F$:** $F(x) = P(X\le x)$, and $f = F'$
>> For a continuous variable, the chance of any exact value is zero, so we talk about areas. The density is a curve whose area gives probability. The cumulative function adds up area from the left. Go from density to cumulative by integrating, and back by differentiating.
[]
**Example:** $f(x) = 2x$ on $[0,1]$
$F(x) = x^2 \qquad P(X > 0.5) = 1 - 0.25 = 0.75$
$E[X] = \int_0^1 x\cdot 2x\,dx = \frac23$
$E[X^2] = \int_0^1 2x^3dx = \frac12 \qquad \text{Var} = \frac12-\frac49 = \frac1{18}$
>> Take a density of two x between zero and one. Bigger values are more likely. The cumulative is x squared. For the average, weight each x by its density and integrate, which gives two thirds. The variance is the average square minus the square of the average, as always.
[]
**New variable from old: go through $F$**
$U$ uniform on $[0,1]$, $Y = U^2$
$P(Y\le y) = P(U\le\sqrt y) = \sqrt y \Rightarrow f_Y(y) = \frac{1}{2\sqrt y}$
**Simulate anything:** $X = F^{-1}(U)$
>> To find the distribution of a function of something, do not guess the density. Write down the cumulative chance, rearrange it into a statement about the thing you know, then differentiate. Run it backwards and you can simulate any distribution: put a uniform random number through the inverse cumulative function.
worked: How do you simulate an exponential waiting time with rate $\lambda$ from a uniform $U$? $F(x) = 1-e^{-\lambda x}$. Set it equal to $U$ and solve: $x = -\ln(1-U)/\lambda$. With $\lambda=2$ and $U=0.5$, $x = 0.3466$, the median.
trap: Thinking a density can't be above 1. It can. A uniform on $[0, 0.5]$ has density 2 everywhere. Only the total area has to be 1.
? $X$ has density $3x^2$ on $[0,1]$. What is $P(X < 0.5)$? || = 0.125 || $F(x) = x^3$.
? For the same density $3x^2$ on $[0,1]$, what's $E[X]$? || = 0.75 || $\int_0^1 3x^3dx = 3/4$.
? $U$ is uniform on $[0,1]$. What's $E[U^2]$? || = 1/3 || $\int_0^1 u^2du$.

# geomprob | prob | 2 | Geometric probability: draw the square | 13 | all | continuous
why: When two random times or lengths appear in a question, draw a square and shade the good part. Most of these questions become GCSE areas.
[square meet 0.25]
**Two friends arrive at random within an hour and wait 15 minutes.**
They meet if $|x-y| < \frac14$
$P = 1 - \left(\frac34\right)^2 = \frac7{16}$
>> Two people each arrive at a random time in the hour and wait fifteen minutes. Put one arrival time across and the other up. Every point in the square is equally likely. They meet inside the diagonal band. The two leftover triangles fit together into a square with side three quarters. So the chance is one minus nine sixteenths.
[square sum 1]
**Sum below 1:** $P(x+y<1) = \frac12$
For three uniforms, $P(x+y+z<1) = \frac16$. For $n$: $\frac1{n!}$
>> The chance that two uniform numbers add to less than one is the triangle under the diagonal, a half. With three numbers it is a corner of a cube, a sixth. In general it is one over n factorial. That leads to a lovely fact: the average number of uniforms you need to pass one is e.
[]
**Broken stick:** break a stick at two random points. Do the pieces make a triangle?
Every piece must be shorter than $\frac12$
$P = \frac14$
>> Break a stick at two random places. The pieces form a triangle only if no piece is longer than half. For each of the three pieces, the chance that it is too long is a quarter, and two pieces cannot both be. So the chance of failing is three quarters, and success is a quarter.
worked: Two uniform numbers on $[0,1]$. What's $P(xy < \frac12)$? Shade below the curve $y = \frac{1}{2x}$. For $x<\frac12$ every $y$ works: area $\frac12$. For $x>\frac12$: $\int_{1/2}^1\frac{1}{2x}dx = \frac12\ln2$. Total $0.5+0.3466 = 0.847$.
trap: Assuming "random" is clear. A random chord of a circle has different answers depending on how you choose it. Ask how the randomness is generated.
? Two friends arrive at random in the same hour, and each waits 20 minutes. What's the probability that they meet? || = 5/9 || $1 - (2/3)^2$.
? $x$ and $y$ are uniform on $[0,1]$. What's $P(x > 2y)$? || = 1/4 || A triangle with base 1 and height $\frac12$.
? A dart lands at random in a circle of radius 1. What's the probability that it's within 0.5 of the centre? || = 1/4 || Areas go as the square of the radius.

# orderstats | prob | 2 | Maximums, minimums and order statistics | 14 | all | geomprob
why: "What's the expected maximum of three dice?" The max and min have a simple trick: work with the cumulative chance, because everyone has to be below the line.
[]
$P(\max \le x) = P(\text{all}\le x) = F(x)^n$
$P(\min > x) = P(\text{all} > x) = (1-F(x))^n$
>> The maximum is below a level only when every single one is below it. So multiply the cumulative chances. The minimum is above a level only when every one is above it. These two lines turn questions about extremes into powers.
[bars 1:0.0278,2:0.0833,3:0.1389,4:0.1944,5:0.25,6:0.3056]
**Max of two dice:** $P(\max = k) = \frac{k^2-(k-1)^2}{36} = \frac{2k-1}{36}$
$E[\max] = \frac{161}{36} = 4.47$
>> For two dice, the chance that the biggest is at most k is k squared over thirty six. Subtract neighbours to get each bar. Six is the most likely maximum, at eleven in thirty six. The average is four point four seven, nearly a full point above a single die.
[]
**$n$ uniforms on $[0,1]$ split it into $n+1$ equal gaps, on average**
$E[\max] = \frac{n}{n+1} \qquad E[\min] = \frac1{n+1}$
$E[k\text{th smallest}] = \frac{k}{n+1}$
>> For uniform numbers there is a beautiful shortcut. Drop n points on a line and they cut it into n plus one gaps. By symmetry the gaps have the same average length. So the maximum averages n over n plus one, the minimum one over n plus one, and everything else sits evenly between.
worked: Two people each bid a uniform number between 0 and 100. What's the expected gap between the bids? The two points make three equal gaps on average, so the middle one is $100/3 = 33.3$.
trap: Averaging too early. The expected maximum isn't the maximum of the averages. Two dice each average 3.5, but the bigger one averages 4.47.
? What's the expected maximum of 4 independent uniforms on $[0,1]$? || = 0.8 || $4/5$.
? Three dice are rolled. What's the probability that the highest is at most 4? || = 8/27 || $(4/6)^3$.
? Three machines each last an exponential time with mean 6 years. How long on average until the first one fails? || = 2 || Rates add: $3\times\frac16 = \frac12$ a year, so the mean is 2.

# joint | prob | 2 | Two variables at once, and adding normals | 15 | all | orderstats
why: Portfolios, hedges and spreads are sums of related things. The normal family makes them easy, and bivariate normals are a favourite research interview topic.
[scatter 0.8]
**Joint density $f(x,y)$:** volume is probability
**Marginal:** ignore one: $f_X(x) = \int f(x,y)dy$
**Independent** if $f(x,y) = f_X(x)f_Y(y)$
>> With two variables you have a cloud, not a curve. The joint density says where the cloud is thick. To forget one variable, add up over it. If the joint density factorises into a piece for x times a piece for y, they are independent. This cloud leans, so knowing x tells you something about y.
[]
**Adding normals**
$X\pm Y \sim N(\mu_X\pm\mu_Y,\ \sigma_X^2+\sigma_Y^2 \pm 2\rho\sigma_X\sigma_Y)$
Independent, $\sigma$ of 3 and 4: the sum **and** the difference have $\sigma = 5$
>> If X and Y are jointly normal, any mix of them is normal. So you only need the mean and the variance. For independent ones the variances add, even when you subtract. A three and a four make a five, like the sides of a right-angled triangle.
[scatter 0.8 line]
**Best guess of $Y$ after seeing $X$** (both standard normal)
$E[Y\mid X=x] = \rho x \qquad \text{Var}(Y\mid X) = 1-\rho^2$
$\rho=0.8,\ x=2$: guess $1.6$, spread $0.6$
>> Now suppose you see X. For standard normals with correlation rho, your best guess for Y is rho times x. It is pulled back towards the average. And your uncertainty shrinks, from one to the square root of one minus rho squared. That one line contains linear regression, hedging and most signal research.
worked: $X$ and $Y$ are independent standard normals. What's $P(X > 0 \text{ and } X+Y>0)$? The pair is symmetric around the origin, so turn it into angles. The two half-planes have edges at 45 degrees to each other, so they overlap in $180-45=135$ degrees: $135/360 = 3/8$.
trap: "Zero correlation means independent." That's true for jointly normal variables but not in general. $X$ and $X^2$ have zero correlation when $X$ is a standard normal.
? $X$ and $Y$ are independent normals with standard deviations 6 and 8. What's the standard deviation of $X-Y$? || = 10 || $\sqrt{36+64}$.
? $X$ and $Y$ are standard normals with correlation 0.6. You see $X = 1.5$. What's your best guess for $Y$? || = 0.9 || $\rho x$.
? $X$ and $Y$ are independent standard normals. What's the variance of $2X + 3Y$? || = 13 || $4 + 9$.

# condexp | prob | 2 | Conditional expectation and the tower rule | 15 | all | joint
why: Break a hard average into easier averages, one per case. This single idea solves random sums, multi-stage games and much of pricing.
[split Today; 0.5:Good season:average 10; 0.5:Bad season:average 2]
**Tower rule:** $E[X] = E\big[E[X\mid Y]\big]$
Average each branch, then average the branches.
>> If a problem has stages, split on what happens first. Work out the average in each branch as if you knew you were there. Then average those answers, weighted by the chance of each branch. That is the tower rule, and it is how you handle anything with more than one step.
[]
**Roll a die, then flip that many coins. Expected heads?**
Given the roll $N$: $E[H\mid N] = N/2$
So $E[H] = E[N]/2 = 3.5/2 = 1.75$
**Random sums:** $E[X_1+\dots+X_N] = E[N]\,E[X]$
>> Roll a die, flip that many coins, count the heads. Pretend you know the roll. Then the average is half of it. Now average over the roll: half of three and a half. The same argument says that the average total of a random number of claims is the average number times the average size.
[]
**Variance has two parts**
$\text{Var}(X) = E[\text{Var}(X\mid Y)] + \text{Var}(E[X\mid Y])$
noise inside each case + spread between cases
Dice and coins: $\frac{3.5}{4} + \frac{35/12}{4} = 0.875+0.729 = 1.604$
>> Variance splits as well. There is the noise you would have even if you knew the case. Then there is the extra spread because the cases have different averages. Forget the second part and you will understate risk. That is exactly the mistake of using one average volatility when it changes from day to day.
worked: An insurer gets a Poisson number of claims, averaging 20, each with mean £500 and standard deviation £300. Mean total: $20\times500 = £10{,}000$. Variance: $E[N]\sigma^2 + \text{Var}(N)\mu^2 = 20\times 90{,}000 + 20\times250{,}000 = 6.8\text{m}$. Standard deviation: £2,608.
trap: Using $E[X/Y] = E[X]/E[Y]$. Averages of ratios aren't ratios of averages. Condition on $Y$ first.
? You flip a fair coin. Heads: you roll one die. Tails: you roll two and add them. What's your expected total? || = 5.25 || $\frac12\times3.5+\frac12\times7$.
? A shop gets 40 customers a day on average, each spending £12 on average, independently. What's the expected takings in pounds? || = 480 || $E[N]E[X]$.
? A trader's daily standard deviation is 1 on calm days and 3 on wild days. Each is equally likely and the mean is always 0. What's the variance of a random day? || = 5 || $\frac12(1)+\frac12(9)$. The means are equal, so there's no second part.

# poissonproc | prob | 2 | Random arrivals: the Poisson process | 14 | all | condexp
why: Trades, defaults, claims and buses all arrive at random. Two linked distributions, Poisson and exponential, answer nearly every question about them.
[bars 0:0.0498,1:0.1494,2:0.224,3:0.224,4:0.168,5:0.1008,6:0.0504,7:0.0216,8:0.0081]
Rate $\lambda$ per hour, watch for $t$ hours
$P(N=k) = e^{-\lambda t}\frac{(\lambda t)^k}{k!}$
Mean $=$ variance $= \lambda t$
>> Imagine events that arrive independently at a steady average rate. The number you see in a window follows the Poisson distribution. You only need one number, the expected count. Here it is three. Notice that the mean and the variance are the same, which gives you a quick check on real data.
[fn expdecay 0 5]
**Gaps between arrivals are exponential**
$P(T>t) = e^{-\lambda t} \qquad E[T] = 1/\lambda$
**Memoryless:** $P(T > s+t\mid T>s) = P(T>t)$
>> Now look at the gaps. The chance that nothing happens for t hours is e to the minus lambda t. So the waits are exponential. They also have no memory. If you have already waited ten minutes, your expected remaining wait has not changed at all. Real buses are not like this. Random trades nearly are.
[]
**Merge:** rates add. **Split:** rates share.
Buys at 6 an hour, sells at 4 an hour
All trades: rate $10$.   $P(\text{next is a buy}) = \frac{6}{10}$
>> Two streams of arrivals merge into one, and the rates simply add. And whichever comes next is a buy with probability six over ten, its share of the total rate. This race between exponential clocks appears everywhere, from order books to which borrower defaults first.
worked: Trades arrive at 12 an hour. What's the chance of no trade in the next 10 minutes? Expected count: $12\times\frac16=2$. $P(0) = e^{-2} = 0.135$. And the chance of at least two is $1 - e^{-2}(1+2) = 0.594$.
trap: Forgetting to scale the rate to the window. Convert to "expected number in this window" first, then use the formula.
? Trades arrive at 3 a minute. What's the mean wait for the next one, in seconds? || = 20 || $1/3$ of a minute.
? Defaults arrive at 0.5 a year. What's the probability of none in 2 years? Three decimal places. || = 0.368 ~0.001 || $e^{-1}$.
? Type A orders arrive at 2 a second and type B at 6 a second. What's the probability that the next is type A? || = 0.25 || $2/(2+6)$.

# collisions | prob | 2 | Birthdays, coupons and collisions | 13 | all | poissonproc
why: Two classics with one lesson: collisions happen much sooner than you'd think, and collecting a full set takes much longer.
[bars 10:0.117,15:0.253,20:0.411,23*:0.507,30:0.706,40:0.891]
**Birthdays:** $P(\text{no match}) = \frac{365}{365}\cdot\frac{364}{365}\cdots$
$\approx e^{-n(n-1)/(2\cdot365)}$
23 people is enough for a 50% chance.
>> In a room of twenty three people, a shared birthday is more likely than not. It feels wrong because you think about your own birthday. But there are two hundred and fifty three pairs, and each has a chance. The rule of thumb is that collisions appear at around one point two times the square root of the number of slots.
[bars 1st:1,2nd:1.2,3rd:1.5,4th:2,5th:3,6th:6]
**Coupon collector:** rolls to see every face of a die
$6\left(1+\frac12+\frac13+\frac14+\frac15+\frac16\right) = 14.7$
In general, about $n\ln n + 0.58n$
>> How many rolls until you have seen all six faces? The first is always new. After that, each new face is harder to find. When five are done, only one roll in six helps, so that last face alone takes six rolls on average. Add up the waits and you get fourteen point seven.
[]
**Count pairs with linearity**
$E[\text{matching pairs}] = \binom n2\frac1{365}$
**Empty boxes:** $n$ balls into $n$ boxes: about $\frac1e = 37\%$ stay empty
>> If you only need an average, use linearity over pairs. It is quick and exact. And here is a cousin. Throw n balls into n boxes at random. Each box is missed by every ball with probability near one over e. So more than a third of the boxes end up empty. That is why bootstrap samples miss about thirty seven percent of the data.
worked: A hash table has 1,000,000 slots. Roughly how many random keys until a collision is more likely than not? $1.18\sqrt{10^6} \approx 1{,}180$. Far fewer than most people guess.
trap: Answering a different question. "Someone shares my birthday" needs 253 people. "Any two people match" needs 23.
? What's the expected number of rolls of a fair four-sided die to see all four faces? Two decimal places. || = 8.33 ~0.01 || $4(1+\frac12+\frac13+\frac14) = 25/3$.
? 20 people are in a room. What's the expected number of pairs who share a birthday? Two decimal places. || = 0.52 ~0.005 || $\binom{20}{2}/365 = 190/365$.
? Out of 5 cereal toys you've found 3 different ones. How many more boxes, on average, for the next new one? || = 2.5 || Chance of a new one is $2/5$.

# stopping | prob | 2 | When to stop: games with a choice | 15 | all | collisions
why: "You can roll up to three times. What's the game worth?" You're pricing an option, and the method is always to work backwards from the end.
[flow Last decision first > Value of waiting > Compare with stopping now > Step back one > Repeat]
**Stop when what you hold beats the value of carrying on.**
>> Any game with a choice is solved from the end. Work out what the last stage is worth. That is the value of waiting. One step earlier, stop if you already hold more than that, and carry on if you do not. Then step back again. This is also exactly how an American option is priced.
[bars 1 roll:3.5,2 rolls:4.25,3 rolls:4.67,4 rolls:4.94]
**Paid the face value, may re-roll**
1 roll left: $3.5$
2 left: keep 4, 5, 6; $\frac12(5)+\frac12(3.5) = 4.25$
3 left: keep 5, 6; $\frac13(5.5)+\frac23(4.25) = 4.67$
>> With one roll left the game is worth three and a half. With two, keep a four or better, because those beat three and a half. That is worth four and a quarter. With three rolls, four is no longer good enough, so keep only a five or a six. More chances make you fussier.
[]
**Roll as long as you like, but a 1 loses everything**
Holding $s$, one more roll changes you by: $\frac56\cdot4 - \frac16 s$
Worth it while $s < 20$
>> Try a push-your-luck game. You add up your rolls and can stop at any time, but rolling a one wipes you out. If you hold s, five times out of six you gain four on average, and one time in six you lose s. Those balance at twenty. So keep rolling below twenty, and stop at twenty or more.
worked: The secretary problem. You see 100 candidates one by one, in random order, and must say yes or no on the spot. How do you maximise the chance of getting the best? Watch the first $100/e\approx37$ without choosing, then take the next one who beats them all. You win about 37% of the time.
trap: Using what you've already spent. Whether to continue depends only on what you hold and what comes next, not on how unlucky you've been.
? You may roll a fair 20-sided die once and take its value, or re-roll once. What's the game worth? || = 13 || Keep 11 to 20 (average 15.5), otherwise re-roll (10.5): $\frac12(15.5+10.5)$.
? In the push-your-luck game above you hold 12. What's the expected change from one more roll? || = 4/3 || $\frac56\times4-\frac16\times12 = \frac{20}{6}-2$.
? You draw a uniform number on $[0,1]$ and may swap it once for a fresh one. What's the value with best play? || = 0.625 || Keep above 0.5 (average 0.75), otherwise 0.5: $\frac12(0.75+0.5)$.

# bounds | prob | 2 | Inequalities: Markov, Chebyshev and Jensen | 13 | research,risk,trade | stopping
why: Sometimes you don't know the distribution. These three let you say something true anyway, and Jensen explains why options are worth more when volatility rises.
[table Name,You need,You get;Markov,"mean, never negative",P(X ≥ a) ≤ mean / a;Chebyshev,mean and variance,P(k or more sd away) ≤ 1/k²;Jensen,a curve that bends up,E[f(X)] ≥ f(E[X])]
**More knowledge, tighter bound.**
>> Three inequalities, in order of how much you know. If all you have is an average and the thing is never negative, Markov limits how often it can be large. Add the variance and Chebyshev limits how far it can stray. And Jensen compares the average of a curve with the curve at the average.
[normal 0 1 -2 2]
**Chebyshev is safe but loose**
2 sd away: at most $\frac14$ for anything, but $4.6\%$ for a normal
3 sd away: at most $\frac19$, against $0.27\%$
>> Chebyshev holds for every distribution, however strange. The price is that it is loose. It says at most a quarter lies beyond two standard deviations, when for a bell curve it is under five percent. In risk work that gap matters, because markets are not bell curves and the true answer lies somewhere between.
[fn sq -2 2]
**Jensen:** for a curve that bends up, spread helps you
$E[X^2]\ge(E[X])^2$, and the gap is the variance
A call option's payoff bends up, so more volatility means more value.
>> Jensen says that if a function curves upwards, the average of the function beats the function of the average. Think of x squared: the difference is exactly the variance. An option payoff also bends upwards. So the more the share price can spread out, the more the option is worth, even though the average price has not moved.
worked: A fund returns either +50% or −40%, equally likely. The average return is +5%. But the average log return is $\frac12(\ln1.5+\ln0.6) = \frac12\ln 0.9 = -5.3\%$. The log bends down, so Jensen goes the other way. On average you gain, but the typical investor shrinks.
trap: Reading a bound as an estimate. "At most 25%" doesn't mean "about 25%".
? Incomes average £30,000 and are never negative. What's the largest possible share of people earning £150,000 or more, as a percentage? || = 20 || Markov: $30/150$.
? Any distribution has mean 100 and standard deviation 10. At most what percentage lies 40 or more away from the mean? || = 6.25 || Chebyshev with $k=4$: $1/16$.
? $X$ is 1 or 3 with equal chance. What's $E[X^2] - (E[X])^2$? || = 1 || $5 - 4$, the variance.

# stationary | prob | 2 | Long-run behaviour of Markov chains | 14 | all | markov
why: Credit ratings, volatility regimes and web pages all move between states. The long-run share of time in each state is one small set of equations.
[table From / to,Calm,Wild;Calm,0.9,0.1;Wild,0.4,0.6]
**Rows add to 1.** Tomorrow $=$ today's row vector $\times P$
Start calm: tomorrow $(0.9, 0.1)$; day after $(0.85, 0.15)$
>> Put the chance of moving from each state to each other state in a table. Each row adds up to one. To step forward a day, multiply today's probabilities by the table. If it is calm today, there is a ninety percent chance of calm tomorrow and eighty five percent the day after.
[bars Calm:0.8,Wild:0.2]
**Long run:** flow out = flow in
$\pi_C\times0.1 = \pi_W\times0.4 \Rightarrow \pi_C = 4\pi_W$
$\pi = (0.8,\ 0.2)$
>> Carry on for long enough and the starting point is forgotten. The shares settle where the flow out of each state equals the flow in. Here one tenth of the calm share leaves, and four tenths of the wild share leaves. For those to balance, calm must be four times bigger. Eighty percent against twenty.
[]
**Two quick facts**
Average time to return to a state: $1/\pi$   (wild: $1/0.2 = 5$ days)
Random walk on a graph: $\pi\propto$ number of connections
>> Two facts are worth keeping. The average time to come back to a state is one over its long-run share, so wild days come back every five days on average. And on a network where you follow a random link each time, you spend time at each place in proportion to how many links it has.
worked: A knight moves at random on a chessboard, starting in a corner. How many moves until it's back, on average? A corner has 2 legal moves. All squares together have 336. So $\pi = 2/336$ and the average return time is $168$ moves. No matrix needed.
trap: Expecting convergence when the chain just alternates. A chain that flips between two states every step never settles, even though its long-run shares are 50/50.
? A chain leaves state A with probability 0.3 a step and leaves state B with probability 0.2. What's the long-run share of time in A? || = 0.4 || $0.3\pi_A = 0.2\pi_B$, so $\pi_A = 0.2/0.5$.
? For that chain, what's the average number of steps to return to A? || = 2.5 || $1/0.4$.
? A graph is a triangle ABC with an extra point D joined only to A. A random walker follows links at random. What share of the time is it at A? || = 3/8 || Degrees are 3, 2, 2 and 1, adding to 8.
`);
