/* Chapter 11, programming, first half: Python, data and SQL. */
addDeep(String.raw`
@@ python1
goal: Read a short program and say what it does, line by line ;; Write loops, choices and functions ;; Predict what a program prints before running it
# A program is a list of instructions
The computer reads from the top, one line at a time, and remembers names. The box on the right is its memory.
~~~trace Step through your first program
price = 100
price = price + 5
fee = 2
total = price * 3 + fee
print(total)
~~~
Read ~price = price + 5~ as "work out the right side, then store it under the name on the left". It isn't an equation.
::predict After ~a = 1~, ~b = a~, ~a = 10~, what is ~b~? || *1 ;; 10 ;; an error || ~b = a~ copied the number 1 into ~b~. Changing ~a~ later doesn't reach back.
# Choices
~~~trace Which branch runs?
loss = 7
limit = 5
if loss > 2 * limit:
    status = "stop trading"
elif loss > limit:
    status = "warn the desk"
else:
    status = "fine"
print(status)
~~~
Exactly one branch runs: the first whose test is true. The indented lines belong to the test above them.
# Loops
~~~trace Add up a list
prices = [100, 102, 99]
total = 0
for p in prices:
    total = total + p
mean = total / len(prices)
print(round(mean, 2))
~~~
This shape (start at nothing, go through, update) is behind sums, counts, maximums and most interview questions.
~~~trace Keep the best so far
prices = [7, 12, 9, 15, 11]
best = prices[0]
for p in prices:
    if p > best:
        best = p
print(best)
~~~
# Functions
~~~trace What happens in a call
def gain(bought, sold):
    change = sold - bought
    return change / bought

a = gain(100, 105)
b = gain(80, 60)
print(a, b)
~~~
A call opens a **fresh** box of names. ~change~ exists only while the function runs. ~return~ hands one value back, and the box is thrown away.
::table Arithmetic that surprises people
Write | Get | Name
~7 / 2~ | 3.5 | true division, always a decimal
~7 // 2~ | 3 | divide and round down
~-7 // 2~ | -4 | down means towards minus infinity
~7 % 2~ | 1 | the remainder
~2 ** 10~ | 1024 | power
? ~x = 3~, then ~for i in range(4): x = x + i~. What is ~x~? || = 9 || ~range(4)~ gives 0, 1, 2, 3. So $3 + 6$.
::trap
~range(5)~ stops at 4. Most first bugs are off by one. Try your loop on a list of one item and on an empty one.
::fill Your turn
? ~17 % 5~? = 2 || $17 = 3 \times 5 + 2$.
? ~len(range(2, 11))~? = 9 || $11 - 2$.
? ~n = 0~, then ~while 2 ** n < 50: n = n + 1~. The final ~n~? = 6 || $2^6 = 64$ is the first at or above 50.

@@ python2
goal: Choose between a list, a dictionary and a set ;; Slice without off-by-one errors ;; Turn a loop into one clean line, and know when not to
# Places in a list
Think of the numbers as pointing at the **gaps** between items. Then ~p[1:3]~ is everything between gap 1 and gap 3.
~~~py Slicing
p = [100, 102, 99, 105, 107]
print(p[0], p[-1])      # first and last
print(p[1:3])           # from place 1, stop before 3
print(p[-2:])           # the last two
print(p[::-1])          # backwards
print(p[1:])            # all but the first
print(list(zip(p, p[1:])))    # each value with the next one
~~~
That last line is how you get returns without touching an index.
# Dictionaries: look up by name
~~~trace Count things
sides = ["buy", "sell", "buy", "buy"]
count = {}
for s in sides:
    count[s] = count.get(s, 0) + 1
print(count)
~~~
~count.get(s, 0)~ means "what's stored under this name, or 0 if there's nothing yet".
::graph buckets | Why a dictionary is instant. The name is turned into a number, which says where to look. Add buckets and each one gets shorter.
::table Which one?
 | Order? | Repeats? | "Is x in it?" with a million items
list ~[1, 2]~ | yes | yes | slow: checks one by one
dict ~{"a": 1}~ | yes, by insertion | names are unique | instant
set ~{1, 2}~ | no | no | instant
tuple ~(1, 2)~ | yes, but frozen | yes | slow, but it can be a dictionary key
::predict You must remove repeats from 5 million trade IDs. Best tool? || A list and ~if x not in seen~ ;; *A set ;; Sort by hand || A list would check up to 5 million items for each ID: about 10 trillion checks. A set does each in one.
# One-line loops
~~~py The same thing, two ways
trades = [("AAA", 50), ("BBB", -20), ("AAA", 30), ("CCC", 5)]

buys = []
for ticker, qty in trades:
    if qty > 0:
        buys.append(qty)

print(buys)
print([q for t, q in trades if q > 0])            # same, in one line

net = {}
for t, q in trades:
    net[t] = net.get(t, 0) + q
print(net)
print(sorted(net.items(), key=lambda kv: -kv[1]))   # biggest first
~~~
If you need two ~if~s and two ~for~s, go back to a proper loop. Clever isn't the aim. Clear is.
# Two names, one list
~~~trace The bug everyone meets once
a = [1, 2]
b = a
b.append(3)
c = a.copy()
c.append(4)
print(a, b, c)
~~~
~b = a~ doesn't copy a list. It gives the same list a second name, so changing one changes "both".
? ~p = [5, 6, 7, 8, 9]~. What is ~sum(p[1:4])~? || = 21 || $6 + 7 + 8$.
::trap
Never remove items from a list while looping over it. It skips some. Build a new list instead.
::fill Your turn
? ~len({3, 3, 4, 5, 5})~? = 3 || A set drops repeats.
? ~d = {"a": 2}~. ~d.get("b", 7)~? = 7 || The fallback.
? ~[x * x for x in range(5)][-1]~? = 16 || $4^2$.

@@ python3
goal: Split a job into small functions ;; Find a bug from its error message ;; Write tests that catch you out
# Small functions
Each should do one thing, take what it needs as inputs, and hand back a result. Then you can test it alone.
~~~py One job each
def returns(prices):
    return [b / a - 1 for a, b in zip(prices, prices[1:])]

def mean(xs):
    if not xs:
        raise ValueError("mean of an empty list")
    return sum(xs) / len(xs)

def stdev(xs):
    m = mean(xs)
    return (sum((x - m) ** 2 for x in xs) / (len(xs) - 1)) ** 0.5

def volatility(prices, days=252):
    """Yearly volatility from daily prices."""
    return stdev(returns(prices)) * days ** 0.5

p = [100, 102, 101, 104, 103]
print([round(r, 4) for r in returns(p)])
print(f"{volatility(p):.1%}")
~~~
::predict Someone calls ~volatility([100])~. What happens? || It returns 0 ;; *It stops with "mean of an empty list" ;; It returns nonsense || One price has no returns. A loud, clear error beats a quiet wrong number. In risk, a quiet wrong number gets reported.
# Read the error from the bottom
~~~py An error, caught so you can read it
import traceback
def pnl(position, move):
    return position * move
def total(book, moves):
    return sum(pnl(book[t], moves[t]) for t in book)
try:
    total({"AAA": 100, "BBB": 50}, {"AAA": 0.02})
except KeyError:
    print(traceback.format_exc().strip().splitlines()[-1])
~~~
Last line first: ~KeyError: 'BBB'~. Something was looked up that isn't there. Then the line above says where. So there's a position with no price move. Data problem, not a maths problem.
::table The errors you'll meet
Error | It means | Look for
~NameError~ | no such name | a typo, or used before set
~TypeError~ | wrong kind of thing | adding text to a number
~IndexError~ | no such place | off by one
~KeyError~ | no such name in the dictionary | missing data
~ZeroDivisionError~ | divided by zero | an empty list, a zero price
# Test the edges
~~~py Tests are just statements that must be true
def max_drawdown(values):
    """Largest fall from a peak, as a fraction."""
    peak, worst = values[0], 0.0
    for v in values:
        peak = max(peak, v)
        worst = max(worst, 1 - v / peak)
    return worst

assert max_drawdown([100, 120, 90, 130]) == 0.25      # ordinary
assert max_drawdown([1, 2, 3]) == 0                    # never falls
assert max_drawdown([100]) == 0                        # one value
assert abs(max_drawdown([100, 50, 200, 90]) - 0.55) < 1e-12   # later fall is worse
print("all passed")
~~~
%% near(1-90/200,.55)

Four tests, four different kinds: ordinary, boring, tiny, tricky.
# A default that remembers
~~~py A famous trap
def add(x, basket=[]):
    basket.append(x)
    return basket

print(add(1))
print(add(2))      # you'd expect [2]
~~~
The empty list is made **once**, when the function is defined, and shared by every call. Use ~basket=None~ and create it inside.
? ~max_drawdown([80, 100, 70, 90, 60])~. What does it return? || = 0.4 || Peak 100, lowest after it 60.
::trap
Changing code until the error goes away. First say in one sentence why it failed. If you can't, print the values just before that line.
::fill Your turn
? How many returns come from 250 prices? = 249 || One fewer.
? The drawdown from 50 to 40? = 0.2 || $1 - 40/50$.
? Sample standard deviation of [1, 3]? = 1.414 ~0.001 || $\sqrt{2/1}$.

@@ python4
goal: Read and write a small class ;; Know when a class earns its place ;; Say what a generator saves you
# Data with its own functions
A **class** is a template. An **object** is one thing made from it. ~self~ is "this particular one".
~~~trace Two positions, one template
class Position:
    def __init__(self, ticker, qty, price):
        self.ticker = ticker
        self.qty = qty
        self.price = price
    def value(self):
        return self.qty * self.price

a = Position("AAA", 50, 20)
b = Position("BBB", -10, 35)
print(a.value() + b.value())
~~~
~a.value()~ is Python's way of saying ~Position.value(a)~. That's all ~self~ is.
# One question, many answers
~~~py Different bonds, same question
from dataclasses import dataclass

@dataclass
class ZeroBond:
    face: float
    years: float
    def price(self, r):
        return self.face / (1 + r) ** self.years

@dataclass
class CouponBond:
    face: float
    coupon: float
    years: int
    def price(self, r):
        c = self.coupon * self.face
        flows = [c] * (self.years - 1) + [c + self.face]
        return sum(f / (1 + r) ** t for t, f in enumerate(flows, 1))

book = [ZeroBond(100, 5), CouponBond(100, 0.04, 3)]
print([round(b.price(0.05), 2) for b in book])
bump = sum(b.price(0.0501) - b.price(0.05) for b in book)
print("value change for +1 basis point:", round(bump, 4))
~~~
%% near(100/1.05**5,78.35,.01) and near(sum(4/1.05**t for t in (1,2,3))+100/1.05**3,97.28,.01)

The code that uses the book never asks what kind of bond it has. Add a new kind tomorrow and nothing else changes. That idea, **polymorphism**, is why trading libraries are built this way.
::predict You need one function that turns a volatility into a yearly one. Class or function? || Class, it's more professional ;; *Function ;; Both || No data to keep between calls, so no class. A class earns its place when several functions share the same data.
# Generators: one at a time
~~~trace It pauses at each yield
def running_total(xs):
    total = 0
    for x in xs:
        total += x
        yield total

out = []
for t in running_total([3, 4, 5]):
    out.append(t)
print(out)
~~~
A list of a billion ticks needs a billion slots of memory. A generator needs one.
# Decorators, in one example
~~~py Wrap a function without changing it
from functools import lru_cache

calls = 0
@lru_cache(None)
def ways(n):
    """Ways to climb n stairs in ones and twos."""
    global calls
    calls += 1
    return 1 if n < 2 else ways(n - 1) + ways(n - 2)

print(ways(60), "found with", calls, "calls")
~~~
Without the cache that would take trillions of calls. The ~@~ line replaces ~ways~ with a version that remembers its answers.
? A class ~Fund~ has method ~nav(self, fee)~. For object ~f~, how many values do you put in the brackets when calling it? || = 1 || ~f.nav(0.01)~. Python supplies ~self~.
::trap
Building a tower of classes for a ten-line job. In an interview, start with a function and say when you'd move to a class.
::fill Your turn
? A zero bond pays 121 in 2 years at 10%. Its price? = 100 || $121/1.21$.
? ~running_total([1, 2, 3, 4])~. The last value it yields? = 10 || The sum.
? With memory, how many different values does ~ways(10)~ need to work out? = 11 || $n = 0$ to 10.

@@ tools
goal: Keep every version of your work with Git ;; Make a project someone else can run ;; Write a test file a reviewer trusts
# Git: a save button with memory
Three places: your **folder**, the **staging area** (what will go in the next save), and the **history**.
~~~sh The loop you'll do every day
git status                    # what changed?
git diff                      # exactly how?
git add var.py                # choose what to save
git commit -m "Use 6th worst loss for 99% VaR"
git push                      # copy it to GitHub
~~~
::vs Commit messages
update || Handle weekends when computing daily returns || In six months, the second one saves you an hour.
fixed stuff again || Fix sign error in short positions || An interviewer may read your history. It shows how you think.
~~~sh Trying something risky
git switch -c faster-pricing  # a branch: a private copy of the history
git commit -am "Vectorise the pricer"
git switch main               # back to safety
git merge faster-pricing      # bring it in when it works
~~~
::predict You committed a file with a password in it, then deleted the file and committed again. Is the password safe? || Yes ;; *No, it's still in the history ;; Only if you pushed || Git keeps every version. Change the password straight away. Cleaning the history comes second.
# A project that runs on someone else's computer
~~~sh What goes where
var-project/
  README.md          # what it does, the result, how to run it
  requirements.txt   # numpy==2.1.0 and so on, with versions
  data/              # small sample only, or a script that fetches it
  src/var.py         # functions, no loose code
  tests/test_var.py  # one file of tests for each file of code
  notebook.ipynb     # the story, calling the functions in src
~~~
~~~sh Setting it up
python -m venv .venv          # a private set of packages for this project
source .venv/bin/activate
pip install -r requirements.txt
pytest                        # finds and runs every test
~~~
# A test file
~~~py What pytest would run
def hist_var(pnl, level):
    losses = sorted(-x for x in pnl)
    k = int(len(losses) * level + 1e-9)
    return losses[min(k, len(losses) - 1)]

def test_known_answer():
    assert hist_var(list(range(-100, 0)), 0.95) == 96

def test_bigger_book_scales():
    pnl = [-3, 1, 2, -7, 4, -1, 0, 5, -2, 6]
    assert hist_var([2 * x for x in pnl], 0.9) == 2 * hist_var(pnl, 0.9)

def test_all_profits_gives_negative_var():
    assert hist_var([1, 2, 3], 0.95) < 0

for name, f in list(globals().items()):
    if name.startswith("test_"):
        f(); print("passed", name)
~~~
The second test needs no known answer: double the book and VaR must double. Tests like that find bugs nobody thought of.
? You changed 3 files, staged 2 of them and committed. How many files have uncommitted changes? || = 1 || Only what's staged goes in.
::trap
A repository with fifteen half-finished projects. Pin the two best, and give each a README whose first line is the result.
::fill Your turn
? 100 losses 1 to 100. How many are at or above the 96? = 5 || 96, 97, 98, 99, 100.
? Commits on a branch: 4, all merged. How many reach main? = 4 || All of them.

@@ pandas
goal: Replace loops with whole-array sums ;; Line up, group and join tables safely ;; Stop tomorrow's data leaking into today
# NumPy: do it to everything at once
~~~py One line instead of a loop
import numpy as np
p = np.array([100.0, 102, 99, 105, 104])
r = p[1:] / p[:-1] - 1
print(np.round(r, 4))
print("mean", round(r.mean(), 5), " sd", round(r.std(ddof=1), 5))
print("days down:", (r < 0).sum(), " average on those days:", round(r[r < 0].mean(), 4))
~~~
~r < 0~ gives a list of True and False. Summing it counts the Trues. Putting it in brackets keeps only those rows.
# Shapes and broadcasting
~~~py Weights times returns, for every day
import numpy as np
R = np.array([[0.01, -0.02, 0.00],
              [0.02,  0.01, -0.01]])      # 2 days, 3 shares
w = np.array([0.5, 0.3, 0.2])
print("portfolio by day:", R @ w)
print("each share against its own mean:")
print(R - R.mean(axis=0))                 # (2,3) minus (3,): repeated down the rows
~~~
~axis=0~ squeezes the rows away and leaves one answer for each column. Say the shapes out loud: (2, 3) @ (3,) gives (2,).
%% near(.5*.01-.3*.02,-.001) and near(.02*.5+.003-.002,.011)

# Pandas: tables with labels
~~~py Group, then summarise
import pandas as pd
t = pd.DataFrame({
    "desk":   ["Rates", "Equity", "Equity", "Rates", "Equity"],
    "ticker": ["GILT", "AAA", "BBB", "BUND", "AAA"],
    "pnl":    [120, -40, 75, -30, 10]})
print(t.groupby("desk")["pnl"].agg(["sum", "count", "min"]))
print()
print(t[t.pnl < 0].sort_values("pnl"))
~~~
::graph join j=left | Joining tables. Look at what happens to CCC, which has two rows on the right.
::predict You have 1,000 trades. After ~trades.merge(prices, on="ticker", how="left")~ you have 1,040. What happened? || 40 new trades appeared ;; *Some tickers appear twice in the price table ;; 40 were missing || Each repeated ticker on the right doubles its trades. Every total is now wrong, with no error message. Use ~validate="many_to_one"~ and it will refuse.
# Don't use tomorrow
~~~py The same strategy, honest and not
import numpy as np, pandas as pd
rng = np.random.default_rng(0)
r = pd.Series(rng.normal(0, 0.01, 2500))        # pure noise: nothing to find
signal = np.sign(r.rolling(5).mean())
cheat = (signal * r).mean() / (signal * r).std() * 252 ** 0.5
s = signal.shift(1)
honest = (s * r).mean() / (s * r).std() * 252 ** 0.5
print(f"Sharpe using today's signal today: {cheat:.1f}")
print(f"Sharpe acting a day later:         {honest:.1f}")
~~~
Pure noise, and a Sharpe ratio of several. The signal already contained today's return. One missing ~.shift(1)~ is the commonest way to fool yourself.
? ~r~ has 2,500 values. After ~.rolling(20).mean()~, how many are missing? || = 19 || The first 19 don't have 20 values yet.
::trap
Pandas matches on **labels**, not on position. Add two series with different dates and you get blanks wherever they don't line up.
::fill Your turn
? Shapes (250, 4) @ (4,). How many numbers come out? = 250 || One for each day.
? A left join of 3 rows, where one of them matches 4 rows on the right and the others match one each. Rows? = 6 || $4 + 1 + 1$.
? ~np.array([3, -1, 4]) > 0~, summed? = 2 || Two are True.

@@ cleaning
goal: Meet a new dataset with a routine ;; Tell a real extreme from a broken number ;; Write down what you did, so it can be undone
# The first five minutes
~~~py Look before you calculate
import pandas as pd, io
raw = """date,ticker,close
2026-03-02,AAA,100.0
2026-03-03,AAA,101.5
2026-03-03,AAA,101.5
2026-03-04,AAA,10.2
2026-03-05,AAA,
2026-03-06,AAA,103.1
2026-03-02,BBB,50.0
2026-03-03,BBB,25.1
2026-03-04,BBB,25.4
2026-03-05,BBB,25.2
2026-03-06,BBB,25.3"""
d = pd.read_csv(io.StringIO(raw), parse_dates=["date"])
print("rows", len(d), " repeated", d.duplicated().sum(), " blank", d.close.isna().sum())
d = d.drop_duplicates()
d["move"] = d.groupby("ticker").close.pct_change(fill_method=None)
print(d[d.move.abs() > 0.2].to_string(index=False))
~~~
Four problems in eleven rows, and each has a different cause.
::table What's wrong, and what to do
What you see | Likely cause | Fix
AAA falls 90%, then is back at 103 | decimal in the wrong place | check another source, correct to 102
BBB halves and **stays** there | a 2-for-1 share split | halve every earlier price
AAA is blank on the 5th | holiday, or a failed download | leave blank, or carry forward and say so
the same row twice | loaded twice | drop one
::predict A price falls 50% in a day and stays at the new level for months. First thought? || A crash ;; *A share split ;; A typing error || A typing error comes back the next day. A real crash usually has news and high volume. Check for a split first.
# Missing isn't random
::ex Average income || On a loan form, 30% left income blank. You drop them. What goes wrong?
People with low or odd incomes leave it blank more often. The average rises, and your model learns from the comfortable. Keep a column "income missing". It often predicts default better than income does.
# Survivors
::ex A wonderful backtest || You test "buy cheap shares" on today's index members for the last 20 years. It works brilliantly. Why?
Cheap firms that went bankrupt aren't in today's index. You've bought only the ones that recovered. Use the members **as they were on each date**.
::steps How much it flatters
\text{100 cheap firms: } &80 \text{ earn } 12\%,\ 20 \text{ lose } 60\% || What really happened
\text{true average} &= 0.8(12) + 0.2(-60) = -2.4\% || Everyone
\text{survivors} &= +12\% || Only those still listed. The sign has flipped
%% near(.8*12-.2*60,-2.4)

# Leave a trail
Never edit the raw file. Read it, clean it in code, and save the result somewhere else. Print a count at each step, such as ~11 rows, 1 repeat dropped, 1 price corrected~. Someone will ask.
? A 3-for-1 split. The old price was £90. The adjusted old price in £? || = 30 || Divide by 3.
::trap
Filling a blank price with the next day's value. That's tomorrow's information. Carry the **last** known value forward, never backward.
::fill Your turn
? 1,000 rows, 4% blank, 10 exact repeats that aren't blank. Usable rows? = 950 || $1000 - 40 - 10$.
? A 4-for-1 split. You held 25 shares. How many now? = 100 || $25 \times 4$.
? 90 firms gain 10% and 10 lose 100%. The average, in percent? = -1 || $9 - 10$.

@@ pandas2
goal: Change daily data into monthly without mistakes ;; Compute rolling and grouped features in one line ;; Move between long and wide tables
# Change the clock
~~~py Prices take the last, volumes add, returns compound
import pandas as pd, numpy as np
days = pd.bdate_range("2026-01-01", "2026-03-31")
rng = np.random.default_rng(1)
d = pd.DataFrame({"close": 100 * np.exp(np.cumsum(rng.normal(0, .01, len(days)))),
                  "volume": rng.integers(800, 1200, len(days))}, index=days)
m = d.resample("ME").agg({"close": "last", "volume": "sum"})
r = d.close.pct_change()
m["ret"] = (1 + r).resample("ME").prod() - 1
print(m.round(4))
~~~
::predict Monthly return from daily returns. Which is right? || Add them ;; Average them ;; *Multiply the (1 + r) and take off 1 || Simple returns compound. +10% then −10% is −1%, not 0. (Log returns do add.)
# Within each group
~~~py transform keeps every row
import pandas as pd
t = pd.DataFrame({"desk": ["R", "R", "E", "E", "E"], "pnl": [10, 30, 5, 20, 35]})
g = t.groupby("desk").pnl
t["desk_total"] = g.transform("sum")
t["share"] = (t.pnl / t.desk_total).round(2)
t["rank"] = g.rank(ascending=False).astype(int)
t["so_far"] = g.cumsum()
print(t)
~~~
~agg~ gives one row for each group. ~transform~ gives one for each original row. If you've used SQL, that's the difference between ~GROUP BY~ and ~OVER~.
# Long and wide
~~~py Reshape
import pandas as pd
long = pd.DataFrame({"date": ["d1", "d1", "d2", "d2"],
                     "ticker": ["A", "B", "A", "B"], "ret": [.01, -.02, .03, .00]})
wide = long.pivot(index="date", columns="ticker", values="ret")
print(wide)
print(wide.reset_index().melt(id_vars="date", value_name="ret").head(3))
~~~
Use **wide** for matrix work (correlations, portfolios) and **long** for grouping, joining and storing.
# Rolling windows
~~~py A z-score that never peeks
import numpy as np, pandas as pd
x = pd.Series([10, 11, 9, 10, 12, 15, 11, 10])
mean = x.rolling(4).mean().shift(1)          # yesterday and the three before
sd = x.rolling(4).std().shift(1)
print(pd.DataFrame({"x": x, "z": ((x - mean) / sd).round(2)}).T.to_string())
~~~
Compare today with the four days **before** it. Without the ~shift~, today is in its own average and big moves look smaller.
# Joining by nearest time
A trade at 10:00:03 needs the last quote **at or before** it. That's ~pd.merge_asof(trades, quotes, on="time")~. Both must be sorted by time. Never match to the nearest quote either side, because half of those are in the future.
? Daily returns of +20% and −10%. The two-day return, in percent? || = 8 || $1.2 \times 0.9 = 1.08$.
::trap
~df[df.a > 0]["b"] = 1~ may change a copy and leave your table untouched. Write ~df.loc[df.a > 0, "b"] = 1~.
::fill Your turn
? A long table has 250 days and 20 tickers, none missing. Rows? = 5000 || $250 \times 20$.
? The same data, wide. How many numbers across? = 20 || One column for each ticker.
? ~rolling(60)~ then ~shift(1)~. The first usable place, counting from 0? = 60 || Places 0 to 59 fill the window, and it's used a day later.

@@ plots
goal: Choose the chart from the question ;; Spot four ways a chart misleads ;; Label a chart so it stands alone
# Start from the question
::table
Question | Chart | Not
How did it change over time? | line | pie
Which is bigger? | bars, sorted, from zero | 3-D bars
What shape are the values? | histogram | just the mean
Do two things move together? | scatter | two lines with two axes
How sure are you? | points with error bars | a bare number
# The axis trick
::graph honest | The same five numbers. Slide where the axis starts and watch a 1% rise turn into a mountain.
::predict Bars must start at zero. Must lines? || Yes, always ;; *No, because a line shows change, not size ;; Only in finance || We read a bar's **length**, so cutting it lies. We read a line's **slope and position**. You may zoom in on a line, but label the axis clearly.
# Two axes, any story
::ex A perfect match || A chart shows ice cream sales on the left axis and a share price on the right, tracing each other exactly. Convinced?
No. By stretching each axis separately you can make any two rising lines overlap. Plot one against the other as a scatter of **changes**.
# Logs for growth
On an ordinary axis, 100 to 200 looks the same as 1,100 to 1,200. On a log axis, equal **percentages** get equal heights. Use it for anything that compounds over years.
::steps Reading a straight line on a log axis
\ln P_t &= \ln P_0 + gt || Steady growth is a straight line
g &= \dfrac{\ln(P_t/P_0)}{t} || The slope is the growth rate
\text{100 to 800 in 30 years: } g &= \dfrac{\ln 8}{30} = 6.9\% || Read straight off the chart
%% near(log(8)/30,.0693)

# A chart that stands alone
~~~py matplotlib, with everything a reader needs
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt, numpy as np
rng = np.random.default_rng(3)
pnl = rng.normal(0.02, 1, 250)
var = 2.33
fig, ax = plt.subplots(figsize=(8, 4))
ax.bar(range(250), pnl, color=np.where(pnl < -var, "firebrick", "silver"))
ax.axhline(-var, color="navy", lw=1)
ax.set_title(f"The VaR line was crossed {(pnl < -var).sum()} times in 250 days")
ax.set_xlabel("trading day, 2026"); ax.set_ylabel("profit or loss, £m")
fig.savefig("var.png", dpi=150)
print(ax.get_title())
~~~
The title states the **finding**, not the topic. "P&L by day" makes the reader do the work.
? A price goes from 50 to 100 and then to 200. On a log axis, how many times taller is the second rise than the first? || = 1 || Both double, so they're equal.
::trap
Red and green lines together. About 1 man in 12 can't tell them apart. Use blue and red, and label the lines themselves.
::fill Your turn
? Bars for 98 and 100 on an axis that starts at 96. The second looks how many times as tall? = 2 || $4/2$.
? 20 colours in one chart. How many groups should you colour, if one is the point? = 1 || Grey for the rest.

@@ numerics
goal: Explain why 0.1 + 0.2 isn't 0.3 ;; Choose a sensible bump size ;; Solve an equation safely
# Sixteen digits
A computer stores about 16 significant digits, in **binary**. A tenth in binary goes on for ever, so it's rounded.
~~~py Small errors, large consequences
print(0.1 + 0.2, 0.1 + 0.2 == 0.3)
print(abs(0.1 + 0.2 - 0.3) < 1e-9)       # compare like this
print(1e16 + 1 - 1e16)                   # the 1 vanished
import math
t = 0
for _ in range(10):
    t += 0.1
print(t, math.fsum([0.1] * 10))          # fsum adds without losing digits
~~~
::predict Which loses most accuracy? || Multiplying two numbers ;; *Subtracting two nearly equal numbers ;; Adding two positive numbers || $1.000000000000001 - 1$ keeps only the last digit or so. The digits that agreed cancel, and what's left is mostly rounding error.
::steps Fix a cancellation with algebra
\sqrt{x+1} - \sqrt x &= \dfrac{(\sqrt{x+1}-\sqrt x)(\sqrt{x+1}+\sqrt x)}{\sqrt{x+1}+\sqrt x} || Multiply top and bottom
&= \dfrac{1}{\sqrt{x+1}+\sqrt x} || No subtraction left
~~~py The same formula, twice
from math import sqrt
x = 1e15
print(sqrt(x + 1) - sqrt(x))
print(1 / (sqrt(x + 1) + sqrt(x)))
~~~
# How small a bump?
::graph bump | Too big a bump misses the curve. Too small a one drowns in rounding. The best is in between, and it's bigger than most people guess.
::steps The best size, one-sided
\text{error} &\approx \underbrace{\tfrac12 |f''| h}_{\text{curve}} + \underbrace{\dfrac{2\epsilon|f|}{h}}_{\text{rounding}} || $\epsilon \approx 10^{-16}$
\text{slope zero: } h &= 2\sqrt{\dfrac{\epsilon|f|}{|f''|}} \approx 10^{-8} || Balance the two
\text{two-sided: } h &\approx \epsilon^{1/3} \approx 10^{-5} || Error in $h^2$, so a larger bump is fine, and it's more accurate
For risk systems a basis point (0.0001) or 1% of the price is typical, because the pricer itself has noise.
# Finding a root
::table
Method | Needs | Speed | Fails when
Bisection | a sign change | one more bit each step | never, if the sign changes
Newton | the slope | digits double each step | slope near zero, bad start
Brent | a sign change | fast and safe | the one to use in practice
~~~trace Bisection: find the yield
def price(y):
    return 5 / (1 + y) + 105 / (1 + y) ** 2

lo, hi = 0.0, 0.2
for step in range(5):
    mid = (lo + hi) / 2
    if price(mid) > 98:
        lo = mid
    else:
        hi = mid
print(round(lo, 4), round(hi, 4))
~~~
Price falls as yield rises. Too high a price means the yield must be higher. Each step halves the gap.
%% near(5/1.0609+105/1.0609**2,98,.02)

? A gap of 1 is halved until it's under 0.001. How many steps? || = 10 || $2^{10} = 1024$.
::trap
Money in floating point. Banks store pence as whole numbers, or use exact decimals, so that a million rows add up to the penny.
::fill Your turn
? About how many correct digits after Newton goes from 2 to the next two steps? = 8 || 2, 4, 8.
? ~round(2.5)~ in Python? = 2 || Halves go to the even neighbour.
? A two-sided bump: $f(1.01) = 5.06$, $f(0.99) = 4.94$. The slope? = 6 || $0.12/0.02$.

@@ sql
goal: Build a query one clause at a time ;; Tell WHERE from HAVING ;; Find what's missing with a left join
# Read it in the order it runs
You write SELECT first, but the database gets to it nearly last. That explains most errors.
::table
Order it runs | Clause | Job
1 | FROM, JOIN | which tables
2 | WHERE | keep some rows
3 | GROUP BY | make groups
4 | HAVING | keep some groups
5 | SELECT | choose and calculate columns
6 | ORDER BY | sort
7 | LIMIT | cut
~~~sql Which desks are big? Built in five steps
SELECT * FROM trades;
=== Start by looking at the whole table. Seven trades.
SELECT desk, ticker, qty * price AS value
FROM trades;
=== Choose columns and calculate a new one. ~AS~ names it.
SELECT desk, SUM(ABS(qty * price)) AS gross
FROM trades
GROUP BY desk;
=== One row for each desk. ~ABS~ makes shorts count as size.
SELECT desk, SUM(ABS(qty * price)) AS gross
FROM trades
WHERE ticker <> 'GILT'
GROUP BY desk;
=== WHERE removes **rows** before grouping. Rates loses its gilts.
SELECT desk, SUM(ABS(qty * price)) AS gross
FROM trades
WHERE ticker <> 'GILT'
GROUP BY desk
HAVING gross > 3000
ORDER BY gross DESC;
=== HAVING removes **groups** after adding up. Then sort.
~~~
::predict Why can't you write ~WHERE SUM(qty) > 100~? || SUM only works on money ;; *WHERE runs before the groups exist ;; It needs brackets || At step 2 there are only single rows. Totals appear at step 3, so test them with HAVING at step 4.
# Joining tables
::graph join j=inner | Inner keeps only matches. Left keeps every row on the left. Full keeps everything.
~~~sql Who has no limit?
SELECT t.id, t.ticker, l.max_value
FROM trades t
JOIN limits l ON l.ticker = t.ticker;
=== An inner join. Trades in BUND and CCC have quietly vanished.
SELECT t.id, t.ticker, l.max_value
FROM trades t
LEFT JOIN limits l ON l.ticker = t.ticker;
=== A left join keeps them, with NULL where there's no match.
SELECT t.id, t.ticker, l.max_value
FROM trades t
LEFT JOIN limits l ON l.ticker = t.ticker
WHERE l.ticker IS NULL;
=== Now keep only the blanks. These trades have no limit set. That's a real risk report.
~~~
# NULL means "unknown"
~NULL = NULL~ isn't true. It's unknown. So use ~IS NULL~. And ~COUNT(*)~ counts rows, while ~COUNT(price)~ skips blanks.
? A table has 10 rows and 3 have no price. What does ~COUNT(price)~ return? || = 7 || It skips NULLs.
::trap
~WHERE x NOT IN (list)~ returns **nothing** if the list contains one NULL. Use ~NOT EXISTS~ or a left join.
::fill Your turn
? 5 rows left join a table where every key matches exactly twice. Rows? = 10 || $5 \times 2$.
? In the trades table there are 3 desks. Rows from ~GROUP BY desk~? = 3 || One for each.
? Which runs first: 1 for WHERE, 2 for SELECT? = 1 || WHERE filters rows before anything is calculated.

@@ sql2
goal: Answer the six questions that make up most SQL screens ;; Use a window function in place of a self-join ;; Structure a long query with WITH
# Top of each group
~~~sql The best day for each desk
SELECT desk, day, pnl FROM daily ORDER BY desk, pnl DESC;
=== Sorted, you can see the answers. Now get only those rows.
SELECT desk, day, pnl,
  ROW_NUMBER() OVER (PARTITION BY desk ORDER BY pnl DESC) AS place
FROM daily;
=== Number the rows **within** each desk, best first. Every row is still here.
WITH ranked AS (
  SELECT desk, day, pnl,
    ROW_NUMBER() OVER (PARTITION BY desk ORDER BY pnl DESC) AS place
  FROM daily
)
SELECT desk, day, pnl FROM ranked WHERE place = 1;
=== A window can't go in WHERE, so name the step with WITH and filter outside it.
~~~
::table When there are ties: scores 90, 80, 80, 70
Function | Gives
~ROW_NUMBER~ | 1, 2, 3, 4 (ties broken arbitrarily)
~RANK~ | 1, 2, 2, 4 (skips)
~DENSE_RANK~ | 1, 2, 2, 3 (no gap)
::predict "Find the second highest salary, counting ties as one." Which function? || ~ROW_NUMBER~ ;; ~RANK~ ;; *~DENSE_RANK~ || With 100, 100, 90 the second highest is 90. ~DENSE_RANK~ gives it 2. The others give it 3.
# Compare with the row before
~~~sql Day-on-day change and a running total
SELECT desk, day, pnl,
  LAG(pnl) OVER (PARTITION BY desk ORDER BY day) AS yesterday
FROM daily;
=== ~LAG~ looks one row back inside the same desk. The first has nothing behind it.
SELECT desk, day, pnl,
  pnl - LAG(pnl) OVER (PARTITION BY desk ORDER BY day) AS change,
  SUM(pnl) OVER (PARTITION BY desk ORDER BY day) AS running
FROM daily;
=== Adding ORDER BY inside SUM's window turns a total into a running total.
~~~
# Conditional totals
~~~sql One row for each desk, a column for each case
SELECT desk,
  SUM(CASE WHEN pnl > 0 THEN pnl ELSE 0 END) AS gains,
  SUM(CASE WHEN pnl < 0 THEN pnl ELSE 0 END) AS losses,
  COUNT(CASE WHEN pnl < 0 THEN 1 END) AS bad_days
FROM daily
GROUP BY desk;
=== CASE is SQL's "if". With no ELSE it gives NULL, which COUNT ignores.
~~~
# Against a limit
~~~sql Which positions are over?
SELECT ticker, SUM(qty * price) AS net FROM trades GROUP BY ticker;
=== First net each ticker. AAA has a short and a long.
WITH p AS (
  SELECT ticker, ABS(SUM(qty * price)) AS size FROM trades GROUP BY ticker
)
SELECT p.ticker, size, max_value, ROUND(100.0 * size / max_value) AS used_pct
FROM p JOIN limits l ON l.ticker = p.ticker
ORDER BY used_pct DESC;
=== Aggregate **before** joining, so nothing is counted twice. Two are over 100%.
~~~
? Scores 50, 40, 40, 30. ~RANK()~ of the 30? || = 4 || Two are tied for second, so third is skipped.
::say
"Before I write it: can there be ties, and can there be missing days?" Two questions that change the query, and that most people don't ask.
::trap
~5 / 2~ is 2 in many databases, because both are whole numbers. Write ~5.0 / 2~ or multiply by ~1.0~ first.
::fill Your turn
? Same scores. ~DENSE_RANK()~ of the 30? = 3 || No gaps.
? Daily P&L 5, −2, 4. The running total on day 3? = 7 || Add them.
? 3 desks, 3 days, a window function with no filter. Rows returned? = 9 || Windows never remove rows.

@@ sql3
goal: Find streaks and gaps ;; Compute rolling and cumulative risk in SQL ;; Say why a query is slow
# Runs of consecutive days
A classic: the longest run of losing days. The trick is that for consecutive rows, **row number minus row number within the group** stays constant.
~~~sql Losing streaks by desk
SELECT desk, day, pnl,
  ROW_NUMBER() OVER (PARTITION BY desk ORDER BY day) AS n,
  ROW_NUMBER() OVER (PARTITION BY desk, pnl < 0 ORDER BY day) AS m
FROM daily;
=== ~n~ counts every day. ~m~ counts losing days and winning days separately.
WITH x AS (
  SELECT desk, day, pnl,
    ROW_NUMBER() OVER (PARTITION BY desk ORDER BY day)
    - ROW_NUMBER() OVER (PARTITION BY desk, pnl < 0 ORDER BY day) AS run
  FROM daily
)
SELECT desk, run, COUNT(*) AS days, MIN(day) AS start, SUM(pnl) AS lost
FROM x WHERE pnl < 0
GROUP BY desk, run
ORDER BY days DESC;
=== Inside one streak both counters go up together, so the difference names the streak.
~~~
Credit lost on two days in a row, and nobody else did.
::predict Losing days are 3, 4, 5, 9, 10. Their counts ~m~ are 1 to 5. What are the differences? || *2, 2, 2, 5, 5 ;; 3, 4, 5, 9, 10 ;; 1, 1, 1, 2, 2 || $3-1, 4-2, 5-3$ all give 2, and $9-4$, $10-5$ give 5. Two different numbers, so two streaks.
# Rolling windows and drawdown
~~~sql Drawdown from the peak
WITH c AS (
  SELECT desk, day, SUM(pnl) OVER (PARTITION BY desk ORDER BY day) AS total
  FROM daily
)
SELECT * FROM c;
=== The running total for each desk.
WITH c AS (
  SELECT desk, day, SUM(pnl) OVER (PARTITION BY desk ORDER BY day) AS total
  FROM daily
)
SELECT desk, day, total,
  MAX(total) OVER (PARTITION BY desk ORDER BY day) AS peak,
  total - MAX(total) OVER (PARTITION BY desk ORDER BY day) AS drawdown
FROM c;
=== The highest so far, and how far below it you are now.
~~~
For a rolling 5-day sum, add a frame: ~ROWS BETWEEN 4 PRECEDING AND CURRENT ROW~.
# Percentiles, and a VaR
~~~sql The worst third of days
SELECT desk, day, pnl,
  NTILE(3) OVER (ORDER BY pnl) AS third
FROM daily;
=== Sort all nine days and cut them into three equal groups.
WITH q AS (SELECT pnl, NTILE(3) OVER (ORDER BY pnl) AS third FROM daily)
SELECT MAX(pnl) AS threshold, AVG(pnl) AS average_beyond, COUNT(*) AS days
FROM q WHERE third = 1;
=== The edge of the worst group is a VaR. The average inside it is an expected shortfall.
~~~
# Why it's slow
::table
Problem | Sign | Fix
no index | the plan says "scan" on a big table | index the columns you join and filter on
function on a column | ~WHERE YEAR(day) = 2026~ | ~WHERE day >= '2026-01-01' AND day < '2027-01-01'~
join, then aggregate | millions of rows in the middle | aggregate first
~SELECT *~ | moving columns nobody uses | name what you need
::steps What an index saves
\text{scan of } n = 10^8 &: 10^8 \text{ rows read} || Every row
\text{index} &: \log_2 10^8 \approx 27 \text{ steps} || Like finding a word in a dictionary
%% near(math.log2(1e8),26.6,.1)

? Totals 10, 25, 15, 5. The largest drawdown (as a positive number)? || = 20 || From 25 to 5.
::trap
Calling days "consecutive" by date when weekends are missing. Number the trading days first, then compare those numbers.
::fill Your turn
? Losing days 2, 3, 7, 8, 9. How many streaks? = 2 || 2 to 3, and 7 to 9.
? 1,000 days, ~NTILE(100)~. Days in the worst group? = 10 || $1000/100$.
? A binary search over 1,024 rows. Steps? = 10 || $2^{10}$.
`);
