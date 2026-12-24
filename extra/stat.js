// Practice questions written for Study Deck (not the professor's), per lecture.
window.EXTRA = window.EXTRA || {};
EXTRA.stat = {
 "1": [
  {
   "q": "In a sample of 60 students, 15 travel by metro. The angle of the metro part in a pie chart is",
   "o": [
    [
     "15°",
     "This is the frequency itself; it must be turned into a share of 360°."
    ],
    [
     "25°",
     "25 is the percentage, 15 ÷ 60 × 100; the angle uses 360 and not 100."
    ],
    [
     "90°",
     "Correct. 360 degrees times the relative frequency: \\(360^\\circ\\times\\frac{15}{60}=360^\\circ\\times0.25=90^\\circ\\)."
    ],
    [
     "54°",
     "This is 360 × 0.15: the frequency 15 was read as 15%."
    ]
   ],
   "a": 2
  },
  {
   "q": "The classes 0-, 5-, 10-, 15-20 have frequencies 4, 7, 9, 5. How many values are less than 15?",
   "o": [
    [
     "20",
     "Correct. Add every class that ends at or before 15: 4 + 7 + 9 = 20."
    ],
    [
     "9",
     "This is the frequency of the class 10- alone; the cumulative count includes the earlier classes too."
    ],
    [
     "25",
     "This is the total of all four classes; the values from 15 up must be left out."
    ],
    [
     "11",
     "This stops at 10 (4 + 7) and forgets the class from 10 to less than 15."
    ]
   ],
   "a": 0
  },
  {
   "q": "The classes 10-, 20-, 30-, 40-50 have frequencies 6, 10, 8, 4. In the descending cumulative table, \"20 or more\" has the value",
   "o": [
    [
     "10",
     "This is only the frequency of the class 20-; \"or more\" includes the later classes."
    ],
    [
     "16",
     "This is 6 + 10, the number of values less than 30 in the ascending table."
    ],
    [
     "12",
     "This is 8 + 4, which is \"30 or more\": the class 20- was left out."
    ],
    [
     "22",
     "Correct. 10 + 8 + 4 = 22, or 28 − 6 = 22."
    ]
   ],
   "a": 3
  },
  {
   "q": "The frequencies of five classes are 6, 11, k, 8, 5 and the total is 40. The value of k is",
   "o": [
    [
     "30",
     "This is the sum of the four known frequencies; k is what is missing to reach 40."
    ],
    [
     "10",
     "Correct. 6 + 11 + 8 + 5 = 30 and 40 − 30 = 10."
    ],
    [
     "7.5",
     "This is 30 ÷ 4, the average of the known frequencies; frequencies are found from the total, not by averaging."
    ],
    [
     "8",
     "This is 40 ÷ 5; classes do not have to have equal frequencies."
    ]
   ],
   "a": 1
  },
  {
   "q": "Using Sturge's formula \\(c=1+3.3\\log n\\) for n = 100 observations, the suggested number of classes is about",
   "o": [
    [
     "8",
     "Correct. The logarithm is to the base 10: \\(\\log100=2\\), so \\(c=1+3.3(2)=7.6\\), about 8."
    ],
    [
     "9",
     "This is \\((1+3.3)\\times2=8.6\\): 1 was added before multiplying. The product comes first."
    ],
    [
     "331",
     "This is 1 + 3.3 × 100: the logarithm was forgotten."
    ],
    [
     "16",
     "This uses the natural logarithm, 1 + 3.3(4.605) = 16.2; the rule uses log to the base 10."
    ]
   ],
   "a": 0
  },
  {
   "q": "A sorted stem-and-leaf plot (stem = tens) is:<pre>5 | 1 1 4\n6 | 0 3 7 8\n7 | 2 5</pre>How many values are greater than 60?",
   "o": [
    [
     "6",
     "This counts the value 60 itself; \"greater than 60\" leaves it out."
    ],
    [
     "4",
     "This counts all the leaves of stem 6 only, with 60 included and the 70s forgotten."
    ],
    [
     "5",
     "Correct. The values are 63, 67, 68, 72 and 75."
    ],
    [
     "9",
     "This is the number of all the values in the plot."
    ]
   ],
   "a": 2
  },
  {
   "q": "In a stem-and-leaf display of three-digit values from 212 to 277, how is 247 written?",
   "o": [
    [
     "Stem 2, leaf 47",
     "A leaf is one digit only; the stem takes all the digits before it."
    ],
    [
     "Stem 24, leaf 7",
     "Correct. The first two digits are the stem and the last digit is the leaf."
    ],
    [
     "Stem 7, leaf 24",
     "The parts are reversed: the leading digits form the stem."
    ],
    [
     "Stem 247, leaf 0",
     "The number is used whole and a digit is invented; each value must be split into its own digits."
    ]
   ],
   "a": 1
  },
  {
   "q": "A class contains 30% of a sample of 80 values. Its frequency is",
   "o": [
    [
     "30",
     "30 is the percentage; the frequency is a count out of 80 and not out of 100."
    ],
    [
     "2.7",
     "This is 80 ÷ 30; to go back from a percentage, multiply the total by the relative frequency."
    ],
    [
     "50",
     "This is 80 − 30: a percentage cannot be subtracted from a count."
    ],
    [
     "24",
     "Correct. Relative frequency 0.30 × 80 = 24."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which statement about the graphs is right?",
   "o": [
    [
     "The bars of a histogram touch each other; the bars of a bar chart have small gaps",
     "Correct. Classes continue one another, while categories are separate."
    ],
    [
     "A histogram is drawn for qualitative data and a bar chart is drawn for grouped data",
     "The two are swapped: the histogram is for grouped quantitative data and the bar chart for categories."
    ],
    [
     "A frequency polygon is made of rectangles drawn next to each other without gaps",
     "That describes a histogram; a polygon is dots joined with straight lines."
    ],
    [
     "An ogive shows the frequency of each class separately, with one dot for each class midpoint",
     "That is the polygon; an ogive shows cumulative frequencies at the class limits."
    ]
   ],
   "a": 0
  },
  {
   "q": "Salaries in pounds, where 0 means no salary at all, are measured at which level?",
   "o": [
    [
     "Ordinal",
     "Order is there, but the differences between salaries also have a meaning, so the level is higher."
    ],
    [
     "Interval",
     "Interval has no natural zero; here zero really means none, so the level is one step higher."
    ],
    [
     "Nominal",
     "Nominal data are names without order; salaries can be ordered and subtracted."
    ],
    [
     "Ratio",
     "Correct. Equal intervals and a true zero make it a ratio level."
    ]
   ],
   "a": 3
  },
  {
   "q": "The smallest value of a data set is 23. Which lower limit of the first class is not allowed?",
   "o": [
    [
     "23",
     "It is allowed: the lower limit can be equal to the smallest value."
    ],
    [
     "25",
     "Correct. It is greater than 23, so the smallest value would fall in no class."
    ],
    [
     "20",
     "It is allowed: any convenient number less than the smallest value can be used."
    ],
    [
     "22",
     "It is allowed: it is less than 23, although 20 would be easier to read."
    ]
   ],
   "a": 1
  },
  {
   "q": "A frequency table has the classes 30-, 40-, 50-60. Between which two points on the horizontal axis does the frequency polygon start and end at zero?",
   "o": [
    [
     "30 and 60",
     "These are the limits of the table; the polygon goes to the midpoints of two extra empty classes."
    ],
    [
     "35 and 55",
     "These are the midpoints of the first and last real classes, where the height is not zero."
    ],
    [
     "25 and 65",
     "Correct. The extra classes are 20- and 60-70, with midpoints 25 and 65 and frequency zero."
    ],
    [
     "20 and 70",
     "These are the outer limits of the two extra classes; the dots go on their midpoints."
    ]
   ],
   "a": 2
  }
 ],
 "2": [
  {
   "q": "Two dice are rolled. The probability that at least one of them shows 6 is",
   "o": [
    [
     "12/36",
     "The pair (6,6) is counted twice: 6 + 6 pairs, minus the common one."
    ],
    [
     "1/36",
     "This is the probability that both dice show 6."
    ],
    [
     "11/36",
     "Correct. First is 6 or second is 6, minus the pair (6,6): \\(\\frac{6}{36}+\\frac{6}{36}-\\frac{1}{36}=\\frac{11}{36}\\)."
    ],
    [
     "10/36",
     "This is the probability of <b>exactly</b> one 6; the pair (6,6) also has at least one."
    ]
   ],
   "a": 2
  },
  {
   "q": "Two dice are rolled. The probability that the sum is at least 10 is",
   "o": [
    [
     "3/36",
     "This is the probability of the sum 10 alone; \"at least\" also takes 11 and 12."
    ],
    [
     "1/6",
     "Correct. Sums 10, 11, 12 have 3 + 2 + 1 = 6 pairs: \\(\\frac{6}{36}\\)."
    ],
    [
     "1/12",
     "It equals \\(\\frac{3}{36}\\), the pairs of one sum only, not of all three sums."
    ],
    [
     "5/6",
     "This is the complement: the sum is less than 10."
    ]
   ],
   "a": 1
  },
  {
   "q": "One card is drawn from 52 cards. The probability that it is red or a king is",
   "o": [
    [
     "7/13",
     "Correct. Subtract the two red kings once: \\(\\frac{26}{52}+\\frac{4}{52}-\\frac{2}{52}=\\frac{28}{52}=\\frac{7}{13}\\)."
    ],
    [
     "15/26",
     "This is \\(\\frac{30}{52}\\): the two red kings were counted twice."
    ],
    [
     "1/26",
     "This is red <b>and</b> a king, only 2 of the 52 cards; the question says or."
    ],
    [
     "1/2",
     "This counts the red cards only and forgets the two black kings."
    ]
   ],
   "a": 0
  },
  {
   "q": "One card is drawn from 52 cards. The probability that it is neither a heart nor an ace is",
   "o": [
    [
     "4/13",
     "This is \\(\\frac{16}{52}\\), the probability of a heart or an ace."
    ],
    [
     "35/52",
     "The ace of hearts was subtracted twice: 52 − 13 − 4 = 35."
    ],
    [
     "3/4",
     "This excludes the hearts only; the other three aces must also go out."
    ],
    [
     "9/13",
     "Correct. Heart or ace: 13 + 4 − 1 = 16, and \\(\\frac{52-16}{52}=\\frac{36}{52}=\\frac{9}{13}\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "A box has 10 red balls and some white balls. The probability of drawing a white ball is 3/8. How many white balls are there?",
   "o": [
    [
     "16",
     "This is the total number of balls in the box, \\(10+6\\), not the white ones."
    ],
    [
     "6",
     "Correct. The total is 10 + w, so \\(\\frac{w}{10+w}=\\frac{3}{8}\\). Cross-multiplying gives \\(8w=30+3w\\), so \\(w=6\\)."
    ],
    [
     "3",
     "Then the probability would be 3/13; the total is not 8."
    ],
    [
     "8",
     "Then the probability would be \\(\\frac{8}{18}=\\frac{4}{9}\\), not \\(\\frac{3}{8}\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "An experiment has four outcomes. P(E1) = 0.20, P(E2) = 0.35, and E3 is twice as likely as E4. Find P(E3).",
   "o": [
    [
     "0.15",
     "This is \\(P(E_4)\\), the smaller of the two; E3 is twice as large."
    ],
    [
     "0.45",
     "This is what remains for E3 and E4 together: \\(1-0.55\\)."
    ],
    [
     "0.30",
     "Correct. Let P(E4) be x; the four must add to 1: \\(2x+x=1-0.55=0.45\\), so \\(x=0.15\\) and \\(P(E_3)=0.30\\)."
    ],
    [
     "0.25",
     "This gives every outcome 1/4, but the outcomes are not equally likely."
    ]
   ],
   "a": 2
  },
  {
   "q": "Out of 1200 past flights of a company, 1140 arrived on time. The company says the probability that the next flight is on time is 0.95. This is a probability of type",
   "o": [
    [
     "Empirical",
     "Correct. It is a relative frequency from past data: \\(\\frac{1140}{1200}=0.95\\)."
    ],
    [
     "Classical",
     "Classical needs equally likely outcomes counted from a sample space, without past data."
    ],
    [
     "Subjective",
     "Subjective is a personal judgment; here the number is computed from records."
    ],
    [
     "Joint",
     "Joint probability is about two events occurring together, not an approach to assigning probability."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which statement about complementary and mutually exclusive events is right?",
   "o": [
    [
     "Any two mutually exclusive events are complementary",
     "On a die, 1 and 2 cannot occur together, but they do not cover 3, 4, 5, 6."
    ],
    [
     "Complementary events can occur together",
     "A and \\(\\overline{A}\\) never occur together, because \\(\\overline{A}\\) means that A did not occur."
    ],
    [
     "The probabilities of mutually exclusive events always add to 1",
     "They add to 1 only when the events also cover the whole sample space."
    ],
    [
     "Complementary events are always mutually exclusive",
     "Correct. They have no common outcome, and in addition they cover the whole sample space."
    ]
   ],
   "a": 3
  },
  {
   "q": "A committee of three is chosen at random from five men and three women. The probability that all three are women is",
   "o": [
    [
     "27/512",
     "This is \\((\\frac{3}{8})^3\\), as if the same woman could be chosen again."
    ],
    [
     "1/56",
     "Correct. Without replacement the count and the total drop by 1: \\(\\frac{3}{8}\\times\\frac{2}{7}\\times\\frac{1}{6}=\\frac{6}{336}=\\frac{1}{56}\\)."
    ],
    [
     "3/8",
     "This is only the first choice; the second and the third must be multiplied too."
    ],
    [
     "1/8",
     "This is the chance that one named person of the 8 is picked in one draw, not that three women are chosen."
    ]
   ],
   "a": 1
  },
  {
   "q": "A fair coin is tossed three times. The probability of getting at most one tail is",
   "o": [
    [
     "1/2",
     "Correct. No tail or one tail means HHH, HHT, HTH, THH: \\(\\frac{4}{8}=\\frac{1}{2}\\)."
    ],
    [
     "3/8",
     "This is exactly one tail; \"at most one\" also includes no tail (HHH)."
    ],
    [
     "7/8",
     "This is at least one tail, which leaves out only HHH."
    ],
    [
     "1/8",
     "This is no tail at all (HHH); the three outcomes with one tail are missing."
    ]
   ],
   "a": 0
  },
  {
   "q": "A survey of 250 students:<pre>          Lab   No lab  Total\nPass       90      60    150\nFail       30      70    100\nTotal     120     130    250</pre>The probability that a random student passed or attended the lab is",
   "o": [
    [
     "1.08",
     "This is \\(\\frac{150+120}{250}\\); it is above 1, a sure sign that the common cell was not subtracted."
    ],
    [
     "0.36",
     "This is \\(\\frac{90}{250}\\), passed <b>and</b> attended the lab."
    ],
    [
     "0.72",
     "Correct. Row total plus column total minus the common cell: \\(\\frac{150+120-90}{250}=\\frac{180}{250}=0.72\\)."
    ],
    [
     "0.28",
     "This is the 70 students outside both events, that is the complement."
    ]
   ],
   "a": 2
  },
  {
   "q": "\\(P(A)=0.5\\), \\(P(B)=0.4\\) and \\(P(A\\cup B)=0.9\\). Then A and B are",
   "o": [
    [
     "complementary",
     "Complementary events must have probabilities that add to 1; here the sum is 0.9."
    ],
    [
     "sure events",
     "A sure event has probability 1, and neither of these does."
    ],
    [
     "the same event",
     "The same event would have the same probability, but 0.5 and 0.4 differ."
    ],
    [
     "mutually exclusive",
     "Correct. The common part is \\(P(A\\cap B)=0.5+0.4-0.9=0\\), so they cannot occur together."
    ]
   ],
   "a": 3
  }
 ],
 "3": [
  {
   "q": "Two dice are rolled and the sum is 7. What is the probability that one of the dice shows 3?",
   "o": [
    [
     "1/6",
     "Only one of the pairs (3,4) and (4,3) was counted; both of them have a 3."
    ],
    [
     "1/3",
     "Correct. The sum 7 has 6 pairs, and (3,4), (4,3) contain a 3: \\(\\frac26\\)."
    ],
    [
     "11/36",
     "This is the probability of at least one 3 with no condition."
    ],
    [
     "1/18",
     "This is \\(\\frac{2}{36}\\), the joint probability; the total must be the 6 pairs of the sum 7."
    ]
   ],
   "a": 1
  },
  {
   "q": "Two dice show the same number. What is the probability that their sum is at least 8?",
   "o": [
    [
     "5/12",
     "This is \\(\\frac{15}{36}\\), the probability of a sum of at least 8 without the condition."
    ],
    [
     "1/3",
     "This leaves out (4,4), whose sum is exactly 8; \"at least 8\" includes 8."
    ],
    [
     "1/2",
     "Correct. Of the six doubles, (4,4), (5,5) and (6,6) have a sum of 8 or more."
    ],
    [
     "1/12",
     "This is \\(\\frac{3}{36}\\), the joint probability before dividing by \\(\\frac{6}{36}\\)."
    ]
   ],
   "a": 2
  },
  {
   "q": "A fair coin is tossed three times. Given that the first toss is a head, the probability of exactly two heads is",
   "o": [
    [
     "1/2",
     "Correct. The condition leaves HHH, HHT, HTH, HTT; HHT and HTH have exactly two heads."
    ],
    [
     "3/8",
     "This is exactly two heads without the condition (HHT, HTH, THH)."
    ],
    [
     "1/4",
     "Only one outcome was counted, but both HHT and HTH fit."
    ],
    [
     "3/4",
     "This is at least two heads given a first head: it also counts HHH."
    ]
   ],
   "a": 0
  },
  {
   "q": "A survey of 250 students:<pre>          Lab   No lab  Total\nPass       90      60    150\nFail       30      70    100\nTotal     120     130    250</pre>A student attended the lab. The probability that the student passed is",
   "o": [
    [
     "0.36",
     "This is \\(\\frac{90}{250}\\), passed and attended the lab, without the condition."
    ],
    [
     "0.60",
     "This is \\(\\frac{90}{150}\\), attended the lab given passed. (P(pass) is also 0.60.)"
    ],
    [
     "0.80",
     "This is \\(\\frac{120}{150}\\), a total over another total; the top must be the common cell 90."
    ],
    [
     "0.75",
     "Correct. The known event is \"lab\", 120 students, and 90 of them passed: \\(\\frac{90}{120}=0.75\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "A, B are independent with P(A) = 0.3 and P(B) = 0.5. P(A or B) is",
   "o": [
    [
     "0.80",
     "This adds without subtracting; the common part of independent events is \\(0.3\\times 0.5\\), not 0."
    ],
    [
     "0.65",
     "Correct. \\(0.3+0.5-(0.3)(0.5)=0.65\\). The common part comes from the product."
    ],
    [
     "0.15",
     "This is the probability of A <b>and</b> B, the product of the two."
    ],
    [
     "0.35",
     "This is the probability that neither occurs: 0.7 × 0.5."
    ]
   ],
   "a": 1
  },
  {
   "q": "Two alarm systems work independently with probabilities 0.9 and 0.8. The probability that at least one of them works is",
   "o": [
    [
     "0.72",
     "This is the probability that both work, 0.9 × 0.8."
    ],
    [
     "0.26",
     "This is exactly one working: 0.9 × 0.2 + 0.1 × 0.8."
    ],
    [
     "0.98",
     "Correct. Use the complement, both systems failing: \\(1-(0.1)(0.2)=1-0.02=0.98\\)."
    ],
    [
     "1.70",
     "This only adds the two values; it is above 1, so it cannot be a probability."
    ]
   ],
   "a": 2
  },
  {
   "q": "Two events have probabilities 0.4 and 0.3, both above zero, and they are mutually exclusive. Which is right?",
   "o": [
    [
     "They are dependent",
     "Correct. If one occurs the other cannot, so \\(P(A|B)=0\\) is not equal to \\(P(A)=0.4\\)."
    ],
    [
     "They are independent",
     "Independence needs \\(P(A\\cap B)=0.12\\), but for mutually exclusive events it is 0."
    ],
    [
     "They are complementary",
     "Their probabilities add to 0.7, so they do not cover the whole sample space."
    ],
    [
     "\\(P(A\\cap B)=0.12\\)",
     "The product rule is for independent events; mutually exclusive events have no common part."
    ]
   ],
   "a": 0
  },
  {
   "q": "2% of people have a disease. A test is positive for 95% of the sick and for 10% of the healthy. A random person tests positive. The probability that the person is sick is about",
   "o": [
    [
     "0.95",
     "This is the probability of a positive test given sick, the opposite direction."
    ],
    [
     "0.019",
     "This is sick and positive together (0.02 × 0.95), the top of Bayes only."
    ],
    [
     "0.905",
     "This is 0.95 ÷ (0.95 + 0.10); it forgets that only 2% are sick."
    ],
    [
     "0.162",
     "Correct. Sick and positive over all the positive tests: \\(\\frac{0.02(0.95)}{0.02(0.95)+0.98(0.10)}=\\frac{0.019}{0.117}=0.162\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "Machine 1 makes 60% of the items with 3% defective, and machine 2 makes 40% with 5% defective. A random item is found to be good. The probability that it came from machine 1 is about",
   "o": [
    [
     "0.474",
     "This used the defective rates; the item is good, so use 0.97 and 0.95."
    ],
    [
     "0.605",
     "Correct. Good from machine 1 over all the good items: \\(\\frac{0.6(0.97)}{0.6(0.97)+0.4(0.95)}=\\frac{0.582}{0.962}=0.605\\)."
    ],
    [
     "0.582",
     "This is only the top: made by machine 1 and good. Divide by 0.962."
    ],
    [
     "0.505",
     "This is 0.97 ÷ (0.97 + 0.95); it ignores the shares 60% and 40%."
    ]
   ],
   "a": 1
  },
  {
   "q": "Three suppliers A, B, C provide 20%, 50% and 30% of the parts. The probabilities of a late delivery are 0.6, 0.1 and 0.3. A part arrived late. The most likely supplier is",
   "o": [
    [
     "A, with probability 0.46",
     "Correct. Products 0.12, 0.05, 0.09 add to 0.26, and \\(\\frac{0.12}{0.26}=0.46\\)."
    ],
    [
     "B, with probability 0.50",
     "B is the largest supplier before the evidence, but its product 0.05 is the smallest."
    ],
    [
     "C, with probability 0.35",
     "The value is right for C (0.09 ÷ 0.26), but A has a larger product."
    ],
    [
     "A, with probability 0.60",
     "A is right, but 0.60 is the late rate of A, the opposite direction."
    ]
   ],
   "a": 0
  },
  {
   "q": "Urn 1 has 3 white and 2 black balls; urn 2 has 1 white and 4 black. An urn is chosen at random and one ball is drawn; it is white. The probability that it came from urn 2 is",
   "o": [
    [
     "1/5",
     "This is \\(P(white|U_2)\\), the opposite direction: result given the cause."
    ],
    [
     "1/2",
     "This is the probability of urn 2 before the ball was seen."
    ],
    [
     "1/4",
     "Correct. \\(\\frac{\\frac12\\cdot\\frac15}{\\frac12\\cdot\\frac35+\\frac12\\cdot\\frac15}=\\frac{1}{4}\\): one of the four white balls is in urn 2."
    ],
    [
     "3/4",
     "This is the probability for urn 1, which holds 3 of the 4 white balls."
    ]
   ],
   "a": 2
  },
  {
   "q": "In Bayes' theorem \\(P(B_1|A)=\\frac{P(A|B_1)P(B_1)}{\\ldots}\\), the denominator is",
   "o": [
    [
     "\\(P(B_1)\\)",
     "This is the probability of the cause before the evidence; it belongs to the top."
    ],
    [
     "\\(P(A|B_1)+P(A|B_2)+\\cdots\\)",
     "Each conditional value must first be multiplied by the probability of its cause."
    ],
    [
     "always 1",
     "The causes add to 1, but the total probability of the result A is usually smaller than 1."
    ],
    [
     "\\(P(A)\\), the sum of \\(P(A|B_i)P(B_i)\\) over all causes",
     "Correct. It is the total probability of the observed result over all the causes."
    ]
   ],
   "a": 3
  }
 ],
 "4": [
  {
   "q": "x = 0, 1, 2, 3 with P(x) = 0.3, 0.4, 0.2, 0.1. Find the variance.",
   "o": [
    [
     "1.00",
     "This is 2.1 − 1.1. The mean must be squared first: 2.1 − 1.21."
    ],
    [
     "0.943",
     "This is \\(\\sqrt{0.89}\\), the standard deviation and not the variance."
    ],
    [
     "0.89",
     "Correct. The mean is 1.1 and its square is 1.21: \\(\\sum x^2P(x)=0.4+0.8+0.9=2.1\\), so \\(\\sigma^2=2.1-1.21=0.89\\)."
    ],
    [
     "2.10",
     "This is \\(\\sum x^2P(x)\\) only; the square of the mean, 1.21, was not subtracted."
    ]
   ],
   "a": 2
  },
  {
   "q": "\\(P(x)=c(x+1)\\) for x = 0, 1, 2, 3. For a valid distribution, c equals",
   "o": [
    [
     "1/10",
     "Correct. The brackets for x = 0 to 3 are 1, 2, 3, 4: \\(c(1+2+3+4)=10c=1\\), so \\(c=\\frac1{10}\\)."
    ],
    [
     "1/6",
     "This adds 0 + 1 + 2 + 3 and forgets the +1 inside the bracket."
    ],
    [
     "1/4",
     "1/4 is for four equal probabilities. Here they grow with x."
    ],
    [
     "1/9",
     "The value x = 0 was skipped: it gives the bracket 1, so the sum is 10 and not 9."
    ]
   ],
   "a": 0
  },
  {
   "q": "x = 0, 1, 2, 3 with P(x) = 0.2, k, 3k, 0.4. Find P(x = 2).",
   "o": [
    [
     "0.1",
     "This is k itself, which is P(1). P(2) is 3k."
    ],
    [
     "0.3",
     "Correct. The two unknowns share what is left of 1: \\(4k=1-0.6=0.4\\), so \\(k=0.1\\) and \\(P(2)=3k=0.3\\)."
    ],
    [
     "0.4",
     "This is 4k, the total of the two unknown probabilities together."
    ],
    [
     "0.2",
     "This splits 0.4 equally between x = 1 and x = 2, but one is k and the other is 3k."
    ]
   ],
   "a": 1
  },
  {
   "q": "x = 0, 1, 2 with P(x) = 0.3, a, b, and the mean of x is 1.1. Find b.",
   "o": [
    [
     "0.3",
     "This is a. From \\(a+b=0.7\\) and \\(a+2b=1.1\\) you get b = 0.4 and a = 0.3."
    ],
    [
     "0.35",
     "This divides 0.7 equally between a and b and never uses the mean."
    ],
    [
     "0.55",
     "This is 1.1 ÷ 2, as if a were zero. The mean is \\(a+2b\\)."
    ],
    [
     "0.4",
     "Correct. \\(a+b=0.7\\) and \\(a+2b=1.1\\); subtract the first from the second: \\(b=0.4\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "x = 1, 2, 3, 4, 5, 6 with P(x) = 0.10, 0.15, 0.20, 0.25, 0.20, 0.10. Find \\(P(2\\le x\\lt 5)\\).",
   "o": [
    [
     "0.80",
     "This includes 5. The sign before 5 is &lt;, so P(5) = 0.20 must stay out."
    ],
    [
     "0.60",
     "Correct. The values are 2, 3, 4: 0.15 + 0.20 + 0.25 = 0.60."
    ],
    [
     "0.45",
     "This leaves 2 out. The sign ≤ after 2 means that 2 is included."
    ],
    [
     "0.65",
     "This uses 3, 4, 5: the two ends were swapped, 2 is in and 5 is out."
    ]
   ],
   "a": 1
  },
  {
   "q": "A fair die is thrown once and x is the number that appears. The expected value of x is",
   "o": [
    [
     "3.5",
     "Correct. \\(\\frac16(1+2+3+4+5+6)=\\frac{21}6=3.5\\). It need not be a possible value of x."
    ],
    [
     "3",
     "This rounds down or takes a middle face. The sum of \\(xP(x)\\) is exactly 3.5."
    ],
    [
     "21",
     "This adds the faces without multiplying each one by its probability 1/6."
    ],
    [
     "0.58",
     "This divides by 6 twice: 21/6 = 3.5 is already the mean."
    ]
   ],
   "a": 0
  },
  {
   "q": "For a discrete random variable \\(\\sum xP(x)=4\\) and \\(\\sum x^2P(x)=25\\). The standard deviation is",
   "o": [
    [
     "9",
     "This is the variance 25 − 16. The standard deviation is its square root."
    ],
    [
     "4.58",
     "This is \\(\\sqrt{25-4}\\): the mean 4 was subtracted without squaring it to 16."
    ],
    [
     "3",
     "Correct. Subtract the square of the mean, then take the root: \\(\\sigma=\\sqrt{25-4^2}=\\sqrt9=3\\)."
    ],
    [
     "5",
     "This is \\(\\sqrt{25}\\) with nothing subtracted. The formula needs \\(-\\mu^2\\) under the root."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which list can be the probabilities P(x) of a valid distribution with three values?",
   "o": [
    [
     "0.4, 0.4, 0.4",
     "Each value is allowed, but the sum is 1.2, more than 1."
    ],
    [
     "0.6, 0.5, −0.1",
     "The sum is 1, but −0.1 is a negative probability."
    ],
    [
     "0.3, 0.3, 0.3",
     "The sum is only 0.9, so some probability is missing."
    ],
    [
     "0.25, 0.75, 0",
     "Correct. Each is from 0 to 1 (0 is allowed) and the sum is 1."
    ]
   ],
   "a": 3
  },
  {
   "q": "Two fair dice are thrown and x is the number of sixes. The possible values of x are",
   "o": [
    [
     "0, 1, 2",
     "Correct. Neither, one or both dice can show a six, so the count is 0, 1 or 2."
    ],
    [
     "1, 2",
     "The value 0 is missing: most throws show no six at all."
    ],
    [
     "2, 3, ..., 12",
     "These are the values of the <b>sum</b> of two dice, a different random variable."
    ],
    [
     "(6, 6) only",
     "This is an outcome of the sample space. The values of a random variable are numbers."
    ]
   ],
   "a": 0
  },
  {
   "q": "The number of loans at a bank last week is a continuous random variable, because the number can be very large.",
   "o": [
    [
     "True",
     "A large count is still a count. Continuous variables come from measuring, not from counting to big numbers."
    ],
    [
     "False",
     "Correct. Loans are counted one by one, so the values are countable and the variable is <b>discrete</b>."
    ]
   ],
   "a": 1
  },
  {
   "q": "In a game you win 50 pounds with probability 0.1 and lose 10 pounds with probability 0.9. The expected value of your gain is",
   "o": [
    [
     "+14 pounds",
     "The loss was added as a gain: 5 + 9 = 14. The value of a loss is negative."
    ],
    [
     "+20 pounds",
     "This is (50 − 10) ÷ 2, which treats winning and losing as equally likely."
    ],
    [
     "−4 pounds",
     "Correct. \\(50(0.1)+(-10)(0.9)=5-9=-4\\): on average you lose 4 pounds a game."
    ],
    [
     "+5 pounds",
     "This is only the winning part 50 × 0.1. The losing part −9 was not added."
    ]
   ],
   "a": 2
  },
  {
   "q": "In a probability graph of a discrete random variable, the height of the line above a value x is",
   "o": [
    [
     "\\(xP(x)\\)",
     "This product is used in the column for the mean; it is not what the graph draws."
    ],
    [
     "\\(P(x)\\)",
     "Correct. Each line is as high as the probability of that value, so all the heights add to 1."
    ],
    [
     "\\(P(X\\le x)\\)",
     "This is the cumulative probability up to x. It would only grow, while the lines go up and down."
    ],
    [
     "\\((x-\\mu)^2\\)",
     "This squared difference belongs to the variance table and is not a probability."
    ]
   ],
   "a": 1
  }
 ],
 "5": [
  {
   "q": "Three cards are drawn one after another from a pack without replacement, and x is the number of kings. Why is this not a binomial experiment?",
   "o": [
    [
     "There are more than two outcomes on each draw",
     "Each draw can be read as \"king\" or \"not king\", so there are two outcomes."
    ],
    [
     "The probability of a king changes from draw to draw",
     "Correct. Without replacement the pack shrinks, so p is not constant and the draws are not independent."
    ],
    [
     "The number of draws is not fixed",
     "It is fixed: n = 3 draws. That condition is satisfied."
    ],
    [
     "The variable x is continuous",
     "x counts kings, so it is 0, 1, 2 or 3 and it is discrete."
    ]
   ],
   "a": 1
  },
  {
   "q": "30% of customers pay by card. For 4 customers, the probability that at most one pays by card is",
   "o": [
    [
     "0.4116",
     "This is P(1) alone. \"At most one\" also includes the value 0."
    ],
    [
     "0.2401",
     "This is P(0) alone. \"At most one\" also includes the value 1."
    ],
    [
     "0.6517",
     "Correct. \\(P(0)+P(1)=(0.7)^4+4(0.3)(0.7)^3=0.2401+0.4116\\), adding the two values that are allowed, 0 and 1."
    ],
    [
     "0.3483",
     "This is 1 − 0.6517, the probability of more than one."
    ]
   ],
   "a": 2
  },
  {
   "q": "A binomial variable has mean 12 and variance 3. The number of trials n is",
   "o": [
    [
     "16",
     "Correct. \\(q=\\frac{npq}{np}=\\frac3{12}=0.25\\), so p = 0.75 and n = 12 ÷ 0.75 = 16."
    ],
    [
     "48",
     "This is 12 ÷ 0.25: it divides by q. The mean is np, so divide by p = 0.75."
    ],
    [
     "4",
     "This is 12 ÷ 3, which equals 1/q and is not the number of trials."
    ],
    [
     "36",
     "This is 12 × 3. Multiplying the mean by the variance has no meaning here."
    ]
   ],
   "a": 0
  },
  {
   "q": "A seed grows with probability 0.4. If 3 seeds are planted, the probability that at least one grows is",
   "o": [
    [
     "0.216",
     "This is \\((0.6)^3\\), the probability that none grows."
    ],
    [
     "0.064",
     "This is \\((0.4)^3\\), the probability that all three grow."
    ],
    [
     "0.432",
     "This is P(1), exactly one seed; two or three may grow as well: \\(3(0.4)(0.6)^2\\)."
    ],
    [
     "0.784",
     "Correct. Use the complement: \\(1-(0.6)^3=1-0.216=0.784\\), one minus \"none grows\"."
    ]
   ],
   "a": 3
  },
  {
   "q": "A Poisson variable has mean 9. Its standard deviation is",
   "o": [
    [
     "9",
     "This is the variance, which equals the mean. The standard deviation is its square root."
    ],
    [
     "3",
     "Correct. In the Poisson distribution the variance is 9 too, so \\(\\sigma=\\sqrt9=3\\)."
    ],
    [
     "81",
     "This squares the mean. The variance of a Poisson variable is the mean itself, not its square."
    ],
    [
     "4.5",
     "This is half of the mean. The rule is the square root, not a half."
    ]
   ],
   "a": 1
  },
  {
   "q": "A page has on average 1.5 typing errors. The probability that a page has exactly 2 errors is",
   "o": [
    [
     "0.5020",
     "The division by 2! is missing from the Poisson formula: \\((1.5)^2e^{-1.5}=0.5020\\)."
    ],
    [
     "0.3347",
     "This is P(1), exactly one error on the page and not two: \\(1.5e^{-1.5}\\)."
    ],
    [
     "0.2510",
     "Correct. Use the Poisson formula with μ = 1.5: \\(\\frac{(1.5)^2e^{-1.5}}{2!}=0.2510\\)."
    ],
    [
     "0.1255",
     "This is P(3), three errors on the page and not two."
    ]
   ],
   "a": 2
  },
  {
   "q": "A shop gets on average 0.8 complaints a day. The probability of at least one complaint tomorrow is",
   "o": [
    [
     "0.5507",
     "Correct. \\(1-P(0)=1-e^{-0.8}=1-0.4493=0.5507\\), the complement of no complaint."
    ],
    [
     "0.4493",
     "This is \\(e^{-0.8}\\), the probability of no complaint at all."
    ],
    [
     "0.3595",
     "This is P(1), exactly one complaint. More than one is also allowed."
    ],
    [
     "0.1912",
     "This is \\(1-[P(0)+P(1)]\\), the probability of two or more complaints."
    ]
   ],
   "a": 0
  },
  {
   "q": "For a binomial variable with n = 5 and p = 0.5, the probability of more than 2 successes is",
   "o": [
    [
     "0.8125",
     "This includes x = 2, so it is \"at least 2\" and not \"more than 2\"."
    ],
    [
     "0.5000",
     "Correct. \\(P(3)+P(4)+P(5)=\\frac{10+5+1}{32}=\\frac{16}{32}\\): only the values above 2 are added."
    ],
    [
     "0.3125",
     "This is P(3) alone. The values 4 and 5 are also more than 2."
    ],
    [
     "0.1875",
     "This is P(4) + P(5): it starts from 4 and leaves out the value 3."
    ]
   ],
   "a": 1
  },
  {
   "q": "Each of 6000 forms has an error with probability 0.0005. Using the Poisson distribution, the probability that no form has an error is",
   "o": [
    [
     "0.9502",
     "This is \\(1-e^{-3}\\), the probability that at least one form has an error."
    ],
    [
     "0.9995",
     "This is q, the probability that a single form is correct. There are 6000 forms."
    ],
    [
     "0.1494",
     "This is P(1), exactly one form with an error, since \\(3e^{-3}=0.1494\\)."
    ],
    [
     "0.0498",
     "Correct. n is large and p is small, so \\(\\mu=np=6000(0.0005)=3\\) and \\(P(0)=e^{-3}=0.0498\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "In a binomial distribution with 0 &lt; p &lt; 1, the variance is always smaller than the mean.",
   "o": [
    [
     "True",
     "Correct. The variance is the mean multiplied by q: \\(npq=(np)q\\), and q is less than 1."
    ],
    [
     "False",
     "They are equal in the <b>Poisson</b> distribution. In the binomial, np is multiplied by q &lt; 1, so it becomes smaller."
    ]
   ],
   "a": 0
  },
  {
   "q": "On average 240 people per hour pass a gate. For a question about 30 seconds, the Poisson mean is",
   "o": [
    [
     "4",
     "This is the mean for one minute: 240 ÷ 60. Half a minute has half of it."
    ],
    [
     "8",
     "This is 240 ÷ 30. The hour has to be written in the same unit: 3600 seconds."
    ],
    [
     "2",
     "Correct. \\(\\mu=\\frac{240\\times30}{3600}=2\\), with both times written in seconds."
    ],
    [
     "120",
     "This is the mean for 30 minutes, not for 30 seconds."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which statement about a Poisson variable x is <b>wrong</b>?",
   "o": [
    [
     "x cannot be larger than n",
     "Correct, this is the wrong statement. There is no n, and x has no specific upper limit; the limit n belongs to the binomial."
    ],
    [
     "Its mean equals its variance",
     "This statement is true: both are μ, so it is not the wrong one."
    ],
    [
     "Its distribution is positively skewed",
     "This statement is true. The book says the Poisson distribution is always positively skewed."
    ],
    [
     "Its values start from 0",
     "This statement is true: x = 0, 1, 2, 3, ... since the event may not happen at all."
    ]
   ],
   "a": 0
  }
 ],
 "6": [
  {
   "q": "The median of 3, 8, 12, 5, 21, 10 is",
   "o": [
    [
     "8.5",
     "This is the average of 12 and 5, the middle of the list as written: the data were not ordered."
    ],
    [
     "9",
     "Correct. Ordered: 3, 5, 8, 10, 12, 21. The two middle values give \\(\\frac{8+10}{2}=9\\)."
    ],
    [
     "3.5",
     "This is the position \\(\\frac{6+1}{2}\\), not the value found there."
    ],
    [
     "9.83",
     "This is the mean \\(\\frac{59}{6}\\), which is pulled up by 21."
    ]
   ],
   "a": 1
  },
  {
   "q": "A company has only 4 branches, and the numbers of printers in all of them are 2, 5, 5, 8. The population variance is",
   "o": [
    [
     "4.5",
     "Correct. All the branches are known, so divide by N = 4: \\(\\mu=5\\), \\(\\sum(x-\\mu)^2=9+0+0+9=18\\), \\(\\sigma^2=\\frac{18}{4}=4.5\\)."
    ],
    [
     "6",
     "This is \\(\\frac{18}{3}\\): dividing by n − 1 is for a sample, but these are all the branches."
    ],
    [
     "2.12",
     "This is \\(\\sqrt{4.5}\\), the population standard deviation; the question asks for the variance."
    ],
    [
     "18",
     "This is the sum of the squared deviations before dividing by N."
    ]
   ],
   "a": 0
  },
  {
   "q": "Five deviations from the mean are −3, 5, −6, 1 and d. The value of d is",
   "o": [
    [
     "0",
     "The sum of all the deviations is 0, but d itself has to balance the other four."
    ],
    [
     "\\(-3\\)",
     "This is the sum of the four known deviations; d must cancel it."
    ],
    [
     "15",
     "This adds the four deviations without their signs: 3 + 5 + 6 + 1."
    ],
    [
     "3",
     "Correct. −3 + 5 − 6 + 1 = −3 and \\(\\sum(x-\\bar{x})=0\\), so d = 3."
    ]
   ],
   "a": 3
  },
  {
   "q": "The mean of five values is 12. Four of them are 9, 15, 8 and 11. The fifth value is",
   "o": [
    [
     "12",
     "The fifth value equals the mean only if the other four already average 12; they average 10.75."
    ],
    [
     "10.75",
     "This is the mean of the four known values, not the missing one."
    ],
    [
     "17",
     "Correct. The total is 5 × 12 = 60 and 9 + 15 + 8 + 11 = 43, so the fifth is 60 − 43 = 17."
    ],
    [
     "60",
     "This is the total of the five values; the known 43 must be subtracted."
    ]
   ],
   "a": 2
  },
  {
   "q": "Set A has mean 50 and s = 5. Set B has mean 20 and s = 4. Which set has the larger relative variation?",
   "o": [
    [
     "Set A, because 5 is larger than 4",
     "s alone ignores that the values of A are much larger; relative variation needs C.V."
    ],
    [
     "Set B, because its C.V is 20% and that of A is 10%",
     "Correct. Compare the coefficients of variation: \\(\\frac{4}{20}\\times100=20\\%\\) and \\(\\frac{5}{50}\\times100=10\\%\\)."
    ],
    [
     "They are equal, because both C.V are 10%",
     "Only A gives 10%; for B, 4 ÷ 20 is 0.20, that is 20%."
    ],
    [
     "Set A, because its mean is larger than the mean of B",
     "A larger mean makes the C.V smaller for the same s; it does not show more variation."
    ]
   ],
   "a": 1
  },
  {
   "q": "For the frequency table<pre>Class     20- 24- 28- 32- 36-40\nFrequency  3   4  10   6   2</pre>the mode by the book's formula is",
   "o": [
    [
     "30.4",
     "Correct. The largest frequency is 10, with 4 before it and 6 after it: \\(28+\\frac{6}{4+6}\\times4=28+2.4=30.4\\)."
    ],
    [
     "29.6",
     "This is \\(28+\\frac{4}{4+6}\\times4\\): the frequency before was put on top instead of the one after."
    ],
    [
     "34",
     "The class width was taken as 10; here the classes are 4 wide."
    ],
    [
     "10",
     "This is the largest frequency; the mode is a value inside the class 28-."
    ]
   ],
   "a": 0
  },
  {
   "q": "For the frequency table<pre>Class     20- 24- 28- 32- 36-40\nFrequency  3   4  10   6   2</pre>the median is",
   "o": [
    [
     "12.5",
     "This is the position \\(\\frac{25}{2}\\); the value is found with the formula."
    ],
    [
     "33",
     "This is \\(28+\\frac{12.5}{10}\\times4\\): the prior cumulative frequency 7 was not subtracted."
    ],
    [
     "28.55",
     "This is \\(28+\\frac{5.5}{10}\\): the class width 4 was forgotten."
    ],
    [
     "30.2",
     "Correct. Position 12.5, prior cumulative frequency 7: \\(28+\\frac{12.5-7}{10}\\times4=30.2\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "A distribution has mode 40, median 45 and mean 52. It is",
   "o": [
    [
     "skewed to the left",
     "That order needs the mean to be the smallest; here the mean is the largest of the three."
    ],
    [
     "symmetric",
     "In a symmetric distribution with one peak the three measures are equal."
    ],
    [
     "skewed to the right",
     "Correct. mode &lt; median &lt; mean: the long right tail pulls the mean up."
    ],
    [
     "without any skewness coefficient",
     "The coefficient exists and is positive, because mean − mode and mean − median are both positive."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the data 4, 6, 7, 9, 10 the value 10 is replaced by 100. What happens?",
   "o": [
    [
     "The mean and the median both increase",
     "The middle value is still 7, because only the largest value became larger."
    ],
    [
     "The mean increases and the median stays 7",
     "Correct. The mean goes from 7.2 to 25.2, while the ordered middle value is still 7."
    ],
    [
     "The median increases and the mean stays 7.2",
     "The mean uses every value, so its sum grows by 90; the median is the one that stays."
    ],
    [
     "Neither the mean nor the median changes",
     "The sum rises from 36 to 126, so the mean must change."
    ]
   ],
   "a": 1
  },
  {
   "q": "The standard deviation of the sample 9, 9, 9, 9 is",
   "o": [
    [
     "0",
     "Correct. Every deviation from the mean 9 is zero, so the variance and its root are zero."
    ],
    [
     "9",
     "9 is the mean and also the mode; it measures the center, not the spread."
    ],
    [
     "3",
     "This is the root of 9, the root of a value; the root must be taken of the variance."
    ],
    [
     "impossible to calculate",
     "It is easy to calculate: \\(s=\\sqrt{\\frac{0}{3}}=0\\). Zero is an allowed value."
    ]
   ],
   "a": 0
  },
  {
   "q": "We ask 50 students for their favourite programming language. Which measure of central tendency can we use?",
   "o": [
    [
     "The mean",
     "Names cannot be added or divided, so there is no mean for qualitative data."
    ],
    [
     "The median",
     "Languages have no natural order, so there is no middle one."
    ],
    [
     "The standard deviation",
     "This is a measure of dispersion, and it needs numbers."
    ],
    [
     "The mode",
     "Correct. The language chosen most often is the mode; it works for qualitative data."
    ]
   ],
   "a": 3
  },
  {
   "q": "A sample has mean 40, mode 46 and standard deviation 12. Pearson's first coefficient of skewness is",
   "o": [
    [
     "0.5",
     "The subtraction was reversed; it is mean − mode = 40 − 46, which is negative."
    ],
    [
     "\\(-1.5\\)",
     "The 3 belongs to the second coefficient, the one with the median."
    ],
    [
     "\\(-0.5\\)",
     "Correct. \\(\\frac{40-46}{12}=\\frac{-6}{12}=-0.5\\), negative, so skewed to the left."
    ],
    [
     "\\(-6\\)",
     "This is only mean − mode; it must be divided by the standard deviation."
    ]
   ],
   "a": 2
  }
 ],
 "7": [
  {
   "q": "Exam scores are normal with mean 60 and standard deviation 8. What is the probability that a student scores less than 50? (Area from 0 to 1.25 is .3944.)",
   "o": [
    [
     "0.8944",
     "This adds 0.5 and gives the probability of more than 50. The score 50 is below the mean, so \"less than\" is a small tail."
    ],
    [
     "0.3944",
     "This is the probability of a score between 50 and 60, not below 50."
    ],
    [
     "0.2112",
     "This doubles the tail, as if scores above 70 were wanted too."
    ],
    [
     "0.1056",
     "Correct. \\(z=\\frac{50-60}{8}=-1.25\\), a left tail, so the probability is \\(0.5-0.3944=0.1056\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "\\(X\\) is normal with mean 40 and variance 16. The \\(z\\) value of \\(x=46\\) is",
   "o": [
    [
     "0.375",
     "This divides 6 by the variance 16. The formula needs the standard deviation, \\(\\sqrt{16}=4\\)."
    ],
    [
     "1.5",
     "Correct. First take the square root of the variance, \\(\\sigma=\\sqrt{16}=4\\), so \\(z=\\frac{46-40}{4}=1.5\\)."
    ],
    [
     "-1.5",
     "This subtracts in the wrong order, \\(40-46\\). 46 is above the mean, so \\(z\\) is positive."
    ],
    [
     "6",
     "6 is only the distance \\(x-\\mu\\). It has not been divided by the standard deviation."
    ]
   ],
   "a": 1
  },
  {
   "q": "The filling weight of a box is normal with \\(\\mu=60\\) and \\(\\sigma=8\\). Find \\(P(52\\lt X\\lt72)\\). (Areas from 0 to z: 1.00 gives .3413, 1.50 gives .4332.)",
   "o": [
    [
     "0.0919",
     "This subtracts the areas. 52 is below the mean and 72 is above it, so the areas are added."
    ],
    [
     "0.6826",
     "This uses \\(z=1\\) on both sides. The upper limit is \\(\\frac{72-60}{8}=1.5\\)."
    ],
    [
     "0.7745",
     "Correct. \\(z_1=-1\\) and \\(z_2=1.5\\) are on opposite sides of 0, so add: \\(0.3413+0.4332=0.7745\\)."
    ],
    [
     "0.2255",
     "This is \\(1-0.7745\\), the probability of being outside the interval."
    ]
   ],
   "a": 2
  },
  {
   "q": "The length of 400 machine parts is normal with mean 20 cm and standard deviation 0.5 cm. About how many parts are longer than 21 cm? (Area from 0 to 2.00 is .4772.)",
   "o": [
    [
     "9",
     "Correct. \\(z=\\frac{21-20}{0.5}=2\\), the right tail is \\(0.5-0.4772=0.0228\\), and the number of parts is \\(400\\times0.0228=9.12\\)."
    ],
    [
     "191",
     "This multiplies 400 by .4772, the parts between 20 and 21 cm."
    ],
    [
     "391",
     "This multiplies 400 by 0.9772, the parts shorter than 21 cm."
    ],
    [
     "18",
     "This counts both tails, longer than 21 and shorter than 19. The question asks for one tail."
    ]
   ],
   "a": 0
  },
  {
   "q": "\\(X\\) is normal with \\(\\mu=70\\) and \\(\\sigma=5\\). Which value of \\(x\\) has \\(z=-1.2\\)?",
   "o": [
    [
     "76",
     "This is \\(70+6\\). The negative \\(z\\) puts the value below the mean."
    ],
    [
     "68.8",
     "This adds \\(-1.2\\) to the mean without multiplying by the standard deviation 5."
    ],
    [
     "64",
     "Correct. Go back with \\(x=\\mu+z\\sigma=70+(-1.2)(5)=64\\), which is below the mean as it should be."
    ],
    [
     "-6",
     "This is only \\(z\\sigma\\), the distance from the mean. The mean must be added."
    ]
   ],
   "a": 2
  },
  {
   "q": "A test is normal with mean 100 and standard deviation 15. Only the top 2.5% get a prize. The lowest prize score is about (area from 0 to 1.96 is .4750)",
   "o": [
    [
     "101",
     "This looks up .025 as an area from 0 (\\(z\\approx0.06\\)). The table area is \\(0.5-0.025=0.475\\)."
    ],
    [
     "129.4",
     "Correct. The area from 0 is \\(0.5-0.025=0.4750\\), which gives \\(z=1.96\\), so \\(x=100+1.96(15)=129.4\\)."
    ],
    [
     "70.6",
     "This is \\(100-1.96(15)\\), the mark that cuts off the lowest 2.5%."
    ],
    [
     "137.5",
     "This adds 2.5 standard deviations. 2.5% is an area, not a z value."
    ]
   ],
   "a": 1
  },
  {
   "q": "In a normal population, what part of the values lies within 1.5 standard deviations of the mean? (Area from 0 to 1.50 is .4332.)",
   "o": [
    [
     "0.4332",
     "This is one side only. \"Within\" means from \\(-1.5\\) to \\(+1.5\\)."
    ],
    [
     "0.0668",
     "This is one tail, \\(0.5-0.4332\\), outside the interval."
    ],
    [
     "0.9332",
     "This is \\(P(Z\\lt1.5)\\), which also counts the values far on the left."
    ],
    [
     "0.8664",
     "Correct. The two sides have the same area, so \\(2\\times0.4332=0.8664\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "Sara got 78 in a test with mean 70 and standard deviation 4. In another test she got 85, with mean 75 and standard deviation 10. In which test is her mark better compared with the class?",
   "o": [
    [
     "The second, because 85 is higher than 78",
     "The raw marks come from two different distributions, so they cannot be compared directly."
    ],
    [
     "The second, because 10 marks above the mean is more than 8",
     "The distance must be measured in standard deviations: 10 marks is only one of them in the second test."
    ],
    [
     "The first, because its \\(z\\) value is larger",
     "Correct. First test \\(z=\\frac{78-70}{4}=2\\); second test \\(z=\\frac{85-75}{10}=1\\). The larger one is better."
    ],
    [
     "Both are the same, because both marks are above the mean",
     "Being above the mean is not enough: one is 2 standard deviations above it and the other only 1."
    ]
   ],
   "a": 2
  },
  {
   "q": "A student writes \\(P(Z\\lt-1.4)=0.5+0.4192=0.9192\\). What is the mistake?",
   "o": [
    [
     "The answer is a tail, so the area must be subtracted from 0.5",
     "Correct. The part left of \\(-1.4\\) does not contain 0: \\(0.5-0.4192=0.0808\\)."
    ],
    [
     "The area for \\(z=-1.4\\) is \\(-0.4192\\)",
     "Areas are never negative; by symmetry the area from \\(-1.4\\) to 0 is +0.4192."
    ],
    [
     "The table number for 1.40 is not .4192",
     "The reading is right: row 1.4, column .00 gives .4192. The mistake is in the next step."
    ],
    [
     "Nothing is wrong",
     "\\(-1.4\\) is far to the left, so less than half of the area lies before it. 0.9192 is impossible."
    ]
   ],
   "a": 0
  },
  {
   "q": "(Course book topic) A bus arrives at a time that is uniformly distributed between 10 and 30 minutes from now. The probability that it arrives between 15 and 22 minutes is",
   "o": [
    [
     "0.05",
     "This is the height of the rectangle, \\(\\frac{1}{30-10}\\). It must be multiplied by the base 7."
    ],
    [
     "0.23",
     "This divides 7 by 30. The length of the whole interval is \\(30-10=20\\)."
    ],
    [
     "0.70",
     "This divides by 10 and not by the full length 20."
    ],
    [
     "0.35",
     "Correct. For a uniform distribution probability is base × height: \\((22-15)\\times\\frac{1}{20}=0.35\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "(Course book topic) The life of a device is exponential with \\(\\lambda=0.25\\) per year. The probability that it lasts more than 8 years is",
   "o": [
    [
     "0.8647",
     "This is \\(1-e^{-2}\\), the probability that it lasts less than 8 years."
    ],
    [
     "0.1353",
     "Correct. For the exponential, more than x means \\(e^{-\\lambda x}\\): \\(e^{-0.25(8)}=e^{-2}=0.1353\\)."
    ],
    [
     "0.0338",
     "This is the density \\(0.25e^{-2}\\) at 8, not the area to the right of 8."
    ],
    [
     "0.5000",
     "8 is not the middle of the distribution. The exponential curve is not symmetrical."
    ]
   ],
   "a": 1
  },
  {
   "q": "(Course book topic) \\(f(x)=kx\\) for \\(0\\lt x\\lt4\\) and 0 elsewhere is a p.d.f. The value of \\(k\\) is",
   "o": [
    [
     "\\(\\frac14\\)",
     "This would be the height of a uniform density on an interval of length 4. Here \\(f\\) rises with \\(x\\)."
    ],
    [
     "8",
     "8 is the integral \\(\\int_0^4x\\,dx\\). The area \\(8k\\) must equal 1."
    ],
    [
     "\\(\\frac18\\)",
     "Correct. The total area must be 1: \\(\\int_0^4kx\\,dx=8k=1\\), so \\(k=\\frac18\\)."
    ],
    [
     "\\(\\frac1{16}\\)",
     "This forgets the \\(\\frac12\\) in \\(\\int x\\,dx=\\frac{x^2}{2}\\) and sets \\(16k=1\\) in place of \\(8k=1\\)."
    ]
   ],
   "a": 2
  }
 ],
 "8": [
  {
   "q": "A population has mean 120 and standard deviation 18. The probability that the mean of a random sample of 81 is more than 123 is (area from 0 to 1.50 is .4332)",
   "o": [
    [
     "0.4332",
     "This is the probability of a mean between 120 and 123, not above 123."
    ],
    [
     "0.4325",
     "This uses \\(z=\\frac{3}{18}=0.17\\), the formula for one item, and forgets \\(\\sqrt{81}\\)."
    ],
    [
     "0.0668",
     "Correct. \\(\\frac{18}{\\sqrt{81}}=2\\), \\(z=\\frac{123-120}{2}=1.5\\), and the right tail is \\(0.5-0.4332=0.0668\\)."
    ],
    [
     "0.9332",
     "This adds 0.5 and gives the probability that the mean is less than 123."
    ]
   ],
   "a": 2
  },
  {
   "q": "A population has \\(\\mu=50\\) and \\(\\sigma=12\\). For samples of size 36, \\(P(47\\lt\\bar x\\lt51)\\) is (areas from 0 to z: 0.50 gives .1915, 1.50 gives .4332)",
   "o": [
    [
     "0.6247",
     "Correct. Standard error 2, \\(z_1=-1.5\\), \\(z_2=0.5\\), opposite sides: \\(0.4332+0.1915=0.6247\\)."
    ],
    [
     "0.2417",
     "This subtracts the areas. 47 is below the mean and 51 is above it, so they must be added."
    ],
    [
     "0.3753",
     "This is \\(1-0.6247\\), the probability that the sample mean is outside the interval."
    ],
    [
     "0.1306",
     "This divides by 12 (\\(z=-0.25\\) and 0.08). For a sample mean divide by \\(\\frac{12}{\\sqrt{36}}=2\\)."
    ]
   ],
   "a": 0
  },
  {
   "q": "A sample of 64 has mean 150 and standard deviation 16. The 95% (\\(z=1.96\\)) confidence interval for \\(\\mu\\) is",
   "o": [
    [
     "118.64 to 181.36",
     "This uses \\(1.96\\times16\\) and forgets the division by \\(\\sqrt{64}\\)."
    ],
    [
     "148.00 to 152.00",
     "This uses the standard error 2 alone, without multiplying by z."
    ],
    [
     "149.51 to 150.49",
     "This divides 16 by 64 and not by its square root."
    ],
    [
     "146.08 to 153.92",
     "Correct. \\(1.96\\times\\frac{16}{\\sqrt{64}}=3.92\\), and \\(150\\pm3.92\\) gives the two limits."
    ]
   ],
   "a": 3
  },
  {
   "q": "A sample of 100 has mean 72; the population standard deviation is 10. The 99% (\\(z=2.58\\)) confidence interval for \\(\\mu\\) is",
   "o": [
    [
     "70.04 to 73.96",
     "This uses 1.96, which belongs to 95%. For 99% the error is larger."
    ],
    [
     "69.42 to 74.58",
     "Correct. The standard error is \\(\\frac{10}{\\sqrt{100}}=1\\), so the limits are \\(72\\pm2.58\\)."
    ],
    [
     "46.20 to 97.80",
     "This uses \\(2.58\\times10\\), the spread of single values and not of the mean."
    ],
    [
     "71.74 to 72.26",
     "This divides 10 by 100. The formula needs \\(\\sqrt{100}=10\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "The standard deviation and z stay the same. To make the confidence interval half as wide, the sample size must be",
   "o": [
    [
     "doubled",
     "Doubling \\(n\\) divides the error by \\(\\sqrt2\\) only, about 1.41, not by 2."
    ],
    [
     "halved",
     "A smaller sample makes the standard error larger, so the interval gets wider."
    ],
    [
     "multiplied by 4",
     "Correct. The error has \\(\\sqrt n\\) below, and \\(\\sqrt{4n}=2\\sqrt n\\), so the error is divided by 2."
    ],
    [
     "multiplied by 16",
     "16 times the sample divides the error by \\(\\sqrt{16}=4\\), which gives a quarter of the width."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which z from the course table is used for a 98% confidence interval?",
   "o": [
    [
     "2.05",
     "Row 2.0, column .05 holds .4798, which is close to half of 96%, not of 98%."
    ],
    [
     "2.33",
     "Correct. \\(0.98/2=0.4900\\), and the closest table value is .4901 in row 2.3, column .03."
    ],
    [
     "1.96",
     "1.96 has the area .4750, which is half of 95%."
    ],
    [
     "2.58",
     "2.58 has the area .4951, which is used for 99%."
    ]
   ],
   "a": 1
  },
  {
   "q": "All samples of size 2 are taken from the population 1, 3, 5, 11. The mean of the sample means is",
   "o": [
    [
     "4",
     "4 is the median of the population (between 3 and 5). The sample means average to \\(\\mu\\)."
    ],
    [
     "20",
     "20 is the sum of the four values. It must be divided by 4."
    ],
    [
     "30",
     "30 is the sum of the six sample means. It must be divided by 6."
    ],
    [
     "5",
     "Correct. The means are 2, 3, 6, 4, 7, 8 with sum 30, so \\(\\frac{30}{6}=5\\), the same as \\(\\mu=\\frac{20}{4}\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "All samples of size 2 are taken from the population 2, 4, 4, 6. In the sampling distribution, \\(P(\\bar x=4)\\) is",
   "o": [
    [
     "1/2",
     "4 is half of the population values, but the question is about the means of the six samples."
    ],
    [
     "1/6",
     "Two samples have mean 4: (2, 6) and (4, 4). Only one of them was counted."
    ],
    [
     "1/3",
     "Correct. The six means are 3, 3, 4, 4, 5, 5, so 4 appears 2 times out of 6."
    ],
    [
     "2/3",
     "This is the probability of a mean that is not 4 (four samples out of six)."
    ]
   ],
   "a": 2
  },
  {
   "q": "(Course book topic) In a sample of 225 customers, 90 pay with cash. The 95% (\\(z=1.96\\)) confidence interval for the population proportion is about",
   "o": [
    [
     "0.336 to 0.464",
     "Correct. The sample proportion is \\(\\bar p=0.4\\) and the error is \\(1.96\\sqrt{\\frac{0.4\\times0.6}{225}}=0.064\\), so \\(0.4\\pm0.064\\)."
    ],
    [
     "0.367 to 0.433",
     "This uses the standard error 0.033 alone and forgets to multiply by 1.96."
    ],
    [
     "0.398 to 0.402",
     "This forgets the square root over the whole fraction \\(\\frac{\\bar p(1-\\bar p)}{n}\\)."
    ],
    [
     "0.536 to 0.664",
     "This is the interval for customers who do not pay with cash, centred on 0.6."
    ]
   ],
   "a": 0
  },
  {
   "q": "(Course book topic) A sample of 16 is taken from a normal population whose \\(\\sigma\\) is unknown. The confidence interval for \\(\\mu\\) uses",
   "o": [
    [
     "z with \\(\\sigma\\)",
     "\\(\\sigma\\) is unknown, so it cannot be put in the formula."
    ],
    [
     "t with 16 degrees of freedom",
     "The distribution is right, but \\(df=n-1=15\\), not 16."
    ],
    [
     "t with 15 degrees of freedom",
     "Correct. Small sample, \\(\\sigma\\) unknown, normal population: use t with \\(df=16-1=15\\)."
    ],
    [
     "z with \\(s\\), because the population is normal",
     "z with \\(s\\) is for large samples. With 16 observations \\(s\\) is not precise enough."
    ]
   ],
   "a": 2
  },
  {
   "q": "What does \"95% confidence\" mean?",
   "o": [
    [
     "95% of the population values lie inside the interval",
     "The interval is about the population mean, not about single values, which spread much more."
    ],
    [
     "About 95% of the intervals built from many samples contain \\(\\mu\\)",
     "Correct. This is the meaning given in the course book after the managers' example."
    ],
    [
     "The sample mean is equal to \\(\\mu\\) in 95% of the samples",
     "The sample mean is almost never exactly \\(\\mu\\). This is why an interval is built around it."
    ],
    [
     "95% of the sample is used in the calculation",
     "The whole sample is used. The 95% only decides the value of z."
    ]
   ],
   "a": 1
  },
  {
   "q": "A machine fills bags with \\(\\mu=80\\) and \\(\\sigma=10\\) (normal). For the mean of 25 bags, a student finds \\(P(\\bar x\\lt78)=0.4207\\) using \\(z=-0.2\\). What is right?",
   "o": [
    [
     "0.4207 is right",
     "\\(z=-0.2\\) comes from dividing by 10, which is correct for one bag only, not for the mean of 25 bags."
    ],
    [
     "0.5793, because 0.5 must be added",
     "The tail rule was used correctly. The mistake is in the z value, before the table."
    ],
    [
     "0.8413, because the answer must be more than half",
     "78 is below the mean 80, so the probability of less than 78 must be smaller than 0.5."
    ],
    [
     "0.1587, because \\(z=-1\\)",
     "Correct. The standard error of the mean is \\(\\frac{10}{\\sqrt{25}}=2\\), so \\(z=\\frac{78-80}{2}=-1\\), and \\(0.5-0.3413=0.1587\\)."
    ]
   ],
   "a": 3
  }
 ],
 "9": [
  {
   "q": "A company says its bags contain at least 500 g on average. 49 bags have mean 494 g and \\(s=21\\) g. At \\(\\alpha=0.05\\) (critical z of 1.645), what do we find?",
   "o": [
    [
     "\\(z=2.00\\), do not reject \\(H_0\\)",
     "The sign is lost: \\(494-500\\) is negative. In a left-tailed test the sign decides the side."
    ],
    [
     "\\(z=-0.29\\), do not reject \\(H_0\\)",
     "This is \\(-6/21\\): the standard error \\(21/\\sqrt{49}=3\\) was not used."
    ],
    [
     "\\(z=-2.00\\), do not reject \\(H_0\\)",
     "The value is right, but \\(-2.00\\) is less than \\(-1.645\\), so it is inside the left rejection region."
    ],
    [
     "\\(z=-2.00\\), reject \\(H_0\\)",
     "Correct. \\(H_0:\\mu\\ge 500\\), \\(z=\\frac{494-500}{21/\\sqrt{49}}=\\frac{-6}{3}=-2.00\\lt -1.645\\), so z is in the left rejection region."
    ]
   ],
   "a": 3
  },
  {
   "q": "A normal population has unknown \\(\\sigma\\). A sample of 16 gives \\(\\bar{x}=52.5\\) and \\(s=4\\). For \\(H_0:\\mu=50\\), the test statistic is",
   "o": [
    [
     "\\(t=2.5\\) with \\(df=15\\)",
     "Correct. \\(t=\\frac{52.5-50}{4/\\sqrt{16}}=\\frac{2.5}{1}=2.5\\), and the degrees of freedom are \\(n-1=15\\)."
    ],
    [
     "\\(t=2.5\\) with \\(df=16\\)",
     "The value is right, but the degrees of freedom are \\(n-1\\), not n."
    ],
    [
     "\\(t=0.625\\) with \\(df=15\\)",
     "This is \\(2.5/4\\), dividing by s and forgetting \\(\\sqrt{16}\\)."
    ],
    [
     "\\(z=2.5\\), normal distribution",
     "z needs a known \\(\\sigma\\) or a sample greater than 30. Here n is 16 and \\(\\sigma\\) is unknown."
    ]
   ],
   "a": 0
  },
  {
   "q": "A two-tailed t test has \\(n=20\\) and \\(\\alpha=0.05\\). Table rows, two-tailed 0.05: df 19 is 2.093, df 20 is 2.086. One-tailed 0.05: df 19 is 1.729. The critical values are",
   "o": [
    [
     "\\(\\pm 1.729\\)",
     "This is the one-tailed 0.05 value. It would leave 0.05 in each tail, 0.10 in total."
    ],
    [
     "\\(\\pm 2.086\\)",
     "This is the row df = 20. The degrees of freedom are \\(n-1=19\\)."
    ],
    [
     "\\(\\pm 2.093\\)",
     "Correct. \\(df=20-1=19\\) in the two-tailed 0.05 column, which leaves 0.025 in each tail."
    ],
    [
     "\\(\\pm 1.96\\)",
     "This is the z value. The t curve with a small df has thicker tails, so its critical value is larger."
    ]
   ],
   "a": 2
  },
  {
   "q": "A shop claims that at least 60% of its customers are satisfied. In a sample of 500 customers, 280 are satisfied. The test statistic is",
   "o": [
    [
     "\\(z=1.83\\)",
     "The order is reversed: it must be \\(\\hat{p}-p=0.56-0.60\\), which is negative."
    ],
    [
     "\\(z=-1.83\\)",
     "Correct. \\(\\hat{p}=280/500=0.56\\) and \\(z=\\frac{0.56-0.60}{\\sqrt{(0.6)(0.4)/500}}=\\frac{-0.04}{0.02191}=-1.83\\), with p from the claim under the root."
    ],
    [
     "\\(z=-1.80\\)",
     "This uses \\(\\hat{p}\\hat{q}=(0.56)(0.44)\\) under the root. The test uses p and q from \\(H_0\\)."
    ],
    [
     "\\(z=-0.08\\)",
     "This is \\(-0.04/\\sqrt{(0.6)(0.4)}\\). The division by n under the root is missing."
    ]
   ],
   "a": 1
  },
  {
   "q": "Using the table of areas from 0 to z, the critical value of a right-tailed z test with \\(\\alpha=0.10\\) is found at the area",
   "o": [
    [
     "0.1000, so \\(z=0.25\\)",
     "0.10 is the area of the tail itself. The table gives the area from 0 to z, so the tail must be subtracted from 0.5."
    ],
    [
     "0.4500, so \\(z=1.645\\)",
     "This splits \\(\\alpha\\) into 0.05 and 0.05, which is right for a two-tailed test only."
    ],
    [
     "0.4000, so \\(z=1.28\\)",
     "Correct. \\(0.5-0.10=0.4000\\), and the nearest area in the table is 0.3997, at 1.28."
    ],
    [
     "0.9000, so \\(z=1.28\\)",
     "The number 1.28 is right, but this table only goes up to 0.5, so the area 0.9000 is not in it."
    ]
   ],
   "a": 2
  },
  {
   "q": "A researcher did <b>not</b> reject the null hypothesis. Which error could the researcher have made?",
   "o": [
    [
     "Only a Type I error",
     "A Type I error needs a rejection. Nothing was rejected here, so it is impossible."
    ],
    [
     "Only a Type II error",
     "Correct. If \\(H_0\\) is really false, then not rejecting it is a Type II error."
    ],
    [
     "Either a Type I or a Type II error",
     "One decision can lead to only one kind of error: rejecting leads to Type I, not rejecting leads to Type II."
    ],
    [
     "No error at all, because nothing was rejected",
     "Keeping \\(H_0\\) is an error when \\(H_0\\) is false in reality."
    ]
   ],
   "a": 1
  },
  {
   "q": "A sample of 22 parts is taken from a normal population whose standard deviation is known to be 6. Which distribution is used to test the mean?",
   "o": [
    [
     "t with 21 degrees of freedom, because n is less than 30",
     "A small sample alone is not enough for t. The population standard deviation must also be unknown."
    ],
    [
     "t with 22 degrees of freedom, because n is less than 30",
     "Two mistakes: \\(\\sigma\\) is known, so t is not needed, and df would be \\(n-1\\)."
    ],
    [
     "F, because the standard deviation is given",
     "F is used in ANOVA to compare three or more means. Here there is one mean."
    ],
    [
     "z, because \\(\\sigma\\) is known",
     "Correct. The rule is \"\\(\\sigma\\) known <b>or</b> n greater than 30\". One of the two is enough for z when the population is normal."
    ]
   ],
   "a": 3
  },
  {
   "q": "A right-tailed test gives \\(z=1.80\\) (table area 0.4641). At \\(\\alpha=0.05\\), the p-value and the decision are",
   "o": [
    [
     "0.0359, reject \\(H_0\\)",
     "Correct. The tail area is \\(0.5-0.4641=0.0359\\), which is less than \\(\\alpha=0.05\\), so we reject."
    ],
    [
     "0.4641, do not reject \\(H_0\\)",
     "0.4641 is the area from 0 to z. The p-value is the area of the tail beyond z."
    ],
    [
     "0.0718, do not reject \\(H_0\\)",
     "This doubles the tail area, which is done only for a two-tailed test."
    ],
    [
     "0.0359, do not reject \\(H_0\\)",
     "The p-value is right, but the rule is the other way: a p-value less than α means reject."
    ]
   ],
   "a": 0
  },
  {
   "q": "A sample gives \\(z=1.80\\), which is tested once as right-tailed and once as two-tailed. At \\(\\alpha=0.05\\), which statement is true?",
   "o": [
    [
     "\\(H_0\\) is rejected in both the right-tailed and the two-tailed test",
     "In the two-tailed test the critical value is 1.96, and \\(1.80\\lt 1.96\\), so there it is not rejected."
    ],
    [
     "\\(H_0\\) is rejected only in the two-tailed test",
     "It is the reverse: the two-tailed critical value 1.96 is harder to pass than 1.645."
    ],
    [
     "\\(H_0\\) is rejected only in the right-tailed test",
     "Correct. \\(1.80\\gt 1.645\\) in the right-tailed test, but \\(1.80\\lt 1.96\\) in the two-tailed test."
    ],
    [
     "\\(H_0\\) is not rejected in either of the two tests",
     "The right-tailed critical value at 0.05 is 1.645, and \\(1.80\\) is greater than it."
    ]
   ],
   "a": 2
  },
  {
   "q": "An inspector suspects that a machine fills bottles with <b>less than</b> 250 ml on average. The hypotheses are",
   "o": [
    [
     "\\(H_0:\\mu\\lt 250,\\ H_1:\\mu\\ge 250\\)",
     "The equality sign must be in \\(H_0\\). This option puts it in \\(H_1\\)."
    ],
    [
     "\\(H_0:\\mu\\ge 250,\\ H_1:\\mu\\lt 250\\)",
     "Correct. \"Less than\" has no equality, so it is \\(H_1\\), and the test is left-tailed."
    ],
    [
     "\\(H_0:\\mu\\le 250,\\ H_1:\\mu\\gt 250\\)",
     "This tests whether the machine fills more than 250 ml, the opposite of the suspicion."
    ],
    [
     "\\(H_0:\\bar{x}\\ge 250,\\ H_1:\\bar{x}\\lt 250\\)",
     "Hypotheses are about the population mean \\(\\mu\\), never about the sample mean \\(\\bar{x}\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "We want to test \\(H_0:p=0.05\\) with a sample of 60. Can we use the z test of a proportion?",
   "o": [
    [
     "Yes, because 60 is greater than 30",
     "The limit 30 is for a mean. For a proportion the condition is about np and nq."
    ],
    [
     "Yes, because \\(nq=57\\) is greater than 5",
     "Both products must be greater than 5, and \\(np=60\\times 0.05=3\\) is not."
    ],
    [
     "No, because \\(\\sigma\\) is unknown",
     "A proportion test never needs \\(\\sigma\\); its standard deviation is \\(\\sqrt{pq/n}\\)."
    ],
    [
     "No, because \\(np=3\\) is not greater than 5",
     "Correct. \\(np=60\\times 0.05=3\\), so \\(\\hat{p}\\) cannot be treated as normal."
    ]
   ],
   "a": 3
  },
  {
   "q": "A two-tailed z test gives \\(z=-2.20\\). For which levels of significance is \\(H_0\\) rejected?",
   "o": [
    [
     "For 0.05, but not for 0.02 or 0.01",
     "Correct. \\(|z|\\) passes the 0.05 critical value, \\(2.20\\gt 1.96\\), but \\(2.20\\lt 2.33\\) (0.02) and \\(2.20\\lt 2.58\\) (0.01)."
    ],
    [
     "For 0.05 and 0.02, but not for 0.01",
     "For 0.02 the two-tailed critical value is 2.33. The value 2.05 that 2.20 passes is the one-tailed one."
    ],
    [
     "For 0.05, 0.02 and 0.01",
     "At 0.01 the critical value is 2.58, much larger than 2.20, so \\(H_0\\) is not rejected there."
    ],
    [
     "For none of them, because z is negative",
     "In a two-tailed test we compare \\(|z|\\), and the left tail is also a rejection region."
    ]
   ],
   "a": 0
  }
 ],
 "10": [
  {
   "q": "Three samples have sizes 3, 4 and 2 and totals 18, 32 and 22. If \\(\\sum x^2=618\\), then SSW is",
   "o": [
    [
     "30",
     "30 is the between part, SSB, \\(606-576\\). SSW starts from \\(\\sum x^2=618\\), not from 606."
    ],
    [
     "12",
     "Correct. Each squared total over its own size: \\(\\frac{18^2}{3}+\\frac{32^2}{4}+\\frac{22^2}{2}=606\\), and \\(618-606=12\\)."
    ],
    [
     "42",
     "42 is SST, \\(618-576\\): the total was taken in place of the within part."
    ],
    [
     "7.3",
     "This divides \\(1832=18^2+32^2+22^2\\) by 3 for all groups. Each square has its own size under it."
    ]
   ],
   "a": 1
  },
  {
   "q": "\\(MSW=6\\), the within df is 20, \\(SST=180\\) and the total df is 24. What is F?",
   "o": [
    [
     "0.4",
     "This is \\(6/15\\), MSW over MSB. The between part must be on top."
    ],
    [
     "10",
     "This is \\(60/6\\), SSB over MSW. SSB must first be divided by its 4 degrees of freedom."
    ],
    [
     "2.5",
     "Correct. Multiply, then subtract, then divide: \\(SSW=120\\), \\(SSB=60\\), \\(df=24-20=4\\), \\(MSB=15\\), and \\(F=15/6=2.5\\)."
    ],
    [
     "1.25",
     "This is \\(7.5/6\\), where 7.5 is \\(SST\\) divided by the total df, \\(180/24\\). The right MSB is \\(60/4=15\\)."
    ]
   ],
   "a": 2
  },
  {
   "q": "A one-way ANOVA gives \\(F_{cal}=2.40\\), and \\(F_{(0.05,4,20)}=2.87\\). Which conclusion is right?",
   "o": [
    [
     "Do not reject the hypothesis that the five means are equal",
     "Correct. \\(2.40\\lt 2.87\\), and the first df is \\(k-1=4\\), so there are five means."
    ],
    [
     "Do not reject the hypothesis that the four means are equal",
     "The decision is right, but the first number in the brackets is k − 1 = 4, so k is 5."
    ],
    [
     "Reject the hypothesis that the five means are equal",
     "Rejection needs F greater than 2.87, and 2.40 is smaller."
    ],
    [
     "Reject the hypothesis that the 20 means are equal",
     "20 is the within degrees of freedom, not the number of means, and F is below the critical value."
    ]
   ],
   "a": 0
  },
  {
   "q": "If the null hypothesis of a one-way ANOVA with four groups is rejected, we conclude that",
   "o": [
    [
     "all four means are different from one another",
     "This is too strong. It is enough that one mean differs from the rest."
    ],
    [
     "the four variances are different",
     "Equal variances are an assumption of the test. The hypothesis is about the means."
    ],
    [
     "the first mean is larger than the others",
     "ANOVA does not say which mean is different, nor in which direction."
    ],
    [
     "not all of the four means are equal",
     "Correct. At least one population mean is different; the test does not name it."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which of these is an assumption of one-way ANOVA?",
   "o": [
    [
     "The population means are equal",
     "This is the null hypothesis, the statement that the test may reject, and not an assumption."
    ],
    [
     "All the samples have the same size",
     "The sizes may differ: the formulas divide each \\(T_i^2\\) by its own \\(n_i\\)."
    ],
    [
     "The populations have the same variance",
     "Correct. The book lists normal populations, the same variance, and random independent samples."
    ],
    [
     "The population standard deviations are known",
     "They are never needed: MSW estimates the common variance from the samples."
    ]
   ],
   "a": 2
  },
  {
   "q": "All the samples of a one-way ANOVA have exactly the same sample mean. Then",
   "o": [
    [
     "\\(F=0\\), because \\(SSB=0\\)",
     "Correct. There is no variation between the samples, so \\(MSB=0\\) and \\(F=0/MSW=0\\)."
    ],
    [
     "\\(F=1\\), because the means are equal",
     "F near 1 is expected when the <b>population</b> means are equal. Exactly equal <b>sample</b> means give zero."
    ],
    [
     "\\(F\\) is negative, because \\(MSB\\lt MSW\\)",
     "F is a ratio of two nonnegative numbers, so it can never go below zero."
    ],
    [
     "\\(SSW=0\\), so F cannot be calculated",
     "SSW depends on the spread inside the samples, which can be large even when the means agree."
    ]
   ],
   "a": 0
  },
  {
   "q": "A student fills a table: between \\(SS=48\\), df 3, MS 16; within \\(SS=96\\), df 16, MS 6; total \\(SS=144\\), df 19, MS 22. Which entry is wrong?",
   "o": [
    [
     "MS between: it should be \\(48/19\\)",
     "Each SS is divided by the df of its own row: \\(48/3=16\\) is right."
    ],
    [
     "df within: it should be 15",
     "\\(3+16=19\\) matches the total, so \\(n=20\\), \\(k=4\\) and \\(n-k=16\\) is right."
    ],
    [
     "Total SS: it should be \\(96-48\\)",
     "\\(SST=SSB+SSW=48+96=144\\), an addition, so this entry is right."
    ],
    [
     "Total MS: mean squares are not added",
     "Correct. The ANOVA table has no mean square in the total row; 16 and 6 are only divided to get F."
    ]
   ],
   "a": 3
  },
  {
   "q": "In an ANOVA table the between row has \\(SS=48\\) with df 3, and the within row has \\(SS=96\\) with df 16. With \\(F_{(0.05,3,16)}=3.24\\), the result is",
   "o": [
    [
     "\\(F=0.5\\), do not reject \\(H_0\\)",
     "This is \\(48/96\\), the ratio of the sums of squares, before dividing by the degrees of freedom."
    ],
    [
     "\\(F=2.67\\), do not reject \\(H_0\\)",
     "Correct. \\(F=\\frac{48/3}{96/16}=\\frac{16}{6}=2.67\\), which is less than the critical value 3.24, so we do not reject."
    ],
    [
     "\\(F=2.67\\), reject \\(H_0\\)",
     "The value is right, but \\(2.67\\lt 3.24\\) is in the non-rejection region of a right-tailed test."
    ],
    [
     "\\(F=8\\), reject \\(H_0\\)",
     "This is \\(48/6\\): SSB was not divided by its 3 degrees of freedom."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which quantity tells you how spread the values are <b>inside</b> each group?",
   "o": [
    [
     "MSB",
     "MSB measures how far the group means are from each other, the variation between groups."
    ],
    [
     "MSW",
     "Correct. MSW is the variance within samples, the ordinary variation inside the groups."
    ],
    [
     "F",
     "F is the ratio of the two variances. It has no information about one of them alone."
    ],
    [
     "\\(k-1\\)",
     "This is only a count, the degrees of freedom between samples. It measures no spread."
    ]
   ],
   "a": 1
  },
  {
   "q": "To compare the mean marks of students in <b>three</b> sections, using a sample from each section, we use",
   "o": [
    [
     "a z test, because each mean is a normal variable",
     "The z test of the course compares one mean with one given number, not three means together."
    ],
    [
     "a t test with \\(df=n-1\\)",
     "The t test of the course is for one mean from a small sample. It cannot compare three groups at once."
    ],
    [
     "one-way ANOVA with the F distribution",
     "Correct. Three or more means and one factor (the section) is exactly the case of one-way ANOVA."
    ],
    [
     "a proportion test",
     "That test is for a percentage or a count out of n. Marks have a mean, not a proportion."
    ]
   ],
   "a": 2
  },
  {
   "q": "For three samples of size 4, \\(\\sum x=60\\) and \\(\\sum x^2=340\\). SST is",
   "o": [
    [
     "40",
     "Correct. The direct formula with \\(n=12\\) gives \\(SST=\\sum x^2-\\frac{(\\sum x)^2}{n}=340-\\frac{3600}{12}=340-300=40\\)."
    ],
    [
     "280",
     "This is \\(340-60\\). The second term is the square of the sum divided by n, not the sum itself."
    ],
    [
     "\\(-560\\)",
     "This is \\(340-3600/4\\), dividing by the size of one sample. A sum of squares cannot be negative."
    ],
    [
     "335",
     "This is \\(340-60/12\\), which subtracts the mean. The sum must be squared first."
    ]
   ],
   "a": 0
  },
  {
   "q": "A table shows \\(F_{cal}=5.2\\). For which critical value would the decision be \"do not reject \\(H_0\\)\"?",
   "o": [
    [
     "2.87",
     "\\(5.2\\gt 2.87\\), so F would be in the rejection region."
    ],
    [
     "3.89",
     "\\(5.2\\gt 3.89\\), so the null hypothesis would be rejected."
    ],
    [
     "5.14",
     "5.2 is slightly greater than 5.14, so the null hypothesis would still be rejected."
    ],
    [
     "6.93",
     "Correct. \\(5.2\\lt 6.93\\), so F falls in the non-rejection region."
    ]
   ],
   "a": 3
  }
 ]
};
