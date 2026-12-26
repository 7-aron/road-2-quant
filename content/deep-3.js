/* Chapter 3, second half: linear algebra. */
addDeep(String.raw`
@@ vectors
goal: Compute lengths, angles and projections ;; Read correlation as the cosine of an angle ;; Bound a missing correlation
need: Cosine of an angle || In a right-angled triangle, $\cos\theta$ is the side next to the angle over the longest side. $\cos0° = 1$, $\cos60° = 0.5$, $\cos90° = 0$, $\cos120° = -0.5$, $\cos180° = -1$.
# Two readings of one number
::graph dot a=10 b=65 | Turn either arrow. The dot product is one length times the shadow the other casts on it. It's positive, zero or negative as the angle passes 90°.
::steps Why the entries give the angle
|a - b|^2 &= |a|^2 + |b|^2 - 2|a||b|\cos\theta || The cosine rule on the triangle made by $a$, $b$ and $a - b$
|a - b|^2 &= \sum(a_i - b_i)^2 || Pythagoras, entry by entry
&= \sum a_i^2 + \sum b_i^2 - 2\sum a_ib_i || Expand each square
\sum a_ib_i &= |a||b|\cos\theta || Compare the two lines
::ex Angle between two arrows || Find the angle between $(1, 2, 2)$ and $(4, 0, 3)$.
The dot product is $4 + 0 + 6 = 10$ and the lengths are 3 and 5. So $\cos\theta = \frac{10}{15} = \frac23$ and $\theta \approx 48.2°$.
%% near(math.degrees(math.acos(2/3)),48.19,.01)

# Correlation is an angle
Take $n$ days of returns on two shares and subtract each one's average. Now each share is an arrow in $n$-dimensional space.
::steps
\text{Cov}(X, Y) &= \tfrac1n\sum x_iy_i = \tfrac1n\,x \cdot y || Averages already removed
\sigma_X &= \tfrac{1}{\sqrt n}|x|,\quad \sigma_Y = \tfrac1{\sqrt n}|y| || Standard deviation is length
\rho &= \dfrac{\text{Cov}(X,Y)}{\sigma_X\sigma_Y} = \dfrac{x \cdot y}{|x||y|} = \cos\theta || The $n$s cancel
So "uncorrelated" means at right angles, and "perfectly correlated" means pointing the same way.
::graph threecorr p=0.6 q=0.8 | The angles to X are fixed by two correlations. Z can sit anywhere on its cone, so the third angle runs from the difference to the sum.
::key The third correlation
If $\rho_{XY} = \cos\alpha$ and $\rho_{XZ} = \cos\beta$, then $\rho_{YZ}$ lies between $\cos(\alpha + \beta)$ and $\cos(\alpha - \beta)$. That is
$$\rho_{XY}\rho_{XZ} \pm \sqrt{(1 - \rho_{XY}^2)(1 - \rho_{XZ}^2)}$$
::ex Two funds that both track oil || Fund Y has correlation 0.9 with oil and fund Z has 0.7. How low can their own correlation be?
::steps
0.9 \times 0.7 &= 0.63 || The middle of the range
\sqrt{(1 - 0.81)(1 - 0.49)} &= \sqrt{0.0969} = 0.311 || The half-width
0.63 - 0.311 &= 0.319 || The lowest it can be
0.63 + 0.311 &= 0.941 || The highest
%% near(.63-sqrt(.19*.51),.3187)

::predict X is positively correlated with Y, and Y with Z. Must X and Z be positively correlated? || Yes ;; *No || Two angles of 70° can add to 140°, whose cosine is negative. It's only forced if $\rho_{XY}^2 + \rho_{YZ}^2 > 1$.
# Projection: the shadow
::steps The closest point on a line
\text{closest point} &= t\,a || Some multiple of $a$
(b - ta) \cdot a &= 0 || The gap must be at right angles to the line
t &= \dfrac{a \cdot b}{a \cdot a} || Solve for $t$
In finance, let $b$ be your position and $a$ a hedge. Then $t$ is the hedge ratio, and what's left, $b - ta$, is the risk you can't remove. In statistics it's the regression slope. **One picture, three subjects.**
::fill Your turn
? $(3, -1, 2) \cdot (2, 4, -1)$? = 0 || $6 - 4 - 2$, so they're at right angles.
? Correlations of 0.6 and 0.6 to the same index. What's the lowest possible correlation between the two? = -0.28 || $0.36 - 0.64$.
? Project $b = (4, 2)$ on $a = (1, 1)$. What is $t$? = 3 || $6/2$.

@@ linsys
goal: Solve a system by elimination and see LU inside it ;; Derive least squares from right angles ;; Say when QR is the better tool
need: Matrix times vector || Each entry of $Ax$ is a row of $A$ dotted with $x$. $\begin{pmatrix}1 & 2\\3 & 4\end{pmatrix}\begin{pmatrix}5\\6\end{pmatrix} = \begin{pmatrix}17\\39\end{pmatrix}$.
# Elimination, with a memory
::steps Solve 2x + y = 5, 6x + 4y = 17
\text{row 2} - 3 \times \text{row 1} &: \ y = 2 || Remove $x$ from the second row. Remember the 3
2x + 2 &= 5 || Put $y$ back into row 1
x &= 1.5 || Done
Now write down what you did. The leftovers form an upper triangle $U$, and the multipliers form a lower triangle $L$:
$$\begin{pmatrix}2 & 1\\6 & 4\end{pmatrix} = \underbrace{\begin{pmatrix}1 & 0\\3 & 1\end{pmatrix}}_{L}\underbrace{\begin{pmatrix}2 & 1\\0 & 1\end{pmatrix}}_{U}$$
%% (np.array([[1,0],[3,1]])@np.array([[2,1],[0,1]])==np.array([[2,1],[6,4]])).all()

Once you have $L$ and $U$, any new right-hand side takes two quick passes: solve $Lz = b$ from the top, then $Ux = z$ from the bottom. The determinant comes free: multiply the diagonal of $U$, here $2 \times 1 = 2$.
::predict Factorising costs about $\frac23n^3$ steps and each new right side costs about $2n^2$. For 1,000 equations and 100 different right sides, which dominates? || *The one factorisation ;; The 100 solves || $\frac23 \times 10^9$ against $100 \times 2 \times 10^6 = 2 \times 10^8$. That's why you factorise once and reuse.
# Too many equations: least squares
::graph lsq m=0.2 c=2.5 s=1 | Move the line. Each square's side is one miss. Try to make the total area as small as you can.
With more points than unknowns, $Xb = y$ has no exact answer. So choose $b$ to make the miss $e = y - Xb$ as short as possible.
::steps Right angles give the answer
\text{the best } Xb &\text{ is the shadow of } y || The nearest point in the space the columns of $X$ can reach
X^T(y - Xb) &= 0 || So the miss is at right angles to every column
X^TXb &= X^Ty || Multiply out. These are the **normal equations**
b &= (X^TX)^{-1}X^Ty || If the columns aren't copies of each other
::steps By hand: points (0, 1), (1, 3), (2, 4)
X &= \begin{pmatrix}1 & 0\\1 & 1\\1 & 2\end{pmatrix},\quad y = \begin{pmatrix}1\\3\\4\end{pmatrix} || A column of ones for the intercept
X^TX &= \begin{pmatrix}3 & 3\\3 & 5\end{pmatrix},\quad X^Ty = \begin{pmatrix}8\\11\end{pmatrix} || Dot the columns
3b_0 + 3b_1 = 8,&\quad 3b_0 + 5b_1 = 11 || Two equations
b_1 = 1.5,&\quad b_0 = \tfrac76 || Subtract them to get $2b_1 = 3$
%% np.allclose(np.polyfit([0,1,2],[1,3,4],1),[1.5,7/6])

# What the regression assumes
- The truth is a straight line plus noise.
- The noise averages 0, whatever the inputs are.
- Its size is steady, and one miss doesn't predict the next.
- No input is an exact mix of the others.
- For exact small-sample tests, the noise is normal.
If the first two hold, the slopes are right on average. If the third fails, the slopes are still right on average but the quoted error bars are wrong.
# QR: the steadier way
Write $X = QR$, where $Q$ has columns of length 1 at right angles, and $R$ is upper triangular.
::steps
X^TXb &= X^Ty || Normal equations
R^TQ^TQRb &= R^TQ^Ty || Substitute $X = QR$
R^TRb &= R^TQ^Ty || $Q^TQ = I$
Rb &= Q^Ty || Cancel $R^T$. Then solve from the bottom up
Why bother? Forming $X^TX$ squares the matrix's sensitivity to rounding. If the inputs are nearly copies of each other, that loses twice as many digits. QR never forms it, so it's what regression software uses.
::say
"For a square system I'd use LU. If the matrix is symmetric and positive definite, Cholesky, at half the cost. For least squares, QR. I'd almost never compute an inverse."
::fill Your turn
? In $LU$ for $\begin{pmatrix}4 & 2\\8 & 7\end{pmatrix}$, what multiplier goes in $L$? = 2 || Row 2 minus 2 times row 1.
? And the bottom-right entry of $U$? = 3 || $7 - 2 \times 2$.
? So what's the determinant? = 12 || $4 \times 3$.

@@ linalg
goal: Read a matrix as a stretch ;; Find eigenvalues by hand and check them two ways ;; Use eigenvalues to take large powers
# What a matrix does
::graph matmap a=2 b=1 c=1 d=2 | A matrix moves every point. The unit square becomes a parallelogram, whose area is the determinant. The two marked directions don't turn, they only stretch.
::key Determinant, 2 by 2
$$\det\begin{pmatrix}a & b\\c & d\end{pmatrix} = ad - bc$$
It's the factor by which areas grow. If it's 0, the square is squashed flat and the matrix can't be undone.
::steps A 3 by 3, along the top row
\det\begin{pmatrix}2 & 0 & 1\\1 & 3 & 0\\0 & 1 & 4\end{pmatrix} &= 2\begin{vmatrix}3 & 0\\1 & 4\end{vmatrix} - 0 + 1\begin{vmatrix}1 & 3\\0 & 1\end{vmatrix} || Signs go plus, minus, plus. Cross out each entry's row and column
&= 2(12) + 1(1) = 25 || Small determinants
%% round(np.linalg.det(np.array([[2,0,1],[1,3,0],[0,1,4]])))==25

Useful facts: $\det(AB) = \det A\det B$, $\det A^T = \det A$, $\det A^{-1} = \frac1{\det A}$. Swapping two rows flips the sign.
# Directions that don't turn
An eigenvector satisfies $Av = \lambda v$: the matrix only stretches it, by the eigenvalue $\lambda$.
::steps Eigenvalues of (2 1; 1 2)
(A - \lambda I)v &= 0 || Move $\lambda v$ across
\det(A - \lambda I) &= 0 || A non-zero $v$ needs the matrix to squash something flat
(2 - \lambda)^2 - 1 &= 0 || The 2 by 2 determinant
\lambda &= 3 \text{ or } 1 || $2 - \lambda = \pm1$
\lambda = 3:\ -v_1 + v_2 &= 0 || So $v = (1, 1)$
\lambda = 1:\ v_1 + v_2 &= 0 || So $v = (1, -1)$, at right angles to the first
%% sorted(np.linalg.eigvalsh([[2,1],[1,2]]))==[1.0,3.0] or np.allclose(np.linalg.eigvalsh([[2,1],[1,2]]),[1,3])

::key Two free checks
The eigenvalues **add** to the trace (the sum of the diagonal): $3 + 1 = 2 + 2$.
They **multiply** to the determinant: $3 \times 1 = 4 - 1$.
::predict A 3 by 3 covariance matrix has trace 10, determinant 0 and one eigenvalue 7. What are the others? || 1.5 and 1.5 ;; *3 and 0 || They multiply to 0, so one is 0. They add to 10, so the other is 3. One direction has no risk at all: the assets are redundant.
::steps The eigenvalues of an equal-correlation matrix
A &= (1 - \rho)I + \rho\,J || $J$ is all ones, $n$ by $n$
J(1, 1, \dots, 1)^T &= n(1, \dots, 1)^T || So $J$ has eigenvalue $n$ once, and 0 for the rest
\lambda_1 &= 1 - \rho + n\rho = 1 + (n-1)\rho || The market direction: everything together
\lambda_{2,\dots,n} &= 1 - \rho || Everything else
%% np.allclose(np.linalg.eigvalsh(.7*np.eye(4)+.3*np.ones((4,4))),[.7,.7,.7,1.9])

# Powers made easy
If $A$ has a full set of eigenvectors, put them in the columns of $V$ and the eigenvalues on the diagonal of $D$. Then $A = VDV^{-1}$.
::steps
A^2 &= VDV^{-1}VDV^{-1} = VD^2V^{-1} || The middle cancels
A^n &= VD^nV^{-1} || Every power works the same way
A^{10}\ \text{for}\ \begin{pmatrix}2 & 1\\1 & 2\end{pmatrix} &: \ \tfrac12\begin{pmatrix}3^{10} + 1 & 3^{10} - 1\\3^{10} - 1 & 3^{10} + 1\end{pmatrix} || $3^{10}$ in one direction and $1^{10}$ in the other
%% (np.linalg.matrix_power(np.array([[2,1],[1,2]]),10)==np.array([[(3**10+1)//2,(3**10-1)//2],[(3**10-1)//2,(3**10+1)//2]])).all()

This is why the biggest eigenvalue rules in the long run, and why Markov chains settle down.
For a **symmetric** matrix, all eigenvalues are real and the eigenvectors are at right angles, so $V^{-1} = V^T$. Covariance matrices are symmetric. Their eigenvectors are independent sources of risk, which is what PCA reports.
? A covariance matrix has eigenvalues 8, 1.5 and 0.5. What share of total variance does the first component explain? || = 0.8 || $8/10$.
::fill Your turn
? $\det\begin{pmatrix}5 & 2\\3 & 4\end{pmatrix}$? = 14 || $20 - 6$.
? What's the larger eigenvalue of that matrix? = 7 || They add to 9 and multiply to 14: 7 and 2.
? $\det(2A)$ for a 3 by 3 matrix with $\det A = 5$? = 40 || Each of 3 rows doubles: $2^3 \times 5$.

@@ psd
goal: Say what positive semidefinite means and why variance forces it ;; Test a matrix three ways ;; Repair an impossible correlation matrix
# One rule from portfolios
::steps Portfolio variance as a matrix
\Var(w_1X_1 + w_2X_2) &= w_1^2\sigma_1^2 + 2w_1w_2\sigma_{12} + w_2^2\sigma_2^2 || Expand the square
&= \begin{pmatrix}w_1 & w_2\end{pmatrix}\begin{pmatrix}\sigma_1^2 & \sigma_{12}\\\sigma_{12} & \sigma_2^2\end{pmatrix}\begin{pmatrix}w_1\\w_2\end{pmatrix} || The same thing as rows times columns
w^T\Sigma w &\ge 0\ \text{for every } w || A variance is never negative
::graph quadform c=0.8 | The value of wᵀAw in every direction. While it stays above the floor in all of them, the matrix could be a covariance matrix. Push the off-diagonal entry too far and it dips below zero.
::key Positive semidefinite
A symmetric matrix $A$ is positive semidefinite if $x^TAx \ge 0$ for every $x$. Equivalently: every eigenvalue is at least 0. Equivalently: $A = BB^T$ for some matrix $B$.
It's positive **definite** if the value is strictly above 0 for every $x \ne 0$.
::steps Why eigenvalues settle it
A &= VDV^T || A symmetric matrix has right-angled eigenvectors
x^TAx &= (V^Tx)^TD(V^Tx) || Group the terms
&= \lambda_1z_1^2 + \lambda_2z_2^2 + \cdots || With $z = V^Tx$, which can be anything
&\ge 0\ \text{always}\iff\text{every } \lambda_i \ge 0 || If one were negative, point $x$ along it
# The quick test for three correlations
::steps
\det\begin{pmatrix}1 & a & b\\a & 1 & c\\b & c & 1\end{pmatrix} &= 1 + 2abc - a^2 - b^2 - c^2 || Expand along the top row
a = 0.9,\ b = 0.2,\ c = 0.8 &: \ 1 + 0.288 - 0.81 - 0.04 - 0.64 || Substitute
&= -0.202 || Negative, so this table is impossible
%% near(np.linalg.det(np.array([[1,.9,.2],[.9,1,.8],[.2,.8,1]])),-.202,1e-9)

::predict 50 assets all have the same correlation with each other. What's the lowest it could be? || −1 ;; −0.5 ;; *About −0.02 || The eigenvalue $1 + 49\rho$ must be at least 0, so $\rho \ge -\frac1{49}$. A crowd can't all disagree with each other.
? For 5 assets with equal pairwise correlation, what's the lowest value? || = -0.25 || $1 + 4\rho \ge 0$.
# Why it goes wrong in practice
Real correlation tables break when each pair is estimated from different dates, when a trader types in a "stressed" number by hand, or when there are more assets than days of data. The last gives zero eigenvalues: with 60 days and 200 shares, at least 140 directions show no risk at all, which an optimiser will happily pile into.
::steps The simplest repair
A &= VDV^T || Find the eigenvalues
\lambda_i &\to \max(\lambda_i,\ \varepsilon) || Lift the negative ones to a small positive number
A' &= VD'V^T || Rebuild
\rho'_{ij} &= \dfrac{A'_{ij}}{\sqrt{A'_{ii}A'_{jj}}} || Rescale so the diagonal is 1 again
::say
"Before I use a correlation matrix I check its smallest eigenvalue. If it's negative, some portfolio has negative variance, so I'd ask where the numbers came from, not just patch them."
::fill Your turn
? Smallest eigenvalue of $\begin{pmatrix}1 & 0.7\\0.7 & 1\end{pmatrix}$? = 0.3 || $1 \pm 0.7$.
? $\begin{pmatrix}4 & c\\c & 9\end{pmatrix}$ is a covariance matrix. What's the largest possible $c$? = 6 || $36 - c^2 \ge 0$.
? With correlations $a = b = 0.8$, what's the lowest possible $c$? = 0.28 || $0.64 - 0.36$.

@@ covmat
goal: Turn volatilities and correlations into a covariance matrix ;; Compute a Cholesky factor by hand ;; Make correlated random numbers
# Building the matrix
::steps
\Sigma_{ij} &= \rho_{ij}\sigma_i\sigma_j || Each entry
\sigma = (20\%, 30\%),\ \rho = 0.5 &: \ \Sigma = \begin{pmatrix}0.04 & 0.03\\0.03 & 0.09\end{pmatrix} || $0.5 \times 0.2 \times 0.3 = 0.03$
w = (0.6, 0.4) &: \ \Sigma w = \begin{pmatrix}0.036\\0.054\end{pmatrix} || Rows times $w$
w^T\Sigma w &= 0.0216 + 0.0216 = 0.0432 || Half the risk comes from each
\sigma_p &= 20.8\% || Square root
%% near(sqrt(.36*.04+2*.24*.03+.16*.09),.2078,1e-4)

That third line is worth remembering. $w_i(\Sigma w)_i$ is asset $i$'s share of the variance, and the shares add up exactly. It's how a risk report says who is using the risk budget.
# The square root of a matrix
::key Cholesky
A positive definite $\Sigma$ can be written $\Sigma = LL^T$ with $L$ lower triangular.
If $z$ holds independent standard normals, then $x = Lz$ has covariance $\Sigma$.
::steps Why that works
\text{Cov}(Lz) &= E[Lz\,z^TL^T] || Averages are zero
&= L\,E[zz^T]\,L^T || $L$ isn't random, so it comes out
&= L\,I\,L^T = \Sigma || Independent standard normals have covariance $I$
::graph chol r=0.8 | A round cloud of independent points, sheared by L into a correlated one. Slide the correlation and watch the shear.
::steps Do it by hand
\begin{pmatrix}l_{11} & 0\\l_{21} & l_{22}\end{pmatrix}\begin{pmatrix}l_{11} & l_{21}\\0 & l_{22}\end{pmatrix} &= \begin{pmatrix}1 & \rho\\\rho & 1\end{pmatrix} || Match entries, top left first
l_{11}^2 = 1 &\Rightarrow l_{11} = 1 || First entry
l_{21}l_{11} = \rho &\Rightarrow l_{21} = \rho || Second
l_{21}^2 + l_{22}^2 = 1 &\Rightarrow l_{22} = \sqrt{1 - \rho^2} || Third
x_1 = z_1,&\quad x_2 = \rho z_1 + \sqrt{1 - \rho^2}\,z_2 || The recipe everybody should know
::ex Three assets || Find $L$ for $\Sigma = \begin{pmatrix}4 & 2 & 2\\2 & 5 & 3\\2 & 3 & 6\end{pmatrix}$.
::steps
l_{11} &= \sqrt4 = 2 || Top corner
l_{21} = \tfrac22 = 1,&\quad l_{31} = \tfrac22 = 1 || Rest of the first column
l_{22} &= \sqrt{5 - 1^2} = 2 || Take off what's explained already
l_{32} &= \dfrac{3 - 1 \times 1}{2} = 1 || Same idea, off the diagonal
l_{33} &= \sqrt{6 - 1^2 - 1^2} = 2 || And again
%% (lambda L:(L@L.T==np.array([[4,2,2],[2,5,3],[2,3,6]])).all())(np.array([[2,0,0],[1,2,0],[1,1,2]]))

::predict You run Cholesky and hit the square root of a negative number. What does it mean? || A coding bug, always ;; *The matrix isn't positive definite || It's the fastest test there is. If Cholesky finishes, the matrix is positive definite.
The diagonal also tells a story. $l_{33}^2 = 4$ is the variance of asset 3 that's **left** after assets 1 and 2 have explained what they can.
? $z_1 = 1$ and $z_2 = -0.5$ with $\rho = 0.6$. What is $x_2$? || = 0.2 || $0.6 \times 1 + 0.8 \times (-0.5)$.
::fill Your turn
? $\sigma = (10\%, 40\%)$, $\rho = -0.25$. What's the covariance? = -0.01 || $-0.25 \times 0.1 \times 0.4$.
? $l_{22}$ for $\rho = 0.8$? = 0.6 || $\sqrt{1 - 0.64}$.
? $\det\Sigma$ for the three-asset example? Use $L$. = 64 || $(2 \times 2 \times 2)^2$.
`);
