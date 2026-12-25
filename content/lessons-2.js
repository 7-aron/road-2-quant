/* Stage 3: statistics, linear algebra, data. */
addLessons(String.raw`
# estimation | stats | 3 | Estimates and confidence intervals | 14 | all
why: Every number in a risk report is an estimate. Saying how wrong it might be is what separates a quant from a calculator.
[normal 0 1 -1.96 1.96]
**95% confidence interval for a mean**
$\bar x \pm 1.96\,\dfrac{s}{\sqrt n}$
>> You have a sample and you want the truth. Your best guess for the mean is the sample average. The confidence interval says how far off you might be: about two standard errors each side.
[]
Mean daily return 0.05%, $s = 1\%$, $n = 250$
Standard error: $1\%/\sqrt{250} = 0.063\%$
Interval: $-0.07\%$ to $+0.17\%$
**It includes zero.**
>> Take a strategy that made nought point nought five percent a day over a year. That annualises to over twelve percent, which sounds great. But the standard error is larger than the average itself. The interval includes zero. One year of daily data can't tell this strategy from a coin flip.
[]
**What 95% really means**
Repeat the whole study many times: about 95% of the intervals would contain the truth.
>> Be careful with the wording, because interviewers check. It's not a ninety five percent chance that the truth is in this particular interval. It means the method works ninety five times out of a hundred. The truth is fixed. It's the interval that moves around.
[]
**Biased or unbiased?**
$s^2 = \dfrac{1}{n-1}\sum (x_i - \bar x)^2$
Divide by $n - 1$, because $\bar x$ was fitted to the same data.
>> Why divide by n minus one? You measured the distances from the sample average, and the sample average sits as close to the data as possible. So the raw spread comes out slightly too small. Dividing by n minus one fixes it exactly.
[]
**Maximum likelihood:** choose the value that makes your data most likely
7 heads in 10: maximise $p^7(1-p)^3 \Rightarrow \hat p = 0.7$
>> The general recipe for making estimates is maximum likelihood. Ask which setting would have made what I saw most likely. Seven heads in ten flips points to a probability of nought point seven. In practice you maximise the log, because sums are easier than products.
worked: A poll of 400 people finds 55% in favour. Standard error: $\sqrt{0.55 \times 0.45/400} \approx 2.5\%$. The 95% interval is about 50.1% to 59.9%. So a majority is likely, but only just at this level.
trap: More data shrinks random error only. If the data is biased, for example only funds that survived, a bigger sample makes you confidently wrong.
? $s = 8$ and $n = 64$. What is the standard error of the mean? || = 1 || $8/\sqrt{64}$.
? A 95% interval from 100 points has width 4. Roughly how wide would it be with 400 points? || = 2 || Four times the data halves the width.
? You see 3 defaults among 60 similar loans. What is the maximum likelihood estimate of the default probability? || = 0.05 || $3/60$.

# testing | stats | 3 | Hypothesis tests without the mystery | 14 | all
why: "Is this real or luck?" is the question behind every backtest, every model check and half of all statistics interviews.
[normal 0 1 1.645 4]
1. Assume nothing is going on (**null hypothesis**)
2. Ask how surprising the data would be
3. **p-value:** the chance of data at least this extreme if the null is true
>> A test starts by playing devil's advocate. Assume nothing interesting is going on. Then ask how surprising your data would be in that boring world. The p-value is that surprise. The shaded area is the top five percent of the boring world.
[]
$t = \dfrac{\bar x - 0}{s/\sqrt n}$
Mean 0.1% a day, $s = 1\%$, $n = 400$: $t = \dfrac{0.1}{0.05} = 2$
>> The test statistic counts how many standard errors you are from zero. Here it's two, giving a p-value of about five percent on both sides. Borderline evidence.
[table ,Nothing there,Something there;You say "found it",false alarm (type I),correct;You say "nothing",correct,missed it (type II)]
**Power** = chance of catching a real effect
>> There are two ways to be wrong. A false alarm, or a miss. Lowering one raises the other, unless you get more data. Power is your chance of catching something real. A lot of tests that find nothing simply had no power to begin with.
[]
**Multiple testing**
Try 20 useless signals at the 5% level:
$P(\text{at least one looks good}) = 1 - 0.95^{20} \approx 64\%$
**Bonferroni:** test each at $5\%/20 = 0.25\%$
>> And here's the trap that catches professionals. Test twenty worthless signals and there's a sixty four percent chance that at least one looks significant. If somebody shows you a great backtest, your first question is: how many did you try? The simplest fix is to divide your threshold by the number of tests.
worked: A coin lands heads 9 times in 10. Is it fair? The chance of 9 or more heads is $11/1024 \approx 1.07\%$. Count both extremes and it's 2.1%. You'd reject fairness at 5% but not at 1%. Say both numbers, and say which test you chose before you looked.
trap: A p-value is not the probability that the null is true. For that you need a prior, which brings you back to Bayes.
? Mean 0.2, $s = 2$, $n = 100$. What is the t-statistic against zero? || = 1 || Standard error is 0.2, and $0.2/0.2 = 1$.
? You test 10 useless signals at 5% each, independently. What is the probability of at least one false alarm, to 2 decimals? || = 0.40 ~0.005 || $1 - 0.95^{10} = 0.401$.
? A p-value of 0.03 means... || There's a 3% chance the null is true ;; *Data this extreme would occur 3% of the time if the null were true ;; The effect is large ;; The result will replicate 97% of the time || It is a statement about the data given the null, not the null given the data.

# regression | stats | 3 | Linear regression, properly | 18 | all
why: This is the most used tool in quant research and one of the most examined. Know what the slope means, when it lies, and why.
[scatter 0.8 line]
$y = \alpha + \beta x + \varepsilon$
Choose $\alpha, \beta$ to minimise the sum of squared misses
>> Regression draws the line that minimises the squared vertical misses. Those little gaps are the residuals. We square them so that big misses hurt more, and so the maths has a clean answer.
[]
$\hat\beta = \dfrac{\text{Cov}(x,y)}{\text{Var}(x)} = \rho\,\dfrac{\sigma_y}{\sigma_x} \qquad \hat\alpha = \bar y - \hat\beta \bar x$
**$R^2 = \rho^2$** with one variable
>> With one input, the slope is the covariance divided by the variance of x. Same thing: correlation times the ratio of the volatilities. R squared, the share of variation explained, is just the correlation squared. If you remember those three facts, you can answer most first round questions.
[]
**Flip the regression**
$\beta_{y|x} \times \beta_{x|y} = \rho^2$
So the two slopes are **not** reciprocals unless $\rho = \pm1$.
>> A favourite question: if I regress y on x and get a slope of two, what do I get if I regress x on y? Not one half. The two slopes multiply to give rho squared. Unless the fit is perfect, the reverse slope is smaller than one half.
[]
**Many inputs, in matrices**
$\hat\beta = (X^\top X)^{-1}X^\top y$
Needs: columns of $X$ not linearly dependent
>> With several inputs, stack the data into a matrix. The formula looks heavier, but it's the same idea. It breaks if one column is a combination of others, because then there's no unique answer. When columns are nearly dependent, you get an answer, but it's wildly unstable. That's multicollinearity.
[table Problem,What goes wrong,What to do;Residual spread varies,standard errors wrong,robust errors;Residuals linked over time,standard errors too small,Newey-West;Missing variable,slope biased,add it or be honest;Outliers,line dragged,check and use a robust fit]
>> Now the failures. If the noise changes size or is linked over time, the slope is still fair on average, but your error bars are wrong, usually too small. If you've left out something that matters and it's correlated with x, the slope itself is biased. Interviewers will give you a good looking regression and ask what could be wrong with it. This table is your answer.
worked: A stock has volatility 30%, the market 15%, and their correlation is 0.6. The stock's beta is $0.6 \times 30/15 = 1.2$. $R^2 = 0.36$: the market explains 36% of its variance. To hedge £1m of the stock, sell £1.2m of the index. The leftover volatility is $30\% \times \sqrt{1 - 0.36} = 24\%$.
trap: A high $R^2$ between two price series often means nothing. Two unrelated trending series will look related. Use returns, not price levels.
? $\rho = 0.5$, $\sigma_y = 10$, $\sigma_x = 4$. What is the slope of $y$ on $x$? || = 1.25 || $0.5 \times 10/4$.
? The slope of $y$ on $x$ is 2 and the slope of $x$ on $y$ is 0.32. What is the correlation, if positive? || = 0.8 || $\sqrt{2 \times 0.32} = \sqrt{0.64}$.
? You duplicate every row of your data by accident. What happens to the slope and its reported standard error? || Both unchanged ;; *Same slope, smaller standard error ;; Slope doubles ;; Slope halves || The line is identical, but the software believes it has twice as much evidence, so errors shrink by about $\sqrt2$.
link: An Introduction to Statistical Learning (free book and videos) | https://www.statlearning.com/resources

# linalg | maths | 3 | Matrices, eigenvalues and PCA | 17 | all
why: A portfolio is a vector and its risk is a matrix. Eigenvalues tell you which risks matter.
[matrix 2 1 0 1]
A matrix **moves space**
Its columns are where the unit arrows land.
>> Think of a matrix as a machine that moves space. Its columns tell you where the two basic arrows end up. Everything else follows along in straight lines. The determinant is how much areas grow. If it's zero, space has been squashed flat and you can't undo it.
[]
**Portfolio variance**
$\sigma_p^2 = w^\top \Sigma\, w$
Two assets: $w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\rho\sigma_1\sigma_2$
>> Put your weights in a vector w and the covariances in a matrix sigma. Portfolio variance is w transpose sigma w. Write it out for two assets and it's exactly the formula from the variance lesson. For five hundred assets, the short version still fits on one line.
[]
**Eigenvector:** a direction that only gets stretched
$Av = \lambda v$
Sum of eigenvalues = trace. Product = determinant.
>> Most directions get turned by a matrix. A few special ones only get stretched. Those are the eigenvectors, and the stretch is the eigenvalue. Two checks to memorise: eigenvalues add up to the sum of the diagonal, and multiply to the determinant. That's often enough to answer without solving anything.
[]
**Covariance matrices are special**
Symmetric and **positive semi-definite**: $w^\top\Sigma w \ge 0$ for every $w$
So every eigenvalue is $\ge 0$.
>> A covariance matrix can't have a negative eigenvalue, because that would mean a portfolio with negative variance. In practice, matrices built from messy data do sometimes have them, and risk teams have to repair them. This is a very common question in risk interviews.
[bars PC1:0.7,PC2:0.17,PC3:0.07,PC4:0.04,PC5:0.02]
**PCA:** eigenvectors of the covariance matrix
Share of variance = $\lambda_i / \sum \lambda$
>> Principal component analysis finds the independent directions that explain the most movement. For interest rates, the first is usually the whole curve moving together, the second is the slope, and the third is the bend. These example bars show how a few components can carry almost everything, so you can manage three risks instead of thirty.
worked: Three assets each have variance 1 and every pair has correlation $\rho$. How low can $\rho$ go? An equal-weight portfolio has variance proportional to $3 + 6\rho$, which can't be negative. So $\rho \ge -\frac12$. Three things can't all be strongly opposed to each other.
trap: Inverting an estimated covariance matrix blows up its errors. With more assets than days of data it can't be inverted at all.
? What are the eigenvalues of $\begin{pmatrix}2&1\\1&2\end{pmatrix}$? Give the larger. || = 3 || They sum to 4 and multiply to 3: so 3 and 1.
? What is the lowest possible common correlation between 5 assets? || = -0.25 || $-\frac{1}{n-1} = -\frac14$.
? PCA gives eigenvalues 6, 3 and 1. What share of variance does the first component explain? || = 0.6 || $6/10$.
link: 3Blue1Brown: Essence of linear algebra | https://3blue1brown.com/topics/linear-algebra

# timeseries | stats | 3 | Returns, volatility and time series | 16 | risk,research,trade
why: Market data arrives in order, and order matters. Treating it like a bag of independent numbers is the classic beginner's error.
[walk 3]
**Prices wander. Returns are better behaved.**
Simple: $R_t = P_t/P_{t-1} - 1$ $\qquad$ Log: $r_t = \ln(P_t/P_{t-1})$
Simple returns add **across assets**, log returns add **across time**.
>> We almost always model returns, not prices. Price levels drift without any fixed average. Use simple returns to combine assets in a portfolio, and log returns to combine days. Mixing those two up is a quiet and common bug.
[]
**Stationary:** mean, variance and links between days don't change over time
**Autocorrelation:** $\rho_k = \text{Corr}(r_t, r_{t-k})$
>> A series is stationary if its behaviour is stable. Most statistics assumes that. Autocorrelation measures whether today is linked to earlier days. For daily returns it's close to zero, because if it weren't, people would trade on it until it was.
[]
**But volatility clusters**
Big days follow big days. $|r_t|$ is autocorrelated even when $r_t$ isn't.
>> Although direction is hard to predict, size isn't. Wild days come in groups. So tomorrow's volatility can be forecast even when tomorrow's return can't. That's the foundation of modern risk management.
[]
**EWMA volatility**
$\sigma_t^2 = \lambda \sigma_{t-1}^2 + (1-\lambda) r_{t-1}^2, \qquad \lambda = 0.94$
**GARCH(1,1)** adds a pull back to the long-run level.
>> The simplest forecast is an exponentially weighted average. Keep ninety four percent of yesterday's variance and mix in six percent of yesterday's squared return. It reacts quickly to shocks and forgets them gradually. GARCH does the same, but also pulls back towards a long run average.
[]
**AR(1):** $x_t = \phi x_{t-1} + \varepsilon_t$
$|\phi| < 1$: pulled back to the mean. Half-life $= \dfrac{\ln 0.5}{\ln \phi}$
$\phi = 1$: random walk
>> The simplest model with memory is the A R one. If phi is below one, shocks fade away, and the half life tells you how fast. If phi equals one, it's a random walk and shocks last for ever. A spread that comes back is something you can trade. A random walk isn't.
worked: Yesterday's volatility estimate was 1% and the market then moved 4%. EWMA gives a variance of $0.94(1^2) + 0.06(4^2) = 0.94 + 0.96 = 1.90$, so the new volatility is $\sqrt{1.90} \approx 1.38\%$. One shock raised the estimate by more than a third.
trap: Multiplying daily volatility by $\sqrt{10}$ to get ten-day volatility assumes independent days. If returns trend, that's too low.
? $\phi = 0.5$. What is the half-life of a shock, in steps? || = 1 || $\ln 0.5 / \ln 0.5$.
? A fund falls 50% then gains 50%. What is its total simple return in percent? || = -25 || $0.5 \times 1.5 = 0.75$.
? Daily returns show no autocorrelation, but their squares do. What does that tell you? || Returns are independent ;; *Volatility is predictable even though direction isn't ;; The data is wrong ;; Prices are stationary || This is volatility clustering. Uncorrelated isn't the same as independent.

# pandas | python | 3 | NumPy and pandas for real data | 16 | all
why: This is what you would actually do all day in a first risk or research job, and it is what take-home tests use.
[]
~~~
import numpy as np
p = np.array([100, 102, 99, 105])
r = p[1:] / p[:-1] - 1     # all returns at once
r.mean(), r.std(ddof=1)
~~~
**Vectorise:** act on whole arrays, not one item at a time.
>> NumPy works on whole arrays at once. This one line divides every price by the one before. It's shorter, clearer, and often dozens of times faster than a loop. Note d d o f equals one, which gives you the sample standard deviation. NumPy's default is zero.
[table date,AAA,BBB;2 Jan,100,50;3 Jan,102,49;6 Jan,99,51]
~~~
import pandas as pd
df = pd.read_csv("prices.csv", index_col="date", parse_dates=True)
rets = df.pct_change().dropna()
rets.corr()
~~~
>> Pandas gives you a labelled table, called a data frame. Rows here are dates and columns are tickers. Percent change gives returns, and corr gives you the whole correlation matrix. That's a morning's work in four lines.
[]
~~~
trades.groupby("desk")["pnl"].agg(["sum", "std", "count"])
prices.merge(trades, on=["date", "ticker"], how="left")
~~~
Split into groups, do something to each, stick it back together.
>> Two verbs cover most data work. Group by splits a table, summarises each piece, and puts the answers back together. Merge joins two tables on matching columns. After every merge, check the row count. If it grew, you had duplicate keys.
[flow Signal known at close today > shift(1) > Trade tomorrow]
~~~
position = signal.shift(1)     # act the day AFTER you know
pnl = position * rets
~~~
**No look-ahead.**
>> Here's the most important line in this lesson. If your signal uses today's closing price, you can't also earn today's return. Shift it by one day. Forgetting this creates amazing backtests that lose real money, and take-home test markers look for it first.
worked: You are given a price file for a take-home test. Before modelling, spend ten minutes on: missing dates, duplicate rows, zero or negative prices, a 100x jump that is really a change from pounds to pence, and stock splits. Write down each thing you found and what you did. That note often scores more than the model.
trap: Filling missing prices with the **next** known value leaks the future. Fill forward, never backward.
? A 1% daily volatility is computed with ~r.std() * np.sqrt(252)~. What is the result, in percent to 1 decimal? || = 15.9 ~0.05 || $\sqrt{252} = 15.87$.
? After a left merge your 1,000-row table has 1,040 rows. What is the likeliest cause? || Missing keys ;; *Duplicate keys in the right-hand table ;; Wrong data types ;; A sorting problem || Missing keys give blanks, not extra rows. Duplicates multiply rows.
? What does ~signal.shift(1)~ do? || Moves tomorrow's value to today ;; *Puts yesterday's value on today's row ;; Adds one to every value ;; Deletes a row || So you only act on what was known the day before.
link: Pandas: 10 minutes to pandas | https://pandas.pydata.org/docs/user_guide/10min.html

# sql | sql | 3 | SQL: getting the data yourself | 14 | risk,dev,research
why: Risk data lives in databases. SQL is quick to learn, often tested for risk and data roles, and you can be useful within a week.
[table id,desk,ticker,qty,price;1,Rates,GILT,100,98.5;2,Equity,AAA,-50,20;3,Equity,BBB,30,45]
~~~
SELECT ticker, qty * price AS value
FROM trades
WHERE desk = 'Equity'
ORDER BY value DESC;
~~~
>> SQL reads almost like English. Select the columns you want, from a table, where some condition is true, ordered by something. You describe the answer, and the database works out how to get it.
[]
~~~
SELECT desk, SUM(ABS(qty * price)) AS gross
FROM trades
GROUP BY desk
HAVING gross > 1000;
~~~
**WHERE** filters rows. **HAVING** filters groups.
>> Group by collapses rows into one line per group, with a sum, count or average. Where filters rows before grouping. Having filters groups afterwards. That difference gets asked in almost every SQL interview.
[]
~~~
SELECT t.id, t.ticker, l.max_value
FROM trades t
LEFT JOIN limits l ON l.ticker = t.ticker
WHERE l.ticker IS NULL;
~~~
Trades with **no limit set**.
>> A join matches rows across tables. An inner join keeps only matches. A left join keeps everything on the left and leaves blanks where there's no match. Then looking for the blanks finds what's missing. Here, trades that nobody set a limit for. A risk team runs queries like this every single day.
[]
~~~
SELECT desk, day, pnl,
  SUM(pnl) OVER (PARTITION BY desk ORDER BY day) AS running,
  RANK() OVER (PARTITION BY desk ORDER BY pnl DESC) AS rnk
FROM daily;
~~~
**Window functions:** calculate across rows without collapsing them.
>> Window functions are the step up. They calculate across a group but keep every row. So you can have a running total, or a rank within each desk, next to the original data. If you can write these comfortably, you'll pass most SQL screens.
worked: "Find each desk's worst day." Rank days within each desk by P&L, lowest first, in a sub-query, then keep rank 1 outside it. You can't filter on a window function in the same ~WHERE~, because ~WHERE~ runs before the window is calculated.
trap: ~NULL = NULL~ isn't true. Use ~IS NULL~. And ~COUNT(col)~ skips blanks, while ~COUNT(*)~ doesn't.
? Which clause filters on a total such as ~SUM(qty) > 100~? || WHERE ;; *HAVING ;; ORDER BY ;; JOIN || Totals only exist after grouping, and HAVING runs after grouping.
? Table A has 5 rows and table B has 3. Every B row matches exactly one distinct A row. How many rows does A LEFT JOIN B return? || = 5 || All 5 from A, 2 of them with blanks.
? A column has the values 4, NULL, 6. What does ~AVG(col)~ return? || = 5 || Blanks are ignored: $(4 + 6)/2$.

# ml | ml | 3 | Machine learning without fooling yourself | 17 | research,risk
why: Anyone can fit a model. Jobs go to people who can explain why it will work on data it hasn't seen.
[fn ucurve 0 4]
**Bias and variance**
Too simple: misses the pattern. Too complex: learns the noise.
>> Every model balances two errors. Too simple, and it misses the real pattern. Too complex, and it memorises noise. Error on new data is shaped like a U. Your job is to find the bottom of it, not the lowest error on data the model has already seen.
[flow Train > Validate: choose settings > Test: look once]
**For market data, respect time**
Train on the past, test on the future, leave a gap between them.
>> Split your data into three. Train on the first, choose settings on the second, and look at the third exactly once. With market data, never shuffle. Train on the past and test on the future, with a gap in between so overlapping information can't leak across.
[]
**Regularisation:** charge a price for big coefficients
Ridge: $\sum (y - X\beta)^2 + \lambda \sum \beta_j^2$, shrinks all
Lasso: $\dots + \lambda \sum |\beta_j|$, sets some to exactly 0
>> Regularisation makes the model pay for large coefficients. Ridge shrinks them all and copes well when inputs overlap. Lasso pushes some to exactly zero, so it picks variables for you. In finance the signal is so faint that simple, heavily regularised models are hard to beat.
[table ,Actually bad,Actually fine;Model says bad,30,70;Model says fine,10,890]
Accuracy $= 92\%$. Say "fine" every time and you'd get $96\%$.
**Precision** $= 30/100$ $\qquad$ **Recall** $= 30/40$
>> For rare events, accuracy is useless. This default model is ninety two percent accurate. But a model that always says fine would be ninety six percent accurate and catch nothing. Look at precision: of those you flagged, how many were bad? And recall: of the bad ones, how many did you catch?
[]
**Trees:** easy to read, unstable alone
**Random forest:** average many varied trees, lowers variance
**Boosting:** each tree fixes the last one's mistakes, lowers bias
>> Decision trees split the data with yes or no questions. One tree is unstable. A random forest averages many different trees, which cuts the variance. Boosting builds trees one after another, each fixing what's left over. For tables of data, these are still very strong.
worked: "Your model has an $R^2$ of 0.4 on daily stock returns. What do you do?" Don't celebrate. Real daily signals usually explain well under 1%. Hunt for a leak: does an input contain the future, was the data scaled using the full sample, do the train and test periods overlap, did failed companies vanish from the data?
trap: Fitting a scaler, or choosing features, on all the data before splitting. The test set has now helped to train the model.
? A model flags 50 loans and 20 of them default. In total 80 loans default. What is the recall? || = 0.25 || $20/80$. Precision would be $20/50 = 0.4$.
? Training error is tiny and test error is large. What is happening? || Underfitting ;; *Overfitting ;; The data is balanced ;; The learning rate is low || Use more data, a simpler model or more regularisation.
? Which method can set coefficients to exactly zero? || Ridge ;; *Lasso ;; Ordinary least squares ;; PCA || The corners of the absolute-value penalty push some weights to zero.
link: An Introduction to Statistical Learning (free book and videos) | https://www.statlearning.com/resources
`);
