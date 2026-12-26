/* Chapters 1 and 2: general principles and brain teasers. The format is described in js/deep.js. */
addDeep(String.raw`
@@ liveproblems
goal: Open any problem with the same calm routine ;; Talk so that a wrong turn still earns marks ;; Check an answer in ten seconds
# The five moves
Most candidates lose marks for silence, not for being wrong. An interviewer can only grade what they hear. So use the same five moves every time, out loud.
- **Restate.** Say the problem back in your own words and ask one question about anything unclear.
- **Shrink.** Try the smallest version. Two cards, not fifty-two.
- **Name.** Give the unknown a letter, and say what the letter means.
- **Solve.** Do the algebra slowly and narrate each line.
- **Check.** Test an extreme case, the units, or the size of the number.
::predict You've been stuck for a minute. What is the best thing to say? || "Sorry, I don't know this one." ;; *"Counting directly is getting messy, so I'll try three cards and look for a pattern." ;; Nothing, until you have it || It tells the interviewer where you are and what you'll try next. It also invites a nudge in the right direction.
# The routine on a real question
::ex Two dice, one larger || You roll two fair dice. What's the chance the first shows a strictly larger number than the second?
**Restate.** "Two ordinary dice, and a tie doesn't count as larger?" Yes.
**Shrink.** With two-sided dice there are 4 outcomes: (1,1), (1,2), (2,1), (2,2). The first is larger in 1 of 4. Ties take 2 of 4, and the rest splits evenly.
**Name.** Let $p$ be the chance the first is larger. By symmetry the second is larger with the same chance $p$.
::steps Solve it with symmetry
p + p + P(\text{tie}) &= 1 || One of the three must happen
P(\text{tie}) &= \dfrac{6}{36} = \dfrac16 || Six doubles out of 36 rolls
2p &= 1 - \dfrac16 = \dfrac56 || Move the tie across
p &= \dfrac{5}{12} || Halve it
%% F(sum(a>b for a in range(1,7) for b in range(1,7)),36)==F(5,12)

::graph dice e=up t=1 | All 36 rolls, with the ones where the second die is larger marked. The unmarked triangle on the other side is the same size, and the diagonal between them is the ties. Try the other events too.
**Check.** A bit under a half makes sense, because ties take some away. With 100-sided dice, ties are rare and the answer should be close to a half: $\frac12(1 - \frac1{100}) = 0.495$. Good.
# Three checks that catch most mistakes
- **Extremes.** Put in 0, 1 or a huge number. A probability must stay between 0 and 1.
- **Symmetry.** Swap two players who are treated alike. The answer shouldn't change.
- **Size.** Round everything and redo it in your head. If the exact answer is 38 and your rough one is 400, find out why.
::say
"Before I give you that as final, let me test it. If there were only one player the formula should give 1. It does. And as the number grows it falls towards zero, which is what I'd expect."
::fill Your turn: three-sided dice
? How many equally likely outcomes are there for two three-sided dice? = 9 || Three times three.
? How many are ties? = 3 || (1,1), (2,2) and (3,3).
? What is the chance the first is strictly larger? = 1/3 ~0.004 || The other 6 split evenly, so $3/9 = 1/3$.

@@ fermi
goal: Break an unknown number into parts you can guess ;; Keep the arithmetic to one digit and powers of ten ;; Say how wrong you might be
need: Powers of ten || $10^a \times 10^b = 10^{a+b}$. A thousand is $10^3$, a million is $10^6$ and a billion is $10^9$. So a million divided by a hundred is $10^{6-2} = 10^4$, ten thousand.
# Build a chain
Nobody expects you to know how many litres of tea Britain drinks in a day. They want to watch you turn it into numbers you can defend.
::steps Tea drunk in the UK each day
\text{people} &\approx 7 \times 10^7 || About 70 million people
\text{who drink tea} &\approx 4 \times 10^7 || Say a bit over half
\text{cups each} &\approx 2.5 || Some have one, some have six
\text{cup size} &\approx 0.25\ \text{litres} || Four cups to a litre
\text{total} &\approx 4 \times 10^7 \times 2.5 \times 0.25 || Multiply the chain
&= 2.5 \times 10^7\ \text{litres} || About 25 million litres
%% abs(4e7*2.5*.25-2.5e7)<1

Then check it against something you know. That's about ten Olympic pools, since a pool holds about 2.5 million litres. For a whole country in a day, that's believable.
# How wrong could it be?
Each guess might be off by some factor. The errors partly cancel, because you'll be high on some and low on others. If you have four guesses, each typically within a factor of 1.5, the errors combine like a random walk on a *ratio* scale.
::steps Combining the errors
\text{one guess} &: \times 1.5^{\pm 1} || Up or down by a factor of 1.5
\text{four guesses} &: \times 1.5^{\pm\sqrt4} || Independent errors add in squares, so use the square root of 4
1.5^2 &= 2.25 || So the answer is good to about a factor of 2
%% abs(1.5**2-2.25)<1e-12

::predict You split one hard guess into six easier ones. What usually happens to the total error? || It gets six times worse ;; *It often gets better, because small independent errors partly cancel ;; It vanishes || Splitting helps when each part is easier to guess than the whole. If all your guesses lean the same way, though, nothing cancels.
# Two ways to one number
The strongest move is a second estimate by a different route. For yearly spending on coffee in a city, start once from the drinkers (people × cups × price) and once from the shops (shops × customers × spend). If they agree within a factor of 2 or 3, say so. If not, ask which guess is weakest.
::say
"I get about 25 million litres. My weakest guess is the share of people who drink tea. If that were 30% instead of 55%, I'd have about 14 million, so I'm comfortable saying 10 to 40 million."
::fill Your turn: petrol stations
? A town has 100,000 cars. Each fills up once every 10 days. How many fill-ups happen a day? = 10000 || $10^5 / 10 = 10^4$.
? A pump serves one car every 5 minutes and is busy for 10 hours a day. How many cars does one pump serve a day? = 120 || 12 an hour for 10 hours.
? With 8 pumps in a station, roughly how many stations does the town need? Round to the nearest whole number. = 10 ~1 || $10000 / 960 \approx 10.4$.

@@ simplify
goal: Shrink a puzzle to one or two players and build back up ;; Solve a game from its last move ;; Turn an endless expression into one equation
need: Solving a quadratic || $x^2 - bx - c = 0$ has solutions $x = \dfrac{b \pm \sqrt{b^2 + 4c}}{2}$. For $x^2 - x - 6 = 0$ that's $\frac{1 \pm 5}{2}$, so $x = 3$ or $-2$.
# Start from one
Here is a game with a big scary number in it.
::ex Splitting a prize || Five ranked colleagues share 100 gold tokens. The highest ranked proposes a split and everyone votes, the proposer included. If at least half say yes, it's done. Otherwise the proposer goes home with nothing and the next one proposes. Everyone wants tokens first, and if it makes no difference to their tokens they vote no. What does the top person propose?
With five people it's a fog of threats. So ask what happens with one, then two, then three. Call them 1 (lowest) to 5 (highest).
::steps Build it up from the end
\text{1 left:}\ & (100) || They keep everything
\text{2 left:}\ & (0,\ 100) || Person 2's own vote is half of 2, so they win alone
\text{3 left:}\ & (1,\ 0,\ 99) || 3 needs one more vote. Person 1 gets 0 if this fails, so one token buys them
\text{4 left:}\ & (0,\ 1,\ 0,\ 99) || 4 needs one more vote. Person 2 would get 0 next round, so they're cheapest
\text{5 left:}\ & (1,\ 0,\ 1,\ 0,\ 98) || 5 needs two more. 1 and 3 would get 0 next round, so one token each
%% 98+1+1==100

The top person keeps 98. Nobody would guess that, but each line only used the line above it. That method is called **backward induction**.
::key Backward induction
Solve the game with one stage left. Then use that answer to solve it with two stages left. Repeat until you reach the start.
At each stage ask one question: what does each player get if this proposal fails?
# Take-away games
::graph takeaway n=6 m=3 | Red positions are lost for whoever has to move. Slide the largest allowed take and see where they land: always at multiples of one more than it.
Take turns removing 1 to $m$ counters, and the last counter wins. Why are multiples of $m + 1$ lost?
::steps The reason, not just the pattern
n &= 0 || If nothing is left, you've already lost: the other player took the last one
1 \le n &\le m || Take them all and win
n &= m + 1 || Whatever you take, between 1 and $m$ remain, so the other player wins
\text{you take } k &\Rightarrow \text{I take } (m + 1 - k) || Each pair of turns removes exactly $m + 1$
%% all((lambda W:W[n]==(n%4!=0))((lambda f:[f(f,i) for i in range(20)])(lambda f,i:any(not f(f,i-k) for k in (1,2,3) if k<=i))) for n in range(20))

? With 50 counters and takes of 1 to 6, how many should you take first? || = 1 || Leave a multiple of 7. 49 is one, so take 1.
# When the thing contains itself
::steps An endless square root
x &= \sqrt{6 + \sqrt{6 + \sqrt{6 + \cdots}}} || Name the whole thing $x$
x &= \sqrt{6 + x} || Everything under the first root after the 6 is $x$ again
x^2 &= 6 + x || Square both sides
(x - 3)(x + 2) &= 0 || Factorise
x &= 3 || It can't be negative
%% abs((lambda x:[x:=(6+x)**.5 for _ in range(60)][-1])(0)-3)<1e-9

One honest caveat earns extra credit. Naming it $x$ assumes it settles to a number. Here it does: starting from $\sqrt6 = 2.449$, each new layer pushes it up, and it can never pass 3, because $\sqrt{6 + 3} = 3$.
::ex A continued fraction || What is $1 + \dfrac{1}{2 + \dfrac{1}{2 + \cdots}}$?
Let $y$ be the repeating part, $y = \frac{1}{2 + y}$. Then $y^2 + 2y - 1 = 0$, so $y = -1 + \sqrt2$. The whole expression is $1 + y = \sqrt2$. Endless fractions like this are how calculators once stored square roots.
%% abs(1+1/(2+1/(2+1/(2+1/(2+1/(2+1/2.414)))))-2**.5)<1e-4

::fill Your turn: an endless product
? Let $x = \sqrt{5\sqrt{5\sqrt{5\cdots}}}$. Then $x^2$ equals what number times $x$? = 5 || Under the first root is $5x$.
? So what is $x$? = 5 || $x^2 = 5x$ and $x$ isn't 0.

@@ logic
goal: Count what each test can tell you before you design it ;; Use burning, pouring and crossing puzzles as scheduling problems ;; Reason about what others know
# Count the outcomes first
A balance scale has three results: left heavy, right heavy, or level. So two weighings have $3 \times 3 = 9$ results, and $n$ weighings have $3^n$. You can't separate more possibilities than you have results.
::graph weigh n=2 | Each weighing splits what's left into three. The most coins you can sort, when you know the odd one is heavier, is three to the power of the number of weighings.
::ex Nine parcels || One of 9 identical parcels is slightly heavier. Find it in 2 weighings.
Nine possibilities, nine results, so every weighing must split into equal thirds. Weigh 3 against 3. If one side drops, it's in there. If it's level, it's in the 3 you left out. Now weigh 1 against 1 out of those three.
# Heavier or lighter?
If you don't know whether the odd one is heavy or light, each parcel brings two possibilities. That costs you.
::steps The most coins for n weighings
2N &\le 3^n || $N$ coins, each might be heavy or light
2N &\le 3^n - 1 || With an even number on the pans, one result is wasted
N &\le \dfrac{3^n - 1}{2} - 1 = \dfrac{3^n - 3}{2} || The first weighing needs equal numbers on each pan, which loses one more
n = 3:\ N &\le 12 || So 12 coins in 3 weighings is the most possible
%% (3**3-3)//2==12

::steps How 12 coins work
\text{weigh}\ &1234 \text{ against } 5678 || Leave 9 to 12 out
\text{level:}\ &\text{it's in 9 to 12} || Weigh 9, 10, 11 against three known good coins. If they tip, you know heavy or light with 3 left. If level, it's 12
\text{left drops:}\ &\text{1 to 4 heavy, or 5 to 8 light} || Eight possibilities, two weighings, nine results. Just enough
\text{weigh}\ &1, 2, 5 \text{ against } 3, 4, 6 || Mix the sides so each result leaves at most 3 possibilities
\text{left drops:}\ &\text{1 heavy, 2 heavy or 6 light} || Weigh 1 against 2 to finish
\text{level:}\ &\text{7 light or 8 light} || Weigh 7 against 8, and the lighter one is it

::predict Four coins, one is odd, and you don't know if it's heavy or light. Can two weighings on their own always find the odd coin AND say which way? || Yes ;; *No || Four coins with two possibilities each is 8, and there are 9 results. But the first weighing must put equal numbers on the pans: 1 against 1 leaves four possibilities if level, and only three results remain. 2 against 2 leaves four. Counting says "maybe", and the detail says no. With $n = 2$ the limit is $(9 - 3)/2 = 3$.
# Schedules: who goes together?
::ex Four through a tunnel || Four people must cross a dark tunnel with one lamp. At most two go at a time, and the lamp must be carried each way. They take 1, 3, 7 and 9 minutes, and a pair moves at the slower person's speed. What's the fastest total?
The natural plan is for the fastest person to escort everyone: $3 + 1 + 7 + 1 + 9 = 21$. But then both slow people cost you their full time. Send the two slowest **together**, so 7 hides inside 9.
::steps The better plan
\text{1 and 3 cross} &: 3 || Put two quick people on the far side first
\text{1 returns} &: 1 || One comes back with the lamp
\text{7 and 9 cross} &: 9 || The slow pair share one trip
\text{3 returns} &: 3 || The other quick person was waiting there to bring it back
\text{1 and 3 cross} &: 3 || Done
\text{total} &= 19 || Beats 21
%% min(3+1+7+1+9,3+1+9+3+3)==19

With times $a \le b \le c \le d$, escorting costs $2a + b + c + d$ and pairing costs $a + 3b + d$. Pairing wins when $2b < a + c$. Here $6 < 8$, so it wins. If the second person took 5 minutes, $10 > 8$ and escorting is better.
::ex Uneven fuses || Two fuses each burn for exactly 40 minutes, but unevenly. Measure 30 minutes.
Uneven burning means half the length tells you nothing. But lighting **both ends** always halves the remaining time. Light fuse A at both ends and fuse B at one end. When A is gone, 20 minutes have passed and B has 20 left. Light B's other end: it finishes in 10 more. Total 30.
# Trailing zeros
How many zeros are at the end of $80!$? A zero needs a factor of 10, which is $2 \times 5$. Factors of 2 are plentiful, so count the fives.
::steps Count the fives
\lfloor 80/5 \rfloor &= 16 || Multiples of 5 give one each
\lfloor 80/25 \rfloor &= 3 || 25, 50 and 75 give a second five
\lfloor 80/125 \rfloor &= 0 || Too big
\text{zeros} &= 19 || Add them
%% len(str(math.factorial(80)))-len(str(math.factorial(80)).rstrip('0'))==19

? How many zeros end $130!$? || = 32 || $26 + 5 + 1 = 32$. The last one is because $125 = 5^3$ has a third five.
%% len(str(math.factorial(130)))-len(str(math.factorial(130)).rstrip('0'))==32

# What do they know that I know?
::ex The number of stickers || Three students each have a red or white sticker on their forehead and see only the others'. A teacher says "at least one is red". She asks them all together, again and again, "do you know your colour?" In fact all three are red. What happens?
Shrink it. If only **one** were red, that student would see two whites and know at once, at the first asking. If **two** were red, each sees one red. Nobody answers at the first asking, so each thinks: "if mine were white, that one would have known. So mine is red." They both know at the second asking. With **three** red, the same step carries it to the third asking.
::key Common knowledge
The teacher's remark told nobody anything new about the stickers. Everyone could already see a red one.
What it changed is that everyone now knows that everyone knows. Each silent round then removes one possibility.
::fill Your turn
? Known heavier coin among 80. Fewest weighings that guarantee finding it? = 4 || $3^3 = 27$ is too few and $3^4 = 81$ is enough.
? A tennis club has 200 players in a knockout. How many matches in all? = 199 || One player goes out per match.
? How many zeros end $100!$? = 24 || $20 + 4 = 24$.

@@ lateral
goal: Find a colour or remainder that never changes ;; Tell truth-tellers from liars with one question ;; Share a total without sharing the parts
# Colour the board
::graph board c=same n=8 | The two missing squares share a colour. Switch them to different colours and compare the counts.
::steps Why it can't be done
\text{squares left} &= 64 - 2 = 62 || So 31 dominoes would be needed
\text{each domino} &= 1\ \text{dark} + 1\ \text{light} || Neighbouring squares always differ
\text{31 dominoes} &= 31\ \text{dark} + 31\ \text{light} || Add them up
\text{board has} &= 30\ \text{and}\ 32 || Opposite corners share a colour
30 &\ne 31 || Contradiction, so no covering exists

The colouring wasn't in the question. You added it. That's the skill: **invent a label** that every legal move treats the same way.
::ex Bricks in a crate || Can a 6 × 6 × 6 crate be packed completely with bricks of size 1 × 2 × 4?
The volume works: $216 / 8 = 27$. Now colour the crate in blocks of 2 × 2 × 2, like a 3 × 3 × 3 chessboard. There are 27 blocks, so 14 of one colour and 13 of the other. A 1 × 2 × 4 brick always covers 4 small cubes of each colour, wherever you put it. So 27 bricks need 108 of each, but there are $14 \times 8 = 112$ and 104. Impossible.
%% (14*8,13*8,27*4)==(112,104,108)

::predict A chessboard loses any one dark and any one light square. Can 31 dominoes always cover the rest? || *Yes ;; No, it depends which two || It's a theorem by Ralph Gomory. Draw one closed loop through all 64 squares. Colours alternate along it, so removing one of each leaves pieces of even length, and dominoes fill them.
# One question, two guards
::ex Guards who know each other || Two guards stand at two doors. One always tells the truth and one always lies, and you can't tell which. One door is safe. You may ask one guard one question.
You need a question whose answer is the same whoever you ask. Put both guards inside it: "Which door would the **other** guard say is safe?"
::steps Follow the two cases
\text{truth-teller} &\to \text{reports the lie} || Honestly tells you the liar's wrong door
\text{liar} &\to \text{lies about the truth} || Twists the truthful answer into the wrong door
\text{both} &\to \text{wrong door} || One lie passes through in either case, so take the other door

The hidden idea is multiplying by $-1$ exactly once. A question that passes through the liar **twice** also works: "If I asked you whether the left door is safe, would you say yes?" A liar lies about their lie, and two lies cancel.
# Two locks and a hostile post
::ex Sending a necklace || You want to post a necklace to a friend. Anything in an unlocked box is stolen. You each have a padlock and only your own key. How do you do it?
Send the box with your lock on it. Your friend adds their own lock and sends it back. You remove yours and return it. They open theirs. The box is always locked, and no key ever travels. The same idea, with numbers for padlocks, is behind the key exchange that secures most websites.
# Totals without secrets
::steps Average pay, nobody reveals theirs
\text{A picks random } R &: \text{passes } R + a || $R$ hides $a$
\text{B passes} &: R + a + b || B can't undo $R$
\text{C passes} &: R + a + b + c || Neither can C
\text{A subtracts } R &: a + b + c || Only the total comes out

What if two people compare notes? B's two neighbours, A and C, know what went in and what came out, so they can find $b$. To defend against that, everyone splits their number into random pieces and gives one piece to each person.
# Use a second signal
::ex Three switches || Three switches outside a closed room control three old-style bulbs inside. You may enter once. How do you match them all?
On or off separates only two groups. So use heat. Turn on the first for ten minutes, turn it off, turn on the second, and go in. The lit bulb is the second, the **warm** dark one is the first, and the cold one is the third.
? With the same trick, using on or off and warm or cold, how many switches could you match in one visit? || = 4 || Four states: on and warm, on and cold (just switched on), off and warm, off and cold.
# Digits of a cube
::steps The digital root trick
N &\equiv \text{sum of its digits} \pmod 9 || Because $10 \equiv 1$, every power of 10 is too
n^3 &\equiv 0,\ 1,\ \text{or}\ 8 \pmod 9 || Cube 0 to 8 and reduce
\text{sum of digits} &= 14 || Suppose someone claims such a number is a cube
14 &\equiv 5 \pmod 9 || Not on the list, so it can't be a cube
%% {n**3%9 for n in range(9)}=={0,1,8}

::say
"I can't see a calculation here, so I'll look for something that never changes. Every domino covers one of each colour, so let me count colours."
::fill Your turn
? A 10 × 10 board loses two squares of the same colour. How many squares of the scarcer colour are left? = 48 || 50 of each, minus 2.
? Is a number whose digits add to 26 possibly a cube? Give its remainder mod 9. = 8 || 8 is on the list, so it's possible. The test can only rule things out.

@@ symmetry
goal: Replace a calculation with "these two are alike" ;; Balance two piles you can't see ;; Pass one bit of information reliably
# Two things that can't be told apart
If swapping two names leaves the question unchanged, their answers must be equal. That single sentence replaces pages of algebra.
::ex Last bus seat || Fifty people board a coach with 50 numbered seats. The first sits in a random seat. Each later person takes their own seat if it's free, or a random free one if not. What's the chance the last person gets their own seat?
::steps Look only at two seats
\text{when the last boards} &: \text{1 seat is left} || Everyone else has sat down
\text{that seat} &\in \{\text{seat 1},\ \text{seat 50}\} || Any other seat would have been taken by its owner
\text{each random choice} &: \text{1 and 50 equally likely} || Nobody choosing at random treats them differently
P &= \dfrac12 || So it's an even chance

::predict With 500 people instead of 50, the chance is... || Almost 0 ;; *Still one half ;; Almost 1 || The argument never used the number 50. Only two seats matter: the first person's and the last person's.
# Equal piles in the dark
::ex Coins under a blanket || A hundred coins lie on a table in the dark, and 12 show heads. You can't feel which. Make two piles with the same number of heads.
Take any 12 coins as pile A and leave 88 as pile B. Then turn **every** coin in pile A over.
::steps Let the algebra do it
\text{heads in A} &= h || Unknown
\text{heads in B} &= 12 - h || The rest of the 12
\text{after flipping A} &= 12 - h || All 12 coins turn over, so its $12 - h$ tails become heads
\text{A} &= \text{B} || Equal, whatever $h$ was
%% all((12-h)==(12-h) for h in range(13))

# One look is worth three
::ex Wrong labels || Three sealed tins hold only tea bags, only coffee pods, or a mix. The labels say Tea, Coffee and Mixed, and **every label is wrong**. Take one item from one tin and fix all the labels.
Choose the tin marked Mixed. It isn't mixed, so whatever you draw tells you everything about it. Suppose it's tea. Then this is the tea tin. The tin marked Coffee isn't coffee and isn't tea, so it's mixed. The last is coffee. The labels Tea and Coffee are interchangeable, so starting there could never be the special choice. Look for the **odd one out**.
# Say one bit
::ex The lamp in the lobby || Twenty new staff work alone and visit the lobby one at a time, in a random endless order. There's one lamp, off at the start. They may agree a plan beforehand. How can someone eventually say for certain that everyone has visited?
A lamp holds one bit, and everyone can change it. So give people different jobs. One person is the **counter**.
- Everyone else: the first time you find it off, switch it on. Otherwise leave it alone.
- The counter: whenever you find it on, switch it off and add one.
When the counter reaches 19, everyone has been.
::steps Roughly how long does that take?
\text{for each count} &: \text{a new person, then the counter} || The two steps alternate
\text{counter's turn} &\approx 20\ \text{visits} || Chance 1 in 20 each visit
\text{new person} &\approx \tfrac{20}{19},\ \tfrac{20}{18}, \dots, \tfrac{20}{1} || Fewer remain each time
\text{total} &= 19 \times 20 + 20\left(1 + \tfrac12 + \cdots + \tfrac1{19}\right) || Add both kinds
&\approx 380 + 71 = 451 || Visits to the lobby
%% abs(380+20*sum(1/k for k in range(1,20))-451)<1

# Symmetry with probability
::ex One extra coin || Priya flips 11 fair coins and Sam flips 10. What's the chance Priya gets more heads?
Compare Priya's first 10 with Sam's 10. Either she's ahead (chance $x$), behind (also $x$) or level (chance $1 - 2x$). If level, her last coin decides, with chance a half.
::steps
P &= x + \tfrac12(1 - 2x) || Ahead already, or level and the last coin is a head
&= x + \tfrac12 - x || Multiply out
&= \tfrac12 || $x$ cancels, so you never need it
%% abs(sum(C(11,a)*C(10,b) for a in range(12) for b in range(11) if a>b)/2**21-.5)<1e-12

::fill Your turn
? 60 coins in the dark, 17 heads. How many do you take and flip? = 17 || As many as there are heads.
? Five friends sit in random seats in a row. What is the chance that Ana is left of Ben? = 1/2 || Swap their names and nothing changes.
? Shuffle a deck. What is the chance the ace of spades comes before all the other aces? = 1/4 || Four alike aces, each equally likely to be first.

@@ algebra
goal: Move powers and logs around without fear ;; Sum any geometric series ;; Rearrange an equation one honest step at a time
# Powers
Everything about powers follows from counting how many times you multiply.
::steps Where the rules come from
a^3 \times a^2 &= (a\,a\,a)(a\,a) = a^5 || Five in all, so add the powers
\dfrac{a^5}{a^2} &= a^3 || Two cancel, so subtract
(a^2)^3 &= a^2\,a^2\,a^2 = a^6 || Three lots of two, so multiply
a^0 &= \dfrac{a^3}{a^3} = 1 || Subtracting equal powers leaves 0
a^{-2} &= \dfrac{a^0}{a^2} = \dfrac1{a^2} || A negative power is a division
a^{1/2} &= \sqrt a || Because $a^{1/2} \times a^{1/2} = a^1$
%% 2**3*2**2==2**5 and (2**2)**3==2**6

# Logs
$\log_b x$ asks: *what power of $b$ gives $x$?* So $\log_2 8 = 3$. The natural log $\ln$ uses $\e \approx 2.718$.
::key The three log rules
$\ln(xy) = \ln x + \ln y$
$\ln(x/y) = \ln x - \ln y$
$\ln(x^k) = k\ln x$
::steps Why logs turn times into plus
x = \e^p,\quad y &= \e^q || So $p = \ln x$ and $q = \ln y$
xy &= \e^p\e^q = \e^{p+q} || Add the powers
\ln(xy) &= p + q = \ln x + \ln y || Take the log of both sides
::ex How long to double? || Money grows 7% a year. How long until it doubles?
::steps
1.07^t &= 2 || Set it up
t\ln 1.07 &= \ln 2 || Take logs, and the power comes down
t &= \dfrac{0.6931}{0.0677} \approx 10.2 || Divide
%% abs(math.log(2)/math.log(1.07)-10.245)<.01

For small rates $\ln(1 + r) \approx r$, so $t \approx 0.69/r$. That's the "rule of 70": divide 70 by the percentage.
# Geometric series
::steps Sum it with one trick
S &= a + ar + ar^2 + \cdots + ar^{n-1} || Each term is $r$ times the last
rS &= ar + ar^2 + \cdots + ar^{n} || Multiply everything by $r$: the same list, shifted along
S - rS &= a - ar^n || Subtract. All the middle terms cancel
S &= \dfrac{a(1 - r^n)}{1 - r} || Divide by $1 - r$
S_\infty &= \dfrac{a}{1 - r} || If $|r| < 1$ then $r^n \to 0$
%% abs(sum(3*.8**k for k in range(200))-15)<1e-9

::predict $\frac13 + \frac19 + \frac1{27} + \cdots$ equals... || 1/3 ;; *1/2 ;; 1 || Here $a = \frac13$ and $r = \frac13$, so the sum is $\frac{1/3}{2/3} = \frac12$.
::ex With counting numbers in front || Find $T = 1x + 2x^2 + 3x^3 + \cdots$ for $|x| < 1$. It turns up whenever you average a waiting time.
::steps
T - xT &= x + x^2 + x^3 + \cdots || Each term loses one copy of the one before: $2x^2 - x^2$, $3x^3 - 2x^3$, ...
(1 - x)T &= \dfrac{x}{1 - x} || The right side is an ordinary geometric series
T &= \dfrac{x}{(1 - x)^2} || Divide again
%% abs(sum(k*.5**k for k in range(1,200))-2)<1e-9

With $x = \frac12$, $T = 2$: the average number of flips to the first head.
# Rearranging without mistakes
One rule: do the same thing to both sides, and write what you did. Watch two traps. Multiplying an inequality by a negative number flips it. And you can't divide by something that might be zero.
::steps Make r the subject of a loan equation
A &= P(1 + r)^n || Start
\dfrac AP &= (1 + r)^n || Divide by $P$
\left(\dfrac AP\right)^{1/n} &= 1 + r || Take the $n$th root
r &= \left(\dfrac AP\right)^{1/n} - 1 || Subtract 1

::fill Your turn
? What is $\log_2 32$? = 5 || $2^5 = 32$.
? What is $4 + 2 + 1 + \frac12 + \cdots$? = 8 || $\frac{4}{1 - 1/2}$.
? Simplify $\ln(\e^3 \times \e^4)$. = 7 || Add the powers, and $\ln$ undoes $\e$.
? By the rule of 70, how many years does 5% growth take to double? = 14 || $70/5$.

@@ patterns
goal: Test a sequence in a fixed order ;; Use differences to find a formula ;; Know when a pattern can't be trusted
# A checklist, not inspiration
Online tests give you about 15 seconds. Try these in order and stop at the first that fits.
- **Differences.** Subtract neighbours. If they're steady, or change steadily, you've got it.
- **Ratios.** Divide neighbours.
- **Two back.** Does each term come from the previous two?
- **Two woven sequences.** Look at every other term.
- **Known lists.** Squares, cubes, primes, triangular numbers, each plus or minus 1.
::ex Four quick ones || 3, 8, 15, 24, ? and 2, 6, 18, 54, ? and 1, 4, 5, 9, 14, ? and 5, 20, 7, 18, 9, 16, ?
**35**: the differences are 5, 7, 9, so next is 11. Or see $n^2 - 1$. **162**: times 3. **23**: add the previous two. **11**: two sequences woven together, 5, 7, 9, **11** and 20, 18, 16.
# Differences give you a formula
If the second differences are constant, the formula is a quadratic.
::steps From 4, 9, 18, 31 to a formula
\text{first differences} &= 5,\ 9,\ 13 || Subtract neighbours
\text{second differences} &= 4,\ 4 || Constant, so it's $an^2 + bn + c$
2a &= 4,\ a = 2 || The second difference is always $2a$
3a + b &= 5,\ b = -1 || The first difference from $n = 1$ to $n = 2$ is $a(4 - 1) + b$
a + b + c &= 4,\ c = 3 || Put $n = 1$
u_n &= 2n^2 - n + 3 || Check $n = 4$: $32 - 4 + 3 = 31$
%% [2*n*n-n+3 for n in range(1,5)]==[4,9,18,31]

::graph stairs n=6 | A staircase of steps 1, 2, 3 and so on. Two copies make a rectangle, which is why the totals 1, 3, 6, 10, 15 follow a quadratic.
# Pairs of rules
Hard sequences often apply two rules in turn, such as "double, then subtract 1". Write the operation **between** terms, not just the difference.
? What comes next: 3, 6, 5, 10, 9, 18, ? || = 17 || Double, subtract 1, double, subtract 1. $18 - 1 = 17$.
::trap
A pattern isn't a proof. Join $n$ points on a circle with every possible line and count the regions: 1, 2, 4, 8, 16. The next is 31, not 32. In a test, answer 32 if you must. In an interview, say why the pattern should continue.
%% [C(n,4)+C(n,2)+1 for n in range(1,7)]==[1,2,4,8,16,31]

::fill Your turn
? 7, 10, 16, 25, 37, ? = 52 || Differences 3, 6, 9, 12, then 15.
? 2, 3, 5, 9, 17, ? = 33 || Double and subtract 1, or differences 1, 2, 4, 8, 16.
? 1, 8, 27, 64, ? = 125 || Cubes.

@@ series
goal: Derive the sums of $n$ and $n^2$ yourself ;; Find missing and repeated numbers from totals ;; Plan drops and weighings with a sum
need: Telescoping || If each term is a difference, such as $(b_1 - b_0) + (b_2 - b_1) + (b_3 - b_2)$, the middle cancels and only $b_3 - b_0$ survives. The sum folds up like a telescope.
# Two copies make a rectangle
::graph stairs n=6 | The blue staircase is the sum. The second copy, turned round, fills an n by n + 1 rectangle.
::steps The sum of the first n numbers
S &= 1 + 2 + \cdots + (n-1) + n || Forwards
S &= n + (n-1) + \cdots + 2 + 1 || Backwards
2S &= (n+1) + (n+1) + \cdots + (n+1) || Add the columns. There are $n$ of them
S &= \dfrac{n(n+1)}{2} || Halve
%% all(sum(range(n+1))==n*(n+1)//2 for n in range(50))

# The sum of squares, from nothing
You don't need to remember this formula if you can rebuild it. The trick is to telescope the **next** power up.
::steps Derive it by telescoping cubes
(k+1)^3 - k^3 &= 3k^2 + 3k + 1 || Multiply out and cancel $k^3$
\sum_{k=1}^{n}\left[(k+1)^3 - k^3\right] &= (n+1)^3 - 1 || The left side folds up
(n+1)^3 - 1 &= 3\sum k^2 + 3\,\dfrac{n(n+1)}2 + n || Add the right side term by term
3\sum k^2 &= (n+1)^3 - 1 - n - \dfrac{3n(n+1)}{2} || Isolate what you want
&= (n+1)\left[(n+1)^2 - 1 - \dfrac{3n}{2}\right] || Take out $n + 1$
&= (n+1)\left[n^2 + \dfrac n2\right] = \dfrac{n(n+1)(2n+1)}{2} || Tidy the bracket
\sum_{k=1}^{n} k^2 &= \dfrac{n(n+1)(2n+1)}{6} || Divide by 3
%% all(sum(k*k for k in range(n+1))==n*(n+1)*(2*n+1)//6 for n in range(50))

There's a quicker way if you're willing to guess the shape. Adding up squares should give a cubic, $an^3 + bn^2 + cn + d$. Use $n = 0, 1, 2, 3$ to get four equations: $d = 0$, $a + b + c = 1$, $8a + 4b + 2c = 5$, $27a + 9b + 3c = 14$. They give $a = \frac13$, $b = \frac12$, $c = \frac16$, the same formula.
%% list(sp.Matrix([[1,1,1],[8,4,2],[27,9,3]]).solve(sp.Matrix([1,5,14])))==[sp.Rational(1,3),sp.Rational(1,2),sp.Rational(1,6)]

# What's missing?
::ex Two missing numbers || The numbers 1 to 30 are written on cards, and two are lost. The rest add to 428 and their squares add to 8,770. Which two?
::steps
x + y &= \dfrac{30 \times 31}{2} - 428 = 37 || The full total is 465
x^2 + y^2 &= \dfrac{30 \times 31 \times 61}{6} - 8770 = 685 || The full total of squares is 9455
2xy &= (x + y)^2 - (x^2 + y^2) = 1369 - 685 || Because $(x+y)^2 = x^2 + 2xy + y^2$
xy &= 342 || Halve 684
t^2 - 37t + 342 &= (t - 18)(t - 19) = 0 || $x$ and $y$ are the roots of $t^2 - (\text{sum})t + \text{product}$
\{x, y\} &= \{18,\ 19\} || Check: they add to 37
%% 9455-18**2-19**2==8770 and 18*19==342 and 465-37==428

There's a free check here. $2xy$ must come out even. If it doesn't, somebody added up wrongly.
::predict A list has 1 to 100 with one number written twice and one missing. How many facts do you need to find both? || One, the total ;; *Two, such as the total and the total of squares || Two unknowns need two equations. The total alone gives only their difference.
# A drop plan
::ex Two test phones || A phone case is rated to survive drops from some floor of a 60-floor building. You have 2 identical phones. What's the fewest drops that guarantees finding the highest safe floor?
With one phone you must go up one floor at a time. With two, use the first to jump. If the first breaks, the second creeps through the gap. To keep the **worst case** equal wherever it breaks, each jump must be one shorter than the last.
::steps
\text{first drop at floor } x &: 1 + (x - 1) = x || If it breaks, $x - 1$ single steps remain
\text{next jump} &= x - 1 || You've used a drop, so allow one fewer step
x + (x-1) + \cdots + 1 &\ge 60 || The jumps must reach the top
\dfrac{x(x+1)}{2} &\ge 60 || Use the staircase sum
x &= 11 || $10 \times 11/2 = 55$ falls short, $11 \times 12/2 = 66$ is enough
%% 10*11//2<60<=11*12//2

So start at floor 11, then 21, 30, and so on. With $k$ phones and $d$ drops, you can cover $\binom d1 + \binom d2 + \cdots + \binom dk$ floors. For $k = 2$ that's $d + \frac{d(d-1)}2 = \frac{d(d+1)}2$, the same.
# One weighing, many bags
Take $k$ items from bag $k$ and the total error names the bag. If several bags might be wrong, use 1, 2, 4, 8, ... items instead. Every total then belongs to exactly one set of bags, because every number has one binary form.
? Bags 1 to 5 hold 10 g coins, and any number of them may hold 11 g coins. You take 1, 2, 4, 8 and 16 coins and read 323 g. How many bags are heavy? || = 3 || 31 coins should be 310 g, so the extra is 13 = 8 + 4 + 1: bags 1, 3 and 4.
::fill Your turn
? What is $1^2 + 2^2 + \cdots + 10^2$? = 385 || $10 \times 11 \times 21/6$.
? What is $51 + 52 + \cdots + 100$? = 3775 || 50 terms averaging 75.5.
? Two phones, 100 floors. Fewest drops in the worst case? = 14 || $13 \times 14/2 = 91$ is too few, and $14 \times 15/2 = 105$ is enough.

@@ reasoning
goal: Spot when a puzzle is really about boxes ;; Prove something must happen without finding where ;; Choose the boxes yourself
# More items than boxes
::graph pigeon n=5 b=4 | Spread the items as evenly as you can. As soon as there's one more item than boxes, some box must hold two.
::key The pigeonhole principle
Put $n$ items in $b$ boxes. Some box holds at least $\lceil n/b \rceil$ of them.
::steps Why it must be true
\text{suppose every box holds} &\le \lceil n/b \rceil - 1 || Suppose the claim fails
\lceil n/b \rceil - 1 &< n/b || Rounding up adds less than 1
\text{total} &< b \times \dfrac nb = n || But there are $n$ items. Contradiction

The rule is almost too simple. The skill is choosing what the boxes are.
::ex Socks || A drawer has black, grey and blue socks. In the dark, how many must you take to be sure of a matching pair?
Three colours are three boxes. Take 4. To be sure of **two** pairs of any colour, take 6: with 5 you could have 3 black, 1 grey, 1 blue, which is only one pair, and with 6 there are always two.
# Hidden boxes
::ex Handshakes || At a party some people shake hands. Show that two people have shaken the same number of hands.
With $n$ people, each count is between 0 and $n - 1$. That's $n$ boxes for $n$ people, which isn't enough. But 0 and $n - 1$ can't **both** happen: if someone shook every hand, nobody shook none. So only $n - 1$ boxes can be in use, and two people share one.
::ex Close points || Five darts land in a square of side 2. Show that two are within $\sqrt2$ of each other.
Cut the square into 4 unit squares. Five darts, four boxes, so two share a unit square. The furthest apart two points can be in a unit square is its diagonal, $\sqrt2 \approx 1.414$.
? Ten points land in an equilateral triangle of side 3. What distance are two of them sure to be within? || = 1 || Cut it into 9 small triangles of side 1. Two points share one, and no two points in it are more than 1 apart.
# Six at a party
::ex Friends or strangers || Among any 6 people there are 3 who all know each other, or 3 who are all strangers. Why?
::steps
\text{pick Ann} &: \text{5 others} || Each is a friend or a stranger to Ann
5\ \text{people, 2 boxes} &\Rightarrow \ge 3\ \text{in one} || $\lceil 5/2 \rceil = 3$. Say three friends: X, Y, Z
\text{if X and Y know each other} &\Rightarrow \text{Ann, X, Y} || Three who all know each other
\text{if no two of them do} &\Rightarrow \text{X, Y, Z} || Three strangers
%% all(any(len({c[tuple(sorted(p))] for p in itertools.combinations(t,2)})==1 for t in itertools.combinations(range(6),3)) for bits in range(2**15) for c in [dict(zip(itertools.combinations(range(6),2),[(bits>>i)&1 for i in range(15)]))])

With 5 people it can fail: seat them in a ring where each knows only their two neighbours.
# Invariants
Boxes are one way to prove something without searching. The other is a quantity that never changes.
::ex Lights in pairs || Nine lamps are off. Each move flips exactly two lamps. Can all nine be on?
Each move changes the number lit by $+2$, $0$ or $-2$, so it's always even. Nine is odd. Never.
::predict You write 1 to 10 on a board. A move wipes two numbers and writes their difference (larger minus smaller). One number is left at the end. Can it be 4? || Yes, if you choose well ;; *No, never || $a - b$ and $a + b$ are both odd or both even, so the total stays odd or even throughout. $1 + \cdots + 10 = 55$ is odd, so the last number is odd.
# The fewest weights
::ex A balance with two pans || What's the smallest set of weights that measures every whole gram from 1 to 13?
On a two-pan scale each weight can go on the far side (+1), stay off (0) or go with the goods (−1). Three choices each, so $k$ weights give at most $3^k$ results, and $\frac{3^k - 1}2$ positive ones. For $k = 3$ that's 13. Weights of 1, 3 and 9 reach them all. For example, $5 = 9 - 3 - 1$.
%% sorted({abs(a+3*b+9*c) for a in(-1,0,1) for b in(-1,0,1) for c in(-1,0,1)})==list(range(14))

::fill Your turn
? How many people guarantee two with the same birth month? = 13 || 12 boxes, plus 1.
? How many guarantee five with the same birth month? = 49 || $4 \times 12 + 1$.
? How many weights measure every gram from 1 to 40 on a two-pan scale? = 4 || $(3^4 - 1)/2 = 40$, with 1, 3, 9 and 27.

@@ modular
goal: Compute with remainders instead of whole numbers ;; Explain the test for 9 and 11 ;; Send a hidden message with a remainder
# Clock arithmetic
::graph clock x=17 m=5 | Wrap the counting numbers round a clock face. Only where you land matters.
$17 \equiv 2 \pmod 5$ means 17 and 2 leave the same remainder when divided by 5. You may add, subtract and multiply remainders as if they were the numbers.
::steps Why multiplying is safe
a &= 5p + r || Any number is a multiple of 5 plus a remainder
b &= 5q + s || Same for $b$
ab &= 25pq + 5ps + 5qr + rs || Multiply out
ab &\equiv rs \pmod 5 || Everything else is a multiple of 5

::ex A huge power || What's the last digit of $7^{2026}$?
::steps
7^1,\ 7^2,\ 7^3,\ 7^4 &\equiv 7,\ 9,\ 3,\ 1 \pmod{10} || Keep only the last digit each time
7^4 &\equiv 1 || So the pattern repeats every 4
2026 &= 4 \times 506 + 2 || Where in the cycle?
7^{2026} &\equiv 7^2 = 49 \equiv 9 || The last digit is 9
%% pow(7,2026,10)==9

# Tests for 9 and 11
::steps Why adding digits works
10 &\equiv 1 \pmod 9 || Because $10 = 9 + 1$
10^k &\equiv 1^k = 1 || Every power of ten too
5274 &= 5(10^3) + 2(10^2) + 7(10) + 4 || Write out the digits
&\equiv 5 + 2 + 7 + 4 = 18 \equiv 0 || So 5274 is divisible by 9
%% 5274%9==0

For 11, $10 \equiv -1$, so use alternating signs. $5291$: $1 - 9 + 2 - 5 = -11 \equiv 0$, so 11 divides it.
%% 5291%11==0
? What is the remainder when 777,777,777 is divided by 9? || = 0 || Nine sevens add to 63, a multiple of 9.
# Hats in a line
::ex Everyone but one || Ten players stand in a line, each in a red or blue hat, and each sees only those in front. From the back, each says one word, "red" or "blue". They may plan beforehand. How many can be certain to get it right?
Nine. The player at the back can't know their own colour, so they use their word as a **message**: "red" if they see an odd number of red hats.
::steps The next player decodes it
\text{told} &: \text{odd} || Red hats among players 1 to 9
\text{sees} &: \text{even} || Red hats among players 1 to 8
\text{difference} &: \text{my own hat is red} || Only that explains it
\text{everyone hears} &\Rightarrow \text{keep a running count} || Each later player updates with every word they heard

::predict With three hat colours instead of two, how many of the 10 can be certain? || 5 ;; 8 ;; *9 || Call the colours 0, 1 and 2. The back player announces the sum mod 3. The next subtracts what they see and gets their own colour. The remainder carries exactly one hat's worth of information.
# Invariants with remainders
::ex Three colours of bead || A bag has 10 red, 14 green and 15 blue beads. A move takes two beads of different colours and replaces both with the third colour. Can they all become one colour?
Each move changes the counts by $-1, -1, +2$. Mod 3, $+2 \equiv -1$, so **every** count drops by 1 mod 3 and the gaps between counts never change.
::steps
10,\ 14,\ 15 &\equiv 1,\ 2,\ 0 \pmod 3 || All three differ
\text{all one colour} &= 0,\ 0,\ 39 || The target needs two equal counts
0 - 0 &\equiv 0 || But no two counts can ever have a gap of 0 mod 3
&\Rightarrow \text{impossible} || The gaps are fixed at 1 and 2
%% len({10%3,14%3,15%3})==3

? With 9 red, 12 green and 5 blue, is it possible? || *Yes ;; No || 9 and 12 are equal mod 3, so they can both reach 0. Pair off to make them equal, then turn all of both into blue.
::fill Your turn
? What is $23 \times 48$ mod 5? = 4 || $3 \times 3 = 9 \equiv 4$.
? What is the last digit of $3^{100}$? = 1 || The cycle 3, 9, 7, 1 has length 4, and 100 is a multiple of 4.
? If today is Tuesday, how many days after Tuesday is it 100 days later (0 to 6)? = 2 || $100 = 14 \times 7 + 2$, a Thursday.

@@ proofs
goal: Write an induction proof in three lines ;; Use strong induction on splitting problems ;; See when induction explains a puzzle
# Dominoes
Stand up a line of dominoes. If the first falls, and each one knocks over the next, they all fall. That's the whole of induction.
::key Induction
**Base:** show it's true for the first case.
**Step:** assume it's true for $n$, and show it must then be true for $n + 1$.
Then it's true for every case from the base onwards.
::steps Odd numbers add to squares
1 &= 1^2 || Base case, $n = 1$
\text{assume } 1 + 3 + \cdots + (2n - 1) &= n^2 || True for some $n$
\text{add the next odd number, } 2n + 1 &: \ n^2 + 2n + 1 || Do the same to both sides
&= (n + 1)^2 || The next square. So it's true for $n + 1$
%% all(sum(range(1,2*n,2))==n*n for n in range(1,40))

# Any split gives the same total
::graph splitpile n=6 | Split a pile in two, multiply the two sizes, and keep going until only ones remain. Press the button for a different set of splits. The total never changes.
::predict A pile of 10 is split at random until only ones remain, adding the product at each split. What's the total? || It depends on the splits ;; *45 every time ;; 100 every time || The smallest cases give 1, 3, 6. That suggests $\frac{n(n-1)}2$, which is 45 for $n = 10$.
::steps Prove it with strong induction
T(1) &= 0 || Base: nothing to split
T(m) &= \dfrac{m(m-1)}{2} \text{ for all } m < n || Assume it for **every** smaller pile
T(n) &= k(n-k) + T(k) + T(n-k) || First split into $k$ and $n - k$
&= k(n-k) + \dfrac{k(k-1)}{2} + \dfrac{(n-k)(n-k-1)}{2} || Use the assumption
&= \dfrac{2k(n-k) + k^2 - k + (n-k)^2 - (n-k)}{2} || One fraction
&= \dfrac{\left[k + (n-k)\right]^2 - n}{2} || A perfect square appears
&= \dfrac{n(n-1)}{2} || $k$ has gone, so the split didn't matter
%% sp.simplify(sp.sympify('k*(n-k)+k*(k-1)/2+(n-k)*(n-k-1)/2-n*(n-1)/2'))==0

There's a one-line reason too. Imagine every pair of counters holds a string. Splitting into $k$ and $n - k$ cuts exactly $k(n-k)$ strings, and by the end all $\binom n2$ are cut.
# Count the breaks
::ex Chocolate || A bar has 4 × 7 squares. Each break snaps one piece along a line. How many breaks separate all 28 squares?
Each break turns one piece into two, so the number of pieces goes up by exactly 1. From 1 piece to 28 takes **27** breaks, in any order.
# A circular road
::ex Fuel round a ring || $n$ depots sit on a ring road. Together they hold exactly enough fuel for one lap. Show there's a depot from which a car with an empty tank can complete the lap.
**Base:** with one depot it's all there. **Step:** with $n + 1$ depots, some depot must hold enough to reach the next one. If none did, the total would be too small. Move that next depot's fuel back to it. Now there are $n$ depots, and by assumption a lap works from one of them. The same start works on the real road, since you reach the merged depot with the fuel you need.
There's a second proof that's worth seeing. Imagine driving with a big spare tank and plotting the fuel level all the way round. It ends where it started. Now start at the depot where the level was **lowest**, and it never drops below zero.
::trap
Both parts are needed. "If $n$ then $n + 1$" with no base case proves nothing. And check that the step really works at the smallest size: many false proofs break between 1 and 2.
::fill Your turn
? A sheet of 50 stamps is torn apart along the lines, one piece at a time. How many tears? = 49 || Each tear adds one piece.
? Pile of 12, split until only ones remain. What is the total of the products? = 66 || $12 \times 11/2$.
? What is $1 + 3 + 5 + \cdots + 39$? = 400 || 20 odd numbers, so $20^2$.

@@ contradiction
goal: Turn "show it's impossible" into "suppose it's possible" ;; Prove that a root is irrational ;; Use a remainder to guarantee a right guess
# Suppose it's possible
::steps Root 3 isn't a fraction
\sqrt3 &= \dfrac ab || Suppose it is, with no common factors
a^2 &= 3b^2 || Square and clear the bottom
a &= 3c || 3 divides $a^2$, and 3 is prime, so 3 divides $a$
9c^2 &= 3b^2 || Put it back
b^2 &= 3c^2 || Divide by 3. So 3 divides $b$ as well
&\text{3 divides both } a \text{ and } b || But we'd cancelled every common factor. Contradiction

::predict Try the same proof on $\sqrt4$. Where does it break? || At squaring ;; *At "4 divides $a^2$ so 4 divides $a$" ;; It doesn't break || $a = 2$ gives $a^2 = 4$, yet 4 doesn't divide 2. The step needs a **prime**.
? Is $\sqrt2 + \sqrt3$ rational? || Yes ;; *No || Suppose it equals a fraction $q$. Squaring gives $5 + 2\sqrt6 = q^2$, so $\sqrt6$ would be a fraction. The same argument as above rules that out.
# There's always another
::ex Primes never run out || Suppose 2, 3, 5, ..., $p$ were all the primes there are. Multiply them together and add 1. The result leaves remainder 1 when divided by each prime on the list. So either it's a new prime, or it has a prime factor that isn't listed. Either way the list wasn't complete.
Careful: the new number itself needn't be prime. $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30031 = 59 \times 509$. The proof only says it has a factor you missed.
%% 2*3*5*7*11*13+1==59*509

# A guarantee that sounds impossible
::ex Someone must be right || Four players each get a hat numbered 0, 1, 2 or 3, repeats allowed. Each sees the others' numbers but not their own. All at once, each writes down a guess. Can they guarantee that **at least one** is right?
Each player is right only a quarter of the time, however they guess. But they can arrange that they're never all wrong together. Number the players 0 to 3. Player $i$ guesses the number that would make the total of all four hats equal to $i$ mod 4.
::steps Suppose they all fail
S &= \text{true total mod 4} || It's 0, 1, 2 or 3
\text{player } S &\text{ assumes the total is } S || And that's exactly right
\text{own hat} &= S - \text{(what they see)} \pmod 4 || So player $S$ must guess correctly
&\text{"all wrong" is impossible} || Contradiction. Exactly one is right each time
%% all(sum((i-(sum(h)-h[i]))%4==h[i] for i in range(4))==1 for h in itertools.product(range(4),repeat=4))

Look at how it uses the averages. The expected number of correct guesses is $4 \times \frac14 = 1$ under **any** plan. This plan makes it exactly 1 every time, instead of sometimes 0 and sometimes 4.
# The smallest bad case
A close cousin is "take the smallest counterexample, and find a smaller one".
::ex Every number has a prime factor || Suppose some whole number above 1 has none, and take the **smallest** such $n$. It isn't prime, or it would be its own prime factor. So $n = ab$ with $a$ smaller than $n$. Since $n$ was the smallest bad one, $a$ has a prime factor. But that also divides $n$. Contradiction.
::say
"Let me suppose it could be done and see what that forces." Then: "That would need 31 dark squares, and there are only 30. So it can't."
::fill Your turn
? To prove "at least 3 of these 50 people were born in the same month", you suppose each month has at most how many? = 2 || The opposite of "at least 3" is "at most 2".
? Then how many people could there be at most? = 24 || $12 \times 2$. But there are 50, a contradiction.
`);
