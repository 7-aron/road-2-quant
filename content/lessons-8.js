/* Going deeper: stage 5 (code, research, trading) and stage 6 (getting hired).
   The last header field says which lesson each one follows. Code shown here is run by tests/snippets.py. */
addLessons(String.raw`
# binsearch | algos | 5 | Binary search and sorting | 13 | all | algos
why: Halving the problem each time is the most useful trick in coding interviews, and it works on far more than sorted lists.
[flow 1000 left > 500 > 250 > 125 > 62 > 31 > 15 > 7 > 3 > 1]
A million items need about **20** looks, because $2^{20} \approx 1{,}000{,}000$
>> Guess a number from one to a thousand. Ask "is it above five hundred?" and half the options are gone. Ten questions are enough. That's binary search. Every time a problem lets you throw away half of what's left, you're looking at log n.
[]
~~~
def first_at_least(xs, target):
    lo, hi = 0, len(xs)          # the answer is in lo..hi
    while lo < hi:
        mid = (lo + hi) // 2
        if xs[mid] < target:
            lo = mid + 1         # mid is too small, skip it
        else:
            hi = mid             # mid might be the answer
    return lo
~~~
>> Learn this one version and use it everywhere. It finds the first position where the value is at least the target. Say what the range means out loud: the answer is always between low and high. If you can say that sentence, you won't get the edges wrong.
[]
**Search on the answer**
"What's the smallest daily capacity that ships everything in 5 days?"
Too small fails, big enough works. So binary search the capacity.
**Implied volatility** works the same way: price rises with volatility.
>> The clever use has no list at all. If a question asks for the smallest thing that works, and anything bigger also works, search the answer itself. That's how you find implied volatility too: guess, price the option, and go up or down.
[table Sort,Time,Worth knowing;Merge sort,n log n,"Split, sort, merge. Keeps ties in order";Quicksort,n log n on average,Bad pivots make it n²;Heap sort,n log n,No extra memory;Counting sort,n + range,Only for small whole numbers]
>> For sorting, you'll use the built-in one. But know why n log n is the limit when all you can do is compare: there are n factorial possible orders, and each comparison only halves them.
worked: Boxes weigh 3, 2, 2, 4, 1, 4 and must go in order within 3 days. What's the smallest daily capacity? Lowest possible is 4 (the heaviest), highest is 16 (all at once). Try 10: works. Try 7: 3+2+2, 4+1, 4 works. Try 5: 3+2, 2, 4+1, 4 takes 4 days, fails. Try 6: 3+2, 2+4, 1+4 works. So **6**.
trap: Writing ~lo = mid~ in the loop above. When two items are left, ~mid~ equals ~lo~ and it never ends.
? How many looks does binary search need, at most, for 1,000 sorted items? || = 10 || $2^{10} = 1024$.
? In ~first_at_least([1, 3, 3, 7], 3)~, what's returned? || = 1 || The first position that holds at least 3.
? You merge two sorted lists of 40 and 60 items. At most how many comparisons do you need? || = 99 || Each comparison places one item, and the last goes in for free.

# hashing | algos | 5 | Hash maps, two pointers and sliding windows | 14 | all | binsearch
why: These three patterns cover a large share of the easy and medium questions in online coding tests.
[]
**"Have I seen this before?" means a dictionary or a set**
~~~
def two_sum(xs, target):
    seen = {}
    for i, x in enumerate(xs):
        if target - x in seen:
            return seen[target - x], i
        seen[x] = i
~~~
One pass. The slow version compares every pair.
>> Find two numbers that add up to a target. The slow way checks every pair. Instead, walk once and ask: have I already seen the number I need? A dictionary answers in constant time on average. When you catch yourself writing a second loop to look something up, use a dictionary.
[flow 1 ← left > 3 > 4 > 6 > 9 ← right]
**Two pointers on sorted data.** Total too small? Move left up. Too big? Move right down.
>> If the list is sorted you don't even need the dictionary. Put one finger at each end. If the total is too small, move the left one up. Too big, move the right one down. Each move rules out a whole set of pairs for good.
[]
**Sliding window:** the longest run with no repeats
~~~
def longest_unique(s):
    last, start, best = {}, 0, 0
    for i, c in enumerate(s):
        if last.get(c, -1) >= start:
            start = last[c] + 1
        last[c] = i
        best = max(best, i - start + 1)
    return best
~~~
>> For questions about a stretch of a list, use a window. The right edge moves one step at a time. When the rule breaks, move the left edge just enough to fix it. Each edge only ever goes forward, so it's a single pass.
worked: "How many stretches of the list add up to 5?" for 2, 3, −1, 4, 1. Use running totals with a dictionary: totals 0, 2, 5, 4, 8, 9. Count pairs that differ by 5: (0, 5) and (4, 9). So **2**: the stretches 2, 3 and 4, 1. A sliding window would fail here, because negative numbers mean a longer stretch can have a smaller total.
trap: Using a sliding window with negative numbers. Adding an item must always push the total the same way, or the method breaks.
? What does ~longest_unique("abcabcbb")~ return? || = 3 || "abc".
? A list has 1,000 items. How many different pairs would the slow two-sum check, at most? || = 499500 || $\frac{1000\times999}{2}$.
? Why can a set lookup be faster than a list lookup? || Sets are sorted ;; *It jumps straight to where the item would be ;; Sets are smaller ;; Lists are slow to create || On average it takes the same time however big the set is.

# recursion | algos | 5 | Recursion and backtracking | 13 | dev,research,trade | hashing
why: "List all the ways to..." nearly always wants this. It's also how you should think about trees, games and dynamic programming.
[flow Smallest case: answer it > Bigger case: do one step > Trust the function for the rest]
~~~
def subsets(xs):
    if not xs:
        return [[]]
    rest = subsets(xs[1:])
    return rest + [[xs[0]] + r for r in rest]
~~~
>> A recursive function has two parts: a case so small you know the answer, and a step that makes the problem smaller. Then trust it. For all subsets: work out the subsets without the first item, then add the first item to each of them. Each new item doubles the count.
[table Item a,Item b,Subset;out,out,{ };out,in,{b};in,out,{a};in,in,"{a, b}"]
Each item is **in** or **out**, so $n$ items give $2^n$ subsets
>> Think of the choices as a tree. Each item is one decision, in or out, and each full set of decisions is one answer. The number of answers is your running time. Ten items make a thousand subsets. Thirty items make a billion, which is too many.
[]
**Backtracking: choose, explore, undo**
~~~
def ways(target, coins, start=0):
    if target == 0:
        return 1
    total = 0
    for i in range(start, len(coins)):
        if coins[i] <= target:                       # prune
            total += ways(target - coins[i], coins, i)
    return total
~~~
>> Backtracking is recursion that gives up early. Make a choice, explore it, and if it can't work, step back and try the next. The line marked prune is where the speed comes from. Notice the start position: it stops one plus two and two plus one being counted twice.
worked: How many ways can you write balanced brackets with 3 pairs? At each step you may open if you've opened fewer than 3, and close if you've closed fewer than you've opened. Following the tree gives ((())), (()()), (())(), ()(()), ()()(). That's **5**, a Catalan number: $\frac{1}{4}\binom63 = 5$.
trap: Forgetting the undo. If you add an item to a shared list before exploring, remove it afterwards, or later branches will see it.
? How many subsets does a set of 6 items have? || = 64 || $2^6$.
? How many ways can you make 5p using 1p, 2p and 5p coins, ignoring order? || = 4 || 5, 2+2+1, 2+1+1+1 and five 1s.
? How many ways can you order 5 different books on a shelf? || = 120 || $5!$, which is also the number of leaves in the tree.

# graphs | algos | 5 | Trees, graphs and shortest paths | 15 | dev,research,trade | recursion
why: Currencies, web pages, task lists and family trees are all graphs. Interviewers like them because one idea, visiting in the right order, solves so many.
[table Method,Uses,Good for;Breadth first,A queue,Fewest steps;Depth first,A stack or recursion,"Is it connected? Is there a loop?";Dijkstra,A heap,Cheapest route with positive costs;Topological order,Counting what each needs,Tasks that depend on others]
>> A graph is things joined by links. Nearly every question is one of four. Breadth first spreads out like a ripple, so it finds the fewest steps. Depth first goes as far as it can and comes back. Dijkstra handles costs. And topological order sorts tasks that depend on each other.
[]
~~~
from collections import deque

def steps(graph, start, goal):
    queue, seen = deque([(start, 0)]), {start}
    while queue:
        node, d = queue.popleft()
        if node == goal:
            return d
        for nxt in graph[node]:
            if nxt not in seen:
                seen.add(nxt)
                queue.append((nxt, d + 1))
    return -1
~~~
>> Learn this shape by heart. A queue of places to visit, and a set of places already seen. Mark a place as seen when you add it, not when you visit it, or the same place joins the queue many times.
[]
**A finance classic: is there free money in these exchange rates?**
Each currency is a node. Multiply rates around a loop: more than 1 is arbitrage.
Take $-\ln(\text{rate})$ and multiplying becomes adding.
Free money = a loop with a **negative** total (Bellman-Ford finds it)
>> Here's a favourite at trading firms. Going round a loop multiplies the exchange rates. Take minus the log and it becomes adding up costs. A loop that makes money is now a loop with a negative total, and there's a standard algorithm that finds those.
worked: £1 buys 1.25 dollars, 1 dollar buys €0.90 and €1 buys £0.90. Go round: $1.25 \times 0.90 \times 0.90 = 1.0125$. That's a gain of 1.25% before costs. If each of the three trades costs 0.5%, you keep $1.0125 \times 0.995^3 = 0.9974$, so the free money isn't there. Always mention the costs.
trap: Using breadth first when links have different costs. The route with the fewest steps may not be the cheapest one.
? A binary tree is completely full with 5 levels. How many nodes does it have? || = 31 || $2^5-1$.
? A tree has 100 nodes. How many links does it have? || = 99 || Every node except the root has one link up.
? You need the fewest moves for a knight on a chess board. Which method fits? || Depth first ;; *Breadth first ;; Sorting ;; Dijkstra with negative costs || Every move costs the same, so spread out in rings.

# heaps | algos | 5 | Heaps, stacks and live data | 13 | dev,trade,research | graphs
why: Markets send prices one at a time and you can't re-sort everything each time. These structures keep an answer ready.
[table Structure,Quick at,Typical question;Stack,Last in and first out,"Matching brackets, next bigger price";Queue,First in and first out,Orders waiting at one price;Heap,Always knowing the smallest,"Top 10, running median, next event"]
>> Three containers, each fast at one thing. A stack gives you the latest item, a queue the oldest, and a heap the smallest. An exchange uses them all: a queue of orders at each price, and quick access to the best price.
[]
**The largest $k$ of a stream:** keep a small heap of size $k$
~~~
import heapq

def top_k(stream, k):
    heap = []
    for x in stream:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)      # drop the smallest
    return sorted(heap, reverse=True)
~~~
>> To keep the ten largest trades out of a billion, don't sort a billion. Keep a heap of ten. When a new one arrives, add it and throw out the smallest. It feels backwards that a min-heap finds the largest, but it's because you need to know which one to drop.
[]
**Running median:** two heaps
Lower half (biggest on top) | upper half (smallest on top)
Keep their sizes within 1. The median is at the top.
>> For a live median, split the numbers in two halves. One heap gives you the top of the lower half, the other the bottom of the upper half. Keep them balanced and the median is always sitting there. Adding a number costs log n.
worked: "For each day, how many days until a higher price?" Prices 7, 5, 6, 8. Keep a stack of days still waiting. Day 1 (7) waits. Day 2 (5) waits. Day 3 (6) beats 5, so day 2's answer is 1. Day 4 (8) beats 6 and 7, so day 3's answer is 1 and day 1's is 3. Each day goes on and off once, so it's one pass.
trap: Expecting a heap to be sorted. Only the top is guaranteed. Reading it from left to right gives a jumble.
? A stream sends 9, 2, 7, 4, 8 and you keep the top 3. What's the smallest number left in the heap? || = 7 || 9, 8 and 7 stay.
? The numbers 5, 1, 9, 3 have arrived. What's the running median? || = 4 || Halfway between 3 and 5.
? A heap holds about a million items. Roughly how many levels deep is it? || = 20 || $\log_2 1{,}000{,}000 \approx 20$.

# cpp2 | cpp | 5 | C++: ownership, copies and moves | 15 | dev | cpp
why: Interviewers for developer roles ask about memory because mistakes here cause crashes that are very hard to find.
[]
**Who deletes it?** Always have a clear answer.
~~~
#include <memory>
#include <vector>
struct Order { int id; double price; };

std::unique_ptr<Order> make(int id) {
    return std::make_unique<Order>(Order{id, 99.5});   // one owner
}
int count_owners() {
    auto a = std::make_shared<Order>(Order{7, 101.0});
    auto b = a;                                        // two owners
    return a.use_count();
}
~~~
>> Every piece of memory needs an owner. A unique pointer means exactly one, and it can't be copied, only handed over. A shared pointer counts its owners and frees the memory when the last one goes. Start with unique. Shared costs more and often means nobody has decided who's in charge.
[]
**Copy:** make a second one. **Move:** hand over the insides.
~~~
#include <string>
#include <utility>
#include <vector>
std::size_t size_after_move() {
    std::vector<int> big(1000000, 1);
    std::vector<int> other = std::move(big);   // no million-item copy
    return other.size();
}
~~~
>> Copying a vector of a million numbers copies a million numbers. Moving it just hands over the pointer. The old one is left empty but safe. Note that std move doesn't move anything itself. It just says: I'm finished with this, you may take it.
[table Rule,Meaning;Rule of zero,Use standard containers and write none of these yourself;Rule of five,"If you write a destructor, think about copy and move, both kinds";noexcept on moves,Lets a vector move items when it grows instead of copying]
>> Good modern classes follow the rule of zero: build from vectors, strings and smart pointers, and the compiler writes the rest correctly. If you do manage a raw resource yourself, you probably need all five special functions. Say both rules, and say you prefer zero.
worked: "This crashes sometimes. Why?" A function keeps ~int& first = v[0];~ and then calls ~v.push_back(5)~ and reads ~first~. If the vector was full it moved its items to a bigger block, so ~first~ now refers to freed memory. It only crashes when a resize happens. Fix: reserve space first, or keep the position rather than the reference.
trap: Two shared pointers that point at each other. Neither count ever reaches zero, so the memory leaks. Make one of them a weak pointer.
? What does ~count_owners()~ return? || = 2 || Both ~a~ and ~b~ own the order.
? Which pointer should you reach for first? || shared_ptr ;; *unique_ptr ;; A raw pointer with delete ;; weak_ptr || One clear owner and no extra cost.
? A vector has size 4 and capacity 4. You push one more item. What happens to references to its old items? || They stay valid ;; *They're no longer valid ;; They become null ;; Only the last breaks || The items move to a new, larger block.

# cpp3 | cpp | 5 | C++: templates, the standard library and speed | 14 | dev | cpp2
why: Knowing what the library already gives you saves time in an interview and shows that you write C++, not C with extra steps.
[]
~~~
#include <algorithm>
#include <numeric>
#include <vector>

double median(std::vector<double> v) {          // a copy, on purpose
    auto mid = v.begin() + v.size() / 2;
    std::nth_element(v.begin(), mid, v.end());  // O(n), not a full sort
    return *mid;
}
double total(const std::vector<double>& v) {
    return std::accumulate(v.begin(), v.end(), 0.0);
}
~~~
>> The standard library has done most of the work. N th element finds the median without a full sort. Accumulate adds things up. One trap: start accumulate with zero point zero. If you write plain zero, it adds whole numbers and quietly throws the decimals away.
[]
**Templates:** one recipe, many types, no cost at run time
~~~
template <typename T>
T clamp_to(T x, T lo, T hi) {
    return x < lo ? lo : (x > hi ? hi : x);
}
~~~
**Lambdas:** ~[limit](double x) { return x > limit; }~
>> A template is a recipe the compiler fills in for each type you use. Because it happens before the program runs, there's no cost later. A lambda is a small function you write in place. The square brackets say which outside variables it can see, and whether by copy or by reference.
[bars Cache:0.01,Main memory:1]
**Rough times:** cache about 1 ns, main memory about 100 ns. Missing the cache costs about 100 times more than a hit.
>> Now speed. Reading from the nearest cache takes around a nanosecond. Reading from main memory takes around a hundred. So how data is laid out often matters more than how many sums you do. Keep things you use together next to each other.
worked: Sum a 4,000 by 4,000 grid stored row by row. Going along the rows, each read of 64 bytes gives you 8 numbers that you use at once. Going down the columns, you load 64 bytes and use one of the eight, and it has often been thrown out by the time you return. Same number of additions, and commonly several times slower. That's a complete answer to "how can swapping two loops matter?"
trap: Optimising before measuring. Say "I'd profile it first", build with ~-O2~, and only then change the code.
? ~std::accumulate(v.begin(), v.end(), 0)~ on the values 0.5, 0.5, 0.5. What does it return? || = 0 || The running total is a whole number, so each half is cut to zero.
? A cache line is 64 bytes and a double is 8 bytes. How many doubles arrive together? || = 8 || $64/8$.
? You need the 10th smallest of a million numbers, once. What's a sensible choice? || Sort everything ;; *std::nth_element ;; A linked list ;; A nested loop || Linear time on average.

# concurrency | cpp | 5 | Doing several things at once | 13 | dev | cpp3
why: Trading systems read prices, update positions and send orders at the same time. Shared data is where it goes wrong.
[table Step,Thread A,Thread B;1,Reads 100,;2,,Reads 100;3,Writes 101,;4,,Writes 101]
Two updates, and one is **lost**. This is a race condition.
>> Two threads both add one to a counter. Each reads a hundred, adds one, and writes a hundred and one. Two updates, but the counter only went up once. It works in every test and fails on a busy day. That's a race condition.
[]
~~~
#include <atomic>
#include <mutex>
#include <thread>

int locked = 0;
std::atomic<int> counter{0};
std::mutex m;

void work() {
    for (int i = 0; i < 1000; ++i) {
        counter++;                               // safe: one indivisible step
        std::lock_guard<std::mutex> hold(m);     // unlocks by itself
        locked++;
    }
}
~~~
>> Two fixes. An atomic makes a single simple update indivisible. A mutex protects a bigger section, so only one thread is inside at a time. Use a lock guard, so it's released even if something goes wrong halfway.
[]
**Deadlock:** A holds lock 1 and wants 2. B holds 2 and wants 1.
Fix: always take locks in the same order, or take both together with ~std::scoped_lock~
**Better still:** share less. Give each thread its own data and pass messages.
>> With two locks you can freeze for ever. Each thread holds what the other needs. The fix is dull: everyone takes locks in the same order. And the best answer is usually to share less. One thread owns the order book and others send it messages.
worked: A job is 90% parallel. How much faster can 8 cores make it? $\frac{1}{0.1 + 0.9/8} = 4.7$ times. With unlimited cores the most is $1/0.1 = 10$ times. This is Amdahl's law, and it's why fixing the slow 10% can beat buying more machines.
trap: Assuming Python threads speed up calculations. In standard Python only one thread runs Python code at a time. Use NumPy, several processes, or a build without that lock.
? 4 threads each add 1 to an atomic counter 1,000 times. What's the final value? || = 4000 || Atomic updates are never lost.
? A job is 80% parallel. What's the greatest possible speed-up, however many cores you use? || = 5 || $1/0.2$.
? Which is the usual cure for a deadlock between two locks? || Add a third lock ;; Use faster locks ;; *Always take them in the same order ;; Sleep between them || Then nobody can hold one while waiting for the other in reverse.

# sysdesign | cpp | 5 | Designing a trading system | 14 | dev | concurrency
why: Developer interviews often end with an open question like "design a system that sends price alerts". There's a way to structure it.
[flow Market data in > Order book > Strategy > Risk checks > Orders out > Record everything]
>> Nearly every trading system has this shape. Prices come in, you keep a picture of the market, something decides, something else checks it isn't crazy, and the order goes out. Draw this first, then ask which box the interviewer cares about.
[]
**Ask before you design**
How many messages a second? How fast must it answer?
What happens if it's wrong? What happens if it stops?
**Then size it:** 200,000 messages/s × 50 bytes = **10 MB/s**
>> Ask four questions first. How much data, how fast, what if it's wrong, and what if it stops. Then do a rough calculation. Two hundred thousand messages a second at fifty bytes each is ten megabytes a second. Now you know that one machine can cope, and you've shown some judgement.
[table Goal,What helps,What it costs;Low delay,"No waiting, no memory requests in the busy loop",Harder code;High volume,Batches and more machines,Longer delay;Never stop,Copies on standby,Keeping them in step;Never be wrong,Checks and a replayable log,A little time]
>> Every choice trades something. Batching handles more messages but each waits longer. Name the trade and pick a side based on what they told you. And quote the slow cases, not only the average. If one message in a hundred takes ten times longer, that's the one that arrives when markets are wild.
worked: "Design price alerts for 1 million users." Store alerts by share, sorted by trigger price: one list for "above" and one for "below". When a price moves from 100 to 101, only alerts between those need checking, so it's a quick search and not a million checks. Put matched alerts on a queue and let separate workers send them. If a worker dies the message stays on the queue. Give each alert an id so nobody is told twice.
trap: Naming fashionable tools before explaining the problem. "I'd use Kafka" isn't a design. "I need a queue that survives a crash" is.
? 50,000 messages a second at 200 bytes each. How many megabytes a second is that? || = 10 || $50{,}000\times200 = 10{,}000{,}000$ bytes.
? Average delay is 1 ms, but 1% of messages take 100 ms. Which number should worry a trading desk most? || The average ;; *The slow 1% ;; Neither ;; The fastest || Slow messages bunch up exactly when the market is moving.
? Where do pre-trade risk checks belong? || After the order is sent ;; In a nightly report ;; *Between the strategy and the exchange ;; In the user's screen only || They must be able to stop an order.

# mc2 | python | 5 | Better Monte Carlo: same answer, less work | 14 | risk,research,dev,trade | montecarlo
why: "How would you make it faster?" is the natural next question after any simulation. Buying computers is the weak answer.
[plot 100 paths > 1,000,000 paths (log scale) | *Plain error: 100 56 32 18 10 5.6 3.2 1.8 1 | With variance cut by 9: 33 19 10.5 5.9 3.3 1.9 1.05 0.6 0.33]
$\text{error} \approx \dfrac{\sigma}{\sqrt{n}}$: four times the work halves the error
>> The error shrinks with the square root of the number of paths. Ten times more accurate needs a hundred times more paths. The other way is to shrink sigma. Cut the variance by nine and you're three times more accurate, for free.
[table Trick,Idea,Works when;Antithetic,Use Z and also −Z,The payoff rises or falls steadily;Control variate,Correct with something you know exactly,It moves closely with your answer;Importance sampling,Look more often where it matters,Rare events;Stratified,Force an even spread of samples,Few dimensions]
>> Four tricks with one aim. Antithetic pairs every random draw with its mirror image, so lucky and unlucky cancel. A control variate uses something whose true value you know. Importance sampling visits the rare, important cases on purpose and then corrects for it. Name two and explain one well.
[]
**Control variate**
$\hat Y = \bar Y - b\,(\bar X - E[X])$, $\quad b = \dfrac{\text{Cov}(X,Y)}{\text{Var}(X)}$
Variance falls by the factor $1 - \rho^2$. With $\rho = 0.95$ that's about **10 times** less.
>> This is my favourite. Suppose you simulate an option and also the share price. You know exactly what the average share price should be. If your sample came out too high, your option value is probably too high as well, so adjust it. The closer the two move together, the more you gain.
[]
~~~
import numpy as np
rng = np.random.default_rng(1)
z = rng.standard_normal(100_000)
s = 100 * np.exp(-0.02 + 0.2 * z)          # one year, no interest
call = np.maximum(s - 100, 0)
b = np.cov(call, s)[0, 1] / s.var()
better = call - b * (s - 100)              # we know E[s] = 100
print(call.mean(), better.mean(), call.std() / better.std())
~~~
>> Here it is in code. We know the average of s should be one hundred. Two extra lines, and the spread of the estimate falls by more than half. The true price here is seven pounds ninety seven, so you can check both.
worked: You need $P(Z > 5)$, about 3 in 10 million. Plain simulation with a million draws will probably see none. Instead draw from a normal centred on 5, so half your draws count, and weight each by $e^{12.5 - 5z}$. A few thousand draws now give a good answer. That's importance sampling.
trap: Reporting a simulated number without its standard error. "7.96 plus or minus 0.04" is an answer. "7.96" is half of one.
? You want half the error. How many times more paths do you need with plain Monte Carlo? || = 4 || The error goes as $1/\sqrt n$.
? A control variate has correlation 0.8 with your payoff. What fraction of the variance is left? || = 0.36 || $1-0.64$.
? For which payoff does the antithetic trick do nothing useful, or even harm? || A call ;; A forward ;; *A straddle centred on the average ;; A put || It's symmetric, so Z and −Z give nearly the same payoff.

# numerics | python | 5 | Numbers inside a computer | 13 | risk,research,dev | mc2
why: Model validators find real bugs here. So will you, the first time two "equal" numbers aren't.
[]
~~~
print(0.1 + 0.2 == 0.3)              # False
print(abs(0.1 + 0.2 - 0.3) < 1e-9)   # True
print((1e16 + 1) - 1e16)             # 0.0
~~~
A normal decimal number keeps about **16 significant digits**
>> A computer stores numbers in binary with about sixteen digits. One tenth doesn't fit exactly, just as a third doesn't in decimal. So never test two decimals for being equal. Check that they're close. And adding one to ten thousand million million simply does nothing.
[plot step size 10⁻¹² > 10⁻¹ | *Error in the slope: 100 32 10 3.2 1 0.35 1 3.2 10 32 100]
**Slope by bumping:** $f'(x) \approx \dfrac{f(x+h) - f(x-h)}{2h}$
>> Greeks are often calculated by bumping: nudge the input and see how the price moves. You'd think a smaller nudge is always better. It isn't. Too big and the curve bends. Too small and you're subtracting two nearly equal numbers, and only rounding noise is left. There's a best size in the middle.
[table Method,Needs,Speed;Bisection,A sign change,"Slow, always works";Newton,The slope,"Very fast near the answer, can fly off";Brent,A sign change,Fast and safe: the usual choice]
>> To solve an equation, such as finding implied volatility, three methods matter. Bisection halves and never fails. Newton follows the slope and roughly doubles the correct digits each step, if it starts close. In practice you use Brent, which mixes both.
worked: Find $\sqrt{10}$ by Newton. Solve $x^2 = 10$ with $x \leftarrow \frac12\left(x + \frac{10}{x}\right)$. Start at 3: $\frac12(3 + 3.3333) = 3.1667$. Again: $\frac12(3.1667 + 3.1579) = 3.16228$. The true value is 3.162278. Two steps, five decimals. It's also a good party trick in a mental maths round.
trap: Inverting a matrix to solve $Ax = b$. Use ~np.linalg.solve~. It's faster and more accurate, and interviewers notice.
? Bisection starts with an interval of width 1. How many halvings bring it below 0.001? || = 10 || $1/1024 < 0.001$.
? One Newton step for $\sqrt{17}$, starting from 4. What do you get? Three decimal places. || = 4.125 || $\frac12(4+4.25)$.
? Your bumped gamma jumps about wildly. What's the most likely cause? || The market ;; *The bump is too small ;; Too much memory ;; The option is a put || Rounding error is being divided by a tiny number squared.

# optimise | ml | 5 | Finding the best: optimisation | 14 | risk,research,dev,trade | numerics
why: Fitting a model, choosing a portfolio and training a neural network are the same task: find the inputs that make one number smallest.
[plot steps > | *Good step size: 100 50 25 12.5 6.3 3.1 1.6 0.8 0.4 0.2 | Too small: 100 92 85 78 72 66 61 56 51 47 | Too big: 100 60 105 66 112 72 120 80 130 90]
**Gradient descent:** $x \leftarrow x - \eta\,f'(x)$
>> You're on a hill in fog and want to get to the bottom. Feel which way is down, take a step, and repeat. That's gradient descent. The step size is everything. Too small and you'll be there all day. Too big and you jump over the valley.
[]
**Convex:** one valley, so any bottom is **the** bottom
Least squares ✓ logistic regression ✓ portfolio risk ✓ neural networks ✗
>> Ask first whether the problem is convex, meaning a single bowl. If it is, any minimum you find is the best one. Regression and portfolio risk are bowls. Neural networks aren't, so where you start matters and you accept "good enough".
[]
**Best subject to a rule: Lagrange multipliers**
Minimise $x^2 + y^2$ with $x + y = 10$
At the best point the slopes line up: $2x = \lambda,\ 2y = \lambda$, so $x = y = 5$
$\lambda = 10$ is the **price of the rule**
>> With a constraint, use a Lagrange multiplier. At the best point you can't improve without breaking the rule, so the two slopes point the same way. And lambda has a meaning: how much your result would change if the rule were relaxed a little. On a trading desk that's the value of a bit more risk limit.
worked: Split £1m between two independent strategies to minimise risk, with volatilities 10% and 20%. Minimise $0.01w^2 + 0.04(1-w)^2$. The slope is $0.02w - 0.08(1-w) = 0$, so $w = 0.8$. Check it's a minimum: the second derivative is $0.1 > 0$. The volatility is $\sqrt{0.0064 + 0.0016} = 8.9\%$.
trap: Handing raw inputs of very different sizes to an optimiser. If one is in millions and another in percent, the valley is long and thin and it zigzags. Rescale first.
? One gradient descent step on $f(x) = x^2$ from $x = 5$ with step size 0.1. Where do you land? || = 4 || $5 - 0.1\times10$.
? A rectangle has perimeter 40. What's its largest possible area? || = 100 || A 10 by 10 square.
? Which problem can have several different valleys? || Least squares ;; Portfolio variance ;; *Training a neural network ;; Ridge regression || The others are convex.

# findiff | python | 5 | Pricing on a grid | 12 | research,dev,risk | optimise
why: The third way to price a derivative, after formulas and simulation. Desks use grids for options you can exercise early.
[flow Know the value at expiry > Step back a little > Use the three neighbours > Repeat to today]
>> You know exactly what an option is worth on the last day. Step back one small moment. Each point's value depends on the three points around it, a moment later. Keep stepping until you reach today. If that sounds like a binomial tree, it should. A tree is a special case.
[]
**From slopes to differences**
$\dfrac{\partial^2 V}{\partial x^2} \approx \dfrac{V_{i+1} - 2V_i + V_{i-1}}{\Delta x^2}$
**Heat equation:** $V_i^{\text{new}} = V_i + k\,(V_{i+1} - 2V_i + V_{i-1})$, $\quad k = \dfrac{\Delta t}{\Delta x^2}$
>> Replace slopes with differences between neighbours. Black-Scholes, after a change of variables, is the heat equation, the same one that says how warmth spreads along a metal bar. An option's value spreads out from its sharp corner in just the same way.
[table Scheme,Stable?,Cost per step;Explicit,Only if k ≤ ½,Cheap;Implicit,Always,Solve a simple linear system;Crank–Nicolson,"Always, but can wobble at sharp corners","The same, and more accurate"]
>> There's a catch. If the time step is too large, the simple scheme explodes: the errors grow at every step. The rule is that k must be at most a half. The implicit scheme solves for all the points at once and doesn't have that limit. That trade is the interview question.
worked: Five points hold 0, 0, 1, 0, 0 and $k = 0.25$. One step: the middle becomes $1 + 0.25(0 - 2 + 0) = 0.5$, and each neighbour becomes $0.25$. The spike has spread and the total is still 1. Now try $k = 1$: the middle becomes $-1$. A negative price from positive ones is how you spot instability.
trap: Making the price grid finer without shrinking the time step. Halving $\Delta x$ makes $k$ four times bigger, so a stable scheme can suddenly explode.
? Neighbours are 4 and 10, and the point itself is 6. With $k = 0.5$, what's the new value? || = 7 || $6+0.5(10-12+4)$.
? $k = 0.4$ now. You halve the price step and keep the time step. What's the new $k$? || = 1.6 || $k$ goes as $1/\Delta x^2$, and it's now unstable.
? When is a grid better than Monte Carlo? || 50 underlying shares ;; *One share, with early exercise ;; A payoff on the whole path's average ;; Never || Grids are great in one or two dimensions and hopeless in fifty.

# kelly2 | trading | 5 | Drawdowns, ruin and staying in the game | 13 | trade,research,risk | betting
why: A good strategy with the wrong size still goes broke. Interviewers love this because the answer surprises people.
[plot bet size 0 > twice Kelly | *Long-run growth: 0 36 64 84 96 100 96 84 64 36 0]
**Kelly** (even money): bet $f = p - q$. Growth falls to nothing at **twice** Kelly.
>> Growth rises with your bet size, up to a peak, then falls. The peak is the Kelly bet. At double Kelly, a bet that's in your favour makes you nothing in the long run. Beyond that, you go broke with a winning strategy. Half Kelly gives three quarters of the growth with half the swings, so that's what sensible people do.
[table Loss,Gain needed to get back;10%,11%;25%,33%;50%,100%;80%,400%]
>> Losses and gains aren't equal. Lose half and you need to double to get back. That's why drawdown, the fall from the highest point, matters so much. Investors leave during drawdowns, even if the maths says to wait.
[]
**Gambler's ruin with an edge**
Start with $a$ units, win each with probability $p > \frac12$:
$P(\text{ever going broke}) = \left(\dfrac{q}{p}\right)^{a}$
$p = 0.55$, 10 units: **13%**. With 20 units: **1.8%**
>> With an edge you can still go broke if you start too small. With a fifty five percent chance each time and ten units, you'll go broke thirteen percent of the time. Doubling your cushion squares that small number. That's the argument for small bets, in one line.
worked: You start with £1,000 and bet everything each time on a 60% coin at even money. After 10 wins you'd have over £1m, and the expected value is $1000\times1.2^{10} = £6{,}192$. But $P(\text{no loss in 10}) = 0.6^{10} = 0.6\%$. In more than 99% of cases you have nothing. A large expected value, and a terrible plan.
trap: Doubling after each loss. It wins small amounts often and then loses everything. It doesn't create an edge, it just moves the losses to one very bad day.
? A fund falls 20%. What percentage gain gets it back to where it was? || = 25 || $1/0.8 = 1.25$.
? A coin wins 60% of the time at even money. What fraction does Kelly say to bet? || = 0.2 || $0.6-0.4$.
? With $p = 0.6$ and 5 units, what's the chance of ever going broke? Two decimal places. || = 0.13 ~0.005 || $(2/3)^5 = 0.132$.

# orderbook | trading | 5 | Inside the order book | 14 | trade,research,dev | marketmaking
why: Every electronic trade happens here. You should be able to walk an order through it by hand.
[table Bids (size),Price,Asks (size);,100.03,900;,100.02,400;,100.01,200;500,99.99,;700,99.98,]
**Best bid** 99.99, **best ask** 100.01, **spread** 0.02, **mid** 100.00
>> An order book is two queues. On one side people who want to buy, on the other people who want to sell. The gap between the best of each is the spread. Inside each price it's first come, first served, on most exchanges.
[]
**Market order:** trade now, whatever it costs
**Limit order:** only at my price, and I may have to wait
Buy 500 at market here: 200 at 100.01 and 300 at 100.02
Average $= 100.016$, so **1.6p above the mid**
>> If you need to buy five hundred now, you take the two hundred on offer at the best price and climb to the next. Your average is worse than the price on the screen. That's the cost of being in a hurry. A limit order saves that cost, but it might not trade.
[table If you wait in the queue,Then;Price moves your way,You don't get filled;Price moves against you,You do get filled]
**Adverse selection:** you're filled most when you'd rather not be
>> Waiting isn't free either. Your buy order fills when somebody's keen to sell, which is often just before the price drops. So a market maker's real profit is half the spread minus how far the price moves against them after each trade.
[]
**Imbalance** $= \dfrac{\text{bid size}}{\text{bid size} + \text{ask size}}$
**Microprice** leans towards the thin side:
$\dfrac{99.99\times200 + 100.01\times500}{700} = 100.004$
>> Here's a simple signal. If many more people are queueing to buy than to sell, the next move is more likely to be up. So weight each price by the size on the other side. That's called the microprice, and it guesses the next price better than the middle does.
worked: You earn a 1p half-spread on each trade of 100 shares. 60% of your trades are with people who know nothing (no move after), and 40% with people who know more (the price moves 2p against you). Average per share: $0.6\times1 + 0.4\times(1-2) = 0.2$p. If informed trades rise to 50%, you make nothing. That's why spreads widen before news.
trap: Judging cost by the spread alone. For large orders, the depth behind the best price matters far more.
? Using the book above, you sell 900 shares at market. What's your average price? Three decimal places. || = 99.986 ~0.0006 || 500 at 99.99 and 400 at 99.98.
? Best bid 50 with size 300, best ask 52 with size 100. What's the microprice? || = 51.5 || $(50\times100+52\times300)/400$.
? You're quoting and there's news in a minute. What do you do with your spread? || Narrow it ;; *Widen it ;; Leave it ;; Trade more || The person who trades with you will probably know more than you do.

# execution | trading | 5 | Trading a big order without moving the price | 13 | trade,research | orderbook
why: A signal that makes 10p a share is worth nothing if it costs 12p to trade. Costs kill more strategies than bad ideas do.
[plot trade fast > trade slowly | *Cost of moving the price: 100 60 42 32 26 22 19 17 15 14 | Risk while you wait: 5 12 20 28 36 44 52 60 68 76]
>> If you trade quickly you push the price against yourself. If you trade slowly the price can wander off while you wait. Execution means choosing a point between them. The more volatile the share or the more urgent your view, the faster you go.
[]
**A useful rule of thumb**
$\text{impact} \approx \sigma_{\text{daily}} \sqrt{\dfrac{\text{your order}}{\text{daily volume}}}$
2% volatility, 4% of a day's volume: $2\% \times 0.2 = 0.4\%$
>> Impact grows roughly with the square root of your size. Four times the order costs about twice as much per share, so eight times as much in total. It's a rule of thumb seen across many markets, not a law. But it's good enough to kill bad ideas quickly.
[table Method,What it does,Watch out for;TWAP,Equal pieces over time,Others can spot the pattern;VWAP,Follows the day's usual volume,You need a volume forecast;Percentage of volume,Keeps to a share of trading,Finishing time unknown;Arrival price,Balances cost against risk,Needs good estimates]
**Implementation shortfall** = what you got, against the price when you decided
>> Four standard ways to slice an order. And one honest measure: compare what you paid with the price at the moment you decided to trade. It includes the spread, your impact, the delay, and the shares you never managed to buy.
worked: You decide to buy 10,000 shares at £20.00. You get 8,000 at an average of £20.05, and the price closes at £20.30. The cost on the shares you bought: $8000\times0.05 = £400$. Missed on the rest: $2000\times0.30 = £600$. Shortfall: £1,000, or 0.5% of £200,000. Most of it came from the shares you *didn't* buy.
trap: Backtesting at the closing price with no costs. Your trades would've changed that price, and you couldn't have known it before deciding.
? Daily volatility is 3% and you trade 1% of daily volume. What's the impact by the rule of thumb, in percent? || = 0.3 || $3\times\sqrt{0.01}$.
? A strategy earns 8 basis points a trade before costs. The spread costs 3 and impact 4. What's left, in basis points? || = 1 || $8-3-4$.
? By the square-root rule, an order 9 times bigger costs how many times more per share? || = 3 || $\sqrt9$.

# pairs | trading | 5 | Pairs trading and relative value | 13 | trade,research | execution
why: This is the classic first strategy. Building it badly and seeing why teaches you more than any success would.
[plot days > | *Gap between two similar shares: 0 0.6 1.1 0.4 -0.3 -1 -0.4 0.5 1.6 2.3 1.7 0.8 0.1 -0.6 -1.2 -0.5 0.2]
**When the gap is unusually wide, sell the dear one and buy the cheap one**
>> Two similar companies tend to move together. When the gap between them becomes unusually wide, you sell the expensive one and buy the cheap one, and wait for them to come back together. You don't care whether the market goes up or down.
[]
1. **Find a pair** with a real reason to move together
2. **Hedge ratio:** regress one on the other
3. **z-score:** $z = \dfrac{\text{gap} - \text{mean}}{\text{sd}}$
4. **Trade** at $|z| > 2$, close near 0, **stop** at 4
>> The recipe has four steps. Start with a reason, not a computer search. Work out how many of one to hold against the other. Measure how unusual the gap is. Enter when it's wide, leave when it closes, and decide beforehand when you'll admit you were wrong.
[]
**How long does it take?**
If the gap follows $x_t = \phi x_{t-1} + \varepsilon$, half of it is gone after
$\text{half-life} = \dfrac{\ln 0.5}{\ln \phi}$. With $\phi = 0.9$: **6.6 days**
>> The half-life tells you how long you'll wait. Fit the gap on yesterday's gap and use this formula. If the half-life is six days you can trade it. If it's two hundred, you'll probably run out of money or patience first.
worked: A gap has mean £2 and standard deviation £0.50. Today it's £3.20, so $z = 2.4$: sell the dear one, buy the cheap one. It closes to £2.10. You make £1.10 a pair. Costs are 4 trades at 5p each, so 20p, leaving 90p. Now ask how often the gap kept widening instead because one of the companies really had changed. That's the risk, and it doesn't show in the z-score.
trap: Testing 1,000 pairs and keeping the best ten. Random pairs will look wonderful. At 5% significance you'd expect about 50 false ones.
? A gap has mean 10 and standard deviation 2. Today it's 15. What's the z-score? || = 2.5 || $5/2$.
? With $\phi = 0.8$, what's the half-life in days? One decimal place. || = 3.1 ~0.06 || $\ln0.5/\ln0.8$.
? The gap reaches $z = 5$ after a takeover bid for one company. What should you do? || Double the position ;; *Close it: the relationship has changed ;; Wait for it to come back ;; Buy both || The reason they moved together has gone.

# perf | trading | 5 | Is it skill? Measuring performance | 13 | trade,research,risk | pairs
why: "Here's a track record. Is it any good?" You need to give an honest answer in two minutes, with a number for how sure you are.
[table Measure,Tells you,Hides;Sharpe ratio,Extra return for each unit of volatility,Rare large losses;Sortino ratio,The same but only counts downside,The same;Maximum drawdown,Worst fall from a peak,How likely it was;Hit rate,How often you win,How much you win or lose]
>> No single number is enough. A strategy that sells crash insurance has a beautiful Sharpe ratio until the day it doesn't. So always ask for the drawdown and the shape of the returns too.
[]
**Yearly Sharpe** $= \text{daily Sharpe} \times \sqrt{252}$
**How sure are you?** $t \approx \text{Sharpe} \times \sqrt{\text{years}}$
Sharpe 1 over 4 years: $t = 2$. Just about believable.
>> The Sharpe ratio grows with the square root of time. That gives you a lovely shortcut. Multiply the yearly Sharpe by the root of the number of years and you have roughly a t statistic. A Sharpe of a half needs sixteen years before you can call it skill at the usual level.
[]
**Many small bets:** $IR \approx IC \times \sqrt{\text{number of bets}}$
A forecast with correlation 0.05 on 400 independent bets a year: $0.05\times20 = 1$
>> This is called the fundamental law of active management. Being slightly right many times beats being very right rarely. But the word independent is doing a lot of work. Four hundred shares that all move with oil prices aren't four hundred bets.
worked: A friend shows a strategy with a Sharpe of 2 over one year, the best of 50 they tried. If all 50 had no skill, each one's yearly Sharpe would be roughly normal with standard deviation 1. The best of 50 of those averages about 2.25. So a 2 is **what luck alone would produce**. Ask for data they haven't looked at yet.
trap: Averaging returns without compounding. +50% then −50% averages zero, and you've lost a quarter of your money.
? A daily Sharpe ratio is 0.1. What's the yearly Sharpe? One decimal place. || = 1.6 ~0.02 || $0.1\times\sqrt{252} = 1.59$.
? A strategy's true Sharpe is 0.5. Roughly how many years of data until $t = 2$? || = 16 || $0.5\sqrt{T} = 2$.
? You have a forecast correlation of 0.02 and 2,500 independent bets a year. What information ratio do you expect? || = 1 || $0.02\times50$.

# auctions | trading | 5 | Auctions and strategic games | 13 | trade,research | games
why: Trading firms play these with you in interviews. The skill is asking, "What does it mean if my bid wins?"
[table Auction,You pay,Best bid;Second-price sealed,The next highest bid,Your true value;First-price sealed,Your own bid,Shade it down;English (rising),Just above the next person,Stay in until your value;Dutch (falling),The price when you stop it,Same as first-price]
>> Four common auctions. In a second price auction you bid the truth, because your bid only decides whether you win, not what you pay. In a first price auction the truth earns you nothing, so you shade it. The question is by how much.
[]
**First-price, $n$ bidders, private values uniform on 0 to 1**
Win if all others are lower: $P(\text{win}) = b^{n-1}$ on the right scale
Best bid: $b = \dfrac{n-1}{n}\,v$
2 bidders: half your value. 10 bidders: 90% of it.
>> With values spread evenly, the answer is neat. With two bidders bid half your value. With ten, bid ninety percent. More rivals means less room to shade. And here's the surprise: on average the seller earns the same from both kinds of auction, in this simple setting.
[flow I won > So everyone else thought it was worth less > My estimate was probably high > Bid less]
**The winner's curse** applies when the item is worth the **same** to everyone
>> When everyone is guessing at one true value, like an oil field or a jar of coins, winning tells you that your guess was the highest. The more bidders, the worse the news. So correct for it before you bid, not afterwards.
worked: Three people each see the true value plus an error that's uniform on −30 to +30. Your estimate is 100. If you win, yours was the highest of three. The highest of three uniform errors averages $+15$ (it splits the range at three quarters). So the value, given that you win, is about 85, not 100. Start from 85 and then shade for profit.
trap: Raising your bid because there are many bidders. With one shared value, more bidders make winning worse news.
? First-price auction, 4 bidders, values uniform. Your value is £80. What's the best bid in pounds? || = 60 || $\frac34\times80$.
? Two bidders have values uniform on 0 to 1 in a second-price auction and bid truthfully. What does the seller earn on average? Give a fraction. || = 1/3 || The average of the smaller of two.
? You win a common-value auction against 20 people. What's your first thought? || I must be the smartest ;; *I probably overestimated ;; I should've bid more ;; Luck doesn't matter || That's the winner's curse.

# portfolio2 | ml | 5 | From signals to a portfolio | 13 | research,trade | signals
why: Research interviews move quickly from "you have a signal" to "so what do you hold?" This is the missing step.
[flow Raw signal > Rank or z-score > Remove market and sector > Scale by risk > Limit trading > Portfolio]
>> A signal isn't a portfolio. Make it comparable across shares, usually by ranking. Take out bets you didn't mean to make, like the whole market or one sector. Give risky shares smaller positions. Then slow down the trading, so costs don't eat it.
[table Method,Weights,Trusts;Equal,The same for all,Nothing;Inverse volatility,Smaller if riskier,Volatility only;Risk parity,Equal shares of risk,The covariance matrix;Mean-variance,Best on paper,Everything: too much]
>> Each step down this table uses more estimates and trusts them more. Mean-variance is best if your forecasts are right, and they aren't. The simple methods are surprisingly hard to beat, which is a good thing to say.
[]
**Shrink the covariance matrix**
$\hat\Sigma = (1-\delta)\,S + \delta\,F$, with $F$ something simple
500 shares and 250 days: $S$ can't even be inverted
>> With more shares than days, the sample covariance matrix breaks: some portfolios appear to have no risk at all, and the optimiser will rush into them. Blend it with something simple and dull. It's one of the most useful tricks in the field, and it's just regularisation again.
worked: Two uncorrelated strategies have volatilities of 5% and 15%. With inverse volatility, the weights are in proportion to $1/5$ and $1/15$, so 75% and 25%. Each now contributes the same risk: $0.75\times5 = 3.75$ and $0.25\times15 = 3.75$. Portfolio volatility: $\sqrt{3.75^2+3.75^2} = 5.3\%$.
trap: Fitting a strategy to the weights that worked best in the past. Those are the weights that most need to be tested on new data.
? Inverse-volatility weights for volatilities of 10% and 40%. What fraction goes in the first? || = 0.8 || $\frac{1/10}{1/10+1/40}$.
? A signal earns 20% a year before costs. Turnover costs 0.1% a trade on the whole portfolio, 120 times a year. What's left, in percent? || = 8 || $20-12$.
? You have 300 shares and 200 days of returns. What's wrong with the sample covariance matrix? || It's too large to store ;; *It can't be inverted ;; It's always zero ;; Nothing || Its rank is at most 199.

# nnets | ml | 5 | Neural networks and when not to use them | 13 | research,dev,risk | portfolio2
why: You'll be asked about them. The strongest answer explains how they work simply, and then says when a regression is the better choice.
[flow Inputs > Weighted sums > Bend (ReLU) > Weighted sums > Output > Compare with truth > Adjust weights]
$a = \text{ReLU}(Wx + b)$, with $\text{ReLU}(z) = \max(z, 0)$
>> A neural network is regression, stacked. Each layer takes weighted sums, then bends them. Without the bend, all the layers would collapse into a single straight-line model. With it, you can approximate almost any shape, if you have the data.
[]
**Backpropagation is the chain rule, run backwards**
$\dfrac{\partial L}{\partial w} = \dfrac{\partial L}{\partial y}\cdot\dfrac{\partial y}{\partial a}\cdot\dfrac{\partial a}{\partial w}$
Work from the loss back, and reuse each piece
>> How does it learn? It compares its answer with the truth and asks how each weight contributed to the error. That's just the chain rule from calculus, started at the end and worked backwards, so nothing gets computed twice.
[table ,Images and text,Daily share returns;How strong is the pattern?,Very,Barely there;How much data?,Millions,A few thousand days;Does it stay the same?,Yes,"No, it changes";So use,Deep networks,Simple models first]
>> Why don't networks simply win at markets? A cat always looks like a cat. A profitable pattern fades as people trade it. There's little data, mostly noise, and it changes. They do help where there's lots of data, like order books, text, or speeding up slow pricing models.
worked: A tiny network has 10 inputs, one hidden layer of 20 and one output. How many parameters? First layer: $10\times20 + 20 = 220$. Second: $20\times1 + 1 = 21$. Total **241**. If you have 250 days of data, that's about one parameter for each day. Say that out loud, and you've explained overfitting better than a definition could.
trap: Saying "I'd use deep learning" first. Say what the simple baseline is and what would have to be true for a network to beat it.
? A layer has 50 inputs and 10 outputs, with biases. How many parameters? || = 510 || $50\times10+10$.
? What does ReLU return for −3? || = 0 || $\max(-3, 0)$.
? You remove every ReLU from a deep network. What kind of model is left? || A decision tree ;; *A linear model ;; Nothing works ;; A random forest || Linear layers stacked together are still linear.

# cvdeep | interview | 6 | Your CV, line by line | 13 | all | applying
why: A CV is read quickly by someone comparing hundreds. You're not listing your life. You're making it easy to say yes.
[flow Name and contact > Education with grades > Experience > Projects > Skills and interests]
**One page. No photo. No paragraph about being "passionate".**
>> For UK applications: one page, in this order. As a student, education goes first, with your grades or predicted grades. Then experience, then projects. A short line of skills and interests at the end. If a line wouldn't make someone ask a question, cut it.
[]
**The bullet formula:** verb + what you made + how + a number
"Helped with data analysis for the society"
→ "Cleaned 3 years of ticket sales in Python and found that 40% of late sales came from one email"
>> Take every weak line and push it through this formula. Start with a verb. Say what you made and how. Finish with a number. Part-time jobs count too. Handling cash accurately on a busy Saturday is evidence of care, and risk teams need careful people.
[table Before you send it,Why;Read it aloud,You'll hear clumsy lines;Someone else checks the spelling,You can't see your own;Save as PDF with your name,Layout stays put;Could you talk for 5 minutes on each line?,They may ask;Every number is true,They may check]
>> Five checks. The last one matters most. Quants are hired for being right about numbers. One figure you can't explain damages everything else on the page. Be honest about your level as well: "learning C plus plus" is fine.
worked: No experience yet? Here's a first-year CV that works. Education with A-levels and modules. One finished project from this course, with a link. One society role with a number. One part-time job with a number. Languages and one interest that starts a conversation. That's a full page, and it's honest.
trap: Sending the same CV everywhere. Keep one master version and change the top three bullets to match each advert.
? Which line is strongest? || Good knowledge of Python ;; Worked in a team on a project ;; *Built a dice simulator in Python that checks 20 textbook answers to within 1% ;; Fast learner || It says what, how and how well.
? You know a little C++. How should it go on your CV? || Expert in C++ ;; *C++ (basic, learning now) ;; Leave out every language ;; C++, Java, Rust, Go || They'll test whatever you claim.
? Where should your education go as a first-year student? || *Near the top ;; At the very end ;; In a separate file ;; Nowhere || It's your strongest evidence so far.

# firms | interview | 6 | Which firms do what, and which role fits you | 13 | all | cvdeep
why: "Why this kind of firm?" stops far too many people. Once you see how each one makes money, the answer is easy.
[table Type,How it makes money,Quants there;Large bank,Serves clients and lends,"Risk, model validation, pricing";Market maker,Buys and sells all day for a small spread,"Trading, research, developers";Hedge fund,Bets on its own views with investors' money,"Research, risk, developers";Asset manager,Fees for looking after money,"Portfolio and risk analysis";Consultancy or regulator,"Advice, or keeping it safe","Model review, policy"]
>> Five kinds of firm. A bank earns from clients and lending, and hires many people in risk and validation. A market maker earns a small spread many times a day. A hedge fund earns when its views are right. An asset manager earns fees. And regulators employ quants too, to check everybody else.
[table Role,A normal day,Tested mostly on;Quant risk,"Measure, challenge, explain","Statistics, markets, clear writing";Trader,"Price, decide, react","Mental maths, probability, games";Researcher,"Test ideas, mostly wrong ones","Statistics, proofs, code";Developer,"Build fast, reliable systems","Algorithms, C++ or Python, design"]
>> And four roles. Ask yourself which bad day you'd rather have. Writing a careful report that people argue with? Losing money and having to decide again at once? Ideas that fail for three months? Or a bug at seven in the morning? That tells you more than the job titles do.
[]
**Sort your list in three**
**Reach:** 5 firms you'd love
**Match:** 10 where you fit today
**Safe:** 5 with larger intakes
Banks take far more people than trading firms do
>> Build your list in three layers. Trading firms hire small numbers and reject excellent people every year. Banks hire many more. If you only apply to the famous five, most outcomes are bad, and it says little about you.
worked: "Why risk rather than trading?" A good answer: "I like finding out where a number is wrong and explaining it to people. In my VaR project, the part I enjoyed was finding that the model missed clusters of bad days. In risk that's the job." It has a reason, some evidence and a link to the work. It doesn't run down trading.
trap: Saying you want risk as a way into trading. Even if it's true, you've told them you'll leave.
? A firm quotes buy and sell prices all day with its own money. What is it? || An asset manager ;; *A market maker ;; A retail bank ;; A regulator || It earns the spread.
? Which team checks a bank's models independently? || Sales ;; *Model validation ;; Trading ;; Human resources || It's a common way in for graduates with good statistics.
? Which application list is the most sensible? || 3 famous trading firms ;; *A mix of reach, match and larger intakes ;; 100 firms with the same CV ;; Only your home town || Spread the risk, like a portfolio.

# network | interview | 6 | Talking to people in the industry | 10 | all | firms
why: Fifteen minutes with someone who does the job will teach you more than an evening of forums. It also gives you a real answer to "why us?"
[flow Find someone 1 to 5 years in > Short message > 15-minute call > Thank them > Stay in touch]
>> Look for people who were in your position recently: graduates of your university or society, or speakers at events. They remember what it's like and they often say yes. You're asking for advice, not for a job.
[]
**A message that gets answers** (under 80 words)
Who you are, in one line
Why **them**, with something specific
One small ask: "Could I ask you 3 questions in a 15-minute call?"
An easy way out: "No problem at all if you're busy"
>> Keep it under eighty words. Say who you are, why you picked them in particular, and ask for something small. Then make it easy to say no. Many people won't answer. That's normal, and it isn't about you. Follow up once after a week, then stop.
[table Good question,Why;What did you do yesterday?,Shows you the real work;What surprised you when you started?,Honest answers;What do strong new joiners do differently?,Tells you what to build;What would you learn in my position?,A plan for the term]
>> Have good questions ready, and never ask something that's on their website. Take notes. Send a thank you the same day with one thing you're going to do because of the call. Three months later, tell them you did it. Almost nobody does, and people remember.
worked: "Hi Sam, I'm a first-year maths student and I saw your talk on model validation at our finance society. You said most problems are in the data, not the maths, and I've just found that out in my own VaR project. Could I ask you three questions about how you started, in a 15-minute call? No problem at all if you're busy." That's 60 words, and it's specific and easy to answer. Always write your own true version.
trap: Asking for a referral in the first message. Ask for advice. If the call goes well, they may offer.
? Who's most likely to reply to a first-year student? || The chief executive ;; *A recent graduate from your university ;; A recruiter for another country ;; Nobody || They remember being in your position.
? How many times should you follow up with someone who hasn't answered? || Every day ;; *Once, after about a week ;; Never apply there ;; Ten times || Then leave it, politely.
? Which question is best on a call? || What does your company do? ;; Can you get me a job? ;; *What did you spend yesterday doing? ;; What's your salary? || It gets you detail that you can't read anywhere.

# commercial | interview | 6 | Knowing what's going on in markets | 12 | all | network
why: "Tell me about something in the news" is a gift if you're ready, and very awkward if you aren't. Ten minutes a day is enough.
[flow What happened? > Why? > Who wins and who loses? > What next? > What would change my mind?]
>> Five questions turn any headline into a good answer. What happened, why, who gains and who loses, what might come next, and what would change your mind. The last one is what makes you sound like a risk person instead of a commentator.
[table Know these to within a bit,Where to look;Bank of England interest rate and inflation,Bank of England;10-year gilt yield,Any market data page;FTSE 100 and S&P 500 levels,Any market data page;Pound against the dollar,Any market data page;One story about this firm,Their last results]
**Look them up the evening before.** Never quote old numbers.
>> Keep a short list of numbers and refresh it the evening before every interview. You don't need decimals. You need to be about right, and to know which way each has moved this year and why.
[]
**Rates up: what happens?**
Bond prices fall · borrowers struggle · banks earn more on loans, then lose more on defaults
A currency often rises · expensive growth shares often fall
>> Practise following one change through the system. If interest rates rise, bonds fall, borrowers pay more, and banks earn more at first, then see more defaults later. Being able to follow that chain calmly is what interviewers mean by commercial awareness.
worked: "Oil jumps 20% overnight. What does it mean for a bank?" Say it in order. "Airlines and transport borrowers come under pressure, so credit risk rises there. Oil producers look safer. Inflation may rise, so rates could stay higher, which hurts bond holdings. Clients who hedged will have large gains or losses, so I'd check who owes us collateral today. I'd start with that last one, because it's the most urgent."
trap: Having opinions without a reason. "I think shares will go up" is worth nothing. "I'd expect X because of Y, and I'd be wrong if Z" is worth a lot.
? Interest rates rise unexpectedly. What usually happens first to the price of existing bonds? || They rise ;; *They fall ;; Nothing ;; They stop trading || Fixed payments are now worth less.
? Which ending makes an answer about markets strongest? || I'm certain of it ;; *I'd change my mind if inflation fell below target ;; Everyone agrees ;; It's too hard to say || It shows you know what would prove you wrong.
? When should you check your market numbers? || Once a year ;; *The evening before ;; After the interview ;; Never || They move, and an old number sounds worse than none.

# risktech | interview | 6 | A quant risk interview, question by question | 15 | risk | liveproblems
why: These themes come up again and again in market, credit and model risk interviews. Here's the shape of a strong answer to each.
[table They ask,They want to hear;Explain VaR to my grandmother,"Plain words, no symbols";What's wrong with VaR?,"Tail, history, adding up, and what you'd do about it";This model fails its backtest. Now what?,"Order: data, code, regime, model";Which of these two books is riskier?,"Questions first, then an answer"]
>> Four themes. Explaining something simply, criticising it fairly, investigating in a sensible order, and comparing risks when information is missing. Notice that only one of them is really about maths.
[]
**A method for "the number looks wrong"**
1. Is the **input** right? (missing price, wrong sign, wrong units)
2. Is the **position** right? (new trade, booked twice)
3. Did the **market** move? (does another measure agree?)
4. Is the **model** wrong? (last, not first)
>> VaR doubled overnight. Why? People jump straight to the model. Check the boring things first, because they're usually the cause. Was a price missing? Was a trade booked twice, or in the wrong currency? Did the market really move? Only then question the model.
[]
**Quick numbers to have ready**
$z_{95} = 1.645$, $z_{99} = 2.326$ · year to day: divide by 16
1 day to 10 days: × 3.16 · expected loss = PD × LGD × EAD
99% VaR over 250 days: expect **2.5** breaches
>> And have a handful of numbers in your head. With these you can do most of the calculations they'll ask for without paper. Say your rounding out loud. "Call it two point three" sounds confident and saves you a minute.
worked: "VaR went from £2m to £4m overnight and the traders say nothing changed. Go." "First I'd compare the positions with yesterday's. Suppose they match. Next, the inputs: did any price series jump or go missing? Suppose the volatility for one currency doubled. Then I'd check that against a second source. If it's real, the market changed, VaR is right, and I'd tell the desk today. If it's a bad data point, I'd fix it, rerun, and ask why our checks missed it." That last sentence is what separates good from excellent.
trap: Giving the definition and stopping. After every definition, add one limitation and one thing you'd do about it.
? A £8m position has yearly volatility of 32%. Estimate the 99% one-day VaR in £ thousands. Use the rule of 16 and $z = 2.33$. || = 373 ~4 || $8{,}000\times0.02\times2.33 = 372.8$.
? VaR doubled overnight. What do you check first? || The model's theory ;; *Whether the inputs and positions are right ;; Whether to change the limit ;; The regulator's website || Boring causes are the most common ones.
? Over 500 days, how many breaches do you expect from a correct 99% VaR? || = 5 || $500\times0.01$.

# codinground | interview | 6 | The coding round, minute by minute | 13 | all | risktech
why: Most people fail coding rounds by starting too soon and saying nothing. You can fix both in a week.
[bars Ask:0.13,Plan:0.17,Write:0.45,Test:0.15,Improve:0.1]
**A 40-minute round**
>> Look at how the time splits. Nearly a third of it goes before you write any code. That feels slow. It isn't, because the most common way to fail is solving the wrong problem. Agree an example, say the plan, say what it costs, and then write.
[table The question says,Think of;Sorted,Binary search or two pointers;Pair that adds up to,Dictionary;Longest or shortest stretch,Sliding window;Fewest steps,Breadth first;How many ways or best total,Dynamic programming;Top k or next smallest,Heap;All combinations,Backtracking]
>> Seven clues. Learn to hear them. They won't always be right, but they give you a first idea quickly. If nothing fits, write the slow version, say it's slow, and look for the work it repeats.
[]
**Test like this, out loud**
A normal case → an empty one → one item → repeats → the largest size
"With an empty list, my loop never runs and I return 0. Is that what you'd want?"
>> Before they ask, test it. Walk through a normal case line by line with real values. Then the empty one, a single item, repeats, and the largest size. Finding your own bug counts in your favour.
worked: "Given daily prices, find the best profit from one buy and one later sell." Ask: may I choose not to trade? Example: 7, 1, 5, 3, 6, 4 gives 5. Slow: check every pair, $n^2$. What's repeated? Finding the lowest price so far. So keep it as you go: at each price, profit is price minus lowest so far. One pass, no extra memory. Test falling prices: 5, 4, 3 gives 0. Done in 12 minutes.
trap: Going quiet when you're stuck. Say what you've tried and why it fails. They can only help with what they hear.
? Prices are 3, 8, 2, 5, 9, 1. What's the best single buy-then-sell profit? || = 7 || Buy at 2 and sell at 9.
? "Find the shortest stretch whose total is at least 100. All numbers are positive." Which pattern? || Heap ;; *Sliding window ;; Breadth first ;; Recursion || All positive, so the window can only grow and shrink one way.
? What should you do first when given a coding question? || Start typing ;; *Say it back and agree an example ;; Name the fastest algorithm ;; Ask for the answer || It catches a misunderstanding while it's still cheap.

# takehome | interview | 6 | Take-home tasks and presentations | 12 | all | codinground
why: You finally have time, and that's the trap. They're judging your choices and how clearly you explain them, not how many hours you spent.
[flow Read it twice > List the assumptions > Simple version first > Check it > Improve one thing > Write it up]
>> Get a simple version working from start to finish on the first evening. A complete plain answer beats half of a clever one. Then improve one thing, whichever matters most, and spend the last part writing it up.
[]
**A write-up that gets read**
1. **The answer**, in two sentences
2. One chart that proves it
3. What you did, briefly
4. What could be wrong
5. What you'd do with another week
>> Start with the answer. Most readers will only look at the first half page. Then one chart, not eight. Say what you did, what might be wrong, and what you'd do with more time. Part four is where candidates stand out, because most people hide their weaknesses.
[table For slides,Do;Title,The point itself: "Losses cluster in March";Each slide,One idea;Numbers,Rounded and with units;Timing,Practise aloud twice with a clock;Questions,"Repeat, pause, answer, stop"]
>> For a presentation, make each title a full sentence with the point in it. Someone reading only the titles should get the whole story. Practise aloud with a timer, because everyone runs over. And when a question comes, repeat it, take a breath, answer it, and stop.
worked: Task: "Predict which loans default. 48 hours." Friday evening: load the data, look at it, fit a logistic regression, AUC 0.74 on data held back. Saturday: notice that a column called "collections calls" can only exist *after* a default, remove it, and the AUC falls to 0.69. Write that down in the first paragraph. They've probably planted it. Sunday morning: one chart, one page. Finding the leak is worth more than any clever model.
trap: Using code you can't explain, whether it came from a friend, a website or an AI. Follow the firm's rules on AI tools, say what you used, and be ready to change any line live.
? Where does the answer go in the write-up? || At the end ;; *In the first two sentences ;; In an appendix ;; In the code || Busy people start at the top.
? Your take-home model has an AUC of 0.99 on loan defaults. What's your first reaction? || Send it at once ;; *Look for information from the future ;; Add more features ;; Round it to 1 || Results that good usually mean a leak.
? Which slide title is best? || Results ;; Analysis of data ;; *Two sectors cause 70% of the losses ;; Slide 4 || It says the point.

# offers | interview | 6 | Rejections, offers and the internship itself | 13 | all | centres
why: You'll hear "no" many times. What you do in the next 24 hours matters more than the "no". And once you're in, the internship is a ten-week interview.
[plot number of applications > 25 | *Chance of at least one offer at 5% each: 5 23 40 54 64 72]
$P(\text{at least one}) = 1 - 0.95^{n}$: 20 good applications give **64%**
>> Suppose each good application has a five percent chance. One application is almost surely a no. Twenty of them give you better than even odds. Real chances aren't independent, because a weak CV hurts all of them at once. So send plenty, and improve as you go.
[flow Write down every question tonight > Solve the ones you missed > Find the pattern > Fix one thing > Next]
>> After every interview, write down each question while you still remember it. Solve the ones you missed. After four or five, look for the pattern. If you always fail at the same stage, that's good news, because you know exactly what to practise. Ask for feedback once, politely.
[table During an internship,Why it works;Ask what a great result looks like in week 1,You'll aim at the right thing;Show rough work early,Mistakes are cheap in week 2;Write down answers,Never ask the same thing twice;Finish one thing completely,It gets used after you leave;Tell your manager you'd like to return,They can't guess]
>> If you get the internship, one thing decides it: would they enjoy working with you, and trust what you hand over? Ask what good looks like in the first week. Show rough work early. Finish something they'll use after you've gone. And say clearly that you'd like to come back.
[]
**Got an offer?** Say thank you, get it in writing, ask when they need an answer.
**Waiting for another firm?** Tell them politely. They hear it every week.
**Accepted?** Then stop interviewing.
>> When an offer comes, be warm and don't rush. Ask for it in writing and for the deadline. If you're waiting on another firm, tell that firm, politely. And once you accept, stop looking. The industry is small and people talk.
worked: You've had 8 rejections: 6 after the online test and 2 after a first interview. It's tempting to rewrite the CV. But the CV is working: you got 8 tests. The leak is the test. So for three weeks do one timed test each day and aim for 95% accuracy before speed. Fix the stage where you lose the most people, just as you would with any other process.
trap: Reading a rejection as a verdict on your ability. A firm that takes 1% has turned down many people who went on to do very well elsewhere.
? Each application has a 10% chance, independently. How many do you need for a better than even chance of one offer? || = 7 || $1-0.9^7 = 52\%$, and with 6 it's 47%.
? You pass every online test but never get past the first interview. What should you work on? || Mental arithmetic ;; Your CV ;; *Explaining and solving out loud ;; More applications only || Fix the stage where you're losing.
? When's the best time to show your internship manager some work? || Only when it's perfect ;; *Early, while it's still rough ;; On the last day ;; Never || Changing direction is cheap at the start.
`);
