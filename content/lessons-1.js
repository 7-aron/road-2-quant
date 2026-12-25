/* Stage 1 (foundations) and stage 2 (probability). Format is documented in js/core.js, parseLessons(). */
addLessons(String.raw`
# numbers | mental | 1 | Number sense and fast arithmetic | 12 | all
why: Trading firms screen on speed. Risk teams just expect you to notice when a number is wrong. Both come from the same handful of habits.
[table Percent,Fraction,Decimal;50%,1/2,0.5;25%,1/4,0.25;20%,1/5,0.2;12.5%,1/8,0.125;33.3%,1/3,0.333;16.7%,1/6,0.167]
**Learn these cold.** Percentages, fractions and decimals are the same number in three outfits.
>> Quick arithmetic is mostly translation. If I ask you for twelve and a half percent of sixty four, the slow way is to multiply. The fast way is to see that twelve and a half percent is one eighth, and an eighth of sixty four is eight. Learn this table until you don't have to think.
[]
**Break it, don't grind it.**
$47 \times 6 = 40\times 6 + 7\times 6 = 240 + 42 = 282$
$98 \times 7 = 100\times 7 - 2\times 7 = 686$
$35 \times 16 = 70 \times 8 = 140 \times 4 = 560$
>> For multiplication, split a number into friendly pieces. Forty seven times six is two hundred and forty plus forty two. If you are near a round number, overshoot and come back. And you can always double one side while halving the other: thirty five times sixteen is the same as seventy times eight.
[]
**Squares near a round number**
$(a+b)(a-b) = a^2 - b^2$
$53 \times 47 = 50^2 - 3^2 = 2491$
**Percentages swap**
$18\%\text{ of }50 = 50\%\text{ of }18 = 9$
>> Two tricks come up constantly. When two numbers sit either side of a round one, use the difference of two squares. Fifty three times forty seven is twenty five hundred minus nine. And percentages swap round: eighteen percent of fifty is the same as fifty percent of eighteen, which is nine.
[]
**Always sanity check the size**
$\sqrt{70}$ sits between $8$ and $9$, closer to $8$ (since $8.5^2 = 72.25$)
Up 10% then down 10%: $1.1 \times 0.9 = 0.99$, so you lost 1%.
>> Finally, estimate before you calculate. The square root of seventy has to be between eight and nine. And be careful with percentage moves, because they multiply, they don't add. Up ten percent then down ten percent leaves you one percent worse off. Interviewers love that one.
worked: What is $17.5\%$ of $240$? Split it: $10\%$ is $24$, $5\%$ is $12$, $2.5\%$ is $6$. Add them: $24 + 12 + 6 = 42$. Building percentages out of 10, 5 and 2.5 covers most of what you will be asked.
trap: Going for speed before accuracy. Most timed arithmetic tests are reported to deduct marks for wrong answers, so get to 95% accuracy first and let speed follow.
? What is $37.5\%$ of $64$? || = 24 || $37.5\% = 3/8$, and $64 / 8 \times 3 = 24$.
? A share rises 25% and then falls 20%. What is its overall percentage change? || = 0 || $1.25 \times 0.8 = 1$. It is back where it started.
? $64 \times 56 = ?$ || = 3584 || $60^2 - 4^2 = 3600 - 16 = 3584$.

# algebra | maths | 1 | Powers, logs and series | 14 | all
why: Compounding, log returns, option pricing and algorithm speed all rest on exponentials and logs. This is the algebra that keeps coming back.
[fn exp -2 2]
$e^{a}e^{b} = e^{a+b} \qquad (e^{a})^{b} = e^{ab}$
$e^x$ turns adding into multiplying.
>> The exponential function turns adding into multiplying. That is why it is everywhere in finance. Growth multiplies, but sums are much easier to work with, so we keep swapping between the two.
[fn log 0.1 4]
$\ln(ab) = \ln a + \ln b \qquad \ln(a^k) = k\ln a$
**Log return:** $r = \ln(P_1/P_0)$
Log returns add up over time.
>> The natural log is the reverse. It turns multiplying back into adding. If a price goes from one hundred to one hundred and ten to one hundred and twenty one, the simple returns multiply, but the log returns just add. For small moves the two are almost equal, because the log of one plus x is roughly x.
[]
**Rule of 72:** years to double is about $72 / \text{rate in \%}$
At 6% a year: about 12 years. Exact: $\ln 2/\ln 1.06 = 11.9$
>> Here is a useful consequence. To find how long money takes to double, divide seventy two by the percentage rate. At six percent, that is about twelve years, and the exact answer is eleven point nine.
[]
**Geometric series**, for $|r| < 1$
$1 + r + r^2 + \dots = \dfrac{1}{1-r}$
**Sum of the first $n$ numbers**
$1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$
>> Two sums to memorise. The geometric series adds up to one over one minus r, as long as r is smaller than one in size. The sum of the first n whole numbers is n times n plus one over two. The first one prices any stream of payments that goes on forever, and it solves a surprising number of dice games.
worked: A bond pays £5 a year for ever and the interest rate is 4%. Its value is $5/1.04 + 5/1.04^2 + \dots$. That is a geometric series with first term $5/1.04$ and ratio $1/1.04$, so the value is $\frac{5/1.04}{1 - 1/1.04} = \frac{5}{0.04} = 125$. Payment divided by rate.
trap: $\ln(a+b)$ is not $\ln a + \ln b$. Logs split products, never sums.
? What is $1 + \frac13 + \frac19 + \frac1{27} + \dots$? || = 1.5 || $1/(1 - 1/3) = 3/2$.
? A price goes 100, 120, 90. What is the total log return, to 3 decimal places? || = -0.105 ~0.001 || Only the ends matter: $\ln(90/100) = -0.105$.
? Roughly how many years does money take to double at 9% a year, by the rule of 72? || = 8 || $72/9 = 8$.

# calculus | maths | 1 | The calculus you actually need | 16 | all
why: Slopes tell you how a price reacts to a change. Areas tell you probabilities. Taylor series turn hard functions into easy ones. That is most of the calculus in quant interviews.
[fn sq -2 2]
**Derivative = slope right here**
$\dfrac{d}{dx}x^n = n x^{n-1} \qquad \dfrac{d}{dx}e^x = e^x \qquad \dfrac{d}{dx}\ln x = \dfrac1x$
>> A derivative is a slope. It answers one question: if I nudge x a tiny bit, how much does the output move? For x squared the slope is two x, so it is flat at zero and gets steeper as you move away. In markets, that nudge might be a share price, and the output an option's value.
[]
**Chain rule:** outside, times inside
$\dfrac{d}{dx} e^{-x^2/2} = -x\, e^{-x^2/2}$
**Product rule:** $(uv)' = u'v + uv'$
>> When a function sits inside another function, take the slope of the outside, then multiply by the slope of the inside. That example, e to the minus x squared over two, is the heart of the normal curve, so you will meet this exact derivative again.
[]
**Finding a best value:** set the slope to zero, then check it's a max or min
Maximise $x(10 - x)$: slope $10 - 2x = 0$, so $x = 5$
Second derivative $-2 < 0$: it's a maximum.
>> To find the best value of something, look for where the slope is zero. At the top of a hill the ground is flat. Then check the second derivative: negative means you are on a hilltop, positive means you are in a valley. This is how you find the best bet size and the best portfolio.
[normal 0 1 -1 1]
**Integral = area under the curve**
For a density $f$: $\;P(a < X < b) = \displaystyle\int_a^b f(x)\,dx$
>> An integral is an area. When the curve describes a random quantity, the area between two points is the probability of landing between them. Here the shaded area covers one standard deviation each side of the middle, and it's about sixty eight percent.
[]
**Taylor: replace a curve with a polynomial**
$f(x+h) \approx f(x) + f'(x)h + \tfrac12 f''(x)h^2$
$e^h \approx 1 + h + \tfrac12h^2 \qquad \ln(1+h) \approx h - \tfrac12h^2$
>> And Taylor's idea: close to a point, any smooth curve looks like a line, plus a small bend. The line is the first derivative and the bend is the second. Risk managers use exactly this, calling the slope delta and the bend gamma. If you remember one formula from this lesson, make it this one.
worked: Estimate $\sqrt{26}$ without a calculator. Use $f(x) = \sqrt x$ at $x = 25$ with $h = 1$. The slope is $\frac{1}{2\sqrt{25}} = 0.1$, so $\sqrt{26} \approx 5.1$. The true value is $5.0990$. The bend term, $-\frac{1}{8 \cdot 125} = -0.001$, fixes most of the gap.
trap: Forgetting to check end points when maximising. The best value on an interval can sit at the edge, where the slope isn't zero.
? What is the slope of $x^3 - 3x$ at $x = 2$? || = 9 || $3x^2 - 3 = 12 - 3 = 9$.
? You have 40 metres of fence for a rectangular pen. What is the largest area, in square metres? || = 100 || $x(20-x)$ is largest at $x = 10$, giving 100. A square wins.
? Use $\ln(1+h) \approx h - \frac12h^2$ to estimate $\ln(1.1)$. || = 0.095 ~0.0005 || $0.1 - 0.005 = 0.095$. The true value is $0.0953$.

# python1 | python | 1 | Python from zero | 18 | all
why: Python is the working language of quant risk and research. You don't need tricks. You need to turn a sentence into a few clear lines.
[]
~~~
price = 101.5        # a number
name = "Gilt 2034"   # text
is_open = True       # yes or no
print(price * 2)     # 203.0
~~~
>> A variable is a label stuck on a value. The value can be a number, some text, or true or false. Print shows you what's there. The hash sign starts a comment, which Python ignores and which future you will be grateful for.
[]
~~~
if price > 100:
    print("above par")
else:
    print("at or below par")
~~~
Indentation **is** the structure.
>> An if statement makes a decision. Notice the colon and the four spaces. In Python, the spaces are not decoration. They tell the computer which lines belong to the if. Get the spacing wrong and you get either an error or, worse, the wrong answer.
[]
~~~
total = 0
for p in [100, 102, 99]:
    total = total + p
print(total / 3)     # 100.333...
~~~
>> A loop repeats. Read it out loud: for each p in this list, add p to the total. After the loop the total is three hundred and one, and we divide by three for the average. Nearly every beginner exercise is a loop that carries a running value.
[]
~~~
def simple_return(p0, p1):
    return p1 / p0 - 1

print(simple_return(100, 105))   # about 0.05
~~~
**return** hands a value back. **print** only shows it.
>> A function packages up steps so you can reuse them. It takes inputs, does something, and returns an answer. The most common beginner mistake is to print inside the function rather than return. If you print, the rest of your program can't use the result.
[]
~~~
0.1 + 0.2 == 0.3          # False!
abs((0.1 + 0.2) - 0.3) < 1e-9   # True
~~~
Computers store decimals approximately.
>> One surprise. Computers store most decimals approximately, so nought point one plus nought point two is not exactly nought point three. Never test decimals with double equals. Check that the difference is tiny instead. This one catches people out in real risk systems.
worked: "Return the largest price in a list, without using max." Start with the first price as your best guess. Loop through, and whenever you see something bigger, replace the guess. Return it at the end. Three lines of logic: start, compare, return. Then ask what happens for an empty list. Asking that question is half of what interviewers are looking for.
trap: Only testing the easy case. Before you say "done", try an empty list, a list of one, and negative numbers.
? What does ~7 // 2~ give in Python? || 3.5 ;; *3 ;; 4 ;; 1 || ~//~ divides and rounds down. ~7 % 2~ would give the remainder, 1.
? After ~x = 5~ then ~x = x + 2~ then ~x = x * 3~, what is ~x~? || = 21 || $5 + 2 = 7$, then $7 \times 3 = 21$.
? How many times does the body of ~for i in range(2, 10):~ run? || = 8 || It covers 2 up to 9. The end value is left out, so $10 - 2 = 8$.
link: Official Python tutorial | https://docs.python.org/3/tutorial/

# python2 | python | 1 | Lists, dictionaries and clean loops | 16 | all
why: Most interview coding is choosing the right container. A dictionary turns a slow search into an instant lookup.
[table index,0,1,2,3;value,100,102,99,105]
~~~
p = [100, 102, 99, 105]
p[0]     # 100, counting starts at 0
p[-1]    # 105, from the end
p[1:3]   # [102, 99], end not included
~~~
>> A list keeps things in order. Counting starts at zero, so the first price is p at zero. Minus one means the last item. A slice takes a range, and it always stops just before the end number.
[]
~~~
returns = []
for i in range(1, len(p)):
    returns.append(p[i] / p[i-1] - 1)

# same thing in one line
returns = [b / a - 1 for a, b in zip(p, p[1:])]
~~~
>> Here are daily returns, two ways. The loop starts at one because the first price has nothing before it. The second version is a list comprehension. Zip pairs each price with the next one. Learn to read both, and write whichever is clearer.
[]
~~~
position = {"AAA": 50, "BBB": -20}
position["CCC"] = 10
position.get("ZZZ", 0)      # 0, no error

counts = {}
for side in ["buy", "sell", "buy"]:
    counts[side] = counts.get(side, 0) + 1
~~~
>> A dictionary maps a key to a value, like a ticker to a position. Get lets you supply a default when the key is missing. The counting pattern at the bottom, get the old count or zero then add one, solves a huge share of beginner interview questions.
[table Job,List,Dict or set;Is x in here?,slow: checks each,fast: jumps to it;Keep things in order,yes,not its purpose;Look up by name,no,yes]
**Speed:** looking in a list of a million items may take a million checks. In a set it takes about one.
>> Why care which container you use? Speed. To check whether something is in a list, Python walks through it. A set or dictionary jumps straight there. When an interviewer asks whether you can make it faster, the answer is very often: use a dictionary.
worked: "Find two numbers in a list that add up to a target." The slow way checks every pair. Instead walk through once, keeping a set of what you've seen. For each number $x$, ask whether ~target - x~ is already in the set. One pass, and each check is instant. You have gone from $n^2$ steps to $n$.
trap: ~b = a~ doesn't copy a list. Both names point at the same list, so changing one changes the other. Use ~b = a[:]~ or ~list(a)~.
? ~p = [4, 8, 15, 16]~. What is ~p[-2]~? || = 15 || Count back from the end: ~-1~ is 16, ~-2~ is 15.
? You must check 10,000 trade IDs against a list of 1,000,000 known IDs. What is the best first step? || Sort the trades ;; *Put the known IDs in a set ;; Loop faster ;; Use floats || Building the set takes one pass. After that every check is close to instant.
? What is ~len([x for x in range(20) if x % 3 == 0])~? || = 7 || 0, 3, 6, 9, 12, 15, 18. Zero counts.

# counting | prob | 2 | Counting without listing | 14 | all
why: When every outcome is equally likely, probability is just counting. Count the ones you want, divide by all of them.
[grid 6 sum==7]
$P = \dfrac{\text{outcomes you want}}{\text{all outcomes}}$
Two dice: 36 outcomes, 6 of them sum to 7, so $\frac{6}{36} = \frac16$
>> Here are all thirty six results of rolling two dice. The marked ones add up to seven. Six out of thirty six is a sixth. This picture is worth keeping in your head, because a lot of dice questions are just asking you which squares to colour in.
[]
**Multiply choices:** 4 shirts, 3 trousers: $4 \times 3 = 12$ outfits
**Order matters:** 3 medals among 8 runners: $8 \times 7 \times 6 = 336$
>> If you make one choice and then another, multiply. Four shirts and three pairs of trousers make twelve outfits. When order matters, count down: eight options for gold, seven left for silver, six for bronze.
[]
**Order doesn't matter:** divide by the repeats
$\dbinom{n}{k} = \dfrac{n!}{k!\,(n-k)!} \qquad \dbinom{8}{3} = \dfrac{336}{6} = 56$
>> If you only want a team of three, not medals, then you've counted each team six times over, once for every order. So divide by six and get fifty six. That's all the choose formula is: count with order, then divide out the orders.
[]
**At least one? Count the opposite.**
$P(\text{at least one six in 4 rolls}) = 1 - \left(\tfrac56\right)^4 \approx 0.518$
>> When you hear "at least one", count the opposite. The chance of no sixes in four rolls is five sixths to the power four, about forty eight percent. So at least one six is about fifty two percent. Trying to count one six, two sixes and so on is the long road.
worked: Five friends sit in a row at random. What is the chance that Ana and Ben sit together? Glue them into one block. Now there are 4 things to arrange, $4!$ ways, and the block has 2 internal orders. Total $2 \times 4! = 48$ of $5! = 120$, which is $\frac25$.
trap: Mixing the two methods. If you count the top with order, count the bottom with order too.
? How many ways can you choose 2 shares out of 10? || = 45 || $\binom{10}{2} = 10 \times 9 / 2 = 45$.
? Two fair dice are rolled. What is the probability that the larger number is exactly 4? || = 7/36 || All pairs up to 4 number 16, all pairs up to 3 number 9. $16 - 9 = 7$.
? Three coins are flipped. What is the probability of at least one head? || = 7/8 || $1 - (1/2)^3$.
link: MIT 6.041SC, Lecture 4: Counting | https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-4-video-1/

# bayes | prob | 2 | Conditional probability and Bayes | 16 | all
why: Every quant job is updating a belief when new information arrives. Bayes is how to do that without fooling yourself.
[grid 6 sum>=9]
$P(A \mid B) = \dfrac{P(A \text{ and } B)}{P(B)}$
Being told $B$ happened **shrinks the world** to $B$.
>> Conditional probability means shrinking the world. Suppose I roll two dice and tell you the total is at least nine. Now only the marked squares are possible. Ten of them. Any question you ask, you ask inside those ten squares, not the original thirty six.
[tree 0.02 0.9 0.1 Fraud Flag]
**Bayes with a tree:** multiply along, then compare the paths
Fraud and flagged: $0.02 \times 0.9 = 0.018$
Fine but flagged: $0.98 \times 0.1 = 0.098$
>> A system flags fraud. Two percent of trades are fraudulent. The system catches ninety percent of them, but it also flags ten percent of good trades. Multiply along each branch. Real fraud that gets flagged is one point eight percent of everything. Innocent trades that get flagged are nine point eight percent.
[]
$P(\text{fraud} \mid \text{flag}) = \dfrac{0.018}{0.018 + 0.098} \approx 15.5\%$
Rare things stay unlikely, even after good evidence.
>> So if a trade is flagged, the chance it's really fraud is only about fifteen and a half percent. Most people guess ninety. The mistake is forgetting how rare fraud was to start with. That is called base rate neglect, and interviewers test it on purpose.
[]
**The quick way: odds**
posterior odds = prior odds $\times$ likelihood ratio
$\dfrac{2}{98} \times \dfrac{0.9}{0.1} = \dfrac{18}{98}$, so $\dfrac{18}{116} \approx 15.5\%$
>> In a live interview, use odds. Start with two to ninety eight. The evidence is nine times as likely if it's fraud, so multiply by nine. Eighteen to ninety eight, which is eighteen out of a hundred and sixteen. Same answer, and you can do it in your head.
[]
**Independent** means the news changes nothing
$P(A \mid B) = P(A) \iff P(A \text{ and } B) = P(A)P(B)$
>> Two events are independent if learning one tells you nothing about the other. Only then can you simply multiply their probabilities. In markets, almost nothing is truly independent, especially on bad days, and assuming otherwise has sunk real firms.
worked: A bag has one fair coin and one double-headed coin. You pick one and flip heads twice. How likely is it that you hold the double-headed one? Prior odds are $1:1$. Two heads are 4 times as likely with the trick coin ($1$ against $\frac14$). Odds become $4:1$, so the probability is $\frac45$.
trap: Swapping $P(A \mid B)$ and $P(B \mid A)$. The chance of a flag given fraud is 90%. The chance of fraud given a flag is 15.5%.
? Two dice total at least 9. What is the probability that both dice show the same number? || = 1/5 || Ten outcomes total at least 9. Of the doubles, 5-5 and 6-6 qualify. $2/10$.
? A model predicts "up" on 70% of days that go up and on 40% of days that go down. Half of days go up. It says "up". What is the chance the day goes up? || = 7/11 ~0.002 || Odds $1:1$ times $0.7/0.4$ gives $7:4$, so $7/11 \approx 0.636$.
? $P(A) = 0.5$, $P(B) = 0.4$, $P(A \text{ and } B) = 0.2$. Are $A$ and $B$ independent? || *Yes ;; No ;; Can't tell || $0.5 \times 0.4 = 0.2$, so yes.
link: 3Blue1Brown: Bayes theorem | https://3blue1brown.com/lessons/bayes-theorem
link: MIT 6.041SC, Lecture 2: Conditioning and Bayes' rule | https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-2-video-2/

# ev | prob | 2 | Random variables and expected value | 14 | all
why: Expected value is the fair price of a gamble. It is the first number you should reach for in any trading or risk question.
[bars 1:0.1667,2:0.1667,3:0.1667,4:0.1667,5:0.1667,6:0.1667]
$E[X] = \sum x \, P(X = x)$
One die: $\dfrac{1+2+3+4+5+6}{6} = 3.5$
>> A random variable is a number whose value depends on chance. Its expected value is the average, weighted by probability. For one die, that's three and a half. You'll never roll three and a half, but if you're paid what you roll, that's the fair price to play.
[]
**Fair price of a game**
Win £10 with probability 0.3, lose £4 otherwise
$0.3 \times 10 - 0.7 \times 4 = 3 - 2.8 = +£0.20$
>> To judge a bet, multiply each result by its chance and add. Win ten pounds thirty percent of the time, lose four pounds seventy percent of the time. Three minus two point eight leaves twenty pence in your favour. A small edge, but take it often enough and it's a business.
[flow Roll once > 1 to 3: roll again > 4 to 6: keep it]
**Choices are worth money**
Second roll is worth 3.5, so keep 4, 5, 6 and re-roll the rest
$\tfrac12 \times 5 + \tfrac12 \times 3.5 = 4.25$
>> Now a classic. You may roll once, and if you don't like it, roll again and take the second result. Work backwards. The second roll is worth three and a half, so you only keep a first roll that beats it: four, five or six. Half the time you keep an average of five, otherwise you get three and a half. The game is worth four and a quarter. The right to choose was worth seventy five pence.
[]
**Careful:** $E[g(X)] \ne g(E[X])$ in general
Die: $E[X^2] = \tfrac{91}{6} \approx 15.17$, but $3.5^2 = 12.25$
>> One warning. The average of a square is not the square of the average. If you're paid the square of a die roll, the fair price is about fifteen pounds seventeen, not twelve twenty five. Curves make averages shift, and that's exactly why options are worth something.
worked: You are paid £$2^n$, where $n$ is the number of flips it takes to get the first head, but the casino caps the payout at £16. Outcomes: £2 ($\frac12$), £4 ($\frac14$), £8 ($\frac18$), £16 (the remaining $\frac18$). Each of the first three adds £1, the last adds £2. Fair price: £5. Without the cap the sum never ends, which is the St Petersburg paradox.
trap: Treating a positive expected value as a reason to bet everything. Expected value says whether to play. How much to stake is a separate question.
? You win £6 if a die shows a 6, and lose £1 otherwise. What is the expected value in pounds, to 2 decimal places? || = 0.17 ~0.005 || $6/6 - 5/6 = 1/6$.
? You roll a die once and may re-roll once. What is the value of the game? || = 4.25 || Keep 4, 5 or 6. $\frac12 \times 5 + \frac12 \times 3.5$.
? A fair coin pays £3 for heads and nothing for tails. What is the most you should pay, on expected value alone, to play twice? || = 3 || £1.50 a flip, twice.
link: MIT 6.041SC, Lecture 5: Random variables and expectation | https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-5-video/

# linearity | prob | 2 | Linearity: the best trick in the book | 14 | all
why: Many hard-looking interview questions collapse in one line once you split a count into yes-or-no pieces.
[]
$E[X + Y] = E[X] + E[Y]$
True **even when** $X$ and $Y$ depend on each other.
>> Here's the most useful fact in interview probability. The expected value of a sum is the sum of the expected values. And here's the magic part: it doesn't matter whether the pieces are independent. Always true. No conditions.
[]
**Indicators:** a variable that is 1 if something happens, 0 if not
$E[\mathbf 1_A] = P(A)$
So: **expected count = sum of probabilities**
>> To use it, split a count into yes or no pieces. Each piece is worth one if its thing happens, and zero if not. The expected value of a yes or no piece is just its probability. So the expected number of things that happen is the sum of their chances.
[flow Each person > chance 1/n of own hat > n people > expected matches = 1]
**The hat problem**
$n$ people grab hats at random. $E[\text{own hat}] = n \times \dfrac1n = 1$
>> Classic example. n people throw their hats in a pile and each grabs one at random. How many get their own back, on average? Each person has a one in n chance. There are n people. The answer is one, whether there are three people or three million. Working out the full distribution would be painful. We never needed it.
[]
**Coupon collector**
With $k$ of $n$ types still missing, a new one turns up after $n/k$ tries on average
Die, all six faces: $6\left(1 + \tfrac12 + \tfrac13 + \tfrac14 + \tfrac15 + \tfrac16\right) = 14.7$
>> Another one. How many rolls to see every face of a die? Split the wait into stages. The first new face takes one roll. When five are missing, each roll works with probability five sixths, so it takes six fifths of a roll. Keep going, and the last face alone takes six. Add them up and you get fourteen point seven.
worked: Flip a coin 10 times. What is the expected number of times a head is followed immediately by a tail? There are 9 neighbouring pairs. Each is HT with probability $\frac14$. Expected count: $\frac94$. The pairs overlap and so depend on each other, and it doesn't matter.
trap: Linearity works for expectations, not for products or variances. $E[XY] = E[X]E[Y]$ needs $X$ and $Y$ to be uncorrelated.
? 20 people each roll a die. What is the expected number of sixes, to 2 decimal places? || = 3.33 ~0.005 || $20 \times \frac16$.
? A shuffled deck of 52 is turned over one card at a time. What is the expected number of neighbouring pairs with the same colour? || = 25 || 51 pairs, each the same colour with probability $25/51$.
? A cereal box contains one of 4 toys at random. How many boxes do you expect to need for all 4, to 2 decimal places? || = 8.33 ~0.005 || $4(1 + \frac12 + \frac13 + \frac14) = 8.33$.

# variance | prob | 2 | Variance, covariance and correlation | 15 | all
why: Expected value tells you if a bet is good. Variance tells you if you'll survive it. Covariance is why portfolios work.
[bars -2:0.1,-1:0.2,0:0.4,1:0.2,2:0.1]
$\text{Var}(X) = E[X^2] - (E[X])^2 \qquad \sigma = \sqrt{\text{Var}(X)}$
>> Variance measures spread: the average squared distance from the mean. The quick way to compute it is the average of the squares, minus the square of the average. Take the square root and you get the standard deviation, which is back in the original units. In finance we call that volatility.
[]
**Scaling and adding**
$\text{Var}(aX + b) = a^2 \text{Var}(X)$
$\text{Var}(X + Y) = \text{Var}(X) + \text{Var}(Y) + 2\,\text{Cov}(X, Y)$
>> Double your position and the variance goes up four times, while volatility doubles. Adding a constant changes nothing, because shifting everything doesn't spread it out. And when you add two things together, there's an extra term: how they move together.
[scatter 0.8]
$\text{Cov}(X,Y) = E[XY] - E[X]E[Y]$
$\rho = \dfrac{\text{Cov}(X,Y)}{\sigma_X \sigma_Y}, \quad -1 \le \rho \le 1$
>> Covariance is positive when two things tend to move the same way. Its size depends on the units, so we rescale it to correlation, which always lies between minus one and plus one. This cloud has a correlation of about nought point eight. It slopes up, but it's far from a perfect line.
[]
**Diversification**
Two assets, half each, both with volatility 20%:
$\rho = 1$: 20% $\qquad \rho = 0$: 14.1% $\qquad \rho = -1$: 0%
>> Here's why that matters. Split your money between two assets, each with twenty percent volatility. If they move together perfectly, you've gained nothing. If they're uncorrelated, volatility falls to about fourteen percent, for free. That is diversification. The danger is that correlations tend to jump in a crisis, just when you needed them low.
[]
**Independent repeats:** spread grows like $\sqrt n$
Daily volatility 1%: yearly about $1\% \times \sqrt{252} \approx 15.9\%$
>> For independent steps, variances add, so volatility grows with the square root of time. One percent a day is about sixteen percent a year, because there are roughly two hundred and fifty two trading days and the square root of that is just under sixteen. You'll use that conversion for your whole career.
worked: A portfolio holds £60 of A (volatility 10%) and £40 of B (volatility 20%), with correlation 0.5. In pounds: $\sigma_A = 6$, $\sigma_B = 8$. Variance: $36 + 64 + 2(0.5)(6)(8) = 148$. Volatility: $\sqrt{148} \approx £12.17$. That is less than $6 + 8 = 14$, and the gap is the diversification benefit.
trap: Zero correlation doesn't mean independent. If $X$ is symmetric around 0 and $Y = X^2$, the correlation is zero, yet $X$ tells you $Y$ exactly.
? $X$ has standard deviation 3. What is the variance of $2X + 7$? || = 36 || $2^2 \times 9 = 36$. The 7 does nothing.
? Two independent bets each have standard deviation £5. What is the standard deviation of the total, in pounds to 2 decimals? || = 7.07 ~0.01 || $\sqrt{25 + 25} = 7.07$.
? What is the variance of one fair die roll, to 2 decimal places? || = 2.92 ~0.01 || $91/6 - 3.5^2 = 35/12$.
link: MIT 6.041SC, Lecture 11: Covariance and correlation | https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-11-video-1/

# distributions | prob | 2 | The distributions worth knowing | 18 | all
why: If you recognise the story, you know the formula. Six stories cover almost everything.
[bars 0:0.0282,1:0.1211,2:0.2335,3:0.2668,4:0.2001,5:0.1029,6:0.0368,7:0.009,8:0.0014,9:0.0001,10:0]
**Binomial:** how many successes in $n$ tries?
$P(X = k) = \dbinom nk p^k (1-p)^{n-k}$, mean $np$, variance $np(1-p)$
Shown: $n = 10$, $p = 0.3$
>> First story: a fixed number of tries, and you count the successes. That's binomial. The mean is n times p, which you already know from linearity. Here there are ten tries at thirty percent, so the average is three and most of the weight sits near it.
[bars 1:0.2,2:0.16,3:0.128,4:0.1024,5:0.0819,6:0.0655,7:0.0524,8:0.0419]
**Geometric:** how long until the first success?
$P(X = k) = (1-p)^{k-1}p$, mean $1/p$
Shown: $p = 0.2$, so the mean is 5
>> Second story: keep trying until it works. The average wait is one over p. If it works a fifth of the time, expect five tries. It also has no memory. If you've already failed ten times, the expected extra wait is still five.
[bars 0:0.0498,1:0.1494,2:0.224,3:0.224,4:0.168,5:0.1008,6:0.0504,7:0.0216,8:0.0081]
**Poisson:** how many rare events in a period?
$P(X = k) = \dfrac{e^{-\lambda}\lambda^k}{k!}$, mean $= $ variance $= \lambda$
Shown: $\lambda = 3$
>> Third: many chances, each unlikely, and you count how many happen in a period. Trades arriving in a second, defaults in a year. That's Poisson. It has one parameter, lambda, which is both the mean and the variance.
[fn expdecay 0 5]
**Exponential:** how long until the next rare event?
$P(T > t) = e^{-\lambda t}$, mean $1/\lambda$
**Uniform** on $[a,b]$: mean $\frac{a+b}{2}$, variance $\frac{(b-a)^2}{12}$
>> Fourth: the waiting time between Poisson events is exponential. It's the smooth version of geometric, and it has no memory either. Fifth, the uniform: every value in a range is equally likely. Its variance is the width squared over twelve, and that twelve is worth memorising.
[normal 0 1 -2 2]
**Normal:** the sum of many small things
68% within 1σ, 95% within 1.96σ, 99.7% within 3σ
$Z = \dfrac{X - \mu}{\sigma}$
>> Sixth, the normal, or bell curve. It appears whenever many small independent effects add up. Learn the numbers: sixty eight percent within one standard deviation, ninety five percent within one point nine six, and ninety nine point seven within three. To use them, subtract the mean and divide by the standard deviation. Real market returns have fatter tails than this, and that will matter a lot in the risk stage.
worked: A desk gets 2 errors a week on average. What is the chance of a week with none? Errors are rare and independent, so use Poisson with $\lambda = 2$: $P(0) = e^{-2} \approx 13.5\%$. Two weeks with none is $\lambda = 4$, giving $e^{-4} \approx 1.8\%$, the same as $0.135^2$.
trap: Using the normal for market crashes. Under a normal model, a daily fall of 5 sigma or more should happen about once in 14,000 years of trading. Real markets have had several within living memory. The model is wrong, not the market.
? A strategy wins 40% of trades. How many trades, on average, until the first win? || = 2.5 || Geometric: $1/0.4$.
? Orders arrive at a rate of 3 a minute. What is the probability of none in the next minute, to 3 decimals? || = 0.050 ~0.001 || $e^{-3} = 0.0498$.
? Marks are normal with mean 60 and standard deviation 10. Roughly what percentage score above 70? || 32% ;; 5% ;; *16% ;; 34% || 68% lie within one σ, so 32% are outside, and half of those are above.
link: MIT 6.041SC, Lecture 14: Poisson process | https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-14-video-1/

# clt | prob | 2 | Averages: the law of large numbers and the CLT | 13 | all
why: This is why casinos win, why backtests need lots of trades, and why every error bar has a square root in it.
[converge]
**Law of large numbers**
The average of many independent draws settles on the true mean.
>> Watch the running average of dice rolls. It starts off wild, then settles towards three and a half. That's the law of large numbers. Notice what it doesn't say: it doesn't say a run of low rolls gets paid back. Early bad luck isn't corrected, it's just drowned out.
[normal 0 1 -1.96 1.96]
**Central limit theorem**
$\bar X \approx N\!\left(\mu, \dfrac{\sigma^2}{n}\right)$ for large $n$
Whatever shape you started with.
>> The central limit theorem tells you how it settles. The average of many independent draws is approximately normal, whatever shape the original had, as long as its variance is finite. Its standard deviation is sigma divided by the square root of n.
[]
**The $\sqrt n$ law**
To halve your error, take **4 times** the data.
$\text{standard error} = \dfrac{\sigma}{\sqrt n}$
>> That square root is a harsh law. To halve your error you need four times the data. To add one more decimal place, a hundred times. It's why simulations are slow, and why three good months don't prove a strategy works.
[]
**Is this luck?** 100 flips, 60 heads
Expected 50, $\sigma = \sqrt{100 \times 0.25} = 5$
$z = (60-50)/5 = 2$: unusual, about a 5% event both sides
>> Now use it. A coin gives sixty heads in a hundred flips. Expected fifty, standard deviation five, so you're two standard deviations out. That happens about one time in twenty with a fair coin. Suspicious, but not proof. If someone showed you the best of twenty coins, it would mean nothing at all.
worked: A strategy makes £10 a trade on average with standard deviation £100. How many trades before the expected total is 2 standard deviations above zero? Total mean $10n$, total standard deviation $100\sqrt n$. Need $10n \ge 200\sqrt n$, so $\sqrt n \ge 20$ and $n \ge 400$.
trap: The CLT needs finite variance and independence. Averages of very fat-tailed or strongly linked data can take far longer to settle, or never do.
? Daily returns have standard deviation 2%. What is the standard error of the average over 100 days, in percent? || = 0.2 || $2/\sqrt{100}$.
? You want a simulation error ten times smaller. How many times more paths do you need? || = 100 || Error falls like $1/\sqrt n$, so $10^2$.
? A fair coin is flipped 400 times. What is the standard deviation of the number of heads? || = 10 || $\sqrt{400 \times 0.25} = 10$.
link: 3Blue1Brown: Central limit theorem | https://www.3blue1brown.com/lessons/clt
link: MIT 6.041SC, Lecture 20: Central limit theorem | https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-20-video-2/

# markov | prob | 2 | First steps and Markov chains | 16 | all
why: "How long until...?" and "what's the chance that A happens before B?" are the most common hard questions. One method solves nearly all of them.
[flow Where am I? > Take one step > Write an equation > Solve]
**First-step analysis**
Give each situation a letter. Say what happens after one step. Solve.
>> Here's the method. Give a name to the answer from each situation you could be in. Think about just one step, and write what you'd expect after it. That gives you a few equations. Solve them. You never need to add up an infinite series.
[]
**Flips to the first head**
$E = 1 + \tfrac12 \times 0 + \tfrac12 E \;\Rightarrow\; E = 2$
>> The simplest case. Let E be the expected number of flips to get a head. You always use one flip. Half the time you're finished, half the time you're back at the start. So E equals one plus half E, and E is two.
[chain Start,H,HH 0.5]
**Flips to get HH**
$E_0 = 1 + \tfrac12E_1 + \tfrac12E_0$
$E_1 = 1 + \tfrac12(0) + \tfrac12E_0$
$\Rightarrow E_0 = 6$
>> Now two heads in a row. There are two situations: no progress, or one head so far. From the start, a head moves you forward and a tail keeps you there. From one head, another head finishes, and a tail sends you all the way back. Solve the pair and you get six. Head then tail only takes four, because a mistake doesn't lose all your progress.
[]
**Markov chain:** the next step depends only on where you are now
Row of probabilities for each state, each row adds to 1
**Long run:** $\pi = \pi P$
>> When the next step depends only on where you are now, not on how you got there, it's called a Markov chain. You can put the moves in a table, with each row adding to one. Run it long enough and, for well-behaved chains, the time spent in each state settles down. To find that balance, set the flow in equal to the flow out.
worked: Bond ratings move each year: a Good bond becomes Weak with probability 0.1, a Weak bond becomes Good with probability 0.3. In the long run, what fraction are Good? Flow out of Good equals flow in: $0.1\,g = 0.3\,(1-g)$, so $g = 0.75$.
trap: Forgetting the "1 +" for the step you just took, or defining too few states. If two situations have different futures, they need different letters.
? What is the expected number of rolls of a fair die to get the first 6? || = 6 || $E = 1 + \frac56E$.
? What is the expected number of fair coin flips to get heads then tails in a row (HT)? || = 4 || Wait 2 for a head, then 2 for a tail. Extra heads don't hurt you.
? A machine works with probability 0.9 tomorrow if it works today. If broken it's fixed by tomorrow with probability 0.6. What fraction of days does it work in the long run, to 3 decimals? || = 0.857 ~0.001 || $0.1w = 0.6(1-w)$, so $w = 6/7$.
link: MIT 6.041SC, Lecture 16: Markov chains | https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-16-video-1/

# walks | prob | 3 | Random walks, ruin and martingales | 16 | trade,research
why: Random walks are the simplest model of a price, and gambler's ruin is the simplest model of blowing up.
[walk 5]
**Fair random walk:** $+1$ or $-1$ each step
After $n$ steps: mean 0, standard deviation $\sqrt n$
>> Take a step up or down with equal chance, over and over. On average you go nowhere, but your typical distance from home grows like the square root of the number of steps. These paths all follow the same rule. Notice how easily you can see trends that aren't there.
[chain £0,£1,£2,£3 0.5]
**Gambler's ruin, fair game**
Start with $a$, stop at 0 or $N$: $P(\text{reach } N) = \dfrac aN$
>> You start with a pounds and play a fair game until you either go broke or reach N. The chance of reaching N is simply a over N. With one pound aiming for three, it's a third. The player with more money usually wins, even in a perfectly fair game.
[]
**Martingale:** your expected future wealth is your wealth now
$E[X_{\text{end}}] = X_{\text{start}}$
$P \cdot N + (1-P)\cdot 0 = a \;\Rightarrow\; P = a/N$
>> The slick proof uses a martingale, which is a fancy name for a fair game. If every step is fair, the expected finish equals the start. You finish at N with probability P, or at zero. So P times N equals a. One line. There's fine print about stopping rules, but with two barriers it holds.
[]
**With an edge**, win probability $p$, $r = \frac{1-p}{p}$
$P(\text{reach } N) = \dfrac{1 - r^a}{1 - r^N}$
£10 aiming for £20 at $p = 0.49$: about 40%
>> With a small edge against you, things get worse fast. At forty nine percent, turning ten pounds into twenty works only about forty percent of the time, and turning a hundred into two hundred works about two percent. If the odds are against you, playing longer is the worst thing you can do. If they're with you, small bets and many of them.
worked: A fair walk starts at 0 and stops at $-3$ or $+5$. How long does it take on average? For a fair walk $S_n^2 - n$ is also a martingale, so $E[T] = E[S_T^2]$. It hits $+5$ with probability $\frac38$ and $-3$ with probability $\frac58$. So $E[T] = \frac38(25) + \frac58(9) = 15 = 3 \times 5$. The rule: distance to one barrier times distance to the other.
trap: Doubling your stake after each loss doesn't beat a fair game. It swaps many small wins for a rare enormous loss, and your bank always runs out first.
? A fair walk starts with £4 and stops at £0 or £10. What is the probability of reaching £10? || = 0.4 || $4/10$.
? How many steps does that same walk take on average? || = 24 || $4 \times 6$.
? What is the standard deviation of a fair $\pm1$ walk after 144 steps? || = 12 || $\sqrt{144}$.
`);
