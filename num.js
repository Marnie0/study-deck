// Numerical Analysis: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.num = {
 "id": "num",
 "name": "Numerical Analysis",
 "short": "Numerical",
 "code": "BS206 (BS213 up to 2022/2023)",
 "by": "Dr. Shereen Magdy, Dr. Marwa Yahya",
 "lectures": [
  {
   "n": 1,
   "title": "Errors and Rounding",
   "notes": [
    {
     "h": "Why we need numerical methods",
     "pts": [
      "<b>Numerical analysis</b> is, to a large extent, about two things: <b>methods for obtaining approximate values</b>, and <b>judging the error</b> in these approximations.",
      "<b>Exact against approximate:</b> an exact answer comes from a closed formula, for example \\(\\int_3^9x^2dx=234\\). In most real problems there is no such formula, or it is too hard to use, so a numerical method gives a number close to the true one.",
      "<b>Where they are needed</b> (course book): mathematical models lead to (a) differentiation, (b) nonlinear equations, (c) simultaneous linear equations, (d) curve fitting by interpolation or regression, (e) integration, (f) differential equations.",
      "<b>Story from the course book:</b> a steel shaft (trunnion) of diameter 12.363 in was cooled so that it would shrink and slide into a hub of 12.358 in. With a clearance of 0.01 in it had to shrink by \\(12.363-12.358+0.01=0.015\\) in. A simple formula with one constant coefficient predicted 0.01504 in, just enough, but the shaft got stuck.",
      "<b>Why?</b> The expansion coefficient changes with temperature. Fitting a curve to its table and integrating gives only 0.013689 in, less than 0.015. Curve fitting and integration are numerical methods: a poor approximation cost real money."
     ]
    },
    {
     "h": "Reasons why we accept an approximation",
     "pts": [
      "In mathematics, science and engineering we calculate numbers such as the current in a circuit, the viscosity of a fluid in a car, the price of a stock a year from now, or \\(\\sin(1.5)\\). Often the exact value cannot be obtained, and we must be content with an <b>approximation to the true value</b>.",
      "<b>The lecture's reasons:</b><br>(1) errors in mathematical approximations<br>(2) imperfect physical measurements<br>(3) propagation of errors in exact computations<br>(4) round-off errors and propagation of errors in floating point computations<br>(5) an imperfect mathematical model of a physical system.",
      "<b>Propagation</b> means that an error in an early number is carried into every later result that uses it. That is why we <b>do not round while working</b>, only at the end."
     ]
    },
    {
     "h": "Rounding: the rule",
     "pts": [
      "<b>Why we round:</b> in general a computer is unable to store every decimal place of a real number, so real numbers are <b>rounded</b>.",
      "<b>To round to \\(n\\) figures, look at digit number \\(n+1\\)</b>, the first digit you are going to drop.",
      "<b>It is 0, 1, 2, 3 or 4: round down.</b> Simply chop: drop that digit and everything to its right.",
      "<b>It is 5, 6, 7, 8 or 9: round up.</b> Add 1 to the last digit you keep, then chop.",
      "<b>Only one digit decides.</b> 0.44449 to 3 decimals: the fourth decimal is 4, so the answer is 0.444. Do not round twice (first 0.4445, then 0.445): that is wrong.",
      "<b>Nines carry over:</b> 9.99996 to 4 decimals. The fifth decimal is 6, so add 1 to 9.9999: the result is 10.0000."
     ]
    },
    {
     "h": "Significant figures (s.f.) and decimal places (d.p.)",
     "pts": [
      "<b>Decimal places (d.p.)</b> are counted from the decimal point. <b>Significant figures (s.f.)</b> are counted from the <b>first digit that is not zero</b>.",
      "<b>Slide examples:</b> \\(\\frac13=0.3333\\) to 4 s.f., \\(\\frac83=2.66667\\) to 6 s.f., \\(\\pi=3.142\\) to 4 s.f.",
      "<b>Same number, two answers:</b> \\(\\pi\\) to 4 s.f. is 3.142, but to 4 d.p. it is 3.1416. Read which one the question wants."
     ],
     "table": [
      [
       "Number",
       "4 s.f.",
       "4 d.p."
      ],
      [
       "\\(\\frac13\\)",
       "0.3333",
       "0.3333"
      ],
      [
       "\\(\\frac83\\)",
       "2.667",
       "2.6667"
      ],
      [
       "\\(\\pi\\)",
       "3.142",
       "3.1416"
      ],
      [
       "0.000127351",
       "0.0001274",
       "0.0001"
      ]
     ],
     "fig": [
      "nu-1-round"
     ],
     "figAt": {
      "nu-1-round": 2
     },
     "figH": {
      "nu-1-round": "The rounding machine: any number, decimal places or significant figures"
     }
    },
    {
     "h": "Lecture Example 1: round to 4 decimal places",
     "pts": [
      "<b>Question:</b> round 0.12345, \\(-0.44444\\), 0.5555555, 0.000127351 and 0.000005 to 4 decimal places. The table above shows the digit that decides in each one.",
      "<b>A negative number:</b> round its size and keep the sign: \\(-0.44444\\) becomes \\(-0.4444\\).",
      "<b>Slide error ‡</b> The slide prints 0.0001274 for the fourth number. That is 4 <b>significant figures</b>; to 4 decimal places it is 0.0001.",
      "<b>Slide error ‡</b> The slide prints 25680 for the last number. That cannot come from 0.000005 (it belongs to some other number). The correct answer is 0.0000.",
      "<b>These numbers are exam questions:</b> 0.12345 (Final 2021/2022), 0.5555555 (Final 2022/2023, version 1), 0.555555 (Final 2023/2024) and \\(\\frac13\\) (Final 2020/2021)."
     ],
     "table": [
      [
       "Number",
       "5th decimal",
       "Decision",
       "4 d.p."
      ],
      [
       "0.12345",
       "5",
       "round up",
       "0.1235"
      ],
      [
       "-0.44444",
       "4",
       "round down",
       "-0.4444"
      ],
      [
       "0.5555555",
       "5",
       "round up",
       "0.5556"
      ],
      [
       "0.000127351",
       "2",
       "round down",
       "0.0001 ‡"
      ],
      [
       "0.000005",
       "0",
       "round down",
       "0.0000 ‡"
      ]
     ]
    },
    {
     "h": "Counting significant digits (course book)",
     "pts": [
      "Significant digits show <b>how much of a reported number you can trust</b>. \"The population is 1 million\" has one significant digit; the count 1,079,587 has seven.",
      "<b>Scientific notation makes it clear:</b> \\(1\\times10^6\\) has one significant digit and \\(1.079587\\times10^6\\) has seven.",
      "<b>Rules behind the table:</b> zeros on the left never count, zeros between digits count, and zeros written at the end after the decimal point count."
     ],
     "table": [
      [
       "Number",
       "Significant digits"
      ],
      [
       "0.0459",
       "3"
      ],
      [
       "4.590",
       "4"
      ],
      [
       "4008",
       "4"
      ],
      [
       "4008.0",
       "5"
      ]
     ],
     "fig": [
      "nu-1-count"
     ],
     "figAt": {
      "nu-1-count": 2
     },
     "figH": {
      "nu-1-count": "Which digits count? Type a number and see"
     }
    },
    {
     "h": "The error and the absolute error",
     "pts": [
      "<b>Letters:</b> \\(x\\) is the <b>true</b> (exact) value and \\(x_a\\) is the <b>approximate</b> value (numerical, measured, estimated).",
      "<b>The error</b> is the difference between the true value and the approximate value:\\[e=\\Delta x=x-x_a\\]It can be positive or negative. Negative means the approximation is too big.",
      "<b>The absolute error</b> \\(\\delta\\) is the <b>magnitude of the error</b>:\\[\\delta=|x-x_a|\\]It is never negative.",
      "<b>Exam use:</b> exact 4.567, numerical 3.476:\\[\\delta=|4.567-3.476|=1.091\\]Exact 4.324, numerical 2.547: \\(\\delta=1.777\\).",
      "The papers write \"exact solution\" and \"numerical solution\" for \\(x\\) and \\(x_a\\), and by \"the error\" they mean \\(|exact-numerical|\\)."
     ],
     "fig": [
      "nu-1-line"
     ],
     "figAt": {
      "nu-1-line": 2
     },
     "figH": {
      "nu-1-line": "The error on a number line: move the approximation"
     }
    },
    {
     "h": "The relative error, two versions",
     "pts": [
      "<b>The relative error</b> \\(\\varepsilon\\) is the absolute error <b>divided by the magnitude of the value</b>. It says how big the error is compared with the number itself.",
      "<b>Divide by the true value:</b>\\[\\varepsilon_t=\\left|\\frac{x-x_a}{x}\\right|=\\left|\\frac{x_a}{x}-1\\right|\\]",
      "<b>Divide by the approximate value:</b>\\[\\varepsilon_a=\\left|\\frac{x-x_a}{x_a}\\right|=\\left|\\frac{x}{x_a}-1\\right|\\]",
      "<b>Percentage:</b> multiply by 100. Relative errors have <b>no unit</b>, because the units cancel; \\(e\\) and \\(\\delta\\) have the unit of \\(x\\).",
      "<b>Why relative?</b> An error of 1 in 100 is 1%; an error of 0.1 in 5 is 2%. The second absolute error is smaller, but the second value is <b>less accurate</b>."
     ]
    },
    {
     "h": "Lecture example: true value 59.5, approximate value 59.7",
     "pts": [
      "<b>Given:</b> \\(x=59.5\\) in and \\(x_a=59.7\\) in. Find all four errors.",
      "<b>Error:</b>\\[e=59.5-59.7=-0.2\\text{ in}\\]The minus sign says that the approximation is too big.",
      "<b>Absolute error:</b>\\[\\delta=|-0.2|=0.2\\text{ in}\\]This exact question is in Final 2022/2023 (version 1).",
      "<b>Relative to the true value:</b>\\[\\varepsilon_t=\\frac{0.2}{59.5}=0.003361=0.3361\\%\\]",
      "<b>Relative to the approximate value:</b>\\[\\varepsilon_a=\\frac{0.2}{59.7}=0.003350=0.3350\\%\\]The two are close because \\(x\\) and \\(x_a\\) are close."
     ],
     "fig": [
      "nu-1-calc"
     ],
     "figAt": {
      "nu-1-calc": 4
     },
     "figH": {
      "nu-1-calc": "The error calculator: absolute, relative and approximate error"
     }
    },
    {
     "h": "True error on a method (course book Examples 1 and 2)",
     "pts": [
      "The book writes the same ideas with other letters: <b>true error</b> \\(E_t=\\) true value \\(-\\) approximate value, and <b>relative true error</b> \\(\\epsilon_t=\\frac{E_t}{\\text{true value}}\\), here <b>with its sign</b>.",
      "<b>Example:</b> \\(f(x)=7e^{0.5x}\\). Approximate \\(f'(2)\\) with \\(h=0.3\\):\\[f'(x)\\approx\\frac{f(x+h)-f(x)}{h}\\]\\[f'(2)\\approx\\frac{22.107-19.028}{0.3}=10.265\\]The division uses all digits; with the rounded 22.107 and 19.028 you would get 10.263. (With one more digit it is 10.2646; the next lines use that.)",
      "<b>True value:</b> \\(f'(x)=3.5e^{0.5x}\\), so \\(f'(2)=9.5140\\).",
      "<b>Errors:</b>\\[E_t=9.5140-10.2646=-0.7506\\]\\[\\epsilon_t=\\frac{-0.7506}{9.5140}=-0.07889=-7.89\\%\\]The absolute relative true error is 7.89%.",
      "<b>Book misprint ‡</b> The book first gets 0.078895 and then writes 0.0758895 and 7.58895%. The correct value is 7.8895%.",
      "<b>The size of \\(E_t\\) alone does not show how bad the error is:</b> with \\(f(x)=7\\times10^{-6}e^{0.5x}\\) the true error is a million times smaller, but the relative error is the same 7.89%."
     ],
     "fig": [
      "nu-1-slope"
     ],
     "figAt": {
      "nu-1-slope": 3
     },
     "figH": {
      "nu-1-slope": "The slope at 2 with a finite step h"
     }
    },
    {
     "h": "Approximate error between two steps (course book Examples 3 and 4)",
     "pts": [
      "Usually the true value is <b>not known</b> (if we knew it, we would not need the method). Then we compare each result with the one before it.",
      "<b>Approximate error:</b> \\(E_a=\\) present approximation \\(-\\) previous approximation.",
      "<b>Relative approximate error:</b>\\[\\epsilon_a=\\frac{E_a}{\\text{present approximation}}\\]Divide by the <b>present</b> one, not the previous one.",
      "<b>Example:</b> the same derivative with \\(h=0.3\\) gives 10.2646 and with \\(h=0.15\\) gives 9.8799:\\[E_a=9.8799-10.2646=-0.3847\\]\\[\\epsilon_a=\\frac{-0.3847}{9.8799}=-0.03894=-3.894\\%\\]",
      "<b>Do not mix:</b> the slides' \\(\\varepsilon_a\\) compares the approximation with the true value; the book's \\(\\epsilon_a\\) compares two approximations. Both divide by the (newest) approximate value."
     ],
     "fig": [
      "nu-1-halve"
     ],
     "figAt": {
      "nu-1-halve": 3
     },
     "figH": {
      "nu-1-halve": "No true value? Halve h and compare with the last result"
     }
    },
    {
     "h": "Tolerance and correct significant digits (course book Example 5)",
     "pts": [
      "<b>Tolerance:</b> in an iterative method, choose a limit \\(\\epsilon_s\\) (the pre-specified tolerance) before you start. After each iteration compute \\(|\\epsilon_a|\\) and <b>stop when</b>\\[|\\epsilon_a|\\le\\epsilon_s\\]",
      "<b>Correct digits:</b> if\\[|\\epsilon_a|\\le0.5\\times10^{2-m}\\,\\%\\]then at least \\(m\\) significant digits of the answer are correct.",
      "<b>Limits:</b> \\(m=2\\) needs 0.5%, \\(m=3\\) needs 0.05%, \\(m=4\\) needs 0.005%.",
      "<b>Example:</b> \\(e^x=1+x+\\frac{x^2}{2!}+\\cdots\\) for \\(e^{0.7}\\). Six terms give 2.0136, five terms give 2.0122:\\[|\\epsilon_a|=\\left|\\frac{2.0136-2.0122}{2.0136}\\right|\\times100\\]\\[=0.0695\\%\\]",
      "<b>Conclusion:</b> \\(0.0695\\%\\le0.5\\%\\) but it is more than \\(0.05\\%\\), so <b>at least 2</b> significant digits are correct. (The true value is 2.01375, so the answer is in fact better than promised.)"
     ],
     "fig": [
      "nu-1-series"
     ],
     "figAt": {
      "nu-1-series": 4
     },
     "figH": {
      "nu-1-series": "Add terms and count the digits you can trust"
     }
    },
    {
     "h": "Round-off error (course book)",
     "pts": [
      "<b>Two sources of error belong to numerical methods themselves:</b> (1) round-off error, (2) truncation error. (Others come from outside: a wrong model, mistakes in programs, bad measurements.)",
      "<b>Round-off error</b> is caused because <b>a computer can only represent a number approximately</b>. If \\(\\frac13\\) is stored as 0.333333:\\[\\tfrac13-0.333333=0.000000333\\ldots\\]Numbers such as \\(\\pi\\) and \\(\\sqrt2\\) must also be approximated.",
      "<b>Small errors can grow:</b> the Patriot missile system (1991) stored \\(\\frac1{10}\\) of a second in a 24-bit register. The error was only \\(9.537\\times10^{-8}\\) in each tenth of a second.",
      "After 100 hours without a restart:\\[9.537\\times10^{-8}\\times10\\times3600\\times100\\]\\[=0.3433\\text{ s}\\]The range gate shifted by 687 m, while more than 137 m already means \"out of range\", so the incoming missile was not intercepted and 28 people died."
     ],
     "fig": [
      "nu-1-patriot"
     ],
     "figAt": {
      "nu-1-patriot": 3
     },
     "figH": {
      "nu-1-patriot": "The Patriot clock: a tiny error, hour after hour"
     }
    },
    {
     "h": "Truncation error (course book)",
     "pts": [
      "<b>Truncation error</b> is the error caused by <b>truncating (cutting short) a mathematical procedure</b>. It exists even with perfect arithmetic.",
      "<b>Series:</b> \\(e^x\\) has infinitely many terms. With three terms, \\(e^x\\approx1+x+\\frac{x^2}{2!}\\), the truncation error is \\(\\frac{x^3}{3!}+\\frac{x^4}{4!}+\\cdots\\)",
      "<b>Controlling it:</b> add terms until \\(|\\epsilon_a|\\) is small enough. The table above is \\(e^{1.2}\\); for less than 1% we need <b>6 terms</b>. (‡ The book prints 54.546 in the second row; \\(\\frac{1.2}{2.2}\\) is 54.545%.)",
      "<b>Derivative:</b> we need \\(\\Delta x\\to0\\) but use a finite step. For \\(f(x)=x^2\\) at 3 with \\(\\Delta x=0.2\\):\\[\\frac{3.2^2-3^2}{0.2}=\\frac{1.24}{0.2}=6.2\\]The exact value is 6, so the truncation error is \\(6-6.2=-0.2\\).",
      "<b>Integral:</b> \\(\\int_3^9x^2dx=234\\) exactly. Two rectangles of width 3 (heights at 3 and 6):\\[3^2\\cdot3+6^2\\cdot3=27+108=135\\]Truncation error \\(234-135=99\\). The book's figure shows the rectangles below the curve; more rectangles make the error smaller.",
      "<b>The difference in one line:</b> round-off comes from <b>storing numbers</b> with few digits; truncation comes from <b>stopping the mathematics</b> early."
     ],
     "table": [
      [
       "Terms n",
       "\\(e^{1.2}\\)",
       "\\(E_a\\)",
       "\\(|\\epsilon_a|\\) %"
      ],
      [
       "1",
       "1",
       "",
       ""
      ],
      [
       "2",
       "2.2",
       "1.2",
       "54.545 ‡"
      ],
      [
       "3",
       "2.92",
       "0.72",
       "24.658"
      ],
      [
       "4",
       "3.208",
       "0.288",
       "8.9776"
      ],
      [
       "5",
       "3.2944",
       "0.0864",
       "2.6226"
      ],
      [
       "6",
       "3.3151",
       "0.020736",
       "0.62550"
      ]
     ],
     "fig": [
      "nu-1-rects"
     ],
     "figAt": {
      "nu-1-rects": 4
     },
     "figH": {
      "nu-1-rects": "Rectangles under the curve: see the truncation error"
     }
    }
   ],
   "cards": [
    [
     "What is numerical analysis mostly about?",
     "Methods for obtaining approximate values, and judging the error in these approximations."
    ],
    [
     "Reasons for being content with an approximation (5)",
     "(1) Errors in mathematical approximations. (2) Imperfect physical measurements. (3) Propagation of errors in exact computations. (4) Round-off errors and propagation of errors in floating point computations. (5) An imperfect mathematical model of a physical system."
    ],
    [
     "Rounding rule: which digit decides?",
     "The first digit you drop, number n + 1. If it is 0 to 4 round down (chop). If it is 5 to 9 round up (add 1 to the last kept digit, then chop)."
    ],
    [
     "s.f. and d.p.",
     "s.f. = significant figures, counted from the first digit that is not zero. d.p. = decimal places, counted from the decimal point."
    ],
    [
     "Round \\(\\pi\\) to 4 s.f. and to 4 d.p.",
     "4 s.f.: 3.142. 4 d.p.: 3.1416."
    ],
    [
     "Round 0.000127351 to 4 d.p. and to 4 s.f.",
     "4 d.p.: 0.0001. 4 s.f.: 0.0001274. ‡ The slide prints the second one as the answer for 4 d.p."
    ],
    [
     "The error e",
     "\\(e=\\Delta x=x-x_a\\): true value minus approximate value. It can be negative."
    ],
    [
     "The absolute error \\(\\delta\\)",
     "The magnitude of the error: \\(\\delta=|x-x_a|\\). Never negative."
    ],
    [
     "Relative error \\(\\varepsilon_t\\)",
     "\\(\\varepsilon_t=\\left|\\frac{x-x_a}{x}\\right|\\): divided by the true value."
    ],
    [
     "Relative error \\(\\varepsilon_a\\)",
     "\\(\\varepsilon_a=\\left|\\frac{x-x_a}{x_a}\\right|\\): divided by the approximate value."
    ],
    [
     "\\(x=59.5\\), \\(x_a=59.7\\): the four errors",
     "\\(e=-0.2\\), \\(\\delta=0.2\\), \\(\\varepsilon_t=0.3361\\%\\), \\(\\varepsilon_a=0.3350\\%\\)"
    ],
    [
     "Approximate error (course book)",
     "\\(E_a\\) = present approximation - previous approximation. Used when the true value is not known."
    ],
    [
     "Relative approximate error (course book)",
     "\\(\\epsilon_a=\\frac{E_a}{\\text{present approximation}}\\)"
    ],
    [
     "When does an iterative method stop?",
     "When \\(|\\epsilon_a|\\le\\epsilon_s\\), where \\(\\epsilon_s\\) is the pre-specified tolerance."
    ],
    [
     "How many significant digits are correct?",
     "At least \\(m\\), if \\(|\\epsilon_a|\\le0.5\\times10^{2-m}\\,\\%\\). Limits: 0.5% for 2, 0.05% for 3, 0.005% for 4."
    ],
    [
     "Round-off error",
     "Error because a computer can only represent a number approximately, for example \\(\\frac13\\) stored as 0.333333."
    ],
    [
     "Truncation error",
     "Error caused by truncating a mathematical procedure, for example using 3 terms of the series of \\(e^x\\)."
    ],
    [
     "Significant digits in 0.0459, 4.590, 4008, 4008.0",
     "3, 4, 4 and 5."
    ]
   ],
   "qa": [
    [
     "Define the error, the absolute error and the relative error. For true value \\(x=59.5\\) in and approximate value \\(x_a=59.7\\) in, find them all.",
     "The error is the difference between the true and the approximate value, \\(e=x-x_a\\). The absolute error is its magnitude, \\(\\delta=|x-x_a|\\). The relative error is the absolute error divided by the magnitude of the true value (\\(\\varepsilon_t\\)) or of the approximate value (\\(\\varepsilon_a\\)). \\[e=59.5-59.7=-0.2\\text{ in}\\] \\[\\delta=0.2\\text{ in}\\] \\[\\varepsilon_t=\\frac{0.2}{59.5}=0.003361=0.3361\\%\\] \\[\\varepsilon_a=\\frac{0.2}{59.7}=0.003350=0.3350\\%\\]",
     "Lecture example"
    ],
    [
     "Round these numbers to 4 decimal places: 0.12345, \\(-0.44444\\), 0.5555555, 0.000127351, 0.000005.",
     "Look at the fifth decimal of each. 0.12345: it is 5, up, 0.1235. \\(-0.44444\\): it is 4, down, \\(-0.4444\\). 0.5555555: it is 5, up, 0.5556. 0.000127351: it is 2, down, 0.0001. 0.000005: it is 0, down, 0.0000. ‡ The slide prints 0.0001274 (that is 4 significant figures) and 25680 (from another number) for the last two.",
     "Lecture example 1"
    ],
    [
     "For \\(f(x)=7e^{0.5x}\\), use \\(f'(x)\\approx\\frac{f(x+h)-f(x)}{h}\\) with \\(h=0.3\\) to find \\(f'(2)\\), the true error and the relative true error.",
     "\\[f'(2)\\approx\\frac{22.107-19.028}{0.3}=10.265\\] (full precision is kept while working; with one more digit 10.2646). The true value is \\(3.5e^{1}=9.5140\\). \\[E_t=9.5140-10.2646=-0.7506\\] \\[\\epsilon_t=\\frac{-0.7506}{9.5140}=-0.07889=-7.89\\%\\] ‡ The book prints 7.58895% by mistake.",
     "Book examples 1 and 2"
    ],
    [
     "For the same function, \\(h=0.3\\) gives \\(f'(2)\\approx10.2646\\) and \\(h=0.15\\) gives 9.8799. Find the approximate error and the relative approximate error.",
     "The present approximation is 9.8799 and the previous one is 10.2646. \\[E_a=9.8799-10.2646=-0.3847\\] \\[\\epsilon_a=\\frac{-0.3847}{9.8799}=-0.03894=-3.894\\%\\] The absolute relative approximate error is 3.894%.",
     "Book examples 3 and 4"
    ],
    [
     "Six terms of the Maclaurin series of \\(e^x\\) are used for \\(e^{0.7}\\). How many significant digits can you trust, without using the exact answer?",
     "Six terms: 2.0136. Five terms: 2.0122. \\[|\\epsilon_a|=\\left|\\frac{2.0136-2.0122}{2.0136}\\right|\\times100\\] \\[=0.0695\\%\\] The limit for \\(m=2\\) is \\(0.5\\times10^{0}=0.5\\%\\) and for \\(m=3\\) it is 0.05%. Since \\(0.05\\lt0.0695\\le0.5\\), at least 2 significant digits are correct.",
     "Book example 5"
    ],
    [
     "What is the difference between round-off error and truncation error? Give an example of each.",
     "Round-off error appears because a computer can only represent a number approximately: \\(\\frac13\\) stored as 0.333333 leaves an error of 0.000000333... Truncation error is caused by truncating a mathematical procedure: using only \\(1+x+\\frac{x^2}{2!}\\) for \\(e^x\\) leaves out \\(\\frac{x^3}{3!}+\\frac{x^4}{4!}+\\cdots\\). More digits reduce the first; more terms (or smaller steps) reduce the second."
    ],
    [
     "Find the truncation error when \\(\\int_3^9x^2dx\\) is approximated by two rectangles of equal width, with heights at the left ends.",
     "Exact value: \\[\\left[\\frac{x^3}{3}\\right]_3^9=\\frac{729-27}{3}=234\\] Width of each rectangle: 3. Heights: \\(3^2=9\\) and \\(6^2=36\\). \\[9\\cdot3+36\\cdot3=27+108=135\\] Truncation error: \\(234-135=99\\). It is pure truncation because no number was rounded.",
     "Book, truncation error"
    ],
    [
     "Why is the relative error more useful than the absolute error? Use an example.",
     "The absolute error does not say how large the error is compared with the value. Example: \\(x=100\\), \\(x_a=99\\) has \\(\\delta=1\\) and \\(\\varepsilon_t=1\\%\\); \\(x=5\\), \\(x_a=4.9\\) has \\(\\delta=0.1\\) and \\(\\varepsilon_t=2\\%\\). The second absolute error is ten times smaller, but the first approximation is more accurate."
    ]
   ],
   "quiz": [
    {
     "q": "Write down \\(-0.44444\\) rounded to 4 decimal places.",
     "o": [
      [
       "\\(-0.4445\\)",
       "This rounds up, but the fifth decimal is 4, and only 5 to 9 round up."
      ],
      [
       "\\(-0.4444\\)",
       "Correct. The fifth decimal is 4, below 5, so we chop and keep the sign."
      ],
      [
       "\\(-0.444\\)",
       "This has only 3 decimal places; one digit too many was dropped."
      ],
      [
       "\\(0.4444\\)",
       "The digits are right but the minus sign was lost; rounding never changes the sign."
      ]
     ],
     "a": 1,
     "src": "Lecture example 1"
    },
    {
     "q": "\\(\\frac83\\) rounded to 6 significant figures is",
     "o": [
      [
       "2.666667",
       "This has 6 decimal places, which makes 7 significant figures because the 2 also counts."
      ],
      [
       "2.66666",
       "This only chops. The next digit is 6, so the last kept digit must be raised."
      ],
      [
       "2.6667",
       "This has 5 significant figures (4 decimal places), one fewer than asked."
      ],
      [
       "2.66667",
       "Correct. One digit before the point and five after it; the next digit is 6, so the last one goes up to 7."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "\\(\\pi=3.14159265\\ldots\\) rounded to 4 significant figures is",
     "o": [
      [
       "3.142",
       "Correct. Keep 3.141; the next digit is 5, so round up to 3.142."
      ],
      [
       "3.1416",
       "This is 4 decimal places, that is 5 significant figures."
      ],
      [
       "3.141",
       "This chops the number; the next digit is 5, which means round up."
      ],
      [
       "3.14",
       "This has only 3 significant figures, although it is the usual school value."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "0.000127351 rounded to 4 decimal places is",
     "o": [
      [
       "0.0001274",
       "This is the answer to 4 significant figures (the slide prints it by mistake); it has 7 decimals."
      ],
      [
       "0.0002",
       "This rounds up, but the fifth decimal is 2, so the last kept digit stays 1."
      ],
      [
       "0.0001",
       "Correct. The fifth decimal is 2, so chop after 0.0001. ‡ The slide prints 0.0001274, which is 4 significant figures."
      ],
      [
       "0.0013",
       "The point has moved: this number is ten times larger than the original one."
      ]
     ],
     "a": 2,
     "src": "Lecture example 1"
    },
    {
     "q": "If \\(x=59.5\\) is the true value and \\(x_a=59.7\\) the approximate value, the relative error \\(\\varepsilon_t\\) is about",
     "o": [
      [
       "0.3350%",
       "This is \\(\\varepsilon_a=\\frac{0.2}{59.7}\\), divided by the approximate value instead of the true one."
      ],
      [
       "0.003361%",
       "This is the fraction before multiplying by 100, with a percent sign added by mistake."
      ],
      [
       "0.2%",
       "This is the absolute error 0.2 in, not divided by anything; it is not a percentage."
      ],
      [
       "0.3361%",
       "Correct. \\(\\varepsilon_t=\\frac{0.2}{59.5}=0.003361\\), then times 100. Divide by the true value."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "For \\(x=59.5\\) and \\(x_a=59.7\\), the error \\(e=\\Delta x\\) is",
     "o": [
      [
       "\\(0.2\\)",
       "This is the absolute error \\(\\delta=|e|\\). The error \\(e\\) itself keeps its minus sign."
      ],
      [
       "\\(-0.2\\)",
       "Correct. \\(e=x-x_a=59.5-59.7=-0.2\\); the error keeps its sign, and here it says that the approximation is too big."
      ],
      [
       "\\(119.2\\)",
       "The two values were added; the error is their difference."
      ],
      [
       "\\(-0.003361\\)",
       "This is the error divided by the true value, so it is a relative error with a sign."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "\\(f'(2)\\) has the true value 9.5140 and a numerical method gives 10.265. The true error \\(E_t\\) is about",
     "o": [
      [
       "\\(0.751\\)",
       "This is approximate minus true, or the absolute value; the definition is true minus approximate."
      ],
      [
       "\\(-0.0789\\)",
       "This is the relative true error: the true error was also divided by 9.5140."
      ],
      [
       "\\(-0.751\\)",
       "Correct. True value minus approximate value: 9.5140 - 10.265 = -0.751."
      ],
      [
       "\\(-0.0731\\)",
       "This divides the error by the approximate value 10.265, which is not the true error."
      ]
     ],
     "a": 2,
     "src": "Book example 1"
    },
    {
     "q": "Two successive approximations are 10.2646 and then 9.8799. The absolute relative approximate error \\(|\\epsilon_a|\\) is about",
     "o": [
      [
       "3.894%",
       "Correct. |9.8799 - 10.2646| / 9.8799 = 0.03894: divide by the present approximation."
      ],
      [
       "3.748%",
       "This divides by the previous approximation 10.2646; the present one belongs in the bottom."
      ],
      [
       "38.47%",
       "This is the difference 0.3847 times 100, without dividing by any value."
      ],
      [
       "0.03894%",
       "This is the fraction 0.03894 with a percent sign, before multiplying by 100."
      ]
     ],
     "a": 0,
     "src": "Book example 4"
    },
    {
     "q": "Six terms of the series of \\(e^{0.7}\\) give \\(|\\epsilon_a|=0.0695\\%\\). At least how many significant digits are correct?",
     "o": [
      [
       "3",
       "Three digits need at most 0.05%, and 0.0695% is larger than that."
      ],
      [
       "2",
       "Correct. \\(0.0695\\le0.5\\) (limit for 2) but \\(0.0695\\gt0.05\\) (limit for 3)."
      ],
      [
       "1",
       "One digit needs only 5%; the error is small enough to promise one more digit."
      ],
      [
       "6",
       "Six is the number of terms used in the series, not the number of correct digits."
      ]
     ],
     "a": 1,
     "src": "Book example 5"
    },
    {
     "q": "How many significant digits does 4008.0 have?",
     "o": [
      [
       "4",
       "This is the count for 4008; the extra zero after the point shows one more trusted digit."
      ],
      [
       "2",
       "This counts only 4 and 8, but zeros between other digits are significant."
      ],
      [
       "1",
       "One decimal place is not one significant digit; counting starts at the first nonzero digit, 4."
      ],
      [
       "5",
       "Correct. The zeros between digits count, and the zero written after the point counts too."
      ]
     ],
     "a": 3,
     "src": "Book, significant digits"
    },
    {
     "q": "To round a number to n figures you look at digit number n + 1. When do you round up?",
     "o": [
      [
       "When it is 5, 6, 7, 8 or 9",
       "Correct. Then 1 is added to digit n and the rest is chopped."
      ],
      [
       "When it is 6, 7, 8 or 9, but not 5",
       "The lecture puts 5 in the round-up group, so 0.12345 becomes 0.1235."
      ],
      [
       "When it is 0, 1, 2, 3 or 4",
       "These are the digits that round down: the number is simply chopped."
      ],
      [
       "When digit number n is odd",
       "The lecture never looks at the kept digit; only the first dropped digit decides."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which quantity is defined by \\(\\left|\\frac{x-x_a}{x_a}\\right|\\)?",
     "o": [
      [
       "The relative error \\(\\varepsilon_t\\)",
       "\\(\\varepsilon_t\\) has the true value \\(x\\) in the bottom, not \\(x_a\\)."
      ],
      [
       "The absolute error \\(\\delta\\)",
       "\\(\\delta=|x-x_a|\\) is only the size of the difference; it is not divided by any value."
      ],
      [
       "The relative error \\(\\varepsilon_a\\)",
       "Correct. The absolute error is divided by the magnitude of the approximate value."
      ],
      [
       "The error \\(\\Delta x\\)",
       "\\(\\Delta x=x-x_a\\) has no division and it keeps its sign."
      ]
     ],
     "a": 2
    },
    {
     "q": "The true value is 12.5 and a method gives 12.35. The relative error with respect to the true value is",
     "o": [
      [
       "1.215%",
       "This is 0.15 / 12.35: it was divided by the approximate value."
      ],
      [
       "0.15%",
       "The number 0.15 is the absolute error; it still has to be divided by 12.5."
      ],
      [
       "12%",
       "The decimal point slipped: 0.012 is 1.2 hundredths, not 12 hundredths."
      ],
      [
       "1.2%",
       "Correct. 0.15 / 12.5 = 0.012, times 100 gives 1.2%."
      ]
     ],
     "a": 3
    },
    {
     "q": "True or False: the absolute error of an approximation can be negative.",
     "o": [
      [
       "True",
       "The error \\(e=x-x_a\\) can be negative, but \\(\\delta=|x-x_a|\\) is a magnitude."
      ],
      [
       "False",
       "Correct. An absolute value is zero or positive, so the absolute error is never negative."
      ]
     ],
     "a": 1
    },
    {
     "q": "Using \\(1+x+\\frac{x^2}{2!}\\) in place of \\(e^x\\) produces which kind of error?",
     "o": [
      [
       "Round-off error",
       "Round-off comes from storing numbers with few digits; here whole terms are missing."
      ],
      [
       "Truncation error",
       "Correct. The infinite series is cut after three terms, so a mathematical procedure was truncated."
      ],
      [
       "Measurement error",
       "Nothing was measured with an instrument; the error is in the formula used."
      ],
      [
       "A mistake in the program",
       "The choice of three terms is deliberate, not a bug; the error exists even by hand."
      ]
     ],
     "a": 1
    },
    {
     "q": "A PC stores \\(\\frac13\\) as 0.333333. The difference is an example of",
     "o": [
      [
       "truncation error in a series",
       "No infinite procedure was stopped here; a single number was stored with few digits."
      ],
      [
       "an imperfect mathematical model",
       "A model error means the equation does not describe reality; here the number itself is rounded."
      ],
      [
       "round-off error",
       "Correct. The computer keeps a limited number of digits, so the number is only approximate."
      ],
      [
       "an imperfect physical measurement",
       "One third is an exact mathematical value; no instrument was used to get it."
      ]
     ],
     "a": 2
    },
    {
     "q": "If we have the exact solution = 4.567 and the numerical solution = 3.476, then the error is",
     "o": [
      [
       "1.091",
       "Correct. \\(\\delta=|x-x_a|=|4.567-3.476|=1.091\\): subtract, then drop the sign. (L1, Absolute error)"
      ],
      [
       "1.000",
       "It is the difference of the whole parts 4 - 3 only; the decimals 0.567 and 0.476 were ignored."
      ],
      [
       "2.666",
       "3.476 + 2.666 = 6.142, not 4.567, so this cannot be the difference."
      ],
      [
       "5",
       "The error would be larger than the exact value itself; the two numbers are only about 1 apart."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26, Exam 2021/22, Exam 2020/21"
    },
    {
     "q": "The absolute error, δ, is the magnitude of the error:",
     "o": [
      [
       "\\(\\delta=|x-x_a|\\)",
       "Correct. The absolute error is the size of the difference between the true value x and the approximate value \\(x_a\\), without a sign. (L1, Absolute error)"
      ],
      [
       "\\(\\partial=s\\)",
       "It only names one symbol by another; it does not compare the true value with the approximate one."
      ],
      [
       "\\(x_{n-1}\\)",
       "\\(x_{n-1}\\) is the previous iterate of a method, a value and not a difference between two values."
      ],
      [
       "x+1",
       "Adding 1 to the true value measures nothing; the approximate value \\(x_a\\) does not appear."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26, Exam 2023/24, Exam 2021/22, Exam 2020/21"
    },
    {
     "q": "If we have the exact solution = 4.324 and the numerical solution = 2.547, then the error is",
     "o": [
      [
       "2",
       "It is the difference of the whole parts 4 - 2; the decimals 0.324 and 0.547 were ignored."
      ],
      [
       "1.777",
       "Correct. \\(\\delta=|x-x_a|=|4.324-2.547|=1.777\\): subtract, then drop the sign. (L1, Absolute error)"
      ],
      [
       "2.653",
       "2.547 + 2.653 = 5.2, not 4.324, so this cannot be the difference."
      ],
      [
       "1.567",
       "2.547 + 1.567 = 4.114, not 4.324, so the subtraction is wrong."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "The rounding of the number 0.555555 to 4 decimal places is",
     "o": [
      [
       "0.5556",
       "Correct. Keep 0.5555 and look at the next digit: it is 5, so round up to 0.5556. (L1, Rounding)"
      ],
      [
       "0.6745",
       "Rounding changes only the last kept digit; here even the first decimal changed from 5 to 6."
      ],
      [
       "0.5543",
       "The third and fourth digits changed to 4 and 3; 0.5543 is 0.0013 away, while correct rounding is at most 0.00005 away."
      ],
      [
       "0.5443",
       "The second digit changed from 5 to 4; rounding never touches the digits before the last kept one here."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The absolute error is",
     "o": [
      [
       "\\(\\delta=|x-x_a|\\)",
       "Correct. The absolute error is the size of the difference between the true value x and the approximate value \\(x_a\\), without a sign. (L1, Absolute error)"
      ],
      [
       "\\(\\delta=x\\)",
       "This makes the error equal to the true value itself; \\(x_a\\) must be subtracted from it first."
      ],
      [
       "\\(\\delta=\\nabla\\cdot\\nabla_x\\)",
       "\\(\\nabla\\) is the backward difference operator of a table; it has nothing to do with the size of an error."
      ],
      [
       "\\(\\delta=\\frac{x}{x_a}\\)",
       "This is a ratio of the two values. It is 1 when there is no error, while the absolute error is then 0."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Version 1"
    },
    {
     "q": "The rounding of the number 0.5555555 to 4 decimal places is",
     "o": [
      [
       "0.5556",
       "Correct. Keep 0.5555 and look at the next digit: it is 5, so round up to 0.5556. (L1, Rounding)"
      ],
      [
       "0.346",
       "It has only 3 decimals and its first digit is 3, so it is not a rounded form of 0.5555555."
      ],
      [
       "0.4445",
       "The number became about 0.11 smaller; rounding to 4 decimals changes it by at most 0.00005."
      ],
      [
       "0.5543",
       "The third and fourth digits changed to 4 and 3; correct rounding only raises the last kept digit."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Version 1"
    },
    {
     "q": "If the measured (approximate) value is \\(x_a=59.7\\) and the true value is \\(x=59.5\\), then the absolute error is",
     "o": [
      [
       "0.4",
       "It is twice the difference; the two values are only 0.2 apart."
      ],
      [
       "0.2",
       "Correct. \\(\\delta=|x-x_a|=|59.5-59.7|=|-0.2|=0.2\\). The error itself is -0.2; the absolute error has no sign. (L1, worked example)"
      ],
      [
       "0.6",
       "59.5 + 0.6 = 60.1, not 59.7, so this is not the difference."
      ],
      [
       "0.8",
       "59.5 + 0.8 = 60.3, not 59.7, so this is not the difference."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Version 1"
    },
    {
     "q": "The rounding of the number 0.12345 to 4 decimal places is",
     "o": [
      [
       "0.1235",
       "Correct. Keep 0.1234 and look at the next digit: it is 5, so round up to 0.1235. (L1, Rounding, the same number is on the slide)"
      ],
      [
       "0.2345",
       "The first decimal changed from 1 to 2; the digits were shifted, not rounded."
      ],
      [
       "0.4569",
       "It is far from 0.12345; a rounded number to 4 decimals differs by at most 0.00005."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "Rounding: \\(\\frac13\\) rounded to 4 decimal places is",
     "o": [
      [
       "0.456",
       "\\(\\frac13\\) starts with 0.3, and 0.456 has only three decimals."
      ],
      [
       "0.3333",
       "Correct. \\(\\frac13=0.33333\\ldots\\) The fifth decimal is 3, below 5, so we round down and keep 0.3333. (L1, Rounding)"
      ],
      [
       "0.467",
       "3 times 0.467 is 1.401, far from 1, and it has only three decimals."
      ]
     ],
     "a": 1,
     "src": "Exam 2020/21"
    }
   ]
  },
  {
   "n": 2,
   "title": "Jacobi Iterative Method",
   "notes": [
    {
     "h": "Direct and iterative methods",
     "pts": [
      "<b>The problem:</b> solve a <b>system of linear equations</b> \\(Ax=b\\): n equations in n unknowns. This is the job of the Jacobi method. It does not find roots of non-linear equations, eigenvalues or integrals.",
      "<b>Direct method</b> (for example Gaussian elimination): a fixed number of steps, then the solution. The course book warns that elimination is <b>prone to large round-off errors</b> for a large set of equations.",
      "<b>Iterative method:</b> start from a guess, put it in a formula, get a better approximation, and repeat until the values stop changing. It gives the user <b>control of the round-off error</b>, and a good first guess makes it faster (course book).",
      "The course teaches two iterative methods for linear systems: <b>Jacobi</b> (this lecture) and <b>Gauss-Seidel</b> (Lecture 3)."
     ]
    },
    {
     "h": "The two assumptions of the Jacobi method",
     "pts": [
      "The system is written as \\[a_{11}x_1+a_{12}x_2+\\cdots+a_{1n}x_n=b_1\\] \\[a_{21}x_1+a_{22}x_2+\\cdots+a_{2n}x_n=b_2\\] \\[\\vdots\\] \\[a_{n1}x_1+a_{n2}x_2+\\cdots+a_{nn}x_n=b_n\\]",
      "<b>Assumption 1:</b> the system has a <b>unique solution</b>.",
      "<b>Assumption 2:</b> the coefficient matrix A has <b>no zeros on its main diagonal</b>: \\(a_{11},a_{22},\\dots,a_{nn}\\) are nonzero.",
      "<b>Why?</b> Equation i is divided by \\(a_{ii}\\). A zero there means division by zero. If a zero appears on the diagonal, change the order of the equations first."
     ]
    },
    {
     "h": "Main idea: solve each equation for its diagonal unknown",
     "pts": [
      "Solve the 1st equation for \\(x_1\\), the 2nd for \\(x_2\\), and so on, to get the <b>rewritten equations</b>: \\[x_1=\\tfrac{1}{a_{11}}(b_1-a_{12}x_2-\\cdots-a_{1n}x_n)\\] \\[x_2=\\tfrac{1}{a_{22}}(b_2-a_{21}x_1-\\cdots-a_{2n}x_n)\\] \\[\\vdots\\] \\[x_n=\\tfrac{1}{a_{nn}}(b_n-a_{n1}x_1-\\cdots-a_{n,n-1}x_{n-1})\\]",
      "Make an <b>initial guess</b> \\(x^{(0)}=(x_1^{(0)},x_2^{(0)},\\dots,x_n^{(0)})\\). In this course it is <b>zero for all unknowns</b> unless the question gives another start.",
      "Put the guess in the right-hand sides: the result is the <b>first approximation</b> \\(x^{(1)}\\). This accomplishes one <b>iteration</b>.",
      "Put \\(x^{(1)}\\) in the right-hand sides to get the <b>second approximation</b> \\(x^{(2)}\\), and so on. The repeated iterations form a <b>sequence of approximations</b> \\(x^{(k)}=(x_1^{(k)},\\dots,x_n^{(k)})^t\\), k = 1, 2, 3, …",
      "<b>Notation:</b> \\(x_2^{(3)}\\) is the unknown \\(x_2\\) in iteration 3. The number in brackets is an iteration number, not a power."
     ],
     "fig": [
      "nu-2-rewrite"
     ],
     "figAt": {
      "nu-2-rewrite": 0
     },
     "figH": {
      "nu-2-rewrite": "One equation becomes one formula"
     }
    },
    {
     "h": "The Jacobi formula",
     "pts": [
      "For each \\(k\\ge 1\\) and \\(i=1,2,\\dots,n\\): \\[x_i^{(k)}=\\frac{1}{a_{ii}}\\left[\\sum_{j=1,\\ j\\ne i}^{n}\\left(-a_{ij}x_j^{(k-1)}\\right)+b_i\\right]\\]",
      "<b>The key point:</b> every value on the right side comes from the <b>previous</b> iteration \\((k-1)\\), even if a newer value is already on your paper.",
      "For 3 unknowns, the <b>second</b> iteration of \\(x_2\\) is (an exam question): \\[x_2^{(2)}=\\frac{1}{a_{22}}\\left[b_2-a_{21}x_1^{(1)}-a_{23}x_3^{(1)}\\right]\\] Both \\(x_1\\) and \\(x_3\\) have the superscript (1).",
      "<b>Shortcut:</b> with \\(x^{(0)}=0\\) the first iteration is only \\(x_i^{(1)}=\\dfrac{b_i}{a_{ii}}\\): each right-hand side over its diagonal coefficient, <b>with its sign</b>.",
      "<b>Signs:</b> a term moves to the other side with the opposite sign: \\(-x_2\\) on the left becomes \\(+x_2\\) on the right. If the diagonal coefficient is negative, divide everything by the negative number."
     ],
     "fig": [
      "nu-2-live",
      "nu-2-oldnew"
     ],
     "figAt": {
      "nu-2-live": 1,
      "nu-2-oldnew": 4
     },
     "figH": {
      "nu-2-live": "The live Jacobi iterator: watch where each number comes from",
      "nu-2-oldnew": "Old row or new row? The mistake that costs marks"
     }
    },
    {
     "h": "First example: three unknowns",
     "pts": [
      "Apply the Jacobi method; continue until two successive approximations are <b>identical when rounded to three significant digits</b>. \\[5x_1-2x_2+3x_3=-1\\] \\[-3x_1+9x_2+x_3=2\\] \\[2x_1-x_2-7x_3=3\\] (The slide prints \\(x_n\\) in place of \\(x_3\\) ‡.)",
      "<b>Rewrite:</b> \\[x_1=-\\tfrac15+\\tfrac25x_2-\\tfrac35x_3\\] \\[x_2=\\tfrac29+\\tfrac39x_1-\\tfrac19x_3\\] \\[x_3=-\\tfrac37+\\tfrac27x_1-\\tfrac17x_2\\] In row 3 the diagonal is \\(-7\\), so all the signs change.",
      "<b>Iteration 1</b> (start 0, 0, 0): \\[x_1^{(1)}=-\\tfrac15=-0.200\\] \\[x_2^{(1)}=\\tfrac29=0.222\\] \\[x_3^{(1)}=-\\tfrac37=-0.429\\]",
      "<b>Iteration 2:</b> \\[x_1^{(2)}=-\\tfrac15+\\tfrac25(0.2222)-\\tfrac35(-0.4286)=0.146\\] \\[x_2^{(2)}=\\tfrac29+\\tfrac39(-0.2)-\\tfrac19(-0.4286)=0.203\\] \\[x_3^{(2)}=-\\tfrac37+\\tfrac27(-0.2)-\\tfrac17(0.2222)=-0.517\\]",
      "<b>Result:</b> iterations 6 and 7 agree to three significant digits, so stop: \\(x_1=0.186,\\ x_2=0.331,\\ x_3=-0.423\\). The slide fills only k = 0 to 3 and leaves k = 4, 5, 6 empty for you; the full table is above. (Its last row is labelled \\(x_2\\) again; it is \\(x_3\\) ‡.)",
      "Check with the exact solution: \\(\\tfrac{59}{317}=0.1861,\\ \\tfrac{105}{317}=0.3312,\\ -\\tfrac{134}{317}=-0.4227\\) ‡."
     ],
     "table": [
      [
       "k",
       "0",
       "1",
       "2",
       "3",
       "4",
       "5",
       "6",
       "7"
      ],
      [
       "\\(x_1^{(k)}\\)",
       "0.000",
       "−0.200",
       "0.146",
       "0.192",
       "0.181",
       "0.185",
       "0.186",
       "0.186"
      ],
      [
       "\\(x_2^{(k)}\\)",
       "0.000",
       "0.222",
       "0.203",
       "0.328",
       "0.332",
       "0.329",
       "0.331",
       "0.331"
      ],
      [
       "\\(x_3^{(k)}\\)",
       "0.000",
       "−0.429",
       "−0.517",
       "−0.416",
       "−0.421",
       "−0.424",
       "−0.423",
       "−0.423"
      ]
     ]
    },
    {
     "h": "The Jacobi method in matrix form",
     "pts": [
      "Write the system as \\(Ax=b\\) and split A into three matrices: \\[A=D-L-U\\] D is the <b>diagonal</b> of A. L is the part <b>below</b> the diagonal and U the part <b>above</b> it, both with their <b>signs changed</b>.",
      "\\(Ax=b\\) becomes \\((D-L-U)x=b\\), so \\[Dx=(L+U)x+b\\]",
      "\\(D^{-1}\\) exists because no diagonal entry is zero. It is diagonal with entries \\(\\frac{1}{a_{11}},\\frac{1}{a_{22}},\\dots,\\frac{1}{a_{nn}}\\). Then \\[x=D^{-1}(L+U)x+D^{-1}b\\]",
      "<b>Matrix form of the Jacobi iterative method:</b> \\[x^{(k)}=D^{-1}(L+U)x^{(k-1)}+D^{-1}b\\] for k = 1, 2, 3, …",
      "Define \\(T=D^{-1}(L+U)\\) and \\(c=D^{-1}b\\). Then the short form is \\[x^{(k)}=Tx^{(k-1)}+c\\] (The slide's superscripts are broken on this line; this is the correct reading ‡.)",
      "<b>On the first example:</b> \\[D=\\begin{bmatrix}5&0&0\\\\0&9&0\\\\0&0&-7\\end{bmatrix}\\] \\[L=\\begin{bmatrix}0&0&0\\\\3&0&0\\\\-2&1&0\\end{bmatrix}\\] \\[U=\\begin{bmatrix}0&2&-3\\\\0&0&-1\\\\0&0&0\\end{bmatrix}\\]",
      "\\[T=\\begin{bmatrix}0&\\frac25&-\\frac35\\\\\\frac39&0&-\\frac19\\\\\\frac27&-\\frac17&0\\end{bmatrix},\\quad c=\\begin{bmatrix}-\\frac15\\\\\\frac29\\\\-\\frac37\\end{bmatrix}\\] These are exactly the coefficients of the rewritten equations. The diagonal of T is always 0."
     ],
     "fig": [
      "nu-2-split"
     ],
     "figAt": {
      "nu-2-split": 6
     },
     "figH": {
      "nu-2-split": "A = D − L − U, then T and c"
     }
    },
    {
     "h": "Numerical algorithm of the Jacobi method",
     "pts": [
      "<b>Input:</b> \\(A=[a_{ij}]\\), b, the start \\(XO=x^{(0)}\\), the tolerance TOL and the maximum number of iterations N.",
      "The steps are above, in the slide's order. <b>XO</b> holds the old values and x the new ones: this is why the right side uses only XO.",
      "The loop ends in one of two ways: the change is below TOL (Step 4), or k passes N (Step 7). N protects us from an endless loop when the method does not converge.",
      "<b>Another stopping criterion</b> for Step 4 (course book): the relative one, \\(\\dfrac{\\|x^{(k)}-x^{(k-1)}\\|}{\\|x^{(k)}\\|}\\lt TOL\\)."
     ],
     "code": "INPUT  A = [a_ij], b, XO = x(0), TOL, N\nStep 1  Set k = 1\nStep 2  While (k <= N) do Steps 3-6\nStep 3    For i = 1, 2, ..., n\n            x_i = (1/a_ii) * [ sum over j != i of (-a_ij * XO_j) + b_i ]\nStep 4    If ||x - XO|| < TOL then OUTPUT (x_1, ..., x_n); STOP\nStep 5    Set k = k + 1\nStep 6    For i = 1, 2, ..., n  set XO_i = x_i\nStep 7  OUTPUT (x_1, ..., x_n); STOP",
     "fig": [
      "nu-2-algo"
     ],
     "figAt": {
      "nu-2-algo": 2
     },
     "figH": {
      "nu-2-algo": "Run the algorithm step by step"
     }
    },
    {
     "h": "Stopping: the infinity norm",
     "pts": [
      "<b>Infinity norm:</b> \\(\\|x\\|_\\infty\\) is the <b>largest absolute value</b> in the vector. Example: \\(\\|(1,2,-3)\\|_\\infty=3\\).",
      "<b>Stopping test of Example 1:</b> \\[\\frac{\\|x^{(k)}-x^{(k-1)}\\|_\\infty}{\\|x^{(k)}\\|_\\infty}\\lt 10^{-3}\\]",
      "<b>How to compute it:</b> (1) subtract the old iteration from the new one, unknown by unknown; (2) take the largest absolute difference; (3) divide by the largest absolute value of the <b>new</b> iteration; (4) compare with the tolerance.",
      "<b>Example with numbers:</b> old \\((1.02,\\ 1.97,\\ -0.96)\\), new \\((1.00,\\ 2.00,\\ -1.01)\\). Differences 0.02, 0.03, 0.05. Test value \\(\\frac{0.05}{2.00}=0.025\\), not below \\(10^{-3}\\): continue.",
      "<b>Two ways to stop:</b> \"identical when rounded to three significant digits\" (first example) or \"relative norm below the tolerance\" (Example 1). Use the one the question states. If it says \"find the first k iterations\", just do k iterations."
     ],
     "fig": [
      "nu-2-norm"
     ],
     "figAt": {
      "nu-2-norm": 3
     },
     "figH": {
      "nu-2-norm": "Stop or go on? The norm test in four moves"
     }
    },
    {
     "h": "Example 1: four unknowns, ten iterations",
     "pts": [
      "The system has the unique solution \\(x=(1,2,-1,1)^t\\). Start with \\(x^{(0)}=(0,0,0,0)^t\\) and stop with the relative norm below \\(10^{-3}\\). \\[E_1:\\ 10x_1-x_2+2x_3=6\\] \\[E_2:\\ -x_1+11x_2-x_3+3x_4=25\\] \\[E_3:\\ 2x_1-x_2+10x_3-x_4=-11\\] \\[E_4:\\ 3x_2-x_3+8x_4=15\\] It is also <b>Sheet 1, Jacobi, second system</b>.",
      "<b>First, the order:</b> the slide reorders the equations so that the diagonal coefficient is the largest in its row (it writes \\(|b_{ii}|\\ge b_{ij}\\)), so that the method converges. Here 10, 11, 10, 8 are already on the diagonal.",
      "<b>Second, rewrite:</b> \\[x_1=\\tfrac{1}{10}x_2-\\tfrac15x_3+\\tfrac35\\] \\[x_2=\\tfrac{1}{11}x_1+\\tfrac{1}{11}x_3-\\tfrac{3}{11}x_4+\\tfrac{25}{11}\\] \\[x_3=-\\tfrac15x_1+\\tfrac{1}{10}x_2+\\tfrac{1}{10}x_4-\\tfrac{11}{10}\\] \\[x_4=-\\tfrac38x_2+\\tfrac18x_3+\\tfrac{15}{8}\\]",
      "<b>Iteration 1:</b> \\[x_1=\\tfrac35=0.6000\\] \\[x_2=\\tfrac{25}{11}=2.2727\\] \\[x_3=-\\tfrac{11}{10}=-1.1000\\] \\[x_4=\\tfrac{15}{8}=1.8750\\] The slide prints \\(x_3^{(1)}=1.1000\\) without the minus; its own table has −1.1000 ‡.",
      "<b>Iteration 2, first line as a sample:</b> \\[x_1^{(2)}=\\tfrac{2.2727}{10}-\\tfrac{-1.1}{5}+0.6=1.0473\\] (The slide's table prints \\(x_4^{(4)}=0.9739\\); full precision gives 0.9738 ‡.)",
      "<b>Stop after ten iterations:</b> \\[\\frac{\\|x^{(10)}-x^{(9)}\\|_\\infty}{\\|x^{(10)}\\|_\\infty}=\\frac{8.0\\times10^{-4}}{1.9998}\\lt10^{-3}\\] and the true error is \\(\\|x^{(10)}-x\\|_\\infty=0.0002\\).",
      "<b>Detail ‡:</b> the slide names \\(x_2\\) in this fraction, but the largest change \\(8.0\\times10^{-4}\\) belongs to \\(x_4\\) (1.0006 to 0.9998); \\(x_2\\) moves by 0.0006 to 0.0007. Also, at k = 9 the norm test already gives \\(\\frac{0.0018}{2.0004}=0.0009\\lt10^{-3}\\), so it could stop at nine. If you divide each change by its <b>own</b> unknown, as the slide's sup{…} is written, k = 9 gives 0.0017 and ten iterations are needed. In the exam follow the slide: ten."
     ],
     "table": [
      [
       "k",
       "\\(x_1^{(k)}\\)",
       "\\(x_2^{(k)}\\)",
       "\\(x_3^{(k)}\\)",
       "\\(x_4^{(k)}\\)"
      ],
      [
       "0",
       "0.0000",
       "0.0000",
       "0.0000",
       "0.0000"
      ],
      [
       "1",
       "0.6000",
       "2.2727",
       "−1.1000",
       "1.8750"
      ],
      [
       "2",
       "1.0473",
       "1.7159",
       "−0.8052",
       "0.8852"
      ],
      [
       "3",
       "0.9326",
       "2.0533",
       "−1.0493",
       "1.1309"
      ],
      [
       "4",
       "1.0152",
       "1.9537",
       "−0.9681",
       "0.9738"
      ],
      [
       "5",
       "0.9890",
       "2.0114",
       "−1.0103",
       "1.0214"
      ],
      [
       "6",
       "1.0032",
       "1.9922",
       "−0.9945",
       "0.9944"
      ],
      [
       "7",
       "0.9981",
       "2.0023",
       "−1.0020",
       "1.0036"
      ],
      [
       "8",
       "1.0006",
       "1.9987",
       "−0.9990",
       "0.9989"
      ],
      [
       "9",
       "0.9997",
       "2.0004",
       "−1.0004",
       "1.0006"
      ],
      [
       "10",
       "1.0001",
       "1.9998",
       "−0.9998",
       "0.9998"
      ]
     ],
     "fig": [
      "nu-2-settle"
     ],
     "figAt": {
      "nu-2-settle": 5
     },
     "figH": {
      "nu-2-settle": "Watch the values settle on the solution"
     }
    },
    {
     "h": "Order of the equations and convergence",
     "pts": [
      "<b>Before you start, look at the diagonal.</b> In each row the diagonal coefficient should be the largest in absolute value. If it is not, <b>exchange the equations</b> (rows). The solution does not change, but the iteration may converge instead of moving away.",
      "<b>Example ‡:</b> \\[x_1+8x_2+2x_3=11\\] \\[2x_1-x_2+7x_3=8\\] \\[9x_1+x_2-x_3=9\\] Row 3 has the large \\(x_1\\), row 1 the large \\(x_2\\), row 2 the large \\(x_3\\). Use the order row 3, row 1, row 2: the diagonal is 9, 8, 7.",
      "The stronger condition, <b>diagonal dominance</b> (the diagonal at least as large as the <b>sum</b> of the others), is explained in Lecture 3.",
      "<b>In Jacobi the order of computing</b> inside one iteration does not matter: all the values on the right are old, so \\(x_3\\) may be computed before \\(x_1\\)."
     ],
     "fig": [
      "nu-2-order"
     ],
     "figAt": {
      "nu-2-order": 1
     },
     "figH": {
      "nu-2-order": "Swap the equations and watch the values"
     }
    },
    {
     "h": "Solved exercise: five iterations to six decimals",
     "pts": [
      "Find the first five Jacobi iterations with \\(x^{(0)}=0\\): \\[3x_1-x_2+x_3=1\\] \\[3x_1+6x_2+2x_3=0\\] \\[3x_1+3x_2+7x_3=4\\]",
      "<b>Rewrite:</b> \\[x_1=\\tfrac13x_2-\\tfrac13x_3+\\tfrac13\\] \\[x_2=-\\tfrac12x_1-\\tfrac13x_3\\] \\[x_3=-\\tfrac37x_1-\\tfrac37x_2+\\tfrac47\\]",
      "<b>Iteration 1:</b> \\(\\tfrac13=0.333333\\), \\(0\\), \\(\\tfrac47=0.571429\\).",
      "<b>Iteration 2:</b> \\[x_1=\\tfrac13(0)-\\tfrac13(0.571429)+\\tfrac13=0.142857\\] \\[x_2=-\\tfrac12(0.333333)-\\tfrac13(0.571429)=-0.357143\\] \\[x_3=-\\tfrac37(0.333333)-\\tfrac37(0)+\\tfrac47=0.428571\\] Iterations 3 to 5 are in the table above.",
      "The values move towards the exact solution \\(0.035088,\\ -0.236842,\\ 0.657895\\) ‡."
     ],
     "table": [
      [
       "k",
       "1",
       "2",
       "3",
       "4",
       "5"
      ],
      [
       "\\(x_1\\)",
       "0.333333",
       "0.142857",
       "0.071429",
       "0.040816",
       "0.036848"
      ],
      [
       "\\(x_2\\)",
       "0",
       "−0.357143",
       "−0.214286",
       "−0.256803",
       "−0.231293"
      ],
      [
       "\\(x_3\\)",
       "0.571429",
       "0.428571",
       "0.663265",
       "0.632653",
       "0.663994"
      ]
     ]
    },
    {
     "h": "The exercise's four-unknown system (solved here)",
     "pts": [
      "The same exercise lists system c but shows no solution, so we solved it ‡: \\[4x_1+x_2-x_3+x_4=-2\\] \\[x_1+4x_2-x_3-x_4=-1\\] \\[-x_1-x_2+5x_3+x_4=0\\] \\[x_1-x_2+x_3+3x_4=1\\]",
      "<b>Rewrite:</b> \\[x_1=\\tfrac14[-2-x_2+x_3-x_4]\\] \\[x_2=\\tfrac14[-1-x_1+x_3+x_4]\\] \\[x_3=\\tfrac15[x_1+x_2-x_4]\\] \\[x_4=\\tfrac13[1-x_1+x_2-x_3]\\]",
      "The five iterations are above. Exact solution: \\(-0.753425,\\ 0.041096,\\ -0.280822,\\ 0.691781\\)."
     ],
     "table": [
      [
       "k",
       "1",
       "2",
       "3",
       "4",
       "5"
      ],
      [
       "\\(x_1\\)",
       "−0.500000",
       "−0.520833",
       "−0.647917",
       "−0.672830",
       "−0.713064"
      ],
      [
       "\\(x_2\\)",
       "−0.250000",
       "−0.041667",
       "−0.069792",
       "0.004340",
       "0.001888"
      ],
      [
       "\\(x_3\\)",
       "0.000000",
       "−0.216667",
       "−0.195833",
       "−0.256597",
       "−0.251962"
      ],
      [
       "\\(x_4\\)",
       "0.333333",
       "0.416667",
       "0.565278",
       "0.591319",
       "0.644589"
      ]
     ]
    },
    {
     "h": "Sheet 1, Jacobi part, solved",
     "pts": [
      "<b>System (i):</b> \\[4x_1+2x_2-2x_3=0\\] \\[x_1-3x_2-x_3=7\\] \\[3x_1-x_2+4x_3=5\\] Rewrite: \\[x_1=\\tfrac14[-2x_2+2x_3]\\] \\[x_2=-\\tfrac13[7-x_1+x_3]\\] \\[x_3=\\tfrac14[5-3x_1+x_2]\\]",
      "Iterations: \\((0,\\ -2.3333,\\ 1.2500)\\); \\((1.7917,\\ -2.7500,\\ 0.6667)\\); \\((1.7083,\\ -1.9583,\\ -0.7813)\\); \\((0.5885,\\ -1.5035,\\ -0.5208)\\). They tend <b>slowly</b> to \\((1,\\ -2,\\ 0)\\): after 25 iterations they are \\((0.9969,\\ -1.9953,\\ -0.0056)\\).",
      "Why slow? In rows 1 and 3 the diagonal 4 only <b>equals</b> the sum of the others (2 + 2 and 3 + 1).",
      "<b>System (ii)</b> is Example 1 of the lecture: ten iterations to \\((1,2,-1,1)\\).",
      "<b>System (iii):</b> \\[6x+2y-z=4\\] \\[x+5y+z=3\\] \\[2x+y+4z=27\\] Rewrite: \\[x=\\tfrac16[4-2y+z]\\] \\[y=\\tfrac15[3-x-z]\\] \\[z=\\tfrac14[27-2x-y]\\]",
      "Iterations: \\((0.6667,\\ 0.6000,\\ 6.7500)\\); \\((1.5917,\\ -0.8833,\\ 6.2667)\\); \\((2.0056,\\ -0.9717,\\ 6.1750)\\); \\((2.0197,\\ -1.0361,\\ 5.9901)\\); \\((2.0104,\\ -1.0020,\\ 5.9992)\\). The solution is \\((2,\\ -1,\\ 6)\\)."
     ]
    }
   ],
   "cards": [
    [
     "Iterative method",
     "Start from an initial guess, put it in a formula to get a better approximation, and repeat until the values stop changing."
    ],
    [
     "Purpose of the Jacobi method",
     "Solving a system of linear equations \\(Ax=b\\) by iteration."
    ],
    [
     "Two assumptions of the Jacobi method",
     "1. The system has a unique solution. 2. The coefficient matrix has no zeros on its main diagonal."
    ],
    [
     "Why no zeros on the diagonal?",
     "Equation i is divided by \\(a_{ii}\\); a zero would be division by zero."
    ],
    [
     "Main idea of Jacobi",
     "Solve equation 1 for \\(x_1\\), equation 2 for \\(x_2\\), and so on, then substitute the old values in the right-hand sides."
    ],
    [
     "Jacobi formula",
     "\\[x_i^{(k)}=\\frac{1}{a_{ii}}\\left[b_i-\\sum_{j\\ne i}a_{ij}x_j^{(k-1)}\\right]\\]"
    ],
    [
     "What does \\(x_2^{(3)}\\) mean?",
     "The value of the unknown \\(x_2\\) in iteration 3 (not a power)."
    ],
    [
     "First Jacobi iteration from a zero start",
     "\\(x_i^{(1)}=b_i/a_{ii}\\): each right-hand side over its diagonal coefficient, with the sign."
    ],
    [
     "Iteration",
     "One full round: new values of all the unknowns, computed from the previous values."
    ],
    [
     "Splitting of A",
     "\\(A=D-L-U\\): D is the diagonal, L is below it and U is above it, both with changed signs."
    ],
    [
     "Matrix form of Jacobi",
     "\\[x^{(k)}=D^{-1}(L+U)x^{(k-1)}+D^{-1}b\\]"
    ],
    [
     "T and c in the Jacobi method",
     "\\(T=D^{-1}(L+U)\\) and \\(c=D^{-1}b\\), so \\(x^{(k)}=Tx^{(k-1)}+c\\)."
    ],
    [
     "\\(D^{-1}\\)",
     "A diagonal matrix with \\(1/a_{11},1/a_{22},\\dots,1/a_{nn}\\) on the diagonal."
    ],
    [
     "Infinity norm of a vector",
     "The largest absolute value among its entries. \\(\\|(1,2,-3)\\|_\\infty=3\\)."
    ],
    [
     "Relative stopping test",
     "\\[\\frac{\\|x^{(k)}-x^{(k-1)}\\|_\\infty}{\\|x^{(k)}\\|_\\infty}\\lt TOL\\]"
    ],
    [
     "Inputs of the Jacobi algorithm",
     "A, b, the start \\(XO=x^{(0)}\\), the tolerance TOL and the maximum number of iterations N."
    ],
    [
     "Reordering the equations",
     "Exchange rows so that the largest coefficient of each row is on the diagonal. The solution stays the same; the iteration is more likely to converge."
    ]
   ],
   "qa": [
    [
     "Solve the following system of linear equations using the iterative Jacobi method (first three iterations): \\[4x_1+2x_2-2x_3=0\\] \\[x_1-3x_2-x_3=7\\] \\[3x_1-x_2+4x_3=5\\]",
     "Rewrite: \\[x_1=\\tfrac14[-2x_2+2x_3]\\] \\[x_2=-\\tfrac13[7-x_1+x_3]\\] \\[x_3=\\tfrac14[5-3x_1+x_2]\\] Start from zero. Iteration 1: \\(0,\\ -\\tfrac73=-2.3333,\\ \\tfrac54=1.2500\\). Iteration 2: \\[x_1=\\tfrac14[4.6667+2.5]=1.7917\\] \\[x_2=-\\tfrac13[7-0+1.25]=-2.7500\\] \\[x_3=\\tfrac14[5-0-2.3333]=0.6667\\] Iteration 3: \\(1.7083,\\ -1.9583,\\ -0.7813\\). The iterations tend slowly to the solution \\((1,-2,0)\\).",
     "Sheet 1"
    ],
    [
     "Solve by the Jacobi iterative method: \\[6x+2y-z=4\\] \\[x+5y+z=3\\] \\[2x+y+4z=27\\]",
     "Rewrite: \\[x=\\tfrac16[4-2y+z]\\] \\[y=\\tfrac15[3-x-z]\\] \\[z=\\tfrac14[27-2x-y]\\] From zero: iteration 1 \\((0.6667,\\ 0.6000,\\ 6.7500)\\); iteration 2 \\((1.5917,\\ -0.8833,\\ 6.2667)\\); iteration 3 \\((2.0056,\\ -0.9717,\\ 6.1750)\\); iteration 4 \\((2.0197,\\ -1.0361,\\ 5.9901)\\); iteration 5 \\((2.0104,\\ -1.0020,\\ 5.9992)\\). The solution is \\(x=2,\\ y=-1,\\ z=6\\); check: \\(12-2-6=4\\), \\(2-5+6=3\\), \\(4-1+24=27\\).",
     "Sheet 1"
    ],
    [
     "Suppose we are given the linear system \\[10x_1-x_2+2x_3=6\\] \\[-x_1+11x_2-x_3+3x_4=25\\] \\[2x_1-x_2+10x_3-x_4=-11\\] \\[3x_2-x_3+8x_4=15\\] Find the first two Jacobi iterations from zero, and state when the lecture stops.",
     "Iteration 1: \\(\\tfrac{6}{10}=0.6000\\), \\(\\tfrac{25}{11}=2.2727\\), \\(-\\tfrac{11}{10}=-1.1000\\), \\(\\tfrac{15}{8}=1.8750\\). Iteration 2: \\[x_1=\\tfrac{1}{10}[6+2.2727+2.2]=1.0473\\] \\[x_2=\\tfrac{1}{11}[25+0.6-1.1-5.625]=1.7159\\] \\[x_3=\\tfrac{1}{10}[-11-1.2+2.2727+1.875]=-0.8052\\] \\[x_4=\\tfrac18[15-6.8182-1.1]=0.8852\\] The lecture stops after ten iterations at \\((1.0001,1.9998,-0.9998,0.9998)\\), where the relative infinity norm is below \\(10^{-3}\\). Exact solution: \\((1,2,-1,1)\\).",
     "Sheet 1"
    ],
    [
     "State the two assumptions made on the Jacobi method and explain why the second is needed.",
     "1. The system \\(Ax=b\\) has a unique solution. 2. The coefficient matrix A has no zeros on its main diagonal: \\(a_{11},a_{22},\\dots,a_{nn}\\) are nonzero. The second is needed because equation i is solved for \\(x_i\\) by dividing by \\(a_{ii}\\). If a diagonal zero appears, the equations are put in another order first."
    ],
    [
     "Write the Jacobi formula and explain in words how one iteration is done.",
     "\\[x_i^{(k)}=\\frac{1}{a_{ii}}\\left[b_i-\\sum_{j\\ne i}a_{ij}x_j^{(k-1)}\\right]\\] Solve each equation for its diagonal unknown. Put the values of iteration k - 1 in all the right-hand sides. The n results together are iteration k. No new value is used before the iteration is finished."
    ],
    [
     "Derive the matrix form of the Jacobi method.",
     "Split \\(A=D-L-U\\). Then \\((D-L-U)x=b\\), so \\(Dx=(L+U)x+b\\). Since the diagonal has no zeros, \\(D^{-1}\\) exists and \\[x=D^{-1}(L+U)x+D^{-1}b\\] Put the old values on the right and the new ones on the left: \\[x^{(k)}=D^{-1}(L+U)x^{(k-1)}+D^{-1}b\\] With \\(T=D^{-1}(L+U)\\) and \\(c=D^{-1}b\\): \\(x^{(k)}=Tx^{(k-1)}+c\\)."
    ],
    [
     "Write the steps of the numerical algorithm of the Jacobi method.",
     "Input A, b, \\(XO=x^{(0)}\\), TOL, N. Step 1: set k = 1. Step 2: while \\(k\\le N\\) do steps 3 to 6. Step 3: for i = 1, ..., n compute \\(x_i=\\frac{1}{a_{ii}}\\left[\\sum_{j\\ne i}(-a_{ij}XO_j)+b_i\\right]\\). Step 4: if \\(\\|x-XO\\|\\lt TOL\\), output x and stop. Step 5: set k = k + 1. Step 6: for i = 1, ..., n set \\(XO_i=x_i\\). Step 7: output x and stop."
    ],
    [
     "Explain the stopping test with the infinity norm, using \\(x^{(k-1)}=(1.02,\\ 1.97,\\ -0.96)\\) and \\(x^{(k)}=(1.00,\\ 2.00,\\ -1.01)\\) with tolerance \\(10^{-3}\\).",
     "The infinity norm is the largest absolute entry. The differences are 0.02, 0.03 and 0.05, so \\(\\|x^{(k)}-x^{(k-1)}\\|_\\infty=0.05\\). Also \\(\\|x^{(k)}\\|_\\infty=2.00\\). The ratio is \\(0.05/2.00=0.025\\), which is not less than \\(10^{-3}\\), so another iteration is needed."
    ]
   ],
   "quiz": [
    {
     "q": "Solving this system by the iterative Jacobi method from a zero start, the first iteration is\\[4x_1+2x_2-2x_3=0\\]\\[x_1-3x_2-x_3=7\\]\\[3x_1-x_2+4x_3=5\\]",
     "o": [
      [
       "\\(0,\\ 2.3333,\\ 1.25\\)",
       "The minus sign of the diagonal was lost: equation 2 is divided by \\(-3\\), not by 3."
      ],
      [
       "\\(0,\\ 7,\\ 5\\)",
       "These are the right-hand sides themselves; they were not divided by the diagonal coefficients."
      ],
      [
       "\\(0,\\ -2.3333,\\ 1.25\\)",
       "Correct. With zeros on the right: \\(\\frac04=0\\), \\(\\frac{7}{-3}=-2.3333\\), \\(\\frac54=1.25\\)."
      ],
      [
       "\\(0,\\ -2.3333,\\ 0.6667\\)",
       "The third value used the new \\(x_2=-2.3333\\) at once. That is Gauss-Seidel, not Jacobi."
      ]
     ],
     "a": 2,
     "src": "Sheet 1"
    },
    {
     "q": "Solving this system by the iterative Jacobi method from a zero start, the second iteration is\\[4x_1+2x_2-2x_3=0\\]\\[x_1-3x_2-x_3=7\\]\\[3x_1-x_2+4x_3=5\\]",
     "o": [
      [
       "\\(1.7917,\\ -2.75,\\ 0.6667\\)",
       "Correct. Put the first iteration \\((0,-2.3333,1.25)\\) in all three equations: \\(\\frac{4.6667+2.5}{4}\\), \\(-\\frac{7-0+1.25}{3}\\), \\(\\frac{5-0-2.3333}{4}\\)."
      ],
      [
       "\\(1.5,\\ -2.0556,\\ -0.3889\\)",
       "This is the second Gauss-Seidel iteration: each new value was used at once inside the same iteration."
      ],
      [
       "\\(0,\\ -2.3333,\\ 1.25\\)",
       "This is the first iteration. One more substitution is needed to reach the second."
      ],
      [
       "\\(1.7083,\\ -1.9583,\\ -0.7813\\)",
       "This is the third iteration, one substitution too many."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "An iterative Jacobi solution of this system starts from zero. The second iteration (x, y, z) is\\[6x+2y-z=4\\]\\[x+5y+z=3\\]\\[2x+y+4z=27\\]",
     "o": [
      [
       "\\(1.5611,\\ -0.9722,\\ 6.2125\\)",
       "This is what Gauss-Seidel gives in its second iteration, because it uses the new values at once."
      ],
      [
       "\\(1.5917,\\ -0.8833,\\ 6.2667\\)",
       "Correct. Put the first iteration \\((0.6667,0.6,6.75)\\) in all three equations: \\(\\frac{4-1.2+6.75}{6}\\), \\(\\frac{3-0.6667-6.75}{5}\\), \\(\\frac{27-1.3333-0.6}{4}\\)."
      ],
      [
       "\\(0.6667,\\ 0.6,\\ 6.75\\)",
       "This is the first iteration, the constants over the diagonal: \\(\\frac46,\\ \\frac35,\\ \\frac{27}{4}\\)."
      ],
      [
       "\\(-0.2583,\\ 2.0833,\\ 7.2333\\)",
       "The terms were moved to the right side without changing their signs."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "In Example 1 the first Jacobi iteration from \\(x^{(0)}=(0,0,0,0)^t\\) is\\[10x_1-x_2+2x_3=6\\]\\[-x_1+11x_2-x_3+3x_4=25\\]\\[2x_1-x_2+10x_3-x_4=-11\\]\\[3x_2-x_3+8x_4=15\\]",
     "o": [
      [
       "\\(0.6,\\ 2.2727,\\ 1.1,\\ 1.875\\)",
       "The third right-hand side is \\(-11\\), so \\(x_3\\) must be negative. One slide loses this minus sign."
      ],
      [
       "\\(0.6,\\ 2.3273,\\ -0.9873,\\ 0.8789\\)",
       "This is the first Gauss-Seidel iteration of the same system."
      ],
      [
       "\\(6,\\ 25,\\ -11,\\ 15\\)",
       "These are the right-hand sides before the division by 10, 11, 10 and 8."
      ],
      [
       "\\(0.6,\\ 2.2727,\\ -1.1,\\ 1.875\\)",
       "Correct. \\(\\frac{6}{10},\\ \\frac{25}{11},\\ -\\frac{11}{10},\\ \\frac{15}{8}\\): the constants of the rewritten equations."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "The Jacobi method is applied to the system below until two successive approximations are identical when rounded to three significant digits. The answer is\\[5x_1-2x_2+3x_3=-1\\]\\[-3x_1+9x_2+x_3=2\\]\\[2x_1-x_2-7x_3=3\\]",
     "o": [
      [
       "\\(0.192,\\ 0.328,\\ -0.416\\)",
       "This is iteration 3, the last column filled on the slide; iteration 4 still changes it."
      ],
      [
       "\\(0.146,\\ 0.203,\\ -0.517\\)",
       "This is iteration 2; the values still change a lot after it."
      ],
      [
       "\\(0.186,\\ 0.331,\\ -0.423\\)",
       "Correct. Iterations 6 and 7 both round to these values, so the work stops there."
      ],
      [
       "\\(0.186,\\ 0.331,\\ 0.423\\)",
       "The sign of \\(x_3\\) is wrong: with +0.423 the first equation gives 1.54, not \\(-1\\)."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "The second iteration of the Jacobi method, using \\(x^{(0)}=0\\), for this system is\\[3x_1-x_2+x_3=1\\]\\[3x_1+6x_2+2x_3=0\\]\\[3x_1+3x_2+7x_3=4\\]",
     "o": [
      [
       "\\(0.111111,\\ -0.222222,\\ 0.619048\\)",
       "This is the second Gauss-Seidel iteration in the same solved exercise."
      ],
      [
       "\\(0.142857,\\ -0.357143,\\ 0.428571\\)",
       "Correct. It uses the first iteration \\((0.333333,\\ 0,\\ 0.571429)\\) in all three equations."
      ],
      [
       "\\(0.333333,\\ 0,\\ 0.571429\\)",
       "This is the first Jacobi iteration, before the second substitution."
      ],
      [
       "\\(0.071429,\\ -0.214286,\\ 0.663265\\)",
       "This is the third Jacobi iteration in the table of the exercise."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Which condition is one of the two assumptions of the Jacobi method?",
     "o": [
      [
       "The coefficient matrix is symmetric about its main diagonal",
       "Symmetry is not required. The first lecture example has \\(a_{12}=-2\\) and \\(a_{21}=-3\\)."
      ],
      [
       "All the right-hand side values are positive numbers",
       "The right side may have any sign; Example 1 has \\(-11\\) in its third equation."
      ],
      [
       "The system has more unknowns than it has equations",
       "The method needs n equations in n unknowns with a unique solution."
      ],
      [
       "The coefficient matrix has no zeros on its main diagonal",
       "Correct. Each equation is divided by its diagonal coefficient \\(a_{ii}\\), so it cannot be zero."
      ]
     ],
     "a": 3
    },
    {
     "q": "True or false: in the Jacobi method, the new value \\(x_1^{(k)}\\) is used when \\(x_2^{(k)}\\) is computed.",
     "o": [
      [
       "True",
       "That describes Gauss-Seidel. In Jacobi all values on the right belong to iteration k - 1."
      ],
      [
       "False",
       "Correct. Jacobi uses \\(x_1^{(k-1)}\\), the old value. Using the new one is the Gauss-Seidel method."
      ]
     ],
     "a": 1
    },
    {
     "q": "The first Jacobi iteration from a zero start for this system is\\[5x_1-x_2+2x_3=12\\]\\[2x_1+10x_2-x_3=11\\]\\[x_1-2x_2+4x_3=6\\]",
     "o": [
      [
       "\\(2.4,\\ 1.1,\\ 1.5\\)",
       "Correct. Each right-hand side over its diagonal: \\(\\frac{12}{5}=2.4\\), \\(\\frac{11}{10}=1.1\\), \\(\\frac64=1.5\\)."
      ],
      [
       "\\(2.4,\\ 0.62,\\ 1.21\\)",
       "This used each new value at once, so it is the first Gauss-Seidel iteration."
      ],
      [
       "\\(2.4,\\ 5.5,\\ 6\\)",
       "The right sides were divided by the coefficient of the first unknown in each row, not by the diagonal one."
      ],
      [
       "\\(0.4167,\\ 0.9091,\\ 0.6667\\)",
       "The fractions are upside down: diagonal over right-hand side."
      ]
     ],
     "a": 0
    },
    {
     "q": "The second Jacobi iteration from a zero start for this system is\\[5x_1-x_2+2x_3=12\\]\\[2x_1+10x_2-x_3=11\\]\\[x_1-2x_2+4x_3=6\\]",
     "o": [
      [
       "\\(2.04,\\ 0.813,\\ 1.3965\\)",
       "This is the second Gauss-Seidel iteration of the same system."
      ],
      [
       "\\(2.78,\\ 1.43,\\ 1.55\\)",
       "The terms were moved to the right side with their old signs."
      ],
      [
       "\\(2.4,\\ 1.1,\\ 1.5\\)",
       "This is the first iteration \\(\\frac{b_i}{a_{ii}}\\), not the second."
      ],
      [
       "\\(2.02,\\ 0.77,\\ 1.45\\)",
       "Correct. Use the first iteration \\((2.4,1.1,1.5)\\) everywhere: \\(\\frac{12+1.1-3}{5}\\), \\(\\frac{11-4.8+1.5}{10}\\), \\(\\frac{6-2.4+2.2}{4}\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "If \\(x^{(4)}=(2.1,\\ -3.9,\\ 1.2)\\) and \\(x^{(5)}=(2.0,\\ -4.0,\\ 1.0)\\), then \\(\\dfrac{\\|x^{(5)}-x^{(4)}\\|_\\infty}{\\|x^{(5)}\\|_\\infty}\\) is",
     "o": [
      [
       "0.1",
       "This divides by 2, the largest <b>signed</b> value. The norm uses absolute values, and \\(|-4|=4\\)."
      ],
      [
       "0.05",
       "Correct. The differences are 0.1, 0.1, 0.2; the largest is 0.2. The largest \\(|x_i^{(5)}|\\) is 4. \\(\\frac{0.2}{4}=0.05\\)."
      ],
      [
       "0.2",
       "This is only the numerator, the largest change. It was not divided by the norm of the new vector."
      ],
      [
       "0.025",
       "This uses 0.1, a smaller difference. The infinity norm takes the largest one, 0.2."
      ]
     ],
     "a": 1
    },
    {
     "q": "For \\(A=\\begin{bmatrix}4&-1\\\\2&5\\end{bmatrix}\\) and the lecture's splitting \\(A=D-L-U\\), the matrix L is",
     "o": [
      [
       "\\(\\begin{bmatrix}0&0\\\\2&0\\end{bmatrix}\\)",
       "The sign was not changed. With this L, \\(D-L-U\\) would give \\(-2\\) in row 2 instead of 2."
      ],
      [
       "\\(\\begin{bmatrix}0&1\\\\0&0\\end{bmatrix}\\)",
       "This is U: the entry above the diagonal with its sign changed."
      ],
      [
       "\\(\\begin{bmatrix}0&0\\\\-2&0\\end{bmatrix}\\)",
       "Correct. L holds the entries below the diagonal with the opposite sign, because the splitting subtracts L."
      ],
      [
       "\\(\\begin{bmatrix}4&0\\\\2&5\\end{bmatrix}\\)",
       "This keeps the diagonal inside L. In this splitting the diagonal belongs to D only."
      ]
     ],
     "a": 2
    },
    {
     "q": "The matrix form of the Jacobi iterative method is",
     "o": [
      [
       "\\(x^{(k)}=D^{-1}(L+U)x^{(k-1)}+D^{-1}b\\)",
       "Correct. It comes from \\(Dx=(L+U)x+b\\) after multiplying by \\(D^{-1}\\)."
      ],
      [
       "\\(x^{(k)}=D^{-1}(L+U)x^{(k-1)}+b\\)",
       "b must also be multiplied by \\(D^{-1}\\), since the whole equation is."
      ],
      [
       "\\(x^{(k)}=D(L+U)x^{(k-1)}+D^{-1}b\\)",
       "The first factor must be \\(D^{-1}\\): we divide by the diagonal, we do not multiply by it."
      ],
      [
       "\\(x^{(k)}=D^{-1}(L-U)x^{(k-1)}+D^{-1}b\\)",
       "From \\(A=D-L-U\\) both L and U move to the right with a plus sign."
      ]
     ],
     "a": 0
    },
    {
     "q": "Before using Jacobi on this system, which order of the equations puts the largest coefficients on the diagonal?\\[E_1:\\ x_1+8x_2+2x_3=11\\]\\[E_2:\\ 2x_1-x_2+7x_3=8\\]\\[E_3:\\ 9x_1+x_2-x_3=9\\]",
     "o": [
      [
       "\\(E_1,\\ E_2,\\ E_3\\)",
       "The given order has 1, \\(-1\\), \\(-1\\) on the diagonal, the small coefficients."
      ],
      [
       "\\(E_3,\\ E_1,\\ E_2\\)",
       "Correct. \\(E_3\\) has 9 for \\(x_1\\), \\(E_1\\) has 8 for \\(x_2\\), \\(E_2\\) has 7 for \\(x_3\\)."
      ],
      [
       "\\(E_3,\\ E_2,\\ E_1\\)",
       "The first is right, but the diagonal is then 9, \\(-1\\), 2."
      ],
      [
       "\\(E_2,\\ E_1,\\ E_3\\)",
       "The diagonal is then 2, 8, \\(-1\\): only the middle one is the largest in its row."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the Jacobi algorithm, what is done in the step \"for i = 1, …, n set \\(XO_i=x_i\\)\"?",
     "o": [
      [
       "The starting guess is set to zero again for all unknowns",
       "That would restart the method; the start is given only once, in the input."
      ],
      [
       "The change between two iterations is tested for stopping",
       "That is Step 4: \\(\\|x-XO\\|\\lt TOL\\), done before the copy."
      ],
      [
       "The new values become the old values for the next iteration",
       "Correct. XO stores the previous iteration, so after a round it must receive the new values."
      ],
      [
       "The diagonal coefficients are moved into the solution vector",
       "XO holds values of the unknowns, not coefficients \\(a_{ii}\\) of the matrix."
      ]
     ],
     "a": 2
    },
    {
     "q": "The first iteration of the Jacobi formula for \\(x_3\\) in the system (start from zero):\\[4x_1-x_2=3\\]\\[-x_1+4x_2-x_3=2\\]\\[-x_2+4x_3=3\\]",
     "o": [
      [
       "0.8",
       "It would need \\(4x_3=3.2\\), but with \\(x_2=0\\) the third equation says \\(4x_3=3\\)."
      ],
      [
       "0.75",
       "Correct. \\(x_3^{(1)}=\\frac14[3+x_2^{(0)}]=\\frac34=0.75\\). Jacobi puts only old values (here zeros) on the right side. (L2, Jacobi formula)"
      ],
      [
       "0.5",
       "0.5 is \\(x_2^{(1)}=\\frac24\\), from the second equation, not \\(x_3\\)."
      ],
      [
       "0.9",
       "It would need \\(4x_3=3.6\\), but with \\(x_2=0\\) the third equation says \\(4x_3=3\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The second iteration of the Jacobi formula for \\(x_2\\) in the system is",
     "o": [
      [
       "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[b_2-a_{21}x_1^{(1)}-a_{23}x_3^{(1)}\\right]\\)",
       "Correct. Jacobi solves row 2 for \\(x_2\\) and puts the values of iteration 1 for <b>both</b> \\(x_1\\) and \\(x_3\\). (L2, Jacobi formula)"
      ],
      [
       "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[b_2\\right]\\)",
       "This is the <b>first</b> iteration from a zero start, where both other unknowns are 0."
      ],
      [
       "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[b_2-a_{21}x_1^{(1)}\\right]\\)",
       "The term \\(a_{23}x_3^{(1)}\\) is missing; every other unknown of the row must be moved to the right side."
      ],
      [
       "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[b_2+1\\right]\\)",
       "The +1 has no source: the values \\(x_1^{(1)}\\) and \\(x_3^{(1)}\\) must appear with their coefficients."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "What is the main purpose of the Jacobi method?",
     "o": [
      [
       "Solving non-linear equations",
       "That is the job of Newton-Raphson, bisection and fixed point iteration (Lectures 4 to 6)."
      ],
      [
       "Solving a system of linear equations",
       "Correct. Jacobi is an iterative method for a linear system Ax = b: solve each equation for its diagonal unknown and repeat. (L2, Jacobi iterative method)"
      ],
      [
       "Finding eigenvalues of a matrix",
       "There is another method with a similar name for eigenvalues ‡, but the Jacobi method of this course finds x in Ax = b."
      ],
      [
       "Finding the integration",
       "Integrals are found with the trapezoidal rule and Simpson's rule (Lecture 9)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The first iteration of the Jacobi method to solve (start from zero)\\[4x_1-x_2=3\\]\\[-x_1+4x_2-x_3=2\\]\\[-x_2+4x_3=3\\]is",
     "o": [
      [
       "\\(x_1=0.75,\\ x_2=0.5,\\ x_3=0.75\\)",
       "Correct. All unknowns on the right side start at 0: \\(x_1=\\frac34=0.75\\), \\(x_2=\\frac24=0.5\\), \\(x_3=\\frac34=0.75\\). (L2, Jacobi formula)"
      ],
      [
       "\\(x_1=0.65,\\ x_2=0.45,\\ x_3=0.3\\)",
       "\\(x_1\\) must be \\(\\frac34\\): with zeros on the right the first equation is \\(4x_1=3\\), and 4(0.65) = 2.6."
      ],
      [
       "\\(x_1=0.48,\\ x_2=0.74,\\ x_3=0.43\\)",
       "Check the second equation with zeros: \\(4x_2=2\\) gives 0.5, not 0.74."
      ],
      [
       "\\(x_1=0.3,\\ x_2=0.4,\\ x_3=0.8\\)",
       "4(0.3) = 1.2, but the first equation needs 3. None of the three values is b divided by the diagonal."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The second iteration of the Jacobi method (start from zero) for\\[4x_1-x_2=3\\]\\[-x_1+4x_2-x_3=2\\]\\[-x_2+4x_3=3\\]is",
     "o": [
      [
       "\\(x_1=0.875,\\ x_2=0.875,\\ x_3=0.875\\)",
       "Correct. Use 0.75, 0.5, 0.75 from the first iteration: \\(x_1=\\frac{3+0.5}{4}=0.875\\), \\(x_2=\\frac{2+0.75+0.75}{4}=0.875\\), \\(x_3=\\frac{3+0.5}{4}=0.875\\). (L2, Jacobi formula)"
      ],
      [
       "\\(x_1=0.654,\\ x_2=0.574,\\ x_3=0.456\\)",
       "\\(x_1\\) and \\(x_3\\) must be equal here, because both come from \\(\\frac{3+x_2}{4}\\); 0.654 and 0.456 are not."
      ],
      [
       "\\(x_1=0.125,\\ x_2=0.237,\\ x_3=0.178\\)",
       "The values must grow from 0.75, 0.5, 0.75 towards the solution 1, 1, 1; these fall towards zero."
      ],
      [
       "\\(x_1=0.436,\\ x_2=0.267,\\ x_3=0.567\\)",
       "\\(x_1=\\frac{3+0.5}{4}\\) is 0.875; 0.436 is about half of it, and it is not equal to \\(x_3\\) as it should be."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "Using \\(x^{(0)}=0\\), the values \\(x_1,x_2,x_3\\) of the first Jacobi iteration for the following linear system are\\[4x_1-x_2=3\\]\\[-x_1+4x_2-x_3=2\\]\\[-x_2+4x_3=3\\]",
     "o": [
      [
       "0.75, 0.5, 0.75",
       "Correct. The first iteration is \\(\\frac34=0.75\\), \\(\\frac24=0.5\\), \\(\\frac34=0.75\\). The paper says first three iterations, but the options hold the three unknowns of one iteration. The second is 0.875 for all. (L2, Jacobi formula)"
      ],
      [
       "0.3, 0.3, 0.5",
       "With zeros the first equation is \\(4x_1=3\\), so \\(x_1=0.75\\); 0.3 comes from dividing by 10."
      ],
      [
       "0.5, 0.4, 0.6",
       "The first equation with zeros gives \\(x_1=\\frac34\\), not 0.5, and the second gives \\(x_2=\\frac24=0.5\\), not 0.4."
      ],
      [
       "0.3, 0.6, 0.8",
       "\\(x_1\\) and \\(x_3\\) must be equal, because both are \\(\\frac{3+0}{4}\\); here they are 0.3 and 0.8."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Version 1"
    },
    {
     "q": "The first iteration of the Jacobi method for the following linear system, using \\(x^{(0)}=0\\), is\\[5x_1-2x_2+3x_3=-1\\]\\[-3x_1+9x_2+x_3=2\\]\\[2x_1-x_2-7x_3=3\\]",
     "o": [
      [
       "\\(x_1=0.367,\\ x_2=0.785,\\ x_3=0.265\\)",
       "With zeros the first equation is \\(5x_1=-1\\), so \\(x_1\\) must be negative."
      ],
      [
       "\\(x_1=-0.200,\\ x_2=0.222,\\ x_3=-0.429\\)",
       "Correct. \\(x_1=\\frac{-1}{5}=-0.200\\), \\(x_2=\\frac29=0.222\\), \\(x_3=\\frac{3}{-7}=-0.429\\). (L2, the first example)"
      ],
      [
       "\\(x_1=2.066,\\ x_2=0.345,\\ x_3=0.666\\)",
       "\\(x_1\\) and \\(x_3\\) must be negative here, because -1 is divided by 5 and 3 is divided by -7."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "The second iteration of the Jacobi method for the following linear system, using \\(x^{(0)}=0\\), is\\[5x_1-2x_2+3x_3=-1\\]\\[-3x_1+9x_2+x_3=2\\]\\[2x_1-x_2-7x_3=3\\]",
     "o": [
      [
       "\\(x_1=0.146,\\ x_2=0.203,\\ x_3=-0.517\\)",
       "Correct. Use the first iteration -0.200, 0.222, -0.429: \\(x_1=\\frac{-1+2(0.222)-3(-0.429)}{5}=0.146\\), \\(x_2=\\frac{2+3(-0.200)-(-0.429)}{9}=0.203\\), \\(x_3=\\frac{3-2(-0.200)+0.222}{-7}=-0.517\\). (L2, the first example)"
      ],
      [
       "\\(x_1=0.775,\\ x_2=0.888,\\ x_3=-0.665\\)",
       "\\(x_1=\\frac{-1+0.444+1.286}{5}=0.146\\); 0.775 is more than five times too big."
      ],
      [
       "\\(x_1=0.651,\\ x_2=0.572,\\ x_3=0.453\\)",
       "\\(x_3\\) must be negative: \\(\\frac{3+0.4+0.222}{-7}\\) is about -0.517, not 0.453."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22, Exam 2020/21"
    }
   ]
  },
  {
   "n": 3,
   "title": "Gauss-Seidel Iterative Method",
   "notes": [
    {
     "h": "The idea: use each new value at once",
     "pts": [
      "<b>Gauss-Seidel</b> is a possible <b>improvement</b> of the Jacobi method. Both solve a system of linear equations \\(Ax=b\\) by iteration.",
      "<b>In Jacobi</b>, the components of \\(x^{(k-1)}\\) are used to compute <b>all</b> the components \\(x_i^{(k)}\\).",
      "<b>The observation:</b> when we reach \\(x_i^{(k)}\\) with \\(i\\gt 1\\), the values \\(x_1^{(k)},x_2^{(k)},\\dots,x_{i-1}^{(k)}\\) are <b>already computed</b>, and they are expected to be better approximations to the solution than the old ones.",
      "<b>So:</b> compute \\(x_i^{(k)}\\) using the <b>most recently calculated values</b>.",
      "<b>Why iterative methods at all</b> (course book)? For a large set of equations, elimination is prone to large round-off errors, while an iterative method gives control of the round-off error; and if the physics of the problem is well known, a better initial guess gives faster convergence."
     ],
     "fig": [
      "nu-3-memory"
     ],
     "figAt": {
      "nu-3-memory": 3
     },
     "figH": {
      "nu-3-memory": "Two rows of memory against one"
     }
    },
    {
     "h": "The Gauss-Seidel formula",
     "pts": [
      "For \\(i=1,2,\\dots,n\\): \\[\\begin{aligned}x_i^{(k)}=\\frac{1}{a_{ii}}\\Big[&-\\sum_{j=1}^{i-1}a_{ij}x_j^{(k)}\\\\&-\\sum_{j=i+1}^{n}a_{ij}x_j^{(k-1)}+b_i\\Big]\\end{aligned}\\]",
      "<b>For three unknowns:</b> \\[x_1^{(k)}=\\tfrac{1}{a_{11}}[b_1-a_{12}x_2^{(k-1)}-a_{13}x_3^{(k-1)}]\\] \\[x_2^{(k)}=\\tfrac{1}{a_{22}}[b_2-a_{21}x_1^{(k)}-a_{23}x_3^{(k-1)}]\\] \\[x_3^{(k)}=\\tfrac{1}{a_{33}}[b_3-a_{31}x_1^{(k)}-a_{32}x_2^{(k)}]\\]",
      "<b>The slide's letters:</b> it writes m for the old iteration and m + 1 for the new one, with m = 0, 1, 2, 3, … and \\(x^0=[0,0,0]\\): \\(x_2^{m+1}=\\frac{1}{a_{22}}[b_2-a_{21}x_1^{m+1}-a_{23}x_3^m]\\). It is the same formula.",
      "<b>An exam question:</b> the second iteration of \\(x_2\\) is \\[x_2^{(2)}=\\tfrac{1}{a_{22}}[b_2-a_{21}x_1^{(2)}-a_{23}x_3^{(1)}]\\] \\(x_1\\) is from iteration 2 (just found) and \\(x_3\\) from iteration 1.",
      "<b>The first unknown is special:</b> \\(x_1^{(1)}\\) is the same in Jacobi and Gauss-Seidel, because no new value exists yet.",
      "<b>The order of computing matters here:</b> \\(x_1\\), then \\(x_2\\), then \\(x_3\\). The same two conditions stay: a unique solution and no zero on the diagonal."
     ],
     "fig": [
      "nu-3-super"
     ],
     "figAt": {
      "nu-3-super": 3
     },
     "figH": {
      "nu-3-super": "New before the diagonal, old after it"
     }
    },
    {
     "h": "Jacobi against Gauss-Seidel",
     "pts": [
      "The two methods share the rewritten equations, the zero start and the stopping rule. They differ <b>only</b> in which values go into the right-hand side.",
      "<b>Memory:</b> Jacobi must keep two full rows (old and new). Gauss-Seidel can overwrite each old value at once ‡.",
      "<b>Speed:</b> on the lecture's Example 2, Jacobi needs <b>twice as many</b> iterations for the same accuracy (10 against 5). Usually Gauss-Seidel is faster, but not for every possible system ‡."
     ],
     "table": [
      [
       "Point",
       "Jacobi",
       "Gauss-Seidel"
      ],
      [
       "Values used on the right side",
       "all from iteration k − 1",
       "new values (k) for unknowns already found, old values (k − 1) for the rest"
      ],
      [
       "Order of computing inside an iteration",
       "does not matter",
       "matters"
      ],
      [
       "\\(x_2^{(2)}\\) uses",
       "\\(x_1^{(1)}\\) and \\(x_3^{(1)}\\)",
       "\\(x_1^{(2)}\\) and \\(x_3^{(1)}\\)"
      ],
      [
       "Iterations in the 4-unknown example",
       "10",
       "5"
      ],
      [
       "Relation",
       "the basic method",
       "an improvement of Jacobi"
      ]
     ]
    },
    {
     "h": "Example 1 solved by Jacobi first",
     "pts": [
      "\\[8x_1+x_2+x_3=10\\] \\[x_1+8x_2+x_3=10\\] \\[x_1+x_2+8x_3=10\\] with \\(x^{(0)}=(0,0,0)\\). The exact solution is \\((1,1,1)\\).",
      "<b>Slide note ‡:</b> the slide says \"use Gauss-Seidel\", but its first solution is written with old values only. Those pages are the <b>Jacobi</b> iterations; the Gauss-Seidel solution comes after them.",
      "<b>m = 0:</b> \\(x_1=x_2=x_3=\\frac{10}{8}=1.25\\).",
      "<b>m = 1:</b> each one is \\(\\frac18[10-1.25-1.25]=0.9375\\).",
      "<b>m = 2:</b> each one is \\(\\frac18[10-0.9375-0.9375]=1.015625\\)."
     ]
    },
    {
     "h": "Example 1 by Gauss-Seidel",
     "pts": [
      "<b>Formulas:</b> \\[x_1^{(k)}=\\tfrac18[10-x_2^{(k-1)}-x_3^{(k-1)}]\\] \\[x_2^{(k)}=\\tfrac18[10-x_1^{(k)}-x_3^{(k-1)}]\\] \\[x_3^{(k)}=\\tfrac18[10-x_1^{(k)}-x_2^{(k)}]\\]",
      "<b>Iteration 1:</b> \\[x_1=\\tfrac18[10-0-0]=1.25\\] \\[x_2=\\tfrac18[10-1.25-0]=1.09375\\] \\[x_3=\\tfrac18[10-1.25-1.09375]=0.957031\\]",
      "<b>Iteration 2:</b> \\[x_1=\\tfrac18[10-1.09375-0.957031]=0.993652\\] \\[x_2=\\tfrac18[10-0.993652-0.957031]=1.006165\\] \\[x_3=\\tfrac18[10-0.993652-1.006165]=1.000023\\]",
      "<b>Slide slip ‡:</b> its last line writes \\(x_3^2=\\frac18[10-x_1^2-x_3^2]\\). The last term must be \\(x_2^2\\): \\(x_3\\) cannot be on both sides.",
      "<b>Compare:</b> after two iterations the largest error is about 0.0063 here and 0.0625 for Jacobi."
     ],
     "fig": [
      "nu-3-live"
     ],
     "figAt": {
      "nu-3-live": 2
     },
     "figH": {
      "nu-3-live": "The live iterator: Gauss-Seidel beside Jacobi"
     }
    },
    {
     "h": "Example 2: four unknowns, five iterations",
     "pts": [
      "The same system as Example 1 of Lecture 2, with solution \\((1,2,-1,1)^t\\), from \\(x^{(0)}=(0,0,0,0)^t\\) until the relative infinity norm is below \\(10^{-3}\\): \\[10x_1-x_2+2x_3=6\\] \\[-x_1+11x_2-x_3+3x_4=25\\] \\[2x_1-x_2+10x_3-x_4=-11\\] \\[3x_2-x_3+8x_4=15\\]",
      "<b>Formulas:</b> \\[x_1^{(k)}=\\tfrac{1}{10}x_2^{(k-1)}-\\tfrac15x_3^{(k-1)}+\\tfrac35\\] \\[x_2^{(k)}=\\tfrac{1}{11}x_1^{(k)}+\\tfrac{1}{11}x_3^{(k-1)}-\\tfrac{3}{11}x_4^{(k-1)}+\\tfrac{25}{11}\\] \\[x_3^{(k)}=-\\tfrac15x_1^{(k)}+\\tfrac{1}{10}x_2^{(k)}+\\tfrac{1}{10}x_4^{(k-1)}-\\tfrac{11}{10}\\] \\[x_4^{(k)}=-\\tfrac38x_2^{(k)}+\\tfrac18x_3^{(k)}+\\tfrac{15}{8}\\]",
      "<b>Iteration 1:</b> \\[x_1=0.6000\\] \\[x_2=\\tfrac{0.6}{11}+\\tfrac{25}{11}=2.3273\\] \\[x_3=-\\tfrac{0.6}{5}+\\tfrac{2.3273}{10}-1.1=-0.9873\\] \\[x_4=-\\tfrac38(2.3273)+\\tfrac18(-0.9873)+\\tfrac{15}{8}=0.8789\\]",
      "<b>Slide slips ‡:</b> next to the general formulas the slide prints 0.6000, 2.2727, 1.1000, 1.8750. Those are the constants, that is Jacobi's first iteration, copied from the other example. The next slide has the right values.",
      "The table above is rounded from full precision. The slide's table differs by one in the last digit in a few places (2.3272, 1.0065, 0.9844, 0.9983, 0.9999) ‡; both are accepted readings.",
      "<b>Stop after five iterations:</b> \\[\\frac{\\|x^{(5)}-x^{(4)}\\|_\\infty}{\\|x^{(5)}\\|_\\infty}=\\frac{8.0\\times10^{-4}}{2}=4\\times10^{-4}\\lt10^{-3}\\] The slide's sentence says \"after <b>ten</b> iterations\", but its fraction uses \\(x^{(5)}\\) and \\(x^{(4)}\\) and its table ends at 5 ‡.",
      "\\(x^{(5)}\\) is accepted as a reasonable approximation. <b>Jacobi's method required twice as many iterations for the same accuracy.</b> (The slide counts 10 against 5. By this exact test Jacobi is already at \\(8.9\\times10^{-4}\\) after 9 iterations ‡; in the exam keep the slide's 10.)"
     ],
     "table": [
      [
       "k",
       "\\(x_1^{(k)}\\)",
       "\\(x_2^{(k)}\\)",
       "\\(x_3^{(k)}\\)",
       "\\(x_4^{(k)}\\)"
      ],
      [
       "0",
       "0.0000",
       "0.0000",
       "0.0000",
       "0.0000"
      ],
      [
       "1",
       "0.6000",
       "2.3273",
       "−0.9873",
       "0.8789"
      ],
      [
       "2",
       "1.0302",
       "2.0369",
       "−1.0145",
       "0.9843"
      ],
      [
       "3",
       "1.0066",
       "2.0036",
       "−1.0025",
       "0.9984"
      ],
      [
       "4",
       "1.0009",
       "2.0003",
       "−1.0003",
       "0.9998"
      ],
      [
       "5",
       "1.0001",
       "2.0000",
       "−1.0000",
       "1.0000"
      ]
     ],
     "fig": [
      "nu-3-race"
     ],
     "figAt": {
      "nu-3-race": 6
     },
     "figH": {
      "nu-3-race": "The race: who gets close first?"
     }
    },
    {
     "h": "Solved exercise: five iterations to six decimals",
     "pts": [
      "\\[3x_1-x_2+x_3=1\\] \\[3x_1+6x_2+2x_3=0\\] \\[3x_1+3x_2+7x_3=4\\] from \\(x^{(0)}=0\\). Its first and third iterations were exam questions.",
      "<b>Formulas:</b> \\[x_1^{(k)}=\\tfrac13x_2^{(k-1)}-\\tfrac13x_3^{(k-1)}+\\tfrac13\\] \\[x_2^{(k)}=-\\tfrac12x_1^{(k)}-\\tfrac13x_3^{(k-1)}\\] \\[x_3^{(k)}=-\\tfrac37x_1^{(k)}-\\tfrac37x_2^{(k)}+\\tfrac47\\]",
      "<b>Iteration 1:</b> \\[x_1=\\tfrac13=0.333333\\] \\[x_2=-\\tfrac12(0.333333)=-0.166667\\] \\[x_3=-\\tfrac37(0.333333)-\\tfrac37(-0.166667)+\\tfrac47=0.5\\]",
      "<b>Iteration 2:</b> \\[x_1=\\tfrac13(-0.166667)-\\tfrac13(0.5)+\\tfrac13=0.111111\\] \\[x_2=-\\tfrac12(0.111111)-\\tfrac13(0.5)=-0.222222\\] \\[x_3=-\\tfrac37(0.111111)-\\tfrac37(-0.222222)+\\tfrac47=0.619048\\]",
      "<b>Compare with Jacobi</b> (Lecture 2): after five iterations Jacobi has \\(0.036848,\\ -0.231293,\\ 0.663994\\) and Gauss-Seidel \\(0.036149,\\ -0.236608,\\ 0.657339\\). The exact values are \\(0.035088,\\ -0.236842,\\ 0.657895\\) ‡, so Gauss-Seidel is closer."
     ],
     "table": [
      [
       "k",
       "1",
       "2",
       "3",
       "4",
       "5"
      ],
      [
       "\\(x_1\\)",
       "0.333333",
       "0.111111",
       "0.052910",
       "0.039557",
       "0.036149"
      ],
      [
       "\\(x_2\\)",
       "−0.166667",
       "−0.222222",
       "−0.232804",
       "−0.235954",
       "−0.236608"
      ],
      [
       "\\(x_3\\)",
       "0.5",
       "0.619048",
       "0.648526",
       "0.655599",
       "0.657339"
      ]
     ],
     "fig": [
      "nu-3-drill"
     ],
     "figAt": {
      "nu-3-drill": 3
     },
     "figH": {
      "nu-3-drill": "Your turn: the exam systems"
     }
    },
    {
     "h": "The exercise's four-unknown system (solved here)",
     "pts": [
      "System c of the same exercise has no solution on the slides, so we solved it ‡: \\[4x_1+x_2-x_3+x_4=-2\\] \\[x_1+4x_2-x_3-x_4=-1\\] \\[-x_1-x_2+5x_3+x_4=0\\] \\[x_1-x_2+x_3+3x_4=1\\]",
      "<b>Iteration 1:</b> \\[x_1=\\tfrac{-2}{4}=-0.5\\] \\[x_2=\\tfrac14[-1+0.5]=-0.125\\] \\[x_3=\\tfrac15[-0.5-0.125]=-0.125\\] \\[x_4=\\tfrac13[1+0.5-0.125+0.125]=0.5\\]",
      "Exact: \\(-0.753425,\\ 0.041096,\\ -0.280822,\\ 0.691781\\). After five iterations Gauss-Seidel is much closer than Jacobi (\\(-0.713064,\\ 0.001888,\\ -0.251962,\\ 0.644589\\))."
     ],
     "table": [
      [
       "k",
       "1",
       "2",
       "3",
       "4",
       "5"
      ],
      [
       "\\(x_1\\)",
       "−0.500000",
       "−0.625000",
       "−0.710417",
       "−0.737812",
       "−0.747894"
      ],
      [
       "\\(x_2\\)",
       "−0.125000",
       "0.000000",
       "0.025521",
       "0.035729",
       "0.039185"
      ],
      [
       "\\(x_3\\)",
       "−0.125000",
       "−0.225000",
       "−0.260313",
       "−0.273500",
       "−0.278211"
      ],
      [
       "\\(x_4\\)",
       "0.500000",
       "0.616667",
       "0.665417",
       "0.682347",
       "0.688430"
      ]
     ]
    },
    {
     "h": "Stopping with the absolute relative approximate error (course book)",
     "pts": [
      "The course book tests each unknown at the end of every iteration: \\[|\\epsilon_a|_i=\\left|\\frac{x_i^{new}-x_i^{old}}{x_i^{new}}\\right|\\times100\\]",
      "Stop when this error is less than the pre-specified tolerance for <b>every</b> unknown (so we watch the maximum one).",
      "<b>Example:</b> old 2.5, new 2.0: \\(\\left|\\frac{2.0-2.5}{2.0}\\right|\\times100=25\\%\\).",
      "The slides use the infinity norm instead (Lecture 2). Use the test that the question gives."
     ],
     "fig": [
      "nu-3-error"
     ],
     "figAt": {
      "nu-3-error": 2
     },
     "figH": {
      "nu-3-error": "Stop or go on? The error of every unknown"
     }
    },
    {
     "h": "Diagonal dominance: when the method converges (course book)",
     "pts": [
      "<b>A pitfall of iterative methods:</b> they may or may not converge.",
      "<b>Diagonally dominant matrix:</b> \\[|a_{ii}|\\ge\\sum_{j\\ne i}|a_{ij}|\\ \\text{for all }i\\] \\[|a_{ii}|\\gt\\sum_{j\\ne i}|a_{ij}|\\ \\text{for at least one }i\\]",
      "<b>Rule:</b> if A is diagonally dominant, Gauss-Seidel <b>always converges</b>. If it is not, the method <b>may or may not</b> converge. So dominance is enough, but not necessary. (This is the slides' and book's rule. It is completely safe when the diagonal is strictly larger in <b>every</b> row ‡. With \"equal\" rows there are rare exceptions, for example two rows that are the same equation.)",
      "<b>Course book, example 19:</b> \\[12x_1+3x_2-5x_3=1\\] \\[x_1+5x_2+3x_3=28\\] \\[3x_1+7x_2+13x_3=76\\] Check: \\(12\\ge3+5=8\\), \\(5\\ge1+3=4\\), \\(13\\ge3+7=10\\). Dominant, so it converges.",
      "<b>Start \\((1,0,1)\\), iteration 1:</b> \\[x_1=\\tfrac{1-3(0)+5(1)}{12}=0.5\\] \\[x_2=\\tfrac{28-0.5-3(1)}{5}=4.9\\] \\[x_3=\\tfrac{76-3(0.5)-7(4.9)}{13}=3.0923\\]",
      "The table above shows six iterations with the maximum error of each. They reach the exact solution \\((1,3,4)\\).",
      "<b>Do not panic:</b> the maximum error rises from 100% to 240.61% in iteration 2, but the solution is not diverging; more iterations bring it down."
     ],
     "table": [
      [
       "Iteration",
       "\\(x_1\\)",
       "\\(x_2\\)",
       "\\(x_3\\)",
       "Maximum error %"
      ],
      [
       "1",
       "0.50000",
       "4.9000",
       "3.0923",
       "100.00"
      ],
      [
       "2",
       "0.14679",
       "3.7153",
       "3.8118",
       "240.61"
      ],
      [
       "3",
       "0.74275",
       "3.1644",
       "3.9708",
       "80.236"
      ],
      [
       "4",
       "0.94675",
       "3.0281",
       "3.9971",
       "21.548"
      ],
      [
       "5",
       "0.99177",
       "3.0034",
       "4.0001",
       "4.5391"
      ],
      [
       "6",
       "0.99919",
       "3.0001",
       "4.0001",
       "0.74308"
      ]
     ],
     "fig": [
      "nu-3-walk"
     ],
     "figAt": {
      "nu-3-walk": 2
     },
     "figH": {
      "nu-3-walk": "Why the order matters, drawn with two unknowns ‡"
     }
    },
    {
     "h": "The same equations in another order diverge (course book)",
     "pts": [
      "<b>Example 20:</b> exchange the first and third equations of example 19: \\[3x_1+7x_2+13x_3=76\\] \\[x_1+5x_2+3x_3=28\\] \\[12x_1+3x_2-5x_3=1\\]",
      "Not dominant: \\(|a_{11}|=3\\) against \\(7+13=20\\) (row 3 fails too: 5 against 15).",
      "Starting from \\((1,0,1)\\) the values <b>grow without limit</b> with changing signs, as the table above shows. The method diverges.",
      "<b>Lesson:</b> a system can sometimes be made diagonally dominant by <b>exchanging the equations</b>. Always look for that order first.",
      "<b>Not always possible:</b> \\[x_1+x_2+x_3=3\\] \\[2x_1+3x_2+4x_3=9\\] \\[x_1+7x_2+x_3=9\\] In row 1 every coefficient is 1 and the other two add to 2, so no order works."
     ],
     "table": [
      [
       "Iteration",
       "\\(x_1\\)",
       "\\(x_2\\)",
       "\\(x_3\\)"
      ],
      [
       "1",
       "21.000",
       "0.80000",
       "50.680"
      ],
      [
       "2",
       "−196.15",
       "14.421",
       "−462.30"
      ],
      [
       "3",
       "1995.0",
       "−116.02",
       "4718.1"
      ],
      [
       "4",
       "−20149",
       "1204.6",
       "−47636"
      ],
      [
       "5",
       "203640",
       "−12140",
       "481440"
      ],
      [
       "6",
       "−2057900",
       "122720",
       "−4865300"
      ]
     ],
     "fig": [
      "nu-3-order"
     ],
     "figAt": {
      "nu-3-order": 3
     },
     "figH": {
      "nu-3-order": "Reorder the equations and check the diagonal"
     }
    },
    {
     "h": "A second divergent example: the rocket (course book)",
     "pts": [
      "<b>Example 18:</b> the upward velocity of a rocket is 106.8, 177.2, 279.2 m/s at t = 5, 8, 12 s. Find \\(v(t)=a_1t^2+a_2t+a_3\\) by Gauss-Seidel, from the guess \\((1,2,5)\\), two iterations.",
      "Putting the three times in v(t): \\[25a_1+5a_2+a_3=106.8\\] \\[64a_1+8a_2+a_3=177.2\\] \\[144a_1+12a_2+a_3=279.2\\]",
      "<b>Iteration 1:</b> \\[a_1=\\tfrac{106.8-5(2)-5}{25}=3.6720\\] \\[a_2=\\tfrac{177.2-64(3.6720)-5}{8}=-7.8510\\] \\[a_3=279.2-144(3.6720)-12(-7.8510)=-155.36\\] (The book prints \\(-7.8150\\) on one line: two digits swapped ‡.) Errors: 72.767%, 125.47%, 103.22%.",
      "<b>Iteration 2:</b> \\(12.056,\\ -54.882,\\ -798.34\\), errors 69.543%, 85.695%, 80.540%. (The vector on the next page prints \\(-798.54\\) ‡.)",
      "After six iterations: \\(3322.6,\\ -19049,\\ -249580\\), while the true solution is \\(0.29048,\\ 19.690,\\ 1.0857\\). It does not converge: rows 2 and 3 are not dominant (8 against 65, and 1 against 156).",
      "<b>Sign of trouble:</b> the errors stay near 76% and do not fall."
     ]
    },
    {
     "h": "Sheet 1, Gauss-Seidel part: a and d",
     "pts": [
      "<b>a)</b> The system of example 19, here from a <b>zero</b> start (the sheet gives no start): \\[x_1=\\tfrac{1-3x_2+5x_3}{12}\\] \\[x_2=\\tfrac{28-x_1-3x_3}{5}\\] \\[x_3=\\tfrac{76-3x_1-7x_2}{13}\\]",
      "Iterations: \\((0.0833,\\ 5.5833,\\ 2.8205)\\); \\((-0.1373,\\ 3.9351,\\ 3.7589)\\); \\((0.6658,\\ 3.2115,\\ 3.9632)\\); \\((0.9318,\\ 3.0357,\\ 3.9965)\\); \\((0.9896,\\ 3.0042,\\ 4.0002)\\). Solution \\((1,3,4)\\).",
      "<b>d)</b> \\[5x_1+x_2+x_3=7\\] \\[2x_1+6x_2+x_3=9\\] \\[x_1+2x_2+9x_3=12\\] Dominant: 5 against 2, 6 against 3, 9 against 3.",
      "<b>Iteration 1:</b> \\[x_1=\\tfrac75=1.4\\] \\[x_2=\\tfrac{9-2(1.4)}{6}=1.0333\\] \\[x_3=\\tfrac{12-1.4-2(1.0333)}{9}=0.9481\\] Then \\((1.0037,\\ 1.0074,\\ 0.9979)\\) and \\((0.9989,\\ 1.0007,\\ 1.0000)\\). Solution \\((1,1,1)\\)."
     ]
    },
    {
     "h": "Sheet 1, Gauss-Seidel part: b and c",
     "pts": [
      "<b>b)</b> \\[x_1+2x_2+x_3=2\\] \\[2x_1+5x_2+3x_3=1\\] \\[x_1+3x_2+4x_3=5\\] Not dominant (row 1: 1 against 3). No order fixes it: equations 1 and 2 would both need the place of \\(x_2\\). So we cannot promise convergence; we try.",
      "Iterations from zero: \\((2,\\ -0.6,\\ 1.2)\\); \\((2,\\ -1.32,\\ 1.74)\\); \\((2.9,\\ -2.004,\\ 2.028)\\); \\((3.98,\\ -2.6088,\\ 2.2116)\\); \\((5.006,\\ -3.1294,\\ 2.3455)\\).",
      "It <b>does converge</b>, but very slowly, to \\((11,\\ -6,\\ 3)\\): after 12 iterations it is only at \\((9.1431,\\ -5.1162,\\ 2.8014)\\) ‡. Jacobi on the same system diverges ‡. This is a real case of \"not dominant, may still converge\".",
      "<b>c)</b> \\[x_2+x_3=1\\] \\[x_1+2x_2+2x_3=1\\] \\[2x_1+x_2+2x_3=3\\] Here \\(a_{11}=0\\): Gauss-Seidel cannot start in this order. <b>Exchange equations 1 and 3.</b>",
      "New order: \\[x_1=\\tfrac12[3-x_2-2x_3]\\] \\[x_2=\\tfrac12[1-x_1-2x_3]\\] \\[x_3=1-x_2\\] Iterations: \\((1.5,\\ -0.25,\\ 1.25)\\); \\((0.375,\\ -0.9375,\\ 1.9375)\\); \\((0.0313,\\ -1.4531,\\ 2.4531)\\); \\((-0.2266,\\ -1.8398,\\ 2.8398)\\).",
      "It converges slowly to \\((-1,\\ -3,\\ 4)\\) ‡. Check: \\(-3+4=1\\); \\(-1-6+8=1\\); \\(-2-3+8=3\\). The other orders without a zero on the diagonal move away from the solution ‡."
     ]
    }
   ],
   "cards": [
    [
     "Gauss-Seidel method",
     "An iterative method for a system of linear equations; an improvement of Jacobi that uses the most recently calculated values."
    ],
    [
     "Gauss-Seidel formula",
     "\\[\\begin{aligned}x_i^{(k)}=\\frac{1}{a_{ii}}\\Big[&b_i-\\sum_{j\\lt i}a_{ij}x_j^{(k)}\\\\&-\\sum_{j\\gt i}a_{ij}x_j^{(k-1)}\\Big]\\end{aligned}\\]"
    ],
    [
     "The one difference between Jacobi and Gauss-Seidel",
     "Jacobi puts only old values (k - 1) on the right side; Gauss-Seidel puts new values (k) for the unknowns already found."
    ],
    [
     "\\(x_2^{(2)}\\) in Gauss-Seidel",
     "\\[x_2^{(2)}=\\frac{1}{a_{22}}[b_2-a_{21}x_1^{(2)}-a_{23}x_3^{(1)}]\\]"
    ],
    [
     "\\(x_3^{(k)}\\) in Gauss-Seidel (3 unknowns)",
     "\\[x_3^{(k)}=\\frac{1}{a_{33}}[b_3-a_{31}x_1^{(k)}-a_{32}x_2^{(k)}]\\]"
    ],
    [
     "When is \\(x_1^{(1)}\\) the same in both methods?",
     "Always, for the same start: no new value exists yet when the first unknown is computed."
    ],
    [
     "Does the order of computing matter?",
     "In Gauss-Seidel yes, because new values are used at once. In Jacobi no."
    ],
    [
     "Iterations in the 4-unknown lecture example",
     "Jacobi 10, Gauss-Seidel 5, for the same accuracy: Jacobi needs twice as many."
    ],
    [
     "Diagonally dominant matrix",
     "\\(|a_{ii}|\\ge\\sum_{j\\ne i}|a_{ij}|\\) in every row, and strictly greater in at least one row."
    ],
    [
     "Diagonal dominance and convergence",
     "If the matrix is diagonally dominant, Gauss-Seidel always converges. If not, it may or may not converge."
    ],
    [
     "Pitfall of iterative methods",
     "They may or may not converge to the solution."
    ],
    [
     "What to do if the matrix is not dominant",
     "Exchange the equations so that the large coefficients are on the diagonal. This is not possible for every system."
    ],
    [
     "Absolute relative approximate error",
     "\\[|\\epsilon_a|_i=\\left|\\frac{x_i^{new}-x_i^{old}}{x_i^{new}}\\right|\\times100\\]"
    ],
    [
     "When does the course book stop the iterations?",
     "When the absolute relative approximate error of each unknown is less than the pre-specified tolerance."
    ],
    [
     "Two advantages of iterative methods over elimination (course book)",
     "They give control of the round-off error in large systems, and a good initial guess makes convergence faster."
    ],
    [
     "Zero on the diagonal",
     "The method cannot start: division by zero. Exchange equations first (Sheet 1, system c)."
    ]
   ],
   "qa": [
    [
     "Solve by the Gauss-Seidel iterative method: \\[12x_1+3x_2-5x_3=1\\]\\[x_1+5x_2+3x_3=28\\]\\[3x_1+7x_2+13x_3=76\\] (Start from zero; five iterations.)",
     "The matrix is diagonally dominant (12 against 8, 5 against 4, 13 against 10), so the method converges. Rewrite: \\[x_1=\\tfrac{1-3x_2+5x_3}{12}\\] \\[x_2=\\tfrac{28-x_1-3x_3}{5}\\] \\[x_3=\\tfrac{76-3x_1-7x_2}{13}\\] Iteration 1: \\[x_1=\\tfrac{1}{12}=0.0833\\] \\[x_2=\\tfrac{28-0.0833}{5}=5.5833\\] \\[x_3=\\tfrac{76-0.25-39.0833}{13}=2.8205\\] Iteration 2: \\((-0.1373,\\ 3.9351,\\ 3.7589)\\). Iteration 3: \\((0.6658,\\ 3.2115,\\ 3.9632)\\). Iteration 4: \\((0.9318,\\ 3.0357,\\ 3.9965)\\). Iteration 5: \\((0.9896,\\ 3.0042,\\ 4.0002)\\). The solution is \\((1,3,4)\\).",
     "Sheet 1"
    ],
    [
     "Solve by the Gauss-Seidel iterative method: \\[x_1+2x_2+x_3=2\\]\\[2x_1+5x_2+3x_3=1\\]\\[x_1+3x_2+4x_3=5\\]",
     "The matrix is not diagonally dominant (row 1: 1 against 3), so convergence is not guaranteed. From zero, with \\(x_1=2-2x_2-x_3\\), \\(x_2=\\tfrac15[1-2x_1-3x_3]\\), \\(x_3=\\tfrac14[5-x_1-3x_2]\\): iteration 1 \\((2,\\ -0.6,\\ 1.2)\\); iteration 2 \\((2,\\ -1.32,\\ 1.74)\\); iteration 3 \\((2.9,\\ -2.004,\\ 2.028)\\); iteration 4 \\((3.98,\\ -2.6088,\\ 2.2116)\\); iteration 5 \\((5.006,\\ -3.1294,\\ 2.3455)\\). The values approach the exact solution \\((11,\\ -6,\\ 3)\\) very slowly.",
     "Sheet 1"
    ],
    [
     "Solve by the Gauss-Seidel iterative method: \\[x_2+x_3=1\\]\\[x_1+2x_2+2x_3=1\\]\\[2x_1+x_2+2x_3=3\\]",
     "\\(a_{11}=0\\), so the equations must be put in another order first. Exchange equations 1 and 3: \\[2x_1+x_2+2x_3=3\\] \\[x_1+2x_2+2x_3=1\\] \\[x_2+x_3=1\\] Then \\(x_1=\\tfrac12[3-x_2-2x_3]\\), \\(x_2=\\tfrac12[1-x_1-2x_3]\\), \\(x_3=1-x_2\\). From zero: \\((1.5,\\ -0.25,\\ 1.25)\\); \\((0.375,\\ -0.9375,\\ 1.9375)\\); \\((0.0313,\\ -1.4531,\\ 2.4531)\\); \\((-0.2266,\\ -1.8398,\\ 2.8398)\\). The values approach \\((-1,\\ -3,\\ 4)\\) slowly.",
     "Sheet 1"
    ],
    [
     "Solve by the Gauss-Seidel iterative method: \\[5x_1+x_2+x_3=7\\]\\[2x_1+6x_2+x_3=9\\]\\[x_1+2x_2+9x_3=12\\]",
     "Dominant matrix, so it converges. From zero: \\[x_1=\\tfrac75=1.4\\] \\[x_2=\\tfrac{9-2.8}{6}=1.0333\\] \\[x_3=\\tfrac{12-1.4-2.0667}{9}=0.9481\\] Iteration 2: \\[x_1=\\tfrac{7-1.0333-0.9481}{5}=1.0037\\] \\[x_2=\\tfrac{9-2.0074-0.9481}{6}=1.0074\\] \\[x_3=\\tfrac{12-1.0037-2.0148}{9}=0.9979\\] Iteration 3: \\((0.9989,\\ 1.0007,\\ 1.0000)\\). The solution is \\((1,1,1)\\).",
     "Sheet 1"
    ],
    [
     "Find the first two Gauss-Seidel iterations with zero start and compare with Jacobi: \\[8x_1+x_2+x_3=10\\] \\[x_1+8x_2+x_3=10\\] \\[x_1+x_2+8x_3=10\\]",
     "Gauss-Seidel, iteration 1: \\[x_1=\\tfrac{10}{8}=1.25\\] \\[x_2=\\tfrac{10-1.25}{8}=1.09375\\] \\[x_3=\\tfrac{10-1.25-1.09375}{8}=0.957031\\] Iteration 2: \\(0.993652,\\ 1.006165,\\ 1.000023\\). Jacobi gives 1.25 for all and then 0.9375 for all. The solution is \\((1,1,1)\\), so Gauss-Seidel is much closer after the same number of iterations.",
     "Lecture example"
    ],
    [
     "Explain the difference between the Jacobi and the Gauss-Seidel methods.",
     "Both solve each equation for its diagonal unknown and repeat. Jacobi computes all the new values from the previous iteration only. Gauss-Seidel uses each new value as soon as it is found: for \\(x_i^{(k)}\\) it takes \\(x_1^{(k)},\\dots,x_{i-1}^{(k)}\\) from the current iteration and the rest from iteration k - 1. The newer values are expected to be better, so it usually needs fewer iterations: 5 against 10 in the lecture's four-unknown example."
    ],
    [
     "Define a diagonally dominant matrix and state its importance for the Gauss-Seidel method.",
     "A is diagonally dominant if \\(|a_{ii}|\\ge\\sum_{j\\ne i}|a_{ij}|\\) for all i and \\(|a_{ii}|\\gt\\sum_{j\\ne i}|a_{ij}|\\) for at least one i. For such a matrix the Gauss-Seidel method always converges. If the matrix is not dominant, the method may or may not converge, and we try to exchange the equations to make it dominant."
    ]
   ],
   "quiz": [
    {
     "q": "Solving this system by the Gauss-Seidel iterative method from a zero start, the first iteration is\\[12x_1+3x_2-5x_3=1\\]\\[x_1+5x_2+3x_3=28\\]\\[3x_1+7x_2+13x_3=76\\]",
     "o": [
      [
       "\\(0.0833,\\ 5.6,\\ 5.8462\\)",
       "This is Jacobi: \\(\\frac{1}{12},\\ \\frac{28}{5},\\ \\frac{76}{13}\\), only the constants over the diagonal."
      ],
      [
       "\\(0.0833,\\ 5.5833,\\ 2.8205\\)",
       "Correct. \\(\\frac{1}{12}\\), then \\(\\frac{28-0.0833}{5}\\), then \\(\\frac{76-3(0.0833)-7(5.5833)}{13}\\): each new value is used at once."
      ],
      [
       "\\(0.5,\\ 4.9,\\ 3.0923\\)",
       "This is the course book's first iteration, which starts from \\((1,0,1)\\), not from zero."
      ],
      [
       "\\(0.0833,\\ 5.5833,\\ 5.8462\\)",
       "\\(x_3\\) was computed with the old zeros. It must use the new \\(x_1\\) and \\(x_2\\)."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "Solving this system by the Gauss-Seidel iterative method from a zero start, the second iteration is\\[5x_1+x_2+x_3=7\\]\\[2x_1+6x_2+x_3=9\\]\\[x_1+2x_2+9x_3=12\\]",
     "o": [
      [
       "\\(1.4,\\ 1.0333,\\ 0.9481\\)",
       "This is the first Gauss-Seidel iteration, one round too early."
      ],
      [
       "\\(0.8333,\\ 0.8111,\\ 0.8444\\)",
       "This is the second Jacobi iteration of the same system."
      ],
      [
       "\\(1.0037,\\ 1.0074,\\ 0.9979\\)",
       "Correct. It starts from the first iteration \\((1.4,\\ 1.0333,\\ 0.9481)\\) and uses each new value at once."
      ],
      [
       "\\(0.9989,\\ 1.0007,\\ 1\\)",
       "This is the third Gauss-Seidel iteration, one round too many."
      ]
     ],
     "a": 2,
     "src": "Sheet 1"
    },
    {
     "q": "This system is to be solved by the Gauss-Seidel iterative method. Which first step lets the method start <b>and</b> reach the solution?\\[x_2+x_3=1\\]\\[x_1+2x_2+2x_3=1\\]\\[2x_1+x_2+2x_3=3\\]",
     "o": [
      [
       "Start from ones, because a zero start is not allowed",
       "Any start may be used. The problem is the division by \\(a_{11}=0\\), whatever the start is."
      ],
      [
       "Exchange the first and the second equations",
       "This removes the zero, but the values then move away: \\((1,1,0)\\), \\((-1,1,2)\\), \\((-5,-1,7)\\), …"
      ],
      [
       "Nothing, since the second and third diagonal entries are nonzero",
       "Every diagonal entry is a divisor, so one zero is enough to stop the method."
      ],
      [
       "Exchange the first and the third equations",
       "Correct. \\(a_{11}=0\\) in the given order. After the exchange the diagonal is 2, 2, 1 and the values go slowly to \\((-1,-3,4)\\) ‡."
      ]
     ],
     "a": 3,
     "src": "Sheet 1"
    },
    {
     "q": "Which row of this system breaks the diagonal dominance condition?\\[x_1+2x_2+x_3=2\\]\\[2x_1+5x_2+3x_3=1\\]\\[x_1+3x_2+4x_3=5\\]",
     "o": [
      [
       "Row 1",
       "Correct. \\(|1|\\) is less than \\(2+1=3\\). Rows 2 and 3 give \\(5=5\\) and \\(4=4\\), which satisfy \\(\\ge\\)."
      ],
      [
       "Row 2",
       "Here \\(5=2+3\\). The condition in each row is \\(\\ge\\), so equality is accepted."
      ],
      [
       "Row 3",
       "Here \\(4=1+3\\), and equality is accepted by \\(\\ge\\)."
      ],
      [
       "No row breaks it",
       "Row 1 breaks it: its diagonal coefficient 1 is smaller than \\(2+1\\)."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "Use the Gauss-Seidel method with \\(x^{(0)}=(0,0,0)\\) to solve the system below. The first iteration is\\[8x_1+x_2+x_3=10\\]\\[x_1+8x_2+x_3=10\\]\\[x_1+x_2+8x_3=10\\]",
     "o": [
      [
       "\\(1.25,\\ 1.25,\\ 1.25\\)",
       "This is the first Jacobi iteration, which the slide shows before the Gauss-Seidel solution."
      ],
      [
       "\\(0.9375,\\ 0.9375,\\ 0.9375\\)",
       "This is the second Jacobi iteration of the same system."
      ],
      [
       "\\(1.25,\\ 1.09375,\\ 1.09375\\)",
       "\\(x_3\\) must also subtract the new \\(x_2=1.09375\\), not only \\(x_1\\)."
      ],
      [
       "\\(1.25,\\ 1.09375,\\ 0.957031\\)",
       "Correct. \\(\\frac{10}{8}\\), \\(\\frac{10-1.25}{8}\\), \\(\\frac{10-1.25-1.09375}{8}\\), with every new value used at once."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "In Example 2, starting from zero, the Gauss-Seidel value of \\(x_2^{(1)}\\) in the equation \\(-x_1+11x_2-x_3+3x_4=25\\) with \\(x_1^{(1)}=0.6\\) is",
     "o": [
      [
       "2.2727",
       "This is \\(\\frac{25}{11}\\), the Jacobi value. It ignores the new \\(x_1=0.6\\)."
      ],
      [
       "2.3273",
       "Correct. \\(\\frac{25+0.6+0-0}{11}=2.3273\\): \\(x_1\\) is new, \\(x_3\\) and \\(x_4\\) are still zero."
      ],
      [
       "2.2182",
       "This is \\(\\frac{25-0.6}{11}\\). The term \\(-x_1\\) becomes \\(+x_1\\) on the right side."
      ],
      [
       "2.0369",
       "This is \\(x_2^{(2)}\\), the value of the second iteration in the table."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "For the same accuracy in the four-unknown example of the lecture, how do the two methods compare?",
     "o": [
      [
       "Gauss-Seidel needs 10 iterations and Jacobi needs 5",
       "It is the other way round. The slide does write \"ten\" for Gauss-Seidel, but its fraction and table end at iteration 5."
      ],
      [
       "Both methods need 10 iterations, with different values",
       "Gauss-Seidel already gives \\(4\\times10^{-4}\\lt10^{-3}\\) at iteration 5."
      ],
      [
       "Jacobi needs 10 iterations and Gauss-Seidel needs 5",
       "Correct. The slide notes that Jacobi required twice as many iterations."
      ],
      [
       "Both methods need 5 iterations, with the same values",
       "At iteration 5 Jacobi still has \\(x_2=2.0114\\) and its ratio is about 0.029."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "Using the initial guess \\((1,\\ 0,\\ 1)\\), the first Gauss-Seidel iteration is\\[12x_1+3x_2-5x_3=1\\]\\[x_1+5x_2+3x_3=28\\]\\[3x_1+7x_2+13x_3=76\\]",
     "o": [
      [
       "\\(0.5,\\ 4.9,\\ 3.0923\\)",
       "Correct. Put the guess in, then use each new value at once: \\(\\frac{1-0+5}{12}\\), \\(\\frac{28-0.5-3}{5}\\), \\(\\frac{76-1.5-34.3}{13}\\)."
      ],
      [
       "\\(0.0833,\\ 5.5833,\\ 2.8205\\)",
       "This is the result from a zero start; the guess here is \\((1,0,1)\\)."
      ],
      [
       "\\(0.5,\\ 4.8,\\ 5.6154\\)",
       "This is Jacobi with the same guess: rows 2 and 3 used the old \\((1,0,1)\\)."
      ],
      [
       "\\(0.1468,\\ 3.7153,\\ 3.8118\\)",
       "This is the second iteration in the table of the course book."
      ]
     ],
     "a": 0,
     "src": "Book"
    },
    {
     "q": "For three unknowns, which formula gives \\(x_3^{(k)}\\) in the Gauss-Seidel method?",
     "o": [
      [
       "\\(\\frac{1}{a_{33}}[b_3-a_{31}x_1^{(k-1)}-a_{32}x_2^{(k-1)}]\\)",
       "All the values are old here, so this is the Jacobi formula."
      ],
      [
       "\\(\\frac{1}{a_{33}}[b_3-a_{31}x_1^{(k)}-a_{32}x_2^{(k)}]\\)",
       "Correct. Both \\(x_1\\) and \\(x_2\\) were found earlier in the same iteration, so both are new."
      ],
      [
       "\\(\\frac{1}{a_{33}}[b_3-a_{31}x_1^{(k)}-a_{32}x_2^{(k-1)}]\\)",
       "\\(x_2^{(k)}\\) is already known when \\(x_3\\) is computed, so the old value should not be used."
      ],
      [
       "\\(\\frac{1}{a_{33}}[b_3-a_{31}x_1^{(k)}-a_{33}x_3^{(k)}]\\)",
       "\\(x_3^{(k)}\\) cannot be computed from itself; the slide has the same slip in one line."
      ]
     ],
     "a": 1
    },
    {
     "q": "The first Gauss-Seidel iteration from a zero start for this system is\\[4x_1+x_2+x_3=12\\]\\[x_1+5x_2+2x_3=13\\]\\[2x_1+x_2+10x_3=25\\]",
     "o": [
      [
       "\\(3,\\ 2.6,\\ 2.5\\)",
       "This is Jacobi: each right-hand side over its diagonal coefficient."
      ],
      [
       "\\(3,\\ 2,\\ 1.9\\)",
       "The new \\(x_2=2\\) was not subtracted in the third equation."
      ],
      [
       "\\(3,\\ 3.2,\\ 3.42\\)",
       "The known terms were added on the right side instead of subtracted."
      ],
      [
       "\\(3,\\ 2,\\ 1.7\\)",
       "Correct. Each new value goes into the next equation: \\(\\frac{12}{4}=3\\), \\(\\frac{13-3}{5}=2\\), \\(\\frac{25-2(3)-2}{10}=1.7\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "From \\(x^{(1)}=(3,\\ 2,\\ 1.7)\\), the second Gauss-Seidel iteration for this system is\\[4x_1+x_2+x_3=12\\]\\[x_1+5x_2+2x_3=13\\]\\[2x_1+x_2+10x_3=25\\]",
     "o": [
      [
       "\\(2.075,\\ 1.505,\\ 1.9345\\)",
       "Correct. Each unknown uses the newest values: \\(\\frac{12-2-1.7}{4}\\), \\(\\frac{13-2.075-3.4}{5}\\), \\(\\frac{25-4.15-1.505}{10}\\)."
      ],
      [
       "\\(2.075,\\ 1.32,\\ 1.7\\)",
       "Only \\(x_1\\) is right. Rows 2 and 3 used the old values \\(3\\) and \\(2\\)."
      ],
      [
       "\\(1.725,\\ 1,\\ 1.64\\)",
       "This is the second Jacobi iteration, which starts from \\((3,\\ 2.6,\\ 2.5)\\)."
      ],
      [
       "\\(2.075,\\ 1.505,\\ 2.142\\)",
       "In row 3 \\(x_1\\) was subtracted without its coefficient 2: the term is \\(2(2.075)=4.15\\), not 2.075."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which coefficient matrix is diagonally dominant?",
     "o": [
      [
       "\\(\\begin{bmatrix}6&2&-5\\\\1&4&2\\\\2&-1&5\\end{bmatrix}\\)",
       "Row 1 fails: \\(|2|+|-5|=7\\) is more than 6. Absolute values are added, not the signed numbers."
      ],
      [
       "\\(\\begin{bmatrix}6&2&-3\\\\1&4&2\\\\5&-1&5\\end{bmatrix}\\)",
       "Row 3 fails: \\(5+1=6\\) is more than 5. All rows must satisfy the condition."
      ],
      [
       "\\(\\begin{bmatrix}6&2&-3\\\\1&4&3\\\\2&-1&5\\end{bmatrix}\\)",
       "Correct. \\(6\\ge5\\), \\(4\\ge4\\), \\(5\\ge3\\), and rows 1 and 3 are strictly greater."
      ],
      [
       "\\(\\begin{bmatrix}3&2&-1\\\\1&4&3\\\\2&-3&5\\end{bmatrix}\\)",
       "Every row is only equal to the sum of the others; at least one row must be strictly greater."
      ]
     ],
     "a": 2
    },
    {
     "q": "An unknown changes from 1.6 to 2.0 in one iteration. Its absolute relative approximate error is",
     "o": [
      [
       "25%",
       "This divides by the old value 1.6. The formula of the course book divides by the new one."
      ],
      [
       "20%",
       "Correct. \\(\\left|\\frac{2.0-1.6}{2.0}\\right|\\times100=20\\%\\): the change is divided by the new value."
      ],
      [
       "40%",
       "This is the change 0.4 times 100, without dividing by any value."
      ],
      [
       "0.2%",
       "The ratio is 0.2, and it still has to be multiplied by 100 to become a percentage."
      ]
     ],
     "a": 1
    },
    {
     "q": "True or false: if the coefficient matrix is not diagonally dominant, the Gauss-Seidel method certainly diverges.",
     "o": [
      [
       "True",
       "The course book says \"may or may not converge\". Sheet 1 system b is not dominant and still converges slowly."
      ],
      [
       "False",
       "Correct. It may or may not converge. Dominance guarantees convergence, but it is not necessary."
      ]
     ],
     "a": 1
    },
    {
     "q": "Starting from the same \\(x^{(0)}\\), which value is always the same in Jacobi and Gauss-Seidel?",
     "o": [
      [
       "\\(x_1^{(1)}\\)",
       "Correct. When the first unknown is computed there is no new value to use yet."
      ],
      [
       "\\(x_2^{(1)}\\)",
       "Gauss-Seidel already uses the new \\(x_1^{(1)}\\) here, so the values usually differ."
      ],
      [
       "\\(x_3^{(1)}\\)",
       "In Gauss-Seidel it uses two new values, in Jacobi none, so it usually differs."
      ],
      [
       "\\(x_1^{(2)}\\)",
       "It uses \\(x_2^{(1)}\\) and \\(x_3^{(1)}\\), which are already different in the two methods."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which iterative method is considered an improvement over the Jacobi method?",
     "o": [
      [
       "Newton method",
       "Newton's method finds a root of a non-linear equation f(x) = 0; Jacobi solves a linear system."
      ],
      [
       "Gauss-Seidel method",
       "Correct. Gauss-Seidel is Jacobi with one change: each new value is used at once in the next equation, so it usually needs fewer iterations. (L3, The idea)"
      ],
      [
       "Conjugate gradient method",
       "It also solves linear systems, but it is a different idea, not Jacobi with a change, and it is not in this course ‡."
      ],
      [
       "Lagrange method",
       "Lagrange builds an interpolating polynomial through given points; it does not solve a system."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The first iteration of the Gauss-Seidel method for \\(x_1\\) in the following linear system, using \\(x^{(0)}=0\\):\\[10x_1-x_2=9\\]\\[-x_1+10x_2-2x_3=7\\]\\[-2x_2+10x_3=6\\]\\(x_1^{(1)}=\\)",
     "o": [
      [
       "0.05",
       "With \\(x_2=0\\) the first equation is \\(10x_1=9\\); 0.05 would need 0.5 on the right side."
      ],
      [
       "0.9",
       "Correct. \\(x_1^{(1)}=\\frac{1}{10}[9+x_2^{(0)}]=\\frac{9+0}{10}=0.9\\). For \\(x_1\\) the first iteration is the same in Jacobi and Gauss-Seidel. (L3, Gauss-Seidel formula)"
      ],
      [
       "0.55",
       "Put it back: \\(10(0.55)=5.5\\), but the first equation needs 9 when \\(x_2=0\\)."
      ],
      [
       "0.76",
       "0.758, about 0.76, is \\(x_3^{(1)}\\) of the same system; the question asks for \\(x_1^{(1)}\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The first iteration of the Gauss-Seidel method for the following linear system, using \\(x^{(0)}=0\\), is\\[10x_1+x_2+2x_3=44\\]\\[2x_1+10x_2+x_3=51\\]\\[x_1+2x_2+10x_3=61\\]",
     "o": [
      [
       "\\(x_1=4.4,\\ x_2=4.22,\\ x_3=4.861\\)",
       "Correct. \\(x_1=\\frac{44}{10}=4.4\\), \\(x_2=\\frac{51-2(4.4)}{10}=4.22\\), \\(x_3=\\frac{61-4.4-2(4.22)}{10}=4.816\\). The paper prints 4.861: two digits are swapped, and this is still the only possible option. (L3, Gauss-Seidel formula)"
      ],
      [
       "\\(x_1=0.444,\\ x_2=0.1111,\\ x_3=0.555\\)",
       "\\(x_1\\) must be \\(\\frac{44}{10}=4.4\\); this value is about ten times too small."
      ],
      [
       "\\(x_1=0.895,\\ x_2=0.342,\\ x_3=0.761\\)",
       "The first equation gives \\(x_1=4.4\\) when the others are zero, so 0.895 is wrong from the start."
      ],
      [
       "\\(x_1=0.345,\\ x_2=0.342,\\ x_3=0.723\\)",
       "All three are far too small: with zeros the right sides 44, 51, 61 over 10 are above 4."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The second iteration of the Gauss-Seidel method for \\(x_2\\) in the linear system, using \\(x^{(0)}=0\\), is",
     "o": [
      [
       "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[b_2-a_{21}x_1^{(2)}-a_{23}x_3^{(1)}\\right]\\)",
       "Correct. Row 2 is solved for \\(x_2\\) with the newest values: \\(x_1\\) was already found in iteration 2, while \\(x_3\\) is still from iteration 1. (L3, Gauss-Seidel formula)"
      ],
      [
       "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[b_2-a_{21}x_1^{(2)}\\right]\\)",
       "The \\(x_3\\) term is missing. It is zero only in the first iteration; in the second, \\(x_3^{(1)}\\) is known."
      ],
      [
       "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[a_{21}x_1^{(2)}-a_{23}x_3^{(1)}\\right]\\)",
       "The right side \\(b_2\\) is missing, and the \\(x_1\\) term must be subtracted."
      ],
      [
       "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[b_2-a_{22}x_1^{(2)}\\right]\\)",
       "\\(a_{22}\\) multiplies \\(x_2\\), not \\(x_1\\); the coefficient of \\(x_1\\) in row 2 is \\(a_{21}\\), and the \\(x_3\\) term is missing."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The first iteration of the Gauss-Seidel method (start from zero) for\\[45x_1+2x_2+3x_3=58\\]\\[-3x_1+22x_2+2x_3=47\\]\\[5x_1+x_2+20x_3=67\\]is",
     "o": [
      [
       "\\(x_1=0.76,\\ x_2=0.56,\\ x_3=0.38\\)",
       "45(0.76) = 34.2, but the first equation with zeros needs 58."
      ],
      [
       "\\(x_1=0.65,\\ x_2=0.23,\\ x_3=0.46\\)",
       "45(0.65) = 29.25, but the first equation with zeros needs 58."
      ],
      [
       "\\(x_1=1.2888,\\ x_2=2.3121,\\ x_3=2.9121\\)",
       "Correct. \\(x_1=\\frac{58}{45}=1.2889\\), \\(x_2=\\frac{47+3(1.2889)}{22}=2.3121\\), \\(x_3=\\frac{67-5(1.2889)-2.3121}{20}=2.9122\\). The paper cuts the digits instead of rounding. (L3, Gauss-Seidel formula)"
      ],
      [
       "\\(x_1=1.23,\\ x_2=1.34,\\ x_3=1.28\\)",
       "\\(x_1=\\frac{58}{45}\\) is 1.2888, not 1.23, and \\(x_2\\) must be above 2 because 47 over 22 is already 2.136."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "The second iteration of the Gauss-Seidel method (start from zero) for\\[45x_1+2x_2+3x_3=58\\]\\[-3x_1+22x_2+2x_3=47\\]\\[5x_1+x_2+20x_3=67\\]is",
     "o": [
      [
       "\\(x_1=0.99198,\\ x_2=2.00689,\\ x_3=3.00166\\)",
       "Correct. \\(x_1=\\frac{58-2(2.3121)-3(2.9122)}{45}=0.99198\\), \\(x_2=\\frac{47+3(0.99198)-2(2.9122)}{22}=2.00689\\), \\(x_3=\\frac{67-5(0.99198)-2.00689}{20}=3.00166\\). (L3, Gauss-Seidel formula)"
      ],
      [
       "\\(x_1=0.879,\\ x_2=0.765,\\ x_3=0.145\\)",
       "The first iteration was 1.2889, 2.3121, 2.9122 and the solution is 1, 2, 3; \\(x_3\\) cannot fall to 0.145."
      ],
      [
       "\\(x_1=0.761,\\ x_2=0.763,\\ x_3=0.135\\)",
       "Put it in the third equation: 5(0.761) + 0.763 + 20(0.135) is about 7.3, far from 67."
      ],
      [
       "\\(x_1=0.872,\\ x_2=0.982,\\ x_3=0.431\\)",
       "Put it in the second equation: -3(0.872) + 22(0.982) + 2(0.431) is about 19.9, far from 47."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The first iteration of the Gauss-Seidel method for the following linear system, using \\(x^{(0)}=0\\), is\\[3x_1-x_2+x_3=1\\]\\[3x_1+6x_2+2x_3=0\\]\\[3x_1+3x_2+7x_3=4\\]",
     "o": [
      [
       "\\(x_1=0.33333,\\ x_2=0.166667,\\ x_3=0.5\\)",
       "Correct. \\(x_1=\\frac13=0.33333\\), \\(x_2=\\frac{0-3(0.33333)}{6}=-0.166667\\), \\(x_3=\\frac{4-3(0.33333)-3(-0.166667)}{7}=0.5\\). The paper lost the minus sign of \\(x_2\\); the other two values fit only this option. (L3, solved exercise)"
      ],
      [
       "\\(x_1=0.8888,\\ x_2=0.18888,\\ x_3=0.7\\)",
       "The first equation with zeros is \\(3x_1=1\\), so \\(x_1\\) is 0.33333, not 0.8888."
      ],
      [
       "\\(x_1=0.3785,\\ x_2=0.1459,\\ x_3=0.3\\)",
       "\\(x_1=\\frac13=0.33333\\) exactly; 0.3785 would need 1.1355 on the right side."
      ],
      [
       "\\(x_1=0.3488,\\ x_2=0.3444,\\ x_3=0.666\\)",
       "\\(3(0.3488)\\) is 1.0464, not 1; and \\(x_2\\) has the size \\(\\frac16\\), half of what is written."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Version 1"
    },
    {
     "q": "For the following linear system with \\(x^{(0)}=0\\), a past paper asked for the Gauss-Seidel values and no option is exact. Which option has the right \\(x_1^{(1)}\\) (it is in fact the first Jacobi iteration)?\\[10x_1-x_2=9\\]\\[-x_1+10x_2-2x_3=7\\]\\[-2x_2+10x_3=6\\]",
     "o": [
      [
       "9, 3.5, 4",
       "The first equation is \\(10x_1=9\\), so \\(x_1=0.9\\). Here 9 was not divided by 10."
      ],
      [
       "0.9, 0.7, 0.6",
       "Correct. This is the intended choice, but <b>no option is exact</b>. True first Gauss-Seidel iteration: 0.9, \\(\\frac{7+0.9}{10}=0.79\\), \\(\\frac{6+2(0.79)}{10}=0.758\\). The values 0.9, 0.7, 0.6 are the first <b>Jacobi</b> iteration (each right side over 10). It is marked because it is the only option with the right \\(x_1=0.9\\). (L3, Gauss-Seidel formula)"
      ],
      [
       "0.8, 0.6, 0.7",
       "\\(x_1=\\frac{9}{10}\\) is 0.9, not 0.8, so this option is wrong from the first value in either method."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "The first iteration of the Gauss-Seidel method for the following linear system, using \\(x^{(0)}=0\\), is\\[3x_1-x_2+x_3=1\\]\\[3x_1+6x_2+2x_3=0\\]\\[3x_1+3x_2+7x_3=4\\]",
     "o": [
      [
       "\\(x_1=0.3333,\\ x_2=-1.6667,\\ x_3=0.5\\)",
       "Correct. \\(x_1=\\frac13=0.3333\\), \\(x_2=\\frac{0-3(0.3333)}{6}=-0.16667\\), \\(x_3=\\frac{4-1+0.5}{7}=0.5\\). The paper prints -1.6667: the decimal point is one place off. The other two values are right and no other option has a correct value, so this option is the one meant. (L3, solved exercise)"
      ],
      [
       "\\(x_1=0.4444,\\ x_2=0.888,\\ x_3=0.666\\)",
       "The first equation with zeros is \\(3x_1=1\\), so \\(x_1\\) is 0.3333, not 0.4444."
      ],
      [
       "\\(x_1=0.444,\\ x_2=0.345,\\ x_3=0.222\\)",
       "\\(x_1\\) must be 0.3333, and \\(x_2=\\frac{-3x_1}{6}\\) must be negative, not 0.345."
      ]
     ],
     "a": 0,
     "src": "Exam 2020/21"
    },
    {
     "q": "The third iteration of the Gauss-Seidel method for the following linear system, using \\(x^{(0)}=0\\), is\\[3x_1-x_2+x_3=1\\]\\[3x_1+6x_2+2x_3=0\\]\\[3x_1+3x_2+7x_3=4\\]",
     "o": [
      [
       "\\(x_1=0.5291,\\ x_2=-0.2328,\\ x_3=0.648526\\)",
       "Correct. Iterations: (0.3333, -0.1667, 0.5), (0.1111, -0.2222, 0.6190), (0.05291, -0.23280, 0.648526). The paper prints 0.5291 for 0.05291: a zero was lost. The other two values match exactly and fit no other option, so this option is the one meant. (L3, solved exercise)"
      ],
      [
       "\\(x_1=0.76,\\ x_2=0.999,\\ x_3=0.546\\)",
       "\\(x_2=-\\frac{3x_1+2x_3}{6}\\) must be negative when the others are positive; 0.999 cannot be."
      ],
      [
       "\\(x_1=0.983,\\ x_2=0.811,\\ x_3=0.777\\)",
       "\\(x_2\\) must be negative here, and \\(x_1\\) falls: 0.3333, 0.1111, 0.0529, so it cannot be 0.983."
      ]
     ],
     "a": 0,
     "src": "Exam 2020/21"
    }
   ]
  },
  {
   "n": 4,
   "title": "Newton-Raphson Method",
   "notes": [
    {
     "h": "Non-linear equations and their roots",
     "pts": [
      "A <b>root</b> of the equation \\(f(x)=0\\) is a number that makes f zero. It is also called a <b>zero</b> of the function f. On the graph it is the point where the curve meets the x axis.",
      "A <b>non-linear equation</b> is one that is not of the form \\(ax+b=0\\): it has powers such as \\(x^3\\), or functions such as \\(e^x\\) and \\(\\cos x\\). Examples from the course: \\(2x^3+x^2-1=0\\), \\(x+e^x=0\\), \\(e^{-x}-x=0\\).",
      "Most of them have no simple formula for the root, so we use an <b>iterative method</b>: start from a guess, improve it with the same formula again and again, and stop when the answer is accurate enough.",
      "The course teaches three such methods: <b>Newton-Raphson</b> (this lecture), <b>bisection</b> (Lecture 5) and <b>fixed point</b> (Lecture 6)."
     ]
    },
    {
     "h": "What Newton-Raphson is, and three ways to reach it",
     "pts": [
      "<b>Newton's (or the Newton-Raphson) method</b> is one of the most powerful and well-known numerical methods for solving a root-finding problem.",
      "The slides name <b>three ways</b> to introduce it: (1) <b>graphically</b>, with tangents, as in calculus; (2) as a technique to obtain <b>faster convergence</b> than other types of functional iteration; (3) from <b>Taylor polynomials</b>.",
      "The Taylor way is the one the lecture follows, because it gives not only the method but also a <b>bound for the error</b> of the approximation."
     ]
    },
    {
     "h": "Deriving Newton's formula from the Taylor series",
     "pts": [
      "<b>Assumptions</b>: \\(f\\in C^2[a,b]\\) (f, f' and f'' are continuous). \\(p\\) is the root, and \\(p_0\\in[a,b]\\) is an approximation to it with \\(f'(p_0)\\ne0\\) and \\(|p-p_0|\\) small.",
      "<b>Step 1</b>. Write the first Taylor polynomial about \\(p_0\\), with its remainder, at \\(x=p\\): \\[f(p)=f(p_0)+(p-p_0)f'(p_0)\\] \\[\\qquad+\\frac{(p-p_0)^2}{2}f''(\\xi(p))\\] where \\(\\xi(p)\\) lies between p and \\(p_0\\). (The slides print this letter once as ζ and once as ξ; it is the same number ‡.)",
      "<b>Step 2</b>. p is the root, so \\(f(p)=0\\): \\[0=f(p_0)+(p-p_0)f'(p_0)\\] \\[\\qquad+\\frac{(p-p_0)^2}{2}f''(\\xi(p))\\]",
      "<b>Step 3</b>. \\(|p-p_0|\\) is small, so \\((p-p_0)^2\\) is <b>much smaller</b>. Drop that term: \\[0\\approx f(p_0)+(p-p_0)f'(p_0)\\]",
      "<b>Step 4</b>. Solve for p. The result is the next approximation \\(p_1\\): \\[p\\approx p_0-\\frac{f(p_0)}{f'(p_0)}\\equiv p_1\\]",
      "<b>The error</b>: keep the dropped term and you get \\[p-p_1=-\\frac{(p-p_0)^2}{2}\\cdot\\frac{f''(\\xi)}{f'(p_0)}\\] The new error depends on the <b>square</b> of the old one. That is why Newton is so fast: near the root the number of correct digits about doubles in every step ‡."
     ],
     "fig": [
      "nu-4-taylor"
     ],
     "figAt": {
      "nu-4-taylor": 4
     },
     "figH": {
      "nu-4-taylor": "The derivation on the graph: the tangent, the remainder, and p₁"
     }
    },
    {
     "h": "The Newton-Raphson formula and its tangents",
     "pts": [
      "Start with an initial approximation \\(p_0\\) and generate the sequence \\(\\{p_n\\}\\) by \\[p_n=p_{n-1}-\\frac{f(p_{n-1})}{f'(p_{n-1})},\\quad n\\ge1\\]",
      "The papers print the same formula with x. Learn this form: it came as a choice in all five papers that have choice questions. \\[x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\]",
      "Three things to check in the options: the sign is <b>minus</b>, the bottom is the <b>derivative</b>, and everything on the right side uses the <b>current</b> value \\(x_n\\).",
      "<b>Figure on the slide</b>: the method uses successive <b>tangents</b>. \\(p_1\\) is the x-intercept of the tangent line to the graph of f at \\((p_0,f(p_0))\\). \\(p_2\\) is the x-intercept of the tangent at \\((p_1,f(p_1))\\), and so on.",
      "In that figure \\(p_0\\) is left of the root p, where the curve is below the axis. Its tangent (slope \\(f'(p_0)\\)) is not steep, so \\(p_1\\) lands to the right of p. The tangent at \\(p_1\\) (slope \\(f'(p_1)\\)) is steeper and \\(p_2\\) is already very near p.",
      "<b>Same formula from the slope</b> (course book): the slope of the tangent at \\(x_i\\) is \\(F'(x_i)=\\frac{F(x_i)-0}{x_i-x_{i+1}}\\), because we wish \\(F(x_{i+1})=0\\). Rearranged, it is \\(x_{i+1}=x_i-\\frac{F(x_i)}{F'(x_i)}\\)."
     ],
     "fig": [
      "nu-4-tangent"
     ],
     "figAt": {
      "nu-4-tangent": 4
     },
     "figH": {
      "nu-4-tangent": "Newton-Raphson step by step: draw the tangent, fill the table"
     }
    },
    {
     "h": "Choosing the start value",
     "pts": [
      "If the question gives the interval [a, b], start in its <b>middle</b>: \\[x_0=\\frac{a+b}{2}\\] The lecture slides do not write this rule ‡, but Final 2020/2021 asked for it as a choice question and this is its answer.",
      "If no interval is given, make a <b>sign table</b>: put x = 0, 1, 2, 3 (and -1, -2) in f and look for two neighbours with <b>opposite signs</b>. A continuous function must cross zero between them.",
      "Table above, for \\(f(x)=3x^2+3x-5\\): the sign changes between 0 and 1, so \\(x_0=\\frac{0+1}{2}=0.5\\).",
      "If the question gives \\(x_0\\) itself, use it. A different start can lead to a <b>different root</b>: \\(x^2-8x+11=0\\) goes to 6.2361 from \\(x_0=6\\) and to 1.7639 from \\(x_0=2\\)."
     ],
     "table": [
      [
       "x",
       "0",
       "1",
       "2"
      ],
      [
       "f(x)",
       "-5",
       "1",
       "13"
      ],
      [
       "Sign",
       "-",
       "+",
       "+"
      ]
     ],
     "fig": [
      "nu-4-start",
      "nu-4-basin"
     ],
     "figAt": {
      "nu-4-start": 2,
      "nu-4-basin": 3
     },
     "figH": {
      "nu-4-start": "No interval? The sign table finds x₀",
      "nu-4-basin": "Move the start: which root do you reach?"
     }
    },
    {
     "h": "The steps, and when to stop",
     "pts": [
      "<b>(1)</b> Write \\(f(x)\\) with everything on one side and 0 on the other. <b>(2)</b> Find \\(f'(x)\\). <b>(3)</b> Find \\(x_0\\). <b>(4)</b> Put \\(x_0\\) in the formula to get \\(x_1\\), then \\(x_1\\) to get \\(x_2\\), and so on. <b>(5)</b> Stop, and write the root.",
      "<b>\"Accurate to k decimal places\"</b>: stop when two successive values are the same in the first k decimals. For three decimals: 0.65945, 0.65730, 0.65730, so stop and write 0.657.",
      "<b>\"Find the first three iterations\"</b>: calculate \\(x_1,x_2,x_3\\) and stop there, even if they have not settled. \\(x_0\\) is the start, not an iteration.",
      "<b>Rounding</b>: work with at least two decimals more than the question wants, and round only what you write as the final answer. Angles are in <b>radians</b>.",
      "<b>Check</b>: put the final value in f. It must be almost zero."
     ],
     "fig": [
      "nu-4-stop"
     ],
     "figAt": {
      "nu-4-stop": 1
     },
     "figH": {
      "nu-4-stop": "When to stop: wait until the decimals repeat"
     }
    },
    {
     "h": "Worked example 1: 3x² + 3x - 5 = 0 to four decimals",
     "pts": [
      "This is the essay of Final 2020/2021 (with [0, 1]) and Final 2021/2022 (without an interval). \\[f(x)=3x^2+3x-5\\] \\[f'(x)=6x+3\\]",
      "\\(f(0)=-5\\) and \\(f(1)=1\\): opposite signs, so \\(x_0=0.5\\).",
      "First step in full: \\[x_1=0.5-\\frac{-2.75}{6}=0.958333\\] Minus a negative becomes plus. The other steps are in the table above.",
      "\\(x_3\\) and \\(x_4\\) agree in the first four decimals, so <b>x ≈ 0.8844</b>. Check with the quadratic formula: \\(\\frac{-3+\\sqrt{69}}{6}=0.884437\\)."
     ],
     "table": [
      [
       "n",
       "\\(x_n\\)",
       "\\(f(x_n)\\)",
       "\\(f'(x_n)\\)",
       "\\(x_{n+1}\\)"
      ],
      [
       "0",
       "0.5",
       "-2.75",
       "6",
       "0.958333"
      ],
      [
       "1",
       "0.958333",
       "0.630208",
       "8.75",
       "0.886310"
      ],
      [
       "2",
       "0.886310",
       "0.015562",
       "8.317857",
       "0.884439"
      ],
      [
       "3",
       "0.884439",
       "0.000011",
       "8.306631",
       "0.884437"
      ]
     ]
    },
    {
     "h": "Worked example 2: 2x³ + x² - 1 = 0 to three decimals",
     "pts": [
      "Sheet 2 question 1, and the essay of Final 2023/2024. The sheet says only \"accurate to decimal places\" without a number; the paper says <b>three</b>. \\[f(x)=2x^3+x^2-1\\] \\[f'(x)=6x^2+2x\\]",
      "\\(f(0)=-1\\), \\(f(1)=2\\), so the root is in [0, 1] and \\(x_0=0.5\\). \\[x_1=0.5-\\frac{-0.5}{2.5}=0.7\\]",
      "\\(x_3=0.657304\\) and \\(x_4=0.657298\\) both give 0.657, so <b>x ≈ 0.657</b>.",
      "Why \"exactly one real root\"? For x &gt; 0 the function only rises, and for x ≤ 0 its highest value is \\(f(-\\frac13)=-\\frac{26}{27}\\), still below zero ‡."
     ],
     "table": [
      [
       "n",
       "\\(x_n\\)",
       "\\(f(x_n)\\)",
       "\\(f'(x_n)\\)",
       "\\(x_{n+1}\\)"
      ],
      [
       "0",
       "0.5",
       "-0.5",
       "2.5",
       "0.7"
      ],
      [
       "1",
       "0.7",
       "0.176",
       "4.34",
       "0.659447"
      ],
      [
       "2",
       "0.659447",
       "0.008418",
       "3.928116",
       "0.657304"
      ],
      [
       "3",
       "0.657304",
       "0.000023",
       "3.906899",
       "0.657298"
      ]
     ]
    },
    {
     "h": "Worked example 3: the first three iterations of x³ - 3x² - 4 = 0",
     "pts": [
      "Interval [1, 4]. Essay in Final 2022/2023 version 2, and a choice question in Final 2021/2022. \\[f'(x)=3x^2-6x\\] \\[x_0=\\frac{1+4}{2}=2.5\\]",
      "\\[x_1=2.5-\\frac{-7.125}{3.75}=4.4\\] \\[x_2=4.4-\\frac{23.104}{31.68}=3.6707\\] \\[x_3=3.6707-\\frac{5.0372}{18.3980}=3.3969\\]",
      "Answer: <b>4.4, 3.6707, 3.3969</b>. Notice that \\(x_1=4.4\\) jumped outside [1, 4]. That is allowed: Newton does not keep the root inside an interval. The next values are 3.3562 and 3.3553 (the root).",
      "The 2021/2022 option prints \\(x_3=3.35\\). The exact third iterate is 3.3969, and 3.356 is \\(x_4\\) ‡. It is still the only possible option."
     ]
    },
    {
     "h": "Short ones from the choice questions",
     "pts": [
      "Table above: three equations the papers used, with the start they gave.",
      "\\(x^2-2=0\\), \\(x_0=1\\): \\(x_1=1-\\frac{-1}{2}=1.5\\). This is Final 2022/2023 version 1.",
      "\\(x^2-3=0\\), \\(x_0=1\\): \"the subsequent estimate\" means the <b>next</b> one, \\(x_1=1-\\frac{-2}{2}=2\\) (Final 2020/2021). The option 1.732143 is \\(x_3\\).",
      "\\(x^2-8x+11=0\\), \\(x_0=6\\): \\(f'(x)=2x-8\\), so \\(x_1=6-\\frac{-1}{4}=6.25\\) (Final 2025/2026). The exact root is \\(4+\\sqrt5=6.236068\\)."
     ],
     "table": [
      [
       "Equation",
       "\\(x_0\\)",
       "\\(x_1\\)",
       "\\(x_2\\)",
       "\\(x_3\\)"
      ],
      [
       "\\(x^2-2=0\\)",
       "1",
       "1.5",
       "1.416667",
       "1.414216"
      ],
      [
       "\\(x^2-3=0\\)",
       "1",
       "2",
       "1.75",
       "1.732143"
      ],
      [
       "\\(x^2-8x+11=0\\)",
       "6",
       "6.25",
       "6.236111",
       "6.236068"
      ]
     ]
    },
    {
     "h": "Finding the iterative formula of a function (Sheet 2, question 3)",
     "pts": [
      "\"Find the iterative formula\" means: put f and f' in Newton's formula and stop. No numbers are needed. Simplifying is optional but makes the calculator work shorter.",
      "<b>a)</b> \\(f(x)=x^3-6x^2\\), \\(f'(x)=3x^2-12x\\): \\[x_{n+1}=x_n-\\frac{x_n^3-6x_n^2}{3x_n^2-12x_n}\\] \\[=\\frac{2x_n(x_n-3)}{3(x_n-4)}\\]",
      "<b>b)</b> \\(f(x)=x^4-x^3+x^2-x\\), \\(f'(x)=4x^3-3x^2+2x-1\\): \\[x_{n+1}=x_n-\\frac{x_n^4-x_n^3+x_n^2-x_n}{4x_n^3-3x_n^2+2x_n-1}\\] \\[=\\frac{3x_n^4-2x_n^3+x_n^2}{4x_n^3-3x_n^2+2x_n-1}\\]",
      "<b>c)</b> \\(f(x)=x^2-4\\), \\(f'(x)=2x\\): \\[x_{n+1}=x_n-\\frac{x_n^2-4}{2x_n}\\] \\[=\\frac12\\left(x_n+\\frac{4}{x_n}\\right)\\] From \\(x_0=3\\): 2.166667, 2.006410, 2.000010, so it goes to the root 2.",
      "Useful pattern: for any square root \\(\\sqrt N\\), solve \\(x^2-N=0\\) with \\(x_{n+1}=\\frac12(x_n+\\frac{N}{x_n})\\) ‡."
     ]
    },
    {
     "h": "The other sheet equations: a cubic and two with e",
     "pts": [
      "<b>Question 2</b>: \\(f(x)=x^3-2x^2+x-3\\), \\(f'(x)=3x^2-4x+1\\). \\(f(2)=-1\\), \\(f(3)=9\\), so \\(x_0=2.5\\): 2.230769, 2.176650, 2.174562, 2.174559. <b>x ≈ 2.1746</b>. (From \\(x_0=2\\): 2.2, 2.175, 2.174560, the same root.) The sheet lost its number of decimals; four are shown.",
      "<b>Question 4</b>: \\(f(x)=x+e^x\\), \\(f'(x)=1+e^x\\). \\(f(-1)=-0.6321\\), \\(f(0)=1\\), so \\(x_0=-0.5\\): \\[x_1=-0.5-\\frac{0.106531}{1.606531}\\] \\[=-0.566311\\] then -0.567143, -0.567143. <b>x ≈ -0.5671</b>.",
      "<b>Question 5</b>: \\(f(x)=e^{-x}-x\\), \\(f'(x)=-e^{-x}-1\\) (the derivative of \\(e^{-x}\\) is \\(-e^{-x}\\)). \\(f(0)=1\\), \\(f(1)=-0.6321\\), so \\(x_0=0.5\\): \\[x_1=0.5-\\frac{0.106531}{-1.606531}\\] \\[=0.566311\\] then 0.567143, 0.567143. <b>x ≈ 0.5671</b>.",
      "The answers of questions 4 and 5 are the same number with opposite signs, because putting -x for x turns \\(x+e^x\\) into \\(e^{-x}-x\\)."
     ]
    },
    {
     "h": "When Newton-Raphson fails",
     "pts": [
      "<b>The derivative is zero</b>: \\(f'(x_n)=0\\) means division by zero. The tangent is horizontal and never cuts the x axis. Example ‡: \\(x^2-2=0\\) cannot start at \\(x_0=0\\).",
      "<b>The derivative is nearly zero</b>: the step \\(f/f'\\) is huge and throws the next value far away ‡.",
      "<b>A poor start</b>: the derivation assumed \\(|p-p_0|\\) small. Far from the root the values may jump or repeat for ever. Example ‡: \\(x^3-2x+2=0\\) with \\(x_0=0\\) gives 1, 0, 1, 0, ...",
      "<b>Course book</b>: Newton is an <b>open</b> method. It needs one initial guess and no lower and upper limits. Open methods are <b>not guaranteed to converge</b>, but when they converge they are much <b>faster</b> than bracketing methods such as bisection.",
      "<b>Advice of the book</b>: if you doubt the guess, first use a bracketing method to come near the root, then finish with the open method."
     ],
     "fig": [
      "nu-4-fail"
     ],
     "figAt": {
      "nu-4-fail": 2
     },
     "figH": {
      "nu-4-fail": "Three ways to fail, and one better start"
     }
    },
    {
     "h": "The secant method (course book)",
     "pts": [
      "Not in the lecture slides and not in any paper we have. One drawback of Newton is that you must find the derivative, which can be long or even impossible. The <b>secant method</b> replaces it by the slope between the last two points: \\[f'(x_i)\\approx\\frac{f(x_i)-f(x_{i-1})}{x_i-x_{i-1}}\\]",
      "Put it in Newton's formula: \\[x_{i+1}=x_i-\\frac{f(x_i)(x_i-x_{i-1})}{f(x_i)-f(x_{i-1})}\\]",
      "It needs <b>two initial guesses</b>, but unlike bisection they do <b>not</b> need to bracket the root. It is an open method, so it may or may not converge. When it converges it is typically faster than bisection and slower than Newton-Raphson.",
      "<b>From geometry</b> (book figure): draw the straight line through \\((x_{i-1},f(x_{i-1}))\\) and \\((x_i,f(x_i))\\). It cuts the x axis at \\(x_{i+1}\\). Two similar triangles give \\(\\frac{f(x_i)}{x_i-x_{i+1}}=\\frac{f(x_{i-1})}{x_{i-1}-x_{i+1}}\\), and rearranging gives the formula.",
      "<b>Book example, the floating ball</b>: how deep does a ball of radius 5.5 cm and specific gravity 0.6 sink? \\[x^3-0.165x^2+3.993\\times10^{-4}=0\\] with guesses 0.02 and 0.05. The table above gives the results: after three iterations x ≈ 0.06238 m.",
      "\\(|\\varepsilon_a|=\\left|\\frac{x_{new}-x_{old}}{x_{new}}\\right|\\times100\\). The book's rule: 5% or less means at least 1 significant digit is correct, 0.5% or less means at least 2. So the iterations above have 0, 1 and 2 correct digits at least."
     ],
     "table": [
      [
       "i",
       "\\(x_{i-1}\\)",
       "\\(x_i\\)",
       "\\(x_{i+1}\\)",
       "\\(|\\varepsilon_a|\\)%"
      ],
      [
       "1",
       "0.02",
       "0.05",
       "0.06461",
       "22.62"
      ],
      [
       "2",
       "0.05",
       "0.06461",
       "0.06241",
       "3.525"
      ],
      [
       "3",
       "0.06461",
       "0.06241",
       "0.06238",
       "0.0595"
      ]
     ],
     "fig": [
      "nu-4-secant",
      "nu-4-race"
     ],
     "figAt": {
      "nu-4-secant": 3,
      "nu-4-race": 2
     },
     "figH": {
      "nu-4-secant": "The secant method: a line through the last two points",
      "nu-4-race": "Newton, secant and bisection: whose error falls fastest?"
     }
    },
    {
     "h": "Newton's method for a maximum or minimum (course book)",
     "pts": [
      "Also only in the course book, never in a paper. At a maximum or minimum \\(f'(x)=0\\), so use Newton-Raphson on the <b>derivative</b>: \\[x_{i+1}=x_i-\\frac{f'(x_i)}{f''(x_i)}\\]",
      "You need a good first estimate and a function that is easy to differentiate twice. At the end, \\(f''\\lt0\\) means a maximum and \\(f''\\gt0\\) means a minimum.",
      "<b>Book example, the gutter</b>: base and edges of length 2, area \\(A=4\\sin\\theta(1+\\cos\\theta)\\). \\[f'=4(\\cos\\theta+\\cos^2\\theta-\\sin^2\\theta)\\] \\[f''=-4\\sin\\theta(1+4\\cos\\theta)\\] From \\(\\theta_0=\\frac{\\pi}{4}=0.7854\\): \\(\\theta_1=1.0466\\), \\(\\theta_2=1.0472\\).",
      "The best angle is 1.0472 radians = 60 degrees, with area 5.1962. There \\(f''=-10.392\\), negative, so it is a maximum."
     ],
     "fig": [
      "nu-4-gutter"
     ],
     "figAt": {
      "nu-4-gutter": 2
     },
     "figH": {
      "nu-4-gutter": "The gutter: Newton on the derivative finds the biggest area"
     }
    }
   ],
   "cards": [
    [
     "Root (zero) of an equation f(x) = 0",
     "A number that makes f(x) equal to zero. On the graph: where the curve meets the x axis."
    ],
    [
     "Newton-Raphson formula",
     "\\(x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\)"
    ],
    [
     "Newton's formula as the slides write it",
     "\\(p_n=p_{n-1}-\\frac{f(p_{n-1})}{f'(p_{n-1})}\\), for \\(n\\ge1\\)"
    ],
    [
     "Three ways to introduce Newton's method",
     "(1) Graphically, with tangents. (2) As a technique with faster convergence than other functional iteration. (3) From Taylor polynomials."
    ],
    [
     "Assumptions in the Taylor derivation",
     "\\(f\\in C^2[a,b]\\), \\(p_0\\in[a,b]\\) approximates p, \\(f'(p_0)\\ne0\\), and \\(|p-p_0|\\) is small."
    ],
    [
     "Which term is dropped in the derivation, and why?",
     "\\(\\frac{(p-p_0)^2}{2}f''(\\xi)\\), because \\(|p-p_0|\\) is small and its square is much smaller."
    ],
    [
     "What is \\(p_1\\) on the graph?",
     "The x-intercept of the tangent line to the graph of f at \\((p_0,f(p_0))\\)."
    ],
    [
     "Start value when the root is in [a, b]",
     "\\(x_0=\\frac{a+b}{2}\\), the middle of the interval."
    ],
    [
     "No interval is given. What do you do?",
     "Make a sign table for x = 0, 1, 2, ... The root lies between two neighbours with opposite signs of f."
    ],
    [
     "When do you stop for k decimal places?",
     "When two successive values agree in the first k decimals."
    ],
    [
     "Newton-Raphson for a square root of N",
     "\\(x_{n+1}=\\frac12\\left(x_n+\\frac{N}{x_n}\\right)\\), from \\(f(x)=x^2-N\\)"
    ],
    [
     "When does Newton-Raphson fail?",
     "When \\(f'(x_n)=0\\) (division by zero, horizontal tangent), or when the start is far from the root, so the values jump or repeat."
    ],
    [
     "Open method",
     "Needs no interval around the root. It is not guaranteed to converge, but it is fast when it does. Examples: Newton-Raphson, secant."
    ],
    [
     "Secant method formula (course book)",
     "\\(x_{i+1}=x_i-\\frac{f(x_i)(x_i-x_{i-1})}{f(x_i)-f(x_{i-1})}\\)"
    ],
    [
     "Secant against Newton-Raphson",
     "Secant needs two initial guesses and no derivative. It is typically slower than Newton-Raphson and faster than bisection."
    ],
    [
     "Newton's method for a maximum or minimum (course book)",
     "\\(x_{i+1}=x_i-\\frac{f'(x_i)}{f''(x_i)}\\), then \\(f''\\lt0\\) is a maximum and \\(f''\\gt0\\) is a minimum."
    ],
    [
     "Derivatives you need: \\(e^x\\), \\(e^{-x}\\), \\(\\cos x\\), \\(x^n\\)",
     "\\(e^x\\), \\(-e^{-x}\\), \\(-\\sin x\\), \\(nx^{n-1}\\)"
    ]
   ],
   "qa": [
    [
     "The equation 2x³ + x² - 1 = 0 has exactly one real root. Find its solution accurate to three decimal places by using the Newton-Raphson method. (The sheet does not print the number of decimals.)",
     "\\[f(x)=2x^3+x^2-1\\] \\[f'(x)=6x^2+2x\\] \\(f(0)=-1\\), \\(f(1)=2\\), so \\(x_0=0.5\\). \\[x_1=0.5-\\frac{-0.5}{2.5}=0.7\\] \\[x_2=0.7-\\frac{0.176}{4.34}=0.659447\\] \\[x_3=0.659447-\\frac{0.008418}{3.928116}=0.657304\\] \\[x_4=0.657304-\\frac{0.000023}{3.906899}=0.657298\\] The first three decimals repeat, so x = 0.657.",
     "Sheet 2"
    ],
    [
     "Find a zero of the function f(x) = x³ - 2x² + x - 3 by using the Newton-Raphson method. (The number of decimals is missing in the sheet; here four.)",
     "\\[f'(x)=3x^2-4x+1\\] \\(f(2)=-1\\), \\(f(3)=9\\), so \\(x_0=2.5\\). \\[x_1=2.5-\\frac{2.625}{9.75}=2.230769\\] \\[x_2=2.230769-\\frac{0.379153}{7.005917}=2.176650\\] \\[x_3=2.176650-\\frac{0.013585}{6.506818}=2.174562\\] \\[x_4=2.174562-\\frac{0.000020}{6.487916}=2.174559\\] So x = 2.1746. Starting at \\(x_0=2\\) is also fine: 2.2, 2.175, 2.174560.",
     "Sheet 2"
    ],
    [
     "Find the iterative formula using the Newton-Raphson method for: a) f(x) = x³ - 6x²  b) f(x) = x⁴ - x³ + x² - x  c) f(x) = x² - 4",
     "Put f and f' in \\(x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\). a) \\[x_{n+1}=x_n-\\frac{x_n^3-6x_n^2}{3x_n^2-12x_n}\\] \\[=\\frac{2x_n(x_n-3)}{3(x_n-4)}\\] b) \\[x_{n+1}=x_n-\\frac{x_n^4-x_n^3+x_n^2-x_n}{4x_n^3-3x_n^2+2x_n-1}\\] \\[=\\frac{3x_n^4-2x_n^3+x_n^2}{4x_n^3-3x_n^2+2x_n-1}\\] c) \\[x_{n+1}=x_n-\\frac{x_n^2-4}{2x_n}\\] \\[=\\frac12\\left(x_n+\\frac4{x_n}\\right)\\]",
     "Sheet 2"
    ],
    [
     "Using the Newton-Raphson method, find the solution of \\(f(x)=x+e^x\\).",
     "\\(f'(x)=1+e^x\\). \\(f(-1)=-0.6321\\) and \\(f(0)=1\\), so \\(x_0=-0.5\\). \\[x_1=-0.5-\\frac{0.106531}{1.606531}\\] \\[=-0.566311\\] \\[x_2=-0.566311-\\frac{0.001305}{1.567616}\\] \\[=-0.567143\\] \\[x_3=-0.567143\\] The values repeat, so x = -0.5671.",
     "Sheet 2"
    ],
    [
     "Use the Newton-Raphson method to estimate the root of \\(f(x)=e^{-x}-x\\).",
     "\\(f'(x)=-e^{-x}-1\\). \\(f(0)=1\\) and \\(f(1)=-0.6321\\), so \\(x_0=0.5\\). \\[x_1=0.5-\\frac{0.106531}{-1.606531}\\] \\[=0.566311\\] \\[x_2=0.566311-\\frac{0.001305}{-1.567616}\\] \\[=0.567143\\] \\[x_3=0.567143\\] The values repeat, so x = 0.5671.",
     "Sheet 2"
    ],
    [
     "Derive the Newton-Raphson formula from the Taylor series.",
     "Let p be the root, \\(p_0\\) an approximation with \\(f'(p_0)\\ne0\\) and \\(|p-p_0|\\) small. Taylor about \\(p_0\\) at x = p: \\[f(p)=f(p_0)+(p-p_0)f'(p_0)\\] \\[\\qquad+\\frac{(p-p_0)^2}{2}f''(\\xi)\\] f(p) = 0, and the term with \\((p-p_0)^2\\) is much smaller, so it is dropped: \\[0\\approx f(p_0)+(p-p_0)f'(p_0)\\] Solve for p: \\[p\\approx p_0-\\frac{f(p_0)}{f'(p_0)}=p_1\\] Repeating it gives \\(p_n=p_{n-1}-\\frac{f(p_{n-1})}{f'(p_{n-1})}\\), \\(n\\ge1\\)."
    ],
    [
     "Explain with the graph how Newton-Raphson finds its approximations.",
     "Start at \\(p_0\\) and go to the point \\((p_0,f(p_0))\\) on the curve. Draw the tangent there; its slope is \\(f'(p_0)\\). The place where it cuts the x axis is \\(p_1\\). Go to \\((p_1,f(p_1))\\), draw the tangent, and its x-intercept is \\(p_2\\). Continue: the intercepts come near the root p."
    ],
    [
     "Compare Newton-Raphson, secant and bisection: guesses needed, derivative, convergence.",
     "Bisection: two guesses that bracket the root, no derivative, always converges, slowest. Secant: two guesses that need not bracket the root, no derivative, may not converge, typically faster than bisection. Newton-Raphson: one guess, needs the derivative, may not converge, typically the fastest."
    ]
   ],
   "quiz": [
    {
     "q": "The equation \\(2x^3+x^2-1=0\\) has exactly one real root. Find its solution accurate to three decimal places by the Newton-Raphson method.",
     "o": [
      [
       "0.659",
       "This is \\(x_2=0.659447\\). The next value is 0.657304, so the decimals had not settled yet."
      ],
      [
       "0.657",
       "Correct. From \\(x_0=0.5\\): 0.7, 0.659447, 0.657304, 0.657298. The first three decimals repeat."
      ],
      [
       "0.700",
       "This is only the first iterate \\(x_1\\); there \\(f(0.7)=0.176\\), which is not near zero."
      ],
      [
       "0.750",
       "This is the first step when you start from \\(x_0=1\\). It is not a root: \\(f(0.75)=0.40625\\)."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "Find a zero of \\(f(x)=x^3-2x^2+x-3\\) by the Newton-Raphson method (four decimals).",
     "o": [
      [
       "2.2308",
       "This is \\(x_1\\) from the start 2.5. The value of f there is still 0.379, so go on."
      ],
      [
       "2.1767",
       "This is \\(x_2\\) from the start 2.5. The next iterate is 2.1746, so it had not settled."
      ],
      [
       "2.5000",
       "This is the middle of [2, 3], the start value and not the root: \\(f(2.5)=2.625\\)."
      ],
      [
       "2.1746",
       "Correct. \\(f(2)=-1\\), \\(f(3)=9\\). From 2.5: 2.230769, 2.176650, 2.174562, 2.174559."
      ]
     ],
     "a": 3,
     "src": "Sheet 2"
    },
    {
     "q": "Find the iterative formula using the Newton-Raphson method for \\(f(x)=x^3-6x^2\\).",
     "o": [
      [
       "\\(x_{n+1}=x_n-\\frac{x_n^3-6x_n^2}{3x_n^2-12x_n}\\)",
       "Correct. \\(f'(x)=3x^2-12x\\), and Newton subtracts f over f' at the current value."
      ],
      [
       "\\(x_{n+1}=x_n+\\frac{x_n^3-6x_n^2}{3x_n^2-12x_n}\\)",
       "The sign is wrong. With a plus the step goes away from the point where the tangent cuts the axis."
      ],
      [
       "\\(x_{n+1}=x_n-\\frac{3x_n^2-12x_n}{x_n^3-6x_n^2}\\)",
       "The fraction is upside down: the function belongs on top and its derivative at the bottom."
      ],
      [
       "\\(x_{n+1}=x_n-\\frac{x_n^3-6x_n^2}{3x_n^2-6x_n}\\)",
       "The derivative of \\(6x^2\\) is \\(12x\\), not \\(6x\\). The power 2 must be multiplied in."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "The Newton-Raphson iterative formula for \\(f(x)=x^4-x^3+x^2-x\\), after simplifying, is",
     "o": [
      [
       "\\(\\frac{3x_n^4-4x_n^3+3x_n^2-2x_n}{4x_n^3-3x_n^2+2x_n-1}\\)",
       "Only the first term of f was subtracted; the minus must change the sign of every term of f."
      ],
      [
       "\\(\\frac{5x_n^4-4x_n^3+3x_n^2-2x_n}{4x_n^3-3x_n^2+2x_n-1}\\)",
       "This comes from adding f over f' to the current value instead of subtracting it."
      ],
      [
       "\\(\\frac{3x_n^4-2x_n^3+x_n^2}{4x_n^3-3x_n^2+2x_n-1}\\)",
       "Correct. \\(x_nf'(x_n)-f(x_n)=3x_n^4-2x_n^3+x_n^2\\), and the bottom is f'. Every term of f changes sign."
      ],
      [
       "\\(\\frac{x_n^4-x_n^3+x_n^2-x_n}{4x_n^3-3x_n^2+2x_n-1}\\)",
       "This is only the fraction f over f'. The current value was forgotten: the formula is x minus this."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "Find the iterative formula using the Newton-Raphson method for \\(f(x)=x^2-4\\).",
     "o": [
      [
       "\\(x_{n+1}=\\frac12\\left(x_n-\\frac4{x_n}\\right)\\)",
       "This is the fraction f over f' alone; it was not subtracted from the current value."
      ],
      [
       "\\(x_{n+1}=x_n+\\frac4{x_n}\\)",
       "The half is missing. At the root 2 it gives 4, but a right formula must give 2 again."
      ],
      [
       "\\(x_{n+1}=\\frac12\\left(x_n+\\frac4{x_n}\\right)\\)",
       "Correct. \\(x_n-\\frac{x_n^2-4}{2x_n}=\\frac{x_n^2+4}{2x_n}\\), and dividing by \\(x_n\\) gives this expression."
      ],
      [
       "\\(x_{n+1}=\\frac12\\left(x_n+\\frac2{x_n}\\right)\\)",
       "This one solves \\(x^2-2=0\\) and goes to \\(\\sqrt2\\), because the number inside is 2, not 4."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "Using the Newton-Raphson method, find the solution of \\(f(x)=x+e^x\\) (four decimals).",
     "o": [
      [
       "-0.5671",
       "Correct. From \\(x_0=-0.5\\): -0.566311, -0.567143, -0.567143."
      ],
      [
       "0.5671",
       "This is the root of \\(e^{-x}-x\\). A positive x makes \\(x+e^x\\) positive, never zero."
      ],
      [
       "-0.5663",
       "This is the first iterate. One more step changes the third decimal, so it is too early to stop."
      ],
      [
       "-0.4337",
       "A sign slip: 0.0663 was added to -0.5. Here f and f' are positive, so the step goes left."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "Using the Newton-Raphson method to estimate the root of \\(f(x)=e^{-x}-x\\) with \\(x_0=0.5\\), the first iterate \\(x_1\\) is",
     "o": [
      [
       "0.4337",
       "The minus of \\(f'(0.5)=-1.6065\\) was lost, so the step went the wrong way."
      ],
      [
       "0.5671",
       "This is \\(x_2\\) and also the root to four decimals. One step from 0.5 gives 0.5663."
      ],
      [
       "0.7707",
       "Here the derivative was taken as \\(e^{-x}-1=-0.3935\\). The derivative of \\(e^{-x}\\) is \\(-e^{-x}\\)."
      ],
      [
       "0.5663",
       "Correct. \\(0.5-\\frac{0.106531}{-1.606531}=0.566311\\). One more step gives the root, 0.5671."
      ]
     ],
     "a": 3,
     "src": "Sheet 2"
    },
    {
     "q": "For \\(x^2-5=0\\) with \\(x_0=2\\), the second Newton iterate \\(x_2\\) is",
     "o": [
      [
       "2.2500",
       "This is \\(x_1=2-\\frac{-1}{4}\\). The question asks for one more step."
      ],
      [
       "2.2361",
       "Correct. \\(x_1=2.25\\), then \\(x_2=2.25-\\frac{0.0625}{4.5}=2.2361\\), with a new derivative."
      ],
      [
       "2.2344",
       "The old derivative 4 was used again. The derivative must be found at 2.25, which gives 4.5."
      ],
      [
       "2.2639",
       "The second step was added, \\(2.25+0.0139\\). Here f and f' are positive, so it is subtracted."
      ]
     ],
     "a": 1
    },
    {
     "q": "For \\(x^3-10=0\\) with \\(x_0=2\\), Newton's method gives \\(x_1=\\)",
     "o": [
      [
       "1.8333",
       "The step was subtracted, but f(2) is negative, and minus a negative is plus."
      ],
      [
       "2.1667",
       "Correct. \\(f(2)=-2\\), \\(f'(2)=3(4)=12\\), so \\(x_1=2+\\frac{2}{12}=2.1667\\): minus a negative is plus."
      ],
      [
       "2.3333",
       "The derivative was taken as \\(3x=6\\). For \\(x^3\\) it is \\(3x^2=12\\)."
      ],
      [
       "8.0000",
       "The fraction was turned over: \\(\\frac{12}{-2}\\) in place of \\(\\frac{-2}{12}\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "On the graph of f, the approximation \\(p_1\\) of Newton's method is the point where the x axis meets",
     "o": [
      [
       "the curve y = f(x) itself",
       "That point is the exact root p. \\(p_1\\) is only an approximation to it."
      ],
      [
       "the vertical line through \\((p_0,f(p_0))\\)",
       "The vertical line through that point meets the axis at \\(p_0\\), so nothing would change."
      ],
      [
       "the straight line that joins two points of the curve",
       "That line is a secant. It belongs to the secant method, which uses two earlier points."
      ],
      [
       "the tangent to f at \\((p_0,f(p_0))\\)",
       "Correct. This is how the slide describes it: \\(p_1\\) is the x-intercept of that tangent."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which term of the Taylor polynomial is dropped to get Newton's formula?",
     "o": [
      [
       "\\(\\frac{(p-p_0)^2}{2}f''(\\xi)\\)",
       "Correct. \\(|p-p_0|\\) is small, so its square is much smaller and is left out."
      ],
      [
       "\\(f(p_0)\\)",
       "This term stays; it becomes the numerator of the fraction in Newton's formula."
      ],
      [
       "\\((p-p_0)f'(p_0)\\)",
       "This term stays. Without it there would be no p left to solve for."
      ],
      [
       "\\(f(p)\\)",
       "It is not dropped as small; it is exactly zero because p is the root."
      ]
     ],
     "a": 0
    },
    {
     "q": "Newton's method gives \\(x_1=1.25000\\), \\(x_2=1.21429\\), \\(x_3=1.21341\\), \\(x_4=1.21341\\). A root accurate to three decimals is wanted. When may you first stop?",
     "o": [
      [
       "After \\(x_3\\)",
       "At that moment the last two values are 1.214 and 1.213, so the third decimal still changes."
      ],
      [
       "After \\(x_2\\)",
       "1.250 and 1.214 agree in the first decimal only, far from three."
      ],
      [
       "After \\(x_4\\)",
       "Correct. \\(x_3\\) and \\(x_4\\) are the first two successive values that both give 1.213."
      ],
      [
       "After \\(x_1\\)",
       "One value alone cannot show that the decimals repeat; you need two successive values."
      ]
     ],
     "a": 2
    },
    {
     "q": "Newton-Raphson needs two initial guesses with opposite signs of f on both sides of the root.",
     "o": [
      [
       "True",
       "That is the condition of the bisection method. Newton uses one guess and is an open method."
      ],
      [
       "False",
       "Correct. It needs one guess only. The sign table is just a good way to choose that guess."
      ]
     ],
     "a": 1
    },
    {
     "q": "For \\(x^3-2x-5=0\\) no interval is given. By a sign table over 0, 1, 2, 3 and the middle rule, \\(x_0=\\)",
     "o": [
      [
       "1.5",
       "\\(f(1)=-6\\) and \\(f(2)=-1\\) are both negative, so there is no sign change in [1, 2]."
      ],
      [
       "0.5",
       "\\(f(0)=-5\\) and \\(f(1)=-6\\) have the same sign, so this interval gives no evidence of a root."
      ],
      [
       "2.5",
       "Correct. f = -5, -6, -1, 16. The sign changes between 2 and 3, and the middle is 2.5."
      ],
      [
       "5",
       "The ends 2 and 3 were added but the sum was not divided by 2, and 5 lies outside the interval."
      ]
     ],
     "a": 2
    },
    {
     "q": "For \\(f(x)=x^3-3x+1\\), which start makes Newton's formula impossible?",
     "o": [
      [
       "\\(x_0=1\\)",
       "Correct. \\(f'(x)=3x^2-3\\) and \\(f'(1)=0\\): division by zero, the tangent is horizontal."
      ],
      [
       "\\(x_0=0\\)",
       "\\(f'(0)=-3\\), which is not zero, so the step works and gives \\(\\frac13\\)."
      ],
      [
       "\\(x_0=2\\)",
       "\\(f'(2)=9\\) is not zero, so the formula works: \\(2-\\frac39=1.6667\\)."
      ],
      [
       "\\(x_0=0.5\\)",
       "\\(f'(0.5)=-2.25\\), not zero. Dividing by a negative number is allowed."
      ]
     ],
     "a": 0
    },
    {
     "q": "For \\(x^2-x-3=0\\) with \\(x_0=2\\), the first Newton iterate is",
     "o": [
      [
       "2.2500",
       "The derivative was taken as \\(2x=4\\); the term \\(-x\\) also gives -1, so it is 3."
      ],
      [
       "1.6667",
       "The step was subtracted although f(2) is negative. \\(2-\\frac{-1}{3}\\) is more than 2."
      ],
      [
       "5.0000",
       "The fraction was turned over: \\(2-\\frac{3}{-1}=5\\). The derivative belongs at the bottom."
      ],
      [
       "2.3333",
       "Correct. \\(f(2)=-1\\), \\(f'(2)=2(2)-1=3\\), so \\(x_1=2+\\frac13\\): minus a negative is plus."
      ]
     ],
     "a": 3
    },
    {
     "q": "For \\(\\cos x-x=0\\) with \\(x_0=0.5\\) (radians), the first Newton iterate is",
     "o": [
      [
       "0.9956",
       "The calculator was in degree mode. In this course every angle is in radians."
      ],
      [
       "0.7552",
       "Correct. \\(f(0.5)=0.377583\\), \\(f'(0.5)=-\\sin0.5-1=-1.479426\\), so the step 0.2552 is added and \\(x_1=0.7552\\)."
      ],
      [
       "0.2448",
       "The minus sign of the derivative was lost, so the step 0.2552 was subtracted."
      ],
      [
       "1.2253",
       "The derivative of \\(\\cos x\\) was taken as \\(+\\sin x\\). It is \\(-\\sin x\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Secant method (course book): for \\(x^2-2=0\\) with guesses \\(x_0=1\\), \\(x_1=2\\), the value \\(x_2\\) is",
     "o": [
      [
       "1.5000",
       "This is the middle of 1 and 2, a bisection step. The secant line does not cut the axis there."
      ],
      [
       "1.3333",
       "Correct. \\(f(1)=-1\\), \\(f(2)=2\\): \\(x_2=2-\\frac{2(2-1)}{2-(-1)}=1.3333\\), where the secant line cuts the axis."
      ],
      [
       "2.6667",
       "The step was added to 2 instead of subtracted from it."
      ],
      [
       "2.3333",
       "The old value \\(f(1)=-1\\) was put on top. The numerator uses f at the newest point, \\(f(2)=2\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "If \\(x_n\\) is the nth iterate, then the Newton-Raphson formula is",
     "o": [
      [
       "\\(x_{n+1}=x_n+\\frac{f(x_{n+1})}{f'(x_{n+1})}\\)",
       "Two faults: the sign must be minus, and the right side uses \\(x_{n+1}\\), the value we are still looking for."
      ],
      [
       "\\(x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\)",
       "Correct. It is Newton's formula from the Taylor series: from the current value subtract f over its derivative. (L4, Newton-Raphson formula)"
      ],
      [
       "\\(x_{n+1}=x_{n-1}-\\frac{f(x_{n+1})}{f'(x_{n+1})}\\)",
       "It starts from \\(x_{n-1}\\) and puts the unknown \\(x_{n+1}\\) on the right side; the step must use only the current value \\(x_n\\)."
      ],
      [
       "\\(x_{n+1}=x_n+\\frac{f(x_n)}{f'(x_n)}\\)",
       "Only the sign is wrong: with a plus the tangent step moves away from the root instead of towards it."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2023/24, Exam 2022/23 Version 1, Exam 2021/22, Exam 2020/21"
    },
    {
     "q": "The first root of the equation \\(x^2-8x+11=0\\), when \\(x_0=6\\), is",
     "o": [
      [
       "\\(x_1=6.25,\\ x_2=6.236,\\ x_3=6.2360\\)",
       "Correct. \\(f'(x)=2x-8\\). \\(x_1=6-\\frac{-1}{4}=6.25\\), then \\(x_2=6.25-\\frac{0.0625}{4.5}=6.2361\\) and \\(x_3=6.2361\\). The exact root is \\(4+\\sqrt5=6.23607\\). (L4, Newton-Raphson formula)"
      ],
      [
       "\\(x_1=2.65,\\ x_2=3.56,\\ x_3=1.67\\)",
       "The first step already fails: from \\(x_0=6\\) the formula gives 6.25, not 2.65, and these values do not settle."
      ],
      [
       "\\(x_1=1.56,\\ x_2=1.87,\\ x_3=2.5\\)",
       "They keep growing and none of them makes \\(x^2-8x+11\\) zero; at 2.5 the value is -2.75."
      ],
      [
       "\\(x_1=1.37,\\ x_2=2.01,\\ x_3=2.34\\)",
       "The second root, 1.764, lies in that area, but starting from 6 the method goes to 6.236, and these numbers do not settle on 1.764 either."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "To solve \\(x^2-2=0\\) by the Newton-Raphson technique, if the initial guess is \\(x_0=1\\), then \\(x_1=\\)",
     "o": [
      [
       "1.5",
       "Correct. \\(f(1)=-1\\), \\(f'(x)=2x\\) so \\(f'(1)=2\\). \\(x_1=1-\\frac{-1}{2}=1.5\\). The next values are 1.41667 and 1.41422. (L4, Newton-Raphson formula)"
      ],
      [
       "2.3",
       "\\(2.3^2=5.29\\), much farther from 2 than the start was; the step is only \\(\\frac12\\)."
      ],
      [
       "1.9",
       "The step added to the start value 1 is \\(\\frac12\\), so we reach 1.5; this option needs a step of 0.9."
      ],
      [
       "1.23",
       "The step added to the start value 1 is \\(\\frac12\\), so we reach 1.5; this option needs a step of 0.23."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Version 1"
    },
    {
     "q": "The first three iterations of Newton's method to find solutions accurate to the equation \\(x^3-3x^2-4=0\\), [1, 4], are",
     "o": [
      [
       "\\(x_0=2.5,\\ x_1=4.4,\\ x_2=3.670,\\ x_3=3.35\\)",
       "Correct. \\(x_0=\\frac{1+4}{2}=2.5\\), \\(x_1=2.5-\\frac{-7.125}{3.75}=4.4\\), \\(x_2=4.4-\\frac{23.104}{31.68}=3.6707\\). The next is 3.3969 and then 3.3562, so the printed 3.35 is not exact for \\(x_3\\), but no other option is possible. (L4, Newton-Raphson formula)"
      ],
      [
       "\\(x_0=4,\\ x_1=7,\\ x_2=4.5,\\ x_3=8.7\\)",
       "From \\(x_0=4\\) the formula gives \\(4-\\frac{12}{24}=3.5\\), not 7, and these values jump instead of settling."
      ],
      [
       "\\(x_0=8,\\ x_1=6,\\ x_2=6,\\ x_3=5\\)",
       "The start 8 is outside the interval [1, 4], and a value that repeats (6, 6) can never move to 5 after that."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "To solve \\(x^2-3=0\\) by the Newton-Raphson technique, if the initial guess is \\(x_0=1\\), the subsequent estimate of x is",
     "o": [
      [
       "1.732143",
       "This is \\(x_3\\), three steps after the start (2, 1.75, 1.732143). The subsequent estimate is the very next one."
      ],
      [
       "1.5",
       "1.5 is the first step for \\(x^2-2=0\\); here the 3 gives \\(1+\\frac22=2\\)."
      ],
      [
       "2",
       "Correct. \\(f(1)=-2\\) and \\(f'(1)=2\\), so \\(x_1=1-\\frac{-2}{2}=2\\). Note: 1.732143 is \\(x_3\\) and is near the root \\(\\sqrt3=1.732051\\), so some students choose it, but subsequent to \\(x_0\\) means \\(x_1\\). (L4, Newton-Raphson formula)"
      ]
     ],
     "a": 2,
     "src": "Exam 2020/21"
    },
    {
     "q": "The value of \\(x_0\\) in the Newton-Raphson method (when the root is in [a, b]) is",
     "o": [
      [
       "\\(x_0=\\frac{a+b}{2}\\)",
       "Correct. The course starts Newton's method in the middle of the interval where the sign changes, for example [0, 1] gives \\(x_0=0.5\\). (L4, Choosing the start value)"
      ],
      [
       "\\(x_0=\\frac{a-b}{2}\\)",
       "This is minus half the length of the interval, so it is usually outside it: for [1, 4] it gives -1.5."
      ],
      [
       "\\(x_0=\\frac{a+b}{3}\\)",
       "It is not the middle, and it can fall outside the interval: for [3, 4] it gives 2.33."
      ]
     ],
     "a": 0,
     "src": "Exam 2020/21"
    }
   ]
  },
  {
   "n": 5,
   "title": "Bisection Method",
   "notes": [
    {
     "h": "The root-finding problem and the Intermediate Value Theorem",
     "pts": [
      "<b>The root-finding problem</b>: find a root (solution) of \\(f(x)=0\\) for a given function f. A root is also called a <b>zero</b> of f.",
      "The problem is very old: a Babylonian clay table from about 1700 B.C. gives 1.414222 for \\(\\sqrt2\\), right to within \\(10^{-5}\\).",
      "<b>Intermediate Value Theorem (IVT)</b>: if f is continuous on [a, b] and K is any number between f(a) and f(b), there is a number c in (a, b) with \\(f(c)=K\\).",
      "<b>We use it with K = 0</b>: if f(a) and f(b) have <b>opposite signs</b>, then 0 is between them, so there is a p in (a, b) with \\(f(p)=0\\). That p is the root."
     ]
    },
    {
     "h": "The theorem behind bisection, and its four figures",
     "pts": [
      "The bisection method, also called the <b>binary-search</b> method, was one of the first numerical methods for finding the root of a non-linear equation \\(f(x)=0\\).",
      "<b>Theorem</b>: an equation \\(f(x)=0\\), where f is a real <b>continuous</b> function, has <b>at least one root</b> between \\(x_\\ell\\) and \\(x_u\\) if \\[f(x_\\ell)\\,f(x_u)\\lt0\\] (\\(\\ell\\) = lower, u = upper.)",
      "A negative product simply means that the two values have <b>opposite signs</b>.",
      "The table above is what the four figures show. So the theorem guarantees only <b>one</b> root: with \\(f(x_\\ell)f(x_u)\\lt0\\) there may be more than one, and with \\(f(x_\\ell)f(x_u)\\gt0\\) there may or may not be any."
     ],
     "table": [
      [
       "Figure",
       "Signs at the ends",
       "Roots between them"
      ],
      [
       "1",
       "opposite",
       "one: the curve crosses the axis once"
      ],
      [
       "2",
       "same",
       "roots may still exist: it crosses down and comes back up"
      ],
      [
       "3",
       "same",
       "there may be no root at all"
      ],
      [
       "4",
       "opposite",
       "there may be more than one root"
      ]
     ],
     "fig": [
      "nu-5-four"
     ],
     "figAt": {
      "nu-5-four": 3
     },
     "figH": {
      "nu-5-four": "The four figures: move the right end and count the roots"
     }
    },
    {
     "h": "The idea: a bracketing method",
     "pts": [
      "The method finds the root <b>between two points</b>, so it falls under the category of <b>bracketing methods</b>. (Newton-Raphson is an open method.)",
      "Take the mid-point \\(x_m\\) between \\(x_\\ell\\) and \\(x_u\\). It gives two new intervals: (1) \\(x_\\ell\\) and \\(x_m\\), (2) \\(x_m\\) and \\(x_u\\).",
      "Which one has the root? If \\(f(x_\\ell)f(x_m)\\lt0\\) it is between \\(x_\\ell\\) and \\(x_m\\). Otherwise it is between \\(x_m\\) and \\(x_u\\). Then repeat: the interval is halved every time and you zero in on the root.",
      "<b>One rule to remember</b>: keep the half where the <b>sign changes</b>. Only the sign of f matters, not how big the value is.",
      "<b>Different names, same thing</b>: see the table above. The numbering differs too: the exams and the simple steps start from \\(x_0\\), the theory slides from \\(p_1\\)."
     ],
     "table": [
      [
       "Where",
       "Left end",
       "Right end",
       "First middle"
      ],
      [
       "Algorithm slides, course book",
       "\\(x_\\ell\\)",
       "\\(x_u\\)",
       "\\(x_m\\)"
      ],
      [
       "Section 1.3.1 and Example 1",
       "\\(a_1\\)",
       "\\(b_1\\)",
       "\\(p_1\\)"
      ],
      [
       "Simple steps, and the exams",
       "a",
       "b",
       "\\(x_0\\)"
      ]
     ]
    },
    {
     "h": "The method step by step (section 1.3.1)",
     "pts": [
      "Suppose f is <b>continuous</b> on [a, b], with f(a) and f(b) of <b>opposite sign</b>. By the IVT a number p exists in (a, b) with \\(f(p)=0\\). The procedure works when there is more than one root, but for simplicity we assume the root is <b>unique</b>.",
      "The method calls for a repeated <b>halving (bisecting)</b> of subintervals of [a, b] and, at each step, locating the half containing p.",
      "<b>Begin</b>: set \\(a_1=a\\), \\(b_1=b\\), and let \\(p_1\\) be the midpoint: \\[p_1=a_1+\\frac{b_1-a_1}{2}=\\frac{a_1+b_1}{2}\\]",
      "If \\(f(p_1)=0\\), then \\(p=p_1\\) and we are done.",
      "If \\(f(p_1)\\ne0\\), it has the same sign as either \\(f(a_1)\\) or \\(f(b_1)\\):<br><b>Same sign as \\(f(a_1)\\)</b>: p is in \\((p_1,b_1)\\). Set \\(a_2=p_1\\), \\(b_2=b_1\\).<br><b>Opposite sign to \\(f(a_1)\\)</b>: p is in \\((a_1,p_1)\\). Set \\(a_2=a_1\\), \\(b_2=p_1\\).",
      "Then reapply the process to \\([a_2,b_2]\\), and so on.",
      "<b>Figure on the slide</b>: a rising curve, f(a) below the axis and f(b) above. \\(f(p_1)\\gt0\\), so \\(b_2=p_1\\). \\(p_2\\) is left of the root and \\(f(p_2)\\lt0\\), so \\(a_3=p_2\\). \\(p_3\\) is in the middle of \\([a_3,b_3]\\). The three brackets drawn under the axis are each half the one before."
     ],
     "fig": [
      "nu-5-halving"
     ],
     "figAt": {
      "nu-5-halving": 6
     },
     "figH": {
      "nu-5-halving": "The method's figure, one middle at a time"
     }
    },
    {
     "h": "Algorithm for the bisection method",
     "pts": [
      "<b>1.</b> Choose \\(x_\\ell\\) and \\(x_u\\) as two guesses for the root such that \\(f(x_\\ell)f(x_u)\\lt0\\); in other words, f(x) changes sign between them.",
      "<b>2.</b> Estimate the root as the mid-point: \\[x_m=\\frac{x_\\ell+x_u}{2}\\]",
      "<b>3.</b> Check:<br>a) \\(f(x_\\ell)f(x_m)\\lt0\\): the root lies between \\(x_\\ell\\) and \\(x_m\\); keep \\(x_\\ell\\), set \\(x_u=x_m\\).<br>b) \\(f(x_\\ell)f(x_m)\\gt0\\): the root lies between \\(x_m\\) and \\(x_u\\); set \\(x_\\ell=x_m\\), keep \\(x_u\\).<br>c) \\(f(x_\\ell)f(x_m)=0\\): the root is \\(x_m\\). <b>Stop.</b>",
      "<b>4.</b> Find the new estimate \\(x_m=\\frac{x_\\ell+x_u}{2}\\) and the <b>absolute relative approximate error</b> \\[|\\varepsilon_a|=\\left|\\frac{x_m^{new}-x_m^{old}}{x_m^{new}}\\right|\\times100\\] new = the present iteration, old = the previous one.",
      "<b>5.</b> Compare \\(|\\varepsilon_a|\\) with the pre-specified tolerance \\(\\varepsilon_s\\). If \\(|\\varepsilon_a|\\gt\\varepsilon_s\\) go to step 3, else stop. Also check whether the number of iterations is more than the <b>maximum allowed</b>; if so, terminate and notify the user."
     ],
     "fig": [
      "nu-5-algo"
     ],
     "figAt": {
      "nu-5-algo": 4
     },
     "figH": {
      "nu-5-algo": "The algorithm running, with its four variables"
     }
    },
    {
     "h": "When to stop",
     "pts": [
      "<b>A given number of iterations</b> (\"find the first three iterations\"): calculate that many midpoints and stop. This is what the 2025/2026 final asked.",
      "<b>A tolerance ε</b>. The tests used in the course files are: \\[|p_n-p_{n-1}|\\lt\\varepsilon\\] \\[\\frac{|p_n-p_{n-1}|}{|p_n|}\\lt\\varepsilon\\] \\[|f(p_n)|\\lt\\varepsilon\\]",
      "Without more knowledge about f or p, the second one is the <b>best</b> to apply, because it comes closest to testing the <b>relative error</b>. The solved exercise uses the first one.",
      "Example: from 1.25 to 1.375 the absolute difference is 0.125 and the relative error is \\(\\frac{0.125}{1.375}\\times100=9.09\\%\\). Divide by the <b>new</b> value."
     ]
    },
    {
     "h": "Example 1: x³ + 4x² - 10 = 0 on [1, 2]",
     "pts": [
      "The lecture example and Sheet 3 question 6: show that there is a root in [1, 2], and approximate it to at least within \\(10^{-4}\\).",
      "<b>Show it</b>: \\(f(1)=-5\\) and \\(f(2)=14\\). f is continuous and the signs are opposite, so by the IVT there is a root in [1, 2].",
      "<b>First steps</b>: \\(f(1.5)=2.375\\gt0\\), so take [1, 1.5]. \\(f(1.25)=-1.796875\\lt0\\), so take [1.25, 1.5], whose midpoint is 1.375. Go on like this to get the table above.",
      "<b>After 13 iterations</b> \\(p_{13}=1.365112305\\), with an error \\[|p-p_{13}|\\lt|b_{14}-a_{14}|\\] \\[=|1.365234375-1.365112305|\\] \\[=0.000122070\\]",
      "Since \\(|a_{14}|\\lt|p|\\), the <b>relative</b> error is \\[\\frac{|p-p_{13}|}{|p|}\\lt\\frac{|b_{14}-a_{14}|}{|a_{14}|}\\le9.0\\times10^{-5}\\] which is below \\(10^{-4}\\). (The slide prints \\(a_{145}\\) here; it must be \\(a_{14}\\) ‡.)",
      "So 13 iterations satisfy \\(10^{-4}\\) as a <b>relative</b> error. For the <b>absolute</b> error the bound needs one more: \\(p_{14}=1.365173340\\) with bound 0.000061 ‡.",
      "The true root is 1.365230013. Notice that \\(p_9=1.365234375\\) was closer to it than \\(p_{13}\\): bisection can pass a very good value and leave it."
     ],
     "table": [
      [
       "n",
       "\\(a_n\\)",
       "\\(b_n\\)",
       "\\(p_n\\)",
       "\\(f(p_n)\\)"
      ],
      [
       "1",
       "1.0",
       "2.0",
       "1.5",
       "2.375"
      ],
      [
       "2",
       "1.0",
       "1.5",
       "1.25",
       "-1.79687"
      ],
      [
       "3",
       "1.25",
       "1.5",
       "1.375",
       "0.16211"
      ],
      [
       "4",
       "1.25",
       "1.375",
       "1.3125",
       "-0.84839"
      ],
      [
       "5",
       "1.3125",
       "1.375",
       "1.34375",
       "-0.35098"
      ],
      [
       "6",
       "1.34375",
       "1.375",
       "1.359375",
       "-0.09641"
      ],
      [
       "7",
       "1.359375",
       "1.375",
       "1.3671875",
       "0.03236"
      ],
      [
       "8",
       "1.359375",
       "1.3671875",
       "1.36328125",
       "-0.03215"
      ],
      [
       "9",
       "1.36328125",
       "1.3671875",
       "1.365234375",
       "0.000072"
      ],
      [
       "10",
       "1.36328125",
       "1.365234375",
       "1.364257813",
       "-0.01605"
      ],
      [
       "11",
       "1.364257813",
       "1.365234375",
       "1.364746094",
       "-0.00799"
      ],
      [
       "12",
       "1.364746094",
       "1.365234375",
       "1.364990235",
       "-0.00396"
      ],
      [
       "13",
       "1.364990235",
       "1.365234375",
       "1.365112305",
       "-0.00194"
      ]
     ],
     "fig": [
      "nu-5-bench"
     ],
     "figAt": {
      "nu-5-bench": 2
     },
     "figH": {
      "nu-5-bench": "Bisection bench: curve, bracket and table for ten equations"
     }
    },
    {
     "h": "The error bound and the number of iterations",
     "pts": [
      "<b>Theorem</b>: if f is continuous on [a, b] and \\(f(a)f(b)\\lt0\\), the bisection method generates a sequence \\(\\{p_n\\}\\) that approximates a zero p of f with \\[|p_n-p|\\le\\frac{b-a}{2^n},\\quad n\\ge1\\]",
      "<b>Why</b>: the interval is halved each time, so \\(b_n-a_n=\\frac{b-a}{2^{n-1}}\\). p is inside it and \\(p_n\\) is its middle, so the distance is at most half of it.",
      "<b>Number of iterations for an accuracy ε</b>: \\(\\frac{b-a}{2^n}\\le\\varepsilon\\) gives \\[n\\ge\\frac{\\ln\\left(\\frac{b-a}{\\varepsilon}\\right)}{\\ln2}\\] Round <b>up</b> to a whole number. (log to base 10 works too.)",
      "<b>Example</b>: \\(x^3+4x^2-10=0\\) on [1, 2] with accuracy \\(10^{-3}\\): \\[n\\ge\\frac{\\ln1000}{\\ln2}=9.97\\] so <b>10 iterations</b>. For \\(10^{-4}\\): 13.29, so 14.",
      "It is only a <b>bound</b>, and it can be much larger than the real error: for \\(p_9\\) it gives \\(\\frac1{2^9}\\approx2\\times10^{-3}\\), but the real error is about \\(4.4\\times10^{-6}\\).",
      "<b>Counting</b>: n is the number of midpoints. If you call the first one \\(x_0\\), then the n-th midpoint is \\(x_{n-1}\\)."
     ],
     "fig": [
      "nu-5-bound"
     ],
     "figAt": {
      "nu-5-bound": 4
     },
     "figH": {
      "nu-5-bound": "How many iterations? The bound against the real error"
     }
    },
    {
     "h": "Simple steps of the bisection method",
     "pts": [
      "This is the short form the doctors use, and the form to write in the exam. The equation is \\(F(x)=0\\), \\(x\\in[a,b]\\).",
      "<b>1.</b> \\(x_0=\\frac{a+b}{2}\\), then find the sign of \\(f(x_0)\\).",
      "<b>2.</b> If \\(f(x_0)\\gt0\\): \\(x_1\\in[a,x_0]\\), so \\(x_1=\\frac{a+x_0}{2}\\). Find the sign of \\(f(x_1)\\).",
      "<b>3.</b> If \\(f(x_1)\\) is negative: \\(x_2\\in[x_1,x_0]\\), so \\(x_2=\\frac{x_1+x_0}{2}\\). And so on.",
      "<b>Careful</b>: these lines are for a function with \\(f(a)\\lt0\\) and \\(f(b)\\gt0\\) ‡. If f(a) is positive and f(b) negative, a positive \\(f(x_0)\\) sends you to \\([x_0,b]\\). The safe rule for both: take the half whose two ends have opposite signs.",
      "<b>No interval given?</b> Make a sign table with x = 0, 1, 2, ... and take the two neighbours where the sign changes."
     ]
    },
    {
     "h": "Example: f(x) = x³ - x - 1 with a sign table",
     "pts": [
      "The slide example, Sheet 3 question 4, and the essay of Final 2025/2026 (first three iterations, no interval given).",
      "From the table above the sign changes between 1 and 2, so the root is in [1, 2].",
      "<b>(1)</b> \\[x_0=\\frac{1+2}{2}=1.5\\] \\[f(1.5)=0.875\\gt0\\] so the root is in [1, 1.5].",
      "<b>(2)</b> \\[x_1=\\frac{1+1.5}{2}=1.25\\] \\[f(1.25)=-0.296875\\lt0\\] so the root is in [1.25, 1.5].",
      "<b>(3)</b> \\[x_2=\\frac{1.25+1.5}{2}=1.375\\] \\[f(1.375)=0.224609\\gt0\\] so the root is in [1.25, 1.375].",
      "<b>(4)</b> \\[x_3=\\frac{1.25+1.375}{2}=1.3125\\] The true root is 1.324718.",
      "<b>Slide error ‡</b>: the slide first writes \\(x_3\\in[1.25,1.5]=\\frac{1.25+1.5}{2}=1.3125\\). That middle is \\(x_2=1.375\\); its last line then uses 1.375 correctly to get \\(x_3=1.3125\\). The three iterations are <b>1.5, 1.25, 1.375</b>."
     ],
     "table": [
      [
       "x",
       "0",
       "1",
       "2"
      ],
      [
       "f(x)",
       "-1",
       "-1",
       "5"
      ],
      [
       "Sign",
       "-",
       "-",
       "+"
      ]
     ],
     "fig": [
      "nu-5-signs"
     ],
     "figAt": {
      "nu-5-signs": 1
     },
     "figH": {
      "nu-5-signs": "No interval given: build the sign table"
     }
    },
    {
     "h": "Example: x³ - x - 2 = 0 on [1, 2]",
     "pts": [
      "Sheet 3 question 1 and the essay of Final 2022/2023 version 1. \\(f(1)=-2\\), \\(f(2)=4\\): opposite signs, so there is a root in [1, 2].",
      "Neither the sheet nor the paper says how many iterations. Stop when \\(|x_n-x_{n-1}|\\lt0.01\\): in the table above \\(|x_7-x_6|=0.0039\\), so <b>x ≈ 1.52</b>. The true root is 1.521380.",
      "Here \\(f(1.5)=-0.125\\) is negative like f(1), so the first move is to the <b>right</b> half [1.5, 2]. A small value of f does not mean \"stop\"."
     ],
     "table": [
      [
       "i",
       "Interval",
       "\\(x_i\\)",
       "\\(f(x_i)\\)"
      ],
      [
       "0",
       "[1, 2]",
       "1.5",
       "-0.125"
      ],
      [
       "1",
       "[1.5, 2]",
       "1.75",
       "1.6094"
      ],
      [
       "2",
       "[1.5, 1.75]",
       "1.625",
       "0.6660"
      ],
      [
       "3",
       "[1.5, 1.625]",
       "1.5625",
       "0.2522"
      ],
      [
       "4",
       "[1.5, 1.5625]",
       "1.53125",
       "0.0591"
      ],
      [
       "5",
       "[1.5, 1.53125]",
       "1.515625",
       "-0.0341"
      ],
      [
       "6",
       "[1.515625, 1.53125]",
       "1.5234375",
       "0.0123"
      ],
      [
       "7",
       "[1.515625, 1.5234375]",
       "1.51953125",
       "-0.0110"
      ]
     ]
    },
    {
     "h": "Solved exercise: the three roots of x³ - 7x² + 14x - 6 = 0",
     "pts": [
      "Find solutions accurate to within \\(10^{-2}\\) on a. [0, 1], b. [1, 3.2], c. [3.2, 4]. The rule in the solution is to stop when \\(|p_n-p_{n-1}|\\lt10^{-2}\\). The table above has the midpoints.",
      "<b>a. [0, 1]</b>: \\(f(0)=-6\\), \\(f(1)=2\\). \\(f(0.5)=-0.625\\) is negative, so go right to [0.5, 1]. The signs of f at the midpoints are -, +, +, -, +, -, +. Last difference \\(0.0078\\lt0.01\\) at \\(p_7\\): <b>p = 0.5859</b>.",
      "<b>b. [1, 3.2]</b>: \\(f(1)=2\\), \\(f(3.2)=-0.112\\). Now f(a) is <b>positive</b>. \\(f(2.1)=1.791\\) is positive like f(a), so go <b>right</b> to [2.1, 3.2]. The signs are +, +, +, -, +, -, -, -. Last difference \\(0.0086\\) at \\(p_8\\): <b>p = 3.0023</b>.",
      "<b>c. [3.2, 4]</b>: \\(f(3.2)=-0.112\\), \\(f(4)=2\\). \\(f(3.6)=0.336\\) is positive, so go left to [3.2, 3.6]. The signs are +, -, +, +, +, -, +. Last difference \\(0.00625\\) at \\(p_7\\): <b>p = 3.4188</b>.",
      "The exact roots are \\(2-\\sqrt2=0.5858\\), \\(3\\) and \\(2+\\sqrt2=3.4142\\), so all three answers are within 0.01 ‡."
     ],
     "table": [
      [
       "i",
       "a. [0, 1]",
       "b. [1, 3.2]",
       "c. [3.2, 4]"
      ],
      [
       "1",
       "0.5",
       "2.1",
       "3.6"
      ],
      [
       "2",
       "0.75",
       "2.65",
       "3.4"
      ],
      [
       "3",
       "0.625",
       "2.925",
       "3.5"
      ],
      [
       "4",
       "0.5625",
       "3.0625",
       "3.45"
      ],
      [
       "5",
       "0.59375",
       "2.99375",
       "3.425"
      ],
      [
       "6",
       "0.578125",
       "3.028125",
       "3.4125"
      ],
      [
       "7",
       "0.585938",
       "3.010938",
       "3.41875"
      ],
      [
       "8",
       "",
       "3.002344",
       ""
      ]
     ]
    },
    {
     "h": "The other questions of Sheet 3",
     "pts": [
      "<b>Question 2</b>: \\(x^2+2x-8=0\\) on [1, 4], two iterations. \\(f(1)=-5\\), \\(f(4)=16\\). \\[x_0=2.5,\\quad f=3.25\\gt0\\] \\[x_1=\\frac{1+2.5}{2}=1.75,\\quad f=-1.4375\\] The root is now in [1.75, 2.5]. (The exact root is 2.)",
      "<b>Question 3</b>: \\(x^2+3x-5=0\\) on [1, 2], three approximations. \\(f(1)=-1\\), \\(f(2)=5\\). \\[x_0=1.5,\\quad f=1.75\\gt0\\] \\[x_1=1.25,\\quad f=0.3125\\gt0\\] \\[x_2=1.125,\\quad f=-0.3594\\] The root is now in [1.125, 1.25]. (The exact root is 1.1926.)",
      "<b>Question 5</b>: \\(x^3-2x^2+2=0\\) on [-1, 0], three times. \\(f(-1)=-1\\), \\(f(0)=2\\). \\[x_0=-0.5,\\quad f=1.375\\gt0\\] \\[x_1=-0.75,\\quad f=0.4531\\gt0\\] \\[x_2=-0.875,\\quad f=-0.2012\\] The root is now in [-0.875, -0.75]. (The true root is -0.8393.)",
      "With negative numbers take care of order: [-1, -0.5] is the <b>left</b> half of [-1, 0]."
     ]
    },
    {
     "h": "Course book example: the floating ball",
     "pts": [
      "A ball of radius R = 5.5 cm (0.055 m) and specific gravity 0.6 floats in water. The depth x that is under water satisfies \\[x^3-0.165x^2+3.993\\times10^{-4}=0\\]",
      "<b>The interval comes from the physics</b>: the depth is between 0 and the diameter 2R, so \\(0\\le x\\le0.11\\). \\(f(0)=3.993\\times10^{-4}\\gt0\\) and \\(f(0.11)=-2.662\\times10^{-4}\\lt0\\).",
      "Table above: three iterations give x ≈ 0.06875 with \\(|\\varepsilon_a|=20\\%\\). The book goes on to iteration 10: x ≈ 0.06241 and \\(|\\varepsilon_a|=0.1721\\%\\).",
      "<b>Significant digits at least correct</b>: the largest m with \\(|\\varepsilon_a|\\le0.5\\times10^{2-m}\\). For 0.1721: \\[m\\le2-\\log_{10}(0.3442)=2.463\\] so m = 2."
     ],
     "table": [
      [
       "i",
       "\\(x_\\ell\\)",
       "\\(x_u\\)",
       "\\(x_m\\)",
       "\\(|\\varepsilon_a|\\)%",
       "\\(f(x_m)\\)"
      ],
      [
       "1",
       "0",
       "0.11",
       "0.055",
       "",
       "0.00006655"
      ],
      [
       "2",
       "0.055",
       "0.11",
       "0.0825",
       "33.33",
       "-0.0001622"
      ],
      [
       "3",
       "0.055",
       "0.0825",
       "0.06875",
       "20.00",
       "-0.00005563"
      ],
      [
       "10",
       "0.0623",
       "0.06252",
       "0.06241",
       "0.1721",
       "-0.00000031"
      ]
     ]
    },
    {
     "h": "Advantages and drawbacks",
     "pts": [
      "<b>Advantage a)</b> The bisection method is <b>always convergent</b>. Since the method brackets the root, it is guaranteed to converge.",
      "<b>Advantage b)</b> As iterations are conducted, the interval gets halved, so one can <b>guarantee the error</b> in the solution.",
      "<b>Drawback a)</b> The convergence is <b>slow</b>, as it is simply based on halving the interval.",
      "<b>Drawback b)</b> If one of the initial guesses is closer to the root, it will take a <b>larger number of iterations</b> to reach the root. (The method looks only at signs, so it cannot use the fact that one end is already near ‡.)",
      "<b>Drawback c)</b> If f just <b>touches</b> the x axis, such as \\(f(x)=x^2=0\\), you cannot find \\(x_\\ell\\) and \\(x_u\\) with \\(f(x_\\ell)f(x_u)\\lt0\\). The root x = 0 cannot be bracketed.",
      "<b>Drawback d)</b> If f has a <b>singularity</b> (a point where it becomes infinite) and reverses sign there, the method may converge on the singularity. Example: \\(f(x)=\\frac1x\\) with \\(x_\\ell=-2\\), \\(x_u=3\\): \\(f(x_\\ell)f(x_u)\\lt0\\), but f is not continuous at 0 and has no root.",
      "Because it always converges, bisection is often used to give a <b>good first approximation</b> for a faster method such as Newton-Raphson."
     ],
     "fig": [
      "nu-5-fail"
     ],
     "figAt": {
      "nu-5-fail": 5
     },
     "figH": {
      "nu-5-fail": "Where bisection fails or wastes time"
     }
    }
   ],
   "cards": [
    [
     "Intermediate Value Theorem",
     "If f is continuous on [a, b] and K is between f(a) and f(b), there is a c in (a, b) with f(c) = K."
    ],
    [
     "Condition to start the bisection method",
     "f is continuous on [a, b] and \\(f(a)f(b)\\lt0\\), so f(a) and f(b) have opposite signs."
    ],
    [
     "What does \\(f(a)f(b)\\lt0\\) guarantee?",
     "At least one root between a and b (for a continuous f). There may be more than one."
    ],
    [
     "What if \\(f(a)f(b)\\gt0\\)?",
     "There may or may not be a root between a and b."
    ],
    [
     "Another name of the bisection method",
     "The binary-search method."
    ],
    [
     "Why is bisection called a bracketing method?",
     "Because it finds the root between two points that enclose it."
    ],
    [
     "Midpoint formula",
     "\\(x_0=\\frac{a+b}{2}\\) (also \\(x_m=\\frac{x_\\ell+x_u}{2}\\), or \\(p_1=a_1+\\frac{b_1-a_1}{2}\\))"
    ],
    [
     "Which half do you keep?",
     "If \\(f(a)f(x_0)\\lt0\\) keep \\([a,x_0]\\); if \\(f(a)f(x_0)\\gt0\\) keep \\([x_0,b]\\)."
    ],
    [
     "What if \\(f(x_\\ell)f(x_m)=0\\)?",
     "The root is \\(x_m\\). Stop the algorithm."
    ],
    [
     "Absolute relative approximate error",
     "\\(|\\varepsilon_a|=\\left|\\frac{x_m^{new}-x_m^{old}}{x_m^{new}}\\right|\\times100\\)"
    ],
    [
     "Three stopping tests for a tolerance ε",
     "\\(|p_n-p_{n-1}|\\lt\\varepsilon\\), or \\(\\frac{|p_n-p_{n-1}|}{|p_n|}\\lt\\varepsilon\\) (the best in general), or \\(|f(p_n)|\\lt\\varepsilon\\)."
    ],
    [
     "Error bound after n iterations",
     "\\(|p_n-p|\\le\\frac{b-a}{2^n}\\)"
    ],
    [
     "Number of iterations for an accuracy ε",
     "\\(n\\ge\\frac{\\ln((b-a)/\\varepsilon)}{\\ln2}\\), rounded up"
    ],
    [
     "Advantages of the bisection method",
     "(1) Always convergent, because it brackets the root. (2) The interval is halved each time, so the error can be guaranteed."
    ],
    [
     "Drawbacks of the bisection method (four)",
     "(1) Slow convergence. (2) If one initial guess is closer to the root, it takes a larger number of iterations. (3) It cannot find a root where f only touches the x axis, such as x² = 0. (4) It may converge on a singularity, such as 1/x at 0."
    ],
    [
     "Singularity",
     "A point where the function becomes infinite. For 1/x it is x = 0."
    ],
    [
     "First three bisection iterations of x³ - x - 1",
     "1.5, 1.25, 1.375 (the root is in [1, 2])."
    ]
   ],
   "qa": [
    [
     "Determine the root of the equation f(x) = x³ - x - 2 for x in [1, 2].",
     "\\(f(1)=-2\\), \\(f(2)=4\\): opposite signs, so the root is in [1, 2]. \\[x_0=1.5,\\ f=-0.125\\Rightarrow[1.5,2]\\] \\[x_1=1.75,\\ f=1.6094\\Rightarrow[1.5,1.75]\\] \\[x_2=1.625,\\ f=0.6660\\Rightarrow[1.5,1.625]\\] \\[x_3=1.5625,\\ f=0.2522\\Rightarrow[1.5,1.5625]\\] \\[x_4=1.53125,\\ f=0.0591\\] \\[x_5=1.515625,\\ f=-0.0341\\] \\[x_6=1.5234375,\\ f=0.0123\\] \\[x_7=1.51953125\\] \\(|x_7-x_6|=0.0039\\lt0.01\\), so x = 1.52 to two decimals (true root 1.52138).",
     "Sheet 3"
    ],
    [
     "Use the bisection method to solve the equation x² + 2x - 8 = 0 in [1, 4]. Use two iterations.",
     "\\(f(1)=-5\\), \\(f(4)=16\\), opposite signs. \\[x_0=\\frac{1+4}{2}=2.5\\] \\[f(2.5)=3.25\\gt0\\Rightarrow[1,2.5]\\] \\[x_1=\\frac{1+2.5}{2}=1.75\\] \\[f(1.75)=-1.4375\\lt0\\Rightarrow[1.75,2.5]\\] After two iterations x = 1.75, and the exact root 2 is inside [1.75, 2.5].",
     "Sheet 3"
    ],
    [
     "Show that the equation x² + 3x - 5 = 0 has a root in [1, 2], and find the first three approximations to it by using the bisection method.",
     "\\(f(x)=x^2+3x-5\\) is continuous, \\(f(1)=-1\\lt0\\) and \\(f(2)=5\\gt0\\), so there is a root in [1, 2]. \\[x_0=1.5,\\ f=1.75\\Rightarrow[1,1.5]\\] \\[x_1=1.25,\\ f=0.3125\\Rightarrow[1,1.25]\\] \\[x_2=1.125,\\ f=-0.3594\\] The approximations are 1.5, 1.25, 1.125, and the root is in [1.125, 1.25].",
     "Sheet 3"
    ],
    [
     "Show that the equation x³ - x - 1 = 0 has a root in [1, 2], and find the first three approximations to it by using the bisection method.",
     "\\(f(x)=x^3-x-1\\) is continuous, \\(f(1)=-1\\) and \\(f(2)=5\\), so there is a root in [1, 2]. \\[x_0=1.5,\\ f=0.875\\Rightarrow[1,1.5]\\] \\[x_1=1.25,\\ f=-0.2969\\Rightarrow[1.25,1.5]\\] \\[x_2=1.375,\\ f=0.2246\\] The approximations are 1.5, 1.25, 1.375, and the root is in [1.25, 1.375].",
     "Sheet 3"
    ],
    [
     "Show that the equation x³ - 2x² + 2 = 0 has a root in [-1, 0], and use the bisection method three times.",
     "\\(f(-1)=-1-2+2=-1\\lt0\\) and \\(f(0)=2\\gt0\\), so there is a root in [-1, 0]. \\[x_0=-0.5,\\ f=1.375\\Rightarrow[-1,-0.5]\\] \\[x_1=-0.75,\\ f=0.4531\\Rightarrow[-1,-0.75]\\] \\[x_2=-0.875,\\ f=-0.2012\\] The three values are -0.5, -0.75, -0.875, and the root is in [-0.875, -0.75].",
     "Sheet 3"
    ],
    [
     "Show that f(x) = x³ + 4x² - 10 = 0 has a root in [1, 2], and use the bisection method to determine an approximation to the root that is accurate to at least within 10⁻⁴.",
     "f is continuous, \\(f(1)=-5\\) and \\(f(2)=14\\), so by the Intermediate Value Theorem there is a root in [1, 2]. Midpoints: 1.5, 1.25, 1.375, 1.3125, 1.34375, 1.359375, 1.3671875, 1.36328125, 1.365234375, 1.364257813, 1.364746094, 1.364990235, 1.365112305. After 13 iterations \\[|p-p_{13}|\\lt|b_{14}-a_{14}|=0.000122070\\] \\[\\frac{|p-p_{13}|}{|p|}\\le9.0\\times10^{-5}\\lt10^{-4}\\] So p = 1.3651 with a relative error below \\(10^{-4}\\). (For an absolute error below \\(10^{-4}\\) take one more: \\(p_{14}=1.365173340\\).)",
     "Sheet 3"
    ],
    [
     "Write the algorithm of the bisection method.",
     "1. Choose \\(x_\\ell\\) and \\(x_u\\) with \\(f(x_\\ell)f(x_u)\\lt0\\). 2. Estimate the root: \\(x_m=\\frac{x_\\ell+x_u}{2}\\). 3. If \\(f(x_\\ell)f(x_m)\\lt0\\), set \\(x_u=x_m\\). If it is positive, set \\(x_\\ell=x_m\\). If it is 0, the root is \\(x_m\\): stop. 4. Find the new \\(x_m\\) and \\(|\\varepsilon_a|=\\left|\\frac{x_m^{new}-x_m^{old}}{x_m^{new}}\\right|\\times100\\). 5. If \\(|\\varepsilon_a|\\gt\\varepsilon_s\\) go to step 3, else stop. Also stop if the maximum number of iterations is passed, and notify the user."
    ],
    [
     "State the advantages and the drawbacks of the bisection method.",
     "Advantages: (a) it is always convergent, because it brackets the root; (b) the interval is halved in each iteration, so the error can be guaranteed. Drawbacks: (a) convergence is slow; (b) if one of the initial guesses is closer to the root, it takes a larger number of iterations; (c) if f only touches the x axis, such as \\(x^2=0\\), no two guesses with \\(f(x_\\ell)f(x_u)\\lt0\\) exist; (d) if f reverses sign at a singularity, such as \\(\\frac1x\\), the method may converge on the singularity."
    ],
    [
     "How many bisection iterations are needed to solve x³ + 4x² - 10 = 0 on [1, 2] with accuracy 10⁻³?",
     "We need \\(\\frac{b-a}{2^n}=\\frac1{2^n}\\le10^{-3}\\), so \\(2^n\\ge1000\\) and \\[n\\ge\\frac{\\ln1000}{\\ln2}=9.97\\] Ten iterations are enough. This is a bound; the real error can be small much earlier."
    ],
    [
     "Use the bisection method to find a solution of x³ - 7x² + 14x - 6 = 0 accurate to within 10⁻² on [0, 1].",
     "\\(f(0)=-6\\), \\(f(1)=2\\). \\[p_1=0.5,\\ f=-0.625\\Rightarrow[0.5,1]\\] \\[p_2=0.75,\\ f=0.9844\\Rightarrow[0.5,0.75]\\] \\[p_3=0.625,\\ f=0.2598\\Rightarrow[0.5,0.625]\\] \\[p_4=0.5625,\\ f=-0.1619\\] \\[p_5=0.59375,\\ f=0.0540\\] \\[p_6=0.578125,\\ f=-0.0526\\] \\[p_7=0.585938,\\ f=0.0010\\] \\(|p_7-p_6|=0.0078\\lt0.01\\), so p = 0.5859."
    ]
   ],
   "quiz": [
    {
     "q": "Determine the root of the equation \\(x^3-x-2=0\\) for x in [1, 2] (two decimals).",
     "o": [
      [
       "1.50",
       "This is only the first middle. \\(f(1.5)=-0.125\\) is small but not zero, so go on."
      ],
      [
       "1.32",
       "This is the root of \\(x^3-x-1=0\\), the other equation of the sheet."
      ],
      [
       "1.75",
       "This is the second middle. \\(f(1.75)=1.6094\\) is far from zero."
      ],
      [
       "1.52",
       "Correct. The midpoints reach 1.5234 and 1.5195, and the true root is 1.52138."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "Using the bisection method to solve \\(x^2+2x-8=0\\) in [1, 4] with two iterations gives",
     "o": [
      [
       "2.5, 1.75",
       "Correct. \\(f(2.5)=3.25\\gt0\\), so go to [1, 2.5], whose middle is 1.75."
      ],
      [
       "2.5, 3.25",
       "The wrong half was kept: [2.5, 4] has f positive at both ends, so no sign change."
      ],
      [
       "2.5, 1.25",
       "The second value is half of 2.5. The middle needs both ends: (1 + 2.5)/2."
      ],
      [
       "1.5, 1.75",
       "The first middle of [1, 4] is \\(\\frac{1+4}{2}=2.5\\); 1.5 is half the length of the interval."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "The first three approximations to the root of \\(x^2+3x-5=0\\) in [1, 2] by the bisection method are",
     "o": [
      [
       "1.5, 1.25, 1.375",
       "After 1.25 it goes right, but \\(f(1.25)=0.3125\\) is positive, so the root is on its left."
      ],
      [
       "1.5, 1.75, 1.875",
       "It always goes right. \\(f(1.5)=1.75\\) is positive while f(1) is negative, so go left."
      ],
      [
       "1.5, 1.25, 1.125",
       "Correct. f(1.5) = 1.75 and f(1.25) = 0.3125 are positive, so go left twice."
      ],
      [
       "1.25, 1.125, 1.1875",
       "These are the second, third and fourth values. The first middle, 1.5, is missing."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "The first three approximations to the root of \\(x^3-x-1=0\\) in [1, 2] by the bisection method are",
     "o": [
      [
       "1.5, 1.25, 1.3125",
       "1.3125 is the fourth value. One slide prints it as the middle of [1.25, 1.5], but that middle is 1.375."
      ],
      [
       "1.5, 1.25, 1.125",
       "After 1.25 it goes left, but \\(f(1.25)\\) is negative like f(1), so the root is on the right."
      ],
      [
       "1.5, 1.25, 1.375",
       "Correct. f(1.5) = 0.875, then f(1.25) = -0.2969, so the third is the middle of [1.25, 1.5]."
      ],
      [
       "1.5, 1.75, 1.625",
       "These belong to \\(x^3-x-2=0\\), where \\(f(1.5)\\) is negative. Here it is positive."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "Using the bisection method three times for \\(x^3-2x^2+2=0\\) in [-1, 0] gives",
     "o": [
      [
       "-0.5, -0.75, -0.875",
       "Correct. f(-0.5) = 1.375 and f(-0.75) = 0.4531 are positive, f(-1) is negative: go left twice."
      ],
      [
       "-0.5, -0.25, -0.125",
       "This goes towards 0, but \\(f(0)=2\\) and \\(f(-0.5)=1.375\\) have the same sign."
      ],
      [
       "-0.5, -0.75, -0.625",
       "After -0.75 it goes right, but \\(f(-0.75)=0.4531\\) is positive, so the change is on the left."
      ],
      [
       "0.5, 0.75, 0.875",
       "The minus signs were lost. The interval is [-1, 0], so every middle is negative."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "To show that \\(f(x)=x^3+4x^2-10=0\\) has a root in [1, 2], we use",
     "o": [
      [
       "\\(f(1)=5\\) and \\(f(2)=14\\)",
       "\\(f(1)=1+4-10\\) is negative. With two positive values nothing would be proved."
      ],
      [
       "\\(f(1)=-5\\) and \\(f(2)=6\\)",
       "In f(2) the square was forgotten: \\(4x^2\\) at 2 is 16, not 8."
      ],
      [
       "\\(f(1)=-5\\) and \\(f(2)=-14\\)",
       "The sign of f(2) is wrong. Two negative values would not show any root."
      ],
      [
       "\\(f(1)=-5\\) and \\(f(2)=14\\)",
       "Correct. \\(1+4-10=-5\\), \\(8+16-10=14\\); f is continuous and the signs are opposite."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "For \\(x^3+4x^2-10=0\\) on [1, 2], \\(f(1.5)=2.375\\). Which interval is used in the second iteration?",
     "o": [
      [
       "[1.5, 2]",
       "Both ends are positive there: 2.375 and 14, so there is no sign change."
      ],
      [
       "[1, 1.5]",
       "Correct. \\(f(1)=-5\\) and \\(f(1.5)=2.375\\) have opposite signs, so the root is between them."
      ],
      [
       "[1.25, 1.5]",
       "This is the interval of the third iteration, after f(1.25) is found to be negative."
      ],
      [
       "[1.25, 1.75]",
       "This is centred on 1.5. Bisection keeps one of the two halves, and both start or end at 1.5."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "For a continuous f, which condition guarantees at least one root between \\(x_\\ell\\) and \\(x_u\\)?",
     "o": [
      [
       "\\(f(x_\\ell)f(x_u)\\gt0\\)",
       "With the same sign at both ends there may or may not be a root; nothing is guaranteed."
      ],
      [
       "\\(f(x_\\ell)f(x_u)\\lt0\\)",
       "Correct. A negative product means opposite signs, so the curve must cross the x axis."
      ],
      [
       "\\(f(x_\\ell)+f(x_u)=0\\)",
       "The theorem uses the product. A sum of zero is a special case and is not needed."
      ],
      [
       "\\(x_\\ell x_u\\lt0\\)",
       "This is about the signs of the x values. What matters is the signs of f at those points."
      ]
     ],
     "a": 1
    },
    {
     "q": "If \\(f(a)f(b)\\gt0\\) for a continuous function, then between a and b",
     "o": [
      [
       "there is certainly no root",
       "The curve can cross the axis and come back, which gives two roots with the same sign at the ends."
      ],
      [
       "there is exactly one root",
       "One simple crossing would change the sign, and then the product would be negative."
      ],
      [
       "the function is not continuous",
       "The product says nothing about continuity, and the question already states that f is continuous."
      ],
      [
       "there may or may not be a root",
       "Correct. The slide figures show both cases: two crossings, and no crossing."
      ]
     ],
     "a": 3
    },
    {
     "q": "Bisection is used for \\(x^2-2=0\\) on [1, 2]. The third midpoint is",
     "o": [
      [
       "1.375",
       "Correct. 1.5 (f = 0.25), then 1.25 (f = -0.4375), then the middle of [1.25, 1.5]."
      ],
      [
       "1.125",
       "After 1.25 it goes left, but f(1.25) is negative like f(1), so the root is on the right."
      ],
      [
       "1.4375",
       "This is the fourth midpoint, the middle of [1.375, 1.5]."
      ],
      [
       "1.4142",
       "This is \\(\\sqrt2\\), the exact root. Bisection only comes near it step by step."
      ]
     ],
     "a": 0
    },
    {
     "q": "How many iterations guarantee an accuracy of \\(10^{-2}\\) on [1, 2]?",
     "o": [
      [
       "6",
       "\\(\\frac1{2^6}=0.0156\\) is still larger than 0.01. The result 6.64 must be rounded up."
      ],
      [
       "10",
       "This is the number for \\(10^{-3}\\), since \\(2^{10}=1024\\). It is enough here but more than needed."
      ],
      [
       "7",
       "Correct. \\(n\\ge\\frac{\\ln100}{\\ln2}=6.64\\), rounded up to 7. Check: \\(2^7=128\\gt100\\), while \\(2^6=64\\) is too small."
      ],
      [
       "100",
       "This is \\(\\frac{1}{0.01}\\) itself. n is the power of 2 that reaches 100, not 100."
      ]
     ],
     "a": 2
    },
    {
     "q": "Bisection on \\(x^2-3=0\\) starts with [1, 2]. After two midpoints are tested, the root is known to be in",
     "o": [
      [
       "[1.5, 2]",
       "This is the interval after one midpoint only; 1.75 has not been used yet."
      ],
      [
       "[1.75, 2]",
       "f(1.75) = 0.0625 and f(2) = 1 are both positive, so the sign does not change there."
      ],
      [
       "[1.5, 1.75]",
       "Correct. f(1.5) = -0.75 gives [1.5, 2]; f(1.75) = 0.0625 gives [1.5, 1.75]."
      ],
      [
       "[1, 1.5]",
       "f(1) = -2 and f(1.5) = -0.75 are both negative, so this half was left in the first step."
      ]
     ],
     "a": 2
    },
    {
     "q": "Two successive midpoints are 1.25 and 1.375. The absolute relative approximate error is",
     "o": [
      [
       "9.09%",
       "Correct. \\(\\left|\\frac{1.375-1.25}{1.375}\\right|\\times100=9.09\\%\\); the new value is at the bottom."
      ],
      [
       "10%",
       "The difference was divided by the old value 1.25. The formula divides by the new one."
      ],
      [
       "12.5%",
       "This is the difference 0.125 times 100. It was not divided by the new value."
      ],
      [
       "0.0909%",
       "\\(\\frac{0.125}{1.375}=0.0909\\) is right, but it was not multiplied by 100."
      ]
     ],
     "a": 0
    },
    {
     "q": "For a continuous function with opposite signs at the two ends, the bisection method always converges.",
     "o": [
      [
       "True",
       "Correct. The root stays bracketed and the interval is halved each time, so its length goes to zero."
      ],
      [
       "False",
       "Methods that may fail to converge are the open ones, Newton-Raphson and secant."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which equation has a real root that bisection can NOT bracket?",
     "o": [
      [
       "\\(x^3=0\\)",
       "\\(x^3\\) is negative before 0 and positive after it, so for example [-1, 1] brackets the root 0."
      ],
      [
       "\\(x^2-4=0\\)",
       "f(1) = -3 and f(3) = 5 have opposite signs, so [1, 3] brackets the root 2."
      ],
      [
       "\\(e^{-x}-x=0\\)",
       "f(0) = 1 and f(1) = -0.632, so [0, 1] brackets the root 0.5671."
      ],
      [
       "\\(x^2=0\\)",
       "Correct. The curve only touches the axis at 0, so f is never negative and no sign change exists."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the algorithm, what do you do if \\(f(x_\\ell)f(x_m)=0\\)?",
     "o": [
      [
       "Set \\(x_u=x_m\\) and go on",
       "That is the action when the product is negative and the root is between \\(x_\\ell\\) and \\(x_m\\)."
      ],
      [
       "Stop: the root is \\(x_m\\)",
       "Correct. \\(f(x_\\ell)\\) is not zero, so \\(f(x_m)=0\\) and the root is found exactly."
      ],
      [
       "Set \\(x_\\ell=x_m\\) and go on",
       "That is the action when the product is positive and the root is between \\(x_m\\) and \\(x_u\\)."
      ],
      [
       "Choose two new guesses",
       "New guesses are needed only when the first two do not have opposite signs."
      ]
     ],
     "a": 1
    },
    {
     "q": "For \\(\\cos x-x=0\\) on [0, 1] (radians), the first three midpoints are",
     "o": [
      [
       "0.5, 0.25, 0.375",
       "It goes left because f(0.5) is positive, but here f(0) is positive too, so the change is on the right."
      ],
      [
       "0.5, 0.75, 0.625",
       "Correct. f(0) = 1, f(0.5) = 0.3776 are positive: go right. f(0.75) = -0.0183: go back to [0.5, 0.75]."
      ],
      [
       "0.5, 0.75, 0.875",
       "After 0.75 it goes right, but f(0.75) and f(1) are both negative."
      ],
      [
       "0.5, 0.625, 0.75",
       "The second and third values are exchanged: after 0.5 the interval is [0.5, 1], with middle 0.75."
      ]
     ],
     "a": 1
    },
    {
     "q": "After three midpoints on [2, 3], the error \\(|p_3-p|\\) is at most",
     "o": [
      [
       "0.25",
       "This is \\(\\frac1{2^2}\\), the bound after two midpoints, or the length of the third interval."
      ],
      [
       "0.3333",
       "The length was divided by 3. It is halved three times, so divide by 8."
      ],
      [
       "0.0625",
       "This is \\(\\frac{1}{2^4}\\), the bound after a fourth midpoint."
      ],
      [
       "0.125",
       "Correct. \\(\\frac{b-a}{2^n}=\\frac{1}{2^3}=0.125\\). The interval length is 1 and n = 3."
      ]
     ],
     "a": 3
    }
   ]
  },
  {
   "n": 6,
   "title": "Fixed Point Iteration",
   "notes": [
    {
     "h": "What a fixed point is",
     "pts": [
      "<b>Fixed point:</b> a number at which the value of the function <b>does not change</b> when the function is applied.",
      "<b>Definition:</b> the number \\(p\\) is a fixed point for a given function \\(g\\) if\\[g(p)=p\\]",
      "<b>Example:</b> for \\(g(x)=x^2-2\\) the fixed points are 2 and \\(-1\\), because \\(2^2-2=2\\) and \\((-1)^2-2=-1\\).",
      "<b>On a graph</b> a fixed point is where the curve \\(y=g(x)\\) <b>crosses the line \\(y=x\\)</b>. It is not where the curve crosses the x-axis (that is a root of \\(g\\))."
     ],
     "fig": [
      "nu-6-cross"
     ],
     "figAt": {
      "nu-6-cross": 3
     },
     "figH": {
      "nu-6-cross": "Move x: does the same number come out?"
     }
    },
    {
     "h": "From f(x) = 0 to x = g(x)",
     "pts": [
      "Root-finding problems and fixed-point problems are <b>equivalent</b>: each one can be turned into the other.",
      "<b>From a root to a fixed point:</b> given \\(f(p)=0\\), we can define functions \\(g\\) with a fixed point at \\(p\\) in many ways, for example\\[g(x)=x-f(x)\\]\\[g(x)=x+3f(x)\\]At \\(p\\) the part with \\(f\\) is zero, so \\(g(p)=p\\).",
      "<b>From a fixed point to a root:</b> if \\(g\\) has a fixed point at \\(p\\), then \\(f(x)=x-g(x)\\) has a zero at \\(p\\).",
      "<b>In exercises</b> we isolate one \\(x\\) from the equation. From \\(x^2-x-2=0\\): \\(x=\\sqrt{x+2}\\), or \\(x=x^2-2\\), or \\(x=\\frac{2}{x-1}\\). All are correct algebra, but not all of them work as a method.",
      "<b>Why bother?</b> The fixed-point form is easier to analyze, and certain choices of \\(g\\) lead to very powerful root-finding methods (Newton's method is one of them)."
     ]
    },
    {
     "h": "Theorem 1: existence and uniqueness",
     "pts": [
      "<b>(i) Existence.</b> If \\(g\\) is <b>continuous</b> on \\([a,b]\\) and \\(g(x)\\in[a,b]\\) for all \\(x\\in[a,b]\\), then \\(g\\) has <b>at least one</b> fixed point in \\([a,b]\\).",
      "<b>(ii) Uniqueness.</b> If, in addition, \\(g'(x)\\) exists on \\((a,b)\\) and there is a positive constant \\(k\\lt1\\) with\\[|g'(x)|\\le k\\lt1\\ \\text{ for all }x\\in(a,b)\\]then there is <b>exactly one</b> fixed point in \\([a,b]\\).",
      "<b>The figure on the slide:</b> a square with sides from \\(a\\) to \\(b\\). The curve \\(y=g(x)\\) enters at the left side and leaves at the right side without leaving the square, so it must cross the diagonal \\(y=x\\), at \\(p=g(p)\\).",
      "The slides show only the figure and the proof; the text of the theorem is from the course book. Some slides call it \"Theorem 2.3\" or \"Last Theorem\": it is this one."
     ],
     "fig": [
      "nu-6-box"
     ],
     "figAt": {
      "nu-6-box": 2
     },
     "figH": {
      "nu-6-box": "The square test: values inside, slope below 1"
     }
    },
    {
     "h": "Proof of Theorem 1",
     "pts": [
      "<b>(i)</b> If \\(g(a)=a\\) or \\(g(b)=b\\), the fixed point is an endpoint and we are done. If not, then \\(g(a)\\gt a\\) and \\(g(b)\\lt b\\), because the values of \\(g\\) stay in \\([a,b]\\).",
      "Let \\(h(x)=g(x)-x\\). It is continuous on \\([a,b]\\) with\\[h(a)=g(a)-a\\gt0\\]\\[h(b)=g(b)-b\\lt0\\]",
      "By the <b>Intermediate Value Theorem</b> there is \\(p\\in(a,b)\\) with \\(h(p)=0\\):\\[0=h(p)=g(p)-p\\ \\Rightarrow\\ g(p)=p\\]",
      "<b>(ii)</b> Suppose \\(p\\) and \\(q\\) are both fixed points and \\(p\\ne q\\). By the <b>Mean Value Theorem</b> there is a number \\(\\xi\\) between them with\\[\\frac{g(p)-g(q)}{p-q}=g'(\\xi)\\]",
      "Then\\[|p-q|=|g(p)-g(q)|\\]\\[=|g'(\\xi)||p-q|\\le k|p-q|\\lt|p-q|\\]A number cannot be smaller than itself: <b>contradiction</b>. So \\(p=q\\) and the fixed point is unique."
     ]
    },
    {
     "h": "Example (course book): g(x) = (x² - 1)/3 on [-1, 1]",
     "pts": [
      "<b>Question:</b> show that \\(g(x)=\\frac{x^2-1}{3}\\) has a unique fixed point on \\([-1,1]\\).",
      "<b>Step 1, the values stay inside.</b> \\(g'(x)=\\frac{2x}{3}\\) is zero at \\(x=0\\). Check the ends and this point: \\(g(-1)=0\\), \\(g(1)=0\\), \\(g(0)=-\\frac13\\). So \\(-\\frac13\\le g(x)\\le0\\), inside \\([-1,1]\\).",
      "<b>Step 2, the derivative.</b>\\[|g'(x)|=\\left|\\frac{2x}{3}\\right|\\le\\frac23\\lt1\\]Both conditions hold, so the fixed point exists and is unique.",
      "<b>Its value ‡</b> From \\(3x=x^2-1\\): \\(x=\\frac{3-\\sqrt{13}}2\\approx-0.3028\\)."
     ]
    },
    {
     "h": "Lecture Example 4: g(x) = 3^(-x) on [0, 1]",
     "pts": [
      "<b>Question:</b> show that the theorem does <b>not</b> ensure a unique fixed point of \\(g(x)=3^{-x}\\) on \\([0,1]\\), even though a unique one does exist.",
      "<b>Existence holds:</b> \\(g'(x)=-3^{-x}\\ln3\\lt0\\), so \\(g\\) is strictly decreasing and\\[g(1)=\\tfrac13\\le g(x)\\le1=g(0)\\]All values are in \\([0,1]\\), so there is at least one fixed point.",
      "<b>The uniqueness test fails:</b>\\[g'(0)=-\\ln3=-1.098612289\\]so \\(|g'(x)|\\) is not less than 1 on all of \\((0,1)\\), and the theorem cannot be used for uniqueness.",
      "<b>Still unique:</b> \\(g\\) is always decreasing while \\(y=x\\) is increasing, so they can cross only once. The figure shows the curve from \\((0,1)\\) to \\((1,\\frac13)\\) crossing \\(y=x\\) once.",
      "<b>Lesson:</b> the conditions are <b>sufficient, not necessary</b>. If they fail, the theorem says nothing; a unique fixed point may still exist.",
      "<b>Its value</b> cannot be found by algebra from \\(p=3^{-p}\\); it is approximated by iteration. From 0.5: 0.57735, 0.53032, 0.55844, 0.54145, … → <b>0.5478</b> ‡."
     ]
    },
    {
     "h": "The method: fixed point iteration",
     "pts": [
      "Rearrange \\(f(x)=0\\) as \\(x=g(x)\\), choose an initial guess \\(x_0\\), and repeat:\\[x_{n+1}=g(x_n),\\qquad n=0,1,2,\\ldots\\]",
      "\\(n\\) is the number of iterative steps and \\(x_0\\) is the initial guess. <b>Other names:</b> successive substitution method, functional iteration.",
      "The book's letters: \\(p_n=g(p_{n-1})\\) for \\(n\\ge1\\), starting with \\(p_0\\). It is the same thing.",
      "<b>Why the limit is the answer:</b> if the sequence converges to \\(p\\) and \\(g\\) is continuous, then\\[p=\\lim_{n\\to\\infty}p_n=\\lim_{n\\to\\infty}g(p_{n-1})\\]\\[=g\\left(\\lim_{n\\to\\infty}p_{n-1}\\right)=g(p)\\]",
      "<b>The figure:</b> from \\(p_0\\) go up to the curve (that is \\(p_1\\)), go across to the line \\(y=x\\), then again to the curve. (a) \\(g\\) decreasing: the points jump from side to side, a \"cobweb\". (b) \\(g\\) increasing: they climb like stairs from one side."
     ],
     "fig": [
      "nu-6-walk"
     ],
     "figAt": {
      "nu-6-walk": 4
     },
     "figH": {
      "nu-6-walk": "How the steps are drawn: to the curve, then across to the line"
     }
    },
    {
     "h": "The algorithm",
     "pts": [
      "<b>Input:</b> initial approximation \\(p_0\\); tolerance TOL; maximum number of iterations \\(N_0\\). <b>Output:</b> approximate solution \\(p\\) or a message of failure.",
      "<b>The stopping test</b> is \\(|p-p_0|\\lt TOL\\): the new value and the old one are close enough.",
      "<b>Step 6 is easy to forget:</b> the new \\(p\\) becomes the old \\(p_0\\) before the next round.",
      "<b>\\(N_0\\) protects us:</b> if \\(g\\) is a bad choice the values may never settle, and without a limit the loop would not end."
     ],
     "code": "INPUT  p0, TOL, N0\nStep 1  i = 1\nStep 2  while i <= N0 do Steps 3-6\nStep 3    p = g(p0)        (compute pi)\nStep 4    if |p - p0| < TOL\n             OUTPUT p      (successful)\n             STOP\nStep 5    i = i + 1\nStep 6    p0 = p           (update p0)\nStep 7  OUTPUT \"The method failed\n        after N0 iterations\", N0\n        STOP",
     "fig": [
      "nu-6-algo"
     ],
     "figAt": {
      "nu-6-algo": 3
     },
     "figH": {
      "nu-6-algo": "The algorithm line by line: one success, one failure"
     }
    },
    {
     "h": "One equation, five forms: x³ + 4x² - 10 = 0",
     "pts": [
      "The equation has a <b>unique root in \\([1,2]\\)</b>, \\(p\\approx1.365230013\\). The slide writes it as \\(x=g(x)\\) in five ways:",
      "(a) \\(g_1(x)=x-x^3-4x^2+10\\)",
      "(b) \\(g_2(x)=\\left(\\frac{10}{x}-4x\\right)^{1/2}\\)",
      "(c) \\(g_3(x)=\\frac12(10-x^3)^{1/2}\\), from \\(4x^2=10-x^3\\):\\[x^2=\\tfrac14(10-x^3)\\ \\Rightarrow\\ x=\\pm\\tfrac12(10-x^3)^{1/2}\\]The plus sign is chosen to get the positive root.",
      "(d) \\(g_4(x)=\\left(\\frac{10}{4+x}\\right)^{1/2}\\), from \\(x^2(x+4)=10\\).",
      "(e) \\(g_5(x)=x-\\frac{x^3+4x^2-10}{3x^2+8x}\\), which is \\(x-\\frac{f(x)}{f'(x)}\\): <b>Newton's formula</b>.",
      "The slide says you do not have to derive them all, but you should <b>verify</b> that the fixed point of each one is a solution of \\(x^3+4x^2-10=0\\)."
     ]
    },
    {
     "h": "The five forms from p0 = 1.5",
     "pts": [
      "<b>(a) diverges:</b> \\(-0.875\\), 6.732, \\(-469.7\\), then about \\(1.03\\times10^8\\). The numbers explode.",
      "<b>(b) stops:</b> 0.8165, 2.9969, and then the square root of \\(-8.65\\), which is not a real number.",
      "<b>(c) converges slowly</b> (30 steps for 9 decimals), <b>(d) quickly</b> (about 11 to 15 steps), <b>(e) very quickly</b> (4 steps).",
      "For the same accuracy the <b>bisection method needs 27 iterations</b> (course book).",
      "‡ The values in the table are recomputed; in a few cells the slide's ninth decimal differs by 1."
     ],
     "table": [
      [
       "n",
       "(a)",
       "(b)",
       "(c)",
       "(d)",
       "(e)"
      ],
      [
       "0",
       "1.5",
       "1.5",
       "1.5",
       "1.5",
       "1.5"
      ],
      [
       "1",
       "-0.875",
       "0.8165",
       "1.286953768",
       "1.348399725",
       "1.373333333"
      ],
      [
       "2",
       "6.732",
       "2.9969",
       "1.402540804",
       "1.367376372",
       "1.365262015"
      ],
      [
       "3",
       "-469.7",
       "√(-8.65)",
       "1.345458374",
       "1.364957015",
       "1.365230014"
      ],
      [
       "4",
       "1.03 × 10⁸",
       "",
       "1.375170253",
       "1.365264748",
       "1.365230013"
      ],
      [
       "5",
       "",
       "",
       "1.360094193",
       "1.365225594",
       ""
      ],
      [
       "6",
       "",
       "",
       "1.367846968",
       "1.365230576",
       ""
      ],
      [
       "7",
       "",
       "",
       "1.363887004",
       "1.365229942",
       ""
      ],
      [
       "8",
       "",
       "",
       "1.365916733",
       "1.365230023",
       ""
      ],
      [
       "9",
       "",
       "",
       "1.364878217",
       "1.365230012",
       ""
      ],
      [
       "10",
       "",
       "",
       "1.365410061",
       "1.365230014",
       ""
      ],
      [
       "15",
       "",
       "",
       "1.365223680",
       "1.365230013",
       ""
      ],
      [
       "20",
       "",
       "",
       "1.365230236",
       "",
       ""
      ],
      [
       "25",
       "",
       "",
       "1.365230006",
       "",
       ""
      ],
      [
       "30",
       "",
       "",
       "1.365230014",
       "",
       ""
      ]
     ],
     "fig": [
      "nu-6-five"
     ],
     "figAt": {
      "nu-6-five": 2
     },
     "figH": {
      "nu-6-five": "Five forms from 1.5: the cobweb beside its table"
     }
    },
    {
     "h": "Theorem 2: the Fixed Point Theorem",
     "pts": [
      "<b>Conditions:</b> \\(g\\) is continuous on \\([a,b]\\); \\(g(x)\\in[a,b]\\) for all \\(x\\) in \\([a,b]\\); \\(g'\\) exists on \\((a,b)\\); and there is a constant \\(0\\lt k\\lt1\\) with\\[|g'(x)|\\le k\\ \\text{ for all }x\\in(a,b)\\]",
      "<b>Result:</b> for <b>any</b> number \\(p_0\\) in \\([a,b]\\), the sequence \\(p_n=g(p_{n-1})\\) <b>converges to the unique fixed point</b> \\(p\\) in \\([a,b]\\).",
      "‡ The slide prints \"that \\(g\\) exists on \\((a,b)\\)\"; it must be \\(g'\\), the derivative.",
      "<b>Proof (course book):</b> by the Mean Value Theorem each step shrinks the error by at least the factor \\(k\\):\\[|p_n-p|=|g'(\\xi_n)||p_{n-1}-p|\\le k|p_{n-1}-p|\\]\\[|p_n-p|\\le k^n|p_0-p|\\]Since \\(0\\lt k\\lt1\\), \\(k^n\\to0\\), so \\(p_n\\to p\\).",
      "<b>What it tells us in practice:</b> the <b>smaller \\(k\\)</b>, the faster the convergence. If \\(|g'|\\gt1\\) near the root, the error grows instead."
     ],
     "fig": [
      "nu-6-slope"
     ],
     "figAt": {
      "nu-6-slope": 4
     },
     "figH": {
      "nu-6-slope": "Choose the slope and watch the error"
     }
    },
    {
     "h": "Why each of the five forms works or fails",
     "pts": [
      "<b>(a)</b> \\(g_1(1)=6\\) and \\(g_1(2)=-12\\), so \\(g_1\\) does not map \\([1,2]\\) into itself. Also \\(g_1'(x)=1-3x^2-8x\\), so \\(|g_1'(x)|\\gt1\\) for all \\(x\\) in \\([1,2]\\) (it goes from 10 to 27). The theorem does not say that it <b>must</b> fail, but there is no reason to expect convergence.",
      "<b>(b)</b> \\(g_2\\) does not map \\([1,2]\\) into \\([1,2]\\), and the sequence is not defined for \\(p_0=1.5\\). No interval containing \\(p\\) has \\(|g_2'(x)|\\lt1\\), because \\(|g_2'(p)|\\approx3.4\\). ‡ The course book prints \\(\\gt1\\) here by mistake.",
      "<b>(c)</b> \\(g_3'(x)=-\\frac34x^2(10-x^3)^{-1/2}\\lt0\\), so \\(g_3\\) is strictly decreasing. \\(|g_3'(2)|\\approx2.12\\), so the condition fails on \\([1,2]\\).",
      "<b>(c) on \\([1,1.5]\\) it works:</b> \\(1\\lt1.28\\approx g_3(1.5)\\le g_3(x)\\le g_3(1)=1.5\\), and \\(|g_3'(x)|\\le|g_3'(1.5)|\\approx0.66\\). So <b>a smaller interval can save a form</b>.",
      "<b>(d)</b>\\[|g_4'(x)|=\\left|\\frac{-5}{\\sqrt{10}(4+x)^{3/2}}\\right|\\]\\[\\le\\frac{5}{\\sqrt{10}(5)^{3/2}}\\approx0.1414\\lt0.15\\]for all \\(x\\in[1,2]\\). Much smaller than 0.66, so (d) is faster than (c). ‡ The slide keeps a minus sign in the bound: it must be 5, not \\(-5\\).",
      "<b>(e)</b> converges much more rapidly than the others: at the root \\(g_5'(p)=0\\) ‡, the best possible value."
     ],
     "table": [
      [
       "Form",
       "Size of g′ at the root",
       "Behaviour"
      ],
      [
       "(a)",
       "15.51",
       "diverges"
      ],
      [
       "(b)",
       "3.43",
       "becomes undefined"
      ],
      [
       "(c)",
       "0.51",
       "converges, slow"
      ],
      [
       "(d)",
       "0.13",
       "converges, fast"
      ],
      [
       "(e)",
       "0",
       "converges, fastest"
      ]
     ]
    },
    {
     "h": "How to solve an exercise: choosing the good form",
     "pts": [
      "<b>The rule from the course book:</b> manipulate the equation into a fixed-point form that satisfies the conditions of the theorem and has a derivative <b>as small as possible near the fixed point</b>.",
      "<b>Step 1, interval:</b> make a sign table of \\(f\\) at 0, 1, 2, … and find two neighbours with opposite signs. <b>Step 2, start:</b> \\(x_0=\\frac{a+b}{2}\\).",
      "<b>Step 3, forms:</b> write two or three forms \\(x=g(x)\\). <b>Step 4, test:</b> compute \\(|g'(x_0)|\\) for each and keep one that is <b>less than 1</b>.",
      "<b>Step 5, iterate</b> with \\(x_{n+1}=g(x_n)\\) until the wanted decimals repeat. Keep all digits in the calculator (use Ans).",
      "<b>Example,</b> \\(2x^3-2x-5=0\\): \\(f(1)=-5\\), \\(f(2)=7\\), so \\(x_0=1.5\\). The table compares three forms; only the first has \\(|g'(1.5)|\\lt1\\).",
      "<b>Quick guide:</b> taking a <b>root</b> of the highest power usually works for a root larger than 1; leaving the high power on the right side (\\(x=x^3-2.5\\)) usually fails there. Always confirm with \\(|g'|\\)."
     ],
     "table": [
      [
       "Form of 2x³ - 2x - 5 = 0",
       "Size of g′(1.5)",
       "Use it?"
      ],
      [
       "\\(x=(x+2.5)^{1/3}\\)",
       "0.13",
       "yes"
      ],
      [
       "\\(x=x^3-2.5\\)",
       "6.75",
       "no"
      ],
      [
       "\\(x=\\frac{5}{2x^2-2}\\)",
       "4.8",
       "no"
      ]
     ],
     "fig": [
      "nu-6-choose"
     ],
     "figAt": {
      "nu-6-choose": 4
     },
     "figH": {
      "nu-6-choose": "Three forms of 2x³ − 2x − 5 = 0: the slope predicts the result"
     }
    },
    {
     "h": "Sheet 4, first group: solved",
     "pts": [
      "<b>1) \\(x^4-x-10=0\\)</b>: \\(f(1)=-10\\), \\(f(2)=4\\), so \\(x_0=1.5\\). Use \\(x=(x+10)^{1/4}\\), \\(|g'(1.5)|\\approx0.04\\). Root <b>1.8556</b>.",
      "<b>2) \\(x^2-x-2=0\\)</b>: use \\(x=\\sqrt{x+2}\\), \\(|g'(1.5)|\\approx0.27\\). Root <b>2</b>. Check: \\(4-2-2=0\\).",
      "<b>3) \\(x^2-2x-3=0\\)</b>: use \\(x=\\sqrt{2x+3}\\), \\(|g'(2.5)|\\approx0.35\\). Root <b>3</b>. Check: \\(9-6-3=0\\).",
      "<b>4) \\(x^2-2x+3=0\\)</b> has <b>no real root</b> ‡: the discriminant is \\((-2)^2-4\\cdot3=-8\\lt0\\), and \\(f(x)=(x-1)^2+2\\) is never zero. No form can converge. (Probably \\(-3\\) was meant, which is question 3.)",
      "<b>5) \\(x^2-x-1=0\\)</b>: use \\(x=\\sqrt{x+1}\\), \\(|g'(1.5)|\\approx0.32\\). Root <b>1.6180</b>, exactly \\(\\frac{1+\\sqrt5}{2}\\).",
      "<b>The other real roots ‡</b> need another form: 1) \\(x=-(x+10)^{1/4}\\) gives \\(-1.6975\\); 2) \\(x=\\frac{2}{x-1}\\) gives \\(-1\\); 3) \\(x=\\frac{3}{x-2}\\) gives \\(-1\\); 5) \\(x=\\frac{1}{x-1}\\) gives \\(-0.6180\\)."
     ],
     "table": [
      [
       "n",
       "1) from 1.5",
       "2) from 1.5",
       "3) from 2.5",
       "5) from 1.5"
      ],
      [
       "1",
       "1.8415",
       "1.8708",
       "2.8284",
       "1.5811"
      ],
      [
       "2",
       "1.8550",
       "1.9674",
       "2.9423",
       "1.6066"
      ],
      [
       "3",
       "1.8556",
       "1.9918",
       "2.9807",
       "1.6145"
      ],
      [
       "4",
       "1.8556",
       "1.9980",
       "2.9936",
       "1.6169"
      ],
      [
       "5",
       "",
       "1.9995",
       "2.9979",
       "1.6177"
      ],
      [
       "6",
       "",
       "1.9999",
       "2.9993",
       "1.6179"
      ],
      [
       "7",
       "",
       "2.0000",
       "2.9998",
       "1.6180"
      ],
      [
       "8",
       "",
       "2.0000",
       "2.9999",
       "1.6180"
      ],
      [
       "9",
       "",
       "",
       "3.0000",
       ""
      ],
      [
       "10",
       "",
       "",
       "3.0000",
       ""
      ]
     ],
     "fig": [
      "nu-6-sheet"
     ],
     "figAt": {
      "nu-6-sheet": 5
     },
     "figH": {
      "nu-6-sheet": "Sheet 4, first group: every equation as a cobweb and a table"
     }
    },
    {
     "h": "Sheet 4, second group: the first approximate root",
     "pts": [
      "\"Find the first approximate root\": the first step \\(x_1\\) is the first approximation. The table goes on until 4 decimals repeat, so you have both.",
      "<b>1) \\(2x^3-2x-5=0\\)</b>, \\(x_0=1.5\\):\\[x=\\left(\\frac{2x+5}{2}\\right)^{1/3}\\]\\[x_1=(1.5+2.5)^{1/3}=4^{1/3}=1.5874\\]Root <b>1.6006</b>.",
      "<b>2) \\(x^3+2x+1=0\\)</b>: \\(f(-1)=-2\\), \\(f(0)=1\\), so \\(x_0=-0.5\\). From \\(x(x^2+2)=-1\\):\\[x=\\frac{-1}{x^2+2}\\]\\[x_1=\\frac{-1}{0.25+2}=-0.4444\\]Root <b>\\(-0.4534\\)</b>, with \\(|g'(-0.5)|\\approx0.20\\).",
      "The values of 2) jump from side to side of the root, because \\(g'\\) is <b>negative</b> there. In 1) \\(g'\\) is positive and they come from one side."
     ],
     "table": [
      [
       "n",
       "1) \\(x_n\\)",
       "2) \\(x_n\\)"
      ],
      [
       "0",
       "1.5",
       "-0.5"
      ],
      [
       "1",
       "1.5874",
       "-0.4444"
      ],
      [
       "2",
       "1.5989",
       "-0.4551"
      ],
      [
       "3",
       "1.6004",
       "-0.4531"
      ],
      [
       "4",
       "1.6006",
       "-0.4535"
      ],
      [
       "5",
       "1.6006",
       "-0.4534"
      ],
      [
       "6",
       "",
       "-0.4534"
      ]
     ],
     "fig": [
      "nu-6-sheet2"
     ],
     "figAt": {
      "nu-6-sheet2": 3
     },
     "figH": {
      "nu-6-sheet2": "Sheet 4, second group: from one side or from both"
     }
    }
   ],
   "cards": [
    [
     "Fixed point: definition",
     "The number \\(p\\) is a fixed point for a given function \\(g\\) if \\(g(p)=p\\): the value does not change when the function is applied."
    ],
    [
     "Fixed point on a graph",
     "The intersection of the curve \\(y=g(x)\\) with the line \\(y=x\\)."
    ],
    [
     "Given \\(f(p)=0\\), two ways to define \\(g\\) with a fixed point at \\(p\\)",
     "\\(g(x)=x-f(x)\\) or \\(g(x)=x+3f(x)\\)."
    ],
    [
     "If \\(g\\) has a fixed point at \\(p\\), which function has a zero at \\(p\\)?",
     "\\(f(x)=x-g(x)\\)"
    ],
    [
     "Theorem 1 (i): existence",
     "\\(g\\) continuous on \\([a,b]\\) and \\(g(x)\\in[a,b]\\) for all \\(x\\in[a,b]\\): at least one fixed point in \\([a,b]\\)."
    ],
    [
     "Theorem 1 (ii): uniqueness",
     "If also \\(|g'(x)|\\le k\\lt1\\) for all \\(x\\in(a,b)\\): exactly one fixed point."
    ],
    [
     "Which theorems are used in the proof of Theorem 1?",
     "Existence: the Intermediate Value Theorem on \\(h(x)=g(x)-x\\). Uniqueness: the Mean Value Theorem and a contradiction."
    ],
    [
     "Fixed point iteration formula",
     "\\(x_{n+1}=g(x_n)\\), \\(n=0,1,2,\\ldots\\), with the initial guess \\(x_0\\)."
    ],
    [
     "Other names of the method",
     "Successive substitution method, functional iteration."
    ],
    [
     "Stopping test in the algorithm",
     "\\(|p-p_0|\\lt TOL\\), or failure after \\(N_0\\) iterations."
    ],
    [
     "Theorem 2 (Fixed Point Theorem)",
     "If \\(g\\) is continuous on \\([a,b]\\), maps \\([a,b]\\) into itself and \\(|g'(x)|\\le k\\) with \\(0\\lt k\\lt1\\), then for any \\(p_0\\) in \\([a,b]\\) the sequence \\(p_n=g(p_{n-1})\\) converges to the unique fixed point."
    ],
    [
     "Error after n steps (course book)",
     "\\(|p_n-p|\\le k^n|p_0-p|\\). A smaller \\(k\\) means faster convergence."
    ],
    [
     "\\(g(x)=3^{-x}\\) on \\([0,1]\\): what does the theorem give?",
     "Existence yes. Uniqueness no, because \\(|g'(0)|=\\ln3\\approx1.0986\\gt1\\). It is still unique, because \\(g\\) is decreasing."
    ],
    [
     "Five forms of \\(x^3+4x^2-10=0\\) from 1.5: what happens?",
     "(a) diverges, (b) becomes undefined (square root of a negative number), (c) converges slowly, (d) converges fast, (e) Newton, the fastest."
    ],
    [
     "Bounds of \\(|g'|\\) for \\(g_3\\) on \\([1,1.5]\\) and \\(g_4\\) on \\([1,2]\\)",
     "About 0.66 and less than 0.15, so the second one converges faster."
    ],
    [
     "How to choose the form x = g(x)",
     "Test \\(|g'(x_0)|\\) for each form; use one with a value less than 1, the smallest if possible."
    ],
    [
     "Sign of \\(g'\\) and the way the values approach",
     "\\(-1\\lt g'\\lt0\\): they jump from side to side (cobweb). \\(0\\lt g'\\lt1\\): they come from one side (stairs)."
    ]
   ],
   "qa": [
    [
     "Sheet 4: find the root of \\(x^4-x-10=0\\) by the fixed point iteration method.",
     "Sign table: \\(f(1)=-10\\), \\(f(2)=4\\), so the root is in \\([1,2]\\) and \\(x_0=1.5\\). Take \\(x=(x+10)^{1/4}\\): \\(g'(x)=\\frac14(x+10)^{-3/4}\\), \\(|g'(1.5)|\\approx0.04\\lt1\\). (The form \\(x=x^4-10\\) has \\(|g'(1.5)|=13.5\\) and diverges.) \\[x_1=(11.5)^{1/4}=1.8415\\] \\[x_2=1.8550\\] \\[x_3=1.8556,\\quad x_4=1.8556\\] The root is 1.8556.",
     "Sheet 4, 1"
    ],
    [
     "Sheet 4: find a root of \\(x^2-x-2=0\\) and a root of \\(x^2-2x-3=0\\) by fixed point iteration.",
     "First equation: \\(x=\\sqrt{x+2}\\), \\(x_0=1.5\\), \\(|g'(1.5)|\\approx0.27\\): 1.8708, 1.9674, 1.9918, 1.9980, 1.9995, 1.9999, 2.0000. The root is 2. Second equation: \\(x=\\sqrt{2x+3}\\), \\(x_0=2.5\\), \\(|g'(2.5)|\\approx0.35\\): 2.8284, 2.9423, 2.9807, 2.9936, 2.9979, 2.9993, 2.9998, 2.9999, 3.0000. The root is 3. Both check: \\(4-2-2=0\\) and \\(9-6-3=0\\).",
     "Sheet 4, 2 and 3"
    ],
    [
     "Sheet 4: find the root of \\(x^2-2x+3=0\\) by fixed point iteration.",
     "There is no real root ‡. The discriminant is \\(b^2-4ac=4-12=-8\\lt0\\), and \\(f(x)=(x-1)^2+2\\ge2\\), so \\(f\\) is never zero. No fixed-point form can converge to a real number. For example \\(x=\\frac{x^2+3}{2}\\) from 1 gives 2, 3.5, 7.625, 30.57, … and diverges.",
     "Sheet 4, 4"
    ],
    [
     "Sheet 4: find the root of \\(x^2-x-1=0\\) by fixed point iteration, to 4 decimal places.",
     "\\(f(1)=-1\\), \\(f(2)=1\\), so \\(x_0=1.5\\). Take \\(x=\\sqrt{x+1}\\), \\(|g'(1.5)|\\approx0.32\\lt1\\). \\[1.5811,\\ 1.6066,\\ 1.6145,\\ 1.6169\\] \\[1.6177,\\ 1.6179,\\ 1.6180,\\ 1.6180\\] The root is 1.6180. (Exact: \\(\\frac{1+\\sqrt5}2=1.618034\\).)",
     "Sheet 4, 5"
    ],
    [
     "Sheet 4, second group: find the first approximate root of \\(2x^3-2x-5=0\\) and of \\(x^3+2x+1=0\\).",
     "1) \\(f(1)=-5\\), \\(f(2)=7\\), \\(x_0=1.5\\). Take \\(x=\\left(\\frac{2x+5}2\\right)^{1/3}\\), \\(|g'(1.5)|\\approx0.13\\). \\[x_1=4^{1/3}=1.5874\\] Then 1.5989, 1.6004, 1.6006, 1.6006: the root is 1.6006. 2) \\(f(-1)=-2\\), \\(f(0)=1\\), \\(x_0=-0.5\\). Take \\(x=\\frac{-1}{x^2+2}\\), \\(|g'(-0.5)|\\approx0.20\\). \\[x_1=\\frac{-1}{2.25}=-0.4444\\] Then \\(-0.4551\\), \\(-0.4531\\), \\(-0.4535\\), \\(-0.4534\\), \\(-0.4534\\): the root is \\(-0.4534\\).",
     "Sheet 4, second group"
    ],
    [
     "Show that the theorem does not ensure a unique fixed point of \\(g(x)=3^{-x}\\) on \\([0,1]\\), even though a unique fixed point does exist.",
     "\\(g'(x)=-3^{-x}\\ln3\\lt0\\), so \\(g\\) is strictly decreasing and \\(g(1)=\\frac13\\le g(x)\\le1=g(0)\\). So \\(g\\) maps \\([0,1]\\) into itself and at least one fixed point exists. But \\(g'(0)=-\\ln3=-1.098612289\\), so \\(|g'(x)|\\) is not less than 1 on \\((0,1)\\) and the theorem cannot prove uniqueness. The fixed point is unique all the same, because a decreasing curve can cross the increasing line \\(y=x\\) only once.",
     "Lecture example 4"
    ],
    [
     "State and prove the existence and uniqueness theorem for fixed points.",
     "(i) If \\(g\\) is continuous on \\([a,b]\\) and \\(g(x)\\in[a,b]\\) for all \\(x\\in[a,b]\\), then \\(g\\) has at least one fixed point. Proof: if an endpoint is a fixed point we are done. Otherwise \\(g(a)\\gt a\\) and \\(g(b)\\lt b\\), so \\(h(x)=g(x)-x\\) has \\(h(a)\\gt0\\), \\(h(b)\\lt0\\). By the Intermediate Value Theorem \\(h(p)=0\\) for some \\(p\\), so \\(g(p)=p\\). (ii) If also \\(|g'(x)|\\le k\\lt1\\) on \\((a,b)\\), the fixed point is unique. Proof: let \\(p\\ne q\\) be two fixed points. By the Mean Value Theorem \\[|p-q|=|g(p)-g(q)|=|g'(\\xi)||p-q|\\] \\[\\le k|p-q|\\lt|p-q|\\] This is a contradiction, so \\(p=q\\)."
    ],
    [
     "For \\(x^3+4x^2-10=0\\) on \\([1,2]\\), compare \\(g_3(x)=\\frac12(10-x^3)^{1/2}\\) and \\(g_4(x)=\\left(\\frac{10}{4+x}\\right)^{1/2}\\) by the Fixed Point Theorem.",
     "\\(g_3'(x)=-\\frac34x^2(10-x^3)^{-1/2}\\). At 2, \\(|g_3'(2)|\\approx2.12\\), so the condition fails on \\([1,2]\\). On \\([1,1.5]\\), \\(1.28\\le g_3(x)\\le1.5\\) and \\(|g_3'(x)|\\le0.66\\), so it converges from 1.5. For \\(g_4\\): \\[|g_4'(x)|=\\frac{5}{\\sqrt{10}(4+x)^{3/2}}\\] \\[\\le\\frac{5}{\\sqrt{10}\\,5^{3/2}}\\approx0.1414\\] on all of \\([1,2]\\). Both converge to 1.365230013, but \\(g_4\\) is faster because its bound is smaller.",
     "Lecture illustration"
    ]
   ],
   "quiz": [
    {
     "q": "To find the positive root of \\(x^4-x-10=0\\) by fixed point iteration, which form converges?",
     "o": [
      [
       "\\(x=x^4-10\\)",
       "The algebra is right, but \\(g'(x)=4x^3\\) is about 25.6 at the root, so it diverges."
      ],
      [
       "\\(x=(x+10)^{1/4}\\)",
       "Correct. Near the root 1.8556, \\(|g'|\\approx0.04\\), far below 1, so it converges very fast."
      ],
      [
       "\\(x=\\frac{10}{x^3-1}\\)",
       "This form is valid algebra, but \\(|g'|\\approx3.6\\) at the root, larger than 1."
      ],
      [
       "\\(x=2x+10-x^4\\)",
       "This is \\(x-f(x)\\); its derivative \\(2-4x^3\\) is about \\(-23.6\\) at the root, so it diverges."
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "For \\(x^2-x-2=0\\) with \\(x=\\sqrt{x+2}\\) and \\(x_0=1.5\\), \\(x_1\\) is about",
     "o": [
      [
       "1.9674",
       "This is \\(x_2=\\sqrt{1.8708+2}\\); one step too many was made, and the question asks for the first."
      ],
      [
       "3.2247",
       "This is \\(\\sqrt{1.5}+2\\); the 2 belongs under the square root."
      ],
      [
       "0.2500",
       "This is \\(1.5^2-2\\), from the other form \\(x=x^2-2\\), which does not converge here: the values keep jumping between -2 and 2."
      ],
      [
       "1.8708",
       "Correct. \\(\\sqrt{1.5+2}=\\sqrt{3.5}=1.8708\\), the first step towards the root 2."
      ]
     ],
     "a": 3,
     "src": "Sheet 4"
    },
    {
     "q": "The iteration \\(x_{n+1}=\\sqrt{2x_n+3}\\) for \\(x^2-2x-3=0\\) with \\(x_0=2.5\\) converges to",
     "o": [
      [
       "3",
       "Correct. 2.8284, 2.9423, 2.9807, … tend to 3, and \\(9-6-3=0\\)."
      ],
      [
       "\\(-1\\)",
       "\\(-1\\) is the other root of the equation, but a square root is never negative, so it cannot be reached."
      ],
      [
       "2.8284",
       "This is only \\(x_1=\\sqrt8\\); the values are still increasing."
      ],
      [
       "It diverges",
       "\\(g'(3)=\\frac13\\), less than 1, so the iteration converges near 3."
      ]
     ],
     "a": 0,
     "src": "Sheet 4"
    },
    {
     "q": "Applying fixed point iteration to \\(x^2-2x+3=0\\) to find a real root:",
     "o": [
      [
       "\\(x=\\frac{x^2+3}{2}\\) converges to 1",
       "At 1 the value is \\(g(1)=2\\), not 1; from there the values grow: 3.5, 7.625, …"
      ],
      [
       "\\(x=\\sqrt{2x-3}\\) converges to 3",
       "\\(g(3)=\\sqrt3\\), not 3, so 3 is not a fixed point. The root 3 belongs to \\(x^2-2x-3=0\\)."
      ],
      [
       "no form works, because there is no real root",
       "Correct. The discriminant is \\(4-12=-8\\), and \\(f(x)=(x-1)^2+2\\) is never zero. ‡"
      ],
      [
       "it needs a larger number of iterations",
       "More steps do not help when there is nothing to converge to."
      ]
     ],
     "a": 2,
     "src": "Sheet 4"
    },
    {
     "q": "The positive root of \\(x^2-x-1=0\\), found by \\(x=\\sqrt{x+1}\\), is about",
     "o": [
      [
       "1.5811",
       "This is only the first step \\(\\sqrt{2.5}\\); \\(1.5811^2-1.5811-1\\) is about \\(-0.08\\)."
      ],
      [
       "0.6180",
       "This is the size of the negative root \\(-0.6180\\); \\(0.618^2-0.618-1\\) is not zero."
      ],
      [
       "1.4142",
       "This is \\(\\sqrt2\\), the value of \\(g(1)\\), not a value with \\(g(x)=x\\)."
      ],
      [
       "1.6180",
       "Correct. From 1.5 the values 1.5811, 1.6066, 1.6145, … settle at 1.6180."
      ]
     ],
     "a": 3,
     "src": "Sheet 4"
    },
    {
     "q": "For \\(2x^3-2x-5=0\\) with \\(x=\\left(\\frac{2x+5}{2}\\right)^{1/3}\\) and \\(x_0=1.5\\), the first approximate root \\(x_1\\) is",
     "o": [
      [
       "2.0000",
       "This is the square root of 4; the form needs the cube root."
      ],
      [
       "1.5874",
       "Correct. The bracket is \\(\\frac{2(1.5)+5}{2}=4\\), and its cube root is \\(4^{1/3}=1.5874\\)."
      ],
      [
       "1.3333",
       "This is \\(\\frac43\\): dividing by 3 is not the same as the power \\(\\frac13\\)."
      ],
      [
       "1.6006",
       "This is the final root after 4 steps, not the first approximation."
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "For \\(x^3+2x+1=0\\) with \\(x=\\frac{-1}{x^2+2}\\) and \\(x_0=-0.5\\), \\(x_1\\) is about",
     "o": [
      [
       "\\(-0.5714\\)",
       "This uses \\((-0.5)^2=-0.25\\), so the bottom became 1.75; a square is positive."
      ],
      [
       "\\(0.4444\\)",
       "The minus sign of the top was lost; the root is negative, between -1 and 0."
      ],
      [
       "\\(-0.4444\\)",
       "Correct. The bottom is \\((-0.5)^2+2=2.25\\), so the first step gives \\(\\frac{-1}{2.25}=-0.4444\\)."
      ],
      [
       "\\(-0.4551\\)",
       "This is \\(x_2\\), computed from \\(x_1\\); the question asks for the first step."
      ]
     ],
     "a": 2,
     "src": "Sheet 4"
    },
    {
     "q": "Why can the theorem not prove that \\(g(x)=3^{-x}\\) has a unique fixed point on \\([0,1]\\)?",
     "o": [
      [
       "Because \\(|g'(0)|=\\ln3\\approx1.0986\\) is greater than 1",
       "Correct. The condition \\(|g'(x)|\\le k\\lt1\\) fails near 0, so part (ii) cannot be used."
      ],
      [
       "Because \\(g\\) has values outside \\([0,1]\\)",
       "The values go from 1 down to \\(\\frac13\\), all inside \\([0,1]\\); this is why existence holds."
      ],
      [
       "Because \\(g\\) crosses \\(y=x\\) twice",
       "It crosses only once: the curve is decreasing and the line is increasing."
      ],
      [
       "Because \\(g\\) is not continuous at 0",
       "An exponential function is continuous everywhere, and \\(g(0)=1\\)."
      ]
     ],
     "a": 0,
     "src": "Lecture example 4"
    },
    {
     "q": "For \\(g_3(x)=\\frac12(10-x^3)^{1/2}\\) and \\(p_0=1.5\\), \\(p_1\\) is about",
     "o": [
      [
       "2.57391",
       "The factor \\(\\frac12\\) in front of the root was forgotten."
      ],
      [
       "1.28695",
       "Correct. \\(10-3.375=6.625\\), \\(\\sqrt{6.625}=2.57391\\), and half of it is 1.28695."
      ],
      [
       "1.34840",
       "This is \\(\\sqrt{\\frac{10}{4+1.5}}\\), the first value of the other form \\(g_4\\)."
      ],
      [
       "1.37333",
       "This is the first value of \\(g_5\\), Newton's formula, from the same start."
      ]
     ],
     "a": 1,
     "src": "Lecture illustration"
    },
    {
     "q": "With \\(p_0=1.5\\), the form \\(g_2(x)=\\left(\\frac{10}{x}-4x\\right)^{1/2}\\) fails because",
     "o": [
      [
       "the values grow to about 100 million",
       "That happens to the form \\(g_1\\), whose values are \\(-0.875\\), 6.732, \\(-469.7\\), \\(1.03\\times10^8\\)."
      ],
      [
       "the second step divides by zero",
       "The second step divides 10 by 0.8165, which is not zero."
      ],
      [
       "its fixed point is not a root of the equation",
       "Squaring \\(x=g_2(x)\\) gives \\(x^3+4x^2-10=0\\), so the fixed point is right; the iteration is the problem."
      ],
      [
       "the third step needs the square root of a negative number",
       "Correct. After 0.8165 and 2.9969, the value under the root is about \\(-8.65\\)."
      ]
     ],
     "a": 3,
     "src": "Lecture illustration"
    },
    {
     "q": "Among \\(g_3\\), \\(g_4\\) and \\(g_5\\) for \\(x^3+4x^2-10=0\\), which converges fastest from 1.5, and why?",
     "o": [
      [
       "\\(g_5\\), whose derivative at the root is 0",
       "Correct. It is Newton's formula and reaches 1.365230013 in 4 steps."
      ],
      [
       "\\(g_4\\), whose derivative is below 0.15",
       "It is faster than \\(g_3\\), but it needs more than 10 steps for 9 decimals."
      ],
      [
       "\\(g_3\\), whose derivative is below 0.66",
       "Of the three it has the largest derivative, so it is the slowest: about 30 steps."
      ],
      [
       "All three are equally fast",
       "They have the same limit but not the same speed; \\(|g'|\\) near the root decides the speed."
      ]
     ],
     "a": 0,
     "src": "Lecture illustration"
    },
    {
     "q": "Which number is a fixed point of \\(g(x)=x^2-6\\)?",
     "o": [
      [
       "\\(\\sqrt6\\)",
       "\\(g(\\sqrt6)=0\\): this is a zero of \\(g\\), not a fixed point."
      ],
      [
       "0",
       "\\(g(0)=-6\\), so 0 is changed by the function and is not a fixed point."
      ],
      [
       "3",
       "Correct. \\(g(3)=9-6=3\\): the value does not change when the function is applied."
      ],
      [
       "6",
       "\\(g(6)=36-6=30\\); the constant in the formula is not a fixed point."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the fixed point algorithm, when does the procedure stop with success?",
     "o": [
      [
       "When \\(i\\gt N_0\\)",
       "That ends the loop with the message that the method failed (Step 7)."
      ],
      [
       "When \\(|g'(p)|\\lt TOL\\)",
       "The derivative is used to choose the form; the algorithm never computes it."
      ],
      [
       "When \\(p\\lt p_0\\)",
       "A smaller value alone means nothing; only the size of the change is tested."
      ],
      [
       "When \\(|p-p_0|\\lt TOL\\)",
       "Correct. The new and the old approximation differ by less than the tolerance (Step 4)."
      ]
     ],
     "a": 3
    },
    {
     "q": "True or False: if \\(g\\) has a fixed point at \\(p\\), then \\(f(x)=x-g(x)\\) has a zero at \\(p\\).",
     "o": [
      [
       "True",
       "Correct. \\(f(p)=p-g(p)=p-p=0\\); this is how the two problems are equivalent."
      ],
      [
       "False",
       "Substitute \\(p\\): since \\(g(p)=p\\), the difference \\(p-g(p)\\) must be zero."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which conditions guarantee at least one fixed point of \\(g\\) in \\([a,b]\\)?",
     "o": [
      [
       "\\(g(a)\\) and \\(g(b)\\) have opposite signs and \\(g\\) is continuous on \\([a,b]\\)",
       "This guarantees a zero of \\(g\\) (the bisection condition), not a point with \\(g(x)=x\\)."
      ],
      [
       "\\(g\\) is continuous on \\([a,b]\\) and \\(g(x)\\in[a,b]\\) for all \\(x\\in[a,b]\\)",
       "Correct. This is part (i) of Theorem 1; the proof uses the Intermediate Value Theorem."
      ],
      [
       "\\(g\\) is strictly decreasing on all of \\([a,b]\\)",
       "A decreasing function can lie completely below \\(y=x\\) on the interval, with no crossing."
      ],
      [
       "\\(|g'(x)|\\gt1\\) for all \\(x\\in(a,b)\\)",
       "A large derivative guarantees nothing; near a fixed point it makes the iteration diverge."
      ]
     ],
     "a": 1
    }
   ]
  },
  {
   "n": 7,
   "title": "Newton Forward and Backward Interpolation",
   "notes": [
    {
     "h": "The problem: a value that is not in the table",
     "pts": [
      "The lecture starts with a real table. A census of the population of the United States is taken every 10 years, and the table above gives the population in <b>thousands</b> from 1950 to 2000. The figure plots the six points: year on the horizontal axis, population P(t) from \\(1\\times10^8\\) to \\(3\\times10^8\\) on the vertical axis. They rise almost along a line.",
      "The question: can these data give a reasonable estimate of the population in <b>1975</b>, or even in <b>2020</b>? Such predictions are made with <b>a function that fits the given data</b>. This process is called <b>interpolation</b>.",
      "With the formulas of this lecture and all six points, the estimate for 1975 is about <b>215,043</b> thousand. It sits nicely between 203,302 and 226,542 ‡ (our calculation, the slides do not finish this example).",
      "For 2020 the same polynomial gives 513,443 thousand, while the real population was about 331 million ‡. So a polynomial is trustworthy <b>between</b> the points and can be very wrong far <b>outside</b> them."
     ],
     "table": [
      [
       "Year",
       "1950",
       "1960",
       "1970",
       "1980",
       "1990",
       "2000"
      ],
      [
       "Population (thousands)",
       "151,326",
       "179,323",
       "203,302",
       "226,542",
       "249,633",
       "281,422"
      ]
     ],
     "fig": [
      "nu-7-census"
     ],
     "figAt": {
      "nu-7-census": 3
     },
     "figH": {
      "nu-7-census": "The census curve: move the year, inside and outside the table"
     }
    },
    {
     "h": "Interpolation, extrapolation, and which method to use (older slides)",
     "pts": [
      "<b>Interpolation:</b> the process of finding the curve passing through the points \\((x_0,y_0),(x_1,y_1),\\dots,(x_n,y_n)\\). The curve obtained is called the <b>interpolating curve</b>.",
      "In other words, finding \\(f(x_m)\\) for \\(x_0\\le x_m\\le x_n\\) is interpolation. If \\(x_m\\) is <b>not</b> in the range from \\(x_0\\) to \\(x_n\\), finding \\(f(x_m)\\) is called <b>extrapolation</b>.",
      "<b>The interpolating polynomial through a given set of points is unique.</b> With n + 1 points its degree is at most n. So forward, backward and Lagrange all give the same polynomial when they use the same points; only the amount of work differs.",
      "The chart of the slides splits on one question: are the x values <b>equally spaced</b>? Check it first. 0, 0.2, 0.4, 0.6 is equal (step 0.2); 0, 1, 2, 5 is not. Gauss is only named there; no lecture or paper uses it."
     ],
     "table": [
      [
       "Spacing of x",
       "Method"
      ],
      [
       "Equally spaced arguments",
       "Newton's and Gauss interpolation"
      ],
      [
       "Unequally spaced arguments",
       "Lagrange interpolation (Lecture 8)"
      ]
     ]
    },
    {
     "h": "Algebraic polynomials and the Weierstrass theorem",
     "pts": [
      "<b>Algebraic polynomials</b> are the functions of the form \\[P_n(x)=a_nx^n+a_{n-1}x^{n-1}\\] \\[+\\cdots+a_1x+a_0\\] where n is a <b>nonnegative integer</b> and \\(a_0,\\dots,a_n\\) are <b>real constants</b>.",
      "They matter because they <b>uniformly approximate continuous functions</b>. Given any function that is <b>defined and continuous on a closed and bounded interval</b>, there is a polynomial that is as close to it as desired. This is the <b>Weierstrass Approximation Theorem</b>.",
      "The figure of the theorem: between a and b, the graph of f lies in a band drawn with two dashed curves, \\(y=f(x)+\\varepsilon\\) above and \\(y=f(x)-\\varepsilon\\) below. The curve \\(y=P(x)\\) stays <b>inside the band everywhere</b>: \\(|f(x)-P(x)|\\lt\\varepsilon\\) for every x in [a, b]."
     ],
     "fig": [
      "nu-7-band"
     ],
     "figAt": {
      "nu-7-band": 2
     },
     "figH": {
      "nu-7-band": "The Weierstrass band: make it thinner and see the degree grow"
     }
    },
    {
     "h": "Forward differences and the forward difference table",
     "pts": [
      "The <b>forward difference operator</b> is denoted by \\(\\Delta\\) (delta). It means <b>next value minus this value</b>: \\[\\Delta y_0=y_1-y_0,\\quad \\Delta y_1=y_2-y_1\\] \\[\\Delta y_{n-1}=y_n-y_{n-1}\\] These are the <b>first forward differences</b> of y.",
      "The differences of the first differences are the <b>second</b> forward differences: \\[\\Delta^2y_0=\\Delta(\\Delta y_0)=\\Delta y_1-\\Delta y_0\\] \\[=(y_2-y_1)-(y_1-y_0)\\] \\[=y_2-2y_1+y_0\\]",
      "In the same way \\[\\Delta^3y_0=\\Delta^2y_1-\\Delta^2y_0\\] \\[\\Delta^3y_1=\\Delta^2y_2-\\Delta^2y_1\\] \\[\\Delta^4y_0=\\Delta^3y_1-\\Delta^3y_0\\] The slide's table prints \\(\\Delta^2y_1-\\Delta^2y_2\\) for \\(\\Delta^3y_0\\) and \\(\\Delta^2y_3-\\Delta^2y_2\\) for \\(\\Delta^3y_1\\); both are misprints ‡. The rule is always <b>lower entry minus upper entry</b>.",
      "<b>Note of the slides:</b> if h is the common difference in the values of x, then \\(\\Delta f(x)=f(x+h)-f(x)\\).",
      "<b>Reading the table:</b> each column has one entry less than the column before it, so n + 1 points give differences up to order n. The table can be written with staggered rows (entries between two lines) or with every difference on the line of its first value, as above. The numbers are the same."
     ],
     "table": [
      [
       "x",
       "y",
       "\\(\\Delta y\\)",
       "\\(\\Delta^2y\\)",
       "\\(\\Delta^3y\\)"
      ],
      [
       "\\(x_0\\)",
       "\\(y_0\\)",
       "\\(\\Delta y_0\\)",
       "\\(\\Delta^2y_0\\)",
       "\\(\\Delta^3y_0\\)"
      ],
      [
       "\\(x_1\\)",
       "\\(y_1\\)",
       "\\(\\Delta y_1\\)",
       "\\(\\Delta^2y_1\\)",
       ""
      ],
      [
       "\\(x_2\\)",
       "\\(y_2\\)",
       "\\(\\Delta y_2\\)",
       "",
       ""
      ],
      [
       "\\(x_3\\)",
       "\\(y_3\\)",
       "",
       "",
       ""
      ]
     ],
     "fig": [
      "nu-7-fill"
     ],
     "figAt": {
      "nu-7-fill": 4
     },
     "figH": {
      "nu-7-fill": "Change a y and watch every column of differences"
     }
    },
    {
     "h": "Backward differences (older slides)",
     "pts": [
      "The <b>backward difference operator</b> is denoted by \\(\\nabla\\) (nabla). It means <b>this value minus the one before it</b>: \\[\\nabla y_1=y_1-y_0,\\quad \\nabla y_2=y_2-y_1\\] \\[\\nabla y_n=y_n-y_{n-1}\\] These are the <b>first backward differences</b> (the slide calls them \"First Forward differences\" here, a misprint ‡).",
      "Second backward differences: \\[\\nabla^2y_2=\\nabla y_2-\\nabla y_1\\] \\[=y_2-2y_1+y_0=\\Delta^2y_0\\] The slide starts this line with \\(\\nabla(\\nabla y_1)\\); it must be \\(\\nabla(\\nabla y_2)\\) ‡. In the same way \\(\\nabla^3y_3=\\nabla^2y_3-\\nabla^2y_2\\) and \\(\\nabla^4y_4=\\nabla^3y_4-\\nabla^3y_3\\).",
      "<b>Note of the slides:</b> \\(\\nabla f(x+h)=f(x+h)-f(x)\\). So \\(\\nabla y_1\\) and \\(\\Delta y_0\\) are <b>the same number</b> with two names. One table is enough for both formulas.",
      "<b>Where to read:</b> the forward formula uses the <b>top entry</b> of each column \\((y_0,\\Delta y_0,\\Delta^2y_0,\\dots)\\). The backward formula uses the <b>last entry</b> of each column \\((y_n,\\nabla y_n,\\nabla^2y_n,\\dots)\\).",
      "The papers offer \\(\\delta\\) as a wrong option. In the course book \\(\\delta\\) is the <b>central</b> difference operator, \\(\\delta y_{1/2}=y_1-y_0\\)."
     ],
     "table": [
      [
       "x",
       "y",
       "\\(\\nabla y\\)",
       "\\(\\nabla^2y\\)",
       "\\(\\nabla^3y\\)"
      ],
      [
       "\\(x_0\\)",
       "\\(y_0\\)",
       "",
       "",
       ""
      ],
      [
       "\\(x_1\\)",
       "\\(y_1\\)",
       "\\(\\nabla y_1\\)",
       "",
       ""
      ],
      [
       "\\(x_2\\)",
       "\\(y_2\\)",
       "\\(\\nabla y_2\\)",
       "\\(\\nabla^2y_2\\)",
       ""
      ],
      [
       "\\(x_3\\)",
       "\\(y_3\\)",
       "\\(\\nabla y_3\\)",
       "\\(\\nabla^2y_3\\)",
       "\\(\\nabla^3y_3\\)"
      ]
     ],
     "fig": [
      "nu-7-names"
     ],
     "figAt": {
      "nu-7-names": 3
     },
     "figH": {
      "nu-7-names": "One table, two names: tap a difference"
     }
    },
    {
     "h": "Newton's forward interpolation formula",
     "pts": [
      "<b>Statement:</b> if \\(x_0,x_1,\\dots,x_n\\) are spaced at a <b>fixed h</b> and \\(y_0,y_1,\\dots,y_n\\) are their values, then \\[f(x)=y_0+p\\,\\Delta y_0+\\frac{p(p-1)}{2!}\\Delta^2y_0\\] \\[+\\frac{p(p-1)(p-2)}{3!}\\Delta^3y_0+\\cdots\\] \\[+\\frac{p(p-1)\\cdots(p-(n-1))}{n!}\\Delta^ny_0\\]",
      "where \\[p=\\frac{x-x_0}{h},\\qquad h=x_1-x_0\\] h is any x value minus the one just before it. p counts how many steps x is from the start of the table.",
      "<b>Use it when x is near the beginning of the table.</b> The course book adds: also for extrapolating a little <b>before</b> \\(x_0\\); then p is negative.",
      "\\(x_0\\) does not have to be the first row. The course book finds the horizon distance at 218 ft from the Sheet 6 table by starting at \\(x_0=200\\): p = 0.36 and \\(15.04+0.6372+0.0184+0.0019+0.0004=15.70\\). In the papers start from the first row, so that every difference is used.",
      "<b>Check of the formula:</b> at \\(x=x_1\\), p = 1 and every term after the second has the factor \\(p-1=0\\), so \\(f(x_1)=y_0+\\Delta y_0=y_1\\). The polynomial really passes through the points.",
      "From the course book, where the formula comes from: the shift operator E moves one step, \\(Ef(x)=f(x+h)\\), and \\(E=1+\\Delta\\). So \\(f(x_0+ph)=E^py_0=(1+\\Delta)^py_0\\), and the binomial expansion of \\((1+\\Delta)^p\\) is exactly the formula."
     ]
    },
    {
     "h": "Newton's backward interpolation formula (older slides)",
     "pts": [
      "<b>Statement:</b> for the same equally spaced table \\[f(x)=y_n+p\\,\\nabla y_n+\\frac{p(p+1)}{2!}\\nabla^2y_n\\] \\[+\\frac{p(p+1)(p+2)}{3!}\\nabla^3y_n+\\cdots\\] \\[+\\frac{p(p+1)\\cdots(p+(n-1))}{n!}\\nabla^ny_n\\]",
      "where \\[p=\\frac{x-x_n}{h}\\] Inside the table p is <b>negative</b>, because x is before \\(x_n\\). The new decks use this formula in Example 1 without writing it; the statement is on the older slides, and three papers ask for it word for word.",
      "<b>Use it when x is near the end of the table.</b> The course book adds: also a little <b>after</b> \\(x_n\\); then p is positive (as for f(1.1) in the solved exercise).",
      "<b>Compare the two in the table above.</b> If you use <b>all</b> the differences, both give the same number, because the polynomial is unique. The choice matters when you stop early: start from the end that is closer to x."
     ],
     "table": [
      [
       "",
       "Forward",
       "Backward"
      ],
      [
       "Use when x is",
       "near the beginning",
       "near the end"
      ],
      [
       "Starts from",
       "\\(y_0\\)",
       "\\(y_n\\)"
      ],
      [
       "p",
       "\\(\\frac{x-x_0}{h}\\)",
       "\\(\\frac{x-x_n}{h}\\)"
      ],
      [
       "Differences",
       "\\(\\Delta\\): top of each column",
       "\\(\\nabla\\): last of each column"
      ],
      [
       "Brackets",
       "\\(p(p-1)(p-2)\\cdots\\)",
       "\\(p(p+1)(p+2)\\cdots\\)"
      ]
     ],
     "fig": [
      "nu-7-both"
     ],
     "figAt": {
      "nu-7-both": 3
     },
     "figH": {
      "nu-7-both": "Forward against backward: stop early, or use all the differences"
     }
    },
    {
     "h": "Example 1: find f(1.1) and f(3.5)",
     "pts": [
      "<b>Build the table.</b> \\(2-5=-3\\), \\(6-2=4\\), \\(3-6=-3\\). Then \\(4-(-3)=7\\) and \\(-3-4=-7\\). Then \\(-7-7=-14\\). Here h = 1. Both values were asked in the finals of 2020/2021 (both), 2021/2022 (3.5) and 2022/2023 (1.1).",
      "<b>x = 1.1 is near the beginning:</b> forward, \\(x_0=1\\). \\[p=\\frac{1.1-1}{1}=0.1\\] \\[f(1.1)=5+0.1(-3)+\\frac{0.1(-0.9)}{2!}(7)\\] \\[+\\frac{0.1(-0.9)(-1.9)}{3!}(-14)\\] \\[=5-0.3-0.315-0.399=\\mathbf{3.986}\\]",
      "The lecture slide prints the last term as \\(\\frac{0.1(0.1-1)(-14)}{3!}\\): the factor \\((0.1-2)\\) is missing in print ‡. The solved exercises file prints it, and the answer 3.986 is right only with it.",
      "<b>x = 3.5 is near the end:</b> backward, \\(x_n=4\\), last entry of each column: 3, −3, −7, −14. \\[p=\\frac{3.5-4}{1}=-0.5\\] \\[f(3.5)=3+(-0.5)(-3)\\] \\[+\\frac{(-0.5)(0.5)}{2!}(-7)\\] \\[+\\frac{(-0.5)(0.5)(1.5)}{3!}(-14)\\] \\[=3+1.5+0.875+0.875=\\mathbf{6.25}\\]"
     ],
     "table": [
      [
       "x",
       "y",
       "\\(\\Delta y\\)",
       "\\(\\Delta^2y\\)",
       "\\(\\Delta^3y\\)"
      ],
      [
       "1",
       "5",
       "−3",
       "7",
       "−14"
      ],
      [
       "2",
       "2",
       "4",
       "−7",
       ""
      ],
      [
       "3",
       "6",
       "−3",
       "",
       ""
      ],
      [
       "4",
       "3",
       "",
       "",
       ""
      ]
     ],
     "fig": [
      "nu-7-newton"
     ],
     "figAt": {
      "nu-7-newton": 3
     },
     "figH": {
      "nu-7-newton": "The whole solution, step by step: slides and finals"
     }
    },
    {
     "h": "Example 2: constant third differences (older slides)",
     "pts": [
      "The polynomial \\(p_3(x)=x^3-6x^2+11x-3\\) at x = 2, 4, 6, 8, 10 gives y = 3, 9, 63, 213, 507. Its <b>third differences are constant (48)</b> and the higher ones are zero.",
      "So \\(p_3(12)\\) can be found by <b>working from right to left</b>, without any formula (the bold numbers, steps A to D of the slides): A) write one more 48. B) \\(144+48=192\\). C) \\(294+192=486\\). D) \\(507+486=\\mathbf{993}\\).",
      "Check: \\(12^3-6(144)+11(12)-3=993\\). The backward formula with p = 1 does the same sum: \\(507+294+144+48=993\\).",
      "<b>The general rule (course book):</b> for a polynomial of degree n, the nth differences are <b>constant</b> and all higher ones are <b>zero</b>. The constant is \\[\\Delta^nf=a_0\\,n!\\,h^n\\] where \\(a_0\\) is the coefficient of \\(x^n\\). Here \\(1\\cdot3!\\cdot2^3=48\\).",
      "The reverse is used too: if the nth differences of an equally spaced table are constant, the table fits a polynomial of degree n. This tells you <b>where to stop</b> the formula."
     ],
     "table": [
      [
       "x",
       "y",
       "\\(\\Delta y\\)",
       "\\(\\Delta^2y\\)",
       "\\(\\Delta^3y\\)"
      ],
      [
       "2",
       "3",
       "6",
       "48",
       "48"
      ],
      [
       "4",
       "9",
       "54",
       "96",
       "48"
      ],
      [
       "6",
       "63",
       "150",
       "144",
       "<b>48</b>"
      ],
      [
       "8",
       "213",
       "294",
       "<b>192</b>",
       ""
      ],
      [
       "10",
       "507",
       "<b>486</b>",
       "",
       ""
      ],
      [
       "12",
       "<b>993</b>",
       "",
       "",
       ""
      ]
     ],
     "fig": [
      "nu-7-next"
     ],
     "figAt": {
      "nu-7-next": 1
     },
     "figH": {
      "nu-7-next": "The next value, from right to left"
     }
    },
    {
     "h": "Example 3: f(0.0045) with a small step",
     "pts": [
      "\"Obtain Newton's forward interpolating polynomial \\(p_5(x)\\) and interpolate at x = 0.0045.\" Six points give degree 5. Here \\(x_0=0\\), h = 0.001, so \\[p=\\frac{0.0045-0}{0.001}=4.5\\]",
      "\\[p_5=1.121+4.5(0.002)\\] \\[+\\frac{4.5(3.5)}{2}(0.0005)\\] \\[+\\frac{4.5(3.5)(2.5)}{6}(-0.0015)\\] \\[+\\frac{4.5(3.5)(2.5)(1.5)}{24}(0.002)\\] \\[+\\frac{4.5(3.5)(2.5)(1.5)(0.5)}{120}(-0.0025)\\]",
      "\\[=1.121+0.009+0.0039375\\] \\[-0.00984375+0.004921875\\] \\[-0.000615234=\\mathbf{1.12840039}\\] The slide prints 1.12840045; the exact sum of its own terms is 1.128400390625 ‡.",
      "The point is near the <b>end</b>, so backward is the natural choice: \\(p=\\frac{0.0045-0.005}{0.001}=-0.5\\) gives the same 1.12840039. All the differences are used, so the two must agree. The question asks for the forward polynomial, so the slide uses forward."
     ],
     "table": [
      [
       "x",
       "y",
       "\\(\\Delta y\\)",
       "\\(\\Delta^2y\\)",
       "\\(\\Delta^3y\\)",
       "\\(\\Delta^4y\\)",
       "\\(\\Delta^5y\\)"
      ],
      [
       "0",
       "1.121",
       "0.002",
       "0.0005",
       "−0.0015",
       "0.002",
       "−0.0025"
      ],
      [
       "0.001",
       "1.123",
       "0.0025",
       "−0.0010",
       "0.0005",
       "−0.0005",
       ""
      ],
      [
       "0.002",
       "1.1255",
       "0.0015",
       "−0.0005",
       "0",
       "",
       ""
      ],
      [
       "0.003",
       "1.127",
       "0.001",
       "−0.0005",
       "",
       "",
       ""
      ],
      [
       "0.004",
       "1.128",
       "0.0005",
       "",
       "",
       "",
       ""
      ],
      [
       "0.005",
       "1.1285",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "h": "Example 4: tan 0.71 and its error",
     "pts": [
      "x is in <b>radians</b>. The slide prints the second x as 0.072; it is 0.72 ‡. Since 0.71 is towards the initial values, use forward: \\[p=\\frac{0.71-0.70}{0.02}=0.5\\]",
      "The older slides note that \\(\\Delta^3y\\) is <b>almost constant</b> (0.00010, 0.00011), so a polynomial of <b>degree 3</b> is enough. The slide then also adds the tiny fourth term.",
      "\\[\\tan0.71\\approx0.84229+0.5(0.03478)\\] \\[+\\frac{0.5(-0.5)}{2}(0.00124)\\] \\[+\\frac{0.5(-0.5)(-1.5)}{6}(0.0001)\\] \\[+\\frac{0.5(-0.5)(-1.5)(-2.5)}{24}(0.00001)\\] \\[=0.84229+0.01739-0.000155\\] \\[+0.00000625-0.00000039\\] \\[=\\mathbf{0.859531}\\]",
      "The slide writes 0.859535, but its own numbers add up to 0.859531 ‡.",
      "<b>Error:</b> \\(|y_E-y_A|\\), exact minus approximate. The true value is 0.8595287, so the error is about \\(2.2\\times10^{-6}\\). The slide says it is below \\(10^{-6}\\); the correct statement is below \\(10^{-5}\\) ‡ (the table itself has only five decimals).",
      "<b>tan 0.8 (left to the reader):</b> backward with \\(x_n=0.78\\), so \\(p=\\frac{0.80-0.78}{0.02}=1\\): \\[0.98926+0.03881+0.00145\\] \\[+0.00011+0.00001=\\mathbf{1.02964}\\] The true value is 1.02964 too. This is extrapolation by one step."
     ],
     "table": [
      [
       "x",
       "tan x",
       "\\(\\Delta y\\)",
       "\\(\\Delta^2y\\)",
       "\\(\\Delta^3y\\)",
       "\\(\\Delta^4y\\)"
      ],
      [
       "0.70",
       "0.84229",
       "0.03478",
       "0.00124",
       "0.00010",
       "0.00001"
      ],
      [
       "0.72",
       "0.87707",
       "0.03602",
       "0.00134",
       "0.00011",
       ""
      ],
      [
       "0.74",
       "0.91309",
       "0.03736",
       "0.00145",
       "",
       ""
      ],
      [
       "0.76",
       "0.95045",
       "0.03881",
       "",
       "",
       ""
      ],
      [
       "0.78",
       "0.98926",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "h": "Solved exercise 1: f(0.3) and f(1.1)",
     "pts": [
      "h = 0.2 and the third differences are constant, so stop at \\(\\Delta^3\\). <b>x = 0.3</b>, forward: \\[p=\\frac{0.3-0}{0.2}=1.5\\] \\[1+1.5(-0.192)+\\frac{1.5(0.5)}{2}(0.048)\\] \\[+\\frac{1.5(0.5)(-0.5)}{6}(0.048)\\] \\[=1-0.288+0.018-0.003=\\mathbf{0.727}\\]",
      "<b>x = 1.1</b>, backward with \\(x_n=1\\): \\[p=\\frac{1.1-1}{0.2}=0.5\\] \\[1+0.5(0.288)+\\frac{0.5(1.5)}{2}(0.192)\\] \\[+\\frac{0.5(1.5)(2.5)}{6}(0.048)\\] \\[=1+0.144+0.072+0.015=\\mathbf{1.231}\\] The point is just after the table, so p is positive and this is extrapolation.",
      "<b>The exam version</b> (finals 2020/2021, 2021/2022 and 2022/2023 version 2) has the same table without x = 1.0 and asks for f(0.1) and f(0.7): forward with p = 0.5 gives \\(1-0.096-0.006+0.003=\\mathbf{0.901}\\); backward with \\(x_n=0.8\\), p = −0.5 gives \\(0.712-0.048-0.018-0.003=\\mathbf{0.643}\\).",
      "Check for all four answers: this table is exactly \\(y=x^3-x+1\\)."
     ],
     "table": [
      [
       "x",
       "y",
       "\\(\\Delta y\\)",
       "\\(\\Delta^2y\\)",
       "\\(\\Delta^3y\\)"
      ],
      [
       "0",
       "1",
       "−0.192",
       "0.048",
       "0.048"
      ],
      [
       "0.2",
       "0.808",
       "−0.144",
       "0.096",
       "0.048"
      ],
      [
       "0.4",
       "0.664",
       "−0.048",
       "0.144",
       "0.048"
      ],
      [
       "0.6",
       "0.616",
       "0.096",
       "0.192",
       ""
      ],
      [
       "0.8",
       "0.712",
       "0.288",
       "",
       ""
      ],
      [
       "1.0",
       "1",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "h": "Finding the polynomial itself",
     "pts": [
      "<b>Method:</b> do not put a number for x. Write p in terms of x, put it in the formula, expand and collect. If h = 1 and \\(x_0=0\\) then simply p = x.",
      "<b>Exam and Sheet 6: 0, 1, 2, 3 with 1, 2, 1, 10. Find f(4).</b> Top row of differences: 1, −2, 12. \\[f(x)=1+x+\\frac{x(x-1)}{2}(-2)\\] \\[+\\frac{x(x-1)(x-2)}{6}(12)\\] \\[=1+x-(x^2-x)\\] \\[+2(x^3-3x^2+2x)\\] \\[=\\mathbf{2x^3-7x^2+6x+1}\\] \\[f(4)=128-112+24+1=\\mathbf{41}\\]",
      "Quicker when only f(4) is asked: constant third difference 12, last entries 10, 9, 10, 12, so \\(f(4)=10+9+10+12=41\\) (backward, p = 1).",
      "<b>Solved exercise 2 (backward cubic, also in Sheet 6):</b> f(−0.75) = −0.0718125, f(−0.5) = −0.02475, f(−0.25) = 0.3349375, f(0) = 1.101. Last entries: \\(\\nabla y_n=0.7660625\\), \\(\\nabla^2y_n=0.406375\\), \\(\\nabla^3y_n=0.09375\\). \\[p=\\frac{x-0}{0.25}=4x\\] \\[f(x)=1.101+(4x)(0.7660625)\\] \\[+\\frac{4x(4x+1)}{2!}(0.406375)\\] \\[+\\frac{4x(4x+1)(4x+2)}{3!}(0.09375)\\] \\[=\\mathbf{x^3+4.001x^2+4.002x+1.101}\\]",
      "The solution file prints \\((4x)(0.5+1)\\) in the second term; it must be \\((4x)(4x+1)\\) ‡. Then \\[f\\left(-\\tfrac13\\right)=\\mathbf{0.174518519}\\] (exact value 589/3375; the slide cuts it to 0.174518518).",
      "<b>Always check the polynomial</b> at two of the given points before you use it. For \\(2x^3-7x^2+6x+1\\): f(1) = 2 and f(3) = 54 − 63 + 18 + 1 = 10, both as in the table.",
      "<b>Final 2023/2024: \"find the polynomial, then f(22)\"</b> with x = 20, 25, …, 45 and 354, 332, 291, 260, 231, 204. Top row: −22, −19, 29, −37, 45, and \\(p=\\frac{x-20}{5}\\). The polynomial may be left in p. At x = 22, p = 0.4: \\[354-8.8+2.28+1.856\\] \\[+1.5392+1.34784=\\mathbf{352.22304}\\]"
     ],
     "fig": [
      "nu-7-poly"
     ],
     "figAt": {
      "nu-7-poly": 5
     },
     "figH": {
      "nu-7-poly": "The polynomial grows, one term and one point at a time"
     }
    },
    {
     "h": "Sheet 5, solved",
     "pts": [
      "<b>Question 1.</b> Second differences are 2, 2, so stop there. f(0.9) is just before the table, so p is negative and it is extrapolation. The polynomial is \\(x^2+2x+3\\).",
      "<b>Question 2</b> lost the wanted value in print. The usual question is the number of students with marks less than 45 ‡: differences 42, 9, −25, 37 give \\(31+21-1.125-1.5625-1.4453=47.87\\). So about 17 students are between 40 and 45.",
      "<b>Question 4 in full.</b> Differences: 20, 15, 12, 8; −5, −3, −4; 2, −1; −3. For 1974: \\[46+0.3(20)+\\frac{0.3(-0.7)}{2}(-5)\\] \\[+\\frac{0.3(-0.7)(-1.7)}{6}(2)\\] \\[+\\frac{0.3(-0.7)(-1.7)(-2.7)}{24}(-3)\\] \\[=46+6+0.525+0.119+0.1205=52.76\\] For 2005: \\[101-0.6(8)+\\frac{-0.6(0.4)}{2}(-4)\\] \\[+\\frac{-0.6(0.4)(1.4)}{6}(-1)\\] \\[+\\frac{-0.6(0.4)(1.4)(2.4)}{24}(-3)\\] \\[=101-4.8+0.48+0.056+0.1008=96.84\\]",
      "<b>Question 5</b>: last entries 10, 9, 10, 12. f(2.8) = \\(10-1.8-0.8-0.576=6.824\\); f(3.5) = \\(10+4.5+3.75+3.75=22\\). <b>Question 6</b> works in <b>degrees</b>, because the table is in degrees: \\(p=\\frac{22-10}{10}=1.2\\)."
     ],
     "table": [
      [
       "Question",
       "Method and p",
       "Answer"
      ],
      [
       "1) 1, 2, 3, 4 with 6, 11, 18, 27: f(1.4)",
       "forward, p = 0.4",
       "\\(6+2-0.24=7.76\\)"
      ],
      [
       "1) the same table: f(0.9)",
       "forward, p = −0.1",
       "\\(6-0.5+0.11=5.61\\)"
      ],
      [
       "2) marks less than 40, 50, 60, 70, 80: 31, 73, 124, 159, 190 students",
       "forward, at 45: p = 0.5",
       "47.87, about 48 students ‡"
      ],
      [
       "3) 0, 1, 2, 3 with 5, 6, 3, 14: the cubic and f(0.5)",
       "forward, p = x",
       "\\(3x^3-11x^2+9x+5\\); 7.125"
      ],
      [
       "4) 1971 to 2011 with 46, 66, 81, 93, 101 million: 1974",
       "forward, p = 0.3",
       "52.76 million"
      ],
      [
       "4) the same table: 2005",
       "backward, p = −0.6",
       "96.84 million"
      ],
      [
       "5) 0, 1, 2, 3 with 1, 2, 1, 10: f(2.8)",
       "backward, p = −0.2",
       "6.824"
      ],
      [
       "5) the same table: f(3.5)",
       "backward, p = 0.5",
       "22"
      ],
      [
       "6) cosine table 10° to 80°: cos 22°",
       "forward, p = 1.2",
       "0.9272"
      ],
      [
       "6) the same table: cos 73°",
       "backward, p = −0.7",
       "0.2924"
      ]
     ],
     "fig": [
      "nu-7-sheets"
     ],
     "figAt": {
      "nu-7-sheets": 3
     },
     "figH": {
      "nu-7-sheets": "Sheets 5 and 6, solved step by step"
     }
    },
    {
     "h": "Sheet 6, solved",
     "pts": [
      "<b>Question 1.</b> y = 10.63, 13.03, 15.04, 16.81, 18.42, 19.90, 21.27. Top row: 2.4, −0.39, 0.15, −0.07, 0.02, 0.02. y(160) = \\(10.63+2.88-0.0468-0.0048-0.0010\\) and two terms that almost cancel. Last entries: 1.37, −0.11, 0.02, −0.01, 0.04, 0.02 for y(410). The course book stops after the fourth difference and gets 21.53, the same to two decimals.",
      "<b>Question 3.</b> Last entries: 1, 2, 4, 8, 16 and p = x − 5: \\[1+2p+\\frac{p(p+1)}{2}(4)\\] \\[+\\frac{p(p+1)(p+2)}{6}(8)\\] \\[+\\frac{p(p+1)(p+2)(p+3)}{24}(16)\\] In powers of p this is \\(\\frac23p^4+\\frac{16}{3}p^3+\\frac{40}{3}p^2+\\frac{32}{3}p+1\\). Now put p = x − 5 to get the polynomial in the table.",
      "<b>Question 5.</b> y = 0.003, 0.067, 0.148, 0.248, 0.370, 0.518, 0.697. Top row: 0.064, 0.017, 0.002, 0.001, 0, 0. f(0.6) = \\(0.003+0.16+0.031875+0.000625\\) \\(-0.000039=0.19546\\).",
      "<b>Question 6.</b> Differences 2, 5, 8 then 3, 3. So \\(f(12)=16+8+3=27\\): one more step to the right to left method of Example 2.",
      "<b>Question 7.</b> y = 5.474, 6.050, 6.686, 7.389, 8.166, 9.025, 9.974. The true values are \\(e^{1.85}=6.3598\\) and \\(e^{2.4}=11.0232\\). The interpolated value 6.3600 (inside) is much closer than the extrapolated 11.018 (outside)."
     ],
     "table": [
      [
       "Question",
       "Method and p",
       "Answer"
      ],
      [
       "1) horizon distance, heights 100 to 400 ft (step 50): y(160)",
       "forward, p = 1.2",
       "13.457 nautical miles"
      ],
      [
       "1) the same table: y(410)",
       "backward, p = 0.2",
       "21.535 nautical miles"
      ],
      [
       "2) 0, 1, 2, 3 with 1, 2, 1, 10: cubic and f(4)",
       "p = x",
       "\\(2x^3-7x^2+6x+1\\); 41"
      ],
      [
       "3) 1 to 5 with 1, −1, 1, −1, 1: degree 4 polynomial",
       "backward, p = x − 5",
       "\\(\\frac23x^4-8x^3+\\frac{100}{3}x^2-56x+31\\)"
      ],
      [
       "4) f(−0.75), …, f(0): cubic and f(−1/3)",
       "backward, p = 4x",
       "\\(x^3+4.001x^2+4.002x+1.101\\); 0.174518519"
      ],
      [
       "5) 0.1 to 1.3 (step 0.2): f(0.6)",
       "forward, p = 2.5",
       "0.1955"
      ],
      [
       "6) 4, 6, 8, 10 with 1, 3, 8, 16: f(12)",
       "backward, p = 1",
       "27"
      ],
      [
       "7) table of eˣ, 1.7 to 2.3: x = 1.85",
       "forward, p = 1.5",
       "6.3600"
      ],
      [
       "7) the same table: x = 2.4",
       "backward, p = 1",
       "11.018"
      ]
     ]
    },
    {
     "h": "How to answer the exam essay, and the usual mistakes",
     "pts": [
      "<b>Six steps:</b> (1) check that the spacing is equal and write h. (2) Build the difference table. (3) Decide: near the start is forward, near the end is backward. (4) Compute p. (5) Write the formula, then substitute term by term. (6) Add, and check that the answer lies between its neighbours in a smooth table.",
      "<b>Mistake 1:</b> forgetting to divide by h. For x = 0.3 in a table with step 0.2, p is 1.5, not 0.3.",
      "<b>Mistake 2:</b> using \\(p+1\\) in the forward formula or \\(p-1\\) in the backward one. Forward goes down: p, p − 1, p − 2. Backward goes up: p, p + 1, p + 2.",
      "<b>Mistake 3:</b> losing the minus sign of p in the backward formula, or subtracting upper minus lower in the table.",
      "<b>Mistake 4:</b> forgetting the factorials 2!, 3!, 4! = 2, 6, 24.",
      "<b>Mistake 5:</b> using these formulas on a table with unequal spacing, such as x = 0, 1, 2, 5. There is no h, so p has no meaning: use Lagrange (Lecture 8)."
     ]
    }
   ],
   "cards": [
    [
     "Interpolation",
     "The process of finding the curve that passes through the given points; finding f(x) for an x between \\(x_0\\) and \\(x_n\\)."
    ],
    [
     "Extrapolation",
     "Finding f(x) for an x that is not in the range from \\(x_0\\) to \\(x_n\\)."
    ],
    [
     "How many polynomials of degree at most n pass through n + 1 points?",
     "Exactly one: the interpolating polynomial is unique."
    ],
    [
     "Algebraic polynomial",
     "\\(P_n(x)=a_nx^n+\\cdots+a_1x+a_0\\), n a nonnegative integer, \\(a_0,\\dots,a_n\\) real constants."
    ],
    [
     "Weierstrass Approximation Theorem",
     "A function that is defined and continuous on a closed and bounded interval can be approximated by a polynomial as closely as desired."
    ],
    [
     "Equal spacing or unequal spacing: which method?",
     "Equal: Newton (forward or backward). Unequal: Lagrange."
    ],
    [
     "Forward difference operator",
     "\\(\\Delta\\): \\(\\Delta y_0=y_1-y_0\\), or \\(\\Delta f(x)=f(x+h)-f(x)\\)."
    ],
    [
     "Backward difference operator",
     "\\(\\nabla\\): \\(\\nabla y_n=y_n-y_{n-1}\\), or \\(\\nabla f(x+h)=f(x+h)-f(x)\\)."
    ],
    [
     "\\(\\Delta^2y_0\\) in terms of y",
     "\\(y_2-2y_1+y_0\\), the same number as \\(\\nabla^2y_2\\)."
    ],
    [
     "Newton's forward formula",
     "\\(f(x)=y_0+p\\Delta y_0+\\frac{p(p-1)}{2!}\\Delta^2y_0\\) \\(+\\frac{p(p-1)(p-2)}{3!}\\Delta^3y_0+\\cdots\\)"
    ],
    [
     "Newton's backward formula",
     "\\(f(x)=y_n+p\\nabla y_n+\\frac{p(p+1)}{2!}\\nabla^2y_n\\) \\(+\\frac{p(p+1)(p+2)}{3!}\\nabla^3y_n+\\cdots\\)"
    ],
    [
     "p in the forward formula",
     "\\(p=\\frac{x-x_0}{h}\\)"
    ],
    [
     "p in the backward formula",
     "\\(p=\\frac{x-x_n}{h}\\), negative for a point inside the table."
    ],
    [
     "h in Newton's formulas",
     "The common spacing: \\(h=x_1-x_0\\), so \\(x_1=x_0+h\\)."
    ],
    [
     "When forward, when backward?",
     "Forward when x is near the beginning of the table, backward when x is near the end."
    ],
    [
     "Which entries of the table does each formula use?",
     "Forward: the top entry of each column. Backward: the last entry of each column."
    ],
    [
     "Differences of a polynomial of degree n",
     "The nth differences are constant, \\(\\Delta^nf=a_0\\,n!\\,h^n\\), and all higher differences are zero."
    ],
    [
     "f(1.1) and f(3.5) for x = 1, 2, 3, 4 and y = 5, 2, 6, 3",
     "f(1.1) = 3.986 (forward, p = 0.1) and f(3.5) = 6.25 (backward, p = -0.5)."
    ]
   ],
   "qa": [
    [
     "Following table gives the census population of a state for the years 1971 to 2011. Estimate the population for the years 1974 and 2005 by using an appropriate interpolation technique. Years 1971, 1981, 1991, 2001, 2011; population (million) 46, 66, 81, 93, 101.",
     "h = 10. Differences: first 20, 15, 12, 8; second −5, −3, −4; third 2, −1; fourth −3. 1974 is near the beginning, so forward with \\(p=\\frac{1974-1971}{10}=0.3\\): \\[46+6+0.525+0.119+0.1205\\] \\[=52.76\\text{ million}\\] 2005 is near the end, so backward with \\(p=\\frac{2005-2011}{10}=-0.6\\) and the last entries 8, −4, −1, −3: \\[101-4.8+0.48+0.056+0.1008\\] \\[=96.84\\text{ million}\\]",
     "Sheet 5"
    ],
    [
     "Find the cubic polynomial with the given set of points: x = 0, 1, 2, 3 and f(x) = 5, 6, 3, 14. Hence or otherwise evaluate f(0.5).",
     "Differences: 1, −3, 11; −4, 14; 18. Since \\(x_0=0\\) and h = 1, p = x. \\[f(x)=5+x+\\frac{x(x-1)}{2}(-4)\\] \\[+\\frac{x(x-1)(x-2)}{6}(18)\\] \\[=5+x-2x^2+2x+3x^3-9x^2+6x\\] \\[=3x^3-11x^2+9x+5\\] \\[f(0.5)=0.375-2.75+4.5+5=7.125\\] Check: f(3) = 81 − 99 + 27 + 5 = 14.",
     "Sheet 5"
    ],
    [
     "The table gives the distance in nautical miles of the visible horizon for the given heights in feet above the earth's surface: heights 100, 150, 200, 250, 300, 350, 400; distances 10.63, 13.03, 15.04, 16.81, 18.42, 19.90, 21.27. Find y when x = 160 ft and x = 410.",
     "h = 50. Top entries: 2.4, −0.39, 0.15, −0.07, 0.02, 0.02. Last entries: 1.37, −0.11, 0.02, −0.01, 0.04, 0.02. x = 160: forward, \\(p=\\frac{60}{50}=1.2\\): \\[10.63+2.88-0.0468-0.0048\\] \\[-0.0010-0.0002+0.0001=13.457\\] x = 410: backward, \\(p=\\frac{10}{50}=0.2\\): \\[21.27+0.274-0.0132+0.0018\\] \\[-0.0007+0.0024+0.0010=21.535\\] The second one is extrapolation.",
     "Sheet 6"
    ],
    [
     "Apply Newton's backward difference formula to the data below, to obtain a polynomial of degree 4 in x: x = 1, 2, 3, 4, 5 and y = 1, -1, 1, -1, 1.",
     "Differences: −2, 2, −2, 2; 4, −4, 4; −8, 8; 16. Last entries: 2, 4, 8, 16, and p = x − 5. \\[y=1+2p+2p(p+1)\\] \\[+\\frac43p(p+1)(p+2)\\] \\[+\\frac23p(p+1)(p+2)(p+3)\\] Put p = x − 5 and expand: \\[y=\\frac23x^4-8x^3+\\frac{100}{3}x^2-56x+31\\] Check at x = 1: \\(\\frac23-8+\\frac{100}{3}-56+31=1\\).",
     "Sheet 6"
    ],
    [
     "From the following table find y when x = 1.85 and 2.4 by Newton's interpolation formula: x = 1.7, 1.8, 1.9, 2.0, 2.1, 2.2, 2.3 and y = 5.474, 6.050, 6.686, 7.389, 8.166, 9.025, 9.974.",
     "h = 0.1. Top entries: 0.576, 0.060, 0.007, 0, 0.001, −0.002. x = 1.85: forward, p = 1.5: \\[5.474+0.864+0.0225\\] \\[-0.0004+\\cdots=6.3600\\] Last entries: 0.949, 0.090, 0.008, 0, −0.001, −0.002. x = 2.4: backward, p = 1, every coefficient is 1: \\[9.974+0.949+0.090+0.008\\] \\[+0-0.001-0.002=11.018\\] True values: 6.3598 and 11.0232.",
     "Sheet 6"
    ],
    [
     "Define interpolation and extrapolation, and say how to choose between Newton's forward formula, Newton's backward formula and Lagrange.",
     "Interpolation is the process of finding the curve passing through given points, and with it f(x) for x between \\(x_0\\) and \\(x_n\\). If x is outside this range it is extrapolation. If the x values are equally spaced use Newton: forward when x is near the beginning of the table, backward when it is near the end. If they are unequally spaced use Lagrange."
    ],
    [
     "Write Newton's forward and backward interpolation formulas and define p and h.",
     "Forward: \\[f(x)=y_0+p\\Delta y_0+\\frac{p(p-1)}{2!}\\Delta^2y_0\\] \\[+\\frac{p(p-1)(p-2)}{3!}\\Delta^3y_0+\\cdots\\] with \\(p=\\frac{x-x_0}{h}\\). Backward: \\[f(x)=y_n+p\\nabla y_n+\\frac{p(p+1)}{2!}\\nabla^2y_n\\] \\[+\\frac{p(p+1)(p+2)}{3!}\\nabla^3y_n+\\cdots\\] with \\(p=\\frac{x-x_n}{h}\\). In both, \\(h=x_1-x_0\\) is the fixed spacing."
    ],
    [
     "The polynomial x³ − 6x² + 11x − 3 gives 3, 9, 63, 213, 507 at x = 2, 4, 6, 8, 10. Find its value at x = 12 without substituting.",
     "The degree is 3, so the third differences are constant: \\(1\\cdot3!\\cdot2^3=48\\). Work from right to left: new third difference 48; second 144 + 48 = 192; first 294 + 192 = 486; value 507 + 486 = 993.",
     "Lecture example"
    ]
   ],
   "quiz": [
    {
     "q": "Use Newton's forward interpolation formula to find f(1.4) for the given set of values:<br>x: 1, 2, 3, 4<br>f(x): 6, 11, 18, 27",
     "o": [
      [
       "8.24",
       "This adds 0.24 instead of subtracting it: \\(p(p-1)=0.4(-0.6)\\) is negative."
      ],
      [
       "8.00",
       "This stops after \\(6+0.4(5)\\) and drops the second difference term."
      ],
      [
       "7.76",
       "Correct. p = 0.4, and \\(6+0.4(5)+\\frac{0.4(-0.6)}{2}(2)=6+2-0.24\\). The second differences are constant, so it stops here."
      ],
      [
       "8.56",
       "This uses \\(p(p+1)=0.4(1.4)\\), the bracket of the backward formula, in the forward one."
      ]
     ],
     "a": 2,
     "src": "Sheet 5"
    },
    {
     "q": "Use Newton's forward interpolation formula to find f(0.9) for the given set of values:<br>x: 1, 2, 3, 4<br>f(x): 6, 11, 18, 27",
     "o": [
      [
       "6.41",
       "This takes p = +0.1. The point is before \\(x_0=1\\), so p must be −0.1."
      ],
      [
       "5.61",
       "Correct. p = −0.1, and \\(6-0.5+\\frac{(-0.1)(-1.1)}{2}(2)=6-0.5+0.11\\). The point is one tenth of a step before the table."
      ],
      [
       "5.50",
       "This stops after \\(6-0.5\\); the second differences are 2, not 0, so one more term is needed."
      ],
      [
       "5.39",
       "This subtracts 0.11, but \\((-0.1)(-1.1)\\) is positive, so the term is added."
      ]
     ],
     "a": 1,
     "src": "Sheet 5"
    },
    {
     "q": "Find the cubic polynomial with the given set of points:<br>x: 0, 1, 2, 3<br>f(x): 5, 6, 3, 14",
     "o": [
      [
       "\\(3x^3-11x^2+9x+5\\)",
       "Correct. Differences 1, −4, 18 give \\(5+x-2x(x-1)+3x(x-1)(x-2)\\), and f(3) = 14."
      ],
      [
       "\\(-2x^2+3x+5\\)",
       "This drops the third difference 18. It fits the first three points, but f(3) = −4, not 14."
      ],
      [
       "\\(18x^3-58x^2+41x+5\\)",
       "This forgets to divide by 2! and 3!. At x = 2 it gives −1, not 3."
      ],
      [
       "\\(3x^3+11x^2+9x+5\\)",
       "The sign of the \\(x^2\\) term is wrong: at x = 1 this gives 28 instead of 6."
      ]
     ],
     "a": 0,
     "src": "Sheet 5"
    },
    {
     "q": "The census population of a state (million) in 1971, 1981, 1991, 2001, 2011 is 46, 66, 81, 93, 101. Using Newton's formula with all the differences, the population in 1974 is about",
     "o": [
      [
       "52.00",
       "This is only \\(46+0.3(20)\\), a straight line between 1971 and 1981."
      ],
      [
       "50.95",
       "This uses the brackets p + 1, p + 2, … in the forward formula."
      ],
      [
       "93.00",
       "This uses p = 3 without dividing by h = 10, so it returns the table value of 2001."
      ],
      [
       "52.76",
       "Correct. Forward with p = 0.3: \\(46+6+0.525+0.119+0.1205\\), using the top entry of every column."
      ]
     ],
     "a": 3,
     "src": "Sheet 5"
    },
    {
     "q": "The census population of a state (million) in 1971, 1981, 1991, 2001, 2011 is 46, 66, 81, 93, 101. Using Newton's formula with all the differences, the population in 2005 is about",
     "o": [
      [
       "102.34",
       "This takes p = +0.6. The year is before \\(x_n=2011\\), so p = −0.6."
      ],
      [
       "96.84",
       "Correct. Backward with p = −0.6: \\(101-4.8+0.48+0.056+0.1008\\), using the last entry of every column."
      ],
      [
       "96.20",
       "This stops after \\(101-0.6(8)\\) and ignores the second, third and fourth differences."
      ],
      [
       "93.57",
       "This uses the brackets p − 1, p − 2, … of the forward formula with the backward entries."
      ]
     ],
     "a": 1,
     "src": "Sheet 5"
    },
    {
     "q": "For the table of cos x at 10°, 20°, …, 80° (last values 0.5000, 0.3420, 0.1737), which method and which p are suitable for cos 73°?",
     "o": [
      [
       "Backward, p = −0.7",
       "Correct. 73° is near the end: \\(p=\\frac{73-80}{10}=-0.7\\). The result is 0.2924."
      ],
      [
       "Backward, p = 0.7",
       "The method is right but the sign is lost: 73 − 80 is negative."
      ],
      [
       "Backward, p = −7",
       "73 − 80 = −7 must still be divided by the step h = 10."
      ],
      [
       "Lagrange only, because the angles are in degrees",
       "The unit does not matter; the angles are equally spaced by 10°, so Newton works."
      ]
     ],
     "a": 0,
     "src": "Sheet 5"
    },
    {
     "q": "The distance of the visible horizon (nautical miles) for heights 100, 150, 200, 250, 300, 350, 400 ft is 10.63, 13.03, 15.04, 16.81, 18.42, 19.90, 21.27. At x = 160 ft the distance is about",
     "o": [
      [
       "13.51",
       "This is only \\(10.63+1.2(2.4)\\), without the second and higher differences."
      ],
      [
       "13.17",
       "This uses p + 1, p + 2, … in the forward formula, so the second difference counts far too much."
      ],
      [
       "13.46",
       "Correct. Forward with \\(p=\\frac{160-100}{50}=1.2\\) and all six differences gives 13.457."
      ],
      [
       "11.15",
       "This takes p = 0.2 but starts from the first row. p = 0.2 belongs to a start at 150, not at 100."
      ]
     ],
     "a": 2,
     "src": "Sheet 6"
    },
    {
     "q": "Construct the difference table for the following data and evaluate f(0.6):<br>x: 0.1, 0.3, 0.5, 0.7, 0.9, 1.1, 1.3<br>f(x): 0.003, 0.067, 0.148, 0.248, 0.370, 0.518, 0.697",
     "o": [
      [
       "0.0330",
       "This takes p = 0.5 with the first row. From \\(x_0=0.1\\) the value is p = 2.5."
      ],
      [
       "0.1630",
       "This stops after \\(0.003+2.5(0.064)\\); the second difference adds 0.031875."
      ],
      [
       "0.2595",
       "This uses p + 1, p + 2, … with the forward entries, so every correction is too large."
      ],
      [
       "0.1955",
       "Correct. p = 2.5: \\(0.003+0.16+0.031875+0.000625-0.000039\\). It lies between 0.148 and 0.248."
      ]
     ],
     "a": 3,
     "src": "Sheet 6"
    },
    {
     "q": "Using Newton's backward difference formula, evaluate f(12):<br>x: 4, 6, 8, 10<br>y: 1, 3, 8, 16",
     "o": [
      [
       "24",
       "This is \\(16+8\\) only; the second difference 3 also has coefficient \\(\\frac{1(2)}{2}=1\\)."
      ],
      [
       "27",
       "Correct. \\(p=\\frac{12-10}{2}=1\\), so all coefficients are 1 and \\(16+8+3=27\\)."
      ],
      [
       "41",
       "This uses p = 2, forgetting to divide by h = 2: \\(16+16+9\\)."
      ],
      [
       "8",
       "This uses p = −1, which goes back one step to f(8)."
      ]
     ],
     "a": 1,
     "src": "Sheet 6"
    },
    {
     "q": "A table of \\(y=e^x\\) has step 0.1 and ends at x = 2.3 with y = 9.974; the last entries of the difference columns are 0.949, 0.090, 0.008, 0, −0.001, −0.002. Find y when x = 2.4 by Newton's formula.",
     "o": [
      [
       "10.923",
       "This adds only the first difference to 9.974. With p = 1 all the other columns are added too."
      ],
      [
       "9.025",
       "This uses p = −1 and gives back the table value at x = 2.2."
      ],
      [
       "11.018",
       "Correct. p = 1, every coefficient is 1: \\(9.974+0.949+0.090+0.008-0.001-0.002\\)."
      ],
      [
       "11.024",
       "This adds the last two entries as +0.001 and +0.002; both are negative."
      ]
     ],
     "a": 2,
     "src": "Sheet 6"
    },
    {
     "q": "The polynomial \\(p_3(x)=x^3-6x^2+11x-3\\) gives y = 3, 9, 63, 213, 507 at x = 2, 4, 6, 8, 10. Extending the difference table by one diagonal, \\(p_3(12)\\) is",
     "o": [
      [
       "993",
       "Correct. 48 stays constant: 144 + 48 = 192, 294 + 192 = 486, 507 + 486 = 993."
      ],
      [
       "945",
       "This repeats the second difference 144 instead of adding 48 to it: 294 + 144 = 438."
      ],
      [
       "801",
       "This repeats the first difference 294, as if the points were on a straight line."
      ],
      [
       "486",
       "This is the new <b>first difference</b>. It still has to be added to 507."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "The table of tan x with x = 0.70, 0.72, 0.74, 0.76, 0.78 has last entries 0.98926, 0.03881, 0.00145, 0.00011, 0.00001. By Newton's backward method, tan 0.8 is about",
     "o": [
      [
       "0.98926",
       "This is tan 0.78, the last value of the table, not the value one step after it."
      ],
      [
       "0.95045",
       "This is tan 0.76, what you get with p = −1 instead of p = 1."
      ],
      [
       "1.02807",
       "This adds the first difference only and forgets 0.00145, 0.00011 and 0.00001."
      ],
      [
       "1.02964",
       "Correct. p = 1, so the five numbers are simply added."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "For x = 0, 0.2, 0.4, 0.6, 0.8, 1.0 and y = 1.0, 0.808, 0.664, 0.616, 0.712, 1.0, the value of the function at x = 1.1 is",
     "o": [
      [
       "0.829",
       "This uses p = −0.5. The point is after \\(x_n=1\\), so p = +0.5."
      ],
      [
       "1.231",
       "Correct. Backward with p = 0.5: \\(1+0.144+0.072+0.015\\), the same as \\(x^3-x+1\\) at 1.1."
      ],
      [
       "1.378",
       "This forgets the factorials 2! and 3! in the third and fourth terms."
      ],
      [
       "1.144",
       "This stops after the first difference: \\(1+0.5(0.288)\\)."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "A table gives a population for 1950, 1960, …, 2000. Which estimate is an <b>extrapolation</b>?",
     "o": [
      [
       "The value for 1955",
       "1955 lies between 1950 and 1960, inside the range, so this is interpolation."
      ],
      [
       "The value for 1975",
       "1975 lies between 1970 and 1980, inside the range, so this is interpolation."
      ],
      [
       "The value for 2020",
       "Correct. 2020 is after the last value of the table, outside the range."
      ],
      [
       "The value for 1998",
       "1998 is close to the end but still before 2000, so it is interpolation."
      ]
     ],
     "a": 2
    },
    {
     "q": "The Weierstrass Approximation Theorem promises a polynomial as close as desired to f, when f is",
     "o": [
      [
       "continuous on a closed and bounded interval",
       "Correct. These are the exact conditions on the slide: defined and continuous on a closed, bounded interval."
      ],
      [
       "given at equally spaced points",
       "Equal spacing is the condition for Newton's formulas, not for this theorem."
      ],
      [
       "itself a polynomial, and only then",
       "The theorem is useful precisely because f does not have to be a polynomial."
      ],
      [
       "any function on the whole real line",
       "The theorem needs continuity and a closed bounded interval; a jump or an infinite interval is not covered."
      ]
     ],
     "a": 0
    },
    {
     "q": "\\(\\Delta^2y_0\\) is equal to",
     "o": [
      [
       "\\((y_1-y_0)^2\\)",
       "\\(\\Delta^2\\) means applying \\(\\Delta\\) twice, not squaring the first difference."
      ],
      [
       "\\(y_2-y_0\\)",
       "This is \\(\\Delta y_0+\\Delta y_1\\), the sum of two first differences, not their difference."
      ],
      [
       "\\(y_2+2y_1+y_0\\)",
       "The middle sign is wrong: \\((y_2-y_1)-(y_1-y_0)\\) contains \\(-y_1\\) twice, so it gives \\(-2y_1\\)."
      ],
      [
       "\\(y_2-2y_1+y_0\\)",
       "Correct. It is the second first-difference minus the first one: \\((y_2-y_1)-(y_1-y_0)\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "In one difference table, the number called \\(\\nabla y_1\\) is the same number as",
     "o": [
      [
       "\\(\\Delta y_1\\)",
       "\\(\\Delta y_1=y_2-y_1\\) is the next entry of the column, while \\(\\nabla y_1=y_1-y_0\\)."
      ],
      [
       "\\(\\Delta y_0\\)",
       "Correct. Both are \\(y_1-y_0\\): one names it from the upper value, the other from the lower value."
      ],
      [
       "\\(-\\Delta y_0\\)",
       "Changing the operator does not change the sign: \\(\\nabla y_1\\) is also later minus earlier."
      ],
      [
       "\\(\\nabla^2y_1\\)",
       "A second difference is a difference of differences, and \\(\\nabla^2y_1\\) would need a value before \\(y_0\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "True or False: for a point inside an equally spaced table, forward and backward give the same value if all the differences are used.",
     "o": [
      [
       "True",
       "Correct. Both are the one polynomial of degree at most n through the n + 1 points, and it is unique."
      ],
      [
       "False",
       "They differ only when you stop early. With all the differences Example 3 gives 1.12840039 both ways."
      ]
     ],
     "a": 0
    },
    {
     "q": "The value of (h) in the Newton forward formula is",
     "o": [
      [
       "\\(x_1-x_0\\)",
       "Correct. h is the equal spacing of the table: any value of x minus the one just before it, such as \\(x_1-x_0\\). (L7, Newton's forward formula)"
      ],
      [
       "\\(x_2-x_0\\)",
       "\\(x_2-x_0\\) covers two steps of the table, not one, so it equals 2h."
      ],
      [
       "\\(x_3-x_4\\)",
       "The order is reversed: later minus earlier is h, so this one equals -h."
      ],
      [
       "\\(x-x_5\\)",
       "x is the point we are asked about, not a table value, so this difference changes with the question."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26, Exam 2023/24"
    },
    {
     "q": "In Newton's forward formula \\(p=\\frac{x-x_0}{h}\\), the value of \\(x_1\\) is",
     "o": [
      [
       "\\(x_1=x_0\\)",
       "Then h would be 0 and the table would have the same x twice."
      ],
      [
       "\\(x_1=x_0+h\\)",
       "Correct. The values of x are equally spaced: \\(x_i=x_0+ih\\). For i = 1 this is \\(x_1=x_0+h\\), and there p = 1. (L7, Newton's forward formula)"
      ],
      [
       "\\(x_1=x_0-h\\)",
       "That is one step <b>before</b> the first value, outside the table; there p = -1."
      ],
      [
       "\\(x_1=x-h\\)",
       "x is the point we are asked about, so x - h changes with the question and is not a fixed table value."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The Newton forward interpolation formula is",
     "o": [
      [
       "\\(f(x)=y_0+p\\Delta y_0+\\frac{p(p-1)}{2!}\\Delta^2y_0+\\cdots\\)",
       "Correct. Start at \\(y_0\\), then p times the first forward difference, then \\(\\frac{p(p-1)}{2!}\\) times the second, and so on. (L7, Newton's forward formula)"
      ],
      [
       "\\(f(x)=2x+p\\Delta y_0+p(p+1)+\\cdots\\)",
       "It starts with 2x in place of \\(y_0\\), and the second term has no \\(\\Delta^2y_0\\) and no 2!."
      ],
      [
       "\\(f(x)=y_0+y_1+2x\\)",
       "At \\(x=x_0\\) we have p = 0 and must get \\(y_0\\); here we get \\(y_0+y_1+2x_0\\). There are no differences in it."
      ],
      [
       "\\(f(x)=y_0+2y_1+x\\)",
       "At \\(x=x_0\\) the formula must return \\(y_0\\) alone; this one adds \\(2y_1+x_0\\) and has no differences."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24, Exam 2022/23 Version 1, Exam 2021/22, Exam 2020/21"
    },
    {
     "q": "Which of the following symbols is called the backward difference operator?",
     "o": [
      [
       "\\(\\Delta\\)",
       "\\(\\Delta\\) is the forward difference operator: \\(\\Delta y_0=y_1-y_0\\)."
      ],
      [
       "\\(\\nabla\\)",
       "Correct. \\(\\nabla\\) is the backward difference operator: \\(\\nabla y_i=y_i-y_{i-1}\\). (L7, Backward differences)"
      ],
      [
       "\\(\\delta\\)",
       "\\(\\delta\\) is the letter of the absolute error in Lecture 1 (and of central differences in the course book)."
      ],
      [
       "\\(\\lambda\\)",
       "\\(\\lambda\\) is not used for any difference operator in this course."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24, Exam 2021/22"
    },
    {
     "q": "The Newton backward interpolation formula is",
     "o": [
      [
       "\\(f(x)=y_n+2x_0+4y_0+y_0\\)",
       "It has no p and no differences \\(\\nabla y_n\\); at \\(x=x_n\\) it does not even return \\(y_n\\)."
      ],
      [
       "\\(f(x)=y_n+p(x)+y_0\\)",
       "It adds \\(y_0\\), a value from the other end of the table, and contains no backward difference."
      ],
      [
       "\\(f(x)=y_0+\\Delta y_0+p(x)\\)",
       "It starts from \\(y_0\\) and uses \\(\\Delta\\), which belongs to the forward side, and p does not multiply the difference."
      ],
      [
       "\\(f(x)=y_n+p\\nabla y_n+\\frac{p(p+1)}{2!}\\nabla^2y_n+\\frac{p(p+1)(p+2)}{3!}\\nabla^3y_n+\\cdots\\)",
       "Correct. Start at the last value \\(y_n\\), use \\(\\nabla\\), and the factors grow with plus: \\(p(p+1)(p+2)\\). (L7, Newton's backward formula)"
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24, Exam 2022/23 Version 1, Exam 2021/22"
    },
    {
     "q": "For the cubic polynomial which takes the following values, f(4) is<br>x: 0, 1, 2, 3<br>F(x): 1, 2, 1, 10",
     "o": [
      [
       "14",
       "It would continue 10 with a rise of only 4, but the rises are 1, -1, 9 and the next one must be 31."
      ],
      [
       "41",
       "Correct. Differences: 1, -1, 9; then -2, 10; then 12. With p = 4: \\(1+4(1)+6(-2)+4(12)=41\\). The polynomial is \\(2x^3-7x^2+6x+1\\). (L7, Newton's forward formula; Sheet 6)"
      ],
      [
       "23",
       "23 = 10 + 13 would need \\(\\Delta y_3=13\\), but the constant third difference 12 makes it 31."
      ],
      [
       "45",
       "45 = 10 + 35 would need \\(\\Delta y_3=35\\); the table gives 9 + 22 = 31."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "Which of the following symbols is called the forward difference operator?",
     "o": [
      [
       "\\(\\Delta\\)",
       "Correct. \\(\\Delta\\) is the forward difference operator: \\(\\Delta y_i=y_{i+1}-y_i\\). (L7, Forward differences)"
      ],
      [
       "\\(\\nabla\\)",
       "\\(\\nabla\\) is the backward difference operator: \\(\\nabla y_1=y_1-y_0\\), written at the later value."
      ],
      [
       "\\(\\delta\\)",
       "\\(\\delta\\) is the letter of the absolute error in Lecture 1 (and of central differences in the course book)."
      ],
      [
       "\\(\\lambda\\)",
       "\\(\\lambda\\) is not used for any difference operator in this course."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24, Exam 2021/22, Exam 2020/21"
    },
    {
     "q": "In Newton's forward difference formula, p is defined as",
     "o": [
      [
       "\\(p=\\frac{x-x_n}{h}\\)",
       "This is p of the <b>backward</b> formula: it measures from the last value \\(x_n\\)."
      ],
      [
       "\\(p=\\frac{(x-x_n)^2}{h}\\)",
       "p counts steps of size h, so the distance is never squared in it."
      ],
      [
       "\\(p=\\frac{x-x_0}{h}\\)",
       "Correct. The forward formula starts at the first value \\(x_0\\), so p is the number of steps h from \\(x_0\\) to x. (L7, Newton's forward formula)"
      ],
      [
       "\\(p=\\frac{x-x^2}{h}\\)",
       "It has no table value in it: p must measure the distance of x from \\(x_0\\)."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24, Exam 2021/22, Exam 2020/21"
    },
    {
     "q": "In Newton's difference formula, h is defined as",
     "o": [
      [
       "\\(x_0-x_1\\)",
       "The order is reversed, so this gives -h, a negative step."
      ],
      [
       "\\(y_0-y_1\\)",
       "This subtracts y values, so it is \\(-\\Delta y_0\\), not the spacing of x."
      ],
      [
       "\\(y_2-y_1\\)",
       "This is \\(\\Delta y_1\\), a first difference of y, not the spacing of x."
      ],
      [
       "\\(x_1-x_0\\)",
       "Correct. h is the equal spacing of the table: any value of x minus the one just before it, such as \\(x_1-x_0\\). (L7, Newton's forward formula)"
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23 Version 1"
    },
    {
     "q": "Find f(1.1) if we have<br>x: 1, 2, 3, 4<br>y: 5, 2, 6, 3",
     "o": [
      [
       "\\(y_p=1.497\\)",
       "It is below every value of the table; just after x = 1 the curve is still close to 5."
      ],
      [
       "\\(y_p=3.986\\)",
       "Correct. 1.1 is near the start: p = 0.1 and the top differences are -3, 7, -14. \\(5+0.1(-3)+\\frac{0.1(-0.9)}{2}(7)+\\frac{0.1(-0.9)(-1.9)}{6}(-14)\\) \\(=5-0.3-0.315-0.399=3.986\\). (L7, Example 1)"
      ],
      [
       "\\(y_p=2.652\\)",
       "This is close to f(2) = 2, but 1.1 is close to x = 1, where the value is 5."
      ],
      [
       "\\(y_p=6.233\\)",
       "The first difference is -3, so the curve goes down from 5; it cannot rise to 6.233."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Version 1, Exam 2020/21"
    },
    {
     "q": "Find f(3.5) if we have<br>x: 1, 2, 3, 4<br>y: 5, 2, 6, 3",
     "o": [
      [
       "\\(y_p=1.543\\)",
       "Between x = 3 and x = 4 the data go from 6 to 3; the cubic there stays above 3 at 3.5, so 1.543 is too low."
      ],
      [
       "\\(y_p=6.25\\)",
       "Correct. 3.5 is near the end: p = -0.5 and the last differences are -3, -7, -14. \\(3+(-0.5)(-3)+\\frac{(-0.5)(0.5)}{2}(-7)+\\frac{(-0.5)(0.5)(1.5)}{6}(-14)\\) \\(=3+1.5+0.875+0.875=6.25\\). (L7, Example 1)"
      ],
      [
       "\\(y_p=2.566\\)",
       "It is below both neighbours 6 and 3, while the formula adds positive terms to \\(y_n=3\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22, Exam 2020/21"
    },
    {
     "q": "In Newton's backward difference formula, p is defined as",
     "o": [
      [
       "\\(p=\\frac{x-x_n}{h}\\)",
       "Correct. The backward formula starts at the last value \\(x_n\\), so p measures from \\(x_n\\) in steps of h (p is negative inside the table). (L7, Newton's backward formula)"
      ],
      [
       "\\(p=x-x_n\\)",
       "The distance is not divided by h. It would be right only when h happens to be 1."
      ],
      [
       "\\(p=\\frac{(x-x_n)^2}{h}\\)",
       "p counts steps of size h, so the distance is never squared in it."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22, Exam 2020/21"
    }
   ]
  },
  {
   "n": 8,
   "title": "Lagrange Interpolation",
   "notes": [
    {
     "h": "Why Lagrange: unequal spacing",
     "pts": [
      "The formulas of Lecture 7 need a <b>fixed step h</b>. Their disadvantage (course book) is that they are used <b>only for equal intervals</b>. For <b>unequally spaced arguments</b>, such as x = 0, 1, 2, 5, use the <b>Lagrange interpolating polynomial</b>.",
      "Finding a polynomial of degree one through the <b>distinct</b> points \\((x_0,y_0)\\) and \\((x_1,y_1)\\) is the same as approximating a function f, with \\(f(x_0)=y_0\\) and \\(f(x_1)=y_1\\), by a first-degree polynomial <b>interpolating</b> f, that is, <b>agreeing with</b> the values of f at the given points.",
      "Using this polynomial for approximation <b>within the interval given by the endpoints</b> is called <b>polynomial interpolation</b>.",
      "Lagrange also works when the spacing is equal; Newton is only quicker there. No difference table is needed: you use x and y directly."
     ]
    },
    {
     "h": "The linear Lagrange polynomial",
     "pts": [
      "Define the two functions \\[L_0(x)=\\frac{x-x_1}{x_0-x_1}\\] \\[L_1(x)=\\frac{x-x_0}{x_1-x_0}\\]",
      "The <b>linear Lagrange interpolating polynomial</b> through \\((x_0,y_0)\\) and \\((x_1,y_1)\\) is \\[P(x)=L_0(x)f(x_0)+L_1(x)f(x_1)\\] \\[=\\frac{x-x_1}{x_0-x_1}f(x_0)+\\frac{x-x_0}{x_1-x_0}f(x_1)\\] This formula is a choice question in <b>every paper that has choice questions</b>.",
      "<b>Note that</b> \\[L_0(x_0)=1,\\quad L_0(x_1)=0\\] \\[L_1(x_0)=0,\\quad L_1(x_1)=1\\] Each L is 1 at its own point and 0 at the other point.",
      "This implies \\[P(x_0)=1\\cdot f(x_0)+0\\cdot f(x_1)=y_0\\] \\[P(x_1)=0\\cdot f(x_0)+1\\cdot f(x_1)=y_1\\] So P is the <b>unique</b> polynomial of <b>degree at most one</b> that passes through the two points."
     ],
     "fig": [
      "nu-8-mix"
     ],
     "figAt": {
      "nu-8-mix": 2
     },
     "figH": {
      "nu-8-mix": "Two weights, one line: slide x and watch the shares"
     }
    },
    {
     "h": "Example 1: the points (2, 4) and (5, 1)",
     "pts": [
      "<b>Determine the linear Lagrange interpolating polynomial that passes through (2, 4) and (5, 1).</b> This exact question is in five of the six finals.",
      "\\[L_0=\\frac{x-5}{2-5}=-\\frac13(x-5)\\] \\[L_1=\\frac{x-2}{5-2}=\\frac13(x-2)\\]",
      "\\[P(x)=-\\frac13(x-5)\\cdot4+\\frac13(x-2)\\cdot1\\] \\[=-\\frac43x+\\frac{20}{3}+\\frac13x-\\frac23\\] \\[=\\mathbf{-x+6}\\]",
      "<b>Check:</b> P(2) = 4 and P(5) = 1. The figure shows the falling line \\(y=-x+6\\) through the two points. In a choice question you can test the options this way in seconds.",
      "Many papers print the points as (2.4) and (5.1); they mean (2, 4) and (5, 1)."
     ],
     "fig": [
      "nu-8-test"
     ],
     "figAt": {
      "nu-8-test": 3
     },
     "figH": {
      "nu-8-test": "Test the options of the papers on the two points"
     }
    },
    {
     "h": "The general Lagrange polynomial",
     "pts": [
      "To generalize, take a polynomial of <b>degree at most n</b> through the <b>n + 1</b> points \\((x_0,f(x_0)),(x_1,f(x_1)),\\dots,(x_n,f(x_n))\\). The figure shows \\(y=f(x)\\) and \\(y=P(x)\\): the two curves <b>meet at every node</b> and differ a little between the nodes.",
      "For each k = 0, 1, …, n construct a function \\(L_{n,k}(x)\\) with the property \\[L_{n,k}(x_i)=0\\ \\text{ when } i\\neq k\\] \\[L_{n,k}(x_k)=1\\]",
      "The function that does this is \\[L_k(x)=\\prod_{i\\neq k}\\frac{x-x_i}{x_k-x_i}\\] Numerator: \\((x-\\text{every other node})\\). Denominator: \\((x_k-\\text{every other node})\\).",
      "Then \\[P(x)=\\sum_{k=0}^{n}L_k(x)f(x_k)\\] For three points: \\[P=\\frac{(x-x_1)(x-x_2)}{(x_0-x_1)(x_0-x_2)}y_0\\] \\[+\\frac{(x-x_0)(x-x_2)}{(x_1-x_0)(x_1-x_2)}y_1\\] \\[+\\frac{(x-x_0)(x-x_1)}{(x_2-x_0)(x_2-x_1)}y_2\\]",
      "The numbers \\(x_k\\) are called <b>nodes</b>. They must all be different, otherwise a denominator is zero. n + 1 nodes give n factors in every numerator and every denominator."
     ],
     "fig": [
      "nu-8-build",
      "nu-8-weights"
     ],
     "figAt": {
      "nu-8-build": 2,
      "nu-8-weights": 3
     },
     "figH": {
      "nu-8-build": "Build a weight's fraction, factor by factor",
      "nu-8-weights": "The weights as curves, adding up to the polynomial"
     }
    },
    {
     "h": "Example 2 (a): the second polynomial for 1/x",
     "pts": [
      "<b>Use the nodes 2, 2.75 and 4 to find the second Lagrange interpolating polynomial for f(x) = 1/x.</b> First the coefficient polynomials: \\[L_0=\\frac{(x-2.75)(x-4)}{(2-2.75)(2-4)}\\] \\[=\\frac23(x-2.75)(x-4)\\]",
      "\\[L_1=\\frac{(x-2)(x-4)}{(2.75-2)(2.75-4)}\\] \\[=-\\frac{16}{15}(x-2)(x-4)\\] \\[L_2=\\frac{(x-2)(x-2.75)}{(4-2)(4-2.75)}\\] \\[=\\frac25(x-2)(x-2.75)\\]",
      "Multiply by the values \\(\\frac12,\\frac4{11},\\frac14\\) and add: \\[P(x)=\\frac13(x-2.75)(x-4)\\] \\[-\\frac{64}{165}(x-2)(x-4)\\] \\[+\\frac1{10}(x-2)(x-2.75)\\] \\[=\\mathbf{\\frac1{22}x^2-\\frac{35}{88}x+\\frac{49}{44}}\\]"
     ],
     "table": [
      [
       "Node",
       "\\(x_0=2\\)",
       "\\(x_1=2.75\\)",
       "\\(x_2=4\\)"
      ],
      [
       "\\(f(x)=\\frac1x\\)",
       "\\(\\frac12\\)",
       "\\(\\frac4{11}\\)",
       "\\(\\frac14\\)"
      ]
     ]
    },
    {
     "h": "Example 2 (b): f(3), and the short way for one value",
     "pts": [
      "From the polynomial: \\[f(3)\\approx P(3)=\\frac1{22}(3)^2\\] \\[-\\frac{35}{88}(3)+\\frac{49}{44}\\] \\[=\\frac{29}{88}\\approx\\mathbf{0.32955}\\] The true value is \\(\\frac13=0.33333\\), so the absolute error is about 0.0038 ‡.",
      "<b>If the question asks only for a value</b> (Final 2020/2021 gave this table and asked for f(3)), do not expand. Put x = 3 into each L first: \\[L_0(3)=\\frac{(0.25)(-1)}{(-0.75)(-2)}=-\\frac16\\] \\[L_1(3)=\\frac{(1)(-1)}{(0.75)(-1.25)}=\\frac{16}{15}\\] \\[L_2(3)=\\frac{(1)(0.25)}{(2)(1.25)}=\\frac1{10}\\] Then multiply by the y values and add, as in the table.",
      "<b>Quick check ‡:</b> the L values always add up to 1. Here \\(-\\frac16+\\frac{16}{15}+\\frac1{10}=1\\). (Interpolating the constant 1 must give 1.) A negative L is normal.",
      "The figure of the slide: P(x) follows 1/x closely between 2 and 4, but near x = 0 the graph of 1/x shoots up while P stays near 1. Outside the nodes the approximation is poor."
     ],
     "table": [
      [
       "k",
       "\\(L_k(3)\\)",
       "\\(f(x_k)\\)",
       "Product"
      ],
      [
       "0",
       "\\(-\\frac16\\)",
       "\\(\\frac12\\)",
       "−0.083333"
      ],
      [
       "1",
       "\\(\\frac{16}{15}\\)",
       "\\(\\frac4{11}\\)",
       "0.387879"
      ],
      [
       "2",
       "\\(\\frac1{10}\\)",
       "\\(\\frac14\\)",
       "0.025000"
      ],
      [
       "Sum",
       "1",
       "",
       "<b>0.329545</b>"
      ]
     ],
     "fig": [
      "nu-8-value",
      "nu-8-outside"
     ],
     "figAt": {
      "nu-8-value": 1,
      "nu-8-outside": 3
     },
     "figH": {
      "nu-8-value": "Only a value is asked: the exam answer row by row",
      "nu-8-outside": "Inside the nodes and outside them"
     }
    },
    {
     "h": "Exam questions with three and four nodes",
     "pts": [
      "<b>Final 2023/2024: (0, 0), (1, 1), (3, 0).</b> Two of the y values are 0, so only \\(L_1\\) is needed: \\[P(x)=1\\cdot\\frac{(x-0)(x-3)}{(1-0)(1-3)}\\] \\[=-\\frac12x(x-3)=\\mathbf{\\frac12(3x-x^2)}\\]",
      "<b>Final 2022/2023 (version 1): x = 0, 1, 2, 5 and y = 2, 3, 12, 14. Find the polynomial, then f(3).</b> Four nodes, degree at most 3: \\[P=2\\frac{(x-1)(x-2)(x-5)}{-10}\\] \\[+3\\frac{x(x-2)(x-5)}{4}\\] \\[+12\\frac{x(x-1)(x-5)}{-6}\\] \\[+14\\frac{x(x-1)(x-2)}{60}\\]",
      "Multiplied out: \\[P(x)=-\\frac{73}{60}x^3+\\frac{153}{20}x^2\\] \\[-\\frac{163}{30}x+2\\] The table above gives the value without expanding: \\(f(3)=0.8-4.5+24+1.4=\\mathbf{21.7}\\)."
     ],
     "table": [
      [
       "k",
       "Node",
       "\\(L_k(3)\\)",
       "y",
       "Product"
      ],
      [
       "0",
       "0",
       "\\(\\frac{(2)(1)(-2)}{(-1)(-2)(-5)}=0.4\\)",
       "2",
       "0.8"
      ],
      [
       "1",
       "1",
       "\\(\\frac{(3)(1)(-2)}{(1)(-1)(-4)}=-1.5\\)",
       "3",
       "−4.5"
      ],
      [
       "2",
       "2",
       "\\(\\frac{(3)(2)(-2)}{(2)(1)(-3)}=2\\)",
       "12",
       "24"
      ],
      [
       "3",
       "5",
       "\\(\\frac{(3)(2)(1)}{(5)(4)(3)}=0.1\\)",
       "14",
       "1.4"
      ],
      [
       "Sum",
       "",
       "1",
       "",
       "<b>21.7</b>"
      ]
     ]
    },
    {
     "h": "Solved exercise (a): cos x with nodes 0, 0.6, 0.9",
     "pts": [
      "<b>The question:</b> let \\(x_0=0\\), \\(x_1=0.6\\), \\(x_2=0.9\\). Construct interpolation polynomials of degree <b>at most one</b> and <b>at most two</b> to approximate f(0.45), and find the absolute error. The functions: a) cos x, b) \\(\\sqrt{1+x}\\), c) ln(x + 1), d) tan x. Angles are in <b>radians</b>.",
      "<b>Degree two (solved on the slide):</b> \\[P_2=\\frac{(x-0.6)(x-0.9)}{(0-0.6)(0-0.9)}(1)\\] \\[+\\frac{(x-0)(x-0.9)}{(0.6-0)(0.6-0.9)}(0.825336)\\] \\[+\\frac{(x-0)(x-0.6)}{(0.9-0)(0.9-0.6)}(0.62161)\\] \\[=-0.4310868667x^2\\] \\[-0.0324551886x+1\\]",
      "\\[P_2(0.45)=\\mathbf{0.8981000746}\\] \\[\\cos0.45=0.9004471024\\] \\[|E|=\\mathbf{0.002347}\\] By weights: \\(L_0=0.125\\), \\(L_1=1.125\\), \\(L_2=-0.25\\) (sum 1).",
      "<b>Degree one (not solved on the slide)</b> uses the two nodes around 0.45, that is 0 and 0.6: \\(L_0=0.25\\), \\(L_1=0.75\\). \\[P_1(0.45)=0.25(1)\\] \\[+0.75(0.825336)=\\mathbf{0.869002}\\] \\[|E|=0.031445\\] The second degree is about 13 times better here."
     ],
     "table": [
      [
       "x",
       "0",
       "0.6",
       "0.9"
      ],
      [
       "cos x",
       "1",
       "0.825336",
       "0.62161"
      ]
     ]
    },
    {
     "h": "Exercises (b), (c), (d) solved",
     "pts": [
      "The slide gives only the table of b) and stops; c) and d) are left. The nodes and x = 0.45 do not change, so the <b>weights stay the same</b> for all four functions: \\[P_1=0.25y_0+0.75y_1\\] \\[P_2=0.125y_0+1.125y_1-0.25y_2\\]",
      "b) \\[P_2=0.125(1)+1.125(1.264911)\\] \\[-0.25(1.378405)=1.203424\\] The polynomial is \\(-0.070229x^2+0.483656x+1\\).",
      "c) \\(P_2=-0.233895x^2+0.923676x\\). d) \\(P_2=0.866493x^2+0.620332x\\). Both have no constant term, because f(0) = 0.",
      "<b>What to notice:</b> for tan x the second degree is hardly better than the first (0.0284 against 0.0300), because tan x bends more and more as x grows. A higher degree is usually better, not always much better."
     ],
     "table": [
      [
       "f(x)",
       "y at 0, 0.6, 0.9",
       "Degree 1: value, error",
       "Degree 2: value, error",
       "True f(0.45)"
      ],
      [
       "\\(\\cos x\\)",
       "1, 0.825336, 0.621610",
       "0.869002, 0.031445",
       "0.898100, 0.002347",
       "0.900447"
      ],
      [
       "\\(\\sqrt{1+x}\\)",
       "1, 1.264911, 1.378405",
       "1.198683, 0.005476",
       "1.203424, 0.000736",
       "1.204159"
      ],
      [
       "\\(\\ln(x+1)\\)",
       "0, 0.470004, 0.641854",
       "0.352503, 0.019061",
       "0.368291, 0.003273",
       "0.371564"
      ],
      [
       "\\(\\tan x\\)",
       "0, 0.684137, 1.260158",
       "0.513103, 0.030048",
       "0.454614, 0.028441",
       "0.483055"
      ]
     ],
     "fig": [
      "nu-8-degree"
     ],
     "figAt": {
      "nu-8-degree": 3
     },
     "figH": {
      "nu-8-degree": "Degree one against degree two, for all four functions"
     }
    },
    {
     "h": "From the course book: divided differences",
     "pts": [
      "The book gives a <b>second method for unequal intervals</b>, Newton's divided difference formula. It is not in the slides or in any paper. The first divided difference is a slope: \\[[x_0,x_1]=\\frac{y_1-y_0}{x_1-x_0}\\] The second: \\[[x_0,x_1,x_2]=\\frac{[x_1,x_2]-[x_0,x_1]}{x_2-x_0}\\] and so on.",
      "The formula: \\[f(x)=y_0+(x-x_0)[x_0,x_1]\\] \\[+(x-x_0)(x-x_1)[x_0,x_1,x_2]+\\cdots\\]",
      "<b>Example: x = 5, 7, 11, 13, 17 and f = 150, 392, 1452, 2366, 5202. Find f(9).</b> From the table: \\(\\frac{392-150}{7-5}=121\\), \\(\\frac{265-121}{11-5}=24\\), \\(\\frac{32-24}{13-5}=1\\). \\[f(9)=150+4(121)+4(2)(24)\\] \\[+4(2)(-2)(1)\\] \\[=150+484+192-16=\\mathbf{810}\\]",
      "Lagrange on the same five points gives the same answer: \\[-\\frac{50}{3}+\\frac{3136}{15}+\\frac{3872}{3}\\] \\[-\\frac{2366}{3}+\\frac{578}{5}=810\\] The two methods agree because the interpolating polynomial is unique (here \\(x^3+x^2\\)). The book prints (11 − 8) in one denominator; it must be (11 − 5) ‡."
     ],
     "table": [
      [
       "x",
       "y",
       "1st",
       "2nd",
       "3rd",
       "4th"
      ],
      [
       "5",
       "150",
       "121",
       "24",
       "1",
       "0"
      ],
      [
       "7",
       "392",
       "265",
       "32",
       "1",
       ""
      ],
      [
       "11",
       "1452",
       "457",
       "42",
       "",
       ""
      ],
      [
       "13",
       "2366",
       "709",
       "",
       "",
       ""
      ],
      [
       "17",
       "5202",
       "",
       "",
       "",
       ""
      ]
     ],
     "fig": [
      "nu-8-divided"
     ],
     "figAt": {
      "nu-8-divided": 2
     },
     "figH": {
      "nu-8-divided": "Fill the divided difference table, then use its top row"
     }
    },
    {
     "h": "Newton or Lagrange, and the usual mistakes",
     "pts": [
      "<b>In the exam:</b> look at the x row first. Equal steps and the words \"forward\" or \"backward\": Newton. Unequal steps, or the word \"Lagrange\": this lecture.",
      "<b>Mistake 1:</b> swapping \\(L_0\\) and \\(L_1\\). \\(L_0\\) contains \\(x_1\\) in the numerator, not \\(x_0\\). Test: put \\(x=x_0\\) in \\(L_0\\); it must give 1.",
      "<b>Mistake 2:</b> losing the sign of the denominator, such as \\(2-5=-3\\). The order is always <b>own node minus other node</b>.",
      "<b>Mistake 3:</b> forgetting to multiply by the y value, or multiplying by the y of another node.",
      "<b>Mistake 4:</b> using degrees for cos x and tan x. All these examples are in radians."
     ],
     "table": [
      [
       "",
       "Newton (Lecture 7)",
       "Lagrange"
      ],
      [
       "Spacing of x",
       "equal only",
       "any, equal or unequal"
      ],
      [
       "Needs",
       "difference table, h and p",
       "only x and y"
      ],
      [
       "Choice to make",
       "forward or backward",
       "none"
      ],
      [
       "Polynomial through the same points",
       "the same",
       "the same"
      ]
     ]
    }
   ],
   "cards": [
    [
     "When do we need Lagrange?",
     "When the x values are unequally spaced. It also works with equal spacing."
    ],
    [
     "\\(L_0(x)\\) for two points",
     "\\(\\frac{x-x_1}{x_0-x_1}\\)"
    ],
    [
     "\\(L_1(x)\\) for two points",
     "\\(\\frac{x-x_0}{x_1-x_0}\\)"
    ],
    [
     "Linear Lagrange interpolating polynomial",
     "\\(P(x)=\\frac{x-x_1}{x_0-x_1}f(x_0)+\\frac{x-x_0}{x_1-x_0}f(x_1)\\)"
    ],
    [
     "Values of \\(L_0\\) and \\(L_1\\) at the two nodes",
     "\\(L_0(x_0)=1,\\ L_0(x_1)=0\\) and \\(L_1(x_0)=0,\\ L_1(x_1)=1\\)."
    ],
    [
     "Linear Lagrange polynomial through (2, 4) and (5, 1)",
     "P(x) = -x + 6"
    ],
    [
     "General \\(L_k(x)\\)",
     "\\(L_k(x)=\\prod_{i\\neq k}\\frac{x-x_i}{x_k-x_i}\\)"
    ],
    [
     "General Lagrange polynomial",
     "\\(P(x)=\\sum_{k=0}^{n}L_k(x)f(x_k)\\)"
    ],
    [
     "Degree of the Lagrange polynomial through n + 1 points",
     "At most n, and the polynomial is unique."
    ],
    [
     "Nodes",
     "The given x values of the interpolation. They must be distinct."
    ],
    [
     "Sum of all L values at any x",
     "Always 1. For nodes 2, 2.75, 4 at x = 3: \\(-\\frac16+\\frac{16}{15}+\\frac1{10}=1\\)."
    ],
    [
     "Quadratic for 1/x with nodes 2, 2.75, 4, and f(3)",
     "\\(\\frac1{22}x^2-\\frac{35}{88}x+\\frac{49}{44}\\), and f(3) is about 29/88 = 0.32955."
    ],
    [
     "Quadratic through (0, 0), (1, 1), (3, 0)",
     "\\(y=\\frac12(3x-x^2)\\)"
    ],
    [
     "cos 0.45 with nodes 0, 0.6, 0.9 (degree 2)",
     "0.8981000746, absolute error 0.002347 (radians)."
    ],
    [
     "First divided difference (course book)",
     "\\([x_0,x_1]=\\frac{y_1-y_0}{x_1-x_0}\\), the slope between two points."
    ]
   ],
   "qa": [
    [
     "Determine the linear Lagrange interpolating polynomial that passes through the points (2, 4) and (5, 1).",
     "\\[L_0=\\frac{x-5}{2-5}=-\\frac13(x-5)\\] \\[L_1=\\frac{x-2}{5-2}=\\frac13(x-2)\\] \\[P(x)=-\\frac43(x-5)+\\frac13(x-2)\\] \\[=-x+6\\] Check: P(2) = 4 and P(5) = 1.",
     "Lecture example"
    ],
    [
     "(a) Use the nodes 2, 2.75 and 4 to find the second Lagrange interpolating polynomial for f(x) = 1/x. (b) Use this polynomial to approximate f(3) = 1/3.",
     "(a) \\[L_0=\\frac23(x-2.75)(x-4)\\] \\[L_1=-\\frac{16}{15}(x-2)(x-4)\\] \\[L_2=\\frac25(x-2)(x-2.75)\\] The values are 1/2, 4/11, 1/4, so \\[P(x)=\\frac1{22}x^2-\\frac{35}{88}x+\\frac{49}{44}\\] (b) \\(P(3)=\\frac{29}{88}\\approx0.32955\\), while 1/3 = 0.33333.",
     "Lecture example"
    ],
    [
     "For f(x) = cos x let the nodes be 0, 0.6 and 0.9. Construct interpolation polynomials of degree at most one and at most two to approximate f(0.45), and find the absolute error.",
     "Radians: cos 0 = 1, cos 0.6 = 0.825336, cos 0.9 = 0.62161. Degree one with 0 and 0.6: \\[P_1(0.45)=0.25(1)+0.75(0.825336)\\] \\[=0.869002,\\quad |E|=0.031445\\] Degree two: \\[P_2=-0.4310868667x^2\\] \\[-0.0324551886x+1\\] \\[P_2(0.45)=0.898100,\\quad |E|=0.002347\\] with cos 0.45 = 0.900447.",
     "Lecture example"
    ],
    [
     "For f(x) = √(1 + x) with the nodes 0, 0.6 and 0.9, approximate f(0.45) by polynomials of degree at most one and at most two, and find the absolute error.",
     "Values: 1, 1.264911, 1.378405. The weights at 0.45 are 0.25, 0.75 for degree one and 0.125, 1.125, −0.25 for degree two. \\[P_1=0.25+0.948683=1.198683\\] \\[P_2=0.125+1.423025-0.344601\\] \\[=1.203424\\] True value 1.204159, so the errors are 0.005476 and 0.000736.",
     "Lecture example"
    ],
    [
     "Evaluate f(9) with Lagrange's formula and with Newton's divided difference formula: x = 5, 7, 11, 13, 17 and f(x) = 150, 392, 1452, 2366, 5202.",
     "Lagrange weights at 9: \\(-\\frac19,\\frac8{15},\\frac89,-\\frac13,\\frac1{45}\\). Products: \\[-\\frac{50}{3}+\\frac{3136}{15}+\\frac{3872}{3}\\] \\[-\\frac{2366}{3}+\\frac{578}{5}=810\\] Divided differences, top row: 121, 24, 1, 0. \\[f(9)=150+4(121)+4(2)(24)\\] \\[+4(2)(-2)(1)=810\\]",
     "Book"
    ],
    [
     "What property do the functions L of Lagrange's formula have at the nodes, and why does it make P pass through all the points?",
     "\\(L_k(x_k)=1\\) and \\(L_k(x_i)=0\\) for every other node. So at \\(x=x_k\\) every term of \\(P(x)=\\sum L_i(x)f(x_i)\\) is zero except the k-th one, which is \\(1\\cdot f(x_k)\\). Hence \\(P(x_k)=f(x_k)\\) at every node."
    ],
    [
     "A table has x = 0, 1, 2, 5. Can Newton's forward formula be used? Which method fits, and what is the highest degree of the polynomial?",
     "No. The steps are 1, 1 and 3, so there is no fixed h and p is not defined. Use the Lagrange formula, which works for any distinct nodes. Four points give a polynomial of degree at most 3."
    ]
   ],
   "quiz": [
    {
     "q": "With the nodes \\(x_0=2\\), \\(x_1=2.75\\), \\(x_2=4\\), the polynomial \\(L_1(x)\\) is",
     "o": [
      [
       "\\(\\frac{16}{15}(x-2)(x-4)\\)",
       "The denominator \\((0.75)(-1.25)\\) is negative, so the minus sign is missing."
      ],
      [
       "\\(-\\frac{16}{15}(x-2)(x-4)\\)",
       "Correct. The denominator is \\((2.75-2)(2.75-4)=-0.9375=-\\frac{15}{16}\\), so its reciprocal is \\(-\\frac{16}{15}\\)."
      ],
      [
       "\\(\\frac23(x-2.75)(x-4)\\)",
       "This is \\(L_0(x)\\): it is zero at 2.75 and 4, and 1 at the node 2."
      ],
      [
       "\\(\\frac25(x-2)(x-2.75)\\)",
       "This is \\(L_2(x)\\): it is zero at 2 and 2.75, and 1 at the node 4."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "For the points (2, 4) and (5, 1), the function \\(L_0(x)\\) is",
     "o": [
      [
       "\\(\\frac13(x-2)\\)",
       "This is \\(L_1(x)\\). It is 0 at x = 2, but \\(L_0\\) must be 1 there."
      ],
      [
       "\\(\\frac13(x-5)\\)",
       "The sign is wrong: at x = 2 this gives −1 instead of 1, because 2 − 5 = −3."
      ],
      [
       "\\(-\\frac13(x-5)\\)",
       "Correct. \\(\\frac{x-5}{2-5}=-\\frac13(x-5)\\), which is 1 at x = 2 and 0 at x = 5."
      ],
      [
       "\\(-\\frac43(x-5)\\)",
       "This is already multiplied by the value 4. It is the whole first term, not \\(L_0\\) alone."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "For f(x) = cos x with nodes 0, 0.6, 0.9 (values 1, 0.825336, 0.62161), the polynomial of degree two gives f(0.45) ≈",
     "o": [
      [
       "0.898100",
       "Correct. The weights are 0.125, 1.125, −0.25: \\(0.125+0.928503-0.155403\\)."
      ],
      [
       "0.869002",
       "This is the answer of degree <b>one</b>, with the nodes 0 and 0.6 only."
      ],
      [
       "0.900447",
       "This is the true value of cos 0.45 from the calculator, not the interpolated value."
      ],
      [
       "1.208905",
       "This takes the third weight as +0.25. The weights would then add up to 1.5, not 1."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "The interpolation of cos x gives \\(P_2(0.45)=0.898100\\), while cos 0.45 = 0.900447. The absolute error is",
     "o": [
      [
       "−0.002347",
       "An absolute error is \\(|\\text{exact}-\\text{approximate}|\\), so it can never be negative."
      ],
      [
       "0.031445",
       "This is the absolute error of the first-degree polynomial, 0.900447 − 0.869002."
      ],
      [
       "0.002606",
       "This is the <b>relative</b> error, 0.002347 divided by 0.900447."
      ],
      [
       "0.002347",
       "Correct. \\(|0.900447-0.898100|=0.002347\\), as the solved exercise states."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "For \\(f(x)=\\sqrt{1+x}\\) with nodes 0 and 0.6 (values 1 and 1.264911), the linear Lagrange polynomial gives f(0.45) ≈",
     "o": [
      [
       "1.066228",
       "The two weights are swapped: this is \\(0.75(1)+0.25(1.264911)\\). The point 0.45 is closer to 0.6, so 0.6 gets 0.75."
      ],
      [
       "1.198683",
       "Correct. \\(L_0=0.25\\) and \\(L_1=0.75\\), so \\(0.25+0.948683=1.198683\\). The true value is 1.204159."
      ],
      [
       "1.204159",
       "This is the true value \\(\\sqrt{1.45}\\), not the value of the straight line."
      ],
      [
       "1.203424",
       "This is the second-degree value, which also uses the node 0.9."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "For f(x) = ln(x + 1) with nodes 0, 0.6, 0.9 (values 0, 0.470004, 0.641854), the polynomial of degree two gives f(0.45) ≈",
     "o": [
      [
       "0.352503",
       "This is the first-degree value \\(0.75(0.470004)\\), without the node 0.9."
      ],
      [
       "0.689218",
       "This adds 0.25(0.641854) instead of subtracting it; the third weight is −0.25."
      ],
      [
       "0.368291",
       "Correct. The weights are 0.125, 1.125, −0.25 and the first value is 0, so the sum is \\(0.528755-0.160464\\)."
      ],
      [
       "0.371564",
       "This is the true value ln 1.45, not the interpolated one."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "Given the values x: 5, 7, 11, 13, 17 and f(x): 150, 392, 1452, 2366, 5202, evaluate f(9).",
     "o": [
      [
       "810",
       "Correct. Divided differences: \\(150+484+192-16=810\\); Lagrange gives the same."
      ],
      [
       "826",
       "This drops the third divided difference term \\(4(2)(-2)(1)=-16\\)."
      ],
      [
       "842",
       "This adds 16 instead of subtracting it: the factor 9 − 11 is negative."
      ],
      [
       "922",
       "This is the midpoint of 392 and 1452, a straight line between the two neighbours."
      ]
     ],
     "a": 0,
     "src": "Book"
    },
    {
     "q": "For x = 5, 7, 11 and y = 150, 392, 1452, the first divided differences are 121 and 265. The second divided difference \\([x_0,x_1,x_2]\\) is",
     "o": [
      [
       "144",
       "This is only 265 − 121; a divided difference must still be divided by \\(x_2-x_0\\)."
      ],
      [
       "36",
       "This divides by 11 − 7 = 4. The second difference spans three nodes, so divide by 11 − 5."
      ],
      [
       "72",
       "This divides by 7 − 5 = 2, the span of the first pair only."
      ],
      [
       "24",
       "Correct. \\(\\frac{265-121}{11-5}=\\frac{144}{6}=24\\), the first entry of the second column in the book."
      ]
     ],
     "a": 3,
     "src": "Book"
    },
    {
     "q": "The linear Lagrange polynomial through (1, 5) and (3, 9) is",
     "o": [
      [
       "\\(P(x)=-2x+7\\)",
       "It passes through (1, 5), but at x = 3 it gives 1, because the slope has the wrong sign."
      ],
      [
       "\\(P(x)=2x+3\\)",
       "Correct. \\(5\\cdot\\frac{x-3}{-2}+9\\cdot\\frac{x-1}{2}=2x+3\\); it gives 5 at x = 1 and 9 at x = 3."
      ],
      [
       "\\(P(x)=2x-3\\)",
       "The slope is right, but at x = 1 this gives −1 instead of 5."
      ],
      [
       "\\(P(x)=4x+1\\)",
       "4 is the change of y without dividing by the change of x; at x = 3 this gives 13."
      ]
     ],
     "a": 1
    },
    {
     "q": "A line passes through (1, 2) and (4, 11). By the linear Lagrange formula, P(3) is",
     "o": [
      [
       "8",
       "Correct. \\(L_0(3)=\\frac{3-4}{1-4}=\\frac13\\), \\(L_1(3)=\\frac23\\), so \\(\\frac23+\\frac{22}{3}=8\\). The line is 3x − 1."
      ],
      [
       "5",
       "The weights are swapped: \\(\\frac23(2)+\\frac13(11)=5\\). That is the value at x = 2."
      ],
      [
       "6.5",
       "This is the average of 2 and 11, the value at the middle x = 2.5."
      ],
      [
       "9",
       "This is the change of y, 11 − 2, not a value of the line at x = 3."
      ]
     ],
     "a": 0
    },
    {
     "q": "By the Lagrange polynomial through (0, 1), (2, 5), (3, 10), the value at x = 1 is",
     "o": [
      [
       "3",
       "This is the straight line between (0, 1) and (2, 5); the third point is ignored."
      ],
      [
       "8.67",
       "This takes the third weight as \\(+\\frac13\\); it is \\(\\frac{(1)(-1)}{(3)(1)}=-\\frac13\\)."
      ],
      [
       "1.67",
       "This leaves out the first term \\(\\frac13(1)\\): only \\(5-\\frac{10}{3}\\) was added."
      ],
      [
       "2",
       "Correct. The weights are \\(\\frac13,1,-\\frac13\\), so \\(\\frac13+5-\\frac{10}{3}=2\\). The polynomial is \\(x^2+1\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "For Lagrange's functions, \\(L_k(x_i)\\) with \\(i\\neq k\\) is equal to",
     "o": [
      [
       "1",
       "\\(L_k\\) is 1 only at its <b>own</b> node, that is when i = k."
      ],
      [
       "\\(f(x_i)\\)",
       "The function values are multiplied by L afterwards; L itself depends only on the x values."
      ],
      [
       "0",
       "Correct. The numerator contains the factor \\(x-x_i\\), which is zero at \\(x=x_i\\)."
      ],
      [
       "\\(\\frac1n\\)",
       "There is no averaging in the formula; the value at another node is exactly zero."
      ]
     ],
     "a": 2
    },
    {
     "q": "A table has 5 points with different x values. The Lagrange polynomial through all of them has degree",
     "o": [
      [
       "exactly 5",
       "Five points give only four factors in each numerator, so x⁵ cannot appear."
      ],
      [
       "at most 4",
       "Correct. n + 1 = 5 points give degree at most n = 4; it can be lower, as in the book example, where it is 3."
      ],
      [
       "at least 5",
       "The degree has an upper limit, not a lower one: five points on a line give degree 1."
      ],
      [
       "always 1",
       "Degree one is the linear formula, which uses two points only."
      ]
     ],
     "a": 1
    },
    {
     "q": "True or False: the Lagrange formula can also be used when the x values are equally spaced.",
     "o": [
      [
       "True",
       "Correct. It only needs different x values. With equal spacing Newton is usually quicker, but both give the same polynomial."
      ],
      [
       "False",
       "Unequal spacing is where Lagrange is needed, but nothing in the formula forbids equal steps."
      ]
     ],
     "a": 0
    },
    {
     "q": "True or False: at any x, a value \\(L_k(x)\\) can never be negative, because the L values add up to 1.",
     "o": [
      [
       "True",
       "The sum is 1, but single values may be negative. For nodes 2, 2.75, 4 at x = 3, \\(L_0=-\\frac16\\)."
      ],
      [
       "False",
       "Correct. In the lecture example \\(L_0(3)=-\\frac16\\) and \\(L_1(3)=\\frac{16}{15}\\), and the sum is still 1."
      ]
     ],
     "a": 1
    },
    {
     "q": "The linear Lagrange interpolating polynomial through \\((x_0,y_0)\\) and \\((x_1,y_1)\\) is",
     "o": [
      [
       "\\(p(x)=\\frac{x-x_1}{x_0-x_1}f(x_0)+\\frac{x-x_0}{x_1-x_0}f(x_1)\\)",
       "Correct. Each fraction is 1 at its own node and 0 at the other one, so the polynomial gives \\(f(x_0)\\) at \\(x_0\\) and \\(f(x_1)\\) at \\(x_1\\). (L8, Linear Lagrange polynomial)"
      ],
      [
       "\\(p(x)=\\frac{x-x_0}{x-x_1}+\\frac{x-x_1}{x-x_2}\\)",
       "x is in the denominators, so this is not a polynomial; it also uses \\(x_2\\) and never uses the y values."
      ],
      [
       "\\(p(x)=\\frac{x-x_2}{x-x_1}\\)",
       "It has x in the denominator and a third node \\(x_2\\) that is not given, and the function values are missing."
      ],
      [
       "\\(p(x)=\\frac{x}{x_1}x_0+\\frac{x_2}{x_1}x\\)",
       "At \\(x=x_0\\) it does not give \\(y_0\\); there is no function value in it at all."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26, Exam 2023/24"
    },
    {
     "q": "The linear Lagrange interpolating polynomial that passes through the points (2, 4) and (5, 1) is",
     "o": [
      [
       "\\(p(x)=x+5\\)",
       "Test the points: at \\(x=2\\) it gives 7 and at \\(x=5\\) it gives 10; the line must give 4 and 1."
      ],
      [
       "\\(p(x)=-x+6\\)",
       "Correct. \\(p(x)=\\frac{x-5}{2-5}(4)+\\frac{x-2}{5-2}(1)\\) \\(=-\\frac43(x-5)+\\frac13(x-2)=-x+6\\). Check: it gives 4 at 2 and 1 at 5. (L8, the same example is solved on the slide)"
      ],
      [
       "\\(p(x)=x+1\\)",
       "Test the points: at \\(x=2\\) it gives 3 and at \\(x=5\\) it gives 6; the line must give 4 and 1."
      ],
      [
       "\\(p(x)=x+2\\)",
       "Test the points: at \\(x=2\\) it gives 4 and at \\(x=5\\) it gives 7; the line must give 4 and 1."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2023/24, Exam 2021/22, Exam 2020/21"
    },
    {
     "q": "For the given three points (0, 0), (1, 1), (3, 0), the quadratic polynomial by Lagrange interpolation is",
     "o": [
      [
       "\\(y=2x+1\\)",
       "At x = 0 it gives 1 instead of 0, and it is a line, not a quadratic."
      ],
      [
       "\\(y=\\frac12(3x-x^2)\\)",
       "Correct. Only the middle point has a value that is not zero: \\(y=\\frac{(x-0)(x-3)}{(1-0)(1-3)}(1)\\) \\(=-\\frac12(x^2-3x)=\\frac12(3x-x^2)\\). It gives 0, 1, 0 at 0, 1, 3. (L8, General Lagrange polynomial)"
      ],
      [
       "\\(y=4x+3\\)",
       "At x = 0 it gives 3 instead of 0, and at x = 1 it gives 7 instead of 1."
      ],
      [
       "\\(y=5x+5\\)",
       "At x = 0 it gives 5 instead of 0, and a line cannot pass through these three points."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "The linear Lagrange interpolating polynomial through \\((x_0,y_0)\\) and \\((x_1,y_1)\\) is",
     "o": [
      [
       "\\(p(x)=l_0(x)f(x_0)+l_1(x)f(x_1)\\) \\(=\\frac{x-x_1}{x_0-x_1}f(x_0)+\\frac{x-x_0}{x_1-x_0}f(x_1)\\)",
       "Correct. Each fraction is 1 at its own node and 0 at the other one, so the polynomial gives \\(f(x_0)\\) at \\(x_0\\) and \\(f(x_1)\\) at \\(x_1\\). (L8, Linear Lagrange polynomial)"
      ],
      [
       "\\(p(x)=f(x)+f(x_1)+7\\)",
       "It adds a fixed 7 and uses the unknown f(x) itself; at \\(x=x_1\\) it does not give \\(f(x_1)\\)."
      ],
      [
       "\\(p(x)=l_0+f(x)+l_1f(x)\\)",
       "The first \\(l_0\\) must be multiplied by \\(f(x_0)\\), not added, and each value must be taken at its own node."
      ],
      [
       "\\(p(x)=y_0+2x_0\\)",
       "This is a constant number with no x in it, so it cannot pass through two points of different heights."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Version 1, Exam 2021/22, Exam 2020/21"
    }
   ]
  },
  {
   "n": 9,
   "title": "Numerical Integration and Runge-Kutta",
   "notes": [
    {
     "h": "Why integrate numerically?",
     "pts": [
      "A <b>definite integral</b> \\(\\int_a^b f(x)\\,dx\\) is the <b>area under the curve</b> \\(y=f(x)\\) between \\(x=a\\) and \\(x=b\\). The slide's figure shades this area and calls it A.",
      "Many integrals cannot be done by the usual rules, and integration by series cannot always be applied. The idea: <b>if we find the area A by some other means, we have the numerical value of the integral</b>.",
      "<b>Names (course book):</b> \\(f(x)\\) is the <b>integrand</b>, a is the <b>lower limit</b> of integration, b is the <b>upper limit</b> of integration.",
      "<b>The common idea of all the rules:</b> replace the difficult curve \\(f(x)\\) by a simple polynomial through a few of its points, and integrate that. A straight line gives the <b>trapezoidal rule</b>; a parabola gives <b>Simpson's rule</b>.",
      "Uses: velocity of a body from its acceleration, and displacement (distance) from its velocity. We use the distance of a rocket later in this lecture."
     ]
    },
    {
     "h": "The trapezoidal rule from its area",
     "pts": [
      "<b>One strip.</b> Join the two end points of the curve by the straight line \\(y=P_1(x)\\). The shape under the line is a trapezoid with parallel sides \\(f(x_0)\\) and \\(f(x_1)\\) and width \\(b-a\\), where \\(x_0=a\\), \\(x_1=b\\): \\[\\int_a^b f(x)\\,dx\\approx\\frac{b-a}{2}\\left[f(x_0)+f(x_1)\\right]\\]",
      "<b>To get more accuracy</b>, divide \\(a\\le x\\le b\\) into <b>n subintervals</b>, each of length \\(h=\\frac{b-a}{n}\\), and make a trapezoid on each. The integral from a to b is the sum of the integrals from a to \\(x_1\\), from \\(x_1\\) to \\(x_2\\), and so on.",
      "First trapezoid: \\(\\frac12(y_0+y_1)h\\). Second: \\(\\frac12(y_1+y_2)h\\). Last: \\(\\frac12(y_{n-1}+y_n)h\\). Adding them, every <b>middle</b> y belongs to two trapezoids and is counted twice: \\[A=\\left(\\tfrac12y_0+y_1+\\cdots+y_{n-1}+\\tfrac12y_n\\right)h\\]",
      "<b>The trapezoidal rule:</b> \\[\\int_a^b f\\,dx\\approx\\frac h2\\left[y_0+y_n+2(y_1+\\cdots+y_{n-1})\\right]\\] The slide writes the same factor as \\(\\frac{b-a}{2n}\\), because \\(h=\\frac{b-a}{n}\\).",
      "Here \\(y_0=f(x_0),\\ y_1=f(x_1),\\ \\ldots,\\ y_n=f(x_n)\\). The rule works for <b>any</b> n, odd or even."
     ],
     "fig": [
      "nu-9-trap"
     ],
     "figAt": {
      "nu-9-trap": 3
     },
     "figH": {
      "nu-9-trap": "Trapezoids under the curve: choose n and see the true error"
     }
    },
    {
     "h": "The step size h and the points",
     "pts": [
      "<b>Step size</b> (the same for both rules): \\[h=\\frac{b-a}{n}\\] n is the number of intervals (subintervals, strips).",
      "<b>The points:</b> \\(x_0=a\\), \\(x_1=a+h\\), \\(x_2=a+2h\\), …, \\(x_{n-1}=a+(n-1)h\\), \\(x_n=b\\).",
      "n intervals need <b>n + 1</b> points, so n + 1 values of y.",
      "<b>Exam example:</b> h for \\(\\int_{0.2}^{1.0}\\sqrt{1+x^3}\\,dx\\) with 8 intervals: \\[h=\\frac{1.0-0.2}{8}=0.1\\] The function is not used at all: only the limits and n matter."
     ],
     "table": [
      [
       "a",
       "b",
       "n",
       "h",
       "Points"
      ],
      [
       "1",
       "2",
       "4",
       "0.25",
       "1, 1.25, 1.5, 1.75, 2"
      ],
      [
       "0",
       "4",
       "4",
       "1",
       "0, 1, 2, 3, 4"
      ],
      [
       "0",
       "1",
       "4",
       "0.25",
       "0, 0.25, 0.5, 0.75, 1"
      ],
      [
       "0.2",
       "1.0",
       "8",
       "0.1",
       "0.2, 0.3, …, 1.0 (9 points)"
      ]
     ]
    },
    {
     "h": "Lecture example: ∫ x² from 1 to 2 with n = 4",
     "pts": [
      "<b>Question (Example 4).</b> Use the trapezoidal rule with \\(n=4\\) to estimate \\(\\int_1^2x^2\\,dx\\). Compare with the exact value.",
      "<b>Exact value:</b> \\[\\int_1^2x^2\\,dx=\\left[\\frac{x^3}{3}\\right]_1^2=\\frac73=2.33333\\]",
      "<b>Step 1:</b> \\(h=\\frac{2-1}{4}=0.25\\). <b>Step 2:</b> the table of x and \\(y=x^2\\) (above).",
      "<b>Step 3:</b> \\[\\begin{aligned}T=\\tfrac{0.25}{2}[&1+4\\\\&+2(1.5625+2.25+3.0625)]\\end{aligned}\\] \\[=0.125\\left[5+13.75\\right]=2.34375\\]",
      "<b>Error:</b> \\(|2.33333-2.34375|=0.01042\\). The answer is a little <b>too big</b>, because \\(x^2\\) curves upward and each straight line lies above the curve ‡."
     ],
     "table": [
      [
       "",
       "\\(x_0\\)",
       "\\(x_1\\)",
       "\\(x_2\\)",
       "\\(x_3\\)",
       "\\(x_4\\)"
      ],
      [
       "x",
       "1",
       "1.25",
       "1.5",
       "1.75",
       "2"
      ],
      [
       "\\(y=x^2\\)",
       "1",
       "1.5625",
       "2.25",
       "3.0625",
       "4"
      ]
     ]
    },
    {
     "h": "Simpson's rule (from the course book)",
     "pts": [
      "Simpson's rule is in <b>no slide deck</b>, but it is asked in the exams, so we take it from the course book. The book calls it <b>Simpson's 1/3 rule</b>, because of the 1/3 in its formula.",
      "<b>Idea:</b> the trapezoidal rule replaces f by a <b>first</b> order polynomial (a line). Simpson's rule is an extension of it: f is replaced by a <b>second</b> order polynomial \\(f_2(x)=a_0+a_1x+a_2x^2\\) through three points.",
      "<b>Single use</b> (2 segments, \\(h=\\frac{b-a}{2}\\)): \\[\\int_a^bf\\,dx\\approx\\frac h3\\left[f(a)+4f\\left(\\tfrac{a+b}{2}\\right)+f(b)\\right]\\] The same thing with \\(\\frac{b-a}{6}\\) in front instead of \\(\\frac h3\\).",
      "<b>With n segments:</b> \\[\\begin{aligned}S=\\tfrac h3[&(y_0+y_n)\\\\&+4(y_1+y_3+\\cdots)\\\\&+2(y_2+y_4+\\cdots)]\\end{aligned}\\] Ends once, <b>odd</b> numbers times 4, <b>inner even</b> numbers times 2.",
      "<b>n must be even</b>, because each parabola covers <b>two</b> segments. \\(y_n\\) has an even number too, but it is an end: never put it in the \"times 2\" group."
     ],
     "table": [
      [
       "n",
       "Weights of \\(y_0,y_1,\\ldots,y_n\\) in Simpson",
       "Weights in trapezoidal"
      ],
      [
       "2",
       "1, 4, 1",
       "1, 2, 1"
      ],
      [
       "4",
       "1, 4, 2, 4, 1",
       "1, 2, 2, 2, 1"
      ],
      [
       "6",
       "1, 4, 2, 4, 2, 4, 1",
       "1, 2, 2, 2, 2, 2, 1"
      ],
      [
       "Factor",
       "\\(\\frac h3\\)",
       "\\(\\frac h2\\)"
      ]
     ],
     "fig": [
      "nu-9-simpson"
     ],
     "figAt": {
      "nu-9-simpson": 4
     },
     "figH": {
      "nu-9-simpson": "Simpson's rule: one parabola for every two intervals"
     }
    },
    {
     "h": "Where Simpson's formula comes from",
     "pts": [
      "The book gives four ways to the same formula: (1) solve for \\(a_0,a_1,a_2\\) of the parabola, (2) Newton's divided difference polynomial, (3) the Lagrange polynomial, (4) the method of coefficients. Any three-point quadratic interpolation works.",
      "<b>The shortest: method of coefficients.</b> Assume \\[\\int_a^bf\\,dx\\approx c_1f(a)+c_2f\\left(\\tfrac{a+b}2\\right)+c_3f(b)\\] and ask it to be exact for \\(1\\), \\(x\\) and \\(x^2\\).",
      "The three equations: \\[c_1+c_2+c_3=b-a\\] \\[c_1a+c_2\\tfrac{a+b}2+c_3b=\\tfrac{b^2-a^2}2\\] \\[c_1a^2+c_2\\left(\\tfrac{a+b}2\\right)^2+c_3b^2=\\tfrac{b^3-a^3}3\\]",
      "Their solution: \\[c_1=c_3=\\frac{b-a}6,\\qquad c_2=\\frac{2(b-a)}3\\] which is the rule with weights 1, 4, 1.",
      "<b>From 2 to n segments:</b> use the rule on \\([x_0,x_2]\\), then \\([x_2,x_4]\\), and so on, and add. The points \\(x_2,x_4,\\ldots\\) end one pair and start the next, so 1 + 1 gives their weight <b>2</b>."
     ]
    },
    {
     "h": "The exam question: one integral by both rules",
     "pts": [
      "<b>Question.</b> Evaluate \\(\\int_0^1\\frac{dx}{1+x^2}\\) with \\(n=4\\) by (a) the trapezoidal rule, (b) Simpson's rule.",
      "<b>Steps for any such question:</b><br>(1) \\(h=\\frac{b-a}{n}\\).<br>(2) A table of x and y, with 4 decimals or more.<br>(3) Trapezoidal: \\(\\frac h2[\\text{ends}+2(\\text{rest})]\\).<br>(4) n even? Simpson: \\(\\frac h3[\\text{ends}+4\\,\\text{odd}+2\\,\\text{even}]\\).<br>(5) If asked: the exact value and the error.",
      "<b>(a)</b> \\(h=0.25\\), y in the table: \\[T=\\frac{0.25}2\\left[1+0.5+2(2.381176)\\right]\\] \\[=0.125(6.262353)=0.782794\\]",
      "<b>(b)</b> odd: \\(y_1+y_3=1.581176\\); inner even: \\(y_2=0.8\\). \\[S=\\frac{0.25}3\\left[1.5+4(1.581176)+2(0.8)\\right]\\] \\[=\\frac{0.25}3(9.424706)=0.785392\\]",
      "<b>Exact:</b> \\([\\tan^{-1}x]_0^1=\\frac\\pi4=0.785398\\) (radians). Errors: 0.002604 for the trapezoidal rule and 0.000006 for Simpson's rule."
     ],
     "table": [
      [
       "x",
       "0",
       "0.25",
       "0.5",
       "0.75",
       "1"
      ],
      [
       "\\(y=\\frac1{1+x^2}\\)",
       "1",
       "0.941176",
       "0.8",
       "0.64",
       "0.5"
      ],
      [
       "Trapezoidal weight",
       "1",
       "2",
       "2",
       "2",
       "1"
      ],
      [
       "Simpson weight",
       "1",
       "4",
       "2",
       "4",
       "1"
      ]
     ],
     "fig": [
      "nu-9-exam"
     ],
     "figAt": {
      "nu-9-exam": 1
     },
     "figH": {
      "nu-9-exam": "The exam question in five steps, both rules from one table"
     }
    },
    {
     "h": "The error, and all the exam integrals",
     "pts": [
      "<b>Error of a rule</b> \\(=|\\text{exact}-\\text{approximate}|\\). Find the exact value by ordinary integration.",
      "The table shows every integral that the papers ask you to evaluate, with \\(n=4\\). Work each one again by hand: y values first, then the two rules.",
      "<b>\\(\\int_0^4x^2\\):</b> \\(h=1\\), y = 0, 1, 4, 9, 16. \\[T=\\tfrac12[16+2(14)]=22\\] \\[S=\\tfrac13[16+4(10)+2(4)]=\\tfrac{64}3\\]",
      "<b>\\(\\int_0^1x^3\\):</b> \\(h=0.25\\), y = 0, 0.015625, 0.125, 0.421875, 1. \\[T=0.125[1+2(0.5625)]=0.265625\\] \\[S=\\tfrac{0.25}3[1+4(0.4375)+2(0.125)]\\] \\[=\\tfrac{0.25}3(3)=0.25\\]",
      "<b>\\(\\int_1^2x^2\\) by Simpson:</b> \\[S=\\tfrac{0.25}3[5+4(4.625)+2(2.25)]\\] \\[=\\tfrac{0.25}3(28)=2.33333\\]",
      "<b>Why is Simpson's error 0?</b> Its error formula contains the fourth derivative \\(f^{(4)}\\), which is zero for every polynomial of degree 3 or less. So Simpson's rule is exact for \\(x^2\\) and even for \\(x^3\\) ‡."
     ],
     "table": [
      [
       "Integral",
       "Trapezoidal",
       "Simpson",
       "Exact",
       "Errors (T, S)"
      ],
      [
       "\\(\\int_1^2x^2dx\\)",
       "2.34375",
       "2.33333",
       "7/3 = 2.33333",
       "0.01042, 0"
      ],
      [
       "\\(\\int_0^4x^2dx\\)",
       "22",
       "21.33333",
       "64/3 = 21.33333",
       "0.66667, 0"
      ],
      [
       "\\(\\int_0^1x^3dx\\)",
       "0.265625",
       "0.25",
       "0.25",
       "0.015625, 0"
      ],
      [
       "\\(\\int_0^1\\frac{dx}{1+x^2}\\)",
       "0.782794",
       "0.785392",
       "π/4 = 0.785398",
       "0.002604, 0.000006"
      ]
     ]
    },
    {
     "h": "Course book example: the distance of a rocket",
     "pts": [
      "<b>Examples 32 and 33.</b> The distance in metres from \\(t=8\\) s to \\(t=30\\) s is \\[x=\\int_8^{30}f(t)\\,dt\\] \\[f(t)=2000\\ln\\left[\\tfrac{140000}{140000-2100t}\\right]-9.8t\\]",
      "Values: \\(f(8)=177.27\\), \\(f(13.5)=320.25\\), \\(f(19)=484.75\\), \\(f(24.5)=676.05\\), \\(f(30)=901.67\\) m/s.",
      "<b>Two segments</b> (\\(h=11\\)): \\[x\\approx\\tfrac{22}6[177.27+4(484.75)+901.67]\\] \\[=11065.72\\text{ m}\\]",
      "<b>Four segments</b> (\\(h=\\frac{30-8}4=5.5\\)): \\[\\begin{aligned}x\\approx\\tfrac{11}6[&177.27+4(320.25)\\\\&+4(676.05)\\\\&+2(484.75)+901.67]\\end{aligned}\\] \\[=11061.64\\text{ m}\\] (The book keeps all the digits of f; with the rounded values above your calculator shows 11065.78 and 11061.67 ‡.)",
      "<b>True error</b> \\(E_t=\\text{true}-\\text{approximate}\\): \\[11061.34-11065.72=-4.38\\] \\[11061.34-11061.64=-0.30\\] <b>Absolute relative true error</b> \\(=\\left|\\frac{E_t}{\\text{true}}\\right|\\times100\\): 0.0396% and 0.0027%.",
      "<b>Error formula of Simpson's rule (book):</b> \\[E_t=-\\frac{(b-a)^5}{180n^4}\\bar f^{(4)}\\] where \\(\\bar f^{(4)}\\) is an average value of the fourth derivative. n is to the power 4: doubling n divides the error by about 16 (here 4.38 becomes 0.30)."
     ],
     "table": [
      [
       "n",
       "Simpson",
       "\\(E_t\\)",
       "Relative error"
      ],
      [
       "2",
       "11065.72",
       "−4.38",
       "0.0396%"
      ],
      [
       "4",
       "11061.64",
       "−0.30",
       "0.0027%"
      ],
      [
       "6",
       "11061.40",
       "−0.06",
       "0.0005%"
      ],
      [
       "8",
       "11061.35",
       "−0.02",
       "0.0002%"
      ],
      [
       "10",
       "11061.34",
       "−0.01",
       "0.0001%"
      ]
     ],
     "fig": [
      "nu-9-errors"
     ],
     "figAt": {
      "nu-9-errors": 5
     },
     "figH": {
      "nu-9-errors": "The rocket: how fast each error shrinks when n grows"
     }
    },
    {
     "h": "An initial value problem",
     "pts": [
      "Now the unknown is a <b>function</b> y, not a number. We know its slope at every point and one starting value: \\[\\frac{dy}{dx}=f(x,y),\\qquad y(x_0)=y_0\\] This is an <b>initial value problem</b>.",
      "The slide's algorithm writes it with t: \\[\\frac{dy}{dt}=f(t,y),\\quad a\\le t\\le b,\\quad y(a)=\\alpha\\] and approximates y at \\(N+1\\) equally spaced numbers in \\([a,b]\\). So \\(h=\\frac{b-a}{N}\\) ‡.",
      "Euler and Runge-Kutta solve only <b>first order</b> equations written in this form. <b>Rewrite first:</b> leave dy/dx alone on one side.",
      "<b>Book example:</b> \\(\\frac{dy}{dx}+2y=1.3e^{-x}\\), \\(y(0)=5\\) gives \\[f(x,y)=1.3e^{-x}-2y\\]",
      "<b>Book example:</b> \\(e^y\\frac{dy}{dx}+x^2y^2=2\\sin(3x)\\), \\(y(0)=5\\) gives \\[f(x,y)=\\frac{2\\sin(3x)-x^2y^2}{e^y}\\]",
      "All the methods walk in steps: from the known \\((x_n,y_n)\\) to \\(x_{n+1}=x_n+h\\) and a new \\(y_{n+1}\\). They differ only in <b>which slope</b> they use for the step."
     ]
    },
    {
     "h": "From the course book: Euler's method",
     "pts": [
      "<b>Euler's method</b> uses the slope at the <b>start</b> of the step for the whole step: \\[y_{n+1}=y_n+h\\,f(x_n,y_n)\\] It is also called the Euler-Cauchy method. It is in the book, not in the slides.",
      "<b>Where it comes from:</b> slope = rise / run, \\(\\frac{y_1-y_0}{x_1-x_0}=f(x_0,y_0)\\), and \\(x_1-x_0=h\\). In the figure the predicted \\(y_1\\) is on the tangent line, away from the true curve. It is also the first two terms of the Taylor series.",
      "<b>Book example 39.</b> A ball at 1200 K cools in air at 300 K: \\[\\frac{d\\theta}{dt}=-2.2067\\times10^{-12}(\\theta^4-81\\times10^8)\\] Find θ at \\(t=480\\) s with \\(h=240\\) s.",
      "Step 1: \\(f(0,1200)=-4.5579\\). \\[\\theta_1=1200-4.5579(240)=106.09\\] Step 2: \\(f(240,106.09)=0.017595\\). \\[\\theta_2=106.09+0.017595(240)=110.32\\text{ K}\\]",
      "The exact answer is 647.57 K, so Euler's method has <b>large errors</b> here. A smaller h helps (table): the error of one step goes with \\(h^2\\), but the total error goes with \\(h\\), so halving h roughly <b>halves</b> it.",
      "<b>Euler can also do an integral (example 40).</b> \\(\\int_5^86x^3dx\\) is \\(y(8)\\) for \\(y'=6x^3\\), \\(y(5)=0\\). With \\(h=1.5\\): \\[y_1=0+6(5)^3(1.5)=1125\\] \\[y_2=1125+6(6.5)^3(1.5)=3596.625\\] The exact value is 5206.5 ‡."
     ],
     "table": [
      [
       "Step size h",
       "Euler θ(480)",
       "Error \\(E_t\\)",
       "Relative error"
      ],
      [
       "480",
       "−987.81",
       "1635.4",
       "252.54%"
      ],
      [
       "240",
       "110.32",
       "537.26",
       "82.964%"
      ],
      [
       "120",
       "546.77",
       "100.80",
       "15.566%"
      ],
      [
       "60",
       "614.97",
       "32.607",
       "5.0352%"
      ],
      [
       "30",
       "632.77",
       "14.806",
       "2.2864%"
      ]
     ],
     "fig": [
      "nu-9-euler"
     ],
     "figAt": {
      "nu-9-euler": 1
     },
     "figH": {
      "nu-9-euler": "Euler's method: walk along the slope, step by step"
     }
    },
    {
     "h": "Runge-Kutta of order two (modified Euler)",
     "pts": [
      "<b>What the slide says:</b> Runge-Kutta methods have the high-order local truncation error of the Taylor methods, but <b>eliminate the need to compute and evaluate the derivatives</b> of \\(f(t,y)\\).",
      "The <b>modified Euler method</b> is a second order Runge-Kutta method. The methods can be extended to higher orders (the slide mentions eight and even tenth) by the same procedure. The slide says \"two step (second order)\": it means two slopes in one step ‡.",
      "<b>Derivation in one line:</b> assume \\(y_{n+1}=y_n+ak_1+bk_2\\) and choose the parameters \\(a,b,\\alpha,\\beta\\) so that it agrees with the Taylor series. The choice \\(a=b=\\frac12\\), \\(\\alpha=\\beta=1\\) gives the method below.",
      "<b>The method:</b> \\[y_{n+1}=y_n+\\frac12(k_1+k_2)\\] \\[k_1=hf(x_n,y_n)\\] \\[k_2=hf(x_n+h,\\ y_n+k_1)\\]",
      "<b>In words:</b> \\(k_1\\) is the change that Euler would make. \\(k_2\\) is the change with the slope at the <b>end</b> of the step. Take the average of the two.",
      "<b>Course book:</b> it calls this choice <b>Heun's method</b> and gives two others of order two: the <b>midpoint</b> method, \\(y_{n+1}=y_n+k_2\\) with \\(k_2\\) at the middle of the step, and <b>Ralston's</b> method, \\(y_{n+1}=y_n+\\frac13k_1+\\frac23k_2\\) with \\(k_2\\) at \\(\\frac34\\) of the step. The exam's order two is the \\(\\frac12(k_1+k_2)\\) one.",
      "<b>Careful:</b> the slides put h <b>inside</b> each k. The book writes k without h and multiplies by h at the end. The answer is the same; use the slides' form and do not multiply by h twice."
     ],
     "fig": [
      "nu-9-heun"
     ],
     "figAt": {
      "nu-9-heun": 4
     },
     "figH": {
      "nu-9-heun": "One step of order two: k₁, then k₂, then their average"
     }
    },
    {
     "h": "Runge-Kutta of order four",
     "pts": [
      "Runge-Kutta methods of order three are not generally used. The most common one in use is of <b>order four</b>.",
      "<b>The formula (asked in three finals):</b> \\[y_{n+1}=y_n+\\frac16(k_1+2k_2+2k_3+k_4)\\]",
      "<b>The four k's:</b> \\[k_1=hf(x_n,y_n)\\] \\[k_2=hf\\left(x_n+\\tfrac12h,\\ y_n+\\tfrac12k_1\\right)\\] \\[k_3=hf\\left(x_n+\\tfrac12h,\\ y_n+\\tfrac12k_2\\right)\\] \\[k_4=hf(x_n+h,\\ y_n+k_3)\\]",
      "<b>How to remember:</b> weights 1, 2, 2, 1; their sum is 6, so divide by 6. The two middle ones use half of h and half of the k before; the last uses full h and full \\(k_3\\).",
      "<b>Algorithm:</b> start at \\((a,\\alpha)\\) with \\(h=\\frac{b-a}N\\); in each step compute \\(k_1,k_2,k_3,k_4\\) in this order, then the new y, then \\(x+h\\); repeat N times ‡ (the slide states only the task, not the steps).",
      "<b>Link with Simpson (book):</b> if f depends only on x, then \\(k_2=k_3\\) and the formula becomes Simpson's 1/3 rule with weights 1, 4, 1."
     ],
     "table": [
      [
       "Name",
       "x used",
       "y used",
       "Weight"
      ],
      [
       "\\(k_1\\)",
       "\\(x_n\\)",
       "\\(y_n\\)",
       "1"
      ],
      [
       "\\(k_2\\)",
       "\\(x_n+\\frac h2\\)",
       "\\(y_n+\\frac{k_1}2\\)",
       "2"
      ],
      [
       "\\(k_3\\)",
       "\\(x_n+\\frac h2\\)",
       "\\(y_n+\\frac{k_2}2\\)",
       "2"
      ],
      [
       "\\(k_4\\)",
       "\\(x_n+h\\)",
       "\\(y_n+k_3\\)",
       "1"
      ]
     ],
     "fig": [
      "nu-9-rk4"
     ],
     "figAt": {
      "nu-9-rk4": 3
     },
     "figH": {
      "nu-9-rk4": "One step of order four: k₁, k₂, k₃, k₄ in turn"
     }
    },
    {
     "h": "Solved example: both orders",
     "pts": [
      "<b>Question (ours).</b> \\(\\frac{dy}{dx}=x+y\\), \\(y(0)=1\\), \\(h=0.1\\). Find \\(y(0.1)\\) and \\(y(0.2)\\).",
      "<b>Order two, step 1:</b> \\[k_1=0.1(0+1)=0.1\\] \\[k_2=0.1(0.1+1.1)=0.12\\] \\[y_1=1+\\tfrac12(0.1+0.12)=1.11\\]",
      "<b>Order two, step 2</b> from \\((0.1,\\,1.11)\\): \\[k_1=0.1(0.1+1.11)=0.121\\] \\[k_2=0.1(0.2+1.231)=0.1431\\] \\[y_2=1.11+\\tfrac12(0.2641)=1.24205\\]",
      "<b>Order four, step 1:</b> \\[k_1=0.1(0+1)=0.1\\] \\[k_2=0.1(0.05+1.05)=0.11\\] \\[k_3=0.1(0.05+1.055)=0.1105\\] \\[k_4=0.1(0.1+1.1105)=0.12105\\]",
      "Weighted sum: \\[0.1+0.22+0.221+0.12105=0.66205\\] \\[y_1=1+\\tfrac16(0.66205)=1.110342\\] Step 2 in the same way gives \\(y_2=1.242805\\).",
      "<b>Compare</b> with the exact solution \\(y=2e^x-x-1\\): order four agrees to about six decimals; Euler is the worst.",
      "<b>Section example</b> (the board, as copied in a class summary): find y at \\(x=0.02\\) for \\(y'=x^2+y\\), \\(y(0)=1\\), \\(h=0.01\\), by order two. \\[k_1=0.01(0+1)=0.01\\] \\[k_2=0.01(0.0001+1.01)=0.010101\\] \\[y_1=1.010051\\] Then \\(k_1=0.0101015\\), \\(k_2=0.0102055\\) and \\(y_2=1.020204\\). The board rounds to three decimals: 1.010 and 1.020."
     ],
     "table": [
      [
       "x",
       "Euler",
       "Order two",
       "Order four",
       "Exact"
      ],
      [
       "0.1",
       "1.1",
       "1.11",
       "1.110342",
       "1.110342"
      ],
      [
       "0.2",
       "1.22",
       "1.24205",
       "1.242805",
       "1.242806"
      ]
     ]
    },
    {
     "h": "Course book: the cooling ball by all the methods",
     "pts": [
      "The same ball as in Euler's method: \\(\\theta_0=1200\\), \\(h=240\\) s, exact \\(\\theta(480)=647.57\\) K. Here k is written the <b>book's way</b>, without h.",
      "<b>Order two (Heun), step 1:</b> \\(k_1=-4.5579\\), \\(k_2=0.017595\\). \\[\\theta_1=1200+\\tfrac12(-4.5403)(240)\\] \\[=655.16\\] <b>Step 2:</b> \\(k_1=-0.38869\\), \\(k_2=-0.20206\\), so \\(\\theta_2=584.27\\) K.",
      "<b>Order four, step 1:</b> \\(k_1=-4.5579\\), \\(k_2=-0.38347\\), \\(k_3=-3.8954\\), \\(k_4=0.0069750\\), so \\[\\theta_1=1200+(-2.1848)(240)=675.65\\] (In the sum the book prints 0.069750 for \\(k_4\\); 0.0069750 is right ‡.)",
      "<b>Order four, step 2:</b> \\(k_1=-0.44199\\), \\(k_2=-0.31372\\), \\(k_3=-0.34775\\), \\(k_4=-0.25351\\), so \\(\\theta_2=594.91\\) K.",
      "<b>What the table teaches:</b> a smaller h gives a better answer in every method, and at the same small h order four is by far the closest. With \\(h=480\\) all of them are bad.",
      "<b>Book slip ‡:</b> for \\(y'=e^{-2x}-3y\\), \\(y(0)=5\\), \\(h=0.2\\) its text calls 1.0930 \"Heun's\" value of \\(y(0.6)\\). Its own table is right: 1.0930 is the direct Taylor method, Heun gives 1.1013 (Euler 0.4955, exact 0.96239)."
     ],
     "table": [
      [
       "h",
       "Euler",
       "Order two (Heun)",
       "Order four"
      ],
      [
       "480",
       "−987.81",
       "−393.87",
       "−90.278"
      ],
      [
       "240",
       "110.32",
       "584.27",
       "594.91"
      ],
      [
       "120",
       "546.77",
       "651.35",
       "646.16"
      ],
      [
       "60",
       "614.97",
       "649.91",
       "647.54"
      ],
      [
       "30",
       "632.77",
       "648.21",
       "647.57"
      ]
     ],
     "fig": [
      "nu-9-ball"
     ],
     "figAt": {
      "nu-9-ball": 4
     },
     "figH": {
      "nu-9-ball": "The cooling ball by three methods: change h"
     }
    }
   ],
   "cards": [
    [
     "What does the definite integral from a to b mean on a graph?",
     "The area under the curve y = f(x) between x = a and x = b. If we find this area by other means, we have the value of the integral."
    ],
    [
     "Step size h (both rules)",
     "\\(h=\\frac{b-a}{n}\\), where n is the number of intervals."
    ],
    [
     "How many points do n intervals need?",
     "n + 1 points: \\(x_0=a,\\ x_1=a+h,\\ \\ldots,\\ x_n=b\\)."
    ],
    [
     "Trapezoidal rule with one strip",
     "\\(\\int_a^bf\\,dx\\approx\\frac{b-a}{2}[f(x_0)+f(x_1)]\\), with \\(x_0=a\\), \\(x_1=b\\)."
    ],
    [
     "Trapezoidal rule with n strips",
     "\\(\\frac h2[y_0+y_n+2(y_1+\\cdots+y_{n-1})]\\)"
    ],
    [
     "Simpson's rule",
     "\\(\\frac h3[(y_0+y_n)+4(y_1+y_3+\\cdots)+2(y_2+y_4+\\cdots)]\\)"
    ],
    [
     "Condition on n in Simpson's 1/3 rule",
     "n must be even, because each parabola covers two segments."
    ],
    [
     "Simpson weights for n = 4",
     "1, 4, 2, 4, 1"
    ],
    [
     "What replaces f(x) in each rule?",
     "Trapezoidal: a first order polynomial (straight line). Simpson: a second order polynomial (parabola)."
    ],
    [
     "Error of a numerical integral",
     "|exact value - approximate value|. The book's true error keeps the sign: true - approximate."
    ],
    [
     "For which polynomials is Simpson's rule exact?",
     "Degree 3 or less, because its error contains the fourth derivative ‡."
    ],
    [
     "Initial value problem",
     "\\(\\frac{dy}{dx}=f(x,y)\\) together with one known value \\(y(x_0)=y_0\\)."
    ],
    [
     "Euler's method",
     "\\(y_{n+1}=y_n+h\\,f(x_n,y_n)\\). It uses only the slope at the start of the step."
    ],
    [
     "Runge-Kutta of order two",
     "\\(y_{n+1}=y_n+\\frac12(k_1+k_2)\\)"
    ],
    [
     "k1 and k2 in order two",
     "\\(k_1=hf(x_n,y_n)\\), \\(k_2=hf(x_n+h,\\,y_n+k_1)\\)"
    ],
    [
     "Runge-Kutta of order four",
     "\\(y_{n+1}=y_n+\\frac16(k_1+2k_2+2k_3+k_4)\\)"
    ],
    [
     "k2 and k3 in order four",
     "\\(k_2=hf(x_n+\\frac h2,\\,y_n+\\frac{k_1}2)\\), \\(k_3=hf(x_n+\\frac h2,\\,y_n+\\frac{k_2}2)\\)"
    ],
    [
     "k4 in order four",
     "\\(k_4=hf(x_n+h,\\,y_n+k_3)\\)"
    ],
    [
     "Advantage of Runge-Kutta over Taylor methods",
     "The same high-order truncation error without computing the derivatives of f."
    ],
    [
     "Another name for the order two method",
     "The modified Euler method (the course book calls it Heun's method)."
    ]
   ],
   "qa": [
    [
     "Derive the trapezoidal rule with n subintervals.",
     "Divide [a, b] into n equal subintervals of length \\(h=\\frac{b-a}n\\) with the points \\(x_0=a, x_1, \\ldots, x_n=b\\) and let \\(y_i=f(x_i)\\). On each subinterval replace the curve by the straight line through its two end points. The areas of the trapezoids are \\(\\frac12(y_0+y_1)h\\), \\(\\frac12(y_1+y_2)h\\), \\(\\ldots\\), \\(\\frac12(y_{n-1}+y_n)h\\). Add them; each middle y appears twice: \\[\\int_a^bf\\,dx\\approx\\frac h2\\left[y_0+y_n+2(y_1+\\cdots+y_{n-1})\\right]\\] With \\(h=\\frac{b-a}n\\) the factor is \\(\\frac{b-a}{2n}\\)."
    ],
    [
     "Evaluate \\(\\int_0^1\\frac{dx}{1+x}\\) with n = 4 by the trapezoidal rule and by Simpson's rule, and find both errors.",
     "\\(h=\\frac{1-0}4=0.25\\). x: 0, 0.25, 0.5, 0.75, 1. y: 1, 0.8, 0.666667, 0.571429, 0.5. Trapezoidal rule: \\[T=\\tfrac{0.25}2[1.5+2(2.038095)]=0.697024\\] Simpson's rule (n is even): \\[S=\\tfrac{0.25}3[1.5+4(1.371429)+2(0.666667)]\\] \\[=0.693254\\] Exact: \\([\\ln(1+x)]_0^1=\\ln2=0.693147\\). Errors: \\(|0.693147-0.697024|=0.003877\\) and \\(|0.693147-0.693254|=0.000107\\)."
    ],
    [
     "Write Simpson's rule for n intervals. What is the condition on n, and why?",
     "\\[\\begin{aligned}S=\\tfrac h3[&(y_0+y_n)\\\\&+4(y_1+y_3+\\cdots)\\\\&+2(y_2+y_4+\\cdots)]\\end{aligned}\\] with \\(h=\\frac{b-a}n\\). n must be even: the rule passes a second order polynomial through three points, so each use covers two segments, and n segments must split into pairs. The last value \\(y_n\\) is an end value and is not multiplied by 2."
    ],
    [
     "A rocket covers the distance \\(x=\\int_8^{30}v\\,dt\\) with \\(v=2000\\ln\\left[\\frac{140000}{140000-2100t}\\right]-9.8t\\). Use Simpson's rule with 4 segments, then find the true error and the absolute relative true error (exact value 11061.34 m).",
     "\\(h=\\frac{30-8}4=5.5\\). f(8) = 177.27, f(13.5) = 320.25, f(19) = 484.75, f(24.5) = 676.05, f(30) = 901.67. \\[\\begin{aligned}x\\approx\\tfrac{5.5}3[&177.27+901.67\\\\&+4(320.25+676.05)\\\\&+2(484.75)]\\end{aligned}\\] This gives 11061.64 m with all the digits of f (11061.67 with these rounded values ‡). True error = 11061.34 - 11061.64 = -0.30 m. Absolute relative true error = (0.30 / 11061.34) x 100 = 0.0027%.",
     "Book Example 33"
    ],
    [
     "Find \\(\\int_5^86x^3dx\\) approximately by Euler's method with h = 1.5.",
     "Write the integral as the initial value problem \\(\\frac{dy}{dx}=6x^3,\\ y(5)=0\\); then y(8) is the integral. Step 1: \\(y_1=0+6(5)^3(1.5)=1125\\) at x = 6.5. Step 2: \\(y_2=1125+6(6.5)^3(1.5)=3596.625\\) at x = 8. So the integral is about 3596.625. The exact value is 5206.5 ‡, so the step is much too large.",
     "Book Example 40"
    ],
    [
     "Write the Runge-Kutta method of order four with all its k's, and explain each one.",
     "\\[y_{n+1}=y_n+\\frac16(k_1+2k_2+2k_3+k_4)\\] \\[k_1=hf(x_n,y_n)\\] \\[k_2=hf(x_n+\\tfrac h2,\\ y_n+\\tfrac{k_1}2)\\] \\[k_3=hf(x_n+\\tfrac h2,\\ y_n+\\tfrac{k_2}2)\\] \\[k_4=hf(x_n+h,\\ y_n+k_3)\\] k1 uses the slope at the start of the step, k2 and k3 use slopes at the middle, k4 uses the slope at the end. The weights 1, 2, 2, 1 add up to 6."
    ],
    [
     "Given y' = x + y, y(0) = 1, h = 0.1, find y(0.1) by Runge-Kutta of order two and of order four.",
     "Order two: k1 = 0.1(0 + 1) = 0.1, k2 = 0.1(0.1 + 1.1) = 0.12, y(0.1) = 1 + (0.1 + 0.12)/2 = 1.11. Order four: k1 = 0.1, k2 = 0.1(0.05 + 1.05) = 0.11, k3 = 0.1(0.05 + 1.055) = 0.1105, k4 = 0.1(0.1 + 1.1105) = 0.12105, so y(0.1) = 1 + (0.1 + 0.22 + 0.221 + 0.12105)/6 = 1.110342. The exact value is 1.110342."
    ],
    [
     "Compare Euler's method, Runge-Kutta of order two and of order four.",
     "Euler uses one slope, at the start of the step, so its error is large. Order two (modified Euler) averages two slopes, at the start and at the end. Order four uses four slopes (start, two at the middle, end) with weights 1, 2, 2, 1 over 6 and is the most accurate of the three for a small step. All three need only f(x, y) and one starting value, no derivatives of f, and all improve when h gets smaller."
    ]
   ],
   "quiz": [
    {
     "q": "In the lecture's example, the trapezoidal rule gives 2.34375 for \\(\\int_1^2x^2\\,dx\\). The exact value of this integral is",
     "o": [
      [
       "\\(\\frac83\\)",
       "This is \\(\\frac{2^3}3\\) only: the value at the lower limit, \\(\\frac13\\), was not subtracted."
      ],
      [
       "\\(\\frac73\\)",
       "Correct. \\(\\left[\\frac{x^3}3\\right]_1^2=\\frac83-\\frac13=\\frac73=2.33333\\), so the rule is about 0.0104 too big."
      ],
      [
       "3",
       "This is \\(2^2-1^2\\): the limits were put in \\(x^2\\) itself, without integrating."
      ],
      [
       "\\(\\frac52\\)",
       "This is the trapezoidal value with only one strip, \\(\\frac12(1+4)\\), not the exact value."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "The interval from 1 to 3 is divided into 5 equal parts. The step size h is",
     "o": [
      [
       "0.6",
       "This is \\(\\frac35\\): only the upper limit was divided by n; the lower limit 1 must be subtracted first."
      ],
      [
       "0.8",
       "This is \\(\\frac{1+3}5\\): the limits were added, but the length of the interval is their difference."
      ],
      [
       "0.4",
       "Correct. \\(h=\\frac{b-a}n=\\frac{3-1}5=0.4\\), giving the points 1, 1.4, 1.8, 2.2, 2.6, 3."
      ],
      [
       "2.5",
       "This is \\(\\frac5{3-1}\\), the fraction upside down. A part cannot be longer than the whole interval of length 2."
      ]
     ],
     "a": 2
    },
    {
     "q": "To use the trapezoidal rule with n = 6 intervals, how many values of y are needed?",
     "o": [
      [
       "5",
       "There are 5 middle values \\(y_1\\) to \\(y_5\\), but the two end values are needed too."
      ],
      [
       "6",
       "6 is the number of intervals; the points are the fence posts, one more than the gaps."
      ],
      [
       "12",
       "Each interval has two ends, but neighbouring intervals share a point, so they are not counted twice."
      ],
      [
       "7",
       "Correct. The values are \\(y_0,y_1,\\ldots,y_6\\), which is n + 1 = 7 values."
      ]
     ],
     "a": 3
    },
    {
     "q": "The values y = 2, 3, 5, 8 are given at x = 0, 0.5, 1, 1.5. The trapezoidal rule gives",
     "o": [
      [
       "6.5",
       "Correct. \\(h=0.5\\), so \\(\\frac{0.5}2[2+8+2(3+5)]=0.25(26)=6.5\\). Ends once, middle values twice."
      ],
      [
       "4.5",
       "This is 0.25(18): the middle values 3 and 5 were not multiplied by 2."
      ],
      [
       "13",
       "This is 0.5(26): the factor h was used instead of \\(\\frac h2\\)."
      ],
      [
       "9",
       "This is 0.25(36): the end values 2 and 8 were also doubled, but they are counted once."
      ]
     ],
     "a": 0
    },
    {
     "q": "The values y = 1, 3, 4, 6, 11 are given at x = 0, 1, 2, 3, 4. Simpson's rule gives",
     "o": [
      [
       "15.3333",
       "The weights 4 and 2 were swapped: \\(\\frac13[12+2(3+6)+4(4)]=\\frac{46}3\\). The odd values take 4."
      ],
      [
       "18.6667",
       "Correct. \\(\\frac13[1+11+4(3+6)+2(4)]=\\frac{56}3=18.6667\\). The odd values 3 and 6 take 4, the inner even value 4 takes 2."
      ],
      [
       "19",
       "This is the trapezoidal value, \\(\\frac12[12+2(13)]=19\\), not Simpson's."
      ],
      [
       "28",
       "This is \\(\\frac12(56)\\): the bracket is right, but the factor \\(\\frac h2\\) was used instead of \\(\\frac h3\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "For which number of intervals can Simpson's 1/3 rule <b>not</b> be used?",
     "o": [
      [
       "n = 6",
       "6 is even: three parabolas, each covering two intervals, so the rule works."
      ],
      [
       "n = 8",
       "8 is even, so the intervals split into four pairs and the rule works."
      ],
      [
       "n = 7",
       "Correct. 7 is odd: after three pairs one interval is left without a partner."
      ],
      [
       "n = 10",
       "10 is even, so the intervals split into five pairs and the rule works."
      ]
     ],
     "a": 2
    },
    {
     "q": "The weights of \\(y_0,y_1,\\ldots,y_6\\) in Simpson's rule are",
     "o": [
      [
       "1, 2, 2, 2, 2, 2, 1",
       "These are the weights of the trapezoidal rule, where every middle value is doubled."
      ],
      [
       "1, 2, 4, 2, 4, 2, 1",
       "The odd and even weights are swapped: \\(y_1,y_3,y_5\\) must take 4."
      ],
      [
       "1, 4, 1, 4, 1, 4, 1",
       "The inner even values end one pair and start the next, so they are counted twice, not once."
      ],
      [
       "1, 4, 2, 4, 2, 4, 1",
       "Correct. Ends 1, odd numbers 4, inner even numbers 2."
      ]
     ],
     "a": 3
    },
    {
     "q": "Simpson's 1/3 rule approximates the integrand on each pair of segments by",
     "o": [
      [
       "a constant",
       "A constant height gives rectangles, which is less accurate than both rules of this lecture."
      ],
      [
       "a second order polynomial",
       "Correct. A parabola passes through the three points of the pair."
      ],
      [
       "a first order polynomial",
       "A straight line between two points is the idea of the trapezoidal rule."
      ],
      [
       "a fourth order polynomial",
       "The number 4 is a weight in the formula and the order of a derivative in the error, not the degree used."
      ]
     ],
     "a": 1
    },
    {
     "q": "The trapezoidal rule can be used only when n is even.",
     "o": [
      [
       "True",
       "This is the condition of Simpson's rule. A trapezoid covers one interval, so any number of them is allowed."
      ],
      [
       "False",
       "Correct. Each trapezoid needs one interval only, so n can be odd or even; Simpson's rule is the one that needs even n."
      ]
     ],
     "a": 1
    },
    {
     "q": "The trapezoidal rule with n = 2 for \\(\\int_0^2x^3\\,dx\\) gives",
     "o": [
      [
       "5",
       "Correct. \\(h=1\\), y = 0, 1, 8, so \\(\\frac12[0+8+2(1)]=5\\). Only the middle value is doubled."
      ],
      [
       "4",
       "This is the exact value \\(\\frac{2^4}4\\) (Simpson's rule also gives it); the trapezoidal rule is 1 too big."
      ],
      [
       "4.5",
       "This is \\(\\frac12[0+8+1]\\): the middle value was not doubled."
      ],
      [
       "10",
       "The factor h = 1 was used instead of \\(\\frac h2=\\frac12\\), so the answer is doubled."
      ]
     ],
     "a": 0
    },
    {
     "q": "Simpson's rule with n = 2 for \\(\\int_1^3\\frac{dx}x\\) gives",
     "o": [
      [
       "1.0986",
       "This is the exact value \\(\\ln3\\), not the value of the rule."
      ],
      [
       "1.1667",
       "This is the trapezoidal value: \\(\\frac12[1+\\frac13+2(0.5)]\\), with weight 2 in the middle instead of 4."
      ],
      [
       "1.1111",
       "Correct. \\(h=1\\), y = 1, 0.5, 0.3333, so \\(\\frac13[1+0.3333+4(0.5)]=1.1111\\). The middle point is x = 2."
      ],
      [
       "1.6667",
       "The bracket 3.3333 is right but it was multiplied by \\(\\frac h2\\) instead of \\(\\frac h3\\)."
      ]
     ],
     "a": 2
    },
    {
     "q": "To solve \\(\\frac{dy}{dx}+3y=e^x\\) numerically, the function \\(f(x,y)\\) is",
     "o": [
      [
       "\\(e^x+3y\\)",
       "The term 3y moves to the other side, so its sign must change to minus."
      ],
      [
       "\\(e^x-3y\\)",
       "Correct. With dy/dx alone on the left side, \\(\\frac{dy}{dx}=e^x-3y\\)."
      ],
      [
       "\\(e^x\\)",
       "The term 3y was dropped; the slope of this equation depends on y as well."
      ],
      [
       "\\(\\frac{e^x}{3y}\\)",
       "3y is added to the derivative, not multiplied by it, so it is subtracted and not divided."
      ]
     ],
     "a": 1
    },
    {
     "q": "\\(y'=2x+y\\), \\(y(0)=1\\), \\(h=0.1\\). Euler's method gives \\(y(0.2)\\approx\\)",
     "o": [
      [
       "1.1",
       "This is \\(y(0.1)\\), the result after one step only; two steps are needed to reach 0.2."
      ],
      [
       "1.2",
       "The first slope, 1, was used in both steps; it must be computed again at (0.1, 1.1)."
      ],
      [
       "1.21",
       "In the second step x was left at 0: the slope is 2(0.1) + 1.1 = 1.3, not 1.1."
      ],
      [
       "1.23",
       "Correct. \\(y_1=1+0.1(1)=1.1\\); \\(y_2=1.1+0.1(0.2+1.1)=1.23\\). The slope is computed again at (0.1, 1.1)."
      ]
     ],
     "a": 3
    },
    {
     "q": "\\(y'=y-x\\), \\(y(0)=2\\), \\(h=0.1\\). Runge-Kutta of order two gives \\(y(0.1)=\\)",
     "o": [
      [
       "2.205",
       "Correct. \\(k_1=0.1(2)=0.2\\), \\(k_2=0.1(2.2-0.1)=0.21\\), \\(y_1=2+\\frac12(0.41)=2.205\\). The average of the two changes is added."
      ],
      [
       "2.2",
       "This is Euler's result, \\(2+k_1\\); the second slope was not used."
      ],
      [
       "2.41",
       "\\(k_1+k_2=0.41\\) was added without the factor \\(\\frac12\\), so the step is about twice too long."
      ],
      [
       "2.21",
       "Only \\(k_2\\) was added; the method takes the average of \\(k_1\\) and \\(k_2\\)."
      ]
     ],
     "a": 0
    },
    {
     "q": "In Runge-Kutta of order four, \\(k_3\\) equals",
     "o": [
      [
       "\\(hf\\left(x_n+\\frac h2,\\,y_n+\\frac{k_1}2\\right)\\)",
       "This is \\(k_2\\): it uses half of \\(k_1\\). \\(k_3\\) uses half of the newer value \\(k_2\\)."
      ],
      [
       "\\(hf(x_n+h,\\,y_n+k_2)\\)",
       "\\(k_3\\) is taken at the middle of the step with half of \\(k_2\\), not at the end with all of it."
      ],
      [
       "\\(hf\\left(x_n+\\frac h2,\\,y_n+\\frac{k_2}2\\right)\\)",
       "Correct. It is a second slope at the middle of the step, using half of \\(k_2\\)."
      ],
      [
       "\\(hf(x_n+h,\\,y_n+k_3)\\)",
       "This is \\(k_4\\); \\(k_3\\) cannot appear inside its own formula."
      ]
     ],
     "a": 2
    },
    {
     "q": "One step of order four starts at \\(y_n=1\\) and has \\(k_1=0.2\\), \\(k_2=0.24\\), \\(k_3=0.25\\), \\(k_4=0.3\\). Then \\(y_{n+1}\\approx\\)",
     "o": [
      [
       "1.2467",
       "Correct. \\(1+\\frac16(0.2+0.48+0.5+0.3)=1+\\frac{1.48}6=1.2467\\). The weights are 1, 2, 2, 1."
      ],
      [
       "1.2475",
       "This adds the plain average \\(\\frac{0.99}4\\); the two middle values must have weight 2 and the sum is divided by 6."
      ],
      [
       "1.1650",
       "The sum 0.99 was divided by 6 without doubling \\(k_2\\) and \\(k_3\\)."
      ],
      [
       "2.4800",
       "The weighted sum 1.48 was added without dividing by 6."
      ]
     ],
     "a": 0
    },
    {
     "q": "Euler's method can be considered the Runge-Kutta method of first order.",
     "o": [
      [
       "True",
       "Correct. The course book says it: it keeps the first two terms of the Taylor series and uses one slope."
      ],
      [
       "False",
       "The course book calls Euler's method the Runge-Kutta first order method: one slope and the first two Taylor terms."
      ]
     ],
     "a": 0,
     "src": "Book"
    },
    {
     "q": "The main advantage of Runge-Kutta methods over Taylor methods is that they",
     "o": [
      [
       "give the exact solution",
       "They are approximations with a truncation error, just as the Taylor methods are."
      ],
      [
       "need no starting value",
       "Every step starts from a known \\(y_n\\), so \\(y(x_0)=y_0\\) must be given."
      ],
      [
       "work with any step size without error",
       "The error grows with h: in the book's example h = 480 gives useless answers in every method."
      ],
      [
       "do not need the derivatives of \\(f\\)",
       "Correct. They keep the high-order error of Taylor methods but only evaluate f itself."
      ]
     ],
     "a": 3
    },
    {
     "q": "The Runge-Kutta method of order four is",
     "o": [
      [
       "\\(y_{n+1}=y_0+\\frac16+y_n\\)",
       "There is no k in it, so the slope \\(f(x,y)\\) is never used; it only adds the constant \\(\\frac16\\)."
      ],
      [
       "\\(y_{n+1}=y_n+\\frac16(k_1+2k_2+k_3)\\)",
       "Correct. This is the intended choice, but <b>no option is exact</b>. It is the only option with \\(y_n\\) and the factor \\(\\frac16\\) of order four, so it is the intended answer. The print is wrong: the full formula is \\(y_n+\\frac16(k_1+2k_2+2k_3+k_4)\\), with four slopes. (L9, Fourth order Runge-Kutta method)"
      ],
      [
       "\\(y_{n+1}=y_n+\\frac12(k_1+k_2)\\)",
       "This is the method of order <b>two</b>: it averages only two slopes."
      ],
      [
       "\\(y_{n+1}=y_0+\\frac12(k_1+k_2)\\)",
       "It has only two slopes, and it always starts from \\(y_0\\) instead of the current value \\(y_n\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "The value of h in \\(\\int_{0.2}^{1.0}\\sqrt{1+x^3}\\,dx\\), using 8 intervals, is",
     "o": [
      [
       "\\(h=0.2\\)",
       "With h = 0.2 the interval of length 0.8 would be cut into 4 parts, not 8."
      ],
      [
       "\\(h=0.1\\)",
       "Correct. \\(h=\\frac{b-a}{n}=\\frac{1.0-0.2}{8}=0.1\\). The function under the integral is not needed. (L9, Step size)"
      ],
      [
       "\\(h=0.4\\)",
       "With h = 0.4 the interval of length 0.8 would be cut into 2 parts, not 8."
      ],
      [
       "\\(h=0.3\\)",
       "With h = 0.3 the interval of length 0.8 would be cut into about 2.7 parts, not 8."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24, Exam 2021/22"
    },
    {
     "q": "The Runge-Kutta method of order two is",
     "o": [
      [
       "\\(y_{n+1}=y_n+\\frac12(k_1+k_2)\\)",
       "Correct. Order two uses the average of two slopes: \\(k_1\\) at the start and \\(k_2\\) at the end of the step. (L9, Runge-Kutta of order two)"
      ],
      [
       "\\(y_n=3x+2\\)",
       "This is just a straight line; it has no step h, no slopes k and no previous value \\(y_n\\) to start from."
      ],
      [
       "\\(y_n=x-4\\)",
       "This is just a straight line; it has no step h, no slopes k and no previous value \\(y_n\\) to start from."
      ],
      [
       "\\(y_n=4x+1\\)",
       "This is just a straight line; it has no step h, no slopes k and no previous value \\(y_n\\) to start from."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Version 1, Exam 2021/22"
    },
    {
     "q": "The value of the integration by the trapezoidal rule with n = 4 for \\(\\int_1^2x^2\\,dx\\) is",
     "o": [
      [
       "3.465",
       "The function is at most 4 only at the right end; the average height on [1, 2] is near 2.33, so 3.465 is far too large."
      ],
      [
       "4.536",
       "The interval has length 1 and the function never passes 4, so the area cannot be more than 4."
      ],
      [
       "2.34375",
       "Correct. \\(h=0.25\\) and y is 1, 1.5625, 2.25, 3.0625, 4. \\(T=\\frac{0.25}{2}[1+4+2(6.875)]=2.34375\\). (L9, the example of the trapezoidal rule)"
      ],
      [
       "1.489",
       "The function is at least 1 and mostly above 2; the exact area is 2.3333, so 1.489 is too small."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23 Version 1"
    },
    {
     "q": "The Runge-Kutta method of order four is",
     "o": [
      [
       "\\(y_{n+1}=y_0+\\frac16+y_n\\)",
       "There is no k in it, so the slope \\(f(x,y)\\) is never used; it only adds the constant \\(\\frac16\\)."
      ],
      [
       "\\(y_{n+1}=y_n+\\frac16(k_1+2k_2+2k_3+k_4)\\)",
       "Correct. Order four uses four slopes with the weights 1, 2, 2, 1 divided by 6. (L9, Fourth order Runge-Kutta method)"
      ],
      [
       "\\(y_{n+1}=y_n+\\frac12(k_1+k_2)\\)",
       "This is the method of order <b>two</b>: it averages only two slopes."
      ],
      [
       "\\(y_{n+1}=y_n+5(k_1+3k_2)\\)",
       "The weights 5 and 15 do not add up to 1, so the step would be twenty times too long."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Version 1, Exam 2021/22"
    },
    {
     "q": "The numerical method for approximating a definite integral by using the trapezoidal rule is",
     "o": [
      [
       "\\(\\int_a^bf(x)\\,dx=\\frac{b-a}{2}[f(x_0)+f(x_1)]\\)",
       "Correct. This is the rule with one strip: \\(x_0=a\\), \\(x_1=b\\), and the area of a trapezium is half the width times the sum of the two parallel sides. (L9, Trapezoidal rule)"
      ],
      [
       "\\(\\int_a^bf(y)\\,dy\\)",
       "This is only the integral itself with another letter; nothing is approximated."
      ],
      [
       "\\(\\frac{a-b}{2}[f(a)-f(b)]\\)",
       "Both signs are wrong: a trapezium adds its two parallel sides, and its width is b - a."
      ]
     ],
     "a": 0,
     "src": "Exam 2020/21"
    },
    {
     "q": "Simpson's rule for \\(\\int_a^bf(x)\\,dx\\) is",
     "o": [
      [
       "\\(\\frac h3\\left[(y_0+y_n)+4y_{odd}+2y_{even}\\right]\\)",
       "Correct. The ends are taken once, the odd values \\(y_1,y_3,\\ldots\\) four times and the inner even values \\(y_2,y_4,\\ldots\\) twice; n must be even. (L9, Simpson's rule)"
      ],
      [
       "\\(\\frac h2\\left[y_0+y_n\\right]\\)",
       "\\(\\frac h2\\) belongs to the trapezoidal rule, and all the middle values are missing here."
      ],
      [
       "\\(\\frac h3\\left[y_3+y_4\\right]\\)",
       "It uses only two values of the table and has no weights 4 and 2."
      ]
     ],
     "a": 0,
     "src": "Exam 2020/21"
    },
    {
     "q": "The value of h in Simpson's rule and the trapezoidal rule is",
     "o": [
      [
       "\\(h=\\frac{b-a}{2}\\)",
       "This is right only when n = 2; the rule must work for any number of intervals."
      ],
      [
       "\\(h=\\frac{b-a}{3}\\)",
       "The 3 comes from the factor \\(\\frac h3\\) in Simpson's rule, not from h itself."
      ],
      [
       "\\(h=\\frac{b-a}{n}\\)",
       "Correct. The interval [a, b] is cut into n equal parts, so each part has the width \\(\\frac{b-a}{n}\\). (L9, Step size h)"
      ]
     ],
     "a": 2,
     "src": "Exam 2020/21"
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam 2025/2026",
   "meta": "Final exam · 2 hours · 60 marks · BS206 · Dr. Shereen Magdy, Dr. Marwa Yahya",
   "note": "Transcribed from two clear photos of all 4 printed pages. There is no official key and no mark on the paper; every answer is solved from the lectures and checked by computer. The paper writes the iteration as a plain superscript (x with 1 above it means iteration 1); here it is written in brackets. Question 1 item 8 prints 4.861 where the calculation gives 4.816 (see its answer). Question 2 b gives no interval for the bisection.",
   "sections": [
    {
     "title": "Question 1 · Multiple choice",
     "marks": "30 marks",
     "items": [
      {
       "type": "mcq",
       "q": "If \\(x_n\\) is the nth iterate, then the Newton-Raphson formula is",
       "o": [
        "\\(x_{n+1}=x_n+\\frac{f(x_{n+1})}{f'(x_{n+1})}\\)",
        "\\(x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\)",
        "\\(x_{n+1}=x_{n-1}-\\frac{f(x_{n+1})}{f'(x_{n+1})}\\)",
        "\\(x_{n+1}=x_n+\\frac{f(x_n)}{f'(x_n)}\\)"
       ],
       "a": 1,
       "why": "Correct. It is Newton's formula from the Taylor series: from the current value subtract f over its derivative. (L4, Newton-Raphson formula)",
       "ow": [
        "Two faults: the sign must be minus, and the right side uses \\(x_{n+1}\\), the value we are still looking for.",
        null,
        "It starts from \\(x_{n-1}\\) and puts the unknown \\(x_{n+1}\\) on the right side; the step must use only the current value \\(x_n\\).",
        "Only the sign is wrong: with a plus the tangent step moves away from the root instead of towards it."
       ]
      },
      {
       "type": "mcq",
       "q": "Which iterative method is considered an improvement over the Jacobi method?",
       "o": [
        "Newton method",
        "Gauss-Seidel method",
        "Conjugate gradient method",
        "Lagrange method"
       ],
       "a": 1,
       "why": "Correct. Gauss-Seidel is Jacobi with one change: each new value is used at once in the next equation, so it usually needs fewer iterations. (L3, The idea)",
       "ow": [
        "Newton's method finds a root of a non-linear equation f(x) = 0; Jacobi solves a linear system.",
        null,
        "It also solves linear systems, but it is a different idea, not Jacobi with a change, and it is not in this course ‡.",
        "Lagrange builds an interpolating polynomial through given points; it does not solve a system."
       ]
      },
      {
       "type": "mcq",
       "q": "The first root of the equation \\(x^2-8x+11=0\\), when \\(x_0=6\\), is",
       "o": [
        "\\(x_1=6.25,\\ x_2=6.236,\\ x_3=6.2360\\)",
        "\\(x_1=2.65,\\ x_2=3.56,\\ x_3=1.67\\)",
        "\\(x_1=1.56,\\ x_2=1.87,\\ x_3=2.5\\)",
        "\\(x_1=1.37,\\ x_2=2.01,\\ x_3=2.34\\)"
       ],
       "a": 0,
       "why": "Correct. \\(f'(x)=2x-8\\). \\(x_1=6-\\frac{-1}{4}=6.25\\), then \\(x_2=6.25-\\frac{0.0625}{4.5}=6.2361\\) and \\(x_3=6.2361\\). The exact root is \\(4+\\sqrt5=6.23607\\). (L4, Newton-Raphson formula)",
       "ow": [
        null,
        "The first step already fails: from \\(x_0=6\\) the formula gives 6.25, not 2.65, and these values do not settle.",
        "They keep growing and none of them makes \\(x^2-8x+11\\) zero; at 2.5 the value is -2.75.",
        "The second root, 1.764, lies in that area, but starting from 6 the method goes to 6.236, and these numbers do not settle on 1.764 either."
       ]
      },
      {
       "type": "mcq",
       "q": "The value of (h) in the Newton forward formula is",
       "o": [
        "\\(x_1-x_0\\)",
        "\\(x_2-x_0\\)",
        "\\(x_3-x_4\\)",
        "\\(x-x_5\\)"
       ],
       "a": 0,
       "why": "Correct. h is the equal spacing of the table: any value of x minus the one just before it, such as \\(x_1-x_0\\). (L7, Newton's forward formula)",
       "ow": [
        null,
        "\\(x_2-x_0\\) covers two steps of the table, not one, so it equals 2h.",
        "The order is reversed: later minus earlier is h, so this one equals -h.",
        "x is the point we are asked about, not a table value, so this difference changes with the question."
       ]
      },
      {
       "type": "mcq",
       "q": "In Newton's forward formula \\(p=\\frac{x-x_0}{h}\\), the value of \\(x_1\\) is",
       "o": [
        "\\(x_1=x_0\\)",
        "\\(x_1=x_0+h\\)",
        "\\(x_1=x_0-h\\)",
        "\\(x_1=x-h\\)"
       ],
       "a": 1,
       "why": "Correct. The values of x are equally spaced: \\(x_i=x_0+ih\\). For i = 1 this is \\(x_1=x_0+h\\), and there p = 1. (L7, Newton's forward formula)",
       "ow": [
        "Then h would be 0 and the table would have the same x twice.",
        null,
        "That is one step <b>before</b> the first value, outside the table; there p = -1.",
        "x is the point we are asked about, so x - h changes with the question and is not a fixed table value."
       ]
      },
      {
       "type": "mcq",
       "q": "The first iteration of the Gauss-Seidel method for \\(x_1\\) in the following linear system, using \\(x^{(0)}=0\\):\\[10x_1-x_2=9\\]\\[-x_1+10x_2-2x_3=7\\]\\[-2x_2+10x_3=6\\]\\(x_1^{(1)}=\\)",
       "o": [
        "0.05",
        "0.9",
        "0.55",
        "0.76"
       ],
       "a": 1,
       "why": "Correct. \\(x_1^{(1)}=\\frac{1}{10}[9+x_2^{(0)}]=\\frac{9+0}{10}=0.9\\). For \\(x_1\\) the first iteration is the same in Jacobi and Gauss-Seidel. (L3, Gauss-Seidel formula)",
       "ow": [
        "With \\(x_2=0\\) the first equation is \\(10x_1=9\\); 0.05 would need 0.5 on the right side.",
        null,
        "Put it back: \\(10(0.55)=5.5\\), but the first equation needs 9 when \\(x_2=0\\).",
        "0.758, about 0.76, is \\(x_3^{(1)}\\) of the same system; the question asks for \\(x_1^{(1)}\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The first iteration of the Jacobi formula for \\(x_3\\) in the system (start from zero):\\[4x_1-x_2=3\\]\\[-x_1+4x_2-x_3=2\\]\\[-x_2+4x_3=3\\]",
       "o": [
        "0.8",
        "0.75",
        "0.5",
        "0.9"
       ],
       "a": 1,
       "why": "Correct. \\(x_3^{(1)}=\\frac14[3+x_2^{(0)}]=\\frac34=0.75\\). Jacobi puts only old values (here zeros) on the right side. (L2, Jacobi formula)",
       "ow": [
        "It would need \\(4x_3=3.2\\), but with \\(x_2=0\\) the third equation says \\(4x_3=3\\).",
        null,
        "0.5 is \\(x_2^{(1)}=\\frac24\\), from the second equation, not \\(x_3\\).",
        "It would need \\(4x_3=3.6\\), but with \\(x_2=0\\) the third equation says \\(4x_3=3\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The first iteration of the Gauss-Seidel method for the following linear system, using \\(x^{(0)}=0\\), is\\[10x_1+x_2+2x_3=44\\]\\[2x_1+10x_2+x_3=51\\]\\[x_1+2x_2+10x_3=61\\]",
       "o": [
        "\\(x_1=4.4,\\ x_2=4.22,\\ x_3=4.861\\)",
        "\\(x_1=0.444,\\ x_2=0.1111,\\ x_3=0.555\\)",
        "\\(x_1=0.895,\\ x_2=0.342,\\ x_3=0.761\\)",
        "\\(x_1=0.345,\\ x_2=0.342,\\ x_3=0.723\\)"
       ],
       "a": 0,
       "why": "Correct. \\(x_1=\\frac{44}{10}=4.4\\), \\(x_2=\\frac{51-2(4.4)}{10}=4.22\\), \\(x_3=\\frac{61-4.4-2(4.22)}{10}=4.816\\). The paper prints 4.861: two digits are swapped, and this is still the only possible option. (L3, Gauss-Seidel formula)",
       "ow": [
        null,
        "\\(x_1\\) must be \\(\\frac{44}{10}=4.4\\); this value is about ten times too small.",
        "The first equation gives \\(x_1=4.4\\) when the others are zero, so 0.895 is wrong from the start.",
        "All three are far too small: with zeros the right sides 44, 51, 61 over 10 are above 4."
       ]
      },
      {
       "type": "mcq",
       "q": "If we have the exact solution = 4.567 and the numerical solution = 3.476, then the error is",
       "o": [
        "1.091",
        "1.000",
        "2.666",
        "5"
       ],
       "a": 0,
       "why": "Correct. \\(\\delta=|x-x_a|=|4.567-3.476|=1.091\\): subtract, then drop the sign. (L1, Absolute error)",
       "ow": [
        null,
        "It is the difference of the whole parts 4 - 3 only; the decimals 0.567 and 0.476 were ignored.",
        "3.476 + 2.666 = 6.142, not 4.567, so this cannot be the difference.",
        "The error would be larger than the exact value itself; the two numbers are only about 1 apart."
       ]
      },
      {
       "type": "mcq",
       "q": "The second iteration of the Gauss-Seidel method for \\(x_2\\) in the linear system, using \\(x^{(0)}=0\\), is",
       "o": [
        "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[b_2-a_{21}x_1^{(2)}-a_{23}x_3^{(1)}\\right]\\)",
        "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[b_2-a_{21}x_1^{(2)}\\right]\\)",
        "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[a_{21}x_1^{(2)}-a_{23}x_3^{(1)}\\right]\\)",
        "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[b_2-a_{22}x_1^{(2)}\\right]\\)"
       ],
       "a": 0,
       "why": "Correct. Row 2 is solved for \\(x_2\\) with the newest values: \\(x_1\\) was already found in iteration 2, while \\(x_3\\) is still from iteration 1. (L3, Gauss-Seidel formula)",
       "ow": [
        null,
        "The \\(x_3\\) term is missing. It is zero only in the first iteration; in the second, \\(x_3^{(1)}\\) is known.",
        "The right side \\(b_2\\) is missing, and the \\(x_1\\) term must be subtracted.",
        "\\(a_{22}\\) multiplies \\(x_2\\), not \\(x_1\\); the coefficient of \\(x_1\\) in row 2 is \\(a_{21}\\), and the \\(x_3\\) term is missing."
       ]
      },
      {
       "type": "mcq",
       "q": "The linear Lagrange interpolating polynomial through \\((x_0,y_0)\\) and \\((x_1,y_1)\\) is",
       "o": [
        "\\(p(x)=\\frac{x-x_1}{x_0-x_1}f(x_0)+\\frac{x-x_0}{x_1-x_0}f(x_1)\\)",
        "\\(p(x)=\\frac{x-x_0}{x-x_1}+\\frac{x-x_1}{x-x_2}\\)",
        "\\(p(x)=\\frac{x-x_2}{x-x_1}\\)",
        "\\(p(x)=\\frac{x}{x_1}x_0+\\frac{x_2}{x_1}x\\)"
       ],
       "a": 0,
       "why": "Correct. Each fraction is 1 at its own node and 0 at the other one, so the polynomial gives \\(f(x_0)\\) at \\(x_0\\) and \\(f(x_1)\\) at \\(x_1\\). (L8, Linear Lagrange polynomial)",
       "ow": [
        null,
        "x is in the denominators, so this is not a polynomial; it also uses \\(x_2\\) and never uses the y values.",
        "It has x in the denominator and a third node \\(x_2\\) that is not given, and the function values are missing.",
        "At \\(x=x_0\\) it does not give \\(y_0\\); there is no function value in it at all."
       ]
      },
      {
       "type": "mcq",
       "q": "The linear Lagrange interpolating polynomial that passes through the points (2, 4) and (5, 1) is",
       "o": [
        "\\(p(x)=x+5\\)",
        "\\(p(x)=-x+6\\)",
        "\\(p(x)=x+1\\)",
        "\\(p(x)=x+2\\)"
       ],
       "a": 1,
       "why": "Correct. \\(p(x)=\\frac{x-5}{2-5}(4)+\\frac{x-2}{5-2}(1)\\) \\(=-\\frac43(x-5)+\\frac13(x-2)=-x+6\\). Check: it gives 4 at 2 and 1 at 5. (L8, the same example is solved on the slide)",
       "ow": [
        "Test the points: at \\(x=2\\) it gives 7 and at \\(x=5\\) it gives 10; the line must give 4 and 1.",
        null,
        "Test the points: at \\(x=2\\) it gives 3 and at \\(x=5\\) it gives 6; the line must give 4 and 1.",
        "Test the points: at \\(x=2\\) it gives 4 and at \\(x=5\\) it gives 7; the line must give 4 and 1."
       ]
      },
      {
       "type": "mcq",
       "q": "The second iteration of the Jacobi formula for \\(x_2\\) in the system is",
       "o": [
        "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[b_2-a_{21}x_1^{(1)}-a_{23}x_3^{(1)}\\right]\\)",
        "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[b_2\\right]\\)",
        "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[b_2-a_{21}x_1^{(1)}\\right]\\)",
        "\\(x_2^{(2)}=\\frac{1}{a_{22}}\\left[b_2+1\\right]\\)"
       ],
       "a": 0,
       "why": "Correct. Jacobi solves row 2 for \\(x_2\\) and puts the values of iteration 1 for <b>both</b> \\(x_1\\) and \\(x_3\\). (L2, Jacobi formula)",
       "ow": [
        null,
        "This is the <b>first</b> iteration from a zero start, where both other unknowns are 0.",
        "The term \\(a_{23}x_3^{(1)}\\) is missing; every other unknown of the row must be moved to the right side.",
        "The +1 has no source: the values \\(x_1^{(1)}\\) and \\(x_3^{(1)}\\) must appear with their coefficients."
       ]
      },
      {
       "type": "mcq",
       "q": "The absolute error, δ, is the magnitude of the error:",
       "o": [
        "\\(\\delta=|x-x_a|\\)",
        "\\(\\partial=s\\)",
        "\\(x_{n-1}\\)",
        "x+1"
       ],
       "a": 0,
       "why": "Correct. The absolute error is the size of the difference between the true value x and the approximate value \\(x_a\\), without a sign. (L1, Absolute error)",
       "ow": [
        null,
        "It only names one symbol by another; it does not compare the true value with the approximate one.",
        "\\(x_{n-1}\\) is the previous iterate of a method, a value and not a difference between two values.",
        "Adding 1 to the true value measures nothing; the approximate value \\(x_a\\) does not appear."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the main purpose of the Jacobi method?",
       "o": [
        "Solving non-linear equations",
        "Solving a system of linear equations",
        "Finding eigenvalues of a matrix",
        "Finding the integration"
       ],
       "a": 1,
       "why": "Correct. Jacobi is an iterative method for a linear system Ax = b: solve each equation for its diagonal unknown and repeat. (L2, Jacobi iterative method)",
       "ow": [
        "That is the job of Newton-Raphson, bisection and fixed point iteration (Lectures 4 to 6).",
        null,
        "There is another method with a similar name for eigenvalues ‡, but the Jacobi method of this course finds x in Ax = b.",
        "Integrals are found with the trapezoidal rule and Simpson's rule (Lecture 9)."
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Essay",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Find f(22) by using the Newton forward formula.<br>x: 20, 25, 30, 35, 40, 45<br>F(x): 354, 332, 291, 260, 231, 204",
       "ans": "The spacing is h = 5 and 22 is near the start of the table, so the forward formula fits. First the difference table (each entry is the value below minus the value above).\\[\\begin{array}{r|r|r|r|r|r}y&\\Delta&\\Delta^2&\\Delta^3&\\Delta^4&\\Delta^5\\\\ \\hline 354&-22&-19&29&-37&45\\\\332&-41&10&-8&8\\\\291&-31&2&0\\\\260&-29&2\\\\231&-27\\\\204\\end{array}\\]Use the top row.\\[p=\\frac{x-x_0}{h}=\\frac{22-20}{5}=0.4\\]\\[y=y_0+p\\Delta y_0+\\frac{p(p-1)}{2!}\\Delta^2y_0+\\cdots\\]\\[p\\Delta y_0=0.4(-22)=-8.8\\]\\[\\frac{0.4(-0.6)}{2}(-19)=2.28\\]\\[\\frac{0.4(-0.6)(-1.6)}{6}(29)=1.856\\]\\[\\frac{0.4(-0.6)(-1.6)(-2.6)}{24}(-37)=1.5392\\]\\[\\frac{0.4(-0.6)(-1.6)(-2.6)(-3.6)}{120}(45)=1.34784\\]\\[f(22)=354-8.8+2.28+1.856\\]\\[+1.5392+1.34784=352.22304\\]So f(22) ≈ <b>352.223</b>. It lies between 354 and 332, as it should. (L7, Newton's forward formula)"
      },
      {
       "type": "written",
       "q": "b) Find the first three iterations of \\(f(x)=x^3-x-1\\) by using the bisection method.",
       "ans": "No interval is given, so find one with a sign table.\\[f(x)=x^3-x-1\\]\\[f(0)=-1,\\quad f(1)=-1,\\quad f(2)=5\\]The sign changes between 1 and 2, so the root is in [1, 2]. Each step takes the middle and keeps the half where the sign changes.<br><b>Iteration 1.</b>\\[x_0=\\frac{1+2}{2}=1.5,\\quad f(1.5)=0.875\\gt 0\\]f(1) is negative, so the root is in [1, 1.5].<br><b>Iteration 2.</b>\\[x_1=\\frac{1+1.5}{2}=1.25,\\quad f(1.25)=-0.2969\\lt 0\\]The root is in [1.25, 1.5].<br><b>Iteration 3.</b>\\[x_2=\\frac{1.25+1.5}{2}=1.375,\\quad f(1.375)=0.2246\\gt 0\\]The root is in [1.25, 1.375]. The three iterations are <b>1.5, 1.25, 1.375</b> (the true root is 1.3247). (L5, Simple steps of the bisection method)"
      }
     ]
    },
    {
     "title": "Question 3 · Essay",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "Evaluate \\(\\int_0^1x^3\\,dx\\) approximately, using<br>(i) the trapezoidal rule with n = 4<br>(ii) Simpson's rule<br>(iii) Find the error.",
       "ans": "\\[h=\\frac{b-a}{n}=\\frac{1-0}{4}=0.25\\]x: 0, 0.25, 0.5, 0.75, 1<br>y: 0, 0.015625, 0.125, 0.421875, 1<br><b>(i) Trapezoidal rule.</b>\\[T=\\frac h2\\left[y_0+y_4+2(y_1+y_2+y_3)\\right]\\]\\[=\\frac{0.25}{2}\\left[0+1+2(0.5625)\\right]\\]\\[=0.125(2.125)=0.265625\\]<b>(ii) Simpson's rule</b> (n = 4 is even, so it is allowed).\\[S=\\frac h3\\left[y_0+y_4+4(y_1+y_3)+2y_2\\right]\\]\\[=\\frac{0.25}{3}\\left[1+4(0.4375)+2(0.125)\\right]\\]\\[=\\frac{0.25}{3}(3)=0.25\\]<b>(iii) Error.</b> The exact value is\\[I=\\int_0^1x^3\\,dx=\\left[\\frac{x^4}{4}\\right]_0^1=0.25\\]Error of the trapezoidal rule: \\(|0.25-0.265625|=0.015625\\).<br>Error of Simpson's rule: \\(|0.25-0.25|=0\\). Simpson's rule is exact for polynomials up to degree 3 ‡. (L9, Trapezoidal rule and Simpson's rule)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024",
   "meta": "Final exam · 2 hours · 60 marks · BS206 · Dr. Shereen Magdy, Dr. Marwa Yahya",
   "note": "Transcribed from two photos of all 4 printed pages. There is no official key: a student marked a choice for each item in pen, and all of those marks agree with our answers. Every answer is solved from the lectures and checked by computer. Question 1 item 2 has a misprint: no option is the full Runge-Kutta formula of order four (see its answer). In item 16 the letter a is missing in print. In item 18 the first subscript of option a is blurry and is read as 3. The points of item 19 are printed (2.4) and (5.1) and mean (2, 4) and (5, 1). Question 2 b gives no interval, and Simpson's rule in Question 3 has no n of its own, so n = 4 is used.",
   "sections": [
    {
     "title": "Question 1 · Multiple choice",
     "marks": "20 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The Newton forward interpolation formula is",
       "o": [
        "\\(f(x)=y_0+p\\Delta y_0+\\frac{p(p-1)}{2!}\\Delta^2y_0+\\cdots\\)",
        "\\(f(x)=2x+p\\Delta y_0+p(p+1)+\\cdots\\)",
        "\\(f(x)=y_0+y_1+2x\\)",
        "\\(f(x)=y_0+2y_1+x\\)"
       ],
       "a": 0,
       "why": "Correct. Start at \\(y_0\\), then p times the first forward difference, then \\(\\frac{p(p-1)}{2!}\\) times the second, and so on. (L7, Newton's forward formula)",
       "ow": [
        null,
        "It starts with 2x in place of \\(y_0\\), and the second term has no \\(\\Delta^2y_0\\) and no 2!.",
        "At \\(x=x_0\\) we have p = 0 and must get \\(y_0\\); here we get \\(y_0+y_1+2x_0\\). There are no differences in it.",
        "At \\(x=x_0\\) the formula must return \\(y_0\\) alone; this one adds \\(2y_1+x_0\\) and has no differences."
       ],
       "key": "A student's pen mark is on a."
      },
      {
       "type": "mcq",
       "q": "The Runge-Kutta method of order four is",
       "o": [
        "\\(y_{n+1}=y_0+\\frac16+y_n\\)",
        "\\(y_{n+1}=y_n+\\frac16(k_1+2k_2+k_3)\\)",
        "\\(y_{n+1}=y_n+\\frac12(k_1+k_2)\\)",
        "\\(y_{n+1}=y_0+\\frac12(k_1+k_2)\\)"
       ],
       "a": 1,
       "why": "Correct. This is the intended choice, but <b>no option is exact</b>. It is the only option with \\(y_n\\) and the factor \\(\\frac16\\) of order four, so it is the intended answer. The print is wrong: the full formula is \\(y_n+\\frac16(k_1+2k_2+2k_3+k_4)\\), with four slopes. (L9, Fourth order Runge-Kutta method)",
       "ow": [
        "There is no k in it, so the slope \\(f(x,y)\\) is never used; it only adds the constant \\(\\frac16\\).",
        null,
        "This is the method of order <b>two</b>: it averages only two slopes.",
        "It has only two slopes, and it always starts from \\(y_0\\) instead of the current value \\(y_n\\)."
       ],
       "key": "A student's pen mark is on b."
      },
      {
       "type": "mcq",
       "q": "Which of the following symbols is called the backward difference operator?",
       "o": [
        "\\(\\Delta\\)",
        "\\(\\nabla\\)",
        "\\(\\delta\\)",
        "\\(\\lambda\\)"
       ],
       "a": 1,
       "why": "Correct. \\(\\nabla\\) is the backward difference operator: \\(\\nabla y_i=y_i-y_{i-1}\\). (L7, Backward differences)",
       "ow": [
        "\\(\\Delta\\) is the forward difference operator: \\(\\Delta y_0=y_1-y_0\\).",
        null,
        "\\(\\delta\\) is the letter of the absolute error in Lecture 1 (and of central differences in the course book).",
        "\\(\\lambda\\) is not used for any difference operator in this course."
       ],
       "key": "A student's pen mark is on b."
      },
      {
       "type": "mcq",
       "q": "The value of h in \\(\\int_{0.2}^{1.0}\\sqrt{1+x^3}\\,dx\\), using 8 intervals, is",
       "o": [
        "\\(h=0.2\\)",
        "\\(h=0.1\\)",
        "\\(h=0.4\\)",
        "\\(h=0.3\\)"
       ],
       "a": 1,
       "why": "Correct. \\(h=\\frac{b-a}{n}=\\frac{1.0-0.2}{8}=0.1\\). The function under the integral is not needed. (L9, Step size)",
       "ow": [
        "With h = 0.2 the interval of length 0.8 would be cut into 4 parts, not 8.",
        null,
        "With h = 0.4 the interval of length 0.8 would be cut into 2 parts, not 8.",
        "With h = 0.3 the interval of length 0.8 would be cut into about 2.7 parts, not 8."
       ],
       "key": "A student's pen mark is on b."
      },
      {
       "type": "mcq",
       "q": "The first iteration of the Jacobi method to solve (start from zero)\\[4x_1-x_2=3\\]\\[-x_1+4x_2-x_3=2\\]\\[-x_2+4x_3=3\\]is",
       "o": [
        "\\(x_1=0.75,\\ x_2=0.5,\\ x_3=0.75\\)",
        "\\(x_1=0.65,\\ x_2=0.45,\\ x_3=0.3\\)",
        "\\(x_1=0.48,\\ x_2=0.74,\\ x_3=0.43\\)",
        "\\(x_1=0.3,\\ x_2=0.4,\\ x_3=0.8\\)"
       ],
       "a": 0,
       "why": "Correct. All unknowns on the right side start at 0: \\(x_1=\\frac34=0.75\\), \\(x_2=\\frac24=0.5\\), \\(x_3=\\frac34=0.75\\). (L2, Jacobi formula)",
       "ow": [
        null,
        "\\(x_1\\) must be \\(\\frac34\\): with zeros on the right the first equation is \\(4x_1=3\\), and 4(0.65) = 2.6.",
        "Check the second equation with zeros: \\(4x_2=2\\) gives 0.5, not 0.74.",
        "4(0.3) = 1.2, but the first equation needs 3. None of the three values is b divided by the diagonal."
       ],
       "key": "A student's pen mark is on a."
      },
      {
       "type": "mcq",
       "q": "The absolute error, δ, is the magnitude of the error:",
       "o": [
        "\\(\\delta=|x-x_a|\\)",
        "\\(\\partial=s\\)",
        "\\(\\lambda=x_{n-1}\\)",
        "\\(\\lambda=x_{n+1}\\)"
       ],
       "a": 0,
       "why": "Correct. The absolute error is the size of the difference between the true value x and the approximate value \\(x_a\\), without a sign. (L1, Absolute error)",
       "ow": [
        null,
        "It only names one symbol by another; it does not compare the true value with the approximate one.",
        "\\(x_{n-1}\\) is the previous iterate of a method, a value and not a difference between two values.",
        "\\(x_{n+1}\\) is the next iterate of a method; nothing here is subtracted from the true value."
       ],
       "key": "A student's pen mark is on a."
      },
      {
       "type": "mcq",
       "q": "For the given three points (0, 0), (1, 1), (3, 0), the quadratic polynomial by Lagrange interpolation is",
       "o": [
        "\\(y=2x+1\\)",
        "\\(y=\\frac12(3x-x^2)\\)",
        "\\(y=4x+3\\)",
        "\\(y=5x+5\\)"
       ],
       "a": 1,
       "why": "Correct. Only the middle point has a value that is not zero: \\(y=\\frac{(x-0)(x-3)}{(1-0)(1-3)}(1)\\) \\(=-\\frac12(x^2-3x)=\\frac12(3x-x^2)\\). It gives 0, 1, 0 at 0, 1, 3. (L8, General Lagrange polynomial)",
       "ow": [
        "At x = 0 it gives 1 instead of 0, and it is a line, not a quadratic.",
        null,
        "At x = 0 it gives 3 instead of 0, and at x = 1 it gives 7 instead of 1.",
        "At x = 0 it gives 5 instead of 0, and a line cannot pass through these three points."
       ],
       "key": "A student's pen mark is on b."
      },
      {
       "type": "mcq",
       "q": "The second iteration of the Jacobi method (start from zero) for\\[4x_1-x_2=3\\]\\[-x_1+4x_2-x_3=2\\]\\[-x_2+4x_3=3\\]is",
       "o": [
        "\\(x_1=0.875,\\ x_2=0.875,\\ x_3=0.875\\)",
        "\\(x_1=0.654,\\ x_2=0.574,\\ x_3=0.456\\)",
        "\\(x_1=0.125,\\ x_2=0.237,\\ x_3=0.178\\)",
        "\\(x_1=0.436,\\ x_2=0.267,\\ x_3=0.567\\)"
       ],
       "a": 0,
       "why": "Correct. Use 0.75, 0.5, 0.75 from the first iteration: \\(x_1=\\frac{3+0.5}{4}=0.875\\), \\(x_2=\\frac{2+0.75+0.75}{4}=0.875\\), \\(x_3=\\frac{3+0.5}{4}=0.875\\). (L2, Jacobi formula)",
       "ow": [
        null,
        "\\(x_1\\) and \\(x_3\\) must be equal here, because both come from \\(\\frac{3+x_2}{4}\\); 0.654 and 0.456 are not.",
        "The values must grow from 0.75, 0.5, 0.75 towards the solution 1, 1, 1; these fall towards zero.",
        "\\(x_1=\\frac{3+0.5}{4}\\) is 0.875; 0.436 is about half of it, and it is not equal to \\(x_3\\) as it should be."
       ],
       "key": "A student's pen mark is on a."
      },
      {
       "type": "mcq",
       "q": "The first iteration of the Gauss-Seidel method (start from zero) for\\[45x_1+2x_2+3x_3=58\\]\\[-3x_1+22x_2+2x_3=47\\]\\[5x_1+x_2+20x_3=67\\]is",
       "o": [
        "\\(x_1=0.76,\\ x_2=0.56,\\ x_3=0.38\\)",
        "\\(x_1=0.65,\\ x_2=0.23,\\ x_3=0.46\\)",
        "\\(x_1=1.2888,\\ x_2=2.3121,\\ x_3=2.9121\\)",
        "\\(x_1=1.23,\\ x_2=1.34,\\ x_3=1.28\\)"
       ],
       "a": 2,
       "why": "Correct. \\(x_1=\\frac{58}{45}=1.2889\\), \\(x_2=\\frac{47+3(1.2889)}{22}=2.3121\\), \\(x_3=\\frac{67-5(1.2889)-2.3121}{20}=2.9122\\). The paper cuts the digits instead of rounding. (L3, Gauss-Seidel formula)",
       "ow": [
        "45(0.76) = 34.2, but the first equation with zeros needs 58.",
        "45(0.65) = 29.25, but the first equation with zeros needs 58.",
        null,
        "\\(x_1=\\frac{58}{45}\\) is 1.2888, not 1.23, and \\(x_2\\) must be above 2 because 47 over 22 is already 2.136."
       ],
       "key": "A student's pen mark is on c."
      },
      {
       "type": "mcq",
       "q": "The Newton backward interpolation formula is",
       "o": [
        "\\(f(x)=y_n+2x_0+4y_0+y_0\\)",
        "\\(f(x)=y_n+p(x)+y_0\\)",
        "\\(f(x)=y_0+\\Delta y_0+p(x)\\)",
        "\\(f(x)=y_n+p\\nabla y_n+\\frac{p(p+1)}{2!}\\nabla^2y_n+\\frac{p(p+1)(p+2)}{3!}\\nabla^3y_n+\\cdots\\)"
       ],
       "a": 3,
       "why": "Correct. Start at the last value \\(y_n\\), use \\(\\nabla\\), and the factors grow with plus: \\(p(p+1)(p+2)\\). (L7, Newton's backward formula)",
       "ow": [
        "It has no p and no differences \\(\\nabla y_n\\); at \\(x=x_n\\) it does not even return \\(y_n\\).",
        "It adds \\(y_0\\), a value from the other end of the table, and contains no backward difference.",
        "It starts from \\(y_0\\) and uses \\(\\Delta\\), which belongs to the forward side, and p does not multiply the difference.",
        null
       ],
       "key": "A student's pen mark is on d."
      },
      {
       "type": "mcq",
       "q": "The second iteration of the Gauss-Seidel method (start from zero) for\\[45x_1+2x_2+3x_3=58\\]\\[-3x_1+22x_2+2x_3=47\\]\\[5x_1+x_2+20x_3=67\\]is",
       "o": [
        "\\(x_1=0.99198,\\ x_2=2.00689,\\ x_3=3.00166\\)",
        "\\(x_1=0.879,\\ x_2=0.765,\\ x_3=0.145\\)",
        "\\(x_1=0.761,\\ x_2=0.763,\\ x_3=0.135\\)",
        "\\(x_1=0.872,\\ x_2=0.982,\\ x_3=0.431\\)"
       ],
       "a": 0,
       "why": "Correct. \\(x_1=\\frac{58-2(2.3121)-3(2.9122)}{45}=0.99198\\), \\(x_2=\\frac{47+3(0.99198)-2(2.9122)}{22}=2.00689\\), \\(x_3=\\frac{67-5(0.99198)-2.00689}{20}=3.00166\\). (L3, Gauss-Seidel formula)",
       "ow": [
        null,
        "The first iteration was 1.2889, 2.3121, 2.9122 and the solution is 1, 2, 3; \\(x_3\\) cannot fall to 0.145.",
        "Put it in the third equation: 5(0.761) + 0.763 + 20(0.135) is about 7.3, far from 67.",
        "Put it in the second equation: -3(0.872) + 22(0.982) + 2(0.431) is about 19.9, far from 47."
       ],
       "key": "A student's pen mark is on a."
      },
      {
       "type": "mcq",
       "q": "If \\(x_n\\) is the nth iterate, then the Newton-Raphson formula is",
       "o": [
        "\\(x_{n+1}=x_n+\\frac{f(x_{n+1})}{f'(x_{n+1})}\\)",
        "\\(x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\)",
        "\\(x_{n+1}=x_n+f(x)\\)",
        "\\(x_{n-1}=x_n-\\frac{f(x_{n+1})}{f(x)}\\)"
       ],
       "a": 1,
       "why": "Correct. It is Newton's formula from the Taylor series: from the current value subtract f over its derivative. (L4, Newton-Raphson formula)",
       "ow": [
        "Two faults: the sign must be minus, and the right side uses \\(x_{n+1}\\), the value we are still looking for.",
        null,
        "The derivative is missing. Adding the function value is not the point where the tangent cuts the x axis.",
        "It divides by the function itself, not by its derivative, and it produces \\(x_{n-1}\\), an older value."
       ],
       "key": "A student's pen mark is on b."
      },
      {
       "type": "mcq",
       "q": "For the cubic polynomial which takes the following values, f(4) is<br>x: 0, 1, 2, 3<br>F(x): 1, 2, 1, 10",
       "o": [
        "14",
        "41",
        "23",
        "45"
       ],
       "a": 1,
       "why": "Correct. Differences: 1, -1, 9; then -2, 10; then 12. With p = 4: \\(1+4(1)+6(-2)+4(12)=41\\). The polynomial is \\(2x^3-7x^2+6x+1\\). (L7, Newton's forward formula; Sheet 6)",
       "ow": [
        "It would continue 10 with a rise of only 4, but the rises are 1, -1, 9 and the next one must be 31.",
        null,
        "23 = 10 + 13 would need \\(\\Delta y_3=13\\), but the constant third difference 12 makes it 31.",
        "45 = 10 + 35 would need \\(\\Delta y_3=35\\); the table gives 9 + 22 = 31."
       ],
       "key": "A student's pen mark is on b."
      },
      {
       "type": "mcq",
       "q": "If we have the exact solution = 4.324 and the numerical solution = 2.547, then the error is",
       "o": [
        "2",
        "1.777",
        "2.653",
        "1.567"
       ],
       "a": 1,
       "why": "Correct. \\(\\delta=|x-x_a|=|4.324-2.547|=1.777\\): subtract, then drop the sign. (L1, Absolute error)",
       "ow": [
        "It is the difference of the whole parts 4 - 2; the decimals 0.324 and 0.547 were ignored.",
        null,
        "2.547 + 2.653 = 5.2, not 4.324, so this cannot be the difference.",
        "2.547 + 1.567 = 4.114, not 4.324, so the subtraction is wrong."
       ],
       "key": "A student's pen mark is on b."
      },
      {
       "type": "mcq",
       "q": "Which of the following symbols is called the forward difference operator?",
       "o": [
        "\\(\\Delta\\)",
        "\\(\\nabla\\)",
        "\\(\\delta\\)",
        "\\(\\lambda\\)"
       ],
       "a": 0,
       "why": "Correct. \\(\\Delta\\) is the forward difference operator: \\(\\Delta y_i=y_{i+1}-y_i\\). (L7, Forward differences)",
       "ow": [
        null,
        "\\(\\nabla\\) is the backward difference operator: \\(\\nabla y_1=y_1-y_0\\), written at the later value.",
        "\\(\\delta\\) is the letter of the absolute error in Lecture 1 (and of central differences in the course book).",
        "\\(\\lambda\\) is not used for any difference operator in this course."
       ],
       "key": "A student's pen mark is on a."
      },
      {
       "type": "mcq",
       "q": "In Newton's forward difference formula, p is defined as",
       "o": [
        "\\(p=\\frac{x-x_n}{h}\\)",
        "\\(p=\\frac{(x-x_n)^2}{h}\\)",
        "\\(p=\\frac{x-x_0}{h}\\)",
        "\\(p=\\frac{x-x^2}{h}\\)"
       ],
       "a": 2,
       "why": "Correct. The forward formula starts at the first value \\(x_0\\), so p is the number of steps h from \\(x_0\\) to x. (L7, Newton's forward formula)",
       "ow": [
        "This is p of the <b>backward</b> formula: it measures from the last value \\(x_n\\).",
        "p counts steps of size h, so the distance is never squared in it.",
        null,
        "It has no table value in it: p must measure the distance of x from \\(x_0\\)."
       ],
       "key": "A student's pen mark is on c."
      },
      {
       "type": "mcq",
       "q": "The rounding of the number 0.555555 to 4 decimal places is",
       "o": [
        "0.5556",
        "0.6745",
        "0.5543",
        "0.5443"
       ],
       "a": 0,
       "why": "Correct. Keep 0.5555 and look at the next digit: it is 5, so round up to 0.5556. (L1, Rounding)",
       "ow": [
        null,
        "Rounding changes only the last kept digit; here even the first decimal changed from 5 to 6.",
        "The third and fourth digits changed to 4 and 3; 0.5543 is 0.0013 away, while correct rounding is at most 0.00005 away.",
        "The second digit changed from 5 to 4; rounding never touches the digits before the last kept one here."
       ],
       "key": "A student's pen mark is on a."
      },
      {
       "type": "mcq",
       "q": "The value of (h) in Newton's forward formula is",
       "o": [
        "\\(x_3-x_5\\)",
        "\\(x_1-x_4\\)",
        "\\(x_5-x_2\\)",
        "\\(x_1-x_0\\)"
       ],
       "a": 3,
       "why": "Correct. h is the equal spacing of the table: any value of x minus the one just before it, such as \\(x_1-x_0\\). (L7, Newton's forward formula)",
       "ow": [
        "The two values are not neighbours and the order is reversed: this equals -2h.",
        "The two values are three steps apart and in reverse order: this equals -3h.",
        "These two values are three steps apart, so the difference is 3h.",
        null
       ],
       "key": "A student's pen mark is on d."
      },
      {
       "type": "mcq",
       "q": "The linear Lagrange interpolating polynomial that passes through the points (2, 4) and (5, 1) is",
       "o": [
        "\\(p(x)=x+5\\)",
        "\\(p(x)=x-2\\)",
        "\\(p(x)=-x+6\\)",
        "\\(p(x)=x+4\\)"
       ],
       "a": 2,
       "why": "Correct. \\(p(x)=\\frac{x-5}{2-5}(4)+\\frac{x-2}{5-2}(1)\\) \\(=-\\frac43(x-5)+\\frac13(x-2)=-x+6\\). Check: it gives 4 at 2 and 1 at 5. (L8, the same example is solved on the slide)",
       "ow": [
        "Test the points: at \\(x=2\\) it gives 7 and at \\(x=5\\) it gives 10; the line must give 4 and 1.",
        "Test the points: at \\(x=2\\) it gives 0 and at \\(x=5\\) it gives 3; the line must give 4 and 1.",
        null,
        "Test the points: at \\(x=2\\) it gives 6 and at \\(x=5\\) it gives 9; the line must give 4 and 1."
       ],
       "key": "A student's pen mark is on c."
      },
      {
       "type": "mcq",
       "q": "The linear Lagrange interpolating polynomial through \\((x_0,y_0)\\) and \\((x_1,y_1)\\) is",
       "o": [
        "\\(p(x)=\\frac{x-x_1}{x_0-x_1}f(x_0)+\\frac{x-x_0}{x_1-x_0}f(x_1)\\)",
        "\\(p(x)=\\frac{x-x_2}{x-x_1}\\)",
        "\\(p(x)=\\frac{x-x_0}{x-x_1}+\\frac{x-x_1}{x-x_2}\\)",
        "\\(p(x)=\\frac{x}{x_1}x_0+\\frac{x_2}{x_1}x\\)"
       ],
       "a": 0,
       "why": "Correct. Each fraction is 1 at its own node and 0 at the other one, so the polynomial gives \\(f(x_0)\\) at \\(x_0\\) and \\(f(x_1)\\) at \\(x_1\\). (L8, Linear Lagrange polynomial)",
       "ow": [
        null,
        "It has x in the denominator and a third node \\(x_2\\) that is not given, and the function values are missing.",
        "x is in the denominators, so this is not a polynomial; it also uses \\(x_2\\) and never uses the y values.",
        "At \\(x=x_0\\) it does not give \\(y_0\\); there is no function value in it at all."
       ],
       "key": "A student's pen mark is on a."
      }
     ]
    },
    {
     "title": "Question 2 · Essay",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Find the polynomial, then find f(22) in the forward formula.<br>x: 20, 25, 30, 35, 40, 45<br>F(x): 354, 332, 291, 260, 231, 204",
       "ans": "The spacing is h = 5. First the difference table (each entry is the value below minus the value above).\\[\\begin{array}{r|r|r|r|r|r}y&\\Delta&\\Delta^2&\\Delta^3&\\Delta^4&\\Delta^5\\\\ \\hline 354&-22&-19&29&-37&45\\\\332&-41&10&-8&8\\\\291&-31&2&0\\\\260&-29&2\\\\231&-27\\\\204\\end{array}\\]Put the top row in Newton's forward formula. This is the polynomial, written with p.\\[p=\\frac{x-20}{5}\\]\\[f=354-22p-\\frac{19}{2}p(p-1)\\]\\[+\\frac{29}{6}p(p-1)(p-2)\\]\\[-\\frac{37}{24}p(p-1)(p-2)(p-3)\\]\\[+\\frac{45}{120}p(p-1)\\cdots(p-4)\\]At x = 22\\[p=\\frac{x-x_0}{h}=\\frac{22-20}{5}=0.4\\]\\[y=y_0+p\\Delta y_0+\\frac{p(p-1)}{2!}\\Delta^2y_0+\\cdots\\]\\[p\\Delta y_0=0.4(-22)=-8.8\\]\\[\\frac{0.4(-0.6)}{2}(-19)=2.28\\]\\[\\frac{0.4(-0.6)(-1.6)}{6}(29)=1.856\\]\\[\\frac{0.4(-0.6)(-1.6)(-2.6)}{24}(-37)=1.5392\\]\\[\\frac{0.4(-0.6)(-1.6)(-2.6)(-3.6)}{120}(45)=1.34784\\]\\[f(22)=354-8.8+2.28+1.856\\]\\[+1.5392+1.34784=352.22304\\]So f(22) ≈ <b>352.223</b>. (L7, Newton's forward formula)"
      },
      {
       "type": "written",
       "q": "b) The equation \\(2x^3+x^2-1=0\\) has exactly one real root. Find its solution accurate to three decimal places by using the Newton-Raphson method.",
       "ans": "No interval is given, so check the signs.\\[f(x)=2x^3+x^2-1,\\quad f'(x)=6x^2+2x\\]\\[f(0)=-1,\\quad f(1)=2\\]The sign changes between 0 and 1, so take the middle: \\(x_0=\\frac{0+1}{2}=0.5\\). Now use \\(x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\).\\[x_1=0.5-\\frac{-0.5}{2.5}=0.7\\]\\[x_2=0.7-\\frac{0.176}{4.34}=0.65945\\]\\[x_3=0.65945-\\frac{0.008418}{3.92812}=0.65730\\]\\[x_4=0.65730-\\frac{0.000023}{3.90690}=0.65730\\]The first three decimals repeat, so we stop: the root is <b>x ≈ 0.657</b>. (L4, Newton-Raphson formula; Sheet 2)"
      }
     ]
    },
    {
     "title": "Question 3 · Essay",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "Evaluate \\(\\int_0^4x^2\\,dx\\) approximately, using<br>(i) the trapezoidal rule with n = 4<br>(ii) Simpson's rule.",
       "ans": "\\[h=\\frac{4-0}{4}=1\\]x: 0, 1, 2, 3, 4<br>y: 0, 1, 4, 9, 16<br><b>(i) Trapezoidal rule.</b>\\[T=\\frac h2\\left[y_0+y_4+2(y_1+y_2+y_3)\\right]\\]\\[=\\frac12\\left[0+16+2(1+4+9)\\right]\\]\\[=\\frac12(44)=22\\]<b>(ii) Simpson's rule</b> (n = 4 is even, so it is allowed).\\[S=\\frac h3\\left[y_0+y_4+4(y_1+y_3)+2y_2\\right]\\]\\[=\\frac13\\left[16+4(10)+2(4)\\right]\\]\\[=\\frac{64}{3}=21.3333\\]The exact value is \\(\\frac{4^3}{3}=\\frac{64}{3}\\), so Simpson's rule is exact here and the trapezoidal rule is too big by 0.6667. (L9, Trapezoidal rule and Simpson's rule)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023 · Version 1",
   "meta": "Final exam · 2 hours · 60 marks · BS213 · Dr. Shereen Magdy, Dr. Abdelraheam Ahmed",
   "note": "Transcribed from a scan of all 4 printed pages. There is no official key and no mark on the paper; every answer is solved from the lectures and checked by computer. Two different papers carry the title Final 2022/2023: this one has choice questions, the other (Version 2) has essays only; nothing printed says which is the regular one. In Question 1 item 4 the minus sign of x2 is missing in print. In item 15 the paper says first three iterations, but the options are the three unknowns of the first iteration. Option c of item 2 is blurry. Question 2 b does not say how many iterations are wanted.",
   "sections": [
    {
     "title": "Question 1 · Multiple choice",
     "marks": "15 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The Newton backward interpolation formula is",
       "o": [
        "\\(f(x)=y_n+2x_0+4y_0+y_0\\)",
        "\\(f(x)=y_n+p(x)+y_0\\)",
        "\\(f(x)=y_n+p\\nabla y_n+\\frac{p(p+1)}{2!}\\nabla^2y_n+\\frac{p(p+1)(p+2)}{3!}\\nabla^3y_n+\\cdots\\)",
        "\\(f(x)=y+x+1\\)"
       ],
       "a": 2,
       "why": "Correct. Start at the last value \\(y_n\\), use \\(\\nabla\\), and the factors grow with plus: \\(p(p+1)(p+2)\\). (L7, Newton's backward formula)",
       "ow": [
        "It has no p and no differences \\(\\nabla y_n\\); at \\(x=x_n\\) it does not even return \\(y_n\\).",
        "It adds \\(y_0\\), a value from the other end of the table, and contains no backward difference.",
        null,
        "No p, no \\(y_n\\) and no differences: it cannot use the table at all."
       ]
      },
      {
       "type": "mcq",
       "q": "The absolute error is",
       "o": [
        "\\(\\delta=|x-x_a|\\)",
        "\\(\\delta=x\\)",
        "\\(\\delta=\\nabla\\cdot\\nabla_x\\)",
        "\\(\\delta=\\frac{x}{x_a}\\)"
       ],
       "a": 0,
       "why": "Correct. The absolute error is the size of the difference between the true value x and the approximate value \\(x_a\\), without a sign. (L1, Absolute error)",
       "ow": [
        null,
        "This makes the error equal to the true value itself; \\(x_a\\) must be subtracted from it first.",
        "\\(\\nabla\\) is the backward difference operator of a table; it has nothing to do with the size of an error.",
        "This is a ratio of the two values. It is 1 when there is no error, while the absolute error is then 0."
       ]
      },
      {
       "type": "mcq",
       "q": "The Runge-Kutta method of order two is",
       "o": [
        "\\(y_{n+1}=y_n+\\frac12(k_1+k_2)\\)",
        "\\(y_n=3x+2\\)",
        "\\(y_n=x-4\\)",
        "\\(y_n=4x+1\\)"
       ],
       "a": 0,
       "why": "Correct. Order two uses the average of two slopes: \\(k_1\\) at the start and \\(k_2\\) at the end of the step. (L9, Runge-Kutta of order two)",
       "ow": [
        null,
        "This is just a straight line; it has no step h, no slopes k and no previous value \\(y_n\\) to start from.",
        "This is just a straight line; it has no step h, no slopes k and no previous value \\(y_n\\) to start from.",
        "This is just a straight line; it has no step h, no slopes k and no previous value \\(y_n\\) to start from."
       ]
      },
      {
       "type": "mcq",
       "q": "The first iteration of the Gauss-Seidel method for the following linear system, using \\(x^{(0)}=0\\), is\\[3x_1-x_2+x_3=1\\]\\[3x_1+6x_2+2x_3=0\\]\\[3x_1+3x_2+7x_3=4\\]",
       "o": [
        "\\(x_1=0.33333,\\ x_2=0.166667,\\ x_3=0.5\\)",
        "\\(x_1=0.8888,\\ x_2=0.18888,\\ x_3=0.7\\)",
        "\\(x_1=0.3785,\\ x_2=0.1459,\\ x_3=0.3\\)",
        "\\(x_1=0.3488,\\ x_2=0.3444,\\ x_3=0.666\\)"
       ],
       "a": 0,
       "why": "Correct. \\(x_1=\\frac13=0.33333\\), \\(x_2=\\frac{0-3(0.33333)}{6}=-0.166667\\), \\(x_3=\\frac{4-3(0.33333)-3(-0.166667)}{7}=0.5\\). The paper lost the minus sign of \\(x_2\\); the other two values fit only this option. (L3, solved exercise)",
       "ow": [
        null,
        "The first equation with zeros is \\(3x_1=1\\), so \\(x_1\\) is 0.33333, not 0.8888.",
        "\\(x_1=\\frac13=0.33333\\) exactly; 0.3785 would need 1.1355 on the right side.",
        "\\(3(0.3488)\\) is 1.0464, not 1; and \\(x_2\\) has the size \\(\\frac16\\), half of what is written."
       ]
      },
      {
       "type": "mcq",
       "q": "The linear Lagrange interpolating polynomial through \\((x_0,y_0)\\) and \\((x_1,y_1)\\) is",
       "o": [
        "\\(p(x)=l_0(x)f(x_0)+l_1(x)f(x_1)\\) \\(=\\frac{x-x_1}{x_0-x_1}f(x_0)+\\frac{x-x_0}{x_1-x_0}f(x_1)\\)",
        "\\(p(x)=f(x)+f(x_1)+7\\)",
        "\\(p(x)=l_0+f(x)+l_1f(x)\\)",
        "\\(p(x)=y_0+2x_0\\)"
       ],
       "a": 0,
       "why": "Correct. Each fraction is 1 at its own node and 0 at the other one, so the polynomial gives \\(f(x_0)\\) at \\(x_0\\) and \\(f(x_1)\\) at \\(x_1\\). (L8, Linear Lagrange polynomial)",
       "ow": [
        null,
        "It adds a fixed 7 and uses the unknown f(x) itself; at \\(x=x_1\\) it does not give \\(f(x_1)\\).",
        "The first \\(l_0\\) must be multiplied by \\(f(x_0)\\), not added, and each value must be taken at its own node.",
        "This is a constant number with no x in it, so it cannot pass through two points of different heights."
       ]
      },
      {
       "type": "mcq",
       "q": "The Newton forward interpolation formula is",
       "o": [
        "\\(f(x)=y_0+p\\Delta y_0+\\frac{p(p-1)}{2!}\\Delta^2y_0+\\cdots\\)",
        "\\(f(x)=2x+p\\Delta y_0+p(p-1)+\\cdots\\)",
        "\\(f(x)=y_0+y_1+2x\\)",
        "\\(f(x)=y_0+2y+x\\)"
       ],
       "a": 0,
       "why": "Correct. Start at \\(y_0\\), then p times the first forward difference, then \\(\\frac{p(p-1)}{2!}\\) times the second, and so on. (L7, Newton's forward formula)",
       "ow": [
        null,
        "It starts with 2x in place of \\(y_0\\), and the second term has no \\(\\Delta^2y_0\\) and no 2!.",
        "At \\(x=x_0\\) we have p = 0 and must get \\(y_0\\); here we get \\(y_0+y_1+2x_0\\). There are no differences in it.",
        "It has neither p nor any difference \\(\\Delta y_0\\), so the table is not used."
       ]
      },
      {
       "type": "mcq",
       "q": "The rounding of the number 0.5555555 to 4 decimal places is",
       "o": [
        "0.5556",
        "0.346",
        "0.4445",
        "0.5543"
       ],
       "a": 0,
       "why": "Correct. Keep 0.5555 and look at the next digit: it is 5, so round up to 0.5556. (L1, Rounding)",
       "ow": [
        null,
        "It has only 3 decimals and its first digit is 3, so it is not a rounded form of 0.5555555.",
        "The number became about 0.11 smaller; rounding to 4 decimals changes it by at most 0.00005.",
        "The third and fourth digits changed to 4 and 3; correct rounding only raises the last kept digit."
       ]
      },
      {
       "type": "mcq",
       "q": "If the measured (approximate) value is \\(x_a=59.7\\) and the true value is \\(x=59.5\\), then the absolute error is",
       "o": [
        "0.4",
        "0.2",
        "0.6",
        "0.8"
       ],
       "a": 1,
       "why": "Correct. \\(\\delta=|x-x_a|=|59.5-59.7|=|-0.2|=0.2\\). The error itself is -0.2; the absolute error has no sign. (L1, worked example)",
       "ow": [
        "It is twice the difference; the two values are only 0.2 apart.",
        null,
        "59.5 + 0.6 = 60.1, not 59.7, so this is not the difference.",
        "59.5 + 0.8 = 60.3, not 59.7, so this is not the difference."
       ]
      },
      {
       "type": "mcq",
       "q": "The value of the integration by the trapezoidal rule with n = 4 for \\(\\int_1^2x^2\\,dx\\) is",
       "o": [
        "3.465",
        "4.536",
        "2.34375",
        "1.489"
       ],
       "a": 2,
       "why": "Correct. \\(h=0.25\\) and y is 1, 1.5625, 2.25, 3.0625, 4. \\(T=\\frac{0.25}{2}[1+4+2(6.875)]=2.34375\\). (L9, the example of the trapezoidal rule)",
       "ow": [
        "The function is at most 4 only at the right end; the average height on [1, 2] is near 2.33, so 3.465 is far too large.",
        "The interval has length 1 and the function never passes 4, so the area cannot be more than 4.",
        null,
        "The function is at least 1 and mostly above 2; the exact area is 2.3333, so 1.489 is too small."
       ]
      },
      {
       "type": "mcq",
       "q": "In Newton's difference formula, h is defined as",
       "o": [
        "\\(x_0-x_1\\)",
        "\\(y_0-y_1\\)",
        "\\(y_2-y_1\\)",
        "\\(x_1-x_0\\)"
       ],
       "a": 3,
       "why": "Correct. h is the equal spacing of the table: any value of x minus the one just before it, such as \\(x_1-x_0\\). (L7, Newton's forward formula)",
       "ow": [
        "The order is reversed, so this gives -h, a negative step.",
        "This subtracts y values, so it is \\(-\\Delta y_0\\), not the spacing of x.",
        "This is \\(\\Delta y_1\\), a first difference of y, not the spacing of x.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The Runge-Kutta method of order four is",
       "o": [
        "\\(y_{n+1}=y_0+\\frac16+y_n\\)",
        "\\(y_{n+1}=y_n+\\frac16(k_1+2k_2+2k_3+k_4)\\)",
        "\\(y_{n+1}=y_n+\\frac12(k_1+k_2)\\)",
        "\\(y_{n+1}=y_n+5(k_1+3k_2)\\)"
       ],
       "a": 1,
       "why": "Correct. Order four uses four slopes with the weights 1, 2, 2, 1 divided by 6. (L9, Fourth order Runge-Kutta method)",
       "ow": [
        "There is no k in it, so the slope \\(f(x,y)\\) is never used; it only adds the constant \\(\\frac16\\).",
        null,
        "This is the method of order <b>two</b>: it averages only two slopes.",
        "The weights 5 and 15 do not add up to 1, so the step would be twenty times too long."
       ]
      },
      {
       "type": "mcq",
       "q": "If \\(x_n\\) is the nth iterate, then the Newton-Raphson formula is",
       "o": [
        "\\(x_{n+1}=x_n+\\frac{f(x_{n+1})}{f'(x_{n+1})}\\)",
        "\\(x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\)",
        "\\(x_{n+1}=x_n+f(x)\\)",
        "\\(x_{n+1}=x_n+2f(x)\\)"
       ],
       "a": 1,
       "why": "Correct. It is Newton's formula from the Taylor series: from the current value subtract f over its derivative. (L4, Newton-Raphson formula)",
       "ow": [
        "Two faults: the sign must be minus, and the right side uses \\(x_{n+1}\\), the value we are still looking for.",
        null,
        "The derivative is missing. Adding the function value is not the point where the tangent cuts the x axis.",
        "There is no derivative and the 2 comes from nowhere; the tangent step is \\(-f(x_n)/f'(x_n)\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "Find f(1.1) if we have<br>x: 1, 2, 3, 4<br>y: 5, 2, 6, 3",
       "o": [
        "\\(y_p=1.497\\)",
        "\\(y_p=3.986\\)",
        "\\(y_p=2.652\\)",
        "\\(y_p=6.233\\)"
       ],
       "a": 1,
       "why": "Correct. 1.1 is near the start: p = 0.1 and the top differences are -3, 7, -14. \\(5+0.1(-3)+\\frac{0.1(-0.9)}{2}(7)+\\frac{0.1(-0.9)(-1.9)}{6}(-14)\\) \\(=5-0.3-0.315-0.399=3.986\\). (L7, Example 1)",
       "ow": [
        "It is below every value of the table; just after x = 1 the curve is still close to 5.",
        null,
        "This is close to f(2) = 2, but 1.1 is close to x = 1, where the value is 5.",
        "The first difference is -3, so the curve goes down from 5; it cannot rise to 6.233."
       ]
      },
      {
       "type": "mcq",
       "q": "To solve \\(x^2-2=0\\) by the Newton-Raphson technique, if the initial guess is \\(x_0=1\\), then \\(x_1=\\)",
       "o": [
        "1.5",
        "2.3",
        "1.9",
        "1.23"
       ],
       "a": 0,
       "why": "Correct. \\(f(1)=-1\\), \\(f'(x)=2x\\) so \\(f'(1)=2\\). \\(x_1=1-\\frac{-1}{2}=1.5\\). The next values are 1.41667 and 1.41422. (L4, Newton-Raphson formula)",
       "ow": [
        null,
        "\\(2.3^2=5.29\\), much farther from 2 than the start was; the step is only \\(\\frac12\\).",
        "The step added to the start value 1 is \\(\\frac12\\), so we reach 1.5; this option needs a step of 0.9.",
        "The step added to the start value 1 is \\(\\frac12\\), so we reach 1.5; this option needs a step of 0.23."
       ]
      },
      {
       "type": "mcq",
       "q": "The first three iterations of the Jacobi method for the following linear system, using \\(x^{(0)}=0\\), are\\[4x_1-x_2=3\\]\\[-x_1+4x_2-x_3=2\\]\\[-x_2+4x_3=3\\]",
       "o": [
        "0.75, 0.5, 0.75",
        "0.3, 0.3, 0.5",
        "0.5, 0.4, 0.6",
        "0.3, 0.6, 0.8"
       ],
       "a": 0,
       "why": "Correct. The first iteration is \\(\\frac34=0.75\\), \\(\\frac24=0.5\\), \\(\\frac34=0.75\\). The paper says first three iterations, but the options hold the three unknowns of one iteration. The second is 0.875 for all. (L2, Jacobi formula)",
       "ow": [
        null,
        "With zeros the first equation is \\(4x_1=3\\), so \\(x_1=0.75\\); 0.3 comes from dividing by 10.",
        "The first equation with zeros gives \\(x_1=\\frac34\\), not 0.5, and the second gives \\(x_2=\\frac24=0.5\\), not 0.4.",
        "\\(x_1\\) and \\(x_3\\) must be equal, because both are \\(\\frac{3+0}{4}\\); here they are 0.3 and 0.8."
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Essay",
     "marks": "30 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Find the polynomial by using the Lagrange formula, and then find f(3).<br>x: 0, 1, 2, 5<br>F(x): 2, 3, 12, 14",
       "ans": "The x values are not equally spaced, so Lagrange fits. There are four points, so the degree is 3.\\[P(x)=2\\,\\frac{(x-1)(x-2)(x-5)}{-10}\\]\\[+3\\,\\frac{x(x-2)(x-5)}{4}\\]\\[+12\\,\\frac{x(x-1)(x-5)}{-6}\\]\\[+14\\,\\frac{x(x-1)(x-2)}{60}\\]Multiplied out:\\[P(x)=-\\frac{73}{60}x^3+\\frac{153}{20}x^2-\\frac{163}{30}x+2\\]Now f(3). Each weight at x = 3:\\[L_0=\\frac{(3-1)(3-2)(3-5)}{(0-1)(0-2)(0-5)}=\\frac{-4}{-10}=0.4\\]\\[L_1=\\frac{(3-0)(3-2)(3-5)}{(1-0)(1-2)(1-5)}=\\frac{-6}{4}=-1.5\\]\\[L_2=\\frac{(3-0)(3-1)(3-5)}{(2-0)(2-1)(2-5)}=\\frac{-12}{-6}=2\\]\\[L_3=\\frac{(3-0)(3-1)(3-2)}{(5-0)(5-1)(5-2)}=\\frac{6}{60}=0.1\\]The weights add up to 1, a good check.\\[f(3)=0.4(2)-1.5(3)\\]\\[+2(12)+0.1(14)=21.7\\]So <b>f(3) = 21.7</b>. (L8, General Lagrange polynomial)<br>Note: the common textbook version of this table has 147 as the last value, which gives f(3) = 35 ‡. The paper prints 14."
      },
      {
       "type": "written",
       "q": "b) Use the bisection method to solve \\(x^3-x-2=0\\), \\(x_0\\in[1,2]\\).",
       "ans": "Check the signs at the two ends.\\[f(x)=x^3-x-2\\]\\[f(1)=-2\\lt 0,\\quad f(2)=4\\gt 0\\]The signs differ, so there is a root in [1, 2]. Take the middle each time and keep the half where the sign changes.\\[x_0=1.5,\\ f=-0.125\\ \\Rightarrow[1.5,2]\\]\\[x_1=1.75,\\ f=1.6094\\ \\Rightarrow[1.5,1.75]\\]\\[x_2=1.625,\\ f=0.6660\\ \\Rightarrow[1.5,1.625]\\]\\[x_3=1.5625,\\ f=0.2522\\ \\Rightarrow[1.5,1.5625]\\]\\[x_4=1.53125,\\ f=0.0591\\ \\Rightarrow[1.5,1.53125]\\]\\[x_5=1.515625,\\ f=-0.0341\\]\\[x_6=1.5234375,\\ f=0.0123\\]\\[x_7=1.51953125,\\ f=-0.0110\\]\\(|x_7-x_6|=0.0039\\lt 0.01\\), so we can stop: <b>x ≈ 1.52</b> (the true root is 1.52138). The paper does not say how many iterations it wants; the first three are 1.5, 1.75, 1.625. (L5, Bisection method; Sheet 3)"
      }
     ]
    },
    {
     "title": "Question 3 · Essay",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "Evaluate \\(\\int_1^2x^2\\,dx\\) approximately, using<br>i) the trapezoidal rule with n = 4<br>ii) Simpson's rule<br>iii) Find the errors in both cases.",
       "ans": "Find h and the values of the function.\\[h=\\frac{2-1}{4}=0.25\\]x: 1, 1.25, 1.5, 1.75, 2<br>y: 1, 1.5625, 2.25, 3.0625, 4<br><b>i) Trapezoidal rule.</b>\\[T=\\frac h2\\left[y_0+y_4+2(y_1+y_2+y_3)\\right]\\]\\[=\\frac{0.25}{2}\\left[5+2(6.875)\\right]=2.34375\\]<b>ii) Simpson's rule</b> (n = 4 is even).\\[S=\\frac h3\\left[y_0+y_4+4(y_1+y_3)+2y_2\\right]\\]\\[=\\frac{0.25}{3}\\left[5+4(4.625)+2(2.25)\\right]\\]\\[=\\frac{0.25}{3}(28)=2.33333\\]<b>iii) Errors.</b> The exact value is\\[I=\\int_1^2x^2\\,dx=\\left[\\frac{x^3}{3}\\right]_1^2=\\frac73=2.33333\\]Trapezoidal rule:\\[|2.33333-2.34375|=0.01042\\]Simpson's rule: the error is 0, because it is exact for a polynomial of degree 2. (L9, Trapezoidal rule and Simpson's rule)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023 · Version 2",
   "meta": "Final exam · 2 hours · 60 marks · BS213 · Dr. Shereen Magdy, Dr. Abdelraheam Ahmed",
   "note": "Transcribed from one photo of the printed page. There is no official key; every answer is solved from the lectures and checked by computer. This is the second paper with the title Final 2022/2023: it has essays only, and nothing printed says which of the two is the regular one. The points of Question 2 b are printed (2.4) and (5.1) and mean (2, 4) and (5, 1).",
   "sections": [
    {
     "title": "Question 1",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "a) For the following data, which is available for a function y = f(x), compute the value of the function at x = 0.1 and x = 0.7.<br>x: 0, 0.2, 0.4, 0.6, 0.8<br>y: 1.0, 0.808, 0.664, 0.616, 0.712",
       "ans": "The spacing is h = 0.2. First the difference table (each entry is the value below minus the value above).\\[\\begin{array}{r|r|r|r|r}y&\\Delta&\\Delta^2&\\Delta^3&\\Delta^4\\\\ \\hline 1&-0.192&0.048&0.048&0\\\\0.808&-0.144&0.096&0.048\\\\0.664&-0.048&0.144\\\\0.616&0.096\\\\0.712\\end{array}\\]The fourth difference is 0, so three differences are enough.<br><b>x = 0.1</b> is near the start: use the forward formula with the top row.\\[p=\\frac{0.1-0}{0.2}=0.5\\]\\[f(0.1)=1+0.5(-0.192)\\]\\[+\\frac{0.5(-0.5)}{2}(0.048)\\]\\[+\\frac{0.5(-0.5)(-1.5)}{6}(0.048)\\]\\[=1-0.096-0.006+0.003=0.901\\]<b>x = 0.7</b> is near the end: use the backward formula with the last number of each column (0.096, 0.144, 0.048).\\[p=\\frac{0.7-0.8}{0.2}=-0.5\\]\\[f(0.7)=0.712+(-0.5)(0.096)\\]\\[+\\frac{(-0.5)(0.5)}{2}(0.144)\\]\\[+\\frac{(-0.5)(0.5)(1.5)}{6}(0.048)\\]\\[=0.712-0.048-0.018-0.003=0.643\\]So <b>f(0.1) = 0.901</b> and <b>f(0.7) = 0.643</b>. Check: the table fits \\(x^3-x+1\\) exactly. (L7, Newton's forward and backward formulas)"
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Find the second iteration of the Jacobi method for the following linear system, using \\(x^{(0)}=0\\).\\[5x_1-2x_2+3x_3=-1\\]\\[-3x_1+9x_2+x_3=2\\]\\[2x_1-x_2-7x_3=3\\]",
       "ans": "Solve each equation for its diagonal unknown. On the right side always use the values of the <b>previous</b> iteration.\\[x_1^{(k)}=\\frac{1}{5}\\left[-1+2x_2-3x_3\\right]\\]\\[x_2^{(k)}=\\frac{1}{9}\\left[2+3x_1-x_3\\right]\\]\\[x_3^{(k)}=-\\frac{1}{7}\\left[3-2x_1+x_2\\right]\\]<b>Iteration 1</b> (all zeros on the right side).\\[x_1^{(1)}=-\\frac15=-0.200\\]\\[x_2^{(1)}=\\frac29=0.222\\]\\[x_3^{(1)}=-\\frac37=-0.429\\]<b>Iteration 2</b> (put iteration 1 on the right side).\\[x_1^{(2)}=\\frac{-1+2(0.2222)-3(-0.4286)}{5}=0.146\\]\\[x_2^{(2)}=\\frac{2+3(-0.2)-(-0.4286)}{9}=0.203\\]\\[x_3^{(2)}=-\\frac{3-2(-0.2)+0.2222}{7}=-0.517\\]So the second iteration is <b>0.146, 0.203, -0.517</b>. (L2, Jacobi formula and the first example)"
      },
      {
       "type": "written",
       "q": "b) Determine the linear Lagrange interpolating polynomial that passes through the points (2, 4) and (5, 1).",
       "ans": "Take \\((x_0,y_0)=(2,4)\\) and \\((x_1,y_1)=(5,1)\\).\\[P(x)=\\frac{x-x_1}{x_0-x_1}y_0+\\frac{x-x_0}{x_1-x_0}y_1\\]\\[=\\frac{x-5}{2-5}(4)+\\frac{x-2}{5-2}(1)\\]\\[=-\\frac43(x-5)+\\frac13(x-2)\\]\\[=-x+6\\]Check: at x = 2 it gives 4, and at x = 5 it gives 1. (L8, Linear Lagrange polynomial, the same example)"
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Find the first three iterations of Newton's method to find solutions accurate to the equation \\(x^3-3x^2-4=0\\), [1, 4].",
       "ans": "Start in the middle of the interval.\\[f(x)=x^3-3x^2-4\\]\\[f'(x)=3x^2-6x\\]\\[x_0=\\frac{1+4}{2}=2.5\\]Use \\(x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\).\\[f(2.5)=-7.125,\\quad f'(2.5)=3.75\\]\\[x_1=2.5-\\frac{-7.125}{3.75}=4.4\\]\\[f(4.4)=23.104,\\quad f'(4.4)=31.68\\]\\[x_2=4.4-\\frac{23.104}{31.68}=3.6707\\]\\[f(3.6707)=5.0372,\\quad f'(3.6707)=18.3980\\]\\[x_3=3.6707-\\frac{5.0372}{18.3980}=3.3969\\]The first three iterations are <b>4.4, 3.6707, 3.3969</b>. If you go on: 3.3562, then 3.3553, which is the root to four decimals. (L4, Newton-Raphson formula)"
      },
      {
       "type": "written",
       "q": "b) Find the value of h in \\(\\int_{0.2}^{1.0}\\sqrt{1+x^3}\\,dx\\), using 8 intervals.",
       "ans": "\\[h=\\frac{b-a}{n}=\\frac{1.0-0.2}{8}=\\frac{0.8}{8}=0.1\\]So <b>h = 0.1</b>. The points are 0.2, 0.3, 0.4, …, 1.0: nine points for eight intervals. (L9, Step size h)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2021/2022",
   "meta": "Final exam · 2 hours · 60 marks · BS213 · Dr. Shereen Magdy, Dr. Dena Mohamed",
   "note": "Transcribed from a scan of all 4 printed pages, found in two files. There is no official key: one solution on file was made by a student and was used only as a hint. Every answer is solved from the lectures and checked by computer. Question 1 item 10 has no exact option (see its answer), and item 15 prints 3.35 where the third step is 3.3969. The points of item 3 are printed (2.4) and (5.1) and mean (2, 4) and (5, 1). In item 12 the paper prints the index of the unknown above and the iteration below.",
   "sections": [
    {
     "title": "Question 1 · Multiple choice",
     "marks": "20 marks",
     "items": [
      {
       "type": "mcq",
       "q": "In Newton's forward difference formula, p is defined as",
       "o": [
        "\\(p=\\frac{x-x_n}{h}\\)",
        "\\(p=\\frac{(x-x_n)^2}{h}\\)",
        "\\(p=\\frac{x-x_0}{h}\\)"
       ],
       "a": 2,
       "why": "Correct. The forward formula starts at the first value \\(x_0\\), so p is the number of steps h from \\(x_0\\) to x. (L7, Newton's forward formula)",
       "ow": [
        "This is p of the <b>backward</b> formula: it measures from the last value \\(x_n\\).",
        "p counts steps of size h, so the distance is never squared in it.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The Newton backward interpolation formula is",
       "o": [
        "\\(f(x)=y_n+2x_0+4y_0+y_0\\)",
        "\\(f(x)=y_n+p(x)+y_0\\)",
        "\\(f(x)=y_n+p\\nabla y_n+\\frac{p(p+1)}{2!}\\nabla^2y_n+\\frac{p(p+1)(p+2)}{3!}\\nabla^3y_n+\\cdots\\)"
       ],
       "a": 2,
       "why": "Correct. Start at the last value \\(y_n\\), use \\(\\nabla\\), and the factors grow with plus: \\(p(p+1)(p+2)\\). (L7, Newton's backward formula)",
       "ow": [
        "It has no p and no differences \\(\\nabla y_n\\); at \\(x=x_n\\) it does not even return \\(y_n\\).",
        "It adds \\(y_0\\), a value from the other end of the table, and contains no backward difference.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The linear Lagrange interpolating polynomial that passes through the points (2, 4) and (5, 1) is",
       "o": [
        "\\(p(x)=x+5\\)",
        "\\(p(x)=x-2\\)",
        "\\(p(x)=-x+6\\)"
       ],
       "a": 2,
       "why": "Correct. \\(p(x)=\\frac{x-5}{2-5}(4)+\\frac{x-2}{5-2}(1)\\) \\(=-\\frac43(x-5)+\\frac13(x-2)=-x+6\\). Check: it gives 4 at 2 and 1 at 5. (L8, the same example is solved on the slide)",
       "ow": [
        "Test the points: at \\(x=2\\) it gives 7 and at \\(x=5\\) it gives 10; the line must give 4 and 1.",
        "Test the points: at \\(x=2\\) it gives 0 and at \\(x=5\\) it gives 3; the line must give 4 and 1.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The absolute error, δ, is the magnitude of the error:",
       "o": [
        "\\(\\delta=|x-x_a|\\)",
        "\\(\\partial=s\\)",
        "\\(x_{n-1}\\)"
       ],
       "a": 0,
       "why": "Correct. The absolute error is the size of the difference between the true value x and the approximate value \\(x_a\\), without a sign. (L1, Absolute error)",
       "ow": [
        null,
        "It only names one symbol by another; it does not compare the true value with the approximate one.",
        "\\(x_{n-1}\\) is the previous iterate of a method, a value and not a difference between two values."
       ]
      },
      {
       "type": "mcq",
       "q": "The first iteration of the Jacobi method for the following linear system, using \\(x^{(0)}=0\\), is\\[5x_1-2x_2+3x_3=-1\\]\\[-3x_1+9x_2+x_3=2\\]\\[2x_1-x_2-7x_3=3\\]",
       "o": [
        "\\(x_1=0.367,\\ x_2=0.785,\\ x_3=0.265\\)",
        "\\(x_1=-0.200,\\ x_2=0.222,\\ x_3=-0.429\\)",
        "\\(x_1=2.066,\\ x_2=0.345,\\ x_3=0.666\\)"
       ],
       "a": 1,
       "why": "Correct. \\(x_1=\\frac{-1}{5}=-0.200\\), \\(x_2=\\frac29=0.222\\), \\(x_3=\\frac{3}{-7}=-0.429\\). (L2, the first example)",
       "ow": [
        "With zeros the first equation is \\(5x_1=-1\\), so \\(x_1\\) must be negative.",
        null,
        "\\(x_1\\) and \\(x_3\\) must be negative here, because -1 is divided by 5 and 3 is divided by -7."
       ]
      },
      {
       "type": "mcq",
       "q": "The linear Lagrange interpolating polynomial through \\((x_0,y_0)\\) and \\((x_1,y_1)\\) is",
       "o": [
        "\\(p(x)=l_0(x)f(x_0)+l_1(x)f(x_1)\\) \\(=\\frac{x-x_1}{x_0-x_1}f(x_0)+\\frac{x-x_0}{x_1-x_0}f(x_1)\\)",
        "\\(p(x)=f(x)+f(x_1)+7\\)",
        "\\(p(x)=l_0+f(x)+l_1f(x)\\)"
       ],
       "a": 0,
       "why": "Correct. Each fraction is 1 at its own node and 0 at the other one, so the polynomial gives \\(f(x_0)\\) at \\(x_0\\) and \\(f(x_1)\\) at \\(x_1\\). (L8, Linear Lagrange polynomial)",
       "ow": [
        null,
        "It adds a fixed 7 and uses the unknown f(x) itself; at \\(x=x_1\\) it does not give \\(f(x_1)\\).",
        "The first \\(l_0\\) must be multiplied by \\(f(x_0)\\), not added, and each value must be taken at its own node."
       ]
      },
      {
       "type": "mcq",
       "q": "The Runge-Kutta method of order two is",
       "o": [
        "\\(y_{n+1}=y_n+\\frac12(k_1+k_2)\\)",
        "\\(y_n=3x+2\\)",
        "\\(y_n=x-4\\)"
       ],
       "a": 0,
       "why": "Correct. Order two uses the average of two slopes: \\(k_1\\) at the start and \\(k_2\\) at the end of the step. (L9, Runge-Kutta of order two)",
       "ow": [
        null,
        "This is just a straight line; it has no step h, no slopes k and no previous value \\(y_n\\) to start from.",
        "This is just a straight line; it has no step h, no slopes k and no previous value \\(y_n\\) to start from."
       ]
      },
      {
       "type": "mcq",
       "q": "If \\(x_n\\) is the nth iterate, then the Newton-Raphson formula is",
       "o": [
        "\\(x_{n+1}=x_n+\\frac{f(x_{n+1})}{f'(x_{n+1})}\\)",
        "\\(x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\)",
        "\\(x_{n+1}=x_n+f(x)\\)"
       ],
       "a": 1,
       "why": "Correct. It is Newton's formula from the Taylor series: from the current value subtract f over its derivative. (L4, Newton-Raphson formula)",
       "ow": [
        "Two faults: the sign must be minus, and the right side uses \\(x_{n+1}\\), the value we are still looking for.",
        null,
        "The derivative is missing. Adding the function value is not the point where the tangent cuts the x axis."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following symbols is called the forward difference operator?",
       "o": [
        "\\(\\Delta\\)",
        "\\(\\nabla\\)",
        "\\(\\delta\\)"
       ],
       "a": 0,
       "why": "Correct. \\(\\Delta\\) is the forward difference operator: \\(\\Delta y_i=y_{i+1}-y_i\\). (L7, Forward differences)",
       "ow": [
        null,
        "\\(\\nabla\\) is the backward difference operator: \\(\\nabla y_1=y_1-y_0\\), written at the later value.",
        "\\(\\delta\\) is the letter of the absolute error in Lecture 1 (and of central differences in the course book)."
       ]
      },
      {
       "type": "mcq",
       "q": "The first three iterations of the Gauss-Seidel method for the following linear system, using \\(x^{(0)}=0\\), are\\[10x_1-x_2=9\\]\\[-x_1+10x_2-2x_3=7\\]\\[-2x_2+10x_3=6\\]",
       "o": [
        "9, 3.5, 4",
        "0.9, 0.7, 0.6",
        "0.8, 0.6, 0.7"
       ],
       "a": 1,
       "why": "Correct. This is the intended choice, but <b>no option is exact</b>. True first Gauss-Seidel iteration: 0.9, \\(\\frac{7+0.9}{10}=0.79\\), \\(\\frac{6+2(0.79)}{10}=0.758\\). The values 0.9, 0.7, 0.6 are the first <b>Jacobi</b> iteration (each right side over 10). It is marked because it is the only option with the right \\(x_1=0.9\\). (L3, Gauss-Seidel formula)",
       "ow": [
        "The first equation is \\(10x_1=9\\), so \\(x_1=0.9\\). Here 9 was not divided by 10.",
        null,
        "\\(x_1=\\frac{9}{10}\\) is 0.9, not 0.8, so this option is wrong from the first value in either method."
       ]
      },
      {
       "type": "mcq",
       "q": "Find f(3.5) if we have<br>x: 1, 2, 3, 4<br>y: 5, 2, 6, 3",
       "o": [
        "\\(y_p=1.543\\)",
        "\\(y_p=6.25\\)",
        "\\(y_p=2.566\\)"
       ],
       "a": 1,
       "why": "Correct. 3.5 is near the end: p = -0.5 and the last differences are -3, -7, -14. \\(3+(-0.5)(-3)+\\frac{(-0.5)(0.5)}{2}(-7)+\\frac{(-0.5)(0.5)(1.5)}{6}(-14)\\) \\(=3+1.5+0.875+0.875=6.25\\). (L7, Example 1)",
       "ow": [
        "Between x = 3 and x = 4 the data go from 6 to 3; the cubic there stays above 3 at 3.5, so 1.543 is too low.",
        null,
        "It is below both neighbours 6 and 3, while the formula adds positive terms to \\(y_n=3\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The second iteration of the Jacobi method for the following linear system, using \\(x^{(0)}=0\\), is\\[5x_1-2x_2+3x_3=-1\\]\\[-3x_1+9x_2+x_3=2\\]\\[2x_1-x_2-7x_3=3\\]",
       "o": [
        "\\(x_1=0.146,\\ x_2=0.203,\\ x_3=-0.517\\)",
        "\\(x_1=0.775,\\ x_2=0.888,\\ x_3=-0.665\\)",
        "\\(x_1=0.651,\\ x_2=0.572,\\ x_3=0.453\\)"
       ],
       "a": 0,
       "why": "Correct. Use the first iteration -0.200, 0.222, -0.429: \\(x_1=\\frac{-1+2(0.222)-3(-0.429)}{5}=0.146\\), \\(x_2=\\frac{2+3(-0.200)-(-0.429)}{9}=0.203\\), \\(x_3=\\frac{3-2(-0.200)+0.222}{-7}=-0.517\\). (L2, the first example)",
       "ow": [
        null,
        "\\(x_1=\\frac{-1+0.444+1.286}{5}=0.146\\); 0.775 is more than five times too big.",
        "\\(x_3\\) must be negative: \\(\\frac{3+0.4+0.222}{-7}\\) is about -0.517, not 0.453."
       ]
      },
      {
       "type": "mcq",
       "q": "The Newton forward interpolation formula is",
       "o": [
        "\\(f(x)=y_0+p\\Delta y_0+\\frac{p(p-1)}{2!}\\Delta^2y_0+\\cdots\\)",
        "\\(f(x)=2x+p\\Delta y_0+p(p-1)+\\cdots\\)",
        "\\(f(x)=y_0+y_1+2x\\)"
       ],
       "a": 0,
       "why": "Correct. Start at \\(y_0\\), then p times the first forward difference, then \\(\\frac{p(p-1)}{2!}\\) times the second, and so on. (L7, Newton's forward formula)",
       "ow": [
        null,
        "It starts with 2x in place of \\(y_0\\), and the second term has no \\(\\Delta^2y_0\\) and no 2!.",
        "At \\(x=x_0\\) we have p = 0 and must get \\(y_0\\); here we get \\(y_0+y_1+2x_0\\). There are no differences in it."
       ]
      },
      {
       "type": "mcq",
       "q": "The Runge-Kutta method of order four is",
       "o": [
        "\\(y_{n+1}=y_0+\\frac16+y_n\\)",
        "\\(y_{n+1}=y_n+\\frac16(k_1+2k_2+2k_3+k_4)\\)",
        "\\(y_{n+1}=y_n+\\frac12(k_1+k_2)\\)"
       ],
       "a": 1,
       "why": "Correct. Order four uses four slopes with the weights 1, 2, 2, 1 divided by 6. (L9, Fourth order Runge-Kutta method)",
       "ow": [
        "There is no k in it, so the slope \\(f(x,y)\\) is never used; it only adds the constant \\(\\frac16\\).",
        null,
        "This is the method of order <b>two</b>: it averages only two slopes."
       ]
      },
      {
       "type": "mcq",
       "q": "The first three iterations of Newton's method to find solutions accurate to the equation \\(x^3-3x^2-4=0\\), [1, 4], are",
       "o": [
        "\\(x_0=2.5,\\ x_1=4.4,\\ x_2=3.670,\\ x_3=3.35\\)",
        "\\(x_0=4,\\ x_1=7,\\ x_2=4.5,\\ x_3=8.7\\)",
        "\\(x_0=8,\\ x_1=6,\\ x_2=6,\\ x_3=5\\)"
       ],
       "a": 0,
       "why": "Correct. \\(x_0=\\frac{1+4}{2}=2.5\\), \\(x_1=2.5-\\frac{-7.125}{3.75}=4.4\\), \\(x_2=4.4-\\frac{23.104}{31.68}=3.6707\\). The next is 3.3969 and then 3.3562, so the printed 3.35 is not exact for \\(x_3\\), but no other option is possible. (L4, Newton-Raphson formula)",
       "ow": [
        null,
        "From \\(x_0=4\\) the formula gives \\(4-\\frac{12}{24}=3.5\\), not 7, and these values jump instead of settling.",
        "The start 8 is outside the interval [1, 4], and a value that repeats (6, 6) can never move to 5 after that."
       ]
      },
      {
       "type": "mcq",
       "q": "In Newton's backward difference formula, p is defined as",
       "o": [
        "\\(p=\\frac{x-x_n}{h}\\)",
        "\\(p=x-x_n\\)",
        "\\(p=\\frac{(x-x_n)^2}{h}\\)"
       ],
       "a": 0,
       "why": "Correct. The backward formula starts at the last value \\(x_n\\), so p measures from \\(x_n\\) in steps of h (p is negative inside the table). (L7, Newton's backward formula)",
       "ow": [
        null,
        "The distance is not divided by h. It would be right only when h happens to be 1.",
        "p counts steps of size h, so the distance is never squared in it."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following symbols is called the backward difference operator?",
       "o": [
        "\\(\\Delta\\)",
        "\\(\\nabla\\)",
        "\\(\\delta\\)"
       ],
       "a": 1,
       "why": "Correct. \\(\\nabla\\) is the backward difference operator: \\(\\nabla y_i=y_i-y_{i-1}\\). (L7, Backward differences)",
       "ow": [
        "\\(\\Delta\\) is the forward difference operator: \\(\\Delta y_0=y_1-y_0\\).",
        null,
        "\\(\\delta\\) is the letter of the absolute error in Lecture 1 (and of central differences in the course book)."
       ]
      },
      {
       "type": "mcq",
       "q": "The value of h in \\(\\int_{0.2}^{1.0}\\sqrt{1+x^3}\\,dx\\), using 8 intervals, is",
       "o": [
        "\\(h=0.2\\)",
        "\\(h=0.1\\)",
        "\\(h=0.4\\)"
       ],
       "a": 1,
       "why": "Correct. \\(h=\\frac{b-a}{n}=\\frac{1.0-0.2}{8}=0.1\\). The function under the integral is not needed. (L9, Step size)",
       "ow": [
        "With h = 0.2 the interval of length 0.8 would be cut into 4 parts, not 8.",
        null,
        "With h = 0.4 the interval of length 0.8 would be cut into 2 parts, not 8."
       ]
      },
      {
       "type": "mcq",
       "q": "The rounding of the number 0.12345 to 4 decimal places is",
       "o": [
        "0.1235",
        "0.2345",
        "0.4569"
       ],
       "a": 0,
       "why": "Correct. Keep 0.1234 and look at the next digit: it is 5, so round up to 0.1235. (L1, Rounding, the same number is on the slide)",
       "ow": [
        null,
        "The first decimal changed from 1 to 2; the digits were shifted, not rounded.",
        "It is far from 0.12345; a rounded number to 4 decimals differs by at most 0.00005."
       ]
      },
      {
       "type": "mcq",
       "q": "If we have the exact solution = 4.567 and the numerical solution = 3.476, then the error is",
       "o": [
        "1.091",
        "1.000",
        "2.666"
       ],
       "a": 0,
       "why": "Correct. \\(\\delta=|x-x_a|=|4.567-3.476|=1.091\\): subtract, then drop the sign. (L1, Absolute error)",
       "ow": [
        null,
        "It is the difference of the whole parts 4 - 3 only; the decimals 0.567 and 0.476 were ignored.",
        "3.476 + 2.666 = 6.142, not 4.567, so this cannot be the difference."
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Essay",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "a) For the following data, which is available for a function y = f(x), compute the value of the function at x = 0.1 and x = 0.7.<br>x: 0, 0.2, 0.4, 0.6, 0.8<br>y: 1.0, 0.808, 0.664, 0.616, 0.712",
       "ans": "The spacing is h = 0.2. First the difference table (each entry is the value below minus the value above).\\[\\begin{array}{r|r|r|r|r}y&\\Delta&\\Delta^2&\\Delta^3&\\Delta^4\\\\ \\hline 1&-0.192&0.048&0.048&0\\\\0.808&-0.144&0.096&0.048\\\\0.664&-0.048&0.144\\\\0.616&0.096\\\\0.712\\end{array}\\]The fourth difference is 0, so three differences are enough.<br><b>x = 0.1</b> is near the start: use the forward formula with the top row.\\[p=\\frac{0.1-0}{0.2}=0.5\\]\\[f(0.1)=1+0.5(-0.192)\\]\\[+\\frac{0.5(-0.5)}{2}(0.048)\\]\\[+\\frac{0.5(-0.5)(-1.5)}{6}(0.048)\\]\\[=1-0.096-0.006+0.003=0.901\\]<b>x = 0.7</b> is near the end: use the backward formula with the last number of each column (0.096, 0.144, 0.048).\\[p=\\frac{0.7-0.8}{0.2}=-0.5\\]\\[f(0.7)=0.712+(-0.5)(0.096)\\]\\[+\\frac{(-0.5)(0.5)}{2}(0.144)\\]\\[+\\frac{(-0.5)(0.5)(1.5)}{6}(0.048)\\]\\[=0.712-0.048-0.018-0.003=0.643\\]So <b>f(0.1) = 0.901</b> and <b>f(0.7) = 0.643</b>. Check: the table fits \\(x^3-x+1\\) exactly. (L7, Newton's forward and backward formulas)"
      },
      {
       "type": "written",
       "q": "b) Use the Newton-Raphson method to find solutions accurate to four decimal places for the equation \\(3x^2+3x-5=0\\).",
       "ans": "No interval is given, so check the signs.\\[f(x)=3x^2+3x-5,\\quad f'(x)=6x+3\\]\\[f(0)=-5,\\quad f(1)=1\\]The sign changes between 0 and 1, so \\(x_0=\\frac{0+1}{2}=0.5\\). Now use \\(x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\).\\[x_1=0.5-\\frac{-2.75}{6}=0.95833\\]\\[x_2=0.95833-\\frac{0.63021}{8.75}=0.88631\\]\\[x_3=0.88631-\\frac{0.01556}{8.31786}=0.88444\\]\\[x_4=0.88444-\\frac{0.00001}{8.30663}=0.88444\\]The first four decimals repeat, so we stop: <b>x ≈ 0.8844</b>. (The other root, -1.8844, is outside this interval.) Check: \\(\\frac{-3+\\sqrt{69}}{6}=0.88444\\). (L4, Newton-Raphson formula)"
      }
     ]
    },
    {
     "title": "Question 3 · Essay",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "Evaluate \\(\\int_0^1\\frac{dx}{1+x^2}\\) approximately, using<br>(a) the trapezoidal rule with n = 4<br>(b) Simpson's rule.",
       "ans": "Find h and the values of the function.\\[h=\\frac{1-0}{4}=0.25\\]x: 0, 0.25, 0.5, 0.75, 1<br>y: 1, 0.941176, 0.8, 0.64, 0.5<br><b>(a) Trapezoidal rule.</b>\\[T=\\frac h2\\left[y_0+y_4+2(y_1+y_2+y_3)\\right]\\]\\[=\\frac{0.25}{2}\\left[1.5+2(2.381176)\\right]\\]\\[=0.125(6.262353)=0.782794\\]<b>(b) Simpson's rule</b> (n = 4 is even, so it is allowed).\\[S=\\frac h3\\left[y_0+y_4+4(y_1+y_3)+2y_2\\right]\\]\\[=\\frac{0.25}{3}\\left[1.5+4(1.581176)+2(0.8)\\right]\\]\\[=\\frac{0.25}{3}(9.424706)=0.785392\\]The exact value is \\(\\tan^{-1}(1)=\\frac{\\pi}{4}=0.785398\\) (radians), so Simpson's rule is much closer. (L9, Trapezoidal rule and Simpson's rule)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2020/2021",
   "meta": "Final exam · 2 hours · 60 marks · BS213 · Dr. Shereen Magdy, Dr. Marwa Yahya",
   "note": "Transcribed from a clear scan of all 4 printed pages, found in two files. There is no official key: one solution on file was made by a student and was used only as a hint. Every answer is solved from the lectures and checked by computer. Misprints in Question 1: item 2 prints -1.6667 for -0.16667 and item 19 prints 0.5291 for 0.05291. Item 11 can be read in two ways (see its answer). The points of item 6 are printed (2.4) and (5.1) and mean (2, 4) and (5, 1). Some items print the index of the unknown above and the iteration below.",
   "sections": [
    {
     "title": "Question 1 · Multiple choice",
     "marks": "20 marks",
     "items": [
      {
       "type": "mcq",
       "q": "In Newton's backward difference formula, p is defined as",
       "o": [
        "\\(p=\\frac{x-x_n}{h}\\)",
        "\\(p=x-x_n\\)",
        "\\(p=\\frac{(x-x_n)^2}{h}\\)"
       ],
       "a": 0,
       "why": "Correct. The backward formula starts at the last value \\(x_n\\), so p measures from \\(x_n\\) in steps of h (p is negative inside the table). (L7, Newton's backward formula)",
       "ow": [
        null,
        "The distance is not divided by h. It would be right only when h happens to be 1.",
        "p counts steps of size h, so the distance is never squared in it."
       ]
      },
      {
       "type": "mcq",
       "q": "The first iteration of the Gauss-Seidel method for the following linear system, using \\(x^{(0)}=0\\), is\\[3x_1-x_2+x_3=1\\]\\[3x_1+6x_2+2x_3=0\\]\\[3x_1+3x_2+7x_3=4\\]",
       "o": [
        "\\(x_1=0.3333,\\ x_2=-1.6667,\\ x_3=0.5\\)",
        "\\(x_1=0.4444,\\ x_2=0.888,\\ x_3=0.666\\)",
        "\\(x_1=0.444,\\ x_2=0.345,\\ x_3=0.222\\)"
       ],
       "a": 0,
       "why": "Correct. \\(x_1=\\frac13=0.3333\\), \\(x_2=\\frac{0-3(0.3333)}{6}=-0.16667\\), \\(x_3=\\frac{4-1+0.5}{7}=0.5\\). The paper prints -1.6667: the decimal point is one place off. The other two values are right and no other option has a correct value, so this option is the one meant. (L3, solved exercise)",
       "ow": [
        null,
        "The first equation with zeros is \\(3x_1=1\\), so \\(x_1\\) is 0.3333, not 0.4444.",
        "\\(x_1\\) must be 0.3333, and \\(x_2=\\frac{-3x_1}{6}\\) must be negative, not 0.345."
       ]
      },
      {
       "type": "mcq",
       "q": "The numerical method for approximating a definite integral by using the trapezoidal rule is",
       "o": [
        "\\(\\int_a^bf(x)\\,dx=\\frac{b-a}{2}[f(x_0)+f(x_1)]\\)",
        "\\(\\int_a^bf(y)\\,dy\\)",
        "\\(\\frac{a-b}{2}[f(a)-f(b)]\\)"
       ],
       "a": 0,
       "why": "Correct. This is the rule with one strip: \\(x_0=a\\), \\(x_1=b\\), and the area of a trapezium is half the width times the sum of the two parallel sides. (L9, Trapezoidal rule)",
       "ow": [
        null,
        "This is only the integral itself with another letter; nothing is approximated.",
        "Both signs are wrong: a trapezium adds its two parallel sides, and its width is b - a."
       ]
      },
      {
       "type": "mcq",
       "q": "The linear Lagrange interpolating polynomial through \\((x_0,y_0)\\) and \\((x_1,y_1)\\) is",
       "o": [
        "\\(p(x)=l_0(x)f(x_0)+l_1(x)f(x_1)\\) \\(=\\frac{x-x_1}{x_0-x_1}f(x_0)+\\frac{x-x_0}{x_1-x_0}f(x_1)\\)",
        "\\(p(x)=f(x)+f(x_1)+7\\)",
        "\\(p(x)=l_0+f(x)+l_1f(x)\\)"
       ],
       "a": 0,
       "why": "Correct. Each fraction is 1 at its own node and 0 at the other one, so the polynomial gives \\(f(x_0)\\) at \\(x_0\\) and \\(f(x_1)\\) at \\(x_1\\). (L8, Linear Lagrange polynomial)",
       "ow": [
        null,
        "It adds a fixed 7 and uses the unknown f(x) itself; at \\(x=x_1\\) it does not give \\(f(x_1)\\).",
        "The first \\(l_0\\) must be multiplied by \\(f(x_0)\\), not added, and each value must be taken at its own node."
       ]
      },
      {
       "type": "mcq",
       "q": "In Newton's forward difference formula, p is defined as",
       "o": [
        "\\(p=\\frac{x-x_n}{h}\\)",
        "\\(p=x-x_n\\)",
        "\\(p=\\frac{x-x_0}{h}\\)"
       ],
       "a": 2,
       "why": "Correct. The forward formula starts at the first value \\(x_0\\), so p is the number of steps h from \\(x_0\\) to x. (L7, Newton's forward formula)",
       "ow": [
        "This is p of the <b>backward</b> formula: it measures from the last value \\(x_n\\).",
        "The distance is not divided by h. It would be right only when h happens to be 1.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The linear Lagrange interpolating polynomial that passes through the points (2, 4) and (5, 1) is",
       "o": [
        "\\(p(x)=x+5\\)",
        "\\(p(x)=3x-3\\)",
        "\\(p(x)=-x+6\\)"
       ],
       "a": 2,
       "why": "Correct. \\(p(x)=\\frac{x-5}{2-5}(4)+\\frac{x-2}{5-2}(1)\\) \\(=-\\frac43(x-5)+\\frac13(x-2)=-x+6\\). Check: it gives 4 at 2 and 1 at 5. (L8, the same example is solved on the slide)",
       "ow": [
        "Test the points: at \\(x=2\\) it gives 7 and at \\(x=5\\) it gives 10; the line must give 4 and 1.",
        "Test the points: at \\(x=2\\) it gives 3 and at \\(x=5\\) it gives 12; the line must give 4 and 1.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The absolute error, δ, is the magnitude of the error:",
       "o": [
        "\\(\\delta=|x-x_a|\\)",
        "\\(\\partial=s\\)",
        "\\(x_{n-1}\\)"
       ],
       "a": 0,
       "why": "Correct. The absolute error is the size of the difference between the true value x and the approximate value \\(x_a\\), without a sign. (L1, Absolute error)",
       "ow": [
        null,
        "It only names one symbol by another; it does not compare the true value with the approximate one.",
        "\\(x_{n-1}\\) is the previous iterate of a method, a value and not a difference between two values."
       ]
      },
      {
       "type": "mcq",
       "q": "If we have the exact solution = 4.567 and the numerical solution = 3.476, then the error is",
       "o": [
        "1.091",
        "1.000",
        "2.666"
       ],
       "a": 0,
       "why": "Correct. \\(\\delta=|x-x_a|=|4.567-3.476|=1.091\\): subtract, then drop the sign. (L1, Absolute error)",
       "ow": [
        null,
        "It is the difference of the whole parts 4 - 3 only; the decimals 0.567 and 0.476 were ignored.",
        "3.476 + 2.666 = 6.142, not 4.567, so this cannot be the difference."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following symbols is called the forward difference operator?",
       "o": [
        "\\(\\Delta\\)",
        "\\(\\nabla\\)",
        "\\(\\delta\\)"
       ],
       "a": 0,
       "why": "Correct. \\(\\Delta\\) is the forward difference operator: \\(\\Delta y_i=y_{i+1}-y_i\\). (L7, Forward differences)",
       "ow": [
        null,
        "\\(\\nabla\\) is the backward difference operator: \\(\\nabla y_1=y_1-y_0\\), written at the later value.",
        "\\(\\delta\\) is the letter of the absolute error in Lecture 1 (and of central differences in the course book)."
       ]
      },
      {
       "type": "mcq",
       "q": "Find f(3.5) if we have<br>x: 1, 2, 3, 4<br>y: 5, 2, 6, 3",
       "o": [
        "\\(y_p=1.543\\)",
        "\\(y_p=6.25\\)",
        "\\(y_p=2.566\\)"
       ],
       "a": 1,
       "why": "Correct. 3.5 is near the end: p = -0.5 and the last differences are -3, -7, -14. \\(3+(-0.5)(-3)+\\frac{(-0.5)(0.5)}{2}(-7)+\\frac{(-0.5)(0.5)(1.5)}{6}(-14)\\) \\(=3+1.5+0.875+0.875=6.25\\). (L7, Example 1)",
       "ow": [
        "Between x = 3 and x = 4 the data go from 6 to 3; the cubic there stays above 3 at 3.5, so 1.543 is too low.",
        null,
        "It is below both neighbours 6 and 3, while the formula adds positive terms to \\(y_n=3\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "To solve \\(x^2-3=0\\) by the Newton-Raphson technique, if the initial guess is \\(x_0=1\\), the subsequent estimate of x is",
       "o": [
        "1.732143",
        "1.5",
        "2"
       ],
       "a": 2,
       "why": "Correct. \\(f(1)=-2\\) and \\(f'(1)=2\\), so \\(x_1=1-\\frac{-2}{2}=2\\). Note: 1.732143 is \\(x_3\\) and is near the root \\(\\sqrt3=1.732051\\), so some students choose it, but subsequent to \\(x_0\\) means \\(x_1\\). (L4, Newton-Raphson formula)",
       "ow": [
        "This is \\(x_3\\), three steps after the start (2, 1.75, 1.732143). The subsequent estimate is the very next one.",
        "1.5 is the first step for \\(x^2-2=0\\); here the 3 gives \\(1+\\frac22=2\\).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "If \\(x_n\\) is the nth iterate, then the Newton-Raphson formula is",
       "o": [
        "\\(x_{n+1}=x_n+\\frac{f(x_{n+1})}{f'(x_{n+1})}\\)",
        "\\(x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\)",
        "\\(x_{n+1}=x_{n-1}-\\frac{f(x_{n+1})}{f'(x_{n+1})}\\)"
       ],
       "a": 1,
       "why": "Correct. It is Newton's formula from the Taylor series: from the current value subtract f over its derivative. (L4, Newton-Raphson formula)",
       "ow": [
        "Two faults: the sign must be minus, and the right side uses \\(x_{n+1}\\), the value we are still looking for.",
        null,
        "It starts from \\(x_{n-1}\\) and puts the unknown \\(x_{n+1}\\) on the right side; the step must use only the current value \\(x_n\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The second iteration of the Jacobi method for the following linear system, using \\(x^{(0)}=0\\), is\\[5x_1-2x_2+3x_3=-1\\]\\[-3x_1+9x_2+x_3=2\\]\\[2x_1-x_2-7x_3=3\\]",
       "o": [
        "\\(x_1=0.146,\\ x_2=0.203,\\ x_3=-0.517\\)",
        "\\(x_1=0.775,\\ x_2=0.888,\\ x_3=-0.665\\)",
        "\\(x_1=0.651,\\ x_2=0.572,\\ x_3=0.453\\)"
       ],
       "a": 0,
       "why": "Correct. Use the first iteration -0.200, 0.222, -0.429: \\(x_1=\\frac{-1+2(0.222)-3(-0.429)}{5}=0.146\\), \\(x_2=\\frac{2+3(-0.200)-(-0.429)}{9}=0.203\\), \\(x_3=\\frac{3-2(-0.200)+0.222}{-7}=-0.517\\). (L2, the first example)",
       "ow": [
        null,
        "\\(x_1=\\frac{-1+0.444+1.286}{5}=0.146\\); 0.775 is more than five times too big.",
        "\\(x_3\\) must be negative: \\(\\frac{3+0.4+0.222}{-7}\\) is about -0.517, not 0.453."
       ]
      },
      {
       "type": "mcq",
       "q": "The Newton forward interpolation formula is",
       "o": [
        "\\(f(x)=y_0+p\\Delta y_0+\\frac{p(p-1)}{2!}\\Delta^2y_0+\\cdots\\)",
        "\\(f(x)=2x+p\\Delta y_0+p(p-1)\\)",
        "\\(f(x)=y_0+y_1+2x\\)"
       ],
       "a": 0,
       "why": "Correct. Start at \\(y_0\\), then p times the first forward difference, then \\(\\frac{p(p-1)}{2!}\\) times the second, and so on. (L7, Newton's forward formula)",
       "ow": [
        null,
        "It starts with 2x in place of \\(y_0\\), and the second term has no \\(\\Delta^2y_0\\) and no 2!.",
        "At \\(x=x_0\\) we have p = 0 and must get \\(y_0\\); here we get \\(y_0+y_1+2x_0\\). There are no differences in it."
       ]
      },
      {
       "type": "mcq",
       "q": "Find f(1.1) if we have<br>x: 1, 2, 3, 4<br>y: 5, 2, 6, 3",
       "o": [
        "\\(y_p=3.986\\)",
        "\\(y_p=1.345\\)",
        "\\(y_p=4.521\\)"
       ],
       "a": 0,
       "why": "Correct. 1.1 is near the start: p = 0.1 and the top differences are -3, 7, -14. \\(5+0.1(-3)+\\frac{0.1(-0.9)}{2}(7)+\\frac{0.1(-0.9)(-1.9)}{6}(-14)\\) \\(=5-0.3-0.315-0.399=3.986\\). (L7, Example 1)",
       "ow": [
        null,
        "It is below every value of the table; just after x = 1 the curve is still close to 5.",
        "Even the straight part gives 5 - 0.3 = 4.7, and the next two terms take away 0.315 and 0.399 more."
       ]
      },
      {
       "type": "mcq",
       "q": "Simpson's rule for \\(\\int_a^bf(x)\\,dx\\) is",
       "o": [
        "\\(\\frac h3\\left[(y_0+y_n)+4y_{odd}+2y_{even}\\right]\\)",
        "\\(\\frac h2\\left[y_0+y_n\\right]\\)",
        "\\(\\frac h3\\left[y_3+y_4\\right]\\)"
       ],
       "a": 0,
       "why": "Correct. The ends are taken once, the odd values \\(y_1,y_3,\\ldots\\) four times and the inner even values \\(y_2,y_4,\\ldots\\) twice; n must be even. (L9, Simpson's rule)",
       "ow": [
        null,
        "\\(\\frac h2\\) belongs to the trapezoidal rule, and all the middle values are missing here.",
        "It uses only two values of the table and has no weights 4 and 2."
       ]
      },
      {
       "type": "mcq",
       "q": "The value of h in Simpson's rule and the trapezoidal rule is",
       "o": [
        "\\(h=\\frac{b-a}{2}\\)",
        "\\(h=\\frac{b-a}{3}\\)",
        "\\(h=\\frac{b-a}{n}\\)"
       ],
       "a": 2,
       "why": "Correct. The interval [a, b] is cut into n equal parts, so each part has the width \\(\\frac{b-a}{n}\\). (L9, Step size h)",
       "ow": [
        "This is right only when n = 2; the rule must work for any number of intervals.",
        "The 3 comes from the factor \\(\\frac h3\\) in Simpson's rule, not from h itself.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The value of \\(x_0\\) in the Newton-Raphson method (when the root is in [a, b]) is",
       "o": [
        "\\(x_0=\\frac{a+b}{2}\\)",
        "\\(x_0=\\frac{a-b}{2}\\)",
        "\\(x_0=\\frac{a+b}{3}\\)"
       ],
       "a": 0,
       "why": "Correct. The course starts Newton's method in the middle of the interval where the sign changes, for example [0, 1] gives \\(x_0=0.5\\). (L4, Choosing the start value)",
       "ow": [
        null,
        "This is minus half the length of the interval, so it is usually outside it: for [1, 4] it gives -1.5.",
        "It is not the middle, and it can fall outside the interval: for [3, 4] it gives 2.33."
       ]
      },
      {
       "type": "mcq",
       "q": "The third iteration of the Gauss-Seidel method for the following linear system, using \\(x^{(0)}=0\\), is\\[3x_1-x_2+x_3=1\\]\\[3x_1+6x_2+2x_3=0\\]\\[3x_1+3x_2+7x_3=4\\]",
       "o": [
        "\\(x_1=0.5291,\\ x_2=-0.2328,\\ x_3=0.648526\\)",
        "\\(x_1=0.76,\\ x_2=0.999,\\ x_3=0.546\\)",
        "\\(x_1=0.983,\\ x_2=0.811,\\ x_3=0.777\\)"
       ],
       "a": 0,
       "why": "Correct. Iterations: (0.3333, -0.1667, 0.5), (0.1111, -0.2222, 0.6190), (0.05291, -0.23280, 0.648526). The paper prints 0.5291 for 0.05291: a zero was lost. The other two values match exactly and fit no other option, so this option is the one meant. (L3, solved exercise)",
       "ow": [
        null,
        "\\(x_2=-\\frac{3x_1+2x_3}{6}\\) must be negative when the others are positive; 0.999 cannot be.",
        "\\(x_2\\) must be negative here, and \\(x_1\\) falls: 0.3333, 0.1111, 0.0529, so it cannot be 0.983."
       ]
      },
      {
       "type": "mcq",
       "q": "Rounding: \\(\\frac13\\) rounded to 4 decimal places is",
       "o": [
        "0.456",
        "0.3333",
        "0.467"
       ],
       "a": 1,
       "why": "Correct. \\(\\frac13=0.33333\\ldots\\) The fifth decimal is 3, below 5, so we round down and keep 0.3333. (L1, Rounding)",
       "ow": [
        "\\(\\frac13\\) starts with 0.3, and 0.456 has only three decimals.",
        null,
        "3 times 0.467 is 1.401, far from 1, and it has only three decimals."
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Essay",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "1) Find the first three iterations of the Gauss-Seidel method for the following linear system, using \\(x^{(0)}=0\\).\\[10x_1-x_2=9\\]\\[-x_1+10x_2-2x_3=7\\]\\[-2x_2+10x_3=6\\]",
       "ans": "Solve each equation for its diagonal unknown and use every new value at once.\\[x_1^{(k)}=\\frac{1}{10}\\left[9+x_2^{(k-1)}\\right]\\]\\[x_2^{(k)}=\\frac{1}{10}\\left[7+x_1^{(k)}+2x_3^{(k-1)}\\right]\\]\\[x_3^{(k)}=\\frac{1}{10}\\left[6+2x_2^{(k)}\\right]\\]<b>Iteration 1.</b>\\[x_1=\\frac{9+0}{10}=0.9\\]\\[x_2=\\frac{7+0.9+0}{10}=0.79\\]\\[x_3=\\frac{6+2(0.79)}{10}=0.758\\]<b>Iteration 2.</b>\\[x_1=\\frac{9+0.79}{10}=0.979\\]\\[x_2=\\frac{7+0.979+2(0.758)}{10}=0.9495\\]\\[x_3=\\frac{6+2(0.9495)}{10}=0.7899\\]<b>Iteration 3.</b>\\[x_1=\\frac{9+0.9495}{10}=0.99495\\]\\[x_2=\\frac{7+0.99495+2(0.7899)}{10}=0.957475\\]\\[x_3=\\frac{6+2(0.957475)}{10}=0.791495\\]After three iterations: <b>0.99495, 0.957475, 0.791495</b>. The exact solution is 0.99579, 0.95789, 0.79158, so it is already very close. (L3, Gauss-Seidel formula)"
      },
      {
       "type": "written",
       "q": "2) For the following data, which is available for a function y = f(x), compute the value of the function at x = 0.1 and x = 0.7.<br>x: 0, 0.2, 0.4, 0.6, 0.8<br>y: 1.0, 0.808, 0.664, 0.616, 0.712",
       "ans": "The spacing is h = 0.2. First the difference table (each entry is the value below minus the value above).\\[\\begin{array}{r|r|r|r|r}y&\\Delta&\\Delta^2&\\Delta^3&\\Delta^4\\\\ \\hline 1&-0.192&0.048&0.048&0\\\\0.808&-0.144&0.096&0.048\\\\0.664&-0.048&0.144\\\\0.616&0.096\\\\0.712\\end{array}\\]The fourth difference is 0, so three differences are enough.<br><b>x = 0.1</b> is near the start: use the forward formula with the top row.\\[p=\\frac{0.1-0}{0.2}=0.5\\]\\[f(0.1)=1+0.5(-0.192)\\]\\[+\\frac{0.5(-0.5)}{2}(0.048)\\]\\[+\\frac{0.5(-0.5)(-1.5)}{6}(0.048)\\]\\[=1-0.096-0.006+0.003=0.901\\]<b>x = 0.7</b> is near the end: use the backward formula with the last number of each column (0.096, 0.144, 0.048).\\[p=\\frac{0.7-0.8}{0.2}=-0.5\\]\\[f(0.7)=0.712+(-0.5)(0.096)\\]\\[+\\frac{(-0.5)(0.5)}{2}(0.144)\\]\\[+\\frac{(-0.5)(0.5)(1.5)}{6}(0.048)\\]\\[=0.712-0.048-0.018-0.003=0.643\\]So <b>f(0.1) = 0.901</b> and <b>f(0.7) = 0.643</b>. Check: the table fits \\(x^3-x+1\\) exactly. (L7, Newton's forward and backward formulas)"
      }
     ]
    },
    {
     "title": "Question 3 · Essay",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "1) Use the Newton-Raphson method to find solutions accurate to four decimal places for the equation \\(3x^2+3x-5=0\\), [0, 1].",
       "ans": "The interval is [0, 1]; the signs confirm it.\\[f(x)=3x^2+3x-5,\\quad f'(x)=6x+3\\]\\[f(0)=-5,\\quad f(1)=1\\]The sign changes between 0 and 1, so \\(x_0=\\frac{0+1}{2}=0.5\\). Now use \\(x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\).\\[x_1=0.5-\\frac{-2.75}{6}=0.95833\\]\\[x_2=0.95833-\\frac{0.63021}{8.75}=0.88631\\]\\[x_3=0.88631-\\frac{0.01556}{8.31786}=0.88444\\]\\[x_4=0.88444-\\frac{0.00001}{8.30663}=0.88444\\]The first four decimals repeat, so we stop: <b>x ≈ 0.8844</b>. (The other root, -1.8844, is outside this interval.) Check: \\(\\frac{-3+\\sqrt{69}}{6}=0.88444\\). (L4, Newton-Raphson formula)"
      },
      {
       "type": "written",
       "q": "2) Evaluate \\(\\int_0^1\\frac{dx}{1+x^2}\\) approximately, using<br>(a) the trapezoidal rule with n = 4<br>(b) Simpson's rule.",
       "ans": "Find h and the values of the function.\\[h=\\frac{1-0}{4}=0.25\\]x: 0, 0.25, 0.5, 0.75, 1<br>y: 1, 0.941176, 0.8, 0.64, 0.5<br><b>(a) Trapezoidal rule.</b>\\[T=\\frac h2\\left[y_0+y_4+2(y_1+y_2+y_3)\\right]\\]\\[=\\frac{0.25}{2}\\left[1.5+2(2.381176)\\right]\\]\\[=0.125(6.262353)=0.782794\\]<b>(b) Simpson's rule</b> (n = 4 is even, so it is allowed).\\[S=\\frac h3\\left[y_0+y_4+4(y_1+y_3)+2y_2\\right]\\]\\[=\\frac{0.25}{3}\\left[1.5+4(1.581176)+2(0.8)\\right]\\]\\[=\\frac{0.25}{3}(9.424706)=0.785392\\]The exact value is \\(\\tan^{-1}(1)=\\frac{\\pi}{4}=0.785398\\) (radians), so Simpson's rule is much closer. (L9, Trapezoidal rule and Simpson's rule)"
      }
     ]
    },
    {
     "title": "Question 4 · Essay",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "Approximate f(3) from the following table.<br>x: 2, 2.75, 4<br>f(x): \\(\\frac12\\), \\(\\frac{4}{11}\\), \\(\\frac14\\)",
       "ans": "The x values are not equally spaced, so use the Lagrange polynomial of degree 2. Weights at x = 3:\\[L_0=\\frac{(3-2.75)(3-4)}{(2-2.75)(2-4)}=\\frac{-0.25}{1.5}=-\\frac16\\]\\[L_1=\\frac{(3-2)(3-4)}{(2.75-2)(2.75-4)}=\\frac{-1}{-0.9375}=\\frac{16}{15}\\]\\[L_2=\\frac{(3-2)(3-2.75)}{(4-2)(4-2.75)}=\\frac{0.25}{2.5}=\\frac1{10}\\]The weights add up to 1. Now multiply by the values.\\[f(3)\\approx-\\frac16\\cdot\\frac12+\\frac{16}{15}\\cdot\\frac{4}{11}+\\frac1{10}\\cdot\\frac14\\]\\[=-0.083333+0.387879+0.025\\]\\[=\\frac{29}{88}=0.32955\\]So <b>f(3) ≈ 0.32955</b>. The table belongs to \\(f(x)=\\frac1x\\), so the true value is 0.33333. The polynomial itself is \\(\\frac{1}{22}x^2-\\frac{35}{88}x+\\frac{49}{44}\\). (L8, the quadratic example)"
      }
     ]
    }
   ]
  }
 ]
};
