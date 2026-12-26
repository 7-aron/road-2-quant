/* Chapter 3, first half: limits, derivatives, integrals and calculus methods. */
addDeep(String.raw`
@@ calculus
goal: Find a slope from nothing but algebra ;; Use the product, quotient and chain rules without a table ;; Differentiate awkward powers with logs
need: What a function is || $f(x) = x^2$ is a machine: put in 3, get 9. A graph shows every input along the bottom and its output as the height.
need: Straight-line slope || Slope is rise over run: $\dfrac{y_2 - y_1}{x_2 - x_1}$. A line from (1, 2) to (3, 8) has slope $6/2 = 3$.
# Slope of a curve
A straight line has one slope. A curve's slope keeps changing. To find it at one point, use two points and slide them together.
::graph tangent f=sq x=1 h=1.2 | The red line joins two points on the curve. Shrink the gap h and watch the slope settle on the slope of the curve itself.
::predict On $y = x^2$ at $x = 1$, what does the slope settle on as the gap shrinks? || 1 ;; *2 ;; It never settles || With a gap of $h$ the slope is $2 + h$, and $h$ is heading to 0.
::steps The slope of x² at any point
\text{slope} &= \dfrac{(x + h)^2 - x^2}{h} || Rise over run, with run $h$
&= \dfrac{x^2 + 2xh + h^2 - x^2}{h} || Multiply out the square
&= \dfrac{2xh + h^2}{h} || The $x^2$ terms cancel
&= 2x + h || Divide by $h$, which isn't zero yet
&\to 2x || Now let $h$ shrink to nothing
%% sp.diff(sp.Symbol('x')**2)==2*sp.Symbol('x')

::key The derivative
$$f'(x) = \lim_{h \to 0} \dfrac{f(x + h) - f(x)}{h}$$
It's written $f'(x)$ or $\dfrac{dy}{dx}$. Read it as "how fast $y$ changes for each unit of $x$, right now".
# The short list
Do the same algebra on other functions and you get a short table that's worth knowing cold.
- $x^n$ becomes $nx^{n-1}$. So $x^5 \to 5x^4$, and $\frac1x = x^{-1} \to -\frac1{x^2}$, and $\sqrt x \to \frac{1}{2\sqrt x}$.
- $\e^x$ becomes $\e^x$. It's the one curve whose height equals its slope.
- $\ln x$ becomes $\frac1x$.
- $\sin x$ becomes $\cos x$, and $\cos x$ becomes $-\sin x$.
- $a^x$ becomes $a^x\ln a$, because $a^x = \e^{x\ln a}$.
::graph slopes f=cube x=1.6 | A curve in blue, with its slope drawn in red. Where the blue curve is flat, the red one crosses zero.
# Three rules that build everything
::graph product d=0.5 | A rectangle with sides u and v. Grow both a little. Two strips are added, and one corner so small it stops mattering.
::steps The product rule, from the picture
\text{new area} &= (u + du)(v + dv) || Both sides grow
&= uv + u\,dv + v\,du + du\,dv || Multiply out
\text{change} &\approx \ca{u\,dv} + \cb{v\,du} || Two strips. The corner is tiny times tiny
(uv)' &= uv' + vu' || Divide by $dx$
::key Rules
**Product:** $(uv)' = u'v + uv'$
**Quotient:** $\left(\dfrac uv\right)' = \dfrac{u'v - uv'}{v^2}$
**Chain:** if $y = f(g(x))$ then $y' = f'(g(x)) \times g'(x)$. Outside first, then multiply by the inside's own slope.
::ex Chain rule || Differentiate $\e^{-x^2/2}$, the shape of the bell curve.
::steps
\text{outside} &: \e^u \to \e^u || Leave the exponential as it is
\text{inside} &: u = -\tfrac{x^2}{2} \to -x || The slope of the inside
y' &= -x\,\e^{-x^2/2} || Multiply them
%% sp.simplify(sp.diff(sp.exp(-sp.Symbol('x')**2/2))+sp.Symbol('x')*sp.exp(-sp.Symbol('x')**2/2))==0

? What is the slope of $x\ln x$ at $x = 1$? || = 1 || Product rule: $1 \times \ln x + x \times \frac1x = \ln x + 1$, which is 1 at $x = 1$.
# When the power has an x in it
$x^x$ is neither $x^n$ nor $a^x$, so no rule in the table fits. Take logs first.
::steps The slope of x to the x
y &= x^x || Name it
\ln y &= x\ln x || The power comes down
\dfrac{y'}{y} &= \ln x + 1 || Differentiate both sides. The left uses the chain rule
y' &= x^x(\ln x + 1) || Multiply by $y$
%% sp.simplify(sp.diff(sp.Symbol('x',positive=True)**sp.Symbol('x',positive=True))-sp.Symbol('x',positive=True)**sp.Symbol('x',positive=True)*(sp.log(sp.Symbol('x',positive=True))+1))==0

::ex A tower of logs || Differentiate $y = (\ln x)^{x}$ for $x > 1$.
::steps
\ln y &= x\ln(\ln x) || Logs first
\dfrac{y'}{y} &= \ln(\ln x) + x \cdot \dfrac{1}{\ln x} \cdot \dfrac1x || Product rule, then the chain rule on $\ln(\ln x)$
y' &= (\ln x)^x\left[\ln(\ln x) + \dfrac{1}{\ln x}\right] || Tidy and multiply back
%% (lambda x:near(sp.diff(sp.log(x)**x,x).subs(x,3).evalf(),(log(3)**3)*(log(log(3))+1/log(3))))(sp.Symbol('x'))

::trap
$\frac{d}{dx}\e^{3x}$ is $3\e^{3x}$, not $\e^{3x}$. Forgetting the inside's slope is the most common slip in any calculus question.
::fill Your turn
? The slope of $x^3$ at $x = 2$? = 12 || $3x^2 = 12$.
? The slope of $\e^{5x}$ at $x = 0$? = 5 || $5\e^{0}$.
? The slope of $x^2\e^x$ at $x = 0$? = 0 || $2x\e^x + x^2\e^x$ is 0 there.
? The slope of $\ln(1 + x^2)$ at $x = 1$? = 1 || $\frac{2x}{1 + x^2} = \frac22$.

@@ maxmin
goal: Find and test the best point of a function ;; Compare two powers without a calculator ;; Turn a word problem into one variable
# Flat points, then the bend
::graph slopes f=cube x=1 | Two flat points: one hilltop and one valley. The red slope curve falls through zero at the hill and rises through zero at the valley.
::steps A full example
f(x) &= x^3 - 6x^2 + 9x + 2 || Find its highs and lows
f'(x) &= 3x^2 - 12x + 9 || Differentiate
&= 3(x - 1)(x - 3) || Factorise. Flat at $x = 1$ and $x = 3$
f''(x) &= 6x - 12 || Differentiate again
f''(1) &= -6 < 0 || Bends down: a local maximum, height 6
f''(3) &= 6 > 0 || Bends up: a local minimum, height 2
%% (lambda x:[sp.solve(sp.diff(x**3-6*x**2+9*x+2)),1-6+9+2,27-54+27+2])(sp.Symbol('x'))==[[1,3],6,2]

::predict On $0 \le x \le 5$, where is that function largest? || At $x = 1$ ;; *At $x = 5$ ;; At $x = 3$ || $f(5) = 125 - 150 + 45 + 2 = 22$, well above the hilltop at 6. **Always compare the ends.**
If $f'' = 0$ the test says nothing. Look at the sign of $f'$ on each side instead. For $x^4$ the slope goes from minus to plus, so it's a minimum. For $x^3$ it's plus on both sides, so it's neither.
# Which is bigger?
::ex No calculator || Which is larger, $5^6$ or $6^5$?
Take logs and move each number to its own side: compare $6\ln5$ with $5\ln6$, which is the same as comparing $\dfrac{\ln5}{5}$ with $\dfrac{\ln6}{6}$. So study one function.
::steps The function behind every a^b against b^a
g(x) &= \dfrac{\ln x}{x} || Put each number through this
g'(x) &= \dfrac{\frac1x \cdot x - \ln x}{x^2} = \dfrac{1 - \ln x}{x^2} || Quotient rule
g'(x) &= 0 \text{ at } x = \e || Peak at $\e \approx 2.718$
x > \e &: g \text{ falls} || Negative slope from there on
g(5) &> g(6) || Both are past the peak
5^6 &> 6^5 || $15625$ against $7776$
%% 5**6>6**5 and 5**6==15625 and 6**5==7776

So for two numbers above $\e$, **the smaller base with the bigger power wins**. If one is below $\e$ you need more care: $2^3 < 3^2$, and $2^4 = 4^2$.
? Which is larger, $9^{10}$ or $10^9$? || *$9^{10}$ ;; $10^9$ || Both are above $\e$, so the smaller base wins.
# Word problems
::ex Shortest time across a beach || A lifeguard at the water's edge sees a swimmer 30 m along the shore and 40 m out. They run at 5 m/s and swim at 2 m/s. How far should they run before diving in?
::steps
T(x) &= \dfrac{x}{5} + \dfrac{\sqrt{(30 - x)^2 + 40^2}}{2} || Run $x$, then swim straight
T'(x) &= \dfrac15 - \dfrac{30 - x}{2\sqrt{(30-x)^2 + 1600}} = 0 || Chain rule on the square root
\sin\theta &= \dfrac{30 - x}{\sqrt{(30-x)^2 + 1600}} = \dfrac25 || $\theta$ is the angle of the swim from straight out
30 - x &= \dfrac{40 \times 2}{\sqrt{21}} \approx 17.5 || If $\sin\theta = \frac25$ then $\tan\theta = \frac{2}{\sqrt{21}}$
x &\approx 12.5\ \text{m} || Run 12.5 metres, then swim
%% near(30-80/sqrt(21),12.54,.01)

The answer is $\frac{\sin\theta}{2} = \frac{1}{5}$, the same law that bends light in water. Light also takes the fastest path.
::fill Your turn
? What $x > 0$ makes $x^2 + \frac{16}{x}$ smallest? = 2 || $2x = 16/x^2$ gives $x^3 = 8$.
? What's that smallest value? = 12 || $4 + 8$.
? What is the largest value of $x\e^{-x}$, to 3 decimal places? = 0.368 ~0.001 || $\e^{-x}(1 - x) = 0$ at $x = 1$, and the height is $1/\e$.

@@ lhopital
goal: Recognise the seven unclear forms ;; Use L'Hôpital's rule legally ;; Turn powers and products into fractions first
# Why a ratio of zeros can be anything
As $x \to 0$: $\frac{2x}{x} \to 2$, $\frac{x^2}{x} \to 0$ and $\frac{x}{x^2} \to \infty$. All three are "0 over 0". So the form tells you nothing, and only the speed matters.
::steps Where the rule comes from
f(a) = g(a) &= 0 || Both vanish at $a$
f(a + h) &\approx f(a) + f'(a)h = f'(a)h || Near $a$, a smooth curve is its tangent line
g(a + h) &\approx g'(a)h || Same for the bottom
\dfrac{f(a+h)}{g(a+h)} &\approx \dfrac{f'(a)\,h}{g'(a)\,h} = \dfrac{f'(a)}{g'(a)} || $h$ cancels, and the slopes are left
::key L'Hôpital's rule
If $\dfrac{f(x)}{g(x)}$ heads to $\dfrac00$ or $\dfrac{\pm\infty}{\pm\infty}$, then
$$\lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)}$$
whenever the limit on the right exists. You can repeat it as long as the form is still unclear.
::ex Twice || Find $\lim_{x \to 0} \dfrac{1 - \cos x}{x^2}$.
::steps
\text{form} &: \tfrac00 || Allowed
&\to \dfrac{\sin x}{2x} || Differentiate top and bottom separately
\text{form} &: \tfrac00 || Still unclear, so again
&\to \dfrac{\cos x}{2} \to \dfrac12 || Now it's clear
%% sp.limit((1-sp.cos(sp.Symbol('x')))/sp.Symbol('x')**2,sp.Symbol('x'),0)==sp.Rational(1,2)

# Who wins at infinity
::graph growth n=3 w=14 | A power divided by an exponential. Raise the power as high as you like. The curve climbs for a while, then the exponential always wins.
::steps Why exponentials beat powers
\dfrac{x^n}{\e^x} &\to \dfrac{nx^{n-1}}{\e^x} || Each use of the rule lowers the power by 1
&\to \cdots \to \dfrac{n!}{\e^x} || After $n$ uses the top is a constant
&\to 0 || And the bottom still grows
::key The order of growth
$\ln x \ll x^{0.01} \ll x \ll x^2 \ll \e^{x} \ll x!$ as $x \to \infty$.
# Products, powers and differences
Rewrite first. $0 \times \infty$ becomes a fraction by moving one factor underneath. $1^\infty$, $0^0$ and $\infty^0$ need logs.
::ex x ln x near zero || Find $\lim_{x \to 0^+} x\ln x$, then $\lim_{x \to 0^+} x^x$.
::steps
x\ln x &= \dfrac{\ln x}{1/x} || Now it's $-\infty$ over $\infty$
&\to \dfrac{1/x}{-1/x^2} = -x || Differentiate each part
&\to 0 || So $x\ln x \to 0$
x^x &= \e^{x\ln x} \to \e^0 = 1 || Undo the log
%% sp.limit(sp.Symbol('x',positive=True)*sp.log(sp.Symbol('x',positive=True)),sp.Symbol('x',positive=True),0)==0

::ex Continuous compounding || Why does $\left(1 + \frac rn\right)^n$ go to $\e^r$?
::steps
\ln y &= n\ln\left(1 + \tfrac rn\right) || Take logs
&= \dfrac{\ln(1 + ru)}{u},\quad u = \tfrac1n \to 0 || Rewrite as a fraction: now $\frac00$
&\to \dfrac{r/(1 + ru)}{1} \to r || Differentiate in $u$
y &\to \e^r || So £1 at 5%, compounded every instant, becomes $\e^{0.05}$
%% near((1+.05/1e6)**1e6,exp(.05),1e-6)

? What is $\lim_{x \to 0} \frac{\sin 5x}{\sin 2x}$? || = 2.5 || $\frac{5\cos 5x}{2\cos 2x} \to \frac52$.
::trap
Check the form **every** time. $\lim_{x \to 1}\frac{x^2 + 1}{x + 1}$ is just $\frac22 = 1$. Using the rule would give 2, which is wrong.
::fill Your turn
? $\lim_{x \to 0}\frac{\e^x - 1 - x}{x^2}$? = 0.5 || Twice: $\frac{\e^x - 1}{2x}$, then $\frac{\e^x}{2}$.
? $\lim_{x \to \infty} x^{1/x}$? = 1 || $\ln y = \frac{\ln x}{x} \to 0$.
? $\lim_{x \to 1}\frac{x^{10} - 1}{x - 1}$? = 10 || $\frac{10x^9}{1}$ at 1.

@@ integrals
goal: See an integral as an area and as a running total ;; Integrate by substitution and by parts ;; Handle the few tricks interviewers like
need: The basic table backwards || $\int x^n dx = \frac{x^{n+1}}{n+1}$ (unless $n = -1$), $\int \frac1x dx = \ln|x|$, $\int \e^{ax}dx = \frac{\e^{ax}}{a}$, $\int\cos x\,dx = \sin x$, $\int \sin x\,dx = -\cos x$. Add a constant $C$ when there are no limits.
# Area, cut into strips
::graph riemann f=sq n=5 | Rectangles under a curve. With more strips the total closes in on the true area.
$\int_a^b f(x)\,dx$ is the limit of that total: height $f(x)$ times width $dx$, added up. Area below the axis counts as negative.
# Why slopes and areas undo each other
::graph ftc x=2 | The blue curve with the area up to x shaded, and that area drawn as its own red curve. The blue height is always the slope of the red curve.
::steps The fundamental theorem in three lines
A(x) &= \int_0^x f(t)\,dt || The area so far
A(x + h) - A(x) &\approx f(x) \times h || Move on by $h$ and you add one thin strip
A'(x) &= f(x) || Divide by $h$. The area's growth rate is the height

So to find an area, find any function whose slope is $f$ and subtract: $\int_a^b f = F(b) - F(a)$.
# Substitution: the chain rule backwards
Look for a piece whose slope is also there as a factor.
::steps A bell-curve integral
I &= \int_0^2 x\,\e^{-x^2/2}\dd x || The inside is $-x^2/2$, and its slope $-x$ is sitting outside
u &= \tfrac{x^2}{2},\quad du = x\,dx || Swap $x\,dx$ for $du$
x = 0 \to u = 0,&\quad x = 2 \to u = 2 || Change the limits as well
I &= \int_0^2 \e^{-u}\dd u || Much simpler
&= \left[-\e^{-u}\right]_0^2 = 1 - \e^{-2} \approx 0.865 || Top minus bottom
%% near(si.quad(lambda x:x*exp(-x*x/2),0,2)[0],1-exp(-2),1e-9)

# By parts: the product rule backwards
::key Integration by parts
$$\int u\,v'\dd x = uv - \int u'\,v\dd x$$
Choose $u$ to be the part that gets simpler when you differentiate it: logs first, then powers of $x$.
::steps The average of an exponential wait
\int_0^\infty x\,\lambda\e^{-\lambda x}\dd x &: \ u = x,\ v' = \lambda\e^{-\lambda x} || $x$ gets simpler
u' = 1,&\quad v = -\e^{-\lambda x} || Differentiate one, integrate the other
&= \left[-x\,\e^{-\lambda x}\right]_0^\infty + \int_0^\infty \e^{-\lambda x}\dd x || The bracket is 0 at both ends
&= \dfrac1\lambda || One simple integral left
%% near(si.quad(lambda x:x*2*exp(-2*x),0,50)[0],.5,1e-6)

::ex The log on its own || Find $\int \ln x\,dx$.
There's no product, so invent one: $1 \times \ln x$. With $u = \ln x$ and $v' = 1$: $x\ln x - \int x \cdot \frac1x\,dx = x\ln x - x + C$.
# Three tricks worth owning
::steps Partial fractions
\dfrac{1}{x(x + 1)} &= \dfrac Ax + \dfrac B{x+1} || Split a product on the bottom
1 &= A(x + 1) + Bx || Multiply up
x = 0:\ A = 1,&\quad x = -1:\ B = -1 || Choose the $x$ that kills one term
\int_1^\infty \dfrac{dx}{x(x+1)} &= \left[\ln\dfrac{x}{x+1}\right]_1^\infty = \ln 2 || $0 - \ln\frac12$
%% near(si.quad(lambda x:1/x/(x+1),1,np.inf)[0],log(2),1e-7)

::ex The famous secant || $\int \sec x\,dx$ looks hopeless. Multiply top and bottom by $\sec x + \tan x$.
The top becomes $\sec^2x + \sec x\tan x$, which is exactly the slope of the bottom. So the integral is $\ln|\sec x + \tan x| + C$. Nobody expects you to invent that trick. They want to see that you recognise "slope over itself integrates to a log".
%% near(si.quad(lambda x:1/math.cos(x),0,1)[0],log(1/math.cos(1)+math.tan(1)),1e-9)
::ex Symmetry || Find $\int_0^{\pi/2} \dfrac{\cos x}{\sin x + \cos x}\,dx$.
Call it $I$. Replace $x$ with $\frac\pi2 - x$: sine and cosine swap, so $I$ also equals $\int \frac{\sin x}{\sin x + \cos x}$. Add the two: $2I = \int_0^{\pi/2}1\,dx = \frac\pi2$, so $I = \frac\pi4$.
%% near(si.quad(lambda x:math.cos(x)/(math.sin(x)+math.cos(x)),0,pi/2)[0],pi/4,1e-9)
::fill Your turn
? $\int_0^1 6x^2\,dx$? = 2 || $[2x^3]_0^1$.
? $\int_1^{\e} \frac{\ln x}{x}\,dx$? = 0.5 || $u = \ln x$ gives $\int_0^1 u\,du$.
? $\int_0^\infty x\,\e^{-x}\,dx$? = 1 || By parts, the mean of an exponential with rate 1.
? $\int_{-3}^{3} x^3\cos x\,dx$? = 0 || An odd function on a balanced range cancels.

@@ intapps
goal: Set up a volume by naming one slice ;; Turn a story with a changing rate into an integral ;; Find an average, with or without a condition
# Volumes by slices
::graph slices z=0.5 | Two pipes of radius 1 crossing at right angles. At every height, the overlap is a square. Slide the height and watch the square change.
::ex Crossing pipes || Two round pipes of radius $r$ meet at right angles. What volume do they share?
It looks like a horrible shape. But cut it flat at height $z$. Each pipe shows a strip of width $2\sqrt{r^2 - z^2}$, and the strips cross in a square.
::steps
\text{half-width at height } z &= \sqrt{r^2 - z^2} || Pythagoras in the circular end
A(z) &= \left(2\sqrt{r^2 - z^2}\right)^2 = 4(r^2 - z^2) || Area of the square slice
V &= \int_{-r}^{r} 4(r^2 - z^2)\dd z || Add up the slices
&= 4\left[r^2z - \dfrac{z^3}{3}\right]_{-r}^{r} = 4\left(2r^3 - \dfrac{2r^3}{3}\right) || Top minus bottom
&= \dfrac{16}{3}r^3 || No $\pi$ anywhere
%% near(si.quad(lambda z:4*(1-z*z),-1,1)[0],16/3,1e-9)

A neat check: a ball of radius $r$ fits inside, and every slice of the ball is a circle inside the square, covering $\frac\pi4$ of it. So the volume is $\frac4\pi \times \frac43\pi r^3 = \frac{16}3r^3$. Same answer.
# Rates that change
::ex When did the queue start? || A help desk opens at 9:00. Calls had been building up at a steady rate since some earlier time. The desk clears the backlog at a speed that is slower the longer the queue has been growing: at time $t$ hours after the build-up began, it clears $k/t$ per hour. Between 9 and 10 it clears twice as much as between 10 and 11. When did the build-up begin?
::steps
\text{started } x \text{ hours before 9} &: \text{unknown } x || Name it
\int_x^{x+1}\dfrac kt\dd t &= 2\int_{x+1}^{x+2}\dfrac kt\dd t || Work done in each hour
\ln\dfrac{x+1}{x} &= 2\ln\dfrac{x+2}{x+1} || $k$ cancels
(x+1)^3 &= x(x+2)^2 || Combine the logs and clear fractions
x^3 + 3x^2 + 3x + 1 &= x^3 + 4x^2 + 4x || Expand
x^2 + x - 1 &= 0 || Tidy
x &= \dfrac{-1 + \sqrt5}{2} \approx 0.618 || About 37 minutes, so it began at 8:23
%% near((lambda x:log((x+1)/x)-2*log((x+2)/(x+1)))((5**.5-1)/2),0,1e-12)

::predict A rate falls steadily from 10 a minute to 0 over 6 minutes. How much arrives in total? || 60 ;; *30 ;; 10 || The area of a triangle: $\frac12 \times 6 \times 10$.
# Averages are integrals
::steps The average size of a normal, if it's positive
X &\sim N(0, 1) || Find $E[X \mid X > 0]$
\int_0^\infty x\,\dfrac{1}{\sqrt{2\pi}}\e^{-x^2/2}\dd x &= \dfrac{1}{\sqrt{2\pi}}\int_0^\infty \e^{-u}\dd u || Substitute $u = x^2/2$
&= \dfrac{1}{\sqrt{2\pi}} \approx 0.399 || That's $E[X \text{ and } X > 0]$
P(X > 0) &= \dfrac12 || By symmetry
E[X \mid X > 0] &= \dfrac{0.399}{0.5} = \sqrt{\dfrac2\pi} \approx 0.798 || Divide by the chance of the condition
%% near(sqrt(2/pi),.798)

Remember 0.8. It's also $E|X|$, the average size of a normal move, and it's why an at-the-money option is worth about $0.4\sigma S\sqrt T$.
? A stock's daily moves are normal with standard deviation 1.5%. What's the average size of a move, in percent? || = 1.2 ~0.02 || $0.8 \times 1.5 = 1.2$.
::fill Your turn
? The region under $y = x$ from 0 to 3 spins round the $x$ axis. Its volume is what number times $\pi$? = 9 || $\int_0^3 \pi x^2dx = 9\pi$, a cone.
? What is the average value of $x^2$ on $0 \le x \le 3$? = 3 || $\frac13\int_0^3x^2dx = \frac93$.
? A tank fills at $2t$ litres a minute. How many minutes to reach 49 litres? = 7 || $t^2 = 49$.

@@ multivar
goal: Read a partial derivative as a slice ;; Use the chain rule with several paths ;; Tell a peak from a saddle
# One slope per direction
::graph surface f=bowl x=1 y=-0.5 | A height over a floor. Two slices run through the marked point, one along each direction. Their slopes are the two partial derivatives.
For $f(x, y)$, the partial $\frac{\partial f}{\partial x}$ is the ordinary slope with $y$ **frozen**. Treat $y$ like the number 7.
::steps f = x²y + 3y²
\dfrac{\partial f}{\partial x} &= 2xy || $y$ is a constant, and $3y^2$ vanishes
\dfrac{\partial f}{\partial y} &= x^2 + 6y || Now $x$ is the constant
\dfrac{\partial^2 f}{\partial y\,\partial x} &= 2x || Differentiate the first by $y$
\dfrac{\partial^2 f}{\partial x\,\partial y} &= 2x || The other order gives the same, for any smooth function
%% (lambda x,y:sp.diff(x**2*y+3*y**2,x,y)==2*x)(*sp.symbols('x y'))

# Small moves add up
::key The total change
$$df \approx \frac{\partial f}{\partial x}dx + \frac{\partial f}{\partial y}dy$$
This is how a desk explains its profit: so much from the share price, so much from volatility, so much from time.
::ex Explaining a profit || An option's value depends on share price $S$ and volatility $\sigma$, with $\frac{\partial V}{\partial S} = 0.6$ and $\frac{\partial V}{\partial\sigma} = 0.25$ per point. The share rises 2 and volatility falls 3 points. What's the change?
$0.6 \times 2 + 0.25 \times (-3) = 1.2 - 0.75 = +0.45$.
# The chain rule with two paths
If $x$ and $y$ both depend on $t$, then $t$ reaches $f$ by two routes. Multiply along each route and add the routes.
::steps f = xy with x = t², y = t³
\dfrac{df}{dt} &= \dfrac{\partial f}{\partial x}\dfrac{dx}{dt} + \dfrac{\partial f}{\partial y}\dfrac{dy}{dt} || Two routes from $t$ to $f$
&= y(2t) + x(3t^2) || Fill in each piece
&= 2t^4 + 3t^4 = 5t^4 || Check: $f = t^5$, whose slope is $5t^4$
? $f = x^2 + y^2$ with $x = 3t$ and $y = 4t$. What is $\frac{df}{dt}$ at $t = 1$? || = 50 || $2x \cdot 3 + 2y \cdot 4 = 18 + 32$. Or $f = 25t^2$.
# Peaks, valleys and saddles
::graph surface f=saddle x=0.6 y=0.6 | A saddle. Along one direction the middle is a low point, and along the other it's a high point. Both slopes are zero there, yet it's neither.
::key The second-derivative test
At a point where both partials are zero, let $D = f_{xx}f_{yy} - f_{xy}^2$.
$D > 0$ and $f_{xx} > 0$: a minimum. $D > 0$ and $f_{xx} < 0$: a maximum. $D < 0$: a saddle.
::steps Test f = x² + xy + y² − 3x
f_x &= 2x + y - 3 = 0 || Flat in $x$
f_y &= x + 2y = 0 || Flat in $y$, so $x = -2y$
-4y + y &= 3 || Substitute into the first
y = -1,&\quad x = 2 || The only flat point
D &= 2 \times 2 - 1^2 = 3 > 0 || And $f_{xx} = 2 > 0$, so it's a minimum
f(2, -1) &= 4 - 2 + 1 - 6 = -3 || The lowest value
%% (2*2-1-3,2-2,4-2+1-6)==(0,0,-3)

::predict $f = x^2 + 4xy + y^2$ curves upwards along both axes. Is (0, 0) a minimum? || Yes ;; *No, it's a saddle || $D = 2 \times 2 - 4^2 = -12$. Walk along $y = -x$ and $f = -2x^2$, which goes down. Good along each axis isn't good everywhere.
# Double integrals
$\iint f\,dx\,dy$ is the volume under a surface. Do the inside one first, treating the other letter as fixed.
::steps The chance that X + Y < 1 with density 4xy on the unit square
P &= \int_0^1\left(\int_0^{1-x} 4xy\dd y\right)dx || For each $x$, $y$ runs up to $1 - x$
&= \int_0^1 2x(1-x)^2\dd x || Inside: $4x \cdot \frac{y^2}{2}$ at $1 - x$
&= \int_0^1 (2x - 4x^2 + 2x^3)\dd x || Expand
&= 1 - \dfrac43 + \dfrac12 = \dfrac16 || Integrate each term
%% near(si.dblquad(lambda y,x:4*x*y,0,1,0,lambda x:1-x)[0],1/6,1e-8)

::fill Your turn
? $f = x^3y$. What is $\frac{\partial f}{\partial x}$ at (1, 2)? = 6 || $3x^2y$.
? And $\frac{\partial f}{\partial y}$ there? = 1 || $x^3$.
? Estimate $f(1.01, 2.02) - f(1, 2)$. = 0.08 ~0.001 || $6 \times 0.01 + 1 \times 0.02$.

@@ polar
goal: Switch to polar coordinates and keep the extra r ;; Prove the normal curve's area is 1 ;; Spot problems with round symmetry
# Rings, not squares
::graph rings r=1 | A disc cut into thin rings. Each ring unrolls into a strip as long as its circumference. That's where the extra r comes from.
Any point can be given by its distance $r$ from the centre and its angle $\theta$: $x = r\cos\theta$, $y = r\sin\theta$, so $x^2 + y^2 = r^2$.
::steps The size of one small patch
\text{one side} &= dr || Step outwards
\text{other side} &= r\,d\theta || An arc of angle $d\theta$ at distance $r$
\text{area} &= r\,dr\,d\theta || Nearly a rectangle
\text{check: disc} &= \int_0^{2\pi}\!\!\int_0^R r\dd r\dd\theta = 2\pi\dfrac{R^2}{2} = \pi R^2 || The area of a circle, as it should be
# The bell curve's constant
::graph surface f=bell x=0.8 y=0.8 | The curve squared: a round hill. Its height depends only on the distance from the centre, so rings are the natural way to cut it.
::steps Gauss's trick
I &= \int_{-\infty}^{\infty}\e^{-x^2/2}\dd x || No ordinary antiderivative exists
I^2 &= \int\e^{-x^2/2}\dd x\int\e^{-y^2/2}\dd y || Use a different letter for the second copy
&= \iint \e^{-(x^2+y^2)/2}\dd x\dd y || Multiply the exponentials: add the powers
&= \int_0^{2\pi}\!\!\int_0^\infty \e^{-r^2/2}\,r\dd r\dd\theta || Polar coordinates, with the extra $r$
&= 2\pi\int_0^\infty \e^{-u}\dd u || Substitute $u = r^2/2$, $du = r\,dr$
&= 2\pi || The integral is 1
I &= \sqrt{2\pi} \approx 2.507 || So dividing by $\sqrt{2\pi}$ makes the total area 1
%% near(si.quad(lambda x:exp(-x*x/2),-20,20)[0],sqrt(2*pi),1e-9)

::predict What is $\int_{-\infty}^\infty \e^{-(x - 7)^2/2}dx$? || Smaller, because it's shifted ;; *Exactly the same, $\sqrt{2\pi}$ || Sliding a curve sideways doesn't change its area.
# Completing the square
Any quadratic in an exponent is a shifted bell curve. This one step is behind Black-Scholes, moment generating functions and Bayesian updating.
::steps The average of e to a normal
E[\e^{tX}] &= \int \dfrac{1}{\sqrt{2\pi}}\e^{tx - x^2/2}\dd x || $X \sim N(0,1)$
tx - \tfrac{x^2}{2} &= -\tfrac12(x^2 - 2tx) || Take out $-\frac12$
&= -\tfrac12(x - t)^2 + \tfrac{t^2}{2} || Add and subtract $t^2$ inside
E[\e^{tX}] &= \e^{t^2/2}\int\dfrac{1}{\sqrt{2\pi}}\e^{-(x-t)^2/2}\dd x || Pull out what doesn't depend on $x$
&= \e^{t^2/2} || The rest is a bell curve centred at $t$, with area 1
%% near(si.quad(lambda x:exp(.7*x-x*x/2)/sqrt(2*pi),-30,30)[0],exp(.245),1e-8)

? What is $E[\e^{2X}]$ for a standard normal $X$, to 2 decimal places? || = 7.39 ~0.02 || $\e^{2^2/2} = \e^2$.
# Distance from the centre
::ex A dart || Your dart lands at $(X, Y)$, both independent standard normals. What's the chance it lands within distance 1 of the centre?
::steps
P(R \le 1) &= \dfrac{1}{2\pi}\int_0^{2\pi}\!\!\int_0^1 \e^{-r^2/2}\,r\dd r\dd\theta || The joint density in polar form
&= \int_0^{1/2}\e^{-u}\dd u || $\theta$ gives $2\pi$, which cancels
&= 1 - \e^{-1/2} \approx 0.393 || So more than half of all darts miss the unit disc
%% near(1-exp(-.5),.3935)

Read backwards, this is a recipe for making normal random numbers: pick $R^2/2$ from an exponential and $\theta$ at random. It's called the Box-Muller method, and you'll use it in Chapter 7.
::fill Your turn
? $\int_{-\infty}^\infty\e^{-x^2/2}dx \big/ \int_0^\infty\e^{-x^2/2}dx$? = 2 || The curve is symmetric.
? $\iint \e^{-(x^2+y^2)}dx\,dy$ over the whole plane is what number times $\pi$? = 1 || $2\pi\int_0^\infty r\e^{-r^2}dr = \pi$.
? With that dart, what's the average of $R^2$? = 2 || $E[X^2] + E[Y^2] = 1 + 1$.

@@ taylor
goal: Build a Taylor series from slopes ;; Say how wrong an approximation can be ;; Use the five series that matter
need: Factorials || $n! = n(n-1)\cdots2 \times 1$, so $4! = 24$, and $0! = 1$.
# Match the slopes
You want a polynomial that hugs a curve near a point. So match its height there, then its slope, then its bend, and carry on.
::graph taylor f=exp n=2 x=1.5 | A curve and its Taylor polynomial. Raise the highest power and watch the good stretch widen.
::steps Where the factorials come from
p(x) &= c_0 + c_1x + c_2x^2 + c_3x^3 + \cdots || Unknown numbers
p(0) &= c_0 || So $c_0 = f(0)$
p'(0) &= c_1 || So $c_1 = f'(0)$
p''(0) &= 2c_2 || Differentiating $x^2$ twice leaves 2. So $c_2 = \frac{f''(0)}{2}$
p'''(0) &= 3 \cdot 2\,c_3 || So $c_3 = \frac{f'''(0)}{3!}$, and so on
::key Taylor's formula
$$f(a + h) = f(a) + f'(a)h + \frac{f''(a)}{2!}h^2 + \cdots + \frac{f^{(n)}(a)}{n!}h^n + R_n$$
The error is $R_n = \dfrac{f^{(n+1)}(c)}{(n+1)!}h^{n+1}$ for some $c$ between $a$ and $a + h$. It looks like the next term.
# Five to know by heart
- $\e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots$
- $\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots$
- $\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots$
- $\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$ for $-1 < x \le 1$
- $(1 + x)^p = 1 + px + \frac{p(p-1)}{2}x^2 + \cdots$ for $|x| < 1$
::graph taylor f=ln n=5 x=1.6 | Some series only work near the centre. Past x = 1 the polynomial for ln(1 + x) gets worse as you add terms.
::ex Head arithmetic || Estimate $\sqrt{26}$, and bound the error.
::steps
\sqrt{26} &= 5\sqrt{1 + 0.04} || Pull out the nearest square
&\approx 5\left(1 + \tfrac12(0.04)\right) = 5.1 || First-order term, $p = \frac12$
\text{next term} &= 5 \times \left(-\tfrac18\right)(0.04)^2 = -0.001 || $\frac{p(p-1)}2 = -\frac18$
\sqrt{26} &\approx 5.099 || True value 5.09902
%% near(sqrt(26),5.099,1e-4)

::predict You estimate $\e^{0.1}$ as 1.1. How big is the error, roughly? || About 0.1 ;; About 0.05 ;; *About 0.005 || The next term is $\frac{0.1^2}{2} = 0.005$. The true value is 1.10517.
# Imaginary powers
Put $ix$ into the series for $\e^x$, where $i^2 = -1$. The powers of $i$ cycle through $i, -1, -i, 1$.
::steps Euler's formula
\e^{ix} &= 1 + ix - \tfrac{x^2}{2!} - i\tfrac{x^3}{3!} + \tfrac{x^4}{4!} + \cdots || Substitute
&= \left(1 - \tfrac{x^2}{2!} + \cdots\right) + i\left(x - \tfrac{x^3}{3!} + \cdots\right) || Collect real and imaginary parts
&= \cos x + i\sin x || Recognise both series
\e^{i\pi/2} &= i || Put $x = \frac\pi2$
i^i &= \left(\e^{i\pi/2}\right)^i = \e^{-\pi/2} \approx 0.208 || An imaginary power of an imaginary number is real
%% near((1j**1j).real,exp(-pi/2),1e-12)

# A useful inequality
::ex Bernoulli || Show that $(1 + x)^n \ge 1 + nx$ for $x > -1$ and whole $n \ge 1$.
By induction: true for $n = 1$. Then $(1 + x)^{n+1} \ge (1 + nx)(1 + x) = 1 + (n+1)x + nx^2 \ge 1 + (n+1)x$. The first step multiplied by $1 + x$, which is allowed because it's positive. In words: compound interest always beats simple interest.
::fill Your turn
? Use two terms to estimate $\ln 1.06$. = 0.06 || $\ln(1 + x) \approx x$.
? Include the next term. = 0.0582 ~0.0001 || $0.06 - 0.0018$.
? Estimate $1.02^{10}$ with the first three terms. = 1.218 || $1 + 0.2 + 45 \times 0.0004$.
? What is the coefficient of $x^4$ in $\e^x$? = 1/24 || $1/4!$.

@@ newton
goal: Trap a root and squeeze it ;; Run Newton's method by hand and know when it fails ;; Find an implied volatility
# Bisection: slow and certain
::graph bisect n=0 | Keep the half where the sign changes. Each step halves what you don't know.
::steps How many steps?
\text{width after } n &= \dfrac{b - a}{2^n} || Halved each time
\dfrac{1}{2^n} &< 10^{-6} || Say you start with width 1 and want six decimals
n &> 6 \times \log_2 10 \approx 6 \times 3.32 || Take logs
n &= 20 || About 3.3 steps per digit
%% 2**20>1e6>2**19

# Newton: slide down the tangent
::graph newton f=sq s=6 n=1 | From each guess, follow the tangent to the axis. That crossing is the next guess. Drag the start and add steps.
::steps The formula
\text{tangent at } x_n &: \ y = f(x_n) + f'(x_n)(x - x_n) || A line through the point
0 &= f(x_n) + f'(x_n)(x_{n+1} - x_n) || Where does it hit zero?
x_{n+1} &= x_n - \dfrac{f(x_n)}{f'(x_n)} || Rearrange
::ex Square roots by averaging || Use it on $f(x) = x^2 - a$.
::steps
x_{n+1} &= x - \dfrac{x^2 - a}{2x} || The slope is $2x$
&= \tfrac12\left(x + \dfrac ax\right) || Average your guess with $a$ divided by your guess
a = 7,\ x_0 = 3 &\to 2.6667 || $\frac12(3 + 2.3333)$
&\to 2.64583 || True value 2.645751
&\to 2.645752 || Correct digits roughly double each time
%% (lambda f:near(f(f(f(3))),sqrt(7),2e-6))(lambda x:(x+7/x)/2)

::steps Why the digits double
0 = f(r) &= f(x) + f'(x)(r - x) + \tfrac12 f''(c)(r - x)^2 || Taylor around the guess, at the true root $r$
r - \left(x - \dfrac{f(x)}{f'(x)}\right) &= -\dfrac{f''(c)}{2f'(x)}(r - x)^2 || Divide by $f'(x)$ and rearrange
\text{new error} &\approx K \times (\text{old error})^2 || An error of 0.01 becomes about 0.0001
# When Newton breaks
::graph newton f=bad n=3 | A curve that flattens out on both sides. From a start too far away, each step overshoots more than the last.
::predict You start Newton at a point where the curve is nearly flat. What happens? || It converges faster ;; It stays put ;; *It jumps far away || You divide by the slope, and a tiny slope makes a giant step.
The **secant** method avoids needing a derivative. It uses the line through the last two guesses: $x_{n+1} = x_n - f(x_n)\frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}$. It's a little slower than Newton, with the error raised to about the power 1.6 each step.
# The one you'll use at work
::ex Implied volatility || A 6-month call at strike 100 costs 6.50. The share is 100 and the rate is 0. What volatility does that imply?
::steps
f(\sigma) &= \text{BS}(\sigma) - 6.50 || Find where this is zero
f'(\sigma) &= \text{vega} = S\sqrt T\,\varphi(d_1) \approx 28.1 || The slope is vega
\sigma_0 &= 0.20:\ \text{BS} = 5.637 || First guess
\sigma_1 &= 0.20 + \dfrac{6.50 - 5.637}{28.1} = 0.2307 || One Newton step
\text{BS}(0.2307) &= 6.501 || Already right to a tenth of a penny
%% near(bs(100,100,.2,.5),5.637) and near(bs(100,100,.2307,.5),6.501,2e-3)

It works so well because an option's price is nearly a straight line in volatility near the money. Far from the money, vega is tiny, so real systems fall back on bisection.
::say
"I'd bracket the root first so I can't lose it. Then I'd use Newton inside the bracket, and take a bisection step whenever Newton tries to leave it."
::fill Your turn
? One Newton step for $x^3 = 10$ from $x = 2$? Give 3 decimal places. = 2.167 ~0.001 || $2 - \frac{8 - 10}{12}$.
? A bracket of width 8. How many bisections to get below 0.01? = 10 || $8/2^{10} = 0.0078$.
? If Newton's error is 0.001 and $K = 1$, about what is the next error? = 0.000001 ~0.0000001 || It squares.

@@ lagrange
goal: See why gradients line up at the best point ;; Solve constrained problems with the recipe ;; Read the multiplier as a price
# Two curves that just touch
::graph lagrange t=3 | The rings are equal heights and the line is the rule. Slide along the line. The best point is where a ring only just touches it.
If the ring **crossed** the line, you could step along the line to a better ring. So at the best point they must touch, which means their straight-across directions agree: $\nabla f = \lambda\nabla g$.
::key The recipe
To optimise $f(x, y)$ subject to $g(x, y) = c$:
Write $L = f - \lambda(g - c)$. Set $\frac{\partial L}{\partial x} = \frac{\partial L}{\partial y} = \frac{\partial L}{\partial\lambda} = 0$. Solve, then compare the candidates.
::ex Nearest point on a plane || How far is the origin from the plane $2x + 3y + 6z = 14$?
::steps
L &= x^2 + y^2 + z^2 - \lambda(2x + 3y + 6z - 14) || Minimise the squared distance. It's easier and has the same best point
2x &= 2\lambda,\quad 2y = 3\lambda,\quad 2z = 6\lambda || Set each slope to zero
x = \lambda,&\quad y = \tfrac32\lambda,\quad z = 3\lambda || So the point lies along $(2, 3, 6)$, straight out from the plane
2\lambda + \tfrac92\lambda + 18\lambda &= 14 || Put them into the rule
\lambda &= \tfrac{4}{7} || $24.5\lambda = 14$
\text{distance} &= \sqrt{\lambda^2\left(1 + \tfrac94 + 9\right)} = \tfrac47 \times \tfrac72 = 2 || $\sqrt{12.25} = 3.5$
%% near(14/sqrt(4+9+36),2,1e-12)

In general the distance from the origin to $ax + by + cz = d$ is $\dfrac{|d|}{\sqrt{a^2 + b^2 + c^2}}$. Here that's $\frac{14}{7}$.
? How far is the origin from $x + 2y + 2z = 12$? || = 4 || $12/3$.
# The safest portfolio
::ex Minimum variance || Asset 1 has volatility 10% and asset 2 has 20%. They're uncorrelated. Weights add to 1. What mix has the least risk?
::steps
L &= 0.01w_1^2 + 0.04w_2^2 - \lambda(w_1 + w_2 - 1) || Variance, with the budget rule
0.02w_1 &= \lambda,\quad 0.08w_2 = \lambda || Slopes to zero
w_1 &= 4w_2 || Divide one by the other
w_1 = 0.8,&\quad w_2 = 0.2 || They add to 1
\text{variance} &= 0.0064 + 0.0016 = 0.008 || Volatility 8.9%, below either asset alone
%% near(sqrt(.01*.64+.04*.04),.0894,1e-4)

With no correlation, weights are always proportional to $\frac{1}{\sigma^2}$.
# The multiplier is a price
$\lambda$ equals the gain in the best value for one more unit of $c$. In economics it's called a shadow price. If a trading desk maximises profit under a risk limit, $\lambda$ is what an extra £1 of risk limit is worth.
::predict A firm's best profit under a budget of £100k has $\lambda = 1.3$. Should it borrow £1k more at a cost of £1.10 per £1? || *Yes ;; No || Each extra pound brings about £1.30 and costs £1.10.
# Highest entropy, for the curious
Which distribution on the six faces of a die is the least committal? Maximise $-\sum p_i\ln p_i$ with $\sum p_i = 1$. The slopes give $-\ln p_i - 1 = \lambda$, the same for every $i$. So every $p_i$ is equal: the fair die.
::fill Your turn
? Largest $xy$ with $2x + y = 12$? = 18 || $y = 2\lambda$ and $x = \lambda$, so $x = 3$, $y = 6$.
? Three uncorrelated assets each with volatility 30%, equal weights. What is the portfolio volatility in percent? = 17.3 ~0.1 || $30/\sqrt3$.
? A rectangle inside a circle of radius 5 has what largest area? = 50 || It's a square with diagonal 10.

@@ odes
goal: Read an equation about change ;; Solve by separating, substituting and with an integrating factor ;; Check a solution in one line
need: Undoing a log || If $\ln y = 3t + C$ then $y = \e^{3t + C} = A\e^{3t}$, where $A = \e^C$ is just another constant.
# A field of slopes
$\frac{dy}{dt} = -y$ doesn't tell you $y$. It tells you which way you're heading from wherever you are. Draw that arrow at every point and a solution is a path that follows the arrows.
::graph ode eq=decay c=2 | Every tick mark is the slope the equation demands there. Drag the starting height, and one curve follows the arrows.
# Separate the letters
::steps Growth and decay
\dfrac{dy}{dt} &= ky || Change is proportional to size
\dfrac{dy}{y} &= k\,dt || Put every $y$ on the left and every $t$ on the right
\ln|y| &= kt + C || Integrate both sides
y &= A\e^{kt} || Undo the log
y(0) &= A || The starting value fixes $A$
::ex Growth with a ceiling || $\frac{dy}{dt} = y(1 - y)$, starting at 0.1. Where does it go, and when does it pass a half?
::steps
\dfrac{dy}{y(1-y)} &= dt || Separate
\left(\dfrac1y + \dfrac1{1-y}\right)dy &= dt || Partial fractions
\ln\dfrac{y}{1-y} &= t + C || Integrate. Mind the minus sign in the second log
\dfrac{y}{1 - y} &= \tfrac19\e^{t} || At $t = 0$: $\frac{0.1}{0.9} = \frac19$
y = \tfrac12 &: \ \e^t = 9,\ t = \ln 9 \approx 2.20 || And as $t \to \infty$, $y \to 1$
%% near(log(9),2.197)

::graph ode eq=logistic c=0.3 | Growth that slows as it nears its ceiling. Whatever positive height you start from, it ends at 1.
# Make it separable
If the right-hand side depends only on the ratio $y/x$, let $v = y/x$, so $y = vx$ and $\frac{dy}{dx} = v + x\frac{dv}{dx}$.
::steps dy/dx = (x + y)/x with y(1) = 2
v + x\dfrac{dv}{dx} &= 1 + v || The right side is $1 + y/x$
x\dfrac{dv}{dx} &= 1 || $v$ cancels
v &= \ln x + C || Separate and integrate
y &= x\ln x + Cx || Put $v = y/x$ back
y &= x\ln x + 2x || $y(1) = C = 2$
%% (lambda x:sp.simplify(sp.diff(x*sp.log(x)+2*x,x)-(x+x*sp.log(x)+2*x)/x))(sp.Symbol('x',positive=True))==0

# The integrating factor
For $y' + p(t)\,y = q(t)$, multiply by something that turns the left side into one derivative.
::key First-order linear
Multiply by $\mu = \e^{\int p\,dt}$. Then $(\mu y)' = \mu q$. Integrate, and divide by $\mu$.
::steps A rate that's pulled to a level
r' &= a(b - r) || The heart of the Vasicek model
r' + ar &= ab || Standard form, so $p = a$
\mu &= \e^{at} || The integrating factor
(\e^{at}r)' &= ab\,\e^{at} || The product rule, backwards
\e^{at}r &= b\,\e^{at} + C || Integrate
r(t) &= b + (r_0 - b)\e^{-at} || Divide by $\e^{at}$ and use $r(0) = r_0$
%% (lambda t,a,b,r0:sp.simplify(sp.diff(b+(r0-b)*sp.exp(-a*t),t)-a*(b-(b+(r0-b)*sp.exp(-a*t)))))(*sp.symbols('t a b r0'))==0

::graph ode eq=revert c=-2 | Pulled towards a level. The gap shrinks by the same share every unit of time.
::predict A rate of 6% is pulled towards 3% with $a = \ln 2$ a year. Where is it in one year, on average? || 3% ;; *4.5% ;; 5.5% || The gap of 3% halves each year.
::fill Your turn
? $y' = 3y$ with $y(0) = 2$. What is $y(1)$, to 1 decimal place? = 40.2 ~0.1 || $2\e^3$.
? $y' = 2t$ with $y(0) = 1$. What is $y(3)$? = 10 || $t^2 + 1$.
? $y' + 2y = 10$. What level does $y$ settle at? = 5 || Set $y' = 0$.

@@ odes2
goal: Turn an equation with y'' into a quadratic ;; Know the three cases and why ;; Add a particular solution
need: Complex roots || $x^2 + 4 = 0$ gives $x = \pm2i$, where $i^2 = -1$. In general $\frac{-b \pm \sqrt{b^2 - 4c}}{2}$ is complex when $b^2 < 4c$.
# One guess solves it
::steps Try an exponential
y'' + by' + cy &= 0 || Constant $b$ and $c$, and 0 on the right
y &= \e^{rx} || Guess
y' = r\e^{rx},&\quad y'' = r^2\e^{rx} || Each derivative brings down an $r$
(r^2 + br + c)\,\e^{rx} &= 0 || Substitute
r^2 + br + c &= 0 || $\e^{rx}$ is never zero, so the quadratic must be
::graph oscill b=0.6 c=4 | A weight on a spring. b is friction and c is stiffness. Raise the friction and watch it go from ringing, to just settling, to creeping back.
::key The three cases
**Two real roots:** $y = A\e^{r_1x} + B\e^{r_2x}$
**One repeated root:** $y = (A + Bx)\e^{rx}$
**Complex roots $\alpha \pm i\beta$:** $y = \e^{\alpha x}(A\cos\beta x + B\sin\beta x)$
::steps Why the repeated root needs an x
y &= x\e^{rx} || Test it
y' = (1 + rx)\e^{rx},&\quad y'' = (2r + r^2x)\e^{rx} || Product rule, twice
y'' + by' + cy &= \left[(r^2 + br + c)x + (2r + b)\right]\e^{rx} || Collect the $x$ terms
&= 0 || The first bracket is 0 because $r$ is a root. The second is 0 because a repeated root is $r = -\frac b2$
::ex Two start values || Solve $y'' + 2y' + 5y = 0$, $y(0) = 3$, $y'(0) = 1$.
::steps
r &= \dfrac{-2 \pm \sqrt{4 - 20}}{2} = -1 \pm 2i || So $\alpha = -1$ and $\beta = 2$
y &= \e^{-x}(A\cos 2x + B\sin 2x) || Fading waves
y(0) &= A = 3 || The first start value
y'(0) &= -A + 2B = 1 || Product rule at $x = 0$
B &= 2 || So $y = \e^{-x}(3\cos2x + 2\sin2x)$
%% (lambda x:[sp.simplify(sp.diff(f,x,2)+2*sp.diff(f,x)+5*f) for f in [sp.exp(-x)*(3*sp.cos(2*x)+2*sp.sin(2*x))]]==[0])(sp.Symbol('x'))

::predict For $y'' + by' + 9y = 0$, which $b$ settles fastest without ringing? || 0 ;; 3 ;; *6 || The repeated root needs $b^2 = 4 \times 9$. Less friction rings and more is sluggish.
# Something on the right
Find **any one** solution of the full equation, then add the general solution of the version with 0. Guess the same type as the right side: a constant for a constant, a line for a line, an exponential for an exponential.
::steps y'' − y = 2x
\text{zero version} &: \ A\e^x + B\e^{-x} || $r^2 = 1$
\text{try } y_p &= mx + k || The right side is a line
0 - (mx + k) &= 2x || Substitute: $y_p'' = 0$
m = -2,&\quad k = 0 || Match each power
y &= A\e^x + B\e^{-x} - 2x || Add the two parts
# Powers instead of exponentials
Options with no expiry lead to $\frac12\sigma^2S^2V'' + rSV' - rV = 0$. The powers of $S$ match the derivatives, so guess $V = S^p$.
::steps
\tfrac12\sigma^2p(p-1) + rp - r &= 0 || Every term has $S^p$, so cancel it
(p - 1)\left(\tfrac12\sigma^2p + r\right) &= 0 || Factorise
p = 1 \ \text{ or }\ p &= -\dfrac{2r}{\sigma^2} || So $V = AS + BS^{-2r/\sigma^2}$
%% (lambda p,s,r:sp.expand(s**2*p*(p-1)/2+r*p-r-(p-1)*(s**2*p/2+r)))(*sp.symbols('p s r'))==0

That's the price of anything that pays at a barrier with no time limit. You'll meet it again in Chapter 6.
::fill Your turn
? $y'' - 5y' + 6y = 0$. What is the smaller root? = 2 || $(r-2)(r-3)$.
? $y'' + 9y = 0$. One full wave takes $2\pi/\beta$. What is $\beta$? = 3 || $r = \pm3i$.
? $y'' + y' + 2y = 8$. What constant solves it? = 4 || $2k = 8$.
`);
