// Analysis of Algorithms: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.algo = {
 "id": "algo",
 "name": "Analysis of Algorithms",
 "short": "Algorithms",
 "code": "CS212",
 "by": "Dr. Mohammed AbdelFattah, Dr. M. Awad, Dr. Nora Niazy, Dr. Abas Rostom",
 "lectures": [
  {
   "n": 1,
   "title": "Introduction: Algorithms, Complexity and Asymptotic Notations",
   "notes": [
    {
     "h": "What an algorithm is",
     "pts": [
      "An <b>algorithm</b> is a procedure consisting of a <b>sequence of primitive steps</b> to do a certain task.",
      "The word comes from the name of <b>Abu Ja'afar Mohamed ibn Musa Al Khowarizmi</b> (c. 825 A.D.), a scientist and mathematician of the ninth century.",
      "An algorithm solves a <b>general, well-specified problem</b>. We may consider it as a function f that takes an input X and maps it to an output Y with certain properties: <b>f : X → Y</b>.",
      "<b>Correct</b> algorithm: if and only if for <b>every possible input X</b> it outputs Y with the correct properties. One wrong case is enough to make it incorrect.",
      "Algorithms use two types of resources: <b>time and space</b>. An algorithm is <b>efficient</b> if it uses as few as possible of these resources.",
      "<b>Algorithm analysis</b> = the methods we use to analyze the resource usage (time and space) of given algorithms. With it we judge one algorithm, or compare two different algorithms that solve the same problem.",
      "Two more definitions in the slides: a <b>set of steps of operations to solve a problem</b>, performing calculation, data processing and automated reasoning tasks; and the best way to represent the solution of a particular problem in a very simple and efficient way.",
      "Older slides: an algorithm is a <b>step-by-step procedure, which defines a set of instructions to be executed in a certain order to get the desired output</b>. This is the wording nearest to the exam question."
     ]
    },
    {
     "h": "Why we study this course",
     "pts": [
      "Algorithm analysis gives a means to distinguish between what is <b>practically possible</b> and what is <b>practically impossible</b>.",
      "Efficient algorithms lead to <b>efficient programs</b> that make better use of computer resources.",
      "Efficient programs <b>sell better</b>.",
      "Programmers who write efficient programs are <b>preferred</b>."
     ]
    },
    {
     "h": "Characteristics of an algorithm",
     "pts": [
      "Six characteristics, in the order of the slides: <b>unambiguous, input, output, finiteness, feasibility, independent</b>.",
      "Notice the numbers: <b>0 or more inputs</b> but <b>1 or more outputs</b>. An algorithm may need no input, but it must give a result.",
      "Example of a broken rule: a loop that never ends breaks <b>finiteness</b>. A step such as \"add a suitable number\" breaks <b>unambiguous</b>."
     ],
     "table": [
      [
       "Characteristic",
       "Meaning"
      ],
      [
       "Unambiguous",
       "Clear and unambiguous. Each of its steps (or phases), and their inputs/outputs, should be clear and must lead to only one meaning."
      ],
      [
       "Input",
       "0 or more well-defined inputs."
      ],
      [
       "Output",
       "1 or more well-defined outputs, and should match the desired output."
      ],
      [
       "Finiteness",
       "Must terminate after a finite number of steps."
      ],
      [
       "Feasibility",
       "Should be feasible with the available resources."
      ],
      [
       "Independent",
       "Step-by-step directions, which should be independent of any programming code."
      ]
     ]
    },
    {
     "h": "Problem solutions: analysis and design",
     "pts": [
      "We design an algorithm to get a solution of a given problem. <b>A problem can be solved in more than one way</b> (figure: solutions 1, 2, 3 and 4 all point to one problem).",
      "So many solution algorithms can be derived for a problem. The next step is to <b>analyze</b> those proposed solutions and <b>implement the best suitable one</b>.",
      "The study of algorithms has two branches (slide figure): <b>Algorithm → Analysis and Design</b>.",
      "<b>Analysis:</b> <b>predict the cost</b> of an algorithm in terms of resources and performance.",
      "<b>Design:</b> creating an efficient algorithm to solve a problem in an efficient way using <b>minimum time and space</b>.",
      "Analysis itself has two parts (second figure): <b>Time</b> and <b>Space</b>."
     ]
    },
    {
     "h": "Time complexity and space complexity",
     "pts": [
      "<b>Time complexity</b> is a function describing the <b>amount of time</b> required to run an algorithm <b>in terms of the size of the input</b>. Its question: what makes an algorithm \"fast\"?",
      "<b>Space complexity</b> is a function describing the <b>amount of memory</b> an algorithm takes in terms of the size of the input. Its question: how much memory is used?",
      "Older slides, the two factors that decide the efficiency: <b>time factor</b>, measured by counting the number of <b>key operations</b> such as comparisons in the sorting algorithm; <b>space factor</b>, measured by counting the <b>maximum memory space</b> required by the algorithm.",
      "Older slides, T(n): time is a numerical function T(n) = the <b>number of steps</b>, provided each step consumes constant time.",
      "Example: the addition of two n-bit integers takes n steps, so <b>T(n) = c * n</b>, where c is the time taken for the addition of two bits. T(n) grows <b>linearly</b> as the input size increases.",
      "Older slides, the space required = the sum of two components. <b>Fixed part:</b> space for data and variables that are <b>independent of the size of the problem</b>, e.g. simple variables and constants used, program size.",
      "<b>Variable part:</b> space whose size <b>depends on the size of the problem</b>, e.g. dynamic memory allocation, recursion stack space."
     ],
     "fig": [
      "al-1-adder",
      "al-1-space"
     ],
     "figAt": {
      "al-1-adder": 4,
      "al-1-space": 6
     },
     "figH": {
      "al-1-adder": "Add two n-bit integers: n steps, T(n) = c * n",
      "al-1-space": "The space: a fixed part and a part that grows with n"
     }
    },
    {
     "h": "How to write an algorithm (older slides)",
     "pts": [
      "There are <b>no well-defined standards</b> for writing algorithms. It is problem and resource dependent. Algorithms are never written to support a particular programming code.",
      "All languages share basic code constructs: <b>loops</b> (do, for, while) and <b>flow control</b> (if-else). These constructs can be used to write an algorithm.",
      "Algorithm writing is a process that is executed <b>after the problem domain is well-defined</b>.",
      "<b>Example:</b> design an algorithm to add two numbers and display the result. <b>First way</b> (tells the programmers how to code the program): START, declare three integers a, b and c, define values of a and b, add values of a and b, store output of step 4 to c, print c, STOP.",
      "<b>Second way:</b> START ADD, get values of a and b, c ← a + b, display c, STOP. <b>In design and analysis usually the second method is used</b>: the analyst can ignore the unwanted definitions and observe which operations are used and how the process is flowing.",
      "Writing step numbers is <b>optional</b>."
     ],
     "table": [
      [
       "Step",
       "First way",
       "Second way"
      ],
      [
       "1",
       "START",
       "START ADD"
      ],
      [
       "2",
       "declare three integers a, b &amp; c",
       "get values of a &amp; b"
      ],
      [
       "3",
       "define values of a &amp; b",
       "c ← a + b"
      ],
      [
       "4",
       "add values of a &amp; b",
       "display c"
      ],
      [
       "5",
       "store output of step 4 to c",
       "STOP"
      ],
      [
       "6",
       "print c",
       "-"
      ],
      [
       "7",
       "STOP",
       "-"
      ]
     ]
    },
    {
     "h": "The sorting problem: algorithm against pseudocode",
     "pts": [
      "<b>The sorting problem.</b> Input: a sequence &lt;a1, a2, ..., an&gt; of numbers.",
      "<b>Output:</b> a <b>permutation</b> &lt;a'1, a'2, ..., a'n&gt; of the same numbers such that a'1 ≤ a'2 ≤ ... ≤ a'n.",
      "<b>Example:</b> input 8 12 5 9 2, output 2 5 8 9 12.",
      "\"Permutation\" means that no number is lost, added or changed. Only the order changes.",
      "An <b>algorithm</b> is a <b>formal definition</b> with some specific characteristics that describes a process. Generally the word can describe any high level task in computer science.",
      "<b>Pseudocode</b> is an <b>informal and human readable</b> description of an algorithm, leaving many details of it. It has <b>no restriction of styles</b>, and its only objective is to describe the high level steps of the algorithm.",
      "<b>Selection sort as an algorithm.</b> Input: a list L of integers of length n. Output: a sorted list L1 containing those integers present in L.<br>Step 1: Find the minimum value in the list L.<br>Step 2: Swap it with the value in the current position.<br>Step 3: Repeat this process for all the elements until the entire list is sorted.<br>Step 4: Return the sorted list L1.<br>Step 5: Stop.",
      "<b>Selection sort as pseudocode</b> is the code above. j is the current position, i looks for a smaller element after it, and the exchange is done <b>once at the end of each round of j</b>, outside the loop of i.",
      "<b>Trace on 8 12 5 9 2:</b><br>j = 1: smallest is 2, exchange with 8 → 2 12 5 9 8<br>j = 2: smallest is 5, exchange with 12 → 2 5 12 9 8<br>j = 3: smallest is 8, exchange with 12 → 2 5 8 9 12<br>j = 4: smallest is 9, already in place → 2 5 8 9 12",
      "With n = 5 elements j stops at <b>n - 1 = 4</b>: when four elements are in place, the last one is in place too."
     ],
     "code": "for j ← 1 to n-1\n    smallest ← j\n    for i ← j + 1 to n\n        if A[ i ] < A[ smallest ]\n            smallest ← i\n    Exchange A[ j ] ↔ A[ smallest ]",
     "fig": [
      "al-1-select"
     ],
     "figAt": {
      "al-1-select": 8
     },
     "figH": {
      "al-1-select": "Selection sort, line by line"
     }
    },
    {
     "h": "Pseudocode: arrayMax and the notation",
     "pts": [
      "Pseudocode is a <b>high-level description of an algorithm</b>: more structured than English prose, less detailed than a program, the <b>preferred notation</b> for describing algorithms, and it <b>hides program design issues</b>.",
      "<b>Example: find the max element of an array</b> (code above). currentMax starts with A[0], then every element from A[1] to A[n-1] is compared with it.",
      "<b>Trace on 8 12 5 9 2:</b> currentMax = 8. i = 1: 12 is larger, currentMax = 12. i = 2, 3, 4: 5, 9 and 2 are not larger. Return <b>12</b>.",
      "<b>Control flow:</b> if ... then ... [else ...], while ... do ..., repeat ... until ..., for ... do .... <b>Indentation replaces braces</b>.",
      "<b>Method declaration:</b> Algorithm method (arg [, arg...]), then Input ... and Output .... <b>Method call:</b> var.method (arg [, arg...]). <b>Return value:</b> return expression.",
      "<b>Expressions:</b> <b>←</b> is assignment (like = in C, C++). <b>=</b> is equality testing (like == in C, C++). Superscripts such as n<sup>2</sup> and other mathematical formatting are allowed."
     ],
     "code": "Algorithm arrayMax(A, n)\n  Input array A of n integers\n  Output maximum element of A\n  currentMax ← A[0]\n  for i ← 1 to n - 1 do\n    if A[i] > currentMax then\n      currentMax ← A[i]\n  return currentMax",
     "fig": [
      "al-1-max"
     ],
     "figAt": {
      "al-1-max": 2
     },
     "figH": {
      "al-1-max": "arrayMax, line by line"
     }
    },
    {
     "h": "Algorithm types and categories",
     "pts": [
      "The slide figure shows a ring of <b>five types</b>: sorting, searching, graph, patterns and numerical algorithms.",
      "A <b>graph</b> can be used for modeling a wide variety of applications, including transportation, communication, social and economic networks, project scheduling, and games.",
      "Older slides, <b>categories of algorithms on a data structure</b>: <b>Search</b> (search an item in a data structure), <b>Sort</b> (sort items in a certain order), <b>Insert</b> (insert an item), <b>Update</b> (update an existing item), <b>Delete</b> (delete an existing item)."
     ],
     "table": [
      [
       "Type",
       "What it deals with"
      ],
      [
       "Sorting",
       "Rearrange the items of a given list in non decreasing order."
      ],
      [
       "Searching",
       "Finding a given value, called a search key, in a given set."
      ],
      [
       "Pattern (string)",
       "Strings which comprise letters, numbers and special characters; bit strings, which comprise zeros and ones; and gene sequences."
      ],
      [
       "Numerical",
       "Mathematical problems: solving equations and systems of equations, computing definite integrals, evaluating functions, and so on."
      ],
      [
       "Graph",
       "Graphs: a collection of points called vertices, some of which are connected by line segments called edges."
      ]
     ]
    },
    {
     "h": "Programming languages: why Java?",
     "pts": [
      "All algorithms can be coded using <b>any programming language</b>, such as Python, C++, Java, PHP, JavaScript, C#.",
      "The <b>most used programming language in this course is Java</b>. The labs use Java too (NetBeans, older lab).",
      "The slide asks \"Why Java???\" and leaves the answer open. A suitable answer: it is object oriented, it runs on any platform that has a JVM, it manages the memory automatically (garbage collection), and it has ready data structures in its library. ‡"
     ]
    },
    {
     "h": "Analysis of algorithms and asymptotic analysis",
     "pts": [
      "<b>Analysis of algorithms</b> is the determination of the necessary amount of <b>time, storage and/or other resources</b> to execute them.",
      "Analyzing algorithms is called <b>asymptotic analysis</b>. It evaluates the performance of an algorithm.",
      "Older slides, full definition: asymptotic analysis refers to defining the <b>mathematical foundation/framing of its run-time performance</b>. With it we can conclude the best case, average case and worst case of an algorithm.",
      "It is <b>input bound</b>: if there is no input to the algorithm, it is concluded to work in a <b>constant time</b>. Other than the input, all other factors are considered constant.",
      "Its three cases in one line each: <b>best case</b> = minimum time required for program execution, <b>average case</b> = average time, <b>worst case</b> = maximum time.",
      "It refers to computing the running time of any operation in <b>mathematical units of computation</b>.",
      "Why not in seconds? The execution time depends on the instruction set, processor speed, disk I/O speed, etc. Hence we estimate the efficiency <b>asymptotically</b>.",
      "Older slides, efficiency is analyzed at two stages. <b>A priori analysis</b> (before implementation): a <b>theoretical</b> analysis. It assumes that all other factors, for example processor speed, are constant and have no effect on the implementation.",
      "<b>A posterior analysis</b> (after implementation): an <b>empirical</b> analysis. The algorithm is implemented in a programming language and executed on the target computer machine, and actual statistics like running time and space required are collected."
     ],
     "table": [
      [
       "",
       "A priori",
       "A posterior"
      ],
      [
       "When",
       "before implementation",
       "after implementation"
      ],
      [
       "Kind",
       "theoretical",
       "empirical (measured)"
      ],
      [
       "Machine",
       "ignored, taken as constant",
       "a real target machine"
      ],
      [
       "Result",
       "a function of n",
       "actual time and space"
      ]
     ]
    },
    {
     "h": "Best, worst and average case on linear search",
     "pts": [
      "Time complexity quantifies the amount of time taken by an algorithm. We have three cases: <b>worst case, average case, best case</b>.",
      "<b>Problem:</b> use a linear search for a key in the array A = 10 5 20 15 30 25. (The slide says n = 5, but the drawn array has 6 numbers, so n = 6. ‡)",
      "<b>Best case:</b> the key is at the <b>first index</b> (key = 10): 1 comparison. Best case time → <b>Ω(1)</b>.",
      "<b>Worst case:</b> the key is at the <b>last index</b> (key = 25): n comparisons, here 6. Worst case time → <b>O(n)</b>. A key that is <b>not present</b> also needs n comparisons.",
      "<b>Average case:</b> add the time of all possible cases and divide by the number of cases: (1 + 2 + ... + n)/n = (n(n+1)/2)/n = <b>(n + 1)/2</b>, which is Θ(n).",
      "For the slide array: (1 + 2 + 3 + 4 + 5 + 6)/6 = 21/6 = <b>3.5 comparisons</b> = (6 + 1)/2.",
      "The slide prints the average as Θ(n+1/2). The brackets are missing: it means <b>(n+1)/2</b>. ‡"
     ],
     "formula": [
      "Best    : 1 comparison         -> Ω(1)",
      "Worst   : n comparisons        -> O(n)",
      "Average : (1+2+...+n)/n",
      "        = (n(n+1)/2)/n",
      "        = (n+1)/2              -> Θ(n)"
     ],
     "fig": [
      "al-1-cases"
     ],
     "figAt": {
      "al-1-cases": 5
     },
     "figH": {
      "al-1-cases": "Pick a key: best, worst or in between?"
     }
    },
    {
     "h": "Characteristics of the three cases",
     "pts": [
      "<b>Worst case analysis:</b> we calculate the <b>upper bound</b> on the running time. It is the case that causes the <b>maximum number of operations</b> to be executed. For linear search it happens when the element to be searched is <b>not present</b> in the array.",
      "The slide gives \"search for number 25\" as the missing element, but 25 is the last element of its array. Both situations cost n comparisons, so the worst case is O(n) either way. ‡",
      "<b>Average case analysis:</b> we take <b>all possible inputs</b> and calculate the computing time for all of the inputs (then divide by their number).",
      "<b>Best case analysis:</b> we calculate the <b>lower bound</b> on the running time. It is the case that causes the <b>minimum number of operations</b>. For linear search it occurs when x is at the <b>first location</b>, so the time is O(1), and it is also Θ(1).",
      "<b>Average against worst:</b> the average case is <b>harder to analyze</b> because you need to know the <b>probability distribution of the input</b>. In certain apps (air traffic control, weapon systems, etc.) knowing the <b>worst case time is important</b>.",
      "<b>Figure:</b> running time of seven input instances A to G. The worst-case line is at the highest bars (A and D, 5 ms), the best-case line is at the lowest bar (E, about 2.5 ms), and the average case is somewhere between the two lines.",
      "<b>Summary of the slides:</b> most of the times we do <b>worst case</b> analysis. The <b>average case</b> is not easy to do in most practical cases and it is <b>rarely done</b>. The <b>best case</b> analysis is <b>bogus</b>: guaranteeing a lower bound on an algorithm does not provide any information."
     ],
     "table": [
      [
       "Case",
       "Bound",
       "Operations",
       "Linear search"
      ],
      [
       "Worst",
       "upper bound",
       "maximum number",
       "not present, or last: n comparisons"
      ],
      [
       "Average",
       "all inputs",
       "total / number of cases",
       "(n+1)/2 comparisons"
      ],
      [
       "Best",
       "lower bound",
       "minimum number",
       "first location: 1 comparison"
      ]
     ],
     "fig": [
      "al-1-instances"
     ],
     "figAt": {
      "al-1-instances": 5
     },
     "figH": {
      "al-1-instances": "Seven inputs: move the average"
     }
    },
    {
     "h": "Asymptotic notations: O, Ω, Θ",
     "pts": [
      "<b>1) Big O notation:</b> the asymptotic notation for the <b>worst case</b>, the <b>upper bound</b>.",
      "<b>2) Ω notation (omega):</b> the asymptotic notation for the <b>best case</b>, the <b>lower bound</b>.",
      "<b>3) Θ notation (theta):</b> the asymptotic notation for the <b>worst case and the best case</b>, the lower bound <b>and</b> the upper bound.",
      "Older slides, figure of Θ: the curve f(n) runs between two dashed curves of g(n), one below it and one above it, starting from a point k on the n axis. Below = lower bound, above = upper bound, and only values of n after k matter.",
      "Older slides: O(n) is the <b>formal way to express the upper bound</b> of an algorithm's running time. It measures the worst case time complexity, or the <b>longest amount of time</b> an algorithm can possibly take to complete.",
      "Example, linear search: best case Ω(1), worst case O(n). An algorithm whose best and worst cases have the same order can be given one Θ. For example, arrayMax always makes n - 1 comparisons, so it is Θ(n).",
      "Strictly, O, Ω and Θ are bounds on a function and can be written for any case: that is why the slides can also say that the best case of linear search is O(1) and Θ(1). In the exam, pair them as the slides do. ‡",
      "The table above gives the common orders of the older slides, from slow growth to fast growth. The next lecture shows how to find them by counting steps."
     ],
     "table": [
      [
       "Name",
       "Order"
      ],
      [
       "constant",
       "O(1)"
      ],
      [
       "logarithmic",
       "O(log n)"
      ],
      [
       "linear",
       "O(n)"
      ],
      [
       "n log n",
       "O(n log n)"
      ],
      [
       "quadratic",
       "O(n<sup>2</sup>)"
      ],
      [
       "cubic",
       "O(n<sup>3</sup>)"
      ],
      [
       "polynomial",
       "n<sup>O(1)</sup>"
      ],
      [
       "exponential",
       "2<sup>O(n)</sup>"
      ]
     ],
     "fig": [
      "al-1-bounds",
      "al-1-growth"
     ],
     "figAt": {
      "al-1-bounds": 3,
      "al-1-growth": 7
     },
     "figH": {
      "al-1-bounds": "O, Ω and Θ on a graph: choose c and find n0",
      "al-1-growth": "The growth race of the common orders"
     }
    }
   ],
   "cards": [
    [
     "Algorithm (definition)",
     "A procedure consisting of a sequence of primitive steps to do a certain task. Older slides: a step-by-step procedure which defines a set of instructions to be executed in a certain order to get the desired output."
    ],
    [
     "Correct algorithm",
     "For every possible input X it outputs Y with the correct properties (f : X → Y)."
    ],
    [
     "Efficient algorithm",
     "Uses as few as possible of the two resources: time and space."
    ],
    [
     "Six characteristics of an algorithm",
     "Unambiguous, Input, Output, Finiteness, Feasibility, Independent."
    ],
    [
     "How many inputs and outputs must an algorithm have?",
     "0 or more inputs, 1 or more outputs."
    ],
    [
     "Analysis vs design",
     "Analysis: predict the cost of an algorithm in terms of resources and performance. Design: create an efficient algorithm that uses minimum time and space."
    ],
    [
     "Time complexity",
     "A function describing the amount of time required to run an algorithm in terms of the size of the input."
    ],
    [
     "Space complexity",
     "A function describing the amount of memory an algorithm takes in terms of the size of the input."
    ],
    [
     "Two parts of the space of an algorithm (older slides)",
     "Fixed part: independent of the problem size (simple variables, constants, program size). Variable part: depends on the size (dynamic memory allocation, recursion stack)."
    ],
    [
     "Pseudocode",
     "An informal, human readable, high-level description of an algorithm. No restriction of styles. More structured than English prose, less detailed than a program."
    ],
    [
     "In pseudocode: ← and =",
     "← is assignment (like = in C++). = is equality testing (like == in C++)."
    ],
    [
     "Five algorithm types",
     "Sorting, searching, graph, patterns (string), numerical."
    ],
    [
     "Five categories of algorithms (older slides)",
     "Search, sort, insert, update, delete (on a data structure)."
    ],
    [
     "A priori vs a posterior analysis",
     "A priori: theoretical, before implementation, other factors constant. A posterior: empirical, after implementation, real running time and space are collected."
    ],
    [
     "Asymptotic analysis is input bound. Meaning?",
     "If there is no input, the algorithm is concluded to work in a constant time. Other than the input, all other factors are considered constant."
    ],
    [
     "Worst case",
     "The maximum number of operations, the upper bound, written with O. Linear search: key last or not present, O(n)."
    ],
    [
     "Best case",
     "The minimum number of operations, the lower bound, written with Ω. Linear search: key at the first location, Ω(1)."
    ],
    [
     "Average case of linear search",
     "(1 + 2 + ... + n)/n = (n + 1)/2 comparisons, which is Θ(n)."
    ],
    [
     "Why is the average case hard to analyze?",
     "You need to know the probability distribution of the input."
    ],
    [
     "O, Ω, Θ",
     "O: worst case, upper bound. Ω: best case, lower bound. Θ: worst case and best case, both bounds."
    ]
   ],
   "qa": [
    [
     "Why Java?",
     "All algorithms can be coded using any programming language (Python, C++, Java, PHP, JavaScript, C#), and Java is the most used one in this course. The slide leaves the reason open. A suitable answer: Java is object oriented, runs on any platform that has a JVM, frees unused memory automatically (garbage collection) and has ready data structures in its library. ‡",
     "Lecture example"
    ],
    [
     "Assume we have the array A = 10 5 20 15 30 25 and we want to use a linear search to search for a key. Find the best, worst and average case times.",
     "Best case: the key is at the first index (key = 10), 1 comparison, Ω(1). Worst case: the key is at the last index (key = 25) or is not present, n = 6 comparisons, O(n). Average case: (1+2+...+n)/n = (n(n+1)/2)/n = (n+1)/2, here 21/6 = 3.5 comparisons, Θ(n). The slide writes n = 5 but the array has 6 numbers. ‡",
     "Lecture example"
    ],
    [
     "Design an algorithm to add two numbers and display the result. Write it in the two ways, and say which one is used in design and analysis.",
     "First way: Step 1 START. Step 2 declare three integers a, b & c. Step 3 define values of a & b. Step 4 add values of a & b. Step 5 store output of step 4 to c. Step 6 print c. Step 7 STOP. Second way: Step 1 START ADD. Step 2 get values of a & b. Step 3 c ← a + b. Step 4 display c. Step 5 STOP. The second way is usually used in design and analysis, because the analyst can ignore unwanted definitions and observe the operations used and how the process flows.",
     "Lecture example (older slides)"
    ],
    [
     "State and explain the characteristics of an algorithm.",
     "(1) Unambiguous: each step and its inputs/outputs are clear and lead to only one meaning. (2) Input: 0 or more well-defined inputs. (3) Output: 1 or more well-defined outputs that match the desired output. (4) Finiteness: it terminates after a finite number of steps. (5) Feasibility: it is feasible with the available resources. (6) Independent: step-by-step directions which are independent of any programming code."
    ],
    [
     "Compare an algorithm with pseudocode.",
     "An algorithm is a formal definition with some specific characteristics that describes a process. Pseudocode is an informal and human readable description of an algorithm that leaves many details of it. Writing pseudocode has no restriction of styles, and its only objective is to describe the high level steps. It is more structured than English prose and less detailed than a program."
    ],
    [
     "Write the pseudocode of selection sort and trace it on 8 12 5 9 2.",
     "for j ← 1 to n-1: smallest ← j; for i ← j+1 to n: if A[i] < A[smallest] then smallest ← i; after the inner loop, exchange A[j] ↔ A[smallest]. Trace: j = 1 gives 2 12 5 9 8. j = 2 gives 2 5 12 9 8. j = 3 gives 2 5 8 9 12. j = 4 gives 2 5 8 9 12, no change."
    ],
    [
     "Compare worst case, average case and best case analysis. Which one do we usually do, and why?",
     "Worst case: the upper bound, the case with the maximum number of operations. Average case: take all possible inputs, calculate the computing time for all of them and divide by their number. Best case: the lower bound, the case with the minimum number of operations. Most of the times we do worst case analysis, because it guarantees that the algorithm never takes longer, which is important in apps such as air traffic control and weapon systems. The average case is rarely done because it needs the probability distribution of the input. The best case is bogus: a lower bound does not provide any information."
    ],
    [
     "Explain the difference between a priori analysis and a posterior analysis.",
     "A priori analysis is a theoretical analysis done before implementation. Efficiency is measured by assuming that all other factors, for example processor speed, are constant and have no effect. A posterior analysis is an empirical analysis done after implementation. The algorithm is written in a programming language and executed on the target machine, and actual statistics like running time and space required are collected."
    ]
   ],
   "quiz": [
    {
     "q": "In the lecture array A = 10 5 20 15 30 25, linear search looks for key = 10. Which case is this, and what is its time?",
     "o": [
      [
       "Worst case, O(n)",
       "The worst case needs the key at the last index (25) or a key that is not present. The key 10 is found at once."
      ],
      [
       "Best case, Ω(1)",
       "Correct. 10 is at the first index, so only one comparison is made, whatever the length of the array."
      ],
      [
       "Average case, Θ(n)",
       "The average is taken over all possible positions of the key. Here one specific key at one specific place is given."
      ],
      [
       "Best case, Ω(n)",
       "The name of the case is right, but one comparison does not depend on n, so the time is constant and not n."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "For the same linear search in 6 elements (every position equally likely, key present), what is the average number of comparisons?",
     "o": [
      [
       "3",
       "This is 6/2. The formula is (n + 1)/2, because the sum 1 + 2 + ... + n is n(n + 1)/2."
      ],
      [
       "6",
       "Six comparisons is the worst case, when the key is the last element of the array."
      ],
      [
       "3.5",
       "Correct. (1 + 2 + 3 + 4 + 5 + 6)/6 = 21/6 = 3.5, which is (n + 1)/2."
      ],
      [
       "6.5",
       "This reads the slide text n+1/2 without brackets: 6 + 0.5. An average cannot be larger than the worst case, 6."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "An algorithm should have:",
     "o": [
      [
       "1 or more inputs and 0 or more outputs",
       "The two numbers are exchanged. An algorithm with no output would give no result at all."
      ],
      [
       "exactly 1 input and exactly 1 output",
       "The slides do not fix the number. Adding two numbers, for example, takes two inputs."
      ],
      [
       "1 or more inputs and 1 or more outputs",
       "The output part is right, but an algorithm may run with no input, e.g. print the first 10 primes."
      ],
      [
       "0 or more inputs and 1 or more outputs",
       "Correct. Input: 0 or more well-defined inputs. Output: 1 or more well-defined outputs that match the desired output."
      ]
     ],
     "a": 3
    },
    {
     "q": "A program keeps printing numbers in an endless loop. Which characteristic of an algorithm does it break?",
     "o": [
      [
       "Finiteness",
       "Correct. Algorithms must terminate after a finite number of steps, and an endless loop never terminates."
      ],
      [
       "Unambiguous",
       "This one is about steps that have more than one meaning. \"Print the next number\" can be perfectly clear."
      ],
      [
       "Independent",
       "Independent means that the steps do not rely on a programming language. The loop could be endless in any language."
      ],
      [
       "Input",
       "An algorithm is allowed to have zero inputs, so a missing input would not be a broken rule."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which statement describes the <b>design</b> of algorithms, not their analysis?",
     "o": [
      [
       "Predicting the cost in terms of resources and performance",
       "This is the slide definition of analysis: it studies the cost of an algorithm that already exists."
      ],
      [
       "Creating an efficient algorithm to solve a problem",
       "Correct. Design creates an algorithm that solves the problem using minimum time and space."
      ],
      [
       "Determining the time and storage needed to execute",
       "Determining the necessary time, storage and other resources is the definition of the analysis of algorithms."
      ],
      [
       "Comparing two algorithms for the same problem",
       "The first slide says that such a comparison of efficiencies is done using algorithm analysis."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which sentence about pseudocode is true?",
     "o": [
      [
       "It is a formal definition with fixed characteristics",
       "This describes the word algorithm in the comparison slide. Pseudocode is informal."
      ],
      [
       "It is more detailed than the program",
       "The opposite: it is less detailed than a program and it hides program design issues."
      ],
      [
       "Writing it has no restriction of styles",
       "Correct. Its only objective is to describe the high level steps of the algorithm to a human reader."
      ],
      [
       "It must follow the syntax of Java",
       "Java is the language used for the programs. Pseudocode is not tied to any language and no compiler reads it."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the pseudocode of the lecture, what does <code>x = 5</code> inside an if mean, and which symbol stores a value?",
     "o": [
      [
       "It tests equality; ← stores a value",
       "Correct. In pseudocode = is equality testing (like == in C, C++), and ← is the assignment."
      ],
      [
       "It stores 5 in x; == tests equality",
       "These are the meanings in C and C++, not in the pseudocode notation of the slide."
      ],
      [
       "It stores 5 in x; ← tests equality",
       "Both meanings are reversed: the arrow moves a value into a variable, it does not compare."
      ],
      [
       "It tests equality; := stores a value",
       "The first part is right, but := belongs to other languages such as Pascal. The slide uses the arrow."
      ]
     ],
     "a": 0
    },
    {
     "q": "Selection sort runs on 7 3 9 1. What is the list after the first round (j = 1)?",
     "o": [
      [
       "3 7 9 1",
       "This is one swap of neighbours as in bubble sort. Selection sort first finds the minimum of the whole list."
      ],
      [
       "1 7 3 9",
       "This takes 1 out and shifts the others. Selection sort exchanges two elements only."
      ],
      [
       "7 3 1 9",
       "Here 9 went to the end, as if we looked for the maximum. The slide pseudocode looks for the smallest."
      ],
      [
       "1 3 9 7",
       "Correct. The smallest is 1, and it is exchanged with the value in the current position, 7."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which type of algorithm deals with gene sequences and bit strings?",
     "o": [
      [
       "Numerical algorithms",
       "These solve equations and systems of equations, compute definite integrals and evaluate functions."
      ],
      [
       "Pattern algorithms",
       "Correct. Pattern (string) algorithms deal with letters, numbers, special characters, bit strings and gene sequences."
      ],
      [
       "Searching algorithms",
       "These find a given value, called a search key, in a given set. They are not defined by the text they read."
      ],
      [
       "Graph algorithms",
       "These deal with vertices connected by edges, for example transportation networks and project scheduling."
      ]
     ],
     "a": 1
    },
    {
     "q": "A posterior analysis (older slides) is:",
     "o": [
      [
       "theoretical, and done before implementation",
       "This is a priori analysis, which treats processor speed and the other factors as constant."
      ],
      [
       "theoretical, and done after implementation",
       "After the implementation we have a running program, so the work is measuring and not theory."
      ],
      [
       "empirical, and done after implementation",
       "Correct. The program is executed on the target machine and the actual running time and space are collected."
      ],
      [
       "empirical, and done before implementation",
       "Empirical means measured, and nothing can be measured before the algorithm is implemented and executed."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which of these belongs to the <b>variable part</b> of the space complexity (older slides)?",
     "o": [
      [
       "The recursion stack space",
       "Correct. Its size depends on the size of the problem, like dynamic memory allocation."
      ],
      [
       "The program size",
       "The code of the program has the same size for a small and a large input, so it is in the fixed part."
      ],
      [
       "The constants used",
       "Constants do not grow with the input. The slide lists them in the fixed part."
      ],
      [
       "A simple counter variable",
       "One simple variable takes the same memory for any n, so it is in the fixed part."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which notation gives the lower bound <b>and</b> the upper bound together?",
     "o": [
      [
       "O notation",
       "Big O is the upper bound only. In the slides it goes with the worst case."
      ],
      [
       "Ω notation",
       "Omega is the lower bound only. In the slides it goes with the best case."
      ],
      [
       "T(n) notation",
       "T(n) is the step count function itself. It is not an asymptotic bound."
      ],
      [
       "Θ notation",
       "Correct. Theta is the asymptotic notation for the worst case and the best case, both bounds."
      ]
     ],
     "a": 3
    },
    {
     "q": "Most of the time we do average case analysis to analyze algorithms.",
     "o": [
      [
       "True",
       "The average case needs the probability distribution of the input, so the slides say it is rarely done."
      ],
      [
       "False",
       "Correct. Most of the times we do worst case analysis. The average case is not easy in most practical cases."
      ]
     ],
     "a": 1
    },
    {
     "q": "In asymptotic analysis, an algorithm that has no input is concluded to work in a constant time.",
     "o": [
      [
       "True",
       "Correct. Asymptotic analysis is input bound: other than the input, all other factors are considered constant."
      ],
      [
       "False",
       "Time is a function of the input size. With no input there is nothing that can make the time grow."
      ]
     ],
     "a": 0
    },
    {
     "q": "An algorithm gives the right output for 999 of 1000 possible inputs. By the definition of the slides it is:",
     "o": [
      [
       "correct, because most outputs are right",
       "The definition does not accept a majority: it says for every possible input X."
      ],
      [
       "efficient, because it rarely fails",
       "Efficient is about using few resources (time and space). It says nothing about right outputs."
      ],
      [
       "not correct",
       "Correct. An algorithm is correct if and only if for every possible input X it outputs Y with the correct properties."
      ],
      [
       "99.9% correct, which is accepted for large inputs",
       "Correctness in the slides is a yes or no property, and the size of the input does not change it."
      ]
     ],
     "a": 2
    },
    {
     "q": "What does time complexity measure in an algorithm?",
     "o": [
      [
       "Number of operations executed",
       "Correct. Time is measured by counting the operations (steps) the algorithm executes as a function of the input size (L1, Time Complexity; L2, frequency count method)."
      ],
      [
       "Amount of memory used",
       "This is space complexity: the amount of memory an algorithm takes."
      ],
      [
       "Number of lines of code",
       "A short program can run a very long loop. We count how many times lines execute, not how many are written."
      ],
      [
       "Input size",
       "The input size n is what the function depends on. It is not the thing being measured."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "What is the purpose of asymptotic notation in algorithm analysis?",
     "o": [
      [
       "To precisely measure the exact number of operations in an algorithm",
       "The exact number is the step count f(n), for example 2n + 3. The notation throws away its details and leaves O(n)."
      ],
      [
       "To provide a rough estimate of algorithmic performance",
       "Tempting, but it is not a guess: O(n^2) is a proved bound. Its purpose is comparing growth rates."
      ],
      [
       "To compare algorithms based on their exact execution times",
       "Exact times depend on the processor and the language. The notation is used to be free of them."
      ],
      [
       "To simplify the comparison of algorithms based on their growth rates",
       "Correct. Asymptotic notation drops constants and lower-order terms and keeps only the order of growth, so algorithms are compared by growth rates (L2, Big-Oh Rules and Growth Orders)."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "What is the best case for linear search",
     "o": [
      [
       "Upper-bound",
       "The upper bound belongs to the worst case: the item is last or not in the list, O(n)."
      ],
      [
       "Lower-bound",
       "Correct. In the best case analysis we calculate the lower bound on the running time of an algorithm. For linear search it happens when the item is at the first location, one comparison (L1, Characteristics of Best Case)."
      ],
      [
       "Adversary",
       "An adversary argument is a way to prove that a problem needs at least some amount of work. It is not a case of linear search."
      ],
      [
       "Problem reduction",
       "Problem reduction means turning one problem into another one that we can solve. It is not a running time case."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "____ is the maximum amount of time an algorithm takes to execute a specific set of inputs.",
     "o": [
      [
       "Running time",
       "Running time is the general word for the time taken. It does not say maximum."
      ],
      [
       "Average case time complexity.",
       "The average case takes all possible inputs and computes the average of their times."
      ],
      [
       "Worst case time complexity.",
       "Correct. Worst case: the maximum time required for program execution, the case that causes the maximum number of operations (L1, Characteristics of Worst Case)."
      ],
      [
       "Best case time complexity",
       "The best case is the opposite: the minimum number of operations."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 CS205"
    },
    {
     "q": "What describes a set of well-defined instructions used to accomplish a particular software function?",
     "o": [
      [
       "Algorithm",
       "Correct. An algorithm is a step-by-step procedure which defines a set of instructions to be executed in a certain order to get the desired output (L1, definition)."
      ],
      [
       "Protocol",
       "A protocol is a set of rules for communication between devices or programs, such as HTTP."
      ],
      [
       "Interface",
       "An interface is the point where a user or a program deals with another one. It shows what can be called, not the steps."
      ],
      [
       "Framework",
       "A framework is ready code and structure on which programs are built. It is not one procedure."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 CS205"
    }
   ]
  },
  {
   "n": 2,
   "title": "Big O: Counting Steps and Growth Orders",
   "notes": [
    {
     "h": "Big-Oh rules",
     "pts": [
      "If f(n) is a <b>polynomial of degree d</b>, then f(n) is <b>O(n<sup>d</sup>)</b>. So: (1) <b>drop lower-order terms</b>, (2) <b>drop constant factors</b>.",
      "Example: f(n) = 2n<sup>3</sup> + 3n<sup>2</sup> + 2n + 1. Drop 3n<sup>2</sup>, 2n and 1, then drop the factor 2: <b>O(n<sup>3</sup>)</b>.",
      "<b>Use the smallest possible class of functions:</b> say \"2n is O(n)\" instead of \"2n is O(n<sup>2</sup>)\".",
      "<b>Use the simplest expression of the class:</b> say \"3n + 5 is O(n)\" instead of \"3n + 5 is O(3n)\".",
      "Then we use the <b>frequency count method</b> to compute Big O: write beside each line how many times it is executed, add the lines to get f(n), then apply the rules. The labs call the total <b>step execution (S.E)</b>."
     ]
    },
    {
     "h": "Examples 1 and 2: O(1) and the sum of an array",
     "pts": [
      "<b>1) O(1):</b> a function (or set of statements) is O(1) if it does <b>not contain a loop, recursion, or a call to any other non-constant time function</b>. Example: swap(), whose body is <code>return s2, s1</code>.",
      "<b>2) O(n):</b> a loop is O(n) if the loop variable is <b>incremented or decremented by a constant amount</b>. Algorithm sum(A, N):<pre>s = 0;                1\nfor(i=0; i&lt;n; i=i+1)  n+1\n   s = s + A[i];      n\nreturn s;             1</pre>",
      "<b>Why n + 1 for the loop line?</b> The condition is tested n times with the answer true and one last time with the answer false. The body runs only when it is true: n times.",
      "<b>Time:</b> f(n) = 1 + (n + 1) + n + 1 = <b>2n + 3 = O(n)</b>.",
      "<b>Space:</b> A = n, and N, s, i = 1 each, so S(n) = <b>n + 3 = O(n)</b>. Count the size of every array and 1 for every simple variable."
     ],
     "code": "def swap(s1, s2):\n    return s2, s1",
     "fig": [
      "al-2-counter"
     ],
     "figAt": {
      "al-2-counter": 2
     },
     "figH": {
      "al-2-counter": "Run the loop and count every line"
     }
    },
    {
     "h": "Examples 3 and 4: add and multiply two matrices",
     "pts": [
      "<b>3) Add two arrays, O(n<sup>2</sup>).</b><pre>for(i=0; i&lt;n; i=i+1)       n+1\n  for(j=0; j&lt;n; j=j+1)     n(n+1)\n    C[i,j]=A[i,j]+B[i,j];  n*n</pre>",
      "<b>Time:</b> f(n) = (n + 1) + (n<sup>2</sup> + n) + n<sup>2</sup> = <b>2n<sup>2</sup> + 2n + 1 = O(n<sup>2</sup>)</b>. <b>Space:</b> A, B, C = n<sup>2</sup> each, and n, i, j = 1 each: S(n) = <b>3n<sup>2</sup> + 3 = O(n<sup>2</sup>)</b>.",
      "A line inside a loop is multiplied by the number of rounds of the loop. The line <code>for j</code> costs n + 1, and it is started n times, so it costs n(n + 1).",
      "<b>4) Multiply two arrays, O(n<sup>3</sup>)</b> (asked in Exam 2025/26 with the same code).<pre>for(i=0;i&lt;n;i=i+1)               n+1\n for(j=0;j&lt;n;j=j+1)              n(n+1)\n  C[i,j]=0;                      n*n\n  for(k=0;k&lt;n;k=k+1)            n*n(n+1)\n   C[i,j]=C[i,j]+A[i,k]*B[k,j];  n*n*n</pre>",
      "<b>Time:</b> f(n) = (n + 1) + (n<sup>2</sup> + n) + n<sup>2</sup> + (n<sup>3</sup> + n<sup>2</sup>) + n<sup>3</sup> = <b>2n<sup>3</sup> + 3n<sup>2</sup> + 2n + 1 = O(n<sup>3</sup>)</b>.",
      "<b>Space:</b> A, B, C = n<sup>2</sup> each, and n, i, j, k = 1 each: S(n) = <b>3n<sup>2</sup> + 4 = O(n<sup>2</sup>)</b>. The time is cubic but the space is only quadratic."
     ],
     "fig": [
      "al-2-nest"
     ],
     "figAt": {
      "al-2-nest": 4
     },
     "figH": {
      "al-2-nest": "Two and three loops: what each line costs"
     }
    },
    {
     "h": "Examples 5 and 10: O(√n)",
     "pts": [
      "<b>5)</b> The loop stops when the <b>sum</b> C passes n, not when i passes n.<pre>C=0;\nfor( i=1; C&lt;=n; i=i+1)\n   C = C + i;</pre>",
      "<b>Trace:</b> i = 1: C = 1. i = 2: C = 3. i = 3: C = 6. i = 4: C = 10. After k rounds C = 1 + 2 + ... + k = <b>k(k + 1)/2</b>.",
      "It stops when C &gt; n: k(k + 1)/2 &gt; n, so k<sup>2</sup> &gt; n (constants dropped), k &gt; √n. Therefore <b>O(√n)</b>. Check: for n = 100 the loop makes 14 rounds, and √200 = 14.1.",
      "<b>10)</b> The same idea with while.<pre>i=1; k=1;\nwhile( k&lt;n )\n{ Stat; k=k+i; i=i+1; }</pre>",
      "<b>Trace (i, k):</b> (1, 1), (2, 2), (3, 4), (4, 7), (5, 11). When i reaches K, k = 1 + 1 + 2 + ... + (K - 1), about K<sup>2</sup>/2. It stops when K<sup>2</sup>/2 ≥ n, so K is about √n: <b>O(√n)</b>."
     ],
     "fig": [
      "al-2-sqrt"
     ],
     "figAt": {
      "al-2-sqrt": 2
     },
     "figH": {
      "al-2-sqrt": "The sum that passes n in about √n rounds"
     }
    },
    {
     "h": "Examples 6, 7 and 9: O(log n) and O(log log n)",
     "pts": [
      "<b>6) O(log<sub>2</sub> n):</b> the counter is <b>multiplied or divided by 2</b>.<pre>for( i=1; i&lt;n; i=i*2)\n   Stmt;</pre>",
      "i = 1, 2, 4, 8, ... = 2<sup>0</sup>, 2<sup>1</sup>, 2<sup>2</sup>, 2<sup>3</sup>, ..., 2<sup>k</sup>. It stops when i ≥ n: 2<sup>k</sup> = n, so <b>k = log<sub>2</sub> n</b>. Example: n = 16 gives i = 1, 2, 4, 8: 4 rounds = log<sub>2</sub> 16.",
      "If the counter is multiplied by c, the rounds are log<sub>c</sub> n. Logs of different bases differ only by a constant factor, so we write O(log n).",
      "<b>9)</b> The same with while and an end value b: a = 2<sup>k</sup> reaches b when k = log<sub>2</sub> b, so <b>O(log<sub>2</sub> b)</b>.<pre>a=1;\nwhile( a&lt;b )\n{ Stat; a=a*2; }</pre>",
      "<b>7) A loop whose limit is itself a log.</b><pre>p=0;\nfor( i=1; i&lt;n; i=i*2)\n   p=p+1;        // p = log n\nfor( j=1; j&lt;p; j=j*2)\n   Stat;         // log p</pre>The first loop runs log<sub>2</sub> n times and leaves p = log<sub>2</sub> n. The second loop runs log<sub>2</sub> p = <b>log<sub>2</sub> log<sub>2</sub> n</b> times.",
      "f(n) = log<sub>2</sub> n + log<sub>2</sub> log<sub>2</sub> n. The slide concludes O(log log n), but the first loop is larger, so the whole code is <b>O(log n)</b>. Only the second loop alone is O(log log n). ‡ <b>In the exam:</b> write the sum f(n) = log<sub>2</sub> n + log<sub>2</sub> log<sub>2</sub> n first. For this exact code the slide answer is O(log log n), so choose it in an MCQ on this code. In a written answer add one line: the first loop alone is O(log n). For any other code keep the largest term."
     ],
     "fig": [
      "al-2-race"
     ],
     "figAt": {
      "al-2-race": 3
     },
     "figH": {
      "al-2-race": "Race of the counters: add, multiply, divide, square"
     }
    },
    {
     "h": "Examples 8, 11 and 12: O(n log n), repeated subtraction, if",
     "pts": [
      "<b>8) O(n log<sub>2</sub> n):</b> a log loop inside a linear loop.<pre>for(i=0; i&lt;n; i=i+1)    n+1\n  for(j=1; j&lt;n; j=j*2)  n log n\n     Stat;              n log n</pre>f(n) = n + 1 + 2n log<sub>2</sub> n = <b>O(n log n)</b>. The slide prints the inner condition as i&lt;n, but j&lt;n is meant. ‡",
      "<b>11) O(n):</b> repeated subtraction.<pre>m=16; n=2;\nwhile( m != n )\n  if( m&gt;n ) m=m-n;\n  else      n=n-m;</pre>m = 16, 14, 12, 10, 8, 6, 4, 2 while n stays 2.",
      "The slide counts the 8 values of m: 8 = 16/2. Let m = n, then f(n) = n/2, so <b>O(n)</b>. (The body itself runs 7 times, the eighth value 2 ends the loop. The order is the same.)",
      "<b>12) if with two different branches.</b><pre>if( n&gt;5 )\n   printf(\"%d\", n);\nelse\n   for(i=0; i&lt;n; i=i+1)\n      printf(\"%d\", i);</pre>The first branch costs 1, the second costs n. Slide answer: <b>best case Ω(1), worst case O(n)</b>.",
      "<b>Rule:</b> with an if, the best case takes the cheap branch and the worst case takes the expensive branch. In this exact code the loop runs only when n ≤ 5, so it never makes more than 5 rounds. The slide uses it to show the rule. ‡"
     ]
    },
    {
     "h": "Example 13: selection sort",
     "pts": [
      "The slide count:<pre>for(j=1; j&lt;=n-1; j=j+1)      n\n  smallest=j;                n-1\n  for(i=j+1; i&lt;=n; i=i+1)    (n-1)(n-2)\n    if A[i]&lt;A[smallest]      (n-1)(n-3)\n      smallest=i;            1\n  Exchange A[j],A[smallest]  n-1</pre>",
      "Sum: n + (n - 1) + (n<sup>2</sup> - 3n + 2) + (n<sup>2</sup> - 4n + 3) + 1 + (n - 1) = <b>2n<sup>2</sup> - 4n + 4 = O(n<sup>2</sup>)</b>. Write this if you are asked for the slide analysis.",
      "The exact count is smaller, since the inner loop gets shorter in every round: the comparisons are (n - 1) + (n - 2) + ... + 1 = <b>n(n - 1)/2</b>. For n = 5 that is 10. The order is O(n<sup>2</sup>) in both counts. ‡",
      "The slide prints \"Exchange A[i] ↔ A[smallest]\". It must be <b>A[j]</b>, the current position, as in the pseudocode of the first lecture, and it is done after the inner loop. ‡",
      "The number of comparisons does not depend on the order of the data, so selection sort is O(n<sup>2</sup>) in the best case too."
     ]
    },
    {
     "h": "Lab method: step execution (S.E)",
     "pts": [
      "The labs say: Big O describes the complexity of your code using algebraic terms, and it is a methodology to calculate the <b>step execution</b> of any algorithm. The table above says what each line costs (× = not counted).",
      "<b>Loop line:</b> for i&lt;n it costs <b>End - Start + 1</b> (the + 1 is the test that breaks the condition). For i&lt;=n it costs <b>End - Start + 1 + 1</b> (one more for the equal). The <b>body costs one less</b> than the loop line.",
      "<b>Simple code:</b> <code>total = n * (n+1) / 2; return total;</code> gives S.E = 1 + 1 = O(2) = <b>O(1)</b>. If C is a constant number, then O(C) = O(1), so O(50) = O(1000) = O(1).",
      "<b>Loop i&lt;n from 1:</b> total = 0 (1), loop (n), total = total + i (n - 1), return (1): S.E = <b>2n + 1 = O(n)</b>. The older lab starts from i = 0: the loop costs n + 1 and the body n, so 2n + 3.",
      "<b>Loop i&lt;=n with two lines inside:</b><pre>total = 0;           1\nfor(i=1; i&lt;=n; i++)  n+1\n   total = total+i;  n\n   x = x+1;          n\nreturn total;        1</pre>S.E = <b>3n + 3 = O(n)</b>. With one line inside it is 2n + 3.",
      "<b>Exercise 1, start = -2:</b> n - (-2) + 1 = n + 3.<pre>x = 0;               1\nfor(i=-2; i&lt;n; i++)  n+3\n   x = x+i;          n+2\n   y = x+2;          n+2\nS.O.P(x);            1</pre>S.E = <b>3n + 9 = O(n)</b>.",
      "<b>Exercise 2, start = 3:</b> n - 3 + 1 + 1 = n - 1.<pre>int s=0;             1\nfor(i=3; i&lt;=n; i++)  n-1\n   s = s+i-2;        n-2\nS.O.P(s);            1</pre>S.E = <b>2n - 1 = O(n)</b>. There are no braces, so only the first line is inside the loop."
     ],
     "table": [
      [
       "Line",
       "Cost"
      ],
      [
       "int x;",
       "×"
      ],
      [
       "int y=20;",
       "1"
      ],
      [
       "public void max(int a, int b)",
       "×"
      ],
      [
       "{ }",
       "×"
      ],
      [
       "return x;",
       "1"
      ],
      [
       "System.out.println(x);",
       "1"
      ],
      [
       "for (int i=1; i&lt;n; i++)",
       "n - 1 + 1 = n"
      ],
      [
       "for (int i=1; i&lt;=n; i++)",
       "n - 1 + 1 + 1 = n + 1"
      ]
     ],
     "fig": [
      "al-2-loopline"
     ],
     "figAt": {
      "al-2-loopline": 1
     },
     "figH": {
      "al-2-loopline": "The price of a loop line: End - Start + 1"
     }
    },
    {
     "h": "Lab: nested loops, i*2, while, and j that depends on i",
     "pts": [
      "<b>Nested for:</b> multiply every inner line by the n rounds of the outer loop.<pre>int x = 5;            1\nfor(i=1; i&lt;=n; i++)   n+1\n  for(j=1; j&lt;n; j++)  n*n\n    x = x+i+j;        n(n-1)\n    S.O.P(x);         n(n-1)</pre>S.E = 1 + n + 1 + n<sup>2</sup> + (n<sup>2</sup> - n) + (n<sup>2</sup> - n) = <b>3n<sup>2</sup> - n + 2 = O(n<sup>2</sup>)</b>.",
      "<b>Special case, i = i*2 or i = i/2:</b> the lab counts log n for the body and log n + 1 for the loop line.<pre>for(i=1; i&lt;=n; i=i*2)  log n + 1\n   sum=sum+i;          log n</pre>S.E = <b>2 log n + 1 = O(log n)</b>. Example: n = 1024 = 2<sup>10</sup>, so log n = 10.",
      "The lab form is the one to write. The exact number of rounds with i&lt;=n is floor(log<sub>2</sub> n) + 1: for n = 8, i = 1, 2, 4, 8 is 4 rounds and log<sub>2</sub> 8 = 3. The Big O does not change. ‡",
      "<b>Exercise 3, log loop inside a linear loop:</b><pre>for(i=1; i&lt;=n; i=i+1)    n+1\n  for(j=1; j&lt;=n; j=j*2)  n(log n + 1)\n    S.O.P(x);            n log n\n    S.O.P(y);            n log n</pre>S.E = <b>3n log n + 2n + 1 = O(n log n)</b>. The current lab prints the variable i in both loops. The inner variable must be j, as in the older copy. ‡",
      "<b>while loop (Lab 2):</b> count the line of while like the line of for.<pre>int s = 0;     1\nint i = 1;     1\nwhile(i &lt;= n)  n+1\n   s = s+i;    n\n   i++;        n\nreturn s;      1</pre>S.E = <b>3n + 4 = O(n)</b>.",
      "<b>Lab 2 example 1, j depends on i</b> (asked in Exam 2024/25). The body runs 1 + 2 + ... + n = n(n + 1)/2 times.<pre>int x = 1;             1\nfor(i=1; i&lt;=n; i++)    n+1\n  sum = 1;             n\n  for(j=1; j&lt;=i; j++)  n(n+1)/2 + 1\n    x = i+j;           n(n+1)/2\n    y = x+3;           n(n+1)/2</pre>S.E = 1 + (n + 1) + n + 3n(n + 1)/2 + 1 = <b>(3n<sup>2</sup> + 3n)/2 + 2n + 3 = O(n<sup>2</sup>)</b>.",
      "The lab adds the failing test of the inner loop once (+ 1). An exact count adds it once for every i (+ n). Write the lab form in the exam. ‡"
     ],
     "fig": [
      "al-2-tri"
     ],
     "figAt": {
      "al-2-tri": 5
     },
     "figH": {
      "al-2-tri": "j up to i: the triangle n(n + 1)/2"
     }
    },
    {
     "h": "Lab: bigger steps, if, power and sumDigits",
     "pts": [
      "<b>Loop with a step more than 1 (Lab 2, example 2):</b> divide by the step. For i = i + 4 the loop line is <b>(End - Start)/4 + 1</b> and the body is <b>(End - Start)/4</b>. From 1 to n that is (n - 1)/4 + 1 and (n - 1)/4: O(n).",
      "<b>Example 3, step 3:</b><pre>int sum=0;            1\nfor(i=1; i&lt;n; i=i+3)  n/3 + 1\n   S.O.P();           n/3\n   sum+=i;            n/3</pre>S.E = 1 + n/3 + 1 + n/3 + n/3 = <b>n + 2 = O(n)</b>. A constant step never changes the order: only multiplying or dividing i gives a log.",
      "<b>Example 4, if condition:</b><pre>int sum=0;                   1\nstatic int add(int a,int b)  ×\n  if (b == 0)                1\n     return a;               1\n  else                       1\n     sum = a+b;              1\n  return sum;                1</pre>S.E = <b>6 = O(1)</b>: the lab counts the lines of both branches. In one real run only one branch is executed, so the older lab does not count else. It lists 5 ones but prints the total 4. Every version is O(1). ‡",
      "<b>power(a, b), older lab:</b><pre>static int power(int a,int b)  ×\n  if (b &lt; 0) return a;         1\n  if (b == 0) return 1;        1\n  int sum = a;                 1\n  for(int I=0; I&lt;b-1; I++)     b\n     sum *= a;                 b-1\n  return sum;                  1</pre>S.E = 1 + 1 + 1 + b + (b - 1) + 1 = <b>2b + 3</b>. It is linear in b: O(b), written O(n) in the lab, because the loop only iterates on b.",
      "<b>sumDigits(n), older lab:</b><pre>int sum = 0;      1\nwhile (n &gt; 0)\n  sum += n % 10;  log n\n  n /= 10;\nreturn sum;       1</pre>The lab writes S.E = 1 + log n + 1 = <b>log n + 2 = O(log n)</b>. n is divided by 10 each time, so the number of rounds is the <b>number of digits</b>, about log<sub>10</sub> n. (The lab prints n &gt; e, a misprint for n &gt; 0. ‡)"
     ]
    },
    {
     "h": "Sheet 1 solved (10 questions)",
     "pts": [
      "The table above gives our count by the lab method and what the sheet key prints. <b>The Big O of the key is right in all ten.</b> In the exam write the cost beside every line and add them (the second column), do not memorize the printed totals: the steps and the Big O carry the answer.",
      "<b>Q1:</b> int x = 5 (1), i&lt;=n (n + 1), j&lt;=n (n(n + 1)), two lines (n<sup>2</sup> each): 1 + n + 1 + n<sup>2</sup> + n + 2n<sup>2</sup> = 3n<sup>2</sup> + 2n + 2.",
      "<b>Q2</b> (i = n; while (i &gt; 0) { a += i; i /= 2; }): 1 + (log n + 1) + 2 log n = 3 log n + 2. The key prints log n + 2, the short form of the older lab (sumDigits): the whole loop is counted once as log n. ‡",
      "<b>Q3</b> (i from 0 with i&lt;=n, j from 3 with j&lt;n): i line n + 2, rounds n + 1, j line n - 2, body n - 3. S.E = 1 + (n + 2) + (n + 1)(n - 2) + 2(n + 1)(n - 3) = 3n<sup>2</sup> - 4n - 5.",
      "<b>Q4</b> (two separate loops to N and M): 1 + (N + 1) + N + (M + 1) + M = 2N + 2M + 3. The key prints + 4 because it counts <code>int a = 0, b = 0;</code> as two steps. Both are O(N + M): loops one after the other are <b>added</b>.",
      "<b>Q5</b> (i&lt;=n, i = i + 4): 1 + [(n - 1)/4 + 1] + 2(n - 1)/4 = 3n/4 + 5/4. The key prints 1 + 3n/4 + 2/4 = 3n/4 + 3/2. ‡",
      "<b>Q6</b> (j&lt;=i): 1 + (n + 1) + [n(n + 1)/2 + 1] + 2n(n + 1)/2 = (3/2)n<sup>2</sup> + (5/2)n + 3, the lab form, as in the key.",
      "<b>Q7</b> (power): 2b + 3 as in the older lab. The key prints 2b + 5, because it counts each if and its return as two steps. Both are O(b).",
      "<b>Q8</b> (i = 0; while (i &lt; 5) { print; i++; }): 1 + 6 + 5 + 5 = <b>17</b>. The key prints 12. It is O(1) because 5 is a constant. ‡",
      "<b>Q9</b> (i from -3 with i&lt;n): 1 + (n + 4) + 2(n + 3) = 3n + 11.",
      "<b>Q10</b> (i&lt;=n; print; j&lt;n; one line): (n + 1) + n + n<sup>2</sup> + n(n - 1) = 2n<sup>2</sup> + n + 1. For n = 4: 2(16) + 4 + 1 = <b>37</b>, then O(1), since a number is constant. The key prints 16. ‡"
     ],
     "table": [
      [
       "Q",
       "S.E (lab method)",
       "Key prints",
       "Big O"
      ],
      [
       "1",
       "3n<sup>2</sup> + 2n + 2",
       "same",
       "O(n<sup>2</sup>)"
      ],
      [
       "2",
       "3 log n + 2",
       "log n + 2",
       "O(log n)"
      ],
      [
       "3",
       "3n<sup>2</sup> - 4n - 5",
       "same",
       "O(n<sup>2</sup>)"
      ],
      [
       "4",
       "2N + 2M + 3",
       "2N + 2M + 4",
       "O(N + M)"
      ],
      [
       "5",
       "3n/4 + 5/4",
       "3n/4 + 3/2",
       "O(n)"
      ],
      [
       "6",
       "3n<sup>2</sup>/2 + 5n/2 + 3",
       "same",
       "O(n<sup>2</sup>)"
      ],
      [
       "7",
       "2b + 3",
       "2b + 5",
       "O(b)"
      ],
      [
       "8",
       "17 ‡",
       "12",
       "O(1)"
      ],
      [
       "9",
       "3n + 11",
       "same",
       "O(n)"
      ],
      [
       "10",
       "2n<sup>2</sup> + n + 1; n = 4: 37 ‡",
       "16 for n = 4",
       "O(n<sup>2</sup>)"
      ]
     ]
    },
    {
     "h": "Sheet (2) of the lecture, solved",
     "pts": [
      "<b>Problems 1 and 2, break:</b> (after <code>if (n==1) return;</code>)<pre>for (int i=1; i&lt;=n; i++)\n  for (int j=1; j&lt;=n; j++)\n  { printf(\"*\"); break; }</pre>The inner loop is bounded by n, but because of <b>break</b> it is executed only once. So the time is <b>O(n)</b>, not O(n<sup>2</sup>).",
      "<b>Problems 3 and 4:</b><pre>for (int i=n/2; i&lt;=n; i++)\n  for (int j=1; j+n/2&lt;=n; j++)\n    for (int k=1; k&lt;=n; k=k*2)\n      count++;</pre>Outer n/2 times, middle n/2 times, inner log n times: (n/2)(n/2)(log n) = <b>O(n<sup>2</sup> log n)</b>. The slide prints j = j++, which never changes j in Java; j++ is meant. ‡",
      "<b>Problems 5 and 6:</b><pre>for (int i=n/2; i&lt;=n; i++)\n  for (int j=1; j&lt;=n; j=2*j)\n    for (int k=1; k&lt;=n; k=k*2)\n      count++;</pre>Outer n/2 times, then log n times, then log n times: <b>O(n log<sup>2</sup> n)</b>, which means n(log n)<sup>2</sup>.",
      "<b>Problems 7 and 8:</b><pre>for (int i=0; i&lt;n; i++)\n  for (int j=i; j&lt;i*i; j++)\n    if (j%i == 0)\n      for (int k=0; k&lt;j; k++)\n        printf(\"*\");</pre>Slide solution: the i loop executes n times, the j loop O(n * n) times, the k loop j times = O(n * n) times, so <b>O(n<sup>5</sup>)</b>.",
      "That is a safe upper bound, but it ignores the if. <b>j % i == 0</b> is true for only i - 1 values of j in each round, so the k loop starts at most n times per i and not n<sup>2</sup> times. The stars are then about n<sup>4</sup>/8, and the smallest class is <b>O(n<sup>4</sup>)</b>. In the exam write the slide answer O(n<sup>5</sup>) and, if you like, add this remark. ‡",
      "<b>Problem 9, O(log log n):</b> the loop variable is reduced or increased <b>exponentially by a constant</b>.<pre>i=2\nwhile i&lt;=n:\n    print(i)\n    i=i**c</pre>With c = 2: i = 2, 4, 16, 256, ... The exponent of 2 doubles every time, so the rounds are about log<sub>2</sub> log<sub>2</sub> n.",
      "<b>Problem 10, another example of O(log log n):</b> pow(i, c) with c &gt; 1, or taking a constant root (sqrt, cuberoot).<pre>for (int i=2; i&lt;=n; i=pow(i,c)) {}\n// fun is sqrt or cuberoot\nfor (int i=n; i&gt;1; i=fun(i)) {}</pre>The slide writes i &gt; 0 for the second loop, but a root never brings i down to 0, so the condition should be i &gt; 1. ‡",
      "<b>Problem 11, consecutive loops are added:</b><pre>for i in range(n):\n    print(i)\nfor j in range(m):\n    print(j)</pre>O(n) + O(m) = <b>O(n + m)</b>. Nested loops are multiplied, consecutive loops are added."
     ],
     "fig": [
      "al-2-sheet"
     ],
     "figAt": {
      "al-2-sheet": 4
     },
     "figH": {
      "al-2-sheet": "Run the sheet programs and divide by the answer"
     }
    },
    {
     "h": "Growth orders and the seven functions",
     "pts": [
      "<b>From the slowest growth (fastest algorithm) to the fastest growth:</b> O(1), O(log n), O(√n), O(n), O(n log n), O(n<sup>2</sup>), O(n<sup>3</sup>), O(2<sup>n</sup>), O(n!), O(n<sup>n</sup>).",
      "So an O(log N) algorithm is <b>faster</b> than an O(N) algorithm: for N = 1000 about 10 steps against 1000. This True/False came in three finals.",
      "The table uses rounded logs. Three cells of the slide are corrected: at n = 1, n log n = 0 (slide: 1); at n = 30, 2<sup>n</sup> = 1x10<sup>9</sup> (slide: 10x10<sup>9</sup>) and n! = 2.7x10<sup>32</sup> (slide: 210x10<sup>32</sup>). ‡",
      "<b>Graph on the slide:</b> time against data input. O(1) is a flat line, O(log n) and O(√n) rise and then bend, O(n) is a straight line, O(n<sup>2</sup>), O(n<sup>3</sup>) and O(n<sup>n</sup>) shoot up. For small n the curves cross, so the order matters for <b>large n</b>.",
      "<b>Worst accepted algorithm</b> for each input length N is the list above. Example: for N = 5000 the worst accepted order is O(N<sup>2</sup>), since 5000 ≤ 10K, and O(N<sup>3</sup>) is too slow.",
      "<b>Seven functions that often appear in algorithm analysis:</b> constant 1, logarithmic log n, linear n, N-Log-N n log n, quadratic n<sup>2</sup>, cubic n<sup>3</sup>, exponential 2<sup>n</sup>.",
      "In a <b>log-log chart, the slope of the line corresponds to the growth rate</b> of the function: linear has slope 1, quadratic slope 2, cubic slope 3. In the figure, at n = 10<sup>10</sup> they reach 10<sup>10</sup>, 10<sup>20</sup> and 10<sup>30</sup>."
     ],
     "table": [
      [
       "n",
       "log n",
       "n log n",
       "n<sup>2</sup>",
       "2<sup>n</sup>",
       "n!"
      ],
      [
       "1",
       "0",
       "0 ‡",
       "1",
       "2",
       "1"
      ],
      [
       "8",
       "3",
       "24",
       "64",
       "256",
       "40x10<sup>3</sup>"
      ],
      [
       "30",
       "5",
       "150",
       "900",
       "1x10<sup>9</sup> ‡",
       "2.7x10<sup>32</sup> ‡"
      ],
      [
       "500",
       "9",
       "4500",
       "25x10<sup>4</sup>",
       "3x10<sup>150</sup>",
       "1x10<sup>1134</sup>"
      ],
      [
       "1000",
       "10",
       "10x10<sup>3</sup>",
       "1x10<sup>6</sup>",
       "1x10<sup>301</sup>",
       "4x10<sup>2567</sup>"
      ],
      [
       "16x10<sup>3</sup>",
       "14",
       "224x10<sup>3</sup>",
       "256x10<sup>6</sup>",
       "-",
       "-"
      ],
      [
       "1x10<sup>5</sup>",
       "17",
       "17x10<sup>5</sup>",
       "10x10<sup>9</sup>",
       "-",
       "-"
      ]
     ],
     "formula": [
      "N ≤ 10    : O(N!), O(N^6)",
      "N ≤ 15    : O(2^N * N^2)",
      "N ≤ 20    : O(2^N * N)",
      "N ≤ 100   : O(N^4)",
      "N ≤ 400   : O(N^3)",
      "N ≤ 2K    : O(N^2 * log N)",
      "N ≤ 10K   : O(N^2)",
      "N ≤ 1M    : O(N * log N)",
      "N ≤ 100M  : O(N), O(log N), O(1)"
     ],
     "fig": [
      "al-2-growth",
      "al-2-accept"
     ],
     "figAt": {
      "al-2-growth": 1,
      "al-2-accept": 4
     },
     "figH": {
      "al-2-growth": "Two growth orders against each other",
      "al-2-accept": "The worst accepted algorithm for your N"
     }
    },
    {
     "h": "Selected problems (arrayMax, prefixAverages2) and the math to review",
     "pts": [
      "By inspecting the pseudocode, we can determine the <b>maximum number of primitive operations</b> executed by an algorithm, as a function of the input size. Here one line can cost more than one operation, e.g. reading A[0] and assigning it = 2.",
      "<b>arrayMax(A, n):</b><pre>currentMax ← A[0]          2\nfor i ← 1 to n-1 do        2n\n  if A[i]&gt;currentMax then  2(n-1)\n     currentMax ← A[i]     2(n-1)\n  {increment counter i}    2(n-1)\nreturn currentMax          1</pre>",
      "The rows add up to 2 + 2n + 6(n - 1) + 1 = <b>8n - 3</b>. The slide prints the total 8n - 2. Both are <b>O(n)</b>. ‡ Show the rows and finish with O(n); if the question asks for the total of the slide, it is 8n - 2.",
      "<b>prefixAverages2(X, n)</b> computes prefix averages in linear time by keeping a running sum. A[i] is the average of X[0] to X[i].<pre>A ← new array of n integers  n\ns ← 0                        1\nfor i ← 0 to n-1 do          n\n  s ← s + X[i]               n\n  A[i] ← s/(i+1)             n\nreturn A                     1</pre>The total is 4n + 2, so it runs in <b>O(n) time</b>.",
      "<b>Trace:</b> X = 4 8 3 1. The running sum s = 4, 12, 15, 16, so A = 4/1, 12/2, 15/3, 16/4 = <b>4 6 5 4</b>.",
      "If we added X[0] to X[i] again for every i, the additions would be 1 + 2 + ... + n = n(n + 1)/2, which is O(n<sup>2</sup>). Keeping the sum s saves this work.",
      "<b>Math you need to review</b> (rules above). Topics on the slide: <b>summations, logarithms and exponents, proof techniques, basic probability</b> (for randomized algorithms).",
      "<b>Logarithms:</b> a product becomes a sum, a quotient becomes a difference, and a power comes down as a factor. Example: log<sub>2</sub> (8 * 4) = 3 + 2 = 5, and log<sub>2</sub> 8<sup>4</sup> = 4 * 3 = 12.",
      "<b>Change of base:</b> log<sub>b</sub> a = log<sub>x</sub> a / log<sub>x</sub> b. On a calculator: log<sub>2</sub> 1000 = log 1000 / log 2 = 3 / 0.301 = 9.97.",
      "<b>Arithmetic sequence:</b> S<sub>n</sub> = n(a<sub>1</sub> + a<sub>n</sub>)/2 with a<sub>n</sub> = a<sub>1</sub> + (n - 1)d. With a<sub>1</sub> = 1 and d = 1 it gives 1 + 2 + ... + n = n(n + 1)/2, the sum of the dependent loop.",
      "<b>Geometric sequence:</b> S<sub>n</sub> = a(r<sup>n</sup> - 1)/(r - 1). Example: 1 + 2 + 4 + 8 = 1(2<sup>4</sup> - 1)/(2 - 1) = 15."
     ],
     "formula": [
      "log_b(xy)  = log_b x + log_b y",
      "log_b(x/y) = log_b x - log_b y",
      "log_b(x^a) = a log_b x",
      "log_b a    = log_x a / log_x b",
      "a^(b+c)  = a^b * a^c",
      "a^(bc)   = (a^b)^c",
      "a^b / a^c = a^(b-c)",
      "b   = a^(log_a b)",
      "b^c = a^(c * log_a b)",
      "Geometric : Sn = a(r^n - 1)/(r - 1)",
      "Arithmetic: Sn = n(a1 + an)/2",
      "            an = a1 + (n - 1)d"
     ]
    }
   ],
   "cards": [
    [
     "Big-Oh rules",
     "Drop lower-order terms, drop constant factors, use the smallest possible class, use the simplest expression. A polynomial of degree d is O(n^d)."
    ],
    [
     "Frequency count method",
     "Write how many times each line is executed, add the lines to get f(n), then keep only the highest order."
    ],
    [
     "When is code O(1)?",
     "When it has no loop, no recursion and no call to any non-constant time function. Example: swap()."
    ],
    [
     "Cost of the line: for (i=1; i<n; i++)",
     "End - Start + 1 = n. The body runs n - 1 times."
    ],
    [
     "Cost of the line: for (i=1; i<=n; i++)",
     "End - Start + 1 + 1 = n + 1. The body runs n times."
    ],
    [
     "Which lines cost nothing in the lab method?",
     "Declarations without a value (int x;), method headers, and braces."
    ],
    [
     "Sum of a 1D array: f(n) and S(n)",
     "f(n) = 2n + 3 = O(n). S(n) = n + 3 = O(n)."
    ],
    [
     "Add two n x n matrices: f(n) and S(n)",
     "f(n) = 2n² + 2n + 1 = O(n²). S(n) = 3n² + 3 = O(n²)."
    ],
    [
     "Multiply two n x n matrices: f(n) and S(n)",
     "f(n) = 2n³ + 3n² + 2n + 1 = O(n³). S(n) = 3n² + 4 = O(n²)."
    ],
    [
     "Which loops are O(log n)?",
     "Loops whose counter is multiplied or divided by a constant: i = i*2 or i = i/2. Lab: loop line log n + 1, body log n."
    ],
    [
     "Which loops are O(√n)?",
     "Loops that stop when a running sum 1 + 2 + ... + k passes n, since k(k + 1)/2 > n gives k about √n."
    ],
    [
     "Which loops are O(log log n)?",
     "Loops whose variable is raised to a constant power (i = i^c, c > 1) or reduced by a constant root (sqrt, cuberoot)."
    ],
    [
     "Inner loop j = 1 to i inside i = 1 to n: how many times does the body run?",
     "1 + 2 + ... + n = n(n + 1)/2, so O(n²)."
    ],
    [
     "Loop with i = i + 4 from 1 to n (lab)",
     "Loop line (n - 1)/4 + 1, body (n - 1)/4. It is still O(n)."
    ],
    [
     "Nested loops and consecutive loops",
     "Nested: multiply. Consecutive: add, O(n) + O(m) = O(n + m)."
    ],
    [
     "Selection sort: slide f(n) and exact comparisons",
     "Slide: 2n² - 4n + 4 = O(n²). Exact number of comparisons: n(n - 1)/2."
    ],
    [
     "Orders from slow growth to fast growth",
     "1, log n, √n, n, n log n, n², n³, 2ⁿ, n!, nⁿ"
    ],
    [
     "Seven important functions",
     "Constant 1, logarithmic log n, linear n, N-Log-N n log n, quadratic n², cubic n³, exponential 2ⁿ."
    ],
    [
     "Log-log chart",
     "The slope of the line corresponds to the growth rate of the function: n has slope 1, n² slope 2, n³ slope 3."
    ],
    [
     "Arithmetic and geometric sums",
     "Arithmetic: Sn = n(a1 + an)/2, an = a1 + (n - 1)d. Geometric: Sn = a(r^n - 1)/(r - 1)."
    ]
   ],
   "qa": [
    [
     "Compute S.E and big O: int a = 0, b = 0; for (i = 0; i < N; i++) { a = a + rand(); } for (j = 0; j < M; j++) { b = b + rand(); }",
     "Declaration 1. First loop line N + 1, body N. Second loop line M + 1, body M. S.E = 1 + (N + 1) + N + (M + 1) + M = 2N + 2M + 3. The sheet key prints 2N + 2M + 4, because it counts a = 0 and b = 0 as two steps. Big O = O(N + M): consecutive loops are added.",
     "Sheet 1, question 4"
    ],
    [
     "Compute S.E and big O: int s=0; for (int i=1; i<=n; i=i+4) { s=s+1; S.O.P(s); }",
     "Loop line (n - 1)/4 + 1, each body line (n - 1)/4. S.E = 1 + (n - 1)/4 + 1 + 2(n - 1)/4 = 3n/4 + 5/4. The sheet key prints 1 + 3n/4 + 2/4 = 3n/4 + 3/2. ‡ Big O = O(n) in both: a constant step does not change the order.",
     "Sheet 1, question 5"
    ],
    [
     "Compute S.E and big O: static int power(int a, int b) { if (b < 0) return a; if (b == 0) return 1; int sum = a; for (int I = 0; I < b - 1; I++) { sum *= a; } return sum; }",
     "First if 1, second if 1, sum = a 1, loop line (b - 1) - 0 + 1 = b, body b - 1, return 1. S.E = 1 + 1 + 1 + b + (b - 1) + 1 = 2b + 3, as in the older lab. The sheet key prints 2b + 5, because it counts each if and its return as two steps. Big O = O(b), linear in b.",
     "Sheet 1, question 7"
    ],
    [
     "Find the complexity: for (int i=0; i<n; i++) for (int j=i; j<i*i; j++) if (j%i == 0) { for (int k=0; k<j; k++) printf(\"*\"); }",
     "Slide solution: the i loop executes n times, the j loop O(n*n) times, and the k loop j times = O(n*n) times, so O(n^5). Remark: the if is true only i - 1 times in each round of i, so the exact number of stars is about n^4/8 and the smallest class is O(n^4). O(n^5) is a correct upper bound, but not the tightest one. ‡ In the exam write the slide answer O(n^5) and add the remark if you like.",
     "Sheet 2, problem 7"
    ],
    [
     "Find the time and space complexity of the algorithm that adds two n x n arrays: for (i=0; i<n; i=i+1) for (j=0; j<n; j=j+1) C[i,j] = A[i,j] + B[i,j];",
     "Time: loop i: n + 1. Loop j: n(n + 1). Body: n*n. f(n) = 2n² + 2n + 1 = O(n²). Space: A = n², B = n², C = n², n = 1, i = 1, j = 1. S(n) = 3n² + 3 = O(n²).",
     "Lecture example"
    ],
    [
     "Show that the loop C=0; for (i=1; C<=n; i=i+1) C = C + i; is O(√n).",
     "After round 1, C = 1. After round 2, C = 1 + 2 = 3. After round 3, C = 6. After round k, C = 1 + 2 + ... + k = k(k + 1)/2. The loop stops when C > n, so k(k + 1)/2 > n. Dropping the constants, k² > n and k > √n. Therefore the number of rounds is O(√n). For n = 100 it makes 14 rounds.",
     "Lecture example"
    ],
    [
     "Analyze the time of selection sort as in the lecture, then give the exact number of comparisons.",
     "Slide: outer loop line n, smallest = j n - 1, inner loop line (n - 1)(n - 2), if (n - 1)(n - 3), smallest = i 1, exchange n - 1. Total f(n) = 2n² - 4n + 4 = O(n²). Exact comparisons: the inner loop makes n - 1, then n - 2, ..., then 1 comparisons, so n(n - 1)/2, which is also O(n²). ‡",
     "Lecture example"
    ],
    [
     "Write the algorithm prefixAverages2, count its operations and trace it on X = 4 8 3 1.",
     "A ← new array of n integers (n); s ← 0 (1); for i ← 0 to n - 1 do (n): s ← s + X[i] (n), A[i] ← s / (i + 1) (n); return A (1). Total 4n + 2 = O(n). Trace: s = 4, 12, 15, 16 and A = 4/1, 12/2, 15/3, 16/4 = 4 6 5 4.",
     "Lecture example"
    ]
   ],
   "quiz": [
    {
     "q": "Compute S.E (step execution):<pre>int x = 5;\nfor(int i = 1; i &lt;= n; i++)\n{\n  for(int j = 1; j &lt;= n; j++)\n  {\n    x = x + i + j;\n    s.o.p(x);\n  }\n}</pre>",
     "o": [
      [
       "3n<sup>2</sup> - n + 2",
       "This is the lab example with j &lt; n. Here the inner condition is j &lt;= n, so its line costs n + 1 and its body n."
      ],
      [
       "3n<sup>2</sup> + 2n + 2",
       "Correct. 1 + (n + 1) + n(n + 1) + n<sup>2</sup> + n<sup>2</sup> = 3n<sup>2</sup> + 2n + 2, which is O(n<sup>2</sup>)."
      ],
      [
       "2n<sup>2</sup> + 2n + 2",
       "Only one of the two body lines is counted here. Both x = x + i + j and s.o.p(x) run n<sup>2</sup> times."
      ],
      [
       "3n<sup>2</sup> + n + 2",
       "The inner loop line was counted as n<sup>2</sup>. With j &lt;= n it is n(n + 1), one failing test for every i."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "What is the big O of this code?<pre>int a = 0, i = n;\nwhile (i &gt; 0)\n{\n  a += i;\n  i /= 2;\n}</pre>",
     "o": [
      [
       "O(n)",
       "O(n) needs i to go down by a constant such as i--. Here i is divided, so it reaches 0 much faster."
      ],
      [
       "O(n log n)",
       "There is only one loop. An n log n needs a log loop inside a linear loop."
      ],
      [
       "O(log n)",
       "Correct. i is divided by 2 each round, so there are about log<sub>2</sub> n rounds."
      ],
      [
       "O(1)",
       "The number of rounds grows with n, slowly but without a limit, so it is not constant."
      ]
     ],
     "a": 2,
     "src": "Sheet 1"
    },
    {
     "q": "Compute S.E:<pre>int x=0;\nfor( int i=0; i&lt;=n ; i++)\n  for(int j=3 ; j &lt;n ; j++)\n  {\n    System.out.println(j);\n    x=x+j;\n  }</pre>",
     "o": [
      [
       "3n<sup>2</sup> - 4n - 5",
       "Correct. 1 + (n + 2) + (n + 1)(n - 2) + 2(n + 1)(n - 3) = 3n<sup>2</sup> - 4n - 5."
      ],
      [
       "3n<sup>2</sup> - 7n + 3",
       "This multiplies the inner lines by n. The outer loop starts from 0 with &lt;=, so it makes n + 1 rounds."
      ],
      [
       "3n<sup>2</sup> + 2n + 2",
       "This is the result when both loops go from 1 to n with &lt;=. Here j starts from 3 and stops before n."
      ],
      [
       "3n<sup>2</sup> - 2n - 3",
       "The body was counted n - 2 times, the same as the loop line. The body is always one less: n - 3."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "By the lab method, S.E of this code is:<pre>int x = 5;\nfor(int i = 1; i &lt;= n; i++)\n{\n  for(int j = 1; j &lt;= i; j++)\n  {\n    x = x + i + j;\n    s.o.p(x);\n  }\n}</pre>",
     "o": [
      [
       "3n<sup>2</sup> + 2n + 2",
       "This is for j &lt;= n. Here the inner loop goes only to i, so its body runs n(n + 1)/2 times."
      ],
      [
       "n<sup>2</sup> + 2n + 3",
       "Only two of the three terms n(n + 1)/2 were added: the loop line, x = x + i + j and s.o.p(x) all have it."
      ],
      [
       "3n + 3",
       "This is a single loop with two lines inside. Here one loop is inside another, so the order is n<sup>2</sup>."
      ],
      [
       "(3/2)n<sup>2</sup> + (5/2)n + 3",
       "Correct. 1 + (n + 1) + [n(n + 1)/2 + 1] + 2 * n(n + 1)/2, which is O(n<sup>2</sup>)."
      ]
     ],
     "a": 3,
     "src": "Sheet 1"
    },
    {
     "q": "Compute S.E and big O:<pre>int i = 0;\nwhile (i &lt; 5)\n{\n  System.out.println(i);\n  i++;\n}</pre>",
     "o": [
      [
       "S.E = 5n + 2, O(n)",
       "There is no n in this code. The limit is the constant 5, so the total is a constant number."
      ],
      [
       "S.E = 17, O(1)",
       "Correct. i = 0: 1, while line: 5 - 0 + 1 = 6, print: 5, i++: 5. The total is 17. (The sheet key prints 12, also O(1). ‡)"
      ],
      [
       "S.E = 16, O(1)",
       "The while line was counted 5 times. It has one more test, the one that breaks the condition when i = 5."
      ],
      [
       "S.E = 17, O(n)",
       "The count is right, but a constant number of steps is O(1), whatever its value."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "Compute S.E:<pre>x = 1;\nfor (i = -3; i &lt; n; i ++)\n{\n  x = x + i;\n  y = x + 4;\n}</pre>",
     "o": [
      [
       "3n + 11",
       "Correct. The loop line is n - (-3) + 1 = n + 4 and each body line n + 3: 1 + n + 4 + 2(n + 3) = 3n + 11."
      ],
      [
       "3n - 7",
       "The start was taken as + 3: n - 3 + 1. Subtracting - 3 adds 3 to the count."
      ],
      [
       "3n + 13",
       "The body was counted n + 4 times like the loop line. It runs one time less, n + 3."
      ],
      [
       "2n + 8",
       "Only one line of the body was counted: 1 + (n + 4) + (n + 3). There are two lines inside the braces."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "Compute S.E of the following code, then substitute n by 4:<pre>for(int i = 1; i &lt;= n; i++)\n{\n  s.o.p(x);\n  for(int j = 1; j &lt; n; j++)\n  {\n    x = x + i + j;\n  }\n}</pre>",
     "o": [
      [
       "2n<sup>2</sup> + n + 1 = 16",
       "The formula is right, but the key of the sheet prints 16 by mistake. 2(16) + 4 + 1 is 37. ‡"
      ],
      [
       "2n<sup>2</sup> + 3n + 1 = 45",
       "The inner lines were counted for j &lt;= n. With j &lt; n they are n for the line and n - 1 for the body."
      ],
      [
       "2n<sup>2</sup> + n + 1 = 37",
       "Correct. (n + 1) + n + n*n + n(n - 1) = 2n<sup>2</sup> + n + 1, and for n = 4: 32 + 4 + 1 = 37."
      ],
      [
       "2n<sup>2</sup> + 1 = 33",
       "The line s.o.p(x) is missing. It is inside the outer loop, so it adds n."
      ]
     ],
     "a": 2,
     "src": "Sheet 1"
    },
    {
     "q": "Find the complexity of the below program:<pre>for (int i=1; i&lt;=n; i++)\n{\n  for (int j=1; j&lt;=n; j++)\n  {\n    printf(\"*\");\n    break;\n  }\n}</pre>",
     "o": [
      [
       "O(n<sup>2</sup>)",
       "This would be right without the break. The break ends the inner loop after its first round."
      ],
      [
       "O(1)",
       "The break leaves only the inner loop. The outer loop still makes n rounds."
      ],
      [
       "O(n log n)",
       "No counter here is multiplied or divided, so no log can appear."
      ],
      [
       "O(n)",
       "Correct. Even though the inner loop is bounded by n, due to the break statement it executes only once."
      ]
     ],
     "a": 3,
     "src": "Sheet 2"
    },
    {
     "q": "Find the complexity of the below program:<pre>for (int i=n/2; i&lt;=n; i++)\n  for (int j=1; j+n/2&lt;=n; j++)\n    for (int k=1; k&lt;=n; k = k*2)\n      count++;</pre>",
     "o": [
      [
       "O(n<sup>3</sup>)",
       "The k loop is multiplied by 2 each time, so it costs log n and not n."
      ],
      [
       "O(n<sup>2</sup> log n)",
       "Correct. The outer loop runs n/2 times, the middle n/2 times and the inner log n times."
      ],
      [
       "O(n log<sup>2</sup> n)",
       "This is the next problem of the sheet, where j is also multiplied by 2."
      ],
      [
       "O(n log n)",
       "One of the two linear loops is missing. n/2 is still of order n, and there are two of them."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "Find the complexity of the below program:<pre>for (int i=n/2; i&lt;=n; i++)\n  for (int j=1; j&lt;=n; j = 2*j)\n    for (int k=1; k&lt;=n; k = k*2)\n      count++;</pre>",
     "o": [
      [
       "O(n<sup>2</sup> log n)",
       "This needs two linear loops. Here only i moves by 1, both j and k are doubled."
      ],
      [
       "O(n log log n)",
       "log n * log n is (log n)<sup>2</sup>. The log of a log appears when a variable is raised to a power."
      ],
      [
       "O(n log<sup>2</sup> n)",
       "Correct. n/2 rounds, each with log n rounds of j, each with log n rounds of k."
      ],
      [
       "O(2n log n)",
       "The two log loops are nested, so they are multiplied, not added."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "What is the time complexity of this loop, where c is a constant greater than 1?<pre>for (int i=2; i&lt;=n; i=pow(i, c)) {\n  // some O(1) expressions\n}</pre>",
     "o": [
      [
       "O(log log n)",
       "Correct. The loop variable is increased exponentially by a constant: with c = 2 it is 2, 4, 16, 256, ..."
      ],
      [
       "O(log n)",
       "This is for i = i * c. Raising to a power grows much faster than multiplying."
      ],
      [
       "O(√n)",
       "This happens when a running sum 1 + 2 + 3 + ... must pass n."
      ],
      [
       "O(n<sup>c</sup>)",
       "The power is applied to the counter, which makes the loop end sooner. It is not the number of rounds."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "In the lecture program below, how many values does m take from the start until the loop ends?<pre>m=16; n=2;\nwhile( m != n )\n{\n  if( m&gt;n )  m=m-n;\n  else       n=n-m;\n}</pre>",
     "o": [
      [
       "16",
       "m goes down by 2 each time and not by 1, so half of 16 values."
      ],
      [
       "4",
       "Four rounds would come from dividing by 2. Here n = 2 is subtracted."
      ],
      [
       "2",
       "2 is the value of n, and the last value of m, not the number of values."
      ],
      [
       "8",
       "Correct. 16, 14, 12, 10, 8, 6, 4, 2: 8 values = 16/2, so f(n) = n/2 = O(n)."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "What does the lecture give for this algorithm?<pre>If( n &gt; 5)\n  printf(\"%d\", n);\nelse\n  for( i=0 ; i&lt;n; i=i+1)\n    printf(\"%d\", i);</pre>",
     "o": [
      [
       "Best case Ω(n), worst case O(n)",
       "The first branch is a single print, so the best case does not grow with n."
      ],
      [
       "Best case Ω(1), worst case O(n)",
       "Correct. The best case takes the branch with one print, the worst case takes the branch with the loop."
      ],
      [
       "Best case Ω(1), worst case O(n<sup>2</sup>)",
       "There is one loop only, so nothing gives n<sup>2</sup>."
      ],
      [
       "Best case Ω(n), worst case O(1)",
       "The two cases are exchanged. The worst case is the larger one."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Which order of growth is written from the slowest growth to the fastest?",
     "o": [
      [
       "log n, n, n<sup>2</sup>, n log n, 2<sup>n</sup>",
       "n log n is smaller than n<sup>2</sup>, because log n is smaller than n."
      ],
      [
       "n, log n, n log n, n<sup>2</sup>, 2<sup>n</sup>",
       "log n grows slower than n: at n = 1000 it is about 10."
      ],
      [
       "log n, √n, n, n log n, n<sup>3</sup>",
       "Correct. At n = 16x10<sup>3</sup>: about 14, 126, 16000, 224000 and 4x10<sup>12</sup>."
      ],
      [
       "1, log n, n, 2<sup>n</sup>, n<sup>3</sup>",
       "The exponential 2<sup>n</sup> grows faster than any polynomial such as n<sup>3</sup>."
      ]
     ],
     "a": 2
    },
    {
     "q": "Following the Big-Oh rules of the lecture, the best way to describe f(n) = 5n<sup>2</sup> + 100 n log n + 3000 is:",
     "o": [
      [
       "O(n<sup>2</sup>)",
       "Correct. Drop the lower-order terms 100 n log n and 3000, then the constant factor 5."
      ],
      [
       "O(5n<sup>2</sup>)",
       "The rule says to use the simplest expression of the class, so the constant factor 5 is dropped."
      ],
      [
       "O(n<sup>3</sup>)",
       "It is a true upper bound, but the rule says to use the smallest possible class."
      ],
      [
       "O(n log n)",
       "The factor 100 looks large, but for large n the term n<sup>2</sup> passes 100 n log n."
      ]
     ],
     "a": 0
    },
    {
     "q": "How many times in total are the lines of the matrix addition algorithm executed for n = 3, using f(n) = 2n<sup>2</sup> + 2n + 1?",
     "o": [
      [
       "19",
       "This is 2(9) + 1. The term 2n = 6 is missing."
      ],
      [
       "25",
       "Correct. 2(9) + 2(3) + 1 = 18 + 6 + 1 = 25: the i line 4, the j line 12 and the body 9."
      ],
      [
       "43",
       "This squares 2n: (2 * 3)<sup>2</sup> = 36. Only n is squared: 2 * 9 = 18."
      ],
      [
       "9",
       "This counts the body only. The tests of the two loop lines are steps too."
      ]
     ],
     "a": 1
    },
    {
     "q": "In a log-log chart, which line has the slope 3?",
     "o": [
      [
       "The linear function n",
       "On a log-log chart, log T = 1 * log n, so its slope is 1."
      ],
      [
       "The quadratic function n<sup>2</sup>",
       "log T = 2 log n, so its slope is 2. At n = 10<sup>10</sup> it reaches 10<sup>20</sup>."
      ],
      [
       "The cubic function n<sup>3</sup>",
       "Correct. log T = 3 log n, so the slope is 3, and the slope corresponds to the growth rate."
      ],
      [
       "The function 3n",
       "log(3n) = log 3 + log n: the constant 3 moves the line up, but its slope stays 1."
      ]
     ],
     "a": 2
    },
    {
     "q": "Two loops come one after the other: the first runs n times and the second runs log n times. The total is O(log n).",
     "o": [
      [
       "True",
       "Consecutive loops are added and the larger term stays. n is larger than log n."
      ],
      [
       "False",
       "Correct. n + log n is O(n): add the consecutive loops, then drop the lower-order term log n."
      ]
     ],
     "a": 1
    },
    {
     "q": "An O (log N) algorithm is slower than an O(N) algorithm.",
     "o": [
      [
       "True",
       "It is the other way round. In the growth table log n is the smallest order after the constant O(1)."
      ],
      [
       "False",
       "Correct. log N grows much slower than N, so the O(log N) algorithm is faster: for N = 1000 it needs about 10 steps against 1000 (L2, Growth Orders table)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Exam 2023/24, Exam 2023/24 CS205"
    }
   ]
  },
  {
   "n": 3,
   "title": "Recursion, Divide and Conquer, Recurrences and the Master Theorem",
   "notes": [
    {
     "h": "Divide and conquer: definition and applications",
     "pts": [
      "<b>Divide and conquer</b> is a <b>general algorithm design paradigm</b> with three steps:<br><b>Divide:</b> divide the input data S in two or more <b>disjoint subsets</b> S1, S2, …<br><b>Conquer:</b> solve the subproblems <b>recursively</b>.<br><b>Combine:</b> combine the solutions for S1, S2, … into a solution for S.",
      "<b>Base case:</b> the base case for the recursion are subproblems of <b>constant size</b>. They are solved directly, without another call.",
      "<b>Analysis</b> can be done using <b>recurrence equations</b>: an equation that gives T(n) by means of T of a smaller size.",
      "<b>Applications</b> (slide list): (1) Binary Search. (2) Merge Sort. (3) Quick Sort. (4) Finding Max. and Min. (5) Strassen's Matrix Multiplication.",
      "<b>Strassen</b> against the ordinary method: the three nested loops cost O(n<sup>3</sup>). Strassen splits each matrix into four blocks and needs 7 half-size multiplications, so T(n) = 7T(n/2) + n<sup>2</sup> = O(n<sup>2.81</sup>) ‡.",
      "<b>Finding max and min:</b> split the array into two halves, find the max and min of each half recursively, then compare the two maxima and the two minima (2 comparisons). T(n) = 2T(n/2) + 2 = O(n) ‡."
     ]
    },
    {
     "h": "Advantages and disadvantages of divide and conquer",
     "pts": [
      "<b>Advantage 1, solving difficult problems:</b> it is a tool for solving difficult problems conceptually, e.g. the <b>Tower of Hanoi</b> puzzle. It requires a way of breaking the problem into sub-problems, solving all of them as individual cases, then combining them to the original problem.",
      "<b>Advantage 2, algorithm efficiency:</b> it often helps in the discovery of efficient algorithms. It is the key to algorithms like Quick Sort and Merge Sort.",
      "<b>Advantage 3, parallelism:</b> used in <b>multi-processor</b> machines with shared memory. The communication of data between processors does not need to be planned in advance, because distinct sub-problems can be executed on different processors.",
      "<b>Advantage 4, memory access:</b> these algorithms naturally make an efficient use of <b>memory caches</b>: the subproblems are small enough to be solved in cache, without using the slower main memory. The slide says: any algorithm that uses cache efficiently is called <b>cache oblivious</b>. (Precisely: it uses the cache well <b>without knowing the cache size</b> ‡.)",
      "<b>Disadvantage 1, overhead:</b> dividing the problem and then combining the solutions can require additional time and resources. It can be significant for problems that are already relatively small or that have a simple solution.",
      "<b>Disadvantage 2, complexity:</b> dividing a problem can increase the complexity of the overall solution, particularly when the subproblems are <b>interdependent</b> and must be solved in a specific order.",
      "<b>Disadvantage 3, difficulty of implementation:</b> some problems are difficult to divide into smaller subproblems, or require a complex algorithm to do so.",
      "<b>Disadvantage 4, memory limitations:</b> with large data sets, the memory needed for storing the <b>intermediate results</b> of the subproblems can become a limiting factor."
     ]
    },
    {
     "h": "Recurrence relations: three methods, and Example 1: T(n) = T(n-1) + 1",
     "pts": [
      "<b>Three methods</b> to solve a recurrence: (1) <b>Recursion tree</b>. (2) <b>Backward substitution</b>. (3) <b>Master theorem</b>.",
      "<b>How to write the recurrence from code:</b> put the cost beside every line. A simple statement = 1, a loop = its count, a recursive call <code>Test(n-1)</code> = T(n-1). Add them. The case with no call gives the initial condition.",
      "<b>Example 1</b> (code above): print n costs 1 and the call costs T(n-1):<br>T(n) = 1 when n = 0, and T(n) = T(n-1) + 1 when n &gt; 0.",
      "<b>Recursion tree, n = 3:</b> Test(3) prints 3 and calls Test(2), which prints 2 and calls Test(1), which prints 1 and calls Test(0), which stops (X). <b>Number of calls = 4 = n + 1</b>, so f(n) = O(n).",
      "<b>Backward substitution:</b><br>T(n) = T(n-1) + 1, and T(n-1) = T(n-2) + 1<br>T(n) = [T(n-2) + 1] + 1 = T(n-2) + 2<br>T(n) = [T(n-3) + 1] + 2 = T(n-3) + 3<br>… continue for k times<br><b>T(n) = T(n-k) + k</b>   (1)<br>Assume n - k = 0, so k = n. Then T(n) = T(0) + n.<br>With T(0) = 0: <b>T(n) = n, O(n)</b>.",
      "The slides use T(0) = 1 in the definition and T(0) = 0 in the substitution. With T(0) = 1 the result is n + 1 (the number of calls). The Big O is O(n) in both ‡."
     ],
     "code": "Algorithm Test(n)          // T(n)\n{\n  if n > 0 then\n  {\n    Print n;               // 1\n    Test(n-1);             // T(n-1)\n  }\n}",
     "fig": [
      "al-3-subst"
     ],
     "figAt": {
      "al-3-subst": 4
     },
     "figH": {
      "al-3-subst": "Backward substitution, one replacement at a time"
     }
    },
    {
     "h": "Example 2: T(n) = T(n-1) + 2n + 2",
     "pts": [
      "<b>Costs</b> (code above): 1 + (n+1) + n + T(n-1), so<br>T(n) = 1 when n = 0, and <b>T(n) = T(n-1) + 2n + 2</b> when n &gt; 0.",
      "The counts n+1 and n fit a loop with <code>i &lt;= n</code>. With <code>i &lt; n</code>, as printed, they are n and n-1, so the sum is T(n-1) + 2n. The Big O does not change ‡.",
      "<b>Recursion tree:</b> T(n) does n work and calls T(n-1), which does n-1 work, … down to 2, 1, and T(0) stops. Total work:<br>f(n) = 1 + 2 + … + n = <b>n(n+1)/2</b>, so f(n) = <b>O(n<sup>2</sup>)</b>.<br>(The slide calls this sum the number of calls. The calls are n+1; the sum is the <b>work</b> of all of them ‡.)",
      "<b>Backward substitution:</b><br>T(n) = T(n-1) + 2n + 2, with T(n-1) = T(n-2) + 2(n-1) + 2<br>T(n) = [T(n-2) + 2(n-1) + 2] + 2n + 2 = T(n-2) + 4n + 2<br>T(n) = [T(n-3) + 2(n-2) + 2] + 4n + 2 = T(n-3) + 6n<br>… continue for k times<br><b>T(n) = T(n-k) + 2kn + C</b>   (1)<br>n - k = 0, so k = n: T(n) = T(0) + 2n<sup>2</sup> + C, T(0) = 1<br>T(n) = 2n<sup>2</sup> + C + 1, <b>O(n<sup>2</sup>)</b>.",
      "<b>Exact value</b> ‡: the C of the slide is not a constant, it is k(3-k). At k = n: T(n) = 1 + 2n<sup>2</sup> + 3n - n<sup>2</sup> = <b>n<sup>2</sup> + 3n + 1</b>. Check: T(1) = 5, T(2) = 11, T(3) = 19. The Big O is the same."
     ],
     "code": "Algorithm Test(n)             // T(n)\n{\n  if n > 0 then               // 1\n  {\n    for (i=1; i<n; i=i+1)     // n+1\n    {\n      print n;                // n\n    }\n    Test(n-1);                // T(n-1)\n  }\n}"
    },
    {
     "h": "Example 3: T(n) = T(n-1) + log n",
     "pts": [
      "<b>Costs</b> (code above): <code>i=i*2</code> makes the loop run log<sub>2</sub> n times. The slide writes<br>T(n) = 1 when n = 0, and <b>T(n) = T(n-1) + log<sub>2</sub> n + 1</b> when n &gt; 0.<br>(Counting both loop lines gives 2 log<sub>2</sub> n + 1, the same Big O ‡.)",
      "<b>Recursion tree:</b> the levels cost log n, log(n-1), log(n-2), …, log 2, log 1, then T(0) stops:<br>f(n) = log 1 + log 2 + log 3 + … + log n = log(1·2·3·…·n) = <b>log(n!)</b><br>Therefore f(n) = <b>O(n log n)</b>.",
      "<b>Why log(n!) = O(n log n):</b> each of the n terms is at most log n, so the sum is at most n log n ‡. Example n = 8: the sum is 15.3 and 8 · log<sub>2</sub> 8 = 24.",
      "<b>Backward substitution:</b><br>T(n) = [T(n-2) + log(n-1) + 1] + log n + 1<br>T(n) = T(n-2) + log n + log(n-1) + 2<br>T(n) = T(n-3) + log n + log(n-1) + log(n-2) + 3<br>… continue for k times, then k = n:<br>T(n) = T(0) + log(n!) + n, with T(0) = 1<br><b>T(n) = O(n log n)</b>.",
      "<b>Slips on this slide</b> ‡: the third line writes log(n-3) where log(n-2) is right, and it prints log(n!) = log(n log n). The right fact is log(n!) = O(n log n)."
     ],
     "code": "Algorithm Test(n)             // T(n)\n{\n  if n > 0 then               // 1\n  {\n    for (i=1; i<n; i=i*2)     // log2 n\n    {\n      print n;                // log2 n\n    }\n    Test(n-1);                // T(n-1)\n  }\n}"
    },
    {
     "h": "Example 4: T(n) = 2T(n-1) + 1",
     "pts": [
      "<b>Costs</b> (code above): one print and <b>two</b> calls:<br>T(n) = 1 when n = 0, and <b>T(n) = 2T(n-1) + 1</b> when n &gt; 0.",
      "<b>Recursion tree:</b> level 0 has 1 = 2<sup>0</sup> call, level 1 has 2 = 2<sup>1</sup>, level 2 has 4 = 2<sup>2</sup>, …, the last level k has 2<sup>k</sup> calls T(0).<br>f(n) = 2<sup>0</sup> + 2<sup>1</sup> + 2<sup>2</sup> + … + 2<sup>k</sup> = 2<sup>k+1</sup> - 1. With k = n: f(n) = <b>2<sup>n+1</sup> - 1 = O(2<sup>n</sup>)</b>.",
      "<b>Hint on the slide</b> (geometric series): \\(a + ar + ar^2 + \\dots + ar^k = \\frac{a(r^{k+1}-1)}{r-1}\\). With a = 1 and r = 2 it is 2<sup>k+1</sup> - 1.",
      "<b>Backward substitution:</b><br>T(n) = 2[2T(n-2) + 1] + 1 = 2<sup>2</sup>T(n-2) + 2 + 1<br>T(n) = 2<sup>2</sup>[2T(n-3) + 1] + 2 + 1 = 2<sup>3</sup>T(n-3) + 2<sup>2</sup> + 2 + 1<br>… continue for k times<br>T(n) = 2<sup>k</sup>T(n-k) + 1 + 2 + 2<sup>2</sup> + … + 2<sup>k-1</sup><br><b>T(n) = 2<sup>k</sup>T(n-k) + 2<sup>k</sup> - 1</b>   (1)<br>k = n and T(0) = 1: T(n) = 2<sup>n</sup> + 2<sup>n</sup> - 1 = <b>2<sup>n+1</sup> - 1, O(2<sup>n</sup>)</b>.",
      "<b>Check:</b> T(1) = 3, T(2) = 7, T(3) = 15, T(4) = 31.",
      "<b>Slips on these slides</b> ‡: the tree labels the second child T(n-2) (both children are T(n-1)), and the third step prints 2<sup>3</sup>T(n-2) (it is 2<sup>3</sup>T(n-3))."
     ],
     "code": "Algorithm Test(n)       // T(n)\n{\n  if n > 0 then\n  {\n    print n;            // 1\n    test(n-1);          // T(n-1)\n    test(n-1);          // T(n-1)\n  }\n}",
     "fig": [
      "al-3-tree"
     ],
     "figAt": {
      "al-3-tree": 1
     },
     "figH": {
      "al-3-tree": "Grow the recursion tree of all four examples"
     }
    },
    {
     "h": "Conclusions, and the master theorem for decreasing functions",
     "pts": [
      "<b>Conclusions from the previous examples</b> are in the table above. The size decreases by subtraction: n-1 or n-2.",
      "<b>Master theorem for decreasing functions:</b> let <b>T(n) = aT(n-b) + f(n)</b>, a &gt; 0, b &gt; 0, f(n) = n<sup>k</sup>. Three cases:<br>(1) a &lt; 1: O(n<sup>k</sup>) = O(f(n))<br>(2) a = 1: O(n<sup>k+1</sup>) = O(n · f(n))<br>(3) a &gt; 1: O(n<sup>k</sup> a<sup>n/b</sup>) = O(f(n) · a<sup>n/b</sup>)",
      "The slide writes k &gt;= 1, but its own examples use f(n) = 1 = n<sup>0</sup>, so the condition must be <b>k &gt;= 0</b> ‡.",
      "<b>Worked, case 2:</b> T(n) = T(n-1) + n<sup>2</sup>: a = 1, f(n) = n<sup>2</sup>, so O(n · n<sup>2</sup>) = <b>O(n<sup>3</sup>)</b>.<br><b>Worked, case 3:</b> T(n) = 2T(n-2) + n: a = 2, b = 2, f(n) = n, so <b>O(n 2<sup>n/2</sup>)</b>.",
      "<b>T(n) = T(n-2) + 1:</b> there are n/2 calls with O(1) work each, so O(n). The slide writes (n/2)·O(n) = O(n); it means (n/2)·O(1) ‡.",
      "For T(n) = 2T(n-1) + n the rule gives O(n 2<sup>n</sup>). This is a correct upper bound and the expected answer. The exact growth is smaller: T(n) stays below 3 · 2<sup>n</sup> when T(0) = 1 ‡."
     ],
     "table": [
      [
       "Recurrence",
       "Big O",
       "Case"
      ],
      [
       "T(n) = T(n-1) + 1",
       "O(n)",
       "a = 1"
      ],
      [
       "T(n) = T(n-1) + n",
       "O(n<sup>2</sup>)",
       "a = 1"
      ],
      [
       "T(n) = T(n-1) + log n",
       "O(n log n)",
       "a = 1"
      ],
      [
       "T(n) = T(n-1) + n<sup>2</sup>",
       "O(n<sup>3</sup>)",
       "a = 1"
      ],
      [
       "T(n) = T(n-2) + 1",
       "O(n)",
       "a = 1"
      ],
      [
       "T(n) = 2T(n-1) + 1",
       "O(2<sup>n</sup>)",
       "a &gt; 1"
      ],
      [
       "T(n) = 3T(n-1) + 1",
       "O(3<sup>n</sup>)",
       "a &gt; 1"
      ],
      [
       "T(n) = 2T(n-1) + n",
       "O(n 2<sup>n</sup>)",
       "a &gt; 1"
      ],
      [
       "T(n) = 2T(n-2) + n",
       "O(n 2<sup>n/2</sup>)",
       "a &gt; 1"
      ]
     ],
     "fig": [
      "al-3-dec"
     ],
     "figAt": {
      "al-3-dec": 1
     },
     "figH": {
      "al-3-dec": "Size goes down by subtraction: pick a, b and f(n)"
     }
    },
    {
     "h": "Master theorem for dividing functions: the rule",
     "pts": [
      "Let <b>T(n) = aT(n/b) + f(n)</b>, with a &gt;= 1, b &gt; 1 and <b>f(n) = n<sup>k</sup> log<sup>p</sup> n</b>.<br>a = number of subproblems, n/b = size of each one, f(n) = the extra work (divide and combine).",
      "<b>Method, 4 steps:</b> (1) Read a and b. (2) Write f(n) as n<sup>k</sup> log<sup>p</sup> n and read k and p. (3) Find \\(\\log_b a\\). (4) Compare \\(\\log_b a\\) with k and use the case in the table above.",
      "<b>Meaning:</b> case 1, the subproblems win. Case 2, both sides are equal, so a log factor is added. Case 3, the extra work f(n) wins ‡.",
      "<b>Reading p:</b> no log means p = 0. <code>log n</code> on top gives p = 1, <code>log² n</code> gives p = 2. Under the fraction line p is negative: n / log n has p = -1 and n / log<sup>2</sup> n has p = -2.",
      "<b>Hint on the slide:</b> log<sub>2</sub>(2) = 1, log<sub>2</sub>(2<sup>k</sup>) = k, log<sub>2</sub>(1) = 0. So a = 1 always gives \\(\\log_b 1 = 0\\).",
      "The slide writes k &gt;= 1, but its examples use k = 0, so read it as <b>k &gt;= 0</b> ‡.",
      "<b>Case 3 with p &lt; 0:</b> the slides give O(n<sup>k</sup>). Write this in the exam. It is a true upper bound; the exact growth is n<sup>k</sup> log<sup>p</sup> n, a little smaller ‡."
     ],
     "table": [
      [
       "Case",
       "p",
       "Big O"
      ],
      [
       "1: \\(\\log_b a > k\\)",
       "any",
       "\\(O(n^{\\log_b a})\\)"
      ],
      [
       "2: \\(\\log_b a = k\\)",
       "p &gt; -1",
       "\\(O(n^k \\log^{p+1} n)\\)"
      ],
      [
       "2: \\(\\log_b a = k\\)",
       "p = -1",
       "\\(O(n^k \\log\\log n)\\)"
      ],
      [
       "2: \\(\\log_b a = k\\)",
       "p &lt; -1",
       "\\(O(n^k)\\)"
      ],
      [
       "3: \\(\\log_b a < k\\)",
       "p &gt;= 0",
       "\\(O(n^k \\log^p n)\\)"
      ],
      [
       "3: \\(\\log_b a < k\\)",
       "p &lt; 0",
       "\\(O(n^k)\\)"
      ]
     ],
     "fig": [
      "al-3-cases"
     ],
     "figAt": {
      "al-3-cases": 2
     },
     "figH": {
      "al-3-cases": "Three cases, three trees: which level wins?"
     }
    },
    {
     "h": "Master theorem: the 17 solved examples",
     "pts": [
      "The table above has all the examples of the slides: <b>5 on case 1, 7 on case 2, 5 on case 3</b>. The third column is \\(\\log_b a\\). Cover the last column and solve them yourself.",
      "<b>Case 1 in full:</b> T(n) = 8T(n/2) + n<sup>2</sup>. a = 8, b = 2, log<sub>2</sub> 8 = 3. f(n) = n<sup>2</sup>, so k = 2, p = 0. 3 &gt; 2, case 1: <b>O(n<sup>3</sup>)</b>. (The slide prints \"n = n^2\" here; f(n) is n<sup>2</sup> ‡.)",
      "<b>Case 2 in full:</b> T(n) = 4T(n/2) + (n log n)<sup>2</sup>. log<sub>2</sub> 4 = 2. f(n) = n<sup>2</sup> log<sup>2</sup> n, so k = 2, p = 2. Equal and p &gt; -1: O(n<sup>2</sup> log<sup>2+1</sup> n) = <b>O(n<sup>2</sup> log<sup>3</sup> n)</b>. The square goes on n <b>and</b> on the log.",
      "<b>Case 2, the two special ones:</b> n / log n has p = -1, so <b>O(n log log n)</b>. n / log<sup>2</sup> n has p = -2, so <b>O(n)</b>. Do not use p + 1 when p is -1 or less.",
      "<b>Case 3 in full:</b> T(n) = 2T(n/2) + n<sup>2</sup> log n. log<sub>2</sub> 2 = 1. k = 2, p = 1. 1 &lt; 2 and p &gt;= 0: <b>O(n<sup>2</sup> log n)</b>. In case 3 p stays as it is, nothing is added."
     ],
     "table": [
      [
       "Case",
       "T(n)",
       "log",
       "k",
       "p",
       "Big O"
      ],
      [
       "1",
       "2T(n/2) + 1",
       "1",
       "0",
       "0",
       "O(n)"
      ],
      [
       "1",
       "4T(n/2) + 1",
       "2",
       "0",
       "0",
       "O(n<sup>2</sup>)"
      ],
      [
       "1",
       "4T(n/2) + n",
       "2",
       "1",
       "0",
       "O(n<sup>2</sup>)"
      ],
      [
       "1",
       "8T(n/2) + n<sup>2</sup>",
       "3",
       "2",
       "0",
       "O(n<sup>3</sup>)"
      ],
      [
       "1",
       "16T(n/2) + n<sup>2</sup>",
       "4",
       "2",
       "0",
       "O(n<sup>4</sup>)"
      ],
      [
       "2",
       "T(n/2) + 1",
       "0",
       "0",
       "0",
       "O(log n)"
      ],
      [
       "2",
       "2T(n/2) + n",
       "1",
       "1",
       "0",
       "O(n log n)"
      ],
      [
       "2",
       "2T(n/2) + n log n",
       "1",
       "1",
       "1",
       "O(n log<sup>2</sup> n)"
      ],
      [
       "2",
       "4T(n/2) + n<sup>2</sup>",
       "2",
       "2",
       "0",
       "O(n<sup>2</sup> log n)"
      ],
      [
       "2",
       "4T(n/2) + (n log n)<sup>2</sup>",
       "2",
       "2",
       "2",
       "O(n<sup>2</sup> log<sup>3</sup> n)"
      ],
      [
       "2",
       "2T(n/2) + n/log n",
       "1",
       "1",
       "-1",
       "O(n log log n)"
      ],
      [
       "2",
       "2T(n/2) + n/log<sup>2</sup> n",
       "1",
       "1",
       "-2",
       "O(n)"
      ],
      [
       "3",
       "T(n/2) + n",
       "0",
       "1",
       "0",
       "O(n)"
      ],
      [
       "3",
       "2T(n/2) + n<sup>2</sup>",
       "1",
       "2",
       "0",
       "O(n<sup>2</sup>)"
      ],
      [
       "3",
       "2T(n/2) + n<sup>2</sup> log n",
       "1",
       "2",
       "1",
       "O(n<sup>2</sup> log n)"
      ],
      [
       "3",
       "4T(n/2) + n<sup>3</sup> log<sup>2</sup> n",
       "2",
       "3",
       "2",
       "O(n<sup>3</sup> log<sup>2</sup> n)"
      ],
      [
       "3",
       "2T(n/2) + n<sup>2</sup>/log n",
       "1",
       "2",
       "-1",
       "O(n<sup>2</sup>)"
      ]
     ],
     "fig": [
      "al-3-master"
     ],
     "figAt": {
      "al-3-master": 0
     },
     "figH": {
      "al-3-master": "Master theorem solver: 17 examples, the sheet and the final"
     }
    },
    {
     "h": "From words to a recurrence (Sheet 3, question 9)",
     "pts": [
      "<b>The question:</b> for each algorithm, write a recurrence showing how T(N) depends on the running time of a smaller instance, then determine the big oh. The May 2026 final asked the same kind with new numbers.",
      "<b>Dictionary:</b> \"solving <b>two</b> sub-problems\" gives a = 2. \"of size <b>N/2</b>\" gives b = 2. Extra work: \"constant time c\" is c (k = 0), \"a <b>linear</b> amount\" is cN (k = 1), \"a <b>quadratic</b> amount\" is cN<sup>2</sup> (k = 2). A constant factor c does not change the Big O.",
      "<b>Algorithm 1:</b> divides into 2 sub-problems of size N/2 and combines the results in time c.<br>T(n) = 2T(n/2) + c. log<sub>2</sub> 2 = 1, k = 0, p = 0. 1 &gt; 0, case 1: <b>O(n)</b>.",
      "<b>Algorithm 2:</b> solves <b>one</b> sub-problem of size N/2 and takes some n/log<sup>2</sup>(n) time of extra work.<br>T(n) = T(n/2) + n/log<sup>2</sup> n. log<sub>2</sub> 1 = 0, k = 1, p = -2. 0 &lt; 1 and p &lt; 0, case 3: <b>O(n)</b>.<br>If log<sup>2</sup>(n) is read as log to the base 2, then p = -1 and the answer is still O(n). <b>Write O(n)</b>, the answer of the slides' rule. The exact growth is n/log<sup>2</sup> n, a little smaller ‡.",
      "<b>Algorithm 3:</b> solves two sub-problems of size N/2 and performs a linear amount (cN) of extra work.<br>T(n) = 2T(n/2) + n. log<sub>2</sub> 2 = 1, k = 1, p = 0. Equal, case 2: <b>O(n log n)</b>. This is the recurrence of merge sort.",
      "The solved sheet gives the three recurrences but leaves the big oh as <b>????</b>. The three answers here are by the slides' rule, and were also checked by computing T(n) for large n.",
      "<b>If the words and the symbol disagree</b> (for example \"quadratic\" beside \"cN\"), write the recurrence you used in a clear line, solve it, and add one line for the other reading."
     ]
    },
    {
     "h": "Factorial: recursive algorithm and its recurrence",
     "pts": [
      "<b>Recursive definition:</b> f(n) = f(n-1) · n for n &gt;= 1, and f(0) = 1. (The slide adds \"for n = 1\" beside f(0) = 1; the base case is n = 0 ‡.)",
      "<b>Trace of F(3):</b> going down: F(3) = 3 · F(2), F(2) = 2 · F(1), F(1) = 1 · F(0), F(0) = 1. Coming back: F(1) = 1 · 1 = 1, F(2) = 2 · 1 = 2, <b>F(3) = 3 · 2 = 6</b>.",
      "<b>Input size</b> = n. <b>Basic operation</b> = multiplication. <b>Initial condition:</b> at n = 0, T(0) = 0 (no multiplication when n = 0). <b>Recurrence:</b> T(n) = T(n-1) + 1, T(0) = 0.",
      "<b>Backward substitution:</b><br>T(n) = T(n-1) + 1<br>= (T(n-2) + 1) + 1 = T(n-2) + 2<br>= (T(n-3) + 1) + 2 = T(n-3) + 3<br>… = T(n-i) + i = T(0) + n = <b>n</b><br>So n! needs n multiplications: <b>O(n)</b>.",
      "Do not mix the <b>value</b> of n! with its <b>time</b>: the value grows like O(n!), but computing it takes only n multiplications."
     ],
     "code": "ALGORITHM F(n)\n  //Computes n! recursively\n  //Input: A nonnegative integer n\n  //Output: The value of n!\n  if n = 0 return 1\n  else return F(n-1) * n",
     "fig": [
      "al-3-fact"
     ],
     "figAt": {
      "al-3-fact": 1
     },
     "figH": {
      "al-3-fact": "Factorial: down to 1, then multiply on the way back"
     }
    },
    {
     "h": "Sheet 1, question 1: all binary strings of length n",
     "pts": [
      "<b>Task:</b> print all 2<sup>n</sup> values for a given n. For n = 3: 000, 001, 010, 011, 100, 101, 110, 111. The sheet has no printed solution; this one is ours, compiled and run (code above).",
      "<b>Idea:</b> <code>gen(a, i)</code> decides position i. Put '0' there and solve the rest (i + 1), then put '1' there and solve the rest again. <b>Base case:</b> i = n, all positions are filled, so print.",
      "<b>a) Recursion tree, n = 3</b> (left child writes 0, right child writes 1, <code>_</code> = not decided yet):<pre>i=0            ___\n         0/          \\1\ni=1     0__          1__\n       /   \\        /   \\\ni=2  00_   01_    10_   11_\n     / \\   / \\    / \\   / \\\ni=3 000 001 010 011 100 101 110 111</pre>In every node the variables are <b>i</b> and the content of <b>a</b> up to i. The bottom line (i = 3) prints.",
      "<b>Number of calls</b> = 1 + 2 + 4 + 8 = <b>15 = 2<sup>n+1</sup> - 1</b>, and 8 of them print. T(n) = 2T(n-1) + 1 = <b>O(2<sup>n</sup>)</b> calls (Example 4). Counting also the n characters of every printed line: O(n 2<sup>n</sup>) ‡.",
      "<b>b) Stack and heap</b> (table above): every call puts a <b>frame</b> on the stack with its own i and a copy of the reference a. The array itself is <b>one</b> object in the heap, shared by all the frames. (<code>new</code> creates it there.)",
      "Between the two prints: gen(i=3) returns and its frame is removed (pop). gen(i=2) continues, writes a[2] = '1' in the same array, then calls gen(i=3) again, so a new frame is pushed. The deepest stack has n + 1 = 4 gen frames above main."
     ],
     "code": "class Bin {\n  static void gen(char[] a, int i) {\n    if (i == a.length) {\n      System.out.println(new String(a));\n      return;\n    }\n    a[i] = '0';\n    gen(a, i + 1);\n    a[i] = '1';\n    gen(a, i + 1);\n  }\n  public static void main(String[] s) {\n    int n = 3;\n    char[] a = new char[n];\n    gen(a, 0);\n  }\n}",
     "table": [
      [
       "Memory",
       "printing 000",
       "printing 001"
      ],
      [
       "Stack, top",
       "gen: i = 3, a",
       "gen: i = 3, a (new frame)"
      ],
      [
       "Stack",
       "gen: i = 2, a (in its first call)",
       "gen: i = 2, a (in its second call)"
      ],
      [
       "Stack",
       "gen: i = 1, a (first call)",
       "gen: i = 1, a (first call)"
      ],
      [
       "Stack",
       "gen: i = 0, a (first call)",
       "gen: i = 0, a (first call)"
      ],
      [
       "Stack, bottom",
       "main: n = 3, a",
       "main: n = 3, a"
      ],
      [
       "Heap",
       "array {'0','0','0'}",
       "same array {'0','0','1'}"
      ]
     ],
     "fig": [
      "al-3-bin"
     ],
     "figAt": {
      "al-3-bin": 4
     },
     "figH": {
      "al-3-bin": "Binary strings: the tree, the stack and the heap together"
     }
    },
    {
     "h": "Sheet 1, questions 2 to 4: radix k strings, LIS, staircase",
     "pts": [
      "<b>Question 2, all k<sup>n</sup> values for radix k</b> (code above): the two calls become a loop over the digits d = 0 to k-1. For k = 3, n = 3 it prints 27 lines: 000, 001, 002, 010, …, 222. Calls: 1 + 3 + 9 + 27 = <b>40</b>, in general (k<sup>n+1</sup> - 1)/(k - 1). Time <b>O(k<sup>n</sup>)</b> calls.",
      "<b>Question 3, Longest Increasing Subsequence (LIS), brute force:</b> every item is <b>taken or skipped</b>, exactly like 1 or 0 in question 1, so all 2<sup>n</sup> subsets are tried. An item can be taken only if it is bigger than the last taken one.<pre>class Lis {\n  // i: item to decide, last: index of\n  // the last chosen item (-1 = none)\n  static int lis(int[] a, int i, int last) {\n    if (i == a.length) return 0;\n    int skip = lis(a, i + 1, last);\n    int take = 0;\n    if (last == -1 || a[i] &gt; a[last])\n      take = 1 + lis(a, i + 1, i);\n    return Math.max(skip, take);\n  }\n  public static void main(String[] s) {\n    int[] a = {12, 24, 9, 35, 21,\n               50, 41, 62, 82};\n    System.out.println(lis(a, 0, -1));\n  }\n}</pre>",
      "<b>Output: 6.</b> For {12, 24, 9, 35, 21, 50, 41, 62, 82} the sheet gives {12, 24, 35, 50, 62, 82}. {12, 24, 35, 41, 62, 82} has the same length 6. Time: 2<sup>9</sup> = 512 subsets, in general <b>O(2<sup>n</sup>)</b>.",
      "<b>A subsequence</b> keeps the order of the array but may skip items. It does not have to be a connected piece.",
      "<b>Question 4, staircase with hops of 1, 2 or 3:</b> the last hop came from step n-1, n-2 or n-3, so<br><b>ways(n) = ways(n-1) + ways(n-2) + ways(n-3)</b>, ways(0) = 1, ways(negative) = 0.<pre>class Stairs {\n  static int ways(int n) {\n    if (n &lt; 0) return 0;\n    if (n == 0) return 1;\n    return ways(n - 1) + ways(n - 2)\n         + ways(n - 3);\n  }\n  public static void main(String[] s) {\n    for (int n = 1; n &lt;= 6; n++)\n      System.out.print(ways(n) + \" \");\n  }\n}</pre>",
      "<b>Output: 1 2 4 7 13 24</b> for n = 1 to 6. For n = 3 the four ways are 1+1+1, 1+2, 2+1, 3. Three calls each time, so at most 3T(n-1) + 1: <b>O(3<sup>n</sup>)</b>."
     ],
     "code": "class Rad {\n  static void gen(int[] a, int i, int k) {\n    if (i == a.length) {\n      for (int d : a) System.out.print(d);\n      System.out.println();\n      return;\n    }\n    for (int d = 0; d < k; d++) {\n      a[i] = d;\n      gen(a, i + 1, k);\n    }\n  }\n  public static void main(String[] s) {\n    int k = 3, n = 3;\n    gen(new int[n], 0, k);\n  }\n}"
    },
    {
     "h": "Sheet 1, questions 5 and 6: graph colouring, cheapest path",
     "pts": [
      "<b>Brute force</b> = try all the possibilities and keep the right or the best one. It is simple and always correct, but the number of possibilities is usually exponential.",
      "<b>Question 5, graph colouring:</b> give a colour to every node so that no two adjacent nodes have the same colour, with the minimum number of colours. Try m = 1, then 2, 3, … For each m, try all m<sup>n</sup> colourings (radix m strings of length n, question 2) and check every edge. The first m that works is the answer (code above).",
      "<b>Our example graph</b> has nodes 0 to 3 and edges 0-1, 0-2, 1-2, 2-3. Output: <b>3 colours [0, 1, 2, 0]</b>. Nodes 0, 1, 2 form a triangle, so 2 colours cannot be enough. Worst case time: O(m<sup>n</sup>) colourings, each checked in O(n<sup>2</sup>).",
      "<b>Question 6, cheapest path in a matrix:</b> from the top left cell to the bottom right cell, moving in the four directions only. Try every path that does not visit a cell twice: mark the cell as seen, try the four neighbours, then unmark it (so other paths can use it).<pre>class Path {\n  static int[][] m = {{3, 1, 3},\n                      {8, 16, 2},\n                      {2, 2, 2}};\n  static int n = 3, best = 1000000;\n  static String bestPath = \"\";\n  static boolean[][] seen = new boolean[n][n];\n\n  static void go(int r, int c, int cost,\n                 String p) {\n    if (r &lt; 0 || c &lt; 0 || r == n || c == n\n        || seen[r][c]) return;\n    cost += m[r][c];\n    p += m[r][c] + \" \";\n    if (r == n - 1 &amp;&amp; c == n - 1) {\n      if (cost &lt; best) {\n        best = cost;\n        bestPath = p;\n      }\n      return;\n    }\n    seen[r][c] = true;\n    go(r, c + 1, cost, p);\n    go(r + 1, c, cost, p);\n    go(r, c - 1, cost, p);\n    go(r - 1, c, cost, p);\n    seen[r][c] = false;\n  }\n  public static void main(String[] s) {\n    go(0, 0, 0, \"\");\n    System.out.println(best + \": \" + bestPath);\n  }\n}</pre>",
      "<b>Output: 11: 3 1 3 2 2</b>, the path of the sheet: 3 + 1 + 3 + 2 + 2 = 11. Compare: 3-8-2-2-2 costs 17 and 3-1-16-2-2 costs 24. The first cell and the last cell are both counted."
     ],
     "code": "class Color {\n  static boolean ok(int[][] g, int[] c) {\n    for (int u = 0; u < c.length; u++)\n      for (int v = u + 1; v < c.length; v++)\n        if (g[u][v] == 1 && c[u] == c[v])\n          return false;\n    return true;\n  }\n  // try every colour 0..m-1 for node i\n  static boolean go(int[][] g, int[] c,\n                    int i, int m) {\n    if (i == c.length) return ok(g, c);\n    for (int k = 0; k < m; k++) {\n      c[i] = k;\n      if (go(g, c, i + 1, m)) return true;\n    }\n    return false;\n  }\n  public static void main(String[] s) {\n    int[][] g = {{0,1,1,0},\n                 {1,0,1,0},\n                 {1,1,0,1},\n                 {0,0,1,0}};\n    int m = 1;\n    int[] c = new int[g.length];\n    while (!go(g, c, 0, m)) m++;\n    System.out.println(m + \" colours \"\n        + java.util.Arrays.toString(c));\n  }\n}",
     "fig": [
      "al-3-colour",
      "al-3-path"
     ],
     "figAt": {
      "al-3-colour": 2,
      "al-3-path": 4
     },
     "figH": {
      "al-3-colour": "Colour the graph, and count all the tries",
      "al-3-path": "Brute force tries all 12 paths"
     }
    }
   ],
   "cards": [
    [
     "Divide and conquer: the three steps",
     "Divide the input into two or more disjoint subsets. Conquer: solve the subproblems recursively. Combine the solutions into a solution for S."
    ],
    [
     "What is the base case of a divide and conquer recursion?",
     "Subproblems of constant size, solved directly without another call."
    ],
    [
     "Five applications of divide and conquer",
     "Binary Search, Merge Sort, Quick Sort, Finding Max. and Min., Strassen's Matrix Multiplication."
    ],
    [
     "Four advantages of divide and conquer",
     "Solving difficult problems (Tower of Hanoi), algorithm efficiency, parallelism, memory access (cache)."
    ],
    [
     "Four disadvantages of divide and conquer",
     "Overhead, complexity (interdependent subproblems), difficulty of implementation, memory limitations."
    ],
    [
     "Three methods to solve a recurrence",
     "Recursion tree, backward substitution, master theorem."
    ],
    [
     "T(n) = T(n-1) + 1",
     "After k steps T(n-k) + k. At k = n: T(0) + n. O(n)."
    ],
    [
     "T(n) = T(n-1) + n",
     "Sum 1 + 2 + ... + n = n(n+1)/2. O(n^2)."
    ],
    [
     "T(n) = T(n-1) + log n",
     "Sum log 1 + ... + log n = log(n!). O(n log n)."
    ],
    [
     "T(n) = 2T(n-1) + 1, T(0) = 1",
     "2^(n+1) - 1. O(2^n)."
    ],
    [
     "Master theorem for decreasing functions T(n) = aT(n-b) + f(n)",
     "a < 1: O(f(n)). a = 1: O(n f(n)). a > 1: O(f(n) a^(n/b))."
    ],
    [
     "Master theorem for dividing functions: which two numbers are compared?",
     "\\(\\log_b a\\) and k, where T(n) = aT(n/b) + f(n) and f(n) = \\(n^k \\log^p n\\)."
    ],
    [
     "Dividing, case 1: log_b(a) > k",
     "\\(O(n^{\\log_b a})\\). Example: 8T(n/2) + n^2 is O(n^3)."
    ],
    [
     "Dividing, case 2: log_b(a) = k",
     "p > -1: \\(O(n^k \\log^{p+1} n)\\). p = -1: \\(O(n^k \\log\\log n)\\). p < -1: \\(O(n^k)\\)."
    ],
    [
     "Dividing, case 3: log_b(a) < k",
     "p >= 0: \\(O(n^k \\log^p n)\\). p < 0: \\(O(n^k)\\)."
    ],
    [
     "k and p of f(n) = n / log n",
     "k = 1 and p = -1. With 2T(n/2) the answer is O(n log log n)."
    ],
    [
     "Words to numbers: \"two sub-problems of size N/2, a linear amount of extra work\"",
     "T(N) = 2T(N/2) + cN: a = 2, b = 2, k = 1. O(N log N)."
    ],
    [
     "Factorial: basic operation, recurrence, result",
     "Multiplication. T(n) = T(n-1) + 1, T(0) = 0. T(n) = n, O(n)."
    ],
    [
     "Print all binary strings of length n: number of calls",
     "2^(n+1) - 1 calls, 2^n of them print. O(2^n). For n = 3: 15 calls, 8 prints."
    ],
    [
     "Recursion: what is on the stack and what is in the heap?",
     "Stack: one frame for every active call, with its own i and the reference a. Heap: the array object, only one, shared by all calls."
    ],
    [
     "Staircase with hops of 1, 2 or 3",
     "ways(n) = ways(n-1) + ways(n-2) + ways(n-3), ways(0) = 1. Values: 1, 2, 4, 7, 13, 24."
    ]
   ],
   "qa": [
    [
     "Write a recursive function to print all 2^n value for a given n. Example: given n = 3, print \"000\", \"001\", \"010\", ..., \"111\". (a) Trace your code and draw the recursion tree for n = 3. (b) Draw the stack and the heap till printing the first two values.",
     "Each call decides one position: 0 first, then 1.\n\nstatic void gen(char[] a, int i) {\n  if (i == a.length) {\n    System.out.println(new String(a));\n    return;\n  }\n  a[i] = '0';\n  gen(a, i + 1);\n  a[i] = '1';\n  gen(a, i + 1);\n}\n\nStart with gen(new char[3], 0).\n\n(a) Tree: gen(i=0) calls gen(i=1) twice (a = 0__ and 1__). Each of them calls gen(i=2) twice (00_, 01_, 10_, 11_), and each of these calls gen(i=3) twice, which prints: 000, 001, 010, 011, 100, 101, 110, 111. Total 1 + 2 + 4 + 8 = 15 calls.\n\n(b) When 000 is printed, the stack from bottom to top is: main (n = 3, a), gen i=0, gen i=1, gen i=2, gen i=3. The heap holds one array {0,0,0}. Then gen i=3 returns (pop), gen i=2 writes a[2] = 1 and calls gen i=3 again (push). When 001 is printed the stack has the same 5 frames and the heap holds the same array, now {0,0,1}.\n\nTime: T(n) = 2T(n-1) + 1 = O(2^n) calls.",
     "Sheet 1"
    ],
    [
     "Write a recursive function to print all k^n value for a given radix k and n. Example: given k = 3 and n = 3, print \"000\", \"001\", \"002\", \"010\", ..., \"222\".",
     "Use a loop over the k digits instead of two calls.\n\nstatic void gen(int[] a, int i, int k) {\n  if (i == a.length) {\n    for (int d : a) System.out.print(d);\n    System.out.println();\n    return;\n  }\n  for (int d = 0; d < k; d++) {\n    a[i] = d;\n    gen(a, i + 1, k);\n  }\n}\n\nStart with gen(new int[n], 0, k). For k = 3 and n = 3 it prints 27 lines from 000 to 222 and makes 1 + 3 + 9 + 27 = 40 calls. T(n) = kT(n-1) + work, so O(k^n) calls.",
     "Sheet 1"
    ],
    [
     "Given an array of integers, find the length of the Longest Increasing Subsequence (LIS) by brute force. Example: {12, 24, 9, 35, 21, 50, 41, 62, 82} gives 6.",
     "Every item is taken or skipped, like the bits 1 and 0 of question 1. An item may be taken only if it is bigger than the last taken item.\n\n// i: item to decide, last: index of\n// the last chosen item (-1 = none)\nstatic int lis(int[] a, int i, int last) {\n  if (i == a.length) return 0;\n  int skip = lis(a, i + 1, last);\n  int take = 0;\n  if (last == -1 || a[i] > a[last])\n    take = 1 + lis(a, i + 1, i);\n  return Math.max(skip, take);\n}\n\nCall lis(a, 0, -1). The result is 6, for example {12, 24, 35, 50, 62, 82}. All 2^n subsets may be tried, so the time is O(2^n).",
     "Sheet 1"
    ],
    [
     "A child is running up a staircase with n steps and can hop either 1 step, 2 steps, or 3 steps at a time. Implement a method to count how many possible ways the child can run up the stairs.",
     "The last hop starts from step n-1, n-2 or n-3, so add the ways of the three.\n\nstatic int ways(int n) {\n  if (n < 0) return 0;\n  if (n == 0) return 1;\n  return ways(n - 1) + ways(n - 2)\n       + ways(n - 3);\n}\n\nBase cases: ways(0) = 1 and ways of a negative number = 0. Results for n = 1 to 6: 1, 2, 4, 7, 13, 24. Three calls in every call, so O(3^n).",
     "Sheet 1"
    ],
    [
     "Write a program to find the minimum number of colors needed for a given graph so that no two adjacent nodes have the same color (brute force).",
     "Try m = 1, 2, 3, ... colours. For each m, generate all m^n colourings recursively and test every edge.\n\nstatic boolean ok(int[][] g, int[] c) {\n  for (int u = 0; u < c.length; u++)\n    for (int v = u + 1; v < c.length; v++)\n      if (g[u][v] == 1 && c[u] == c[v])\n        return false;\n  return true;\n}\n// try every colour 0..m-1 for node i\nstatic boolean go(int[][] g, int[] c,\n                  int i, int m) {\n  if (i == c.length) return ok(g, c);\n  for (int k = 0; k < m; k++) {\n    c[i] = k;\n    if (go(g, c, i + 1, m)) return true;\n  }\n  return false;\n}\n\nIn main: int m = 1; while (!go(g, c, 0, m)) m++; then m is the answer. For the graph 0-1, 0-2, 1-2, 2-3 the answer is 3, because 0, 1, 2 form a triangle. Time: m^n colourings, each checked in O(n^2).",
     "Sheet 1"
    ],
    [
     "Given an n x n matrix where each cell has a cost, moving in the four basic directions only, find the path from the top left cell to the bottom right cell with minimal cost. Matrix: 3 1 3 / 8 16 2 / 2 2 2.",
     "Try all paths that do not repeat a cell. go(r, c, cost, p): stop if outside the matrix or already seen; add the cost of the cell; if it is the last cell, keep the path when it is cheaper than the best; otherwise mark the cell as seen, call the four neighbours, then unmark it.\n\nstatic void go(int r, int c, int cost,\n               String p) {\n  if (r < 0 || c < 0 || r == n || c == n\n      || seen[r][c]) return;\n  cost += m[r][c];\n  p += m[r][c] + \" \";\n  if (r == n - 1 && c == n - 1) {\n    if (cost < best) {\n      best = cost;\n      bestPath = p;\n    }\n    return;\n  }\n  seen[r][c] = true;\n  go(r, c + 1, cost, p);\n  go(r + 1, c, cost, p);\n  go(r, c - 1, cost, p);\n  go(r - 1, c, cost, p);\n  seen[r][c] = false;\n}\n\nResult: 3-1-3-2-2 with cost 11. The other short ones are 3-8-2-2-2 = 17 and 3-1-16-2-2 = 24. The time is exponential, because the number of paths is.",
     "Sheet 1"
    ],
    [
     "For each algorithm write a recurrence relation and determine big oh. (1) Divides into 2 sub-problems of size N/2 and combines in time c. (2) Solves one sub-problem of size N/2 and takes n/log^2(n) extra work. (3) Solves two sub-problems of size N/2 with a linear amount of extra work.",
     "(1) T(n) = 2T(n/2) + c. a = 2, b = 2, log2(2) = 1, k = 0. 1 > 0, case 1: O(n).\n\n(2) T(n) = T(n/2) + n/log^2(n). a = 1, b = 2, log2(1) = 0, k = 1, p = -2. 0 < 1 and p < 0, case 3: O(n).\n\n(3) T(n) = 2T(n/2) + n. log2(2) = 1 = k, p = 0, case 2: O(n log n).\n\nThe solution of the sheet writes the recurrences only and leaves the big oh open; the big oh here follows the master theorem of the slides.",
     "Sheet 3"
    ],
    [
     "Solve T(n) = T(n-1) + 2n + 2, T(0) = 1 by backward substitution.",
     "T(n) = T(n-1) + 2n + 2\nT(n) = [T(n-2) + 2(n-1) + 2] + 2n + 2 = T(n-2) + 4n + 2\nT(n) = [T(n-3) + 2(n-2) + 2] + 4n + 2 = T(n-3) + 6n\nAfter k times: T(n) = T(n-k) + 2kn + C\nAssume n - k = 0, so k = n: T(n) = T(0) + 2n^2 + C\nT(n) = O(n^2).\n\nThe slide keeps C as a constant. Exactly, T(n) = n^2 + 3n + 1 ‡, for example T(2) = 11. The Big O is the same.",
     "Lecture example"
    ],
    [
     "State the master theorem for dividing functions and use it on T(n) = 4T(n/2) + (n log n)^2 and T(n) = 2T(n/2) + n/log n.",
     "Let T(n) = aT(n/b) + f(n), a >= 1, b > 1, f(n) = n^k log^p n. Compare log_b(a) with k.\nCase 1, log_b(a) > k: O(n^(log_b a)).\nCase 2, log_b(a) = k: p > -1 gives O(n^k log^(p+1) n), p = -1 gives O(n^k log log n), p < -1 gives O(n^k).\nCase 3, log_b(a) < k: p >= 0 gives O(n^k log^p n), p < 0 gives O(n^k).\n\nFirst: log2(4) = 2, k = 2, p = 2, case 2: O(n^2 log^3 n).\nSecond: log2(2) = 1, k = 1, p = -1, case 2: O(n log log n).",
     "Lecture example"
    ],
    [
     "Give the advantages and disadvantages of divide and conquer.",
     "Advantages: (1) Solving difficult problems, like Tower of Hanoi, by breaking them into sub-problems. (2) Algorithm efficiency: it is the key to Quick Sort and Merge Sort. (3) Parallelism: distinct sub-problems can be executed on different processors. (4) Memory access: small subproblems are solved in the cache without the slower main memory.\n\nDisadvantages: (1) Overhead of dividing and combining, significant for small or simple problems. (2) Complexity, when the subproblems are interdependent. (3) Difficulty of implementation: some problems are difficult to divide. (4) Memory limitations: storing intermediate results of large data sets."
    ]
   ],
   "quiz": [
    {
     "q": "Algorithm 1 solves problems of size N by recursively dividing them into 2 sub-problems of size N/2 and combining the results in time c (where c is some constant). Its big oh is:",
     "o": [
      [
       "O(n)",
       "Correct. T(n) = 2T(n/2) + c: log base 2 of 2 is 1, k = 0, and 1 is bigger, so case 1 gives n to the power 1."
      ],
      [
       "O(log n)",
       "This is the result of one sub-problem, T(n/2) + c, as in binary search. Here there are two."
      ],
      [
       "O(n log n)",
       "This needs linear extra work, 2T(n/2) + n. Combining here takes only constant time."
      ],
      [
       "O(1)",
       "Only the combining step is constant. The recursion makes about 2n calls in total."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "Algorithm 2 solves problems of size N by solving one sub-problem of size N/2 and performing some processing taking some n/log<sup>2</sup>(n) time of extra work. With the master theorem of the slides, its big oh is:",
     "o": [
      [
       "O(n log log n)",
       "This belongs to case 2 with p = -1. Here log base 2 of 1 is 0, which is not equal to k = 1."
      ],
      [
       "O(log n)",
       "This is T(n/2) + 1. The extra work here is almost linear, not constant."
      ],
      [
       "O(n)",
       "Correct. a = 1 so the logarithm is 0, k = 1, p = -2. 0 &lt; 1 with p &lt; 0 is case 3: O(n to the power k)."
      ],
      [
       "O(n log n)",
       "This would need two sub-problems with linear work. One sub-problem of half the size adds no log factor here."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "Algorithm 3 solves problems of size N by solving two sub-problems of size N/2 and performing a linear amount (i.e, cN where c is some constant) of extra work. Its big oh is:",
     "o": [
      [
       "O(n)",
       "O(n) is the answer when the extra work is constant. Linear work at every one of the log n levels costs more."
      ],
      [
       "O(n log n)",
       "Correct. log base 2 of 2 = 1 = k and p = 0, so case 2 adds one log factor. Merge sort has the same recurrence."
      ],
      [
       "O(n<sup>2</sup>)",
       "This is the answer for quadratic extra work, k = 2, or for four sub-problems with linear work."
      ],
      [
       "O(log n)",
       "Even the first level alone does cN work, so the total can never be only log n."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "Solve with the master theorem: T(n) = 4T(n/2) + (n log n)<sup>2</sup>",
     "o": [
      [
       "O(n<sup>2</sup> log<sup>2</sup> n)",
       "This is only f(n). When the logarithm equals k, case 2 raises the power of the log by one."
      ],
      [
       "O(n<sup>2</sup> log n)",
       "This is the answer for f(n) = n<sup>2</sup> with p = 0. The square is on the log too, so p = 2."
      ],
      [
       "O(n<sup>2</sup>)",
       "This would be case 1 or p &lt; -1. Here p = 2, so log factors stay in the answer."
      ],
      [
       "O(n<sup>2</sup> log<sup>3</sup> n)",
       "Correct. log base 2 of 4 = 2 = k, p = 2 &gt; -1, so the log gets the power p + 1 = 3."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "Solve with the master theorem: T(n) = 2T(n/2) + n / log<sup>2</sup> n",
     "o": [
      [
       "O(n log log n)",
       "This is the answer for p = -1, that is n / log n. Here the log is squared, so p = -2."
      ],
      [
       "O(n)",
       "Correct. log base 2 of 2 = 1 = k and p = -2 is less than -1, so case 2 gives O(n to the power k) = O(n)."
      ],
      [
       "O(n / log n)",
       "This comes from using p + 1 = -1 as if p were bigger than -1. The rule p + 1 is not allowed here."
      ],
      [
       "O(n log n)",
       "This is the answer for f(n) = n with p = 0. Dividing by log squared makes the work smaller."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "What is the Big O of T(n) = T(n-1) + log n?",
     "o": [
      [
       "O(log n)",
       "This is the work of one call only. There are n calls, and their work is added."
      ],
      [
       "O(n)",
       "This is T(n-1) + 1. Here each call does log n work, not constant work."
      ],
      [
       "O(n log n)",
       "Correct. log 1 + log 2 + … + log n = log(n!), which is O(n log n). By the rule: a = 1, so n times f(n)."
      ],
      [
       "O(n<sup>2</sup>)",
       "This is T(n-1) + n, where the loop increases by 1. Here the loop multiplies i by 2."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "With T(0) = 1, the exact solution of T(n) = 2T(n-1) + 1 is:",
     "o": [
      [
       "2<sup>n+1</sup> - 1",
       "Correct. 2<sup>n</sup>T(0) + (2<sup>n</sup> - 1) = 2 · 2<sup>n</sup> - 1. Check: T(1) = 3 and T(2) = 7."
      ],
      [
       "2<sup>n</sup> - 1",
       "This is the result for T(0) = 0. With T(0) = 1 the value T(1) must be 3, and this gives 1."
      ],
      [
       "2<sup>n</sup> + 1",
       "It gives T(1) = 3 but T(2) = 5, while 2 · 3 + 1 = 7. One correct value is not a proof."
      ],
      [
       "n + 1",
       "This is the solution of T(n) = T(n-1) + 1, with one call instead of two."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "The recursive function that prints all 2<sup>n</sup> binary values is traced for n = 3 (it calls itself twice until all 3 positions are filled). How many nodes does the recursion tree have?",
     "o": [
      [
       "8",
       "These are only the leaves, the calls that print. The inner calls are nodes too."
      ],
      [
       "7",
       "These are the inner nodes 1 + 2 + 4 without the 8 calls that print."
      ],
      [
       "16",
       "This is 2 to the power n + 1, but the sum 1 + 2 + 4 + 8 is one less."
      ],
      [
       "15",
       "Correct. 1 + 2 + 4 + 8 = 15, that is 2<sup>n+1</sup> - 1 for n = 3."
      ]
     ],
     "a": 3,
     "src": "Sheet 1"
    },
    {
     "q": "In the matrix below, each cell has a cost and we move in the four basic directions only. What is the minimal cost from the top left cell to the bottom right cell (both counted)?<pre>3   1  3\n8  16  2\n2   2  2</pre>",
     "o": [
      [
       "17",
       "This is the path 3-8-2-2-2. Going down first pays the cell of cost 8."
      ],
      [
       "11",
       "Correct. The path 3-1-3-2-2 costs 3 + 1 + 3 + 2 + 2 = 11, the smallest of all the paths."
      ],
      [
       "9",
       "This is the right path but without the last cell. The cost of the bottom right cell is counted too."
      ],
      [
       "24",
       "This is the path 3-1-16-2-2 through the centre cell, which is the most expensive cell."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "In divide and conquer, the step <b>Combine</b> means solving the subproblems recursively.",
     "o": [
      [
       "True",
       "Solving the subproblems recursively is the Conquer step. The names of the two steps are exchanged here."
      ],
      [
       "False",
       "Correct. Combine puts the solutions of S1, S2, … together into a solution for S. Solving them is Conquer."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which of these is a <b>disadvantage</b> of divide and conquer in the lecture?",
     "o": [
      [
       "It can run on multi-processor machines",
       "This is parallelism, an advantage: distinct sub-problems are executed on different processors."
      ],
      [
       "It uses the memory cache efficiently",
       "This is the memory access advantage: small subproblems are solved inside the cache."
      ],
      [
       "Dividing and combining need additional time and resources",
       "Correct. This is the overhead, and it is significant for small problems or problems with a simple solution."
      ],
      [
       "It helps in discovering efficient algorithms",
       "This is algorithm efficiency, an advantage: it is the key to quick sort and merge sort."
      ]
     ],
     "a": 2
    },
    {
     "q": "Computing 6! with the recursive algorithm F(n) = F(n-1) * n, F(0) = 1 needs how many multiplications?",
     "o": [
      [
       "6",
       "Correct. T(n) = T(n-1) + 1 with T(0) = 0 gives T(n) = n, so T(6) = 6."
      ],
      [
       "7",
       "This is the number of calls, F(6) down to F(0). The call F(0) does no multiplication."
      ],
      [
       "5",
       "This stops the recursion at F(1). In the lecture F(1) also multiplies: 1 · F(0)."
      ],
      [
       "720",
       "This is the value of 6!, not the number of operations used to compute it."
      ]
     ],
     "a": 0
    },
    {
     "q": "A child climbs 5 steps with hops of 1, 2 or 3 steps. How many different ways are there?",
     "o": [
      [
       "8",
       "This is the count when only hops of 1 or 2 steps are allowed: 1, 2, 3, 5, 8. The hop of 3 steps is missing."
      ],
      [
       "7",
       "This is the number of ways for 4 steps, one step too early in the sequence 1, 2, 4, 7, 13."
      ],
      [
       "24",
       "This is the number of ways for 6 steps: 13 + 7 + 4."
      ],
      [
       "13",
       "Correct. ways(5) = ways(4) + ways(3) + ways(2) = 7 + 4 + 2 = 13."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the length of the longest increasing subsequence of {10, 4, 7, 5, 8, 6, 12}?",
     "o": [
      [
       "3",
       "For example 4, 7, 12. It is increasing, but a longer one exists because 8 fits between 7 and 12."
      ],
      [
       "4",
       "Correct. For example 4, 7, 8, 12 (or 4, 5, 6, 12). No increasing subsequence of 5 items exists."
      ],
      [
       "5",
       "This needs five growing items in the order of the array. 4, 5, 6, 7, 8 are growing but not in that order."
      ],
      [
       "2",
       "This is the longest run of neighbours, like 4, 7. A subsequence may skip items."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which is the first thing to compute when you use the master theorem on T(n) = aT(n/b) + n<sup>k</sup> log<sup>p</sup> n?",
     "o": [
      [
       "\\(\\log_a b\\) and compare it with p",
       "The base and the number are exchanged, and p is used only after the case is known."
      ],
      [
       "a / b and compare it with 1",
       "This is not the rule of the slides. For a = 4, b = 2 the needed number is 2 because of the logarithm, not the division."
      ],
      [
       "\\(\\log_b a\\) and compare it with k",
       "Correct. Bigger, equal or smaller than k decides which of the three cases is used."
      ],
      [
       "\\(a^{n/b}\\) and compare it with f(n)",
       "This factor belongs to the theorem for decreasing functions, T(n) = aT(n-b) + f(n)."
      ]
     ],
     "a": 2
    },
    {
     "q": "While \"001\" is printed by the binary strings function (n = 3, one shared array), what is in the heap?",
     "o": [
      [
       "One array that now holds 0, 0, 1",
       "Correct. All calls use the same array object. Only its last item changed after 000 was printed."
      ],
      [
       "Two arrays, one for 000 and one for 001",
       "new is executed once, in main. The calls receive a copy of the reference, not of the array."
      ],
      [
       "Four frames with i = 0, 1, 2, 3",
       "Frames and the local variable i are on the stack. The heap holds the objects made with new."
      ],
      [
       "Nothing, everything is on the stack",
       "In Java an array is an object, so it is created in the heap and the stack keeps only its reference."
      ]
     ],
     "a": 0
    },
    {
     "q": "Strassen's matrix multiplication is an algorithm that multiplies two matrices using which approach?",
     "o": [
      [
       "Brute force",
       "Brute force is the ordinary three nested loops, O(n^3). Strassen was made to beat it."
      ],
      [
       "Greedy approach",
       "Greedy is for optimization problems, with a locally best choice. Here nothing is chosen, a product is computed."
      ],
      [
       "Dynamic programming",
       "Dynamic programming finds the best order of multiplying a chain of matrices. It is not Strassen's method."
      ],
      [
       "Divide and conquer",
       "Correct. Strassen's Matrix Multiplication is on the slide list of divide and conquer applications (L3, Applications). It divides each matrix into four blocks and multiplies them recursively."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    }
   ]
  },
  {
   "n": 4,
   "title": "Searching: Linear and Binary Search",
   "notes": [
    {
     "h": "Linear search: idea, algorithm and pseudocode",
     "pts": [
      "<b>Linear search</b> is a very simple search algorithm. A <b>sequential</b> search is made over all items one by one. Every item is checked: if a match is found, that item is returned, otherwise the search continues till the end of the data collection. (Older slides and Lab 2. The 2026 slides use it only as the example for best and worst case.)",
      "<b>The array does not have to be sorted.</b> It is also called sequential search.",
      "<b>Algorithm, 8 steps</b> (older slides), Linear Search (Array A, Value x):<br>Step 1: Set i to 1<br>Step 2: if i &gt; n then go to step 7<br>Step 3: if A[i] = x then go to step 6<br>Step 4: Set i to i + 1<br>Step 5: Go to step 2<br>Step 6: Print element x found at index i and go to step 8<br>Step 7: Print element not found<br>Step 8: Exit",
      "<b>Pseudocode</b> is above: a for loop over the list, one comparison inside it, and a return when a match is found.",
      "<b>Figure, find 20</b> in 10 50 30 70 80 60 <b>20</b> 90 40 (indexes 0 to 8): compare with 10, 50, 30, 70, 80, 60, then 20. Found at <b>index 6</b> after <b>7 comparisons</b>.",
      "<b>Second figure, find 33</b> in 10 14 19 26 27 31 33 35 42 44: the arrow moves over 10, 14, 19, 26, 27, 31, 33. Found at index 6 after 7 comparisons. Linear search does not use the fact that this list is sorted."
     ],
     "code": "procedure linear_search (list, value)\n  for each item in the list\n    if match item == value\n      return the item's location\n    end if\n  end for\nend procedure",
     "fig": [
      "al-4-linear"
     ],
     "figAt": {
      "al-4-linear": 5
     },
     "figH": {
      "al-4-linear": "Linear search: one item, one comparison"
     }
    },
    {
     "h": "Linear search in Java",
     "pts": [
      "<b>Lab 2 program</b> (code above). It reads a key, compares it with every element, prints the index and leaves the loop with <code>break</code>.<br><b>Run:</b> key 20 prints <b>Item found at index 6</b>. Key 25 prints <b>Item not found</b>.",
      "<b>Why flag?</b> It starts false and becomes true when the key is found. After the loop, <code>flag == false</code> means that no element matched.",
      "<b>Older slides, as a method:</b> it returns the index, or -1 when the key is not there.<pre>public static int linearSearch(\n    int[] arr, int key) {\n  for (int i = 0; i &lt; arr.length; i++) {\n    if (arr[i] == key) {\n      return i;\n    }\n  }\n  return -1;\n}</pre>With <code>{10,20,30,50,70,90}</code> and key 60 the main prints <b>60 is found at index: not found</b>.",
      "-1 is a safe \"not found\" value because no array index is negative."
     ],
     "code": "import java.util.*;\nclass LinearSearch {\n  public static void main(String[] args)\n  {\n    int arr[] = {10,50,30,70,80,60,20,90,40};\n    int key;\n    boolean flag = false;\n    System.out.println(\"Guess a number \");\n    Scanner input = new Scanner(System.in);\n    key = input.nextInt();\n    for (int i=0 ; i<arr.length ; i++)\n    {\n      if (key == arr[i])\n      {\n        System.out.println(\"Item found at index \"+ i);\n        flag = true;\n        break;\n      }\n    }\n    if (flag == false)\n      System.out.println(\"Item not found \");\n  }\n}"
    },
    {
     "h": "Linear search: counting comparisons (Sheet 3, question 1 A)",
     "pts": [
      "<b>Question:</b> use sequential search for the keys 20, 15, 21 and 31 in the list 20 25 19 22 15 10 30 21. Show the comparison order and the number of comparisons. The solution is the table above.",
      "<b>Rule:</b> a key at index i (from 0) needs <b>i + 1</b> comparisons. A key that is not in the array always needs <b>n</b> comparisons.",
      "<b>Best case O(1):</b> the key is the first element. <b>Worst case O(n):</b> the key is the last element or is not in the array.",
      "<b>Average case:</b> (1 + 2 + … + n)/n = <b>(n + 1)/2</b> comparisons when the key is in the array, so it is also O(n). For n = 8 the average is 4.5."
     ],
     "table": [
      [
       "Key",
       "Compared with, in order",
       "Comparisons",
       "Result"
      ],
      [
       "20",
       "20",
       "1",
       "found at index 0 (best case)"
      ],
      [
       "15",
       "20, 25, 19, 22, 15",
       "5",
       "found at index 4"
      ],
      [
       "21",
       "20, 25, 19, 22, 15, 10, 30, 21",
       "8",
       "found at index 7, the last"
      ],
      [
       "31",
       "20, 25, 19, 22, 15, 10, 30, 21",
       "8",
       "not in the array"
      ]
     ]
    },
    {
     "h": "Binary search: idea, sorted array and the middle",
     "pts": [
      "<b>Definition (2026 slides):</b> binary search is a searching algorithm that operates on a <b>sorted</b> or monotonic search space, repeatedly dividing it into <b>halves</b> to find a target value or optimal answer in logarithmic time <b>O(log N)</b>.",
      "<b>Definition (older slides and Lab 3):</b> binary search is a fast search algorithm with run-time complexity of O(log n). It works on the principle of <b>divide and conquer</b>. For it to work properly, the data collection should be in the <b>sorted form</b>.",
      "<b>Middle:</b> <code>mid = low + (high - low) / 2</code>, integer division (4.5 becomes 4). It equals (low + high) / 2, but it cannot overflow for very big indexes ‡.",
      "<b>One step:</b> compare the key with the middle element. (1) Equal: found, stop. (2) Key smaller than the middle: continue in the <b>left</b> half, high = mid - 1. (3) Key larger than the middle: continue in the <b>right</b> half, low = mid + 1. Continue until the key is found or the search space is exhausted (low &gt; high).",
      "<b>Figure, search for 7</b> in -5 -2 0 1 2 4 5 6 7 10 (table above). In words: if mid is smaller, take the right half, else the left half.",
      "<b>Why sorted?</b> Only then does one comparison tell us that a whole half cannot hold the key. Try the unsorted list 20 25 19 22 15 10 30 21 with key 21: mid is 22, then 25, then 20, and the search ends with <b>not found</b>, although 21 is there."
     ],
     "table": [
      [
       "Low",
       "High",
       "Mid",
       "A[Mid]",
       "Decision"
      ],
      [
       "0",
       "9",
       "4",
       "2",
       "7 &gt; 2, Low = 5"
      ],
      [
       "5",
       "9",
       "7",
       "6",
       "7 &gt; 6, Low = 8"
      ],
      [
       "8",
       "9",
       "8",
       "7",
       "found at index 8"
      ]
     ],
     "fig": [
      "al-4-bin",
      "al-4-sorted"
     ],
     "figAt": {
      "al-4-bin": 4,
      "al-4-sorted": 5
     },
     "figH": {
      "al-4-bin": "The binary search stepper: Low, High, Mid and the table",
      "al-4-sorted": "The same search on an unsorted and a sorted list"
     }
    },
    {
     "h": "Iterative binary search: the BSearch algorithm",
     "pts": [
      "<b>Two ways to implement binary search:</b> (1) <b>Iterative</b>: O(log n) time and <b>O(1)</b> space. (2) <b>Recursive</b>: O(log n) time and <b>O(log n)</b> space.",
      "<b>The slide algorithm</b> is above. It counts positions from <b>1 to n</b>. (In Java use Low = 0 and High = n - 1.) The slide has no line after the loop; add <code>return 0</code> for \"not found\" ‡.",
      "<b>Example, key = 21</b>, A = 13 15 17 20 21 32 35 at positions 1 to 7:<br>L = 1, H = 7, M = (1+7)/2 = 4, A[4] = 20, false, 21 &gt; 20, L = M+1 = 5<br>L = 5, H = 7, M = (5+7)/2 = 6, A[6] = 32, false, 21 &lt; 32, H = M-1 = 5<br>L = 5, H = 5, M = (5+5)/2 = 5, A[5] = 21, <b>true</b>, return 5.",
      "<b>Analysis with a tree:</b> for 7 positions, position 4 is reached with 1 comparison; 2 and 6 with 2; 1, 3, 5, 7 with 3. The levels hold 2<sup>0</sup>, 2<sup>1</sup>, 2<sup>2</sup> positions. <b>Min = O(1)</b> (the key is in the middle), <b>Max = O(log n)</b> (the last level).",
      "<b>Greatest number of comparisons</b> = floor(log<sub>2</sub> n) + 1 ‡: n = 7 gives 3, n = 10 gives 4, n = 1000 gives 10, n = 1000000 gives 20. Doubling n adds only one comparison."
     ],
     "code": "Algorithm BSearch (A, n, key)\n{\n  Low=1, High = n;\n  while Low<=High do\n  {\n    Mid = (Low+High)/2;\n    If key = A[Mid] then\n    {\n      return Mid;\n    }\n    If key < A[Mid] then\n    {\n      High = Mid-1;\n    }\n    else {\n      Low = Mid+1;\n    }\n  } // end while\n} // end alg.",
     "fig": [
      "al-4-code",
      "al-4-tree",
      "al-4-grow"
     ],
     "figAt": {
      "al-4-code": 2,
      "al-4-tree": 3,
      "al-4-grow": 4
     },
     "figH": {
      "al-4-code": "BSearch, line by line",
      "al-4-tree": "The comparison tree: how deep is your key?",
      "al-4-grow": "Halving: 1000 elements, 10 comparisons"
     }
    },
    {
     "h": "Binary search traces: 31 and 23",
     "pts": [
      "<b>Slide example, find 31</b> in 10 14 19 26 27 31 33 35 42 44 (table above): mid = 0 + (9 - 0)/2 = 4, value 27, smaller, so low = 5. mid = 5 + (9 - 5)/2 = 7, value 35, larger, so high = 6. mid = 5 + (6 - 5)/2 = 5, value 31: <b>found at index 5</b>, 3 comparisons.",
      "<b>Lab 3 example, find 23</b> in 2 5 8 12 16 23 38 56 72 91:<br>L=0, H=9, M=4: 23 &gt; 16, take the 2nd half<br>L=5, H=9, M=7: 23 &lt; 56, take the 1st half<br>L=5, H=6, M=5: found 23, return 5.<br>(One older picture prints 23 &gt; 56; it is 23 &lt; 56 ‡.)",
      "<b>A key that is missing, 7</b> in the lab array: M=4 (16), H=3; M=1 (5), L=2; M=2 (8), H=1. Now L = 2 &gt; H = 1, so the search ends: <b>Item not found</b>.",
      "<b>How to write it in the exam:</b> the array with its indexes, one row for every iteration (L, H, M, A[M], decision), then the final sentence."
     ],
     "table": [
      [
       "Low",
       "High",
       "Mid",
       "A[Mid]",
       "Decision"
      ],
      [
       "0",
       "9",
       "4",
       "27",
       "31 &gt; 27, Low = 5"
      ],
      [
       "5",
       "9",
       "7",
       "35",
       "31 &lt; 35, High = 6"
      ],
      [
       "5",
       "6",
       "5",
       "31",
       "found at index 5"
      ]
     ]
    },
    {
     "h": "Recursive binary search: RBSearch and T(n) = T(n/2) + 1",
     "pts": [
      "<b>The slide algorithm</b> (above) receives Low and High. If one element is left, compare it. Otherwise find mid, and either return it or call the function once, on the left <b>or</b> on the right half.",
      "<b>Analysis:</b> the comparisons cost 1 and only <b>one</b> of the two calls runs, with half of the elements, T(n/2):<br>T(n) = 1 when n = 1, and <b>T(n) = T(n/2) + 1</b> when n &gt; 1.",
      "<b>Master theorem:</b> a = 1, b = 2, log<sub>2</sub> 1 = 0. f(n) = 1, so k = 0, p = 0. Equal, case 2: O(n<sup>0</sup> log<sup>1</sup> n) = <b>O(log n)</b>. This holds for the worst case and the average case; the best case is O(1).",
      "<b>Space O(log n):</b> every open call keeps its own frame on the stack, and the depth is about log n. The loop version keeps only Low, High and Mid, O(1).",
      "<b>Trace, key = 21</b> in 13 15 17 20 21 32 35 (positions 1 to 7):<br>RBSearch(1, 7): mid 4, 21 &gt; 20<br>RBSearch(5, 7): mid 6, 21 &lt; 32<br>RBSearch(5, 5): low = high, A[5] = 21, return <b>5</b>.",
      "<b>A gap in the slide code</b> ‡: it stops only at low = High. With 2 elements and a key smaller than both, the call becomes RBSearch(1, 0): Low is bigger than High and the function never stops correctly. A safe first line is <code>if Low &gt; High then return 0;</code>. The 0 means \"not found\", because positions start at 1."
     ],
     "code": "Algorithm RBSearch (Low, High, key)\n{                             // T(n)\n  If Low = High then          // 1\n  {\n    If A[Low] = key then\n      return Low;\n    else\n      return 0;\n  }\n  else\n  {\n    Mid = (Low+High)/2;       // 1\n    If key = A[Mid] then      // 1\n      return Mid;\n    If key < A[Mid] then      // T(n/2)\n      return RBSearch(Low, Mid-1, key);\n    else\n      return RBSearch(Mid+1, High, key);\n  }\n} // end alg.",
     "fig": [
      "al-4-rec"
     ],
     "figAt": {
      "al-4-rec": 5
     },
     "figH": {
      "al-4-rec": "The recursive calls on the stack"
     }
    },
    {
     "h": "Other written forms: lab steps and older slides",
     "pts": [
      "<b>Lab 3 steps.</b> Given a sorted array A<sub>0</sub> to A<sub>n-1</sub> and a target K:<br>1. Set L to 0 and H to n - 1.<br>2. If L &gt; H, the search terminates as unsuccessful.<br>3. Set m (the position of the middle element) to (L + H)/2.<br>4. If K &gt; A<sub>m</sub>, set L to m + 1 and go to step 2.<br>5. If K &lt; A<sub>m</sub>, set H to m - 1 and go to step 2.<br>6. If K = A<sub>m</sub>, the search is done; return m.",
      "<b>Older slides, 5 steps:</b> (1) Find the middle element, middle = (initial_value + end_value) / 2. (2) If middle = element, return 'element found' and index. (3) If middle &gt; element, call the function with end_value = middle - 1. (4) If middle &lt; element, call the function with start_value = middle + 1. (5) Exit.",
      "<b>Brackets matter:</b> the slide prints initial_value + end_value / 2. With 5 and 9 this gives 5 + 4 = 9 instead of (5 + 9)/2 = 7. Write the brackets ‡.",
      "<b>Older slides, recursive form, corrected</b> ‡:<pre>Binary Search(array, start, end, key)\nBegin\n  if start &lt;= end then\n    mid := start + (end - start) / 2\n    if array[mid] = key then\n      return mid location\n    if array[mid] &gt; key then\n      call binarySearch(array,\n                start, mid-1, key)\n    else when array[mid] &lt; key then\n      call binarySearch(array,\n                mid+1, end, key)\n  else\n    return invalid location\nEnd</pre>The slide <b>swaps the two calls</b> (it goes right when array[mid] &gt; key), and the handout says the same in words. If the middle is greater than the key, the key is on the <b>left</b>.",
      "<b>Older slides, pseudocode:</b><pre>Procedure binary_search\n  A = sorted array\n  n = size of array\n  x = value to be searched\n  Set lowerBound = 1\n  Set upperBound = n\n  while x not found\n    if upperBound &lt; lowerBound\n      EXIT: x does not exist.\n    set midPoint = lowerBound +\n      (upperBound - lowerBound) / 2\n    if A[midPoint] &lt; x\n      set lowerBound = midPoint + 1\n    if A[midPoint] &gt; x\n      set upperBound = midPoint - 1\n    if A[midPoint] = x\n      EXIT: x found at midPoint\n  end while\nend procedure</pre>",
      "<b>Older slides, another copy, 5 steps in words:</b> (1) Select the middle item and compare it with the key. If it is matched, return its position. (2) If it does not match, check if the key is greater or less than the middle value. (3) If the key is greater, search in the right sub-array; if it is lower, search in the left sub-array. (4) Repeat steps 1, 2 and 3 until the size of the sub-array becomes 1. (5) If the key does not exist in the array, return an unsuccessful search."
     ]
    },
    {
     "h": "Binary search in Java",
     "pts": [
      "<b>Lab 3 program</b> (code above). <b>Run:</b> key 23 prints <b>Item found at index 5</b>, key 91 prints index 9, key 7 prints <b>Item not found</b>.",
      "mid is computed once before the loop and again at the <b>end</b> of every iteration, after beg or end changed. After the loop, <code>beg &gt; end</code> means not found.",
      "<b>Older slides, as a method</b> that returns the index or -1:<pre>int binarySearch(int arr[], int x) {\n  int l = 0, r = arr.length - 1;\n  while (l &lt;= r) {\n    int m = l + (r - l) / 2;\n    if (arr[m] == x)\n      return m;\n    if (arr[m] &lt; x)\n      l = m + 1;  // ignore left half\n    else\n      r = m - 1;  // ignore right half\n  }\n  return -1;      // not present\n}</pre>With {2, 3, 4, 10, 40} and x = 10: <b>Element found at index 3</b>.",
      "<b>Ready method, <code>Arrays.binarySearch</code></b> (import java.util.Arrays). Sort first with <code>Arrays.sort</code>:<br>{'g','p','q','c','i'} becomes {c, g, i, p, q}, so <b>g found at index = 1</b>.<br>{10,20,15,22,35} becomes {10, 15, 20, 22, 35}, so <b>22 found at index = 3</b>.",
      "If the key is missing, <code>Arrays.binarySearch</code> returns a <b>negative</b> number (not always -1). For 21 in the sorted array it returns -4 ‡."
     ],
     "code": "import java.util.*;\nclass BinarySearch {\n  public static void main(String[] args) {\n    int arr[]={2,5,8,12,16,23,38,56,72,91};\n    int key; // Search Key\n    int beg=0;\n    int end= arr.length-1;\n    int mid= (beg+end)/2;\n    System.out.println(\"Guess a number \");\n    Scanner input = new Scanner(System.in);\n    key=input.nextInt();\n    while (beg <= end)\n    {\n      if (key == arr[mid])\n      {\n        System.out.println(\"Item found at index \"+ mid);\n        break;\n      }\n      if (key < arr[mid])\n        end=mid -1;\n      else\n        beg=mid +1;\n      mid= (beg+end)/2;\n    }\n    if (beg > end)\n      System.out.println(\"Item not found \");\n  }\n}"
    },
    {
     "h": "Sheet 3, question 1 B: all six keys",
     "pts": [
      "<b>Question:</b> search with binary search for 26, 41, 23, 30, 5 and 50 in 10 17 23 26 29 31 40 41 (indexes 0 to 7). At each loop iteration, including the last one, show first, last, mid and List[mid]. The solved sheet shows only 41; the table above has all six.",
      "<b>Results:</b> 26 found at index 3 after 1 iteration (best case). 41 at index 7 after 4. 23 at index 2 after 3. 30, 5 and 50 are not found, after 3, 3 and 4 iterations.",
      "<b>How \"not found\" looks:</b> 30 ends with First = 5, Last = 4. 5 ends with First = 0, Last = -1. 50 ends with First = 8, Last = 7. First has passed Last.",
      "<b>Best case O(1)</b>, <b>worst case O(log n)</b>: with n = 8 there are at most 4 iterations."
     ],
     "table": [
      [
       "Key",
       "Iter.",
       "First",
       "Last",
       "mid",
       "List[mid]",
       "Comment"
      ],
      [
       "26",
       "1",
       "0",
       "7",
       "3",
       "26",
       "Key = List[mid], found"
      ],
      [
       "41",
       "1",
       "0",
       "7",
       "3",
       "26",
       "Key &gt; List[mid], First = 4"
      ],
      [
       "",
       "2",
       "4",
       "7",
       "5",
       "31",
       "Key &gt; List[mid], First = 6"
      ],
      [
       "",
       "3",
       "6",
       "7",
       "6",
       "40",
       "Key &gt; List[mid], First = 7"
      ],
      [
       "",
       "4",
       "7",
       "7",
       "7",
       "41",
       "Key = List[mid], found"
      ],
      [
       "23",
       "1",
       "0",
       "7",
       "3",
       "26",
       "Key &lt; List[mid], Last = 2"
      ],
      [
       "",
       "2",
       "0",
       "2",
       "1",
       "17",
       "Key &gt; List[mid], First = 2"
      ],
      [
       "",
       "3",
       "2",
       "2",
       "2",
       "23",
       "Key = List[mid], found"
      ],
      [
       "30",
       "1",
       "0",
       "7",
       "3",
       "26",
       "Key &gt; List[mid], First = 4"
      ],
      [
       "",
       "2",
       "4",
       "7",
       "5",
       "31",
       "Key &lt; List[mid], Last = 4"
      ],
      [
       "",
       "3",
       "4",
       "4",
       "4",
       "29",
       "Key &gt; List[mid], First = 5. First &gt; Last, not found"
      ],
      [
       "5",
       "1",
       "0",
       "7",
       "3",
       "26",
       "Key &lt; List[mid], Last = 2"
      ],
      [
       "",
       "2",
       "0",
       "2",
       "1",
       "17",
       "Key &lt; List[mid], Last = 0"
      ],
      [
       "",
       "3",
       "0",
       "0",
       "0",
       "10",
       "Key &lt; List[mid], Last = -1. First &gt; Last, not found"
      ],
      [
       "50",
       "1",
       "0",
       "7",
       "3",
       "26",
       "Key &gt; List[mid], First = 4"
      ],
      [
       "",
       "2",
       "4",
       "7",
       "5",
       "31",
       "Key &gt; List[mid], First = 6"
      ],
      [
       "",
       "3",
       "6",
       "7",
       "6",
       "40",
       "Key &gt; List[mid], First = 7"
      ],
      [
       "",
       "4",
       "7",
       "7",
       "7",
       "41",
       "Key &gt; List[mid], First = 8. First &gt; Last, not found"
      ]
     ],
     "fig": [
      "al-4-sheet"
     ],
     "figAt": {
      "al-4-sheet": 1
     },
     "figH": {
      "al-4-sheet": "Sheet 3: walk through all six keys"
     }
    },
    {
     "h": "Linear against binary search, and other search facts",
     "pts": [
      "<b>The curve in the older slides:</b> O(1) is flat, O(log n) grows very slowly, O(n) is a straight line, O(n<sup>2</sup>) rises sharply. The circle marks O(n) and O(log n): linear against binary search.",
      "<b>Binary search is not always faster.</b> Linear search wins when the data is <b>unsorted</b>, when the key is at the <b>start</b>, or when the array is very small. Example: 10 in the slide array 10 14 19 … 44 needs 1 comparison with linear search and 3 with binary search.",
      "<b>One single search in an unsorted list:</b> use sequential search, O(n). Sorting first costs more than the search. Sorting pays off when we search the same data <b>many</b> times.",
      "<b>Basic operation</b> of binary search: the comparison between the element we want and the (middle) element of the array.",
      "<b>Applications of binary search</b> ‡: finding a value in an ordered sequence, finding the lower or upper bound in it, debugging (halve the versions until the faulty one is found), union of intervals. Searching an <b>unordered</b> list is not one of them.",
      "<b>Two other searches named in the papers</b> ‡: <b>jump search</b> jumps in blocks of √n and costs O(√n); <b>interpolation search</b> guesses the position from the value and is good for uniformly distributed values. Both need a <b>sorted</b> array, so for unsorted data the answer is linear search.",
      "<b>Also named in the papers</b> ‡: Horspool's method searches for a <b>pattern inside a text</b>, not for an element in a list. In a <b>binary search tree</b> the largest value is at the rightmost node and the smallest at the leftmost node."
     ],
     "table": [
      [
       "",
       "Linear search",
       "Binary search"
      ],
      [
       "Data",
       "sorted or not",
       "must be sorted"
      ],
      [
       "Idea",
       "one by one from the start",
       "compare with the middle, drop one half"
      ],
      [
       "Strategy",
       "sequential",
       "divide and conquer"
      ],
      [
       "Best case",
       "O(1), first element",
       "O(1), middle element"
      ],
      [
       "Average case",
       "O(n)",
       "O(log n)"
      ],
      [
       "Worst case",
       "O(n), last or missing",
       "O(log n)"
      ],
      [
       "Extra space",
       "O(1)",
       "loop O(1), recursive O(log n)"
      ],
      [
       "Most comparisons, n = 1000",
       "1000",
       "10"
      ]
     ],
     "fig": [
      "al-4-race"
     ],
     "figAt": {
      "al-4-race": 1
     },
     "figH": {
      "al-4-race": "Linear against binary, key by key"
     }
    }
   ],
   "cards": [
    [
     "Linear (sequential) search",
     "All items are checked one by one. If a match is found that item is returned, otherwise the search continues till the end of the data collection."
    ],
    [
     "Linear search: best, average, worst case",
     "Best O(1): first element. Average (n + 1)/2 comparisons, O(n). Worst O(n): last element or not in the array."
    ],
    [
     "Linear search: comparisons for a key at index i, and for a missing key",
     "i + 1 comparisons (indexes start at 0). A missing key needs n comparisons."
    ],
    [
     "Linear search pseudocode",
     "for each item in the list: if match item == value, return the item's location; end if; end for."
    ],
    [
     "Binary search (definition)",
     "A fast search algorithm with run-time complexity of O(log n). It works on the principle of divide and conquer, on sorted data, repeatedly dividing the search interval in half."
    ],
    [
     "What must be true before binary search can work?",
     "The data collection must be in sorted form."
    ],
    [
     "Formula of the middle",
     "mid = low + (high - low) / 2, integer division. The same as (low + high) / 2."
    ],
    [
     "Binary search: key > A[mid]",
     "Take the right half: low = mid + 1."
    ],
    [
     "Binary search: key < A[mid]",
     "Take the left half: high = mid - 1."
    ],
    [
     "When does binary search report \"not found\"?",
     "When low > high: the search space is empty."
    ],
    [
     "Recurrence of recursive binary search",
     "T(n) = T(n/2) + 1, T(1) = 1. a = 1, b = 2, k = 0, p = 0, case 2: O(log n)."
    ],
    [
     "Space of binary search",
     "Iterative: O(1). Recursive: O(log n), because of the frames on the stack."
    ],
    [
     "Binary search: best and worst case",
     "Best O(1): the key is the middle element. Worst O(log n): last level of the tree, or the key is missing."
    ],
    [
     "Greatest number of comparisons of binary search",
     "floor(log2 n) + 1. n = 7: 3. n = 10: 4. n = 1000: 10. n = 1000000: 20."
    ],
    [
     "When is linear search the better choice?",
     "Unsorted data (above all for a single search), a very small array, or a key at the start."
    ],
    [
     "Arrays.binarySearch in Java",
     "Sort first with Arrays.sort. It returns the index in the sorted array, or a negative number if the key is missing."
    ]
   ],
   "qa": [
    [
     "Using sequential search, search for the keys 20, 15, 21 and 31 in the list 20, 25, 19, 22, 15, 10, 30, 21. Show the comparison order and number of comparisons for each key.",
     "Best case: O(1). Worst case: O(n).\nKey = 20: 1 comparison (20). Found at index 0.\nKey = 15: 5 comparisons (20, 25, 19, 22, 15). Found at index 4.\nKey = 21: 8 comparisons (all the array in order). Found at index 7.\nKey = 31: 8 comparisons (all the array). Not found: when the key is not in the array you always make n comparisons.",
     "Sheet 3"
    ],
    [
     "Using binary search, search for the keys 26, 41, 23, 30, 5 and 50 in the list 10, 17, 23, 26, 29, 31, 40, 41. At each loop iteration show first, last, mid and List[mid].",
     "Best case: O(1). Worst case: O(log n). Written as (first, last, mid, List[mid]):\n26: (0, 7, 3, 26). Found at index 3.\n41: (0, 7, 3, 26), (4, 7, 5, 31), (6, 7, 6, 40), (7, 7, 7, 41). Found at index 7.\n23: (0, 7, 3, 26), (0, 2, 1, 17), (2, 2, 2, 23). Found at index 2.\n30: (0, 7, 3, 26), (4, 7, 5, 31), (4, 4, 4, 29). Then first = 5 > last = 4: not found.\n5: (0, 7, 3, 26), (0, 2, 1, 17), (0, 0, 0, 10). Then first = 0 > last = -1: not found.\n50: (0, 7, 3, 26), (4, 7, 5, 31), (6, 7, 6, 40), (7, 7, 7, 41). Then first = 8 > last = 7: not found.",
     "Sheet 3"
    ],
    [
     "Use the iterative binary search algorithm to find key = 21 in 13, 15, 17, 20, 21, 32, 35 (positions 1 to 7). Show L, H and M.",
     "L = 1, H = 7, M = (1 + 7)/2 = 4, A[4] = 20: false, 21 > 20, so L = M + 1 = 5.\nL = 5, H = 7, M = (5 + 7)/2 = 6, A[6] = 32: false, 21 < 32, so H = M - 1 = 5.\nL = 5, H = 5, M = (5 + 5)/2 = 5, A[5] = 21: true.\nThe key is found at position 5 after 3 comparisons.",
     "Lecture example"
    ],
    [
     "Explain the recursive binary search and find its time complexity.",
     "The function receives Low, High and the key.\n(1) If Low > High, the key is not found.\n(2) Mid = (Low + High)/2.\n(3) If key = A[Mid], return Mid.\n(4) If key < A[Mid], return the result of the same function on (Low, Mid - 1).\n(5) Otherwise return the result of the same function on (Mid + 1, High).\n\nIn every call only one of the two recursive calls runs, on half of the elements, and the rest is constant:\nT(n) = 1 for n = 1, T(n) = T(n/2) + 1 for n > 1.\nMaster theorem: a = 1, b = 2, log2(1) = 0 = k, p = 0, case 2: O(log n).\nSpace: O(log n) for the stack.",
     "Lecture example"
    ],
    [
     "Compare linear search and binary search.",
     "Data: linear works on sorted or unsorted data; binary needs sorted data.\nMethod: linear checks the items one by one; binary compares with the middle and drops one half (divide and conquer).\nBest case: O(1) for both (first element; middle element).\nWorst case: linear O(n), binary O(log n). For n = 1000: 1000 against 10 comparisons.\nExtra space: linear O(1); binary O(1) with a loop, O(log n) with recursion.\nUse linear for unsorted data searched once or for small arrays; use binary for large sorted data or many searches."
    ],
    [
     "Write a Java method for iterative binary search that returns the index of the key or -1.",
     "static int binarySearch(int[] arr, int key) {\n  int low = 0, high = arr.length - 1;\n  while (low <= high) {\n    int mid = low + (high - low) / 2;\n    if (arr[mid] == key)\n      return mid;\n    if (arr[mid] < key)\n      low = mid + 1;\n    else\n      high = mid - 1;\n  }\n  return -1;\n}\n\nWith arr = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91}: key 23 returns 5, key 7 returns -1. The array must be sorted."
    ],
    [
     "What happens if binary search is used on an unsorted array? Give an example.",
     "The result can be wrong. Example: 20, 25, 19, 22, 15, 10, 30, 21 and key 21.\n(first, last, mid, value): (0, 7, 3, 22): 21 < 22, go left. (0, 2, 1, 25): go left. (0, 0, 0, 20): 21 > 20, first = 1 > last = 0. Not found.\nBut 21 is at index 7. The first comparison threw away the half that contains it, which is allowed only in a sorted array."
    ]
   ],
   "quiz": [
    {
     "q": "Using sequential search for the key 15 in the list 20 25 19 22 15 10 30 21, how many comparisons are made?",
     "o": [
      [
       "4",
       "This is the index of 15 (counting from 0). The number of comparisons is one more than the index."
      ],
      [
       "5",
       "Correct. 20, 25, 19, 22, 15: the fifth comparison finds the key."
      ],
      [
       "8",
       "This is the whole list. The search stops as soon as the key is found."
      ],
      [
       "1",
       "One comparison is only for the first element, 20."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "Using sequential search for the key 31 in the list 20 25 19 22 15 10 30 21, how many comparisons are made?",
     "o": [
      [
       "0",
       "The computer cannot know that the key is missing before it compares it with the items."
      ],
      [
       "7",
       "After 7 comparisons the last item, 21, is still not checked."
      ],
      [
       "9",
       "There are 8 items, so there is no ninth comparison with an item."
      ],
      [
       "8",
       "Correct. When the key is not in the array you always make n comparisons, and n = 8."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "Using binary search with mid = (first + last)/2 for the key 23 in 10 17 23 26 29 31 40 41 (indexes 0 to 7), which values of List[mid] are seen, in order?",
     "o": [
      [
       "26, 23",
       "After 26, last becomes 2 and mid = (0 + 2)/2 = 1, which holds 17, not 23."
      ],
      [
       "10, 17, 23",
       "This is linear search from the start. Binary search begins with the middle item."
      ],
      [
       "26, 17, 23",
       "Correct. mid = 3 (26), then mid = 1 (17), then mid = 2 (23): found in 3 iterations."
      ],
      [
       "29, 17, 23",
       "This takes index 4 as the first middle. (0 + 7)/2 = 3 in integer division."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "Binary search for the key 30 in 10 17 23 26 29 31 40 41 (indexes 0 to 7) ends without finding it. What are first and last at the end?",
     "o": [
      [
       "first = 5, last = 4",
       "Correct. The last iteration has first = last = mid = 4 with value 29. 30 &gt; 29 makes first = 5, bigger than last."
      ],
      [
       "first = 4, last = 4",
       "These are the values in the last iteration. The loop still runs with them because first &lt;= last."
      ],
      [
       "first = 4, last = 3",
       "This is the end if the key were smaller than 29. 30 is bigger, so first moves, not last."
      ],
      [
       "first = 8, last = 7",
       "This is the end for the key 50, which is bigger than every item."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "Iterative binary search for key = 21 in 13 15 17 20 21 32 35 (positions 1 to 7). What is the second value of M?",
     "o": [
      [
       "4",
       "This is the first M: (1 + 7)/2 = 4, where the value is 20."
      ],
      [
       "5",
       "This is the third M, where the key is found."
      ],
      [
       "12",
       "This is 5 + 7 without dividing by 2. The slide table also forgets the /2 and prints (5+7)=6, but its result 6 is right."
      ],
      [
       "6",
       "Correct. 21 &gt; 20 gives L = 5, so M = (5 + 7)/2 = 6, where the value is 32."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "To find 31 in 10 14 19 26 27 31 33 35 42 44 with binary search (indexes 0 to 9), which elements are compared with 31?",
     "o": [
      [
       "10, 14, 19, 26, 27, 31",
       "This is the order of linear search: 6 comparisons from the start."
      ],
      [
       "27, 35, 31",
       "Correct. mid = 4 (27), then mid = 7 (35), then mid = 5 (31)."
      ],
      [
       "27, 33, 31",
       "After 27 the range is 5 to 9 and its middle is index 7 (35), not index 6 (33)."
      ],
      [
       "31",
       "One comparison would need 31 in the middle, but index 4 holds 27."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "The Lab 3 binary search program has the array {2,5,8,12,16,23,38,56,72,91}. The user enters 91. What is printed after \"Guess a number\"?",
     "o": [
      [
       "Item found at index 9",
       "Correct. mid goes 4, 7, 8, 9, and arr[9] = 91."
      ],
      [
       "Item found at index 10",
       "There are 10 elements but the indexes run from 0 to 9."
      ],
      [
       "Item not found",
       "The loop condition is beg &lt;= end, so the last single element is still checked."
      ],
      [
       "Item found at index 4",
       "index 4 is the first mid, which holds 16. The search goes on from there."
      ]
     ],
     "a": 0
    },
    {
     "q": "A Java program runs <code>int intArr[] = {10,20,15,22,35};</code> then <code>Arrays.sort(intArr);</code> What does <code>Arrays.binarySearch(intArr, 20)</code> return?",
     "o": [
      [
       "1",
       "This is the index of 20 before sorting. The search runs on the sorted array."
      ],
      [
       "3",
       "After sorting, index 3 holds 22, the key of the example in the slides."
      ],
      [
       "2",
       "Correct. The sorted array is {10, 15, 20, 22, 35}, and 20 is at index 2."
      ],
      [
       "-1",
       "A negative result means that the key is missing. 20 is in the array."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is the space complexity of the recursive binary search?",
     "o": [
      [
       "O(1)",
       "This is the iterative version, which keeps only Low, High and Mid."
      ],
      [
       "O(log n)",
       "Correct. Every open call has a frame on the stack, and the calls are about log n deep."
      ],
      [
       "O(n)",
       "The array is not copied in the calls, and the number of open calls is only about log n."
      ],
      [
       "O(n log n)",
       "No part of the algorithm stores this much. This order belongs to the time of merge sort."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which recurrence describes the recursive binary search?",
     "o": [
      [
       "T(n) = 2T(n/2) + 1",
       "Two calls are written in the code, but only one of them runs in each call."
      ],
      [
       "T(n) = T(n-1) + 1",
       "This drops one element each time, like linear search. Binary search drops one half."
      ],
      [
       "T(n) = T(n/2) + n",
       "The work in one call is a few comparisons, not a pass over n elements."
      ],
      [
       "T(n) = T(n/2) + 1",
       "Correct. One call on half of the elements plus constant work, which gives O(log n)."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "In binary search, the key is <b>larger</b> than A[mid]. What is done next?",
     "o": [
      [
       "low = mid + 1",
       "Correct. The left half and mid itself cannot hold the key, so the search continues on the right."
      ],
      [
       "high = mid - 1",
       "This continues in the left half, which is right only when the key is smaller than A[mid]."
      ],
      [
       "low = mid",
       "mid was already compared. Keeping it can repeat the same mid for ever."
      ],
      [
       "high = mid + 1",
       "This moves the wrong limit and does not remove the left half."
      ]
     ],
     "a": 0
    },
    {
     "q": "Binary search (mid = (first + last)/2) is used for the key 21 in the <b>unsorted</b> array 20 25 19 22 15 10 30 21. What is the result?",
     "o": [
      [
       "Found at index 7",
       "21 is really there, but the first comparison (21 &lt; 22) throws away the right half with index 7."
      ],
      [
       "Found at index 3",
       "Index 3 is the first middle and holds 22, which is not the key."
      ],
      [
       "Not found, although 21 is in the array",
       "Correct. The values seen are 22, 25, 20 and then first &gt; last. Binary search needs sorted data."
      ],
      [
       "The program stops with an error",
       "Nothing illegal happens. The answer is simply wrong, which is more dangerous."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is the greatest number of comparisons binary search needs in a sorted array of 1000 elements?",
     "o": [
      [
       "1000",
       "This is the worst case of linear search."
      ],
      [
       "10",
       "Correct. floor(log<sub>2</sub> 1000) + 1 = 9 + 1 = 10."
      ],
      [
       "500",
       "This is what is left after the first comparison, not the number of comparisons."
      ],
      [
       "32",
       "This is about √1000, the cost of jump search."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the linear search program of Lab 2, what does <code>flag == false</code> after the loop mean?",
     "o": [
      [
       "The key is the first element",
       "In that case flag was set to true in the first iteration, before break."
      ],
      [
       "The array is not sorted",
       "Linear search never checks the order of the elements."
      ],
      [
       "The loop has not started",
       "The test is written after the loop, so the loop has already finished."
      ],
      [
       "No element equals the key",
       "Correct. flag becomes true only when key == arr[i], so the program prints Item not found."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the main advantage of binary search over linear search?",
     "o": [
      [
       "It works on unsorted arrays",
       "The opposite: binary search needs a sorted array. Linear search is the one that works on unsorted data."
      ],
      [
       "It uses less memory",
       "Both need O(1) extra space in the loop version, and the recursive binary search needs O(log n), which is more."
      ],
      [
       "It has better time complexity for large datasets",
       "Correct. Binary search is O(log n) and linear search is O(n), so for large sorted data it needs far fewer comparisons (L4, Binary Search)."
      ],
      [
       "It is easier to implement",
       "Linear search is easier: one loop and one comparison. Binary search has low, high and mid to update."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "The best case for linear search O ( n log n ).",
     "o": [
      [
       "True",
       "Linear search never needs n log n. Even its worst case is only O(n), when the item is last or missing."
      ],
      [
       "False",
       "Correct. The best case is when the item is at the first location: one comparison, O(1) (L1, Characteristics of Best Case)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The worst case complexity of binary search using recursion O ( nlogn ).",
     "o": [
      [
       "True",
       "n log n comes from two calls and n work, as in merge sort. Binary search makes one call on half the array and constant work."
      ],
      [
       "False",
       "Correct. The recursive binary search has T(n) = T(n/2) + 1, which gives O(log n) by the master theorem (L4, Recursive Binary Search Algorithm)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Binary search is a fast search algorithm with run-time complexity of O(log n).",
     "o": [
      [
       "True",
       "Correct. This is the sentence of the slides word for word: binary search is a fast search algorithm with run-time complexity of O(log n) (L4, Binary Search)."
      ],
      [
       "False",
       "Each comparison throws away half of the sorted array, so about log n comparisons are enough. It is not slower than that."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25, Exam 2023/24"
    },
    {
     "q": "Which method is practical to perform a single search in an unsorted list of elements?",
     "o": [
      [
       "Sequential search",
       "Correct. For one search in an unsorted list we check the items one by one, O(n). Sorting first would cost more than the search itself (L4, Linear Search)."
      ],
      [
       "Bubble sort",
       "Bubble sort is a sorting method, not a search, and it costs O(n^2) before you even start searching."
      ],
      [
       "Horspool's method of string matching",
       "Horspool looks for a pattern inside a text string. It is not for finding one element in a list."
      ],
      [
       "Brute force method of string matching",
       "It also looks for a pattern inside a text, character by character, not for a value in a list."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24, Exam 2023/24 CS205"
    },
    {
     "q": "The basic operation of the ___ algorithm is the comparison between the element and the array given.",
     "o": [
      [
       "Binary search",
       "Correct. Binary search repeats one operation: compare the wanted element with the middle element of the given array (L4, Binary Search)."
      ],
      [
       "Greedy",
       "Greedy is a general strategy: its operation is making the best local choice, not comparing one key with an array."
      ],
      [
       "Brute force",
       "Brute force is a general strategy too: try all the possibilities. It has no single fixed basic operation."
      ],
      [
       "Insertion sort",
       "The closest one, but insertion sort compares elements of the array with each other in order to move them. Here one given element is compared with the array."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24, Exam 2023/24 CS205"
    },
    {
     "q": "The best case for linear search algorithm O(1).",
     "o": [
      [
       "True",
       "Correct. The best case is when the item is present at the first location: one comparison, so O(1) (L1, Characteristics of Best Case)."
      ],
      [
       "False",
       "O(n) is the worst case. In the best case the number of comparisons does not depend on n."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The largest value in a binary search tree is always stored at the right most node of the tree.",
     "o": [
      [
       "True",
       "Correct. In a binary search tree larger values go to the right, so going right until there is no right child ends at the largest value ‡ (from the Data Structures course)."
      ],
      [
       "False",
       "The smallest value is the one at the left most node. Nothing can be larger than the right most node, or it would be to its right."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "Binary search is always faster than linear search.",
     "o": [
      [
       "True",
       "The word always makes it wrong: with unsorted data, a very small list or a key at the start, linear search wins."
      ],
      [
       "False",
       "Correct. Not always. Binary search needs a sorted array, and if the key is the first element linear search finds it in one comparison, O(1) (L1, best case; L4)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24, Exam 2023/24 CS205"
    },
    {
     "q": "Which of the following searching algorithm is fastest",
     "o": [
      [
       "binary search",
       "Correct. Binary search is a fast search algorithm with O(log n), the smallest order of the three. It needs a sorted array (L4, Binary Search)."
      ],
      [
       "linear search",
       "Linear search is O(n): it checks the items one by one."
      ],
      [
       "jump search",
       "Jump search moves in blocks of size √n and takes O(√n), which is slower than O(log n) ‡."
      ],
      [
       "all are equally fast",
       "Their orders are different: O(log n), O(√n) and O(n) are not equal."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 CS205"
    },
    {
     "q": "Which of the following searching algorithm is fastest when the input array is not sorted but has uniformly distributed values",
     "o": [
      [
       "linear search",
       "Correct. The key words are: not sorted. Linear search is the only one of the four that works on an unsorted array (L4). The words uniformly distributed are there to pull you to interpolation search."
      ],
      [
       "jump search",
       "Jump search jumps over blocks and trusts the order of the values, so it needs a sorted array ‡."
      ],
      [
       "interpolation search",
       "Interpolation search is the best for uniformly distributed values, but only if the array is sorted ‡."
      ],
      [
       "binary search",
       "Binary search throws away half of the array after a comparison. In an unsorted array this can throw away the answer."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 CS205"
    },
    {
     "q": "Which of the following is not an application of binary search",
     "o": [
      [
       "To search in unordered list",
       "Correct. For binary search to work, the data collection must be in sorted form. An unordered list is exactly where it cannot be used (L4, How Binary Search Works)."
      ],
      [
       "Debugging",
       "It is an application: halve the code or the versions again and again until the faulty part is found ‡."
      ],
      [
       "Union of intervals",
       "It is an application: the intervals are ordered by their ends, then binary search finds where a new one fits ‡."
      ],
      [
       "To find the lower/upper bound in an ordered sequence",
       "It is an application: the sequence is ordered, so halving finds the first or the last position of a value."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 CS205"
    },
    {
     "q": "the average case time complexity of binary search using recursion O(logn).",
     "o": [
      [
       "True",
       "Correct. Recursive binary search has T(n) = T(n/2) + 1, which gives O(log n) by the master theorem, on average and in the worst case (L4, Recursive Binary Search)."
      ],
      [
       "False",
       "Recursion changes the space to O(log n), not the time. Only the best case is smaller: O(1)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 CS205"
    }
   ]
  },
  {
   "n": 5,
   "title": "Merge Sort and Quick Sort",
   "notes": [
    {
     "h": "Merge sort: the idea",
     "pts": [
      "<b>Definition (slide):</b> merge sort is a sorting technique based on the <b>divide and conquer</b> technique. With worst case time complexity being <b>O(n log n)</b>, it is one of the most respected algorithms.",
      "Merge sort first <b>divides the array into equal halves</b> and then <b>combines them in a sorted manner</b>.",
      "<b>The three steps:</b> (1) <b>Divide</b> the n elements into two halves. (2) <b>Conquer</b>: sort each half by calling merge sort again. (3) <b>Combine</b>: merge the two sorted halves into one sorted array.",
      "<b>Where it stops:</b> an array of <b>one element</b> is already sorted, so it is returned as it is. This is the base case.",
      "<b>In three steps (handout, older material):</b> Step 1: if it is only one element in the list it is already sorted, return. Step 2: divide the list recursively into two halves until it can no more be divided. Step 3: merge the smaller lists into a new list in sorted order.",
      "All the real work is in the <b>merge</b>. Dividing changes nothing in the order of the elements."
     ]
    },
    {
     "h": "Mergesort and Merge: the two algorithms",
     "code": "ALGORITHM Mergesort(A[0..n-1])\n// Sorts A[0..n-1] by recursive mergesort\n// Input:  array A[0..n-1] of orderable elements\n// Output: A sorted in nondecreasing order\nif n > 1\n  copy A[0 .. floor(n/2)-1] to B[0 .. floor(n/2)-1]\n  copy A[floor(n/2) .. n-1] to C[0 .. ceil(n/2)-1]\n  Mergesort(B[0 .. floor(n/2)-1])\n  Mergesort(C[0 .. ceil(n/2)-1])\n  Merge(B, C, A)\n\nALGORITHM Merge(B[0..p-1], C[0..q-1], A[0..p+q-1])\n// Merges two sorted arrays into one sorted array\n// Input:  B and C, both sorted\n// Output: sorted A of the elements of B and C\ni = 0;  j = 0;  k = 0\nwhile i < p and j < q do\n  if B[i] <= C[j]\n    A[k] = B[i];  i = i + 1\n  else\n    A[k] = C[j];  j = j + 1\n  k = k + 1\nif i = p\n  copy C[j..q-1] to A[k..p+q-1]\nelse\n  copy B[i..p-1] to A[k..p+q-1]",
     "pts": [
      "<b>Mergesort</b> does the dividing: copy the first half to B and the second half to C, sort each one by calling itself, then call Merge. <b>Learn this pair by heart:</b> the 2025/26 final asked to write it.",
      "<b>Merge</b> uses three indexes: <b>i</b> walks in B, <b>j</b> walks in C, <b>k</b> is the next free place in A. All start at 0.",
      "Compare B[i] with C[j]. The <b>smaller</b> one goes to A[k], and only its own index moves. k moves every time.",
      "When one array is finished (i = p means B is finished), <b>copy the rest</b> of the other one. It is already sorted, so no comparison is needed.",
      "The test is <b>&lt;=</b>, so for equal elements the one from B (the left half) goes first. This keeps equal elements in their original order: merge sort is <b>stable</b> ‡.",
      "<b>Odd n:</b> floor(n/2) elements go to B, the rest to C. For n = 7 the slide algorithm splits <b>3 + 4</b>. The solution of Sheet 3 splits <b>4 + 3</b>. Both are right and give the same sorted array."
     ]
    },
    {
     "h": "Merge sort example 1: 8 3 2 9 7 1 5 4",
     "table": [
      [
       "Phase",
       "Arrays"
      ],
      [
       "Start",
       "8 3 2 9 7 1 5 4"
      ],
      [
       "Divide 1",
       "8 3 2 9 | 7 1 5 4"
      ],
      [
       "Divide 2",
       "8 3 | 2 9 | 7 1 | 5 4"
      ],
      [
       "Divide 3",
       "8 | 3 | 2 | 9 | 7 | 1 | 5 | 4"
      ],
      [
       "Merge 1",
       "3 8 | 2 9 | 1 7 | 4 5"
      ],
      [
       "Merge 2",
       "2 3 8 9 | 1 4 5 7"
      ],
      [
       "Merge 3",
       "1 2 3 4 5 7 8 9"
      ]
     ],
     "pts": [
      "The figure of the slide is a diamond: the top half <b>divides</b> down to single elements, the bottom half <b>merges</b> back up to the full array. In the exam draw both halves.",
      "8 elements need <b>3 levels</b> of dividing and 3 levels of merging, because log<sub>2</sub> 8 = 3.",
      "<b>The last merge, step by step</b> (2 3 8 9 with 1 4 5 7): 2 with 1 → take 1; 2 with 4 → take 2; 3 with 4 → take 3; 8 with 4 → take 4; 8 with 5 → take 5; 8 with 7 → take 7. The right part is finished, so copy 8 9. That is 6 comparisons.",
      "<b>Same picture in the older slides</b> with 14 33 27 10 35 19 42 44: pairs 14 33 | 10 27 | 19 35 | 42 44, then 10 14 27 33 | 19 35 42 44, then <b>10 14 19 27 33 35 42 44</b>. (The handout prints 10 14 33 27 in the middle row: a slip, the merged part must be 10 14 27 33 ‡.)",
      "<b>Lab example (older lab)</b> 7 3 2 16 24 4 11 9: pairs 3 7 | 2 16 | 4 24 | 9 11, then 2 3 7 16 | 4 9 11 24, then <b>2 3 4 7 9 11 16 24</b>."
     ],
     "fig": [
      "al-5-tree"
     ],
     "figAt": {
      "al-5-tree": 1
     },
     "figH": {
      "al-5-tree": "Divide down, merge up: the whole diamond"
     }
    },
    {
     "h": "The merge step with L, R and infinity",
     "table": [
      [
       "Figure",
       "Compare L[i], R[j]",
       "Taken",
       "Sorted part of A after it"
      ],
      [
       "(a) → (b)",
       "2, 1",
       "1 from R",
       "1"
      ],
      [
       "(b) → (c)",
       "2, 2",
       "2 from L",
       "1 2"
      ],
      [
       "(c) → (d)",
       "4, 2",
       "2 from R",
       "1 2 2"
      ],
      [
       "(d) → (e)",
       "4, 3",
       "3 from R",
       "1 2 2 3"
      ],
      [
       "(e) → (f)",
       "4, 6",
       "4 from L",
       "1 2 2 3 4"
      ],
      [
       "(f) → (g)",
       "5, 6",
       "5 from L",
       "1 2 2 3 4 5"
      ],
      [
       "(g) → (h)",
       "7, 6",
       "6 from R",
       "1 2 2 3 4 5 6"
      ],
      [
       "(h) → (i)",
       "7, ∞",
       "7 from L",
       "1 2 2 3 4 5 6 7"
      ]
     ],
     "pts": [
      "<b>Second figure of the slides</b>, read from the bottom up: initial sequence 5 2 4 7 1 3 2 6 → pairs 2 5 | 4 7 | 1 3 | 2 6 → 2 4 5 7 | 1 2 3 6 → sorted sequence <b>1 2 2 3 4 5 6 7</b>.",
      "The merge step figure shows its <b>last merge</b>. The two sorted halves are copied to L = 2 4 5 7 and R = 1 2 3 6, and an <b>infinity ∞</b> is added at the end of each. The table shows the 8 steps, pictures (a) to (i).",
      "<b>Why infinity?</b> It is a guard (sentinel). When a part is finished its next value is ∞, which is never smaller, so the other part is taken automatically. No test for \"is this array finished?\" is needed.",
      "In step (b) → (c) both values are 2 and the one from <b>L</b> is taken first, because of &lt;=.",
      "This part of A is A[9..16] in the figure, so k goes from 9 to 17. Dark cells in L and R are already copied; dark cells in A are old values that will be overwritten."
     ],
     "fig": [
      "al-5-merge"
     ],
     "figAt": {
      "al-5-merge": 2
     },
     "figH": {
      "al-5-merge": "One merge, element by element"
     }
    },
    {
     "h": "Sheet 3 question 6 (the exam question): 38 27 43 3 9 82 10",
     "table": [
      [
       "Phase",
       "Arrays"
      ],
      [
       "Start",
       "38 27 43 3 9 82 10"
      ],
      [
       "Divide 1",
       "38 27 43 3 | 9 82 10"
      ],
      [
       "Divide 2",
       "38 27 | 43 3 | 9 82 | 10"
      ],
      [
       "Divide 3",
       "38 | 27 | 43 | 3 | 9 | 82 | 10"
      ],
      [
       "Merge 1",
       "27 38 | 3 43 | 9 82 | 10"
      ],
      [
       "Merge 2",
       "3 27 38 43 | 9 10 82"
      ],
      [
       "Merge 3",
       "3 9 10 27 38 43 82"
      ]
     ],
     "pts": [
      "<b>The question:</b> apply the merge sort algorithm to sort the data in ascending order. Show how the list is divided, then how the parts are merged. It came word for word in the 2025/26 final (6 marks).",
      "7 elements: the solution of the sheet takes <b>4 on the left and 3 on the right</b>. The single 10 has nobody to merge with in the first merge row, so it goes down alone.",
      "<b>Order of the work</b> (green numbers 1 to 20 in the solution): the program finishes the <b>whole left half first</b>. 1 split all; 2 split 38 27 43 3; 3 split 38 27; 4, 5 single 38, 27; 6 merge 27 38; 7 split 43 3; 8, 9 single 43, 3; 10 merge 3 43; 11 merge 3 27 38 43; then the right half: 12 split 9 82 10; 13 split 9 82; 14, 15 single 9, 82; 16 merge 9 82; 17, 18 the 10 alone; 19 merge 9 10 82; 20 the final merge.",
      "<b>Last merge</b> (3 27 38 43 with 9 10 82): take 3, 9, 10, 27, 38, 43 with 6 comparisons, then copy 82.",
      "<b>With the slide algorithm</b> (3 + 4): 38 27 43 | 3 9 82 10 → 38 | 27 43 | 3 9 | 82 10 → merge 27 43 and 3 9 and 10 82 → 27 38 43 | 3 9 10 82 → <b>3 9 10 27 38 43 82</b>. The same answer."
     ],
     "fig": [
      "al-5-order"
     ],
     "figAt": {
      "al-5-order": 2
     },
     "figH": {
      "al-5-order": "The exam array in the program's own order, 1 to 20"
     }
    },
    {
     "h": "Merge sort analysis",
     "formula": [
      "T(n) = Theta(1)             if n = 1",
      "T(n) = 2T(n/2) + Theta(n)   if n > 1",
      "Total = cn lg n + cn  ->  O(n log n)",
      "Space = Theta(n), not in place"
     ],
     "pts": [
      "<b>Divide:</b> just computes the middle of the subarray, so D(n) = Θ(1). <b>Conquer:</b> recursively solves two subproblems, each of size n/2, which contributes 2T(n/2). <b>Combine:</b> MERGE on an n-element subarray takes C(n) = Θ(n).",
      "<b>Recurrence:</b> at every step the elements are divided by 2, so <b>b = 2</b>; 2 subproblems are solved each time, so <b>a = 2</b>; f(n) = n.<span class=\"ltr\">T(n) = 2T(n/2) + n</span>",
      "<b>Master theorem:</b> n<sup>log<sub>b</sub> a</sup> = n<sup>1</sup> = n, equal to f(n). This is the equal case (case 2), so <b>T(n) = Θ(n log n)</b>.",
      "<b>Recursion tree</b> (slide figure): the root costs cn; below it two nodes of cn/2; then four of cn/4; and so on down to n leaves of cost c. <b>Every level adds up to cn.</b> There are lg n + 1 levels, so the total is <b>cn lg n + cn</b>, which is Θ(n lg n).",
      "<b>Counting comparisons exactly:</b> merging into n elements needs at most n - 1 comparisons, so T(n) = 2T(n/2) + n - 1 with T(1) = 0. The slide leaves \"= ???\" and gives n log n. For n a power of 2 the worst case is <b>n log<sub>2</sub> n - n + 1</b> ‡: for n = 8 that is 24 - 8 + 1 = 17.",
      "<b>Best, average and worst are all O(n log n)</b> ‡, because the splitting does not look at the values at all.",
      "<b>Space:</b> merge sort does <b>not sort \"in place\"</b>: it needs temporary space for the Merge subroutine, <b>Θ(n)</b>. This is its main disadvantage."
     ],
     "fig": [
      "al-5-rec"
     ],
     "figAt": {
      "al-5-rec": 3
     },
     "figH": {
      "al-5-rec": "The recursion tree: every level adds up to cn"
     }
    },
    {
     "h": "Quick sort: the idea and the pivot",
     "pts": [
      "<b>Definition (slide):</b> quicksort <b>partitions</b> an array and then <b>calls itself recursively twice</b> to sort the two resulting subarrays. It is quite efficient for large-sized data sets.",
      "<b>Pivot</b> = the partitioning element. After one partition, everything on its left is smaller (or equal), everything on its right is larger (or equal), and <b>the pivot is in its final position</b>.",
      "<b>Divide and conquer steps:</b> Divide = partition around the pivot. Conquer = sort the two subarrays recursively. Combine = nothing to do, because the parts are already in place.",
      "<b>Two subarrays, not three.</b> The pivot stands between them but it is one finished element, not a subarray to sort. This is a True/False trap in two papers.",
      "<b>Recursion stops</b> when a part has 0 or 1 element (right - left &lt;= 0).",
      "<b>Slide error ‡:</b> the slide says its \"average and worst-case complexity are O(n<sup>2</sup>), respectively\". Only the <b>worst</b> case is O(n<sup>2</sup>). The <b>average is O(n log n)</b>, as the analysis slide itself says. (The handout has the opposite slip: it gives n log n for both.)"
     ]
    },
    {
     "h": "Quick sort, pivot is right: the algorithm",
     "code": "procedure quickSort(left, right)\n  if right - left <= 0\n    return\n  else\n    pivot = A[right]\n    partition = partitionFunc(left, right, pivot)\n    quickSort(left, partition - 1)\n    quickSort(partition + 1, right)\n  end if\nend procedure\n\nfunction partitionFunc(left, right, pivot)\n  leftPointer  = left - 1     // slide: left\n  rightPointer = right        // slide: right - 1\n  while True do\n    while A[++leftPointer] < pivot do\n      // do-nothing\n    end while\n    while rightPointer > 0 && A[--rightPointer] > pivot do\n      // do-nothing\n    end while\n    if leftPointer >= rightPointer\n      break\n    else\n      swap leftPointer, rightPointer\n    end if\n  end while\n  swap leftPointer, right\n  return leftPointer\nend function",
     "pts": [
      "<b>quickSort:</b> pivot = the last element A[right]. Partition returns the final place of the pivot. Then sort the part before it and the part after it.",
      "<b>partitionFunc:</b> leftPointer walks right while the values are <b>smaller</b> than the pivot. rightPointer walks left while the values are <b>greater</b> than the pivot. When both stop, swap the two values and go on.",
      "When the pointers meet or cross (leftPointer &gt;= rightPointer), stop. Then <b>swap A[leftPointer] with the pivot</b> at the right end, and return leftPointer.",
      "<b>Slide error ‡:</b> the slide starts with leftPointer = left and rightPointer = right - 1. But ++ and -- move <b>before</b> reading, so the left pointer skips the first element and the right pointer skips the one before the pivot. We ran the printed version on the slide's own array: pass 1 gives 35 27 19 10 14 <b>31</b> 33 44 26 42 (35 on the left of 31, 26 on its right), and the final array is not sorted. Correct start (as in the handout): <b>left - 1</b> and <b>right</b>.",
      "<b>Cut on the slide:</b> the last two lines (swap leftPointer, right and return leftPointer) do not appear in the new slide; they are in the older slides and in the handout. Write them.",
      "<b>Steps of the handout (older material):</b> (1) choose the highest index value as pivot; (2) take two variables to point left and right of the list excluding the pivot; (3) left points to the low index; (4) right points to the high; (5) while the value at left is less than the pivot move right; (6) while the value at right is greater than the pivot move left; (7) if both step 5 and step 6 do not match, swap left and right; (8) if left ≥ right, the point where they met is the new pivot place."
     ],
     "fig": [
      "al-5-last"
     ],
     "figAt": {
      "al-5-last": 3
     },
     "figH": {
      "al-5-last": "Pivot right: the corrected start against the printed one"
     }
    },
    {
     "h": "Trace, pivot is right: 35 33 42 10 14 19 27 44 26 31",
     "table": [
      [
       "Pass (range)",
       "Pivot",
       "Array after the pass"
      ],
      [
       "1 [0..9]",
       "31",
       "26 27 19 10 14 <b>31</b> 33 44 35 42"
      ],
      [
       "2 [0..4]",
       "14",
       "10 <b>14</b> 19 26 27 31 33 44 35 42"
      ],
      [
       "3 [2..4]",
       "27",
       "10 14 19 26 <b>27</b> 31 33 44 35 42"
      ],
      [
       "4 [2..3]",
       "26",
       "10 14 19 <b>26</b> 27 31 33 44 35 42"
      ],
      [
       "5 [6..9]",
       "42",
       "10 14 19 26 27 31 33 35 <b>42</b> 44"
      ],
      [
       "6 [6..7]",
       "35",
       "10 14 19 26 27 31 33 <b>35</b> 42 44"
      ]
     ],
     "pts": [
      "This is the array of the slide \"How Quick Sort Works?\" (the slide shows only the unsorted array; the passes here are worked out by running the corrected algorithm ‡).",
      "<b>Pass 1 in detail, pivot 31:</b><br>(1) left stops at 35, right stops at 26: swap → 26 33 42 10 14 19 27 44 35 31.<br>(2) left stops at 33, right stops at 27: swap → 26 27 42 10 14 19 33 44 35 31.<br>(3) left stops at 42, right stops at 19: swap → 26 27 19 10 14 42 33 44 35 31.<br>(4) left stops at 42 (index 5), right stops at 14 (index 4): crossed. Swap 42 with the pivot → 26 27 19 10 14 <b>31</b> 33 44 35 42.",
      "After pass 1 the value 31 is at index 5 forever. Left part: 26 27 19 10 14. Right part: 33 44 35 42.",
      "The program always finishes the <b>left part first</b> (passes 2 to 4), then the right part (passes 5 and 6), because quickSort(left, partition - 1) is called first."
     ]
    },
    {
     "h": "Quick sort, pivot is left: Hoare's partitioning",
     "code": "Algorithm Partition(A[l..r])\n// Partitions a subarray by using its first\n// element as a pivot\n// Input:  subarray A[l..r] of A[0..n-1], l < r\n// Output: the split position is returned\np = A[l]\ni = l;  j = r + 1\nrepeat\n  repeat i = i + 1 until A[i] >= p\n  repeat j = j - 1 until A[j] <= p   // slide: < p\n  swap(A[i], A[j])\nuntil i >= j\nswap(A[i], A[j])   // undo last swap when i >= j\nswap(A[l], A[j])\nreturn j",
     "pts": [
      "<b>The four steps of the slide:</b> (1) Select a pivot (partitioning element): here, the <b>first element</b>. (2) Rearrange the list so that all the elements in the first s positions are <b>smaller than or equal</b> to the pivot and all the elements in the remaining n - s positions are <b>larger than or equal</b> to the pivot. (3) <b>Exchange the pivot with the last element in the first subarray</b>: the pivot is now in its final position. (4) Sort the two subarrays recursively.",
      "<b>i</b> goes right and stops at the first value &gt;= p. <b>j</b> goes left and stops at the first value &lt;= p. Swap them and repeat until i &gt;= j.",
      "The loop swaps once <b>too many</b>: the swap is done before the test. So the line after the loop swaps A[i] and A[j] again to <b>undo the last swap</b>.",
      "Then the pivot A[l] is swapped with A[j] and j is returned. <b>With pivot left we swap with j</b> (a small element must go to the front). With pivot right we swap with the left pointer (a large element must go to the end).",
      "<b>Slide note ‡:</b> on the slide the sign in the j line is changed by hand to &lt;. With a strict &lt; and a pivot that is the smallest element, j would run past the start of the array (we ran it: on the array of Sheet 3 it fails at pivot 12). Use <b>&lt;=</b>, as the sheet does (A[H] ≤ A[pp]). Also, if the pivot is the largest element, i needs a limit (a sentinel or a test i ≤ r)."
     ]
    },
    {
     "h": "Sheet 3 questions 2.a and 3: pp, L, H on 21 50 14 19 30 17 40 27 12 13",
     "table": [
      [
       "Pass 1, pivot 21",
       "Array"
      ],
      [
       "Initial, L = 1, H = 9",
       "21 50 14 19 30 17 40 27 12 13"
      ],
      [
       "L stops at 50, H at 13, swap",
       "21 13 14 19 30 17 40 27 12 50"
      ],
      [
       "L stops at 30, H at 12, swap",
       "21 13 14 19 12 17 40 27 30 50"
      ],
      [
       "L stops at 40 (6), H at 17 (5): H &lt; L, swap pp, H",
       "17 13 14 19 12 <b>21</b> 40 27 30 50"
      ]
     ],
     "pts": [
      "<b>Letters of the sheet:</b> pp = pivot point, L = low index, H = high index. Start: pp = first index, L = pp + 1, H = last index.",
      "<b>Rules:</b> move L right until <b>A[L] &gt; A[pp]</b> (or until it passes the end of the range). Move H left until <b>A[H] ≤ A[pp]</b>. If L is still before H, swap them. If <b>H &lt; L</b>, swap pp with H and the pass is finished.",
      "<b>Answer of 2.a</b> (after one pass): <b>17 13 14 19 12 21 40 27 30 50</b>. All items less than 21 are on its left, all items greater are on its right, and 21 is in its correct final position.",
      "<b>Question 3, pass 2</b> (range 0 to 4, pivot 17, L = 1, H = 4): L stops at 19, H stops at 12, swap → 17 13 14 12 19. Then H = 3 &lt; L = 4: swap pp, H → <b>12 13 14 17 19 21 40 27 30 50</b>.",
      "<b>Pass 3</b> (range 0 to 2, pivot 12, L = 1, H = 2): L stops at once at 13; H goes down to 0. H = pp, so the swap changes nothing: <b>12 13 14 17 19 21 40 27 30 50</b>.",
      "<b>A pass = one recursive call</b> (one pivot per pass). The rest, for practice: pass 4 pivot 13 (no change), pass 5 pivot 40 → 12 13 14 17 19 21 30 27 <b>40</b> 50, pass 6 pivot 30 → <b>12 13 14 17 19 21 27 30 40 50</b>."
     ],
     "fig": [
      "al-5-part"
     ],
     "figAt": {
      "al-5-part": 1
     },
     "figH": {
      "al-5-part": "The partition machine: first, last or Hoare"
     }
    },
    {
     "h": "Sheet 3 questions 2.b, 4 and 5: pivot last, and the sorted array",
     "table": [
      [
       "Pass 1, pivot 13 (last)",
       "Array"
      ],
      [
       "Initial, L = 0, H = 8",
       "21 50 14 19 30 17 40 27 12 13"
      ],
      [
       "L stops at 21, H at 12, swap",
       "12 50 14 19 30 17 40 27 21 13"
      ],
      [
       "L stops at 50 (1), H at 12 (0): crossed, swap pp, L",
       "12 <b>13</b> 14 19 30 17 40 27 21 50"
      ]
     ],
     "pts": [
      "<b>2.b, pivot is the last element</b> (the sheet leaves it: \"try to solve as part (a)\"). pp = 9, L = 0, H = 8. L looks for a value greater than 13, H for a value smaller. At the end swap pp with <b>L</b>, not H. Answer: <b>12 13 14 19 30 17 40 27 21 50</b>.",
      "Check: 13 is at index 1, only 12 is smaller than it, and everything on the right is larger.",
      "<b>Question 4, a sorted array</b> 2 5 14 19 30 37 40 47 with the first element as pivot. Pass 1: L = 1 stops at 5, H runs down to 0 = pp, so 2 stays. Pass 2 (pp = 1, L = 2, H = 7): L stops at 14, H runs down to 1, so 5 stays. <b>The array remains the same after each pass.</b>",
      "Each pass divides the current partition into two portions, one of <b>size 0</b> and the other of <b>size n - 1</b>. This is the <b>worst case: the array is sorted and the first or last item is used as pivot</b>.",
      "<b>Question 5:</b> best case <b>O(n log n)</b>, worst case <b>O(n<sup>2</sup>)</b>."
     ]
    },
    {
     "h": "Figures 12-15 and 12-16: median of three pivot",
     "table": [
      [
       "Range sorted",
       "Pivot",
       "Left part",
       "Right part"
      ],
      [
       "78 21 14 97 87 62 74 85 76 45 84 22",
       "62",
       "22 21 14 45",
       "87 74 85 76 97 84 78"
      ],
      [
       "22 21 14 45",
       "22",
       "14 21",
       "45"
      ],
      [
       "14 21",
       "14",
       "(empty)",
       "21"
      ],
      [
       "87 74 85 76 97 84 78",
       "78",
       "76 74",
       "85 97 84 87"
      ],
      [
       "76 74",
       "74",
       "(empty)",
       "76"
      ],
      [
       "85 97 84 87",
       "87",
       "84 85",
       "97"
      ],
      [
       "84 85",
       "84",
       "(empty)",
       "85"
      ]
     ],
     "pts": [
      "<b>Figure 12-15, Quick Sort Pivot:</b> the pivot 62 is at the front: 62 21 14 97 87 22 74 85 76 45 84 78. <b>sortLeft</b> moves right and stops at 97, <b>sortRight</b> moves left and stops at 45, then the two are <b>exchanged</b>.",
      "<b>Where does 62 come from?</b> It is the <b>median of three</b> ‡: compare the first (78), the middle (62) and the last (22) elements and take the middle value, 62. Then put it at the front. The slide names this idea in its improvements.",
      "The next exchange is 87 with 22. Then the pointers cross, 62 is exchanged with 22 → 22 21 14 45 <b>62</b> 87 74 85 76 97 84 78. This is the first row of the tree.",
      "<b>Figure 12-16, Quick Sort Operation</b> is the full tree: each box is a range, the number under it is its pivot, and the two boxes below are the two parts. The table lists it all. Sorted: 14 21 22 45 62 74 76 78 84 85 87 97."
     ],
     "fig": [
      "al-5-median"
     ],
     "figAt": {
      "al-5-median": 3
     },
     "figH": {
      "al-5-median": "Figure 12-16, one range at a time"
     }
    },
    {
     "h": "Quick sort performance and improvements",
     "formula": [
      "Worst:    T(n) = T(n-1) + T(0) + Theta(n)",
      "               = T(n-1) + Theta(n) = Theta(n^2)",
      "Best:     T(n) = 2T(n/2) + Theta(n) = Theta(n lg n)",
      "Balanced: T(n) = T(9n/10) + T(n/10) + cn = O(n lg n)"
     ],
     "pts": [
      "<b>Best case: split in the middle</b>, Θ(n log n). The recurrence is the same as merge sort.",
      "<b>Worst case: sorted array!</b> Θ(n<sup>2</sup>). One part is empty and the other has n - 1 elements, so the costs are n + (n-1) + ... + 1.",
      "<b>Average case: random arrays</b>, Θ(n log n).",
      "<b>Balanced partitioning (slide figure):</b> even a <b>9 to 1</b> split at every level is good. Every level costs at most cn; the shortest path has log<sub>10</sub> n levels and the longest has log<sub>10/9</sub> n levels. Both are Θ(lg n), so the total is still <b>O(n lg n)</b>.",
      "<b>Improvements (slide):</b> (1) better pivot selection: <b>median of three</b> partitioning; (2) <b>switch to insertion sort on small sub files</b>. These combine to <b>20-25% improvement</b>.",
      "<b>Space and stability ‡:</b> quick sort sorts inside the same array (no second array), it only needs the recursion stack, O(log n) on average. It is <b>not stable</b>: far swaps can change the order of equal elements."
     ],
     "fig": [
      "al-5-shape"
     ],
     "figAt": {
      "al-5-shape": 3
     },
     "figH": {
      "al-5-shape": "Good, bad and terrible splits of 31 elements"
     }
    },
    {
     "h": "Older slides: the moving pivot and the Java code of quick sort",
     "code": "public static int partition(int a[], int beg, int end)\n{\n  int left, right, temp, loc, flag;\n  loc = left = beg;\n  right = end;\n  flag = 0;\n  while (flag != 1) {\n    while ((a[loc] <= a[right]) && (loc != right))\n      right--;\n    if (loc == right)\n      flag = 1;\n    else if (a[loc] > a[right]) {\n      temp = a[loc];\n      a[loc] = a[right];\n      a[right] = temp;\n      loc = right;\n    }\n    if (flag != 1) {\n      while ((a[loc] >= a[left]) && (loc != left))\n        left++;\n      if (loc == left)\n        flag = 1;\n      else if (a[loc] < a[left]) {\n        temp = a[loc];\n        a[loc] = a[left];\n        a[left] = temp;\n        loc = left;\n      }\n    }\n  }\n  return loc;\n}\nstatic void quickSort(int a[], int beg, int end)\n{\n  int loc;\n  if (beg < end) {\n    loc = partition(a, beg, end);\n    quickSort(a, beg, loc - 1);\n    quickSort(a, loc + 1, end);\n  }\n}",
     "pts": [
      "<b>Another way to partition (older slides):</b> the pivot starts at the left and <b>moves itself</b>. If the pivot is at the left, compare from the <b>right</b> and move left. If the pivot is at the right, compare from the <b>left</b> and move right. Every wrong pair is a swap with the pivot. Stop when left, right and pivot point to the same element.",
      "<b>Example of the slides</b>, 24 9 29 14 19 27, pivot 24:<br>(1) 24 &lt; 27: move right pointer to 19.<br>(2) 24 &gt; 19: swap → 19 9 29 14 <b>24</b> 27.<br>(3) 19 and 9 are smaller: move left pointer to 29.<br>(4) 29 &gt; 24: swap → 19 9 <b>24</b> 14 29 27.<br>(5) 29 is greater: move right pointer to 14.<br>(6) 24 &gt; 14: swap → 19 9 14 <b>24</b> 29 27.<br>Left, right and pivot meet: 24 is at its exact position.",
      "Left subarray 19 9 14, right subarray 29 27. Quick sort is applied to each in the same manner. Final: <b>9 14 19 24 27 29</b>.",
      "The Java code does exactly this: <b>loc</b> is the place of the pivot, <b>flag = 1</b> means finished. In main the array is {90,23,101,45,65,23,67,89,34,23} and the call is quickSort(arr, 0, 9). Output, one number per line: <b>23 23 23 34 45 65 67 89 90 101</b>.",
      "The middle rows differ from the pp, L, H method (they move different elements), but the pivot ends in the same place. In the exam <b>use the method you are asked for</b>; if none is named, use pp, L, H with the <b>first</b> element as pivot (Sheet 3), and write that choice. The last section has the full list."
     ],
     "fig": [
      "al-5-move"
     ],
     "figAt": {
      "al-5-move": 1
     },
     "figH": {
      "al-5-move": "The pivot that moves itself"
     }
    },
    {
     "h": "Older slides and lab: merge sort programs",
     "code": "// Lab 6 (older lab), first program: the main parts\npublic static int[] divide(int[] array) {\n  if (array.length == 1)\n    return array;\n  int mid = array.length / 2;\n  int[] left  = new int[mid];\n  int[] right = new int[array.length - mid];\n  for (int i = 0; i < left.length; i++)\n    left[i] = array[i];\n  for (int i = 0; i < right.length; i++)\n    right[i] = array[mid + i];\n  left  = divide(left);\n  right = divide(right);\n  return mergeSort(left, right);\n}\n\npublic static int[] mergeSort(int[] left, int[] right) {\n  int[] sortedArr = new int[left.length + right.length];\n  int Rcounter = 0, Lcounter = 0, counter = 0;\n  while (counter < sortedArr.length) {\n    if (Lcounter < left.length && Rcounter < right.length) {\n      if (left[Lcounter] < right[Rcounter]) {\n        sortedArr[counter] = left[Lcounter];\n        Lcounter++;\n      } else {\n        sortedArr[counter] = right[Rcounter];\n        Rcounter++;\n      }\n    } else if (Lcounter == left.length) {\n      sortedArr[counter] = right[Rcounter];\n      Rcounter++;\n    } else if (Rcounter == right.length) {\n      sortedArr[counter] = left[Lcounter];\n      Lcounter++;\n    }\n    counter++;\n  }\n  return sortedArr;\n}",
     "pts": [
      "<b>Lab words:</b> merge sort works by recursively dividing the input array into smaller subarrays and sorting those subarrays, then merging them back together to obtain the sorted array.",
      "<b>Lab pseudocode in words:</b> declare left and right, the extreme indices of the array; left = 0 and right = n - 1; find mid = (left + right) / 2; call mergeSort on (left, mid) and (mid + 1, right); this continues while left &lt; right; then call merge on the 2 subproblems.",
      "<b>Lab slip ‡:</b> the lab algorithm stops with \"if left &gt; right return\". For one element left = right, so it would call itself for ever. The right test is <b>if left &gt;= right return</b>.<pre>MergeSort(arr, left, right):\n  if left &gt;= right\n    return\n  mid = (left + right) / 2\n  mergeSort(arr, left, mid)\n  mergeSort(arr, mid + 1, right)\n  merge(arr, left, mid, right)\nend</pre>",
      "<b>First lab program:</b> <code>divide</code> makes new left and right arrays, <code>mergeSort</code> merges them. Input 8 3 2 9 7 1 5 4, output 1 2 3 4 5 7 8 9. The same program is in the older slides with 2 15 8 6 1 → <b>1 2 6 8 15</b>. Its test is <code>&lt;</code>, so for equal values it takes the right one first and is not stable ‡.",
      "<b>Second lab program:</b> one <code>helper</code> array for all calls. merge copies low..high into helper, then writes the smaller of helper[helperLeft] and helper[helperRight] back to array[current]. At the end only the rest of the <b>left</b> side is copied, because the rest of the right side is already in its place. Input 12 11 13 5 6 7, output <b>5 6 7 11 12 13</b>.",
      "<b>Older slides, Java class MyMergeSort:</b> <code>sort(arr, beg, end)</code>: if beg &lt; end, mid = (beg + end) / 2, sort(beg, mid), sort(mid + 1, end), merge(beg, mid, end). merge copies to LeftArray (mid - beg + 1 elements) and RightArray (end - mid elements), and uses &lt;=. On {90,23,101,45,65,23,67,89,34,23} it prints 23 23 23 34 45 65 67 89 90 101.",
      "<b>Older pseudocode with lists:</b> while a and b have elements, if a[0] &gt; b[0] add b[0] to the end of c and remove it from b, else do the same with a[0]; then empty a into c, then b into c. Its split l1 = a[0]..a[n/2], l2 = a[n/2+1]..a[n] does not fit indexes from 0: with two elements l1 is the whole list. Use a[0..n/2 - 1] and a[n/2..n - 1] ‡.",
      "<b>Lab assignment 1:</b> sort {'b', 'o', 't', 'z', 'a'} with merge sort: use char[] instead of int[]. Divide b o | t z a → t | z a. Merge b o; a z; a t z; then <b>a b o t z</b>."
     ]
    },
    {
     "h": "Which version do I write in the exam?",
     "table": [
      [
       "The question says",
       "Use",
       "End of the pass"
      ],
      [
       "pivot is the first element",
       "pp, L, H (Sheet 3)",
       "swap pp with H"
      ],
      [
       "pivot is the last element",
       "partitionFunc with left - 1 and right",
       "swap the pivot with L"
      ],
      [
       "no pivot is named",
       "pp, L, H, first element",
       "swap pp with H"
      ],
      [
       "merge sort, odd n",
       "4 + 3 split (Sheet 3)",
       "merge back up"
      ]
     ],
     "pts": [
      "<b>Quick sort, first element:</b> trace with pp, L, H as in Sheet 3. If the values are all different, the Hoare code of the slide gives the same array after every pass ‡, so both are safe.",
      "<b>Quick sort, last element:</b> use the corrected start (left - 1 and right), not the printed one. The two-pointer trace with L = 0 and H = the element before the pivot gives the same arrays when the values are all different ‡.",
      "<b>If the pivot is not named</b>, write one line first: \"pivot = first element of the range, one pivot per pass\". Then your rows can be checked.",
      "<b>The moving pivot</b> of the older slides gives other middle rows. Use it only if the question asks for it.",
      "<b>Merge sort:</b> write the slide algorithm (Mergesort and Merge). For 7 elements draw the 4 + 3 tree of the Sheet 3 solution. The algorithm itself copies 3 first, so if you want both parts to agree exactly, write that your tree puts the extra element on the left."
     ]
    }
   ],
   "cards": [
    [
     "Merge sort in one sentence",
     "A divide and conquer sort: divide the array into equal halves, sort each half recursively, then merge them in a sorted manner."
    ],
    [
     "Merge sort: what do Divide, Conquer and Combine cost?",
     "Divide: D(n) = Theta(1), compute the middle. Conquer: 2T(n/2). Combine (MERGE): C(n) = Theta(n)."
    ],
    [
     "Merge sort recurrence and result",
     "T(n) = 2T(n/2) + n, with a = 2, b = 2, f(n) = n. T(n) = O(n log n)."
    ],
    [
     "Total cost in the recursion tree of merge sort",
     "Every level adds up to cn and there are lg n + 1 levels: cn lg n + cn."
    ],
    [
     "Is merge sort in place? How much space?",
     "No. It needs temporary space for the Merge subroutine: Theta(n)."
    ],
    [
     "In Merge(B, C, A), what are i, j and k?",
     "i = next element of B, j = next element of C, k = next free place in A."
    ],
    [
     "In Merge, what happens when i = p?",
     "B is finished, so copy the rest of C, C[j..q-1], to A."
    ],
    [
     "Why put infinity at the end of L and R?",
     "It is a guard: when one part is finished its next value is infinity, so the other part is always taken."
    ],
    [
     "Quick sort in one sentence",
     "It partitions the array around a pivot, then calls itself recursively twice to sort the two resulting subarrays."
    ],
    [
     "What is true after one partition?",
     "The pivot is in its final position; smaller (or equal) elements are on its left, larger (or equal) on its right."
    ],
    [
     "Quick sort with pp, L, H (pivot first): the rules",
     "L moves right until A[L] > A[pp]. H moves left until A[H] <= A[pp]. L < H: swap them. H < L: swap pp with H, pass finished."
    ],
    [
     "Pivot first or pivot last: what is swapped with the pivot at the end?",
     "Pivot first: swap with H (j), a small element. Pivot last: swap with L (leftPointer), a large element."
    ],
    [
     "Best case of quick sort",
     "Split in the middle: T(n) = 2T(n/2) + Theta(n) = Theta(n log n)."
    ],
    [
     "Worst case of quick sort: when and how much?",
     "When the array is sorted and the first or last item is the pivot: T(n) = T(n-1) + Theta(n) = Theta(n^2)."
    ],
    [
     "Average case of quick sort",
     "Random arrays: Theta(n log n)."
    ],
    [
     "Balanced partitioning, 9 to 1 split",
     "T(n) = T(9n/10) + T(n/10) + cn = O(n lg n). Still good."
    ],
    [
     "Two improvements of quick sort in the slides",
     "Median of three partitioning, and switching to insertion sort on small sub files. Together 20-25% improvement."
    ],
    [
     "Median of three",
     "Take the first, middle and last elements and use the middle value of the three as pivot. Example: 78, 62, 22 gives 62."
    ],
    [
     "Merge sort against quick sort: where is the work?",
     "Merge sort: in the combine (merge). Quick sort: in the divide (partition); its combine does nothing."
    ]
   ],
   "qa": [
    [
     "Write a Merge sort algorithm to show how the list is divided then how parts are merged to sort the array.",
     "Mergesort(A[0..n-1])\nif n > 1\n  copy A[0 .. floor(n/2)-1] to B\n  copy A[floor(n/2) .. n-1] to C\n  Mergesort(B)\n  Mergesort(C)\n  Merge(B, C, A)\n\nMerge(B[0..p-1], C[0..q-1], A[0..p+q-1])\ni = 0; j = 0; k = 0\nwhile i < p and j < q do\n  if B[i] <= C[j]\n    A[k] = B[i]; i = i + 1\n  else\n    A[k] = C[j]; j = j + 1\n  k = k + 1\nif i = p\n  copy C[j..q-1] to A[k..p+q-1]\nelse\n  copy B[i..p-1] to A[k..p+q-1]\n\nMergesort divides until one element is left. Merge compares the first elements of the two sorted parts and takes the smaller one each time.",
     "Exam 2025/26"
    ],
    [
     "For the following data, apply the Merge sort algorithm to sort them in an ascending order. Show how the list is divided then how parts are merged: 38, 27, 43, 3, 9, 82, 10.",
     "Divide:\n38 27 43 3 9 82 10\n38 27 43 3 | 9 82 10\n38 27 | 43 3 | 9 82 | 10\n38 | 27 | 43 | 3 | 9 | 82 | 10\nMerge:\n27 38 | 3 43 | 9 82 | 10\n3 27 38 43 | 9 10 82\n3 9 10 27 38 43 82",
     "Sheet 3"
    ],
    [
     "Array 21 50 14 19 30 17 40 27 12 13. Show the array contents after one pass if (a) the pivot is the first element, (b) the pivot is the last element.",
     "(a) Pivot 21, L = 1, H = 9.\nSwap 50 and 13: 21 13 14 19 30 17 40 27 12 50\nSwap 30 and 12: 21 13 14 19 12 17 40 27 30 50\nL = 6, H = 5, so H < L: swap pp, H:\n17 13 14 19 12 21 40 27 30 50\n\n(b) Pivot 13, L = 0, H = 8.\nSwap 21 and 12: 12 50 14 19 30 17 40 27 21 13\nL = 1, H = 0, crossed: swap pp, L:\n12 13 14 19 30 17 40 27 21 50",
     "Sheet 3"
    ],
    [
     "Apply quick sort to 21 50 14 19 30 17 40 27 12 13 in ascending order. Show the result after each of the first three passes (one pivot per pass, pivot = first element of the range).",
     "After pass 1 (pivot 21, range 0 to 9): 17 13 14 19 12 21 40 27 30 50\nAfter pass 2 (pivot 17, range 0 to 4): 12 13 14 17 19 21 40 27 30 50\nAfter pass 3 (pivot 12, range 0 to 2): 12 13 14 17 19 21 40 27 30 50 (no change)",
     "Sheet 3"
    ],
    [
     "Given 2 5 14 19 30 37 40 47, show the array contents after each of the first two passes of quick sort, selecting the first element as a pivot. Why?",
     "The array remains the same after each pass: 2 5 14 19 30 37 40 47.\nEach pass divides the current partition into two portions, one of size 0 and the other of size n - 1.\nReason: the array is sorted. The worst case for quick sort is when the array is sorted and the first or last item is used as pivot.",
     "Sheet 3"
    ],
    [
     "What is the worst and best case complexity of the Quick sort algorithm?",
     "Best: O(n log n), when the pivot splits the array in the middle: T(n) = 2T(n/2) + Theta(n).\nWorst: O(n^2), when the array is sorted and the first or last item is used as pivot: T(n) = T(n-1) + Theta(n).\nAverage (random arrays): O(n log n).",
     "Sheet 3"
    ],
    [
     "Derive the time complexity of merge sort.",
     "Divide: compute the middle, Theta(1).\nConquer: two subproblems of size n/2, 2T(n/2).\nCombine: merge n elements, Theta(n).\nSo T(n) = 2T(n/2) + n, T(1) = constant.\nMaster theorem: a = 2, b = 2, n^(log2 2) = n = f(n), the equal case, so T(n) = Theta(n log n).\nRecursion tree: each level costs cn and there are lg n + 1 levels: cn lg n + cn = Theta(n lg n)."
    ],
    [
     "Compare merge sort and quick sort.",
     "Strategy: both are divide and conquer.\nWork: merge sort works in the merge; quick sort works in the partition.\nBest and average: both O(n log n).\nWorst: merge sort O(n log n); quick sort O(n^2).\nSpace: merge sort needs Theta(n) extra; quick sort sorts inside the array.\nStable: merge sort yes; quick sort no ‡.\nIn practice: quick sort is usually faster, which is why the course calls it the fastest."
    ]
   ],
   "quiz": [
    {
     "q": "Given the array 21 50 14 19 30 17 40 27 12 13, show the array contents after one pass only if the pivot is the first element.",
     "o": [
      [
       "17 13 14 19 12 21 40 27 30 50",
       "Correct. Swap 50 with 13, swap 30 with 12, then H (index 5) is before L (index 6), so the pivot 21 is swapped with A[H] = 17."
      ],
      [
       "40 13 14 19 12 17 21 27 30 50",
       "This swaps the pivot with A[L] = 40 instead of A[H]. Then 40, which is larger than 21, lands on its left."
      ],
      [
       "21 13 14 19 12 17 40 27 30 50",
       "The two swaps are right, but the last step is missing: the pivot must be swapped with A[H]."
      ],
      [
       "12 13 14 17 19 21 27 30 40 50",
       "This is the fully sorted array. One pass only fixes the place of one pivot."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "Given the array 21 50 14 19 30 17 40 27 12 13, show the array contents after one pass only if the pivot is the last element (solve it like the pp, L, H method, with L = 0 and H = 8).",
     "o": [
      [
       "17 13 14 19 12 21 40 27 30 50",
       "This is the result when the pivot is the first element, 21. Here the pivot is 13."
      ],
      [
       "12 50 14 19 30 17 40 27 21 13",
       "The swap of 21 and 12 is right, but the pivot 13 was not moved to its final place."
      ],
      [
       "12 13 14 19 30 17 40 27 21 50",
       "Correct. Swap 21 with 12; then L = 1 and H = 0 have crossed, so the pivot 13 is swapped with A[L] = 50."
      ],
      [
       "13 50 14 19 30 17 40 27 21 12",
       "This swaps the pivot with A[H] = 12. With the pivot on the right it must be swapped with A[L]."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "Quick sort (pivot = first element of the range, one pivot per pass) on 21 50 14 19 30 17 40 27 12 13. The array after pass 1 is 17 13 14 19 12 21 40 27 30 50. What is it after pass 2?",
     "o": [
      [
       "17 13 14 12 19 21 40 27 30 50",
       "This is the middle of pass 2: 19 and 12 are swapped, but the pivot 17 is not in its place yet."
      ],
      [
       "12 13 14 17 19 21 40 27 30 50",
       "Correct. In the range 0 to 4 with pivot 17: swap 19 with 12, then H = 3 is before L = 4, so swap 17 with 12."
      ],
      [
       "17 13 14 19 12 21 30 27 40 50",
       "This works on the right part first. Pass 2 is the next recursive call, on the left part."
      ],
      [
       "12 13 14 17 19 21 27 30 40 50",
       "This also sorts the right part, which needs more passes. Pass 2 touches only indexes 0 to 4."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "Quick sort with the first element as pivot on 2 5 14 19 30 37 40 47. What is the array after the first two passes?",
     "o": [
      [
       "5 2 14 19 30 37 40 47",
       "2 is the smallest element, so H runs down to the pivot itself. Nothing is swapped with 5."
      ],
      [
       "47 40 37 30 19 14 5 2",
       "This is descending order. Quick sort here sorts in ascending order and never reverses the array."
      ],
      [
       "14 5 2 19 30 37 40 47",
       "A swap of 2 with 14 needs a stop of H at 14, but 14 is greater than 2, so H passes it."
      ],
      [
       "It stays the same",
       "Correct. The array is already sorted: each pass gives one part of size 0 and one of size n - 1."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "What is the worst and best case complexity of the Quick sort algorithm?",
     "o": [
      [
       "Best O(n), worst O(n<sup>2</sup>)",
       "This is insertion sort. Quick sort must partition at about log n levels even in its best case."
      ],
      [
       "Best O(n log n), worst O(n<sup>2</sup>)",
       "Correct. Best: the pivot splits in the middle. Worst: the array is sorted and the first or last item is the pivot."
      ],
      [
       "Best O(n log n), worst O(n log n)",
       "This is merge sort, which always splits in the middle. Quick sort depends on the pivot."
      ],
      [
       "Best O(n<sup>2</sup>), worst O(n<sup>2</sup>)",
       "This is selection sort, which always scans the whole unsorted part."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "Merge sort on 38 27 43 3 9 82 10, divided 4 + 3 as in the solution of the sheet. What are the parts just before the last merge?",
     "o": [
      [
       "3 27 38 43 | 9 10 82",
       "Correct. The left four are sorted, the right three are sorted, and one merge is left."
      ],
      [
       "27 38 | 3 43 | 9 82 | 10",
       "This is one row earlier, after the first merges of single elements into pairs."
      ],
      [
       "3 27 38 43 | 9 82 10",
       "The right part is not sorted: 9 82 and 10 must be merged into 9 10 82 first."
      ],
      [
       "27 38 43 | 3 9 10 82",
       "This is the row of a 3 + 4 split, as the slide algorithm would do. The question says 4 + 3."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "In the merge step of the slides L = 2 4 5 7 ∞ and R = 1 2 3 6 ∞. After 1 and one 2 are copied to A, which value is copied next?",
     "o": [
      [
       "4 from L",
       "L is at 4 now, but R is at 2, and 2 is smaller than 4."
      ],
      [
       "3 from R",
       "R still has its 2 before the 3. No element can be skipped."
      ],
      [
       "2 from R",
       "Correct. The first 2 came from L because of &lt;=. Now L[2] = 4 is compared with R[2] = 2, so the 2 of R is taken."
      ],
      [
       "∞ from L",
       "Infinity is only a guard at the end. It is reached after all real values of that part are copied."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "The older slides partition 24 9 29 14 19 27 with a moving pivot (24 is swapped each time it meets a wrong element). What is the array when left, right and pivot meet?",
     "o": [
      [
       "9 14 19 24 27 29",
       "This is the array after quick sort is also applied to the two subarrays, not after one partition."
      ],
      [
       "19 9 24 14 29 27",
       "This is before the last swap: 14 is smaller than 24 and still on its right."
      ],
      [
       "24 9 14 19 29 27",
       "24 cannot stay first: three elements are smaller than it, so it must end at index 3."
      ],
      [
       "19 9 14 24 29 27",
       "Correct. Swaps: 24 with 19, 24 with 29, 24 with 14. Now 19 9 14 are on the left and 29 27 on the right."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "Merge sort on 9 4 6 2 8 1 7 3. What is the array after the pairs are merged into groups of four?",
     "o": [
      [
       "4 9 | 2 6 | 1 8 | 3 7",
       "This is the row of sorted pairs, one merge level earlier."
      ],
      [
       "2 4 6 9 | 1 3 7 8",
       "Correct. 4 9 with 2 6 gives 2 4 6 9, and 1 8 with 3 7 gives 1 3 7 8."
      ],
      [
       "1 2 3 4 | 6 7 8 9",
       "Merge sort does not send the small values to the left half. Each group holds only its own four elements."
      ],
      [
       "2 6 4 9 | 1 8 3 7",
       "The pairs are only put next to each other. Merging must compare them and give a sorted group."
      ]
     ],
     "a": 1
    },
    {
     "q": "Quick sort with the pp, L, H method (pivot = first element). What is the array 40 60 10 70 30 20 50 after one pass?",
     "o": [
      [
       "40 20 10 30 70 60 50",
       "The swaps 60 with 20 and 70 with 30 are right, but the pivot 40 was left at the start."
      ],
      [
       "10 20 30 40 50 60 70",
       "This is the sorted array. One pass places only the pivot 40 for certain."
      ],
      [
       "30 20 10 40 70 60 50",
       "Correct. Swap 60 with 20, swap 70 with 30, then H = 3 is before L = 4: swap 40 with 30."
      ],
      [
       "20 30 10 40 70 60 50",
       "This is what the moving pivot method of the older slides gives. With pp, L, H the first element becomes A[H] = 30."
      ]
     ],
     "a": 2
    },
    {
     "q": "Quick sort with the last element as pivot (corrected partitionFunc). What is the array 5 3 8 1 9 2 after the first partition?",
     "o": [
      [
       "1 2 8 5 9 3",
       "Correct. Swap 5 with 1; then left stops at 3 and right at 1, crossed, so 3 is swapped with the pivot 2."
      ],
      [
       "1 3 8 5 9 2",
       "The swap of 5 and 1 is right, but the pivot 2 was not moved to index 1."
      ],
      [
       "1 3 2 5 9 8",
       "This is one pass with the first element, 5, as the pivot."
      ],
      [
       "2 3 8 1 9 5",
       "This only exchanges the first and the last elements. No comparison with the pivot was used."
      ]
     ],
     "a": 0
    },
    {
     "q": "Two sorted arrays of 4 elements each are merged. What is the largest number of comparisons that may be needed?",
     "o": [
      [
       "4",
       "4 is the smallest number: one array is completely smaller than the other, and the rest is copied."
      ],
      [
       "16",
       "16 would compare every element with every other. Merge never goes back, so it needs far fewer."
      ],
      [
       "8",
       "8 elements are copied, but the last one is copied without any comparison."
      ],
      [
       "7",
       "Correct. Each comparison copies one element, and at least one element is left to copy freely: 8 - 1 = 7."
      ]
     ],
     "a": 3
    },
    {
     "q": "How much extra space does merge sort need?",
     "o": [
      [
       "Θ(1), it sorts in place",
       "The slides say the opposite: merge sort does not sort in place."
      ],
      [
       "Θ(n)",
       "Correct. The Merge subroutine needs temporary arrays that hold the n elements."
      ],
      [
       "Θ(n<sup>2</sup>)",
       "No two dimensional table is used. The temporary arrays together hold only n elements."
      ],
      [
       "Θ(log n)",
       "This is about the recursion depth. The temporary copy of the elements is larger, n."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which recurrence describes the worst case partitioning of quick sort?",
     "o": [
      [
       "T(n) = 2T(n/2) + Θ(n)",
       "This is the best case: the pivot splits the array into two equal halves."
      ],
      [
       "T(n) = T(n/2) + Θ(1)",
       "This is binary search: one half only, and constant work."
      ],
      [
       "T(n) = T(n-1) + Θ(n)",
       "Correct. One part is empty and the other has n - 1 elements. The solution is Θ(n<sup>2</sup>)."
      ],
      [
       "T(n) = T(9n/10) + T(n/10) + cn",
       "This is the balanced partitioning example of the slides. It still gives O(n lg n)."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which pair of improvements do the slides give for quick sort?",
     "o": [
      [
       "Median of three partitioning, and insertion sort on small sub files",
       "Correct. The slides say that these combine to a 20-25% improvement."
      ],
      [
       "Always taking the first element as pivot, and sorting the array before starting",
       "A sorted array with the first element as pivot is exactly the worst case."
      ],
      [
       "An infinity guard at the end of both halves, and a second array for merging",
       "These belong to the merge step of merge sort, not to quick sort."
      ],
      [
       "A swapped flag, and stopping after a pass without swaps",
       "This is the improvement of bubble sort, which stops when no pair was swapped."
      ]
     ],
     "a": 0
    },
    {
     "q": "After one partition of quick sort, the pivot is in its final position in the sorted array.",
     "o": [
      [
       "True",
       "Correct. Everything smaller is before it and everything larger is after it, so it never moves again."
      ],
      [
       "False",
       "You may be thinking of the other elements: they are only on the right side, not yet in their places."
      ]
     ],
     "a": 0
    },
    {
     "q": "In quick sort most of the work is done when the two sorted parts are combined.",
     "o": [
      [
       "True",
       "This describes merge sort. In quick sort nothing is left to combine: the parts are already in place."
      ],
      [
       "False",
       "Correct. The work of quick sort is in the partition (divide) step. Combining costs nothing."
      ]
     ],
     "a": 1
    },
    {
     "q": "Quick sort is an example of a sorting algorithm based on which strategy?",
     "o": [
      [
       "Dynamic programming",
       "Dynamic programming is for overlapping subproblems saved in a table. The two parts of quick sort are independent."
      ],
      [
       "Greedy approach",
       "Greedy makes one locally best choice at each step for an optimization problem, such as Huffman or MST."
      ],
      [
       "Divide and conquer",
       "Correct. Quick sort partitions the array around a pivot and calls itself twice on the two parts. It is in the list of divide and conquer applications (L3, Applications; L5, Quick Sort)."
      ],
      [
       "Backtracking",
       "Backtracking tries a choice and goes back when it fails. Quick sort never undoes a partition."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "The quick sort algorithm divides the entire array into three sub arrays.",
     "o": [
      [
       "True",
       "The pivot sits alone in its final place, but it is one element, not a third sub array to sort. The slides say two resulting subarrays."
      ],
      [
       "False",
       "Correct. Quick sort partitions the array and calls itself twice to sort the two resulting sub arrays (L5, Quick Sort)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Merge sort uses the divide and conquer technique to implement sorting.",
     "o": [
      [
       "True",
       "Correct. The sentence means: merge sort uses the divide and conquer technique. The slides say exactly that: merge sort is a sorting technique based on divide and conquer technique (L5, Merge Sort)."
      ],
      [
       "False",
       "Merge sort divides the array into two halves, sorts each one, then combines them. These are the three steps of divide and conquer."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Which of the following sorting algorithms is the fastest",
     "o": [
      [
       "Merge sort",
       "Also O(n log n), and better in the worst case, but it needs an extra array of n elements and copying, so it is usually slower in practice."
      ],
      [
       "Quick sort",
       "Correct. Quick sort has average case O(n log n), sorts without a second array, and is very fast in practice (L5, Analysis of Quicksort). This is the answer the course wants. Its worst case is O(n^2), so fastest here means on average."
      ],
      [
       "Insertion sort",
       "Insertion sort is O(n^2) on average. It is fast only on small or nearly sorted arrays."
      ],
      [
       "Shell sort",
       "Shell sort improves insertion sort but is still slower than quick sort on large arrays ‡."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24, Exam 2023/24 CS205"
    },
    {
     "q": "Quick sort is the fastest sorting algorithms.",
     "o": [
      [
       "True",
       "Correct. The course answer is True: quick sort has average O(n log n) and is quite efficient for large-sized data sets (L5), and the same paper asks for the fastest sort in MCQ 8 with quick sort as the answer. Be careful: its worst case is O(n^2), so this is about the average case."
      ],
      [
       "False",
       "You could say False because of the O(n^2) worst case, where merge sort is better. The course treats quick sort as the fastest in practice."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The quick sort algorithm divide the entire array into three sub arrays.",
     "o": [
      [
       "True",
       "The pivot sits alone in its final place, but it is one element, not a third sub array to sort. The slides say two resulting subarrays."
      ],
      [
       "False",
       "Correct. Quick sort partitions the array and calls itself twice to sort the two resulting sub arrays (L5, Quick Sort)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 CS205"
    },
    {
     "q": "Quick sort follows Divide-and-Conquer strategy.",
     "o": [
      [
       "True",
       "Correct. Quick sort is in the list of divide and conquer applications: it partitions the array, then sorts the two parts recursively (L3, Applications; L5)."
      ],
      [
       "False",
       "It is not greedy and not dynamic programming: the two parts are independent and are solved by recursion."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 CS205"
    },
    {
     "q": "Quick sort is a greedy algorithm.",
     "o": [
      [
       "True",
       "Greedy algorithms are for optimization problems, such as MST, shortest paths and Huffman codes. Sorting by partition has no locally best choice."
      ],
      [
       "False",
       "Correct. Quick sort is a divide and conquer algorithm: partition, then sort the two sub arrays recursively (L3, Applications)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 CS205"
    }
   ]
  },
  {
   "n": 6,
   "title": "Decrease and Conquer: Insertion, Selection and Bubble Sort",
   "notes": [
    {
     "h": "Decrease and conquer: the approach",
     "pts": [
      "<b>Three steps (slide):</b> (1) <b>Reduce</b> the problem instance to a smaller instance of the same problem. (2) <b>Solve</b> the smaller instance. (3) <b>Extend</b> the solution of the smaller instance to obtain the solution to the original instance.",
      "It can be implemented either <b>top-down</b> (recursion) or <b>bottom-up</b> (a loop that starts from the small instance and grows).",
      "It is also referred to as the <b>inductive</b> or <b>incremental</b> approach.",
      "<b>Difference from divide and conquer:</b> divide and conquer solves <b>several</b> subproblems (merge sort: two halves). Decrease and conquer goes down to <b>one</b> smaller instance only ‡."
     ]
    },
    {
     "h": "The 3 types of decrease and conquer",
     "table": [
      [
       "Type",
       "How much smaller?",
       "Example"
      ],
      [
       "Decrease by a constant",
       "usually by 1",
       "insertion sort"
      ],
      [
       "Decrease by a constant factor",
       "usually by half",
       "binary search"
      ],
      [
       "Variable-size",
       "changes from step to step",
       "Euclid's gcd ‡"
      ]
     ],
     "pts": [
      "<b>Decrease by a constant (usually by 1):</b> insertion sort. To sort n elements, sort n - 1 elements first.",
      "<b>Decrease by a constant factor (usually by half):</b> binary search. After one comparison only one half is left.",
      "<b>Variable-size:</b> the amount of decrease is not the same in every step. The slide gives no example; the usual one is Euclid's algorithm gcd(m, n) = gcd(n, m mod n) ‡.",
      "Lecture 3 also lists binary search under divide and conquer. Both are used in the course; in this lecture its place is \"decrease by a constant factor\"."
     ],
     "fig": [
      "al-6-types"
     ],
     "figAt": {
      "al-6-types": 2
     },
     "figH": {
      "al-6-types": "What is left after each step: the three types"
     }
    },
    {
     "h": "Insertion sort: idea and algorithm",
     "code": "ALGORITHM InsertionSort(A[0..n-1])\n// Sorts a given array by insertion sort\n// Input:  array A[0..n-1] of n orderable elements\n// Output: A[0..n-1] sorted in nondecreasing order\nfor i = 1 to n - 1 do\n  v = A[i]\n  j = i - 1\n  while j >= 0 and A[j] > v do\n    A[j + 1] = A[j]\n    j = j - 1\n  A[j + 1] = v",
     "pts": [
      "<b>Idea of the slide:</b> to sort array A[0..n-1], sort A[0..n-2] recursively and then <b>insert A[n-1] in its proper place</b> among the sorted A[0..n-2].",
      "<b>In words (lab and older slides):</b> it works similar to the way you sort <b>playing cards in your hands</b>. The array is virtually split into a <b>sorted</b> and an <b>unsorted</b> part. Values from the unsorted part are picked and placed at the correct position in the sorted part.",
      "The recursive idea is written here <b>bottom-up</b>, with a loop: the sorted part starts as A[0] alone and grows by one element in each pass. The new slides give only the idea; this code is the same algorithm as the older slides and Lab 5, with indexes from 0 ‡.",
      "<b>Line by line:</b> v holds the element to insert. j starts just before it. While A[j] is greater than v, <b>shift</b> A[j] one place to the right and go left. When the loop stops, the hole is at j + 1: put v there.",
      "The loop starts at <b>i = 1</b>, because one element alone is already sorted. So there are <b>n - 1 passes</b>.",
      "The test <b>j &gt;= 0</b> must come first: it stops the loop at the beginning of the array when v is the smallest element so far."
     ]
    },
    {
     "h": "Insertion sort example, figure 12-8: 23 78 45 8 32 56",
     "table": [
      [
       "Step",
       "Array"
      ],
      [
       "Initial",
       "23 78 45 8 32 56"
      ],
      [
       "After pass 1",
       "23 78 45 8 32 56"
      ],
      [
       "After pass 2",
       "23 45 78 8 32 56"
      ],
      [
       "After pass 3",
       "8 23 45 78 32 56"
      ],
      [
       "After pass 4",
       "8 23 32 45 78 56"
      ],
      [
       "After pass 5",
       "8 23 32 45 56 78"
      ]
     ],
     "pts": [
      "The figure shows the original list with a wall after 23: the left side (23) is sorted, the rest is <b>unsorted</b>. The arrow takes the first unsorted element, 78. The slide shows only this first picture; the table has all the passes.",
      "<b>Pass 1</b>, insert 78: 23 is not greater, no shift. <b>Pass 2</b>, insert 45: shift 78. <b>Pass 3</b>, insert 8: shift 78, 45, 23. <b>Pass 4</b>, insert 32: shift 78, 45. <b>Pass 5</b>, insert 56: shift 78.",
      "Total: 5 passes, 7 shifts and 11 comparisons of A[j] with v. The worst case for n = 6 would be 15 comparisons."
     ],
     "fig": [
      "al-6-insert"
     ],
     "figAt": {
      "al-6-insert": 1
     },
     "figH": {
      "al-6-insert": "Inside one pass of insertion sort, line by line"
     }
    },
    {
     "h": "Analysis of insertion sort",
     "formula": [
      "f_worst(n) = 1 + 2 + ... + (n-1)",
      "           = n(n-1)/2   ->  O(n^2)",
      "f_best(n)  = n - 1      ->  O(n)"
     ],
     "pts": [
      "<b>Worst case:</b> n(n-1)/2 comparisons, <b>O(n<sup>2</sup>)</b>. It happens when the array is in <b>reverse order</b>: every new element is compared with, and passes, all the sorted ones. For n = 10: 45.",
      "<b>Best case:</b> n - 1 comparisons, <b>O(n)</b>. The array is already sorted, so each element needs one comparison and no shift. It is <b>also fast on almost sorted arrays</b>.",
      "<b>Average case:</b> O(n<sup>2</sup>) (older slides). So it is not suitable for large data sets.",
      "<b>Space efficiency: in-place.</b> Only the variable v is needed outside the array.",
      "<b>Stability: yes, stable.</b> The test is A[j] &gt; v (strictly greater), so an element never passes an equal one.",
      "<b>Best elementary sorting algorithm overall</b> (slide). It is the choice for small arrays: quick sort itself switches to it on small sub files.",
      "<b>With binary search ‡:</b> the left part is sorted, so binary search can find the place of v with about log n comparisons instead of n. The shifts are still needed, so the time stays O(n<sup>2</sup>)."
     ]
    },
    {
     "h": "Insertion sort in Lab 5",
     "table": [
      [
       "Step",
       "Array",
       "Inserted"
      ],
      [
       "Start",
       "4 3 2 10 12 1 5 6",
       ""
      ],
      [
       "Pass 1",
       "3 4 2 10 12 1 5 6",
       "3"
      ],
      [
       "Pass 2",
       "2 3 4 10 12 1 5 6",
       "2"
      ],
      [
       "Pass 3",
       "2 3 4 10 12 1 5 6",
       "10"
      ],
      [
       "Pass 4",
       "2 3 4 10 12 1 5 6",
       "12"
      ],
      [
       "Pass 5",
       "1 2 3 4 10 12 5 6",
       "1"
      ],
      [
       "Pass 6",
       "1 2 3 4 5 10 12 6",
       "5"
      ],
      [
       "Pass 7",
       "1 2 3 4 5 6 10 12",
       "6"
      ]
     ],
     "code": "public static void Sort(int arr[])\n{\n  int i, j, key;\n  for (i = 1; i < arr.length; i++)\n  {\n    key = arr[i];\n    j = i - 1;\n    while (j >= 0 && key < arr[j])\n    {\n      arr[j + 1] = arr[j];\n      j--;\n    }\n    arr[j + 1] = key;\n  }\n}",
     "pts": [
      "<b>Lab steps:</b> Step 1: if it is the first element, it is already sorted. Step 2: pick the next element. Step 3: compare with all the elements in the sorted sub-list. Step 4: shift all the elements in the sorted sub-list that are greater than the value to be sorted. Step 5: insert the value. Step 6: repeat until the list is sorted.",
      "<b>Lab example</b> 4 3 2 10 12 1 5 6. The figure has 9 steps: step 1 is the start, steps 2 to 8 show the element being inserted (green) and the elements it passes (red), step 9 is the result. The table gives the array after each insertion.",
      "10 and 12 are already in place: one comparison each, no shift. 1 is the longest: it passes 2, 3, 4, 10, 12.",
      "<b>Full program:</b> main reads the array size and the elements with Scanner, calls Sort(arr), then prints \"Array After Sorting\" and the elements. Output: 1 2 3 4 5 6 10 12.",
      "The lab ends with O(n<sup>2</sup>) in the worst case. (The line there says \"Selection Sort\" by mistake; insertion sort is meant ‡.)"
     ]
    },
    {
     "h": "Insertion sort in the older slides: key and hole versions",
     "code": "Insertion-Sort(A)              // indexes from 1\nfor j = 2 to A.length\n  key = A[j]\n  i = j - 1\n  while i > 0 and A[i] > key\n    A[i + 1] = A[i]\n    i = i - 1\n  A[i + 1] = key\n\nprocedure insertionSort( A : array of items )\n  int holePosition\n  int valueToInsert\n  for i = 1 to length(A) - 1 do:   // slide: length(A)\n    /* select value to be inserted */\n    valueToInsert = A[i]\n    holePosition = i\n    /* locate hole position */\n    while holePosition > 0 and\n          A[holePosition-1] > valueToInsert do:\n      A[holePosition] = A[holePosition-1]\n      holePosition = holePosition - 1\n    end while\n    /* insert the number at hole position */\n    A[holePosition] = valueToInsert\n  end for\nend procedure",
     "pts": [
      "<b>Key version:</b> the same algorithm with indexes from <b>1</b>, so it starts at j = 2 and tests i &gt; 0. This short form is enough for \"Describe Insertion Sort Pseudocode\" (Exam 2024/25, 5 marks).",
      "<b>Hole version:</b> holePosition is the empty place. While the element before the hole is greater than valueToInsert, move it into the hole and the hole moves left. At the end put the value in the hole.",
      "<b>Slips ‡:</b> the slide loops \"to length(A) inclusive\"; with indexes from 0 the last one is length(A) - 1. The handout tests A[i-1] in the while line; it must be A[holePosition-1], because the hole moves.",
      "<b>Example of the older slides and handout:</b> 14 33 27 10 35 19 42 44. Pass 1: no change. Pass 2: 14 27 33 10 ... Pass 3: <b>10 14 27 33</b> 35 19 42 44 (10 passes 33, 27, 14). Pass 5: 10 14 19 27 33 35 42 44. The handout shows each shift as a swap of two neighbours; the array after each pass is the same.",
      "<b>Java code of the older slides:</b> <code>for (int j = 1; j &lt; n; j++)</code>, key = array[j], i = j - 1, <code>while ((i &gt; -1) &amp;&amp; (array[i] &gt; key))</code>. On {9,14,3,2,43,11,58,22} it prints 2 3 9 11 14 22 43 58."
     ]
    },
    {
     "h": "Selection sort: idea and pseudocode",
     "code": "procedure selection sort\n  list : array of items\n  n    : size of list\n  for i = 1 to n - 1\n    /* set current element as minimum */\n    min = i\n    /* check the element to be minimum */\n    for j = i + 1 to n\n      if list[j] < list[min] then\n        min = j\n      end if\n    end for\n    /* swap the minimum element with\n       the current element */\n    if min != i then\n      swap list[min] and list[i]\n    end if\n  end for\nend procedure",
     "pts": [
      "<b>Idea (older slides):</b> the <b>smallest element</b> is selected from the unsorted array and <b>swapped with the leftmost</b> element, and that element becomes a part of the sorted array. This process continues moving the unsorted array boundary by one element to the right.",
      "<b>Lab definition:</b> it works by repeatedly selecting the smallest (or largest) element from the unsorted portion of the list and moving it to the sorted portion of the list. At the start the sorted part is empty and the unsorted part is the entire list.",
      "<b>Lab steps:</b> Step 1: set Min to position 0. Step 2: search for the smallest element in the unsorted subarray and update Min. Step 3: swap the element at the position Min with the first element of the unsorted subarray. Step 4: again set Min to the first position of the unsorted subarray. Step 5: repeat steps 2 to 4 until the array gets sorted.",
      "<b>min holds an index, not a value.</b> The inner loop only updates the index. There is <b>at most one swap per pass</b>, so at most n - 1 swaps in all.",
      "<b>Slip ‡:</b> the older slide and the handout write \"if indexMin != i\" although the variable is called min. Use one name.",
      "<b>Same algorithm in Lecture 1</b> (analysis of selection sort): for j = 1 to n-1, smallest = j, for i = j+1 to n, if A[i] &lt; A[smallest] then smallest = i, and after the inner loop exchange A[j] ↔ A[smallest]. There it was used to count steps: F(n) = O(n<sup>2</sup>).",
      "This is the answer to \"Describe Selection algorithm\" (Exam 2023/24, 5 marks): idea, steps or pseudocode, a short example, O(n<sup>2</sup>)."
     ]
    },
    {
     "h": "Selection sort in Lab 4: example, code, analysis",
     "table": [
      [
       "Pass",
       "Swap",
       "Array"
      ],
      [
       "Start",
       "",
       "7 4 5 9 8 2 1"
      ],
      [
       "1",
       "7 and 1",
       "1 4 5 9 8 2 7"
      ],
      [
       "2",
       "4 and 2",
       "1 2 5 9 8 4 7"
      ],
      [
       "3",
       "5 and 4",
       "1 2 4 9 8 5 7"
      ],
      [
       "4",
       "9 and 5",
       "1 2 4 5 8 9 7"
      ],
      [
       "5",
       "8 and 7",
       "1 2 4 5 7 9 8"
      ],
      [
       "6",
       "9 and 8",
       "1 2 4 5 7 8 9"
      ]
     ],
     "code": "public static void Sort(int arr[])\n{\n  int min;\n  for (int i = 0; i < arr.length - 1; i++)\n  {\n    min = i;\n    for (int j = i + 1; j < arr.length; j++)\n    {\n      if (arr[j] < arr[min])\n        min = j;\n    }\n    int temp = arr[min];\n    arr[min] = arr[i];\n    arr[i] = temp;\n  }\n}",
     "pts": [
      "<b>Lab example</b> 7 4 5 9 8 2 1: the figure has 7 steps, and the sorted part (red) grows from the left by one element each time. 7 elements need <b>6 passes</b>: the last element is then in its place by itself.",
      "The Java code swaps in every pass, even when min = i. The result is the same; the test in the pseudocode only saves a useless swap.",
      "<b>Example of the older slides:</b> 14 33 27 10 35 19 42 44. Pass 1: 10 33 27 14 ... Pass 2: 10 14 27 33 35 19 ... Pass 3: 10 14 19 33 35 27 ... Pass 4: 10 14 19 27 35 33 ... Pass 5: <b>10 14 19 27 33 35 42 44</b>. The older Java code on {9,14,3,2,43,11,58,22} prints 2 3 9 11 14 22 43 58.",
      "<b>Comparisons:</b> (n-1) + (n-2) + ... + 1 = <b>n(n-1)/2</b>, always, whatever the order. For n = 10: 45. (The table in Lecture 1 counts the inner loop as (n-1)(n-2), which is too many ‡; the Big O is the same.)",
      "So <b>best = average = worst = O(n<sup>2</sup>)</b>. A sorted array does not help. It is not suitable for large data sets.",
      "It is <b>in place</b> (handout). It is <b>not stable</b> ‡: a far swap can jump over an equal element. Example: 5a 5b 2 → swap 5a with 2 → 2 5b 5a."
     ],
     "fig": [
      "al-6-select",
      "al-6-stable"
     ],
     "figAt": {
      "al-6-select": 1,
      "al-6-stable": 5
     },
     "figH": {
      "al-6-select": "Inside one pass of selection sort: min is a place",
      "al-6-stable": "Stable or not? Follow the equal elements"
     }
    },
    {
     "h": "Bubble sort: idea and pseudocode with the swapped flag",
     "code": "procedure bubbleSort( list : array of items )\n  loop = list.count\n  for i = 0 to loop-1 do:\n    swapped = false\n    for j = 0 to loop-2 do:     // handout: loop-1\n      /* compare the adjacent elements */\n      if list[j] > list[j+1] then\n        /* swap them */\n        swap( list[j], list[j+1] )\n        swapped = true\n      end if\n    end for\n    /* if no number was swapped the array\n       is sorted now, break the loop */\n    if (not swapped) then\n      break\n    end if\n  end for\n  return list\nend procedure",
     "pts": [
      "<b>Definition (older slides):</b> bubble sort is a simple, <b>comparison-based</b> sorting algorithm in which each pair of <b>adjacent elements</b> is compared and the elements are <b>swapped if they are not in order</b>. It is not suitable for large data sets, as its average and worst case complexity are O(n<sup>2</sup>), where n is the number of items.",
      "The new slides do not teach bubble sort, but Lab 6 does, and it came in the 2023/24 papers and 2024/25. Study it.",
      "After each iteration <b>the largest value of the unsorted part moves to the end</b>, like a bubble going up. The sorted part grows <b>on the right</b>.",
      "<b>swapped flag:</b> set to false before each pass and to true at any swap. If a whole pass makes no swap, the array is sorted, so <b>break</b>. On a sorted array this gives one pass of n - 1 comparisons: best case O(n) ‡.",
      "<b>Slip ‡:</b> the handout runs j up to loop-1, so list[j+1] would be outside the array. The last pair starts at loop-2.",
      "<b>Short algorithm of the older slides:</b> for all elements of list, if list[i] &gt; list[i+1], swap(list[i], list[i+1]). This is <b>one pass only</b>; it must be repeated n - 1 times ‡.<pre>begin BubbleSort(list)\n  for all elements of list\n    if list[i] &gt; list[i+1]\n      swap(list[i], list[i+1])\n    end if\n  end for\n  return list\nend BubbleSort</pre>"
     ]
    },
    {
     "h": "Bubble sort: examples, Lab 6 code, analysis",
     "table": [
      [
       "Pass",
       "Array"
      ],
      [
       "Start",
       "14 33 27 35 10"
      ],
      [
       "After pass 1",
       "14 27 33 10 35"
      ],
      [
       "After pass 2",
       "14 27 10 33 35"
      ],
      [
       "After pass 3",
       "14 10 27 33 35"
      ],
      [
       "After pass 4",
       "10 14 27 33 35"
      ]
     ],
     "code": "public static void BubbleSort(int a[])\n{\n  int i, j, temp;\n  for (i = 0; i < a.length - 1; i++)\n  {\n    for (j = 0; j < a.length - i - 1; j++)\n    {\n      if (a[j + 1] < a[j])\n      {\n        temp = a[j];\n        a[j] = a[j + 1];\n        a[j + 1] = temp;\n      }\n    }\n  }\n}",
     "pts": [
      "<b>Pass 1 of the older example, pair by pair</b> (14 33 27 35 10): 14, 33 in order; 33, 27 swap → 14 27 33 35 10; 33, 35 in order; 35, 10 swap → <b>14 27 33 10 35</b>. Now 35 is at the end.",
      "The small 10 moves only <b>one place to the left in each pass</b>, so all 4 passes are needed.",
      "<b>Lab 6 example</b> 7 6 4 3 (reverse order). First pass: 6 7 4 3 → 6 4 7 3 → <b>6 4 3 7</b>. Second pass: 4 6 3 7 → <b>4 3 6 7</b>. Third pass: <b>3 4 6 7</b>. That is 3 + 2 + 1 = 6 comparisons, and all of them swap.",
      "<b>Lab words:</b> to sort a list of n elements we need <b>n - 1 iterations</b>. In each one: (1) run a loop over the entire list; (2) compare the element at index i with the element at i + 1; (3) if the element at i is greater, swap both; (4) else, move to the next element.",
      "<b>The inner loop stops at a.length - i - 1</b>, because after i passes the last i elements are already in place. The older Java code does the same with j from 1 to n - i - 1, comparing arr[j-1] with arr[j]; it sorts {3,60,35,2,45,320,5} into 2 3 5 35 45 60 320.",
      "<b>Worst case:</b> reverse order, n(n-1)/2 comparisons and as many swaps, O(n<sup>2</sup>). <b>Average:</b> O(n<sup>2</sup>). <b>Best:</b> with the swapped flag O(n); the lab code has no flag, so it always makes n(n-1)/2 comparisons ‡. The slides' flag pseudocode compares <b>all n - 1 pairs in every pass</b>, so it makes n(n-1) comparisons on a reversed array (90 for n = 10, not 45). It is still O(n<sup>2</sup>) ‡.",
      "It is in place and stable ‡ (equal neighbours are not swapped). In a graph of time against n its curve is close to <b>n<sup>2</sup></b>."
     ],
     "fig": [
      "al-6-bubble"
     ],
     "figAt": {
      "al-6-bubble": 1
     },
     "figH": {
      "al-6-bubble": "Bubble sort, pair by pair"
     }
    },
    {
     "h": "Sheet 3 question 8.A: ascending, first sorted part on the left",
     "table": [
      [
       "Pass",
       "Insertion sort",
       "Selection sort"
      ],
      [
       "Start",
       "53 86 30 99 15 76 45 64 21 92",
       "53 86 30 99 15 76 45 64 21 92"
      ],
      [
       "1",
       "53 86 30 99 15 76 45 64 21 92",
       "15 86 30 99 53 76 45 64 21 92"
      ],
      [
       "2",
       "30 53 86 99 15 76 45 64 21 92",
       "15 21 30 99 53 76 45 64 86 92"
      ],
      [
       "3",
       "30 53 86 99 15 76 45 64 21 92",
       "15 21 30 99 53 76 45 64 86 92"
      ],
      [
       "4",
       "15 30 53 86 99 76 45 64 21 92",
       "15 21 30 45 53 76 99 64 86 92"
      ],
      [
       "5",
       "15 30 53 76 86 99 45 64 21 92",
       "15 21 30 45 53 76 99 64 86 92"
      ],
      [
       "6",
       "15 30 45 53 76 86 99 64 21 92",
       "15 21 30 45 53 64 99 76 86 92"
      ],
      [
       "7",
       "15 30 45 53 64 76 86 99 21 92",
       "15 21 30 45 53 64 76 99 86 92"
      ],
      [
       "8",
       "15 21 30 45 53 64 76 86 99 92",
       "15 21 30 45 53 64 76 86 99 92"
      ],
      [
       "9",
       "15 21 30 45 53 64 76 86 92 99",
       "15 21 30 45 53 64 76 86 92 99"
      ]
     ],
     "pts": [
      "Data: 53 86 30 99 15 76 45 64 21 92. The solution of the sheet shows the first 4 passes; the table has all 9.",
      "<b>Insertion:</b> the first element is considered sorted, so pass 1 starts from the 2nd element. After pass k the first k + 1 elements are sorted <b>among themselves</b>, but they are not final: 15 enters before them in pass 4.",
      "<b>Selection:</b> after pass k the first k elements are the k smallest and they are <b>final</b>. A pass can change nothing: 30 is already in place in pass 3, and 53 in pass 5.",
      "<b>How to tell them apart in a question:</b> in insertion the right part is still untouched (same order as the start). In selection one element from the right part changed place with the left one."
     ],
     "fig": [
      "al-6-passes",
      "al-6-which"
     ],
     "figAt": {
      "al-6-passes": 2,
      "al-6-which": 3
     },
     "figH": {
      "al-6-passes": "The three sorts, pass by pass",
      "al-6-which": "Which sort made this row?"
     }
    },
    {
     "h": "Sheet 3 question 8.B: descending order",
     "table": [
      [
       "Pass",
       "Insertion, descending",
       "Selection, descending"
      ],
      [
       "Start",
       "53 86 30 99 15 76 45 64 21 92",
       "53 86 30 99 15 76 45 64 21 92"
      ],
      [
       "1",
       "86 53 30 99 15 76 45 64 21 92",
       "99 86 30 53 15 76 45 64 21 92"
      ],
      [
       "2",
       "86 53 30 99 15 76 45 64 21 92",
       "99 92 30 53 15 76 45 64 21 86"
      ],
      [
       "3",
       "99 86 53 30 15 76 45 64 21 92",
       "99 92 86 53 15 76 45 64 21 30"
      ],
      [
       "4",
       "99 86 53 30 15 76 45 64 21 92",
       "99 92 86 76 15 53 45 64 21 30"
      ],
      [
       "5",
       "99 86 76 53 30 15 45 64 21 92",
       "99 92 86 76 64 53 45 15 21 30"
      ],
      [
       "6",
       "99 86 76 53 45 30 15 64 21 92",
       "99 92 86 76 64 53 45 15 21 30"
      ],
      [
       "7",
       "99 86 76 64 53 45 30 15 21 92",
       "99 92 86 76 64 53 45 15 21 30"
      ],
      [
       "8",
       "99 86 76 64 53 45 30 21 15 92",
       "99 92 86 76 64 53 45 30 21 15"
      ],
      [
       "9",
       "99 92 86 76 64 53 45 30 21 15",
       "99 92 86 76 64 53 45 30 21 15"
      ]
     ],
     "pts": [
      "<b>Selection, descending:</b> select the <b>largest</b> element instead of the smallest: change the test to list[j] &gt; list[max]. The sheet solves this one (4 passes).",
      "<b>Insertion, descending:</b> shift while A[j] <b>&lt;</b> v. Only the sign changes. The sheet leaves it; the column here is worked out by running the code.",
      "In insertion pass 9 the last element 92 goes to the second place and shifts all the elements smaller than it."
     ]
    },
    {
     "h": "Sheet 3 question 8.C: ascending, sorted part on the right",
     "table": [
      [
       "Pass",
       "Insertion (right to left)",
       "Selection (right to left)"
      ],
      [
       "Start",
       "53 86 30 99 15 76 45 64 21 92",
       "53 86 30 99 15 76 45 64 21 92"
      ],
      [
       "1",
       "53 86 30 99 15 76 45 64 21 92",
       "53 86 30 92 15 76 45 64 21 99"
      ],
      [
       "2",
       "53 86 30 99 15 76 45 21 64 92",
       "53 86 30 21 15 76 45 64 92 99"
      ],
      [
       "3",
       "53 86 30 99 15 76 21 45 64 92",
       "53 64 30 21 15 76 45 86 92 99"
      ],
      [
       "4",
       "53 86 30 99 15 21 45 64 76 92",
       "53 64 30 21 15 45 76 86 92 99"
      ],
      [
       "5",
       "53 86 30 99 15 21 45 64 76 92",
       "53 45 30 21 15 64 76 86 92 99"
      ],
      [
       "6",
       "53 86 30 15 21 45 64 76 92 99",
       "15 45 30 21 53 64 76 86 92 99"
      ],
      [
       "7",
       "53 86 15 21 30 45 64 76 92 99",
       "15 21 30 45 53 64 76 86 92 99"
      ],
      [
       "8",
       "53 15 21 30 45 64 76 86 92 99",
       "15 21 30 45 53 64 76 86 92 99"
      ],
      [
       "9",
       "15 21 30 45 53 64 76 86 92 99",
       "15 21 30 45 53 64 76 86 92 99"
      ]
     ],
     "pts": [
      "<b>Selection:</b> the first sorted part is on the right, so each pass puts the <b>largest</b> of the unsorted part at its end. Pass 1: 99 is swapped with 92.",
      "<b>Insertion:</b> the last element 92 is considered sorted. Pass 1 inserts 21 before 92 (no shift), pass 2 inserts 64 between 21 and 92, pass 3 inserts 45 between 21 and 64.",
      "Here the <b>left</b> part is the untouched one. The final array is the same: 15 21 30 45 53 64 76 86 92 99."
     ]
    },
    {
     "h": "Sheet 3 questions 8.D and 8.E: complexity and the right-side algorithms",
     "code": "// 8.E Selection, sorted part on the RIGHT\nSelectionRight(A[0..n-1])\nfor i = n - 1 down to 1\n  max = i\n  for j = i - 1 down to 0\n    if A[j] > A[max]\n      max = j\n  swap A[i] and A[max]\n\n// 8.E Insertion, sorted part on the RIGHT\nInsertionRight(A[0..n-1])\nfor i = n - 2 down to 0\n  v = A[i]\n  j = i + 1\n  while j <= n - 1 and A[j] < v\n    A[j - 1] = A[j]\n    j = j + 1\n  A[j - 1] = v",
     "pts": [
      "<b>8.D, insertion sort:</b> best case <b>O(n)</b>, no swaps, for example 1 2 3 4 5. Worst case <b>O(n<sup>2</sup>)</b>, for example 5 4 3 2 1.",
      "<b>8.D, selection sort:</b> best case <b>O(n<sup>2</sup>)</b> and worst case <b>O(n<sup>2</sup>)</b>: for 1 2 3 4 5 and for 5 4 3 2 1 it makes the same 10 comparisons.",
      "<b>8.E has no solution in the sheet</b> (\"try to modify the algorithms\"). The code above is ours: it was run and gives exactly the passes of 8.C ‡.",
      "<b>What changed in selection:</b> the outer loop goes from the last index down, we look for the <b>maximum</b>, and it is swapped with A[i], the last place of the unsorted part.",
      "<b>What changed in insertion:</b> start from the element before the last, compare to the <b>right</b>, and shift the smaller elements one place to the <b>left</b> (A[j-1] = A[j])."
     ]
    },
    {
     "h": "Which algorithm for which case, and the five sorts compared",
     "table": [
      [
       "Sort",
       "Best",
       "Average",
       "Worst",
       "Space",
       "Stable"
      ],
      [
       "Insertion",
       "O(n)",
       "O(n<sup>2</sup>)",
       "O(n<sup>2</sup>)",
       "in place",
       "yes"
      ],
      [
       "Selection",
       "O(n<sup>2</sup>)",
       "O(n<sup>2</sup>)",
       "O(n<sup>2</sup>)",
       "in place",
       "no ‡"
      ],
      [
       "Bubble",
       "O(n) with flag ‡",
       "O(n<sup>2</sup>)",
       "O(n<sup>2</sup>)",
       "in place ‡",
       "yes ‡"
      ],
      [
       "Merge",
       "O(n log n) ‡",
       "O(n log n) ‡",
       "O(n log n)",
       "Θ(n) extra",
       "yes ‡"
      ],
      [
       "Quick",
       "O(n log n)",
       "O(n log n)",
       "O(n<sup>2</sup>)",
       "same array, stack only ‡",
       "no ‡"
      ]
     ],
     "pts": [
      "<b>Sheet 3 question 7.</b> The array is <b>nearly sorted</b> → <b>insertion sort</b> (few shifts, close to O(n)).",
      "You need the <b>largest five elements without sorting the whole array</b> → <b>selection or bubble sort</b>: stop after 5 passes, since each pass puts one more largest element in its final place.",
      "A list of tasks sorted by <b>priority</b>, and tasks with the same priority must stay in their <b>order of arrival</b> → any <b>stable</b> sorting algorithm, for example insertion sort.",
      "<b>Stable</b> = elements with equal keys keep their original order after sorting.",
      "<b>Small array</b> → insertion sort. <b>Large array</b> → quick sort on average; merge sort when the worst case matters and there is space for n more elements.",
      "The three simple sorts all use two nested loops, so their average and worst cases are O(n<sup>2</sup>). Only insertion (and bubble with the flag) has a better best case."
     ],
     "fig": [
      "al-6-count"
     ],
     "figAt": {
      "al-6-count": 0
     },
     "figH": {
      "al-6-count": "Count the work: sorted, nearly sorted, random, reversed"
     }
    },
    {
     "h": "Which version do I write in the exam?",
     "table": [
      [
       "Question",
       "Write this",
       "Count the passes like this"
      ],
      [
       "Insertion sort",
       "key version (older slides) or v version, both right",
       "pass 1 inserts the 2nd element"
      ],
      [
       "Selection sort",
       "min version, swap after the inner loop",
       "pass 1 places the smallest"
      ],
      [
       "Bubble sort",
       "swapped flag version, j up to loop-2",
       "pass 1 carries the largest to the end"
      ]
     ],
     "pts": [
      "<b>Indexes:</b> key version from 1 (j = 2, test i &gt; 0); v version and Java from 0 (i = 1, test j &gt;= 0). Do not mix the two in one answer.",
      "<b>If the question does not say more</b>, sort ascending with the first sorted part on the <b>left</b>, as in Sheet 3 question 8.A, and show the array at the end of each pass.",
      "<b>Write a pass even if nothing changes</b> (pass 1 of insertion and pass 3 of selection in 8.A). The solution of the sheet writes these rows too.",
      "<b>Bubble sort passes:</b> without the flag there are n - 1 passes. With the flag the program stops after the first pass without a swap, so that last unchanged pass is also counted."
     ]
    }
   ],
   "cards": [
    [
     "The three steps of decrease and conquer",
     "(1) Reduce the problem instance to a smaller instance of the same problem. (2) Solve the smaller instance. (3) Extend its solution to obtain the solution to the original instance."
    ],
    [
     "Other names of decrease and conquer, and how it is implemented",
     "Inductive or incremental approach. Implemented top-down or bottom-up."
    ],
    [
     "The 3 types of decrease and conquer, with examples",
     "By a constant (usually 1): insertion sort. By a constant factor (usually half): binary search. Variable-size."
    ],
    [
     "Idea of insertion sort",
     "Sort A[0..n-2], then insert A[n-1] in its proper place among them. Like sorting playing cards in your hands."
    ],
    [
     "Insertion sort: worst case count and when",
     "n(n-1)/2 comparisons, O(n^2), when the array is in reverse order."
    ],
    [
     "Insertion sort: best case count and when",
     "n - 1 comparisons, O(n), when the array is already sorted. Also fast on almost sorted arrays."
    ],
    [
     "Insertion sort: space and stability",
     "In-place, and stable. The slides call it the best elementary sorting algorithm overall."
    ],
    [
     "The heart of insertion sort in code",
     "while j >= 0 and A[j] > v: A[j+1] = A[j]; j = j - 1. Then A[j+1] = v."
    ],
    [
     "Idea of selection sort",
     "Select the smallest element of the unsorted part and swap it with the leftmost element of that part. Move the boundary one element to the right."
    ],
    [
     "Selection sort: comparisons and swaps",
     "n(n-1)/2 comparisons always; at most one swap per pass, so at most n - 1 swaps."
    ],
    [
     "Selection sort: best, average and worst case",
     "All O(n^2). A sorted array does not help."
    ],
    [
     "Idea of bubble sort",
     "Compare each pair of adjacent elements and swap them if they are not in order. After each pass the largest value moves to the end."
    ],
    [
     "What is the swapped flag for?",
     "If a whole pass makes no swap the array is sorted, so stop. It makes the best case of bubble sort O(n) ‡."
    ],
    [
     "Bubble sort: average and worst case",
     "Both O(n^2). Worst: reverse order, n(n-1)/2 comparisons."
    ],
    [
     "Stable sorting algorithm",
     "Elements with equal keys keep their original order. Example: insertion sort."
    ],
    [
     "Best sort for a nearly sorted array",
     "Insertion sort."
    ],
    [
     "Largest five elements without sorting the whole array",
     "Selection or bubble sort: stop after 5 passes."
    ],
    [
     "After k passes, what is final? Insertion against selection",
     "Selection: the first k elements are final. Insertion: the first k + 1 elements are sorted among themselves but not final."
    ],
    [
     "How to sort in descending order",
     "Insertion: shift while A[j] < v. Selection: pick the largest instead of the smallest. Bubble: swap when the left one is smaller."
    ]
   ],
   "qa": [
    [
     "Describe Insertion Sort Pseudocode.",
     "Idea: like sorting playing cards. The array is split into a sorted and an unsorted part; each value of the unsorted part is placed at its correct position in the sorted part.\n\nfor i = 1 to n - 1 do\n  v = A[i]\n  j = i - 1\n  while j >= 0 and A[j] > v do\n    A[j + 1] = A[j]\n    j = j - 1\n  A[j + 1] = v\n\nSteps: the first element is already sorted; pick the next one; compare it with the sorted part from right to left; shift the greater ones; insert it; repeat.\nWorst case O(n^2), best case O(n), in place, stable.",
     "Exam 2024/25"
    ],
    [
     "Describe Selection algorithm.",
     "Idea: the smallest element of the unsorted part is selected and swapped with its leftmost element, which then belongs to the sorted part.\n\nfor i = 1 to n - 1\n  min = i\n  for j = i + 1 to n\n    if list[j] < list[min] then min = j\n  if min != i then swap list[min] and list[i]\n\nn(n-1)/2 comparisons in every case: O(n^2). At most n - 1 swaps. In place.",
     "Exam 2023/24"
    ],
    [
     "Describe Bubble Sort Pseudocode.",
     "Idea: compare each pair of adjacent elements and swap them if they are not in order. After each pass the largest value moves to the end.\n\nfor i = 0 to n - 1 do\n  swapped = false\n  for j = 0 to n - 2 do\n    if list[j] > list[j+1] then\n      swap(list[j], list[j+1])\n      swapped = true\n  if not swapped then break\n\nAverage and worst case O(n^2); with the flag the best case is O(n) ‡.",
     "Exam 2023/24"
    ],
    [
     "What is the most suitable algorithm: (1) the array is nearly sorted; (2) you need the largest five elements without sorting the whole array; (3) tasks sorted by priority, and equal priorities stay in order of arrival?",
     "(1) Insertion sort: few shifts, close to O(n).\n(2) Selection or bubble sort: each pass puts one element in its final place, so 5 passes are enough.\n(3) Any stable sorting algorithm, for example insertion sort.",
     "Sheet 3"
    ],
    [
     "Sort 53 86 30 99 15 76 45 64 21 92 in ascending order (sorted part on the left). Show the first four passes of insertion sort and selection sort.",
     "Insertion (pass 1 starts from the 2nd element):\n1: 53 86 30 99 15 76 45 64 21 92\n2: 30 53 86 99 15 76 45 64 21 92\n3: 30 53 86 99 15 76 45 64 21 92\n4: 15 30 53 86 99 76 45 64 21 92\n\nSelection:\n1: 15 86 30 99 53 76 45 64 21 92\n2: 15 21 30 99 53 76 45 64 86 92\n3: 15 21 30 99 53 76 45 64 86 92\n4: 15 21 30 45 53 76 99 64 86 92",
     "Sheet 3"
    ],
    [
     "What is the best and worst case complexity of insertion sort and selection sort? Give examples.",
     "Insertion: best O(n), no shifts, e.g. 1 2 3 4 5 (4 comparisons). Worst O(n^2), e.g. 5 4 3 2 1 (10 comparisons).\nSelection: best O(n^2) and worst O(n^2). Both examples need 10 comparisons.",
     "Sheet 3"
    ],
    [
     "Re-write selection sort and insertion sort to sort an array in ascending order with the first sorted part on the RIGHT.",
     "Selection:\nfor i = n - 1 down to 1\n  max = i\n  for j = i - 1 down to 0\n    if A[j] > A[max] then max = j\n  swap A[i] and A[max]\n\nInsertion:\nfor i = n - 2 down to 0\n  v = A[i]\n  j = i + 1\n  while j <= n - 1 and A[j] < v\n    A[j - 1] = A[j]\n    j = j + 1\n  A[j - 1] = v",
     "Sheet 3"
    ],
    [
     "Explain decrease and conquer: its steps and its three types.",
     "Steps: reduce the instance to a smaller instance of the same problem; solve the smaller instance; extend its solution to the original instance. It can be top-down or bottom-up, and is also called inductive or incremental.\nTypes: decrease by a constant, usually by 1 (insertion sort); decrease by a constant factor, usually by half (binary search); variable-size."
    ]
   ],
   "quiz": [
    {
     "q": "What is the most suitable algorithm if the array is <b>nearly sorted</b>?",
     "o": [
      [
       "Selection sort",
       "It scans the whole unsorted part in every pass, so it gains nothing from a nearly sorted array."
      ],
      [
       "Insertion sort",
       "Correct. Each element needs only a few shifts, so the time is close to the best case O(n)."
      ],
      [
       "Quick sort with the first element as pivot",
       "A sorted or nearly sorted array with this pivot is its worst case, O(n<sup>2</sup>)."
      ],
      [
       "Merge sort",
       "It works, but it still takes n log n and extra space, whatever the order."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "What is the most suitable algorithm if you need the <b>largest five elements</b> without sorting the whole array?",
     "o": [
      [
       "Insertion sort",
       "Its sorted part is not final until the last pass: a larger element may still come from the unsorted part."
      ],
      [
       "Merge sort",
       "The largest elements are known only after the last merge, when everything is sorted."
      ],
      [
       "Binary search",
       "It searches for one key in a sorted array. It does not find the largest elements of an unsorted one."
      ],
      [
       "Selection or bubble sort",
       "Correct. Each pass puts one more largest element in its final place, so stop after 5 passes."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "You have tasks to sort by priority, and tasks with the same priority must be picked in their order of arrival. Which algorithm is suitable?",
     "o": [
      [
       "Insertion sort, because it is stable",
       "Correct. Any stable sort keeps equal keys in their original order, and insertion sort is stable."
      ],
      [
       "Selection sort, because it makes few swaps",
       "A far swap can jump over an equal element, so it is not stable and may break the arrival order."
      ],
      [
       "Quick sort, because it is the fastest",
       "Speed is not the point. Partitioning moves elements far apart and can change the order of equal ones."
      ],
      [
       "Any sorting algorithm gives the same result",
       "Only for different keys. With equal keys the order depends on stability."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "Selection sort, ascending, on 53 86 30 99 15 76 45 64 21 92 (sorted part on the left). What is the array after pass 4?",
     "o": [
      [
       "15 30 53 86 99 76 45 64 21 92",
       "This is insertion sort after pass 4: the right part 76 45 64 21 92 is untouched."
      ],
      [
       "15 21 30 99 53 76 45 64 86 92",
       "This is after pass 3 (30 was already in place). In pass 4 the 45 must replace 99."
      ],
      [
       "15 21 30 45 53 76 99 64 86 92",
       "Correct. Swaps: 53 with 15, 86 with 21, none for 30, 99 with 45."
      ],
      [
       "15 21 30 45 53 64 76 86 92 99",
       "This is the final sorted array. After 4 passes only 4 elements are certain."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "Insertion sort, ascending, on 53 86 30 99 15 76 45 64 21 92 (the first element is considered sorted). What is the array after pass 4?",
     "o": [
      [
       "15 30 53 86 99 76 45 64 21 92",
       "Correct. Pass 4 inserts 15 before 30 53 86 99. The rest is not touched yet."
      ],
      [
       "30 53 86 99 15 76 45 64 21 92",
       "This is after pass 3. Pass 1 starts from the 2nd element, so pass 4 inserts the 5th one."
      ],
      [
       "15 21 30 45 53 76 99 64 86 92",
       "This is selection sort after pass 4: elements were swapped from the right part."
      ],
      [
       "15 30 53 76 86 99 45 64 21 92",
       "This is after pass 5, when 76 is inserted."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "Selection sort in <b>descending</b> order on 53 86 30 99 15 76 45 64 21 92 (sorted part on the left). What is the array after pass 3?",
     "o": [
      [
       "99 86 53 30 15 76 45 64 21 92",
       "This is insertion sort in descending order after pass 3."
      ],
      [
       "99 92 86 53 15 76 45 64 21 30",
       "Correct. Swaps: 53 with 99, 86 with 92, 30 with 86."
      ],
      [
       "99 92 30 53 15 76 45 64 21 86",
       "This is after pass 2. The largest of the rest, 86, must still come to the third place."
      ],
      [
       "15 21 30 99 53 76 45 64 86 92",
       "This is the ascending version: the smallest was selected instead of the largest."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "Selection sort, ascending, on 53 86 30 99 15 76 45 64 21 92, but the first sorted part is on the <b>right</b>. What is the array after pass 3?",
     "o": [
      [
       "53 86 30 99 15 76 21 45 64 92",
       "This is insertion sort from the right after pass 3."
      ],
      [
       "53 86 30 21 15 76 45 64 92 99",
       "This is after pass 2. In pass 3 the largest of the rest is 86, swapped with 64."
      ],
      [
       "15 21 30 99 53 76 45 64 86 92",
       "This puts the smallest elements on the left. The sorted part must grow on the right."
      ],
      [
       "53 64 30 21 15 76 45 86 92 99",
       "Correct. Swaps: 99 with 92, 92 with 21, 86 with 64. The three largest are at the end."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "Insertion sort, ascending, on 53 86 30 99 15 76 45 64 21 92 with the first sorted part on the <b>right</b>. What is the array after pass 2?",
     "o": [
      [
       "53 86 30 99 15 76 45 21 64 92",
       "Correct. Pass 1: 21 is already before 92. Pass 2: 64 is inserted between 21 and 92."
      ],
      [
       "30 53 86 99 15 76 45 64 21 92",
       "This is the normal version, with the sorted part on the left, after pass 2."
      ],
      [
       "53 86 30 99 15 76 21 45 64 92",
       "This is after pass 3, when 45 has also been inserted."
      ],
      [
       "53 86 30 21 15 76 45 64 92 99",
       "This is selection sort from the right after pass 2."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "What is the <b>best</b> case complexity of insertion sort and of selection sort?",
     "o": [
      [
       "O(n) for both",
       "Selection sort must scan the whole unsorted part even if the array is sorted."
      ],
      [
       "O(n<sup>2</sup>) for insertion, O(n) for selection",
       "The two are exchanged. Insertion is the one that stops early on a sorted array."
      ],
      [
       "O(n) for insertion, O(n<sup>2</sup>) for selection",
       "Correct. On a sorted array insertion makes n - 1 comparisons, selection still makes n(n-1)/2."
      ],
      [
       "O(n log n) for both",
       "No halving happens in either of them. n log n belongs to merge sort and quick sort."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "Insertion sort on the list of the slide figure, 23 78 45 8 32 56. What is the list after 3 passes?",
     "o": [
      [
       "8 23 32 45 78 56",
       "This is after pass 4, when 32 is inserted."
      ],
      [
       "8 23 45 78 32 56",
       "Correct. Pass 1 leaves 78, pass 2 inserts 45, pass 3 inserts 8 at the front."
      ],
      [
       "23 45 78 8 32 56",
       "This is after pass 2. The 8 has not been inserted yet."
      ],
      [
       "8 23 32 78 45 56",
       "This is selection sort after pass 3: 23 with 8, 78 with 23, 45 with 32."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Selection sort on the array of the lab, 7 4 5 9 8 2 1. What is the array after 3 passes?",
     "o": [
      [
       "4 5 7 9 8 2 1",
       "This is insertion sort after 3 passes: the right part 8 2 1 is untouched."
      ],
      [
       "1 2 5 9 8 4 7",
       "This is after pass 2. In pass 3 the 4 is swapped with the 5."
      ],
      [
       "1 2 4 5 8 9 7",
       "This is after pass 4, when 5 is swapped with 9."
      ],
      [
       "1 2 4 9 8 5 7",
       "Correct. Swaps: 7 with 1, 4 with 2, 5 with 4."
      ]
     ],
     "a": 3,
     "src": "Lab sheet 4"
    },
    {
     "q": "Binary search is which type of decrease and conquer?",
     "o": [
      [
       "Decrease by a constant",
       "This is insertion sort: the problem becomes smaller by 1 in each step."
      ],
      [
       "Variable-size decrease",
       "Here the amount changes from step to step. Binary search always leaves about half."
      ],
      [
       "Decrease by a constant factor",
       "Correct. Each comparison leaves one half, so the size is divided by 2."
      ],
      [
       "It is not a decrease and conquer algorithm",
       "The slide lists it as the example of its second type."
      ]
     ],
     "a": 2
    },
    {
     "q": "Bubble sort, ascending, on 29 10 14 37 13. What is the array after the first pass?",
     "o": [
      [
       "10 14 29 13 37",
       "Correct. Swap 29 with 10, 29 with 14, no swap for 29 and 37, swap 37 with 13."
      ],
      [
       "10 29 14 37 13",
       "This stops after the first swap. A pass compares all the neighbouring pairs."
      ],
      [
       "10 13 14 29 37",
       "This is the sorted array. The small 13 moves only one place to the left in a pass."
      ],
      [
       "29 10 14 13 37",
       "Only the last swap was made. 29 is greater than 10 and must be swapped too."
      ]
     ],
     "a": 0
    },
    {
     "q": "How many comparisons does selection sort make for n = 10 elements?",
     "o": [
      [
       "9",
       "9 = n - 1 is the number of passes, or the comparisons of the first pass only."
      ],
      [
       "45",
       "Correct. n(n-1)/2 = 10 × 9 / 2 = 45, whatever the order of the elements."
      ],
      [
       "100",
       "n<sup>2</sup> is the order of growth. The exact count is about half of it."
      ],
      [
       "90",
       "n(n-1) forgets that the unsorted part becomes shorter after each pass."
      ]
     ],
     "a": 1
    },
    {
     "q": "Insertion sort needs how many comparisons for the 8 elements 8 7 6 5 4 3 2 1?",
     "o": [
      [
       "7",
       "This is the best case, n - 1, for an array that is already sorted."
      ],
      [
       "64",
       "n<sup>2</sup> is the order. The exact worst case is n(n-1)/2."
      ],
      [
       "36",
       "36 = n(n+1)/2 also counts a comparison for the first element, which is never inserted."
      ],
      [
       "28",
       "Correct. Reverse order is the worst case: 1 + 2 + ... + 7 = 8 × 7 / 2 = 28."
      ]
     ],
     "a": 3
    },
    {
     "q": "After k passes of bubble sort (ascending), the k largest elements are in their final places at the end.",
     "o": [
      [
       "True",
       "Correct. Each pass carries the largest element of the unsorted part to its end."
      ],
      [
       "False",
       "You may be thinking of insertion sort, whose sorted part is not final until the last pass."
      ]
     ],
     "a": 0
    },
    {
     "q": "The best case of selection sort is O(n), when the array is already sorted.",
     "o": [
      [
       "True",
       "This is insertion sort. Selection sort cannot know that the first element is the minimum without scanning all."
      ],
      [
       "False",
       "Correct. It makes n(n-1)/2 comparisons for every input, so its best case is O(n<sup>2</sup>)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Insertion sort is in place and stable.",
     "o": [
      [
       "True",
       "Correct. It needs one extra variable only, and A[j] &gt; v never moves an element past an equal one."
      ],
      [
       "False",
       "The slide lists both: space efficiency in-place, stability yes. Merge sort is the one that needs extra space."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the worst-case time complexity of insertion sort?",
     "o": [
      [
       "O(n log n)",
       "This is the order of merge sort. Insertion sort does not divide the array into halves."
      ],
      [
       "O(log n)",
       "This is the order of binary search. A sort must look at every element at least once."
      ],
      [
       "O(n)",
       "This is the best case of insertion sort: n - 1 comparisons when the array is already sorted."
      ],
      [
       "O(n^2)",
       "Correct. In the worst case (array in reverse order) insertion sort makes n(n-1)/2 comparisons, which is O(n^2) (L6, Analysis of Insertion Sort)."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "The worst-case complexity of selection sort O( n<sup>2</sup>).",
     "o": [
      [
       "True",
       "Correct. Selection sort always makes n(n-1)/2 comparisons, whatever the order of the array, so its worst case is O(n^2) (L6, Selection Sort; Sheet 3 question 8.D)."
      ],
      [
       "False",
       "The two nested loops always run in full, so the worst case cannot be smaller than n^2."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25, Exam 2023/24, Exam 2023/24 CS205"
    },
    {
     "q": "The worst-case complexity of bubble sort O(logn).",
     "o": [
      [
       "True",
       "log n is less than reading the array once. Bubble sort compares adjacent pairs in two nested loops."
      ],
      [
       "False",
       "Correct. The average and worst case complexity of bubble sort are O(n^2) (L6, Bubble Sort)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Which of the following sorting algorithms is the fastest for sorting small arrays?",
     "o": [
      [
       "Quick sort",
       "Quick sort wins on large arrays. On small ones its recursive calls and partitioning cost more than they save."
      ],
      [
       "Shell sort",
       "Shell sort is made for medium arrays: it runs insertion sort with several gaps, which is extra work on a small one ‡."
      ],
      [
       "Insertion sort",
       "Correct. Insertion sort has very little overhead, so it wins on small arrays. The slides even improve quick sort by switching to insertion sort on small sub files (L5, Analysis of Quicksort) and call it the best elementary sorting algorithm (L6)."
      ],
      [
       "Heap sort",
       "Heap sort must build a heap first. This pays only when n is large ‡."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "In algorithm visualization of bubble sort algorithm, the non-linear curve of the sorted elements is close to ___.",
     "o": [
      [
       "3n",
       "3n is a straight line. The question says non-linear, so it is out."
      ],
      [
       "n<sup>3</sup>",
       "n^3 needs three nested loops, as in matrix multiplication. Bubble sort has two."
      ],
      [
       "2n",
       "2n is a straight line too, and it is far below the real number of comparisons."
      ],
      [
       "n<sup>2</sup>",
       "Correct. Bubble sort takes O(n^2) in the average and the worst case, so its curve is close to n^2 (L6, Bubble Sort)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "Average case running time of Bubble sort is O(n log n).",
     "o": [
      [
       "True",
       "O(n log n) is the order of merge sort and of the average case of quick sort. Bubble sort compares adjacent pairs in two nested loops."
      ],
      [
       "False",
       "Correct. The average and the worst case complexity of bubble sort are both O(n^2) (L6, Bubble Sort)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24, Exam 2023/24 CS205"
    },
    {
     "q": "What is the worst-case complexity of selection sort?",
     "o": [
      [
       "O(n log n)",
       "This is the order of merge sort. Selection sort has two nested loops and does not divide the array."
      ],
      [
       "O(log n)",
       "This is the order of binary search. No sort can finish without looking at every element."
      ],
      [
       "O(n)",
       "One pass alone costs O(n), and there are n - 1 passes."
      ],
      [
       "O(n<sup>2</sup>)",
       "Correct. Selection sort searches the whole unsorted part in every pass: n(n-1)/2 comparisons, O(n^2) (L6, Selection Sort)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24 CS205"
    },
    {
     "q": "Binary search can be used in an insertion sort algorithm to reduce the number of comparisons.",
     "o": [
      [
       "True",
       "Correct. The left part of insertion sort is already sorted, so binary search can find the place of the new element with about log n comparisons instead of n ‡. The shifting still costs O(n), so the sort stays O(n^2) (L4 and L6)."
      ],
      [
       "False",
       "Binary search needs sorted data, and the left part of insertion sort is sorted in every pass, so the condition is met."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 CS205"
    }
   ]
  },
  {
   "n": 7,
   "title": "Greedy Algorithms: Travelling Salesman and Huffman Coding",
   "notes": [
    {
     "h": "Dynamic programming against divide and conquer",
     "pts": [
      "<b>Dynamic programming (DP)</b> is similar to divide and conquer in one thing: it divides the problem into smaller problems to obtain the solution.",
      "<b>The difference:</b> in DP the subproblems are typically <b>overlapping</b> with each other and with the bigger problem. Divide and conquer typically generates <b>independent</b> subproblems.",
      "DP is more suited for <b>optimization problems</b> (find the smallest, the shortest, the cheapest). It achieves <b>optimal</b> solutions for them.",
      "<b>Older slides, definition:</b> DP solves problems by combining the solutions of subproblems. It solves each subproblem <b>just once</b> and then <b>saves its answer in a table</b>, thereby avoiding the work of re-computing the answer every time.",
      "<b>The figure of the slide:</b> we look for a solution path that starts at state 1. The arrows are 1 to 2, 5, 8. Then 2 to 3, 6. Then 5 to 3, 6. Then 8 to 6, 9. Then 3 to 4, 7. Then 6 to 4, 7, 0. Then 9 to 0. Assume the optimal solutions are {1, 2, 3, 7}, {1, 5, 6, 7}, {1, 5, 3, 7} and {1, 2, 6, 0}.",
      "<b>How DP works on it (older slides):</b> DP goes in <b>every possible path and checks all</b>. Try 2, then 3 (4 and 7), then 6. Try 5: when it reaches 3 again the answer is already COMPUTED, so it is only read. Do not repeat calculations (otherwise it is backtracking)."
     ]
    },
    {
     "h": "Greedy algorithms",
     "pts": [
      "Greedy algorithms are also used for <b>optimization problems</b>.",
      "<b>Basic idea:</b> when we have a choice to make, make the one that <b>looks best right now</b>. Make a <b>locally optimal choice</b> in hope of getting a <b>globally optimal solution</b>.",
      "Greedy algorithms <b>do not always yield an optimal solution</b>. But sometimes they do.",
      "For some problems greedy yields an optimal solution for <b>every instance</b>. For most it does not, but it can be useful for <b>fast approximations</b>.",
      "<b>So the sentence \"a greedy algorithm can be used to solve all the dynamic programming problems\" is False.</b> It came in three finals.",
      "<b>On the figure:</b> greedy takes one choice only in each step. \"I am sure it is 2\", \"I am sure it is 6\", \"I am sure it is 0\". The path is {1, 2, 6, 0}, which is <b>one of</b> the optimal solutions.",
      "<b>Notes on the slide:</b> greedy makes 1 local choice only per step, and this step is part of the optimal choice. Each step is a new subproblem. Greedy is very efficient, but few problems can be solved by it.",
      "The table above compares the three methods."
     ],
     "table": [
      [
       "",
       "Divide and conquer",
       "Dynamic programming",
       "Greedy"
      ],
      [
       "Subproblems",
       "Independent",
       "Overlapping",
       "One new subproblem after each choice"
      ],
      [
       "Work",
       "Solve each part, then combine",
       "Try all paths, save answers in a table",
       "One local choice per step"
      ],
      [
       "Result",
       "Exact solution",
       "Optimal",
       "Not always optimal, but fast"
      ]
     ],
     "fig": [
      "al-7-paths"
     ],
     "figAt": {
      "al-7-paths": 6
     },
     "figH": {
      "al-7-paths": "The same graph twice: DP tries everything, greedy is sure"
     }
    },
    {
     "h": "Applications of the greedy strategy",
     "pts": [
      "<b>Optimal solutions</b> (greedy gives the best answer) for four: minimum spanning tree (MST), single-source shortest paths, simple scheduling problems, Huffman codes.",
      "<b>Approximations</b> (greedy gives only a good answer) for three: Traveling Salesman Problem (TSP), knapsack problem, other combinatorial optimization problems.",
      "This lecture solves TSP and Huffman coding. Shortest path (Dijkstra) and MST (Prim) are in Lecture 8."
     ],
     "table": [
      [
       "Optimal solutions",
       "Approximations"
      ],
      [
       "Minimum spanning tree (MST)",
       "Traveling Salesman Problem (TSP)"
      ],
      [
       "Single-source shortest paths",
       "Knapsack problem"
      ],
      [
       "Simple scheduling problems",
       "Other combinatorial optimization problems"
      ],
      [
       "Huffman codes",
       ""
      ]
     ]
    },
    {
     "h": "The travelling salesman problem (TSP)",
     "pts": [
      "<b>Given:</b> n cities and the costs c(i, j) to travel from city i to city j.<br><b>Goal:</b> find a cheapest round-trip route that visits each city <b>exactly once</b> and then <b>returns to the starting city</b>.",
      "<b>Formally:</b> find a permutation p of {1, 2, ..., n} such that this sum is minimized:<br>c(p(1), p(2)) + ... + c(p(n-1), p(n)) + c(p(n), p(1)). The last term is the way back home.",
      "<b>The rules:</b> the salesman starts from his home city, visits each city once, returns to his home city, and tries to find his best way.",
      "<b>Greedy choice:</b> always go next to the <b>nearest unvisited city</b>.",
      "<b>Number of routes:</b> with a fixed home city there are \\((n-1)!\\) possible routes: 4 cities give 6, 5 cities give 24, 6 cities give 120. The slide writes the number as Σ with n-1, and the older slides write (n-1). The tree of the slide itself has 6 routes for 4 cities, which is 3!, not 3 ‡",
      "<b>The slide example with 4 cities</b> (table above, row = from, column = to). The tree starts at A, then B, C or D, then the remaining two cities, then back to A.",
      "<b>All six routes</b> (we added the lengths, the slide draws the tree only ‡):<pre>A B C D A = 2+8+7+1 = 18\nA B D C A = 2+4+7+5 = 18\nA C B D A = 5+8+4+1 = 18\nA C D B A = 5+7+4+9 = 25\nA D B C A = 1+4+8+5 = 18\nA D C B A = 1+7+8+9 = 25</pre>The minimum is 18. A to B costs 2 but B to A costs 9, so direction matters in this table.",
      "Trying all routes becomes impossible quickly because of the factorial, so the lecture uses the <b>reduced matrix</b>. (Slide 8 is only a picture: a map with a long tour drawn over many cities.)"
     ],
     "table": [
      [
       "From / To",
       "A",
       "B",
       "C",
       "D"
      ],
      [
       "A",
       "-",
       "2",
       "5",
       "1"
      ],
      [
       "B",
       "9",
       "-",
       "8",
       "4"
      ],
      [
       "C",
       "5",
       "8",
       "-",
       "7"
      ],
      [
       "D",
       "1",
       "4",
       "7",
       "-"
      ]
     ],
     "fig": [
      "al-7-routes"
     ],
     "figAt": {
      "al-7-routes": 6
     },
     "figH": {
      "al-7-routes": "All six routes for four cities"
     }
    },
    {
     "h": "The salesman algorithm: the reduced matrix",
     "pts": [
      "<b>Step 1. Row minimization:</b> find the minimum element of each row and subtract it from that row.",
      "<b>Step 2. Column minimization, if there is any column without zeros:</b> find the minimum of that column and subtract it from that column.",
      "<b>Step 3. Calculate the penalties of all zeros.</b> Penalty of a zero = minimum element of its row + minimum element of its column. <b>Do not count the zero itself</b>. If the row or column has another zero, that part is 0.",
      "<b>Step 4. Reduced matrix:</b> find the greatest penalty. Its row and column give one part of the route (row = from, column = to). Remove its row and its column, and put ∞ for the opposite way.",
      "<b>Repeat</b> steps 1 to 4 on the smaller matrix (now also a <b>row</b> may have lost its zero) until all cities are connected.",
      "<b>Step 5. Calculate the total minimum distance:</b> put the parts in order from the home city and add the distances of the <b>original</b> table, not the reduced ones.",
      "<b>Meaning of the penalty ‡:</b> it is the least extra distance you pay if you do not use this zero. So the largest penalty is the most urgent choice.",
      "<b>Diagonal:</b> ∞ (or -) means \"not allowed\". ∞ minus any number stays ∞.",
      "<b>Never close a small circle ‡:</b> a route may return to its start only after all cities are visited. If B to D and D to C are chosen, C to B is not allowed (while other cities are still left).",
      "The slides have two different ideas: the greedy choice (nearest unvisited city) and this matrix. <b>The solved example and the exams use the matrix.</b>"
     ],
     "fig": [
      "al-7-penalty"
     ],
     "figAt": {
      "al-7-penalty": 2
     },
     "figH": {
      "al-7-penalty": "Tap a zero: where does its penalty come from?"
     }
    },
    {
     "h": "TSP example A to E, first round",
     "pts": [
      "<b>The question</b> (word for word in both 2023/24 papers): visit cities A, B, C, D, E and the distance (in KM) between the cities is as in the table above. Find the minimum distance.",
      "<b>Row minimization:</b> the row minimums are A 4, B 5, C 6, D 5, E 4.<pre>     A  B  C  D  E\nA    ∞  3  2  4  0\nB    2  ∞  3  0  1\nC    0  2  ∞  3  1\nD    3  0  4  ∞  3\nE    0  2  3  4  ∞</pre>",
      "<b>Column minimization:</b> only column C has no zero. Its minimum is 2, so subtract 2 from column C.<pre>     A  B  C  D  E\nA    ∞  3  0  4  0\nB    2  ∞  1  0  1\nC    0  2  ∞  3  1\nD    3  0  2  ∞  3\nE    0  2  1  4  ∞</pre>",
      "<b>Penalties</b> (in brackets):<pre>    A    B    C    D    E\nA   ∞    3   0(1)  4   0(1)\nB   2    ∞    1   0(4)  1\nC  0(1)  2    ∞    3    1\nD   3   0(4)  2    ∞    3\nE  0(1)  2    1    4    ∞</pre>",
      "<b>How two of them come:</b> A-C: row A has another zero (0), the smallest other number of column C is 1, so 0 + 1 = 1. B-D: the smallest other number of row B is 1, of column D is 3, so 1 + 3 = 4. D-B: row D gives 2, column B gives 2, so 2 + 2 = 4.",
      "<b>Choose the greatest penalty.</b> B-D and D-B both have 4. The slides take <b>B to D</b> (the first one from the top).",
      "<b>Remove row B and column D</b>, and put ∞ in D to B (the way back)."
     ],
     "table": [
      [
       "KM",
       "A",
       "B",
       "C",
       "D",
       "E"
      ],
      [
       "A",
       "∞",
       "7",
       "6",
       "8",
       "4"
      ],
      [
       "B",
       "7",
       "∞",
       "8",
       "5",
       "6"
      ],
      [
       "C",
       "6",
       "8",
       "∞",
       "9",
       "7"
      ],
      [
       "D",
       "8",
       "5",
       "9",
       "∞",
       "8"
      ],
      [
       "E",
       "4",
       "6",
       "7",
       "8",
       "∞"
      ]
     ],
     "fig": [
      "al-7-tsp"
     ],
     "figAt": {
      "al-7-tsp": 6
     },
     "figH": {
      "al-7-tsp": "The reduced matrix, one written step at a time"
     }
    },
    {
     "h": "TSP example A to E, until 30 KM",
     "pts": [
      "<b>Round 2, row:</b> row D is 3 ∞ 2 3, it has no zero, so subtract 2: 1 ∞ 0 1.<br><b>Column:</b> column B is 3 2 ∞ 2, it has no zero, so subtract 2: 1 0 ∞ 0.",
      "<b>Round 2, penalties:</b><pre>     A    B    C    E\nA    ∞    1   0(0) 0(1)\nC   0(0) 0(0)  ∞    1\nD    1    ∞   0(1)  1\nE   0(0) 0(0)  1    ∞</pre>The greatest is 1 (A-E and D-C). The slides take <b>A to E</b>. Remove row A and column E, and put ∞ in E to A.",
      "<b>Round 3:</b> every row and column has a zero, so go to the penalties directly.<pre>     A    B    C\nC   0(1) 0(0)  ∞\nD    1    ∞   0(2)\nE    ∞   0(1)  1</pre>Choose <b>D to C</b> with penalty 2. Remove row D and column C.",
      "<b>Round 4:</b><pre>     A    B\nC    0    0\nE    ∞    0</pre>E to A is not possible, so <b>E to B</b> (penalty ∞). What is left is <b>C to A</b>.",
      "<b>The parts:</b> B to D, A to E, D to C, E to B, C to A.<br><b>In order:</b> A → E → B → D → C → A.",
      "<b>Total minimum distance = 4 + 6 + 5 + 9 + 6 = 30 KM</b> (numbers of the original table).",
      "<b>Quick check ‡:</b> add everything you subtracted. Rows 4 + 5 + 6 + 5 + 4 = 24, column 2, then 2 and 2 in round 2: 24 + 2 + 2 + 2 = 30. It must equal the length of the route.",
      "A program over all 24 routes gives the same minimum, 30. Only this route and its reverse A, C, D, B, E, A reach it ‡",
      "<b>Nearest unvisited city on the same table ‡:</b> from A it goes A, E, B, D, C, A = 30, the same route by luck. From E it goes E, A, C, B, D, E = 4 + 6 + 8 + 5 + 8 = <b>31</b>. So the greedy choice does not always give the optimum.",
      "<b>Slide detail ‡:</b> in round 4 the slide writes C-A with penalty (0). Column A has only ∞ besides it, so by the rule it is ∞ too. The answer does not change."
     ],
     "fig": [
      "al-7-near"
     ],
     "figAt": {
      "al-7-near": 8
     },
     "figH": {
      "al-7-near": "Always the nearest city: does it reach 30?"
     }
    },
    {
     "h": "Fixed length and variable length codes",
     "pts": [
      "<b>Computer data encoding:</b> how do we represent data in binary? The historical solution is <b>fixed length codes</b>: encode every symbol by a <b>unique binary string of a fixed length</b>. Example: ASCII (7 bit code).",
      "<b>ASCII example, AABCAA:</b> A = 1000001, B = 1000010, C = 1000011.<pre>A       A       B\n1000001 1000001 1000010\nC       A       A\n1000011 1000001 1000001</pre>6 characters x 7 bits = 42 bits.",
      "<b>Total space of a fixed code:</b> a file of n characters with an ℓ bit code needs <b>n x ℓ bits</b>.",
      "<b>How many bits?</b> ℓ is the smallest number with \\(2^{\\ell}\\ge\\) the number of different symbols: 3 or 4 symbols need 2 bits, 5 to 8 symbols need 3 bits.",
      "<b>Variable length codes, the idea:</b> to save space, use <b>less bits for frequent characters and more bits for rare characters</b>.",
      "<b>Example:</b> alphabet {A, B, C}, a file of 1,000,000 characters: A 999,000, B 500, C 500. Codes A = 0, B = 10, C = 11.",
      "<b>Fixed:</b> 1,000,000 x 2 = <b>2,000,000 bits</b>.<br><b>Variable:</b> 999,000 x 1 + 500 x 2 + 500 x 2 = <b>1,001,000 bits</b>.<br>A saving of almost 50%."
     ],
     "fig": [
      "al-7-size"
     ],
     "figAt": {
      "al-7-size": 6
     },
     "figH": {
      "al-7-size": "Fixed against variable: move the frequency of A"
     }
    },
    {
     "h": "Decoding and the prefix code",
     "pts": [
      "<b>Decoding a fixed length code:</b> we know where every character starts, since they all have the same number of bits. With A = 00, B = 01, C = 10 cut the string into pairs:<pre>00 00 00 01 01 10 10 10\nA  A  A  B  B  C  C  C\n01 10 01 00 00 10 10\nB  C  B  A  A  C  C</pre>",
      "<b>Decoding a variable length code</b> uses an idea called <b>prefix code</b>: <b>no code is a prefix of another</b>.",
      "<b>Example:</b> A = 0, B = 10, C = 11. None of these codes is a prefix of another. But A = 0, B = 01 is not a prefix code, because 0 starts 01.",
      "<b>Encode AAABBCCCBCBAACC:</b><pre>0 0 0 10 10 11 11 11\n10 11 10 0 0 11 11</pre>25 bits, while the fixed code needs 15 x 2 = 30 bits.",
      "<b>To decode:</b> read from the left, and as soon as the bits read are a complete code, write its letter and start again. 0001010111111... gives A A A B B C C C ... There is only one possible reading.",
      "<b>Conclusion, what we want:</b> construct a variable length code for a given file with these properties: 1. Prefix code. 2. Using shortest possible codes. 3. Efficient."
     ]
    },
    {
     "h": "The code tree",
     "pts": [
      "Consider a <b>binary tree</b> where <b>0 means a left turn and 1 means a right turn</b>. The letters are the <b>leaves</b>, and the code of a letter is the path from the root to its leaf.",
      "<b>Slide example:</b><pre>(root)\n|-0- A\n|-1- ( )\n     |-0- B\n     |-1- ( )\n          |-0- C\n          |-1- D</pre>A = 0, B = 10, C = 110, D = 111.",
      "<b>Observe 1:</b> this is a prefix code, since each of the leaves has a path ending in it, <b>without continuation</b>.",
      "<b>Observe 2:</b> if the tree is <b>full</b> then we are not \"wasting\" bits. (Full = every inside node has two children ‡)",
      "<b>Observe 3:</b> if we make sure that the <b>more frequent symbols are closer to the root</b> then they will have a smaller code."
     ],
     "fig": [
      "al-7-decode"
     ],
     "figAt": {
      "al-7-decode": 1
     },
     "figH": {
      "al-7-decode": "Write a word, then decode its bits on the tree"
     }
    },
    {
     "h": "The Huffman greedy algorithm",
     "pts": [
      "<b>The greedy algorithm:</b> 1. Consider all pairs: &lt;frequency, symbol&gt;. 2. Choose the <b>two lowest frequencies</b>, and make them <b>brothers</b>, with the root having the <b>combined frequency</b>. 3. Iterate.",
      "<b>With a priority queue:</b> 1. Initialize trees of a single node each. 2. Keep the roots of all sub trees in a <b>priority queue</b>. 3. Iterate until only one tree is left: merge the two smallest frequency sub trees into a single sub tree with two children, and insert it into the priority queue.",
      "<b>It is greedy</b> because each step takes the two smallest numbers now and never changes the choice. Huffman is one of the problems where greedy <b>is optimal</b>.",
      "<b>How the slides draw it:</b> smaller one on the left, larger on the right. When two are equal, the slides put the merged tree on the left (X 30 before C 30, Y 60 before F 60).",
      "<b>Other correct answers:</b> if you swap left and right, or break a tie in another way, some codes change, but the <b>total number of bits stays the same</b> ‡",
      "<b>After the tree:</b> write 0 on each left branch and 1 on each right branch, read the codes, then file size = sum of frequency x code length."
     ],
     "fig": [
      "al-7-lab"
     ],
     "figAt": {
      "al-7-lab": 5
     },
     "figH": {
      "al-7-lab": "Your own frequencies, your own tree"
     }
    },
    {
     "h": "Huffman example A to F: 510 bits against 630",
     "pts": [
      "<b>Frequencies:</b> A 10, B 20, C 30, D 40, E 50, F 60. Total file length: 210 characters.",
      "<b>The run:</b><pre>1) A 10 + B 20 = X 30\n2) X 30 + C 30 = Y 60\n3) D 40 + E 50 = Z 90\n4) Y 60 + F 60 = W 120\n5) Z 90 + W 120 = V 210</pre>After each merge put the new number in its place in the order. After step 2 the queue is D 40, E 50, Y 60, F 60, so step 3 takes D and E, not Y.",
      "<b>The tree</b> (0 = left, 1 = right):<pre>V 210\n|-0- Z 90\n|    |-0- D 40\n|    |-1- E 50\n|-1- W 120\n     |-0- Y 60\n     |    |-0- X 30\n     |    |    |-0- A 10\n     |    |    |-1- B 20\n     |    |-1- C 30\n     |-1- F 60</pre>",
      "<b>Codes:</b> A = 1000, B = 1001, C = 101, D = 00, E = 01, F = 11. The rare A and B have 4 bits, the frequent D, E, F have 2.",
      "<b>File size:</b> 10x4 + 20x4 + 30x3 + 40x2 + 50x2 + 60x2 = 40 + 80 + 90 + 80 + 100 + 120 = <b>510 bits</b>.",
      "<b>Fixed length code:</b> 6 characters need 3 bits. 210 x 3 = <b>630 bits</b>. Huffman saves 120 bits, about 19%.",
      "<b>Fast check ‡:</b> the sum of all merged numbers equals the file size: 30 + 60 + 90 + 120 + 210 = 510."
     ],
     "table": [
      [
       "Letter",
       "Frequency",
       "Code",
       "Bits",
       "Frequency x bits"
      ],
      [
       "A",
       "10",
       "1000",
       "4",
       "40"
      ],
      [
       "B",
       "20",
       "1001",
       "4",
       "80"
      ],
      [
       "C",
       "30",
       "101",
       "3",
       "90"
      ],
      [
       "D",
       "40",
       "00",
       "2",
       "80"
      ],
      [
       "E",
       "50",
       "01",
       "2",
       "100"
      ],
      [
       "F",
       "60",
       "11",
       "2",
       "120"
      ],
      [
       "Total",
       "210",
       "",
       "",
       "510"
      ]
     ],
     "fig": [
      "al-7-huffman"
     ],
     "figAt": {
      "al-7-huffman": 6
     },
     "figH": {
      "al-7-huffman": "The Huffman tree builder: slide, Sheet 4 and the final"
     }
    },
    {
     "h": "Sheet 4 question 1: Huffman on 8 letters",
     "pts": [
      "<b>Question:</b> apply the Huffman coding algorithm to assign a code for each letter, and compare storage requirements with fixed code. A 180, B 191, C 5, D 15, E 226, F 16, G 10, H 2.",
      "<b>Merges</b> (smaller on the left):<pre>1) H 2   + C 5    = 7\n2) 7     + G 10   = 17\n3) D 15  + F 16   = 31\n4) 17    + 31     = 48\n5) 48    + A 180  = 228\n6) B 191 + E 226  = 417\n7) 228   + 417    = 645</pre>",
      "<b>The tree:</b><pre>645\n|-0- 228\n|    |-0- 48\n|    |    |-0- 17\n|    |    |    |-0- 7\n|    |    |    |    |-0- H\n|    |    |    |    |-1- C\n|    |    |    |-1- G\n|    |    |-1- 31\n|    |         |-0- D\n|    |         |-1- F\n|    |-1- A\n|-1- 417\n     |-0- B\n     |-1- E</pre>",
      "<b>Huffman size:</b> 360 + 382 + 25 + 60 + 452 + 64 + 40 + 10 = <b>1393 bits</b>. Check ‡: 7 + 17 + 31 + 48 + 228 + 417 + 645 = 1393.",
      "<b>Fixed code:</b> 8 letters need 3 bits. 645 x 3 = <b>1935 bits</b>. Saving = 1935 - 1393 = 542 bits, about 28%.",
      "<b>In the May 2026 final</b> (10 marks) the same question came with the first five letters only: A 180, B 191, C 5, D 15, E 226. The answer there is 1228 bits against 617 x 3 = 1851 bits."
     ],
     "table": [
      [
       "Letter",
       "Frequency",
       "Code",
       "Bits",
       "Frequency x bits"
      ],
      [
       "A",
       "180",
       "01",
       "2",
       "360"
      ],
      [
       "B",
       "191",
       "10",
       "2",
       "382"
      ],
      [
       "C",
       "5",
       "00001",
       "5",
       "25"
      ],
      [
       "D",
       "15",
       "0010",
       "4",
       "60"
      ],
      [
       "E",
       "226",
       "11",
       "2",
       "452"
      ],
      [
       "F",
       "16",
       "0011",
       "4",
       "64"
      ],
      [
       "G",
       "10",
       "0001",
       "4",
       "40"
      ],
      [
       "H",
       "2",
       "00000",
       "5",
       "10"
      ],
      [
       "Total",
       "645",
       "",
       "",
       "1393"
      ]
     ]
    },
    {
     "h": "Time complexity of Huffman",
     "pts": [
      "Each <b>priority queue operation</b> (take the smallest, insert) costs <b>O(log n)</b>.",
      "Initially there are <b>n sub trees</b>. In each iteration there is <b>one less sub tree</b>. So there are n - 1 iterations.",
      "<b>Total: O(n log n) time.</b> Here n is the number of different letters, not the length of the file."
     ]
    }
   ],
   "cards": [
    [
     "Dynamic programming (DP)",
     "Divides the problem into smaller, overlapping subproblems. Solves each one just once and saves its answer in a table. Gives optimal solutions for optimization problems."
    ],
    [
     "DP against divide and conquer",
     "DP: subproblems overlap with each other and with the bigger problem. Divide and conquer: subproblems are independent."
    ],
    [
     "Greedy algorithm, basic idea",
     "Make the choice that looks best right now: a locally optimal choice in hope of getting a globally optimal solution."
    ],
    [
     "Does greedy always give the optimal solution?",
     "No. For some problems it is optimal for every instance. For most it is not, but it is useful for fast approximations."
    ],
    [
     "Greedy gives OPTIMAL solutions for (4)",
     "Minimum spanning tree (MST), single-source shortest paths, simple scheduling problems, Huffman codes."
    ],
    [
     "Greedy gives APPROXIMATIONS for (3)",
     "Traveling Salesman Problem (TSP), knapsack problem, other combinatorial optimization problems."
    ],
    [
     "Travelling salesman problem, goal",
     "Find a cheapest round-trip route that visits each city exactly once and then returns to the starting city."
    ],
    [
     "TSP greedy choice",
     "Always go next to the nearest unvisited city."
    ],
    [
     "Number of TSP routes for n cities",
     "(n - 1)! with a fixed home city. 4 cities: 6. 5 cities: 24. 6 cities: 120. ‡"
    ],
    [
     "Salesman algorithm, 5 steps",
     "1. Row minimization. 2. Column minimization if there is any column without zeros. 3. Calculate penalties of all zeros. 4. Reduced matrix. 5. Calculate total minimum distance."
    ],
    [
     "Penalty of a zero",
     "Minimum element of its row + minimum element of its column, without the zero itself."
    ],
    [
     "What do we do with the greatest penalty?",
     "Take that row to that column as a part of the route, remove its row and its column, and put infinity for the opposite way."
    ],
    [
     "Slide TSP example, route and distance",
     "A, E, B, D, C, A. 4 + 6 + 5 + 9 + 6 = 30 KM."
    ],
    [
     "Fixed length code",
     "Every symbol is encoded by a unique binary string of a fixed length, such as ASCII (7 bits). A file of n characters with l bits each needs n x l bits."
    ],
    [
     "Variable length code, the idea",
     "Less bits for frequent characters and more bits for rare characters, to save space."
    ],
    [
     "Prefix code",
     "A code where no code is a prefix of another, so the text can be decoded in one way only. Example: A = 0, B = 10, C = 11."
    ],
    [
     "Code tree",
     "0 = left turn, 1 = right turn. The letters are the leaves. The code is the path from the root to the leaf."
    ],
    [
     "Huffman algorithm",
     "Choose the two lowest frequencies, make them brothers under a root with the combined frequency, and iterate until one tree is left."
    ],
    [
     "Huffman slide example, result",
     "A 10, B 20, C 30, D 40, E 50, F 60: Huffman 510 bits, fixed code 210 x 3 = 630 bits."
    ],
    [
     "Huffman time complexity",
     "O(n log n): n - 1 merges, and each priority queue operation is O(log n)."
    ]
   ],
   "qa": [
    [
     "Apply Huffman coding algorithm to assign a code for each letter in the alphabet given below. Compare storage requirements with fixed code. Frequency table: A 180, B 191, C 5, D 15, E 226, F 16, G 10, H 2.",
     "Merges (smaller on the left): H 2 + C 5 = 7. 7 + G 10 = 17. D 15 + F 16 = 31. 17 + 31 = 48. 48 + A 180 = 228. B 191 + E 226 = 417. 228 + 417 = 645. With 0 on the left and 1 on the right the codes are: A = 01, B = 10, C = 00001, D = 0010, E = 11, F = 0011, G = 0001, H = 00000. Huffman size = 180x2 + 191x2 + 5x5 + 15x4 + 226x2 + 16x4 + 10x4 + 2x5 = 360 + 382 + 25 + 60 + 452 + 64 + 40 + 10 = 1393 bits. Fixed code: 8 letters need 3 bits, 645 x 3 = 1935 bits. Huffman saves 542 bits, about 28%.",
     "Sheet 4"
    ],
    [
     "Visit cities A, B, C, D, E and find the minimum distance by the salesman algorithm. Distances in KM: AB 7, AC 6, AD 8, AE 4, BC 8, BD 5, BE 6, CD 9, CE 7, DE 8.",
     "1. Row minimization: subtract 4, 5, 6, 5, 4 from rows A, B, C, D, E. 2. Column minimization: only column C has no zero, subtract 2. 3. Penalties: AC 1, AE 1, BD 4, CA 1, DB 4, EA 1. Take B to D, remove row B and column D, close D to B. 4. Now row D has no zero, subtract 2, and column B has no zero, subtract 2. Penalties: AE 1, DC 1, the others 0. Take A to E, remove row A and column E, close E to A. 5. Penalties: CA 1, CB 0, DC 2, EB 1. Take D to C. 6. E can go only to B, and C to A is left. Route: A, E, B, D, C, A. Total minimum distance = 4 + 6 + 5 + 9 + 6 = 30 KM.",
     "Lecture example"
    ],
    [
     "Build the Huffman code for A 10, B 20, C 30, D 40, E 50, F 60 and compare it with a fixed length code.",
     "Merges: A 10 + B 20 = 30. This 30 + C 30 = 60. D 40 + E 50 = 90. The merged 60 + F 60 = 120. 90 + 120 = 210. Codes: A = 1000, B = 1001, C = 101, D = 00, E = 01, F = 11. File size = 10x4 + 20x4 + 30x3 + 40x2 + 50x2 + 60x2 = 510 bits. Fixed code: 6 characters need 3 bits, 210 x 3 = 630 bits. The saving is 120 bits, about 19%.",
     "Lecture example"
    ],
    [
     "Practice with new numbers. Four cities, row = from, column = to. Row A: B 11, C 7, D 5. Row B: A 14, C 12, D 5. Row C: A 4, B 3, D 13. Row D: A 8, B 6, C 12. Find the minimum tour by the reduced matrix.",
     "1. Row minimums 5, 5, 3, 6. Rows become A: B 6, C 2, D 0. B: A 9, C 7, D 0. C: A 1, B 0, D 10. D: A 2, B 0, C 6. 2. Column A has no zero, subtract 1. Column C has no zero, subtract 2. Now A: B 6, C 0, D 0. B: A 8, C 5, D 0. C: A 0, B 0, D 10. D: A 1, B 0, C 4. 3. Penalties: AC 0 + 4 = 4, AD 0, BD 5 + 0 = 5, CA 0 + 1 = 1, CB 0, DB 1 + 0 = 1. Take B to D, remove row B and column D, close D to B. 4. Row D is A 1, C 4: subtract 1, it becomes A 0, C 3. Penalties: AC 6 + 3 = 9, CA 0, CB 0 + 6 = 6, DA 3 + 0 = 3. Take A to C, remove row A and column C, close C to A. 5. Left: C to B and D to A. Route: A, C, B, D, A = 7 + 3 + 5 + 8 = 23. Check: the subtracted numbers are 5 + 5 + 3 + 6 + 1 + 2 + 1 = 23."
    ],
    [
     "Compare divide and conquer, dynamic programming and greedy algorithms.",
     "Divide and conquer divides the problem into independent subproblems, solves each one and combines the answers. Dynamic programming also divides the problem, but the subproblems overlap, so it solves each one just once and saves its answer in a table. It is suited for optimization problems and gives optimal solutions. Greedy is also used for optimization problems, but it makes one locally optimal choice in each step and never tries the others. It is very fast, but it does not always yield an optimal solution."
    ],
    [
     "List the applications of the greedy strategy, and say for which of them it is optimal.",
     "Optimal solutions: minimum spanning tree (MST), single-source shortest paths, simple scheduling problems, Huffman codes. Approximations: Traveling Salesman Problem (TSP), knapsack problem, other combinatorial optimization problems."
    ],
    [
     "What is a prefix code, and why does a code tree always give one?",
     "A prefix code is a code where no code is a prefix of another, so a string of bits can be decoded in one way only. In a code tree 0 is a left turn and 1 is a right turn, and all letters are leaves. The path to a letter ends in its leaf without continuation, so it cannot be the start of the path to another letter. Example: A = 0, B = 10, C = 110, D = 111."
    ],
    [
     "Write the steps of the Huffman algorithm with a priority queue and give its time complexity.",
     "1. Initialize trees of a single node each, one for each symbol with its frequency. 2. Keep the roots of all sub trees in a priority queue. 3. Iterate until only one tree is left: merge the two smallest frequency sub trees into a single sub tree with two children, and insert it into the priority queue. At the start there are n sub trees and each iteration leaves one less, so there are n - 1 iterations. Each priority queue operation is O(log n). Total: O(n log n)."
    ],
    [
     "The greedy choice for the salesman is the nearest unvisited city. Show on the table A to E of the lecture that it does not always give the best tour.",
     "Start from E. The nearest city is A (4). From A the nearest unvisited is C (6). From C it is B (8, D is 9). From B only D is left (5). Back from D to E is 8. Total = 4 + 6 + 8 + 5 + 8 = 31 KM. The reduced matrix gives A, E, B, D, C, A = 30 KM, which is shorter. The local choices were the best at each step, but the whole tour is not."
    ]
   ],
   "quiz": [
    {
     "q": "Apply Huffman coding algorithm to the alphabet given below. What is the Huffman file size?<br>A 180, B 191, C 5, D 15, E 226, F 16, G 10, H 2",
     "o": [
      [
       "1935 bits",
       "This is the fixed code: 645 characters x 3 bits. Huffman must be smaller here because the frequencies are very different."
      ],
      [
       "645 bits",
       "645 is only the number of characters (the root of the tree). Each one still has to be multiplied by its code length."
      ],
      [
       "1228 bits",
       "This is the answer when only the first five letters A to E are used, as in the 2026 final. Here there are eight letters."
      ],
      [
       "1393 bits",
       "Correct. The code lengths are A 2, B 2, C 5, D 4, E 2, F 4, G 4, H 5, and the sum of frequency x length is 1393."
      ]
     ],
     "a": 3,
     "src": "Sheet 4"
    },
    {
     "q": "Compare storage requirements with fixed code: for the same 8 letters (645 characters, Huffman size 1393 bits), how many bits does Huffman save?",
     "o": [
      [
       "542 bits",
       "Correct. Eight letters need 3 bits each, so the fixed file is 645 x 3 = 1935 bits, and 1935 - 1393 = 542."
      ],
      [
       "1187 bits",
       "This uses 4 bits for each letter (2580 - 1393). Three bits already give 8 different codes, which is enough."
      ],
      [
       "748 bits",
       "This is 1393 - 645, the difference between the Huffman size and the number of characters, not a comparison with the fixed code."
      ],
      [
       "3122 bits",
       "This uses 7 bit ASCII (4515 - 1393). The fixed code for this alphabet needs only enough bits for 8 letters."
      ]
     ],
     "a": 0,
     "src": "Sheet 4"
    },
    {
     "q": "After the row and column minimization of the A to E example the matrix is as below. What is the penalty of the zero in row B, column D?<pre>     A  B  C  D  E\nA    ∞  3  0  4  0\nB    2  ∞  1  0  1\nC    0  2  ∞  3  1\nD    3  0  2  ∞  3\nE    0  2  1  4  ∞</pre>",
     "o": [
      [
       "0",
       "That happens only if row B and column D both have another zero. Here the zero is alone in its row and in its column."
      ],
      [
       "1",
       "This is only the row part. The minimum of column D without this zero is 3 and it must be added."
      ],
      [
       "4",
       "Correct. The smallest other number in row B is 1 and in column D is 3: 1 + 3 = 4, the greatest penalty."
      ],
      [
       "6",
       "This adds the largest number of each side (2 and 4). The penalty uses the minimum elements."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "A file has 1,000,000 characters: A 999,000, B 500, C 500. With A = 0, B = 10, C = 11, what is its total size?",
     "o": [
      [
       "2,000,000 bits",
       "This is the fixed length code with 2 bits for every character, before using the variable code."
      ],
      [
       "1,001,000 bits",
       "Correct. 999,000 x 1 + 500 x 2 + 500 x 2 = 1,001,000, a saving of almost 50%."
      ],
      [
       "1,000,500 bits",
       "This counts 2 bits for only one of the two rare letters. Both B and C have codes of length 2."
      ],
      [
       "1,000,000 bits",
       "This gives one bit to every character. Three letters cannot all have a one bit code."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "In the slide example A 10, B 20, C 30, D 40, E 50, F 60, the first merges give X = A + B = 30 and Y = X + C = 60. What is the next merge?",
     "o": [
      [
       "Y 60 with D 40",
       "A common mistake: continuing with the tree just made. Y is 60 now, and both D 40 and E 50 are smaller."
      ],
      [
       "Y 60 with F 60",
       "This is the merge after it (W = 120). At this moment 40 and 50 are the two smallest numbers."
      ],
      [
       "E 50 with F 60",
       "These are the next letters in the table, but D 40 is smaller than both and must go first."
      ],
      [
       "D 40 with E 50",
       "Correct. The queue is now D 40, E 50, Y 60, F 60, so the two lowest are D and E: Z = 90."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "Which problem is in the slide list where the greedy strategy gives an <b>optimal</b> solution?",
     "o": [
      [
       "Knapsack problem",
       "The slides put knapsack under approximations: greedy gives only a good answer for it."
      ],
      [
       "Single-source shortest paths",
       "Correct. The optimal list is MST, single-source shortest paths, simple scheduling problems and Huffman codes."
      ],
      [
       "Traveling Salesman Problem",
       "TSP is the first item in the approximations list. The nearest city is not always on the best tour."
      ],
      [
       "Other combinatorial optimization problems",
       "They are the last item of the approximations list, after TSP and knapsack."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the difference between dynamic programming and divide and conquer?",
     "o": [
      [
       "In dynamic programming the subproblems overlap",
       "Correct. DP subproblems overlap with each other and with the bigger problem, while divide and conquer gives independent ones."
      ],
      [
       "Dynamic programming does not divide the problem at all",
       "It does. Dividing the problem into smaller problems is exactly the point where the two are similar."
      ],
      [
       "Divide and conquer saves the answers of its parts in a table",
       "Saving each answer in a table is the property of dynamic programming, to avoid re-computing it."
      ],
      [
       "Dynamic programming makes one local choice in each step only",
       "One local choice in each step describes the greedy method. DP checks all the possible paths."
      ]
     ],
     "a": 0
    },
    {
     "q": "A salesman starts from a fixed home city and must visit 6 cities in total. How many possible routes are there?",
     "o": [
      [
       "5",
       "This is n - 1 without the factorial, as the older slide writes it. The first step alone has 5 choices, then 4, and so on."
      ],
      [
       "15",
       "This is 1 + 2 + 3 + 4 + 5, reading the sum sign of the slide as an addition. The choices are multiplied, not added."
      ],
      [
       "120",
       "Correct. The home city is fixed, so the other 5 are arranged: 5! = 5 x 4 x 3 x 2 x 1 = 120."
      ],
      [
       "720",
       "This is 6!, which also counts every choice of the first city. The home city is fixed, so one factor is dropped."
      ]
     ],
     "a": 2
    },
    {
     "q": "The distances between four cities are AB 8, AC 15, AD 12, BC 11, BD 10, CD 7. Start at A and always go to the <b>nearest unvisited city</b>. What is the length of the round trip?",
     "o": [
      [
       "25",
       "This is 8 + 10 + 7 without the way back home. The salesman must return to A, and C to A is 15."
      ],
      [
       "40",
       "Correct. A to B (8), B to D (10), D to C (7), then back to A (15): 40."
      ],
      [
       "38",
       "This is the best route A, B, C, D, A = 8 + 11 + 7 + 12. The nearest city from B is D (10), so greedy misses it."
      ],
      [
       "48",
       "This is A, C, B, D, A = 15 + 11 + 10 + 12, which starts with the farthest city."
      ]
     ],
     "a": 1
    },
    {
     "q": "Apply row minimization to this table (row = from, column = to). Which column still has no zero and needs column minimization?<pre>     A   B   C   D\nA    ∞   9   4  11\nB    7   ∞  13  14\nC    4   8   ∞  13\nD    5   4  13   ∞</pre>",
     "o": [
      [
       "Column A",
       "After subtracting 7 from row B and 4 from row C, column A has zeros in both of these rows."
      ],
      [
       "Column B",
       "Row D has its minimum 4 in column B, so D-B becomes 0 and the column has a zero."
      ],
      [
       "Column C",
       "Row A has its minimum 4 in column C, so A-C becomes 0 and the column has a zero."
      ],
      [
       "Column D",
       "Correct. The rows subtract 4, 7, 4, 4 and column D becomes 7, 7, 9: no zero, so subtract 7 from it."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which set of codes is a prefix code?",
     "o": [
      [
       "A = 0, B = 01, C = 11",
       "The code of A (0) is the beginning of the code of B (01), so a string that starts with 0 can be read in two ways."
      ],
      [
       "A = 1, B = 10, C = 00",
       "The code of A (1) is the beginning of the code of B (10), so it breaks the rule."
      ],
      [
       "A = 0, B = 100, C = 101, D = 11",
       "Correct. No code here is the beginning of another one. All four letters are leaves of the code tree."
      ],
      [
       "A = 00, B = 1, C = 01, D = 010",
       "The code of C (01) is the beginning of the code of D (010), so C is not a leaf."
      ]
     ],
     "a": 2
    },
    {
     "q": "With the codes D = 00, E = 01, F = 11, C = 101, A = 1000, B = 1001, decode the string <code>1001010010111</code>.",
     "o": [
      [
       "B E D C F",
       "Correct. 1001 = B, 01 = E, 00 = D, 101 = C, 11 = F. Read from the left and stop at each complete code."
      ],
      [
       "A E D C F",
       "A is 1000, but the first four bits are 1001, which is the code of B."
      ],
      [
       "B E D F C",
       "The last bits are 10111. No code is 10, so 101 = C comes first and then 11 = F, not the other way."
      ],
      [
       "B D E C F",
       "After 1001 come the bits 01 and then 00. So E is before D."
      ]
     ],
     "a": 0
    },
    {
     "q": "A file contains P 7, Q 12, R 20, S 61. What is its size in bits with a Huffman code?",
     "o": [
      [
       "200",
       "This is the fixed code: 100 characters x 2 bits. Huffman gives S only one bit."
      ],
      [
       "139",
       "This counts 2 bits for P and Q. After the merge 7 + 12 = 19 they are one level below R, so they need 3 bits."
      ],
      [
       "100",
       "This is only the number of characters, the number written on the root of the tree."
      ],
      [
       "158",
       "Correct. Lengths P 3, Q 3, R 2, S 1: 21 + 36 + 40 + 61 = 158. Check: 19 + 39 + 100 = 158."
      ]
     ],
     "a": 3
    },
    {
     "q": "The salesman has just chosen B to D. Why does D to B become ∞ in the smaller matrix?",
     "o": [
      [
       "Because its value was the greatest distance in the table",
       "The value of the distance has nothing to do with it. In the lecture example D to B is 5, one of the smallest distances."
      ],
      [
       "To stop the route from returning to B before all cities are visited",
       "Correct. B to D and then D to B would close a small circle of two cities, and each city is visited once only."
      ],
      [
       "Because a column that has no zero must be filled with ∞",
       "A column without zeros is treated by subtracting its minimum (column minimization), not by writing ∞."
      ],
      [
       "Because the penalty of D to B is always 0",
       "The penalty is not always 0: in the lecture example D-B has penalty 4, the same as B-D."
      ]
     ],
     "a": 1
    },
    {
     "q": "Huffman coding with a priority queue on n different symbols takes O(n log n) time. Where does the log n come from?",
     "o": [
      [
       "The number of merges until one tree is left",
       "There are n - 1 merges, since each iteration leaves one less sub tree. This gives the factor n."
      ],
      [
       "The number of characters in the whole file",
       "The length of the file does not matter for building the tree. Only the number of different symbols does."
      ],
      [
       "The cost of each priority queue operation",
       "Correct. Taking the smallest or inserting a tree costs O(log n), and this is repeated about n times."
      ],
      [
       "The number of bits in the longest code",
       "The longest code can have up to n - 1 bits, so it is not the source of log n."
      ]
     ],
     "a": 2
    },
    {
     "q": "In a Huffman tree, the most frequent symbol is placed far from the root so that it gets a longer code.",
     "o": [
      [
       "True",
       "The opposite is true. A symbol far from the root has a long path, and this is right only for the rare symbols."
      ],
      [
       "False",
       "Correct. The more frequent symbols are closer to the root so that they have a smaller code. The rare ones go deep."
      ]
     ],
     "a": 1
    },
    {
     "q": "What defines a greedy algorithm?",
     "o": [
      [
       "An algorithm that tries every possible solution to find the best one.",
       "Trying every possible solution is brute force. Greedy looks at one choice only in each step."
      ],
      [
       "An algorithm that makes the locally optimal choice at each step.",
       "Correct. The slide says: make a locally optimal choice in hope of getting a globally optimal solution (L7, Greedy Algorithms)."
      ],
      [
       "An algorithm that reconsiders previous decisions based on future choices",
       "Greedy never goes back: once it takes a choice, the choice stays."
      ],
      [
       "An algorithm that uses backtracking to ensure all possibilities are covered.",
       "Covering all possibilities by going back is backtracking, and greedy skips most possibilities."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "A greedy algorithm can be used to solve all the dynamic programming problems.",
     "o": [
      [
       "True",
       "Greedy solves only some problems exactly (MST, shortest path, Huffman). For most others it gives a fast approximation, while dynamic programming gives the optimum."
      ],
      [
       "False",
       "Correct. Greedy makes one local choice and does not always give the optimal solution. The slides list problems, such as knapsack and TSP, where it is only an approximation (L7, Greedy Algorithms and Applications)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Exam 2023/24, Exam 2023/24 CS205"
    },
    {
     "q": "The travelling salesman problem can be solved using ___________",
     "o": [
      [
       "A spanning tree",
       "Any spanning tree joins the cities, but its edges may be long. The minimum one is needed to keep the tour short."
      ],
      [
       "A minimum spanning trees",
       "Correct. The best of the four: walking around a minimum spanning tree gives an approximate tour for the salesman ‡. The slides list TSP as an approximation of the greedy strategy (L7) and solve it by the reduced matrix, which is not in the options."
      ],
      [
       "Bellman - Ford algorithm",
       "Bellman-Ford finds shortest paths from one source. The salesman needs a closed tour that visits every city once."
      ],
      [
       "DFS traversal",
       "DFS alone gives a visiting order that ignores the distances, so it does not look for a short tour."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    }
   ]
  },
  {
   "n": 8,
   "title": "Graph Algorithms: Dijkstra, Minimum Spanning Tree and BFS",
   "notes": [
    {
     "h": "Where this lecture comes from, and the graph words",
     "pts": [
      "The newest greedy deck announces single source shortest path and Prim's MST for \"the next chapter\", but that deck is not in the material we have. So this lecture is built from the <b>older slides</b> (Dijkstra, Greedy, Breadth first search), the doctors' <b>Sheet 4</b> and the final exams. Facts marked ‡ are standard facts added by us.",
      "A <b>graph</b> is a set of <b>nodes</b> (also called points or vertices, V) joined by <b>edges</b> (E) ‡. The Dijkstra slides say \"point\", the MST slides say \"node\": it is the same thing.",
      "<b>Undirected</b> graph: an edge has no arrow, you can walk it both ways. <b>Directed</b> graph: an edge has an arrow, you can walk it only in the direction of the arrow ‡. In the slides, Dijkstra and MST use undirected graphs and BFS uses a directed one. Sheet 4 question 2 is directed.",
      "<b>Weighted</b> graph: every edge has a number (length, cost). <b>Path</b>: a walk along edges from one node to another; its length is the sum of its edges. <b>Cycle</b>: a path that comes back to its start. <b>Tree</b>: a connected graph with no cycle; with n nodes it has exactly n - 1 edges ‡.",
      "Three questions, three algorithms: the <b>shortest path</b> from a start point (Dijkstra), the <b>cheapest way to connect all nodes</b> (MST: greedy method or Prim), and <b>visiting all nodes level by level</b> (BFS)."
     ]
    },
    {
     "h": "Adjacency matrix",
     "pts": [
      "An <b>adjacency matrix</b> stores a graph in a V x V table ‡. The row is the node you leave, the column is the node you reach. The cell holds the <b>weight</b> of the edge, or 0 (some books write ∞) if there is no edge. If the edges have no weights, write 1 for an edge and 0 for no edge.",
      "The table above is the graph of the May 2026 final (4 marks). Its edges: A-B 12, A-E 9, A-C 15, B-F 6, B-E 4, E-F 7, F-G 11, E-G 8, E-D 10, D-G 5, C-D 2.",
      "<b>Undirected</b> graph: the matrix is <b>symmetric</b>, because every edge is written twice (A-B in row A column B, and in row B column A). So 11 edges give 22 filled cells. <b>Directed</b> graph: every arrow is written once, in the row of its start.",
      "<b>Check before you leave the question:</b> the diagonal is all 0, the matrix is symmetric, and the number of filled cells is twice the number of edges."
     ],
     "table": [
      [
       "",
       "A",
       "B",
       "C",
       "D",
       "E",
       "F",
       "G"
      ],
      [
       "<b>A</b>",
       "0",
       "12",
       "15",
       "0",
       "9",
       "0",
       "0"
      ],
      [
       "<b>B</b>",
       "12",
       "0",
       "0",
       "0",
       "4",
       "6",
       "0"
      ],
      [
       "<b>C</b>",
       "15",
       "0",
       "0",
       "2",
       "0",
       "0",
       "0"
      ],
      [
       "<b>D</b>",
       "0",
       "0",
       "2",
       "0",
       "10",
       "0",
       "5"
      ],
      [
       "<b>E</b>",
       "9",
       "4",
       "0",
       "10",
       "0",
       "7",
       "8"
      ],
      [
       "<b>F</b>",
       "0",
       "6",
       "0",
       "0",
       "7",
       "0",
       "11"
      ],
      [
       "<b>G</b>",
       "0",
       "0",
       "0",
       "5",
       "8",
       "11",
       "0"
      ]
     ],
     "fig": [
      "al-8-matrix"
     ],
     "figAt": {
      "al-8-matrix": 2
     },
     "figH": {
      "al-8-matrix": "Tap an edge and see its cells in the matrix"
     }
    },
    {
     "h": "Dijkstra's Algorithm: the rules",
     "pts": [
      "<b>Aim</b> (slide): find the <b>shortest path between the start point and the end point</b>. The same work gives the shortest path from the start to <b>every</b> point, so it solves the <b>single-source shortest path</b> problem.",
      "The slide rules: every <b>point</b> has a <b>Weight</b>; every <b>edge</b> has a <b>Length</b>; <b>Cost = Weight + Distance</b> (the distance is the length of the edge you walk).",
      "The <b>starting point</b> has Weight = 0 and Distance = 0. <b>Every other point starts with Weight = ∞</b>.",
      "<b>Every point tries to reduce its weight.</b> If the new cost is smaller than the weight, the point takes the new cost and we write the point it came from. If it is bigger (or equal), nothing changes.",
      "It is a <b>greedy</b> algorithm: in every step it takes the point with the least weight now, and a chosen point is final. This works only when no edge has a negative length ‡."
     ],
     "formula": [
      "Cost = Weight(point) + Length(edge)",
      "start: Weight = 0",
      "other points: Weight = ∞",
      "if Cost < Weight(next):",
      "    Weight(next) = Cost",
      "    from(next) = point"
     ]
    },
    {
     "h": "Dijkstra: the steps and the running time",
     "pts": [
      "<b>The steps in words:</b> (1) give the start 0 and the others ∞; (2) choose the point with the <b>least weight</b> among the points not chosen yet; (3) for each neighbour not chosen yet, compute the cost and reduce its weight if you can; (4) repeat 2 and 3 until the end point is chosen (or all points); (5) go back from the end point through the \"from\" row to read the path.",
      "Choose the least weight among <b>all</b> the points not chosen, not only among the neighbours of the last point. This is the most common mistake.",
      "<b>Running time with an adjacency matrix and a simple array: O(V<sup>2</sup>)</b> ‡. There are V steps; each step scans the array to find the least weight (V) and scans one row of the matrix (V): V x 2V. It was an MCQ in the May 2026 final. With an adjacency list and a priority queue (heap) it is O((V + E) log V) ‡."
     ],
     "code": "Dijkstra(graph, start)\n  for each point v\n      weight[v] = ∞\n  weight[start] = 0\n  repeat V times\n      u = point not chosen yet\n          with the least weight\n      mark u as chosen\n      for each neighbour v of u\n        if v is not chosen\n          cost = weight[u] + length(u,v)\n          if cost < weight[v]\n              weight[v] = cost\n              from[v] = u"
    },
    {
     "h": "Dijkstra: the slide example from a to f",
     "pts": [
      "The graph (undirected): a-c 3, a-b 4, c-b 2, c-d 12, b-d 13, b-e 10, d-e 5, d-f 1, e-f 3. Start a, end f. The table above shows the weights after each chosen point; bold = the weight that has just changed.",
      "<b>a (0):</b> point c = 0 + 3 = 3 &lt; ∞, so c takes 3. Point b = 0 + 4 = 4 &lt; ∞, so b takes 4.",
      "<b>c (3) has the least weight:</b> point b: 3 + 2 = 5 &gt; 4, so it keeps 4. Point d = 3 + 12 = 15 &lt; ∞, so d takes 15.",
      "<b>b (4) is next:</b> point d: 4 + 13 = 17 &gt; 15, so it keeps 15. Point e = 4 + 10 = 14 &lt; ∞, so e takes 14.",
      "<b>e (14) is next, because 14 &lt; 15:</b> point d: 14 + 5 = 19 &gt; 15, so it keeps 15. Point f = 14 + 3 = 17 &lt; ∞, so f takes 17.",
      "<b>d (15) is next, because 15 &lt; 17:</b> point f = 15 + 1 = 16 &lt; 17, so f changes from 17 to <b>16</b>. Then f is chosen and we stop.",
      "<b>Shortest path: a → c → d → f, length 3 + 12 + 1 = 16.</b> The same graph with the same numbers came in the 2023/24 CS205 final."
     ],
     "table": [
      [
       "choose",
       "a",
       "b",
       "c",
       "d",
       "e",
       "f"
      ],
      [
       "start",
       "0",
       "∞",
       "∞",
       "∞",
       "∞",
       "∞"
      ],
      [
       "a (0)",
       "0",
       "<b>4</b>",
       "<b>3</b>",
       "∞",
       "∞",
       "∞"
      ],
      [
       "c (3)",
       "0",
       "4",
       "3",
       "<b>15</b>",
       "∞",
       "∞"
      ],
      [
       "b (4)",
       "0",
       "4",
       "3",
       "15",
       "<b>14</b>",
       "∞"
      ],
      [
       "e (14)",
       "0",
       "4",
       "3",
       "15",
       "14",
       "<b>17</b>"
      ],
      [
       "d (15)",
       "0",
       "4",
       "3",
       "15",
       "14",
       "<b>16</b>"
      ],
      [
       "f (16)",
       "0",
       "4",
       "3",
       "15",
       "14",
       "16"
      ]
     ],
     "fig": [
      "al-8-dij"
     ],
     "figAt": {
      "al-8-dij": 6
     },
     "figH": {
      "al-8-dij": "Dijkstra step by step, with its table of weights"
     }
    },
    {
     "h": "The table of the slides: where each point came from",
     "pts": [
      "The slides keep one small table: a column for each point, and under it the <b>previous point</b> (the point that gave it its weight). When a weight is reduced again, the slide <b>crosses out</b> the old letter and writes the new one below. Here f first came from e (17), then d replaced it (16).",
      "<b>Read the path backwards:</b> start at f. f came from d, d came from c, c came from a. So the path is a → c → d → f.",
      "The same table gives every other shortest path: to e it is a → b → e (14), to d it is a → c → d (15), to b it is a → b (4), to c it is a → c (3).",
      "<b>What to write in the exam (5 marks):</b> the weights beside the points (or the table of weights), this table of previous points, then the path and its length."
     ],
     "table": [
      [
       "a",
       "b",
       "c",
       "d",
       "e",
       "f"
      ],
      [
       "",
       "a",
       "a",
       "c",
       "b",
       "e ✗"
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "d"
      ]
     ],
     "fig": [
      "al-8-path"
     ],
     "figAt": {
      "al-8-path": 2
     },
     "figH": {
      "al-8-path": "Tap any point and read its path backwards"
     }
    },
    {
     "h": "Sheet 4, question 2: Dijkstra on a directed graph",
     "pts": [
      "The question: \"apply Dijkstra's algorithm to find shortest paths from node 0 to all nodes\". The figure has no node 0: its nodes are A to F, and <b>A is the start</b> (no arrow enters it) ‡. Arrows: A→B 1, A→F 7, B→C 15, B→E 9, E→C 5, E→D 10, F→D 4, D→C 3.",
      "<b>A (0):</b> B = 0 + 1 = 1, F = 0 + 7 = 7.<br><b>B (1):</b> C = 1 + 15 = 16, E = 1 + 9 = 10.<br><b>F (7):</b> D = 7 + 4 = 11.<br><b>E (10):</b> C = 10 + 5 = 15 &lt; 16, so C = 15. D: 10 + 10 = 20 &gt; 11, stays 11.<br><b>D (11):</b> C = 11 + 3 = 14 &lt; 15, so C = 14.<br><b>C (14):</b> end.",
      "C came from B, then E, then D: the first two are crossed out. Point F (7) is chosen before E (10), although we had just finished B: always the least of all.",
      "<b>Answers:</b> A→B = 1; A→F = 7; A→B→E = 10; A→F→D = 11; A→F→D→C = <b>14</b>."
     ],
     "table": [
      [
       "choose",
       "A",
       "B",
       "C",
       "D",
       "E",
       "F"
      ],
      [
       "A (0)",
       "0",
       "<b>1</b>",
       "∞",
       "∞",
       "∞",
       "<b>7</b>"
      ],
      [
       "B (1)",
       "0",
       "1",
       "<b>16</b>",
       "∞",
       "<b>10</b>",
       "7"
      ],
      [
       "F (7)",
       "0",
       "1",
       "16",
       "<b>11</b>",
       "10",
       "7"
      ],
      [
       "E (10)",
       "0",
       "1",
       "<b>15</b>",
       "11",
       "10",
       "7"
      ],
      [
       "D (11)",
       "0",
       "1",
       "<b>14</b>",
       "11",
       "10",
       "7"
      ],
      [
       "C (14)",
       "0",
       "1",
       "14",
       "11",
       "10",
       "7"
      ],
      [
       "from",
       "-",
       "A",
       "B ✗, E ✗, D",
       "F",
       "B",
       "A"
      ]
     ]
    },
    {
     "h": "Minimum Spanning Tree (MST): definition and the greedy method",
     "pts": [
      "<b>Definition</b> (slide): \"A Minimum Spanning Tree (MST) is a subgraph of an undirected graph such that the subgraph <b>spans (includes) all nodes</b>, is <b>connected</b>, is <b>acyclic</b>, and has <b>minimum total edge weight</b>.\"",
      "With n nodes the tree has exactly <b>n - 1 edges</b> ‡. So for 5 nodes stop at 4 edges, for 7 nodes stop at 6 edges.",
      "The slides call the total weight of the tree its <b>length</b>: \"draw a minimum spanning tree and find its length\". The answer needs both: the drawing and the sum.",
      "MST is on the slide list of problems where the greedy strategy gives an <b>optimal</b> solution (Lecture 7).",
      "<b>Method of the slides:</b> look at the whole graph and take the <b>shortest edge</b>. Then the next shortest, and so on. <b>Skip an edge that closes a cycle</b> (its two ends are already connected). Stop when all nodes are connected (n - 1 edges). Books call this method Kruskal's algorithm ‡.",
      "<b>Slide example 1:</b> nodes A, B, C, D, E. Edges: A-B 10, A-E 4, D-E 3, C-E 5, C-D 6, B-C 7. The table above is the full solution.",
      "C-D 6 is skipped: C and D are already connected through E (C-E-D). A-B 10 is skipped: A and B are already connected (A-E-C-B).",
      "<b>The tree:</b> D-E, A-E, C-E, B-C. <b>Length = 3 + 4 + 5 + 7 = 19.</b>"
     ],
     "table": [
      [
       "Edge",
       "Weight",
       "Decision"
      ],
      [
       "D-E",
       "3",
       "take"
      ],
      [
       "A-E",
       "4",
       "take"
      ],
      [
       "C-E",
       "5",
       "take"
      ],
      [
       "C-D",
       "6",
       "skip, cycle C-E-D"
      ],
      [
       "B-C",
       "7",
       "take (4 edges, stop)"
      ],
      [
       "A-B",
       "10",
       "skip, cycle"
      ]
     ],
     "code": "MST-Greedy(graph)\n  sort the edges, shortest first\n  T = empty\n  for each edge (u, v) in this order\n      if u and v are not connected in T\n          add (u, v) to T\n      if T has n - 1 edges\n          stop\n  return T",
     "fig": [
      "al-8-mst"
     ],
     "figAt": {
      "al-8-mst": 7
     },
     "figH": {
      "al-8-mst": "Shortest edge first, on the slides and the finals"
     }
    },
    {
     "h": "MST slide example 2: equal weights",
     "pts": [
      "Nodes A, B, C, D, E, F. Edges: C-D 3, B-C 4, D-E 5, A-C 7, D-F 7, E-F 8, B-F 9, A-E 11, A-B 12. Six nodes need 5 edges.",
      "Two edges have weight 7 (A-C and D-F). The slide takes A-C first, then D-F. The order between equal edges does not matter here: neither of them closes a cycle, so both are taken.",
      "<b>Length = 7 + 3 + 4 + 5 + 7 = 26.</b> In general, equal weights can give two different trees, but always with the same length ‡."
     ],
     "table": [
      [
       "Edge",
       "Weight",
       "Decision"
      ],
      [
       "C-D",
       "3",
       "take"
      ],
      [
       "B-C",
       "4",
       "take"
      ],
      [
       "D-E",
       "5",
       "take"
      ],
      [
       "A-C",
       "7",
       "take"
      ],
      [
       "D-F",
       "7",
       "take (5 edges, stop)"
      ],
      [
       "E-F",
       "8",
       "skip, cycle D-E-F"
      ],
      [
       "B-F",
       "9",
       "skip, cycle B-C-D-F"
      ],
      [
       "A-E",
       "11",
       "skip, cycle A-C-D-E"
      ],
      [
       "A-B",
       "12",
       "skip, cycle A-B-C"
      ]
     ],
     "fig": [
      "al-8-pick"
     ],
     "figAt": {
      "al-8-pick": 2
     },
     "figH": {
      "al-8-pick": "Your turn: tap the edges and build the tree"
     }
    },
    {
     "h": "Prim's algorithm: grow one tree from a start node",
     "pts": [
      "Prim's algorithm also finds an MST and is also greedy. It is asked by name in Sheet 4 and in the May 2026 final (\"Apply Prim's MST algorithm, start from A\", 6 marks).",
      "<b>Steps</b> ‡: (1) put the start node in the tree; (2) look at all edges that join a node <b>inside</b> the tree to a node <b>outside</b> it; (3) take the <b>cheapest</b> one and add its outside node to the tree; (4) repeat until all nodes are inside.",
      "<b>Difference:</b> the shortest-edge-first method picks from the whole graph, so its pieces can be separate for a while. Prim always has <b>one connected tree</b>. A cycle cannot appear, because the new node is always outside.",
      "<b>Prim on slide example 1 from A</b> (table above): 4 + 3 + 5 + 7 = 19, the same length as before. Only the order of the edges changes.",
      "Do not mix it with Dijkstra: Prim compares the <b>edge only</b>, Dijkstra compares <b>weight of the point + edge</b>. With an adjacency matrix both take O(V<sup>2</sup>) ‡."
     ],
     "table": [
      [
       "Tree",
       "Candidate edges",
       "Take"
      ],
      [
       "A",
       "A-E 4, A-B 10",
       "A-E 4"
      ],
      [
       "A E",
       "E-D 3, E-C 5, A-B 10",
       "E-D 3"
      ],
      [
       "A E D",
       "E-C 5, D-C 6, A-B 10",
       "E-C 5"
      ],
      [
       "A E D C",
       "C-B 7, A-B 10",
       "C-B 7"
      ]
     ],
     "code": "Prim(graph, start)\n  Tree = { start }\n  while a node is outside Tree\n      find the cheapest edge (u, v)\n        with u inside, v outside\n      take the edge (u, v)\n      add v to Tree",
     "fig": [
      "al-8-prim"
     ],
     "figAt": {
      "al-8-prim": 3
     },
     "figH": {
      "al-8-prim": "Prim: one tree that grows, with its candidates"
     }
    },
    {
     "h": "Sheet 4, question 3: Prim's algorithm on 7 nodes",
     "pts": [
      "The nodes of the sheet figure have no names. We use the names of the May 2026 final, which draws the same graph: A top left, B top middle, F right, E centre, C bottom left, D bottom middle, G bottom right. Edges: A-B 12, A-E 9, A-C 15, B-F 6, B-E 4, E-F 7, F-G 11, E-G 8, E-D 10, <b>D-G 3</b>, C-D 2.",
      "<b>Start from A:</b> the table above shows the candidates of each step. After B enters, A-B 12 is no longer a candidate, because both ends are inside.",
      "<b>MST:</b> A-E, E-B, B-F, E-G, G-D, D-C. <b>Length = 9 + 4 + 6 + 8 + 3 + 2 = 32.</b>",
      "<b>The May 2026 final</b> has D-G 5 instead of 3. The same edges are taken in the same order, and the length is 9 + 4 + 6 + 8 + 5 + 2 = <b>34</b>.",
      "<b>Check:</b> shortest-edge-first on the sheet graph takes C-D 2, D-G 3, B-E 4, B-F 6, skips E-F 7, takes E-G 8 and A-E 9: 32 again."
     ],
     "table": [
      [
       "Tree",
       "Candidate edges",
       "Take"
      ],
      [
       "A",
       "A-E 9, A-B 12, A-C 15",
       "A-E 9"
      ],
      [
       "A E",
       "E-B 4, E-F 7, E-G 8, E-D 10, A-B 12, A-C 15",
       "E-B 4"
      ],
      [
       "A E B",
       "B-F 6, E-F 7, E-G 8, E-D 10, A-C 15",
       "B-F 6"
      ],
      [
       "A E B F",
       "E-G 8, E-D 10, F-G 11, A-C 15",
       "E-G 8"
      ],
      [
       "A E B F G",
       "G-D 3, E-D 10, A-C 15",
       "G-D 3"
      ],
      [
       "A E B F G D",
       "D-C 2, A-C 15",
       "D-C 2"
      ]
     ]
    },
    {
     "h": "Breadth first search (BFS)",
     "pts": [
      "BFS visits the nodes <b>level by level</b> ‡: first the start, then its neighbours, then the neighbours of those. It uses a <b>QUEUE \"FIFO\"</b>: first in, first out.",
      "<b>Steps:</b> (1) put the start in the queue; (2) take the front node out and visit it; (3) add its neighbours that were <b>never added before</b>, in alphabetical order; (4) repeat until the queue is empty. In a directed graph follow the arrows only.",
      "<b>Slide example.</b> Arrows: A→B, A→C, C→B, C→E, C→F, D→B, D→E, D→G, E→G, F→D, F→H, G→H. The first column of the table is exactly the queue list of the slide; each row shows the queue before the front node is taken.",
      "<b>Visiting order: A B C E F G D H.</b> Watch the arrows: B has no outgoing arrow, so it adds nothing. When C is visited, B is old. When G is visited, H is already in the queue, so it is not added twice.",
      "With an adjacency list BFS takes O(V + E): every node and every edge is handled once ‡."
     ],
     "table": [
      [
       "Queue",
       "Visit",
       "Add"
      ],
      [
       "A",
       "A",
       "B, C"
      ],
      [
       "B C",
       "B",
       "nothing"
      ],
      [
       "C",
       "C",
       "E, F"
      ],
      [
       "E F",
       "E",
       "G"
      ],
      [
       "F G",
       "F",
       "D, H"
      ],
      [
       "G D H",
       "G",
       "nothing (H is old)"
      ],
      [
       "D H",
       "D",
       "nothing"
      ],
      [
       "H",
       "H",
       "nothing"
      ]
     ],
     "code": "BFS(graph, start)\n  put start in the queue, mark it\n  while the queue is not empty\n      u = take the front node\n      visit u\n      for each neighbour v of u\n          if v is not marked\n              mark v\n              put v at the back",
     "fig": [
      "al-8-bfs"
     ],
     "figAt": {
      "al-8-bfs": 3
     },
     "figH": {
      "al-8-bfs": "BFS step by step, with its queue"
     }
    },
    {
     "h": "The BFS tree, and a word on DFS",
     "pts": [
      "The result of BFS is a <b>tree</b>: each node hangs under the node that added it to the queue. For the slide graph: B and C under A; E and F under C; G under E; D and H under F.<pre>        A\n      /   \\\n     B     C\n         /   \\\n        E     F\n        |    / \\\n        G   D   H</pre>",
      "G is under E, not under D, although D→G is an arrow: E was visited first. H is under F, not under G, for the same reason. This is why the BFS tree has no cycle.",
      "In a graph without weights, the level of a node in the BFS tree is the smallest number of edges from the start ‡. For example H is on level 3: A → C → F → H.",
      "One slide also has the empty headings \"DFS, Visiting Order, Queue\" on the same graph and never fills them. <b>Depth first search</b> goes as deep as it can, then comes back; it uses a <b>stack</b> (or recursion), not a queue ‡. On this graph in alphabetical order it gives A B C E G H F D ‡. No final in our folder asks for it."
     ],
     "fig": [
      "al-8-tree"
     ],
     "figAt": {
      "al-8-tree": 3
     },
     "figH": {
      "al-8-tree": "The BFS tree, level by level, and the DFS tree"
     }
    },
    {
     "h": "Which algorithm for which question",
     "pts": [
      "Use the table above to choose: \"shortest path\" means Dijkstra, \"connect all nodes with minimum total\" means MST, \"visiting order\" or \"queue\" means BFS.",
      "<b>The MST is not a set of shortest paths.</b> In slide example 1 the tree path from A to B is A-E-C-B = 4 + 5 + 7 = 16, but the edge A-B alone is 10.",
      "Both Dijkstra and the MST methods are <b>greedy</b>. Prim's and the shortest-edge method may take the edges in a different order, but the length is the same."
     ],
     "table": [
      [
       "",
       "Dijkstra",
       "MST (greedy, Prim)",
       "BFS"
      ],
      [
       "Finds",
       "shortest path from a start",
       "cheapest tree joining all nodes",
       "visiting order by levels"
      ],
      [
       "Each step takes",
       "least weight point",
       "shortest edge without a cycle",
       "front of the queue"
      ],
      [
       "Compares",
       "weight + length",
       "edge weight only",
       "nothing, weights not used"
      ],
      [
       "Answer has",
       "path and its length",
       "tree and its length",
       "order, queue and tree"
      ],
      [
       "Exam marks",
       "5",
       "5 to 10",
       "10"
      ]
     ],
     "fig": [
      "al-8-trap"
     ],
     "figAt": {
      "al-8-trap": 1
     },
     "figH": {
      "al-8-trap": "Is the tree path the shortest path? Tap two points"
     }
    }
   ],
   "cards": [
    [
     "What does Dijkstra's algorithm find?",
     "The shortest path from one start point to the end point (and to every other point): the single-source shortest path problem."
    ],
    [
     "Dijkstra: the cost formula of the slides",
     "Cost = Weight + Distance (weight of the point you stand on + length of the edge you walk)"
    ],
    [
     "Dijkstra: the starting weights",
     "Starting point: weight 0 and distance 0. Every other point: weight ∞."
    ],
    [
     "Dijkstra: which point is chosen next?",
     "The point with the least weight among all the points not chosen yet."
    ],
    [
     "Dijkstra: when does a point change its weight?",
     "Only when the new cost is smaller than its weight. Then we also change the point it came from."
    ],
    [
     "Dijkstra: how do you read the path?",
     "Go backwards from the end point through the row of previous points until the start, then reverse the order."
    ],
    [
     "Dijkstra: worst-case time with an adjacency matrix and an array",
     "O(V^2): V steps, each one scans the array (V) and one row of the matrix (V) ‡"
    ],
    [
     "Adjacency matrix",
     "A V x V table: the cell in row i, column j is the weight of the edge from i to j, and 0 (or ∞) if there is no edge ‡"
    ],
    [
     "Adjacency matrix of an undirected graph",
     "It is symmetric: each edge is written twice, so E edges fill 2E cells ‡"
    ],
    [
     "Minimum Spanning Tree (definition)",
     "A subgraph of an undirected graph that spans (includes) all nodes, is connected, is acyclic, and has minimum total edge weight."
    ],
    [
     "How many edges has a spanning tree of n nodes?",
     "n - 1 edges ‡"
    ],
    [
     "MST by the greedy algorithm of the slides",
     "Take the shortest edge first, then the next shortest. Skip an edge that closes a cycle. Stop at n - 1 edges. (Books: Kruskal ‡)"
    ],
    [
     "Prim's algorithm",
     "Start from one node. Each time take the cheapest edge that joins a node inside the tree to a node outside it, until all nodes are inside ‡"
    ],
    [
     "Prim against the shortest-edge method",
     "Prim keeps one connected tree. The shortest-edge method picks from the whole graph, so there may be separate pieces for a while. Both give the same length."
    ],
    [
     "Prim against Dijkstra",
     "Prim compares the edge weight only. Dijkstra compares the weight of the point + the length of the edge."
    ],
    [
     "Breadth first search (BFS)",
     "Visits the nodes level by level from a start node using a queue (FIFO) ‡"
    ],
    [
     "BFS on the slide graph: visiting order and queue",
     "Order: A B C E F G D H. Queue rows: A | BC | C | EF | FG | GDH | DH | H"
    ],
    [
     "What is the result of a BFS traversal?",
     "A tree: each node hangs under the node that added it to the queue."
    ]
   ],
   "qa": [
    [
     "For the following graph, apply Dijkstra's algorithm to find shortest paths from node 0 to all nodes. (Arrows: A→B 1, A→F 7, B→C 15, B→E 9, E→C 5, E→D 10, F→D 4, D→C 3. The start is A.)",
     "Start: A = 0, the others ∞. A (0): B = 1, F = 7. B (1): C = 16, E = 10. F (7): D = 11. E (10): C = 15, D stays 11 because 20 > 11. D (11): C = 14. C (14): end. Previous points: B from A, F from A, E from B, D from F, C from D. Shortest paths: B = 1 (A→B), F = 7 (A→F), E = 10 (A→B→E), D = 11 (A→F→D), C = 14 (A→F→D→C). The sheet says node 0, but the figure has letters: A is the node with no arrow entering it.",
     "Sheet 4"
    ],
    [
     "Apply Prim's MST algorithm on the following graph. (Edges: A-B 12, A-E 9, A-C 15, B-F 6, B-E 4, E-F 7, F-G 11, E-G 8, E-D 10, D-G 3, C-D 2.)",
     "Start from A. Take A-E 9, then E-B 4, then B-F 6, then E-G 8, then G-D 3, then D-C 2. Each time it is the cheapest edge between a node inside the tree and a node outside it. 7 nodes need 6 edges, so we stop. Length = 9 + 4 + 6 + 8 + 3 + 2 = 32. Not used: E-F 7, E-D 10, F-G 11, A-B 12, A-C 15 (each would close a cycle).",
     "Sheet 4"
    ],
    [
     "Write Dijkstra's algorithm in steps.",
     "1. Give the start point weight 0 and every other point weight ∞. 2. Choose the point with the least weight among the points not chosen yet. 3. For each neighbour not chosen yet: cost = weight of the point + length of the edge. If the cost is less than the weight of the neighbour, replace the weight and write the point it came from. 4. Repeat steps 2 and 3 until the end point is chosen. 5. Go back from the end point through the previous points to read the shortest path."
    ],
    [
     "Define the minimum spanning tree and explain how the greedy algorithm finds it.",
     "A minimum spanning tree is a subgraph of an undirected graph that includes all nodes, is connected, is acyclic, and has minimum total edge weight. Greedy algorithm: sort the edges from the shortest to the longest; take the shortest edge; keep taking the next shortest edge, but skip any edge that closes a cycle; stop when all n nodes are connected, which needs n - 1 edges. The length of the tree is the sum of its edges."
    ],
    [
     "Compare Prim's algorithm with the shortest-edge-first method on: A-B 3, A-C 8, B-C 5, B-D 6, C-D 2, C-E 9, D-E 4, D-F 7, E-F 1.",
     "Shortest edge first: E-F 1, C-D 2, A-B 3, D-E 4, B-C 5, stop at 5 edges for 6 nodes. Prim from A: A-B 3, B-C 5, C-D 2, D-E 4, E-F 1. Both give the same tree with length 15. The difference is the order: the first method takes E-F first although it is far from A, while Prim keeps one connected tree."
    ],
    [
     "Apply breadth first search from A on: A→B, A→C, C→B, C→E, C→F, D→B, D→E, D→G, E→G, F→D, F→H, G→H. Show the queue and the tree.",
     "Queue rows: A; B C; C; E F; F G; G D H; D H; H. Visiting order: A B C E F G D H. Tree: A has the children B and C; C has E and F; E has G; F has D and H. A node is added only once, so B is not added again from C and H is not added again from G.",
     "Lecture example"
    ],
    [
     "Why is the worst case of Dijkstra O(V^2) with an adjacency matrix and a simple array?",
     "The loop runs V times, once for each chosen point. In each step we scan the array of V weights to find the least one, and we scan one row of the matrix (V cells) to look at the neighbours. So the work is V x (V + V) = 2V^2, which is O(V^2). ‡"
    ]
   ],
   "quiz": [
    {
     "q": "Sheet 4 graph (directed): A→B 1, A→F 7, B→C 15, B→E 9, E→C 5, E→D 10, F→D 4, D→C 3.<br>Apply Dijkstra from A. What is the length of the shortest path from A to C?",
     "o": [
      [
       "15",
       "This is A→B→E→C = 1 + 9 + 5. D later reduces it, because 11 + 3 = 14."
      ],
      [
       "16",
       "This is A→B→C = 1 + 15, the first weight that C takes. It is reduced two more times."
      ],
      [
       "14",
       "Correct. A→F→D→C = 7 + 4 + 3 = 14, less than 15 through E and 16 through B."
      ],
      [
       "23",
       "This is A→B→E→D→C = 1 + 9 + 10 + 3. D is reached more cheaply through F (11, not 20)."
      ]
     ],
     "a": 2,
     "src": "Sheet 4"
    },
    {
     "q": "Sheet 4 graph (undirected): A-B 12, A-E 9, A-C 15, B-F 6, B-E 4, E-F 7, F-G 11, E-G 8, E-D 10, D-G 3, C-D 2.<br>Apply Prim's MST algorithm. What is the total weight of the tree?",
     "o": [
      [
       "30",
       "This is 2 + 3 + 4 + 6 + 7 + 8, the six smallest edges. E-F 7 closes the cycle B-E-F and A is never connected."
      ],
      [
       "32",
       "Correct. 9 + 4 + 6 + 8 + 3 + 2 = 32 with the edges A-E, E-B, B-F, E-G, G-D, D-C."
      ],
      [
       "34",
       "This is the May 2026 final, where D-G is 5. In the sheet D-G is 3."
      ],
      [
       "35",
       "This connects A by A-B 12 instead of A-E 9, which is 3 more than needed."
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "Slide graph (undirected): a-c 3, a-b 4, c-b 2, c-d 12, b-d 13, b-e 10, d-e 5, d-f 1, e-f 3.<br>What is the length of the shortest path from a to f?",
     "o": [
      [
       "16",
       "Correct. a→c→d→f = 3 + 12 + 1 = 16. The weight of f was 17 from e, then d reduced it."
      ],
      [
       "17",
       "This is a→b→e→f = 4 + 10 + 3, the first weight of f. The algorithm does not stop before f is chosen."
      ],
      [
       "18",
       "This is a→b→d→f = 4 + 13 + 1. Point d is cheaper through c (15, not 17)."
      ],
      [
       "15",
       "This is the weight of d. One more edge, d-f of length 1, is still needed."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Edges: A-B 10, A-E 4, D-E 3, C-E 5, C-D 6, B-C 7. What is the length of the minimum spanning tree?",
     "o": [
      [
       "18",
       "This takes 3 + 4 + 5 + 6. The edge C-D 6 closes the cycle C-D-E, and B stays outside."
      ],
      [
       "22",
       "This connects B with A-B 10 instead of the shorter B-C 7."
      ],
      [
       "35",
       "This is the sum of all six edges. A tree of 5 nodes has only 4 edges."
      ],
      [
       "19",
       "Correct. 3 + 4 + 5 + 7 = 19, and C-D 6 and A-B 10 are skipped."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "BFS from A on: A→B, A→C, C→B, C→E, C→F, D→B, D→E, D→G, E→G, F→D, F→H, G→H. What is the visiting order (alphabetical order between neighbours)?",
     "o": [
      [
       "A B C E G H F D",
       "This is depth first search: it goes from E down to G and H before it visits F."
      ],
      [
       "A B C D E F G H",
       "This is only the alphabet. D enters the queue after G, because only F leads to D."
      ],
      [
       "A B C E F G D H",
       "Correct. The queue rows are A, BC, C, EF, FG, GDH, DH, H, and the front node is visited each time."
      ],
      [
       "A C B F E H D G",
       "This takes the neighbours in reverse order, C before B and F before E. The slides go in alphabetical order."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "At the start of Dijkstra's algorithm, what weights do the points have?",
     "o": [
      [
       "All points have weight 0",
       "Only the start has 0. If all had 0, no cost could be smaller and nothing would ever change."
      ],
      [
       "The start point has 0 and the others have ∞",
       "Correct. The slide gives the starting point weight 0 and every other point weight ∞."
      ],
      [
       "The start point has ∞ and the others have 0",
       "It is reversed. We are already at the start, so reaching it costs 0."
      ],
      [
       "Each point has the length of its shortest edge",
       "Lengths belong to edges. A point gets a weight only as the cost of a path from the start."
      ]
     ],
     "a": 1
    },
    {
     "q": "Undirected graph: A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2.<br>Dijkstra starts from A. What is the shortest distance from A to E?",
     "o": [
      [
       "12",
       "This is A-C-E = 2 + 10, the first weight of E. D later gives 8 + 2 = 10."
      ],
      [
       "11",
       "This is A-B-D-E = 4 + 5 + 2. B is cheaper through C: 2 + 1 = 3, not 4."
      ],
      [
       "8",
       "This is the weight of D. The last edge D-E 2 is missing."
      ],
      [
       "10",
       "Correct. A-C-B-D-E = 2 + 1 + 5 + 2 = 10."
      ]
     ],
     "a": 3
    },
    {
     "q": "Undirected graph: A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2.<br>Dijkstra starts from A. In which order are the points chosen?",
     "o": [
      [
       "A, C, B, D, E",
       "Correct. The weights when chosen are 0, 2, 3, 8, 10: always the least one left."
      ],
      [
       "A, B, C, D, E",
       "After A the weights are B = 4 and C = 2, so C is chosen before B."
      ],
      [
       "A, C, D, B, E",
       "After C the weights are B = 3 and D = 10, so B is chosen before D."
      ],
      [
       "A, C, B, E, D",
       "After B the weights are D = 8 and E = 12, so D is chosen before E."
      ]
     ],
     "a": 0
    },
    {
     "q": "A point has weight 9. From the point just chosen (weight 6) an edge of length 4 reaches it. What does Dijkstra do?",
     "o": [
      [
       "Changes the weight to 10",
       "The new cost 6 + 4 = 10 is bigger than 9. A weight can only go down."
      ],
      [
       "Keeps the weight 9",
       "Correct. The cost is 6 + 4 = 10 &gt; 9, so the point keeps its weight and its previous point."
      ],
      [
       "Changes the weight to 4",
       "4 is the length of the edge only. The cost must include the weight of the chosen point."
      ],
      [
       "Changes the weight to 19",
       "This adds the old weight too. The cost is the weight of the chosen point plus the edge: 6 + 4."
      ]
     ],
     "a": 1
    },
    {
     "q": "After Dijkstra from X, the row of previous points is: Y from X, V from X, Z from Y, W from Z. What is the shortest path from X to W?",
     "o": [
      [
       "X → Y → V → Z → W",
       "V is in the graph but W does not come through it. Follow only the previous points of W."
      ],
      [
       "X → V → Z → W",
       "Z came from Y, not from V, so V is not on this path."
      ],
      [
       "X → W",
       "W came from Z, so its path has more than one edge."
      ],
      [
       "X → Y → Z → W",
       "Correct. Backwards: W from Z, Z from Y, Y from X. Then reverse the order."
      ]
     ],
     "a": 3
    },
    {
     "q": "A connected graph has 8 nodes and 15 edges. How many edges does its minimum spanning tree have?",
     "o": [
      [
       "7",
       "Correct. A spanning tree of n nodes has n - 1 edges: 8 - 1 = 7. ‡"
      ],
      [
       "8",
       "With 8 edges on 8 nodes there is at least one cycle, so it is not a tree."
      ],
      [
       "14",
       "This is 15 - 1. The number depends on the nodes, not on the edges of the graph."
      ],
      [
       "15",
       "This keeps every edge. The MST removes the edges that close cycles."
      ]
     ],
     "a": 0
    },
    {
     "q": "Undirected graph: A-B 3, A-C 8, B-C 5, B-D 6, C-D 2, C-E 9, D-E 4, D-F 7, E-F 1.<br>What is the length of the minimum spanning tree?",
     "o": [
      [
       "10",
       "This is 1 + 2 + 3 + 4 only. Four edges leave the graph in two pieces: 6 nodes need 5 edges."
      ],
      [
       "16",
       "This takes B-D 6 to join A and B to the rest instead of the shorter B-C 5."
      ],
      [
       "15",
       "Correct. 1 + 2 + 3 + 4 + 5 = 15, and five edges connect the six nodes."
      ],
      [
       "21",
       "This adds B-D 6 as a sixth edge, which closes the cycle B-C-D."
      ]
     ],
     "a": 2
    },
    {
     "q": "Undirected graph: A-B 3, A-C 8, B-C 5, B-D 6, C-D 2, C-E 9, D-E 4, D-F 7, E-F 1.<br>Prim's algorithm starts from A. It takes A-B 3 and then B-C 5. Which edge is third?",
     "o": [
      [
       "E-F 1",
       "It is the shortest edge of the graph, but both E and F are outside the tree, so Prim cannot take it yet."
      ],
      [
       "C-D 2",
       "Correct. The candidates are C-D 2, B-D 6 and C-E 9, and the cheapest is C-D."
      ],
      [
       "B-D 6",
       "It reaches the same node D, but C-D 2 reaches it more cheaply."
      ],
      [
       "A-C 8",
       "Both A and C are already inside the tree, so this edge would close a cycle."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which data structure does breadth first search use to keep the nodes that wait for their turn?",
     "o": [
      [
       "Stack",
       "A stack is last in, first out. It gives depth first search, not breadth first."
      ],
      [
       "Heap (priority queue)",
       "A heap gives the smallest value first. It helps Dijkstra or Prim, and BFS has no weights to compare."
      ],
      [
       "Sorted array",
       "BFS never sorts the nodes. They wait in the order in which they were added."
      ],
      [
       "Queue (FIFO)",
       "Correct. The slides write QUEUE \"FIFO\": the first node added is the first one visited."
      ]
     ],
     "a": 3
    },
    {
     "q": "Directed graph: A→B, A→D, B→C, B→E, D→E, C→F, E→F, E→G, G→F.<br>BFS starts from A (alphabetical order between neighbours). What is the visiting order?",
     "o": [
      [
       "A B D C E F G",
       "Correct. Queue rows: A, BD, DCE, CE, EF, FG, G."
      ],
      [
       "A B C F E G D",
       "This is depth first search: it follows B, C, F to the end before it visits D."
      ],
      [
       "A B C D E F G",
       "D is a neighbour of A, so it enters the queue before C, which is added by B."
      ],
      [
       "A B D E C F G",
       "B adds C before E (alphabetical), so C is visited before E."
      ]
     ],
     "a": 0
    },
    {
     "q": "A minimum spanning tree may contain a cycle if the cycle has small weights.",
     "o": [
      [
       "True",
       "The definition says acyclic. If there is a cycle, removing one of its edges keeps the graph connected and makes the total smaller."
      ],
      [
       "False",
       "Correct. By definition it is acyclic: an edge that closes a cycle is always skipped, even if it is short."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the worst-case time complexity of Dijkstra's Algorithm when implemented with a simple adjacency matrix and an array?",
     "o": [
      [
       "O(V + E)",
       "This is the cost of BFS with an adjacency list, which has no search for the least weight."
      ],
      [
       "O(E log V)",
       "This needs an adjacency list with a priority queue (heap), not a matrix with a simple array."
      ],
      [
       "O(V^2)",
       "Correct. Each of the V steps scans the array to find the point with the least weight, V work, and scans one row of the matrix, V work. V x 2V gives O(V^2) ‡ (L8, Dijkstra steps)."
      ],
      [
       "O(V^3)",
       "There is no third nested loop. V^3 is the order of the matrix multiplication example, or of repeating Dijkstra from every point."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "The Breadth First Search traversal of a graph will result into",
     "o": [
      [
       "Linked List",
       "A linked list has one next node only. In BFS a node such as A can have more than one child."
      ],
      [
       "Tree",
       "Correct. Every node is reached once, from one parent, so the edges used by BFS form a tree. The slides draw it with A at the top (L8, Breadth first search)."
      ],
      [
       "Graph with back edges",
       "Back edges close cycles. BFS skips a node that was already visited, so no cycle appears."
      ],
      [
       "Arrays",
       "An array or a queue may store the nodes during the work, but the result of the traversal is a tree."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "Which algorithm finds the solution for the single-source shortest path problem for a tree?",
     "o": [
      [
       "Prim's",
       "Prim's builds a minimum spanning tree from a start node. It minimizes the total weight, not the path to each node."
      ],
      [
       "Dijkstra's",
       "Correct. Dijkstra's algorithm finds the shortest path from one start point to the other points (L8, Dijkstra; L7 lists single-source shortest paths). It works on a tree too, since a tree is a graph."
      ],
      [
       "Kruskal's",
       "Kruskal's also builds a minimum spanning tree, by taking the shortest edges first."
      ],
      [
       "Huffman code",
       "Huffman code gives short binary codes to frequent letters. It has nothing to do with paths."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24, Exam 2023/24 CS205"
    },
    {
     "q": "Dijkstra's Algorithm is the prime example for ___________",
     "o": [
      [
       "Greedy algorithm",
       "Correct. In every step Dijkstra takes the point with the least weight now and never changes that choice. Single-source shortest paths is on the slide list of greedy applications (L7, Applications of the Greedy Strategy)."
      ],
      [
       "Branch and bound",
       "Branch and bound explores a tree of partial solutions and cuts branches by a bound. Dijkstra has no branches."
      ],
      [
       "Back tracking",
       "Backtracking goes back to change a choice. A point chosen by Dijkstra is final."
      ],
      [
       "Dynamic programming",
       "Dynamic programming fills a table for all subproblems. Here one locally best point is chosen in each step."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "Dijkstra's Algorithm is used to solve Single source shortest path problems.",
     "o": [
      [
       "True",
       "Correct. It finds the shortest path from one starting point to the other points (L8, Dijkstra’s Algorithm; L7 names single-source shortest path)."
      ],
      [
       "False",
       "The algorithm has exactly one starting point with weight 0, and all the others start with ∞. That is the single source."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    }
   ]
  },
  {
   "n": 9,
   "title": "Exam Topics Without Slides: Dynamic Programming, Rabin-Karp and NP",
   "notes": [
    {
     "h": "Read this first: these topics are not in our slides",
     "pts": [
      "<b>These topics come from the May 2026 final. They are not in the slides we have.</b> That paper asked about dynamic programming (1 mark), NP (1 mark), Rabin-Karp (5 marks) and 3-CNF SAT with clique (5 marks). The slides in our folder only define dynamic programming in a few lines.",
      "So this lecture teaches only what that paper needs, from zero, with standard textbook facts. Every such fact is marked <b>‡</b>, which means: true, but not from the doctors' slides.",
      "If your doctors give slides on these topics, <b>follow their wording and their steps</b>, for example their value of int( ) in the hash function."
     ]
    },
    {
     "h": "Dynamic programming (DP)",
     "pts": [
      "<b>Definition</b> (older slides): \"Dynamic Programming (DP) solves problems by <b>combining the solutions of sub problems</b>. Moreover, a Dynamic Programming algorithm <b>solves each sub-problem just once and then saves its answer in a table</b>, thereby avoiding the work of re-computing the answer every time.\"",
      "<b>From the newest greedy slides:</b> DP is similar to divide and conquer (divide into smaller problems), but the subproblems are typically <b>overlapping</b>. Divide and conquer typically generates <b>independent</b> subproblems. DP is more suited for <b>optimization problems</b> and achieves optimal solutions for them.",
      "<b>Property 1, overlapping subproblems</b> ‡: the same small problem is needed many times. So it is worth saving its answer.",
      "<b>Property 2, optimal substructure</b> ‡: the best solution of the big problem is built from the best solutions of its smaller problems.",
      "A DP problem needs <b>both</b> properties (May 2026 MCQ). \"Greedy approach\" is not one of them."
     ],
     "table": [
      [
       "",
       "Divide and conquer",
       "Dynamic programming",
       "Greedy"
      ],
      [
       "Subproblems",
       "independent",
       "overlapping",
       "one left after each choice ‡"
      ],
      [
       "Main idea",
       "solve each part, combine",
       "solve each once, save in a table",
       "take the locally best choice"
      ],
      [
       "Optimal answer?",
       "usually not about optimization ‡",
       "yes",
       "not always"
      ],
      [
       "Example",
       "merge sort",
       "Fibonacci with a table ‡",
       "Huffman, MST"
      ]
     ]
    },
    {
     "h": "DP example: Fibonacci with a table",
     "pts": [
      "The Fibonacci numbers ‡: F(0) = 0, F(1) = 1, F(n) = F(n - 1) + F(n - 2). So F(5) = 5. It is only a number, not an optimization problem, so it shows the first property: overlapping subproblems ‡.",
      "<b>Plain recursion repeats work.</b> To get F(5) it computes F(3) twice, F(2) three times and F(1) five times. In total it makes <b>15 calls</b> for F(5), 25 for F(6) and 67 for F(8) ‡.",
      "<b>With a table</b> each number is computed once, from left to right: the table above is filled with only <b>4 additions</b> for F(5). For n it is n - 1 additions, so O(n), while plain recursion grows exponentially ‡.",
      "Two ways to save the answers ‡: <b>bottom-up</b> (fill the table from the smallest problem, as in the code) and <b>memoization</b> (keep the recursion, but look in the table before computing)."
     ],
     "table": [
      [
       "i",
       "0",
       "1",
       "2",
       "3",
       "4",
       "5"
      ],
      [
       "F(i)",
       "0",
       "1",
       "1",
       "2",
       "3",
       "5"
      ],
      [
       "how",
       "given",
       "given",
       "1 + 0",
       "1 + 1",
       "2 + 1",
       "3 + 2"
      ]
     ],
     "code": "// plain recursion: repeats work\nint fib(int n) {\n  if (n < 2) return n;\n  return fib(n - 1) + fib(n - 2);\n}\n\n// dynamic programming: a table\nint fibDP(int n) {\n  int[] t = new int[n + 2];\n  t[0] = 0;\n  t[1] = 1;\n  for (int i = 2; i <= n; i++)\n    t[i] = t[i - 1] + t[i - 2];\n  return t[n];\n}",
     "fig": [
      "al-9-fib"
     ],
     "figAt": {
      "al-9-fib": 1
     },
     "figH": {
      "al-9-fib": "The call tree of F(5): who is called again and again?"
     }
    },
    {
     "h": "The path example of the slides: DP against greedy",
     "pts": [
      "The older slides draw states 1 to 9 and 0, and look for a solution path that starts from 1. Arrows: 1→2, 1→5, 1→8, 2→3, 2→6, 5→3, 5→6, 8→6, 8→9, 3→4, 3→7, 6→4, 6→7, 6→0, 9→0. The optimal solutions are assumed to be {1,2,3,7}, {1,5,6,7}, {1,5,3,7} and {1,2,6,0}.",
      "<b>DP goes in every possible path and checks all, but does not repeat calculations</b> (\"otherwise, it is backtrack\"). Try 2: try 3 (try 4, try 7), try 6 ... Then try 5: try 3 is already <b>COMPUTED</b>, so the saved answer is used.",
      "<b>Greedy makes 1 local choice only per step:</b> \"I am sure it is 2\", then \"6\", then \"0\". Each step is a new subproblem. It gives {1,2,6,0}, which is <b>one</b> of the optimal solutions.",
      "The slide ends: \"Greedy is very efficient, but few problems can be greedy.\" So <b>greedy cannot solve every DP problem</b>, a True/False that came in three finals (answer: False)."
     ],
     "fig": [
      "al-9-path"
     ],
     "figAt": {
      "al-9-path": 2
     },
     "figH": {
      "al-9-path": "The slide's graph: DP tries all, greedy picks one"
     }
    },
    {
     "h": "String matching and the brute force way",
     "pts": [
      "<b>The problem</b> ‡: we have a long text T of n letters and a short pattern p of m letters. Find the place (the <b>shift</b>) where p appears in T.",
      "A <b>window</b> is a piece of the text with the same length as the pattern. There are <b>n - m + 1</b> windows ‡. For T = \"ababbac\" (7 letters) and p = \"bba\" (3 letters): 7 - 3 + 1 = 5 windows: aba, bab, abb, bba, bac.",
      "<b>Brute force</b> ‡: put the pattern on each window and compare letter by letter. The worst case is O((n - m + 1) x m), because every window may need m comparisons.",
      "<b>Shifts are counted from 0</b> ‡, like array indexes. Index 3 means the 4th letter. Write both in the exam, so that your meaning is clear."
     ]
    },
    {
     "h": "Rabin-Karp: compare numbers, not letters",
     "pts": [
      "<b>Idea</b> ‡: turn the pattern into one number, its <b>hash</b>. Turn every window into a number with the same function. Comparing two numbers is one step, so most windows are rejected at once.",
      "<b>If the hashes are different</b>, the strings are certainly different: move on. <b>If the hashes are equal</b>, the strings may be equal: <b>compare the letters</b> to be sure ‡.",
      "<b>The hash function of the exam</b> reads the string as a number in base 26, then keeps the last two digits (mod 100). For 3 letters the powers are 26<sup>2</sup> = 676, 26<sup>1</sup> = 26 and 26<sup>0</sup> = 1.",
      "<b>mod 100</b> is the remainder after dividing by 100, so it is the last two digits: 68893 mod 100 = 93. ‡",
      "<b>int(s)</b> is the number of the letter. The paper does not define it. We use the character code (ASCII): a = 97, b = 98, c = 99 ‡. With a = 1, b = 2, c = 3 the hashes change but the match is at the same place. <b>State your choice in the answer.</b>"
     ],
     "formula": [
      "H(s) = [ int(s0) x 26^(n-1)",
      "       + int(s1) x 26^(n-2)",
      "       + ...",
      "       + int(s[n-1]) x 26^0 ] mod 100",
      "here n = length of the pattern"
     ],
     "fig": [
      "al-9-hash"
     ],
     "figAt": {
      "al-9-hash": 4
     },
     "figH": {
      "al-9-hash": "The hash machine: three letters in, two digits out"
     }
    },
    {
     "h": "Rabin-Karp: the exam example, solved",
     "pts": [
      "<b>Question (May 2026, 5 marks):</b> look for p = \"bba\" in T = \"ababbac\" with the hash function above.",
      "<b>Step 1, hash of the pattern:</b> H(bba) = (98 x 676 + 98 x 26 + 97) mod 100 = (66248 + 2548 + 97) mod 100 = 68893 mod 100 = <b>93</b>. ‡",
      "<b>Step 2, first window:</b> H(aba) = 97 x 676 + 98 x 26 + 97 = 65572 + 2548 + 97 = 68217, so 17. It is not 93, so move one letter. The other windows are in the table above. ‡",
      "<b>Step 3, at shift 3 the hashes are equal</b> (93 = 93), so compare the letters: b = b, b = b, a = a. All equal: a real match. ‡",
      "<b>Answer:</b> the pattern is found at <b>index 3</b> (the 4th letter). There was no spurious hit. ‡",
      "<b>With a = 1, b = 2, c = 3:</b> H(bba) = 2 x 676 + 2 x 26 + 1 = 1405, so 5. The windows give 29, 80, 30, <b>5</b>, 81: the match is again at index 3. ‡"
     ],
     "table": [
      [
       "Shift",
       "Window",
       "Value ‡",
       "mod 100 ‡",
       "= 93?"
      ],
      [
       "0",
       "aba",
       "68217",
       "17",
       "no"
      ],
      [
       "1",
       "bab",
       "68868",
       "68",
       "no"
      ],
      [
       "2",
       "abb",
       "68218",
       "18",
       "no"
      ],
      [
       "3",
       "<b>bba</b>",
       "68893",
       "<b>93</b>",
       "yes, letters equal"
      ],
      [
       "4",
       "bac",
       "68869",
       "69",
       "no"
      ]
     ],
     "fig": [
      "al-9-karp"
     ],
     "figAt": {
      "al-9-karp": 4
     },
     "figH": {
      "al-9-karp": "Rabin-Karp on the exam text, window by window"
     }
    },
    {
     "h": "Rolling hash, spurious hit and running time",
     "pts": [
      "<b>Rolling hash</b> ‡: do not compute each window from zero. Take the old value, remove the first letter, multiply by 26, add the new letter. From aba to bab: (68217 - 97 x 676) x 26 + 98 = 2645 x 26 + 98 = <b>68868</b>, the value in the table.",
      "The same works with the small numbers ‡. 676 mod 100 = 76. Then (17 - 97 x 76) mod 100 = (17 - 7372) mod 100 = 45, and (45 x 26 + 98) mod 100 = 1268 mod 100 = <b>68</b>. If the subtraction is negative, add 100 until it is positive.",
      "<b>Spurious hit</b> ‡: the hashes are equal but the letters are different. Example with a = 1 and the same function on 2 letters: H(ea) = 5 x 26 + 1 = 131, so 31, and H(ae) = 1 x 26 + 5 = 31. Same hash, different strings. This is why we must compare the letters after a hit.",
      "<b>Running time</b> ‡: average <b>O(n + m)</b>, because each roll is a constant number of steps and, with a good hash function, spurious hits are rare. Worst case <b>O(n x m)</b>, when every window is a hit and all letters must be compared."
     ],
     "formula": [
      "new = (old - first x 26^(m-1)) x 26",
      "      + next letter      (mod 100)",
      "m = length of the pattern"
     ],
     "code": "int rabinKarp(String t, String p) {\n  int n = t.length(), m = p.length();\n  int hp = 0, ht = 0, h = 1;\n  for (int i = 1; i < m; i++)\n    h = h * 26 % 100;\n  for (int i = 0; i < m; i++) {\n    hp = (hp * 26 + p.charAt(i)) % 100;\n    ht = (ht * 26 + t.charAt(i)) % 100;\n  }\n  for (int s = 0; s <= n - m; s++) {\n    if (hp == ht\n        && t.startsWith(p, s))\n      return s;          // real match\n    if (s < n - m) {     // roll\n      ht = ht - t.charAt(s) * h % 100;\n      if (ht < 0) ht += 100;\n      ht = (ht * 26\n            + t.charAt(s + m)) % 100;\n    }\n  }\n  return -1;             // not found\n}",
     "fig": [
      "al-9-roll"
     ],
     "figAt": {
      "al-9-roll": 1
     },
     "figH": {
      "al-9-roll": "The rolling hash: remove, multiply, add"
     }
    },
    {
     "h": "P, NP, NP-hard and NP-complete",
     "pts": [
      "A <b>decision problem</b> has the answer yes or no ‡. Example: \"Is there a tour of all cities with length at most 50?\"",
      "<b>Polynomial time</b> means O(n<sup>k</sup>) for a fixed number k, such as O(n), O(n<sup>2</sup>) or O(n<sup>3</sup>). O(2<sup>n</sup>) and O(n!) are not polynomial ‡.",
      "<b>P</b> ‡: decision problems that a <b>deterministic</b> algorithm (a normal one) solves in polynomial time.",
      "<b>NP</b> ‡: decision problems solved by a <b>non-deterministic polynomial</b> algorithm. The same idea in other words: if someone gives you a solution, you can <b>check</b> it in polynomial time. NP means <b>N</b>ondeterministic <b>P</b>olynomial. It does <b>not</b> mean \"not polynomial\".",
      "<b>Every problem in P is also in NP</b> ‡: if you can solve it fast, you can check it fast. Whether P = NP is still an open question.",
      "<b>NP-hard</b> ‡: at least as hard as every problem in NP. Every NP problem can be changed into it in polynomial time (this is called a <b>reduction</b>). It need not be in NP.",
      "<b>NP-complete</b> ‡: in NP <b>and</b> NP-hard, so these are the hardest problems of NP. Examples: 3-CNF SAT, clique (is there a clique of size k?) and the yes/no form of the travelling salesman. If one of them had a polynomial algorithm, then P = NP."
     ],
     "table": [
      [
       "Class",
       "Short meaning ‡",
       "Example ‡"
      ],
      [
       "P",
       "solved in polynomial time",
       "is x in a sorted array?"
      ],
      [
       "NP",
       "checked in polynomial time",
       "all of P, and SAT"
      ],
      [
       "NP-hard",
       "at least as hard as all of NP",
       "best tour of the salesman"
      ],
      [
       "NP-complete",
       "in NP and NP-hard",
       "3-CNF SAT, clique"
      ]
     ],
     "fig": [
      "al-9-classes"
     ],
     "figAt": {
      "al-9-classes": 6
     },
     "figH": {
      "al-9-classes": "The map of P, NP, NP-hard and NP-complete"
     }
    },
    {
     "h": "3-CNF SAT: the words",
     "pts": [
      "Variables x, y, z are 0 (false) or 1 (true). <b>¬</b> is NOT, <b>∨</b> is OR, <b>∧</b> is AND ‡.",
      "<b>Literal</b>: a variable or its opposite, x or ¬x. <b>Clause</b>: literals joined by OR, for example (¬x ∨ ¬y ∨ z) ‡.",
      "<b>CNF</b> (conjunctive normal form): clauses joined by AND. <b>3-CNF</b>: every clause has exactly 3 literals ‡.",
      "<b>SAT</b> (satisfiability): can we choose 0 or 1 for every variable so that the whole formula is 1? If yes, the formula is <b>satisfiable</b> ‡.",
      "The formula is 1 only if <b>every clause</b> is 1. A clause is 1 if <b>at least one</b> of its literals is 1 ‡. So we need one true literal from each clause, and they must not contradict each other.",
      "With n variables there are 2<sup>n</sup> possible choices, so trying them all is exponential ‡. For 3 variables it is only 8."
     ],
     "formula": [
      "literal:  x   or   ¬x",
      "clause:   (¬x ∨ ¬y ∨ z)",
      "3-CNF:    clause ∧ clause ∧ clause"
     ],
     "fig": [
      "al-9-cnf"
     ],
     "figAt": {
      "al-9-cnf": 4
     },
     "figH": {
      "al-9-cnf": "Flip x, y and z: can you make the formula 1?"
     }
    },
    {
     "h": "From 3-CNF SAT to clique: the rules",
     "pts": [
      "A <b>clique</b> is a set of nodes in an undirected graph where <b>every two nodes are joined</b> by an edge ‡. Three nodes of a triangle are a clique of size 3.",
      "<b>Maximal clique</b>: no other node can be added to it. <b>Maximum clique</b>: the largest one in the graph ‡. The exam asks for the largest one. In the exam graph every maximal clique has size 3, so both words give the same answer.",
      "<b>Rule 1, nodes</b> ‡: one node for each literal of each clause. k clauses give <b>3k nodes</b>. The same literal in two clauses gives two nodes.",
      "<b>Rule 2, edges</b> ‡: join two nodes only if (a) they are in <b>different clauses</b>, and (b) they are <b>not opposites</b> (x and ¬x are never joined).",
      "<b>Rule 3, answer</b> ‡: the formula with k clauses is satisfiable if and only if the graph has a <b>clique of size k</b>. The clique takes one literal from each clause, and no two of them contradict, so we can make all of them 1.",
      "A clique cannot be larger than k ‡: two nodes of the same clause are never joined, so there is at most one node from each clause."
     ],
     "fig": [
      "al-9-build"
     ],
     "figAt": {
      "al-9-build": 4
     },
     "figH": {
      "al-9-build": "From three clauses to a graph with 21 edges"
     }
    },
    {
     "h": "3-CNF SAT and clique: the exam example, solved",
     "pts": [
      "<b>Question (May 2026, 5 marks):</b><br><span class=\"ltr\">(¬x ∨ ¬y ∨ z) ∧ (x ∨ ¬y ∨ ¬z) ∧ (¬x ∨ y ∨ z)</span><br>1. What is the maximal clique? (3) 2. Verify the solution in the original problem. (2)",
      "<b>Step 1, nodes:</b> 3 clauses x 3 literals = 9 nodes. C1: ¬x, ¬y, z. C2: x, ¬y, ¬z. C3: ¬x, y, z. ‡",
      "<b>Step 2, edges:</b> there are 27 pairs from different clauses. 6 pairs are opposites and are not joined: C1 ¬x with C2 x; C1 ¬y with C3 y; C1 z with C2 ¬z; C2 x with C3 ¬x; C2 ¬y with C3 y; C2 ¬z with C3 z. So 27 - 6 = <b>21 edges</b>. The table above lists them. ‡",
      "<b>Step 3, clique:</b> take one node from each clause with no opposites: <b>{ ¬y from C1, ¬y from C2, ¬x from C3 }</b>. All three are joined. Size 3 = number of clauses, so it is the largest possible and the formula is satisfiable. ‡",
      "<b>Step 4, read the values:</b> ¬y = 1 gives y = 0, and ¬x = 1 gives x = 0. z is free; take z = 0. ‡",
      "<b>Step 5, verify:</b><pre>C1 = ¬0 ∨ ¬0 ∨ 0 = 1 ∨ 1 ∨ 0 = 1\nC2 =  0 ∨ ¬0 ∨ ¬0 = 0 ∨ 1 ∨ 1 = 1\nC3 = ¬0 ∨  0 ∨ 0 = 1 ∨ 0 ∨ 0 = 1\nresult = 1 ∧ 1 ∧ 1 = 1</pre>The formula is 1, so the solution is right. ‡",
      "<b>Other correct answers:</b> this graph has 12 cliques of size 3. For example { z, x, z } gives x = 1, z = 1 with y free. Five of the 8 value choices satisfy the formula. The three that fail are x y z = 011, 100 and 110. ‡"
     ],
     "table": [
      [
       "Node ‡",
       "Joined in C2",
       "Joined in C3"
      ],
      [
       "C1 ¬x",
       "¬y, ¬z",
       "¬x, y, z"
      ],
      [
       "C1 ¬y",
       "x, ¬y, ¬z",
       "¬x, z"
      ],
      [
       "C1 z",
       "x, ¬y",
       "¬x, y, z"
      ],
      [
       "C2 x",
       "",
       "y, z"
      ],
      [
       "C2 ¬y",
       "",
       "¬x, z"
      ],
      [
       "C2 ¬z",
       "",
       "¬x, y"
      ]
     ],
     "fig": [
      "al-9-clique"
     ],
     "figAt": {
      "al-9-clique": 5
     },
     "figH": {
      "al-9-clique": "Find a clique yourself, then check the formula"
     }
    },
    {
     "h": "A second SAT example, and common mistakes",
     "pts": [
      "<b>Our example:</b><br><span class=\"ltr\">(x ∨ y ∨ ¬z) ∧ (¬x ∨ y ∨ z) ∧ (¬x ∨ ¬y ∨ ¬z)</span><br>Again 9 nodes, 27 pairs, 6 opposites, 21 edges. ‡",
      "<b>Clique:</b> { y from C1, y from C2, ¬x from C3 }, size 3. So y = 1 and x = 0, and z is free (take 0). <b>Check:</b> C1 = 0 ∨ 1 ∨ 1 = 1, C2 = 1 ∨ 1 ∨ 0 = 1, C3 = 1 ∨ 0 ∨ 1 = 1. ‡",
      "<b>Mistake 1:</b> joining two literals of the same clause. <b>Mistake 2:</b> joining y with ¬y. <b>Mistake 3:</b> writing ¬y = 1 and then using y = 1 in the check: ¬y = 1 means <b>y = 0</b>. ‡",
      "<b>If there is no clique of size k</b>, the formula is not satisfiable: no choice of values makes it 1 ‡."
     ]
    }
   ],
   "cards": [
    [
     "Dynamic programming (definition of the slides)",
     "Solves problems by combining the solutions of sub problems. It solves each sub-problem just once and saves its answer in a table, so it avoids re-computing the answer every time."
    ],
    [
     "The two properties of a dynamic programming problem",
     "1. Overlapping subproblems. 2. Optimal substructure. Both are needed. ‡"
    ],
    [
     "Dynamic programming against divide and conquer",
     "DP: the subproblems overlap. Divide and conquer: the subproblems are typically independent."
    ],
    [
     "Dynamic programming against greedy",
     "DP checks every possible path without repeating calculations. Greedy makes only one local choice per step, so it is faster but not always optimal."
    ],
    [
     "Bottom-up and memoization",
     "Bottom-up: fill the table from the smallest subproblem. Memoization: keep the recursion but look in the table first. ‡"
    ],
    [
     "How many windows of length m are in a text of length n?",
     "n - m + 1 ‡"
    ],
    [
     "Rabin-Karp: the idea",
     "Compare the hash of the pattern with the hash of each window. Compare the letters only when the two hashes are equal. ‡"
    ],
    [
     "Rolling hash",
     "new = (old - first letter x 26^(m-1)) x 26 + next letter, all mod 100 in the exam function ‡"
    ],
    [
     "Spurious hit",
     "The two hashes are equal but the strings are different. We find it by comparing the letters. ‡"
    ],
    [
     "Rabin-Karp running time",
     "Average O(n + m), worst case O(n x m) ‡"
    ],
    [
     "Exam 2025/26: \"bba\" in \"ababbac\" (ASCII)",
     "Pattern hash 93. Windows: 17, 68, 18, 93, 69. Found at index 3 (the 4th letter). ‡"
    ],
    [
     "P",
     "The class of decision problems solved by a deterministic algorithm in polynomial time ‡"
    ],
    [
     "NP",
     "The class of decision problems solved by non-deterministic polynomial algorithms. A given solution can be checked in polynomial time. ‡"
    ],
    [
     "NP-hard",
     "At least as hard as every problem in NP. It need not be in NP itself. ‡"
    ],
    [
     "NP-complete",
     "In NP and also NP-hard: the hardest problems of NP. Examples: 3-CNF SAT, clique. ‡"
    ],
    [
     "Literal, clause, 3-CNF",
     "Literal: x or ¬x. Clause: literals joined by OR. 3-CNF: clauses joined by AND, each with exactly 3 literals. ‡"
    ],
    [
     "Clique",
     "A set of nodes where every two nodes are joined by an edge ‡"
    ],
    [
     "3-CNF SAT to clique: when are two nodes joined?",
     "When they are in different clauses and are not opposites (x with ¬x) ‡"
    ],
    [
     "3-CNF SAT to clique: when is the formula satisfiable?",
     "If and only if the graph has a clique of size k, where k is the number of clauses ‡"
    ]
   ],
   "qa": [
    [
     "Use the Rabin-Karp algorithm to look for the pattern p = \"cab\" in the text T = \"bcabca\". Use H(s) = [int(s0) x 26^2 + int(s1) x 26 + int(s2)] mod 100 with a = 1, b = 2, c = 3.",
     "Pattern: 3 x 676 + 1 x 26 + 2 = 2056, mod 100 = 56. Windows: shift 0 \"bca\" = 2 x 676 + 3 x 26 + 1 = 1431, so 31, not equal. Shift 1 \"cab\" = 2056, so 56, equal: compare the letters c = c, a = a, b = b, a real match. Shift 2 \"abc\" = 676 + 52 + 3 = 731, so 31, not equal. Shift 3 \"bca\" = 31, not equal. Answer: the pattern is found at index 1 (the 2nd letter), with no spurious hit. ‡"
    ],
    [
     "Explain the Rabin-Karp algorithm in steps.",
     "1. Compute the hash of the pattern (length m). 2. Compute the hash of the first window of m letters in the text. 3. If the two hashes are equal, compare the letters: if all are equal it is a match, otherwise it is a spurious hit. 4. Move the window one letter and compute its hash from the old one: remove the first letter, multiply by the base, add the next letter. 5. Repeat until the last window, number n - m + 1. Average time O(n + m), worst case O(n x m). ‡"
    ],
    [
     "What is dynamic programming, and which two properties must a problem have?",
     "Dynamic programming solves a problem by combining the solutions of its subproblems. It solves each subproblem just once and saves its answer in a table. The problem must have (1) overlapping subproblems: the same subproblems are needed many times; (2) optimal substructure: the optimal solution is built from optimal solutions of the subproblems. Example: Fibonacci with a table needs only 4 additions for F(5), while plain recursion makes 15 calls. ‡"
    ],
    [
     "Define P, NP, NP-hard and NP-complete.",
     "P: decision problems solved by a deterministic algorithm in polynomial time. NP: decision problems solved by a non-deterministic algorithm in polynomial time; a given solution can be checked in polynomial time. NP-hard: at least as hard as every problem in NP, and not necessarily in NP. NP-complete: in NP and NP-hard, for example 3-CNF SAT and clique. Every problem in P is also in NP. ‡"
    ],
    [
     "For the 3-CNF SAT problem (x ∨ y ∨ ¬z) ∧ (¬x ∨ y ∨ z) ∧ (¬x ∨ ¬y ∨ ¬z): find a maximal clique and verify the solution.",
     "Nodes: C1: x, y, ¬z. C2: ¬x, y, z. C3: ¬x, ¬y, ¬z (9 nodes). Join nodes of different clauses that are not opposites (21 edges). A clique of size 3: y from C1, y from C2, ¬x from C3. So y = 1, x = 0, and z is free: take z = 0. Verify: C1 = 0 ∨ 1 ∨ 1 = 1. C2 = 1 ∨ 1 ∨ 0 = 1. C3 = 1 ∨ 0 ∨ 1 = 1. The formula is 1, so the solution is right. Other cliques of size 3 are right too. ‡"
    ],
    [
     "Why does a clique of size k in the graph mean that the formula with k clauses is satisfiable?",
     "Two nodes of the same clause are never joined, so a clique of size k has exactly one literal from each of the k clauses. Two opposite literals are never joined, so the chosen literals do not contradict each other. We can therefore give all of them the value 1. Each clause then has a true literal, every clause is 1, and the whole formula is 1. ‡"
    ]
   ],
   "quiz": [
    {
     "q": "Plain recursion computes F(n) = F(n-1) + F(n-2) with F(0) = 0 and F(1) = 1. How many calls are made in total for F(5), counting the first one?",
     "o": [
      [
       "5",
       "This is the value of F(5), not the number of calls."
      ],
      [
       "15",
       "Correct. calls(n) = calls(n-1) + calls(n-2) + 1 gives 1, 1, 3, 5, 9, 15. ‡"
      ],
      [
       "9",
       "This is the number of calls for F(4). F(5) also needs F(3), which costs 5, plus itself."
      ],
      [
       "25",
       "This is the number of calls for F(6), one step too far."
      ]
     ],
     "a": 1
    },
    {
     "q": "With a table that starts from F(0) and F(1), how many additions are needed to get F(6)?",
     "o": [
      [
       "25",
       "This is the number of calls of the plain recursion for F(6), without a table."
      ],
      [
       "8",
       "This is the value of F(6), not the number of additions."
      ],
      [
       "7",
       "The table has 7 cells, F(0) to F(6), but the first two are given without any addition."
      ],
      [
       "5",
       "Correct. One addition for each of F(2), F(3), F(4), F(5), F(6). ‡"
      ]
     ],
     "a": 3
    },
    {
     "q": "What makes dynamic programming different from divide and conquer?",
     "o": [
      [
       "The subproblems overlap, so their answers are saved",
       "Correct. The slides say the subproblems are typically overlapping, while divide and conquer generates independent ones."
      ],
      [
       "The problem is divided into smaller problems",
       "Both methods do this. The slides call it the similarity between them."
      ],
      [
       "It makes one local choice in every step",
       "This describes the greedy method, which does not look at the other choices."
      ],
      [
       "It never uses extra memory",
       "It is the opposite: the table of saved answers is extra memory."
      ]
     ],
     "a": 0
    },
    {
     "q": "A text has 12 letters and the pattern has 4 letters. How many windows does Rabin-Karp look at in the worst case?",
     "o": [
      [
       "8",
       "This is 12 - 4. The window at shift 0 must be counted too."
      ],
      [
       "3",
       "This is 12 / 4. The windows overlap: each one moves by one letter only."
      ],
      [
       "9",
       "Correct. n - m + 1 = 12 - 4 + 1 = 9 (shifts 0 to 8). ‡"
      ],
      [
       "12",
       "A window cannot start at the last three letters, because fewer than 4 letters are left there."
      ]
     ],
     "a": 2
    },
    {
     "q": "H(s) = [int(s[0]).26<sup>n-1</sup> + ... + int(s[n-1]).26<sup>0</sup>] mod 100, with a = 1, b = 2, c = 3. What is the hash of the pattern \"cab\"?",
     "o": [
      [
       "31",
       "This is the hash of \"bca\": 2 x 676 + 3 x 26 + 1 = 1431. The order of the letters matters."
      ],
      [
       "56",
       "Correct. 3 x 676 + 1 x 26 + 2 = 2056, and 2056 mod 100 = 56. ‡"
      ],
      [
       "6",
       "This is 3 + 1 + 2, the letters added without the powers of 26."
      ],
      [
       "20",
       "This is 2056 / 100 without the remainder. mod gives the remainder, not the quotient."
      ]
     ],
     "a": 1
    },
    {
     "q": "Letters: a = 1, b = 2, c = 3, d = 4, e = 5. H(s) = (int(s0) x 26 + int(s1)) mod 100. The pattern is \"ba\" and the text is \"cabba\". At which index does Rabin-Karp find it?",
     "o": [
      [
       "0",
       "The window there is \"ca\" = 79. The pattern hash is 53, so there is no hit."
      ],
      [
       "1",
       "The window there is \"ab\" = 28. It has the same letters in another order, and its hash is different."
      ],
      [
       "4",
       "This is the last letter. A window of 2 letters cannot start there. Counting from 1 gives 4, but the index is 3."
      ],
      [
       "3",
       "Correct. The hashes are 79, 28, 54, 53, and 53 is the hash of \"ba\". The letters are equal too. ‡"
      ]
     ],
     "a": 3
    },
    {
     "q": "In Rabin-Karp, what is a spurious hit?",
     "o": [
      [
       "The hashes are equal but the strings are different",
       "Correct. The letters must be compared to discover it ‡."
      ],
      [
       "The strings are equal but the hashes are different",
       "This is impossible: equal strings always give equal hashes with the same function."
      ],
      [
       "The pattern is found more than once",
       "Those are several real matches. All of them are correct."
      ],
      [
       "The pattern is longer than the text",
       "Then there is no window at all, so no hash is compared."
      ]
     ],
     "a": 0
    },
    {
     "q": "The hash of a window equals the hash of the pattern. What must Rabin-Karp do next?",
     "o": [
      [
       "Report a match at once",
       "Two different strings can have the same hash, so this could report a wrong place."
      ],
      [
       "Skip the window",
       "This would lose the real matches, because a real match always has equal hashes."
      ],
      [
       "Compare the letters one by one",
       "Correct. If all letters are equal it is a match, otherwise it is a spurious hit. ‡"
      ],
      [
       "Compute the hash again with another base",
       "The algorithm keeps one hash function. Another hash could also be equal by chance."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which class contains the decision problems that a deterministic algorithm solves in polynomial time?",
     "o": [
      [
       "NP-hard",
       "These are at least as hard as all of NP. No polynomial algorithm is known for them."
      ],
      [
       "NP-complete",
       "These are the hardest problems inside NP, and no polynomial deterministic algorithm is known for them."
      ],
      [
       "Exponential",
       "Exponential time such as 2<sup>n</sup> grows faster than any polynomial."
      ],
      [
       "P",
       "Correct. P stands for polynomial time with a normal, deterministic algorithm ‡."
      ]
     ],
     "a": 3
    },
    {
     "q": "A problem is NP-complete when it is",
     "o": [
      [
       "in P and also in NP",
       "Every problem of P is in NP already, so this describes only the easy problems."
      ],
      [
       "in NP and also NP-hard",
       "Correct. It can be checked in polynomial time, and it is at least as hard as every problem in NP ‡."
      ],
      [
       "NP-hard but outside NP",
       "Such a problem is NP-hard only. NP-complete problems must be inside NP."
      ],
      [
       "impossible to solve by any algorithm",
       "NP-complete problems can be solved by trying all choices. It only takes very long."
      ]
     ],
     "a": 1
    },
    {
     "q": "Every problem in P is also in NP.",
     "o": [
      [
       "True",
       "Correct. If a problem can be solved in polynomial time, a given solution can also be checked in polynomial time ‡."
      ],
      [
       "False",
       "NP does not mean \"not polynomial\". P is a part of NP; the open question is whether they are equal."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which formula is in 3-CNF?",
     "o": [
      [
       "(x ∧ y ∧ z) ∨ (¬x ∧ y ∧ ¬z)",
       "Here the literals are joined by AND and the groups by OR. CNF is the opposite."
      ],
      [
       "(x ∨ y) ∧ (¬x ∨ z)",
       "It is in CNF, but each clause has 2 literals, not 3."
      ],
      [
       "(x ∨ ¬y ∨ z) ∧ (¬x ∨ y ∨ z)",
       "Correct. Clauses joined by AND, and each clause has exactly 3 literals joined by OR. ‡"
      ],
      [
       "(x ∨ y ∨ z) ∨ (¬x ∨ ¬y ∨ z)",
       "The clauses must be joined by AND. Here they are joined by OR."
      ]
     ],
     "a": 2
    },
    {
     "q": "A 3-CNF formula has 5 clauses. In the clique graph, how many nodes are there, and what clique size proves that it is satisfiable?",
     "o": [
      [
       "15 nodes, clique of size 5",
       "Correct. 5 x 3 = 15 nodes, and the clique needs one node from each of the 5 clauses. ‡"
      ],
      [
       "15 nodes, clique of size 3",
       "The size must be the number of clauses, 5. The 3 is only the number of literals in a clause."
      ],
      [
       "8 nodes, clique of size 5",
       "8 is 5 + 3. Each clause gives 3 nodes, so we multiply."
      ],
      [
       "5 nodes, clique of size 5",
       "A node is made for each literal, not for each clause."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the clique graph of <span class=\"ltr\">(¬x ∨ ¬y ∨ z) ∧ (x ∨ ¬y ∨ ¬z) ∧ (¬x ∨ y ∨ z)</span> which two nodes are <b>not</b> joined?",
     "o": [
      [
       "¬x of C1 and ¬x of C3",
       "They are in different clauses and have the same sign, so they are joined."
      ],
      [
       "¬y of C1 and ¬z of C2",
       "They are different variables in different clauses, so nothing prevents the edge."
      ],
      [
       "z of C1 and y of C3",
       "They are different variables in different clauses, so they are joined."
      ],
      [
       "x of C2 and ¬x of C3",
       "Correct. They are opposites: x and ¬x cannot both be 1. ‡"
      ]
     ],
     "a": 3
    },
    {
     "q": "_________ is the class of decision problems that can be solved by non-deterministic polynomial algorithms.",
     "o": [
      [
       "NP",
       "Correct. NP means Nondeterministic Polynomial: decision problems solved by a nondeterministic algorithm in polynomial time, or in other words a given solution can be checked in polynomial time ‡ (L9; not in the slides we have)."
      ],
      [
       "P",
       "P is the class solved by deterministic algorithms in polynomial time. The word non-deterministic rules it out."
      ],
      [
       "Hard",
       "Hard alone is not a class in the question. NP-hard means at least as hard as every problem in NP, and it need not be in NP."
      ],
      [
       "Complete",
       "Complete alone is not the class. NP-complete problems are only the hardest part of NP, not all of it."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which of the following is/are property/properties of a dynamic programming problem?",
     "o": [
      [
       "Optimal substructure",
       "True but not complete. Divide and conquer and greedy problems can have it too."
      ],
      [
       "Overlapping subproblems",
       "True but not complete. The best solution must also be built from the best solutions of the subproblems."
      ],
      [
       "Greedy approach",
       "Greedy is a different method. It makes one choice, while dynamic programming solves each subproblem and saves it."
      ],
      [
       "Both optimal substructure and overlapping subproblems",
       "Correct. The slides say the subproblems of dynamic programming overlap, and that it combines the solutions of subproblems and achieves optimal solutions (L7, Dynamic Programming). Books call this second property optimal substructure, and both are needed ‡ (L9)."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "When dynamic programming is applied to a problem, it takes far less time as compared to other methods that don't take advantage of overlapping subproblems.",
     "o": [
      [
       "True",
       "Correct. Dynamic programming solves each sub-problem just once and saves its answer in a table, so it avoids computing the same answer again (L9; older Greedy slides, Dynamic Programming)."
      ],
      [
       "False",
       "The other methods compute the same subproblem many times. Reading a saved answer is much faster than solving it again."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam 2025/2026",
   "meta": "May 2026 · 2 hours · 60 marks · CS212 · Dr. M. AbdelFattah, Dr. M. Awad",
   "note": "Transcribed from two photos of the four printed pages. No official key exists. The edges of the graph are written in words, and the doctors’ Sheet 4 has the same graph with one different weight (D-G is 3 there, 5 here). Three topics (NP, Rabin-Karp, 3-CNF SAT with clique) are not in any slide we have, so their answers use standard facts, marked ‡. Two points of the paper are unclear and are explained in the answers: quadratic against cN in the master theorem question, and the meaning of int(s) in the hash function.",
   "sections": [
    {
     "title": "Question 1 a · Choose the correct answer",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "What is the worst-case time complexity of insertion sort?",
       "o": [
        "O(n log n)",
        "O(log n)",
        "O(n)",
        "O(n^2)"
       ],
       "a": 3,
       "why": "In the worst case (array in reverse order) insertion sort makes n(n-1)/2 comparisons, which is O(n^2) (L6, Analysis of Insertion Sort).",
       "ow": [
        "This is the order of merge sort. Insertion sort does not divide the array into halves.",
        "This is the order of binary search. A sort must look at every element at least once.",
        "This is the best case of insertion sort: n - 1 comparisons when the array is already sorted.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Quick sort is an example of a sorting algorithm based on which strategy?",
       "o": [
        "Dynamic programming",
        "Greedy approach",
        "Divide and conquer",
        "Backtracking"
       ],
       "a": 2,
       "why": "Quick sort partitions the array around a pivot and calls itself twice on the two parts. It is in the list of divide and conquer applications (L3, Applications; L5, Quick Sort).",
       "ow": [
        "Dynamic programming is for overlapping subproblems saved in a table. The two parts of quick sort are independent.",
        "Greedy makes one locally best choice at each step for an optimization problem, such as Huffman or MST.",
        null,
        "Backtracking tries a choice and goes back when it fails. Quick sort never undoes a partition."
       ]
      },
      {
       "type": "mcq",
       "q": "_________ is the class of decision problems that can be solved by non-deterministic polynomial algorithms.",
       "o": [
        "NP",
        "P",
        "Hard",
        "Complete"
       ],
       "a": 0,
       "why": "NP means Nondeterministic Polynomial: decision problems solved by a nondeterministic algorithm in polynomial time, or in other words a given solution can be checked in polynomial time ‡ (L9; not in the slides we have).",
       "ow": [
        null,
        "P is the class solved by deterministic algorithms in polynomial time. The word non-deterministic rules it out.",
        "Hard alone is not a class in the question. NP-hard means at least as hard as every problem in NP, and it need not be in NP.",
        "Complete alone is not the class. NP-complete problems are only the hardest part of NP, not all of it."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the worst-case time complexity of Dijkstra's Algorithm when implemented with a simple adjacency matrix and an array?",
       "o": [
        "O(V + E)",
        "O(E log V)",
        "O(V^2)",
        "O(V^3)"
       ],
       "a": 2,
       "why": "Each of the V steps scans the array to find the point with the least weight, V work, and scans one row of the matrix, V work. V x 2V gives O(V^2) ‡ (L8, Dijkstra steps).",
       "ow": [
        "This is the cost of BFS with an adjacency list, which has no search for the least weight.",
        "This needs an adjacency list with a priority queue (heap), not a matrix with a simple array.",
        null,
        "There is no third nested loop. V^3 is the order of the matrix multiplication example, or of repeating Dijkstra from every point."
       ]
      },
      {
       "type": "mcq",
       "q": "Strassen's matrix multiplication is an algorithm that multiplies two matrices using which approach?",
       "o": [
        "Brute force",
        "Greedy approach",
        "Dynamic programming",
        "Divide and conquer"
       ],
       "a": 3,
       "why": "Strassen's Matrix Multiplication is on the slide list of divide and conquer applications (L3, Applications). It divides each matrix into four blocks and multiplies them recursively.",
       "ow": [
        "Brute force is the ordinary three nested loops, O(n^3). Strassen was made to beat it.",
        "Greedy is for optimization problems, with a locally best choice. Here nothing is chosen, a product is computed.",
        "Dynamic programming finds the best order of multiplying a chain of matrices. It is not Strassen's method.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What does time complexity measure in an algorithm?",
       "o": [
        "Number of operations executed",
        "Amount of memory used",
        "Number of lines of code",
        "Input size"
       ],
       "a": 0,
       "why": "Time is measured by counting the operations (steps) the algorithm executes as a function of the input size (L1, Time Complexity; L2, frequency count method).",
       "ow": [
        null,
        "This is space complexity: the amount of memory an algorithm takes.",
        "A short program can run a very long loop. We count how many times lines execute, not how many are written.",
        "The input size n is what the function depends on. It is not the thing being measured."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the purpose of asymptotic notation in algorithm analysis?",
       "o": [
        "To precisely measure the exact number of operations in an algorithm",
        "To provide a rough estimate of algorithmic performance",
        "To compare algorithms based on their exact execution times",
        "To simplify the comparison of algorithms based on their growth rates"
       ],
       "a": 3,
       "why": "Asymptotic notation drops constants and lower-order terms and keeps only the order of growth, so algorithms are compared by growth rates (L2, Big-Oh Rules and Growth Orders).",
       "ow": [
        "The exact number is the step count f(n), for example 2n + 3. The notation throws away its details and leaves O(n).",
        "Tempting, but it is not a guess: O(n^2) is a proved bound. Its purpose is comparing growth rates.",
        "Exact times depend on the processor and the language. The notation is used to be free of them.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What is the main advantage of binary search over linear search?",
       "o": [
        "It works on unsorted arrays",
        "It uses less memory",
        "It has better time complexity for large datasets",
        "It is easier to implement"
       ],
       "a": 2,
       "why": "Binary search is O(log n) and linear search is O(n), so for large sorted data it needs far fewer comparisons (L4, Binary Search).",
       "ow": [
        "The opposite: binary search needs a sorted array. Linear search is the one that works on unsorted data.",
        "Both need O(1) extra space in the loop version, and the recursive binary search needs O(log n), which is more.",
        null,
        "Linear search is easier: one loop and one comparison. Binary search has low, high and mid to update."
       ]
      },
      {
       "type": "mcq",
       "q": "What defines a greedy algorithm?",
       "o": [
        "An algorithm that tries every possible solution to find the best one.",
        "An algorithm that makes the locally optimal choice at each step.",
        "An algorithm that reconsiders previous decisions based on future choices",
        "An algorithm that uses backtracking to ensure all possibilities are covered."
       ],
       "a": 1,
       "why": "The slide says: make a locally optimal choice in hope of getting a globally optimal solution (L7, Greedy Algorithms).",
       "ow": [
        "Trying every possible solution is brute force. Greedy looks at one choice only in each step.",
        null,
        "Greedy never goes back: once it takes a choice, the choice stays.",
        "Covering all possibilities by going back is backtracking, and greedy skips most possibilities."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is/are property/properties of a dynamic programming problem?",
       "o": [
        "Optimal substructure",
        "Overlapping subproblems",
        "Greedy approach",
        "Both optimal substructure and overlapping subproblems"
       ],
       "a": 3,
       "why": "The slides say the subproblems of dynamic programming overlap, and that it combines the solutions of subproblems and achieves optimal solutions (L7, Dynamic Programming). Books call this second property optimal substructure, and both are needed ‡ (L9).",
       "ow": [
        "True but not complete. Divide and conquer and greedy problems can have it too.",
        "True but not complete. The best solution must also be built from the best solutions of the subproblems.",
        "Greedy is a different method. It makes one choice, while dynamic programming solves each subproblem and saves it.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 1 b · Complexity and recurrences",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "(i) Find the time and space complexity of the pseudocode: (4 marks)<pre>Algorithm Multiply(A, B, N)\n{\n  for( i=0; i&lt;n; i=i+1)\n  {\n    for( j=0; j&lt;n; j=j+1)\n    {\n      C[i, j]=0;\n      for( k=0; k&lt;n; k=k+1)\n      {\n        C[i, j]= C[i, j]+A[i, k]*B[k, j];\n      }\n    }\n  }\n}</pre>",
       "ans": "<b>Time, frequency count method:</b><br>(1) <code>for i</code>: n + 1<br>(2) <code>for j</code>: n(n + 1)<br>(3) <code>C[i, j]=0</code>: n x n<br>(4) <code>for k</code>: n x n x (n + 1)<br>(5) <code>C[i, j]=C[i, j]+A[i, k]*B[k, j]</code>: n x n x n<br><br>f(n) = (n + 1) + (n<sup>2</sup> + n) + n<sup>2</sup> + (n<sup>3</sup> + n<sup>2</sup>) + n<sup>3</sup><br><b>f(n) = 2n<sup>3</sup> + 3n<sup>2</sup> + 2n + 1 = O(n<sup>3</sup>)</b><br><br><b>Space:</b><br>A = n<sup>2</sup>, B = n<sup>2</sup>, C = n<sup>2</sup>, and n, i, j, k = 1 each<br><b>S(n) = 3n<sup>2</sup> + 4 = O(n<sup>2</sup>)</b><br><br>This is example 4 of the lecture (L2, multiply two arrays)."
      },
      {
       "type": "written",
       "q": "(ii) For each of the following algorithms, write a recurrence relation showing how T(N), the running time on an instance of size N, depends on the running time of a smaller instance, additionally, determine the big oh using Master theorem: (6 marks)<br>Algorithm 1: solves problems of size N by solving two sub-problems of size N/2 and performing a quadratic amount (i.e, cN where c is some constant) of extra work.<br>Algorithm 2: solves problems of size N by solving four sub-problem of size N/2 and performing some processing taking some n<sup>2</sup>/log<sub>2</sub>(n) time of Extra work.",
       "ans": "<b>Rule (L3):</b> T(n) = aT(n/b) + f(n), f(n) = n<sup>k</sup> log<sup>p</sup> n. Compare log<sub>b</sub> a with k.<br><br><b>Algorithm 1</b> (quadratic extra work = cN<sup>2</sup>)<br>T(N) = 2T(N/2) + cN<sup>2</sup><br>a = 2, b = 2, so log<sub>2</sub> 2 = 1. f(n) = n<sup>2</sup>, so k = 2, p = 0.<br>1 &lt; 2 and p &gt;= 0: case 3, O(n<sup>k</sup> log<sup>p</sup> n).<br><b>T(N) = O(N<sup>2</sup>)</b><br><br>The paper contradicts itself here: it says quadratic but prints cN. We followed the word quadratic. If you take the extra work as cN, write it: T(N) = 2T(N/2) + cN, k = 1, p = 0, log<sub>2</sub> 2 = 1 = k, case 2, <b>O(N log N)</b>.<br><br><b>Algorithm 2</b><br>T(N) = 4T(N/2) + N<sup>2</sup>/log<sub>2</sub> N<br>a = 4, b = 2, so log<sub>2</sub> 4 = 2. f(n) = n<sup>2</sup> log<sup>-1</sup> n, so k = 2, p = -1.<br>log<sub>b</sub> a = k and p = -1: case 2, O(n<sup>k</sup> log log n).<br><b>T(N) = O(N<sup>2</sup> log log N)</b>",
       "key": "No key for the paper. The solved Sheet 3 (question 9) has the same kind of question and leaves the big oh open."
      }
     ]
    },
    {
     "title": "Question 2 a · Merge sort",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Consider the Merge sort algorithm: (i) Write a Merge sort algorithm to show how the list is divided then how parts are merged to sort the array. (4 marks)",
       "ans": "<pre>ALGORITHM Mergesort(A[0..n-1])\n// Sorts array A by recursive mergesort\nif n &gt; 1\n  copy A[0..n/2 - 1] to B[0..n/2 - 1]\n  copy A[n/2..n-1] to C[0..n - n/2 - 1]\n  Mergesort(B)\n  Mergesort(C)\n  Merge(B, C, A)</pre><pre>ALGORITHM Merge(B[0..p-1], C[0..q-1],\n                A[0..p+q-1])\n// Merges two sorted arrays into one\ni = 0;  j = 0;  k = 0\nwhile i &lt; p and j &lt; q do\n  if B[i] &lt;= C[j]\n    A[k] = B[i];  i = i + 1\n  else\n    A[k] = C[j];  j = j + 1\n  k = k + 1\nif i = p\n  copy C[j..q-1] to A[k..p+q-1]\nelse\n  copy B[i..p-1] to A[k..p+q-1]</pre><b>Divide:</b> the first algorithm cuts the array into two halves until each part has one element.<br><b>Merge:</b> the second one compares the first elements of the two sorted parts and takes the smaller.<br>T(n) = 2T(n/2) + n = O(n log n) (L5, Merge Sort). n/2 is an integer division."
      },
      {
       "type": "written",
       "q": "(ii) For the following data, apply the Merge sort algorithm to sort them in an ascending order. (6 marks)<br>38, 27, 43, 3, 9, 82, 10",
       "ans": "<b>Divide:</b><pre>38 27 43 3 9 82 10\n38 27 43 3   |  9 82 10\n38 27 | 43 3 |  9 82 | 10\n38 | 27 | 43 | 3 | 9 | 82 | 10</pre><b>Merge:</b><pre>27 38 | 3 43 |  9 82 | 10\n3 27 38 43   |  9 10 82\n3 9 10 27 38 43 82</pre><b>Last merge, step by step</b> (3 27 38 43 with 9 10 82):<br>3 &lt; 9 take 3; 27 &gt; 9 take 9; 27 &gt; 10 take 10; 27 &lt; 82 take 27; 38 &lt; 82 take 38; 43 &lt; 82 take 43; the left part is finished, copy 82.<br><br><b>Sorted: 3, 9, 10, 27, 38, 43, 82</b><br>This is question 6 of the doctors’ Sheet 3, and the 4 + 3 split is the one in its solution. If you split 3 + 4 (n/2 = 3 first, as in the slide algorithm) the middle rows differ but the answer is the same.",
       "key": "The solved Sheet 3 (question 6) has the same numbers and the same result."
      }
     ]
    },
    {
     "title": "Question 2 b · Graph and Prim's MST",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "b) Consider the following graph: (i) Represent the graph as an adjacency matrix. (4 marks)<br>The graph is undirected with 7 nodes. Its edges: A-B 12, A-E 9, A-C 15, B-F 6, B-E 4, E-F 7, F-G 11, E-G 8, E-D 10, D-G 5, C-D 2.",
       "ans": "Rows and columns are the nodes. Each cell is the weight of the edge between them, and 0 means no edge (∞ is accepted too).<pre>     A   B   C   D   E   F   G\nA    0  12  15   0   9   0   0\nB   12   0   0   0   4   6   0\nC   15   0   0   2   0   0   0\nD    0   0   2   0  10   0   5\nE    9   4   0  10   0   7   8\nF    0   6   0   0   7   0  11\nG    0   0   0   5   8  11   0</pre>The graph is undirected, so the matrix is symmetric: 11 edges give 22 non-zero cells. If the graph had no weights we would write 1 instead of the weight."
      },
      {
       "type": "written",
       "q": "(ii) Apply Prim's MST algorithm, start from A. (6 marks)<br>The graph is undirected with 7 nodes. Its edges: A-B 12, A-E 9, A-C 15, B-F 6, B-E 4, E-F 7, F-G 11, E-G 8, E-D 10, D-G 5, C-D 2.",
       "ans": "<b>Idea:</b> start from A. In each step take the cheapest edge that joins a node inside the tree to a node outside it.<pre>Tree          Candidates          Take\nA             AE9 AB12 AC15       A-E 9\nA E           EB4 EF7 EG8 ED10\n              AB12 AC15           E-B 4\nA E B         BF6 EF7 EG8 ED10\n              AC15                B-F 6\nA E B F       EG8 ED10 FG11 AC15  E-G 8\nA E B F G     GD5 ED10 AC15       G-D 5\nA E B F G D   DC2 AC15            D-C 2</pre><b>MST edges:</b> A-E, E-B, B-F, E-G, G-D, D-C (6 edges for 7 nodes)<br><b>Total weight = 9 + 4 + 6 + 8 + 5 + 2 = 34</b><pre>A --9-- E --4-- B --6-- F\n        |\n        8\n        |\n        G --5-- D --2-- C</pre>Edges E-F 7, E-D 10, F-G 11, A-B 12 and A-C 15 are left out because each would close a cycle. The shortest-edge-first method of the slides gives the same 34. (Same graph as Sheet 4 question 3, but D-G is 3 there, so its total is 32.)"
      }
     ]
    },
    {
     "title": "Question 3 a · Huffman coding",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Apply Huffman coding algorithm to assign a code for each letter in the alphabet given below. Compare storage requirements with fixed code. (10 marks)<br>Frequency Table: A = 180, B = 191, C = 5, D = 15, E = 226",
       "ans": "<b>Each step:</b> join the two lowest frequencies, smaller one on the left (as in the slides).<pre>1)  C 5   + D 15   = 20\n2)  20    + A 180  = 200\n3)  B 191 + 200    = 391\n4)  E 226 + 391    = 617</pre><b>Tree</b> (0 = left, 1 = right):<pre>617\n|-0- E 226\n|-1- 391\n     |-0- B 191\n     |-1- 200\n          |-0- 20\n          |    |-0- C 5\n          |    |-1- D 15\n          |-1- A 180</pre><b>Codes:</b><pre>E = 0      1 bit\nB = 10     2 bits\nA = 111    3 bits\nC = 1100   4 bits\nD = 1101   4 bits</pre><b>Huffman size:</b><br>226x1 + 191x2 + 180x3 + 5x4 + 15x4<br>= 226 + 382 + 540 + 20 + 60 = <b>1228 bits</b><br><br><b>Fixed code:</b> 5 letters need 3 bits each (2 bits give only 4 codes).<br>File length = 180 + 191 + 5 + 15 + 226 = 617 characters<br>617 x 3 = <b>1851 bits</b><br><br><b>Comparison:</b> saving = 1851 - 1228 = 623 bits, about 33.7%.<br>If you put the branches the other way round the 0s and 1s change, but the code lengths and the total 1228 stay the same. (Same frequencies as Sheet 4 question 1, first five letters.)"
      }
     ]
    },
    {
     "title": "Question 3 b · Rabin-Karp and 3-CNF SAT",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "b) (i) Use the Rabin-Karp algorithm to look for the pattern p=\"bba\" in the text T=\"ababbac\". Use the following hash function: (5 marks)<br>H(s[0...n-1]) = [int(s[0]).26<sup>n-1</sup> + int(s[1]).26<sup>n-2</sup> + ... + int(s[n-1]).26<sup>0</sup>] mod 100.",
       "ans": "<b>Idea ‡:</b> compute the hash of the pattern, then the hash of every window of the same length in the text. Compare the letters only when the two hashes are equal.<br><br><b>int(s)</b> is the character code: a = 97, b = 98, c = 99. n = 3, so the powers are 26<sup>2</sup> = 676, 26, 1.<br><br><b>Pattern:</b> H(bba) = (98x676 + 98x26 + 97) mod 100 = 68893 mod 100 = <b>93</b><pre>shift window  value  mod 100  = 93?\n0     aba     68217    17     no\n1     bab     68868    68     no\n2     abb     68218    18     no\n3     bba     68893    93     yes\n4     bac     68869    69     no</pre>At shift 3 the hashes are equal, so we compare the letters: b = b, b = b, a = a. It is a real match.<br><b>The pattern is found at index 3</b> (the 4th letter), and there was no spurious hit.<br><br><b>Rolling hash:</b> the next window is made from the last one: new = (old - first x 676) x 26 + next letter. For example (68217 - 97x676) x 26 + 98 = 68868.<br><br>The paper does not define int( ). If you write a = 1, b = 2, c = 3, the pattern hash is 1405 mod 100 = 5, the windows give 29, 80, 30, 5, 81, and the match is again at index 3. State the values you use."
      },
      {
       "type": "written",
       "q": "(ii) For the following 3-CNF SAT problem: (¬x ∨ ¬y ∨ z) ∧ (x ∨ ¬y ∨ ¬z) ∧ (¬x ∨ y ∨ z)<br>1. What is the maximal clique? (3 marks)<br>2. Verify the solution from part (1) in the original 3-CNF SAT problem (2 marks)",
       "ans": "<b>Reduction to clique ‡:</b><br>(1) Make a node for each literal: 3 clauses x 3 literals = 9 nodes.<br>C1: ¬x, ¬y, z<br>C2: x, ¬y, ¬z<br>C3: ¬x, y, z<br>(2) Join two nodes if they are in <b>different clauses</b> and are <b>not opposites</b> (x with ¬x are not joined).<br>There are 27 pairs from different clauses. 6 of them are opposites: C1 ¬x with C2 x, C1 ¬y with C3 y, C1 z with C2 ¬z, C2 x with C3 ¬x, C2 ¬y with C3 y, C2 ¬z with C3 z. So the graph has 21 edges.<br><br><b>1. Maximal clique</b><br>Nodes of one clause are never joined, so a clique has at most one node from each clause: the largest size is 3.<br>One clique of size 3: <b>{ ¬y from C1, ¬y from C2, ¬x from C3 }</b><br>¬y and ¬y are not opposites, and ¬y with ¬x are not opposites, so all three are joined.<br>The size 3 = number of clauses, so the formula is satisfiable.<br><br><b>2. Verify</b><br>The clique says ¬x = 1 and ¬y = 1, so <b>x = 0, y = 0</b>. z is free, take z = 0.<pre>C1 = 1 or 1 or 0 = 1\nC2 = 0 or 1 or 1 = 1\nC3 = 1 or 0 or 0 = 1\nresult = 1 and 1 and 1 = 1</pre>The formula is true, so the solution is right.<br><br>There are 12 cliques of size 3, and any one of them is a correct answer. For example { z, x, z } gives x = 1, z = 1. We checked them all by a program."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2024/2025",
   "meta": "Second term · 2 hours · 60 marks · CS212 · calculator allowed · Dr. Nora Niazy, Dr. Abas Rostom",
   "note": "Transcribed from two photos. No official key exists. The paper mixes i and I in the code of question 2, we write i everywhere. The points of the spanning tree figure have no names in the paper, so we gave them letters. True or False 7 is printed with extra words from another question.",
   "sections": [
    {
     "title": "Question 1 · Decide True or False",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "When dynamic programming is applied to a problem, it takes far less time as compared to other methods that don't take advantage of overlapping subproblems.",
       "a": 0,
       "why": "Dynamic programming solves each sub-problem just once and saves its answer in a table, so it avoids computing the same answer again (L9; older Greedy slides, Dynamic Programming).",
       "ow": [
        null,
        "The other methods compute the same subproblem many times. Reading a saved answer is much faster than solving it again."
       ]
      },
      {
       "type": "tf",
       "q": "The best case for linear search O ( n log n ).",
       "a": 1,
       "why": "The best case is when the item is at the first location: one comparison, O(1) (L1, Characteristics of Best Case).",
       "ow": [
        "Linear search never needs n log n. Even its worst case is only O(n), when the item is last or missing.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The worst case complexity of binary search using recursion O ( nlogn ).",
       "a": 1,
       "why": "The recursive binary search has T(n) = T(n/2) + 1, which gives O(log n) by the master theorem (L4, Recursive Binary Search Algorithm).",
       "ow": [
        "n log n comes from two calls and n work, as in merge sort. Binary search makes one call on half the array and constant work.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The quick sort algorithm divides the entire array into three sub arrays.",
       "a": 1,
       "why": "Quick sort partitions the array and calls itself twice to sort the two resulting sub arrays (L5, Quick Sort).",
       "ow": [
        "The pivot sits alone in its final place, but it is one element, not a third sub array to sort. The slides say two resulting subarrays.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "An O (log N) algorithm is slower than an O(N) algorithm.",
       "a": 1,
       "why": "log N grows much slower than N, so the O(log N) algorithm is faster: for N = 1000 it needs about 10 steps against 1000 (L2, Growth Orders table).",
       "ow": [
        "It is the other way round. In the growth table log n is the smallest order after the constant O(1).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A greedy algorithm can be used to solve all the dynamic programming problems.",
       "a": 1,
       "why": "Greedy makes one local choice and does not always give the optimal solution. The slides list problems, such as knapsack and TSP, where it is only an approximation (L7, Greedy Algorithms and Applications).",
       "ow": [
        "Greedy solves only some problems exactly (MST, shortest path, Huffman). For most others it gives a fast approximation, while dynamic programming gives the optimum.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Merge sort uses which of the following technique to implement sorting divide and conquer.",
       "a": 0,
       "why": "The sentence means: merge sort uses the divide and conquer technique. The slides say exactly that: merge sort is a sorting technique based on divide and conquer technique (L5, Merge Sort).",
       "ow": [
        null,
        "Merge sort divides the array into two halves, sorts each one, then combines them. These are the three steps of divide and conquer."
       ]
      },
      {
       "type": "tf",
       "q": "The worst-case complexity of selection sort O( n<sup>2</sup>).",
       "a": 0,
       "why": "Selection sort always makes n(n-1)/2 comparisons, whatever the order of the array, so its worst case is O(n^2) (L6, Selection Sort; Sheet 3 question 8.D).",
       "ow": [
        null,
        "The two nested loops always run in full, so the worst case cannot be smaller than n^2."
       ]
      },
      {
       "type": "tf",
       "q": "Binary search is a fast search algorithm with run-time complexity of O(log n).",
       "a": 0,
       "why": "This is the sentence of the slides word for word: binary search is a fast search algorithm with run-time complexity of O(log n) (L4, Binary Search).",
       "ow": [
        null,
        "Each comparison throws away half of the sorted array, so about log n comparisons are enough. It is not slower than that."
       ]
      },
      {
       "type": "tf",
       "q": "The worst-case complexity of bubble sort O(logn).",
       "a": 1,
       "why": "The average and worst case complexity of bubble sort are O(n^2) (L6, Bubble Sort).",
       "ow": [
        "log n is less than reading the array once. Bubble sort compares adjacent pairs in two nested loops.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks: A 5, B 5",
     "items": [
      {
       "type": "written",
       "q": "A) Describe Insertion Sort Pseudocode. (5 marks)",
       "ans": "<b>Idea:</b> insertion sort works like sorting playing cards in your hands. The array is split into a sorted part and an unsorted part. Values from the unsorted part are picked and placed at the correct position in the sorted part.<br><br><b>Pseudocode:</b><pre>Insertion-Sort(A)\nfor j = 2 to A.length\n  key = A[j]\n  i = j - 1\n  while i &gt; 0 and A[i] &gt; key\n    A[i + 1] = A[i]\n    i = i - 1\n  A[i + 1] = key</pre><b>Description:</b><br>(1) The first element alone is already sorted, so start from the second one.<br>(2) Pick the next element and call it key.<br>(3) Compare key with the elements of the sorted part, from right to left.<br>(4) Shift every element greater than key one place to the right.<br>(5) Insert key in the empty place.<br>(6) Repeat until the list is sorted.<br><br><b>Example:</b><pre>4 3 2 10\n3 4 2 10\n2 3 4 10\n2 3 4 10</pre><b>Complexity:</b> best O(n), already sorted. Worst O(n<sup>2</sup>). It is in place and stable (L6)."
      },
      {
       "type": "written",
       "q": "B) Calculate Step execution (SE) and big O for the following code: (5 marks)<pre>int x = 1;\nfor ( int i=1; i&lt;=n; i++ )\n{\n  sum = 1;\n  for ( int j=1; j&lt;=i; j++ )\n  {\n    x = i + j;\n    y = x + 3;\n  }\n}</pre>",
       "ans": "<b>Count each line (the lab method):</b><pre>int x = 1               1\nfor i = 1 to n          n + 1\nsum = 1                 n\nfor j = 1 to i          n(n+1)/2 + 1\nx = i + j               n(n+1)/2\ny = x + 3               n(n+1)/2</pre>The inner loop depends on i, so its body runs 1 + 2 + 3 + ... + n = n(n+1)/2 times.<br><br>SE = 1 + (n + 1) + n + [n(n+1)/2 + 1] + n(n+1)/2 + n(n+1)/2<br>SE = 3n(n+1)/2 + 2n + 3<br><b>SE = (3n<sup>2</sup> + 3n)/2 + 2n + 3 = (3n<sup>2</sup> + 7n + 6)/2</b><br><b>Big O = O(n<sup>2</sup>)</b><br><br>This is example 1 of Lab 2, with the same answer.<br><b>Note:</b> the lab adds the failed test of the inner loop only once (+1). An exact count adds it once for every i (+n), which gives (3n<sup>2</sup> + 9n + 4)/2. Write the lab form. The Big O is the same."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 marks: A 10, B 10",
     "items": [
      {
       "type": "written",
       "q": "A) Explain Binary search algorithm. (10 marks)",
       "ans": "<b>Definition:</b> binary search is a fast search algorithm with run-time complexity of O(log n). It works on the principle of divide and conquer. The data collection must be in sorted form. It repeatedly divides the search interval in half.<br><br><b>Steps:</b><br>(1) Set L = 0 and H = n - 1.<br>(2) If L &gt; H, the search ends: the item is not found.<br>(3) mid = L + (H - L) / 2, integer division.<br>(4) If A[mid] = key, return mid.<br>(5) If key &gt; A[mid], set L = mid + 1 (right half) and go to step 2.<br>(6) If key &lt; A[mid], set H = mid - 1 (left half) and go to step 2.<br><br><b>Pseudocode:</b><pre>Algorithm BSearch (A, n, key)\n{\n  Low = 0;  High = n - 1;\n  while Low &lt;= High do\n  {\n    Mid = (Low + High) / 2;\n    if key = A[Mid] then return Mid;\n    if key &lt; A[Mid] then High = Mid - 1;\n    else Low = Mid + 1;\n  }\n  return -1;   // not found\n}</pre><b>Example:</b> find 31<pre>index  0  1  2  3  4  5  6  7  8  9\nA     10 14 19 26 27 31 33 35 42 44\n\nLow High Mid A[Mid]\n0   9    4   27   31 &gt; 27, Low = 5\n5   9    7   35   31 &lt; 35, High = 6\n5   6    5   31   found at index 5</pre><b>Complexity:</b> best case O(1), the key is in the middle. Worst case O(log n), from T(n) = T(n/2) + 1. Space: O(1) for the loop version, O(log n) for the recursive version (L4)."
      },
      {
       "type": "written",
       "q": "B) Find A minimum spanning tree (MST) using greedy algorithm. (10 marks)<br>The figure has 6 points without names. We name them: P top left, Q top right, M and N the two points on the inner line (M is the left one), O bottom left, R bottom right.<br>Edges: P-Q 15, P-M 6, M-N 2, N-R 6, N-Q 5, P-O 7, M-O 4, O-R 8, Q-R 7.",
       "ans": "<b>Greedy method of the slides:</b> take the shortest edge first. Skip an edge if its two points are already connected (it would close a cycle). Stop at 6 - 1 = 5 edges.<pre>edge   weight   decision\nM-N    2        take\nM-O    4        take\nN-Q    5        take\nP-M    6        take\nN-R    6        take   (5 edges, stop)\nP-O    7        skip, cycle P M O\nQ-R    7        skip, cycle Q N R\nO-R    8        skip, cycle\nP-Q    15       skip, cycle</pre><b>MST:</b><pre>P --6-- M --2-- N --5-- Q\n        |       |\n        4       6\n        |       |\n        O       R</pre><b>Length = 2 + 4 + 5 + 6 + 6 = 23</b><br>(L8, minimum spanning tree using greedy algorithm)"
      }
     ]
    },
    {
     "title": "Question 4",
     "marks": "20 marks: A 5, B 5, C 10",
     "items": [
      {
       "type": "written",
       "q": "A) Describe Asymptotic Notation. (5 marks)",
       "ans": "The execution time of an algorithm depends on the instruction set, processor speed, disk I/O speed, etc. Hence we estimate the efficiency of an algorithm <b>asymptotically</b>: how its time grows with the input size n.<br><br><b>1. O Notation (Big Oh):</b> the upper bound. It measures the worst case time complexity, the longest amount of time an algorithm can possibly take.<br><b>2. Ω Notation (Omega):</b> the lower bound. It measures the best case time complexity.<br><b>3. θ Notation (Theta):</b> the lower bound and the upper bound together.<br><br><b>Example, linear search:</b> best case Ω(1), the key is the first element. Worst case O(n), the key is last or not found.<br><br><b>Big Oh rules:</b> drop the lower-order terms and drop the constant factors, so 2n<sup>2</sup> + 2n + 1 is O(n<sup>2</sup>).<br><b>Common orders, from fast to slow:</b> O(1), O(log n), O(n), O(n log n), O(n<sup>2</sup>), O(n<sup>3</sup>), O(2<sup>n</sup>) (L1, Asymptotic Notations; L2, Big-Oh Rules)."
      },
      {
       "type": "written",
       "q": "B) Construct Shortest path using Dijkstra's Algorithm. (5 marks)<br>Start point A, end point k. Edges of the graph (undirected): A-d 5, A-b 6, d-f 10, d-b 13, d-c 8, b-c 4, f-c 14, f-k 3, c-k 7.",
       "ans": "<b>Start:</b> weight of A = 0, all other points = ∞. In each step choose the point with the least weight and try to reduce the weight of its neighbours.<pre>choose   new weights\nA (0)    d = 0+5 = 5      b = 0+6 = 6\nd (5)    f = 5+10 = 15    c = 5+8 = 13\n         b: 5+13 = 18 &gt; 6, stays 6\nb (6)    c: 6+4 = 10 &lt; 13, c = 10\nc (10)   k = 10+7 = 17\n         f: 10+14 = 24 &gt; 15, stays 15\nf (15)   k: 15+3 = 18 &gt; 17, stays 17\nk (17)   end</pre><b>Table of previous points:</b><pre>point      A   b   c        d   f   k\nfrom       -   A   d, b     A   d   c\nweight     0   6   10       5   15  17</pre>(c came first from d, then b replaced it.)<br>Go back from k: k ← c ← b ← A.<br><b>Shortest path: A → b → c → k, length 6 + 4 + 7 = 17</b> (L8, Dijkstra’s Algorithm)<br>The paper does not name the start and the end. We took the left point and the right point, as in the slides."
      },
      {
       "type": "written",
       "q": "C) Apply the Breadth first search (BFS) Algorithm by consider the follwing graph. (10 marks)<br>Directed edges: A→B, A→C, C→B, C→E, C→F, D→B, D→E, D→G, E→G, F→D, F→H, G→H.",
       "ans": "<b>Method:</b> put the start node A in a queue (FIFO). Take the front node out, visit it, and add its neighbours that were not added before, in alphabetical order.<br><br><b>Neighbours (follow the arrows):</b><pre>A: B, C\nB: none\nC: B, E, F\nD: B, E, G\nE: G\nF: D, H\nG: H\nH: none</pre><b>Queue:</b><pre>queue     visit   add\nA         A       B C\nB C       B       nothing\nC         C       E F   (B is old)\nE F       E       G\nF G       F       D H\nG D H     G       nothing (H is old)\nD H       D       nothing\nH         H       nothing</pre><b>Visiting order: A B C E F G D H</b><br><br><b>BFS tree:</b><pre>level 0:  A\nlevel 1:  B   C      (children of A)\nlevel 2:  E   F      (children of C)\nlevel 3:  G          (child of E)\n          D   H      (children of F)</pre>This is the graph of the BFS slides, with the same order (L8, Breadth first search)."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024",
   "meta": "Spring term · 2 hours · 60 marks · CS212 · calculator allowed · Dr. Nora Niazy, Dr. Abas Rostom",
   "note": "Transcribed from two scans of the same paper. No official key exists. The figures are written as lists of edges. The paper does not name the start and end points of the Dijkstra question. MCQ 6, 8 and 10 are not exact questions, and the reason for our choice is in each answer.",
   "sections": [
    {
     "title": "Question 1 A · Choose the correct answer",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "What is the best case for linear search",
       "o": [
        "Upper-bound",
        "Lower-bound",
        "Adversary",
        "Problem reduction"
       ],
       "a": 1,
       "why": "In the best case analysis we calculate the lower bound on the running time of an algorithm. For linear search it happens when the item is at the first location, one comparison (L1, Characteristics of Best Case).",
       "ow": [
        "The upper bound belongs to the worst case: the item is last or not in the list, O(n).",
        null,
        "An adversary argument is a way to prove that a problem needs at least some amount of work. It is not a case of linear search.",
        "Problem reduction means turning one problem into another one that we can solve. It is not a running time case."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following sorting algorithms is the fastest for sorting small arrays?",
       "o": [
        "Quick sort",
        "Shell sort",
        "Insertion sort",
        "Heap sort"
       ],
       "a": 2,
       "why": "Insertion sort has very little overhead, so it wins on small arrays. The slides even improve quick sort by switching to insertion sort on small sub files (L5, Analysis of Quicksort) and call it the best elementary sorting algorithm (L6).",
       "ow": [
        "Quick sort wins on large arrays. On small ones its recursive calls and partitioning cost more than they save.",
        "Shell sort is made for medium arrays: it runs insertion sort with several gaps, which is extra work on a small one ‡.",
        null,
        "Heap sort must build a heap first. This pays only when n is large ‡."
       ]
      },
      {
       "type": "mcq",
       "q": "The Breadth First Search traversal of a graph will result into",
       "o": [
        "Linked List",
        "Tree",
        "Graph with back edges",
        "Arrays"
       ],
       "a": 1,
       "why": "Every node is reached once, from one parent, so the edges used by BFS form a tree. The slides draw it with A at the top (L8, Breadth first search).",
       "ow": [
        "A linked list has one next node only. In BFS a node such as A can have more than one child.",
        null,
        "Back edges close cycles. BFS skips a node that was already visited, so no cycle appears.",
        "An array or a queue may store the nodes during the work, but the result of the traversal is a tree."
       ]
      },
      {
       "type": "mcq",
       "q": "Which method is practical to perform a single search in an unsorted list of elements?",
       "o": [
        "Sequential search",
        "Bubble sort",
        "Horspool's method of string matching",
        "Brute force method of string matching"
       ],
       "a": 0,
       "why": "For one search in an unsorted list we check the items one by one, O(n). Sorting first would cost more than the search itself (L4, Linear Search).",
       "ow": [
        null,
        "Bubble sort is a sorting method, not a search, and it costs O(n^2) before you even start searching.",
        "Horspool looks for a pattern inside a text string. It is not for finding one element in a list.",
        "It also looks for a pattern inside a text, character by character, not for a value in a list."
       ]
      },
      {
       "type": "mcq",
       "q": "Which algorithm finds the solution for the single-source shortest path problem for a tree?",
       "o": [
        "Prim's",
        "Dijkstra's",
        "Kruskal's",
        "Huffman code"
       ],
       "a": 1,
       "why": "Dijkstra's algorithm finds the shortest path from one start point to the other points (L8, Dijkstra; L7 lists single-source shortest paths). It works on a tree too, since a tree is a graph.",
       "ow": [
        "Prim's builds a minimum spanning tree from a start node. It minimizes the total weight, not the path to each node.",
        null,
        "Kruskal's also builds a minimum spanning tree, by taking the shortest edges first.",
        "Huffman code gives short binary codes to frequent letters. It has nothing to do with paths."
       ]
      },
      {
       "type": "mcq",
       "q": "The basic operation of the ___ algorithm is the comparison between the element and the array given.",
       "o": [
        "Binary search",
        "Greedy",
        "Brute force",
        "Insertion sort"
       ],
       "a": 0,
       "why": "Binary search repeats one operation: compare the wanted element with the middle element of the given array (L4, Binary Search).",
       "ow": [
        null,
        "Greedy is a general strategy: its operation is making the best local choice, not comparing one key with an array.",
        "Brute force is a general strategy too: try all the possibilities. It has no single fixed basic operation.",
        "The closest one, but insertion sort compares elements of the array with each other in order to move them. Here one given element is compared with the array."
       ]
      },
      {
       "type": "mcq",
       "q": "Dijkstra's Algorithm is the prime example for ___________",
       "o": [
        "Greedy algorithm",
        "Branch and bound",
        "Back tracking",
        "Dynamic programming"
       ],
       "a": 0,
       "why": "In every step Dijkstra takes the point with the least weight now and never changes that choice. Single-source shortest paths is on the slide list of greedy applications (L7, Applications of the Greedy Strategy).",
       "ow": [
        null,
        "Branch and bound explores a tree of partial solutions and cuts branches by a bound. Dijkstra has no branches.",
        "Backtracking goes back to change a choice. A point chosen by Dijkstra is final.",
        "Dynamic programming fills a table for all subproblems. Here one locally best point is chosen in each step."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following sorting algorithms is the fastest",
       "o": [
        "Merge sort",
        "Quick sort",
        "Insertion sort",
        "Shell sort"
       ],
       "a": 1,
       "why": "Quick sort has average case O(n log n), sorts without a second array, and is very fast in practice (L5, Analysis of Quicksort). This is the answer the course wants. Its worst case is O(n^2), so fastest here means on average.",
       "ow": [
        "Also O(n log n), and better in the worst case, but it needs an extra array of n elements and copying, so it is usually slower in practice.",
        null,
        "Insertion sort is O(n^2) on average. It is fast only on small or nearly sorted arrays.",
        "Shell sort improves insertion sort but is still slower than quick sort on large arrays ‡."
       ]
      },
      {
       "type": "mcq",
       "q": "In algorithm visualization of bubble sort algorithm, the non-linear curve of the sorted elements is close to ___.",
       "o": [
        "3n",
        "n<sup>3</sup>",
        "2n",
        "n<sup>2</sup>"
       ],
       "a": 3,
       "why": "Bubble sort takes O(n^2) in the average and the worst case, so its curve is close to n^2 (L6, Bubble Sort).",
       "ow": [
        "3n is a straight line. The question says non-linear, so it is out.",
        "n^3 needs three nested loops, as in matrix multiplication. Bubble sort has two.",
        "2n is a straight line too, and it is far below the real number of comparisons.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The travelling salesman problem can be solved using ___________",
       "o": [
        "A spanning tree",
        "A minimum spanning trees",
        "Bellman - Ford algorithm",
        "DFS traversal"
       ],
       "a": 1,
       "why": "The best of the four: walking around a minimum spanning tree gives an approximate tour for the salesman ‡. The slides list TSP as an approximation of the greedy strategy (L7) and solve it by the reduced matrix, which is not in the options.",
       "ow": [
        "Any spanning tree joins the cities, but its edges may be long. The minimum one is needed to keep the tour short.",
        null,
        "Bellman-Ford finds shortest paths from one source. The salesman needs a closed tour that visits every city once.",
        "DFS alone gives a visiting order that ignores the distances, so it does not look for a short tour."
       ]
      }
     ]
    },
    {
     "title": "Question 1 B · Decide True or False",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "A greedy algorithm can be used to solve all the dynamic programming problems.",
       "a": 1,
       "why": "Greedy makes one local choice and does not always give the optimal solution. The slides list problems, such as knapsack and TSP, where it is only an approximation (L7, Greedy Algorithms and Applications).",
       "ow": [
        "Greedy solves only some problems exactly (MST, shortest path, Huffman). For most others it gives a fast approximation, while dynamic programming gives the optimum.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Quick sort is the fastest sorting algorithms.",
       "a": 0,
       "why": "The course answer is True: quick sort has average O(n log n) and is quite efficient for large-sized data sets (L5), and the same paper asks for the fastest sort in MCQ 8 with quick sort as the answer. Be careful: its worst case is O(n^2), so this is about the average case.",
       "ow": [
        null,
        "You could say False because of the O(n^2) worst case, where merge sort is better. The course treats quick sort as the fastest in practice."
       ]
      },
      {
       "type": "tf",
       "q": "The best case for linear search algorithm O(1).",
       "a": 0,
       "why": "The best case is when the item is present at the first location: one comparison, so O(1) (L1, Characteristics of Best Case).",
       "ow": [
        null,
        "O(n) is the worst case. In the best case the number of comparisons does not depend on n."
       ]
      },
      {
       "type": "tf",
       "q": "Dijkstra's Algorithm is used to solve Single source shortest path problems.",
       "a": 0,
       "why": "It finds the shortest path from one starting point to the other points (L8, Dijkstra’s Algorithm; L7 names single-source shortest path).",
       "ow": [
        null,
        "The algorithm has exactly one starting point with weight 0, and all the others start with ∞. That is the single source."
       ]
      },
      {
       "type": "tf",
       "q": "An O(log N) algorithm is slower than an O(N) algorithm.",
       "a": 1,
       "why": "log N grows much slower than N, so the O(log N) algorithm is faster: for N = 1000 it needs about 10 steps against 1000 (L2, Growth Orders table).",
       "ow": [
        "It is the other way round. In the growth table log n is the smallest order after the constant O(1).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The largest value in a binary search tree is always stored at the right most node of the tree.",
       "a": 0,
       "why": "In a binary search tree larger values go to the right, so going right until there is no right child ends at the largest value ‡ (from the Data Structures course).",
       "ow": [
        null,
        "The smallest value is the one at the left most node. Nothing can be larger than the right most node, or it would be to its right."
       ]
      },
      {
       "type": "tf",
       "q": "Average case running time of Bubble sort is O(n log n).",
       "a": 1,
       "why": "The average and the worst case complexity of bubble sort are both O(n^2) (L6, Bubble Sort).",
       "ow": [
        "O(n log n) is the order of merge sort and of the average case of quick sort. Bubble sort compares adjacent pairs in two nested loops.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Binary search is always faster than linear search.",
       "a": 1,
       "why": "Not always. Binary search needs a sorted array, and if the key is the first element linear search finds it in one comparison, O(1) (L1, best case; L4).",
       "ow": [
        "The word always makes it wrong: with unsorted data, a very small list or a key at the start, linear search wins.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The worst case complexity of selection sort O(n<sup>2</sup>).",
       "a": 0,
       "why": "Selection sort always makes n(n-1)/2 comparisons, whatever the order of the array, so its worst case is O(n^2) (L6, Selection Sort; Sheet 3 question 8.D).",
       "ow": [
        null,
        "The two nested loops always run in full, so the worst case cannot be smaller than n^2."
       ]
      },
      {
       "type": "tf",
       "q": "Binary search is a fast search algorithm with run-time complexity of O(log n).",
       "a": 0,
       "why": "This is the sentence of the slides word for word: binary search is a fast search algorithm with run-time complexity of O(log n) (L4, Binary Search).",
       "ow": [
        null,
        "Each comparison throws away half of the sorted array, so about log n comparisons are enough. It is not slower than that."
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "15 marks: A 5, B 10",
     "items": [
      {
       "type": "written",
       "q": "A) Describe Selection algorithm. (5 marks)",
       "ans": "<b>Idea:</b> the smallest element is selected from the unsorted array and swapped with the leftmost element, and that element becomes a part of the sorted array. This continues, moving the boundary of the unsorted array by one element to the right.<br><br><b>Algorithm:</b><br>Step 1: Set MIN to location 0.<br>Step 2: Search the minimum element in the list.<br>Step 3: Swap with value at location MIN.<br>Step 4: Increment MIN to point to next element.<br>Step 5: Repeat until list is sorted.<br><br><b>Pseudocode:</b><pre>procedure selection sort\n  list : array of items\n  n    : size of list\n  for i = 1 to n - 1\n    min = i\n    for j = i+1 to n\n      if list[j] &lt; list[min] then\n        min = j\n      end if\n    end for\n    if min != i then\n      swap list[min] and list[i]\n    end if\n  end for\nend procedure</pre><b>Example (Lab 4):</b><pre>7 4 5 9 8 2 1\n1 4 5 9 8 2 7\n1 2 5 9 8 4 7\n1 2 4 9 8 5 7\n1 2 4 5 8 9 7\n1 2 4 5 7 9 8\n1 2 4 5 7 8 9</pre><b>Complexity:</b> O(n<sup>2</sup>) in the best, average and worst case. It is not suitable for large data sets (L6)."
      },
      {
       "type": "written",
       "q": "B) Find Minimum Distance of a salesman problem to visit Cities A,B,C,D,E and the distance(in KM) between the Cities as follows: (10 marks)<pre>     A   B   C   D   E\nA    -   7   6   8   4\nB    7   -   8   5   6\nC    6   8   -   9   7\nD    8   5   9   -   8\nE    4   6   7   8   -</pre>",
       "ans": "<b>Step 1. Row minimization:</b> subtract the smallest number of each row (4, 5, 6, 5, 4).<pre>     A   B   C   D   E\nA    -   3   2   4   0\nB    2   -   3   0   1\nC    0   2   -   3   1\nD    3   0   4   -   3\nE    0   2   3   4   -</pre><b>Step 2. Column minimization:</b> only column C has no zero. Subtract 2 from it. In brackets: the penalty of each zero = smallest in its row + smallest in its column.<pre>     A     B     C     D     E\nA    -     3    0(1)   4    0(1)\nB    2     -     1    0(4)   1\nC   0(1)   2     -     3     1\nD    3    0(4)   2     -     3\nE   0(1)   2     1     4     -</pre>Largest penalty 4 (two of them, take B-D as in the slides). <b>Choose B to D.</b> Remove row B and column D, and close D to B.<br><br><b>Step 3.</b> Row D is 3 - 2 3: subtract 2. Then column B has no zero: subtract 2.<pre>     A     B     C     E\nA    -     1    0(0)  0(1)\nC   0(0)  0(0)   -     1\nD    1     -    0(1)   1\nE   0(0)  0(0)   1     -</pre>Largest penalty 1 (a tie, take A-E as in the slides). <b>Choose A to E.</b> Remove row A and column E, and close E to A.<br><br><b>Step 4.</b><pre>     A     B     C\nC   0(1)  0(0)   -\nD    1     -    0(2)\nE    -    0(1)   1</pre><b>Choose D to C</b> (penalty 2). Remove row D and column C.<br><br><b>Step 5.</b><pre>     A   B\nC    0   0\nE    -   0</pre>E can go only to B: <b>choose E to B</b>. The last one is <b>C to A</b>.<br><br><b>Route:</b> A → E → B → D → C → A<br><b>Minimum distance = 4 + 6 + 5 + 9 + 6 = 30 KM</b><br><br>We checked all 24 routes by a program: 30 is the minimum. The reverse route A, C, D, B, E, A is the same length. (L7, the solved slide example has this same table.)"
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "10 marks: A 5, B 5",
     "items": [
      {
       "type": "written",
       "q": "A) Explain Linear search Pseudocode. (5 marks)",
       "ans": "<b>Linear search</b> is a very simple search algorithm. A sequential search is made over all items one by one. Every item is checked: if a match is found, that item is returned, otherwise the search continues till the end of the data collection.<br><br><b>Pseudocode:</b><pre>procedure linear_search (list, value)\n  for each item in the list\n    if match item == value\n      return the item's location\n    end if\n  end for\nend procedure</pre><b>Explanation:</b><br>(1) The procedure takes a list and the value we want.<br>(2) The for loop takes the items one by one from the first to the last.<br>(3) If the item equals the value, return its location and stop.<br>(4) If the loop ends without a match, the value is not in the list.<br><br><b>Complexity:</b> best case O(1), the item is the first one. Worst case O(n), it is the last one or not in the list. The list does not have to be sorted.<br><b>Example:</b> 10 50 30 70 80 60 20 90 40, find 20: compare 10, 50, 30, 70, 80, 60, 20, found at index 6 (counting from 0) after 7 comparisons (Lab 2)."
      },
      {
       "type": "written",
       "q": "B) Find minimum spanning tree using greedy algorithm. (5 marks)<br>The figure has 6 points: x, s, y, z, r, k. Edges: x-s 12, x-y 11, x-r 8, y-r 5, r-k 4, k-s 6, k-z 8, s-z 11, y-z 10.",
       "ans": "<b>Greedy method:</b> take the shortest edge first and skip any edge that closes a cycle. 6 points need 5 edges.<pre>edge   weight   decision\nr-k    4        take\ny-r    5        take\nk-s    6        take\nx-r    8        take\nk-z    8        take   (5 edges, stop)\ny-z    10       skip, cycle\nx-y    11       skip, cycle\ns-z    11       skip, cycle\nx-s    12       skip, cycle</pre><b>MST:</b><pre>x --8-- r --4-- k --6-- s\n        |       |\n        5       8\n        |       |\n        y       z</pre><b>Length = 4 + 5 + 6 + 8 + 8 = 31</b><br>(L8, minimum spanning tree using greedy algorithm)"
      }
     ]
    },
    {
     "title": "Question 4",
     "marks": "15 marks: A 10, B 5",
     "items": [
      {
       "type": "written",
       "q": "A) Apply the Breadth first search. (10 marks)<br>Directed edges: A→B, A→C, C→B, C→E, C→F, D→B, E→G, F→D, F→H, G→H.",
       "ans": "<b>Method:</b> put the start node A in a queue (FIFO). Take the front node out, visit it, and add its neighbours that were not added before, in alphabetical order.<br><br><b>Neighbours (follow the arrows):</b><pre>A: B, C\nB: none\nC: B, E, F\nD: B\nE: G\nF: D, H\nG: H\nH: none</pre><b>Queue:</b><pre>queue     visit   add\nA         A       B C\nB C       B       nothing\nC         C       E F   (B is old)\nE F       E       G\nF G       F       D H\nG D H     G       nothing (H is old)\nD H       D       nothing\nH         H       nothing</pre><b>Visiting order: A B C E F G D H</b><br><br><b>BFS tree:</b><pre>level 0:  A\nlevel 1:  B   C      (children of A)\nlevel 2:  E   F      (children of C)\nlevel 3:  G          (child of E)\n          D   H      (children of F)</pre>It is the graph of the BFS slides without the edges D→E and D→G. They would not change the order, because E and G are visited before D (L8, Breadth first search)."
      },
      {
       "type": "written",
       "q": "B) Construct Shortest path using Dijkstra's Algorithm. (5 marks)<br>Start point X, end point F. Edges of the graph (undirected): X-Y 2, X-Z 6, Y-V 5, Z-V 8, V-K 15, V-S 10, K-S 6, K-F 6, S-F 2.",
       "ans": "<b>Start:</b> weight of X = 0, all other points = ∞. In each step choose the point with the least weight and try to reduce the weight of its neighbours.<pre>choose   new weights\nX (0)    Y = 0+2 = 2      Z = 0+6 = 6\nY (2)    V = 2+5 = 7\nZ (6)    V: 6+8 = 14 &gt; 7, stays 7\nV (7)    K = 7+15 = 22    S = 7+10 = 17\nS (17)   F = 17+2 = 19\n         K: 17+6 = 23 &gt; 22, stays 22\nF (19)   K: 19+6 = 25 &gt; 22, stays 22\nK (22)   end</pre><b>Table of previous points:</b><pre>point      X   Y   Z   V   K   S   F\nfrom       -   X   X   Y   V   V   S\nweight     0   2   6   7   22  17  19</pre>Go back from F: F ← S ← V ← Y ← X.<br><b>Shortest path: X → Y → V → S → F, length 2 + 5 + 10 + 2 = 19</b> (L8, Dijkstra’s Algorithm)<br>The paper does not name the start and the end. We took the left point and the right point, as in the slides."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024 · CS205",
   "meta": "Spring term · 2 hours · 50 marks · CS205, Analysis and Design of Algorithms · calculator allowed · Dr. Nora Niazy, Dr. Abas Rostom",
   "note": "Transcribed from a scan that is named summer 2023, but the paper itself prints 2023-2024, Spring term. No official key exists. The figures are written as lists of edges. MCQ 6 and 9 are not exact questions, and the reason for our choice is in each answer.",
   "sections": [
    {
     "title": "Question 1 A · Choose the correct answer",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "Which of the following searching algorithm is fastest",
       "o": [
        "binary search",
        "linear search",
        "jump search",
        "all are equally fast"
       ],
       "a": 0,
       "why": "Binary search is a fast search algorithm with O(log n), the smallest order of the three. It needs a sorted array (L4, Binary Search).",
       "ow": [
        null,
        "Linear search is O(n): it checks the items one by one.",
        "Jump search moves in blocks of size √n and takes O(√n), which is slower than O(log n) ‡.",
        "Their orders are different: O(log n), O(√n) and O(n) are not equal."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following searching algorithm is fastest when the input array is not sorted but has uniformly distributed values",
       "o": [
        "linear search",
        "jump search",
        "interpolation search",
        "binary search"
       ],
       "a": 0,
       "why": "The key words are: not sorted. Linear search is the only one of the four that works on an unsorted array (L4). The words uniformly distributed are there to pull you to interpolation search.",
       "ow": [
        null,
        "Jump search jumps over blocks and trusts the order of the values, so it needs a sorted array ‡.",
        "Interpolation search is the best for uniformly distributed values, but only if the array is sorted ‡.",
        "Binary search throws away half of the array after a comparison. In an unsorted array this can throw away the answer."
       ]
      },
      {
       "type": "mcq",
       "q": "____ is the maximum amount of time an algorithm takes to execute a specific set of inputs.",
       "o": [
        "Running time",
        "Average case time complexity.",
        "Worst case time complexity.",
        "Best case time complexity"
       ],
       "a": 2,
       "why": "Worst case: the maximum time required for program execution, the case that causes the maximum number of operations (L1, Characteristics of Worst Case).",
       "ow": [
        "Running time is the general word for the time taken. It does not say maximum.",
        "The average case takes all possible inputs and computes the average of their times.",
        null,
        "The best case is the opposite: the minimum number of operations."
       ]
      },
      {
       "type": "mcq",
       "q": "Which method is practical to perform a single search in an unsorted list of elements?",
       "o": [
        "Sequential search",
        "Bubble sort",
        "Horspool's method of string matching",
        "Brute force method of string matching"
       ],
       "a": 0,
       "why": "For one search in an unsorted list we check the items one by one, O(n). Sorting first would cost more than the search itself (L4, Linear Search).",
       "ow": [
        null,
        "Bubble sort is a sorting method, not a search, and it costs O(n^2) before you even start searching.",
        "Horspool looks for a pattern inside a text string. It is not for finding one element in a list.",
        "It also looks for a pattern inside a text, character by character, not for a value in a list."
       ]
      },
      {
       "type": "mcq",
       "q": "Which algorithm finds the solution for the single-source shortest path problem for a tree",
       "o": [
        "Prim's",
        "Dijkstra's",
        "Kruskal's",
        "Huffman code"
       ],
       "a": 1,
       "why": "Dijkstra's algorithm finds the shortest path from one start point to the other points (L8, Dijkstra; L7 lists single-source shortest paths). It works on a tree too, since a tree is a graph.",
       "ow": [
        "Prim's builds a minimum spanning tree from a start node. It minimizes the total weight, not the path to each node.",
        null,
        "Kruskal's also builds a minimum spanning tree, by taking the shortest edges first.",
        "Huffman code gives short binary codes to frequent letters. It has nothing to do with paths."
       ]
      },
      {
       "type": "mcq",
       "q": "The basic operation of the ___ algorithm is the comparison between the element and the array given.",
       "o": [
        "Binary search",
        "Greedy",
        "Brute force",
        "Insertion sort"
       ],
       "a": 0,
       "why": "Binary search repeats one operation: compare the wanted element with the middle element of the given array (L4, Binary Search).",
       "ow": [
        null,
        "Greedy is a general strategy: its operation is making the best local choice, not comparing one key with an array.",
        "Brute force is a general strategy too: try all the possibilities. It has no single fixed basic operation.",
        "The closest one, but insertion sort compares elements of the array with each other in order to move them. Here one given element is compared with the array."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the worst-case complexity of selection sort?",
       "o": [
        "O(n log n)",
        "O(log n)",
        "O(n)",
        "O(n<sup>2</sup>)"
       ],
       "a": 3,
       "why": "Selection sort searches the whole unsorted part in every pass: n(n-1)/2 comparisons, O(n^2) (L6, Selection Sort).",
       "ow": [
        "This is the order of merge sort. Selection sort has two nested loops and does not divide the array.",
        "This is the order of binary search. No sort can finish without looking at every element.",
        "One pass alone costs O(n), and there are n - 1 passes.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What describes a set of well-defined instructions used to accomplish a particular software function?",
       "o": [
        "Algorithm",
        "Protocol",
        "Interface",
        "Framework"
       ],
       "a": 0,
       "why": "An algorithm is a step-by-step procedure which defines a set of instructions to be executed in a certain order to get the desired output (L1, definition).",
       "ow": [
        null,
        "A protocol is a set of rules for communication between devices or programs, such as HTTP.",
        "An interface is the point where a user or a program deals with another one. It shows what can be called, not the steps.",
        "A framework is ready code and structure on which programs are built. It is not one procedure."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following sorting algorithms is the fastest",
       "o": [
        "Merge sort",
        "Quick sort",
        "Insertion sort",
        "Shell sort"
       ],
       "a": 1,
       "why": "Quick sort has average case O(n log n), sorts without a second array, and is very fast in practice (L5, Analysis of Quicksort). This is the answer the course wants. Its worst case is O(n^2), so fastest here means on average.",
       "ow": [
        "Also O(n log n), and better in the worst case, but it needs an extra array of n elements and copying, so it is usually slower in practice.",
        null,
        "Insertion sort is O(n^2) on average. It is fast only on small or nearly sorted arrays.",
        "Shell sort improves insertion sort but is still slower than quick sort on large arrays ‡."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is not an application of binary search",
       "o": [
        "To search in unordered list",
        "Debugging",
        "Union of intervals",
        "To find the lower/upper bound in an ordered sequence"
       ],
       "a": 0,
       "why": "For binary search to work, the data collection must be in sorted form. An unordered list is exactly where it cannot be used (L4, How Binary Search Works).",
       "ow": [
        null,
        "It is an application: halve the code or the versions again and again until the faulty part is found ‡.",
        "It is an application: the intervals are ordered by their ends, then binary search finds where a new one fits ‡.",
        "It is an application: the sequence is ordered, so halving finds the first or the last position of a value."
       ]
      }
     ]
    },
    {
     "title": "Question 1 B · Decide True or False",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "The quick sort algorithm divide the entire array into three sub arrays.",
       "a": 1,
       "why": "Quick sort partitions the array and calls itself twice to sort the two resulting sub arrays (L5, Quick Sort).",
       "ow": [
        "The pivot sits alone in its final place, but it is one element, not a third sub array to sort. The slides say two resulting subarrays.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Quick sort follows Divide-and-Conquer strategy.",
       "a": 0,
       "why": "Quick sort is in the list of divide and conquer applications: it partitions the array, then sorts the two parts recursively (L3, Applications; L5).",
       "ow": [
        null,
        "It is not greedy and not dynamic programming: the two parts are independent and are solved by recursion."
       ]
      },
      {
       "type": "tf",
       "q": "An O(log N) algorithm is slower than an O(N) algorithm.",
       "a": 1,
       "why": "log N grows much slower than N, so the O(log N) algorithm is faster: for N = 1000 it needs about 10 steps against 1000 (L2, Growth Orders table).",
       "ow": [
        "It is the other way round. In the growth table log n is the smallest order after the constant O(1).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Binary search can be used in an insertion sort algorithm to reduce the number of comparisons.",
       "a": 0,
       "why": "The left part of insertion sort is already sorted, so binary search can find the place of the new element with about log n comparisons instead of n ‡. The shifting still costs O(n), so the sort stays O(n^2) (L4 and L6).",
       "ow": [
        null,
        "Binary search needs sorted data, and the left part of insertion sort is sorted in every pass, so the condition is met."
       ]
      },
      {
       "type": "tf",
       "q": "Average case running time of Bubble sort is O(n log n).",
       "a": 1,
       "why": "The average and the worst case complexity of bubble sort are both O(n^2) (L6, Bubble Sort).",
       "ow": [
        "O(n log n) is the order of merge sort and of the average case of quick sort. Bubble sort compares adjacent pairs in two nested loops.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Binary search is always faster than linear search.",
       "a": 1,
       "why": "Not always. Binary search needs a sorted array, and if the key is the first element linear search finds it in one comparison, O(1) (L1, best case; L4).",
       "ow": [
        "The word always makes it wrong: with unsorted data, a very small list or a key at the start, linear search wins.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "the worst case complexity of selection sort O(n<sup>2</sup>).",
       "a": 0,
       "why": "Selection sort always makes n(n-1)/2 comparisons, whatever the order of the array, so its worst case is O(n^2) (L6, Selection Sort; Sheet 3 question 8.D).",
       "ow": [
        null,
        "The two nested loops always run in full, so the worst case cannot be smaller than n^2."
       ]
      },
      {
       "type": "tf",
       "q": "the average case time complexity of binary search using recursion O(logn).",
       "a": 0,
       "why": "Recursive binary search has T(n) = T(n/2) + 1, which gives O(log n) by the master theorem, on average and in the worst case (L4, Recursive Binary Search).",
       "ow": [
        null,
        "Recursion changes the space to O(log n), not the time. Only the best case is smaller: O(1)."
       ]
      },
      {
       "type": "tf",
       "q": "Quick sort is a greedy algorithm.",
       "a": 1,
       "why": "Quick sort is a divide and conquer algorithm: partition, then sort the two sub arrays recursively (L3, Applications).",
       "ow": [
        "Greedy algorithms are for optimization problems, such as MST, shortest paths and Huffman codes. Sorting by partition has no locally best choice.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A greedy algorithm can be used to solve all the dynamic programming problems.",
       "a": 1,
       "why": "Greedy makes one local choice and does not always give the optimal solution. The slides list problems, such as knapsack and TSP, where it is only an approximation (L7, Greedy Algorithms and Applications).",
       "ow": [
        "Greedy solves only some problems exactly (MST, shortest path, Huffman). For most others it gives a fast approximation, while dynamic programming gives the optimum.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks: A 5, B 5",
     "items": [
      {
       "type": "written",
       "q": "A) Describe Bubble Sort Pseudocode. (5 marks)",
       "ans": "<b>Idea:</b> bubble sort is a comparison-based algorithm in which each pair of adjacent elements is compared, and the elements are swapped if they are not in order. After each iteration the largest value moves to the end of the list.<br><br><b>Pseudocode:</b><pre>procedure bubbleSort( list : array of items )\n  loop = list.count\n  for i = 0 to loop-1 do:\n    swapped = false\n    for j = 0 to loop-2 do:\n      if list[j] &gt; list[j+1] then\n        swap( list[j], list[j+1] )\n        swapped = true\n      end if\n    end for\n    if (not swapped) then\n      break\n    end if\n  end for\n  return list\nend procedure</pre><b>Description:</b><br>(1) The outer loop repeats the passes.<br>(2) The inner loop compares each pair of neighbours and swaps them if the left one is greater.<br>(3) swapped tells us if any swap happened. No swap in a pass means the list is sorted, so stop.<br><br><b>Example</b> (after each pass):<pre>14 33 27 35 10\n14 27 33 10 35\n14 27 10 33 35\n14 10 27 33 35\n10 14 27 33 35</pre><b>Complexity:</b> average and worst case O(n<sup>2</sup>). It is not suitable for large data sets. With the swapped flag the best case is O(n) ‡.<br>(The handout writes j up to loop-1; the last pair is at loop-2, so we wrote that.) (L6)"
      },
      {
       "type": "written",
       "q": "B) Find Minimum Distance of a salesman problem to visit Cities A,B,C,D,E and the distance(in KM) between the Cities as follows: (5 marks)<pre>     A   B   C   D   E\nA    -   7   6   8   4\nB    7   -   8   5   6\nC    6   8   -   9   7\nD    8   5   9   -   8\nE    4   6   7   8   -</pre>",
       "ans": "<b>Step 1. Row minimization:</b> subtract the smallest number of each row (4, 5, 6, 5, 4).<pre>     A   B   C   D   E\nA    -   3   2   4   0\nB    2   -   3   0   1\nC    0   2   -   3   1\nD    3   0   4   -   3\nE    0   2   3   4   -</pre><b>Step 2. Column minimization:</b> only column C has no zero. Subtract 2 from it. In brackets: the penalty of each zero = smallest in its row + smallest in its column.<pre>     A     B     C     D     E\nA    -     3    0(1)   4    0(1)\nB    2     -     1    0(4)   1\nC   0(1)   2     -     3     1\nD    3    0(4)   2     -     3\nE   0(1)   2     1     4     -</pre>Largest penalty 4 (two of them, take B-D as in the slides). <b>Choose B to D.</b> Remove row B and column D, and close D to B.<br><br><b>Step 3.</b> Row D is 3 - 2 3: subtract 2. Then column B has no zero: subtract 2.<pre>     A     B     C     E\nA    -     1    0(0)  0(1)\nC   0(0)  0(0)   -     1\nD    1     -    0(1)   1\nE   0(0)  0(0)   1     -</pre>Largest penalty 1 (a tie, take A-E as in the slides). <b>Choose A to E.</b> Remove row A and column E, and close E to A.<br><br><b>Step 4.</b><pre>     A     B     C\nC   0(1)  0(0)   -\nD    1     -    0(2)\nE    -    0(1)   1</pre><b>Choose D to C</b> (penalty 2). Remove row D and column C.<br><br><b>Step 5.</b><pre>     A   B\nC    0   0\nE    -   0</pre>E can go only to B: <b>choose E to B</b>. The last one is <b>C to A</b>.<br><br><b>Route:</b> A → E → B → D → C → A<br><b>Minimum distance = 4 + 6 + 5 + 9 + 6 = 30 KM</b><br><br>We checked all 24 routes by a program: 30 is the minimum. The reverse route A, C, D, B, E, A is the same length. (L7, the solved slide example has this same table.)"
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "10 marks: A 5, B 5",
     "items": [
      {
       "type": "written",
       "q": "A) Explain Linear search algorithm. (5 marks)",
       "ans": "<b>Linear search</b> is a very simple search algorithm. A sequential search is made over all items one by one. Every item is checked: if a match is found, that item is returned, otherwise the search continues till the end of the data collection.<br><br><b>Algorithm:</b> Linear Search (Array A, Value x)<br>Step 1: Set i to 1<br>Step 2: if i &gt; n then go to step 7<br>Step 3: if A[i] = x then go to step 6<br>Step 4: Set i to i + 1<br>Step 5: Go to step 2<br>Step 6: Print element x found at index i and go to step 8<br>Step 7: Print element not found<br>Step 8: Exit<br><br><b>Pseudocode:</b><pre>procedure linear_search (list, value)\n  for each item in the list\n    if match item == value\n      return the item's location\n    end if\n  end for\nend procedure</pre><b>Complexity:</b> best case O(1), the item is the first one. Worst case O(n), it is the last one or not in the list. The list does not have to be sorted.<br><b>Example:</b> 10 50 30 70 80 60 20 90 40, find 20: compare 10, 50, 30, 70, 80, 60, 20, found at index 6 (counting from 0) after 7 comparisons (Lab 2)."
      },
      {
       "type": "written",
       "q": "B) Find minimum spanning tree using greedy algorithm. (5 marks)<br>The figure has 5 points: X, Y, Z, S, F. Edges: X-Y 11, X-S 5, Z-S 4, S-F 6, Z-F 7, F-Y 8.",
       "ans": "<b>Greedy method:</b> take the shortest edge first and skip any edge that closes a cycle. 5 points need 4 edges.<pre>edge   weight   decision\nZ-S    4        take\nX-S    5        take\nS-F    6        take\nZ-F    7        skip, cycle Z S F\nF-Y    8        take   (4 edges, stop)\nX-Y    11       skip, cycle</pre><b>MST:</b><pre>X --5-- S --6-- F --8-- Y\n        |\n        4\n        |\n        Z</pre><b>Length = 4 + 5 + 6 + 8 = 23</b><br>(L8, minimum spanning tree using greedy algorithm)"
      }
     ]
    },
    {
     "title": "Question 4",
     "marks": "10 marks: A 5, B 5",
     "items": [
      {
       "type": "written",
       "q": "A) Describe Asymptotic Analysis. (5 marks)",
       "ans": "<b>Definition:</b> asymptotic analysis of an algorithm refers to defining the mathematical foundation (framing) of its run-time performance. It computes the running time of any operation in mathematical units of computation.<br><br><b>It is input bound:</b> if there is no input to the algorithm, it is concluded to work in a constant time. Other than the input, all other factors are considered constant.<br><br><b>It gives three cases:</b><br>(1) <b>Best case:</b> minimum time required for program execution.<br>(2) <b>Average case:</b> average time required for program execution.<br>(3) <b>Worst case:</b> maximum time required for program execution.<br><br><b>Its notations:</b><br>O: upper bound, the worst case time complexity<br>Ω: lower bound, the best case time complexity<br>θ: the lower bound and the upper bound<br><br><b>Example, linear search:</b> best case Ω(1) when the key is first, worst case O(n) when it is last or missing. Most of the time we do the worst case analysis (L1, Asymptotic Analysis and Notations)."
      },
      {
       "type": "written",
       "q": "B) Construct Shortest path using Dijkstra's Algorithm. (5 marks)<br>Start point a, end point f. Edges of the graph (undirected): a-c 3, a-b 4, c-b 2, c-d 12, b-d 13, b-e 10, d-e 5, d-f 1, e-f 3.",
       "ans": "<b>Start:</b> weight of a = 0, all other points = ∞. In each step choose the point with the least weight and try to reduce the weight of its neighbours.<pre>choose   new weights\na (0)    c = 0+3 = 3      b = 0+4 = 4\nc (3)    b: 3+2 = 5 &gt; 4, stays 4\n         d = 3+12 = 15\nb (4)    d: 4+13 = 17 &gt; 15, stays 15\n         e = 4+10 = 14\ne (14)   d: 14+5 = 19 &gt; 15, stays 15\n         f = 14+3 = 17\nd (15)   f: 15+1 = 16 &lt; 17, f = 16\nf (16)   end</pre><b>Table of previous points:</b><pre>point      a   b   c   d   e   f\nfrom       -   a   a   c   b   e, d\nweight     0   4   3   15  14  16</pre>(f came first from e, then d replaced it.)<br>Go back from f: f ← d ← c ← a.<br><b>Shortest path: a → c → d → f, length 3 + 12 + 1 = 16</b><br>This is the solved example of the slides, with the same numbers (L8, Dijkstra’s Algorithm)."
      }
     ]
    }
   ]
  }
 ]
};
