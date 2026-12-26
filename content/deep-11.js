/* Chapter 11, programming, second half: data structures, C++ and systems. Section 8.6: machine learning. */
addDeep(String.raw`
@@ hashing
goal: Use "have I seen it?" to drop from n squared to n ;; Run two pointers and a sliding window ;; Know which one a question wants
# Remember what you've seen
::ex Two trades that cancel || Find two numbers in a list that add to a target.
Checking all pairs is $O(n^2)$. Instead, for each number ask: "has its partner gone past?"
~~~trace One pass with a dictionary
nums = [8, 3, 11, 5, 2]
target = 13
seen = {}
for i, x in enumerate(nums):
    if target - x in seen:
        print(seen[target - x], i)
        break
    seen[x] = i
~~~
::graph buckets n=12 m=4 | Why the lookup is quick, and when it isn't. With 4 buckets the lists grow long. Add buckets to spread them out.
::predict A dictionary lookup is $O(1)$ on average. When is it slow? || When keys are long ;; *When most keys land in the same bucket ;; Never || Then it's a plain list again, $O(n)$. Python grows its table before it gets crowded, so in practice you never see it.
# The window that slides
"Longest or shortest **stretch** such that…" is a window question. Grow on the right. When the rule breaks, shrink on the left.
::graph window L=9 | Step through. Each item enters once and leaves at most once, so the whole thing is at most 2n moves.
~~~trace Longest stretch with a sum of at most 7
xs = [4, 2, 1, 5, 1, 1]
left = total = best = 0
for right, x in enumerate(xs):
    total += x
    while total > 7:
        total -= xs[left]
        left += 1
    best = max(best, right - left + 1)
print(best)
~~~
It works because all numbers are positive, so growing can only raise the sum. With negatives, use running totals.
# Running totals
::steps Sum of any stretch in one subtraction
S_k &= x_1 + \dots + x_k || Running totals, with $S_0 = 0$
x_i + \dots + x_j &= S_j - S_{i-1} || The early part cancels
\text{want sum } t: \quad S_{i-1} &= S_j - t || So ask the dictionary for $S_j - t$
~~~py How many stretches add to t?
def count_stretches(xs, t):
    seen, total, ways = {0: 1}, 0, 0
    for x in xs:
        total += x
        ways += seen.get(total - t, 0)
        seen[total] = seen.get(total, 0) + 1
    return ways

print(count_stretches([3, 4, -7, 1, 3, 3, 1, -4], 7))
~~~
~{0: 1}~ matters: it stands for "nothing yet", so stretches that begin at the start are counted.
::table Which tool?
The question says | Use | Cost
"pair", "duplicate", "seen before" | dictionary or set | $O(n)$
"longest stretch where…" | sliding window | $O(n)$
"stretch that sums to…" with negatives | running totals + dictionary | $O(n)$
sorted input, "pair" | two pointers from the ends | $O(n)$, no extra memory
? How many pairs does the slow method check for 1,000 numbers? || = 499500 || $\binom{1000}{2}$.
::trap
Storing before checking. With target 10 and a single 5, you'd pair the 5 with itself. Check first, then store.
::fill Your turn
? Running totals of 2, 5, 1, 4 are 2, 7, 8, 12. The sum of the 2nd to 4th items? = 10 || $12 - 2$.
? Longest stretch of [2, 2, 2, 9, 1] with sum at most 6? = 3 || 2, 2, 2.
? Most moves of a window over 50 items? = 100 || $2n$.

@@ recursion
goal: Trust a function to solve the smaller problem ;; Draw the tree and count its cost ;; Write backtracking with a clean undo
# Three questions
**1.** What's the smallest case? **2.** How do I use the answer to a smaller case? **3.** Does it always get smaller?
~~~trace Watch the calls stack up
def total(xs):
    if not xs:
        return 0
    return xs[0] + total(xs[1:])

print(total([5, 2, 4]))
~~~
Each call waits for the one below. They finish in reverse: 0, 4, 6, 11.
# Every choice is a branch
::graph rectree | Each item is in or out. Step through and see the order in which answers appear.
~~~py Three shapes that cover most questions
def subsets(xs):                       # in or out: 2^n
    if not xs: return [[]]
    rest = subsets(xs[1:])
    return rest + [[xs[0]] + r for r in rest]

def orders(xs):                        # who goes first: n!
    if not xs: return [[]]
    return [[x] + r for i, x in enumerate(xs) for r in orders(xs[:i] + xs[i+1:])]

def change(coins, amount):             # use the first coin again, or drop it
    if amount == 0: return 1
    if amount < 0 or not coins: return 0
    return change(coins, amount - coins[0]) + change(coins[1:], amount)

print(len(subsets([1, 2, 3, 4])), len(orders([1, 2, 3, 4])), change([50, 20, 10], 100))
~~~
::predict ~subsets~ of 20 items takes a second. About how long for 30 items? || 1.5 seconds ;; 10 seconds ;; *17 minutes || Ten more doublings is about 1,000 times. $2^n$ is a wall, not a slope.
# Try, recurse, undo
~~~trace Pick numbers that sum to 6
found = []
def search(nums, start, left, path):
    if left == 0:
        found.append(path[:])
        return
    for i in range(start, len(nums)):
        if nums[i] <= left:
            path.append(nums[i])
            search(nums, i + 1, left - nums[i], path)
            path.pop()

search([2, 4, 6], 0, 6, [])
print(found)
~~~
~path[:]~ takes a copy. Without it you'd store the same list again and again, and it ends up empty.
**Prune** early: stop a branch as soon as it can't work. Sorting first often makes that possible.
# When branches repeat, remember
~~~py Same function, with and without memory
from functools import lru_cache
count = 0
def grid(r, c):
    global count; count += 1
    return 1 if r == 0 or c == 0 else grid(r - 1, c) + grid(r, c - 1)
print(grid(9, 9), "paths,", count, "calls")

count = 0
@lru_cache(None)
def quick(r, c):
    global count; count += 1
    return 1 if r == 0 or c == 0 else quick(r - 1, c) + quick(r, c - 1)
print(quick(9, 9), "paths,", count, "calls")
~~~
%% C(18,9)==48620

? How many orders of 5 different items? || = 120 || $5!$.
::say
"The function returns all answers for this suffix. Assuming that works for a shorter one, I add my first item to each." Say what it returns before you write it.
::trap
Python stops at about 1,000 nested calls. For a list of a million, write a loop.
::fill Your turn
? Subsets of 6 items? = 64 || $2^6$.
? Ways to make 40 from 20s and 10s? = 3 || 20+20, 20+10+10, four 10s.
? Ways to choose 2 items from 5 by backtracking? = 10 || $\binom52$.

@@ graphs
goal: Turn a puzzle into dots and lines ;; Find shortest routes, with and without costs ;; Recognise the finance versions
# What makes it a graph?
Things, and links between them. Currencies and rates. Banks and debts. Cells in a grid. Tasks and what must come first.
~~~py Store it as "who are my neighbours?"
links = [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D"), ("D", "E")]
near = {}
for a, b in links:
    near.setdefault(a, []).append(b)
    near.setdefault(b, []).append(a)
print(near)
~~~
# Fewest steps: spread like water
::graph bfs | Distance 1, then 2, then 3. The first time the water reaches the exit, that's the shortest way.
~~~trace Breadth-first search
from collections import deque
near = {"A": "BC", "B": "AD", "C": "AD", "D": "BCE", "E": "D"}
dist = {"A": 0}
queue = deque(["A"])
while queue:
    here = queue.popleft()
    for nxt in near[here]:
        if nxt not in dist:
            dist[nxt] = dist[here] + 1
            queue.append(nxt)
print(dist)
~~~
Mark a node when you **add** it to the queue, not when you take it out. Otherwise it's added many times.
::predict Swap the queue for a stack (take from the same end). What do you get? || The same answer ;; *Depth first: a route, but maybe not the shortest ;; An endless loop || It dives down one path to the end before trying others. Good for "is there any route?" and for finding loops. Not for shortest.
# When links have costs
**Dijkstra:** always continue from the cheapest place reached so far. A heap hands you that place.
~~~trace Cheapest route
import heapq
near = {"A": [("B", 7), ("C", 2)], "C": [("B", 3), ("D", 8)], "B": [("D", 1)], "D": []}
best = {}
heap = [(0, "A")]
while heap:
    cost, here = heapq.heappop(heap)
    if here in best:
        continue
    best[here] = cost
    for nxt, c in near[here]:
        heapq.heappush(heap, (cost + c, nxt))
print(best)
~~~
The direct link to B costs 7. Going through C costs 5, so that's found first.
# Free money in exchange rates
::steps Products into sums
r_{12}\cdot r_{23}\cdot r_{31} &> 1 || A loop of trades that makes money
\ln r_{12} + \ln r_{23} + \ln r_{31} &> 0 || Logs
(-\ln r_{12}) + (-\ln r_{23}) + (-\ln r_{31}) &< 0 || So give each link the cost $-\ln r$ and look for a **negative loop**
Dijkstra can't handle negative costs. **Bellman-Ford** can: relax every link $n-1$ times, and if one more round still improves something, there's a negative loop.
~~~py Look for a money loop
from math import log
rate = {("GBP", "USD"): 1.30, ("USD", "EUR"): 0.90, ("EUR", "GBP"): 0.86,
        ("USD", "GBP"): 0.768, ("EUR", "USD"): 1.10, ("GBP", "EUR"): 1.16}
names = ["GBP", "USD", "EUR"]
d = {n: 0.0 for n in names}
for _ in range(len(names) - 1):
    for (a, b), r in rate.items():
        d[b] = min(d[b], d[a] - log(r))
print("loop exists:", any(d[a] - log(r) < d[b] - 1e-12 for (a, b), r in rate.items()))
print("GBP-USD-EUR-GBP turns 1 into", round(1.30 * 0.90 * 0.86, 4))
~~~
%% near(1.3*.9*.86,1.0062)

# What must come first
Tasks with prerequisites: repeatedly do any task with nothing left before it. If you run out of such tasks early, there's a loop and the plan is impossible.
? 6 nodes, every pair linked once. How many links? || = 15 || $\binom62$.
::table
Question | Method | Cost
fewest steps | breadth first | nodes + links
cheapest, costs not negative | Dijkstra | links $\times \log$ nodes
costs may be negative | Bellman-Ford | nodes $\times$ links
order with prerequisites | topological sort | nodes + links
::trap
Forgetting to mark visited places. On anything with a loop your program never ends.
::fill Your turn
? In the traced example, the cheapest cost from A to D? = 6 || A, C, B, D: $2 + 3 + 1$.
? Rates 2, 0.5 and 1.02 round a loop. Profit on £100? = 2 || $100 \times 1.02 - 100$.
? Rounds Bellman-Ford needs for 8 nodes? = 7 || $n - 1$.

@@ heaps
goal: Keep the best few of a stream ;; Track a running median ;; Use a stack for "next bigger" questions
# A pile with the smallest on top
::graph heap | Push and pop. Each move swaps along one path from top to bottom, so it costs $\log_2 n$, not $n$.
::steps
\text{height of } n \text{ items} &= \lfloor\log_2 n\rfloor || Each level holds twice as many
n = 10^6: \quad &\text{at most } 19 \text{ swaps} || Against a million for a plain list
%% int(math.log2(1e6))==19

::table
Task | Sorted list | Heap
smallest | $O(1)$ | $O(1)$
add one | $O(n)$, others must shift | $O(\log n)$
remove the smallest | $O(1)$ from the end | $O(\log n)$
find any item | $O(\log n)$ | $O(n)$: only the top is known
# The largest k of a stream
~~~trace Keep the 3 largest, with a heap of 3
import heapq
top = []
for x in [5, 1, 9, 3, 7, 8]:
    heapq.heappush(top, x)
    if len(top) > 3:
        heapq.heappop(top)
print(sorted(top, reverse=True))
~~~
::predict To keep the 100 **largest** losses, which heap? || Largest on top ;; *Smallest on top ;; Either || The top is the one to throw out when something bigger arrives. Its top is also the 100th largest: your VaR, updated live.
# A running median
Two heaps back to back. Lower half with its biggest on top, upper half with its smallest on top. The middle is always at the two tops.
~~~trace Median of a stream
import heapq
low, high, out = [], [], []   # low holds negatives
for x in [5, 2, 9, 4]:
    heapq.heappush(low, -x)
    heapq.heappush(high, -heapq.heappop(low))
    if len(high) > len(low):
        heapq.heappush(low, -heapq.heappop(high))
    out.append(-low[0] if len(low) > len(high) else (high[0] - low[0]) / 2)
print(out)
~~~
# A stack of things still waiting
~~~trace Days until a higher price
prices = [7, 5, 6, 8]
wait = [0] * 4
stack = []
for day, p in enumerate(prices):
    while stack and prices[stack[-1]] < p:
        old = stack.pop()
        wait[old] = day - old
    stack.append(day)
print(wait)
~~~
The stack holds days whose question isn't answered yet. Prices on it always fall from bottom to top. Each day goes in once and comes out at most once: $O(n)$.
# Next event first
Simulators and schedulers keep a heap of (time, event). Pop the earliest, handle it, push what it causes. That's how a market simulator runs.
? A heap of 1,000 items. The most swaps for one pop? || = 9 || $\lfloor\log_2 1000\rfloor$.
::trap
Python has only a smallest-first heap. For largest-first, store negatives and remember to flip them back.
::fill Your turn
? In a heap stored as a list from 0, the parent of place 11? = 5 || $(11-1)/2$.
? The median of 5, 2, 9, 4? = 4.5 || Halfway between 4 and 5.
? Prices 3, 1, 2, 4. How many days does the first wait for a higher price? = 3 || Day 3.

@@ cpp
goal: Read a small C++ program with confidence ;; Say what's on the stack and what's on the heap ;; Pass things the right way
# What's different from Python
You say the type of everything, and a **compiler** turns the whole file into machine code before it runs. Mistakes show up early, and it runs 10 to 100 times faster.
~~~cpp A whole program
#include <iostream>
#include <vector>

double average(const std::vector<double>& xs) {   // look, don't copy
    double total = 0.0;
    for (double x : xs) total += x;
    return xs.empty() ? 0.0 : total / xs.size();
}

int main() {
    std::vector<double> prices{100.0, 102.5, 99.5};
    prices.push_back(103.0);
    std::cout << average(prices) << "\n";
    std::cout << 7 / 2 << " " << 7 / 2.0 << "\n";  // whole numbers divide down
}
~~~
# Copy, look, change
~~~cpp Three ways to hand something over
#include <iostream>

void by_value(int x)      { x += 1; }        // works on a copy
void by_reference(int& x) { x += 1; }        // works on yours
int  by_const(const int& x) { return x + 1; } // may look, can't touch

int main() {
    int a = 10;
    by_value(a);      std::cout << a << "\n";
    by_reference(a);  std::cout << a << "\n";
    std::cout << by_const(a) << " " << a << "\n";
}
~~~
::predict A function takes ~std::vector<double> v~ (no ~&~) and you pass a million prices. What happens? || Nothing special ;; *All 8 MB are copied first ;; It doesn't compile || Without ~&~ you get a full copy. Default to ~const T&~ for anything bigger than a couple of numbers.
# Where things live
::table
 | Stack | Heap
Who frees it | automatic, at the closing brace | someone must
Speed | almost free | slower: find a block, track it
Size | small, a few MB | as much as you have
Used for | local variables | big things, or things that outlive the function
~~~cpp Destructors run at the closing brace
#include <iostream>
#include <memory>

struct Guard {
    const char* name;
    Guard(const char* n) : name(n) { std::cout << "open " << name << "\n"; }
    ~Guard() { std::cout << "close " << name << "\n"; }
};

int main() {
    Guard file("file");
    {
        auto lock = std::make_unique<Guard>("lock");  // on the heap, owned here
    }                                                 // lock closes now
    std::cout << "still working\n";
}                                                     // file closes now
~~~
That's **RAII**: tie a resource to an object, and it can't be forgotten, even if an error is thrown. It's the most asked C++ idea.
# One interface, many kinds
~~~cpp Virtual functions
#include <algorithm>
#include <iostream>
#include <memory>
#include <vector>

struct Option {
    virtual double payoff(double s) const = 0;   // must be filled in
    virtual ~Option() = default;                 // so the right one is destroyed
};
struct Call : Option {
    double k;  Call(double k) : k(k) {}
    double payoff(double s) const override { return std::max(s - k, 0.0); }
};
struct Put : Option {
    double k;  Put(double k) : k(k) {}
    double payoff(double s) const override { return std::max(k - s, 0.0); }
};

int main() {
    std::vector<std::unique_ptr<Option>> book;
    book.push_back(std::make_unique<Call>(100));
    book.push_back(std::make_unique<Put>(110));
    double total = 0;
    for (const auto& o : book) total += o->payoff(105);
    std::cout << total << "\n";
}
~~~
? What does ~int x = 9 / 4;~ store? || = 2 || Whole-number division drops the rest.
::trap
Leaving out the virtual destructor. Deleting a ~Call~ through an ~Option~ pointer then skips part of the clean-up.
::fill Your turn
? A vector of 1,000 doubles. Bytes of data? = 8000 || 8 each.
? ~by_reference~ is called 3 times on ~a = 4~. Final ~a~? = 7 || Each adds 1.
? A put struck at 50 when the share is 42. Its payoff? = 8 || $50 - 42$.

@@ cpp2
goal: Say who owns every object ;; Choose the right smart pointer ;; Explain a move without hand-waving
# The question behind every crash
Who deletes it? If nobody does, memory leaks. If two do, it crashes. If it happens too early, you read rubbish.
::table
Tool | Owners | Use it
a plain value | the block it's in | first choice
~unique_ptr~ | exactly one | heap object with one owner
~shared_ptr~ | many, counted | truly shared lifetime, rarely
~weak_ptr~ | none, just watches | break circles between shared ones
raw pointer or ~&~ | none | look at something somebody else owns
~~~cpp Counting owners
#include <iostream>
#include <memory>

int main() {
    auto a = std::make_shared<int>(42);
    std::cout << a.use_count() << "\n";
    {
        auto b = a;                              // copies the pointer, not the 42
        std::cout << a.use_count() << "\n";
    }
    std::cout << a.use_count() << "\n";

    std::unique_ptr<int> p = std::make_unique<int>(7);
    // auto q = p;                               // won't compile: only one owner
    auto q = std::move(p);                       // hand it over
    std::cout << *q << " " << (p == nullptr) << "\n";
}
~~~
# Copy or move
A vector is a small handle (address, size, capacity) pointing to a block. **Copying** builds a second block. **Moving** passes the handle across and empties the old one.
~~~cpp Count them
#include <iostream>
#include <utility>
#include <vector>

struct Book {
    std::vector<double> px;
    Book(int n) : px(n) {}
    Book(const Book& o) : px(o.px) { std::cout << "copy " << px.size() << "\n"; }
    Book(Book&& o) noexcept : px(std::move(o.px)) { std::cout << "move\n"; }
};

int main() {
    Book a(1'000'000);
    Book b = a;                  // 8 MB copied
    Book c = std::move(a);       // three small numbers copied
    std::cout << a.px.size() << " " << c.px.size() << "\n";
}
~~~
~std::move~ doesn't move anything. It's a label: "I'm finished with this, you may take its insides."
::predict What may you do with ~a~ after ~std::move(a)~? || Read its old values ;; *Destroy it or give it a new value ;; Nothing at all || It's valid but its contents are unspecified. Give it something new, or let it go.
# The rule of zero, and of five
If your class only holds vectors, strings and smart pointers, write **none** of the special functions: they already do the right thing. If you manage a raw resource, you need all five: destructor, copy constructor, copy assignment, move constructor, move assignment.
# Growing vectors
::graph grow | Capacity doubles. Each red dot moves everything to a new block, and any pointer or reference into the old one is now dead.
::steps Why a push is cheap on average
\text{moves for } n = 2^k \text{ pushes} &= 1 + 2 + 4 + \dots + 2^{k-1} || One full move at each doubling
&= 2^k - 1 < n || Less than one move per push
If you know the size, call ~reserve(n)~. No moves at all.
~~~cpp A dangling reference, avoided
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{1, 2, 3};
    int first = v[0];                       // a copy: safe
    // int& risky = v[0];                   // would dangle after a big push
    const auto* before = v.data();
    v.push_back(4);
    std::cout << first << ", block moved: " << (before != v.data()) << "\n";
    v.reserve(100);
    before = v.data();
    for (int i = 0; i < 90; ++i) v.push_back(i);
    std::cout << "after reserve, block moved: " << (before != v.data()) << "\n";
}
~~~
? A vector doubles its capacity from 1. After 100 pushes, what's the capacity? || = 128 || The first power of 2 at or above 100.
::trap
Two objects holding ~shared_ptr~s to each other. The counts never reach zero. Make one of them a ~weak_ptr~.
::fill Your turn
? Three copies are made of one ~shared_ptr~. The count? = 4 || The original and three.
? 1,000,000 doubles copied. Megabytes? = 8 || 8 bytes each.
? How many special functions does the "rule of five" name? = 5 || Destructor, two copies, two moves.

@@ cpp3
goal: Write one function for many types ;; Use the standard library in place of loops ;; Make a program fast for the right reason
# Templates
~~~cpp Written once, compiled for each type
#include <iostream>
#include <vector>

template <typename T>
T largest(const std::vector<T>& v) {
    T best = v.at(0);
    for (const T& x : v) if (best < x) best = x;
    return best;
}

int main() {
    std::cout << largest(std::vector<int>{3, 9, 4}) << "\n";
    std::cout << largest(std::vector<double>{0.5, 0.25}) << "\n";
}
~~~
The compiler writes a separate version for ~int~ and for ~double~. No cost when it runs, unlike a virtual call, which is looked up each time.
# Let the library do it
~~~cpp Sort, median, sum, count
#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<double> pnl{3, -8, 5, -1, -12, 7, 2, -4, 6, 1};
    double limit = -3;
    auto bad = std::count_if(pnl.begin(), pnl.end(),
                             [limit](double x) { return x < limit; });
    std::nth_element(pnl.begin(), pnl.begin() + 1, pnl.end());   // 2nd worst, O(n)
    std::cout << "beyond limit " << bad << ", second worst " << pnl[1] << "\n";
    std::cout << "sum " << std::accumulate(pnl.begin(), pnl.end(), 0.0) << "\n";
}
~~~
~[limit]~ is the **capture**: what the little function takes with it. ~[&]~ takes everything by reference, which is dangerous if it outlives the block.
::predict ~std::accumulate(v.begin(), v.end(), 0)~ with v = {0.9, 0.9, 0.9}. The answer? || 2.7 ;; *0 ;; 3 || The starting ~0~ is an ~int~, so the running total is an ~int~ and each addition is cut to a whole number. Write ~0.0~.
# Memory is the slow part
::table Rough times (they vary by machine)
Action | Time | If 1 ns were 1 second
add two numbers | 0.3 ns | a blink
first-level cache | 1 ns | 1 second
main memory | 100 ns | nearly 2 minutes
read from an SSD | 100,000 ns | a day
message across the Atlantic and back | 60,000,000 ns | nearly 2 years
%% near(6e7/86400/365,1.9,.05)
::graph cache | The same 64 numbers in two orders. Along the rows, 1 in 4 is a slow fetch. Down the columns, every one is.
~~~cpp Same sums, different order
#include <chrono>
#include <iostream>
#include <vector>

int main() {
    const int n = 4000;
    std::vector<float> a(n * n, 1.0f);
    auto time = [&](bool rows) {
        auto t0 = std::chrono::steady_clock::now();
        double s = 0;
        for (int i = 0; i < n; ++i)
            for (int j = 0; j < n; ++j) s += rows ? a[i * n + j] : a[j * n + i];
        std::chrono::duration<double> d = std::chrono::steady_clock::now() - t0;
        return s > 0 ? d.count() : 0.0;
    };
    double fast = time(true), slow = time(false);
    std::cout << "columns slower: "
              << (slow > 1.5 * fast ? "yes, clearly" : "a little") << "\n";
}
~~~
# The order to work in
**1.** Measure, with a profiler. **2.** Fix the algorithm: $O(n^2)$ to $O(n\log n)$ beats any trick. **3.** Fix memory: fewer allocations, neighbours together. **4.** Only then the clever parts.
? A cache line holds 64 bytes. How many 4-byte floats arrive in one fetch? || = 16 || $64/4$.
::trap
Timing a debug build. Compile with ~-O2~ before you say anything about speed.
::fill Your turn
? Reading 1,600 floats in order. Fetches, with 16 to a line? = 100 || $1600/16$.
? 10 values: comparisons to find the largest? = 9 || One fewer than the count.
? Main memory 100 ns, cache 1 ns, and 5% of reads miss. Average, to 2 decimals? = 5.95 ~0.01 || $0.95 + 5$.

@@ concurrency
goal: Show how two correct threads give a wrong answer ;; Choose between a lock, an atomic and no sharing ;; Predict the speed-up before you write it
# One line, three steps
~counter++~ is really read, add, write. Between any two of them the other thread can cut in.
::graph race | Step through each order. The code is identical. Only the timing changes, and the answer with it.
::predict Your program gives the right total 999 times in 1,000 runs. Is it fine? || Yes, near enough ;; *No, it has a race ;; Only if it's fast || Timing bugs hide while you test and appear on the busiest day. A race is wrong even when it happens to work.
# Three cures
~~~cpp Atomic, lock, or don't share
#include <atomic>
#include <iostream>
#include <mutex>
#include <thread>
#include <vector>

int main() {
    const int T = 4, N = 50'000;
    std::atomic<long> a{0};
    long locked = 0;
    std::mutex m;
    std::vector<long> own(T * 8, 0);             // spaced out, one slot each

    std::vector<std::thread> ts;
    for (int t = 0; t < T; ++t)
        ts.emplace_back([&, t] {
            for (int i = 0; i < N; ++i) {
                a++;                                          // one indivisible step
                { std::lock_guard<std::mutex> g(m); locked++; } // one at a time
                own[t * 8]++;                                 // nobody else's
            }
        });
    for (auto& t : ts) t.join();
    long total = 0;
    for (int t = 0; t < T; ++t) total += own[t * 8];
    std::cout << a << " " << locked << " " << total << "\n";
}
~~~
::table
Cure | Good for | Cost
atomic | one counter or flag | small, but cores still fight over it
lock | several things that must change together | waiting
no sharing | adding up, simulation | none, combine at the end

The third is best. Give each thread its own data and its own random numbers, and add up once.
# Deadlock
Thread 1 holds lock A and wants B. Thread 2 holds B and wants A. Both wait for ever.
::steps Four things must all be true
\text{only one can hold it} &\ \land\ \text{hold one while waiting} || Two of them
\text{can't be taken away} &\ \land\ \text{waiting in a circle} || The other two
\text{break any one} &\Rightarrow \text{no deadlock} || Easiest: everyone takes locks in the same order, so there's no circle

# How much faster?
::graph amdahl | Slide the share that can be split. The part that can't sets a ceiling.
::steps Amdahl's law
T_n &= (1-p) + \dfrac pn || The fixed part, plus the split part. One core takes 1
\text{speed-up} &= \dfrac{1}{(1-p)+p/n} \to \dfrac{1}{1-p} || As $n \to \infty$
::ex A Monte Carlo job || It takes 60 seconds: 3 to load data and 57 to simulate. How long on 19 cores?
$3 + 57/19 = 6$ seconds, so 10 times faster. Even with a thousand cores it can't beat 3 seconds.
# In Python
Standard Python lets one thread run Python code at a time, so threads help with **waiting** (files, networks), not with sums. For sums use several processes, or NumPy, which does its loops outside Python. Newer versions offer a build without this limit, but it isn't the default everywhere yet.
? 75% of a job can be split. The best possible speed-up? || = 4 || $1/0.25$.
::trap
Using the same random seed in every thread. You'd run the same simulation four times and think you had four times the data.
::fill Your turn
? 2 threads each do 3 steps, in order within each. How many interleavings? = 20 || $\binom63$.
? Speed-up on 2 cores if half can be split, to 2 decimals? = 1.33 ~0.01 || $1/0.75$.
? 10 seconds fixed, 80 seconds split over 8 cores. Total seconds? = 20 || $10 + 10$.

@@ sysdesign
goal: Lead a design round from questions to numbers to boxes ;; Say what happens when each part fails ;; Know why averages hide the pain
# Four stages, forty minutes
::table
Stage | Minutes | What you do
Ask | 5 | users, volume, speed, what if it's wrong, what if it stops
Size | 5 | messages, bytes, storage
Draw | 15 | boxes and arrows, the simplest thing that works
Break | 15 | what fails, what's slow, what grows
# Size it out loud
::ex Store every quote || 500 shares, 400 quotes a second each, 8.5 hours, 40 bytes a quote. How much a day?
::steps
500 \times 400 &= 200{,}000 \text{ messages a second} || On average. Allow 10 times that at the open
\times\, 40 \text{ bytes} &= 8 \text{ MB/s} || Easy for one machine
\times\, 30{,}600 \text{ s} &= 245 \text{ GB a day} || $8.5 \times 3600$ seconds
\times\, 250 &= 61 \text{ TB a year} || Compress about 10 times, and move old data somewhere cheap
%% near(500*400*40*8.5*3600/1e9,244.8) and near(244.8*250/1000,61.2)

# Busy is worse than you think
::graph queue | At 50% busy, waits are twice the bare time. At 95%, twenty times. The red curve is what your unluckiest customers see.
::steps Why it explodes
\text{average time in system} &= \dfrac{s}{1-\rho} || $s$ is the time for one job and $\rho$ how busy (random arrivals and sizes)
\rho = 0.5 &\to 2s, \quad \rho = 0.9 \to 10s, \quad \rho = 0.99 \to 100s || Same machine, same job
::predict Average delay is 2 ms and 1 in 100 orders takes 300 ms. The trading desk complains. Why? || They're unreasonable ;; *The slow ones come when the market is busiest ;; The average is wrong || Load, and so delay, peaks when prices move most. That's exactly when orders matter. Always quote the 99th percentile.
# A small trading system
::table From left to right
Box | Job | If it dies
Market data in | turn exchange messages into prices | stop quoting: old prices lose money
Strategy | decide | cancel all orders
Risk check | size, price and position limits, **before** sending | send nothing
Order gateway | talk to the exchange | ask the exchange to cancel on disconnect
Log | write every event in order | stop trading: you can't rebuild

Everything reads from one ordered log of events. So after a crash you replay it, and in research you replay it too, through the **same** code.
::ex Knight Capital, 2012 || New code went to seven of eight servers. The eighth ran old code that sent orders without end. The loss was around 440 million dollars in 45 minutes. What would have stopped it?
A limit on orders per second. A position limit outside the strategy. Rolling out to one server and watching. And one person with a button that stops everything. None of these is clever.
# Trade-offs to say aloud
::table
Choice | You gain | You give up
memory, not disk | speed | data on a crash
two copies | survival | cost, and copies that can disagree
sending twice if unsure | nothing is lost | must cope with repeats
one big machine | simple | a ceiling
? 1 million messages a second at 100 bytes. MB each second? || = 100 || $10^8$ bytes.
::say
"Let me check the size first. That's 8 MB a second, so one machine is enough. I'd start there, and only split it if you tell me it's ten times bigger."
::trap
Starting with names of products. Start with the numbers. Most systems are smaller than you'd guess.
::fill Your turn
? A server handles one message in 4 µs. The most it can do each second? = 250000 || $10^6/4$.
? 80% busy with 2 ms jobs. Average time in the system in ms? = 10 || $2/0.2$.
? Two servers, each down 1% of the time, independently. Percent of time both are down? = 0.01 || $0.01^2 = 0.0001$.

@@ ml
goal: Say why perfect training scores are a warning ;; Split data so the test means something ;; Choose a model you can defend
# Fitting isn't learning
::graph overfit | Raise the degree from 1 to 9. The curve hits every point it's seen, and gets worse everywhere else. Then look at the errors.
::steps Where the error comes from
E\big[(y - \hat f(x))^2\big] &= \text{Bias}^2 + \text{Var}(\hat f) + \sigma^2 || Too simple, too jumpy, and noise nobody can remove
\text{more flexible} &\Rightarrow \text{bias} \downarrow,\ \text{variance} \uparrow || So there's a best middle
::predict Training error 2%, test error 25%. What do you do first? || Add more layers ;; *Simplify, or get more data ;; Train for longer || The gap is variance. A more flexible model widens it.
# Three piles of data
::table
Pile | Used for | How often
Training, 60% | fitting | as much as you like
Validation, 20% | choosing between models and settings | many times, carefully
Test, 20% | the final honest number | **once**
~~~py The leak that fools everyone
import numpy as np
rng = np.random.default_rng(1)
n, k = 100, 5000
X, y = rng.normal(size=(n, k)), rng.integers(0, 2, n) * 2 - 1    # nothing to learn

def score(pick):
    train, test = slice(0, 50), slice(50, 100)
    c = X[pick].T @ y[pick]                        # which inputs "work"?
    best = np.argsort(-abs(c))[:20]
    w = X[train][:, best].T @ y[train]
    return np.mean(np.sign(X[test][:, best] @ w) == y[test])

print(f"inputs chosen using all the data: {score(slice(0, 100)):.0%} right")
print(f"inputs chosen on training only:   {score(slice(0, 50)):.0%} right")
~~~
The data is pure noise, so 50% is the truth. Choosing inputs before splitting let the test set help. **Everything** learned from data goes inside the split: choosing, scaling, filling blanks.
# Time makes it harder
Train on the past, test on the future, and never shuffle. If your target is "return over the next 5 days", leave a 5-day gap, or the last training targets overlap the test.
# Which model?
::table
 | Linear or logistic | Boosted trees | Neural network
Table of 50 columns | strong baseline | usually best | rarely worth it
Text, images, sound | no | no | yes
Explain one decision | easy | with effort | hard
Little data | good | careful | no
::say
"I'd start with a logistic regression as a baseline. If boosting beats it by enough to matter in money, I'd use that, and I'd explain it to the committee with the baseline beside it."
? 1,000 rows split 60/20/20. How many are in the test pile? || = 200 || 20%.
::trap
Checking the test score, changing something, and checking again. After ten rounds, it's a validation set and you have no test.
::fill Your turn
? Bias 2, variance 5, noise variance 1. Expected squared error? = 10 || $4 + 5 + 1$.
? 5-fold on 500 rows. Rows trained on each time? = 400 || Four fifths.
? A target looks 10 days ahead. The smallest safe gap, in days? = 10 || So no target overlaps.

@@ trees
goal: Choose a split by hand ;; Show why a forest beats a tree ;; Explain boosting as fixing mistakes
# One question at a time
::graph split | Find the best cut. Try debt first, then years in the job. The tree does exactly this for every column and every cut, and keeps the best.
::steps Judge a split: 10 loans, 4 defaults
\text{before: } 2(0.4)(0.6) &= 0.48 || Gini impurity. Zero means pure
\text{left: 6 loans, 0 defaults} &\to 0 || Pure
\text{right: 4 loans, 4 defaults} &\to 0 || Pure too
\text{gain} &= 0.48 - 0 = 0.48 || Perfect. Real ones are smaller
::steps A more ordinary one: left 5 loans with 1 default, right 5 with 3
\text{left} &= 2(0.2)(0.8) = 0.32 || One in five
\text{right} &= 2(0.6)(0.4) = 0.48 || Three in five
\text{after} &= \tfrac{5}{10}(0.32) + \tfrac5{10}(0.48) = 0.40 || Weighted by size
\text{gain} &= 0.48 - 0.40 = 0.08 || Compare this across all possible cuts
%% near(.5*.32+.5*.48,.4)

Gini impurity has a plain meaning: draw two loans at random (with replacement) and it's the chance that they differ.
::predict You replace income by its logarithm. How does a tree's answer change? || It improves ;; *It doesn't ;; It gets worse || A cut at £30k becomes a cut at ln 30,000, dividing the same people. Only the order matters. That's why trees need no scaling and shrug off outliers.
# Many trees
A deep tree is right on average but jumpy: change a few rows and it looks different. Averaging calms it, if the trees **disagree**.
::steps Variance of an average of $n$ trees with correlation $\rho$
\text{Var}\Big(\tfrac1n\sum T_i\Big) &= \tfrac{1}{n^2}\left[n\sigma^2 + n(n-1)\rho\sigma^2\right] || Variances plus pairs of covariances
&= \rho\sigma^2 + \dfrac{(1-\rho)\sigma^2}{n} || The second part vanishes. The first doesn't
So a **random forest** makes trees differ: each sees a random resample of rows, and each split may use only a random few columns.
# Boosting: fix the last mistake
~~~py Boosting from scratch, with one-cut trees
import numpy as np
rng = np.random.default_rng(0)
x = np.sort(rng.uniform(0, 10, 200))
y = np.sin(x) + rng.normal(0, 0.2, 200)

def stump(x, r):
    best = min(((((r[x <= c] - r[x <= c].mean()) ** 2).sum()
                 + ((r[x > c] - r[x > c].mean()) ** 2).sum()), c) for c in x[5:-5])[1]
    lo, hi = r[x <= best].mean(), r[x > best].mean()
    return lambda q: np.where(q <= best, lo, hi)

fit = np.zeros(200)
for k in range(1, 101):
    fit += 0.3 * stump(x, y - fit)(x)          # learn what's still wrong
    if k in (1, 5, 20, 100):
        print(f"{k:3d} stumps: typical error {np.sqrt(np.mean((y - fit) ** 2)):.3f}")
~~~
Each tree is feeble. Together they trace a sine wave. The 0.3 is the **learning rate**: smaller steps need more trees and usually end up better.
::table
 | Forest | Boosting
Trees | deep, independent | shallow, in sequence
Mainly reduces | variance | bias
More trees | never hurts | can overfit, so stop early
Tuning | almost none | matters
? 8 loans, 2 defaults. The Gini impurity $2p(1-p)$? || = 0.375 || $2 \times 0.25 \times 0.75$.
::trap
"Important feature" doesn't mean "cause". Trees also favour columns with many different values. Shuffle a column in the **test** data and see how much the score drops.
::fill Your turn
? Trees with variance 4 and correlation 0.25, endlessly many. The variance? = 1 || $0.25 \times 4$.
? The same, with 3 trees? = 2 || $1 + 0.75 \times 4/3$.
? A leaf holds 20 loans, 3 of them defaults. Its prediction, as a decimal? = 0.15 || The share.

@@ nnets
goal: Follow a number through a network by hand ;; Do one step of backpropagation ;; Say when not to use one
# Bends, added up
One unit takes a weighted sum, then bends it: ~max(0, z)~. Add enough bends and you can draw any curve.
::graph relu | Each unit adds one hinge. Slide the first weight and see the whole curve tilt from that point on.
::steps Forward, by hand: $x = 2$, two hidden units
z_1 &= 1.5(2) - 1 = 2, \quad a_1 = \max(0, 2) = 2 || Weight 1.5, bias −1
z_2 &= -1(2) + 0.5 = -1.5, \quad a_2 = 0 || Switched off
\hat y &= 0.8\,a_1 + 2\,a_2 + 0.1 = 1.7 || The output layer
::predict Take out every ~max(0, ·)~. What can a 50-layer network now draw? || Anything ;; *Only straight lines ;; Only parabolas || A line of a line of a line is a line. The bend is the whole point.
# Learning: the chain rule, backwards
::steps The same network, target $y = 1$, loss $L = (\hat y - y)^2$
\dfrac{\partial L}{\partial \hat y} &= 2(1.7 - 1) = 1.4 || Start at the end
\dfrac{\partial L}{\partial a_1} &= 1.4 \times 0.8 = 1.12 || Through the output weight
\dfrac{\partial L}{\partial z_1} &= 1.12 \times 1 = 1.12 || ReLU's slope is 1 when it's on, 0 when it's off
\dfrac{\partial L}{\partial w_1} &= 1.12 \times x = 2.24 || $z_1 = w_1x + b$, so times $x$
w_1 &\leftarrow 1.5 - 0.05 \times 2.24 = 1.388 || One step downhill, learning rate 0.05
~~~py Check it by bumping
def loss(w1):
    a1, a2 = max(0, w1 * 2 - 1), max(0, -1 * 2 + 0.5)
    return (0.8 * a1 + 2 * a2 + 0.1 - 1) ** 2

h = 1e-6
print("bumped slope:", round((loss(1.5 + h) - loss(1.5 - h)) / (2 * h), 4))
print("loss before", round(loss(1.5), 4), "after one step", round(loss(1.388), 4))
~~~
One backward pass gives **every** slope for about the cost of one forward pass. Bumping would need one pass for each weight. In pricing the same idea, called adjoint differentiation, gives all the Greeks at once.
# Counting
::steps Layers 10, 32, 16, 1
10\times32 + 32 &= 352 || Weights plus biases
32\times16 + 16 &= 528 || Next
16\times1 + 1 &= 17 || Last
\text{total} &= 897 || If you have 900 rows, that's one parameter each. Don't
%% 10*32+32+32*16+16+17==897

# Keep it honest
::table
Tool | What it does
early stopping | stop when validation error turns up
dropout | switch off random units while training
weight decay | ridge, by another name
more data | the best of all
::ex When not to || 5,000 loans, 20 columns, and the regulator wants a reason for each refusal. Neural network?
No. Too little data, a table rather than text or images, and reasons are required. Logistic regression or boosted trees. Save networks for reading documents, or for replacing a slow pricer with a fast copy.
? 4 inputs into 5 units, with biases. How many parameters? || = 25 || $20 + 5$.
::trap
Forgetting to scale the inputs. If one column is in millions and another in decimals, learning crawls.
::fill Your turn
? $\max(0, 3 \times 2 - 7)$? = 0 || $-1$, so switched off.
? $\hat y = 5$, $y = 3$. $\partial L/\partial\hat y$ for squared loss? = 4 || $2 \times 2$.
? Layers 3, 4, 2 with biases. Parameters? = 26 || $16 + 10$.

@@ optimise
goal: Set a step size and predict what happens ;; Tell one valley from many ;; Handle rules, including "at most"
# Walk downhill
::graph gd | Raise the learning rate past 0.5, then past 1. Then switch to two valleys and move the start.
::steps What the step size does on $f(x) = x^2$
x_{k+1} &= x_k - \eta \cdot 2x_k = (1-2\eta)x_k || One step multiplies by a constant
|1 - 2\eta| < 1 &\iff 0 < \eta < 1 || It settles only then
\eta = 0.5 &\to 0 \text{ in one step} || Perfect, for this curve only
::predict With $\eta = 0.9$ on $x^2$, the path is... || smooth ;; *zigzag, but it settles ;; explosive || It multiplies by $-0.8$: from side to side, shrinking.
# Long thin valleys
::steps $f = x^2 + 100y^2$
x &\to (1-2\eta)x, \quad y \to (1 - 200\eta)y || Each direction separately
\text{need } \eta &< 0.01 || Or $y$ explodes
x &\to 0.98x \text{ at best} || So $x$ crawls: 34 steps to halve
The ratio, 100, is the **condition number**. Scaling the inputs brings it near 1. Newton's method uses curvature and doesn't care.
%% near(log(.5)/log(.98),34.3,.1)

# One valley or many?
$f$ is **convex** if the line between any two points on it lies on or above it. Then any bottom is the bottom.
::table
Convex: relax | Not convex: try several starts
least squares, ridge, lasso | neural networks
logistic regression | fitting a volatility surface
smallest-variance portfolio | anything with "choose exactly 10 shares"
# Rules: equal to, and at most
::steps Smallest risk with a target return
\min\ \tfrac12 w^\top\Sigma w \quad &\text{subject to } w^\top\mu = m || Fix the return
\mathcal L &= \tfrac12 w^\top\Sigma w - \lambda(w^\top\mu - m) || Lagrangian
\Sigma w &= \lambda\mu \;\Rightarrow\; w = \lambda\Sigma^{-1}\mu || Slope zero. Then set $\lambda$ from the target
For "at most" rules there are two cases. Either the rule **bites** (treat it as equality) or it doesn't ($\lambda = 0$, ignore it). In symbols, $\lambda \times \text{slack} = 0$.
::ex Does the rule bite? || Maximise $10x - x^2$ with $x \le 3$. Then with $x \le 8$.
Free, the best is $x = 5$. With $x \le 3$ the rule bites: $x = 3$, and $\lambda = 10 - 6 = 4$, so loosening the limit by a little is worth 4 for each unit. With $x \le 8$ it doesn't: $x = 5$, $\lambda = 0$.
That $\lambda$ is what a risk limit costs, in profit. Desks argue about exactly this number.
~~~py A solver, a rule and a bound
import numpy as np
from scipy.optimize import minimize
S = np.array([[.04, .01, .00], [.01, .09, .02], [.00, .02, .16]])
mu = np.array([.05, .08, .11])
rules = [{"type": "eq", "fun": lambda w: w.sum() - 1},
         {"type": "eq", "fun": lambda w: w @ mu - .08}]
r = minimize(lambda w: w @ S @ w, [1/3] * 3, bounds=[(0, 1)] * 3, constraints=rules)
print("weights", r.x.round(3), " volatility", round(r.fun ** .5, 4))
~~~
? Minimise $x^2 + 3y^2$ with $x + y = 8$. What is $x$? || = 6 || $2x = 6y$, so $x = 3y$.
::trap
Reporting "the optimiser says" with weights like 340% and −290%. It found noise in your inputs. Add bounds, or shrink the inputs.
::fill Your turn
? $f = x^2$, start 10, $\eta = 0.25$. After 2 steps? = 2.5 || Halve twice.
? Maximise $6x - x^2$ with $x \le 10$. The multiplier $\lambda$? = 0 || The best, 3, is inside the limit.
? Biggest $x \cdot y$ with $x + y = 12$? = 36 || $6 \times 6$.
`);
