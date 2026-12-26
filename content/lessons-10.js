addLessons(String.raw`
# simplify | maths | 1 | Make it smaller: solving by simplifying | 9 | all | reasoning
why: Most brainteasers look impossible at size 100 and obvious at size 2. Shrinking the problem is the first move to try.
[none]
A game with 100 players looks hard.
The same game with 1 or 2 players is easy.
>> When a puzzle has a large number in it, the number is usually bait. Replace it with one, then two, then three. Solve those by hand and watch for a pattern you can explain.
[none]
**Solve the last step first**
What happens when only one player is left?
Then what must the player before that expect?
>> Games and vote puzzles become simple if you start at the end. With one player left there's no decision. With two left, the first already knows what happens next. Each step back uses the answer you just found.
[none]
$x = \sqrt{6 + \sqrt{6 + \cdots}}$ becomes $x = \sqrt{6 + x}$
>> Some expressions contain a copy of themselves. Give the whole thing a name, spot the copy inside, and an infinite expression turns into a small equation.
[none]
Small case, pattern, **reason**
>> A pattern in three small cases is a guess, not an answer. Always say why it continues. The reason is what the interviewer is listening for.
worked: A tiled path has 30 tiles. You and I take turns, taking 1, 2, 3 or 4 tiles, and whoever takes the last tile wins. You go first. Shrink it: with 5 tiles left, whoever has to move loses, because every move of $k$ can be answered with $5 - k$. The same works for 10, 15, 20, 25 and 30. So 30 is a losing start and you should ask to go second. With 32 tiles you'd take 2 and hand me 30.
trap: Don't stop at the pattern. "It works for 1, 2 and 3" earns part of the credit. Say what makes the step from one size to the next always work.
? In the tile game above with 23 tiles, how many should the first player take? || = 3 || Leave a multiple of 5. 23 − 3 = 20, and every reply can then be topped up to 5.
? What is $\sqrt{12 + \sqrt{12 + \sqrt{12 + \cdots}}}$? || = 4 || Call it $x$. Then $x^2 = 12 + x$, so $(x - 4)(x + 3) = 0$. It's positive, so $x = 4$.
? A knockout quiz has 57 players, two at a time, loser out. How many matches find the winner? || = 56 || Each match removes exactly one player, and 56 must be removed.

# lateral | maths | 1 | Thinking outside the box | 9 | all | logic
why: Some puzzles have no calculation at all. They turn on noticing a hidden rule, such as a colour, a fixed total or an extra way to send information.
[none]
Can 31 dominoes cover a chessboard with two opposite corners missing?
>> There are 62 squares left and 31 dominoes, so the count works. You could try for hours. The trick is to stop trying and look for something every domino must do.
[none]
Every domino covers **one dark and one light** square
Opposite corners are the **same colour**
>> Every domino covers one dark and one light square. Opposite corners share a colour, so removing them leaves thirty-two of one and thirty of the other. Thirty-one dominoes can't cover that. No searching needed.
[none]
**Ask what never changes**
A colour count, a remainder, a total
>> This is called an invariant: a quantity every legal move leaves alone. If the start and the target disagree on it, the target can't be reached.
[none]
**Ask what else you can observe**
A bulb is on, off, or off but still *warm*
>> The other hidden door is information. Puzzles often limit the obvious signal. Look for a second one that nobody mentioned, such as heat, time or order.
worked: Three friends want their average pay without anyone revealing their own. The first adds a secret random number to their pay and whispers the total to the second. The second adds their pay and passes it on. So does the third. The first takes the secret number back off and announces the sum. Each person only ever hears a total hidden by something they don't know.
trap: Physical tricks are fair only if the puzzle leaves room for them. Offer the trick, say what it assumes, then give the best answer without it too.
? A chessboard loses one dark and one light corner square instead (corners on the same side). Can dominoes cover it? || *Yes ;; No || The colours now balance, 31 and 31. Colour no longer forbids it, and a covering does exist.
? Each of three people either always tells the truth or always lies. A says "B is a liar", B says "C is a liar", C says "A and B are both liars". Who tells the truth? || A ;; *B ;; C || Try each. If A is truthful, B lies, so C is truthful, yet C says A lies: broken. If C is truthful, A lies, so B is truthful, yet C says B lies: broken. B alone fits.

# series | maths | 1 | Adding things up: sums, missing numbers and drops | 10 | all | patterns
why: Sums hide inside weighing puzzles, missing-number questions and the famous two-egg problem.
[none]
$1 + 2 + \cdots + n = \dfrac{n(n+1)}{2}$
>> Write the numbers forwards, write them backwards underneath, and add the columns. Every column gives n plus one, there are n columns, and you've counted everything twice.
[none]
$1^2 + 2^2 + \cdots + n^2 = \dfrac{n(n+1)(2n+1)}{6}$
>> The sum of squares has a formula too, and you'll derive it. The method matters more than the result, because it gives the sum of cubes, fourth powers and anything else.
[none]
Should be 5050, actually 4,987
Missing: **63**
>> If you know what a list should add up to, a missing item gives itself away. That's the idea behind finding a missing number without storing the list.
[none]
Take 1 coin from bag 1, 2 from bag 2, 3 from bag 3
>> And you can make a sum carry a message. Take a different number of coins from each bag, weigh them all together once, and the error tells you which bag it came from.
worked: Ten bags of coins weigh 10 grams a coin, but one bag's coins weigh 9. Take $k$ coins from bag $k$, which is 55 coins and should weigh 550 grams. If the scale says 543, the 7 missing grams point to bag 7.
trap: Say the count of terms out loud. From 0 to $n$ there are $n + 1$ numbers, and from 10 to 20 there are 11.
? What is $1 + 2 + \cdots + 60$? || = 1830 || $60 \times 61 / 2 = 1830$.
? The numbers 1 to 40 are written down, except one. The rest add to 791. Which is missing? || = 29 || The full sum is $40 \times 41/2 = 820$, and $820 - 791 = 29$.
? In the coin puzzle, 8 bags are normal at 20 g a coin and one of them is heavy at 21 g. You take $k$ coins from bag $k$ and read 725 g. Which bag? || = 5 || 36 coins should weigh 720 g. The 5 extra grams come from bag 5.

# contradiction | maths | 1 | Proof by contradiction | 8 | all | proofs
why: To show something can't happen, suppose it does and follow it until it breaks. It's the cleanest way to prove "impossible".
[none]
Suppose it's true
Follow the logic
**Hit something impossible**
>> Proof by contradiction borrows the thing you want to refute. Pretend it's true, reason carefully, and arrive at something false. If every step was sound, the pretence was the mistake.
[none]
There is no largest whole number
Suppose $N$ is the largest. What about $N + 1$?
>> Here's the smallest example. Suppose there were a largest whole number, N. Then N plus one is larger. That's the contradiction, and the claim is dead.
[none]
$\sqrt2 = \dfrac ab$ in lowest terms leads to $a$ and $b$ **both even**
>> The classic is that root two isn't a fraction. Suppose it is, cancelled as far as it goes. The algebra forces top and bottom both to be even, so it wasn't cancelled after all.
[none]
**In interviews:** "Suppose you could. Then..."
>> You don't need formal language. The words are, suppose you could, then this would follow, and that can't be. Three sentences often settle a puzzle.
worked: Can five whole numbers that add to an even total all be odd? Suppose yes. Pair the first four: two odd numbers add to an even number, so the four give an even total. Adding the fifth odd number makes it odd. That contradicts the even total, so no.
trap: Be sure you suppose the exact opposite. The opposite of "all of them are" is "at least one isn't", not "none are".
? You want to prove "at least two of these people share a birthday month". What do you suppose? || *Everyone has a different month ;; Nobody was born in the same year ;; Exactly two share a month || The opposite of "at least two share" is "no two share".
? Suppose $\sqrt{9} = a/b$ in lowest terms. Does the root-two argument reach a contradiction? || Yes ;; *No || $\sqrt 9 = 3/1$ is a perfectly good fraction. The argument needs a number that isn't a perfect square.

# maxmin | maths | 1 | Highest, lowest, best: optimising with derivatives | 9 | all | calculus
why: "What's the best size, price or time?" is a derivative set to zero, plus a check that you found a top and not a bottom.
[none]
At the top of a hill the ground is **flat**
$f'(x) = 0$
>> Walk over a smooth hill and at the very top you're level for an instant. The same is true at the bottom of a dip. So flat points are where to look for the best value.
[none]
$f'' < 0$: a hill, maximum
$f'' > 0$: a bowl, minimum
>> Flat isn't enough. Check how it bends. If the slope is falling as you pass, you're on a hill. If it's rising, you're in a bowl.
[none]
**Check the ends**
The best value can sit at an edge
>> If x can only run between two limits, the best value might be at one of them, where the slope isn't zero at all. Always compare the flat points with the ends.
[none]
Name it, write it, differentiate, solve, check
>> So the routine is: name the variable, write what you want as a function of it, differentiate, solve for zero, then check the bend and the ends.
worked: You have 40 metres of fence for three sides of a rectangle, with a wall as the fourth. With width $w$ out from the wall, the length is $40 - 2w$ and the area is $A = 40w - 2w^2$. $A' = 40 - 4w = 0$ gives $w = 10$, so the pen is 10 by 20 and the area is 200. $A'' = -4 < 0$, so it's a maximum.
trap: $f'(x) = 0$ isn't always a best point. $x^3$ is flat at 0 and simply carries on up.
? Which $x$ makes $x(12 - x)$ largest? || = 6 || $f' = 12 - 2x = 0$ gives $x = 6$, and $f'' = -2 < 0$.
? On $0 \le x \le 3$, what is the largest value of $x^2 - 2x$? || = 3 || The flat point $x = 1$ gives $-1$, a minimum. The ends give 0 and $9 - 6 = 3$, so the largest is 3, at the end.
? What is the smallest value of $x + 9/x$ for $x > 0$? || = 6 || $1 - 9/x^2 = 0$ gives $x = 3$ and a value of $3 + 3 = 6$.

# lhopital | maths | 1 | Limits: what a formula heads towards | 9 | all | maxmin
why: When top and bottom of a fraction both vanish, the answer is a race. L'Hôpital's rule tells you who wins.
[none]
$\dfrac{\sin x}{x}$ at $x = 0$ is $\dfrac00$
>> Put zero into this and you get nothing over nothing, which has no meaning. But try a tenth, then a hundredth, and the value closes in on one. That's a limit.
[none]
Near 0, compare **how fast** each part leaves zero
$\dfrac{f(x)}{g(x)} \to \dfrac{f'(a)}{g'(a)}$
>> Close to the point, each curve is nearly its tangent line. The ratio of two lines through the same zero is just the ratio of their slopes. That's L'Hôpital's rule.
[none]
Works for $\dfrac00$ and $\dfrac\infty\infty$ **only**
>> You're allowed to use it when both parts go to zero, or both go to infinity. If only one of them does, the answer is already clear and the rule gives nonsense.
[none]
$0 \times \infty$, $1^\infty$, $\infty - \infty$: rewrite first
>> Other unclear forms can be rewritten as a fraction. For powers, take logs first, find the limit, then undo the log.
worked: $\lim_{x \to 0} \dfrac{e^{2x} - 1}{x}$ is $0/0$. Differentiate top and bottom separately: $\dfrac{2e^{2x}}{1}$, which goes to 2 at $x = 0$. So the limit is 2.
trap: Differentiate the top and the bottom separately. This isn't the quotient rule.
? What is $\lim_{x \to 0} \dfrac{\ln(1 + 3x)}{x}$? || = 3 || It's $0/0$. The derivatives are $3/(1 + 3x)$ and 1, giving 3.
? What is $\lim_{x \to \infty} \dfrac{x^2}{e^x}$? || = 0 || Use the rule twice: $2x/e^x$, then $2/e^x$, which goes to 0. Exponentials beat powers.
? Can you use the rule on $\lim_{x \to 0} \dfrac{x + 1}{x + 2}$? || Yes ;; *No || Nothing vanishes. Substituting gives 1/2, while the rule would wrongly give 1.

# intapps | maths | 1 | What integrals are for: volumes, totals and averages | 9 | all | integrals
why: An integral adds up thin slices. Once you see the slice, you can find volumes, totals over time and expected values.
[none]
Slice it, find **one slice**, add them up
>> Every use of integration is the same three moves. Cut the thing into thin slices, write the size of one slice, and add them all up. The integral sign is only the adding.
[none]
Volume $= \displaystyle\int A(x)\,dx$
>> For a solid, a slice is a thin sheet. Its volume is its area times its thickness. So if you know the area of every cross-section, you know the volume.
[none]
Total $= \displaystyle\int \text{rate}\,dt$
>> If something arrives at a changing rate, the total is the area under the rate. That covers distance from speed, water from flow, and work done from working speed.
[none]
$E[X] = \displaystyle\int x\,f(x)\,dx$
>> And an average is a total too. Each value is weighted by how likely it is, and the weights add to one.
worked: A cone has height $h$ and base radius $r$. At distance $x$ from the tip the radius is $rx/h$, so the slice area is $\pi r^2x^2/h^2$. The volume is $\int_0^h \pi r^2 x^2/h^2\,dx = \pi r^2 h/3$. That's where the third comes from.
trap: Write the slice before the integral. If you can't say what one slice is, the integral you write down is a guess.
? Water flows at $6t$ litres a minute. How much arrives in the first 4 minutes? || = 48 || $\int_0^4 6t\,dt = 3 \times 16 = 48$.
? A solid of height 3 has square slices of side $x$ at height $x$. What is its volume? || = 9 || $\int_0^3 x^2\,dx = 27/3 = 9$.
? $X$ has density $2x$ on $0 \le x \le 1$. What is $E[X]$? || = 2/3 ~0.01 || $\int_0^1 x \cdot 2x\,dx = 2/3$.

# polar | maths | 1 | Polar coordinates and the bell curve's constant | 9 | all | multivar
why: The $\sqrt{2\pi}$ in the normal curve comes from one beautiful trick: turn a line into a plane, then use circles.
[none]
$I = \displaystyle\int_{-\infty}^{\infty} e^{-x^2/2}\,dx$ has **no elementary antiderivative**
>> You can't integrate the bell curve in the usual way. No combination of ordinary functions works. So how does anyone know the area is root two pi?
[none]
$I^2 = \displaystyle\iint e^{-(x^2 + y^2)/2}\,dx\,dy$
>> Square it. Two copies of a line make a plane, and the plane version depends only on the distance from the centre. It's a perfectly round hill.
[none]
Rings: area $= 2\pi r\,dr$
>> A round hill is best cut into rings. A ring of radius r and thickness d r unrolls into a strip of length two pi r. That extra r is exactly what makes the integral easy.
[none]
$I^2 = \displaystyle\int_0^\infty 2\pi r\,e^{-r^2/2}\,dr = 2\pi$
>> Now it's a simple integral and equals two pi. Take the square root, and the area under the bell curve is root two pi.
worked: To find $\int_{-\infty}^\infty e^{-x^2}dx$, square it and use rings: $\int_0^\infty 2\pi r e^{-r^2}dr = \pi$. So the integral is $\sqrt\pi$. Replacing $x$ by $x/\sqrt2$ gives the $\sqrt{2\pi}$ version.
trap: Don't forget the $r$. In polar coordinates $dx\,dy = r\,dr\,d\theta$, because rings further out are longer.
? What is $\int_{-\infty}^\infty e^{-x^2/8}\,dx$ divided by $\sqrt{2\pi}$? || = 2 || It's a bell curve with $\sigma^2 = 4$, so the area is $\sigma\sqrt{2\pi} = 2\sqrt{2\pi}$.
? What is $\int_0^\infty r\,e^{-r^2/2}\,dr$? || = 1 || The antiderivative is $-e^{-r^2/2}$, which goes from $-1$ to 0.

# newton | maths | 1 | Finding roots: bisection, Newton and secant | 9 | all | taylor
why: Implied volatility, bond yields and breakeven rates have no formula. You find them by smart guessing.
[none]
$f(1) < 0$ and $f(2) > 0$, so a root lies **between**
>> If a smooth curve is below zero here and above zero there, it crossed in between. Check the middle, keep the half with the crossing, and repeat. That's bisection.
[none]
Bisection gains **one binary digit** a step
>> Bisection never fails, but it's slow. Each step halves the uncertainty, so ten steps buy you about three decimal places.
[none]
$x_{\text{new}} = x - \dfrac{f(x)}{f'(x)}$
>> Newton's idea is to follow the tangent line down to zero and guess again from there. Near the answer, each step roughly doubles the number of correct digits.
[none]
Newton can **fly off** where the curve is flat
>> But a flat tangent sends you miles away. Real systems use Newton with bisection as the safety net.
worked: Find $\sqrt{10}$ by solving $x^2 - 10 = 0$ from $x = 3$. The Newton step is $x - (x^2 - 10)/(2x)$. From 3 that's $3 + 1/6 = 3.1667$, then 3.16228. The true value is 3.16228.
trap: Newton needs a slope and a decent start. If you can't promise both, say you'd bracket the root first.
? For $f(x) = x^2 - 5$, one Newton step from $x = 2$ gives what? || = 2.25 || $2 - (4 - 5)/4 = 2.25$. The root is 2.2361.
? A root lies in an interval of width 1. How many bisections shrink it below 0.001? || = 10 || $2^{10} = 1024 > 1000$, and $2^9 = 512$ isn't enough.
? What does the secant method use in place of $f'(x)$? || *The slope between the last two guesses ;; A random slope ;; The second derivative || It replaces the tangent with the line through the last two points, so no derivative is needed.

# lagrange | maths | 1 | The best choice under a rule: Lagrange multipliers | 9 | all | newton
why: Portfolios must add to 100% and boxes have a fixed area. Lagrange's method finds the best answer when you aren't free to choose anything.
[none]
Make $f(x, y)$ large **while** $g(x, y) = c$
>> Picture a hill with a path painted on it. You can only walk along the path. The highest point of the path is usually not the top of the hill.
[none]
At the best point the path is **level**
$\nabla f = \lambda \nabla g$
>> At the highest point of the path, taking a small step along it doesn't change your height. So the hill's steepest direction must point straight across the path. The two arrows line up.
[none]
$L = f - \lambda(g - c)$
Set every partial derivative to 0
>> The recipe packs that into one function. Subtract lambda times the rule, set all the slopes to zero, and solve.
[none]
$\lambda$ is a **price**
>> Lambda isn't just scaffolding. It tells you how much the best value would improve if the rule were loosened by one unit.
worked: Make $xy$ as large as possible with $x + y = 10$. $L = xy - \lambda(x + y - 10)$. The slopes give $y = \lambda$ and $x = \lambda$, so $x = y = 5$ and the product is 25. $\lambda = 5$ says that allowing $x + y = 11$ would gain about 5, and in fact $5.5^2 = 30.25$.
trap: The method finds candidates, both best and worst. Compare values before you announce one.
? What is the largest $x + y$ on the circle $x^2 + y^2 = 8$? || = 4 || $1 = 2\lambda x$ and $1 = 2\lambda y$ give $x = y = 2$.
? What is the smallest $x^2 + y^2$ with $x + 2y = 5$? || = 5 || $2x = \lambda$, $2y = 2\lambda$, so $y = 2x$, $x = 1$, $y = 2$ and the value is 5.

# odes2 | maths | 1 | Second-order equations: springs, decay and oscillation | 10 | all | odes
why: One guess, $e^{rx}$, turns a whole family of differential equations into a quadratic.
[none]
$y'' + b\,y' + c\,y = 0$
>> This equation links a quantity, its rate and the rate of its rate. A weight on a spring obeys it. So do some option pricing problems that have no expiry date.
[none]
Try $y = e^{rx}$: **$r^2 + br + c = 0$**
>> Guess an exponential. Each derivative just multiplies by r, so the exponential cancels and a quadratic is left. Solve the quadratic and you've solved the equation.
[none]
Two roots: $Ae^{r_1x} + Be^{r_2x}$
One root: $(A + Bx)e^{rx}$
Complex $\alpha \pm i\beta$: $e^{\alpha x}(A\cos\beta x + B\sin\beta x)$
>> There are three cases, the same three as any quadratic. Two real roots give two exponentials. A repeated root needs an extra x. Complex roots give waves.
[none]
Right-hand side not zero? Add **one particular solution**
>> If the right-hand side isn't zero, find any one solution that works, and add it to the general one.
worked: Solve $y'' - 3y' + 2y = 0$ with $y(0) = 1$, $y'(0) = 0$. The quadratic $r^2 - 3r + 2 = 0$ has roots 1 and 2, so $y = Ae^x + Be^{2x}$. Then $A + B = 1$ and $A + 2B = 0$, giving $B = -1$, $A = 2$ and $y = 2e^x - e^{2x}$.
trap: A second-order equation needs two facts to pin it down, such as a starting value and a starting slope.
? What is the larger root of the quadratic for $y'' - y' - 6y = 0$? || = 3 || $r^2 - r - 6 = (r - 3)(r + 2)$.
? $y'' + 4y = 0$ gives which behaviour? || Growth ;; Decay ;; *Waves || $r^2 = -4$, so $r = \pm 2i$ and $y = A\cos 2x + B\sin 2x$.
? Find the constant that solves $y'' + 3y' + 2y = 10$. || = 5 || Try $y = k$: $2k = 10$.

# vectors | maths | 3 | Vectors, angles and correlation | 9 | all | regression2
why: Correlation is the cosine of an angle. Once you see it, a whole class of questions becomes a picture.
[none]
$a \cdot b = a_1b_1 + a_2b_2 + \cdots$
>> A vector is a list of numbers, and also an arrow. The dot product multiplies matching entries and adds. It measures how much two arrows agree.
[none]
$a \cdot b = |a|\,|b|\cos\theta$
>> The same number equals the two lengths times the cosine of the angle between them. Pointing the same way gives the most. At right angles it's zero.
[none]
Correlation $= \cos\theta$
>> Take two data series, subtract their averages, and treat them as arrows. The cosine of the angle between them is exactly their correlation.
[none]
A and B at 60°, B and C at 60°
A and C anywhere from 0° to 120°
>> That answers a classic. If A and B are sixty degrees apart, and so are B and C, then A and C can be anywhere between zero and one hundred and twenty degrees apart.
worked: Correlations of 0.8 and 0.6 with the same thing are angles of 36.9° and 53.1°. The two others can be 16.2° to 90° apart, so their correlation lies between $\cos 90° = 0$ and $\cos 16.2° = 0.96$. It can't be negative.
trap: Zero correlation means at right angles, not "unrelated". Curved relationships can also give a right angle.
? What is $(1, 2, 2) \cdot (2, 0, 1)$? || = 4 || $2 + 0 + 2 = 4$.
? What is the length of $(1, 2, 2)$? || = 3 || $\sqrt{1 + 4 + 4} = 3$.
? $A$ and $B$ have correlation 0.5, and so do $B$ and $C$. What is the lowest possible correlation of $A$ and $C$? || = -0.5 || Each angle is 60°, so at most 120° apart, and $\cos 120° = -0.5$.

# psd | maths | 3 | Positive matrices: which correlations are possible | 9 | all | linalg
why: A covariance matrix can't be any table of numbers. One test tells you if it could be real.
[none]
$\Var(w_1X + w_2Y) \ge 0$ **always**
>> The variance of any portfolio is zero or more. That simple fact puts a limit on which correlation tables can exist.
[none]
$w^T\Sigma w \ge 0$ for every $w$
>> In matrix form, w transpose sigma w is the portfolio variance. A matrix that never makes it negative is called positive semidefinite.
[none]
Test it: every **eigenvalue** $\ge 0$
or every leading determinant $> 0$
>> There are two quick tests. All the eigenvalues must be zero or more. Or, for a strictly positive matrix, every corner determinant from the top left must be positive.
[none]
$\rho = 0.9,\ 0.9,\ 0.1$: **impossible**
>> So three correlations of nought point nine, nought point nine and nought point one can't exist together. If A moves with B, and B with C, then A and C can't be strangers.
worked: For three assets with every correlation $\rho$, the determinant is $1 - 3\rho^2 + 2\rho^3 = (1 - \rho)^2(1 + 2\rho)$. It's zero or more only when $\rho \ge -1/2$. Three things can't all be strongly opposed to each other.
trap: A table can have sensible-looking entries and still be impossible. Check the whole matrix, not each pair.
? What is the lowest common correlation three assets can all have with each other? || = -0.5 || $(1 - \rho)^2(1 + 2\rho) \ge 0$ needs $\rho \ge -1/2$.
? What is the determinant of the matrix with 1s on the diagonal and 0.6 off it, 2 by 2? || = 0.64 || $1 - 0.36 = 0.64$.
? Can a covariance matrix have an eigenvalue of $-0.2$? || Yes ;; *No || Its eigenvector would be a portfolio with negative variance.

# martingales | prob | 3 | Martingales: fair games and stopping them | 10 | all | walks
why: If a game is fair at every step, no plan for when to stop makes it unfair. That one fact solves ruin problems in a line.
[none]
$E[M_{n+1} \mid \text{everything so far}] = M_n$
>> A martingale is a fair game. Whatever has happened so far, your expected wealth after the next step is what you hold now.
[none]
$S_n$ and $S_n^2 - n$ are both martingales
>> For a fair coin walk, the position is a martingale. So is its square minus the number of steps. The first gives you chances. The second gives you times.
[none]
$E[M_{\text{stop}}] = M_0$
>> The optional stopping theorem says the average at a sensible stopping time equals the start. Sensible means you're sure to stop, and your losses are limited along the way.
[none]
Start at 0, stop at $+3$ or $-2$
$3p - 2(1 - p) = 0$, so $p = \dfrac25$
>> Try it. You stop at plus three or minus two. The average must be zero, so three p minus two times one minus p is zero. The chance of finishing up is two fifths. Done.
worked: How long does that walk last? Use $S_n^2 - n$. Its average at the stop is 0, so $E[T] = E[S_T^2] = 9 \times \frac25 + 4 \times \frac35 = 6$. In general, for stops at $a$ and $-b$ the average time is $ab$.
trap: The rule needs limits. "Keep playing until I'm £1 up" always ends £1 up, not £0, because your possible losses on the way have no limit.
? A fair walk stops at $+5$ or $-3$. What is the chance it stops at $+5$? || = 3/8 ~0.001 || $5p - 3(1 - p) = 0$ gives $p = 3/8$.
? How many steps does that walk take on average? || = 15 || $ab = 5 \times 3 = 15$.
? You throw a die until the first six. The average number of throws is 6. What is the average total of all the throws? || = 21 || Wald's identity: $E[T] \times E[X] = 6 \times 3.5 = 21$.

# dpgames | prob | 5 | Games worth solving backwards | 10 | all | dp
why: "How much would you pay to play?" is usually a game you can stop. Solve it from the last decision backwards.
[none]
Value now $= \max(\text{stop},\ \text{average of carrying on})$
>> At every point in a game with a choice, you compare two numbers. What you'd get by stopping, and what you'd expect by carrying on. Take the larger.
[none]
Last go first, then the one before
>> You can't know the value of carrying on until you've solved what comes after. So start at the end, where there's no choice left, and work back.
[none]
**State:** the few numbers that matter
>> The skill is naming the state: the smallest set of facts that decides what happens next. In a card game it might be just how many reds and blacks are left.
[none]
The answer is a **rule**, not a number
>> What comes out is a rule for every state, such as stop on five or more. The price of the game is the value at the start.
worked: You may throw a die up to twice and keep the last throw, paid in pounds. One throw is worth £3.50. So on the first throw keep 4, 5 or 6 and throw again on 1, 2 or 3. The value is $\frac12 \times 5 + \frac12 \times 3.5 = £4.25$.
trap: Compare with the value of carrying on, not with the average of one throw. With more throws left, you should be fussier.
? In that game with up to three throws, what is the lowest first throw you should keep? || = 5 || The two-throw game is worth 4.25, so keep only 5 and 6.
? What is the three-throw game worth? || = 14/3 ~0.01 || $\frac26 \times 5.5 + \frac46 \times 4.25 = 1.8333 + 2.8333 = 4.6667$.
? A bag has 1 red and 1 black ball. You draw without replacement, winning £1 for red and losing £1 for black, and may stop at any time. What is the game worth? || = 0.5 || Red first (half the time): stop with £1. Black first: carry on to the red and finish at 0. Average £0.50.

# hitting | prob | 4 | Hitting times and the exponential martingale | 10 | all | brownian
why: "When will it reach the barrier?" drives stop-losses, defaults and barrier options. Brownian motion gives exact answers.
[none]
First time $B_t$ reaches $a$: $T_a$
>> The hitting time is the first moment the path touches a level. It's certain to happen for Brownian motion with no drift, but the average wait is infinite.
[none]
$P(T_a \le t) = 2P(B_t \ge a)$
>> The mirror trick gives the chance it happens by time t. Every path that ends above the level has a mirror twin that touched it and ended below, so double the simple chance.
[none]
$e^{\lambda B_t - \lambda^2t/2}$ is a martingale
>> With drift, use this exponential. It's a fair game for any lambda, and you can choose lambda to cancel whatever you don't want.
[none]
$P(\text{up } a \text{ before down } b) = \dfrac{1 - e^{2\mu b}}{e^{-2\mu a} - e^{2\mu b}}$
>> Choosing lambda to be minus two mu removes the time term. Then stopping at a level gives the chance of winning, even in a biased game.
worked: A position has drift $\mu = 0.1$ and volatility 1 a day. Ever falling to $-10$ has chance $e^{-2\mu b} = e^{-2} = 13.5\%$. Without drift the chance is 100%.
trap: Certain to happen isn't the same as happening soon. The hitting time of a driftless path has an infinite average.
? What is the chance that standard Brownian motion reaches 1 by time 1? Use $P(Z \ge 1) = 0.1587$. || = 0.3173 ~0.002 || $2 \times 0.1587 = 0.317$.
? A driftless path stops at $+2$ or $-6$. What is the chance it stops at $+2$? || = 0.75 || $6/(2 + 6) = 3/4$.
? With volatility 1, how long does that take on average? || = 12 || $ab = 2 \times 6 = 12$.

# bspde | markets | 4 | The Black-Scholes equation, line by line | 11 | all | blackscholes
why: Interviewers ask you to derive it. The argument is five lines: hold the option, short the right number of shares, and the risk vanishes.
[none]
Portfolio: $\Pi = V - \Delta S$
>> Hold one option and sell short delta shares. The whole derivation is choosing delta so that this portfolio has no risk.
[none]
$dV = V_t\,dt + V_S\,dS + \tfrac12\sigma^2S^2V_{SS}\,dt$
>> Itô's lemma gives the option's change. There's a time part, a share part, and the extra curvature part that ordinary calculus leaves out.
[none]
Choose $\Delta = V_S$ and the $dS$ terms **cancel**
>> Pick delta equal to the slope of the option value. The two share terms cancel exactly, and everything random has gone.
[none]
$V_t + \tfrac12\sigma^2S^2V_{SS} + rSV_S - rV = 0$
>> No risk means it must earn the bank's rate, or there'd be free money. Setting the two equal and tidying gives the Black-Scholes equation. The share's expected return is nowhere in it.
worked: Check that a share itself solves it. With $V = S$: $V_t = 0$, $V_S = 1$, $V_{SS} = 0$, so $0 + 0 + rS - rS = 0$. Cash $V = e^{rt}$ works as well: $re^{rt} + 0 + 0 - re^{rt} = 0$. Every tradable price must pass this test.
trap: The equation is the same for every option. What makes a call a call is the boundary condition: its payoff at expiry.
? Is $V = S^2$ a solution when $r = 0$ and $\sigma > 0$? || Yes ;; *No || $V_{SS} = 2$, so the left side is $\sigma^2S^2$, not zero. A payoff of $S^2$ gains value from volatility, so its price must depend on time.
? In the equation, which term shrinks a long option's value as time passes if $r = 0$? || $rSV_S$ ;; *$V_t$ ;; $\tfrac12\sigma^2S^2V_{SS}$ || With $r = 0$, $V_t = -\tfrac12\sigma^2S^2V_{SS}$. Theta is the rent paid for gamma.

# shuffle | algos | 5 | Shuffling, sampling and streams | 9 | all | binsearch
why: Shuffling a deck fairly is easy to get wrong, and picking a fair sample from an endless stream looks impossible until you see it.
[none]
For each place, swap with a random card **not yet placed**
>> To shuffle fairly, fill the places one at a time. For each place, choose at random from the cards that haven't been placed, and swap. Every order is then equally likely.
[none]
Swapping with *any* card is **not fair**
$3^3 = 27$ runs can't split evenly over $3! = 6$ orders
>> A tiny change breaks it. If each place swaps with any card at all, three cards give twenty-seven equally likely runs and six orders. Six doesn't divide twenty-seven, so it can't be fair.
[none]
Keep item $n$ with chance $1/n$
>> To pick one fair winner from a stream of unknown length, hold the first item. When the nth arrives, swap to it with chance one over n. At every moment, each item seen is equally likely to be held.
[none]
**Prove it by multiplying the survivals**
>> Why does it work? Item five is taken with chance a fifth, then survives six with five sixths, seven with six sevenths, and so on. Everything cancels to one over n.
worked: After 10 items, the chance you hold item 4 is $\frac14 \times \frac45 \times \frac56 \times \cdots \times \frac{9}{10} = \frac1{10}$. The fractions cancel in a chain, whatever item you choose.
trap: Sorting by random keys works. Sorting with a comparison that returns a random answer doesn't, and it's a common real bug.
? How many orders can 5 cards have? || = 120 || $5! = 120$.
? A stream has 20 items so far and you keep 3 of them fairly. What is the chance item 21 is taken in? || = 1/7 ~0.001 || Keep item $n$ with chance $3/n = 3/21$, then drop one of the three at random.
? For 4 cards, can the "swap with any card" shuffle be fair? || Yes ;; *No || $4^4 = 256$ equally likely runs over 24 orders, and 256/24 isn't a whole number.
`);
