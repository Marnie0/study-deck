// Practice questions written for Study Deck (not the professor's), per lecture.
window.EXTRA = window.EXTRA || {};
EXTRA.num = {
 "1": [
  {
   "q": "9.99996 rounded to 4 decimal places is",
   "o": [
    [
     "10.0000",
     "Correct. The fifth decimal is 6, so 1 is added to 9.9999 and the nines carry over."
    ],
    [
     "9.9999",
     "This chops the number, but the fifth decimal is 6 and needs rounding up."
    ],
    [
     "9.9990",
     "The last 9 was changed to 0 but the carry was forgotten; adding 0.0001 to 9.9999 gives 10.0000."
    ],
    [
     "10.0001",
     "One was added twice: 9.9999 + 0.0001 is exactly 10.0000."
    ]
   ],
   "a": 0
  },
  {
   "q": "0.027184 rounded to 3 significant figures is",
   "o": [
    [
     "0.027",
     "This is 3 decimal places; it has only two significant figures."
    ],
    [
     "0.0272",
     "Correct. Counting starts at the 2: keep 0.0271, and the next digit 8 rounds it up."
    ],
    [
     "0.0271",
     "This chops, but the next digit is 8, so the last digit must go up."
    ],
    [
     "0.02718",
     "This has four significant figures (2, 7, 1, 8), one more than asked."
    ]
   ],
   "a": 1
  },
  {
   "q": "Measurement A: true 100, measured 99. Measurement B: true 5, measured 4.9. Which statement is right?",
   "o": [
    [
     "B is more accurate, because 0.1 is less than 1",
     "This compares absolute errors of two numbers of very different size; accuracy is judged by the relative error."
    ],
    [
     "They are equally accurate, both measured low",
     "Both errors are positive, but the sign says nothing about the size of the relative error."
    ],
    [
     "They cannot be compared without a tolerance",
     "A tolerance is needed to stop an iteration, not to compare two relative errors."
    ],
    [
     "A is more accurate, because 1% is less than 2%",
     "Correct. \\(\\varepsilon_t\\) is 1/100 for A and 0.1/5 for B, although A has the larger absolute error."
    ]
   ],
   "a": 3
  },
  {
   "q": "The true value is 250 and the approximate value is 245. The relative error with respect to the approximate value is about",
   "o": [
    [
     "2.041%",
     "Correct. 5 / 245 = 0.02041: the approximate value is in the bottom."
    ],
    [
     "2.000%",
     "This is 5 / 250, the relative error \\(\\varepsilon_t\\) with respect to the true value."
    ],
    [
     "5.000%",
     "The absolute error is 5; it was given a percent sign without dividing."
    ],
    [
     "98.00%",
     "This is \\(\\frac{x_a}{x}\\) = 245/250; the 1 was not subtracted from it."
    ]
   ],
   "a": 0
  },
  {
   "q": "An iterative method gives 2.50 and then 2.48. What is the absolute relative approximate error?",
   "o": [
    [
     "0.8000%",
     "This divides by the previous value 2.50; the definition uses the present one."
    ],
    [
     "2.0000%",
     "This is the difference 0.02 times 100, with no division by the value."
    ],
    [
     "0.8065%",
     "Correct. |2.48 - 2.50| / 2.48 = 0.008065, with the present value in the bottom."
    ],
    [
     "99.2000%",
     "This is the ratio 2.48/2.50; the error is how far this ratio is from 1."
    ]
   ],
   "a": 2
  },
  {
   "q": "To be sure of at least 4 correct significant digits, \\(|\\epsilon_a|\\) must be at most",
   "o": [
    [
     "0.5%",
     "This is the limit for \\(m=2\\), because then the power is \\(10^0=1\\)."
    ],
    [
     "0.05%",
     "This is the limit for \\(m=3\\); one more digit needs a limit ten times smaller."
    ],
    [
     "0.00005%",
     "This uses \\(10^{-4}\\); the exponent is \\(2-m\\), not \\(-m\\)."
    ],
    [
     "0.005%",
     "Correct. \\(0.5\\times10^{2-4}=0.5\\times10^{-2}=0.005\\) percent; the formula already gives a percentage."
    ]
   ],
   "a": 3
  },
  {
   "q": "An iteration ends with \\(|\\epsilon_a|=0.03\\%\\). At least how many significant digits are correct?",
   "o": [
    [
     "4",
     "Four digits need at most 0.005%, and 0.03% is six times larger."
    ],
    [
     "3",
     "Correct. \\(0.03\\le0.05\\) (limit for 3) but \\(0.03\\gt0.005\\) (limit for 4)."
    ],
    [
     "2",
     "Two digits need only 0.5%; the error already passes the stricter limit 0.05%."
    ],
    [
     "5",
     "Five digits need at most 0.0005%, far below the error reached here."
    ]
   ],
   "a": 1
  },
  {
   "q": "\\(\\int_0^2x^2dx\\) is approximated by two rectangles of width 1 with heights at the left ends (0 and 1). The truncation error is about",
   "o": [
    [
     "1.0000",
     "This is the approximate area itself, not its distance from the exact value."
    ],
    [
     "2.6667",
     "This is the exact integral \\(\\frac83\\); the approximate area 1 was not subtracted."
    ],
    [
     "1.6667",
     "Correct. Exact \\(\\frac83=2.6667\\); rectangles \\(0\\cdot1+1\\cdot1=1\\); the difference is 1.6667."
    ],
    [
     "\\(-2.3333\\)",
     "This uses the right ends (1 and 4), so the area is 5 and too large."
    ]
   ],
   "a": 2
  },
  {
   "q": "\\(e=2.71828\\) is approximated by three terms, \\(1+1+\\frac1{2!}\\). The absolute error is about",
   "o": [
    [
     "0.2183",
     "Correct. The sum is 2.5 and 2.71828 - 2.5 = 0.21828."
    ],
    [
     "0.7183",
     "This stops after two terms: 2.71828 - 2 = 0.71828; the term 1/2! was forgotten."
    ],
    [
     "0.0516",
     "This adds a fourth term, 1/3!, so the sum becomes 2.6667."
    ],
    [
     "0.0803",
     "This is the relative error 0.21828 / 2.71828, not the absolute one."
    ]
   ],
   "a": 0
  },
  {
   "q": "The true value is 8 and the relative error with respect to it is 0.5%. The absolute error is",
   "o": [
    [
     "4",
     "This multiplies 0.5 by 8 without first changing the percentage to 0.005."
    ],
    [
     "0.04",
     "Correct. \\(\\delta=\\varepsilon_t\\cdot|x|=0.005\\times8=0.04\\): turn the percentage into a fraction, then multiply by the true value."
    ],
    [
     "0.0625",
     "This divides 0.5 by 8; the absolute error is the relative error times the value."
    ],
    [
     "0.005",
     "This is the relative error written as a fraction, before multiplying by 8."
    ]
   ],
   "a": 1
  },
  {
   "q": "A number is correctly rounded to 4 decimal places. What is the largest possible absolute error made by rounding?",
   "o": [
    [
     "0.0001",
     "This is a full unit in the fourth decimal; chopping can come close to it, rounding cannot."
    ],
    [
     "0.0005",
     "This is half a unit in the third decimal, the limit for 3 decimal places."
    ],
    [
     "0",
     "Only numbers that already end by the fourth decimal are rounded with no error."
    ],
    [
     "0.00005",
     "Correct. The rounded number is never further away than half a unit in the fourth decimal. ‡"
    ]
   ],
   "a": 3
  },
  {
   "q": "Which of these is NOT in the lecture's list of reasons for using an approximation?",
   "o": [
    [
     "The true value is always an irrational number",
     "Correct. The lecture never says this; a true value such as 59.5 is not irrational."
    ],
    [
     "Imperfect physical measurements",
     "This is the second reason on the slide: instruments do not give exact values."
    ],
    [
     "An imperfect mathematical model of a physical system",
     "This is the last reason on the slide: the equation may not describe reality exactly."
    ],
    [
     "Propagation of errors in exact computations",
     "This is the third reason: an error in the data is carried into the results."
    ]
   ],
   "a": 0
  }
 ],
 "2": [
  {
   "q": "Using Jacobi from a zero start, the second iteration of\\[8x_1+2x_2=20\\]\\[x_1-5x_2=-11\\]is",
   "o": [
    [
     "\\(1.825,\\ 2.565\\)",
     "This is the second Gauss-Seidel iteration, with new values used at once."
    ],
    [
     "\\(1.95,\\ 2.7\\)",
     "Correct. First iteration \\((2.5,\\ 2.2)\\). Then \\(\\frac{20-4.4}{8}=1.95\\) and \\(\\frac{11+2.5}{5}=2.7\\)."
    ],
    [
     "\\(1.95,\\ -2.7\\)",
     "Dividing by \\(-5\\) changes all the signs of row 2: \\(\\frac{-11-2.5}{-5}=+2.7\\)."
    ],
    [
     "\\(3.05,\\ 1.7\\)",
     "The off-diagonal terms were moved without changing their signs."
    ]
   ],
   "a": 1
  },
  {
   "q": "For the system\\[10x_1+2x_2+x_3=9\\]\\[x_1+5x_2-x_3=8\\]\\[2x_1+x_2+8x_3=12\\]with the start \\(x^{(0)}=(1,1,1)\\), the first Jacobi iteration is",
   "o": [
    [
     "\\(0.9,\\ 1.6,\\ 1.5\\)",
     "This is \\(\\frac{b_i}{a_{ii}}\\), which is right only for a zero start. Here the start is \\((1,1,1)\\)."
    ],
    [
     "\\(0.6,\\ 1.68,\\ 1.14\\)",
     "Here the new values 0.6 and 1.68 were used inside the same iteration: Gauss-Seidel."
    ],
    [
     "\\(1.2,\\ 1.6,\\ 1.875\\)",
     "The terms in rows 1 and 3 were added instead of subtracted."
    ],
    [
     "\\(0.6,\\ 1.6,\\ 1.125\\)",
     "Correct. Put 1 for every unknown on the right side: \\(\\frac{9-2-1}{10}\\), \\(\\frac{8-1+1}{5}\\), \\(\\frac{12-2-1}{8}\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "For the system\\[5x_1-x_2+2x_3=12\\]\\[2x_1+10x_2-x_3=11\\]\\[x_1-2x_2+4x_3=6\\]the third row of \\(T=D^{-1}(L+U)\\) is",
   "o": [
    [
     "\\(\\left(-\\frac14,\\ \\frac12,\\ 0\\right)\\)",
     "Correct. \\(x_3=\\frac14[6-x_1+2x_2]\\), so the coefficients are \\(-\\frac14\\), \\(\\frac24\\) and 0."
    ],
    [
     "\\(\\left(\\frac14,\\ -\\frac12,\\ 0\\right)\\)",
     "The signs of A were kept. L and U carry the opposite signs."
    ],
    [
     "\\(\\left(-1,\\ 2,\\ 0\\right)\\)",
     "This is the row of \\(L+U\\) before multiplying by \\(D^{-1}\\), that is, before dividing by 4."
    ],
    [
     "\\(\\left(-\\frac14,\\ \\frac12,\\ 1\\right)\\)",
     "The diagonal of T is always 0, since an unknown does not appear in its own rewritten equation."
    ]
   ],
   "a": 0
  },
  {
   "q": "For the same kind of system, \\(Ax=b\\) with diagonal 5, 10, 4 and \\(b=(12,11,6)^t\\), the vector \\(c=D^{-1}b\\) is",
   "o": [
    [
     "\\((60,\\ 110,\\ 24)^t\\)",
     "This is \\(Db\\): it multiplies by the diagonal instead of dividing."
    ],
    [
     "\\((12,\\ 11,\\ 6)^t\\)",
     "This is b itself; the factor \\(D^{-1}\\) is missing."
    ],
    [
     "\\((2.4,\\ 1.1,\\ 1.5)^t\\)",
     "Correct. Divide each \\(b_i\\) by \\(a_{ii}\\). With a zero start, c is also the first iteration."
    ],
    [
     "\\((-2.4,\\ -1.1,\\ -1.5)^t\\)",
     "The constant keeps its sign. Only the terms with unknowns change sign when they move."
    ]
   ],
   "a": 2
  },
  {
   "q": "What happens if the exact solution of the system is used as the start \\(x^{(0)}\\) of the Jacobi method?",
   "o": [
    [
     "The first iteration returns zeros for all the unknowns",
     "Zeros are a common start, not a result; nothing in the formula sends the solution to zero."
    ],
    [
     "The first iteration returns the same values",
     "Correct. The exact solution satisfies every rewritten equation, so \\(x^{(1)}=x^{(0)}\\)."
    ],
    [
     "The method divides by zero in the first iteration",
     "Division is by \\(a_{ii}\\), which does not depend on the start."
    ],
    [
     "The method moves away from the solution at once",
     "The values cannot move: substituting the solution gives back the solution."
    ]
   ],
   "a": 1
  },
  {
   "q": "True or false: in one Jacobi iteration we may compute \\(x_3^{(k)}\\) before \\(x_1^{(k)}\\) and get the same results.",
   "o": [
    [
     "True",
     "Correct. All values on the right are from iteration k - 1, so the order of computing does not matter."
    ],
    [
     "False",
     "The order matters in Gauss-Seidel. In Jacobi no new value is used inside the iteration."
    ]
   ],
   "a": 0
  },
  {
   "q": "The rewritten equation \\(x_2=\\frac18[5+3x_1-2x_3]\\) came from which original equation?",
   "o": [
    [
     "\\(3x_1+8x_2-2x_3=5\\)",
     "This equation gives \\(\\frac18[5-3x_1+2x_3]\\), with both signs opposite."
    ],
    [
     "\\(8x_1-3x_2+2x_3=5\\)",
     "Here 8 multiplies \\(x_1\\); the division by 8 in the given line belongs to \\(x_2\\)."
    ],
    [
     "\\(-3x_1+x_2+2x_3=40\\)",
     "The diagonal 8 disappeared and b was multiplied: solving this for \\(x_2\\) gives \\(40+3x_1-2x_3\\)."
    ],
    [
     "\\(-3x_1+8x_2+2x_3=5\\)",
     "Correct. Multiply by 8 and move the unknowns back: \\(8x_2=5+3x_1-2x_3\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "A program runs the Jacobi method and stops because k became larger than N. What does this mean?",
   "o": [
    [
     "The exact solution was reached before the last allowed iteration",
     "In that case the change would be below TOL and the stop would come from Step 4."
    ],
    [
     "The number of unknowns of the system is larger than N",
     "N is the maximum number of iterations; the number of unknowns is n."
    ],
    [
     "The tolerance was not reached within the allowed number of iterations",
     "Correct. Step 7 gives the last values, but the test of Step 4 never succeeded."
    ],
    [
     "The matrix has a zero on its main diagonal in some row",
     "That would stop the work at once with a division by zero, not after N rounds."
    ]
   ],
   "a": 2
  },
  {
   "q": "In Example 1 of the lecture, \\(x^{(9)}=(0.9997,2.0004,-1.0004,1.0006)\\) and \\(x^{(10)}=(1.0001,1.9998,-0.9998,0.9998)\\). Which unknown has the largest change?",
   "o": [
    [
     "\\(x_2\\)",
     "Its change is 0.0006. It has the largest <b>value</b> (1.9998), which goes in the denominator."
    ],
    [
     "\\(x_4\\)",
     "Correct. The changes are 0.0004, 0.0006, 0.0006 and 0.0008, so \\(x_4\\) gives \\(8.0\\times10^{-4}\\)."
    ],
    [
     "\\(x_1\\)",
     "Its change is 0.0004, the smallest of the four differences."
    ],
    [
     "\\(x_3\\)",
     "Its change is \\(|-0.9998+1.0004|=0.0006\\), smaller than that of \\(x_4\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "The first Jacobi iteration from a zero start for this system is\\[4x_1+x_2-x_3+x_4=-2\\]\\[x_1+4x_2-x_3-x_4=-1\\]\\[-x_1-x_2+5x_3+x_4=0\\]\\[x_1-x_2+x_3+3x_4=1\\]",
   "o": [
    [
     "\\(-0.5,\\ -0.25,\\ 0,\\ 0.3333\\)",
     "Correct. Each right-hand side over its diagonal coefficient: \\(\\frac{-2}{4},\\ \\frac{-1}{4},\\ \\frac05,\\ \\frac13\\)."
    ],
    [
     "\\(-0.5,\\ -0.125,\\ -0.125,\\ 0.5\\)",
     "This is the first Gauss-Seidel iteration, where each new value is used at once."
    ],
    [
     "\\(0.5,\\ 0.25,\\ 0,\\ 0.3333\\)",
     "The minus signs of the first two right-hand sides were lost."
    ],
    [
     "\\(-0.5,\\ -0.25,\\ 0.2,\\ 0.3333\\)",
     "\\(b_3=0\\), so \\(x_3=\\frac05=0\\). The value 0.2 is \\(\\frac15\\), as if the right side were 1."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which quantity is \\(\\|(3,\\ -7,\\ 5)\\|_\\infty\\)?",
   "o": [
    [
     "5",
     "This is the largest entry if signs are kept, but the norm takes absolute values first."
    ],
    [
     "15",
     "This is the sum of the absolute values, which is a different norm (the 1-norm ‡)."
    ],
    [
     "1",
     "This is the plain sum \\(3-7+5\\); a norm does not add signed values."
    ],
    [
     "7",
     "Correct. The largest absolute value is \\(|-7|=7\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which statement correctly compares direct and iterative methods for linear systems?",
   "o": [
    [
     "A direct method needs an initial guess for each one of the unknowns first",
     "The initial guess belongs to iterative methods; elimination works directly on the coefficients."
    ],
    [
     "An iterative method always gives the exact solution in n steps",
     "It gives approximations, and the number of iterations depends on the tolerance."
    ],
    [
     "An iterative method improves a guess step by step until the change is small",
     "Correct. A direct method, like Gaussian elimination, has a fixed number of steps instead."
    ],
    [
     "A direct method has no round-off errors even in large systems",
     "The course book says elimination is prone to large round-off errors for a large set of equations."
    ]
   ],
   "a": 2
  }
 ],
 "3": [
  {
   "q": "Using Gauss-Seidel from a zero start, the second iteration of\\[8x_1+2x_2=20\\]\\[x_1-5x_2=-11\\]is",
   "o": [
    [
     "\\(1.95,\\ 2.7\\)",
     "This is the second Jacobi iteration of the same system."
    ],
    [
     "\\(2.5,\\ 2.7\\)",
     "This is the first Gauss-Seidel iteration, before the second round."
    ],
    [
     "\\(1.825,\\ 2.565\\)",
     "Correct. First iteration \\((2.5,\\ 2.7)\\). Then \\(\\frac{20-5.4}{8}=1.825\\) and \\(\\frac{11+1.825}{5}=2.565\\)."
    ],
    [
     "\\(1.825,\\ 2.7\\)",
     "\\(x_2\\) was left with the old \\(x_1=2.5\\). It must use the new 1.825."
    ]
   ],
   "a": 2
  },
  {
   "q": "Two students solve\\[10x_1+2x_2+x_3=9\\]\\[x_1+5x_2-x_3=8\\]\\[2x_1+x_2+8x_3=12\\]from \\(x^{(0)}=(1,1,1)\\). One gets \\((0.6,\\ 1.68,\\ 1.14)\\) after one iteration. Which method was used?",
   "o": [
    [
     "Gauss-Seidel",
     "Correct. \\(x_2=\\frac{8-0.6+1}{5}=1.68\\) uses the new 0.6, and \\(x_3=\\frac{12-1.2-1.68}{8}=1.14\\) uses both."
    ],
    [
     "Jacobi",
     "Jacobi would keep the old ones on the right side and give \\(x_2=\\frac{8-1+1}{5}=1.6\\) and \\(x_3=\\frac{12-2-1}{8}=1.125\\)."
    ],
    [
     "Newton-Raphson",
     "Newton-Raphson finds a root of one equation \\(f(x)=0\\); it needs a derivative and does not appear here."
    ],
    [
     "Bisection",
     "Bisection halves an interval that contains a root of a single equation; there is no interval here."
    ]
   ],
   "a": 0
  },
  {
   "q": "For a system of n unknowns, how many new values (from the current iteration) are used to compute \\(x_n^{(k)}\\) in Gauss-Seidel?",
   "o": [
    [
     "0",
     "That is Jacobi, or the first unknown \\(x_1\\) in Gauss-Seidel."
    ],
    [
     "n − 1",
     "Correct. All the other unknowns \\(x_1,\\dots,x_{n-1}\\) were already found in this iteration."
    ],
    [
     "n",
     "Only \\(n-1\\) other unknowns stand on the right side; \\(x_n\\) is not computed from itself."
    ],
    [
     "1",
     "One new value is used only for the second unknown \\(x_2\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "The system \\(2x_1+5x_2=7,\\ 4x_1+x_2=5\\) is solved by Gauss-Seidel from zero in this order. The iterations are \\((3.5,\\ -9),\\ (26,\\ -99),\\ (251,\\ -999)\\). What is the best action?",
   "o": [
    [
     "Continue, because more iterations always reduce the error",
     "The values grow by about ten times each iteration, so more iterations make it worse."
    ],
    [
     "Keep the order and start from a better first guess",
     "Almost any other start also moves away here; the trouble is the order of the equations ‡."
    ],
    [
     "Stop, because the system has no solution",
     "It has the unique solution \\((1,1)\\): \\(2+5=7\\) and \\(4+1=5\\)."
    ],
    [
     "Exchange the two equations and start again",
     "Correct. The diagonal becomes 4 and 5, which is dominant, and the iterations \\((1.25,0.9),(1.025,0.99)\\) go to \\((1,1)\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "In the course book, the system \\(3x_1+7x_2+13x_3=76\\), \\(x_1+5x_2+3x_3=28\\), \\(12x_1+3x_2-5x_3=1\\) diverges, but the same three equations converge in another order. What changed?",
   "o": [
    [
     "The exact solution of the system became different",
     "Exchanging equations never changes the solution; it is \\((1,3,4)\\) in both orders."
    ],
    [
     "The coefficient matrix became diagonally dominant",
     "Correct. With the order 3, 2, 1 the diagonal is 12, 5, 13 against sums 8, 4, 10."
    ],
    [
     "The initial guess became closer to the solution",
     "The book uses the same guess \\((1,0,1)\\) in both examples."
    ],
    [
     "The number of unknowns in each equation decreased",
     "The equations are exactly the same; only their order is different."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which system <b>cannot</b> be made diagonally dominant by exchanging its equations?",
   "o": [
    [
     "\\(x_1+x_2+x_3=3,\\ 2x_1+3x_2+4x_3=9,\\ x_1+7x_2+x_3=9\\)",
     "Correct. In the first equation any coefficient is 1 while the other two add to 2. This is the example of the course book."
    ],
    [
     "\\(x_1+6x_2+x_3=8,\\ 7x_1+x_2+2x_3=10,\\ x_1+x_2+5x_3=7\\)",
     "Exchange the first two equations: the diagonal is 7, 6, 5 against sums 3, 2, 2."
    ],
    [
     "\\(x_1+x_2+9x_3=11,\\ x_1+4x_2+x_3=6,\\ 8x_1+x_2+x_3=10\\)",
     "Exchange the first and third equations: the diagonal is 8, 4, 9 against sums 2, 2, 2."
    ],
    [
     "\\(5x_1+x_2+x_3=7,\\ 2x_1+6x_2+x_3=9,\\ x_1+2x_2+9x_3=12\\)",
     "It is already dominant in the given order: 5, 6, 9 against 2, 3, 3 (Sheet 1, system d)."
    ]
   ],
   "a": 0
  },
  {
   "q": "In Gauss-Seidel, \\(x^{(4)}=(1.0009,2.0003,-1.0003,0.9998)\\) and \\(x^{(5)}=(1.0001,2.0000,-1.0000,1.0000)\\). The relative infinity norm of the change is",
   "o": [
    [
     "\\(8\\times10^{-4}\\)",
     "This is only the largest change; it was not divided by the largest entry, 2."
    ],
    [
     "\\(1.5\\times10^{-4}\\)",
     "This uses the change of \\(x_2\\), \\(3\\times10^{-4}\\), but the largest change is in \\(x_1\\)."
    ],
    [
     "\\(4\\times10^{-4}\\)",
     "Correct. Largest change \\(8\\times10^{-4}\\) (in \\(x_1\\)), largest entry 2: \\(\\frac{8\\times10^{-4}}{2}\\)."
    ],
    [
     "\\(1\\times10^{-3}\\)",
     "This is the tolerance of the example, not the computed ratio."
    ]
   ],
   "a": 2
  },
  {
   "q": "The slide's formula \\(x_2^{m+1}=\\frac{1}{a_{22}}[b_2-a_{21}x_1^{m+1}-a_{23}x_3^{m}]\\) is used with m = 0. Which iteration does it produce?",
   "o": [
    [
     "The initial guess",
     "The guess is \\(x^0\\), given before any formula is used."
    ],
    [
     "The first iteration",
     "Correct. \\(m+1=1\\). It uses \\(x_1^1\\), already found, and \\(x_3^0\\) from the start."
    ],
    [
     "The second iteration",
     "That needs \\(m=1\\), so that \\(m+1=2\\). The slide counts m from 0."
    ],
    [
     "The final answer",
     "One application of the formula gives one new approximation, not the final solution."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the course book's example 19 the maximum error goes from 100% to 240.61% in the second iteration. What does the book conclude?",
   "o": [
    [
     "The method diverges, so the equations must be exchanged",
     "The order is already dominant (12, 5, 13), so convergence is guaranteed."
    ],
    [
     "There is an arithmetic mistake in the second iteration",
     "The numbers are right: \\(x_1\\) moves from 0.5 to 0.14679, a change larger than the new value."
    ],
    [
     "The Jacobi method must be used in place of Gauss-Seidel",
     "Nothing in the example suggests this; Gauss-Seidel reaches the solution in a few more iterations."
    ],
    [
     "The solution is not diverging; more iterations converge",
     "Correct. The matrix is dominant, and by iteration 6 the maximum error is below 1%."
    ]
   ],
   "a": 3
  },
  {
   "q": "The first Gauss-Seidel iteration from a zero start for this system is\\[4x_1+x_2-x_3+x_4=-2\\]\\[x_1+4x_2-x_3-x_4=-1\\]\\[-x_1-x_2+5x_3+x_4=0\\]\\[x_1-x_2+x_3+3x_4=1\\]",
   "o": [
    [
     "\\(-0.5,\\ -0.25,\\ 0,\\ 0.3333\\)",
     "This is the first Jacobi iteration: constants over the diagonal only."
    ],
    [
     "\\(-0.5,\\ -0.125,\\ -0.125,\\ 0.5\\)",
     "Correct. Each new value goes into the next equation: \\(\\frac{-2}{4}\\), \\(\\frac{-1+0.5}{4}\\), \\(\\frac{-0.5-0.125}{5}\\), \\(\\frac{1+0.5-0.125+0.125}{3}\\)."
    ],
    [
     "\\(-0.5,\\ -0.375,\\ -0.175,\\ 0.4333\\)",
     "In row 2 the term was added with the wrong sign: \\(-x_1=+0.5\\), not \\(-0.5\\)."
    ],
    [
     "\\(-0.625,\\ 0,\\ -0.225,\\ 0.6167\\)",
     "This is the second Gauss-Seidel iteration of the system."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which statement about programming the two methods is right?",
   "o": [
    [
     "Jacobi can overwrite each old value as soon as the new one is found",
     "Then the next equation would use the new value, and the method would become Gauss-Seidel."
    ],
    [
     "Gauss-Seidel must keep the values of all the earlier iterations",
     "It needs only the latest value of each unknown; older iterations are never used."
    ],
    [
     "Gauss-Seidel can overwrite each old value as soon as the new one is found",
     "Correct. The old value of that unknown is not needed again, so one row of values is enough ‡."
    ],
    [
     "Both methods need the determinant of the matrix in each iteration",
     "No determinant appears in either formula, only the coefficients and the current values."
    ]
   ],
   "a": 2
  },
  {
   "q": "Why does the course book prefer iterative methods for a <b>large</b> set of equations?",
   "o": [
    [
     "Elimination is prone to large round-off errors there",
     "Correct. Iterative methods give the user control of the round-off error."
    ],
    [
     "Iterative methods converge for every system of equations",
     "The book calls this their pitfall: they may or may not converge."
    ],
    [
     "Elimination cannot solve more than three equations",
     "Elimination works for any number of equations; the trouble is the accuracy."
    ],
    [
     "Iterative methods need no arithmetic on the coefficients",
     "Every iteration multiplies by the coefficients and divides by the diagonal ones."
    ]
   ],
   "a": 0
  }
 ],
 "4": [
  {
   "q": "For \\(x^3-5=0\\) with \\(x_0=2\\), the second Newton iterate \\(x_2\\) is",
   "o": [
    [
     "1.7500",
     "This is \\(x_1\\). One more step is needed for \\(x_2\\)."
    ],
    [
     "1.7201",
     "The derivative 12 of the first step was used again. At 1.75 it is \\(3(1.75)^2=9.1875\\)."
    ],
    [
     "1.7891",
     "The second step was added. f(1.75) is positive and so is the derivative, so the step is subtracted."
    ],
    [
     "1.7109",
     "Correct. \\(x_1=2-\\frac{3}{12}=1.75\\), then \\(1.75-\\frac{0.359375}{9.1875}=1.7109\\), with the new derivative."
    ]
   ],
   "a": 3
  },
  {
   "q": "For \\(x^2-7=0\\) with \\(x_0=3\\), the value \\(x_2\\) is",
   "o": [
    [
     "2.6458",
     "Correct. \\(x_1=3-\\frac26=2.6667\\), then \\(x_2=\\frac12(2.6667+\\frac7{2.6667})=2.6458\\), very near the root \\(\\sqrt7\\)."
    ],
    [
     "2.6667",
     "This is \\(x_1=3-\\frac{2}{6}\\), only the first step; the question wants the second."
    ],
    [
     "2.6481",
     "The first derivative 6 was used again in the second step, in place of \\(2(2.6667)=5.3333\\)."
    ],
    [
     "2.6875",
     "The second step 0.0208 was added; it must be subtracted because f is positive there."
    ]
   ],
   "a": 0
  },
  {
   "q": "The formula \\(x_{n+1}=\\frac12\\left(x_n+\\frac7{x_n}\\right)\\) is Newton's method for",
   "o": [
    [
     "\\(x^2+7=0\\)",
     "That gives \\(\\frac12(x-\\frac7x)\\), with a minus, and it has no real root."
    ],
    [
     "\\(2x^2-7=0\\)",
     "That gives \\(\\frac12x+\\frac{7}{4x}\\); the second part would be half of the one shown."
    ],
    [
     "\\(x^2-7=0\\)",
     "Correct. \\(x-\\frac{x^2-7}{2x}=\\frac{x^2+7}{2x}\\), and dividing by x gives this formula."
    ],
    [
     "\\(x-7=0\\)",
     "A linear equation: Newton gives 7 at once, whatever the start is, with no x on the right side."
    ]
   ],
   "a": 2
  },
  {
   "q": "For \\(x^2-6=0\\) with \\(x_0=2\\), the difference \\(|x_2-x_1|\\) is",
   "o": [
    [
     "0.5",
     "This is \\(|x_1-x_0|=|2.5-2|\\), the size of the first step, not the second."
    ],
    [
     "0.25",
     "This is \\(f(2.5)\\). It still has to be divided by \\(f'(2.5)=5\\)."
    ],
    [
     "0.05",
     "Correct. \\(x_1=2.5\\) and \\(x_2=2.5-\\frac{0.25}{5}=2.45\\), so they differ by 0.05."
    ],
    [
     "0.0005",
     "This is \\(|x_3-x_2|\\), one step later: 2.449490 against 2.45."
    ]
   ],
   "a": 2
  },
  {
   "q": "Newton's method on \\(x^3-2x+2=0\\) from \\(x_0=0\\) gives \\(x_1=1\\). What is \\(x_2\\)?",
   "o": [
    [
     "0, so the values repeat for ever",
     "Correct. \\(f(1)=1\\), \\(f'(1)=1\\), so \\(x_2=1-1=0\\) and the cycle 0, 1 never ends."
    ],
    [
     "-1.7693, which is the real root",
     "That is the only real root, but this start never reaches it; a start near -2 does."
    ],
    [
     "1, so 1 is the root",
     "\\(f(1)=1-2+2=1\\), not zero, so the value moves and 1 is not a root."
    ],
    [
     "2, because the step is added",
     "\\(f(1)\\) and \\(f'(1)\\) are both +1, so the step 1 is subtracted, not added."
    ]
   ],
   "a": 0
  },
  {
   "q": "Suppose \\(\\left|\\frac{f''}{2f'}\\right|\\approx1\\) near the root and the error now is 0.01. After one Newton step the error is about",
   "o": [
    [
     "0.005",
     "Halving the error in every step is what bisection does, not Newton."
    ],
    [
     "0.01",
     "The error would stay the same only if the method made no progress; near a simple root Newton does."
    ],
    [
     "0.02",
     "\\(2(0.01)\\) doubles the error. What about doubles is the number of correct digits."
    ],
    [
     "0.0001",
     "Correct. The dropped Taylor term shows that the new error is about the square of the old one."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the main reason to use the secant method in place of Newton-Raphson?",
   "o": [
    [
     "It is always guaranteed to converge",
     "It is an open method, so it may or may not converge. The guarantee belongs to bisection."
    ],
    [
     "The derivative is hard to find",
     "Correct. The slope between the last two points replaces the derivative."
    ],
    [
     "It needs only one initial guess",
     "It is the opposite: secant needs two initial guesses and Newton needs one."
    ],
    [
     "It converges faster than Newton-Raphson",
     "The book says it is typically slower than Newton-Raphson, though faster than bisection."
    ]
   ],
   "a": 1
  },
  {
   "q": "Secant method for \\(x^2-3=0\\): from 1 and 2 you get 1.6667. The next value is",
   "o": [
    [
     "1.7500",
     "This uses the points 1 and 1.6667. The secant method always takes the last two points, 2 and 1.6667."
    ],
    [
     "1.7273",
     "Correct. Use the last two points, 2 and 1.6667: \\(1.6667-\\frac{(-0.2222)(1.6667-2)}{-0.2222-1}=1.7273\\)."
    ],
    [
     "1.6061",
     "The step 0.0606 has the wrong sign; it must move the value up, towards 1.7321."
    ],
    [
     "1.8333",
     "This is the middle of 1.6667 and 2, which is a bisection step and not the secant line."
    ]
   ],
   "a": 1
  },
  {
   "q": "To find a maximum of f by Newton's method (course book), the step is",
   "o": [
    [
     "\\(x_{i+1}=x_i-\\frac{f(x_i)}{f'(x_i)}\\)",
     "This finds a root of f, a place where f is zero, not where it is largest."
    ],
    [
     "\\(x_{i+1}=x_i-\\frac{f''(x_i)}{f'(x_i)}\\)",
     "The fraction is upside down. f' is the function we make zero, so it is on top."
    ],
    [
     "\\(x_{i+1}=x_i-\\frac{f(x_i)}{f''(x_i)}\\)",
     "It mixes f with its second derivative. The bottom must be the derivative of what is on top."
    ],
    [
     "\\(x_{i+1}=x_i-\\frac{f'(x_i)}{f''(x_i)}\\)",
     "Correct. At a maximum \\(f'=0\\), so Newton-Raphson is applied to f' in place of f."
    ]
   ],
   "a": 3
  },
  {
   "q": "If \\(f(x_n)=0\\) and \\(f'(x_n)\\ne0\\), then Newton's formula gives \\(x_{n+1}=\\)",
   "o": [
    [
     "\\(x_n\\)",
     "Correct. The fraction is zero, so nothing changes: \\(x_n\\) is already the root."
    ],
    [
     "0",
     "The step is zero, not the new value. The new value is the old one minus zero."
    ],
    [
     "undefined",
     "It is undefined only when the bottom \\(f'(x_n)\\) is zero. Here the zero is on top."
    ],
    [
     "\\(x_n-1\\)",
     "The fraction equals 0, not 1, so there is nothing to subtract."
    ]
   ],
   "a": 0
  },
  {
   "q": "The equation \\(x^2-8x+11=0\\) has two roots. Starting from \\(x_0=2\\), \\(x_1=\\)",
   "o": [
    [
     "2.25",
     "Minus over minus is plus, so \\(\\frac14\\) is subtracted from 2, not added."
    ],
    [
     "6.25",
     "This is the first step from \\(x_0=6\\), the start that goes to the other root, 6.2361."
    ],
    [
     "1.75",
     "Correct. \\(f(2)=-1\\), \\(f'(2)=-4\\), so \\(x_1=2-\\frac{-1}{-4}=1.75\\), going to the root 1.7639."
    ],
    [
     "2.0833",
     "The derivative was taken as \\(2x+8=12\\). The term is \\(-8x\\), so it is \\(2x-8=-4\\)."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which of these is NOT an assumption in the lecture's derivation of Newton's method?",
   "o": [
    [
     "\\(f'(p_0)\\ne0\\)",
     "This is assumed, because the formula divides by \\(f'(p_0)\\)."
    ],
    [
     "\\(|p-p_0|\\) is small",
     "This is assumed. It is the reason the squared term can be left out."
    ],
    [
     "\\(f''(p_0)=0\\)",
     "Correct. Nothing is said about \\(f''(p_0)\\) being zero; its term is dropped because \\((p-p_0)^2\\) is small."
    ],
    [
     "\\(f\\in C^2[a,b]\\)",
     "This is assumed: Taylor with this remainder needs a continuous second derivative."
    ]
   ],
   "a": 2
  }
 ],
 "5": [
  {
   "q": "Bisection on \\(x^3-10=0\\) with [2, 3]: the third midpoint is",
   "o": [
    [
     "2.125",
     "Correct. f(2.5) = 5.625 and f(2.25) = 1.3906 are positive, so go left twice: the middle of [2, 2.25]."
    ],
    [
     "2.375",
     "After 2.25 it goes right, but f(2.25) is positive and f(2) = -2 is negative: go left."
    ],
    [
     "2.25",
     "This is the second midpoint, the middle of [2, 2.5]."
    ],
    [
     "2.1875",
     "This is the fourth midpoint, the middle of [2.125, 2.25]."
    ]
   ],
   "a": 0
  },
  {
   "q": "Bisection on \\(x^3+x-1=0\\) with [0, 1]: after testing 0.5, 0.75 and 0.625, the root lies in",
   "o": [
    [
     "[0.5, 0.625]",
     "f(0.5) = -0.375 and f(0.625) = -0.1309 are both negative, so there is no change of sign."
    ],
    [
     "[0.5, 0.75]",
     "This is the interval before 0.625 was tested. It can be halved again."
    ],
    [
     "[0.625, 0.75]",
     "Correct. f(0.625) = -0.1309 is negative and f(0.75) = 0.1719 is positive."
    ],
    [
     "[0.75, 1]",
     "f(0.75) = 0.1719 and f(1) = 1 are both positive, so this half was left earlier."
    ]
   ],
   "a": 2
  },
  {
   "q": "Bisection is started for \\(f(x)=\\frac1x\\) with \\(x_\\ell=-2\\), \\(x_u=3\\). What happens?",
   "o": [
    [
     "It finds the root x = 0 exactly",
     "\\(\\frac10\\) is not defined, so 0 cannot be a root. The equation has no root."
    ],
    [
     "It cannot start, because the signs are the same",
     "\\(f(-2)=-0.5\\) and \\(f(3)=0.333\\) have opposite signs, so it does start."
    ],
    [
     "It closes in on x = 0, which is not a root",
     "Correct. 0 is a singularity: f changes sign there but is not continuous, so the theorem does not apply."
    ],
    [
     "It stops at the first midpoint 0.5",
     "\\(f(0.5)=2\\), not zero, so the method goes on to [-2, 0.5]."
    ]
   ],
   "a": 2
  },
  {
   "q": "The interval is [0, 4] and the wanted accuracy is 0.05. The smallest number of iterations that guarantees it is",
   "o": [
    [
     "7",
     "Correct. \\(\\frac{4}{2^n}\\le0.05\\) gives \\(2^n\\ge80\\), and \\(2^7=128\\) is the first power that is enough."
    ],
    [
     "6",
     "\\(\\frac4{2^6}=0.0625\\), still more than 0.05. One more halving is needed."
    ],
    [
     "5",
     "This uses a length of 1: \\(2^5=32\\ge20\\). The length here is 4."
    ],
    [
     "80",
     "80 is the number that \\(2^n\\) must reach, not n itself. n is its power of 2."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which of these is a bracketing method?",
   "o": [
    [
     "Newton-Raphson",
     "It is an open method: one guess and the tangent, with no interval around the root."
    ],
    [
     "Secant",
     "It uses two guesses, but they do not need to enclose the root, so it is an open method."
    ],
    [
     "Gauss-Seidel",
     "It solves systems of linear equations. It does not look for a root of f(x) = 0."
    ],
    [
     "Bisection",
     "Correct. It keeps the root between two points where f has opposite signs."
    ]
   ],
   "a": 3
  },
  {
   "q": "For \\(x^3-4x+1=0\\) on [0, 1] (f(0) = 1, f(1) = -2), the first three midpoints are",
   "o": [
    [
     "0.5, 0.75, 0.875",
     "f(0.5) and f(1) are both negative, so the right half has no sign change."
    ],
    [
     "0.5, 0.25, 0.375",
     "Correct. f(0.5) = -0.875: go to [0, 0.5]. f(0.25) = 0.0156 is positive like f(0): go to [0.25, 0.5]."
    ],
    [
     "0.5, 0.25, 0.125",
     "After 0.25 it goes left, but f(0) and f(0.25) are both positive."
    ],
    [
     "0.5, 0.75, 0.625",
     "After 0.5 it goes right to 0.75, but f(0.5) = -0.875 and f(1) = -2 are both negative. f(0) is positive, so the sign changes on the left."
    ]
   ],
   "a": 1
  },
  {
   "q": "The first interval is [1, 2]. After five halvings the length of the interval is",
   "o": [
    [
     "0.0625",
     "This is \\(\\frac1{16}\\), the length after four halvings."
    ],
    [
     "0.03125",
     "Correct. \\(\\frac{1}{2^5}=\\frac1{32}=0.03125\\), one factor of 2 for each halving."
    ],
    [
     "0.2",
     "The length was divided by 5. Halving five times divides it by 32."
    ],
    [
     "0.1",
     "This is \\(\\frac{1}{2\\times5}\\); the halvings multiply, \\(2\\times2\\times2\\times2\\times2\\), not add."
    ]
   ],
   "a": 1
  },
  {
   "q": "On [a, b], f(a) = -1, f(b) = 5 and at the midpoint f(m) = -0.0001. The next interval is",
   "o": [
    [
     "[a, m]",
     "Both f(a) and f(m) are negative, so nothing guarantees a root there."
    ],
    [
     "none: m is the exact root",
     "f(m) is small but not zero. m is a good approximation, not the exact root."
    ],
    [
     "[a, b] again with new guesses",
     "New guesses are not needed, because one half still has opposite signs at its ends."
    ],
    [
     "[m, b]",
     "Correct. f(m) is negative like f(a), so the sign changes between m and b. Only the sign counts."
    ]
   ],
   "a": 3
  },
  {
   "q": "Bisection on \\(x^2-7=0\\) with [2, 3]: the third midpoint is",
   "o": [
    [
     "2.625",
     "Correct. f(2.5) = -0.75: go right. f(2.75) = 0.5625: go to [2.5, 2.75], whose middle is 2.625."
    ],
    [
     "2.875",
     "After 2.75 it goes right, but f(2.75) and f(3) are both positive."
    ],
    [
     "2.375",
     "After 2.5 it goes left, but f(2) and f(2.5) are both negative."
    ],
    [
     "2.6875",
     "This is the fourth midpoint, the middle of [2.625, 2.75]."
    ]
   ],
   "a": 0
  },
  {
   "q": "f is continuous on [a, b] and \\(f(a)f(b)\\lt0\\). The number of roots in (a, b) is",
   "o": [
    [
     "exactly one",
     "The slides only assume this for simplicity. The curve may cross the axis three times, for example."
    ],
    [
     "at most one",
     "This would allow zero roots, but opposite signs of a continuous function force a crossing."
    ],
    [
     "at least one",
     "Correct. The theorem guarantees one; the fourth slide figure shows a case with more."
    ],
    [
     "two",
     "Two simple crossings would bring the curve back to the same sign, so the product would be positive."
    ]
   ],
   "a": 2
  },
  {
   "q": "With no more knowledge about f or p, which stopping test is the best to apply?",
   "o": [
    [
     "\\(|p_n-p_{n-1}|\\lt\\varepsilon\\)",
     "It can be used, but it ignores the size of the root: 0.01 is small for 1000 and large for 0.02."
    ],
    [
     "\\(|f(p_n)|\\lt\\varepsilon\\)",
     "It can be used, but f may be small at a point that is still far from the root."
    ],
    [
     "\\(\\frac{|p_n-p_{n-1}|}{|p_n|}\\lt\\varepsilon\\)",
     "Correct. It comes closest to testing the relative error."
    ],
    [
     "\\(p_n\\lt\\varepsilon\\)",
     "It compares the root itself with the tolerance and says nothing about the error."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is a drawback of the bisection method?",
   "o": [
    [
     "It converges slowly",
     "Correct. Each step only halves the interval, about one more decimal digit in every 3 or 4 steps."
    ],
    [
     "It needs the derivative of f",
     "It needs only the sign of f. The derivative is needed in Newton-Raphson."
    ],
    [
     "Its error cannot be bounded",
     "The bound \\(\\frac{b-a}{2^n}\\) is known before you start; it is an advantage."
    ],
    [
     "It often jumps away from the root",
     "It never leaves the interval that holds the root. Jumping can happen in open methods."
    ]
   ],
   "a": 0
  }
 ],
 "6": [
  {
   "q": "\\(x_{n+1}=\\cos x_n\\) with \\(x_0=1\\) (radians). \\(x_2\\) is about",
   "o": [
    [
     "0.5403",
     "This is \\(x_1\\); the cosine must be applied once more."
    ],
    [
     "0.6543",
     "This is \\(x_3=\\cos0.8576\\); the question stops one step earlier."
    ],
    [
     "0.8576",
     "Correct. The first step is \\(x_1=\\cos1=0.5403\\) and the second is \\(x_2=\\cos0.5403=0.8576\\)."
    ],
    [
     "0.9998",
     "The calculator was in degrees; the course works in radians."
    ]
   ],
   "a": 2
  },
  {
   "q": "To solve \\(x^3-x-1=0\\) use \\(x=(x+1)^{1/3}\\) with \\(x_0=1\\). \\(x_2\\) is about",
   "o": [
    [
     "1.3123",
     "Correct. The first step is \\(x_1=2^{1/3}=1.2599\\), the second is \\(x_2=2.2599^{1/3}=1.3123\\)."
    ],
    [
     "1.2599",
     "This is \\(x_1=2^{1/3}\\), the value after one step only, not two."
    ],
    [
     "1.5033",
     "This is \\(\\sqrt{2.2599}\\): a square root was taken in the second step."
    ],
    [
     "1.3247",
     "This is the root itself, reached to 4 decimals after 6 steps, not the second value."
    ]
   ],
   "a": 0
  },
  {
   "q": "\\(x_{n+1}=\\frac{x_n^2+1}{5}\\) with \\(x_0=0\\). \\(x_2\\) is",
   "o": [
    [
     "0.2000",
     "This is \\(x_1\\); substitute it once more to get the second value."
    ],
    [
     "0.2080",
     "Correct. The first step is \\(x_1=\\frac15=0.2\\) and the second is \\(x_2=\\frac{0.04+1}{5}=0.208\\)."
    ],
    [
     "0.2400",
     "This is \\(\\frac{0.2+1}{5}\\): the square of 0.2 was forgotten."
    ],
    [
     "1.0080",
     "This is \\(0.04\\div5+1\\): only the square was divided by 5, not the whole top."
    ]
   ],
   "a": 1
  },
  {
   "q": "If \\(|g'(x)|\\le k=\\frac12\\) and \\(|p_0-p|\\le1\\), the error \\(|p_5-p|\\) is at most",
   "o": [
    [
     "0.1",
     "This is \\(\\frac k5\\); the bound uses the power \\(k^n\\), not a division by \\(n\\)."
    ],
    [
     "2.5",
     "This is \\(5k\\); the error is multiplied by \\(k\\) at each step, so it shrinks."
    ],
    [
     "0.0625",
     "This is \\(k^4\\), the bound after 4 steps; one more factor is needed."
    ],
    [
     "0.03125",
     "Correct. The bound is \\(k^n|p_0-p|\\), here \\(\\left(\\frac12\\right)^5=\\frac1{32}\\) after five steps."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which step proves that the fixed point of \\(g(x)=\\frac{x^2-1}{3}\\) on \\([-1,1]\\) is <b>unique</b>?",
   "o": [
    [
     "\\(\\left|\\frac{2x}{3}\\right|\\le\\frac23\\lt1\\) on \\((-1,1)\\)",
     "Correct. The derivative condition is the one that gives uniqueness."
    ],
    [
     "\\(-\\frac13\\le g(x)\\le0\\) on \\([-1,1]\\)",
     "This shows that the values stay inside the interval: it proves existence only."
    ],
    [
     "\\(g(-1)=g(1)=0\\)",
     "These are the endpoint values, used to find the maximum of g."
    ],
    [
     "\\(g'(0)=0\\)",
     "This only locates the minimum of g; one point says nothing about the whole interval."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which is <b>not</b> a correct form \\(x=g(x)\\) of \\(x^3-2x-5=0\\)?",
   "o": [
    [
     "\\(x=(2x+5)^{1/3}\\)",
     "Cubing gives \\(x^3=2x+5\\), the original equation, so this form is valid."
    ],
    [
     "\\(x=\\frac{x^3-5}{2}\\)",
     "Multiplying by 2 gives \\(2x=x^3-5\\), so the algebra is valid (though it diverges)."
    ],
    [
     "\\(x=\\sqrt{2x+5}\\)",
     "Correct. Squaring gives \\(x^2=2x+5\\), a different equation; a cube root is needed."
    ],
    [
     "\\(x=\\frac{5}{x^2-2}\\)",
     "From \\(x(x^2-2)=5\\), which is the original equation, so this form is valid."
    ]
   ],
   "a": 2
  },
  {
   "q": "Near the root \\(g'(p)=-0.6\\). The iteration will",
   "o": [
    [
     "converge from one side only",
     "One-sided approach needs a positive \\(g'\\); here the error changes sign every step."
    ],
    [
     "diverge, because the derivative is negative",
     "The sign does not matter for convergence; only the size \\(|g'|\\) must be below 1."
    ],
    [
     "reach the root in one step",
     "That would need \\(g'\\) equal to 0 everywhere, a constant function."
    ],
    [
     "converge, jumping from side to side of the root",
     "Correct. \\(0.6\\lt1\\) gives convergence, and the minus sign changes the side at each step."
    ]
   ],
   "a": 3
  },
  {
   "q": "Four forms of the same equation have these values of \\(g'(p)\\). Which one converges fastest?",
   "o": [
    [
     "\\(-0.5\\)",
     "Compare sizes, not signs: 0.5 is larger than 0.2, so it is slower."
    ],
    [
     "0.2",
     "Correct. It has the smallest \\(|g'(p)|\\), so the error is multiplied by about 0.2 at each step."
    ],
    [
     "0.9",
     "It converges, but the error loses only about 10% at each step."
    ],
    [
     "\\(-1.4\\)",
     "Although it is the smallest number, its size is above 1, so the iteration diverges."
    ]
   ],
   "a": 1
  },
  {
   "q": "True or False: if \\(|g'(x)|\\) is greater than 1 somewhere in \\([a,b]\\), then \\(g\\) has no fixed point in \\([a,b]\\).",
   "o": [
    [
     "True",
     "\\(3^{-x}\\) on \\([0,1]\\) shows the opposite: \\(|g'(0)|\\gt1\\), but a fixed point exists near 0.5478."
    ],
    [
     "False",
     "Correct. The conditions are sufficient, not necessary; when they fail the theorem says nothing."
    ]
   ],
   "a": 1
  },
  {
   "q": "The iteration \\(x_{n+1}=\\frac{6}{x_n+1}\\) looks for a root of which equation?",
   "o": [
    [
     "\\(x^2+x+6=0\\)",
     "The 6 changes its sign when it moves to the left side."
    ],
    [
     "\\(x^2-6x+1=0\\)",
     "This would come from \\(x=\\frac{x^2+1}{6}\\), another form altogether."
    ],
    [
     "\\(x^2+x-6=0\\)",
     "Correct. \\(x(x+1)=6\\) gives \\(x^2+x-6=0\\), with the root 2: \\(\\frac{6}{2+1}=2\\)."
    ],
    [
     "\\(x+1-6=0\\)",
     "The \\(x\\) on the left was lost: multiply it by \\((x+1)\\) as well."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the proof of existence, which function is used with the Intermediate Value Theorem?",
   "o": [
    [
     "\\(h(x)=g(x)-x\\)",
     "Correct. \\(h(a)\\gt0\\) and \\(h(b)\\lt0\\), so \\(h\\) is zero at some \\(p\\) between them, that is \\(g(p)=p\\)."
    ],
    [
     "\\(h(x)=g(x)\\)",
     "A zero of \\(g\\) itself is a root of \\(g\\), not a fixed point."
    ],
    [
     "\\(h(x)=g'(x)-1\\)",
     "The derivative appears only in the uniqueness part, with the Mean Value Theorem."
    ],
    [
     "\\(h(x)=x\\,g(x)\\)",
     "A zero of this product means \\(x=0\\) or \\(g(x)=0\\), which is not what we want."
    ]
   ],
   "a": 0
  },
  {
   "q": "For \\(g_1(x)=x-x^3-4x^2+10\\), what is \\(g_1'(1)\\) and what does it say?",
   "o": [
    [
     "\\(-10\\): converges, because \\(-10\\lt1\\)",
     "The number is right, but the test uses the size \\(|g_1'|=10\\), not the signed value."
    ],
    [
     "\\(-10\\): no reason to expect convergence",
     "Correct. \\(1-3-8=-10\\), and its size is far above 1."
    ],
    [
     "\\(6\\): the function maps \\([1,2]\\) into itself",
     "6 is \\(g_1(1)\\), the value, not the derivative, and 6 lies outside \\([1,2]\\)."
    ],
    [
     "\\(-11\\): the iteration diverges slowly",
     "The derivative of the first term \\(x\\) is 1 and was forgotten."
    ]
   ],
   "a": 1
  }
 ],
 "7": [
  {
   "q": "x: 2, 4, 6, 8<br>y: 1, 5, 17, 37<br>By Newton's backward formula, f(9) is",
   "o": [
    [
     "47",
     "This is \\(37+0.5(20)\\) only; the second difference 8 is still to be used."
    ],
    [
     "50",
     "Correct. p = 0.5: \\(37+10+\\frac{0.5(1.5)}{2}(8)=37+10+3\\). The third difference is 0."
    ],
    [
     "46",
     "This uses \\(p(p-1)\\), the forward bracket, which turns +3 into −1."
    ],
    [
     "26",
     "This uses p = −0.5, but 9 is after \\(x_n=8\\), so p is positive."
    ]
   ],
   "a": 1
  },
  {
   "q": "x: 10, 20, 30, 40<br>y: 5, 9, 16, 26<br>By Newton's forward formula, f(14) is",
   "o": [
    [
     "6.60",
     "This is the straight line \\(5+0.4(4)\\), without the second difference 3."
    ],
    [
     "7.44",
     "This uses \\(p(p+1)\\), so the last term became +0.84 instead of −0.36."
    ],
    [
     "39.00",
     "This takes p = 4 without dividing by h = 10. The result is even outside the range of y."
    ],
    [
     "6.24",
     "Correct. p = 0.4: \\(5+1.6+\\frac{0.4(-0.6)}{2}(3)=5+1.6-0.36\\). The third difference is 0."
    ]
   ],
   "a": 3
  },
  {
   "q": "x: 0, 1, 2, 3<br>y: 1, 3, 7, 19<br>By Newton's forward formula with all the differences, f(0.5) is",
   "o": [
    [
     "2.125",
     "Correct. Top row 2, 2, 6 and p = 0.5: \\(1+1-0.25+0.375\\)."
    ],
    [
     "1.750",
     "This stops after the second difference and drops \\(\\frac{0.5(-0.5)(-1.5)}{6}(6)=0.375\\)."
    ],
    [
     "3.750",
     "This forgets to divide by 2! and 3!: \\(1+1-0.5+2.25\\)."
    ],
    [
     "4.625",
     "This uses the backward brackets p + 1 and p + 2 with the forward entries."
    ]
   ],
   "a": 0
  },
  {
   "q": "x: 1, 3, 5, 7<br>y: 2, 8, 10, 20<br>By Newton's backward formula with all the differences, f(6) is",
   "o": [
    [
     "15.00",
     "This is \\(20-0.5(10)\\) only, the middle of the last two values."
    ],
    [
     "31.75",
     "This uses p = +0.5, which gives a value for x = 8, not x = 6."
    ],
    [
     "13.25",
     "Correct. Last entries 10, 8, 12 and p = −0.5: \\(20-5-1-0.75\\)."
    ],
    [
     "14.25",
     "This uses p − 1 and p − 2, the forward brackets, with the backward entries."
    ]
   ],
   "a": 2
  },
  {
   "q": "A table has x = 1.2, 1.4, 1.6, 1.8. For x = 1.26 in the forward formula, p equals",
   "o": [
    [
     "0.06",
     "This is only \\(x-x_0\\); it must be divided by h = 0.2."
    ],
    [
     "0.3",
     "Correct. \\(p=\\frac{1.26-1.2}{0.2}=0.3\\), three tenths of a step after \\(x_0\\)."
    ],
    [
     "6.3",
     "This is \\(\\frac{1.26}{0.2}\\); the first value \\(x_0\\) was not subtracted."
    ],
    [
     "−0.7",
     "This measures from the second value: \\(\\frac{1.26-1.4}{0.2}\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "For y = 4, 7, 1, 5 (equal spacing), \\(\\Delta^3y_0\\) is",
   "o": [
    [
     "19",
     "Correct. First differences 3, −6, 4; second −9, 10; third \\(10-(-9)=19\\)."
    ],
    [
     "1",
     "This adds −9 and 10. A difference is lower minus upper: \\(10-(-9)\\)."
    ],
    [
     "−19",
     "This subtracts upper minus lower in the last column, so the sign is reversed."
    ],
    [
     "10",
     "This is \\(\\Delta^2y_1\\), the last second difference, one column too early."
    ]
   ],
   "a": 0
  },
  {
   "q": "For \\(y_0,\\dots,y_3\\) = 2, 5, 11, 23 (equal spacing), \\(\\nabla^2y_3\\) is",
   "o": [
    [
     "12",
     "This is \\(\\nabla y_3=23-11\\), a first difference; one more subtraction is needed."
    ],
    [
     "3",
     "This is \\(\\nabla^2y_2=6-3\\), the entry one row higher (also \\(\\Delta^2y_0\\))."
    ],
    [
     "18",
     "This adds the last two first differences, 6 + 12, instead of subtracting them."
    ],
    [
     "6",
     "Correct. First differences 3, 6, 12, so \\(\\nabla^2y_3=\\nabla y_3-\\nabla y_2=12-6\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "The values 0, 7, 26, 63 (equal spacing) come from a cubic polynomial. The next value is",
   "o": [
    [
     "100",
     "This repeats the first difference 37, as if the last points were on a line."
    ],
    [
     "118",
     "This repeats the second difference 18: 37 + 18 = 55. The third difference 6 must be added first."
    ],
    [
     "124",
     "Correct. Third difference 6 stays: 18 + 6 = 24, 37 + 24 = 61, 63 + 61 = 124."
    ],
    [
     "61",
     "This is the new first difference; it must still be added to 63."
    ]
   ],
   "a": 2
  },
  {
   "q": "\\(f(x)=2x^3-5x+1\\) is tabulated with step h = 0.5. Its third differences are all equal to",
   "o": [
    [
     "12",
     "This is \\(2\\cdot3!\\), without \\(h^3=0.125\\). It is right only for h = 1."
    ],
    [
     "1.5",
     "Correct. For degree 3 the constant is \\(a_0\\,n!\\,h^n=2\\cdot6\\cdot0.125=1.5\\)."
    ],
    [
     "0.25",
     "This is \\(2h^3\\), without the factor 3! = 6 of a third difference."
    ],
    [
     "0",
     "Only the differences <b>after</b> the third are zero for a cubic; the third ones are a nonzero constant."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the backward formula with p = −0.4, the number that multiplies \\(\\nabla^3y_n\\) is",
   "o": [
    [
     "−0.064",
     "Correct. The brackets are p, p + 1, p + 2 over 3!: \\(\\frac{(-0.4)(0.6)(1.6)}{6}=-0.064\\)."
    ],
    [
     "−0.384",
     "This is the product of the brackets without dividing by 3! = 6."
    ],
    [
     "−0.224",
     "This uses \\(p(p-1)(p-2)\\), the brackets of the forward formula."
    ],
    [
     "0.064",
     "Only one bracket is negative, so the product must be negative."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which set of x values allows Newton's forward formula?",
   "o": [
    [
     "1, 2, 4, 8",
     "The steps are 1, 2, 4: they double, so there is no fixed h."
    ],
    [
     "0, 1, 3, 6",
     "The steps are 1, 2, 3, so the spacing is unequal and Lagrange is needed."
    ],
    [
     "2, 2.75, 4",
     "The steps are 0.75 and 1.25. This is the Lagrange example of Lecture 8."
    ],
    [
     "0, 0.25, 0.5, 0.75",
     "Correct. Every step is 0.25, so h = 0.25 is fixed."
    ]
   ],
   "a": 3
  },
  {
   "q": "A table starts at \\(x_0=20\\) with h = 5. In a forward calculation p = 1.6. The value of x is",
   "o": [
    [
     "21.6",
     "This adds p itself to 20; p counts steps, and each step is 5."
    ],
    [
     "8",
     "This is ph, the distance from the start. It must be added to 20."
    ],
    [
     "28",
     "Correct. x is 1.6 steps of length 5 after 20: \\(x=x_0+ph=20+8=28\\)."
    ],
    [
     "33",
     "This adds the 8 to \\(x_1=25\\), but p is measured from \\(x_0=20\\)."
    ]
   ],
   "a": 2
  }
 ],
 "8": [
  {
   "q": "By the Lagrange polynomial through (0, 1), (1, 3), (3, 13), the value at x = 2 is",
   "o": [
    [
     "8",
     "This is the middle of 3 and 13, a straight line that ignores the point (0, 1)."
    ],
    [
     "5",
     "This continues the line through the first two points and ignores (3, 13)."
    ],
    [
     "7",
     "Correct. Weights \\(-\\frac13,1,\\frac13\\): \\(-\\frac13+3+\\frac{13}{3}=7\\). The weights add up to 1, as they must."
    ],
    [
     "7.67",
     "This takes the first weight as \\(+\\frac13\\); the factor 2 − 3 makes it negative."
    ]
   ],
   "a": 2
  },
  {
   "q": "The quadratic polynomial through (0, 1), (1, 3), (3, 13) is",
   "o": [
    [
     "\\(x^2+x+1\\)",
     "Correct. It gives 1 at x = 0, 3 at x = 1 and \\(9+3+1=13\\) at x = 3."
    ],
    [
     "\\(2x+1\\)",
     "This fits the first two points only; at x = 3 it gives 7."
    ],
    [
     "\\(x^2-x+1\\)",
     "At x = 1 this gives 1 instead of 3, so the sign of the x term is wrong."
    ],
    [
     "\\(x^2+x+3\\)",
     "At x = 0 this gives 3, but the first point says 1."
    ]
   ],
   "a": 0
  },
  {
   "q": "For the nodes 1, 2, 5, the value \\(L_0(3)\\) is",
   "o": [
    [
     "\\(\\frac12\\)",
     "The size is right but the sign is not: \\((3-2)(3-5)=-2\\) and \\((1-2)(1-5)=4\\)."
    ],
    [
     "\\(\\frac43\\)",
     "This is \\(L_1(3)=\\frac{(2)(-2)}{(1)(-3)}\\), the weight that belongs to the node 2."
    ],
    [
     "\\(\\frac16\\)",
     "This is \\(L_2(3)=\\frac{(2)(1)}{(4)(3)}\\), the weight that belongs to the node 5."
    ],
    [
     "\\(-\\frac12\\)",
     "Correct. The node 1 itself is left out of both products: \\(\\frac{(3-2)(3-5)}{(1-2)(1-5)}=\\frac{-2}{4}=-\\frac12\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "By the Lagrange polynomial through (1, 3), (2, 1), (5, 7), the value at x = 3 is",
   "o": [
    [
     "4",
     "This takes the first weight as \\(+\\frac12\\) instead of \\(-\\frac12\\)."
    ],
    [
     "1",
     "Correct. Weights \\(-\\frac12,\\frac43,\\frac16\\): \\(-\\frac32+\\frac43+\\frac76=1\\). The polynomial is \\(x^2-5x+7\\)."
    ],
    [
     "3",
     "This is the straight line between (2, 1) and (5, 7), without the first point."
    ],
    [
     "2.5",
     "This leaves out the first term: \\(\\frac43+\\frac76=2.5\\). The weights then add up to 1.5."
    ]
   ],
   "a": 1
  },
  {
   "q": "x: 0, 1, 2, 4<br>y: 1, 1, 2, 5<br>By the Lagrange formula with all four points, f(3) is",
   "o": [
    [
     "5.5",
     "This takes the weight of x = 1 as +1; it is \\(\\frac{(3)(1)(-1)}{(1)(-1)(-3)}=-1\\)."
    ],
    [
     "3.25",
     "This leaves out the first term \\(\\frac14(1)\\), so the weights add up to 0.75 only."
    ],
    [
     "3.5",
     "Correct. Weights \\(\\frac14,-1,\\frac32,\\frac14\\): \\(0.25-1+3+1.25=3.5\\). The weights add up to 1."
    ],
    [
     "2.25",
     "This leaves out the last term \\(\\frac14(5)=1.25\\), as if there were only three points."
    ]
   ],
   "a": 2
  },
  {
   "q": "A line passes through (2, 0.5) and (6, 0.3). By the linear Lagrange formula, the value at x = 5 is",
   "o": [
    [
     "0.35",
     "Correct. Weights 0.25 and 0.75: \\(0.125+0.225=0.35\\), which is nearer to 0.3 because 5 is nearer to 6."
    ],
    [
     "0.45",
     "The weights are swapped. That is the value at x = 3, not at x = 5."
    ],
    [
     "0.40",
     "This is the average of the two values, which belongs to x = 4."
    ],
    [
     "0.25",
     "This is \\(0.5-0.05(5)\\); the slope must multiply \\(x-2=3\\), not x = 5."
    ]
   ],
   "a": 0
  },
  {
   "q": "The linear Lagrange polynomial through (3, 10) and (7, 2) is",
   "o": [
    [
     "\\(2x+4\\)",
     "It gives 10 at x = 3, but 18 at x = 7: the slope should be negative."
    ],
    [
     "\\(-2x+10\\)",
     "At x = 3 this gives 4. The 10 is the value at x = 3, not at x = 0."
    ],
    [
     "\\(-\\frac12x+\\frac{23}{2}\\)",
     "The slope is upside down (change of x over change of y); at x = 7 it gives 8."
    ],
    [
     "\\(-2x+16\\)",
     "Correct. The slope is \\(\\frac{2-10}{7-3}=-2\\); it gives 10 at x = 3 and 2 at x = 7."
    ]
   ],
   "a": 3
  },
  {
   "q": "With the nodes 1, 3, 4, 6, the numerator of \\(L_2(x)\\) is",
   "o": [
    [
     "\\((x-1)(x-3)(x-4)\\)",
     "This is zero at 4, the own node of \\(L_2\\), where it must be 1. It belongs to \\(L_3\\)."
    ],
    [
     "\\((x-1)(x-3)(x-6)\\)",
     "Correct. The numbering starts from 0, so \\(x_2=4\\) and its own factor is left out."
    ],
    [
     "\\((x-1)(x-4)(x-6)\\)",
     "This leaves out 3, which is \\(x_1\\) because the numbering starts from 0."
    ],
    [
     "\\((x-1)(x-3)(x-4)(x-6)\\)",
     "This contains every node, so it is zero at all of them, its own included."
    ]
   ],
   "a": 1
  },
  {
   "q": "For the points (1, 3), (2, 5), (4, 13), the second divided difference \\([x_0,x_1,x_2]\\) is",
   "o": [
    [
     "2",
     "This is only 4 − 2, the difference of the two slopes, without dividing."
    ],
    [
     "1",
     "This divides by 4 − 2. The span of all three nodes is 4 − 1 = 3."
    ],
    [
     "\\(\\frac23\\)",
     "Correct. The slopes are 2 and 4, and \\(\\frac{4-2}{4-1}=\\frac23\\)."
    ],
    [
     "4",
     "This is the first divided difference \\([x_1,x_2]=\\frac{13-5}{4-2}\\)."
    ]
   ],
   "a": 2
  },
  {
   "q": "For f(x) = tan x (radians) with \\(f(0)=0\\) and \\(f(0.6)=0.684137\\), the first-degree polynomial gives f(0.45) ≈",
   "o": [
    [
     "0.513103",
     "Correct. \\(L_1=\\frac{0.45}{0.6}=0.75\\) and \\(0.75(0.684137)=0.513103\\); the first term is 0 because f(0) = 0."
    ],
    [
     "0.171034",
     "This uses the weight 0.25 of the node 0 with the value of the node 0.6."
    ],
    [
     "0.483055",
     "This is the true value tan 0.45. The straight line lies above the curve here."
    ],
    [
     "0.454614",
     "This is the second-degree value, which also uses the node 0.9."
    ]
   ],
   "a": 0
  },
  {
   "q": "Why must the nodes of a Lagrange polynomial be distinct?",
   "o": [
    [
     "So that the spacing h is constant",
     "Distinct does not mean equally spaced, and Lagrange does not use h at all."
    ],
    [
     "So that the y values are distinct too",
     "Two nodes may have the same y, as in (0, 0) and (3, 0) of the 2023/2024 paper."
    ],
    [
     "So that every L is positive between the nodes",
     "The L values can be negative between the nodes; that is normal and causes no problem."
    ],
    [
     "Because a repeated node makes a denominator zero",
     "Correct. The denominators are products of \\(x_k-x_i\\), so two equal nodes would mean division by zero."
    ]
   ],
   "a": 3
  },
  {
   "q": "f(3) is needed from x = 0, 1, 2, 5. A student writes h = 1 and uses Newton's forward formula with all four values. What is wrong?",
   "o": [
    [
     "Nothing, the last step does not matter",
     "The last step does matter: the third difference uses the value at x = 5 as if it were at x = 3."
    ],
    [
     "The spacing is unequal, so Lagrange is needed",
     "Correct. The steps are 1, 1, 3. The formula would simply return y(5) as the value at x = 3."
    ],
    [
     "The backward formula should be used, because 3 is near 5",
     "The backward formula needs the same fixed h, so it fails for the same reason."
    ],
    [
     "Four values are too many for a forward table",
     "A forward table takes any number of points; only the spacing is the problem."
    ]
   ],
   "a": 1
  }
 ],
 "9": [
  {
   "q": "The number of intervals in Simpson's rule is doubled. The error becomes about",
   "o": [
    [
     "half of the old error",
     "Halving is what happens to the total error of Euler's method when h is halved."
    ],
    [
     "one quarter of the old error",
     "One quarter would need an error with \\(n^2\\); Simpson's error has \\(n^4\\)."
    ],
    [
     "one sixteenth of the old error",
     "Correct. The error has \\(n^4\\) in the denominator, and \\(2^4=16\\). In the rocket example 4.38 becomes 0.30."
    ],
    [
     "the same as the old error",
     "More intervals mean narrower parabolas and a smaller error, unless it was already zero."
    ]
   ],
   "a": 2
  },
  {
   "q": "For which integral does Simpson's rule with n = 2 give the exact value?",
   "o": [
    [
     "\\(\\int_0^1e^x\\,dx\\)",
     "The fourth derivative of \\(e^x\\) is \\(e^x\\), not zero, so an error remains (1.71886 against 1.71828)."
    ],
    [
     "\\(\\int_0^1(x^3+x)\\,dx\\)",
     "Correct. It is a polynomial of degree 3, its fourth derivative is zero, so the error is zero."
    ],
    [
     "\\(\\int_0^1x^4\\,dx\\)",
     "The fourth derivative of \\(x^4\\) is 24, so the error is not zero: the rule gives 0.20833, not 0.2."
    ],
    [
     "\\(\\int_1^2\\frac{dx}x\\)",
     "\\(\\frac1x\\) is not a polynomial and its fourth derivative is not zero, so an error remains."
    ]
   ],
   "a": 1
  },
  {
   "q": "The trapezoidal rule with any n gives the exact value of",
   "o": [
    [
     "\\(\\int_0^3(2x+1)\\,dx\\)",
     "Correct. The graph is a straight line, so the tops of the trapezoids lie exactly on it."
    ],
    [
     "\\(\\int_0^3x^2\\,dx\\)",
     "The curve bends between the points, so the straight tops lie above it and the result is too big."
    ],
    [
     "\\(\\int_0^3e^x\\,dx\\)",
     "\\(e^x\\) is curved, so straight lines between its points cannot follow it exactly."
    ],
    [
     "\\(\\int_0^3\\sqrt{1+x^3}\\,dx\\)",
     "This function is curved too, so the rule gives only an approximation."
    ]
   ],
   "a": 0
  },
  {
   "q": "With n = 2 the trapezoidal rule gives 1.753931 for \\(\\int_0^1e^x\\,dx\\). The absolute error is about",
   "o": [
    [
     "0.0006",
     "This is the error of Simpson's rule with n = 2 (1.718861), not of the trapezoidal rule."
    ],
    [
     "0.9644",
     "This is |e − 1.753931|: the value of \\(e^x\\) at 0, which is 1, was not subtracted."
    ],
    [
     "0.7539",
     "This is 1.753931 − 1; the exact value of the integral is not 1."
    ],
    [
     "0.0356",
     "Correct. The exact value is \\(e-1=1.718282\\), and \\(|1.718282-1.753931|=0.0356\\). Error = |exact − approximate|."
    ]
   ],
   "a": 3
  },
  {
   "q": "For \\(\\int_0^3f(x)\\,dx\\) with \\(h=0.25\\), which statement is right?",
   "o": [
    [
     "n = 12, and only the trapezoidal rule can be used",
     "n = 12 is right, but 12 is even, so Simpson's rule can be used as well."
    ],
    [
     "n = 12, and both rules can be used",
     "Correct. \\(n=\\frac{3-0}{0.25}=12\\), which is even, so Simpson's condition is met too."
    ],
    [
     "n = 13, and only the trapezoidal rule can be used",
     "13 is the number of points; the number of intervals is 12."
    ],
    [
     "n = 0.75, so h is not allowed",
     "This is 3 times 0.25; n is the length divided by h, not multiplied."
    ]
   ],
   "a": 1
  },
  {
   "q": "The speed of a car (m/s) at t = 0, 2, 4, 6, 8 s is 0, 6, 12, 14, 15. By Simpson's rule the distance in metres is about",
   "o": [
    [
     "79.00",
     "This is the trapezoidal value, \\(\\frac22[15+2(32)]\\), where every middle speed takes weight 2."
    ],
    [
     "68.67",
     "The weights 4 and 2 were swapped: \\(\\frac23[15+2(20)+4(12)]\\). The odd values 6 and 14 must take 4."
    ],
    [
     "79.33",
     "Correct. \\(h=2\\), so \\(\\frac23[0+15+4(6+14)+2(12)]=\\frac23(119)=79.33\\). Distance is the integral of speed."
    ],
    [
     "39.67",
     "This is \\(\\frac13(119)\\): h was taken as 1, but the times are 2 s apart."
    ]
   ],
   "a": 2
  },
  {
   "q": "\\(\\int_1^24x^3\\,dx\\) is found by Euler's method (\\(y'=4x^3\\), \\(y(1)=0\\)) with \\(h=0.5\\). The result is",
   "o": [
    [
     "8.75",
     "Correct. \\(y_1=0.5(4)=2\\); \\(y_2=2+0.5(4)(1.5)^3=2+6.75=8.75\\). Each step uses the slope at its left end."
    ],
    [
     "15",
     "This is the exact value \\(2^4-1^4\\); Euler with this large step is far below it."
    ],
    [
     "15.75",
     "This is the trapezoidal rule, \\(\\frac{0.5}2[4+32+2(13.5)]\\); Euler uses only the left end of each step."
    ],
    [
     "2",
     "This is only the first step, the value at x = 1.5."
    ]
   ],
   "a": 0
  },
  {
   "q": "\\(y'=x+2y\\), \\(y(0)=1\\), \\(h=0.2\\). In Runge-Kutta of order four, \\(k_1=0.4\\). Then \\(k_2=\\)",
   "o": [
    [
     "0.48",
     "y was moved to 1.2 but x stayed at 0; x must be 0.1."
    ],
    [
     "0.50",
     "Correct. \\(k_2=0.2\\,[0.1+2(1+0.2)]=0.2(2.5)=0.5\\). Half of h goes to x and half of \\(k_1\\) goes to y."
    ],
    [
     "0.60",
     "This is \\(k_2\\) of order <b>two</b>, with full h and full \\(k_1\\): 0.2[0.2 + 2(1.4)]."
    ],
    [
     "2.50",
     "This is f at the middle point; it was not multiplied by h = 0.2."
    ]
   ],
   "a": 1
  },
  {
   "q": "\\(y'=x+2y\\), \\(y(0)=1\\), \\(h=0.2\\). In Runge-Kutta of order four, \\(k_3=0.52\\). Then \\(k_4=\\)",
   "o": [
    [
     "0.544",
     "Half of \\(k_3\\) was used: 0.2[0.2 + 2(1.26)]. \\(k_4\\) takes all of \\(k_3\\)."
    ],
    [
     "0.628",
     "x was taken at the middle, 0.1; \\(k_4\\) is at the end of the step, x = 0.2."
    ],
    [
     "0.608",
     "x was forgotten: 0.2[2(1.52)]. The slope also contains x = 0.2."
    ],
    [
     "0.648",
     "Correct. \\(k_4=0.2\\,[0.2+2(1+0.52)]=0.2(3.24)=0.648\\). The full h and the full \\(k_3\\) are used."
    ]
   ],
   "a": 3
  },
  {
   "q": "If each k is written <b>without</b> h, as in the course book (\\(k_1=f(x_n,y_n)\\), …), the order four formula becomes",
   "o": [
    [
     "\\(y_n+\\frac16(k_1+2k_2+2k_3+k_4)\\)",
     "This is right only when h is already inside each k, as in the slides; here h would be missing."
    ],
    [
     "\\(y_n+\\frac{h^2}6(k_1+2k_2+2k_3+k_4)\\)",
     "The step multiplies the average slope once, so h appears to the first power only."
    ],
    [
     "\\(y_n+\\frac h6(k_1+2k_2+2k_3+k_4)\\)",
     "Correct. The average slope is multiplied by h at the end, and the result is the same."
    ],
    [
     "\\(y_n+\\frac h2(k_1+k_4)\\)",
     "This averages two slopes only, so it is not the order four method with weights 1, 2, 2, 1."
    ]
   ],
   "a": 2
  },
  {
   "q": "If \\(f\\) depends on x only, the Runge-Kutta method of order four becomes",
   "o": [
    [
     "Simpson's 1/3 rule",
     "Correct. Then \\(k_2=k_3\\), and the weights 1, 2 + 2, 1 over 6 are Simpson's 1, 4, 1."
    ],
    [
     "the trapezoidal rule",
     "That is what order <b>two</b> becomes: \\(\\frac h2[f(x_n)+f(x_n+h)]\\), the average of the two ends only."
    ],
    [
     "Euler's method",
     "Euler uses only the start of the step; order four still uses the middle and the end."
    ],
    [
     "the Newton-Raphson method",
     "Newton-Raphson finds roots of equations; it does not integrate a function."
    ]
   ],
   "a": 0
  },
  {
   "q": "\\(y'=x+y\\), \\(y(0)=1\\), \\(h=0.2\\). Runge-Kutta of order two gives \\(y(0.4)\\approx\\)",
   "o": [
    [
     "1.4800",
     "This is Euler's value after two steps: 1.2, then 1.2 + 0.2(1.4)."
    ],
    [
     "1.5768",
     "Correct. The first step gives \\(y_1=1+\\frac12(0.2+0.28)=1.24\\). In the second step \\(k_1=0.288\\), \\(k_2=0.3856\\) and \\(y_2=1.24+0.3368=1.5768\\), starting from the new point (0.2, 1.24)."
    ],
    [
     "1.2400",
     "This is \\(y(0.2)\\), the result of the first step only."
    ],
    [
     "1.9136",
     "In the second step \\(k_1+k_2=0.6736\\) was added without the factor \\(\\frac12\\)."
    ]
   ],
   "a": 1
  }
 ]
};
