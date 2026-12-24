// Calculus: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.calc = {
 "id": "calc",
 "name": "Calculus",
 "short": "Calculus",
 "code": "BS101",
 "by": "Dr. Shereen Magdy, Dr. Marwa Yahya",
 "lectures": [
  {
   "n": 1,
   "title": "Functions and Their Domains",
   "notes": [
    {
     "h": "Numbers, the number line and intervals",
     "pts": [
      "<b>Rational number:</b> a number that may be written as a finite or infinite repeating decimal. In other words, it can be written in the form \\(\\frac mn\\) where m, n are integers (and \\(n\\neq 0\\)).\\[-\\tfrac27=-0.285714285714\\ldots\\]The block 285714 repeats for ever, so the slide writes it with a bar: \\(-0.\\overline{285714}\\).",
      "<b>Irrational number:</b> a number that has an infinite decimal representation whose digits form <b>no repeating pattern</b>. Example: \\(\\sqrt3=1.73205\\ldots\\)",
      "<b>The number line</b> is a geometric representation of the real numbers. The slide marks \\(-\\frac27\\) just to the left of 0, and \\(\\sqrt3\\) between 1 and 2. The set of all real numbers is written \\(\\mathbb{R}=(-\\infty,\\infty)\\).",
      "<b>Brackets.</b> A square bracket means the endpoint is <b>included</b> (solid circle on the line). A round bracket means it is <b>not included</b> (open circle). Beside \\(\\infty\\) the bracket is always round, because \\(\\infty\\) is not a number we can reach.",
      "<b>Two ways to write the same open end.</b> The slides write \\((3,\\infty)\\). The section and many exam papers write \\(]3,\\infty[\\), with the bracket turned outwards. They mean exactly the same set.",
      "<b>Removing points.</b> \\(\\mathbb{R}\\setminus\\{2\\}\\), \\(\\mathbb{R}-\\{2\\}\\) and \\((-\\infty,2)\\cup(2,\\infty)\\) all mean \"every real number except 2\". Some papers print it as \\(\\mathbb{R}/\\{2\\}\\).",
      "<b>\\(\\cup\\) and \\(\\cap\\).</b> The union \\(A\\cup B\\) is every number that is in A <b>or</b> in B. The intersection \\(A\\cap B\\) is only the numbers that are in <b>both</b>. (The book says the union sign \"means and\"; the exact word is \"or\". ‡)"
     ],
     "table": [
      [
       "Interval",
       "Set",
       "Endpoints"
      ],
      [
       "\\([a,b]\\) closed",
       "\\(a\\le x\\le b\\)",
       "a and b are both included"
      ],
      [
       "\\((a,b)\\) open",
       "\\(a\\lt x\\lt b\\)",
       "neither a nor b is included"
      ],
      [
       "\\([a,b)\\)",
       "\\(a\\le x\\lt b\\)",
       "a is included, b is not"
      ],
      [
       "\\([a,\\infty)\\)",
       "\\(x\\ge a\\)",
       "a is included"
      ],
      [
       "\\((-\\infty,b)\\)",
       "\\(x\\lt b\\)",
       "b is not included"
      ]
     ],
     "fig": [
      "ca-interval"
     ],
     "figAt": {
      "ca-interval": 4
     },
     "figH": {
      "ca-interval": "Is the end in or out? Test it on the number line"
     }
    },
    {
     "h": "What a function is, and how to evaluate it",
     "pts": [
      "<b>Definition (slides).</b> A <b>function</b> f is a rule that assigns to each value of a real variable x <b>exactly one</b> value of another real variable y.",
      "<b>Definition (book).</b> A function is a rule which maps a number to another unique number. We start with an <b>input</b>, apply the function, and get an <b>output</b>. Not every rule is a valid function.",
      "<b>Names.</b> x is the <b>independent variable</b> (the book also calls it the <b>argument</b>). y is the <b>dependent variable</b>, because it depends on x. We write \\(y=f(x)\\) to say that y is a function of x, and f is the <b>name</b> of the function. The slide draws a box: x goes in, \\(y=f(x)\\) comes out.",
      "<b>The slide's examples:</b>\\[f(x)=x^2+4\\]\\[g(x)=\\frac{1}{x-3}\\]\\[h(x)=\\sqrt{x^2-1}\\]\\[k(t)=e^{-2t}+\\sin(2t)\\]The letter does not matter: the last one uses t as the independent variable.",
      "<b>Method: evaluating.</b> (1) Write the function. (2) Put the new input, <b>inside brackets</b>, in place of <b>every</b> x. (3) Expand. (4) Combine like terms.",
      "<b>Book example, \\(f(x)=x+3\\):</b>\\[f(2)=2+3=5\\]\\[f(8)=8+3=11\\]\\[f(-6)=-6+3=-3\\]\\[f(z)=z+3\\]\\[f(x^2)=x^2+3\\]The input can be a number, a letter or a whole expression.",
      "<b>Slide example.</b> If \\(f(x)=x^2+4x+3\\), find \\(f(a-2)\\). Replace each x with \\(a-2\\):\\[(a-2)^2+4(a-2)+3\\]Evaluate \\((a-2)^2=a^2-4a+4\\) and distribute the 4:\\[a^2-4a+4+4a-8+3\\]Combine like terms:\\[f(a-2)=a^2-1\\]",
      "<b>The two common mistakes.</b> \\((a-2)^2\\) is not \\(a^2-4\\): the middle term \\(-4a\\) is needed. And \\(4(a-2)\\) is \\(4a-8\\), not \\(4a-2\\)."
     ],
     "fig": [
      "ca-evaluate"
     ],
     "figAt": {
      "ca-evaluate": 6
     },
     "figH": {
      "ca-evaluate": "Every x becomes a bracket"
     }
    },
    {
     "h": "Graphs, the vertical line test, and points on a graph",
     "pts": [
      "<b>Graph of a function:</b> the set of all points \\((x,f(x))\\) where x is in the domain of f. Generally this forms a curve in the xy-plane. The slide plots \\(y=x^3\\) from the table \\((0,0),(1,1),(2,8),(3,27)\\) and \\((-1,-1),(-2,-8),(-3,-27)\\).",
      "<b>Method: plotting.</b> (1) Choose some x values, negative ones too. (2) Calculate f(x) for each. (3) Put them in a table. (4) Plot the points and join them with a smooth curve.",
      "<b>Book example, \\(f(x)=3x^2-4\\):</b> \\(f(-2)=8\\), \\(f(-1)=-1\\), \\(f(0)=-4\\), \\(f(1)=-1\\), \\(f(2)=8\\). The graph is a U shape with its lowest point at \\((0,-4)\\). (The book's printed table is broken and shows \\(-8\\) beside 2; the right value is 8, as its own calculation says. ‡)",
      "<b>Reading a value from the graph.</b> Start at the x on the horizontal axis, go up (or down) to the curve, then across to the vertical axis. At \\(x=2\\) we read 8. At \\(x=1.5\\) we read a number between 2 and 3; exactly, \\(f(1.5)=3(2.25)-4=2.75\\).",
      "<b>Vertical line test.</b> A curve in the xy-plane is the graph of a function <b>if and only if each vertical line cuts or touches the curve at no more than one point</b>.",
      "<b>The slide's circle.</b> One dashed vertical line misses the circle completely, but another one cuts it at two points. One bad line is enough: the circle is <b>not</b> the graph of a function.",
      "<b>The book's ruler.</b> Hold a ruler vertically and move it along the graph. If \"\\(\\sqrt x\\)\" means both roots, \\(f(1)=\\pm1\\), \\(f(2)=\\pm1.41\\), \\(f(3)=\\pm1.73\\), and the ruler meets two points, so it is not a valid function. If \\(\\sqrt x\\) means only the positive root (or zero), it is valid.",
      "<b>Method: is a point on the graph?</b> Put the x of the point in f. If the result equals the y of the point, it is on the graph.",
      "<b>Slide example.</b> Is \\((3,12)\\) on the graph of \\(f(x)=\\left(x-\\frac12\\right)(x+2)\\)?\\[f(3)=\\left(3-\\tfrac12\\right)(3+2)\\]\\[=(2.5)(5)=12.5\\]\\(12=12.5\\) is false, so \\((3,12)\\) is <b>not</b> on the graph. The point \\((3,12.5)\\) is."
     ],
     "fig": [
      "ca-ruler"
     ],
     "figAt": {
      "ca-ruler": 6
     },
     "figH": {
      "ca-ruler": "Slide the ruler: how many points does it meet?"
     }
    },
    {
     "h": "Linear, quadratic, polynomial and rational functions",
     "pts": [
      "<b>Lines.</b> \\(y=mx+b\\) is a linear function: a sloping line. \\(y=b\\) is a horizontal line through \\((0,b)\\), and it is a function too (a constant one).",
      "<b>\\(x=a\\) is not the graph of a function.</b> It is a vertical line, so one x has infinitely many y values and the vertical line test fails.",
      "<b>Quadratic, the slide's figure.</b> \\(y=-x^2+4x+5\\) opens downwards because \\(a=-1\\) is negative. It has its highest point at \\((2,9)\\) and cuts the x-axis at \\(-1\\) and 5. Check: \\(-4+8+5=9\\).",
      "<b>Polynomial, what to check.</b> Every power of x must be a <b>nonnegative integer</b> (0, 1, 2, ...). So \\(\\sqrt x\\) and \\(\\frac1x=x^{-1}\\) are not polynomials. The coefficients can be any numbers, even \\(\\sqrt2\\).",
      "<b>They sit inside each other.</b> A linear function and a quadratic function are both polynomials. A rational function is one polynomial divided by another."
     ],
     "table": [
      [
       "Type",
       "Form",
       "Slide example"
      ],
      [
       "Linear",
       "\\(y=mx+b\\)",
       "A sloping line"
      ],
      [
       "Quadratic",
       "\\(f(x)=ax^2+bx+c\\), with a, b, c constants and \\(a\\neq 0\\)",
       "\\(y=-x^2+4x+5\\)"
      ],
      [
       "Polynomial",
       "\\(a_nx^n+a_{n-1}x^{n-1}+\\cdots+a_0\\), with n a nonnegative integer and the \\(a_i\\) given numbers",
       "\\(f(x)=-17x^3+x^2+5\\)"
      ],
      [
       "Rational",
       "A function expressed as the quotient of two polynomials",
       "\\(g(x)=\\frac{3x-x^4}{5x^2+x-1}\\)"
      ]
     ]
    },
    {
     "h": "Domain and range: the idea and the method",
     "pts": [
      "<b>Domain of a function:</b> the set of acceptable values for the variable x. The book says: the set of possible inputs, the values of x that can be plugged into the function.",
      "<b>Range:</b> the set of corresponding outputs. It is trickier than the domain; most of the time we look at the graph.",
      "<b>What can go wrong (book):</b> (1) dividing by 0, (2) square roots of negative numbers, (3) logs of negative numbers. The log of 0 is not allowed either. ‡",
      "<b>The method, for every domain question:</b><br>(1) Look for a denominator, a square root, or both.<br>(2) Write one condition for each of them, using the table.<br>(3) Solve each condition.<br>(4) Take the <b>intersection</b>: x must satisfy all the conditions together.<br>(5) Write the answer as an interval, then test one number from inside it and each endpoint.",
      "<b>If there is no denominator, no root and no log, stop:</b> it is a polynomial and the domain is \\(\\mathbb{R}\\). Big powers do not matter: \\(x^9+4x+2\\) has domain \\(\\mathbb{R}\\).",
      "<b>\\(\\ge\\) or \\(\\gt\\)?</b> A root in the numerator may be zero (\\(\\sqrt0=0\\)), so use \\(\\ge\\) and a closed bracket. A root in the denominator may not be zero, so use \\(\\gt\\) and an open bracket.",
      "<b>Cube root (section).</b> \\(\\sqrt[3]{h(x)}\\) accepts negative numbers, for example \\(\\sqrt[3]{-8}=-2\\). When h is a polynomial the domain is \\(\\mathbb{R}\\)."
     ],
     "table": [
      [
       "What you see",
       "Condition",
       "Example and its domain"
      ],
      [
       "Constant, linear, any polynomial",
       "none",
       "\\(x^2+3x+4\\): \\(\\mathbb{R}\\)"
      ],
      [
       "Fraction \\(\\frac{f}{h}\\)",
       "\\(h(x)\\neq 0\\)",
       "\\(\\frac{1}{x^2-4}\\): \\(\\mathbb{R}\\setminus\\{-2,2\\}\\)"
      ],
      [
       "Square root \\(\\sqrt{f}\\)",
       "\\(f(x)\\ge 0\\)",
       "\\(\\sqrt{x+3}\\): \\([-3,\\infty)\\)"
      ],
      [
       "Root in the denominator \\(\\frac{1}{\\sqrt f}\\)",
       "\\(f(x)\\gt 0\\)",
       "\\(\\frac{x^2}{\\sqrt{x-5}}\\): \\((5,\\infty)\\)"
      ],
      [
       "Cube root \\(\\sqrt[3]{f}\\)",
       "none from the root",
       "\\(\\sqrt[3]{x+3}\\): \\(\\mathbb{R}\\)"
      ]
     ]
    },
    {
     "h": "Domains with one condition, worked",
     "pts": [
      "<b>Root (slide).</b> \\(f(x)=\\sqrt{x+2}\\).\\[x+2\\ge 0\\]\\[x\\ge -2\\]Domain \\([-2,\\infty)\\). The number \\(-2\\) is included because \\(\\sqrt0=0\\).",
      "<b>Fraction (slide).</b> \\(f(x)=\\frac{2x}{x^2-4}\\).\\[x^2-4\\neq 0\\]\\[x\\neq \\pm 2\\]Domain \\(\\mathbb{R}\\setminus\\{-2,2\\}\\). The slide prints \"x 2\" here because the signs \\(\\neq\\pm\\) are lost; its last line has \\(\\pm2\\). ‡",
      "<b>Root in the denominator (slide, Example 1.22).</b> \\(f(x)=\\frac{x^2}{\\sqrt{3-x}}\\).\\[3-x\\gt 0\\]\\[x\\lt 3\\]Domain \\((-\\infty,3)\\). Here 3 is out, because it makes the denominator 0.",
      "<b>Fraction (book).</b> \\(g(x)=\\frac{6x-2}{3x-4}\\). Set the denominator equal to 0 and solve:\\[3x-4=0\\]\\[x=\\tfrac43\\]Domain \\(\\left(-\\infty,\\frac43\\right)\\cup\\left(\\frac43,\\infty\\right)\\), or in set notation \\(\\{x\\mid x\\neq\\frac43\\}\\). The numerator plays no part.",
      "<b>Root (book).</b> \\(H(x)=\\sqrt{x-4}\\): \\(x-4\\ge 0\\), so \\(x\\ge 4\\). Domain \\([4,\\infty)\\) or \\(\\{x\\mid x\\ge 4\\}\\).",
      "<b>Section examples.</b><br>\\(\\sqrt[3]{x+3}\\): domain \\(\\mathbb{R}\\).<br>\\(\\sqrt{x+3}\\): \\(x\\ge -3\\), domain \\([-3,\\infty)\\).<br>\\(\\frac{x+1}{\\sqrt x}\\): \\(x\\gt 0\\), domain \\((0,\\infty)\\).<br>\\(\\frac{2x}{x^2-9}\\): \\(x\\neq\\pm3\\), domain \\(\\mathbb{R}\\setminus\\{-3,3\\}\\).",
      "<b>When x has a minus sign.</b> For \\(\\sqrt{10-2x}\\): \\(10-2x\\ge 0\\), so \\(-2x\\ge -10\\). Dividing by \\(-2\\) <b>turns the sign around</b>: \\(x\\le 5\\). Domain \\((-\\infty,5]\\).",
      "<b>Quadratic denominator.</b> Factor it first. \\(\\frac{x^2+2x+1}{x^2-8x+12}\\):\\[x^2-8x+12=(x-2)(x-6)\\]Domain \\(\\mathbb{R}\\setminus\\{2,6\\}\\)."
     ],
     "fig": [
      "ca-condition"
     ],
     "figAt": {
      "ca-condition": 6
     },
     "figH": {
      "ca-condition": "Look, write the condition, solve it, draw it"
     }
    },
    {
     "h": "Inequalities and the sign table",
     "pts": [
      "<b>Why we need this.</b> A condition such as \\(x^2+2x-3\\gt 0\\) is an inequality. We solve it with a sign table. This is the key to the harder domain questions.",
      "<b>Linear (book Example 1).</b> \\(2x+5\\lt 13\\). Subtract 5, then divide by 2:\\[2x\\lt 8\\]\\[x\\lt 4\\]Solution \\((-\\infty,4)\\).",
      "<b>Two-sided (book Example 2).</b> \\(6\\lt 1-3x\\le 10\\). Subtract 1 from all three parts:\\[5\\lt -3x\\le 9\\]Divide by \\(-3\\) and <b>reverse both signs</b>:\\[-\\tfrac53\\gt x\\ge -3\\]Written the usual way: \\(-3\\le x\\lt -\\frac53\\), so \\(\\left[-3,-\\frac53\\right)\\).",
      "<b>The sign-table method</b> (degree 2 or more, or a fraction):<br>(1) Put 0 on one side.<br>(2) Factor the top and the bottom.<br>(3) Find where each factor is 0 and mark these numbers on a line, in order.<br>(4) Test one number in each piece to get + or −.<br>(5) Choose the + pieces for \\(\\gt 0\\) or \\(\\ge 0\\), and the − pieces for \\(\\lt 0\\) or \\(\\le 0\\).<br>(6) Endpoints: zeros of the top are included only with \\(\\ge\\) or \\(\\le\\). Zeros of the <b>bottom are never included</b>.",
      "<b>Fraction (book Example 3).</b> \\(\\frac{x-1}{x+2}\\ge 0\\). The top is 0 at 1, the bottom is 0 at \\(-2\\).<br>\\(x=-3\\): \\(\\frac{-4}{-1}=4\\), plus.<br>\\(x=0\\): \\(\\frac{-1}{2}\\), minus.<br>\\(x=2\\): \\(\\frac14\\), plus.<br>Solution \\((-\\infty,-2)\\cup[1,\\infty)\\). The 1 is included, the \\(-2\\) is not (the quotient is undefined there).",
      "<b>Quadratic (book Example 4).</b> \\(x^2+x-6\\gt 0\\).\\[(x+3)(x-2)\\gt 0\\]The signs are +, −, + around \\(-3\\) and 2. Solution \\((-\\infty,-3)\\cup(2,\\infty)\\).",
      "<b>Shortcut for a quadratic with \\(a\\gt 0\\) and two roots \\(p\\lt q\\).</b> It is positive <b>outside</b> the roots and negative <b>between</b> them. So \\(\\gt 0\\) gives \\(x\\lt p\\) or \\(x\\gt q\\), and \\(\\lt 0\\) gives \\(p\\lt x\\lt q\\).",
      "<b>Never write \\(x^2\\gt 9\\) as \\(x\\gt\\pm3\\).</b> The right step is \\(x\\lt -3\\) or \\(x\\gt 3\\). In the same way \\(x^2\\le 9\\) gives \\(-3\\le x\\le 3\\)."
     ],
     "fig": [
      "ca-signs"
     ],
     "figAt": {
      "ca-signs": 5
     },
     "figH": {
      "ca-signs": "The sign table, filled step by step"
     }
    },
    {
     "h": "A quadratic, a cubic or a fraction under the root",
     "pts": [
      "<b>Section example.</b> \\(y=\\sqrt{6+x-x^2}\\). Condition \\(6+x-x^2\\ge 0\\). Multiply by \\(-1\\) and turn the sign:\\[x^2-x-6\\le 0\\]\\[(x+2)(x-3)\\le 0\\]Signs +, −, + around \\(-2\\) and 3; we need the minus piece. Domain \\([-2,3]\\).",
      "<b>\\(\\sqrt{x^2+3x+2}\\).</b> Condition \\((x+2)(x+1)\\ge 0\\). We need the plus pieces: \\((-\\infty,-2]\\cup[-1,\\infty)\\). The same set can be written \\(\\mathbb{R}\\setminus(-2,-1)\\).",
      "<b>\\(\\frac{1}{\\sqrt{x^2-25}}\\) and its opposite question.</b> Defined when \\(x^2-25\\gt 0\\): \\((-\\infty,-5)\\cup(5,\\infty)\\). If the question asks where it is <b>not defined</b>, the answer is everything else: \\([-5,5]\\), with closed ends. Read the word \"not\".",
      "<b>A cubic under the root</b> (class notes). \\(\\sqrt{2x^3+x^2-2x-1}\\):\\[(x+1)(2x+1)(x-1)\\ge 0\\]Signs −, +, −, + around \\(-1,-\\frac12,1\\). Domain \\(\\left[-1,-\\frac12\\right]\\cup[1,\\infty)\\).",
      "<b>Another cubic.</b> \\(\\sqrt{x^3-6x^2+11x-6}\\). The numbers 1, 2 and 3 make it zero:\\[(x-1)(x-2)(x-3)\\ge 0\\]Domain \\([1,2]\\cup[3,\\infty)\\).",
      "<b>A fraction under one root (section).</b> \\(y=\\sqrt{\\frac{1-x}{1+x}}\\). Condition \\(\\frac{1-x}{1+x}\\ge 0\\). Test: \\(x=-2\\) gives \\(\\frac{3}{-1}\\), minus; \\(x=0\\) gives 1, plus; \\(x=2\\) gives \\(\\frac{-1}{3}\\), minus. Domain \\((-1,1]\\): 1 is in (top zero), \\(-1\\) is out (bottom zero).",
      "<b>Two separate roots (section).</b> \\(y=\\frac{\\sqrt{1-x}}{\\sqrt{1+x}}\\). Two conditions: \\(1-x\\ge 0\\) gives \\(x\\le 1\\), and \\(1+x\\gt 0\\) gives \\(x\\gt -1\\). The intersection is \\((-1,1]\\), the same answer here.",
      "<b>But the two forms can differ.</b> \\(\\sqrt{\\frac{x+3}{x-2}}\\) has domain \\((-\\infty,-3]\\cup(2,\\infty)\\), because minus over minus is plus. \\(\\frac{\\sqrt{x+3}}{\\sqrt{x-2}}\\) needs \\(x\\ge -3\\) and \\(x\\gt 2\\), so only \\((2,\\infty)\\)."
     ]
    },
    {
     "h": "Domain of a sum, a difference, a product or a quotient",
     "pts": [
      "<b>Rule (section).</b> If \\(y=f\\pm h\\) or \\(y=f\\cdot h\\), then \\(D_y=D_f\\cap D_h\\). If \\(y=\\frac fh\\), then \\(D_y=(D_f\\cap D_h)-\\{x: h(x)=0\\}\\).",
      "<b>Method.</b> Find \\(D_1\\) and \\(D_2\\) separately, draw them on two number lines one under the other, and keep the part covered by <b>both</b>.",
      "<b>Example 1.23 (1).</b> \\(f(x)=\\sqrt{4-x}+\\frac{2}{x+1}\\).\\[D_1:\\ 4-x\\ge 0,\\quad x\\le 4\\]\\[D_2:\\ x+1\\neq 0,\\quad x\\neq -1\\]Domain \\(D_1\\cap D_2=(-\\infty,4]\\setminus\\{-1\\}\\).",
      "<b>Example 1.23 (2).</b> \\(f(x)=\\frac{2-x}{3+x}-\\frac{x+5}{\\sqrt{x^2+2x-3}}\\).\\[D_1:\\ x\\neq -3\\]\\[D_2:\\ (x-1)(x+3)\\gt 0\\]\\[D_2=(-\\infty,-3)\\cup(1,\\infty)\\]\\(-3\\) is already outside \\(D_2\\), so \\(D_1\\cap D_2=D_2\\). Domain \\((-\\infty,-3)\\cup(1,\\infty)\\).",
      "<b>Example 1.23 (3).</b> \\(f(x)=\\sqrt{3-2x-x^2}+\\sqrt{x^2+3x+2}\\).\\[D_1:\\ (3+x)(1-x)\\ge 0\\]\\[D_1=[-3,1]\\]\\[D_2:\\ (x+2)(x+1)\\ge 0\\]\\[D_2=(-\\infty,-2]\\cup[-1,\\infty)\\]Domain \\([-3,-2]\\cup[-1,1]\\).",
      "<b>Example 1.23 (4).</b> \\(f(x)=\\sqrt{9+x^2}-\\sqrt{9-x^2}\\). \\(9+x^2\\gt 0\\) for every x, so \\(D_1=\\mathbb{R}\\).\\[9-x^2\\ge 0\\]\\[x^2\\le 9,\\quad |x|\\le 3\\]Domain \\([-3,3]\\).",
      "<b>Root over a polynomial (section).</b> \\(y=\\frac{\\sqrt{2x-3}}{x^2-5x+4}\\).\\[2x-3\\ge 0,\\quad x\\ge\\tfrac32\\]\\[(x-1)(x-4)\\neq 0,\\quad x\\neq 1,4\\]Domain \\(\\left[\\frac32,\\infty\\right)\\setminus\\{4\\}\\). The 1 needs no mention: it is smaller than \\(\\frac32\\), already out.",
      "<b>The same type.</b> \\(\\frac{\\sqrt{x-1}}{x-5}\\): domain \\([1,\\infty)\\setminus\\{5\\}\\). And \\(\\frac{\\sqrt{x+3}}{x+4}\\): domain \\([-3,\\infty)\\), because \\(-4\\) is already outside."
     ],
     "fig": [
      "ca-overlap"
     ],
     "figAt": {
      "ca-overlap": 5
     },
     "figH": {
      "ca-overlap": "Example 1.23: two domains, keep the part in both"
     }
    },
    {
     "h": "Example 1.24: the domain and the inequality together",
     "pts": [
      "<b>What is asked.</b> Two different things: the <b>domain</b> (where f exists) and the <b>solution set</b> SS (where \\(f\\ge 0\\) or \\(f\\le 0\\)). Do not mix them.",
      "<b>(1)</b> \\(f(x)=\\frac{x^2-2x-8}{x-6}\\), solve \\(f(x)\\ge 0\\).\\[f(x)=\\frac{(x-4)(x+2)}{x-6}\\]Domain \\(\\mathbb{R}\\setminus\\{6\\}\\). From the table the plus pieces are between \\(-2\\) and 4, and after 6:\\[SS=[-2,4]\\cup(6,\\infty)\\]",
      "<b>(2)</b> \\(f(x)=\\frac{x-8}{x^2+3x+2}\\), solve \\(f(x)\\le 0\\).\\[f(x)=\\frac{x-8}{(x+2)(x+1)}\\]Domain \\(\\mathbb{R}\\setminus\\{-2,-1\\}\\). Signs −, +, −, + around \\(-2,-1,8\\). We need minus:\\[SS=(-\\infty,-2)\\cup(-1,8]\\](The slide prints \\((\\infty,-2)\\) for the first piece; the minus is missing. ‡)",
      "<b>(3)</b> \\(f(x)=(x+2)(x^2-4x+3)\\), solve \\(f(x)\\ge 0\\).\\[f(x)=(x+2)(x-3)(x-1)\\]It is a polynomial, so the domain is \\(\\mathbb{R}\\). Signs −, +, −, + around \\(-2,1,3\\):\\[SS=[-2,1]\\cup[3,\\infty)\\]",
      "<b>Check a sign quickly.</b> For (1) take \\(x=0\\): \\(\\frac{-8}{-6}\\) is plus, and 0 is inside \\([-2,4]\\). For (2) take \\(x=0\\): \\(\\frac{-8}{2}\\) is minus, and 0 is inside \\((-1,8]\\)."
     ],
     "table": [
      [
       "Function (1)",
       "\\(x\\lt -2\\)",
       "\\(-2\\) to 4",
       "4 to 6",
       "\\(x\\gt 6\\)"
      ],
      [
       "\\((x-4)(x+2)\\)",
       "+",
       "−",
       "+",
       "+"
      ],
      [
       "\\(x-6\\)",
       "−",
       "−",
       "−",
       "+"
      ],
      [
       "\\(f(x)\\)",
       "−",
       "+",
       "−",
       "+"
      ]
     ]
    },
    {
     "h": "Finding the range, and the book's practice problems solved",
     "pts": [
      "<b>\\(f(x)=\\sqrt x\\).</b> Domain \\(x\\ge 0\\), range \\(f(x)\\ge 0\\): the root sign never gives a negative number.",
      "<b>\\(f(x)=2x^2-3x+5\\).</b> \\(f(-1)=10\\), \\(f(0)=5\\), \\(f(1)=4\\), \\(f(2)=7\\), \\(f(3)=14\\). A vertical ruler always meets the graph once, so the domain is \\(\\mathbb{R}\\). The lowest output is 3.875, at \\(x=0.75\\). Range \\(f(x)\\ge 3.875\\).",
      "<b>Lowest or highest point without a graph ‡:</b> for \\(ax^2+bx+c\\) it is at \\(x=-\\frac{b}{2a}\\). Here \\(x=\\frac{3}{4}\\) and \\(f\\left(\\frac34\\right)=\\frac98-\\frac94+5=3.875\\).",
      "<b>\\(f(x)=\\frac1x\\).</b> \\(f(1)=1\\), \\(f(2)=\\frac12\\), \\(f(-1)=-1\\), \\(f(-2)=-\\frac12\\). Domain \\(x\\neq 0\\). No x gives \\(f(x)=0\\), so the range is \\(f(x)\\neq 0\\). Near 0 from the right the output goes to infinity (\\(f\\left(\\frac1{1000}\\right)=1000\\)); from the left it goes to negative infinity.",
      "<b>\\(f(x)=\\frac{1}{(x-2)^2}\\).</b> \\(f(0)=\\frac14\\), \\(f(1)=1\\), \\(f(3)=1\\), \\(f(4)=\\frac14\\); at 2 we divide by zero. Domain \\(x\\neq 2\\), range \\(f(x)\\gt 0\\). The line \\(x=2\\) is an <b>asymptote</b>: a line which is approached by the graph but never reached. Here both sides go to infinity.",
      "<b>\\(g(x)=\\frac{6x-2}{3x-4}\\).</b> The graph has a horizontal asymptote. Divide the coefficients of the leading terms: \\(\\frac63=2\\). So the range is \\((-\\infty,2)\\cup(2,\\infty)\\), that is \\(y\\neq 2\\).",
      "<b>\\(H(x)=\\sqrt{x-4}\\).</b> The range is \\([0,\\infty)\\). The book prints \\((-\\infty,\\infty)\\), which is wrong: its own graph starts at \\((4,0)\\) and stays above the axis, and a square root is never negative. ‡",
      "<b>The table above</b> solves the five practice problems of the book (24 to 28). The book says the answers are at the bottom, but they are not printed, so these are worked out here. ‡",
      "<b>Why \\(y\\neq 2\\) for problem 27?</b> For \\(x\\neq 1\\), \\(\\frac{x^2-1}{x-1}=x+1\\): a line with one point missing at \\(x=1\\), where y would be 2. Do <b>not</b> cancel before you find the domain: 1 stays out.",
      "<b>Problem 28 in steps.</b> \\(\\sqrt{x-4}\\) needs \\(x\\ge 4\\); \\(x^2-25\\neq 0\\) needs \\(x\\neq\\pm5\\); \\(-5\\) is already out. On \\([4,5)\\) the outputs go from 0 down to \\(-\\infty\\), and on \\((5,\\infty)\\) they are all the positive numbers, so the range is \\(\\mathbb{R}\\)."
     ],
     "table": [
      [
       "Function",
       "Domain",
       "Range"
      ],
      [
       "(24) \\(\\frac{2x}{2x-2}\\)",
       "\\(\\mathbb{R}\\setminus\\{1\\}\\)",
       "\\(y\\neq 1\\)"
      ],
      [
       "(25) \\(\\sqrt{x^2-4}\\)",
       "\\((-\\infty,-2]\\cup[2,\\infty)\\)",
       "\\([0,\\infty)\\)"
      ],
      [
       "(26) \\(\\sqrt{x^2+4}\\)",
       "\\(\\mathbb{R}\\), since \\(x^2+4\\) is always positive",
       "\\([2,\\infty)\\)"
      ],
      [
       "(27) \\(\\frac{x^2-1}{x-1}\\)",
       "\\(\\mathbb{R}\\setminus\\{1\\}\\)",
       "\\(y\\neq 2\\)"
      ],
      [
       "(28) \\(\\frac{\\sqrt{x-4}}{x^2-25}\\)",
       "\\([4,5)\\cup(5,\\infty)\\)",
       "\\(\\mathbb{R}\\)"
      ]
     ],
     "fig": [
      "ca-range"
     ],
     "figAt": {
      "ca-range": 4
     },
     "figH": {
      "ca-range": "Domain on the x-axis, range on the y-axis"
     }
    },
    {
     "h": "Adding, subtracting, multiplying and dividing functions",
     "pts": [
      "The slides use the same pair all the way: \\(f(x)=\\frac{2}{x-3}\\) and \\(g(x)=\\frac{1}{x+2}\\), and ask for one rational function.",
      "<b>Add.</b> Multiply each fraction to get a common denominator:\\[\\frac{2(x+2)+1(x-3)}{(x+2)(x-3)}\\]\\[=\\frac{2x+4+x-3}{(x+2)(x-3)}\\]\\[f+g=\\frac{3x+1}{x^2-x-6}\\]",
      "<b>Subtract.</b> Keep the brackets around the second numerator:\\[\\frac{2x+4-(x-3)}{(x+2)(x-3)}\\]\\[=\\frac{2x+4-x+3}{(x+2)(x-3)}\\]\\[f-g=\\frac{x+7}{x^2-x-6}\\]Without the brackets you would get \\(x+1\\), which is wrong.",
      "<b>Multiply.</b> Top times top, bottom times bottom:\\[f\\cdot g=\\frac{2\\cdot1}{(x-3)(x+2)}\\]\\[=\\frac{2}{x^2-x-6}\\]",
      "<b>Divide.</b> Multiply by the reciprocal of the denominator:\\[\\frac fg=\\frac{2}{x-3}\\cdot\\frac{x+2}{1}\\]\\[=\\frac{2x+4}{x-3}\\]Its domain is \\(\\mathbb{R}\\setminus\\{3,-2\\}\\): \\(-2\\) stays out because g itself does not exist there (section rule).",
      "<b>The order matters</b> for − and ÷. Here \\(g-f=\\frac{-x-7}{x^2-x-6}\\) and \\(\\frac gf=\\frac{x-3}{2x+4}\\).",
      "<b>With polynomials</b> just combine like terms. \\(f=3x^2+3x+4\\), \\(g=x^2+2x+3\\):\\[f+g=4x^2+5x+7\\]\\[f-g=2x^2+x+1\\]",
      "<b>A harder sum.</b> \\(\\frac{x-2}{x-3}+\\frac{x-1}{x+5}\\):\\[\\frac{(x-2)(x+5)+(x-1)(x-3)}{(x-3)(x+5)}\\]\\[=\\frac{x^2+3x-10+x^2-4x+3}{(x-3)(x+5)}\\]\\[=\\frac{2x^2-x-7}{(x-3)(x+5)}\\]"
     ]
    },
    {
     "h": "Composition of functions: fog, gof and their domains",
     "pts": [
      "<b>Meaning.</b> Composition is when one function is inside another function.\\[(f\\circ g)(x)=f(g(x))\\]g is inside, f is outside.\\[(g\\circ f)(x)=g(f(x))\\]f is inside, g is outside. They are often different. Example: \\(h(x)=(2x-1)^2\\) has the inside function \\(2x-1\\) and the outside function \\(z^2\\).",
      "<b>Method (book).</b> Step 1: rewrite the composition, \\((f\\circ g)(x)=f(g(x))\\). Step 2: replace each x found in the <b>outside</b> function with the inside function. Step 3: simplify the answer.",
      "<b>Book Example 1.</b> \\(f(x)=-4x+9\\), \\(g(x)=2x-7\\).\\[(f\\circ g)(x)=-4(2x-7)+9\\]\\[=-8x+28+9=-8x+37\\]",
      "<b>Book Example 2.</b> \\(h(x)=3x-5\\), \\(g(x)=2x^2-7x\\).\\[(g\\circ h)(x)=2(3x-5)^2-7(3x-5)\\]\\[=2(9x^2-30x+25)-21x+35\\]\\[=18x^2-81x+85\\](The book stops before the last line; it is finished here. ‡)",
      "<b>Slide example.</b> \\(f(x)=\\frac{2}{x-3}\\), \\(g(x)=\\frac{1}{x+2}\\).\\[f(g(x))=\\frac{2}{\\frac{1}{x+2}-3}\\]Multiply top and bottom by \\(x+2\\):\\[=\\frac{2(x+2)}{1-3(x+2)}\\]\\[=\\frac{2x+4}{-3x-5}\\]The slide prints the denominator as \\(3x-5\\): the minus in front of 3x is lost. Check at \\(x=1\\): \\(g(1)=\\frac13\\) and \\(f\\left(\\frac13\\right)=-\\frac34\\). Our formula gives \\(\\frac{6}{-8}=-\\frac34\\), but \\(3x-5\\) would give \\(-3\\). ‡",
      "<b>Section example.</b> \\(f(x)=x^2+1\\), \\(h(x)=\\sqrt{2-x}\\).\\[f(h(x))=(\\sqrt{2-x})^2+1=3-x\\]\\[h(f(x))=\\sqrt{2-(x^2+1)}=\\sqrt{1-x^2}\\]\\[h(h(x))=\\sqrt{2-\\sqrt{2-x}}\\]",
      "<b>A trap in that example.</b> The board writes \\(f(h(4))=3-4=-1\\). But \\(h(4)=\\sqrt{-2}\\) is not a real number, so \\(f(h(4))\\) is <b>not defined</b>: the domain of \\(f\\circ h\\) is \\(x\\le 2\\). If you are asked, write the formula \\(3-x\\) <b>and</b> say that 4 is outside the domain. ‡",
      "<b>Domain of f(g(x)) ‡, in two conditions:</b> (1) x is in the domain of the inside function g, and (2) \\(g(x)\\) is in the domain of the outside function f. Find it <b>before</b> cancelling anything.",
      "<b>The long exam question, a model answer.</b> \\(f(x)=\\sqrt{x+1}\\), \\(g(x)=\\frac{1}{x-3}\\).<br>Domain of f: \\(x+1\\ge 0\\), so \\([-1,\\infty)\\). Domain of g: \\(x-3\\neq 0\\), so \\(\\mathbb{R}\\setminus\\{3\\}\\).\\[f(g(x))=\\sqrt{\\frac{1}{x-3}+1}\\]\\[=\\sqrt{\\frac{x-2}{x-3}}\\]A sign table gives its domain \\((-\\infty,2]\\cup(3,\\infty)\\).",
      "<b>The same question, the other order.</b>\\[g(f(x))=\\frac{1}{\\sqrt{x+1}-3}\\]Conditions: \\(x\\ge -1\\), and \\(\\sqrt{x+1}\\neq 3\\), so \\(x+1\\neq 9\\), \\(x\\neq 8\\). Domain \\([-1,\\infty)\\setminus\\{8\\}\\).",
      "<b>Read the question's last words.</b> The papers usually ask for the domains of <b>f(x) and g(x)</b> only. Write those two clearly first; the domain of the composition is extra unless it is asked.",
      "<b>More practice (class notes).</b><br>(1) \\(f=\\frac1x\\), \\(g=\\frac{1}{x^2+1}\\):\\[f(g(x))=x^2+1\\]\\[g(f(x))=\\frac{1}{\\frac{1}{x^2}+1}=\\frac{x^2}{1+x^2}\\]In the second one \\(x\\neq 0\\), because f comes first. ‡<br>(2) \\(f=2x^3+1\\), \\(g=\\sqrt[3]{\\frac{x-1}{2}}\\):\\[f(g(x))=2\\cdot\\frac{x-1}{2}+1=x\\]<br>(3) \\(f=\\frac{1}{x+2}\\), \\(g=\\frac{1-2x}{x}\\):\\[g(f(x))=\\frac{x}{x+2}\\cdot\\frac{x+2}{1}=x\\]Here \\(x\\neq -2\\), although the answer is only x. ‡"
     ],
     "fig": [
      "ca-compose"
     ],
     "figAt": {
      "ca-compose": 4
     },
     "figH": {
      "ca-compose": "Two machines in a row: which one works first?"
     }
    },
    {
     "h": "Zeros, the quadratic formula and intersecting graphs",
     "pts": [
      "<b>Zero of a function:</b> for a function f(x), all values of x such that \\(f(x)=0\\). Slide: \\(f(x)=x^2-1\\).\\[0=x^2-1\\]\\[x=\\pm1\\]",
      "<b>Quadratic formula:</b> for any equation \\(ax^2+bx+c=0\\)\\[x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\]There is no (real) solution if \\(b^2-4ac\\lt 0\\). If it equals 0 there is exactly one solution. ‡",
      "<b>Slide example.</b> \\(x^2+3x-2=0\\) with \\(a=1,\\ b=3,\\ c=-2\\).\\[x=\\frac{-3\\pm\\sqrt{3^2-4(1)(-2)}}{2}\\]\\[x=\\frac{-3\\pm\\sqrt{17}}{2}\\]These are the zeros of \\(f(x)=x^2+3x-2\\), about 0.56 and −3.56.",
      "<b>Method: points of intersection.</b> (1) Set the two formulas equal, because both equal y. (2) Move everything to one side. (3) Solve for x by factoring or by the formula. (4) Put each x in the <b>easier</b> equation to get y. (5) Write the answers as points.",
      "<b>Slide example.</b> \\(y=x^2-10x+9\\) and \\(y=x-9\\).\\[x^2-10x+9=x-9\\]\\[x^2-11x+18=0\\]\\[x=\\frac{11\\pm\\sqrt{121-72}}{2}=\\frac{11\\pm7}{2}\\]\\[x=9,\\quad x=2\\]",
      "<b>Then the y values</b> from \\(y=x-9\\): \\(9-9=0\\) and \\(2-9=-7\\). The points are \\((9,0)\\) and \\((2,-7)\\). The slide's graph shows the U-shaped curve and the line meeting at these two points.",
      "<b>Two lines.</b> \\(y=2x+1\\) and \\(x+y=10\\). Put the first in the second: \\(x+2x+1=10\\), so \\(x=3\\) and \\(y=7\\). Point \\((3,7)\\).",
      "<b>In a choice question</b> you can test each point: it must satisfy <b>both</b> equations. A wrong choice often satisfies only one."
     ],
     "fig": [
      "ca-meet"
     ],
     "figAt": {
      "ca-meet": 5
     },
     "figH": {
      "ca-meet": "Move the line: two points, one point, or none"
     }
    }
   ],
   "cards": [
    [
     "Rational number",
     "A number that may be written as a finite or infinite repeating decimal, i.e. in the form \\(\\frac mn\\) with m, n integers. Example: \\(-\\frac27\\)."
    ],
    [
     "Irrational number",
     "A number that has an infinite decimal representation whose digits form no repeating pattern. Example: \\(\\sqrt3\\)."
    ],
    [
     "Function (definition)",
     "A rule that assigns to each value of a real variable x exactly one value of another real variable y."
    ],
    [
     "Independent and dependent variable",
     "x is the independent variable (the argument, the input). y is the dependent variable (the output)."
    ],
    [
     "Domain and range",
     "Domain: the set of acceptable values for the variable x (the inputs). Range: the set of corresponding outputs."
    ],
    [
     "Graph of a function",
     "The set of all points \\((x,f(x))\\) where x is in the domain of f. Generally it forms a curve in the xy-plane."
    ],
    [
     "Vertical line test",
     "A curve in the xy-plane is the graph of a function if and only if each vertical line cuts or touches the curve at no more than one point."
    ],
    [
     "Domain of a polynomial",
     "All real numbers, \\(\\mathbb{R}\\), whatever the powers and the coefficients are."
    ],
    [
     "Domain of a fraction",
     "Set the denominator equal to 0, solve, and remove these values: \\(\\mathbb{R}\\setminus\\{\\text{zeros of the denominator}\\}\\)."
    ],
    [
     "Domain of a square root in the numerator",
     "Solve (what is under the root) \\(\\ge 0\\). The endpoint is included, so use a closed bracket [ ]."
    ],
    [
     "Domain of a square root in the denominator",
     "Solve (what is under the root) \\(\\gt 0\\). The endpoint is not included, so use an open bracket ( )."
    ],
    [
     "Domain of a cube root of a polynomial",
     "\\(\\mathbb{R}\\). A cube root accepts negative numbers: \\(\\sqrt[3]{-8}=-2\\)."
    ],
    [
     "Domain of f + h, f − h, f·h and of f/h",
     "Sum, difference and product: \\(D_f\\cap D_h\\). Quotient: \\(D_f\\cap D_h\\) and also remove every x with \\(h(x)=0\\)."
    ],
    [
     "What happens when you divide an inequality by a negative number?",
     "The inequality sign turns around. \\(-2x\\ge -10\\) becomes \\(x\\le 5\\)."
    ],
    [
     "Sign-table method in one line",
     "0 on one side, factor, mark the zeros on a line, test one number in each piece, choose the + or − pieces, never include a zero of the denominator."
    ],
    [
     "Quadratic, polynomial and rational function",
     "Quadratic: \\(ax^2+bx+c\\), \\(a\\neq 0\\). Polynomial: \\(a_nx^n+\\cdots+a_0\\), n a nonnegative integer. Rational: the quotient of two polynomials."
    ],
    [
     "\\((f\\circ g)(x)\\) and \\((g\\circ f)(x)\\)",
     "\\((f\\circ g)(x)=f(g(x))\\): g inside, f outside. \\((g\\circ f)(x)=g(f(x))\\): f inside, g outside. They are often different."
    ],
    [
     "The 3 steps of a composition",
     "(1) Rewrite it as \\(f(g(x))\\). (2) Replace each x in the outside function with the inside function. (3) Simplify the answer."
    ],
    [
     "Zero of a function",
     "For a function f(x), all values of x such that \\(f(x)=0\\)."
    ],
    [
     "Quadratic formula",
     "\\(x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\). There is no real solution if \\(b^2-4ac\\lt 0\\)."
    ],
    [
     "Points of intersection of two graphs",
     "Set the two formulas equal, solve for x, then put each x in the easier equation to get y. Write the answers as points (x, y)."
    ],
    [
     "Asymptote",
     "A line which is approached by the graph but never reached."
    ]
   ],
   "qa": [
    [
     "Find the domain of \\(f(x)=\\sqrt{3-2x-x^2}+\\sqrt{x^2+3x+2}\\).",
     "Each root needs its own condition. \\[D_1:\\ 3-2x-x^2\\ge 0\\] \\[(3+x)(1-x)\\ge 0\\] The sign is plus between \\(-3\\) and 1, so \\(D_1=[-3,1]\\). \\[D_2:\\ (x+2)(x+1)\\ge 0\\] The sign is plus outside the zeros, so \\(D_2=(-\\infty,-2]\\cup[-1,\\infty)\\). The domain is the intersection: \\[D_1\\cap D_2=[-3,-2]\\cup[-1,1]\\]",
     "Lecture example 1.23"
    ],
    [
     "Find the domain of \\(f(x)=\\frac{2-x}{3+x}-\\frac{x+5}{\\sqrt{x^2+2x-3}}\\).",
     "First fraction: \\(3+x\\neq 0\\), so \\(x\\neq -3\\). Second fraction: the root is in the denominator, so it must be greater than 0. \\[x^2+2x-3\\gt 0\\] \\[(x-1)(x+3)\\gt 0\\] \\[D_2=(-\\infty,-3)\\cup(1,\\infty)\\] The number \\(-3\\) is already outside \\(D_2\\), so the domain of f is \\((-\\infty,-3)\\cup(1,\\infty)\\).",
     "Lecture example 1.23"
    ],
    [
     "Find the domain of \\(f(x)=\\frac{x-8}{x^2+3x+2}\\) and solve \\(f(x)\\le 0\\).",
     "Factor the denominator: \\((x+2)(x+1)\\). It is zero at \\(-2\\) and \\(-1\\), so the domain is \\(\\mathbb{R}\\setminus\\{-2,-1\\}\\). Mark \\(-2,-1,8\\) on a line and test one number in each piece. At \\(x=-3\\): \\(\\frac{-11}{2}\\), minus. At \\(x=-1.5\\): \\(\\frac{-9.5}{-0.25}\\), plus. At \\(x=0\\): \\(\\frac{-8}{2}\\), minus. At \\(x=9\\): \\(\\frac{1}{110}\\), plus. We need minus or zero: \\[SS=(-\\infty,-2)\\cup(-1,8]\\] 8 is included (zero of the numerator); \\(-2\\) and \\(-1\\) are not.",
     "Lecture example 1.24"
    ],
    [
     "Find the domain of (1) \\(y=\\sqrt{6+x-x^2}\\) and (2) \\(y=\\frac{\\sqrt{2x-3}}{x^2-5x+4}\\).",
     "(1) \\(6+x-x^2\\ge 0\\). Multiply by \\(-1\\) and turn the sign: \\[(x+2)(x-3)\\le 0\\] The product is minus between the zeros, so the domain is \\([-2,3]\\). (2) The root needs \\(2x-3\\ge 0\\), so \\(x\\ge\\frac32\\). The denominator \\((x-1)(x-4)\\) must not be zero, so \\(x\\neq 1\\) and \\(x\\neq 4\\). Since 1 is smaller than \\(\\frac32\\), only 4 has to be removed: \\[D=\\left[\\tfrac32,\\infty\\right)\\setminus\\{4\\}\\]",
     "Lecture example (section)"
    ],
    [
     "If \\(f(x)=x^2+1\\) and \\(h(x)=\\sqrt{2-x}\\), find \\(f\\circ h\\), \\(h\\circ f\\) and \\(h\\circ h\\).",
     "\\[f(h(x))=(\\sqrt{2-x})^2+1\\] \\[=2-x+1=3-x\\] (for \\(x\\le 2\\), the domain of h). \\[h(f(x))=\\sqrt{2-(x^2+1)}\\] \\[=\\sqrt{1-x^2}\\] \\[h(h(x))=\\sqrt{2-\\sqrt{2-x}}\\] The value \\(f(h(4))\\) does not exist in the real numbers, because \\(h(4)=\\sqrt{-2}\\); the board writes \\(3-4=-1\\) from the simplified formula. ‡",
     "Lecture example (section)"
    ],
    [
     "Given \\(f(x)=\\frac{2}{x-3}\\) and \\(g(x)=\\frac{1}{x+2}\\), find \\(f+g\\), \\(f-g\\), \\(f\\cdot g\\), \\(\\frac fg\\) and \\(f(g(x))\\).",
     "\\[f+g=\\frac{2(x+2)+(x-3)}{(x-3)(x+2)}\\] \\[=\\frac{3x+1}{x^2-x-6}\\] \\[f-g=\\frac{2x+4-(x-3)}{(x-3)(x+2)}\\] \\[=\\frac{x+7}{x^2-x-6}\\] \\[f\\cdot g=\\frac{2}{x^2-x-6}\\] \\[\\frac fg=\\frac{2}{x-3}\\cdot\\frac{x+2}{1}=\\frac{2x+4}{x-3}\\] \\[f(g(x))=\\frac{2}{\\frac{1}{x+2}-3}=\\frac{2x+4}{-3x-5}\\] (The slide lost the minus of \\(-3x\\). ‡)",
     "Lecture example"
    ],
    [
     "Find the points of intersection of \\(y=x^2-10x+9\\) and \\(y=x-9\\).",
     "Both equal y, so set them equal. \\[x^2-10x+9=x-9\\] \\[x^2-11x+18=0\\] \\[x=\\frac{11\\pm\\sqrt{121-72}}{2}=\\frac{11\\pm7}{2}\\] So \\(x=9\\) or \\(x=2\\). From \\(y=x-9\\): \\(y=0\\) and \\(y=-7\\). The points are \\((9,0)\\) and \\((2,-7)\\).",
     "Lecture example"
    ],
    [
     "Find the domain and the range of \\(s(x)=\\frac{\\sqrt{x-4}}{x^2-25}\\) and of \\(h(x)=\\frac{x^2-1}{x-1}\\).",
     "For s: \\(x-4\\ge 0\\) gives \\(x\\ge 4\\), and \\(x^2-25\\neq 0\\) gives \\(x\\neq\\pm5\\). Domain \\([4,5)\\cup(5,\\infty)\\). From 4 to 5 the outputs go from 0 down to \\(-\\infty\\); after 5 they are all the positive numbers, so the range is \\(\\mathbb{R}\\). For h: \\(x\\neq 1\\), so the domain is \\(\\mathbb{R}\\setminus\\{1\\}\\). For these x, \\(h(x)=x+1\\), which never equals 2 because x is never 1. Range \\(\\mathbb{R}\\setminus\\{2\\}\\).",
     "Book exercise"
    ],
    [
     "Let \\(f(x)=\\frac{1}{x+2}\\) and \\(g(x)=\\sqrt{x-1}\\). Find \\(f(g(x))\\), \\(g(f(x))\\), the domains of f and g, and the domains of the two compositions.",
     "Domain of f: \\(\\mathbb{R}\\setminus\\{-2\\}\\). Domain of g: \\([1,\\infty)\\). \\[f(g(x))=\\frac{1}{\\sqrt{x-1}+2}\\] The root is never negative, so the denominator is at least 2; the domain is \\([1,\\infty)\\). \\[g(f(x))=\\sqrt{\\frac{1}{x+2}-1}\\] \\[=\\sqrt{\\frac{-x-1}{x+2}}\\] We need \\(\\frac{-x-1}{x+2}\\ge 0\\). The sign is plus only between \\(-2\\) and \\(-1\\), so the domain is \\((-2,-1]\\)."
    ],
    [
     "State the definitions of a function and its domain, and explain how the vertical line test works. Why is a circle not the graph of a function?",
     "A function is a rule that assigns to each value of a real variable x exactly one value of another real variable y. Its domain is the set of acceptable values for x. Vertical line test: a curve is the graph of a function if and only if each vertical line cuts or touches it at no more than one point. A vertical line through the inside of a circle meets it at two points, so one x has two y values, which the definition does not allow."
    ]
   ],
   "quiz": [
    {
     "q": "If \\(f(x)=x^2+4x+3\\), find \\(f(a-2)\\).",
     "o": [
      [
       "\\(a^2+4a+1\\)",
       "This is \\(f(a)-2\\): the 2 was subtracted from the output instead of being put inside the function."
      ],
      [
       "\\(a^2+4a-9\\)",
       "This comes from writing \\((a-2)^2=a^2-4\\) and losing the middle term \\(-4a\\) of the square."
      ],
      [
       "\\(a^2-1\\)",
       "Correct. \\((a-2)^2+4(a-2)+3=a^2-4a+4+4a-8+3\\); the terms \\(-4a\\) and \\(+4a\\) cancel, and the numbers left give \\(4-8+3=-1\\)."
      ],
      [
       "\\(a^2+5\\)",
       "This comes from writing \\(4(a-2)=4a-2\\): the 4 was not multiplied by the second term in the bracket."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "The point \\((3,12)\\) is on the graph of \\(f(x)=\\left(x-\\frac12\\right)(x+2)\\).",
     "o": [
      [
       "True",
       "To be on the graph, f(3) must be exactly 12, but \\(f(3)=2.5\\times5=12.5\\). Being close is not enough."
      ],
      [
       "False",
       "Correct. \\(f(3)=(2.5)(5)=12.5\\), and the y of the point is 12, so the point is not on the graph."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Given \\(f(x)=\\frac{2}{x-3}\\) and \\(g(x)=\\frac{1}{x+2}\\), then \\(f(x)+g(x)\\) is",
     "o": [
      [
       "\\(\\frac{3x+1}{x^2-x-6}\\)",
       "Correct. Common denominator: \\(\\frac{2(x+2)+(x-3)}{(x-3)(x+2)}\\), and \\(2x+4+x-3=3x+1\\)."
      ],
      [
       "\\(\\frac{3}{2x-1}\\)",
       "This adds the tops together and the bottoms together. Fractions need a common denominator first."
      ],
      [
       "\\(\\frac{x+7}{x^2-x-6}\\)",
       "This is \\(f(x)-g(x)\\): the numerator is \\(2x+4-(x-3)\\), a subtraction instead of an addition."
      ],
      [
       "\\(\\frac{2}{x^2-x-6}\\)",
       "This is the product \\(f(x)\\cdot g(x)\\), top times top and bottom times bottom, not the sum."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Given \\(f(x)=\\frac{2}{x-3}\\) and \\(g(x)=\\frac{1}{x+2}\\), then \\(f(g(x))\\) is",
     "o": [
      [
       "\\(\\frac{2x+4}{3x-5}\\)",
       "The minus of \\(-3x\\) is lost (the slide is printed like this). At \\(x=0\\) the true value is \\(-\\frac45\\), and so is this one, but at \\(x=1\\) it gives \\(-3\\) instead of \\(-\\frac34\\)."
      ],
      [
       "\\(\\frac{x-3}{2x-4}\\)",
       "This is \\(g(f(x))\\), the other order: f was put inside g instead of g inside f."
      ],
      [
       "\\(\\frac{2}{x^2-x-6}\\)",
       "This is the product \\(f(x)\\cdot g(x)\\). Composition means putting one function inside the other, not multiplying."
      ],
      [
       "\\(\\frac{2x+4}{-3x-5}\\)",
       "Correct. \\(\\frac{2}{\\frac{1}{x+2}-3}\\); multiply top and bottom by \\(x+2\\): \\(\\frac{2(x+2)}{1-3x-6}\\)."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "The points of intersection of \\(y=x^2-10x+9\\) and \\(y=x-9\\) are",
     "o": [
      [
       "\\((9,0)\\) and \\((2,7)\\)",
       "The sign of the second y is wrong: \\(2-9=-7\\), not 7. The point must satisfy \\(y=x-9\\)."
      ],
      [
       "\\((9,0)\\) and \\((2,-7)\\)",
       "Correct. \\(x^2-11x+18=0\\) gives 9 and 2, and \\(y=x-9\\) gives 0 and \\(-7\\)."
      ],
      [
       "\\((1,0)\\) and \\((9,0)\\)",
       "These are the zeros of \\(x^2-10x+9\\), where the curve meets the x-axis, not where it meets the line."
      ],
      [
       "\\((-9,-18)\\) and \\((-2,-11)\\)",
       "The signs of x were read from the factors: \\((x-9)(x-2)=0\\) gives \\(+9\\) and \\(+2\\), not \\(-9\\) and \\(-2\\)."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "The domain of \\(f(x)=\\sqrt{3-2x-x^2}+\\sqrt{x^2+3x+2}\\) is",
     "o": [
      [
       "\\([-3,1]\\)",
       "This uses the first root only. At \\(x=-1.5\\) the second root is \\(\\sqrt{-0.25}\\), which is not a real number."
      ],
      [
       "\\((-\\infty,-2]\\cup[-1,\\infty)\\)",
       "This uses the second root only. At \\(x=5\\) the first root is \\(\\sqrt{-32}\\), which is not a real number."
      ],
      [
       "\\([-3,-2]\\cup[-1,1]\\)",
       "Correct. The first root gives \\([-3,1]\\), the second \\((-\\infty,-2]\\cup[-1,\\infty)\\), and this is their intersection."
      ],
      [
       "\\((-\\infty,\\infty)\\)",
       "This is the union of the two conditions. In a sum both roots must exist, so we need the intersection."
      ]
     ],
     "a": 2,
     "src": "Lecture example 1.23"
    },
    {
     "q": "The solution set of \\(\\frac{x-8}{x^2+3x+2}\\le 0\\) is",
     "o": [
      [
       "\\((-\\infty,-2)\\cup(-1,8]\\)",
       "Correct. The signs around \\(-2,-1,8\\) are −, +, −, +; we take the minus pieces and include 8, the zero of the top."
      ],
      [
       "\\((-2,-1)\\cup[8,\\infty)\\)",
       "These are the pieces where the fraction is plus, so this solves \\(\\ge 0\\), the opposite inequality."
      ],
      [
       "\\((-\\infty,-2]\\cup[-1,8]\\)",
       "The closed brackets at \\(-2\\) and \\(-1\\) are wrong: the denominator is 0 there, so the fraction does not exist."
      ],
      [
       "\\((-\\infty,8]\\)",
       "This solves only \\(x-8\\le 0\\) and ignores the sign of the denominator, which is negative between \\(-2\\) and \\(-1\\)."
      ]
     ],
     "a": 0,
     "src": "Lecture example 1.24"
    },
    {
     "q": "The domain of \\(y=\\sqrt{6+x-x^2}\\) is",
     "o": [
      [
       "\\([-3,2]\\)",
       "The signs of the zeros are reversed. At \\(x=-3\\) we get \\(6-3-9=-6\\) under the root, which is not allowed."
      ],
      [
       "\\((-\\infty,-2]\\cup[3,\\infty)\\)",
       "After multiplying by \\(-1\\) the sign was not turned around. At \\(x=4\\) we get \\(6+4-16=-6\\) under the root."
      ],
      [
       "\\((-2,3)\\)",
       "The ends must be included: at \\(-2\\) and at 3 the value under the root is 0, and \\(\\sqrt0=0\\) is fine."
      ],
      [
       "\\([-2,3]\\)",
       "Correct. \\(6+x-x^2\\ge 0\\) becomes \\((x+2)(x-3)\\le 0\\), which holds between the two zeros, ends included."
      ]
     ],
     "a": 3,
     "src": "Lecture example (section)"
    },
    {
     "q": "The domain of \\(y=\\frac{\\sqrt{2x-3}}{x^2-5x+4}\\) is",
     "o": [
      [
       "\\(\\mathbb{R}\\setminus\\{1,4\\}\\)",
       "This looks at the denominator only. At \\(x=0\\) the root is \\(\\sqrt{-3}\\), which is not a real number."
      ],
      [
       "\\(\\left[\\frac32,\\infty\\right)\\setminus\\{4\\}\\)",
       "Correct. The root needs \\(x\\ge\\frac32\\); the denominator is 0 at 1 and 4, and 1 is already outside."
      ],
      [
       "\\(\\left[\\frac32,\\infty\\right)\\)",
       "This looks at the root only. At \\(x=4\\) the denominator is \\(16-20+4=0\\), so 4 must be removed."
      ],
      [
       "\\(\\left(\\frac32,\\infty\\right)\\setminus\\{4\\}\\)",
       "The bracket at \\(\\frac32\\) must be closed: the root is on top, so it may be 0, and the denominator there is not 0."
      ]
     ],
     "a": 1,
     "src": "Lecture example (section)"
    },
    {
     "q": "For \\(g(x)=\\frac{6x-2}{3x-4}\\), which statement is right?",
     "o": [
      [
       "Domain \\(x\\neq\\frac13\\), range \\(y\\neq 2\\)",
       "\\(\\frac13\\) is the zero of the numerator. There g equals 0, which is a normal value; only the denominator restricts x."
      ],
      [
       "Domain \\(x\\neq 2\\), range \\(y\\neq\\frac43\\)",
       "The two numbers are exchanged: \\(\\frac43\\) is the forbidden input and 2 is the output that never appears."
      ],
      [
       "Domain \\(x\\neq\\frac43\\), range \\(y\\neq 2\\)",
       "Correct. \\(3x-4=0\\) at \\(\\frac43\\), and the horizontal asymptote is \\(y=\\frac63=2\\), a value never reached."
      ],
      [
       "Domain \\(x\\neq\\frac43\\), range \\(\\mathbb{R}\\)",
       "The range is not all numbers: \\(\\frac{6x-2}{3x-4}=2\\) would give \\(-2=-8\\), which is impossible."
      ]
     ],
     "a": 2,
     "src": "Book example"
    },
    {
     "q": "The domain of \\(s(x)=\\frac{\\sqrt{x-4}}{x^2-25}\\) is",
     "o": [
      [
       "\\(\\mathbb{R}\\setminus\\{-5,5\\}\\)",
       "This is the condition of the denominator only. At \\(x=0\\) the root is \\(\\sqrt{-4}\\), not a real number."
      ],
      [
       "\\([4,\\infty)\\)",
       "This is the condition of the root only. At \\(x=5\\) the denominator is \\(25-25=0\\)."
      ],
      [
       "\\((5,\\infty)\\)",
       "It loses the numbers from 4 up to 5: \\(s(4)=\\frac{0}{-9}=0\\) is defined, and so is \\(s(4.5)\\)."
      ],
      [
       "\\([4,5)\\cup(5,\\infty)\\)",
       "Correct. The root needs \\(x\\ge 4\\) and the denominator needs \\(x\\neq\\pm5\\); of these only 5 is inside."
      ]
     ],
     "a": 3,
     "src": "Book exercise"
    },
    {
     "q": "If \\(h(x)=3x-5\\) and \\(g(x)=2x^2-7x\\), then \\((g\\circ h)(x)\\) is",
     "o": [
      [
       "\\(18x^2-81x+85\\)",
       "Correct. Put \\(3x-5\\) in place of both x in g: \\(2(9x^2-30x+25)-7(3x-5)=18x^2-60x+50-21x+35\\)."
      ],
      [
       "\\(6x^2-21x-5\\)",
       "This is \\((h\\circ g)(x)=3(2x^2-7x)-5\\), the composition in the opposite order."
      ],
      [
       "\\(18x^2-21x+85\\)",
       "This squares \\(3x-5\\) as \\(9x^2+25\\) and loses the middle term \\(-30x\\)."
      ],
      [
       "\\(18x^2-81x+15\\)",
       "The sign of the last product is wrong: \\(-7\\times(-5)=+35\\), so the constant is \\(50+35\\), not \\(50-35\\)."
      ]
     ],
     "a": 0,
     "src": "Book example"
    },
    {
     "q": "The vertical line \\(x=5\\) is the graph of a function.",
     "o": [
      [
       "True",
       "A function needs exactly one y for each x; here \\(x=5\\) goes with every y. It is \\(y=5\\) (horizontal) that is a function."
      ],
      [
       "False",
       "Correct. For the single input \\(x=5\\) there are infinitely many y values, so it fails the vertical line test."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which of these numbers is irrational?",
     "o": [
      [
       "\\(0.121212\\ldots\\)",
       "It is infinite but it repeats the block 12, so it is rational: it equals \\(\\frac{12}{99}\\)."
      ],
      [
       "\\(-\\frac{22}{7}\\)",
       "It is written as a quotient of two integers, so it is rational. It is only an approximation of \\(-\\pi\\)."
      ],
      [
       "\\(\\sqrt7\\)",
       "Correct. \\(\\sqrt7=2.6457\\ldots\\) has infinitely many digits with no repeating pattern."
      ],
      [
       "\\(\\sqrt{49}\\)",
       "A root sign does not always mean irrational: \\(\\sqrt{49}=7=\\frac71\\), a whole number."
      ]
     ],
     "a": 2
    },
    {
     "q": "If \\(f(x)=x^2-3x\\), then \\(f(-2)\\) is",
     "o": [
      [
       "\\(-2\\)",
       "This is \\(4-6\\): the minus of \\(-3\\) times \\(-2\\) was lost. \\(-3\\times(-2)=+6\\)."
      ],
      [
       "\\(2\\)",
       "This is \\(-4+6\\): the square was taken as \\(-4\\), but \\((-2)^2=+4\\)."
      ],
      [
       "\\(-10\\)",
       "Both signs are wrong here: \\(-4-6\\). Put \\(-2\\) inside brackets when you substitute."
      ],
      [
       "\\(10\\)",
       "Correct. \\((-2)^2-3(-2)=4+6=10\\); the square of a negative number is positive."
      ]
     ],
     "a": 3
    },
    {
     "q": "The domain of \\(f(x)=\\frac{x-1}{x^2-5x-14}\\) is",
     "o": [
      [
       "\\(\\mathbb{R}\\setminus\\{-2,7\\}\\)",
       "Correct. The denominator factors as \\((x+2)(x-7)\\), which is zero at \\(-2\\) and at 7."
      ],
      [
       "\\(\\mathbb{R}\\setminus\\{-7,2\\}\\)",
       "The signs are reversed: at \\(x=2\\) the denominator is \\(4-10-14=-20\\), so 2 is allowed."
      ],
      [
       "\\(\\mathbb{R}\\setminus\\{1\\}\\)",
       "1 is the zero of the numerator. There \\(f(1)=0\\), which is defined; look at the denominator instead."
      ],
      [
       "\\(\\mathbb{R}\\setminus\\{-2,1,7\\}\\)",
       "Removing 1 as well is wrong: \\(f(1)=\\frac{0}{-18}=0\\) is a normal value."
      ]
     ],
     "a": 0
    },
    {
     "q": "The zeros of \\(f(x)=2x^2-7x+3\\) are",
     "o": [
      [
       "\\(1\\) and \\(6\\)",
       "This divides by 2 instead of \\(2a=4\\) in the quadratic formula: \\(\\frac{7\\pm5}{2}\\)."
      ],
      [
       "\\(\\frac12\\) and \\(3\\)",
       "Correct. The formula gives \\(x=\\frac{7\\pm\\sqrt{49-24}}{4}=\\frac{7\\pm5}{4}\\), that is 3 and \\(\\frac12\\)."
      ],
      [
       "\\(-\\frac12\\) and \\(-3\\)",
       "This uses b instead of \\(-b\\) in the formula. Here \\(b=-7\\), so \\(-b=+7\\)."
      ],
      [
       "No real zeros",
       "\\(b^2-4ac=49-24=25\\) is positive, so there are two real zeros. There are none only when it is negative."
      ]
     ],
     "a": 1
    },
    {
     "q": "The domain of \\(f(x)=\\sqrt{10-2x}+\\frac{3}{x-1}\\) is",
     "o": [
      [
       "\\([5,\\infty)\\)",
       "The sign was not turned around when dividing by \\(-2\\). At \\(x=6\\) the root is \\(\\sqrt{-2}\\)."
      ],
      [
       "\\((-\\infty,5)\\setminus\\{1\\}\\)",
       "5 must be included: the root is not in a denominator, so \\(\\sqrt{10-10}=0\\) is allowed."
      ],
      [
       "\\((-\\infty,5]\\setminus\\{1\\}\\)",
       "Correct. \\(10-2x\\ge 0\\) gives \\(x\\le 5\\), and the fraction needs \\(x\\neq 1\\)."
      ],
      [
       "\\((-\\infty,5]\\)",
       "This forgets the fraction: at \\(x=1\\) it is \\(\\frac30\\), which is not defined."
      ]
     ],
     "a": 2
    },
    {
     "q": "The domain of the function \\(f(x)=x^7+2x+5\\) is",
     "o": [
      [
       "\\(\\mathbb{R}\\)",
       "Correct. It is a polynomial: there is no denominator and no root, so every real number is allowed. (L1, Polynomial Functions and Domain)"
      ],
      [
       "\\(4\\)",
       "A domain is a set of allowed x values, not a single number such as 4."
      ],
      [
       "\\(\\mathbb{R}\\setminus\\{3\\}\\)",
       "Nothing goes wrong at \\(x=3\\): \\(f(3)=2187+6+5=2198\\), so 3 must not be removed."
      ],
      [
       "\\(\\mathbb{R}\\setminus\\{1\\}\\)",
       "Nothing goes wrong at \\(x=1\\): \\(f(1)=1+2+5=8\\), so 1 must not be removed."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The domain of the function \\(f(x)=\\frac{1}{x-4}\\) is",
     "o": [
      [
       "\\(\\mathbb{R}\\)",
       "At \\(x=4\\) we get \\(\\frac10\\), which is not defined, so the domain cannot be all real numbers."
      ],
      [
       "\\(\\mathbb{R}/\\{4\\}\\)",
       "Correct. The denominator is zero only at \\(x=4\\), so we remove 4 from the real numbers. (The paper writes / for \"without\".) (L1, Domain of a Function)"
      ],
      [
       "4",
       "4 is the only number that is <b>not</b> allowed; this option gives exactly the excluded value."
      ],
      [
       "7",
       "7 is one allowed input (\\(f(7)=\\frac13\\)), but the domain is the set of all allowed inputs."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The domain of \\(\\frac{x}{\\sqrt{x^2-9}}\\) is",
     "o": [
      [
       "\\(]-\\infty,-3[\\,\\cup\\,]3,\\infty[\\)",
       "Correct. The root is in the denominator, so \\(x^2-9\\gt 0\\), that is \\(x\\lt -3\\) or \\(x\\gt 3\\). (L1, Domain of a Function)"
      ],
      [
       "\\([-3,3[\\)",
       "Inside this interval the root fails: at \\(x=0\\) we get \\(\\sqrt{-9}\\), which is not a real number."
      ],
      [
       "\\(]3,5[\\)",
       "These numbers are allowed, but so are 10 and −4, so it is only a small part of the domain. (The paper prints a dot, ]3.5[, clearly meant as ]3,5[.)"
      ],
      [
       "\\([2,1]\\)",
       "This is not a proper interval (it starts at 2 and ends at 1), and at \\(x=2\\) the root is \\(\\sqrt{-5}\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The domain of \\(f(x)=\\sqrt{x-5}\\) is",
     "o": [
      [
       "\\([5,\\infty[\\)",
       "Correct. We need \\(x-5\\ge 0\\), so \\(x\\ge 5\\), and 5 itself is allowed because \\(\\sqrt0=0\\). (L1, Domain of a Function)"
      ],
      [
       "\\(]5,\\infty[\\)",
       "The open bracket throws away \\(x=5\\), but \\(f(5)=\\sqrt0=0\\) is defined, so 5 must be included."
      ],
      [
       "\\([2,\\infty]\\)",
       "It lets in \\(x=2\\), where the root is \\(\\sqrt{-3}\\), which is not a real number."
      ],
      [
       "\\([4,\\infty]\\)",
       "It lets in \\(x=4\\), where the root is \\(\\sqrt{-1}\\), which is not a real number."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The domain of \\(f(x)=\\sqrt{x-6}\\) is",
     "o": [
      [
       "\\([6,0]\\)",
       "It is not a proper interval (6 is bigger than 0), and at \\(x=0\\) the root is \\(\\sqrt{-6}\\)."
      ],
      [
       "\\([6,\\infty[\\)",
       "Correct. We need \\(x-6\\ge 0\\), so \\(x\\ge 6\\), with 6 included. (L1, Domain of a Function)"
      ],
      [
       "\\(]6,1[\\)",
       "It is not a proper interval (6 is bigger than 1), and at \\(x=1\\) the root is \\(\\sqrt{-5}\\)."
      ],
      [
       "\\(2x\\)",
       "\\(2x\\) is an expression, not a set of allowed x values, so it cannot be a domain."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The domain of the function \\(f(x)=\\sqrt{x+2}\\) is",
     "o": [
      [
       "\\(D_f=[-2,\\infty[\\)",
       "Correct. We need \\(x+2\\ge 0\\), so \\(x\\ge -2\\); −2 is included. (L1, Domain of a Function)"
      ],
      [
       "\\(D_f=[-3,2]\\)",
       "It includes \\(x=-3\\), where the root is \\(\\sqrt{-1}\\), and it leaves out allowed values such as 5."
      ],
      [
       "\\(D_f=]\\infty,3]\\)",
       "It is written wrongly (it starts at \\(\\infty\\)) and it stops at 3, although \\(f(7)=3\\) is defined."
      ],
      [
       "\\(D_f=[1,2]\\)",
       "These values are allowed but they are only a small part: \\(f(0)=\\sqrt2\\) is defined too."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "The domain of the function \\(f(x)=x^8+3x+4\\) is",
     "o": [
      [
       "\\(\\mathbb{R}\\)",
       "Correct. A polynomial has no denominator and no root, so every real number is allowed. (L1, Polynomial Functions and Domain)"
      ],
      [
       "4",
       "4 is the constant term (the value at \\(x=0\\)); a domain is a set of x values."
      ],
      [
       "\\(\\mathbb{R}\\setminus\\{3\\}\\)",
       "Nothing is undefined at \\(x=3\\): there is no denominator that becomes zero there."
      ],
      [
       "\\(\\mathbb{R}\\setminus\\{1\\}\\)",
       "Nothing is undefined at \\(x=1\\): \\(f(1)=1+3+4=8\\), a normal value, so 1 stays in the domain."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "The domain of the function \\(f(x)=\\frac{x}{x-2}\\) is \\(\\mathbb{R}/\\{1\\}\\).",
     "o": [
      [
       "True",
       "At \\(x=1\\) the function is fine: \\(f(1)=\\frac{1}{-1}=-1\\). The value to remove is 2, not 1."
      ],
      [
       "False",
       "Correct. False. The denominator \\(x-2\\) is zero at \\(x=2\\), so the domain is \\(\\mathbb{R}\\setminus\\{2\\}\\). (L1, Domain of a Function)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The domain of the function \\(F(x)=x^3+4x^2+2x+1\\) is",
     "o": [
      [
       "\\(\\mathbb{R}\\)",
       "Correct. It is a polynomial, so every real number is allowed. (L1, Polynomial Functions and Domain)"
      ],
      [
       "4",
       "4 is the coefficient of \\(x^2\\); a domain is a set of x values, not one coefficient."
      ],
      [
       "3",
       "3 is the degree of the polynomial, which does not limit the values of x."
      ],
      [
       "\\(2x\\)",
       "\\(2x\\) is one term of the function, not a set of allowed x values."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The domain of the function \\(f(x)=\\sqrt{4-x}+\\frac{2}{x+1}\\) is",
     "o": [
      [
       "\\(]-\\infty,4]\\setminus\\{-1\\}\\)",
       "Correct. The root needs \\(x\\le 4\\), the fraction needs \\(x\\neq -1\\), and we take what satisfies both. (L1, Example 1.23 (1), the same function)"
      ],
      [
       "\\([0,\\infty[\\)",
       "It includes \\(x=5\\), where \\(\\sqrt{4-5}=\\sqrt{-1}\\) is not a real number, so 5 cannot be in the domain."
      ],
      [
       "\\([4,\\infty[\\)",
       "This is the wrong direction: for \\(x\\gt 4\\) the root is of a negative number."
      ],
      [
       "\\(]2,4[\\)",
       "These values are allowed but it is only a small part: \\(f(0)=2+2=4\\) is defined too."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The domain of the function \\(f(x)=\\frac{2x}{x^2-4}\\) is",
     "o": [
      [
       "\\(\\mathbb{R}\\)",
       "At \\(x=2\\) the denominator is \\(4-4=0\\), so not every real number is allowed."
      ],
      [
       "\\(\\mathbb{R}/\\{-2\\}\\)",
       "It removes −2 but forgets that \\(x=2\\) also makes the denominator zero."
      ],
      [
       "\\(\\mathbb{R}/\\{4\\}\\)",
       "At \\(x=4\\) the denominator is \\(16-4=12\\), so 4 is allowed; the zeros are at 2 and −2."
      ],
      [
       "\\(\\mathbb{R}/\\{-2,2\\}\\)",
       "Correct. \\(x^2-4=0\\) gives \\(x=2\\) and \\(x=-2\\), so both are removed. (L1, Domain of a Function)"
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "The domain of the function \\(f(x)=\\frac{x^2}{\\sqrt{3-x}}\\) is",
     "o": [
      [
       "\\(]-\\infty,3[\\)",
       "Correct. The root is in the denominator, so \\(3-x\\gt 0\\), that is \\(x\\lt 3\\). (L1, Example 1.22, the same function)"
      ],
      [
       "\\(\\mathbb{R}/3\\)",
       "Removing 3 is not enough: at \\(x=5\\) the root is \\(\\sqrt{-2}\\), which is not real."
      ],
      [
       "\\(\\mathbb{R}/4\\)",
       "4 has no special role, and this choice still lets in \\(x=3\\), where the denominator is 0."
      ],
      [
       "\\([3,\\infty[\\)",
       "This is the wrong side: at \\(x=3\\) the denominator is 0 and beyond it the root is of a negative number."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The domain of the function \\(f(x)=x^5+3x+4\\) is",
     "o": [
      [
       "\\(\\mathbb{R}\\)",
       "Correct. It is a polynomial, so every real number is allowed. (L1, Polynomial Functions and Domain)"
      ],
      [
       "4",
       "4 is the constant term \\(f(0)\\); a domain is a set of x values, not one number."
      ],
      [
       "\\(\\mathbb{R}\\setminus\\{3\\}\\)",
       "Nothing goes wrong at \\(x=3\\): there is no denominator that becomes zero."
      ],
      [
       "\\(\\mathbb{R}\\setminus\\{1\\}\\)",
       "Nothing goes wrong at \\(x=1\\): \\(f(1)=1+3+4=8\\), a normal value, so 1 stays in the domain."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "The domain of the function \\(f(x)=\\sqrt{4-x}+\\frac{2}{x+1}\\) is",
     "o": [
      [
       "\\((-\\infty,4]\\setminus\\{-1\\}\\)",
       "Correct. The root needs \\(x\\le 4\\) and the fraction needs \\(x\\neq -1\\). 4 itself is allowed because \\(\\sqrt0=0\\). (L1, Example 1.23 (1), the same function: the lecture's answer is \\((-\\infty,4]\\setminus\\{-1\\}\\). The photo is too blurred to read the bracket after 4 surely, but this is the only choice that takes every number up to 4 and leaves out only −1.)"
      ],
      [
       "\\((-\\infty,4)\\)",
       "It keeps \\(x=-1\\), where the fraction is \\(\\frac20\\), which is not defined. It also drops 4, although \\(f(4)=\\frac25\\) is fine."
      ],
      [
       "(3,-3)",
       "It is not a proper interval: it starts at 3 and ends at −3, and x must be allowed up to 4."
      ],
      [
       "(2,4)",
       "These values are allowed but \\(x=0\\) is allowed too: \\(f(0)=2+2=4\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "The domain of the function \\(f(x)=\\frac{1}{\\sqrt{x^2-4}}\\) is",
     "o": [
      [
       "(-2,2)",
       "Inside this interval \\(x^2-4\\) is negative: at \\(x=0\\) the root is \\(\\sqrt{-4}\\)."
      ],
      [
       "\\((-\\infty,-2)\\cup(2,\\infty)\\)",
       "Correct. The root is in the denominator, so \\(x^2-4\\gt 0\\), that is \\(x\\lt -2\\) or \\(x\\gt 2\\). (L1, Domain of a Function)"
      ],
      [
       "\\((2,\\infty)\\)",
       "It forgets the negative side: \\(x=-3\\) gives \\(\\frac{1}{\\sqrt5}\\), which is fine."
      ],
      [
       "\\(\\mathbb{R}\\)",
       "At \\(x=2\\) the denominator is 0 and at \\(x=0\\) the root is not real, so not all numbers work."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "The domain of the function \\(f(x)=x^4+2x+\\sqrt x+\\frac1x\\) is",
     "o": [
      [
       "\\(\\mathbb{R}\\)",
       "Negative numbers fail because of \\(\\sqrt x\\), and 0 fails because of \\(\\frac1x\\)."
      ],
      [
       "\\(\\mathbb{R}\\setminus\\{0\\}\\)",
       "It takes care of \\(\\frac1x\\) only: at \\(x=-1\\) the term \\(\\sqrt{-1}\\) is not real."
      ],
      [
       "\\((0,\\infty)\\)",
       "Correct. \\(\\sqrt x\\) needs \\(x\\ge 0\\) and \\(\\frac1x\\) needs \\(x\\neq 0\\); together \\(x\\gt 0\\). (L1, Domain of a Function)"
      ],
      [
       "None of above",
       "The right set \\((0,\\infty)\\) is written in choice c, so \"none\" is false."
      ]
     ],
     "a": 2,
     "src": "Exam 2021/22, Exam 2017/18"
    },
    {
     "q": "Let \\(f(x)=\\sqrt{x+3},\\ g(x)=\\frac{1}{x-2}\\). Then \\((f\\circ g)(x)\\) is",
     "o": [
      [
       "\\(\\sqrt{x+1}\\)",
       "It adds \\(x-2\\) and 3 as if g were \\(x-2\\); the reciprocal was lost."
      ],
      [
       "\\(\\sqrt{\\frac{1}{x-2}+3}\\)",
       "Correct. \\((f\\circ g)(x)=f(g(x))\\): put \\(\\frac{1}{x-2}\\) in place of x under the root. (L1, Composition of Functions)"
      ],
      [
       "\\(\\frac{1}{\\sqrt{x+3}-2}\\)",
       "This is \\((g\\circ f)(x)\\), the composition in the opposite order."
      ],
      [
       "\\(\\frac{1}{x+1}\\)",
       "It adds 3 to the denominator of g and forgets the square root of f."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22, Exam 2018/19"
    },
    {
     "q": "The domain of the function is \\(f(x)=x^2+3x+1\\)",
     "o": [
      [
       "\\(\\mathbb{R}\\)",
       "Correct. It is a polynomial (a quadratic function), so every real number is allowed. (L1, Quadratic Functions and Domain)"
      ],
      [
       "\\(\\mathbb{R}\\setminus\\{0\\}\\)",
       "At \\(x=0\\) the function is 1, a normal value; 0 would be removed only if x were in a denominator."
      ],
      [
       "\\((0,\\infty)\\)",
       "Negative numbers are allowed too: \\(f(-1)=1-3+1=-1\\), so the domain does not stop at 0."
      ],
      [
       "\\([0,\\infty)\\)",
       "This is the domain of \\(\\sqrt x\\); here there is no root, and \\(f(-1)=-1\\) is defined."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The points of intersection of the pair of curves \\(y=x+3\\) and \\(x+y=9\\) is",
     "o": [
      [
       "(3, 6)",
       "Correct. \\(x+(x+3)=9\\) gives \\(x=3\\), then \\(y=6\\). (L1, Graphs of Intersecting Functions)"
      ],
      [
       "(6, 9)",
       "It is on \\(y=x+3\\), but \\(6+9=15\\), not 9, so it is not on the second line."
      ],
      [
       "(1, 4)",
       "It is on \\(y=x+3\\), but \\(1+4=5\\), not 9, so it is not on the second line."
      ],
      [
       "(-1, 2)",
       "It is on \\(y=x+3\\), but \\(-1+2=1\\), not 9, so it is not on the second line."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "Let \\(f(x)=\\sqrt{2x+5},\\ g(x)=\\frac{1}{x+4}\\). Then \\((g\\circ f)(x)\\) is \\(\\sqrt{x+5}\\)",
     "o": [
      [
       "True",
       "Test at \\(x=2\\): \\(f(2)=3\\) and \\(g(3)=\\frac17\\), but the statement gives \\(\\sqrt{2+5}=\\sqrt7\\approx 2.65\\), so they are different."
      ],
      [
       "False",
       "Correct. False. \\((g\\circ f)(x)=g(f(x))=\\frac{1}{\\sqrt{2x+5}+4}\\). (L1, Composition of Functions)"
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "The domain of the function \\(f(x)=\\frac{2x}{x^2-4}\\) is \\(\\mathbb{R}\\)",
     "o": [
      [
       "True",
       "At \\(x=2\\) the function would be \\(\\frac40\\), which is not defined, so not every real number is allowed."
      ],
      [
       "False",
       "Correct. False. The denominator is zero at 2 and −2, so the domain is \\(\\mathbb{R}\\setminus\\{-2,2\\}\\). (L1, Domain of a Function)"
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "The domain of the function \\(f(x)=1+\\frac1x\\) is \\(\\mathbb{R}\\setminus\\{0\\}\\)",
     "o": [
      [
       "True",
       "Correct. True. Only \\(x=0\\) makes the denominator zero. (L1, Domain of a Function)"
      ],
      [
       "False",
       "Negative numbers cause no problem (\\(f(-1)=0\\)); there is no root, so only 0 is excluded."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The domain of the function \\(f(x)=1+\\frac1x\\) is",
     "o": [
      [
       "\\(\\mathbb{R}\\)",
       "At \\(x=0\\) the term \\(\\frac10\\) is not defined, so 0 must be removed."
      ],
      [
       "\\(\\mathbb{R}\\setminus\\{1\\}\\)",
       "1 is fine: \\(f(1)=2\\). The number to remove is 0."
      ],
      [
       "\\(\\mathbb{R}\\setminus\\{0\\}\\)",
       "Correct. The only problem is division by zero at \\(x=0\\). (L1, Domain of a Function)"
      ],
      [
       "\\((0,\\infty)\\)",
       "Negative numbers are allowed too: \\(f(-1)=1-1=0\\); there is no square root here."
      ]
     ],
     "a": 2,
     "src": "Exam 2018/19"
    },
    {
     "q": "The set of all x for which \\(f(x)=\\frac{1}{\\sqrt{x^2-16}}\\) not defined is",
     "o": [
      [
       "[−4,4]",
       "Correct. f is defined when \\(x^2-16\\gt 0\\); it is not defined when \\(x^2\\le 16\\), that is \\(-4\\le x\\le 4\\). (L1, Domain of a Function)"
      ],
      [
       "\\((-\\infty,-4]\\cup[4,\\infty)\\)",
       "Here \\(x=5\\) gives \\(\\frac{1}{\\sqrt9}=\\frac13\\), so the function <b>is</b> defined on most of this set."
      ],
      [
       "\\([4,\\infty)\\)",
       "At \\(x=5\\) the function is defined, and at \\(x=0\\), which is missing here, it is not."
      ],
      [
       "\\((-\\infty,\\infty)\\)",
       "The function is defined for many numbers, for example \\(f(5)=\\frac13\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2018/19"
    },
    {
     "q": "Find the domain of the function. \\(f(x)=\\sqrt{\\frac{x+1}{x-1}}\\)",
     "o": [
      [
       "\\([1,\\infty)\\)",
       "It includes \\(x=1\\), where the denominator is 0, and it forgets values like −2, where \\(f(-2)=\\sqrt{\\frac13}\\)."
      ],
      [
       "\\((-\\infty,-1]\\cup(1,\\infty)\\)",
       "Correct. We need \\(\\frac{x+1}{x-1}\\ge 0\\): both factors have the same sign for \\(x\\le -1\\) or \\(x\\gt 1\\); 1 is out because of the denominator. (L1, inequalities and domain)"
      ],
      [
       "(−1,1)",
       "Inside this interval the fraction is negative: at \\(x=0\\) it is −1."
      ],
      [
       "\\((-\\infty,\\infty)\\)",
       "Not every number works: at \\(x=0\\) the root is \\(\\sqrt{-1}\\)."
      ]
     ],
     "a": 1,
     "src": "Midterm 2018/19 Model B"
    }
   ]
  },
  {
   "n": 2,
   "title": "Inverse, Even and Odd Functions, and Limits",
   "notes": [
    {
     "h": "What the inverse of a function is",
     "pts": [
      "Getting the <b>inverse</b> of a function is simply <b>switching the x and the y</b>. The function answers \"I give you x, what is y?\". The inverse answers \"I know y, which x gave it?\".",
      "We write the inverse as \\(f^{-1}\\). The \\(-1\\) is only notation. It is <b>not</b> a negative exponent: \\(f^{-1}(x)\\) does not mean \\(\\frac{1}{f(x)}\\).",
      "Often the inverse of a function is not a function. A function cannot have 2 answers (y) for the same question (x), but it can have 2 questions (x) with the same answer (y). After switching, those become 2 answers for one question, so we only have a <b>relation</b>.",
      "<b>Example.</b> \\(f(x)=3x-4\\). To find \\(f^{-1}(5)\\), put the 5 in the place of y and solve for x.\\[5=3x-4\\]\\[3x=9,\\quad x=3\\]So \\(f^{-1}(5)=3\\). Check: \\(f(3)=9-4=5\\).",
      "<b>Temperature example.</b> Two functions that undo each other:\\[F=\\tfrac95C+32\\]\\[C=\\tfrac59(F-32)\\]26 degrees Celsius gives \\(F=78.8\\), about 79. 90 degrees Fahrenheit gives \\(C\\approx 32.2\\), about 32.",
      "<b>The figure</b> shows both lines on the same axes with the points \\((26,\\,78.8)\\) and \\((90,\\,32.2)\\). The two graphs are <b>symmetrical around the line \\(y=x\\)</b>: fold the paper along that line and the two graphs sit on top of each other.",
      "<b>Domain and range, reminder.</b> The domain is the set of x values we are allowed to plug in. The range is the set of y values that come out. The book compares a function to a machine on an assembly line: screws and bolts go in (domain), a car comes out (range)."
     ]
    },
    {
     "h": "Finding inverses graphically with t-charts",
     "pts": [
      "<b>Method.</b> Make a table of points (a t-chart) for the function, switch x and y in every point, then plot the new points.",
      "<b>The domain and the range are reversed.</b> The domain of the original is the range of the inverse, and the range of the original is the domain of the inverse.",
      "For \\(y=x^2\\) we need both \\(\\sqrt x\\) and \\(-\\sqrt x\\). With only one of them we would have half of the graph.",
      "<b>Points only.</b> The inverse of \\(\\{(1,3),(4,5),(3,8)\\}\\) is \\(\\{(3,1),(5,4),(8,3)\\}\\).",
      "Book misprint: for \\(y=x^2\\) the book writes the interval as \\([0,-\\infty)\\). The correct interval is \\([0,\\infty)\\). ‡"
     ],
     "table": [
      [
       "Original function",
       "Points",
       "Inverse points",
       "Is the inverse a function?"
      ],
      [
       "Graph through 4 marked points. Domain \\([-4,5]\\), range \\([-7,5]\\)",
       "\\((-4,5)\\), \\((0,1)\\), \\((2,2)\\), \\((5,-7)\\)",
       "\\((5,-4)\\), \\((1,0)\\), \\((2,2)\\), \\((-7,5)\\)",
       "No. Domain \\([-7,5]\\), range \\([-4,5]\\)"
      ],
      [
       "\\(y=x^2\\). Domain \\((-\\infty,\\infty)\\), range \\([0,\\infty)\\)",
       "\\((-2,4)\\), \\((0,0)\\), \\((2,4)\\)",
       "\\((4,-2)\\), \\((0,0)\\), \\((4,2)\\)",
       "No, it is \\(y=\\pm\\sqrt x\\). Domain \\([0,\\infty)\\), range \\((-\\infty,\\infty)\\)"
      ],
      [
       "\\(y=x^3\\). Domain and range \\((-\\infty,\\infty)\\)",
       "\\((-2,-8)\\), \\((0,0)\\), \\((2,8)\\)",
       "\\((-8,-2)\\), \\((0,0)\\), \\((8,2)\\)",
       "Yes, it is \\(y=\\sqrt[3]{x}\\). Domain and range \\((-\\infty,\\infty)\\)"
      ]
     ],
     "fig": [
      "ca-mirror"
     ],
     "figAt": {
      "ca-mirror": 2
     },
     "figH": {
      "ca-mirror": "Switch the point, and the graph turns over the line y = x"
     }
    },
    {
     "h": "One-to-one functions and the horizontal line test",
     "pts": [
      "<b>Vertical Line Test:</b> tells you if a graph is a <b>function</b>. Every vertical line may meet the graph at most once.",
      "<b>Horizontal Line Test:</b> tells you if a function <b>has an inverse function</b>. If some horizontal line passes through more than one point, the test fails.",
      "A function that passes the horizontal line test, so its inverse passes the vertical line test, is called <b>one-to-one</b> or <b>invertible</b>. Otherwise it is <b>non-invertible</b>.",
      "In words: each x has only one y, <b>and</b> each y comes from only one x.",
      "<b>Example 3 of the book.</b> \\(\\{(1,4),(3,5),(7,2),(12,4)\\}\\) is a function, because no x is repeated. It has no inverse function, because the y value 4 comes from two x values, 1 and 12.",
      "<b>Even powered functions</b> (degree 2, 4, 6, ...) have no inverse unless you modify them: the curve turns back up or down, so a y value repeats. You must <b>restrict the domain</b> to get an inverse."
     ],
     "fig": [
      "ca-hline"
     ],
     "figAt": {
      "ca-hline": 2
     },
     "figH": {
      "ca-hline": "The horizontal line test: look for two points at one height"
     }
    },
    {
     "h": "Finding inverses algebraically: the method",
     "pts": [
      "<b>Method, 4 steps.</b><br>(1) Write \\(y=f(x)\\).<br>(2) Switch x and y.<br>(3) Solve for the new y, working from the outside to the inside (\"undoing the algebra\").<br>(4) Replace the new y by \\(f^{-1}(x)\\), and write its domain.",
      "Some people solve for x first and switch at the end. It is the same thing. But do not leave the answer as \"x =\": the final answer must be \"y =\".",
      "<b>Example A.</b> \\(y=3x-4\\).\\[x=3y-4\\]\\[x+4=3y\\]\\[y=\\frac{x+4}{3}\\]",
      "<b>Example B, fractions and signs.</b> \\(y=-\\frac54x-2\\).\\[x=-\\tfrac54y-2\\]\\[\\tfrac54y=-x-2\\]\\[y=\\tfrac45(-x-2)=\\frac{-4x-8}{5}\\]",
      "<b>Example C, even power: write \\(\\pm\\).</b> \\(y=(x-1)^2\\).\\[x=(y-1)^2\\]\\[y-1=\\pm\\sqrt x\\]\\[y=\\pm\\sqrt x+1\\]This inverse is not a function (a complete \"sideways parabola\"), because the original fails the horizontal line test. To make it a function keep the plus or the minus, not both.",
      "<b>Example D, even root: add a restriction.</b> \\(y=\\sqrt{x+3}\\).\\[x=\\sqrt{y+3}\\]\\[x^2=y+3\\]\\[y=x^2-3,\\quad x\\ge 0\\]The \\(x\\ge 0\\) is part of the answer. It comes from the range \\([0,\\infty)\\) of the original, and it erases the extra half of the parabola.",
      "<b>When must you restrict a domain?</b> (1) There is an x in a denominator that could be 0. (2) There is an x inside an even root and the radicand could be negative. (3) The problem itself says that the domain is restricted.",
      "<b>Trick for the range.</b> To get the range of f, it is often easier to find the inverse and then take the domain of the inverse."
     ],
     "table": [
      [
       "Function",
       "Domain and range of f",
       "Inverse",
       "Domain and range of the inverse"
      ],
      [
       "\\(3x+8\\)",
       "\\(\\mathbb R\\) and \\(\\mathbb R\\)",
       "\\(\\frac{x-8}{3}\\)",
       "\\(\\mathbb R\\) and \\(\\mathbb R\\)"
      ],
      [
       "\\(-\\frac54x-2\\)",
       "\\(\\mathbb R\\) and \\(\\mathbb R\\)",
       "\\(\\frac{-4x-8}{5}\\)",
       "\\(\\mathbb R\\) and \\(\\mathbb R\\)"
      ],
      [
       "\\((x-1)^2\\)",
       "\\(\\mathbb R\\) and \\([0,\\infty)\\)",
       "\\(\\pm\\sqrt x+1\\) (not a function)",
       "\\([0,\\infty)\\) and \\(\\mathbb R\\)"
      ],
      [
       "\\(\\sqrt{x+3}\\)",
       "\\([-3,\\infty)\\) and \\([0,\\infty)\\)",
       "\\(x^2-3,\\ x\\ge 0\\)",
       "\\([0,\\infty)\\) and \\([-3,\\infty)\\)"
      ]
     ],
     "fig": [
      "ca-undo"
     ],
     "figAt": {
      "ca-undo": 5
     },
     "figH": {
      "ca-undo": "Undo the algebra, from the outside to the inside"
     }
    },
    {
     "h": "Harder inverses: quadratic, piecewise and rational",
     "pts": [
      "<b>Quadratic: complete the square first.</b> \\(y=x^2-12x+20\\). Half of \\(-12\\) is \\(-6\\), and \\((-6)^2=36\\).\\[y=(x-6)^2+20-36\\]\\[y=(x-6)^2-16\\]",
      "Now switch and solve.\\[x+16=(y-6)^2\\]\\[y=\\pm\\sqrt{x+16}+6\\]f has domain \\(\\mathbb R\\) and range \\([-16,\\infty)\\). The inverse has domain \\([-16,\\infty)\\) and range \\(\\mathbb R\\), and it is not a function.",
      "To make it a function, use half of the parabola: \\(x\\ge 6\\). Then\\[f^{-1}(x)=\\sqrt{x+16}+6\\]with domain \\([-16,\\infty)\\) and range \\([6,\\infty)\\).",
      "Book misprint: the function is first printed as \\(x^2-12x-10\\), but all the steps use \\(x^2-12x+20\\). With \\(-10\\) the vertex form would be \\((x-6)^2-46\\). ‡",
      "<b>Piecewise: invert each piece, and switch its condition too.</b>\\[f(x)=\\begin{cases}x-2,&x\\le -2\\\\(x+1)^3,&x\\gt -2\\end{cases}\\]Piece 1: when \\(x\\le -2\\) the outputs are \\(\\le -4\\). Piece 2: when \\(x\\gt -2\\) the outputs are \\(\\gt -1\\).",
      "From \\(x=y-2\\) we get \\(y=x+2\\). From \\(x=(y+1)^3\\) we get \\(y=\\sqrt[3]{x}-1\\).\\[f^{-1}(x)=\\begin{cases}x+2,&x\\le -4\\\\\\sqrt[3]{x}-1,&x\\gt -1\\end{cases}\\]Domain of the inverse: \\((-\\infty,-4]\\cup(-1,\\infty)\\). Range: \\(\\mathbb R\\).",
      "Book misprint: it writes the range of this f as \\((-\\infty,-4]\\cup(-4,\\infty)\\). The correct range is \\((-\\infty,-4]\\cup(-1,\\infty)\\), the same as the domain of the inverse. ‡",
      "<b>Rational: collect the y terms on one side, then take y as a common factor.</b> \\(y=\\frac{2x-5}{x+3}\\).\\[x(y+3)=2y-5\\]\\[xy+3x=2y-5\\]\\[3x+5=2y-xy\\]\\[3x+5=y(2-x)\\]\\[f^{-1}(x)=\\frac{3x+5}{2-x}\\]",
      "Book error: it writes \\(\\frac{3x-5}{2-x}\\), a sign mistake when the 5 moves to the other side. Check with a number: \\(f(0)=-\\frac53\\), so the inverse at \\(-\\frac53\\) must be 0. Only \\(3x+5\\) gives 0 there. ‡",
      "<b>Domain, range and asymptotes.</b> f has domain \\(x\\ne -3\\) and range \\(y\\ne 2\\). The inverse has domain \\(x\\ne 2\\) and range \\(y\\ne -3\\). f has vertical asymptote \\(x=-3\\) and horizontal asymptote \\(y=2\\); for the inverse they switch to \\(x=2\\) and \\(y=-3\\)."
     ],
     "fig": [
      "ca-harder"
     ],
     "figAt": {
      "ca-harder": 8
     },
     "figH": {
      "ca-harder": "Three harder inverses, line by line"
     }
    },
    {
     "h": "Exam types: a value of the inverse, and proving two functions are inverses",
     "pts": [
      "<b>Method for \\(f^{-1}(b)\\).</b> The inverse gives an x value, and b is the y value. So write \\(f(x)=b\\) and solve for x. You do not need the formula of the inverse.",
      "<b>Example.</b> \\(f(x)=2x+6\\), find \\(f^{-1}(3)\\).\\[3=2x+6\\]\\[2x=-3,\\quad x=-\\tfrac32\\]Second way: \\(f^{-1}(x)=\\frac{x-6}{2}\\), so \\(f^{-1}(3)=\\frac{3-6}{2}=-\\frac32\\).",
      "<b>When the equation cannot be solved by algebra, try small numbers.</b> \\(f(x)=\\sqrt{x^3+2x+6}\\), find \\(f^{-1}(3)\\). Square first.\\[x^3+2x+6=9\\]\\[x^3+2x=3\\]Try \\(x=1\\): \\(1+2=3\\). So \\(f^{-1}(3)=1\\). f is one-to-one, so there is no other answer.",
      "<b>In a choice question:</b> put each option in f and see which one gives b. The common trap is to calculate \\(f(b)\\) instead.",
      "<b>The tricky one.</b> \\(f(x)=x^5+x^3\\), find \\((f^{-1}(4))^5+(f^{-1}(4))^3-4\\). Let \\(a=f^{-1}(4)\\). Then \\(f(a)=4\\), which says \\(a^5+a^3=4\\). So the answer is \\(4-4=0\\), without finding a.",
      "<b>Proving that two functions are inverses:</b> show that <b>both</b> compositions give x. Take \\(f(x)=3x-5\\) and \\(g(x)=\\frac13x+\\frac53\\).\\[f(g(x))=3\\left(\\tfrac13x+\\tfrac53\\right)-5\\]\\[=x+5-5=x\\]\\[g(f(x))=\\tfrac13(3x-5)+\\tfrac53\\]\\[=x-\\tfrac53+\\tfrac53=x\\]Therefore they are inverses of each other.",
      "<b>\"Find g such that \\(f(g(x))=g(f(x))=x\\)\"</b> is the same question as \"find \\(f^{-1}\\)\". For \\(f(x)=2x^5-7\\):\\[x=2y^5-7\\]\\[y^5=\\frac{x+7}{2}\\]\\[g(x)=\\sqrt[5]{\\frac{x+7}{2}}\\]An odd root has no \\(\\pm\\)."
     ],
     "formula": [
      "f^-1(b) = a   means   f(a) = b",
      "f(g(x)) = x  and  g(f(x)) = x   means   g = f^-1"
     ]
    },
    {
     "h": "Inverses with a restricted domain",
     "pts": [
      "<b>Rule for the sign.</b> The range of the inverse is the domain of f. So choose \\(+\\sqrt{\\ }\\) or \\(-\\sqrt{\\ }\\) to land inside the given domain of f.",
      "<b>Example 1.</b> \\(f(x)=(x+2)^2-3,\\ x\\gt -2\\).\\[x+3=(y+2)^2\\]\\[y=\\pm\\sqrt{x+3}-2\\]The domain of f is \\(x\\gt -2\\), so the new y must be \\(\\gt -2\\): take the plus.\\[f^{-1}(x)=\\sqrt{x+3}-2\\]Its domain is \\((-3,\\infty)\\), and that is the range of f.",
      "<b>Example 2, you choose the half.</b> \\(f(x)=(x-2)^2-1\\) has its vertex at \\((2,-1)\\). Either half works as long as the inverse matches it. With the right half, \\(x\\ge 2\\):\\[f^{-1}(x)=\\sqrt{x+1}+2\\]",
      "<b>Example 3, the minus sign.</b> \\(f(x)=x^2+3,\\ x\\le -2\\).\\[x-3=y^2\\]Here \\(y\\le -2\\) is negative, so\\[f^{-1}(x)=-\\sqrt{x-3}\\]Range of f: \\(f(-2)=7\\) and the values grow from there, so \\([7,\\infty)\\). The figure shows the inverse starting at \\((7,-2)\\), the switched point of \\((-2,7)\\).",
      "<b>The domain of the inverse is not always the natural domain of its formula.</b> \\(-\\sqrt{x-3}\\) could take \\(x\\ge 3\\), but as the inverse of this f its domain is only \\([7,\\infty)\\).",
      "<b>Example 4, by graph.</b> \\(f(x)=\\frac{x+2}{(x-1)^2}\\) has horizontal asymptote \\(y=0\\) and vertical asymptote \\(x=1\\). Points: \\((-3,-0.0625)\\), \\((-1,0.25)\\), \\((0,2)\\), undefined at 1, \\((2,4)\\), \\((7,0.25)\\). The value 0.25 repeats, so erase the left part and keep \\(x\\gt 1\\).",
      "This one is tough to solve by algebra, so the book draws the inverse: switch the points and the asymptotes. The inverse has horizontal asymptote \\(y=1\\) and vertical asymptote \\(x=0\\)."
     ],
     "table": [
      [
       "f",
       "Domain and range of f",
       "Inverse",
       "Domain and range of the inverse"
      ],
      [
       "\\((x+2)^2-3,\\ x\\gt -2\\)",
       "\\((-2,\\infty)\\) and \\((-3,\\infty)\\)",
       "\\(\\sqrt{x+3}-2\\)",
       "\\((-3,\\infty)\\) and \\((-2,\\infty)\\)"
      ],
      [
       "\\((x-2)^2-1\\), right half",
       "\\([2,\\infty)\\) and \\([-1,\\infty)\\)",
       "\\(\\sqrt{x+1}+2\\)",
       "\\([-1,\\infty)\\) and \\([2,\\infty)\\)"
      ],
      [
       "\\(x^2+3,\\ x\\le -2\\)",
       "\\((-\\infty,-2]\\) and \\([7,\\infty)\\)",
       "\\(-\\sqrt{x-3}\\)",
       "\\([7,\\infty)\\) and \\((-\\infty,-2]\\)"
      ],
      [
       "\\(\\frac{x+2}{(x-1)^2}\\), right of 1",
       "\\((1,\\infty)\\) and \\((0,\\infty)\\)",
       "Drawn from switched points",
       "\\((0,\\infty)\\) and \\((1,\\infty)\\)"
      ]
     ],
     "fig": [
      "ca-half"
     ],
     "figAt": {
      "ca-half": 4
     },
     "figH": {
      "ca-half": "Which half do you keep? It decides plus or minus"
     }
    },
    {
     "h": "Exponential and logarithmic functions are inverses",
     "pts": [
      "\\(y=b^x\\) and \\(y=\\log_bx\\) are inverses. The book shows it in 3 ways.<br><b>Method 1, switch and use the log \"loop\":</b> \\(x=b^y\\) means \\(y=\\log_bx\\).",
      "<b>Method 2, take logs of both sides and use change of base.</b>\\[x=b^y\\]\\[\\log x=y\\log b\\]\\[y=\\frac{\\log x}{\\log b}=\\log_bx\\]",
      "<b>Method 3, composition.</b> With \\(f(x)=b^x\\) and \\(g(x)=\\log_bx\\):\\[f(g(x))=b^{\\log_bx}=x\\]\\[g(f(x))=\\log_bb^x=x\\]",
      "<b>The figures</b> show each pair as mirror images in \\(y=x\\). The exponential passes through \\((0,1)\\) with asymptote \\(y=0\\). The logarithm passes through \\((1,0)\\) with asymptote \\(x=0\\).",
      "<b>Example 1.</b> \\(y=3^{x-3}+2\\) (shift right 3, up 2).\\[x-2=3^{y-3}\\]\\[\\log_3(x-2)=y-3\\]\\[y=\\log_3(x-2)+3\\]The asymptote \\(y=2\\) becomes \\(x=2\\).",
      "<b>Example 2.</b> \\(y=2\\ln(3x+6)\\).\\[\\tfrac x2=\\ln(3y+6)\\]\\[e^{x/2}=3y+6\\]\\[y=\\tfrac13e^{x/2}-2\\]The asymptote \\(x=-2\\) becomes \\(y=-2\\).",
      "<b>Example 3.</b> \\(y=2(3)^{1-x}\\).\\[\\tfrac x2=3^{1-y}\\]\\[\\log_3\\tfrac x2=1-y\\]\\[y=1-\\log_3\\tfrac x2\\]Book misprint: the label on the figure says \\(\\log_3\\frac x3\\); the worked steps with \\(\\frac x2\\) are correct. ‡"
     ],
     "table": [
      [
       "Function",
       "Inverse",
       "Domain and range of f",
       "Domain and range of the inverse"
      ],
      [
       "\\(2^x\\)",
       "\\(\\log_2x\\)",
       "\\(\\mathbb R\\) and \\((0,\\infty)\\)",
       "\\((0,\\infty)\\) and \\(\\mathbb R\\)"
      ],
      [
       "\\(e^x\\)",
       "\\(\\ln x\\)",
       "\\(\\mathbb R\\) and \\((0,\\infty)\\)",
       "\\((0,\\infty)\\) and \\(\\mathbb R\\)"
      ],
      [
       "\\(3^{x-3}+2\\)",
       "\\(\\log_3(x-2)+3\\)",
       "\\(\\mathbb R\\) and \\((2,\\infty)\\)",
       "\\((2,\\infty)\\) and \\(\\mathbb R\\)"
      ],
      [
       "\\(2\\ln(3x+6)\\)",
       "\\(\\frac13e^{x/2}-2\\)",
       "\\((-2,\\infty)\\) and \\(\\mathbb R\\)",
       "\\(\\mathbb R\\) and \\((-2,\\infty)\\)"
      ],
      [
       "\\(2(3)^{1-x}\\)",
       "\\(1-\\log_3\\frac x2\\)",
       "\\(\\mathbb R\\) and \\((0,\\infty)\\)",
       "\\((0,\\infty)\\) and \\(\\mathbb R\\)"
      ]
     ],
     "fig": [
      "ca-explog"
     ],
     "figAt": {
      "ca-explog": 5
     },
     "figH": {
      "ca-explog": "Exponential and logarithm in the mirror, asymptotes too"
     }
    },
    {
     "h": "Even and odd functions: definitions, tables and graphs",
     "pts": [
      "<b>Even function:</b> \\(f(-x)=f(x)\\). It returns the same expression for both x and \\(-x\\). Example: \\(f(x)=x^2\\), since \\((-x)^2=x^2\\). Other even functions in the book: \\(|x|\\) and \\(\\cos x\\).",
      "<b>Odd function:</b> \\(f(-x)=-f(x)\\). Replacing x by \\(-x\\) gives the negative of the function. Example: \\(f(x)=x^3\\), since \\((-x)^3=-x^3\\). Other odd functions in the book: \\(\\frac1x\\), \\(\\sin x\\) and \\(\\tan x\\).",
      "<b>In a table:</b> for an even function the two halves are identical. For an odd function the left half is the negative of the right half, for example \\(f(-1)=-f(1)\\). (The book prints this as \"f(1) = -f(1)\", a misprint. ‡)",
      "<b>Points:</b> if \\((x,\\,y)\\) is on an even graph, so is \\((-x,\\,y)\\). If \\((x,\\,y)\\) is on an odd graph, so is \\((-x,\\,-y)\\).",
      "<b>Graph of an even function:</b> symmetric about the <b>y-axis</b>. Plot the right half and reflect it over the y-axis. For \\(|x|\\): the points \\((0,0),(1,1),(2,2),(3,3),(4,4)\\) give the right arm of a V, and the reflection gives the left arm.",
      "Book misprint: under \\(f(x)=|x|\\) the book prints the values 0, 1, 4, 9, 16. Those belong to \\(x^2\\). The correct values are 0, 1, 2, 3, 4, as in the book's own figure. ‡",
      "<b>Graph of an odd function:</b> symmetric about the <b>origin</b>. For \\(\\frac1x\\): the points \\((\\frac14,4),(\\frac12,2),(1,1),(2,\\frac12),(4,\\frac14)\\) give the branch at the top right. Changing both signs gives the branch at the bottom left.",
      "A safe check for symmetry about the origin: turn the page half a turn (180 degrees). An odd graph looks the same. The book says to \"fold the graph diagonally\", but that does not work for every odd function, for example \\(\\sin x\\). ‡"
     ],
     "table": [
      [
       "x",
       "-3",
       "-2",
       "-1",
       "0",
       "1",
       "2",
       "3"
      ],
      [
       "\\(x^2\\) (even)",
       "9",
       "4",
       "1",
       "0",
       "1",
       "4",
       "9"
      ],
      [
       "\\(x^3\\) (odd)",
       "-27",
       "-8",
       "-1",
       "0",
       "1",
       "8",
       "27"
      ]
     ],
     "formula": [
      "even:  f(-x) =  f(x)    symmetric about the y-axis",
      "odd:   f(-x) = -f(x)    symmetric about the origin"
     ],
     "fig": [
      "ca-evenodd"
     ],
     "figAt": {
      "ca-evenodd": 7
     },
     "figH": {
      "ca-evenodd": "Compare f(x) with f(−x)"
     }
    },
    {
     "h": "Is it even, odd or neither? The test and the solved examples",
     "pts": [
      "<b>Method.</b><br>(1) Replace every x by \\(-x\\), with brackets.<br>(2) Simplify.<br>(3) Compare. Same as \\(f(x)\\): even. Every sign changed, so it is \\(-f(x)\\): odd. Anything else: neither.",
      "\\(f(x)=x^2-1\\).\\[f(-x)=(-x)^2-1=x^2-1\\]Same expression, so f is <b>even</b>.",
      "\\(g(x)=|x-1|\\).\\[g(-x)=|-x-1|=|x+1|\\]This is not \\(g(x)\\) and not \\(-g(x)\\), so g is <b>neither</b>. With numbers: \\(g(1)=0\\) but \\(g(-1)=2\\).",
      "\\(h(x)=-3x^5\\).\\[h(-x)=-3(-x)^5=3x^5\\]\\[=-(-3x^5)=-h(x)\\]So h is <b>odd</b>.",
      "\\(f(x)=(x+1)^2=x^2+2x+1\\).\\[f(-x)=(1-x)^2=x^2-2x+1\\]\\[-f(x)=-x^2-2x-1\\]\\(f(-x)\\) equals neither of them, so f is <b>neither odd nor even</b>.",
      "<b>The names are just names.</b> Most functions are neither odd nor even. For example \\(x^3-x\\) is odd, but adding 1 gives \\(x^3-x+1\\), which is neither.",
      "<b>Shortcut for polynomials.</b> Only even powers (a constant counts as power 0): even. Only odd powers: odd. A mixture: neither. ‡",
      "<b>From tables.</b> (a) x: -4, -2, 0, 2, 4 with values 17, 5, 1, 5, 17: even. (b) x: -3, -1, 0, 1, 3 with values 18, 4, 1, 4, 18: even. (c) x: -4, -2, -1/2, 0, 1/2, 2, 4 with values -64, -8, -1/8, 0, 1/8, 8, 64: odd.",
      "<b>From graphs (Example 4).</b> The solution shows three graphs: a parabola opening down with its top on the y-axis is symmetric about the y-axis, so even. A sine-like wave through the origin is symmetric about the origin, so odd. A U-shaped curve with its bottom to the right of the y-axis has no symmetry of either kind, so neither.",
      "<b>Completing a table (Example 5).</b> f odd with \\(f(-1)=-2\\), \\(f(-\\frac12)=-4\\), \\(f(-\\frac14)=-8\\): change the signs, so \\(f(1)=2\\), \\(f(\\frac12)=4\\), \\(f(\\frac14)=8\\).",
      "f even with \\(f(0)=-6\\), \\(f(1)=-5\\), \\(f(3)=-3\\): copy the values, so \\(f(-1)=-5\\) and \\(f(-3)=-3\\). (The book writes \"3 and 1\" here, which is wrong. ‡)",
      "<b>Drawing from half a table (Example 6).</b> f even with points \\((-3,0),(-2,-2),(-1,-4),(0,-6)\\). Join them, then reflect over the y-axis to get \\((1,-4),(2,-2),(3,0)\\). The full graph is a V with its lowest point at \\((0,-6)\\)."
     ]
    },
    {
     "h": "Combining even and odd functions",
     "pts": [
      "<b>Sum and difference.</b> Even \\(\\pm\\) even is even. Odd \\(\\pm\\) odd is odd. Example: \\(\\sin x\\) and \\(\\tan x\\) are odd, so \\(\\sin x+\\tan x\\) is also odd.",
      "<b>Product and quotient.</b> They work like signs: treat even as \\(+\\) and odd as \\(-\\). Then odd times odd is <b>even</b>: \\(x\\cdot x^3=x^4\\). And even times odd is odd: \\(x^2\\cdot x=x^3\\). ‡",
      "Book error: after saying that the sum, difference, quotient or product of two even functions is even, it adds \"the same goes for odd functions\". That is right only for the sum and the difference. The product or quotient of two odd functions is even. ‡",
      "<b>Why:</b> if f and g are odd, then \\[f(-x)\\,g(-x)=(-f(x))(-g(x))\\]\\[=f(x)\\,g(x)\\]The two minus signs cancel. ‡",
      "<b>Composition.</b> Even of even is even, odd of odd is odd. Example: \\(f(x)=x^2\\) and \\(g(x)=\\cos x\\) are even, so \\(f(g(x))=(\\cos x)^2\\) is <b>even</b>. (The book writes \"will also be odd\" here, a misprint. ‡)"
     ],
     "table": [
      [
       "Operation",
       "even with even",
       "odd with odd",
       "even with odd"
      ],
      [
       "Sum or difference",
       "even",
       "odd",
       "neither, in general ‡"
      ],
      [
       "Product or quotient",
       "even",
       "even ‡",
       "odd ‡"
      ],
      [
       "Composition",
       "even",
       "odd",
       "even ‡"
      ]
     ]
    },
    {
     "h": "The concept of a limit and one-sided limits",
     "pts": [
      "A limit describes the behaviour of a function <b>near</b> a point, <b>not at</b> that point. We say \\(\\lim_{x\\to a}f(x)=L\\) if we can make \\(f(x)\\) as close as we like to L by taking x sufficiently close to a, on either side, but not equal to a.",
      "<b>Two functions to compare:</b>\\[f(x)=\\frac{x^2-4}{x-2}\\qquad g(x)=\\frac{x^2-5}{x-2}\\]Both are undefined at \\(x=2\\), but near 2 they behave very differently. See the table.",
      "<b>Limit from the left:</b> \\(x\\to 2^-\\) means x approaches 2 with \\(x\\lt 2\\). <b>Limit from the right:</b> \\(x\\to 2^+\\) means x approaches 2 with \\(x\\gt 2\\). These are the <b>one-sided limits</b>.",
      "<b>For f:</b> both sides approach 4, so\\[\\lim_{x\\to 2^-}f(x)=\\lim_{x\\to 2^+}f(x)=4\\]\\[\\lim_{x\\to 2}f(x)=4\\]The graph is the line \\(y=x+2\\) with an open circle at \\((2,4)\\).",
      "<b>For g:</b> from the left g increases without bound, and from the right it decreases without bound. There is no number that g approaches, so neither one-sided limit exists, and\\[\\lim_{x\\to 2}g(x)\\ \\text{does not exist}\\]The graph has a vertical dashed line at \\(x=2\\).",
      "<b>The rule.</b> A limit exists <b>if and only if</b> both one-sided limits exist <b>and are equal</b>.",
      "<b>Example 1, limits from a graph.</b> The left piece of the graph comes down through the solid point \\((-1,1)\\) to \\((0,0)\\) and goes up to an <b>open</b> circle at \\((1,2)\\). The right piece starts at a <b>solid</b> circle at \\((1,-1)\\) and goes up.",
      "Follow the graph with your finger toward \\(x=1\\).\\[\\lim_{x\\to 1^-}f(x)=2\\]\\[\\lim_{x\\to 1^+}f(x)=-1\\]They are different, so \\(\\lim_{x\\to 1}f(x)\\) does not exist. At \\(-1\\) both sides approach 1, so \\(\\lim_{x\\to -1}f(x)=1\\).",
      "<b>Circles.</b> Open or solid does not change a limit. It only tells you the value of the function: here \\(f(1)=-1\\), the solid circle."
     ],
     "table": [
      [
       "x",
       "\\(\\frac{x^2-4}{x-2}\\)",
       "\\(\\frac{x^2-5}{x-2}\\)"
      ],
      [
       "1.9",
       "3.9",
       "13.9"
      ],
      [
       "1.99",
       "3.99",
       "103.99"
      ],
      [
       "1.999",
       "3.999",
       "1003.999"
      ],
      [
       "1.9999",
       "3.9999",
       "10,003.9999"
      ],
      [
       "2.1",
       "4.1",
       "-5.9"
      ],
      [
       "2.01",
       "4.01",
       "-95.99"
      ],
      [
       "2.001",
       "4.001",
       "-995.999"
      ],
      [
       "2.0001",
       "4.0001",
       "-9995.9999"
      ]
     ],
     "formula": [
      "lim f(x) = L as x -> a",
      "if and only if",
      "left limit = right limit = L"
     ],
     "fig": [
      "ca-closer",
      "ca-onesided"
     ],
     "figAt": {
      "ca-closer": 5,
      "ca-onesided": 8
     },
     "figH": {
      "ca-closer": "Come closer from both sides: is there a number?",
      "ca-onesided": "Walk the graph with your finger"
     }
    },
    {
     "h": "Calculating limits: substitute, factor and cancel, or use a table",
     "pts": [
      "<b>Method for a fraction, as x approaches a.</b> Put \\(x=a\\) in the top and in the bottom.<br>(1) Bottom not 0: the answer is that number.<br>(2) \\(\\frac00\\): factor, cancel the common factor, substitute again.<br>(3) Bottom 0 but top not 0: the limit does not exist (the values grow without bound, positive or negative). ‡",
      "<b>Example, factor and cancel.</b>\\[\\lim_{x\\to 2}\\frac{x^2-4}{x-2}\\]\\[=\\lim_{x\\to 2}\\frac{(x-2)(x+2)}{x-2}\\]\\[=\\lim_{x\\to 2}(x+2)=4\\]",
      "<b>Why may we cancel \\((x-2)\\)?</b> In the limit x is close to 2 but \\(x\\ne 2\\), so \\(x-2\\ne 0\\). We are not dividing by zero.",
      "<b>Example 2, a limit where two factors cancel.</b> At \\(x=-3\\) the fraction is \\(\\frac00\\).\\[\\lim_{x\\to -3}\\frac{3x+9}{x^2-9}\\]\\[=\\lim_{x\\to -3}\\frac{3(x+3)}{(x+3)(x-3)}\\]\\[=\\lim_{x\\to -3}\\frac{3}{x-3}\\]\\[=\\frac{3}{-6}=-\\frac12\\]Both one-sided limits are \\(-\\frac12\\). The figure has an open circle at \\((-3,-\\frac12)\\).",
      "<b>The same fraction at \\(x=3\\).</b> The top is 18 and the bottom is 0, so the factor \\((x-3)\\) stays in the bottom and does not cancel. From the right the values grow without bound, from the left they decrease without bound. The limit does not exist. ‡ (The book mentions an \"Example 2.3\" where neither one-sided limit exists, but the example itself is missing.)",
      "<b>Another \\(\\frac00\\), the form you need for the derivative in Lecture 3.</b> ‡\\[\\lim_{h\\to 0}\\frac{(3+h)^2-9}{h}\\]\\[=\\lim_{h\\to 0}\\frac{6h+h^2}{h}\\]\\[=\\lim_{h\\to 0}(6+h)=6\\]",
      "<b>Example 4, approximating with a table.</b> For \\(\\lim_{x\\to 0}\\frac{\\sin x}{x}\\) no algebra simplifies the fraction, so compute values near 0 (the calculator must be in <b>radians</b> ‡). From both sides the values approach 1:\\[\\lim_{x\\to 0}\\frac{\\sin x}{x}=1\\]",
      "The figure shows a curve with its top at an open circle \\((0,1)\\). \\(\\frac{\\sin x}{x}\\) has the same value at x and \\(-x\\), because odd over odd is even.",
      "<b>Piecewise functions.</b> Use the left formula for the left limit and the right formula for the right limit, then compare. For \\(f(x)=x+3\\) when \\(x\\lt 1\\) and \\(f(x)=5x\\) when \\(x\\ge 1\\): left limit \\(4\\), right limit \\(5\\), so \\(\\lim_{x\\to 1}f(x)\\) does not exist. ‡"
     ],
     "table": [
      [
       "x",
       "\\(\\frac{\\sin x}{x}\\)"
      ],
      [
       "\\(\\pm0.1\\)",
       "0.998334"
      ],
      [
       "\\(\\pm0.01\\)",
       "0.999983"
      ],
      [
       "\\(\\pm0.001\\)",
       "0.99999983"
      ],
      [
       "\\(\\pm0.0001\\)",
       "0.9999999983"
      ],
      [
       "\\(\\pm0.00001\\)",
       "0.999999999983"
      ]
     ],
     "fig": [
      "ca-cancel"
     ],
     "figAt": {
      "ca-cancel": 5
     },
     "figH": {
      "ca-cancel": "0/0 means: factor, cancel, substitute again"
     }
    },
    {
     "h": "L'Hospital's rule and continuity (not in the lectures) ‡",
     "pts": [
      "No lecture, sheet or book page teaches this rule, but Final 2017/2018 asked for it. It needs derivatives (Lectures 3 to 6), so come back to this section after them. ‡",
      "<b>The rule.</b> If substitution gives \\(\\frac00\\) or \\(\\frac{\\infty}{\\infty}\\), then\\[\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\lim_{x\\to a}\\frac{f'(x)}{g'(x)}\\]when the new limit, the one with the derivatives, exists. Differentiate the top and the bottom <b>separately</b>. This is not the quotient rule. ‡",
      "<b>Method.</b> (1) Substitute and write down the form. (2) If it is \\(\\infty-\\infty\\), make one fraction first. (3) If it is \\(\\frac00\\) or \\(\\frac{\\infty}{\\infty}\\), differentiate top and bottom. (4) Substitute again. Still \\(\\frac00\\)? Repeat. ‡",
      "<b>The three limits you already know, checked.</b> ‡\\[\\lim_{x\\to 2}\\frac{x^2-4}{x-2}=\\lim_{x\\to 2}\\frac{2x}{1}=4\\]\\[\\lim_{x\\to -3}\\frac{3x+9}{x^2-9}=\\lim_{x\\to -3}\\frac{3}{2x}=-\\frac12\\]\\[\\lim_{x\\to 0}\\frac{\\sin x}{x}=\\lim_{x\\to 0}\\frac{\\cos x}{1}=1\\]",
      "<b>The exam question (Final 2017/2018).</b> \\(\\lim_{x\\to 0}\\left(\\frac1x-\\frac1{e^x-1}\\right)\\) has the form \\(\\infty-\\infty\\). Make one fraction: ‡\\[\\frac{e^x-1-x}{x(e^x-1)}\\]This is \\(\\frac00\\). Differentiate top and bottom (product rule in the bottom).\\[\\lim_{x\\to 0}\\frac{e^x-1}{e^x-1+xe^x}\\]",
      "It is still \\(\\frac00\\), so repeat. ‡\\[\\lim_{x\\to 0}\\frac{e^x}{2e^x+xe^x}=\\frac{1}{2+0}=\\frac12\\]",
      "<b>Trap.</b> Never use the rule when the form is not \\(\\frac00\\) or \\(\\frac{\\infty}{\\infty}\\). For \\(\\frac{x^2-5}{x-2}\\) at 2 the form is \\(\\frac{-1}{0}\\). The rule would \"give\" 4, but the limit does not exist. ‡",
      "<b>Continuity.</b> The book has the heading \"Limits and Continuity\" but explains only limits, and no paper asks continuity. The definition: f is continuous at a when (1) \\(f(a)\\) is defined, (2) \\(\\lim_{x\\to a}f(x)\\) exists, (3) the two are equal. ‡",
      "Example: \\(\\frac{x^2-4}{x-2}\\) is not continuous at 2. The limit exists (4), but \\(f(2)\\) is not defined, so the graph has a hole. ‡"
     ],
     "formula": [
      "If f/g has the form 0/0 or inf/inf:",
      "lim f(x)/g(x) = lim f'(x)/g'(x)"
     ]
    }
   ],
   "cards": [
    [
     "What is the inverse of a function?",
     "The function with x and y switched. If \\(f(a)=b\\) then \\(f^{-1}(b)=a\\)."
    ],
    [
     "Does \\(f^{-1}(x)\\) mean \\(\\frac1{f(x)}\\)?",
     "No. The \\(-1\\) is only the notation for the inverse, not an exponent."
    ],
    [
     "The 4 steps to find an inverse algebraically",
     "(1) Write \\(y=f(x)\\). (2) Switch x and y. (3) Solve for the new y, from the outside to the inside. (4) Write it as \\(f^{-1}(x)\\) with its domain."
    ],
    [
     "Quick way to find \\(f^{-1}(b)\\)",
     "Solve \\(f(x)=b\\) for x. No formula for the inverse is needed."
    ],
    [
     "Domain and range of the inverse",
     "They are reversed: domain of \\(f^{-1}\\) = range of f, and range of \\(f^{-1}\\) = domain of f."
    ],
    [
     "Horizontal Line Test",
     "A function has an inverse function only if every horizontal line meets its graph at most once. Then it is one-to-one (invertible)."
    ],
    [
     "Vertical Line Test",
     "A graph is a function only if every vertical line meets it at most once."
    ],
    [
     "How are the graphs of a function and its inverse related?",
     "They are symmetrical around the line \\(y=x\\)."
    ],
    [
     "How do you prove that f and g are inverses of each other?",
     "Show that both compositions give x: \\(f(g(x))=x\\) and \\(g(f(x))=x\\)."
    ],
    [
     "Why do even powered functions need a restricted domain?",
     "The curve turns back, so y values repeat and the horizontal line test fails. Using only half of the parabola makes it one-to-one."
    ],
    [
     "Inverse of \\(b^x\\), and of \\(e^x\\)",
     "\\(\\log_bx\\), and \\(\\ln x\\). Their domain is \\((0,\\infty)\\) and their range is \\((-\\infty,\\infty)\\)."
    ],
    [
     "Even function: rule and symmetry",
     "\\(f(-x)=f(x)\\). The graph is symmetric about the y-axis. Examples: \\(x^2,\\ |x|,\\ \\cos x\\)."
    ],
    [
     "Odd function: rule and symmetry",
     "\\(f(-x)=-f(x)\\). The graph is symmetric about the origin. Examples: \\(x^3,\\ \\frac1x,\\ \\sin x,\\ \\tan x\\)."
    ],
    [
     "Product or quotient of two odd functions",
     "Even, because the two minus signs cancel: \\(x\\cdot x^3=x^4\\). The sum of two odd functions is odd. ‡"
    ],
    [
     "Sum, product and composition of two even functions",
     "All of them are even."
    ],
    [
     "What does \\(x\\to a^-\\) mean? And \\(x\\to a^+\\)?",
     "x approaches a from the left (\\(x\\lt a\\)); x approaches a from the right (\\(x\\gt a\\))."
    ],
    [
     "When does \\(\\lim_{x\\to a}f(x)\\) exist?",
     "If and only if both one-sided limits exist and are equal. The value \\(f(a)\\) does not matter."
    ],
    [
     "What do you do when substitution gives \\(\\frac00\\)?",
     "Factor the top and the bottom, cancel the common factor, then substitute again."
    ],
    [
     "Why is \\(\\lim_{x\\to 2}\\frac{x^2-4}{x-2}=4\\) although the function is undefined at 2?",
     "The limit looks near 2, not at 2. For \\(x\\ne 2\\) the fraction equals \\(x+2\\), which approaches 4."
    ],
    [
     "\\(\\lim_{x\\to 0}\\frac{\\sin x}{x}\\)",
     "1 (x in radians). The book finds it from a table of values and a graph."
    ],
    [
     "L'Hospital's rule ‡",
     "For \\(\\frac00\\) or \\(\\frac{\\infty}{\\infty}\\) only: \\(\\lim\\frac{f}{g}=\\lim\\frac{f'}{g'}\\). Differentiate the top and the bottom separately. ‡"
    ]
   ],
   "qa": [
    [
     "Show that \\(f(x)=3x-5\\) and \\(g(x)=\\frac13x+\\frac53\\) are inverses of each other.",
     "Calculate both compositions. \\[f(g(x))=3\\left(\\tfrac13x+\\tfrac53\\right)-5\\] \\[=x+5-5=x\\] \\[g(f(x))=\\tfrac13(3x-5)+\\tfrac53\\] \\[=x-\\tfrac53+\\tfrac53=x\\] Both give x, therefore they are inverses of each other.",
     "Book example"
    ],
    [
     "Find the inverse of \\(f(x)=-\\frac54x-2\\), and state the domain and range of f and of the inverse.",
     "Switch x and y, then solve. \\[x=-\\tfrac54y-2\\] \\[\\tfrac54y=-x-2\\] \\[y=\\tfrac45(-x-2)\\] \\[f^{-1}(x)=\\frac{-4x-8}{5}\\] f is a line, so its domain and range are both \\((-\\infty,\\infty)\\), and the same is true for the inverse. Both are functions, so f is one-to-one. Check: \\(f(0)=-2\\) and \\(f^{-1}(-2)=\\frac{8-8}{5}=0\\).",
     "Book example"
    ],
    [
     "Find the inverse of \\(f(x)=x^2-12x+20\\). Is it a function? If not, how can we make it one?",
     "Complete the square. \\[y=(x-6)^2-16\\] Switch and solve. \\[x+16=(y-6)^2\\] \\[y=\\pm\\sqrt{x+16}+6\\] It is not a function: the \\(\\pm\\) gives two y values for one x, because the parabola fails the horizontal line test. Restrict f to \\(x\\ge 6\\). Then \\[f^{-1}(x)=\\sqrt{x+16}+6\\] with domain \\([-16,\\infty)\\) and range \\([6,\\infty)\\).",
     "Book example"
    ],
    [
     "\\(f(x)=(x+2)^2-3,\\ x\\gt -2\\). Find the inverse and the range of f.",
     "Switch and solve. \\[x+3=(y+2)^2\\] \\[y=\\pm\\sqrt{x+3}-2\\] The domain of f is \\(x\\gt -2\\), so the range of the inverse is \\(y\\gt -2\\). Take the positive root. \\[f^{-1}(x)=\\sqrt{x+3}-2\\] The inverse has domain \\((-3,\\infty)\\) and range \\((-2,\\infty)\\). So the range of f is \\((-3,\\infty)\\).",
     "Book example"
    ],
    [
     "Identify whether the following functions are even, odd, or neither: (1) \\(f(x)=x^2-1\\) (2) \\(g(x)=|x-1|\\) (3) \\(h(x)=-3x^5\\)",
     "Replace x by \\(-x\\) in each one. (1) \\[f(-x)=(-x)^2-1=x^2-1\\] This is \\(f(x)\\), so f is even. (2) \\[g(-x)=|-x-1|=|x+1|\\] This is neither \\(g(x)\\) nor \\(-g(x)\\), so g is neither odd nor even. (3) \\[h(-x)=-3(-x)^5=3x^5\\] This is \\(-h(x)\\), so h is odd.",
     "Book example"
    ],
    [
     "Complete the tables. (1) f is odd with \\(f(-1)=-2,\\ f(-\\frac12)=-4,\\ f(-\\frac14)=-8\\). Find \\(f(1),f(\\frac12),f(\\frac14)\\). (2) f is even with \\(f(0)=-6,\\ f(1)=-5,\\ f(3)=-3\\). Find \\(f(-1),f(-3)\\).",
     "(1) Odd means \\(f(-x)=-f(x)\\), so change the sign: \\(f(1)=2,\\ f(\\frac12)=4,\\ f(\\frac14)=8\\). (2) Even means \\(f(-x)=f(x)\\), so copy the value: \\(f(-1)=-5,\\ f(-3)=-3\\). The book prints \"3 and 1\" for part 2, which is wrong. ‡",
     "Book example"
    ],
    [
     "Compare \\(\\lim_{x\\to 2}\\frac{x^2-4}{x-2}\\) and \\(\\lim_{x\\to 2}\\frac{x^2-5}{x-2}\\).",
     "Both functions are undefined at \\(x=2\\). First one: the form is \\(\\frac00\\), so factor. \\[\\frac{(x-2)(x+2)}{x-2}=x+2\\] The limit is 4, and it is the same from both sides. Second one: at 2 the top is \\(-1\\) and the bottom is 0, so nothing cancels. For \\(x\\lt 2\\) the values are 13.9, 103.99, 1003.999, ... and increase without bound. For \\(x\\gt 2\\) they are -5.9, -95.99, -995.999, ... and decrease without bound. Neither one-sided limit exists, so the limit does not exist.",
     "Book example"
    ],
    [
     "\\(f(x)=x^2+1\\) for \\(x\\lt 1\\), \\(f(1)=4\\), and \\(f(x)=3-x\\) for \\(x\\gt 1\\). Find both one-sided limits at 1 and \\(\\lim_{x\\to 1}f(x)\\). Is f continuous at 1?",
     "Left: use \\(x^2+1\\). \\[\\lim_{x\\to 1^-}f(x)=1+1=2\\] Right: use \\(3-x\\). \\[\\lim_{x\\to 1^+}f(x)=3-1=2\\] They are equal, so \\(\\lim_{x\\to 1}f(x)=2\\). The value \\(f(1)=4\\) does not affect the limit. Since \\(f(1)\\ne 2\\), f is not continuous at 1. ‡"
    ],
    [
     "Use L'Hospital's rule to find \\(\\lim_{x\\to 0}\\frac{e^x-1-x}{x^2}\\). ‡",
     "At 0 the form is \\(\\frac{1-1-0}{0}=\\frac00\\), so the rule applies. ‡ Differentiate the top and the bottom separately. \\[\\lim_{x\\to 0}\\frac{e^x-1}{2x}\\] It is still \\(\\frac00\\), so apply it again. \\[\\lim_{x\\to 0}\\frac{e^x}{2}=\\frac12\\]"
    ]
   ],
   "quiz": [
    {
     "q": "If \\(f(x)=2x+6\\), what is \\(f^{-1}(3)\\)?",
     "o": [
      [
       "\\(12\\)",
       "This is \\(f(3)=2(3)+6=12\\). The question gives the output 3 and asks for the input."
      ],
      [
       "\\(-\\frac32\\)",
       "Correct. The 3 is the output, so solve \\(3=2x+6\\): \\(2x=-3\\), so \\(x=-\\frac32\\)."
      ],
      [
       "\\(\\frac1{12}\\)",
       "This is \\(\\frac1{f(3)}\\). The \\(-1\\) in \\(f^{-1}\\) is a notation, not a negative exponent."
      ],
      [
       "\\(\\frac92\\)",
       "This comes from adding 6 instead of subtracting it: \\(\\frac{3+6}{2}\\). To undo \\(+6\\) we subtract 6."
      ]
     ],
     "a": 1,
     "src": "Book example"
    },
    {
     "q": "If \\(f(x)=x^5+x^3\\), what is \\((f^{-1}(4))^5+(f^{-1}(4))^3-4\\)?",
     "o": [
      [
       "\\(0\\)",
       "Correct. With \\(a=f^{-1}(4)\\) we have \\(a^5+a^3=f(a)=4\\), and then the question subtracts 4: \\(4-4=0\\)."
      ],
      [
       "\\(4\\)",
       "This is the value of the first two terms only; the question also subtracts 4."
      ],
      [
       "\\(1084\\)",
       "This is \\(4^5+4^3-4\\), which puts 4 itself in place of \\(f^{-1}(4)\\)."
      ],
      [
       "It cannot be found without a formula for \\(f^{-1}\\)",
       "No formula is needed: the expression is \\(f(f^{-1}(4))-4\\), and f undoes its inverse."
      ]
     ],
     "a": 0,
     "src": "Book example"
    },
    {
     "q": "The inverse of \\(y=3x-4\\) is",
     "o": [
      [
       "\\(y=\\frac x3+4\\)",
       "Here only x was divided by 3. The 4 must be added first, then everything is divided by 3."
      ],
      [
       "\\(y=\\frac{x-4}{3}\\)",
       "The sign is wrong: to undo \\(-4\\) we add 4, not subtract it again."
      ],
      [
       "\\(y=\\frac{x+4}{3}\\)",
       "Correct. Switch to \\(x=3y-4\\), add 4, then divide by 3."
      ],
      [
       "\\(y=\\frac1{3x-4}\\)",
       "This is the reciprocal of the function, not its inverse. They are different things."
      ]
     ],
     "a": 2,
     "src": "Book example"
    },
    {
     "q": "\\(\\{(1,4),(3,5),(7,2),(12,4)\\}\\) is a function, but it does not have an inverse.",
     "o": [
      [
       "True",
       "Correct. No x is repeated, so it is a function. But y = 4 comes from both 1 and 12, so it is not one-to-one."
      ],
      [
       "False",
       "After switching, the points (4,1) and (4,12) give one x two answers, so the inverse is not a function."
      ]
     ],
     "a": 0,
     "src": "Book example"
    },
    {
     "q": "The inverse of \\(y=3^{x-3}+2\\) is",
     "o": [
      [
       "\\(y=\\log_3(x-3)+2\\)",
       "The two shifts were left in their old places. Undo \\(+2\\) first, so 2 goes inside the logarithm."
      ],
      [
       "\\(y=\\log_3(x+2)+3\\)",
       "The sign inside is wrong: moving \\(+2\\) to the other side gives \\(x-2\\), not \\(x+2\\)."
      ],
      [
       "\\(y=\\log_3(x-2)-3\\)",
       "The sign outside is wrong: from \\(\\log_3(x-2)=y-3\\) we add 3, we do not subtract it."
      ],
      [
       "\\(y=\\log_3(x-2)+3\\)",
       "Correct. Switch and subtract 2: \\(x-2=3^{y-3}\\). Take \\(\\log_3\\): \\(\\log_3(x-2)=y-3\\). Then add 3."
      ]
     ],
     "a": 3,
     "src": "Book example"
    },
    {
     "q": "The function \\(g(x)=|x-1|\\) is",
     "o": [
      [
       "Even",
       "\\(|x|\\) is even, but the shift by 1 breaks the symmetry: \\(g(1)=0\\) while \\(g(-1)=2\\)."
      ],
      [
       "Odd",
       "An odd function would need \\(g(-1)=-g(1)=0\\), but here the value is \\(g(-1)=2\\)."
      ],
      [
       "Neither odd nor even",
       "Correct. Replacing x by \\(-x\\) gives \\(|x+1|\\), which is neither \\(g(x)\\) nor \\(-g(x)\\)."
      ],
      [
       "Both odd and even",
       "Only the zero function is both, and \\(g(-1)=2\\) shows that g is not zero everywhere."
      ]
     ],
     "a": 2,
     "src": "Book example"
    },
    {
     "q": "The function \\(h(x)=-3x^5\\) is",
     "o": [
      [
       "Even",
       "An even function would need equal values at 1 and \\(-1\\), but \\(h(-1)=3\\) and \\(h(1)=-3\\)."
      ],
      [
       "Odd",
       "Correct. The power 5 is odd, so the sign changes: \\(h(-x)=-3(-x)^5=3x^5=-h(x)\\)."
      ],
      [
       "Neither odd nor even",
       "There is a clear pattern: every value changes sign when x changes sign, so it is not neither."
      ]
     ],
     "a": 1,
     "src": "Book example"
    },
    {
     "q": "Evaluate \\(\\lim_{x\\to -3}\\frac{3x+9}{x^2-9}\\).",
     "o": [
      [
       "\\(0\\)",
       "The top becomes 0, but so does the bottom. \\(\\frac00\\) is not 0; we must cancel first."
      ],
      [
       "It does not exist",
       "That happens when the bottom is 0 and the top is not. Here both are 0 and the factor \\((x+3)\\) cancels."
      ],
      [
       "\\(\\frac12\\)",
       "The sign was lost: at \\(x=-3\\) the bottom \\(x-3\\) is \\(-6\\), not 6."
      ],
      [
       "\\(-\\frac12\\)",
       "Correct. Cancel the factor \\((x+3)\\) to get \\(\\frac3{x-3}\\), then substitute: \\(\\frac3{-6}=-\\frac12\\)."
      ]
     ],
     "a": 3,
     "src": "Book example"
    },
    {
     "q": "Consider \\(g(x)=\\frac{x^2-5}{x-2}\\) as \\(x\\to 2\\). Which statement is right?",
     "o": [
      [
       "Neither one-sided limit exists, so the limit does not exist",
       "Correct. g grows without bound from the left and decreases without bound from the right."
      ],
      [
       "The limit is 4, as for \\(\\frac{x^2-4}{x-2}\\)",
       "With \\(x^2-4\\) the factor \\((x-2)\\) cancels. \\(x^2-5\\) has no such factor: at 2 it is \\(-1\\)."
      ],
      [
       "The left limit exists but the right limit does not",
       "From the left the values are 13.9, 103.99, 1003.999, which approach no number at all."
      ],
      [
       "The limit is \\(-1\\), the value of the numerator",
       "\\(-1\\) is only the top at \\(x=2\\). It is divided by a number close to 0, so the result is huge."
      ]
     ],
     "a": 0,
     "src": "Book example"
    },
    {
     "q": "The inverse of \\(f(x)=\\frac{3x+1}{x-2}\\) is",
     "o": [
      [
       "\\(\\frac{x-2}{3x+1}\\)",
       "This turns the fraction upside down. That is \\(\\frac1{f(x)}\\), not the inverse function."
      ],
      [
       "\\(\\frac{2x+1}{x-3}\\)",
       "Correct. Switch and multiply out: \\(xy-2x=3y+1\\). Collect the y terms: \\(y(x-3)=2x+1\\)."
      ],
      [
       "\\(\\frac{2x-1}{x-3}\\)",
       "A sign slip: the 1 is already on the right side of \\(xy-2x=3y+1\\) and stays positive."
      ],
      [
       "\\(\\frac{2x+1}{x+3}\\)",
       "The sign below is wrong. Moving \\(3y\\) to the left side gives \\(xy-3y=y(x-3)\\), not \\(y(x+3)\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "\\(f(x)=x^3+2x+5\\) is one-to-one. Find \\(f^{-1}(8)\\).",
     "o": [
      [
       "\\(533\\)",
       "This is \\(f(8)=512+16+5\\). The 8 is an output here, not an input."
      ],
      [
       "\\(0\\)",
       "At 0 the function gives 5, so this is \\(f^{-1}(5)\\). We need the x that gives 8."
      ],
      [
       "\\(1\\)",
       "Correct. Try small numbers for x: \\(f(1)=1+2+5=8\\), so \\(f^{-1}(8)=1\\)."
      ],
      [
       "\\(2\\)",
       "\\(2\\) is the cube root of 8, but f is not only \\(x^3\\): \\(f(2)=8+4+5=17\\)."
      ]
     ],
     "a": 2
    },
    {
     "q": "The inverse of \\(f(x)=\\sqrt{x-4}\\) is",
     "o": [
      [
       "\\(x^2+4\\) for every real x",
       "The formula is right but the condition is missing: f gives only values \\(\\ge 0\\), so the inverse accepts only \\(x\\ge 0\\)."
      ],
      [
       "\\(x^2-4,\\ x\\ge 0\\)",
       "The sign of 4 is wrong: from \\(x^2=y-4\\) we add 4."
      ],
      [
       "\\(x^2+4,\\ x\\ge 4\\)",
       "\\(x\\ge 4\\) is the domain of f. The domain of the inverse is the range of f, which is \\([0,\\infty)\\)."
      ],
      [
       "\\(x^2+4,\\ x\\ge 0\\)",
       "Correct. \\(x=\\sqrt{y-4}\\) gives \\(y=x^2+4\\), and the range of f gives \\(x\\ge 0\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "The product of two odd functions is an odd function.",
     "o": [
      [
       "True",
       "Test it: \\(x\\) and \\(x^3\\) are odd, but \\(x\\cdot x^3=x^4\\) is even. The statement is right for the sum, not the product."
      ],
      [
       "False",
       "Correct. The two minus signs cancel, so the product is even. (The book says otherwise; that is an error. ‡)"
      ]
     ],
     "a": 1
    },
    {
     "q": "Which of these functions is odd?",
     "o": [
      [
       "\\(x^3-x\\)",
       "Correct. Both powers are odd, so every sign changes: \\((-x)^3-(-x)=-(x^3-x)\\)."
      ],
      [
       "\\(x^3-x+1\\)",
       "The constant 1 does not change sign when x becomes \\(-x\\), so this one is neither."
      ],
      [
       "\\(x^4-x^2\\)",
       "Both powers are even, so replacing x by \\(-x\\) changes nothing: it is even."
      ],
      [
       "\\(x^3+x^2\\)",
       "It mixes an odd and an even power: only one term changes sign, so it is neither."
      ]
     ],
     "a": 0
    },
    {
     "q": "Evaluate \\(\\lim_{x\\to 3}\\frac{x^2-x-6}{x-3}\\).",
     "o": [
      [
       "\\(1\\)",
       "This uses the wrong factors: \\((x-3)(x-2)\\) is \\(x^2-5x+6\\). The right factors are \\((x-3)(x+2)\\)."
      ],
      [
       "\\(0\\)",
       "The top is 0 at 3, but the bottom is 0 too. That is \\(\\frac00\\), a sign to factor, not an answer."
      ],
      [
       "\\(5\\)",
       "Correct. Factor the top and cancel: \\(\\frac{(x-3)(x+2)}{x-3}=x+2\\), and at 3 this is 5."
      ],
      [
       "It does not exist",
       "The function is undefined at 3, but the limit looks only near 3, where the fraction equals \\(x+2\\)."
      ]
     ],
     "a": 2
    },
    {
     "q": "\\(f(x)=x^2+1\\) for \\(x\\lt 2\\) and \\(f(x)=3x-1\\) for \\(x\\ge 2\\). Then \\(\\lim_{x\\to 2}f(x)\\) is",
     "o": [
      [
       "\\(10\\), the sum of the two sides",
       "One-sided limits are compared, never added. Both sides are 5."
      ],
      [
       "\\(5\\)",
       "Correct. Left: \\(4+1=5\\). Right: \\(6-1=5\\). They are equal, so the limit is 5."
      ],
      [
       "It does not exist, because f has two formulas",
       "Two formulas do not matter by themselves. The limit fails only if the two sides give different numbers."
      ],
      [
       "\\(3\\)",
       "3 is only the coefficient of x in the second formula, not its value: \\(3(2)-1=5\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "If \\(f(a)\\) is undefined, then \\(\\lim_{x\\to a}f(x)\\) cannot exist.",
     "o": [
      [
       "True",
       "\\(\\frac{x^2-4}{x-2}\\) is undefined at 2, yet its limit there is 4. The limit does not use the value at the point."
      ],
      [
       "False",
       "Correct. A limit describes f near a, not at a. \\(\\frac{\\sin x}x\\) at 0 is another example."
      ]
     ],
     "a": 1
    },
    {
     "q": "By L'Hospital's rule ‡, \\(\\lim_{x\\to 0}\\frac{e^{2x}-1}{x}\\) is",
     "o": [
      [
       "\\(2\\)",
       "Correct. The form is \\(\\frac00\\). Differentiate: \\(\\frac{2e^{2x}}{1}\\), which is 2 at \\(x=0\\)."
      ],
      [
       "\\(1\\)",
       "The inner derivative was forgotten: the derivative of \\(e^{2x}\\) is \\(2e^{2x}\\), not \\(e^{2x}\\)."
      ],
      [
       "\\(0\\)",
       "Only the top was looked at. The bottom is also 0, so the form is \\(\\frac00\\) and needs work."
      ],
      [
       "It does not exist",
       "A zero bottom means \"does not exist\" only when the top is not 0. Here the top is \\(1-1=0\\)."
      ]
     ],
     "a": 0
    },
    {
     "q": "Assume that the function has an inverse, and, without solving for the inverse, find the indicated value. \\(f(x)=\\sqrt{x^5+30x^3+32x+1};\\ f^{-1}(8)\\)",
     "o": [
      [
       "\\(x=0,\\ \\pm1,\\ \\pm8\\)",
       "An inverse function gives exactly one value, and \\(f(0)=\\sqrt1=1\\), not 8."
      ],
      [
       "\\(x=-30,\\ -32\\)",
       "−30 and −32 are only the coefficients with a minus sign; for negative x like these the root is not real."
      ],
      [
       "\\(x=8\\)",
       "8 is the output, not the input: \\(f(8)=\\sqrt{48385}\\approx 220\\), not 8."
      ],
      [
       "\\(x=1\\)",
       "Correct. \\(f^{-1}(8)\\) is the x with \\(f(x)=8\\), that is \\(x^5+30x^3+32x+1=64\\). At \\(x=1\\): \\(1+30+32+1=64\\). (L2, Inverse function)"
      ]
     ],
     "a": 3,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "The function \\(g(x)\\) such that \\(f(g(x))=g(f(x))=x;\\ f(x)=11x^7+12\\) for all x is",
     "o": [
      [
       "\\(g(x)=\\sqrt[7]{\\frac{x+11}{12}}\\)",
       "The numbers 11 and 12 are exchanged and the sign is wrong: undo +12 first, then divide by 11."
      ],
      [
       "\\(g(x)=\\pm\\sqrt{\\frac{x-12}{11}}\\)",
       "It takes a square root; the power is 7, so we need the seventh root, and there is no ±."
      ],
      [
       "\\(g(x)=\\sqrt[7]{\\frac{x-12}{11}}\\)",
       "Correct. g is the inverse: \\(y=11x^7+12\\) gives \\(x^7=\\frac{y-12}{11}\\), then take the seventh root. (L2, Finding inverses algebraically)"
      ],
      [
       "\\(g(x)=\\pm\\sqrt{\\frac{x+11}{12}}\\)",
       "Wrong root and wrong numbers; with ± it would not even be a function."
      ]
     ],
     "a": 2,
     "src": "Midterm 2018/19 Model B"
    }
   ]
  },
  {
   "n": 3,
   "title": "Straight Lines and the Derivative",
   "notes": [
    {
     "h": "Nonvertical lines: the slope-intercept equation",
     "pts": [
      "<b>Equations of nonvertical lines</b>: a nonvertical line L has an equation of the form \\[y=mx+b\\] The number <b>m</b> is called the <b>slope</b> of L and the point (0, b) is called the <b>y-intercept</b>. This equation is called the <b>slope-intercept equation</b> of L.",
      "<b>Lecture example</b>: \\(y=3x-4\\). Here \\(m=3\\) and \\(b=-4\\).",
      "<b>Positive slope</b>: the line rises from left to right. The slide draws \\(y=2x-1\\), \\(y=2x\\) and \\(y=2x+1\\): three parallel lines with slope 2 that cut the y-axis at −1, 0 and 1.",
      "<b>Negative slope</b>: the line falls from left to right. The slide draws \\(y=-2x-1\\), \\(y=-2x\\) and \\(y=-2x+1\\).",
      "<b>Zero and undefined slope</b> (course book): a line is <b>horizontal</b> if and only if its slope is zero. When \\(x_1=x_2\\) the line is <b>vertical</b> and the slope is <b>undefined</b>.",
      "<b>General form</b> (section): \\(Ay+Bx+C=0\\), with A, B, C real numbers. Its slope is \\[m=-\\frac{B}{A}\\] Here A is the number with <b>y</b> and B is the number with <b>x</b>. The domain of a linear function is all real numbers."
     ],
     "fig": [
      "ca-line"
     ],
     "figAt": {
      "ca-line": 3
     },
     "figH": {
      "ca-line": "Move m, move b: what happens to the line?"
     }
    },
    {
     "h": "The five slope properties",
     "pts": [
      "<b>Slope Property 1</b>: suppose that we start at a point on a line of slope m and move one unit to the right. Then we must move m units in the y-direction in order to return to the line. (The figure: up if m is positive, down if m is negative, no move if m is zero.)",
      "<b>Slope Property 2</b>: we can compute the slope of a line by knowing two points on the line. If \\((x_1,y_1)\\) and \\((x_2,y_2)\\) are on the line, then \\[m=\\frac{y_2-y_1}{x_2-x_1}\\] The book calls the top \"rise\" \\(\\Delta y\\) and the bottom \"run\" \\(\\Delta x\\).",
      "<b>Slope Property 3</b>: the equation of a line can be obtained if we know the slope and one point on the line. If the slope is m and \\((x_1,y_1)\\) is on the line, then \\[y-y_1=m(x-x_1)\\] This is called the <b>point-slope form</b>. The book also writes it as \\(y=m(x-x_0)+y_0\\). (On page 71 the book prints \\(y_2-y_1=m(x_2-x_1)\\); in the equation of the line the free point must stay \\((x,y)\\) ‡.)",
      "<b>Slope Property 4</b>: distinct lines of the same slope are <b>parallel</b>. Conversely, if two lines are parallel, they have the same slope: \\(m_1=m_2\\).",
      "<b>Slope Property 5</b>: when two lines are <b>perpendicular</b>, the product of their slopes is −1: \\[m_1\\cdot m_2=-1,\\qquad m_2=-\\frac{1}{m_1}\\]",
      "The book adds for vertical lines: any two vertical lines are parallel, and any vertical line and any horizontal line are perpendicular (Property 5 cannot be used there, because a vertical line has no slope)."
     ],
     "fig": [
      "ca-perp"
     ],
     "figAt": {
      "ca-perp": 4
     },
     "figH": {
      "ca-perp": "Parallel keeps the slope, perpendicular turns it over"
     }
    },
    {
     "h": "Method: find the slope and the y-intercept",
     "pts": [
      "<b>From an equation</b>: (1) leave y alone on one side, (2) split the fraction so that x stands alone, (3) the number multiplied by x is the slope, the number added is the y-intercept.",
      "<b>Lecture example</b>: find the slope and y-intercept of \\(y=\\frac{x+1}{3}\\). \\[y=\\frac{x}{3}+\\frac13=\\frac13x+\\frac13\\] The slope is \\(\\frac13\\) and the y-intercept is \\(\\frac13\\), or (0, 1/3). The slide notes it is a coincidence that the two numbers are the same; this does not normally occur.",
      "<b>Section example</b>: \\(y=\\frac{x+6}{2}\\) gives \\(y=\\frac12x+3\\): slope \\(\\frac12\\), y-intercept 3 (put \\(x=0\\)). For the x-intercept put \\(y=0\\): \\[0=\\tfrac12x+3\\ \\Rightarrow\\ x=-6\\]",
      "<b>From a general equation</b> such as \\(3x-4y+8=0\\): \\[4y=3x+8\\ \\Rightarrow\\ y=\\tfrac34x+2\\] so \\(m=\\frac34\\). Never read the slope before y is alone.",
      "<b>From two points</b> (book Example 1): the points (4, 3) and (2, 5). \\[m=\\frac{5-3}{2-4}=\\frac{2}{-2}=-1\\] Subtract in the same order on top and on the bottom.",
      "<b>Are three points colinear?</b> (book Example 2): (1, 2), (3, 10), (4, 14). \\[\\frac{10-2}{3-1}=4,\\qquad \\frac{14-10}{4-3}=4\\] The slopes are the same, so the points are colinear (on one line).",
      "<b>Find a second point</b> (book Example 3 and First rev): a line passes through (2, 1) with slope \\(\\frac23\\). Choose \\(x_2=5\\): \\[\\frac23=\\frac{y_2-1}{5-2}\\ \\Rightarrow\\ y_2-1=2,\\ y_2=3\\] A second point is (5, 3). The same thing: 3 units to the right, then 2 units up."
     ]
    },
    {
     "h": "Method: write the equation of a line, and sketch it",
     "pts": [
      "<b>One method for every question</b>: (1) get the slope m, (2) get one point \\((x_1,y_1)\\), (3) put them in \\(y-y_1=m(x-x_1)\\), (4) simplify to \\(y=mx+b\\), (5) check by putting the point back in. Only step 1 changes, see the table.",
      "<b>Slope and point</b> (book Example 8): through (−1, 1) with slope \\(\\frac12\\). \\[y-1=\\tfrac12(x+1)\\] \\[y=\\tfrac12x+\\tfrac32\\]",
      "<b>Two points</b> (lecture): through (−1/2, 0) and (1, 2). \\[m=\\frac{2-0}{1-(-\\frac12)}=\\frac{2}{\\frac32}=\\frac43\\] \\[y-2=\\tfrac43(x-1)\\] \\[y=\\tfrac43x-\\tfrac43+2=\\tfrac43x+\\tfrac23\\]",
      "<b>Two points</b> (book Example 4 and First rev): through (3, 1) and (4, −1). \\[m=\\frac{-1-1}{4-3}=-2\\] \\[y=-2(x-3)+1\\] The book is happy to leave it like this; multiplied out it is \\(y=-2x+7\\). To graph it, plot (3, 1) and (4, −1) and join them.",
      "<b>Two points</b> (section): through (1, 0) and (−2, 1). \\[m=\\frac{1-0}{-2-1}=-\\frac13\\] \\[y-0=-\\tfrac13(x-1)\\] \\[y=-\\tfrac13x+\\tfrac13\\] The y-intercept is \\(\\frac13\\).",
      "<b>Parallel line</b> (book Example 5): parallel to \\(y=3x-2\\) through (−1, 3). Same slope, \\(m=3\\). \\[y=3[x-(-1)]+3\\] \\[y=3x+6\\]",
      "<b>Perpendicular line</b> (lecture): through (2, 0), perpendicular to \\(y=2x\\). \\[2m=-1\\ \\Rightarrow\\ m=-0.5\\] \\[y-0=-0.5(x-2)\\] \\[y=-0.5x+1\\]",
      "<b>Two more perpendicular lines</b>. Book Example 6: perpendicular to \\(y=-2x+4\\) at (1, 2): \\(m=\\frac{-1}{-2}=\\frac12\\), so \\(y=\\frac12(x-1)+2\\). Section: through (1, −2), perpendicular to \\(y=2x+3\\): \\[y+2=-\\tfrac12(x-1)\\] \\[y=-\\tfrac12x-\\tfrac32\\]",
      "<b>Sketching</b> (lecture): sketch the line passing through (−1, 1) with slope ½. Use Slope Property 1: begin at (−1, 1), move up one unit and to the right two units to reach (1, 2). Connect the two points, since two points determine a straight line."
     ],
     "table": [
      [
       "You are given",
       "The slope m is"
      ],
      [
       "The slope itself",
       "given"
      ],
      [
       "Two points",
       "\\(\\frac{y_2-y_1}{x_2-x_1}\\)"
      ],
      [
       "Parallel to a line of slope \\(m_1\\)",
       "\\(m_1\\)"
      ],
      [
       "Perpendicular to a line of slope \\(m_1\\)",
       "\\(-\\frac{1}{m_1}\\)"
      ],
      [
       "Tangent to y = f(x) at x = a",
       "\\(f'(a)\\)"
      ],
      [
       "Normal to y = f(x) at x = a",
       "\\(-\\frac{1}{f'(a)}\\)"
      ]
     ]
    },
    {
     "h": "Tangent lines and the slope of a curve",
     "pts": [
      "<b>Tangent line to a circle at a point P</b>: the straight line that touches the circle at just the one point P. The figure enlarges the circle near P: the closer you look, the more the circle looks like its tangent line.",
      "<b>The slope of a curve at a point P</b>: the slope of the tangent line to the curve at P. The slide enlarges three curves around P: one rising, one flat at its top, one falling.",
      "<b>Example, slope of a graph</b>: estimate the slope at P from a grid. The tangent line at P rises one unit for each unit change in x, so \\[\\frac{\\text{change in }y}{\\text{change in }x}=\\frac11=1\\]",
      "<b>Slope of a curve as a rate of change</b>: the slope of a curve at a point P (that is, the slope of the tangent line at P) measures the rate of change (the rate of increase or decrease) of the curve as it passes through P.",
      "<b>A line has one gradient, a curve has many</b> (book; gradient = slope). The production function drawn as a line has gradient \\(\\frac{\\Delta Y}{\\Delta L}=\\frac{200}{10}=20\\): 20 more units of output for each extra worker (the marginal product of labour). When it is a curve, the gradient is higher at 10 workers than at 40 workers.",
      "<b>Getting closer and closer</b> (book Example 1.1): \\(y=\\frac{x^2}{4}\\) at \\(x=2\\). The slope of PQ is 1.25 with Q at \\(x=3\\), 1.125 with Q at 2.5, and 1.00025 with Q at 2.001. It approaches <b>1</b>. At \\(x=3\\): 1.525, 1.5025, 1.50025 approach <b>1.5</b>.",
      "So in general the gradient at P is a limit: \\[\\frac{dy}{dx}=\\lim_{\\Delta x\\to 0}\\frac{\\Delta y}{\\Delta x}\\] \\(\\frac{dy}{dx}\\) is pronounced \"dee y by dee x\", it measures the gradient, and it is called the derivative of y."
     ],
     "fig": [
      "ca-secant"
     ],
     "figAt": {
      "ca-secant": 5
     },
     "figH": {
      "ca-secant": "Slide Q towards P: the secant becomes the tangent"
     }
    },
    {
     "h": "The derivative, its notation and the power rule",
     "pts": [
      "<b>Derivative</b>: the slope formula for a function \\(y=f(x)\\), denoted \\(y'=f'(x)\\). Example: for \\(f(x)=x^3\\) the derivative is \\(f'(x)=3x^2\\). <b>Differentiation</b>: the process of computing a derivative.",
      "<b>Leibniz notation</b>: the symbol \\(\\frac{d}{dx}\\) is read \"the derivative with respect to x\". \\[\\frac{d}{dx}f(x)=f'(x)\\] For \\(y=x^6\\) we may write \\(\\frac{dy}{dx}=6x^5\\). The slide calls it a better and more effective notation for working with derivatives.",
      "<b>Power Rule</b>: let r be any number and let \\(f(x)=x^r\\). Then \\[f'(x)=r\\,x^{r-1}\\] In words: bring the power down in front, then subtract 1 from the power. r may be negative or a fraction.",
      "The first four rows of the table are the slide's starting results, and the Power Rule sums them up. The line \\(mx+b\\) has derivative m because its slope is the same everywhere, and a constant has derivative 0 because its graph is horizontal.",
      "<b>Rewrite first</b>. The rule works only on the shape \\(x^r\\), so change roots and fractions: \\[\\sqrt[n]{x^m}=x^{m/n},\\qquad \\frac{1}{x^n}=x^{-n}\\]",
      "<b>Lecture example</b>: differentiate \\(f(x)=\\frac{1}{\\sqrt[7]{x}}\\). \\[f(x)=\\frac{1}{x^{1/7}}=x^{-1/7}\\] \\[f'(x)=-\\tfrac17x^{-\\frac17-1}=-\\tfrac17x^{-8/7}\\]",
      "<b>Slope at a value of x</b> (lecture): the slope of \\(y=x^5\\) at \\(x=-2\\). \\[f'(x)=5x^4\\] \\[f'(-2)=5(-2)^4=5\\cdot16=80\\] First differentiate, then put the number in.",
      "<b>More examples</b>. Notation slide: \\(\\frac{d}{dx}(x^{5/3})=\\frac53x^{2/3}\\) and \\(\\frac{d}{dx}\\left(\\frac1x\\right)=-\\frac{1}{x^2}\\). Book: \\(y=x^9\\) gives \\(9x^8\\); \\(Y=t^{1.2}\\) gives \\(1.2t^{0.2}\\); \\(F=L^{2/3}\\) gives \\(\\frac{2}{3L^{1/3}}\\); \\(y=\\frac{1}{x^2}\\) gives \\(-\\frac{2}{x^3}\\).",
      "<b>Book</b>: for \\(y=x^3\\), \\(\\frac{dy}{dx}=3x^2\\), so the gradient is 3 at \\(x=1\\), 12 at \\(x=-2\\) and 300 at \\(x=10\\). The square root: \\(\\frac{d}{dP}P^{1/2}=\\frac{1}{2P^{1/2}}\\) (the book prints the function as \\(Q(P)=Q^{1/2}\\); it must be \\(P^{1/2}\\) ‡)."
     ],
     "table": [
      [
       "f(x)",
       "f'(x)"
      ],
      [
       "\\(mx+b\\)",
       "\\(m\\)"
      ],
      [
       "constant \\(b\\)",
       "0"
      ],
      [
       "\\(x^2\\)",
       "\\(2x\\)"
      ],
      [
       "\\(x^3\\)",
       "\\(3x^2\\)"
      ],
      [
       "\\(x^r\\)",
       "\\(r\\,x^{r-1}\\)"
      ],
      [
       "\\(\\sqrt x\\)",
       "\\(\\frac{1}{2\\sqrt x}\\)"
      ],
      [
       "\\(\\frac1x\\)",
       "\\(-\\frac{1}{x^2}\\)"
      ]
     ],
     "fig": [
      "ca-twin"
     ],
     "figAt": {
      "ca-twin": 3
     },
     "figH": {
      "ca-twin": "The slope above is the height below"
     }
    },
    {
     "h": "The definition of the derivative as a limit",
     "pts": [
      "<b>The difference quotient</b> is \\[\\frac{f(x+h)-f(x)}{h}\\] In the figure it is the slope of the dashed line through \\(P(x,f(x))\\) and \\(Q(x+h,f(x+h))\\): the rise is \\(f(x+h)-f(x)\\) and the run is h.",
      "<b>Definition of the derivative</b>: \\[f'(x)=\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}\\] At a point \\(x=a\\) (book Definition 1.1, the slope of the tangent line): \\[m_{\\tan}=\\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}\\] provided the limit exists.",
      "<b>The three-step method</b>. To calculate \\(f'(x)\\): (1) first calculate the quotient \\(\\frac{f(x+h)-f(x)}{h}\\) for \\(h\\ne0\\); (2) then let h approach zero; (3) the quantity \\(\\frac{f(x+h)-f(x)}{h}\\) will approach \\(f'(x)\\).",
      "<b>The working plan</b>: write \\(f(x+h)\\) by replacing <b>every</b> x with \\((x+h)\\), subtract \\(f(x)\\), simplify until an h can be cancelled, and only then put \\(h=0\\). If you put \\(h=0\\) too early you get \\(\\frac00\\).",
      "<b>Polynomial</b> (lecture): \\(f(x)=-x^2+2\\). \\[\\frac{-(x+h)^2+2-(-x^2+2)}{h}\\] \\[=\\frac{-x^2-2xh-h^2+2+x^2-2}{h}\\] \\[=\\frac{-2xh-h^2}{h}=\\frac{h(-2x-h)}{h}=-2x-h\\] As h approaches 0 this approaches −2x, so \\(f'(x)=-2x\\).",
      "<b>Section</b>: \\(y=x^2\\). \\[\\lim_{h\\to0}\\frac{(x+h)^2-x^2}{h}=\\lim_{h\\to0}\\frac{2xh+h^2}{h}\\] \\[=\\lim_{h\\to0}(2x+h)=2x\\]",
      "<b>Fraction</b> (lecture): \\(f(x)=\\frac{1}{2x+5}\\). Use a common denominator. \\[\\lim_{h\\to0}\\frac1h\\left[\\frac{1}{2x+2h+5}-\\frac{1}{2x+5}\\right]\\] \\[=\\lim_{h\\to0}\\frac{(2x+5)-(2x+2h+5)}{h(2x+2h+5)(2x+5)}\\] \\[=\\lim_{h\\to0}\\frac{-2h}{h(2x+2h+5)(2x+5)}\\] \\[=\\lim_{h\\to0}\\frac{-2}{(2x+2h+5)(2x+5)}=\\frac{-2}{(2x+5)^2}\\]",
      "<b>Square root</b> (lecture): \\(f(x)=\\sqrt x\\). Multiply top and bottom by the conjugate \\(\\sqrt{x+h}+\\sqrt x\\), because \\((a-b)(a+b)=a^2-b^2\\). \\[\\lim_{h\\to0}\\frac{\\sqrt{x+h}-\\sqrt x}{h}\\cdot\\frac{\\sqrt{x+h}+\\sqrt x}{\\sqrt{x+h}+\\sqrt x}\\] \\[=\\lim_{h\\to0}\\frac{x+h-x}{h(\\sqrt{x+h}+\\sqrt x)}\\] \\[=\\lim_{h\\to0}\\frac{1}{\\sqrt{x+h}+\\sqrt x}=\\frac{1}{2\\sqrt x}\\]",
      "<b>Book Exercise 5.1</b>: the derivative of \\(y=\\frac34x^3\\) at \\(x=2\\) by this method. \\(y(2)=6\\). \\[\\frac{\\frac34(2+h)^3-6}{h}=9+\\tfrac92h+\\tfrac34h^2\\] As \\(h\\to0\\) this approaches <b>9</b>. Check with the power rule: \\(\\frac94x^2=\\frac94\\cdot4=9\\).",
      "On pages 86 and 87 the book prints \"f(x) =\" in front of the expansions of \\(f(x+h)\\). Write \\(f(x+h)=\\) in your answer ‡."
     ],
     "fig": [
      "ca-definition"
     ],
     "figAt": {
      "ca-definition": 7
     },
     "figH": {
      "ca-definition": "The definition, line by line: three functions, three tricks"
     }
    },
    {
     "h": "Rules of differentiation: constant multiple and sum",
     "pts": [
      "<b>1. Constant-multiple rule</b>: \\[\\frac{d}{dx}[k\\cdot f(x)]=k\\cdot\\frac{d}{dx}[f(x)]\\] with k a constant. The constant waits outside.",
      "<b>2. Sum rule</b>: \\[\\frac{d}{dx}[f(x)+g(x)]=\\frac{d}{dx}[f(x)]+\\frac{d}{dx}[g(x)]\\] The book states it for \\(\\pm\\): differentiate term by term and keep the signs.",
      "<b>A constant alone gives 0, a constant multiplied stays</b>: \\(\\frac{d}{dx}(7)=0\\), but \\(\\frac{d}{dx}(7x)=7\\). From the book: \\(y=4x^2\\) gives \\(8x\\), and \\(g=6x^2+3x+5\\) gives \\(12x+3\\).",
      "<b>Method for any sum of powers</b>: (1) multiply out brackets or divide each term by the denominator, (2) write every term as \\(a\\,x^r\\), (3) apply the power rule to each term, (4) write the answer without negative powers if you like.",
      "<b>Section examples</b>: \\(y=3-2x+x^2\\) gives \\(y'=-2+2x\\). \\[y=\\frac{1}{x^2}+\\sqrt x+\\sqrt[3]{x^4}=x^{-2}+x^{1/2}+x^{4/3}\\] \\[y'=-2x^{-3}+\\tfrac12x^{-1/2}+\\tfrac43x^{1/3}\\] \\[=-\\frac{2}{x^3}+\\frac{1}{2\\sqrt x}+\\frac{4\\sqrt[3]{x}}{3}\\]",
      "<b>Divide first</b> (section): \\(y=\\frac{1-x^3}{x}\\). \\[y=\\frac1x-\\frac{x^3}{x}=x^{-1}-x^2\\] \\[y'=-x^{-2}-2x=-\\frac{1}{x^2}-2x\\] The same trick works with a root below: \\[\\frac{4x^2-x+5}{\\sqrt x}=4x^{3/2}-x^{1/2}+5x^{-1/2}\\] \\[y'=6\\sqrt x-\\frac{1}{2\\sqrt x}-\\frac{5}{2\\sqrt{x^3}}\\]",
      "<b>Book Examples 4.2</b>: \\(z=x^3-x^4\\) gives \\(3x^2-4x^3\\). \\(h=\\frac{7}{x^3}-5x+4x^3\\) gives \\(-\\frac{21}{x^4}-5+12x^2\\). \\(P=5Q^{1.2}-4Q+10\\) gives \\(6Q^{0.2}-4\\). \\(Y=k\\sqrt t\\) (k is a parameter) gives \\(\\frac{k}{2\\sqrt t}\\).",
      "<b>Multiply out first</b> (book): \\(F=(2x+1)(1-x^2)\\). \\[F=2x+1-2x^3-x^2\\] \\[F'=2-6x^2-2x\\] Do not differentiate each bracket and multiply: \\(2\\cdot(-2x)\\) is wrong.",
      "<b>Gradient at given points</b> (book Examples 4.3): \\(f=3x^2-6x+1\\) has \\(f'=6x-6\\), so \\(f'(0)=-6\\), \\(f'(1)=0\\), \\(f'(2)=6\\). For \\(g(y)=y-\\frac1y\\), \\(g'(y)=1+\\frac{1}{y^2}\\), so \\(g'(1)=2\\)."
     ]
    },
    {
     "h": "The general power rule",
     "pts": [
      "<b>3. General power rule</b>: \\[\\frac{d}{dx}[g(x)]^r=r\\,[g(x)]^{r-1}\\cdot\\frac{d}{dx}[g(x)]\\] The section writes it as \\((h(x))^n\\to n(h(x))^{n-1}\\cdot h'\\).",
      "<b>Method, three moves</b>: (1) bring the power down, (2) reduce the power by one and keep the inside unchanged, (3) multiply by the derivative of the inside. Do not forget move 3.",
      "<b>Whole power</b>: \\(y=(x^2+3)^5\\). \\[y'=5(x^2+3)^4\\cdot2x=10x(x^2+3)^4\\]",
      "<b>Square root shortcut</b>: \\[\\frac{d}{dx}\\sqrt{g(x)}=\\frac{g'(x)}{2\\sqrt{g(x)}}\\] Example: \\(y=\\sqrt{3x^2+4}\\) gives \\(y'=\\frac{6x}{2\\sqrt{3x^2+4}}=\\frac{3x}{\\sqrt{3x^2+4}}\\), and at \\(x=2\\): \\(\\frac{6}{\\sqrt{16}}=\\frac32\\).",
      "<b>Section 4</b>: \\(y=(2x-1)^4+\\sqrt{1-x}\\). \\[y'=4(2x-1)^3(2)+\\tfrac12(1-x)^{-1/2}(-1)\\] \\[=8(2x-1)^3-\\frac{1}{2\\sqrt{1-x}}\\]",
      "<b>Section 5, number over a bracket</b>: \\(y=\\frac{2}{3-x}=2(3-x)^{-1}\\). \\[y'=-2(3-x)^{-2}(-1)=\\frac{2}{(3-x)^2}\\]",
      "<b>Section 6, number over a root</b>: \\(y=\\frac{4}{\\sqrt{6+2x^3}}=4(6+2x^3)^{-1/2}\\). \\[y'=-\\tfrac12(4)(6+2x^3)^{-3/2}(6x^2)\\] \\[=\\frac{-12x^2}{(6+2x^3)^{3/2}}\\]",
      "<b>Lecture example</b>: \\(f(x)=\\frac{45}{1+x+\\sqrt x}=45(1+x+\\sqrt x)^{-1}\\). \\[f'=45(-1)(1+x+\\sqrt x)^{-2}\\cdot\\left(1+\\tfrac12x^{-1/2}\\right)\\] \\[f'(x)=\\frac{-45\\left(1+\\frac{0.5}{\\sqrt x}\\right)}{(1+x+\\sqrt x)^2}\\] The 45 waits outside (constant-multiple rule), and the inside is differentiated term by term (sum rule).",
      "<b>The variable is not always x</b> (lecture): \\(T=(1+2t)^2+t^3\\). \\[\\frac{dT}{dt}=2(1+2t)\\cdot2+3t^2\\] \\[=4(1+2t)+3t^2=4+8t+3t^2\\]"
     ],
     "fig": [
      "ca-power"
     ],
     "figAt": {
      "ca-power": 3
     },
     "figH": {
      "ca-power": "The general power rule in three moves"
     }
    },
    {
     "h": "Tangent and normal lines",
     "pts": [
      "<b>Equation of the tangent line</b> to the graph of \\(y=f(x)\\) at the point \\((a,f(a))\\): \\[y-f(a)=f'(a)(x-a)\\] It is the point-slope form with \\(m=f'(a)\\).",
      "<b>Method</b>: (1) \\(f(a)\\) from the function, (2) \\(f'(x)\\), (3) \\(f'(a)\\) is the slope, (4) put them in the equation and simplify.",
      "<b>Lecture example</b>: \\(y=x^2\\) at (−0.4, 0.16). The slope is \\(2x=2(-0.4)=-0.8\\). \\[y-0.16=-0.8(x-(-0.4))\\] \\[y=-0.8x-0.16\\]",
      "<b>Lecture example</b>: \\(f(x)=3x\\) at \\(x=4\\). \\(f'(x)=3\\) everywhere and \\(f(4)=12\\). \\[y-12=3(x-4)\\ \\Rightarrow\\ y=3x\\] The tangent line of a straight line is the line itself.",
      "<b>When only the values are given</b>: \\(f(2)=7\\) and \\(f'(2)=-3\\). \\[y-7=-3(x-2)\\ \\Rightarrow\\ y=-3x+13\\] \\(f(a)\\) is the y of the point, \\(f'(a)\\) is the slope. Do not swap them.",
      "<b>Normal line</b>: the line perpendicular to the tangent at the same point, so its slope is \\(-\\frac{1}{f'(a)}\\) (Slope Property 5; the section writes \"perpendicular (normal)\"). Example: \\(f=2x^2-3x\\) at \\(x=2\\): \\(f(2)=2\\), \\(f'(2)=4(2)-3=5\\). Tangent: \\(y=5x-8\\). Normal: \\[y-2=-\\tfrac15(x-2)\\ \\Rightarrow\\ y=-\\tfrac15x+\\tfrac{12}{5}\\]",
      "<b>Horizontal tangent</b> (lecture): find the points on \\(f(x)=\\frac{1}{x^3-12x+1}\\) where the tangent line is horizontal. \\[f'(x)=-(x^3-12x+1)^{-2}(3x^2-12)\\] \\[f'(x)=-\\frac{3x^2-12}{(x^3-12x+1)^2}=0\\] \\[3x^2-12=0\\ \\Rightarrow\\ x^2=4\\ \\Rightarrow\\ x=\\pm2\\] \\(f(2)=\\frac{1}{8-24+1}=-\\frac{1}{15}\\) and \\(f(-2)=\\frac{1}{-8+24+1}=\\frac{1}{17}\\). The points: \\((2,-\\frac{1}{15})\\) and \\((-2,\\frac{1}{17})\\).",
      "<b>Tangent parallel or perpendicular to a given line</b>: (1) find the slope of the line, (2) turn it over with a minus if the question says perpendicular, (3) solve \\(f'(x)=\\) that slope. Example: \\(f=x^3-6x^2+5x+4\\), tangent parallel to \\(5x-y=2\\). The line has slope 5. \\[3x^2-12x+5=5\\] \\[3x(x-4)=0\\ \\Rightarrow\\ x=0\\text{ or }x=4\\] The points are (0, 4) and (4, −8)."
     ],
     "fig": [
      "ca-tangent"
     ],
     "figAt": {
      "ca-tangent": 5
     },
     "figH": {
      "ca-tangent": "Tangent and normal at any point you choose"
     }
    },
    {
     "h": "The derivative as a rate of change",
     "pts": [
      "<b>\\(f'(a)\\) = rate of change of f(x) at x = a.</b> The slides also call it the <b>instantaneous rate of change</b>: the derivative \\(f'(a)\\) measures the rate of change of \\(f(x)\\) at \\(x=a\\).",
      "<b>Lecture example</b>: \\(f(x)=-\\frac6x\\). What is the rate of change when \\(x=1\\)? \\[f(x)=-6x^{-1},\\qquad f'(x)=\\frac{6}{x^2}\\] \\[f'(1)=\\frac{6}{1^2}=6\\] The rate of change is 6 units per unit change in x.",
      "<b>Lecture example, sales</b>: \\(S(x)\\) is the total sales for month x. (a) At the end of January sales reached $120,560 and were rising at $1500 per month: \\(S(1)=120{,}560\\) and \\(S'(1)=1500\\).",
      "(b) At the end of March sales dropped to $80,000 and were falling by about $200 a day (1 month = 30 days): \\(S(3)=80{,}000\\) and \\[S'(3)=30\\times(-200)=-6000\\] Falling means a negative derivative, and the units must be per month.",
      "The slide says S is measured in <b>thousands</b> of dollars but writes the answers in dollars. In thousands they would be \\(S(1)=120.56\\), \\(S'(1)=1.5\\), \\(S(3)=80\\), \\(S'(3)=-6\\) ‡. The idea of the answer is the same."
     ]
    },
    {
     "h": "Second and higher derivatives",
     "pts": [
      "The derivative of \\(f'(x)\\) is called the <b>second derivative</b>, written \\(f''(x)\\). The derivative of \\(f''(x)\\) is the <b>third derivative</b>, \\(f'''(x)\\). From order 4 the number goes in brackets: \\(f^{(4)}(x)\\).",
      "<b>Lecture example</b>: \\(f(P)=(3P+1)^5\\). \\[f'(P)=5(3P+1)^4\\cdot3=15(3P+1)^4\\] \\[f''(P)=15\\cdot4(3P+1)^3\\cdot3=180(3P+1)^3\\] Multiply by the inside derivative 3 <b>each</b> time.",
      "<b>Second derivative at a point</b> (lecture): \\(\\frac{d^2}{dx^2}(3x^4+4x^2)\\) at \\(x=2\\). \\[\\frac{dy}{dx}=12x^3+8x\\] \\[\\frac{d^2y}{dx^2}=36x^2+8\\] \\[36(2)^2+8=144+8=152\\]",
      "<b>Book</b>: \\(f=ax^2+bx+c\\) gives \\(f'=2ax+b\\) and \\(f''=2a\\). For \\(y=\\frac{5}{x^2}=5x^{-2}\\): \\[\\frac{dy}{dx}=-10x^{-3}=-\\frac{10}{x^3}\\] \\[\\frac{d^2y}{dx^2}=30x^{-4}=\\frac{30}{x^4}\\] (The book prints it as \\(5x^2\\) and drops the fraction bars; its answers belong to \\(\\frac{5}{x^2}\\) ‡.)",
      "<b>Sheet 1, find the first, second and third derivative.</b> a) \\(y=1-2x\\): \\(y'=-2\\), \\(y''=0\\), \\(y'''=0\\). k) \\(y=(1+x)^6\\): \\[y'=6(1+x)^5\\] \\[y''=30(1+x)^4\\] \\[y'''=120(1+x)^3\\]",
      "<b>Sheet 1</b>, b) \\(y=\\sin x\\): \\(y'=\\cos x\\), \\(y''=-\\sin x\\), \\(y'''=-\\cos x\\). j) \\(y=\\ln(1+2x)\\): \\[y'=\\frac{2}{1+2x}=2(1+2x)^{-1}\\] \\[y''=-\\frac{4}{(1+2x)^2}\\] \\[y'''=\\frac{16}{(1+2x)^3}\\] The first step of these two uses rules of Lectures 4 (sin) and 6 (ln); after it, j) is only the general power rule."
     ],
     "table": [
      [
       "Order",
       "Prime notation",
       "Leibniz notation"
      ],
      [
       "1",
       "\\(y'=f'(x)\\)",
       "\\(\\frac{df}{dx}\\)"
      ],
      [
       "2",
       "\\(y''=f''(x)\\)",
       "\\(\\frac{d^2f}{dx^2}\\)"
      ],
      [
       "3",
       "\\(y'''=f'''(x)\\)",
       "\\(\\frac{d^3f}{dx^3}\\)"
      ],
      [
       "4",
       "\\(y^{(4)}=f^{(4)}(x)\\)",
       "\\(\\frac{d^4f}{dx^4}\\)"
      ],
      [
       "5",
       "\\(y^{(5)}=f^{(5)}(x)\\)",
       "\\(\\frac{d^5f}{dx^5}\\)"
      ]
     ]
    },
    {
     "h": "Position, velocity and acceleration",
     "pts": [
      "If \\(s(t)\\) denotes the <b>position</b> function of an object moving in a straight line, then the <b>velocity</b> at time t is \\[v(t)=s'(t)\\] and the <b>acceleration</b> is \\[a(t)=v'(t)=s''(t)\\]",
      "<b>Which function do I use?</b> \"Initial\" means \\(t=0\\). \"Hits the ground\" means \\(s=0\\). \"Stops\" or \"at rest\" means \\(v=0\\). \"How far before it stops\": solve \\(v=0\\) for t, then put that t in s.",
      "<b>Toy rocket</b> (lecture): height \\(s(t)=160t-16t^2\\) feet after t seconds. (a) Initial velocity: \\[v(t)=160-32t,\\qquad v(0)=160\\text{ ft/s}\\] (b) Velocity after 2 seconds: \\[v(2)=160-64=96\\text{ ft/s}\\]",
      "(c) Acceleration when \\(t=3\\): \\[a(t)=v'(t)=-32\\text{ ft/s}^2\\] It is constant, so it is −32 ft/s² at \\(t=3\\) and at any other time.",
      "(d) When does it hit the ground? \\[0=160t-16t^2\\] \\[0=16t(10-t)\\ \\Rightarrow\\ t=0\\text{ or }t=10\\] \\(t=0\\) is the start of the flight, so it hits the ground after <b>10 seconds</b>.",
      "(e) Velocity as it smashes into the ground: \\[v(10)=160-320=-160\\text{ ft/s}\\] The minus sign means it is traveling 160 ft/s in the <b>downward</b> direction.",
      "<b>Stopping example</b>: a car moves \\(s=3t-\\frac14t^2\\) meters after braking. \\[v=3-\\tfrac12t=0\\ \\Rightarrow\\ t=6\\text{ s}\\] \\[s(6)=18-9=9\\text{ m}\\] It travels 9 m before it stops."
     ],
     "fig": [
      "ca-rocket"
     ],
     "figAt": {
      "ca-rocket": 5
     },
     "figH": {
      "ca-rocket": "Fly the lecture's toy rocket"
     }
    },
    {
     "h": "Sheet 1 solved: use the basic derivative formulas and rules",
     "pts": [
      "<b>a)</b> \\(y=x^2+2x+1\\): \\(y'=2x+2\\). <b>b)</b> \\(y=4x^3-3x^2+2x-1\\): \\(y'=12x^2-6x+2\\).",
      "<b>c)</b> \\(y=\\frac14x^4+\\frac13x^3+\\frac12x^2\\): \\(y'=x^3+x^2+x\\). Each power cancels its fraction.",
      "<b>d)</b> \\(y=-\\frac{5x^8}{9}-\\frac{8x^7}{13}-\\frac{9x^6}{16}\\): \\[y'=-\\tfrac{40}{9}x^7-\\tfrac{56}{13}x^6-\\tfrac{27}{8}x^5\\] (the last one is \\(\\frac{54}{16}=\\frac{27}{8}\\)).",
      "<b>e)</b> \\(y=(3x-5)^3\\): \\(y'=3(3x-5)^2\\cdot3=9(3x-5)^2\\).",
      "<b>f)</b> \\(y=(\\sqrt x-1)^2-(x^2+1)^4\\): \\[y'=2(\\sqrt x-1)\\cdot\\frac{1}{2\\sqrt x}-4(x^2+1)^3\\cdot2x\\] \\[=1-\\frac{1}{\\sqrt x}-8x(x^2+1)^3\\]",
      "<b>g)</b> \\(y=x^{11}-x^9+x^7-x^5\\): \\[y'=11x^{10}-9x^8+7x^6-5x^4\\] <b>h)</b> \\(y=x^{-5}+x^{-7}+x^{-9}-11\\): \\[y'=-5x^{-6}-7x^{-8}-9x^{-10}\\] With a negative power, subtracting 1 makes it more negative: \\(-5-1=-6\\).",
      "<b>j)</b> \\(y=x+\\sqrt x+\\sqrt[3]x+\\sqrt[5]x=x+x^{1/2}+x^{1/3}+x^{1/5}\\): \\[y'=1+\\tfrac12x^{-1/2}+\\tfrac13x^{-2/3}+\\tfrac15x^{-4/5}\\] \\[=1+\\frac{1}{2\\sqrt x}+\\frac{1}{3\\sqrt[3]{x^2}}+\\frac{1}{5\\sqrt[5]{x^4}}\\]",
      "<b>k)</b> \\(y=\\sqrt[3]{x^8}-\\sqrt[4]{x^7}+\\sqrt[5]{x^6}=x^{8/3}-x^{7/4}+x^{6/5}\\): \\[y'=\\tfrac83x^{5/3}-\\tfrac74x^{3/4}+\\tfrac65x^{1/5}\\]",
      "<b>l)</b> \\(y=\\frac{1}{\\sqrt[3]{2x^4}}-\\frac{1}{\\sqrt[4]{2x^3}}\\). The number 2 is under the root too: \\[y=\\frac{1}{\\sqrt[3]2}x^{-4/3}-\\frac{1}{\\sqrt[4]2}x^{-3/4}\\] \\[y'=-\\frac{4}{3\\sqrt[3]2}x^{-7/3}+\\frac{3}{4\\sqrt[4]2}x^{-7/4}\\]",
      "<b>m)</b> \\(y=\\frac{\\sqrt[5]{4x}}{5}+\\sqrt[4]{\\frac{1}{x^3}}\\): \\[y=\\frac{\\sqrt[5]4}{5}x^{1/5}+x^{-3/4}\\] \\[y'=\\frac{\\sqrt[5]4}{25}x^{-4/5}-\\tfrac34x^{-7/4}\\]",
      "<b>n)</b> \\(y=\\sqrt{x^5}-\\sqrt[4]{x^9}=x^{5/2}-x^{9/4}\\): \\[y'=\\tfrac52x^{3/2}-\\tfrac94x^{5/4}\\]",
      "<b>o)</b> \\(y=\\sqrt{x\\sqrt x}+\\sqrt[3]{x^2\\sqrt{x^3}}\\). Work from the <b>inside out</b>: \\(x\\cdot x^{1/2}=x^{3/2}\\), its root is \\(x^{3/4}\\); \\(x^2\\cdot x^{3/2}=x^{7/2}\\), its cube root is \\(x^{7/6}\\). \\[y=x^{3/4}+x^{7/6}\\] \\[y'=\\tfrac34x^{-1/4}+\\tfrac76x^{1/6}\\]",
      "<b>p)</b> \\(y=\\sqrt{x^3\\sqrt{x^5\\sqrt{x^7}}}\\). Inside: \\(x^5\\cdot x^{7/2}=x^{17/2}\\); root \\(x^{17/4}\\); times \\(x^3\\) is \\(x^{29/4}\\); root \\(x^{29/8}\\). \\[y=x^{29/8},\\qquad y'=\\tfrac{29}{8}x^{21/8}\\]",
      "<b>q)</b> \\(y=\\frac{5x^{-3}\\cdot\\sqrt{x^4}\\cdot\\sqrt[3]{x^5}}{8x^9\\cdot\\sqrt[5]{x^{-8}}\\cdot\\sqrt[7]{x^{11}}\\cdot\\sqrt[9]x}\\) for \\(x>0\\). Top power: \\(-3+2+\\frac53=\\frac23\\). Bottom power: \\(9-\\frac85+\\frac{11}7+\\frac19=\\frac{2861}{315}\\). \\[y=\\tfrac58x^{\\frac23-\\frac{2861}{315}}=\\tfrac58x^{-\\frac{2651}{315}}\\] \\[y'=-\\tfrac{2651}{504}\\,x^{-\\frac{2966}{315}}\\] The numbers are ugly, but the method is only: add powers above, add powers below, subtract, then the power rule.",
      "The sheet has no letter i), and its last part (product and quotient rules: \\(x\\ln x\\), \\(x^5e^x\\), \\(\\frac{1+x}{1-x}\\) and the others) belongs to Lecture 4."
     ],
     "fig": [
      "ca-roots"
     ],
     "figAt": {
      "ca-roots": 12
     },
     "figH": {
      "ca-roots": "A root inside a root: work from the inside out"
     }
    }
   ],
   "cards": [
    [
     "Slope-intercept equation of a nonvertical line",
     "\\(y=mx+b\\): m is the slope and the point (0, b) is the y-intercept."
    ],
    [
     "Slope from two points",
     "\\(m=\\frac{y_2-y_1}{x_2-x_1}\\): change in y over change in x. If \\(x_1=x_2\\) the line is vertical and the slope is undefined."
    ],
    [
     "Slope Property 1",
     "Start at a point on a line of slope m and move one unit to the right: you must move m units in the y-direction to return to the line."
    ],
    [
     "Point-slope form",
     "\\(y-y_1=m(x-x_1)\\): the equation of the line with slope m through \\((x_1,y_1)\\)."
    ],
    [
     "Parallel lines",
     "They have the same slope: \\(m_1=m_2\\). Distinct lines of the same slope are parallel."
    ],
    [
     "Perpendicular lines",
     "The product of their slopes is −1: \\(m_1m_2=-1\\), so \\(m_2=-\\frac{1}{m_1}\\)."
    ],
    [
     "Slope of \\(Ay+Bx+C=0\\)",
     "\\(m=-\\frac BA\\), where A is with y and B is with x. Safest: solve for y first."
    ],
    [
     "Horizontal line and vertical line: the slopes",
     "Horizontal: slope 0. Vertical: slope undefined."
    ],
    [
     "Slope of a curve at a point P",
     "The slope of the tangent line to the curve at P. It measures the rate of change of the curve as it passes through P."
    ],
    [
     "Definition of the derivative",
     "\\(f'(x)=\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}\\), provided the limit exists."
    ],
    [
     "The three steps of the difference quotient",
     "1. Calculate \\(\\frac{f(x+h)-f(x)}{h}\\) for \\(h\\ne0\\). 2. Let h approach zero. 3. The quantity approaches \\(f'(x)\\)."
    ],
    [
     "Power Rule",
     "If \\(f(x)=x^r\\), then \\(f'(x)=r\\,x^{r-1}\\), for any number r."
    ],
    [
     "Derivative of a constant; derivative of mx + b",
     "\\(\\frac{d}{dx}(b)=0\\) and \\(\\frac{d}{dx}(mx+b)=m\\)."
    ],
    [
     "Derivatives of \\(\\sqrt x\\) and \\(\\frac1x\\)",
     "\\(\\frac{1}{2\\sqrt x}\\) and \\(-\\frac{1}{x^2}\\)."
    ],
    [
     "Constant-multiple rule and sum rule",
     "\\(\\frac{d}{dx}[k f(x)]=k f'(x)\\) and \\(\\frac{d}{dx}[f(x)+g(x)]=f'(x)+g'(x)\\)."
    ],
    [
     "General power rule",
     "\\(\\frac{d}{dx}[g(x)]^r=r[g(x)]^{r-1}\\cdot g'(x)\\)."
    ],
    [
     "Derivative of \\(\\sqrt{g(x)}\\)",
     "\\(\\frac{g'(x)}{2\\sqrt{g(x)}}\\)"
    ],
    [
     "Equation of the tangent line at x = a",
     "\\(y-f(a)=f'(a)(x-a)\\)"
    ],
    [
     "Slope of the normal line at x = a",
     "\\(-\\frac{1}{f'(a)}\\): it is perpendicular to the tangent line."
    ],
    [
     "When is the tangent line horizontal?",
     "When \\(f'(x)=0\\). Solve it for x, then put x in \\(f(x)\\) to get the points."
    ],
    [
     "Velocity and acceleration from the position s(t)",
     "\\(v(t)=s'(t)\\) and \\(a(t)=v'(t)=s''(t)\\)."
    ],
    [
     "Second derivative: the two notations",
     "\\(y''=f''(x)\\) and \\(\\frac{d^2y}{dx^2}\\): the derivative of the first derivative."
    ]
   ],
   "qa": [
    [
     "Find the derivative of \\(y=(\\sqrt x-1)^2-(x^2+1)^4\\).",
     "Use the general power rule on each bracket. First bracket: \\(2(\\sqrt x-1)\\cdot\\frac{1}{2\\sqrt x}=\\frac{\\sqrt x-1}{\\sqrt x}=1-\\frac{1}{\\sqrt x}\\). Second bracket: \\(4(x^2+1)^3\\cdot2x=8x(x^2+1)^3\\). So \\[y'=1-\\frac{1}{\\sqrt x}-8x(x^2+1)^3\\]",
     "Sheet 1"
    ],
    [
     "Find the derivative of \\(y=\\sqrt{x^3\\sqrt{x^5\\sqrt{x^7}}}\\).",
     "Turn it into one power, from the inside out. \\(\\sqrt{x^7}=x^{7/2}\\). Then \\(x^5\\cdot x^{7/2}=x^{17/2}\\) and its root is \\(x^{17/4}\\). Then \\(x^3\\cdot x^{17/4}=x^{29/4}\\) and its root is \\(x^{29/8}\\). Now the power rule: \\[y'=\\frac{29}{8}x^{21/8}\\]",
     "Sheet 1"
    ],
    [
     "Find the first, the second and the third derivative of \\(y=(1+x)^6\\).",
     "The inside derivative is 1, so only the power changes. \\[y'=6(1+x)^5\\] \\[y''=6\\cdot5(1+x)^4=30(1+x)^4\\] \\[y'''=30\\cdot4(1+x)^3=120(1+x)^3\\]",
     "Sheet 1"
    ],
    [
     "Use the definition of the derivative to compute the derivative of \\(f(x)=\\sqrt x\\).",
     "Write the limit and multiply by the conjugate. \\[f'(x)=\\lim_{h\\to0}\\frac{\\sqrt{x+h}-\\sqrt x}{h}\\cdot\\frac{\\sqrt{x+h}+\\sqrt x}{\\sqrt{x+h}+\\sqrt x}\\] \\[=\\lim_{h\\to0}\\frac{(x+h)-x}{h(\\sqrt{x+h}+\\sqrt x)}\\] \\[=\\lim_{h\\to0}\\frac{1}{\\sqrt{x+h}+\\sqrt x}=\\frac{1}{2\\sqrt x}\\]",
     "Lecture example"
    ],
    [
     "Apply the three-step method to compute the derivative of \\(f(x)=-x^2+2\\).",
     "Step 1, the difference quotient: \\[\\frac{-(x+h)^2+2-(-x^2+2)}{h}=\\frac{-2xh-h^2}{h}\\] \\[=\\frac{h(-2x-h)}{h}=-2x-h\\] Step 2: as h approaches zero, \\(-2x-h\\) approaches \\(-2x\\). Step 3: the difference quotient approaches the derivative, so \\(f'(x)=-2x\\).",
     "Lecture example"
    ],
    [
     "Find the points on the graph of \\(f(x)=\\frac{1}{x^3-12x+1}\\) at which the tangent line is horizontal.",
     "A horizontal tangent has slope 0, so solve \\(f'(x)=0\\). Write \\(f(x)=(x^3-12x+1)^{-1}\\). \\[f'(x)=-\\frac{3x^2-12}{(x^3-12x+1)^2}\\] The fraction is 0 when \\(3x^2-12=0\\), so \\(x^2=4\\) and \\(x=\\pm2\\). Then \\(f(2)=-\\frac{1}{15}\\) and \\(f(-2)=\\frac{1}{17}\\). The points are \\((2,-\\frac{1}{15})\\) and \\((-2,\\frac{1}{17})\\).",
     "Lecture example"
    ],
    [
     "A toy rocket fired straight up has height \\(s(t)=160t-16t^2\\) feet after t seconds. Find its initial velocity, its velocity after 2 seconds, its acceleration when t = 3, the time it hits the ground, and its velocity just as it hits the ground.",
     "\\(v(t)=s'(t)=160-32t\\) and \\(a(t)=v'(t)=-32\\). (a) \\(v(0)=160\\) ft/s. (b) \\(v(2)=160-64=96\\) ft/s. (c) \\(a(3)=-32\\) ft/s², because the acceleration is constant. (d) \\(s(t)=0\\) gives \\(16t(10-t)=0\\), so \\(t=0\\) (the start) or \\(t=10\\): it hits the ground after 10 seconds. (e) \\(v(10)=160-320=-160\\) ft/s, that is 160 ft/s downward.",
     "Lecture example"
    ],
    [
     "Find an equation of the line that passes through the point (2, 0) and is perpendicular to the line \\(y=2x\\).",
     "The slope of the given line is 2. For perpendicular lines the product of the slopes is −1: \\(2m=-1\\), so \\(m=-0.5\\). Point-slope form: \\(y-0=-0.5(x-2)\\), so \\(y=-0.5x+1\\). Check: at \\(x=2\\), \\(y=-1+1=0\\).",
     "Lecture example"
    ],
    [
     "Using the formula to find derivatives: (1) \\(y=x^4\\), gradient at x = −2. (2) \\(y=x^{3/2}\\), gradient at x = 16. (3) \\(y=x^7\\), \\(\\frac{dy}{dx}\\) at x = 1. (4) \\(z=t^2\\) at t = 3. (5) \\(Q=P^{1.7}\\). (6) \\(u=y^{5/6}\\), gradient at y = 1. (7) \\(y=\\frac{1}{x^3}\\), gradient at x = 2. (8) \\(Q=\\frac1P\\): what happens to the derivative as P → 0 and as P → ∞?",
     "(1) \\(4x^3\\), so \\(4(-8)=-32\\). (2) \\(\\frac32x^{1/2}\\), so \\(\\frac32\\cdot4=6\\). (3) \\(7x^6\\), so 7. (4) \\(2t\\), so 6. (5) \\(1.7P^{0.7}\\). (6) \\(\\frac56y^{-1/6}\\), so \\(\\frac56\\). (7) \\(-3x^{-4}=-\\frac{3}{x^4}\\), so \\(-\\frac{3}{16}\\). (8) \\(\\frac{dQ}{dP}=-\\frac{1}{P^2}\\): (a) as \\(P\\to0\\) it goes to \\(-\\infty\\); (b) as \\(P\\to\\infty\\) it goes to 0.",
     "Book, Examples 2.4"
    ],
    [
     "Differentiating more complicated functions: (1) \\(f=8x^2-7\\): f'(x), f'(2), f'(0). (2) \\(u=10y^4-y^2\\) and \\(v=7y+5-6y^2\\). (3) \\(Q=\\frac{20}{P}-\\frac{10}{P^2}\\). (4) \\(h=z^3(z+4)\\) at z = 2. (5) \\(y=t-8t^{3/2}\\). (6) \\(g=3x^2+2-8x^{-1/4}\\) at x = 1. (7) \\(y=12x^4+7x^3-4x^2-2x+8\\). (8) \\(F=(Y-1)^2+2Y(1+Y)\\), F'(1).",
     "(1) \\(16x\\); 32; 0. (2) \\(u'=40y^3-2y\\) and \\(v'=7-12y\\). (3) \\(Q'=-\\frac{20}{P^2}+\\frac{20}{P^3}\\). (4) \\(h=z^4+4z^3\\), \\(h'=4z^3+12z^2\\), so \\(32+48=80\\). (5) \\(1-12t^{1/2}\\). (6) \\(6x+2x^{-5/4}\\), so \\(6+2=8\\). (7) \\(48x^3+21x^2-8x-2\\). (8) \\(F=Y^2-2Y+1+2Y+2Y^2=3Y^2+1\\), \\(F'=6Y\\), so \\(F'(1)=6\\).",
     "Book, Exercises 5.4"
    ]
   ],
   "quiz": [
    {
     "q": "Find the derivative of \\(y=-\\frac{5x^8}{9}-\\frac{8x^7}{13}-\\frac{9x^6}{16}\\).",
     "o": [
      [
       "\\(-\\frac{5}{9}x^7-\\frac{8}{13}x^6-\\frac{9}{16}x^5\\)",
       "The powers were reduced but never brought down: 8, 7 and 6 must multiply the coefficients."
      ],
      [
       "\\(-\\frac{40}{9}x^8-\\frac{56}{13}x^7-\\frac{54}{16}x^6\\)",
       "The powers were brought down, but they were not reduced by 1 afterwards."
      ],
      [
       "\\(-\\frac{40}{9}x^7-\\frac{56}{13}x^6-\\frac{27}{8}x^5\\)",
       "Correct. Each power comes down and drops by 1; \\(\\frac{6\\cdot9}{16}=\\frac{54}{16}=\\frac{27}{8}\\)."
      ],
      [
       "\\(\\frac{40}{9}x^7+\\frac{56}{13}x^6+\\frac{27}{8}x^5\\)",
       "The minus signs were lost: a negative coefficient stays negative when the power is a positive number."
      ]
     ],
     "a": 2,
     "src": "Sheet 1"
    },
    {
     "q": "Find the derivative of \\(y=(3x-5)^3\\).",
     "o": [
      [
       "\\(9(3x-5)^2\\)",
       "Correct. General power rule: \\(3(3x-5)^2\\) times the inside derivative 3."
      ],
      [
       "\\(3(3x-5)^2\\)",
       "The last move is missing: multiply by 3, the derivative of the inside 3x − 5."
      ],
      [
       "\\(9(3x-5)^3\\)",
       "The multipliers are right but the power of the bracket was not reduced from 3 to 2."
      ],
      [
       "\\(27(3x-5)^2\\)",
       "One 3 too many: the bracket gives \\(3\\cdot3=9\\), not \\(3\\cdot3\\cdot3=27\\)."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "Find the derivative of \\(y=x^{-5}+x^{-7}+x^{-9}-11\\).",
     "o": [
      [
       "\\(-5x^{-4}-7x^{-6}-9x^{-8}\\)",
       "The power went up by 1 instead of down: −5 − 1 is −6, not −4."
      ],
      [
       "\\(-5x^{-6}-7x^{-8}-9x^{-10}-11\\)",
       "The constant −11 was kept, but the derivative of a constant is 0."
      ],
      [
       "\\(5x^{-6}+7x^{-8}+9x^{-10}\\)",
       "The powers −5, −7 and −9 come down with their minus signs, so every term is negative."
      ],
      [
       "\\(-5x^{-6}-7x^{-8}-9x^{-10}\\)",
       "Correct. Bring each negative power down, subtract 1 from it, and the constant disappears."
      ]
     ],
     "a": 3,
     "src": "Sheet 1"
    },
    {
     "q": "Find the derivative of \\(y=\\sqrt{x\\sqrt x}+\\sqrt[3]{x^2\\sqrt{x^3}}\\).",
     "o": [
      [
       "\\(\\frac32x^{1/2}+\\frac72x^{5/2}\\)",
       "The outer roots were ignored: this differentiates \\(x^{3/2}+x^{7/2}\\), the expressions under them."
      ],
      [
       "\\(\\frac34x^{-1/4}+\\frac76x^{1/6}\\)",
       "Correct. The function is \\(x^{3/4}+x^{7/6}\\); then use the power rule on each term."
      ],
      [
       "\\(\\frac34x^{1/4}+\\frac76x^{1/6}\\)",
       "The first power is wrong: \\(\\frac34-1=-\\frac14\\), so it must be \\(x^{-1/4}\\)."
      ],
      [
       "\\(\\frac34x^{-1/4}+\\frac73x^{4/3}\\)",
       "The second root was read as \\(x^{7/3}\\): \\(x^2\\cdot x^{3/2}=x^{7/2}\\) and its cube root is \\(x^{7/6}\\)."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "Find the derivative of \\(y=\\frac{\\sqrt[5]{4x}}{5}+\\sqrt[4]{\\frac{1}{x^3}}\\).",
     "o": [
      [
       "\\(\\frac{4}{25}x^{-4/5}-\\frac34x^{-7/4}\\)",
       "The 4 is under the fifth root too, so its factor is \\(\\sqrt[5]4\\), not 4."
      ],
      [
       "\\(\\frac{\\sqrt[5]4}{25}x^{-4/5}-\\frac34x^{1/4}\\)",
       "The power \\(-\\frac34\\) must drop by 1 to \\(-\\frac74\\); here 1 was added instead."
      ],
      [
       "\\(\\frac{\\sqrt[5]4}{25}x^{-4/5}-\\frac34x^{-7/4}\\)",
       "Correct. Write \\(y=\\frac{\\sqrt[5]4}{5}x^{1/5}+x^{-3/4}\\) and use the power rule on each term."
      ],
      [
       "\\(\\frac{\\sqrt[5]4}{5}x^{-4/5}-\\frac34x^{-7/4}\\)",
       "The \\(\\frac15\\) that comes down was forgotten: \\(\\frac15\\cdot\\frac{\\sqrt[5]4}{5}=\\frac{\\sqrt[5]4}{25}\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 1"
    },
    {
     "q": "Find the third derivative of the function \\(y=(1+x)^6\\).",
     "o": [
      [
       "\\(30(1+x)^4\\)",
       "This is the second derivative; the question asks for one more differentiation."
      ],
      [
       "\\(120(1+x)^3\\)",
       "Correct. Differentiate three times: \\(6(1+x)^5\\), then \\(30(1+x)^4\\), then \\(120(1+x)^3\\)."
      ],
      [
       "\\(360(1+x)^2\\)",
       "This is the fourth derivative: \\(120\\cdot3=360\\) with power 2."
      ],
      [
       "\\(18(1+x)^3\\)",
       "6 was multiplied by 3 only; the powers that come down are \\(6\\cdot5\\cdot4=120\\)."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "Find the slope of the curve \\(y=x^5\\) at \\(x=-2\\).",
     "o": [
      [
       "−32",
       "This is the value of the function, \\((-2)^5\\), not the slope. Differentiate first."
      ],
      [
       "−80",
       "\\((-2)^4\\) is positive 16 because the power is even, so the slope is positive."
      ],
      [
       "−160",
       "This is \\(5(-2)^5\\): the power was not reduced to 4 before putting the number in."
      ],
      [
       "80",
       "Correct. Differentiate first, \\(f'(x)=5x^4\\), then put in −2: \\(5(-2)^4=5\\cdot16=80\\)."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "Find the equation of the tangent line to the graph of \\(y=x^2\\) at the point (−0.4, 0.16).",
     "o": [
      [
       "\\(y=-0.8x-0.16\\)",
       "Correct. The slope is \\(2(-0.4)=-0.8\\), then the point-slope form gives \\(y-0.16=-0.8(x+0.4)\\)."
      ],
      [
       "\\(y=-0.8x+0.48\\)",
       "The sign of the point was lost: \\(x-(-0.4)\\) is \\(x+0.4\\), not \\(x-0.4\\)."
      ],
      [
       "\\(y=-0.4x\\)",
       "The x-coordinate −0.4 was used as the slope. The slope is 2x, which is −0.8."
      ],
      [
       "\\(y=0.8x+0.48\\)",
       "The slope has the wrong sign: 2 times −0.4 is −0.8, the curve is falling there."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Find the derivative of \\(f(x)=\\frac{1}{\\sqrt[7]{x}}\\).",
     "o": [
      [
       "\\(-\\frac17x^{-6/7}\\)",
       "The subtraction in the power is wrong: \\(-\\frac17-1=-\\frac87\\), not \\(-\\frac67\\)."
      ],
      [
       "\\(-\\frac17x^{-8/7}\\)",
       "Correct. \\(f(x)=x^{-1/7}\\), then the power rule with \\(r=-\\frac17\\)."
      ],
      [
       "\\(\\frac17x^{-6/7}\\)",
       "This is the derivative of \\(\\sqrt[7]{x}\\); the root here is in the denominator."
      ],
      [
       "\\(-7x^{-8}\\)",
       "This is the derivative of \\(\\frac{1}{x^7}\\): the seventh root was read as a seventh power."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Compute \\(\\frac{d^2}{dx^2}(3x^4+4x^2)\\) at \\(x=2\\).",
     "o": [
      [
       "112",
       "This is the first derivative at 2: \\(12\\cdot8+8\\cdot2=112\\). One more differentiation is needed."
      ],
      [
       "144",
       "The derivative of \\(8x\\) was forgotten: it adds 8 to \\(36\\cdot4=144\\)."
      ],
      [
       "152",
       "Correct. The first derivative is \\(12x^3+8x\\), the second is \\(36x^2+8\\), and \\(36\\cdot4+8=152\\)."
      ],
      [
       "64",
       "This is the value of the function, \\(3\\cdot16+4\\cdot4=64\\), with no differentiation."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "A toy rocket fired straight up into the air has height \\(s(t)=160t-16t^2\\) feet after t seconds. At what velocity will the rocket be traveling just as it smashes into the ground?",
     "o": [
      [
       "−160 ft/s",
       "Correct. It lands when \\(s=0\\), at \\(t=10\\), and \\(v(10)=160-320=-160\\)."
      ],
      [
       "160 ft/s",
       "This is the initial velocity, upward. At the ground the rocket is falling, so v is negative."
      ],
      [
       "0 ft/s",
       "The velocity is 0 at the highest point, when \\(t=5\\), not at the ground."
      ],
      [
       "−32 ft/s",
       "This number is the acceleration (in ft/s²), which is constant during the flight."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Use the definition of the derivative on \\(f(x)=-x^2+2\\). After simplifying, the difference quotient \\(\\frac{f(x+h)-f(x)}{h}\\) equals",
     "o": [
      [
       "\\(-2x+h\\)",
       "Sign mistake: \\(-(x+h)^2=-x^2-2xh-h^2\\), so the last term is \\(-h\\) after dividing."
      ],
      [
       "\\(2x+h\\)",
       "This is the quotient of \\(x^2\\); the minus sign in front of \\(x^2\\) was dropped."
      ],
      [
       "\\(-2x-h+\\frac4h\\)",
       "The 2 must cancel: \\(+2-(+2)=0\\). Here the 2 of \\(f(x)\\) was added instead of subtracted."
      ],
      [
       "\\(-2x-h\\)",
       "Correct. \\(\\frac{-2xh-h^2}{h}=-2x-h\\), which approaches \\(-2x\\) as h goes to 0."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "Find an equation of the line perpendicular to \\(y=-2x+4\\) and intersecting the line at the point (1, 2).",
     "o": [
      [
       "\\(y=-2(x-1)+2\\)",
       "This line has slope −2, so it is the given line itself, not a perpendicular one."
      ],
      [
       "\\(y=\\frac12(x-1)+2\\)",
       "Correct. The perpendicular slope is \\(\\frac{-1}{-2}=\\frac12\\) and the line passes through (1, 2)."
      ],
      [
       "\\(y=-\\frac12(x-1)+2\\)",
       "The slope was turned over but its sign was not changed: \\(-2\\cdot(-\\frac12)=1\\), not −1."
      ],
      [
       "\\(y=\\frac12(x-2)+1\\)",
       "The coordinates were swapped: this line passes through (2, 1), not through (1, 2)."
      ]
     ],
     "a": 1,
     "src": "Book, Example 6"
    },
    {
     "q": "The points (1, 2), (3, 10) and (4, 14) are colinear.",
     "o": [
      [
       "True",
       "Correct. \\(\\frac{10-2}{3-1}=4\\) and \\(\\frac{14-10}{4-3}=4\\): equal slopes, so one line passes through all three."
      ],
      [
       "False",
       "They would fail only if the two slopes were different, but both slopes are equal to 4."
      ]
     ],
     "a": 0,
     "src": "Book, Example 2"
    },
    {
     "q": "What is the slope of the line \\(3x-4y+8=0\\)?",
     "o": [
      [
       "3",
       "This reads the number with x before y is alone. Divide everything by 4 first."
      ],
      [
       "\\(\\frac34\\)",
       "Correct. Leave y alone: \\(4y=3x+8\\), so \\(y=\\frac34x+2\\) and the slope is the number with x."
      ],
      [
       "\\(-\\frac34\\)",
       "Sign mistake: moving \\(-4y\\) to the other side gives \\(4y=3x+8\\), with a positive slope."
      ],
      [
       "\\(\\frac43\\)",
       "This is the fraction upside down: the number with y goes in the denominator."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the equation of the line through (−2, 5) and (1, −4)?",
     "o": [
      [
       "\\(y=3x+11\\)",
       "The slope has the wrong sign. It also misses (1, −4): at \\(x=1\\) it gives 14."
      ],
      [
       "\\(y=-3x+11\\)",
       "The slope is right but \\(x-(-2)\\) was taken as \\(x-2\\); at \\(x=-2\\) it gives 17, not 5."
      ],
      [
       "\\(y=-\\frac13x-\\frac{11}{3}\\)",
       "The slope was computed as change in x over change in y, which is upside down."
      ],
      [
       "\\(y=-3x-1\\)",
       "Correct. The slope is \\(m=\\frac{-4-5}{1-(-2)}=-3\\), then with the first point \\(y-5=-3(x+2)\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the derivative of \\(y=\\frac{4x^2-x+5}{\\sqrt x}\\)?",
     "o": [
      [
       "\\(\\frac{8x-1}{\\frac{1}{2\\sqrt x}}\\)",
       "Top and bottom were differentiated separately. The derivative of a quotient is not the quotient of the derivatives."
      ],
      [
       "\\(6\\sqrt x+\\frac{1}{2\\sqrt x}+\\frac{5}{2\\sqrt{x^3}}\\)",
       "Two signs are lost: the terms are \\(-x^{1/2}\\) and \\(5x^{-1/2}\\), and both derivatives are negative."
      ],
      [
       "\\(6\\sqrt x-\\frac{1}{2\\sqrt x}-\\frac{5}{2\\sqrt{x^3}}\\)",
       "Correct. Divide first: \\(4x^{3/2}-x^{1/2}+5x^{-1/2}\\), then use the power rule."
      ],
      [
       "\\(4\\sqrt x-\\frac{1}{\\sqrt x}+\\frac{5}{\\sqrt{x^3}}\\)",
       "The powers \\(\\frac32\\), \\(\\frac12\\) and \\(-\\frac12\\) were reduced but not brought down as factors."
      ]
     ],
     "a": 2
    },
    {
     "q": "The derivative of \\(f(x)=\\sqrt5\\) is \\(\\frac{1}{2\\sqrt5}\\).",
     "o": [
      [
       "True",
       "\\(\\frac{1}{2\\sqrt x}\\) is the derivative of \\(\\sqrt x\\) with a variable x. Here there is no x at all."
      ],
      [
       "False",
       "Correct. \\(\\sqrt5\\) is a constant number, so its derivative is 0."
      ]
     ],
     "a": 1
    },
    {
     "q": "At which point is the tangent line to \\(y=x^2-6x+1\\) parallel to the line \\(y=2x+5\\)?",
     "o": [
      [
       "(4, −7)",
       "Correct. Parallel means equal slopes: \\(2x-6=2\\) gives \\(x=4\\), and \\(y=16-24+1=-7\\)."
      ],
      [
       "(3, −8)",
       "At \\(x=3\\) the slope is 0, so the tangent there is horizontal, not parallel to the line."
      ],
      [
       "(4, 2)",
       "x = 4 is right, but 2 is the slope there. The y must come from the function."
      ],
      [
       "(2, −7)",
       "At \\(x=2\\) the slope is \\(4-6=-2\\), which is not the slope 2 of the line."
      ]
     ],
     "a": 0
    },
    {
     "q": "If \\(y=(x^2+3)^5\\), then \\(\\frac{dy}{dx}=\\)",
     "o": [
      [
       "\\(5(x^2+3)^4\\)",
       "The derivative of the inside, 2x, is missing. It must multiply the result."
      ],
      [
       "\\(5(2x)^4\\)",
       "The inside was replaced by its derivative. The inside stays as it is, and 2x multiplies from outside."
      ],
      [
       "\\(10x(x^2+3)^5\\)",
       "The power of the bracket was not reduced from 5 to 4."
      ],
      [
       "\\(10x(x^2+3)^4\\)",
       "Correct. Power down, reduce it, times the inside derivative: \\(5(x^2+3)^4\\cdot2x=10x(x^2+3)^4\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "If \\(y=(x^4-7x+1)^{30}\\), then \\(\\frac{dy}{dx}=\\)",
     "o": [
      [
       "\\(30(4x^3-7)(x^4-7x+1)^{30}\\)",
       "The power was not reduced: after bringing 30 down the bracket must have power 29, not 30."
      ],
      [
       "\\(210(4x^3-7)(x^4-7x+1)^{29}\\)",
       "The number in front is wrong: 210 is \\(30\\times 7\\), but the 7 is already inside the factor \\(4x^3-7\\)."
      ],
      [
       "\\(120(4x^3-7)(x^4-7x+1)^{29}\\)",
       "The number in front is wrong: 120 is \\(30\\times 4\\), but the 4 is already inside the factor \\(4x^3-7\\)."
      ],
      [
       "\\(30(4x^3-7)(x^4-7x+1)^{29}\\)",
       "Correct. General power rule: bring the power down, reduce it by one, then multiply by the derivative of the inside, \\(4x^3-7\\). (L3, Rules of Differentiation)"
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26, Exam 2021/22"
    },
    {
     "q": "The slope of the function \\(f(x)=5x+1\\) is",
     "o": [
      [
       "5",
       "Correct. In \\(y=mx+b\\) the slope is m, the number multiplied by x, so \\(m=5\\). The derivative gives the same: \\(f'(x)=5\\). (L3, Nonvertical Lines)"
      ],
      [
       "2",
       "A slope of 2 belongs to a line like \\(y=2x+1\\); here y rises 5 for each step of 1 in x."
      ],
      [
       "3",
       "From \\(x=0\\) to \\(x=1\\) the function goes from 1 to 6, a rise of 5, not 3."
      ],
      [
       "4",
       "4 comes from \\(5-1\\); the constant 1 is the y-intercept and never changes the slope."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The slope of the line passing through the point (0,4) and (4,20)?",
     "o": [
      [
       "4",
       "Correct. The slope is the change in y over the change in x: \\(m=\\frac{y_2-y_1}{x_2-x_1}=\\frac{20-4}{4-0}=\\frac{16}{4}=4\\). (L3, Slope Property 2)"
      ],
      [
       "3",
       "With slope 3, moving 4 steps from (0,4) reaches \\(y=16\\), not 20."
      ],
      [
       "5",
       "5 is \\(\\frac{20}{4}\\): the first y value was not subtracted from the second."
      ],
      [
       "1",
       "With slope 1, moving 4 steps from (0,4) reaches \\(y=8\\), not 20."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The derivative of \\(f(x)=4x^3\\) is",
     "o": [
      [
       "\\(12x^2\\)",
       "Correct. Power rule: \\(4\\cdot 3x^{3-1}=12x^2\\). (L3, Differentiation Examples)"
      ],
      [
       "\\(5x^2\\)",
       "The number in front must be the product 4 times 3. Test at \\(x=1\\): the true derivative is \\(12\\), but this option gives \\(5\\)."
      ],
      [
       "\\(10x\\)",
       "The power must fall from 3 to 2, not to 1. Test at \\(x=1\\): the true derivative is \\(12\\), but this option gives \\(10\\)."
      ],
      [
       "2",
       "A constant derivative belongs to a straight line only. Test at \\(x=1\\): the true derivative is \\(12\\), but this option gives \\(2\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The definition of the derivative for the function \\(f(x)\\) at \\(x=a\\) is",
     "o": [
      [
       "\\(f'(a)=\\frac{f(x)-f(a)}{a}\\)",
       "There is no limit, so this is not a derivative, and the denominator should be \\(x-a\\), not \\(a\\)."
      ],
      [
       "\\(f'(a)=\\lim_{x\\to a}\\frac{f(x)-f(a)}{a}\\)",
       "The denominator should be \\(x-a\\). With the constant \\(a\\) below, the limit is just 0 for a continuous function."
      ],
      [
       "\\(f'(a)=\\lim_{x\\to a}\\frac{f(x+h)-f(a)}{a}\\)",
       "It mixes the two forms: h appears but x goes to a, and the denominator is \\(a\\) instead of h."
      ],
      [
       "\\(f'(a)=\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}\\)",
       "Correct. The derivative is the limit of the difference quotient as h goes to 0, with h in the denominator. Strictly, at \\(x=a\\) it should be written \\(\\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}\\); this is the option that has the right form. (L3, Definition of the Derivative as Limit)"
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26, Exam 2021/22, Midterm 2018/19 Model B"
    },
    {
     "q": "The derivative of \\(f(x)=7\\) is",
     "o": [
      [
       "0",
       "Correct. A constant never changes, so its rate of change is zero: its graph is a horizontal line. (L3, Differentiation Examples)"
      ],
      [
       "1",
       "1 is the derivative of \\(x\\), not of a constant; the graph of \\(y=7\\) is flat."
      ],
      [
       "2",
       "2 is the derivative of \\(2x\\); the function 7 does not rise at all when x increases."
      ],
      [
       "4",
       "4 is the derivative of \\(4x\\); a horizontal line has slope 0, not 4."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The equation of the line through the points \\((3,1)\\) and \\((4,-1)\\) is",
     "o": [
      [
       "\\(y=-2(x-3)+1\\)",
       "Correct. \\(m=\\frac{-1-1}{4-3}=-2\\), then \\(y-1=-2(x-3)\\). (L3, Slope Properties 2 and 3; also solved in the First rev)"
      ],
      [
       "\\(y=2x\\)",
       "At \\(x=3\\) it gives \\(y=6\\), not 1, so the line does not pass through (3,1)."
      ],
      [
       "\\(y=4x+1\\)",
       "At \\(x=3\\) it gives \\(y=13\\), not 1, so the line does not pass through (3,1)."
      ],
      [
       "\\(y=5x\\)",
       "At \\(x=3\\) it gives \\(y=15\\), not 1, so the line does not pass through (3,1)."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The slope of the function \\(f(x)=10x+5\\) is",
     "o": [
      [
       "4",
       "When x goes from 0 to 1, f goes from 5 to 15: the rise is 10, not 4."
      ],
      [
       "5",
       "5 is the y-intercept (the value at \\(x=0\\)), not the slope."
      ],
      [
       "3",
       "A slope of 3 would give \\(f(1)=8\\), but \\(f(1)=15\\), so the rise per step is 10."
      ],
      [
       "10",
       "Correct. In \\(y=mx+b\\) the slope is the number multiplied by x, so \\(m=10\\). (L3, Nonvertical Lines)"
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "The derivative of \\(f(x)=3x^2+4\\) is",
     "o": [
      [
       "\\(4x\\)",
       "Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(4\\)."
      ],
      [
       "\\(6x\\)",
       "Correct. \\(3\\cdot 2x=6x\\), and the derivative of the constant 4 is 0. (L3, Rules of Differentiation)"
      ],
      [
       "5",
       "Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(5\\)."
      ],
      [
       "4",
       "The constant 4 disappears when we differentiate; it does not stay. Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(4\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The derivative of \\(f(x)=\\sqrt{x+2}\\) is",
     "o": [
      [
       "\\(2x\\)",
       "Test at \\(x=2\\): the true derivative is \\(0.25\\), but this option gives \\(4\\)."
      ],
      [
       "\\(\\frac{1}{2\\sqrt{x+2}}\\)",
       "Correct. Write it as \\((x+2)^{1/2}\\), then \\(\\frac12(x+2)^{-1/2}\\cdot 1\\). (L3, General power rule)"
      ],
      [
       "\\(4x\\)",
       "Test at \\(x=2\\): the true derivative is \\(0.25\\), but this option gives \\(8\\)."
      ],
      [
       "\\(7x\\)",
       "Test at \\(x=2\\): the true derivative is \\(0.25\\), but this option gives \\(14\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The derivative of \\(f(x)=x^2+2x\\) is",
     "o": [
      [
       "\\(2x\\)",
       "The derivative of the second term is missing. Test at \\(x=0\\): the true derivative is \\(2\\), but this option gives \\(0\\)."
      ],
      [
       "\\(2x+2\\)",
       "Correct. Differentiate term by term: \\(x^2\\to 2x\\) and \\(2x\\to 2\\). (L3, Sum rule)"
      ],
      [
       "\\(4x\\)",
       "Test at \\(x=0\\): the true derivative is \\(2\\), but this option gives \\(0\\)."
      ],
      [
       "\\(5x\\)",
       "Test at \\(x=0\\): the true derivative is \\(2\\), but this option gives \\(0\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The derivative of \\(f(x)=9x+1\\) is",
     "o": [
      [
       "5",
       "The line rises 9 for every step of 1 in x: \\(f(1)-f(0)=10-1=9\\), not 5."
      ],
      [
       "9",
       "Correct. The derivative of \\(9x\\) is 9 and the derivative of 1 is 0. (L3, Rules of Differentiation)"
      ],
      [
       "7",
       "The slope is the number multiplied by x, which is 9; 7 does not appear in this function."
      ],
      [
       "3",
       "3 is the square root of 9; no root is taken when we differentiate \\(9x\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "If \\(h(x)=\\sqrt{4x^2+5}\\), then \\(h'(1)=\\)",
     "o": [
      [
       "4",
       "4 is only the top \\(4x\\) at \\(x=1\\); it must still be divided by \\(\\sqrt9=3\\)."
      ],
      [
       "\\(\\frac34\\)",
       "\\(\\frac34\\) is the answer turned upside down: the root belongs in the denominator."
      ],
      [
       "\\(\\frac43\\)",
       "Correct. \\(h'(x)=\\frac{8x}{2\\sqrt{4x^2+5}}=\\frac{4x}{\\sqrt{4x^2+5}}\\), so \\(h'(1)=\\frac{4}{\\sqrt9}=\\frac43\\). (L3, General power rule)"
      ],
      [
       "2",
       "2 would need \\(\\sqrt{4x^2+5}=2\\) at \\(x=1\\), but the root there is \\(\\sqrt9=3\\), so we divide 4 by 3."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25, Exam 2022/23, Midterm 2018/19 Model B"
    },
    {
     "q": "The equation of the line through the point (3,1) and (4,-1) is",
     "o": [
      [
       "\\(y=-2(x-3)+1\\)",
       "Correct. \\(m=\\frac{-1-1}{4-3}=-2\\), then \\(y=-2(x-3)+1\\); at \\(x=4\\) it gives −1 as needed. (L3, Slope Properties 2 and 3; First rev)"
      ],
      [
       "\\(y=2x\\)",
       "At \\(x=3\\) it gives 6, not 1, so it misses the first point; its slope is also positive."
      ],
      [
       "\\(y=3x+1\\)",
       "At \\(x=3\\) it gives 10, not 1, so it does not pass through the first point."
      ],
      [
       "\\(y=x+1\\)",
       "At \\(x=3\\) it gives 4, not 1, so it does not pass through the first point."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "The derivative of function \\(f(x)=2x+1\\) is",
     "o": [
      [
       "3",
       "3 is \\(f(1)=2+1\\), the value of the function at 1, not its derivative."
      ],
      [
       "2",
       "Correct. The derivative of \\(2x\\) is 2 and the derivative of the constant 1 is 0. (L3, Rules of Differentiation)"
      ],
      [
       "-1",
       "A negative derivative means a falling line, but \\(2x+1\\) rises when x grows."
      ],
      [
       "0",
       "0 is the derivative of a constant only; here the term \\(2x\\) changes with x."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The slope of the function \\(f(x)=3x+1\\) is",
     "o": [
      [
       "1",
       "1 is the y-intercept, the value of the line at \\(x=0\\), not its slope."
      ],
      [
       "2",
       "2 is \\(3-1\\); the constant is never subtracted from the slope."
      ],
      [
       "3",
       "Correct. The slope is the number multiplied by x in \\(y=mx+b\\), so \\(m=3\\). (L3, Nonvertical Lines)"
      ],
      [
       "5",
       "From \\(x=0\\) to \\(x=1\\) the line goes from 1 to 4: a rise of 3, not 5."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "The slope of the function \\(f(x)=6x+3\\) is 6.",
     "o": [
      [
       "True",
       "Correct. True. In \\(y=mx+b\\) the number multiplied by x is the slope, so \\(m=6\\). (L3, Nonvertical Lines)"
      ],
      [
       "False",
       "From \\(x=0\\) to \\(x=1\\) the function goes from 3 to 9, a rise of exactly 6, so the statement holds."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "The derivative of function \\(\\sqrt x\\) is \\(\\frac{1}{2\\sqrt x}\\).",
     "o": [
      [
       "True",
       "Correct. True. \\(\\sqrt x=x^{1/2}\\), and the power rule gives \\(\\frac12x^{-1/2}=\\frac{1}{2\\sqrt x}\\). (L3, Differentiation Examples)"
      ],
      [
       "False",
       "Test at \\(x=4\\): the rule gives \\(\\frac14\\), and the slope between 4 and 4.01 is about 0.2498, which agrees."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "The equation of a line if the slope is m and if \\((x_1,y_1)\\) on the line is \\(y-y_1=m(x-x_1)\\).",
     "o": [
      [
       "True",
       "Correct. True. This is the point-slope form. (L3, Slope Property 3)"
      ],
      [
       "False",
       "It is exactly equation (3) of the lecture: put \\(x=x_1\\) and you get \\(y=y_1\\), and the slope is m."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "When two lines are perpendicular, the product of their slopes is 1.",
     "o": [
      [
       "True",
       "Example: slopes 2 and \\(-\\frac12\\) are perpendicular and \\(2\\cdot(-\\frac12)=-1\\); the minus sign is essential."
      ],
      [
       "False",
       "Correct. False. The product is \\(-1\\). (L3, Slope Property 5)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The slope of y and y-intercept of the line \\(y=\\frac{x+1}{3}\\) is 3.",
     "o": [
      [
       "True",
       "3 is the denominator, so x is divided by 3, not multiplied by it; the slope is \\(\\frac13\\)."
      ],
      [
       "False",
       "Correct. False. Write it as \\(y=\\frac13x+\\frac13\\): the slope is \\(\\frac13\\) and the y-intercept is \\(\\frac13\\). (L3, Finding Slope and y-intercept of a Line, the same example)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "When the two lines are perpendicular, the product of their slopes is",
     "o": [
      [
       "-2",
       "Slopes 2 and −1 multiply to −2, but those two lines do not meet at a right angle."
      ],
      [
       "-1",
       "Correct. For perpendicular lines \\(m_1m_2=-1\\). (L3, Slope Property 5)"
      ],
      [
       "-4",
       "Slopes 4 and −1 multiply to −4; the line perpendicular to slope 4 has slope \\(-\\frac14\\)."
      ],
      [
       "2",
       "A positive product means both lines rise or both fall, so they cannot be perpendicular."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "The slope of the line \\(y=\\frac{x+1}{4}\\) is",
     "o": [
      [
       "\\(\\frac13\\)",
       "\\(\\frac13\\) is the slope of \\(y=\\frac{x+1}{3}\\), the lecture example. Here the denominator is 4: from \\(x=0\\) to \\(x=4\\) y rises by 1, so the slope is \\(\\frac14\\)."
      ],
      [
       "\\(\\frac14\\)",
       "Correct. \\(y=\\frac14x+\\frac14\\), so the slope is \\(\\frac14\\). (L3, Finding Slope and y-intercept of a Line)"
      ],
      [
       "5",
       "5 is \\(1+4\\); the numbers of the fraction are divided, not added."
      ],
      [
       "1",
       "1 is the coefficient of x before dividing by 4; the 4 divides every term."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "The equation of a line if we know the slope and one point on the line is",
     "o": [
      [
       "\\((y-y_1)=m(x-x_1)\\)",
       "Correct. This is the point-slope form. (L3, Slope Property 3)"
      ],
      [
       "\\(y=1\\)",
       "It is one particular horizontal line (slope 0), not a formula for any slope and point."
      ],
      [
       "\\(y=x+1\\)",
       "It is one particular line with slope 1; it does not use the given m or the given point."
      ],
      [
       "\\(y=2x\\)",
       "It is one particular line with slope 2 through the origin, not a general formula."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "When two lines are parallel, they have",
     "o": [
      [
       "same slope",
       "Correct. Parallel lines have the same slope, and distinct lines with the same slope are parallel. (L3, Slope Property 4)"
      ],
      [
       "slope not same",
       "Lines with different slopes always meet at one point, so they are not parallel."
      ],
      [
       "slope is 0",
       "Slope 0 describes horizontal lines only; \\(y=2x\\) and \\(y=2x+1\\) are parallel with slope 2."
      ],
      [
       "slope is -1",
       "−1 is the <b>product</b> of the slopes of perpendicular lines, a different rule."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The equation of the line parallel to \\(y=3x-2\\) and through the point (-1,3) is",
     "o": [
      [
       "\\(y=3x+6\\)",
       "Correct. The slope is 3, so \\(y-3=3(x+1)\\), that is \\(y=3x+6\\). (L3, Slope Properties 3 and 4)"
      ],
      [
       "\\(y=2x\\)",
       "Its slope is 2, not 3, so it is not parallel to the given line."
      ],
      [
       "\\(y=3x+1\\)",
       "It is parallel, but at \\(x=-1\\) it gives −2, not 3, so it misses the point."
      ],
      [
       "\\(y=4x\\)",
       "Its slope is 4, not 3, so it is not parallel to the given line."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The slope of a line by knowing two points on the line, if \\((x_1,y_1)\\) and \\((x_2,y_2)\\) are on the line, then the slope of the line is",
     "o": [
      [
       "\\(m=\\frac{y_2-y_1}{x_2-x_1}\\)",
       "Correct. Slope is the change in y over the change in x. (L3, Slope Property 2)"
      ],
      [
       "\\(m=\\frac{y_2}{y_1}\\)",
       "It divides two heights and never uses x, so it cannot measure how steep the line is."
      ],
      [
       "\\(m=\\frac{x_2}{x_1}\\)",
       "It divides two x values and never uses y, so it cannot measure how steep the line is."
      ],
      [
       "\\(m=\\frac{x_1-x_2}{y_1-y_2}\\)",
       "It is upside down: change in x over change in y, which is \\(\\frac1m\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The derivative of function \\(f(x)=3(x^2+1)\\) is",
     "o": [
      [
       "\\(6x\\)",
       "Correct. The constant 3 stays and \\(x^2+1\\) gives \\(2x\\), so \\(3\\cdot 2x=6x\\). (L3, Constant-multiple rule)"
      ],
      [
       "\\(2x\\)",
       "The constant 3 in front was forgotten. Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(2\\)."
      ],
      [
       "\\(3x\\)",
       "The power 2 was not brought down. Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(3\\)."
      ],
      [
       "\\(2x+1\\)",
       "The constant 1 must disappear and the 3 must stay. Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(3\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "The \\(f(x)=3(x^2+1)\\) derivative of function is",
     "o": [
      [
       "\\(2x\\)",
       "The factor 3 was forgotten. Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(2\\)."
      ],
      [
       "\\(4x\\)",
       "Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(4\\)."
      ],
      [
       "\\(6x\\)",
       "Correct. \\(3\\cdot 2x=6x\\). (L3, Constant-multiple rule)"
      ],
      [
       "\\(2x+2\\)",
       "The constant 1 must vanish. Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(4\\)."
      ]
     ],
     "a": 2,
     "src": "Exam 2021/22"
    },
    {
     "q": "If we have \\(y=3x^3+5x+2\\) then \\(y'(x)=\\)",
     "o": [
      [
       "\\(3x\\)",
       "Test at \\(x=1\\): the true derivative is \\(14\\), but this option gives \\(3\\)."
      ],
      [
       "\\(9x^2+5\\)",
       "Correct. \\(3\\cdot 3x^2+5+0=9x^2+5\\). (L3, Rules of Differentiation)"
      ],
      [
       "\\(x+3\\)",
       "Test at \\(x=1\\): the true derivative is \\(14\\), but this option gives \\(4\\)."
      ],
      [
       "4",
       "Test at \\(x=1\\): the true derivative is \\(14\\), but this option gives \\(4\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "If \\(h(t)=32\\sqrt{t+4}\\), then \\(h'(0)=\\)",
     "o": [
      [
       "-4",
       "The function increases when t increases, so its derivative cannot be negative."
      ],
      [
       "-8",
       "The size is right but the sign is wrong: \\(\\sqrt{t+4}\\) is increasing, so the slope is +8."
      ],
      [
       "-1",
       "A square root function with a positive number in front rises everywhere, so −1 is impossible."
      ],
      [
       "8",
       "Correct. \\(h'(t)=\\frac{32}{2\\sqrt{t+4}}=\\frac{16}{\\sqrt{t+4}}\\), so \\(h'(0)=\\frac{16}{2}=8\\). (L3, General power rule)"
      ]
     ],
     "a": 3,
     "src": "Exam 2021/22"
    },
    {
     "q": "The slope of the tangent line to the graph of \\(g(x)=-\\frac{64}{\\sqrt{3x+7}}\\) at the point whose x-coordinate is 3 equals 4",
     "o": [
      [
       "True",
       "4 is \\(\\sqrt{3\\cdot 3+7}=\\sqrt{16}\\), the root in the denominator, not the slope, which is \\(\\frac32\\)."
      ],
      [
       "False",
       "Correct. False. \\(g(x)=-64(3x+7)^{-1/2}\\), so \\(g'(x)=\\frac{96}{(3x+7)^{3/2}}\\) and \\(g'(3)=\\frac{96}{16^{3/2}}=\\frac{96}{64}=\\frac32\\). (L3, General power rule)"
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "If \\(y=(3x-5)^{12}\\), then \\(\\frac{dy}{dx}=12(x+2)\\)",
     "o": [
      [
       "True",
       "At \\(x=2\\) the true derivative is \\(36(1)^{11}=36\\), but the statement gives \\(12(2+2)=48\\), so it is false."
      ],
      [
       "False",
       "Correct. False. Bring the power down and multiply by the derivative of the inside: \\(\\frac{dy}{dx}=12(3x-5)^{11}\\cdot 3=36(3x-5)^{11}\\). (L3, General power rule)"
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "The equation of the line through the points (3, 1) and (4, −1) is \\(y=-2(x-3)+1\\)",
     "o": [
      [
       "True",
       "Correct. True. \\(m=\\frac{-1-1}{4-3}=-2\\) and the line passes through (3, 1). (L3, Slope Properties 2 and 3; First rev)"
      ],
      [
       "False",
       "Both points fit: \\(x=3\\) gives 1 and \\(x=4\\) gives \\(-2+1=-1\\), so the equation is right."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The equation passing through (−1, 1) with slope ½ is \\(y=2x+2\\)",
     "o": [
      [
       "True",
       "The line \\(y=2x+2\\) has slope 2, and at \\(x=-1\\) it gives 0, not 1."
      ],
      [
       "False",
       "Correct. False. \\(y-1=\\frac12(x+1)\\), so \\(y=\\frac12x+\\frac32\\). (L3, Slope Property 3; the lecture sketches this same line)"
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "The equation of tangent line is \\(y-a=f'(a)-x\\)",
     "o": [
      [
       "True",
       "In the printed form the slope is not multiplied by anything: it is a line of slope −1 for every function."
      ],
      [
       "False",
       "Correct. False. It is \\(y-f(a)=f'(a)(x-a)\\). (L3, Equation of the Tangent Line)"
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "If \\(f(4)=10\\) and \\(f'(4)=3\\) then the equation of the tangent line of the graph f(x) at x = 4 is",
     "o": [
      [
       "\\(y=3x-2\\)",
       "Correct. \\(y-10=3(x-4)\\), so \\(y=3x-2\\). (L3, Equation of the Tangent Line)"
      ],
      [
       "\\(y=10x-3\\)",
       "It uses the height 10 as the slope; the slope is \\(f'(4)=3\\)."
      ],
      [
       "\\(y=3x-10\\)",
       "The slope is right but at \\(x=4\\) it gives 2, not 10, so it misses the point (4, 10)."
      ],
      [
       "\\(y=10x+3\\)",
       "The slope is 10 instead of 3, and at \\(x=4\\) it gives 43, not 10."
      ]
     ],
     "a": 0,
     "src": "Exam 2018/19"
    },
    {
     "q": "The distance x meters moved by a body in a time t seconds is given by \\(x=t^4-50t+17\\), then its acceleration when t = 5 seconds is:",
     "o": [
      [
       "450",
       "450 is the velocity: \\(4\\cdot 125-50=450\\); acceleration needs one more derivative."
      ],
      [
       "392",
       "392 is the position: \\(625-250+17=392\\), before any differentiation."
      ],
      [
       "300",
       "Correct. \\(v=4t^3-50\\), \\(a=12t^2\\), so \\(a(5)=12\\cdot 25=300\\). (L3, Position, Velocity and Acceleration)"
      ],
      [
       "120",
       "120 is the third derivative \\(24t\\) at 5, one derivative too many."
      ]
     ],
     "a": 2,
     "src": "Exam 2018/19"
    },
    {
     "q": "The points on the graph of \\(f(x)=\\frac13x^3-4x^2+18x+22\\) at which the tangent line is parallel to the line \\(6x-2y=1\\) are at x =",
     "o": [
      [
       "−3 or 6",
       "\\(f'(-3)=9+24+18=51\\) and \\(f'(6)=6\\); neither equals the needed slope 3."
      ],
      [
       "3 or 6",
       "3 works, but \\(f'(6)=36-48+18=6\\), and the slope must be 3 at both points."
      ],
      [
       "−3 or −5",
       "The signs are reversed: \\(f'(-3)=51\\) and \\(f'(-5)=83\\), much steeper than 3."
      ],
      [
       "3 or 5",
       "Correct. The line has slope 3. \\(f'(x)=x^2-8x+18=3\\) gives \\(x^2-8x+15=(x-3)(x-5)=0\\). (L3, parallel lines and slope of a graph)"
      ]
     ],
     "a": 3,
     "src": "Exam 2018/19"
    },
    {
     "q": "For the function \\(f(x)=\\frac{4}{x^2+5},\\ f'(3)=\\)",
     "o": [
      [
       "\\(\\frac23\\)",
       "\\(\\frac23\\) is \\(\\frac{4}{2x}\\) at 3: you cannot differentiate top and bottom separately."
      ],
      [
       "\\(\\frac{6}{49}\\)",
       "The size is right but the minus sign from the power −1 is missing; the function decreases for positive x."
      ],
      [
       "\\(-\\frac{15}{98}\\)",
       "\\(\\frac{15}{98}=\\frac{30}{196}\\) would need \\(-10x\\) on top; the real top is \\(-4\\cdot 2x=-8x\\), which gives \\(-24\\) at \\(x=3\\)."
      ],
      [
       "\\(-\\frac{6}{49}\\)",
       "Correct. \\(f(x)=4(x^2+5)^{-1}\\), \\(f'(x)=\\frac{-8x}{(x^2+5)^2}\\), so \\(f'(3)=\\frac{-24}{196}=-\\frac{6}{49}\\). (L3, General power rule)"
      ]
     ],
     "a": 3,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "If \\(f(x)=\\frac{-9x^2+x+7}{\\sqrt x}\\), then \\(f'(x)=\\)",
     "o": [
      [
       "\\(f'(x)=-\\frac{27\\sqrt x}{2}+\\frac{1}{2\\sqrt x}-\\frac{7}{2\\sqrt{x^3}}\\)",
       "Correct. Divide first: \\(-9x^{3/2}+x^{1/2}+7x^{-1/2}\\), then use the power rule on each term. (L3, Rules of Differentiation)"
      ],
      [
       "\\(f'(x)=-\\frac{36x-2}{x}\\)",
       "Test at \\(x=1\\): the true derivative is \\(-16.5\\), but this option gives \\(-34\\)."
      ],
      [
       "\\(f'(x)=-\\frac{27\\sqrt x}{2}-\\frac{1}{2\\sqrt x}+\\frac{7}{2\\sqrt{x^3}}\\)",
       "The signs of the last two terms are reversed. Test at \\(x=1\\): the true derivative is \\(-16.5\\), but this option gives \\(-10.5\\)."
      ],
      [
       "\\(f'(x)=-27\\sqrt x+\\frac{1}{\\sqrt x}+\\frac{7}{\\sqrt{x^3}}\\)",
       "The halves from the powers are missing. Test at \\(x=1\\): the true derivative is \\(-16.5\\), but this option gives \\(-19\\)."
      ]
     ],
     "a": 0,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "An equation of the tangent line to the graph of \\(f(x)=3x^3-5x^2+x+3\\) at x = 1 is",
     "o": [
      [
       "\\(x=1\\)",
       "\\(x=1\\) is a vertical line; the slope here is 0, so the tangent is horizontal."
      ],
      [
       "\\(y-2=x-1\\)",
       "This line passes through (1, 2) but has slope 1, while \\(f'(1)=9-10+1=0\\)."
      ],
      [
       "\\(y=2\\)",
       "Correct. \\(f(1)=2\\) and \\(f'(x)=9x^2-10x+1\\), so \\(f'(1)=0\\): the tangent is the horizontal line \\(y=2\\). (L3, Equation of the Tangent Line)"
      ],
      [
       "None of all",
       "The right line \\(y=2\\) is in the list, so \"None of all\" is false."
      ]
     ],
     "a": 2,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "The equation of the line passing through the point (−1, 2) with slope 3 is",
     "o": [
      [
       "\\(y=-3x+5\\)",
       "Its slope is −3, not 3, and at \\(x=-1\\) it gives 8, not 2."
      ],
      [
       "\\(y=3x-5\\)",
       "The slope is right but at \\(x=-1\\) it gives −8, not 2."
      ],
      [
       "\\(y=3x+5\\)",
       "Correct. \\(y-2=3(x+1)\\), so \\(y=3x+5\\). (L3, Slope Property 3)"
      ],
      [
       "None of all",
       "The line \\(y=3x+5\\) in choice c has slope 3 and passes through (−1, 2), so one choice is right."
      ]
     ],
     "a": 2,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "The derivative of \\(f(x)=\\frac{2}{x^2+1}+\\frac{1}{\\pi}\\) is",
     "o": [
      [
       "\\(\\frac{-4x}{(x+1)^2}\\)",
       "Correct. This is the intended answer. The exact derivative is \\(\\frac{-4x}{(x^2+1)^2}\\), because \\(\\frac1\\pi\\) is a constant. The paper prints \\((x+1)^2\\) in every choice instead of \\((x^2+1)^2\\); it is a printing slip, and choice a is the one with the right form. Read literally, no formula in the list is exact, so \"None of all\" could be defended; write the correct derivative beside your choice. (L3, General power rule)"
      ],
      [
       "\\(\\frac{2}{(x+1)^2}-\\frac{1}{\\pi^2}\\)",
       "\\(\\frac1\\pi\\) is a constant, so its derivative is 0, not \\(-\\frac{1}{\\pi^2}\\); and the inside derivative \\(2x\\) is missing."
      ],
      [
       "\\(\\frac{4x}{(x+1)^2}\\)",
       "The minus sign that comes from the power −1 is missing; for positive x the function decreases."
      ],
      [
       "None of all",
       "It is true only if the misprint \\((x+1)^2\\) is taken literally; the question intends choice a."
      ]
     ],
     "a": 0,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "Let \\(f(x)=1-x^2\\) the equation of the normal line to curve at x = −1 is",
     "o": [
      [
       "\\(y=2x+2\\)",
       "This is the <b>tangent</b> line (slope 2), not the normal line."
      ],
      [
       "\\(y=-0.5x-0.5\\)",
       "Correct. \\(f(-1)=0\\) and \\(f'(-1)=2\\). The normal is perpendicular to the tangent, so its slope is \\(-\\frac12\\): \\(y=-\\frac12(x+1)\\). (L3, tangent line and Slope Property 5)"
      ],
      [
       "\\(y=3x-2\\)",
       "At \\(x=-1\\) it gives −5, not 0, so it does not pass through the point."
      ],
      [
       "\\(y=-3x+2\\)",
       "At \\(x=-1\\) it gives 5, not 0, so it does not pass through the point."
      ]
     ],
     "a": 1,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "The distance s meters travelled by a car in t seconds after the brakes are applied is given by \\(s=3t-\\frac16t^2\\). How far does the car travel before it stops",
     "o": [
      [
       "0",
       "0 is the velocity at the moment it stops, not the distance already travelled."
      ],
      [
       "13.5",
       "Correct. It stops when \\(v=3-\\frac t3=0\\), so \\(t=9\\) s, and \\(s(9)=27-\\frac{81}{6}=13.5\\) m. (L3, Position, Velocity and Acceleration)"
      ],
      [
       "9",
       "9 is the time in seconds until it stops; the question asks for the distance."
      ],
      [
       "15",
       "The largest value of \\(3t-\\frac16t^2\\) is 13.5, so the car never reaches 15 m."
      ]
     ],
     "a": 1,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "The equation of the tangent line that passes through the point (2, −1) and perpendicular to \\(2x-y=1\\) is",
     "o": [
      [
       "\\(y=-0.5x-5\\)",
       "The slope is right but at \\(x=2\\) it gives −6, not −1."
      ],
      [
       "\\(y=2x-5\\)",
       "It passes through (2, −1), but its slope is 2: it is parallel, not perpendicular."
      ],
      [
       "\\(y=-3x+5\\)",
       "It passes through (2, −1), but \\(2\\cdot(-3)=-6\\), not −1, so it is not perpendicular."
      ],
      [
       "\\(y=-0.5x\\)",
       "Correct. The given line has slope 2, so the new slope is \\(-\\frac12\\): \\(y+1=-\\frac12(x-2)\\), that is \\(y=-0.5x\\). (L3, Slope Properties 3 and 5)"
      ]
     ],
     "a": 3,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "Given that \\(f(x)=(x-2)^2\\), then \\((f'(x))^2=\\)",
     "o": [
      [
       "\\(f(x)\\)",
       "The 2 from the power must be squared too, which gives the factor 4."
      ],
      [
       "1",
       "Test it with a number: at \\(x=4\\) we have \\(f'(4)=4\\) and its square is 16, not 1."
      ],
      [
       "\\(1/f(x)\\)",
       "Test it with a number: at \\(x=4\\), \\(\\frac{1}{f(4)}=\\frac14\\), but \\((f'(4))^2=16\\)."
      ],
      [
       "\\(4f(x)\\)",
       "Correct. \\(f'(x)=2(x-2)\\), and its square is \\(4(x-2)^2=4f(x)\\). (L3, General power rule)"
      ]
     ],
     "a": 3,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "The points on the graph of \\(f(x)=\\frac13x^3-4x^2+18x+22\\) at which the tangent line is perpendicular to the line \\(6y+2x=1\\) are at x =",
     "o": [
      [
       "−3 or 6",
       "\\(f'(-3)=51\\) and \\(f'(6)=6\\); neither equals the needed slope 3."
      ],
      [
       "−3 or −6",
       "\\(f'(-3)=51\\) and \\(f'(-6)=102\\); neither equals the needed slope 3."
      ],
      [
       "3 or 5",
       "Correct. The line has slope \\(-\\frac13\\), so the tangent slope is 3: \\(x^2-8x+18=3\\) gives \\((x-3)(x-5)=0\\). (L3, Slope Property 5)"
      ],
      [
       "−3 or 5",
       "5 works, but \\(f'(-3)=9+24+18=51\\), and the slope must be 3 at both points."
      ]
     ],
     "a": 2,
     "src": "Midterm 2018/19 Model B"
    }
   ]
  },
  {
   "n": 4,
   "title": "Rules of Differentiation: Product, Quotient, Chain, Trigonometric and Implicit",
   "notes": [
    {
     "h": "Which rule do I need?",
     "pts": [
      "Lecture 3 gave the derivative of one power or a sum of powers. This lecture adds what you need when functions are <b>multiplied</b>, <b>divided</b> or placed <b>inside each other</b>, when they are <b>trigonometric</b> or <b>inverse trigonometric</b>, and when y is mixed with x in one equation (<b>implicit</b>). It is taught in the course book (pages 93 to 99), the sections, Sheets 1 and 3 and the First rev, not in the lecture slides.",
      "<b>Basic rules:</b> the first four rows of the table are the ones on the section board. The most used is the fourth, \\((h(x))^n\\): bring the power down, reduce it by 1, then multiply by the derivative of the inside. The last three rows are the new rules of this lecture.",
      "<b>Step 1, clean up.</b> Turn roots and simple fractions into powers before you start: \\(\\sqrt{x}=x^{1/2}\\), \\(\\sqrt[3]{x^2}=x^{2/3}\\), \\(\\frac{4}{x^6}=4x^{-6}\\). If only a <b>number</b> is on the top or on the bottom, you do not need the quotient rule.",
      "<b>Step 2, ask: what is the last operation?</b> Imagine putting a number for x. The last thing you would calculate names the rule: a multiplication means product rule, a division means quotient rule, a power, root, sine or arctan of something means chain rule. For a sum, treat each term alone.",
      "<b>Step 3, write the pieces first.</b> Write \\(f\\), \\(f'\\), \\(g\\), \\(g'\\) on the side, then put them in the rule. Most lost marks come from skipping this.",
      "<b>Step 4, simplify and check.</b> Take out common factors. To test an answer, put a simple number for x in your derivative and in the choices: the right choice gives the same value. If two choices agree, try another number."
     ],
     "table": [
      [
       "y",
       "y'"
      ],
      [
       "\\(k\\) (a number)",
       "0"
      ],
      [
       "\\(Ax\\)",
       "\\(A\\)"
      ],
      [
       "\\(Ax^n\\)",
       "\\(nAx^{n-1}\\)"
      ],
      [
       "\\((h(x))^n\\)",
       "\\(n(h(x))^{n-1}\\,h'(x)\\)"
      ],
      [
       "\\(f\\cdot g\\)",
       "\\(f'g+fg'\\)"
      ],
      [
       "\\(\\frac{f}{g}\\)",
       "\\(\\frac{f'g-fg'}{g^2}\\)"
      ],
      [
       "\\(f(g(x))\\)",
       "\\(f'(g(x))\\cdot g'(x)\\)"
      ]
     ],
     "fig": [
      "ca-which-rule"
     ],
     "figAt": {
      "ca-which-rule": 3
     },
     "figH": {
      "ca-which-rule": "What is the last operation? It names the rule"
     }
    },
    {
     "h": "Theorem 1: the product rule",
     "pts": [
      "Suppose that f and g are differentiable at x. Then\\[\\frac{d}{dx}[f(x)\\cdot g(x)]\\]\\[=f'(x)\\cdot g(x)+f(x)\\cdot g'(x)\\]In words: derivative of the first times the second, <b>plus</b> the first times the derivative of the second.",
      "<b>Common mistake:</b> \\((fg)'\\) is <b>not</b> \\(f'g'\\). Test: \\(x\\cdot x=x^2\\) has derivative \\(2x\\), but \\(1\\cdot 1=1\\).",
      "<b>Book example.</b> Find \\(f'(x)\\) if \\(f(x)=(2x^4-3x+5)\\left(x^2-\\sqrt x+\\frac2x\\right)\\). We could multiply out first, but the product rule is simpler.\\[f'(x)=(8x^3-3)\\left(x^2-\\sqrt x+\\frac2x\\right)\\]\\[\\quad+(2x^4-3x+5)\\left(2x-\\frac{1}{2\\sqrt x}-\\frac{2}{x^2}\\right)\\]The answer can stay in this form.",
      "<b>First rev (a).</b> Write the root as a power, then use the rule.\\[y=\\sqrt[3]{x^2}\\,(2x-x^2)=x^{2/3}(2x-x^2)\\]\\[y'=\\frac23x^{-1/3}(2x-x^2)+x^{2/3}(2-2x)\\]\\[=\\frac{10}{3}x^{2/3}-\\frac83x^{5/3}\\](The First rev stops at the first line; the second is the same thing simplified.)",
      "<b>First rev (b).</b>\\[f(x)=(6x^3-x)(10-20x)\\]\\[f'(x)=(18x^2-1)(10-20x)+(6x^3-x)(-20)\\]\\[=-480x^3+180x^2+40x-10\\]Opening the brackets: \\(180x^2-360x^3-10+20x\\) and \\(-120x^3+20x\\), then add.",
      "<b>Book exercise 5.7 (4),</b> first and second derivatives of \\(k(x)=x^3(5x^2+6)\\):\\[k'(x)=3x^2(5x^2+6)+x^3(10x)\\]\\[=25x^4+18x^2\\]\\[k''(x)=100x^3+36x\\]"
     ],
     "fig": [
      "ca-product"
     ],
     "figAt": {
      "ca-product": 1
     },
     "figH": {
      "ca-product": "Two strips, one product rule"
     }
    },
    {
     "h": "Theorem 2: the quotient rule",
     "pts": [
      "Suppose that f and g are differentiable at x and \\(g(x)\\ne 0\\). Then\\[\\frac{d}{dx}\\left[\\frac{f(x)}{g(x)}\\right]\\]\\[=\\frac{f'(x)\\cdot g(x)-f(x)\\cdot g'(x)}{[g(x)]^2}\\]In words: derivative of the top times the bottom, <b>minus</b> the top times the derivative of the bottom, all over the bottom squared.",
      "The numerator looks like the product rule but with a <b>minus</b> sign, so the <b>order matters</b>: start with the derivative of the top. If you start with the bottom one, the sign of the whole answer is wrong.",
      "<b>Book example 1.</b>\\[f(x)=\\frac{x^2-2}{x^2+1}\\]\\[f'(x)=\\frac{(2x)(x^2+1)-(x^2-2)(2x)}{(x^2+1)^2}\\]\\[=\\frac{2x^3+2x-2x^3+4x}{(x^2+1)^2}\\]\\[=\\frac{6x}{(x^2+1)^2}\\]Simplify the numerator: something often cancels with the quotient rule.",
      "<b>Book example 2 (a).</b>\\[w(z)=\\frac{3z+9}{2-z}\\]\\[w'(z)=\\frac{3(2-z)-(-1)(3z+9)}{(2-z)^2}\\]\\[=\\frac{15}{(2-z)^2}\\]The derivative of \\(2-z\\) is \\(-1\\), so minus times minus gives plus: \\(6-3z+3z+9=15\\).",
      "<b>Book example 2 (b).</b> Here \\((4\\sqrt x)'=\\frac{2}{\\sqrt x}\\).\\[y=\\frac{4\\sqrt x}{x^2-2}\\]\\[y'=\\frac{\\frac{2}{\\sqrt x}(x^2-2)-4\\sqrt x(2x)}{(x^2-2)^2}\\]\\[=\\frac{-6x^2-4}{\\sqrt x\\,(x^2-2)^2}\\]Multiply top and bottom by \\(\\sqrt x\\): \\(2(x^2-2)-8x^2=-6x^2-4\\).",
      "<b>Book example 2 (c).</b> Only a number on top, so use a power, not the quotient rule.\\[N(x)=\\frac{4}{x^6}=4x^{-6}\\]\\[N'(x)=-24x^{-7}\\]\\[=-\\frac{24}{x^7}\\]",
      "<b>Section example 8.</b>\\[y=\\frac{1-x}{1+x}\\]\\[y'=\\frac{(-1)(1+x)-(1)(1-x)}{(1+x)^2}\\]\\[=\\frac{-1-x-1+x}{(1+x)^2}\\]\\[=\\frac{-2}{(1+x)^2}\\]The board writes the bottom opened, \\(1+2x+x^2\\); it is the same."
     ],
     "fig": [
      "ca-quotient"
     ],
     "figAt": {
      "ca-quotient": 4
     },
     "figH": {
      "ca-quotient": "The quotient rule, line by line"
     }
    },
    {
     "h": "Theorem 3: the chain rule",
     "pts": [
      "<b>Where it comes from.</b> By the product rule\\[\\frac{d}{dx}[(x^2+1)^2]\\]\\[=(2x)(x^2+1)+(x^2+1)(2x)\\]\\[=2(x^2+1)(2x)\\]Using this result, \\(\\frac{d}{dx}[(x^2+1)^3]=3(x^2+1)^2(2x)\\), and in the same way \\(\\frac{d}{dx}[(x^2+1)^4]=4(x^2+1)^3(2x)\\). You could write the first one as \\(4x(x^2+1)\\), but the unsimplified form shows the pattern: outside derivative times inside derivative.",
      "<b>Theorem.</b> If g is differentiable at x and f is differentiable at \\(g(x)\\), then\\[\\frac{d}{dx}[f(g(x))]=f'(g(x))\\cdot g'(x)\\]In Leibniz notation, with \\(y=f(u)\\) and \\(u=g(x)\\):\\[\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}\\]",
      "<b>Method.</b> (1) Call the inside u. (2) Differentiate the outside with u untouched. (3) Multiply by \\(u'\\). (4) Put the inside back.",
      "<b>Book example 1.</b> With \\(u=x^3+x-1\\), \\(y=u^5\\):\\[y=(x^3+x-1)^5\\]\\[y'=5(x^3+x-1)^4(3x^2+1)\\]",
      "<b>Book example 2.</b> \\(y=\\sqrt{u+1}\\), \\(u=2x^2\\).\\[\\frac{dy}{dx}=\\frac{1}{2\\sqrt{u+1}}\\cdot 4x\\]\\[=\\frac{2x}{\\sqrt{2x^2+1}}\\]Remember to replace u at the end: the answer must have x only.",
      "<b>The book's population of a city.</b> \\(P(t)=\\sqrt{100+8t}\\) is a root with \\(100+8t\\) inside, so\\[P'(t)=\\frac{8}{2\\sqrt{100+8t}}=\\frac{4}{\\sqrt{100+8t}}\\]After 2 years the rate of growth is \\(P'(2)=\\frac{4}{\\sqrt{116}}\\approx 0.371\\). (The book only sets this example up; the result is worked out here. ‡)",
      "<b>Section example 4.</b>\\[y=(2x-1)^4+\\sqrt{1-x}\\]\\[y'=4(2x-1)^3(2)+\\frac12(1-x)^{-1/2}(-1)\\]\\[=8(2x-1)^3-\\frac{1}{2\\sqrt{1-x}}\\]",
      "<b>Section example 5.</b>\\[y=\\frac{2}{3-x}=2(3-x)^{-1}\\]\\[y'=-2(3-x)^{-2}(-1)\\]\\[=\\frac{2}{(3-x)^2}\\]<b>Section example 6.</b>\\[y=\\frac{4}{\\sqrt{6+2x^3}}=4(6+2x^3)^{-1/2}\\]\\[y'=-\\frac12(4)(6+2x^3)^{-3/2}\\cdot 6x^2\\]\\[=\\frac{-12x^2}{(6+2x^3)^{3/2}}\\]"
     ],
     "formula": [
      "f(u)'        = f'(u) * u'",
      "( u^n )'     = n u^(n-1) * u'",
      "( sqrt(u) )' = u' / ( 2 sqrt(u) )",
      "( 1/u )'     = - u' / u^2"
     ],
     "fig": [
      "ca-chain"
     ],
     "figAt": {
      "ca-chain": 5
     },
     "figH": {
      "ca-chain": "Outside rate times inside rate"
     }
    },
    {
     "h": "Product or quotient together with the chain rule",
     "pts": [
      "This is the usual shape of the \"differentiate\" essay question in the finals. The big rule (product or quotient) comes first, and each bracket with a power needs the chain rule <b>inside</b> it.",
      "<b>Section example 7.</b>\\[y=x^2(3-x)^7\\]\\[y'=2x(3-x)^7+x^2\\cdot 7(3-x)^6(-1)\\]\\[=x(3-x)^6[2(3-x)-7x]\\]\\[=3x(3-x)^6(2-3x)\\]The board stops at the first line, which is already a full answer. The rest is the common factor \\(x(3-x)^6\\) taken out.",
      "<b>How to take the common factor:</b> from each bracket take the <b>smaller</b> power, then write what is left in square brackets and add it up. Example (ours):\\[y=(x+2)^4(3x-1)^2\\]\\[y'=4(x+2)^3(3x-1)^2+(x+2)^4\\cdot 6(3x-1)\\]\\[=2(x+2)^3(3x-1)[2(3x-1)+3(x+2)]\\]\\[=2(x+2)^3(3x-1)(9x+4)\\]",
      "<b>With a quotient,</b> the bottom squared of \\((\\ldots)^2\\) is \\((\\ldots)^4\\), and one bracket always cancels. First rev exercise 9 in the next section shows it."
     ],
     "fig": [
      "ca-factor"
     ],
     "figAt": {
      "ca-factor": 3
     },
     "figH": {
      "ca-factor": "Differentiate, then take out the smaller powers"
     }
    },
    {
     "h": "First rev exercises 5 to 12, solved",
     "pts": [
      "The First rev prints these without answers. <b>5.</b>\\[f(x)=\\sqrt{x^2+4}\\]\\[f'(x)=\\frac{2x}{2\\sqrt{x^2+4}}\\]\\[=\\frac{x}{\\sqrt{x^2+4}}\\]",
      "<b>6.</b>\\[f(x)=(x^3+x-1)^3\\]\\[f'(x)=3(x^3+x-1)^2(3x^2+1)\\]",
      "<b>7.</b> Product rule, with the chain rule for the root.\\[f(x)=x^5\\sqrt{x^3+2}\\]\\[f'(x)=5x^4\\sqrt{x^3+2}+x^5\\cdot\\frac{3x^2}{2\\sqrt{x^3+2}}\\]\\[=\\frac{10x^4(x^3+2)+3x^7}{2\\sqrt{x^3+2}}\\]\\[=\\frac{x^4(13x^3+20)}{2\\sqrt{x^3+2}}\\]",
      "<b>8.</b> \\(\\sqrt{x^5}=x^{5/2}\\), so open the bracket: \\(f(x)=x^{11/2}+2x^{5/2}\\).\\[f(x)=(x^3+2)x^{5/2}\\]\\[f'(x)=\\frac{11}{2}x^{9/2}+5x^{3/2}\\]The product rule gives the same: \\(3x^2\\cdot x^{5/2}+(x^3+2)\\cdot\\frac52x^{3/2}\\).",
      "<b>9.</b> Quotient rule; the bottom needs the chain rule: \\([(x^2+4)^2]'=2(x^2+4)(2x)=4x(x^2+4)\\).\\[f(x)=\\frac{x^3}{(x^2+4)^2}\\]\\[f'(x)=\\frac{3x^2(x^2+4)^2-x^3\\cdot 4x(x^2+4)}{(x^2+4)^4}\\]\\[=\\frac{3x^2(x^2+4)-4x^4}{(x^2+4)^3}\\]\\[=\\frac{x^2(12-x^2)}{(x^2+4)^3}\\]",
      "<b>10.</b> \\((x^3)^2=x^6\\), so divide each term: \\(f(x)=x^{-4}+4x^{-6}\\).\\[f(x)=\\frac{x^2+4}{(x^3)^2}\\]\\[f'(x)=-4x^{-5}-24x^{-7}\\]\\[=\\frac{-4(x^2+6)}{x^7}\\]",
      "<b>11.</b> A number on top: \\(f(x)=6(x^2+4)^{-1/2}\\).\\[f(x)=\\frac{6}{\\sqrt{x^2+4}}\\]\\[f'(x)=6\\cdot\\left(-\\frac12\\right)(x^2+4)^{-3/2}(2x)\\]\\[=\\frac{-6x}{(x^2+4)^{3/2}}\\]",
      "<b>12.</b> A number on the bottom: take \\(\\frac18\\) out.\\[f(x)=\\frac{(x^3+4)^5}{8}\\]\\[f'(x)=\\frac18\\cdot 5(x^3+4)^4(3x^2)\\]\\[=\\frac{15}{8}x^2(x^3+4)^4\\]"
     ]
    },
    {
     "h": "Derivatives of the trigonometric functions",
     "pts": [
      "There are only two basic rules, and every other one comes from them:\\[\\frac{d}{dx}\\sin x=\\cos x\\]\\[\\frac{d}{dx}\\cos x=-\\sin x\\]The product, quotient and chain rules still work with trigonometric functions.",
      "<b>tan x, proved with the quotient rule</b> (book):\\[f(x)=\\tan x=\\frac{\\sin x}{\\cos x}\\]\\[f'(x)=\\frac{\\cos x\\cdot\\cos x-\\sin x\\cdot(-\\sin x)}{(\\cos x)^2}\\]\\[=\\frac{\\cos^2x+\\sin^2x}{\\cos^2x}=\\frac{1}{\\cos^2x}=\\sec^2x\\]Splitting the same fraction gives \\(1+\\tan^2x\\), so \\(\\frac{d}{dx}\\tan x=\\sec^2x=1+\\tan^2x\\). (The book prints \\(\\cos x\\) under the third fraction; it must be \\(\\cos^2x\\). ‡)",
      "<b>cot x</b> the same way: \\(\\cot x=\\frac{\\cos x}{\\sin x}\\).\\[\\frac{-\\sin x\\cdot\\sin x-\\cos x\\cdot\\cos x}{\\sin^2x}\\]\\[=\\frac{-1}{\\sin^2x}=-\\csc^2x\\]",
      "<b>sec x and csc x</b> come from the power \\(-1\\) and the chain rule ‡: \\(\\sec x=(\\cos x)^{-1}\\), so\\[(\\sec x)'=-(\\cos x)^{-2}(-\\sin x)\\]\\[=\\frac{\\sin x}{\\cos^2x}=\\sec x\\tan x\\]In the same way \\((\\csc x)'=-\\frac{\\cos x}{\\sin^2x}=-\\csc x\\cot x\\).",
      "<b>To remember the signs:</b> every function that starts with <b>c</b> (cos, cot, csc) has a <b>minus</b> in its derivative.",
      "<b>Sheet 1, second page, b)</b> the first three derivatives of \\(y=\\sin x\\):\\[y'=\\cos x,\\quad y''=-\\sin x\\]\\[y'''=-\\cos x\\]"
     ],
     "table": [
      [
       "y",
       "y'"
      ],
      [
       "\\(\\sin x\\)",
       "\\(\\cos x\\)"
      ],
      [
       "\\(\\cos x\\)",
       "\\(-\\sin x\\)"
      ],
      [
       "\\(\\tan x\\)",
       "\\(\\sec^2x=1+\\tan^2x\\)"
      ],
      [
       "\\(\\cot x\\)",
       "\\(-\\csc^2x\\)"
      ],
      [
       "\\(\\sec x\\)",
       "\\(\\sec x\\tan x\\) ‡"
      ],
      [
       "\\(\\csc x\\)",
       "\\(-\\csc x\\cot x\\) ‡"
      ]
     ],
     "fig": [
      "ca-sincos"
     ],
     "figAt": {
      "ca-sincos": 0
     },
     "figH": {
      "ca-sincos": "The slope of sin is cos: watch it draw itself"
     }
    },
    {
     "h": "Trigonometric functions with the chain, product and quotient rules",
     "pts": [
      "<b>General form:</b> \\((\\sin u)'=u'\\cos u\\), \\((\\cos u)'=-u'\\sin u\\), \\((\\tan u)'=u'\\sec^2u\\). The angle u <b>stays the same</b> inside; its derivative comes outside as a factor.",
      "<b>Where is the power?</b> \\(\\sin^2x\\) means \\((\\sin x)^2\\): the outside is the square. \\(\\sin(x^2)\\) has the square inside.\\[(\\sin^2x)'=2\\sin x\\cos x\\]\\[(\\sin(x^2))'=2x\\cos(x^2)\\]",
      "<b>Book example 1.</b> \\(f(x)=\\sin^2x\\) is another way of writing \\((\\sin x)^2\\). With \\(u=\\sin x\\), \\(f=u^2\\):\\[f'(x)=2u\\cdot\\frac{du}{dx}=2\\sin x\\cos x\\](The book's first line prints \\(2(\\sin x)^{-1}\\cos x\\); the power must be 1. ‡)",
      "<b>Book exercise 2, a and b.</b>\\[(\\cos 3x)'=-3\\sin 3x\\]\\[(\\sin(4x+5))'=4\\cos(4x+5)\\]",
      "<b>c)</b> \\(\\sin^3x=(\\sin x)^3\\):\\[(\\sin^3x)'=3\\sin^2x\\cos x\\]<b>d)</b> Product rule:\\[(\\sin x\\cos x)'\\]\\[=\\cos x\\cdot\\cos x+\\sin x\\cdot(-\\sin x)\\]\\[=\\cos^2x-\\sin^2x\\]",
      "<b>e)</b> \\((x^2\\sin x)'=2x\\sin x+x^2\\cos x\\). The book solves e) but forgets it in the list of questions.<br><b>f)</b> and <b>g)</b> are in the list with no solution; here they are:\\[y=\\cos(x^2+1)\\]\\[y'=-2x\\sin(x^2+1)\\]\\[y=\\frac{\\sin x}{x}\\]\\[y'=\\frac{x\\cos x-\\sin x}{x^2}\\]",
      "<b>Slope at a point</b> (a favourite choice question). Our example: \\(f(x)=5\\sin x+2x\\) at \\(x=\\pi\\).\\[f'(x)=5\\cos x+2\\]\\[f'(\\pi)=5(-1)+2=-3\\]Values you need: \\(\\sin 0=0\\), \\(\\cos 0=1\\), \\(\\sin\\frac{\\pi}{2}=1\\), \\(\\cos\\frac{\\pi}{2}=0\\), \\(\\sin\\pi=0\\), \\(\\cos\\pi=-1\\)."
     ],
     "fig": [
      "ca-inout"
     ],
     "figAt": {
      "ca-inout": 1
     },
     "figH": {
      "ca-inout": "Where is the square: outside or inside?"
     }
    },
    {
     "h": "Derivatives of the inverse trigonometric functions",
     "pts": [
      "<b>Notation:</b> \\(\\sin^{-1}x\\) and \\(\\arcsin x\\) are the same thing: the <b>angle</b> whose sine is x. It is <b>not</b> \\(\\frac{1}{\\sin x}\\) (that is \\(\\csc x\\)). The sheets write arcsin, arccos, arctan, arccot; the First rev writes \\(\\sin^{-1}\\) and so on.",
      "<b>The six rules (First rev)</b> are in the table. Learn three: \\(\\sin^{-1}\\), \\(\\tan^{-1}\\), \\(\\sec^{-1}\\). Their partners \\(\\cos^{-1}\\), \\(\\cot^{-1}\\), \\(\\csc^{-1}\\) have the <b>same formula with a minus</b>.",
      "<b>Error in the First rev:</b> it prints \\(\\frac{d}{dx}\\cot^2x=-\\frac{1}{1+x^2}\\). It means \\(\\cot^{-1}x\\). ‡ The real derivative of \\(\\cot^2x\\) is \\(-2\\cot x\\csc^2x\\).",
      "<b>With an inside function u:</b>\\[(\\sin^{-1}u)'=\\frac{u'}{\\sqrt{1-u^2}}\\]\\[(\\tan^{-1}u)'=\\frac{u'}{1+u^2}\\]Square the <b>whole</b> u, and put \\(u'\\) on top.",
      "<b>First rev (a).</b>\\[y=\\cos^{-1}(3x^2)\\]\\[y'=-\\frac{1}{\\sqrt{1-(3x^2)^2}}(6x)\\]\\[=-\\frac{6x}{\\sqrt{1-9x^4}}\\]",
      "<b>First rev (b).</b> The outside is the square:\\[y=(\\sec^{-1}x)^2\\]\\[y'=2(\\sec^{-1}x)\\cdot\\frac{1}{|x|\\sqrt{x^2-1}}\\]\\[=\\frac{2\\sec^{-1}x}{|x|\\sqrt{x^2-1}}\\]",
      "<b>First rev (c).</b>\\[y=\\tan^{-1}(x^3)\\]\\[y'=\\frac{1}{1+(x^3)^2}(3x^2)\\]\\[=\\frac{3x^2}{1+x^6}\\]",
      "<b>Slope at 0.</b> At \\(x=0\\) all the roots become 1, so \\(\\sin^{-1}x\\) has slope 1, \\(\\cos^{-1}x\\) has slope \\(-1\\) and \\(\\tan^{-1}x\\) has slope 1. Our example: \\(f(x)=2\\tan^{-1}x+5x\\) at 0 gives \\(f'(0)=2+5=7\\)."
     ],
     "table": [
      [
       "y",
       "y'"
      ],
      [
       "\\(\\sin^{-1}x\\)",
       "\\(\\frac{1}{\\sqrt{1-x^2}}\\)"
      ],
      [
       "\\(\\cos^{-1}x\\)",
       "\\(-\\frac{1}{\\sqrt{1-x^2}}\\)"
      ],
      [
       "\\(\\tan^{-1}x\\)",
       "\\(\\frac{1}{1+x^2}\\)"
      ],
      [
       "\\(\\cot^{-1}x\\)",
       "\\(-\\frac{1}{1+x^2}\\)"
      ],
      [
       "\\(\\sec^{-1}x\\)",
       "\\(\\frac{1}{|x|\\sqrt{x^2-1}}\\), for \\(|x|>1\\)"
      ],
      [
       "\\(\\csc^{-1}x\\)",
       "\\(-\\frac{1}{|x|\\sqrt{x^2-1}}\\), for \\(|x|>1\\)"
      ]
     ],
     "fig": [
      "ca-arc"
     ],
     "figAt": {
      "ca-arc": 7
     },
     "figH": {
      "ca-arc": "The slopes of arcsin, arccos and arctan"
     }
    },
    {
     "h": "Sheet 3 s, u, v, w: sums of trigonometric functions, solved",
     "pts": [
      "These are sums: differentiate each term alone and keep its number in front. (t, x, y and z of the same list have only ln, log and powers like \\(2^x\\): they are in Lecture 6.)",
      "<b>s)</b>\\[y=\\sin x+\\cos x+\\tan x\\]\\[y'=\\cos x-\\sin x+\\sec^2x\\]",
      "<b>u)</b>\\[y=3\\arcsin x-2\\arctan x\\]\\[y'=\\frac{3}{\\sqrt{1-x^2}}-\\frac{2}{1+x^2}\\]",
      "<b>v)</b>\\[y=5\\cot x+8\\arccos x\\]\\[y'=-5\\csc^2x-\\frac{8}{\\sqrt{1-x^2}}\\]",
      "<b>w)</b>\\[y=\\operatorname{arccot}x-2\\cot x\\]\\[y'=-\\frac{1}{1+x^2}+2\\csc^2x\\]Minus 2 times \\(-\\csc^2x\\) gives plus."
     ]
    },
    {
     "h": "Sheets 1 and 3: products and simple quotients, solved",
     "pts": [
      "Some of these have ln x and e to a power. You need three derivatives from Lecture 6: \\((\\ln x)'=\\frac1x\\), \\((e^x)'=e^x\\), \\((a^x)'=a^x\\ln a\\).",
      "<b>Sheet 1 a)</b>\\[y=x\\ln x\\]\\[y'=1\\cdot\\ln x+x\\cdot\\frac1x\\]\\[=\\ln x+1\\]",
      "<b>Sheet 1 b)</b>\\[y=x^5e^x\\]\\[y'=5x^4e^x+x^5e^x\\]\\[=x^4e^x(5+x)\\]",
      "<b>Sheets 1 and 3 j)</b>\\[y=\\frac{1+x}{1-x}\\]\\[y'=\\frac{(1)(1-x)-(1+x)(-1)}{(1-x)^2}\\]\\[=\\frac{2}{(1-x)^2}\\]",
      "<b>Sheets 1 and 3 k)</b>\\[y=\\frac{x}{\\tan x}\\]\\[y'=\\frac{\\tan x-x\\sec^2x}{\\tan^2x}\\]\\[=\\cot x-x\\csc^2x\\]The second form is quicker if you first write \\(y=x\\cot x\\) and use the product rule.",
      "<b>Sheet 3 l)</b>\\[y=\\frac{x^2}{\\ln x}\\]\\[y'=\\frac{2x\\ln x-x^2\\cdot\\frac1x}{(\\ln x)^2}\\]\\[=\\frac{x(2\\ln x-1)}{(\\ln x)^2}\\]",
      "<b>Sheet 3 m)</b> \\(3^x\\) and \\(2^x\\) over each other make one power: \\(y=\\left(\\frac32\\right)^x\\).\\[y=\\frac{3^x}{2^x}\\]\\[y'=\\frac{2^x\\cdot 3^x\\ln 3-3^x\\cdot 2^x\\ln 2}{(2^x)^2}\\]\\[=\\frac{3^x(\\ln 3-\\ln 2)}{2^x}\\]\\[=\\left(\\frac32\\right)^x\\ln\\frac32\\]",
      "<b>Sheet 3 n)</b>\\[y=\\frac{e^x}{x^3}\\]\\[y'=\\frac{e^x\\cdot x^3-e^x\\cdot 3x^2}{x^6}\\]\\[=\\frac{e^x(x-3)}{x^4}\\]Cancel \\(x^2\\) from the top and the bottom.",
      "<b>Sheets 1 and 3 s)</b>\\[y=\\frac{2x-1}{x+3}\\]\\[y'=\\frac{2(x+3)-(2x-1)(1)}{(x+3)^2}\\]\\[=\\frac{7}{(x+3)^2}\\]"
     ]
    },
    {
     "h": "Sheets 1 and 3: the longer quotients t, u, v, w, solved",
     "pts": [
      "<b>Method for a product on top:</b> first find the derivative of the top alone with the product rule, write it on the side, then use the quotient rule.",
      "<b>t)</b> Top: \\((x\\ln x)'=\\ln x+1\\). Bottom: \\((1-x^2)'=-2x\\).\\[y=\\frac{x\\ln x}{1-x^2}\\]\\[y'=\\frac{(\\ln x+1)(1-x^2)+2x^2\\ln x}{(1-x^2)^2}\\]\\[=\\frac{1-x^2+(1+x^2)\\ln x}{(1-x^2)^2}\\]",
      "<b>u)</b> Top: \\((x^2\\ln x)'=2x\\ln x+x\\). Bottom: \\((1-\\arctan x)'=-\\frac{1}{1+x^2}\\).\\[y=\\frac{x^2\\ln x}{1-\\arctan x}\\]\\[y'=\\frac{N}{(1-\\arctan x)^2}\\]where\\[N=(2x\\ln x+x)(1-\\arctan x)\\]\\[\\quad+\\frac{x^2\\ln x}{1+x^2}\\]",
      "<b>v)</b> Quick way: \\(\\frac{\\sin x}{\\cos x}=\\tan x\\), so \\(y=x\\tan x\\) and the product rule is enough.\\[y=\\frac{x\\sin x}{\\cos x}\\]\\[y'=\\tan x+x\\sec^2x\\]With the quotient rule you get \\(\\frac{\\sin x\\cos x+x}{\\cos^2x}\\), the same thing.",
      "<b>w)</b> Top: \\((\\sin x\\cos x)'=\\cos^2x-\\sin^2x\\). Bottom: \\((\\sin x-\\cos x)'=\\cos x+\\sin x\\). Write s for \\(\\sin x\\) and c for \\(\\cos x\\):\\[y=\\frac{sc}{s-c}\\]\\[y'=\\frac{(c^2-s^2)(s-c)-sc(c+s)}{(s-c)^2}\\]This is a complete answer.",
      "<b>w) simplified:</b> \\(c^2-s^2=-(s-c)(s+c)\\), so the numerator is\\[-(s+c)[(s-c)^2+sc]\\]\\[=-(s+c)(s^2-sc+c^2)=-(s^3+c^3)\\]and\\[y'=-\\frac{\\sin^3x+\\cos^3x}{(\\sin x-\\cos x)^2}\\]"
     ]
    },
    {
     "h": "Implicit differentiation",
     "pts": [
      "When y is not alone on one side, for example \\(x^2+y^2=25\\), we do not need to solve for y. We differentiate <b>both sides with respect to x</b> and remember that y is itself a function of x.",
      "<b>The key idea is the chain rule:</b> every time you differentiate a y, multiply by \\(y'\\).\\[(y^2)'=2y\\,y',\\quad (y^3)'=3y^2\\,y'\\]\\[(\\sin y)'=\\cos y\\cdot y'\\]",
      "<b>A term with x and y multiplied needs the product rule:</b>\\[(xy)'=y+x\\,y'\\]\\[(x^2y)'=2xy+x^2y'\\]",
      "<b>Method.</b> (1) Differentiate every term on both sides; a number gives 0. (2) Move all terms with \\(y'\\) to one side and the rest to the other. (3) Take \\(y'\\) as a common factor and divide. If the question gives a point, you may put its numbers in right after step 1: it is shorter.",
      "<b>Section example.</b> \\(x^2+y^2=25\\):\\[2x+2y\\,y'=0\\]\\[y'=-\\frac{x}{y}\\]At \\((3,4)\\): \\(6+8y'=0\\), so \\(y'=-\\frac68=-\\frac34\\).",
      "<b>Our example with a product.</b> \\(x^2+xy+y^2=7\\) at \\((1,2)\\) (check: \\(1+2+4=7\\)):\\[2x+(y+x\\,y')+2y\\,y'=0\\]\\[y'(x+2y)=-(2x+y)\\]\\[y'=-\\frac{2x+y}{x+2y}=-\\frac45\\]",
      "<b>Example with e</b> (section; it came in two finals). \\(y^2+ye^x=e^{2x}+1\\):\\[2y\\,y'+y'e^x+ye^x=2e^{2x}\\]\\[y'=\\frac{2e^{2x}-ye^x}{2y+e^x}\\]\\(ye^x\\) is a product, and \\((e^{2x})'=2e^{2x}\\) by the chain rule."
     ],
     "fig": [
      "ca-implicit"
     ],
     "figAt": {
      "ca-implicit": 4
     },
     "figH": {
      "ca-implicit": "One x, two points, two slopes on the circle"
     }
    },
    {
     "h": "Equation of the tangent line, for explicit and implicit curves",
     "pts": [
      "<b>Three steps (section board), at the point \\((x_1,y_1)\\):</b> (i) find \\(y'\\); (ii) the slope of the tangent is \\(m=y'\\) at \\((x_1,y_1)\\); (iii) write\\[y-y_1=m(x-x_1)\\]If the question gives only \\(x_1\\), put it in the <b>original</b> function to get \\(y_1\\).",
      "<b>Section example 1.</b> \\(y=\\sqrt{x^2+16}\\) at \\(x=3\\).\\[y_1=\\sqrt{9+16}=5\\]\\[y'=\\frac{2x}{2\\sqrt{x^2+16}}=\\frac{x}{\\sqrt{x^2+16}}\\]\\[m=\\frac{3}{\\sqrt{9+16}}=\\frac35\\]\\[y-5=\\frac35(x-3)\\]or \\(y=\\frac35x+\\frac{16}{5}\\).",
      "<b>Section example 2.</b> \\(x^2+y^2=25\\) at \\((3,4)\\): the slope is \\(-\\frac34\\), so\\[y-4=-\\frac34(x-3)\\]or \\(y=-\\frac34x+\\frac{25}{4}\\).",
      "<b>Section example 3 (from a final).</b> \\(y^2+ye^x=e^{2x}+1\\) at \\((0,1)\\). Differentiate, then put \\(x=0\\), \\(y=1\\), \\(e^0=1\\):\\[2y'+y'+1=2\\]\\[3y'=1,\\quad m=\\frac13\\]\\[y-1=\\frac13(x-0)\\]\\[y=\\frac13x+1\\]The board stops at \\(m=\\frac13\\); the last two lines finish the question.",
      "<b>Normal line ‡:</b> it is perpendicular to the tangent, so its slope is \\(-\\frac1m\\) (the perpendicular rule of Lecture 3). For the circle above the normal at \\((3,4)\\) has slope \\(\\frac43\\).",
      "<b>Check yourself:</b> the point must satisfy the original equation. For example \\(3^2+4^2=25\\), and \\(1+1\\cdot 1=1+1\\). If it does not, you copied something wrong."
     ],
     "fig": [
      "ca-tangent-steps"
     ],
     "figAt": {
      "ca-tangent-steps": 3
     },
     "figH": {
      "ca-tangent-steps": "Point, slope, line: the three section examples"
     }
    }
   ],
   "cards": [
    [
     "State the product rule.",
     "\\((fg)'=f'g+fg'\\): derivative of the first times the second, plus the first times the derivative of the second."
    ],
    [
     "State the quotient rule.",
     "\\(\\left(\\frac{f}{g}\\right)'=\\frac{f'g-fg'}{g^2}\\), when \\(g(x)\\ne 0\\). Start with the derivative of the top."
    ],
    [
     "State the chain rule (both notations).",
     "\\([f(g(x))]'=f'(g(x))\\cdot g'(x)\\). With \\(y=f(u)\\), \\(u=g(x)\\): \\(\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}\\)."
    ],
    [
     "Derivative of \\((h(x))^n\\)?",
     "\\(n(h(x))^{n-1}\\cdot h'(x)\\)"
    ],
    [
     "Derivative of \\(\\sqrt{u}\\), where u is a function of x?",
     "\\(\\frac{u'}{2\\sqrt u}\\)"
    ],
    [
     "Derivative of a number over a function, \\(\\frac{k}{u}\\)?",
     "Write it as \\(k\\,u^{-1}\\): the derivative is \\(-\\frac{k\\,u'}{u^2}\\)."
    ],
    [
     "Derivatives of \\(\\sin x\\) and \\(\\cos x\\)?",
     "\\((\\sin x)'=\\cos x\\) and \\((\\cos x)'=-\\sin x\\)"
    ],
    [
     "Derivative of \\(\\tan x\\) (two forms)?",
     "\\(\\sec^2x=1+\\tan^2x\\)"
    ],
    [
     "Derivative of \\(\\cot x\\)?",
     "\\(-\\csc^2x\\)"
    ],
    [
     "Derivatives of \\(\\sec x\\) and \\(\\csc x\\)? ‡",
     "\\((\\sec x)'=\\sec x\\tan x\\) and \\((\\csc x)'=-\\csc x\\cot x\\)"
    ],
    [
     "Derivatives of \\(\\sin^{-1}x\\) and \\(\\cos^{-1}x\\)?",
     "\\(\\frac{1}{\\sqrt{1-x^2}}\\) and \\(-\\frac{1}{\\sqrt{1-x^2}}\\)"
    ],
    [
     "Derivatives of \\(\\tan^{-1}x\\) and \\(\\cot^{-1}x\\)?",
     "\\(\\frac{1}{1+x^2}\\) and \\(-\\frac{1}{1+x^2}\\)"
    ],
    [
     "Derivatives of \\(\\sec^{-1}x\\) and \\(\\csc^{-1}x\\)?",
     "\\(\\frac{1}{|x|\\sqrt{x^2-1}}\\) and \\(-\\frac{1}{|x|\\sqrt{x^2-1}}\\), for \\(|x|>1\\)"
    ],
    [
     "What does \\(\\sin^{-1}x\\) mean, and what does it not mean?",
     "It is \\(\\arcsin x\\), the angle whose sine is x. It is not \\(\\frac{1}{\\sin x}\\), which is \\(\\csc x\\)."
    ],
    [
     "Difference between the derivatives of \\(\\sin^2x\\) and \\(\\sin(x^2)\\)?",
     "\\((\\sin^2x)'=2\\sin x\\cos x\\), but \\((\\sin(x^2))'=2x\\cos(x^2)\\)."
    ],
    [
     "What is implicit differentiation?",
     "Differentiating both sides of an equation in x and y with respect to x, treating y as a function of x, without first solving for y."
    ],
    [
     "Differentiate \\(y^2\\) and \\(xy\\) with respect to x (implicit).",
     "\\((y^2)'=2y\\,y'\\) and \\((xy)'=y+x\\,y'\\)"
    ],
    [
     "Steps for the equation of a tangent line?",
     "(i) Find \\(y'\\). (ii) \\(m=y'\\) at \\((x_1,y_1)\\). (iii) \\(y-y_1=m(x-x_1)\\). If \\(y_1\\) is not given, get it from the original function."
    ],
    [
     "Which rule for \\(\\frac{4}{x^6}\\) or \\(\\frac{(x^3+4)^5}{8}\\)?",
     "Not the quotient rule: a number alone on top or bottom is a constant. Write \\(4x^{-6}\\) and \\(\\frac18(x^3+4)^5\\)."
    ],
    [
     "Three derivatives borrowed from Lecture 6 for the sheets: \\(e^x\\), \\(a^x\\), \\(\\ln x\\)?",
     "\\((e^x)'=e^x\\), \\((a^x)'=a^x\\ln a\\), \\((\\ln x)'=\\frac1x\\)"
    ]
   ],
   "qa": [
    [
     "Find the derivative of \\(y=\\frac{\\sin x\\cos x}{\\sin x-\\cos x}\\).",
     "Quotient rule. The top is itself a product.\nTop: \\((\\sin x\\cos x)'=\\cos^2x-\\sin^2x\\).\nBottom: \\((\\sin x-\\cos x)'=\\cos x+\\sin x\\).\nWith \\(s=\\sin x\\) and \\(c=\\cos x\\):\\[y'=\\frac{(c^2-s^2)(s-c)-sc(c+s)}{(s-c)^2}\\]Simplify: \\(c^2-s^2=-(s-c)(s+c)\\), so the numerator is \\(-(s+c)(s^2-sc+c^2)=-(s^3+c^3)\\).\\[y'=-\\frac{\\sin^3x+\\cos^3x}{(\\sin x-\\cos x)^2}\\]",
     "Sheet 3"
    ],
    [
     "Find the derivative of \\(y=\\frac{x\\ln x}{1-x^2}\\).",
     "Top, by the product rule: \\((x\\ln x)'=\\ln x+1\\).\nBottom: \\((1-x^2)'=-2x\\).\\[y'=\\frac{(\\ln x+1)(1-x^2)-x\\ln x\\,(-2x)}{(1-x^2)^2}\\]\\[=\\frac{1-x^2+(1+x^2)\\ln x}{(1-x^2)^2}\\]",
     "Sheet 1"
    ],
    [
     "Find the derivative of \\(y=\\frac{x^2\\ln x}{1-\\arctan x}\\).",
     "Top: \\((x^2\\ln x)'=2x\\ln x+x\\).\nBottom: \\((1-\\arctan x)'=-\\frac{1}{1+x^2}\\).\nThen \\(y'=\\frac{N}{(1-\\arctan x)^2}\\), where\\[N=(2x\\ln x+x)(1-\\arctan x)\\]\\[\\quad+\\frac{x^2\\ln x}{1+x^2}\\]The plus comes from minus times minus.",
     "Sheet 3"
    ],
    [
     "Find the derivatives of \\(y=5\\cot x+8\\arccos x\\) and \\(y=\\operatorname{arccot}x-2\\cot x\\).",
     "Term by term, from the tables.\\[y'=-5\\csc^2x-\\frac{8}{\\sqrt{1-x^2}}\\]\\[y'=-\\frac{1}{1+x^2}+2\\csc^2x\\]In the second one, \\(-2\\) times \\(-\\csc^2x\\) gives \\(+2\\csc^2x\\).",
     "Sheet 3"
    ],
    [
     "Find the derivative of \\(f(x)=x^5\\sqrt{x^3+2}\\).",
     "Product rule; the root needs the chain rule: \\((\\sqrt{x^3+2})'=\\frac{3x^2}{2\\sqrt{x^3+2}}\\).\\[f'(x)=5x^4\\sqrt{x^3+2}+\\frac{3x^7}{2\\sqrt{x^3+2}}\\]Common denominator:\\[=\\frac{10x^4(x^3+2)+3x^7}{2\\sqrt{x^3+2}}\\]\\[=\\frac{x^4(13x^3+20)}{2\\sqrt{x^3+2}}\\]",
     "Revision sheet (First rev)"
    ],
    [
     "Find the equation of the tangent for \\(x^2+y^2=25\\) at \\((3,4)\\).",
     "Differentiate both sides with respect to x:\\[2x+2y\\,y'=0\\]Put \\(x=3\\), \\(y=4\\): \\(6+8y'=0\\), so\\[m=y'=-\\frac68=-\\frac34\\]Equation:\\[y-4=-\\frac34(x-3)\\]or \\(y=-\\frac34x+\\frac{25}{4}\\).",
     "Lecture example (section)"
    ],
    [
     "Use the quotient rule to show that \\(\\frac{d}{dx}\\tan x=\\sec^2x=1+\\tan^2x\\).",
     "\\(\\tan x=\\frac{\\sin x}{\\cos x}\\), so\\[\\frac{\\cos x\\cdot\\cos x-\\sin x\\cdot(-\\sin x)}{\\cos^2x}\\]\\[=\\frac{\\cos^2x+\\sin^2x}{\\cos^2x}\\]Since \\(\\cos^2x+\\sin^2x=1\\), this is \\(\\frac{1}{\\cos^2x}=\\sec^2x\\). Dividing each term by \\(\\cos^2x\\) instead gives \\(1+\\tan^2x\\).",
     "Book example"
    ],
    [
     "Differentiate \\(\\cos^{-1}(3x^2)\\), \\((\\sec^{-1}x)^2\\) and \\(\\tan^{-1}(x^3)\\).",
     "All three use the chain rule.\n(a) \\(u=3x^2\\):\\[-\\frac{6x}{\\sqrt{1-9x^4}}\\]\n(b) The outside is the square:\\[\\frac{2\\sec^{-1}x}{|x|\\sqrt{x^2-1}}\\]\n(c) \\(u=x^3\\):\\[\\frac{3x^2}{1+x^6}\\]",
     "Revision sheet (First rev)"
    ],
    [
     "Find \\(y'\\) for the curve \\(x^3+y^3=6xy\\), then the tangent line at \\((3,3)\\).",
     "Check the point: \\(27+27=54\\) and \\(6\\cdot 9=54\\).\nDifferentiate; \\(6xy\\) needs the product rule:\\[3x^2+3y^2y'=6y+6x\\,y'\\]\\[y'(3y^2-6x)=6y-3x^2\\]\\[y'=\\frac{2y-x^2}{y^2-2x}\\]At \\((3,3)\\): \\(\\frac{6-9}{9-6}=-1\\).\nTangent: \\(y-3=-(x-3)\\), that is \\(y=-x+6\\)."
    ],
    [
     "Differentiate \\(y=x^2\\tan(3x)\\) and find the slope at \\(x=0\\).",
     "Product rule, with the chain rule for \\(\\tan(3x)\\): \\((\\tan 3x)'=3\\sec^2(3x)\\).\\[y'=2x\\tan(3x)+3x^2\\sec^2(3x)\\]At \\(x=0\\) both terms contain x as a factor, so the slope is 0."
    ]
   ],
   "quiz": [
    {
     "q": "Find the derivative of a function: \\(y=\\frac{1+x}{1-x}\\)",
     "o": [
      [
       "\\(-\\frac{2}{(1-x)^2}\\)",
       "The order in the numerator was reversed: it is (derivative of top)(bottom) first, then minus the other product."
      ],
      [
       "\\(-1\\)",
       "This divides the two derivatives, 1 over −1. The derivative of a quotient is not the quotient of the derivatives."
      ],
      [
       "\\(\\frac{2}{(1-x)^2}\\)",
       "Correct. The numerator is \\((1)(1-x)-(1+x)(-1)=1-x+1+x=2\\), over the bottom squared."
      ],
      [
       "\\(\\frac{-2x}{(1-x)^2}\\)",
       "This uses +1 as the derivative of the bottom. The derivative of \\(1-x\\) is −1, so the x terms cancel."
      ]
     ],
     "a": 2,
     "src": "Sheet 1"
    },
    {
     "q": "Find the derivative of a function: \\(y=\\frac{x}{\\tan x}\\)",
     "o": [
      [
       "\\(\\frac{\\tan x-x\\sec^2x}{\\tan^2x}\\)",
       "Correct. Top derivative 1 times \\(\\tan x\\), minus x times \\(\\sec^2x\\), over \\(\\tan^2x\\)."
      ],
      [
       "\\(\\frac{x\\sec^2x-\\tan x}{\\tan^2x}\\)",
       "The two terms of the numerator are in the wrong order, so the sign of the whole answer is reversed."
      ],
      [
       "\\(\\cos^2x\\)",
       "This is 1 divided by \\(\\sec^2x\\), the derivatives divided by each other, which is not the quotient rule."
      ],
      [
       "\\(\\frac{\\tan x+x\\sec^2x}{\\tan^2x}\\)",
       "A plus sign belongs to the product rule. The quotient rule has a minus between the two terms."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "Find the derivative of a function: \\(y=\\frac{x^2}{\\ln x}\\)",
     "o": [
      [
       "\\(2x^2\\)",
       "This divides \\(2x\\) by \\(\\frac1x\\), derivative over derivative. A quotient needs the full quotient rule."
      ],
      [
       "\\(\\frac{x-2x\\ln x}{\\ln^2x}\\)",
       "The order is reversed: it starts with the derivative of the bottom, so every sign is opposite."
      ],
      [
       "\\(\\frac{2x\\ln x-x^2}{\\ln^2x}\\)",
       "The derivative of \\(\\ln x\\) was taken as 1. It is \\(\\frac1x\\), and \\(x^2\\cdot\\frac1x=x\\), not \\(x^2\\)."
      ],
      [
       "\\(\\frac{2x\\ln x-x}{\\ln^2x}\\)",
       "Correct. \\(2x\\ln x-x^2\\cdot\\frac1x=2x\\ln x-x\\), all over the bottom squared, \\((\\ln x)^2\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "Find the derivative of a function: \\(y=3\\arcsin x-2\\arctan x\\)",
     "o": [
      [
       "\\(\\frac{3}{1+x^2}-\\frac{2}{\\sqrt{1-x^2}}\\)",
       "The two formulas are swapped: the root goes with arcsin, and \\(1+x^2\\) goes with arctan."
      ],
      [
       "\\(\\frac{3}{\\sqrt{1-x^2}}-\\frac{2}{1+x^2}\\)",
       "Correct. Each term keeps its number and uses its own formula from the table."
      ],
      [
       "\\(\\frac{3}{\\sqrt{1-x^2}}+\\frac{2}{1+x^2}\\)",
       "The derivative of \\(\\arctan x\\) is positive, so the −2 in front stays −2. This choice changes its sign."
      ],
      [
       "\\(-\\frac{3}{\\sqrt{1-x^2}}-\\frac{2}{1+x^2}\\)",
       "The first term here is the derivative of \\(3\\arccos x\\). For arcsin the sign is positive."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "Find the derivative of a function: \\(y=\\frac{x\\sin x}{\\cos x}\\)",
     "o": [
      [
       "\\(\\sec^2x\\)",
       "This multiplies the derivatives of x and \\(\\tan x\\), 1 times \\(\\sec^2x\\). The product rule has two terms."
      ],
      [
       "\\(\\tan x-x\\sec^2x\\)",
       "The function is x times \\(\\tan x\\), a product, so its two parts are added, not subtracted."
      ],
      [
       "\\(\\tan x+x\\sec^2x\\)",
       "Correct. \\(\\frac{\\sin x}{\\cos x}=\\tan x\\), so \\(y=x\\tan x\\) and the product rule gives these two terms."
      ],
      [
       "\\(x\\sec^2x\\)",
       "The first term of the product rule is missing: the derivative of x, which is 1, times \\(\\tan x\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "Compute the derivative of \\(\\tan^{-1}(x^3)\\).",
     "o": [
      [
       "\\(\\frac{3x^2}{1+x^6}\\)",
       "Correct. \\(\\frac{1}{1+u^2}\\) with \\(u=x^3\\) gives \\(1+x^6\\) below, times \\(u'=3x^2\\)."
      ],
      [
       "\\(\\frac{1}{1+x^6}\\)",
       "The chain rule is not finished: multiply by the derivative of the inside, \\(3x^2\\)."
      ],
      [
       "\\(\\frac{3x^2}{1+x^2}\\)",
       "The inside \\(x^3\\) must be squared in the denominator. Here only x was squared."
      ],
      [
       "\\(\\frac{3x^2}{1+x^5}\\)",
       "The powers were added. For a power of a power they multiply: \\((x^3)^2=x^6\\)."
      ]
     ],
     "a": 0,
     "src": "Revision sheet (First rev)"
    },
    {
     "q": "Compute the derivative of \\(\\cos^{-1}(3x^2)\\).",
     "o": [
      [
       "\\(\\frac{6x}{\\sqrt{1-9x^4}}\\)",
       "This is the derivative of \\(\\sin^{-1}(3x^2)\\). The inverse cosine has a minus sign."
      ],
      [
       "\\(-\\frac{6x}{\\sqrt{1-3x^4}}\\)",
       "The 3 was not squared: \\((3x^2)^2=9x^4\\), so the root must be \\(\\sqrt{1-9x^4}\\)."
      ],
      [
       "\\(-\\frac{1}{\\sqrt{1-9x^4}}\\)",
       "The derivative of the inside, \\(6x\\), is missing from the numerator."
      ],
      [
       "\\(-\\frac{6x}{\\sqrt{1-9x^4}}\\)",
       "Correct. \\(-\\frac{1}{\\sqrt{1-u^2}}\\) with the inside \\(u=3x^2\\), times the derivative of the inside, \\(u'=6x\\)."
      ]
     ],
     "a": 3,
     "src": "Revision sheet (First rev)"
    },
    {
     "q": "Find the derivative of \\(f(x)=\\frac{6}{\\sqrt{x^2+4}}\\).",
     "o": [
      [
       "\\(\\frac{6x}{(x^2+4)^{3/2}}\\)",
       "The minus sign from the power \\(-\\frac12\\) is lost. The function gets smaller as x grows, so for positive x the slope is negative."
      ],
      [
       "\\(\\frac{-6x}{(x^2+4)^{3/2}}\\)",
       "Correct. Write it with the power \\(-\\frac12\\), then \\(6\\cdot(-\\frac12)(x^2+4)^{-3/2}\\cdot 2x=-6x(x^2+4)^{-3/2}\\)."
      ],
      [
       "\\(\\frac{-3}{(x^2+4)^{3/2}}\\)",
       "The derivative of the inside, \\(2x\\), was not multiplied in. That is the chain rule step."
      ],
      [
       "\\(\\frac{-6x}{\\sqrt{x^2+4}}\\)",
       "The power was not reduced by 1: \\(-\\frac12-1=-\\frac32\\), so the denominator needs the power \\(\\frac32\\)."
      ]
     ],
     "a": 1,
     "src": "Revision sheet (First rev)"
    },
    {
     "q": "Differentiate \\(w(z)=\\frac{3z+9}{2-z}\\).",
     "o": [
      [
       "\\(-3\\)",
       "This is 3 divided by −1, the derivative of the top over the derivative of the bottom. That is not the rule."
      ],
      [
       "\\(\\frac{-6z-3}{(2-z)^2}\\)",
       "The derivative of \\(2-z\\) is −1. Losing that minus gives \\(6-3z-3z-9\\) instead of \\(6-3z+3z+9\\)."
      ],
      [
       "\\(\\frac{15}{(2-z)^2}\\)",
       "Correct. \\(3(2-z)-(-1)(3z+9)=6-3z+3z+9=15\\), all over the bottom squared, \\((2-z)^2\\)."
      ],
      [
       "\\(\\frac{-15}{(2-z)^2}\\)",
       "The numerator was started from the derivative of the bottom, so the sign is reversed."
      ]
     ],
     "a": 2,
     "src": "Book example"
    },
    {
     "q": "Differentiate \\(y=(x^3+x-1)^5\\).",
     "o": [
      [
       "\\(5(x^3+x-1)^4(3x^2+1)\\)",
       "Correct. With \\(u=x^3+x-1\\): \\(5u^4\\) times the derivative of the inside, \\(u'=3x^2+1\\)."
      ],
      [
       "\\(5(x^3+x-1)^4\\)",
       "Only the outside was differentiated. The factor \\(3x^2+1\\), the derivative of the inside, is missing."
      ],
      [
       "\\(5(3x^2+1)^4\\)",
       "The inside must stay unchanged in the power; its derivative is a separate factor outside."
      ],
      [
       "\\(15x^2(x^3+x-1)^4\\)",
       "The derivative of the inside was taken as \\(3x^2\\) only. The term x also gives 1."
      ]
     ],
     "a": 0,
     "src": "Book example"
    },
    {
     "q": "Differentiate \\(\\cos(x^2+1)\\).",
     "o": [
      [
       "\\(-\\sin(x^2+1)\\)",
       "The derivative of the angle, \\(2x\\), is missing. The chain rule needs it as a factor."
      ],
      [
       "\\(-2x\\sin(x^2+1)\\)",
       "Correct. The outside gives \\(-\\sin(x^2+1)\\) with the angle unchanged, times \\(2x\\)."
      ],
      [
       "\\(2x\\sin(x^2+1)\\)",
       "The sign is wrong: the derivative of cosine is minus sine, while the derivative of sine is plus cosine."
      ],
      [
       "\\(-\\sin(2x)\\)",
       "The angle was differentiated inside the function. It must stay \\(x^2+1\\), and \\(2x\\) comes outside."
      ]
     ],
     "a": 1,
     "src": "Book exercise"
    },
    {
     "q": "Find equation of tangent for \\(y=\\sqrt{x^2+16}\\) at \\(x=3\\).",
     "o": [
      [
       "\\(y-3=\\frac35(x-5)\\)",
       "The point is \\((3,5)\\), so 3 goes with x and 5 goes with y. Here they are swapped."
      ],
      [
       "\\(y-5=\\frac{1}{10}(x-3)\\)",
       "The slope \\(\\frac{1}{2\\sqrt{25}}=\\frac1{10}\\) forgets the derivative of the inside, \\(2x=6\\)."
      ],
      [
       "\\(y-5=\\frac53(x-3)\\)",
       "The slope is upside down: \\(y'=\\frac{x}{\\sqrt{x^2+16}}=\\frac35\\) at the point, not \\(\\frac53\\)."
      ],
      [
       "\\(y-5=\\frac35(x-3)\\)",
       "Correct. \\(y_1=\\sqrt{25}=5\\) and \\(m=\\frac{3}{\\sqrt{25}}=\\frac35\\), then the point-slope form."
      ]
     ],
     "a": 3,
     "src": "Lecture example (section)"
    },
    {
     "q": "The equation of the tangent for \\(x^2+y^2=25\\) at \\((3,4)\\) is",
     "o": [
      [
       "\\(y-4=-\\frac34(x-3)\\)",
       "Correct. \\(2x+2y\\,y'=0\\) gives \\(6+8y'=0\\), so the slope is \\(m=-\\frac34\\) and the point is \\((3,4)\\)."
      ],
      [
       "\\(y-4=\\frac34(x-3)\\)",
       "The sign is lost: moving \\(2x\\) to the other side makes it negative, \\(y'=-\\frac xy\\)."
      ],
      [
       "\\(y-4=-\\frac43(x-3)\\)",
       "This uses \\(-\\frac yx\\). Dividing \\(-2x\\) by \\(2y\\) gives \\(-\\frac xy\\), which is \\(-\\frac34\\) at this point."
      ],
      [
       "\\(y-4=\\frac43(x-3)\\)",
       "This is the normal line, perpendicular to the tangent: its slope is \\(-\\frac1m\\)."
      ]
     ],
     "a": 0,
     "src": "Lecture example (section)"
    },
    {
     "q": "If \\(f(x)=(x^2+1)(x^3-2x)\\), then \\(f'(2)=\\)",
     "o": [
      [
       "40",
       "This is \\(f'g'=4\\cdot 10\\), the product of the two derivatives. The product rule has two terms."
      ],
      [
       "66",
       "Correct. The product rule gives \\(2x(x^3-2x)+(x^2+1)(3x^2-2)\\) at 2 is \\(4\\cdot 4+5\\cdot 10=66\\)."
      ],
      [
       "50",
       "Only the second term \\((x^2+1)(3x^2-2)=5\\cdot 10\\) was counted. The first term \\(4\\cdot 4=16\\) is missing."
      ],
      [
       "34",
       "This is \\(50-16\\). The minus sign belongs to the quotient rule; in a product the terms are added."
      ]
     ],
     "a": 1
    },
    {
     "q": "The slope of the curve \\(y=\\frac{x}{x^2+3}\\) at \\(x=1\\) is",
     "o": [
      [
       "\\(\\frac18\\)",
       "Correct. \\(y'=\\frac{(x^2+3)-2x^2}{(x^2+3)^2}=\\frac{3-x^2}{(x^2+3)^2}\\), which at \\(x=1\\) is \\(\\frac{2}{16}=\\frac18\\) by the quotient rule."
      ],
      [
       "\\(-\\frac18\\)",
       "The numerator was written in the reverse order, \\(x\\cdot 2x\\) first, so the sign changed."
      ],
      [
       "\\(\\frac12\\)",
       "This is \\(\\frac{1}{2x}\\) at 1 (derivative over derivative), or the right numerator 2 over 4 without squaring the bottom."
      ],
      [
       "\\(\\frac38\\)",
       "This adds the two parts, \\(\\frac{4+2}{16}\\). In the quotient rule the second part is subtracted."
      ]
     ],
     "a": 0
    },
    {
     "q": "\\(h(x)=f(g(x))\\) and \\(g(2)=3\\), \\(g'(2)=5\\), \\(f'(2)=7\\), \\(f'(3)=4\\). Then \\(h'(2)=\\)",
     "o": [
      [
       "35",
       "This uses \\(f'(2)\\cdot g'(2)=7\\cdot 5\\). The outside derivative must be taken at \\(g(2)=3\\), not at 2."
      ],
      [
       "12",
       "This is \\(f'(3)\\cdot g(2)=4\\cdot 3\\). The second factor must be \\(g'(2)=5\\), not \\(g(2)\\)."
      ],
      [
       "9",
       "This adds \\(4+5\\). The chain rule multiplies the two derivatives, it does not add them."
      ],
      [
       "20",
       "Correct. The outside is taken at \\(g(2)=3\\): \\(h'(2)=f'(g(2))\\cdot g'(2)=f'(3)\\cdot 5=4\\cdot 5=20\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "For the curve \\(x^2y+y^3=10\\), the slope at the point \\((1,2)\\) is",
     "o": [
      [
       "\\(-\\frac13\\)",
       "This drops the term \\(x^2y'\\): the product \\(x^2y\\) gives two terms, \\(2xy+x^2y'\\)."
      ],
      [
       "\\(\\frac{4}{13}\\)",
       "The sign is wrong: \\(4+13y'=0\\) gives a negative slope."
      ],
      [
       "\\(-\\frac{4}{13}\\)",
       "Correct. Differentiating both sides gives \\(2xy+x^2y'+3y^2y'=0\\); at \\((1,2)\\): \\(4+y'+12y'=0\\)."
      ],
      [
       "\\(-\\frac{2}{13}\\)",
       "The y was lost from the first term: the derivative of \\(x^2\\) times y is \\(2xy=4\\), not \\(2x=2\\)."
      ]
     ],
     "a": 2
    },
    {
     "q": "The derivative of \\(\\sin^2x\\) is \\(\\cos^2x\\).",
     "o": [
      [
       "True",
       "At \\(x=0\\) the function \\(\\sin^2x\\) has its lowest point, so the slope is 0, but \\(\\cos^2 0=1\\)."
      ],
      [
       "False",
       "Correct. The outside is a square, so by the chain rule it is \\(2\\sin x\\cos x\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "The derivative of \\(\\tan x\\) can be written as \\(1+\\tan^2x\\).",
     "o": [
      [
       "True",
       "Correct. \\(\\frac{\\cos^2x+\\sin^2x}{\\cos^2x}\\) can be split into \\(1+\\tan^2x\\), which equals \\(\\sec^2x\\)."
      ],
      [
       "False",
       "It is true: \\(\\sec^2x\\) and \\(1+\\tan^2x\\) are the same thing, and the book gives both forms."
      ]
     ],
     "a": 0
    },
    {
     "q": "The derivative of \\(f(x)=\\frac{x}{x+1}\\) is",
     "o": [
      [
       "\\(\\frac{1}{(x+1)^2}\\)",
       "Correct. Quotient rule: \\(\\frac{(1)(x+1)-(x)(1)}{(x+1)^2}=\\frac{1}{(x+1)^2}\\). (L4, Quotient Rule)"
      ],
      [
       "\\(x+1\\)",
       "This is only the denominator of the function. Test at \\(x=1\\): the true derivative is \\(0.25\\), but this option gives \\(2\\)."
      ],
      [
       "\\(2x\\)",
       "Test at \\(x=1\\): the true derivative is \\(0.25\\), but this option gives \\(2\\)."
      ],
      [
       "\\(4x\\)",
       "Test at \\(x=1\\): the true derivative is \\(0.25\\), but this option gives \\(4\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The derivative of function \\(f(x)=(6x^3-x)(10-20x)\\) is \\(18x+1\\).",
     "o": [
      [
       "True",
       "At \\(x=0\\) the true derivative is −10, but \\(18x+1\\) gives 1. The function has degree 4, so its derivative has degree 3."
      ],
      [
       "False",
       "Correct. False. Product rule: \\((18x^2-1)(10-20x)+(6x^3-x)(-20)=-480x^3+180x^2+40x-10\\). (L4, Product Rule; solved in the First rev)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The derivative of function \\(f(x)=2\\sqrt x-3\\sin x\\) is",
     "o": [
      [
       "\\(\\frac{1}{\\sqrt x}-3\\cos x\\)",
       "Correct. \\(2\\cdot\\frac{1}{2\\sqrt x}=\\frac{1}{\\sqrt x}\\), and the derivative of \\(\\sin x\\) is \\(\\cos x\\). (L4, Derivative of Trigonometric Functions)"
      ],
      [
       "\\(\\sin x\\)",
       "The sine must turn into a cosine. Test at \\(x=1\\): the true derivative is \\(-0.621\\), but this option gives \\(0.841\\)."
      ],
      [
       "\\(\\cos x\\)",
       "The factor −3 and the term \\(2\\sqrt x\\) are lost. Test at \\(x=1\\): the true derivative is \\(-0.621\\), but this option gives \\(0.54\\)."
      ],
      [
       "\\(\\sin 2x\\)",
       "Test at \\(x=1\\): the true derivative is \\(-0.621\\), but this option gives \\(0.909\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "The slope of the tangent line to the curve given by \\(f(x)=3\\cos x+4x\\) at \\(x=\\frac{\\pi}{2}\\)",
     "o": [
      [
       "-4",
       "−4 has the wrong sign for the derivative of \\(4x\\) and ignores the cosine term."
      ],
      [
       "-3",
       "−3 is the derivative of \\(3\\cos x\\) alone at this point; the +4 from \\(4x\\) is missing."
      ],
      [
       "-1",
       "−1 is \\(3-4\\): both signs are reversed. The right sum is \\(-3+4=+1\\)."
      ],
      [
       "1",
       "Correct. \\(f'(x)=-3\\sin x+4\\), and \\(\\sin\\frac{\\pi}{2}=1\\), so the slope is \\(-3+4=1\\). (L4, Derivative of Trigonometric Functions)"
      ]
     ],
     "a": 3,
     "src": "Exam 2021/22"
    },
    {
     "q": "The slope of the tangent line to the curve given by \\(f(x)=3\\sin^{-1}x-4x\\) at \\(x=0\\)",
     "o": [
      [
       "-4",
       "−4 is only the derivative of \\(-4x\\); the term \\(3\\sin^{-1}x\\) adds 3 at \\(x=0\\)."
      ],
      [
       "-3",
       "−3 would be the derivative of \\(3\\cos^{-1}x\\) at 0; the inverse sine gives +3."
      ],
      [
       "7",
       "Correct. <b>No choice is correct for the function as printed.</b> \\(f'(x)=\\frac{3}{\\sqrt{1-x^2}}-4\\), so \\(f'(0)=3-4=-1\\), and −1 is not listed. Choice c is marked only because \\(3+4=7\\) is the slope if the sign was meant to be \\(+4x\\), as in the next question. In an exam, write the working and the value −1. (L4, derivatives of inverse trigonometric functions)"
      ],
      [
       "5",
       "No combination of the two slopes 3 and 4 gives 5: \\(3-4=-1\\) and \\(3+4=7\\)."
      ]
     ],
     "a": 2,
     "src": "Exam 2021/22"
    },
    {
     "q": "The slope of the tangent line to the curve given by \\(f(x)=3\\cos^{-1}x+4x\\) at \\(x=0\\) is",
     "o": [
      [
       "-4",
       "−4 has the wrong sign: the derivative of \\(+4x\\) is +4, and the −3 is missing."
      ],
      [
       "-3",
       "−3 is the inverse cosine part only; the +4 from \\(4x\\) was forgotten."
      ],
      [
       "-1",
       "−1 is \\(3-4\\): both signs are reversed. The right sum is \\(-3+4\\)."
      ],
      [
       "1",
       "Correct. \\(f'(x)=\\frac{-3}{\\sqrt{1-x^2}}+4\\), so \\(f'(0)=-3+4=1\\). (L4, derivatives of inverse trigonometric functions; First rev)"
      ]
     ],
     "a": 3,
     "src": "Exam 2021/22, Exam 2017/18"
    },
    {
     "q": "The slope of the tangent line to the curve: \\(x+y=xy\\), at the point (2, 2) is −2",
     "o": [
      [
       "True",
       "Put −2 back: \\(1+y'=-1\\) but \\(y+xy'=2-4=-2\\), so the two sides are not equal."
      ],
      [
       "False",
       "Correct. False. \\(1+y'=y+xy'\\), so \\(y'=\\frac{y-1}{1-x}\\), and at (2, 2) it is \\(\\frac{1}{-1}=-1\\). (L4, Implicit differentiation)"
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "The slope of the tangent line to the curve given by \\(f(x)=3\\cos x+4x\\) at \\(x=\\frac{\\pi}{2}\\) is",
     "o": [
      [
       "−4",
       "The derivative of \\(+4x\\) is +4, not −4, and the sine part −3 is missing."
      ],
      [
       "−3",
       "−3 is only the cosine part; adding the 4 from \\(4x\\) gives 1."
      ],
      [
       "−1",
       "It takes \\(3-4\\); the derivative of cosine is <b>minus</b> sine, so it is \\(-3+4\\)."
      ],
      [
       "1",
       "Correct. \\(f'(x)=-3\\sin x+4\\); at \\(\\frac{\\pi}{2}\\) it is \\(-3+4=1\\). (L4, Derivative of Trigonometric Functions)"
      ]
     ],
     "a": 3,
     "src": "Exam 2018/19"
    }
   ]
  },
  {
   "n": 5,
   "title": "Applications of the Derivative",
   "notes": [
    {
     "h": "Increasing and decreasing functions, and the first derivative rule",
     "pts": [
      "<b>Increasing:</b> \\(f(x)\\) is increasing in an interval if the graph continuously <b>rises</b> as x goes from left to right through the interval. That is, whenever \\(x_1\\lt x_2\\) in the interval, \\(f(x_1)\\lt f(x_2)\\).",
      "<b>Decreasing:</b> \\(f(x)\\) is decreasing in an interval if the graph continuously <b>falls</b> as x goes from left to right. That is, whenever \\(x_1\\lt x_2\\) in the interval, \\(f(x_1)\\gt f(x_2)\\).",
      "<b>At a point:</b> f is increasing (decreasing) at \\(x=c\\) if it is increasing (decreasing) in some open interval that contains c. The slides show that the sign of y does not matter: a graph below the x-axis is increasing when its values become <b>less negative</b>, and decreasing when they become <b>more negative</b>.",
      "<b>First Derivative Rule:</b> \\[f'(a)\\gt 0\\ \\Rightarrow\\ f\\text{ is increasing at }a\\] \\[f'(a)\\lt 0\\ \\Rightarrow\\ f\\text{ is decreasing at }a\\] The reason: \\(f'(a)\\) is the slope of the tangent line. Positive slope goes up, negative slope goes down. The book adds: if \\(f'(x)=0\\) on a whole interval, f is <b>constant</b> there.",
      "<b>Lecture example, sketch from properties:</b> \\(f(-1)=0\\); \\(f'(x)\\lt 0\\) for \\(x\\lt -1\\); \\(f'(-1)=0\\); \\(f'(x)\\gt 0\\) for \\(x\\gt -1\\). The graph must pass through \\((-1,0)\\), fall on its left, rise on its right, and have zero slope at that point. So it is a U shape that touches the x-axis at \\((-1,0)\\); \\(y=(x+1)^2\\) is one such function ‡.",
      "<b>Common mistake:</b> to know if f increases, look at the sign of \\(f'\\), not at the sign of f. For example \\(f(x)=x^2+4x-21\\) has \\(f(0)=-21\\) (negative) but \\(f'(0)=4\\) (positive), so it is increasing at 0."
     ]
    },
    {
     "h": "Critical values, and local and absolute maxima and minima",
     "pts": [
      "<b>Critical value:</b> a number a in the domain of f such that \\(f'(a)=0\\). The <b>critical point</b> is \\((a,f(a))\\). The course book adds a second case: \\(f'(a)\\) <b>does not exist</b> while \\(f(a)\\) is defined (a sharp corner or a vertical tangent).",
      "<b>Relative (local) maximum point:</b> a point where the graph changes from increasing to decreasing. <b>Relative (local) minimum point:</b> a point where it changes from decreasing to increasing. \"Extremum\" (plural extrema) means a maximum or a minimum.",
      "<b>Absolute (global) maximum value:</b> the largest value that f takes on its <b>whole domain</b>. <b>Absolute minimum value:</b> the smallest one. The slide's first graph has max. value 5 at \\((2,5)\\) and min. value 1 at \\((4,1)\\); its second graph has min. value 2 at the end point \\((0,2)\\) and <b>no max. value</b>, because it keeps rising.",
      "<b>Slide 25 example:</b> the graph has slope 0 at \\(x=-2\\) (local maximum) and at \\(x=0\\) (local minimum). The slide writes \"x = −2 and x = −2\"; the second one must be \\(x=0\\) ‡.",
      "<b>A critical value is only a candidate.</b> \\(f'(a)=0\\) does not promise a maximum or a minimum. For \\(y=x^3\\), \\(f'(0)=0\\) but the graph rises before and after 0. The section calls such a point a <b>saddle point</b>.",
      "<b>Value or place?</b> \"Maximum at x =\" asks for x. \"Maximum <b>value</b>\" asks for \\(y=f(x)\\). \"Maximum <b>point</b>\" asks for \\((x,y)\\). Always get y from the <b>original</b> f, never from \\(f'\\).",
      "<b>Book exercise 1 (graph with points A to H, x from −5 to 5):</b> the answers are in the table. An <b>endpoint</b> can be a relative extremum too: A is one because the function heads down after it. The book notes that some people dispute this, because there are no points on both sides of A. The lecture <b>does</b> count endpoints as local extrema.",
      "<b>Book exercise 2 (a second graph, x from −5 to 5, asymptote between D and G):</b> A(−5) endpoint, maximum; B(−4) critical, minimum; C(−1.5) critical, maximum; D(−1) critical because of the jump, minimum; E(0) critical, maximum (increases up to E, then decreases); F neither, the function goes to infinity (the text prints x = 3, but the figure draws this asymptote at x = 2 ‡); G(3.4) critical, minimum; H(4.2) neither, no extremum, it increases before and after; I(5) neither, the interval is open there so f is not defined."
     ],
     "table": [
      [
       "Point",
       "Type",
       "Reason",
       "Extremum"
      ],
      [
       "A, x = −5",
       "endpoint",
       "first point of the graph",
       "relative maximum"
      ],
      [
       "B, x = −3.5",
       "critical",
       "\\(f'=0\\)",
       "relative minimum"
      ],
      [
       "C, x = −2.7",
       "critical",
       "vertical tangent, \\(f'\\) does not exist",
       "none: rises before and after"
      ],
      [
       "D, x = −2",
       "critical",
       "\\(f'=0\\)",
       "relative maximum"
      ],
      [
       "E, x = 0.5",
       "critical",
       "sharp corner, \\(f'\\) does not exist",
       "relative minimum"
      ],
      [
       "F, x = 3",
       "critical",
       "\\(f'=0\\)",
       "relative maximum"
      ],
      [
       "G, x = 4",
       "neither",
       "hole: f is not defined",
       "none"
      ],
      [
       "H, x = 5",
       "endpoint",
       "the function heads up to it",
       "relative maximum"
      ]
     ],
     "fig": [
      "ca-points"
     ],
     "figAt": {
      "ca-points": 7
     },
     "figH": {
      "ca-points": "Tap a point: critical, endpoint or nothing?"
     }
    },
    {
     "h": "Method 1: intervals of increase and decrease, and the first derivative test",
     "pts": [
      "<b>First Derivative Test.</b> Suppose \\(f'(a)=0\\). (a) If \\(f'\\) changes from <b>positive to negative</b> at a, f has a <b>local maximum</b> at a. (b) If \\(f'\\) changes from <b>negative to positive</b>, f has a <b>local minimum</b> at a. (c) If \\(f'\\) does <b>not change sign</b>, f has <b>no local extremum</b> at a.",
      "<b>The method, same 5 steps every time:</b><br>(1) Find \\(f'(x)\\) and <b>factor</b> it.<br>(2) Solve \\(f'(x)=0\\): the critical values.<br>(3) Put them on the number line; they cut it into intervals.<br>(4) Test one number from each interval in \\(f'\\) and write + or −.<br>(5) + is increasing, − is decreasing; decide max or min where the sign changes, and get y from f.",
      "<b>Lecture example</b> (also in the First rev). Find the local maximum and minimum points of \\[f(x)=6x^3+\\tfrac32x^2-3x+3\\] <b>Steps 1 and 2:</b> \\[f'(x)=18x^2+3x-3\\] \\[=(9x-3)(2x+1)=0\\] \\[x=\\tfrac13,\\qquad x=-\\tfrac12\\]",
      "<b>The y values,</b> from the original f: \\[f\\left(\\tfrac13\\right)=\\tfrac{6}{27}+\\tfrac{3}{18}-1+3=\\tfrac{43}{18}\\] \\[f\\left(-\\tfrac12\\right)=-\\tfrac68+\\tfrac38+\\tfrac32+3=\\tfrac{33}{8}\\]",
      "<b>Steps 3 and 4, the sign chart</b> is in the table. Find the sign of each factor, then multiply: \\((+)(+)=+\\), \\((+)(-)=-\\), \\((-)(+)=-\\), \\((-)(-)=+\\). Check with numbers: \\(f'(-1)=12\\), \\(f'(0)=-3\\), \\(f'(1)=18\\).",
      "<b>Step 5, the answer:</b> increasing on \\(\\left(-\\infty,-\\frac12\\right)\\) and \\(\\left(\\frac13,\\infty\\right)\\); decreasing on \\(\\left(-\\frac12,\\frac13\\right)\\). Local maximum at \\(\\left(-\\frac12,\\frac{33}{8}\\right)\\); local minimum at \\(\\left(\\frac13,\\frac{43}{18}\\right)\\).",
      "<b>The slide's note:</b> if two consecutive intervals do <b>not</b> alternate between \"increasing\" and \"decreasing\", there is no relative maximum or minimum at the x that separates them.",
      "<b>Warning:</b> do not assume the signs always go +, −, +. Test every interval. A squared factor such as \\(x^2\\) never changes sign, and a negative leading coefficient turns the pattern into −, +, −."
     ],
     "table": [
      [
       "Interval",
       "\\(x\\lt -\\frac12\\)",
       "\\(-\\frac12\\lt x\\lt\\frac13\\)",
       "\\(x\\gt\\frac13\\)"
      ],
      [
       "\\(9x-3\\)",
       "−",
       "−",
       "+"
      ],
      [
       "\\(2x+1\\)",
       "−",
       "+",
       "+"
      ],
      [
       "\\(f'(x)\\)",
       "+",
       "−",
       "+"
      ],
      [
       "f",
       "increasing ↗",
       "decreasing ↘",
       "increasing ↗"
      ],
      [
       "At the right end",
       "local max at \\(-\\frac12\\)",
       "local min at \\(\\frac13\\)",
       "none"
      ]
     ],
     "fig": [
      "ca-signchart"
     ],
     "figAt": {
      "ca-signchart": 5
     },
     "figH": {
      "ca-signchart": "The sign chart, built step by step"
     }
    },
    {
     "h": "Book exercises: four functions with the first derivative test",
     "pts": [
      "<b>a) \\(f(x)=x^2+4x-21\\).</b> \\[f'(x)=2x+4=0\\ \\Rightarrow\\ x=-2\\] Test: \\(f'(-3)=-2\\), \\(f'(-1)=2\\) (the book also uses \\(f'(0)=4\\)). Decreasing on \\((-\\infty,-2)\\), increasing on \\((-2,\\infty)\\). \\[f(-2)=4-8-21=-25\\] <b>Relative minimum</b> at \\((-2,-25)\\).",
      "<b>b) \\(f(x)=5x+4\\).</b> \\(f'(x)=5\\) is never zero, so there is <b>no critical number</b> and only one interval, \\((-\\infty,\\infty)\\). Since 5 is positive, f increases for all x and has no extremum.",
      "<b>c) \\(f(x)=2x^3+3x^2-36x\\).</b> \\[f'(x)=6x^2+6x-36\\] \\[=6(x+3)(x-2)=0\\] Critical numbers −3 and 2, so three intervals. Test: \\(f'(-5)=84\\), \\(f'(0)=-36\\), \\(f'(3)=36\\).",
      "<b>c, answer:</b> increasing on \\((-\\infty,-3)\\) and \\((2,\\infty)\\), decreasing on \\((-3,2)\\). \\[f(-3)=-54+27+108=81\\] \\[f(2)=16+12-72=-44\\] <b>Relative maximum</b> \\((-3,81)\\), <b>relative minimum</b> \\((2,-44)\\). The book prints the middle interval as (−3, −2) and the last as (3, ∞) in its text; its own table has the right ones, (−3, 2) and (2, ∞) ‡.",
      "<b>d) \\(f(x)=3x^3-2x^4\\).</b> \\[f'(x)=9x^2-8x^3\\] \\[=9x^2\\left(1-\\tfrac89x\\right)=0\\] \\[x=0,\\qquad x=\\tfrac98\\] Test: \\(f'(-1)=17\\), \\(f'(1)=1\\), \\(f'(2)=-28\\). Signs: +, +, −.",
      "<b>d, answer:</b> at \\(x=0\\) the sign goes positive to positive: <b>not a relative extremum</b>, the point is \\((0,0)\\). At \\(x=\\frac98\\) it goes positive to negative: <b>relative maximum</b>. \\[f\\left(\\tfrac98\\right)=3\\left(\\tfrac98\\right)^3-2\\left(\\tfrac98\\right)^4=\\tfrac{2187}{2048}\\] So the point is \\(\\left(\\frac98,\\frac{2187}{2048}\\right)\\approx(1.125,\\ 1.07)\\). There is no relative minimum. (The book's text says \"over (0, 8/9)\"; the critical number is 9/8 ‡.)"
     ],
     "table": [
      [
       "Function",
       "Signs of \\(f'\\)",
       "Result"
      ],
      [
       "\\(x^2+4x-21\\)",
       "−, +",
       "min \\((-2,-25)\\)"
      ],
      [
       "\\(5x+4\\)",
       "+",
       "no extremum"
      ],
      [
       "\\(2x^3+3x^2-36x\\)",
       "+, −, +",
       "max \\((-3,81)\\), min \\((2,-44)\\)"
      ],
      [
       "\\(3x^3-2x^4\\)",
       "+, +, −",
       "max at \\(x=\\frac98\\), nothing at 0"
      ]
     ]
    },
    {
     "h": "Method 2: concavity, the second derivative rule and inflection points",
     "pts": [
      "<b>Concave up at \\(x=a\\):</b> there is an open interval containing a in which the graph lies <b>above its tangent line</b>. Equivalently, the <b>slope increases</b> as we move from left to right through \\((a,f(a))\\). The shape is a cup, ∪.",
      "<b>Concave down at \\(x=a\\):</b> the graph lies <b>below its tangent line</b> in an open interval containing a. Equivalently, the <b>slope decreases</b> from left to right. The shape is a cap, ∩.",
      "<b>Second Derivative Rule:</b> \\[f''(a)\\gt 0\\ \\Rightarrow\\ \\text{concave up at }a\\] \\[f''(a)\\lt 0\\ \\Rightarrow\\ \\text{concave down at }a\\]",
      "<b>Inflection point:</b> a point on the graph where f is <b>continuous</b> and the graph changes from concave up to concave down, or vice versa. There the graph <b>crosses its tangent line</b>. The slide adds: it is not where the graph changes from increasing to decreasing, but where it changes its concavity.",
      "<b>The method:</b><br>(1) Find \\(f''(x)\\).<br>(2) Solve \\(f''(x)=0\\): the <b>possible</b> inflection points.<br>(3) Test one number from each interval in \\(f''\\).<br>(4) + is concave up, − is concave down.<br>(5) If the sign <b>changes</b> at b, then \\((b,f(b))\\) is an inflection point.",
      "<b>Quick example:</b> \\(f(x)=x^3-12x+5\\). \\[f'(x)=3x^2-12,\\quad f''(x)=6x=0\\] \\[x=0\\] \\(f''(-1)=-6\\), \\(f''(1)=6\\). Concave down on \\((-\\infty,0)\\), concave up on \\((0,\\infty)\\), inflection point \\((0,5)\\).",
      "<b>Warning:</b> \\(f''(b)=0\\) alone is not enough. For \\(f(x)=x^4\\), \\(f''(x)=12x^2\\) is 0 at 0 but positive on both sides, so there is <b>no</b> inflection point.",
      "<b>The table shows the four scenarios</b> of slide 18: \\(f'\\) tells you up or down, \\(f''\\) tells you which way it bends.",
      "<b>Lecture example, sketch from properties:</b> f is defined only for \\(x\\ge 0\\); \\((0,0)\\) and \\((5,6)\\) are on the graph; \\(f'(x)\\gt 0\\) for \\(x\\ge 0\\); \\(f''(x)\\lt 0\\) for \\(x\\lt 5\\), \\(f''(5)=0\\), \\(f''(x)\\gt 0\\) for \\(x\\gt 5\\). So the curve starts at \\((0,0)\\), rises everywhere, bends down (∩) until \\((5,6)\\), then bends up (∪). \\((5,6)\\) is an inflection point and there is no maximum or minimum there."
     ],
     "table": [
      [
       "\\(f'(a)\\)",
       "\\(f''(a)\\)",
       "f at a",
       "Shape"
      ],
      [
       "positive",
       "positive",
       "increasing, concave up",
       "rises, steeper and steeper"
      ],
      [
       "positive",
       "negative",
       "increasing, concave down",
       "rises, flatter and flatter"
      ],
      [
       "negative",
       "positive",
       "decreasing, concave up",
       "falls, flatter and flatter"
      ],
      [
       "negative",
       "negative",
       "decreasing, concave down",
       "falls, steeper and steeper"
      ]
     ],
     "fig": [
      "ca-bend"
     ],
     "figAt": {
      "ca-bend": 7
     },
     "figH": {
      "ca-bend": "Four ways to go: up or down, ∪ or ∩"
     }
    },
    {
     "h": "Method 3: the second derivative test, and reading graphs of f' and f''",
     "pts": [
      "<b>Second Derivative Test:</b> (a) if \\(f'(a)=0\\) and \\(f''(a)\\lt 0\\), f has a <b>local maximum</b> at a. (b) If \\(f'(a)=0\\) and \\(f''(a)\\gt 0\\), f has a <b>local minimum</b> at a.",
      "<b>If \\(f''(a)=0\\)</b> the test tells you <b>nothing</b>. Go back to the first derivative test and look at the sign of \\(f'\\) on both sides.",
      "<b>Lecture example:</b> \\(f(x)=x^3+6x^2+9x\\). \\[f'(x)=3x^2+12x+9\\] \\[=(3x+9)(x+1)=0\\] \\[x=-3,\\qquad x=-1\\] \\[f''(x)=6x+12\\]",
      "<b>Test each one:</b> \\[f''(-3)=-18+12=-6\\lt 0\\] so a local <b>maximum</b>, and \\(f(-3)=-27+54-27=0\\). \\[f''(-1)=-6+12=6\\gt 0\\] so a local <b>minimum</b>, and \\(f(-1)=-1+6-9=-4\\). The points are \\((-3,0)\\) and \\((-1,-4)\\). The concavity also changes at \\(x=-2\\): inflection point \\((-2,-2)\\) ‡.",
      "<b>What each function tells you (slide 46):</b> \\(f(x)\\) gives information about <b>where</b> things are on a graph, \\(f'(x)\\) about <b>slope</b>, \\(f''(x)\\) about <b>concavity</b>.",
      "<b>Lecture example, reading graphs:</b> why does f have a relative minimum at \\(x=10\\)? The graph of \\(f'\\) crosses the x-axis at 10, so \\(f'(10)=0\\): the slope of f is 0 there. The graph of \\(f''\\) is <b>above</b> the x-axis at 10, so \\(f''(10)\\gt 0\\): f is concave up. Slope 0 and concave up means a relative minimum.",
      "<b>Lecture example, the drug:</b> \\(f(t)\\) is the amount of a drug in the blood after t hours. The figure shows \\(f'\\) and \\(f''\\).<br>(a) At \\(t=5\\), \\(f'(5)=-4\\) is negative, so the amount is <b>decreasing</b>.<br>(b) \\(f''(5)=0.5\\) is positive, so f is <b>concave up</b>.<br>(c) It decreases <b>fastest</b> where \\(f'\\) is smallest (its lowest point): \\(t=4\\). There \\(f''=0\\).",
      "<b>Functions with \\(e^x\\) or ln</b> use exactly the same two tests. The First rev example \\(f(x)=-1+(x-1)^2e^x\\) and \\(\\frac{\\ln x+1}{x}\\) are solved in <b>Lecture 6</b>, because they need the derivative rules of e and ln."
     ],
     "table": [
      [
       "Test",
       "Best when",
       "Weak point"
      ],
      [
       "First derivative test",
       "the question also asks for increasing and decreasing",
       "needs a sign table"
      ],
      [
       "Second derivative test",
       "only max and min are asked and \\(f''\\) is easy",
       "says nothing if \\(f''(a)=0\\)"
      ]
     ],
     "fig": [
      "ca-three"
     ],
     "figAt": {
      "ca-three": 4
     },
     "figH": {
      "ca-three": "f, f ′ and f ″, one above the other"
     }
    },
    {
     "h": "The full exam question: analyze a cubic, step by step",
     "pts": [
      "<b>This is the question that repeats in the papers.</b> It is solved in the section and in the First rev for \\[f(x)=x^3-3x^2-9x+3\\] and in the lecture with +1 instead of +3. The last number only moves the graph up or down: the x values and intervals stay the same, only y changes.",
      "<b>(i) Domain:</b> a polynomial, so all real numbers R.",
      "<b>(ii) Critical points:</b> \\[f'(x)=3x^2-6x-9=0\\] \\[x^2-2x-3=0\\] \\[(x+1)(x-3)=0\\] \\[x=-1,\\qquad x=3\\] \\[f(-1)=-1-3+9+3=8\\] \\[f(3)=27-27-27+3=-24\\]",
      "<b>(iii) Sign of \\(f'\\):</b> \\(f'(-2)=15\\), \\(f'(0)=-9\\), \\(f'(4)=15\\). Increasing on \\((-\\infty,-1)\\cup(3,\\infty)\\); decreasing on \\((-1,3)\\). The section writes open intervals as ]a, b[; it means the same as (a, b).",
      "<b>(iv) Max and min:</b> at −1 the sign goes + to −: local <b>maximum</b> point \\((-1,8)\\). At 3 it goes − to +: local <b>minimum</b> point \\((3,-24)\\).",
      "<b>(v) Second derivative:</b> \\[f''(x)=6x-6=0\\ \\Rightarrow\\ x=1\\] \\[f(1)=1-3-9+3=-8\\] The section photo writes \\(f''=2x-2\\), which is the derivative of the simplified \\(x^2-2x-3\\), not of \\(f'\\). The zero is the same, but the correct second derivative is \\(6x-6\\) ‡.",
      "<b>(vi) Concavity:</b> \\(f''(0)=-6\\), \\(f''(2)=6\\). Concave down on \\((-\\infty,1)\\), concave up on \\((1,\\infty)\\). The sign changes, so \\((1,-8)\\) is an inflection point.",
      "<b>Check yourself:</b> the inflection point of a cubic is always exactly halfway between its maximum and minimum ‡: here \\(\\frac{-1+3}{2}=1\\) and \\(\\frac{8+(-24)}{2}=-8\\)."
     ],
     "table": [
      [
       "Interval",
       "\\((-\\infty,-1)\\)",
       "\\((-1,1)\\)",
       "\\((1,3)\\)",
       "\\((3,\\infty)\\)"
      ],
      [
       "\\(f'\\)",
       "+",
       "−",
       "−",
       "+"
      ],
      [
       "\\(f''\\)",
       "−",
       "−",
       "+",
       "+"
      ],
      [
       "f",
       "↗ ∩",
       "↘ ∩",
       "↘ ∪",
       "↗ ∪"
      ]
     ],
     "fig": [
      "ca-cubic"
     ],
     "figAt": {
      "ca-cubic": 6
     },
     "figH": {
      "ca-cubic": "The full exam question on one picture"
     }
    },
    {
     "h": "The full question with a fourth-degree function, and the saddle point",
     "pts": [
      "<b>Section example:</b> analyze \\[f(x)=3x^4-8x^3+1\\] Midterm 2018/2019 asked choice questions on this same function. The written exam questions use its twin \\(3x^4-4x^3+2\\): the same steps, other numbers.",
      "<b>Critical points:</b> \\[f'(x)=12x^3-24x^2\\] \\[=12x^2(x-2)=0\\] \\[x=0,\\qquad x=2\\] \\[f(0)=1,\\qquad f(2)=48-64+1=-15\\]",
      "<b>Sign of \\(f'\\):</b> \\(12x^2\\) is never negative, so the sign follows \\(x-2\\). \\(f'(-1)=-36\\), \\(f'(1)=-12\\), \\(f'(3)=108\\). Signs: −, −, +.",
      "<b>Answer 1:</b> decreasing on \\((-\\infty,0)\\cup(0,2)\\), which together is \\((-\\infty,2)\\) ‡; increasing on \\((2,\\infty)\\). Local <b>minimum</b> at \\((2,-15)\\). At \\(x=0\\) the sign does not change: a <b>saddle point</b>, not a max or a min. The function has <b>no local maximum</b>.",
      "<b>Concavity ‡</b> (the photo stops before it, the exams ask it): \\[f''(x)=36x^2-48x\\] \\[=12x(3x-4)=0\\] \\[x=0,\\qquad x=\\tfrac43\\] \\(f''(-1)=84\\), \\(f''(1)=-12\\), \\(f''(2)=48\\).",
      "<b>Answer 2:</b> concave up on \\((-\\infty,0)\\) and \\(\\left(\\frac43,\\infty\\right)\\), concave down on \\(\\left(0,\\frac43\\right)\\). Both signs change, so there are <b>two</b> inflection points: \\((0,1)\\) and \\(\\left(\\frac43,-\\frac{229}{27}\\right)\\), because \\[f\\left(\\tfrac43\\right)=\\tfrac{256}{27}-\\tfrac{512}{27}+1=-\\tfrac{229}{27}\\]",
      "<b>When \\(f''=0\\) without a sign change:</b> take \\(f(x)=(x-3)^4+2\\). \\[f'(x)=4(x-3)^3,\\quad f''(x)=12(x-3)^2\\] \\(f'\\) goes − to + at 3, so \\((3,2)\\) is a local minimum. The second derivative test fails there because \\(f''(3)=0\\). \\(f''\\) is positive on both sides, so f is concave up and has <b>no</b> inflection point."
     ],
     "table": [
      [
       "Interval",
       "\\((-\\infty,0)\\)",
       "\\(\\left(0,\\frac43\\right)\\)",
       "\\(\\left(\\frac43,2\\right)\\)",
       "\\((2,\\infty)\\)"
      ],
      [
       "\\(f'\\)",
       "−",
       "−",
       "−",
       "+"
      ],
      [
       "\\(f''\\)",
       "+",
       "−",
       "+",
       "+"
      ],
      [
       "f",
       "↘ ∪",
       "↘ ∩",
       "↘ ∪",
       "↗ ∪"
      ]
     ],
     "fig": [
      "ca-lens"
     ],
     "figAt": {
      "ca-lens": 6
     },
     "figH": {
      "ca-lens": "One graph, two questions: colour it by f ′ or by f ″"
     }
    },
    {
     "h": "Closed intervals: absolute maximum and minimum",
     "pts": [
      "<b>Lecture example:</b> \\[f(x)=x^3-3x^2-9x+1,\\quad -2\\le x\\le 6\\] a) increasing, decreasing, local max and min; b) concavity and inflection; c) absolute maximum and minimum; d) sketch.",
      "<b>The method:</b> (1) find the critical values <b>inside</b> the interval; (2) compute f at each of them and at the <b>two endpoints</b>; (3) the largest y is the absolute maximum, the smallest y is the absolute minimum.",
      "<b>a)</b> \\[f'(x)=3x^2-6x-9=0\\] \\[(x+1)(x-3)=0\\] \\[x=-1,\\ x=3\\] Both are inside. Increasing on \\((-2,-1)\\) and \\((3,6)\\), decreasing on \\((-1,3)\\).",
      "<b>The four values</b> are \\(f(-2)=-1\\), \\(f(-1)=6\\), \\(f(3)=-26\\) and \\(f(6)=55\\). For example \\(f(6)=216-108-54+1=55\\).",
      "<b>The lecture's answer:</b> local maximum \\((-1,6)\\) <b>and</b> \\((6,55)\\); local minimum \\((-2,-1)\\) <b>and</b> \\((3,-26)\\). It counts the endpoints as local extrema. This is exactly the right choice in a past exam question.",
      "<b>b)</b> \\[f''(x)=6x-6=0\\ \\Rightarrow\\ x=1\\] Concave down on \\((-2,1)\\), concave up on \\((1,6)\\), inflection point \\((1,-10)\\). Slide 50 writes \\(6x^2-6\\), which is a misprint ‡: with \\(6x^2-6\\) there would be two zeros, 1 and −1.",
      "<b>c)</b> Absolute maximum: \\((6,55)\\), an <b>endpoint</b>. Absolute minimum: \\((3,-26)\\).",
      "<b>d) The sketch</b> starts at \\((-2,-1)\\), climbs to \\((-1,6)\\), falls through \\((1,-10)\\) where it changes from ∩ to ∪, reaches its lowest point \\((3,-26)\\), then rises to \\((6,55)\\).",
      "<b>Without an interval</b> this cubic has <b>no</b> absolute maximum or minimum: it goes to \\(\\infty\\) on the right and \\(-\\infty\\) on the left ‡. So read the question for \"\\(-2\\le x\\le 6\\)\"."
     ],
     "table": [
      [
       "x",
       "−2 (end)",
       "−1 (critical)",
       "3 (critical)",
       "6 (end)"
      ],
      [
       "f(x)",
       "−1",
       "6",
       "−26",
       "55"
      ],
      [
       "Local",
       "min",
       "max",
       "min",
       "max"
      ],
      [
       "Absolute",
       "none",
       "none",
       "min",
       "max"
      ]
     ],
     "fig": [
      "ca-closed"
     ],
     "figAt": {
      "ca-closed": 6
     },
     "figH": {
      "ca-closed": "Move the end of the interval and watch the winner"
     }
    },
    {
     "h": "Curve sketching: the four-step summary and two examples",
     "pts": [
      "<b>Summary of curve-sketching techniques</b> (slides 24, 47, 48).<br><b>1.</b> Compute \\(f'(x)\\) and \\(f''(x)\\).<br><b>2.</b> Find all relative extreme points: solve \\(f'(x)=0\\), plot each \\((a,f(a))\\) with a small horizontal tangent, and compute \\(f''(a)\\). Positive: draw a small ∪ arc (minimum). Negative: draw a small ∩ arc (maximum). Zero: examine \\(f'\\) to the left and right of a.",
      "<b>3.</b> Find all inflection points: solve \\(f''(x)=0\\), plot \\((b,f(b))\\), and test the concavity to the right and left of b.<br><b>4.</b> Other properties: (a) the y-intercept is \\((0,f(0))\\); (b) x-intercepts, by \\(f(x)=0\\), only in easy cases or when the problem requires them; (c) where f is defined; (d) asymptotes; (e) complete the sketch.",
      "<b>Example 1:</b> \\(f(x)=x^3-x+2\\). \\[f'(x)=3x^2-1=0\\] \\[x^2=\\tfrac13,\\quad x=\\pm\\tfrac{\\sqrt3}{3}\\approx\\pm0.577\\] \\[f''(x)=6x\\]",
      "<b>Second derivative test:</b> \\(f''\\left(\\frac{\\sqrt3}{3}\\right)=2\\sqrt3\\gt 0\\), local minimum; \\(f''\\left(-\\frac{\\sqrt3}{3}\\right)=-2\\sqrt3\\lt 0\\), local maximum. \\[f\\left(\\tfrac{\\sqrt3}{3}\\right)=\\tfrac{18-2\\sqrt3}{9}\\approx1.62\\] \\[f\\left(-\\tfrac{\\sqrt3}{3}\\right)=\\tfrac{18+2\\sqrt3}{9}\\approx2.38\\]",
      "<b>Inflection:</b> \\(6x=0\\) gives \\(x=0\\), \\(f(0)=2\\). The concavity changes from ∩ to ∪, so \\((0,2)\\) is the inflection point. It is also the y-intercept.",
      "<b>Example 2:</b> \\(f(x)=x^3-6x^2+12x-5\\). \\[f'(x)=3x^2-12x+12\\] \\[=3(x-2)^2=0\\ \\Rightarrow\\ x=2\\] \\[f''(x)=6x-12,\\qquad f''(2)=0\\] The second derivative test says nothing. \\(f'=3(x-2)^2\\) is positive on both sides, so there are <b>no relative extrema</b>.",
      "<b>Inflection:</b> \\(f''(1)=-6\\), \\(f''(3)=6\\): the sign changes. \\[f(2)=8-24+24-5=3\\] The only inflection point is \\((2,3)\\).",
      "<b>Intercepts:</b> \\(f(0)=-5\\), so the y-intercept is \\((0,-5)\\). \\(x^3-6x^2+12x-5=0\\) has no rational roots, so the lecture estimates: \\(f(0.54)=-0.11\\), \\(f(0.55)=-0.05\\), \\(f(0.56)=0.01\\), \\(f(0.57)=0.08\\). The sign changes between 0.55 and 0.56, and 0.56 has the y closest to zero, so the x-intercept is about \\((0.56,0)\\)."
     ]
    },
    {
     "h": "Intercepts, limits at infinity, asymptotes and the 6-point description",
     "pts": [
      "<b>x-intercept:</b> a point at which a graph crosses the x-axis (solve \\(f(x)=0\\)). <b>y-intercept:</b> a point at which it crosses the y-axis (compute \\(f(0)\\)).",
      "<b>Horizontal asymptote:</b> a horizontal line that the graph follows indefinitely as <b>x</b> increases without bound. It occurs when \\(\\lim_{x\\to\\infty}f(x)\\) or \\(\\lim_{x\\to-\\infty}f(x)\\) exists; the line is y = that limit.",
      "<b>Vertical asymptote:</b> a vertical line that the graph follows indefinitely as <b>y</b> increases without bound. If f is undefined at \\(x=a\\) because a <b>denominator equals zero</b>, the line is \\(x=a\\). (If the top is zero at a too, simplify first: it may be only a hole ‡.)",
      "<b>Limits as x increases without bound, the method:</b> divide top and bottom by the <b>highest power of x in the denominator</b>; every \\(\\frac{\\text{number}}{x^n}\\) then goes to 0. \\[\\lim_{x\\to\\infty}\\frac{10x+100}{x^2-30}=\\frac{0+0}{1-0}=0\\]",
      "<b>The other two lecture limits:</b> \\[\\lim_{x\\to\\infty}\\frac{10x^2+100}{5x^2-8}=\\frac{10}{5}=2\\] \\[\\lim_{x\\to\\infty}\\frac{10x^3+100}{x^2-30}=\\infty\\] In the last one the top has the higher power, so it grows without bound: there is <b>no</b> horizontal asymptote.",
      "<b>6-point description of a graph:</b> (1) intervals where it is increasing or decreasing, relative maximum and minimum points; (2) maximum value, minimum value; (3) intervals where it is concave up or down, inflection points; (4) x-intercepts, y-intercept; (5) undefined points; (6) asymptotes.",
      "<b>Lecture example, a graph on \\(-3\\le x\\le 5.5\\):</b> (1) increasing on \\(-3\\le x\\lt -1\\) and \\(3\\lt x\\le 5.5\\), decreasing on \\(-1\\lt x\\lt 3\\); local maxima at \\(x=-1\\) and \\(5.5\\), local minima at \\(x=3\\) and \\(-3\\). (2) Absolute maximum at \\(x=-1\\), absolute minimum at \\(x=-3\\). (3) Concave down on \\(-3\\le x\\lt 1\\), concave up on \\(1\\lt x\\le 5.5\\), one inflection point at \\(x=1\\). (4) x-intercepts −2.5, 1.25 and 4.5; y-intercept 3.5. (5) No undefined points. (6) No asymptotes.",
      "<b>Graph with asymptotes, lecture example:</b> \\(f(x)=\\frac{12}{x}+3x+1\\) for \\(x\\gt 0\\). \\[f'(x)=-\\frac{12}{x^2}+3=0\\] \\[3x^2=12,\\quad x^2=4,\\quad x=2\\] (−2 is outside the domain.) \\[f''(x)=\\frac{24}{x^3}\\gt 0\\text{ for }x\\gt 0\\] So f is concave up everywhere and \\((2,13)\\) is a <b>minimum</b>: \\(f(2)=6+6+1=13\\).",
      "<b>Its sign table:</b> \\(f'\\) is − on \\((0,2)\\) and <b>+</b> on \\((2,\\infty)\\). Slide 51 prints − twice, but draws the second arrow going up; the second sign must be + ‡ (check: \\(f'(3)=-\\frac{12}{9}+3=\\frac53\\)).",
      "<b>Its asymptotes:</b> near 0 the term \\(\\frac{12}{x}\\) dominates and grows without bound, so the <b>y-axis</b> (\\(x=0\\)) is an asymptote. For large x, \\(\\frac{12}{x}\\) becomes insignificant, so the graph lies slightly above the line \\(y=3x+1\\), and that <b>slanted line</b> is an asymptote."
     ],
     "fig": [
      "ca-slant"
     ],
     "figAt": {
      "ca-slant": 9
     },
     "figH": {
      "ca-slant": "A curve that hugs a slanted line"
     }
    },
    {
     "h": "Method 4: optimization problems, maximizing",
     "pts": [
      "<b>The method for every word problem:</b><br>(1) Draw a picture and name the sides x and y.<br>(2) Write the <b>objective equation</b>: the quantity to maximize or minimize.<br>(3) Write the <b>constraint equation</b>: the fixed number in the question.<br>(4) Solve the constraint for one variable and substitute, so the objective has <b>one</b> variable.<br>(5) Derivative = 0, solve, and keep values that make sense (lengths are positive).<br>(6) Check max or min with \\(f''\\), then find the other variable from the constraint.",
      "<b>Lecture example 1:</b> find two positive numbers x and y that maximize \\(Q=x^2y\\) if \\(x+y=6\\). Constraint: \\(y=6-x\\). \\[Q=x^2(6-x)=6x^2-x^3\\] \\[\\frac{dQ}{dx}=12x-3x^2=3x(4-x)=0\\] \\[x=0\\quad\\text{or}\\quad x=4\\]",
      "<b>Check:</b> \\[\\frac{d^2Q}{dx^2}=12-6x\\] At 0 it is \\(12\\gt 0\\) (a minimum, and 0 is not positive). At 4 it is \\(-12\\lt 0\\): a <b>maximum</b>. So \\(x=4\\), \\(y=2\\), and \\(Q=16\\cdot2=32\\).",
      "<b>Lecture example 2, maximizing area:</b> find the dimensions of the rectangular garden of greatest area that can be fenced off on all four sides with 300 meters of fencing.",
      "<b>Equations:</b> \\[2x+2y=300\\quad\\text{(constraint)}\\] \\[A=xy\\quad\\text{(objective)}\\] From the constraint, \\(y=150-x\\): \\[A=x(150-x)=150x-x^2\\] The graph is a parabola opening downwards, for x from 0 to 150.",
      "<b>Solve:</b> \\[A'=150-2x=0\\ \\Rightarrow\\ x=75\\] \\[2(75)+2y=300\\ \\Rightarrow\\ y=75\\] \\(A''=-2\\lt 0\\), a maximum. The garden is <b>75 m × 75 m</b> (a square), with area \\(5625\\) m².",
      "<b>Do not mix the two equations.</b> The number in the question (300 m) belongs to the constraint. If you differentiate the constraint instead of the objective you get nothing useful."
     ],
     "fig": [
      "ca-garden"
     ],
     "figAt": {
      "ca-garden": 5
     },
     "figH": {
      "ca-garden": "Maximize: slide to the top of the curve"
     }
    },
    {
     "h": "Method 4 continued: minimizing cost and surface area",
     "pts": [
      "<b>Lecture example 3, minimizing cost:</b> a rectangular garden of area 75 square feet is surrounded on three sides by a brick wall costing $10 per foot and on one side by a fence costing $5 per foot. Find the dimensions that minimize the cost.",
      "<b>Objective:</b> the brick covers x, x and one y; the fence covers the other y. \\[C=10(2x+y)+5y\\] \\[C=20x+15y\\] <b>Constraint:</b> \\(xy=75\\), so \\(x=\\frac{75}{y}\\).",
      "<b>One variable, then solve:</b> \\[C=20\\cdot\\frac{75}{y}+15y=\\frac{1500}{y}+15y\\] \\[C'=-\\frac{1500}{y^2}+15=0\\] \\[15y^2=1500,\\quad y^2=100,\\quad y=10\\] (only the positive root, because y is a length).",
      "<b>Answer:</b> \\(x=\\frac{75}{10}=7.5\\) ft and \\(y=10\\) ft. \\(C''=\\frac{3000}{y^3}\\gt 0\\), a <b>minimum</b>. The least cost is \\(20(7.5)+15(10)=300\\) dollars ‡.",
      "<b>Lecture example 4, minimizing surface area:</b> a canvas wind shelter for the beach has a back, two square sides and a top. Find the dimensions for which the volume is 250 cubic feet and that require the least canvas.",
      "<b>Objective:</b> two square sides \\(x^2+x^2\\), the back \\(xy\\), the top \\(xy\\) (no front, no floor): \\[A=2x^2+2xy\\] <b>Constraint:</b> \\(x^2y=250\\), so \\(y=\\frac{250}{x^2}\\).",
      "<b>One variable, then solve:</b> \\[A=2x^2+2x\\cdot\\frac{250}{x^2}=2x^2+\\frac{500}{x}\\] \\[A'=4x-\\frac{500}{x^2}=0\\] \\[4x^3=500,\\quad x^3=125,\\quad x=5\\] \\[y=\\frac{250}{25}=10\\]",
      "<b>Answer:</b> \\(x=5\\) ft and \\(y=10\\) ft. \\(A''=4+\\frac{1000}{x^3}\\gt 0\\), a <b>minimum</b>; the canvas needed is \\(50+100=150\\) square feet ‡."
     ],
     "table": [
      [
       "Problem",
       "Objective",
       "Constraint",
       "Answer"
      ],
      [
       "Two numbers",
       "max \\(Q=x^2y\\)",
       "\\(x+y=6\\)",
       "4 and 2"
      ],
      [
       "Garden",
       "max \\(A=xy\\)",
       "\\(2x+2y=300\\)",
       "75 × 75 m"
      ],
      [
       "Cost",
       "min \\(C=20x+15y\\)",
       "\\(xy=75\\)",
       "7.5 × 10 ft"
      ],
      [
       "Wind shelter",
       "min \\(A=2x^2+2xy\\)",
       "\\(x^2y=250\\)",
       "5 × 10 ft"
      ]
     ],
     "fig": [
      "ca-leastcost"
     ],
     "figAt": {
      "ca-leastcost": 7
     },
     "figH": {
      "ca-leastcost": "Minimize: slide to the bottom of the curve"
     }
    },
    {
     "h": "Method 5: motion, the maximum height of a ball",
     "pts": [
      "<b>Link to Lecture 3:</b> there you learned \\(v=s'\\) and \\(a=v'=s''\\), and the toy rocket. Here we use the sign of \\(f'\\): \\(v\\gt 0\\) means the object is going up (height increasing), \\(v\\lt 0\\) means it is going down, and the <b>maximum height is where \\(v=0\\)</b>.",
      "<b>The method:</b> (1) find \\(f'(t)\\); (2) solve \\(f'(t)=0\\) for t: this is the <b>time</b>; (3) check + before and − after; (4) put t in f, not in \\(f'\\): this is the <b>height</b>.",
      "<b>Book application:</b> a ball is thrown upwards with an initial velocity of 32 feet per second from an initial height of 150 feet, and \\[f(t)=-12t^2+32t+150\\] Find the maximum height and the time the ball reaches it.",
      "<b>Derivative:</b> \\[f'(t)=-24t+32=0\\] \\[t=\\tfrac{32}{24}=\\tfrac43\\text{ s}\\] Test: \\(f'(0)=32\\) (positive), \\(f'(2)=-16\\) (negative). So a relative <b>maximum</b> at \\(t=\\frac43\\).",
      "<b>Height:</b> \\[f\\left(\\tfrac43\\right)=-12\\cdot\\tfrac{16}{9}+32\\cdot\\tfrac43+150\\] \\[=-\\tfrac{64}{3}+\\tfrac{128}{3}+\\tfrac{450}{3}=\\tfrac{514}{3}\\] The ball reaches a maximum height of \\(\\frac{514}{3}\\approx171.3\\) feet at \\(t=\\frac43\\approx1.33\\) seconds.",
      "<b>Book exercise from the graph:</b> the change in height stops at \\(c=1.25\\) (read from the figure). The two intervals are \\((0,1.25)\\), where the height <b>increases</b>, and \\((1.25,5)\\), where it <b>decreases</b>. Time starts at 0, so \\((-\\infty,1.25)\\) is not a sensible choice.",
      "<b>Extra worked example ‡:</b> an object moves on a line with \\(s(t)=t^3-6t^2+9t\\), \\(t\\ge 0\\). \\[v=3t^2-12t+9=3(t-1)(t-3)\\] It is at rest at \\(t=1\\) and \\(t=3\\). It moves forward for \\(0\\le t\\lt 1\\) and \\(t\\gt 3\\), and <b>backward</b> for \\(1\\lt t\\lt 3\\) (\\(v(2)=-3\\)). \\(a=6t-12\\) is zero at \\(t=2\\).",
      "<b>Units and wording:</b> \"when\" asks for t in seconds; \"how high\" asks for f(t) in feet. The derivative of the height is a speed, so never report \\(f'(t)\\) as the height."
     ]
    }
   ],
   "cards": [
    [
     "Increasing function in an interval",
     "The graph continuously rises from left to right: whenever \\(x_1\\lt x_2\\), \\(f(x_1)\\lt f(x_2)\\)."
    ],
    [
     "Decreasing function in an interval",
     "The graph continuously falls from left to right: whenever \\(x_1\\lt x_2\\), \\(f(x_1)\\gt f(x_2)\\)."
    ],
    [
     "First Derivative Rule",
     "If \\(f'(a)\\gt 0\\), f is increasing at a. If \\(f'(a)\\lt 0\\), f is decreasing at a."
    ],
    [
     "Critical value and critical point",
     "A critical value is a number a in the domain with \\(f'(a)=0\\) (the book adds: or \\(f'(a)\\) does not exist). The critical point is \\((a,f(a))\\)."
    ],
    [
     "Relative (local) maximum and minimum points",
     "Maximum: the graph changes from increasing to decreasing. Minimum: it changes from decreasing to increasing."
    ],
    [
     "Absolute maximum value and absolute minimum value",
     "The largest value and the smallest value that the function takes on its whole domain."
    ],
    [
     "First Derivative Test",
     "At a with \\(f'(a)=0\\): sign of f' from + to − is a local maximum; from − to + is a local minimum; no change of sign is no local extremum."
    ],
    [
     "Second Derivative Test",
     "If \\(f'(a)=0\\) and \\(f''(a)\\lt 0\\): local maximum. If \\(f'(a)=0\\) and \\(f''(a)\\gt 0\\): local minimum."
    ],
    [
     "What if \\(f'(a)=0\\) and \\(f''(a)=0\\)?",
     "The second derivative test says nothing. Use the first derivative test: look at the sign of f' to the left and right of a."
    ],
    [
     "Second Derivative Rule (concavity)",
     "If \\(f''(a)\\gt 0\\), f is concave up at a (∪). If \\(f''(a)\\lt 0\\), f is concave down at a (∩)."
    ],
    [
     "Concave up, by the tangent line and by the slope",
     "The graph lies above its tangent line; the slope increases as we move from left to right."
    ],
    [
     "Inflection point",
     "A point where the function is continuous and the graph changes from concave up to concave down, or vice versa. The graph crosses its tangent line there."
    ],
    [
     "How do you find inflection points?",
     "Solve \\(f''(x)=0\\), test the sign of f'' on both sides, and keep only the values where the sign changes. Then compute y from f."
    ],
    [
     "Saddle point (section)",
     "A critical point where f' does not change sign, so it is neither a maximum nor a minimum. Example: x = 0 in \\(3x^4-8x^3+1\\)."
    ],
    [
     "What do f, f' and f'' tell you about a graph?",
     "f: where things are. f': the slope. f'': the concavity."
    ],
    [
     "Absolute extrema on a closed interval",
     "Compute f at the critical values inside the interval and at the two endpoints. Largest y = absolute maximum, smallest y = absolute minimum."
    ],
    [
     "Horizontal asymptote",
     "A horizontal line the graph follows as x increases without bound: \\(y=\\lim_{x\\to\\pm\\infty}f(x)\\), when the limit exists."
    ],
    [
     "Vertical asymptote",
     "A vertical line \\(x=a\\) that the graph follows as y increases without bound; it occurs where f is undefined because a denominator equals zero."
    ],
    [
     "The 6-point description of a graph",
     "1) Increasing, decreasing, relative max and min. 2) Maximum and minimum value. 3) Concavity, inflection points. 4) x- and y-intercepts. 5) Undefined points. 6) Asymptotes."
    ],
    [
     "Objective equation and constraint equation",
     "Objective: the quantity to maximize or minimize (area, cost, surface). Constraint: the equation of the fixed information (300 m of fencing, area 75)."
    ],
    [
     "When does a thrown ball reach its maximum height?",
     "When its velocity is zero: solve \\(f'(t)=0\\) for t, then put that t in f(t) to get the height."
    ]
   ],
   "qa": [
    [
     "Find the local maximum and minimum points of \\(f(x)=6x^3+\\frac32x^2-3x+3\\).",
     "Step 1, derivative and critical values: \\[f'(x)=18x^2+3x-3\\] \\[=(9x-3)(2x+1)=0\\] \\[x=\\tfrac13,\\quad x=-\\tfrac12\\] Step 2, signs of f': \\(f'(-1)=12\\) (+), \\(f'(0)=-3\\) (−), \\(f'(1)=18\\) (+). Step 3: at \\(-\\frac12\\) the sign goes + to −, local maximum; at \\(\\frac13\\) it goes − to +, local minimum. Step 4, y from f: \\(f(-\\frac12)=\\frac{33}{8}\\) and \\(f(\\frac13)=\\frac{43}{18}\\). Answer: local maximum \\((-\\frac12,\\frac{33}{8})\\), local minimum \\((\\frac13,\\frac{43}{18})\\).",
     "Revision sheet"
    ],
    [
     "Let \\(f(x)=x^3-3x^2-9x+3\\). a) Find f'(x) and f''(x). b) Find the intervals on which f(x) is increasing or decreasing. c) Find the local maximum and minimum of f(x), if any. d) Find the intervals on which the graph of f(x) is concave up or concave down.",
     "a) \\(f'(x)=3x^2-6x-9\\), \\(f''(x)=6x-6\\). b) \\(f'(x)=3(x+1)(x-3)=0\\) at \\(x=-1\\) and \\(x=3\\). \\(f'(-2)=15\\), \\(f'(0)=-9\\), \\(f'(4)=15\\): increasing on \\((-\\infty,-1)\\) and \\((3,\\infty)\\), decreasing on \\((-1,3)\\). c) At −1 the sign goes + to −: local maximum \\((-1,8)\\). At 3 it goes − to +: local minimum \\((3,-24)\\). d) \\(6x-6=0\\) at \\(x=1\\). Concave down on \\((-\\infty,1)\\), concave up on \\((1,\\infty)\\); the inflection point is \\((1,-8)\\).",
     "Revision sheet"
    ],
    [
     "Let \\(f(x)=x^3-3x^2-9x+1\\), \\(-2\\le x\\le 6\\). What is the absolute maximum? What is the absolute minimum?",
     "The critical values \\(x=-1\\) and \\(x=3\\) are both inside the interval. Compute f at them and at the endpoints: \\(f(-2)=-1\\), \\(f(-1)=6\\), \\(f(3)=-26\\), \\(f(6)=55\\). The largest value is 55, so the absolute maximum is at \\((6,55)\\), an endpoint. The smallest is −26, so the absolute minimum is at \\((3,-26)\\).",
     "Lecture example"
    ],
    [
     "Analyze \\(f(x)=3x^4-8x^3+1\\): find the maximum and minimum points and the increasing and decreasing intervals.",
     "\\[f'(x)=12x^3-24x^2=12x^2(x-2)=0\\] so \\(x=0\\) and \\(x=2\\). \\(f'(-1)=-36\\), \\(f'(1)=-12\\), \\(f'(3)=108\\). Decreasing on \\((-\\infty,0)\\cup(0,2)\\), increasing on \\((2,\\infty)\\). At \\(x=2\\) the sign goes − to +: minimum point, \\(f(2)=48-64+1=-15\\), so \\((2,-15)\\). At \\(x=0\\) the sign does not change: \\((0,1)\\) is a saddle point. There is no local maximum.",
     "Lecture: section example"
    ],
    [
     "Find the dimensions of the rectangular garden of greatest area that can be fenced off (all four sides) with 300 meters of fencing.",
     "Constraint: \\(2x+2y=300\\), so \\(y=150-x\\). Objective: \\(A=xy=x(150-x)=150x-x^2\\). \\[A'=150-2x=0\\ \\Rightarrow\\ x=75\\] \\(A''=-2\\lt 0\\), so it is a maximum. Then \\(y=150-75=75\\). The garden is 75 m × 75 m.",
     "Lecture example"
    ],
    [
     "A rectangular garden of area 75 square feet is to be surrounded on three sides by a brick wall costing $10 per foot and on one side by a fence costing $5 per foot. Find the dimensions of the garden such that the cost of materials is minimized.",
     "Objective: \\(C=10(2x+y)+5y=20x+15y\\). Constraint: \\(xy=75\\), so \\(x=\\frac{75}{y}\\). \\[C=\\frac{1500}{y}+15y\\] \\[C'=-\\frac{1500}{y^2}+15=0\\ \\Rightarrow\\ y^2=100\\] \\(y=10\\) because a length is positive, and \\(x=\\frac{75}{10}=7.5\\). \\(C''=\\frac{3000}{y^3}\\gt 0\\), a minimum. Dimensions: 7.5 ft by 10 ft.",
     "Lecture example"
    ],
    [
     "A ball is thrown upwards with an initial velocity of 32 feet per second from an initial height of 150 feet: \\(f(t)=-12t^2+32t+150\\). Find the maximum height and the time at which the ball reaches it.",
     "\\[f'(t)=-24t+32=0\\ \\Rightarrow\\ t=\\tfrac43\\] \\(f'(0)=32\\) is positive and \\(f'(2)=-16\\) is negative, so there is a relative maximum at \\(t=\\frac43\\). \\[f\\left(\\tfrac43\\right)=-\\tfrac{64}{3}+\\tfrac{128}{3}+150=\\tfrac{514}{3}\\] The maximum height is \\(\\frac{514}{3}\\approx171.3\\) feet, reached after \\(\\frac43\\approx1.33\\) seconds.",
     "Book"
    ],
    [
     "Sketch the graph of \\(f(x)=x^3-6x^2+12x-5\\). Does it have relative extrema? Where is its inflection point?",
     "\\[f'(x)=3x^2-12x+12=3(x-2)^2\\] The only critical value is \\(x=2\\), and \\(f''(2)=6(2)-12=0\\), so the second derivative test says nothing. \\(f'\\) is positive on both sides of 2, so there are no relative extrema and f increases everywhere. \\(f''(x)=6x-12\\) is negative before 2 and positive after it, so \\((2,f(2))=(2,3)\\) is the inflection point. The y-intercept is \\((0,-5)\\) and the x-intercept is about \\((0.56,0)\\).",
     "Lecture example"
    ],
    [
     "Explain with an example why \\(f'(a)=0\\) does not always mean a maximum or a minimum.",
     "\\(f'(a)=0\\) only says that the tangent at a is horizontal. There is a maximum or a minimum only if the sign of f' changes at a. In \\(f(x)=3x^3-2x^4\\), \\(f'(x)=9x^2-8x^3\\) is 0 at \\(x=0\\), but \\(f'(-1)=17\\) is positive and \\(f'(1)=1\\) is positive, so f increases before and after 0 and \\((0,0)\\) is not a relative extremum. At \\(x=\\frac98\\) the sign goes from + to −, so there is a maximum."
    ]
   ],
   "quiz": [
    {
     "q": "On which interval does \\(f(x)=x^2+4x-21\\) decrease?",
     "o": [
      [
       "\\((-2,\\infty)\\)",
       "Here the derivative is positive, for example \\(f'(0)=4\\), so the function increases on this interval."
      ],
      [
       "\\((-7,3)\\)",
       "−7 and 3 are the zeros of f itself. Between them f is negative, but it is not falling all the way."
      ],
      [
       "\\((-\\infty,-2)\\)",
       "Correct. \\(f'(x)=2x+4\\) is zero at −2 and negative before it: \\(f'(-3)=-2\\)."
      ],
      [
       "\\((-\\infty,2)\\)",
       "This comes from solving \\(2x+4=0\\) with the wrong sign. It contains 0, where the slope is +4."
      ]
     ],
     "src": "Book",
     "a": 2
    },
    {
     "q": "The critical numbers of \\(f(x)=2x^3+3x^2-36x\\) are",
     "o": [
      [
       "−3 and 2",
       "Correct. \\(f'(x)=6x^2+6x-36=6(x+3)(x-2)\\), which is zero at −3 and at 2."
      ],
      [
       "3 and −2",
       "The signs are reversed: the factor \\(x+3\\) is zero at −3, and \\(x-2\\) is zero at 2."
      ],
      [
       "0 and 6",
       "These are the zeros of \\(6x^2-36x\\), which is not the derivative. Check: \\(f'(0)=-36\\) and \\(f'(6)=216\\), neither is 0."
      ],
      [
       "−3 only",
       "A quadratic derivative with two factors gives two critical numbers; the solution 2 was dropped."
      ]
     ],
     "src": "Book",
     "a": 0
    },
    {
     "q": "At the critical number \\(c=0\\), the function \\(f(x)=3x^3-2x^4\\) has",
     "o": [
      [
       "a relative minimum",
       "For a minimum the sign of f' must go from − to +, but \\(f'(-1)=17\\) is already positive before 0."
      ],
      [
       "a relative maximum",
       "The maximum is at \\(x=\\frac98\\), where the sign goes from + to −. At 0 it stays positive."
      ],
      [
       "an absolute minimum",
       "f takes smaller values than \\(f(0)=0\\), for example \\(f(-1)=-3-2=-5\\)."
      ],
      [
       "no relative extremum",
       "Correct. \\(f'(x)=9x^2-8x^3\\) is positive on both sides of 0: \\(f'(-1)=17\\) and \\(f'(1)=1\\)."
      ]
     ],
     "src": "Book",
     "a": 3
    },
    {
     "q": "The local maximum point of \\(f(x)=6x^3+\\frac32x^2-3x+3\\) is",
     "o": [
      [
       "\\(\\left(\\frac13,\\frac{43}{18}\\right)\\)",
       "This is the local minimum point: at \\(\\frac13\\) the sign of f' goes from − to +."
      ],
      [
       "\\(\\left(-\\frac12,\\frac{33}{8}\\right)\\)",
       "Correct. \\(f'=(9x-3)(2x+1)\\) goes from + to − at \\(-\\frac12\\), and \\(f\\left(-\\frac12\\right)=\\frac{33}{8}\\)."
      ],
      [
       "\\(\\left(-\\frac12,0\\right)\\)",
       "The 0 here is the value of f', not of f. The y of the point must come from the original function."
      ],
      [
       "\\(\\left(\\frac12,\\frac{21}{8}\\right)\\)",
       "The factor \\(2x+1\\) is zero at \\(-\\frac12\\), not at \\(+\\frac12\\). At \\(\\frac12\\) the slope is 3, not 0."
      ]
     ],
     "src": "Revision sheet",
     "a": 1
    },
    {
     "q": "For \\(f(x)=x^3+6x^2+9x\\), the second derivative test at \\(x=-3\\) gives",
     "o": [
      [
       "\\(f''(-3)=6\\), local minimum",
       "6 is the value of \\(f''\\) at \\(x=-1\\), the other critical value, where the minimum is."
      ],
      [
       "\\(f''(-3)=0\\), no information",
       "\\(f(-3)=0\\) and \\(f'(-3)=0\\), but the second derivative there is \\(-18+12=-6\\)."
      ],
      [
       "\\(f''(-3)=-6\\), local maximum",
       "Correct. \\(f''(x)=6x+12\\), so \\(f''(-3)=-6\\) is negative: concave down, a maximum at \\((-3,0)\\)."
      ],
      [
       "\\(f''(-3)=-6\\), local minimum",
       "The number is right but the conclusion is reversed: negative means concave down, which is a peak."
      ]
     ],
     "src": "Lecture example",
     "a": 2
    },
    {
     "q": "How many relative extreme points does \\(f(x)=x^3-6x^2+12x-5\\) have?",
     "o": [
      [
       "None",
       "Correct. \\(f'(x)=3(x-2)^2\\) is zero at 2 but positive on both sides, so the function always increases."
      ],
      [
       "One, at (2, 3)",
       "(2, 3) is the inflection point. The slope is zero there but does not change sign."
      ],
      [
       "One, at (0, −5)",
       "(0, −5) is the y-intercept. The slope there is 12, so the graph is simply rising."
      ],
      [
       "Two",
       "A cubic can have two, but only if f' has two different zeros. Here \\(3(x-2)^2\\) has one repeated zero."
      ]
     ],
     "src": "Lecture example",
     "a": 0
    },
    {
     "q": "\\(\\lim_{x\\to\\infty}\\frac{10x^2+100}{5x^2-8}\\) equals",
     "o": [
      [
       "0",
       "0 is the answer when the denominator has the higher power. Here both have power 2."
      ],
      [
       "−12.5",
       "This is \\(\\frac{100}{-8}\\), the ratio of the constants. Those terms vanish after dividing by \\(x^2\\)."
      ],
      [
       "\\(\\infty\\)",
       "Infinity is the answer when the numerator has the higher power, as in \\(\\frac{10x^3+100}{x^2-30}\\)."
      ],
      [
       "2",
       "Correct. Dividing by \\(x^2\\) gives \\(\\frac{10+0}{5-0}=2\\), so \\(y=2\\) is a horizontal asymptote."
      ]
     ],
     "src": "Lecture example",
     "a": 3
    },
    {
     "q": "For \\(x\\gt 0\\), the function \\(f(x)=\\frac{12}{x}+3x+1\\) has its minimum at",
     "o": [
      [
       "\\(x=4\\)",
       "From \\(3x^2=12\\) we get \\(x^2=4\\); the square root was forgotten."
      ],
      [
       "\\(x=2\\)",
       "Correct. \\(f'(x)=-\\frac{12}{x^2}+3=0\\) gives \\(x=2\\), and \\(f''(x)=\\frac{24}{x^3}\\) is positive there."
      ],
      [
       "\\(x=13\\)",
       "13 is the minimum <b>value</b> \\(f(2)=6+6+1\\), not the x where it happens."
      ],
      [
       "\\(x=0\\)",
       "f is not defined at 0; the y-axis is a vertical asymptote of this graph."
      ]
     ],
     "src": "Lecture example",
     "a": 1
    },
    {
     "q": "Two positive numbers satisfy \\(x+y=6\\). The largest value of \\(Q=x^2y\\) is",
     "o": [
      [
       "27",
       "27 is Q at \\(x=y=3\\). Equal numbers maximize the product xy, not \\(x^2y\\)."
      ],
      [
       "4",
       "4 is the value of x that gives the maximum, not the value of Q itself."
      ],
      [
       "32",
       "Correct. Substituting \\(y=6-x\\) gives \\(Q=6x^2-x^3\\); \\(Q'=3x(4-x)=0\\) at \\(x=4\\), so \\(y=2\\) and \\(Q=16\\cdot2\\)."
      ],
      [
       "16",
       "16 is Q at \\(x=2,\\ y=4\\): the two numbers were swapped."
      ]
     ],
     "src": "Lecture example",
     "a": 2
    },
    {
     "q": "A wind shelter has a back, two square sides of side x, and a top, with volume \\(x^2y=250\\) cubic feet. The least canvas is used when",
     "o": [
      [
       "\\(x=5,\\ y=10\\)",
       "Correct. With y replaced, \\(A=2x^2+\\frac{500}{x}\\). Setting \\(A'=0\\) gives \\(x^3=125\\), so \\(x=5\\) and \\(y=\\frac{250}{25}=10\\)."
      ],
      [
       "\\(x=10,\\ y=5\\)",
       "The two lengths are swapped; the volume would be \\(100\\cdot5=500\\), not 250."
      ],
      [
       "\\(x=5,\\ y=50\\)",
       "y was found from \\(\\frac{250}{x}\\) instead of \\(\\frac{250}{x^2}\\); the volume would be 1250."
      ],
      [
       "\\(x=125,\\ y=\\frac{2}{125}\\)",
       "125 is \\(x^3\\); the cube root was not taken, so the side is far too long."
      ]
     ],
     "src": "Lecture example",
     "a": 0
    },
    {
     "q": "A ball's height is \\(f(t)=-12t^2+32t+150\\) feet. It reaches its maximum height at",
     "o": [
      [
       "\\(t=\\frac34\\) s",
       "The fraction is upside down: \\(24t=32\\) gives \\(t=\\frac{32}{24}\\), not \\(\\frac{24}{32}\\)."
      ],
      [
       "\\(t=\\frac{514}{3}\\) s",
       "\\(\\frac{514}{3}\\) is the maximum height in feet, not the time."
      ],
      [
       "\\(t=\\frac83\\) s",
       "This solves \\(-12t+32=0\\): the 2 from the power rule was forgotten in the derivative."
      ],
      [
       "\\(t=\\frac43\\) s",
       "Correct. \\(f'(t)=-24t+32=0\\) gives \\(\\frac43\\); f' is positive before it and negative after it."
      ]
     ],
     "src": "Book",
     "a": 3
    },
    {
     "q": "After a drug is taken, \\(f(t)\\) is the amount in the blood. When is the amount decreasing the fastest?",
     "o": [
      [
       "When \\(f'(t)=0\\)",
       "Then the amount is not changing at that moment: it is at a peak or a low point."
      ],
      [
       "When \\(f(t)\\) is smallest",
       "That is the lowest <b>amount</b>. The question is about the <b>rate</b>, which is f'."
      ],
      [
       "When \\(f'(t)\\) is smallest",
       "Correct. The most negative slope is the fastest fall; on the slide's graph this is at \\(t=4\\)."
      ],
      [
       "When \\(f''(t)\\) is largest",
       "f'' tells how the slope changes (the concavity), not how fast the amount itself falls."
      ]
     ],
     "src": "Lecture example",
     "a": 2
    },
    {
     "q": "An inflection point is a point where the graph changes from increasing to decreasing.",
     "o": [
      [
       "True",
       "That describes a relative maximum. An inflection point is about concavity, as slide 8 warns."
      ],
      [
       "False",
       "Correct. At an inflection point the graph changes its <b>concavity</b>; it may keep rising through it."
      ]
     ],
     "a": 1
    },
    {
     "q": "The local maximum <b>value</b> of \\(f(x)=x^3-27x\\) is",
     "o": [
      [
       "−3",
       "−3 is the x where the maximum happens; the question asks for the value of f there."
      ],
      [
       "−54",
       "−54 is the local <b>minimum</b> value, reached at \\(x=3\\): \\(f(3)=27-81\\)."
      ],
      [
       "0",
       "0 is \\(f'(-3)\\), and also \\(f(0)\\), which is the inflection point of this graph."
      ],
      [
       "54",
       "Correct. The derivative \\(3(x+3)(x-3)\\) goes from + to − at −3, and there \\(f(-3)=-27+81=54\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "The function \\(f(x)=-x^3+3x^2+9x\\) is increasing on",
     "o": [
      [
       "\\((-1,3)\\)",
       "Correct. \\(f'(x)=-3(x+1)(x-3)\\) is positive only between the zeros: \\(f'(0)=9\\)."
      ],
      [
       "\\((-\\infty,-1)\\cup(3,\\infty)\\)",
       "This is the usual pattern +, −, +, but the leading coefficient is negative, so it is reversed: \\(f'(4)=-15\\)."
      ],
      [
       "\\((-3,1)\\)",
       "The zeros of \\(x^2-2x-3\\) are −1 and 3; here their signs were swapped."
      ],
      [
       "\\((-\\infty,1)\\)",
       "This is where f is concave up (\\(f''=-6x+6\\gt 0\\)), not where it is increasing."
      ]
     ],
     "a": 0
    },
    {
     "q": "The inflection points of \\(f(x)=x^4-4x^3\\) are at",
     "o": [
      [
       "\\(x=2\\) only",
       "\\(x=0\\) also counts: \\(f''(-1)=36\\) and \\(f''(1)=-12\\), so the sign changes there too."
      ],
      [
       "\\(x=0\\) and \\(x=3\\)",
       "These are the zeros of the <b>first</b> derivative \\(4x^2(x-3)\\), so they are critical values."
      ],
      [
       "\\(x=0\\) and \\(x=2\\)",
       "Correct. \\(f''(x)=12x^2-24x=12x(x-2)\\) changes sign at both of its zeros, 0 and 2."
      ],
      [
       "\\(x=0\\) and \\(x=4\\)",
       "These are the zeros of f itself, where the graph meets the x-axis."
      ]
     ],
     "a": 2
    },
    {
     "q": "On the closed interval \\([0,3]\\), the absolute maximum of \\(f(x)=x^3-12x+1\\) is",
     "o": [
      [
       "17",
       "\\(f(-2)=17\\), but −2 is outside the interval \\([0,3]\\), so it cannot be used."
      ],
      [
       "1",
       "Correct. Compare \\(f(0)=1\\), \\(f(2)=-15\\) and \\(f(3)=-8\\): the largest is 1, at the endpoint 0."
      ],
      [
       "−8",
       "\\(f(3)=-8\\) is the other endpoint, and it is smaller than \\(f(0)=1\\)."
      ],
      [
       "−15",
       "\\(f(2)=-15\\) is the absolute <b>minimum</b> on this interval."
      ]
     ],
     "a": 1
    },
    {
     "q": "If \\(f'(a)\\gt 0\\) and \\(f''(a)\\lt 0\\), then near \\(x=a\\) the graph is",
     "o": [
      [
       "decreasing and concave up",
       "Both signs were read the wrong way round: \\(f'\\gt 0\\) means rising, \\(f''\\lt 0\\) means a cap."
      ],
      [
       "increasing and concave up",
       "Increasing is right, but concave up needs a positive second derivative."
      ],
      [
       "decreasing and concave down",
       "Concave down is right, but a positive first derivative means the graph rises."
      ],
      [
       "increasing and concave down",
       "Correct. It rises, but flatter and flatter: scenario 2 in the lecture's table."
      ]
     ],
     "a": 3
    },
    {
     "q": "If \\(f''(a)=0\\), then f must have an inflection point at \\(x=a\\).",
     "o": [
      [
       "True",
       "\\(f''(a)=0\\) gives only a possible inflection point; the concavity must be tested on both sides."
      ],
      [
       "False",
       "Correct. The sign of f'' must also change: \\(f(x)=x^4\\) has \\(f''(0)=0\\) but no inflection point."
      ]
     ],
     "a": 1
    },
    {
     "q": "A rectangle must have area 36 cm². The smallest possible perimeter is",
     "o": [
      [
       "12 cm",
       "12 is \\(x+y=6+6\\), only half of the perimeter \\(2x+2y\\)."
      ],
      [
       "26 cm",
       "This is the 4 by 9 rectangle. Its area is 36, but its perimeter is not the smallest."
      ],
      [
       "24 cm",
       "Correct. \\(P=2x+\\frac{72}{x}\\), \\(P'=2-\\frac{72}{x^2}=0\\) gives \\(x=6\\), so a 6 by 6 square."
      ],
      [
       "36 cm",
       "36 is the area given in the question (the constraint), not the perimeter."
      ]
     ],
     "a": 2
    },
    {
     "q": "The local maximum value of the function \\(f(x)=x^3-3x^2-9x+1\\) at \\(-2\\le x\\le 6\\) is",
     "o": [
      [
       "-2",
       "−2 is the left end of the interval, where \\(f(-2)=-1\\) is the lowest point nearby, so it is a local minimum."
      ],
      [
       "(-1,6),(6,55)",
       "Correct. \\(f'(x)=3(x+1)(x-3)\\) changes from + to − at \\(x=-1\\), where \\(f(-1)=6\\). On this closed interval the function is also rising up to the end \\(x=6\\), where \\(f(6)=55\\). The lecture counts both: \"Local maximum: (−1, 6) and (6, 55)\". (L5, Graphs on closed intervals)"
      ],
      [
       "(2,1),(3,1)",
       "These points are not on the graph: \\(f(2)=-21\\) and \\(f(3)=-26\\), and 3 is a local minimum."
      ],
      [
       "\\(4x\\)",
       "A maximum is a point or a number; \\(4x\\) is a changing expression."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "The function \\(f(x)=4x-x^2\\) has the maximum at x =",
     "o": [
      [
       "2",
       "Correct. \\(f'(x)=4-2x=0\\) gives \\(x=2\\), and \\(f''(x)=-2\\lt 0\\), so it is a maximum. (L5, Second Derivative Test)"
      ],
      [
       "-2",
       "At \\(x=-2\\) the slope is \\(4+4=8\\), not zero, so there is no maximum there."
      ],
      [
       "4",
       "4 is the maximum <b>value</b> \\(f(2)=4\\), but the question asks for x."
      ],
      [
       "0",
       "At \\(x=0\\) the slope is 4, so the function is still rising there."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22, Exam 2018/19"
    },
    {
     "q": "The largest open interval over which \\(f(x)=x^3-12x^2+36x+1\\) is increasing is",
     "o": [
      [
       "(2, 6)",
       "Here the function decreases, because the slope is negative: \\(f'(4)=3(2)(-2)=-12\\)."
      ],
      [
       "\\((-\\infty,2)\\)",
       "It is increasing there, but also after 6: \\(f'(7)=15\\), so this is only a part of the answer."
      ],
      [
       "\\((-\\infty,6)\\)",
       "It contains (2, 6), where the function decreases: \\(f'(4)=-12\\)."
      ],
      [
       "\\((-\\infty,2)\\cup(6,\\infty)\\)",
       "Correct. \\(f'(x)=3(x-2)(x-6)\\) is positive for \\(x\\lt 2\\) and for \\(x\\gt 6\\). (L5, First Derivative Rule)"
      ]
     ],
     "a": 3,
     "src": "Exam 2021/22"
    },
    {
     "q": "The graph of \\(g(x)=x^3-6x^2\\) has a point of inflection at x =",
     "o": [
      [
       "2",
       "Correct. \\(g''(x)=6x-12=0\\) at \\(x=2\\), and its sign changes there. (L5, Test for Inflection Points)"
      ],
      [
       "−2",
       "\\(g''(-2)=-24\\), not zero, so the graph is simply concave down there."
      ],
      [
       "6",
       "6 is where the graph crosses the x-axis (\\(g(6)=0\\)); \\(g''(6)=24\\)."
      ],
      [
       "3",
       "\\(g''(3)=6\\), not zero, so the graph is already concave up there."
      ]
     ],
     "a": 0,
     "src": "Exam 2018/19"
    },
    {
     "q": "The function \\(f(x)=3x^4-8x^3+1\\) has a local maximum point at",
     "o": [
      [
       "(0, 1)",
       "The slope is zero at 0 but the function decreases before and after it (\\(f'(-1)=-36\\), \\(f'(1)=-12\\))."
      ],
      [
       "(2, −15)",
       "This is the local <b>minimum</b> point: the slope goes from − to + at \\(x=2\\)."
      ],
      [
       "(2, 0)",
       "This point is not on the graph: \\(f(2)=48-64+1=-15\\), not 0."
      ],
      [
       "Hasn't maximum",
       "Correct. \\(f'(x)=12x^2(x-2)\\) is negative on both sides of 0 and changes only at 2, from − to +. So there is a minimum at 2 and no local maximum. (L5, First Derivative Test; solved in the section)"
      ]
     ],
     "a": 3,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "The largest open interval over which \\(f(x)=3x^4-8x^3+1\\) is increasing is",
     "o": [
      [
       "(0, 2)",
       "Here it decreases: \\(f'(1)=12(1)(-1)=-12\\), which is a negative slope."
      ],
      [
       "\\((-\\infty,2)\\)",
       "On this whole interval the slope is negative or zero, so the function decreases."
      ],
      [
       "\\((2,\\infty)\\)",
       "Correct. \\(f'(x)=12x^2(x-2)\\) is positive only for \\(x\\gt 2\\). (L5, First Derivative Rule)"
      ],
      [
       "\\((-\\infty,0)\\cup(2,\\infty)\\)",
       "Before 0 it decreases too: \\(f'(-1)=12(1)(-3)=-36\\), so only the second part is right."
      ]
     ],
     "a": 2,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "The graph of \\(g(x)=x^4-12x^3\\) has a local minimum point at x =",
     "o": [
      [
       "9",
       "Correct. \\(g'(x)=4x^2(x-9)\\) changes from − to + at \\(x=9\\) only. (L5, First Derivative Test)"
      ],
      [
       "0",
       "The slope is 0 there, but it is negative on both sides, so it is neither a maximum nor a minimum."
      ],
      [
       "0 and 6",
       "0 and 6 are the zeros of \\(g''(x)=12x(x-6)\\): they are inflection points."
      ],
      [
       "hasn't minimum",
       "There is one at 9: \\(g(9)=6561-8748=-2187\\), the lowest value of the graph."
      ]
     ],
     "a": 0,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "The largest open interval over which \\(f(x)=x^3-3x^2-9x+3\\) is decreasing is",
     "o": [
      [
       "(−1, 3)",
       "Correct. \\(f'(x)=3(x+1)(x-3)\\) is negative between −1 and 3. (L5, First Derivative Rule; First rev, the same function)"
      ],
      [
       "(−1, 8)",
       "(−1, 8) is the local maximum <b>point</b>; as an interval it also contains 5, where \\(f'(5)=36\\)."
      ],
      [
       "(3, −24)",
       "(3, −24) is the local minimum <b>point</b>, not an interval."
      ],
      [
       "\\((-\\infty,-1)\\cup(3,\\infty)\\)",
       "On these two parts the function increases: \\(f'(-2)=15\\) and \\(f'(4)=15\\)."
      ]
     ],
     "a": 0,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "The local minimum point of the graph \\(f(x)=x^3-3x^2-9x+3\\) is",
     "o": [
      [
       "(−1, 3)",
       "(−1, 3) is the interval where f decreases; as a point it is not on the graph because \\(f(-1)=8\\)."
      ],
      [
       "(−1, 8)",
       "This is the local <b>maximum</b> point: the slope goes from + to − there."
      ],
      [
       "(3, −24)",
       "Correct. The slope changes from − to + at \\(x=3\\), and \\(f(3)=27-27-27+3=-24\\). (L5, First Derivative Test; First rev)"
      ],
      [
       "\\((-\\infty,-1)\\cup(3,\\infty)\\)",
       "This is a set of intervals (where f increases), not a point."
      ]
     ],
     "a": 2,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "The largest open interval over which \\(f(x)=x^3-3x^2-9x+3\\) is concave down is",
     "o": [
      [
       "\\((-8,\\infty)\\)",
       "It mixes the y value −8 of the inflection point with x values, and contains \\(x=2\\), where \\(f''(2)=6\\)."
      ],
      [
       "(1, −8)",
       "(1, −8) is the inflection <b>point</b>, not an interval."
      ],
      [
       "\\((1,\\infty)\\)",
       "Here the graph is concave <b>up</b>: \\(f''(2)=6\\) is positive."
      ],
      [
       "\\((-\\infty,1)\\)",
       "Correct. \\(f''(x)=6x-6\\) is negative for \\(x\\lt 1\\). (L5, Second Derivative Rule; First rev)"
      ]
     ],
     "a": 3,
     "src": "Midterm 2018/19 Model B"
    },
    {
     "q": "The maximum value of the function \\(f(x)=4x-x^2\\) is",
     "o": [
      [
       "4",
       "Correct. \\(f'(x)=4-2x=0\\) at \\(x=2\\), and the maximum <b>value</b> is \\(f(2)=8-4=4\\). (L5, Second Derivative Test)"
      ],
      [
       "2",
       "2 is the place x where the maximum happens; the question asks for the value."
      ],
      [
       "0",
       "0 is \\(f(0)\\) and \\(f(4)\\), where the graph crosses the x-axis."
      ],
      [
       "-2",
       "−2 is the second derivative \\(f''(x)\\); it only tells us that the point is a maximum."
      ],
      [
       "None of all.",
       "The right value 4 is in the list as choice a."
      ]
     ],
     "a": 0,
     "src": "Exam 2017/18"
    }
   ]
  },
  {
   "n": 6,
   "title": "Exponential and Logarithm Functions",
   "notes": [
    {
     "h": "Exponential functions, their six laws, and equations in powers",
     "pts": [
      "<b>Exponential function:</b> a function whose <b>exponent is the independent variable</b>. Example: \\(y=3^x\\). Do not mix it with a power function such as \\(x^3\\), where the variable is the base.",
      "<b>The six properties</b> are in the box above, in the lecture's order (i) to (vi). They work for any positive bases \\(a\\) and \\(b\\).",
      "<b>Method, \"write in the form \\(b^{kx}\\)\":</b> (1) write every number as a power of the same base; (2) multiply powers of powers; (3) add the exponents of a product and subtract those of a quotient.",
      "<b>Lecture example (a)</b>, form \\(3^{kx}\\). Since \\(81=3^4\\):\\[\\left(\\tfrac{1}{81}\\right)^{x/2}=(3^{-4})^{x/2}\\]\\[=3^{-4(x/2)}=3^{-2x}\\]So \\(k=-2\\).",
      "<b>Lecture example (b)</b>, form \\(2^{kx}\\). The bottom is \\(2\\cdot 2^{-x}=2^{1-x}\\):\\[\\frac{2^{5x+1}}{2\\cdot 2^{-x}}=\\frac{2^{5x+1}}{2^{1-x}}\\]\\[=2^{5x+1-(1-x)}=2^{6x}\\]So \\(k=6\\). Keep the bracket when you subtract the exponent.",
      "<b>Method, equation with the same power in every term:</b> (1) move everything to one side; (2) take \\(b^x\\) out as a common factor; (3) set each factor equal to zero; (4) drop the factor \\(b^x\\), because <b>\\(b^x\\) is never zero</b>.",
      "<b>Lecture example:</b> solve \\((2-3x)5^x+4\\cdot 5^x=0\\).\\[5^x[(2-3x)+4]=0\\]\\[5^x[6-3x]=0\\]\\(5^x\\ne 0\\), so \\(6-3x=0\\) and \\(x=2\\). Check: \\((2-6)\\cdot 25+4\\cdot 25=0\\)."
     ],
     "formula": [
      "b^x * b^y = b^(x+y)",
      "b^(-x) = 1 / b^x",
      "b^x / b^y = b^(x-y)",
      "(b^y)^x = b^(xy)",
      "a^x * b^x = (ab)^x",
      "a^x / b^x = (a/b)^x"
     ],
     "fig": [
      "ca-powerlaws"
     ],
     "figAt": {
      "ca-powerlaws": 6
     },
     "figH": {
      "ca-powerlaws": "Three examples of the lecture, line by line"
     }
    },
    {
     "h": "Graphs of exponential functions and of e^(kx)",
     "pts": [
      "<b>Figure in the lecture:</b> \\(y=5^x\\), \\(y=(1.8)^x\\) and \\(y=(1.1)^x\\) rise, \\(y=(0.5)^x\\) falls, and all four cross at \\((0,1)\\). The bigger the base, the steeper the rise.",
      "<b>Rule:</b> no matter what \\(b\\) is (except 1), the graph of \\(y=b^x\\) has a y-intercept of 1. If \\(0\\lt b\\lt 1\\) the function is <b>decreasing</b>. If \\(b\\gt 1\\) it is <b>increasing</b>.",
      "<b>The functions \\(e^{kx}\\)</b> occur in many applications. The table gives the four properties for \\(k\\) positive and for \\(k\\) negative. In both cases the curve is <b>concave up</b>, because \\(y''=k^2e^{kx}\\gt 0\\)."
     ],
     "table": [
      [
       "Property",
       "k positive",
       "k negative"
      ],
      [
       "Point",
       "(0, 1) is on the graph",
       "(0, 1) is on the graph"
      ],
      [
       "Position",
       "strictly above the x-axis (\\(e^{kx}\\) is never zero)",
       "strictly above the x-axis"
      ],
      [
       "Asymptote",
       "the x-axis, as x becomes large negatively",
       "the x-axis, as x becomes large positively"
      ],
      [
       "Shape",
       "always increasing and concave up",
       "always decreasing and concave up"
      ]
     ],
     "fig": [
      "ca-basefamily"
     ],
     "figAt": {
      "ca-basefamily": 2
     },
     "figH": {
      "ca-basefamily": "Change the base: rising or falling?"
     }
    },
    {
     "h": "The number e and the derivatives of b^x and e^x",
     "pts": [
      "<b>\\(e\\)</b> is an <b>irrational number, approximately equal to 2.718281828</b>, such that the function \\(f(x)=b^x\\) has a <b>slope of 1 at \\(x=0\\)</b> when \\(b=e\\).",
      "<b>Derivative of \\(b^x\\):</b>\\[\\frac{d}{dx}(b^x)=m\\,b^x\\]where \\(m\\) is the slope of \\(b^x\\) at \\(x=0\\). The doctors added on the slide that <b>\\(m=\\ln b\\)</b>. So \\(\\frac{d}{dx}(5^x)=5^x\\ln 5\\).",
      "<b>Derivative of \\(e^x\\):</b> here \\(m=\\ln e=1\\), so\\[\\frac{d}{dx}(e^x)=1\\cdot e^x=e^x\\]The function equals its own derivative.",
      "<b>Common mistake:</b> using the power rule. \\(\\frac{d}{dx}(e^x)\\) is <b>not</b> \\(xe^{x-1}\\), and \\(\\frac{d}{dx}(3^x)\\) is <b>not</b> \\(x3^{x-1}\\). The power rule is only for a variable base with a constant exponent.",
      "<b>Product and quotient with \\(e^x\\):</b> section example \\(y=x^2e^{-x}\\).\\[y'=2xe^{-x}+x^2(-e^{-x})\\]\\[=e^{-x}(2x-x^2)\\]Always finish by taking \\(e^{(\\ldots)}\\) out as a common factor."
     ],
     "formula": [
      "d/dx (b^x) = b^x * ln b",
      "d/dx (e^x) = e^x"
     ],
     "fig": [
      "ca-slope-e"
     ],
     "figAt": {
      "ca-slope-e": 2
     },
     "figH": {
      "ca-slope-e": "Hunt for e: the base with slope 1 at zero"
     }
    },
    {
     "h": "Chain rule: derivative of e^(g(x)) and b^(g(x))",
     "pts": [
      "<b>Chain rule for exponential functions:</b> let \\(g(x)\\) be any differentiable function. Then\\[\\frac{d}{dx}(e^{g(x)})=e^{g(x)}g'(x)\\]With \\(u=g(x)\\) it is written \\(\\frac{d}{dx}(e^u)=e^u\\frac{du}{dx}\\).",
      "<b>Method (3 steps):</b> (1) copy the exponential without any change; (2) differentiate the exponent alone; (3) multiply. If the base is not \\(e\\), multiply also by \\(\\ln b\\).",
      "<b>Example of the exam type:</b> \\(y=e^{(2x+5)^3}\\). The exponent needs its own chain rule: \\(g'=3(2x+5)^2\\cdot 2=6(2x+5)^2\\).\\[y'=6(2x+5)^2e^{(2x+5)^3}\\]",
      "<b>Lecture example:</b> \\(g(x)=(e^{-2x}-2x)^3\\). The outside is a power, so start with the general power rule.\\[g'=3(e^{-2x}-2x)^2\\cdot\\frac{d}{dx}(e^{-2x}-2x)\\]\\[g'=3(e^{-2x}-2x)^2(-2e^{-2x}-2)\\]",
      "<b>Section rule:</b> for \\(y=a^{F(x)}\\) with \\(a\\) positive and \\(a\\ne 1\\):\\[y'=a^{F(x)}\\cdot F'(x)\\cdot\\ln a\\]If \\(a=e\\) then \\(\\ln e=1\\) and the last factor disappears.",
      "<b>Section example 1:</b> \\(y=e^{x^2+2x+1}-2^{3x}\\).\\[y'=(2x+2)e^{x^2+2x+1}\\]\\[\\quad-3\\ln 2\\cdot 2^{3x}\\]",
      "<b>Section example 3:</b> \\(y=\\sqrt{e^{2x}-1}=(e^{2x}-1)^{1/2}\\).\\[y'=\\tfrac12(e^{2x}-1)^{-1/2}\\cdot 2e^{2x}\\]\\[=\\frac{e^{2x}}{\\sqrt{e^{2x}-1}}\\]",
      "<b>Course book example:</b> \\(h(x)=\\frac{3^x}{3^x+2}\\), quotient rule with \\((3^x)'=3^x\\ln 3\\).\\[h'=\\frac{3^x\\ln 3(3^x+2)-3^x\\ln 3\\cdot 3^x}{(3^x+2)^2}\\]\\[=\\frac{2\\cdot 3^x\\ln 3}{(3^x+2)^2}\\]",
      "<b>Two misprints in the course book</b> (page 105): it writes \\(g''(x)\\) in the rule for \\(b^{g(x)}\\), and \\((3x+2)^2\\) in the last line of this example. The right forms are \\(g'(x)\\) and \\((3^x+2)^2\\). ‡"
     ],
     "formula": [
      "d/dx e^(g(x)) = e^(g(x)) * g'(x)",
      "d/dx b^(g(x)) = b^(g(x)) * g'(x) * ln b"
     ],
     "fig": [
      "ca-exp-chain"
     ],
     "figAt": {
      "ca-exp-chain": 4
     },
     "figH": {
      "ca-exp-chain": "Copy, times the exponent ′, times ln b"
     }
    },
    {
     "h": "Tangent lines to exponential curves",
     "pts": [
      "<b>Method:</b> (1) differentiate; (2) put the \\(x\\) of the point (and the \\(y\\), if the curve is implicit) to get the slope \\(m\\); (3) use \\(y-y_1=m(x-x_1)\\); (4) simplify to \\(y=mx+b\\).",
      "<b>Lecture example:</b> tangent to \\(y=\\frac{e^x}{x+e^x}\\) at \\((0,1)\\). Quotient rule:\\[y'=\\frac{(x+e^x)e^x-e^x(1+e^x)}{(x+e^x)^2}\\]\\[=\\frac{e^x[(x+e^x)-(1+e^x)]}{(x+e^x)^2}\\]\\[=\\frac{e^x(x-1)}{(x+e^x)^2}\\]",
      "<b>Slope at \\(x=0\\):</b>\\[y'(0)=\\frac{e^0(0-1)}{(0+e^0)^2}=\\frac{-1}{1}=-1\\]<b>Line:</b> \\(y-1=-1(x-0)\\), so \\(y=-x+1\\).",
      "<b>Implicit curve</b> (solved in the section, asked twice in finals): \\(y^2+ye^x=e^{2x}+1\\) at \\((0,1)\\). Differentiate both sides; \\(ye^x\\) is a product.\\[2yy'+y'e^x+ye^x=2e^{2x}\\]Put \\(x=0,\\ y=1\\): \\(2y'+y'+1=2\\), so \\(y'=\\frac13\\).\\[y=\\tfrac13x+1\\]"
     ]
    },
    {
     "h": "The natural logarithm, common logarithms, and solving equations",
     "pts": [
      "<b>Definition (graph):</b> given the graph of \\(y=e^x\\), the <b>reflection of that graph about the line \\(y=x\\)</b> is the natural logarithm of \\(x\\), denoted \\(y=\\ln x\\).",
      "<b>Definition (meaning):</b> for each positive number \\(x\\), \\(\\ln x\\) is that <b>exponent to which we must raise \\(e\\)</b> in order to get \\(x\\). So \\(\\ln x=y\\) means \\(e^y=x\\).",
      "<b>Properties of the graph:</b> (1) the point \\((1,0)\\) is on it, because \\((0,1)\\) is on \\(y=e^x\\); (2) \\(\\ln x\\) is defined <b>only for positive \\(x\\)</b>; (3) it is negative for \\(x\\) between 0 and 1; (4) positive for \\(x\\) greater than 1; (5) it is <b>increasing and concave down</b>.",
      "<b>Other bases:</b> \\(b^x=e^{kx}\\) where \\(k=\\ln b\\). For example \\(2^x=e^{x\\ln 2}\\). This is why \\(\\ln b\\) appears in the derivative of \\(b^x\\).",
      "<b>Common logarithm:</b> a logarithm to the <b>base 10</b>. \\(\\log_{10}100=2\\), \\(\\log_{10}1000=3\\), \\(\\log_{10}10{,}000=4\\). When a sheet writes \\(\\log x\\) with no base, it means base 10.",
      "<b>Lecture example, simplify:</b>\\[e^{\\ln 3-2\\ln x}=\\frac{e^{\\ln 3}}{e^{2\\ln x}}=\\frac{3}{e^{\\ln x^2}}=\\frac{3}{x^2}\\]First move the 2 up as a power, then let \\(e\\) and \\(\\ln\\) cancel.",
      "<b>Method, unknown in the exponent:</b> (1) join all exponentials into one; (2) isolate it; (3) take \\(\\ln\\) of both sides; (4) solve the simple equation that is left.",
      "<b>Lecture example:</b> \\((e^x)^2\\cdot e^{2-3x}=4\\).\\[e^{2x}\\cdot e^{2-3x}=4\\]\\[e^{2-x}=4\\]\\[2-x=\\ln 4\\]\\[x=2-\\ln 4\\approx 0.614\\]",
      "<b>Method, unknown inside \\(\\ln\\):</b> (1) isolate the logarithm; (2) rewrite in exponential form; (3) solve; (4) check that the inside is positive.",
      "<b>Lecture example:</b> \\(5\\ln 2x=8\\).\\[\\ln 2x=1.6\\]\\[2x=e^{1.6}\\]\\[x=\\frac{e^{1.6}}{2}\\approx 2.477\\]"
     ],
     "formula": [
      "ln 1 = 0",
      "ln e = 1",
      "e^(ln x) = x     for x > 0",
      "ln(e^x) = x     for any x",
      "b^x = e^(kx)     where k = ln b"
     ],
     "fig": [
      "ca-ln-mirror"
     ],
     "figAt": {
      "ca-ln-mirror": 2
     },
     "figH": {
      "ca-ln-mirror": "ln x is e to the x in the mirror"
     }
    },
    {
     "h": "Derivative rules for logarithms",
     "pts": [
      "<b>Method for \\(\\ln g(x)\\):</b> write a fraction. The <b>bottom</b> is what is inside the logarithm, the <b>top</b> is its derivative.\\[\\frac{d}{dx}\\ln g(x)=\\frac{g'(x)}{g(x)}\\]",
      "<b>Proof that \\((\\ln x)'=\\frac1x\\)</b> (course book): if \\(y=\\ln x\\) then \\(e^y=x\\). Differentiate both sides with respect to \\(x\\):\\[e^y\\frac{dy}{dx}=1\\]\\[\\frac{dy}{dx}=\\frac{1}{e^y}=\\frac1x\\]",
      "<b>Figure in the course book:</b> \\(y=\\ln x\\) and \\(y'=\\frac1x\\) for \\(x\\gt 0\\). The slope is large near 0 and gets smaller, but it is always positive, so \\(\\ln x\\) always increases.",
      "<b>Easy examples.</b> Section: \\(y=\\ln(x^2+1)\\) gives \\(y'=\\frac{2x}{x^2+1}\\). Book: \\(f(x)=\\ln(x^3+3x-4)\\) gives\\[f'(x)=\\frac{3x^2+3}{x^3+3x-4}\\]",
      "<b>Power on the inside, \\(\\ln(g)^n\\):</b> bring the power down first. Section: \\(y=\\ln(3-x)^4=4\\ln(3-x)\\).\\[y'=\\frac{4(-1)}{3-x}=\\frac{-4}{3-x}\\]Do not forget the \\(-1\\).",
      "<b>Book exercise:</b> \\(f(x)=\\ln(3x+2)^5=5\\ln(3x+2)\\).\\[f'(x)=5\\cdot\\frac{3}{3x+2}=\\frac{15}{3x+2}\\]This is exactly the type of the last finals.",
      "<b>Power on the whole logarithm, \\([\\ln g]^n\\):</b> now use the general power rule. Lecture: \\(y=[\\ln(e^{2x}+1)]^2\\).\\[y'=2\\ln(e^{2x}+1)\\cdot\\frac{1}{e^{2x}+1}\\cdot 2e^{2x}\\]\\[=\\frac{4e^{2x}\\ln(e^{2x}+1)}{e^{2x}+1}\\]",
      "<b>Compare:</b> \\(\\ln x^3=3\\ln x\\) has derivative \\(\\frac3x\\), but \\((\\ln x)^3\\) has derivative \\(\\frac{3(\\ln x)^2}{x}\\). Look first at <b>where the power is</b>.",
      "<b>Logarithm to another base:</b>\\[\\frac{d}{dx}\\log_b x=\\frac{1}{x\\ln b}\\]\\[\\frac{d}{dx}\\log_b g(x)=\\frac{g'(x)}{g(x)\\ln b}\\]Same as \\(\\ln\\), with \\(\\ln b\\) added in the bottom."
     ],
     "formula": [
      "d/dx ln x = 1/x              (x > 0)",
      "d/dx ln g(x) = g'(x) / g(x)",
      "d/dx ln|x| = 1/x             (x not 0)",
      "d/dx log_b x = 1 / (x ln b)",
      "d/dx log_b g(x) = g'(x) / (g(x) ln b)"
     ],
     "fig": [
      "ca-ln-power"
     ],
     "figAt": {
      "ca-ln-power": 7
     },
     "figH": {
      "ca-ln-power": "Where is the power? Look before you start"
     }
    },
    {
     "h": "Laws of logarithms: simplify first, then differentiate",
     "pts": [
      "<b>The four laws</b> are for positive \\(x\\) and \\(y\\) and any number \\(b\\). There is <b>no law</b> for \\(\\ln(x+y)\\) or for \\((\\ln x)(\\ln y)\\).",
      "<b>Method, single logarithm:</b> (1) use LIV on every term first, so the numbers go up as powers; (2) minus terms go to the bottom (LIII); (3) plus terms go to the top (LI).",
      "<b>Lecture example:</b> write \\(5\\ln x-\\frac12\\ln y+3\\ln z\\) as a single logarithm.\\[\\ln x^5-\\ln y^{1/2}+\\ln z^3\\]\\[\\ln\\frac{x^5}{y^{1/2}}+\\ln z^3\\]\\[=\\ln\\frac{x^5z^3}{y^{1/2}}\\]",
      "<b>Method, differentiate \\(\\ln\\) of a product or quotient:</b> (1) expand with the laws until each \\(\\ln\\) has one simple bracket; (2) differentiate term by term with \\(\\frac{g'}{g}\\). This avoids the product and quotient rules.",
      "<b>Lecture example:</b> \\(y=\\ln\\frac{\\sqrt x(x+1)^2(x+2)^3}{4x+1}\\).\\[y=\\tfrac12\\ln x+2\\ln(x+1)\\]\\[\\quad+3\\ln(x+2)-\\ln(4x+1)\\]\\[y'=\\frac{1}{2x}+\\frac{2}{x+1}\\]\\[\\quad+\\frac{3}{x+2}-\\frac{4}{4x+1}\\]",
      "<b>Course book example:</b> \\(f(x)=\\ln\\frac{x^2\\sin x}{2x+1}\\).\\[f=2\\ln x+\\ln(\\sin x)-\\ln(2x+1)\\]\\[f'=\\frac2x+\\cot x-\\frac{2}{2x+1}\\]because \\(\\frac{\\cos x}{\\sin x}=\\cot x\\).",
      "<b>Section example 6:</b> \\(y=\\ln(x^2e^{-3x})=2\\ln x-3x\\), because \\(\\ln e^{-3x}=-3x\\).\\[y'=\\frac2x-3\\]",
      "<b>Section example 7:</b> \\(y=\\ln\\sqrt{\\frac{1-x}{1+x}}\\).\\[y=\\tfrac12[\\ln(1-x)-\\ln(1+x)]\\]\\[y'=\\tfrac12\\left(\\frac{-1}{1-x}-\\frac{1}{1+x}\\right)\\]\\[=\\frac{-1}{1-x^2}\\]The board stops at the second line; the last line joins the two fractions."
     ],
     "formula": [
      "LI    ln(xy)  = ln x + ln y",
      "LII   ln(1/x) = - ln x",
      "LIII  ln(x/y) = ln x - ln y",
      "LIV   ln(x^b) = b ln x"
     ],
     "fig": [
      "ca-ln-unpack"
     ],
     "figAt": {
      "ca-ln-unpack": 5
     },
     "figH": {
      "ca-ln-unpack": "Unpack the fraction, one factor at a time"
     }
    },
    {
     "h": "Logarithmic differentiation (including x^x)",
     "pts": [
      "<b>Definition (lecture):</b> given \\(y=f(x)\\), take the natural logarithm of both sides, use logarithmic rules to break up the right side into any number of factors, differentiate each factor, and finally solve for the desired derivative.",
      "<b>When to use it:</b> (1) a complicated product or quotient of several functions; (2) a <b>variable in the base and in the exponent</b>, such as \\(x^x\\) or \\((2x^4+1)^{\\tan x}\\). In case (2) neither the power rule nor the rule of \\(b^x\\) works.",
      "<b>Method (5 steps, course book):</b> (1) take \\(\\ln\\) of both sides; (2) expand with the laws; (3) differentiate both sides, the left side is \\(\\frac{y'}{y}\\); (4) multiply both sides by \\(y\\); (5) replace \\(y\\) by the original function.",
      "<b>Lecture example:</b> \\(f(x)=\\frac{(x-2)^3(x-3)^4}{(x+4)^5}\\).\\[\\ln f=3\\ln(x-2)+4\\ln(x-3)\\]\\[\\quad-5\\ln(x+4)\\]\\[\\frac{f'}{f}=\\frac{3}{x-2}+\\frac{4}{x-3}-\\frac{5}{x+4}\\]\\[f'=\\frac{(x-2)^3(x-3)^4}{(x+4)^5}\\,\\cdot\\]\\[\\left[\\frac{3}{x-2}+\\frac{4}{x-3}-\\frac{5}{x+4}\\right]\\]",
      "<b>Section example 8, \\(y=x^x\\):</b>\\[\\ln y=x\\ln x\\]\\[\\frac{y'}{y}=1\\cdot\\ln x+x\\cdot\\frac1x=\\ln x+1\\]\\[y'=x^x(\\ln x+1)\\]",
      "<b>Section example 9:</b> \\(y=\\frac{(x+1)^4\\sqrt x}{(x-1)^3e^{x^2}}\\).\\[\\ln y=4\\ln(x+1)+\\tfrac12\\ln x\\]\\[\\quad-3\\ln(x-1)-x^2\\]\\[y'=y\\left(\\frac{4}{x+1}+\\frac{1}{2x}-\\frac{3}{x-1}-2x\\right)\\]",
      "<b>Course book example:</b> \\(y=(2x^4+1)^{\\tan x}\\).\\[\\ln y=\\tan x\\cdot\\ln(2x^4+1)\\]\\[\\frac{y'}{y}=\\sec^2x\\,\\ln(2x^4+1)\\]\\[\\quad+\\frac{8x^3}{2x^4+1}\\tan x\\]\\[y'=(2x^4+1)^{\\tan x}\\,\\cdot\\]\\[\\left[\\sec^2x\\ln(2x^4+1)+\\frac{8x^3\\tan x}{2x^4+1}\\right]\\]",
      "<b>When \\(x^x\\) is in the bottom</b> (asked in 2017/2018 and 2018/2019): \\(\\ln\\frac{1}{x^x}=-x\\ln x\\), and its derivative is \\(-(\\ln x+1)=-\\ln x-1\\). Both terms take the minus sign.",
      "<b>Why the book cares about \\(\\frac{f'}{f}\\):</b> it is the rate of change <b>as a portion of the current value</b>, and it equals \\(\\frac{d}{dt}\\ln f(t)\\). If \\(\\frac{f'(t)}{f(t)}=0.01\\), a price rises by about 1 percent per day. On a logarithmic plot 50 to 100 and 100 to 200 take the same space, because both differences equal \\(\\ln 2\\)."
     ],
     "fig": [
      "ca-logdiff"
     ],
     "figAt": {
      "ca-logdiff": 6
     },
     "figH": {
      "ca-logdiff": "Logarithmic differentiation in five steps"
     }
    },
    {
     "h": "Maximum and minimum of functions with e and ln",
     "pts": [
      "<b>Method:</b> (1) find \\(f'\\) and <b>factor out \\(e^x\\)</b>; (2) set \\(f'=0\\), remembering \\(e^x\\ne 0\\); (3) decide max or min with the sign of \\(f'\\) or with \\(f''\\) (negative = maximum, positive = minimum); (4) put \\(x\\) in the <b>original</b> \\(f\\) to get \\(y\\).",
      "<b>Lecture example 1</b> (also First rev, Example 1.4): \\(f(x)=-1+(x-1)^2e^x\\).\\[f'=e^x\\cdot 2(x-1)+(x-1)^2e^x\\]\\[=e^x(x-1)[2+(x-1)]\\]\\[=e^x(x-1)(x+1)\\]So \\(f'=0\\) at \\(x=1\\) and \\(x=-1\\).",
      "<b>The \\(y\\) values:</b>\\[f(-1)=-1+(-2)^2e^{-1}\\]\\[=-1+\\frac4e\\approx 0.472\\]\\[f(1)=-1+0\\cdot e=-1\\]From the graph: <b>relative maximum at \\((-1,\\,0.472)\\)</b>, <b>relative minimum at \\((1,-1)\\)</b>.",
      "<b>The figure and the sign check:</b> the curve comes from near \\(y=-1\\) on the left, rises to the maximum, passes through \\((0,0)\\), falls to the minimum, then rises fast. \\(f'\\) is \\(+\\) before \\(-1\\), \\(-\\) between \\(-1\\) and \\(1\\), and \\(+\\) after \\(1\\).",
      "<b>Lecture example 2:</b> \\(f(x)=\\frac{\\ln x+1}{x}\\), \\(x\\gt 0\\). Quotient rule:\\[f'=\\frac{x\\cdot\\frac1x-(\\ln x+1)}{x^2}=-\\frac{\\ln x}{x^2}\\]\\(f'=0\\) when \\(\\ln x=0\\), so \\(x=e^0=1\\).",
      "<b>Second derivative test for example 2:</b>\\[f''=\\frac{-x+2x\\ln x}{x^4}=\\frac{-1+2\\ln x}{x^3}\\]\\[f''(1)=\\frac{-1+0}{1}=-1\\]Negative, so concave down: a <b>relative maximum</b>. \\(f(1)=\\frac{0+1}{1}=1\\), the point is \\((1,1)\\)."
     ],
     "fig": [
      "ca-hilltop"
     ],
     "figAt": {
      "ca-hilltop": 5
     },
     "figH": {
      "ca-hilltop": "Walk along the curve and watch the sign of f ′"
     }
    },
    {
     "h": "The differential equation y' = ky and the growth and decay model",
     "pts": [
      "<b>Differential equation:</b> generally speaking, an equation that contains a derivative.",
      "<b>Key fact, both directions:</b> \\(y=Ce^{kx}\\) satisfies \\(y'=ky\\). And if \\(y=f(x)\\) satisfies \\(y'=ky\\), then \\(y=Ce^{kx}\\) for some constant \\(C\\).",
      "<b>Lecture example 1:</b> all solutions of \\(y'=\\frac13y\\). Here \\(k=\\frac13\\), so \\(y=Ce^{\\frac13x}\\) with \\(C\\) any constant.",
      "<b>Lecture example 2, initial value:</b> \\(y'=3y\\) and \\(f(0)=\\frac12\\).\\[f(x)=Ce^{3x}\\]\\[\\tfrac12=f(0)=Ce^0=C\\]\\[f(x)=\\tfrac12e^{3x}\\]",
      "<b>Exponential growth:</b> a quantity such that at every instant the <b>rate of increase</b> is <b>proportional to the amount</b> of the quantity at that instant. Example: \\(P(t)=3e^{4t}\\).",
      "<b>Exponential decay:</b> the same with the <b>rate of decrease</b>. Example: \\(P(t)=3e^{-4t}\\). Growth has \\(k\\) positive, decay has \\(k\\) negative.",
      "<b>Method for every word problem:</b> (1) write \\(P(t)=P_0e^{kt}\\), with \\(t=0\\) at the first date; (2) if \\(k\\) is unknown, use the second piece of data and \\(\\ln\\); (3) \"how much?\" means put \\(t\\); (4) \"when?\" means put \\(P\\), divide by \\(P_0\\), take \\(\\ln\\); (5) \"how fast?\" means use \\(P'=kP\\)."
     ],
     "formula": [
      "y' = k y   <=>   y = C e^(kx)",
      "P'(t) = k P(t), P(0) = P0   =>   P(t) = P0 e^(kt)",
      "time to double  = ln 2 / k          (growth)",
      "half-life       = ln 0.5 / k        (decay, k < 0)"
     ]
    },
    {
     "h": "Growth and decay: worked applications",
     "pts": [
      "<b>Quinine (lecture).</b> A 50 mg dose is given; \\(Q'(t)=-0.06\\,Q(t)\\), \\(t\\) in hours. <b>a)</b> Formula:\\[Q(t)=50e^{-0.06t}\\]<b>b)</b> After 24 hours:\\[Q(24)=50e^{-1.44}\\approx 11.8\\ \\text{mg}\\]",
      "<b>c)</b> When does it reach 10 mg?\\[10=50e^{-0.06t}\\]\\[0.2=e^{-0.06t}\\]\\[t=\\frac{\\ln 0.2}{-0.06}\\approx 26.8\\ \\text{hours}\\]",
      "<b>d)</b> Half-life: the time to reach half, 25 mg.\\[25=50e^{-0.06t}\\]\\[t=\\frac{\\ln 0.5}{-0.06}\\approx 11.55\\ \\text{hours}\\]The slide writes 11.5; rounded to one decimal it is 11.6. ‡",
      "<b>World population (lecture and Final 2017/2018).</b> 5.51 billion on January 1, 1993 and 5.88 billion on January 1, 1998; growth is proportional to the population. When is it 7 billion? Take \\(t=0\\) in 1993, so \\(t=5\\) in 1998.\\[5.88=5.51e^{5k}\\]\\[k=\\tfrac15\\ln\\frac{5.88}{5.51}\\approx 0.013\\]",
      "<b>Then solve for 7 billion:</b>\\[7=5.51e^{0.013t}\\]\\[t=\\frac{1}{0.013}\\ln\\frac{7}{5.51}\\approx 18.4\\]About 18.4 years after 1993, that is <b>around the year 2011</b>. The slide rounds in the middle and writes 18.36; the year is the same. ‡",
      "<b>Radium (lecture, only the last page of the example is in the file).</b> \\(P'(t)=-0.00043\\,P(t)\\). Weight when it disintegrates at 0.004 grams per year:\\[-0.004=-0.00043\\,P(t)\\]\\[P(t)\\approx 9.3\\ \\text{grams}\\]",
      "<b>Radium, half-lives:</b> the sample starts with 12 grams and one half-life is 1612 years. After 1612 years \\(\\frac{12}{2}=6\\) grams remain. After 3224 years, two half-lives, \\(\\frac62=3\\) grams remain (not zero).",
      "<b>Rate or average of a population</b> (parts of Final 2018/2019). For \\(P'=0.02P\\), \\(P(0)=500\\): at \\(P=800\\) the population grows at \\(0.02\\cdot 800=16\\) per unit time. The average on \\([a,b]\\) is \\(\\frac{1}{b-a}\\int_a^bP(t)\\,dt\\). ‡"
     ],
     "fig": [
      "ca-halflife"
     ],
     "figAt": {
      "ca-halflife": 2
     },
     "figH": {
      "ca-halflife": "A drug that fades, insects that multiply"
     }
    },
    {
     "h": "Sheet 3 and Sheet 1: every e and ln question solved",
     "pts": [
      "<b>Sheet 3, t)</b> \\(y=\\log x-\\ln x+\\log_5x\\). Base 10, base \\(e\\), base 5:\\[y'=\\frac{1}{x\\ln 10}-\\frac1x+\\frac{1}{x\\ln 5}\\]<b>x)</b> \\(y=x-\\ln x+1\\):\\[y'=1-\\frac1x\\]",
      "<b>Sheet 3, y)</b> \\(y=2^x-3e^x-4^x\\):\\[y'=2^x\\ln 2-3e^x-4^x\\ln 4\\]<b>z)</b> \\(y=5\\times 9^x-4\\times 5^x+\\frac{7^x}{\\ln 7}\\):\\[y'=5\\cdot 9^x\\ln 9-4\\cdot 5^x\\ln 5+7^x\\]In the last term \\(\\ln 7\\) cancels.",
      "<b>Sheet 3, l)</b> \\(y=\\frac{x^2}{\\ln x}\\), quotient rule:\\[y'=\\frac{2x\\ln x-x^2\\cdot\\frac1x}{(\\ln x)^2}\\]\\[=\\frac{x(2\\ln x-1)}{(\\ln x)^2}\\]",
      "<b>Sheet 3, m)</b> \\(y=\\frac{3^x}{2^x}=\\left(\\frac32\\right)^x\\), by property (vi):\\[y'=\\left(\\tfrac32\\right)^x\\ln\\tfrac32\\]The quotient rule gives the same: \\(\\frac{3^x(\\ln 3-\\ln 2)}{2^x}\\).",
      "<b>Sheet 3, n)</b> \\(y=\\frac{e^x}{x^3}\\):\\[y'=\\frac{e^xx^3-e^x\\cdot 3x^2}{x^6}\\]\\[=\\frac{x^2e^x(x-3)}{x^6}=\\frac{e^x(x-3)}{x^4}\\]",
      "<b>Sheet 3, t) of the second part, also Sheet 1 t)</b> \\(y=\\frac{x\\ln x}{1-x^2}\\). The top is a product: \\((x\\ln x)'=\\ln x+1\\).\\[y'=\\frac{(\\ln x+1)(1-x^2)+2x^2\\ln x}{(1-x^2)^2}\\]\\[=\\frac{(1+x^2)\\ln x+1-x^2}{(1-x^2)^2}\\]",
      "<b>Sheet 3, u)</b> \\(y=\\frac{x^2\\ln x}{1-\\arctan x}\\). Top: \\((x^2\\ln x)'=2x\\ln x+x\\). Bottom: \\(-\\frac{1}{1+x^2}\\).\\[y'=\\frac{(2x\\ln x+x)(1-\\arctan x)}{(1-\\arctan x)^2}\\]\\[\\quad+\\frac{x^2\\ln x}{(1+x^2)(1-\\arctan x)^2}\\]",
      "<b>Sheet 1, a)</b> \\(y=x\\ln x\\):\\[y'=1\\cdot\\ln x+x\\cdot\\frac1x=\\ln x+1\\]<b>b)</b> \\(y=x^5e^x\\):\\[y'=5x^4e^x+x^5e^x\\]\\[=x^4e^x(x+5)\\]",
      "<b>Sheet 1, second page, j)</b> first, second and third derivative of \\(y=\\ln(1+2x)\\):\\[y'=\\frac{2}{1+2x}=2(1+2x)^{-1}\\]\\[y''=-4(1+2x)^{-2}=\\frac{-4}{(1+2x)^2}\\]\\[y'''=16(1+2x)^{-3}=\\frac{16}{(1+2x)^3}\\]"
     ]
    },
    {
     "h": "L'Hospital's rule ‡ (not in the lectures, one old question)",
     "pts": [
      "<b>Status:</b> no lecture file teaches this rule. It came once, in Final 2017/2018, with \\(e^x\\). Learn it in five minutes as a safety net. ‡",
      "<b>Rule:</b> if \\(\\frac{f(x)}{g(x)}\\) gives \\(\\frac00\\) or \\(\\frac{\\infty}{\\infty}\\) at \\(a\\), then\\[\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\lim_{x\\to a}\\frac{f'(x)}{g'(x)}\\]when the second limit exists. Differentiate top and bottom <b>separately</b>; it is not the quotient rule. ‡",
      "<b>Example:</b> the form is \\(\\frac00\\) twice, so the rule is used twice. ‡\\[\\lim_{x\\to 0}\\frac{e^x-1-x}{x^2}=\\lim_{x\\to 0}\\frac{e^x-1}{2x}\\]\\[=\\lim_{x\\to 0}\\frac{e^x}{2}=\\frac12\\]",
      "<b>If the form is \\(\\infty-\\infty\\)</b>, such as \\(\\frac1x-\\frac{1}{e^x-1}\\) at 0, first join the two fractions into one, then use the rule. ‡"
     ]
    }
   ],
   "cards": [
    [
     "Exponential function",
     "A function whose exponent is the independent variable, for example \\(y=3^x\\)."
    ],
    [
     "The six properties of exponential functions",
     "(i) \\(b^xb^y=b^{x+y}\\) (ii) \\(b^{-x}=\\frac{1}{b^x}\\) (iii) \\(\\frac{b^x}{b^y}=b^{x-y}\\) (iv) \\((b^y)^x=b^{xy}\\) (v) \\(a^xb^x=(ab)^x\\) (vi) \\(\\frac{a^x}{b^x}=(\\frac ab)^x\\)"
    ],
    [
     "When is \\(y=b^x\\) increasing, and when is it decreasing?",
     "Increasing if \\(b\\gt 1\\), decreasing if \\(0\\lt b\\lt 1\\). The y-intercept is always 1."
    ],
    [
     "The number \\(e\\)",
     "An irrational number, approximately 2.718281828, such that \\(f(x)=b^x\\) has a slope of 1 at \\(x=0\\) when \\(b=e\\)."
    ],
    [
     "Derivative of \\(b^x\\) and of \\(e^x\\)",
     "\\(\\frac{d}{dx}b^x=b^x\\ln b\\) and \\(\\frac{d}{dx}e^x=e^x\\)"
    ],
    [
     "Derivative of \\(e^{g(x)}\\)",
     "\\(e^{g(x)}g'(x)\\): copy the exponential, multiply by the derivative of the exponent."
    ],
    [
     "Derivative of \\(b^{g(x)}\\)",
     "\\(b^{g(x)}g'(x)\\ln b\\)"
    ],
    [
     "Properties of \\(y=e^{kx}\\) when \\(k\\) is positive",
     "(1) \\((0,1)\\) is on the graph. (2) It lies strictly above the x-axis. (3) The x-axis is an asymptote as \\(x\\) becomes large negatively. (4) Always increasing and concave up."
    ],
    [
     "Properties of \\(y=e^{kx}\\) when \\(k\\) is negative",
     "(1) \\((0,1)\\) is on the graph. (2) It lies strictly above the x-axis. (3) The x-axis is an asymptote as \\(x\\) becomes large positively. (4) Always decreasing and concave up."
    ],
    [
     "What is \\(\\ln x\\)?",
     "For each positive \\(x\\), the exponent to which we must raise \\(e\\) to get \\(x\\). Its graph is the reflection of \\(y=e^x\\) about the line \\(y=x\\)."
    ],
    [
     "Three basic facts linking \\(e\\) and \\(\\ln\\)",
     "\\(\\ln 1=0\\); \\(e^{\\ln x}=x\\) for \\(x\\gt 0\\); \\(\\ln(e^x)=x\\) for any \\(x\\)."
    ],
    [
     "Shape and sign of \\(y=\\ln x\\)",
     "Defined only for \\(x\\gt 0\\); negative for \\(0\\lt x\\lt 1\\); zero at 1; positive for \\(x\\gt 1\\); increasing and concave down."
    ],
    [
     "Common logarithm",
     "A logarithm to the base 10, for example \\(\\log_{10}1000=3\\)."
    ],
    [
     "The four laws of logarithms LI to LIV",
     "LI \\(\\ln(xy)=\\ln x+\\ln y\\). LII \\(\\ln\\frac1x=-\\ln x\\). LIII \\(\\ln\\frac xy=\\ln x-\\ln y\\). LIV \\(\\ln x^b=b\\ln x\\)."
    ],
    [
     "Derivative of \\(\\ln x\\) and of \\(\\ln g(x)\\)",
     "\\(\\frac1x\\) for \\(x\\gt 0\\), and \\(\\frac{g'(x)}{g(x)}\\)"
    ],
    [
     "Derivative of \\(\\log_b g(x)\\)",
     "\\(\\frac{g'(x)}{g(x)\\ln b}\\)"
    ],
    [
     "\\(\\ln x^n\\) against \\((\\ln x)^n\\): the derivatives",
     "\\(\\ln x^n=n\\ln x\\) gives \\(\\frac nx\\). \\((\\ln x)^n\\) gives \\(\\frac{n(\\ln x)^{n-1}}{x}\\)."
    ],
    [
     "Logarithmic differentiation: the five steps",
     "(1) Take \\(\\ln\\) of both sides. (2) Expand with the laws. (3) Differentiate; the left side is \\(\\frac{y'}{y}\\). (4) Multiply by \\(y\\). (5) Substitute the original function for \\(y\\)."
    ],
    [
     "Derivative of \\(x^x\\)",
     "\\(x^x(\\ln x+1)\\)"
    ],
    [
     "Solution of \\(y'=ky\\)",
     "\\(y=Ce^{kx}\\), where \\(C\\) is a constant. With \\(P(0)=P_0\\): \\(P(t)=P_0e^{kt}\\)."
    ],
    [
     "Exponential growth and exponential decay",
     "At every instant the rate of increase (growth) or decrease (decay) is proportional to the amount at that instant. Growth: \\(k\\gt 0\\). Decay: \\(k\\lt 0\\)."
    ],
    [
     "Half-life and doubling time",
     "Half-life \\(=\\frac{\\ln 0.5}{k}\\) for decay (\\(k\\lt 0\\)). Doubling time \\(=\\frac{\\ln 2}{k}\\) for growth. Neither depends on the starting amount."
    ]
   ],
   "qa": [
    [
     "Find the derivative: t) \\(y=\\log x-\\ln x+\\log_5x\\); x) \\(y=x-\\ln x+1\\); y) \\(y=2^x-3e^x-4^x\\); z) \\(y=5\\times 9^x-4\\times 5^x+\\frac{7^x}{\\ln 7}\\).",
     "t) Use \\((\\log_bx)'=\\frac{1}{x\\ln b}\\), and \\(\\log x\\) has base 10: \\[y'=\\frac{1}{x\\ln 10}-\\frac1x+\\frac{1}{x\\ln 5}\\] x) \\[y'=1-\\frac1x\\] y) Use \\((b^x)'=b^x\\ln b\\): \\[y'=2^x\\ln 2-3e^x-4^x\\ln 4\\] z) In the last term \\(\\ln 7\\) cancels: \\[y'=5\\cdot 9^x\\ln 9-4\\cdot 5^x\\ln 5+7^x\\]",
     "Sheet 3"
    ],
    [
     "Find the derivative: l) \\(y=\\frac{x^2}{\\ln x}\\); m) \\(y=\\frac{3^x}{2^x}\\); n) \\(y=\\frac{e^x}{x^3}\\).",
     "l) Quotient rule: \\[y'=\\frac{2x\\ln x-x^2\\cdot\\frac1x}{(\\ln x)^2}=\\frac{x(2\\ln x-1)}{(\\ln x)^2}\\] m) Write \\(y=(\\frac32)^x\\) first: \\[y'=\\left(\\tfrac32\\right)^x\\ln\\tfrac32\\] n) Quotient rule, then cancel \\(x^2\\): \\[y'=\\frac{e^xx^3-3x^2e^x}{x^6}=\\frac{e^x(x-3)}{x^4}\\]",
     "Sheet 3"
    ],
    [
     "Find the derivative: t) \\(y=\\frac{x\\ln x}{1-x^2}\\); u) \\(y=\\frac{x^2\\ln x}{1-\\arctan x}\\).",
     "t) The top is a product with derivative \\(\\ln x+1\\); the bottom has derivative \\(-2x\\). \\[y'=\\frac{(\\ln x+1)(1-x^2)+2x^2\\ln x}{(1-x^2)^2}\\] \\[=\\frac{(1+x^2)\\ln x+1-x^2}{(1-x^2)^2}\\] u) The top has derivative \\(2x\\ln x+x\\); the bottom has derivative \\(-\\frac{1}{1+x^2}\\). \\[y'=\\frac{2x\\ln x+x}{1-\\arctan x}\\] \\[\\quad+\\frac{x^2\\ln x}{(1+x^2)(1-\\arctan x)^2}\\]",
     "Sheet 3"
    ],
    [
     "Find the derivative of a) \\(y=x\\ln x\\) and b) \\(y=x^5e^x\\). Then find the first, the second and the third derivative of j) \\(y=\\ln(1+2x)\\).",
     "a) \\[y'=\\ln x+x\\cdot\\tfrac1x=\\ln x+1\\] b) \\[y'=5x^4e^x+x^5e^x=x^4e^x(x+5)\\] j) \\[y'=\\frac{2}{1+2x}\\] \\[y''=\\frac{-4}{(1+2x)^2}\\] \\[y'''=\\frac{16}{(1+2x)^3}\\]",
     "Sheet 1"
    ],
    [
     "The graph of \\(f(x)=-1+(x-1)^2e^x\\) is given. Find the coordinates of the maximum and minimum points.",
     "Product rule, then factor: \\[f'(x)=2(x-1)e^x+(x-1)^2e^x\\] \\[=e^x(x-1)(x+1)\\] \\(e^x\\) is never zero, so \\(x=1\\) or \\(x=-1\\). \\(f(-1)=-1+\\frac4e\\approx 0.472\\) and \\(f(1)=-1\\). \\(f'\\) changes from \\(+\\) to \\(-\\) at \\(-1\\) and from \\(-\\) to \\(+\\) at 1. Relative maximum \\((-1,\\,0.472)\\), relative minimum \\((1,-1)\\).",
     "Lecture example"
    ],
    [
     "Use logarithmic differentiation to differentiate \\(f(x)=\\frac{(x-2)^3(x-3)^4}{(x+4)^5}\\).",
     "Take ln and expand: \\[\\ln f=3\\ln(x-2)+4\\ln(x-3)-5\\ln(x+4)\\] Differentiate: \\[\\frac{f'}{f}=\\frac{3}{x-2}+\\frac{4}{x-3}-\\frac{5}{x+4}\\] Multiply by \\(f\\) and write \\(f\\) again: \\[f'=\\frac{(x-2)^3(x-3)^4}{(x+4)^5}\\,\\cdot\\] \\[\\left[\\frac{3}{x-2}+\\frac{4}{x-3}-\\frac{5}{x+4}\\right]\\]",
     "Lecture example"
    ],
    [
     "A 50 mg dose of quinine is given to a patient. The quinine remaining after \\(t\\) hours satisfies \\(Q'(t)=-0.06Q(t)\\). a) Find a formula for \\(Q\\). b) How much is left after 24 hours? c) How long will it take to reach 10 mg? d) What is the half-life?",
     "a) \\(Q(t)=50e^{-0.06t}\\). b) \\(Q(24)=50e^{-1.44}\\approx 11.8\\) mg. c) \\(0.2=e^{-0.06t}\\), so \\[t=\\frac{\\ln 0.2}{-0.06}\\approx 26.8\\ \\text{hours}\\] d) \\(0.5=e^{-0.06t}\\), so \\[t=\\frac{\\ln 0.5}{-0.06}\\approx 11.55\\ \\text{hours}\\] (the slide writes 11.5).",
     "Lecture example"
    ],
    [
     "Find the equation of the tangent line to the curve \\(y=\\frac{e^x}{x+e^x}\\) at \\((0,1)\\).",
     "Quotient rule: \\[y'=\\frac{(x+e^x)e^x-e^x(1+e^x)}{(x+e^x)^2}\\] \\[=\\frac{e^x(x-1)}{(x+e^x)^2}\\] At \\(x=0\\): \\(m=\\frac{1\\cdot(-1)}{1}=-1\\). Then \\(y-1=-1(x-0)\\), so \\(y=-x+1\\).",
     "Lecture example"
    ],
    [
     "Prove that the derivative of \\(\\ln x\\) is \\(\\frac1x\\), and use logarithmic differentiation to find the derivative of \\(x^x\\).",
     "Let \\(y=\\ln x\\), so \\(e^y=x\\). Differentiate both sides: \\(e^yy'=1\\), so \\(y'=\\frac{1}{e^y}=\\frac1x\\). For \\(y=x^x\\): \\[\\ln y=x\\ln x\\] \\[\\frac{y'}{y}=\\ln x+x\\cdot\\tfrac1x=\\ln x+1\\] \\[y'=x^x(\\ln x+1)\\]"
    ],
    [
     "A town had 20,000 people in 2010 and 25,000 in 2015. The population grows at a rate proportional to the population. a) Find the formula. b) In what year will it reach 40,000?",
     "a) Take \\(t=0\\) in 2010: \\(P=20000e^{kt}\\). From 2015, \\(1.25=e^{5k}\\), so \\(k=\\frac{\\ln 1.25}{5}\\approx 0.0446\\) and \\(P(t)=20000e^{0.0446t}\\). b) \\(2=e^{kt}\\), so \\[t=\\frac{\\ln 2}{k}\\approx 15.5\\ \\text{years}\\] That is during the year 2025."
    ]
   ],
   "quiz": [
    {
     "q": "Find the derivative of \\(y=x-\\ln x+1\\).",
     "o": [
      [
       "\\(-\\frac1x\\)",
       "This loses the derivative of \\(x\\), which is 1. Only the constant +1 disappears."
      ],
      [
       "\\(1-\\frac1x\\)",
       "Correct. \\((x)'=1\\), \\((\\ln x)'=\\frac1x\\) and the derivative of the constant 1 is 0."
      ],
      [
       "\\(2-\\frac1x\\)",
       "Here the constant +1 was kept, but the derivative of a constant is 0, not 1."
      ],
      [
       "\\(1-\\ln x\\)",
       "The logarithm was copied instead of differentiated. Only \\(e^x\\) stays the same."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "Find the derivative of \\(y=2^x-3e^x-4^x\\).",
     "o": [
      [
       "\\(x2^{x-1}-3e^x-x4^{x-1}\\)",
       "This is the power rule, which needs a constant exponent. Here the variable is in the exponent."
      ],
      [
       "\\(2^x-3e^x-4^x\\)",
       "Only \\(e^x\\) equals its own derivative. Bases 2 and 4 need the factors \\(\\ln 2\\) and \\(\\ln 4\\)."
      ],
      [
       "\\(2^x\\ln 2-3e^x-4^x\\ln 4\\)",
       "Correct. \\((b^x)'=b^x\\ln b\\) is used for bases 2 and 4, while \\(e^x\\) stays exactly as it is."
      ],
      [
       "\\(\\frac{2^x}{\\ln 2}-3e^x-\\frac{4^x}{\\ln 4}\\)",
       "Dividing by \\(\\ln b\\) is what integration of \\(b^x\\) does; differentiation multiplies by \\(\\ln b\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "Find the derivative of \\(y=\\log x-\\ln x+\\log_5x\\).",
     "o": [
      [
       "\\(\\frac{1}{x\\ln 10}-\\frac1x+\\frac{1}{x\\ln 5}\\)",
       "Correct. \\((\\log_bx)'=\\frac{1}{x\\ln b}\\), with base 10 for \\(\\log x\\), base \\(e\\) for \\(\\ln x\\), and base 5."
      ],
      [
       "\\(\\frac1x-\\frac1x+\\frac1x\\)",
       "This treats every base as \\(e\\). For bases 10 and 5 the factors \\(\\ln 10\\) and \\(\\ln 5\\) are needed."
      ],
      [
       "\\(\\frac{\\ln 10}{x}-\\frac1x+\\frac{\\ln 5}{x}\\)",
       "\\(\\ln b\\) is on the wrong side: for \\(\\log_bx\\) it goes in the bottom, not in the top."
      ],
      [
       "\\(10^x\\ln 10-\\frac1x+5^x\\ln 5\\)",
       "This is the derivative of \\(10^x\\) and \\(5^x\\). The question has logarithms, not powers."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "Find the derivative of \\(y=\\frac{3^x}{2^x}\\).",
     "o": [
      [
       "\\(\\frac{3^x\\ln 3}{2^x\\ln 2}\\)",
       "This divides the two derivatives. The derivative of a quotient is not the quotient of the derivatives."
      ],
      [
       "\\(\\left(\\frac32\\right)^x\\)",
       "The base is \\(\\frac32\\), not \\(e\\), so the factor \\(\\ln\\frac32\\) is missing."
      ],
      [
       "\\(x\\left(\\frac32\\right)^{x-1}\\)",
       "This is the power rule, but \\(x\\) is the exponent here and the base is a constant."
      ],
      [
       "\\(\\left(\\frac32\\right)^x\\ln\\frac32\\)",
       "Correct. Property (vi) gives \\(y=(\\frac32)^x\\), and \\((b^x)'=b^x\\ln b\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "Find the derivative of \\(y=\\frac{e^x}{x^3}\\).",
     "o": [
      [
       "\\(\\frac{e^x(x-3)}{x^4}\\)",
       "Correct. \\(\\frac{e^xx^3-3x^2e^x}{x^6}\\), then \\(x^2\\) cancels from the top and the bottom."
      ],
      [
       "\\(\\frac{e^x}{3x^2}\\)",
       "This differentiates the top and the bottom separately, which is not the quotient rule."
      ],
      [
       "\\(\\frac{e^x(x+3)}{x^4}\\)",
       "The sign is wrong: the quotient rule subtracts \\(e^x\\cdot 3x^2\\), it does not add it."
      ],
      [
       "\\(\\frac{e^x(3-x)}{x^4}\\)",
       "The order of the subtraction was reversed. The derivative of the top comes first."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "Find the derivative of \\(y=\\frac{x^2}{\\ln x}\\).",
     "o": [
      [
       "\\(2x^2\\)",
       "This is \\(2x\\) divided by \\(\\frac1x\\), the quotient of the two derivatives. That is not a rule."
      ],
      [
       "\\(\\frac{x(2\\ln x+1)}{(\\ln x)^2}\\)",
       "The plus sign belongs to the product rule. In a quotient the second part is subtracted."
      ],
      [
       "\\(\\frac{x(2\\ln x-1)}{(\\ln x)^2}\\)",
       "Correct. \\(\\frac{2x\\ln x-x^2\\cdot\\frac1x}{(\\ln x)^2}\\), and \\(x\\) is a common factor of the top."
      ],
      [
       "\\(\\frac{x(2\\ln x-1)}{\\ln x}\\)",
       "The denominator of the quotient rule must be squared: \\((\\ln x)^2\\), not \\(\\ln x\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "Find the derivative of \\(y=x\\ln x\\).",
     "o": [
      [
       "\\(\\frac1x\\)",
       "This is the derivative of \\(\\ln x\\) alone. The factor \\(x\\) makes it a product, so two terms appear."
      ],
      [
       "\\(\\ln x+1\\)",
       "Correct. By the product rule, \\(1\\cdot\\ln x+x\\cdot\\frac1x\\), and the second term simplifies to 1."
      ],
      [
       "\\(1\\)",
       "This is only the second term, \\(x\\cdot\\frac1x\\). The first term, \\((x)'\\ln x=\\ln x\\), is missing."
      ],
      [
       "\\(\\ln x+x\\)",
       "The second term should be \\(x\\) times \\(\\frac1x\\), which is 1, not \\(x\\)."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "Solve the equation \\((2-3x)5^x+4\\cdot 5^x=0\\) for \\(x\\).",
     "o": [
      [
       "\\(x=\\frac23\\)",
       "This solves only \\(2-3x=0\\) and forgets the second term \\(4\\cdot 5^x\\)."
      ],
      [
       "\\(x=0\\) or \\(x=2\\)",
       "\\(5^x\\) is never zero, and at \\(x=0\\) it equals 1. The factor \\(5^x\\) gives no solution."
      ],
      [
       "\\(x=-2\\)",
       "A sign mistake in \\(6-3x=0\\). At \\(x=-2\\) the bracket is 12, not 0."
      ],
      [
       "\\(x=2\\)",
       "Correct. Take \\(5^x\\) out as a common factor; it is never zero, so only \\(6-3x=0\\) is left."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "Simplify \\(e^{\\ln 3-2\\ln x}\\).",
     "o": [
      [
       "\\(\\frac{3}{x^2}\\)",
       "Correct. The minus becomes a division, \\(\\frac{e^{\\ln 3}}{e^{\\ln x^2}}\\), and then \\(e\\) and \\(\\ln\\) cancel each other."
      ],
      [
       "\\(3-x^2\\)",
       "A difference in the exponent becomes a division, not a subtraction of the results."
      ],
      [
       "\\(\\frac{3}{2x}\\)",
       "The 2 in front of \\(\\ln x\\) becomes a power, \\(\\ln x^2\\). It does not multiply \\(x\\)."
      ],
      [
       "\\(3x^2\\)",
       "This ignores the minus sign, which sends \\(x^2\\) to the bottom of the fraction."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Solve the equation \\((e^x)^2\\cdot e^{2-3x}=4\\) for \\(x\\).",
     "o": [
      [
       "\\(x=\\ln 4-2\\)",
       "The sign is reversed: \\(2-x=\\ln 4\\) gives \\(x=2-\\ln 4\\), not the opposite."
      ],
      [
       "\\(x=2-\\ln 4\\)",
       "Correct. The exponents add to \\(2-x\\), so \\(2-x=\\ln 4\\) and \\(x=2-\\ln 4\\approx 0.614\\)."
      ],
      [
       "\\(x=-2\\)",
       "This puts \\(2-x=4\\) and forgets to take the logarithm of the right side."
      ],
      [
       "\\(x=\\frac{2-\\ln 4}{5}\\)",
       "The exponents were combined as \\(2-5x\\). \\((e^x)^2\\) is \\(e^{2x}\\), so the sum is \\(2x+2-3x\\)."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Determine the function \\(y=f(x)\\) such that \\(y'=3y\\) and \\(f(0)=\\frac12\\).",
     "o": [
      [
       "\\(f(x)=3e^{x/2}\\)",
       "The two numbers were swapped: 3 is the rate in the exponent, \\(\\frac12\\) is the constant \\(C\\)."
      ],
      [
       "\\(f(x)=e^{3x}+\\frac12\\)",
       "The constant multiplies the exponential, it is not added. Here \\(f(0)=1.5\\), not \\(\\frac12\\)."
      ],
      [
       "\\(f(x)=\\frac12e^{3x}\\)",
       "Correct. Every solution has the form \\(y=Ce^{3x}\\), and the initial value gives \\(C=f(0)=\\frac12\\)."
      ],
      [
       "\\(f(x)=\\frac12e^{-3x}\\)",
       "This satisfies \\(y'=-3y\\). The sign of \\(k\\) must be the same as in the equation."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "The derivative of \\(y=e^{x^3-4x}\\) is",
     "o": [
      [
       "\\(e^{3x^2-4}\\)",
       "The exponent itself was differentiated in its place. The exponential must be copied unchanged."
      ],
      [
       "\\((x^3-4x)e^{x^3-4x-1}\\)",
       "This is the power rule, which does not apply when the variable is in the exponent."
      ],
      [
       "\\(e^{x^3-4x}\\)",
       "The chain rule factor is missing. Only when the exponent is exactly \\(x\\) is there nothing to multiply."
      ],
      [
       "\\((3x^2-4)e^{x^3-4x}\\)",
       "Correct. Copy the exponential and multiply by the derivative of the exponent, \\(3x^2-4\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "The derivative of \\(y=5^{2x}\\) is",
     "o": [
      [
       "\\(2\\cdot 5^{2x}\\ln 5\\)",
       "Correct. The rule is \\(b^{g(x)}g'(x)\\ln b\\), and here the base is 5 and the derivative of the exponent is 2."
      ],
      [
       "\\(2\\cdot 5^{2x}\\)",
       "The factor \\(\\ln 5\\) is missing. It disappears only when the base is \\(e\\)."
      ],
      [
       "\\(5^{2x}\\ln 5\\)",
       "The derivative of the exponent, which is 2, was forgotten in the chain rule."
      ],
      [
       "\\(2x\\cdot 5^{2x-1}\\)",
       "This is the power rule for a variable base. Here the base 5 is a constant."
      ]
     ],
     "a": 0
    },
    {
     "q": "The derivative of \\(y=(\\ln x)^4\\) is",
     "o": [
      [
       "\\(\\frac4x\\)",
       "This is the derivative of \\(\\ln x^4=4\\ln x\\). Here the power is on the whole logarithm."
      ],
      [
       "\\(\\frac{4(\\ln x)^3}{x}\\)",
       "Correct. General power rule: \\(4(\\ln x)^3\\) times the derivative of \\(\\ln x\\), which is \\(\\frac1x\\)."
      ],
      [
       "\\(4(\\ln x)^3\\)",
       "The derivative of the inside, \\(\\frac1x\\), is missing from the chain rule."
      ],
      [
       "\\(\\frac{1}{x^4}\\)",
       "Neither the power rule nor the rule of \\(\\ln\\) gives this; the 4 cannot move onto \\(x\\) in the bottom."
      ]
     ],
     "a": 1
    },
    {
     "q": "True or false: for all positive \\(x\\) and \\(y\\), \\(\\ln(x+y)=\\ln x+\\ln y\\).",
     "o": [
      [
       "True",
       "Test \\(x=y=1\\): the left side is \\(\\ln 2\\approx 0.693\\), but the right side is \\(0+0=0\\)."
      ],
      [
       "False",
       "Correct. Law LI is \\(\\ln(xy)=\\ln x+\\ln y\\). There is no law for the logarithm of a sum."
      ]
     ],
     "a": 1
    },
    {
     "q": "The derivative of \\(y=x^2e^{-3x}\\) is",
     "o": [
      [
       "\\(-6xe^{-3x}\\)",
       "This multiplies the two derivatives. The product rule gives two terms, not one."
      ],
      [
       "\\(xe^{-3x}(2+3x)\\)",
       "The derivative of \\(e^{-3x}\\) is \\(-3e^{-3x}\\), so the second term must be negative."
      ],
      [
       "\\(xe^{-3x}(2-3x)\\)",
       "Correct. The product rule gives \\(2xe^{-3x}-3x^2e^{-3x}\\), and then \\(xe^{-3x}\\) comes out as a common factor."
      ],
      [
       "\\(xe^{-3x}(2-x)\\)",
       "The chain rule factor 3 is missing; this is what \\(e^{-x}\\) would give."
      ]
     ],
     "a": 2
    },
    {
     "q": "The equation of the tangent line to \\(y=e^{2x}\\) at \\(x=0\\) is",
     "o": [
      [
       "\\(y=2x+1\\)",
       "Correct. The point is \\((0,1)\\) and the slope is \\(2e^0=2\\)."
      ],
      [
       "\\(y=x+1\\)",
       "The slope 1 belongs to \\(e^x\\). For \\(e^{2x}\\) the chain rule doubles it."
      ],
      [
       "\\(y=2x\\)",
       "The line must pass through \\((0,1)\\), because \\(e^0=1\\), not through the origin."
      ],
      [
       "\\(y=2e^{2x}x+1\\)",
       "The slope must be a number: put \\(x=0\\) in the derivative before writing the line."
      ]
     ],
     "a": 0
    },
    {
     "q": "A drug satisfies \\(Q'(t)=-0.05\\,Q(t)\\), with \\(t\\) in hours. Its half-life is about",
     "o": [
      [
       "10 hours",
       "This is \\(\\frac{0.5}{0.05}\\). The logarithm was not taken: \\(e^{-0.05t}=0.5\\) needs \\(\\ln 0.5\\)."
      ],
      [
       "20 hours",
       "This is \\(\\frac{1}{0.05}\\). At that time \\(e^{-1}\\approx 0.37\\) of the drug is left, not half."
      ],
      [
       "6.9 hours",
       "This is \\(\\frac{\\ln 2}{0.1}\\), which uses a rate twice too large."
      ],
      [
       "13.9 hours",
       "Correct. \\(t=\\frac{\\ln 0.5}{-0.05}\\approx 13.86\\) hours, whatever the starting dose is."
      ]
     ],
     "a": 3
    },
    {
     "q": "True or false: the graph of \\(y=e^{-2x}\\) is always decreasing and concave up.",
     "o": [
      [
       "True",
       "Correct. \\(y'=-2e^{-2x}\\) is always negative and \\(y''=4e^{-2x}\\) is always positive."
      ],
      [
       "False",
       "For a negative \\(k\\) the lecture lists exactly these two properties; the second derivative is \\(k^2e^{kx}\\), always positive."
      ]
     ],
     "a": 0
    },
    {
     "q": "The function \\(f(x)=xe^{-x}\\) has",
     "o": [
      [
       "a relative minimum at \\((1,\\frac1e)\\)",
       "The point is right but the type is wrong: \\(f'=e^{-x}(1-x)\\) goes from \\(+\\) to \\(-\\) there."
      ],
      [
       "a relative maximum at \\((-1,-e)\\)",
       "\\(f'=e^{-x}(1-x)\\) is \\(2e\\) at \\(x=-1\\), not zero, so nothing happens there."
      ],
      [
       "a relative maximum at \\((1,\\frac1e)\\)",
       "Correct. \\(f'=e^{-x}(1-x)=0\\) at \\(x=1\\), changing from \\(+\\) to \\(-\\), and \\(f(1)=e^{-1}\\)."
      ],
      [
       "no relative extreme points",
       "Only the factor \\(e^{-x}\\) is never zero. The other factor \\(1-x\\) is zero at \\(x=1\\)."
      ]
     ],
     "a": 2
    },
    {
     "q": "The derivative of \\(f(x)=x^2e^x\\) is",
     "o": [
      [
       "\\(e^{-x}\\)",
       "Here \\(x^2\\) disappeared and the sign of the exponent changed; the product rule gives two terms that both contain \\(e^x\\). Test at \\(x=1\\): the true derivative is \\(8.155\\), but this option gives \\(0.368\\)."
      ],
      [
       "\\(x^2e^x+2xe^x\\)",
       "Correct. Product rule: the first times the derivative of the second, plus the second times the derivative of the first. (L4, Product Rule; L6, derivative of \\(e^x\\))"
      ],
      [
       "\\(2x\\)",
       "It differentiates \\(x^2\\) only and forgets \\(e^x\\). Test at \\(x=1\\): the true derivative is \\(8.155\\), but this option gives \\(2\\)."
      ],
      [
       "\\(4x\\)",
       "The factor \\(e^x\\) can never disappear when we differentiate. Test at \\(x=1\\): the true derivative is \\(8.155\\), but this option gives \\(4\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The derivative of \\(f(x)=\\ln(x+1)\\) is",
     "o": [
      [
       "\\(2x\\)",
       "This is the derivative of \\(x^2\\), not of a logarithm. Test at \\(x=1\\): the true derivative is \\(0.5\\), but this option gives \\(2\\)."
      ],
      [
       "\\(\\frac{1}{(x+1)}\\)",
       "Correct. \\(\\frac{d}{dx}\\ln g(x)=\\frac{g'(x)}{g(x)}\\), and here \\(g(x)=x+1\\) with \\(g'(x)=1\\). (L6, Derivative Rules for Natural Logarithms)"
      ],
      [
       "\\(4x\\)",
       "This is the derivative of \\(2x^2\\). The derivative of \\(\\ln(x+1)\\) must have \\(x+1\\) in the bottom. Test at \\(x=1\\): the true derivative is \\(0.5\\), but this option gives \\(4\\)."
      ],
      [
       "\\(3x+1\\)",
       "A straight line that grows with \\(x\\), but the slope of \\(\\ln(x+1)\\) gets smaller as \\(x\\) grows. Test at \\(x=1\\): the true derivative is \\(0.5\\), but this option gives \\(4\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The derivative of \\(f(x)=e^x\\) is",
     "o": [
      [
       "\\(e^x\\)",
       "Correct. \\(e^x\\) is the function that equals its own derivative. (L6, The Derivatives of \\(b^x\\) and \\(e^x\\))"
      ],
      [
       "\\(3x\\)",
       "This is the derivative of \\(\\frac32x^2\\); the exponential cannot disappear. Test at \\(x=0\\): the true derivative is \\(1\\), but this option gives \\(0\\)."
      ],
      [
       "\\(5x+1\\)",
       "A straight line cannot be the derivative of \\(e^x\\). It only agrees at \\(x=0\\) by chance. Test at \\(x=1\\): the true derivative is \\(2.718\\), but this option gives \\(6\\)."
      ],
      [
       "4",
       "A constant is the derivative of a straight line such as \\(4x\\), but the slope of \\(e^x\\) changes with \\(x\\). Test at \\(x=0\\): the true derivative is \\(1\\), but this option gives \\(4\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The derivative of \\(f(x)=e^{2x+1}\\) is",
     "o": [
      [
       "\\(e^x\\)",
       "The power must stay as it is. Test at \\(x=0\\): the true derivative is \\(5.437\\), but this option gives \\(1\\)."
      ],
      [
       "\\(2e^{2x+1}\\)",
       "Correct. Chain rule: \\(\\frac{d}{dx}e^{g(x)}=e^{g(x)}g'(x)\\), and \\(g'(x)=2\\). (L6, Chain Rule for \\(e^{g(x)}\\))"
      ],
      [
       "2",
       "This is only the derivative of the power. Test at \\(x=0\\): the true derivative is \\(5.437\\), but this option gives \\(2\\)."
      ],
      [
       "\\(5x\\)",
       "This is the derivative of \\(\\frac52x^2\\); the exponential must stay in the answer. Test at \\(x=0\\): the true derivative is \\(5.437\\), but this option gives \\(0\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The derivative of \\(f(x)=\\ln(6x+1)\\) is",
     "o": [
      [
       "\\(\\frac{6}{(6x+1)}\\)",
       "Correct. \\(\\frac{g'(x)}{g(x)}\\) with \\(g(x)=6x+1\\) and \\(g'(x)=6\\). (L6, Derivative Rules for Natural Logarithms)"
      ],
      [
       "1",
       "A constant is the derivative of a straight line such as \\(x\\). For \\(\\ln(6x+1)\\) the bracket must stay in the bottom. Test at \\(x=0\\): the true derivative is \\(6\\), but this option gives \\(1\\)."
      ],
      [
       "\\(2x\\)",
       "This is the derivative of \\(x^2\\), not of a logarithm. Test at \\(x=0\\): the true derivative is \\(6\\), but this option gives \\(0\\)."
      ],
      [
       "\\(3x+1\\)",
       "A straight line that grows with \\(x\\), but \\(\\frac{g'}{g}\\) is a fraction that gets smaller. Test at \\(x=0\\): the true derivative is \\(6\\), but this option gives \\(1\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The derivative of function \\(f(x)=\\ln x\\) is \\(\\frac1x\\).",
     "o": [
      [
       "True",
       "Correct. True. This is the basic rule for the natural logarithm. (L6, Derivative Rules for Natural Logarithms)"
      ],
      [
       "False",
       "The rule \\(\\frac{d}{dx}\\ln x=\\frac1x\\) is stated exactly like this in the lecture, for \\(x\\gt 0\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    }
   ]
  },
  {
   "n": 7,
   "title": "Integration: Antiderivatives and the Definite Integral",
   "notes": [
    {
     "h": "Antiderivatives and the constant c",
     "pts": [
      "<b>The idea.</b> Integration is the reverse of differentiation. In differentiation we start with a function and find its derivative. In integration we start with the derivative and work back to the function it came from.",
      "<b>Definition.</b> Any function F such that \\(F'(x)=f(x)\\) is called an <b>antiderivative</b> (or primitive, or indefinite integral) of f.",
      "<b>Why the lecture starts with a space shuttle.</b> The shuttle comes back as a glider, so it has one choice of landing site and the flight must be computed exactly. With height \\(s(t)\\), velocity \\(v=s'\\) and acceleration \\(a=v'\\), we know \\(s''(t)=-32\\) and we want \\(s(t)\\). So we need a way to undo differentiation.",
      "<b>Example 1.1 (finding several antiderivatives).</b> Find an antiderivative of \\(f(x)=x^2\\). The function \\(\\frac13x^3\\) works. So does \\(\\frac13x^3+5\\), and so does \\(\\frac13x^3+c\\) for any constant c, because the derivative of a constant is 0:\\[\\frac{d}{dx}\\left[\\frac13x^3+c\\right]=x^2\\]",
      "<b>Figure 4.1, a family of antiderivative curves.</b> It draws \\(\\frac13x^3+c\\) for several values of c. Each curve is a <b>vertical translation</b> of every other curve in the family. The course book draws the same idea with \\(x^2+c\\): at any x the tangent lines are parallel, because all the curves have the same derivative \\(2x\\).",
      "<b>Definition 1.1.</b> Let F be any antiderivative of f. The <b>indefinite integral</b> of \\(f(x)\\) with respect to x is defined by the line below, where c is an arbitrary constant, the <b>constant of integration</b>.\\[\\int f(x)\\,dx=F(x)+c\\]",
      "<b>The words of the symbol</b> (course book, Definition 1.29). \\(\\int f(x)\\,dx\\) is read \"the integral of f with respect to x\" and means the set of all antiderivatives of f. The sign \\(\\int\\) is the <b>integral sign</b>, f is the <b>integrand</b>, and x is the <b>variable of integration</b>. The process itself is called <b>integration</b>.",
      "<b>Indefinite or definite?</b> Look at the limits. \\(\\int x^2\\,dx=\\frac{x^3}{3}+c\\) has no limits, so the answer is a <b>function</b> with \\(+c\\). \\(\\int_1^2x^2\\,dx=\\frac73\\) has limits, so the answer is a <b>number</b> and no c is needed.",
      "<b>General antiderivative</b> (course book, Definition 1.28). If F is an antiderivative of f on an interval I, then the most <b>general antiderivative</b> of f on I is \\(F(x)+C\\), where C is any real constant. So an antiderivative is <b>not unique</b>: for \\(f(x)=2x\\), both \\(x^2\\) and \\(x^2+1\\) work."
     ],
     "fig": [
      "ca-antifam"
     ],
     "figAt": {
      "ca-antifam": 4
     },
     "figH": {
      "ca-antifam": "One derivative, a whole family of curves"
     }
    },
    {
     "h": "The table of integration formulas (1 to 22)",
     "pts": [
      "By reversing any derivative formula we get an integration formula. This table is the base of the whole lecture: memorise it. The two rows marked \"Rev 2\" are not numbered in the lecture; they are in Revision 2 and in the section.",
      "<b>Slide error in formula 19.</b> The lecture (and the course book) write \\(+\\frac1a\\coth^{-1}\\frac xa\\). The right result has a <b>minus</b>, because the derivative of \\(\\coth^{-1}x\\) is \\(\\frac{1}{1-x^2}\\), which is \\(\\frac{-1}{x^2-1}\\). ‡",
      "<b>Where the minus signs are.</b> The integrals of \\(\\sin\\), \\(\\csc^2\\), \\(\\csc\\cot\\) and \\(\\operatorname{csch}^2\\) carry a minus. The integral of \\(\\sinh\\) does not: it is \\(+\\cosh x\\).",
      "<b>Where the \\(\\frac1a\\) is.</b> The forms with <b>no root</b> (16, 17, 19, 20) and formula 18 have \\(\\frac1a\\) in front. The other forms with a root (14, 15, 21, 22) have nothing in front.",
      "<b>Two notes on the letters.</b> The book's own table numbers the formulas differently and writes \\(\\log|x|\\) for \\(\\int\\frac1x\\,dx\\); it means the natural logarithm \\(\\ln|x|\\). ‡ In formula 13 the lecture writes only \\(a>0\\); the book adds \\(a\\ne1\\), because \\(\\ln1=0\\) cannot be in the bottom.",
      "<b>The course book's second table</b> (edition 2023/2024, start of \"Techniques of integration\"). It adds \\(\\tan\\), \\(\\cot\\), \\(\\sec\\) and \\(\\csc\\), the rows marked \"Book\" below, and writes the hyperbolic answers with ln:\\[\\int\\frac{dx}{a^2-x^2}=\\frac{1}{2a}\\ln\\left|\\frac{a+x}{a-x}\\right|+c\\]\\[\\int\\frac{dx}{\\sqrt{x^2\\pm a^2}}=\\ln\\left|x+\\sqrt{x^2\\pm a^2}\\right|+c\\]Both forms are right: \\(\\tanh^{-1}\\), \\(\\sinh^{-1}\\) and \\(\\cosh^{-1}\\) of formulas 20 to 22 are logarithms, and the difference is only a constant. If the choices of a question have ln and not \\(\\sinh^{-1}\\), use this form."
     ],
     "table": [
      [
       "No.",
       "Integral",
       "Result"
      ],
      [
       "1",
       "\\(\\int a\\,dx\\)",
       "\\(ax+c\\)"
      ],
      [
       "2",
       "\\(\\int x^n\\,dx,\\ n\\ne-1\\)",
       "\\(\\frac{x^{n+1}}{n+1}+c\\)"
      ],
      [
       "3",
       "\\(\\int\\frac1x\\,dx\\)",
       "\\(\\ln|x|+c\\)"
      ],
      [
       "4",
       "\\(\\int\\sin x\\,dx\\)",
       "\\(-\\cos x+c\\)"
      ],
      [
       "5",
       "\\(\\int\\cos x\\,dx\\)",
       "\\(\\sin x+c\\)"
      ],
      [
       "6",
       "\\(\\int\\sec^2x\\,dx\\)",
       "\\(\\tan x+c\\)"
      ],
      [
       "7",
       "\\(\\int\\csc^2x\\,dx\\)",
       "\\(-\\cot x+c\\)"
      ],
      [
       "8",
       "\\(\\int\\sinh x\\,dx\\)",
       "\\(\\cosh x+c\\)"
      ],
      [
       "9",
       "\\(\\int\\cosh x\\,dx\\)",
       "\\(\\sinh x+c\\)"
      ],
      [
       "10",
       "\\(\\int\\operatorname{sech}^2x\\,dx\\)",
       "\\(\\tanh x+c\\)"
      ],
      [
       "11",
       "\\(\\int\\operatorname{csch}^2x\\,dx\\)",
       "\\(-\\coth x+c\\)"
      ],
      [
       "12",
       "\\(\\int e^{kx}\\,dx\\)",
       "\\(\\frac1ke^{kx}+c\\)"
      ],
      [
       "13",
       "\\(\\int a^x\\,dx,\\ a>0,\\ a\\ne1\\)",
       "\\(\\frac{a^x}{\\ln a}+c\\)"
      ],
      [
       "14",
       "\\(\\int\\frac{1}{\\sqrt{a^2-x^2}}\\,dx\\)",
       "\\(\\sin^{-1}\\frac xa+c\\)"
      ],
      [
       "15",
       "\\(\\int\\frac{-1}{\\sqrt{a^2-x^2}}\\,dx\\)",
       "\\(\\cos^{-1}\\frac xa+c\\)"
      ],
      [
       "16",
       "\\(\\int\\frac{1}{x^2+a^2}\\,dx\\)",
       "\\(\\frac1a\\tan^{-1}\\frac xa+c\\)"
      ],
      [
       "17",
       "\\(\\int\\frac{-1}{x^2+a^2}\\,dx\\)",
       "\\(\\frac1a\\cot^{-1}\\frac xa+c\\)"
      ],
      [
       "18",
       "\\(\\int\\frac{1}{x\\sqrt{x^2-a^2}}\\,dx\\)",
       "\\(\\frac1a\\sec^{-1}\\frac xa+c\\)"
      ],
      [
       "19",
       "\\(\\int\\frac{1}{x^2-a^2}\\,dx\\)",
       "\\(-\\frac1a\\coth^{-1}\\frac xa+c\\) ‡"
      ],
      [
       "20",
       "\\(\\int\\frac{1}{a^2-x^2}\\,dx\\)",
       "\\(\\frac1a\\tanh^{-1}\\frac xa+c\\)"
      ],
      [
       "21",
       "\\(\\int\\frac{1}{\\sqrt{x^2+a^2}}\\,dx\\)",
       "\\(\\sinh^{-1}\\frac xa+c\\)"
      ],
      [
       "22",
       "\\(\\int\\frac{1}{\\sqrt{x^2-a^2}}\\,dx\\)",
       "\\(\\cosh^{-1}\\frac xa+c\\)"
      ],
      [
       "Rev 2",
       "\\(\\int\\sec x\\tan x\\,dx\\)",
       "\\(\\sec x+c\\)"
      ],
      [
       "Rev 2",
       "\\(\\int\\csc x\\cot x\\,dx\\)",
       "\\(-\\csc x+c\\)"
      ],
      [
       "Book",
       "\\(\\int\\tan x\\,dx\\)",
       "\\(-\\ln|\\cos x|+c\\)"
      ],
      [
       "Book",
       "\\(\\int\\cot x\\,dx\\)",
       "\\(\\ln|\\sin x|+c\\)"
      ],
      [
       "Book",
       "\\(\\int\\sec x\\,dx\\)",
       "\\(\\ln\\left|\\tan\\left(\\frac x2+\\frac\\pi4\\right)\\right|+c\\)"
      ],
      [
       "Book",
       "\\(\\int\\csc x\\,dx\\)",
       "\\(\\ln\\left|\\tan\\frac x2\\right|+c\\)"
      ]
     ],
     "fig": [
      "ca-formcards"
     ],
     "figAt": {
      "ca-formcards": 3
     },
     "figH": {
      "ca-formcards": "Test yourself on the table"
     }
    },
    {
     "h": "The method: how to solve any basic integral",
     "pts": [
      "<b>Step 1, look at the form.</b> There is <b>no product rule and no quotient rule</b> for integrals. So first turn the integrand into a <b>sum of simple terms</b>: open the brackets, or divide every term of the top by the bottom.",
      "<b>Step 2, write every root and fraction as a power.</b>\\[\\sqrt[n]{x^m}=x^{m/n}\\]\\[\\frac{1}{x^m}=x^{-m}\\]\\[\\frac{1}{\\sqrt x}=x^{-1/2}\\]",
      "<b>Step 3, integrate term by term.</b> A constant multiplier stays outside. For a power: <b>add 1 to the power, then divide by the new power</b>.\\[\\int[k f\\pm m g]\\,dx\\]\\[=k\\int f\\,dx\\pm m\\int g\\,dx\\]",
      "<b>Step 4, write one \\(+c\\)</b> at the end. One constant is enough for the whole answer.",
      "<b>Step 5, the self-check: differentiate it back.</b> The derivative of your answer must be the function you started with. For example \\(\\int x^{-4}\\,dx=\\frac{x^{-3}}{-3}+c\\), and back:\\[\\frac{d}{dx}\\left(\\frac{x^{-3}}{-3}\\right)=\\frac{-3x^{-4}}{-3}=x^{-4}\\]",
      "<b>The one exception of the power rule.</b> For \\(n=-1\\) the rule would divide by 0. Use \\(\\int x^{-1}\\,dx=\\int\\frac1x\\,dx=\\ln|x|+c\\).",
      "<b>Common mistakes.</b> (1) Forgetting \\(+c\\). (2) Adding 1 to a negative power the wrong way: \\(-6+1=-5\\), not \\(-7\\). (3) Dividing by the old power. (4) Integrating the top and the bottom separately. (5) Treating a constant such as \\(\\pi^2\\) or \\(e^e\\) as a power of x: its integral is \\(\\pi^2x\\)."
     ],
     "fig": [
      "ca-powerup"
     ],
     "figAt": {
      "ca-powerup": 4
     },
     "figH": {
      "ca-powerup": "The power rule backwards, move by move"
     }
    },
    {
     "h": "Example 1.1 a to f and the book's Example 3",
     "pts": [
      "<b>Warm-up (book, Example 3).</b> \\(\\int5\\,dx=5x+c\\), \\(\\int-7\\,dx=-7x+c\\), \\(\\int\\frac{-5}{3}\\,dx=\\frac{-5}{3}x+c\\), \\(\\int x^3\\,dx=\\frac14x^4+c\\), \\(\\int\\frac1{x^4}\\,dx=\\int x^{-4}\\,dx=\\frac{x^{-3}}{-3}+c\\).",
      "<b>a)</b> \\(\\int(5t^3-10t^{-6}+4)\\,dt\\). Three terms, integrate each one. Note \\(-6+1=-5\\).\\[=5\\cdot\\frac{t^4}{4}-10\\cdot\\frac{t^{-5}}{-5}+4t+c\\]\\[=\\frac54t^4+2t^{-5}+4t+c\\]",
      "<b>b)</b> \\(\\int(x^8+x^{-8})\\,dx\\). This one is about negative exponents: \\(-8+1=-7\\).\\[=\\frac19x^9-\\frac17x^{-7}+c\\]",
      "<b>c)</b> \\(\\int\\left(3\\sqrt[4]{x^3}+\\frac{7}{x^5}+\\frac{1}{6\\sqrt x}\\right)dx\\). Write everything as powers first. The 6 stays in the bottom as \\(\\frac16\\).\\[=\\int\\left(3x^{3/4}+7x^{-5}+\\frac16x^{-1/2}\\right)dx\\]\\[=3\\cdot\\frac{x^{7/4}}{7/4}+7\\cdot\\frac{x^{-4}}{-4}+\\frac16\\cdot\\frac{x^{1/2}}{1/2}+c\\]\\[=\\frac{12}{7}x^{7/4}-\\frac74x^{-4}+\\frac13x^{1/2}+c\\]",
      "<b>d)</b> \\(\\int dy=\\int1\\,dy=y+c\\). Do not make it harder than it is.",
      "<b>e)</b> \\(\\int(w+\\sqrt[3]w)(4-w^2)\\,dw\\). A product: open the brackets, then integrate. Here \\(w^{1/3}\\cdot w^2=w^{7/3}\\).\\[=\\int\\left(4w-w^3+4w^{1/3}-w^{7/3}\\right)dw\\]\\[=2w^2-\\frac14w^4+3w^{4/3}-\\frac{3}{10}w^{10/3}+c\\]",
      "<b>f)</b> \\(\\int\\frac{4x^{10}-2x^4+15x^2}{x^3}\\,dx\\). A quotient: divide <b>every</b> term of the top by \\(x^3\\).\\[=\\int\\left(4x^7-2x+\\frac{15}{x}\\right)dx\\]\\[=\\frac12x^8-x^2+15\\ln|x|+c\\]",
      "<b>Differentiate f back:</b> \\(\\frac{d}{dx}\\left(\\frac12x^8-x^2+15\\ln|x|\\right)=4x^7-2x+\\frac{15}{x}\\), the same function. Parts c, e and f came back word for word in finals, so solve them without looking."
     ],
     "fig": [
      "ca-rewrite"
     ],
     "figAt": {
      "ca-rewrite": 6
     },
     "figH": {
      "ca-rewrite": "Example 1.1: the three that came in finals"
     }
    },
    {
     "h": "Section examples 1 to 10: constants, powers and splitting fractions",
     "pts": [
      "<b>Constants.</b> \\(\\int3\\,dx=3x+c\\) and \\(\\int(\\sqrt2-e)\\,dx=(\\sqrt2-e)x+c\\), because \\(\\sqrt2\\) and e are just numbers.",
      "<b>Powers.</b> \\(\\int(3x^2+1)\\,dx=x^3+x+c\\). With a root:\\[\\int\\left(\\sqrt[3]{x^2}-\\frac3x\\right)dx=\\int\\left(x^{2/3}-\\frac3x\\right)dx\\]\\[=\\frac35x^{5/3}-3\\ln|x|+c\\]",
      "<b>A root in the bottom and \\(\\pi^2\\).</b> \\(\\pi^2\\) is a constant, so its integral is \\(\\pi^2x\\).\\[\\int\\left(\\frac{1}{\\sqrt[4]{x^3}}+\\pi^2\\right)dx=\\int\\left(x^{-3/4}+\\pi^2\\right)dx\\]\\[=\\frac{x^{1/4}}{1/4}+\\pi^2x+c=4\\sqrt[4]x+\\pi^2x+c\\]",
      "<b>A bracket squared.</b> Open it first.\\[\\int(x-2)^2dx=\\int(x^2-4x+4)\\,dx\\]\\[=\\frac{x^3}{3}-2x^2+4x+c\\]",
      "<b>A bracket squared over x.</b> Open the bracket, then divide each term by x.\\[\\int\\frac{(x+3)^2}{x}\\,dx=\\int\\left(x+6+\\frac9x\\right)dx\\]\\[=\\frac{x^2}{2}+6x+9\\ln|x|+c\\]",
      "<b>The top is the derivative of the bottom.</b> \\(\\int\\frac{2x}{x^2+1}\\,dx=\\ln(x^2+1)+c\\). If a number is missing, put it and divide by it:\\[\\int\\frac{x}{x^2+1}\\,dx=\\frac12\\int\\frac{2x}{x^2+1}\\,dx\\]\\[=\\frac12\\ln(x^2+1)+c\\]",
      "<b>Add and subtract.</b> When the top and the bottom are nearly the same, write the top as (bottom) minus 1.\\[\\int\\frac{x}{x+1}\\,dx=\\int\\frac{(x+1)-1}{x+1}\\,dx\\]\\[=\\int\\left(1-\\frac{1}{x+1}\\right)dx\\]\\[=x-\\ln|x+1|+c\\]"
     ]
    },
    {
     "h": "Example 2 a to e: exponentials, trig and inverse trig in the table",
     "pts": [
      "<b>a)</b> \\(\\int(3e^x+5\\cos x-10\\sec^2x)\\,dx\\). Only the formulas.\\[=3e^x+5\\sin x-10\\tan x+c\\]",
      "<b>b)</b> \\(\\int\\left(2\\sec w\\tan w+\\frac{1}{6w}\\right)dw\\). Careful: \\(\\frac{1}{6w}=\\frac16\\cdot\\frac1w\\), so the 6 stays in the bottom.\\[=2\\sec w+\\frac16\\ln|w|+c\\]",
      "<b>c)</b> \\(\\int\\left(\\frac{23}{y^2+1}+6\\csc y\\cot y+\\frac9y\\right)dy\\).\\[=23\\tan^{-1}y-6\\csc y+9\\ln|y|+c\\]",
      "<b>d)</b> \\(\\int\\left(\\frac{3}{\\sqrt{1-x^2}}+6\\sin x+10\\sinh x\\right)dx\\). Compare the signs of \\(\\sin\\) and \\(\\sinh\\).\\[=3\\sin^{-1}x-6\\cos x+10\\cosh x+c\\]",
      "<b>e)</b> \\(\\int\\frac{7-6\\sin^2\\theta}{\\sin^2\\theta}\\,d\\theta\\). Break up the quotient and use \\(\\frac{1}{\\sin^2\\theta}=\\csc^2\\theta\\).\\[=\\int(7\\csc^2\\theta-6)\\,d\\theta\\]\\[=-7\\cot\\theta-6\\theta+c\\]",
      "<b>Differentiate e back:</b> \\(\\frac{d}{d\\theta}(-7\\cot\\theta-6\\theta)=7\\csc^2\\theta-6=\\frac{7-6\\sin^2\\theta}{\\sin^2\\theta}\\). It matches."
     ]
    },
    {
     "h": "Section rules when f(x) is inside: look for its derivative",
     "pts": [
      "<b>The method.</b> (1) Find the inner function f. (2) Compute \\(f'\\). (3) If \\(f'\\) stands beside it, use the rule. (4) If only a <b>number</b> is missing, multiply inside by it and divide outside. (5) If an x is missing, this method does not work.",
      "<b>\\(f'\\) over f</b> gives a logarithm.\\[\\int\\frac{e^{3x}}{e^{3x}+1}\\,dx=\\frac13\\int\\frac{3e^{3x}}{e^{3x}+1}\\,dx\\]\\[=\\frac13\\ln(e^{3x}+1)+c\\]",
      "<b>Exponentials with e.</b> \\(\\int e^{4x}\\,dx=\\frac{e^{4x}}{4}+c\\), and with \\(f'\\) beside \\(e^f\\):\\[\\int x^2e^{x^3}dx=\\frac13\\int3x^2e^{x^3}dx=\\frac13e^{x^3}+c\\]\\[\\int\\frac{e^{\\sqrt x}}{\\sqrt x}\\,dx=2\\int\\frac{e^{\\sqrt x}}{2\\sqrt x}\\,dx=2e^{\\sqrt x}+c\\]",
      "<b>A trick.</b> \\(\\int\\frac{e^{\\ln x}}{x}\\,dx=e^{\\ln x}+c=x+c\\). It is also clear at once: \\(e^{\\ln x}=x\\), so the integrand is 1.",
      "<b>Exponentials with another base a.</b> Divide by \\(\\ln a\\) and by the number r beside x.\\[\\int7^{4x}\\,dx=\\frac{7^{4x}}{4\\ln7}+c\\]\\[\\int(2^x+2^{-x})^2dx=\\int(2^{2x}+2+2^{-2x})\\,dx\\]\\[=\\frac{2^{2x}}{2\\ln2}+2x-\\frac{2^{-2x}}{2\\ln2}+c\\]",
      "<b>\\(f'\\) beside a power of f.</b> Raise the power of f by 1 and divide by the new power.\\[\\int\\frac{x}{\\sqrt[3]{x^2+1}}\\,dx=\\frac12\\int2x(x^2+1)^{-1/3}dx\\]\\[=\\frac12\\cdot\\frac{(x^2+1)^{2/3}}{2/3}+c\\]\\[=\\frac34\\sqrt[3]{(x^2+1)^2}+c\\]",
      "<b>Two integrals with \\(\\ln x\\).</b> The derivative of \\(\\ln x\\) is \\(\\frac1x\\). Do not mix them: in the first \\(\\ln x\\) is on the top, in the second it is in the bottom.\\[\\int\\frac{\\ln x}{x}\\,dx=\\frac{(\\ln x)^2}{2}+c\\]\\[\\int\\frac{1}{x\\ln x}\\,dx=\\int\\frac{1/x}{\\ln x}\\,dx=\\ln|\\ln x|+c\\]",
      "<b>Differentiate one back:</b> \\(\\frac{d}{dx}\\left(\\frac13e^{x^3}\\right)=\\frac13\\cdot3x^2e^{x^3}=x^2e^{x^3}\\). Lecture 9 gives the general method behind these rules, substitution."
     ],
     "formula": [
      "∫ f'/f dx     = ln|f| + c",
      "∫ e^(r x) dx  = e^(r x) / r + c",
      "∫ f' e^f dx   = e^f + c",
      "∫ a^(r x) dx  = a^(r x) / (r ln a) + c",
      "∫ f' f^n dx   = f^(n+1) / (n+1) + c",
      "               (n ≠ -1)"
     ],
     "fig": [
      "ca-inside"
     ],
     "figAt": {
      "ca-inside": 0
     },
     "figH": {
      "ca-inside": "Find f, find f ′, repair the missing number"
     }
    },
    {
     "h": "Trigonometric integrals with a function inside",
     "pts": [
      "The six rules are the table rules with f in place of x and \\(f'\\) beside them. If \\(f=kx\\), just <b>divide by k</b>.",
      "<b>Number beside x.</b>\\[\\int\\sin3x\\,dx=-\\frac13\\cos3x+c\\]\\[\\int\\sec^2 4x\\,dx=\\frac14\\tan4x+c\\]",
      "<b>\\(f'\\) beside it.</b> In each one the missing number is put inside and divided outside.\\[\\int x\\cos(x^2)\\,dx=\\frac12\\sin(x^2)+c\\]\\[\\int\\frac{\\cos\\sqrt x}{\\sqrt x}\\,dx=2\\sin\\sqrt x+c\\]\\[\\int\\frac{\\csc^2(\\ln x)}{x}\\,dx=-\\cot(\\ln x)+c\\]",
      "<b>Rewrite first with the reciprocals</b> \\(\\sec x=\\frac{1}{\\cos x}\\), \\(\\csc x=\\frac{1}{\\sin x}\\), \\(\\tan x=\\frac{\\sin x}{\\cos x}\\), \\(\\cot x=\\frac{\\cos x}{\\sin x}\\).\\[\\int\\left(\\frac{1}{\\sin^2 2x}+\\frac{1}{\\cos^2 4x}\\right)dx\\]\\[=\\int(\\csc^2 2x+\\sec^2 4x)\\,dx\\]\\[=-\\frac12\\cot2x+\\frac14\\tan4x+c\\]",
      "<b>One integral, two ways.</b> \\(\\int\\frac{\\cos x}{\\sin^2x}\\,dx\\). First way: it is \\(\\int\\csc x\\cot x\\,dx=-\\csc x+c\\). Second way, \\(f'f^n\\) with \\(f=\\sin x\\):\\[\\int\\cos x(\\sin x)^{-2}dx=\\frac{(\\sin x)^{-1}}{-1}+c\\]\\[=-\\frac{1}{\\sin x}+c=-\\csc x+c\\]",
      "<b>The integral of tan x</b> is not in the lecture's numbered table; it is \\(f'/f\\) with \\(f=\\cos x\\) and a minus. In the same way \\(\\int\\cot x\\,dx=\\int\\frac{\\cos x}{\\sin x}\\,dx=\\ln|\\sin x|+c\\).\\[\\int\\tan x\\,dx=-\\int\\frac{-\\sin x}{\\cos x}\\,dx\\]\\[=-\\ln|\\cos x|+c\\]"
     ],
     "formula": [
      "∫ f' sin f dx       = -cos f + c",
      "∫ f' cos f dx       =  sin f + c",
      "∫ f' sec^2 f dx     =  tan f + c",
      "∫ f' csc^2 f dx     = -cot f + c",
      "∫ f' sec f tan f dx =  sec f + c",
      "∫ f' csc f cot f dx = -csc f + c"
     ]
    },
    {
     "h": "Trig identities: remove the square before you integrate",
     "pts": [
      "<b>Why we need them.</b> \\(\\sin^2x\\), \\(\\cos^2x\\) and \\(\\tan^2x\\) are not in the table. The identity changes each one into functions that are in the table.",
      "<b>tan squared:</b> use \\(\\tan^2x=\\sec^2x-1\\).\\[\\int\\tan^2x\\,dx=\\int(\\sec^2x-1)\\,dx\\]\\[=\\tan x-x+c\\]",
      "<b>sin squared:</b> the angle doubles, so \\(\\sin^23x=\\frac12(1-\\cos6x)\\).\\[\\int\\sin^23x\\,dx=\\frac12\\int(1-\\cos6x)\\,dx\\]\\[=\\frac12\\left(x-\\frac{\\sin6x}{6}\\right)+c\\]",
      "<b>cos squared:</b> the same with a plus, \\(\\cos^24x=\\frac12(1+\\cos8x)\\).\\[\\int\\cos^24x\\,dx=\\frac12\\int(1+\\cos8x)\\,dx\\]\\[=\\frac12\\left(x+\\frac{\\sin8x}{8}\\right)+c\\]",
      "<b>Double angle in a fraction:</b> \\(\\sin2x=2\\sin x\\cos x\\), then cancel.\\[\\int\\frac{\\sin2x}{\\sin x}\\,dx=\\int2\\cos x\\,dx\\]\\[=2\\sin x+c\\]",
      "<b>Differentiate back the sin squared answer:</b> \\(\\frac{d}{dx}\\left(\\frac12x-\\frac1{12}\\sin6x\\right)=\\frac12-\\frac12\\cos6x=\\sin^23x\\). <b>Trap:</b> \\(\\int\\sin^2x\\,dx\\) is not \\(\\frac{\\sin^3x}{3}\\); differentiating that gives an extra \\(\\cos x\\)."
     ],
     "formula": [
      "sin^2 x + cos^2 x = 1",
      "tan^2 x = sec^2 x - 1",
      "sin^2 x = (1 - cos 2x) / 2",
      "cos^2 x = (1 + cos 2x) / 2",
      "sin 2x  = 2 sin x cos x"
     ],
     "fig": [
      "ca-squares"
     ],
     "figAt": {
      "ca-squares": 3
     },
     "figH": {
      "ca-squares": "Why sin² turns into ½ and a wave"
     }
    },
    {
     "h": "Inverse trigonometric integrals",
     "pts": [
      "<b>Recognise the form.</b> Number squared <b>plus</b> \\(x^2\\) with no root gives \\(\\tan^{-1}\\), with \\(\\frac1a\\) in front. Number squared <b>minus</b> \\(x^2\\) under a root in the bottom gives \\(\\sin^{-1}\\), with nothing in front. Always find a first: a is the <b>square root</b> of the number.",
      "<b>Example.</b> \\(a^2=36\\), so \\(a=6\\):\\[\\int\\frac{4}{x^2+36}\\,dx=4\\cdot\\frac16\\tan^{-1}\\frac x6+c\\]\\[=\\frac23\\tan^{-1}\\frac x6+c\\]",
      "<b>Example.</b> \\(a^2=4\\), so \\(a=2\\): \\(\\int\\frac{1}{\\sqrt{4-x^2}}\\,dx=\\sin^{-1}\\frac x2+c\\).",
      "<b>Split the top.</b> The section board marks this one \"Final 2021\" and leaves it without a solution. Split it into two fractions: the first is \\(\\tan^{-1}\\), the second is \\(f'/f\\).\\[\\int\\frac{1+2x}{x^2+1}\\,dx\\]\\[=\\int\\frac{1}{x^2+1}\\,dx+\\int\\frac{2x}{x^2+1}\\,dx\\]\\[=\\tan^{-1}x+\\ln(x^2+1)+c\\]",
      "<b>The same idea with a root.</b> The second part is \\(f'f^n\\) with \\(f=1-x^2\\) and \\(n=-\\frac12\\).\\[\\int\\frac{1-2x}{\\sqrt{1-x^2}}\\,dx\\]\\[=\\sin^{-1}x+\\int-2x(1-x^2)^{-1/2}dx\\]\\[=\\sin^{-1}x+\\frac{(1-x^2)^{1/2}}{1/2}+c\\]\\[=\\sin^{-1}x+2\\sqrt{1-x^2}+c\\]",
      "<b>Notation warning from the section:</b> \\(\\tan^{-1}x\\ne\\frac{1}{\\tan x}\\). It is the inverse function, the \"shift tan\" key of the calculator.",
      "<b>Which one is it?</b> \\(\\frac{1}{x^2+1}\\) gives \\(\\tan^{-1}x\\). \\(\\frac{x}{x^2+1}\\) gives \\(\\frac12\\ln(x^2+1)\\). \\(\\frac{x^2+1}{x}\\) is divided term by term. Look at the top before you choose."
     ],
     "fig": [
      "ca-topbottom"
     ],
     "figAt": {
      "ca-topbottom": 6
     },
     "figH": {
      "ca-topbottom": "Look at the top before you choose"
     }
    },
    {
     "h": "The definite integral and the Fundamental Theorem of Calculus",
     "pts": [
      "<b>Theorem 2.1 (Fundamental Theorem of Calculus, Part I).</b> If f is <b>continuous</b> on \\([a,b]\\) and F is <b>any</b> antiderivative of f, then:\\[\\int_a^bf(x)\\,dx=F(b)-F(a)\\]",
      "<b>The method.</b> (1) Check that f is continuous on the interval. (2) Find F, without c. (3) Put it in square brackets with the limits. (4) Upper limit <b>minus</b> lower limit, each inside its own bracket.",
      "<b>Why no c?</b> \\((F(b)+c)-(F(a)+c)=F(b)-F(a)\\): it cancels.",
      "<b>Example 2.1.</b> \\(\\int_0^2(x^2-2x)\\,dx\\). The answer is negative because the curve is below the x-axis on \\([0,2]\\).\\[=\\left[\\frac13x^3-x^2\\right]_0^2\\]\\[=\\left(\\frac83-4\\right)-(0-0)=-\\frac43\\]",
      "<b>Example 2.2.</b> \\(\\int_1^4\\left(\\sqrt x-\\frac{1}{x^2}\\right)dx\\). Note \\(-\\int x^{-2}\\,dx=+x^{-1}\\) and \\(4^{3/2}=8\\).\\[=\\int_1^4\\left(x^{1/2}-x^{-2}\\right)dx\\]\\[=\\left[\\frac23x^{3/2}+x^{-1}\\right]_1^4\\]\\[=\\left(\\frac{16}{3}+\\frac14\\right)-\\left(\\frac23+1\\right)=\\frac{47}{12}\\]",
      "<b>Example 2.6, with a slide error.</b> The slide asks for \\(\\int_1^3(x^2+x)\\,dx\\) (that is \\(\\frac{38}{3}\\), the same as Example 2.5) but then solves another integral, \\(\\int_1^8\\sqrt{1+3x}\\,dx\\). ‡ The solution itself is right:\\[\\int_1^8\\sqrt{1+3x}\\,dx=\\left[\\frac{(1+3x)^{3/2}}{3\\times\\frac32}\\right]_1^8\\]\\[=\\frac29\\left[25^{3/2}-4^{3/2}\\right]\\]\\[=\\frac29(125-8)=26\\]",
      "<b>Useful check.</b> A definite integral of a positive function must be positive, and of a negative function must be negative. If the sign is wrong, look for a lost minus in \\(-F(a)\\)."
     ],
     "fig": [
      "ca-ftc"
     ],
     "figAt": {
      "ca-ftc": 5
     },
     "figH": {
      "ca-ftc": "Move the upper limit: F(b) − F(a)"
     }
    },
    {
     "h": "Signed area, total area, the area under one curve and the average value",
     "pts": [
      "<b>Definition 2.1.</b> Suppose \\(f\\ge0\\) on \\([a,b]\\) with area \\(A_1\\) between the curve and the x-axis, and \\(f\\le0\\) on \\([b,c]\\) with area \\(A_2\\). Then the <b>signed area</b> for \\(a\\le x\\le c\\) is \\(A_1-A_2\\), and the <b>total area</b> is \\(A_1+A_2\\).",
      "<b>The figure</b> shows a wave: the pink part \\(A_1\\) is above the axis from a to b, the blue part \\(A_2\\) is below it from b to c. The definite integral gives the signed area; a real area is never negative.",
      "<b>The method for an area under a curve.</b> (1) Check the sign of f on the interval. (2) If \\(f\\ge0\\), area \\(=\\int_a^bf(x)\\,dx\\). (3) If f changes sign, cut at the zero and add the positive sizes (Lecture 8 has more of these).",
      "<b>Example 2.3.</b> The area under \\(\\sin x\\) on \\([0,\\pi]\\), where \\(\\sin x\\ge0\\):\\[\\int_0^\\pi\\sin x\\,dx=\\left[-\\cos x\\right]_0^\\pi\\]\\[=(-\\cos\\pi)-(-\\cos0)=1+1=2\\]",
      "<b>Example 2.4.</b> The area under \\(y=x^2+2x+1\\) between \\(x=1\\) and \\(x=2\\):\\[\\left[\\frac{x^3}{3}+x^2+x\\right]_1^2\\]\\[=\\left(\\frac83+4+2\\right)-\\left(\\frac13+1+1\\right)=6\\frac13\\]",
      "<b>Example 2.5.</b> The area under \\(y=x^2+x\\) between \\(x=1\\) and \\(x=3\\). The slide prints \\(\\frac{3^2}{3}\\) in the first place; it must be \\(\\frac{3^3}{3}=9\\). Its final answer \\(\\frac{38}{3}\\) is right. ‡\\[\\left[\\frac{x^3}{3}+\\frac{x^2}{2}\\right]_1^3=\\left(9+\\frac92\\right)-\\left(\\frac13+\\frac12\\right)\\]\\[=\\frac{38}{3}\\]",
      "<b>Example 2.7.</b> The area bounded by \\(y=x^2\\), the x-axis and the lines \\(x=1\\), \\(x=5\\): \\(\\left[\\frac{x^3}{3}\\right]_1^5=\\frac13(125-1)=\\frac{124}{3}\\approx41.33\\).",
      "<b>Average value of a function.</b> ‡ No lecture file has it, but the finals of 2017/2018 and 2018/2019 asked for it: the integral divided by the length of the interval. For \\(x^2\\) on \\([0,3]\\) it is \\(\\frac13\\left[\\frac{x^3}{3}\\right]_0^3=\\frac13\\cdot9=3\\).\\[\\text{average}=\\frac{1}{b-a}\\int_a^bf(x)\\,dx\\]"
     ],
     "fig": [
      "ca-signed"
     ],
     "figAt": {
      "ca-signed": 2
     },
     "figH": {
      "ca-signed": "Signed area and total area"
     }
    },
    {
     "h": "Sheet 2 solved, a to q: polynomials, brackets and roots",
     "pts": [
      "<b>a, b, c, d (term by term).</b> The sheet prints no i and no r. Every answer here takes \\(+c\\).<br>a) \\(3x^2-6x+3\\), b) \\(8x^3-x^2+5x-1\\), c) \\(x^5+\\frac14x^4+\\frac13x^3\\), d) \\(-\\frac{x^4}{2}-\\frac{x^3}{3}-\\frac{x^2}{6}\\):\\[\\text{a)}\\ \\ x^3-3x^2+3x+c\\]\\[\\text{b)}\\ \\ 2x^4-\\frac{x^3}{3}+\\frac52x^2-x+c\\]\\[\\text{c)}\\ \\ \\frac{x^6}{6}+\\frac{x^5}{20}+\\frac{x^4}{12}+c\\]\\[\\text{d)}\\ \\ -\\frac{x^5}{10}-\\frac{x^4}{12}-\\frac{x^3}{18}+c\\]",
      "<b>e)</b> \\(\\int(2x-6)^3dx\\). The derivative of \\(2x-6\\) is 2, so put 2 inside and divide by 2 outside. Opening the bracket gives the same answer up to a constant: \\(2x^4-24x^3+108x^2-216x+c\\).\\[=\\frac12\\int2(2x-6)^3dx\\]\\[=\\frac12\\cdot\\frac{(2x-6)^4}{4}+c=\\frac{(2x-6)^4}{8}+c\\]",
      "<b>f)</b> \\(\\int((\\sqrt x-5)^2-x)^2dx\\). Work from the inside out: \\((\\sqrt x-5)^2-x=x-10\\sqrt x+25-x=25-10\\sqrt x\\).\\[(25-10\\sqrt x)^2=625-500x^{1/2}+100x\\]\\[\\int=625x-\\frac{1000}{3}x^{3/2}+50x^2+c\\]",
      "<b>g)</b> \\(\\int(x^{10}-x^8+x^6-x^4)\\,dx\\) and <b>h)</b> \\(\\int(x^{-5}+x^{-3}+x^{-1})\\,dx\\). In h the last term is \\(\\frac1x\\), so it gives a logarithm.\\[\\text{g)}\\ \\ \\frac{x^{11}}{11}-\\frac{x^9}{9}+\\frac{x^7}{7}-\\frac{x^5}{5}+c\\]\\[\\text{h)}\\ \\ -\\frac{1}{4x^4}-\\frac{1}{2x^2}+\\ln|x|+c\\]",
      "<b>j)</b> \\(\\int(\\sqrt x+\\sqrt[5]x+\\sqrt[9]x)\\,dx\\): the powers are \\(\\frac12,\\frac15,\\frac19\\).<br><b>k)</b> \\(\\int(\\sqrt[5]{x^7}-\\sqrt[4]{x^8}+\\sqrt[3]{x^9})\\,dx\\): the powers are \\(\\frac75,2,3\\).\\[\\text{j)}\\ \\ \\frac23x^{3/2}+\\frac56x^{6/5}+\\frac9{10}x^{10/9}+c\\]\\[\\text{k)}\\ \\ \\frac5{12}x^{12/5}-\\frac{x^3}{3}+\\frac{x^4}{4}+c\\]",
      "<b>l)</b> \\(\\int\\left(\\frac{1}{\\sqrt[3]{3x^8}}-\\frac{1}{\\sqrt[7]{3x^5}}\\right)dx\\). The 3 is under the root too, so it comes out as \\(\\frac{1}{\\sqrt[3]3}\\) and \\(\\frac{1}{\\sqrt[7]3}\\).\\[=\\int\\left(\\frac{x^{-8/3}}{\\sqrt[3]3}-\\frac{x^{-5/7}}{\\sqrt[7]3}\\right)dx\\]\\[=-\\frac{3}{5\\sqrt[3]3}x^{-5/3}-\\frac{7}{2\\sqrt[7]3}x^{2/7}+c\\]",
      "<b>m)</b> \\(\\int\\left(\\frac{\\sqrt[3]{4x}}{6}+\\sqrt{\\frac{1}{x^4}}\\right)dx\\), where \\(\\sqrt{\\frac1{x^4}}=x^{-2}\\).<br><b>n)</b> \\(\\int(\\sqrt{x^5}-\\sqrt[5]{x^2})\\,dx\\): the powers are \\(\\frac52\\) and \\(\\frac25\\).\\[\\text{m)}\\ \\ \\frac{\\sqrt[3]4}{6}\\cdot\\frac34x^{4/3}-\\frac1x+c\\]\\[=\\frac{\\sqrt[3]4}{8}x^{4/3}-\\frac1x+c\\]\\[\\text{n)}\\ \\ \\frac27x^{7/2}-\\frac57x^{7/5}+c\\]",
      "<b>o)</b> \\(\\int\\left(\\sqrt[3]{x\\sqrt x}+\\sqrt[6]{x^5\\sqrt{x^4}}\\right)dx\\). A root inside a root: start from the inside. \\(x\\sqrt x=x^{3/2}\\), its cube root is \\(x^{1/2}\\). \\(x^5\\sqrt{x^4}=x^7\\), its sixth root is \\(x^{7/6}\\).\\[=\\frac23x^{3/2}+\\frac6{13}x^{13/6}+c\\]",
      "<b>p)</b> \\(\\int\\sqrt{x\\sqrt{x^3\\sqrt{x^5\\sqrt{x^7}}}}\\,dx\\). Each square root halves the power: x is under one root, \\(x^3\\) under two, \\(x^5\\) under three, \\(x^7\\) under four.\\[\\frac12+\\frac34+\\frac58+\\frac7{16}=\\frac{37}{16}\\]\\[\\int x^{37/16}dx=\\frac{16}{53}x^{53/16}+c\\]",
      "<b>q)</b> \\(\\int(1-3x+x^3)\\sqrt[3]x\\,dx\\). Multiply each term by \\(x^{1/3}\\), so add \\(\\frac13\\) to each power.\\[=\\int\\left(x^{1/3}-3x^{4/3}+x^{10/3}\\right)dx\\]\\[=\\frac34x^{4/3}-\\frac97x^{7/3}+\\frac3{13}x^{13/3}+c\\]"
     ],
     "fig": [
      "ca-rootsum"
     ],
     "figAt": {
      "ca-rootsum": 8
     },
     "figH": {
      "ca-rootsum": "A root inside a root, then one easy integral"
     }
    },
    {
     "h": "Sheet 2 solved, s to z, and the indefinite integrals of Sheet 3",
     "pts": [
      "<b>s)</b> \\(\\int(\\pi^2+e-\\sqrt2)\\,dx=(\\pi^2+e-\\sqrt2)x+c\\). There is no x inside: it is all one constant.",
      "<b>t)</b> \\(\\int(1-x^e+e^x-e^e)\\,dx\\). Four different things: a number, a <b>power</b> \\(x^e\\) (use rule 2 with \\(n=e\\)), an <b>exponential</b> \\(e^x\\), and a <b>constant</b> \\(e^e\\).\\[=x-\\frac{x^{e+1}}{e+1}+e^x-e^ex+c\\]",
      "<b>u)</b> \\(\\int(4\\times8^x+4^x+6^x\\ln6)\\,dx\\). Divide each one by the ln of its base. In the last term \\(\\ln6\\) cancels.\\[=\\frac{4\\times8^x}{\\ln8}+\\frac{4^x}{\\ln4}+6^x+c\\]",
      "<b>v)</b> \\(\\int\\left(\\sin x+\\frac1x+\\cos x\\right)dx=-\\cos x+\\ln|x|+\\sin x+c\\). (Sheet 3 v is the same.)",
      "<b>w)</b> \\(\\int\\left(\\frac{1}{\\cos^2x}-\\frac{1}{\\sin^2x}\\right)dx\\). (Sheet 3 w is the same.) Minus times minus gives plus:\\[=\\int(\\sec^2x-\\csc^2x)\\,dx\\]\\[=\\tan x+\\cot x+c\\]",
      "<b>x)</b> \\(\\int\\left(\\frac{2}{1+x^2}-\\frac{5}{\\sqrt{1-x^2}}\\right)dx=2\\tan^{-1}x-5\\sin^{-1}x+c\\). (Sheet 3 x is the same.)",
      "<b>y)</b> \\(\\int\\frac{1}{x\\ln x}\\,dx\\). Write it as \\(\\frac{1/x}{\\ln x}\\), which is \\(f'/f\\) with \\(f=\\ln x\\). (Sheet 3 y is the same.)\\[=\\ln|\\ln x|+c\\]",
      "<b>z)</b> \\(\\int(\\tan x+\\cot x)\\,dx\\). Both are \\(f'/f\\). (Sheet 3 z is the same.)\\[=-\\ln|\\cos x|+\\ln|\\sin x|+c\\]\\[=\\ln|\\tan x|+c\\]",
      "<b>Sheet 3, the last one, Z)</b> \\(\\int\\frac{x^2-2x}{x^3-3x^2+1}\\,dx\\). The derivative of the bottom is \\(3x^2-6x=3(x^2-2x)\\), three times the top.\\[=\\frac13\\int\\frac{3x^2-6x}{x^3-3x^2+1}\\,dx\\]\\[=\\frac13\\ln|x^3-3x^2+1|+c\\]",
      "<b>Sheet 3, definite q)</b> needs only this lecture: \\(\\int_{\\pi/4}^{\\pi/3}\\frac{1}{\\cos^2x}\\,dx=\\left[\\tan x\\right]_{\\pi/4}^{\\pi/3}=\\sqrt3-1\\). The other definite integrals of Sheet 3 need the methods of Lecture 9.",
      "<b>Self-check on three of them.</b> \\(\\frac{d}{dx}\\ln|\\ln x|=\\frac{1/x}{\\ln x}\\). \\(\\frac{d}{dx}(\\tan x+\\cot x)=\\sec^2x-\\csc^2x\\). \\(\\frac{d}{dx}\\left(\\frac{4\\times8^x}{\\ln8}\\right)=4\\times8^x\\)."
     ]
    }
   ],
   "cards": [
    [
     "What is an antiderivative of f?",
     "Any function F with \\(F'(x)=f(x)\\). It is also called a primitive."
    ],
    [
     "Definition of the indefinite integral",
     "\\(\\int f(x)\\,dx=F(x)+c\\), where F is any antiderivative of f and c is an arbitrary constant, the constant of integration."
    ],
    [
     "Name the parts of \\(\\int f(x)\\,dx\\)",
     "\\(\\int\\) is the integral sign, f is the integrand, x is the variable of integration."
    ],
    [
     "Why do we write \\(+c\\)?",
     "The derivative of a constant is 0, so \\(F(x)+c\\) is an antiderivative for every c. The graphs are vertical translations of each other."
    ],
    [
     "Power rule for integrals",
     "\\(\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+c\\), for \\(n\\ne-1\\). Add 1 to the power, then divide by the new power."
    ],
    [
     "\\(\\int\\frac1x\\,dx\\)",
     "\\(\\ln|x|+c\\). This is the case \\(n=-1\\) that the power rule cannot do."
    ],
    [
     "\\(\\int a\\,dx\\) and \\(\\int dx\\)",
     "\\(\\int a\\,dx=ax+c\\) and \\(\\int dx=x+c\\). Numbers such as \\(\\pi^2\\) and \\(e^e\\) are constants too."
    ],
    [
     "\\(\\int e^{kx}\\,dx\\)",
     "\\(\\frac1ke^{kx}+c\\): divide by the number beside x."
    ],
    [
     "\\(\\int a^x\\,dx\\) and \\(\\int a^{rx}\\,dx\\)",
     "\\(\\frac{a^x}{\\ln a}+c\\) and \\(\\frac{a^{rx}}{r\\ln a}+c\\), for \\(a>0\\), \\(a\\ne1\\)."
    ],
    [
     "\\(\\int\\sin x\\,dx\\) and \\(\\int\\cos x\\,dx\\)",
     "\\(-\\cos x+c\\) and \\(\\sin x+c\\)."
    ],
    [
     "\\(\\int\\sec^2x\\,dx\\) and \\(\\int\\csc^2x\\,dx\\)",
     "\\(\\tan x+c\\) and \\(-\\cot x+c\\)."
    ],
    [
     "\\(\\int\\sec x\\tan x\\,dx\\) and \\(\\int\\csc x\\cot x\\,dx\\)",
     "\\(\\sec x+c\\) and \\(-\\csc x+c\\)."
    ],
    [
     "The four hyperbolic integrals",
     "\\(\\int\\sinh x\\,dx=\\cosh x+c\\); \\(\\int\\cosh x\\,dx=\\sinh x+c\\); \\(\\int\\operatorname{sech}^2x\\,dx=\\tanh x+c\\); \\(\\int\\operatorname{csch}^2x\\,dx=-\\coth x+c\\)."
    ],
    [
     "\\(\\int\\frac{1}{\\sqrt{a^2-x^2}}\\,dx\\) and \\(\\int\\frac{1}{x^2+a^2}\\,dx\\)",
     "\\(\\sin^{-1}\\frac xa+c\\) and \\(\\frac1a\\tan^{-1}\\frac xa+c\\). Only the one without a root has \\(\\frac1a\\)."
    ],
    [
     "\\(\\int\\frac{-1}{\\sqrt{a^2-x^2}}\\,dx\\) and \\(\\int\\frac{-1}{x^2+a^2}\\,dx\\)",
     "\\(\\cos^{-1}\\frac xa+c\\) and \\(\\frac1a\\cot^{-1}\\frac xa+c\\)."
    ],
    [
     "\\(\\int\\frac{1}{x\\sqrt{x^2-a^2}}\\,dx\\), \\(\\int\\frac{1}{\\sqrt{x^2+a^2}}\\,dx\\), \\(\\int\\frac{1}{\\sqrt{x^2-a^2}}\\,dx\\)",
     "\\(\\frac1a\\sec^{-1}\\frac xa+c\\), \\(\\sinh^{-1}\\frac xa+c\\), \\(\\cosh^{-1}\\frac xa+c\\)."
    ],
    [
     "\\(\\int\\frac{1}{a^2-x^2}\\,dx\\) and \\(\\int\\frac{1}{x^2-a^2}\\,dx\\)",
     "\\(\\frac1a\\tanh^{-1}\\frac xa+c\\) and \\(-\\frac1a\\coth^{-1}\\frac xa+c\\). The lecture prints the second without its minus sign. ‡"
    ],
    [
     "Three rules with \\(f'\\) beside f",
     "\\(\\int\\frac{f'}{f}\\,dx=\\ln|f|+c\\); \\(\\int f'e^f\\,dx=e^f+c\\); \\(\\int f'f^n\\,dx=\\frac{f^{n+1}}{n+1}+c\\), \\(n\\ne-1\\)."
    ],
    [
     "\\(\\int\\tan x\\,dx\\) and \\(\\int\\cot x\\,dx\\)",
     "\\(-\\ln|\\cos x|+c\\) and \\(\\ln|\\sin x|+c\\). Both are \\(f'/f\\)."
    ],
    [
     "Identities for \\(\\sin^2x\\), \\(\\cos^2x\\), \\(\\tan^2x\\)",
     "\\(\\sin^2x=\\frac12(1-\\cos2x)\\); \\(\\cos^2x=\\frac12(1+\\cos2x)\\); \\(\\tan^2x=\\sec^2x-1\\)."
    ],
    [
     "Fundamental Theorem of Calculus, Part I",
     "If f is continuous on \\([a,b]\\) and F is any antiderivative of f, then \\(\\int_a^bf(x)\\,dx=F(b)-F(a)\\)."
    ],
    [
     "Signed area and total area",
     "With \\(A_1\\) above the x-axis and \\(A_2\\) below it: signed area \\(=A_1-A_2\\), total area \\(=A_1+A_2\\)."
    ],
    [
     "\\(\\int\\sec x\\,dx\\) and \\(\\int\\csc x\\,dx\\) (course book)",
     "\\(\\ln\\left|\\tan\\left(\\frac x2+\\frac\\pi4\\right)\\right|+c\\) and \\(\\ln\\left|\\tan\\frac x2\\right|+c\\)"
    ]
   ],
   "qa": [
    [
     "Find \\(\\int((\\sqrt x-5)^2-x)^2\\,dx\\).",
     "Simplify from the inside out.\\[(\\sqrt x-5)^2-x=25-10\\sqrt x\\]\\[(25-10\\sqrt x)^2=625-500x^{1/2}+100x\\]Integrate term by term.\\[=625x-500\\cdot\\frac{x^{3/2}}{3/2}+100\\cdot\\frac{x^2}{2}+c\\]\\[=625x-\\frac{1000}{3}x^{3/2}+50x^2+c\\]Check: the derivative is \\(625-500\\sqrt x+100x\\), the function we started with.",
     "Sheet 2"
    ],
    [
     "Find \\(\\int\\sqrt{x\\sqrt{x^3\\sqrt{x^5\\sqrt{x^7}}}}\\,dx\\).",
     "Work from the inside. Each root halves the power.\\[\\sqrt{x^7}=x^{7/2},\\quad x^5x^{7/2}=x^{17/2}\\]\\[\\sqrt{x^{17/2}}=x^{17/4},\\quad x^3x^{17/4}=x^{29/4}\\]\\[\\sqrt{x^{29/4}}=x^{29/8},\\quad x\\,x^{29/8}=x^{37/8}\\]\\[\\sqrt{x^{37/8}}=x^{37/16}\\]Now the power rule, with \\(\\frac{37}{16}+1=\\frac{53}{16}\\).\\[\\int x^{37/16}\\,dx=\\frac{16}{53}x^{53/16}+c\\]",
     "Sheet 2"
    ],
    [
     "Find \\(\\int(1-3x+x^3)\\sqrt[3]x\\,dx\\).",
     "There is no product rule for integrals, so multiply every term by \\(x^{1/3}\\).\\[=\\int\\left(x^{1/3}-3x^{4/3}+x^{10/3}\\right)dx\\]\\[=\\frac{x^{4/3}}{4/3}-3\\cdot\\frac{x^{7/3}}{7/3}+\\frac{x^{13/3}}{13/3}+c\\]\\[=\\frac34x^{4/3}-\\frac97x^{7/3}+\\frac{3}{13}x^{13/3}+c\\]Check: \\(\\frac34\\cdot\\frac43=1\\), \\(\\frac97\\cdot\\frac73=3\\), \\(\\frac3{13}\\cdot\\frac{13}3=1\\), so the derivative gives back the three terms.",
     "Sheet 2"
    ],
    [
     "Find \\(\\int(\\tan x+\\cot x)\\,dx\\).",
     "Write both with sin and cos. Each is a derivative over its function.\\[\\int\\tan x\\,dx=-\\int\\frac{-\\sin x}{\\cos x}\\,dx=-\\ln|\\cos x|\\]\\[\\int\\cot x\\,dx=\\int\\frac{\\cos x}{\\sin x}\\,dx=\\ln|\\sin x|\\]Together:\\[=\\ln|\\sin x|-\\ln|\\cos x|+c\\]\\[=\\ln|\\tan x|+c\\]Check: \\(\\frac{d}{dx}\\ln|\\tan x|=\\frac{\\sec^2x}{\\tan x}=\\frac{1}{\\sin x\\cos x}\\), and \\(\\tan x+\\cot x=\\frac{\\sin^2x+\\cos^2x}{\\sin x\\cos x}\\) is the same.",
     "Sheet 2 and Sheet 3"
    ],
    [
     "Find \\(\\int\\frac{x^2-2x}{x^3-3x^2+1}\\,dx\\).",
     "Let f be the bottom, \\(f=x^3-3x^2+1\\). Then \\(f'=3x^2-6x=3(x^2-2x)\\), which is 3 times the top. Put 3 inside and divide by 3 outside.\\[=\\frac13\\int\\frac{3x^2-6x}{x^3-3x^2+1}\\,dx\\]\\[=\\frac13\\ln|x^3-3x^2+1|+c\\]Check: the derivative is \\(\\frac13\\cdot\\frac{3(x^2-2x)}{x^3-3x^2+1}\\), the function we started with.",
     "Sheet 3"
    ],
    [
     "Compute \\(\\int_1^4\\left(\\sqrt x-\\frac{1}{x^2}\\right)dx\\) with the Fundamental Theorem.",
     "The function \\(x^{1/2}-x^{-2}\\) is continuous on \\([1,4]\\), so the theorem applies.\\[F(x)=\\frac23x^{3/2}+x^{-1}\\]\\[F(4)=\\frac23\\cdot8+\\frac14=\\frac{67}{12}\\]\\[F(1)=\\frac23+1=\\frac{20}{12}\\]\\[F(4)-F(1)=\\frac{47}{12}\\]",
     "Lecture example 2.2"
    ],
    [
     "Find \\(\\int\\frac{1-2x}{\\sqrt{1-x^2}}\\,dx\\).",
     "Split the top into two fractions.\\[\\int\\frac{1}{\\sqrt{1-x^2}}\\,dx=\\sin^{-1}x\\]\\[\\int-2x(1-x^2)^{-1/2}dx=\\frac{(1-x^2)^{1/2}}{1/2}\\]The second one is \\(f'f^n\\) with \\(f=1-x^2\\), \\(f'=-2x\\), \\(n=-\\frac12\\). Together:\\[=\\sin^{-1}x+2\\sqrt{1-x^2}+c\\]Check: \\(\\frac{d}{dx}2\\sqrt{1-x^2}=\\frac{-2x}{\\sqrt{1-x^2}}\\).",
     "Lecture: section example"
    ],
    [
     "State the Fundamental Theorem of Calculus (Part I), and explain the difference between a definite and an indefinite integral.",
     "Theorem: if f is continuous on \\([a,b]\\) and F is any antiderivative of f, then \\(\\int_a^bf(x)\\,dx=F(b)-F(a)\\). An indefinite integral has no limits and its result is a family of functions, for example \\(\\int x^2\\,dx=\\frac{x^3}{3}+c\\). A definite integral has limits and its result is one number, for example \\(\\int_1^2x^2\\,dx=\\frac83-\\frac13=\\frac73\\). The constant c is not needed in a definite integral, because it cancels in \\(F(b)-F(a)\\)."
    ],
    [
     "For \\(f(x)=x^2-2x\\) on \\([0,3]\\), find the signed area and the total area between the curve and the x-axis.",
     "\\(f(x)=x(x-2)\\) is negative on \\((0,2)\\) and positive on \\((2,3)\\). An antiderivative is \\(F(x)=\\frac{x^3}{3}-x^2\\), with \\(F(0)=0\\), \\(F(2)=-\\frac43\\), \\(F(3)=0\\).\\[\\int_0^2f\\,dx=-\\frac43,\\qquad\\int_2^3f\\,dx=\\frac43\\]So \\(A_2=\\frac43\\) below the axis and \\(A_1=\\frac43\\) above it. Signed area \\(=\\frac43-\\frac43=0\\). Total area \\(=\\frac43+\\frac43=\\frac83\\)."
    ],
    [
     "An object falls with \\(s''(t)=-32\\). Its velocity at \\(t=0\\) is \\(v_0\\) and its height at \\(t=0\\) is \\(s_0\\). Find \\(s(t)\\).",
     "Integrate twice; each integration gives one constant.\\[v(t)=\\int-32\\,dt=-32t+c_1\\]Since \\(v(0)=v_0\\), \\(c_1=v_0\\).\\[s(t)=\\int(-32t+v_0)\\,dt\\]\\[=-16t^2+v_0t+c_2\\]Since \\(s(0)=s_0\\), \\(c_2=s_0\\). So \\(s(t)=-16t^2+v_0t+s_0\\). Check: \\(s'=-32t+v_0\\) and \\(s''=-32\\)."
    ]
   ],
   "quiz": [
    {
     "q": "Find the indefinite integral of a function: \\(\\int(2x-6)^3\\,dx\\)",
     "o": [
      [
       "\\(\\frac{(2x-6)^4}{4}+c\\)",
       "Its derivative is \\(2(2x-6)^3\\), twice the integrand: the 2 of the inner function was not divided out."
      ],
      [
       "\\(\\frac{(2x-6)^4}{8}+c\\)",
       "Correct. Divide by the new power 4 and by the derivative of the inside, 2. Back: \\(\\frac{4(2x-6)^3\\cdot2}{8}=(2x-6)^3\\)."
      ],
      [
       "\\(6(2x-6)^2+c\\)",
       "This is the derivative of \\((2x-6)^3\\), not its integral: the power went down instead of up."
      ],
      [
       "\\(2x^4-216x+c\\)",
       "This comes from \\((2x-6)^3=8x^3-216\\), which is false: the two middle terms of the cube were lost."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "Find the indefinite integral of a function: \\(\\int((\\sqrt x-5)^2-x)^2\\,dx\\)",
     "o": [
      [
       "\\(625x+50x^2+c\\)",
       "The middle term \\(-500\\sqrt x\\) of \\((25-10\\sqrt x)^2\\) was forgotten when squaring."
      ],
      [
       "\\(25x-\\frac{20}{3}x^{3/2}+c\\)",
       "This is the integral of \\(25-10\\sqrt x\\) only: the outer square was not done."
      ],
      [
       "\\(625x-\\frac{1000}{3}x^{3/2}+50x^2+c\\)",
       "Correct. The integrand is \\((25-10\\sqrt x)^2=625-500x^{1/2}+100x\\), then term by term."
      ],
      [
       "\\(625x-750x^{3/2}+50x^2+c\\)",
       "Here \\(-500\\) was multiplied by \\(\\frac32\\) instead of divided by it; \\(500\\div\\frac32=\\frac{1000}{3}\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "Find the indefinite integral of a function: \\(\\int(x^{-5}+x^{-3}+x^{-1})\\,dx\\)",
     "o": [
      [
       "\\(-\\frac{1}{4x^4}-\\frac{1}{2x^2}+c\\)",
       "The last term was dropped. The power rule fails for \\(x^{-1}\\), but its integral is \\(\\ln|x|\\), not 0."
      ],
      [
       "\\(-\\frac{1}{6x^6}-\\frac{1}{4x^4}+\\ln|x|+c\\)",
       "The negative powers went the wrong way: \\(-5+1=-4\\) and \\(-3+1=-2\\), not \\(-6\\) and \\(-4\\)."
      ],
      [
       "\\(\\frac{1}{4x^4}+\\frac{1}{2x^2}+\\ln|x|+c\\)",
       "The minus signs were lost: dividing by the new powers \\(-4\\) and \\(-2\\) makes both terms negative."
      ],
      [
       "\\(-\\frac{1}{4x^4}-\\frac{1}{2x^2}+\\ln|x|+c\\)",
       "Correct. \\(\\frac{x^{-4}}{-4}+\\frac{x^{-2}}{-2}+\\ln|x|\\), and differentiating gives the three terms back."
      ]
     ],
     "a": 3,
     "src": "Sheet 2"
    },
    {
     "q": "Find the indefinite integral of a function: \\(\\int(\\sqrt[5]{x^7}-\\sqrt[4]{x^8}+\\sqrt[3]{x^9})\\,dx\\)",
     "o": [
      [
       "\\(\\frac{5}{12}x^{12/5}-\\frac{x^3}{3}+\\frac{x^4}{4}+c\\)",
       "Correct. The powers are \\(\\frac75\\), 2 and 3; add 1 to each and divide by the new power."
      ],
      [
       "\\(\\frac{12}{5}x^{12/5}-3x^3+4x^4+c\\)",
       "The powers are right but each term was multiplied by the new power instead of divided by it."
      ],
      [
       "\\(\\frac{7}{12}x^{12/7}-\\frac23x^{3/2}+\\frac34x^{4/3}+c\\)",
       "The roots were read upside down: \\(\\sqrt[5]{x^7}\\) is \\(x^{7/5}\\), not \\(x^{5/7}\\)."
      ],
      [
       "\\(\\frac57x^{7/5}-\\frac{x^2}{2}+\\frac{x^3}{3}+c\\)",
       "The terms were divided by the old powers and 1 was never added to the power."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "Find the indefinite integral of a function: \\(\\int\\sqrt{x\\sqrt{x^3\\sqrt{x^5\\sqrt{x^7}}}}\\,dx\\)",
     "o": [
      [
       "\\(\\frac{x^9}{9}+c\\)",
       "This treats it as one root of \\(x\\cdot x^3\\cdot x^5\\cdot x^7=x^{16}\\). But \\(x^3\\) is under two roots, \\(x^5\\) under three and \\(x^7\\) under four."
      ],
      [
       "\\(\\frac{37}{16}x^{21/16}+c\\)",
       "This is the derivative of \\(x^{37/16}\\): the power went down by 1 instead of up."
      ],
      [
       "\\(\\frac{16}{53}x^{53/16}+c\\)",
       "Correct. Adding what each letter keeps after its roots, the total power is \\(\\frac12+\\frac34+\\frac58+\\frac7{16}=\\frac{37}{16}\\), and \\(\\frac{37}{16}+1=\\frac{53}{16}\\)."
      ],
      [
       "\\(\\frac{16}{37}x^{37/16}+c\\)",
       "The power \\(\\frac{37}{16}\\) is right for the integrand, but 1 was not added before dividing."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "Find the indefinite integral of a function: \\(\\int(1-x^e+e^x-e^e)\\,dx\\)",
     "o": [
      [
       "\\(x-\\frac{x^{e+1}}{e+1}+e^x-\\frac{e^{e+1}}{e+1}+c\\)",
       "\\(e^e\\) is a plain number, so its integral is \\(e^ex\\). The power rule is only for a power of x."
      ],
      [
       "\\(x-\\frac{x^{e+1}}{e+1}+e^x-e^ex+c\\)",
       "Correct. \\(x^e\\) is a power, \\(e^x\\) is an exponential, and \\(e^e\\) is a constant; each has its own rule."
      ],
      [
       "\\(x-x^e+e^x-e^ex+c\\)",
       "\\(x^e\\) was treated like \\(e^x\\). It is a power of x, so its integral is \\(\\frac{x^{e+1}}{e+1}\\)."
      ],
      [
       "\\(-ex^{e-1}+e^x+c\\)",
       "This is the derivative of the integrand: the constants vanished and the power went down."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "Find the indefinite integral of a function: \\(\\int(4\\times8^x+4^x+6^x\\ln6)\\,dx\\)",
     "o": [
      [
       "\\(\\frac{4\\times8^x}{\\ln8}+\\frac{4^x}{\\ln4}+6^x\\ln6+c\\)",
       "The last term was not divided by \\(\\ln6\\). Its derivative would be \\(6^x(\\ln6)^2\\)."
      ],
      [
       "\\(4\\times8^x\\ln8+4^x\\ln4+6^x(\\ln6)^2+c\\)",
       "This multiplies by the ln of the base, which is the rule for the derivative, not for the integral."
      ],
      [
       "\\(\\frac{32^x}{\\ln32}+\\frac{4^x}{\\ln4}+6^x+c\\)",
       "\\(4\\times8^x\\) is not \\(32^x\\): only the 8 has the power x, the 4 is a constant multiplier."
      ],
      [
       "\\(\\frac{4\\times8^x}{\\ln8}+\\frac{4^x}{\\ln4}+6^x+c\\)",
       "Correct. Divide each exponential by the ln of its base; in the last term \\(\\ln6\\) cancels."
      ]
     ],
     "a": 3,
     "src": "Sheet 2"
    },
    {
     "q": "Find the indefinite integral of a function: \\(\\int\\left(\\frac{1}{\\cos^2x}-\\frac{1}{\\sin^2x}\\right)dx\\)",
     "o": [
      [
       "\\(\\tan x+\\cot x+c\\)",
       "Correct. Rewrite it with the reciprocals as \\(\\int(\\sec^2x-\\csc^2x)\\,dx\\), and \\(-\\int\\csc^2x\\,dx=+\\cot x\\)."
      ],
      [
       "\\(\\tan x-\\cot x+c\\)",
       "Its derivative is \\(\\sec^2x+\\csc^2x\\): the minus of \\(\\int\\csc^2x\\,dx=-\\cot x\\) was forgotten."
      ],
      [
       "\\(\\sec x-\\csc x+c\\)",
       "Its derivative is \\(\\sec x\\tan x+\\csc x\\cot x\\); you cannot just remove the squares."
      ],
      [
       "\\(\\ln(\\cos^2x)-\\ln(\\sin^2x)+c\\)",
       "\\(\\int\\frac1f\\,dx\\) is not \\(\\ln f\\) unless the top is \\(f'\\). Here the derivative is \\(-2\\tan x-2\\cot x\\)."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "Find the indefinite integral of a function: \\(\\int\\left(\\frac{2}{1+x^2}-\\frac{5}{\\sqrt{1-x^2}}\\right)dx\\)",
     "o": [
      [
       "\\(2\\ln(1+x^2)-5\\sin^{-1}x+c\\)",
       "The first term is wrong: the derivative of \\(2\\ln(1+x^2)\\) is \\(\\frac{4x}{1+x^2}\\), with an x on the top."
      ],
      [
       "\\(2\\tan^{-1}x-5\\sin^{-1}x+c\\)",
       "Correct. These are formulas 16 and 14 with \\(a=1\\), and the multipliers 2 and 5 stay."
      ],
      [
       "\\(2\\tan^{-1}x-5\\cos^{-1}x+c\\)",
       "\\(\\cos^{-1}x\\) has the derivative \\(\\frac{-1}{\\sqrt{1-x^2}}\\), so this gives \\(+\\frac{5}{\\sqrt{1-x^2}}\\), the wrong sign."
      ],
      [
       "\\(2\\tan^{-1}x-5\\sqrt{1-x^2}+c\\)",
       "The derivative of \\(-5\\sqrt{1-x^2}\\) is \\(\\frac{5x}{\\sqrt{1-x^2}}\\): it needs an x on the top, and here the top is only 5."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "Find the indefinite integral of a function: \\(\\int\\frac{1}{x\\ln x}\\,dx\\)",
     "o": [
      [
       "\\(\\ln|x\\ln x|+c\\)",
       "Its derivative is \\(\\frac{\\ln x+1}{x\\ln x}\\). The top is not the derivative of the whole bottom."
      ],
      [
       "\\(\\frac{(\\ln x)^2}{2}+c\\)",
       "This is the integral of \\(\\frac{\\ln x}{x}\\), where \\(\\ln x\\) is on the top; here it is in the bottom."
      ],
      [
       "\\(-\\frac{1}{\\ln x}+c\\)",
       "Its derivative is \\(\\frac{1}{x(\\ln x)^2}\\), so it answers the question with \\((\\ln x)^2\\) in the bottom."
      ],
      [
       "\\(\\ln|\\ln x|+c\\)",
       "Correct. Write it as \\(\\frac{1/x}{\\ln x}\\): the top is the derivative of \\(\\ln x\\), so it is \\(f'/f\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "Find the indefinite integral of a function: \\(\\int\\frac{x^2-2x}{x^3-3x^2+1}\\,dx\\)",
     "o": [
      [
       "\\(\\ln|x^3-3x^2+1|+c\\)",
       "Its derivative has \\(3x^2-6x\\) on the top, 3 times too big: the \\(\\frac13\\) is missing."
      ],
      [
       "\\(3\\ln|x^3-3x^2+1|+c\\)",
       "You must divide by the missing 3, not multiply by it; this derivative is 9 times too big."
      ],
      [
       "\\(\\frac13\\ln|x^3-3x^2+1|+c\\)",
       "Correct. The derivative of the bottom is \\(3(x^2-2x)\\), so put 3 inside and \\(\\frac13\\) outside."
      ],
      [
       "\\(\\frac{\\frac13x^3-x^2}{\\frac14x^4-x^3+x}+c\\)",
       "The top and the bottom were integrated separately. There is no quotient rule of this kind for integrals."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "Compute \\(\\int_0^2(x^2-2x)\\,dx\\).",
     "o": [
      [
       "\\(\\frac43\\)",
       "This is the size of the area, but the integral is signed and the curve is below the x-axis on \\([0,2]\\)."
      ],
      [
       "\\(-\\frac43\\)",
       "Correct. Upper limit minus lower limit: \\(\\left[\\frac{x^3}{3}-x^2\\right]_0^2=\\frac83-4=-\\frac43\\)."
      ],
      [
       "\\(\\frac83\\)",
       "This is only the first term, \\(\\frac{2^3}{3}\\); the part \\(-x^2\\), which gives \\(-4\\), was forgotten."
      ],
      [
       "0",
       "This is \\(f(2)-f(0)=0-0\\). The theorem uses the antiderivative F, not the function f itself."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Find the area under the curve \\(y=x^2+x\\) between \\(x=1\\) and \\(x=3\\).",
     "o": [
      [
       "\\(\\frac{38}{3}\\)",
       "Correct. Put 3 and then 1 in \\(\\frac{x^3}{3}+\\frac{x^2}{2}\\) and subtract: \\(\\left(9+\\frac92\\right)-\\left(\\frac13+\\frac12\\right)=\\frac{27}{2}-\\frac56=\\frac{38}{3}\\)."
      ],
      [
       "\\(\\frac{27}{2}\\)",
       "This is \\(F(3)=9+\\frac92\\) only; the lower limit \\(F(1)=\\frac56\\) was not subtracted."
      ],
      [
       "\\(\\frac{20}{3}\\)",
       "This comes from putting \\(\\frac{3^2}{3}\\) for \\(\\frac{x^3}{3}\\) at \\(x=3\\), the misprint on the slide; it must be \\(\\frac{3^3}{3}=9\\)."
      ],
      [
       "10",
       "This is \\(y(3)-y(1)=12-2\\), the change of the curve's height, not the area under it."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "If F and G are both antiderivatives of f on the same interval, then \\(F(x)=G(x)\\) for every x.",
     "o": [
      [
       "True",
       "Take \\(f(x)=2x\\): \\(x^2\\) and \\(x^2+1\\) are both antiderivatives, and they are never equal."
      ],
      [
       "False",
       "Correct. They can differ by a constant, \\(F(x)=G(x)+c\\), and that is why we write \\(+c\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "The value of \\(\\int\\frac{1}{x^2+25}\\,dx\\) is",
     "o": [
      [
       "\\(\\tan^{-1}\\frac x5+c\\)",
       "The factor \\(\\frac1a=\\frac15\\) is missing. Only the root forms, such as \\(\\sin^{-1}\\), have nothing in front."
      ],
      [
       "\\(\\frac{1}{25}\\tan^{-1}\\frac{x}{25}+c\\)",
       "a is the square root of 25, not 25 itself. This one is the integral of \\(\\frac{1}{x^2+625}\\)."
      ],
      [
       "\\(\\frac15\\tan^{-1}\\frac x5+c\\)",
       "Correct. This is formula 16 of the table with \\(a^2=25\\), so \\(a=5\\)."
      ],
      [
       "\\(\\ln(x^2+25)+c\\)",
       "Its derivative is \\(\\frac{2x}{x^2+25}\\). The logarithm needs the derivative \\(2x\\) on the top."
      ]
     ],
     "a": 2
    },
    {
     "q": "Between a and b a curve is above the x-axis with area 5, and between b and c it is below the axis with area 3. For \\(a\\le x\\le c\\), the signed area and the total area are",
     "o": [
      [
       "2 and 8",
       "Correct. The signed area subtracts, \\(A_1-A_2=5-3=2\\); the total area adds, \\(A_1+A_2=5+3=8\\)."
      ],
      [
       "8 and 2",
       "The two names are exchanged: the signed area subtracts the part below the axis, the total area adds it."
      ],
      [
       "5 and 3",
       "These are \\(A_1\\) and \\(A_2\\) themselves; nothing was combined for the whole interval from a to c."
      ],
      [
       "\\(-2\\) and 8",
       "The part above the axis counts as positive, so it is \\(5-3\\), not \\(3-5\\)."
      ]
     ],
     "a": 0
    },
    {
     "q": "The value of \\(\\int_0^{\\ln3}e^{2x}\\,dx\\) is",
     "o": [
      [
       "8",
       "This is \\(e^{2\\ln3}-e^0=9-1\\); the \\(\\frac12\\) from integrating \\(e^{2x}\\) is missing."
      ],
      [
       "\\(\\frac92\\)",
       "This is only \\(F(\\ln3)\\). The lower limit is not zero here: \\(F(0)=\\frac12e^0=\\frac12\\)."
      ],
      [
       "16",
       "This multiplies by 2 (the derivative rule) instead of dividing by 2: \\(2(9-1)=16\\)."
      ],
      [
       "4",
       "Correct. Integrate, then upper limit minus lower limit: \\(\\left[\\frac12e^{2x}\\right]_0^{\\ln3}=\\frac12(9-1)=4\\), since \\(e^{2\\ln3}=3^2=9\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "The value of \\(\\int\\frac{(x-4)^2}{x}\\,dx\\) is",
     "o": [
      [
       "\\(\\frac{x^2}{2}+16\\ln|x|+c\\)",
       "The middle term of the square, \\(-8x\\), was forgotten; after dividing by x it gives \\(-8\\)."
      ],
      [
       "\\(\\frac{x^2}{2}-8x+16\\ln|x|+c\\)",
       "Correct. Open the square and divide every term by x: \\(\\frac{x^2-8x+16}{x}=x-8+\\frac{16}{x}\\), then term by term."
      ],
      [
       "\\(\\frac{(x-4)^3}{3}\\ln|x|+c\\)",
       "The two factors were integrated separately and multiplied. There is no product rule of this kind for integrals."
      ],
      [
       "\\(\\frac{x^2}{2}-8x-\\frac{16}{x^2}+c\\)",
       "The last term was differentiated, not integrated: \\(\\int\\frac{16}{x}\\,dx=16\\ln|x|\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "The value of \\(\\int\\frac1x\\,dx\\) is",
     "o": [
      [
       "\\(2+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(2\\right)=0\\), which is not the integrand \\(\\frac1x\\)."
      ],
      [
       "\\(\\ln x+c\\)",
       "Correct. The derivative of \\(\\ln x\\) is \\(\\frac1x\\), so the integral is \\(\\ln|x|+c\\) (the paper writes it without the absolute value). (L7, integration formula 3)"
      ],
      [
       "\\(3x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(3x\\right)=3\\), which is not the integrand \\(\\frac1x\\)."
      ],
      [
       "\\(4x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(4x\\right)=4\\), which is not the integrand \\(\\frac1x\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2024/25, Exam 2023/24, Exam 2022/23"
    },
    {
     "q": "The value of \\(\\int e^{2x}\\,dx\\) is",
     "o": [
      [
       "\\(2x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(2x\\right)=2\\), which is not the integrand \\(e^{2x}\\)."
      ],
      [
       "\\(\\frac12e^{2x}+c\\)",
       "Correct. \\(\\int e^{kx}\\,dx=\\frac1k e^{kx}+c\\) with \\(k=2\\). (L7, integration formula 12)"
      ],
      [
       "\\(e^{2x}+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(e^{2x}\\right)=2e^{2x}\\), which is not the integrand \\(e^{2x}\\)."
      ],
      [
       "\\(5x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(5x\\right)=5\\), which is not the integrand \\(e^{2x}\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The value of \\(\\int dx\\) is",
     "o": [
      [
       "\\(5x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(5x\\right)=5\\), which is not the integrand \\(1\\)."
      ],
      [
       "\\(x+c\\)",
       "Correct. \\(\\int dx=\\int 1\\,dx=x+c\\). (L7, integration formula 1 and Example 1.1 d)"
      ],
      [
       "\\(2x+1+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(2x+1\\right)=2\\), which is not the integrand \\(1\\)."
      ],
      [
       "\\(7x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(7x\\right)=7\\), which is not the integrand \\(1\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The value of \\(\\int\\frac{1}{x+1}\\,dx\\) is",
     "o": [
      [
       "\\(\\ln(x+1)+c\\)",
       "Correct. The top is the derivative of the bottom, so \\(\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+c\\). (L7, section rule for \\(f'/f\\); L9, substitution \\(u=x+1\\))"
      ],
      [
       "\\(2x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(2x\\right)=2\\), which is not the integrand \\(\\frac{1}{x+1}\\)."
      ],
      [
       "\\(3x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(3x\\right)=3\\), which is not the integrand \\(\\frac{1}{x+1}\\)."
      ],
      [
       "\\(4x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(4x\\right)=4\\), which is not the integrand \\(\\frac{1}{x+1}\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The value of \\(\\int\\frac{1}{1+x^2}\\,dx\\) is",
     "o": [
      [
       "\\(\\ln(x^2+1)\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\ln(x^2+1)\\right)=\\frac{2x}{x^2+1}\\), which is not the integrand \\(\\frac{1}{1+x^2}\\)."
      ],
      [
       "\\(\\tan^{-1}x+c\\)",
       "Correct. The derivative of \\(\\tan^{-1}x\\) is \\(\\frac{1}{1+x^2}\\). (L7, integration formula 16 with \\(a=1\\))"
      ],
      [
       "\\(\\cos^{-1}x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos^{-1}x\\right)=\\frac{-1}{\\sqrt{1-x^2}}\\), which is not the integrand \\(\\frac{1}{1+x^2}\\)."
      ],
      [
       "\\(\\sec^{-1}x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sec^{-1}x\\right)=\\frac{1}{|x|\\sqrt{x^2-1}}\\), which is not the integrand \\(\\frac{1}{1+x^2}\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The value of \\(\\int e^x\\,dx\\) is",
     "o": [
      [
       "\\(e^x+c\\)",
       "Correct. \\(e^x\\) is its own derivative, so it is also its own antiderivative. (L7, integration formula 12 with \\(k=1\\))"
      ],
      [
       "\\(\\frac{x^2}{2}+e^{2x}\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\frac{x^2}{2}+e^{2x}\\right)=x+2e^{2x}\\), which is not the integrand \\(e^x\\)."
      ],
      [
       "\\(4x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(4x\\right)=4\\), which is not the integrand \\(e^x\\)."
      ],
      [
       "\\(2x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(2x\\right)=2\\), which is not the integrand \\(e^x\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "The value of \\(\\int\\frac{1}{\\sqrt{1-x^2}}\\,dx\\) is",
     "o": [
      [
       "\\(\\sin x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sin x\\right)=\\cos x\\), which is not the integrand \\(\\frac{1}{\\sqrt{1-x^2}}\\)."
      ],
      [
       "\\(\\sin^{-1}x+c\\)",
       "Correct. The derivative of \\(\\sin^{-1}x\\) is \\(\\frac{1}{\\sqrt{1-x^2}}\\). (L7, integration formula 14 with \\(a=1\\))"
      ],
      [
       "\\(\\csc x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\csc x\\right)=-\\csc x\\cot x\\), which is not the integrand \\(\\frac{1}{\\sqrt{1-x^2}}\\)."
      ],
      [
       "\\(\\cos x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\frac{1}{\\sqrt{1-x^2}}\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The value of \\(\\int\\sec^2x\\,dx\\) is",
     "o": [
      [
       "\\(\\sin x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sin x\\right)=\\cos x\\), which is not the integrand \\(\\sec^2x\\)."
      ],
      [
       "\\(\\cos x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\sec^2x\\)."
      ],
      [
       "\\(\\tan x+c\\)",
       "Correct. The derivative of \\(\\tan x\\) is \\(\\sec^2x\\). (L7, integration formula 6)"
      ],
      [
       "\\(\\cot x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cot x\\right)=-\\csc^2x\\), which is not the integrand \\(\\sec^2x\\)."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25, Exam 2023/24"
    },
    {
     "q": "The value of \\(\\int\\frac{1}{1+x^2}\\,dx\\) is \\(\\cos^{-1}x+c\\).",
     "o": [
      [
       "True",
       "The derivative of \\(\\cos^{-1}x\\) is \\(\\frac{-1}{\\sqrt{1-x^2}}\\), which is a different function with a root."
      ],
      [
       "False",
       "Correct. False. It is \\(\\tan^{-1}x+c\\). (L7, integration formula 16)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The value of \\(\\int\\frac{1}{x^2+1}\\,dx\\) is",
     "o": [
      [
       "\\(\\sin x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sin x\\right)=\\cos x\\), which is not the integrand \\(\\frac{1}{x^2+1}\\)."
      ],
      [
       "\\(\\cos^{-1}x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos^{-1}x\\right)=\\frac{-1}{\\sqrt{1-x^2}}\\), which is not the integrand \\(\\frac{1}{x^2+1}\\)."
      ],
      [
       "\\(\\tan^{-1}x\\)",
       "Correct. It is \\(\\tan^{-1}x+c\\) (the paper leaves out the constant in every choice; write it in your answer). (L7, integration formula 16)"
      ],
      [
       "\\(\\cos x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\frac{1}{x^2+1}\\)."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "The value of \\(\\int\\frac{1}{x^4}\\,dx\\) is",
     "o": [
      [
       "\\(\\frac{x^{-3}}{-3}+c\\)",
       "Correct. Write \\(\\frac{1}{x^4}=x^{-4}\\), add 1 to the power: \\(-4+1=-3\\), and divide by −3. (L7, formula 2; the same example is solved in the book, page 134)"
      ],
      [
       "\\(\\frac{x^{-4}}{-4}+c\\)",
       "The power was not increased: \\(-4+1=-3\\). Its derivative is \\(x^{-5}\\), not \\(x^{-4}\\)."
      ],
      [
       "\\(2x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(2x\\right)=2\\), which is not the integrand \\(\\frac{1}{x^4}\\)."
      ],
      [
       "\\(4x+1+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(4x+1\\right)=4\\), which is not the integrand \\(\\frac{1}{x^4}\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The value of \\(\\int_1^4\\left(\\sqrt x-\\frac{1}{x^2}\\right)dx\\) is",
     "o": [
      [
       "\\(\\frac{47}{12}\\)",
       "Correct. \\(\\left[\\frac23x^{3/2}+x^{-1}\\right]_1^4=\\left(\\frac{16}{3}+\\frac14\\right)-\\left(\\frac23+1\\right)=\\frac{47}{12}\\). (L7, Example 2.2, the same integral)"
      ],
      [
       "\\(\\frac37\\)",
       "Too small: \\(\\int_1^4\\sqrt x\\,dx=\\frac{14}{3}\\approx 4.67\\) and \\(\\int_1^4\\frac{1}{x^2}dx=0.75\\), so the result is about 3.92."
      ],
      [
       "\\(\\frac49\\)",
       "Too small: the function is above 1 for most of the interval of length 3, so the integral is near 3.92."
      ],
      [
       "1",
       "Too small: from \\(x=2\\) to \\(x=4\\) the function is always above 1, so this part alone gives more than 2. The real value is \\(\\frac{47}{12}\\approx 3.92\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The \\(\\int\\frac{1}{\\sqrt{a^2-x^2}}\\,dx\\)",
     "o": [
      [
       "\\(\\sin^{-1}\\frac xa+c\\)",
       "Correct. This is formula 14 of the table. (L7, integration formula 14)"
      ],
      [
       "\\(\\csc x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\csc x\\right)=-\\csc x\\cot x\\), which is not the integrand \\(\\frac{1}{\\sqrt{a^2-x^2}}\\)."
      ],
      [
       "\\(\\sec^{-1}x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sec^{-1}x\\right)=\\frac{1}{|x|\\sqrt{x^2-1}}\\), which is not the integrand \\(\\frac{1}{\\sqrt{a^2-x^2}}\\)."
      ],
      [
       "\\(\\cot^{-1}x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cot^{-1}x\\right)=\\frac{-1}{1+x^2}\\), which is not the integrand \\(\\frac{1}{\\sqrt{a^2-x^2}}\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The integration of function \\(f(x)=\\frac{1}{(1+x^2)}\\) is",
     "o": [
      [
       "\\(\\tan x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\tan x\\right)=\\sec^2x\\), which is not the integrand \\(\\frac{1}{1+x^2}\\)."
      ],
      [
       "\\(\\sin x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sin x\\right)=\\cos x\\), which is not the integrand \\(\\frac{1}{1+x^2}\\)."
      ],
      [
       "\\(\\tan^{-1}x\\)",
       "Correct. It is \\(\\tan^{-1}x+c\\) (the paper leaves out the constant). (L7, integration formula 16)"
      ],
      [
       "\\(\\cos x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\frac{1}{1+x^2}\\)."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "The value of \\(\\int(2x+4)\\,dx\\) is",
     "o": [
      [
       "\\(4x+3\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(4x+3\\right)=4\\), which is not the integrand \\(2x+4\\)."
      ],
      [
       "\\(3x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(3x\\right)=3\\), which is not the integrand \\(2x+4\\)."
      ],
      [
       "\\((x^2+4x+c)\\)",
       "Correct. \\(2\\cdot\\frac{x^2}{2}+4x+c=x^2+4x+c\\). (L7, integration formulas 1 and 2)"
      ],
      [
       "0",
       "The derivative of 0 is 0, not \\(2x+4\\); an indefinite integral of a non-zero function is never 0."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    },
    {
     "q": "The integration of function \\(f(x)=\\int(3x^2-6x+2\\cos x)\\,dx\\) is",
     "o": [
      [
       "\\(x^3-3x^2+2\\sin x+c\\)",
       "Correct. Term by term: \\(3x^2\\to x^3\\), \\(-6x\\to -3x^2\\), \\(2\\cos x\\to 2\\sin x\\). (L7, integration formulas 2 and 5)"
      ],
      [
       "\\(2x+7\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(2x+7\\right)=2\\), which is not the integrand \\(3x^2-6x+2\\cos x\\)."
      ],
      [
       "\\(x^3+3x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(x^3+3x\\right)=3x^2+3\\), which is not the integrand \\(3x^2-6x+2\\cos x\\)."
      ],
      [
       "\\(2x^2+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(2x^2\\right)=4x\\), which is not the integrand \\(3x^2-6x+2\\cos x\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "The integration of function \\(f(x)=\\int(1+x)(1+2x)\\,dx\\) is",
     "o": [
      [
       "\\(2x+4\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(2x+4\\right)=2\\), which is not the integrand \\((1+x)(1+2x)\\)."
      ],
      [
       "\\(\\frac{2x^3}{3}+\\frac{3x^2}{2}+x+c\\)",
       "Correct. Open the brackets first: \\(1+3x+2x^2\\), then integrate each term. (L7, power rule for integrals)"
      ],
      [
       "\\(x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(x\\right)=1\\), which is not the integrand \\((1+x)(1+2x)\\)."
      ],
      [
       "\\(3x+3\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(3x+3\\right)=3\\), which is not the integrand \\((1+x)(1+2x)\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "The value of integration \\(\\int e^{5x}\\,dx\\) is",
     "o": [
      [
       "\\(\\frac{e^{5x}}{5}+c\\)",
       "Correct. \\(\\int e^{kx}\\,dx=\\frac1ke^{kx}+c\\) with \\(k=5\\). (L7, integration formula 12)"
      ],
      [
       "\\(5x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(5x\\right)=5\\), which is not the integrand \\(e^{5x}\\)."
      ],
      [
       "\\(2x+1\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(2x+1\\right)=2\\), which is not the integrand \\(e^{5x}\\)."
      ],
      [
       "\\(\\ln 2x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\ln 2x\\right)=\\frac1x\\), which is not the integrand \\(e^{5x}\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "The value of \\(\\int\\cos 2x\\,dx\\) is",
     "o": [
      [
       "\\(\\frac12\\sin 2x+c\\)",
       "Correct. The derivative of \\(\\sin 2x\\) is \\(2\\cos 2x\\), so we divide by 2. (L7, trigonometric integrals of the section)"
      ],
      [
       "\\(\\cos x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\cos 2x\\)."
      ],
      [
       "0",
       "The derivative of 0 is 0, not \\(\\cos 2x\\), so 0 cannot be an antiderivative."
      ],
      [
       "\\(3x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(3x\\right)=3\\), which is not the integrand \\(\\cos 2x\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "The value of \\(\\int_0^1x^3-3x^2+1\\,dx\\) is",
     "o": [
      [
       "\\(3x+3\\)",
       "A definite integral is a number; an answer that still contains x is impossible here."
      ],
      [
       "\\(\\frac14\\)",
       "Correct. \\(\\left[\\frac{x^4}{4}-x^3+x\\right]_0^1=\\frac14-1+1=\\frac14\\). (L7, Fundamental Theorem of Calculus)"
      ],
      [
       "\\(\\frac23\\)",
       "Put the limits again: \\(\\frac14-1+1=\\frac14=0.25\\), which is not \\(0.667\\)."
      ],
      [
       "0",
       "The three parts are \\(\\frac14\\), −1 and 1; the last two cancel but \\(\\frac14\\) remains."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "The value of \\(\\int(x+1)\\,dx\\) is",
     "o": [
      [
       "\\(2x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(2x\\right)=2\\), which is not the integrand \\(x+1\\)."
      ],
      [
       "\\(\\frac{x^2}{2}+x+c\\)",
       "Correct. \\(x\\to\\frac{x^2}{2}\\) and \\(1\\to x\\), plus the constant. (L7, integration formulas 1 and 2)"
      ],
      [
       "\\(4x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(4x\\right)=4\\), which is not the integrand \\(x+1\\)."
      ],
      [
       "\\(3x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(3x\\right)=3\\), which is not the integrand \\(x+1\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "The value of \\(\\int(2x+4)\\,dx\\) is",
     "o": [
      [
       "\\((x^2+4x)+c\\)",
       "Correct. \\(2x\\to x^2\\) and \\(4\\to 4x\\), plus the constant. (L7, integration formulas 1 and 2)"
      ],
      [
       "\\(4x+3\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(4x+3\\right)=4\\), which is not the integrand \\(2x+4\\)."
      ],
      [
       "\\(2x+4\\)",
       "This is the function itself, not its integral; its derivative is 2."
      ],
      [
       "\\(6x\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(6x\\right)=6\\), which is not the integrand \\(2x+4\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The value of integration \\(\\int_0^1\\frac{1}{\\sqrt{1-x^2}}\\,dx\\) is \\(\\pi\\)",
     "o": [
      [
       "True",
       "\\(\\pi\\) is the integral from −1 to 1; from 0 to 1 we get only half of it, \\(\\frac{\\pi}{2}\\)."
      ],
      [
       "False",
       "Correct. False. The antiderivative is the inverse sine: \\(\\left[\\sin^{-1}x\\right]_0^1=\\frac{\\pi}{2}-0=\\frac{\\pi}{2}\\). (L7, integration formula 14)"
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "The value of \\(\\int\\frac{1}{1+x}\\,dx\\) is \\(\\ln(1+x)+c\\)",
     "o": [
      [
       "True",
       "Correct. True. The top is the derivative of the bottom, so the integral is \\(\\ln|1+x|+c\\). (L7, section rule for \\(f'/f\\))"
      ],
      [
       "False",
       "Differentiate \\(\\ln(1+x)\\): it gives \\(\\frac{1}{1+x}\\), exactly the integrand (for \\(x\\gt -1\\))."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 8,
   "title": "Applications of Integration: Area, Volume, Arc Length and Motion",
   "notes": [
    {
     "h": "The one idea, the four steps, and the graphs you must be able to sketch",
     "pts": [
      "<b>The one idea of the lecture.</b> Cut the thing into thin slices, write the size of one slice, then add all the slices with an integral. The slice is a thin rectangle for an area, a thin disk or washer or shell for a volume, and a tiny piece of the curve for a length.",
      "<b>The four steps for every question.</b> (1) <b>Sketch</b> the curves, even roughly. (2) <b>Limits</b>: from the question, or put the two equations equal. (3) <b>Integrand</b>: the size of one slice. (4) <b>Integral</b>: integrate, put the upper limit, subtract the lower limit.",
      "<b>The table</b> says which integral belongs to which question. Read the question, find its row, then follow that row's section.",
      "<b>Special graphs from the section (11 of them).</b> (1) \\(y=x\\), a line going up. (2) \\(y=-x\\), a line going down. (3) \\(y=x^2\\), a cup that opens up. (4) \\(y=-x^2\\), the cup upside down. (5) \\(y=x^2+a\\), the cup shifted <b>up</b> by a. (6) \\(y=x^2-a\\), shifted <b>down</b> by a.",
      "(7) \\(y=x^3\\), rises from the bottom left to the top right through 0. (8) \\(y=-x^3\\), falls from the top left. (9) \\(y=\\sqrt x\\), the upper half of a parabola lying on its side. (10) \\(y=-\\sqrt x\\), the lower half. (11) \\(y^2=x\\), so \\(y=\\pm\\sqrt x\\): both halves together, and it is <b>not a function</b>.",
      "<b>No time to sketch?</b> Find the meeting points, choose one test number between them, and put it in both functions. The bigger value is the upper curve on that whole piece."
     ],
     "table": [
      [
       "The question says",
       "One slice",
       "Integral"
      ],
      [
       "Area, curves are \\(y=\\dots\\)",
       "vertical strip",
       "\\(\\int_a^b(\\text{upper}-\\text{lower})\\,dx\\)"
      ],
      [
       "Area, curves are \\(x=\\dots\\)",
       "horizontal strip",
       "\\(\\int_c^d(\\text{right}-\\text{left})\\,dy\\)"
      ],
      [
       "Volume, region touches the axis",
       "disk",
       "\\(\\pi\\int r^2\\)"
      ],
      [
       "Volume, with a hole",
       "washer (ring)",
       "\\(\\pi\\int(R^2-r^2)\\)"
      ],
      [
       "Volume, strip parallel to the axis",
       "shell",
       "\\(2\\pi\\int(\\text{radius})(\\text{height})\\)"
      ],
      [
       "Length of a curve or cable",
       "piece of the curve",
       "\\(\\int_a^b\\sqrt{1+(f')^2}\\,dx\\)"
      ],
      [
       "Distance travelled",
       "velocity times time",
       "\\(\\int|v|\\,dt\\)"
      ]
     ],
     "fig": [
      "ca-gallery"
     ],
     "figAt": {
      "ca-gallery": 4
     },
     "figH": {
      "ca-gallery": "The 11 graphs: tap one"
     }
    },
    {
     "h": "Area under a curve, and area with a part below the x-axis (Example 2.9)",
     "pts": [
      "<b>Curve above the axis.</b> The area between \\(y=f(x)\\ge0\\) and the x-axis from a to b is \\(\\int_a^bf(x)\\,dx\\). The book reads it as an area between two curves: the second curve is \\(y=0\\). Lecture 7 solved Examples 2.5 and 2.7 this way (answers \\(\\frac{38}3\\) and \\(\\frac{124}3\\)).",
      "<b>Curve below the axis.</b> There \\(y=0\\) is the upper curve, so the area is \\(\\int_a^b(0-f(x))\\,dx\\). The plain integral comes out negative, and an area is never negative.",
      "<b>The method.</b> (1) Solve \\(f(x)=0\\). (2) Keep only the roots <b>inside</b> the interval, and cut there. (3) Test the sign of f in each part. (4) Add the parts, each one as a positive number.",
      "<b>Example 2.9.</b> Find the area of the region between \\(y=x^2-3x\\) and the x-axis from \\(x=0\\) to \\(x=4\\).<br><b>Sketch:</b> a cup that crosses the axis where \\(x(x-3)=0\\), at 0 and 3. It is below the axis from 0 to 3 and above it from 3 to 4, so we need two integrals.",
      "<b>From 0 to 3</b>, \\(y=0\\) is on top:\\[A_1=\\int_0^3(-x^2+3x)\\,dx\\]\\[=\\left[-\\frac{x^3}3+\\frac{3x^2}2\\right]_0^3=-9+\\frac{27}2=4.5\\]",
      "<b>From 3 to 4</b>, the curve is on top; then add:\\[A_2=\\int_3^4(x^2-3x)\\,dx=\\left[\\frac{x^3}3-\\frac{3x^2}2\\right]_3^4\\]\\[=\\left(\\frac{64}3-24\\right)-\\left(9-\\frac{27}2\\right)\\]\\[=\\frac{11}6\\approx1.833\\]\\[A=4.5+1.833=6.333=\\frac{19}3\\]",
      "<b>The trap.</b> One integral from 0 to 4 gives \\(\\int_0^4(x^2-3x)\\,dx=-\\frac83\\). That is the signed area (part above minus part below), not the area. This exact example came in Final 2023/2024."
     ],
     "fig": [
      "ca-below"
     ],
     "figAt": {
      "ca-below": 6
     },
     "figH": {
      "ca-below": "One integral or two? Move the end point"
     }
    },
    {
     "h": "Area between two curves with respect to x: upper minus lower",
     "pts": [
      "<b>The first case (curves given as y).</b> For \\(a\\le x\\le b\\):\\[A=\\int_a^b(\\text{upper}-\\text{lower})\\,dx\\]",
      "<b>Why it works.</b> Cut the region into thin vertical rectangles. One has height \\(f(x_i)-g(x_i)\\) and width \\(\\Delta x\\), so the area is about \\(\\sum(f(x_i)-g(x_i))\\Delta x\\). In the limit the sum becomes the integral. It works also below the x-axis, because upper minus lower is always positive.",
      "<b>The method.</b> (1) Put \\(f(x)=g(x)\\) and solve: these are the limits when the question gives none (\"area enclosed by\" means the region closed by the two curves). (2) Test one number between them to see who is on top. (3) Write upper minus lower <b>in brackets</b> and simplify. (4) Integrate.",
      "<b>Example 2.8.</b> R is enclosed by \\(f(x)=x^2+5x-7\\) and \\(g(x)=-x^2+5x+1\\). At \\(x=0\\): \\(f=-7\\), \\(g=1\\), so g is on top.\\[x^2+5x-7=-x^2+5x+1\\]\\[2x^2=8,\\quad x=\\pm2\\]\\[A=\\int_{-2}^{2}(8-2x^2)\\,dx\\]\\[=\\left[8x-\\frac23x^3\\right]_{-2}^{2}\\]\\[=\\left(16-\\frac{16}3\\right)-\\left(-16+\\frac{16}3\\right)=\\frac{64}3\\]",
      "<b>Revision 2, Example 1.</b> The region enclosed by \\(y=x^2\\) and \\(y=\\sqrt x\\). They meet at \\(x=0\\) and \\(x=1\\), and \\(\\sqrt x\\) is on top (at \\(x=\\frac14\\): \\(\\frac12\\) against \\(\\frac1{16}\\)).\\[A=\\int_0^1(\\sqrt x-x^2)\\,dx\\]\\[=\\left[\\frac23x^{3/2}-\\frac13x^3\\right]_0^1=\\frac23-\\frac13=\\frac13\\]",
      "<b>Revision 2, Example 3.</b> The region bounded by \\(y=2x^2+10\\) and \\(y=4x+16\\). They meet at \\((-1,12)\\) and \\((3,28)\\), and the line is on top.\\[2x^2-4x-6=2(x+1)(x-3)=0\\]\\[A=\\int_{-1}^{3}(-2x^2+4x+6)\\,dx\\]\\[=\\left[-\\frac23x^3+2x^2+6x\\right]_{-1}^{3}\\]\\[=18-\\left(-\\frac{10}3\\right)=\\frac{64}3\\]",
      "<b>Section example a.</b> Area between \\(y=x\\) and \\(y=\\sqrt x\\). The root is on top between 0 and 1.\\[x=\\sqrt x\\Rightarrow x^2-x=0\\Rightarrow x=0,1\\]\\[A=\\int_0^1(\\sqrt x-x)\\,dx\\]\\[=\\left[\\frac{2x^{3/2}}3-\\frac{x^2}2\\right]_0^1=\\frac23-\\frac12=\\frac16\\]",
      "<b>Section example b.</b> Area between \\(y=2-x^2\\) and \\(y=-x\\). They meet at \\(x=-1\\) and \\(x=2\\); at \\(x=0\\) the parabola (2) is above the line (0).\\[x^2-x-2=(x+1)(x-2)=0\\]\\[A=\\int_{-1}^{2}\\big(2-x^2-(-x)\\big)dx\\]\\[=\\left[2x-\\frac{x^3}3+\\frac{x^2}2\\right]_{-1}^{2}\\]\\[=\\frac{10}3-\\left(-\\frac76\\right)=\\frac92\\]"
     ],
     "fig": [
      "ca-strips"
     ],
     "figAt": {
      "ca-strips": 1
     },
     "figH": {
      "ca-strips": "Thin strips become the exact area"
     }
    },
    {
     "h": "Curves that cross inside the interval: split the area",
     "pts": [
      "<b>The rule.</b> If the two curves cross <b>inside</b> the given interval, the upper curve changes. Cut at the crossing point, take upper minus lower on each piece, and add.",
      "<b>Example 2.10.</b> The area bounded by \\(y=x^2\\) and \\(y=2-x^2\\) for \\(0\\le x\\le2\\). The figure shows \\(2-x^2\\) on top until \\(x=1\\), then \\(x^2\\) on top. (The other root \\(x=-1\\) is outside the interval.)\\[x^2=2-x^2\\Rightarrow x^2=1\\Rightarrow x=1\\]\\[A=\\int_0^1(2-2x^2)\\,dx\\]\\[\\quad+\\int_1^2(2x^2-2)\\,dx\\]\\[=\\left[2x-\\frac{2x^3}3\\right]_0^1+\\left[\\frac{2x^3}3-2x\\right]_1^2\\]\\[=\\frac43+\\left(\\frac43+\\frac43\\right)=4\\]",
      "<b>Book Example 1 (no crossing inside).</b> The area below \\(f=-x^2+4x+3\\) and above \\(g=-x^3+7x^2-10x+5\\) for \\(1\\le x\\le2\\). The question says who is on top, so one integral is enough. (The book prints \\(\\frac{10}4\\) in the working; it must be \\(\\frac{16}4\\). Its answer is right. ‡)\\[A=\\int_1^2(x^3-8x^2+14x-2)\\,dx\\]\\[=\\left[\\frac{x^4}4-\\frac{8x^3}3+7x^2-2x\\right]_1^2\\]\\[=\\frac{20}3-\\frac{31}{12}=\\frac{49}{12}\\]",
      "<b>Book Example 2 (crossing inside).</b> The area between \\(f=-x^2+4x\\) and \\(g=x^2-6x+5\\) for \\(0\\le x\\le1\\). First the crossing point:\\[2x^2-10x+5=0\\]\\[x=\\frac{10\\pm\\sqrt{100-40}}4=\\frac{5\\pm\\sqrt{15}}2\\]\\[a=\\frac{5-\\sqrt{15}}2\\approx0.564\\]The other root, about 4.44, is outside.",
      "At \\(x=0\\), \\(g=5\\) is above \\(f=0\\). At \\(x=1\\), \\(f=3\\) is above \\(g=0\\). So g is on top until a, then f:\\[A=\\int_0^a(2x^2-10x+5)\\,dx\\]\\[\\quad+\\int_a^1(-2x^2+10x-5)\\,dx\\]\\[=-\\frac{52}3+5\\sqrt{15}\\approx2.03\\]",
      "<b>Book Example 3.</b> The same two curves with <b>no interval given</b>: take the region between the two meeting points \\(a=\\frac{5-\\sqrt{15}}2\\) and \\(b=\\frac{5+\\sqrt{15}}2\\), where f is on top.\\[A=\\int_a^b(-2x^2+10x-5)\\,dx\\]\\[=\\left[-\\frac{2x^3}3+5x^2-5x\\right]_a^b\\]\\[=5\\sqrt{15}\\approx19.36\\]"
     ]
    },
    {
     "h": "Area with respect to y: right minus left",
     "pts": [
      "<b>The second case (curves given as x).</b> For \\(c\\le y\\le d\\):\\[A=\\int_c^d(\\text{right}-\\text{left})\\,dy\\]The section writes it \\(\\int_a^b(F(y)-g(y))\\,dy\\) between the lines \\(y=a\\) and \\(y=b\\). (The lecture prints \"In the first case\" again and the limits a and b; Revision 2 has it right: the second case, c to d. ‡)",
      "<b>When to use it.</b> When the equations are \\(x=\\dots\\), or when vertical strips would need two integrals but horizontal strips need one. <b>Method:</b> (1) write each curve as x in terms of y; (2) limits are values of <b>y</b>; (3) right minus left; (4) integrate with dy.",
      "<b>Lecture exercise.</b> The area bounded by \\(x=8+2y-y^2\\), the <b>y-axis</b> and the lines \\(y=-1\\), \\(y=3\\). Standard form: \\((y-1)^2=-(x-9)\\), a parabola that opens to the left with vertex \\((9,1)\\). (The lecture prints \"x-axis\" and marks the vertex \\((9,2)\\); its own figure and answer need the y-axis and \\((9,1)\\). ‡)",
      "The right curve is the parabola and the left one is \\(x=0\\):\\[A=\\int_{-1}^{3}(8+2y-y^2)\\,dy\\]\\[=\\left[8y+y^2-\\frac{y^3}3\\right]_{-1}^{3}\\]\\[=24-\\left(-\\frac{20}3\\right)=\\frac{92}3\\]",
      "<b>Section example c.</b> The area bounded by \\(y=x^2\\), \\(y=2-x\\) and the x-axis. The curves meet at \\((1,1)\\); \\(x=-2\\) is refused because it is not on this region. Turn them round: \\(x=\\sqrt y\\) (left) and \\(x=2-y\\) (right), with y from 0 to 1.\\[x^2+x-2=(x-1)(x+2)=0\\]\\[A=\\int_0^1(2-y-\\sqrt y)\\,dy\\]\\[=\\left[2y-\\frac{y^2}2-\\frac{y^{3/2}}{3/2}\\right]_0^1\\]\\[=2-\\frac12-\\frac23=\\frac56\\]",
      "<b>Check with vertical strips.</b> The top changes at \\(x=1\\), so two integrals are needed: \\(\\int_0^1x^2\\,dx+\\int_1^2(2-x)\\,dx=\\frac13+\\frac12=\\frac56\\). Same answer, more work.",
      "<b>Quick model (the type of Final 2017/2018).</b> For \\(x=y^2\\) and \\(x=2-y^2\\): they meet at \\(y=\\pm1\\), the right one is \\(2-y^2\\) (at \\(y=0\\): 2 against 0), so \\(A=\\int_{-1}^1(2-2y^2)\\,dy=\\frac83\\)."
     ],
     "fig": [
      "ca-dxdy"
     ],
     "figAt": {
      "ca-dxdy": 5
     },
     "figH": {
      "ca-dxdy": "Vertical or horizontal strips?"
     }
    },
    {
     "h": "Distance, velocity and acceleration",
     "pts": [
      "<b>The principle.</b> If F is an antiderivative of f, then \\(\\int_a^bf(u)\\,du=F(b)-F(a)\\). Let the upper limit be a variable x and the lower one a fixed start \\(x_0\\), and it becomes \\(F(x)=F(x_0)+\\int_{x_0}^xf(u)\\,du\\): new value = starting value + the integral of the rate. (The book prints \\(f(b)-f(a)\\); it must be capital F. ‡)",
      "<b>Position s, velocity v, acceleration a.</b> s is an antiderivative of v, and v is an antiderivative of a. Differentiate to go down (s, v, a), integrate to go back up:\\[v(t)=v(t_0)+\\int_{t_0}^{t}a(u)\\,du\\]\\[s(t)=s(t_0)+\\int_{t_0}^{t}v(u)\\,du\\]",
      "<b>The method.</b> (1) Integrate a to get v and add c. (2) Find c from the starting velocity; \"from rest\" means \\(v(0)=0\\). (3) Integrate v to get s, and find the second constant from the starting position. (4) Put the time in. At the <b>highest point</b> \\(v=0\\).",
      "<b>Book Example 1: a constant force F.</b> Newton's law \\(F=ma\\) gives \\(a=\\frac Fm\\), a constant. With \\(v_0=v(t_0)\\) and \\(s_0=s(t_0)\\):\\[v(t)=v_0+\\int_{t_0}^{t}\\frac Fm\\,du=v_0+\\frac Fm(t-t_0)\\]\\[s(t)=s_0+\\int_{t_0}^{t}\\Big(v_0+\\frac Fm(u-t_0)\\Big)du\\]\\[=s_0+v_0(t-t_0)+\\frac{F}{2m}(t-t_0)^2\\]",
      "<b>Falling body.</b> When \\(\\frac Fm=-g\\) (gravity, no air resistance): \\(s=s_0+v_0(t-t_0)-\\frac g2(t-t_0)^2\\), and in the common case \\(t_0=0\\) it is \\(s=s_0+v_0t-\\frac g2t^2\\). (One line in the book prints \\(\\frac92\\) where \\(\\frac g2\\) is meant. ‡)",
      "<b>Two short models of exam questions.</b> From rest with \\(a=6t-2\\): \\(v=3t^2-2t\\), so \\(v(3)=27-6=21\\). Thrown up at 96 ft/sec with \\(a=-32\\): \\(v=96-32t=0\\) at \\(t=3\\) sec, the time of maximum height."
     ]
    },
    {
     "h": "Net distance and total distance travelled",
     "pts": [
      "<b>Net distance (displacement)</b> is the integral of the velocity: it says how far the end is from the start. <b>Total distance</b> counts every metre walked, forward and back:\\[\\text{net}=\\int_a^bv(t)\\,dt\\]\\[\\text{total}=\\int_a^b|v(t)|\\,dt\\]",
      "<b>The method for total distance.</b> (1) Solve \\(v(t)=0\\), the times when the object turns. (2) Integrate v separately on each piece. (3) Add the <b>absolute values</b>. It is the same idea as an area with a part below the axis.",
      "<b>Example.</b> An object is thrown straight up at 19.6 m/sec with \\(g=9.8\\) m/sec², so \\(v(t)=-9.8t+19.6\\). It turns at \\(t=2\\). In the first 4 seconds:\\[\\text{net}=\\int_0^4(-9.8t+19.6)\\,dt=0\\]\\[\\text{total}=\\int_0^2v\\,dt+\\left|\\int_2^4v\\,dt\\right|\\]\\[=19.6+|-19.6|=39.2\\text{ m}\\]Net 0 means it is back in the hand; it still travelled 39.2 m.",
      "<b>Book Example 2.</b> \\(a(t)=\\cos(\\pi t)\\) and \\(v(0)=\\frac1{2\\pi}\\). Find the net and the total distance in the first 1.5 seconds. (The number is missing in the printed question; the limits \\(0\\) to \\(\\frac32\\) in the solution give it. ‡) First the velocity:\\[v(t)=\\frac1{2\\pi}+\\int_0^t\\cos(\\pi u)\\,du\\]\\[=\\frac1{2\\pi}+\\frac1\\pi\\sin(\\pi t)=\\frac1\\pi\\left(\\frac12+\\sin(\\pi t)\\right)\\]",
      "<b>Net distance:</b>\\[s\\left(\\tfrac32\\right)-s(0)=\\int_0^{3/2}\\frac1\\pi\\left(\\frac12+\\sin(\\pi t)\\right)dt\\]\\[=\\frac1\\pi\\left[\\frac t2-\\frac1\\pi\\cos(\\pi t)\\right]_0^{3/2}\\]\\[=\\frac3{4\\pi}+\\frac1{\\pi^2}\\approx0.340\\text{ m}\\]",
      "<b>Total distance.</b> \\(v=0\\) when \\(\\sin(\\pi t)=-\\frac12\\), so \\(\\pi t=\\frac{7\\pi}6\\) and \\(t=\\frac76\\). Before it v is positive, after it negative.\\[D_1=\\frac1\\pi\\left(\\frac7{12}+\\frac{\\sqrt3}{2\\pi}+\\frac1\\pi\\right)\\approx0.375\\]\\[D_2=\\frac1\\pi\\left|\\frac34-\\frac7{12}-\\frac{\\sqrt3}{2\\pi}\\right|\\approx0.035\\]\\[D_1+D_2\\approx0.409\\text{ m}\\](Two printed signs are wrong, since \\(\\cos\\frac{7\\pi}6=-\\frac{\\sqrt3}2\\): the first bracket needs \\(-\\frac1\\pi\\cos\\frac{7\\pi}6\\), and in the last line the term \\(\\frac1\\pi\\frac{\\sqrt3}2\\) inside the absolute value needs a minus. The answer 0.409 is right. ‡)"
     ],
     "fig": [
      "ca-ball"
     ],
     "figAt": {
      "ca-ball": 2
     },
     "figH": {
      "ca-ball": "Throw it up: net against total"
     }
    },
    {
     "h": "Volume by cross-sections: the pyramid and the triangles",
     "pts": [
      "<b>The general rule.</b> If \\(A\\) is the <b>cross-sectional area</b> of the solid, then:\\[V=\\int_a^bA(x)\\,dx\\qquad V=\\int_c^dA(y)\\,dy\\]Use \\(A(x)\\) or \\(A(y)\\) according to the method and the axis of rotation. Disks and washers below are special cases of this.",
      "<b>The method.</b> (1) Find the shape of one slice (square, triangle, circle). (2) Write its side or radius in terms of x (or y). (3) Write its area. (4) Integrate from the first slice to the last one.",
      "<b>Book Example 1: a pyramid</b> with a square base 20 m on a side and 20 m tall. The figure replaces it by thin boxes. At height y the box is \\(2x\\) by \\(2x\\) by \\(\\Delta y\\), and the side of the triangle gives \\(x=10-\\frac y2\\) (10 at the bottom, 0 at the top).\\[V=\\int_0^{20}4\\left(10-\\frac y2\\right)^2dy\\]\\[=\\int_0^{20}(20-y)^2\\,dy=\\left[-\\frac{(20-y)^3}3\\right]_0^{20}\\]\\[=0+\\frac{20^3}3=\\frac{8000}3\\text{ m}^3\\]",
      "It agrees with the school rule: \\(\\frac13(\\text{height})(\\text{area of base})=\\frac13(20)(400)=\\frac{8000}3\\).",
      "<b>Book Example 2.</b> The base of a solid is the region between \\(f(x)=x^2-1\\) and \\(g(x)=-x^2+1\\), and its cross-sections perpendicular to the x-axis are equilateral triangles. At x the side is \\((1-x^2)-(x^2-1)=2(1-x^2)\\), and the height of an equilateral triangle is \\(\\frac{\\sqrt3}2\\) times the side: \\(\\sqrt3(1-x^2)\\).\\[A(x)=\\frac12\\cdot2(1-x^2)\\cdot\\sqrt3(1-x^2)\\]\\[V=\\int_{-1}^1\\sqrt3(1-x^2)^2\\,dx=\\frac{16}{15}\\sqrt3\\]",
      "The integral in detail: \\(\\int_{-1}^1(1-2x^2+x^4)\\,dx=2\\left(1-\\frac23+\\frac15\\right)=\\frac{16}{15}\\)."
     ]
    },
    {
     "h": "The method of disks",
     "pts": [
      "<b>The idea.</b> Take the region under \\(y=f(x)\\ge0\\), f continuous, for \\(a\\le x\\le b\\), and revolve it about the x-axis. The result is a <b>solid of revolution</b>. Cut it perpendicular to the x-axis: each cross-section is a circular disk of radius \\(r=f(x)\\) and area \\(\\pi r^2\\).\\[V=\\int_a^b\\pi[f(x)]^2\\,dx\\]",
      "<b>About the y-axis (integration with respect to y).</b> The region lies between the y-axis and \\(x=g(y)\\) for \\(c\\le y\\le d\\), and the radius is \\(g(y)\\):\\[V=\\int_c^d\\pi[g(y)]^2\\,dy\\]",
      "<b>The method.</b> (1) Sketch the region; check that it touches the axis everywhere (no gap). (2) Limits along the axis. (3) Radius = distance from the axis to the curve. (4) <b>Square the radius first</b>, then integrate, and keep \\(\\pi\\) outside.",
      "<b>Example 2.11.</b> Revolve the region under \\(y=\\sqrt x\\) on \\([0,4]\\) about the x-axis. Radius \\(r=\\sqrt x\\).\\[V=\\int_0^4\\pi(\\sqrt x)^2\\,dx=\\pi\\int_0^4x\\,dx\\]\\[=\\pi\\left[\\frac{x^2}2\\right]_0^4=8\\pi\\]",
      "<b>Book Example 3: a right circular cone</b> with base radius 10 and height 20. It comes from rotating the line \\(y=\\frac x2\\) about the x-axis for \\(0\\le x\\le20\\).\\[V=\\int_0^{20}\\pi\\frac{x^2}4\\,dx=\\frac\\pi4\\cdot\\frac{20^3}3=\\frac{2000\\pi}3\\]",
      "<b>Any cone</b> of radius r and height h: rotate \\(y=\\frac rhx\\), and the usual formula appears.\\[V=\\int_0^h\\pi\\frac{r^2}{h^2}x^2\\,dx=\\frac{\\pi r^2}{h^2}\\cdot\\frac{h^3}3=\\frac{\\pi r^2h}3\\]",
      "<b>Revision 2 volume example.</b> Rotate the region bounded by \\(y=x^2-4x+5\\), \\(x=1\\), \\(x=4\\) and the x-axis about the x-axis. The radius is y; open the square carefully.\\[A(x)=\\pi(x^4-8x^3+26x^2-40x+25)\\]\\[F=\\frac{x^5}5-2x^4+\\frac{26x^3}3-20x^2+25x\\]\\[V=\\pi\\big(F(4)-F(1)\\big)\\]\\[=\\pi\\left(\\frac{412}{15}-\\frac{178}{15}\\right)=\\frac{78\\pi}5\\]",
      "<b>Opening the square.</b> \\((x^2-4x+5)^2\\): squares \\(x^4+16x^2+25\\); double products \\(-8x^3+10x^2-40x\\). Together \\(x^4-8x^3+26x^2-40x+25\\)."
     ],
     "fig": [
      "ca-disk"
     ],
     "figAt": {
      "ca-disk": 3
     },
     "figH": {
      "ca-disk": "Spin a region, get a solid made of disks"
     }
    },
    {
     "h": "Volumes with cavities (washers), and revolving about different lines",
     "pts": [
      "<b>The idea</b> (Revision 2 calls it the <b>Method of Rings</b>). If the region does <b>not</b> touch the axis, the solid has a hole (a cavity). A cross-section is a ring, and its area is the outer circle minus the inner circle: \\(A=\\pi\\left((\\text{outer radius})^2-(\\text{inner radius})^2\\right)\\).",
      "<b>The section's two forms.</b> Vertical slice (about the x-axis), then horizontal slice (about the y-axis). F is the far curve, h is the near one:\\[V=\\pi\\int_a^b\\Big([F(x)]^2-[h(x)]^2\\Big)dx\\]\\[V=\\pi\\int_a^b\\Big([F(y)]^2-[h(y)]^2\\Big)dy\\]",
      "<b>The method.</b> (1) Sketch. (2) Limits: the ends of the region along the axis. (3) Outer radius = distance from the axis to the <b>far</b> curve; inner radius = distance to the <b>near</b> curve. (4) Square each one <b>separately</b>, subtract, integrate. \\((R-r)^2\\) is wrong: it is not \\(R^2-r^2\\).",
      "<b>Example 2.12.</b> R is bounded by \\(y=\\frac14x^2\\), \\(x=0\\) and \\(y=1\\). Revolve R about the <b>x-axis</b>. The curve reaches \\(y=1\\) at \\(x=2\\). Outer radius 1 (the line), inner radius \\(\\frac{x^2}4\\) (the curve).\\[V=\\pi\\int_0^2\\left(1^2-\\Big(\\frac{x^2}4\\Big)^2\\right)dx\\]\\[=\\pi\\int_0^2\\left(1-\\frac{x^4}{16}\\right)dx=\\pi\\left[x-\\frac{x^5}{80}\\right]_0^2\\]\\[=\\pi\\left(2-\\frac{32}{80}\\right)=\\frac85\\pi\\]",
      "<b>Book Example 4.</b> The area between \\(y=x^2\\) and \\(y=x\\) is rotated about the x-axis. They meet at 0 and 1. The outside is a cone (radius x), the hole is a horn (radius \\(x^2\\)).\\[V=\\int_0^1(\\pi x^2-\\pi x^4)\\,dx\\]\\[=\\pi\\left[\\frac{x^3}3-\\frac{x^5}5\\right]_0^1=\\frac{2\\pi}{15}\\]",
      "<b>The same by subtracting two solids:</b> cone \\(\\frac\\pi3\\) minus horn \\(\\int_0^1\\pi x^4\\,dx=\\frac\\pi5\\) gives \\(\\frac\\pi3-\\frac\\pi5=\\frac{2\\pi}{15}\\).",
      "<b>What changes?</b> Only the radii. They are measured from the <b>line of rotation</b>, not from the axis. About a horizontal line \\(y=k\\): radius \\(=|y-k|\\), integrate dx. About a vertical line \\(x=k\\): radius \\(=|x-k|\\), integrate dy (for washers).",
      "<b>Example 2.13.</b> R is bounded by \\(y=4-x^2\\) and \\(y=0\\). Revolve R about the line \\(x=3\\).<br><b>Sketch:</b> a hill from \\(x=-2\\) to \\(x=2\\) with height 4; the line stands to its right, so the solid is a ring-shaped cake with a hole. The slices are horizontal, y from 0 to 4.",
      "<b>Radii.</b> Solve for x: \\(x=\\pm\\sqrt{4-y}\\). Outer radius: from \\(x=3\\) to the <b>left</b> half. Inner radius: from \\(x=3\\) to the <b>right</b> half.\\[r_O=3-(-\\sqrt{4-y})=3+\\sqrt{4-y}\\]\\[r_I=3-\\sqrt{4-y}\\]\\[V=\\pi\\int_0^4\\left(r_O^2-r_I^2\\right)dy\\]",
      "<b>The integral.</b> The lecture gives only the answer \\(64\\pi\\); here are the steps. With \\(q=\\sqrt{4-y}\\): \\((3+q)^2-(3-q)^2=12q\\).\\[r_O^2-r_I^2=12\\sqrt{4-y}\\]\\[V=12\\pi\\int_0^4\\sqrt{4-y}\\,dy\\]\\[=12\\pi\\left[-\\frac23(4-y)^{3/2}\\right]_0^4\\]\\[=12\\pi\\cdot\\frac{16}3=64\\pi\\]",
      "<b>Worked model: the same region about \\(y=-1\\).</b> ‡ The radii are vertical: outer \\((4-x^2)-(-1)=5-x^2\\), inner \\(0-(-1)=1\\), so \\(V=\\pi\\int_{-2}^{2}\\big((5-x^2)^2-1\\big)dx=\\frac{832}{15}\\pi\\)."
     ],
     "fig": [
      "ca-washer",
      "ca-axis"
     ],
     "figAt": {
      "ca-washer": 4,
      "ca-axis": 8
     },
     "figH": {
      "ca-washer": "A gap at the axis makes a ring",
      "ca-axis": "Measure from the line of rotation"
     }
    },
    {
     "h": "Cylindrical shells, and disk or shell?",
     "pts": [
      "<b>The idea.</b> Take a <b>vertical</b> strip and rotate it about the <b>y-axis</b>: you get a thin tube, a <b>shell</b>. Cut it and unroll it into a flat sheet: \\(\\Delta x\\) thick, \\(f(x_i)-g(x_i)\\) tall, and \\(2\\pi x_i\\) wide (the circumference). Add the sheets:\\[V=\\int_a^b2\\pi x\\big(f(x)-g(x)\\big)dx\\]",
      "<b>The method.</b> (1) Sketch and draw a strip <b>parallel</b> to the axis of rotation. (2) Radius = distance from the strip to the axis. (3) Height = upper minus lower. (4) Integrate \\(2\\pi(\\text{radius})(\\text{height})\\). There is no square here.",
      "<b>Book example.</b> The region between \\(f(x)=x+1\\) and \\(g(x)=(x-1)^2\\) is rotated about the <b>y-axis</b>. They meet at 0 and 3. <b>By shells</b>, one integral:\\[V=\\int_0^32\\pi x\\big(x+1-(x-1)^2\\big)dx\\]\\[=2\\pi\\int_0^3(3x^2-x^3)\\,dx\\]\\[=2\\pi\\left[x^3-\\frac{x^4}4\\right]_0^3=2\\pi\\left(27-\\frac{81}4\\right)\\]\\[=\\frac{27}2\\pi\\]",
      "<b>By washers</b> it needs two integrals, because there are two kinds of horizontal strips: for \\(0\\le y\\le1\\) both ends are on the parabola, for \\(1\\le y\\le4\\) the strip goes from the line to the parabola.\\[V_1=\\pi\\int_0^1\\!\\big((1+\\sqrt y)^2-(1-\\sqrt y)^2\\big)dy\\]\\[V_2=\\pi\\int_1^4\\big((1+\\sqrt y)^2-(y-1)^2\\big)dy\\]\\[V_1+V_2=\\frac83\\pi+\\frac{65}6\\pi=\\frac{27}2\\pi\\]",
      "<b>Book Example 5: both methods.</b> The area under \\(y=-x^2+1\\) between \\(x=0\\) and \\(x=1\\) is rotated about the <b>x-axis</b>. Disks use vertical strips with radius \\(1-x^2\\):\\[\\int_0^1\\pi(1-x^2)^2\\,dx\\]\\[=\\pi\\left(1-\\frac23+\\frac15\\right)=\\frac8{15}\\pi\\]Shells use horizontal strips: radius y, length \\(x=\\sqrt{1-y}\\):\\[\\int_0^12\\pi y\\sqrt{1-y}\\,dy=\\frac8{15}\\pi\\]",
      "<b>Which one?</b> See the table. Both always give the same volume. Think about both before you start, and take the one with one easy integral."
     ],
     "table": [
      [
       "",
       "Disk or washer",
       "Shell"
      ],
      [
       "The strip is",
       "perpendicular to the axis",
       "parallel to the axis"
      ],
      [
       "About the x-axis",
       "integrate dx",
       "integrate dy"
      ],
      [
       "About the y-axis",
       "integrate dy",
       "integrate dx"
      ],
      [
       "Inside the integral",
       "\\(\\pi(R^2-r^2)\\)",
       "\\(2\\pi(\\text{radius})(\\text{height})\\)"
      ]
     ],
     "fig": [
      "ca-shell"
     ],
     "figAt": {
      "ca-shell": 0
     },
     "figH": {
      "ca-shell": "Unroll the shell"
     }
    },
    {
     "h": "Book exercise on volumes, all 8 solved",
     "pts": [
      "<b>1. Verify</b> \\[\\pi\\int_0^1\\big((1+\\sqrt y)^2-(1-\\sqrt y)^2\\big)dy\\]\\[+\\,\\pi\\int_1^4\\big((1+\\sqrt y)^2-(y-1)^2\\big)dy\\]\\[=\\frac{27}2\\pi\\]Open the brackets first: \\(4\\sqrt y\\), then \\(2\\sqrt y+3y-y^2\\).\\[\\pi\\int_0^14\\sqrt y\\,dy=\\pi\\left[\\frac83y^{3/2}\\right]_0^1=\\frac83\\pi\\]\\[\\pi\\int_1^4(2\\sqrt y+3y-y^2)\\,dy\\]\\[=\\pi\\left[\\frac43y^{3/2}+\\frac{3y^2}2-\\frac{y^3}3\\right]_1^4\\]\\[=\\pi\\left(\\frac{40}3-\\frac52\\right)=\\frac{65}6\\pi\\]The sum: \\(\\frac{16}6\\pi+\\frac{65}6\\pi=\\frac{81}6\\pi=\\frac{27}2\\pi\\).",
      "<b>2. Verify</b> \\(\\int_0^32\\pi x(x+1-(x-1)^2)\\,dx=\\frac{27}2\\pi\\). \\(x+1-(x^2-2x+1)=3x-x^2\\), then as in the shells section: \\(2\\pi\\left(27-\\frac{81}4\\right)=\\frac{27}2\\pi\\).",
      "<b>3. Verify</b> \\(\\int_0^1\\pi(1-x^2)^2\\,dx=\\frac8{15}\\pi\\): \\(\\pi\\left[x-\\frac{2x^3}3+\\frac{x^5}5\\right]_0^1=\\pi\\cdot\\frac{15-10+3}{15}\\).<br><b>4. Verify</b> \\(\\int_0^12\\pi y\\sqrt{1-y}\\,dy=\\frac8{15}\\pi\\). Put \\(u=1-y\\) (substitution, Lecture 9); y from 0 to 1 becomes u from 1 to 0, and \\(dy=-du\\) turns the limits back.\\[2\\pi\\int_0^1(1-u)\\sqrt u\\,du\\]\\[=2\\pi\\left[\\frac23u^{3/2}-\\frac25u^{5/2}\\right]_0^1\\]\\[=2\\pi\\cdot\\frac4{15}=\\frac8{15}\\pi\\]",
      "<b>5.</b> The region bounded by \\(x+y=2\\) and the x and y axes, around the x-axis. A triangle with radius \\(y=2-x\\), x from 0 to 2: disks. It is a cone with \\(r=h=2\\), so \\(\\frac{\\pi r^2h}3=\\frac{8\\pi}3\\) checks it.\\[V=\\pi\\int_0^2(2-x)^2\\,dx=\\pi\\left[-\\frac{(2-x)^3}3\\right]_0^2\\]\\[=\\frac83\\pi\\]",
      "<b>6.</b> The region bounded by \\(y=x-x^2\\) and the x-axis, around the x-axis. Limits: \\(x(1-x)=0\\), so 0 and 1. Disks with radius \\(x-x^2\\).\\[V=\\pi\\int_0^1(x^2-2x^3+x^4)\\,dx\\]\\[=\\pi\\left(\\frac13-\\frac12+\\frac15\\right)=\\frac\\pi{30}\\]",
      "<b>7.</b> The region bounded by \\(y=\\sqrt{\\sin x}\\) between \\(x=0\\) and \\(x=\\frac\\pi2\\), the y-axis and the line \\(y=1\\), around the x-axis. The region lies <b>above</b> the curve and under the line, so it is a washer: outer 1, inner \\(\\sqrt{\\sin x}\\).\\[V=\\pi\\int_0^{\\pi/2}(1-\\sin x)\\,dx\\]\\[=\\pi\\big[x+\\cos x\\big]_0^{\\pi/2}=\\pi\\left(\\frac\\pi2-1\\right)\\]\\[=\\frac{\\pi^2}2-\\pi\\approx1.793\\]",
      "<b>8.</b> S is bounded above by \\(x^3y=64\\), below by \\(y=1\\), on the left by \\(x=2\\), on the right by \\(x=4\\). So \\(y=\\frac{64}{x^3}\\): height 8 at \\(x=2\\), and 1 at \\(x=4\\).<br><b>(a) around the x-axis</b>: washer, outer \\(\\frac{64}{x^3}\\), inner 1.\\[V=\\pi\\int_2^4\\left(\\frac{4096}{x^6}-1\\right)dx\\]\\[=\\pi\\left[-\\frac{4096}{5x^5}-x\\right]_2^4\\]\\[=\\pi\\left(\\frac{124}5-2\\right)=\\frac{114}5\\pi\\]",
      "<b>8 (b) around the line \\(y=1\\)</b>: the region touches this line, so disks with radius \\(\\frac{64}{x^3}-1\\).\\[V=\\pi\\int_2^4\\left(\\frac{64}{x^3}-1\\right)^2dx\\]\\[=\\pi\\int_2^4\\left(\\frac{4096}{x^6}-\\frac{128}{x^3}+1\\right)dx\\]\\[=\\pi\\left(\\frac{124}5-12+2\\right)=\\frac{74}5\\pi\\]",
      "<b>8 (c) around the y-axis</b>: shells, radius x, height \\(\\frac{64}{x^3}-1\\).\\[V=2\\pi\\int_2^4x\\left(\\frac{64}{x^3}-1\\right)dx\\]\\[=2\\pi\\left[-\\frac{64}x-\\frac{x^2}2\\right]_2^4\\]\\[=2\\pi(16-6)=20\\pi\\]",
      "<b>8 (d) around the line \\(x=2\\)</b>: shells, but the radius is now \\(x-2\\). Use the result of (c), where \\(\\int_2^4x\\left(\\frac{64}{x^3}-1\\right)dx=10\\), and \\(\\int_2^4\\left(\\frac{64}{x^3}-1\\right)dx=6-2=4\\).\\[V=2\\pi\\int_2^4(x-2)\\left(\\frac{64}{x^3}-1\\right)dx\\]\\[=2\\pi\\left(10-2\\int_2^4\\Big(\\frac{64}{x^3}-1\\Big)dx\\right)\\]\\[=2\\pi(10-2\\cdot4)=4\\pi\\]"
     ]
    },
    {
     "h": "Arc length and the hanging cable (Example 2.14)",
     "pts": [
      "<b>The formula.</b> The length of the curve \\(y=f(x)\\) from \\(x=a\\) to \\(x=b\\) is given exactly by:\\[s=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx\\]",
      "<b>The method.</b> (1) Find \\(y'\\). (2) Square it. (3) Add 1 and try to write the result as a <b>perfect square</b>, so the root disappears. (4) Integrate from a to b. (5) Check: the length must be at least the straight distance between the ends.",
      "<b>A warning from the lecture.</b> The formula is simple, but very few functions give an arc length integral that can be evaluated exactly. For most curves you use a numerical integration method on a calculator or computer.",
      "<b>Example 2.14.</b> A cable hangs between two poles of equal height that are 20 feet apart. A hanging cable has the shape of a <b>catenary</b>, \\(y=a\\cosh\\frac xa=\\frac a2(e^{x/a}+e^{-x/a})\\). Here \\(y=5(e^{x/10}+e^{-x/10})\\), \\(-10\\le x\\le10\\). How long is it?\\[y'=\\frac12\\left(e^{x/10}-e^{-x/10}\\right)\\]\\[1+(y')^2=1+\\frac14\\left(e^{x/5}-2+e^{-x/5}\\right)\\]\\[=\\frac14\\left(e^{x/5}+2+e^{-x/5}\\right)\\]\\[=\\left[\\frac12\\left(e^{x/10}+e^{-x/10}\\right)\\right]^2\\]",
      "The root of that square is easy, so:\\[s=\\int_{-10}^{10}\\frac12\\left(e^{x/10}+e^{-x/10}\\right)dx\\]\\[=\\left[5\\left(e^{x/10}-e^{-x/10}\\right)\\right]_{-10}^{10}\\]\\[=10(e-e^{-1})\\approx23.504\\text{ feet}\\]It is a little longer than the 20 feet between the poles, as it should be.",
      "<b>The short way with cosh.</b> For every catenary the steps are the same. With \\(a=10\\), \\(b=10\\) it gives \\(20\\sinh1\\), which equals \\(10(e-e^{-1})\\). Final 2017/2018 asked a cable like this.\\[y=a\\cosh\\frac xa,\\quad y'=\\sinh\\frac xa\\]\\[1+\\sinh^2\\frac xa=\\cosh^2\\frac xa\\]\\[s=\\int_{-b}^{b}\\cosh\\frac xa\\,dx=2a\\sinh\\frac ba\\]"
     ],
     "fig": [
      "ca-cable"
     ],
     "figAt": {
      "ca-cable": 4
     },
     "figH": {
      "ca-cable": "Measure the cable with straight pieces"
     }
    },
    {
     "h": "Surface of revolution ‡ (and where the average value is)",
     "pts": [
      "<b>Why it is here.</b> No lecture file teaches it, but Final 2017/2018 asked: \"Use integration to find the surface of the sphere\". ‡ Everything in this section is a standard fact, not from the slides.",
      "<b>The idea.</b> ‡ Rotate a curve (only the curve, not the region) about the x-axis: you get a skin. A tiny piece of the curve has length \\(\\sqrt{1+(y')^2}\\,dx\\) (arc length) and goes round a circle of circumference \\(2\\pi y\\). Multiply and add:\\[S=2\\pi\\int_a^by\\sqrt{1+(y')^2}\\,dx\\]",
      "<b>The method.</b> ‡ (1) Find \\(y'\\). (2) Simplify \\(\\sqrt{1+(y')^2}\\). (3) Multiply by y and simplify <b>before</b> integrating; often almost everything cancels. (4) Integrate and multiply by \\(2\\pi\\).",
      "<b>The sphere of radius r.</b> ‡ Rotate the half circle \\(y=\\sqrt{r^2-x^2}\\), \\(-r\\le x\\le r\\):\\[y'=\\frac{-x}{\\sqrt{r^2-x^2}}\\]\\[1+(y')^2=\\frac{r^2}{r^2-x^2}\\]\\[y\\sqrt{1+(y')^2}=r\\]\\[S=2\\pi\\int_{-r}^{r}r\\,dx=2\\pi r(2r)=4\\pi r^2\\]",
      "<b>A second model: the side of a cone.</b> ‡ Rotate \\(y=\\frac{3x}4\\), \\(0\\le x\\le4\\): \\(\\sqrt{1+\\frac9{16}}=\\frac54\\).\\[S=2\\pi\\int_0^4\\frac{3x}4\\cdot\\frac54\\,dx\\]\\[=\\frac{15\\pi}8\\left[\\frac{x^2}2\\right]_0^4=15\\pi\\]Check with the school rule \\(\\pi r\\ell=\\pi(3)(5)=15\\pi\\).",
      "<b>Do not mix them.</b> Volume of a solid: \\(\\pi\\int y^2\\,dx\\). Surface of its skin: \\(2\\pi\\int y\\sqrt{1+(y')^2}\\,dx\\) ‡. For the sphere: \\(\\frac43\\pi r^3\\) and \\(4\\pi r^2\\).",
      "<b>Average value of a function.</b> ‡ It is also in no lecture file and was asked in Finals 2017/2018 and 2018/2019. It is explained with an example at the end of the area section of <b>Lecture 7</b>; go back to it there."
     ]
    }
   ],
   "cards": [
    [
     "The four steps for every application of integration",
     "(1) Sketch. (2) Limits. (3) Integrand: the size of one slice. (4) Integrate, then upper limit minus lower limit."
    ],
    [
     "Area between curves, first case (with respect to x)",
     "\\(A=\\int_a^b(\\text{upper function}-\\text{lower function})\\,dx\\), for \\(a\\le x\\le b\\)."
    ],
    [
     "Area between curves, second case (with respect to y)",
     "\\(A=\\int_c^d(\\text{right function}-\\text{left function})\\,dy\\), for \\(c\\le y\\le d\\)."
    ],
    [
     "What does \"area enclosed by\" two curves tell you about the limits?",
     "The limits are the intersection points: put the two functions equal and solve."
    ],
    [
     "The curves cross inside the interval. What do you do?",
     "Split at the crossing point, take upper minus lower on each piece, and add the positive areas."
    ],
    [
     "Part of the region is below the x-axis",
     "There the upper curve is \\(y=0\\), so its area is \\(\\int(0-f)\\,dx\\). One integral over everything gives only the signed area."
    ],
    [
     "Velocity and position from the acceleration",
     "\\(v(t)=v(t_0)+\\int_{t_0}^ta(u)\\,du\\) and \\(s(t)=s(t_0)+\\int_{t_0}^tv(u)\\,du\\)."
    ],
    [
     "Falling body formula",
     "\\(s=s_0+v_0t-\\frac g2t^2\\) when \\(t_0=0\\) and air resistance is neglected."
    ],
    [
     "Net distance and total distance",
     "Net (displacement) \\(=\\int_a^bv\\,dt\\). Total \\(=\\int_a^b|v|\\,dt\\): split where \\(v=0\\) and add the absolute values."
    ],
    [
     "Two key words in motion questions",
     "\"From rest\" means \\(v(0)=0\\). \"Maximum height\" means \\(v=0\\) at that time."
    ],
    [
     "Volume from cross-sections",
     "\\(V=\\int_a^bA(x)\\,dx\\) or \\(V=\\int_c^dA(y)\\,dy\\), where A is the cross-sectional area."
    ],
    [
     "The method of disks",
     "About the x-axis: \\(V=\\int_a^b\\pi[f(x)]^2\\,dx\\). About the y-axis: \\(V=\\int_c^d\\pi[g(y)]^2\\,dy\\)."
    ],
    [
     "Washers (solids with cavities)",
     "\\(V=\\pi\\int_a^b\\left((\\text{outer radius})^2-(\\text{inner radius})^2\\right)dx\\). Square each radius separately."
    ],
    [
     "Revolving about another line",
     "Measure the radii from that line. About \\(x=3\\) for \\(y=4-x^2\\): outer \\(3+\\sqrt{4-y}\\), inner \\(3-\\sqrt{4-y}\\)."
    ],
    [
     "Cylindrical shells about the y-axis",
     "\\(V=\\int_a^b2\\pi x\\,(f(x)-g(x))\\,dx\\): circumference times height times thickness."
    ],
    [
     "Disk or shell?",
     "Strip perpendicular to the axis of rotation: disk or washer. Strip parallel to the axis: shell. Both give the same volume."
    ],
    [
     "Volume of a cone by integration",
     "Rotate \\(y=\\frac rhx\\), \\(0\\le x\\le h\\): \\(V=\\int_0^h\\pi\\frac{r^2}{h^2}x^2\\,dx=\\frac{\\pi r^2h}{3}\\)."
    ],
    [
     "Arc length",
     "\\(s=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx\\)."
    ],
    [
     "What is a catenary?",
     "The shape of a hanging cable: \\(y=a\\cosh\\frac xa=\\frac a2(e^{x/a}+e^{-x/a})\\)."
    ],
    [
     "Surface of revolution about the x-axis ‡",
     "\\(S=2\\pi\\int_a^by\\sqrt{1+(y')^2}\\,dx\\). For the sphere it gives \\(4\\pi r^2\\)."
    ]
   ],
   "qa": [
    [
     "Evaluate the area bounded by the curve \\(x=8+2y-y^2\\), the y-axis and the two lines \\(y=-1\\) and \\(y=3\\).",
     "The curve is x as a function of y, so use dy: right minus left. Standard form \\((y-1)^2=-(x-9)\\): a parabola opening left, vertex \\((9,1)\\). On \\([-1,3]\\) x is positive, so the right curve is the parabola and the left one is \\(x=0\\). \\[A=\\int_{-1}^{3}(8+2y-y^2)\\,dy\\]\\[=\\left[8y+y^2-\\frac{y^3}3\\right]_{-1}^{3}\\]\\[=24-\\left(-\\frac{20}3\\right)=\\frac{92}3\\] (The lecture prints \"x-axis\"; its figure and its answer use the y-axis. ‡)",
     "Lecture exercise"
    ],
    [
     "Find the area bounded by \\(y=x^2\\), \\(y=2-x\\) and the x-axis.",
     "Limits: \\(x^2=2-x\\) gives \\((x-1)(x+2)=0\\), so they meet at \\((1,1)\\) (\\(x=-2\\) is refused). Horizontal strips need one integral: left \\(x=\\sqrt y\\), right \\(x=2-y\\), y from 0 to 1. \\[A=\\int_0^1(2-y-\\sqrt y)\\,dy\\]\\[=\\left[2y-\\frac{y^2}2-\\frac23y^{3/2}\\right]_0^1\\]\\[=2-\\frac12-\\frac23=\\frac56\\] With vertical strips: \\(\\int_0^1x^2\\,dx+\\int_1^2(2-x)\\,dx=\\frac13+\\frac12=\\frac56\\).",
     "Lecture: section example"
    ],
    [
     "Let R be the region bounded by \\(y=4-x^2\\) and \\(y=0\\). Find the volume of the solid obtained by revolving R about the line \\(x=3\\).",
     "Slices are horizontal, y from 0 to 4, and \\(x=\\pm\\sqrt{4-y}\\). The radii are measured from \\(x=3\\): outer \\(3+\\sqrt{4-y}\\) (to the left half), inner \\(3-\\sqrt{4-y}\\) (to the right half). \\[r_O^2-r_I^2=12\\sqrt{4-y}\\]\\[V=12\\pi\\int_0^4\\sqrt{4-y}\\,dy\\]\\[=12\\pi\\left[-\\frac23(4-y)^{3/2}\\right]_0^4\\]\\[=12\\pi\\cdot\\frac{16}3=64\\pi\\]",
     "Lecture Example 2.13"
    ],
    [
     "A cable takes the shape of \\(y=5(e^{x/10}+e^{-x/10})\\), \\(-10\\le x\\le10\\) (feet). How long is the cable?",
     "\\[y'=\\frac12(e^{x/10}-e^{-x/10})\\]\\[1+(y')^2=\\frac14(e^{x/5}+2+e^{-x/5})\\]\\[=\\left[\\frac12(e^{x/10}+e^{-x/10})\\right]^2\\] The root disappears: \\[s=\\int_{-10}^{10}\\frac12(e^{x/10}+e^{-x/10})\\,dx\\]\\[=\\left[5(e^{x/10}-e^{-x/10})\\right]_{-10}^{10}\\]\\[=10(e-e^{-1})\\approx23.504\\text{ feet}\\]",
     "Lecture Example 2.14"
    ],
    [
     "Let S be the region bounded above by \\(x^3y=64\\), below by \\(y=1\\), on the left by \\(x=2\\) and on the right by \\(x=4\\). Find the volume obtained by rotating S around (a) the x-axis, (b) the line \\(y=1\\), (c) the y-axis, (d) the line \\(x=2\\).",
     "Write \\(y=\\frac{64}{x^3}\\). (a) Washers, outer \\(\\frac{64}{x^3}\\), inner 1: \\[\\pi\\int_2^4\\left(\\frac{4096}{x^6}-1\\right)dx=\\frac{114}5\\pi\\] (b) Disks, radius \\(\\frac{64}{x^3}-1\\): \\[\\pi\\int_2^4\\left(\\frac{64}{x^3}-1\\right)^2dx=\\frac{74}5\\pi\\] (c) Shells, radius x: \\[2\\pi\\int_2^4x\\left(\\frac{64}{x^3}-1\\right)dx=20\\pi\\] (d) Shells, radius \\(x-2\\): \\[2\\pi\\int_2^4(x-2)\\left(\\frac{64}{x^3}-1\\right)dx=4\\pi\\]",
     "Book exercise 8"
    ],
    [
     "An object is thrown straight upward at 19.6 m/sec, so \\(v(t)=-9.8t+19.6\\). Find the net distance and the total distance travelled in the first 4 seconds.",
     "Net distance: \\(\\int_0^4v\\,dt=[-4.9t^2+19.6t]_0^4=0\\) (it is back where it started). For the total, \\(v=0\\) at \\(t=2\\), so split there: \\[\\int_0^2v\\,dt=19.6,\\quad\\int_2^4v\\,dt=-19.6\\]\\[\\text{total}=19.6+|-19.6|=39.2\\text{ m}\\]",
     "Book, Distance velocity acceleration"
    ],
    [
     "The region between \\(f(x)=x+1\\) and \\(g(x)=(x-1)^2\\) is rotated around the y-axis. Find the volume, and say why shells are better here.",
     "They meet where \\(x+1=(x-1)^2\\), so \\(x=0\\) and \\(x=3\\). Shells: radius x, height \\(x+1-(x-1)^2=3x-x^2\\). \\[V=2\\pi\\int_0^3x(3x-x^2)\\,dx\\]\\[=2\\pi\\left[x^3-\\frac{x^4}4\\right]_0^3=\\frac{27}2\\pi\\] Washers need two integrals, because for \\(0\\le y\\le1\\) a horizontal strip has both ends on the parabola, and for \\(1\\le y\\le4\\) it goes from the line to the parabola: \\(\\frac83\\pi+\\frac{65}6\\pi=\\frac{27}2\\pi\\).",
     "Book, Volume"
    ],
    [
     "Use integration to find the surface area of a sphere of radius 3. ‡",
     "Rotate \\(y=\\sqrt{9-x^2}\\), \\(-3\\le x\\le3\\), about the x-axis. The formula is \\(S=2\\pi\\int_a^by\\sqrt{1+(y')^2}\\,dx\\) ‡. \\[y'=\\frac{-x}{\\sqrt{9-x^2}},\\quad1+(y')^2=\\frac9{9-x^2}\\]\\[y\\sqrt{1+(y')^2}=3\\]\\[S=2\\pi\\int_{-3}^33\\,dx=2\\pi\\cdot18=36\\pi\\] It agrees with \\(4\\pi r^2=4\\pi(9)\\)."
    ]
   ],
   "quiz": [
    {
     "q": "Let R be the region enclosed by the graphs of \\(f(x)=x^2+5x-7\\) and \\(g(x)=-x^2+5x+1\\). Find the area of the region R.",
     "o": [
      [
       "\\(\\frac{32}3\\)",
       "This is only the half from 0 to 2. The curves meet at \\(-2\\) and 2, so the lower limit is \\(-2\\)."
      ],
      [
       "\\(\\frac{64}3\\)",
       "Correct. They meet at \\(x=\\pm2\\), g is on top, and \\(\\int_{-2}^2(8-2x^2)\\,dx=\\left[8x-\\frac23x^3\\right]_{-2}^2=\\frac{64}3\\)."
      ],
      [
       "\\(-\\frac{64}3\\)",
       "This is lower minus upper, \\(\\int(f-g)\\,dx\\). An area is never negative; g is the upper curve here."
      ],
      [
       "32",
       "This is \\(\\int_{-2}^28\\,dx\\); the term \\(-2x^2\\) was dropped, and it takes away \\(\\frac{32}3\\)."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Evaluate the area bounded by the curve \\(x=8+2y-y^2\\), the y-axis and the two lines \\(y=-1\\) and \\(y=3\\). (The lecture prints \"x-axis\" by mistake. ‡)",
     "o": [
      [
       "\\(\\frac{52}3\\)",
       "This is \\(24-\\frac{20}3\\): the value at \\(y=-1\\) is \\(-\\frac{20}3\\), and subtracting a negative number means adding it."
      ],
      [
       "24",
       "This is only the value at the upper limit \\(y=3\\). The value at \\(y=-1\\) is not zero, so it must be subtracted."
      ],
      [
       "\\(\\frac{28}3\\)",
       "This is only \\(\\int_{-1}^3y^2\\,dy\\), the part that is taken away from \\(\\int_{-1}^3(8+2y)\\,dy=40\\)."
      ],
      [
       "\\(\\frac{92}3\\)",
       "Correct. Integrate with respect to y: \\(\\left[8y+y^2-\\frac{y^3}3\\right]_{-1}^3=24-\\left(-\\frac{20}3\\right)=\\frac{92}3\\)."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "Find the area bounded between \\(y=2-x^2\\) and \\(y=-x\\).",
     "o": [
      [
       "\\(\\frac92\\)",
       "Correct. They meet at \\(-1\\) and 2 with the parabola on top, and \\(\\int_{-1}^2(2-x^2+x)\\,dx=\\frac{10}3+\\frac76=\\frac92\\)."
      ],
      [
       "\\(\\frac32\\)",
       "This comes from \\(2-x^2-x\\): the bracket was forgotten. Minus \\((-x)\\) must become \\(+x\\)."
      ],
      [
       "\\(\\frac{13}6\\)",
       "This is \\(\\frac{10}3-\\frac76\\): the value at the lower limit is \\(-\\frac76\\), so subtracting it must add \\(\\frac76\\)."
      ],
      [
       "3",
       "This is \\(\\int_{-1}^2(2-x^2)\\,dx\\) alone; the lower curve \\(y=-x\\) was not subtracted at all."
      ]
     ],
     "a": 0,
     "src": "Lecture example (section)"
    },
    {
     "q": "Which single integral gives the area bounded by \\(y=x^2\\), \\(y=2-x\\) and the x-axis?",
     "o": [
      [
       "\\(\\int_0^1(\\sqrt y-2+y)\\,dy\\)",
       "This is left minus right, so it gives \\(-\\frac56\\). The line \\(x=2-y\\) is the right curve."
      ],
      [
       "\\(\\int_0^1(2-x-x^2)\\,dx\\)",
       "This is the region between the two curves and the <b>y-axis</b>, with area \\(\\frac76\\). It does not touch the x-axis side we want."
      ],
      [
       "\\(\\int_0^1(2-y-\\sqrt y)\\,dy\\)",
       "Correct. Horizontal strips go from \\(x=\\sqrt y\\) (left) to \\(x=2-y\\) (right), for y from 0 to 1. The value is \\(\\frac56\\)."
      ],
      [
       "\\(\\int_0^2(2-x-x^2)\\,dx\\)",
       "The upper curve is not the same from 0 to 2, and the lower boundary is the x-axis. This integral gives \\(-\\frac23\\)."
      ]
     ],
     "a": 2,
     "src": "Lecture example (section)"
    },
    {
     "q": "Revolve the region under the curve \\(y=\\sqrt x\\) on the interval \\([0,4]\\) about the x-axis. The volume of the resulting solid of revolution is",
     "o": [
      [
       "\\(\\frac{16}3\\pi\\)",
       "This is \\(\\pi\\int_0^4\\sqrt x\\,dx\\): the radius was not squared. The area of a disk is \\(\\pi r^2\\)."
      ],
      [
       "\\(8\\pi\\)",
       "Correct. The region touches the axis, so use disks of radius \\(\\sqrt x\\): \\(V=\\pi\\int_0^4x\\,dx=\\pi\\left[\\frac{x^2}2\\right]_0^4=8\\pi\\)."
      ],
      [
       "\\(16\\pi\\)",
       "This is \\(\\pi[x^2]_0^4\\); the antiderivative of x is \\(\\frac{x^2}2\\), so the half was forgotten."
      ],
      [
       "8",
       "The integral of x is 8, but each slice is a circle, so the factor \\(\\pi\\) must stay in the answer."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Let R be the region bounded by the graphs of \\(y=\\frac14x^2\\), \\(x=0\\) and \\(y=1\\). The volume of the solid formed by revolving R about the x-axis is",
     "o": [
      [
       "\\(2\\pi\\)",
       "This is the full cylinder of radius 1 and length 2. The cavity under the curve was not taken out."
      ],
      [
       "\\(\\frac25\\pi\\)",
       "This is the volume of the cavity itself, \\(\\pi\\int_0^2\\frac{x^4}{16}\\,dx\\), not of the solid around it."
      ],
      [
       "\\(\\frac85\\pi\\)",
       "Correct. Outer radius 1, inner radius \\(\\frac{x^2}4\\): \\(\\pi\\int_0^2\\left(1-\\frac{x^4}{16}\\right)dx=\\pi\\left(2-\\frac{32}{80}\\right)=\\frac85\\pi\\)."
      ],
      [
       "\\(\\frac{16}{15}\\pi\\)",
       "This comes from \\((R-r)^2=\\left(1-\\frac{x^2}4\\right)^2\\). The radii must be squared separately: \\(R^2-r^2\\)."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "The region bounded by \\(y=4-x^2\\) and \\(y=0\\) is revolved about the line \\(x=3\\). At height y, the outer radius of the washer is",
     "o": [
      [
       "\\(3-\\sqrt{4-y}\\)",
       "This is the inner radius: the distance from \\(x=3\\) to the right half of the parabola, the near side."
      ],
      [
       "\\(\\sqrt{4-y}\\)",
       "This is the distance from the y-axis. The radius must be measured from the line of rotation \\(x=3\\)."
      ],
      [
       "\\(4-x^2\\)",
       "This is the height of the curve above the x-axis. About a vertical line the radii are horizontal distances."
      ],
      [
       "\\(3+\\sqrt{4-y}\\)",
       "Correct. The far side is the left half \\(x=-\\sqrt{4-y}\\), and its distance from \\(x=3\\) is \\(3-(-\\sqrt{4-y})\\)."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "A cable takes the shape \\(y=5(e^{x/10}+e^{-x/10})\\), \\(-10\\le x\\le10\\) (in feet). How long is the cable?",
     "o": [
      [
       "\\(10(e-e^{-1})\\)",
       "Correct. \\(1+(y')^2\\) is a perfect square, so the root disappears: \\(s=\\int_{-10}^{10}\\frac12(e^{x/10}+e^{-x/10})\\,dx\\), which is \\(10(e-e^{-1})\\approx23.504\\) feet, a little over 20."
      ],
      [
       "20",
       "This is the straight distance between the poles. A cable that hangs down must be longer than that."
      ],
      [
       "\\(5(e-e^{-1})\\)",
       "This is only half of the cable, from \\(x=0\\) to \\(x=10\\). It is about 11.75, less than 20, so it is impossible."
      ],
      [
       "\\(5(e+e^{-1})\\)",
       "This is the height of the cable at the poles, \\(y(10)\\approx15.43\\), not its length."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Find the volume of the object generated when the area between \\(y=x^2\\) and \\(y=x\\) is rotated around the x-axis.",
     "o": [
      [
       "\\(\\frac\\pi3\\)",
       "This is the outer cone alone. The horn-shaped hole of volume \\(\\frac\\pi5\\) still has to be removed."
      ],
      [
       "\\(\\frac{2\\pi}{15}\\)",
       "Correct. Outer radius x, inner radius \\(x^2\\): \\(\\pi\\int_0^1(x^2-x^4)\\,dx=\\pi\\left(\\frac13-\\frac15\\right)=\\frac{2\\pi}{15}\\)."
      ],
      [
       "\\(\\frac\\pi5\\)",
       "This is the volume of the hole, \\(\\pi\\int_0^1x^4\\,dx\\), not of the solid that is left around it."
      ],
      [
       "\\(\\frac\\pi{30}\\)",
       "This is \\(\\pi\\int_0^1(x-x^2)^2\\,dx\\): the difference was squared instead of the difference of the squares."
      ]
     ],
     "a": 1,
     "src": "Book example 4"
    },
    {
     "q": "Use integration to find the volume of the solid obtained by revolving the region bounded by \\(x+y=2\\) and the x and y axes around the x-axis.",
     "o": [
      [
       "\\(2\\pi\\)",
       "This is \\(\\pi\\int_0^2(2-x)\\,dx\\): the radius was not squared before integrating."
      ],
      [
       "\\(8\\pi\\)",
       "This is a full cylinder, \\(\\pi r^2h=\\pi(4)(2)\\). The solid is a cone, one third of that cylinder."
      ],
      [
       "\\(\\frac83\\)",
       "The factor \\(\\pi\\) is missing: every cross-section is a circular disk of area \\(\\pi(2-x)^2\\)."
      ],
      [
       "\\(\\frac{8\\pi}3\\)",
       "Correct. The radius is \\(2-x\\): \\(\\pi\\int_0^2(2-x)^2\\,dx=\\frac{8\\pi}3\\), the same as the cone rule with \\(r=h=2\\)."
      ]
     ],
     "a": 3,
     "src": "Book exercise 5"
    },
    {
     "q": "Find the volume of the solid obtained by revolving the region bounded by \\(y=\\sqrt{\\sin x}\\) between \\(x=0\\) and \\(x=\\frac\\pi2\\), the y-axis, and the line \\(y=1\\) around the x-axis.",
     "o": [
      [
       "\\(\\pi\\)",
       "This is \\(\\pi\\int_0^{\\pi/2}\\sin x\\,dx\\), the region <b>under</b> the curve. The y-axis and \\(y=1\\) bound the region above it."
      ],
      [
       "\\(\\frac{\\pi^2}2\\)",
       "This is the whole cylinder of radius 1 and length \\(\\frac\\pi2\\); the part under the curve was not removed."
      ],
      [
       "\\(\\frac{\\pi^2}2-\\pi\\)",
       "Correct. The region is between the line and the curve: \\(\\pi\\int_0^{\\pi/2}(1-\\sin x)\\,dx=\\pi\\left(\\frac\\pi2-1\\right)\\)."
      ],
      [
       "\\(\\frac{\\pi^2}2+\\pi\\)",
       "This is a sign slip: the antiderivative of \\(-\\sin x\\) is \\(+\\cos x\\), not \\(-\\cos x\\)."
      ]
     ],
     "a": 2,
     "src": "Book exercise 7"
    },
    {
     "q": "An object is thrown straight upward at 19.6 m/sec, so \\(v(t)=-9.8t+19.6\\). In the first 4 seconds, the net and the total distance travelled (in metres) are",
     "o": [
      [
       "net 0, total 39.2",
       "Correct. It turns at \\(t=2\\): 19.6 up and 19.6 down. The signed parts cancel, the absolute values add to 39.2."
      ],
      [
       "net 39.2, total 0",
       "The names are swapped. The net distance is the plain integral, which is 0 because the object is back at the start."
      ],
      [
       "net 0, total 19.6",
       "19.6 m is only the way up, from 0 to 2 seconds. The way down from 2 to 4 seconds also counts."
      ],
      [
       "net 19.6, total 39.2",
       "The total is right, but at \\(t=4\\) the object is back in the hand, so the net distance is 0."
      ]
     ],
     "a": 0,
     "src": "Book example"
    },
    {
     "q": "An object has acceleration \\(a(t)=6t-4\\) and starting velocity \\(v(0)=5\\). Its velocity at \\(t=3\\) is",
     "o": [
      [
       "15",
       "This is only \\(\\int_0^3a\\,dt=27-12\\). The starting velocity 5 was not added."
      ],
      [
       "14",
       "This is \\(a(3)=18-4\\), the acceleration at that time. The velocity needs an integral."
      ],
      [
       "20",
       "Correct. Integrate the acceleration and add the starting velocity: \\(v(t)=5+\\int_0^t(6u-4)\\,du=3t^2-4t+5\\), so \\(v(3)=27-12+5=20\\)."
      ],
      [
       "19",
       "This is \\(a(3)+v(0)=14+5\\). The acceleration was put in directly instead of being integrated."
      ]
     ],
     "a": 2
    },
    {
     "q": "If the graphs of f and g cross once inside \\((a,b)\\), the area between them on \\([a,b]\\) is \\(\\left|\\int_a^b(f(x)-g(x))\\,dx\\right|\\).",
     "o": [
      [
       "True",
       "The two parts have opposite signs and partly cancel before the absolute value is taken, so the result is too small."
      ],
      [
       "False",
       "Correct. You must split at the crossing point and add the two areas. For \\(x^2\\) and \\(2-x^2\\) on \\([0,2]\\) the area is 4, but this gives \\(\\frac43\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "The area between \\(y=x^2-4\\) and the x-axis from \\(x=0\\) to \\(x=3\\) is",
     "o": [
      [
       "3",
       "\\(\\int_0^3(x^2-4)\\,dx=-3\\), and only its sign was changed. The parts below and above must be split first."
      ],
      [
       "\\(\\frac{23}3\\)",
       "Correct. The curve crosses the axis at \\(x=2\\), so split there: \\(\\int_0^2(4-x^2)\\,dx=\\frac{16}3\\) and \\(\\int_2^3(x^2-4)\\,dx=\\frac73\\), together \\(\\frac{23}3\\)."
      ],
      [
       "\\(\\frac73\\)",
       "This is only the part above the axis, from 2 to 3. The part from 0 to 2 below the axis is also area."
      ],
      [
       "\\(\\frac{16}3\\)",
       "This is only the part below the axis, from 0 to 2. The part from 2 to 3 was forgotten."
      ]
     ],
     "a": 1
    },
    {
     "q": "The volume of a solid with a hole is \\(\\pi\\int_a^b(R-r)^2\\,dx\\), where R is the outer and r the inner radius.",
     "o": [
      [
       "True",
       "\\((R-r)^2\\) is the square of the thickness of the ring, which is not the area of the ring divided by \\(\\pi\\)."
      ],
      [
       "False",
       "Correct. A ring is a big circle minus a small one, \\(\\pi R^2-\\pi r^2\\), so the integrand must be \\(R^2-r^2\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "The total area enclosed by \\(y=x\\) and \\(y=x^3\\) is",
     "o": [
      [
       "\\(\\frac12\\)",
       "Correct. They meet at \\(-1\\), 0 and 1. Each of the two equal parts is \\(\\int_0^1(x-x^3)\\,dx=\\frac14\\), so the total is \\(\\frac12\\)."
      ],
      [
       "0",
       "This is \\(\\int_{-1}^1(x-x^3)\\,dx\\): the two parts cancel because the upper curve changes at \\(x=0\\)."
      ],
      [
       "\\(\\frac14\\)",
       "This is only the part from 0 to 1. The curves also enclose an equal part from \\(-1\\) to 0."
      ],
      [
       "1",
       "This is the area between the line \\(y=x\\) and the x-axis from \\(-1\\) to 1; the cubic was not subtracted."
      ]
     ],
     "a": 0
    },
    {
     "q": "The region under \\(y=x^2+1\\) for \\(0\\le x\\le2\\) is rotated about the <b>y-axis</b>. Which integral gives the volume by shells?",
     "o": [
      [
       "\\(\\int_0^2\\pi(x^2+1)^2\\,dx\\)",
       "This is the disk method for rotation about the <b>x-axis</b>, a different solid."
      ],
      [
       "\\(\\int_0^22\\pi(x^2+1)\\,dx\\)",
       "The radius of the shell is missing: the circumference is \\(2\\pi x\\), not \\(2\\pi\\)."
      ],
      [
       "\\(\\int_0^2\\pi x^2(x^2+1)\\,dx\\)",
       "This treats every strip as a full cylinder of radius x. A shell is only the thin wall, \\(2\\pi x\\) around."
      ],
      [
       "\\(\\int_0^22\\pi x(x^2+1)\\,dx\\)",
       "Correct. The strip at x has radius x and height \\(x^2+1\\), so one shell is \\(2\\pi x(x^2+1)\\,dx\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "The area under the curve \\(y=x+1\\) and the x-axis from \\(x=0\\) to \\(x=2\\) is",
     "o": [
      [
       "2",
       "2 is only the part \\(\\int_0^2 x\\,dx\\); the area of the constant 1, which is also 2, was forgotten."
      ],
      [
       "3",
       "3 is the height of the curve at \\(x=2\\), not the area under it."
      ],
      [
       "4",
       "Correct. The curve is above the axis, so the area is the integral: \\(\\int_0^2(x+1)\\,dx=\\left[\\frac{x^2}{2}+x\\right]_0^2=2+2=4\\). (L7, area under a curve)"
      ],
      [
       "6",
       "6 is \\(2\\times 3\\), the full rectangle; the region is a trapezium with area \\(\\frac{1+3}{2}\\times 2=4\\)."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "The area under the curve \\(y=x^2\\) from \\(x=0\\) to \\(x=1\\) is",
     "o": [
      [
       "\\(\\frac12\\)",
       "\\(\\frac12\\) is the area under \\(y=x\\) from 0 to 1; the curve \\(y=x^2\\) lies below that line."
      ],
      [
       "\\(\\frac13\\)",
       "Correct. The curve is above the axis, so the area is the integral: \\(\\int_0^1x^2\\,dx=\\left[\\frac{x^3}{3}\\right]_0^1=\\frac13\\). (L7, area under a curve)"
      ],
      [
       "\\(\\frac14\\)",
       "\\(\\frac14\\) is \\(\\int_0^1x^3\\,dx\\), the area under the cubic, not the square."
      ],
      [
       "1",
       "1 is the area of the whole unit square; the region under the curve is only a part of it."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The area under the curve \\(y=x^2+x\\) between \\(x=1\\) and \\(x=3\\) is \\(\\frac{36}{3}\\).",
     "o": [
      [
       "True",
       "\\(\\frac{36}{3}=12\\), but the lecture's own solution of this example is \\(\\frac{38}{3}\\approx 12.67\\)."
      ],
      [
       "False",
       "Correct. False. The curve is above the axis, so the area is \\(\\int_1^3(x^2+x)\\,dx=\\left[\\frac{x^3}{3}+\\frac{x^2}{2}\\right]_1^3=\\frac{27}{2}-\\frac56=\\frac{38}{3}\\), not \\(\\frac{36}{3}\\). (L7, Example 2.5)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The area between curves is",
     "o": [
      [
       "\\(\\int_a^b(\\text{upper function}-\\text{lower function})\\,dx\\)",
       "Correct. Add up thin strips of height upper minus lower from a to b. (L8, Area Between Curves)"
      ],
      [
       "\\(\\int_a^b(\\text{lower function}-\\text{upper function})\\,dx\\)",
       "This gives the negative of the area, and an area can never be negative."
      ],
      [
       "\\((\\text{upper function}-\\text{lower function})\\)",
       "This is only the height of one strip; without the integral there is no area."
      ],
      [
       "\\((\\text{lower function}-\\text{upper function})\\)",
       "There is no integral, and the order is reversed, so it is a negative height."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The area between \\(y=x^2\\) and \\(y=\\sqrt x\\) is",
     "o": [
      [
       "\\(\\frac12\\)",
       "\\(\\frac12\\) is the area under \\(y=x\\) from 0 to 1, a different curve."
      ],
      [
       "\\(\\frac13\\)",
       "Correct. They meet at 0 and 1 with \\(\\sqrt x\\) on top: \\(\\int_0^1(\\sqrt x-x^2)\\,dx=\\frac23-\\frac13=\\frac13\\). (L8, REV 2 Example 1, the same question)"
      ],
      [
       "\\(\\frac25\\)",
       "The area under \\(\\sqrt x\\) is \\(\\frac23\\), and taking away \\(\\frac13\\) leaves \\(\\frac13\\), not \\(\\frac25\\)."
      ],
      [
       "\\(\\frac65\\)",
       "The region lies inside the unit square, so its area must be less than 1, and \\(\\frac65\\) is more."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "The area of the region enclosed by the graphs of \\(f(x)=3x^2\\) and the x-axis on the interval [0, 2] is",
     "o": [
      [
       "3",
       "3 is the height \\(f(1)\\), not an area; the integral up to 2 gives \\(2^3=8\\)."
      ],
      [
       "4",
       "4 is \\(2^2\\): the antiderivative of \\(3x^2\\) is \\(x^3\\), not \\(x^2\\)."
      ],
      [
       "6",
       "6 is \\(3\\times 2\\), the area under the constant 3, not under \\(3x^2\\)."
      ],
      [
       "8",
       "Correct. The curve is above the axis, so the area is the integral: \\(\\int_0^23x^2\\,dx=\\left[x^3\\right]_0^2=8\\). (L7, area under a curve)"
      ]
     ],
     "a": 3,
     "src": "Exam 2021/22, Exam 2018/19"
    },
    {
     "q": "The area enclosed the curves \\(y=x,\\ y=x^2\\) is \\(\\frac16\\)",
     "o": [
      [
       "True",
       "Correct. True. They meet at 0 and 1: \\(\\int_0^1(x-x^2)\\,dx=\\frac12-\\frac13=\\frac16\\). (L8, Area Between Curves)"
      ],
      [
       "False",
       "A student solution says false because it used \\(\\frac16\\) as a limit; the limits are the meeting points 0 and 1."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The velocity after 2 seconds of a body moving from rest with acceleration \\(a(t)=3t^2-12t+9\\) is equal to:",
     "o": [
      [
       "2",
       "Correct. \\(v(t)=t^3-6t^2+9t+c\\), from rest \\(c=0\\), so \\(v(2)=8-24+18=2\\). (L8, Distance, velocity, acceleration)"
      ],
      [
       "−2",
       "The size is right but the sign is wrong: \\(8-24+18=26-24=+2\\)."
      ],
      [
       "6",
       "6 comes from \\(3t\\) at 2; the whole acceleration must be integrated: \\(t^3-6t^2+9t\\)."
      ],
      [
       "3",
       "The value of \\(a(2)\\) is −3 and \\(v(2)\\) is 2; 3 is neither of them."
      ]
     ],
     "a": 0,
     "src": "Exam 2018/19"
    },
    {
     "q": "If a body moving with initial velocity 160 feet/sec and acceleration \\(a(t)=-32\\) feet/sec², then maximum height after t =",
     "o": [
      [
       "2",
       "At \\(t=2\\) the velocity is \\(160-64=96\\) feet/sec, so the body is still going up."
      ],
      [
       "5",
       "Correct. \\(v(t)=160-32t\\), and at the highest point \\(v=0\\), so \\(t=5\\) seconds. (L8, Distance, velocity, acceleration; it is the toy rocket of L3)"
      ],
      [
       "10",
       "At \\(t=10\\) the body is back on the ground: \\(160(10)-16(100)=0\\)."
      ],
      [
       "0",
       "At \\(t=0\\) the body is just starting, with its largest upward velocity 160."
      ],
      [
       "None of all.",
       "The right time, 5 seconds, is in the list as choice b."
      ]
     ],
     "a": 1,
     "src": "Exam 2017/18"
    },
    {
     "q": "The average value of the function \\(f(x)=2+\\sqrt x\\) over the interval \\([0,4]\\)",
     "o": [
      [
       "4",
       "4 is \\(f(4)=2+2\\), the largest value on the interval; the average must be smaller."
      ],
      [
       "\\(\\frac14\\)",
       "\\(\\frac14\\) is only the factor \\(\\frac{1}{b-a}\\); the integral itself is missing."
      ],
      [
       "\\(\\frac{40}{3}\\)",
       "\\(\\frac{40}{3}\\) is the integral before dividing by the length 4 of the interval."
      ],
      [
       "\\(\\frac{10}{3}\\)",
       "Correct. Average value \\(=\\frac{1}{b-a}\\int_a^bf(x)\\,dx\\) ‡, so \\(\\frac14\\left[2x+\\frac23x^{3/2}\\right]_0^4=\\frac14\\left(8+\\frac{16}{3}\\right)=\\frac{10}{3}\\). (The integral is from L7.)"
      ],
      [
       "None of all.",
       "The right value \\(\\frac{10}{3}\\) is in the list as choice d."
      ]
     ],
     "a": 3,
     "src": "Exam 2017/18"
    },
    {
     "q": "The arc length of the portion of the curve \\(y=5\\cosh\\left(\\frac x5\\right),\\ -5\\le x\\le 5\\)",
     "o": [
      [
       "\\((e^1-e^{-1})\\)",
       "\\(e-e^{-1}=2\\sinh 1\\approx 2.35\\); the factor 5 is missing, and the curve is at least 10 long."
      ],
      [
       "\\(5\\cosh(1)\\)",
       "\\(5\\cosh 1\\approx 7.7\\) is the height at the end \\(x=5\\), not the length."
      ],
      [
       "10",
       "10 is the straight horizontal distance; a curved cable must be longer."
      ],
      [
       "\\(10\\sinh(1)\\)",
       "Correct. \\(y'=\\sinh\\frac x5\\) and \\(1+\\sinh^2=\\cosh^2\\), so \\(s=\\int_{-5}^5\\cosh\\frac x5\\,dx=\\left[5\\sinh\\frac x5\\right]_{-5}^5=10\\sinh 1\\approx 11.75\\). (L8, Arc Length, Example 2.14 is the same kind of cable)"
      ],
      [
       "None of all.",
       "The right length \\(10\\sinh 1\\) is in the list as choice d."
      ]
     ],
     "a": 3,
     "src": "Exam 2017/18"
    }
   ]
  },
  {
   "n": 9,
   "title": "Methods of Integration",
   "notes": [
    {
     "h": "Which method do I use? The decision table",
     "pts": [
      "Lecture 7 gave the table of basic integrals. This lecture is for integrals that are <b>not</b> in the table. There are four methods: <b>substitution</b>, <b>completing the square</b>, <b>integration by parts</b> and <b>partial fractions</b>. Each one changes the integral into one that is in the table.",
      "<b>Ask the questions in the order of the table</b> and stop at the first \"yes\". Substitution comes early because it is the shortest.",
      "<b>Two integrals that look the same.</b> In the first, the derivative of the power \\(x^2\\) is \\(2x\\), and x is there: substitution. In the second, the power is only x, so the extra x is not a derivative of anything inside: by parts.\\[\\int xe^{x^2}dx=\\frac12e^{x^2}+c\\]\\[\\int xe^x\\,dx=xe^x-e^x+c\\]",
      "<b>Three fractions with a quadratic bottom.</b> (1) \\(\\int\\frac{2x+4}{x^2+4x+5}\\,dx\\): the top is the derivative of the bottom, so it is \\(\\ln(x^2+4x+5)+c\\). (2) \\(\\int\\frac{1}{x^2+4x+5}\\,dx\\): the bottom has no real factors, so complete the square. (3) \\(\\int\\frac{5x-3}{x^2-2x-3}\\,dx\\): the bottom is \\((x+1)(x-3)\\), so use partial fractions.",
      "<b>Does the quadratic factor?</b> For \\(x^2+px+q\\) compute \\(p^2-4q\\). Negative: no real roots, complete the square. Positive: two factors, partial fractions. Zero: it is a perfect square \\((x+\\frac p2)^2\\), use the power rule. ‡",
      "<b>Always check at the end:</b> differentiate your answer. If you get the integrand back, the answer is right. This check finds a lost minus or a lost \\(\\frac1a\\)."
     ],
     "table": [
      [
       "Question, in this order",
       "If yes, use",
       "Example"
      ],
      [
       "Is it in the table of Lecture 7, or can algebra (open, split, identity) put it there?",
       "The table",
       "\\(\\int\\frac{x^2+1}{x}\\,dx\\)"
      ],
      [
       "Is it a table function of \\(ax+b\\)?",
       "Table result, divided by a",
       "\\(\\int(5x-4)^6dx\\)"
      ],
      [
       "Is there an inner function whose derivative is also there (a number may be missing)?",
       "Substitution, u = inner function",
       "\\(\\int\\frac{x^3}{x^4+1}\\,dx\\)"
      ],
      [
       "Is it a number over a quadratic that has no real factors?",
       "Complete the square, then \\(\\tan^{-1}\\)",
       "\\(\\int\\frac{1}{x^2+4x+5}\\,dx\\)"
      ],
      [
       "Is it polynomial over polynomial, and the bottom factors?",
       "Partial fractions",
       "\\(\\int\\frac{5x-3}{x^2-2x-3}\\,dx\\)"
      ],
      [
       "Is it a product of two different kinds, or \\(\\ln x\\) or an inverse function alone?",
       "By parts",
       "\\(\\int x\\ln x\\,dx\\)"
      ]
     ],
     "fig": [
      "ca-method"
     ],
     "figAt": {
      "ca-method": 1
     },
     "figH": {
      "ca-method": "Ask in order, stop at the first yes"
     }
    },
    {
     "h": "The law of substitution, and integrals of the form f(ax+b)",
     "pts": [
      "<b>Where the law comes from.</b> Let \\(\\int f(x)\\,dx=G(x)\\). Differentiate both sides: \\(\\frac{dG(x)}{dx}=f(x)\\). Now put \\(x=x(u)\\). By the chain rule:\\[f(x)=\\frac{dG(u)}{du}\\cdot\\frac{du}{dx}\\]\\[\\frac{dG(u)}{du}=f(u)\\cdot\\frac{dx}{du}\\]",
      "<b>The law of substitution.</b> Integrate with respect to the new variable u. Here \\(f(u)\\) means \\(f(x(u))\\), the function written with u.\\[\\int f(x)\\,dx=\\int f(u)\\,[x'(u)]\\,du\\]In words: replace x by u everywhere, <b>and replace dx by</b> \\(\\frac{dx}{du}\\,du\\).",
      "<b>The method in five steps.</b> (1) Choose u = the inner function (in a bracket, under a root, in a power, or in the bottom). (2) Differentiate: \\(du=u'\\,dx\\). (3) Replace everything: no x may stay. (4) Integrate in u with the table. (5) Go back to x and write \\(+c\\).",
      "<b>(1) Integrals of the form \\(\\int f(ax+b)\\,dx\\).</b> We are very often required to integrate functions like those in the standard list, but where x is replaced by a <b>linear function</b> of x.",
      "<b>The lecture's example \\(\\int(5x-4)^6dx\\).</b> It is very much like \\(\\int x^6dx\\), except that x is replaced by \\((5x-4)\\). Let \\(z=5x-4\\). Then \\(\\frac{dz}{dx}=5\\), so \\(\\frac{dx}{dz}=\\frac15\\).\\[\\int z^6\\,dx=\\int z^6\\left(\\frac15\\right)dz\\]\\[=\\frac15\\cdot\\frac{z^7}{7}+c=\\frac{(5x-4)^7}{35}+c\\]",
      "<b>The rule from it.</b> When x is replaced by \\(ax+b\\), the standard result still applies with \\(ax+b\\) in the place of x, <b>so long as we divide by the coefficient of x</b>. With F the antiderivative of f:\\[\\int f(ax+b)\\,dx=\\frac1aF(ax+b)+c\\]",
      "<b>Example 1.</b> Calculate \\(\\int\\frac{1}{(8-3x)^2}\\,dx\\). Let \\(u=8-3x\\), so \\(\\frac{du}{dx}=-3\\) and \\(dx=-\\frac13\\,du\\).\\[=\\int\\frac{1}{u^2}\\left(-\\frac13\\right)du=-\\frac13\\int u^{-2}\\,du\\]The slides stop here. Finish it:\\[=-\\frac13\\cdot\\frac{u^{-1}}{-1}+c=\\frac{1}{3u}+c\\]\\[=\\frac{1}{3(8-3x)}+c\\]",
      "<b>Warning.</b> \"Divide by the derivative of the inside\" works only when the inside is <b>linear</b>, because a is a number. \\(\\int(x^2+1)^6dx\\) is <b>not</b> \\(\\frac{(x^2+1)^7}{7\\cdot2x}\\): you cannot divide by a variable. Here you would open the bracket."
     ],
     "table": [
      [
       "Integral",
       "Result"
      ],
      [
       "\\(\\int(ax+b)^n\\,dx,\\ n\\ne-1\\)",
       "\\(\\frac{(ax+b)^{n+1}}{a(n+1)}+c\\)"
      ],
      [
       "\\(\\int\\frac{1}{ax+b}\\,dx\\)",
       "\\(\\frac1a\\ln|ax+b|+c\\)"
      ],
      [
       "\\(\\int e^{ax+b}\\,dx\\)",
       "\\(\\frac1ae^{ax+b}+c\\)"
      ],
      [
       "\\(\\int\\sin(ax+b)\\,dx\\)",
       "\\(-\\frac1a\\cos(ax+b)+c\\)"
      ],
      [
       "\\(\\int\\cos(ax+b)\\,dx\\)",
       "\\(\\frac1a\\sin(ax+b)+c\\)"
      ],
      [
       "\\(\\int\\sec^2(ax+b)\\,dx\\)",
       "\\(\\frac1a\\tan(ax+b)+c\\)"
      ]
     ],
     "fig": [
      "ca-squeeze"
     ],
     "figAt": {
      "ca-squeeze": 5
     },
     "figH": {
      "ca-squeeze": "Why we divide by a: the arch gets narrower"
     }
    },
    {
     "h": "Substitution when the derivative is there: Examples 2, 4 and 5",
     "pts": [
      "<b>The key idea.</b> Look for a function u whose derivative is a factor of the integrand. If only a number is missing, fix the number. There are three common shapes; all of them come from \\(u=f(x)\\):\\[\\int f'f^n\\,dx=\\frac{f^{n+1}}{n+1}+c,\\ n\\ne-1\\]\\[\\int\\frac{f'}{f}\\,dx=\\ln|f|+c\\]\\[\\int f'e^f\\,dx=e^f+c\\]",
      "<b>Example 2.</b> Calculate \\(I=\\int\\frac{\\cos\\sqrt x}{2\\sqrt x}\\,dx\\). Let \\(u=\\sqrt x\\). Then \\(\\frac{du}{dx}=\\frac{1}{2\\sqrt x}\\), so \\(du=\\frac{1}{2\\sqrt x}\\,dx\\), and this is exactly what is there.\\[I=\\int\\cos u\\,du=\\sin u+c\\]\\[=\\sin\\sqrt x+c\\]",
      "<b>Example 4</b> (the slides have no Example 3). Evaluate \\(\\int\\frac{x^3}{x^4+1}\\,dx\\). Let \\(u=x^4+1\\). Then \\(\\frac{du}{dx}=4x^3\\), so \\(x^3\\,dx=\\frac{du}{4}\\).\\[I=\\frac14\\int\\frac{du}{u}=\\frac14\\ln u+c\\]\\[=\\frac14\\ln(x^4+1)+c\\]No absolute value is needed: \\(x^4+1\\) is always positive.",
      "<b>Example 5.</b> Evaluate \\(\\int\\frac{dx}{x\\ln x}\\). Let \\(u=\\ln x\\), so \\(du=\\frac1x\\,dx\\).\\[\\int\\frac{1}{x\\ln x}\\,dx=\\int\\frac1u\\,du=\\ln|u|+c\\]\\[=\\ln|\\ln x|+c\\]",
      "<b>A bracket with a big power in the bottom.</b> Move it up as a negative power, then add 1 to the power. For \\(\\int\\frac{x}{(x^2+9)^4}\\,dx\\) let \\(u=x^2+9\\), \\(x\\,dx=\\frac12\\,du\\):\\[\\frac12\\int u^{-4}\\,du=\\frac12\\cdot\\frac{u^{-3}}{-3}+c\\]\\[=-\\frac{1}{6(x^2+9)^3}+c\\]It is <b>not</b> a logarithm: \\(\\ln\\) comes only when the power of the bottom is 1.",
      "<b>An odd power of cos or sin.</b> Keep one factor for du and change the rest with \\(\\sin^2x+\\cos^2x=1\\). With \\(u=\\cos x\\), \\(du=-\\sin x\\,dx\\):\\[\\int\\sin^3x\\,dx=\\int(1-\\cos^2x)\\sin x\\,dx\\]\\[=-\\int(1-u^2)\\,du\\]\\[=-\\cos x+\\frac{\\cos^3x}{3}+c\\]For \\(\\cos^3x\\) do the same with \\(u=\\sin x\\): the result is \\(\\sin x-\\frac{\\sin^3x}{3}+c\\). The lectures do not solve this type, but it came in Exam 2023/24. ‡",
      "<b>When an x stays.</b> Write it with u. In \\(\\int x\\sqrt{x+1}\\,dx\\) let \\(u=x+1\\), so \\(x=u-1\\) and \\(dx=du\\):\\[\\int(u-1)u^{1/2}\\,du=\\int(u^{3/2}-u^{1/2})\\,du\\]\\[=\\frac25(x+1)^{5/2}-\\frac23(x+1)^{3/2}+c\\] ‡",
      "<b>Common mistakes.</b> (1) Writing \\(du\\) without the number, for example \\(u=x^4+1\\) and \\(du=x^3dx\\). (2) Leaving x and u together in one integral. (3) Forgetting to return to x. (4) Losing the minus when \\(u'\\) is negative, as in \\(8-3x\\) or \\(\\cos x\\).",
      "<b>The course book's form of the law</b> (edition 2023/2024). If \\(u=g(x)\\) is differentiable, its range is an interval I, and f is continuous on I, then\\[\\int f(g(x))\\,g'(x)\\,dx=\\int f(u)\\,du\\]It is the chain rule read backwards. <b>Book Example 1:</b> \\(\\int\\sec^2(5x+1)\\cdot5\\,dx\\). Let \\(u=5x+1\\), \\(du=5\\,dx\\), and the 5 is already there:\\[=\\int\\sec^2u\\,du=\\tan u+c\\]\\[=\\tan(5x+1)+c\\]"
     ],
     "fig": [
      "ca-usub"
     ],
     "figAt": {
      "ca-usub": 3
     },
     "figH": {
      "ca-usub": "Substitution in five lines"
     }
    },
    {
     "h": "Sheet 4, substitution: all 18 solved",
     "pts": [
      "The sheet's letters jump (a to f, j to o, s to x). The table gives u, du and the answer of every item. The points show the full steps of the harder ones. Cover the last two columns and solve it yourself first.",
      "<b>d)</b> A root and a power together. \\(\\sqrt{(5-2x)^3}=(5-2x)^{3/2}\\), so with \\(u=5-2x\\), \\(dx=-\\frac12\\,du\\):\\[3\\int u^{-3/2}\\left(-\\frac12\\right)du\\]\\[=-\\frac32\\cdot\\frac{u^{-1/2}}{-1/2}+c=3u^{-1/2}+c\\]\\[=\\frac{3}{\\sqrt{5-2x}}+c\\]",
      "<b>f)</b> \\(u=1-6x\\), \\(dx=-\\frac16\\,du\\):\\[5\\int u^{-1/3}\\left(-\\frac16\\right)du=-\\frac56\\cdot\\frac{u^{2/3}}{2/3}+c\\]\\[=-\\frac54\\sqrt[3]{(1-6x)^2}+c\\]",
      "<b>k)</b> \\(u=x^4+4\\), \\(x^3\\,dx=\\frac14\\,du\\):\\[\\frac34\\int u^{-1/3}\\,du=\\frac34\\cdot\\frac32u^{2/3}+c\\]\\[=\\frac98\\sqrt[3]{(x^4+4)^2}+c\\]",
      "<b>l)</b> Write cot as a fraction; the top is the derivative of the bottom except for 5.\\[\\int\\frac{\\cos(5x+9)}{\\sin(5x+9)}\\,dx=\\frac15\\int\\frac{du}{u}\\]\\[=\\frac15\\ln|\\sin(5x+9)|+c\\]",
      "<b>m)</b> The trick is \\(4^x=(2^x)^2\\). Let \\(u=2^x\\), so \\(du=2^x\\ln2\\,dx\\):\\[\\int\\frac{2^x}{1+(2^x)^2}\\,dx=\\frac{1}{\\ln2}\\int\\frac{du}{1+u^2}\\]\\[=\\frac{\\tan^{-1}(2^x)}{\\ln2}+c\\]",
      "<b>s)</b> The trick is \\(x^6=(x^3)^2\\). Let \\(u=x^3\\), so \\(x^2\\,dx=\\frac13\\,du\\):\\[\\frac13\\int\\frac{du}{\\sqrt{1-u^2}}=\\frac13\\sin^{-1}(x^3)+c\\]If you take \\(u=1-x^6\\) you need \\(x^5\\), which is not there.",
      "<b>t)</b> \\(u=\\cos^2x\\) gives \\(du=-2\\cos x\\sin x\\,dx=-\\sin2x\\,dx\\):\\[-\\int e^u\\,du=-e^{\\cos^2x}+c\\]",
      "<b>u)</b> The derivative of \\(\\ln3x\\) is \\(\\frac{3}{3x}=\\frac1x\\), not \\(\\frac{1}{3x}\\):\\[\\int u^{-1/3}\\,du=\\frac32u^{2/3}+c\\]\\[=\\frac32\\sqrt[3]{(\\ln3x)^2}+c\\]",
      "<b>v)</b> \\(\\sqrt[3]{\\sin^2x}=(\\sin x)^{2/3}\\), so it goes up as the power \\(-\\frac23\\):\\[\\int u^{-2/3}\\,du=3u^{1/3}+c=3\\sqrt[3]{\\sin x}+c\\]"
     ],
     "table": [
      [
       "Item",
       "Integral",
       "u and du",
       "Answer (add c)"
      ],
      [
       "a",
       "\\(\\int\\sqrt{5+2x}\\,dx\\)",
       "\\(u=5+2x,\\ du=2\\,dx\\)",
       "\\(\\frac13(5+2x)^{3/2}\\)"
      ],
      [
       "b",
       "\\(\\int x(3x^2-4)^5dx\\)",
       "\\(u=3x^2-4,\\ du=6x\\,dx\\)",
       "\\(\\frac{(3x^2-4)^6}{36}\\)"
      ],
      [
       "c",
       "\\(\\int\\frac{\\ln^2x}{x}\\,dx\\)",
       "\\(u=\\ln x,\\ du=\\frac1x\\,dx\\)",
       "\\(\\frac{\\ln^3x}{3}\\)"
      ],
      [
       "d",
       "\\(\\int\\frac{3}{\\sqrt{(5-2x)^3}}\\,dx\\)",
       "\\(u=5-2x,\\ du=-2\\,dx\\)",
       "\\(\\frac{3}{\\sqrt{5-2x}}\\)"
      ],
      [
       "e",
       "\\(\\int\\frac{1}{x^2}\\cos\\frac1x\\,dx\\)",
       "\\(u=\\frac1x,\\ du=-\\frac{1}{x^2}\\,dx\\)",
       "\\(-\\sin\\frac1x\\)"
      ],
      [
       "f",
       "\\(\\int\\frac{5}{\\sqrt[3]{1-6x}}\\,dx\\)",
       "\\(u=1-6x,\\ du=-6\\,dx\\)",
       "\\(-\\frac54(1-6x)^{2/3}\\)"
      ],
      [
       "j",
       "\\(\\int\\frac{x}{x^2+1}\\,dx\\)",
       "\\(u=x^2+1,\\ du=2x\\,dx\\)",
       "\\(\\frac12\\ln(x^2+1)\\)"
      ],
      [
       "k",
       "\\(\\int\\frac{3x^3}{\\sqrt[3]{x^4+4}}\\,dx\\)",
       "\\(u=x^4+4,\\ du=4x^3\\,dx\\)",
       "\\(\\frac98(x^4+4)^{2/3}\\)"
      ],
      [
       "l",
       "\\(\\int\\cot(5x+9)\\,dx\\)",
       "\\(u=\\sin(5x+9),\\ du=5\\cos(5x+9)\\,dx\\)",
       "\\(\\frac15\\ln|\\sin(5x+9)|\\)"
      ],
      [
       "m",
       "\\(\\int\\frac{2^x}{1+4^x}\\,dx\\)",
       "\\(u=2^x,\\ du=2^x\\ln2\\,dx\\)",
       "\\(\\frac{\\tan^{-1}(2^x)}{\\ln2}\\)"
      ],
      [
       "n",
       "\\(\\int\\frac{e^{1/x}}{x^2}\\,dx\\)",
       "\\(u=\\frac1x,\\ du=-\\frac{1}{x^2}\\,dx\\)",
       "\\(-e^{1/x}\\)"
      ],
      [
       "o",
       "\\(\\int\\frac{\\sqrt{1+\\ln x}}{x}\\,dx\\)",
       "\\(u=1+\\ln x,\\ du=\\frac1x\\,dx\\)",
       "\\(\\frac23(1+\\ln x)^{3/2}\\)"
      ],
      [
       "s",
       "\\(\\int\\frac{x^2}{\\sqrt{1-x^6}}\\,dx\\)",
       "\\(u=x^3,\\ du=3x^2\\,dx\\)",
       "\\(\\frac13\\sin^{-1}(x^3)\\)"
      ],
      [
       "t",
       "\\(\\int e^{\\cos^2x}\\sin2x\\,dx\\)",
       "\\(u=\\cos^2x,\\ du=-\\sin2x\\,dx\\)",
       "\\(-e^{\\cos^2x}\\)"
      ],
      [
       "u",
       "\\(\\int\\frac{1}{x\\sqrt[3]{\\ln3x}}\\,dx\\)",
       "\\(u=\\ln3x,\\ du=\\frac1x\\,dx\\)",
       "\\(\\frac32(\\ln3x)^{2/3}\\)"
      ],
      [
       "v",
       "\\(\\int\\frac{\\cos x}{\\sqrt[3]{\\sin^2x}}\\,dx\\)",
       "\\(u=\\sin x,\\ du=\\cos x\\,dx\\)",
       "\\(3\\sqrt[3]{\\sin x}\\)"
      ],
      [
       "w",
       "\\(\\int\\sin7x\\,dx\\)",
       "\\(u=7x,\\ du=7\\,dx\\)",
       "\\(-\\frac17\\cos7x\\)"
      ],
      [
       "x",
       "\\(\\int3x^4e^{-x^5+2}\\,dx\\)",
       "\\(u=-x^5+2,\\ du=-5x^4\\,dx\\)",
       "\\(-\\frac35e^{-x^5+2}\\)"
      ]
     ]
    },
    {
     "h": "Completing the square",
     "pts": [
      "<b>The target of this method</b> is to convert the integration problem to the shape of an inverse trigonometric function or an inverse hyperbolic function. Use it when the bottom is a quadratic with an x term and no real factors.",
      "<b>How to complete the square.</b> Take <b>half</b> the number beside x, put it in the bracket, and subtract its square.\\[x^2+ax+b=\\left(x+\\frac a2\\right)^2+b-\\left(\\frac a2\\right)^2\\]",
      "<b>The section's general form.</b> With \\(w^2=c-a^2\\) (it must be positive), the answer comes from formula 16 of Lecture 7. Here \\(c_1\\) is the constant of integration.\\[x^2\\pm2ax+c=(x\\pm a)^2+w^2\\]\\[\\int\\frac{r\\,dx}{(x\\pm a)^2+w^2}=\\frac rw\\tan^{-1}\\left(\\frac{x\\pm a}{w}\\right)+c_1\\]",
      "<b>Ex 1.</b> Half of 10 is 5, and \\(5^2=25\\):\\[x^2+10x+3=(x+5)^2+3-25\\]\\[=(x+5)^2-22\\]Here the number is <b>negative</b>, so this quadratic does have real roots and it does not give \\(\\tan^{-1}\\).",
      "<b>Ex 2.</b> \\(\\int\\frac{4}{x^2+2x+5}\\,dx\\). Square: \\((x+1)^2+5-1=(x+1)^2+4\\), so \\(w=2\\).\\[4\\int\\frac{1}{(x+1)^2+4}\\,dx=\\frac44\\int\\frac{dx}{1+\\left(\\frac{x+1}{2}\\right)^2}\\]\\[=2\\int\\frac{\\frac12}{1+\\left(\\frac{x+1}{2}\\right)^2}\\,dx\\]\\[=2\\tan^{-1}\\left(\\frac{x+1}{2}\\right)+c\\]The short way: \\(\\frac rw=\\frac42=2\\).",
      "<b>Ex 3.</b> \\(\\int\\frac{1}{x^2+4x+5}\\,dx\\). Here \\(w=1\\), so nothing stands in front.\\[\\int\\frac{1}{(x+2)^2+5-4}\\,dx=\\int\\frac{1}{(x+2)^2+1}\\,dx\\]\\[=\\tan^{-1}(x+2)+c\\]",
      "<b>Section a.</b> \\(x^2+6x+25=(x+3)^2-9+25=(x+3)^2+16\\), so \\(w=4\\):\\[\\int\\frac{4\\,dx}{x^2+6x+25}=4\\cdot\\frac14\\tan^{-1}\\left(\\frac{x+3}{4}\\right)+c\\]\\[=\\tan^{-1}\\left(\\frac{x+3}{4}\\right)+c\\]",
      "<b>Section b.</b> A minus stays in the bracket: \\(x^2-4x+29=(x-2)^2-4+29=(x-2)^2+25\\), so \\(w=5\\):\\[\\int\\frac{dx}{x^2-4x+29}=\\frac15\\tan^{-1}\\left(\\frac{x-2}{5}\\right)+c\\]",
      "<b>Under a root with \\(-x^2\\).</b> Take the minus out first, then the form is \\(\\sin^{-1}\\) (formula 14). <b>Book Example 3</b> (substitution): \\(\\int\\frac{1}{\\sqrt{8x-x^2}}\\,dx\\).\\[8x-x^2=-(x^2-8x)\\]\\[=-\\left((x-4)^2-4^2\\right)=4^2-(x-4)^2\\]With \\(u=x-4\\), \\(du=dx\\):\\[\\int\\frac{du}{\\sqrt{4^2-u^2}}=\\sin^{-1}\\left(\\frac{x-4}{4}\\right)+c\\]The same way, \\(5+4x-x^2=9-(x-2)^2\\), so \\(\\int\\frac{dx}{\\sqrt{5+4x-x^2}}=\\sin^{-1}\\left(\\frac{x-2}{3}\\right)+c\\).",
      "<b>An x on the top.</b> First make the derivative of the bottom, then complete the square for the number that is left. The derivative of \\(x^2+4x+5\\) is \\(2x+4\\), and \\(2x+3=(2x+4)-1\\):\\[\\int\\frac{2x+3}{x^2+4x+5}\\,dx\\]\\[=\\ln(x^2+4x+5)-\\tan^{-1}(x+2)+c\\] ‡"
     ],
     "fig": [
      "ca-square"
     ],
     "figAt": {
      "ca-square": 2
     },
     "figH": {
      "ca-square": "Completing the square with a real square"
     }
    },
    {
     "h": "Integration by parts: the formula and how to choose u (ILATE)",
     "pts": [
      "<b>When.</b> The integrand is a <b>product</b> \\(f(x)\\cdot h(x)\\) of two different kinds of function, and substitution does not work. The sheet calls it the \"Per Partes\" formula.",
      "<b>The formula.</b> Call one part u and the rest \\(dv\\). Differentiate u, integrate \\(dv\\), then:\\[\\int u\\,dv=uv-\\int v\\,du\\]",
      "<b>Where it comes from (course book).</b> It is the product rule read backwards:\\[\\frac{d}{dx}(uv)=u\\frac{dv}{dx}+v\\frac{du}{dx}\\]Integrate both sides with respect to x. On the left you get back \\(uv\\):\\[uv=\\int u\\frac{dv}{dx}\\,dx+\\int v\\frac{du}{dx}\\,dx\\]Rearrange the terms, and this is the formula. The new integral should be <b>easier</b> than the original one.",
      "<b>The section's drawing.</b> Write u and dv on one line, du and v under them. The slanted arrow from u to v is the first term \\(uv\\). The arrow back from v to du carries \\(-\\int\\): it is the term \\(-\\int v\\,du\\), which you still have to solve.",
      "<b>How to choose u: ILATE.</b> The kind that comes <b>first</b> in this list is u; the other part, with dx, is dv. (1) <b>I</b>nverse functions. (2) <b>L</b>ogarithm, \\(\\ln\\). (3) <b>A</b>lgebraic: 1 or \\(x^n\\). (4) <b>T</b>rigonometric: sin or cos. (5) <b>E</b>xponential, \\(e^x\\).",
      "<b>Section example a:</b> \\(\\int x\\ln x\\,dx\\). L comes before A, so \\(u=\\ln x\\) and \\(dv=x\\,dx\\). Then \\(du=\\frac1x\\,dx\\) and \\(v=\\frac{x^2}{2}\\).\\[=\\frac{x^2}{2}\\ln x-\\int\\frac{x^2}{2}\\cdot\\frac1x\\,dx\\]\\[=\\frac{x^2}{2}\\ln x-\\frac12\\int x\\,dx\\]\\[=\\frac{x^2}{2}\\ln x-\\frac{x^2}{4}+c\\]",
      "<b>Section example b:</b> \\(\\int\\ln x\\,dx\\). There is no second function, so take \\(dv=1\\,dx\\) and \\(v=x\\).\\[=x\\ln x-\\int x\\cdot\\frac1x\\,dx\\]\\[=x\\ln x-x+c\\]",
      "<b>Section example:</b> \\(\\int\\tan^{-1}x\\,dx\\). Again \\(dv=1\\,dx\\): \\(u=\\tan^{-1}x\\), \\(du=\\frac{1}{1+x^2}\\,dx\\), \\(v=x\\).\\[=x\\tan^{-1}x-\\frac12\\int\\frac{2x}{1+x^2}\\,dx\\]\\[=x\\tan^{-1}x-\\frac12\\ln(1+x^2)+c\\]",
      "<b>Section assignment 1:</b> \\(\\int\\sin^{-1}x\\,dx\\). \\(u=\\sin^{-1}x\\), \\(du=\\frac{1}{\\sqrt{1-x^2}}\\,dx\\), \\(v=x\\). For the second integral put \\(t=1-x^2\\), \\(x\\,dx=-\\frac12\\,dt\\).\\[=x\\sin^{-1}x-\\int\\frac{x}{\\sqrt{1-x^2}}\\,dx\\]\\[=x\\sin^{-1}x+\\sqrt{1-x^2}+c\\]",
      "<b>What if you choose wrong?</b> In \\(\\int xe^x\\,dx\\), taking \\(u=e^x\\) gives \\(\\frac{x^2}{2}e^x-\\int\\frac{x^2}{2}e^x\\,dx\\). The new integral is <b>harder</b> than the first. That is the sign to go back and swap u and dv."
     ],
     "table": [
      [
       "Board table: y",
       "y'"
      ],
      [
       "\\(x^n\\)",
       "\\(nx^{n-1}\\)"
      ],
      [
       "\\(\\ln x\\)",
       "\\(\\frac1x\\)"
      ],
      [
       "\\(e^{ax}\\)",
       "\\(ae^{ax}\\)"
      ],
      [
       "\\(\\sin^{-1}x\\)",
       "\\(\\frac{1}{\\sqrt{1-x^2}}\\)"
      ],
      [
       "\\(\\tan^{-1}x\\)",
       "\\(\\frac{1}{1+x^2}\\)"
      ],
      [
       "\\(\\sin ax\\)",
       "\\(a\\cos ax\\)"
      ],
      [
       "\\(\\cos ax\\)",
       "\\(-a\\sin ax\\)"
      ],
      [
       "\\(\\cos^{-1}x\\)",
       "\\(\\frac{-1}{\\sqrt{1-x^2}}\\)"
      ]
     ],
     "fig": [
      "ca-ilate"
     ],
     "figAt": {
      "ca-ilate": 5
     },
     "figH": {
      "ca-ilate": "ILATE picks u, two arrows write the answer"
     }
    },
    {
     "h": "The tabular way, for a power of x with sin, cos or e",
     "pts": [
      "<b>When (the section calls it a special case).</b> The integral is \\(x^n\\) times \\(\\sin ax\\), \\(\\cos ax\\) or \\(e^{ax}\\), with n a <b>positive integer</b> 1, 2, 3, 4, 5, ... Then \\(u=x^n\\) becomes 0 after enough derivatives, so repeated by parts can be written as a table. Any polynomial works in the same way.",
      "<b>The three integrals you need</b> for the right column:\\[\\int e^{ax}dx=\\frac1ae^{ax}+c\\]\\[\\int\\sin ax\\,dx=-\\frac1a\\cos ax+c\\]\\[\\int\\cos ax\\,dx=\\frac1a\\sin ax+c\\]",
      "<b>The steps.</b> (1) Left column: differentiate u again and again until 0. (2) Right column: integrate dv the same number of times. (3) Multiply along the slanted arrows: each line of the left column with the <b>next</b> line of the right column. (4) The signs go \\(+,-,+,-,\\dots\\) and start with \\(+\\). (5) Add, and write \\(+c\\).",
      "<b>Section example:</b> \\(\\int x^2e^{2x}\\,dx\\). The table above shows the two columns. Multiply along the arrows:\\[=x^2\\cdot\\frac12e^{2x}-2x\\cdot\\frac14e^{2x}\\]\\[\\quad+2\\cdot\\frac18e^{2x}+c\\]\\[=\\frac12x^2e^{2x}-\\frac12xe^{2x}+\\frac14e^{2x}+c\\]",
      "<b>Section assignment 3:</b> \\(\\int x^3\\cos2x\\,dx\\). Left: \\(x^3,\\ 3x^2,\\ 6x,\\ 6,\\ 0\\). Right, after \\(\\cos2x\\): \\(\\frac12\\sin2x,\\ -\\frac14\\cos2x,\\ -\\frac18\\sin2x,\\ \\frac{1}{16}\\cos2x\\).\\[=\\frac12x^3\\sin2x+\\frac34x^2\\cos2x\\]\\[\\quad-\\frac34x\\sin2x-\\frac38\\cos2x+c\\]Watch the signs: \\(-3x^2\\cdot\\left(-\\frac14\\cos2x\\right)\\) is plus.",
      "<b>When it does not work.</b> \\(x^2\\ln x\\) cannot use this table: \\(\\ln x\\) is u, and its derivatives never reach 0. Use the ordinary formula there.",
      "<b>Book Example 3:</b> \\(\\int x^3e^x\\,dx\\). The book does by parts again and again: \\(u=x^3\\), then \\(u=x^2\\), then \\(u=x\\).\\[=x^3e^x-3\\int x^2e^x\\,dx\\]\\[=x^3e^x-3x^2e^x+6\\int xe^x\\,dx\\]\\[=x^3e^x-3x^2e^x+6(xe^x-e^x)+c\\]\\[=(x^3-3x^2+6x-6)e^x+c\\]The table gives the same: \\(x^3,\\ 3x^2,\\ 6x,\\ 6,\\ 0\\) with signs \\(+,-,+,-\\). (The book's last line prints \\(6[x^2e^x-e^x]\\); it must be \\(6[xe^x-e^x]\\). ‡)",
      "<b>Book exercise (printed without a solution):</b> \\(\\int x^2e^{3x}\\,dx\\). Left: \\(x^2,\\ 2x,\\ 2,\\ 0\\). Right after \\(e^{3x}\\): \\(\\frac13e^{3x},\\ \\frac19e^{3x},\\ \\frac{1}{27}e^{3x}\\).\\[=\\frac13x^2e^{3x}-\\frac29xe^{3x}+\\frac{2}{27}e^{3x}+c\\]",
      "<b>Book Example 5:</b> \\(\\int x^2\\sin x\\,dx\\). First \\(u=x^2\\), \\(v=-\\cos x\\); then \\(u=x\\), \\(v=\\sin x\\).\\[=-x^2\\cos x+2\\int x\\cos x\\,dx\\]\\[\\int x\\cos x\\,dx=x\\sin x+\\cos x\\]\\[=-x^2\\cos x+2x\\sin x+2\\cos x+c\\]"
     ],
     "table": [
      [
       "Sign",
       "Differentiate u",
       "Integrate dv"
      ],
      [
       "+",
       "\\(x^2\\)",
       "\\(e^{2x}\\)"
      ],
      [
       "-",
       "\\(2x\\)",
       "\\(\\frac12e^{2x}\\)"
      ],
      [
       "+",
       "\\(2\\)",
       "\\(\\frac14e^{2x}\\)"
      ],
      [
       "stop",
       "\\(0\\)",
       "\\(\\frac18e^{2x}\\)"
      ]
     ],
     "fig": [
      "ca-tabular"
     ],
     "figAt": {
      "ca-tabular": 3
     },
     "figH": {
      "ca-tabular": "The tabular way, arrow by arrow"
     }
    },
    {
     "h": "By parts twice and the integral comes back: e^x cos x",
     "pts": [
      "<b>Marked \"VIP\" on the section board.</b> For \\(e^{ax}\\) times sin or cos, no derivative ever becomes 0. Do by parts <b>twice</b>, the first integral I appears again, then solve for I as in an equation.",
      "<b>First time.</b> \\(I=\\int e^x\\cos x\\,dx\\). T comes before E: \\(u=\\cos x\\), \\(dv=e^x\\,dx\\), \\(du=-\\sin x\\,dx\\), \\(v=e^x\\).\\[I=e^x\\cos x-\\int-e^x\\sin x\\,dx\\]\\[I=e^x\\cos x+\\int e^x\\sin x\\,dx\\]",
      "<b>Second time.</b> \\(u=\\sin x\\), \\(dv=e^x\\,dx\\), \\(du=\\cos x\\,dx\\), \\(v=e^x\\).\\[I=e^x\\cos x+\\left[e^x\\sin x-\\int e^x\\cos x\\,dx\\right]\\]\\[I=e^x\\cos x+e^x\\sin x-I\\]",
      "<b>Solve for I.</b> Move \\(-I\\) to the left:\\[2I=e^x\\cos x+e^x\\sin x\\]\\[I=\\frac{e^x\\cos x+e^x\\sin x}{2}+c\\]",
      "<b>Section assignment 4:</b> \\(I=\\int e^x\\sin x\\,dx\\). Same way: first \\(u=\\sin x\\), then \\(u=\\cos x\\).\\[I=e^x\\sin x-\\int e^x\\cos x\\,dx\\]\\[I=e^x\\sin x-e^x\\cos x-I\\]\\[I=\\frac{e^x(\\sin x-\\cos x)}{2}+c\\]",
      "<b>The one rule here.</b> Keep the same kind for u both times (trig both times). If you change to \\(u=e^x\\) in the second step, you go back to where you started and get \\(I=I\\).",
      "<b>Section assignment 2:</b> \\(\\int(\\ln x)^2\\,dx\\). It also needs by parts twice, but it ends normally. Board hint: \\(u=(\\ln x)^2\\), \\(dv=1\\,dx\\). Then \\(du=\\frac{2\\ln x}{x}\\,dx\\), \\(v=x\\).\\[=x(\\ln x)^2-2\\int\\ln x\\,dx\\]\\[=x(\\ln x)^2-2(x\\ln x-x)+c\\]\\[=x(\\ln x)^2-2x\\ln x+2x+c\\]"
     ],
     "fig": [
      "ca-loop"
     ],
     "figAt": {
      "ca-loop": 3
     },
     "figH": {
      "ca-loop": "The integral that comes back"
     }
    },
    {
     "h": "Sheet 4, by parts: the 13 that need one step",
     "pts": [
      "The sheet has 21 items (a to g, j to p, s to y). These 13 finish after one use of the formula. The table gives u, v and the answer; the points show the ones with a trap.",
      "<b>a)</b> \\(u=x\\), \\(v=-\\cos x\\). Two minus signs make a plus:\\[-x\\cos x-\\int(-\\cos x)\\,dx\\]\\[=-x\\cos x+\\sin x+c\\]",
      "<b>d)</b> \\(\\int2^xdx=\\frac{2^x}{\\ln2}\\), so \\(v=\\frac{2^x}{\\ln2}\\); and \\(du=-dx\\):\\[\\frac{(1-x)2^x}{\\ln2}+\\frac{1}{\\ln2}\\int2^x\\,dx\\]\\[=\\frac{(1-x)2^x}{\\ln2}+\\frac{2^x}{(\\ln2)^2}+c\\]",
      "<b>j)</b> \\(dv=x^{-2}dx\\), so \\(v=-\\frac1x\\):\\[-\\frac{\\ln x}{x}+\\int\\frac{1}{x^2}\\,dx\\]\\[=-\\frac{\\ln x}{x}-\\frac1x+c\\]Compare with \\(\\int\\frac{\\ln x}{x}\\,dx\\), which is substitution: there \\(\\frac1x\\) is the derivative of \\(\\ln x\\).",
      "<b>m)</b> \\(dv=3x^{-1/2}dx\\), so \\(v=6\\sqrt x\\):\\[6\\sqrt x\\ln x-\\int\\frac{6\\sqrt x}{x}\\,dx\\]\\[=6\\sqrt x\\ln x-6\\int x^{-1/2}\\,dx\\]\\[=6\\sqrt x\\ln x-12\\sqrt x+c\\]",
      "<b>o)</b> \\(v=\\frac23x^{3/2}\\), and \\(x^{3/2}\\cdot\\frac1x=x^{1/2}\\):\\[\\frac23x^{3/2}\\ln x-\\frac23\\int x^{1/2}\\,dx\\]\\[=\\frac23x^{3/2}\\ln x-\\frac49x^{3/2}+c\\]",
      "<b>v)</b> \\(u=2x-5\\), \\(v=-\\frac13\\cos3x\\), \\(du=2\\,dx\\):\\[-\\frac{(2x-5)\\cos3x}{3}+\\frac23\\int\\cos3x\\,dx\\]\\[=-\\frac{(2x-5)\\cos3x}{3}+\\frac29\\sin3x+c\\]",
      "<b>x)</b> Dividing by \\(\\frac13\\) is multiplying by 3: \\(v=3\\sin\\frac x3\\).\\[3(3x+5)\\sin\\frac x3-9\\int\\sin\\frac x3\\,dx\\]\\[=3(3x+5)\\sin\\frac x3+27\\cos\\frac x3+c\\]"
     ],
     "table": [
      [
       "Item",
       "Integral",
       "u",
       "v",
       "Answer (add c)"
      ],
      [
       "a",
       "\\(\\int x\\sin x\\,dx\\)",
       "\\(x\\)",
       "\\(-\\cos x\\)",
       "\\(-x\\cos x+\\sin x\\)"
      ],
      [
       "b",
       "\\(\\int x^2\\ln x\\,dx\\)",
       "\\(\\ln x\\)",
       "\\(\\frac{x^3}{3}\\)",
       "\\(\\frac{x^3}{3}\\ln x-\\frac{x^3}{9}\\)"
      ],
      [
       "c",
       "\\(\\int xe^x\\,dx\\)",
       "\\(x\\)",
       "\\(e^x\\)",
       "\\(xe^x-e^x\\)"
      ],
      [
       "d",
       "\\(\\int(1-x)2^x\\,dx\\)",
       "\\(1-x\\)",
       "\\(\\frac{2^x}{\\ln2}\\)",
       "\\(\\frac{(1-x)2^x}{\\ln2}+\\frac{2^x}{(\\ln2)^2}\\)"
      ],
      [
       "f",
       "\\(\\int3^x\\times5x\\,dx\\)",
       "\\(5x\\)",
       "\\(\\frac{3^x}{\\ln3}\\)",
       "\\(\\frac{5x\\,3^x}{\\ln3}-\\frac{5\\cdot3^x}{(\\ln3)^2}\\)"
      ],
      [
       "g",
       "\\(\\int\\ln x\\,dx\\)",
       "\\(\\ln x\\)",
       "\\(x\\)",
       "\\(x\\ln x-x\\)"
      ],
      [
       "j",
       "\\(\\int\\frac{\\ln x}{x^2}\\,dx\\)",
       "\\(\\ln x\\)",
       "\\(-\\frac1x\\)",
       "\\(-\\frac{\\ln x}{x}-\\frac1x\\)"
      ],
      [
       "l",
       "\\(\\int xe^{2x}\\,dx\\)",
       "\\(x\\)",
       "\\(\\frac12e^{2x}\\)",
       "\\(\\frac12xe^{2x}-\\frac14e^{2x}\\)"
      ],
      [
       "m",
       "\\(\\int\\frac{3\\ln x}{\\sqrt x}\\,dx\\)",
       "\\(\\ln x\\)",
       "\\(6\\sqrt x\\)",
       "\\(6\\sqrt x\\ln x-12\\sqrt x\\)"
      ],
      [
       "o",
       "\\(\\int\\sqrt x\\ln x\\,dx\\)",
       "\\(\\ln x\\)",
       "\\(\\frac23x^{3/2}\\)",
       "\\(\\frac23x^{3/2}\\ln x-\\frac49x^{3/2}\\)"
      ],
      [
       "p",
       "\\(\\int(2x+1)e^x\\,dx\\)",
       "\\(2x+1\\)",
       "\\(e^x\\)",
       "\\((2x-1)e^x\\)"
      ],
      [
       "v",
       "\\(\\int(2x-5)\\sin3x\\,dx\\)",
       "\\(2x-5\\)",
       "\\(-\\frac13\\cos3x\\)",
       "\\(-\\frac{(2x-5)\\cos3x}{3}+\\frac29\\sin3x\\)"
      ],
      [
       "x",
       "\\(\\int(3x+5)\\cos\\frac x3\\,dx\\)",
       "\\(3x+5\\)",
       "\\(3\\sin\\frac x3\\)",
       "\\(3(3x+5)\\sin\\frac x3+27\\cos\\frac x3\\)"
      ]
     ]
    },
    {
     "h": "Sheet 4, by parts: the 8 longer ones (two steps, or an inverse function)",
     "pts": [
      "<b>e)</b> \\(\\int x^2e^x\\,dx\\). Tabular: left \\(x^2,2x,2,0\\); right \\(e^x\\) every time.\\[=x^2e^x-2xe^x+2e^x+c\\]\\[=(x^2-2x+2)e^x+c\\]",
      "<b>k)</b> \\(\\int(x^2+2x-3)e^{-x}dx\\). Left: \\(x^2+2x-3,\\ 2x+2,\\ 2,\\ 0\\). Right after \\(e^{-x}\\): \\(-e^{-x},\\ e^{-x},\\ -e^{-x}\\). With the signs \\(+,-,+\\) every term gets a minus in front:\\[-(x^2+2x-3)e^{-x}-(2x+2)e^{-x}-2e^{-x}\\]\\[=-(x^2+4x+1)e^{-x}+c\\]",
      "<b>w)</b> \\(\\int(4x-x^2)5^x\\,dx\\). Left: \\(4x-x^2,\\ 4-2x,\\ -2,\\ 0\\). Each integration of \\(5^x\\) divides by \\(\\ln5\\) once more.\\[=\\frac{(4x-x^2)5^x}{\\ln5}-\\frac{(4-2x)5^x}{(\\ln5)^2}\\]\\[\\quad-\\frac{2\\cdot5^x}{(\\ln5)^3}+c\\]",
      "<b>y)</b> \\(\\int(x^2+6x-7)\\cos x\\,dx\\). Left: \\(x^2+6x-7,\\ 2x+6,\\ 2,\\ 0\\). Right after \\(\\cos x\\): \\(\\sin x,\\ -\\cos x,\\ -\\sin x\\).\\[(x^2+6x-7)\\sin x+(2x+6)\\cos x-2\\sin x\\]\\[=(x^2+6x-9)\\sin x+(2x+6)\\cos x+c\\]",
      "<b>t)</b> \\(\\int2\\ln^2x\\,dx\\) is twice section assignment 2. \\(u=\\ln^2x\\), \\(v=2x\\), \\(du=\\frac{2\\ln x}{x}\\,dx\\).\\[=2x\\ln^2x-4\\int\\ln x\\,dx\\]\\[=2x\\ln^2x-4x\\ln x+4x+c\\]",
      "<b>u)</b> \\(\\int2x\\arctan x\\,dx\\). \\(u=\\arctan x\\), \\(v=x^2\\). In the new integral add and subtract 1 on the top: \\(\\frac{x^2}{1+x^2}=1-\\frac{1}{1+x^2}\\).\\[=x^2\\arctan x-\\int\\frac{x^2}{1+x^2}\\,dx\\]\\[=x^2\\arctan x-x+\\arctan x+c\\]",
      "<b>n)</b> \\(\\int x\\operatorname{arccot}x\\,dx\\). The derivative of arccot has a <b>minus</b>: \\(du=-\\frac{1}{1+x^2}\\,dx\\), and \\(v=\\frac{x^2}{2}\\).\\[=\\frac{x^2}{2}\\operatorname{arccot}x+\\frac12\\int\\frac{x^2}{1+x^2}\\,dx\\]\\[=\\frac{x^2}{2}\\operatorname{arccot}x+\\frac x2-\\frac12\\arctan x+c\\]",
      "<b>s)</b> \\(\\int12x^3\\arctan x\\,dx\\). \\(u=\\arctan x\\), \\(v=3x^4\\). Divide: \\(\\frac{x^4}{1+x^2}=x^2-1+\\frac{1}{1+x^2}\\).\\[=3x^4\\arctan x-3\\int\\frac{x^4}{1+x^2}\\,dx\\]\\[=3x^4\\arctan x-x^3+3x-3\\arctan x+c\\]",
      "<b>The pattern in n, s, u.</b> An inverse function is always u. After the formula you get a fraction whose top is not smaller in degree than its bottom: divide first, then integrate.",
      "<b>Book Example 6:</b> \\(\\int x\\tan^{-1}x\\,dx\\), the same idea as u). \\(u=\\tan^{-1}x\\), \\(v=\\frac{x^2}{2}\\).\\[=\\frac{x^2}{2}\\tan^{-1}x-\\frac12\\int\\frac{x^2}{1+x^2}\\,dx\\]\\[=\\frac{x^2}{2}\\tan^{-1}x-\\frac12\\int\\frac{1+x^2-1}{1+x^2}\\,dx\\]\\[=\\frac12\\left[x^2\\tan^{-1}x-x+\\tan^{-1}x\\right]+c\\]"
     ]
    },
    {
     "h": "Partial fractions: the method, and distinct linear factors",
     "pts": [
      "<b>The idea.</b> A <b>rational function</b> is a quotient of polynomials. We write it as a sum of simpler fractions, called <b>partial fractions</b>, which are easily integrated. The lecture's opening example:\\[\\frac{5x-3}{x^2-2x-3}=\\frac{2}{x+1}+\\frac{3}{x-3}\\]\\[\\int\\frac{5x-3}{x^2-2x-3}\\,dx\\]\\[=2\\ln|x+1|+3\\ln|x-3|+c\\]",
      "<b>How to find 2 and 3.</b> Factor the bottom and write A and B. They are called <b>undetermined coefficients</b> until suitable values for them have been found.\\[\\frac{5x-3}{x^2-2x-3}=\\frac{A}{x+1}+\\frac{B}{x-3}\\]Clear the fractions and regroup in powers of x:\\[5x-3=A(x-3)+B(x+1)\\]\\[=(A+B)x-3A+B\\]",
      "<b>Way 1, equate coefficients (the lecture).</b> This is an identity in x if and only if the coefficients of like powers of x on the two sides are equal:\\[A+B=5,\\quad-3A+B=-3\\]Subtract: \\(4A=8\\), so \\(A=2\\) and \\(B=3\\).",
      "<b>Way 2, put a value of x (the section).</b> Choose the x that makes one bracket zero. In \\(5x-3=A(x-3)+B(x+1)\\): at \\(x=3\\), \\(12=4B\\), so \\(B=3\\); at \\(x=-1\\), \\(-8=-4A\\), so \\(A=2\\).",
      "<b>Two conditions before you start</b> (general description of the method). (1) The degree of the top f(x) must be <b>less than</b> the degree of the bottom g(x): the fraction must be <b>proper</b>. If it is not, divide f(x) by g(x) and work with the remainder term. (2) We must know the <b>factors</b> of g(x). In theory every polynomial with real coefficients is a product of real linear and real quadratic factors; in practice they may be hard to find.",
      "<b>The four steps in the lecture's box.</b> (1) For each linear factor \\((x-r)^m\\) assign m fractions with numbers on the top. (2) For each <b>irreducible</b> quadratic factor \\((x^2+px+q)^n\\) (it has no real roots) assign n fractions with \\(Bx+C\\) on the top. (3) Set the original fraction equal to the sum of all these, clear the fractions, and arrange the terms in decreasing powers of x. (4) Equate the coefficients of corresponding powers of x and solve the equations.",
      "<b>Section example 1 (also book Example 2).</b> \\(\\int\\frac{x+1}{x^2-3x+2}\\,dx\\), bottom \\((x-1)(x-2)\\).\\[x+1=A(x-2)+B(x-1)\\]At \\(x=1\\): \\(2=-A\\), so \\(A=-2\\). At \\(x=2\\): \\(3=B\\).\\[=-2\\ln|x-1|+3\\ln|x-2|+c\\]",
      "<b>Section example 2 (also book Example 1, solved there by both ways).</b> \\(\\int\\frac{x+1}{x^3+x^2-6x}\\,dx\\). Take x out first: \\(x(x^2+x-6)=x(x-2)(x+3)\\).\\[x+1=A(x-2)(x+3)\\]\\[\\quad+Bx(x+3)+Cx(x-2)\\]At \\(x=0\\): \\(1=-6A\\), \\(A=-\\frac16\\). At \\(x=2\\): \\(3=10B\\), \\(B=\\frac{3}{10}\\). At \\(x=-3\\): \\(-2=15C\\), \\(C=-\\frac{2}{15}\\).\\[-\\frac16\\ln|x|+\\frac{3}{10}\\ln|x-2|\\]\\[\\quad-\\frac{2}{15}\\ln|x+3|+c\\]",
      "<b>Lecture Example 1.</b> \\(\\int\\frac{x^2+4x+1}{(x-1)(x+1)(x+3)}\\,dx\\) with A over \\(x-1\\), B over \\(x+1\\), C over \\(x+3\\). Clearing gives:\\[(A+B+C)x^2+(4A+2B)x\\]\\[\\quad+(3A-3B-C)\\]Equate with \\(x^2+4x+1\\):\\[A+B+C=1\\]\\[4A+2B=4\\]\\[3A-3B-C=1\\]The solution is \\(A=\\frac34\\), \\(B=\\frac12\\), \\(C=-\\frac14\\).\\[\\frac34\\ln|x-1|+\\frac12\\ln|x+1|\\]\\[\\quad-\\frac14\\ln|x+3|+K\\]The lecture writes K for the constant of integration, to avoid confusion with the coefficient C."
     ]
    },
    {
     "h": "Partial fractions: repeated factors, quadratic factors, and the cover-up method",
     "pts": [
      "<b>The table</b> shows what to write for each kind of factor in the bottom. The number of unknown letters always equals the degree of the bottom.",
      "<b>Lecture Example 2, a repeated linear factor.</b> \\(\\int\\frac{6x+7}{(x+2)^2}\\,dx\\).\\[\\frac{6x+7}{(x+2)^2}=\\frac{A}{x+2}+\\frac{B}{(x+2)^2}\\]Multiply both sides by \\((x+2)^2\\):\\[6x+7=A(x+2)+B\\]\\[=Ax+(2A+B)\\]So \\(A=6\\), and \\(12+B=7\\) gives \\(B=-5\\).\\[=6\\int\\frac{dx}{x+2}-5\\int(x+2)^{-2}dx\\]\\[=6\\ln|x+2|+5(x+2)^{-1}+c\\]",
      "<b>Why +5 at the end?</b> \\(\\int(x+2)^{-2}dx=\\frac{(x+2)^{-1}}{-1}\\), so \\(-5\\) becomes \\(+5\\). Only the first power gives ln; the second power gives a fraction.",
      "<b>Lecture Example 5, a repeated quadratic factor.</b> \\(\\int\\frac{dx}{x(x^2+1)^2}\\).\\[\\frac Ax+\\frac{Bx+C}{x^2+1}+\\frac{Dx+E}{(x^2+1)^2}\\]Multiply by \\(x(x^2+1)^2\\):\\[1=A(x^2+1)^2+(Bx+C)x(x^2+1)\\]\\[\\quad+(Dx+E)x\\]\\[=(A+B)x^4+Cx^3\\]\\[\\quad+(2A+B+D)x^2+(C+E)x+A\\]The left side is only the number 1, so:\\[A+B=0,\\ C=0,\\ 2A+B+D=0\\]\\[C+E=0,\\ A=1\\]This gives \\(A=1,\\ B=-1,\\ C=0,\\ D=-1,\\ E=0\\).",
      "<b>Example 5, the integration.</b> Use \\(u=x^2+1\\), \\(du=2x\\,dx\\) in the last two parts.\\[\\int\\frac{dx}{x}-\\int\\frac{x\\,dx}{x^2+1}-\\int\\frac{x\\,dx}{(x^2+1)^2}\\]\\[=\\ln|x|-\\frac12\\ln(x^2+1)+\\frac{1}{2(x^2+1)}+K\\]\\[=\\ln\\frac{|x|}{\\sqrt{x^2+1}}+\\frac{1}{2(x^2+1)}+K\\]",
      "<b>The Heaviside \"cover-up\" method for linear factors.</b> A quick way, only when the fraction is proper and the bottom is a product of n <b>distinct</b> linear factors, each to the <b>first power</b>. To find the number over \\(x-r\\): cover \\(x-r\\) in the original fraction and evaluate the rest at \\(x=r\\).",
      "<b>Lecture Example 6.</b> \\(\\frac{x^2+1}{(x-1)(x-2)(x-3)}=\\frac{A}{x-1}+\\frac{B}{x-2}+\\frac{C}{x-3}\\).\\[A=\\frac{1^2+1}{(1-2)(1-3)}=\\frac{2}{(-1)(-2)}=1\\]\\[B=\\frac{2^2+1}{(2-1)(2-3)}=\\frac{5}{(1)(-1)}=-5\\]\\[C=\\frac{3^2+1}{(3-1)(3-2)}=\\frac{10}{(2)(1)}=5\\]So the integral is \\(\\ln|x-1|-5\\ln|x-2|+5\\ln|x-3|+c\\).",
      "<b>Why cover-up works.</b> Multiply both sides by \\(x-1\\): the left loses that factor, and the right is \\(A+\\frac{B(x-1)}{x-2}+\\frac{C(x-1)}{x-3}\\). At \\(x=1\\) the last two terms are 0, so only A stays.",
      "<b>An improper fraction: divide first</b> (the slides mention this case but do not show its example, so this one is added ‡). In \\(\\frac{2x^3-4x^2-x-3}{x^2-2x-3}\\) the top has the bigger degree. Long division gives \\(2x\\) with remainder \\(5x-3\\):\\[\\int\\left(2x+\\frac{5x-3}{x^2-2x-3}\\right)dx\\]\\[=x^2+2\\ln|x+1|+3\\ln|x-3|+c\\]",
      "<b>Book Example 3, factor by grouping first.</b> \\(\\int\\frac{3x+5}{x^3-x^2-x+1}\\,dx\\).\\[x^3-x^2-x+1=x^2(x-1)-(x-1)\\]\\[=(x-1)(x^2-1)=(x-1)^2(x+1)\\]\\[\\frac{A}{x+1}+\\frac{B}{x-1}+\\frac{C}{(x-1)^2}\\]Clear the fractions and compare:\\[A+B=0,\\ -2A+C=3,\\ A-B+C=5\\]\\[A=\\frac12,\\ B=-\\frac12,\\ C=4\\]\\[=\\frac12\\ln|x+1|-\\frac12\\ln|x-1|-\\frac{4}{x-1}+c\\]",
      "<b>Book Example 4, the same factor three times.</b> \\(\\int\\frac{x^2+1}{(x+2)^3}\\,dx\\). (In some lines the book prints \\((x+1)^3\\); the question and the working are with \\((x+2)^3\\). ‡)\\[x^2+1=A(x+2)^2+B(x+2)+C\\]At \\(x=-2\\): \\(C=5\\). No other zero is left, so compare: \\(x^2\\) gives \\(A=1\\), and x gives \\(0=4A+B\\), so \\(B=-4\\).\\[\\int\\left(\\frac{1}{x+2}-\\frac{4}{(x+2)^2}+\\frac{5}{(x+2)^3}\\right)dx\\]\\[=\\ln|x+2|+\\frac{4}{x+2}-\\frac{5}{2(x+2)^2}+c\\]",
      "<b>Book Example 5, one simple factor and one repeated.</b> \\(\\int\\frac{x}{(x-1)(x+1)^2}\\,dx\\).\\[\\frac{A}{x-1}+\\frac{B_1}{x+1}+\\frac{B_2}{(x+1)^2}\\]\\[x=A(x+1)^2+B_1(x-1)(x+1)+B_2(x-1)\\]\\[A+B_1=0,\\ 2A+B_2=1,\\ A-B_1-B_2=0\\]\\[A=\\frac14,\\ B_1=-\\frac14,\\ B_2=\\frac12\\]\\[=\\frac14\\ln|x-1|-\\frac14\\ln|x+1|-\\frac{1}{2(x+1)}+c\\]"
     ],
     "table": [
      [
       "Factor in the bottom",
       "What to write"
      ],
      [
       "\\(x-r\\)",
       "\\(\\frac{A}{x-r}\\)"
      ],
      [
       "\\((x-r)^2\\)",
       "\\(\\frac{A_1}{x-r}+\\frac{A_2}{(x-r)^2}\\)"
      ],
      [
       "\\((x-r)^m\\)",
       "\\(\\frac{A_1}{x-r}+\\dots+\\frac{A_m}{(x-r)^m}\\)"
      ],
      [
       "\\(x^2+px+q\\), no real roots",
       "\\(\\frac{Bx+C}{x^2+px+q}\\)"
      ],
      [
       "\\((x^2+px+q)^n\\), no real roots",
       "\\(\\frac{B_1x+C_1}{x^2+px+q}+\\dots+\\frac{B_nx+C_n}{(x^2+px+q)^n}\\)"
      ]
     ],
     "fig": [
      "ca-forms",
      "ca-cover"
     ],
     "figAt": {
      "ca-forms": 0,
      "ca-cover": 7
     },
     "figH": {
      "ca-forms": "What to write for each factor",
      "ca-cover": "Cover a factor, read its number"
     }
    },
    {
     "h": "Definite integrals with these methods: Sheet 3, l to q",
     "pts": [
      "<b>Substitution with limits.</b> When you change x to u, <b>change the limits too</b>: put the old limits in \\(u(x)\\). Then you never return to x. The other correct way is to return to x and use the old limits. Never mix the two.",
      "<b>By parts with limits:</b>\\[\\int_a^bu\\,dv=\\Big[uv\\Big]_a^b-\\int_a^bv\\,du\\]",
      "<b>l)</b> \\(\\int_0^2xe^{1-x^2}dx\\). \\(u=1-x^2\\), \\(x\\,dx=-\\frac12\\,du\\). Limits: \\(x=0\\) gives 1, \\(x=2\\) gives \\(-3\\).\\[-\\frac12\\int_1^{-3}e^u\\,du=-\\frac12\\left(e^{-3}-e\\right)\\]\\[=\\frac12\\left(e-e^{-3}\\right)\\approx1.334\\]",
      "<b>m)</b> \\(\\int_0^\\pi x\\cos2x\\,dx\\). By parts: \\(u=x\\), \\(v=\\frac12\\sin2x\\).\\[\\left[\\frac x2\\sin2x+\\frac14\\cos2x\\right]_0^\\pi\\]\\[=\\left(0+\\frac14\\right)-\\left(0+\\frac14\\right)=0\\]Zero is a correct answer: the positive and negative parts cancel.",
      "<b>n)</b> \\(\\int_{-4}^{-3}\\frac{1}{x^2-4}\\,dx\\). Partial fractions by cover-up: \\(\\frac{1}{(x-2)(x+2)}=\\frac{1/4}{x-2}-\\frac{1/4}{x+2}\\).\\[\\frac14\\Big[\\ln\\left|\\frac{x-2}{x+2}\\right|\\Big]_{-4}^{-3}\\]\\[=\\frac14\\left(\\ln5-\\ln3\\right)=\\frac14\\ln\\frac53\\approx0.128\\]The absolute value is necessary here, because x is negative.",
      "<b>o)</b> \\(\\int_0^1\\frac{2\\sqrt x}{1+x}\\,dx\\). \\(u=\\sqrt x\\), so \\(x=u^2\\) and \\(dx=2u\\,du\\). Limits stay 0 and 1.\\[\\int_0^1\\frac{4u^2}{1+u^2}\\,du=4\\int_0^1\\left(1-\\frac{1}{1+u^2}\\right)du\\]\\[=4\\Big[u-\\tan^{-1}u\\Big]_0^1=4-\\pi\\approx0.858\\]",
      "<b>p)</b> \\(\\int_1^2\\frac{1}{x\\sqrt{1-\\ln^2x}}\\,dx\\). \\(u=\\ln x\\), \\(du=\\frac1x\\,dx\\). Limits: \\(\\ln1=0\\) and \\(\\ln2\\).\\[\\int_0^{\\ln2}\\frac{du}{\\sqrt{1-u^2}}=\\sin^{-1}(\\ln2)\\approx0.766\\]",
      "<b>q)</b> \\(\\int_{\\pi/4}^{\\pi/3}\\frac{1}{\\cos^2x}\\,dx\\) is in the table: \\(\\frac{1}{\\cos^2x}=\\sec^2x\\).\\[\\Big[\\tan x\\Big]_{\\pi/4}^{\\pi/3}=\\sqrt3-1\\approx0.732\\]",
      "<b>Calculator reminder.</b> Angles in calculus are in <b>radians</b>. \\(\\sin^{-1}(\\ln2)=0.766\\) in radian mode; in degree mode you would get 43.9, which is wrong here.",
      "<b>Book Example 2 (substitution with limits).</b> \\(\\int_3^5\\frac{2x-3}{\\sqrt{x^2-3x+1}}\\,dx\\). \\(u=x^2-3x+1\\), and \\(du=(2x-3)\\,dx\\) is exactly the top. Limits: \\(x=3\\) gives 1, \\(x=5\\) gives 11.\\[\\int_1^{11}u^{-1/2}\\,du=\\Big[2u^{1/2}\\Big]_1^{11}\\]\\[=2\\left(\\sqrt{11}-1\\right)\\approx4.633\\]The book adds: returning to x and using the old limits gives the same answer."
     ],
     "fig": [
      "ca-newlimits"
     ],
     "figAt": {
      "ca-newlimits": 2
     },
     "figH": {
      "ca-newlimits": "New limits, same area"
     }
    },
    {
     "h": "Definite integrals with these methods: Sheet 3, u to z",
     "pts": [
      "<b>u)</b> \\(\\int_0^\\pi\\sin x\\cos^2x\\,dx\\). \\(u=\\cos x\\), \\(du=-\\sin x\\,dx\\). Limits: \\(\\cos0=1\\), \\(\\cos\\pi=-1\\).\\[-\\int_1^{-1}u^2\\,du=\\int_{-1}^1u^2\\,du\\]\\[=\\Big[\\frac{u^3}{3}\\Big]_{-1}^1=\\frac23\\]Swapping the limits changes the sign, so the minus disappears.",
      "<b>v)</b> \\(\\int_0^1xe^{-x}dx\\). By parts: \\(u=x\\), \\(v=-e^{-x}\\).\\[\\Big[-xe^{-x}-e^{-x}\\Big]_0^1\\]\\[=\\left(-\\frac1e-\\frac1e\\right)-(0-1)\\]\\[=1-\\frac2e\\approx0.264\\]The lower limit does not give 0 here: \\(-e^0=-1\\).",
      "<b>y)</b> \\(\\int_0^1\\arctan x\\,dx\\). Use the section's result.\\[\\Big[x\\arctan x-\\frac12\\ln(1+x^2)\\Big]_0^1\\]\\[=\\frac\\pi4-\\frac12\\ln2\\approx0.439\\]",
      "<b>x)</b> \\(\\int_{\\pi/4}^{\\pi/2}\\frac{x}{\\sin^2x}\\,dx\\). By parts: \\(u=x\\), \\(dv=\\csc^2x\\,dx\\), \\(v=-\\cot x\\), and \\(\\int\\cot x\\,dx=\\ln|\\sin x|\\).\\[\\Big[-x\\cot x+\\ln|\\sin x|\\Big]_{\\pi/4}^{\\pi/2}\\]At \\(\\frac\\pi2\\): \\(0+\\ln1=0\\). At \\(\\frac\\pi4\\): \\(-\\frac\\pi4+\\ln\\frac{1}{\\sqrt2}=-\\frac\\pi4-\\frac12\\ln2\\).\\[=\\frac\\pi4+\\frac12\\ln2\\approx1.132\\]",
      "<b>z)</b> \\(I=\\int_0^{\\pi/2}e^{2x}\\cos x\\,dx\\). The integral comes back. Keep trig as u: \\(v=\\frac12e^{2x}\\). Work without limits first.\\[I=\\frac12e^{2x}\\cos x+\\frac12\\int e^{2x}\\sin x\\,dx\\]\\[I=\\frac12e^{2x}\\cos x+\\frac14e^{2x}\\sin x-\\frac14I\\]\\[\\frac54I=\\frac14e^{2x}(2\\cos x+\\sin x)\\]Now the limits:\\[\\Big[\\frac15e^{2x}(2\\cos x+\\sin x)\\Big]_0^{\\pi/2}\\]\\[=\\frac{e^\\pi-2}{5}\\approx4.228\\]",
      "<b>w) step 1.</b> \\(\\int_0^12\\sqrt{2x+x^2}\\,dx\\) is the hardest one. Complete the square: \\(2x+x^2=(x+1)^2-1\\). Put \\(u=x+1\\); the limits become 1 and 2.\\[2\\int_1^2\\sqrt{u^2-1}\\,du\\]",
      "<b>w) step 2.</b> Call \\(J=\\int\\sqrt{u^2-1}\\,du\\). By parts with the root as the first part and \\(du\\) as the second, then write \\(u^2=(u^2-1)+1\\) on the top, so J comes back:\\[J=u\\sqrt{u^2-1}-\\int\\frac{u^2}{\\sqrt{u^2-1}}\\,du\\]\\[J=u\\sqrt{u^2-1}-J-\\int\\frac{du}{\\sqrt{u^2-1}}\\]By formula 22 of Lecture 7:\\[2J=u\\sqrt{u^2-1}-\\cosh^{-1}u\\]",
      "<b>w) step 3.</b> The answer is \\(2J\\) from 1 to 2. At \\(u=1\\) both terms are 0, and \\(\\cosh^{-1}2=\\ln(2+\\sqrt3)\\) (the course book writes this integral as \\(\\ln|x+\\sqrt{x^2-a^2}|\\)).\\[=2\\sqrt3-\\cosh^{-1}2\\]\\[=2\\sqrt3-\\ln(2+\\sqrt3)\\approx2.147\\]"
     ],
     "table": [
      [
       "Item",
       "Method",
       "Value"
      ],
      [
       "l",
       "substitution",
       "\\(\\frac12(e-e^{-3})\\)"
      ],
      [
       "m",
       "by parts",
       "\\(0\\)"
      ],
      [
       "n",
       "partial fractions",
       "\\(\\frac14\\ln\\frac53\\)"
      ],
      [
       "o",
       "substitution \\(u=\\sqrt x\\)",
       "\\(4-\\pi\\)"
      ],
      [
       "p",
       "substitution \\(u=\\ln x\\)",
       "\\(\\sin^{-1}(\\ln2)\\)"
      ],
      [
       "q",
       "table",
       "\\(\\sqrt3-1\\)"
      ],
      [
       "u",
       "substitution \\(u=\\cos x\\)",
       "\\(\\frac23\\)"
      ],
      [
       "v",
       "by parts",
       "\\(1-\\frac2e\\)"
      ],
      [
       "w",
       "complete the square, then by parts",
       "\\(2\\sqrt3-\\ln(2+\\sqrt3)\\)"
      ],
      [
       "x",
       "by parts",
       "\\(\\frac\\pi4+\\frac12\\ln2\\)"
      ],
      [
       "y",
       "by parts",
       "\\(\\frac\\pi4-\\frac12\\ln2\\)"
      ],
      [
       "z",
       "by parts twice",
       "\\(\\frac{e^\\pi-2}{5}\\)"
      ]
     ]
    }
   ],
   "cards": [
    [
     "The law of substitution",
     "\\(\\int f(x)\\,dx=\\int f(u)\\,[x'(u)]\\,du\\). Replace x by u everywhere and replace dx by \\(\\frac{dx}{du}\\,du\\)."
    ],
    [
     "The five steps of substitution",
     "(1) Choose u = the inner function. (2) Find \\(du=u'\\,dx\\). (3) Replace everything, no x stays. (4) Integrate in u. (5) Return to x and add c."
    ],
    [
     "\\(\\int f(ax+b)\\,dx\\)",
     "\\(\\frac1aF(ax+b)+c\\), where F is the antiderivative of f. Divide by the coefficient of x. It works only when the inside is linear."
    ],
    [
     "\\(\\int\\frac{f'(x)}{f(x)}\\,dx\\) and \\(\\int f'(x)e^{f(x)}\\,dx\\)",
     "\\(\\ln|f(x)|+c\\) and \\(e^{f(x)}+c\\)."
    ],
    [
     "\\(\\int f'(x)\\,[f(x)]^n\\,dx\\), \\(n\\ne-1\\)",
     "\\(\\frac{[f(x)]^{n+1}}{n+1}+c\\). A bracket in the bottom is a negative power."
    ],
    [
     "\\(\\int\\cos^3x\\,dx\\) and \\(\\int\\sin^3x\\,dx\\)",
     "\\(\\sin x-\\frac{\\sin^3x}{3}+c\\) and \\(-\\cos x+\\frac{\\cos^3x}{3}+c\\). Keep one factor for du and use \\(\\sin^2x+\\cos^2x=1\\)."
    ],
    [
     "How do you complete the square in \\(x^2+ax+b\\)?",
     "\\(\\left(x+\\frac a2\\right)^2+b-\\left(\\frac a2\\right)^2\\). Half of a goes in the bracket, then subtract its square."
    ],
    [
     "What is the target of the complete the square method?",
     "To convert the integral to the shape of an inverse trigonometric function or an inverse hyperbolic function."
    ],
    [
     "\\(\\int\\frac{r}{(x\\pm a)^2+w^2}\\,dx\\)",
     "\\(\\frac rw\\tan^{-1}\\left(\\frac{x\\pm a}{w}\\right)+c\\). Here w is the square root of the number left."
    ],
    [
     "The formula of integration by parts",
     "\\(\\int u\\,dv=uv-\\int v\\,du\\)"
    ],
    [
     "What does ILATE mean?",
     "The order for choosing u: Inverse, Logarithm (ln), Algebraic (1 or \\(x^n\\)), Trigonometric (sin or cos), Exponential (\\(e^x\\)). The first kind in the list is u."
    ],
    [
     "\\(\\int\\ln x\\,dx\\)",
     "\\(x\\ln x-x+c\\). Take \\(u=\\ln x\\) and \\(dv=1\\,dx\\)."
    ],
    [
     "\\(\\int x\\ln x\\,dx\\)",
     "\\(\\frac{x^2}{2}\\ln x-\\frac{x^2}{4}+c\\)"
    ],
    [
     "\\(\\int\\tan^{-1}x\\,dx\\) and \\(\\int\\sin^{-1}x\\,dx\\)",
     "\\(x\\tan^{-1}x-\\frac12\\ln(1+x^2)+c\\) and \\(x\\sin^{-1}x+\\sqrt{1-x^2}+c\\)"
    ],
    [
     "When do you use the tabular way, and what are the signs?",
     "For \\(x^n\\) (n a positive integer) times \\(\\sin ax\\), \\(\\cos ax\\) or \\(e^{ax}\\). Differentiate u down to 0, integrate dv, multiply along the slanted arrows with signs +, -, +, ..."
    ],
    [
     "\\(\\int e^x\\cos x\\,dx\\) and \\(\\int e^x\\sin x\\,dx\\)",
     "\\(\\frac{e^x(\\cos x+\\sin x)}{2}+c\\) and \\(\\frac{e^x(\\sin x-\\cos x)}{2}+c\\). By parts twice, then solve for I."
    ],
    [
     "What are partial fractions and undetermined coefficients?",
     "Partial fractions are the simpler fractions whose sum is the rational function; their denominators are only part of the original denominator. Undetermined coefficients are the letters A, B, ... until their values are found."
    ],
    [
     "Two conditions for partial fractions",
     "(1) The degree of f(x) is less than the degree of g(x) (a proper fraction); if not, divide first. (2) We know the factors of g(x)."
    ],
    [
     "What do you write for \\((x-r)^2\\) and for an irreducible \\(x^2+px+q\\)?",
     "\\(\\frac{A}{x-r}+\\frac{B}{(x-r)^2}\\), and \\(\\frac{Bx+C}{x^2+px+q}\\)."
    ],
    [
     "What is an irreducible quadratic?",
     "A quadratic that cannot be written as the product of two linear factors with real coefficients: it has no real roots."
    ],
    [
     "The Heaviside cover-up method",
     "For a proper fraction with distinct linear factors to the first power: to find the number over \\(x-r\\), cover \\(x-r\\) and evaluate the rest at \\(x=r\\)."
    ],
    [
     "Substitution in a definite integral: what about the limits?",
     "Put the old limits in \\(u(x)\\) and do not return to x. Or return to x and use the old limits. Never mix the two."
    ],
    [
     "\\(\\int\\frac{1}{\\sqrt{8x-x^2}}\\,dx\\): what is the first step?",
     "Take the minus out and complete the square: \\(8x-x^2=4^2-(x-4)^2\\). Then it is \\(\\sin^{-1}\\left(\\frac{x-4}{4}\\right)+c\\)."
    ]
   ],
   "qa": [
    [
     "Find \\(\\int\\frac{2^x}{1+4^x}\\,dx\\) (use the substitution method).",
     "Write \\(4^x=(2^x)^2\\), then substitute.\\[u=2^x,\\quad du=2^x\\ln2\\,dx\\]\\[2^x\\,dx=\\frac{1}{\\ln2}\\,du\\]\\[\\int\\frac{2^x}{1+(2^x)^2}\\,dx=\\frac{1}{\\ln2}\\int\\frac{du}{1+u^2}\\]\\[=\\frac{\\tan^{-1}(2^x)}{\\ln2}+c\\]Check: the derivative is \\(\\frac{1}{\\ln2}\\cdot\\frac{2^x\\ln2}{1+4^x}=\\frac{2^x}{1+4^x}\\).",
     "Sheet 4"
    ],
    [
     "Find \\(\\int(x^2+2x-3)e^{-x}\\,dx\\) (use the Per Partes formula).",
     "A polynomial times an exponential: \\(u=x^2+2x-3\\), \\(dv=e^{-x}dx\\). First time, \\(du=(2x+2)\\,dx\\), \\(v=-e^{-x}\\):\\[-(x^2+2x-3)e^{-x}\\]\\[\\quad+\\int(2x+2)e^{-x}dx\\]Second time, \\(u=2x+2\\), \\(v=-e^{-x}\\):\\[\\int(2x+2)e^{-x}dx=-(2x+2)e^{-x}+\\int2e^{-x}dx\\]\\[=-(2x+2)e^{-x}-2e^{-x}\\]Add:\\[-(x^2+2x-3+2x+2+2)e^{-x}+c\\]\\[=-(x^2+4x+1)e^{-x}+c\\]",
     "Sheet 4"
    ],
    [
     "Find \\(\\int12x^3\\arctan x\\,dx\\).",
     "The inverse function is u.\\[u=\\arctan x,\\quad du=\\frac{dx}{1+x^2}\\]\\[dv=12x^3\\,dx,\\quad v=3x^4\\]\\[=3x^4\\arctan x-3\\int\\frac{x^4}{1+x^2}\\,dx\\]The top has the bigger degree, so divide:\\[\\frac{x^4}{1+x^2}=x^2-1+\\frac{1}{1+x^2}\\]\\[=3x^4\\arctan x-3\\left(\\frac{x^3}{3}-x+\\arctan x\\right)+c\\]\\[=3x^4\\arctan x-x^3+3x-3\\arctan x+c\\]",
     "Sheet 4"
    ],
    [
     "Find \\(\\int_0^{\\pi/2}e^{2x}\\cos x\\,dx\\).",
     "By parts twice, with the trigonometric function as u both times. Without limits, \\(I=\\int e^{2x}\\cos x\\,dx\\):\\[I=\\frac12e^{2x}\\cos x+\\frac12\\int e^{2x}\\sin x\\,dx\\]\\[\\int e^{2x}\\sin x\\,dx=\\frac12e^{2x}\\sin x-\\frac12I\\]\\[I=\\frac12e^{2x}\\cos x+\\frac14e^{2x}\\sin x-\\frac14I\\]\\[\\frac54I=\\frac14e^{2x}(2\\cos x+\\sin x)\\]\\[I=\\frac15e^{2x}(2\\cos x+\\sin x)\\]Limits: at \\(\\frac\\pi2\\) it is \\(\\frac{e^\\pi}{5}\\), at 0 it is \\(\\frac25\\).\\[\\frac{e^\\pi-2}{5}\\approx4.228\\]",
     "Sheet 3"
    ],
    [
     "Find \\(\\int_0^1\\frac{2\\sqrt x}{1+x}\\,dx\\).",
     "Remove the root.\\[u=\\sqrt x,\\quad x=u^2,\\quad dx=2u\\,du\\]Limits: 0 stays 0 and 1 stays 1.\\[\\int_0^1\\frac{2u\\cdot2u}{1+u^2}\\,du=4\\int_0^1\\frac{u^2}{1+u^2}\\,du\\]\\[=4\\int_0^1\\left(1-\\frac{1}{1+u^2}\\right)du\\]\\[=4\\left(1-\\frac\\pi4\\right)=4-\\pi\\approx0.858\\]",
     "Sheet 3"
    ],
    [
     "Use partial fractions to evaluate \\(\\int\\frac{x^2+4x+1}{(x-1)(x+1)(x+3)}\\,dx\\).",
     "Three distinct linear factors:\\[\\frac{A}{x-1}+\\frac{B}{x+1}+\\frac{C}{x+3}\\]Clear the fractions and equate the coefficients.\\[A+B+C=1\\]\\[4A+2B=4\\]\\[3A-3B-C=1\\]Add the first and the third: \\(4A-2B=2\\). With \\(4A+2B=4\\): \\(8A=6\\), so \\(A=\\frac34\\), \\(B=\\frac12\\), \\(C=-\\frac14\\). Cover-up gives the same: \\(A=\\frac{6}{(2)(4)}\\), \\(B=\\frac{-2}{(-2)(2)}\\), \\(C=\\frac{-2}{(-4)(-2)}\\).\\[=\\frac34\\ln|x-1|+\\frac12\\ln|x+1|\\]\\[\\quad-\\frac14\\ln|x+3|+K\\]",
     "Lecture example 1"
    ],
    [
     "Use partial fractions to evaluate \\(\\int\\frac{dx}{x(x^2+1)^2}\\).",
     "The form is\\[\\frac Ax+\\frac{Bx+C}{x^2+1}+\\frac{Dx+E}{(x^2+1)^2}\\]Multiply by \\(x(x^2+1)^2\\) and equate coefficients:\\[A+B=0,\\ C=0\\]\\[2A+B+D=0,\\ C+E=0,\\ A=1\\]So \\(A=1,\\ B=-1,\\ C=0,\\ D=-1,\\ E=0\\).\\[\\int\\left(\\frac1x-\\frac{x}{x^2+1}-\\frac{x}{(x^2+1)^2}\\right)dx\\]With \\(u=x^2+1\\), \\(du=2x\\,dx\\):\\[=\\ln|x|-\\frac12\\ln(x^2+1)+\\frac{1}{2(x^2+1)}+K\\]",
     "Lecture example 5"
    ],
    [
     "Find \\(\\int x^3\\cos(2x)\\,dx\\).",
     "Tabular way with \\(u=x^3\\). Derivatives: \\(x^3,\\ 3x^2,\\ 6x,\\ 6,\\ 0\\). Integrals of \\(\\cos2x\\): \\(\\frac12\\sin2x,\\ -\\frac14\\cos2x,\\ -\\frac18\\sin2x,\\ \\frac{1}{16}\\cos2x\\). Signs \\(+,-,+,-\\):\\[\\frac12x^3\\sin2x+\\frac34x^2\\cos2x\\]\\[\\quad-\\frac68x\\sin2x-\\frac{6}{16}\\cos2x+c\\]\\[=\\frac12x^3\\sin2x+\\frac34x^2\\cos2x\\]\\[\\quad-\\frac34x\\sin2x-\\frac38\\cos2x+c\\]",
     "Lecture: section assignment"
    ],
    [
     "For each integral say which method you use and why: (1) \\(\\int xe^{3x}\\,dx\\) (2) \\(\\int xe^{3x^2}\\,dx\\) (3) \\(\\int\\frac{1}{x^2+6x+10}\\,dx\\) (4) \\(\\int\\frac{1}{x^2+6x+8}\\,dx\\).",
     "(1) By parts: algebraic times exponential, and the derivative of \\(3x\\) is only a number. \\(\\frac13xe^{3x}-\\frac19e^{3x}+c\\). (2) Substitution: the derivative of \\(3x^2\\) is \\(6x\\), and x is there. \\(\\frac16e^{3x^2}+c\\). (3) Complete the square: no real roots, \\((x+3)^2+1\\). \\(\\tan^{-1}(x+3)+c\\). (4) Partial fractions: the bottom is \\((x+2)(x+4)\\). \\(\\frac12\\ln|x+2|-\\frac12\\ln|x+4|+c\\)."
    ],
    [
     "Evaluate the integral \\(\\int\\frac{3x+5}{x^3-x^2-x+1}\\,dx\\).",
     "Factor by grouping:\\[x^2(x-1)-(x-1)=(x-1)^2(x+1)\\]The factor \\(x-1\\) is repeated, so it takes two fractions:\\[\\frac{A}{x+1}+\\frac{B}{x-1}+\\frac{C}{(x-1)^2}\\]\\[3x+5=A(x-1)^2\\]\\[\\quad+B(x+1)(x-1)+C(x+1)\\]At \\(x=1\\): \\(8=2C\\), so \\(C=4\\). At \\(x=-1\\): \\(2=4A\\), so \\(A=\\frac12\\). The coefficient of \\(x^2\\): \\(A+B=0\\), so \\(B=-\\frac12\\).\\[=\\frac12\\ln|x+1|-\\frac12\\ln|x-1|\\]\\[\\quad-\\frac{4}{x-1}+c\\]",
     "Book example"
    ]
   ],
   "quiz": [
    {
     "q": "Find the indefinite integral of a function (use the substitution method): \\(\\int x(3x^2-4)^5\\,dx\\)",
     "o": [
      [
       "\\(\\frac{(3x^2-4)^6}{6}+c\\)",
       "The substitution was started but \\(x\\,dx=\\frac16\\,du\\) was forgotten, so the factor \\(\\frac16\\) is missing."
      ],
      [
       "\\(\\frac{(3x^2-4)^6}{36}+c\\)",
       "Correct. \\(u=3x^2-4\\), \\(x\\,dx=\\frac16\\,du\\), so \\(\\frac16\\cdot\\frac{u^6}{6}\\). The substitution gives one 6 and the power rule gives the other."
      ],
      [
       "\\(\\frac{x^2(3x^2-4)^6}{12}+c\\)",
       "This integrates x and the bracket separately and multiplies them; an integral has no product rule like that."
      ],
      [
       "\\((3x^2-4)^6+c\\)",
       "Differentiating it gives \\(36x(3x^2-4)^5\\), which is 36 times the integrand."
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "Find the indefinite integral of a function (use the substitution method): \\(\\int\\frac{1}{x^2}\\cos\\frac1x\\,dx\\)",
     "o": [
      [
       "\\(\\sin\\frac1x+c\\)",
       "The minus is lost: with \\(u=\\frac1x\\), \\(du=-\\frac{1}{x^2}\\,dx\\), so a minus must stand in front."
      ],
      [
       "\\(-\\frac1x\\sin\\frac1x+c\\)",
       "The factor \\(\\frac{1}{x^2}\\) was integrated separately and multiplied, but it is already used up inside \\(du\\)."
      ],
      [
       "\\(-\\cos\\frac1x+c\\)",
       "The integral of cos is sin, not cos; the derivative of this option contains \\(\\sin\\frac1x\\)."
      ],
      [
       "\\(-\\sin\\frac1x+c\\)",
       "Correct. \\(u=\\frac1x\\) and \\(\\frac{1}{x^2}\\,dx=-du\\), so the integral is \\(-\\int\\cos u\\,du\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet 4"
    },
    {
     "q": "Find the indefinite integral of a function (use the substitution method): \\(\\int\\cot(5x+9)\\,dx\\)",
     "o": [
      [
       "\\(\\frac15\\ln|\\sin(5x+9)|+c\\)",
       "Correct. \\(\\cot=\\frac{\\cos}{\\sin}\\), and the top is \\(\\frac15\\) of the derivative of \\(\\sin(5x+9)\\)."
      ],
      [
       "\\(-\\frac15\\csc^2(5x+9)+c\\)",
       "This goes the wrong way: \\(-\\csc^2\\) is the <b>derivative</b> of cot, not its integral."
      ],
      [
       "\\(\\frac15\\ln|\\cos(5x+9)|+c\\)",
       "cos on the inside belongs to the integral of tan (with a minus); for cot the bottom of the fraction is sin."
      ],
      [
       "\\(5\\ln|\\sin(5x+9)|+c\\)",
       "It multiplies by 5 instead of dividing by the coefficient of x; its derivative is \\(25\\cot(5x+9)\\)."
      ]
     ],
     "a": 0,
     "src": "Sheet 4"
    },
    {
     "q": "Find the indefinite integral of a function (use the substitution method): \\(\\int\\frac{1}{x\\sqrt[3]{\\ln3x}}\\,dx\\)",
     "o": [
      [
       "\\(\\frac12\\sqrt[3]{(\\ln3x)^2}+c\\)",
       "This divides by the 3 inside \\(\\ln3x\\), but the derivative of \\(\\ln3x\\) is already \\(\\frac1x\\), so there is nothing to divide by."
      ],
      [
       "\\(\\ln|\\ln3x|+c\\)",
       "That is the integral when \\(\\ln3x\\) has power 1 in the bottom; here the power is \\(\\frac13\\)."
      ],
      [
       "\\(\\frac32\\sqrt[3]{(\\ln3x)^2}+c\\)",
       "Correct. \\(u=\\ln3x\\), \\(du=\\frac1x\\,dx\\), and \\(\\int u^{-1/3}du=\\frac32u^{2/3}\\). The root in the bottom is the power minus one third."
      ],
      [
       "\\(\\frac34\\sqrt[3]{(\\ln3x)^4}+c\\)",
       "The root is in the bottom, so the power is \\(-\\frac13\\); this option integrated \\(u^{+1/3}\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 4"
    },
    {
     "q": "Calculate the integral \\(\\int\\frac{1}{(8-3x)^2}\\,dx\\).",
     "o": [
      [
       "\\(-\\frac{1}{3(8-3x)}+c\\)",
       "One minus is lost: there is one from \\(dx=-\\frac13\\,du\\) and one from \\(\\int u^{-2}du=-u^{-1}\\), and together they give plus."
      ],
      [
       "\\(\\frac{1}{8-3x}+c\\)",
       "The division by the coefficient of x is incomplete; the derivative of this is \\(\\frac{3}{(8-3x)^2}\\)."
      ],
      [
       "\\(-\\frac13\\ln(8-3x)^2+c\\)",
       "A logarithm appears only when the bottom has power 1, and here the power is 2."
      ],
      [
       "\\(\\frac{1}{3(8-3x)}+c\\)",
       "Correct. \\(u=8-3x\\), \\(dx=-\\frac13\\,du\\), so \\(-\\frac13\\int u^{-2}du=\\frac{1}{3u}\\). The two minus signs cancel."
      ]
     ],
     "a": 3,
     "src": "Lecture example 1"
    },
    {
     "q": "Find \\(\\int\\frac{4}{x^2+2x+5}\\,dx\\).",
     "o": [
      [
       "\\(4\\tan^{-1}(x+1)+c\\)",
       "The number 4 left after the square was ignored: \\((x+1)^2+4\\) is not \\((x+1)^2+1\\)."
      ],
      [
       "\\(2\\tan^{-1}\\left(\\frac{x+1}{2}\\right)+c\\)",
       "Correct. The bottom is \\((x+1)^2+2^2\\), so the factor in front is \\(\\frac42=2\\)."
      ],
      [
       "\\(\\tan^{-1}\\left(\\frac{x+1}{4}\\right)+c\\)",
       "Here w was taken as 4, but 4 is \\(w^2\\); w is its square root, 2."
      ],
      [
       "\\(4\\ln(x^2+2x+5)+c\\)",
       "A logarithm needs the derivative \\(2x+2\\) on the top; here the top is only a number."
      ]
     ],
     "a": 1,
     "src": "Lecture example 2"
    },
    {
     "q": "Find the indefinite integral of a function (use the Per Partes formula): \\(\\int x\\sin x\\,dx\\)",
     "o": [
      [
       "\\(x\\cos x-\\sin x+c\\)",
       "All the signs are reversed; this is the integral of \\(-x\\sin x\\), because \\(\\int\\sin x\\,dx=-\\cos x\\)."
      ],
      [
       "\\(-\\frac{x^2}{2}\\cos x+c\\)",
       "This multiplies the integral of x by the integral of sin; a product cannot be integrated factor by factor."
      ],
      [
       "\\(-x\\cos x-\\sin x+c\\)",
       "The sign of the second term is wrong: \\(-\\int(-\\cos x)\\,dx=+\\sin x\\)."
      ],
      [
       "\\(-x\\cos x+\\sin x+c\\)",
       "Correct. \\(u=x\\), \\(v=-\\cos x\\), so \\(-x\\cos x+\\int\\cos x\\,dx\\). Differentiating it gives back x sin x."
      ]
     ],
     "a": 3,
     "src": "Sheet 4"
    },
    {
     "q": "Find the indefinite integral of a function (use the Per Partes formula): \\(\\int\\frac{\\ln x}{x^2}\\,dx\\)",
     "o": [
      [
       "\\(-\\frac{\\ln x}{x}-\\frac1x+c\\)",
       "Correct. \\(u=\\ln x\\), \\(v=-\\frac1x\\), and \\(-\\int v\\,du=\\int\\frac{1}{x^2}\\,dx=-\\frac1x\\). Both terms are negative."
      ],
      [
       "\\(\\frac{(\\ln x)^2}{2}+c\\)",
       "That is the integral of \\(\\frac{\\ln x}{x}\\), where \\(\\frac1x\\) is the derivative of \\(\\ln x\\); here there is \\(x^2\\)."
      ],
      [
       "\\(-\\frac{\\ln x}{x}+\\frac1x+c\\)",
       "The last sign is wrong: \\(\\int x^{-2}\\,dx=-\\frac1x\\), so the second term is negative too."
      ],
      [
       "\\(\\frac{\\ln x}{x}-\\frac1x+c\\)",
       "The first sign is wrong: \\(v=-\\frac1x\\), so \\(uv=-\\frac{\\ln x}{x}\\). The derivative of this option is \\(\\frac{2-\\ln x}{x^2}\\), not the integrand."
      ]
     ],
     "a": 0,
     "src": "Sheet 4"
    },
    {
     "q": "Find the indefinite integral of a function (use the Per Partes formula): \\(\\int(2x-5)\\sin3x\\,dx\\)",
     "o": [
      [
       "\\(-(2x-5)\\cos3x+2\\sin3x+c\\)",
       "The coefficient 3 was ignored: each integration of a function of \\(3x\\) divides by 3."
      ],
      [
       "\\(\\frac{(2x-5)\\cos3x}{3}-\\frac29\\sin3x+c\\)",
       "Both signs are reversed, because v was taken as \\(+\\frac13\\cos3x\\) in place of \\(-\\frac13\\cos3x\\)."
      ],
      [
       "\\(-\\frac{(2x-5)\\cos3x}{3}+\\frac29\\sin3x+c\\)",
       "Correct. \\(u=2x-5\\), \\(v=-\\frac13\\cos3x\\), then \\(+\\frac23\\int\\cos3x\\,dx\\). Each step divides by 3 once."
      ],
      [
       "\\(-\\frac{(2x-5)\\cos3x}{3}+\\frac23\\sin3x+c\\)",
       "The last integral was not divided by 3: \\(\\frac23\\int\\cos3x\\,dx=\\frac29\\sin3x\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 4"
    },
    {
     "q": "Use partial fractions to evaluate \\(\\int\\frac{6x+7}{(x+2)^2}\\,dx\\).",
     "o": [
      [
       "\\(6\\ln|x+2|-\\frac{5}{x+2}+c\\)",
       "The coefficients 6 and -5 are right, but \\(\\int(x+2)^{-2}dx=-\\frac{1}{x+2}\\) turns -5 into +5."
      ],
      [
       "\\(6\\ln|x+2|+\\frac{5}{x+2}+c\\)",
       "Correct. \\(6x+7=6(x+2)-5\\), so the fractions are \\(\\frac{6}{x+2}-\\frac{5}{(x+2)^2}\\). The minus becomes plus when the second one is integrated."
      ],
      [
       "\\(6\\ln|x+2|-5\\ln(x+2)^2+c\\)",
       "The second fraction has power 2 in the bottom, so it is integrated by the power rule and not as a logarithm."
      ],
      [
       "\\(6\\ln|x+2|-\\frac{7}{x+2}+c\\)",
       "B was taken as 7, but \\(2A+B=7\\) with \\(A=6\\) gives \\(B=-5\\)."
      ]
     ],
     "a": 1,
     "src": "Lecture example 2"
    },
    {
     "q": "In \\(\\frac{x^2+1}{(x-1)(x-2)(x-3)}=\\frac{A}{x-1}+\\frac{B}{x-2}+\\frac{C}{x-3}\\), the value of B is",
     "o": [
      [
       "5",
       "The sign of the covered product is lost: \\((2-1)(2-3)=-1\\). The value 5 is C, not B."
      ],
      [
       "1",
       "This is A: it comes from covering \\(x-1\\) and putting \\(x=1\\), which gives \\(\\frac{2}{2}\\)."
      ],
      [
       "-5",
       "Correct. Cover \\(x-2\\) and put \\(x=2\\): \\(\\frac{4+1}{(1)(-1)}=-5\\). Only the uncovered factors are evaluated."
      ],
      [
       "-3",
       "The top was computed as \\(2+1=3\\); \\(x^2+1\\) at 2 is \\(4+1=5\\)."
      ]
     ],
     "a": 2,
     "src": "Lecture example 6"
    },
    {
     "q": "Find the definite integral of a function: \\(\\int_{-4}^{-3}\\frac{1}{x^2-4}\\,dx\\)",
     "o": [
      [
       "\\(\\ln\\frac53\\)",
       "The coefficients \\(\\frac14\\) and \\(-\\frac14\\) of the partial fractions were forgotten."
      ],
      [
       "\\(-\\frac14\\ln\\frac53\\)",
       "The limits were subtracted in the wrong order; the function is positive on \\([-4,-3]\\), so the value must be positive."
      ],
      [
       "\\(\\frac14\\ln15\\)",
       "The two logarithms were added; the value is \\(\\ln5\\) <b>minus</b> \\(\\ln3\\), which gives a quotient."
      ],
      [
       "\\(\\frac14\\ln\\frac53\\)",
       "Correct. \\(\\frac14\\ln\\left|\\frac{x-2}{x+2}\\right|\\) is \\(\\frac14\\ln5\\) at -3 and \\(\\frac14\\ln3\\) at -4. Upper minus lower gives the quotient."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "Find the definite integral of a function: \\(\\int_0^1xe^{-x}\\,dx\\)",
     "o": [
      [
       "\\(-\\frac2e\\)",
       "The lower limit was taken as 0, but \\(-xe^{-x}-e^{-x}\\) at 0 is \\(-1\\), and subtracting it adds 1."
      ],
      [
       "\\(1-\\frac2e\\)",
       "Correct. \\(\\left[-xe^{-x}-e^{-x}\\right]_0^1=-\\frac2e-(-1)\\), about 0.264. Remember that minus a minus is plus."
      ],
      [
       "\\(1\\)",
       "The two terms at \\(x=1\\) were cancelled as \\(-\\frac1e+\\frac1e\\), but both of them are negative."
      ],
      [
       "\\(-\\frac{1}{2e}\\)",
       "This integrates x and \\(e^{-x}\\) separately and multiplies; a product needs by parts, and the value here must be positive."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "Find the definite integral of a function: \\(\\int_0^\\pi\\sin x\\cos^2x\\,dx\\)",
     "o": [
      [
       "\\(\\frac23\\)",
       "Correct. \\(\\left[-\\frac{\\cos^3x}{3}\\right]_0^\\pi=\\frac13+\\frac13\\). The lower limit adds because cos 0 = 1."
      ],
      [
       "\\(0\\)",
       "This takes \\(\\cos^3\\pi=1\\); in fact \\(\\cos\\pi=-1\\), so the two limits give different values."
      ],
      [
       "\\(-\\frac23\\)",
       "The minus of \\(du=-\\sin x\\,dx\\) was lost; the function is never negative on \\([0,\\pi]\\), so the value is positive."
      ],
      [
       "\\(\\frac13\\)",
       "Only one limit was used; the other limit also gives \\(\\frac13\\) and it must be added."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "Evaluate the integral \\(\\int_3^5\\frac{2x-3}{\\sqrt{x^2-3x+1}}\\,dx\\).",
     "o": [
      [
       "\\(\\sqrt{11}-1\\)",
       "The antiderivative of \\(u^{-1/2}\\) is \\(2u^{1/2}\\). Here the 2 was lost."
      ],
      [
       "\\(2(\\sqrt5-\\sqrt3)\\)",
       "These are the old limits 3 and 5 put in \\(2\\sqrt u\\). After the change to u the limits are 1 and 11."
      ],
      [
       "\\(2(\\sqrt{11}-1)\\)",
       "Correct. \\(u=x^2-3x+1\\), \\(du=(2x-3)\\,dx\\), and the limits become 1 and 11: \\(\\Big[2\\sqrt u\\Big]_1^{11}\\)."
      ],
      [
       "\\(\\ln11\\)",
       "A logarithm comes only from \\(\\int\\frac{du}{u}\\). Here there is a root in the bottom, so it is \\(\\int u^{-1/2}du\\), the power rule."
      ]
     ],
     "a": 2,
     "src": "Book example 2, substitution"
    },
    {
     "q": "Find \\(\\int\\frac{1}{\\sqrt{8x-x^2}}\\,dx\\).",
     "o": [
      [
       "\\(\\sin^{-1}\\left(\\frac{x-4}{4}\\right)+c\\)",
       "Correct. \\(8x-x^2=4^2-(x-4)^2\\), then formula 14 with \\(u=x-4\\) and \\(a=4\\)."
      ],
      [
       "\\(\\frac14\\sin^{-1}\\left(\\frac{x-4}{4}\\right)+c\\)",
       "The \\(\\frac1a\\) belongs to the \\(\\tan^{-1}\\) form without a root. The \\(\\sin^{-1}\\) form has nothing in front."
      ],
      [
       "\\(\\sin^{-1}\\left(\\frac{x+4}{4}\\right)+c\\)",
       "The sign in the bracket is wrong: \\(x^2-8x\\) gives \\((x-4)^2\\), because half of −8 is −4."
      ],
      [
       "\\(2\\sqrt{8x-x^2}+c\\)",
       "This would need the derivative \\(8-2x\\) on the top. The top is only 1, so the power rule does not work."
      ]
     ],
     "a": 0,
     "src": "Book example 3, substitution"
    },
    {
     "q": "Calculate the integral \\(\\int x^3e^x\\,dx\\).",
     "o": [
      [
       "\\(\\frac{x^4}{4}e^x+c\\)",
       "The two factors were integrated separately. The integral of a product is not the product of the integrals."
      ],
      [
       "\\((x^3-3x^2)e^x+c\\)",
       "By parts was stopped too early: \\(6\\int xe^x\\,dx\\) is still left to solve."
      ],
      [
       "\\((x^3+3x^2+6x+6)e^x+c\\)",
       "All the signs are plus here. They must go \\(+,-,+,-\\), because of the minus in \\(uv-\\int v\\,du\\)."
      ],
      [
       "\\((x^3-3x^2+6x-6)e^x+c\\)",
       "Correct. By parts three times: derivatives \\(x^3,\\ 3x^2,\\ 6x,\\ 6\\) with signs \\(+,-,+,-\\), and \\(e^x\\) never changes."
      ]
     ],
     "a": 3,
     "src": "Book example 3, by parts"
    },
    {
     "q": "Calculate the integral \\(\\int x\\tan^{-1}x\\,dx\\).",
     "o": [
      [
       "\\(\\frac{x^2}{2}\\tan^{-1}x+c\\)",
       "This is only \\(uv\\). The second part \\(-\\int v\\,du=-\\frac12\\int\\frac{x^2}{1+x^2}\\,dx\\) is missing."
      ],
      [
       "\\(\\frac12\\left(x^2\\tan^{-1}x-x+\\tan^{-1}x\\right)+c\\)",
       "Correct. The inverse function is u: \\(u=\\tan^{-1}x\\), \\(v=\\frac{x^2}{2}\\). Then divide: \\(\\frac{x^2}{1+x^2}=1-\\frac{1}{1+x^2}\\)."
      ],
      [
       "\\(\\frac12\\left(x^2\\tan^{-1}x-x-\\tan^{-1}x\\right)+c\\)",
       "The sign of the last term is wrong. The minus goes over the whole bracket: \\(-\\left(x-\\tan^{-1}x\\right)\\) opens to \\(-x+\\tan^{-1}x\\)."
      ],
      [
       "\\(x\\tan^{-1}x-\\frac12\\ln(1+x^2)+c\\)",
       "This is the integral of \\(\\tan^{-1}x\\) alone, without the x that multiplies it in the question."
      ]
     ],
     "a": 1,
     "src": "Book example 6, by parts"
    },
    {
     "q": "Evaluate the integral \\(\\int\\frac{x^2+1}{(x+2)^3}\\,dx\\).",
     "o": [
      [
       "\\(\\ln|x+2|-\\frac{4}{x+2}+\\frac{5}{(x+2)^2}+c\\)",
       "The fractions 1, −4, 5 are right, but they were not integrated: \\(\\int-4(x+2)^{-2}dx=+\\frac{4}{x+2}\\)."
      ],
      [
       "\\(\\frac{\\frac{x^3}{3}+x}{\\frac{(x+2)^4}{4}}+c\\)",
       "The top and the bottom were integrated separately. There is no such rule for a quotient."
      ],
      [
       "\\(\\ln|x+2|+\\frac{4}{x+2}-\\frac{5}{2(x+2)^2}+c\\)",
       "Correct. \\(x^2+1=(x+2)^2-4(x+2)+5\\), so the fractions have 1, −4 and 5 on the top; then ln for the first and the power rule for the others."
      ],
      [
       "\\(\\ln|x+2|-4\\ln(x+2)^2+5\\ln|x+2|^3+c\\)",
       "Only the first power in the bottom gives ln. Powers 2 and 3 are integrated by the power rule."
      ]
     ],
     "a": 2,
     "src": "Book example 4, partial fractions"
    },
    {
     "q": "In \\(\\frac{x}{(x-1)(x+1)^2}=\\frac{A}{x-1}+\\frac{B_1}{x+1}+\\frac{B_2}{(x+1)^2}\\), the constants \\(A,\\ B_1,\\ B_2\\) are",
     "o": [
      [
       "\\(\\frac14,\\ \\frac14,\\ \\frac12\\)",
       "The coefficient of \\(x^2\\) must be 0, so \\(A+B_1=0\\) and \\(B_1\\) has the opposite sign of A."
      ],
      [
       "\\(\\frac14,\\ -\\frac14,\\ \\frac12\\)",
       "Correct. Clear the fractions and put values: at \\(x=1\\), \\(1=4A\\); at \\(x=-1\\), \\(-1=-2B_2\\). The coefficient of \\(x^2\\) gives \\(A+B_1=0\\)."
      ],
      [
       "\\(\\frac14,\\ -\\frac14,\\ -\\frac12\\)",
       "At \\(x=-1\\) the equation is \\(-1=B_2(-2)\\). Minus over minus gives \\(+\\frac12\\)."
      ],
      [
       "\\(\\frac12,\\ -\\frac12,\\ \\frac12\\)",
       "The square was forgotten: at \\(x=1\\) the bracket is \\((1+1)^2=4\\), not 2, so \\(A=\\frac14\\)."
      ]
     ],
     "a": 1,
     "src": "Book example 5, partial fractions"
    },
    {
     "q": "Which integral needs integration by parts, and cannot be done by a simple substitution?",
     "o": [
      [
       "\\(\\int x\\cos(x^2)\\,dx\\)",
       "Substitution works: \\(u=x^2\\) and x is there, so the result is \\(\\frac12\\sin(x^2)+c\\)."
      ],
      [
       "\\(\\int\\frac{(\\ln x)^4}{x}\\,dx\\)",
       "Substitution works: \\(u=\\ln x\\) and \\(\\frac1x\\) is its derivative, so the result is \\(\\frac{(\\ln x)^5}{5}+c\\)."
      ],
      [
       "\\(\\int x\\cos5x\\,dx\\)",
       "Correct. The derivative of \\(5x\\) is only a number, so x is not used up: algebraic times trig, \\(u=x\\)."
      ],
      [
       "\\(\\int\\frac{\\cos x}{1+\\sin x}\\,dx\\)",
       "The top is the derivative of the bottom, so it is \\(\\ln|1+\\sin x|+c\\) by substitution."
      ]
     ],
     "a": 2
    },
    {
     "q": "The value of \\(\\int\\frac{1}{x^2-6x+13}\\,dx\\) is",
     "o": [
      [
       "\\(\\tan^{-1}\\left(\\frac{x-3}{2}\\right)+c\\)",
       "The square is right, but the factor \\(\\frac1w=\\frac12\\) in front of the inverse tangent is missing."
      ],
      [
       "\\(\\frac12\\tan^{-1}\\left(\\frac{x-3}{2}\\right)+c\\)",
       "Correct. \\(x^2-6x+13=(x-3)^2+4\\), so \\(w=2\\). Then the number in front is one over w."
      ],
      [
       "\\(\\frac12\\tan^{-1}\\left(\\frac{x+3}{2}\\right)+c\\)",
       "The sign in the bracket must follow the sign of \\(-6x\\): \\((x-3)^2\\), not \\((x+3)^2\\)."
      ],
      [
       "\\(\\frac14\\tan^{-1}\\left(\\frac{x-3}{4}\\right)+c\\)",
       "The number 4 is \\(w^2\\), and here it was used as w without taking the square root."
      ]
     ],
     "a": 1
    },
    {
     "q": "The value of \\(\\int_0^1x(x^2+1)^3\\,dx\\) is",
     "o": [
      [
       "\\(\\frac{15}{4}\\)",
       "The factor \\(\\frac12\\) from \\(x\\,dx=\\frac12\\,du\\) was forgotten, so the value is twice too big."
      ],
      [
       "\\(\\frac18\\)",
       "The limits were not changed: 0 and 1 were put in \\(\\frac{u^4}{8}\\), but u goes from 1 to 2."
      ],
      [
       "\\(2\\)",
       "The lower limit was taken as 0, but at \\(x=0\\) we have \\(u=1\\) and \\(\\frac{u^4}{8}=\\frac18\\)."
      ],
      [
       "\\(\\frac{15}{8}\\)",
       "Correct. \\(\\frac12\\int_1^2u^3\\,du=\\frac18(16-1)\\). The limits were changed from 0 and 1 to 1 and 2."
      ]
     ],
     "a": 3
    },
    {
     "q": "In integration by parts for \\(\\int x^2\\tan^{-1}x\\,dx\\), ILATE tells us to take",
     "o": [
      [
       "\\(u=\\tan^{-1}x,\\ dv=x^2\\,dx\\)",
       "Correct. Inverse functions come first in ILATE, before the algebraic \\(x^2\\)."
      ],
      [
       "\\(u=x^2,\\ dv=\\tan^{-1}x\\,dx\\)",
       "The order is reversed: A comes after I, and \\(\\tan^{-1}x\\) would be hard to integrate."
      ],
      [
       "\\(u=x,\\ dv=x\\tan^{-1}x\\,dx\\)",
       "Splitting \\(x^2\\) leaves a product in dv, which itself needs by parts, so nothing is gained."
      ],
      [
       "\\(u=x^2\\tan^{-1}x,\\ dv=dx\\)",
       "This is allowed, but it is not ILATE, and the derivative of the whole product makes a longer integral."
      ]
     ],
     "a": 0
    },
    {
     "q": "The value of \\(\\int\\frac{2}{x^2-1}\\,dx\\) is",
     "o": [
      [
       "\\(\\ln|x^2-1|+c\\)",
       "The derivative of this is \\(\\frac{2x}{x^2-1}\\); an x on the top would be needed."
      ],
      [
       "\\(2\\tan^{-1}x+c\\)",
       "The inverse tangent needs \\(x^2+1\\); with a minus the bottom has real factors."
      ],
      [
       "\\(\\ln|x-1|-\\ln|x+1|+c\\)",
       "Correct. Cover-up gives \\(\\frac{1}{x-1}-\\frac{1}{x+1}\\). Each one is integrated to a logarithm."
      ],
      [
       "\\(\\ln|x-1|+\\ln|x+1|+c\\)",
       "The coefficient over \\(x+1\\) is \\(\\frac{2}{-1-1}=-1\\), so the second logarithm has a minus."
      ]
     ],
     "a": 2
    },
    {
     "q": "The cover-up method can be used directly to find both A and B in \\(\\frac{3x+1}{(x-1)^2}=\\frac{A}{x-1}+\\frac{B}{(x-1)^2}\\).",
     "o": [
      [
       "True",
       "Covering \\((x-1)^2\\) gives only \\(B=4\\); A cannot be found this way because the factor is repeated."
      ],
      [
       "False",
       "Correct. The method is for <b>distinct</b> linear factors of the first power. Here equate coefficients: \\(A=3\\), \\(B=4\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "The value of \\(\\int\\frac{\\cos\\sqrt x}{2\\sqrt x}\\,dx\\) is",
     "o": [
      [
       "\\(\\sin\\sqrt x+c\\)",
       "Correct. Let \\(u=\\sqrt x\\), \\(du=\\frac{1}{2\\sqrt x}\\,dx\\); then \\(\\int\\cos u\\,du=\\sin u+c\\). (L9, substitution Example 2, the same integral)"
      ],
      [
       "\\(\\cos x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\frac{\\cos\\sqrt x}{2\\sqrt x}\\)."
      ],
      [
       "\\(\\sin x+\\cos x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sin x+\\cos x\\right)=\\cos x-\\sin x\\), which is not the integrand \\(\\frac{\\cos\\sqrt x}{2\\sqrt x}\\)."
      ],
      [
       "\\(2x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(2x\\right)=2\\), which is not the integrand \\(\\frac{\\cos\\sqrt x}{2\\sqrt x}\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The value of \\(\\int\\frac{dx}{x\\ln x}\\) is",
     "o": [
      [
       "\\(\\ln x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\ln x\\right)=\\frac1x\\), which is not the integrand \\(\\frac{1}{x\\ln x}\\)."
      ],
      [
       "\\(\\ln|\\ln x|+c\\)",
       "Correct. Let \\(u=\\ln x\\), \\(du=\\frac1x\\,dx\\); then \\(\\int\\frac{du}{u}=\\ln|u|+c\\). (L9, substitution Example 5; Sheet 2 y)"
      ],
      [
       "\\(\\sin x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sin x\\right)=\\cos x\\), which is not the integrand \\(\\frac{1}{x\\ln x}\\)."
      ],
      [
       "\\(\\sec x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sec x\\right)=\\sec x\\tan x\\), which is not the integrand \\(\\frac{1}{x\\ln x}\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "The value of \\(\\int\\cos^3x\\,dx\\) is",
     "o": [
      [
       "\\(2\\sin x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(2\\sin x\\right)=2\\cos x\\), which is not the integrand \\(\\cos^3x\\)."
      ],
      [
       "\\(\\sin x-\\frac{\\sin^3x}{3}+c\\)",
       "Correct. \\(\\cos^3x=(1-\\sin^2x)\\cos x\\); with \\(u=\\sin x\\) we get \\(\\int(1-u^2)\\,du=u-\\frac{u^3}{3}+c\\). (L9, substitution, with the identity \\(\\sin^2x+\\cos^2x=1\\) of L7)"
      ],
      [
       "\\(\\cos x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\cos^3x\\)."
      ],
      [
       "\\(2\\sin x\\tan x+c\\)",
       "Differentiate it back: \\(\\frac{d}{dx}\\left(2\\sin x\\tan x\\right)=2\\sin x+2\\sin x\\sec^2x\\), which is not the integrand \\(\\cos^3x\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "\\(\\int_0^1\\frac{e^x}{\\sqrt{e^{2x}+1}}\\,dx=\\)",
     "o": [
      [
       "\\(\\frac12\\)",
       "Correct. <b>No choice is correct.</b> With \\(u=e^x\\) the integral is \\(\\int_1^e\\frac{du}{\\sqrt{u^2+1}}=\\left[\\sinh^{-1}u\\right]_1^e=\\sinh^{-1}e-\\sinh^{-1}1\\approx 0.844\\). With the course book's formula \\(\\ln|u+\\sqrt{u^2+1}|\\) it is the same number: \\(\\ln\\frac{e+\\sqrt{e^2+1}}{1+\\sqrt2}\\approx 0.844\\). Choice a is marked only because \\(\\frac12\\) is the nearest number in the list; it is not the value. In an exam, write the working and \\(\\approx 0.844\\). (L9, substitution; L7, integration formula 21)"
      ],
      [
       "\\(\\frac14\\)",
       "Too small: on [0,1] the function is never below \\(\\frac{1}{\\sqrt2}\\approx 0.71\\), so the integral is above 0.7."
      ],
      [
       "\\(\\frac13\\)",
       "Too small for the same reason: the function stays between 0.71 and 0.94 on an interval of length 1."
      ],
      [
       "4",
       "Too big: the function is always less than 1, so the integral over a length of 1 is less than 1."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The value of integration \\(\\int\\frac{x-2}{(x^2-4x+3)^3}\\,dx\\) is \\(\\ln(x-2)+c\\)",
     "o": [
      [
       "True",
       "The derivative of \\(\\ln(x-2)\\) is \\(\\frac{1}{x-2}\\), which is not the integrand."
      ],
      [
       "False",
       "Correct. False. With \\(u=x^2-4x+3\\), \\(du=2(x-2)\\,dx\\): \\(\\frac12\\int u^{-3}\\,du=-\\frac{1}{4(x^2-4x+3)^2}+c\\). (L9, Integration by substitution)"
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "The integral \\(\\int_1^6\\frac{(\\ln x)^6}{x}\\,dx\\) has the value is \\(\\frac{(\\ln 6)^7}{7}\\)",
     "o": [
      [
       "True",
       "Correct. True. With \\(u=\\ln x\\): \\(\\left[\\frac{(\\ln x)^7}{7}\\right]_1^6=\\frac{(\\ln 6)^7}{7}-0\\), because \\(\\ln 1=0\\). (L9, Integration by substitution)"
      ],
      [
       "False",
       "The lower limit adds nothing because \\(\\ln 1=0\\), and the value \\(\\frac{(\\ln 6)^7}{7}\\approx 8.47\\) agrees with a numeric check."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The antiderivative of \\(\\int\\frac{4+2x}{16+x^2}\\,dx\\) is \\(\\ln(16+x^2)+c\\)",
     "o": [
      [
       "True",
       "The derivative of \\(\\ln(16+x^2)\\) is \\(\\frac{2x}{16+x^2}\\) only; the part \\(\\frac{4}{16+x^2}\\) is missing."
      ],
      [
       "False",
       "Correct. False. Split it: \\(\\int\\frac{4}{16+x^2}\\,dx+\\int\\frac{2x}{16+x^2}\\,dx=\\tan^{-1}\\frac x4+\\ln(16+x^2)+c\\). (L7, formula 16; L9, substitution)"
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 10,
   "title": "Differential Equations",
   "notes": [
    {
     "h": "What a differential equation is",
     "pts": [
      "<b>Definition (lecture wording):</b> a <b>differential equation (DE)</b> is an equation that involves <b>ordinary or partial derivatives</b>.",
      "<b>Ordinary differential equation (ODE):</b> the DE involves ordinary derivatives. The lecture's examples:\\[x\\frac{dy}{dx}+2y\\sin x=y\\cos x\\]\\[7\\frac{d^3y}{dx^3}+2y\\frac{dy}{dx}=4y\\ln x\\]",
      "<b>Partial differential equation (PDE):</b> the DE involves partial derivatives. The lecture's example:\\[\\frac{\\partial u}{\\partial x}+\\frac{\\partial u}{\\partial y}=x^2+y^2\\]",
      "<b>Notation:</b> \\(y'\\) means \\(\\frac{dy}{dx}\\), \\(y''\\) means \\(\\frac{d^2y}{dx^2}\\), \\(y'''\\) means \\(\\frac{d^3y}{dx^3}\\). Here \\(x\\) is the <b>independent</b> variable and \\(y\\) is the <b>dependent</b> one (the function we look for).",
      "<b>Where this lecture stands:</b> it is in the Calculus lecture folder. An old copy of the file is titled \"Math 2\"; the copy now in the class Drive (Lec 8) is titled only \"Math\", so study it like the other lectures. No Calculus paper we have asked it. It came in the <b>Mathematics II final 2022/2023</b>. No sheet covers it, so all the doctors' examples here are the lecture's own."
     ]
    },
    {
     "h": "The solution of a DE: explicit and implicit",
     "pts": [
      "<b>To solve a DE</b> is to find a function \\(y=f(x)\\) that <b>satisfies</b> the given DE: put it in the equation and both sides become equal.",
      "<b>Explicit solution:</b> \\(y\\) stands alone on one side. Lecture example: \\(\\frac{d^2y}{dx^2}+y=0\\) has the solution \\(y=2\\sin x\\).<br>Check: \\(y'=2\\cos x\\), \\(y''=-2\\sin x\\), so \\(y''+y=-2\\sin x+2\\sin x=0\\).",
      "<b>Implicit solution:</b> a relation between \\(x\\) and \\(y\\), where \\(y\\) is not alone. Lecture example: \\(x\\frac{dy}{dx}=y+xe^{y/x}\\) has the solution\\[\\ln x+e^{-y/x}+5=0\\]",
      "<b>Slide error ‡:</b> slide 26 prints \\(e^{y/x}\\) in that solution. The power must be <b>negative</b>, \\(e^{-y/x}\\); the printed form does not satisfy the equation.",
      "<b>Check of the implicit solution ‡:</b> differentiate \\(\\ln x+e^{-y/x}+5=0\\) with respect to \\(x\\):\\[\\frac1x-e^{-y/x}\\cdot\\frac{xy'-y}{x^2}=0\\]Multiply by \\(x^2e^{y/x}\\):\\[xe^{y/x}-(xy'-y)=0\\]\\[xy'=y+xe^{y/x}\\]This is the given equation.",
      "<b>Use this in the exam:</b> you can always check your own answer. Differentiate it and put it back in the DE."
     ],
     "fig": [
      "ca-de-check"
     ],
     "figAt": {
      "ca-de-check": 1
     },
     "figH": {
      "ca-de-check": "Put it in and look: is y″ + y really 0?"
     }
    },
    {
     "h": "Classification (i): type, ODE or PDE",
     "pts": [
      "The lecture classifies DEs in four ways: <b>(i) type</b>, <b>(ii) order</b>, <b>(iii) degree</b>, <b>(iv) linearity</b>.",
      "<b>(i) Types of DEs:</b> we have two types, <b>ordinary (ODEs)</b> and <b>partial (PDEs)</b>, according to the <b>number of independent variables</b>. One independent variable gives an ODE, two or more give a PDE.",
      "<b>Lecture examples:</b>\\[\\frac{d^2y}{dx^2}+y=0\\quad\\text{ODE}\\]\\[(x\\sin y)\\,dx+(x+y\\cos x)\\,dy=0\\quad\\text{ODE}\\]\\[\\frac{\\partial^3u}{\\partial x^3}+\\frac{\\partial u}{\\partial y}=x^2+y^2\\quad\\text{PDE}\\]",
      "<b>How to see it at once:</b> look at the symbol. \\(d\\) means ODE, \\(\\partial\\) means PDE. The second example has no fraction, but dividing by \\(dx\\) shows \\(\\frac{dy}{dx}\\), so it is an ODE."
     ]
    },
    {
     "h": "Classification (ii) and (iii): order and degree",
     "pts": [
      "<b>(ii) Order:</b> the order of the DE is equal to the <b>highest derivative</b> in the given DE.",
      "<b>Lecture examples of order:</b>\\[\\frac{d^2y}{dx^2}+y=0\\quad(\\text{order}=2)\\]\\[\\frac{\\partial^3u}{\\partial x^3}+\\frac{\\partial u}{\\partial y}=x^2+y^2\\quad(\\text{order}=3)\\]\\[\\left(\\frac{d^2y}{dx^2}\\right)^5+y=0\\quad(\\text{order}=2)\\]",
      "<b>(iii) Degree:</b> the degree of the DE is the <b>highest exponent of the highest derivative</b> appearing in the DE.",
      "<b>Lecture examples of degree:</b>\\[\\left(\\frac{d^2y}{dx^2}\\right)^5+y=0\\quad(\\text{degree}=5)\\]\\[\\frac{\\partial^3u}{\\partial x^3}+\\frac{\\partial u}{\\partial y}=x^2+y^2\\quad(\\text{degree}=1)\\]\\[\\left(\\frac{d^3y}{dx^3}\\right)^2+\\left(\\frac{d^2y}{dx^2}\\right)^5+y^7=y\\]The last one has <b>degree = 2</b>.",
      "<b>The trap in the last example:</b> the numbers 5 and 7 are bigger, but 5 is on the <b>second</b> derivative and 7 is on \\(y\\). Only the power of the <b>third</b> derivative (the highest) counts, and it is 2.",
      "<b>\\(y''\\) or \\((y')^2\\)?</b> \\(\\frac{d^2y}{dx^2}\\) is a second derivative (order 2). \\(\\left(\\frac{dy}{dx}\\right)^2\\) is the first derivative squared (order 1, degree 2).",
      "<b>If a derivative is under a root</b>, remove the root first, then read the degree ‡. Example: \\(y''=\\sqrt{1+(y')^2}\\) becomes \\((y'')^2=1+(y')^2\\), so order 2 and degree 2."
     ],
     "fig": [
      "ca-de-order"
     ],
     "figAt": {
      "ca-de-order": 4
     },
     "figH": {
      "ca-de-order": "Order is the last bar, degree is its height"
     }
    },
    {
     "h": "Classification (iv): linear or nonlinear",
     "pts": [
      "<b>The nth order linear ODE takes the form:</b>\\[a_n\\frac{d^ny}{dx^n}+a_{n-1}\\frac{d^{n-1}y}{dx^{n-1}}+\\dots\\]\\[\\dots+a_1\\frac{dy}{dx}+a_0y=f(x)\\]",
      "<b>Slide misprint ‡:</b> slides 30 and 32 print the first term as \\(\\frac{d^ny}{dy^n}\\). It must be \\(\\frac{d^ny}{dx^n}\\).",
      "<b>The linear DE has the following two properties:</b><br>1- \\(y\\) and all its derivatives are of the <b>first degree</b>.<br>2- all the coefficients \\(a_n,a_{n-1},\\dots,a_1\\) and \\(a_0\\) are functions of the independent variable <b>\\(x\\) only or constants</b>.",
      "<b>If the DE is not linear, it is said to be nonlinear.</b> One broken property is enough.",
      "<b>Quick test for nonlinear:</b> look for (1) a power on \\(y\\) or on a derivative, such as \\(y^7\\) or \\((y'')^5\\); (2) \\(y\\) multiplied by a derivative, such as \\(yy'''\\); (3) \\(y\\) inside a function, such as \\(e^y\\) or \\(\\sin y\\). Powers and functions of \\(x\\) are allowed.",
      "The table has all five lecture examples (slide 31) with the reason."
     ],
     "table": [
      [
       "Equation",
       "Answer",
       "Reason"
      ],
      [
       "\\(\\frac{d^2y}{dx^2}+y=0\\)",
       "Linear",
       "first degree, constant coefficients"
      ],
      [
       "\\((y''')^2+(y'')^5+y^7=y\\)",
       "Nonlinear",
       "powers 2, 5 and 7"
      ],
      [
       "\\(yy'''+xy''+x^2y'=y\\)",
       "Nonlinear",
       "the coefficient of \\(y'''\\) is \\(y\\)"
      ],
      [
       "\\(y'''+xy''+x^2y'=y\\)",
       "Linear",
       "coefficients \\(1,x,x^2\\) and \\(-1\\)"
      ],
      [
       "\\(y'''+xy''+x^2y'=e^y\\)",
       "Nonlinear",
       "\\(y\\) is inside \\(e^y\\)"
      ]
     ],
     "fig": [
      "ca-de-linear"
     ],
     "figAt": {
      "ca-de-linear": 4
     },
     "figH": {
      "ca-de-linear": "Linear or nonlinear? Check every term"
     }
    },
    {
     "h": "Homogeneous and non-homogeneous",
     "pts": [
      "Take the linear form, with every term that has \\(y\\) or its derivatives on the left and \\(f(x)\\) alone on the right:\\[a_n\\frac{d^ny}{dx^n}+\\dots+a_1\\frac{dy}{dx}+a_0y=f(x)\\]",
      "If \\(f(x)=0\\), the DE is said to be <b>homogeneous</b>.",
      "If \\(f(x)\\ne0\\), the DE is said to be <b>non-homogeneous</b>.",
      "<b>Examples:</b> \\(y''+y=0\\) is homogeneous. \\(y''+y=x^2\\) is non-homogeneous.",
      "<b>Trap:</b> move the \\(y\\) terms first. \\(y'''+xy''+x^2y'=y\\) looks as if the right side is not zero, but it is \\(y'''+xy''+x^2y'-y=0\\), so it is <b>homogeneous</b>."
     ]
    },
    {
     "h": "How to recognise any DE: six questions in order",
     "pts": [
      "<b>Ask these in order:</b><br>1. \\(d\\) or \\(\\partial\\)? This gives ODE or PDE.<br>2. What is the highest derivative? This gives the order.<br>3. What power is on that derivative? This gives the degree.<br>4. Is there a power on \\(y\\), a product of \\(y\\) with a derivative, or \\(y\\) inside a function? If yes, nonlinear; if no, linear.<br>5. If linear: is \\(f(x)=0\\)? If yes, homogeneous.<br>6. If first order: can the \\(x\\) part and the \\(y\\) part be separated? If yes, solve by separation.",
      "The table applies the first four questions to the lecture's equations. The lecture defines linearity for ODEs only, so the PDE rows have a dash. The rows the slides do not classify themselves are worked out here with the same rules."
     ],
     "table": [
      [
       "Equation",
       "Type",
       "Order",
       "Degree",
       "Linear?"
      ],
      [
       "\\(xy'+2y\\sin x=y\\cos x\\)",
       "ODE",
       "1",
       "1",
       "Yes"
      ],
      [
       "\\(7y'''+2yy'=4y\\ln x\\)",
       "ODE",
       "3",
       "1",
       "No: \\(2yy'\\)"
      ],
      [
       "\\(y''+y=0\\)",
       "ODE",
       "2",
       "1",
       "Yes"
      ],
      [
       "\\(xy'=y+xe^{y/x}\\)",
       "ODE",
       "1",
       "1",
       "No: \\(e^{y/x}\\)"
      ],
      [
       "\\((x\\sin y)dx+(x+y\\cos x)dy=0\\)",
       "ODE",
       "1",
       "1",
       "No: \\(\\sin y\\)"
      ],
      [
       "\\((y'')^5+y=0\\)",
       "ODE",
       "2",
       "5",
       "No: power 5"
      ],
      [
       "\\((y''')^2+(y'')^5+y^7=y\\)",
       "ODE",
       "3",
       "2",
       "No: powers"
      ],
      [
       "\\(y'=2xy^2\\)",
       "ODE",
       "1",
       "1",
       "No: \\(y^2\\)"
      ],
      [
       "\\(\\frac{\\partial u}{\\partial x}+\\frac{\\partial u}{\\partial y}=x^2+y^2\\)",
       "PDE",
       "1",
       "1",
       "-"
      ],
      [
       "\\(\\frac{\\partial^3u}{\\partial x^3}+\\frac{\\partial u}{\\partial y}=x^2+y^2\\)",
       "PDE",
       "3",
       "1",
       "-"
      ]
     ],
     "fig": [
      "ca-de-six"
     ],
     "figAt": {
      "ca-de-six": 0
     },
     "figH": {
      "ca-de-six": "Six questions, one after the other"
     }
    },
    {
     "h": "First order equations: their forms, and when they are separable",
     "pts": [
      "<b>The first order DE may appear in one of the following forms:</b>\\[\\frac{dy}{dx}=f(x,y)\\]\\[F\\left(x,y,\\frac{dy}{dx}\\right)=0\\]\\[M(x,y)\\,dx+N(x,y)\\,dy=0\\]",
      "<b>Separable DE (lecture wording):</b> a separable differential equation can be expressed as the <b>product of a function of \\(x\\) and a function of \\(y\\)</b>:\\[\\frac{dy}{dx}=g(x)\\cdot h(y),\\quad h(y)\\ne0\\]",
      "<b>Slide 34 writes the same idea as a quotient:</b>\\[\\frac{dy}{dx}=\\frac{g(x)}{h(y)}\\]\\[\\int h(y)\\,dy=\\int g(x)\\,dx+c\\]In this form \\(h(y)\\) is the part <b>under</b> the line, so it goes up beside \\(dy\\).",
      "<b>The \\(M,N\\) form is separable</b> when each part is a product:\\[a(x)b(y)\\,dx+c(x)d(y)\\,dy=0\\]Divide by \\(b(y)\\,c(x)\\):\\[\\frac{a(x)}{c(x)}\\,dx+\\frac{d(y)}{b(y)}\\,dy=0\\]",
      "<b>How to test:</b> write \\(\\frac{dy}{dx}\\) alone, then try to <b>factor</b> the other side. A sum in the power splits, since \\(e^{x+y}=e^xe^y\\). A common factor comes out, since \\(xy+x=x(y+1)\\).",
      "The table has two right sides from the lecture (the first two) and five of our own."
     ],
     "table": [
      [
       "Right side of dy/dx",
       "Separable?",
       "How it splits"
      ],
      [
       "\\(2xy^2\\)",
       "Yes",
       "\\(2x\\cdot y^2\\)"
      ],
      [
       "\\(e^{x+y-1}\\)",
       "Yes",
       "\\(e^x\\cdot e^{y-1}\\)"
      ],
      [
       "\\(xy+x\\)",
       "Yes",
       "\\(x\\cdot(y+1)\\)"
      ],
      [
       "\\(\\frac{x}{y}\\)",
       "Yes",
       "\\(x\\cdot\\frac1y\\)"
      ],
      [
       "\\(3y\\)",
       "Yes",
       "\\(3\\cdot y\\)"
      ],
      [
       "\\(x+y\\)",
       "No",
       "a sum with no common factor"
      ],
      [
       "\\(x^2+y^2\\)",
       "No",
       "a sum with no common factor"
      ]
     ]
    },
    {
     "h": "The separation method: five steps, with y' = 2xy²",
     "pts": [
      "<b>The method:</b><br>1. <b>Factor</b> the equation into (\\(x\\) part) times (\\(y\\) part).<br>2. <b>Separate:</b> everything with \\(y\\) goes with \\(dy\\), everything with \\(x\\) goes with \\(dx\\).<br>3. <b>Integrate</b> both sides.<br>4. Write <b>one constant</b> \\(C\\), on the \\(x\\) side.<br>5. Use the <b>initial condition</b> if there is one, then find \\(y\\) if it is easy.",
      "<b>Example (slides 35 and 36):</b> solve \\(\\frac{dy}{dx}=2xy^2\\).<br><b>Separate.</b> Multiply both sides by \\(dx\\) and divide both sides by \\(y^2\\) (assume \\(y^2\\) is never zero):\\[\\frac{dy}{y^2}=2x\\,dx\\]\\[y^{-2}\\,dy=2x\\,dx\\]",
      "<b>Integrate:</b>\\[\\int y^{-2}\\,dy=\\int2x\\,dx\\]\\[-y^{-1}+C_1=x^2+C_2\\]<b>Combine the constants of integration</b> (\\(C=C_2-C_1\\)):\\[-\\frac1y=x^2+C\\]",
      "<b>Find \\(y\\)</b> (turn both sides over and move the minus sign):\\[y=-\\frac{1}{x^2+C}\\]",
      "<b>Check:</b>\\[y'=\\frac{2x}{(x^2+C)^2}\\]\\[2xy^2=\\frac{2x}{(x^2+C)^2}\\]Both sides are equal. We divided by \\(y^2\\), so the constant solution \\(y=0\\) is lost; it also satisfies the DE ‡.",
      "The table has the integrals you need most here (Lectures 7 and 9)."
     ],
     "table": [
      [
       "Integral",
       "Result"
      ],
      [
       "\\(\\int y^{-2}\\,dy\\)",
       "\\(-\\frac1y\\)"
      ],
      [
       "\\(\\int\\frac{dy}{y}\\)",
       "\\(\\ln|y|\\)"
      ],
      [
       "\\(\\int\\frac{dy}{y+a}\\)",
       "\\(\\ln|y+a|\\)"
      ],
      [
       "\\(\\int e^{-y}\\,dy\\)",
       "\\(-e^{-y}\\)"
      ],
      [
       "\\(\\int\\frac{dy}{1+y^2}\\)",
       "\\(\\tan^{-1}y\\)"
      ],
      [
       "\\(\\int2xe^{x^2}dx\\)",
       "\\(e^{x^2}\\)"
      ],
      [
       "\\(\\int\\frac{x}{1+x^2}dx\\)",
       "\\(\\frac12\\ln(1+x^2)\\)"
      ]
     ],
     "fig": [
      "ca-de-rooms",
      "ca-de-family"
     ],
     "figAt": {
      "ca-de-rooms": 0,
      "ca-de-family": 4
     },
     "figH": {
      "ca-de-rooms": "Two rooms: y with dy, x with dx",
      "ca-de-family": "One equation, a whole family of solutions"
     }
    },
    {
     "h": "Example with a substitution: y' = 2x(1+y²)e^(x²)",
     "pts": [
      "<b>Example (slide 38):</b> solve\\[\\frac{dy}{dx}=2x(1+y^2)e^{x^2}\\]It is <b>separable</b>: the \\(x\\) part is \\(2xe^{x^2}\\) and the \\(y\\) part is \\(1+y^2\\).",
      "<b>Separate and integrate:</b>\\[\\frac{1}{1+y^2}\\,dy=2xe^{x^2}\\,dx\\]\\[\\int\\frac{1}{1+y^2}\\,dy=\\int2xe^{x^2}\\,dx\\]",
      "<b>Right side by substitution:</b> \\(u=x^2\\), \\(du=2x\\,dx\\):\\[\\int\\frac{1}{1+y^2}\\,dy=\\int e^u\\,du\\]\\[\\tan^{-1}y+C_1=e^u+C_2\\]\\[\\tan^{-1}y+C_1=e^{x^2}+C_2\\]",
      "<b>Combine the constants (the lecture's answer):</b>\\[\\tan^{-1}y=e^{x^2}+C\\]This is implicit. If the question wants \\(y\\), then \\(y=\\tan(e^{x^2}+C)\\) ‡.",
      "<b>Check:</b> differentiate both sides:\\[\\frac{y'}{1+y^2}=2xe^{x^2}\\]\\[y'=2x(1+y^2)e^{x^2}\\]"
     ],
     "fig": [
      "ca-de-sub"
     ],
     "figAt": {
      "ca-de-sub": 2
     },
     "figH": {
      "ca-de-sub": "The substitution, line by line"
     }
    },
    {
     "h": "Initial conditions and the initial-value problem (IVP)",
     "pts": [
      "<b>Lecture wording:</b> in many physical problems we need to find the <b>particular solution</b> that satisfies a condition of the form \\(y(x_0)=y_0\\). This is called an <b>initial condition</b>, and the problem of finding a solution of the differential equation that satisfies the initial condition is called an <b>initial-value problem</b>.",
      "<b>Meaning:</b> \\(y(0)=1\\) says \"when \\(x=0\\), \\(y=1\\)\". Without a condition the answer keeps \\(C\\) (a whole family of solutions). The condition fixes the value of \\(C\\).",
      "<b>Example (slide 39):</b> solve the IVP \\(\\frac{dy}{dx}=e^{x+y-1}\\), \\(y(0)=1\\).<br><b>Split the power:</b>\\[\\frac{dy}{dx}=e^xe^{y-1}\\]<b>Separate.</b> Dividing by \\(e^{y-1}\\) gives \\(e^{-(y-1)}=e^{1-y}\\):\\[\\int e^x\\,dx=\\int e^{1-y}\\,dy+c\\]",
      "<b>Integrate.</b> The power has \\(-y\\), so a minus sign comes out:\\[e^x=-e^{1-y}+c\\]",
      "<b>Use the condition</b> \\(x=0,\\ y=1\\):\\[e^0=-e^{0}+c\\]\\[1=-1+c\\]\\[c=2\\]<b>The solution:</b>\\[e^x+e^{1-y}-2=0\\]",
      "<b>If you want \\(y\\) alone ‡:</b> \\(e^{1-y}=2-e^x\\), so\\[y=1-\\ln(2-e^x)\\]for \\(e^x\\lt2\\). At \\(x=0\\): \\(1-\\ln1=1\\), as required."
     ],
     "fig": [
      "ca-de-ivp"
     ],
     "figAt": {
      "ca-de-ivp": 4
     },
     "figH": {
      "ca-de-ivp": "The condition picks one curve"
     }
    },
    {
     "h": "Factor first: (x²y + 2x²) y' = xy + 2y + x + 2",
     "pts": [
      "<b>Example (slide 40), and a question of the Mathematics II final 2022/2023:</b> solve\\[(x^2y+2x^2)\\frac{dy}{dx}=xy+2y+x+2\\]It does not look separable until you <b>factor both sides</b>.",
      "<b>Factor.</b> Left: take \\(x^2\\) out. Right: group in pairs.\\[x^2(y+2)\\frac{dy}{dx}=y(x+2)+(x+2)\\]\\[x^2(y+2)\\,dy=(x+2)(y+1)\\,dx\\]",
      "<b>Slide slip ‡:</b> the middle line of slide 40 is written \\(y(x+2)+(x+2)dx\\) without a bracket around the whole sum. It means \\([y(x+2)+(x+2)]\\,dx\\). The next line of the slide is right.",
      "<b>Separate.</b> Divide by \\(x^2\\) and by \\((y+1)\\):\\[\\frac{y+2}{y+1}\\,dy=\\frac{x+2}{x^2}\\,dx\\]<b>Split each fraction</b> before integrating, because \\(y+2=(y+1)+1\\):\\[\\left(1+\\frac1{y+1}\\right)dy=\\left(\\frac1x+\\frac2{x^2}\\right)dx\\]",
      "<b>Integrate</b> (remember \\(\\int2x^{-2}dx=-\\frac2x\\)):\\[y+\\ln|y+1|=\\ln|x|-\\frac2x+c\\]The slide writes it without the absolute value bars: \\(y+\\ln(y+1)=\\ln x-\\frac2x+c\\).",
      "<b>Stop here:</b> \\(y\\) cannot be isolated, so the implicit answer is the final answer. The constant solution \\(y=-1\\) also satisfies the DE; it was lost when we divided by \\(y+1\\) ‡."
     ],
     "fig": [
      "ca-de-factor"
     ],
     "figAt": {
      "ca-de-factor": 3
     },
     "figH": {
      "ca-de-factor": "Factor first, then it is easy"
     }
    },
    {
     "h": "When ln|y| appears: y' = ky and y' = 3x²y",
     "pts": [
      "<b>Lecture 6 link:</b> it says that \\(y'=ky\\) has the solution \\(y=Ce^{kx}\\). Now you can prove it by separation:\\[\\frac{dy}{y}=k\\,dx\\]\\[\\ln|y|=kx+c\\]\\[y=Ce^{kx}\\]",
      "<b>From \\(\\ln|y|\\) to \\(y\\):</b> take \\(e\\) of both sides. The added constant becomes a <b>multiplied</b> constant, because \\(e^{kx+c}=e^c\\,e^{kx}\\). Call \\(\\pm e^c\\) by one letter \\(C\\). It is <b>not</b> \\(e^{kx}+C\\).",
      "<b>Two examples of Lecture 6:</b> \\(y'=\\frac13y\\) gives \\(y=Ce^{x/3}\\). And \\(y'=3y\\) with \\(f(0)=\\frac12\\) gives \\(C=\\frac12\\), so \\(y=\\frac12e^{3x}\\).",
      "<b>Practice (ours):</b> \\(y'=3x^2y\\).\\[\\frac{dy}{y}=3x^2\\,dx\\]\\[\\ln|y|=x^3+c\\]\\[y=Ce^{x^3}\\]Check: \\(y'=C\\cdot3x^2e^{x^3}=3x^2y\\)."
     ],
     "fig": [
      "ca-de-const"
     ],
     "figAt": {
      "ca-de-const": 1
     },
     "figH": {
      "ca-de-const": "C is multiplied, not added"
     }
    },
    {
     "h": "The M dx + N dy = 0 form, and common mistakes",
     "pts": [
      "<b>Practice (ours):</b> solve \\(xy^2\\,dx+(1+x^2)\\,dy=0\\).<br><b>Move one part</b> to the other side:\\[(1+x^2)\\,dy=-xy^2\\,dx\\]<b>Separate</b> (divide by \\(y^2(1+x^2)\\)):\\[\\frac{dy}{y^2}=-\\frac{x}{1+x^2}\\,dx\\]",
      "<b>Integrate:</b>\\[-\\frac1y=-\\frac12\\ln(1+x^2)+c\\]<b>Multiply by \\(-1\\)</b> (and call \\(-c\\) by \\(C\\)):\\[\\frac1y=\\frac12\\ln(1+x^2)+C\\]Check: \\(-\\frac{y'}{y^2}=\\frac{x}{1+x^2}\\), so \\((1+x^2)y'=-xy^2\\).",
      "<b>Mistake 1: forgetting the constant,</b> or adding it after solving for \\(y\\). \\(C\\) is written at the moment of integration.",
      "<b>Mistake 2: integrating before separating.</b> \\(\\int2xy^2\\,dx\\) is not \\(x^2y^2\\), because \\(y\\) changes with \\(x\\).",
      "<b>Mistake 3: losing the minus sign</b> in \\(\\int e^{-y}dy=-e^{-y}\\) and \\(\\int y^{-2}dy=-\\frac1y\\).",
      "<b>Mistake 4: separating a sum.</b> \\(y'=x+y\\) is not \\(dy-y=x\\,dx\\). Only factors can be moved by multiplying or dividing. The lecture teaches one method only, numbered \"(1) Separable\"; other methods are not in this file."
     ]
    }
   ],
   "cards": [
    [
     "Differential equation (DE)",
     "An equation that involves ordinary or partial derivatives."
    ],
    [
     "ODE and PDE: what is the difference?",
     "ODE: ordinary derivatives, one independent variable. PDE: partial derivatives, more than one independent variable."
    ],
    [
     "What is the solution of a DE?",
     "A function \\(y=f(x)\\) that satisfies the given DE."
    ],
    [
     "Explicit or implicit solution?",
     "Explicit: y is alone, as in \\(y=2\\sin x\\). Implicit: a relation between x and y, as in \\(\\ln x+e^{-y/x}+5=0\\)."
    ],
    [
     "The four classifications of DEs",
     "(i) Type (ODE or PDE), (ii) order, (iii) degree, (iv) linearity."
    ],
    [
     "Order of a DE",
     "The highest derivative in the given DE."
    ],
    [
     "Degree of a DE",
     "The highest exponent of the highest derivative appearing in the DE."
    ],
    [
     "Order and degree of \\((y''')^2+(y'')^5+y^7=y\\)",
     "Order 3, degree 2. The 5 and the 7 are not on the highest derivative."
    ],
    [
     "The two properties of a linear DE",
     "1- y and all its derivatives are of the first degree. 2- All the coefficients are functions of the independent variable x only, or constants."
    ],
    [
     "Three signs of a nonlinear DE",
     "A power on y or on a derivative; y multiplied by a derivative; y inside a function such as \\(e^y\\)."
    ],
    [
     "Homogeneous and non-homogeneous linear DE",
     "With all y terms on the left: \\(f(x)=0\\) is homogeneous, \\(f(x)\\ne0\\) is non-homogeneous."
    ],
    [
     "Three forms of a first order DE",
     "\\(\\frac{dy}{dx}=f(x,y)\\); \\(F(x,y,\\frac{dy}{dx})=0\\); \\(M(x,y)dx+N(x,y)dy=0\\)."
    ],
    [
     "Separable DE",
     "A DE that can be expressed as the product of a function of x and a function of y: \\(\\frac{dy}{dx}=g(x)\\cdot h(y)\\)."
    ],
    [
     "Steps of the separation method",
     "Factor; separate (y with dy, x with dx); integrate both sides; write one constant C; use the initial condition; find y if easy."
    ],
    [
     "Initial condition",
     "A condition of the form \\(y(x_0)=y_0\\) that the particular solution must satisfy."
    ],
    [
     "Initial-value problem (IVP)",
     "The problem of finding a solution of the differential equation that satisfies the initial condition."
    ],
    [
     "Solution of \\(y'=ky\\)",
     "\\(y=Ce^{kx}\\). The constant is multiplied, not added."
    ],
    [
     "How do you separate \\(e^{x+y-1}\\)?",
     "\\(e^{x+y-1}=e^x\\cdot e^{y-1}\\). Then \\(e^{1-y}\\,dy=e^x\\,dx\\)."
    ],
    [
     "Which solution can be lost when you separate?",
     "A constant solution that makes the divisor zero, such as \\(y=0\\) in \\(y'=2xy^2\\) ‡"
    ]
   ],
   "qa": [
    [
     "Define a differential equation. What is the difference between an ODE and a PDE? Give one example of each.",
     "A differential equation is an equation that involves ordinary or partial derivatives. If it involves ordinary derivatives (one independent variable) it is an ordinary differential equation (ODE), for example \\(\\frac{d^2y}{dx^2}+y=0\\). If it involves partial derivatives (more than one independent variable) it is a partial differential equation (PDE), for example \\(\\frac{\\partial u}{\\partial x}+\\frac{\\partial u}{\\partial y}=x^2+y^2\\)."
    ],
    [
     "Find the order and the degree of (a) \\((\\frac{d^2y}{dx^2})^5+y=0\\) and (b) \\((\\frac{d^3y}{dx^3})^2+(\\frac{d^2y}{dx^2})^5+y^7=y\\).",
     "(a) The highest derivative is the second, so the order is 2. Its exponent is 5, so the degree is 5. (b) The highest derivative is the third, so the order is 3. The exponent of that derivative is 2, so the degree is 2. The exponents 5 and 7 do not count, because they are not on the highest derivative.",
     "Lecture example"
    ],
    [
     "State the two properties of a linear DE, then classify \\(y'''+xy''+x^2y'=y\\), \\(yy'''+xy''+x^2y'=y\\) and \\(y'''+xy''+x^2y'=e^y\\).",
     "Properties: 1- y and all its derivatives are of the first degree. 2- All the coefficients are functions of the independent variable x only, or constants. The first equation is linear: its coefficients are 1, x, \\(x^2\\) and -1. The second is nonlinear: the coefficient of \\(y'''\\) is y. The third is nonlinear: y is inside \\(e^y\\), so it is not of the first degree.",
     "Lecture example"
    ],
    [
     "Solve the initial-value problem \\(\\frac{dy}{dx}=e^{x+y-1}\\), \\(y(0)=1\\).",
     "Split the power: \\[\\frac{dy}{dx}=e^x\\,e^{y-1}\\] Separate: \\[e^{1-y}\\,dy=e^x\\,dx\\] Integrate: \\[-e^{1-y}+c=e^x\\] Put x = 0, y = 1: \\(-1+c=1\\), so \\(c=2\\). The solution is \\[e^x+e^{1-y}-2=0\\]",
     "Lecture example"
    ],
    [
     "Solve \\(\\frac{dy}{dx}=2x(1+y^2)e^{x^2}\\).",
     "The equation is separable: \\[\\frac{dy}{1+y^2}=2xe^{x^2}\\,dx\\] On the right put \\(u=x^2\\), \\(du=2x\\,dx\\), so the integral is \\(\\int e^u\\,du=e^u\\). Then \\[\\tan^{-1}y=e^{x^2}+C\\]",
     "Lecture example"
    ],
    [
     "What is the difference between an explicit and an implicit solution? Show that \\(y=2\\sin x\\) is a solution of \\(y''+y=0\\).",
     "In an explicit solution y is alone: y = f(x). In an implicit solution x and y are mixed in one relation and y is not alone. Check: \\(y=2\\sin x\\), \\(y'=2\\cos x\\), \\(y''=-2\\sin x\\). Then \\(y''+y=-2\\sin x+2\\sin x=0\\), so the equation is satisfied. This solution is explicit."
    ],
    [
     "What are an initial condition and an initial-value problem? Solve \\(y'=x^2y\\), \\(y(0)=2\\).",
     "An initial condition has the form \\(y(x_0)=y_0\\). An initial-value problem is the problem of finding a solution of the DE that satisfies the initial condition. Solution: \\[\\frac{dy}{y}=x^2\\,dx\\] \\[\\ln|y|=\\frac{x^3}{3}+c\\] \\[y=Ce^{x^3/3}\\] At x = 0: \\(2=Ce^0=C\\). So \\(y=2e^{x^3/3}\\)."
    ],
    [
     "When is a linear DE homogeneous? Decide for \\(y''+3y=0\\), \\(y''+3y=\\sin x\\) and \\(y'''+xy''+x^2y'=y\\).",
     "Write all the terms with y and its derivatives on the left and f(x) on the right. If \\(f(x)=0\\) the DE is homogeneous; if \\(f(x)\\ne0\\) it is non-homogeneous. The first is homogeneous. The second is non-homogeneous because \\(f(x)=\\sin x\\). The third becomes \\(y'''+xy''+x^2y'-y=0\\), so it is homogeneous."
    ]
   ],
   "quiz": [
    {
     "q": "The order of the DE \\(\\left(\\frac{d^2y}{dx^2}\\right)^5+y=0\\) is:",
     "o": [
      [
       "5",
       "5 is the exponent of the derivative, so it is the degree, not the order."
      ],
      [
       "2",
       "Correct. The highest derivative in the equation is the second derivative."
      ],
      [
       "10",
       "This multiplies 2 by 5. The order and the exponent are never multiplied together."
      ],
      [
       "1",
       "1 is the power of y in the second term; the order looks at the derivatives only."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "The degree of the DE \\(\\left(\\frac{d^3y}{dx^3}\\right)^2+\\left(\\frac{d^2y}{dx^2}\\right)^5+y^7=y\\) is:",
     "o": [
      [
       "7",
       "7 is the power of y itself. The degree is read from the highest derivative."
      ],
      [
       "5",
       "5 is the power of the second derivative, but the highest derivative here is the third."
      ],
      [
       "2",
       "Correct. The highest derivative is the third one and its exponent is 2."
      ],
      [
       "3",
       "3 is the order of the equation (the highest derivative), not its degree."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "Which one of these equations is linear?",
     "o": [
      [
       "\\(yy'''+xy''+x^2y'=y\\)",
       "The coefficient of the third derivative is y, but coefficients must depend on x only."
      ],
      [
       "\\(y'''+xy''+x^2y'=e^y\\)",
       "Here y is inside an exponential, so y is not of the first degree."
      ],
      [
       "\\((y''')^2+(y'')^5+y^7=y\\)",
       "The powers 2, 5 and 7 break the first property: everything must be of the first degree."
      ],
      [
       "\\(y'''+xy''+x^2y'=y\\)",
       "Correct. y and its derivatives are of the first degree and the coefficients are functions of x or constants."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "The equation \\(\\frac{\\partial^3u}{\\partial x^3}+\\frac{\\partial u}{\\partial y}=x^2+y^2\\) is:",
     "o": [
      [
       "a PDE of order 3 and degree 1",
       "Correct. It has partial derivatives, the highest is the third, and its exponent is 1."
      ],
      [
       "an ODE of order 3 and degree 1",
       "The order and degree fit, but the symbol of partial derivatives and two independent variables make it a PDE."
      ],
      [
       "a PDE of order 1 and degree 3",
       "This swaps the two numbers: the 3 shows a third derivative, not a cube."
      ],
      [
       "a PDE of order 2 and degree 2",
       "The 2 comes from the squares of x and y on the right, which have nothing to do with order or degree."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Which function satisfies \\(\\frac{d^2y}{dx^2}+y=0\\)?",
     "o": [
      [
       "\\(y=e^x\\)",
       "Here the second derivative is again the same exponential, so the sum is twice it, never zero."
      ],
      [
       "\\(y=2\\sin x\\)",
       "Correct. The second derivative is \\(-2\\sin x\\), and adding y gives zero."
      ],
      [
       "\\(y=\\sin2x\\)",
       "Its second derivative is \\(-4\\sin2x\\) by the chain rule, so the sum is \\(-3\\sin2x\\), not zero."
      ],
      [
       "\\(y=x^2\\)",
       "Its second derivative is 2, so the sum is \\(2+x^2\\), which is never zero."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "The solution of the IVP \\(\\frac{dy}{dx}=e^{x+y-1}\\), \\(y(0)=1\\) is:",
     "o": [
      [
       "\\(e^x-e^{1-y}=0\\)",
       "The minus sign of the integral of \\(e^{1-y}\\) was lost, which gives the wrong sign and constant 0."
      ],
      [
       "\\(e^x+e^{1-y}=0\\)",
       "The constant was forgotten. At x = 0, y = 1 the left side is 2, not 0."
      ],
      [
       "\\(e^x+e^{1-y}-2=0\\)",
       "Correct. Integration gives \\(e^x=-e^{1-y}+c\\), and the condition gives c = 2."
      ],
      [
       "\\(e^x+e^{y-1}-2=0\\)",
       "Dividing by \\(e^{y-1}\\) must change the sign of the power to \\(1-y\\). This kept the old power."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "The solution of \\(\\frac{dy}{dx}=2x(1+y^2)e^{x^2}\\) is:",
     "o": [
      [
       "\\(\\tan^{-1}y=e^{x^2}+C\\)",
       "Correct. The left integral is the inverse tangent, and \\(u=x^2\\) gives the right one."
      ],
      [
       "\\(\\ln(1+y^2)=e^{x^2}+C\\)",
       "A logarithm needs 2y in the numerator. The integral of \\(\\frac{1}{1+y^2}\\) is the inverse tangent."
      ],
      [
       "\\(\\tan^{-1}y=x^2e^{x^2}+C\\)",
       "This integrates 2x and keeps the exponential as if it were a constant. It needs the substitution \\(u=x^2\\)."
      ],
      [
       "\\(\\tan^{-1}y=2e^{x^2}+C\\)",
       "The factor 2x is used up in \\(du=2x\\,dx\\), so no 2 stays in front."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "A condition of the form \\(y(x_0)=y_0\\) is called:",
     "o": [
      [
       "a homogeneous condition",
       "Homogeneous describes a linear DE whose right side f(x) is zero, not a condition on y."
      ],
      [
       "an implicit solution",
       "An implicit solution is a relation between x and y that satisfies the DE, not a value at one point."
      ],
      [
       "a separable condition",
       "Separable describes a DE that is a product of an x function and a y function."
      ],
      [
       "an initial condition",
       "Correct. It gives the value of y at one point, and it fixes the constant C."
      ]
     ],
     "a": 3
    },
    {
     "q": "The solution of \\(\\frac{dy}{dx}=3x^2y\\) is:",
     "o": [
      [
       "\\(y=e^{x^3}+C\\)",
       "The constant must be multiplied: \\(e^{x^3+c}=e^c\\,e^{x^3}\\). An added constant does not satisfy the DE."
      ],
      [
       "\\(y=Ce^{x^3}\\)",
       "Correct. \\(\\ln|y|=x^3+c\\), so y is a constant times \\(e^{x^3}\\)."
      ],
      [
       "\\(y=x^3+C\\)",
       "This ignores the y on the right side and solves \\(y'=3x^2\\) instead."
      ],
      [
       "\\(y=Ce^{6x}\\)",
       "This differentiated \\(3x^2\\) to get 6x. The right side must be integrated, which gives \\(x^3\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "The solution of \\(\\frac{dy}{dx}=\\frac xy\\), \\(y(0)=3\\) is:",
     "o": [
      [
       "\\(y=x+3\\)",
       "This gives \\(y'=1\\), but \\(\\frac xy\\) is not 1. The root of a sum cannot be taken term by term."
      ],
      [
       "\\(y=\\sqrt{x^2+3}\\)",
       "At x = 0 this gives \\(\\sqrt3\\), not 3. The constant must be \\(3^2=9\\)."
      ],
      [
       "\\(y=\\sqrt{x^2+9}\\)",
       "Correct. \\(y\\,dy=x\\,dx\\) gives \\(y^2=x^2+C\\), and the condition gives C = 9."
      ],
      [
       "\\(y=3e^{x^2/2}\\)",
       "This is the solution of \\(y'=xy\\), where y is multiplied. Here y is in the denominator."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which one of these equations is <b>not</b> separable?",
     "o": [
      [
       "\\(y'=xy+x\\)",
       "It is separable: take x out and it becomes \\(x(y+1)\\), a product."
      ],
      [
       "\\(y'=x+y\\)",
       "Correct. It is a sum with no common factor, so it cannot be a function of x times a function of y."
      ],
      [
       "\\(y'=e^{x-y}\\)",
       "It is separable: the power splits into \\(e^x\\cdot e^{-y}\\), a product."
      ],
      [
       "\\(y'=\\frac{x^2+1}{y}\\)",
       "It is separable: it is \\((x^2+1)\\) times \\(\\frac1y\\). The sum is in x only, so it does no harm."
      ]
     ],
     "a": 1
    },
    {
     "q": "The solution of \\((1+x^2)\\frac{dy}{dx}=xy\\) is:",
     "o": [
      [
       "\\(y=C\\sqrt{1+x^2}\\)",
       "Correct. \\(\\ln|y|=\\frac12\\ln(1+x^2)+c\\), and the half becomes a square root."
      ],
      [
       "\\(y=C(1+x^2)\\)",
       "The factor one half was lost: the numerator is x, not 2x, so the integral is \\(\\frac12\\ln(1+x^2)\\)."
      ],
      [
       "\\(y=\\sqrt{1+x^2}+C\\)",
       "The constant comes from the logarithm, so it is multiplied by the root, not added to it."
      ],
      [
       "\\(y=Ce^{\\tan^{-1}x}\\)",
       "This needs \\(\\frac{1}{1+x^2}\\) alone on the right. Here there is also an x in the numerator."
      ]
     ],
     "a": 0
    },
    {
     "q": "The order and degree of \\((y')^4+y'''=x\\) are:",
     "o": [
      [
       "order 1, degree 4",
       "This reads the first derivative because of its big power. The highest derivative is the third."
      ],
      [
       "order 3, degree 4",
       "The order is right, but the 4 is on the first derivative, not on the third."
      ],
      [
       "order 4, degree 1",
       "4 is a power here, not a fourth derivative, so it cannot be the order."
      ],
      [
       "order 3, degree 1",
       "Correct. The highest derivative is the third and its exponent is 1."
      ]
     ],
     "a": 3
    },
    {
     "q": "The solution of \\(\\frac{dy}{dx}=2xe^{-y}\\), \\(y(0)=0\\) is:",
     "o": [
      [
       "\\(y=\\ln(x^2)\\)",
       "The constant was forgotten. This is not even defined at x = 0, where y must be 0."
      ],
      [
       "\\(y=\\ln(x^2)+1\\)",
       "The constant was added after taking the logarithm. It must be written at the integration step."
      ],
      [
       "\\(y=\\ln(x^2+1)\\)",
       "Correct. \\(e^y\\,dy=2x\\,dx\\) gives \\(e^y=x^2+C\\), and the condition gives C = 1."
      ],
      [
       "\\(y=e^{x^2}-1\\)",
       "This fits the condition, but \\(e^y=x^2+C\\) is solved by a logarithm, not by another exponential."
      ]
     ],
     "a": 2
    },
    {
     "q": "Whether a DE is an ODE or a PDE depends on the number of independent variables.",
     "o": [
      [
       "True",
       "Correct. One independent variable gives an ODE; more than one gives partial derivatives, a PDE."
      ],
      [
       "False",
       "The lecture states exactly this rule: the two types are divided according to the number of independent variables."
      ]
     ],
     "a": 0
    },
    {
     "q": "The linear DE \\(y''+y=x^2\\) is homogeneous.",
     "o": [
      [
       "True",
       "Homogeneous needs the right side f(x) to be zero, and here it is \\(x^2\\)."
      ],
      [
       "False",
       "Correct. Here \\(f(x)=x^2\\), which is not zero, so the DE is non-homogeneous."
      ]
     ],
     "a": 1
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam 2025/2026",
   "meta": "First term final · 2 hours · 60 marks · BS 101 Calculus · Dr. Shereen Magdy, Dr. Marwa Yahya",
   "note": "Transcribed from two clear photos of all 4 printed pages. There is no official key. A student wrote a short pencil solution beside question 19, and there is a light pencil stroke at question 25; every answer here is solved from the lectures and checked by computer. The paper writes intervals as ]a, b[ for an open interval, which is the same as (a, b). In Question 1 item 9 all the choices are printed with x inside the limit although the question says \"at x = a\" (see the note in its answer).",
   "sections": [
    {
     "title": "Question 1 · Multiple choice",
     "marks": "30 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The domain of the function \\(f(x)=x^7+2x+5\\) is",
       "o": [
        "\\(\\mathbb{R}\\)",
        "\\(4\\)",
        "\\(\\mathbb{R}\\setminus\\{3\\}\\)",
        "\\(\\mathbb{R}\\setminus\\{1\\}\\)"
       ],
       "a": 0,
       "why": "Correct. It is a polynomial: there is no denominator and no root, so every real number is allowed. (L1, Polynomial Functions and Domain)",
       "ow": [
        null,
        "A domain is a set of allowed x values, not a single number such as 4.",
        "Nothing goes wrong at \\(x=3\\): \\(f(3)=2187+6+5=2198\\), so 3 must not be removed.",
        "Nothing goes wrong at \\(x=1\\): \\(f(1)=1+2+5=8\\), so 1 must not be removed."
       ]
      },
      {
       "type": "mcq",
       "q": "If \\(y=(x^4-7x+1)^{30}\\), then \\(\\frac{dy}{dx}=\\)",
       "o": [
        "\\(30(4x^3-7)(x^4-7x+1)^{30}\\)",
        "\\(210(4x^3-7)(x^4-7x+1)^{29}\\)",
        "\\(120(4x^3-7)(x^4-7x+1)^{29}\\)",
        "\\(30(4x^3-7)(x^4-7x+1)^{29}\\)"
       ],
       "a": 3,
       "why": "Correct. General power rule: bring the power down, reduce it by one, then multiply by the derivative of the inside, \\(4x^3-7\\). (L3, Rules of Differentiation)",
       "ow": [
        "The power was not reduced: after bringing 30 down the bracket must have power 29, not 30.",
        "The number in front is wrong: 210 is \\(30\\times 7\\), but the 7 is already inside the factor \\(4x^3-7\\).",
        "The number in front is wrong: 120 is \\(30\\times 4\\), but the 4 is already inside the factor \\(4x^3-7\\).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The slope of the function \\(f(x)=5x+1\\) is",
       "o": [
        "5",
        "2",
        "3",
        "4"
       ],
       "a": 0,
       "why": "Correct. In \\(y=mx+b\\) the slope is m, the number multiplied by x, so \\(m=5\\). The derivative gives the same: \\(f'(x)=5\\). (L3, Nonvertical Lines)",
       "ow": [
        null,
        "A slope of 2 belongs to a line like \\(y=2x+1\\); here y rises 5 for each step of 1 in x.",
        "From \\(x=0\\) to \\(x=1\\) the function goes from 1 to 6, a rise of 5, not 3.",
        "4 comes from \\(5-1\\); the constant 1 is the y-intercept and never changes the slope."
       ]
      },
      {
       "type": "mcq",
       "q": "The domain of the function \\(f(x)=\\frac{1}{x-4}\\) is",
       "o": [
        "\\(\\mathbb{R}\\)",
        "\\(\\mathbb{R}/\\{4\\}\\)",
        "4",
        "7"
       ],
       "a": 1,
       "why": "Correct. The denominator is zero only at \\(x=4\\), so we remove 4 from the real numbers. (The paper writes / for \"without\".) (L1, Domain of a Function)",
       "ow": [
        "At \\(x=4\\) we get \\(\\frac10\\), which is not defined, so the domain cannot be all real numbers.",
        null,
        "4 is the only number that is <b>not</b> allowed; this option gives exactly the excluded value.",
        "7 is one allowed input (\\(f(7)=\\frac13\\)), but the domain is the set of all allowed inputs."
       ]
      },
      {
       "type": "mcq",
       "q": "The slope of the line passing through the point (0,4) and (4,20)?",
       "o": [
        "4",
        "3",
        "5",
        "1"
       ],
       "a": 0,
       "why": "Correct. The slope is the change in y over the change in x: \\(m=\\frac{y_2-y_1}{x_2-x_1}=\\frac{20-4}{4-0}=\\frac{16}{4}=4\\). (L3, Slope Property 2)",
       "ow": [
        null,
        "With slope 3, moving 4 steps from (0,4) reaches \\(y=16\\), not 20.",
        "5 is \\(\\frac{20}{4}\\): the first y value was not subtracted from the second.",
        "With slope 1, moving 4 steps from (0,4) reaches \\(y=8\\), not 20."
       ]
      },
      {
       "type": "mcq",
       "q": "The domain of \\(\\frac{x}{\\sqrt{x^2-9}}\\) is",
       "o": [
        "\\(]-\\infty,-3[\\,\\cup\\,]3,\\infty[\\)",
        "\\([-3,3[\\)",
        "\\(]3,5[\\)",
        "\\([2,1]\\)"
       ],
       "a": 0,
       "why": "Correct. The root is in the denominator, so \\(x^2-9\\gt 0\\), that is \\(x\\lt -3\\) or \\(x\\gt 3\\). (L1, Domain of a Function)",
       "ow": [
        null,
        "Inside this interval the root fails: at \\(x=0\\) we get \\(\\sqrt{-9}\\), which is not a real number.",
        "These numbers are allowed, but so are 10 and −4, so it is only a small part of the domain. (The paper prints a dot, ]3.5[, clearly meant as ]3,5[.)",
        "This is not a proper interval (it starts at 2 and ends at 1), and at \\(x=2\\) the root is \\(\\sqrt{-5}\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The derivative of \\(f(x)=4x^3\\) is",
       "o": [
        "\\(12x^2\\)",
        "\\(5x^2\\)",
        "\\(10x\\)",
        "2"
       ],
       "a": 0,
       "why": "Correct. Power rule: \\(4\\cdot 3x^{3-1}=12x^2\\). (L3, Differentiation Examples)",
       "ow": [
        null,
        "The number in front must be the product 4 times 3. Test at \\(x=1\\): the true derivative is \\(12\\), but this option gives \\(5\\).",
        "The power must fall from 3 to 2, not to 1. Test at \\(x=1\\): the true derivative is \\(12\\), but this option gives \\(10\\).",
        "A constant derivative belongs to a straight line only. Test at \\(x=1\\): the true derivative is \\(12\\), but this option gives \\(2\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int\\frac1x\\,dx\\) is",
       "o": [
        "\\(2+c\\)",
        "\\(\\ln x+c\\)",
        "\\(3x+c\\)",
        "\\(4x\\)"
       ],
       "a": 1,
       "why": "Correct. The derivative of \\(\\ln x\\) is \\(\\frac1x\\), so the integral is \\(\\ln|x|+c\\) (the paper writes it without the absolute value). (L7, integration formula 3)",
       "ow": [
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2\\right)=0\\), which is not the integrand \\(\\frac1x\\).",
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(3x\\right)=3\\), which is not the integrand \\(\\frac1x\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(4x\\right)=4\\), which is not the integrand \\(\\frac1x\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The definition of the derivative for the function \\(f(x)\\) at \\(x=a\\) is",
       "o": [
        "\\(f'(a)=\\frac{f(x)-f(a)}{a}\\)",
        "\\(f'(a)=\\lim_{x\\to a}\\frac{f(x)-f(a)}{a}\\)",
        "\\(f'(a)=\\lim_{x\\to a}\\frac{f(x+h)-f(a)}{a}\\)",
        "\\(f'(a)=\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}\\)"
       ],
       "a": 3,
       "why": "Correct. The derivative is the limit of the difference quotient as h goes to 0, with h in the denominator. Strictly, at \\(x=a\\) it should be written \\(\\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}\\); this is the option that has the right form. (L3, Definition of the Derivative as Limit)",
       "ow": [
        "There is no limit, so this is not a derivative, and the denominator should be \\(x-a\\), not \\(a\\).",
        "The denominator should be \\(x-a\\). With the constant \\(a\\) below, the limit is just 0 for a continuous function.",
        "It mixes the two forms: h appears but x goes to a, and the denominator is \\(a\\) instead of h.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int e^{2x}\\,dx\\) is",
       "o": [
        "\\(2x\\)",
        "\\(\\frac12e^{2x}+c\\)",
        "\\(e^{2x}+c\\)",
        "\\(5x\\)"
       ],
       "a": 1,
       "why": "Correct. \\(\\int e^{kx}\\,dx=\\frac1k e^{kx}+c\\) with \\(k=2\\). (L7, integration formula 12)",
       "ow": [
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2x\\right)=2\\), which is not the integrand \\(e^{2x}\\).",
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(e^{2x}\\right)=2e^{2x}\\), which is not the integrand \\(e^{2x}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(5x\\right)=5\\), which is not the integrand \\(e^{2x}\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The derivative of \\(f(x)=7\\) is",
       "o": [
        "0",
        "1",
        "2",
        "4"
       ],
       "a": 0,
       "why": "Correct. A constant never changes, so its rate of change is zero: its graph is a horizontal line. (L3, Differentiation Examples)",
       "ow": [
        null,
        "1 is the derivative of \\(x\\), not of a constant; the graph of \\(y=7\\) is flat.",
        "2 is the derivative of \\(2x\\); the function 7 does not rise at all when x increases.",
        "4 is the derivative of \\(4x\\); a horizontal line has slope 0, not 4."
       ]
      },
      {
       "type": "mcq",
       "q": "The domain of \\(f(x)=\\sqrt{x-5}\\) is",
       "o": [
        "\\([5,\\infty[\\)",
        "\\(]5,\\infty[\\)",
        "\\([2,\\infty]\\)",
        "\\([4,\\infty]\\)"
       ],
       "a": 0,
       "why": "Correct. We need \\(x-5\\ge 0\\), so \\(x\\ge 5\\), and 5 itself is allowed because \\(\\sqrt0=0\\). (L1, Domain of a Function)",
       "ow": [
        null,
        "The open bracket throws away \\(x=5\\), but \\(f(5)=\\sqrt0=0\\) is defined, so 5 must be included.",
        "It lets in \\(x=2\\), where the root is \\(\\sqrt{-3}\\), which is not a real number.",
        "It lets in \\(x=4\\), where the root is \\(\\sqrt{-1}\\), which is not a real number."
       ]
      },
      {
       "type": "mcq",
       "q": "The derivative of \\(f(x)=x^2e^x\\) is",
       "o": [
        "\\(e^{-x}\\)",
        "\\(x^2e^x+2xe^x\\)",
        "\\(2x\\)",
        "\\(4x\\)"
       ],
       "a": 1,
       "why": "Correct. Product rule: the first times the derivative of the second, plus the second times the derivative of the first. (L4, Product Rule; L6, derivative of \\(e^x\\))",
       "ow": [
        "Here \\(x^2\\) disappeared and the sign of the exponent changed; the product rule gives two terms that both contain \\(e^x\\). Test at \\(x=1\\): the true derivative is \\(8.155\\), but this option gives \\(0.368\\).",
        null,
        "It differentiates \\(x^2\\) only and forgets \\(e^x\\). Test at \\(x=1\\): the true derivative is \\(8.155\\), but this option gives \\(2\\).",
        "The factor \\(e^x\\) can never disappear when we differentiate. Test at \\(x=1\\): the true derivative is \\(8.155\\), but this option gives \\(4\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The equation of the line through the points \\((3,1)\\) and \\((4,-1)\\) is",
       "o": [
        "\\(y=-2(x-3)+1\\)",
        "\\(y=2x\\)",
        "\\(y=4x+1\\)",
        "\\(y=5x\\)"
       ],
       "a": 0,
       "why": "Correct. \\(m=\\frac{-1-1}{4-3}=-2\\), then \\(y-1=-2(x-3)\\). (L3, Slope Properties 2 and 3; also solved in the First rev)",
       "ow": [
        null,
        "At \\(x=3\\) it gives \\(y=6\\), not 1, so the line does not pass through (3,1).",
        "At \\(x=3\\) it gives \\(y=13\\), not 1, so the line does not pass through (3,1).",
        "At \\(x=3\\) it gives \\(y=15\\), not 1, so the line does not pass through (3,1)."
       ]
      },
      {
       "type": "mcq",
       "q": "The derivative of \\(f(x)=\\ln(x+1)\\) is",
       "o": [
        "\\(2x\\)",
        "\\(\\frac{1}{(x+1)}\\)",
        "\\(4x\\)",
        "\\(3x+1\\)"
       ],
       "a": 1,
       "why": "Correct. \\(\\frac{d}{dx}\\ln g(x)=\\frac{g'(x)}{g(x)}\\), and here \\(g(x)=x+1\\) with \\(g'(x)=1\\). (L6, Derivative Rules for Natural Logarithms)",
       "ow": [
        "This is the derivative of \\(x^2\\), not of a logarithm. Test at \\(x=1\\): the true derivative is \\(0.5\\), but this option gives \\(2\\).",
        null,
        "This is the derivative of \\(2x^2\\). The derivative of \\(\\ln(x+1)\\) must have \\(x+1\\) in the bottom. Test at \\(x=1\\): the true derivative is \\(0.5\\), but this option gives \\(4\\).",
        "A straight line that grows with \\(x\\), but the slope of \\(\\ln(x+1)\\) gets smaller as \\(x\\) grows. Test at \\(x=1\\): the true derivative is \\(0.5\\), but this option gives \\(4\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The slope of the function \\(f(x)=10x+5\\) is",
       "o": [
        "4",
        "5",
        "3",
        "10"
       ],
       "a": 3,
       "why": "Correct. In \\(y=mx+b\\) the slope is the number multiplied by x, so \\(m=10\\). (L3, Nonvertical Lines)",
       "ow": [
        "When x goes from 0 to 1, f goes from 5 to 15: the rise is 10, not 4.",
        "5 is the y-intercept (the value at \\(x=0\\)), not the slope.",
        "A slope of 3 would give \\(f(1)=8\\), but \\(f(1)=15\\), so the rise per step is 10.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The derivative of \\(f(x)=3x^2+4\\) is",
       "o": [
        "\\(4x\\)",
        "\\(6x\\)",
        "5",
        "4"
       ],
       "a": 1,
       "why": "Correct. \\(3\\cdot 2x=6x\\), and the derivative of the constant 4 is 0. (L3, Rules of Differentiation)",
       "ow": [
        "Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(4\\).",
        null,
        "Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(5\\).",
        "The constant 4 disappears when we differentiate; it does not stay. Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(4\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int dx\\) is",
       "o": [
        "\\(5x\\)",
        "\\(x+c\\)",
        "\\(2x+1+c\\)",
        "\\(7x\\)"
       ],
       "a": 1,
       "why": "Correct. \\(\\int dx=\\int 1\\,dx=x+c\\). (L7, integration formula 1 and Example 1.1 d)",
       "ow": [
        "Differentiate it back: \\(\\frac{d}{dx}\\left(5x\\right)=5\\), which is not the integrand \\(1\\).",
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2x+1\\right)=2\\), which is not the integrand \\(1\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(7x\\right)=7\\), which is not the integrand \\(1\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The area under the curve \\(y=x+1\\) and the x-axis from \\(x=0\\) to \\(x=2\\) is",
       "o": [
        "2",
        "3",
        "4",
        "6"
       ],
       "a": 2,
       "why": "Correct. The curve is above the axis, so the area is the integral: \\(\\int_0^2(x+1)\\,dx=\\left[\\frac{x^2}{2}+x\\right]_0^2=2+2=4\\). (L7, area under a curve)",
       "ow": [
        "2 is only the part \\(\\int_0^2 x\\,dx\\); the area of the constant 1, which is also 2, was forgotten.",
        "3 is the height of the curve at \\(x=2\\), not the area under it.",
        null,
        "6 is \\(2\\times 3\\), the full rectangle; the region is a trapezium with area \\(\\frac{1+3}{2}\\times 2=4\\)."
       ],
       "key": "A student circled c) 4 and wrote the working beside it; it agrees with this answer."
      },
      {
       "type": "mcq",
       "q": "The derivative of \\(f(x)=e^x\\) is",
       "o": [
        "\\(e^x\\)",
        "\\(3x\\)",
        "\\(5x+1\\)",
        "4"
       ],
       "a": 0,
       "why": "Correct. \\(e^x\\) is the function that equals its own derivative. (L6, The Derivatives of \\(b^x\\) and \\(e^x\\))",
       "ow": [
        null,
        "This is the derivative of \\(\\frac32x^2\\); the exponential cannot disappear. Test at \\(x=0\\): the true derivative is \\(1\\), but this option gives \\(0\\).",
        "A straight line cannot be the derivative of \\(e^x\\). It only agrees at \\(x=0\\) by chance. Test at \\(x=1\\): the true derivative is \\(2.718\\), but this option gives \\(6\\).",
        "A constant is the derivative of a straight line such as \\(4x\\), but the slope of \\(e^x\\) changes with \\(x\\). Test at \\(x=0\\): the true derivative is \\(1\\), but this option gives \\(4\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int\\frac{1}{x+1}\\,dx\\) is",
       "o": [
        "\\(\\ln(x+1)+c\\)",
        "\\(2x+c\\)",
        "\\(3x+c\\)",
        "\\(4x\\)"
       ],
       "a": 0,
       "why": "Correct. The top is the derivative of the bottom, so \\(\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+c\\). (L7, section rule for \\(f'/f\\); L9, substitution \\(u=x+1\\))",
       "ow": [
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2x\\right)=2\\), which is not the integrand \\(\\frac{1}{x+1}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(3x\\right)=3\\), which is not the integrand \\(\\frac{1}{x+1}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(4x\\right)=4\\), which is not the integrand \\(\\frac{1}{x+1}\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The domain of \\(f(x)=\\sqrt{x-6}\\) is",
       "o": [
        "\\([6,0]\\)",
        "\\([6,\\infty[\\)",
        "\\(]6,1[\\)",
        "\\(2x\\)"
       ],
       "a": 1,
       "why": "Correct. We need \\(x-6\\ge 0\\), so \\(x\\ge 6\\), with 6 included. (L1, Domain of a Function)",
       "ow": [
        "It is not a proper interval (6 is bigger than 0), and at \\(x=0\\) the root is \\(\\sqrt{-6}\\).",
        null,
        "It is not a proper interval (6 is bigger than 1), and at \\(x=1\\) the root is \\(\\sqrt{-5}\\).",
        "\\(2x\\) is an expression, not a set of allowed x values, so it cannot be a domain."
       ]
      },
      {
       "type": "mcq",
       "q": "The derivative of \\(f(x)=\\frac{x}{x+1}\\) is",
       "o": [
        "\\(\\frac{1}{(x+1)^2}\\)",
        "\\(x+1\\)",
        "\\(2x\\)",
        "\\(4x\\)"
       ],
       "a": 0,
       "why": "Correct. Quotient rule: \\(\\frac{(1)(x+1)-(x)(1)}{(x+1)^2}=\\frac{1}{(x+1)^2}\\). (L4, Quotient Rule)",
       "ow": [
        null,
        "This is only the denominator of the function. Test at \\(x=1\\): the true derivative is \\(0.25\\), but this option gives \\(2\\).",
        "Test at \\(x=1\\): the true derivative is \\(0.25\\), but this option gives \\(2\\).",
        "Test at \\(x=1\\): the true derivative is \\(0.25\\), but this option gives \\(4\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The derivative of \\(f(x)=e^{2x+1}\\) is",
       "o": [
        "\\(e^x\\)",
        "\\(2e^{2x+1}\\)",
        "2",
        "\\(5x\\)"
       ],
       "a": 1,
       "why": "Correct. Chain rule: \\(\\frac{d}{dx}e^{g(x)}=e^{g(x)}g'(x)\\), and \\(g'(x)=2\\). (L6, Chain Rule for \\(e^{g(x)}\\))",
       "ow": [
        "The power must stay as it is. Test at \\(x=0\\): the true derivative is \\(5.437\\), but this option gives \\(1\\).",
        null,
        "This is only the derivative of the power. Test at \\(x=0\\): the true derivative is \\(5.437\\), but this option gives \\(2\\).",
        "This is the derivative of \\(\\frac52x^2\\); the exponential must stay in the answer. Test at \\(x=0\\): the true derivative is \\(5.437\\), but this option gives \\(0\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The area under the curve \\(y=x^2\\) from \\(x=0\\) to \\(x=1\\) is",
       "o": [
        "\\(\\frac12\\)",
        "\\(\\frac13\\)",
        "\\(\\frac14\\)",
        "1"
       ],
       "a": 1,
       "why": "Correct. The curve is above the axis, so the area is the integral: \\(\\int_0^1x^2\\,dx=\\left[\\frac{x^3}{3}\\right]_0^1=\\frac13\\). (L7, area under a curve)",
       "ow": [
        "\\(\\frac12\\) is the area under \\(y=x\\) from 0 to 1; the curve \\(y=x^2\\) lies below that line.",
        null,
        "\\(\\frac14\\) is \\(\\int_0^1x^3\\,dx\\), the area under the cubic, not the square.",
        "1 is the area of the whole unit square; the region under the curve is only a part of it."
       ],
       "key": "A light pencil stroke stands above choice a) on the photo. If it is a chosen answer it is wrong: the area is 1/3, choice b."
      },
      {
       "type": "mcq",
       "q": "The derivative of \\(f(x)=\\sqrt{x+2}\\) is",
       "o": [
        "\\(2x\\)",
        "\\(\\frac{1}{2\\sqrt{x+2}}\\)",
        "\\(4x\\)",
        "\\(7x\\)"
       ],
       "a": 1,
       "why": "Correct. Write it as \\((x+2)^{1/2}\\), then \\(\\frac12(x+2)^{-1/2}\\cdot 1\\). (L3, General power rule)",
       "ow": [
        "Test at \\(x=2\\): the true derivative is \\(0.25\\), but this option gives \\(4\\).",
        null,
        "Test at \\(x=2\\): the true derivative is \\(0.25\\), but this option gives \\(8\\).",
        "Test at \\(x=2\\): the true derivative is \\(0.25\\), but this option gives \\(14\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The derivative of \\(f(x)=\\ln(6x+1)\\) is",
       "o": [
        "\\(\\frac{6}{(6x+1)}\\)",
        "1",
        "\\(2x\\)",
        "\\(3x+1\\)"
       ],
       "a": 0,
       "why": "Correct. \\(\\frac{g'(x)}{g(x)}\\) with \\(g(x)=6x+1\\) and \\(g'(x)=6\\). (L6, Derivative Rules for Natural Logarithms)",
       "ow": [
        null,
        "A constant is the derivative of a straight line such as \\(x\\). For \\(\\ln(6x+1)\\) the bracket must stay in the bottom. Test at \\(x=0\\): the true derivative is \\(6\\), but this option gives \\(1\\).",
        "This is the derivative of \\(x^2\\), not of a logarithm. Test at \\(x=0\\): the true derivative is \\(6\\), but this option gives \\(0\\).",
        "A straight line that grows with \\(x\\), but \\(\\frac{g'}{g}\\) is a fraction that gets smaller. Test at \\(x=0\\): the true derivative is \\(6\\), but this option gives \\(1\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The derivative of \\(f(x)=x^2+2x\\) is",
       "o": [
        "\\(2x\\)",
        "\\(2x+2\\)",
        "\\(4x\\)",
        "\\(5x\\)"
       ],
       "a": 1,
       "why": "Correct. Differentiate term by term: \\(x^2\\to 2x\\) and \\(2x\\to 2\\). (L3, Sum rule)",
       "ow": [
        "The derivative of the second term is missing. Test at \\(x=0\\): the true derivative is \\(2\\), but this option gives \\(0\\).",
        null,
        "Test at \\(x=0\\): the true derivative is \\(2\\), but this option gives \\(0\\).",
        "Test at \\(x=0\\): the true derivative is \\(2\\), but this option gives \\(0\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The derivative of \\(f(x)=9x+1\\) is",
       "o": [
        "5",
        "9",
        "7",
        "3"
       ],
       "a": 1,
       "why": "Correct. The derivative of \\(9x\\) is 9 and the derivative of 1 is 0. (L3, Rules of Differentiation)",
       "ow": [
        "The line rises 9 for every step of 1 in x: \\(f(1)-f(0)=10-1=9\\), not 5.",
        null,
        "The slope is the number multiplied by x, which is 9; 7 does not appear in this function.",
        "3 is the square root of 9; no root is taken when we differentiate \\(9x\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int\\frac{1}{1+x^2}\\,dx\\) is",
       "o": [
        "\\(\\ln(x^2+1)\\)",
        "\\(\\tan^{-1}x+c\\)",
        "\\(\\cos^{-1}x+c\\)",
        "\\(\\sec^{-1}x+c\\)"
       ],
       "a": 1,
       "why": "Correct. The derivative of \\(\\tan^{-1}x\\) is \\(\\frac{1}{1+x^2}\\). (L7, integration formula 16 with \\(a=1\\))",
       "ow": [
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\ln(x^2+1)\\right)=\\frac{2x}{x^2+1}\\), which is not the integrand \\(\\frac{1}{1+x^2}\\).",
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos^{-1}x\\right)=\\frac{-1}{\\sqrt{1-x^2}}\\), which is not the integrand \\(\\frac{1}{1+x^2}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sec^{-1}x\\right)=\\frac{1}{|x|\\sqrt{x^2-1}}\\), which is not the integrand \\(\\frac{1}{1+x^2}\\)."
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
       "q": "a) Evaluate the value of integration: i) \\(\\int x\\ln x\\,dx\\)",
       "ans": "Use integration by parts. Take \\(u\\) as the logarithm (we cannot integrate it directly).\\[\\int u\\,dv=uv-\\int v\\,du\\]\\[u=\\ln x,\\quad du=\\frac1x\\,dx\\]\\[dv=x\\,dx,\\quad v=\\frac{x^2}{2}\\]Substitute.\\[\\int x\\ln x\\,dx=\\frac{x^2}{2}\\ln x-\\int\\frac{x^2}{2}\\cdot\\frac1x\\,dx\\]\\[=\\frac{x^2}{2}\\ln x-\\frac12\\int x\\,dx\\]\\[=\\frac{x^2}{2}\\ln x-\\frac{x^2}{4}+c\\]Check: the derivative is \\(x\\ln x+\\frac{x}{2}-\\frac{x}{2}=x\\ln x\\). (L9, Integration by parts; solved in the section)"
      },
      {
       "type": "written",
       "q": "a) Evaluate the value of integration: ii) \\(\\int\\frac{x}{(x^2+4)^5}\\,dx\\)",
       "ans": "The top is the derivative of \\(x^2+4\\) except for a number, so substitute.\\[u=x^2+4,\\quad du=2x\\,dx\\]\\[x\\,dx=\\frac12\\,du\\]Change the integral to u.\\[\\int\\frac{x}{(x^2+4)^5}\\,dx=\\frac12\\int u^{-5}\\,du\\]\\[=\\frac12\\cdot\\frac{u^{-4}}{-4}+c\\]\\[=-\\frac{1}{8(x^2+4)^4}+c\\](L9, Integration by substitution)"
      },
      {
       "type": "written",
       "q": "b) Let \\(f(x)=\\frac{1}{x+5}\\), \\(g(x)=\\sqrt{x-4}\\). Find fog(x), gof(x) and describe the domains of f(x) and g(x).",
       "ans": "<b>Domain of f:</b> the denominator must not be zero, so \\(x+5\\neq 0\\).\\[D_f=\\mathbb{R}\\setminus\\{-5\\}\\]<b>Domain of g:</b> what is under the square root must be zero or more, so \\(x-4\\ge 0\\).\\[D_g=[4,\\infty)\\]<b>f(g(x)):</b> put \\(g(x)\\) in place of \\(x\\) inside \\(f\\).\\[f(g(x))=\\frac{1}{g(x)+5}=\\frac{1}{\\sqrt{x-4}+5}\\]Its domain is \\([4,\\infty)\\), because the root is never negative and so the denominator is never zero.<br><b>g(f(x)):</b> put \\(f(x)\\) in place of \\(x\\) inside \\(g\\).\\[g(f(x))=\\sqrt{f(x)-4}=\\sqrt{\\frac{1}{x+5}-4}\\]\\[=\\sqrt{\\frac{-4x-19}{x+5}}\\]Its domain needs \\(\\frac{1}{x+5}\\ge 4\\), that is \\(0\\lt x+5\\le\\frac14\\), so it is \\(\\left(-5,-\\frac{19}{4}\\right]\\).<br>(L1, Domain of a Function and Composition of Functions)"
      }
     ]
    },
    {
     "title": "Question 3 · Find the derivative for the function",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "i) \\(y=e^{(3x+1)^2}\\)",
       "ans": "Chain rule for \\(e^{g(x)}\\): keep the exponential and multiply by the derivative of the power.\\[g(x)=(3x+1)^2\\]\\[g'(x)=2(3x+1)\\cdot 3=6(3x+1)\\]So\\[y'=6(3x+1)\\,e^{(3x+1)^2}\\](L6, Chain Rule for \\(e^{g(x)}\\))"
      },
      {
       "type": "written",
       "q": "ii) \\(y=\\ln(4x+3)^4\\)",
       "ans": "First bring the power down with the logarithm property \\(\\ln a^n=n\\ln a\\).\\[y=4\\ln(4x+3)\\]Then differentiate \\(\\ln g\\) as \\(\\frac{g'}{g}\\).\\[y'=4\\cdot\\frac{4}{4x+3}=\\frac{16}{4x+3}\\](L6, Derivative Rules for Natural Logarithms. The power 4 is on the bracket, so it is the logarithm of \\((4x+3)^4\\).)"
      },
      {
       "type": "written",
       "q": "iii) \\(y=(2x+2)^3(5x+1)\\)",
       "ans": "Product rule, with the general power rule for the first bracket.\\[\\frac{d}{dx}(2x+2)^3=3(2x+2)^2\\cdot 2=6(2x+2)^2\\]\\[\\frac{d}{dx}(5x+1)=5\\]So\\[y'=6(2x+2)^2(5x+1)+5(2x+2)^3\\]Simplify by taking \\((2x+2)^2=4(x+1)^2\\) out.\\[y'=(2x+2)^2\\,[30x+6+10x+10]\\]\\[=(2x+2)^2(40x+16)=32(x+1)^2(5x+2)\\](L4, Product Rule and Chain Rule)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2024/2025",
   "meta": "First term final · 2 hours · 60 marks · BS 101 Calculus · Dr. Shereen Magdy, Dr. Marwa Yahya",
   "note": "Transcribed from two clear photos of all 3 printed pages. There is no official key and no pencil marks: every answer is solved from the lectures and checked by computer. In Question 1 item 1 two choices are mathematically possible (see its answer).",
   "sections": [
    {
     "title": "Question 1 · Multiple choice",
     "marks": "10 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The value of \\(\\int\\frac1x\\,dx\\) is",
       "o": [
        "\\(\\ln x+c\\)",
        "\\(\\ln 3x+c\\)",
        "\\(4\\ln x\\)",
        "\\(\\ln x\\)"
       ],
       "a": 0,
       "why": "Correct. This is the formula of the lecture, \\(\\int\\frac1x\\,dx=\\ln|x|+c\\). Note: \\(\\ln 3x=\\ln x+\\ln 3\\), so choice b differs only by a constant and is also an antiderivative, but the standard answer the course teaches is \\(\\ln x+c\\). (L7, integration formula 3)",
       "ow": [
        null,
        "Its derivative is also \\(\\frac{3}{3x}=\\frac1x\\), so it is not false, but the 3 is useless (it hides in the constant) and it is not the form in the lecture's table.",
        "Its derivative is \\(\\frac4x\\), four times too big, and the constant of integration is missing.",
        "The constant of integration is missing: an indefinite integral is a whole family of functions."
       ]
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int e^x\\,dx\\) is",
       "o": [
        "\\(e^x+c\\)",
        "\\(\\frac{x^2}{2}+e^{2x}\\)",
        "\\(4x\\)",
        "\\(2x\\)"
       ],
       "a": 0,
       "why": "Correct. \\(e^x\\) is its own derivative, so it is also its own antiderivative. (L7, integration formula 12 with \\(k=1\\))",
       "ow": [
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\frac{x^2}{2}+e^{2x}\\right)=x+2e^{2x}\\), which is not the integrand \\(e^x\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(4x\\right)=4\\), which is not the integrand \\(e^x\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2x\\right)=2\\), which is not the integrand \\(e^x\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "If \\(h(x)=\\sqrt{4x^2+5}\\), then \\(h'(1)=\\)",
       "o": [
        "4",
        "\\(\\frac34\\)",
        "\\(\\frac43\\)",
        "2"
       ],
       "a": 2,
       "why": "Correct. \\(h'(x)=\\frac{8x}{2\\sqrt{4x^2+5}}=\\frac{4x}{\\sqrt{4x^2+5}}\\), so \\(h'(1)=\\frac{4}{\\sqrt9}=\\frac43\\). (L3, General power rule)",
       "ow": [
        "4 is only the top \\(4x\\) at \\(x=1\\); it must still be divided by \\(\\sqrt9=3\\).",
        "\\(\\frac34\\) is the answer turned upside down: the root belongs in the denominator.",
        null,
        "2 would need \\(\\sqrt{4x^2+5}=2\\) at \\(x=1\\), but the root there is \\(\\sqrt9=3\\), so we divide 4 by 3."
       ]
      },
      {
       "type": "mcq",
       "q": "The domain of the function \\(f(x)=\\sqrt{x+2}\\) is",
       "o": [
        "\\(D_f=[-2,\\infty[\\)",
        "\\(D_f=[-3,2]\\)",
        "\\(D_f=]\\infty,3]\\)",
        "\\(D_f=[1,2]\\)"
       ],
       "a": 0,
       "why": "Correct. We need \\(x+2\\ge 0\\), so \\(x\\ge -2\\); −2 is included. (L1, Domain of a Function)",
       "ow": [
        null,
        "It includes \\(x=-3\\), where the root is \\(\\sqrt{-1}\\), and it leaves out allowed values such as 5.",
        "It is written wrongly (it starts at \\(\\infty\\)) and it stops at 3, although \\(f(7)=3\\) is defined.",
        "These values are allowed but they are only a small part: \\(f(0)=\\sqrt2\\) is defined too."
       ]
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int\\frac{1}{\\sqrt{1-x^2}}\\,dx\\) is",
       "o": [
        "\\(\\sin x+c\\)",
        "\\(\\sin^{-1}x+c\\)",
        "\\(\\csc x+c\\)",
        "\\(\\cos x+c\\)"
       ],
       "a": 1,
       "why": "Correct. The derivative of \\(\\sin^{-1}x\\) is \\(\\frac{1}{\\sqrt{1-x^2}}\\). (L7, integration formula 14 with \\(a=1\\))",
       "ow": [
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sin x\\right)=\\cos x\\), which is not the integrand \\(\\frac{1}{\\sqrt{1-x^2}}\\).",
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\csc x\\right)=-\\csc x\\cot x\\), which is not the integrand \\(\\frac{1}{\\sqrt{1-x^2}}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\frac{1}{\\sqrt{1-x^2}}\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The equation of the line through the point (3,1) and (4,-1) is",
       "o": [
        "\\(y=-2(x-3)+1\\)",
        "\\(y=2x\\)",
        "\\(y=3x+1\\)",
        "\\(y=x+1\\)"
       ],
       "a": 0,
       "why": "Correct. \\(m=\\frac{-1-1}{4-3}=-2\\), then \\(y=-2(x-3)+1\\); at \\(x=4\\) it gives −1 as needed. (L3, Slope Properties 2 and 3; First rev)",
       "ow": [
        null,
        "At \\(x=3\\) it gives 6, not 1, so it misses the first point; its slope is also positive.",
        "At \\(x=3\\) it gives 10, not 1, so it does not pass through the first point.",
        "At \\(x=3\\) it gives 4, not 1, so it does not pass through the first point."
       ]
      },
      {
       "type": "mcq",
       "q": "The domain of the function \\(f(x)=x^8+3x+4\\) is",
       "o": [
        "\\(\\mathbb{R}\\)",
        "4",
        "\\(\\mathbb{R}\\setminus\\{3\\}\\)",
        "\\(\\mathbb{R}\\setminus\\{1\\}\\)"
       ],
       "a": 0,
       "why": "Correct. A polynomial has no denominator and no root, so every real number is allowed. (L1, Polynomial Functions and Domain)",
       "ow": [
        null,
        "4 is the constant term (the value at \\(x=0\\)); a domain is a set of x values.",
        "Nothing is undefined at \\(x=3\\): there is no denominator that becomes zero there.",
        "Nothing is undefined at \\(x=1\\): \\(f(1)=1+3+4=8\\), a normal value, so 1 stays in the domain."
       ]
      },
      {
       "type": "mcq",
       "q": "The derivative of function \\(f(x)=2x+1\\) is",
       "o": [
        "3",
        "2",
        "-1",
        "0"
       ],
       "a": 1,
       "why": "Correct. The derivative of \\(2x\\) is 2 and the derivative of the constant 1 is 0. (L3, Rules of Differentiation)",
       "ow": [
        "3 is \\(f(1)=2+1\\), the value of the function at 1, not its derivative.",
        null,
        "A negative derivative means a falling line, but \\(2x+1\\) rises when x grows.",
        "0 is the derivative of a constant only; here the term \\(2x\\) changes with x."
       ]
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int\\sec^2x\\,dx\\) is",
       "o": [
        "\\(\\sin x+c\\)",
        "\\(\\cos x+c\\)",
        "\\(\\tan x+c\\)",
        "\\(\\cot x+c\\)"
       ],
       "a": 2,
       "why": "Correct. The derivative of \\(\\tan x\\) is \\(\\sec^2x\\). (L7, integration formula 6)",
       "ow": [
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sin x\\right)=\\cos x\\), which is not the integrand \\(\\sec^2x\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\sec^2x\\).",
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cot x\\right)=-\\csc^2x\\), which is not the integrand \\(\\sec^2x\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The slope of the function \\(f(x)=3x+1\\) is",
       "o": [
        "1",
        "2",
        "3",
        "5"
       ],
       "a": 2,
       "why": "Correct. The slope is the number multiplied by x in \\(y=mx+b\\), so \\(m=3\\). (L3, Nonvertical Lines)",
       "ow": [
        "1 is the y-intercept, the value of the line at \\(x=0\\), not its slope.",
        "2 is \\(3-1\\); the constant is never subtracted from the slope.",
        null,
        "From \\(x=0\\) to \\(x=1\\) the line goes from 1 to 4: a rise of 3, not 5."
       ]
      }
     ]
    },
    {
     "title": "Question 2 · State whether the following statements are true or false",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "The area under the curve \\(y=x^2+x\\) between \\(x=1\\) and \\(x=3\\) is \\(\\frac{36}{3}\\).",
       "a": 1,
       "why": "False. The curve is above the axis, so the area is \\(\\int_1^3(x^2+x)\\,dx=\\left[\\frac{x^3}{3}+\\frac{x^2}{2}\\right]_1^3=\\frac{27}{2}-\\frac56=\\frac{38}{3}\\), not \\(\\frac{36}{3}\\). (L7, Example 2.5)",
       "ow": [
        "\\(\\frac{36}{3}=12\\), but the lecture's own solution of this example is \\(\\frac{38}{3}\\approx 12.67\\).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The slope of the function \\(f(x)=6x+3\\) is 6.",
       "a": 0,
       "why": "True. In \\(y=mx+b\\) the number multiplied by x is the slope, so \\(m=6\\). (L3, Nonvertical Lines)",
       "ow": [
        null,
        "From \\(x=0\\) to \\(x=1\\) the function goes from 3 to 9, a rise of exactly 6, so the statement holds."
       ]
      },
      {
       "type": "tf",
       "q": "The domain of the function \\(f(x)=\\frac{x}{x-2}\\) is \\(\\mathbb{R}/\\{1\\}\\).",
       "a": 1,
       "why": "False. The denominator \\(x-2\\) is zero at \\(x=2\\), so the domain is \\(\\mathbb{R}\\setminus\\{2\\}\\). (L1, Domain of a Function)",
       "ow": [
        "At \\(x=1\\) the function is fine: \\(f(1)=\\frac{1}{-1}=-1\\). The value to remove is 2, not 1.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The derivative of function \\(f(x)=\\ln x\\) is \\(\\frac1x\\).",
       "a": 0,
       "why": "True. This is the basic rule for the natural logarithm. (L6, Derivative Rules for Natural Logarithms)",
       "ow": [
        null,
        "The rule \\(\\frac{d}{dx}\\ln x=\\frac1x\\) is stated exactly like this in the lecture, for \\(x\\gt 0\\)."
       ]
      },
      {
       "type": "tf",
       "q": "The value of \\(\\int\\frac{1}{1+x^2}\\,dx\\) is \\(\\cos^{-1}x+c\\).",
       "a": 1,
       "why": "False. It is \\(\\tan^{-1}x+c\\). (L7, integration formula 16)",
       "ow": [
        "The derivative of \\(\\cos^{-1}x\\) is \\(\\frac{-1}{\\sqrt{1-x^2}}\\), which is a different function with a root.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The derivative of function \\(\\sqrt x\\) is \\(\\frac{1}{2\\sqrt x}\\).",
       "a": 0,
       "why": "True. \\(\\sqrt x=x^{1/2}\\), and the power rule gives \\(\\frac12x^{-1/2}=\\frac{1}{2\\sqrt x}\\). (L3, Differentiation Examples)",
       "ow": [
        null,
        "Test at \\(x=4\\): the rule gives \\(\\frac14\\), and the slope between 4 and 4.01 is about 0.2498, which agrees."
       ]
      },
      {
       "type": "tf",
       "q": "The equation of a line if the slope is m and if \\((x_1,y_1)\\) on the line is \\(y-y_1=m(x-x_1)\\).",
       "a": 0,
       "why": "True. This is the point-slope form. (L3, Slope Property 3)",
       "ow": [
        null,
        "It is exactly equation (3) of the lecture: put \\(x=x_1\\) and you get \\(y=y_1\\), and the slope is m."
       ]
      },
      {
       "type": "tf",
       "q": "When two lines are perpendicular, the product of their slopes is 1.",
       "a": 1,
       "why": "False. The product is \\(-1\\). (L3, Slope Property 5)",
       "ow": [
        "Example: slopes 2 and \\(-\\frac12\\) are perpendicular and \\(2\\cdot(-\\frac12)=-1\\); the minus sign is essential.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The slope of y and y-intercept of the line \\(y=\\frac{x+1}{3}\\) is 3.",
       "a": 1,
       "why": "False. Write it as \\(y=\\frac13x+\\frac13\\): the slope is \\(\\frac13\\) and the y-intercept is \\(\\frac13\\). (L3, Finding Slope and y-intercept of a Line, the same example)",
       "ow": [
        "3 is the denominator, so x is divided by 3, not multiplied by it; the slope is \\(\\frac13\\).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The derivative of function \\(f(x)=(6x^3-x)(10-20x)\\) is \\(18x+1\\).",
       "a": 1,
       "why": "False. Product rule: \\((18x^2-1)(10-20x)+(6x^3-x)(-20)=-480x^3+180x^2+40x-10\\). (L4, Product Rule; solved in the First rev)",
       "ow": [
        "At \\(x=0\\) the true derivative is −10, but \\(18x+1\\) gives 1. The function has degree 4, so its derivative has degree 3.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 marks [10+10]",
     "items": [
      {
       "type": "written",
       "q": "a) Let \\(f(x)=\\sqrt{x+3}\\), \\(g(x)=\\frac{1}{x-2}\\). Find \\(f(g(x))\\), \\(g(f(x))\\) and describe the domains of f(x) and g(x)?",
       "ans": "<b>Domain of f:</b> the square root needs \\(x+3\\ge 0\\).\\[D_f=[-3,\\infty)\\]<b>Domain of g:</b> the denominator needs \\(x-2\\neq 0\\).\\[D_g=\\mathbb{R}\\setminus\\{2\\}\\]<b>f(g(x)):</b> put \\(g(x)\\) inside \\(f\\).\\[f(g(x))=\\sqrt{\\frac{1}{x-2}+3}\\]\\[=\\sqrt{\\frac{3x-5}{x-2}}\\]Its domain needs \\(\\frac{3x-5}{x-2}\\ge 0\\), so it is \\(\\left(-\\infty,\\frac53\\right]\\cup(2,\\infty)\\).<br><b>g(f(x)):</b> put \\(f(x)\\) inside \\(g\\).\\[g(f(x))=\\frac{1}{\\sqrt{x+3}-2}\\]Its domain needs \\(x\\ge -3\\) and \\(\\sqrt{x+3}\\neq 2\\), that is \\(x\\neq 1\\), so it is \\([-3,\\infty)\\setminus\\{1\\}\\).<br>(L1, Domain of a Function and Composition of Functions)"
      },
      {
       "type": "written",
       "q": "b) Evaluate: i) \\(\\int x\\ln x\\,dx\\)",
       "ans": "Use integration by parts. Take \\(u\\) as the logarithm (we cannot integrate it directly).\\[\\int u\\,dv=uv-\\int v\\,du\\]\\[u=\\ln x,\\quad du=\\frac1x\\,dx\\]\\[dv=x\\,dx,\\quad v=\\frac{x^2}{2}\\]Substitute.\\[\\int x\\ln x\\,dx=\\frac{x^2}{2}\\ln x-\\int\\frac{x^2}{2}\\cdot\\frac1x\\,dx\\]\\[=\\frac{x^2}{2}\\ln x-\\frac12\\int x\\,dx\\]\\[=\\frac{x^2}{2}\\ln x-\\frac{x^2}{4}+c\\]Check: the derivative is \\(x\\ln x+\\frac{x}{2}-\\frac{x}{2}=x\\ln x\\). (L9, Integration by parts; solved in the section)"
      },
      {
       "type": "written",
       "q": "b) Evaluate: ii) \\(\\int(w+\\sqrt[3]{w})(4-w^2)\\,dw\\)",
       "ans": "There is no product rule for integrals, so open the brackets first.\\[=\\int\\left(4w-w^3+4w^{1/3}-w^{7/3}\\right)dw\\]Integrate term by term with the power rule.\\[=4\\cdot\\frac{w^2}{2}-\\frac{w^4}{4}\\]\\[\\quad+4\\cdot\\frac{w^{4/3}}{4/3}-\\frac{w^{10/3}}{10/3}+c\\]\\[=2w^2-\\frac14w^4+3w^{4/3}-\\frac{3}{10}w^{10/3}+c\\](L7, Example 1.1 e, the same integral)"
      },
      {
       "type": "written",
       "q": "b) Evaluate: iii) \\(\\int(3x^2+5x+1)\\,dx\\)",
       "ans": "Integrate term by term.\\[=3\\cdot\\frac{x^3}{3}+5\\cdot\\frac{x^2}{2}+x+c\\]\\[=x^3+\\frac52x^2+x+c\\](L7, integration formulas 1 and 2)"
      },
      {
       "type": "written",
       "q": "b) Evaluate: iv) \\(\\int\\frac{x}{3x^2+1}\\,dx\\)",
       "ans": "The derivative of the denominator is \\(6x\\), so substitute.\\[u=3x^2+1,\\quad du=6x\\,dx\\]\\[x\\,dx=\\frac16\\,du\\]So\\[\\int\\frac{x}{3x^2+1}\\,dx=\\frac16\\int\\frac{du}{u}\\]\\[=\\frac16\\ln(3x^2+1)+c\\]No absolute value is needed because \\(3x^2+1\\) is always positive. (L9, Integration by substitution, like Example 4)"
      }
     ]
    },
    {
     "title": "Question 4",
     "marks": "20 marks [10+10]",
     "items": [
      {
       "type": "written",
       "q": "a) Differentiate the following functions: i) \\(y=\\frac{x}{x-1}\\)",
       "ans": "Quotient rule: bottom times derivative of top, minus top times derivative of bottom, over bottom squared.\\[y'=\\frac{(x-1)(1)-x(1)}{(x-1)^2}\\]\\[y'=\\frac{-1}{(x-1)^2}\\](L4, Quotient Rule)"
      },
      {
       "type": "written",
       "q": "a) Differentiate the following functions: ii) \\(y=\\ln(3x+1)^4\\)",
       "ans": "Bring the power down first.\\[y=4\\ln(3x+1)\\]Then use \\(\\frac{g'}{g}\\).\\[y'=4\\cdot\\frac{3}{3x+1}=\\frac{12}{3x+1}\\](L6, Derivative Rules for Natural Logarithms)"
      },
      {
       "type": "written",
       "q": "a) Differentiate the following functions: iii) \\(y=e^{5x+1}\\)",
       "ans": "Keep the exponential and multiply by the derivative of the power, which is 5.\\[y'=5e^{5x+1}\\](L6, Chain Rule for \\(e^{g(x)}\\))"
      },
      {
       "type": "written",
       "q": "a) Differentiate the following functions: iv) \\(y=(2x+1)(4x+3)^2\\)",
       "ans": "Product rule with the general power rule.\\[\\frac{d}{dx}(4x+3)^2=2(4x+3)\\cdot 4=8(4x+3)\\]So\\[y'=2(4x+3)^2+8(2x+1)(4x+3)\\]Take \\(2(4x+3)\\) out.\\[y'=2(4x+3)\\,[4x+3+8x+4]\\]\\[=2(4x+3)(12x+7)\\](L4, Product Rule)"
      },
      {
       "type": "written",
       "q": "b) Let \\(f(x)=3x^4-4x^3+2\\). i) Find the intervals on which the function f is increasing or decreasing and find the local maximum and local minimum?",
       "ans": "<b>Step 1, first derivative and critical values.</b>\\[f'(x)=12x^3-12x^2\\]\\[=12x^2(x-1)=0\\]\\[x=0,\\quad x=1\\]<b>Step 2, its sign.</b> The factor \\(12x^2\\) is never negative, so the sign follows \\(x-1\\): \\(f'(-1)=-24\\), \\(f'(0.5)=-1.5\\), \\(f'(2)=48\\).<br>Decreasing on \\((-\\infty,1)\\) (the slope is zero only for a moment at \\(x=0\\)).<br>Increasing on \\((1,\\infty)\\).<br><b>Step 3, local points.</b> At \\(x=1\\) the sign goes from − to +, so it is a local minimum.\\[f(1)=3-4+2=1\\]Local minimum point \\((1,1)\\). At \\(x=0\\) the sign does not change, so there is no maximum or minimum there, and the function has <b>no local maximum</b>. (L5, First Derivative Test)"
      },
      {
       "type": "written",
       "q": "b) Let \\(f(x)=3x^4-4x^3+2\\). ii) Find the intervals on which the graph of f is concave up or concave down and find the points of inflection (if exists)?",
       "ans": "<b>Step 1, second derivative.</b>\\[f''(x)=36x^2-24x\\]\\[=12x(3x-2)=0\\]\\[x=0,\\quad x=\\frac23\\]<b>Step 2, its sign.</b> \\(f''(-1)=60\\), \\(f''(0.5)=-3\\), \\(f''(1)=12\\).<br>Concave up on \\((-\\infty,0)\\) and \\(\\left(\\frac23,\\infty\\right)\\).<br>Concave down on \\(\\left(0,\\frac23\\right)\\).<br><b>Step 3, inflection points.</b> The concavity changes at both values.\\[f(0)=2\\]\\[f\\left(\\tfrac23\\right)=\\tfrac{16}{27}-\\tfrac{32}{27}+2=\\tfrac{38}{27}\\]The inflection points are \\((0,2)\\) and \\(\\left(\\frac23,\\frac{38}{27}\\right)\\). (L5, Test for Inflection Points)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024",
   "meta": "First term final · 2 hours · 60 marks · BS101 Calculus · Dr. Shereen Magdy, Dr. Marwa Yahya",
   "note": "Transcribed from photos of all 4 pages. On the class site this paper is filed under 2022/2023, but the printed header says 2023/2024. There is no official key; the photographed copy carries a student's marks, and they agree with the answers here except in item 9, where the student's choice is wrong. The paper writes / for \"without\" in some domains. Small printing slips (such as \"the they have\", \"aline\") are corrected.",
   "sections": [
    {
     "title": "Question 1 · Multiple choice",
     "marks": "20 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The domain of the function \\(F(x)=x^3+4x^2+2x+1\\) is",
       "o": [
        "\\(\\mathbb{R}\\)",
        "4",
        "3",
        "\\(2x\\)"
       ],
       "a": 0,
       "why": "Correct. It is a polynomial, so every real number is allowed. (L1, Polynomial Functions and Domain)",
       "ow": [
        null,
        "4 is the coefficient of \\(x^2\\); a domain is a set of x values, not one coefficient.",
        "3 is the degree of the polynomial, which does not limit the values of x.",
        "\\(2x\\) is one term of the function, not a set of allowed x values."
       ],
       "key": "A student marked a on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "When the two lines are perpendicular, the product of their slopes is",
       "o": [
        "-2",
        "-1",
        "-4",
        "2"
       ],
       "a": 1,
       "why": "Correct. For perpendicular lines \\(m_1m_2=-1\\). (L3, Slope Property 5)",
       "ow": [
        "Slopes 2 and −1 multiply to −2, but those two lines do not meet at a right angle.",
        null,
        "Slopes 4 and −1 multiply to −4; the line perpendicular to slope 4 has slope \\(-\\frac14\\).",
        "A positive product means both lines rise or both fall, so they cannot be perpendicular."
       ],
       "key": "A student marked b on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The slope of the line \\(y=\\frac{x+1}{4}\\) is",
       "o": [
        "\\(\\frac13\\)",
        "\\(\\frac14\\)",
        "5",
        "1"
       ],
       "a": 1,
       "why": "Correct. \\(y=\\frac14x+\\frac14\\), so the slope is \\(\\frac14\\). (L3, Finding Slope and y-intercept of a Line)",
       "ow": [
        "\\(\\frac13\\) is the slope of \\(y=\\frac{x+1}{3}\\), the lecture example. Here the denominator is 4: from \\(x=0\\) to \\(x=4\\) y rises by 1, so the slope is \\(\\frac14\\).",
        null,
        "5 is \\(1+4\\); the numbers of the fraction are divided, not added.",
        "1 is the coefficient of x before dividing by 4; the 4 divides every term."
       ],
       "key": "A student marked b on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int\\frac{1}{x^2+1}\\,dx\\) is",
       "o": [
        "\\(\\sin x\\)",
        "\\(\\cos^{-1}x\\)",
        "\\(\\tan^{-1}x\\)",
        "\\(\\cos x\\)"
       ],
       "a": 2,
       "why": "Correct. It is \\(\\tan^{-1}x+c\\) (the paper leaves out the constant in every choice; write it in your answer). (L7, integration formula 16)",
       "ow": [
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sin x\\right)=\\cos x\\), which is not the integrand \\(\\frac{1}{x^2+1}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos^{-1}x\\right)=\\frac{-1}{\\sqrt{1-x^2}}\\), which is not the integrand \\(\\frac{1}{x^2+1}\\).",
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\frac{1}{x^2+1}\\)."
       ],
       "key": "A student marked c on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The equation of a line if we know the slope and one point on the line is",
       "o": [
        "\\((y-y_1)=m(x-x_1)\\)",
        "\\(y=1\\)",
        "\\(y=x+1\\)",
        "\\(y=2x\\)"
       ],
       "a": 0,
       "why": "Correct. This is the point-slope form. (L3, Slope Property 3)",
       "ow": [
        null,
        "It is one particular horizontal line (slope 0), not a formula for any slope and point.",
        "It is one particular line with slope 1; it does not use the given m or the given point.",
        "It is one particular line with slope 2 through the origin, not a general formula."
       ],
       "key": "A student marked a on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The domain of the function \\(f(x)=\\sqrt{4-x}+\\frac{2}{x+1}\\) is",
       "o": [
        "\\(]-\\infty,4]\\setminus\\{-1\\}\\)",
        "\\([0,\\infty[\\)",
        "\\([4,\\infty[\\)",
        "\\(]2,4[\\)"
       ],
       "a": 0,
       "why": "Correct. The root needs \\(x\\le 4\\), the fraction needs \\(x\\neq -1\\), and we take what satisfies both. (L1, Example 1.23 (1), the same function)",
       "ow": [
        null,
        "It includes \\(x=5\\), where \\(\\sqrt{4-5}=\\sqrt{-1}\\) is not a real number, so 5 cannot be in the domain.",
        "This is the wrong direction: for \\(x\\gt 4\\) the root is of a negative number.",
        "These values are allowed but it is only a small part: \\(f(0)=2+2=4\\) is defined too."
       ],
       "key": "A student marked a on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "When two lines are parallel, they have",
       "o": [
        "same slope",
        "slope not same",
        "slope is 0",
        "slope is -1"
       ],
       "a": 0,
       "why": "Correct. Parallel lines have the same slope, and distinct lines with the same slope are parallel. (L3, Slope Property 4)",
       "ow": [
        null,
        "Lines with different slopes always meet at one point, so they are not parallel.",
        "Slope 0 describes horizontal lines only; \\(y=2x\\) and \\(y=2x+1\\) are parallel with slope 2.",
        "−1 is the <b>product</b> of the slopes of perpendicular lines, a different rule."
       ],
       "key": "A student marked a on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The equation of the line parallel to \\(y=3x-2\\) and through the point (-1,3) is",
       "o": [
        "\\(y=3x+6\\)",
        "\\(y=2x\\)",
        "\\(y=3x+1\\)",
        "\\(y=4x\\)"
       ],
       "a": 0,
       "why": "Correct. The slope is 3, so \\(y-3=3(x+1)\\), that is \\(y=3x+6\\). (L3, Slope Properties 3 and 4)",
       "ow": [
        null,
        "Its slope is 2, not 3, so it is not parallel to the given line.",
        "It is parallel, but at \\(x=-1\\) it gives −2, not 3, so it misses the point.",
        "Its slope is 4, not 3, so it is not parallel to the given line."
       ],
       "key": "A student marked a on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int\\frac{1}{x^4}\\,dx\\) is",
       "o": [
        "\\(\\frac{x^{-3}}{-3}+c\\)",
        "\\(\\frac{x^{-4}}{-4}+c\\)",
        "\\(2x+c\\)",
        "\\(4x+1+c\\)"
       ],
       "a": 0,
       "why": "Correct. Write \\(\\frac{1}{x^4}=x^{-4}\\), add 1 to the power: \\(-4+1=-3\\), and divide by −3. (L7, formula 2; the same example is solved in the book, page 134)",
       "ow": [
        null,
        "The power was not increased: \\(-4+1=-3\\). Its derivative is \\(x^{-5}\\), not \\(x^{-4}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2x\\right)=2\\), which is not the integrand \\(\\frac{1}{x^4}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(4x+1\\right)=4\\), which is not the integrand \\(\\frac{1}{x^4}\\)."
       ],
       "key": "A student marked b on the photographed copy, but that is wrong: the power must become −3."
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int\\frac{\\cos\\sqrt x}{2\\sqrt x}\\,dx\\) is",
       "o": [
        "\\(\\sin\\sqrt x+c\\)",
        "\\(\\cos x+c\\)",
        "\\(\\sin x+\\cos x+c\\)",
        "\\(2x+c\\)"
       ],
       "a": 0,
       "why": "Correct. Let \\(u=\\sqrt x\\), \\(du=\\frac{1}{2\\sqrt x}\\,dx\\); then \\(\\int\\cos u\\,du=\\sin u+c\\). (L9, substitution Example 2, the same integral)",
       "ow": [
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\frac{\\cos\\sqrt x}{2\\sqrt x}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sin x+\\cos x\\right)=\\cos x-\\sin x\\), which is not the integrand \\(\\frac{\\cos\\sqrt x}{2\\sqrt x}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2x\\right)=2\\), which is not the integrand \\(\\frac{\\cos\\sqrt x}{2\\sqrt x}\\)."
       ],
       "key": "A student marked a on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The area between curves is",
       "o": [
        "\\(\\int_a^b(\\text{upper function}-\\text{lower function})\\,dx\\)",
        "\\(\\int_a^b(\\text{lower function}-\\text{upper function})\\,dx\\)",
        "\\((\\text{upper function}-\\text{lower function})\\)",
        "\\((\\text{lower function}-\\text{upper function})\\)"
       ],
       "a": 0,
       "why": "Correct. Add up thin strips of height upper minus lower from a to b. (L8, Area Between Curves)",
       "ow": [
        null,
        "This gives the negative of the area, and an area can never be negative.",
        "This is only the height of one strip; without the integral there is no area.",
        "There is no integral, and the order is reversed, so it is a negative height."
       ],
       "key": "A student marked a on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int\\frac{dx}{x\\ln x}\\) is",
       "o": [
        "\\(\\ln x+c\\)",
        "\\(\\ln|\\ln x|+c\\)",
        "\\(\\sin x+c\\)",
        "\\(\\sec x+c\\)"
       ],
       "a": 1,
       "why": "Correct. Let \\(u=\\ln x\\), \\(du=\\frac1x\\,dx\\); then \\(\\int\\frac{du}{u}=\\ln|u|+c\\). (L9, substitution Example 5; Sheet 2 y)",
       "ow": [
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\ln x\\right)=\\frac1x\\), which is not the integrand \\(\\frac{1}{x\\ln x}\\).",
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sin x\\right)=\\cos x\\), which is not the integrand \\(\\frac{1}{x\\ln x}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sec x\\right)=\\sec x\\tan x\\), which is not the integrand \\(\\frac{1}{x\\ln x}\\)."
       ],
       "key": "A student marked b on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The slope of a line by knowing two points on the line, if \\((x_1,y_1)\\) and \\((x_2,y_2)\\) are on the line, then the slope of the line is",
       "o": [
        "\\(m=\\frac{y_2-y_1}{x_2-x_1}\\)",
        "\\(m=\\frac{y_2}{y_1}\\)",
        "\\(m=\\frac{x_2}{x_1}\\)",
        "\\(m=\\frac{x_1-x_2}{y_1-y_2}\\)"
       ],
       "a": 0,
       "why": "Correct. Slope is the change in y over the change in x. (L3, Slope Property 2)",
       "ow": [
        null,
        "It divides two heights and never uses x, so it cannot measure how steep the line is.",
        "It divides two x values and never uses y, so it cannot measure how steep the line is.",
        "It is upside down: change in x over change in y, which is \\(\\frac1m\\)."
       ],
       "key": "A student marked a on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int_1^4\\left(\\sqrt x-\\frac{1}{x^2}\\right)dx\\) is",
       "o": [
        "\\(\\frac{47}{12}\\)",
        "\\(\\frac37\\)",
        "\\(\\frac49\\)",
        "1"
       ],
       "a": 0,
       "why": "Correct. \\(\\left[\\frac23x^{3/2}+x^{-1}\\right]_1^4=\\left(\\frac{16}{3}+\\frac14\\right)-\\left(\\frac23+1\\right)=\\frac{47}{12}\\). (L7, Example 2.2, the same integral)",
       "ow": [
        null,
        "Too small: \\(\\int_1^4\\sqrt x\\,dx=\\frac{14}{3}\\approx 4.67\\) and \\(\\int_1^4\\frac{1}{x^2}dx=0.75\\), so the result is about 3.92.",
        "Too small: the function is above 1 for most of the interval of length 3, so the integral is near 3.92.",
        "Too small: from \\(x=2\\) to \\(x=4\\) the function is always above 1, so this part alone gives more than 2. The real value is \\(\\frac{47}{12}\\approx 3.92\\)."
       ],
       "key": "A student marked a on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The \\(\\int\\frac{1}{\\sqrt{a^2-x^2}}\\,dx\\)",
       "o": [
        "\\(\\sin^{-1}\\frac xa+c\\)",
        "\\(\\csc x+c\\)",
        "\\(\\sec^{-1}x+c\\)",
        "\\(\\cot^{-1}x+c\\)"
       ],
       "a": 0,
       "why": "Correct. This is formula 14 of the table. (L7, integration formula 14)",
       "ow": [
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\csc x\\right)=-\\csc x\\cot x\\), which is not the integrand \\(\\frac{1}{\\sqrt{a^2-x^2}}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sec^{-1}x\\right)=\\frac{1}{|x|\\sqrt{x^2-1}}\\), which is not the integrand \\(\\frac{1}{\\sqrt{a^2-x^2}}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cot^{-1}x\\right)=\\frac{-1}{1+x^2}\\), which is not the integrand \\(\\frac{1}{\\sqrt{a^2-x^2}}\\)."
       ],
       "key": "A student marked a on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int\\sec^2x\\,dx\\) is",
       "o": [
        "\\(\\tan x+c\\)",
        "\\(\\cos x+c\\)",
        "\\(\\csc x+c\\)",
        "\\(\\sin x+c\\)"
       ],
       "a": 0,
       "why": "Correct. The derivative of \\(\\tan x\\) is \\(\\sec^2x\\). (L7, integration formula 6)",
       "ow": [
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\sec^2x\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\csc x\\right)=-\\csc x\\cot x\\), which is not the integrand \\(\\sec^2x\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sin x\\right)=\\cos x\\), which is not the integrand \\(\\sec^2x\\)."
       ],
       "key": "A student marked a on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int\\cos^3x\\,dx\\) is",
       "o": [
        "\\(2\\sin x+c\\)",
        "\\(\\sin x-\\frac{\\sin^3x}{3}+c\\)",
        "\\(\\cos x+c\\)",
        "\\(2\\sin x\\tan x+c\\)"
       ],
       "a": 1,
       "why": "Correct. \\(\\cos^3x=(1-\\sin^2x)\\cos x\\); with \\(u=\\sin x\\) we get \\(\\int(1-u^2)\\,du=u-\\frac{u^3}{3}+c\\). (L9, substitution, with the identity \\(\\sin^2x+\\cos^2x=1\\) of L7)",
       "ow": [
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2\\sin x\\right)=2\\cos x\\), which is not the integrand \\(\\cos^3x\\).",
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\cos^3x\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2\\sin x\\tan x\\right)=2\\sin x+2\\sin x\\sec^2x\\), which is not the integrand \\(\\cos^3x\\)."
       ],
       "key": "A student marked b on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The domain of the function \\(f(x)=\\frac{2x}{x^2-4}\\) is",
       "o": [
        "\\(\\mathbb{R}\\)",
        "\\(\\mathbb{R}/\\{-2\\}\\)",
        "\\(\\mathbb{R}/\\{4\\}\\)",
        "\\(\\mathbb{R}/\\{-2,2\\}\\)"
       ],
       "a": 3,
       "why": "Correct. \\(x^2-4=0\\) gives \\(x=2\\) and \\(x=-2\\), so both are removed. (L1, Domain of a Function)",
       "ow": [
        "At \\(x=2\\) the denominator is \\(4-4=0\\), so not every real number is allowed.",
        "It removes −2 but forgets that \\(x=2\\) also makes the denominator zero.",
        "At \\(x=4\\) the denominator is \\(16-4=12\\), so 4 is allowed; the zeros are at 2 and −2.",
        null
       ],
       "key": "A student marked d on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int\\frac1x\\,dx\\) is",
       "o": [
        "\\(\\ln x+c\\)",
        "\\(2\\sin x+c\\)",
        "\\(\\cos x+c\\)",
        "\\(2\\ln x+c\\)"
       ],
       "a": 0,
       "why": "Correct. \\(\\int\\frac1x\\,dx=\\ln|x|+c\\). (L7, integration formula 3)",
       "ow": [
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2\\sin x\\right)=2\\cos x\\), which is not the integrand \\(\\frac1x\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\frac1x\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2\\ln x\\right)=\\frac2x\\), which is not the integrand \\(\\frac1x\\)."
       ],
       "key": "A student marked a on the photographed copy."
      },
      {
       "type": "mcq",
       "q": "The domain of the function \\(f(x)=\\frac{x^2}{\\sqrt{3-x}}\\) is",
       "o": [
        "\\(]-\\infty,3[\\)",
        "\\(\\mathbb{R}/3\\)",
        "\\(\\mathbb{R}/4\\)",
        "\\([3,\\infty[\\)"
       ],
       "a": 0,
       "why": "Correct. The root is in the denominator, so \\(3-x\\gt 0\\), that is \\(x\\lt 3\\). (L1, Example 1.22, the same function)",
       "ow": [
        null,
        "Removing 3 is not enough: at \\(x=5\\) the root is \\(\\sqrt{-2}\\), which is not real.",
        "4 has no special role, and this choice still lets in \\(x=3\\), where the denominator is 0.",
        "This is the wrong side: at \\(x=3\\) the denominator is 0 and beyond it the root is of a negative number."
       ],
       "key": "A student marked a on the photographed copy."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks [5+5]",
     "items": [
      {
       "type": "written",
       "q": "a) Let \\(F(x)=x+7\\) and \\(g(x)=\\sqrt{x+4}\\). Find \\(f(g(x))\\), \\(g(f(x))\\) and describe the domains of f(x) and g(x)?",
       "ans": "<b>Domains.</b> f is a polynomial. For g we need \\(x+4\\ge 0\\).\\[D_f=\\mathbb{R}\\]\\[D_g=[-4,\\infty)\\]<b>f(g(x)):</b> put \\(g(x)\\) inside \\(f\\).\\[f(g(x))=\\sqrt{x+4}+7\\]Its domain is \\([-4,\\infty)\\).<br><b>g(f(x)):</b> put \\(f(x)\\) inside \\(g\\).\\[g(f(x))=\\sqrt{(x+7)+4}=\\sqrt{x+11}\\]Its domain is \\([-11,\\infty)\\). (L1, Composition of Functions)"
      },
      {
       "type": "written",
       "q": "b) Find the area of the region between \\(y=x^2-3x\\) and the x-axis (y = 0) from \\(x=0\\) to \\(x=4\\)?",
       "ans": "<b>Step 1, where does the curve cross the axis?</b>\\[x^2-3x=x(x-3)=0\\]\\[x=0,\\quad x=3\\]From 0 to 3 the curve is below the axis, and from 3 to 4 it is above. So split the area into two parts.<br><b>Step 2, first part</b> (upper is \\(y=0\\)).\\[\\int_0^3(3x-x^2)\\,dx=\\left[\\frac{3x^2}{2}-\\frac{x^3}{3}\\right]_0^3\\]\\[=\\frac{27}{2}-9=\\frac92\\]<b>Step 3, second part.</b>\\[\\int_3^4(x^2-3x)\\,dx=\\left[\\frac{x^3}{3}-\\frac{3x^2}{2}\\right]_3^4\\]\\[=\\left(\\frac{64}{3}-24\\right)-\\left(9-\\frac{27}{2}\\right)\\]\\[=-\\frac83+\\frac92=\\frac{11}{6}\\]<b>Step 4, total.</b>\\[A=\\frac92+\\frac{11}{6}=\\frac{19}{3}\\approx 6.33\\]Do not integrate from 0 to 4 in one go: that gives \\(-\\frac83\\), which is not an area. (L8, Example 2.9, the same question)"
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "30 marks [20+10]",
     "items": [
      {
       "type": "written",
       "q": "a) Calculate the integral: i) \\(\\int\\frac{4x^{10}-2x^4+15x^2}{x^3}\\,dx\\)",
       "ans": "Divide every term of the top by \\(x^3\\) first.\\[=\\int\\left(4x^7-2x+\\frac{15}{x}\\right)dx\\]Then integrate term by term.\\[=\\frac12x^8-x^2+15\\ln|x|+c\\](L7, Example 1.1 f, the same integral)"
      },
      {
       "type": "written",
       "q": "a) Calculate the integral: ii) \\(\\int x^2\\ln x\\,dx\\)",
       "ans": "Integration by parts with \\(u=\\ln x\\).\\[u=\\ln x,\\quad du=\\frac1x\\,dx\\]\\[dv=x^2\\,dx,\\quad v=\\frac{x^3}{3}\\]Use \\(\\int u\\,dv=uv-\\int v\\,du\\).\\[=\\frac{x^3}{3}\\ln x-\\frac13\\int x^2\\,dx\\]\\[=\\frac{x^3}{3}\\ln x-\\frac{x^3}{9}+c\\](L9, Integration by parts; Sheet 4 b)"
      },
      {
       "type": "written",
       "q": "a) Calculate the integral: iii) \\(\\int\\left(3\\sqrt x+\\frac{7}{x^5}+\\frac{1}{6\\sqrt x}\\right)dx\\)",
       "ans": "Write everything as powers of x.\\[=\\int\\left(3x^{1/2}+7x^{-5}+\\frac16x^{-1/2}\\right)dx\\]Integrate term by term.\\[=3\\cdot\\frac{x^{3/2}}{3/2}+7\\cdot\\frac{x^{-4}}{-4}+\\frac16\\cdot\\frac{x^{1/2}}{1/2}+c\\]\\[=2x^{3/2}-\\frac{7}{4x^4}+\\frac13\\sqrt x+c\\](L7, like Example 1.1 c. In the lecture the first term is \\(3\\sqrt[4]{x^3}\\); here the paper prints \\(3\\sqrt x\\).)"
      },
      {
       "type": "written",
       "q": "a) Calculate the integral: iv) \\(\\int\\frac{7}{x^2+4x+5}\\,dx\\)",
       "ans": "The denominator has no real factors, so complete the square.\\[x^2+4x+5=(x+2)^2-4+5\\]\\[=(x+2)^2+1\\]Now it is the inverse tangent form with \\(u=x+2\\) and \\(a=1\\).\\[\\int\\frac{7}{(x+2)^2+1}\\,dx=7\\tan^{-1}(x+2)+c\\](L9, Complete the square method, Ex 3, multiplied by 7)"
      },
      {
       "type": "written",
       "q": "b) Calculate the derivative: i) \\(y=e^{(x^2+3)^4}+\\frac{x}{x+1}\\)",
       "ans": "<b>First term:</b> chain rule. The derivative of the power is\\[4(x^2+3)^3\\cdot 2x=8x(x^2+3)^3\\]<b>Second term:</b> quotient rule.\\[\\frac{(x+1)-x}{(x+1)^2}=\\frac{1}{(x+1)^2}\\]So\\[y'=8x(x^2+3)^3e^{(x^2+3)^4}\\]\\[\\quad+\\frac{1}{(x+1)^2}\\](L6, Chain Rule for \\(e^{g(x)}\\); L4, Quotient Rule)"
      },
      {
       "type": "written",
       "q": "b) Calculate the derivative: ii) \\(y=(3x+1)^2(5x+3)+\\ln(2x^3+1)^5\\)",
       "ans": "<b>First term:</b> product rule.\\[2(3x+1)(3)(5x+3)+5(3x+1)^2\\]\\[=(3x+1)\\,[30x+18+15x+5]\\]\\[=(3x+1)(45x+23)\\]<b>Second term:</b> bring the 5 down, then \\(\\frac{g'}{g}\\).\\[5\\cdot\\frac{6x^2}{2x^3+1}=\\frac{30x^2}{2x^3+1}\\]So\\[y'=(3x+1)(45x+23)+\\frac{30x^2}{2x^3+1}\\](L4, Product Rule; L6, Derivative Rules for Natural Logarithms)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2023/2024 · Model A",
   "meta": "Midterm · 1 hour · 20 marks · BS 101 Calculus · Dr. Shereen Magdy",
   "note": "Transcribed from one clear photo (Model A only; the other model is not in the material). There is no official key and no marks on the page. The marks of each question are not printed.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "",
     "items": [
      {
       "type": "written",
       "q": "Let \\(f(x)=\\frac{1}{x+5}\\), \\(g(x)=\\sqrt{x-4}\\). Find \\(f(g(x))\\), \\(g(f(x))\\) and describe the domains of f(x) and g(x)?",
       "ans": "<b>Domain of f:</b> the denominator must not be zero, so \\(x+5\\neq 0\\).\\[D_f=\\mathbb{R}\\setminus\\{-5\\}\\]<b>Domain of g:</b> what is under the square root must be zero or more, so \\(x-4\\ge 0\\).\\[D_g=[4,\\infty)\\]<b>f(g(x)):</b> put \\(g(x)\\) in place of \\(x\\) inside \\(f\\).\\[f(g(x))=\\frac{1}{g(x)+5}=\\frac{1}{\\sqrt{x-4}+5}\\]Its domain is \\([4,\\infty)\\), because the root is never negative and so the denominator is never zero.<br><b>g(f(x)):</b> put \\(f(x)\\) in place of \\(x\\) inside \\(g\\).\\[g(f(x))=\\sqrt{f(x)-4}=\\sqrt{\\frac{1}{x+5}-4}\\]\\[=\\sqrt{\\frac{-4x-19}{x+5}}\\]Its domain needs \\(\\frac{1}{x+5}\\ge 4\\), that is \\(0\\lt x+5\\le\\frac14\\), so it is \\(\\left(-5,-\\frac{19}{4}\\right]\\).<br>(L1, Domain of a Function and Composition of Functions)"
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "",
     "items": [
      {
       "type": "written",
       "q": "Let \\(f(x)=x^3-3x^2-9x+1\\). a) Find the intervals on which the function f is increasing or decreasing and find the local maximum and local minimum",
       "ans": "<b>Step 1, first derivative and critical values.</b>\\[f'(x)=3x^2-6x-9\\]\\[=3(x+1)(x-3)=0\\]\\[x=-1,\\quad x=3\\]<b>Step 2, sign of the first derivative.</b> Try one number in each interval: \\(f'(-2)=15\\), \\(f'(0)=-9\\), \\(f'(4)=15\\).<br>Increasing on \\((-\\infty,-1)\\) and \\((3,\\infty)\\).<br>Decreasing on \\((-1,3)\\).<br><b>Step 3, local points.</b> At \\(x=-1\\) the sign goes from + to −, so it is a local maximum. At \\(x=3\\) it goes from − to +, so it is a local minimum.\\[f(-1)=-1-3+9+1=6\\]\\[f(3)=27-27-27+1=-26\\]Local maximum point \\((-1,6)\\) and local minimum point \\((3,-26)\\). (L5, First Derivative Test; the same function is solved in the lecture on the interval from −2 to 6)"
      },
      {
       "type": "written",
       "q": "Let \\(f(x)=x^3-3x^2-9x+1\\). b) Find the intervals on which the graph of f is concave up or concave down",
       "ans": "<b>Step 1, second derivative.</b>\\[f''(x)=6x-6=0\\]\\[x=1\\]<b>Step 2, its sign.</b> \\(f''(0)=-6\\) is negative and \\(f''(2)=6\\) is positive.<br>Concave down on \\((-\\infty,1)\\).<br>Concave up on \\((1,\\infty)\\).<br><b>Step 3, inflection point.</b> The concavity changes at \\(x=1\\).\\[f(1)=1-3-9+1=-10\\]The inflection point is \\((1,-10)\\). (L5, Test for Inflection Points)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023",
   "meta": "First term final · 2 hours · 60 marks · BS101 Calculus · Dr. Shereen Magdy, Dr. Abdelraheam Ahmed",
   "note": "Transcribed from two photos of all 4 pages. There is no official key. The photographed copy carries pen marks with a score (11 of 15 choices counted right, items 9, 10, 13 and 14 counted wrong); we do not know who made them, but all of them agree with the answers here. A student's written solution of the whole paper also exists; two of its answers are wrong (item 3 and the domain of g in Question 3), so it was used only as a hint. Some small print was read with a zoom: in item 6 the bracket after 4 in choice a is not clear.",
   "sections": [
    {
     "title": "Question 1 · Part 1, Multiple choice",
     "marks": "15 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The derivative of function \\(f(x)=3(x^2+1)\\) is",
       "o": [
        "\\(6x\\)",
        "\\(2x\\)",
        "\\(3x\\)",
        "\\(2x+1\\)"
       ],
       "a": 0,
       "why": "Correct. The constant 3 stays and \\(x^2+1\\) gives \\(2x\\), so \\(3\\cdot 2x=6x\\). (L3, Constant-multiple rule)",
       "ow": [
        null,
        "The constant 3 in front was forgotten. Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(2\\).",
        "The power 2 was not brought down. Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(3\\).",
        "The constant 1 must disappear and the 3 must stay. Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(3\\)."
       ],
       "key": "The pen marks on the photographed copy choose this answer and count it as right."
      },
      {
       "type": "mcq",
       "q": "The integration of function \\(f(x)=\\frac{1}{(1+x^2)}\\) is",
       "o": [
        "\\(\\tan x\\)",
        "\\(\\sin x\\)",
        "\\(\\tan^{-1}x\\)",
        "\\(\\cos x\\)"
       ],
       "a": 2,
       "why": "Correct. It is \\(\\tan^{-1}x+c\\) (the paper leaves out the constant). (L7, integration formula 16)",
       "ow": [
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\tan x\\right)=\\sec^2x\\), which is not the integrand \\(\\frac{1}{1+x^2}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sin x\\right)=\\cos x\\), which is not the integrand \\(\\frac{1}{1+x^2}\\).",
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\frac{1}{1+x^2}\\)."
       ],
       "key": "The pen marks on the photographed copy choose this answer and count it as right."
      },
      {
       "type": "mcq",
       "q": "The local maximum value of the function \\(f(x)=x^3-3x^2-9x+1\\) at \\(-2\\le x\\le 6\\) is",
       "o": [
        "-2",
        "(-1,6),(6,55)",
        "(2,1),(3,1)",
        "\\(4x\\)"
       ],
       "a": 1,
       "why": "Correct. \\(f'(x)=3(x+1)(x-3)\\) changes from + to − at \\(x=-1\\), where \\(f(-1)=6\\). On this closed interval the function is also rising up to the end \\(x=6\\), where \\(f(6)=55\\). The lecture counts both: \"Local maximum: (−1, 6) and (6, 55)\". (L5, Graphs on closed intervals)",
       "ow": [
        "−2 is the left end of the interval, where \\(f(-2)=-1\\) is the lowest point nearby, so it is a local minimum.",
        null,
        "These points are not on the graph: \\(f(2)=-21\\) and \\(f(3)=-26\\), and 3 is a local minimum.",
        "A maximum is a point or a number; \\(4x\\) is a changing expression."
       ],
       "key": "The pen marks on the photographed copy choose this answer and count it as right. The handwritten solution file on the site answers −2 instead. That is wrong: it only looked at where f'' is negative, and f(−2) = −1 is a local minimum."
      },
      {
       "type": "mcq",
       "q": "The domain of the function \\(f(x)=x^5+3x+4\\) is",
       "o": [
        "\\(\\mathbb{R}\\)",
        "4",
        "\\(\\mathbb{R}\\setminus\\{3\\}\\)",
        "\\(\\mathbb{R}\\setminus\\{1\\}\\)"
       ],
       "a": 0,
       "why": "Correct. It is a polynomial, so every real number is allowed. (L1, Polynomial Functions and Domain)",
       "ow": [
        null,
        "4 is the constant term \\(f(0)\\); a domain is a set of x values, not one number.",
        "Nothing goes wrong at \\(x=3\\): there is no denominator that becomes zero.",
        "Nothing goes wrong at \\(x=1\\): \\(f(1)=1+3+4=8\\), a normal value, so 1 stays in the domain."
       ],
       "key": "The pen marks on the photographed copy choose this answer and count it as right."
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int(2x+4)\\,dx\\) is",
       "o": [
        "\\(4x+3\\)",
        "\\(3x\\)",
        "\\((x^2+4x+c)\\)",
        "0"
       ],
       "a": 2,
       "why": "Correct. \\(2\\cdot\\frac{x^2}{2}+4x+c=x^2+4x+c\\). (L7, integration formulas 1 and 2)",
       "ow": [
        "Differentiate it back: \\(\\frac{d}{dx}\\left(4x+3\\right)=4\\), which is not the integrand \\(2x+4\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(3x\\right)=3\\), which is not the integrand \\(2x+4\\).",
        null,
        "The derivative of 0 is 0, not \\(2x+4\\); an indefinite integral of a non-zero function is never 0."
       ],
       "key": "The pen marks on the photographed copy choose this answer and count it as right."
      },
      {
       "type": "mcq",
       "q": "The domain of the function \\(f(x)=\\sqrt{4-x}+\\frac{2}{x+1}\\) is",
       "o": [
        "\\((-\\infty,4]\\setminus\\{-1\\}\\)",
        "\\((-\\infty,4)\\)",
        "(3,-3)",
        "(2,4)"
       ],
       "a": 0,
       "why": "Correct. The root needs \\(x\\le 4\\) and the fraction needs \\(x\\neq -1\\). 4 itself is allowed because \\(\\sqrt0=0\\). (L1, Example 1.23 (1), the same function: the lecture's answer is \\((-\\infty,4]\\setminus\\{-1\\}\\). The photo is too blurred to read the bracket after 4 surely, but this is the only choice that takes every number up to 4 and leaves out only −1.)",
       "ow": [
        null,
        "It keeps \\(x=-1\\), where the fraction is \\(\\frac20\\), which is not defined. It also drops 4, although \\(f(4)=\\frac25\\) is fine.",
        "It is not a proper interval: it starts at 3 and ends at −3, and x must be allowed up to 4.",
        "These values are allowed but \\(x=0\\) is allowed too: \\(f(0)=2+2=4\\)."
       ],
       "key": "The pen marks on the photographed copy choose this answer and count it as right."
      },
      {
       "type": "mcq",
       "q": "The derivative of function \\(f(x)=2\\sqrt x-3\\sin x\\) is",
       "o": [
        "\\(\\frac{1}{\\sqrt x}-3\\cos x\\)",
        "\\(\\sin x\\)",
        "\\(\\cos x\\)",
        "\\(\\sin 2x\\)"
       ],
       "a": 0,
       "why": "Correct. \\(2\\cdot\\frac{1}{2\\sqrt x}=\\frac{1}{\\sqrt x}\\), and the derivative of \\(\\sin x\\) is \\(\\cos x\\). (L4, Derivative of Trigonometric Functions)",
       "ow": [
        null,
        "The sine must turn into a cosine. Test at \\(x=1\\): the true derivative is \\(-0.621\\), but this option gives \\(0.841\\).",
        "The factor −3 and the term \\(2\\sqrt x\\) are lost. Test at \\(x=1\\): the true derivative is \\(-0.621\\), but this option gives \\(0.54\\).",
        "Test at \\(x=1\\): the true derivative is \\(-0.621\\), but this option gives \\(0.909\\)."
       ],
       "key": "The pen marks on the photographed copy choose this answer and count it as right."
      },
      {
       "type": "mcq",
       "q": "The integration of function \\(f(x)=\\int(3x^2-6x+2\\cos x)\\,dx\\) is",
       "o": [
        "\\(x^3-3x^2+2\\sin x+c\\)",
        "\\(2x+7\\)",
        "\\(x^3+3x\\)",
        "\\(2x^2+c\\)"
       ],
       "a": 0,
       "why": "Correct. Term by term: \\(3x^2\\to x^3\\), \\(-6x\\to -3x^2\\), \\(2\\cos x\\to 2\\sin x\\). (L7, integration formulas 2 and 5)",
       "ow": [
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2x+7\\right)=2\\), which is not the integrand \\(3x^2-6x+2\\cos x\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(x^3+3x\\right)=3x^2+3\\), which is not the integrand \\(3x^2-6x+2\\cos x\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2x^2\\right)=4x\\), which is not the integrand \\(3x^2-6x+2\\cos x\\)."
       ],
       "key": "The pen marks on the photographed copy choose this answer and count it as right."
      },
      {
       "type": "mcq",
       "q": "If \\(h(x)=\\sqrt{4x^2+5}\\), then \\(h'(1)=\\)",
       "o": [
        "4",
        "\\(\\frac34\\)",
        "8",
        "\\(\\frac43\\)"
       ],
       "a": 3,
       "why": "Correct. \\(h'(x)=\\frac{8x}{2\\sqrt{4x^2+5}}\\), so \\(h'(1)=\\frac{8}{2\\cdot 3}=\\frac43\\). (L3, General power rule)",
       "ow": [
        "4 is \\(\\frac82\\): the division by \\(\\sqrt9=3\\) was forgotten.",
        "\\(\\frac34\\) is the right answer turned upside down; the root belongs in the denominator.",
        "8 is only the derivative of the inside, \\(8x\\) at 1; the root's own derivative is missing.",
        null
       ],
       "key": "The pen marks on the photographed copy chose b at first and then count it as wrong."
      },
      {
       "type": "mcq",
       "q": "The integration of function \\(f(x)=\\int(1+x)(1+2x)\\,dx\\) is",
       "o": [
        "\\(2x+4\\)",
        "\\(\\frac{2x^3}{3}+\\frac{3x^2}{2}+x+c\\)",
        "\\(x+c\\)",
        "\\(3x+3\\)"
       ],
       "a": 1,
       "why": "Correct. Open the brackets first: \\(1+3x+2x^2\\), then integrate each term. (L7, power rule for integrals)",
       "ow": [
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2x+4\\right)=2\\), which is not the integrand \\((1+x)(1+2x)\\).",
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(x\\right)=1\\), which is not the integrand \\((1+x)(1+2x)\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(3x+3\\right)=3\\), which is not the integrand \\((1+x)(1+2x)\\)."
       ],
       "key": "The pen marks on the photographed copy chose c at first and then count it as wrong."
      },
      {
       "type": "mcq",
       "q": "The value of integration \\(\\int e^{5x}\\,dx\\) is",
       "o": [
        "\\(\\frac{e^{5x}}{5}+c\\)",
        "\\(5x\\)",
        "\\(2x+1\\)",
        "\\(\\ln 2x\\)"
       ],
       "a": 0,
       "why": "Correct. \\(\\int e^{kx}\\,dx=\\frac1ke^{kx}+c\\) with \\(k=5\\). (L7, integration formula 12)",
       "ow": [
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(5x\\right)=5\\), which is not the integrand \\(e^{5x}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2x+1\\right)=2\\), which is not the integrand \\(e^{5x}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\ln 2x\\right)=\\frac1x\\), which is not the integrand \\(e^{5x}\\)."
       ],
       "key": "The pen marks on the photographed copy choose this answer and count it as right."
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int\\cos 2x\\,dx\\) is",
       "o": [
        "\\(\\frac12\\sin 2x+c\\)",
        "\\(\\cos x+c\\)",
        "0",
        "\\(3x+c\\)"
       ],
       "a": 0,
       "why": "Correct. The derivative of \\(\\sin 2x\\) is \\(2\\cos 2x\\), so we divide by 2. (L7, trigonometric integrals of the section)",
       "ow": [
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x\\right)=-\\sin x\\), which is not the integrand \\(\\cos 2x\\).",
        "The derivative of 0 is 0, not \\(\\cos 2x\\), so 0 cannot be an antiderivative.",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(3x\\right)=3\\), which is not the integrand \\(\\cos 2x\\)."
       ],
       "key": "The pen marks on the photographed copy choose this answer and count it as right."
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int_0^1x^3-3x^2+1\\,dx\\) is",
       "o": [
        "\\(3x+3\\)",
        "\\(\\frac14\\)",
        "\\(\\frac23\\)",
        "0"
       ],
       "a": 1,
       "why": "Correct. \\(\\left[\\frac{x^4}{4}-x^3+x\\right]_0^1=\\frac14-1+1=\\frac14\\). (L7, Fundamental Theorem of Calculus)",
       "ow": [
        "A definite integral is a number; an answer that still contains x is impossible here.",
        null,
        "Put the limits again: \\(\\frac14-1+1=\\frac14=0.25\\), which is not \\(0.667\\).",
        "The three parts are \\(\\frac14\\), −1 and 1; the last two cancel but \\(\\frac14\\) remains."
       ],
       "key": "The pen marks on the photographed copy chose a at first and then count it as wrong."
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int(x+1)\\,dx\\) is",
       "o": [
        "\\(2x\\)",
        "\\(\\frac{x^2}{2}+x+c\\)",
        "\\(4x\\)",
        "\\(3x\\)"
       ],
       "a": 1,
       "why": "Correct. \\(x\\to\\frac{x^2}{2}\\) and \\(1\\to x\\), plus the constant. (L7, integration formulas 1 and 2)",
       "ow": [
        "Differentiate it back: \\(\\frac{d}{dx}\\left(2x\\right)=2\\), which is not the integrand \\(x+1\\).",
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(4x\\right)=4\\), which is not the integrand \\(x+1\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(3x\\right)=3\\), which is not the integrand \\(x+1\\)."
       ],
       "key": "The pen marks on the photographed copy chose d at first and then count it as wrong."
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int\\frac1x\\,dx\\) is",
       "o": [
        "\\(\\ln x+c\\)",
        "\\(\\ln 3x\\)",
        "\\(4\\ln x\\)",
        "\\(2\\ln 3\\)"
       ],
       "a": 0,
       "why": "Correct. \\(\\int\\frac1x\\,dx=\\ln|x|+c\\). (L7, integration formula 3)",
       "ow": [
        null,
        "\\(\\ln 3x=\\ln x+\\ln 3\\) is only one antiderivative; the constant c of the general answer is missing.",
        "Its derivative is \\(\\frac4x\\), four times too big, and the constant is missing.",
        "\\(2\\ln 3\\) is a fixed number, so its derivative is 0, not \\(\\frac1x\\)."
       ],
       "key": "The pen marks on the photographed copy choose this answer and count it as right."
      }
     ]
    },
    {
     "title": "Question 2 · Answer the following question",
     "marks": "25 marks [15+10]",
     "items": [
      {
       "type": "written",
       "q": "a) Evaluate each of the following integrals: 1) \\(\\int\\sin^2x\\,dx\\)",
       "ans": "Use the half-angle identity to remove the square.\\[\\sin^2x=\\frac12(1-\\cos 2x)\\]Integrate.\\[\\int\\sin^2x\\,dx=\\frac12\\int(1-\\cos 2x)\\,dx\\]\\[=\\frac12x-\\frac14\\sin 2x+c\\](L7, trigonometric identities of the section)"
      },
      {
       "type": "written",
       "q": "a) 2) \\(\\int 3e^x+5\\cos x-10\\sec^2x\\,dx\\)",
       "ans": "Every term is in the table of integrals.\\[=3e^x+5\\sin x-10\\tan x+c\\](L7, Example 2 a, the same integral)"
      },
      {
       "type": "written",
       "q": "a) 3) \\(\\int\\frac{1}{x^2+4x+5}\\,dx\\)",
       "ans": "The denominator has no real factors, so complete the square.\\[x^2+4x+5=(x+2)^2-4+5\\]\\[=(x+2)^2+1\\]Now it is the inverse tangent form with \\(u=x+2\\) and \\(a=1\\).\\[\\int\\frac{1}{(x+2)^2+1}\\,dx=\\tan^{-1}(x+2)+c\\](L9, Complete the square method, Ex 3)"
      },
      {
       "type": "written",
       "q": "a) 4) \\(\\int(2x+1)e^x\\,dx\\)",
       "ans": "Integration by parts: take u as the polynomial, because it becomes simpler when we differentiate.\\[u=2x+1,\\quad du=2\\,dx\\]\\[dv=e^x\\,dx,\\quad v=e^x\\]Substitute in \\(uv-\\int v\\,du\\).\\[=(2x+1)e^x-\\int 2e^x\\,dx\\]\\[=(2x+1)e^x-2e^x+c\\]\\[=(2x-1)e^x+c\\](L9, Integration by parts; Sheet 4 p)"
      },
      {
       "type": "written",
       "q": "a) 5) \\(\\int\\frac{5x-3}{x^2-2x-3}\\,dx\\)",
       "ans": "Factor the denominator and split into partial fractions.\\[x^2-2x-3=(x+1)(x-3)\\]\\[\\frac{5x-3}{(x+1)(x-3)}=\\frac{A}{x+1}+\\frac{B}{x-3}\\]\\[5x-3=A(x-3)+B(x+1)\\]At \\(x=3\\): \\(12=4B\\), so \\(B=3\\). At \\(x=-1\\): \\(-8=-4A\\), so \\(A=2\\).<br>Integrate.\\[\\int\\left(\\frac{2}{x+1}+\\frac{3}{x-3}\\right)dx\\]\\[=2\\ln|x+1|+3\\ln|x-3|+c\\](L9, Partial Fractions, the opening example of the lecture)"
      },
      {
       "type": "written",
       "q": "b) Find the area bounded by the graphs of \\(y=x^2\\) and \\(y=2-x^2\\) for \\(0\\le x\\le 2\\)",
       "ans": "<b>Step 1, intersection.</b>\\[x^2=2-x^2\\Rightarrow x^2=1\\]\\[x=1\\ \\text{(inside the interval)}\\]From 0 to 1 the upper curve is \\(2-x^2\\); from 1 to 2 the upper curve is \\(x^2\\). So use two integrals.<br><b>Step 2, the two areas.</b>\\[A_1=\\int_0^1(2-2x^2)\\,dx\\]\\[=\\left[2x-\\frac{2x^3}{3}\\right]_0^1=\\frac43\\]\\[A_2=\\int_1^2(2x^2-2)\\,dx\\]\\[=\\left[\\frac{2x^3}{3}-2x\\right]_1^2=\\frac43+\\frac43=\\frac83\\]<b>Step 3, total.</b>\\[A=\\frac43+\\frac83=4\\](L8, Example 2.10, the same question)"
      }
     ]
    },
    {
     "title": "Question 3 · Answer the following question",
     "marks": "20 marks [10+10]",
     "items": [
      {
       "type": "written",
       "q": "a) The function f, g are defined as \\(f(x)=2x+1\\) and \\(g(x)=\\frac{3}{4x-5}\\). Find the domain of the function f, the domain of the function g and find the fog(x)?",
       "ans": "<b>Domain of f:</b> a linear function accepts every number.\\[D_f=\\mathbb{R}\\]<b>Domain of g:</b> \\(4x-5\\neq 0\\), so \\(x\\neq\\frac54\\).\\[D_g=\\mathbb{R}\\setminus\\left\\{\\tfrac54\\right\\}\\]<b>fog(x):</b> put \\(g(x)\\) inside \\(f\\).\\[f(g(x))=2\\cdot\\frac{3}{4x-5}+1\\]\\[=\\frac{6}{4x-5}+1=\\frac{4x+1}{4x-5}\\]Its domain is also \\(\\mathbb{R}\\setminus\\{\\frac54\\}\\). (L1, Composition of Functions)"
      },
      {
       "type": "written",
       "q": "b) Use the definition of the derivative to compute the derivative \\(f'(x)\\) for the function \\(f(x)=\\frac{1}{2x+5}\\)?",
       "ans": "<b>Step 1, write the definition.</b>\\[f'(x)=\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}\\]\\[=\\lim_{h\\to 0}\\frac1h\\left[\\frac{1}{2x+2h+5}-\\frac{1}{2x+5}\\right]\\]<b>Step 2, common denominator.</b>\\[=\\lim_{h\\to 0}\\frac1h\\cdot\\frac{(2x+5)-(2x+2h+5)}{(2x+2h+5)(2x+5)}\\]\\[=\\lim_{h\\to 0}\\frac1h\\cdot\\frac{-2h}{(2x+2h+5)(2x+5)}\\]<b>Step 3, cancel h, then put \\(h=0\\).</b>\\[=\\lim_{h\\to 0}\\frac{-2}{(2x+2h+5)(2x+5)}\\]\\[f'(x)=\\frac{-2}{(2x+5)^2}\\]The question asks for the definition, so using the power rule directly is not enough; use that rule only to check the result. (L3, Using Limits to Calculate a Derivative, the same example)"
      }
     ]
    }
   ]
  },
  {
   "title": "Mathematics II · Final Exam 2022/2023",
   "meta": "Final exam · 2 hours · 60 marks · BS110 Mathematics (II) · Dr. Shereen Magdy, Dr. Abdelraheam Ahmed",
   "note": "This is a paper of another course, Mathematics II (BS110), not of Calculus BS101. The class site has it twice, as \"summer 2022-2023\" and as \"summer 2023-2024\"; both files are the same page, and its header says 2022/2023. It is kept here because its integrals and differential equations are the topics of Lectures 7, 9 and 10. Transcribed from a clear photo. There is no key and there are no marks on the page.",
   "sections": [
    {
     "title": "Question 1 · Solve the following integrals",
     "marks": "30 marks",
     "items": [
      {
       "type": "written",
       "q": "1) \\(\\int(w+\\sqrt{w^3})(w-\\sqrt{w^3})\\,dw\\)",
       "ans": "It has the form \\((a+b)(a-b)=a^2-b^2\\).\\[=\\int(w^2-w^3)\\,dw\\]\\[=\\frac{w^3}{3}-\\frac{w^4}{4}+c\\](L7, power rule for integrals)"
      },
      {
       "type": "written",
       "q": "2) \\(\\int 3\\sqrt[4]{x^3}+\\frac{7}{x^5}+\\frac{1}{6\\sqrt x}\\,dx\\)",
       "ans": "Write everything as powers.\\[=\\int\\left(3x^{3/4}+7x^{-5}+\\frac16x^{-1/2}\\right)dx\\]Integrate term by term.\\[=3\\cdot\\frac{x^{7/4}}{7/4}+7\\cdot\\frac{x^{-4}}{-4}+\\frac16\\cdot\\frac{x^{1/2}}{1/2}+c\\]\\[=\\frac{12}{7}x^{7/4}-\\frac74x^{-4}+\\frac13x^{1/2}+c\\](L7, Example 1.1 c, the same integral)"
      },
      {
       "type": "written",
       "q": "3) \\(\\int xe^{x^2+3}\\,dx\\)",
       "ans": "Substitute the power.\\[u=x^2+3,\\quad x\\,dx=\\frac12\\,du\\]\\[\\frac12\\int e^u\\,du=\\frac12e^{x^2+3}+c\\](L9, Integration by substitution)"
      },
      {
       "type": "written",
       "q": "4) \\(\\int\\frac{x}{x^2+1}\\,dx\\)",
       "ans": "Substitute the denominator.\\[u=x^2+1,\\quad x\\,dx=\\frac12\\,du\\]\\[\\frac12\\int\\frac{du}{u}=\\frac12\\ln(x^2+1)+c\\](L9, Integration by substitution; Sheet 4 j; solved in the section)"
      },
      {
       "type": "written",
       "q": "5) \\(\\int x^4(4-2x^5)^4\\,dx\\)",
       "ans": "The derivative of the bracket is \\(-10x^4\\).\\[u=4-2x^5,\\quad x^4\\,dx=-\\frac{1}{10}\\,du\\]So\\[=-\\frac{1}{10}\\int u^4\\,du=-\\frac{1}{10}\\cdot\\frac{u^5}{5}+c\\]\\[=-\\frac{(4-2x^5)^5}{50}+c\\](L9, Integration by substitution)"
      },
      {
       "type": "written",
       "q": "6) \\(\\int\\frac{1}{1+x^2}\\,dx\\)",
       "ans": "It is a standard form of the table.\\[=\\tan^{-1}x+c\\](L7, integration formula 16 with \\(a=1\\))"
      }
     ]
    },
    {
     "title": "Question 2 · By using integration by parts find the following integrals",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "\\(\\int x\\cos x\\,dx\\)",
       "ans": "Take u as x, because it disappears when we differentiate.\\[u=x,\\quad du=dx\\]\\[dv=\\cos x\\,dx,\\quad v=\\sin x\\]Then\\[=x\\sin x-\\int\\sin x\\,dx\\]\\[=x\\sin x+\\cos x+c\\](L9, Integration by parts)"
      },
      {
       "type": "written",
       "q": "\\(\\int x^3\\ln x\\,dx\\)",
       "ans": "Take u as the logarithm.\\[u=\\ln x,\\quad du=\\frac1x\\,dx\\]\\[dv=x^3\\,dx,\\quad v=\\frac{x^4}{4}\\]Then\\[=\\frac{x^4}{4}\\ln x-\\frac14\\int x^3\\,dx\\]\\[=\\frac{x^4}{4}\\ln x-\\frac{x^4}{16}+c\\](L9, Integration by parts)"
      }
     ]
    },
    {
     "title": "Question 3 · Solve the D.E for",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "1) \\((x^2y+2x^2)\\frac{dy}{dx}=xy+2y+x+2\\)",
       "ans": "<b>Step 1, factor both sides.</b>\\[x^2(y+2)\\frac{dy}{dx}=y(x+2)+(x+2)\\]\\[x^2(y+2)\\frac{dy}{dx}=(x+2)(y+1)\\]<b>Step 2, separate the variables.</b>\\[\\frac{y+2}{y+1}\\,dy=\\frac{x+2}{x^2}\\,dx\\]\\[\\left(1+\\frac{1}{y+1}\\right)dy=\\left(\\frac1x+\\frac{2}{x^2}\\right)dx\\]<b>Step 3, integrate both sides.</b>\\[y+\\ln|y+1|=\\ln|x|-\\frac2x+c\\]We divided by \\(y+1\\), so \\(y=-1\\) is also a (constant) solution. ‡ (L10, the last example of the lecture is this same equation)"
      },
      {
       "type": "written",
       "q": "2) \\(\\frac{dy}{dx}=2xy^2\\)",
       "ans": "<b>Step 1, separate the variables.</b>\\[y^{-2}\\,dy=2x\\,dx\\]<b>Step 2, integrate.</b>\\[-\\frac1y=x^2+c\\]<b>Step 3, solve for y.</b>\\[y=-\\frac{1}{x^2+c}\\]This assumes y is never zero (\\(y=0\\) is also a solution). (L10, Separable Differential Equations, the same example)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2022/2023",
   "meta": "Midterm · 1 hour · 20 marks · BS 101 Calculus · Dr. Shereen Magdy",
   "note": "Transcribed from one clear photo. The model letter is not printed on this page (another midterm of the same year, Model B, is listed separately). There is no key, there are no pencil marks, and the marks of each question are not printed.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "",
     "items": [
      {
       "type": "written",
       "q": "a) Let \\(f(x)=\\frac{1}{x+5}\\), \\(g(x)=\\sqrt{x-4}\\). Find \\(f(g(x))\\), \\(g(f(x))\\) and describe the domains of f(x) and g(x).",
       "ans": "<b>Domain of f:</b> the denominator must not be zero, so \\(x+5\\neq 0\\).\\[D_f=\\mathbb{R}\\setminus\\{-5\\}\\]<b>Domain of g:</b> what is under the square root must be zero or more, so \\(x-4\\ge 0\\).\\[D_g=[4,\\infty)\\]<b>f(g(x)):</b> put \\(g(x)\\) in place of \\(x\\) inside \\(f\\).\\[f(g(x))=\\frac{1}{g(x)+5}=\\frac{1}{\\sqrt{x-4}+5}\\]Its domain is \\([4,\\infty)\\), because the root is never negative and so the denominator is never zero.<br><b>g(f(x)):</b> put \\(f(x)\\) in place of \\(x\\) inside \\(g\\).\\[g(f(x))=\\sqrt{f(x)-4}=\\sqrt{\\frac{1}{x+5}-4}\\]\\[=\\sqrt{\\frac{-4x-19}{x+5}}\\]Its domain needs \\(\\frac{1}{x+5}\\ge 4\\), that is \\(0\\lt x+5\\le\\frac14\\), so it is \\(\\left(-5,-\\frac{19}{4}\\right]\\).<br>(L1, Domain of a Function and Composition of Functions)"
      }
     ]
    },
    {
     "title": "Question 2 · Find the derivative of the function",
     "marks": "",
     "items": [
      {
       "type": "written",
       "q": "1) \\(y=x^2\\sin x\\)",
       "ans": "Product rule, and the derivative of \\(\\sin x\\) is \\(\\cos x\\).\\[y'=2x\\sin x+x^2\\cos x\\](L4, Exercise 2: the same function is solved in the book, page 99)"
      },
      {
       "type": "written",
       "q": "2) \\(y=\\sqrt x(1+x)\\)",
       "ans": "Either open the bracket or use the product rule. Opening it is shorter.\\[y=x^{1/2}+x^{3/2}\\]\\[y'=\\frac12x^{-1/2}+\\frac32x^{1/2}\\]As one fraction:\\[y'=\\frac{1}{2\\sqrt x}+\\frac{3\\sqrt x}{2}=\\frac{1+3x}{2\\sqrt x}\\]The product rule gives the same: \\(\\frac{1}{2\\sqrt x}(1+x)+\\sqrt x\\). (L4, Product Rule)"
      },
      {
       "type": "written",
       "q": "3) \\(y=\\ln x^2\\)",
       "ans": "Bring the power down: \\(\\ln x^2=2\\ln x\\) (for \\(x\\gt 0\\)).\\[y'=\\frac2x\\]The chain rule gives the same: \\(\\frac{2x}{x^2}=\\frac2x\\). (L6, Derivative Rules for Natural Logarithms)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2022/2023 · Model B",
   "meta": "Midterm · 1 hour · 20 marks · BS101 Calculus · Dr. Shereen Magdy",
   "note": "Transcribed from one clear photo (Model B). There is no key, there are no pencil marks, and the marks of each question are not printed.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "",
     "items": [
      {
       "type": "written",
       "q": "The function f, g are defined as \\(f(x)=2x+4\\) and \\(g(x)=\\frac{2}{4x-5}\\). Find the domain of the function f, the domain of the function g and find the fog(x) and gof(x)?",
       "ans": "<b>Domains.</b> f is linear; for g we need \\(4x-5\\neq 0\\).\\[D_f=\\mathbb{R}\\]\\[D_g=\\mathbb{R}\\setminus\\left\\{\\tfrac54\\right\\}\\]<b>fog(x):</b> put \\(g(x)\\) inside \\(f\\).\\[f(g(x))=2\\cdot\\frac{2}{4x-5}+4\\]\\[=\\frac{4}{4x-5}+4=\\frac{16x-16}{4x-5}\\]<b>gof(x):</b> put \\(f(x)\\) inside \\(g\\).\\[g(f(x))=\\frac{2}{4(2x+4)-5}\\]\\[=\\frac{2}{8x+11}\\]fog is defined for \\(x\\neq\\frac54\\) and gof for \\(x\\neq-\\frac{11}{8}\\). (L1, Composition of Functions)"
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "",
     "items": [
      {
       "type": "written",
       "q": "Let \\(f(x)=3x^4-4x^3+2\\). a) Find the intervals on which the function f is increasing or decreasing and find the local maximum and local minimum?",
       "ans": "<b>Step 1, first derivative and critical values.</b>\\[f'(x)=12x^3-12x^2\\]\\[=12x^2(x-1)=0\\]\\[x=0,\\quad x=1\\]<b>Step 2, its sign.</b> The factor \\(12x^2\\) is never negative, so the sign follows \\(x-1\\): \\(f'(-1)=-24\\), \\(f'(0.5)=-1.5\\), \\(f'(2)=48\\).<br>Decreasing on \\((-\\infty,1)\\) (the slope is zero only for a moment at \\(x=0\\)).<br>Increasing on \\((1,\\infty)\\).<br><b>Step 3, local points.</b> At \\(x=1\\) the sign goes from − to +, so it is a local minimum.\\[f(1)=3-4+2=1\\]Local minimum point \\((1,1)\\). At \\(x=0\\) the sign does not change, so there is no maximum or minimum there, and the function has <b>no local maximum</b>. (L5, First Derivative Test)"
      },
      {
       "type": "written",
       "q": "Let \\(f(x)=3x^4-4x^3+2\\). b) Find the intervals on which the graph of f is concave up or concave down?",
       "ans": "<b>Step 1, second derivative.</b>\\[f''(x)=36x^2-24x\\]\\[=12x(3x-2)=0\\]\\[x=0,\\quad x=\\frac23\\]<b>Step 2, its sign.</b> \\(f''(-1)=60\\), \\(f''(0.5)=-3\\), \\(f''(1)=12\\).<br>Concave up on \\((-\\infty,0)\\) and \\(\\left(\\frac23,\\infty\\right)\\).<br>Concave down on \\(\\left(0,\\frac23\\right)\\).<br><b>Step 3, inflection points.</b> The concavity changes at both values.\\[f(0)=2\\]\\[f\\left(\\tfrac23\\right)=\\tfrac{16}{27}-\\tfrac{32}{27}+2=\\tfrac{38}{27}\\]The inflection points are \\((0,2)\\) and \\(\\left(\\frac23,\\frac{38}{27}\\right)\\). (L5, Test for Inflection Points)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2021/2022",
   "meta": "First term final · 2 hours · 60 marks · BS 108 Math 1 · Dr. Shereen Magdy, Dr. Dena Mohamed",
   "note": "Transcribed from a clean scan of all 4 pages; a second photo of the same paper carries a student's marks. There is no official key. Two choice questions are faulty: in item 10 the correct slope is −1 and it is not among the choices, and in item 19 the correct value is about 0.844 and it is not among the choices. Each answer says so. A student's handwritten solution also exists; it left some questions out and has a wrong answer in Question 2 item 9, so it was used only as a hint.",
   "sections": [
    {
     "title": "Question 1 · Choose the correct answer",
     "marks": "20 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The integration of function \\(f(x)=\\frac{1}{(1+x^2)}\\) is",
       "o": [
        "\\(\\tan x\\)",
        "\\(\\cos x+1\\)",
        "\\(\\sec x\\)",
        "\\(\\tan^{-1}x\\)"
       ],
       "a": 3,
       "why": "Correct. It is \\(\\tan^{-1}x+c\\) (the paper leaves out the constant). (L7, integration formula 16)",
       "ow": [
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\tan x\\right)=\\sec^2x\\), which is not the integrand \\(\\frac{1}{1+x^2}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\cos x+1\\right)=-\\sin x\\), which is not the integrand \\(\\frac{1}{1+x^2}\\).",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(\\sec x\\right)=\\sec x\\tan x\\), which is not the integrand \\(\\frac{1}{1+x^2}\\).",
        null
       ],
       "key": "A student marked d on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "The domain of the function \\(f(x)=\\frac{1}{\\sqrt{x^2-4}}\\) is",
       "o": [
        "(-2,2)",
        "\\((-\\infty,-2)\\cup(2,\\infty)\\)",
        "\\((2,\\infty)\\)",
        "\\(\\mathbb{R}\\)"
       ],
       "a": 1,
       "why": "Correct. The root is in the denominator, so \\(x^2-4\\gt 0\\), that is \\(x\\lt -2\\) or \\(x\\gt 2\\). (L1, Domain of a Function)",
       "ow": [
        "Inside this interval \\(x^2-4\\) is negative: at \\(x=0\\) the root is \\(\\sqrt{-4}\\).",
        null,
        "It forgets the negative side: \\(x=-3\\) gives \\(\\frac{1}{\\sqrt5}\\), which is fine.",
        "At \\(x=2\\) the denominator is 0 and at \\(x=0\\) the root is not real, so not all numbers work."
       ],
       "key": "A student marked b on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "The area between \\(y=x^2\\) and \\(y=\\sqrt x\\) is",
       "o": [
        "\\(\\frac12\\)",
        "\\(\\frac13\\)",
        "\\(\\frac25\\)",
        "\\(\\frac65\\)"
       ],
       "a": 1,
       "why": "Correct. They meet at 0 and 1 with \\(\\sqrt x\\) on top: \\(\\int_0^1(\\sqrt x-x^2)\\,dx=\\frac23-\\frac13=\\frac13\\). (L8, REV 2 Example 1, the same question)",
       "ow": [
        "\\(\\frac12\\) is the area under \\(y=x\\) from 0 to 1, a different curve.",
        null,
        "The area under \\(\\sqrt x\\) is \\(\\frac23\\), and taking away \\(\\frac13\\) leaves \\(\\frac13\\), not \\(\\frac25\\).",
        "The region lies inside the unit square, so its area must be less than 1, and \\(\\frac65\\) is more."
       ],
       "key": "A student marked b on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "The \\(f(x)=3(x^2+1)\\) derivative of function is",
       "o": [
        "\\(2x\\)",
        "\\(4x\\)",
        "\\(6x\\)",
        "\\(2x+2\\)"
       ],
       "a": 2,
       "why": "Correct. \\(3\\cdot 2x=6x\\). (L3, Constant-multiple rule)",
       "ow": [
        "The factor 3 was forgotten. Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(2\\).",
        "Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(4\\).",
        null,
        "The constant 1 must vanish. Test at \\(x=1\\): the true derivative is \\(6\\), but this option gives \\(4\\)."
       ],
       "key": "A student marked c on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "The domain of the function \\(f(x)=x^4+2x+\\sqrt x+\\frac1x\\) is",
       "o": [
        "\\(\\mathbb{R}\\)",
        "\\(\\mathbb{R}\\setminus\\{0\\}\\)",
        "\\((0,\\infty)\\)",
        "None of above"
       ],
       "a": 2,
       "why": "Correct. \\(\\sqrt x\\) needs \\(x\\ge 0\\) and \\(\\frac1x\\) needs \\(x\\neq 0\\); together \\(x\\gt 0\\). (L1, Domain of a Function)",
       "ow": [
        "Negative numbers fail because of \\(\\sqrt x\\), and 0 fails because of \\(\\frac1x\\).",
        "It takes care of \\(\\frac1x\\) only: at \\(x=-1\\) the term \\(\\sqrt{-1}\\) is not real.",
        null,
        "The right set \\((0,\\infty)\\) is written in choice c, so \"none\" is false."
       ],
       "key": "A student marked c on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "Let \\(f(x)=\\sqrt{x+3},\\ g(x)=\\frac{1}{x-2}\\). Then \\((f\\circ g)(x)\\) is",
       "o": [
        "\\(\\sqrt{x+1}\\)",
        "\\(\\sqrt{\\frac{1}{x-2}+3}\\)",
        "\\(\\frac{1}{\\sqrt{x+3}-2}\\)",
        "\\(\\frac{1}{x+1}\\)"
       ],
       "a": 1,
       "why": "Correct. \\((f\\circ g)(x)=f(g(x))\\): put \\(\\frac{1}{x-2}\\) in place of x under the root. (L1, Composition of Functions)",
       "ow": [
        "It adds \\(x-2\\) and 3 as if g were \\(x-2\\); the reciprocal was lost.",
        null,
        "This is \\((g\\circ f)(x)\\), the composition in the opposite order.",
        "It adds 3 to the denominator of g and forgets the square root of f."
       ],
       "key": "A student marked b on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "The slope of the tangent line to the curve given by \\(f(x)=3\\cos x+4x\\) at \\(x=\\frac{\\pi}{2}\\)",
       "o": [
        "-4",
        "-3",
        "-1",
        "1"
       ],
       "a": 3,
       "why": "Correct. \\(f'(x)=-3\\sin x+4\\), and \\(\\sin\\frac{\\pi}{2}=1\\), so the slope is \\(-3+4=1\\). (L4, Derivative of Trigonometric Functions)",
       "ow": [
        "−4 has the wrong sign for the derivative of \\(4x\\) and ignores the cosine term.",
        "−3 is the derivative of \\(3\\cos x\\) alone at this point; the +4 from \\(4x\\) is missing.",
        "−1 is \\(3-4\\): both signs are reversed. The right sum is \\(-3+4=+1\\).",
        null
       ],
       "key": "A student marked d on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "The function \\(f(x)=4x-x^2\\) has the maximum at x =",
       "o": [
        "2",
        "-2",
        "4",
        "0"
       ],
       "a": 0,
       "why": "Correct. \\(f'(x)=4-2x=0\\) gives \\(x=2\\), and \\(f''(x)=-2\\lt 0\\), so it is a maximum. (L5, Second Derivative Test)",
       "ow": [
        null,
        "At \\(x=-2\\) the slope is \\(4+4=8\\), not zero, so there is no maximum there.",
        "4 is the maximum <b>value</b> \\(f(2)=4\\), but the question asks for x.",
        "At \\(x=0\\) the slope is 4, so the function is still rising there."
       ],
       "key": "A student marked a on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "The domain of the function is \\(f(x)=x^2+3x+1\\)",
       "o": [
        "\\(\\mathbb{R}\\)",
        "\\(\\mathbb{R}\\setminus\\{0\\}\\)",
        "\\((0,\\infty)\\)",
        "\\([0,\\infty)\\)"
       ],
       "a": 0,
       "why": "Correct. It is a polynomial (a quadratic function), so every real number is allowed. (L1, Quadratic Functions and Domain)",
       "ow": [
        null,
        "At \\(x=0\\) the function is 1, a normal value; 0 would be removed only if x were in a denominator.",
        "Negative numbers are allowed too: \\(f(-1)=1-3+1=-1\\), so the domain does not stop at 0.",
        "This is the domain of \\(\\sqrt x\\); here there is no root, and \\(f(-1)=-1\\) is defined."
       ],
       "key": "A student marked a on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "The slope of the tangent line to the curve given by \\(f(x)=3\\sin^{-1}x-4x\\) at \\(x=0\\)",
       "o": [
        "-4",
        "-3",
        "7",
        "5"
       ],
       "a": 2,
       "why": "<b>No choice is correct for the function as printed.</b> \\(f'(x)=\\frac{3}{\\sqrt{1-x^2}}-4\\), so \\(f'(0)=3-4=-1\\), and −1 is not listed. Choice c is marked only because \\(3+4=7\\) is the slope if the sign was meant to be \\(+4x\\), as in the next question. In an exam, write the working and the value −1. (L4, derivatives of inverse trigonometric functions)",
       "ow": [
        "−4 is only the derivative of \\(-4x\\); the term \\(3\\sin^{-1}x\\) adds 3 at \\(x=0\\).",
        "−3 would be the derivative of \\(3\\cos^{-1}x\\) at 0; the inverse sine gives +3.",
        null,
        "No combination of the two slopes 3 and 4 gives 5: \\(3-4=-1\\) and \\(3+4=7\\)."
       ],
       "key": "A student marked c on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "The slope of the tangent line to the curve given by \\(f(x)=3\\cos^{-1}x+4x\\) at \\(x=0\\) is",
       "o": [
        "-4",
        "-3",
        "-1",
        "1"
       ],
       "a": 3,
       "why": "Correct. \\(f'(x)=\\frac{-3}{\\sqrt{1-x^2}}+4\\), so \\(f'(0)=-3+4=1\\). (L4, derivatives of inverse trigonometric functions; First rev)",
       "ow": [
        "−4 has the wrong sign: the derivative of \\(+4x\\) is +4, and the −3 is missing.",
        "−3 is the inverse cosine part only; the +4 from \\(4x\\) was forgotten.",
        "−1 is \\(3-4\\): both signs are reversed. The right sum is \\(-3+4\\).",
        null
       ],
       "key": "A student marked d on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "The area of the region enclosed by the graphs of \\(f(x)=3x^2\\) and the x-axis on the interval [0, 2] is",
       "o": [
        "3",
        "4",
        "6",
        "8"
       ],
       "a": 3,
       "why": "Correct. The curve is above the axis, so the area is the integral: \\(\\int_0^23x^2\\,dx=\\left[x^3\\right]_0^2=8\\). (L7, area under a curve)",
       "ow": [
        "3 is the height \\(f(1)\\), not an area; the integral up to 2 gives \\(2^3=8\\).",
        "4 is \\(2^2\\): the antiderivative of \\(3x^2\\) is \\(x^3\\), not \\(x^2\\).",
        "6 is \\(3\\times 2\\), the area under the constant 3, not under \\(3x^2\\).",
        null
       ],
       "key": "A student marked d on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\int(2x+4)\\,dx\\) is",
       "o": [
        "\\((x^2+4x)+c\\)",
        "\\(4x+3\\)",
        "\\(2x+4\\)",
        "\\(6x\\)"
       ],
       "a": 0,
       "why": "Correct. \\(2x\\to x^2\\) and \\(4\\to 4x\\), plus the constant. (L7, integration formulas 1 and 2)",
       "ow": [
        null,
        "Differentiate it back: \\(\\frac{d}{dx}\\left(4x+3\\right)=4\\), which is not the integrand \\(2x+4\\).",
        "This is the function itself, not its integral; its derivative is 2.",
        "Differentiate it back: \\(\\frac{d}{dx}\\left(6x\\right)=6\\), which is not the integrand \\(2x+4\\)."
       ],
       "key": "A student marked a on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "If we have \\(y=3x^3+5x+2\\) then \\(y'(x)=\\)",
       "o": [
        "\\(3x\\)",
        "\\(9x^2+5\\)",
        "\\(x+3\\)",
        "4"
       ],
       "a": 1,
       "why": "Correct. \\(3\\cdot 3x^2+5+0=9x^2+5\\). (L3, Rules of Differentiation)",
       "ow": [
        "Test at \\(x=1\\): the true derivative is \\(14\\), but this option gives \\(3\\).",
        null,
        "Test at \\(x=1\\): the true derivative is \\(14\\), but this option gives \\(4\\).",
        "Test at \\(x=1\\): the true derivative is \\(14\\), but this option gives \\(4\\)."
       ],
       "key": "A student marked b on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "The definition of the derivative for the function \\(f(x)\\) at \\(x=a\\) is",
       "o": [
        "\\(f'(a)=\\frac{f(x)-f(a)}{a}\\)",
        "\\(f'(a)=\\lim_{x\\to a}\\frac{f(x)-f(a)}{a}\\)",
        "\\(f'(a)=\\lim_{x\\to a}\\frac{f(x+h)-f(a)}{a}\\)",
        "\\(f'(a)=\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}\\)"
       ],
       "a": 3,
       "why": "Correct. It is the limit of the difference quotient as h goes to 0. Strictly, at \\(x=a\\) the x inside should be a. (L3, Definition of the Derivative as Limit)",
       "ow": [
        "There is no limit, and the denominator should be \\(x-a\\) instead of \\(a\\).",
        "The denominator should be \\(x-a\\), the distance between the two points, not the fixed number \\(a\\).",
        "It mixes two forms: h is used but never goes to 0, and the denominator is \\(a\\).",
        null
       ],
       "key": "A student marked d on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "The points of intersection of the pair of curves \\(y=x+3\\) and \\(x+y=9\\) is",
       "o": [
        "(3, 6)",
        "(6, 9)",
        "(1, 4)",
        "(-1, 2)"
       ],
       "a": 0,
       "why": "Correct. \\(x+(x+3)=9\\) gives \\(x=3\\), then \\(y=6\\). (L1, Graphs of Intersecting Functions)",
       "ow": [
        null,
        "It is on \\(y=x+3\\), but \\(6+9=15\\), not 9, so it is not on the second line.",
        "It is on \\(y=x+3\\), but \\(1+4=5\\), not 9, so it is not on the second line.",
        "It is on \\(y=x+3\\), but \\(-1+2=1\\), not 9, so it is not on the second line."
       ],
       "key": "A student marked a on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "If \\(h(t)=32\\sqrt{t+4}\\), then \\(h'(0)=\\)",
       "o": [
        "-4",
        "-8",
        "-1",
        "8"
       ],
       "a": 3,
       "why": "Correct. \\(h'(t)=\\frac{32}{2\\sqrt{t+4}}=\\frac{16}{\\sqrt{t+4}}\\), so \\(h'(0)=\\frac{16}{2}=8\\). (L3, General power rule)",
       "ow": [
        "The function increases when t increases, so its derivative cannot be negative.",
        "The size is right but the sign is wrong: \\(\\sqrt{t+4}\\) is increasing, so the slope is +8.",
        "A square root function with a positive number in front rises everywhere, so −1 is impossible.",
        null
       ],
       "key": "A student marked d on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "If \\(y=(x^4-7x+1)^{30}\\), then \\(\\frac{dy}{dx}=\\)",
       "o": [
        "\\(30(4x^3-7)(x^4-7x+1)^{30}\\)",
        "\\(210(4x^3-7)(x^4-7x+1)^{29}\\)",
        "\\(120(4x^3-7)(x^4-7x+1)^{29}\\)",
        "\\(30(4x^3-7)(x^4-7x+1)^{29}\\)"
       ],
       "a": 3,
       "why": "Correct. Bring down 30, make the power 29, multiply by the inside derivative \\(4x^3-7\\). (L3, General power rule)",
       "ow": [
        "The power stays 30 here, but the rule reduces it by one to 29.",
        "210 is \\(30\\times 7\\); the 7 already appears inside \\(4x^3-7\\), so it is counted twice.",
        "120 is \\(30\\times 4\\); the 4 already appears inside \\(4x^3-7\\), so it is counted twice.",
        null
       ],
       "key": "A student marked d on the second photographed copy."
      },
      {
       "type": "mcq",
       "q": "\\(\\int_0^1\\frac{e^x}{\\sqrt{e^{2x}+1}}\\,dx=\\)",
       "o": [
        "\\(\\frac12\\)",
        "\\(\\frac14\\)",
        "\\(\\frac13\\)",
        "4"
       ],
       "a": 0,
       "why": "<b>No choice is correct.</b> With \\(u=e^x\\) the integral is \\(\\int_1^e\\frac{du}{\\sqrt{u^2+1}}=\\left[\\sinh^{-1}u\\right]_1^e=\\sinh^{-1}e-\\sinh^{-1}1\\approx 0.844\\). With the course book's formula \\(\\ln|u+\\sqrt{u^2+1}|\\) it is the same number: \\(\\ln\\frac{e+\\sqrt{e^2+1}}{1+\\sqrt2}\\approx 0.844\\). Choice a is marked only because \\(\\frac12\\) is the nearest number in the list; it is not the value. In an exam, write the working and \\(\\approx 0.844\\). (L9, substitution; L7, integration formula 21)",
       "ow": [
        null,
        "Too small: on [0,1] the function is never below \\(\\frac{1}{\\sqrt2}\\approx 0.71\\), so the integral is above 0.7.",
        "Too small for the same reason: the function stays between 0.71 and 0.94 on an interval of length 1.",
        "Too big: the function is always less than 1, so the integral over a length of 1 is less than 1."
       ],
       "key": "The student left this item empty; another student solution says that the result is not among the choices."
      },
      {
       "type": "mcq",
       "q": "The largest open interval over which \\(f(x)=x^3-12x^2+36x+1\\) is increasing is",
       "o": [
        "(2, 6)",
        "\\((-\\infty,2)\\)",
        "\\((-\\infty,6)\\)",
        "\\((-\\infty,2)\\cup(6,\\infty)\\)"
       ],
       "a": 3,
       "why": "Correct. \\(f'(x)=3(x-2)(x-6)\\) is positive for \\(x\\lt 2\\) and for \\(x\\gt 6\\). (L5, First Derivative Rule)",
       "ow": [
        "Here the function decreases, because the slope is negative: \\(f'(4)=3(2)(-2)=-12\\).",
        "It is increasing there, but also after 6: \\(f'(7)=15\\), so this is only a part of the answer.",
        "It contains (2, 6), where the function decreases: \\(f'(4)=-12\\).",
        null
       ],
       "key": "A student marked d on the second photographed copy."
      }
     ]
    },
    {
     "title": "Question 2 · Put (T) or (F)",
     "marks": "15 marks",
     "items": [
      {
       "type": "tf",
       "q": "Let \\(f(x)=\\sqrt{2x+5},\\ g(x)=\\frac{1}{x+4}\\). Then \\((g\\circ f)(x)\\) is \\(\\sqrt{x+5}\\)",
       "a": 1,
       "why": "False. \\((g\\circ f)(x)=g(f(x))=\\frac{1}{\\sqrt{2x+5}+4}\\). (L1, Composition of Functions)",
       "ow": [
        "Test at \\(x=2\\): \\(f(2)=3\\) and \\(g(3)=\\frac17\\), but the statement gives \\(\\sqrt{2+5}=\\sqrt7\\approx 2.65\\), so they are different.",
        null
       ],
       "key": "A student marked it false on the second copy."
      },
      {
       "type": "tf",
       "q": "The value of integration \\(\\int\\frac{x-2}{(x^2-4x+3)^3}\\,dx\\) is \\(\\ln(x-2)+c\\)",
       "a": 1,
       "why": "False. With \\(u=x^2-4x+3\\), \\(du=2(x-2)\\,dx\\): \\(\\frac12\\int u^{-3}\\,du=-\\frac{1}{4(x^2-4x+3)^2}+c\\). (L9, Integration by substitution)",
       "ow": [
        "The derivative of \\(\\ln(x-2)\\) is \\(\\frac{1}{x-2}\\), which is not the integrand.",
        null
       ],
       "key": "A student marked it false on the second copy."
      },
      {
       "type": "tf",
       "q": "The slope of the tangent line to the graph of \\(g(x)=-\\frac{64}{\\sqrt{3x+7}}\\) at the point whose x-coordinate is 3 equals 4",
       "a": 1,
       "why": "False. \\(g(x)=-64(3x+7)^{-1/2}\\), so \\(g'(x)=\\frac{96}{(3x+7)^{3/2}}\\) and \\(g'(3)=\\frac{96}{16^{3/2}}=\\frac{96}{64}=\\frac32\\). (L3, General power rule)",
       "ow": [
        "4 is \\(\\sqrt{3\\cdot 3+7}=\\sqrt{16}\\), the root in the denominator, not the slope, which is \\(\\frac32\\).",
        null
       ],
       "key": "A student marked it false on the second copy."
      },
      {
       "type": "tf",
       "q": "If \\(y=(3x-5)^{12}\\), then \\(\\frac{dy}{dx}=12(x+2)\\)",
       "a": 1,
       "why": "False. Bring the power down and multiply by the derivative of the inside: \\(\\frac{dy}{dx}=12(3x-5)^{11}\\cdot 3=36(3x-5)^{11}\\). (L3, General power rule)",
       "ow": [
        "At \\(x=2\\) the true derivative is \\(36(1)^{11}=36\\), but the statement gives \\(12(2+2)=48\\), so it is false.",
        null
       ],
       "key": "A student marked it false on the second copy."
      },
      {
       "type": "tf",
       "q": "The integral \\(\\int_1^6\\frac{(\\ln x)^6}{x}\\,dx\\) has the value is \\(\\frac{(\\ln 6)^7}{7}\\)",
       "a": 0,
       "why": "True. With \\(u=\\ln x\\): \\(\\left[\\frac{(\\ln x)^7}{7}\\right]_1^6=\\frac{(\\ln 6)^7}{7}-0\\), because \\(\\ln 1=0\\). (L9, Integration by substitution)",
       "ow": [
        null,
        "The lower limit adds nothing because \\(\\ln 1=0\\), and the value \\(\\frac{(\\ln 6)^7}{7}\\approx 8.47\\) agrees with a numeric check."
       ],
       "key": "A student marked it true on the second copy."
      },
      {
       "type": "tf",
       "q": "The value of integration \\(\\int_0^1\\frac{1}{\\sqrt{1-x^2}}\\,dx\\) is \\(\\pi\\)",
       "a": 1,
       "why": "False. The antiderivative is the inverse sine: \\(\\left[\\sin^{-1}x\\right]_0^1=\\frac{\\pi}{2}-0=\\frac{\\pi}{2}\\). (L7, integration formula 14)",
       "ow": [
        "\\(\\pi\\) is the integral from −1 to 1; from 0 to 1 we get only half of it, \\(\\frac{\\pi}{2}\\).",
        null
       ],
       "key": "A student marked it false on the second copy."
      },
      {
       "type": "tf",
       "q": "The antiderivative of \\(\\int\\frac{4+2x}{16+x^2}\\,dx\\) is \\(\\ln(16+x^2)+c\\)",
       "a": 1,
       "why": "False. Split it: \\(\\int\\frac{4}{16+x^2}\\,dx+\\int\\frac{2x}{16+x^2}\\,dx=\\tan^{-1}\\frac x4+\\ln(16+x^2)+c\\). (L7, formula 16; L9, substitution)",
       "ow": [
        "The derivative of \\(\\ln(16+x^2)\\) is \\(\\frac{2x}{16+x^2}\\) only; the part \\(\\frac{4}{16+x^2}\\) is missing.",
        null
       ],
       "key": "A student marked it false on the second copy."
      },
      {
       "type": "tf",
       "q": "The slope of the tangent line to the curve: \\(x+y=xy\\), at the point (2, 2) is −2",
       "a": 1,
       "why": "False. \\(1+y'=y+xy'\\), so \\(y'=\\frac{y-1}{1-x}\\), and at (2, 2) it is \\(\\frac{1}{-1}=-1\\). (L4, Implicit differentiation)",
       "ow": [
        "Put −2 back: \\(1+y'=-1\\) but \\(y+xy'=2-4=-2\\), so the two sides are not equal.",
        null
       ],
       "key": "A student marked it false on the second copy."
      },
      {
       "type": "tf",
       "q": "The area enclosed the curves \\(y=x,\\ y=x^2\\) is \\(\\frac16\\)",
       "a": 0,
       "why": "True. They meet at 0 and 1: \\(\\int_0^1(x-x^2)\\,dx=\\frac12-\\frac13=\\frac16\\). (L8, Area Between Curves)",
       "ow": [
        null,
        "A student solution says false because it used \\(\\frac16\\) as a limit; the limits are the meeting points 0 and 1."
       ],
       "key": "A student marked it true on the second copy."
      },
      {
       "type": "tf",
       "q": "The equation of the line through the points (3, 1) and (4, −1) is \\(y=-2(x-3)+1\\)",
       "a": 0,
       "why": "True. \\(m=\\frac{-1-1}{4-3}=-2\\) and the line passes through (3, 1). (L3, Slope Properties 2 and 3; First rev)",
       "ow": [
        null,
        "Both points fit: \\(x=3\\) gives 1 and \\(x=4\\) gives \\(-2+1=-1\\), so the equation is right."
       ],
       "key": "A student marked it true on the second copy."
      },
      {
       "type": "tf",
       "q": "The equation passing through (−1, 1) with slope ½ is \\(y=2x+2\\)",
       "a": 1,
       "why": "False. \\(y-1=\\frac12(x+1)\\), so \\(y=\\frac12x+\\frac32\\). (L3, Slope Property 3; the lecture sketches this same line)",
       "ow": [
        "The line \\(y=2x+2\\) has slope 2, and at \\(x=-1\\) it gives 0, not 1.",
        null
       ],
       "key": "A student marked it false on the second copy."
      },
      {
       "type": "tf",
       "q": "The domain of the function \\(f(x)=\\frac{2x}{x^2-4}\\) is \\(\\mathbb{R}\\)",
       "a": 1,
       "why": "False. The denominator is zero at 2 and −2, so the domain is \\(\\mathbb{R}\\setminus\\{-2,2\\}\\). (L1, Domain of a Function)",
       "ow": [
        "At \\(x=2\\) the function would be \\(\\frac40\\), which is not defined, so not every real number is allowed.",
        null
       ],
       "key": "A student marked it false on the second copy."
      },
      {
       "type": "tf",
       "q": "The value of \\(\\int\\frac{1}{1+x}\\,dx\\) is \\(\\ln(1+x)+c\\)",
       "a": 0,
       "why": "True. The top is the derivative of the bottom, so the integral is \\(\\ln|1+x|+c\\). (L7, section rule for \\(f'/f\\))",
       "ow": [
        null,
        "Differentiate \\(\\ln(1+x)\\): it gives \\(\\frac{1}{1+x}\\), exactly the integrand (for \\(x\\gt -1\\))."
       ],
       "key": "A student marked it true on the second copy."
      },
      {
       "type": "tf",
       "q": "The domain of the function \\(f(x)=1+\\frac1x\\) is \\(\\mathbb{R}\\setminus\\{0\\}\\)",
       "a": 0,
       "why": "True. Only \\(x=0\\) makes the denominator zero. (L1, Domain of a Function)",
       "ow": [
        null,
        "Negative numbers cause no problem (\\(f(-1)=0\\)); there is no root, so only 0 is excluded."
       ],
       "key": "A student marked it true on the second copy."
      },
      {
       "type": "tf",
       "q": "The equation of tangent line is \\(y-a=f'(a)-x\\)",
       "a": 1,
       "why": "False. It is \\(y-f(a)=f'(a)(x-a)\\). (L3, Equation of the Tangent Line)",
       "ow": [
        "In the printed form the slope is not multiplied by anything: it is a line of slope −1 for every function.",
        null
       ],
       "key": "A student marked it false on the second copy."
      }
     ]
    },
    {
     "title": "Question 3 · Part 2, Essay questions",
     "marks": "15 marks [10+5]",
     "items": [
      {
       "type": "written",
       "q": "a) Let \\(f(x)=\\frac{1}{x+5}\\), \\(g(x)=\\sqrt{x-4}\\). Find \\(f(g(x))\\), \\(g(f(x))\\) and describe the domains of f(x) and g(x).",
       "ans": "<b>Domain of f:</b> the denominator must not be zero, so \\(x+5\\neq 0\\).\\[D_f=\\mathbb{R}\\setminus\\{-5\\}\\]<b>Domain of g:</b> what is under the square root must be zero or more, so \\(x-4\\ge 0\\).\\[D_g=[4,\\infty)\\]<b>f(g(x)):</b> put \\(g(x)\\) in place of \\(x\\) inside \\(f\\).\\[f(g(x))=\\frac{1}{g(x)+5}=\\frac{1}{\\sqrt{x-4}+5}\\]Its domain is \\([4,\\infty)\\), because the root is never negative and so the denominator is never zero.<br><b>g(f(x)):</b> put \\(f(x)\\) in place of \\(x\\) inside \\(g\\).\\[g(f(x))=\\sqrt{f(x)-4}=\\sqrt{\\frac{1}{x+5}-4}\\]\\[=\\sqrt{\\frac{-4x-19}{x+5}}\\]Its domain needs \\(\\frac{1}{x+5}\\ge 4\\), that is \\(0\\lt x+5\\le\\frac14\\), so it is \\(\\left(-5,-\\frac{19}{4}\\right]\\).<br>(L1, Domain of a Function and Composition of Functions)"
      },
      {
       "type": "written",
       "q": "b) Find an equation of the tangent line to the curve \\(y^2+ye^x=e^{2x}+1\\) at the point P(0, 1).",
       "ans": "<b>Step 1, differentiate both sides with respect to x</b> (y is a function of x, and \\(ye^x\\) needs the product rule).\\[2y\\,y'+y'e^x+ye^x=2e^{2x}\\]<b>Step 2, put the point \\(x=0,\\ y=1\\).</b>\\[2y'+y'+1=2\\]\\[3y'=1\\ \\Rightarrow\\ y'=\\frac13\\]<b>Step 3, equation of the tangent line.</b>\\[y-1=\\frac13(x-0)\\]\\[y=\\frac13x+1\\]Check that the point is on the curve: \\(1+1\\cdot 1=2\\) and \\(e^0+1=2\\). (L4 implicit differentiation, L6 derivative of \\(e^x\\); solved in the section)"
      }
     ]
    },
    {
     "title": "Question 4",
     "marks": "10 marks [5+5]",
     "items": [
      {
       "type": "written",
       "q": "Let \\(f(x)=x^3-3x^2-9x+1\\). a) Find the intervals on which the function f is increasing or decreasing and find the local maximum and local minimum.",
       "ans": "<b>Step 1, first derivative and critical values.</b>\\[f'(x)=3x^2-6x-9\\]\\[=3(x+1)(x-3)=0\\]\\[x=-1,\\quad x=3\\]<b>Step 2, sign of the first derivative.</b> Try one number in each interval: \\(f'(-2)=15\\), \\(f'(0)=-9\\), \\(f'(4)=15\\).<br>Increasing on \\((-\\infty,-1)\\) and \\((3,\\infty)\\).<br>Decreasing on \\((-1,3)\\).<br><b>Step 3, local points.</b> At \\(x=-1\\) the sign goes from + to −, so it is a local maximum. At \\(x=3\\) it goes from − to +, so it is a local minimum.\\[f(-1)=-1-3+9+1=6\\]\\[f(3)=27-27-27+1=-26\\]Local maximum point \\((-1,6)\\) and local minimum point \\((3,-26)\\). (L5, First Derivative Test; the same function is solved in the lecture on the interval from −2 to 6)"
      },
      {
       "type": "written",
       "q": "Let \\(f(x)=x^3-3x^2-9x+1\\). b) Find the intervals on which the graph of f is concave up or concave down and find the points of inflection (if exists).",
       "ans": "<b>Step 1, second derivative.</b>\\[f''(x)=6x-6=0\\]\\[x=1\\]<b>Step 2, its sign.</b> \\(f''(0)=-6\\) is negative and \\(f''(2)=6\\) is positive.<br>Concave down on \\((-\\infty,1)\\).<br>Concave up on \\((1,\\infty)\\).<br><b>Step 3, inflection point.</b> The concavity changes at \\(x=1\\).\\[f(1)=1-3-9+1=-10\\]The inflection point is \\((1,-10)\\). (L5, Test for Inflection Points)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2018/2019",
   "meta": "First term final (January) · 2 hours · 60 marks · BS 108 Mathematics I · Dr. Ahmed Mahsoup, Dr. Shereen Magdy",
   "note": "Transcribed from a clean scan of both pages (it is inside the file called 2017-2018). There is no key and there are no pencil marks. The student answers the best 10 of 11 choice questions and only three of the four essay questions; all of them are solved here.",
   "sections": [
    {
     "title": "Part 1 · Multiple choice questions",
     "marks": "15 marks (best 10 questions, 1.5 each)",
     "items": [
      {
       "type": "mcq",
       "q": "The domain of the function \\(f(x)=1+\\frac1x\\) is",
       "o": [
        "\\(\\mathbb{R}\\)",
        "\\(\\mathbb{R}\\setminus\\{1\\}\\)",
        "\\(\\mathbb{R}\\setminus\\{0\\}\\)",
        "\\((0,\\infty)\\)"
       ],
       "a": 2,
       "why": "Correct. The only problem is division by zero at \\(x=0\\). (L1, Domain of a Function)",
       "ow": [
        "At \\(x=0\\) the term \\(\\frac10\\) is not defined, so 0 must be removed.",
        "1 is fine: \\(f(1)=2\\). The number to remove is 0.",
        null,
        "Negative numbers are allowed too: \\(f(-1)=1-1=0\\); there is no square root here."
       ]
      },
      {
       "type": "mcq",
       "q": "The set of all x for which \\(f(x)=\\frac{1}{\\sqrt{x^2-16}}\\) not defined is",
       "o": [
        "[−4,4]",
        "\\((-\\infty,-4]\\cup[4,\\infty)\\)",
        "\\([4,\\infty)\\)",
        "\\((-\\infty,\\infty)\\)"
       ],
       "a": 0,
       "why": "Correct. f is defined when \\(x^2-16\\gt 0\\); it is not defined when \\(x^2\\le 16\\), that is \\(-4\\le x\\le 4\\). (L1, Domain of a Function)",
       "ow": [
        null,
        "Here \\(x=5\\) gives \\(\\frac{1}{\\sqrt9}=\\frac13\\), so the function <b>is</b> defined on most of this set.",
        "At \\(x=5\\) the function is defined, and at \\(x=0\\), which is missing here, it is not.",
        "The function is defined for many numbers, for example \\(f(5)=\\frac13\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "If \\(f(4)=10\\) and \\(f'(4)=3\\) then the equation of the tangent line of the graph f(x) at x = 4 is",
       "o": [
        "\\(y=3x-2\\)",
        "\\(y=10x-3\\)",
        "\\(y=3x-10\\)",
        "\\(y=10x+3\\)"
       ],
       "a": 0,
       "why": "Correct. \\(y-10=3(x-4)\\), so \\(y=3x-2\\). (L3, Equation of the Tangent Line)",
       "ow": [
        null,
        "It uses the height 10 as the slope; the slope is \\(f'(4)=3\\).",
        "The slope is right but at \\(x=4\\) it gives 2, not 10, so it misses the point (4, 10).",
        "The slope is 10 instead of 3, and at \\(x=4\\) it gives 43, not 10."
       ]
      },
      {
       "type": "mcq",
       "q": "The distance x meters moved by a body in a time t seconds is given by \\(x=t^4-50t+17\\), then its acceleration when t = 5 seconds is:",
       "o": [
        "450",
        "392",
        "300",
        "120"
       ],
       "a": 2,
       "why": "Correct. \\(v=4t^3-50\\), \\(a=12t^2\\), so \\(a(5)=12\\cdot 25=300\\). (L3, Position, Velocity and Acceleration)",
       "ow": [
        "450 is the velocity: \\(4\\cdot 125-50=450\\); acceleration needs one more derivative.",
        "392 is the position: \\(625-250+17=392\\), before any differentiation.",
        null,
        "120 is the third derivative \\(24t\\) at 5, one derivative too many."
       ]
      },
      {
       "type": "mcq",
       "q": "The function \\(f(x)=4x-x^2\\) has the maximum at x =",
       "o": [
        "2",
        "−2",
        "4",
        "0"
       ],
       "a": 0,
       "why": "Correct. \\(f'(x)=4-2x=0\\) at \\(x=2\\), and \\(f''=-2\\) is negative. (L5, Second Derivative Test)",
       "ow": [
        null,
        "The slope at −2 is \\(4+4=8\\), so the function is still increasing there.",
        "4 is the maximum value \\(f(2)=4\\), not the place x where it happens.",
        "At 0 the slope is 4 and \\(f(0)=0\\), which is less than \\(f(2)=4\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "Let \\(f(x)=\\sqrt{x+3},\\ g(x)=\\frac{1}{x-2}\\). Then \\((f\\circ g)(x)\\) is",
       "o": [
        "\\(\\sqrt{x+1}\\)",
        "\\(\\sqrt{\\frac{1}{x-2}+3}\\)",
        "\\(\\frac{1}{\\sqrt{x+3}-2}\\)",
        "\\(\\frac{1}{x+1}\\)"
       ],
       "a": 1,
       "why": "Correct. Put \\(g(x)=\\frac{1}{x-2}\\) in place of x inside \\(\\sqrt{x+3}\\). (L1, Composition of Functions)",
       "ow": [
        "It treats g as \\(x-2\\) instead of \\(\\frac{1}{x-2}\\), so the reciprocal is lost.",
        null,
        "This is \\(g(f(x))\\), the other order of composition.",
        "The square root of f has disappeared; the outer function must be the root."
       ]
      },
      {
       "type": "mcq",
       "q": "The points on the graph of \\(f(x)=\\frac13x^3-4x^2+18x+22\\) at which the tangent line is parallel to the line \\(6x-2y=1\\) are at x =",
       "o": [
        "−3 or 6",
        "3 or 6",
        "−3 or −5",
        "3 or 5"
       ],
       "a": 3,
       "why": "Correct. The line has slope 3. \\(f'(x)=x^2-8x+18=3\\) gives \\(x^2-8x+15=(x-3)(x-5)=0\\). (L3, parallel lines and slope of a graph)",
       "ow": [
        "\\(f'(-3)=9+24+18=51\\) and \\(f'(6)=6\\); neither equals the needed slope 3.",
        "3 works, but \\(f'(6)=36-48+18=6\\), and the slope must be 3 at both points.",
        "The signs are reversed: \\(f'(-3)=51\\) and \\(f'(-5)=83\\), much steeper than 3.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The graph of \\(g(x)=x^3-6x^2\\) has a point of inflection at x =",
       "o": [
        "2",
        "−2",
        "6",
        "3"
       ],
       "a": 0,
       "why": "Correct. \\(g''(x)=6x-12=0\\) at \\(x=2\\), and its sign changes there. (L5, Test for Inflection Points)",
       "ow": [
        null,
        "\\(g''(-2)=-24\\), not zero, so the graph is simply concave down there.",
        "6 is where the graph crosses the x-axis (\\(g(6)=0\\)); \\(g''(6)=24\\).",
        "\\(g''(3)=6\\), not zero, so the graph is already concave up there."
       ]
      },
      {
       "type": "mcq",
       "q": "The velocity after 2 seconds of a body moving from rest with acceleration \\(a(t)=3t^2-12t+9\\) is equal to:",
       "o": [
        "2",
        "−2",
        "6",
        "3"
       ],
       "a": 0,
       "why": "Correct. \\(v(t)=t^3-6t^2+9t+c\\), from rest \\(c=0\\), so \\(v(2)=8-24+18=2\\). (L8, Distance, velocity, acceleration)",
       "ow": [
        null,
        "The size is right but the sign is wrong: \\(8-24+18=26-24=+2\\).",
        "6 comes from \\(3t\\) at 2; the whole acceleration must be integrated: \\(t^3-6t^2+9t\\).",
        "The value of \\(a(2)\\) is −3 and \\(v(2)\\) is 2; 3 is neither of them."
       ]
      },
      {
       "type": "mcq",
       "q": "The area of the region enclosed by the graphs of \\(f(x)=3x^2\\) and the x-axis on the interval [0, 2] is",
       "o": [
        "3",
        "4",
        "6",
        "8"
       ],
       "a": 3,
       "why": "Correct. The curve is above the axis, so the area is the integral: \\(\\int_0^23x^2\\,dx=\\left[x^3\\right]_0^2=8\\). (L7, area under a curve)",
       "ow": [
        "3 is only the coefficient; the integral gives \\(2^3-0^3=8\\).",
        "4 is \\(2^2\\), but the antiderivative of \\(3x^2\\) is \\(x^3\\).",
        "6 is \\(3\\times 2\\), which would be the area under the constant line \\(y=3\\).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The slope of the tangent line to the curve given by \\(f(x)=3\\cos x+4x\\) at \\(x=\\frac{\\pi}{2}\\) is",
       "o": [
        "−4",
        "−3",
        "−1",
        "1"
       ],
       "a": 3,
       "why": "Correct. \\(f'(x)=-3\\sin x+4\\); at \\(\\frac{\\pi}{2}\\) it is \\(-3+4=1\\). (L4, Derivative of Trigonometric Functions)",
       "ow": [
        "The derivative of \\(+4x\\) is +4, not −4, and the sine part −3 is missing.",
        "−3 is only the cosine part; adding the 4 from \\(4x\\) gives 1.",
        "It takes \\(3-4\\); the derivative of cosine is <b>minus</b> sine, so it is \\(-3+4\\).",
        null
       ]
      }
     ]
    },
    {
     "title": "Part 2 · Question 1",
     "marks": "15 marks [5×3]",
     "items": [
      {
       "type": "written",
       "q": "Let \\(f(x)=(x-2)^4+1\\). a) Find \\(f'(x)\\) and \\(f''(x)\\). b) Find the intervals on which f(x) is increasing or decreasing. c) Find the local maximum and minimum of f(x), if any.",
       "ans": "<b>a)</b> General power rule, twice.\\[f'(x)=4(x-2)^3\\]\\[f''(x)=12(x-2)^2\\]<b>b)</b> \\(f'(x)=0\\) at \\(x=2\\). For example \\(f'(1)=-4\\) and \\(f'(3)=4\\).<br>Decreasing on \\((-\\infty,2)\\) and increasing on \\((2,\\infty)\\).<br><b>c)</b> At \\(x=2\\) the sign goes from − to +, so there is a local minimum.\\[f(2)=0+1=1\\]Local minimum point \\((2,1)\\); there is no local maximum. (The second derivative test says nothing here because \\(f''(2)=0\\), so we use the first derivative test.) (L5, First Derivative Test)"
      },
      {
       "type": "written",
       "q": "Let \\(f(x)=(x-2)^4+1\\). d) Find the intervals on which the graph of f(x) is concave up or concave down. e) Find the points of inflection, if any.",
       "ans": "<b>d)</b> The second derivative is a square times 12.\\[f''(x)=12(x-2)^2\\ge 0\\]It is positive for every \\(x\\neq 2\\), so the graph is concave up on \\((-\\infty,2)\\) and on \\((2,\\infty)\\). It is never concave down.<br><b>e)</b> \\(f''(2)=0\\), but the sign does not change at \\(x=2\\), so there is <b>no inflection point</b>. A zero second derivative alone is not enough. (L5, Test for Inflection Points)"
      }
     ]
    },
    {
     "title": "Part 2 · Question 2",
     "marks": "15 marks [7+8]",
     "items": [
      {
       "type": "written",
       "q": "a) Use the logarithmic differentiation to differentiate the function \\(f(x)=\\frac{x^7(x^2+4)^5}{x^x}\\).",
       "ans": "<b>Step 1, take ln of both sides and expand.</b>\\[\\ln f=7\\ln x+5\\ln(x^2+4)-x\\ln x\\]<b>Step 2, differentiate</b> (product rule for \\(x\\ln x\\)).\\[\\frac{f'}{f}=\\frac7x+\\frac{10x}{x^2+4}-(\\ln x+1)\\]<b>Step 3, multiply by f.</b>\\[f'(x)=\\frac{x^7(x^2+4)^5}{x^x}\\,\\cdot\\]\\[\\left[\\frac7x+\\frac{10x}{x^2+4}-\\ln x-1\\right]\\](L6, Logarithmic Differentiation)"
      },
      {
       "type": "written",
       "q": "b) Find \\(y'\\) for the following functions: i. \\(y=e^{x^2}(x^2+2x)+\\frac{1-x}{1+x}\\).",
       "ans": "<b>First term:</b> product rule with the chain rule.\\[2xe^{x^2}(x^2+2x)+e^{x^2}(2x+2)\\]\\[=e^{x^2}(2x^3+4x^2+2x+2)\\]<b>Second term:</b> quotient rule.\\[\\frac{-(1+x)-(1-x)}{(1+x)^2}=\\frac{-2}{(1+x)^2}\\]So\\[y'=e^{x^2}(2x^3+4x^2+2x+2)\\]\\[\\quad-\\frac{2}{(1+x)^2}\\](L6, Chain Rule for \\(e^{g(x)}\\); L4, Product and Quotient Rules)"
      },
      {
       "type": "written",
       "q": "b) Find \\(y'\\) for the following functions: ii. \\(y=\\frac{x^{10}(x+1)^5}{\\sin(x)}\\)",
       "ans": "Products and quotients of powers are easiest with ln.\\[\\ln y=10\\ln x+5\\ln(x+1)-\\ln(\\sin x)\\]Differentiate; the last term gives \\(\\frac{\\cos x}{\\sin x}=\\cot x\\).\\[\\frac{y'}{y}=\\frac{10}{x}+\\frac{5}{x+1}-\\cot x\\]So\\[y'=\\frac{x^{10}(x+1)^5}{\\sin x}\\,\\cdot\\]\\[\\left[\\frac{10}{x}+\\frac{5}{x+1}-\\cot x\\right]\\](L6, Logarithmic Differentiation; the quotient rule gives the same result)"
      }
     ]
    },
    {
     "title": "Part 2 · Question 3",
     "marks": "15 marks [8+7]",
     "items": [
      {
       "type": "written",
       "q": "a) Evaluate i. \\(\\int(\\sqrt[3]{t}+2\\sin t)\\,dt\\).",
       "ans": "Write the root as a power and integrate each term.\\[=\\int(t^{1/3}+2\\sin t)\\,dt\\]\\[=\\frac{t^{4/3}}{4/3}-2\\cos t+c\\]\\[=\\frac34t^{4/3}-2\\cos t+c\\](L7, integration formulas 2 and 4)"
      },
      {
       "type": "written",
       "q": "a) Evaluate ii. \\(\\int_{-1}^{1}\\left[x^3(x^2-1)\\right]dx\\).",
       "ans": "Open the bracket and integrate.\\[\\int_{-1}^{1}(x^5-x^3)\\,dx=\\left[\\frac{x^6}{6}-\\frac{x^4}{4}\\right]_{-1}^{1}\\]Both limits give the same value.\\[=\\left(\\frac16-\\frac14\\right)-\\left(\\frac16-\\frac14\\right)=0\\]This makes sense: the function is odd and the interval is symmetric about 0. (L7, Fundamental Theorem of Calculus; L2, odd functions)"
      },
      {
       "type": "written",
       "q": "b) Let R be the region enclosed by the graphs of \\(f(x)=2x-x^2\\) and \\(g(x)=x^2-2x\\). Find the area of the region R.",
       "ans": "<b>Step 1, intersection.</b>\\[2x-x^2=x^2-2x\\]\\[2x^2-4x=2x(x-2)=0\\]\\[x=0,\\quad x=2\\]Between them f is on top: \\(f(1)=1\\) and \\(g(1)=-1\\).<br><b>Step 2, area.</b>\\[A=\\int_0^2(4x-2x^2)\\,dx\\]\\[=\\left[2x^2-\\frac23x^3\\right]_0^2\\]\\[=8-\\frac{16}{3}=\\frac83\\](L8, Area Between Curves, like Example 2.8)"
      }
     ]
    },
    {
     "title": "Part 2 · Question 4",
     "marks": "15 marks [5×3]",
     "items": [
      {
       "type": "written",
       "q": "The size of certain insect population is given by the differential equation \\(P'(t)=0.01P(t)\\), \\(P(0)=300\\), where t is measured in days. a) Find a formula for the insect population P in terms of t. b) At what time will the population equal 1200? c) At what time will the population double?",
       "ans": "<b>a)</b> An equation \\(P'=kP\\) has the solution \\(P=P_0e^{kt}\\).\\[P(t)=300e^{0.01t}\\]<b>b)</b> Put \\(P=1200\\).\\[300e^{0.01t}=1200\\Rightarrow e^{0.01t}=4\\]\\[t=100\\ln 4\\approx 138.6\\ \\text{days}\\]<b>c)</b> Double means \\(P=600\\).\\[e^{0.01t}=2\\]\\[t=100\\ln 2\\approx 69.3\\ \\text{days}\\](L6, Exponential Growth and Decay Model)"
      },
      {
       "type": "written",
       "q": "For the same insect population, \\(P'(t)=0.01P(t)\\), \\(P(0)=300\\): d) How fast is population growing when it reaches 600? e) What is the average population on the time interval [0, 4]?",
       "ans": "<b>d)</b> Use the differential equation directly.\\[P'=0.01\\cdot 600=6\\ \\text{insects per day}\\]<b>e)</b> The average value of f on \\([a,b]\\) is \\(\\frac{1}{b-a}\\int_a^bf(x)\\,dx\\). ‡\\[\\frac14\\int_0^4300e^{0.01t}\\,dt\\]\\[=\\frac14\\cdot\\frac{300}{0.01}\\left[e^{0.01t}\\right]_0^4\\]\\[=7500(e^{0.04}-1)\\approx 306.1\\]So the average is about 306 insects. (L6, Exponential Growth; L7, formula 12 for the integral)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2018/2019 · Model B",
   "meta": "Midterm · 1 hour · 20 marks · B 101 Mathematics (I) · Dr. Ahmed Mahsoup, Dr. Shereen Magdy",
   "note": "Transcribed from a clean scan of both pages (it is inside the file called 2017-2018). The paper prints the number Q-4 twice, so it has 21 questions although it says 20 marks. There is no official key; pencil marks on some questions all agree with the answers here. In Q-6 the denominators of the choices are printed as (x + 1)² but must be (x² + 1)² (see the answer).",
   "sections": [
    {
     "title": "Answer the following questions",
     "marks": "20 marks (1 mark each)",
     "items": [
      {
       "type": "mcq",
       "q": "Assume that the function has an inverse, and, without solving for the inverse, find the indicated value. \\(f(x)=\\sqrt{x^5+30x^3+32x+1};\\ f^{-1}(8)\\)",
       "o": [
        "\\(x=0,\\ \\pm1,\\ \\pm8\\)",
        "\\(x=-30,\\ -32\\)",
        "\\(x=8\\)",
        "\\(x=1\\)"
       ],
       "a": 3,
       "why": "Correct. \\(f^{-1}(8)\\) is the x with \\(f(x)=8\\), that is \\(x^5+30x^3+32x+1=64\\). At \\(x=1\\): \\(1+30+32+1=64\\). (L2, Inverse function)",
       "ow": [
        "An inverse function gives exactly one value, and \\(f(0)=\\sqrt1=1\\), not 8.",
        "−30 and −32 are only the coefficients with a minus sign; for negative x like these the root is not real.",
        "8 is the output, not the input: \\(f(8)=\\sqrt{48385}\\approx 220\\), not 8.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Find the domain of the function. \\(f(x)=\\sqrt{\\frac{x+1}{x-1}}\\)",
       "o": [
        "\\([1,\\infty)\\)",
        "\\((-\\infty,-1]\\cup(1,\\infty)\\)",
        "(−1,1)",
        "\\((-\\infty,\\infty)\\)"
       ],
       "a": 1,
       "why": "Correct. We need \\(\\frac{x+1}{x-1}\\ge 0\\): both factors have the same sign for \\(x\\le -1\\) or \\(x\\gt 1\\); 1 is out because of the denominator. (L1, inequalities and domain)",
       "ow": [
        "It includes \\(x=1\\), where the denominator is 0, and it forgets values like −2, where \\(f(-2)=\\sqrt{\\frac13}\\).",
        null,
        "Inside this interval the fraction is negative: at \\(x=0\\) it is −1.",
        "Not every number works: at \\(x=0\\) the root is \\(\\sqrt{-1}\\)."
       ],
       "key": "A pencil mark on the scanned copy chooses b."
      },
      {
       "type": "mcq",
       "q": "For the function \\(f(x)=\\frac{4}{x^2+5},\\ f'(3)=\\)",
       "o": [
        "\\(\\frac23\\)",
        "\\(\\frac{6}{49}\\)",
        "\\(-\\frac{15}{98}\\)",
        "\\(-\\frac{6}{49}\\)"
       ],
       "a": 3,
       "why": "Correct. \\(f(x)=4(x^2+5)^{-1}\\), \\(f'(x)=\\frac{-8x}{(x^2+5)^2}\\), so \\(f'(3)=\\frac{-24}{196}=-\\frac{6}{49}\\). (L3, General power rule)",
       "ow": [
        "\\(\\frac23\\) is \\(\\frac{4}{2x}\\) at 3: you cannot differentiate top and bottom separately.",
        "The size is right but the minus sign from the power −1 is missing; the function decreases for positive x.",
        "\\(\\frac{15}{98}=\\frac{30}{196}\\) would need \\(-10x\\) on top; the real top is \\(-4\\cdot 2x=-8x\\), which gives \\(-24\\) at \\(x=3\\).",
        null
       ],
       "key": "A pencil mark on the scanned copy chooses d."
      },
      {
       "type": "mcq",
       "q": "If \\(f(x)=\\frac{-9x^2+x+7}{\\sqrt x}\\), then \\(f'(x)=\\)",
       "o": [
        "\\(f'(x)=-\\frac{27\\sqrt x}{2}+\\frac{1}{2\\sqrt x}-\\frac{7}{2\\sqrt{x^3}}\\)",
        "\\(f'(x)=-\\frac{36x-2}{x}\\)",
        "\\(f'(x)=-\\frac{27\\sqrt x}{2}-\\frac{1}{2\\sqrt x}+\\frac{7}{2\\sqrt{x^3}}\\)",
        "\\(f'(x)=-27\\sqrt x+\\frac{1}{\\sqrt x}+\\frac{7}{\\sqrt{x^3}}\\)"
       ],
       "a": 0,
       "why": "Correct. Divide first: \\(-9x^{3/2}+x^{1/2}+7x^{-1/2}\\), then use the power rule on each term. (L3, Rules of Differentiation)",
       "ow": [
        null,
        "Test at \\(x=1\\): the true derivative is \\(-16.5\\), but this option gives \\(-34\\).",
        "The signs of the last two terms are reversed. Test at \\(x=1\\): the true derivative is \\(-16.5\\), but this option gives \\(-10.5\\).",
        "The halves from the powers are missing. Test at \\(x=1\\): the true derivative is \\(-16.5\\), but this option gives \\(-19\\)."
       ],
       "key": "A pencil mark on the scanned copy chooses a."
      },
      {
       "type": "mcq",
       "q": "An equation of the tangent line to the graph of \\(f(x)=3x^3-5x^2+x+3\\) at x = 1 is",
       "o": [
        "\\(x=1\\)",
        "\\(y-2=x-1\\)",
        "\\(y=2\\)",
        "None of all"
       ],
       "a": 2,
       "why": "Correct. \\(f(1)=2\\) and \\(f'(x)=9x^2-10x+1\\), so \\(f'(1)=0\\): the tangent is the horizontal line \\(y=2\\). (L3, Equation of the Tangent Line)",
       "ow": [
        "\\(x=1\\) is a vertical line; the slope here is 0, so the tangent is horizontal.",
        "This line passes through (1, 2) but has slope 1, while \\(f'(1)=9-10+1=0\\).",
        null,
        "The right line \\(y=2\\) is in the list, so \"None of all\" is false."
       ],
       "key": "A pencil mark on the scanned copy chooses c."
      },
      {
       "type": "mcq",
       "q": "The equation of the line passing through the point (−1, 2) with slope 3 is",
       "o": [
        "\\(y=-3x+5\\)",
        "\\(y=3x-5\\)",
        "\\(y=3x+5\\)",
        "None of all"
       ],
       "a": 2,
       "why": "Correct. \\(y-2=3(x+1)\\), so \\(y=3x+5\\). (L3, Slope Property 3)",
       "ow": [
        "Its slope is −3, not 3, and at \\(x=-1\\) it gives 8, not 2.",
        "The slope is right but at \\(x=-1\\) it gives −8, not 2.",
        null,
        "The line \\(y=3x+5\\) in choice c has slope 3 and passes through (−1, 2), so one choice is right."
       ],
       "key": "A pencil mark on the scanned copy chooses c."
      },
      {
       "type": "mcq",
       "q": "The derivative of \\(f(x)=\\frac{2}{x^2+1}+\\frac{1}{\\pi}\\) is",
       "o": [
        "\\(\\frac{-4x}{(x+1)^2}\\)",
        "\\(\\frac{2}{(x+1)^2}-\\frac{1}{\\pi^2}\\)",
        "\\(\\frac{4x}{(x+1)^2}\\)",
        "None of all"
       ],
       "a": 0,
       "why": "This is the intended answer. The exact derivative is \\(\\frac{-4x}{(x^2+1)^2}\\), because \\(\\frac1\\pi\\) is a constant. The paper prints \\((x+1)^2\\) in every choice instead of \\((x^2+1)^2\\); it is a printing slip, and choice a is the one with the right form. Read literally, no formula in the list is exact, so \"None of all\" could be defended; write the correct derivative beside your choice. (L3, General power rule)",
       "ow": [
        null,
        "\\(\\frac1\\pi\\) is a constant, so its derivative is 0, not \\(-\\frac{1}{\\pi^2}\\); and the inside derivative \\(2x\\) is missing.",
        "The minus sign that comes from the power −1 is missing; for positive x the function decreases.",
        "It is true only if the misprint \\((x+1)^2\\) is taken literally; the question intends choice a."
       ],
       "key": "A pencil mark on the scanned copy chooses a."
      },
      {
       "type": "mcq",
       "q": "Let \\(f(x)=1-x^2\\) the equation of the normal line to curve at x = −1 is",
       "o": [
        "\\(y=2x+2\\)",
        "\\(y=-0.5x-0.5\\)",
        "\\(y=3x-2\\)",
        "\\(y=-3x+2\\)"
       ],
       "a": 1,
       "why": "Correct. \\(f(-1)=0\\) and \\(f'(-1)=2\\). The normal is perpendicular to the tangent, so its slope is \\(-\\frac12\\): \\(y=-\\frac12(x+1)\\). (L3, tangent line and Slope Property 5)",
       "ow": [
        "This is the <b>tangent</b> line (slope 2), not the normal line.",
        null,
        "At \\(x=-1\\) it gives −5, not 0, so it does not pass through the point.",
        "At \\(x=-1\\) it gives 5, not 0, so it does not pass through the point."
       ]
      },
      {
       "type": "mcq",
       "q": "The distance s meters travelled by a car in t seconds after the brakes are applied is given by \\(s=3t-\\frac16t^2\\). How far does the car travel before it stops",
       "o": [
        "0",
        "13.5",
        "9",
        "15"
       ],
       "a": 1,
       "why": "Correct. It stops when \\(v=3-\\frac t3=0\\), so \\(t=9\\) s, and \\(s(9)=27-\\frac{81}{6}=13.5\\) m. (L3, Position, Velocity and Acceleration)",
       "ow": [
        "0 is the velocity at the moment it stops, not the distance already travelled.",
        null,
        "9 is the time in seconds until it stops; the question asks for the distance.",
        "The largest value of \\(3t-\\frac16t^2\\) is 13.5, so the car never reaches 15 m."
       ]
      },
      {
       "type": "mcq",
       "q": "The function \\(f(x)=3x^4-8x^3+1\\) has a local maximum point at",
       "o": [
        "(0, 1)",
        "(2, −15)",
        "(2, 0)",
        "Hasn't maximum"
       ],
       "a": 3,
       "why": "Correct. \\(f'(x)=12x^2(x-2)\\) is negative on both sides of 0 and changes only at 2, from − to +. So there is a minimum at 2 and no local maximum. (L5, First Derivative Test; solved in the section)",
       "ow": [
        "The slope is zero at 0 but the function decreases before and after it (\\(f'(-1)=-36\\), \\(f'(1)=-12\\)).",
        "This is the local <b>minimum</b> point: the slope goes from − to + at \\(x=2\\).",
        "This point is not on the graph: \\(f(2)=48-64+1=-15\\), not 0.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The largest open interval over which \\(f(x)=3x^4-8x^3+1\\) is increasing is",
       "o": [
        "(0, 2)",
        "\\((-\\infty,2)\\)",
        "\\((2,\\infty)\\)",
        "\\((-\\infty,0)\\cup(2,\\infty)\\)"
       ],
       "a": 2,
       "why": "Correct. \\(f'(x)=12x^2(x-2)\\) is positive only for \\(x\\gt 2\\). (L5, First Derivative Rule)",
       "ow": [
        "Here it decreases: \\(f'(1)=12(1)(-1)=-12\\), which is a negative slope.",
        "On this whole interval the slope is negative or zero, so the function decreases.",
        null,
        "Before 0 it decreases too: \\(f'(-1)=12(1)(-3)=-36\\), so only the second part is right."
       ]
      },
      {
       "type": "mcq",
       "q": "If \\(h(x)=\\sqrt{4x^2+5}\\), then \\(h'(1)=\\)",
       "o": [
        "4",
        "\\(\\frac34\\)",
        "8",
        "\\(\\frac43\\)"
       ],
       "a": 3,
       "why": "Correct. \\(h'(x)=\\frac{4x}{\\sqrt{4x^2+5}}\\), so \\(h'(1)=\\frac43\\). (L3, General power rule)",
       "ow": [
        "4 is only the top of the fraction at 1; it must be divided by \\(\\sqrt9=3\\).",
        "It is the reciprocal of the right answer: the root was put on top.",
        "8 is the derivative of \\(4x^2+5\\) at 1; the derivative of the root is missing.",
        null
       ],
       "key": "A pencil mark on the scanned copy chooses d."
      },
      {
       "type": "mcq",
       "q": "The graph of \\(g(x)=x^4-12x^3\\) has a local minimum point at x =",
       "o": [
        "9",
        "0",
        "0 and 6",
        "hasn't minimum"
       ],
       "a": 0,
       "why": "Correct. \\(g'(x)=4x^2(x-9)\\) changes from − to + at \\(x=9\\) only. (L5, First Derivative Test)",
       "ow": [
        null,
        "The slope is 0 there, but it is negative on both sides, so it is neither a maximum nor a minimum.",
        "0 and 6 are the zeros of \\(g''(x)=12x(x-6)\\): they are inflection points.",
        "There is one at 9: \\(g(9)=6561-8748=-2187\\), the lowest value of the graph."
       ]
      },
      {
       "type": "mcq",
       "q": "The equation of the tangent line that passes through the point (2, −1) and perpendicular to \\(2x-y=1\\) is",
       "o": [
        "\\(y=-0.5x-5\\)",
        "\\(y=2x-5\\)",
        "\\(y=-3x+5\\)",
        "\\(y=-0.5x\\)"
       ],
       "a": 3,
       "why": "Correct. The given line has slope 2, so the new slope is \\(-\\frac12\\): \\(y+1=-\\frac12(x-2)\\), that is \\(y=-0.5x\\). (L3, Slope Properties 3 and 5)",
       "ow": [
        "The slope is right but at \\(x=2\\) it gives −6, not −1.",
        "It passes through (2, −1), but its slope is 2: it is parallel, not perpendicular.",
        "It passes through (2, −1), but \\(2\\cdot(-3)=-6\\), not −1, so it is not perpendicular.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The function \\(g(x)\\) such that \\(f(g(x))=g(f(x))=x;\\ f(x)=11x^7+12\\) for all x is",
       "o": [
        "\\(g(x)=\\sqrt[7]{\\frac{x+11}{12}}\\)",
        "\\(g(x)=\\pm\\sqrt{\\frac{x-12}{11}}\\)",
        "\\(g(x)=\\sqrt[7]{\\frac{x-12}{11}}\\)",
        "\\(g(x)=\\pm\\sqrt{\\frac{x+11}{12}}\\)"
       ],
       "a": 2,
       "why": "Correct. g is the inverse: \\(y=11x^7+12\\) gives \\(x^7=\\frac{y-12}{11}\\), then take the seventh root. (L2, Finding inverses algebraically)",
       "ow": [
        "The numbers 11 and 12 are exchanged and the sign is wrong: undo +12 first, then divide by 11.",
        "It takes a square root; the power is 7, so we need the seventh root, and there is no ±.",
        null,
        "Wrong root and wrong numbers; with ± it would not even be a function."
       ],
       "key": "A pencil mark on the scanned copy chooses c."
      },
      {
       "type": "mcq",
       "q": "Given that \\(f(x)=(x-2)^2\\), then \\((f'(x))^2=\\)",
       "o": [
        "\\(f(x)\\)",
        "1",
        "\\(1/f(x)\\)",
        "\\(4f(x)\\)"
       ],
       "a": 3,
       "why": "Correct. \\(f'(x)=2(x-2)\\), and its square is \\(4(x-2)^2=4f(x)\\). (L3, General power rule)",
       "ow": [
        "The 2 from the power must be squared too, which gives the factor 4.",
        "Test it with a number: at \\(x=4\\) we have \\(f'(4)=4\\) and its square is 16, not 1.",
        "Test it with a number: at \\(x=4\\), \\(\\frac{1}{f(4)}=\\frac14\\), but \\((f'(4))^2=16\\).",
        null
       ],
       "key": "A pencil mark on the scanned copy chooses d."
      },
      {
       "type": "mcq",
       "q": "The points on the graph of \\(f(x)=\\frac13x^3-4x^2+18x+22\\) at which the tangent line is perpendicular to the line \\(6y+2x=1\\) are at x =",
       "o": [
        "−3 or 6",
        "−3 or −6",
        "3 or 5",
        "−3 or 5"
       ],
       "a": 2,
       "why": "Correct. The line has slope \\(-\\frac13\\), so the tangent slope is 3: \\(x^2-8x+18=3\\) gives \\((x-3)(x-5)=0\\). (L3, Slope Property 5)",
       "ow": [
        "\\(f'(-3)=51\\) and \\(f'(6)=6\\); neither equals the needed slope 3.",
        "\\(f'(-3)=51\\) and \\(f'(-6)=102\\); neither equals the needed slope 3.",
        null,
        "5 works, but \\(f'(-3)=9+24+18=51\\), and the slope must be 3 at both points."
       ]
      },
      {
       "type": "mcq",
       "q": "The largest open interval over which \\(f(x)=x^3-3x^2-9x+3\\) is decreasing is",
       "o": [
        "(−1, 3)",
        "(−1, 8)",
        "(3, −24)",
        "\\((-\\infty,-1)\\cup(3,\\infty)\\)"
       ],
       "a": 0,
       "why": "Correct. \\(f'(x)=3(x+1)(x-3)\\) is negative between −1 and 3. (L5, First Derivative Rule; First rev, the same function)",
       "ow": [
        null,
        "(−1, 8) is the local maximum <b>point</b>; as an interval it also contains 5, where \\(f'(5)=36\\).",
        "(3, −24) is the local minimum <b>point</b>, not an interval.",
        "On these two parts the function increases: \\(f'(-2)=15\\) and \\(f'(4)=15\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The local minimum point of the graph \\(f(x)=x^3-3x^2-9x+3\\) is",
       "o": [
        "(−1, 3)",
        "(−1, 8)",
        "(3, −24)",
        "\\((-\\infty,-1)\\cup(3,\\infty)\\)"
       ],
       "a": 2,
       "why": "Correct. The slope changes from − to + at \\(x=3\\), and \\(f(3)=27-27-27+3=-24\\). (L5, First Derivative Test; First rev)",
       "ow": [
        "(−1, 3) is the interval where f decreases; as a point it is not on the graph because \\(f(-1)=8\\).",
        "This is the local <b>maximum</b> point: the slope goes from + to − there.",
        null,
        "This is a set of intervals (where f increases), not a point."
       ]
      },
      {
       "type": "mcq",
       "q": "The largest open interval over which \\(f(x)=x^3-3x^2-9x+3\\) is concave down is",
       "o": [
        "\\((-8,\\infty)\\)",
        "(1, −8)",
        "\\((1,\\infty)\\)",
        "\\((-\\infty,1)\\)"
       ],
       "a": 3,
       "why": "Correct. \\(f''(x)=6x-6\\) is negative for \\(x\\lt 1\\). (L5, Second Derivative Rule; First rev)",
       "ow": [
        "It mixes the y value −8 of the inflection point with x values, and contains \\(x=2\\), where \\(f''(2)=6\\).",
        "(1, −8) is the inflection <b>point</b>, not an interval.",
        "Here the graph is concave <b>up</b>: \\(f''(2)=6\\) is positive.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The definition of the derivative for the function \\(f(x)\\) at \\(x=a\\) is",
       "o": [
        "\\(f'(a)=\\frac{f(x)-f(a)}{a}\\)",
        "\\(f'(a)=\\lim_{x\\to a}\\frac{f(x)-f(a)}{a}\\)",
        "\\(f'(a)=\\lim_{x\\to a}\\frac{f(x+h)-f(a)}{a}\\)",
        "\\(f'(a)=\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}\\)"
       ],
       "a": 3,
       "why": "Correct. The derivative is the limit of the difference quotient as h goes to 0 (strictly with a in place of x). (L3, Definition of the Derivative as Limit)",
       "ow": [
        "Without a limit this is not a derivative, and the denominator should be \\(x-a\\).",
        "The denominator must be \\(x-a\\), which goes to 0; a fixed \\(a\\) is wrong.",
        "h appears but does not go to 0, and the denominator is \\(a\\) instead of h.",
        null
       ],
       "key": "A pencil mark on the scanned copy chooses d."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2017/2018",
   "meta": "First term final (January) · 2 hours · 95 marks · B 101 Mathematics I · Dr. Ahmed Mahsoup, Dr. Shereen Magdy",
   "note": "Transcribed from a clean scan of both pages. There is no key and there are no pencil marks. The student answers the best 5 of 6 choice questions and four of the five essay questions; all of them are solved here. This is the oldest and hardest paper: L'Hospital's rule, the average value, volumes, arc length and the surface of a sphere have not come in the finals from 2021/2022 on. L'Hospital's rule, the average value and the surface area are not in the present lectures, so those answers use standard facts marked ‡.",
   "sections": [
    {
     "title": "Part 1 · Multiple choice questions",
     "marks": "15 marks (best 5 questions, 3 each)",
     "items": [
      {
       "type": "mcq",
       "q": "The domain of the function \\(f(x)=x^4+2x+\\sqrt x+\\frac1x\\) is",
       "o": [
        "\\(\\mathbb{R}\\)",
        "\\(\\mathbb{R}\\setminus\\{0\\}\\)",
        "\\((0,\\infty)\\)",
        "\\([0,\\infty)\\)",
        "None of all."
       ],
       "a": 2,
       "why": "Correct. The root needs \\(x\\ge 0\\) and the fraction needs \\(x\\neq 0\\), so \\(x\\gt 0\\). (L1, Domain of a Function)",
       "ow": [
        "Negative numbers give the root of a negative number, and 0 gives \\(\\frac10\\).",
        "It forgets \\(\\sqrt x\\): at \\(x=-1\\) the root is not real.",
        null,
        "It includes 0, where the term \\(\\frac1x\\) is not defined.",
        "The right domain \\((0,\\infty)\\) is written in choice c, so this is false."
       ]
      },
      {
       "type": "mcq",
       "q": "If a body moving with initial velocity 160 feet/sec and acceleration \\(a(t)=-32\\) feet/sec², then maximum height after t =",
       "o": [
        "2",
        "5",
        "10",
        "0",
        "None of all."
       ],
       "a": 1,
       "why": "Correct. \\(v(t)=160-32t\\), and at the highest point \\(v=0\\), so \\(t=5\\) seconds. (L8, Distance, velocity, acceleration; it is the toy rocket of L3)",
       "ow": [
        "At \\(t=2\\) the velocity is \\(160-64=96\\) feet/sec, so the body is still going up.",
        null,
        "At \\(t=10\\) the body is back on the ground: \\(160(10)-16(100)=0\\).",
        "At \\(t=0\\) the body is just starting, with its largest upward velocity 160.",
        "The right time, 5 seconds, is in the list as choice b."
       ]
      },
      {
       "type": "mcq",
       "q": "The slope of the tangent line to the curve given by \\(f(x)=3\\cos^{-1}x+4x\\) at \\(x=0\\) is",
       "o": [
        "-4",
        "-3",
        "-1",
        "1",
        "None of all."
       ],
       "a": 3,
       "why": "Correct. \\(f'(x)=\\frac{-3}{\\sqrt{1-x^2}}+4\\), so \\(f'(0)=-3+4=1\\). (L4, derivatives of inverse trigonometric functions)",
       "ow": [
        "The derivative of \\(4x\\) is +4, and the part −3 from the inverse cosine is missing.",
        "−3 is only the inverse cosine part; the 4 from \\(4x\\) must be added.",
        "It is \\(3-4\\): the signs of both parts are reversed.",
        null,
        "The right slope 1 is in the list as choice d."
       ]
      },
      {
       "type": "mcq",
       "q": "The maximum value of the function \\(f(x)=4x-x^2\\) is",
       "o": [
        "4",
        "2",
        "0",
        "-2",
        "None of all."
       ],
       "a": 0,
       "why": "Correct. \\(f'(x)=4-2x=0\\) at \\(x=2\\), and the maximum <b>value</b> is \\(f(2)=8-4=4\\). (L5, Second Derivative Test)",
       "ow": [
        null,
        "2 is the place x where the maximum happens; the question asks for the value.",
        "0 is \\(f(0)\\) and \\(f(4)\\), where the graph crosses the x-axis.",
        "−2 is the second derivative \\(f''(x)\\); it only tells us that the point is a maximum.",
        "The right value 4 is in the list as choice a."
       ]
      },
      {
       "type": "mcq",
       "q": "The average value of the function \\(f(x)=2+\\sqrt x\\) over the interval \\([0,4]\\)",
       "o": [
        "4",
        "\\(\\frac14\\)",
        "\\(\\frac{40}{3}\\)",
        "\\(\\frac{10}{3}\\)",
        "None of all."
       ],
       "a": 3,
       "why": "Correct. Average value \\(=\\frac{1}{b-a}\\int_a^bf(x)\\,dx\\) ‡, so \\(\\frac14\\left[2x+\\frac23x^{3/2}\\right]_0^4=\\frac14\\left(8+\\frac{16}{3}\\right)=\\frac{10}{3}\\). (The integral is from L7.)",
       "ow": [
        "4 is \\(f(4)=2+2\\), the largest value on the interval; the average must be smaller.",
        "\\(\\frac14\\) is only the factor \\(\\frac{1}{b-a}\\); the integral itself is missing.",
        "\\(\\frac{40}{3}\\) is the integral before dividing by the length 4 of the interval.",
        null,
        "The right value \\(\\frac{10}{3}\\) is in the list as choice d."
       ]
      },
      {
       "type": "mcq",
       "q": "The arc length of the portion of the curve \\(y=5\\cosh\\left(\\frac x5\\right),\\ -5\\le x\\le 5\\)",
       "o": [
        "\\((e^1-e^{-1})\\)",
        "\\(5\\cosh(1)\\)",
        "10",
        "\\(10\\sinh(1)\\)",
        "None of all."
       ],
       "a": 3,
       "why": "Correct. \\(y'=\\sinh\\frac x5\\) and \\(1+\\sinh^2=\\cosh^2\\), so \\(s=\\int_{-5}^5\\cosh\\frac x5\\,dx=\\left[5\\sinh\\frac x5\\right]_{-5}^5=10\\sinh 1\\approx 11.75\\). (L8, Arc Length, Example 2.14 is the same kind of cable)",
       "ow": [
        "\\(e-e^{-1}=2\\sinh 1\\approx 2.35\\); the factor 5 is missing, and the curve is at least 10 long.",
        "\\(5\\cosh 1\\approx 7.7\\) is the height at the end \\(x=5\\), not the length.",
        "10 is the straight horizontal distance; a curved cable must be longer.",
        null,
        "The right length \\(10\\sinh 1\\) is in the list as choice d."
       ]
      }
     ]
    },
    {
     "title": "Part 2 · Question 2",
     "marks": "20 marks [10+10]",
     "items": [
      {
       "type": "written",
       "q": "a) Let \\(f(x)=\\sqrt{x+3}\\), \\(g(x)=\\frac{1}{x-2}\\). Find \\(f(g(x))\\), \\(g(f(x))\\) and describe the domains of f(x) and g(x).",
       "ans": "<b>Domain of f:</b> the square root needs \\(x+3\\ge 0\\).\\[D_f=[-3,\\infty)\\]<b>Domain of g:</b> the denominator needs \\(x-2\\neq 0\\).\\[D_g=\\mathbb{R}\\setminus\\{2\\}\\]<b>f(g(x)):</b> put \\(g(x)\\) inside \\(f\\).\\[f(g(x))=\\sqrt{\\frac{1}{x-2}+3}\\]\\[=\\sqrt{\\frac{3x-5}{x-2}}\\]Its domain needs \\(\\frac{3x-5}{x-2}\\ge 0\\), so it is \\(\\left(-\\infty,\\frac53\\right]\\cup(2,\\infty)\\).<br><b>g(f(x)):</b> put \\(f(x)\\) inside \\(g\\).\\[g(f(x))=\\frac{1}{\\sqrt{x+3}-2}\\]Its domain needs \\(x\\ge -3\\) and \\(\\sqrt{x+3}\\neq 2\\), that is \\(x\\neq 1\\), so it is \\([-3,\\infty)\\setminus\\{1\\}\\).<br>(L1, Domain of a Function and Composition of Functions)"
      },
      {
       "type": "written",
       "q": "b) By using L'Hospital's Rule find \\(\\lim_{x\\to 0}\\left(\\frac1x-\\frac{1}{e^x-1}\\right)\\)",
       "ans": "<b>Step 1, make one fraction.</b> The form is \\(\\infty-\\infty\\), so combine first.\\[\\frac1x-\\frac{1}{e^x-1}=\\frac{e^x-1-x}{x(e^x-1)}\\]At \\(x=0\\) this is \\(\\frac00\\), so L'Hospital's rule applies: differentiate the top and the bottom separately. ‡\\[\\lim_{x\\to 0}\\frac{e^x-1}{(e^x-1)+xe^x}\\]It is still \\(\\frac00\\), so apply the rule once more.\\[\\lim_{x\\to 0}\\frac{e^x}{e^x+e^x+xe^x}=\\frac{1}{1+1+0}\\]\\[=\\frac12\\](L6, derivative of \\(e^x\\). L'Hospital's rule itself is not in the present lectures.)"
      }
     ]
    },
    {
     "title": "Part 2 · Question 3",
     "marks": "20 marks [10+10]",
     "items": [
      {
       "type": "written",
       "q": "a) Differentiate the following functions: i) \\(y=\\frac{x^3(x^2+4)^2}{x^x}\\)",
       "ans": "Take ln of both sides.\\[\\ln y=3\\ln x+2\\ln(x^2+4)-x\\ln x\\]Differentiate.\\[\\frac{y'}{y}=\\frac3x+\\frac{4x}{x^2+4}-(\\ln x+1)\\]Multiply by y.\\[y'=\\frac{x^3(x^2+4)^2}{x^x}\\,\\cdot\\]\\[\\left[\\frac3x+\\frac{4x}{x^2+4}-\\ln x-1\\right]\\](L6, Logarithmic Differentiation)"
      },
      {
       "type": "written",
       "q": "a) Differentiate the following functions: ii) \\(f(x)=x^x+e^{x-x^3}-\\ln(\\ln(3x))\\)",
       "ans": "<b>First term:</b> let \\(u=x^x\\). Then \\(\\ln u=x\\ln x\\) and \\(\\frac{u'}{u}=\\ln x+1\\).\\[(x^x)'=x^x(\\ln x+1)\\]<b>Second term:</b> chain rule.\\[(e^{x-x^3})'=(1-3x^2)e^{x-x^3}\\]<b>Third term:</b> \\(\\frac{g'}{g}\\) with \\(g=\\ln(3x)\\) and \\(g'=\\frac{3}{3x}=\\frac1x\\).\\[(\\ln(\\ln 3x))'=\\frac{1}{x\\ln(3x)}\\]So\\[f'(x)=x^x(\\ln x+1)\\]\\[\\quad+(1-3x^2)e^{x-x^3}-\\frac{1}{x\\ln(3x)}\\](L6, Logarithmic Differentiation and Chain Rule; \\(x^x\\) is solved in the section)"
      },
      {
       "type": "written",
       "q": "b) Find an equation of the tangent line to the curve \\(y^2+ye^x=e^{2x}+1\\) at the point P(0, 1).",
       "ans": "<b>Step 1, differentiate both sides with respect to x</b> (y is a function of x, and \\(ye^x\\) needs the product rule).\\[2y\\,y'+y'e^x+ye^x=2e^{2x}\\]<b>Step 2, put the point \\(x=0,\\ y=1\\).</b>\\[2y'+y'+1=2\\]\\[3y'=1\\ \\Rightarrow\\ y'=\\frac13\\]<b>Step 3, equation of the tangent line.</b>\\[y-1=\\frac13(x-0)\\]\\[y=\\frac13x+1\\]Check that the point is on the curve: \\(1+1\\cdot 1=2\\) and \\(e^0+1=2\\). (L4 implicit differentiation, L6 derivative of \\(e^x\\); solved in the section)"
      }
     ]
    },
    {
     "title": "Part 2 · Question 4",
     "marks": "20 marks [10+10]",
     "items": [
      {
       "type": "written",
       "q": "Let \\(f(x)=3x^4-4x^3+2\\). a) Find the intervals on which the function f is increasing or decreasing and find the local maximum and local minimum.",
       "ans": "<b>Step 1, first derivative and critical values.</b>\\[f'(x)=12x^3-12x^2\\]\\[=12x^2(x-1)=0\\]\\[x=0,\\quad x=1\\]<b>Step 2, its sign.</b> The factor \\(12x^2\\) is never negative, so the sign follows \\(x-1\\): \\(f'(-1)=-24\\), \\(f'(0.5)=-1.5\\), \\(f'(2)=48\\).<br>Decreasing on \\((-\\infty,1)\\) (the slope is zero only for a moment at \\(x=0\\)).<br>Increasing on \\((1,\\infty)\\).<br><b>Step 3, local points.</b> At \\(x=1\\) the sign goes from − to +, so it is a local minimum.\\[f(1)=3-4+2=1\\]Local minimum point \\((1,1)\\). At \\(x=0\\) the sign does not change, so there is no maximum or minimum there, and the function has <b>no local maximum</b>. (L5, First Derivative Test)"
      },
      {
       "type": "written",
       "q": "Let \\(f(x)=3x^4-4x^3+2\\). b) Find the intervals on which the graph of f is concave up or concave down and find the points of inflection (if exists).",
       "ans": "<b>Step 1, second derivative.</b>\\[f''(x)=36x^2-24x\\]\\[=12x(3x-2)=0\\]\\[x=0,\\quad x=\\frac23\\]<b>Step 2, its sign.</b> \\(f''(-1)=60\\), \\(f''(0.5)=-3\\), \\(f''(1)=12\\).<br>Concave up on \\((-\\infty,0)\\) and \\(\\left(\\frac23,\\infty\\right)\\).<br>Concave down on \\(\\left(0,\\frac23\\right)\\).<br><b>Step 3, inflection points.</b> The concavity changes at both values.\\[f(0)=2\\]\\[f\\left(\\tfrac23\\right)=\\tfrac{16}{27}-\\tfrac{32}{27}+2=\\tfrac{38}{27}\\]The inflection points are \\((0,2)\\) and \\(\\left(\\frac23,\\frac{38}{27}\\right)\\). (L5, Test for Inflection Points)"
      }
     ]
    },
    {
     "title": "Part 2 · Question 5",
     "marks": "20 marks [10+10]",
     "items": [
      {
       "type": "written",
       "q": "a) Evaluate i. \\(\\int(3e^{3x}+5\\cosh 5x-10\\sec^2x)\\,dx\\).",
       "ans": "Each term: divide by the coefficient of x inside.\\[=3\\cdot\\frac{e^{3x}}{3}+5\\cdot\\frac{\\sinh 5x}{5}-10\\tan x+c\\]\\[=e^{3x}+\\sinh 5x-10\\tan x+c\\](L7, integration formulas 12, 9 and 6)"
      },
      {
       "type": "written",
       "q": "a) Evaluate ii. \\(\\int\\left(\\frac{1-x}{\\sqrt{1-x^2}}+6\\sec x\\tan x+\\frac{1}{3x}\\right)dx\\)",
       "ans": "Split the first fraction into two.\\[\\int\\frac{1}{\\sqrt{1-x^2}}\\,dx=\\sin^{-1}x\\]\\[\\int\\frac{-x}{\\sqrt{1-x^2}}\\,dx=\\sqrt{1-x^2}\\](for the second one, the derivative of \\(\\sqrt{1-x^2}\\) is \\(\\frac{-2x}{2\\sqrt{1-x^2}}\\)).<br>The other terms are in the table. Together:\\[=\\sin^{-1}x+\\sqrt{1-x^2}\\]\\[\\quad+6\\sec x+\\frac13\\ln|x|+c\\](L7, inverse trigonometric integrals; the section solves \\(\\int\\frac{1-2x}{\\sqrt{1-x^2}}\\,dx\\) in the same way)"
      },
      {
       "type": "written",
       "q": "b) Find the area bounded by the graphs of \\(x=y^2\\) and \\(x=2-y^2\\).",
       "ans": "x is given as a function of y, so integrate with respect to y: right curve minus left curve.<br><b>Step 1, intersection.</b>\\[y^2=2-y^2\\Rightarrow y=\\pm1\\]At \\(y=0\\) the curves are at \\(x=0\\) and \\(x=2\\), so \\(x=2-y^2\\) is on the right.<br><b>Step 2, area.</b>\\[A=\\int_{-1}^{1}(2-2y^2)\\,dy\\]\\[=\\left[2y-\\frac23y^3\\right]_{-1}^{1}\\]\\[=\\frac43+\\frac43=\\frac83\\](L8, Area Between Curves, second case: right function minus left function)"
      }
     ]
    },
    {
     "title": "Part 2 · Question 6",
     "marks": "20 marks [8+6+6]",
     "items": [
      {
       "type": "written",
       "q": "a) The world's population was 5.51 billion on January 1, 1993 and 5.88 billion on January 1, 1998. Assume that at any time the population grows at a rate proportional to the population at that time. In what year will the world's population reach 7 billion?",
       "ans": "<b>Step 1, model.</b> Take \\(t=0\\) in 1993.\\[P(t)=5.51e^{kt}\\]<b>Step 2, find k</b> from 1998 (\\(t=5\\)).\\[5.88=5.51e^{5k}\\]\\[k=\\frac15\\ln\\frac{5.88}{5.51}\\approx 0.013\\]<b>Step 3, solve for 7 billion.</b>\\[7=5.51e^{0.013t}\\]\\[t=\\frac{1}{0.013}\\ln\\frac{7}{5.51}\\approx 18.4\\]So about 18.4 years after 1993, that is during the year <b>2011</b>. (The lecture rounds more and gets 18.36, the same year.) (L6, Exponential Growth in Application, the same example)"
      },
      {
       "type": "written",
       "q": "b) Find the volume of the solid of revolution obtained by revolving the region bounded by \\(y=(x^2+1)\\) and the lines x = 1, x = 5 about the x axis.",
       "ans": "Method of disks: the radius is y.\\[V=\\pi\\int_1^5(x^2+1)^2\\,dx\\]\\[=\\pi\\int_1^5(x^4+2x^2+1)\\,dx\\]Integrate and put the limits.\\[=\\pi\\left[\\frac{x^5}{5}+\\frac{2x^3}{3}+x\\right]_1^5\\]\\[=\\pi\\left(\\frac{3124}{5}+\\frac{248}{3}+4\\right)\\]\\[=\\frac{10672}{15}\\pi\\approx 2235.1\\](L8, The Method of Disks)"
      },
      {
       "type": "written",
       "q": "c) Use integration to find the surface of the sphere.",
       "ans": "A sphere of radius r comes from revolving the half circle \\(y=\\sqrt{r^2-x^2}\\), \\(-r\\le x\\le r\\), about the x-axis. The surface of revolution is ‡\\[S=2\\pi\\int_a^by\\sqrt{1+(y')^2}\\,dx\\]Find the root.\\[y'=\\frac{-x}{\\sqrt{r^2-x^2}}\\]\\[1+(y')^2=\\frac{r^2}{r^2-x^2}\\]\\[y\\sqrt{1+(y')^2}=r\\]Integrate.\\[S=2\\pi\\int_{-r}^{r}r\\,dx=2\\pi r\\cdot 2r\\]\\[S=4\\pi r^2\\](The formula for the surface of revolution is not in the present lectures; the length part \\(\\sqrt{1+(y')^2}\\) is the Arc Length formula of L8.)"
      }
     ]
    }
   ]
  }
 ]
};
