// Practice questions written for Study Deck (not the professor's), per lecture.
window.EXTRA = window.EXTRA || {};
EXTRA.algo = {
 "1": [
  {
   "q": "Linear search is used on an array of 99 elements, the key is present and every position is equally likely. What is the average number of comparisons?",
   "o": [
    [
     "49.5",
     "This is 99/2. It forgets the + 1 in (n + 1)/2."
    ],
    [
     "50",
     "Correct. (n + 1)/2 = (99 + 1)/2 = 50 comparisons on average."
    ],
    [
     "99",
     "This is the worst case, when the key is in the last position."
    ],
    [
     "4950",
     "This is the sum 1 + 2 + ... + 99. It must still be divided by the number of cases, 99."
    ]
   ],
   "a": 1
  },
  {
   "q": "arrayMax runs on A = 4 9 2 11 11 6 15 with the test A[i] &gt; currentMax. How many times is <code>currentMax ← A[i]</code> executed inside the loop?",
   "o": [
    [
     "4",
     "This also counts the second 11, but 11 &gt; 11 is false, so equal elements do not cause an update."
    ],
    [
     "6",
     "Six is the number of comparisons (n - 1). The update happens only when the comparison is true."
    ],
    [
     "3",
     "Correct. The updates are 9, 11 and 15. The first value 4 is stored before the loop starts."
    ],
    [
     "1",
     "Only the final maximum 15 is counted here, but currentMax passes through 9 and 11 first."
    ]
   ],
   "a": 2
  },
  {
   "q": "Selection sort (slide version) runs on 8 12 5 9 2. What is the list after two rounds (j = 1 and j = 2)?",
   "o": [
    [
     "2 5 12 9 8",
     "Correct. Round 1 exchanges 8 with 2: 2 12 5 9 8. Round 2 exchanges 12 with 5."
    ],
    [
     "2 5 8 9 12",
     "This is the list after the third round, when 12 is exchanged with 8."
    ],
    [
     "2 12 5 9 8",
     "This is the list after the first round only: 2 is in place and 12 has not moved yet."
    ],
    [
     "5 8 12 9 2",
     "The first two positions must hold the two smallest numbers of the whole list, 2 and 5."
    ]
   ],
   "a": 0
  },
  {
   "q": "The output of a sorting algorithm must be a <b>permutation</b> of the input. For the input 4 2 4 1, which output follows the definition?",
   "o": [
    [
     "1 2 4",
     "One of the two 4s is lost, so this is not a permutation of the four input numbers."
    ],
    [
     "1 2 3 4",
     "A 4 was replaced by a 3 that is not in the input, so the numbers changed."
    ],
    [
     "4 4 2 1",
     "It is a permutation, but the order is decreasing. The definition needs each element ≤ the next one."
    ],
    [
     "1 2 4 4",
     "Correct. The same four numbers are there, and each one is less than or equal to the next."
    ]
   ],
   "a": 3
  },
  {
   "q": "Adding two n-bit integers takes T(n) = c * n. If n = 8 takes 40 time units, how long does n = 24 take?",
   "o": [
    [
     "56",
     "This adds the 16 extra bits as 16 units. Each bit costs c = 5 units, not 1."
    ],
    [
     "120",
     "Correct. c = 40/8 = 5, so T(24) = 5 * 24 = 120. Three times the input takes three times the time: linear growth."
    ],
    [
     "360",
     "This multiplies by 3 squared, which would be quadratic growth. T(n) = c * n is linear."
    ],
    [
     "40",
     "The time would stay the same only for a constant time algorithm. Here T(n) depends on n."
    ]
   ],
   "a": 1
  },
  {
   "q": "Why does an air traffic control system care about the worst case more than the average case?",
   "o": [
    [
     "The average case is always equal to the best case",
     "The average lies between the best and the worst. In the slide figure it is between the two lines."
    ],
    [
     "The worst case is the one that happens most of the time",
     "Nothing says that it is frequent. It matters because it is the maximum, even if it is rare."
    ],
    [
     "It needs a guarantee on the maximum time",
     "Correct. The worst case is an upper bound: the response never takes longer than it."
    ],
    [
     "The worst case is the only one that can be computed",
     "The best and average cases can be computed too. The average is only harder."
    ]
   ],
   "a": 2
  },
  {
   "q": "An algorithm always makes exactly n - 1 comparisons, whatever the order of the data. Which description is the most complete?",
   "o": [
    [
     "Θ(n)",
     "Correct. The best case and the worst case have the same order n, so one Θ gives both bounds."
    ],
    [
     "O(n) only, since it has no best case",
     "Every algorithm has a best case. Here it is simply equal to the worst case."
    ],
    [
     "Ω(1) in the best case",
     "The best case is n - 1 comparisons and not one comparison, so it grows with n."
    ],
    [
     "Θ(1)",
     "Θ(1) means a constant number of steps. n - 1 grows when n grows."
    ]
   ],
   "a": 0
  },
  {
   "q": "Two programs for the same task are timed: A takes 2 s on a new laptop, B takes 5 s on an old one. What does asymptotic analysis say?",
   "o": [
    [
     "A is the better algorithm",
     "The times come from different machines. The processor speed alone may explain the difference."
    ],
    [
     "B is the better algorithm",
     "Nothing in the numbers supports B, and seconds on different machines are not comparable."
    ],
    [
     "Both have the same complexity",
     "Two measured times cannot prove equal growth. The complexity comes from the steps as a function of n."
    ],
    [
     "Nothing yet: count the steps as a function of n",
     "Correct. Run time depends on instruction set, processor speed and disk speed, so we compare growth with n."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which pair is matched correctly?",
   "o": [
    [
     "Feasibility: each step has only one meaning",
     "Only one meaning is the characteristic unambiguous. Feasibility is about the available resources."
    ],
    [
     "Independent: not tied to any programming code",
     "Correct. The step-by-step directions should be independent of any programming code."
    ],
    [
     "Finiteness: 1 or more well-defined outputs",
     "The number of outputs belongs to the characteristic output. Finiteness is about terminating."
    ],
    [
     "Output: can be done with the available resources",
     "Working with the available resources is feasibility. Output must match the desired output."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the slide figure of seven input instances, bars A and D reach 5 ms, E is about 2.5 ms and the others lie between. The average-case time:",
   "o": [
    [
     "is exactly 5 ms",
     "The highest bars give the worst case line, not the average."
    ],
    [
     "is below the bar of E",
     "The lowest bar is the best case, and an average cannot be smaller than the smallest value."
    ],
    [
     "is between about 2.5 and 5 ms, and depends on how likely each input is",
     "Correct. It lies between the best and worst lines, and needs the probability distribution of the input."
    ],
    [
     "is the time of the middle instance, D",
     "The position in the figure has no meaning. D is in fact one of the two worst inputs."
    ]
   ],
   "a": 2
  },
  {
   "q": "Guaranteeing a lower bound on an algorithm gives us useful information about how long it may take.",
   "o": [
    [
     "True",
     "A lower bound only says that it takes at least that much. The real time may be far larger."
    ],
    [
     "False",
     "Correct. The slides call best case analysis bogus: a lower bound does not provide any information."
    ]
   ],
   "a": 1
  },
  {
   "q": "Linear search is done three times on A = 10 5 20 15 30 25, for the keys 5, 30 and 7. How many comparisons are made in total?",
   "o": [
    [
     "7",
     "This counts 2 for the key 5 and 5 for the key 30, and gives nothing to 7. A missing key costs a full pass."
    ],
    [
     "13",
     "Correct. Key 5: 2 comparisons. Key 30: 5 comparisons. Key 7 is not present: all 6. The total is 13."
    ],
    [
     "18",
     "This charges the worst case, 6 comparisons, for every key. The search stops as soon as the key is found."
    ],
    [
     "10",
     "This counts from index 0 (1 + 4) and then adds 5 for the missing key. Comparisons are counted from 1."
    ]
   ],
   "a": 1
  }
 ],
 "2": [
  {
   "q": "Compute S.E by the lab method:<pre>int s = 0;\nfor (int i=1; i&lt;=n; i++)\n   s = s + i;\nfor (int j=1; j&lt;n; j++)\n{  s = s + j;\n   S.O.P(s);  }</pre>",
   "o": [
    [
     "5n",
     "Correct. 1 + (n + 1) + n + n + 2(n - 1) = 5n, which is O(n)."
    ],
    [
     "5n + 2",
     "The two lines of the second loop were counted n times. With j &lt; n they run n - 1 times each."
    ],
    [
     "5n + 1",
     "The second loop line was counted n + 1. With j &lt; n from 1 it costs n."
    ],
    [
     "3n<sup>2</sup> + 2",
     "The loops are consecutive, not nested, so they are added and no n<sup>2</sup> appears."
    ]
   ],
   "a": 0
  },
  {
   "q": "For n = 20, how many times is the <b>body</b> of <code>for (i=5; i&lt;=n; i++)</code> executed, and how many times is the loop line counted?",
   "o": [
    [
     "15 and 16",
     "This ignores the equal sign: from 5 to 20 with &lt;= there are 20 - 5 + 1 values."
    ],
    [
     "20 and 21",
     "This is for a start at 1. The start here is 5, so four rounds are missing."
    ],
    [
     "16 and 17",
     "Correct. Loop line: End - Start + 1 + 1 = 17. The body is one less: 16."
    ],
    [
     "17 and 16",
     "The numbers are exchanged. The loop line has the extra failing test, so it is the larger."
    ]
   ],
   "a": 2
  },
  {
   "q": "Compute S.E by the lab method:<pre>for (int i=1; i&lt;n; i++)\n  for (int j=1; j&lt;=n; j++)\n    count++;</pre>",
   "o": [
    [
     "2n<sup>2</sup> + 2n + 1",
     "This is for an outer loop with n rounds. With i &lt; n from 1 it makes n - 1 rounds and its line costs n."
    ],
    [
     "2n<sup>2</sup> - n",
     "The inner loop line was counted n. With j &lt;= n it is n + 1."
    ],
    [
     "2n<sup>2</sup> - 2",
     "The outer loop line was counted n - 1, the same as its rounds. It costs n, with the failing test."
    ],
    [
     "2n<sup>2</sup> - 1",
     "Correct. n + (n - 1)(n + 1) + (n - 1)n = n + n<sup>2</sup> - 1 + n<sup>2</sup> - n = 2n<sup>2</sup> - 1."
    ]
   ],
   "a": 3
  },
  {
   "q": "How many times is count++ executed for n = 81?<pre>for (int i=1; i&lt;=n; i=i*3)\n   count++;</pre>",
   "o": [
    [
     "4",
     "log<sub>3</sub> 81 = 4, but i = 81 also satisfies i &lt;= n, so there is one more round."
    ],
    [
     "5",
     "Correct. i = 1, 3, 9, 27, 81: five values, which is log<sub>3</sub> 81 + 1."
    ],
    [
     "27",
     "This is 81/3, the count for a step of + 3 and not for * 3."
    ],
    [
     "7",
     "This uses powers of 2 (1, 2, 4, ..., 64). The counter here is multiplied by 3."
    ]
   ],
   "a": 1
  },
  {
   "q": "How many times is count++ executed for n = 10?<pre>for (int i=1; i&lt;=n; i++)\n  for (int j=i; j&lt;=n; j++)\n    count++;</pre>",
   "o": [
    [
     "100",
     "This is for j starting from 1 in every round. Here j starts from i, so the rounds get shorter."
    ],
    [
     "45",
     "This is n(n - 1)/2, for j starting from i + 1. Here j = i is counted too."
    ],
    [
     "55",
     "Correct. 10 + 9 + 8 + ... + 1 = 10 * 11/2 = 55 = n(n + 1)/2."
    ],
    [
     "110",
     "This is n(n + 1), the sum formula without the division by 2."
    ]
   ],
   "a": 2
  },
  {
   "q": "An O(n<sup>2</sup>) algorithm takes 3 seconds for n = 1000. About how long does it take for n = 4000 on the same computer?",
   "o": [
    [
     "48 seconds",
     "Correct. n becomes 4 times larger, so the time becomes 4<sup>2</sup> = 16 times larger: 3 * 16 = 48."
    ],
    [
     "12 seconds",
     "This multiplies the time by 4, which is right for an O(n) algorithm."
    ],
    [
     "192 seconds",
     "This multiplies by 4<sup>3</sup> = 64, which is the growth of an O(n<sup>3</sup>) algorithm."
    ],
    [
     "24 seconds",
     "This multiplies by 2 * 4 = 8. Squaring 4 gives 16."
    ]
   ],
   "a": 0
  },
  {
   "q": "The input length is N = 5000. By the table \"worst accepted algorithm\", what is the worst order that is still accepted?",
   "o": [
    [
     "O(N<sup>3</sup>)",
     "O(N<sup>3</sup>) is accepted only up to N = 400, and 5000 is much larger."
    ],
    [
     "O(N<sup>2</sup> * log N)",
     "This one is accepted only up to N = 2K, and 5000 is larger."
    ],
    [
     "O(N * log N)",
     "It would be accepted, but it is not the worst one: O(N<sup>2</sup>) is still accepted up to 10K."
    ],
    [
     "O(N<sup>2</sup>)",
     "Correct. 2K &lt; 5000 ≤ 10K, and the row ≤ 10K gives O(N<sup>2</sup>)."
    ]
   ],
   "a": 3
  },
  {
   "q": "What values does i take in this loop for n = 65536, and how many rounds are there?<pre>for (int i=2; i&lt;=n; i=i*i)\n   S.O.P(i);</pre>",
   "o": [
    [
     "2, 4, 8, ..., 65536: 16 rounds",
     "This is i = i * 2. Here i is multiplied by itself, so it is squared."
    ],
    [
     "2, 4, 16, 256, 65536: 5 rounds",
     "Correct. The exponents of 2 are 1, 2, 4, 8, 16: log<sub>2</sub> log<sub>2</sub> n + 1 = 4 + 1 rounds."
    ],
    [
     "2, 4, 16, 256: 4 rounds",
     "65536 is also printed, because the condition is i &lt;= n."
    ],
    [
     "2, 4, 6, 8, ...: 32768 rounds",
     "This is i = i + 2, a constant step, which would be O(n)."
    ]
   ],
   "a": 1
  },
  {
   "q": "An algorithm keeps one n x n array, one array of n elements and 3 simple variables. By the method of the lecture, its space is:",
   "o": [
    [
     "S(n) = n<sup>2</sup> + n + 3 = O(n<sup>3</sup>)",
     "The sum is right, but sizes are added, not multiplied. The highest term is n<sup>2</sup>."
    ],
    [
     "S(n) = 2n + 3 = O(n)",
     "An n x n array has n<sup>2</sup> elements, not n, so the term n<sup>2</sup> is missing."
    ],
    [
     "S(n) = n<sup>2</sup> + n + 3 = O(n<sup>2</sup>)",
     "Correct. Each array costs its size and each simple variable costs 1. Then keep the highest term."
    ],
    [
     "S(n) = 5 = O(1)",
     "This counts names of variables. An array takes the space of all its elements."
    ]
   ],
   "a": 2
  },
  {
   "q": "prefixAverages2 runs on X = 6 2 7 9. What is the output array A?",
   "o": [
    [
     "6 4 5 6",
     "Correct. The running sum is 6, 8, 15, 24, divided by 1, 2, 3, 4."
    ],
    [
     "6 8 15 24",
     "These are the values of the running sum s, before dividing by i + 1."
    ],
    [
     "6 8 7.5 8",
     "The sum was divided by i. The index starts from 0, so the number of elements is i + 1."
    ],
    [
     "6 6 6 6",
     "This is the average of the whole array repeated. Each A[i] uses only X[0] to X[i]."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is the time complexity?<pre>p = 0;\nfor (i=1; i&lt;n; i=i*2)\n   p = p + 1;\nfor (j=1; j&lt;n; j=j+1)\n   for (k=1; k&lt;p; k=k+1)\n      count++;</pre>",
   "o": [
    [
     "O(n log log n)",
     "The k loop moves by 1 up to p, so it costs p = log n. It would be log p if k were doubled."
    ],
    [
     "O(n<sup>2</sup>)",
     "The limit of the k loop is p, and p is only log n, not n."
    ],
    [
     "O(log n)",
     "The first loop alone is O(log n), but the nested part after it is larger."
    ],
    [
     "O(n log n)",
     "Correct. p = log n after the first loop, then n rounds of j with log n rounds of k. The first loop is dropped."
    ]
   ],
   "a": 3
  },
  {
   "q": "log<sub>2</sub> (32 * 8) =",
   "o": [
    [
     "15",
     "This multiplies the two logs, 5 * 3. The log of a product is the sum of the logs."
    ],
    [
     "8",
     "Correct. log<sub>2</sub> 32 + log<sub>2</sub> 8 = 5 + 3 = 8, and 2<sup>8</sup> = 256 = 32 * 8."
    ],
    [
     "2",
     "This subtracts the logs, 5 - 3. That is the rule for a quotient, 32/8."
    ],
    [
     "256",
     "This is the product itself, not its log."
    ]
   ],
   "a": 1
  }
 ],
 "3": [
  {
   "q": "Solve with the master theorem: T(n) = 3T(n/2) + n",
   "o": [
    [
     "O(n log n)",
     "This needs the logarithm equal to k, as with 2T(n/2) + n. With a = 3 the logarithm is about 1.58, not 1."
    ],
    [
     "\\(O(n^{\\log_2 3})\\)",
     "Correct. log base 2 of 3 is about 1.58, bigger than k = 1, so case 1 is used."
    ],
    [
     "O(n)",
     "This is f(n) alone, the case 3 answer. Case 3 needs the logarithm smaller than k."
    ],
    [
     "\\(O(n^{\\log_3 2})\\)",
     "Base and number are exchanged. The base is b = 2, the size divider, and the number is a = 3."
    ]
   ],
   "a": 1
  },
  {
   "q": "Solve with the master theorem: T(n) = 8T(n/2) + n<sup>3</sup>",
   "o": [
    [
     "O(n<sup>3</sup>)",
     "f(n) alone is the answer only when k is bigger than the logarithm. Here both are 3."
    ],
    [
     "O(n<sup>4</sup>)",
     "Multiplying by n is the rule for T(n-1) + f(n). For dividing functions only a log is added."
    ],
    [
     "O(n<sup>8</sup>)",
     "a is not the exponent. The exponent comes from the logarithm of a: log base 2 of 8 is 3."
    ],
    [
     "O(n<sup>3</sup> log n)",
     "Correct. log base 2 of 8 = 3 = k and p = 0, so case 2 gives the power p + 1 = 1 of the log."
    ]
   ],
   "a": 3
  },
  {
   "q": "Solve with the master theorem: T(n) = 3T(n/3) + n / log n",
   "o": [
    [
     "O(n log log n)",
     "Correct. log base 3 of 3 = 1 = k and p = -1, the special line of case 2."
    ],
    [
     "O(n log n)",
     "This is for f(n) = n, p = 0. Here the log is under the fraction line, so p = -1."
    ],
    [
     "O(n)",
     "This is for p less than -1, for example n / log<sup>2</sup> n. Here p is exactly -1."
    ],
    [
     "O(n / log n)",
     "This is f(n) only. All the levels of the tree together cost more than the first level."
    ]
   ],
   "a": 0
  },
  {
   "q": "Solve with the master theorem: T(n) = 9T(n/3) + n log n",
   "o": [
    [
     "O(n log<sup>2</sup> n)",
     "This uses case 2, but the logarithm is 2 and k is 1, so they are not equal."
    ],
    [
     "O(n<sup>2</sup> log n)",
     "In case 1 the logs of f(n) disappear. A log is added only when the logarithm equals k."
    ],
    [
     "O(n<sup>2</sup>)",
     "Correct. log base 3 of 9 = 2 is bigger than k = 1, so case 1 gives n to the power 2."
    ],
    [
     "O(n<sup>3</sup>)",
     "The exponent is log base 3 of 9, which is 2. The 3 is b, not the exponent."
    ]
   ],
   "a": 2
  },
  {
   "q": "Solve with the master theorem: T(n) = 3T(n/3) + n<sup>2</sup> log<sup>3</sup> n",
   "o": [
    [
     "O(n<sup>2</sup> log<sup>4</sup> n)",
     "Adding 1 to p belongs to case 2 only. Here the logarithm is 1 and k is 2, so it is case 3."
    ],
    [
     "O(n<sup>2</sup> log<sup>3</sup> n)",
     "Correct. log base 3 of 3 = 1 is smaller than k = 2 and p = 3, so the answer is f(n) itself."
    ],
    [
     "O(n log<sup>3</sup> n)",
     "The power of n is k = 2 in case 3, not the logarithm 1."
    ],
    [
     "O(n<sup>2</sup>)",
     "The log disappears in case 3 only when p is negative. Here p = 3."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is the Big O of T(n) = T(n-3) + n<sup>2</sup>?",
   "o": [
    [
     "O(n<sup>2</sup>)",
     "This is the last call only. About n/3 calls are added, each with quadratic work."
    ],
    [
     "O(n<sup>2</sup> log n)",
     "A log factor appears when the size is divided. Here 3 is subtracted each time."
    ],
    [
     "O(n<sup>2</sup> 3<sup>n</sup>)",
     "An exponential needs more than one recursive call. Here a = 1."
    ],
    [
     "O(n<sup>3</sup>)",
     "Correct. Decreasing function with a = 1: O(n · f(n)) = O(n · n<sup>2</sup>)."
    ]
   ],
   "a": 3
  },
  {
   "q": "What does the master theorem for decreasing functions give for T(n) = 2T(n-3) + n?",
   "o": [
    [
     "O(n 2<sup>n/3</sup>)",
     "Correct. a = 2 &gt; 1 and b = 3, so f(n) is multiplied by a to the power n/b."
    ],
    [
     "O(n 2<sup>n</sup>)",
     "This is for b = 1. Subtracting 3 makes the tree only n/3 levels deep."
    ],
    [
     "O(n 3<sup>n/2</sup>)",
     "a and b are exchanged: the base of the power is the number of calls, 2."
    ],
    [
     "O(n<sup>2</sup>)",
     "This is the rule for a = 1, n times f(n). Here there are two calls."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which recurrence and Big O fit this algorithm? (n is halved in the call)<pre>Algorithm Test(n)\n{\n  if n &gt; 1 then\n  {\n    for (i=1; i&lt;=n; i=i+1)\n      print i;\n    Test(n/2);\n  }\n}</pre>",
   "o": [
    [
     "T(n) = 2T(n/2) + n, O(n log n)",
     "The 2 inside n/2 is the size, not the number of calls. Test is called once."
    ],
    [
     "T(n) = T(n/2) + 1, O(log n)",
     "The loop prints n numbers before the call, so the extra work is n, not 1."
    ],
    [
     "T(n) = T(n/2) + n, O(n)",
     "Correct. One call (a = 1) and linear work: 0 &lt; 1, case 3. In fact n + n/2 + n/4 + … stays below 2n."
    ],
    [
     "T(n) = T(n-1) + n, O(n<sup>2</sup>)",
     "The size in the call is n/2, not n-1. Halving makes the sum of the work much smaller."
    ]
   ],
   "a": 2
  },
  {
   "q": "Solve by backward substitution: T(n) = T(n-1) + 3 with T(0) = 2.",
   "o": [
    [
     "T(n) = 2n + 3",
     "The two numbers are exchanged. The 3 is added n times and the 2 only once."
    ],
    [
     "T(n) = 3n + 2",
     "Correct. After k steps T(n-k) + 3k. With k = n: T(0) + 3n = 3n + 2."
    ],
    [
     "T(n) = 3n",
     "The initial condition T(0) = 2 is forgotten."
    ],
    [
     "T(n) = 2 · 3<sup>n</sup>",
     "This is the solution of T(n) = 3T(n-1). Here 3 is added, not multiplied."
    ]
   ],
   "a": 1
  },
  {
   "q": "The function that prints all k<sup>n</sup> strings makes one call for every node of the recursion tree. How many calls for k = 4 and n = 3?",
   "o": [
    [
     "64",
     "This is the number of printed strings, 4<sup>3</sup>, the leaves only."
    ],
    [
     "21",
     "This is 1 + 4 + 16, the inner calls without the 64 calls that print."
    ],
    [
     "40",
     "This is the result for k = 3 and n = 3: 1 + 3 + 9 + 27."
    ],
    [
     "85",
     "Correct. 1 + 4 + 16 + 64 = 85, that is (4<sup>4</sup> - 1)/(4 - 1)."
    ]
   ],
   "a": 3
  },
  {
   "q": "T(n) = 2T(n-1) + n with T(0) = 1. What is T(4)?",
   "o": [
    [
     "42",
     "Correct. T(1) = 3, T(2) = 8, T(3) = 19, T(4) = 2 · 19 + 4 = 42."
    ],
    [
     "31",
     "This is T(4) of 2T(n-1) + 1. The added term here is n, so it grows."
    ],
    [
     "38",
     "This is 2 · 19, without adding n = 4 at the last step."
    ],
    [
     "11",
     "This is 1 + 1 + 2 + 3 + 4, the solution of T(n-1) + n with one call only."
    ]
   ],
   "a": 0
  },
  {
   "q": "A graph is a cycle of 5 nodes: 0-1, 1-2, 2-3, 3-4, 4-0. The brute force colouring program tries m = 1, 2, 3, … Where does it stop?",
   "o": [
    [
     "m = 2",
     "Two colours must alternate around the cycle, but 5 is odd, so the last node and the first get the same colour."
    ],
    [
     "m = 4",
     "The program stops at the first m that works. It never reaches 4, because 3 already works."
    ],
    [
     "m = 3",
     "Correct. For example 0, 1, 0, 1, 2: every edge joins two different colours, and 2 colours fail."
    ],
    [
     "m = 5",
     "One colour for every node is always correct but not minimal. Nodes that are not adjacent can share a colour."
    ]
   ],
   "a": 2
  }
 ],
 "4": [
  {
   "q": "Binary search (mid = (low + high)/2, indexes 0 to 10) for 22 in 3 9 14 18 22 27 35 41 48 56 63. How many comparisons with array elements are made?",
   "o": [
    [
     "5",
     "This is linear search: 3, 9, 14, 18, 22."
    ],
    [
     "3",
     "The first three middles are 27, 14 and 18. The key comes one step later."
    ],
    [
     "4",
     "Correct. 27 (index 5), 14 (index 2), 18 (index 3), 22 (index 4)."
    ],
    [
     "11",
     "Binary search never checks all the elements of a sorted array of 11."
    ]
   ],
   "a": 2
  },
  {
   "q": "Binary search (indexes 0 to 10) for 50, which is missing, in 3 9 14 18 22 27 35 41 48 56 63. The search stops with:",
   "o": [
    [
     "low = 9, high = 8",
     "Correct. mid 5 (27), mid 8 (48), mid 9 (56): 50 &lt; 56 gives high = 8 while low = 9."
    ],
    [
     "low = 10, high = 9",
     "This is the end for a key between 56 and 63. 50 is smaller than 56."
    ],
    [
     "low = 9, high = 9",
     "With low = high there is still one element to compare, so the loop does not stop."
    ],
    [
     "low = 8, high = 7",
     "This is the end for a key between 41 and 48. 50 is bigger than 48."
    ]
   ],
   "a": 0
  },
  {
   "q": "A key is certainly in an unsorted array of 9 elements, and every position is equally likely. What is the average number of comparisons of linear search?",
   "o": [
    [
     "4.5",
     "This is n/2. The average of 1, 2, …, 9 is (n + 1)/2."
    ],
    [
     "5",
     "Correct. (1 + 2 + … + 9)/9 = 45/9 = 5 = (n + 1)/2."
    ],
    [
     "9",
     "This is the worst case, when the key is the last element."
    ],
    [
     "45",
     "This is the sum of all the cases, before dividing by the number of cases."
    ]
   ],
   "a": 1
  },
  {
   "q": "In 3 9 14 18 22 27 35 41 48 56 63 (indexes 0 to 10), which key is found by binary search with exactly 2 comparisons?",
   "o": [
    [
     "27",
     "It is the first middle, index 5, so it needs only 1 comparison."
    ],
    [
     "35",
     "It is reached after 27, 48 and 35: 3 comparisons."
    ],
    [
     "63",
     "It is the last element: 27, 48, 56, 63, 4 comparisons."
    ],
    [
     "48",
     "Correct. 48 &gt; 27 gives low = 6, mid = (6 + 10)/2 = 8, and index 8 holds 48."
    ]
   ],
   "a": 3
  },
  {
   "q": "A sorted array grows from 1000 to 2000 elements. What happens to the greatest number of comparisons of binary search?",
   "o": [
    [
     "It grows from 10 to 11",
     "Correct. One extra comparison halves 2000 back to 1000, and then it is the old problem."
    ],
    [
     "It doubles from 10 to 20",
     "20 comparisons are enough for about one million elements. Doubling n does not double log n."
    ],
    [
     "It grows by 1000",
     "This is linear search, where every new element may need a comparison."
    ],
    [
     "It does not change",
     "log<sub>2</sub> n grows slowly but it does grow: 2000 is above 1024, so 10 are not enough."
    ]
   ],
   "a": 0
  },
  {
   "q": "A student writes <code>low = mid;</code> instead of <code>low = mid + 1;</code> in iterative binary search. What happens for the key 44 in 10 14 19 26 27 31 33 35 42 44?",
   "o": [
    [
     "44 is found, one step later",
     "The search never reaches index 9: with low = 8 and high = 9 the middle is always 8."
    ],
    [
     "The program prints not found",
     "Not found needs low &gt; high, and here low stays 8 and high stays 9."
    ],
    [
     "The loop never ends",
     "Correct. At low = 8, high = 9, mid = 8 and 44 &gt; 42 sets low = 8 again, for ever."
    ],
    [
     "An index out of range error",
     "mid always stays between low and high, so it is a legal index."
    ]
   ],
   "a": 2
  },
  {
   "q": "The loop is written <code>while (low &lt; high)</code> instead of <code>low &lt;= high</code>. Which key of 10 14 19 26 27 31 33 35 42 44 is wrongly reported as missing?",
   "o": [
    [
     "27",
     "It is the first middle, found while low = 0 and high = 9."
    ],
    [
     "10",
     "Correct. After 27 and 14, low = high = 0. The loop stops without comparing index 0."
    ],
    [
     "31",
     "It is found at mid = 5 while low = 5 and high = 6, so low &lt; high still holds."
    ],
    [
     "35",
     "It is the second middle, found while low = 5 and high = 9."
    ]
   ],
   "a": 1
  },
  {
   "q": "In a recursive search, <code>array[mid] &gt; key</code>. Which call is correct?",
   "o": [
    [
     "binarySearch(array, mid+1, end, key)",
     "This goes right, to values even bigger than array[mid]. The older slide has this mistake."
    ],
    [
     "binarySearch(array, start, end, key)",
     "The same range again: the size does not go down and the recursion never ends."
    ],
    [
     "binarySearch(array, start, mid+1, key)",
     "The end must move below mid, because array[mid] and everything after it are too big."
    ],
    [
     "binarySearch(array, start, mid-1, key)",
     "Correct. The middle is greater than the key, so the key can only be on its left."
    ]
   ],
   "a": 3
  },
  {
   "q": "In the RBSearch slide algorithm the positions start at 1. Why can it return 0 for a missing key?",
   "o": [
    [
     "Because 0 is the position of the first element",
     "In this algorithm the first position is 1. This would be a problem in Java, not here."
    ],
    [
     "Because the key is smaller than all the elements",
     "0 is returned for every missing key, also for a key bigger than all or between two elements."
    ],
    [
     "Because no element has the position 0",
     "Correct. 0 cannot be a real answer, so it safely means not found. In Java, -1 is used."
    ],
    [
     "Because T(0) = 0",
     "The returned value is a position in the array and has nothing to do with the running time."
    ]
   ],
   "a": 2
  },
  {
   "q": "For which key of 10 14 19 26 27 31 33 35 42 44 does linear search make <b>fewer</b> comparisons than binary search?",
   "o": [
    [
     "10",
     "Correct. Linear: 1 comparison. Binary: 27, 14, 10, that is 3."
    ],
    [
     "14",
     "Both make 2 comparisons: linear 10, 14 and binary 27, 14."
    ],
    [
     "27",
     "Linear needs 5 comparisons, while binary finds it with the first one."
    ],
    [
     "44",
     "Linear needs 10 comparisons and binary 4: 27, 35, 42, 44."
    ]
   ],
   "a": 0
  },
  {
   "q": "With integer arithmetic, low = 5 and high = 9. What does the unbracketed line <code>middle = low + high / 2</code> give, and what is the right middle?",
   "o": [
    [
     "7 and 7",
     "Division is done before addition, so the brackets do matter here."
    ],
    [
     "9 and 7",
     "Correct. 5 + 9/2 = 5 + 4 = 9, while (5 + 9)/2 = 7."
    ],
    [
     "7 and 9",
     "The two results are exchanged. The bracketed formula gives 7."
    ],
    [
     "9.5 and 7",
     "Integer division gives 9/2 = 4, not 4.5."
    ]
   ],
   "a": 1
  },
  {
   "q": "A sorted array has 7 elements and each one is searched once with binary search. How many comparisons with elements are made in total?",
   "o": [
    [
     "21",
     "This is 7 · 3, as if every element were on the last level."
    ],
    [
     "7",
     "Only the middle element is found with one comparison; the others need more."
    ],
    [
     "28",
     "This is the total of linear search for the same array: 1 + 2 + … + 7."
    ],
    [
     "17",
     "Correct. 1 element with 1, 2 elements with 2, 4 elements with 3: 1 + 4 + 12 = 17."
    ]
   ],
   "a": 3
  }
 ],
 "5": [
  {
   "q": "Quick sort, pp, L, H method, pivot = first element: 33 12 50 8 41 27 19 60. What is the array after one pass?",
   "o": [
    [
     "8 12 19 27 33 41 50 60",
     "This is fully sorted. One pass fixes only the place of 33."
    ],
    [
     "33 12 19 8 27 41 50 60",
     "The two swaps are done, but the pivot 33 is still first. It must be swapped with A[H]."
    ],
    [
     "19 12 27 8 33 41 50 60",
     "This is the result of the moving pivot method. With pp, L, H the value 27 goes to the front."
    ],
    [
     "27 12 19 8 33 41 50 60",
     "Correct. Swap 50 with 19, swap 41 with 27, then L = 5 and H = 4: swap 33 with 27."
    ]
   ],
   "a": 3
  },
  {
   "q": "Merge(B, C, A) is called with B = 5 9 12 and C = 1 3 7. How many comparisons B[i] &lt;= C[j] are made?",
   "o": [
    [
     "3",
     "Three copies are made from C, but 5 is also compared and copied before 7."
    ],
    [
     "4",
     "Correct. 5:1, 5:3, 5:7, 9:7. Now C is finished and 9 12 are copied without comparison."
    ],
    [
     "5",
     "5 is the maximum for 3 + 3 elements. Here C finishes early, so one comparison is saved."
    ],
    [
     "6",
     "6 is the number of elements copied. The last two are copied without comparison."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the recursion tree of merge sort for n = 16, how many levels have a cost of cn?",
   "o": [
    [
     "4",
     "4 = lg 16 counts only the divisions. The level of the single elements also costs cn."
    ],
    [
     "16",
     "16 is the number of leaves (single elements), not the number of levels."
    ],
    [
     "5",
     "Correct. lg 16 + 1 = 5 levels: sizes 16, 8, 4, 2, 1. The total is 4cn + cn."
    ],
    [
     "8",
     "8 is n/2, the number of merges in the lowest merging row, not the number of levels."
    ]
   ],
   "a": 2
  },
  {
   "q": "Worst case comparisons of merge sort follow T(n) = 2T(n/2) + n - 1 with T(1) = 0. What is T(16)?",
   "o": [
    [
     "49",
     "Correct. T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 2 × 17 + 15 = 49."
    ],
    [
     "64",
     "64 = n log n is the order of growth. The exact count of this recurrence is a little smaller."
    ],
    [
     "32",
     "32 = 2 × 16 counts only two levels of merging. There are four merging levels."
    ],
    [
     "15",
     "15 is only the last merge (n - 1). The two halves must be sorted too."
    ]
   ],
   "a": 0
  },
  {
   "q": "Median of three pivot for the array 45 12 90 33 70 8 60. Which element is chosen?",
   "o": [
    [
     "33",
     "33 is the middle position. Median of three takes the middle <b>value</b> of the first, middle and last."
    ],
    [
     "60",
     "60 is the largest of 45, 33 and 60, so it is not their median."
    ],
    [
     "45",
     "Correct. First 45, middle 33, last 60. In order: 33, 45, 60, so the median is 45."
    ],
    [
     "90",
     "90 is the maximum of the array. As a pivot it would give an empty right part."
    ]
   ],
   "a": 2
  },
  {
   "q": "In partitionFunc of the slide leftPointer starts at <b>left</b> and the loop reads A[++leftPointer]. What goes wrong?",
   "o": [
    [
     "The pivot is read before it is chosen",
     "The pivot is passed to the function as a parameter, so it is known before the loop starts."
    ],
    [
     "The first element is never compared with the pivot",
     "Correct. ++ moves the pointer first, so reading starts at left + 1. It must start at left - 1."
    ],
    [
     "The two parts are sorted in descending order",
     "The direction depends on the signs &lt; and &gt; in the loops, not on the starting index."
    ],
    [
     "The loop never stops",
     "The left pointer stops at the latest at the pivot itself, because pivot &lt; pivot is false."
    ]
   ],
   "a": 1
  },
  {
   "q": "Quick sort with the first element as pivot runs on 10 20 30 40 50 60. How many passes (calls on a range of at least 2 elements) are made?",
   "o": [
    [
     "1",
     "One pass only fixes 10. The program does not know that the rest is sorted."
    ],
    [
     "3",
     "About log n passes deep is what balanced splitting gives. Here each split is 0 and n - 1."
    ],
    [
     "36",
     "36 = n<sup>2</sup> is the order of the comparisons, not the number of passes."
    ],
    [
     "5",
     "Correct. Ranges of size 6, 5, 4, 3, 2: each pass removes only its pivot."
    ]
   ],
   "a": 3
  },
  {
   "q": "For which input is quick sort (pivot = first element) O(n<sup>2</sup>) while merge sort stays O(n log n)?",
   "o": [
    [
     "An array that is already sorted",
     "Correct. Each partition gives sizes 0 and n - 1. Merge sort always splits in the middle."
    ],
    [
     "An array in random order",
     "Random arrays are the average case: both algorithms take about n log n."
    ],
    [
     "An array where the first element is the median of every range",
     "Then every split is in the middle, which is the best case of quick sort."
    ],
    [
     "An array with one element",
     "One element is the base case of both. Nothing is compared."
    ]
   ],
   "a": 0
  },
  {
   "q": "Every partition of quick sort splits the array 9 to 1. What is the running time?",
   "o": [
    [
     "Θ(n<sup>2</sup>)",
     "This needs parts of size 0 and n - 1. With 9 to 1 both parts shrink by a constant factor."
    ],
    [
     "O(n lg n)",
     "Correct. Each level costs at most cn and the depth is log<sub>10/9</sub> n, which is still Θ(lg n)."
    ],
    [
     "O(n)",
     "One level alone costs cn, and there are about lg n levels."
    ],
    [
     "O(lg n)",
     "This is only the depth of the tree. Every level also reads the elements."
    ]
   ],
   "a": 1
  },
  {
   "q": "In Merge the test B[i] &lt;= C[j] is changed to B[i] &lt; C[j]. What changes?",
   "o": [
    [
     "The result is in descending order",
     "The smaller element is still taken first, so the order is still ascending."
    ],
    [
     "Some equal elements are lost",
     "Every element is still copied once, by the loop or by the final copy."
    ],
    [
     "Equal elements may change their order",
     "Correct. For equal values the right one is now taken first, so the sort is no longer stable."
    ],
    [
     "The time becomes O(n<sup>2</sup>)",
     "Still at most n - 1 comparisons for each merge, so it stays O(n log n)."
    ]
   ],
   "a": 2
  },
  {
   "q": "The slide algorithm Mergesort (first floor(n/2) elements to B) runs on 31 14 25 8 19. What are B and C just before the last merge?",
   "o": [
    [
     "14 31 | 8 19 25",
     "Correct. floor(5/2) = 2, so B = 31 14 and C = 25 8 19. Both are sorted before the last merge."
    ],
    [
     "14 25 31 | 8 19",
     "This is a 3 + 2 split. The slide algorithm takes the floor for the first part."
    ],
    [
     "31 14 | 25 8 19",
     "These are B and C right after copying. They are sorted by the recursive calls before Merge."
    ],
    [
     "8 14 | 19 25 31",
     "This mixes the elements of the two halves. That happens only inside the last merge."
    ]
   ],
   "a": 0
  },
  {
   "q": "After one partition the array is 12 7 5 20 31 25 28. Which element can be the pivot?",
   "o": [
    [
     "12",
     "7 and 5 are smaller than 12 but stand on its right."
    ],
    [
     "28",
     "31 is greater than 28 but stands on its left."
    ],
    [
     "31",
     "25 and 28 are smaller than 31 but stand on its right."
    ],
    [
     "20",
     "Correct. 12 7 5 on its left are smaller, and 31 25 28 on its right are larger."
    ]
   ],
   "a": 3
  }
 ],
 "6": [
  {
   "q": "Insertion sort, ascending, on 17 4 26 9 13 2. What is the array after pass 3?",
   "o": [
    [
     "2 4 9 26 13 17",
     "This is selection sort after pass 3: 2, 4 and 9 were swapped to the front."
    ],
    [
     "4 17 26 9 13 2",
     "This is after pass 2: 26 was already in place. Pass 3 inserts 9."
    ],
    [
     "4 9 17 26 13 2",
     "Correct. Pass 1 inserts 4, pass 2 leaves 26, pass 3 inserts 9 between 4 and 17."
    ],
    [
     "4 9 2 13 17 26",
     "This is bubble sort after pass 3: the three largest are at the end."
    ]
   ],
   "a": 2
  },
  {
   "q": "The array 6 3 9 1 5 becomes 1 3 9 6 5 after the first pass. Which algorithm is running (ascending)?",
   "o": [
    [
     "Selection sort",
     "Correct. The smallest element 1 was swapped with the first element 6, and nothing else moved."
    ],
    [
     "Insertion sort",
     "It would compare only 6 and 3 in pass 1 and give 3 6 9 1 5."
    ],
    [
     "Bubble sort",
     "It would carry 9 to the end in pass 1 and give 3 6 1 5 9."
    ],
    [
     "Quick sort with the first element as pivot",
     "One partition would put the pivot 6 in its final place, index 3: the result is 1 3 5 6 9."
    ]
   ],
   "a": 0
  },
  {
   "q": "Bubble sort <b>with the swapped flag</b> runs on 5 1 4 2 8. How many passes are made before it stops?",
   "o": [
    [
     "1",
     "After pass 1 the array is 1 4 2 5 8, which is not sorted yet."
    ],
    [
     "2",
     "After pass 2 the array is sorted, but the algorithm does not know it until a pass has no swap."
    ],
    [
     "4",
     "4 = n - 1 passes are made without the flag. The flag stops it earlier."
    ],
    [
     "3",
     "Correct. Pass 1: 1 4 2 5 8. Pass 2: 1 2 4 5 8. Pass 3 makes no swap, so it breaks."
    ]
   ],
   "a": 3
  },
  {
   "q": "How many shifts (A[j+1] = A[j]) does insertion sort make on 6 3 9 1 5?",
   "o": [
    [
     "8",
     "8 is the number of comparisons. Two of them (9 with 6, and 5 with 3) end the loop without a shift."
    ],
    [
     "6",
     "Correct. Insert 3: 1 shift. Insert 9: 0. Insert 1: 3 shifts. Insert 5: 2 shifts. Total 6."
    ],
    [
     "4",
     "4 is the number of passes, n - 1, not the number of shifts."
    ],
    [
     "10",
     "10 = n(n-1)/2 is the worst case, for a reversed array of 5 elements."
    ]
   ],
   "a": 1
  },
  {
   "q": "In insertion sort the test A[j] &gt; v is changed to A[j] &gt;= v. What is lost?",
   "o": [
    [
     "The array is no longer sorted",
     "Equal elements exchange places, which does not change the sorted order of the values."
    ],
    [
     "The algorithm is no longer in place",
     "No second array appears. Only the comparison sign has changed."
    ],
    [
     "Stability",
     "Correct. A new element now passes the elements equal to it, so their original order is reversed."
    ],
    [
     "The best case for different elements",
     "For a sorted array of different elements there is still one comparison each, so it stays O(n)."
    ]
   ],
   "a": 2
  },
  {
   "q": "The recursive form of insertion sort (sort A[0..n-2], then insert A[n-1]) has which worst case recurrence?",
   "o": [
    [
     "T(n) = T(n-1) + (n-1)",
     "Correct. One smaller instance of size n - 1, plus up to n - 1 comparisons to insert. It gives n(n-1)/2."
    ],
    [
     "T(n) = 2T(n/2) + n",
     "This is merge sort: two halves and a merge."
    ],
    [
     "T(n) = T(n/2) + 1",
     "This is binary search: one half and one comparison."
    ],
    [
     "T(n) = T(n-1) + 1",
     "This is one comparison for each insertion, which is the best case, n - 1."
    ]
   ],
   "a": 0
  },
  {
   "q": "A list of 1000 elements is sorted by selection sort. What is the largest possible number of swaps?",
   "o": [
    [
     "499500",
     "This is n(n-1)/2, the number of comparisons. It is also the worst number of swaps of bubble sort."
    ],
    [
     "1000000",
     "n<sup>2</sup> is the order of the comparisons. Swaps happen outside the inner loop."
    ],
    [
     "500",
     "A swap can put only one element in place for certain, so half of the passes is not a limit."
    ],
    [
     "999",
     "Correct. At most one swap in each of the n - 1 passes."
    ]
   ],
   "a": 3
  },
  {
   "q": "The short algorithm \"for all elements of list: if list[i] &gt; list[i+1], swap them\" runs <b>once</b> on 4 3 2 1. What is the result?",
   "o": [
    [
     "1 2 3 4",
     "One pass is not enough. For a reversed list of 4 elements three passes are needed."
    ],
    [
     "3 2 1 4",
     "Correct. 4 is swapped with 3, then with 2, then with 1, and reaches the end."
    ],
    [
     "3 4 1 2",
     "This swaps separate pairs (4, 3) and (2, 1). The pairs overlap: 4 is compared again."
    ],
    [
     "1 3 2 4",
     "This is the first pass of selection sort: 4 and 1 exchanged."
    ]
   ],
   "a": 1
  },
  {
   "q": "Insertion sort in <b>descending</b> order on 5 1 4 2 8. What is the array after pass 2?",
   "o": [
    [
     "1 4 5 2 8",
     "This is the ascending version after pass 2."
    ],
    [
     "8 5 4 2 1",
     "This is the final result, after pass 4, when 8 has moved to the front."
    ],
    [
     "5 4 1 2 8",
     "Correct. Pass 1: 1 stays after 5. Pass 2: 4 passes 1 and stops after 5."
    ],
    [
     "8 5 4 1 2",
     "8 is the last element. It cannot move before pass 4."
    ]
   ],
   "a": 2
  },
  {
   "q": "Selection sort with the sorted part on the right, ascending, on 64 25 12 22 11. What is the array after pass 2?",
   "o": [
    [
     "11 22 12 25 64",
     "Correct. Pass 1: 64 with 11 → 11 25 12 22 64. Pass 2: 25 with 22."
    ],
    [
     "11 25 12 22 64",
     "This is after pass 1 only: 64 is at the end, but 25 has not been moved yet."
    ],
    [
     "11 12 25 22 64",
     "This is the usual version (sorted part on the left) after pass 2."
    ],
    [
     "12 22 11 25 64",
     "This is bubble sort after pass 2: the same two largest are at the end, but the rest moved step by step."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which statement about the three simple sorts is right?",
   "o": [
    [
     "Bubble sort without the flag is O(n) on a sorted array",
     "Without the flag it still runs both loops fully: n(n-1)/2 comparisons."
    ],
    [
     "All of them need a second array of n elements",
     "All three work inside the same array. Merge sort needs the second array."
    ],
    [
     "Selection sort makes more swaps than the other two",
     "It makes the fewest: at most n - 1. Bubble sort can make n(n-1)/2."
    ],
    [
     "The average case of all three is O(n<sup>2</sup>)",
     "Correct. Each has two nested loops, and on random data the inner loop is long."
    ]
   ],
   "a": 3
  },
  {
   "q": "Insertion sort uses binary search to find the place of each element in the sorted part. What is the worst case time of the whole sort?",
   "o": [
    [
     "O(n log n)",
     "This counts the comparisons only. The elements must still be shifted one by one."
    ],
    [
     "O(n<sup>2</sup>)",
     "Correct. Comparisons drop to about n log n, but shifting still costs up to n(n-1)/2 moves."
    ],
    [
     "O(n)",
     "Even finding the places alone needs about log n comparisons for each element."
    ],
    [
     "O(log n)",
     "This is one binary search only, for one element."
    ]
   ],
   "a": 1
  }
 ],
 "7": [
  {
   "q": "The frequencies are A 1, B 2, C 4, D 8, E 16. How many bits does the longest Huffman code have?",
   "o": [
    [
     "3",
     "Three bits is the length for a fixed code of 5 letters. Here every merge adds one letter to the same tree, so it becomes deeper."
    ],
    [
     "4",
     "Correct. The merges are 3, 7, 15, 31, a chain. A and B are at level 4, C at 3, D at 2, E at 1."
    ],
    [
     "5",
     "Five is the number of letters. A tree with 5 leaves needs 4 merges, so the longest path has at most 4 branches."
    ],
    [
     "2",
     "Only D has 2 bits. A and B are the rarest, so they are much deeper in the tree."
    ]
   ],
   "a": 1
  },
  {
   "q": "A file has 8 different letters and all of them have the same frequency. What does Huffman give compared with the fixed length code?",
   "o": [
    [
     "Half of the fixed size",
     "Half was the result when one letter was 99.9% of the file. Here no letter is more frequent than the others."
    ],
    [
     "A larger size than the fixed code",
     "Huffman is never worse than the fixed code, because the fixed code is also a tree and Huffman finds the best tree."
    ],
    [
     "A smaller size, because Huffman always saves bits",
     "It saves only when some symbols are more frequent than others. With equal frequencies nothing can be shortened."
    ],
    [
     "The same size, 3 bits for each letter",
     "Correct. Equal numbers merge into pairs, then fours, then eight: a balanced tree with 3 levels, the same as the fixed code."
    ]
   ],
   "a": 3
  },
  {
   "q": "This is a matrix after row and column minimization. Which part of the route is chosen first?<pre>     A   B   C   D\nA    ∞   2   5   0\nB    5   ∞   0   0\nC    8   8   ∞   0\nD    0   0   2   ∞</pre>",
   "o": [
    [
     "C to D",
     "Correct. The rest of row C has minimum 8 and column D has another zero: 8 + 0 = 8, the greatest penalty."
    ],
    [
     "A to D",
     "Its penalty is 2 + 0 = 2: the smallest other number in row A is 2, and column D has other zeros."
    ],
    [
     "D to A",
     "Its penalty is 0 + 5 = 5: row D has another zero at B, and the smallest other number in column A is 5."
    ],
    [
     "B to C",
     "Its penalty is 0 + 2 = 2: row B has another zero at D, and the smallest other number in column C is 2."
    ]
   ],
   "a": 0
  },
  {
   "q": "The reduced matrix gave these parts: B to D (5), A to C (7), C to B (3), D to A (8). What is the route from A and its length?",
   "o": [
    [
     "A, B, D, C, A = 23",
     "The length is right, but the order is wrong: the part that starts at A goes to C, not to B."
    ],
    [
     "A, D, B, C, A = 23",
     "This follows the parts backwards. Direction matters: the part is D to A, not A to D."
    ],
    [
     "A, C, B, D, A = 23",
     "Correct. A to C, then C to B, then B to D, then D to A: 7 + 3 + 5 + 8 = 23."
    ],
    [
     "A, C, B, D = 15",
     "The way back to the home city is missing. D to A (8) is one of the parts and must be added."
    ]
   ],
   "a": 2
  },
  {
   "q": "The distances are AB 12, AC 8, AD 7, BC 15, BD 10, CD 2 (the same in both directions). What is the shortest round trip that visits all four cities?",
   "o": [
    [
     "36",
     "This is the nearest city route A, D, C, B, A = 7 + 2 + 15 + 12. It takes the short parts first and then pays a lot."
    ],
    [
     "32",
     "Correct. A, B, D, C, A = 12 + 10 + 2 + 8 = 32. The other two different tours are 36 and 40."
    ],
    [
     "20",
     "This is 8 + 2 + 10 (A, C, D, B) without returning to A. The way back B to A is 12."
    ],
    [
     "40",
     "This is A, C, B, D, A = 8 + 15 + 10 + 7, the longest of the three different tours."
    ]
   ],
   "a": 1
  },
  {
   "q": "How many merges does Huffman need to build the tree for 12 different letters?",
   "o": [
    [
     "12",
     "Twelve is the number of trees at the start. The last merge leaves one tree, so one merge less is needed."
    ],
    [
     "6",
     "Six would be enough only to pair the letters once. The new trees must also be merged."
    ],
    [
     "4",
     "Four is the number of bits of a fixed code for 12 letters, not the number of merges."
    ],
    [
     "11",
     "Correct. Each iteration leaves one less sub tree: from 12 trees to 1 tree takes 11 merges."
    ]
   ],
   "a": 3
  },
  {
   "q": "A file has M 30, N 6, O 11, P 53. About how much does Huffman save against the fixed length code?",
   "o": [
    [
     "18%",
     "Correct. Huffman: 53x1 + 30x2 + 6x3 + 11x3 = 164 bits. Fixed: 100 x 2 = 200 bits. The saving is 36 bits, 18%."
    ],
    [
     "36%",
     "36 is the number of saved bits, not the percentage. It must be divided by the fixed size 200."
    ],
    [
     "22%",
     "This is 36 / 164. The saving is measured against the fixed size, so divide by 200."
    ],
    [
     "82%",
     "164 / 200 = 82% is what remains of the size, not what is saved."
    ]
   ],
   "a": 0
  },
  {
   "q": "A file has 500 characters and uses 26 different letters. How many bits does a fixed length code need for the file (shortest possible)?",
   "o": [
    [
     "13,000",
     "This is 500 x 26, one bit for each letter of the alphabet. A binary code needs far fewer bits."
    ],
    [
     "3,500",
     "This is 7 bit ASCII. It works, but 26 letters need only 5 bits, so it is not the shortest fixed code."
    ],
    [
     "2,500",
     "Correct. 2^4 = 16 is too few and 2^5 = 32 is enough, so 5 bits per character: 500 x 5 = 2,500."
    ],
    [
     "2,000",
     "Four bits give only 16 different codes, not enough for 26 letters."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the table A to E of the lecture the nearest city rule gives 30 KM when we start from A and 31 KM when we start from E. What does this show?",
   "o": [
    [
     "The reduced matrix answer 30 is wrong",
     "30 is right: a check of all 24 routes gives 30 as the minimum. The rule from E is the one that missed it."
    ],
    [
     "Greedy may miss the optimal tour, so it is only an approximation for TSP",
     "Correct. Each step was the best at its moment, but the whole tour from E is longer than the optimum."
    ],
    [
     "The best round trip is really longer when it starts from E",
     "A round trip is a circle. The best one passes through E too, so its length is 30 from any starting city."
    ],
    [
     "The number of possible routes depends on the home city",
     "With 5 cities there are 4! = 24 routes whichever city is the home. The count does not change."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the figure with states 1 to 0, dynamic programming finished state 3 when it came from 2. Now it reaches state 3 again from 5. What does it do?",
   "o": [
    [
     "It computes the paths of state 3 again",
     "Repeating the calculation is what DP avoids. The slide says that otherwise it is backtracking."
    ],
    [
     "It ignores state 5, since state 2 was tried first",
     "DP checks every possible path. {1, 5, 3, 7} is one of the optimal solutions, so 5 cannot be ignored."
    ],
    [
     "It takes 3 because it looks best at this moment",
     "Taking what looks best now without checking the others is the greedy method."
    ],
    [
     "It reads the saved answer of state 3 from the table",
     "Correct. Each subproblem is solved just once and its answer is saved, the slide writes COMPUTED there."
    ]
   ],
   "a": 3
  },
  {
   "q": "A code is A = 00, B = 01, C = 100. What is wrong with it?",
   "o": [
    [
     "It is a prefix code, but the tree is not full: C can be shortened to 1",
     "Correct. After the first 1 there is only one way to go, so the bits 00 of C are wasted."
    ],
    [
     "It is not a prefix code, because 00 is inside 100",
     "A prefix must be at the beginning. 100 begins with 1, so neither 00 nor 01 is a prefix of it."
    ],
    [
     "Two letters are not allowed to have codes of the same length",
     "It is allowed and very common: the two brothers at the bottom always have the same length."
    ],
    [
     "It cannot be decoded, because the lengths are different",
     "Different lengths are fine as long as no code is a prefix of another, and this is true here."
    ]
   ],
   "a": 0
  },
  {
   "q": "After removing a row and a column, the matrix is as below. What is the next correct step?<pre>     A   B   C\nA    ∞   2   5\nB    5   ∞   0\nD    0   0   ∞</pre>",
   "o": [
    [
     "Calculate the penalties of the three zeros now",
     "Row A still has no zero, so the matrix is not reduced yet. Penalties come after minimization."
    ],
    [
     "Subtract 2 from column B, because it contains a 2",
     "Column B already has a zero (D-B). Subtracting would give a negative number there."
    ],
    [
     "Subtract 2 from row A, because it has no zero",
     "Correct. The minimum of row A is 2, so it becomes ∞, 0, 3. After it every row and column has a zero."
    ],
    [
     "Choose A to B, because 2 is the smallest number of row A",
     "Choices are made on zeros by the greatest penalty, not on the smallest number that is left."
    ]
   ],
   "a": 2
  }
 ],
 "8": [
  {
   "q": "Undirected graph: P-Q 2, P-R 5, Q-R 1, Q-S 7, R-S 3, R-T 8, S-T 2, S-U 6, T-U 1.<br>Dijkstra starts from P. What is the shortest distance from P to U?",
   "o": [
    [
     "15",
     "This is P-Q-S-U = 2 + 7 + 6. S is cheaper through R (6, not 9)."
    ],
    [
     "12",
     "This is P-Q-R-S-U = 6 + 6 (or P-Q-R-T-U = 11 + 1). T is reached with 8, and then U costs 9."
    ],
    [
     "9",
     "Correct. P-Q-R-S-T-U = 2 + 1 + 3 + 2 + 1 = 9."
    ],
    [
     "11",
     "This is P-R-S-T-U = 5 + 3 + 2 + 1. R is cheaper through Q: 3, not 5."
    ]
   ],
   "a": 2
  },
  {
   "q": "Undirected graph: P-Q 2, P-R 5, Q-R 1, Q-S 7, R-S 3, R-T 8, S-T 2, S-U 6, T-U 1.<br>Dijkstra starts from P. The points P, Q and R have just been chosen and used. What is the weight of T now?",
   "o": [
    [
     "8",
     "This is the final weight of T, which comes from S. S has not been chosen yet at this moment."
    ],
    [
     "11",
     "Correct. R has weight 3 and R-T is 8, so T = 3 + 8 = 11. Later S reduces it to 8."
    ],
    [
     "13",
     "This uses weight 5 for R. Q had already reduced R to 2 + 1 = 3 before R was chosen."
    ],
    [
     "∞",
     "T is a neighbour of R, so it took a weight as soon as R was used."
    ]
   ],
   "a": 1
  },
  {
   "q": "Undirected graph: P-Q 2, P-R 5, Q-R 1, Q-S 7, R-S 3, R-T 8, S-T 2, S-U 6, T-U 1.<br>Dijkstra from P is finished. In the slide table, which letters appear under U (the crossed-out one first)?",
   "o": [
    [
     "S, then T",
     "Correct. S gives U = 6 + 6 = 12, then T gives 8 + 1 = 9, so S is crossed out and T is written."
    ],
    [
     "T only",
     "T is the final one, but S was chosen before T and had already given U the weight 12."
    ],
    [
     "R, then S",
     "There is no edge between R and U, so R can never give U a weight."
    ],
    [
     "T, then S",
     "The order is reversed. S (weight 6) is chosen before T (weight 8)."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is the main difference between a step of Prim's algorithm and a step of Dijkstra's algorithm?",
   "o": [
    [
     "Prim uses a queue, and Dijkstra uses a stack",
     "Neither is true. The queue belongs to BFS and the stack to DFS."
    ],
    [
     "Prim needs a directed graph, and Dijkstra needs an undirected one",
     "MST is defined on an undirected graph, and Dijkstra works on both kinds, as in Sheet 4."
    ],
    [
     "Prim may close a cycle, and Dijkstra may not",
     "Prim always adds a node from outside the tree, so a cycle is impossible."
    ],
    [
     "Prim compares edges alone, and Dijkstra adds the weight of the point",
     "Correct. Prim wants a cheap tree, Dijkstra wants a short path from the start."
    ]
   ],
   "a": 3
  },
  {
   "q": "Edges: P-Q 4, P-R 3, Q-R 2, Q-S 6, R-S 5, S-T 1. Using shortest edge first, which edge is the first one skipped because it closes a cycle?",
   "o": [
    [
     "P-R 3",
     "After S-T 1 and Q-R 2, P is still alone, so P-R 3 is taken."
    ],
    [
     "R-S 5",
     "It joins the group P, Q, R to the group S, T. It is taken, and the tree is finished."
    ],
    [
     "P-Q 4",
     "Correct. P and Q are already connected through R (P-R 3 and Q-R 2)."
    ],
    [
     "Q-S 6",
     "It would also close a cycle, but it is longer than P-Q 4 and the tree is complete before it."
    ]
   ],
   "a": 2
  },
  {
   "q": "Undirected graph: A-B 3, A-C 8, B-C 5, B-D 6, C-D 2, C-E 9, D-E 4, D-F 7, E-F 1.<br>Prim's algorithm starts from D. In which order are the edges taken?",
   "o": [
    [
     "E-F 1, C-D 2, A-B 3, D-E 4, B-C 5",
     "This is the shortest-edge-first order. Prim from D must begin with an edge that touches D."
    ],
    [
     "C-D 2, D-E 4, E-F 1, B-C 5, A-B 3",
     "Correct. From D: 2, then 4, then F enters by 1, then B by 5, then A by 3. Length 15."
    ],
    [
     "C-D 2, B-C 5, A-B 3, D-E 4, E-F 1",
     "After C-D the candidates are D-E 4, B-C 5, B-D 6 and others. The cheapest is 4, not 5."
    ],
    [
     "C-D 2, D-E 4, B-C 5, E-F 1, A-B 3",
     "When E is inside, E-F 1 becomes a candidate and is cheaper than B-C 5."
    ]
   ],
   "a": 1
  },
  {
   "q": "Two edges of a graph have the same weight. What can happen to the minimum spanning tree?",
   "o": [
    [
     "The greedy method cannot be used",
     "It still works. Any order between equal edges gives a correct answer, as in slide example 2 with two edges of 7."
    ],
    [
     "Both edges must be skipped",
     "An edge is skipped only if it closes a cycle, not because another edge has the same weight."
    ],
    [
     "There may be a second tree with a smaller length",
     "If it were smaller, the first one would not be minimum. All minimum trees have the same length."
    ],
    [
     "There may be more than one tree, with the same length",
     "Correct. The drawing may differ, but the minimum total is one number ‡."
    ]
   ],
   "a": 3
  },
  {
   "q": "Directed graph: A→B, A→D, B→C, B→E, D→E, C→F, E→F, E→G, G→F.<br>BFS starts from A. A and B have been visited. What is in the queue now, front first?",
   "o": [
    [
     "C, E, D",
     "New nodes go to the back. D was added by A, so it is still in front of C and E."
    ],
    [
     "D, C, E",
     "Correct. A added B and D. B left the queue and added C and E behind D."
    ],
    [
     "C, E",
     "D is missing. It was added with B and has not been visited yet."
    ],
    [
     "B, D, C, E",
     "B was already taken out of the queue when it was visited."
    ]
   ],
   "a": 1
  },
  {
   "q": "Directed graph: A→B, A→D, B→C, B→E, D→E, C→F, E→F, E→G, G→F.<br>In the BFS tree from A, which node is the parent of F?",
   "o": [
    [
     "C",
     "Correct. C is visited before E and G, so C is the first node that adds F."
    ],
    [
     "E",
     "E→F is an arrow, but C was visited before E and had already added F."
    ],
    [
     "G",
     "G→F is an arrow, but F is already in the queue long before G is visited."
    ],
    [
     "B",
     "There is no arrow from B to F. B adds only C and E."
    ]
   ],
   "a": 0
  },
  {
   "q": "Undirected graph: P-Q, P-R, Q-S, R-S, R-T, S-U, T-U. BFS starts from S (alphabetical order between neighbours). What is the visiting order?",
   "o": [
    [
     "P Q R S T U",
     "This starts from P. The start here is S, so S must be first."
    ],
    [
     "S Q P R T U",
     "This is depth first search: from Q it goes on to P before the other neighbours of S."
    ],
    [
     "S Q R U P T",
     "Correct. S adds Q, R, U. Then Q adds P, and R adds T."
    ],
    [
     "S Q R U T P",
     "Q is visited before R, so P (added by Q) comes before T (added by R)."
    ]
   ],
   "a": 2
  },
  {
   "q": "Sheet 4 graph (directed): A→B 1, A→F 7, B→C 15, B→E 9, E→C 5, E→D 10, F→D 4, D→C 3.<br>In its adjacency matrix (row = start of the arrow), what are the cells [F][D] and [D][F]?",
   "o": [
    [
     "4 and 4",
     "This would be an undirected graph. Here the arrow goes only from F to D."
    ],
    [
     "0 and 4",
     "It is reversed. The row is the node the arrow leaves, which is F."
    ],
    [
     "1 and 0",
     "We write 1 only when the edges have no weights. This edge has weight 4."
    ],
    [
     "4 and 0",
     "Correct. F→D has weight 4, and there is no arrow from D to F."
    ]
   ],
   "a": 3
  },
  {
   "q": "Why can Dijkstra's algorithm give a wrong answer if an edge has a negative length?",
   "o": [
    [
     "Because a chosen point is never changed later",
     "Correct. A negative edge could later give a chosen point a smaller cost, but the algorithm never returns to it ‡."
    ],
    [
     "Because ∞ cannot be compared with a negative number",
     "Any number is less than ∞, so the first comparison works normally."
    ],
    [
     "Because the graph becomes a tree",
     "The sign of a length does not add or remove edges, so the shape of the graph is the same."
    ],
    [
     "Because the start point must then have weight ∞",
     "The start point always has weight 0, whatever the lengths of the edges are."
    ]
   ],
   "a": 0
  }
 ],
 "9": [
  {
   "q": "Letters: a = 1, b = 2, c = 3, d = 4, e = 5. H(s) = (int(s0) x 26 + int(s1)) mod 100, so H(ab) = 28. In the text \"...abb...\" use the rolling hash to get the next window, \"bb\". What is it?",
   "o": [
    [
     "30",
     "This is (28 x 26 + 2) mod 100 = 730 mod 100. The first letter was not removed."
    ],
    [
     "4",
     "This is ((28 - 1) x 26 + 2) mod 100. The first letter must be removed with its power: 1 x 26."
    ],
    [
     "54",
     "Correct. (28 - 1 x 26) x 26 + 2 = 2 x 26 + 2 = 54. ‡"
    ],
    [
     "52",
     "This is (28 - 26) x 26. The new letter b = 2 was not added."
    ]
   ],
   "a": 2
  },
  {
   "q": "Letters: a = 1, b = 2, c = 3, d = 4, e = 5. H(s) = (int(s0) x 26 + int(s1)) mod 100. The pattern is \"ea\" and the text is \"aeeab\". What happens at shift 0?",
   "o": [
    [
     "A spurious hit",
     "Correct. H(ea) = 131 mod 100 = 31 and H(ae) = 31, but the letters are different. ‡"
    ],
    [
     "A real match",
     "The window is \"ae\", not \"ea\". The hashes are equal by chance only."
    ],
    [
     "The hashes are different, so we move on",
     "Compute 5 x 26 + 1 = 131, so 31, and 1 x 26 + 5 = 31. They are equal."
    ],
    [
     "The algorithm stops, because the pattern is not in the text",
     "The search continues to the last window, and \"ea\" is found at index 2."
    ]
   ],
   "a": 0
  },
  {
   "q": "Look for the pattern 26 in the text 314152653. The hash is the two-digit number mod 11. How many spurious hits are there?",
   "o": [
    [
     "0",
     "26 mod 11 = 4, and the window 15 also gives 4, so there is one false alarm."
    ],
    [
     "1",
     "Correct. The remainders are 9, 3, 8, 4, 8, 4, 10, 9. The hits are 15 (spurious) and 26 (real). ‡"
    ],
    [
     "2",
     "There are two hits in total, but the one at 26 is a real match."
    ],
    [
     "3",
     "Only the windows with remainder 4 are hits, and there are two of them: 15 and 26."
    ]
   ],
   "a": 1
  },
  {
   "q": "When does Rabin-Karp reach its worst case O(n x m)?",
   "o": [
    [
     "When the pattern is not in the text",
     "If the hashes are all different, the letters are never compared and the time stays O(n + m)."
    ],
    [
     "When the pattern has only one letter",
     "Then m = 1, and O(n x 1) is the same as O(n). This is a cheap case."
    ],
    [
     "When the rolling hash is used",
     "The rolling hash makes it faster: each new window takes a constant number of steps."
    ],
    [
     "When almost every window is a hit",
     "Correct. Then the m letters are compared in almost every window ‡."
    ]
   ],
   "a": 3
  },
  {
   "q": "How many edges has the clique graph of <span class=\"ltr\">(x ∨ y ∨ z) ∧ (¬x ∨ ¬y ∨ z)</span> ?",
   "o": [
    [
     "9",
     "There are 3 x 3 = 9 pairs, but x with ¬x and y with ¬y are opposites and are not joined."
    ],
    [
     "15",
     "This is every pair of 6 nodes. Nodes of the same clause are never joined."
    ],
    [
     "7",
     "Correct. 9 pairs from different clauses minus 2 opposite pairs. ‡"
    ],
    [
     "6",
     "z with z is joined too: they have the same sign, so they do not contradict."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which values satisfy <span class=\"ltr\">(a ∨ b ∨ c) ∧ (¬a ∨ ¬b ∨ c) ∧ (a ∨ ¬b ∨ ¬c) ∧ (¬a ∨ b ∨ ¬c)</span> ?",
   "o": [
    [
     "a = 1, b = 1, c = 0",
     "The second clause is 0 ∨ 0 ∨ 0 = 0, so the formula is 0."
    ],
    [
     "a = 1, b = 1, c = 1",
     "Correct. The clauses have the true literals a, c, a, b, so all four are 1. ‡"
    ],
    [
     "a = 0, b = 1, c = 1",
     "The third clause is 0 ∨ 0 ∨ 0 = 0, so the formula is 0."
    ],
    [
     "a = 1, b = 0, c = 1",
     "The fourth clause is 0 ∨ 0 ∨ 0 = 0, so the formula is 0."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which sentence about NP-hard problems is right?",
   "o": [
    [
     "Each of them is also in P",
     "No polynomial algorithm is known for them. They are the hard ones, not the easy ones."
    ],
    [
     "Each of them must be a decision problem in NP",
     "This is the extra condition of NP-complete. An NP-hard problem may be outside NP."
    ],
    [
     "Each of them needs a table to be solved",
     "A table is the tool of dynamic programming. It has nothing to do with this class."
    ],
    [
     "Every problem in NP can be reduced to it in polynomial time",
     "Correct. This is why it is at least as hard as every problem in NP ‡."
    ]
   ],
   "a": 3
  },
  {
   "q": "Suppose someone finds a polynomial algorithm for 3-CNF SAT. What follows?",
   "o": [
    [
     "P = NP",
     "Correct. 3-CNF SAT is NP-complete, so every NP problem could then be solved in polynomial time ‡."
    ],
    [
     "Only 3-CNF SAT moves to P",
     "Every problem in NP reduces to 3-CNF SAT, so all of them would move with it."
    ],
    [
     "NP becomes empty",
     "P is a part of NP, so NP still has all those problems."
    ],
    [
     "Every formula becomes satisfiable",
     "A fast algorithm only gives the answer faster. Some formulas still have the answer no."
    ]
   ],
   "a": 0
  },
  {
   "q": "In the clique graph, why does a clique never have two nodes from the same clause?",
   "o": [
    [
     "Because the two literals are always opposites",
     "They can be different variables, such as x and y. The reason is the rule about the clause."
    ],
    [
     "Because a clause has only one node",
     "Each clause has three nodes, one for each literal."
    ],
    [
     "Because we never draw an edge inside a clause",
     "Correct. A clique needs an edge between every two of its nodes, and there is none here. ‡"
    ],
    [
     "Because only one literal of a clause can be true",
     "Two or three literals of a clause may be true together. One is enough, but more is allowed."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the slide example, DP tries 2, then 5. Under \"Try 5\" the slide writes \"try 3: COMPUTED\". What does it mean?",
   "o": [
    [
     "State 3 is not allowed after state 5",
     "There is an arrow 5→3, and {1, 5, 3, 7} is one of the optimal solutions on the slide."
    ],
    [
     "State 3 was solved under \"Try 2\", so its saved answer is used",
     "Correct. DP does not repeat calculations. Repeating them would be backtracking."
    ],
    [
     "The greedy method has chosen state 3",
     "The greedy choice in the slides is 2, then 6, then 0. It never takes 3."
    ],
    [
     "The search stops, because the best path was found",
     "DP checks all paths. After this it goes on to try 6 and then try 8."
    ]
   ],
   "a": 1
  },
  {
   "q": "Fibonacci is computed top-down: before computing F(i), the program looks in the table, and if the answer is there it returns it. What is this called?",
   "o": [
    [
     "Backtracking",
     "Backtracking goes back to change a choice, and it may repeat the same calculations."
    ],
    [
     "Rolling hash",
     "This belongs to Rabin-Karp: it gets the hash of the next window from the old one."
    ],
    [
     "Reduction",
     "A reduction changes one problem into another, such as 3-CNF SAT into clique."
    ],
    [
     "Memoization",
     "Correct. The recursion stays, but each answer is saved and used again ‡."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which set is a clique in the graph of <span class=\"ltr\">(¬x ∨ ¬y ∨ z) ∧ (x ∨ ¬y ∨ ¬z) ∧ (¬x ∨ y ∨ z)</span> (one node from C1, C2, C3 in this order)?",
   "o": [
    [
     "{ z, x, z }",
     "Correct. z with x, z with z and x with z are all joined. It gives x = 1, z = 1. ‡"
    ],
    [
     "{ ¬x, x, y }",
     "¬x and x are opposites, so there is no edge between the first two nodes."
    ],
    [
     "{ ¬y, ¬y, y }",
     "y of C3 is the opposite of the other two nodes, so it is joined to neither of them."
    ],
    [
     "{ z, ¬z, ¬x }",
     "z and ¬z are opposites, so there is no edge between them."
    ]
   ],
   "a": 0
  }
 ]
};
