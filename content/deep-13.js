/* Chapter 12: getting the job. Survey figures were checked on 26 December 2026. */
addDeep(String.raw`
@@ firms
goal: Say how each kind of firm earns its money ;; Match a role to what you enjoy ;; Build a balanced list
# Follow the money
Ask one question about any firm: **who pays it, and for what?** The quant jobs follow from the answer.
::table
Type | Earns when | Loses when | So its quants worry about
Market maker | many people trade | it's slow, or trades with someone better informed | speed, edge per trade, position
Bank trading desk | clients want something | a hedge fails or a client defaults | pricing, hedging, capital
Hedge fund | its view is right | its view is wrong or crowded | evidence, size, costs
Asset manager | it holds more money | clients leave | risk against a benchmark
Clearing house, regulator | the system holds | a big member fails | margin, stress
# The same Tuesday, four jobs
::table
Hour | Quant risk | Trader | Researcher | Developer
8 am | VaR jumped overnight: why? | prices ready, news read | yesterday's test finished | a slow job to fix
11 am | explains it to the desk | quoting, position leaning long | the edge vanishes after costs | reviews a colleague's code
3 pm | checks a new model's assumptions | takes a loss, moves on | cleans a data set | tests the new release
5 pm | writes two clear paragraphs | reviews each decision | plans the next idea | watches it go live
::predict Which one spends most time **writing for other people**? || Trader ;; *Quant risk ;; Developer || Risk only works if someone changes what they do after reading you. Clear writing is a core skill there.
# Which fits you?
::table
If you most enjoy | Look at | Test yourself
finding what's wrong with an argument | risk, model validation | the validation lesson in chapter 9
fast decisions with half the facts | trading | the trading game
one hard question for three months | research | a project from start to finish
making something that never breaks | development | the code lab

You're not signing for life. People move from risk to research, and from development to trading. It's harder to move from **no** seat to any seat.
# Read a job advert properly
::vs "Quantitative risk analyst: develop and maintain market risk models"
It's a maths job at a bank. || "Maintain" means running and fixing models every day. "Market risk" means VaR and stress tests, not loans. I'd expect Python, statistics, and explaining numbers to traders. || Every noun tells you a skill they'll ask about.
::ex Build the list || You have time for 20 good applications. How do you split them?
Five you'd love and probably won't get. Ten where you meet nearly every line today. Five with larger intakes or less famous names. Add brokers, insurers, energy traders, clearing houses, consultancies and the regulators: fewer people think of them, and the work can be excellent.
? You send 20 applications, and a quarter are "reach". How many is that? || = 5 || $20/4$.
::say
"I looked at trading and at risk. I like asking what would make this wrong, and I found that's most of the job in risk." It says you compared, and chose.
::trap
Choosing by fame. Two teams in one bank can differ more than two banks. Ask about the **team**.
::fill Your turn
? A market maker earns 0.5p a share on 2 million shares. Pounds before losses? = 10000 || $0.005 \times 2{,}000{,}000$.
? A manager charges 0.4% on £5bn. Yearly fee in £ millions? = 20 || $0.004 \times 5000$.
? A fund charges 2% plus 20% of profit and makes 10% on £100m. Fees in £m, ignoring fees on fees? = 4 || $2 + 2$.

@@ applying
goal: Know what to do in each term of each year ;; Write to the job, not about yourself ;; Put your hours where they count
# The calendar runs a year ahead
::table If you're in a three-year degree
When | You're applying for | It happens
first year, September to January | spring weeks and insight days | Easter or summer of first year
summer before second year | finish one project, fix your CV | nothing, so nobody does it
from that July into second year, to November | summer internships | next summer
end of the internship | the graduate offer | often decided in the last weeks
third year, August to November | graduate jobs | the summer after you finish

In the season for 2027, many London internships opened in July, August and September 2026, and most spring weeks between late August and November. Several closed within three to six weeks. **Check each firm's own page.** The Career tab keeps the dates.
# Why early matters
::ex Rolling places || A firm has 20 places and fills them as good people appear. You're good enough. You apply in week 1 or in week 8, when 17 are taken. Same person?
Same person, very different odds. In week 1 you're compared with a standard. In week 8 you're compared with everyone fighting for the last three.
# The numbers, honestly
::graph funnel n=20 a=0.3 b=0.4 c=0.3 | Raise one stage at a time. More applications help. Fixing your weakest stage helps more.
In the Institute of Student Employers' 2026 survey, 155 employers had about 1.7 million applications for some 31,600 hires. That's about 54 for each. Internship applications rose 27% while places fell. So a generic application is worth almost nothing.
%% near(1.7e6/31577,53.8,.1)

::predict You double your applications but halve the care in each, so your chance per application falls from 4% to 1%. Your chance of at least one offer from 20, now 40, goes... || up ;; *down ;; nowhere || $1 - 0.96^{20} = 56\%$ against $1 - 0.99^{40} = 33\%$.
%% near(1-.96**20,.558,.001) and near(1-.99**40,.331,.001)

# "Why this firm?" in three sentences
**1.** Something true about them that isn't true of a rival. **2.** Why it matters **to you**, with evidence. **3.** What you'd bring to it.
::vs Why do you want to join our risk team?
You are a leading global bank with an excellent culture and I am passionate about finance. || Your annual report says you moved margin models in-house last year. I rebuilt a small margin model for my project and found it was too low in calm months. I'd like to see how a real team handles that. || Change the bank's name. The weak one still works. The strong one doesn't.
::table Finding sentence 1 takes 20 minutes
Where | Look for
annual report, "risk management" section | words like "during the year we changed"
the team's own talks and papers | a method you've met in this course
someone who works there | what surprised them
their job advert | the skill they list first
# Using AI without getting caught out
Most employers set limits instead of a ban, and they check: in the same survey two thirds had caught unauthorised AI use in interviews. Fair use: finding weak lines, practising questions, checking grammar. Not fair, unless they say so: anything during a live test or interview. And if you can't defend a sentence for five minutes, don't send it.
? 20 applications at 5% each. The chance of at least one offer, in percent to the nearest whole number? || = 64 ~0.5 || $1 - 0.95^{20}$.
::trap
Waiting until you feel ready. The September test is the same for everybody. You get ready by taking it.
::fill Your turn
? You start university in autumn 2026. In which year does your penultimate summer (after second year) fall? = 2028 || Second year ends in summer 2028.
? Each application takes 90 minutes. Hours for 20? = 30 || $20 \times 1.5$.
? Stages passed with chances 0.5, 0.4 and 0.5. Offers expected from 30? = 3 || $30 \times 0.1$.

@@ cvdeep
goal: Turn any true thing into a strong line ;; Order the page for someone in a hurry ;; Survive "tell me more about this"
# Read it as they do
The reader has hundreds. They look at the top third first: where you study, what you've made, a number or two. **Put your best line where a tired person will see it.** Software often reads it first, so use plain headings, one column and no text inside pictures.
# Four parts of a line
::steps Build it up
\text{Did what} & || Built, tested, found, cut, led. Never "helped with" or "responsible for"
+\ \text{to what} & || A VaR model for five shares
+\ \text{how} & || In Python, with 1,000 days of prices
+\ \text{so what} & || It missed 9 bad days against 2.5 expected, so I switched to EWMA volatility
::vs A project
Created a machine learning model to predict stock prices using Python. || Tested whether 20-day momentum predicts FTSE 100 returns (Python, 10 years). It did before costs and didn't after 0.1% a trade. || An honest "no" is more convincing than a miracle.
::vs A part-time job
Worked as a barista and served customers. || Trained 4 new staff and rewrote the closing checklist, which cut lock-up from 40 to 25 minutes. || Any job shows reliability. Yours showed improvement too.
::vs A society
Member of the Investment Society. || Ran a weekly 6-person problem session for the Investment Society. Attendance went from 6 to 15 in a term. || Membership isn't an achievement. What you changed is.
::vs A skill
Python (advanced), C++, SQL, Machine Learning, Excel, R, MATLAB || Python: pandas, NumPy, tests (two projects). SQL: joins and window functions. C++: beginner, currently learning. || Every word you list can be asked about. Honest levels protect you.
# No numbers? Find them
::table
Ask yourself | Example
How many? | 12 students, 5 shares, 1,000 days
How often? | weekly, for two terms
How much faster, cheaper, better? | from 40 minutes to 25
Compared with what? | 9 breaches against 2.5 expected
How big was the mistake you caught? | a sign error that halved the risk
::predict Your line says "improved accuracy by 30%". The interviewer's first question is... || How did you feel? ;; *30% of what, compared with what? ;; Which laptop? || Have the before and after ready. "From 60% to 78%" beats "by 30%".
%% near(78/60,1.3)

# In your first year, with nothing on it
Education at the top, with the modules that matter and your school grades. Then **one finished project**. Then any job at all. Then something you do for other people. That's a full, honest page. The build section of this app gives you the project.
# The five-minute test
::ex Pick any line on your page || Can you answer all five aloud?
What was the question? Why that method? What went wrong? What would you do with another month? What did somebody else think of it? If one of these has no answer, find it or cut the line.
? Your CV has 14 lines, and 9 of them have a number. How many still need one? || = 5 || $14 - 9$. Not all can, but try.
::trap
A tiny lie. "Fluent in C++" ends with a C++ question. One false line makes them doubt the other fourteen.
::fill Your turn
? Time fell from 50 minutes to 35. Percent saved? = 30 || $15/50$.
? A model's error fell from 0.08 to 0.06. Percent lower? = 25 || $0.02/0.08$.
? Attendance went from 8 to 20. Percent increase? = 150 || $12/8$.

@@ network
goal: Write a message that gets a reply ;; Run a 15-minute call well ;; Stay in touch without being a nuisance
# What you want isn't a job
You want three things: what the work's really like, what they look for, and a name to mention truthfully. People say yes to being asked about their work. They rarely say yes to "please refer me".
# The message
::vs First contact
Hi, I'm really interested in quant finance and would love to pick your brain about your career. Are there any openings? || Hi Priya, I'm a first-year maths student at Leeds. I saw you moved from model validation to a trading desk. I'm building a VaR backtest and wondering which side to aim for. Could I ask you three questions in a 15-minute call? No problem at all if you're busy. || Who I am, why **you**, one small ask, an easy way out. Under 80 words.
::graph funnel n=30 a=0.25 b=0.8 c=0.4 | Read the bars as messages, replies, calls and people who stay in touch. Thirty short messages is a normal month of trying.
::predict You sent 12 messages and heard nothing. What's the best next step? || Give up ;; Send the same one to 100 more ;; *Rewrite the second sentence, then try 12 more || If each gets a reply 1 time in 5, twelve silences happen 7% of the time. Something in the message is probably off, usually "why you".
%% near(.8**12,.0687,.0005)

# The call: 15 minutes
::table
Minutes | You
0 to 1 | thank them, say who you are, say you'll keep to 15 minutes
1 to 12 | your three questions, and one follow-up on each
12 to 14 | "Is there anyone else you think I should speak to?"
14 to 15 | thank them, stop on time even if it's going well
::table
Ask | Not
What did you spend yesterday on? | What does your company do?
What do people get wrong about risk? | Is it a good career?
What did your last strong intern do in week one? | How can I get in?
What would you learn first in my place? | Can you check my CV?
# After it
Same day: two lines, naming the **one thing** you'll now do. Two months later: tell them you did it. That second message is the rare one, and it's why people remember you.
::ex The message that works || "You told me to backtest my VaR before making it cleverer. I did. It missed 9 days instead of 2 or 3, all in one month. I've written up why. Thanks again."
No request in it at all. That's the point.
? You send 30 messages and 20% reply. Of those, two thirds lead to a call. How many calls? || = 4 || $6 \times \frac23$.
::trap
Asking for a referral in the first message. If they offer, say yes. Otherwise ask: "Would you be comfortable if I mentioned that we spoke?"
::fill Your turn
? Reply rate 15%. Messages needed for 6 replies on average? = 40 || $6/0.15$.
? Reply rate 20%. Chance that 5 messages get at least one, in percent to a whole number? = 67 ~0.5 || $1 - 0.8^5$.
? How many follow-ups to someone silent? = 1 || One, about a week later.

@@ commercial
goal: Turn a headline into a two-minute answer ;; Trace one shock through the whole system ;; Hold a view you'd drop with the right evidence
# Five steps, every time
**What** happened. **Why.** **Who** gains and loses. **What next.** **What would change my mind.** Forty seconds each at most.
::vs Tell me about something happening in markets
Interest rates have been high because of inflation and this is affecting the economy and stock markets. || [This week's decision, with the vote and the number.] The market had expected something else, so short-dated yields moved most. Banks gain on lending margins at first and then lose on defaults. I'd watch wage growth. If it slowed for two months, I'd expect cuts sooner than prices suggest. || The strong one has a date, a mechanism, a loser and a way to be wrong. Fill the bracket the evening before.
# Follow one shock through
::table Rates rise by more than expected
Who | First day | A year later
Holders of long bonds | lose, by duration × change | earn more on new money
Banks | margins improve | more loans go bad
Homeowners on fixed deals | nothing | a jump when the deal ends
Property companies | shares fall | trouble refinancing
Pension funds | liabilities shrink, but margin calls today | better funded, if they survived the calls
The currency | often rises | depends on growth
::ex Put a number on it || A bank holds £10bn of bonds with a duration of 6. Rates rise by 0.5%. What does it lose, roughly?
$6 \times 0.5\% = 3\%$, so **£300 million**. Now the interview question: "Where does that loss show up?" If the bonds are marked to market, today. If they're held to maturity, only when you're forced to sell. That gap is what sank Silicon Valley Bank in 2023.
::predict Good jobs numbers come out and shares **fall**. Why might that be? || A mistake in the data ;; *Rates may now stay higher for longer ;; Nobody likes jobs || Prices move on the change in what's expected, not on whether news is good. Always ask: compared with what?
# Your one-page brief
::table Refresh it the evening before
Line | Where
Bank Rate, last move, the vote | Bank of England, monetary policy summary
Inflation, latest and the one before | Office for National Statistics
2-year and 10-year gilt yields | any market data page
FTSE 100, S&P 500, pound against the dollar | same
one risk story, in four sentences | a central bank's financial stability report
one thing about **this** firm | its last results, "outlook" and "risk"

The Bank of England publishes a short summary with every rate decision. It's one page, free, and better than any newsletter.
# Have a view, loosely held
::vs Do you think rates will be lower in a year?
Nobody can predict that. || I'd lean towards slightly lower, about 60 to 40, because wage growth is easing. The market's already priced some of that, so I wouldn't bet much. A jump in energy prices would flip me. || A probability, a reason, what's already in the price, and what would change it.
? A £5bn bond book with duration 4. Rates rise 0.25%. Loss in £ millions? || = 50 || $4 \times 0.25\% \times 5000$.
::trap
Quoting a number you learnt last month. "About 4%, though I'd check today's" is fine. Confidently out of date isn't.
::fill Your turn
? Yields go from 4.10% to 4.35%. In basis points? = 25 || $0.25\%$.
? The market prices a 70% chance of a 0.25% cut. The expected cut, in basis points? = 17.5 || $0.7 \times 25$.
? A mortgage of £200,000 goes from 2% to 5%. Extra interest in the first year, in £? = 6000 || $3\%$.

@@ onlinetests
goal: Know each test and its scoring before you start ;; Set the right pace ;; Decide when a guess is worth it
# Pace is a number you choose
::graph pace k=3 n=1 t=6 | Too fast and mistakes cost you. Too slow and you don't finish. Change the penalty and the best pace moves.
Candidates report Optiver's arithmetic screen as 80 questions in 8 minutes. That's one clock of 480 seconds, not six seconds a question. Reports differ on marking and the firm doesn't publish a pass mark, so practise both with and without a penalty.
# To guess or not
::steps $+1$ for right, $-c$ for wrong, $k$ choices left
E &= \dfrac1k - c\,\dfrac{k-1}{k} || Random guess
E > 0 &\iff c < \dfrac{1}{k-1} || When it pays
k = 5,\ c = \tfrac14: \quad E &= 0 || The classic penalty: blind guessing is neutral
\text{rule out one}: \quad E &= \tfrac14 - \tfrac14\cdot\tfrac34 = +\tfrac1{16} || Now guess, every time
%% 1/4-.25*.75==1/16

::predict One mark off for a wrong answer, and you've narrowed it to two. Guess? || Always ;; Never ;; *It makes no difference on average || $\frac12 - \frac12 = 0$. Any lean at all towards one answer makes it worth it.
# Sequences: a routine
~~~trace Differences until something's constant
def layers(xs):
    out = [xs]
    while len(set(out[-1])) > 1 and len(out[-1]) > 1:
        last = out[-1]
        out.append([b - a for a, b in zip(last, last[1:])])
    return out

for row in layers([3, 4, 8, 17, 33]):
    print(row)
~~~
It ends in a constant, 2. Now climb back up: $7 + 2 = 9$, then $16 + 9 = 25$, then $33 + 25 = 58$. Quicker still: the first differences are 1, 4, 9, 16. **Square numbers**, so 25 comes next.
::table Check in this order
Look for | Example | Next
differences | 5, 8, 11, 14 | 17
ratios | 3, 6, 12, 24 | 48
differences of differences | 1, 2, 4, 7, 11 | 16
two woven together | 2, 50, 4, 45, 6, 40 | 8
sum of the two before | 2, 5, 7, 12, 19 | 31
multiply then add | 1, 3, 7, 15, 31 | 63
powers with a twist | 0, 3, 8, 15, 24 | 35

Stuck for 20 seconds? Skip. The next one may take you five.
# Numerical reasoning
::ex Read the question before the table || Sales were £4.2m in 2024 and £4.8m in 2025. Costs were 70% and 65% of sales. By how much did profit rise?
Profit: $4.2 \times 0.30 = 1.26$ and $4.8 \times 0.35 = 1.68$. A rise of **£0.42m, or 33%**. The trap answer is 14%, the rise in sales. Always ask: a percent **of what**?
%% near(4.2*.3,1.26) and near(4.8*.35,1.68) and near(1.68/1.26,1.3333,1e-4)

# Coding tests
Read all the questions first. Get the slow, correct answer passing. Then speed it up. Partial credit for hidden tests is common, and an elegant half-solution scores nothing.
# Six weeks
::table
Week | 15 minutes a day | Weekend
1 and 2 | untimed, aim for 95% right | one sequence set
3 and 4 | add the clock | one full mock
5 | your weakest type only | two mocks, same hour as the real one
6 | light, then rest | the real thing, in the morning
? $+1$ and $-\frac13$, four choices, blind guess. Expected marks? || = 0 || $\frac14 - \frac13\cdot\frac34$.
::trap
Taking the test the day the link arrives because you're excited. Read the deadline, do two mocks, then sit it.
::fill Your turn
? 4, 9, 19, 39, 79, ? = 159 || Double and add 1.
? 1, 1, 2, 3, 5, 8, ? = 13 || Sum of the two before.
? 100, 96, 87, 71, ? = 46 || Take away 4, 9, 16, 25.
? 50 questions in 20 minutes. Seconds each? = 24 || $1200/50$.

@@ videointerview
goal: Structure any answer in ten seconds ;; Spend the time on what scores ;; Record, watch and fix yourself
# What's being scored
Hirevue, the best-known system, says most interviews have five to eight questions and take 20 to 30 minutes. It says it uses AI to score answers for job skills and doesn't use facial recognition. So **what you say** is what counts. Speak clearly enough to be transcribed.
# Where the seconds go
::graph answer k=long t=120 | Most people's first try is "too much story". Switch to "strong" and see where your time belongs.
::vs Tell me about a time you solved a hard problem
In my second term we had a group project and there were five of us, and the lecturer had given us a dataset about housing, and at first nobody knew what to do... || My VaR model missed three times as many bad days as it should have. I thought the code was wrong, so I tested it on made-up data where I knew the answer. The code was right. The misses were all in March, when volatility tripled. I switched to a method that weights recent days, and misses fell from 9 to 4. I now test on fake data first, always. || Problem in one sentence. Four things **I** did. A number. What changed in me.
::predict You finish in 50 seconds and have two minutes. What now? || Repeat the main point ;; Fill the time with background ;; *Stop, or add what you learnt || A short, complete answer is fine. Filler lowers it.
# Three shapes for everything
::table
Question starts | Use | First words
"Tell me about a time…" | STAR | "In March, my model…"
"Why…" or "What do you think…" | point, reason, example, point | "Because I like finding what's wrong…"
"Explain…" | plain sentence, example, limit | "It's the loss you'd only beat 1 day in 100"
::vs Explain volatility to someone who's never studied it
Volatility is the annualised standard deviation of logarithmic returns. || It's how much a price tends to jump about. If a share usually moves 1% a day, it's calm. If it moves 4%, it isn't. It tells you how bumpy the ride is, not which way you're going. || Plain words, one picture, one thing it doesn't tell you.
::vs Why risk?
I'm passionate about risk management and have always been interested in finance. || Because I enjoy finding what would make a number wrong. My VaR project passed every test I'd planned, and then failed the one I hadn't. Working out why was the best week of my term. In risk, that's the job. || Reason first. Then proof. Then the link.
::vs What's your weakness?
I work too hard and I'm a perfectionist. || I explain things in too much detail. A friend stopped listening halfway through my project. So I now write the answer in one sentence first, and I time myself. My last talk was four minutes, not nine. || Real, not fatal, and already being fixed.
# Six stories, twenty questions
::table
Your story | Also answers
a problem that beat you at first | pressure, persistence, learning
a mistake you owned | honesty, feedback, attention to detail
a disagreement | teamwork, persuading, changing your mind
something you taught yourself | motivation, curiosity
something you led or organised | leadership, planning
helping someone when it cost you time | values, team
# Set up once
Camera at eye level. A window in front of you, never behind. Look at the lens for the first and last sentence. Three bullet points on a note beside it, **never a script**. Phone on silent, charger in, door shut. Set aside 45 minutes.
::ex The loop that fixes you || Record one answer. Watch it three times. Each time look for one thing only.
First with the **sound off**: do you look awake? Then with the **screen off**: how many "um"s, and is the first sentence the answer? Then with a **clock**: when does the action start? If it's after 30 seconds, cut the opening. Three recordings a day for a week beats any book. The Interview tab does this with you.
? Two minutes, with 15% scene, 10% task, 55% action, 20% result. Seconds on the result? || = 24 || $0.2 \times 120$.
::trap
"We decided, we built, we found." They can't hire "we". Say what the team did in one line, then switch to **I**.
::fill Your turn
? 90 seconds, 55% on action. Seconds? = 49.5 || $0.55 \times 90$.
? You speak 140 words a minute. Words in 90 seconds? = 210 || $140 \times 1.5$.
? 6 questions, 30 seconds to think and 2 minutes to answer each. Minutes in total? = 15 || $6 \times 2.5$.

@@ risktech
goal: Answer the ten classic risk questions out loud ;; Diagnose a strange number in the right order ;; Say what a measure misses without being asked
# A quick question, answered well
::steps Say these steps aloud: "99% one-day VaR of a £5m position with 24% volatility"
24\% \div 16 &= 1.5\% \text{ a day} || $\sqrt{252} \approx 16$
£5\text{m} \times 1.5\% &= £75\text{k} || One standard deviation
\times\, 2.33 &\approx £175\text{k} || 99% of a bell curve
\text{"and in a crisis, more"} & || Because tails are fat and volatility jumps
%% near(5e6*.015*2.33,174750)

Then wait. They'll push: "Ten days?" Multiply by $\sqrt{10}$: about £550k. "Is that right?" Only if days are independent and volatility is steady.
%% near(174750*10**.5,552600,50)

# Weak and strong, side by side
::vs What is VaR?
Value at Risk is the maximum you can lose. || A loss you'd expect to beat on only 1 day in 100, for a set period. It isn't the maximum. It says nothing about how bad that one day is, so I'd show expected shortfall beside it. || "Maximum" is the most common mistake in the whole interview.
::vs Which is riskier: £10m of a 2-year bond or £3m of a 10-year?
The £10m, because it's bigger. || Per basis point: $10\text{m} \times 1.9 \times 0.0001 = £1{,}900$ against $3\text{m} \times 8 \times 0.0001 = £2{,}400$. So the 10-year, for a parallel move. For default risk of the same borrower, I'd say the larger one. || Compare in the same units, then ask which risk.
%% near(10e6*1.9e-4,1900) and near(3e6*8e-4,2400)

::vs Correlation between two assets is 0. Are they independent?
Yes. || No. If $Y = X^2$ and $X$ is symmetric around 0, the correlation is 0 but $X$ tells you $Y$ exactly. For risk, what matters is whether they fall together on the worst days. || A counter-example in one line, then the link to the job.
::vs Your model says a loan has a 2% chance of default. It defaults. Was the model wrong?
Yes, it should have been higher. || You can't tell from one loan. Take all loans it called 2%. If 100 of them had 6 defaults, I'd worry: that many or more happens under 2% of the time. || Judge a probability by the group.
%% near(1-sum(C(100,k)*.02**k*.98**(100-k) for k in range(6)),.0155,.001)

# "The number looks wrong"
::ex VaR went from £4m to £9m overnight || Think aloud. What do you check, and in what order?
**Data:** any price missing, stale, or in pence and not pounds? **Positions:** a big new trade, or one booked twice? Does a simple sum of positions also double? **Market:** did volatility jump, and do other desks see it? **Window:** in historical VaR, did a terrible old day enter or leave? **Model:** only now, was there a release last night? And say: "While I look, I'd tell the desk it's under review. I wouldn't hide it."
::graph varhist v=3 c=0.99 | Keep this picture in your head. Everything they ask about VaR is somewhere in it.
::predict A desk's P&L beats its VaR limit on the **profit** side 12 days this year. Do you care? || No, it's profit ;; *Yes: the model is missing risk ;; Only if it continues || Big gains and big losses come from the same missed movement. Today it was lucky.
# When you don't know
::vs What's the difference between FRTB and Basel 2.5?
Um, I think it's a new version... I'm not sure. || I know FRTB moves from VaR to expected shortfall and is stricter about which desks can use their own models. I don't know the details of 2.5. If it helps, I can say why shortfall was chosen. || Say what you know, mark the edge, offer the nearest thing you can do.
? A £2m position, 32% yearly volatility. One standard deviation for a day, in £ thousands, dividing by 16? || = 40 || $2\% \times 2{,}000$.
::trap
Rushing to a formula. Ask one question first: "Over what period, and is it the same currency?" It's what a risk person would do.
::fill Your turn
? PD 3%, LGD 40%, £500,000. Expected loss in £? = 6000 || $0.012 \times 500{,}000$.
? 99% VaR over 1,000 days. Breaches expected? = 10 || 1%.
? 95% VaR is £1.645m under a normal model. The 99% VaR, in £m, 2 decimals? = 2.33 ~0.01 || Volatility is £1m.

@@ codinground
goal: Run the 40 minutes on purpose ;; Name the pattern from the wording ;; Test without being asked
# Watch one from start to finish
::ex The question || "Given daily profits, find the largest fall from a peak in the running total."
**Minute 0, ask.** "Can profits be negative? Yes. Is the starting level zero a peak? Let's say yes. Empty list returns 0?" **Minute 3, example.** Profits 3, −5, 1, −2, 6 give totals 3, −2, −1, −3, 3. The peak is 3 and the lowest after it is −3, so the answer is 6. **Minute 5, plan.** "Slow way: every pair, $n^2$. Better: carry the best total so far, one pass." **Minute 8, write.**
~~~trace What you'd write, running
def worst_fall(profits):
    total = peak = worst = 0
    for p in profits:
        total += p
        peak = max(peak, total)
        worst = max(worst, peak - total)
    return worst

print(worst_fall([3, -5, 1, -2, 6]))
~~~
**Minute 20, test.** Your example gives 6. Empty gives 0. All positive gives 0. One loss of −4 gives 4, because we said zero counts as a peak. **Minute 25, cost.** "$O(n)$ time, constant memory."
# The words give it away
::table
You hear | Think of | Lesson
"sorted", "find where it changes" | binary search | 6
"longest stretch such that" | sliding window | hash maps and windows
"pair that adds to", "seen before" | dictionary | hash maps and windows
"fewest steps" | breadth first | graphs
"how many ways", "best total" | dynamic programming | 6
"top k", "as data arrives" | heap | heaps
"every combination" | backtracking | recursion
"next bigger to the right" | stack | heaps
# Talk like this
::vs While you're thinking
[Silence for four minutes] || "I'm between a dictionary and sorting. Sorting is $n \log n$ and simple. A dictionary is $n$ but uses memory. With a million rows I'd take the dictionary. Does that sound right?" || They can only score what they hear. And they'll often nudge you.
::vs When you get a hint
Yes, I was about to do that. || "Ah, so I don't need to restart the window. Let me fix that line." || Taking a hint well is a pass. Pretending isn't.
::vs When it's broken
[Changes things at random] || "It gives 5, and I expected 6. I'll run the second step by hand. Total is −2, peak should still be 3... I reset the peak. There it is." || Say expected, actual, then find the first line where they part.
::predict With 8 minutes left your fast solution is half written and buggy. A slow one would take 4 minutes. You... || push on ;; *write the slow one, then say how you'd speed it up ;; apologise || Working beats clever. Then use the last minutes to explain the better idea.
# Test out loud, always the same five
Normal. Empty. One item. All the same. Biggest or most negative. It takes 60 seconds and few candidates do it.
? A 40-minute round. You spend 5 on questions and 7 on a plan. Minutes left? || = 28 || $40 - 12$.
::trap
Starting to type in the first minute. Interviewers remember who asked "can it be empty?"
::fill Your turn
? $n = 1000$. Pairs checked by the slow double loop $n(n-1)/2$? = 499500 || The fast way does 1,000.
? Profits 5, −3, −4, 10. The largest fall from a peak? = 7 || Totals 5, 2, −2, 8.
? Profits −2, −1. With zero as the first peak, the largest fall? = 3 || Total reaches −3.

@@ takehome
goal: Plan a limited time box ;; Hand in work that's easy to trust ;; Present it and take questions
# The marker's view
They open 30 of these. Most have no answer on the first page, no check, and a chart nobody can read. **Be the one that's easy to say yes to.**
# If they say four hours
::table
Time | Do | Stop when
0:00 | read twice, write assumptions, email one question if allowed | you can say the task in one sentence
0:30 | load the data, count rows, plot everything once | nothing surprises you, or you've noted it
1:00 | the simplest answer that works | you have a number
1:45 | check it: another method, or made-up data | they agree
2:30 | **one** improvement | it beats the simple one, or it doesn't. Both are results
3:15 | write up, answer first | a stranger could follow
3:50 | run everything from a clean start | it runs
# The first page
::vs Opening paragraph
In this report we will explore the dataset using a variety of statistical and machine learning techniques. || **The 99% VaR is £1.2m, and I wouldn't use it as it stands.** It was beaten 9 times in 250 days, against 2.5 expected. Weighting recent days cuts that to 4. The main weakness is a data gap in June, described in section 4. || The answer, the evidence, the fix and the warning, in four sentences.
# Check it with something you know
~~~py Test the tester on fake data
import numpy as np
rng = np.random.default_rng(10)

def breaches(r, window=250, level=0.01):
    """Count days worse than the 1% quantile of the window before them."""
    return sum(r[t] < np.quantile(r[t - window:t], level) for t in range(window, len(r)))

calm = rng.normal(0, 1, 10_250)                 # the model is right here
print("steady data:", breaches(calm) / 10_000, "should be about 0.01")
wild = calm * np.where(np.arange(10_250) % 500 < 60, 3, 1)
print("bursts of volatility:", breaches(wild) / 10_000)
~~~
Now when the real data gives 3%, you know it's the data and not your code. Put this check in the write-up. Hardly anyone does.
::predict Your loan model scores an AUC of 0.99. You should... || celebrate ;; submit quickly ;; *look for a column that knows the future || Something like "days overdue at closing" is written after the default. Real credit models usually land between about 0.65 and 0.85.
# Present it
::table Ten minutes, five slides
Slide | Title is a sentence
1 | VaR was beaten 9 times, not 2 or 3
2 | All nine came in one wild month
3 | Weighting recent days fixes most of it
4 | It still fails if a jump comes from nowhere
5 | I'd add a stress test, and here's what I'd need
::vs "Why didn't you use a neural network?"
I didn't have time. || With 1,000 rows it would have learnt the noise. I checked boosted trees, which gained 0.01 in AUC and lost the explanation. I'd revisit it with 50 times the data. || Repeat the question in your head, answer in two sentences, then stop.
? 9 breaches in 250 days, 2.5 expected. How many times too many? || = 3.6 || $9/2.5$.
::trap
Spending 12 hours on a 4-hour task and not saying so. State the time you took. If you went over, say what the extra hours bought.
::fill Your turn
? 10 minutes, 5 slides. Seconds a slide? = 120 || Two minutes each.
? Your method gives 1.20 and the check gives 1.23. Percent apart, to 1 decimal? = 2.5 || $0.03/1.20$.
? 4 hours, 20% kept for writing up. Minutes of writing? = 48 || $0.2 \times 240$.

@@ centres
goal: Know what each exercise is really for ;; Help a group finish ;; Decide with incomplete facts and defend it
# Six exercises, one question each
::table
Exercise | The assessor is asking | You show it by
group task | is the group better with you in it? | structure, inviting, summing up
case study | can you find what matters? | a decision, 3 reasons, a risk
presentation | can you explain simply? | one idea a slide
trading game | do you update and size sensibly? | saying your fair and your edge
technical | do you reason out loud? | assumptions first
senior chat | would I trust you with a client? | honest, curious, brief

Usually a different person scores each one. So after a bad half hour, the next assessor has never heard of it.
# The group task, minute by minute
::ex 25 minutes, five people, one budget || You have £2m and five projects that cost £3.5m in total. Agree which to fund and present for 3 minutes. What do you say, and when?
**Minute 0:** "Shall we take 2 minutes to read, 10 to compare, 8 to decide and 5 to prepare? I'll watch the clock." **Minute 3:** "Before we argue for projects, what are we judging them on? Return, risk and timing?" **Minute 9:** "Sam, you had something on the second one?" **Minute 14:** "So we agree on A and C. That's £1.3m. We're split between B and D for the rest." **Minute 17:** "That's a fair point about D's timing. I've changed my mind." **Minute 20:** "Who's saying what?"
::vs Someone keeps talking over everyone
"Let me finish, please." || "That's useful, and I've noted it. We've nine minutes left and haven't heard on cost. Aisha, what did you think?" || You protected the group and the clock, and nobody lost face.
::vs You disagree with the group
Go quiet, or keep arguing. || "I'd still choose D, because it pays back in a year. But I can see we're four to one, so let's go with B and list D as the next choice. I'll present that slide." || Clear, on record, and you moved it on.
# The case: decide, then explain
::table One page, 20 minutes
Minutes | Do
0 to 3 | read the **question**, then the headings, then the data
3 to 9 | find 3 facts that would change the answer. Ignore the rest
9 to 11 | decide
11 to 18 | write: recommendation, 3 reasons with numbers, main risk, what you'd check next
18 to 20 | check the arithmetic, read it as a stranger
::ex Should the bank lend? || A shipping firm wants £40m over 5 years. Profit before interest is £9m, interest would be £3m, debt would be 4 times profit, and 60% of sales go to one customer.
"**Yes, but £25m, not £40m.** Interest is covered 3 times. Debt at 4 times profit is high for a business that swings with trade. And one customer could end it, so I'd ask for security over two ships and a clause if that contract is lost. First check: when does the contract expire?" There's no single right answer. There is a clear one.
%% 9/3==3 and 9*4==36

::predict You notice an arithmetic slip in your own case halfway through presenting. You... || hope nobody saw ;; *say "that should be 3 times, not 4", what changes, and carry on ;; restart || Calmly correcting yourself is close to the best thing a future risk analyst can show.
# The trading game
Say your fair price, your width and why. After each new card, update **out loud**. Bet small when unsure and more when the edge is large. Don't chase losses. They're scoring decisions, not luck. Practise with the market-making game in the Interview tab.
# If it's online
Join 15 minutes early on the machine you've tested. In breakout rooms, use names, because nobody can see who you're looking at. Unmute, one sentence, pass it on.
# Your questions for them
::vs "Any questions for us?"
No, I think you've covered everything. || "When did risk last stop a trade here, and what happened next?" || It's about their real work, and the answer tells you whether risk matters there.
? Five people, 25 minutes, sharing the talking equally for 20 of them. Minutes each? || = 4 || $20/5$. If you've had ten, you're not helping.
::trap
Treating lunch as a break. It isn't scored on a form, but people talk. Be kind to everyone, including the other candidates. You may work with them.
::fill Your turn
? Budget £2m, projects at £0.8m and £0.5m chosen. £ thousands left? = 700 || $2000 - 1300$.
? Profit £12m, interest £4m. Times covered? = 3 || $12/4$.
? Debt £90m, yearly profit £30m. Debt as a multiple of profit? = 3 || $90/30$.

@@ offers
goal: Turn every rejection into one fix ;; Handle offers and deadlines honestly ;; Make an internship lead to a job
# Read your own data
::graph funnel n=25 a=0.2 b=0.5 c=0.5 | Put in your own numbers. The lowest bar-to-bar step is where your next month should go.
::table
You keep stopping at | It's probably | Fix
no replies | CV, or applying late | one stronger project line, and week one
the online test | pace or accuracy | daily sprints, two mocks a week
the video | structure | three recordings a day
the technical | thinking silently, or gaps | a mock out loud, and one topic a week
the final round | judgement, or "why us" | cases, and one specific fact a firm
::predict You've had 6 rejections, all after the technical interview. What does that say? || You're not good enough ;; *Your CV and tests work, and one stage needs practice ;; Bad luck || Six people wanted to meet you. If your true pass rate there was even 40%, six misses would happen under 5% of the time. So it's fixable and specific.
%% near(.6**6,.0467,.0001)

# The evening after
::ex 20 minutes, while you remember || Write three columns.
**Every question** they asked. **What I said.** **What I'd say now.** Solve the ones you missed the same night. Put them in the review cards here. After five interviews you'll own a list no website has, and questions repeat.
::vs Asking for feedback
Why was I rejected? I thought it went well. || Thank you for letting me know. If you can share one thing that would have made me stronger in the technical part, I'd really value it. I'll be applying again next year. || Easy to answer in one line, so more people do. Many can't say, and that's normal.
# With an offer in your hand
::table
Situation | Say
you need time | "Thank you, I'm really pleased. When do you need my answer?"
you're waiting for another firm | to the other: "I have an offer with a deadline on the 14th. Is there any chance of hearing before then?"
the deadline is too soon | "Could I have until the 21st? I want to say yes properly."
you've accepted | tell the others the same day, and stop interviewing

Accepting and then dropping out is remembered. The industry is small, and people move between firms.
::ex Two offers || A: more pay, a team you barely met. B: less pay, a manager who spent an hour on your project. Which?
Early on, **who teaches you** is worth more than the first year's pay. Ask both: "Who would I sit next to, and what did your last junior work on?" Then choose the one whose answer was specific.
# Eight weeks to earn a return offer
::table
Week | Do
1 | ask "what would a great result look like?" and write it down
2 | show rough work. Mistakes are cheap now
3 and 4 | one short update every Friday: done, next, stuck
5 | ask "what should I do differently?" There's still time
6 | finish. Not perfect: **used by someone**
7 | document it so it runs without you
8 | present it, thank people by name, say you'd like to come back
::vs When you're stuck
[Struggles quietly for two days] || "I've tried A and B. A fails because the dates don't match. I think the join is wrong. Could you look at it for five minutes?" || Try for an hour, then ask with what you've tried. Nobody minds that question.
? Each application has a 6% chance, independent. After 25, the chance of at least one offer, in percent to a whole number? || = 79 ~0.5 || $1 - 0.94^{25}$.
::say
"I didn't get it last year. The feedback was that I jumped to formulas. So since then I say my assumptions first, and I've done about thirty problems out loud." Few sentences impress more.
::trap
Comparing your week three with somebody else's highlight. You see their offers, not their rejections.
::fill Your turn
? 40 applications, 8 interviews. The pass rate at the first stage, in percent? = 20 || $8/40$.
? 8 first interviews, 2 finals. That pass rate, in percent? = 25 || $2/8$.
? Which costs fewer extra applications: raising a stage from 20% to 40%, or doubling applications? Type 1 for the first. = 1 || The same effect, with none.
`);
