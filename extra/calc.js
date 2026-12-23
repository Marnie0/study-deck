// Practice questions written for Study Deck (not the professor's), per lecture.
window.EXTRA = window.EXTRA || {};
EXTRA.calc = {
 "1": [
  {
   "q": "The domain of \\(f(x)=\\frac{1}{\\sqrt{16-x^2}}\\) is",
   "o": [
    [
     "\\([-4,4]\\)",
     "At the ends the root is 0 and it is in the denominator, so \\(\\frac10\\) is not defined; the brackets must be open."
    ],
    [
     "\\((-4,4)\\)",
     "Correct. \\(16-x^2\\gt 0\\) means \\(x^2\\lt 16\\), so x is strictly between \\(-4\\) and 4."
    ],
    [
     "\\((-\\infty,-4)\\cup(4,\\infty)\\)",
     "This is the answer for \\(x^2-16\\) under the root. Here \\(x=5\\) gives \\(\\sqrt{-9}\\)."
    ],
    [
     "\\((-\\infty,4)\\)",
     "It forgets the negative side: at \\(x=-5\\) we get \\(16-25=-9\\) under the root."
    ]
   ],
   "a": 1
  },
  {
   "q": "\\(\\sqrt{\\frac{x-5}{x+2}}\\) and \\(\\frac{\\sqrt{x-5}}{\\sqrt{x+2}}\\) have the same domain.",
   "o": [
    [
     "True",
     "The first domain is \\((-\\infty,-2)\\cup[5,\\infty)\\), because minus over minus is plus; the second is only \\([5,\\infty)\\)."
    ],
    [
     "False",
     "Correct. At \\(x=-3\\) the first is \\(\\sqrt{\\frac{-8}{-1}}=\\sqrt8\\), which exists, but the second needs \\(\\sqrt{-8}\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "If \\(f(x)=\\sqrt{x-1}\\) and \\(g(x)=x^2\\), the domain of \\(f(g(x))\\) is",
   "o": [
    [
     "\\([1,\\infty)\\)",
     "This is the domain of f alone (or of \\(g(f(x))\\)). At \\(x=-2\\) we get \\(\\sqrt{4-1}=\\sqrt3\\), which is fine."
    ],
    [
     "\\(\\mathbb{R}\\)",
     "This is the domain of the inside function only. At \\(x=0\\) the composition is \\(\\sqrt{-1}\\)."
    ],
    [
     "\\([-1,1]\\)",
     "This is where \\(x^2-1\\le 0\\), the opposite condition; inside it the root is of a negative number."
    ],
    [
     "\\((-\\infty,-1]\\cup[1,\\infty)\\)",
     "Correct. \\(f(g(x))=\\sqrt{x^2-1}\\), and \\(x^2\\ge 1\\) holds for \\(x\\le -1\\) and for \\(x\\ge 1\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "If \\(f(x)=x^2+2\\) and \\(g(x)=\\sqrt{x-3}\\), then \\(f(g(x))\\) and its domain are",
   "o": [
    [
     "\\(x-1\\), for \\(x\\ge 3\\)",
     "Correct. \\((\\sqrt{x-3})^2+2=x-3+2\\), and x must first be allowed inside g, so \\(x\\ge 3\\)."
    ],
    [
     "\\(x-1\\), for every real x",
     "The formula is right, but at \\(x=0\\) the inside function is \\(\\sqrt{-3}\\). The simplified formula hides this."
    ],
    [
     "\\(\\sqrt{x^2-1}\\), for \\(x\\le -1\\) or \\(x\\ge 1\\)",
     "This is \\(g(f(x))=\\sqrt{x^2+2-3}\\), the composition in the other order, with its own domain."
    ],
    [
     "\\(x-5\\), for \\(x\\ge 3\\)",
     "The 2 was subtracted instead of added: \\((x-3)+2=x-1\\), not \\(x-3-2\\)."
    ]
   ],
   "a": 0
  },
  {
   "q": "The solution set of \\(\\frac{x+3}{x-4}\\le 0\\) is",
   "o": [
    [
     "\\([-3,4]\\)",
     "4 makes the denominator 0, so it can never be in the solution, even with the sign \\(\\le\\)."
    ],
    [
     "\\((-\\infty,-3]\\cup(4,\\infty)\\)",
     "This is the solution of \\(\\ge 0\\). Test \\(x=5\\): \\(\\frac{8}{1}\\) is plus, so it does not satisfy \\(\\le 0\\)."
    ],
    [
     "\\([-3,4)\\)",
     "Correct. The fraction is minus between \\(-3\\) and 4; it is 0 at \\(-3\\) (included) and undefined at 4."
    ],
    [
     "\\((-\\infty,-3]\\)",
     "This solves only \\(x+3\\le 0\\). At \\(x=-5\\) the fraction is \\(\\frac{-2}{-9}\\), which is plus."
    ]
   ],
   "a": 2
  },
  {
   "q": "The solution of \\(-5\\le 3-2x\\lt 7\\) is",
   "o": [
    [
     "\\([-2,4)\\)",
     "The numbers are right but the brackets are exchanged. \\(x=-2\\) gives \\(3+4=7\\), and \\(7\\lt 7\\) is false."
    ],
    [
     "\\([-4,2)\\)",
     "This divides by \\(+2\\) instead of \\(-2\\). Test \\(x=-4\\): \\(3+8=11\\), which is not less than 7."
    ],
    [
     "\\((-\\infty,-2)\\cup[4,\\infty)\\)",
     "This is the outside of the solution. Test \\(x=0\\): \\(3\\) is between \\(-5\\) and 7, so 0 must be in the answer."
    ],
    [
     "\\((-2,4]\\)",
     "Correct. Subtract 3: \\(-8\\le -2x\\lt 4\\). Divide by \\(-2\\) and turn both signs: \\(4\\ge x\\gt -2\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "If \\(f(x)=3x+1\\) and \\(g(x)=x^2-5\\), then \\((f\\circ g)(2)\\) is",
   "o": [
    [
     "\\(44\\)",
     "This is \\((g\\circ f)(2)\\): \\(f(2)=7\\) and \\(g(7)=49-5=44\\), the opposite order."
    ],
    [
     "\\(-2\\)",
     "Correct. Start from the inside: \\(g(2)=4-5=-1\\), then \\(f(-1)=-3+1=-2\\)."
    ],
    [
     "\\(-7\\)",
     "This is the product \\(f(2)\\cdot g(2)=7\\times(-1)\\). The small circle means composition, not multiplication."
    ],
    [
     "\\(6\\)",
     "This is the sum \\(f(2)+g(2)=7+(-1)\\), not one function inside the other."
    ]
   ],
   "a": 1
  },
  {
   "q": "How many points of intersection do \\(y=x^2+3\\) and \\(y=2x\\) have?",
   "o": [
    [
     "One",
     "One point needs \\(b^2-4ac=0\\). Here \\(b^2-4ac=4-12=-8\\), so the line does not even touch the curve."
    ],
    [
     "Two",
     "Two points need a positive \\(b^2-4ac\\). It would be 16 only if the constant were \\(-3\\); here it is \\(+3\\)."
    ],
    [
     "None",
     "Correct. \\(x^2-2x+3=0\\) has \\(b^2-4ac=4-12=-8\\), which is negative, so there is no real x."
    ],
    [
     "Infinitely many",
     "That happens only when the two equations are the same graph; a curve with \\(x^2\\) and a line are different graphs."
    ]
   ],
   "a": 2
  },
  {
   "q": "The range of \\(f(x)=x^2-4x+7\\) is",
   "o": [
    [
     "\\([3,\\infty)\\)",
     "Correct. The lowest point is at \\(x=2\\), where \\(f(2)=4-8+7=3\\), and the graph opens upwards."
    ],
    [
     "\\([7,\\infty)\\)",
     "7 is only \\(f(0)\\), where the graph cuts the y-axis. At \\(x=2\\) the value is smaller: \\(f(2)=3\\)."
    ],
    [
     "\\([2,\\infty)\\)",
     "2 is the x of the lowest point. The range is about the outputs, and the output there is 3."
    ],
    [
     "\\(\\mathbb{R}\\)",
     "This is the domain. The outputs never go below 3, for example \\(f(x)=0\\) has no real solution."
    ]
   ],
   "a": 0
  },
  {
   "q": "If \\(f(x)=\\frac{x}{x-1}\\) and \\(g(x)=\\frac1x\\), the domain of \\(\\frac{f(x)}{g(x)}\\) is",
   "o": [
    [
     "\\(\\mathbb{R}\\setminus\\{1\\}\\)",
     "This is read from the simplified form \\(\\frac{x^2}{x-1}\\). But \\(g(0)=\\frac10\\) does not exist, so 0 is out too."
    ],
    [
     "\\(\\mathbb{R}\\setminus\\{0\\}\\)",
     "It removes the problem of g only. At \\(x=1\\) the function f is \\(\\frac10\\), which is not defined."
    ],
    [
     "\\(\\mathbb{R}\\)",
     "Both functions are fractions, and each has one forbidden x: f at 1 and g at 0."
    ],
    [
     "\\(\\mathbb{R}\\setminus\\{0,1\\}\\)",
     "Correct. f does not exist at 1 and g does not exist at 0, although the simplified form \\(\\frac{x^2}{x-1}\\) hides the 0."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which of these is a polynomial function?",
   "o": [
    [
     "\\(x^2+\\frac1x\\)",
     "\\(\\frac1x=x^{-1}\\) has a negative power, and x is in a denominator, so it is a rational function, not a polynomial."
    ],
    [
     "\\(\\frac{x^3}{2}-\\sqrt2\\,x+1\\)",
     "Correct. The powers of x are 3, 1 and 0. The coefficients \\(\\frac12\\) and \\(-\\sqrt2\\) may be any numbers."
    ],
    [
     "\\(\\sqrt x+3\\)",
     "\\(\\sqrt x=x^{1/2}\\) has a power that is not an integer. Its domain is \\([0,\\infty)\\), not \\(\\mathbb{R}\\)."
    ],
    [
     "\\(5x^{-2}+x\\)",
     "The power \\(-2\\) is negative. In a polynomial every power of x must be 0 or a positive integer."
    ]
   ],
   "a": 1
  },
  {
   "q": "The point \\((2,k)\\) is on the graph of \\(f(x)=\\frac{x+1}{x^2-3}\\). Then k is",
   "o": [
    [
     "\\(\\frac37\\)",
     "This uses \\(x^2+3\\) in the denominator: \\(4+3=7\\). The function has \\(x^2-3\\)."
    ],
    [
     "\\(-3\\)",
     "The denominator was subtracted the wrong way round, \\(3-4=-1\\). It is \\(x^2-3=4-3=1\\)."
    ],
    [
     "\\(3\\)",
     "Correct. A point on the graph satisfies y = f(x), so \\(k=f(2)=\\frac{2+1}{4-3}=\\frac31=3\\)."
    ],
    [
     "There is no such k, 2 is outside the domain",
     "2 is allowed: the denominator at 2 is \\(4-3=1\\), not 0. The forbidden values are \\(\\pm\\sqrt3\\)."
    ]
   ],
   "a": 2
  }
 ],
 "2": [
  {
   "q": "f is one-to-one, with \\(f(2)=7\\) and \\(f(7)=-1\\). Then \\(f^{-1}(7)\\) is",
   "o": [
    [
     "\\(-1\\)",
     "This is \\(f(7)\\), the output when the input is 7. The inverse needs the input that gives 7."
    ],
    [
     "\\(\\frac17\\)",
     "The \\(-1\\) was read as an exponent. \\(f^{-1}(7)\\) is not a reciprocal."
    ],
    [
     "\\(-7\\)",
     "Changing the sign has nothing to do with inverses; the inverse switches x and y."
    ],
    [
     "\\(2\\)",
     "Correct. The point \\((2,7)\\) of f becomes \\((7,2)\\) on the inverse."
    ]
   ],
   "a": 3
  },
  {
   "q": "\\(f(x)=(x+1)^2-4,\\ x\\le -1\\). Then \\(f^{-1}(x)\\) is",
   "o": [
    [
     "\\(\\sqrt{x+4}-1\\)",
     "This gives values \\(\\ge -1\\), the other half of the parabola. The domain says \\(x\\le -1\\)."
    ],
    [
     "\\(-\\sqrt{x+4}-1\\)",
     "Correct. The new y must be \\(\\le -1\\), so we take the negative root."
    ],
    [
     "\\(\\pm\\sqrt{x+4}-1\\)",
     "With both signs it is not a function. The restriction on f tells us to keep only one."
    ],
    [
     "\\(-\\sqrt{x+4}+1\\)",
     "The 1 has the wrong sign: from \\(y+1=-\\sqrt{x+4}\\) we subtract 1."
    ]
   ],
   "a": 1
  },
  {
   "q": "Use the inverse to find the range of \\(f(x)=\\frac{4x+1}{2x-6}\\).",
   "o": [
    [
     "All real numbers except 2",
     "Correct. The inverse is \\(\\frac{6x+1}{2x-4}\\), and its domain is \\(x\\ne 2\\)."
    ],
    [
     "All real numbers except 3",
     "3 makes the bottom of f zero, so it is missing from the domain of f, not from the range."
    ],
    [
     "All real numbers except \\(-\\frac14\\)",
     "\\(-\\frac14\\) is the x where \\(f(x)=0\\). It is a zero of f and it is allowed."
    ],
    [
     "All real numbers",
     "The value 2 is never reached: \\(4x+1=2(2x-6)\\) would give \\(1=-12\\)."
    ]
   ],
   "a": 0
  },
  {
   "q": "The inverse of \\(y=5\\ln(2x-4)\\) is",
   "o": [
    [
     "\\(y=\\frac12e^{5x}+2\\)",
     "To undo \"times 5\" we divide x by 5, so the exponent is \\(\\frac x5\\), not \\(5x\\)."
    ],
    [
     "\\(y=\\frac12e^{x/5}+4\\)",
     "The 4 must also be divided by 2: \\(2y=e^{x/5}+4\\) gives \\(+2\\)."
    ],
    [
     "\\(y=\\frac12e^{x/5}+2\\)",
     "Correct. Switch and divide by 5: \\(\\frac x5=\\ln(2y-4)\\). Then \\(e^{x/5}=2y-4\\); add 4 and divide by 2."
    ],
    [
     "\\(y=\\frac12e^{x/5}-2\\)",
     "The sign is wrong: moving \\(-4\\) to the other side gives \\(+4\\), and half of it is \\(+2\\)."
    ]
   ],
   "a": 2
  },
  {
   "q": "The domain of the inverse of \\(f(x)=e^{2x}+3\\) is",
   "o": [
    [
     "\\((-\\infty,\\infty)\\)",
     "This is the domain of f. For the inverse we need the range of f."
    ],
    [
     "\\((0,\\infty)\\)",
     "This is the range of \\(e^{2x}\\) alone. Adding 3 moves every value up by 3."
    ],
    [
     "\\([3,\\infty)\\)",
     "\\(e^{2x}\\) is never 0, so f never equals 3 and the bracket must be open."
    ],
    [
     "\\((3,\\infty)\\)",
     "Correct. Since \\(e^{2x}\\gt 0\\), the range of f is \\(f(x)\\gt 3\\). The inverse is \\(\\frac12\\ln(x-3)\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "f is odd with \\(f(3)=-7\\), and g is even with \\(g(-3)=2\\). Then \\(f(-3)+g(3)\\) is",
   "o": [
    [
     "\\(-5\\)",
     "This uses \\(f(-3)=-7\\), which would be true for an even function. f is odd, so the sign changes."
    ],
    [
     "\\(9\\)",
     "Correct. f is odd, so \\(f(-3)=-f(3)=7\\). g is even, so \\(g(3)=g(-3)=2\\). The sum is 9."
    ],
    [
     "\\(5\\)",
     "This changes the sign of g as well: \\(7-2\\). g is even, so \\(g(3)\\) stays 2."
    ],
    [
     "\\(-9\\)",
     "Both signs were treated the wrong way round: \\(-7-2\\). f changes sign, g does not."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which of these functions is even?",
   "o": [
    [
     "\\(x\\cos x\\)",
     "x is odd and \\(\\cos x\\) is even, so the product is odd: \\((-x)\\cos(-x)=-x\\cos x\\)."
    ],
    [
     "\\(x+\\cos x\\)",
     "Odd plus even is neither here: x changes sign and \\(\\cos x\\) does not."
    ],
    [
     "\\(x\\sin x\\)",
     "Correct. Both factors are odd, so the product is even: \\((-x)\\sin(-x)=x\\sin x\\)."
    ],
    [
     "\\(\\sin x+\\tan x\\)",
     "The sum of two odd functions is odd. This is Example 1 of the book."
    ]
   ],
   "a": 2
  },
  {
   "q": "Evaluate \\(\\lim_{x\\to 2}\\frac{x^3-8}{x-2}\\).",
   "o": [
    [
     "\\(12\\)",
     "Correct. Factor \\(x^3-8=(x-2)(x^2+2x+4)\\) and cancel. At 2 what is left is \\(4+4+4=12\\)."
    ],
    [
     "\\(4\\)",
     "This is the answer for \\(\\frac{x^2-4}{x-2}\\). The cube has a different second factor, \\(x^2+2x+4\\)."
    ],
    [
     "\\(8\\)",
     "The middle term \\(2x\\) was forgotten: \\(x^2+4\\) at 2 is 8, but the factor is \\(x^2+2x+4\\)."
    ],
    [
     "\\(0\\)",
     "\\(\\frac00\\) was read as 0. It only says that \\((x-2)\\) is a common factor to cancel."
    ]
   ],
   "a": 0
  },
  {
   "q": "\\(f(x)=kx+1\\) for \\(x\\lt 3\\) and \\(f(x)=x^2-2\\) for \\(x\\ge 3\\). For which k does \\(\\lim_{x\\to 3}f(x)\\) exist?",
   "o": [
    [
     "\\(k=7\\)",
     "7 is the right-hand limit \\(3^2-2\\). It must equal \\(3k+1\\), so k itself is smaller."
    ],
    [
     "\\(k=2\\)",
     "Correct. Left: \\(3k+1\\). Right: \\(9-2=7\\). \\(3k+1=7\\) gives \\(k=2\\)."
    ],
    [
     "\\(k=\\frac83\\)",
     "The 1 was added instead of subtracted: \\(3k=7+1\\). It should be \\(3k=7-1\\)."
    ],
    [
     "\\(k=6\\)",
     "6 is \\(3k\\), not k. One more step is needed: divide by 3."
    ]
   ],
   "a": 1
  },
  {
   "q": "\\(\\lim_{x\\to 4^-}\\frac{|x-4|}{x-4}\\) is",
   "o": [
    [
     "\\(1\\)",
     "This is the limit from the right, where \\(x-4\\) is positive. Here x is less than 4."
    ],
    [
     "\\(0\\)",
     "The top does approach 0, but so does the bottom, and their ratio stays constant."
    ],
    [
     "\\(-1\\)",
     "Correct. For \\(x\\lt 4\\), \\(|x-4|=-(x-4)\\), so the fraction is always \\(-1\\)."
    ],
    [
     "It does not exist",
     "The two-sided limit does not exist, because the sides give \\(-1\\) and 1. But this one-sided limit does."
    ]
   ],
   "a": 2
  },
  {
   "q": "Using \\(\\lim_{x\\to 0}\\frac{\\sin x}{x}=1\\), or L'Hospital's rule ‡, find \\(\\lim_{x\\to 0}\\frac{\\sin 3x}{x}\\).",
   "o": [
    [
     "\\(1\\)",
     "The rule needs the same angle below: \\(\\frac{\\sin 3x}{3x}\\to 1\\). Here the bottom is x, not 3x."
    ],
    [
     "\\(\\frac13\\)",
     "This is the limit of \\(\\frac{\\sin x}{3x}\\), with the 3 in the bottom instead of the angle."
    ],
    [
     "\\(0\\)",
     "\\(\\sin 0=0\\) gives only the top. The bottom is also 0, so the form is \\(\\frac00\\)."
    ],
    [
     "\\(3\\)",
     "Correct. Multiply and divide by 3: \\(\\frac{\\sin 3x}{x}=3\\cdot\\frac{\\sin 3x}{3x}\\), which approaches \\(3\\cdot 1=3\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "A student writes \\(\\lim_{x\\to 1}\\frac{x^2+1}{x-1}=\\lim_{x\\to 1}\\frac{2x}{1}=2\\) by L'Hospital's rule ‡. What is right?",
   "o": [
    [
     "The rule does not apply; the limit does not exist",
     "Correct. The form is \\(\\frac20\\), not \\(\\frac00\\). The values are unbounded near 1."
    ],
    [
     "The work is correct and the limit is 2",
     "The derivatives are fine, but the rule needs \\(\\frac00\\) or \\(\\frac{\\infty}{\\infty}\\). At 1 the top is 2."
    ],
    [
     "The student must use the quotient rule instead",
     "L'Hospital's rule never uses the quotient rule. The problem here is the form \\(\\frac20\\)."
    ],
    [
     "The limit is 0, because \\(x-1\\) becomes 0",
     "A zero in the bottom makes the fraction huge, not zero. Only a zero top with a nonzero bottom gives 0."
    ]
   ],
   "a": 0
  }
 ],
 "3": [
  {
   "q": "What is the equation of the normal line to \\(y=x^3\\) at \\(x=1\\)?",
   "o": [
    [
     "\\(y=3x-2\\)",
     "This is the tangent line, with slope 3. The normal is perpendicular to it."
    ],
    [
     "\\(y=\\frac13x+\\frac23\\)",
     "The slope was turned over without changing its sign: \\(3\\cdot\\frac13=1\\), not −1."
    ],
    [
     "\\(y=-\\frac13x+\\frac43\\)",
     "Correct. The tangent slope is 3, so the normal slope is \\(-\\frac13\\), through (1, 1)."
    ],
    [
     "\\(y=-3x+4\\)",
     "Only the sign was changed. The slope must also be turned over to −1/3."
    ]
   ],
   "a": 2
  },
  {
   "q": "For which value of k is the line \\(y=kx+1\\) perpendicular to the line \\(2y=5x+4\\)?",
   "o": [
    [
     "\\(-\\frac25\\)",
     "Correct. The second line is \\(y=\\frac52x+2\\), and the product of the slopes is \\(\\frac52\\cdot(-\\frac25)=-1\\)."
    ],
    [
     "\\(\\frac52\\)",
     "This value makes the lines parallel, because the slopes are then equal."
    ],
    [
     "\\(-\\frac15\\)",
     "The slope was read as 5 before dividing by 2. The slope of the second line is 5/2."
    ],
    [
     "\\(\\frac25\\)",
     "The sign is missing: \\(\\frac52\\cdot\\frac25=1\\), but the product must be −1."
    ]
   ],
   "a": 0
  },
  {
   "q": "The points (−1, −1), (1, 3) and (4, k) are on one line. What is k?",
   "o": [
    [
     "7",
     "This moves only 2 steps from (1, 3); from x = 1 to x = 4 there are 3 steps of slope 2."
    ],
    [
     "9",
     "Correct. The slope is \\(m=\\frac{3-(-1)}{1-(-1)}=2\\); from x = 1 to x = 4 there are 3 steps, so \\(k=3+2\\cdot3=9\\)."
    ],
    [
     "6",
     "The slope was taken as 1. The slope from the first two points is 4/2 = 2."
    ],
    [
     "4.5",
     "The slope was taken upside down as 1/2, change in x over change in y."
    ]
   ],
   "a": 1
  },
  {
   "q": "If \\(f(x)=\\frac{6}{\\sqrt[3]{3x+2}}\\), then \\(f'(2)=\\)",
   "o": [
    [
     "\\(-\\frac18\\)",
     "The inside derivative 3 was forgotten: the general power rule multiplies by it."
    ],
    [
     "\\(\\frac38\\)",
     "The power is \\(-\\frac13\\), so the minus sign must come down with it."
    ],
    [
     "−3",
     "The power was not reduced: this is \\(-6\\cdot8^{-1/3}\\) instead of \\(-6\\cdot8^{-4/3}\\)."
    ],
    [
     "\\(-\\frac38\\)",
     "Correct. \\(f'(x)=6(-\\frac13)(3x+2)^{-4/3}\\cdot3=-6(3x+2)^{-4/3}\\); at x = 2 the bracket is 8 and \\(8^{-4/3}=\\frac{1}{16}\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "A particle moves so that \\(s(t)=t^3-6t^2+9t\\). At which times is it at rest?",
   "o": [
    [
     "\\(t=0\\) and \\(t=3\\)",
     "These are the times when the position s is 0. At rest means the velocity is 0."
    ],
    [
     "\\(t=2\\) only",
     "At \\(t=2\\) the acceleration \\(6t-12\\) is 0, not the velocity."
    ],
    [
     "\\(t=1\\) and \\(t=3\\)",
     "Correct. At rest means zero velocity: \\(v=3t^2-12t+9=3(t-1)(t-3)=0\\)."
    ],
    [
     "\\(t=-1\\) and \\(t=-3\\)",
     "Sign mistake in the factoring: \\(t^2-4t+3=(t-1)(t-3)\\), so both times are positive."
    ]
   ],
   "a": 2
  },
  {
   "q": "A body moves so that \\(s(t)=t^3-9t^2+24t\\) meters. What is its velocity at the moment when its acceleration is zero?",
   "o": [
    [
     "−3 m/s",
     "Correct. The acceleration \\(6t-18\\) is 0 at \\(t=3\\), and \\(v(3)=27-54+24=-3\\)."
    ],
    [
     "18 m/s",
     "This is the position \\(s(3)=27-81+72=18\\), not the velocity."
    ],
    [
     "0 m/s",
     "Zero acceleration does not mean zero velocity; the velocity must be computed at that time."
    ],
    [
     "24 m/s",
     "This is the initial velocity v(0). The acceleration is zero at t = 3, not at t = 0."
    ]
   ],
   "a": 0
  },
  {
   "q": "The limit \\(\\lim_{h\\to0}\\frac{(3+h)^4-81}{h}\\) equals",
   "o": [
    [
     "0",
     "Putting \\(h=0\\) gives \\(\\frac00\\), which is not an answer. Read the limit as a derivative."
    ],
    [
     "108",
     "Correct. It is the definition of \\(f'(3)\\) for \\(f(x)=x^4\\), so it equals \\(4\\cdot3^3=108\\)."
    ],
    [
     "81",
     "This is \\(f(3)=3^4\\), the value of the function that is subtracted, not the derivative."
    ],
    [
     "324",
     "This is \\(4\\cdot3^4\\): the power was not reduced to 3."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is the third derivative of \\(y=\\frac1x\\)?",
   "o": [
    [
     "\\(\\frac{2}{x^3}\\)",
     "This is the second derivative; differentiate once more."
    ],
    [
     "\\(\\frac{6}{x^4}\\)",
     "The sign is wrong: the derivative of \\(2x^{-3}\\) brings down −3."
    ],
    [
     "\\(-\\frac{6}{x^2}\\)",
     "The power moved the wrong way: from \\(x^{-3}\\) you go to \\(x^{-4}\\)."
    ],
    [
     "\\(-\\frac{6}{x^4}\\)",
     "Correct. Start from \\(x^{-1}\\) and differentiate three times: \\(-x^{-2}\\), then \\(2x^{-3}\\), then \\(-6x^{-4}\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "\\(T(t)\\) is the temperature of a cup of tea in °C after t minutes. What does \\(T'(5)=-2\\) say?",
   "o": [
    [
     "After 5 minutes the temperature is −2 °C",
     "That would be \\(T(5)=-2\\). The derivative gives a rate, not the temperature itself."
    ],
    [
     "The tea cools by 2 °C during the first 5 minutes",
     "That is a total change over an interval. The derivative is the rate at the single moment t = 5."
    ],
    [
     "After 5 minutes the tea is cooling at 2 °C per minute",
     "Correct. The derivative at 5 is the rate of change then, and the minus sign means it is falling."
    ],
    [
     "After 2 minutes the tea is cooling at 5 °C per minute",
     "The two numbers are swapped: 5 is the time and 2 is the size of the rate."
    ]
   ],
   "a": 2
  },
  {
   "q": "If \\(V=at^2+\\frac bt\\), where a and b are constants, then \\(\\frac{dV}{dt}=\\)",
   "o": [
    [
     "\\(2at+\\frac{b}{t^2}\\)",
     "The sign is wrong: \\(\\frac bt=bt^{-1}\\) and the −1 comes down."
    ],
    [
     "\\(2at-\\frac{b}{t^2}\\)",
     "Correct. a and b wait outside like numbers: \\(2at-bt^{-2}\\)."
    ],
    [
     "\\(2t-\\frac{1}{t^2}\\)",
     "The constants a and b were deleted. A constant that multiplies stays in the answer."
    ],
    [
     "\\(t^2+\\frac1t\\)",
     "This differentiates with respect to a and b. The symbol dV/dt says the variable is t."
    ]
   ],
   "a": 1
  },
  {
   "q": "The tangent line to \\(y=x^2\\) at \\(x=3\\) crosses the x-axis at",
   "o": [
    [
     "\\(x=\\frac32\\)",
     "Correct. The tangent is \\(y-9=6(x-3)\\), so \\(y=6x-9\\), and \\(y=0\\) gives \\(x=\\frac96=\\frac32\\)."
    ],
    [
     "\\(x=-9\\)",
     "This is the y-intercept of the tangent \\(y=6x-9\\). On the x-axis y is 0."
    ],
    [
     "\\(x=0\\)",
     "The curve \\(y=x^2\\) itself meets the x-axis at 0, but its tangent at 3 does not."
    ],
    [
     "\\(x=\\frac92\\)",
     "Sign mistake while solving: \\(0-9=6(x-3)\\) gives \\(x-3=-\\frac32\\), not \\(+\\frac32\\)."
    ]
   ],
   "a": 0
  },
  {
   "q": "The definition of the derivative on \\(f(x)=x^2-3x\\) gives, after cancelling h, the expression",
   "o": [
    [
     "\\(2x+h\\)",
     "The term \\(-3x\\) was forgotten: \\(-3(x+h)+3x=-3h\\), and it leaves \\(-3\\)."
    ],
    [
     "\\(2x-3h\\)",
     "Only the squared part was divided by h properly: \\(\\frac{-3h}{h}=-3\\), and \\(\\frac{h^2}{h}=h\\)."
    ],
    [
     "\\(2x+h+3\\)",
     "Sign mistake: the term is \\(-3(x+h)\\), so it leaves \\(-3\\)."
    ],
    [
     "\\(2x+h-3\\)",
     "Correct. The quotient is \\(\\frac{2xh+h^2-3h}{h}=2x+h-3\\), which approaches \\(2x-3\\)."
    ]
   ],
   "a": 3
  }
 ],
 "4": [
  {
   "q": "The derivative of \\(y=x^2\\cos 3x\\) is",
   "o": [
    [
     "\\(2x\\cos 3x+3x^2\\sin 3x\\)",
     "The derivative of \\(\\cos 3x\\) is \\(-3\\sin 3x\\), so the second term must be negative."
    ],
    [
     "\\(-6x\\sin 3x\\)",
     "This multiplies the two derivatives, \\(2x\\cdot(-3\\sin 3x)\\), instead of using the product rule."
    ],
    [
     "\\(2x\\cos 3x-3x^2\\sin 3x\\)",
     "Correct. Product rule, with a 3 from the angle: \\(2x\\cdot\\cos 3x+x^2\\cdot(-3\\sin 3x)\\)."
    ],
    [
     "\\(2x\\cos 3x-x^2\\sin 3x\\)",
     "The factor 3 from the angle \\(3x\\) is missing. The chain rule applies inside the product rule."
    ]
   ],
   "a": 2
  },
  {
   "q": "The derivative of \\(y=\\sqrt{\\sin x}\\) is",
   "o": [
    [
     "\\(\\frac{\\cos x}{2\\sqrt{\\sin x}}\\)",
     "Correct. By the chain rule \\((\\sqrt u)'=\\frac{u'}{2\\sqrt u}\\) with \\(u=\\sin x\\) and \\(u'=\\cos x\\)."
    ],
    [
     "\\(\\sqrt{\\cos x}\\)",
     "The root cannot stay as it is: it is the outside function and must be differentiated first."
    ],
    [
     "\\(\\frac{1}{2\\sqrt{\\sin x}}\\)",
     "The derivative of the inside, \\(\\cos x\\), is missing from the numerator."
    ],
    [
     "\\(\\frac{\\cos x}{\\sqrt{\\sin x}}\\)",
     "The \\(\\frac12\\) that comes down from the power of the root is missing."
    ]
   ],
   "a": 0
  },
  {
   "q": "The derivative of \\(y=\\frac{1}{\\cos x}\\) is",
   "o": [
    [
     "\\(-\\frac{\\sin x}{\\cos^2x}\\)",
     "There are two minus signs, one from the power −1 and one from the derivative of cosine. They give plus."
    ],
    [
     "\\(-\\frac{1}{\\sin x}\\)",
     "This only replaces the bottom by its derivative. A fraction is not differentiated by differentiating its bottom."
    ],
    [
     "\\(\\frac{1}{\\cos^2x}\\)",
     "This is \\(\\sec^2x\\), the derivative of \\(\\tan x\\), not of \\(\\sec x\\)."
    ],
    [
     "\\(\\frac{\\sin x}{\\cos^2x}\\)",
     "Correct. By the chain rule it is \\(-(\\cos x)^{-2}\\cdot(-\\sin x)\\), which is also \\(\\sec x\\tan x\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "The derivative of \\(y=(2x+1)^3(x-1)^2\\), factored, is",
   "o": [
    [
     "\\(12(2x+1)^2(x-1)\\)",
     "This is the product of the two derivatives, \\(6(2x+1)^2\\cdot 2(x-1)\\). The product rule adds two terms."
    ],
    [
     "\\(2(2x+1)^2(x-1)(5x-2)\\)",
     "Correct. The product rule gives \\(6(2x+1)^2(x-1)^2+2(2x+1)^3(x-1)\\), and \\(3(x-1)+(2x+1)=5x-2\\)."
    ],
    [
     "\\((2x+1)^2(x-1)(7x-1)\\)",
     "The derivative of \\((2x+1)^3\\) was written as \\(3(2x+1)^2\\). The inside gives another factor 2."
    ],
    [
     "\\(2(2x+1)^2(x-1)(x-4)\\)",
     "The two terms were subtracted. In the product rule they are added: \\(3(x-1)+(2x+1)\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "The slope of \\(y=\\arctan(2x)\\) at \\(x=\\frac12\\) is",
   "o": [
    [
     "\\(\\frac12\\)",
     "This is \\(\\frac{1}{1+1}\\). The factor 2 from the inside \\(2x\\) was forgotten."
    ],
    [
     "\\(\\frac85\\)",
     "Here the denominator used \\(1+x^2=\\frac54\\). The whole inside must be squared: \\(1+4x^2=2\\)."
    ],
    [
     "1",
     "Correct. The chain rule gives \\(y'=\\frac{2}{1+4x^2}\\), and at \\(\\frac12\\) it is \\(\\frac{2}{1+1}=1\\)."
    ],
    [
     "\\(\\frac45\\)",
     "This is \\(\\frac{1}{1+x^2}\\) at \\(\\frac12\\), the derivative of \\(\\arctan x\\); the inside \\(2x\\) was ignored completely."
    ]
   ],
   "a": 2
  },
  {
   "q": "The derivative of \\(y=x\\arcsin x\\) is",
   "o": [
    [
     "\\(\\frac{1}{\\sqrt{1-x^2}}\\)",
     "This is 1 times the derivative of arcsin, a product of derivatives. Two terms are needed."
    ],
    [
     "\\(\\arcsin x+\\frac{x}{\\sqrt{1-x^2}}\\)",
     "Correct. The product rule gives two terms: \\(1\\cdot\\arcsin x+x\\cdot\\frac{1}{\\sqrt{1-x^2}}\\)."
    ],
    [
     "\\(\\arcsin x-\\frac{x}{\\sqrt{1-x^2}}\\)",
     "The minus sign belongs to \\(\\arccos x\\). The derivative of \\(\\arcsin x\\) is positive."
    ],
    [
     "\\(\\arcsin x+\\frac{1}{\\sqrt{1-x^2}}\\)",
     "In the second term the first function x must be kept as a factor; here it was dropped."
    ]
   ],
   "a": 1
  },
  {
   "q": "The tangent line to \\(y=\\tan x\\) at \\(x=\\frac{\\pi}{4}\\) is",
   "o": [
    [
     "\\(y-1=2\\left(x-\\frac{\\pi}{4}\\right)\\)",
     "Correct. The point has \\(y=\\tan\\frac{\\pi}{4}=1\\), and the slope is \\(1+\\tan^2\\frac{\\pi}{4}=2\\)."
    ],
    [
     "\\(y-1=x-\\frac{\\pi}{4}\\)",
     "The slope 1 used here is the value of \\(\\tan\\frac{\\pi}{4}\\) itself, not of its derivative."
    ],
    [
     "\\(y-1=\\frac12\\left(x-\\frac{\\pi}{4}\\right)\\)",
     "This uses \\(\\cos^2\\frac{\\pi}{4}=\\frac12\\). The derivative is \\(\\sec^2x\\), one over that, which is 2."
    ],
    [
     "\\(y-\\frac{\\pi}{4}=2(x-1)\\)",
     "The coordinates are swapped: \\(\\frac{\\pi}{4}\\) is the x value and 1 is the y value."
    ]
   ],
   "a": 0
  },
  {
   "q": "At which x is the tangent to \\(y=\\frac{x}{x^2+4}\\) horizontal?",
   "o": [
    [
     "\\(x=0\\)",
     "At 0 the function itself is 0, but its slope is \\(\\frac{4}{16}=\\frac14\\). Horizontal means \\(y'=0\\)."
    ],
    [
     "\\(x=2\\) only",
     "\\(4-x^2=0\\) has two solutions. The negative one, \\(x=-2\\), was forgotten."
    ],
    [
     "Never, because the denominator is never 0",
     "A fraction is zero when its top is zero. The denominator not being zero only means the slope always exists."
    ],
    [
     "\\(x=2\\) and \\(x=-2\\)",
     "Correct. The quotient rule gives \\(y'=\\frac{4-x^2}{(x^2+4)^2}\\), which is zero when \\(x^2=4\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "If \\(\\sin y=x\\), then by implicit differentiation \\(y'=\\)",
   "o": [
    [
     "\\(\\cos y\\)",
     "Here \\(y'\\) was not isolated correctly: from \\(\\cos y\\cdot y'=1\\) you must divide by \\(\\cos y\\)."
    ],
    [
     "\\(\\frac{1}{\\cos y}\\)",
     "Correct. Differentiating both sides gives \\(\\cos y\\cdot y'=1\\), then divide by \\(\\cos y\\)."
    ],
    [
     "\\(\\frac{1}{\\cos x}\\)",
     "The angle in the equation is y, so its derivative is \\(\\cos y\\), not \\(\\cos x\\)."
    ],
    [
     "\\(-\\frac{1}{\\cos y}\\)",
     "The derivative of sine is plus cosine. The minus sign appears only for cosine."
    ]
   ],
   "a": 1
  },
  {
   "q": "The derivative of \\(\\cot^2x\\) is \\(-\\frac{1}{1+x^2}\\).",
   "o": [
    [
     "True",
     "That formula is for \\(\\cot^{-1}x\\). The First rev prints \\(\\cot^2x\\) in this rule by mistake."
    ],
    [
     "False",
     "Correct. By the chain rule \\((\\cot^2x)'=-2\\cot x\\csc^2x\\); the given formula belongs to \\(\\cot^{-1}x\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "The derivative of \\(y=\\cos^3(2x)\\) is",
   "o": [
    [
     "\\(-6\\cos^2(2x)\\sin(2x)\\)",
     "Correct. Three layers: \\(3\\cos^2(2x)\\), then \\(-\\sin(2x)\\), then 2 from the angle."
    ],
    [
     "\\(3\\cos^2(2x)\\)",
     "Only the power was differentiated. The derivatives of the cosine and of \\(2x\\) are missing."
    ],
    [
     "\\(-3\\cos^2(2x)\\sin(2x)\\)",
     "The last layer is missing: the angle \\(2x\\) gives another factor 2."
    ],
    [
     "\\(6\\cos^2(2x)\\sin(2x)\\)",
     "The minus sign from the derivative of cosine is missing. The size is right, the sign is not."
    ]
   ],
   "a": 0
  },
  {
   "q": "The tangent line to \\(xy+y^2=6\\) at \\((1,2)\\) is",
   "o": [
    [
     "\\(y-2=-\\frac12(x-1)\\)",
     "The term \\(xy'\\) was dropped from the derivative of \\(xy\\), which gives \\(2+4y'=0\\)."
    ],
    [
     "\\(y-2=\\frac25(x-1)\\)",
     "The sign is wrong: \\(2+5y'=0\\) gives a negative slope."
    ],
    [
     "\\(y-2=-\\frac25(x-1)\\)",
     "Correct. Differentiating both sides gives \\(y+xy'+2y\\,y'=0\\); at \\((1,2)\\): \\(2+y'+4y'=0\\), so \\(m=-\\frac25\\)."
    ],
    [
     "\\(y-2=-\\frac52(x-1)\\)",
     "The fraction is upside down. From \\(5y'=-2\\) divide by 5, not by 2."
    ]
   ],
   "a": 2
  }
 ],
 "5": [
  {
   "q": "For \\(x\\gt 0\\), the minimum value of \\(f(x)=x+\\frac9x\\) is",
   "o": [
    [
     "3",
     "3 is the x where the minimum happens; the value is \\(f(3)=3+3\\)."
    ],
    [
     "6",
     "Correct. Setting \\(f'(x)=1-\\frac{9}{x^2}=0\\) gives \\(x=3\\), and the value there is \\(f(3)=3+3=6\\)."
    ],
    [
     "9",
     "9 is \\(x^2\\) from the equation \\(x^2=9\\), before taking the root."
    ],
    [
     "10",
     "10 is \\(f(1)=1+9\\) (also \\(f(9)\\)), which is larger than \\(f(3)=6\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "The local maximum point of \\(f(x)=2x^3-9x^2+12x+1\\) is",
   "o": [
    [
     "\\((2,5)\\)",
     "\\(f''(2)=24-18=6\\) is positive, so this is the local minimum point."
    ],
    [
     "\\((1,0)\\)",
     "0 is \\(f'(1)\\), the slope. The y must come from the original f: \\(f(1)=2-9+12+1=6\\)."
    ],
    [
     "\\((-1,-22)\\)",
     "The derivative is \\(6(x-1)(x-2)\\), so its zeros are 1 and 2, both positive."
    ],
    [
     "\\((1,6)\\)",
     "Correct. \\(f'=6(x-1)(x-2)\\), \\(f''(1)=12-18=-6\\) is negative (a maximum), and the y value is \\(f(1)=6\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "For \\(f(x)=x^5-5x^4\\), what happens at \\(x=0\\)?",
   "o": [
    [
     "Local maximum",
     "Correct. \\(f'(x)=5x^3(x-4)\\): \\(f'(-1)=25\\) and \\(f'(1)=-15\\), so the sign goes + to −, although \\(f''(0)=0\\)."
    ],
    [
     "Local minimum",
     "The minimum is at \\(x=4\\), where \\(f''(4)=320\\) is positive. At 0 the graph rises, then falls."
    ],
    [
     "Saddle point, because \\(f''(0)=0\\)",
     "\\(f''(0)=0\\) only means that the second derivative test gives nothing; the sign of f' does change."
    ],
    [
     "Nothing, 0 is not a critical value",
     "\\(f'(0)=0\\), so 0 is a critical value; the factor \\(x^3\\) was forgotten."
    ]
   ],
   "a": 0
  },
  {
   "q": "The graph of \\(f(x)=x^4-6x^2\\) is concave down on",
   "o": [
    [
     "\\((-\\infty,-1)\\cup(1,\\infty)\\)",
     "There \\(f''\\) is positive, for example \\(f''(2)=36\\), so the graph is concave up."
    ],
    [
     "\\((-\\sqrt3,\\sqrt3)\\)",
     "\\(\\pm\\sqrt3\\) are zeros of the first derivative \\(4x(x^2-3)\\), not of the second."
    ],
    [
     "\\((-1,1)\\)",
     "Correct. \\(f''(x)=12x^2-12=12(x-1)(x+1)\\) is negative between −1 and 1: \\(f''(0)=-12\\)."
    ],
    [
     "\\((-\\infty,0)\\)",
     "The sign of \\(12x^2-12\\) does not depend on the sign of x: \\(f''(-2)=36\\) is positive."
    ]
   ],
   "a": 2
  },
  {
   "q": "The asymptotes of \\(f(x)=\\frac{3x+1}{x-2}\\) are",
   "o": [
    [
     "\\(x=3\\) and \\(y=2\\)",
     "The two numbers are swapped: 2 makes the denominator zero, and 3 is the limit at infinity."
    ],
    [
     "\\(x=2\\) and \\(y=3\\)",
     "Correct. The denominator is zero at 2, and \\(\\lim_{x\\to\\infty}f(x)=\\frac{3+0}{1-0}=3\\)."
    ],
    [
     "\\(x=2\\) and \\(y=0\\)",
     "y = 0 needs a denominator of higher power. Here the powers are equal, so take \\(\\frac31\\)."
    ],
    [
     "\\(x=-\\frac13\\) and \\(y=3\\)",
     "\\(-\\frac13\\) makes the numerator zero: that is the x-intercept, not an asymptote."
    ]
   ],
   "a": 1
  },
  {
   "q": "An object moves with \\(s(t)=t^3-9t^2+24t\\), \\(t\\ge 0\\). It moves backward for",
   "o": [
    [
     "\\(0\\le t\\lt 2\\)",
     "There v is positive: \\(v(0)=24\\). The object moves forward in this time."
    ],
    [
     "\\(t\\lt 3\\)",
     "Before 3 the <b>acceleration</b> \\(6t-18\\) is negative. Moving backward needs a negative velocity."
    ],
    [
     "\\(t\\gt 4\\)",
     "\\(v(5)=75-90+24=9\\) is positive, so it moves forward again after 4."
    ],
    [
     "\\(2\\lt t\\lt 4\\)",
     "Correct. \\(v=3(t-2)(t-4)\\) is negative between its zeros: \\(v(3)=-3\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "A farmer has 80 m of fence for a rectangular field beside a river; the river side needs no fence. The largest area is",
   "o": [
    [
     "800 m²",
     "Correct. Only three sides are fenced: \\(2x+y=80\\), so \\(A=80x-2x^2\\); \\(A'=80-4x=0\\) at \\(x=20\\), \\(y=40\\), \\(A=800\\)."
    ],
    [
     "400 m²",
     "This is a 20 by 20 square, which fences all four sides and wastes the river side."
    ],
    [
     "1600 m²",
     "This is \\(40\\cdot40\\), which would need \\(40+40+40=120\\) m of fence, more than 80."
    ],
    [
     "711 m²",
     "This is a square with three equal sides of \\(\\frac{80}{3}\\) m. It is allowed, but it is not the largest."
    ]
   ],
   "a": 0
  },
  {
   "q": "\\(f(x)=x^2+kx+3\\) has its minimum at \\(x=4\\). Then \\(k=\\)",
   "o": [
    [
     "8",
     "This is a sign error: \\(2(4)+k=0\\) gives \\(k=-8\\). With 8 the minimum is at −4."
    ],
    [
     "−4",
     "The derivative of \\(x^2\\) is \\(2x\\), not x. With −4 the minimum is at 2."
    ],
    [
     "−8",
     "Correct. \\(f'(x)=2x+k\\) must be 0 at the minimum \\(x=4\\), so \\(8+k=0\\)."
    ],
    [
     "\\(-\\frac{19}{4}\\)",
     "This solves \\(f(4)=16+4k+3=0\\). The condition for a minimum is \\(f'(4)=0\\), not \\(f(4)=0\\)."
    ]
   ],
   "a": 2
  },
  {
   "q": "If \\(f'(x)=(x-1)^2(x+2)\\), then f has",
   "o": [
    [
     "local extrema at \\(x=1\\) and \\(x=-2\\)",
     "Both are critical values, but \\((x-1)^2\\) does not change sign at 1, so nothing happens there."
    ],
    [
     "a local minimum at \\(x=-2\\) only",
     "Correct. The sign of f' follows \\(x+2\\): negative before −2 and positive after it (zero at 1 without a change)."
    ],
    [
     "a local maximum at \\(x=-2\\) only",
     "\\(f'(-3)=-16\\) is negative and \\(f'(0)=2\\) is positive: down then up, which is a minimum."
    ],
    [
     "a local minimum at \\(x=1\\) only",
     "\\(f'(0)=2\\) and \\(f'(2)=4\\) are both positive, so f keeps rising through 1."
    ]
   ],
   "a": 1
  },
  {
   "q": "The absolute minimum value of \\(f(x)=x^3-3x\\) on \\([-3,2]\\) is",
   "o": [
    [
     "−2",
     "\\(f(1)=-2\\) is only the local minimum. The endpoint −3 gives a smaller value."
    ],
    [
     "2",
     "2 is the absolute maximum value, reached at \\(x=-1\\) and at \\(x=2\\)."
    ],
    [
     "−3",
     "−3 is the x of the endpoint, not the value of f there."
    ],
    [
     "−18",
     "Correct. \\(f(-3)=-27+9=-18\\) at the endpoint is less than all the others: \\(f(1)=-2\\), \\(f(-1)=2\\) and \\(f(2)=2\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "A stone's height is \\(h(t)=-5t^2+20t+25\\) meters. Its maximum height is",
   "o": [
    [
     "45 m",
     "Correct. \\(h'(t)=-10t+20=0\\) at \\(t=2\\) seconds, and the height then is \\(h(2)=-20+40+25=45\\)."
    ],
    [
     "2 m",
     "2 is the time in seconds; the height is h at that time."
    ],
    [
     "25 m",
     "25 is the initial height \\(h(0)\\); the stone rises after that because \\(h'(0)=20\\)."
    ],
    [
     "20 m",
     "20 is the initial velocity \\(h'(0)\\) in m/s, not a height."
    ]
   ],
   "a": 0
  },
  {
   "q": "\\(f'(1)=f'(3)=0\\) and \\(f''(x)=6x-12\\). Then f has",
   "o": [
    [
     "a minimum at 1 and a maximum at 3",
     "The conclusions are reversed: a negative second derivative means a maximum."
    ],
    [
     "inflection points at 1 and 3",
     "Inflection points come from \\(f''(x)=0\\), which happens only at \\(x=2\\)."
    ],
    [
     "a maximum at both 1 and 3",
     "\\(f''(3)=6\\) is positive, so the graph is concave up there and 3 is a minimum."
    ],
    [
     "a maximum at 1 and a minimum at 3",
     "Correct. \\(f''(1)=-6\\) is negative and \\(f''(3)=6\\) is positive."
    ]
   ],
   "a": 3
  }
 ],
 "6": [
  {
   "q": "The derivative of \\(y=x^{2x}\\), \\(x\\gt 0\\), is",
   "o": [
    [
     "\\(2x\\cdot x^{2x-1}\\)",
     "The power rule needs a constant exponent, but here the exponent is \\(2x\\)."
    ],
    [
     "\\(2x^{2x}(\\ln x+1)\\)",
     "Correct. \\(\\ln y=2x\\ln x\\), so \\(\\frac{y'}{y}=2\\ln x+2\\), then multiply by \\(y\\)."
    ],
    [
     "\\(2\\ln x+2\\)",
     "This is \\(\\frac{y'}{y}\\). The last step, multiplying by \\(y=x^{2x}\\), was forgotten."
    ],
    [
     "\\(2x^{2x}\\ln x\\)",
     "This treats the base as a constant. The base \\(x\\) also changes, which adds the term with 1."
    ]
   ],
   "a": 1
  },
  {
   "q": "For \\(y=\\frac{(x+1)^3(x+2)^2}{x+3}\\), use logarithmic differentiation to find \\(y'(0)\\).",
   "o": [
    [
     "\\(\\frac{11}{3}\\)",
     "This is \\(\\frac{y'}{y}=3+1-\\frac13\\) at 0. It must still be multiplied by \\(y(0)=\\frac43\\)."
    ],
    [
     "\\(\\frac{52}{9}\\)",
     "The denominator was added: \\(3+1+\\frac13=\\frac{13}{3}\\). A factor in the bottom has a minus sign."
    ],
    [
     "\\(\\frac43\\)",
     "This is the value of the function \\(y(0)=\\frac{1\\cdot 4}{3}\\), not of its derivative."
    ],
    [
     "\\(\\frac{44}{9}\\)",
     "Correct. At 0 the function is \\(\\frac43\\) and \\(\\frac{y'}{y}=3+\\frac22-\\frac13=\\frac{11}{3}\\). Multiply the two numbers."
    ]
   ],
   "a": 3
  },
  {
   "q": "The derivative of \\(y=\\ln(\\ln(5x))\\) is",
   "o": [
    [
     "\\(\\frac{1}{x\\ln(5x)}\\)",
     "Correct. Use \\(\\frac{g'}{g}\\) where the inside is \\(g=\\ln(5x)\\) and its derivative is \\(\\frac{5}{5x}=\\frac1x\\)."
    ],
    [
     "\\(\\frac{5}{x\\ln(5x)}\\)",
     "The 5 cancels: the derivative of \\(\\ln(5x)\\) is \\(\\frac{5}{5x}=\\frac1x\\), not \\(\\frac5x\\)."
    ],
    [
     "\\(\\frac{1}{\\ln(5x)}\\)",
     "The derivative of the inside logarithm, \\(\\frac1x\\), was left out of the top."
    ],
    [
     "\\(\\frac{1}{5x}\\)",
     "One logarithm was ignored. This is one over the innermost bracket only."
    ]
   ],
   "a": 0
  },
  {
   "q": "A population starts at 2000 and is 3000 after 10 years, growing at a rate proportional to its size. When does it reach 6000?",
   "o": [
    [
     "after 40 years",
     "This assumes a constant gain of 1000 every 10 years. Exponential growth gains more and more."
    ],
    [
     "after about 17.1 years",
     "This is the doubling time \\(\\frac{\\ln 2}{k}\\). The target 6000 is three times the start, not twice."
    ],
    [
     "after about 27.1 years",
     "Correct. The first 10 years give \\(k=\\frac{\\ln 1.5}{10}\\approx 0.0405\\). Three times the start then needs \\(t=\\frac{\\ln 3}{k}\\approx 27.1\\)."
    ],
    [
     "after 20 years",
     "After 20 years the factor is \\(1.5^2=2.25\\), so the population is 4500, not 6000."
    ]
   ],
   "a": 2
  },
  {
   "q": "Solve \\(e^{2x}-3e^x+2=0\\).",
   "o": [
    [
     "\\(x=1\\) or \\(x=2\\)",
     "These are the values of \\(e^x\\), not of \\(x\\). Take \\(\\ln\\) of each one."
    ],
    [
     "\\(x=0\\) or \\(x=\\ln 2\\)",
     "Correct. Put \\(u=e^x\\) and factor: \\((u-1)(u-2)=0\\). So \\(e^x=1\\) or \\(e^x=2\\), then take ln of both."
    ],
    [
     "\\(x=\\ln 2\\) only",
     "The factor \\(e^x-1=0\\) also has a solution, because \\(e^0=1\\)."
    ],
    [
     "no solution, because \\(e^x\\) is never zero",
     "\\(e^x\\) is never zero, but the factors here are \\(e^x-1\\) and \\(e^x-2\\), which can be zero."
    ]
   ],
   "a": 1
  },
  {
   "q": "The derivative of \\(y=\\ln\\sqrt{\\frac{1+x^2}{1-x}}\\) is",
   "o": [
    [
     "\\(\\frac{2x}{1+x^2}+\\frac{1}{1-x}\\)",
     "The square root gives a factor \\(\\frac12\\) in front, and it is missing here."
    ],
    [
     "\\(\\frac{x}{1+x^2}-\\frac{1}{2(1-x)}\\)",
     "Two minus signs meet: one from the quotient and one from \\((1-x)'=-1\\). The result is plus."
    ],
    [
     "\\(\\sqrt{\\frac{1-x}{1+x^2}}\\)",
     "This is one over the inside. The rule is \\(\\frac{g'}{g}\\), so the top cannot stay 1."
    ],
    [
     "\\(\\frac{x}{1+x^2}+\\frac{1}{2(1-x)}\\)",
     "Correct. \\(y=\\frac12[\\ln(1+x^2)-\\ln(1-x)]\\), and the two minus signs of the last term make a plus."
    ]
   ],
   "a": 3
  },
  {
   "q": "The derivative of \\(y=\\log_2(x^2+1)\\) is",
   "o": [
    [
     "\\(\\frac{2x}{(x^2+1)\\ln 2}\\)",
     "Correct. The rule is \\(\\frac{g'(x)}{g(x)\\ln b}\\), with \\(x^2+1\\) inside the logarithm and base 2."
    ],
    [
     "\\(\\frac{2x}{x^2+1}\\)",
     "This is the derivative for base \\(e\\). For base 2 the bottom also has \\(\\ln 2\\)."
    ],
    [
     "\\(\\frac{2x\\ln 2}{x^2+1}\\)",
     "\\(\\ln 2\\) is in the wrong place. It multiplies in \\(2^x\\) but divides in \\(\\log_2x\\)."
    ],
    [
     "\\(\\frac{1}{(x^2+1)\\ln 2}\\)",
     "The derivative of the inside, \\(2x\\), is missing from the top."
    ]
   ],
   "a": 0
  },
  {
   "q": "\\(\\lim_{x\\to 0}\\frac{e^{2x}-1-2x}{x^2}\\) by L'Hospital's rule ‡ equals",
   "o": [
    [
     "\\(0\\)",
     "The top is 0 at \\(x=0\\), but so is the bottom. The form \\(\\frac00\\) has no value until the rule is applied."
    ],
    [
     "\\(1\\)",
     "After one step, \\(\\frac{2e^{2x}-2}{2x}\\), the form is still \\(\\frac00\\); this value forgets the 2 of the chain rule in the second step."
    ],
    [
     "\\(2\\)",
     "Correct. Two steps: \\(\\frac{2e^{2x}-2}{2x}\\), then \\(\\frac{4e^{2x}}{2}\\), which is 2 at \\(x=0\\)."
    ],
    [
     "\\(4\\)",
     "The second derivative of the top is 4 at 0, but the second derivative of the bottom is 2 and must divide it."
    ]
   ],
   "a": 2
  },
  {
   "q": "The function \\(f(x)=x^2\\ln x\\), \\(x\\gt 0\\), has its relative minimum at",
   "o": [
    [
     "\\(x=1\\)",
     "At \\(x=1\\) the function is zero, but \\(f'(1)=1\\cdot(2\\cdot 0+1)=1\\), which is not zero."
    ],
    [
     "\\(x=e^{-1/2}\\)",
     "Correct. \\(f'=x(2\\ln x+1)=0\\) gives \\(\\ln x=-\\frac12\\), and \\(f''=2\\ln x+3=2\\) there, positive."
    ],
    [
     "\\(x=e^{1/2}\\)",
     "A sign mistake: when the 1 moves to the other side it becomes negative, so \\(\\ln x=-\\frac12\\)."
    ],
    [
     "\\(x=0\\)",
     "\\(\\ln x\\) is not defined at 0, so \\(x=0\\) is not in the domain of this function."
    ]
   ],
   "a": 1
  },
  {
   "q": "Written as a single logarithm, \\(2\\ln x+\\frac12\\ln y-3\\ln z\\) is",
   "o": [
    [
     "\\(\\ln\\left(x^2+\\sqrt y-z^3\\right)\\)",
     "Sums of logarithms become products, not sums, inside one logarithm."
    ],
    [
     "\\(\\ln\\frac{xy}{3z}\\)",
     "The numbers in front must become powers (LIV); they are not factors to cancel or multiply."
    ],
    [
     "\\(\\ln\\frac{x^2}{\\sqrt y\\,z^3}\\)",
     "\\(\\frac12\\ln y\\) has a plus sign, so \\(\\sqrt y\\) belongs in the top, not in the bottom."
    ],
    [
     "\\(\\ln\\frac{x^2\\sqrt y}{z^3}\\)",
     "Correct. Powers first by LIV, then plus terms go to the top and the minus term to the bottom."
    ]
   ],
   "a": 3
  },
  {
   "q": "For the curve \\(e^y+xy=e\\), the slope of the tangent at \\((0,1)\\) is",
   "o": [
    [
     "\\(-\\frac1e\\)",
     "Correct. Implicit differentiation gives \\(e^yy'+y+xy'=0\\), and at the point this becomes \\(ey'+1=0\\)."
    ],
    [
     "\\(\\frac1e\\)",
     "A sign mistake: from \\(ey'+1=0\\) the 1 moves to the other side as \\(-1\\)."
    ],
    [
     "\\(-1\\)",
     "The factor \\(e^y=e\\) of \\(y'\\) was lost. The derivative of \\(e^y\\) is \\(e^yy'\\), not \\(y'\\)."
    ],
    [
     "\\(0\\)",
     "This drops the term \\(y\\) that comes from the product rule on \\(xy\\)."
    ]
   ],
   "a": 0
  },
  {
   "q": "A radioactive sample satisfies \\(P'(t)=-0.02\\,P(t)\\), \\(t\\) in days, \\(P\\) in grams. How much is present when it disintegrates at 0.5 grams per day?",
   "o": [
    [
     "0.01 grams",
     "This multiplies 0.02 by 0.5. The equation \\(-0.5=-0.02P\\) needs a division."
    ],
    [
     "34.7 grams",
     "This is \\(\\frac{\\ln 2}{0.02}\\), the half-life in days. The question asks for an amount at a given rate."
    ],
    [
     "25 grams",
     "Correct. The rate of change is \\(P'=-0.5\\), negative because it decays. Dividing by \\(-0.02\\) gives 25."
    ],
    [
     "\\(e^{-0.01}\\) grams",
     "This puts 0.5 as a time. Here 0.5 is the rate \\(P'\\), so use the differential equation itself."
    ]
   ],
   "a": 2
  }
 ],
 "7": [
  {
   "q": "The value of \\(\\int\\sin^2(5x)\\,dx\\) is",
   "o": [
    [
     "\\(\\frac{\\sin^3(5x)}{15}+c\\)",
     "Its derivative is \\(\\sin^2(5x)\\cos(5x)\\): the extra \\(\\cos(5x)\\) shows that the power rule needs \\(f'\\) beside it."
    ],
    [
     "\\(\\frac x2+\\frac{\\sin10x}{20}+c\\)",
     "This is the integral of \\(\\cos^2(5x)\\); for \\(\\sin^2\\) the identity has a minus sign."
    ],
    [
     "\\(\\frac x2-\\frac{\\sin10x}{20}+c\\)",
     "Correct. The identity gives \\(\\sin^2(5x)=\\frac12(1-\\cos10x)\\), and after that \\(\\int\\cos10x\\,dx=\\frac{\\sin10x}{10}\\)."
    ],
    [
     "\\(\\frac x2-\\frac{\\sin10x}{2}+c\\)",
     "The 10 beside x was not divided out; the derivative would contain \\(5\\cos10x\\) instead of \\(\\frac12\\cos10x\\)."
    ]
   ],
   "a": 2
  },
  {
   "q": "The value of \\(\\int\\tan^2(3x)\\,dx\\) is",
   "o": [
    [
     "\\(\\frac13\\tan3x-x+c\\)",
     "Correct. \\(\\tan^2(3x)=\\sec^2(3x)-1\\), and the 3 inside gives the \\(\\frac13\\)."
    ],
    [
     "\\(\\frac{\\tan^3(3x)}{9}+c\\)",
     "Its derivative is \\(\\tan^2(3x)\\sec^2(3x)\\), so it needs a \\(\\sec^2\\) that is not there."
    ],
    [
     "\\(\\tan3x-x+c\\)",
     "Its derivative is \\(3\\sec^2(3x)-1\\): the 3 inside was not divided out."
    ],
    [
     "\\(\\frac13\\tan3x+x+c\\)",
     "The sign of the identity is wrong: \\(\\tan^2=\\sec^2-1\\), so the last term is \\(-x\\)."
    ]
   ],
   "a": 0
  },
  {
   "q": "The value of \\(\\int\\frac{3+4x}{x^2+1}\\,dx\\) is",
   "o": [
    [
     "\\(3\\tan^{-1}x+4\\ln(x^2+1)+c\\)",
     "The second part is twice too big: \\(4x=2\\cdot2x\\), so only 2 stays outside the logarithm."
    ],
    [
     "\\((3+4x)\\tan^{-1}x+c\\)",
     "\\(3+4x\\) contains x, so it cannot be taken out of the integral like a number."
    ],
    [
     "\\(\\frac{3x+2x^2}{\\frac13x^3+x}+c\\)",
     "The top and the bottom were integrated separately, which is never allowed for a fraction."
    ],
    [
     "\\(3\\tan^{-1}x+2\\ln(x^2+1)+c\\)",
     "Correct. Split it into two fractions: \\(\\frac{3}{x^2+1}\\) gives \\(3\\tan^{-1}x\\) and \\(\\frac{4x}{x^2+1}=2\\cdot\\frac{2x}{x^2+1}\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "The value of \\(\\int\\frac{x^3}{\\sqrt{x^4+9}}\\,dx\\) is",
   "o": [
    [
     "\\(2\\sqrt{x^4+9}+c\\)",
     "Its derivative is \\(\\frac{4x^3}{\\sqrt{x^4+9}}\\), 4 times too big: the \\(\\frac14\\) outside was forgotten."
    ],
    [
     "\\(\\frac12\\sqrt{x^4+9}+c\\)",
     "Correct. Put the missing 4 inside and divide by it outside: \\(\\frac14\\int4x^3(x^4+9)^{-1/2}dx=\\frac14\\cdot\\frac{(x^4+9)^{1/2}}{1/2}\\)."
    ],
    [
     "\\(\\frac14\\ln(x^4+9)+c\\)",
     "This ignores the root: it is the integral of \\(\\frac{x^3}{x^4+9}\\)."
    ],
    [
     "\\(\\frac16(x^4+9)^{3/2}+c\\)",
     "The root is in the bottom, so its power is \\(-\\frac12\\). This is the integral of \\(x^3\\sqrt{x^4+9}\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "The value of \\(\\int_1^e\\frac{x^2+1}{x}\\,dx\\) is",
   "o": [
    [
     "\\(\\frac{e^2+1}{2}\\)",
     "Correct. Divide first to get \\(x+\\frac1x\\), then \\(\\left[\\frac{x^2}{2}+\\ln x\\right]_1^e=\\frac{e^2}{2}+1-\\frac12\\)."
    ],
    [
     "\\(\\frac{e^2}{2}+1\\)",
     "The lower limit was taken as 0, but \\(F(1)=\\frac12+\\ln1=\\frac12\\) must be subtracted."
    ],
    [
     "\\(\\frac{e^2-1}{2}\\)",
     "This forgets the logarithm: \\(\\ln e-\\ln1=1\\) has to be added."
    ],
    [
     "\\(e+\\frac1e-2\\)",
     "This is \\(f(e)-f(1)\\) with the integrand itself; the theorem needs its antiderivative F."
    ]
   ],
   "a": 0
  },
  {
   "q": "The <b>total</b> area between \\(y=x^2-1\\) and the x-axis for \\(0\\le x\\le2\\) is",
   "o": [
    [
     "\\(\\frac23\\)",
     "This is the signed area \\(\\int_0^2(x^2-1)\\,dx=\\frac83-2\\); the part below the axis was subtracted."
    ],
    [
     "\\(\\frac43\\)",
     "This is only the part above the axis, from 1 to 2; the part from 0 to 1 is missing."
    ],
    [
     "2",
     "Correct. The curve crosses at \\(x=1\\): \\(\\frac23\\) below the axis plus \\(\\frac43\\) above it."
    ],
    [
     "4",
     "This is \\(y(2)-y(0)=3-(-1)\\), the change in height of the curve, not an area."
    ]
   ],
   "a": 2
  },
  {
   "q": "The average value of \\(f(x)=3x^2\\) on \\([1,3]\\) is (average value \\(=\\frac{1}{b-a}\\int_a^bf(x)\\,dx\\) ‡)",
   "o": [
    [
     "26",
     "This is the integral \\([x^3]_1^3=27-1\\); it still has to be divided by the length \\(3-1=2\\)."
    ],
    [
     "13",
     "Correct. The integral divided by the length of the interval: \\(\\frac12\\left[x^3\\right]_1^3=\\frac12(27-1)=13\\)."
    ],
    [
     "15",
     "This is the mean of the two end values, \\(\\frac{3+27}{2}\\), which is not the average over the whole interval."
    ],
    [
     "12",
     "This is the value in the middle, \\(f(2)=3\\cdot4\\), not the average of all the values."
    ]
   ],
   "a": 1
  },
  {
   "q": "If \\(f'(x)=6x^2-4\\) and \\(f(1)=3\\), then \\(f(x)\\) is",
   "o": [
    [
     "\\(2x^3-4x+3\\)",
     "Here \\(f(1)=2-4+3=1\\), not 3: the value 3 is \\(f(1)\\), it is not the constant c."
    ],
    [
     "\\(2x^3-4x\\)",
     "The constant was left out: here \\(f(1)=-2\\), so the condition \\(f(1)=3\\) is not satisfied."
    ],
    [
     "\\(2x^3-4x+1\\)",
     "This comes from the sign mistake \\(c=3-2\\). The equation is \\(-2+c=3\\), so \\(c=5\\)."
    ],
    [
     "\\(2x^3-4x+5\\)",
     "Correct. Integrate, then use the condition to find c: \\(f(x)=2x^3-4x+c\\) and \\(f(1)=-2+c=3\\), so \\(c=5\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "The value of \\(\\int2^{3x}\\,dx\\) is",
   "o": [
    [
     "\\(\\frac{2^{3x}}{3\\ln2}+c\\)",
     "Correct. Divide by the ln of the base and by the 3 beside x."
    ],
    [
     "\\(\\frac{2^{3x}}{\\ln2}+c\\)",
     "Its derivative is \\(3\\cdot2^{3x}\\): the 3 beside x was not divided out."
    ],
    [
     "\\(\\frac{2^{3x+1}}{3x+1}+c\\)",
     "The power rule is for \\(x^n\\), with x in the base. Here x is in the power."
    ],
    [
     "\\(3\\cdot2^{3x}\\ln2+c\\)",
     "This is the derivative of \\(2^{3x}\\): it multiplies where the integral divides."
    ]
   ],
   "a": 0
  },
  {
   "q": "The value of \\(\\int_0^2\\frac{1}{\\sqrt{16-x^2}}\\,dx\\) is",
   "o": [
    [
     "\\(\\frac{\\pi}{24}\\)",
     "This puts \\(\\frac1a=\\frac14\\) in front, but the \\(\\sin^{-1}\\) formula has no factor in front."
    ],
    [
     "\\(\\frac{\\pi}{6}\\)",
     "Correct. Formula 14 with \\(a=4\\), then the two limits: \\(\\left[\\sin^{-1}\\frac x4\\right]_0^2=\\sin^{-1}\\frac12-0=\\frac{\\pi}{6}\\)."
    ],
    [
     "\\(\\frac{\\pi}{2}\\)",
     "This takes a from the upper limit, \\(a=2\\), and gets \\(\\sin^{-1}1\\). But \\(a=\\sqrt{16}=4\\)."
    ],
    [
     "\\(\\frac{\\pi}{3}\\)",
     "This is \\(\\cos^{-1}\\frac12\\). The positive form \\(\\frac{1}{\\sqrt{a^2-x^2}}\\) goes with \\(\\sin^{-1}\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which one is <b>not</b> an antiderivative of \\(f(x)=2\\sin x\\cos x\\)?",
   "o": [
    [
     "\\(\\sin^2x\\)",
     "It is one: the derivative of \\(\\sin^2x\\) is \\(2\\sin x\\cos x\\), by the chain rule."
    ],
    [
     "\\(-\\cos^2x\\)",
     "It is one: its derivative is \\(-2\\cos x(-\\sin x)=2\\sin x\\cos x\\). It differs from \\(\\sin^2x\\) by the constant 1."
    ],
    [
     "\\(\\sin^2x\\cos^2x\\)",
     "Correct. Its derivative is \\(\\sin2x\\cos2x\\), a different function; integrals of factors cannot be multiplied."
    ],
    [
     "\\(-\\frac12\\cos2x\\)",
     "It is one: its derivative is \\(\\sin2x\\), and \\(\\sin2x=2\\sin x\\cos x\\)."
    ]
   ],
   "a": 2
  },
  {
   "q": "The value of \\(\\int_0^3\\sqrt{1+x}\\,dx\\) is",
   "o": [
    [
     "\\(\\frac{16}{3}\\)",
     "This is only \\(F(3)=\\frac23\\cdot8\\). The lower limit gives \\(F(0)=\\frac23\\), not 0."
    ],
    [
     "7",
     "This is \\(4^{3/2}-1=8-1\\): the division by \\(\\frac32\\) was forgotten."
    ],
    [
     "1",
     "This is \\(\\sqrt4-\\sqrt1\\), the function at the limits; it was not integrated first."
    ],
    [
     "\\(\\frac{14}{3}\\)",
     "Correct. The derivative of the inside is 1, so \\(\\left[\\frac23(1+x)^{3/2}\\right]_0^3=\\frac23(8-1)=\\frac{14}{3}\\)."
    ]
   ],
   "a": 3
  }
 ],
 "8": [
  {
   "q": "The area enclosed by \\(y=6x-x^2\\) and \\(y=2x\\) is",
   "o": [
    [
     "36",
     "This is the area under the parabola down to the x-axis, from 0 to 6. The line and its meeting point were ignored."
    ],
    [
     "\\(\\frac{80}3\\)",
     "The limits 0 and 4 are right, but this is \\(\\int_0^4(6x-x^2)\\,dx\\); the line \\(2x\\) was not subtracted."
    ],
    [
     "\\(\\frac{32}3\\)",
     "Correct. They meet at 0 and 4, the parabola is on top: \\(\\int_0^4(4x-x^2)\\,dx=32-\\frac{64}3=\\frac{32}3\\)."
    ],
    [
     "16",
     "This is \\(\\int_0^42x\\,dx\\), the triangle under the line, which is the part that has to be removed."
    ]
   ],
   "a": 2
  },
  {
   "q": "The area enclosed by \\(x=y^2\\) and \\(x=2y\\) is",
   "o": [
    [
     "\\(\\frac43\\)",
     "Correct. They meet at \\(y=0\\) and \\(y=2\\), \\(2y\\) is on the right: \\(\\int_0^2(2y-y^2)\\,dy=4-\\frac83=\\frac43\\)."
    ],
    [
     "\\(-\\frac43\\)",
     "This is left minus right. At \\(y=1\\) the line has \\(x=2\\) and the parabola \\(x=1\\), so the line is on the right."
    ],
    [
     "4",
     "This is \\(\\int_0^22y\\,dy\\) only; the left curve \\(y^2\\) was not subtracted."
    ],
    [
     "\\(\\frac83\\)",
     "This is \\(\\int_0^2y^2\\,dy\\), the area between the parabola and the y-axis, which must be removed."
    ]
   ],
   "a": 0
  },
  {
   "q": "A particle moves with \\(v(t)=t^2-4t+3\\) m/sec. The total distance it travels in the first 3 seconds is",
   "o": [
    [
     "0 m",
     "This is the net distance \\(\\int_0^3v\\,dt\\). The particle came back to its start, but it did move."
    ],
    [
     "\\(\\frac83\\) m",
     "Correct. \\(v=0\\) at 1 and 3: \\(\\int_0^1v\\,dt=\\frac43\\), \\(\\int_1^3v\\,dt=-\\frac43\\), and the absolute values add to \\(\\frac83\\)."
    ],
    [
     "\\(\\frac43\\) m",
     "This is only the first second. From 1 to 3 the particle goes back another \\(\\frac43\\) m."
    ],
    [
     "3 m",
     "3 is the starting velocity \\(v(0)\\), in m/sec, not a distance."
    ]
   ],
   "a": 1
  },
  {
   "q": "A ball is thrown up at 20 m/sec from a roof 25 m high, with \\(a(t)=-10\\) m/sec². Its greatest height above the ground is",
   "o": [
    [
     "20 m",
     "This is the rise above the roof, \\(40-20\\). The starting height 25 m was not added."
    ],
    [
     "65 m",
     "This is \\(25+20(2)\\): the term \\(-5t^2\\) from gravity was left out."
    ],
    [
     "2 m",
     "2 is the <b>time</b> in seconds when the velocity is zero, not the height."
    ],
    [
     "45 m",
     "Correct. The highest point is where \\(v=20-10t=0\\), at \\(t=2\\), and \\(s=25+20t-5t^2\\) gives \\(s(2)=25+40-20=45\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "The region under \\(y=\\frac1x\\) for \\(1\\le x\\le3\\) is revolved about the x-axis. The volume is",
   "o": [
    [
     "\\(\\pi\\ln3\\)",
     "This is \\(\\pi\\int_1^3\\frac1x\\,dx\\): the radius \\(\\frac1x\\) was not squared."
    ],
    [
     "\\(\\frac{2\\pi}3\\)",
     "Correct. Disks of radius \\(\\frac1x\\), squared before integrating: \\(\\pi\\int_1^3\\frac1{x^2}\\,dx=\\pi\\left[-\\frac1x\\right]_1^3=\\pi\\left(1-\\frac13\\right)=\\frac{2\\pi}3\\)."
    ],
    [
     "\\(\\frac{4\\pi}3\\)",
     "This is \\(\\pi\\left(1+\\frac13\\right)\\), a sign mistake at the limits: \\(-\\frac13-(-1)=1-\\frac13\\)."
    ],
    [
     "\\(\\frac23\\)",
     "The integral is right but \\(\\pi\\) is missing: each cross-section is a circular disk."
    ]
   ],
   "a": 1
  },
  {
   "q": "The region between the y-axis and the curve \\(y=x^3\\) for \\(0\\le y\\le8\\) is revolved about the y-axis. The volume is",
   "o": [
    [
     "\\(12\\pi\\)",
     "This is \\(\\pi\\int_0^8y^{1/3}\\,dy=\\pi\\cdot\\frac34\\cdot16\\): the radius was not squared, but a disk has area \\(\\pi r^2\\)."
    ],
    [
     "\\(\\frac{64}5\\pi\\)",
     "This is the region <b>under</b> the curve (between it and the x-axis), by shells. Ours is on the side of the y-axis."
    ],
    [
     "\\(\\frac{96}5\\pi\\)",
     "Correct. The disks are horizontal, with radius \\(x=y^{1/3}\\): \\(\\pi\\int_0^8y^{2/3}\\,dy=\\pi\\cdot\\frac35\\cdot32=\\frac{96}5\\pi\\)."
    ],
    [
     "\\(\\frac{128}7\\pi\\)",
     "This is \\(\\pi\\int_0^2x^6\\,dx\\), the region under the curve rotated about the <b>x-axis</b>."
    ]
   ],
   "a": 2
  },
  {
   "q": "The region bounded by \\(y=x^2\\) and \\(y=4\\) is revolved about the line \\(y=-1\\). The volume is",
   "o": [
    [
     "\\(\\pi\\int_{-2}^2\\big(25-(x^2+1)^2\\big)dx\\)",
     "Correct. From \\(y=-1\\): outer radius \\(4+1=5\\), inner radius \\(x^2+1\\), and the curves meet at \\(x=\\pm2\\)."
    ],
    [
     "\\(\\pi\\int_{-2}^2(16-x^4)\\,dx\\)",
     "These radii, 4 and \\(x^2\\), are measured from the x-axis. The line of rotation is one unit lower."
    ],
    [
     "\\(\\pi\\int_{-2}^2\\big(9-(x^2-1)^2\\big)dx\\)",
     "Here 1 was subtracted, as if the distances were measured from \\(y=1\\). The distance from \\(y=-1\\) is \\(y-(-1)=y+1\\)."
    ],
    [
     "\\(\\pi\\int_{-2}^2(4-x^2)^2\\,dx\\)",
     "This is rotation about \\(y=4\\), a line the region touches, so there would be no hole."
    ]
   ],
   "a": 0
  },
  {
   "q": "The region under \\(y=2x-x^2\\) (above the x-axis) is revolved about the y-axis. The volume is",
   "o": [
    [
     "\\(\\frac{16}{15}\\pi\\)",
     "This is \\(\\pi\\int_0^2(2x-x^2)^2\\,dx\\), the disks for rotation about the <b>x-axis</b>."
    ],
    [
     "\\(\\frac43\\pi\\)",
     "The factor 2 is missing: the circumference of a shell is \\(2\\pi x\\), not \\(\\pi x\\)."
    ],
    [
     "\\(\\frac43\\)",
     "This is the <b>area</b> of the region, \\(\\int_0^2(2x-x^2)\\,dx\\), not the volume after rotation."
    ],
    [
     "\\(\\frac83\\pi\\)",
     "Correct. Use shells with radius x and height \\(2x-x^2\\): \\(2\\pi\\int_0^2x(2x-x^2)\\,dx=2\\pi\\left(\\frac{16}3-4\\right)=\\frac83\\pi\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "The length of the curve \\(y=\\frac23x^{3/2}\\) from \\(x=0\\) to \\(x=3\\) is",
   "o": [
    [
     "\\(\\frac{16}3\\)",
     "This is the value at \\(x=3\\) only. At the lower limit \\(\\frac23(1+0)^{3/2}=\\frac23\\) is not zero."
    ],
    [
     "\\(\\frac{14}3\\)",
     "Correct. The derivative is \\(y'=\\sqrt x\\) and its square is x, so \\(s=\\int_0^3\\sqrt{1+x}\\,dx\\). This is \\(\\left[\\frac23(1+x)^{3/2}\\right]_0^3=\\frac23(8-1)=\\frac{14}3\\)."
    ],
    [
     "\\(\\frac{15}2\\)",
     "This is \\(\\int_0^3(1+x)\\,dx\\): the square root of the arc length formula was forgotten."
    ],
    [
     "\\(2\\sqrt3\\)",
     "This is the height of the curve at \\(x=3\\), \\(\\frac23\\cdot3^{3/2}\\), not the length along it."
    ]
   ],
   "a": 1
  },
  {
   "q": "The base of a solid is the region between \\(y=\\sqrt x\\) and the x-axis for \\(0\\le x\\le4\\). Its cross-sections perpendicular to the x-axis are <b>squares</b>. The volume is",
   "o": [
    [
     "\\(8\\pi\\)",
     "This is the solid of revolution, whose cross-sections are circles. Here they are squares, with no \\(\\pi\\)."
    ],
    [
     "\\(\\frac{16}3\\)",
     "This is the area of the base, \\(\\int_0^4\\sqrt x\\,dx\\). The area of each slice is the side squared."
    ],
    [
     "8",
     "Correct. The side of the square is \\(\\sqrt x\\), so \\(A(x)=x\\) and \\(V=\\int_0^4x\\,dx=8\\). There is no \\(\\pi\\)."
    ],
    [
     "32",
     "This uses a side of \\(2\\sqrt x\\), as if the base also went below the x-axis. It goes only from 0 to \\(\\sqrt x\\)."
    ]
   ],
   "a": 2
  },
  {
   "q": "The line \\(y=2x\\), \\(0\\le x\\le1\\), is revolved about the x-axis. The area of the surface it makes (not the volume) is ‡",
   "o": [
    [
     "\\(2\\sqrt5\\,\\pi\\)",
     "Correct. \\(S=2\\pi\\int_0^12x\\sqrt{1+4}\\,dx=2\\pi\\sqrt5\\). ‡ The rule for the side of a cone, \\(\\pi r\\ell=\\pi(2)(\\sqrt5)\\), agrees."
    ],
    [
     "\\(2\\pi\\)",
     "This is \\(2\\pi\\int_0^12x\\,dx\\): the length factor \\(\\sqrt{1+(y')^2}=\\sqrt5\\) was forgotten."
    ],
    [
     "\\(\\frac43\\pi\\)",
     "This is the <b>volume</b> of the cone, \\(\\pi\\int_0^14x^2\\,dx\\), not the area of its skin."
    ],
    [
     "\\(\\sqrt5\\,\\pi\\)",
     "This uses \\(\\pi y\\) for the circle. The circumference of a circle of radius y is \\(2\\pi y\\)."
    ]
   ],
   "a": 0
  },
  {
   "q": "The area between \\(y=\\cos x\\) and \\(y=\\sin x\\) from \\(x=0\\) to \\(x=\\frac\\pi4\\) is",
   "o": [
    [
     "\\(\\sqrt2\\)",
     "This is the value at \\(\\frac\\pi4\\) only. At 0 the value is \\(\\sin0+\\cos0=1\\), and it must be subtracted."
    ],
    [
     "\\(1-\\sqrt2\\)",
     "This is sine minus cosine, a negative number. At \\(x=0\\) cosine is 1 and sine is 0, so cosine is on top."
    ],
    [
     "\\(\\frac{\\sqrt2}2\\)",
     "This is \\(\\int_0^{\\pi/4}\\cos x\\,dx\\) alone; the area under the sine was not taken away."
    ],
    [
     "\\(\\sqrt2-1\\)",
     "Correct. Cosine is the upper curve up to \\(\\frac\\pi4\\): \\(\\left[\\sin x+\\cos x\\right]_0^{\\pi/4}\\) is \\(\\sqrt2-(0+1)=\\sqrt2-1\\)."
    ]
   ],
   "a": 3
  }
 ],
 "9": [
  {
   "q": "The value of \\(\\int\\frac{e^x}{1+e^{2x}}\\,dx\\) is",
   "o": [
    [
     "\\(\\ln(1+e^{2x})+c\\)",
     "The derivative of the bottom is \\(2e^{2x}\\), not \\(e^x\\), so this is not the \\(f'/f\\) shape."
    ],
    [
     "\\(\\frac12\\ln(1+e^{2x})+c\\)",
     "Its derivative is \\(\\frac{e^{2x}}{1+e^{2x}}\\); the top would have to be \\(e^{2x}\\)."
    ],
    [
     "\\(\\tan^{-1}(e^x)+c\\)",
     "Correct. \\(u=e^x\\), \\(du=e^x\\,dx\\) and \\(e^{2x}=u^2\\), so \\(\\int\\frac{du}{1+u^2}\\). This is the inverse tangent form in u."
    ],
    [
     "\\(e^x\\tan^{-1}(e^x)+c\\)",
     "The \\(e^x\\) on the top is already used inside du; it does not stay outside after substitution."
    ]
   ],
   "a": 2
  },
  {
   "q": "The value of \\(\\int_1^ex^2\\ln x\\,dx\\) is",
   "o": [
    [
     "\\(\\frac{2e^3+1}{9}\\)",
     "Correct. \\(\\left[\\frac{x^3}{3}\\ln x-\\frac{x^3}{9}\\right]_1^e=\\frac{e^3}{3}-\\frac{e^3}{9}+\\frac19\\). The logarithm is 1 at e and 0 at 1."
    ],
    [
     "\\(\\frac{2e^3}{9}\\)",
     "The lower limit was taken as 0; \\(\\ln1=0\\), but \\(-\\frac{x^3}{9}\\) at 1 is \\(-\\frac19\\)."
    ],
    [
     "\\(\\frac{2e^3-1}{9}\\)",
     "Subtracting \\(-\\frac19\\) must give \\(+\\frac19\\); the sign was not changed."
    ],
    [
     "\\(\\frac{e^3-1}{3}\\)",
     "This is \\(\\int_1^ex^2\\,dx\\); the logarithm was dropped from the integral."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which is the correct form of the partial fractions of \\(\\frac{x+5}{x^2(x^2+4)}\\)?",
   "o": [
    [
     "\\(\\frac{A}{x^2}+\\frac{B}{x^2+4}\\)",
     "Two letters are too few for a bottom of degree 4: the \\(\\frac1x\\) fraction and an x-term on the top of the quadratic are missing."
    ],
    [
     "\\(\\frac Ax+\\frac{B}{x^2}+\\frac{C}{x^2+4}\\)",
     "The irreducible quadratic \\(x^2+4\\) needs \\(Cx+D\\) on the top, not only a number."
    ],
    [
     "\\(\\frac Ax+\\frac{B}{x^2}+\\frac{C}{x+2}+\\frac{D}{x-2}\\)",
     "\\((x+2)(x-2)\\) is \\(x^2-4\\); the factor here is \\(x^2+4\\), which has no real roots."
    ],
    [
     "\\(\\frac Ax+\\frac{B}{x^2}+\\frac{Cx+D}{x^2+4}\\)",
     "Correct. The repeated factor \\(x^2\\) gives two fractions, the irreducible quadratic gives \\(Cx+D\\): four letters for degree 4."
    ]
   ],
   "a": 3
  },
  {
   "q": "The value of \\(\\int\\frac{x+4}{x^2+2x+5}\\,dx\\) is",
   "o": [
    [
     "\\(\\frac12\\ln(x^2+2x+5)+c\\)",
     "This covers only \\(\\frac{x+1}{x^2+2x+5}\\); the remaining 3 on the top was left out."
    ],
    [
     "\\(\\frac12\\ln(x^2+2x+5)+\\frac32\\tan^{-1}\\left(\\frac{x+1}{2}\\right)+c\\)",
     "Correct. \\(x+4=\\frac12(2x+2)+3\\), and \\(3\\int\\frac{dx}{(x+1)^2+4}=\\frac32\\tan^{-1}\\frac{x+1}{2}\\). The first part gives the logarithm. ‡"
    ],
    [
     "\\(\\ln(x^2+2x+5)+3\\tan^{-1}\\left(\\frac{x+1}{2}\\right)+c\\)",
     "Both factors \\(\\frac12\\) are missing: one from \\(\\frac12(2x+2)\\) and one from \\(\\frac1w\\) with \\(w=2\\)."
    ],
    [
     "\\(\\frac12\\ln(x^2+2x+5)+2\\tan^{-1}\\left(\\frac{x+1}{2}\\right)+c\\)",
     "The number left on the top is \\(4-1=3\\), not 4, because \\(\\frac12(2x+2)=x+1\\) uses up 1."
    ]
   ],
   "a": 1
  },
  {
   "q": "The value of \\(\\int\\frac{x}{\\sqrt{x+1}}\\,dx\\) is",
   "o": [
    [
     "\\(2x\\sqrt{x+1}+c\\)",
     "Only \\(uv\\) of by parts was written, and the second part \\(-\\int2\\sqrt{x+1}\\,dx\\) was forgotten."
    ],
    [
     "\\(\\frac{x^2}{2}\\cdot2\\sqrt{x+1}+c\\)",
     "This multiplies the integrals of the two factors; integration has no such rule."
    ],
    [
     "\\(\\frac23(x+1)^{3/2}-2(x+1)^{1/2}+c\\)",
     "Correct. \\(u=x+1\\), \\(x=u-1\\): \\(\\int(u^{1/2}-u^{-1/2})\\,du\\). Then use the power rule on each term. ‡"
    ],
    [
     "\\(\\frac23(x+1)^{3/2}+2(x+1)^{1/2}+c\\)",
     "Here x was written as \\(u+1\\); from \\(u=x+1\\) we get \\(x=u-1\\), so the second term is negative."
    ]
   ],
   "a": 2
  },
  {
   "q": "The value of \\(\\int\\frac{1}{\\sqrt{8+2x-x^2}}\\,dx\\) is",
   "o": [
    [
     "\\(\\frac13\\sin^{-1}\\left(\\frac{x-1}{3}\\right)+c\\)",
     "The factor \\(\\frac1a\\) belongs to the inverse tangent form; the \\(\\sin^{-1}\\) form has nothing in front."
    ],
    [
     "\\(\\sin^{-1}\\left(\\frac{x+1}{3}\\right)+c\\)",
     "\\(9-(x+1)^2=8-2x-x^2\\), so the sign of the x term does not match the question."
    ],
    [
     "\\(\\tan^{-1}\\left(\\frac{x-1}{3}\\right)+c\\)",
     "The inverse tangent needs a sum of squares with no root; here there is a root and a difference."
    ],
    [
     "\\(\\sin^{-1}\\left(\\frac{x-1}{3}\\right)+c\\)",
     "Correct. \\(8+2x-x^2=9-(x-1)^2\\), so \\(a=3\\) and the inside is \\(x-1\\). This is formula 14 of Lecture 7. ‡"
    ]
   ],
   "a": 3
  },
  {
   "q": "The value of \\(\\int x^2\\sin x\\,dx\\) is",
   "o": [
    [
     "\\(-x^2\\cos x-2x\\sin x+2\\cos x+c\\)",
     "The second sign is wrong: in the table the row \\(2x\\) has a minus and the integral \\(-\\sin x\\), which gives plus."
    ],
    [
     "\\(-x^2\\cos x+2x\\sin x+2\\cos x+c\\)",
     "Correct. Tabular: \\(+x^2(-\\cos x)\\), \\(-2x(-\\sin x)\\), \\(+2(\\cos x)\\). The signs go plus, minus, plus."
    ],
    [
     "\\(x^2\\cos x-2x\\sin x-2\\cos x+c\\)",
     "Every sign is reversed, because the integral of sin was taken as \\(+\\cos x\\) at the start."
    ],
    [
     "\\(-x^2\\cos x+2x\\sin x+c\\)",
     "By parts was stopped one step early; the last row, \\(2\\cdot\\cos x\\), is missing."
    ]
   ],
   "a": 1
  },
  {
   "q": "The value of \\(\\int\\frac{x^2+1}{x^2-1}\\,dx\\) is",
   "o": [
    [
     "\\(x+\\ln|x-1|-\\ln|x+1|+c\\)",
     "Correct. The degrees are equal, so divide: \\(1+\\frac{2}{x^2-1}\\), then partial fractions."
    ],
    [
     "\\(\\ln|x-1|-\\ln|x+1|+c\\)",
     "Partial fractions were used on an improper fraction without dividing, so the 1 and its integral x are lost."
    ],
    [
     "\\(x+\\ln|x^2-1|+c\\)",
     "The two logarithms have opposite signs, so they form a quotient and not the product \\(x^2-1\\)."
    ],
    [
     "\\(x-2\\tan^{-1}x+c\\)",
     "This is the integral of \\(\\frac{x^2-1}{x^2+1}\\); here the bottom has a minus and it factors."
    ]
   ],
   "a": 0
  },
  {
   "q": "The value of \\(\\int\\sin^3x\\cos^2x\\,dx\\) is",
   "o": [
    [
     "\\(\\frac{\\cos^3x}{3}-\\frac{\\cos^5x}{5}+c\\)",
     "The minus of \\(du=-\\sin x\\,dx\\) was lost, so both signs are reversed."
    ],
    [
     "\\(\\frac{\\sin^4x}{4}\\cdot\\frac{\\cos^3x}{3}+c\\)",
     "Each power was integrated alone, as if a product could be integrated factor by factor."
    ],
    [
     "\\(-\\frac{\\cos^3x}{3}+c\\)",
     "This is the integral of \\(\\sin x\\cos^2x\\); the factor \\(\\sin^2x=1-\\cos^2x\\) was ignored."
    ],
    [
     "\\(\\frac{\\cos^5x}{5}-\\frac{\\cos^3x}{3}+c\\)",
     "Correct. \\(u=\\cos x\\): \\(-\\int(1-u^2)u^2\\,du=\\int(u^4-u^2)\\,du\\). One sine is kept for du. ‡"
    ]
   ],
   "a": 3
  },
  {
   "q": "The value of \\(\\int e^{\\sqrt x}\\,dx\\) is",
   "o": [
    [
     "\\(2\\sqrt x\\,e^{\\sqrt x}+c\\)",
     "After \\(u=\\sqrt x\\), the integral \\(\\int2ue^u\\,du\\) needs by parts, and its second term \\(-2e^u\\) is missing."
    ],
    [
     "\\(2e^{\\sqrt x}+c\\)",
     "That is the integral of \\(\\frac{e^{\\sqrt x}}{\\sqrt x}\\); here the \\(\\frac{1}{\\sqrt x}\\) is not there."
    ],
    [
     "\\(2(\\sqrt x-1)e^{\\sqrt x}+c\\)",
     "Correct. \\(u=\\sqrt x\\), \\(dx=2u\\,du\\), then by parts: \\(2ue^u-2e^u\\). Finally put the root of x back. ‡"
    ],
    [
     "\\(\\frac{e^{\\sqrt x}}{2\\sqrt x}+c\\)",
     "This is the derivative of \\(e^{\\sqrt x}\\), found by the chain rule, and not its integral."
    ]
   ],
   "a": 2
  },
  {
   "q": "To find \\(\\int e^x\\sin x\\,dx\\) we take \\(u=\\sin x\\) in the first step. Taking \\(u=e^x\\) in the second step then gives the answer.",
   "o": [
    [
     "True",
     "Changing the kind of u undoes the first step: everything cancels and only \\(I=I\\) is left."
    ],
    [
     "False",
     "Correct. We must stay with the trig function as u: \\(u=\\cos x\\) in the second step, which leads to \\(2I=e^x\\sin x-e^x\\cos x\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "The value of \\(\\int_0^1\\frac{1}{(x+1)(x+2)}\\,dx\\) is",
   "o": [
    [
     "\\(\\ln\\frac34\\)",
     "The logarithms were subtracted in the wrong order; the function is positive, but this value is negative."
    ],
    [
     "\\(\\ln\\frac43\\)",
     "Correct. \\(\\left[\\ln\\frac{x+1}{x+2}\\right]_0^1=\\ln\\frac23-\\ln\\frac12=\\ln\\frac43\\). Partial fractions give the two logarithms."
    ],
    [
     "\\(\\ln3\\)",
     "This adds the two logarithms: cover-up gives \\(+1\\) over \\(x+1\\) but \\(-1\\) over \\(x+2\\)."
    ],
    [
     "\\(\\ln\\frac23\\)",
     "Only the upper limit was used; at \\(x=0\\) the value is \\(\\ln\\frac12\\), which is not zero."
    ]
   ],
   "a": 1
  }
 ],
 "10": [
  {
   "q": "The solution of \\(\\frac{dy}{dx}=xy+2x\\) is:",
   "o": [
    [
     "\\(y=Ce^{x^2/2}+2\\)",
     "Sign mistake: from \\(y+2=Ce^{x^2/2}\\) the 2 moves to the other side as -2."
    ],
    [
     "\\(y=Ce^{x^2/2}-2\\)",
     "Correct. The right side is x(y+2), so \\(\\ln|y+2|=\\frac{x^2}{2}+c\\)."
    ],
    [
     "\\(y=Ce^{x^2/2}\\)",
     "This solves \\(y'=xy\\). The term 2x was dropped instead of being factored in."
    ],
    [
     "\\(y=Ce^{x^2}-2\\)",
     "The integral of x is \\(\\frac{x^2}{2}\\). The one half was lost in the power."
    ]
   ],
   "a": 1
  },
  {
   "q": "The solution of \\(\\frac{dy}{dx}=e^{2x-y}\\), \\(y(0)=0\\) is:",
   "o": [
    [
     "\\(e^y=e^{2x}\\)",
     "The integral of \\(e^{2x}\\) is \\(\\frac12e^{2x}\\). The one half was forgotten, which also changed the constant."
    ],
    [
     "\\(e^y=\\frac12e^{2x}\\)",
     "The constant is missing: at x = 0, y = 0 the left side is 1 but the right side is one half."
    ],
    [
     "\\(e^y=\\frac12e^{2x}+\\frac12\\)",
     "Correct. \\(e^y\\,dy=e^{2x}\\,dx\\) is integrated, and the condition gives \\(C=\\frac12\\)."
    ],
    [
     "\\(e^{-y}=\\frac12e^{2x}+\\frac12\\)",
     "Dividing by \\(e^{-y}\\) gives \\(e^{+y}\\) beside dy. The sign of the power was not changed."
    ]
   ],
   "a": 2
  },
  {
   "q": "The solution of \\(\\frac{dy}{dx}=y^2\\cos x\\), \\(y(0)=1\\) is:",
   "o": [
    [
     "\\(y=\\frac{1}{1+\\sin x}\\)",
     "The minus sign of \\(-\\frac1y\\) was applied to C only. It must also change the sign of sin x."
    ],
    [
     "\\(y=1+\\sin x\\)",
     "This solves \\(y'=\\cos x\\). The factor \\(y^2\\) was ignored."
    ],
    [
     "\\(y=e^{\\sin x}\\)",
     "This solves \\(y'=y\\cos x\\). A logarithm appears only for the first power of y, not for its square."
    ],
    [
     "\\(y=\\frac{1}{1-\\sin x}\\)",
     "Correct. \\(-\\frac1y=\\sin x+C\\), and the condition gives C = -1."
    ]
   ],
   "a": 3
  },
  {
   "q": "The solution of \\(\\frac{dy}{dx}=\\frac{1+y^2}{1+x^2}\\), \\(y(0)=1\\) is:",
   "o": [
    [
     "\\(\\tan^{-1}y=\\tan^{-1}x+\\frac\\pi4\\)",
     "Correct. At x = 0, y = 1 the constant is \\(\\tan^{-1}1=\\frac\\pi4\\)."
    ],
    [
     "\\(\\tan^{-1}y=\\tan^{-1}x+1\\)",
     "The value of y was used as the constant. C is \\(\\tan^{-1}1\\), which is \\(\\frac\\pi4\\)."
    ],
    [
     "\\(\\ln(1+y^2)=\\ln(1+x^2)+\\ln2\\)",
     "These logarithms are integrals of \\(\\frac{2y}{1+y^2}\\) and \\(\\frac{2x}{1+x^2}\\), which are not in this equation."
    ],
    [
     "\\(\\tan^{-1}y=\\frac\\pi4-\\tan^{-1}x\\)",
     "The minus sign has no source: both parts are positive when the variables are separated."
    ]
   ],
   "a": 0
  },
  {
   "q": "The solution of \\(x(1+y^2)\\,dx+y(1+x^2)\\,dy=0\\) is:",
   "o": [
    [
     "\\(\\frac{1+y^2}{1+x^2}=C\\)",
     "This comes from a difference of logarithms. Both terms are on the same side, so the logarithms are added."
    ],
    [
     "\\(x^2+y^2=C\\)",
     "This solves \\(x\\,dx+y\\,dy=0\\). The factors \\(1+y^2\\) and \\(1+x^2\\) were dropped without dividing by them."
    ],
    [
     "\\((1+x^2)(1+y^2)=C\\)",
     "Correct. \\(\\frac12\\ln(1+x^2)+\\frac12\\ln(1+y^2)=c\\), and a sum of logarithms is the logarithm of a product."
    ],
    [
     "\\(\\tan^{-1}x+\\tan^{-1}y=C\\)",
     "The inverse tangent needs 1 in the numerator. Here the numerators are x and y, which give logarithms."
    ]
   ],
   "a": 2
  },
  {
   "q": "For which values of k does \\(y=e^{kx}\\) satisfy \\(y''=9y\\)?",
   "o": [
    [
     "\\(k=9\\) only",
     "This uses only one derivative. Two derivatives give \\(k^2e^{kx}\\), so \\(k^2=9\\)."
    ],
    [
     "\\(k=3\\) or \\(k=-3\\)",
     "Correct. \\(y''=k^2e^{kx}\\), so \\(k^2=9\\), and both signs work."
    ],
    [
     "\\(k=81\\) or \\(k=-81\\)",
     "This squares 9 instead of taking its square root when solving \\(k^2=9\\)."
    ],
    [
     "\\(k=4.5\\) only",
     "This solves 2k = 9, but the second derivative multiplies by k twice, which is \\(k^2\\) and not 2k."
    ]
   ],
   "a": 1
  },
  {
   "q": "The order and degree of \\(y''=\\sqrt{1+(y')^2}\\) are:",
   "o": [
    [
     "order 2, degree 1",
     "The degree was read before removing the root. After squaring, the second derivative has the exponent 2."
    ],
    [
     "order 1, degree 2",
     "This reads the first derivative under the root, but the highest derivative is the second."
    ],
    [
     "order 2, degree 4",
     "Squaring both sides once gives \\((y'')^2\\), so the exponent is 2 and not 4."
    ],
    [
     "order 2, degree 2",
     "Correct. Squaring gives \\((y'')^2=1+(y')^2\\); the highest derivative is the second, with exponent 2."
    ]
   ],
   "a": 3
  },
  {
   "q": "Only one of these four equations satisfies both properties of a linear DE. Which one?",
   "o": [
    [
     "\\(y''+xy=\\sin x\\)",
     "Correct. y and its derivatives have power 1, the coefficients are 1 and x, and sin x is a function of x."
    ],
    [
     "\\(y'+y^2=x\\)",
     "The square on y breaks the first property, because y must be of the first degree."
    ],
    [
     "\\(yy'+x=0\\)",
     "The coefficient of the derivative is y, but coefficients must depend on x only."
    ],
    [
     "\\(y''+\\sin y=0\\)",
     "Here the sine is of y, not of x, so y is not of the first degree."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which relation is an implicit solution of \\(x\\frac{dy}{dx}=y+xe^{y/x}\\)?",
   "o": [
    [
     "\\(\\ln x+e^{y/x}+5=0\\)",
     "This is what slide 26 prints, but differentiating it gives \\(xy'=y-xe^{-y/x}\\), a different equation."
    ],
    [
     "\\(\\ln x-e^{-y/x}+5=0\\)",
     "Differentiating it gives \\(xy'=y-xe^{y/x}\\): the sign of the last term is wrong."
    ],
    [
     "\\(\\ln x+e^{-y/x}+5=0\\)",
     "Correct. Differentiate, multiply by \\(x^2e^{y/x}\\), and the given equation comes back."
    ],
    [
     "\\(x+e^{-y/x}+5=0\\)",
     "The derivative of x is 1, not \\(\\frac1x\\), so the equation it gives has \\(x^2e^{y/x}\\) in place of \\(xe^{y/x}\\)."
    ]
   ],
   "a": 2
  },
  {
   "q": "If \\(\\frac{dy}{dx}=-2y\\) and \\(y(0)=5\\), then \\(y(1)\\) equals:",
   "o": [
    [
     "\\(5e^{-2}\\)",
     "Correct. \\(y=Ce^{-2x}\\) with C = 5, then x = 1 gives about 0.677."
    ],
    [
     "\\(5e^{2}\\)",
     "The minus sign of k was lost, so this grows while the true solution decreases."
    ],
    [
     "\\(3\\)",
     "This subtracts 2 from 5 as if the rate were constant. The rate depends on y."
    ],
    [
     "\\(e^{-2}+4\\)",
     "This uses \\(y=e^{-2x}+C\\) with C = 4, but the constant must multiply the exponential."
    ]
   ],
   "a": 0
  },
  {
   "q": "Separating \\(\\frac{dy}{dx}=x(y-4)\\) divides by \\(y-4\\). Which constant solution must be checked separately?",
   "o": [
    [
     "\\(y=0\\)",
     "Put it in: the left side is 0 but the right side is -4x, so it is not a solution."
    ],
    [
     "\\(y=-4\\)",
     "Put it in: the right side is -8x, not 0. The divisor is zero at +4, not at -4."
    ],
    [
     "\\(y=1\\)",
     "Put it in: the right side is -3x, not 0. The 1 has no special role here."
    ],
    [
     "\\(y=4\\)",
     "Correct. It makes the divisor zero, and it satisfies the DE because both sides are 0."
    ]
   ],
   "a": 3
  },
  {
   "q": "The equation \\(x^2y''+3xy'+y=\\ln x\\) (with \\(x\\gt0\\)) is:",
   "o": [
    [
     "linear, homogeneous, order 2",
     "The right side is ln x, which is not zero, so it cannot be homogeneous."
    ],
    [
     "linear, non-homogeneous, order 2",
     "Correct. The coefficients are functions of x or constants, f(x) = ln x, and the highest derivative is the second."
    ],
    [
     "nonlinear, non-homogeneous, order 2",
     "The square is on x, not on y. Powers of x in the coefficients are allowed in a linear DE."
    ],
    [
     "linear, non-homogeneous, order 1",
     "The first derivative is there, but the highest derivative is the second, so the order is 2."
    ]
   ],
   "a": 1
  }
 ]
};
