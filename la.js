// Linear Algebra: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.la = {
 "id": "la",
 "name": "Linear Algebra",
 "short": "Linear Alg",
 "code": "BS102",
 "by": "Dr. Shereen Magdy, Dr. Marwa Yahya",
 "lectures": [
  {
   "n": 1,
   "title": "Basic Concepts and Classifying Differential Equations",
   "notes": [
    {
     "h": "What is a differential equation?",
     "pts": [
      "<b>Differential equation (DE)</b>: an equation that involves ordinary or partial derivatives.",
      "When the DE involves <b>ordinary derivatives</b> it is called an <b>ordinary differential equation (ODE)</b>. Lecture examples: \\[x\\frac{dy}{dx}+2y\\sin x=y\\cos x\\] \\[7\\frac{d^3y}{dx^3}+2y\\frac{dy}{dx}=4y\\ln x\\]",
      "When the DE involves <b>partial derivatives</b> it is called a <b>partial differential equation (PDE)</b>. Lecture example: \\[\\frac{\\partial u}{\\partial x}+\\frac{\\partial u}{\\partial y}=x^2+y^2\\]",
      "<b>Dependent and independent variable</b> (book): a DE contains the derivatives of one variable (the dependent variable) with respect to the other variable (the independent variable). In \\(\\frac{dy}{dx}=f(x)\\), x is the independent variable and y is the dependent variable.",
      "<b>Three ways to write the same derivative</b>: \\(\\frac{dy}{dx}\\) is \\(y'\\), \\(\\frac{d^2y}{dx^2}\\) is \\(y''\\), \\(\\frac{d^3y}{dx^3}\\) is \\(y'''\\). A DE may also be written with dx and dy apart, such as \\(dy+xy\\,dx=0\\); dividing by dx gives \\(\\frac{dy}{dx}+xy=0\\)."
     ]
    },
    {
     "h": "What a DE describes: rate of change (course book)",
     "pts": [
      "The derivative represents a <b>rate of change</b>. The DE describes a relationship between a quantity that is continuously varying and the change in another quantity.",
      "<b>Purpose</b>: the study of the solutions that satisfy the equation, and the properties of the solutions. DEs are mainly used in fields such as physics, engineering and biology.",
      "<b>Book example</b>: \\(\\frac{dy}{dx}=5x\\). Integrating both sides gives \\[y=\\frac52x^2+c\\] Check: the derivative of \\(\\frac52x^2+c\\) is \\(5x\\).",
      "The book also shows the form \\[\\frac{dy}{dt}+p(t)\\,y=g(t)\\] with p(t) and g(t) continuous. This is the first order <b>linear</b> DE; its solution formula is the job of Lecture 3."
     ],
     "fig": [
      "la-family"
     ],
     "figAt": {
      "la-family": 2
     },
     "figH": {
      "la-family": "One equation, a whole family of solutions"
     }
    },
    {
     "h": "The solution of a DE: explicit and implicit",
     "pts": [
      "<b>The solution of a DE</b> is to find a function \\(y=f(x)\\) that satisfies the given DE: put it and its derivatives in the equation and both sides become equal.",
      "<b>Explicit solution</b>: y is alone on one side. Lecture example: \\(\\frac{d^2y}{dx^2}+y=0\\) has the solution \\(y=2\\sin x\\). Check: \\[y'=2\\cos x,\\qquad y''=-2\\sin x\\] \\[y''+y=-2\\sin x+2\\sin x=0\\]",
      "<b>Implicit solution</b>: a relation between x and y in which y is not alone. Lecture example: for \\[x\\frac{dy}{dx}=y+xe^{y/x}\\] the correct implicit solution is \\[\\ln x+e^{-y/x}+5=0\\] The slide writes \\(e^{y/x}\\) without the minus sign; that does not satisfy the DE ‡. Lecture 2 solves this same equation and gets the minus sign.",
      "<b>Check of the implicit solution</b>: let \\(u=\\frac yx\\), so \\(y'=u+xu'\\). Differentiate \\(\\ln x+e^{-u}+5=0\\): \\[\\frac1x-e^{-u}u'=0\\ \\Rightarrow\\ xu'=e^{u}\\] So \\(xy'=xu+x\\cdot xu'=y+xe^{y/x}\\), which is the DE."
     ]
    },
    {
     "h": "Method: test a function in a DE",
     "pts": [
      "<b>Steps</b>: (1) find the derivatives that the DE needs, (2) put y and its derivatives in the DE, (3) simplify: if both sides are equal for every x, the function is a solution. This is how to check any answer in an exam.",
      "<b>A function that works</b>: is \\(y=e^{3x}\\) a solution of \\(y''-9y=0\\)? \\[y'=3e^{3x},\\quad y''=9e^{3x}\\] \\[9e^{3x}-9e^{3x}=0\\] Yes.",
      "<b>A function that fails</b>: is \\(y=x^2+1\\) a solution of \\(\\frac{dy}{dx}=2xy^2\\)? The left side is \\(2x\\), the right side is \\(2x(x^2+1)^2\\). They are not equal, so no.",
      "<b>A DE has many solutions</b>: \\(y=2\\sin x\\) is one solution of \\(y''+y=0\\), and \\(y=C\\sin x\\) works for every constant C. A single value of C comes from an extra condition (initial condition, Lecture 2)."
     ],
     "fig": [
      "la-trysol"
     ],
     "figAt": {
      "la-trysol": 2
     },
     "figH": {
      "la-trysol": "Put the function in the equation"
     }
    },
    {
     "h": "Classification (i): the type, ODE or PDE",
     "pts": [
      "There are <b>two types</b> of DEs, ordinary (ODE) and partial (PDE), <b>according to the number of independent variables</b>: one independent variable gives an ODE, two or more give a PDE.",
      "<b>Quick sign</b>: look at the letter of the derivative. d (or a prime, or dx and dy) means ODE; \\(\\partial\\) means PDE.",
      "The form \\(M\\,dx+N\\,dy=0\\) is an ODE. The exam repeats this one: \\((x\\sin y)dx+(x+y\\cos x)dy=0\\) is an <b>ODE</b>. The other choices ODP and OFD are not types at all."
     ],
     "table": [
      [
       "Equation (lecture)",
       "Independent variables",
       "Type"
      ],
      [
       "\\(\\frac{d^2y}{dx^2}+y=0\\)",
       "x",
       "ODE"
      ],
      [
       "\\((x\\sin y)dx+(x+y\\cos x)dy=0\\)",
       "x",
       "ODE"
      ],
      [
       "\\(\\frac{\\partial^3u}{\\partial x^3}+\\frac{\\partial u}{\\partial y}=x^2+y^2\\)",
       "x and y",
       "PDE"
      ]
     ],
     "fig": [
      "la-type"
     ],
     "figAt": {
      "la-type": 1
     },
     "figH": {
      "la-type": "ODE or PDE? Read the letter"
     }
    },
    {
     "h": "Classification (ii): the order",
     "pts": [
      "<b>Order of a DE</b>: equal to the highest derivative in the given DE. Read the number of times y is differentiated: \\(\\frac{d^2y}{dx^2}\\) is 2, \\(y'''\\) is 3, \\(\\frac{d^8y}{dx^8}\\) is 8.",
      "<b>A power outside the bracket does not change the order</b>: \\(\\left(\\frac{d^2y}{dx^2}\\right)^5+y=0\\) has order 2, not 5 and not 10.",
      "Powers of x and y do not count either. In \\(\\frac{d^5y}{dx^5}+y=0\\) the order is 5. An equation without any derivative, such as \\(y=2x\\) or \\(3x=0\\), is not a DE, so it has no order."
     ],
     "table": [
      [
       "Equation (lecture)",
       "Highest derivative",
       "Order"
      ],
      [
       "\\(\\frac{d^2y}{dx^2}+y=0\\)",
       "\\(\\frac{d^2y}{dx^2}\\)",
       "2"
      ],
      [
       "\\(\\frac{\\partial^3u}{\\partial x^3}+\\frac{\\partial u}{\\partial y}=x^2+y^2\\)",
       "\\(\\frac{\\partial^3u}{\\partial x^3}\\)",
       "3"
      ],
      [
       "\\(\\left(\\frac{d^2y}{dx^2}\\right)^5+y=0\\)",
       "\\(\\frac{d^2y}{dx^2}\\)",
       "2"
      ]
     ]
    },
    {
     "h": "Classification (iii): the degree",
     "pts": [
      "<b>Degree of a DE</b>: the highest exponent of the <b>highest derivative</b> appearing in the DE. So find the order first, then read the exponent on that derivative only.",
      "<b>The exam trap</b>: in \\[\\left(\\frac{d^3y}{dx^3}\\right)^2+\\left(\\frac{d^2y}{dx^2}\\right)^5+y^7=y\\] the biggest exponents are 7 and 5, but they are on y and on the second derivative. The highest derivative is the third one and its exponent is 2, so <b>degree = 2</b> (and order = 3).",
      "If no exponent is written on the highest derivative, the degree is 1. Example: \\(\\frac{\\partial^3u}{\\partial x^3}+\\frac{\\partial u}{\\partial y}=x^2+y^2\\) has degree 1; the squares are on x and y, not on a derivative.",
      "<b>Do not mix the notations</b>: \\(\\frac{d^2y}{dx^2}\\) is the second derivative (order 2), while \\(\\left(\\frac{dy}{dx}\\right)^2\\) is the first derivative squared (order 1, degree 2)."
     ],
     "table": [
      [
       "Equation (lecture)",
       "Highest derivative",
       "Its exponent = degree"
      ],
      [
       "\\(\\left(\\frac{d^2y}{dx^2}\\right)^5+y=0\\)",
       "second",
       "5"
      ],
      [
       "\\(\\frac{\\partial^3u}{\\partial x^3}+\\frac{\\partial u}{\\partial y}=x^2+y^2\\)",
       "third",
       "1"
      ],
      [
       "\\(\\left(\\frac{d^3y}{dx^3}\\right)^2+\\left(\\frac{d^2y}{dx^2}\\right)^5+y^7=y\\)",
       "third",
       "2"
      ]
     ],
     "fig": [
      "la-degree"
     ],
     "figAt": {
      "la-degree": 1
     },
     "figH": {
      "la-degree": "Tap the highest derivative"
     }
    },
    {
     "h": "Section examples: order and degree",
     "pts": [
      "The section's wording: a differential equation contains the derivative of an unknown \\(y=f(x)\\); it is classified by <b>order</b> (the highest derivative) and <b>degree</b> (the highest power of the highest derivative).",
      "(a) \\(3y\\left(\\frac{dy}{dx}\\right)^9+\\left(\\frac{d^3y}{dx^3}\\right)^5+2y=3x\\): <b>third order, fifth degree</b>. The 9 is on the first derivative, so it does not count.",
      "(b) \\(\\frac{d^4y}{dx^4}-\\left(\\frac{dy}{dx}\\right)^2=\\tan x\\): <b>fourth order, first degree</b>. The square is on the first derivative.",
      "(c) \\(y'-xy=4\\): <b>first order, first degree</b>."
     ]
    },
    {
     "h": "Classification (iv): linear or nonlinear",
     "pts": [
      "<b>The nth order linear ODE</b> takes the form \\[a_n\\frac{d^ny}{dx^n}+a_{n-1}\\frac{d^{n-1}y}{dx^{n-1}}+\\dots\\] \\[\\dots+a_1\\frac{dy}{dx}+a_0y=f(x)\\] In the first term the slide prints \\(dy^n\\) in the denominator; it must be \\(dx^n\\) ‡.",
      "<b>Property 1</b>: y and all its derivatives are of the first degree.",
      "<b>Property 2</b>: all the coefficients \\(a_n, a_{n-1}, \\dots, a_1\\) and \\(a_0\\) are functions of the independent variable x only, or constants.",
      "<b>If the DE is not linear, it is said to be nonlinear.</b> It is enough to break one property once.",
      "<b>What makes a DE nonlinear</b>: a power on y or on a derivative (\\(y^7\\), \\((y'')^5\\)); y multiplied by a derivative (\\(yy'''\\), \\(2yy'\\)); y inside a function (\\(e^y\\), \\(\\sin y\\), \\(\\ln y\\)).",
      "<b>What does not matter</b>: powers and functions of x. \\(x^2y'\\), \\(y\\sin x\\) and \\(e^xy''\\) are all allowed in a linear DE."
     ]
    },
    {
     "h": "Linear and nonlinear: the lecture examples",
     "pts": [
      "Compare the last three rows: they differ in one place only. \\(yy'''\\) has the coefficient y (breaks property 2); \\(=y\\) is a normal first degree y; \\(=e^y\\) puts y inside a function.",
      "From the first slide: \\(x\\frac{dy}{dx}+2y\\sin x=y\\cos x\\) is <b>linear</b> (coefficients x and \\(2\\sin x-\\cos x\\)), but \\(7\\frac{d^3y}{dx^3}+2y\\frac{dy}{dx}=4y\\ln x\\) is <b>nonlinear</b> because of \\(2y\\frac{dy}{dx}\\).",
      "<b>Degree 1 does not mean linear</b>: \\(y'''+xy''+x^2y'=e^y\\) has degree 1 and is nonlinear. The opposite is true: a linear DE always has degree 1."
     ],
     "table": [
      [
       "Equation (lecture)",
       "Linear?",
       "Reason"
      ],
      [
       "\\(\\frac{d^2y}{dx^2}+y=0\\)",
       "Linear",
       "y and its derivative are of first degree, constant coefficients"
      ],
      [
       "\\(\\left(\\frac{d^3y}{dx^3}\\right)^2+\\left(\\frac{d^2y}{dx^2}\\right)^5+y^7=y\\)",
       "Nonlinear",
       "powers 2, 5 and 7 on y and its derivatives"
      ],
      [
       "\\(yy'''+xy''+x^2y'=y\\)",
       "Nonlinear",
       "the coefficient of \\(y'''\\) is y"
      ],
      [
       "\\(y'''+xy''+x^2y'=y\\)",
       "Linear",
       "first degree, coefficients in x only"
      ],
      [
       "\\(y'''+xy''+x^2y'=e^y\\)",
       "Nonlinear",
       "\\(e^y\\) is not of first degree in y"
      ]
     ],
     "fig": [
      "la-linear"
     ],
     "figAt": {
      "la-linear": 0
     },
     "figH": {
      "la-linear": "Linear or not, term by term"
     }
    },
    {
     "h": "Note: homogeneous and non-homogeneous linear DEs",
     "pts": [
      "In the linear form \\(a_n\\frac{d^ny}{dx^n}+\\dots+a_1\\frac{dy}{dx}+a_0y=f(x)\\): if \\(f(x)=0\\) the DE is said to be <b>homogeneous</b>; if \\(f(x)\\ne0\\) it is said to be <b>non-homogeneous</b>.",
      "<b>First collect every term with y on the left.</b> \\(y'''+xy''+x^2y'=y\\) looks as if its right side is not zero, but \\[y'''+xy''+x^2y'-y=0\\] so \\(f(x)=0\\): <b>homogeneous</b>.",
      "<b>Non-homogeneous examples</b>: \\(y'-xy=4\\) has \\(f(x)=4\\); \\(\\frac{d^2y}{dx^2}+xy=\\sin x\\) has \\(f(x)=\\sin x\\).",
      "This note is about <b>linear</b> DEs. For a nonlinear DE write only \"nonlinear\". Lecture 2 uses the word homogeneous with a <b>different</b> meaning for first order DEs (a function of \\(\\frac yx\\))."
     ],
     "fig": [
      "la-moveleft"
     ],
     "figAt": {
      "la-moveleft": 1
     },
     "figH": {
      "la-moveleft": "Move every y to the left first"
     }
    },
    {
     "h": "Sheet 1 solved: classify the DE",
     "pts": [
      "<b>Method, five questions in order</b>: (1) type, d or \\(\\partial\\)? (2) order, the highest derivative; (3) degree, its exponent; (4) linear, both properties? (5) only if linear: is \\(f(x)=0\\) after moving all y terms to the left?",
      "<b>(i)</b> \\(dy+xy\\,dx=0\\): divide by dx, \\(\\frac{dy}{dx}+xy=0\\). Coefficients 1 and x, right side 0.",
      "<b>(ii)</b> \\((1+x^2)dx+2x\\sin x\\,dy=x^2\\): the right side is printed without dx; read it as \\(x^2dx\\) ‡. Then \\[2x\\sin x\\,\\frac{dy}{dx}=x^2-1-x^2=-1\\] Linear (the coefficient \\(2x\\sin x\\) has x only), non-homogeneous.",
      "<b>(vi)</b> \\(y'''+xy''+x^2y'=y\\) is homogeneous after moving y. A common wrong answer is \"non-homogeneous\", because the y was left on the right side.",
      "<b>(x)</b> \\(y^2(y'''+y''+xy')=\\sin^2x\\): the coefficients are \\(y^2, y^2, xy^2\\), they contain y, so it is nonlinear. The power 2 is on y, so the degree is still 1."
     ],
     "table": [
      [
       "Sheet 1",
       "Order",
       "Degree",
       "Linearity"
      ],
      [
       "(i) \\(dy+xy\\,dx=0\\)",
       "1",
       "1",
       "linear, homogeneous"
      ],
      [
       "(ii) \\((1+x^2)dx+2x\\sin x\\,dy=x^2\\)",
       "1",
       "1",
       "linear, non-homogeneous"
      ],
      [
       "(iii) and (ix) \\((y''')^2+(y'')^5+y^7=y\\)",
       "3",
       "2",
       "nonlinear"
      ],
      [
       "(iv) \\(yy'''+xy''+x^2y'=y\\)",
       "3",
       "1",
       "nonlinear"
      ],
      [
       "(v) \\(y'''+xy''+x^2y'=e^y\\)",
       "3",
       "1",
       "nonlinear"
      ],
      [
       "(vi) \\(y'''+xy''+x^2y'=y\\)",
       "3",
       "1",
       "linear, homogeneous"
      ],
      [
       "(vii) \\(\\frac{d^2y}{dx^2}+y=0\\)",
       "2",
       "1",
       "linear, homogeneous"
      ],
      [
       "(viii) \\(\\left(\\frac{d^2y}{dx^2}\\right)^5+y=0\\)",
       "2",
       "5",
       "nonlinear"
      ],
      [
       "(x) \\(y^2(y'''+y''+xy')=\\sin^2x\\)",
       "3",
       "1",
       "nonlinear"
      ]
     ],
     "fig": [
      "la-classify"
     ],
     "figAt": {
      "la-classify": 0
     },
     "figH": {
      "la-classify": "Sheet 1 in five questions"
     }
    },
    {
     "h": "More practice: other equations of the course",
     "pts": [
      "All of Sheet 1 and all of these are <b>ODEs</b>: every derivative is with respect to x only.",
      "\\(\\frac{dy}{dx}+y^2=5x\\) and \\(\\frac{d^2y}{dx^2}+xy=\\sin x\\) are printed in Sheet 2 under \"Solve the DE\", but the methods of this course do not solve them ‡. You can still classify them.",
      "\\((x\\sin y)dx+(x+y\\cos x)dy=0\\): order 1, degree 1, nonlinear (\\(\\sin y\\), and y multiplies dy). The type question in the exam asks only for ODE."
     ],
     "table": [
      [
       "Equation",
       "Order",
       "Degree",
       "Linearity"
      ],
      [
       "\\(\\frac{dy}{dx}+y^2=5x\\) (Sheet 2)",
       "1",
       "1",
       "nonlinear (\\(y^2\\))"
      ],
      [
       "\\(\\frac{d^2y}{dx^2}+xy=\\sin x\\) (Sheet 2)",
       "2",
       "1",
       "linear, non-homogeneous"
      ],
      [
       "\\(\\frac{d^8y}{dx^8}+y=0\\) (exam)",
       "8",
       "1",
       "linear, homogeneous"
      ],
      [
       "\\(\\left(\\frac{d^4y}{dx^4}\\right)^2+\\left(\\frac{d^2y}{dx^2}\\right)^7+y^9=y\\) (exam)",
       "4",
       "2",
       "nonlinear"
      ],
      [
       "\\(\\frac{dy}{dx}=xy\\) (exam)",
       "1",
       "1",
       "linear, homogeneous"
      ],
      [
       "\\(y'-xy=4\\) (section)",
       "1",
       "1",
       "linear, non-homogeneous"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Differential equation (DE)",
     "An equation that involves ordinary or partial derivatives."
    ],
    [
     "ODE",
     "Ordinary differential equation: a DE that involves ordinary derivatives (one independent variable)."
    ],
    [
     "PDE",
     "Partial differential equation: a DE that involves partial derivatives (two or more independent variables)."
    ],
    [
     "Dependent and independent variable in dy/dx = f(x)",
     "x is the independent variable, y is the dependent variable."
    ],
    [
     "Solution of a DE",
     "A function y = f(x) that satisfies the given DE."
    ],
    [
     "Explicit solution, with an example",
     "y is alone on one side. Example: y = 2 sin x is a solution of \\(\\frac{d^2y}{dx^2}+y=0\\)."
    ],
    [
     "Implicit solution, with an example",
     "A relation between x and y in which y is not alone. Example: \\(\\ln x+e^{-y/x}+5=0\\) for \\(xy'=y+xe^{y/x}\\)."
    ],
    [
     "What decides the type, ODE or PDE?",
     "The number of independent variables: one gives an ODE, two or more give a PDE."
    ],
    [
     "Order of a DE",
     "The highest derivative in the DE."
    ],
    [
     "Degree of a DE",
     "The highest exponent of the highest derivative appearing in the DE."
    ],
    [
     "Order and degree of \\(\\left(\\frac{d^2y}{dx^2}\\right)^5+y=0\\)",
     "Order 2, degree 5."
    ],
    [
     "Order and degree of \\(\\left(\\frac{d^3y}{dx^3}\\right)^2+\\left(\\frac{d^2y}{dx^2}\\right)^5+y^7=y\\)",
     "Order 3, degree 2. The 5 and the 7 are not on the highest derivative."
    ],
    [
     "General form of the nth order linear ODE",
     "\\(a_n\\frac{d^ny}{dx^n}+\\dots+a_1\\frac{dy}{dx}+a_0y=f(x)\\)"
    ],
    [
     "The two properties of a linear DE",
     "1. y and all its derivatives are of the first degree. 2. All the coefficients are functions of the independent variable x only, or constants."
    ],
    [
     "Three things that make a DE nonlinear",
     "A power on y or a derivative (\\(y^7\\)), y times a derivative (\\(yy'''\\)), y inside a function (\\(e^y\\), \\(\\sin y\\))."
    ],
    [
     "Homogeneous linear DE",
     "The right side f(x) = 0 after all the terms with y are moved to the left."
    ],
    [
     "Non-homogeneous linear DE",
     "The right side f(x) is not 0. Example: y' - xy = 4."
    ],
    [
     "The difference between d²y/dx² and (dy/dx)²",
     "d²y/dx² is the second derivative (order 2). (dy/dx)² is the first derivative squared (order 1, degree 2)."
    ],
    [
     "The five questions to classify a DE",
     "1. ODE or PDE? 2. Order? 3. Degree? 4. Linear or nonlinear? 5. If linear: homogeneous or not?"
    ]
   ],
   "qa": [
    [
     "Classify: \\(yy'''+xy''+x^2y'=y\\).",
     "Type: ODE (one independent variable, x). Order: 3, from \\(y'''\\). Degree: 1, the exponent of \\(y'''\\). Linearity: nonlinear, because the coefficient of \\(y'''\\) is y, and in a linear DE the coefficients are functions of x only.",
     "Sheet 1"
    ],
    [
     "Classify: \\(y'''+xy''+x^2y'=y\\).",
     "ODE, order 3, degree 1. Move y to the left: \\(y'''+xy''+x^2y'-y=0\\). All of y, \\(y'\\), \\(y''\\), \\(y'''\\) are of first degree and the coefficients 1, x, \\(x^2\\), -1 have no y, so it is linear. The right side is 0, so it is homogeneous.",
     "Sheet 1"
    ],
    [
     "Classify: \\((1+x^2)dx+2x\\sin x\\,dy=x^2\\).",
     "Read the right side as \\(x^2dx\\) (the dx is missing in the print ‡). Divide by dx: \\(2x\\sin x\\,\\frac{dy}{dx}=x^2-(1+x^2)=-1\\). ODE, order 1, degree 1, linear (the coefficient \\(2x\\sin x\\) is a function of x only), non-homogeneous because \\(f(x)=-1\\ne0\\).",
     "Sheet 1"
    ],
    [
     "Classify: \\(y^2(y'''+y''+xy')=\\sin^2x\\).",
     "Expand: \\(y^2y'''+y^2y''+xy^2y'=\\sin^2x\\). ODE, order 3, degree 1 (the power 2 is on y, not on \\(y'''\\)), nonlinear because the coefficients contain \\(y^2\\).",
     "Sheet 1"
    ],
    [
     "Define a differential equation. What is the difference between an ODE and a PDE? Give an example of each.",
     "A differential equation is an equation that involves ordinary or partial derivatives. An ODE involves ordinary derivatives and has one independent variable, for example \\(x\\frac{dy}{dx}+2y\\sin x=y\\cos x\\). A PDE involves partial derivatives and has two or more independent variables, for example \\(\\frac{\\partial u}{\\partial x}+\\frac{\\partial u}{\\partial y}=x^2+y^2\\)."
    ],
    [
     "Write the general form of the nth order linear ODE and state its two properties. When is it homogeneous?",
     "Form: \\(a_n\\frac{d^ny}{dx^n}+a_{n-1}\\frac{d^{n-1}y}{dx^{n-1}}+\\dots+a_1\\frac{dy}{dx}+a_0y=f(x)\\). Property 1: y and all its derivatives are of the first degree. Property 2: all the coefficients are functions of the independent variable x only, or constants. It is homogeneous if \\(f(x)=0\\) and non-homogeneous if \\(f(x)\\ne0\\)."
    ],
    [
     "Show that \\(y=2\\sin x\\) is a solution of \\(\\frac{d^2y}{dx^2}+y=0\\). Is it explicit or implicit?",
     "\\(y'=2\\cos x\\) and \\(y''=-2\\sin x\\). Substitute: \\(y''+y=-2\\sin x+2\\sin x=0\\), so both sides are equal for every x. It is an explicit solution, because y is alone on one side."
    ],
    [
     "Find the order and the degree of \\(\\frac{d^4y}{dx^4}-\\left(\\frac{dy}{dx}\\right)^2=\\tan x\\). Is it linear?",
     "The highest derivative is \\(\\frac{d^4y}{dx^4}\\), so the order is 4. Its exponent is 1, so the degree is 1. It is nonlinear, because \\(\\frac{dy}{dx}\\) is squared, and in a linear DE y and all its derivatives are of the first degree."
    ]
   ],
   "quiz": [
    {
     "q": "Classify the DE: \\(dy+xy\\,dx=0\\)",
     "o": [
      [
       "ODE, order 1, degree 1, linear, non-homogeneous",
       "After dividing by dx the right side of \\(y'+xy=0\\) is 0, so it is homogeneous."
      ],
      [
       "ODE, order 1, degree 1, linear, homogeneous",
       "Correct. \\(\\frac{dy}{dx}+xy=0\\): one first derivative, coefficients 1 and x, and \\(f(x)=0\\)."
      ],
      [
       "ODE, order 1, degree 1, nonlinear",
       "The term xy is allowed: y is of first degree and its coefficient x has no y in it."
      ],
      [
       "PDE, order 1, degree 1, linear",
       "dx and dy are ordinary differentials; a PDE needs partial derivatives such as \\(\\frac{\\partial u}{\\partial x}\\)."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "Classify the DE: \\((1+x^2)dx+2x\\sin x\\,dy=x^2\\) (read the right side as \\(x^2dx\\))",
     "o": [
      [
       "order 1, degree 2, nonlinear",
       "The squares are on x, not on \\(\\frac{dy}{dx}\\), so the degree is 1 and they do not break linearity."
      ],
      [
       "order 1, degree 1, linear, homogeneous",
       "After dividing by dx the right side is \\(x^2-(1+x^2)=-1\\), which is not 0."
      ],
      [
       "order 2, degree 1, linear, non-homogeneous",
       "There is only a first derivative, dy over dx. The exponent 2 is on x and does not give an order."
      ],
      [
       "order 1, degree 1, linear, non-homogeneous",
       "Correct. \\(2x\\sin x\\,\\frac{dy}{dx}=-1\\): the coefficient has x only, and \\(f(x)=-1\\ne0\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet 1"
    },
    {
     "q": "Classify the DE: \\(yy'''+xy''+x^2y'=y\\)",
     "o": [
      [
       "order 3, degree 1, nonlinear",
       "Correct. The highest derivative is \\(y'''\\) with exponent 1, and its coefficient is y, which breaks property 2."
      ],
      [
       "order 3, degree 1, linear, homogeneous",
       "It would be linear without the y in front of \\(y'''\\); a coefficient must be a function of x only."
      ],
      [
       "order 3, degree 2, nonlinear",
       "Degree 2 would need \\((y''')^2\\). The exponent 2 in the equation is on x."
      ],
      [
       "order 4, degree 1, nonlinear",
       "The product \\(yy'''\\) is y times the third derivative, not a fourth derivative."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "Classify the DE: \\(y'''+xy''+x^2y'=e^y\\)",
     "o": [
      [
       "order 3, degree 1, linear, homogeneous",
       "\\(e^y\\) cannot be moved into the form \\(a_0y\\); it is y inside a function, so the DE is not linear."
      ],
      [
       "order 3, degree 1, linear, non-homogeneous",
       "The right side of a linear DE may be a function of x only. \\(e^y\\) is a function of y."
      ],
      [
       "order 3, degree 1, nonlinear",
       "Correct. \\(y'''\\) gives order 3 with exponent 1, and \\(e^y\\) breaks the first degree rule for y."
      ],
      [
       "order 1, degree 3, nonlinear",
       "Order and degree were exchanged: three primes mean the third derivative (order 3), not a power 3."
      ]
     ],
     "a": 2,
     "src": "Sheet 1"
    },
    {
     "q": "Classify the DE: \\(y'''+xy''+x^2y'=y\\)",
     "o": [
      [
       "order 3, degree 1, linear, non-homogeneous",
       "The y on the right is not f(x). Move it: \\(y'''+xy''+x^2y'-y=0\\), so the right side is 0."
      ],
      [
       "order 3, degree 1, linear, homogeneous",
       "Correct. \\(y'''+xy''+x^2y'-y=0\\): first degree everywhere, coefficients in x only, \\(f(x)=0\\)."
      ],
      [
       "order 3, degree 1, nonlinear",
       "x and \\(x^2\\) are coefficients in x, and y has no power, so both properties of a linear DE hold."
      ],
      [
       "order 3, degree 2, linear, homogeneous",
       "The exponent 2 is on x. The exponent of \\(y'''\\) is 1; also a linear DE never has degree 2."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "Classify the DE: \\(\\frac{d^2y}{dx^2}+y=0\\)",
     "o": [
      [
       "order 2, degree 2, linear, homogeneous",
       "The small 2 in \\(\\frac{d^2y}{dx^2}\\) means \"second derivative\"; it is not a power, so the degree is 1."
      ],
      [
       "order 2, degree 1, linear, non-homogeneous",
       "The right side is already 0, and y stands on the left, so it is homogeneous."
      ],
      [
       "order 1, degree 2, nonlinear",
       "That describes \\(\\left(\\frac{dy}{dx}\\right)^2+y=0\\), the first derivative squared, which is another equation."
      ],
      [
       "order 2, degree 1, linear, homogeneous",
       "Correct. Second derivative without a power, constant coefficients, and \\(f(x)=0\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet 1"
    },
    {
     "q": "Classify the DE: \\(\\left(\\frac{d^2y}{dx^2}\\right)^5+y=0\\)",
     "o": [
      [
       "order 2, degree 5, nonlinear",
       "Correct. The highest derivative is the second, its exponent is 5, and a power on a derivative makes the DE nonlinear."
      ],
      [
       "order 5, degree 2, nonlinear",
       "Order and degree were exchanged: the 5 is an exponent, the 2 is the number of differentiations."
      ],
      [
       "order 10, degree 1, nonlinear",
       "Raising \\(\\frac{d^2y}{dx^2}\\) to the power 5 does not differentiate it again, so 2 and 5 are never multiplied."
      ],
      [
       "order 2, degree 5, linear, homogeneous",
       "A linear DE needs every derivative of the first degree. Here the second derivative has the power 5."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "Classify the DE: \\(y^2(y'''+y''+xy')=\\sin^2x\\)",
     "o": [
      [
       "order 3, degree 2, nonlinear",
       "The square is on y, not on \\(y'''\\). The exponent of the highest derivative is 1."
      ],
      [
       "order 3, degree 1, linear, non-homogeneous",
       "After expanding, the coefficients are \\(y^2\\), \\(y^2\\) and \\(xy^2\\). They contain y, so it is not linear."
      ],
      [
       "order 3, degree 1, nonlinear",
       "Correct. Highest derivative \\(y'''\\) with exponent 1; the coefficient \\(y^2\\) breaks property 2."
      ],
      [
       "order 2, degree 3, nonlinear",
       "Order and degree were mixed: the three primes give order 3, and nothing here is raised to the power 3."
      ]
     ],
     "a": 2,
     "src": "Sheet 1"
    },
    {
     "q": "The DE \\(\\frac{dy}{dx}+y^2=5x\\) is",
     "o": [
      [
       "order 2, degree 1, linear",
       "The 2 is a power on y, not a second derivative; the only derivative is the first one."
      ],
      [
       "order 1, degree 1, linear, non-homogeneous",
       "5x is a legal right side, but \\(y^2\\) is not of the first degree, so the DE is not linear."
      ],
      [
       "order 1, degree 2, nonlinear",
       "The degree is the exponent of the highest derivative \\(\\frac{dy}{dx}\\), which is 1. The square is on y."
      ],
      [
       "order 1, degree 1, nonlinear",
       "Correct. First derivative with exponent 1; \\(y^2\\) breaks the rule that y is of the first degree."
      ]
     ],
     "a": 3,
     "src": "Sheet 2"
    },
    {
     "q": "The DE \\(\\frac{d^2y}{dx^2}+xy=\\sin x\\) is",
     "o": [
      [
       "order 2, degree 1, nonlinear",
       "The coefficient x of y is a function of x only, and \\(\\sin x\\) is on the right side as f(x). Nothing breaks linearity."
      ],
      [
       "order 2, degree 1, linear, non-homogeneous",
       "Correct. Coefficients 1 and x, y of first degree, and \\(f(x)=\\sin x\\ne0\\)."
      ],
      [
       "order 2, degree 1, linear, homogeneous",
       "Homogeneous needs \\(f(x)=0\\) after collecting the y terms, but \\(\\sin x\\) stays on the right."
      ],
      [
       "order 1, degree 2, linear, non-homogeneous",
       "\\(\\frac{d^2y}{dx^2}\\) is the second derivative: order 2 and exponent 1, not the first derivative squared."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "The DE \\(\\frac{\\partial^3u}{\\partial x^3}+\\frac{\\partial u}{\\partial y}=x^2+y^2\\) is",
     "o": [
      [
       "PDE, order 3, degree 1",
       "Correct. Two independent variables x and y, highest derivative the third, with exponent 1."
      ],
      [
       "ODE, order 3, degree 1",
       "The derivatives are with respect to both x and y (letter \\(\\partial\\)), so it is partial, not ordinary."
      ],
      [
       "PDE, order 3, degree 2",
       "The squares are on x and y on the right side. The exponent of the third derivative is 1."
      ],
      [
       "PDE, order 4, degree 1",
       "Orders are not added: 3 and 1 stay separate, and the highest one, 3, is the order."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Which function is a solution of \\(\\frac{d^2y}{dx^2}+y=0\\)?",
     "o": [
      [
       "\\(y=e^{x}\\)",
       "Substitute it: \\(y''=e^x\\), so \\(y''+y=2e^x\\), and that is never 0 for any x."
      ],
      [
       "\\(y=2x\\)",
       "\\(y''=0\\), so \\(y''+y=2x\\). That is 0 only at x = 0, not for every x."
      ],
      [
       "\\(y=2\\sin x\\)",
       "Correct. \\(y''=-2\\sin x\\), so \\(y''+y=0\\) for every x. It is an explicit solution."
      ],
      [
       "\\(y=\\sin2x\\)",
       "Here \\(y''=-4\\sin2x\\), so \\(y''+y=-3\\sin2x\\), not 0. It solves another equation, \\(y''+4y=0\\)."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "The DE \\(7\\frac{d^3y}{dx^3}+2y\\frac{dy}{dx}=4y\\ln x\\) is nonlinear because of the term",
     "o": [
      [
       "\\(7\\frac{d^3y}{dx^3}\\)",
       "A constant coefficient 7 times a derivative of first degree is exactly what a linear DE allows."
      ],
      [
       "\\(2y\\frac{dy}{dx}\\)",
       "Correct. The coefficient of \\(\\frac{dy}{dx}\\) is 2y, which contains y instead of x only."
      ],
      [
       "\\(4y\\ln x\\)",
       "Here y is of first degree and its coefficient \\(4\\ln x\\) is a function of x only, so this term is fine."
      ],
      [
       "no term, the DE is linear",
       "The product of y with its derivative breaks property 2, so the DE cannot be linear."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "The order and degree of \\(3y\\left(\\frac{dy}{dx}\\right)^9+\\left(\\frac{d^3y}{dx^3}\\right)^5+2y=3x\\) are",
     "o": [
      [
       "order 3, degree 9",
       "The 9 is the exponent of the first derivative, which is not the highest derivative here."
      ],
      [
       "order 1, degree 9",
       "The largest exponent was followed instead of the largest derivative. The third derivative is higher than the first."
      ],
      [
       "order 5, degree 3",
       "The two numbers are right but exchanged: 5 is the exponent and 3 is the number of differentiations."
      ],
      [
       "order 3, degree 5",
       "Correct. The highest derivative is the third one and its exponent is 5 (section example)."
      ]
     ],
     "a": 3
    },
    {
     "q": "For which value of k is \\(y=e^{kx}\\) a solution of \\(y'-4y=0\\)?",
     "o": [
      [
       "k = −4",
       "Then \\(y'-4y=-4e^{-4x}-4e^{-4x}=-8e^{-4x}\\), which is not 0. The sign was missed."
      ],
      [
       "k = 0",
       "Then y is the constant 1 and \\(y'=0\\), so the left side \\(y'-4y\\) is −4 and not 0."
      ],
      [
       "k = 4",
       "Correct. \\(y'=ke^{kx}\\), so \\((k-4)e^{kx}=0\\); the exponential is never 0, so k must be 4."
      ],
      [
       "k = 1/4",
       "Then \\(y'=\\frac14y\\), so \\(y'-4y=-\\frac{15}4y\\). The number 4 was inverted for no reason."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which of these is an implicit solution (y is not alone on one side)?",
     "o": [
      [
       "\\(\\ln x+e^{-y/x}+5=0\\)",
       "Correct. x and y are mixed in one relation and y is not written alone."
      ],
      [
       "\\(y=2\\sin x\\)",
       "Here y is alone on the left side, which is the explicit form of a solution."
      ],
      [
       "\\(y=\\frac52x^2+c\\)",
       "y is alone. The unknown constant c does not make a solution implicit; it is explicit."
      ],
      [
       "\\(y=-\\frac1{x^2+c}\\)",
       "y is alone on one side, so it is explicit even though the right side is a fraction."
      ]
     ],
     "a": 0
    },
    {
     "q": "An equation that has degree 1 must be linear.",
     "o": [
      [
       "True",
       "\\(y'''+xy''+x^2y'=e^y\\) is a counterexample: its degree is 1, but \\(e^y\\) makes it nonlinear."
      ],
      [
       "False",
       "Correct. Degree looks only at the highest derivative; \\(yy'''\\), \\(y^2\\) or \\(e^y\\) can still break linearity."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the DE \\(\\frac{dy}{dx}=5x\\), which statement is right?",
     "o": [
      [
       "x is the dependent variable and y is the independent variable",
       "They were exchanged: y depends on x, and we differentiate with respect to x."
      ],
      [
       "both x and y are independent variables, so it is a PDE",
       "There is one derivative, with respect to x only; y is the unknown function, not an independent variable."
      ],
      [
       "x is the independent variable and y is the dependent variable",
       "Correct. y is the unknown function and it is differentiated with respect to x."
      ],
      [
       "y is a constant",
       "If y were a constant its derivative would be 0, but here it is 5x."
      ]
     ],
     "a": 2
    },
    {
     "q": "The equation of \\(\\frac{d^8y}{dx^8}+y=0\\) is",
     "o": [
      [
       "order 5",
       "The derivative in the equation is the 8th one, so the order cannot be 5."
      ],
      [
       "order 2",
       "The derivative in the equation is the 8th one, so the order cannot be 2."
      ],
      [
       "order 8",
       "Correct. The order is the order of the highest derivative in the equation. Here it is \\(\\frac{d^8y}{dx^8}\\), so the order is 8. (L1, Order of DE's)"
      ],
      [
       "order 6",
       "The derivative in the equation is the 8th one, so the order cannot be 6."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "The equation \\(\\left(\\frac{d^3y}{dx^3}\\right)^2+\\left(\\frac{d^2y}{dx^2}\\right)^5+y^7=y\\) is",
     "o": [
      [
       "degree 1",
       "Degree 1 would need the third derivative without a power; here it is squared."
      ],
      [
       "degree 5",
       "5 is the power of the second derivative, which is not the highest derivative."
      ],
      [
       "degree 2",
       "Correct. The degree is the exponent of the highest derivative. The highest derivative is the third one and its exponent is 2, so the degree is 2. (L1, Degree of DE's)"
      ],
      [
       "degree 3",
       "3 is the order of the equation (the third derivative), not its degree."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "The equation \\((x\\sin y)dx+(x+y\\cos x)dy=0\\) is",
     "o": [
      [
       "ODE",
       "Correct. It has only dx and dy: one independent variable and ordinary derivatives, so it is an ordinary differential equation, ODE. (L1, Types of DE's)"
      ],
      [
       "PDE",
       "A PDE needs partial derivatives with respect to two or more independent variables; there are none here."
      ],
      [
       "ODP",
       "ODP is not a type of equation: the letters of ODE were changed to look similar."
      ],
      [
       "OFD",
       "OFD is not a type of equation; the lecture has only the two types ODE and PDE."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "When the differential equation involves ordinary derivatives it is called",
     "o": [
      [
       "ODE",
       "Correct. A DE with ordinary derivatives is an ordinary differential equation, ODE. (L1, What is the Differential Equation?)"
      ],
      [
       "PDE",
       "PDE is the name when the equation has partial derivatives, not ordinary ones."
      ],
      [
       "1",
       "A number like 1 can be an order or a degree, but it is not the name of a type."
      ],
      [
       "5",
       "A number like 5 can be an order or a degree, but it is not the name of a type."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which of the following is a first-order differential equation?",
     "o": [
      [
       "\\(y''+y=0\\)",
       "The highest derivative is the second one, so this equation has order 2."
      ],
      [
       "\\(\\frac{dy}{dx}=xy\\)",
       "Correct. \\(\\frac{dy}{dx}=xy\\) contains a derivative, and the highest one is the first derivative, so the order is 1. (L1, Order of DE's)"
      ],
      [
       "\\(3x=0\\)",
       "There is no derivative at all, so this is an algebraic equation, not a DE."
      ],
      [
       "\\(y=2x\\)",
       "This is a function (a straight line); without a derivative it is not a DE."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The equation of \\(\\frac{d^5y}{dx^5}+y=0\\) is",
     "o": [
      [
       "order 2",
       "The derivative in the equation is the 5th one, so the order cannot be 2."
      ],
      [
       "order 5",
       "Correct. The order is the order of the highest derivative in the equation. Here it is \\(\\frac{d^5y}{dx^5}\\), so the order is 5. (L1, Order of DE's)"
      ],
      [
       "order 3",
       "The derivative in the equation is the 5th one, so the order cannot be 3."
      ],
      [
       "order 4",
       "The derivative in the equation is the 5th one, so the order cannot be 4."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "The equation \\((2x\\sin y)dx+(1+\\cos x)dy=0\\) is",
     "o": [
      [
       "ODE",
       "Correct. It has only dx and dy: one independent variable and ordinary derivatives, so it is an ordinary differential equation, ODE. (L1, Types of DE's)"
      ],
      [
       "PDE",
       "A PDE needs partial derivatives with respect to two or more independent variables; there are none here."
      ],
      [
       "ODP",
       "ODP is not a type of equation: the letters of ODE were changed to look similar."
      ],
      [
       "OFD",
       "OFD is not a type of equation; the lecture has only the two types ODE and PDE."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The equation \\(\\left(\\frac{d^4y}{dx^4}\\right)^2+\\left(\\frac{d^2y}{dx^2}\\right)^7+y^9=y\\) is",
     "o": [
      [
       "degree 1",
       "Degree 1 would need the fourth derivative without a power; here it is squared."
      ],
      [
       "degree 5",
       "No exponent 5 appears in the equation; the exponents are 2, 7 and 9."
      ],
      [
       "degree 2",
       "Correct. The highest derivative is the fourth one and its exponent is 2, so the degree is 2. The powers 7 and 9 do not count. (L1, Degree of DE's)"
      ],
      [
       "degree 3",
       "No exponent 3 appears; the exponent of the highest derivative is 2."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "The DE \\(\\left(\\frac{d^2y}{dx^2}\\right)^5+y=0\\) is order 2.",
     "o": [
      [
       "True",
       "Correct. The highest derivative is the second one, so the order is 2; the power 5 is the degree. (L1, Order of DE's)"
      ],
      [
       "False",
       "The 5 is the degree (the exponent), it does not change the order, which is 2."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The equation of \\(\\frac{d^4y}{dx^4}+y=0\\) is",
     "o": [
      [
       "order 4",
       "Correct. The order is the order of the highest derivative in the equation. Here it is \\(\\frac{d^4y}{dx^4}\\), so the order is 4. (L1, Order of DE's)"
      ],
      [
       "order 2",
       "The derivative in the equation is the 4th one, so the order cannot be 2."
      ],
      [
       "order 3",
       "The derivative in the equation is the 4th one, so the order cannot be 3."
      ],
      [
       "order 6",
       "The derivative in the equation is the 4th one, so the order cannot be 6."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "The equation of \\(\\frac{d^2y}{dx^2}+y=0\\) is",
     "o": [
      [
       "order 4",
       "The highest derivative here is the second one, so the order cannot be 4."
      ],
      [
       "order 2",
       "Correct. The order is the order of the highest derivative in the equation. Here it is \\(\\frac{d^2y}{dx^2}\\), so the order is 2. (L1, Order of DE's)"
      ],
      [
       "order 3",
       "The highest derivative here is the second one, so the order cannot be 3."
      ],
      [
       "order 6",
       "The highest derivative here is the second one, so the order cannot be 6."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 2,
   "title": "First Order DEs: Separable, Reducible to Separable, Homogeneous",
   "notes": [
    {
     "h": "First order DEs: the forms and which method to choose",
     "pts": [
      "A first order DE may appear in one of three forms: \\[\\frac{dy}{dx}=f(x,y)\\] \\[F\\left(x,y,\\frac{dy}{dx}\\right)=0\\] \\[M(x,y)dx+N(x,y)dy=0\\]",
      "They are the same equation written differently. From the third form: \\(\\frac{dy}{dx}=-\\frac{M}{N}\\).",
      "<b>This lecture has three methods</b>: (1) separable, (2) reducible to separable, (3) homogeneous. Methods 2 and 3 use a substitution u that turns the DE into a separable one. Lecture 3 adds exact, reducible to exact, linear and Bernoulli.",
      "<b>How to choose</b>: try to factor the right side into (x part)(y part) first. If you cannot, look for one repeated group \\(ax+by+c\\). If not, test whether everything can be written with \\(\\frac yx\\)."
     ],
     "table": [
      [
       "Method",
       "Shape",
       "First step"
      ],
      [
       "Separable",
       "\\(\\frac{dy}{dx}=g(x)\\,h(y)\\)",
       "y with dy, x with dx"
      ],
      [
       "Reducible to separable",
       "\\(\\frac{dy}{dx}=f(ax+by+c)\\)",
       "\\(u=ax+by+c\\)"
      ],
      [
       "Homogeneous",
       "\\(\\frac{dy}{dx}=f\\left(\\frac yx\\right)\\)",
       "\\(u=\\frac yx\\), so \\(y=ux\\)"
      ]
     ],
     "fig": [
      "la-method"
     ],
     "figAt": {
      "la-method": 3
     },
     "figH": {
      "la-method": "Which method? Ask three questions"
     }
    },
    {
     "h": "(1) Separable differential equations: the method",
     "pts": [
      "<b>Definition</b>: a separable DE can be expressed as the product of a function of x and a function of y: \\[\\frac{dy}{dx}=g(x)\\cdot h(y),\\qquad h(y)\\ne0\\]",
      "<b>Written as a quotient</b> (the first slide): \\[\\frac{dy}{dx}=\\frac{g(x)}{h(y)}\\ \\Rightarrow\\ \\int h(y)dy=\\int g(x)dx+c\\]",
      "<b>In the M, N form</b> it is separable when it becomes \\[a(x)b(y)dx+c(x)d(y)dy=0\\] Divide by \\(b(y)c(x)\\): \\[\\frac{a(x)}{c(x)}dx+\\frac{d(y)}{b(y)}dy=0\\]",
      "<b>Four steps</b>: (1) factor, (2) all y with dy on one side, all x with dx on the other, using multiplication and division only, (3) integrate both sides, one constant c is enough, (4) solve for y if it is easy, and use the condition if there is one.",
      "<b>Not separable</b>: \\(\\frac{dy}{dx}=x+y\\), because a sum cannot be written as (x part)(y part). But \\(\\frac{dy}{dx}=xy+x=x(y+1)\\) is separable."
     ]
    },
    {
     "h": "Lecture example: dy/dx = 2xy²",
     "pts": [
      "<b>Separate</b>: multiply both sides by dx and divide both sides by \\(y^2\\) (assume \\(y^2\\) is never zero). \\[\\frac{dy}{y^2}=2x\\,dx\\ \\Rightarrow\\ y^{-2}dy=2x\\,dx\\]",
      "<b>Integrate</b>: \\[\\int y^{-2}dy=\\int2x\\,dx\\] \\[-y^{-1}+C_1=x^2+C_2\\] \\[-\\frac1y=x^2+C\\] The two constants of integration are combined into one: \\(C=C_2-C_1\\).",
      "<b>Solve for y</b>: \\[y=-\\frac{1}{x^2+C}\\] This is exactly the right choice in the exam question.",
      "<b>Check</b>: \\(y'=\\frac{2x}{(x^2+C)^2}\\) and \\(2xy^2=\\frac{2x}{(x^2+C)^2}\\), the same.",
      "<b>Mistakes to avoid</b>: \\(\\int y^{-2}dy\\) is \\(-y^{-1}\\), not \\(\\ln y^2\\) and not \\(\\frac{y^{-3}}{-3}\\). Also put C <b>before</b> you turn the fraction over: \\(-\\frac1{x^2}+C\\) is wrong.",
      "<b>A lost solution</b> ‡: \\(y=0\\) also satisfies \\(y'=2xy^2\\), but dividing by \\(y^2\\) removes it. The course assumes \\(y\\ne0\\)."
     ],
     "fig": [
      "la-split",
      "la-cplace"
     ],
     "figAt": {
      "la-split": 3,
      "la-cplace": 4
     },
     "figH": {
      "la-split": "y to one side, x to the other",
      "la-cplace": "Where does the C go?"
     }
    },
    {
     "h": "Initial conditions and the initial-value problem (IVP)",
     "pts": [
      "In many physical problems we need the <b>particular solution</b> that satisfies a condition of the form \\(y(x_0)=y_0\\). This is called an <b>initial condition</b>.",
      "The problem of finding a solution of the DE that satisfies the initial condition is called an <b>initial-value problem (IVP)</b>. The solution that still has c in it is the general solution.",
      "<b>Lecture example</b>: solve \\(\\frac{dy}{dx}=e^{x+y-1},\\ y(0)=1\\). Split the power: \\[\\frac{dy}{dx}=e^xe^{y-1}\\] \\[\\int e^xdx=\\int e^{1-y}dy+c\\] \\[e^x=-e^{1-y}+c\\]",
      "<b>Use the condition</b>: put \\(x=0,\\ y=1\\): \\[1=-1+c\\ \\Rightarrow\\ c=2\\] \\[e^x+e^{1-y}-2=0\\]",
      "<b>Book example</b>: \\(\\sin x\\,dx+y\\,dy=0,\\ y(0)=1\\). This notation means \\(\\sin x+y\\frac{dy}{dx}=0\\). \\[\\int y\\,dy=\\int-\\sin x\\,dx\\] \\[\\frac{y^2}2=\\cos x+c_1\\] \\[y=\\sqrt{2\\cos x+c_2},\\quad c_2=2c_1\\] \\(y(0)=1\\): \\(1=2+c_2\\), so \\(c_2=-1\\) and \\(y=\\sqrt{2\\cos x-1}\\) on \\(\\left(-\\frac\\pi3,\\frac\\pi3\\right)\\), since we need \\(\\cos x\\ge\\frac12\\).",
      "<b>The same with limits</b> (book): start the integrals at the condition and no c is needed. \\[\\int_1^y y\\,dy=\\int_0^x-\\sin x\\,dx\\] \\[\\frac{y^2}2-\\frac12=\\cos x-1\\] The result is again \\(y=\\sqrt{2\\cos x-1}\\). We take +√ because \\(y(0)=1\\) is positive."
     ],
     "fig": [
      "la-ivp"
     ],
     "figAt": {
      "la-ivp": 3
     },
     "figH": {
      "la-ivp": "The condition picks one curve"
     }
    },
    {
     "h": "Implicit to explicit: tangent and sinh examples",
     "pts": [
      "<b>Lecture example</b>: \\(\\frac{dy}{dx}=2x(1+y^2)e^{x^2}\\). Separate: \\[\\frac{1}{1+y^2}dy=2x\\,e^{x^2}dx\\]",
      "For the right side let \\(u=x^2,\\ du=2x\\,dx\\), so \\(\\int2xe^{x^2}dx=\\int e^udu=e^u\\). Then \\[\\tan^{-1}y+C_1=e^{x^2}+C_2\\] \\[\\tan^{-1}y=e^{x^2}+C\\]",
      "Now y is an <b>implicit</b> function of x. Take the tangent of both sides to get y as an <b>explicit</b> function: \\[y=\\tan\\left(e^{x^2}+C\\right)\\] C stays <b>inside</b> the tangent.",
      "<b>Curve example</b>: the slide solves \\(\\frac{dy}{dx}=\\sqrt{1+y^2}\\) with \\(y=0\\) at \\(x=0\\): \\[\\int\\frac{dy}{\\sqrt{1+y^2}}=\\int dx+c\\] \\[\\sinh^{-1}y=x+c\\] \\(c=0\\), so \\(y=\\sinh x\\).",
      "<b>The wording of that slide is wrong</b> ‡: it says \"the slope m of a curve is 0 where the curve crosses the y-axis, and \\(\\frac{dy}{dx}=\\sqrt{1+y^2}\\); find m\". That slope is never less than 1, so it cannot be 0. The solution fits \\(\\frac{dm}{dx}=\\sqrt{1+m^2},\\ m(0)=0\\), which gives \\(m=\\sinh x\\)."
     ]
    },
    {
     "h": "Factor first, then separate",
     "pts": [
      "<b>Lecture example</b> (the section marked it VIP): \\[(x^2y+2x^2)\\frac{dy}{dx}=xy+2y+x+2\\] Factor the left side and group the right side: \\[x^2(y+2)\\frac{dy}{dx}=y(x+2)+(x+2)\\] \\[x^2(y+2)dy=(x+2)(y+1)dx\\]",
      "<b>Separate and split the fractions</b>: \\[\\frac{y+2}{y+1}dy=\\frac{x+2}{x^2}dx\\] \\[\\int\\left(1+\\frac1{y+1}\\right)dy=\\int\\left(\\frac1x+\\frac2{x^2}\\right)dx+c\\] \\[y+\\ln|y+1|=\\ln|x|-\\frac2x+c\\] Note \\(\\int2x^{-2}dx=-\\frac2x\\). (The slide writes ln without the absolute value.)",
      "<b>Book Example 1</b>: \\(2xy+6x+(x^2-4)y'=0\\) (the title line prints xy; the solution uses 2xy ‡). \\[(x^2-4)y'=-2x(y+3)\\] \\[\\frac{y'}{y+3}=-\\frac{2x}{x^2-4},\\quad x\\ne\\pm2\\] \\[\\ln|y+3|=-\\ln|x^2-4|+c\\] \\[(y+3)(x^2-4)=A\\] \\[y=\\frac{A}{x^2-4}-3\\]",
      "<b>From ln to a clean form</b>: \\(\\ln P+\\ln Q=c\\) gives \\(PQ=A\\), with the new constant \\(A=\\pm e^c\\). In the example \\(A=0\\) gives \\(y=-3\\), which is also a solution.",
      "<b>Book example with an implicit answer</b>: \\(y^4y'+y'+x^2+1=0\\). \\[(y^4+1)y'=-x^2-1\\] \\[\\frac{y^5}5+y=-\\frac{x^3}3-x+c\\] We cannot easily solve this for y, so leave it implicit."
     ],
     "fig": [
      "la-factor"
     ],
     "figAt": {
      "la-factor": 0
     },
     "figH": {
      "la-factor": "Four terms, one rectangle"
     }
    },
    {
     "h": "The integrals you need here",
     "pts": [
      "<b>Top is the derivative of the bottom</b>: \\(\\int\\frac{f'}{f}dx=\\ln|f|+c\\). Example from the exam: \\(\\int\\frac{2x}{x^2+4}dx=\\ln(x^2+4)+c\\).",
      "<b>Section hint</b>: \\(\\int u'u^ndx=\\frac{u^{n+1}}{n+1}+c,\\ n\\ne-1\\), and \\(\\int\\frac{dx}{x^2+a^2}=\\frac1a\\tan^{-1}\\frac xa+c\\).",
      "<b>By parts</b> (section): \\[\\int u\\,dv=uv-\\int v\\,du\\] Choose u by the order ILATE: inverse, ln, algebraic (x), trigonometric, exponential.",
      "<b>Partial fractions</b> (section): \\(\\frac{1}{y(1-y)}=\\frac Ay+\\frac B{1-y}\\), so \\(1=A(1-y)+By\\). Put \\(y=0\\): \\(A=1\\). Put \\(y=1\\): \\(B=1\\)."
     ],
     "table": [
      [
       "Integral",
       "Result (+ c)"
      ],
      [
       "\\(\\int y^n\\,dy,\\ n\\ne-1\\)",
       "\\(\\frac{y^{n+1}}{n+1}\\)"
      ],
      [
       "\\(\\int\\frac{dy}y\\)",
       "\\(\\ln|y|\\)"
      ],
      [
       "\\(\\int\\frac{dy}{1+y^2}\\)",
       "\\(\\tan^{-1}y\\)"
      ],
      [
       "\\(\\int\\frac{dy}{\\sqrt{1-y^2}}\\)",
       "\\(\\sin^{-1}y\\)"
      ],
      [
       "\\(\\int\\frac{dy}{\\sqrt{1+y^2}}\\)",
       "\\(\\sinh^{-1}y\\)"
      ],
      [
       "\\(\\int e^{-y}\\,dy\\)",
       "\\(-e^{-y}\\)"
      ],
      [
       "\\(\\int\\cot y\\,dy\\)",
       "\\(\\ln|\\sin y|\\)"
      ],
      [
       "\\(\\int\\tan y\\,dy\\)",
       "\\(-\\ln|\\cos y|\\)"
      ],
      [
       "\\(\\int\\ln x\\,dx\\)",
       "\\(x\\ln x-x\\)"
      ]
     ]
    },
    {
     "h": "Section examples: simple, by parts and partial fractions",
     "pts": [
      "(a) \\(y'=\\frac x{y^2}\\) such that \\(y(0)=3\\). \\[\\int y^2dy=\\int x\\,dx\\] \\[\\frac{y^3}3=\\frac{x^2}2+c\\] At \\(x=0,\\ y=3\\): \\(c=9\\), so \\(\\frac{y^3}3=\\frac{x^2}2+9\\).",
      "(b) \\(\\frac{dy}{dx}=\\frac{y^2+1}{x^2+4}\\). \\[\\int\\frac{dy}{y^2+1}=\\int\\frac{dx}{x^2+4}\\] \\[\\tan^{-1}y=\\frac12\\tan^{-1}\\frac x2+c\\] Here \\(a=2\\) because \\(4=2^2\\).",
      "(c) \\(x^2dy+y^2dx=0\\), so \\(x^2dy=-y^2dx\\). \\[\\int y^{-2}dy=-\\int x^{-2}dx\\] \\[-\\frac1y=\\frac1x+c\\]",
      "(d) \\(y'=\\frac{xy}{\\sqrt{x^2-4}}\\). \\[\\int\\frac{dy}y=\\frac12\\int2x(x^2-4)^{-1/2}dx\\] \\[\\ln|y|=\\frac12\\cdot\\frac{(x^2-4)^{1/2}}{1/2}+c\\] \\[\\ln|y|=\\sqrt{x^2-4}+c\\]",
      "(e) \\(x^5\\cos y\\,dy+x^2\\sin y\\,dx=0\\). \\[\\int\\frac{\\cos y}{\\sin y}dy=-\\int\\frac{x^2}{x^5}dx=-\\int x^{-3}dx\\] \\[\\ln|\\sin y|=\\frac1{2x^2}+c\\]",
      "(1) \\((1+x)dy-y\\,dx=0\\). \\[\\int\\frac{dy}y=\\int\\frac{dx}{1+x}\\] \\[\\ln|y|=\\ln|1+x|+c\\] which is \\(y=C(1+x)\\).",
      "(2) \\(\\frac{dy}{dx}+xy=y,\\ y(0)=1\\). First collect y: \\[\\frac{dy}{dx}=y-xy=y(1-x)\\] \\[\\ln|y|=x-\\frac{x^2}2+c\\] At \\(x=0,\\ y=1\\): \\(\\ln1=0\\), so \\(c=0\\) and \\(\\ln|y|=x-\\frac{x^2}2\\).",
      "(4) \\(\\frac{dy}{dx}+y=yxe^{x+2}\\). \\[\\frac{dy}{dx}=y(xe^{x+2}-1)\\] \\[\\int\\frac{dy}y=\\int(xe^{x+2}-1)dx\\] By parts, \\(u=x,\\ dv=e^{x+2}dx\\): \\[\\int xe^{x+2}dx=xe^{x+2}-e^{x+2}\\] \\[\\ln|y|=xe^{x+2}-e^{x+2}-x+c\\]",
      "(5) \\(\\frac{dy}{dx}=\\frac{1+\\ln x}{4y^3}\\). \\[\\int4y^3dy=\\int(1+\\ln x)dx\\] By parts, \\(u=\\ln x,\\ dv=dx\\): \\(\\int\\ln x\\,dx=x\\ln x-x\\). \\[y^4=x+x\\ln x-x+c\\] \\[y^4=x\\ln x+c\\]",
      "(6) \\(\\frac{dy}{dx}=y-y^2=y(1-y)\\). With \\(A=B=1\\): \\[\\int\\left(\\frac1y+\\frac1{1-y}\\right)dy=x+c\\] \\[\\ln|y|-\\ln|1-y|=x+c\\] The minus sign comes from the derivative of \\(1-y\\).",
      "(7) \\(\\frac{dy}{dx}=y^2-4=(y-2)(y+2)\\). \\[1=A(y+2)+B(y-2)\\] \\(y=2\\): \\(A=\\frac14\\). \\(y=-2\\): \\(B=-\\frac14\\). \\[\\frac14\\ln|y-2|-\\frac14\\ln|y+2|=x+c\\]"
     ]
    },
    {
     "h": "(2) DEs reducible to separable: u = ax + by + c",
     "pts": [
      "<b>This type takes the form</b> \\(\\frac{dy}{dx}=f(ax+by+c)\\). Put \\(u=ax+by+c\\); this transforms the DE into a separable one.",
      "<b>Steps</b>: (1) name u, (2) differentiate with respect to x: \\(\\frac{du}{dx}=a+b\\frac{dy}{dx}\\), (3) put \\(\\frac{dy}{dx}=f(u)\\), (4) separate u and x and integrate, (5) put \\(ax+by+c\\) back in place of u.",
      "<b>Lecture example 1</b>: \\(\\frac{dy}{dx}=(2x+y+7)^2\\). Let \\(u=2x+y+7\\). \\[\\frac{du}{dx}=2+\\frac{dy}{dx}=2+u^2\\] \\[\\int\\frac{du}{2+u^2}=\\int dx+c\\] \\[\\frac1{\\sqrt2}\\tan^{-1}\\frac u{\\sqrt2}=x+c\\] \\[\\frac1{\\sqrt2}\\tan^{-1}\\left(\\frac{2x+y+7}{\\sqrt2}\\right)=x+c\\]",
      "<b>Lecture example 2</b>: \\(\\frac{dy}{dx}=\\sin(x+y+1)\\). Let \\(u=x+y+1\\). \\[\\frac{du}{dx}=1+\\sin u\\] \\[\\int\\frac{du}{1+\\sin u}=\\int dx+c\\] Multiply top and bottom by \\(1-\\sin u\\): \\[\\int\\frac{1-\\sin u}{1-\\sin^2u}du=\\int\\left(\\sec^2u-\\frac{\\sin u}{\\cos^2u}\\right)du\\] \\[\\tan u-\\frac1{\\cos u}=x+c\\]",
      "<b>The slide's last line has a sign error</b> ‡: it writes \\(\\tan u+(\\cos u)^{-1}\\). The derivative of \\(\\frac1{\\cos u}\\) is \\(\\frac{\\sin u}{\\cos^2u}\\), so the sign must be minus: \\(\\tan u-\\sec u=x+c\\) with \\(u=x+y+1\\).",
      "<b>Another substitution</b> (book, \"Substitutions\"): \\(y''-2y'=5\\) has no y, so let \\(u=y'\\): \\(u'=5+2u\\), which is separable. \\[\\frac12\\ln|5+2u|=x+c\\ \\Rightarrow\\ u=-\\frac52+Ce^{2x}\\] Integrate \\(y'=u\\): \\[y=-\\frac52x+C_1e^{2x}+C_2\\] The book solves the u equation with an integrating factor (Lecture 3); the answer is the same."
     ],
     "fig": [
      "la-usub"
     ],
     "figAt": {
      "la-usub": 1
     },
     "figH": {
      "la-usub": "Build du/dx from a and b"
     }
    },
    {
     "h": "(3) Homogeneous DEs: u = y/x",
     "pts": [
      "<b>This type takes the form</b> \\(\\frac{dy}{dx}=f\\left(\\frac yx\\right)\\). The right hand side is a homogeneous function of degree zero. Put \\(u=\\frac yx\\); this transforms the DE into a separable one.",
      "<b>Homogeneous function of degree n</b> (book): \\(F(\\lambda x,\\lambda y)=\\lambda^nF(x,y)\\). For a polynomial: all of the terms have the same degree.",
      "<b>Two rules</b> (book): if F has degree n and G has degree k, then \\(\\frac FG\\) has degree \\(n-k\\). If F has degree 0, then F is a function of \\(\\frac yx\\) (proof: take \\(\\lambda=\\frac1x\\), then \\(F(x,y)=F(1,\\frac yx)\\)).",
      "<b>Quick test for</b> \\(M\\,dx+N\\,dy=0\\): if M and N are homogeneous of the same degree, the DE is homogeneous. Example: in \\(xy\\,dy+(x^2+xy-y^2)dx=0\\) every term has degree 2.",
      "<b>Writing with y/x</b> (book): divide top and bottom by the highest power of x. \\[\\frac{\\sqrt{5x^2+y^2}}x=\\sqrt{5+\\left(\\frac yx\\right)^2}\\ (x>0)\\] \\[\\frac{y^3+x^2y}{x^2y+x^3}=\\frac{(y/x)^3+(y/x)}{(y/x)+1}\\]",
      "<b>Steps</b>: (1) write \\(\\frac{dy}{dx}=f\\left(\\frac yx\\right)\\), (2) \\(y=ux\\), so by the product rule \\[\\frac{dy}{dx}=u+x\\frac{du}{dx}\\] (3) \\(x\\frac{du}{dx}=f(u)-u\\), (4) \\(\\int\\frac{du}{f(u)-u}=\\int\\frac{dx}x+c\\), (5) put \\(u=\\frac yx\\) back.",
      "<b>Do not mix the two meanings</b>: in Lecture 1 a <b>linear</b> DE is homogeneous when \\(f(x)=0\\). Here \"homogeneous\" means that the right side depends on \\(\\frac yx\\) only."
     ],
     "table": [
      [
       "Function (book examples)",
       "Homogeneous of degree"
      ],
      [
       "\\(3x^6+x^4y^2\\)",
       "6"
      ],
      [
       "\\(x\\sqrt{x^2+y^2}\\)",
       "2 (for a positive factor)"
      ],
      [
       "\\(\\sin\\frac yx\\)",
       "0"
      ],
      [
       "\\(\\frac1{x+y}\\)",
       "-1"
      ]
     ],
     "fig": [
      "la-rays"
     ],
     "figAt": {
      "la-rays": 0
     },
     "figH": {
      "la-rays": "One ray, one slope"
     }
    },
    {
     "h": "Homogeneous DEs: the solved examples",
     "pts": [
      "<b>Lecture example 1</b>: \\(x\\frac{dy}{dx}=y+xe^{y/x}\\). Divide by x: \\(\\frac{dy}{dx}=\\frac yx+e^{y/x}\\). Let \\(y=ux\\): \\[u+x\\frac{du}{dx}=u+e^u\\] \\[x\\frac{du}{dx}=e^u\\] \\[\\int e^{-u}du=\\int\\frac1xdx+c\\] \\[-e^{-u}=\\ln|x|+c\\] \\[-e^{-y/x}=\\ln|x|+c\\]",
      "<b>Lecture example 2</b>: \\(\\frac{dy}{dx}=\\frac{x+y}{x-y}=\\frac{1+\\frac yx}{1-\\frac yx}\\). \\[x\\frac{du}{dx}=\\frac{1+u}{1-u}-u\\] \\[x\\frac{du}{dx}=\\frac{1+u-u+u^2}{1-u}=\\frac{1+u^2}{1-u}\\] \\[\\int\\frac{1-u}{1+u^2}du=\\int\\frac1xdx+c\\] \\[\\tan^{-1}u-\\frac12\\ln(1+u^2)=\\ln|x|+c\\] with \\(u=\\frac yx\\).",
      "In example 2 the integral is split in two: \\(\\int\\frac{du}{1+u^2}=\\tan^{-1}u\\) and \\(\\int\\frac{u\\,du}{1+u^2}=\\frac12\\ln(1+u^2)\\).",
      "<b>Book Example 3</b>: \\(xy^2dy=(x^3+y^3)dx\\). With \\(y=vx,\\ dy=v\\,dx+x\\,dv\\): \\[xv^2x^2(v\\,dx+x\\,dv)=(x^3+v^3x^3)dx\\] \\[x^4v^2dv=x^3dx\\] \\[v^2dv=\\frac{dx}x\\] \\[\\frac{v^3}3=\\ln|x|+C=\\ln(Ax)\\] \\[y=x\\left(3\\ln(Ax)\\right)^{1/3}\\]",
      "<b>Slips on that book page</b> ‡: A has the <b>same</b> sign as x (the book says opposite), because \\(Ax\\) must be positive. And \\(y=0\\) is <b>not</b> a solution: it would need \\(0=x^3dx\\)."
     ]
    },
    {
     "h": "Sheet 3 solved: separable and IVP questions",
     "pts": [
      "<b>1(i)</b> \\((y+1)^2dy=yx\\,dx,\\ y(0)=\\pi\\). Divide by y and expand: \\[\\int\\left(y+2+\\frac1y\\right)dy=\\int x\\,dx\\] \\[\\frac{y^2}2+2y+\\ln|y|=\\frac{x^2}2+c\\] At \\(x=0,\\ y=\\pi\\): \\[c=\\frac{\\pi^2}2+2\\pi+\\ln\\pi\\]",
      "<b>1(ii)</b> \\(y\\frac{dx}{dy}+x=\\frac1{x^2},\\ y(0)=0\\). \\[y\\frac{dx}{dy}=\\frac{1-x^3}{x^2}\\] \\[\\int\\frac{x^2dx}{1-x^3}=\\int\\frac{dy}y\\] \\[-\\frac13\\ln|1-x^3|=\\ln|y|+c\\] \\[y^3(1-x^3)=C\\] The condition gives \\(C=0\\), so only \\(y=0\\) is left. The printed condition is degenerate (also \\(\\frac1{x^2}\\) does not exist at \\(x=0\\)) ‡; the useful part is the general solution.",
      "<b>2(i)</b> \\((1+e^x)\\frac{dy}{dx}+ye^x=0\\). \\[\\int\\frac{dy}y=-\\int\\frac{e^x}{1+e^x}dx\\] \\[\\ln|y|=-\\ln(1+e^x)+c\\] \\[y(1+e^x)=C\\]",
      "<b>2(ii)</b> \\((1+x^2)dx+2x\\sin y\\,dy=0\\). Divide by x: \\[\\int\\left(\\frac1x+x\\right)dx=-\\int2\\sin y\\,dy\\] \\[\\ln|x|+\\frac{x^2}2=2\\cos y+C\\]"
     ]
    },
    {
     "h": "Sheet 3 solved: substitution and homogeneous questions",
     "pts": [
      "<b>2(iii)</b> \\(\\frac{dy}{dx}-\\sin(x+y)=0\\). \\(u=x+y\\), \\(\\frac{du}{dx}=1+\\sin u\\), the same integral as the lecture: \\(\\tan u-\\sec u=x+C\\).",
      "<b>2(iv)</b> \\(\\frac{dy}{dx}=\\tan^2(x+y+5)\\). \\(u=x+y+5\\): \\[\\frac{du}{dx}=1+\\tan^2u=\\sec^2u\\] \\[\\int\\cos^2u\\,du=\\int dx\\] \\[\\frac u2+\\frac{\\sin2u}4=x+C\\] using \\(\\cos^2u=\\frac{1+\\cos2u}2\\).",
      "<b>2(v)</b> \\(\\frac{dy}{dx}=9-\\sqrt{x-2y+5}\\). \\(u=x-2y+5\\): \\[\\frac{du}{dx}=1-2(9-\\sqrt u)=2\\sqrt u-17\\] Let \\(s=\\sqrt u,\\ du=2s\\,ds\\): \\[\\int\\frac{2s\\,ds}{2s-17}=\\int\\left(1+\\frac{17}{2s-17}\\right)ds\\] \\[\\sqrt u+\\frac{17}2\\ln|2\\sqrt u-17|=x+C\\]",
      "<b>2(vi)</b> \\(\\frac{dy}{dx}=(2x+3y+5)^2\\). \\(u=2x+3y+5\\): \\[\\frac{du}{dx}=2+3u^2\\] \\[\\frac1{\\sqrt6}\\tan^{-1}\\left(\\frac{\\sqrt6\\,u}2\\right)=x+C\\]",
      "<b>2(vii)</b> \\(x\\,dy=\\left(y+x\\cot\\frac yx\\right)dx\\). \\(\\frac{dy}{dx}=u+\\cot u\\): \\[x\\frac{du}{dx}=\\cot u\\ \\Rightarrow\\ \\int\\tan u\\,du=\\int\\frac{dx}x\\] \\[-\\ln|\\cos u|=\\ln|x|+c\\] \\[x\\cos\\frac yx=C\\]",
      "<b>2(viii)</b> \\(xy\\,dy+(x^2+xy-y^2)dx=0\\). \\[\\frac{dy}{dx}=\\frac{y^2-xy-x^2}{xy}=u-1-\\frac1u\\] \\[x\\frac{du}{dx}=-\\frac{u+1}u\\] \\[\\int\\left(1-\\frac1{u+1}\\right)du=-\\int\\frac{dx}x\\] \\[\\frac yx-\\ln\\left|1+\\frac yx\\right|+\\ln|x|=C\\]",
      "<b>2(xi)</b> \\((2xy+x^2)dy=(3y^2+2xy)dx\\). \\[\\frac{dy}{dx}=\\frac{3u^2+2u}{2u+1}\\] \\[x\\frac{du}{dx}=\\frac{u^2+u}{2u+1}\\] \\[\\int\\frac{2u+1}{u^2+u}du=\\int\\frac{dx}x\\] \\(u^2+u=Cx\\), and multiplying by \\(x^2\\): \\[y^2+xy=Cx^3\\]",
      "<b>1(iii) and 2(xiv)</b> \\(y^2\\frac{dx}{dy}+x^2=xy,\\ y(1)=1\\) (also solved in the section). The derivative is \\(\\frac{dx}{dy}\\), so take \\(u=\\frac xy,\\ x=uy\\): \\[\\frac{dx}{dy}=\\frac xy-\\left(\\frac xy\\right)^2\\] \\[u+y\\frac{du}{dy}=u-u^2\\] \\[-\\int\\frac{du}{u^2}=\\int\\frac{dy}y\\] \\[\\frac1u+c=\\ln|y|,\\quad \\frac yx+c=\\ln|y|\\] At \\(x=1,\\ y=1\\): \\(c=-1\\), so \\(y=x(\\ln|y|+1)\\)."
     ]
    },
    {
     "h": "Practice list: separable exercises of the slides, with answers",
     "pts": [
      "These exercises are printed at the end of the Lecture 3 slides under \"Solve\", without answers. They all separate. The answers here are ours, checked by substitution.",
      "Example, first row: \\(2x(y+1)dx=y\\,dy\\) gives \\[2x\\,dx=\\frac y{y+1}dy=\\left(1-\\frac1{y+1}\\right)dy\\]",
      "For \\(\\tan^2y\\,y'+\\sin^3x=0\\) use \\(\\tan^2y=\\sec^2y-1\\) and \\(\\sin^3x=\\sin x(1-\\cos^2x)\\).",
      "<b>IVP in the list</b>: \\((2xy+2x)dx-dy=0,\\ y(0)=0\\). \\(\\frac{dy}{y+1}=2x\\,dx\\), so \\(\\ln|y+1|=x^2+c\\), \\(c=0\\), and \\(y=e^{x^2}-1\\).",
      "Two prints to read with care ‡: the second equation has no \"= 0\" on the slide, and \\(y'=(s+y)\\cot x\\) has a letter s, a constant (it may be a misprint of 5)."
     ],
     "table": [
      [
       "Equation",
       "Solution"
      ],
      [
       "\\(2x(y+1)dx-y\\,dy=0\\)",
       "\\(x^2=y-\\ln|y+1|+C\\)"
      ],
      [
       "\\(\\sin x\\sin y\\,dx+\\cos x\\cos y\\,dy=0\\)",
       "\\(\\sin y=C\\cos x\\)"
      ],
      [
       "\\(ye^{2x}dx=(4+e^{2x})dy\\)",
       "\\(y^2=C(4+e^{2x})\\)"
      ],
      [
       "\\(x\\cos y\\,dx+\\tan y\\,dy=0\\)",
       "\\(\\frac{x^2}2+\\sec y=C\\)"
      ],
      [
       "\\(\\tan^2y\\,y'+\\sin^3x=0\\)",
       "\\(\\tan y-y-\\cos x+\\frac{\\cos^3x}3=C\\)"
      ],
      [
       "\\(y'=1+y^2\\)",
       "\\(y=\\tan(x+C)\\)"
      ],
      [
       "\\(y'=(s+y)\\cot x\\)",
       "\\(s+y=C\\sin x\\)"
      ],
      [
       "\\(\\frac{dx}{4(1+x^2)}-2dy=0\\)",
       "\\(y=\\frac18\\tan^{-1}x+C\\)"
      ],
      [
       "\\(y'=e^{y-x}\\)",
       "\\(e^{-y}=e^{-x}+C\\)"
      ],
      [
       "\\(2x(1+y^2)dx+dy=0\\)",
       "\\(\\tan^{-1}y=C-x^2\\)"
      ],
      [
       "\\(\\sqrt{1-y^2}dx-x\\sqrt{x^2-1}\\,dy=0\\)",
       "\\(\\sin^{-1}y=\\sec^{-1}x+C\\) (x &gt; 1)"
      ],
      [
       "\\((2xy+2x)dx-dy=0,\\ y(0)=0\\)",
       "\\(y=e^{x^2}-1\\)"
      ]
     ]
    }
   ],
   "cards": [
    [
     "The three forms of a first order DE",
     "\\(\\frac{dy}{dx}=f(x,y)\\); \\(F(x,y,\\frac{dy}{dx})=0\\); \\(M(x,y)dx+N(x,y)dy=0\\)."
    ],
    [
     "Separable DE",
     "A DE that can be expressed as the product of a function of x and a function of y: \\(\\frac{dy}{dx}=g(x)\\cdot h(y)\\), \\(h(y)\\ne0\\)."
    ],
    [
     "The steps for a separable DE",
     "Factor; put all y with dy and all x with dx; integrate both sides with one constant c; use the condition if there is one."
    ],
    [
     "Solution of dy/dx = 2xy²",
     "\\(-\\frac1y=x^2+C\\), so \\(y=-\\frac1{x^2+C}\\)."
    ],
    [
     "Initial condition",
     "A condition of the form \\(y(x_0)=y_0\\). It picks one particular solution."
    ],
    [
     "Initial-value problem (IVP)",
     "The problem of finding a solution of the DE that satisfies the initial condition."
    ],
    [
     "Solution of dy/dx = e^(x+y-1), y(0) = 1",
     "\\(e^x+e^{1-y}-2=0\\)."
    ],
    [
     "\\(\\int\\frac{f'(x)}{f(x)}dx\\)",
     "\\(\\ln|f(x)|+c\\)"
    ],
    [
     "\\(\\int\\frac{dx}{x^2+a^2}\\)",
     "\\(\\frac1a\\tan^{-1}\\frac xa+c\\)"
    ],
    [
     "Integration by parts",
     "\\(\\int u\\,dv=uv-\\int v\\,du\\). Choose u by ILATE: inverse, ln, algebraic, trigonometric, exponential."
    ],
    [
     "Partial fractions of \\(\\frac1{y(1-y)}\\)",
     "\\(\\frac1y+\\frac1{1-y}\\), and the integral is \\(\\ln|y|-\\ln|1-y|\\)."
    ],
    [
     "DE reducible to separable: form and substitution",
     "Form \\(\\frac{dy}{dx}=f(ax+by+c)\\). Put \\(u=ax+by+c\\)."
    ],
    [
     "If \\(u=ax+by+c\\), then \\(\\frac{du}{dx}\\) =",
     "\\(a+b\\frac{dy}{dx}=a+b\\,f(u)\\)"
    ],
    [
     "Homogeneous DE of first order: form and substitution",
     "Form \\(\\frac{dy}{dx}=f\\left(\\frac yx\\right)\\). Put \\(u=\\frac yx\\), so \\(y=ux\\)."
    ],
    [
     "If \\(y=ux\\), then \\(\\frac{dy}{dx}\\) =",
     "\\(u+x\\frac{du}{dx}\\) (product rule)"
    ],
    [
     "Homogeneous function of degree n",
     "\\(F(\\lambda x,\\lambda y)=\\lambda^nF(x,y)\\). For a polynomial, all the terms have the same degree."
    ],
    [
     "Quick test: when is \\(M\\,dx+N\\,dy=0\\) homogeneous?",
     "When M and N are homogeneous functions of the same degree."
    ],
    [
     "Solution of \\(x\\frac{dy}{dx}=y+xe^{y/x}\\)",
     "\\(-e^{-y/x}=\\ln|x|+c\\)"
    ],
    [
     "\\(\\int\\frac{du}{1+\\sin u}\\)",
     "\\(\\tan u-\\sec u+c\\) (multiply top and bottom by \\(1-\\sin u\\))"
    ],
    [
     "Homogeneous: Lecture 1 meaning and Lecture 2 meaning",
     "Lecture 1: a linear DE with \\(f(x)=0\\). Lecture 2: a first order DE whose right side is a function of \\(\\frac yx\\)."
    ]
   ],
   "qa": [
    [
     "Solve the IVP: \\((y+1)^2dy=yx\\,dx,\\ y(0)=\\pi\\).",
     "Divide by y: \\(\\frac{y^2+2y+1}ydy=x\\,dx\\). Integrate \\(\\int\\left(y+2+\\frac1y\\right)dy=\\int x\\,dx\\): \\[\\frac{y^2}2+2y+\\ln|y|=\\frac{x^2}2+c\\] At \\(x=0,\\ y=\\pi\\): \\(c=\\frac{\\pi^2}2+2\\pi+\\ln\\pi\\). So \\[\\frac{y^2}2+2y+\\ln y=\\frac{x^2}2+\\frac{\\pi^2}2+2\\pi+\\ln\\pi\\]",
     "Sheet 3"
    ],
    [
     "Solve the DE: \\(\\frac{dy}{dx}=\\tan^2(x+y+5)\\).",
     "Let \\(u=x+y+5\\), so \\(\\frac{du}{dx}=1+\\frac{dy}{dx}=1+\\tan^2u=\\sec^2u\\). Separate: \\(\\cos^2u\\,du=dx\\). Use \\(\\cos^2u=\\frac{1+\\cos2u}2\\): \\[\\frac u2+\\frac{\\sin2u}4=x+C\\] with \\(u=x+y+5\\).",
     "Sheet 3"
    ],
    [
     "Solve the DE: \\(\\frac{dy}{dx}=9-\\sqrt{x-2y+5}\\).",
     "Let \\(u=x-2y+5\\): \\(\\frac{du}{dx}=1-2(9-\\sqrt u)=2\\sqrt u-17\\). So \\(\\int\\frac{du}{2\\sqrt u-17}=x+C\\). Let \\(s=\\sqrt u,\\ du=2s\\,ds\\): \\(\\int\\frac{2s}{2s-17}ds=\\int\\left(1+\\frac{17}{2s-17}\\right)ds=s+\\frac{17}2\\ln|2s-17|\\). \\[\\sqrt u+\\frac{17}2\\ln|2\\sqrt u-17|=x+C\\] with \\(u=x-2y+5\\).",
     "Sheet 3"
    ],
    [
     "Solve the DE: \\(xy\\,dy+(x^2+xy-y^2)dx=0\\).",
     "Every term has degree 2, so the DE is homogeneous. \\(\\frac{dy}{dx}=\\frac{y^2-xy-x^2}{xy}=u-1-\\frac1u\\) with \\(u=\\frac yx\\). Then \\(x\\frac{du}{dx}=-1-\\frac1u=-\\frac{u+1}u\\). Separate: \\(\\frac u{u+1}du=-\\frac{dx}x\\), that is \\(\\left(1-\\frac1{u+1}\\right)du=-\\frac{dx}x\\). \\[\\frac yx-\\ln\\left|1+\\frac yx\\right|+\\ln|x|=C\\]",
     "Sheet 3"
    ],
    [
     "Find the solution of the IVP: \\(y\\frac{dx}{dy}+x=\\frac1{x^2},\\ y(0)=0\\).",
     "\\(y\\frac{dx}{dy}=\\frac1{x^2}-x=\\frac{1-x^3}{x^2}\\), so \\(\\frac{x^2dx}{1-x^3}=\\frac{dy}y\\). Integrate: \\(-\\frac13\\ln|1-x^3|=\\ln|y|+c\\), which gives the general solution \\[y^3(1-x^3)=C\\] Put \\(x=0,\\ y=0\\): \\(C=0\\), so only \\(y=0\\) satisfies the condition. The printed condition is degenerate, and \\(\\frac1{x^2}\\) is not defined at \\(x=0\\) ‡, so show the general solution clearly.",
     "Sheet 3"
    ],
    [
     "Solve the DE \\(\\frac{dy}{dx}=\\sin(x+y+1)\\).",
     "Let \\(u=x+y+1\\), then \\(\\frac{du}{dx}=1+\\sin u\\) and \\(\\int\\frac{du}{1+\\sin u}=x+c\\). Multiply top and bottom by \\(1-\\sin u\\): \\(\\frac{1-\\sin u}{\\cos^2u}=\\sec^2u-\\frac{\\sin u}{\\cos^2u}\\). \\[\\tan(x+y+1)-\\sec(x+y+1)=x+c\\] The slide prints a plus before the second term; the minus is correct ‡.",
     "Lecture example"
    ],
    [
     "Solve the DE \\(\\frac{dy}{dx}=\\frac{x+y}{x-y}\\).",
     "Divide top and bottom by x: \\(\\frac{1+u}{1-u}\\) with \\(u=\\frac yx\\). \\(u+x\\frac{du}{dx}=\\frac{1+u}{1-u}\\), so \\(x\\frac{du}{dx}=\\frac{1+u^2}{1-u}\\). \\[\\int\\frac{1-u}{1+u^2}du=\\int\\frac{dx}x\\] \\[\\tan^{-1}\\frac yx-\\frac12\\ln\\left(1+\\frac{y^2}{x^2}\\right)=\\ln|x|+c\\]",
     "Lecture example"
    ],
    [
     "What is an initial condition, and what is an initial-value problem?",
     "An initial condition is a condition of the form \\(y(x_0)=y_0\\) that the particular solution must satisfy. The problem of finding a solution of the DE that satisfies the initial condition is called an initial-value problem (IVP). Example: \\(\\frac{dy}{dx}=e^{x+y-1},\\ y(0)=1\\)."
    ],
    [
     "How do you know that \\((2xy+x^2)dy=(3y^2+2xy)dx\\) is homogeneous? Write the separable DE in u and x.",
     "All the terms \\(2xy,\\ x^2,\\ 3y^2,\\ 2xy\\) have degree 2. Divide by \\(x^2\\): \\(\\frac{dy}{dx}=\\frac{3u^2+2u}{2u+1}\\) with \\(u=\\frac yx\\). Then \\(x\\frac{du}{dx}=\\frac{3u^2+2u}{2u+1}-u=\\frac{u^2+u}{2u+1}\\), so \\(\\frac{2u+1}{u^2+u}du=\\frac{dx}x\\). The solution is \\(y^2+xy=Cx^3\\)."
    ]
   ],
   "quiz": [
    {
     "q": "Solve: \\((1+e^x)\\frac{dy}{dx}+ye^x=0\\)",
     "o": [
      [
       "\\(y=C(1+e^x)\\)",
       "The minus sign was lost when \\(ye^x\\) moved to the right side; this solves \\((1+e^x)y'=ye^x\\)."
      ],
      [
       "\\(y(1+e^x)=C\\)",
       "Correct. \\(\\frac{dy}y=-\\frac{e^x}{1+e^x}dx\\) gives \\(\\ln|y|=-\\ln(1+e^x)+c\\). The two ln terms combine into a product."
      ],
      [
       "\\(y+\\ln(1+e^x)=C\\)",
       "The left side must be \\(\\frac{dy}y\\), whose integral is \\(\\ln|y|\\), not y."
      ],
      [
       "\\(y=Ce^{-x}(1+e^x)\\)",
       "Put \\(y=C(e^{-x}+1)\\) in the DE: \\(-C(1+e^x)e^{-x}+C(1+e^x)\\) is not 0 for every x."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "Solve: \\((1+x^2)dx+2x\\sin y\\,dy=0\\)",
     "o": [
      [
       "\\(\\ln|x|+\\frac{x^2}2=-2\\cos y+C\\)",
       "The integral of \\(-2\\sin y\\) is \\(+2\\cos y\\); one minus sign was forgotten."
      ],
      [
       "\\(x+\\frac{x^3}3=2\\cos y+C\\)",
       "\\(1+x^2\\) was integrated without dividing by the x that multiplies dy."
      ],
      [
       "\\(\\ln|x|+\\frac{x^2}2=2\\sin y+C\\)",
       "The integral of \\(\\sin y\\) is \\(-\\cos y\\), not \\(\\sin y\\); the function was only copied."
      ],
      [
       "\\(\\ln|x|+\\frac{x^2}2=2\\cos y+C\\)",
       "Correct. Divide by x: \\(\\left(\\frac1x+x\\right)dx=-2\\sin y\\,dy\\), then integrate both sides."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "Solve: \\(x\\,dy=\\left(y+x\\cot\\frac yx\\right)dx\\)",
     "o": [
      [
       "\\(x\\cos\\frac yx=C\\)",
       "Correct. \\(x\\frac{du}{dx}=\\cot u\\), so \\(-\\ln|\\cos u|=\\ln|x|+c\\), which gives \\(x\\cos u=C\\). Then put u back."
      ],
      [
       "\\(\\cos\\frac yx=Cx\\)",
       "The minus sign in \\(\\int\\tan u\\,du=-\\ln|\\cos u|\\) was forgotten. That puts x on the wrong side."
      ],
      [
       "\\(\\sin\\frac yx=Cx\\)",
       "\\(\\frac1{\\cot u}\\) is \\(\\tan u\\), but here \\(\\cot u\\) was integrated instead of \\(\\tan u\\)."
      ],
      [
       "\\(x\\sin\\frac yx=C\\)",
       "\\(\\int\\tan u\\,du\\) is \\(-\\ln|\\cos u|\\); the sine belongs to \\(\\int\\cot u\\,du\\). The two were mixed up here."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "Solve: \\((2xy+x^2)dy=(3y^2+2xy)dx\\)",
     "o": [
      [
       "\\(y^2+xy=Cx\\)",
       "\\(u^2+u=Cx\\) is right, but multiplying by \\(x^2\\) must act on the right side too."
      ],
      [
       "\\(y^2+xy=C\\)",
       "This drops the \\(\\ln|x|\\) of \\(\\int\\frac{dx}x\\); the right side of the integration was lost."
      ],
      [
       "\\(y^2+xy=Cx^3\\)",
       "Correct. \\(\\frac{2u+1}{u^2+u}du=\\frac{dx}x\\) gives \\(u^2+u=Cx\\); multiply by \\(x^2\\). Both sides are multiplied."
      ],
      [
       "\\(x(y^2+xy)=C\\)",
       "This means \\(u^2+u=\\frac C{x^3}\\), but integrating \\(\\frac{dx}x\\) once gives \\(u^2+u=Cx\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "For \\(\\frac{dy}{dx}=(2x+3y+5)^2\\) put \\(u=2x+3y+5\\). The separable DE is",
     "o": [
      [
       "\\(\\frac{du}{dx}=2+u^2\\)",
       "The coefficient 3 of y was forgotten: \\(\\frac{du}{dx}=2+3\\frac{dy}{dx}\\)."
      ],
      [
       "\\(\\frac{du}{dx}=2+3u^2\\)",
       "Correct. \\(\\frac{du}{dx}=2+3\\frac{dy}{dx}\\) and \\(\\frac{dy}{dx}=u^2\\). The coefficient of y multiplies the derivative."
      ],
      [
       "\\(\\frac{du}{dx}=5+3u^2\\)",
       "The derivative of 2x is 2, and the constant 5 disappears when we differentiate."
      ],
      [
       "\\(\\frac{du}{dx}=u^2\\)",
       "\\(u^2\\) is \\(\\frac{dy}{dx}\\), not \\(\\frac{du}{dx}\\); u must be differentiated first."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "Solve: \\(\\frac{dy}{dx}-\\sin(x+y)=0\\), with \\(u=x+y\\)",
     "o": [
      [
       "\\(\\tan u+\\sec u=x+C\\)",
       "This is the sign slip of the lecture slide: its derivative is \\(\\frac1{1-\\sin u}\\), not \\(\\frac1{1+\\sin u}\\)."
      ],
      [
       "\\(-\\cos u=x+C\\)",
       "\\(\\sin u\\) was integrated directly; the DE for u is \\(\\frac{du}{dx}=1+\\sin u\\)."
      ],
      [
       "\\(\\ln|1+\\sin u|=x+C\\)",
       "This needs \\(\\cos u\\) on top; the top of \\(\\frac1{1+\\sin u}\\) is 1, not the derivative of the bottom."
      ],
      [
       "\\(\\tan u-\\sec u=x+C\\)",
       "Correct. \\(\\int\\frac{du}{1+\\sin u}=\\int\\left(\\sec^2u-\\sec u\\tan u\\right)du\\). Each part has a known integral."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "Find the solution of the IVP: \\(y^2\\frac{dx}{dy}+x^2=xy,\\ y(1)=1\\)",
     "o": [
      [
       "\\(y=x(\\ln|y|+1)\\)",
       "Correct. With \\(u=\\frac xy\\): \\(\\frac yx+c=\\ln|y|\\), and the condition gives \\(c=-1\\)."
      ],
      [
       "\\(y=x(\\ln|y|-1)\\)",
       "At \\(x=1,\\ y=1\\) this gives \\(1=-1\\), so the sign of the constant is wrong."
      ],
      [
       "\\(y=x\\ln|y|\\)",
       "The constant was left out; at \\(x=1,\\ y=1\\) this gives \\(1=0\\)."
      ],
      [
       "\\(x=y(\\ln|y|+1)\\)",
       "This comes from \\(u=\\ln|y|+C\\), but \\(\\int-\\frac{du}{u^2}\\) is \\(\\frac1u\\), so \\(\\frac yx\\) appears, not \\(\\frac xy\\)."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "Solve the IVP \\(\\frac{dy}{dx}=e^{x+y-1},\\ y(0)=1\\)",
     "o": [
      [
       "\\(e^x-e^{1-y}=0\\)",
       "\\(\\int e^{1-y}dy=-e^{1-y}\\); without this minus sign the constant comes out 0."
      ],
      [
       "\\(e^x+e^{1-y}=0\\)",
       "The constant was dropped. At \\(x=0,\\ y=1\\) the left side is 2, not 0."
      ],
      [
       "\\(e^x+e^{1-y}-2=0\\)",
       "Correct. \\(e^x=-e^{1-y}+c\\), and \\(1=-1+c\\) gives \\(c=2\\). Then move everything to the left side."
      ],
      [
       "\\(e^x+e^{y-1}-2=0\\)",
       "After separating, y goes with \\(\\frac1{e^{y-1}}=e^{1-y}\\); the sign of the exponent was not changed."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "Solve \\(\\frac{dy}{dx}=2x(1+y^2)e^{x^2}\\)",
     "o": [
      [
       "\\(y=\\tan\\left(e^{x^2}\\right)+C\\)",
       "C is added before the tangent is taken, so it must stay inside the tangent."
      ],
      [
       "\\(y=\\tan\\left(e^{x^2}+C\\right)\\)",
       "Correct. \\(\\tan^{-1}y=e^{x^2}+C\\), then take the tangent of both sides."
      ],
      [
       "\\(y=\\tan\\left(x^2e^{x^2}+C\\right)\\)",
       "2x and \\(e^{x^2}\\) cannot be integrated separately; with \\(u=x^2\\) the integral is \\(e^{x^2}\\)."
      ],
      [
       "\\(\\ln(1+y^2)=e^{x^2}+C\\)",
       "\\(\\int\\frac{dy}{1+y^2}\\) is \\(\\tan^{-1}y\\); the ln needs 2y on top. The two formulas were mixed up."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Solve \\(y'=e^{y-x}\\)",
     "o": [
      [
       "\\(e^y=-e^{-x}+C\\)",
       "\\(e^y\\) was put with dy as a multiplier; dividing gives \\(e^{-y}dy\\)."
      ],
      [
       "\\(e^{-y}=-e^{-x}+C\\)",
       "Only one of the two integrals got its minus sign; both sides have one, so they cancel."
      ],
      [
       "\\(y=x+C\\)",
       "Then \\(y'=1\\) but \\(e^{y-x}=e^C\\), which is 1 only when \\(C=0\\), so this is not the general solution."
      ],
      [
       "\\(e^{-y}=e^{-x}+C\\)",
       "Correct. \\(e^{-y}dy=e^{-x}dx\\) gives \\(-e^{-y}=-e^{-x}+c\\), then multiply by −1."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "Solve \\((2xy+2x)dx-dy=0,\\ y(0)=0\\)",
     "o": [
      [
       "\\(y=e^{x^2}-1\\)",
       "Correct. \\(\\frac{dy}{y+1}=2x\\,dx\\), so \\(y+1=Ce^{x^2}\\), and \\(y(0)=0\\) gives \\(C=1\\). The bracket 2xy + 2x was factored first."
      ],
      [
       "\\(y=e^{x^2}\\)",
       "The +1 of \\(\\ln|y+1|\\) was forgotten; also at \\(x=0\\) this gives 1, not 0."
      ],
      [
       "\\(y=x^2e^{x^2}\\)",
       "It passes the condition, but its derivative \\(2x(1+x^2)e^{x^2}\\) is not \\(2x(x^2e^{x^2}+1)\\)."
      ],
      [
       "\\(y=1-e^{x^2}\\)",
       "Its derivative is \\(-2xe^{x^2}\\), while \\(2x(y+1)=2x(2-e^{x^2})\\); the sign is wrong."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Which of these DEs is separable?",
     "o": [
      [
       "\\(\\frac{dy}{dx}=x+y\\)",
       "A sum cannot be written as (function of x)(function of y); it needs \\(u=x+y\\)."
      ],
      [
       "\\(\\frac{dy}{dx}=\\sin(xy)\\)",
       "x and y are multiplied inside the sine, and a sine of a product does not split into two factors."
      ],
      [
       "\\(\\frac{dy}{dx}=xy-3x+2y-6\\)",
       "Correct. Group: \\(x(y-3)+2(y-3)=(x+2)(y-3)\\), an x part times a y part."
      ],
      [
       "\\(\\frac{dy}{dx}=\\frac{x+y}{x}\\)",
       "This is \\(1+\\frac yx\\), a homogeneous DE; it separates only after \\(u=\\frac yx\\)."
      ]
     ],
     "a": 2
    },
    {
     "q": "Solve \\(\\frac{dy}{dx}=x^2y^3\\).",
     "o": [
      [
       "\\(-\\frac1{4y^4}=\\frac{x^3}3+c\\)",
       "\\(\\int y^{-3}dy\\) adds 1 to the power: \\(-3+1=-2\\), not −4. Here 1 was subtracted, as in differentiation."
      ],
      [
       "\\(-\\frac1{2y^2}=\\frac{x^3}3+c\\)",
       "Correct. \\(\\int y^{-3}dy=\\frac{y^{-2}}{-2}\\) and \\(\\int x^2dx=\\frac{x^3}3\\). The variables were separated by dividing by the y part."
      ],
      [
       "\\(\\frac{y^4}4=\\frac{x^3}3+c\\)",
       "\\(y^3\\) was multiplied with dy; it must go to the other side as a division: \\(\\frac{dy}{y^3}\\)."
      ],
      [
       "\\(\\ln|y^3|=\\frac{x^3}3+c\\)",
       "The ln is only for \\(\\frac1y\\) (or derivative over function), not for \\(\\frac1{y^3}\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Solve \\(\\frac{dy}{dx}=\\frac{1+y^2}{x^2+9}\\).",
     "o": [
      [
       "\\(\\tan^{-1}y=\\tan^{-1}\\frac x3+c\\)",
       "The factor \\(\\frac1a=\\frac13\\) in front of the inverse tangent was forgotten."
      ],
      [
       "\\(\\tan^{-1}y=\\frac19\\tan^{-1}\\frac x9+c\\)",
       "\\(a^2=9\\), so \\(a=3\\); the 9 was used instead of its root."
      ],
      [
       "\\(\\tan^{-1}y=\\ln(x^2+9)+c\\)",
       "The ln needs 2x on top. With a constant on top the integral is an inverse tangent."
      ],
      [
       "\\(\\tan^{-1}y=\\frac13\\tan^{-1}\\frac x3+c\\)",
       "Correct. \\(\\int\\frac{dx}{x^2+a^2}=\\frac1a\\tan^{-1}\\frac xa\\) with \\(a=3\\). The left side is the same formula with a = 1."
      ]
     ],
     "a": 3
    },
    {
     "q": "If \\(y=ux\\), where u is a function of x, then \\(\\frac{dy}{dx}\\) equals",
     "o": [
      [
       "\\(u+x\\frac{du}{dx}\\)",
       "Correct. This is the product rule: the derivative of x is 1, and u also depends on x."
      ],
      [
       "\\(x\\frac{du}{dx}\\)",
       "The first part of the product rule, \\(u\\cdot1\\), is missing."
      ],
      [
       "\\(u\\)",
       "This treats u as a constant, but u changes with x."
      ],
      [
       "\\(\\frac{1}{x}\\frac{du}{dx}\\)",
       "Nothing is divided here; y is the product of u and x, so the product rule applies."
      ]
     ],
     "a": 0
    },
    {
     "q": "The function \\(F(x,y)=\\frac{x^3+y^3}{xy^2}\\) is homogeneous of degree",
     "o": [
      [
       "3",
       "The top has degree 3, but the degree of the bottom must be subtracted."
      ],
      [
       "1",
       "The bottom \\(xy^2\\) has degree \\(1+2=3\\), not 2. Add the exponents of x and y in one term."
      ],
      [
       "0",
       "Correct. \\(3-3=0\\), so F is a function of \\(\\frac yx\\) and \\(y=ux\\) works."
      ],
      [
       "6",
       "Degrees are subtracted in a quotient; adding 3 and 3 is for a product."
      ]
     ],
     "a": 2
    },
    {
     "q": "For \\(\\frac{dy}{dx}=(x-y+3)^2\\) put \\(u=x-y+3\\). The separable DE is",
     "o": [
      [
       "\\(\\frac{du}{dx}=1+u^2\\)",
       "The coefficient of y is −1, so \\(\\frac{dy}{dx}\\) is subtracted, not added."
      ],
      [
       "\\(\\frac{du}{dx}=1-u^2\\)",
       "Correct. \\(\\frac{du}{dx}=1-\\frac{dy}{dx}\\) and \\(\\frac{dy}{dx}=u^2\\). The minus comes from −y in u."
      ],
      [
       "\\(\\frac{du}{dx}=u^2-1\\)",
       "The two signs were exchanged: the 1 comes from x and is positive, \\(u^2\\) comes from −y."
      ],
      [
       "\\(\\frac{du}{dx}=3-u^2\\)",
       "The derivative of the constant 3 is 0; the number that stays is the coefficient of x, which is 1."
      ]
     ],
     "a": 1
    },
    {
     "q": "The solution of first order ODE by using separable differential equations if \\(\\frac{dy}{dx}=2xy^2\\) is",
     "o": [
      [
       "\\(y=-\\frac1{x^2+c}\\)",
       "Correct. \\(y^{-2}dy=2x\\,dx\\) gives \\(-\\frac1y=x^2+c\\), so \\(y=-\\frac1{x^2+c}\\). (L2, Separable Differential Equations, example)"
      ],
      [
       "\\(y=x^2+1\\)",
       "Its derivative is \\(2x\\), but the DE needs \\(2x(x^2+1)^2\\)."
      ],
      [
       "\\(y=x\\)",
       "Its derivative is 1, but the right side of the DE would become \\(2x^3\\)."
      ],
      [
       "\\(y=2x\\)",
       "Its derivative is 2, but the right side of the DE would become \\(8x^3\\)."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    }
   ]
  },
  {
   "n": 3,
   "title": "First Order DEs: Exact, Integrating Factors, Linear, Bernoulli",
   "notes": [
    {
     "h": "Which method? Look at the form first",
     "pts": [
      "This lecture finishes the seven types of first order DE. Lecture 2 gave (1) separable, (2) reducible to separable, (3) homogeneous. Here: <b>(4) exact, (5) reducible to exact, (6) linear, (7) Bernoulli</b> (reducible to linear).",
      "The table shows the form of each type and what to do. In the exact types, M is always the part multiplied by <b>dx</b> and N the part multiplied by <b>dy</b>, whichever is written first.",
      "One equation can fit several types. For example \\(\\frac{dy}{dx}-\\frac yx=1\\) is linear and also homogeneous. Any correct method gives the same solution."
     ],
     "table": [
      [
       "Type",
       "Form",
       "What to do"
      ],
      [
       "(4) Exact",
       "\\(M\\,dx+N\\,dy=0\\), \\(\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}\\)",
       "find \\(f\\) with \\(f_x=M,\\ f_y=N\\); answer \\(f=c\\)"
      ],
      [
       "(5) Reducible to exact",
       "\\(M\\,dx+N\\,dy=0\\), \\(\\frac{\\partial M}{\\partial y}\\ne\\frac{\\partial N}{\\partial x}\\)",
       "multiply by an integrating factor \\(\\mu\\), then as (4)"
      ],
      [
       "(6) Linear",
       "\\(\\frac{dy}{dx}+p(x)y=q(x)\\)",
       "\\(\\mu=e^{\\int p\\,dx}\\), then \\(\\mu y=\\int\\mu q\\,dx+c\\)"
      ],
      [
       "(7) Bernoulli",
       "\\(\\frac{dy}{dx}+p(x)y=q(x)y^n\\)",
       "\\(u=y^{1-n}\\) makes it linear in u"
      ]
     ],
     "fig": [
      "la-which"
     ],
     "figAt": {
      "la-which": 2
     },
     "figH": {
      "la-which": "Which method? Go down the ladder"
     }
    },
    {
     "h": "Why the test for exactness works",
     "pts": [
      "Let \\(u=u(x,y)=c\\) be a solution. Its total differential is zero: \\[du=\\frac{\\partial u}{\\partial x}dx+\\frac{\\partial u}{\\partial y}dy=0\\]",
      "Compare with \\(M\\,dx+N\\,dy=0\\): \\[\\frac{\\partial u}{\\partial x}=M,\\qquad\\frac{\\partial u}{\\partial y}=N\\]",
      "Differentiate once more, M with respect to y and N with respect to x: \\[\\frac{\\partial M}{\\partial y}=\\frac{\\partial^2u}{\\partial y\\,\\partial x}\\] \\[\\frac{\\partial N}{\\partial x}=\\frac{\\partial^2u}{\\partial x\\,\\partial y}\\]",
      "The two mixed second derivatives are equal, so \\[\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}\\] This is the condition the exams ask for word by word. The false version exchanges the letters: \\(\\frac{\\partial M}{\\partial x}=\\frac{\\partial N}{\\partial y}\\).",
      "<b>Book wording</b>: an expression \\(F(x,y)dx+G(x,y)dy\\) is a (first-order) <b>differential form</b>. It is <b>exact</b> if there is a function \\(g(x,y)\\) with \\(dg=F\\,dx+G\\,dy\\). Then the solution of the exact DE is \\(g=C\\).",
      "<b>Book theorem</b>: if F and G are continuously differentiable throughout a simply connected region, then \\(F\\,dx+G\\,dy\\) is exact <b>if and only if</b> \\(\\frac{\\partial G}{\\partial x}=\\frac{\\partial F}{\\partial y}\\). So the test works in both directions: equal means exact, different means not exact."
     ]
    },
    {
     "h": "(4) Exact differential equations: the solution steps",
     "pts": [
      "<b>Form</b>: \\(M(x,y)dx+N(x,y)dy=0\\) such that \\(\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}\\). The solution function takes the form \\(f(x,y)=c\\).",
      "<b>Step 1, test</b>: for \\(\\frac{\\partial M}{\\partial y}\\) treat x as a constant; for \\(\\frac{\\partial N}{\\partial x}\\) treat y as a constant. If they are equal, the DE is exact.",
      "<b>Step 2, integrate M with respect to x</b>. The constant of integration may contain y, so it is a function \\(h(y)\\): \\[f(x,y)=\\int M\\,dx+h(y)\\]",
      "<b>Step 3, compare</b>: differentiate this f with respect to y and put \\(f_y=N\\). You get \\(h'(y)\\); integrate it to get \\(h(y)\\). Check: \\(h'(y)\\) must have no x in it.",
      "<b>Step 4</b>: write the solution \\(f(x,y)=c\\).",
      "<b>The other way round is also right</b>: integrate N with respect to y, add \\(g(x)\\), then use \\(f_x=M\\). Choose the easier integral. \\[f(x,y)=\\int N\\,dy+g(x)\\]",
      "<b>The section's short way</b>: find \\(u_1=\\int M\\,dx\\) and \\(u_2=\\int N\\,dy\\). The solution is the union \\(u_1\\cup u_2=c\\): write every term that appears, and a term that appears in both <b>only once</b>.",
      "‡ The slides box the answer as \\(f(x,y)=\\dots+c\\). That is the function f; the <b>solution</b> of the DE is the equation \\(f(x,y)=c\\), as the slide itself says in the rule. Write \\(\\dots=c\\) in the exam."
     ],
     "fig": [
      "la-exact"
     ],
     "figAt": {
      "la-exact": 1
     },
     "figH": {
      "la-exact": "The test: the letters cross over"
     }
    },
    {
     "h": "Exact, example 1: the exam favourite",
     "pts": [
      "<b>Solve</b> \\((2y^2x-3)dx+(2yx^2+7)dy=0\\). It came in the Midterm 2023/2024 and in the Finals 2022/2023 and 2023/2024.",
      "<b>Test</b>: \\(M=2y^2x-3\\), \\(N=2yx^2+7\\). \\[\\frac{\\partial M}{\\partial y}=4yx=\\frac{\\partial N}{\\partial x}\\] The DE is exact.",
      "<b>Integrate M</b> with respect to x: \\[f=\\int(2y^2x-3)dx+h(y)\\] \\[f=y^2x^2-3x+h(y)\\]",
      "<b>Compare \\(f_y\\) with N</b>: \\[2yx^2+h'(y)=2yx^2+7\\] \\[h'(y)=7,\\qquad h(y)=7y\\]",
      "<b>Solution</b>: \\[x^2y^2-3x+7y=c\\] Check by differentiating: \\(f_x=2xy^2-3=M\\) and \\(f_y=2x^2y+7=N\\)."
     ],
     "fig": [
      "la-buildf"
     ],
     "figAt": {
      "la-buildf": 4
     },
     "figH": {
      "la-buildf": "Build f piece by piece, three ways"
     }
    },
    {
     "h": "More exact examples: lecture, section and book",
     "pts": [
      "<b>Lecture example 2, integrating N</b>: \\((y^3-y^2\\sin x-x)dx+(3xy^2+2y\\cos x)dy=0\\). \\[\\frac{\\partial M}{\\partial y}=3y^2-2y\\sin x=\\frac{\\partial N}{\\partial x}\\] \\[f=\\int(3xy^2+2y\\cos x)dy+g(x)\\] \\[f=xy^3+y^2\\cos x+g(x)\\]",
      "Now \\(f_x=M\\): \\[y^3-y^2\\sin x+g'(x)=y^3-y^2\\sin x-x\\] \\[g'(x)=-x,\\qquad g(x)=-\\tfrac12x^2\\] \\[xy^3+y^2\\cos x-\\tfrac12x^2=c\\]",
      "<b>Section 1</b>: \\((4x^3y-15x^2-y)dx+(x^4+3y^2-x)dy=0\\). Both derivatives are \\(4x^3-1\\): exact. \\[\\int M\\,dx=x^4y-5x^3-xy\\] \\[\\int N\\,dy=x^4y+y^3-xy\\] The terms \\(x^4y\\) and \\(-xy\\) are in both; take them once: \\[x^4y-xy-5x^3+y^3=c\\]",
      "<b>Section 2</b>: \\(e^ydx+(2y+xe^y)dy=0\\). Both derivatives are \\(e^y\\). \\(u_1=xe^y\\), \\(u_2=y^2+xe^y\\), so \\[y^2+xe^y=c\\]",
      "<b>Section 3</b>: \\((x+y^2\\sin x-y^3)dx+(-3xy^2-2y\\cos x)dy=0\\). Both derivatives are \\(2y\\sin x-3y^2\\). \\[\\frac{x^2}2-y^2\\cos x-xy^3=c\\] It is lecture example 2 with every sign changed, so it is the same solution.",
      "<b>Book example</b>: \\((3x^2y^2+x^2)dx+(2x^3y+y^2)dy=0\\). Both derivatives are \\(6x^2y\\). \\(g=x^3y^2+\\frac{x^3}3+h(y)\\), \\(h'(y)=y^2\\), so \\[x^3y^2+\\frac{x^3}3+\\frac{y^3}3=D\\]",
      "<b>Book example with a condition</b>: \\((3x^2+2xy^2)dx+2x^2y\\,dy=0\\), \\(y(2)=-3\\). The solution is \\(x^3+x^2y^2=C\\); put x = 2, y = -3: \\(8+4\\cdot9=44\\). So \\(x^3+x^2y^2=44\\) and, since y is negative at x = 2, \\[y=-\\frac{\\sqrt{44-x^3}}{x}\\] ‡ The book prints \\(x^2\\) in the denominator; it must be x: at x = 2 it gives \\(-\\frac{6}{2}=-3\\).",
      "<b>Book remark</b>: separable equations are a special case of exact ones. \\(f(y)y'=g(x)\\) is \\(-g(x)dx+f(y)dy=0\\), and \\[\\frac{\\partial}{\\partial x}f(y)=0=\\frac{\\partial}{\\partial y}(-g(x))\\]",
      "<b>Book figure 2.1 and Example 3</b>: another way to find g is to integrate along a path of two straight pieces, first up from \\((x_0,y_0)\\) to \\((x_0,y)\\), then across to \\((x,y)\\). For the last example: \\[\\int_{-3}^{y}2\\cdot2^2y\\,dy+\\int_2^x(3x^2+2xy^2)dx=0\\] gives again \\(x^3+x^2y^2=44\\). (‡ The book prints 4 as the upper limit of the first integral; it is y.)"
     ],
     "fig": [
      "la-excurves"
     ],
     "figAt": {
      "la-excurves": 6
     },
     "figH": {
      "la-excurves": "f = c is a family: find the curve through (2, −3)"
     }
    },
    {
     "h": "The seven slide exercises on exact DEs, solved",
     "pts": [
      "All seven are exact. The middle column is the common value of \\(\\frac{\\partial M}{\\partial y}\\) and \\(\\frac{\\partial N}{\\partial x}\\).",
      "One in full: \\(2xy\\,dx+(x^2+3y^2)dy=0\\). \\(f=\\int2xy\\,dx=x^2y+h(y)\\). Then \\(x^2+h'(y)=x^2+3y^2\\), \\(h(y)=y^3\\), and \\(x^2y+y^3=c\\).",
      "In the first and the fourth, \\(xy^{-1}\\) means \\(\\frac xy\\), and \\(\\int\\frac xy\\,dy=x\\ln y\\)."
     ],
     "table": [
      [
       "Equation",
       "\\(M_y=N_x\\)",
       "Solution"
      ],
      [
       "\\(\\ln y\\,dx+xy^{-1}dy=0\\)",
       "\\(\\frac1y\\)",
       "\\(x\\ln y=c\\)"
      ],
      [
       "\\(3x^2\\sin y\\,dx+x^3\\cos y\\,dy=0\\)",
       "\\(3x^2\\cos y\\)",
       "\\(x^3\\sin y=c\\)"
      ],
      [
       "\\(e^ydx+xe^ydy=0\\)",
       "\\(e^y\\)",
       "\\(xe^y=c\\)"
      ],
      [
       "\\(e^x\\ln y\\,dx+e^xy^{-1}dy=0\\)",
       "\\(\\frac{e^x}y\\)",
       "\\(e^x\\ln y=c\\)"
      ],
      [
       "\\(2xy\\,dx+(x^2+3y^2)dy=0\\)",
       "\\(2x\\)",
       "\\(x^2y+y^3=c\\)"
      ],
      [
       "\\(2xy\\,dx+(x^2+\\cos y)dy=0\\)",
       "\\(2x\\)",
       "\\(x^2y+\\sin y=c\\)"
      ],
      [
       "\\(2xy^3dx+(3x^2y^2+\\cos y)dy=0\\)",
       "\\(6xy^2\\)",
       "\\(x^2y^3+\\sin y=c\\)"
      ]
     ]
    },
    {
     "h": "(5) DEs reducible to exact: the integrating factor",
     "pts": [
      "<b>Form</b>: \\(M\\,dx+N\\,dy=0\\) such that \\(\\frac{\\partial M}{\\partial y}\\ne\\frac{\\partial N}{\\partial x}\\). Sometimes there exists a suitable function \\(\\mu\\), called an <b>integrating factor</b>, such that \\[\\mu M\\,dx+\\mu N\\,dy=0\\] is an exact DE.",
      "<b>Case (I), \\(\\mu\\) depends on x</b>: divide the difference by <b>N</b>. If the result contains x only, \\[\\frac1N\\left(\\frac{\\partial M}{\\partial y}-\\frac{\\partial N}{\\partial x}\\right)=A(x)\\] \\[\\mu(x)=e^{\\int A(x)dx}\\]",
      "<b>Case (II), \\(\\mu\\) depends on y</b>: divide the difference by <b>M</b>. If the result contains y only, \\[\\frac1M\\left(\\frac{\\partial M}{\\partial y}-\\frac{\\partial N}{\\partial x}\\right)=B(y)\\] \\[\\mu(y)=e^{-\\int B(y)dy}\\] Do not lose the <b>minus</b> in case (II).",
      "<b>Why (book)</b>: \\(\\mu M\\,dx+\\mu N\\,dy=0\\) is exact if \\[\\mu_xN+\\mu N_x=\\mu_yM+\\mu M_y\\] If \\(\\mu\\) has x only, \\(\\mu_y=0\\) and \\(\\frac{\\mu'}{\\mu}=\\frac{M_y-N_x}{N}\\). If \\(\\mu\\) has y only, \\(\\mu_x=0\\) and \\(\\frac{\\mu'}{\\mu}=-\\frac{M_y-N_x}{M}\\): that is where the minus comes from.",
      "<b>Order of work</b>: (1) test, not exact; (2) compute the difference \\(M_y-N_x\\); (3) try dividing by N, then by M, until one variable is left; (4) find \\(\\mu\\); (5) multiply the <b>whole</b> equation by \\(\\mu\\); (6) test again, then solve as an exact DE.",
      "Useful when finding \\(\\mu\\): \\(e^{\\ln a}=a\\) and \\(e^{k\\ln a}=a^k\\). So \\(e^{-2\\ln x}=x^{-2}\\), never \\(-2x\\). No constant of integration is needed in \\(\\mu\\)."
     ]
    },
    {
     "h": "Integrating factor: the two lecture examples",
     "pts": [
      "<b>Example A</b>: \\((y^2+xy+y)dx+(x^2+3xy+2x)dy=0\\). \\[\\frac{\\partial M}{\\partial y}=2y+x+1\\] \\[\\frac{\\partial N}{\\partial x}=2x+3y+2\\] Not exact (the Midterm 2023/2024 asked only for this check).",
      "The difference is \\(-(x+y+1)\\) and \\(M=y(y+x+1)\\), so divide by M: \\[\\frac{-(x+y+1)}{y(x+y+1)}=-\\frac1y=B(y)\\] \\[\\mu=e^{\\int\\frac1ydy}=e^{\\ln y}=y\\]",
      "Multiply by y: \\[(y^3+xy^2+y^2)dx+(x^2y+3xy^2+2xy)dy=0\\] Now \\(M_y=3y^2+2xy+2y=N_x\\). \\[f=xy^3+\\tfrac12x^2y^2+xy^2+h(y)\\] \\(f_y\\) already equals \\(\\mu N\\), so \\(h'(y)=0\\) and \\[xy^3+\\tfrac12x^2y^2+xy^2=c\\]",
      "<b>Example B</b>: \\((\\cos^2x\\sin x)dy+(y\\cos^3x-1)dx=0\\). Here dy is written first: \\(M=y\\cos^3x-1\\), \\(N=\\cos^2x\\sin x\\). \\[\\frac{\\partial M}{\\partial y}=\\cos^3x\\] \\[\\frac{\\partial N}{\\partial x}=\\cos^3x-2\\cos x\\sin^2x\\] Not exact (also a check in the Midterm 2023/2024).",
      "Divide the difference by N: \\[\\frac{2\\cos x\\sin^2x}{\\cos^2x\\sin x}=\\frac{2\\sin x}{\\cos x}=A(x)\\] \\[\\mu=e^{2\\int\\frac{\\sin x}{\\cos x}dx}=e^{-2\\ln|\\cos x|}\\] \\[\\mu=\\frac1{\\cos^2x}=\\sec^2x\\]",
      "Multiply by \\(\\sec^2x\\): \\[\\sin x\\,dy+(y\\cos x-\\sec^2x)dx=0\\] \\[f=\\int\\sin x\\,dy+g(x)=y\\sin x+g(x)\\] \\[y\\cos x+g'(x)=y\\cos x-\\sec^2x\\] \\[g'(x)=-\\sec^2x,\\quad g(x)=-\\tan x\\] \\[y\\sin x-\\tan x=c\\]"
     ],
     "fig": [
      "la-intfactor"
     ],
     "figAt": {
      "la-intfactor": 5
     },
     "figH": {
      "la-intfactor": "One factor turns it into an exact equation"
     }
    },
    {
     "h": "Book: recognise a common exact form",
     "pts": [
      "The book says there is in general <b>no algorithm</b> for finding integrating factors, but it helps to recognise the common exact forms in the table.",
      "<b>Book Example 1</b>: \\(\\frac y{x^2}+1+\\frac{y'}x=0\\), that is \\((\\frac y{x^2}+1)dx+\\frac1xdy=0\\). \\(M_y=\\frac1{x^2}\\), \\(N_x=-\\frac1{x^2}\\): not exact. Multiply by \\(x^2\\): \\[(y+x^2)dx+x\\,dy=0\\] \\[d\\left(xy+\\tfrac{x^3}3\\right)=0\\] \\[xy+\\frac{x^3}3=c,\\qquad y=\\frac cx-\\frac{x^2}3\\] ‡ The book prints \\(\\frac{x^3}3\\) in the last line; dividing by x leaves \\(\\frac{x^2}3\\).",
      "<b>Book Example 2</b>: \\((x^2y^2+y)dx+(2x^3y-x)dy=0\\). Group it, then divide by \\(x^2\\): \\[y^2dx+2xy\\,dy+\\frac{y\\,dx-x\\,dy}{x^2}=0\\] \\[d(xy^2)-d\\left(\\frac yx\\right)=0\\] \\[xy^2-\\frac yx=c,\\quad x\\ne0\\] ‡ The book prints a plus before \\(\\frac yx\\); the minus is right. \\(y=0\\) is also a solution.",
      "<b>Book Example 3</b>: \\(y\\,dx-x\\,dy-(x^2+y^2)dx=0\\). Divide by \\(x^2+y^2\\): \\[\\frac{y\\,dx-x\\,dy}{x^2+y^2}-dx=0\\] \\[-\\tan^{-1}\\frac yx-x=c\\] \\[y=x\\tan(D-x),\\quad D=-c\\]",
      "<b>Book Example 4</b>: \\((x-yx^2)dy+y\\,dx=0\\). Here \\(y\\,dx+x\\,dy=d(xy)\\). Divide by \\((xy)^2\\) so the last term has y only: \\[\\frac{y\\,dx+x\\,dy}{x^2y^2}-\\frac1ydy=0\\] \\[-\\frac1{xy}-\\ln|y|=c\\] \\(y=0\\) is also a solution.",
      "<b>Book proposition behind Example 4</b>: if \\(\\omega=dg\\) is exact, then \\(P(g)\\,\\omega\\) is exact for any function P. So \\(d(xy)\\) may be multiplied by any function of xy and stays exact."
     ],
     "table": [
      [
       "Expression",
       "Exact differential"
      ],
      [
       "\\(x\\,dy+y\\,dx\\)",
       "\\(d(xy)\\)"
      ],
      [
       "\\(\\frac{x\\,dy-y\\,dx}{x^2}\\)",
       "\\(d\\left(\\frac yx\\right)\\)"
      ],
      [
       "\\(\\frac{x\\,dx+y\\,dy}{x^2+y^2}\\)",
       "\\(d\\left(\\frac{\\ln(x^2+y^2)}2\\right)\\)"
      ],
      [
       "\\(\\frac{x\\,dy-y\\,dx}{x^2+y^2}\\)",
       "\\(d\\left(\\tan^{-1}\\frac yx\\right)\\)"
      ],
      [
       "\\(x^{a-1}y^{b-1}(ay\\,dx+bx\\,dy)\\)",
       "\\(d(x^ay^b)\\)"
      ]
     ]
    },
    {
     "h": "(6) Linear first order DEs",
     "pts": [
      "<b>Form</b>: \\[\\frac{dy}{dx}+p(x)y=q(x)\\] The coefficient of \\(\\frac{dy}{dx}\\) must be <b>1</b>. If it is not, divide the whole equation by it first, then read p and q <b>with their signs</b>.",
      "<b>Step 1</b>: the integrating factor \\[\\mu(x)=e^{\\int p(x)dx}\\]",
      "<b>Step 2</b>: the solution \\[y(x)=\\frac1{\\mu(x)}\\left(\\int\\mu(x)q(x)dx+c\\right)\\] The same thing: \\(\\mu y=\\int\\mu q\\,dx+c\\). The constant c is inside the bracket, so it is divided by \\(\\mu\\) too.",
      "<b>Why (book)</b>: write \\((p\\,y-q)dx+dy=0\\), so \\(M=py-q\\), \\(N=1\\). Then \\(\\frac{M_y-N_x}N=p(x)\\), which is case (I), and \\(\\mu=e^{\\int p\\,dx}\\). After multiplying, the left side is \\(\\frac d{dx}(\\mu y)\\).",
      "<b>Lecture example</b>: \\(\\cos x\\frac{dy}{dx}+y\\sin x=1\\). Divide by \\(\\cos x\\): \\[\\frac{dy}{dx}+y\\frac{\\sin x}{\\cos x}=\\frac1{\\cos x}\\] \\[p=\\frac{\\sin x}{\\cos x},\\qquad q=\\frac1{\\cos x}\\]",
      "\\[\\mu=e^{\\int\\frac{\\sin x}{\\cos x}dx}=e^{-\\ln\\cos x}=\\frac1{\\cos x}=\\sec x\\] \\[y=\\frac1{\\sec x}\\left(\\int\\sec x\\,\\frac1{\\cos x}dx+c\\right)\\] \\[y\\sec x=\\tan x+c\\] because \\(\\int\\sec^2x\\,dx=\\tan x\\)."
     ],
     "fig": [
      "la-linode"
     ],
     "figAt": {
      "la-linode": 5
     },
     "figH": {
      "la-linode": "A linear equation in five steps"
     }
    },
    {
     "h": "Linear DEs: the book examples",
     "pts": [
      "<b>Book Example 1</b>: \\(y'-\\frac1xy=x^3\\), \\(x>0\\). \\(p=-\\frac1x\\), so \\(\\mu=e^{-\\ln x}=\\frac1x\\). \\[\\frac yx=\\int\\frac1x\\,x^3dx=\\int x^2dx=\\frac{x^3}3+C\\] \\[y=\\frac{x^4}3+Cx\\] ‡ The book's last line prints \\(\\frac{x^3}3+Cx\\); multiplying \\(\\frac{x^3}3\\) by x gives \\(\\frac{x^4}3\\).",
      "<b>Book Example 2</b>: \\(xy'+2y=4x^2\\). First divide by x: \\(y'+\\frac2xy=4x\\). \\(\\mu=e^{2\\ln x}=x^2\\). \\[x^2y=\\int4x^3dx=x^4+C\\] \\[y=x^2+\\frac C{x^2},\\quad x\\ne0\\]",
      "<b>Book Example 3, linear with x as a function of y</b>: \\(e^{-y}dy+dx+2x\\,dy=0\\). Divide by dy: \\[\\frac{dx}{dy}+2x=-e^{-y}\\] Now \\(\\mu=e^{\\int2\\,dy}=e^{2y}\\): \\[xe^{2y}=\\int-e^{y}dy=-e^y+C\\]",
      "Tip: if the equation is not linear in y (y inside \\(e^{-y}\\), \\(y^2\\) and so on), check whether it is linear in <b>x</b>: \\(\\frac{dx}{dy}+p(y)x=q(y)\\).",
      "<b>Book, a substitution that makes a DE linear</b>: \\(y''-2y'=5\\) has no y. Let \\(u=y'\\): \\(u'-2u=5\\), \\(\\mu=e^{-2x}\\). \\[ue^{-2x}=-\\tfrac52e^{-2x}+C\\] \\[u=-\\tfrac52+Ce^{2x}\\] Integrate once more: \\[y=-\\tfrac52x+C_1e^{2x}+C_2\\]"
     ]
    },
    {
     "h": "(7) Bernoulli DEs (reducible to linear)",
     "pts": [
      "<b>Form</b>: \\[\\frac{dy}{dx}+p(x)y=q(x)y^n\\] It is the linear form with an extra \\(y^n\\) on the right. For n = 0 or n = 1 it is already linear ‡.",
      "<b>Substitution</b>: \\(u=y^{1-n}\\) turns it into a linear DE in u: \\[\\frac{du}{dx}+(1-n)p(x)u=(1-n)q(x)\\] Both p <b>and</b> q are multiplied by \\((1-n)\\).",
      "<b>Why (book)</b>: \\(\\frac{du}{dx}=(1-n)y^{-n}\\frac{dy}{dx}\\). Divide the DE by \\(y^n\\): \\[y^{-n}\\frac{dy}{dx}+p\\,y^{1-n}=q\\] \\[\\frac1{1-n}\\frac{du}{dx}+p\\,u=q\\] Multiply by \\((1-n)\\).",
      "<b>Lecture example</b>: \\(x\\frac{dy}{dx}=4y+x^2\\sqrt y\\). Divide by x and arrange: \\[\\frac{dy}{dx}-\\frac4xy=x\\,y^{1/2}\\] \\(p=-\\frac4x\\), \\(q=x\\), \\(n=\\frac12\\), so \\(u=y^{1/2}\\) and \\(1-n=\\frac12\\): \\[\\frac{du}{dx}-\\frac2xu=\\frac12x\\]",
      "Solve the linear DE: \\[\\mu=e^{\\int-\\frac2xdx}=e^{-2\\ln x}=\\frac1{x^2}\\] \\[u=x^2\\left(\\int\\frac1{x^2}\\cdot\\frac12x\\,dx+c\\right)\\] \\[u=x^2\\left(\\tfrac12\\ln x+c\\right)\\] The slide stops at u. Back to y: \\[\\sqrt y=x^2\\left(\\tfrac12\\ln x+c\\right)\\] \\[y=x^4\\left(\\tfrac12\\ln x+c\\right)^2\\]",
      "<b>Book example</b>: \\(y'+xy=xy^3\\). \\(n=3\\), \\(z=y^{-2}\\), \\(1-n=-2\\): \\[z'-2xz=-2x\\] \\[\\mu=e^{-\\int2x\\,dx}=e^{-x^2}\\] \\[e^{-x^2}z=e^{-x^2}+C\\] \\[z=1+Ce^{x^2},\\quad y=\\pm\\frac1{\\sqrt{1+Ce^{x^2}}}\\] ‡ The book prints \\(z'-2xy\\); it is \\(2xz\\).",
      "Dividing by \\(y^n\\) assumes \\(y\\ne0\\). The book adds that \\(y=0\\) is one more solution of \\(y'+xy=xy^3\\)."
     ],
     "fig": [
      "la-bernoulli"
     ],
     "figAt": {
      "la-bernoulli": 5
     },
     "figH": {
      "la-bernoulli": "Bernoulli: watch the power of y disappear"
     }
    },
    {
     "h": "Sheets 2 and 3 solved: the exact, linear and integrating factor questions",
     "pts": [
      "<b>Sheet 2, 1</b>: \\(\\frac{dy}{dx}-\\frac yx=1\\). \\(\\mu=\\frac1x\\): \\[\\frac yx=\\int\\frac1xdx=\\ln|x|+C\\] \\[y=x(\\ln|x|+C)\\]",
      "<b>Sheet 2, 2</b>: \\(\\frac{dy}{dx}-\\frac{3y}x=x\\). \\(\\mu=e^{-3\\ln x}=x^{-3}\\): \\[x^{-3}y=\\int x^{-2}dx=-\\frac1x+C\\] \\[y=-x^2+Cx^3\\]",
      "<b>Sheet 2, 3</b>: \\(\\frac{dy}{dx}+2xy=-2x^3\\). \\(\\mu=e^{x^2}\\). Put \\(t=x^2\\) and integrate by parts: \\[e^{x^2}y=-\\int2x^3e^{x^2}dx=-\\int te^tdt\\] \\[=-(te^t-e^t)+C=e^{x^2}(1-x^2)+C\\] \\[y=1-x^2+Ce^{-x^2}\\] A solved copy that goes around loses the 1; put C = 0 to check: \\(y=1-x^2\\) gives \\(-2x+2x-2x^3=-2x^3\\), correct.",
      "Sheet 2, 4 and 5 (\\(\\frac{dy}{dx}+y^2=5x\\) and \\(\\frac{d^2y}{dx^2}+xy=\\sin x\\)) cannot be solved by the methods of this course; use them to practise classification. Questions 6 to 14 are second order: Lecture 7.",
      "<b>Sheet 3, 1(iv)</b>: \\((xy^2-3y)dx+(-3x+yx^2)dy=0\\). \\(M_y=2xy-3=N_x\\): exact. \\[\\frac{x^2y^2}2-3xy=C\\] The heading says IVP, but no condition is printed, so C stays. ‡ Here M and N share the factor \\((xy-3)\\): the DE is \\((xy-3)(y\\,dx+x\\,dy)=0\\), so the short answer \\(xy=C\\) says the same thing.",
      "<b>Sheet 3, 2(ix)</b>: \\(x\\frac{dy}{dx}=2xe^x-y+6x^2\\). Arrange and divide by x: \\(y'+\\frac1xy=2e^x+6x\\), \\(\\mu=x\\). \\[xy=\\int(2xe^x+6x^2)dx\\] \\[xy=2(x-1)e^x+2x^3+C\\]",
      "<b>Sheet 3, 2(x)</b>: \\((3x+2y^2)dx+2yx\\,dy=0\\). \\(M_y=4y\\), \\(N_x=2y\\): not exact. \\(\\frac{4y-2y}{2xy}=\\frac1x\\), \\(\\mu=x\\): \\[(3x^2+2xy^2)dx+2x^2y\\,dy=0\\] \\[x^3+x^2y^2=C\\]",
      "<b>Sheet 3, 2(xii)</b>: \\(y(y+x+1)dx+(2y+x)dy=0\\). \\(M_y=2y+x+1\\), \\(N_x=1\\). \\(\\frac{2y+x}{2y+x}=1=A(x)\\), so \\(\\mu=e^{\\int1dx}=e^x\\). Integrate \\(\\mu N\\) with respect to y: \\[f=e^x(y^2+xy)+g(x)\\] \\(f_x=e^x(y^2+xy+y)=\\mu M\\), so \\(g'=0\\): \\[e^x(y^2+xy)=C\\]",
      "<b>Sheet 3, 2(xiii)</b>: \\(x\\frac{dy}{dx}+y=e^{-3x}\\). The left side is already \\(\\frac d{dx}(xy)\\): \\[xy=\\int e^{-3x}dx=-\\tfrac13e^{-3x}+C\\]"
     ]
    },
    {
     "h": "The last two slides \"Solve\": twelve separable exercises",
     "pts": [
      "The lecture ends with two lists of exercises. All twelve can be solved by <b>separating the variables</b> (Lecture 2): they are a reminder to try the simple method first.",
      "‡ Two misprints: exercise 2 of the first list has no \"= 0\", and \\(y'=(s+y)\\cot x\\) has the letter s (probably the number 5). For any constant s the solution is \\(s+y=C\\sin x\\).",
      "The last one is an IVP and is also linear: \\(y'-2xy=2x\\), \\(y(0)=0\\), \\(\\mu=e^{-x^2}\\), \\(ye^{-x^2}=-e^{-x^2}+C\\), \\(C=1\\), so \\(y=e^{x^2}-1\\)."
     ],
     "table": [
      [
       "Exercise",
       "Solution"
      ],
      [
       "\\(2x(y+1)dx-y\\,dy=0\\)",
       "\\(x^2=y-\\ln|y+1|+C\\)"
      ],
      [
       "\\(\\sin x\\sin y\\,dx+\\cos x\\cos y\\,dy=0\\)",
       "\\(\\sin y=C\\cos x\\)"
      ],
      [
       "\\(ye^{2x}dx=(4+e^{2x})dy\\)",
       "\\(y^2=C(4+e^{2x})\\)"
      ],
      [
       "\\(x\\cos y\\,dx+\\tan y\\,dy=0\\)",
       "\\(\\frac{x^2}2+\\sec y=C\\)"
      ],
      [
       "\\(\\tan^2y\\cdot y'+\\sin^3x=0\\)",
       "\\(\\tan y-y-\\cos x+\\frac{\\cos^3x}3=C\\)"
      ],
      [
       "\\(y'=1+y^2\\)",
       "\\(y=\\tan(x+C)\\)"
      ],
      [
       "\\(y'=(s+y)\\cot x\\)",
       "\\(s+y=C\\sin x\\)"
      ],
      [
       "\\(\\frac{dx}{4(1+x^2)}-2\\,dy=0\\)",
       "\\(y=\\frac18\\tan^{-1}x+C\\)"
      ],
      [
       "\\(y'=e^{y-x}\\)",
       "\\(e^{-y}=e^{-x}+C\\)"
      ],
      [
       "\\(2x(1+y^2)dx+dy=0\\)",
       "\\(\\tan^{-1}y=C-x^2\\)"
      ],
      [
       "\\(\\sqrt{1-y^2}\\,dx-x\\sqrt{x^2-1}\\,dy=0\\)",
       "\\(\\sin^{-1}y=\\sec^{-1}x+C\\) (x &gt; 1)"
      ],
      [
       "\\((2xy+2x)dx-dy=0,\\ y(0)=0\\)",
       "\\(y=e^{x^2}-1\\)"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Condition for M dx + N dy = 0 to be exact",
     "\\(\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}\\). M is the part with dx, N the part with dy."
    ],
    [
     "Form of the solution of an exact DE",
     "\\(f(x,y)=c\\), where \\(f_x=M\\) and \\(f_y=N\\)."
    ],
    [
     "Exact differential form (book definition)",
     "\\(F\\,dx+G\\,dy\\) is exact if there is a function \\(g(x,y)\\) with \\(dg=F\\,dx+G\\,dy\\)."
    ],
    [
     "Steps to solve an exact DE",
     "(1) Test \\(M_y=N_x\\). (2) \\(f=\\int M\\,dx+h(y)\\). (3) Put \\(f_y=N\\), get \\(h'(y)\\), integrate. (4) Write \\(f=c\\)."
    ],
    [
     "Why does the exactness test work?",
     "\\(M=u_x\\) and \\(N=u_y\\), so \\(M_y\\) and \\(N_x\\) are the two mixed second derivatives of the same u, and they are equal."
    ],
    [
     "Integrating factor",
     "A function \\(\\mu\\) that makes a non-exact DE exact when the whole equation is multiplied by it: \\(\\mu M\\,dx+\\mu N\\,dy=0\\)."
    ],
    [
     "Integrating factor, case (I): x only",
     "\\(\\frac1N(M_y-N_x)=A(x)\\), then \\(\\mu(x)=e^{\\int A(x)dx}\\)."
    ],
    [
     "Integrating factor, case (II): y only",
     "\\(\\frac1M(M_y-N_x)=B(y)\\), then \\(\\mu(y)=e^{-\\int B(y)dy}\\). Note the minus."
    ],
    [
     "First order linear DE",
     "\\(\\frac{dy}{dx}+p(x)y=q(x)\\). The coefficient of \\(\\frac{dy}{dx}\\) must be 1."
    ],
    [
     "Integrating factor and solution of a linear DE",
     "\\(\\mu=e^{\\int p\\,dx}\\) and \\(y=\\frac1\\mu\\left(\\int\\mu q\\,dx+c\\right)\\)."
    ],
    [
     "Bernoulli DE",
     "\\(\\frac{dy}{dx}+p(x)y=q(x)y^n\\)."
    ],
    [
     "Substitution for a Bernoulli DE",
     "\\(u=y^{1-n}\\), which gives \\(\\frac{du}{dx}+(1-n)p\\,u=(1-n)q\\)."
    ],
    [
     "\\(x\\,dy+y\\,dx\\) = d( ? )",
     "\\(d(xy)\\)"
    ],
    [
     "\\(\\frac{x\\,dy-y\\,dx}{x^2}\\) = d( ? )",
     "\\(d\\left(\\frac yx\\right)\\)"
    ],
    [
     "\\(\\frac{x\\,dy-y\\,dx}{x^2+y^2}\\) = d( ? )",
     "\\(d\\left(\\tan^{-1}\\frac yx\\right)\\)"
    ],
    [
     "\\(\\frac{x\\,dx+y\\,dy}{x^2+y^2}\\) = d( ? )",
     "\\(d\\left(\\frac12\\ln(x^2+y^2)\\right)\\)"
    ],
    [
     "\\(x^{a-1}y^{b-1}(ay\\,dx+bx\\,dy)\\) = d( ? )",
     "\\(d(x^ay^b)\\)"
    ],
    [
     "Linear in x",
     "\\(\\frac{dx}{dy}+p(y)x=q(y)\\): x is the function and y the variable, \\(\\mu=e^{\\int p(y)dy}\\)."
    ],
    [
     "Are separable equations exact?",
     "Yes, a special case: \\(-g(x)dx+f(y)dy=0\\) has \\(M_y=0=N_x\\)."
    ]
   ],
   "qa": [
    [
     "Solve the DE \\((2y^2x-3)dx+(2yx^2+7)dy=0\\).",
     "\\(M=2y^2x-3\\), \\(N=2yx^2+7\\), \\(M_y=4yx=N_x\\), so it is exact. \\[f=\\int M\\,dx+h(y)=x^2y^2-3x+h(y)\\] \\[f_y=2x^2y+h'(y)=2yx^2+7\\] so \\(h'(y)=7\\), \\(h(y)=7y\\). Solution: \\[x^2y^2-3x+7y=c\\]",
     "Lecture example, Midterm 2023/2024"
    ],
    [
     "Solve \\((3x+2y^2)dx+2yx\\,dy=0\\).",
     "\\(M_y=4y\\) and \\(N_x=2y\\): not exact. \\(\\frac1N(M_y-N_x)=\\frac{2y}{2xy}=\\frac1x\\), so \\(\\mu=e^{\\ln x}=x\\). Multiply: \\[(3x^2+2xy^2)dx+2x^2y\\,dy=0\\] Now \\(M_y=4xy=N_x\\). \\(f=x^3+x^2y^2+h(y)\\), \\(f_y=2x^2y\\) already equals N, so \\(h'=0\\): \\[x^3+x^2y^2=C\\]",
     "Sheet 3"
    ],
    [
     "Solve \\(y(y+x+1)dx+(2y+x)dy=0\\).",
     "\\(M=y^2+xy+y\\), \\(N=2y+x\\). \\(M_y=2y+x+1\\), \\(N_x=1\\): not exact. \\(\\frac1N(M_y-N_x)=\\frac{2y+x}{2y+x}=1\\), so \\(\\mu=e^x\\). \\[f=\\int e^x(2y+x)dy=e^x(y^2+xy)+g(x)\\] \\(f_x=e^x(y^2+xy+y)\\) equals \\(\\mu M\\), so \\(g'=0\\): \\[e^x(y^2+xy)=C\\]",
     "Sheet 3"
    ],
    [
     "Solve \\(\\frac{dy}{dx}+2xy=-2x^3\\).",
     "Linear: \\(p=2x\\), \\(q=-2x^3\\), \\(\\mu=e^{x^2}\\). \\[e^{x^2}y=\\int-2x^3e^{x^2}dx\\] With \\(t=x^2\\), \\(dt=2x\\,dx\\): \\[-\\int te^tdt=-te^t+e^t+C\\] \\[e^{x^2}y=-x^2e^{x^2}+e^{x^2}+C\\] \\[y=1-x^2+Ce^{-x^2}\\]",
     "Sheet 2"
    ],
    [
     "Solve \\(x\\frac{dy}{dx}=2xe^x-y+6x^2\\).",
     "Take y to the left and divide by x: \\(y'+\\frac1xy=2e^x+6x\\). \\(\\mu=e^{\\ln x}=x\\). \\[xy=\\int(2xe^x+6x^2)dx\\] By parts \\(\\int2xe^xdx=2xe^x-2e^x\\), so \\[xy=2(x-1)e^x+2x^3+C\\]",
     "Sheet 3"
    ],
    [
     "Solve the DE \\((\\cos^2x\\sin x)dy+(y\\cos^3x-1)dx=0\\).",
     "\\(M=y\\cos^3x-1\\), \\(N=\\cos^2x\\sin x\\). \\(M_y=\\cos^3x\\), \\(N_x=\\cos^3x-2\\cos x\\sin^2x\\): not exact. \\[\\frac{M_y-N_x}N=\\frac{2\\sin x}{\\cos x},\\quad\\mu=e^{-2\\ln|\\cos x|}=\\sec^2x\\] Multiply: \\((y\\cos x-\\sec^2x)dx+\\sin x\\,dy=0\\). \\[f=y\\sin x+g(x),\\quad g'(x)=-\\sec^2x\\] \\[y\\sin x-\\tan x=c\\]",
     "Lecture example, exactness check in the Midterm 2023/2024"
    ],
    [
     "Solve the Bernoulli DE \\(x\\frac{dy}{dx}=4y+x^2\\sqrt y\\).",
     "Standard form: \\(y'-\\frac4xy=x\\,y^{1/2}\\), \\(n=\\frac12\\). Let \\(u=y^{1/2}\\): \\[u'-\\frac2xu=\\frac x2,\\quad\\mu=x^{-2}\\] \\[x^{-2}u=\\int\\frac1{2x}dx=\\tfrac12\\ln x+c\\] \\[\\sqrt y=x^2\\left(\\tfrac12\\ln x+c\\right)\\] \\[y=x^4\\left(\\tfrac12\\ln x+c\\right)^2\\]",
     "Lecture example"
    ],
    [
     "Prove that if \\(M\\,dx+N\\,dy=0\\) is exact then \\(\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}\\).",
     "Let \\(u(x,y)=c\\) be the solution. Then \\(du=\\frac{\\partial u}{\\partial x}dx+\\frac{\\partial u}{\\partial y}dy=0\\). Comparing with the DE, \\(M=\\frac{\\partial u}{\\partial x}\\) and \\(N=\\frac{\\partial u}{\\partial y}\\). So \\[\\frac{\\partial M}{\\partial y}=\\frac{\\partial^2u}{\\partial y\\,\\partial x},\\qquad\\frac{\\partial N}{\\partial x}=\\frac{\\partial^2u}{\\partial x\\,\\partial y}\\] The mixed derivatives are equal, therefore \\(\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}\\)."
    ]
   ],
   "quiz": [
    {
     "q": "Solve the DE \\(\\frac{dy}{dx}-\\frac yx=1\\).",
     "o": [
      [
       "\\(y=x\\ln|x|+C\\)",
       "The constant was added after multiplying by x. From \\(\\frac yx=\\ln|x|+C\\) the constant becomes Cx."
      ],
      [
       "\\(y=x(\\ln|x|+C)\\)",
       "Correct. \\(\\mu=\\frac1x\\), \\(\\frac yx=\\int\\frac1xdx=\\ln|x|+C\\), then multiply everything by x."
      ],
      [
       "\\(y=\\ln|x|+C\\)",
       "This is the value of \\(\\frac yx\\), not y. The last step, multiplying by x, is missing."
      ],
      [
       "\\(y=\\frac{x}{2}+\\frac Cx\\)",
       "This uses \\(\\mu=x\\), as if p were \\(+\\frac1x\\). Here p is \\(-\\frac1x\\), so \\(\\mu=\\frac1x\\)."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "Solve the DE \\(\\frac{dy}{dx}-\\frac{3y}x=x\\).",
     "o": [
      [
       "\\(y=-x^2+Cx^3\\)",
       "Correct. \\(\\mu=x^{-3}\\), \\(x^{-3}y=\\int x^{-2}dx=-\\frac1x+C\\), then multiply by \\(x^3\\). The constant is multiplied by \\(x^3\\) as well."
      ],
      [
       "\\(y=-\\frac1x+C\\)",
       "This is \\(x^{-3}y\\), not y. It still has to be multiplied by \\(x^3\\)."
      ],
      [
       "\\(y=x^2+Cx^3\\)",
       "Sign mistake: \\(\\int x^{-2}dx=-x^{-1}\\), so the first term is \\(-x^2\\)."
      ],
      [
       "\\(y=\\frac{x^2}5+\\frac C{x^3}\\)",
       "This takes \\(\\mu=x^3\\), which belongs to \\(p=+\\frac3x\\). Here \\(p=-\\frac3x\\)."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "Solve the DE \\(\\frac{dy}{dx}+2xy=-2x^3\\).",
     "o": [
      [
       "\\(y=-x^2+Ce^{-x^2}\\)",
       "Integration by parts was not finished: \\(-\\int te^tdt=-te^t+e^t\\), and the \\(e^t\\) gives the missing 1."
      ],
      [
       "\\(y=1-x^2+C\\)",
       "C must also be divided by \\(\\mu=e^{x^2}\\), so it appears as \\(Ce^{-x^2}\\)."
      ],
      [
       "\\(y=x^2-1+Ce^{-x^2}\\)",
       "All signs of the integral are reversed; the right side is \\(-2x^3\\), with a minus."
      ],
      [
       "\\(y=1-x^2+Ce^{-x^2}\\)",
       "Correct. \\(\\mu=e^{x^2}\\) and \\(e^{x^2}y=-\\int2x^3e^{x^2}dx=e^{x^2}(1-x^2)+C\\). Divide everything by the integrating factor to get y."
      ]
     ],
     "a": 3,
     "src": "Sheet 2"
    },
    {
     "q": "The DE \\((xy^2-3y)dx+(-3x+yx^2)dy=0\\) is exact. Which function f has \\(f_x=M\\) and \\(f_y=N\\), so that the solution is \\(f(x,y)=C\\)?",
     "o": [
      [
       "\\(\\frac{x^2y^2}2-6xy\\)",
       "The term \\(-3xy\\) appears in both integrals but must be written once, not added twice."
      ],
      [
       "\\(x^2y^2-3xy\\)",
       "\\(\\int xy^2dx=\\frac{x^2y^2}2\\); the half was forgotten. Integrating x divides by 2."
      ],
      [
       "\\(\\frac{x^2y^2}2-3xy\\)",
       "Correct. \\(M_y=2xy-3=N_x\\), \\(\\int M\\,dx=\\frac{x^2y^2}2-3xy\\), and \\(f_y\\) already equals N."
      ],
      [
       "\\(\\frac{x^2y^2}2+3xy\\)",
       "Sign mistake: both M and N carry \\(-3\\), so the term is \\(-3xy\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "Which integrating factor makes \\((3x+2y^2)dx+2yx\\,dy=0\\) exact?",
     "o": [
      [
       "\\(\\mu=x\\)",
       "Correct. \\(\\frac1N(M_y-N_x)=\\frac{4y-2y}{2xy}=\\frac1x\\), so \\(\\mu=e^{\\ln x}=x\\). The quotient has x only, so this is case (I)."
      ],
      [
       "\\(\\mu=\\frac1x\\)",
       "\\(\\frac1x\\) is A(x), not the factor. The factor is \\(e^{\\int A\\,dx}=e^{\\ln x}=x\\)."
      ],
      [
       "\\(\\mu=y\\)",
       "Multiplying by y gives \\(M_y=3x+6y^2\\) and \\(N_x=2y^2\\), still different."
      ],
      [
       "\\(\\mu=e^x\\)",
       "This is the factor when \\(A(x)=1\\). Here \\(A(x)=\\frac1x\\). The factor has to be computed from this quotient."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "Solve \\(y(y+x+1)dx+(2y+x)dy=0\\).",
     "o": [
      [
       "\\(y^2+xy=C\\)",
       "The integrating factor is missing. Without \\(e^x\\), \\(f_x=y\\), not \\(y^2+xy+y\\)."
      ],
      [
       "\\(e^x(y^2+xy)=C\\)",
       "Correct. \\(\\frac{M_y-N_x}N=\\frac{2y+x}{2y+x}=1\\), \\(\\mu=e^x\\), and \\(\\int e^x(2y+x)dy=e^x(y^2+xy)\\). The x-derivative of this already equals \\(\\mu M\\)."
      ],
      [
       "\\(e^{-x}(y^2+xy)=C\\)",
       "The minus belongs to case (II), where we divide by M. Here we divided by N, so the power is +x."
      ],
      [
       "\\(e^y(y^2+xy)=C\\)",
       "The quotient by N gives a function of x (the constant 1), so \\(\\mu=e^x\\), not \\(e^y\\)."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "Solve \\(x\\frac{dy}{dx}+y=e^{-3x}\\).",
     "o": [
      [
       "\\(y=-\\frac13e^{-3x}+C\\)",
       "This integrates the right side but forgets that the left side is \\(\\frac d{dx}(xy)\\), so it is xy, not y."
      ],
      [
       "\\(xy=-3e^{-3x}+C\\)",
       "Multiplied by -3 (that is differentiation). Integration divides by -3."
      ],
      [
       "\\(xy=-\\frac13e^{-3x}+C\\)",
       "Correct. The left side is \\(\\frac d{dx}(xy)\\), and \\(\\int e^{-3x}dx=-\\frac13e^{-3x}\\). Integrate both sides once and add C."
      ],
      [
       "\\(\\frac yx=-\\frac13e^{-3x}+C\\)",
       "Here \\(p=+\\frac1x\\), so \\(\\mu=x\\), not \\(\\frac1x\\). The product is xy."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "Solve \\(x\\frac{dy}{dx}=2xe^x-y+6x^2\\).",
     "o": [
      [
       "\\(xy=2xe^x+2x^3+C\\)",
       "\\(\\int2xe^xdx\\) needs integration by parts: it is \\(2xe^x-2e^x\\). The second part was left out."
      ],
      [
       "\\(xy=2(x+1)e^x+2x^3+C\\)",
       "Sign mistake in the integration by parts: \\(uv-\\int v\\,du\\) gives \\(-2e^x\\)."
      ],
      [
       "\\(y=2(x-1)e^x+2x^3+C\\)",
       "The integral is right, but the left side is \\(\\mu y=xy\\), not y alone."
      ],
      [
       "\\(xy=2(x-1)e^x+2x^3+C\\)",
       "Correct. \\(y'+\\frac1xy=2e^x+6x\\), \\(\\mu=x\\), and \\(\\int(2xe^x+6x^2)dx=2(x-1)e^x+2x^3+C\\). The exponential part is integrated by parts."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "Solve \\(2xy\\,dx+(x^2+3y^2)dy=0\\).",
     "o": [
      [
       "\\(x^2y=C\\)",
       "h(y) was forgotten. From \\(f_y=N\\): \\(h'(y)=3y^2\\), so \\(y^3\\) must be added."
      ],
      [
       "\\(x^2y+y^3=C\\)",
       "Correct. \\(M_y=2x=N_x\\); \\(f=x^2y+h(y)\\) and \\(h'(y)=3y^2\\) gives \\(h=y^3\\). The equation is exact, so the solution is f = C."
      ],
      [
       "\\(2x^2y+y^3=C\\)",
       "\\(x^2y\\) comes from both integrals; it is written once, not added to itself."
      ],
      [
       "\\(x^2y+3y^3=C\\)",
       "\\(\\int3y^2dy=y^3\\), without the 3. Integrating raises the power and divides by the new power."
      ]
     ],
     "a": 1,
     "src": "Lecture exercise"
    },
    {
     "q": "Solve \\(\\ln y\\,dx+xy^{-1}dy=0\\).",
     "o": [
      [
       "\\(x\\ln y=C\\)",
       "Correct. \\(M_y=\\frac1y=N_x\\), and \\(\\int\\ln y\\,dx=x\\ln y\\) because y is treated as a constant."
      ],
      [
       "\\(y\\ln x=C\\)",
       "x and y are exchanged. The logarithm in the equation is of y."
      ],
      [
       "\\(x(y\\ln y-y)=C\\)",
       "Here \\(\\ln y\\) was integrated with respect to y. It is multiplied by dx, so integrate with respect to x."
      ],
      [
       "\\(\\frac xy=C\\)",
       "This is N itself, not its integral. \\(\\int\\frac xydy=x\\ln y\\). Check: the x-derivative of the solution must be M."
      ]
     ],
     "a": 0,
     "src": "Lecture exercise"
    },
    {
     "q": "To solve \\(x\\frac{dy}{dx}=4y+x^2\\sqrt y\\), which substitution makes the DE linear?",
     "o": [
      [
       "\\(u=y^{-1/2}\\)",
       "The power is \\(1-n\\), not \\(-n\\). With \\(n=\\frac12\\) it is \\(1-\\frac12=\\frac12\\)."
      ],
      [
       "\\(u=\\frac yx\\)",
       "That is the substitution of a homogeneous DE; this one is Bernoulli."
      ],
      [
       "\\(u=y^{1/2}\\)",
       "Correct. In standard form \\(y'-\\frac4xy=xy^{1/2}\\), so \\(n=\\frac12\\) and \\(u=y^{1-n}=y^{1/2}\\)."
      ],
      [
       "\\(u=y^{3/2}\\)",
       "This uses \\(1+n\\). The rule is \\(1-n\\). With \\(n=\\frac12\\) the power must be one half."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "The solution of \\(\\cos x\\frac{dy}{dx}+y\\sin x=1\\) is",
     "o": [
      [
       "\\(y\\cos x=\\tan x+c\\)",
       "The factor is \\(\\sec x\\), because \\(\\int\\frac{\\sin x}{\\cos x}dx=-\\ln\\cos x\\); the minus was lost."
      ],
      [
       "\\(y\\sec x=\\sec x+c\\)",
       "\\(\\int\\sec^2x\\,dx=\\tan x\\), not \\(\\sec x\\). The derivative of sec x is sec x tan x."
      ],
      [
       "\\(y=\\tan x+c\\)",
       "The left side after multiplying is \\(\\frac d{dx}(y\\sec x)\\), so \\(y\\sec x\\) is equal to the integral, not y."
      ],
      [
       "\\(y\\sec x=\\tan x+c\\)",
       "Correct. Divide by \\(\\cos x\\), \\(\\mu=\\sec x\\), and \\(\\int\\sec^2x\\,dx=\\tan x\\). The left side becomes the derivative of \\(y\\sec x\\)."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "For which value of k is \\((kxy^2+1)dx+(3x^2y-2)dy=0\\) exact?",
     "o": [
      [
       "\\(k=6\\)",
       "6 is the coefficient in \\(N_x=6xy\\), but \\(M_y=2kxy\\), so \\(2k=6\\)."
      ],
      [
       "\\(k=3\\)",
       "Correct. \\(M_y=2kxy\\) and \\(N_x=6xy\\); they are equal when \\(2k=6\\)."
      ],
      [
       "\\(k=2\\)",
       "With k = 2, \\(M_y=4xy\\) while \\(N_x=6xy\\): not equal. The test for exactness fails."
      ],
      [
       "\\(k=\\frac32\\)",
       "This gives \\(M_y=3xy\\). The 2 from differentiating \\(x^2\\) in N was forgotten."
      ]
     ],
     "a": 1
    },
    {
     "q": "Solve \\((2x+y)dx+(x+6y)dy=0\\).",
     "o": [
      [
       "\\(x^2+xy+3y^2=C\\)",
       "Correct. \\(M_y=1=N_x\\); \\(f=x^2+xy+h(y)\\), \\(h'(y)=6y\\), \\(h=3y^2\\). The equation is exact, and each term is written once."
      ],
      [
       "\\(x^2+2xy+3y^2=C\\)",
       "xy was counted twice, once from each integral. Its derivative would give 2y in M."
      ],
      [
       "\\(x^2+xy+6y^2=C\\)",
       "\\(\\int6y\\,dy=3y^2\\); the division by 2 is missing. Check with the y-derivative, which must give N."
      ],
      [
       "\\(2x^2+xy+3y^2=C\\)",
       "\\(\\int2x\\,dx=x^2\\), without the 2. Check with the x-derivative, which must give M."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the integrating factor of \\(y'+y\\cot x=2\\cos x\\) for \\(0\\lt x\\lt\\pi\\)?",
     "o": [
      [
       "\\(\\mu=\\cot x\\)",
       "\\(\\cot x\\) is p(x). The factor is \\(e^{\\int p\\,dx}\\). The integral and the exponential were both skipped."
      ],
      [
       "\\(\\mu=\\ln(\\sin x)\\)",
       "This is only the integral of p. It still has to be the power of e."
      ],
      [
       "\\(\\mu=\\csc x\\)",
       "This is \\(e^{-\\ln\\sin x}\\), which would need \\(p=-\\cot x\\). The sign of p was taken as negative."
      ],
      [
       "\\(\\mu=\\sin x\\)",
       "Correct. \\(\\int\\cot x\\,dx=\\ln(\\sin x)\\), and \\(e^{\\ln(\\sin x)}=\\sin x\\). On this interval sin x is positive."
      ]
     ],
     "a": 3
    },
    {
     "q": "The substitution for \\(y'+2y=6y^2\\) is \\(u=\\frac1y\\). The new DE is",
     "o": [
      [
       "\\(u'+2u=6\\)",
       "Both terms must be multiplied by \\(1-n=-1\\); this one changed neither."
      ],
      [
       "\\(u'-2u=6\\)",
       "p was multiplied by -1 but q was not. The whole equation is multiplied by \\(1-n\\), so the right side changes too."
      ],
      [
       "\\(u'-2u=-6\\)",
       "Correct. \\(n=2\\), \\(1-n=-1\\), so \\(u'+(-1)(2)u=(-1)(6)\\). Both p and q are multiplied by the same number."
      ],
      [
       "\\(u'+4u=12\\)",
       "p and q were multiplied by n = 2 instead of \\(1-n=-1\\)."
      ]
     ],
     "a": 2
    },
    {
     "q": "In case (II) of the integrating factor, where \\(\\frac1M\\left(\\frac{\\partial M}{\\partial y}-\\frac{\\partial N}{\\partial x}\\right)=B(y)\\), the factor is \\(\\mu(y)=e^{\\int B(y)dy}\\).",
     "o": [
      [
       "True",
       "The minus sign is missing: this formula has the same sign as case (I), which divides by N."
      ],
      [
       "False",
       "Correct. In case (II) the power is negative: \\(\\mu(y)=e^{-\\int B(y)dy}\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Every separable equation \\(f(y)y'=g(x)\\), written as \\(-g(x)dx+f(y)dy=0\\), is exact.",
     "o": [
      [
       "True",
       "Correct. \\(M=-g(x)\\) has no y and \\(N=f(y)\\) has no x, so \\(M_y=0=N_x\\)."
      ],
      [
       "False",
       "The book remarks that separable equations are a special case of exact ones, because both partial derivatives are 0."
      ]
     ],
     "a": 0
    },
    {
     "q": "The exact differential equation \\(M(x,y)dx+N(x,y)dy=0\\) is such that",
     "o": [
      [
       "\\(\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}\\)",
       "Correct. The test of exactness: M is differentiated with respect to y and N with respect to x, and both are equal. (L3, Exact Differential Equations)"
      ],
      [
       "\\(\\frac{\\partial y}{\\partial x}=\\frac{\\partial n}{\\partial m}\\)",
       "The test differentiates M and N; here M and N stand in the wrong places."
      ],
      [
       "\\(\\frac{\\partial y}{\\partial m}=\\frac{\\partial y}{\\partial x}\\)",
       "N does not appear at all, so this cannot compare the two parts of the equation."
      ],
      [
       "\\(\\frac{\\partial y}{\\partial N}=\\frac{\\partial x}{\\partial M}\\)",
       "The fractions are upside down and N is paired with y instead of x."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The DE \\((2y^2x-3)dx+(2yx^2+7)dy=0\\) is",
     "o": [
      [
       "Exact",
       "Correct. \\(\\frac{\\partial M}{\\partial y}=4yx\\) and \\(\\frac{\\partial N}{\\partial x}=4yx\\) are equal, so the DE is exact. (L3, first example on exact DEs)"
      ],
      [
       "Not exact",
       "It would be not exact only if the two partial derivatives were different; both are 4xy."
      ],
      [
       "Even",
       "Even is a word for functions with f(-x) = f(x), not for a type of DE here."
      ],
      [
       "Odd",
       "Odd is a word for functions with f(-x) = -f(x), not for a type of DE here."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The exact DE \\(M(x,y)dx+N(x,y)dy=0\\) is such that \\(\\frac{\\partial M}{\\partial x}=\\frac{\\partial N}{\\partial y}\\).",
     "o": [
      [
       "True",
       "It looks like the condition, but M must be differentiated with respect to y and N with respect to x."
      ],
      [
       "False",
       "Correct. The letters x and y are exchanged. The condition is \\(\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}\\). (L3, Exact Differential Equations)"
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "If \\(\\frac{\\partial M}{\\partial y}\\ne\\frac{\\partial N}{\\partial x}\\), the DE is not exact.",
     "o": [
      [
       "True",
       "Correct. Equality of these two partial derivatives is the test for exactness, so if they differ the DE is not exact and needs an integrating factor. (L3, DE's Reducible to Exact)"
      ],
      [
       "False",
       "The equality is a necessary condition, so an exact DE can never have different values here."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    }
   ]
  },
  {
   "n": 4,
   "title": "Mathematical Induction",
   "notes": [
    {
     "h": "The conjecture Pn",
     "pts": [
      "<b>Before you start</b>: this lecture comes from the older slides of the class Drive, and the finals of 2023/2024 and 2025/2026 do not ask it. Check with your doctors whether this chapter is included this year.",
      "<b>Mathematical induction</b> is a technique for proving general statements which say that something is true for <b>all positive integers</b>, or for all positive integers from some point on.",
      "The statement we want to prove is called a <b>conjecture</b> and is given a name: \\(P_n\\). The subscript n means that the conjecture <b>depends on n</b>.",
      "The slides use this conjecture. \\(P_n\\): the sum of the first n even integers is \\(n(n+1)\\).",
      "To write \\(P_n\\) for a special value, replace <b>every</b> n by that value (see the table). \\(P_{k+1}\\) needs care: n becomes the whole \\(k+1\\), so \\(n(n+1)\\) becomes \\((k+1)(k+2)\\)."
     ],
     "table": [
      [
       "Statement",
       "What it says"
      ],
      [
       "\\(P_n\\)",
       "The sum of the first n even integers is \\(n(n+1)\\)"
      ],
      [
       "\\(P_8\\)",
       "The sum of the first 8 even integers is \\(8\\cdot9=72\\)"
      ],
      [
       "\\(P_{12}\\)",
       "The sum of the first 12 even integers is \\(12\\cdot13=156\\)"
      ],
      [
       "\\(P_k\\)",
       "The sum of the first k even integers is \\(k(k+1)\\)"
      ],
      [
       "\\(P_{k+1}\\)",
       "The sum of the first k + 1 even integers is \\((k+1)(k+2)\\)"
      ]
     ]
    },
    {
     "h": "Why checking cases is not a proof (book)",
     "pts": [
      "A natural start is to look at a few simple cases. This helps us understand what is claimed, and may give an idea for a proof. For \\(1+2+\\dots+n=\\frac12n(n+1)\\) the cases n = 1, 2, 3, 4 give 1, 3, 6, 10 on both sides.",
      "<b>But many true cases do not prove a statement.</b> The book's example: \"if p is a prime number, \\(2^p-1\\) is also a prime\".",
      "For p = 2, 3, 5, 7 it gives 3, 7, 31, 127, and all of them are prime. For the next prime, p = 11: \\[2^{11}-1=2047=23\\times89\\] This is not a prime, so the general statement is <b>false</b>.",
      "One case that fails (a <b>counterexample</b>) is enough to prove a statement false. No number of checked cases, not even by a computer, is enough to prove it true for all n. That is why we need a general proof such as induction."
     ],
     "fig": [
      "la-ind-prime"
     ],
     "figAt": {
      "la-ind-prime": 2
     },
     "figH": {
      "la-ind-prime": "Four true cases, and then..."
     }
    },
    {
     "h": "The principle of mathematical induction",
     "pts": [
      "<b>The principle</b>: let n be a natural number and let \\(P_n\\) be a statement that depends on n. If (1) \\(P_1\\) is true, and (2) for all positive integers k, \\(P_{k+1}\\) can be shown to be true if \\(P_k\\) is assumed to be true, then \\(P_n\\) is true for all natural numbers n.",
      "<b>The two key pieces</b>: 1. <b>Proof of the base case</b>: proving that \\(P_1\\) is true. 2. <b>Use of the induction hypothesis</b> (the assumption that \\(P_k\\) is true) for a general value of k to show that \\(P_{k+1}\\) is true.",
      "Taken together, the two pieces prove that \\(P_n\\) holds for every natural number n. One piece alone proves nothing for all n.",
      "<b>The book's names</b>: the base case is the <b>initial step</b>, and the rest is the <b>inductive step</b>. If the statement is for all n ≥ a, the initial step is done at n = a, not at 1.",
      "<b>The inductive step in three stages</b> (book): Stage 1, write what the statement says for n = k; this is what you assume. Stage 2, write what it says for n = k + 1; this is what you must prove. Stage 3, prove Stage 2 using Stage 1.",
      "<b>Why it works</b>: \\(P_1\\) is true, so \\(P_2\\) is true; \\(P_2\\) is true, so \\(P_3\\) is true, and so on without end, like a machine that proves the statements one after the other. The book compares it to a program loop: the initial value is the initial step, each pass is the inductive step, but here there is no stop condition.",
      "<b>The same idea by contradiction</b>: if N were the first number for which the statement is false, it would be true for N − 1 and false for N. That contradicts the inductive step, so there is no such N. This is the idea behind the \"proof by smallest counterexample\" named in Sheet 5.",
      "Sheet 5 also names <b>strong induction</b>: in it we assume that all of \\(P_1,P_2,\\dots,P_k\\) are true, and then prove \\(P_{k+1}\\) ‡. Ordinary induction is enough for all six questions of the sheet."
     ],
     "fig": [
      "la-ind-domino"
     ],
     "figAt": {
      "la-ind-domino": 2
     },
     "figH": {
      "la-ind-domino": "Dominoes: why both parts are needed"
     }
    },
    {
     "h": "Example 1: replacing k with k + 1",
     "pts": [
      "In a proof by induction we often take an expression in k and replace k with k + 1. Put \\((k+1)\\) <b>in brackets</b> in every place where k appears, then simplify.",
      "(a) \\(3^k-1\\) becomes \\[3^{k+1}-1\\] Only the power changes; the −1 is not touched.",
      "(b) \\(\\frac{k(k+1)(2k+1)}6\\) becomes \\[\\frac{(k+1)((k+1)+1)(2(k+1)+1)}6\\] \\[=\\frac{(k+1)(k+2)(2k+3)}6\\]",
      "<b>Try it</b> (the slide asks): replace k by k + 1 in \\(2k(k+2)\\). Answer: \\[2(k+1)((k+1)+2)=2(k+1)(k+3)\\]",
      "The same move gives the <b>new last term</b> of a sum. If the last term is \\(2n\\), \\(3n-2\\) or \\(2^{n-1}\\), then for n = k + 1 it is \\(2(k+1)\\), \\(3k+1\\) or \\(2^k\\)."
     ]
    },
    {
     "h": "Example 2: 2 + 4 + ... + 2n = n(n + 1)",
     "pts": [
      "<b>Base case.</b> Replace every n by 1: \\[P_1:\\ 2(1)=1(1+1)\\] Both sides are 2, so \\(P_1\\) is true.",
      "<b>State \\(P_k\\) and assume it is true</b> (the induction hypothesis): \\[2+4+\\dots+2k=k(k+1)\\]",
      "<b>State \\(P_{k+1}\\)</b>, which we must prove: \\[2+4+\\dots+2k+2(k+1)\\] \\[=(k+1)(k+2)\\]",
      "<b>Start with the left side of \\(P_{k+1}\\)</b> and show that it equals the right side: \\[(2+4+\\dots+2k)+2(k+1)\\] \\[=k(k+1)+2(k+1)\\quad\\text{(hypothesis)}\\] \\[=k^2+k+2k+2\\quad\\text{(expand)}\\] \\[=k^2+3k+2\\quad\\text{(combine)}\\] \\[=(k+1)(k+2)\\quad\\text{(factor)}\\]",
      "<b>Conclusion</b> (always write it): this is the right side of \\(P_{k+1}\\). Thus, by mathematical induction, \\(P_n\\) is true for all natural numbers n."
     ],
     "fig": [
      "la-ind-lines"
     ],
     "figAt": {
      "la-ind-lines": 4
     },
     "figH": {
      "la-ind-lines": "From k to k + 1, line by line"
     }
    },
    {
     "h": "Example 3: 1 + 2 + ... + n = n(n + 1)/2",
     "pts": [
      "<b>Base case</b>: \\[P_1:\\ 1=\\frac{1(1+1)}2\\] This is true. The section also tests n = 3: 1 + 2 + 3 = 6 and \\(\\frac{3\\cdot4}2=6\\). It is a useful check, but the proof needs only n = 1.",
      "<b>Hypothesis \\(P_k\\)</b>: \\[1+2+3+\\dots+k=\\frac{k(k+1)}2\\]",
      "<b>To prove, \\(P_{k+1}\\)</b>: \\[1+2+\\dots+k+(k+1)=\\frac{(k+1)(k+2)}2\\]",
      "<b>Proof</b>, from the left side: \\[\\frac{k(k+1)}2+(k+1)\\] \\[=\\frac{k(k+1)+2(k+1)}2\\] \\[=\\frac{k^2+3k+2}2\\] \\[=\\frac{(k+1)(k+2)}2\\]",
      "<b>Shorter, by a common factor</b> (book and section): take \\((k+1)\\) out at once: \\[(k+1)\\left(\\frac k2+1\\right)=\\frac{(k+1)(k+2)}2\\] By mathematical induction \\(P_n\\) is true for all natural numbers n."
     ],
     "fig": [
      "la-ind-dots"
     ],
     "figAt": {
      "la-ind-dots": 4
     },
     "figH": {
      "la-ind-dots": "See the sum: two staircases, one growing square"
     }
    },
    {
     "h": "Example 4: 1 + 2 + 2² + ... + 2^(n-1) = 2^n - 1",
     "pts": [
      "This is the proof the older finals asked twice (2021/2022 and 2022/2023). The slides call it a formula for partial sums.",
      "<b>Base case</b>, n = 1: the left side has one term, \\(2^{0}=1\\), and the right side is \\(2^1-1=1\\). True.",
      "<b>Hypothesis \\(P_k\\)</b>: \\[1+2+2^2+\\dots+2^{k-1}=2^k-1\\]",
      "<b>To prove, \\(P_{k+1}\\)</b>. The last power is \\(2^{(k+1)-1}=2^k\\): \\[1+2+\\dots+2^{k-1}+2^k=2^{k+1}-1\\]",
      "<b>Proof</b>: \\[(2^k-1)+2^k\\quad\\text{(hypothesis)}\\] \\[=2(2^k)-1\\quad\\text{(combine)}\\] \\[=2^{k+1}-1\\quad\\text{(simplify)}\\] So \\(P_n\\) is true for all natural numbers n."
     ]
    },
    {
     "h": "Sheet 5 solved: the six proofs",
     "pts": [
      "In every proof below: write the base case, \\(P_k\\), \\(P_{k+1}\\) and the last sentence as in the examples. Here we show the base case and the step, because the step is what changes. <b>Question 1</b> is Example 3, since \\(\\frac{n^2+n}2=\\frac{n(n+1)}2\\).",
      "<b>Question 2</b> (also in the section): \\(1^2+2^2+\\dots+n^2=\\frac{n(n+1)(2n+1)}6\\). Base: \\(1=\\frac{1\\cdot2\\cdot3}6\\). Step, add \\((k+1)^2\\): \\[\\frac{k(k+1)(2k+1)}6+(k+1)^2\\] \\[=(k+1)\\,\\frac{k(2k+1)+6(k+1)}6\\] \\[=(k+1)\\,\\frac{2k^2+7k+6}6\\] \\[=\\frac{(k+1)(k+2)(2k+3)}6\\]",
      "<b>Question 3</b>: \\(1^3+2^3+\\dots+n^3=\\frac{n^2(n+1)^2}4\\). Base: \\(1=\\frac{1\\cdot4}4\\). Step, add \\((k+1)^3\\): \\[\\frac{k^2(k+1)^2}4+(k+1)^3\\] \\[=\\frac{(k+1)^2\\left[k^2+4(k+1)\\right]}4\\] \\[=\\frac{(k+1)^2(k+2)^2}4\\]",
      "<b>Question 4</b> (slides exercise 13): \\(1\\cdot2+2\\cdot3+\\dots+n(n+1)=\\frac{n(n+1)(n+2)}3\\). Base: \\(2=\\frac{1\\cdot2\\cdot3}3\\). Step, add \\((k+1)(k+2)\\): \\[\\frac{k(k+1)(k+2)}3+(k+1)(k+2)\\] \\[=(k+1)(k+2)\\left(\\frac k3+1\\right)\\] \\[=\\frac{(k+1)(k+2)(k+3)}3\\]",
      "<b>Question 5</b>: \\(2^1+2^2+\\dots+2^n=2^{n+1}-2\\). Base: \\(2=2^2-2\\). Step, add \\(2^{k+1}\\): \\[(2^{k+1}-2)+2^{k+1}\\] \\[=2\\cdot2^{k+1}-2=2^{k+2}-2\\] Compare with Example 4: this sum starts at \\(2^1\\) and ends at \\(2^n\\), so the answer is different.",
      "<b>Question 6</b>: \\(\\sum_{i=1}^{n}(8i-5)=4n^2-n\\), that is 3 + 11 + 19 + ... . Base: \\(8-5=3\\) and \\(4-1=3\\). The new term is \\(8(k+1)-5=8k+3\\): \\[(4k^2-k)+(8k+3)=4k^2+7k+3\\] The right side for k + 1: \\[4(k+1)^2-(k+1)=4k^2+7k+3\\] The two are equal."
     ]
    },
    {
     "h": "The lecture exercises 5 to 13",
     "pts": [
      "<b>5.</b> \\(3+5+\\dots+(2n+1)=n(n+2)\\). Base: 3 = 1·3. New term \\(2k+3\\): \\[k(k+2)+2k+3=k^2+4k+3\\] \\[=(k+1)(k+3)\\]",
      "<b>6.</b> \\(2+6+10+\\dots+(4n-2)=2n^2\\). Base: 2 = 2·1. New term \\(4k+2\\): \\[2k^2+4k+2=2(k+1)^2\\]",
      "<b>7.</b> (also in the section) \\(1+4+7+\\dots+(3n-2)=\\frac{n(3n-1)}2\\). Base: \\(1=\\frac{1\\cdot2}2\\). New term \\(3k+1\\): \\[\\frac{k(3k-1)}2+(3k+1)\\] \\[=\\frac{3k^2+5k+2}2\\] \\[=\\frac{(k+1)(3k+2)}2\\]",
      "<b>8.</b> \\(5+4+3+\\dots+(6-n)=\\frac12n(11-n)\\). Base: \\(5=\\frac12\\cdot10\\). New term \\(6-(k+1)=5-k\\): \\[\\frac{k(11-k)}2+(5-k)\\] \\[=\\frac{-k^2+9k+10}2\\] \\[=\\frac{(k+1)(10-k)}2\\] and \\(11-(k+1)=10-k\\).",
      "<b>9.</b> \\(7+5+3+\\dots+(9-2n)=-n^2+8n\\). Base: 7 = −1 + 8. New term \\(9-2(k+1)=7-2k\\): \\[-k^2+8k+7-2k=-k^2+6k+7\\] Right side: \\[-(k+1)^2+8(k+1)=-k^2+6k+7\\]",
      "<b>10, 11 and 13</b> are Questions 2, 3 and 4 of Sheet 5.",
      "<b>12.</b> \\(\\frac1{1\\cdot2}+\\frac1{2\\cdot3}+\\frac1{3\\cdot4}+\\dots+\\frac1{n(n+1)}=\\frac n{n+1}\\). (The slide prints \\(\\frac1{2\\cdot3}\\) twice; the third term is \\(\\frac1{3\\cdot4}\\) ‡.) Base: \\(\\frac12=\\frac12\\). New term \\(\\frac1{(k+1)(k+2)}\\): \\[\\frac k{k+1}+\\frac1{(k+1)(k+2)}\\] \\[=\\frac{k(k+2)+1}{(k+1)(k+2)}\\] \\[=\\frac{(k+1)^2}{(k+1)(k+2)}=\\frac{k+1}{k+2}\\]"
     ]
    },
    {
     "h": "When the first term also moves (Final 2021/2022)",
     "pts": [
      "\\[(n+1)^2+(n+2)^2+\\dots+(2n)^2\\] \\[=\\frac{n(2n+1)(7n+1)}6\\] Here n is in the <b>first</b> term too. For n = 1 the sum is only \\(2^2=4\\), and the right side is \\(\\frac{1\\cdot3\\cdot8}6=4\\). For n = 2 it is \\(3^2+4^2=25\\).",
      "<b>From \\(P_k\\) to \\(P_{k+1}\\)</b>: the sum for k + 1 goes from \\((k+2)^2\\) to \\((2k+2)^2\\). So \\((k+1)^2\\) <b>leaves</b>, and two terms <b>enter</b>: \\((2k+1)^2\\) and \\((2k+2)^2\\).",
      "<b>Step</b>: \\[\\frac{k(2k+1)(7k+1)}6-(k+1)^2\\] \\[+(2k+1)^2+(2k+2)^2\\] \\[=\\frac{14k^3+51k^2+61k+24}6\\] \\[=\\frac{(k+1)(2k+3)(7k+8)}6\\] This is the right side with k + 1 in place of n, since \\(7(k+1)+1=7k+8\\).",
      "<b>General rule</b>: write the first and last term of \\(P_{k+1}\\) before you calculate, then compare with \\(P_k\\) and see what left and what entered."
     ],
     "fig": [
      "la-ind-swap"
     ],
     "figAt": {
      "la-ind-swap": 1
     },
     "figH": {
      "la-ind-swap": "What leaves and what enters"
     }
    },
    {
     "h": "Book: odd numbers, divisibility and inequalities",
     "pts": [
      "<b>The nth odd number is 2n − 1.</b> Base: \\(2(1)-1=1\\). Step: the next odd number is 2 more: \\((2k-1)+2=2k+1=2(k+1)-1\\).",
      "<b>The sum of the first n odd numbers is n².</b> Base: \\(1=1^2\\). Step: \\[k^2+(2k+1)=(k+1)^2\\]",
      "<b>n(n + 1) is even.</b> Base: 1·2 = 2. Hypothesis: \\(k^2+k=2m\\). Step: \\[(k+1)(k+2)=k^2+k+2k+2\\] \\[=2m+2k+2=2(m+k+1)\\]",
      "<b>For n ≥ 2, n³ − n is a multiple of 6.</b> Base, n = 2: 8 − 2 = 6. Hypothesis: \\(k^3-k=6m\\). Step: \\[(k+1)^3-(k+1)=(k^3-k)+3k(k+1)\\] \\[=6m+3\\cdot2l=6(m+l)\\] because \\(k(k+1)=2l\\) is even (the result before).",
      "<b>For n ≥ 3, n² ≥ 2n + 1.</b> Base, n = 3: 9 ≥ 7. Step: \\[(k+1)^2=k^2+2k+1\\] \\[\\ge(2k+1)+2k+1=2(k+1)+2k\\] \\[\\ge2(k+1)+1\\]",
      "<b>For n ≥ 4, 2ⁿ ≥ n².</b> Base, n = 4: 16 ≥ 16. Step: \\[2^{k+1}=2\\cdot2^k\\ge2k^2=k^2+k^2\\] \\[\\ge k^2+2k+1=(k+1)^2\\] using the result before. Note that it is false for n = 3 (8 and 9), so the base must be 4.",
      "<b>For n ≥ 1 and x &gt; −1, (1 + x)ⁿ ≥ 1 + nx.</b> Base: both sides are \\(1+x\\). Step: \\[(1+x)^{k+1}=(1+x)(1+x)^k\\] \\[\\ge(1+x)(1+kx)\\] \\[=1+(k+1)x+kx^2\\ge1+(k+1)x\\] We need \\(1+x\\gt0\\) so that multiplying does not turn the inequality around, and \\(kx^2\\ge0\\)."
     ]
    },
    {
     "h": "Book: polygons, subsets, regions and handshakes",
     "pts": [
      "A polygon is <b>convex</b> if any line joining two vertices lies within the polygon or on its boundary. A <b>diagonal</b> is a line joining two non-adjacent vertices.",
      "<b>Diagonals</b>: a convex polygon with n vertices (n ≥ 4) has \\(\\frac12n(n-3)\\) diagonals. Base, n = 4: a quadrilateral has 2, and \\(\\frac12\\cdot4\\cdot1=2\\).",
      "Step: add a new vertex \\(P_{k+1}\\). The old diagonals stay, the new vertex gives \\(k-2\\) new ones, and the old side \\(P_1P_k\\) becomes a diagonal: \\[\\frac{k(k-3)}2+(k-2)+1\\] \\[=\\frac{k^2-k-2}2=\\frac{(k+1)(k-2)}2\\] The book prints \\((k+1)(k+2)\\) here; the right factor is \\((k-2)\\), because \\((k+1)-3=k-2\\) ‡.",
      "<b>Interior angles</b>: for n ≥ 3 the sum is \\(180(n-2)\\) degrees. Base: a triangle has 180. Step: join \\(P_1\\) and \\(P_k\\); this cuts off one triangle, so \\(180(k-2)+180=180(k-1)\\).",
      "<b>Non-empty subsets</b> of a set of n elements: \\(2^n-1\\). Base: one element gives 1. Step, add a new element p: \\(2^k-1\\) subsets without p, \\(2^k-1\\) of them with p added, and {p} itself: \\[(2^k-1)+(2^k-1)+1=2^{k+1}-1\\]",
      "<b>Finding a formula first</b>: the maximum number of regions made by n straight lines (no two parallel, no three through one point) is 2, 4, 7, 11 for n = 1, 2, 3, 4. The nth line crosses the other n − 1 lines and adds n regions: \\[1+(1+2+\\dots+n)=\\frac{n^2+n+2}2\\]",
      "Its proof: base \\(\\frac{1+1+2}2=2\\). One more line adds \\(k+1\\) regions: \\[\\frac{k^2+k+2}2+(k+1)\\] \\[=\\frac{(k+1)^2+(k+1)+2}2\\]",
      "<b>Handshakes</b>: n scientists (n ≥ 2) all shake hands with each other. Two make 1 handshake, three make 3, and a new person adds k handshakes to a group of k. So the number is \\(\\frac{n(n-1)}2\\) ‡, and the step is \\[\\frac{k(k-1)}2+k=\\frac{(k+1)k}2\\]"
     ],
     "fig": [
      "la-ind-poly"
     ],
     "figAt": {
      "la-ind-poly": 2
     },
     "figH": {
      "la-ind-poly": "One more vertex: count the new diagonals"
     }
    },
    {
     "h": "Book: geometric sum and the binomial theorem",
     "pts": [
      "<b>Geometric sum</b>, for x ≠ 1: \\[1+x+x^2+\\dots+x^n=\\frac{x^{n+1}-1}{x-1}\\] x ≠ 1 is only there to avoid dividing by zero. Base, n = 1: \\(\\frac{x^2-1}{x-1}=x+1\\).",
      "Step, add \\(x^{k+1}\\): \\[\\frac{x^{k+1}-1}{x-1}+x^{k+1}\\] \\[=\\frac{x^{k+1}-1+x^{k+2}-x^{k+1}}{x-1}\\] \\[=\\frac{x^{k+2}-1}{x-1}\\] With x = 2 and last power n − 1 this is Example 4.",
      "<b>The binomial theorem</b>: for an integer n &gt; 0, \\[(x+a)^n=x^n+nx^{n-1}a\\] \\[+\\frac{n(n-1)}{2!}x^{n-2}a^2+\\dots\\] \\[+nxa^{n-1}+a^n\\] For example \\((x+a)^3=x^3+3x^2a+3xa^2+a^3\\). In short: \\((x+a)^n=\\sum_{r=0}^{n}{}^nC_r\\,x^ra^{n-r}\\).",
      "Its proof: base, both sides are \\(x+a\\). Step: write \\((x+a)^{k+1}=(x+a)(x+a)^k\\), use the hypothesis for \\((x+a)^k\\), multiply by x and by a, and add the like terms. For example the coefficient of \\(x^{k-1}a^2\\) is \\[\\frac{k(k-1)}2+k=\\frac{(k+1)k}2\\]"
     ]
    },
    {
     "h": "How to write the proof, and the usual mistakes",
     "pts": [
      "<b>Five lines to write every time</b>: (1) \\(P_n\\) is the given formula. (2) Base case, both sides calculated separately. (3) Assume \\(P_k\\) is true, written out. (4) State \\(P_{k+1}\\) and get from its left side to its right side. (5) \"By mathematical induction, \\(P_n\\) is true for all natural numbers n.\"",
      "<b>Mistake 1</b>: adding the wrong new term. The new term is the last term with k + 1 in place of n: for \\(3n-2\\) it is \\(3k+1\\), not \\(3k-1\\).",
      "<b>Mistake 2</b>: starting from \\(P_{k+1}\\) as if it were already true. You assume only \\(P_k\\); \\(P_{k+1}\\) is the goal.",
      "<b>Mistake 3</b>: leaving out the base case. The inductive step alone can work for a false formula: if \\(2+4+\\dots+2k=k(k+1)+5\\) were true, then adding \\(2(k+1)\\) gives \\((k+1)(k+2)+5\\); but at n = 1 it says 2 = 7 ‡.",
      "<b>Tip</b>: look for a common factor such as \\((k+1)\\) before you expand. If you do not see it, expand both sides and show that they are the same."
     ],
     "fig": [
      "la-ind-broken"
     ],
     "figAt": {
      "la-ind-broken": 4
     },
     "figH": {
      "la-ind-broken": "Find the broken line"
     }
    }
   ],
   "cards": [
    [
     "What does the name \\(P_n\\) mean?",
     "\\(P_n\\) is the statement (conjecture) to be proved; the subscript n means that it depends on n."
    ],
    [
     "The principle of mathematical induction",
     "If (1) \\(P_1\\) is true, and (2) for all positive integers k, \\(P_{k+1}\\) can be shown to be true if \\(P_k\\) is assumed to be true, then \\(P_n\\) is true for all natural numbers n."
    ],
    [
     "The two key pieces of a proof by induction",
     "1. Proof of the base case: \\(P_1\\) is true. 2. Use of the induction hypothesis (the assumption that \\(P_k\\) is true) to show that \\(P_{k+1}\\) is true."
    ],
    [
     "Base case (initial step)",
     "Prove that the statement is true for n = 1, or for n = a if the statement is for all n ≥ a."
    ],
    [
     "Induction hypothesis",
     "The assumption that \\(P_k\\) is true, for a general value of k."
    ],
    [
     "The three stages of the inductive step (book)",
     "Stage 1: write the statement for n = k (assume it). Stage 2: write it for n = k + 1 (to be proved). Stage 3: prove Stage 2 using Stage 1."
    ],
    [
     "Replace k with k + 1 in \\(3^k-1\\)",
     "\\(3^{k+1}-1\\)"
    ],
    [
     "Replace k with k + 1 in \\(\\frac{k(k+1)(2k+1)}6\\)",
     "\\(\\frac{(k+1)(k+2)(2k+3)}6\\)"
    ],
    [
     "Sum of the first n even integers",
     "\\(2+4+\\dots+2n=n(n+1)\\)"
    ],
    [
     "Sum of the first n positive integers",
     "\\(1+2+\\dots+n=\\frac{n(n+1)}2\\)"
    ],
    [
     "Sum of the first n odd numbers",
     "\\(1+3+5+\\dots+(2n-1)=n^2\\)"
    ],
    [
     "Sum of powers of 2 from 1 to \\(2^{n-1}\\)",
     "\\(1+2+2^2+\\dots+2^{n-1}=2^n-1\\)"
    ],
    [
     "Sum \\(2^1+2^2+\\dots+2^n\\)",
     "\\(2^{n+1}-2\\)"
    ],
    [
     "Sum of the first n squares",
     "\\(1^2+2^2+\\dots+n^2=\\frac{n(n+1)(2n+1)}6\\)"
    ],
    [
     "Sum of the first n cubes",
     "\\(1^3+2^3+\\dots+n^3=\\frac{n^2(n+1)^2}4\\)"
    ],
    [
     "Sum \\(1\\cdot2+2\\cdot3+\\dots+n(n+1)\\)",
     "\\(\\frac{n(n+1)(n+2)}3\\)"
    ],
    [
     "Sum \\(\\frac1{1\\cdot2}+\\frac1{2\\cdot3}+\\dots+\\frac1{n(n+1)}\\)",
     "\\(\\frac n{n+1}\\)"
    ],
    [
     "Number of diagonals of a convex polygon with n vertices",
     "\\(\\frac12n(n-3)\\), for n ≥ 4"
    ],
    [
     "Number of non-empty subsets of a set of n elements",
     "\\(2^n-1\\)"
    ],
    [
     "Why is checking many cases not a proof?",
     "A later case can fail: \\(2^p-1\\) is prime for p = 2, 3, 5, 7, but \\(2^{11}-1=2047=23\\times89\\) is not."
    ]
   ],
   "qa": [
    [
     "Prove that for every natural number n: \\(1^2+2^2+3^2+\\dots+n^2=\\frac{n(n+1)(2n+1)}6\\).",
     "Base case, n = 1: left side 1, right side \\(\\frac{1\\cdot2\\cdot3}6=1\\). True. Induction hypothesis: assume \\(1^2+2^2+\\dots+k^2=\\frac{k(k+1)(2k+1)}6\\). To prove: the sum up to \\((k+1)^2\\) is \\(\\frac{(k+1)(k+2)(2k+3)}6\\). Left side: \\[\\frac{k(k+1)(2k+1)}6+(k+1)^2\\] \\[=\\frac{(k+1)[k(2k+1)+6(k+1)]}6\\] \\[=\\frac{(k+1)(2k^2+7k+6)}6\\] \\[=\\frac{(k+1)(k+2)(2k+3)}6\\] This is the right side for k + 1, so by mathematical induction the formula is true for all natural numbers n.",
     "Sheet 5"
    ],
    [
     "Prove that \\(1\\cdot2+2\\cdot3+3\\cdot4+\\dots+n(n+1)=\\frac{n(n+1)(n+2)}3\\).",
     "Base case, n = 1: left side \\(1\\cdot2=2\\), right side \\(\\frac{1\\cdot2\\cdot3}3=2\\). True. Assume it for k: the sum up to \\(k(k+1)\\) is \\(\\frac{k(k+1)(k+2)}3\\). The next term is \\((k+1)(k+2)\\): \\[\\frac{k(k+1)(k+2)}3+(k+1)(k+2)\\] \\[=\\frac{(k+1)(k+2)(k+3)}3\\] This is the right side for k + 1. By mathematical induction it is true for all n.",
     "Sheet 5"
    ],
    [
     "Prove that \\(2^1+2^2+2^3+\\dots+2^n=2^{n+1}-2\\).",
     "Base case, n = 1: left side 2, right side \\(2^2-2=2\\). True. Assume \\(2^1+\\dots+2^k=2^{k+1}-2\\). Add the next term \\(2^{k+1}\\): \\[2^{k+1}-2+2^{k+1}=2\\cdot2^{k+1}-2=2^{k+2}-2\\] This is \\(2^{(k+1)+1}-2\\), the right side for k + 1. By mathematical induction it is true for all n.",
     "Sheet 5"
    ],
    [
     "Prove that for every natural number n: \\(\\sum_{i=1}^{n}(8i-5)=4n^2-n\\).",
     "Base case, n = 1: \\(8-5=3\\) and \\(4-1=3\\). True. Assume \\(\\sum_{i=1}^{k}(8i-5)=4k^2-k\\). The next term is \\(8(k+1)-5=8k+3\\): \\[4k^2-k+8k+3=4k^2+7k+3\\] The right side for k + 1 is \\(4(k+1)^2-(k+1)=4k^2+8k+4-k-1=4k^2+7k+3\\). They are equal, so by mathematical induction the formula is true for all n.",
     "Sheet 5"
    ],
    [
     "Prove by induction that \\(1+4+7+\\dots+(3n-2)=\\frac{n(3n-1)}2\\).",
     "Base case, n = 1: left side 1, right side \\(\\frac{1\\cdot2}2=1\\). True. Assume it for k. The next term is \\(3(k+1)-2=3k+1\\): \\[\\frac{k(3k-1)}2+3k+1=\\frac{3k^2+5k+2}2\\] \\[=\\frac{(k+1)(3k+2)}2\\] The right side for k + 1 is \\(\\frac{(k+1)(3(k+1)-1)}2=\\frac{(k+1)(3k+2)}2\\). They are equal, so the formula is true for all natural numbers n.",
     "Lecture exercise 7"
    ],
    [
     "Prove by induction that \\(\\frac1{1\\cdot2}+\\frac1{2\\cdot3}+\\dots+\\frac1{n(n+1)}=\\frac n{n+1}\\).",
     "Base case, n = 1: \\(\\frac1{1\\cdot2}=\\frac12\\) and \\(\\frac1{1+1}=\\frac12\\). True. Assume the sum up to k is \\(\\frac k{k+1}\\). Add \\(\\frac1{(k+1)(k+2)}\\): \\[\\frac{k(k+2)+1}{(k+1)(k+2)}=\\frac{(k+1)^2}{(k+1)(k+2)}\\] \\[=\\frac{k+1}{k+2}\\] This is the right side for k + 1. By mathematical induction it is true for all n.",
     "Lecture exercise 12"
    ],
    [
     "State the principle of mathematical induction and its two key pieces.",
     "Let n be a natural number and \\(P_n\\) a statement that depends on n. If (1) \\(P_1\\) is true, and (2) for all positive integers k, \\(P_{k+1}\\) can be shown to be true if \\(P_k\\) is assumed to be true, then \\(P_n\\) is true for all natural numbers n. The two key pieces: proof of the base case, and use of the induction hypothesis (\\(P_k\\) is true) to show that \\(P_{k+1}\\) is true."
    ],
    [
     "Prove that for every integer n ≥ 2, \\(n^3-n\\) is a multiple of 6.",
     "Base case, n = 2: \\(8-2=6\\). True. Assume \\(k^3-k=6m\\) for some integer m. Then \\[(k+1)^3-(k+1)=(k^3-k)+3k(k+1)\\] The product \\(k(k+1)\\) of two consecutive integers is even, say \\(2l\\), so the result is \\(6m+6l=6(m+l)\\), a multiple of 6. By mathematical induction it is true for all n ≥ 2.",
     "Book exercise 3"
    ]
   ],
   "quiz": [
    {
     "q": "\\(P_n\\): the sum of the first n even integers is \\(n(n+1)\\). What does \\(P_8\\) say?",
     "o": [
      [
       "The sum of the first 8 even integers is 64",
       "This is \\(8\\cdot8\\): the second factor must be n + 1 = 9, not n."
      ],
      [
       "The sum of the first 8 even integers is 72",
       "Correct. Put 8 in place of every n in n(n + 1): \\(8\\cdot9=72\\)."
      ],
      [
       "The sum of the first 8 even integers is 56",
       "This is \\(8\\cdot7\\), from \\(n(n-1)\\) with the wrong sign in the second factor."
      ],
      [
       "The sum of the first 8 even integers is 36",
       "This is \\(\\frac{8\\cdot9}2\\), the sum of the first 8 positive integers, not of the even ones."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Replace k with k + 1 in \\(\\frac{k(k+1)(2k+1)}6\\).",
     "o": [
      [
       "\\(\\frac{(k+1)(k+2)(2k+2)}6\\)",
       "The last bracket is wrong: \\(2(k+1)+1=2k+2+1=2k+3\\); the + 1 was dropped."
      ],
      [
       "\\(\\frac{(k+1)(k+1)(2k+3)}6\\)",
       "The middle factor did not change: \\(k+1\\) must become \\((k+1)+1=k+2\\)."
      ],
      [
       "\\(\\frac{k(k+1)(2k+1)}6+1\\)",
       "This adds 1 to the whole expression. We must replace k itself inside it."
      ],
      [
       "\\(\\frac{(k+1)(k+2)(2k+3)}6\\)",
       "Correct. Every k became k + 1: \\((k+1)+1=k+2\\) and \\(2(k+1)+1=2k+3\\)."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "Replace k by k + 1 in \\(2k(k+2)\\).",
     "o": [
      [
       "\\(2(k+1)(k+3)\\)",
       "Correct. The first k becomes \\(k+1\\), and \\(k+2\\) becomes \\((k+1)+2=k+3\\)."
      ],
      [
       "\\(2(k+1)(k+2)\\)",
       "Only the first k was replaced; the k inside the bracket must change too."
      ],
      [
       "\\((2k+1)(k+3)\\)",
       "Brackets were forgotten: 2 multiplies the whole of \\(k+1\\), which gives \\(2k+2\\)."
      ],
      [
       "\\(2k(k+3)\\)",
       "Only the bracket was changed; the k in front of it must become \\(k+1\\) too."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "To prove \\(1+2+3+4+\\dots+n=\\frac{n^2+n}2\\) by induction, what must be shown for n = k + 1?",
     "o": [
      [
       "\\(1+2+\\dots+k=\\frac{k^2+k}2\\)",
       "This is \\(P_k\\), the induction hypothesis. It is assumed, not shown."
      ],
      [
       "\\(1+2+\\dots+k+(k+1)=\\frac{k^2+k+1}2\\)",
       "The right side is wrong: k + 1 must replace every k, not be added as a 1 on top."
      ],
      [
       "\\(1+2+\\dots+k+(k+1)=\\frac{(k+1)(k+2)}2\\)",
       "Correct. \\(\\frac{(k+1)^2+(k+1)}2=\\frac{(k+1)(k+2)}2\\), and the last term is k + 1."
      ],
      [
       "\\(1=\\frac{1^2+1}2\\)",
       "This is the base case \\(P_1\\), the first piece of the proof and not the step."
      ]
     ],
     "a": 2,
     "src": "Sheet 5"
    },
    {
     "q": "In the proof of \\(\\sum_{i=1}^{n}(8i-5)=4n^2-n\\), which term is added to go from \\(P_k\\) to \\(P_{k+1}\\)?",
     "o": [
      [
       "\\(8k-5\\)",
       "This is the kth term, which is already inside the sum of \\(P_k\\)."
      ],
      [
       "\\(8k-4\\)",
       "This adds 1 to the kth term, but the terms grow by 8 each time."
      ],
      [
       "\\(8k+13\\)",
       "The sign of 5 was changed: \\(8(k+1)-5\\) is \\(8k+8-5\\), not \\(8k+8+5\\)."
      ],
      [
       "\\(8k+3\\)",
       "Correct. Put i = k + 1 in the general term: \\(8(k+1)-5=8k+8-5=8k+3\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet 5"
    },
    {
     "q": "What is the base case (n = 1) of \\(2^1+2^2+2^3+\\dots+2^n=2^{n+1}-2\\)?",
     "o": [
      [
       "\\(1=2^1-1\\)",
       "This is the base case of Example 4, where the sum starts at 1 and not at 2."
      ],
      [
       "\\(2=2^2-2\\)",
       "Correct. The left side has the single term \\(2^1=2\\) and the right side is \\(4-2=2\\)."
      ],
      [
       "\\(2=2^1-2\\)",
       "The right side here is 0. The power must be n + 1 = 2, not n = 1."
      ],
      [
       "\\(2+4=2^3-2\\)",
       "This is true, but it is the case n = 2, not the first case."
      ]
     ],
     "a": 1,
     "src": "Sheet 5"
    },
    {
     "q": "In exercise 7, \\(1+4+7+\\dots+(3n-2)=\\frac{n(3n-1)}2\\), what is the right side of \\(P_{k+1}\\)?",
     "o": [
      [
       "\\(\\frac{(k+1)(3k-1)}2\\)",
       "Only the first n was replaced; the n inside the bracket is still k."
      ],
      [
       "\\(\\frac{(k+1)(3k)}2\\)",
       "Here 3n − 1 was read as 3k + 1 − 1; the 3 must multiply the whole of k + 1."
      ],
      [
       "\\(\\frac{(k+1)(3k+2)}2\\)",
       "Correct. Both n's are replaced by k + 1, and \\(3(k+1)-1=3k+3-1=3k+2\\)."
      ],
      [
       "\\(\\frac{(k+1)(3k+4)}2\\)",
       "The sign of the 1 changed: it is \\(3(k+1)-1\\), not \\(3(k+1)+1\\)."
      ]
     ],
     "a": 2,
     "src": "Lecture exercise"
    },
    {
     "q": "In exercise 8, \\(5+4+3+\\dots+(6-n)=\\frac12n(11-n)\\), what is the (k + 1)th term?",
     "o": [
      [
       "\\(5-k\\)",
       "Correct. \\(6-(k+1)=6-k-1=5-k\\): the minus sign acts on both parts."
      ],
      [
       "\\(7-k\\)",
       "The bracket was opened as 6 − k + 1; the minus must act on the 1 as well."
      ],
      [
       "\\(6-k\\)",
       "This is the kth term; the next one is smaller by 1."
      ],
      [
       "\\(6+k\\)",
       "The terms go down (5, 4, 3, ...), so k cannot be added."
      ]
     ],
     "a": 0,
     "src": "Lecture exercise"
    },
    {
     "q": "Which statement is the <b>induction hypothesis</b>?",
     "o": [
      [
       "\\(P_1\\) is proved to be true by direct substitution",
       "This is the base case. It is proved, not assumed."
      ],
      [
       "\\(P_k\\) is assumed to be true for a general value of k",
       "Correct. It is the assumption used to show that \\(P_{k+1}\\) is true."
      ],
      [
       "\\(P_{k+1}\\) is assumed to be true for a general value of k",
       "\\(P_{k+1}\\) is the goal of the step; assuming it would be circular."
      ],
      [
       "\\(P_n\\) is checked for many values of n",
       "Checking values is not a hypothesis and proves nothing for all n."
      ]
     ],
     "a": 1
    },
    {
     "q": "The table 2² − 1 = 3, 2³ − 1 = 7, 2⁵ − 1 = 31, 2⁷ − 1 = 127 gives only primes. What does the case p = 11 show?",
     "o": [
      [
       "The statement is true, because five cases are now checked",
       "The fifth case fails, and no number of cases would be a proof anyway."
      ],
      [
       "The statement is false, because 11 is not a prime number",
       "11 is a prime number; it is the value \\(2^{11}-1\\) that is not prime."
      ],
      [
       "Nothing, because 2047 is also a prime number",
       "2047 is not prime: it is divisible by 23 and by 89."
      ],
      [
       "The statement is false, because 2047 = 23 × 89",
       "Correct. One counterexample is enough to make a general statement false."
      ]
     ],
     "a": 3
    },
    {
     "q": "For the statement \"\\(2^n\\ge n^2\\) for all n ≥ 4\", the initial step is done at",
     "o": [
      [
       "n = 4, where 16 ≥ 16",
       "Correct. The statement starts at 4, so the initial step is at 4, and both sides are 16."
      ],
      [
       "n = 1, where 2 ≥ 1",
       "The statement does not start at 1; between 1 and 4 it fails (at n = 3)."
      ],
      [
       "n = 3, where 8 ≥ 9",
       "8 ≥ 9 is false, which is exactly why the statement starts later."
      ],
      [
       "n = 5, where 32 ≥ 25",
       "True, but then the case n = 4 stays without a proof."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the step for \\(1+2+2^2+\\dots+2^{n-1}=2^n-1\\), what is \\((2^k-1)+2^k\\)?",
     "o": [
      [
       "\\(2^{2k}-1\\)",
       "The powers were added as in a product; \\(2^k+2^k\\) is \\(2\\cdot2^k\\)."
      ],
      [
       "\\(4^k-1\\)",
       "The bases were added; \\(2^k+2^k\\) is not \\(4^k\\) (for k = 2 it is 8, not 16)."
      ],
      [
       "\\(2^{k+1}-1\\)",
       "Correct. Two equal powers added: \\(2^k+2^k=2\\cdot2^k=2^{k+1}\\), and the −1 stays."
      ],
      [
       "\\(2^{k+1}-2\\)",
       "The −1 appears once only; it is not doubled with the powers."
      ]
     ],
     "a": 2
    },
    {
     "q": "Calculate \\(1+2+2^2+\\dots+2^9\\) with the formula of Example 4.",
     "o": [
      [
       "511",
       "This is \\(2^9-1\\): the last power is n − 1, so n is 10 and not 9."
      ],
      [
       "1022",
       "This is \\(2^{10}-2\\), the sum that starts at \\(2^1\\) instead of 1."
      ],
      [
       "1024",
       "This is only \\(2^{10}\\): the −1 of the formula \\(2^n-1\\) was forgotten."
      ],
      [
       "1023",
       "Correct. The last power is n − 1 = 9, so n = 10 and \\(2^{10}-1=1023\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "True or False: if the inductive step is proved but the base case is not checked, the statement is proved for all natural numbers.",
     "o": [
      [
       "True",
       "Both pieces are needed: the step only says \"if \\(P_k\\) then \\(P_{k+1}\\)\", it does not say that any \\(P_k\\) is true."
      ],
      [
       "False",
       "Correct. Without \\(P_1\\) there is nothing to start from; a false formula can still pass the step."
      ]
     ],
     "a": 1
    },
    {
     "q": "In a polygon with k vertices a new vertex is added. How many <b>new</b> diagonals appear?",
     "o": [
      [
       "\\(k-2\\)",
       "These are only the ones from the new vertex; the old side \\(P_1P_k\\) also becomes a diagonal."
      ],
      [
       "\\(k-1\\)",
       "Correct. \\(k-2\\) from the new vertex, plus the old side \\(P_1P_k\\) that becomes a diagonal."
      ],
      [
       "\\(k\\)",
       "The new vertex cannot make a diagonal with its two neighbours, so k is too many."
      ],
      [
       "\\(k-3\\)",
       "This is the number of diagonals from one vertex of the old polygon."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the mathematical induction we replace k with",
     "o": [
      [
       "\\(k\\)",
       "Nothing would change: P(k) is the assumption itself, not the next step."
      ],
      [
       "\\(k+1\\)",
       "Correct. We assume \\(P_k\\) and prove \\(P_{k+1}\\), so k is replaced by k + 1. (L4, Principle of Mathematical Induction, Example 1)"
      ],
      [
       "\\(1\\)",
       "The value 1 is used in the base case for n, not to replace k in the inductive step."
      ],
      [
       "\\(2k\\)",
       "2k jumps over many integers; the proof must go to the very next one."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "The sum of the first k even integers is",
     "o": [
      [
       "\\(k(k+2)\\)",
       "For k = 1 it gives 3, but the first even integer is 2 (this is the sum 3 + 5 + ... )."
      ],
      [
       "\\(k(k+1)\\)",
       "Correct. \\(2+4+6+\\dots+2k=k(k+1)\\). For k = 3: 2 + 4 + 6 = 12 = 3 × 4. (L4, Example 2)"
      ],
      [
       "\\(k(k-1)\\)",
       "For k = 1 it gives 0, but the first even integer is 2."
      ],
      [
       "\\(k(k-4)\\)",
       "For k = 1 it gives -3, and a sum of positive integers cannot be negative."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 5,
   "title": "Determinants",
   "notes": [
    {
     "h": "Before you start: what a matrix is",
     "pts": [
      "A <b>matrix</b> is a table of numbers written between square brackets. A horizontal line of numbers is a <b>row</b>, a vertical line is a <b>column</b>. Lecture 8 studies matrices in full; here you need only the words of this section. \\[A=\\begin{bmatrix}9&8&7\\\\6&5&4\\\\3&2&2\\end{bmatrix}\\]",
      "The <b>element</b> \\(a_{ij}\\) stands in row i and column j: the row number comes first. In the matrix above \\(a_{12}=8\\) and \\(a_{31}=3\\).",
      "<b>Size</b> \\(m\\times n\\) means m rows and n columns. A <b>square</b> matrix has as many rows as columns (2×2, 3×3, n×n). <b>Only a square matrix has a determinant.</b>",
      "The <b>main diagonal</b> goes from the top left corner to the bottom right corner: \\(a_{11},a_{22},a_{33}\\). Above it is 9, 5, 2.",
      "The <b>transpose</b> \\(A^T\\) is the matrix after its rows become columns: \\[A=\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}\\ \\Rightarrow\\ A^T=\\begin{bmatrix}1&3\\\\2&4\\end{bmatrix}\\]",
      "<b>Do not mix the two signs.</b> Square brackets \\(\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}\\) are a matrix, a table. Straight bars \\(\\begin{vmatrix}1&2\\\\3&4\\end{vmatrix}\\) are its determinant, <b>one number</b>."
     ]
    },
    {
     "h": "Determinant of a 2×2 matrix",
     "pts": [
      "The determinant of the matrix \\(A=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}\\), denoted by \\(|A|\\) or \\(\\det(A)\\), is given by \\[|A|=\\det(A)=\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc\\] The book writes it as well as \\(\\Delta_A\\) and calls it a determinant of order 2.",
      "In words: the product of the elements on the <b>main diagonal minus</b> the product of the elements on the <b>other diagonal</b>. The order matters: \\(bc-ad\\) gives the answer with the wrong sign.",
      "<b>Lecture example</b>: \\[\\begin{vmatrix}3&4\\\\-1&2\\end{vmatrix}=(3)(2)-(4)(-1)\\]\\[=6+4=10\\] Put every number in brackets, so that minus times minus is not lost.",
      "<b>Sheet 6</b>, all six 2×2 determinants, are solved in the table above. In n) both products are large: \\((-27)(-13)=351\\) and \\((54)(24)=1296\\), so \\(351-1296=-945\\)."
     ],
     "table": [
      [
       "Sheet 6",
       "M",
       "ad − bc",
       "|M|"
      ],
      [
       "a",
       "\\(\\begin{bmatrix}1&-1\\\\-2&1\\end{bmatrix}\\)",
       "\\(1-2\\)",
       "\\(-1\\)"
      ],
      [
       "b",
       "\\(\\begin{bmatrix}15&10\\\\3&2\\end{bmatrix}\\)",
       "\\(30-30\\)",
       "0"
      ],
      [
       "g",
       "\\(\\begin{bmatrix}3&4\\\\2&-5\\end{bmatrix}\\)",
       "\\(-15-8\\)",
       "\\(-23\\)"
      ],
      [
       "h",
       "\\(\\begin{bmatrix}17&-11\\\\6&-3\\end{bmatrix}\\)",
       "\\(-51+66\\)",
       "15"
      ],
      [
       "m",
       "\\(\\begin{bmatrix}0&-2\\\\6&30\\end{bmatrix}\\)",
       "\\(0+12\\)",
       "12"
      ],
      [
       "n",
       "\\(\\begin{bmatrix}-27&54\\\\24&-13\\end{bmatrix}\\)",
       "\\(351-1296\\)",
       "\\(-945\\)"
      ]
     ],
     "fig": [
      "la-cross"
     ],
     "figAt": {
      "la-cross": 2
     },
     "figH": {
      "la-cross": "Your own numbers in ad − bc"
     }
    },
    {
     "h": "Determinant of a 3×3 matrix by the first row",
     "pts": [
      "The slide's formula: \\[|A|=\\begin{vmatrix}a_{11}&a_{12}&a_{13}\\\\a_{21}&a_{22}&a_{23}\\\\a_{31}&a_{32}&a_{33}\\end{vmatrix}\\]\\[=a_{11}\\begin{vmatrix}a_{22}&a_{23}\\\\a_{32}&a_{33}\\end{vmatrix}-a_{12}\\begin{vmatrix}a_{21}&a_{23}\\\\a_{31}&a_{33}\\end{vmatrix}\\]\\[+\\,a_{13}\\begin{vmatrix}a_{21}&a_{22}\\\\a_{31}&a_{32}\\end{vmatrix}\\]",
      "<b>How to do it</b>: (1) take the first element of row 1, cover its row and its column, and multiply it by the 2×2 determinant that is left; (2) do the same with the second element, but with a <b>minus</b>; (3) the same with the third element, with a plus; (4) add.",
      "<b>Signs</b>: plus, minus, plus. This minus belongs to the place, so if the second element is itself negative the two minuses make a plus: \\(-(-6)(7)=+42\\).",
      "<b>Lecture example</b>: \\[\\begin{vmatrix}9&8&7\\\\6&5&4\\\\3&2&2\\end{vmatrix}\\]\\[=9\\begin{vmatrix}5&4\\\\2&2\\end{vmatrix}-8\\begin{vmatrix}6&4\\\\3&2\\end{vmatrix}+7\\begin{vmatrix}6&5\\\\3&2\\end{vmatrix}\\]\\[=(9)(2)-(8)(0)+(7)(-3)\\]\\[=18-0-21=-3\\]",
      "<b>Sheet 6 i)</b> (also a final question): \\[\\begin{vmatrix}1&1&2\\\\2&3&1\\\\3&4&-5\\end{vmatrix}\\]\\[=1(-15-4)-1(-10-3)+2(8-9)\\]\\[=-19+13-2=-8\\]",
      "<b>Sheet 6 d)</b>, with negative elements: \\[\\begin{vmatrix}1&-6&5\\\\2&2&5\\\\-1&-4&1\\end{vmatrix}\\]\\[=1(2+20)-(-6)(2+5)+5(-8+2)\\]\\[=22+42-30=34\\]"
     ],
     "fig": [
      "la-expand"
     ],
     "figAt": {
      "la-expand": 3
     },
     "figH": {
      "la-expand": "Cross out, multiply, add: the first row"
     }
    },
    {
     "h": "The diagonal rule for a 3×3 determinant",
     "pts": [
      "The course book and the section use a second way for a third order determinant: <b>repeat the first and second columns at the right</b> of the array, then multiply along the diagonals, three elements each time.",
      "The figure: three diagonals going <b>down to the right</b> are taken with plus, three diagonals going <b>down to the left</b> are taken with minus. \\[\\det A=a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}\\]\\[+\\,a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}\\]\\[-\\,a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}\\]",
      "<b>Book example</b>: \\[\\begin{vmatrix}-1&-2&3\\\\2&3&4\\\\-3&2&-1\\end{vmatrix}\\] Written with the two repeated columns: \\[\\begin{array}{ccc|cc}-1&-2&3&-1&-2\\\\2&3&4&2&3\\\\-3&2&-1&-3&2\\end{array}\\]\\[=(3+24+12)-(-27-8+4)\\]\\[=39-(-31)=70\\]",
      "<b>Check with the first row</b>: \\(-1(-3-8)+2(-2+12)+3(4+9)\\) \\(=11+20+39=70\\). Both ways always give the same number, so use one to check the other.",
      "<b>This rule is only for 3×3.</b> For a 4×4 determinant use the expansion by a row, or reduce it to triangular form ‡."
     ],
     "fig": [
      "la-diagrule"
     ],
     "figAt": {
      "la-diagrule": 2
     },
     "figH": {
      "la-diagrule": "The six diagonals, one by one"
     }
    },
    {
     "h": "Minors, cofactors and the expansion along any row",
     "pts": [
      "<b>Minor</b> \\(M_{ik}\\) (book): the determinant that remains after deleting the ith row and the kth column. Its order is one less than the order of \\(|A|\\).",
      "<b>Cofactor</b> \\(A_{ik}\\): the minor with its sign, \\[A_{ik}=(-1)^{i+k}M_{ik}\\] If \\(i+k\\) is even the sign is plus, if it is odd the sign is minus.",
      "The signs of the places make a chessboard that starts with plus: \\[\\begin{bmatrix}+&-&+\\\\-&+&-\\\\+&-&+\\end{bmatrix}\\]",
      "<b>Book example</b>: in a 4×4 array with \\(i=2,\\ k=3\\): \\[A_{23}=(-1)^5M_{23}=-M_{23}\\] where \\(M_{23}\\) is the 3×3 determinant left after deleting row 2 and column 3.",
      "<b>Laplace's expansion</b>: a determinant of any order can be expanded along any row (or column): \\[|A|=\\sum_{k=1}^{n}a_{ik}A_{ik}\\] For a fourth order determinant and its second row: \\[|A|=a_{21}A_{21}+a_{22}A_{22}\\]\\[+\\,a_{23}A_{23}+a_{24}A_{24}\\]",
      "So an order n determinant becomes order \\(n-1\\) determinants, then order \\(n-2\\), and the process is continued until the value is obtained. The first-row formula of the slides is the case \\(i=1\\).",
      "<b>Save time</b>: choose the row or column with the most zeros. Sheet 6 j) by the first column, where the last element is 0: \\[\\begin{vmatrix}15&4&8\\\\-12&-7&5\\\\0&-5&15\\end{vmatrix}\\]\\[=15\\begin{vmatrix}-7&5\\\\-5&15\\end{vmatrix}-(-12)\\begin{vmatrix}4&8\\\\-5&15\\end{vmatrix}\\]\\[=15(-80)+12(100)=0\\]"
     ],
     "fig": [
      "la-cofactor"
     ],
     "figAt": {
      "la-cofactor": 4
     },
     "figH": {
      "la-cofactor": "Tap an element: its minor and its cofactor"
     }
    },
    {
     "h": "Properties of determinants: rows and columns",
     "pts": [
      "<b>1. Transpose.</b> The determinant of a matrix and its transpose are equal: \\(|A^T|=|A|\\). \\[\\begin{vmatrix}1&2\\\\3&4\\end{vmatrix}=\\begin{vmatrix}1&3\\\\2&4\\end{vmatrix}=-2\\] So every rule about rows is true for columns too.",
      "<b>2. Interchange.</b> If a matrix B results from a matrix A by interchanging two rows (columns) of A, then \\(|B|=-|A|\\). \\[\\begin{vmatrix}1&2\\\\3&4\\end{vmatrix}=-\\begin{vmatrix}3&4\\\\1&2\\end{vmatrix}\\]",
      "<b>3. Equal rows.</b> If two rows (columns) of A are equal, then \\(|A|=0\\). \\[\\begin{vmatrix}1&3\\\\1&3\\end{vmatrix}=0,\\qquad \\begin{vmatrix}1&2&3\\\\0&1&4\\\\3&6&9\\end{vmatrix}=0\\] In the second example the rows are not equal but <b>proportional</b>: row 3 is 3 times row 1. Take the 3 out (rule 5) and two equal rows are left ‡.",
      "<b>4. Zero row.</b> If a row (column) of A consists entirely of zeros, then \\(|A|=0\\). \\[\\begin{vmatrix}1&3&4\\\\0&0&0\\\\2&4&1\\end{vmatrix}=0\\]",
      "<b>5. Multiply one row.</b> If B is obtained from A by multiplying <b>one</b> row (column) of A by a number r, then \\(|B|=r|A|\\). \\[\\begin{vmatrix}10&20\\\\3&4\\end{vmatrix}=10\\begin{vmatrix}1&2\\\\3&4\\end{vmatrix}\\]\\[=(10)(-2)=-20\\] Read from right to left it says: a common factor of one row can be taken out.",
      "<b>6. Add a multiple.</b> If B is obtained from A by adding a multiple of one row (column) of A to another row (column) of A, then \\(|B|=|A|\\). With \\(R_1+10R_2\\): \\[\\begin{vmatrix}1&2\\\\3&4\\end{vmatrix}=\\begin{vmatrix}31&42\\\\3&4\\end{vmatrix}=-2\\]"
     ],
     "fig": [
      "la-area"
     ],
     "figAt": {
      "la-area": 5
     },
     "figH": {
      "la-area": "Why the rules work: the area of a parallelogram ‡"
     }
    },
    {
     "h": "Triangular matrices, products, powers and inverses",
     "pts": [
      "<b>Triangular.</b> The determinant of an n×n <b>upper (lower) triangular</b> matrix is the product of its main diagonal entries. Upper triangular means all zeros below the main diagonal, lower means all zeros above it. \\[\\begin{vmatrix}1&3&6\\\\0&2&5\\\\0&0&4\\end{vmatrix}=(1)(2)(4)=8\\]",
      "<b>Diagonal.</b> The determinant of an n×n diagonal matrix (zeros everywhere outside the main diagonal) is also the product of its main diagonal entries. So the identity matrix I, with only ones on the diagonal, has \\(|I|=1\\).",
      "<b>Product</b>: \\(|AB|=|A|\\,|B|\\). <b>Power</b>: \\(|A^n|=|A|^n\\). (AB is the matrix product and \\(A^n\\) is A multiplied by itself n times; how to multiply is in Lecture 8. For these rules you need only the numbers \\(|A|\\) and \\(|B|\\).)",
      "<b>Inverse</b>: \\[|A^{-1}|=\\frac{1}{|A|}\\] \\(A^{-1}\\) is the matrix with \\(AA^{-1}=I\\) (Lecture 8). The rule follows from \\(|A|\\,|A^{-1}|=|I|=1\\).",
      "<b>Scalar multiple</b>: if A is an n×n matrix and r is a scalar (a number), then \\[|rA|=r^n|A|\\] because r multiplies <b>all</b> n rows, and each row gives one r. Compare with rule 5, where only one row is multiplied.",
      "<b>The most important one (red on the slide)</b>: A is <b>nonsingular</b> if and only if \\(|A|\\ne0\\). Nonsingular means that A has an inverse; a matrix with \\(|A|=0\\) is <b>singular</b>.",
      "<b>There is no rule for a sum</b>: \\(|A+B|\\) is not \\(|A|+|B|\\) in general (Example 3 below)."
     ],
     "table": [
      [
       "What you do to A",
       "The new determinant"
      ],
      [
       "take the transpose",
       "\\(|A|\\)"
      ],
      [
       "interchange two rows or two columns",
       "\\(-|A|\\)"
      ],
      [
       "multiply one row or column by r",
       "\\(r|A|\\)"
      ],
      [
       "multiply the whole n×n matrix by r",
       "\\(r^n|A|\\)"
      ],
      [
       "add a multiple of one row to another row",
       "\\(|A|\\)"
      ],
      [
       "raise A to the power n",
       "\\(|A|^n\\)"
      ],
      [
       "take the inverse",
       "\\(\\frac{1}{|A|}\\)"
      ]
     ],
     "fig": [
      "la-ops"
     ],
     "figAt": {
      "la-ops": 4
     },
     "figH": {
      "la-ops": "Do something to A: what happens to |A|?"
     }
    },
    {
     "h": "Lecture Examples 1 and 4: reduction to triangular form",
     "pts": [
      "<b>The idea</b>: use the row rules until all elements below the main diagonal are 0, then multiply the diagonal. Keep a list of the changes: an interchange gives a factor \\(-1\\), a factor taken out stays in front, adding a multiple changes nothing.",
      "<b>Example 1</b>: interchange \\(R_2\\leftrightarrow R_3\\). \\[\\begin{vmatrix}2&3&5&7\\\\0&0&3&4\\\\0&4&1&0\\\\0&0&0&-1\\end{vmatrix}\\]\\[=-\\begin{vmatrix}2&3&5&7\\\\0&4&1&0\\\\0&0&3&4\\\\0&0&0&-1\\end{vmatrix}\\]\\[=-(2)(4)(3)(-1)=24\\]",
      "<b>Example 4</b>: evaluate by reduction to triangular form \\[\\begin{vmatrix}1&-3&-4&-2\\\\-1&4&3&4\\\\2&-5&1&8\\\\0&1&0&-1\\end{vmatrix}\\] <b>Step 1</b>, make column 1 zero below the 1: \\(R_2+R_1\\) and \\(R_3-2R_1\\). \\[=\\begin{vmatrix}1&-3&-4&-2\\\\0&1&-1&2\\\\0&1&9&12\\\\0&1&0&-1\\end{vmatrix}\\]",
      "<b>Step 2</b>, column 2: \\(R_3-R_2\\) and \\(R_4-R_2\\). Then take the factor 10 out of row 3. \\[=\\begin{vmatrix}1&-3&-4&-2\\\\0&1&-1&2\\\\0&0&10&10\\\\0&0&1&-3\\end{vmatrix}\\]\\[=10\\begin{vmatrix}1&-3&-4&-2\\\\0&1&-1&2\\\\0&0&1&1\\\\0&0&1&-3\\end{vmatrix}\\]",
      "<b>Step 3</b>, column 3: \\(R_4-R_3\\). Now it is upper triangular. \\[=10\\begin{vmatrix}1&-3&-4&-2\\\\0&1&-1&2\\\\0&0&1&1\\\\0&0&0&-4\\end{vmatrix}\\]\\[=10(1)(1)(1)(-4)=-40\\]"
     ],
     "fig": [
      "la-triangle"
     ],
     "figAt": {
      "la-triangle": 4
     },
     "figH": {
      "la-triangle": "Down to a triangle, with the factor in front"
     }
    },
    {
     "h": "Lecture Examples 2, 3 and 5: using the properties",
     "pts": [
      "<b>Example 2</b>: A and B are <b>5×5</b> matrices with \\(|A|=8\\) and \\(|B|=2\\). (i) \\(|A^2|=|A|^2=8^2=64\\). (ii) \\(|-A|=(-1)^5|A|=-8\\), because \\(-A\\) is \\((-1)A\\).",
      "(iii) \\[|A^TB^{-1}|=|A^T|\\,|B^{-1}|\\]\\[=|A|\\cdot\\frac{1}{|B|}=\\frac82=4\\] (iv) \\[|2A^{-1}B^4A|=2^5\\,|A^{-1}|\\,|B^4|\\,|A|\\]\\[=32\\cdot\\frac{1}{|A|}\\cdot|B|^4\\cdot|A|\\]\\[=32\\,|B|^4=32\\cdot16=512\\]",
      "<b>Example 3</b>, true or false, with a reason. (i) If A and B are n×n matrices, then \\(|AB|=|BA|\\): <b>TRUE</b>. \\[|AB|=|A||B|=|B||A|=|BA|\\]",
      "(ii) If A and B are n×n matrices, then \\(|A+B|=|A|+|B|\\): <b>FALSE</b>, using a counterexample. \\[A=\\begin{bmatrix}1&0\\\\0&2\\end{bmatrix},\\quad B=\\begin{bmatrix}3&0\\\\0&4\\end{bmatrix}\\]\\[|A+B|=\\begin{vmatrix}4&0\\\\0&6\\end{vmatrix}=24\\] but \\(|A|+|B|=2+12=14\\).",
      "(iii) If A and B are n×n matrices such that \\(AB^2=I_n\\), then A is nonsingular: <b>TRUE</b>. \\[|AB^2|=|I_n|\\ \\Rightarrow\\ |A|\\,|B|^2=1\\] so \\(|A|\\ne0\\). (The slide starts this line with \\(|AB^2|=I_n\\); the bars are missing on the right side: a number cannot equal a matrix ‡.)",
      "<b>Example 5</b>: \\[\\text{If }\\begin{vmatrix}a&b&c\\\\d&e&f\\\\g&h&i\\end{vmatrix}=2,\\ \\text{find }\\begin{vmatrix}2g&a&3d\\\\2h&b&3e\\\\2i&c&3f\\end{vmatrix}\\] <b>Step 1</b>, transpose, the value stays: \\[\\begin{vmatrix}a&d&g\\\\b&e&h\\\\c&f&i\\end{vmatrix}=2\\]",
      "<b>Step 2</b>, two interchanges of columns, the sign changes twice: \\[\\begin{vmatrix}d&a&g\\\\e&b&h\\\\f&c&i\\end{vmatrix}=-2,\\quad \\begin{vmatrix}g&a&d\\\\h&b&e\\\\i&c&f\\end{vmatrix}=2\\] <b>Step 3</b>, column 1 times 2, then column 3 times 3: \\[2\\cdot2\\cdot3=12\\]"
     ]
    },
    {
     "h": "Sheet 6: the 3×3 determinants",
     "pts": [
      "The sheet asks: <b>find the determinant of the matrix M</b>. i) \\(-8\\), d) \\(34\\) and j) \\(0\\) are solved in the sections above; the other three follow, all by the first row.",
      "<b>c)</b> \\[\\begin{vmatrix}2&3&1\\\\-1&2&3\\\\3&2&-1\\end{vmatrix}\\]\\[=2(-2-6)-3(1-9)+1(-2-6)\\]\\[=-16+24-8=0\\] M is singular.",
      "<b>o)</b> \\[\\begin{vmatrix}1&2&4\\\\2&7&3\\\\3&1&-5\\end{vmatrix}\\]\\[=1(-35-3)-2(-10-9)+4(2-21)\\]\\[=-38+38-76=-76\\]",
      "<b>p)</b> \\[\\begin{vmatrix}-2&5&8\\\\-7&1&12\\\\-6&5&17\\end{vmatrix}\\]\\[=-2(17-60)-5(-119+72)\\]\\[+\\,8(-35+6)\\]\\[=86+235-232=89\\]",
      "The letters in the sheet jump (there is no e, f, k, l in this part); nothing is missing from our solution."
     ]
    },
    {
     "h": "Equations given by a determinant",
     "pts": [
      "<b>Method</b>: (1) expand the determinant, now with x inside; (2) put it equal to the right side; (3) collect everything on one side; (4) solve the equation in x; (5) put each root back to check. One of these is in each of the four finals we have.",
      "<b>Sheet 6 a)</b>, the exam favourite: \\[\\begin{vmatrix}6&2\\\\3&x\\end{vmatrix}=0\\ \\Rightarrow\\ 6x-6=0\\]\\[x=1\\] <b>f)</b> (also solved in the section): \\[\\begin{vmatrix}x-1&4\\\\1&x+2\\end{vmatrix}=0\\]\\[(x-1)(x+2)-4=0\\]\\[x^2+x-6=0\\]\\[(x-2)(x+3)=0\\] so \\(x=2\\) or \\(x=-3\\).",
      "<b>k)</b> \\[\\begin{vmatrix}x^2+1&x\\\\x(x-3)&x-2\\end{vmatrix}=0\\]\\[(x^2+1)(x-2)-x^2(x-3)=0\\]\\[x^3-2x^2+x-2-x^3+3x^2=0\\]\\[x^2+x-2=0\\]\\[(x-1)(x+2)=0\\] so \\(x=1\\) or \\(x=-2\\).",
      "<b>b)</b> \\[\\begin{vmatrix}x-1&x&x+2\\\\1&2&1\\\\1&x&2\\end{vmatrix}=0\\]\\[(x-1)(4-x)-x(2-1)+(x+2)(x-2)=0\\]\\[-x^2+5x-4-x+x^2-4=0\\]\\[4x-8=0,\\quad x=2\\]",
      "<b>c)</b> \\[\\begin{vmatrix}8&6&4\\\\x&5&5\\\\7&x&x-2\\end{vmatrix}=0\\]\\[8(-10)-6(x^2-2x-35)+4(x^2-35)=0\\]\\[-2x^2+12x-10=0\\]\\[x^2-6x+5=0\\]\\[(x-1)(x-5)=0\\] so \\(x=1\\) or \\(x=5\\).",
      "<b>g)</b> \\[\\begin{vmatrix}3&4&5\\\\7&7&7\\\\x&x+1&9\\end{vmatrix}=0\\] Take the 7 out of row 2, then use the first row: \\[3(8-x)-4(9-x)+5(1)=0\\]\\[24-3x-36+4x+5=0\\]\\[x-7=0,\\quad x=7\\]",
      "<b>h)</b> \\[\\begin{vmatrix}7&7&x+2\\\\4&x&x-3\\\\5&5&7\\end{vmatrix}=0\\]\\[7(2x+15)-7(43-5x)\\]\\[+\\,(x+2)(20-5x)=0\\]\\[-5x^2+59x-156=0\\]\\[(x-4)(5x-39)=0\\] so \\(x=4\\) or \\(x=\\frac{39}{5}\\).",
      "<b>l)</b>, the right side is not 0: \\[\\begin{vmatrix}x&1&x+1\\\\2&x&3\\\\x+1&4&x\\end{vmatrix}=-2x^2+11\\]\\[x(x^2-12)-(-x-3)+(x+1)(8-x-x^2)\\]\\[=-2x^2-4x+11\\] Now \\(-2x^2-4x+11=-2x^2+11\\) gives \\(-4x=0\\), so \\(x=0\\).",
      "<b>m)</b> \\[\\begin{vmatrix}x&4&5\\\\3&-1&x\\\\3&x&-1\\end{vmatrix}=0\\]\\[x(1-x^2)-4(-3-3x)+5(3x+3)=0\\]\\[x^3-28x-27=0\\] \\(x=-1\\) is a root (\\(-1+28-27=0\\)); divide by \\(x+1\\): \\[(x+1)(x^2-x-27)=0\\]\\[x=-1,\\quad x=\\frac{1\\pm\\sqrt{109}}{2}\\]",
      "<b>Two determinants equal to each other, or a wanted value</b>: the same method. Our example: \\[\\begin{vmatrix}x&3\\\\2&x\\end{vmatrix}=\\begin{vmatrix}5&1\\\\2&2\\end{vmatrix}\\]\\[x^2-6=8,\\quad x^2=14\\]\\[x=\\pm\\sqrt{14}\\] Do not forget \\(\\pm\\) when \\(x^2\\) equals a number."
     ],
     "fig": [
      "la-detx"
     ],
     "figAt": {
      "la-detx": 1
     },
     "figH": {
      "la-detx": "Move x until the determinant is 0"
     }
    },
    {
     "h": "Which method, and the usual mistakes",
     "pts": [
      "The table tells you which way is shortest. All ways give the same number.",
      "<b>Mistake 1</b>: \\(ad+bc\\) in place of \\(ad-bc\\). <b>Mistake 2</b>: forgetting the minus of the second term of a 3×3. <b>Mistake 3</b>: in the diagonal rule, adding the last three products and not subtracting them.",
      "<b>Mistake 4</b>: \\(|2A|=2|A|\\). For a 3×3 matrix it is \\(2^3|A|=8|A|\\). <b>Mistake 5</b>: interchanging rows and not changing the sign.",
      "<b>Mistake 6</b>: thinking that a 0 on the main diagonal makes the determinant 0. That is true only for triangular and diagonal matrices: \\(\\begin{vmatrix}0&1\\\\-1&0\\end{vmatrix}=1\\)."
     ],
     "table": [
      [
       "The determinant",
       "Best way"
      ],
      [
       "2×2",
       "\\(ad-bc\\)"
      ],
      [
       "3×3",
       "first row, or the diagonal rule"
      ],
      [
       "a row or column has zeros",
       "expand along it (with the sign of the place)"
      ],
      [
       "two rows equal or proportional, or a zero row",
       "the answer is 0, no work"
      ],
      [
       "triangular or diagonal",
       "multiply the main diagonal"
      ],
      [
       "4×4 or larger",
       "reduce to triangular form"
      ],
      [
       "letters or |A| given as a number",
       "use the properties"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Matrix, row, column",
     "A matrix is a table of numbers. A horizontal line is a row, a vertical line is a column. \\(a_{ij}\\) is the element in row i and column j."
    ],
    [
     "Which matrices have a determinant?",
     "Only square matrices (rows = columns). The determinant is one number, written \\(|A|\\) or \\(\\det(A)\\)."
    ],
    [
     "Determinant of a 2×2 matrix",
     "\\[\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc\\]"
    ],
    [
     "Determinant of a 3×3 matrix (first row)",
     "\\[a_{11}M_{11}-a_{12}M_{12}+a_{13}M_{13}\\] where each M is the 2×2 determinant left after deleting the row and the column of the element."
    ],
    [
     "Diagonal rule for 3×3",
     "Repeat columns 1 and 2 at the right. Add the three products going down to the right, subtract the three going down to the left."
    ],
    [
     "Minor",
     "\\(M_{ik}\\): the determinant that remains after deleting row i and column k. Its order is one less."
    ],
    [
     "Cofactor",
     "\\(A_{ik}=(-1)^{i+k}M_{ik}\\): the minor with the sign of its place."
    ],
    [
     "Laplace's expansion",
     "A determinant can be expanded along any row (or column): \\(|A|=\\sum_k a_{ik}A_{ik}\\). Choose the one with the most zeros."
    ],
    [
     "Determinant of the transpose",
     "\\(|A^T|=|A|\\)."
    ],
    [
     "Interchanging two rows (columns)",
     "\\(|B|=-|A|\\): the sign changes."
    ],
    [
     "When is a determinant zero at once?",
     "Two rows (columns) are equal, or one is a multiple of another, or a row (column) consists entirely of zeros."
    ],
    [
     "One row multiplied by r",
     "\\(|B|=r|A|\\). A common factor of one row can be taken out."
    ],
    [
     "Adding a multiple of one row to another row",
     "\\(|B|=|A|\\): the determinant does not change."
    ],
    [
     "Triangular or diagonal matrix",
     "The determinant is the product of the main diagonal entries."
    ],
    [
     "Determinant of a product and of a power",
     "\\(|AB|=|A||B|\\) and \\(|A^n|=|A|^n\\)."
    ],
    [
     "Determinant of the inverse",
     "\\(|A^{-1}|=\\frac{1}{|A|}\\)."
    ],
    [
     "Whole n×n matrix multiplied by r",
     "\\(|rA|=r^n|A|\\). For 3×3: \\(|2A|=8|A|\\)."
    ],
    [
     "Nonsingular matrix",
     "A is nonsingular (it has an inverse) if and only if \\(|A|\\ne0\\). If \\(|A|=0\\) it is singular."
    ],
    [
     "Reduction to triangular form",
     "Use the row rules to make zeros below the main diagonal, then multiply the diagonal and the factors you kept outside."
    ]
   ],
   "qa": [
    [
     "Find the determinants of the matrices c) \\(\\begin{bmatrix}2&3&1\\\\-1&2&3\\\\3&2&-1\\end{bmatrix}\\) and o) \\(\\begin{bmatrix}1&2&4\\\\2&7&3\\\\3&1&-5\\end{bmatrix}\\).",
     "Expand by the first row. c) \\[2(-2-6)-3(1-9)+1(-2-6)\\]\\[=-16+24-8=0\\] o) \\[1(-35-3)-2(-10-9)+4(2-21)\\]\\[=-38+38-76=-76\\]",
     "Sheet 6"
    ],
    [
     "Find the determinant of the matrix \\(M=\\begin{bmatrix}-2&5&8\\\\-7&1&12\\\\-6&5&17\\end{bmatrix}\\).",
     "\\[-2(17-60)-5(-119+72)+8(-35+6)\\]\\[=-2(-43)-5(-47)+8(-29)\\]\\[=86+235-232=89\\]",
     "Sheet 6"
    ],
    [
     "Solve the equation given by the determinant: \\(\\begin{vmatrix}x-1&x&x+2\\\\1&2&1\\\\1&x&2\\end{vmatrix}=0\\).",
     "\\[(x-1)(4-x)-x(2-1)+(x+2)(x-2)=0\\]\\[-x^2+5x-4-x+x^2-4=0\\]\\[4x-8=0\\ \\Rightarrow\\ x=2\\] Check: at \\(x=2\\) the determinant is \\(1(2)-2(1)+4(0)=0\\).",
     "Sheet 6"
    ],
    [
     "Solve the equation given by the determinant: \\(\\begin{vmatrix}3&4&5\\\\7&7&7\\\\x&x+1&9\\end{vmatrix}=0\\).",
     "Row 2 has the common factor 7, and \\(7\\ne0\\), so work with 1, 1, 1: \\[3(9-x-1)-4(9-x)+5(x+1-x)=0\\]\\[24-3x-36+4x+5=0\\]\\[x-7=0\\ \\Rightarrow\\ x=7\\]",
     "Sheet 6"
    ],
    [
     "Solve the equation given by the determinant: \\(\\begin{vmatrix}7&7&x+2\\\\4&x&x-3\\\\5&5&7\\end{vmatrix}=0\\).",
     "\\[7(7x-5x+15)-7(28-5x+15)\\]\\[+\\,(x+2)(20-5x)=0\\]\\[14x+105-301+35x-5x^2+10x+40=0\\]\\[5x^2-59x+156=0\\]\\[(x-4)(5x-39)=0\\] So \\(x=4\\) or \\(x=\\frac{39}{5}=7.8\\).",
     "Sheet 6"
    ],
    [
     "Solve the equation given by the determinant: \\(\\begin{vmatrix}x&4&5\\\\3&-1&x\\\\3&x&-1\\end{vmatrix}=0\\).",
     "\\[x(1-x^2)-4(-3-3x)+5(3x+3)=0\\]\\[x-x^3+12+12x+15x+15=0\\]\\[x^3-28x-27=0\\] Try small whole numbers: \\(x=-1\\) works. Divide by \\(x+1\\): \\[(x+1)(x^2-x-27)=0\\] So \\(x=-1\\) or \\(x=\\frac{1\\pm\\sqrt{109}}{2}\\).",
     "Sheet 6"
    ],
    [
     "By reduction to triangular form, evaluate \\(\\begin{vmatrix}1&-3&-4&-2\\\\-1&4&3&4\\\\2&-5&1&8\\\\0&1&0&-1\\end{vmatrix}\\).",
     "\\(R_2+R_1\\), \\(R_3-2R_1\\): \\[\\begin{vmatrix}1&-3&-4&-2\\\\0&1&-1&2\\\\0&1&9&12\\\\0&1&0&-1\\end{vmatrix}\\] \\(R_3-R_2\\), \\(R_4-R_2\\), then 10 out of row 3: \\[10\\begin{vmatrix}1&-3&-4&-2\\\\0&1&-1&2\\\\0&0&1&1\\\\0&0&1&-3\\end{vmatrix}\\] \\(R_4-R_3\\) makes the last row 0, 0, 0, −4. The answer is \\[10(1)(1)(1)(-4)=-40\\]",
     "Lecture example"
    ],
    [
     "A and B are 5×5 matrices with \\(|A|=8\\) and \\(|B|=2\\). Find \\(|A^2|\\), \\(|-A|\\), \\(|A^TB^{-1}|\\) and \\(|2A^{-1}B^4A|\\).",
     "\\[|A^2|=8^2=64\\]\\[|-A|=(-1)^5\\cdot8=-8\\]\\[|A^TB^{-1}|=8\\cdot\\tfrac12=4\\]\\[|2A^{-1}B^4A|=2^5\\cdot\\tfrac18\\cdot2^4\\cdot8=512\\] The number in front of a matrix comes out to the power 5, because the matrices are 5×5.",
     "Lecture example"
    ],
    [
     "True or false, with a reason: if A and B are n×n matrices, then \\(|A+B|=|A|+|B|\\).",
     "False. One counterexample is enough: \\(A=\\begin{bmatrix}1&0\\\\0&2\\end{bmatrix}\\), \\(B=\\begin{bmatrix}3&0\\\\0&4\\end{bmatrix}\\). Then \\(|A+B|=\\begin{vmatrix}4&0\\\\0&6\\end{vmatrix}=24\\), but \\(|A|+|B|=2+12=14\\).",
     "Lecture example"
    ],
    [
     "State the properties of determinants that change, or do not change, the value when you work on the rows.",
     "(1) \\(|A^T|=|A|\\). (2) Interchanging two rows changes the sign. (3) Two equal rows give 0. (4) A row of zeros gives 0. (5) Multiplying one row by r multiplies the determinant by r. (6) Adding a multiple of one row to another row does not change it. The same rules hold for columns."
    ]
   ],
   "quiz": [
    {
     "q": "Find the determinant of the matrix \\(M=\\begin{bmatrix}3&4\\\\2&-5\\end{bmatrix}\\).",
     "o": [
      [
       "\\(-7\\)",
       "This is \\(-15+8\\): the two products were added. The rule is the first product minus the second."
      ],
      [
       "\\(-23\\)",
       "Correct. Main diagonal minus other diagonal: \\((3)(-5)-(4)(2)=-15-8=-23\\)."
      ],
      [
       "\\(23\\)",
       "This is \\(bc-ad=8+15\\): the diagonals were subtracted in the wrong order."
      ],
      [
       "\\(7\\)",
       "This is \\(15-8\\): the minus of the element −5 was lost."
      ]
     ],
     "a": 1,
     "src": "Sheet 6"
    },
    {
     "q": "Find the determinant of the matrix \\(M=\\begin{bmatrix}-27&54\\\\24&-13\\end{bmatrix}\\).",
     "o": [
      [
       "\\(1647\\)",
       "This is \\(351+1296\\). The second product must be subtracted, not added."
      ],
      [
       "\\(945\\)",
       "This is \\(1296-351\\): the order of the subtraction was reversed."
      ],
      [
       "\\(-1647\\)",
       "This takes \\((-27)(-13)\\) as −351. Minus times minus is plus, so the first product is +351."
      ],
      [
       "\\(-945\\)",
       "Correct. The first product is positive and the smaller one: \\((-27)(-13)-(54)(24)=351-1296=-945\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet 6"
    },
    {
     "q": "Find the determinant of the matrix \\(M=\\begin{bmatrix}1&-6&5\\\\2&2&5\\\\-1&-4&1\\end{bmatrix}\\).",
     "o": [
      [
       "\\(34\\)",
       "Correct. By the first row, with minus times minus in the middle: \\(1(22)-(-6)(7)+5(-6)=22+42-30=34\\)."
      ],
      [
       "\\(-50\\)",
       "This is \\(22-42-30\\). The element is −6 and the place has a minus, so the second term is \\(+42\\)."
      ],
      [
       "\\(94\\)",
       "This is \\(22+42+30\\). The last 2×2 determinant is \\(-8+2=-6\\), so the third term is −30."
      ],
      [
       "\\(-34\\)",
       "Here the signs were taken as minus, plus, minus. The first row starts with plus."
      ]
     ],
     "a": 0,
     "src": "Sheet 6"
    },
    {
     "q": "Find the determinant of the matrix \\(M=\\begin{bmatrix}15&4&8\\\\-12&-7&5\\\\0&-5&15\\end{bmatrix}\\).",
     "o": [
      [
       "\\(-1440\\)",
       "This is \\(-1200-720+480\\): the minus of the second place was forgotten."
      ],
      [
       "\\(2400\\)",
       "This is \\(1200+720+480\\): the first 2×2 determinant is −80, not 80."
      ],
      [
       "\\(0\\)",
       "Correct. By the first row the three terms cancel: \\(15(-80)-4(-180)+8(60)=-1200+720+480=0\\), so M is singular."
      ],
      [
       "\\(-960\\)",
       "This is \\(-1200+720-480\\): the third place has a plus, not a minus."
      ]
     ],
     "a": 2,
     "src": "Sheet 6"
    },
    {
     "q": "Solve the equation given by the determinant: \\(\\begin{vmatrix}x-1&4\\\\1&x+2\\end{vmatrix}=0\\).",
     "o": [
      [
       "\\(x=-2\\) or \\(x=3\\)",
       "The factors are \\((x-2)(x+3)\\), so the signs of these two roots are reversed."
      ],
      [
       "\\(x=1\\) or \\(x=-2\\)",
       "These make \\((x-1)(x+2)\\) zero, but the 4 of the other diagonal was forgotten."
      ],
      [
       "\\(x=2\\) only",
       "2 is a root, but a second degree equation was solved for one root only; −3 is a root too."
      ],
      [
       "\\(x=2\\) or \\(x=-3\\)",
       "Correct. Expand, collect and factor: \\((x-1)(x+2)-4=x^2+x-6=(x-2)(x+3)=0\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet 6"
    },
    {
     "q": "Solve the equation given by the determinant: \\(\\begin{vmatrix}8&6&4\\\\x&5&5\\\\7&x&x-2\\end{vmatrix}=0\\).",
     "o": [
      [
       "\\(x=-1\\) or \\(x=-5\\)",
       "The equation is \\((x-1)(x-5)=0\\); both roots are positive."
      ],
      [
       "\\(x=1\\) or \\(x=5\\)",
       "Correct. The determinant is \\(-2x^2+12x-10\\), and dividing by −2 gives \\(x^2-6x+5=0\\), with factors \\((x-1)(x-5)\\)."
      ],
      [
       "\\(x=2\\) or \\(x=3\\)",
       "These solve \\(x^2-5x+6=0\\). The equation here is \\(x^2-6x+5=0\\): the 5 and the 6 were exchanged."
      ],
      [
       "\\(x=5\\) only",
       "5 is a root, but \\(x=1\\) also makes the determinant zero."
      ]
     ],
     "a": 1,
     "src": "Sheet 6"
    },
    {
     "q": "Solve the equation given by the determinant: \\(\\begin{vmatrix}x&1&x+1\\\\2&x&3\\\\x+1&4&x\\end{vmatrix}=-2x^2+11\\).",
     "o": [
      [
       "\\(x=0\\)",
       "Correct. The determinant is \\(-2x^2-4x+11\\). Equal to \\(-2x^2+11\\) it leaves \\(-4x=0\\)."
      ],
      [
       "\\(x=0\\) or \\(x=-2\\)",
       "This comes from \\(-2x^2-4x=0\\): the term \\(-2x^2\\) of the right side was forgotten."
      ],
      [
       "\\(x=\\frac{11}{4}\\)",
       "This comes from \\(-4x+11=0\\): the 11 of the right side was forgotten."
      ],
      [
       "There is no solution",
       "The terms \\(-2x^2\\) and 11 cancel, but \\(-4x=0\\) is left and it has the solution 0."
      ]
     ],
     "a": 0,
     "src": "Sheet 6"
    },
    {
     "q": "Evaluate \\(\\begin{vmatrix}2&3&5&7\\\\0&0&3&4\\\\0&4&1&0\\\\0&0&0&-1\\end{vmatrix}\\).",
     "o": [
      [
       "\\(-24\\)",
       "The product of the new diagonal is −24, but the interchange of rows 2 and 3 gives one more minus."
      ],
      [
       "\\(0\\)",
       "There is a 0 on the main diagonal, but the matrix is not triangular, so the diagonal cannot be used yet."
      ],
      [
       "\\(24\\)",
       "Correct. Interchange rows 2 and 3 to get a triangular form: \\(-(2)(4)(3)(-1)=24\\)."
      ],
      [
       "\\(8\\)",
       "This is \\(2+4+3-1\\): the diagonal was added, but it must be multiplied (and the sign changed)."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "If A and B are 5×5 matrices with \\(|A|=8\\) and \\(|B|=2\\), then \\(|2A^{-1}B^4A|=\\)",
     "o": [
      [
       "\\(32\\)",
       "This is \\(2\\cdot2^4\\). The 2 in front multiplies all five rows, so it gives \\(2^5\\)."
      ],
      [
       "\\(4096\\)",
       "This is \\(512\\cdot8\\): \\(|A^{-1}|=\\frac18\\) cancels \\(|A|=8\\), so no 8 is left."
      ],
      [
       "\\(64\\)",
       "This is \\(2^5\\cdot2\\): the power 4 of B was forgotten, \\(|B^4|=2^4=16\\)."
      ],
      [
       "\\(512\\)",
       "Correct. Five rows give \\(2^5\\), and \\(|A|\\) cancels its inverse: \\(2^5\\cdot\\frac18\\cdot2^4\\cdot8=32\\cdot16=512\\)."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "If A and B are n×n matrices, then \\(|AB|=|BA|\\).",
     "o": [
      [
       "True",
       "Correct. \\(|AB|=|A||B|=|B||A|=|BA|\\), because determinants are numbers."
      ],
      [
       "False",
       "The matrices AB and BA can differ, but their determinants are both the number \\(|A||B|\\)."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "If A and B are n×n matrices, then \\(|A+B|=|A|+|B|\\).",
     "o": [
      [
       "True",
       "The diagonal matrices (1, 2) and (3, 4) break it: \\(|A+B|=24\\) but \\(|A|+|B|=14\\)."
      ],
      [
       "False",
       "Correct. There is a rule for the product, \\(|AB|=|A||B|\\), but no such rule for the sum."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "If \\(\\begin{vmatrix}a&b&c\\\\d&e&f\\\\g&h&i\\end{vmatrix}=2\\), then \\(\\begin{vmatrix}2g&a&3d\\\\2h&b&3e\\\\2i&c&3f\\end{vmatrix}=\\)",
     "o": [
      [
       "\\(-12\\)",
       "Only one interchange was counted. Two interchanges are needed, so the sign comes back to plus."
      ],
      [
       "\\(12\\)",
       "Correct. The transpose keeps 2, two column interchanges keep the sign, then \\(2\\cdot2\\cdot3=12\\)."
      ],
      [
       "\\(10\\)",
       "This is \\(2(2+3)\\). The factors of two different columns are multiplied, not added."
      ],
      [
       "\\(2\\)",
       "The new determinant also has a column times 2 and a column times 3, so the value cannot stay 2."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "If A is a 3×3 matrix and \\(|A|=5\\), then \\(|2A|=\\)",
     "o": [
      [
       "\\(10\\)",
       "This multiplies by 2 only once, as if only one row had been doubled."
      ],
      [
       "\\(30\\)",
       "This is \\(2\\cdot3\\cdot5\\). The size 3 is a power, not a factor."
      ],
      [
       "\\(40\\)",
       "Correct. Each of the three rows gives one factor 2: \\(|2A|=2^3|A|=8\\cdot5=40\\)."
      ],
      [
       "\\(1000\\)",
       "This is \\((2\\cdot5)^3\\). Only the scalar 2 is raised to the power 3, not the determinant."
      ]
     ],
     "a": 2
    },
    {
     "q": "Find the value of \\(\\begin{vmatrix}3&7&-2\\\\0&-2&9\\\\0&0&4\\end{vmatrix}\\).",
     "o": [
      [
       "\\(-24\\)",
       "Correct. The matrix is upper triangular, so multiply the diagonal: \\((3)(-2)(4)=-24\\)."
      ],
      [
       "\\(5\\)",
       "This is \\(3-2+4\\), the sum of the diagonal. The rule asks for the product."
      ],
      [
       "\\(0\\)",
       "Zeros below the diagonal do not make the determinant zero. No whole row or column is zero."
      ],
      [
       "\\(24\\)",
       "The minus of the element −2 on the diagonal was lost."
      ]
     ],
     "a": 0
    },
    {
     "q": "\\(|A|=7\\). Two rows of A are interchanged, and then the third row is multiplied by 2. The new determinant is",
     "o": [
      [
       "\\(14\\)",
       "The factor 2 is right, but the interchange of two rows must change the sign."
      ],
      [
       "\\(-7\\)",
       "The sign is right, but multiplying one row by 2 also doubles the determinant."
      ],
      [
       "\\(-56\\)",
       "This uses \\(2^3\\), as if all three rows had been multiplied by 2. Only one row was."
      ],
      [
       "\\(-14\\)",
       "Correct. The interchange gives −7, and one row times 2 gives −14."
      ]
     ],
     "a": 3
    },
    {
     "q": "In a 4×4 matrix, the cofactor \\(A_{23}\\) is equal to",
     "o": [
      [
       "\\(M_{23}\\)",
       "This is the minor without its sign. Here \\(2+3=5\\) is odd, so the sign is minus."
      ],
      [
       "\\(-M_{23}\\)",
       "Correct. The sign is minus one to the power row plus column: \\(A_{23}=(-1)^{2+3}M_{23}=-M_{23}\\)."
      ],
      [
       "\\(-M_{32}\\)",
       "The sign is right, but the row is 2 and the column is 3, so the minor is \\(M_{23}\\)."
      ],
      [
       "\\(5M_{23}\\)",
       "The sum \\(2+3=5\\) is the power of −1, not a number that multiplies the minor."
      ]
     ],
     "a": 1
    },
    {
     "q": "The equation given \\(\\begin{vmatrix}6&2\\\\3&x\\end{vmatrix}=0\\) by the determinant is",
     "o": [
      [
       "\\(x=1\\)",
       "Correct. \\(6x-(2)(3)=0\\), so \\(6x=6\\) and \\(x=1\\). (L5, Determinant of a 2×2 matrix; Sheet 6)"
      ],
      [
       "\\(x=2\\)",
       "With x = 2 the determinant is \\(12-6=6\\), not zero."
      ],
      [
       "\\(x=\\sin x\\)",
       "The determinant gives the simple equation \\(6x-6=0\\); no sine appears in it."
      ],
      [
       "\\(x=0\\)",
       "With x = 0 the determinant is \\(0-6=-6\\), not zero."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26, Exam 2023/24, Exam 2022/23"
    },
    {
     "q": "Find the determinant of the matrix \\(A=\\begin{bmatrix}2&3\\\\4&5\\end{bmatrix}\\)",
     "o": [
      [
       "-2",
       "Correct. \\(ad-bc=(2)(5)-(3)(4)=10-12=-2\\). (L5, Determinant of a 2×2 matrix)"
      ],
      [
       "2",
       "The order of subtraction is reversed: 12 - 10 = 2, but the rule is ad - bc."
      ],
      [
       "7",
       "7 is 2 + 5, the sum of the main diagonal, not the determinant."
      ],
      [
       "9",
       "9 is 4 + 5, the sum of the second row, which has no role in ad - bc."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "If \\(\\begin{vmatrix}2x&5\\\\8&x\\end{vmatrix}=\\begin{vmatrix}6&5\\\\8&3\\end{vmatrix}\\), then \\(x=\\)",
     "o": [
      [
       "\\(\\pm3\\)",
       "Correct. \\(2x^2-40=18-40\\), so \\(2x^2=18\\), \\(x^2=9\\) and \\(x=\\pm3\\). (L5, Determinant of a 2×2 matrix)"
      ],
      [
       "1",
       "With x = 1 the left side is -38, but the right side is -22."
      ],
      [
       "0",
       "With x = 0 the left side is -40, but the right side is -22."
      ],
      [
       "6",
       "With x = 6 the left side is 32, but the right side is -22."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26, Exam 2023/24"
    },
    {
     "q": "If \\(A=\\begin{bmatrix}K&2\\\\3&4\\end{bmatrix}\\) and \\(\\det(A)=10\\), what is the value of K?",
     "o": [
      [
       "1",
       "With K = 1 the determinant is -2, not the required 10."
      ],
      [
       "2",
       "With K = 2 the determinant is 2, not the required 10."
      ],
      [
       "5",
       "With K = 5 the determinant is 14, not the required 10."
      ],
      [
       "4",
       "Correct. \\(4K-6=10\\), so \\(4K=16\\) and \\(K=4\\). (L5, Determinant of a 2×2 matrix)"
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "The determinant of \\(A=\\begin{bmatrix}0&1\\\\-1&0\\end{bmatrix}\\)",
     "o": [
      [
       "0",
       "Only the main diagonal product is 0; the other product is -1 and it is subtracted."
      ],
      [
       "-1",
       "The minus sign of the rule was forgotten: subtracting -1 gives +1."
      ],
      [
       "1",
       "Correct. \\((0)(0)-(1)(-1)=0+1=1\\). (L5, Determinant of a 2×2 matrix)"
      ],
      [
       "2",
       "The products are 0 and -1, so 0 - (-1) can only be 1, never 2."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "If \\(A=\\begin{bmatrix}4&0\\\\0&5\\end{bmatrix}\\), what is \\(\\det(A)\\)?",
     "o": [
      [
       "9",
       "9 is the sum 4 + 5; the determinant uses the product of the diagonal."
      ],
      [
       "20",
       "Correct. A is a diagonal matrix, so the determinant is the product of the diagonal: 4 × 5 = 20. (L5, Properties of Determinants)"
      ],
      [
       "0",
       "The zeros are off the diagonal; only their product is 0, and 20 - 0 = 20."
      ],
      [
       "-1",
       "-1 is 4 - 5, a difference of the diagonal elements, not a product."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The determinant of matrix \\(A=\\begin{bmatrix}-6&3\\\\-1&1\\end{bmatrix}\\) is",
     "o": [
      [
       "-4",
       "The products are -6 and -3; -6 - (-3) is -3, so -4 is an arithmetic slip."
      ],
      [
       "-3",
       "Correct. \\((-6)(1)-(3)(-1)=-6+3=-3\\). (L5, Determinant of a 2×2 matrix)"
      ],
      [
       "2",
       "2 is 3 - 1, the difference of the second column, not ad - bc."
      ],
      [
       "1",
       "1 is only one element of the matrix, not the result of ad - bc."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "The value of \\(\\begin{vmatrix}1&2&1\\\\0&3&4\\\\3&1&4\\end{vmatrix}\\) is",
     "o": [
      [
       "50",
       "The three terms are 8, +24 and -9; no choice of their signs gives 50."
      ],
      [
       "13",
       "The three terms 8, +24 and -9 add to 23; 13 is ten less, an addition slip."
      ],
      [
       "23",
       "Correct. \\(1(12-4)-2(0-12)+1(0-9)=8+24-9=23\\). (L5, Determinant of a 3×3 matrix)"
      ],
      [
       "40",
       "The last term is -9; the value 40 needs +8 there, which the matrix does not give."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "The determinant of the matrix \\(A=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}\\) is",
     "o": [
      [
       "ab - ac",
       "Both products contain a and d is missing; the rule multiplies along the diagonals."
      ],
      [
       "ab - cd",
       "These are products along the rows, not along the diagonals."
      ],
      [
       "ad - bc",
       "Correct. The product of the main diagonal minus the product of the other diagonal: ad - bc. (L5, Determinant of a 2×2 matrix)"
      ],
      [
       "bd - ac",
       "These are products along the columns, not along the diagonals."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "The value of \\(\\begin{vmatrix}3&4\\\\-1&2\\end{vmatrix}\\) is 10.",
     "o": [
      [
       "True",
       "Correct. \\((3)(2)-(4)(-1)=6+4=10\\). (L5, Determinant of a 2×2 matrix, the same example)"
      ],
      [
       "False",
       "The rule gives 6 - (-4), which is 6 + 4 = 10; it is 2 only if the minus sign is lost."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The value of \\(\\begin{vmatrix}1&1&2\\\\2&3&1\\\\3&4&-5\\end{vmatrix}\\) is",
     "o": [
      [
       "-8",
       "Correct. \\(1(-15-4)-1(-10-3)+2(8-9)=-19+13-2=-8\\). (L5, Determinant of a 3×3 matrix; Sheet 6 i)"
      ],
      [
       "4",
       "The expansion gives -19 + 13 - 2; no part of it is 4, the sum is -8."
      ],
      [
       "2",
       "2 is only the last element of the first row, not the expansion."
      ],
      [
       "5",
       "The value 5 ignores the expansion; the three terms -19, 13 and -2 add to -8."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "If \\(\\begin{vmatrix}x-1&2\\\\1&2\\end{vmatrix}=0\\), then the value of x is",
     "o": [
      [
       "-2",
       "With x = -2 the determinant is \\(2(-3)-2=-8\\), not zero."
      ],
      [
       "0",
       "With x = 0 the determinant is \\(2(-1)-2=-4\\), not zero."
      ],
      [
       "4",
       "With x = 4 the determinant is \\(2(3)-2=4\\), not zero."
      ],
      [
       "2",
       "Correct. \\(2(x-1)-2=0\\), so \\(2x-4=0\\) and \\(x=2\\). (L5, Determinant of a 2×2 matrix)"
      ]
     ],
     "a": 3,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 6,
   "title": "Systems of Linear Equations: Cramer's Rule",
   "notes": [
    {
     "h": "Systems of linear equations: the words you need",
     "pts": [
      "A <b>linear equation</b> has unknowns to the first power only, not multiplied by each other: \\(2x-y=5\\). A <b>system</b> is a group of such equations that must all be true together. To <b>solve</b> it is to find the values of all the unknowns.",
      "The numbers in front of the unknowns are the <b>coefficients</b>; the numbers alone on the right side are the <b>constants</b>. In \\(2x-y=5\\) the coefficients are 2 and −1, and the constant is 5.",
      "A system is written in short as a matrix equation <b>AX = B</b>: \\[\\begin{aligned}2x-y&=5\\\\x+y&=4\\end{aligned}\\quad\\Rightarrow\\quad \\begin{bmatrix}2&-1\\\\1&1\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}=\\begin{bmatrix}5\\\\4\\end{bmatrix}\\] Each row of A with the column X gives the left side of one equation: first row \\(2\\cdot x+(-1)\\cdot y\\).",
      "<b>A</b> = coefficient matrix (must be a square matrix), <b>X</b> = column matrix with the variables, <b>B</b> = column matrix with the constants, which are on the right side of the equations. (How matrices are multiplied in general is in Lecture 8; here AX = B is only a short way to write the system.)"
     ]
    },
    {
     "h": "What Cramer's rule is",
     "pts": [
      "<b>Definition</b> (slide): Cramer's rule is one of the important methods applied to solve a system of equations. In this method, the values of the variables in the system are to be calculated using the <b>determinants of matrices</b>. Thus, Cramer's rule is also known as the <b>determinant method</b>.",
      "<b>When it is used</b>: a system of linear equations containing <b>as many equations as unknowns</b>, efficient whenever the system has a <b>unique solution</b>.",
      "The rule is named after <b>Gabriel Cramer</b> (1704 to 1752), who published it for an arbitrary number of unknowns in <b>1750</b>.",
      "The slide calls it the most commonly used formula for getting the solution for a system of equations formed through matrices.",
      "The solution is in terms of the determinants of the <b>coefficient matrix</b> and of matrices obtained from it by <b>replacing one column</b> with the column vector of the right-hand sides of the equations."
     ]
    },
    {
     "h": "The formula of Cramer's rule",
     "pts": [
      "Consider a system of linear equations with n variables \\(x_1,x_2,\\dots,x_n\\) written in the matrix form \\(AX=B\\). Find the determinants \\(D=|A|,\\ D_{x_1},\\ D_{x_2},\\dots,D_{x_n}\\).",
      "\\(D_{x_i}\\) is the same determinant as D, but its <b>ith column is replaced with B</b>. The other columns stay as they are.",
      "Then \\[x_1=\\frac{D_{x_1}}{D},\\quad x_2=\\frac{D_{x_2}}{D},\\ \\dots,\\quad x_n=\\frac{D_{x_n}}{D}\\] where <b>D is not equal to 0</b>.",
      "<b>The exams, the section and the book write Δ in place of D</b>: \\[x=\\frac{\\Delta x}{\\Delta},\\quad y=\\frac{\\Delta y}{\\Delta},\\quad z=\\frac{\\Delta z}{\\Delta}\\] The two notations mean the same. The formula itself is a choice question in every final: each unknown has <b>its own</b> determinant on top and always Δ below."
     ],
     "table": [
      [
       "Determinant",
       "Which column holds the constants"
      ],
      [
       "\\(D\\) or \\(\\Delta\\)",
       "none (only coefficients)"
      ],
      [
       "\\(D_x\\) or \\(\\Delta x\\)",
       "column 1"
      ],
      [
       "\\(D_y\\) or \\(\\Delta y\\)",
       "column 2"
      ],
      [
       "\\(D_z\\) or \\(\\Delta z\\)",
       "column 3"
      ]
     ]
    },
    {
     "h": "Cramer's rule 2×2",
     "pts": [
      "For two linear equations in two variables: \\[a_1x+b_1y=c_1\\]\\[a_2x+b_2y=c_2\\]\\[\\begin{bmatrix}a_1&b_1\\\\a_2&b_2\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}=\\begin{bmatrix}c_1\\\\c_2\\end{bmatrix}\\]",
      "\\[D=\\begin{vmatrix}a_1&b_1\\\\a_2&b_2\\end{vmatrix}=a_1b_2-a_2b_1\\]\\[D_x=\\begin{vmatrix}c_1&b_1\\\\c_2&b_2\\end{vmatrix}=c_1b_2-c_2b_1\\]\\[D_y=\\begin{vmatrix}a_1&c_1\\\\a_2&c_2\\end{vmatrix}=a_1c_2-a_2c_1\\]\\[x=\\frac{D_x}{D},\\qquad y=\\frac{D_y}{D}\\]",
      "<b>Lecture example</b>: solve \\(2x-y=5\\) and \\(x+y=4\\). \\[D=\\begin{vmatrix}2&-1\\\\1&1\\end{vmatrix}=2(1)-(-1)(1)=3\\ne0\\] So the system has a unique solution.",
      "\\[D_x=\\begin{vmatrix}5&-1\\\\4&1\\end{vmatrix}=5(1)-(-1)(4)=9\\]\\[D_y=\\begin{vmatrix}2&5\\\\1&4\\end{vmatrix}=2(4)-5(1)=3\\]\\[x=\\frac93=3,\\qquad y=\\frac33=1\\] <b>Check</b>: \\(2(3)-1=5\\) and \\(3+1=4\\)."
     ],
     "fig": [
      "la-lines"
     ],
     "figAt": {
      "la-lines": 3
     },
     "figH": {
      "la-lines": "Two lines and the point Cramer finds ‡"
     }
    },
    {
     "h": "Cramer's rule 3×3",
     "pts": [
      "For three equations in three variables: \\[a_1x+b_1y+c_1z=d_1\\]\\[a_2x+b_2y+c_2z=d_2\\]\\[a_3x+b_3y+c_3z=d_3\\]\\[D=|A|=\\begin{vmatrix}a_1&b_1&c_1\\\\a_2&b_2&c_2\\\\a_3&b_3&c_3\\end{vmatrix}\\]",
      "The column of constants d moves from column 1 to column 2 to column 3: \\[D_x=\\begin{vmatrix}d_1&b_1&c_1\\\\d_2&b_2&c_2\\\\d_3&b_3&c_3\\end{vmatrix}\\]\\[D_y=\\begin{vmatrix}a_1&d_1&c_1\\\\a_2&d_2&c_2\\\\a_3&d_3&c_3\\end{vmatrix}\\]\\[D_z=\\begin{vmatrix}a_1&b_1&d_1\\\\a_2&b_2&d_2\\\\a_3&b_3&d_3\\end{vmatrix}\\]",
      "Therefore \\[x=\\frac{D_x}{D},\\quad y=\\frac{D_y}{D},\\quad z=\\frac{D_z}{D},\\quad D\\ne0\\] That is four 3×3 determinants. Use the first row or the diagonal rule of Lecture 5.",
      "<b>Lecture example</b>: \\[x+y+z=6\\]\\[y+3z=11\\]\\[x+z=2y\\] First write the last one as \\(x-2y+z=0\\), and remember that the second has no x, so its coefficient is 0. \\[\\begin{bmatrix}1&1&1\\\\0&1&3\\\\1&-2&1\\end{bmatrix}\\begin{bmatrix}x\\\\y\\\\z\\end{bmatrix}=\\begin{bmatrix}6\\\\11\\\\0\\end{bmatrix}\\]",
      "\\[D=\\begin{vmatrix}1&1&1\\\\0&1&3\\\\1&-2&1\\end{vmatrix}=7+3-1=9\\]\\[D_x=\\begin{vmatrix}6&1&1\\\\11&1&3\\\\0&-2&1\\end{vmatrix}=42-11-22=9\\]\\[D_y=\\begin{vmatrix}1&6&1\\\\0&11&3\\\\1&0&1\\end{vmatrix}=11+18-11=18\\]\\[D_z=\\begin{vmatrix}1&1&6\\\\0&1&11\\\\1&-2&0\\end{vmatrix}=22+11-6=27\\]\\[x=\\frac{9}{9}=1,\\quad y=\\frac{18}{9}=2\\]\\[z=\\frac{27}{9}=3\\] \\(D\\ne0\\), so the solution is unique. <b>Check</b>: \\(1+2+3=6\\), \\(2+9=11\\), \\(1+3=2(2)\\)."
     ],
     "fig": [
      "la-swap"
     ],
     "figAt": {
      "la-swap": 4
     },
     "figH": {
      "la-swap": "The constants walk from column to column"
     }
    },
    {
     "h": "Before you start: arrange the equations",
     "pts": [
      "The sheet and the finals write the equations in a mixed order. The rule works only after this: (1) all unknowns on the left, in the <b>same order</b> in every equation; (2) the constant alone on the right; (3) a missing unknown gets the coefficient <b>0</b>; (4) a term that crosses the = sign changes its sign.",
      "<b>Sheet 7, system 3 (also Final 2022/2023)</b>: \\[3a-b-5c=22\\]\\[4c=-12-a-2b\\]\\[2a-19=6b+3c\\] becomes \\[3a-b-5c=22\\]\\[a+2b+4c=-12\\]\\[2a-6b-3c=19\\]",
      "Now the four determinants: \\[\\Delta=\\begin{vmatrix}3&-1&-5\\\\1&2&4\\\\2&-6&-3\\end{vmatrix}=54-11+50=93\\]\\[\\Delta a=\\begin{vmatrix}22&-1&-5\\\\-12&2&4\\\\19&-6&-3\\end{vmatrix}=396-40-170=186\\]\\[\\Delta b=\\begin{vmatrix}3&22&-5\\\\1&-12&4\\\\2&19&-3\\end{vmatrix}=-120+242-215=-93\\]\\[\\Delta c=\\begin{vmatrix}3&-1&22\\\\1&2&-12\\\\2&-6&19\\end{vmatrix}=-102+43-220=-279\\]\\[a=\\frac{186}{93}=2,\\quad b=\\frac{-93}{93}=-1\\]\\[c=\\frac{-279}{93}=-3\\] <b>Check</b>: \\(3(2)-(-1)-5(-3)=22\\).",
      "<b>Order of work in the exam</b>: write the arranged system, compute Δ and write \\(\\Delta\\ne0\\), compute the other determinants, divide, then put the answer in one equation. If you use Δ or D, keep the same letter to the end."
     ],
     "fig": [
      "la-arrange"
     ],
     "figAt": {
      "la-arrange": 0
     },
     "figH": {
      "la-arrange": "Arrange first: three moves"
     }
    },
    {
     "h": "Section: two systems solved with the diagonal rule",
     "pts": [
      "<b>Sheet 7, system 2</b>: \\(2x+3y=0\\) and \\(x+y=-1\\). \\[\\Delta=\\begin{vmatrix}2&3\\\\1&1\\end{vmatrix}=2-3=-1\\]\\[\\Delta x=\\begin{vmatrix}0&3\\\\-1&1\\end{vmatrix}=0+3=3\\]\\[\\Delta y=\\begin{vmatrix}2&0\\\\1&-1\\end{vmatrix}=-2+0=-2\\]\\[x=\\frac{3}{-1}=-3,\\quad y=\\frac{-2}{-1}=2\\]",
      "<b>Sheet 7, system 4</b>: \\[u=10+4v-8w\\]\\[-4u+6v-2w=-35\\]\\[29+4w=8u+2v\\] arranged: \\[u-4v+8w=10\\]\\[-4u+6v-2w=-35\\]\\[8u+2v-4w=29\\]",
      "The board uses the diagonal rule for Δ: \\[\\Delta=[-24+64-64]-[-64-4+384]\\]\\[=-24-316=-340\\]",
      "The board finishes only u. All of it, by the first row: \\[\\Delta=\\begin{vmatrix}1&-4&8\\\\-4&6&-2\\\\8&2&-4\\end{vmatrix}=-20+128-448=-340\\]\\[\\Delta u=\\begin{vmatrix}10&-4&8\\\\-35&6&-2\\\\29&2&-4\\end{vmatrix}=-200+792-1952=-1360\\]\\[\\Delta v=\\begin{vmatrix}1&10&8\\\\-4&-35&-2\\\\8&29&-4\\end{vmatrix}=198-320+1312=1190\\]\\[\\Delta w=\\begin{vmatrix}1&-4&10\\\\-4&6&-35\\\\8&2&29\\end{vmatrix}=244+656-560=340\\]\\[u=\\frac{-1360}{-340}=4,\\quad v=\\frac{1190}{-340}=-\\frac{7}{2}\\]\\[w=\\frac{340}{-340}=-1\\]"
     ]
    },
    {
     "h": "Sheet 7: systems 1, 5 and 6",
     "pts": [
      "The sheet asks: <b>solve the system by using Cramer's Rule</b>. It has 10 systems. 2, 3 and 4 are solved above.",
      "<b>System 1</b>: \\[5x-9y=7\\]\\[-3x+7y=-5\\] \\[\\Delta=\\begin{vmatrix}5&-9\\\\-3&7\\end{vmatrix}=35-27=8\\]\\[\\Delta x=\\begin{vmatrix}7&-9\\\\-5&7\\end{vmatrix}=49-45=4\\]\\[\\Delta y=\\begin{vmatrix}5&7\\\\-3&-5\\end{vmatrix}=-25+21=-4\\]\\[x=\\frac{4}{8}=\\frac{1}{2},\\quad y=\\frac{-4}{8}=-\\frac{1}{2}\\] <b>Check</b>: \\(5(\\tfrac12)-9(-\\tfrac12)=7\\).",
      "<b>System 5</b>: \\[3y-z=13-7x\\]\\[9y+x+2z=19\\]\\[-4x+14=5y-z\\] Arranged: \\[7x+3y-z=13\\]\\[x+9y+2z=19\\]\\[-4x-5y+z=-14\\] \\[\\Delta=\\begin{vmatrix}7&3&-1\\\\1&9&2\\\\-4&-5&1\\end{vmatrix}=133-27-31=75\\]\\[\\Delta x=\\begin{vmatrix}13&3&-1\\\\19&9&2\\\\-14&-5&1\\end{vmatrix}=247-141-31=75\\]\\[\\Delta y=\\begin{vmatrix}7&13&-1\\\\1&19&2\\\\-4&-14&1\\end{vmatrix}=329-117-62=150\\]\\[\\Delta z=\\begin{vmatrix}7&3&13\\\\1&9&19\\\\-4&-5&-14\\end{vmatrix}=-217-186+403=0\\]\\[x=\\frac{75}{75}=1,\\quad y=\\frac{150}{75}=2\\]\\[z=\\frac{0}{75}=0\\] <b>Check</b>: \\(1+9(2)+2(0)=19\\).",
      "<b>System 6</b>: \\[2s-3t-u=-33\\]\\[s+t=16-u\\]\\[-t=47-3s-4u\\] Arranged: \\[2s-3t-u=-33\\]\\[s+t+u=16\\]\\[3s-t+4u=47\\] \\[\\Delta=\\begin{vmatrix}2&-3&-1\\\\1&1&1\\\\3&-1&4\\end{vmatrix}=10+3+4=17\\]\\[\\Delta s=\\begin{vmatrix}-33&-3&-1\\\\16&1&1\\\\47&-1&4\\end{vmatrix}=-165+51+63=-51\\]\\[\\Delta t=\\begin{vmatrix}2&-33&-1\\\\1&16&1\\\\3&47&4\\end{vmatrix}=34+33+1=68\\]\\[\\Delta u=\\begin{vmatrix}2&-3&-33\\\\1&1&16\\\\3&-1&47\\end{vmatrix}=126-3+132=255\\]\\[s=\\frac{-51}{17}=-3,\\quad t=\\frac{68}{17}=4\\]\\[u=\\frac{255}{17}=15\\] <b>Check</b>: \\(-3+4+15=16\\)."
     ]
    },
    {
     "h": "Sheet 7: systems 7 to 10",
     "pts": [
      "<b>System 7</b>: \\[-6p-4q+3r=11\\]\\[10q-2r+23=4p\\]\\[r-9=3q-p\\] Arranged: \\[-6p-4q+3r=11\\]\\[-4p+10q-2r=-23\\]\\[p-3q+r=9\\] \\[\\Delta=\\begin{vmatrix}-6&-4&3\\\\-4&10&-2\\\\1&-3&1\\end{vmatrix}=-24-8+6=-26\\]\\[\\Delta p=\\begin{vmatrix}11&-4&3\\\\-23&10&-2\\\\9&-3&1\\end{vmatrix}=44-20-63=-39\\]\\[\\Delta q=\\begin{vmatrix}-6&11&3\\\\-4&-23&-2\\\\1&9&1\\end{vmatrix}=30+22-39=13\\]\\[\\Delta r=\\begin{vmatrix}-6&-4&11\\\\-4&10&-23\\\\1&-3&9\\end{vmatrix}=-126-52+22=-156\\]\\[p=\\frac{-39}{-26}=\\frac{3}{2},\\quad q=\\frac{13}{-26}=-\\frac{1}{2}\\]\\[r=\\frac{-156}{-26}=6\\] <b>Check</b>: \\(\\tfrac32+\\tfrac32+6=9\\).",
      "<b>System 8</b> (order w, x, y): \\[2w-x+y=0\\]\\[x-w+3y=-21\\]\\[-x-y=13+w\\] Arranged: \\[2w-x+y=0\\]\\[-w+x+3y=-21\\]\\[-w-x-y=13\\] \\[\\Delta=\\begin{vmatrix}2&-1&1\\\\-1&1&3\\\\-1&-1&-1\\end{vmatrix}=4+4+2=10\\]\\[\\Delta w=\\begin{vmatrix}0&-1&1\\\\-21&1&3\\\\13&-1&-1\\end{vmatrix}=0-18+8=-10\\]\\[\\Delta x=\\begin{vmatrix}2&0&1\\\\-1&-21&3\\\\-1&13&-1\\end{vmatrix}=-36+0-34=-70\\]\\[\\Delta y=\\begin{vmatrix}2&-1&0\\\\-1&1&-21\\\\-1&-1&13\\end{vmatrix}=-16-34+0=-50\\]\\[w=\\frac{-10}{10}=-1,\\quad x=\\frac{-70}{10}=-7\\]\\[y=\\frac{-50}{10}=-5\\] <b>Check</b>: \\(1+7+5=13\\).",
      "<b>System 9</b>: \\[-19=4b-5c+9d\\]\\[d+6b=9+2c\\]\\[3c-2b+8d=-28\\] Arranged: \\[4b-5c+9d=-19\\]\\[6b-2c+d=9\\]\\[-2b+3c+8d=-28\\] \\[\\Delta=\\begin{vmatrix}4&-5&9\\\\6&-2&1\\\\-2&3&8\\end{vmatrix}=-76+250+126=300\\]\\[\\Delta b=\\begin{vmatrix}-19&-5&9\\\\9&-2&1\\\\-28&3&8\\end{vmatrix}=361+500-261=600\\]\\[\\Delta c=\\begin{vmatrix}4&-19&9\\\\6&9&1\\\\-2&-28&8\\end{vmatrix}=400+950-1350=0\\]\\[\\Delta d=\\begin{vmatrix}4&-5&-19\\\\6&-2&9\\\\-2&3&-28\\end{vmatrix}=116-750-266=-900\\]\\[b=\\frac{600}{300}=2,\\quad c=\\frac{0}{300}=0\\]\\[d=\\frac{-900}{300}=-3\\] <b>Check</b>: \\(6(2)-0-3=9\\).",
      "<b>System 10</b>: \\[r+2s=-25+t\\]\\[3r-s+2t=34\\]\\[-2s=27+t-2r\\] Arranged: \\[r+2s-t=-25\\]\\[3r-s+2t=34\\]\\[2r-2s-t=27\\] \\[\\Delta=\\begin{vmatrix}1&2&-1\\\\3&-1&2\\\\2&-2&-1\\end{vmatrix}=5+14+4=23\\]\\[\\Delta r=\\begin{vmatrix}-25&2&-1\\\\34&-1&2\\\\27&-2&-1\\end{vmatrix}=-125+176+41=92\\]\\[\\Delta s=\\begin{vmatrix}1&-25&-1\\\\3&34&2\\\\2&27&-1\\end{vmatrix}=-88-175-13=-276\\]\\[\\Delta t=\\begin{vmatrix}1&2&-25\\\\3&-1&34\\\\2&-2&27\\end{vmatrix}=41-26+100=115\\]\\[r=\\frac{92}{23}=4,\\quad s=\\frac{-276}{23}=-12\\]\\[t=\\frac{115}{23}=5\\] <b>Check</b>: \\(3(4)+12+2(5)=34\\)."
     ]
    },
    {
     "h": "When D is not 0, and when D is 0",
     "pts": [
      "\\(D\\ne0\\): the system has exactly <b>one</b> solution, and Cramer's rule gives it.",
      "\\(D=0\\): the rule <b>cannot be used</b>, because we cannot divide by 0. The system then has no solution, or infinitely many solutions ‡.",
      "<b>Two small examples</b> ‡, both with \\(D=\\begin{vmatrix}1&1\\\\2&2\\end{vmatrix}=0\\): \\(x+y=3,\\ 2x+2y=8\\) has <b>no solution</b> (the second says \\(x+y=4\\)); \\(x+y=3,\\ 2x+2y=6\\) has <b>infinitely many</b> (it is the same equation twice).",
      "<b>\\(D_x=0\\) is not a problem.</b> If \\(D\\ne0\\) and \\(D_x=0\\), then simply \\(x=0\\), as z in Sheet 7 system 5."
     ],
     "fig": [
      "la-dzero"
     ],
     "figAt": {
      "la-dzero": 2
     },
     "figH": {
      "la-dzero": "Watch D become 0 ‡"
     }
    },
    {
     "h": "Book: Cramer's rule for a three-loop network",
     "pts": [
      "In circuit analysis the equations come from one of Kirchhoff's laws (nodal or mesh analysis) and have the form \\(AX=B\\): A may be the resistance or conductance matrix, X the unknown currents or voltages, and B the constants of the sources.",
      "The book writes \\(x_i=\\frac{\\Delta_i}{\\Delta_A}\\), where \\(\\Delta_i\\) is formed by replacing the ith column by the b constants. Expanding \\(\\Delta_1\\) by its first column gives the same rule with cofactors: \\[x_1=\\frac{\\Delta_{11}}{\\Delta_A}b_1+\\frac{\\Delta_{21}}{\\Delta_A}b_2+\\dots+\\frac{\\Delta_{n1}}{\\Delta_A}b_n\\]",
      "<b>Example</b>: \\[5i_1-2i_2-3i_3=10\\]\\[-2i_1+4i_2-i_3=4\\]\\[-3i_1-i_2+6i_3=-2\\]\\[\\Delta_A=\\begin{vmatrix}5&-2&-3\\\\-2&4&-1\\\\-3&-1&6\\end{vmatrix}=115-30-42=43\\]\\[\\Delta_1=\\begin{vmatrix}10&-2&-3\\\\4&4&-1\\\\-2&-1&6\\end{vmatrix}=230+44-12=262\\]",
      "\\[\\Delta_2=\\begin{vmatrix}5&10&-3\\\\-2&4&-1\\\\-3&-2&6\\end{vmatrix}=110+150-48=212\\]\\[\\Delta_3=\\begin{vmatrix}5&-2&10\\\\-2&4&4\\\\-3&-1&-2\\end{vmatrix}=-20+32+140=152\\]\\[i_1=\\tfrac{262}{43}=6.09\\text{ A},\\quad i_2=\\tfrac{212}{43}=4.93\\text{ A}\\]\\[i_3=\\tfrac{152}{43}=3.53\\text{ A}\\] (The book prints 153 for \\(\\Delta_3\\); it is 152, and its answer 3.53 is right ‡.)"
     ]
    },
    {
     "h": "Book: the Gauss-Jordan method",
     "pts": [
      "<b>Gaussian elimination</b> reduces the array of coefficients to a <b>triangular</b> form; the last equation gives the last unknown, and the others follow by <b>back-substitution</b>. <b>Gauss-Jordan</b> continues until only the diagonal is left (even further, a <b>unit matrix</b>), so the unknowns are read off directly.",
      "<b>Example</b>: \\[2x_1-4x_2+x_3=-9\\]\\[4x_1+2x_2-3x_3=17\\]\\[x_1-x_2+5x_3=-11\\] Join the coefficients and the constants in one matrix: \\[\\left[\\begin{array}{ccc|c}2&-4&1&-9\\\\4&2&-3&17\\\\1&-1&5&-11\\end{array}\\right]\\]",
      "<b>Steps 1 and 2</b>: \\(R_2-2R_1\\) and \\(R_3-\\frac12R_1\\). <b>Step 3</b>: \\(R_3-\\frac1{10}R_2\\). \\[\\left[\\begin{array}{ccc|c}2&-4&1&-9\\\\0&10&-5&35\\\\0&1&\\frac92&-\\frac{13}2\\end{array}\\right]\\]\\[\\left[\\begin{array}{ccc|c}2&-4&1&-9\\\\0&10&-5&35\\\\0&0&5&-10\\end{array}\\right]\\]",
      "Here the Gaussian elimination is finished. Back-substitution: \\[x_3=\\tfrac{-10}{5}=-2\\]\\[x_2=\\tfrac1{10}(35+5(-2))=2.5\\]\\[x_1=\\tfrac12(-9+4(2.5)-(-2))=1.5\\] (The book prints \\(35-5(-2)\\), which would give 4.5; its result 2.5 is right ‡.)",
      "<b>Gauss-Jordan goes on</b>: \\(R_1-\\frac15R_3\\) and \\(R_2+R_3\\), then \\(R_1+\\frac4{10}R_2\\), then divide each row by its diagonal element. \\[\\left[\\begin{array}{ccc|c}2&-4&0&-7\\\\0&10&0&25\\\\0&0&5&-10\\end{array}\\right]\\]\\[\\left[\\begin{array}{ccc|c}2&0&0&3\\\\0&10&0&25\\\\0&0&5&-10\\end{array}\\right]\\]\\[\\left[\\begin{array}{ccc|c}1&0&0&1.5\\\\0&1&0&2.5\\\\0&0&1&-2\\end{array}\\right]\\] So \\(x_1=1.5,\\ x_2=2.5,\\ x_3=-2\\)."
     ],
     "fig": [
      "la-gauss"
     ],
     "figAt": {
      "la-gauss": 4
     },
     "figH": {
      "la-gauss": "Gauss-Jordan, step by step"
     }
    },
    {
     "h": "Book: which method is more efficient?",
     "pts": [
      "The book counts multiplications and divisions for n equations (additions and subtractions take negligible computer time). <b>Cramer's rule</b> needs about \\(n^2\\times n!\\) of them.",
      "For 100 equations Cramer's rule needs about \\(10^{162}\\) operations; a fast computer doing \\(5\\times10^6\\) operations per second would need about \\(0.6\\times10^{148}\\) years.",
      "An <b>inverse matrix</b> requires slightly fewer, about \\((n^2-2n)\\times n!\\), and takes almost the same time. So these two methods are not practicable for large sets of equations.",
      "<b>Gauss elimination</b> requires \\[\\frac{n^3}{3}+n^2-\\frac n3\\] operations: 6, 17 and 343 300 for 2, 3 and 100 equations. (The book prints \\(n^2/3\\) for the first term; only \\(n^3/3\\) gives its own numbers ‡.)",
      "<b>Conclusion</b>: for large sets use Gauss elimination or Gauss-Jordan. Also, if \\(\\det A\\) is small compared with the other determinants, dividing by a small number gives problems of <b>ill-conditioning</b>. For the 2 or 3 equations of an exam, Cramer's rule is fine."
     ],
     "table": [
      [
       "Equations n",
       "Cramer's rule",
       "Gauss elimination"
      ],
      [
       "2",
       "exactly 8",
       "6"
      ],
      [
       "3",
       "51",
       "17"
      ],
      [
       "100",
       "about \\(10^{162}\\)",
       "343 300"
      ]
     ],
     "fig": [
      "la-count"
     ],
     "figAt": {
      "la-count": 3
     },
     "figH": {
      "la-count": "How much work is it?"
     }
    }
   ],
   "cards": [
    [
     "Cramer's rule (definition)",
     "One of the important methods to solve a system of equations: the values of the variables are calculated using the determinants of matrices. Also known as the determinant method."
    ],
    [
     "When can Cramer's rule be used?",
     "The system has as many equations as unknowns (A is square) and a unique solution, that is, D is not equal to 0."
    ],
    [
     "Who is Cramer's rule named after?",
     "Gabriel Cramer (1704 to 1752), who published the rule for an arbitrary number of unknowns in 1750."
    ],
    [
     "AX = B: what are A, X and B?",
     "A = coefficient matrix (must be square). X = column matrix with the variables. B = column matrix with the constants on the right side of the equations."
    ],
    [
     "What is D?",
     "\\(D=|A|\\), the determinant of the coefficients only. The exams write it \\(\\Delta\\)."
    ],
    [
     "How do you form \\(D_{x_i}\\)?",
     "Take D and replace its ith column with the column of constants B. The other columns stay."
    ],
    [
     "The formula of Cramer's rule",
     "\\[x=\\frac{\\Delta x}{\\Delta},\\quad y=\\frac{\\Delta y}{\\Delta},\\quad z=\\frac{\\Delta z}{\\Delta},\\quad \\Delta\\ne0\\]"
    ],
    [
     "2×2: D for a₁x + b₁y = c₁, a₂x + b₂y = c₂",
     "\\(D=a_1b_2-a_2b_1\\)"
    ],
    [
     "2×2: Dx and Dy",
     "\\(D_x=c_1b_2-c_2b_1\\) and \\(D_y=a_1c_2-a_2c_1\\)."
    ],
    [
     "3×3: how many determinants?",
     "Four: \\(D, D_x, D_y, D_z\\), each of order 3."
    ],
    [
     "First step before the rule",
     "Arrange the equations: the unknowns on the left in the same order, the constant on the right, and 0 as the coefficient of a missing unknown."
    ],
    [
     "D = 0",
     "Cramer's rule cannot be used. The system has no solution or infinitely many solutions ‡."
    ],
    [
     "D ≠ 0 but Dx = 0",
     "The solution is unique and x = 0."
    ],
    [
     "Gaussian elimination",
     "Reduce the array of coefficients to a triangular form, find the last unknown, then find the others by back-substitution."
    ],
    [
     "Gauss-Jordan method",
     "Continue the elimination until the coefficients become a diagonal (unit) matrix. The unknowns are read off directly."
    ],
    [
     "Which method for a large system?",
     "Gauss elimination or Gauss-Jordan. Cramer's rule needs about n² × n! operations, Gauss only n³/3 + n² − n/3."
    ]
   ],
   "qa": [
    [
     "Solve the system by using Cramer's Rule: \\[3a-b-5c=22\\]\\[4c=-12-a-2b\\]\\[2a-19=6b+3c\\]",
     "Arranged: \\(3a-b-5c=22\\), \\(a+2b+4c=-12\\), \\(2a-6b-3c=19\\). \\[\\Delta=\\begin{vmatrix}3&-1&-5\\\\1&2&4\\\\2&-6&-3\\end{vmatrix}=54-11+50=93\\]\\[\\Delta a=\\begin{vmatrix}22&-1&-5\\\\-12&2&4\\\\19&-6&-3\\end{vmatrix}=396-40-170=186\\]\\[\\Delta b=\\begin{vmatrix}3&22&-5\\\\1&-12&4\\\\2&19&-3\\end{vmatrix}=-120+242-215=-93\\]\\[\\Delta c=\\begin{vmatrix}3&-1&22\\\\1&2&-12\\\\2&-6&19\\end{vmatrix}=-102+43-220=-279\\]\\[a=\\frac{186}{93}=2,\\quad b=\\frac{-93}{93}=-1\\]\\[c=\\frac{-279}{93}=-3\\] The same system is a question of Final 2022/2023.",
     "Sheet 7"
    ],
    [
     "Solve the system by using Cramer's Rule: \\[u=10+4v-8w\\]\\[-4u+6v-2w=-35\\]\\[29+4w=8u+2v\\]",
     "Arranged: \\(u-4v+8w=10\\), \\(-4u+6v-2w=-35\\), \\(8u+2v-4w=29\\). \\[\\Delta=\\begin{vmatrix}1&-4&8\\\\-4&6&-2\\\\8&2&-4\\end{vmatrix}=-20+128-448=-340\\]\\[\\Delta u=\\begin{vmatrix}10&-4&8\\\\-35&6&-2\\\\29&2&-4\\end{vmatrix}=-200+792-1952=-1360\\]\\[\\Delta v=\\begin{vmatrix}1&10&8\\\\-4&-35&-2\\\\8&29&-4\\end{vmatrix}=198-320+1312=1190\\]\\[\\Delta w=\\begin{vmatrix}1&-4&10\\\\-4&6&-35\\\\8&2&29\\end{vmatrix}=244+656-560=340\\]\\[u=\\frac{-1360}{-340}=4,\\quad v=\\frac{1190}{-340}=-\\frac{7}{2}\\]\\[w=\\frac{340}{-340}=-1\\] Check: \\(4+14-8=10\\).",
     "Sheet 7"
    ],
    [
     "Solve the system by using Cramer's Rule: \\[3y-z=13-7x\\]\\[9y+x+2z=19\\]\\[-4x+14=5y-z\\]",
     "Arranged: \\(7x+3y-z=13\\), \\(x+9y+2z=19\\), \\(-4x-5y+z=-14\\). \\[\\Delta=\\begin{vmatrix}7&3&-1\\\\1&9&2\\\\-4&-5&1\\end{vmatrix}=133-27-31=75\\]\\[\\Delta x=\\begin{vmatrix}13&3&-1\\\\19&9&2\\\\-14&-5&1\\end{vmatrix}=247-141-31=75\\]\\[\\Delta y=\\begin{vmatrix}7&13&-1\\\\1&19&2\\\\-4&-14&1\\end{vmatrix}=329-117-62=150\\]\\[\\Delta z=\\begin{vmatrix}7&3&13\\\\1&9&19\\\\-4&-5&-14\\end{vmatrix}=-217-186+403=0\\]\\[x=\\frac{75}{75}=1,\\quad y=\\frac{150}{75}=2\\]\\[z=\\frac{0}{75}=0\\] \\(\\Delta z=0\\) with \\(\\Delta\\ne0\\) simply means \\(z=0\\).",
     "Sheet 7"
    ],
    [
     "Solve the system by using Cramer's Rule: \\[-6p-4q+3r=11\\]\\[10q-2r+23=4p\\]\\[r-9=3q-p\\]",
     "Arranged: \\(-6p-4q+3r=11\\), \\(-4p+10q-2r=-23\\), \\(p-3q+r=9\\). \\[\\Delta=\\begin{vmatrix}-6&-4&3\\\\-4&10&-2\\\\1&-3&1\\end{vmatrix}=-24-8+6=-26\\]\\[\\Delta p=\\begin{vmatrix}11&-4&3\\\\-23&10&-2\\\\9&-3&1\\end{vmatrix}=44-20-63=-39\\]\\[\\Delta q=\\begin{vmatrix}-6&11&3\\\\-4&-23&-2\\\\1&9&1\\end{vmatrix}=30+22-39=13\\]\\[\\Delta r=\\begin{vmatrix}-6&-4&11\\\\-4&10&-23\\\\1&-3&9\\end{vmatrix}=-126-52+22=-156\\]\\[p=\\frac{-39}{-26}=\\frac{3}{2},\\quad q=\\frac{13}{-26}=-\\frac{1}{2}\\]\\[r=\\frac{-156}{-26}=6\\] Check in the third equation: \\(\\frac32+\\frac32+6=9\\).",
     "Sheet 7"
    ],
    [
     "Solve the system by using Cramer's Rule: \\[2w-x+y=0\\]\\[x-w+3y=-21\\]\\[-x-y=13+w\\]",
     "Arranged in the order w, x, y: \\(2w-x+y=0\\), \\(-w+x+3y=-21\\), \\(-w-x-y=13\\). \\[\\Delta=\\begin{vmatrix}2&-1&1\\\\-1&1&3\\\\-1&-1&-1\\end{vmatrix}=4+4+2=10\\]\\[\\Delta w=\\begin{vmatrix}0&-1&1\\\\-21&1&3\\\\13&-1&-1\\end{vmatrix}=0-18+8=-10\\]\\[\\Delta x=\\begin{vmatrix}2&0&1\\\\-1&-21&3\\\\-1&13&-1\\end{vmatrix}=-36+0-34=-70\\]\\[\\Delta y=\\begin{vmatrix}2&-1&0\\\\-1&1&-21\\\\-1&-1&13\\end{vmatrix}=-16-34+0=-50\\]\\[w=\\frac{-10}{10}=-1,\\quad x=\\frac{-70}{10}=-7\\]\\[y=\\frac{-50}{10}=-5\\] Check: \\(2(-1)+7-5=0\\).",
     "Sheet 7"
    ],
    [
     "Solve the system by using Cramer's Rule: \\[-19=4b-5c+9d\\]\\[d+6b=9+2c\\]\\[3c-2b+8d=-28\\]",
     "Arranged: \\(4b-5c+9d=-19\\), \\(6b-2c+d=9\\), \\(-2b+3c+8d=-28\\). \\[\\Delta=\\begin{vmatrix}4&-5&9\\\\6&-2&1\\\\-2&3&8\\end{vmatrix}=-76+250+126=300\\]\\[\\Delta b=\\begin{vmatrix}-19&-5&9\\\\9&-2&1\\\\-28&3&8\\end{vmatrix}=361+500-261=600\\]\\[\\Delta c=\\begin{vmatrix}4&-19&9\\\\6&9&1\\\\-2&-28&8\\end{vmatrix}=400+950-1350=0\\]\\[\\Delta d=\\begin{vmatrix}4&-5&-19\\\\6&-2&9\\\\-2&3&-28\\end{vmatrix}=116-750-266=-900\\]\\[b=\\frac{600}{300}=2,\\quad c=\\frac{0}{300}=0\\]\\[d=\\frac{-900}{300}=-3\\] Check: \\(4(2)-0+9(-3)=-19\\).",
     "Sheet 7"
    ],
    [
     "State Cramer's rule for a system of n linear equations in n unknowns, and say when it can be used.",
     "Write the system as \\(AX=B\\), where A is the square coefficient matrix. Let \\(D=|A|\\), and let \\(D_{x_i}\\) be the same determinant with its ith column replaced by B. If \\(D\\ne0\\) the system has a unique solution: \\[x_i=\\frac{D_{x_i}}{D},\\quad i=1,2,\\dots,n\\] It is also called the determinant method."
    ],
    [
     "Solve by the Gauss-Jordan method: \\[2x_1-4x_2+x_3=-9\\]\\[4x_1+2x_2-3x_3=17\\]\\[x_1-x_2+5x_3=-11\\]",
     "Work on the joint matrix. \\(R_2-2R_1\\) and \\(R_3-\\frac12R_1\\) clear column 1; \\(R_3-\\frac1{10}R_2\\) gives the last row \\(0,0,5,-10\\). Then \\(R_1-\\frac15R_3\\) and \\(R_2+R_3\\) give \\(2,-4,0,-7\\) and \\(0,10,0,25\\). \\(R_1+\\frac{4}{10}R_2\\) gives \\(2,0,0,3\\). Divide by the diagonal: \\[x_1=1.5,\\quad x_2=2.5,\\quad x_3=-2\\]",
     "Book"
    ]
   ],
   "quiz": [
    {
     "q": "Solve the system by using Cramer's Rule: \\(5x-9y=7,\\ -3x+7y=-5\\).",
     "o": [
      [
       "\\(x=4,\\ y=-4\\)",
       "These are \\(D_x\\) and \\(D_y\\). They must still be divided by \\(D=8\\)."
      ],
      [
       "\\(x=\\frac12,\\ y=-\\frac12\\)",
       "Correct. The three determinants are \\(D=35-27=8\\), \\(D_x=49-45=4\\), \\(D_y=-25+21=-4\\), then divide by 8."
      ],
      [
       "\\(x=-\\frac12,\\ y=\\frac12\\)",
       "The signs are reversed: D was computed as \\(27-35=-8\\)."
      ],
      [
       "\\(x=2,\\ y=-2\\)",
       "This divides D by \\(D_x\\) and by \\(D_y\\). The formula is \\(D_x\\) over D."
      ]
     ],
     "a": 1,
     "src": "Sheet 7"
    },
    {
     "q": "Solve the system by using Cramer's Rule: \\(2x+3y=0,\\ x+y=-1\\).",
     "o": [
      [
       "\\(x=3,\\ y=-2\\)",
       "These are \\(D_x\\) and \\(D_y\\); D is −1, so dividing changes both signs."
      ],
      [
       "\\(x=2,\\ y=-3\\)",
       "The two values were exchanged: \\(D_x\\) belongs to x and gives −3."
      ],
      [
       "\\(x=\\frac35,\\ y=-\\frac25\\)",
       "The two products of D were added: \\(2+3=5\\). It is \\(2-3=-1\\)."
      ],
      [
       "\\(x=-3,\\ y=2\\)",
       "Correct. Dividing by \\(D=-1\\) changes the signs of \\(D_x=3\\) and \\(D_y=-2\\). Check: \\(2(-3)+3(2)=0\\) and \\(-3+2=-1\\)."
      ]
     ],
     "a": 3,
     "src": "Sheet 7"
    },
    {
     "q": "Solve the system by using Cramer's Rule: \\[2s-3t-u=-33\\]\\[s+t=16-u\\]\\[-t=47-3s-4u\\]",
     "o": [
      [
       "\\(s=-3,\\ t=4,\\ u=15\\)",
       "Correct. Divide each determinant by 17: \\(D=17\\), \\(D_s=-51\\), \\(D_t=68\\), \\(D_u=255\\). Check: \\(-3+4+15=16\\)."
      ],
      [
       "\\(s=3,\\ t=4,\\ u=15\\)",
       "The minus of \\(D_s=-51\\) was lost. The sum would be 22, not 16."
      ],
      [
       "\\(s=4,\\ t=-3,\\ u=15\\)",
       "The values of s and t were exchanged. The first equation gives \\(8+9-15=2\\), not −33."
      ],
      [
       "\\(s=-51,\\ t=68,\\ u=255\\)",
       "These are the determinants. Each one must be divided by \\(D=17\\)."
      ]
     ],
     "a": 0,
     "src": "Sheet 7"
    },
    {
     "q": "Solve the system by using Cramer's Rule: \\[r+2s=-25+t\\]\\[3r-s+2t=34\\]\\[-2s=27+t-2r\\]",
     "o": [
      [
       "\\(r=4,\\ s=12,\\ t=5\\)",
       "The sign of s was lost. The first equation would give \\(4+24=28\\), but \\(-25+5=-20\\)."
      ],
      [
       "\\(r=92,\\ s=-276,\\ t=115\\)",
       "These are the three determinants before the division by \\(D=23\\)."
      ],
      [
       "\\(r=4,\\ s=-12,\\ t=5\\)",
       "Correct. The determinants 92, −276, 115 divided by 23. Check: \\(3(4)+12+2(5)=34\\)."
      ],
      [
       "\\(r=5,\\ s=-12,\\ t=4\\)",
       "The values of r and t were exchanged. The second equation would give \\(15+12+8=35\\)."
      ]
     ],
     "a": 2,
     "src": "Sheet 7"
    },
    {
     "q": "The system \\(2x-y=5,\\ x+y=4\\) is solved by Cramer's rule. The solution is",
     "o": [
      [
       "\\(x=9,\\ y=3\\)",
       "These are \\(D_x=9\\) and \\(D_y=3\\) before dividing by \\(D=3\\)."
      ],
      [
       "\\(x=1,\\ y=3\\)",
       "The values were exchanged, and the first equation fails: \\(2(1)-3=-1\\), not 5."
      ],
      [
       "\\(x=3,\\ y=-1\\)",
       "The first equation would give \\(6+1=7\\), not 5. \\(D_y=8-5=3\\) is positive."
      ],
      [
       "\\(x=3,\\ y=1\\)",
       "Correct. The determinants are \\(D=3\\), \\(D_x=9\\), \\(D_y=3\\); dividing by 3 gives 3 and 1."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "For the system \\(x+y+z=6,\\ y+3z=11,\\ x+z=2y\\) (order x, y, z), the determinant \\(D_y\\) is",
     "o": [
      [
       "\\(2\\)",
       "This is the value of y, that is \\(D_y/D=18/9\\), not the determinant itself."
      ],
      [
       "\\(18\\)",
       "Correct. Column 2 is replaced by 6, 11, 0: \\(1(11)-6(-3)+1(-11)=18\\)."
      ],
      [
       "\\(9\\)",
       "This is D, the determinant of the coefficients (and also \\(D_x\\))."
      ],
      [
       "\\(27\\)",
       "This is \\(D_z\\): there the constants stand in column 3."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Cramer's rule is also known as the",
     "o": [
      [
       "determinant method",
       "Correct. The values of the variables are calculated using the determinants of matrices."
      ],
      [
       "elimination method",
       "Elimination removes unknowns by combining rows (Gauss); it does not divide determinants."
      ],
      [
       "inverse matrix method",
       "That method computes \\(X=A^{-1}B\\), which is a different way to solve \\(AX=B\\)."
      ],
      [
       "substitution method",
       "Substitution puts one unknown in terms of the others; no determinants are used."
      ]
     ],
     "a": 0
    },
    {
     "q": "Cramer's rule gives the solution of a system when",
     "o": [
      [
       "there are more unknowns than equations",
       "Then the coefficient matrix is not square, so it has no determinant."
      ],
      [
       "all the constants are zero",
       "Zero constants are allowed but not needed. What matters is the determinant of the coefficients."
      ],
      [
       "equations and unknowns are equal in number and \\(D\\ne0\\)",
       "Correct. A must be square to have a determinant, and D is in the denominator."
      ],
      [
       "equations and unknowns are equal in number and \\(D=0\\)",
       "With \\(D=0\\) the rule would divide by zero, so it cannot be used."
      ]
     ],
     "a": 2
    },
    {
     "q": "To form \\(D_y\\) for the unknowns x, y, z we take D and",
     "o": [
      [
       "replace row 2 with the constants",
       "The coefficients of one unknown form a column, not a row. A row is one whole equation."
      ],
      [
       "replace column 1 with the constants",
       "Column 1 holds the coefficients of x, so this gives \\(D_x\\)."
      ],
      [
       "add the constants as a fourth column",
       "Then the array is 3×4, not square, and has no determinant."
      ],
      [
       "replace column 2 with the constants",
       "Correct. Column 2 holds the coefficients of y; the other two columns stay."
      ]
     ],
     "a": 3
    },
    {
     "q": "Solve \\(3x+2y=12,\\ x-y=-1\\).",
     "o": [
      [
       "\\(x=2,\\ y=3\\)",
       "Correct. Divide by the negative D: \\(D=-5\\), \\(D_x=-12+2=-10\\), \\(D_y=-3-12=-15\\), so x = 2 and y = 3."
      ],
      [
       "\\(x=-2,\\ y=-3\\)",
       "D was taken as +5. It is \\((3)(-1)-(2)(1)=-5\\), and minus over minus is plus."
      ],
      [
       "\\(x=3,\\ y=2\\)",
       "The values were exchanged. The second equation would give \\(3-2=1\\), not −1."
      ],
      [
       "\\(x=10,\\ y=15\\)",
       "D was computed as \\(-3+2=-1\\) by adding the products. The rule subtracts: −5."
      ]
     ],
     "a": 0
    },
    {
     "q": "The equation \\(2y=7-3x+z\\) is written in the order x, y, z. Its row of coefficients and its constant are",
     "o": [
      [
       "\\(-3,\\ 2,\\ 1\\) and 7",
       "The terms \\(-3x\\) and \\(z\\) moved to the left, so their signs must change."
      ],
      [
       "\\(3,\\ 2,\\ -1\\) and 7",
       "Correct. \\(3x+2y-z=7\\): the terms that cross the equals sign change their signs."
      ],
      [
       "\\(2,\\ 3,\\ -1\\) and 7",
       "The signs are right but the order is y, x, z. The order asked for is x, y, z."
      ],
      [
       "\\(3,\\ 2,\\ -1\\) and \\(-7\\)",
       "The 7 stays on the right side, so its sign does not change."
      ]
     ],
     "a": 1
    },
    {
     "q": "In a system with the unknowns x, y, z one equation is \\(x+z=4\\). Its row in D is",
     "o": [
      [
       "\\(1,\\ 1,\\ 0\\)",
       "This is the row of \\(x+y=4\\). The 0 must stand in the place of y, the missing unknown."
      ],
      [
       "\\(1,\\ 1,\\ 4\\)",
       "The constant 4 is not a coefficient; it goes in the column B."
      ],
      [
       "\\(1,\\ 0,\\ 1\\)",
       "Correct. y does not appear, so its coefficient is 0 and it keeps its place."
      ],
      [
       "\\(0,\\ 1,\\ 0\\)",
       "The 1 and the 0 are reversed: x and z have coefficient 1, y has 0."
      ]
     ],
     "a": 2
    },
    {
     "q": "Solve \\[x+y-z=0\\]\\[2x-y+z=6\\]\\[x+2y+z=7\\] What is z?",
     "o": [
      [
       "\\(-3\\)",
       "\\(D_z=-27\\) and \\(D=-9\\): minus over minus gives plus 3."
      ],
      [
       "\\(1\\)",
       "This is the value of the second unknown y, from \\(D_y=-9\\)."
      ],
      [
       "\\(2\\)",
       "This is the value of the first unknown x, from \\(D_x=-18\\)."
      ],
      [
       "\\(3\\)",
       "Correct. Minus over minus is plus: \\(D=-9\\) and \\(D_z=-27\\), so \\(z=3\\). Check: \\(2+1-3=0\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "The determinant of the coefficients of \\(3a-b-5c=22,\\ a+2b+4c=-12,\\ 2a-6b-3c=19\\) is",
     "o": [
      [
       "\\(93\\)",
       "Correct. Arranged coefficients, expanded by the first row: \\(3(-6+24)+1(-3-8)-5(-6-4)=54-11+50=93\\)."
      ],
      [
       "\\(115\\)",
       "This is \\(54+11+50\\), a sign mistake. The middle term is \\(-(-1)(-11)=-11\\)."
      ],
      [
       "\\(-7\\)",
       "This is \\(54-11-50\\), a sign mistake. The last term is \\((-5)(-10)=+50\\)."
      ],
      [
       "\\(186\\)",
       "This is \\(\\Delta a\\), with the constants 22, −12, 19 in column 1."
      ]
     ],
     "a": 0
    },
    {
     "q": "If \\(D=0\\), Cramer's rule gives \\(x=0\\).",
     "o": [
      [
       "True",
       "D stands in the denominator. A zero there means the rule cannot be used, not that x is 0."
      ],
      [
       "False",
       "Correct. It is \\(D_x=0\\) with \\(D\\ne0\\) that gives \\(x=0\\). With \\(D=0\\) we cannot divide."
      ]
     ],
     "a": 1
    },
    {
     "q": "In \\(AX=B\\) for a system of equations, B is the",
     "o": [
      [
       "square matrix of the coefficients",
       "That is A. It must be square so that its determinant exists."
      ],
      [
       "column matrix with the variables",
       "That is X, the column of the unknowns that we want to find."
      ],
      [
       "column matrix with the constants",
       "Correct. B holds the numbers on the right side of the equations."
      ],
      [
       "determinant of the coefficients",
       "That is \\(D=|A|\\), a single number and not a matrix."
      ]
     ],
     "a": 2
    },
    {
     "q": "The solution by using Cramer's rule to solve the equations is",
     "o": [
      [
       "\\(X=\\frac{\\Delta x}{\\Delta},\\ Y=\\frac{\\Delta Y}{\\Delta},\\ Z=\\frac{\\Delta Z}{\\Delta}\\)",
       "Correct. Each unknown is its own determinant (its column replaced by the constants) divided by the determinant Δ of the coefficients. The slides write the same with D. (L6, Cramer's Rule 3×3)"
      ],
      [
       "\\(x=\\frac{\\Delta x}{\\Delta},\\ y=\\frac{\\Delta y}{y},\\ z=\\frac{\\Delta m}{\\Delta}\\)",
       "y is divided by y instead of Δ, and Δm does not exist in a system of x, y and z."
      ],
      [
       "\\(X=\\frac{\\Delta z}{z},\\ y=\\frac{\\Delta x}{\\Delta},\\ z=\\frac{\\Delta x}{\\Delta}\\)",
       "The numerators belong to other unknowns, and the first one is divided by z instead of Δ."
      ],
      [
       "\\(x=\\frac{\\Delta x}{\\Delta},\\ y=\\frac{\\Delta z}{\\Delta},\\ z=\\frac{\\Delta x}{\\Delta}\\)",
       "Only x is right: y uses Δz and z uses Δx, so the replaced columns are exchanged."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26, Exam 2023/24, Exam 2022/23, Exam 2021/22"
    }
   ]
  },
  {
   "n": 7,
   "title": "Higher Order Linear DEs with Constant Coefficients",
   "notes": [
    {
     "h": "The nth order linear ODE and the D operator",
     "pts": [
      "<b>Form of the nth order linear ODE</b>: \\[a_n\\frac{d^ny}{dx^n}+a_{n-1}\\frac{d^{n-1}y}{dx^{n-1}}+\\dots\\] \\[\\dots+a_1\\frac{dy}{dx}+a_0y=f(x)\\] ‡ The slide prints \\(dy^n\\) under the first derivative; it must be \\(dx^n\\).",
      "<b>It is linear when</b>: (1) y and all its derivatives are of the first degree; (2) all the coefficients \\(a_n,a_{n-1},\\dots,a_0\\) are functions of the independent variable x only, or constants.",
      "If \\(f(x)=0\\) the DE is <b>homogeneous</b>; if \\(f(x)\\ne0\\) it is <b>non-homogeneous</b>. This lecture solves the homogeneous one with <b>constant</b> coefficients.",
      "This word \"homogeneous\" (right side zero) is not the one of Lecture 2, where homogeneous first order DEs depend on \\(\\frac yx\\).",
      "<b>The D operator</b> is defined to be \\(D=\\frac d{dx}\\), so \\(Dy=\\frac{dy}{dx}\\). In the same way \\[D^2=\\frac{d^2}{dx^2},\\qquad D^2y=\\frac{d^2y}{dx^2}\\] \\[D^n=\\frac{d^n}{dx^n},\\qquad D^ny=\\frac{d^ny}{dx^n}\\]",
      "Example of the notation: \\((D^4-8D^2+16)y=0\\) means \\(y^{(4)}-8y''+16y=0\\). The number 16 multiplies y itself."
     ]
    },
    {
     "h": "The theorem: independent solutions make the general solution",
     "pts": [
      "<b>Theorem (lecture)</b>: if \\(y_1,y_2,\\dots,y_n\\) are n <b>independent</b> solutions of the homogeneous DE, then the general solution is \\[y(x)=c_1y_1+c_2y_2+\\dots+c_ny_n\\]",
      "So a DE of order n needs n independent solutions and has <b>n constants</b>. Second order: 2 constants. Fourth order: 4 constants. Count them before you finish.",
      "<b>Book Theorem 3</b>: if \\(y_1\\) and \\(y_2\\) are both solutions of the linear homogeneous DE, then \\(c_1y_1+c_2y_2\\) is also a solution for any constants. Reason: substitute; the terms group into \\(c_1(0)+c_2(0)=0\\).",
      "<b>Linearly independent</b> (two functions): neither one is a constant multiple of the other. Book: \\(x^2\\) and \\(5x^2\\) are linearly <b>dependent</b>; \\(e^x\\) and \\(xe^x\\) are linearly <b>independent</b>.",
      "<b>Book Theorem 4</b>: for \\(P(x)y''+Q(x)y'+R(x)y=0\\) with P(x) never 0, two linearly independent solutions give the general solution \\(y=c_1y_1+c_2y_2\\)."
     ]
    },
    {
     "h": "Complementary, particular and general solutions",
     "pts": [
      "<b>The complementary (or homogeneous) solution</b> is the solution of the homogeneous case. Its symbol is \\(y_c\\).",
      "<b>The particular solution</b> is any solution that satisfies the non-homogeneous case. Its symbol is \\(y_p\\).",
      "<b>The general solution</b>: \\[y_G=y_c+y_p\\]",
      "<b>Book comment</b>: \\(y_c\\) is never a solution of the given non-homogeneous DE. It comes from the corresponding homogeneous DE, the one with the same left side and 0 on the right. The particular solution always is a solution of the given DE.",
      "<b>Why the sum works (book)</b>: the difference of any two solutions of the non-homogeneous DE solves the homogeneous DE. So every solution is one particular solution plus some \\(y_c\\).",
      "The book names two ways to find the particular solution: the method of <b>undetermined coefficients</b> and <b>variation of parameters</b>, and says only the first is studied. Its page then gives no example; the exam question that needs it is solved further down."
     ]
    },
    {
     "h": "The characteristic equation and the three cases",
     "pts": [
      "Take \\(y''+a_1y'+a_0y=0\\) and try \\(y=e^{\\lambda x}\\), because its derivatives are multiples of itself: \\[y'=\\lambda e^{\\lambda x},\\qquad y''=\\lambda^2e^{\\lambda x}\\] \\[(\\lambda^2+a_1\\lambda+a_0)e^{\\lambda x}=0\\]",
      "\\(e^{\\lambda x}\\) is never 0, so \\[\\lambda^2+a_1\\lambda+a_0=0\\] This is called the <b>characteristic equation (c/e)</b>, or <b>auxiliary equation</b>, of the DE.",
      "<b>Quick rule</b>: replace \\(y''\\) by \\(\\lambda^2\\), \\(y'\\) by \\(\\lambda\\) and <b>y by 1</b>. If y itself is missing there is no constant term; if \\(y'\\) is missing there is no \\(\\lambda\\) term.",
      "Find the roots by factoring, or for \\(ay''+by'+cy=0\\) by the quadratic formula: \\[\\lambda=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\] The book writes r instead of \\(\\lambda\\).",
      "The sign of the discriminant \\(b^2-4ac\\) decides the case. Learn the table by heart: every final asks it directly."
     ],
     "table": [
      [
       "Discriminant",
       "Roots",
       "Solution"
      ],
      [
       "\\(b^2-4ac\\gt0\\)",
       "\\(\\lambda_1\\ne\\lambda_2\\), real and distinct",
       "\\(y=c_1e^{\\lambda_1x}+c_2e^{\\lambda_2x}\\)"
      ],
      [
       "\\(b^2-4ac=0\\)",
       "\\(\\lambda_1=\\lambda_2=\\lambda\\), repeated",
       "\\(y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\)"
      ],
      [
       "\\(b^2-4ac\\lt0\\)",
       "\\(\\lambda_{1,2}=\\alpha\\pm i\\beta\\), complex conjugate",
       "\\(y=e^{\\alpha x}(c_1\\cos\\beta x+c_2\\sin\\beta x)\\)"
      ]
     ],
     "fig": [
      "la-char"
     ],
     "figAt": {
      "la-char": 4
     },
     "figH": {
      "la-char": "The characteristic equation machine: set a, b, c"
     }
    },
    {
     "h": "Case 1: real and distinct roots",
     "pts": [
      "The solution is \\[y=c_1e^{\\lambda_1x}+c_2e^{\\lambda_2x}\\]",
      "<b>Lecture example</b> (Final 2023/2024, written): \\(y''+5y'+6y=0\\). \\[\\lambda^2+5\\lambda+6=0\\] \\[(\\lambda+2)(\\lambda+3)=0\\] \\[\\lambda_1=-2,\\quad\\lambda_2=-3\\] \\[y=c_1e^{-2x}+c_2e^{-3x}\\]",
      "The root is the number that makes the bracket zero: from \\((\\lambda+2)=0\\) the root is -2, <b>not</b> +2.",
      "<b>Book Example 1</b> (also Sheet 2): \\(y''+y'-6y=0\\). \\[(\\lambda-2)(\\lambda+3)=0\\] \\[y=c_1e^{2x}+c_2e^{-3x}\\]",
      "<b>Book Example 2</b>, roots that do not factor: \\(3y''+y'-y=0\\). \\[3\\lambda^2+\\lambda-1=0\\] \\[\\lambda=\\frac{-1\\pm\\sqrt{1+12}}6=\\frac{-1\\pm\\sqrt{13}}6\\] \\[y=c_1e^{(-1+\\sqrt{13})x/6}+c_2e^{(-1-\\sqrt{13})x/6}\\]"
     ]
    },
    {
     "h": "Case 2: complex conjugate roots",
     "pts": [
      "The roots are \\(\\lambda_{1,2}=\\alpha\\pm i\\beta\\) and the solution is \\[y=e^{\\alpha x}(c_1\\cos\\beta x+c_2\\sin\\beta x)\\] The real part \\(\\alpha\\) goes to the exponential, the number next to i, \\(\\beta\\), goes to cos and sin.",
      "<b>Lecture example</b> (a choice in the Final 2021/2022): \\(y''+4y'+13y=0\\). \\[\\lambda^2+4\\lambda+13=0\\] \\[\\lambda=\\frac{-4\\pm\\sqrt{16-52}}2=\\frac{-4\\pm6i}2\\] \\[\\lambda_{1,2}=-2\\pm3i\\] \\[y=e^{-2x}(c_1\\cos3x+c_2\\sin3x)\\]",
      "<b>Lecture example</b> (three finals): \\(y''+9y=0\\). \\[\\lambda^2+9=0,\\qquad\\lambda_{1,2}=\\pm3i\\] Here \\(\\alpha=0\\), \\(\\beta=3\\) and \\(e^{0x}=1\\): \\[y=c_1\\cos3x+c_2\\sin3x\\] ‡ The slide writes \\(\\lambda_1=\\lambda_2=\\pm3i\\). The two roots are different, 3i and -3i; this is not the repeated case.",
      "Compare: \\(y''-9y=0\\) gives \\(\\lambda=\\pm3\\), real roots, so \\(y=c_1e^{3x}+c_2e^{-3x}\\). The sign makes the whole difference.",
      "<b>Book Example 4</b>: \\(y''-6y'+13y=0\\). \\[\\lambda=\\frac{6\\pm\\sqrt{36-52}}2=\\frac{6\\pm\\sqrt{-16}}2=3\\pm2i\\] \\[y=e^{3x}(c_1\\cos2x+c_2\\sin2x)\\]",
      "<b>Why cos and sin appear (book)</b>: Euler's equation \\(e^{i\\theta}=\\cos\\theta+i\\sin\\theta\\). \\[C_1e^{(\\alpha+i\\beta)x}+C_2e^{(\\alpha-i\\beta)x}\\] \\[=e^{\\alpha x}[(C_1+C_2)\\cos\\beta x+i(C_1-C_2)\\sin\\beta x]\\] Call \\(c_1=C_1+C_2\\) and \\(c_2=i(C_1-C_2)\\).",
      "In general (book) \\(\\alpha=-\\frac b{2a}\\) and \\(\\beta=\\frac{\\sqrt{4ac-b^2}}{2a}\\). Do not forget to divide <b>both</b> by 2a."
     ]
    },
    {
     "h": "Case 3: repeated roots",
     "pts": [
      "\\(\\lambda_1=\\lambda_2=\\lambda\\) and the solution is \\[y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\] The second solution is multiplied by <b>x</b>.",
      "<b>Lecture example</b>: \\(y''-4y'+4y=0\\). \\[\\lambda^2-4\\lambda+4=0\\] \\[(\\lambda-2)^2=0,\\qquad\\lambda_1=\\lambda_2=2\\] \\[y=c_1e^{2x}+c_2xe^{2x}\\]",
      "<b>Lecture example</b> (Final 2025/2026 written, Final 2023/2024 choice): \\(y''+2y'+y=0\\). \\[\\lambda^2+2\\lambda+1=0\\] \\[(\\lambda+1)^2=0,\\qquad\\lambda_1=\\lambda_2=-1\\] \\[y=c_1e^{-x}+c_2xe^{-x}\\]",
      "<b>Book Example 3</b> (the page lost the equation itself): \\(4y''+12y'+9y=0\\). \\[4\\lambda^2+12\\lambda+9=(2\\lambda+3)^2=0\\] \\[\\lambda=-\\tfrac32,\\quad y=c_1e^{-3x/2}+c_2xe^{-3x/2}\\]",
      "<b>Why the x is needed</b>: \\(c_1e^{\\lambda x}+c_2e^{\\lambda x}=(c_1+c_2)e^{\\lambda x}\\) is only <b>one</b> solution with one constant. A second order DE needs two independent solutions, and \\(e^{\\lambda x}\\), \\(xe^{\\lambda x}\\) are independent.",
      "<b>The book's check</b>: put \\(y_2=xe^{rx}\\) in \\(ay''+by'+cy\\): \\[(2ar+b)e^{rx}+(ar^2+br+c)xe^{rx}=0\\] The first bracket is 0 because \\(r=-\\frac b{2a}\\), the second because r is a root."
     ],
     "fig": [
      "la-cases",
      "la-shapes"
     ],
     "figAt": {
      "la-cases": 5,
      "la-shapes": 5
     },
     "figH": {
      "la-cases": "Name the case: ten equations",
      "la-shapes": "What do the solutions look like?"
     }
    },
    {
     "h": "Initial-value and boundary-value problems",
     "pts": [
      "<b>Initial-value problem (IVP)</b>: both conditions are at the <b>same</b> point, \\(y(x_0)=y_0\\) and \\(y'(x_0)=y_1\\). Under the book's conditions (continuous coefficients, \\(P(x)\\ne0\\)) it has exactly one solution.",
      "<b>Method</b>: find the general solution, differentiate it, put the conditions, solve two equations for \\(c_1\\) and \\(c_2\\).",
      "<b>Lecture example</b>: \\(y''-4y'-5y=0\\), \\(y(0)=1\\), \\(y'(0)=0\\). \\[(\\lambda-5)(\\lambda+1)=0,\\quad\\lambda=5,\\,-1\\] \\[y=c_1e^{5x}+c_2e^{-x}\\] \\[y'=5c_1e^{5x}-c_2e^{-x}\\]",
      "At x = 0 every exponential is 1: \\[c_1+c_2=1,\\qquad5c_1-c_2=0\\] Add them: \\(6c_1=1\\), so \\(c_1=\\frac16\\), \\(c_2=\\frac56\\). \\[y=\\tfrac16e^{5x}+\\tfrac56e^{-x}\\]",
      "<b>Book Example 5</b>: \\(y''+y'-6y=0\\), \\(y(0)=1\\), \\(y'(0)=0\\). \\[c_1+c_2=1,\\qquad2c_1-3c_2=0\\] \\(c_2=\\frac23c_1\\) gives \\(c_1=\\frac35\\), \\(c_2=\\frac25\\): \\[y=\\tfrac35e^{2x}+\\tfrac25e^{-3x}\\]",
      "<b>Boundary-value problem (BVP)</b>: the conditions are at two <b>different</b> points, \\(y(x_0)=y_0\\) and \\(y(x_1)=y_1\\). Unlike an IVP, a BVP does <b>not always</b> have a solution.",
      "<b>Book Example 6</b>: \\(y''+2y'+y=0\\), \\(y(0)=1\\), \\(y(1)=3\\). \\(y=c_1e^{-x}+c_2xe^{-x}\\). First \\(c_1=1\\); then \\[e^{-1}+c_2e^{-1}=3\\ \\Rightarrow\\ 1+c_2=3e\\] \\[y=e^{-x}+(3e-1)xe^{-x}\\]"
     ],
     "fig": [
      "la-ivp7",
      "la-bvp"
     ],
     "figAt": {
      "la-ivp7": 4,
      "la-bvp": 6
     },
     "figH": {
      "la-ivp7": "An IVP: a point and a slope find the constants",
      "la-bvp": "A BVP: aim at the second point"
     }
    },
    {
     "h": "Higher orders: the three steps",
     "pts": [
      "For \\[a_ny^{(n)}+a_{n-1}y^{(n-1)}+\\dots+a_1y'+a_0y=0\\] <b>(1) Set the c/e</b>: \\[a_n\\lambda^n+a_{n-1}\\lambda^{n-1}+\\dots+a_1\\lambda+a_0=0\\] <b>(2) Find the roots</b> \\(\\lambda_1,\\lambda_2,\\dots,\\lambda_n\\). <b>(3)</b> According to the nature of these roots, write the linearly independent solutions.",
      "The three cases are used root by root (see the table) and all parts are added. The number of constants must equal the order n.",
      "<b>Finding the roots</b>: take \\(\\lambda\\) out if there is no constant term; group terms; treat \\(\\lambda^4,\\lambda^2\\) as a quadratic in \\(\\lambda^2\\); or try small divisors of the constant term (\\(\\pm1,\\pm2\\)) and divide.",
      "The rows for a root repeated k times (k above 2) continue the same pattern ‡: each new copy of the root is multiplied by one more x."
     ],
     "table": [
      [
       "Root of the c/e",
       "Part of the solution"
      ],
      [
       "\\(\\lambda=0\\)",
       "\\(c_1\\) (because \\(e^{0x}=1\\))"
      ],
      [
       "real \\(\\lambda\\), once",
       "\\(c_1e^{\\lambda x}\\)"
      ],
      [
       "real \\(\\lambda\\), twice",
       "\\(c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\)"
      ],
      [
       "real \\(\\lambda\\), k times",
       "\\((c_1+c_2x+\\dots+c_kx^{k-1})e^{\\lambda x}\\)"
      ],
      [
       "\\(\\alpha\\pm i\\beta\\), once",
       "\\(e^{\\alpha x}(c_1\\cos\\beta x+c_2\\sin\\beta x)\\)"
      ],
      [
       "\\(\\alpha\\pm i\\beta\\), twice",
       "the same, plus x times a second copy with new constants"
      ]
     ]
    },
    {
     "h": "Higher orders: the four lecture examples",
     "pts": [
      "<b>Example 1</b>: \\(y'''-2y''-3y'=0\\). \\[\\lambda^3-2\\lambda^2-3\\lambda=0\\] \\[\\lambda(\\lambda^2-2\\lambda-3)=0\\] \\[\\lambda(\\lambda-3)(\\lambda+1)=0\\] \\[\\lambda_1=0,\\ \\lambda_2=-1,\\ \\lambda_3=3\\] \\[y=c_1e^{0x}+c_2e^{-x}+c_3e^{3x}\\] \\[y=c_1+c_2e^{-x}+c_3e^{3x}\\]",
      "Do not divide by \\(\\lambda\\) and lose the root 0: the lone constant \\(c_1\\) is a real part of the solution.",
      "<b>Example 2</b>, grouping: \\(y'''-y''+4y'-4y=0\\). \\[\\lambda^3-\\lambda^2+4\\lambda-4=0\\] \\[\\lambda^2(\\lambda-1)+4(\\lambda-1)=0\\] \\[(\\lambda-1)(\\lambda^2+4)=0\\] \\[\\lambda_1=1,\\quad\\lambda_{2,3}=\\pm2i\\] \\[y=c_1e^x+c_2\\cos2x+c_3\\sin2x\\]",
      "<b>Example 3</b>, repeated complex roots: \\((D^4+2D^2+1)y=0\\). \\[\\lambda^4+2\\lambda^2+1=0\\] \\[(\\lambda^2+1)^2=0\\] \\[\\lambda_{1,2}=\\pm i=\\lambda_{3,4}\\] \\[y=(c_1\\cos x+c_2\\sin x)\\] \\[\\quad+x(c_3\\cos x+c_4\\sin x)\\]",
      "<b>Example 4</b>, two repeated real roots: \\((D^4-8D^2+16)y=0\\). \\[\\lambda^4-8\\lambda^2+16=0\\] \\[(\\lambda^2-4)^2=0\\] \\[(\\lambda-2)^2(\\lambda+2)^2=0\\] \\[\\lambda_{1,2}=2,\\quad\\lambda_{3,4}=-2\\] \\[y=(c_1e^{2x}+c_2xe^{2x})\\] \\[\\quad+(c_3e^{-2x}+c_4xe^{-2x})\\]",
      "Examples 3 and 4 look alike but differ in one sign: \\((\\lambda^2+1)^2\\) gives cos and sin, \\((\\lambda^2-4)^2\\) gives exponentials."
     ],
     "fig": [
      "la-roots"
     ],
     "figAt": {
      "la-roots": 5
     },
     "figH": {
      "la-roots": "Every root adds its part"
     }
    },
    {
     "h": "The non-homogeneous exam question",
     "pts": [
      "Final 2021/2022, a choice: \\(y''+10y'+25y=4e^{-5x}\\). The paper says \"general solution\", but every option is a <b>particular</b> solution \\(y_p\\). The right option is \\(y_p=2x^2e^{-5x}\\).",
      "<b>Fastest way in the exam: substitute.</b> For \\(y_p=2x^2e^{-5x}\\): \\[y_p'=(4x-10x^2)e^{-5x}\\] \\[y_p''=(4-40x+50x^2)e^{-5x}\\] Adding \\(y_p''+10y_p'+25y_p\\): the \\(x^2\\) terms give \\(50-100+50=0\\), the x terms \\(-40+40=0\\), and \\(4e^{-5x}\\) is left. It fits.",
      "<b>How it is found (undetermined coefficients) ‡</b>. First \\(y_c\\): \\((\\lambda+5)^2=0\\), so \\(y_c=c_1e^{-5x}+c_2xe^{-5x}\\). The right side is \\(e^{-5x}\\), so we would try \\(Ae^{-5x}\\); but \\(e^{-5x}\\) and \\(xe^{-5x}\\) are already in \\(y_c\\), so multiply by \\(x^2\\): try \\(y_p=Ax^2e^{-5x}\\).",
      "Substituting leaves \\(2Ae^{-5x}=4e^{-5x}\\), so \\(A=2\\) ‡. The full general solution is \\[y_G=c_1e^{-5x}+c_2xe^{-5x}+2x^2e^{-5x}\\]"
     ],
     "fig": [
      "la-ledger"
     ],
     "figAt": {
      "la-ledger": 3
     },
     "figH": {
      "la-ledger": "The complementary part leaves 0, the particular part leaves the right side"
     }
    },
    {
     "h": "Sheet 2, questions 6 to 14 solved",
     "pts": [
      "Every row was checked by substitution. For questions with a number in front of \\(y''\\), the quadratic formula divides by 2a.",
      "<b>Question 8 by factoring</b>: \\(6\\lambda^2+5\\lambda-6=(3\\lambda-2)(2\\lambda+3)\\). The roots are \\(\\frac23\\) and \\(-\\frac32\\).",
      "<b>Question 9</b>: \\(\\lambda=\\frac{6\\pm\\sqrt{36+36}}{18}=\\frac{6\\pm6\\sqrt2}{18}=\\frac{1\\pm\\sqrt2}3\\).",
      "<b>Question 14</b>: \\(\\lambda=\\frac{-12\\pm\\sqrt{144-1044}}{18}=\\frac{-12\\pm30i}{18}=-\\frac23\\pm\\frac53i\\)."
     ],
     "table": [
      [
       "Equation",
       "Roots",
       "Solution"
      ],
      [
       "6. \\(y''+y'-6y=0\\)",
       "\\(2,\\ -3\\)",
       "\\(y=c_1e^{2x}+c_2e^{-3x}\\)"
      ],
      [
       "7. \\(y''-9y'+20y=0\\)",
       "\\(4,\\ 5\\)",
       "\\(y=c_1e^{4x}+c_2e^{5x}\\)"
      ],
      [
       "8. \\(6y''+5y'-6y=0\\)",
       "\\(\\frac23,\\ -\\frac32\\)",
       "\\(y=c_1e^{2x/3}+c_2e^{-3x/2}\\)"
      ],
      [
       "9. \\(9y''-6y'-y=0\\)",
       "\\(\\frac{1\\pm\\sqrt2}3\\)",
       "\\(y=c_1e^{(1+\\sqrt2)x/3}+c_2e^{(1-\\sqrt2)x/3}\\)"
      ],
      [
       "10. \\(y''-10y'+25y=0\\)",
       "\\(5,\\ 5\\)",
       "\\(y=c_1e^{5x}+c_2xe^{5x}\\)"
      ],
      [
       "11. \\(4y''+4y'+y=0\\)",
       "\\(-\\frac12,\\ -\\frac12\\)",
       "\\(y=c_1e^{-x/2}+c_2xe^{-x/2}\\)"
      ],
      [
       "12. \\(y''-4y'+13y=0\\)",
       "\\(2\\pm3i\\)",
       "\\(y=e^{2x}(c_1\\cos3x+c_2\\sin3x)\\)"
      ],
      [
       "13. \\(y''-6y'+25y=0\\)",
       "\\(3\\pm4i\\)",
       "\\(y=e^{3x}(c_1\\cos4x+c_2\\sin4x)\\)"
      ],
      [
       "14. \\(9y''+12y'+29y=0\\)",
       "\\(-\\frac23\\pm\\frac53i\\)",
       "\\(y=e^{-2x/3}(c_1\\cos\\frac{5x}3+c_2\\sin\\frac{5x}3)\\)"
      ]
     ]
    },
    {
     "h": "Sheet 8 solved",
     "pts": [
      "<b>(i)</b> \\(2y''-8y=0\\): \\(2\\lambda^2-8=0\\), \\(\\lambda^2=4\\), \\(\\lambda=\\pm2\\). \\[y=c_1e^{2x}+c_2e^{-2x}\\] There is no \\(y'\\), so there is no \\(\\lambda\\) term; do not write \\(2\\lambda^2-8\\lambda\\).",
      "<b>(ii)</b> \\(y''-2y'+y=0\\): \\((\\lambda-1)^2=0\\), repeated. \\[y=c_1e^x+c_2xe^x\\] A solved copy that goes around forgets the x here and in (v).",
      "<b>(iii)</b> \\(y''-4y'+3y=0\\): \\((\\lambda-3)(\\lambda-1)=0\\). \\[y=c_1e^{3x}+c_2e^x\\]",
      "<b>(iv)</b> \\(y''-2y'-2y=0\\): \\[\\lambda=\\frac{2\\pm\\sqrt{4+8}}2=1\\pm\\sqrt3\\] \\[y=c_1e^{(1+\\sqrt3)x}+c_2e^{(1-\\sqrt3)x}\\] The roots are real (no i), so there is no cos or sin.",
      "<b>(v)</b> \\(y'''-3y'-2y=0\\): \\(\\lambda^3-3\\lambda-2=0\\). Try -1: \\(-1+3-2=0\\), so \\(\\lambda+1\\) is a factor: \\[(\\lambda+1)(\\lambda^2-\\lambda-2)=0\\] \\[(\\lambda+1)^2(\\lambda-2)=0\\] \\[y=c_1e^{-x}+c_2xe^{-x}+c_3e^{2x}\\]",
      "<b>(vi)</b> printed \\(2y'''-3''y+y'=0\\); it means \\(2y'''-3y''+y'=0\\) ‡. \\[\\lambda(2\\lambda^2-3\\lambda+1)=0\\] \\[\\lambda(2\\lambda-1)(\\lambda-1)=0\\] \\[y=c_1+c_2e^x+c_3e^{x/2}\\]"
     ]
    }
   ],
   "cards": [
    [
     "When is an nth order ODE linear? (two conditions)",
     "(1) y and all its derivatives are of the first degree. (2) All the coefficients are functions of the independent variable x only, or constants."
    ],
    [
     "The D operator",
     "\\(D=\\frac d{dx}\\), so \\(Dy=\\frac{dy}{dx}\\), \\(D^2y=\\frac{d^2y}{dx^2}\\) and \\(D^ny=\\frac{d^ny}{dx^n}\\)."
    ],
    [
     "General solution of a homogeneous linear DE of order n",
     "\\(y=c_1y_1+c_2y_2+\\dots+c_ny_n\\), where \\(y_1,\\dots,y_n\\) are n independent solutions."
    ],
    [
     "Linearly independent functions (two)",
     "Neither is a constant multiple of the other. \\(e^x\\) and \\(xe^x\\) are independent; \\(x^2\\) and \\(5x^2\\) are dependent."
    ],
    [
     "Complementary (homogeneous) solution",
     "\\(y_c\\): the solution of the homogeneous case (right side 0)."
    ],
    [
     "Particular solution",
     "\\(y_p\\): any solution that satisfies the non-homogeneous case."
    ],
    [
     "General solution of a non-homogeneous linear DE",
     "\\(y_G=y_c+y_p\\)"
    ],
    [
     "Characteristic (auxiliary) equation",
     "Put \\(y=e^{\\lambda x}\\) in \\(y''+a_1y'+a_0y=0\\): \\(\\lambda^2+a_1\\lambda+a_0=0\\)."
    ],
    [
     "Real and distinct roots",
     "\\(y=c_1e^{\\lambda_1x}+c_2e^{\\lambda_2x}\\) (discriminant positive)"
    ],
    [
     "Repeated roots",
     "\\(y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\) (discriminant zero)"
    ],
    [
     "Complex conjugate roots",
     "\\(\\lambda_{1,2}=\\alpha\\pm i\\beta\\): \\(y=e^{\\alpha x}(c_1\\cos\\beta x+c_2\\sin\\beta x)\\) (discriminant negative)"
    ],
    [
     "Solution of \\(y''+9y=0\\)",
     "\\(\\lambda=\\pm3i\\), so \\(y=c_1\\cos3x+c_2\\sin3x\\)."
    ],
    [
     "Solution of \\(y''+2y'+y=0\\)",
     "\\((\\lambda+1)^2=0\\), so \\(y=c_1e^{-x}+c_2xe^{-x}\\)."
    ],
    [
     "Three steps for higher order homogeneous DEs",
     "(1) Set the characteristic equation. (2) Find the roots. (3) According to the nature of the roots write the linearly independent solutions."
    ],
    [
     "Root \\(\\lambda=0\\)",
     "Gives \\(c\\,e^{0x}=c\\): a constant alone in the solution."
    ],
    [
     "Repeated complex roots \\(\\pm i,\\pm i\\)",
     "\\(y=(c_1\\cos x+c_2\\sin x)+x(c_3\\cos x+c_4\\sin x)\\)"
    ],
    [
     "Euler's equation",
     "\\(e^{i\\theta}=\\cos\\theta+i\\sin\\theta\\)"
    ],
    [
     "Initial-value problem and boundary-value problem",
     "IVP: conditions at one point, \\(y(x_0)\\) and \\(y'(x_0)\\). BVP: conditions at two points, \\(y(x_0)\\) and \\(y(x_1)\\); it does not always have a solution."
    ]
   ],
   "qa": [
    [
     "Solve the following linear DE: \\(y'''-3y'-2y=0\\).",
     "c/e: \\(\\lambda^3-3\\lambda-2=0\\). \\(\\lambda=-1\\) is a root because \\(-1+3-2=0\\). Dividing: \\[(\\lambda+1)(\\lambda^2-\\lambda-2)=0\\] \\[(\\lambda+1)^2(\\lambda-2)=0\\] Roots \\(-1,-1,2\\). The repeated root needs an x: \\[y=c_1e^{-x}+c_2xe^{-x}+c_3e^{2x}\\]",
     "Sheet 8"
    ],
    [
     "Solve the following linear DE: \\(2y'''-3y''+y'=0\\) (the sheet prints the middle term as 3''y).",
     "c/e: \\(2\\lambda^3-3\\lambda^2+\\lambda=0\\) \\[\\lambda(2\\lambda-1)(\\lambda-1)=0\\] Roots \\(0,\\frac12,1\\), all real and distinct: \\[y=c_1+c_2e^x+c_3e^{x/2}\\]",
     "Sheet 8"
    ],
    [
     "Solve \\(9y''+12y'+29y=0\\).",
     "\\(9\\lambda^2+12\\lambda+29=0\\) \\[\\lambda=\\frac{-12\\pm\\sqrt{144-1044}}{18}=\\frac{-12\\pm30i}{18}\\] \\[\\lambda=-\\frac23\\pm\\frac53i\\] \\[y=e^{-2x/3}\\left(c_1\\cos\\frac{5x}3+c_2\\sin\\frac{5x}3\\right)\\]",
     "Sheet 2"
    ],
    [
     "Solve \\(y''-4y'-5y=0\\), \\(y(0)=1\\), \\(y'(0)=0\\).",
     "\\((\\lambda-5)(\\lambda+1)=0\\), so \\(y=c_1e^{5x}+c_2e^{-x}\\) and \\(y'=5c_1e^{5x}-c_2e^{-x}\\). Conditions: \\(c_1+c_2=1\\) and \\(5c_1-c_2=0\\). Adding, \\(6c_1=1\\): \\(c_1=\\frac16\\), \\(c_2=\\frac56\\). \\[y=\\tfrac16e^{5x}+\\tfrac56e^{-x}\\]",
     "Lecture example"
    ],
    [
     "Solve \\((D^4+2D^2+1)y=0\\).",
     "c/e: \\(\\lambda^4+2\\lambda^2+1=(\\lambda^2+1)^2=0\\), so \\(\\lambda=\\pm i\\), each one twice. \\[y=(c_1\\cos x+c_2\\sin x)+x(c_3\\cos x+c_4\\sin x)\\] Four constants for order four.",
     "Lecture example"
    ],
    [
     "Write the solution of a second order linear homogeneous DE with constant coefficients in the three cases of the roots.",
     "(1) Real and distinct \\(\\lambda_1,\\lambda_2\\): \\(y=c_1e^{\\lambda_1x}+c_2e^{\\lambda_2x}\\). (2) Repeated \\(\\lambda_1=\\lambda_2=\\lambda\\): \\(y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\). (3) Complex conjugate \\(\\alpha\\pm i\\beta\\): \\(y=e^{\\alpha x}(c_1\\cos\\beta x+c_2\\sin\\beta x)\\)."
    ],
    [
     "Define the complementary, particular and general solutions, and find all three for \\(y''+4y=12\\).",
     "\\(y_c\\) is the solution of the homogeneous case, \\(y_p\\) is any solution of the non-homogeneous case, and \\(y_G=y_c+y_p\\). Here \\(\\lambda^2+4=0\\), \\(\\lambda=\\pm2i\\), \\(y_c=c_1\\cos2x+c_2\\sin2x\\). A constant \\(y_p=3\\) works because \\(0+4\\cdot3=12\\). \\[y_G=c_1\\cos2x+c_2\\sin2x+3\\]"
    ],
    [
     "Why must the second solution be \\(xe^{\\lambda x}\\) when the root is repeated?",
     "With only \\(e^{\\lambda x}\\) we have \\(c_1e^{\\lambda x}+c_2e^{\\lambda x}=(c_1+c_2)e^{\\lambda x}\\), one solution with one constant. A second order DE needs two linearly independent solutions. Substituting \\(xe^{\\lambda x}\\) in \\(ay''+by'+cy\\) gives \\((2a\\lambda+b)e^{\\lambda x}+(a\\lambda^2+b\\lambda+c)xe^{\\lambda x}\\). Both brackets are 0, because \\(\\lambda=-\\frac b{2a}\\) and \\(\\lambda\\) is a root. So it is a solution, and it is independent of \\(e^{\\lambda x}\\)."
    ]
   ],
   "quiz": [
    {
     "q": "Solve \\(2y''-8y=0\\).",
     "o": [
      [
       "\\(y=c_1+c_2e^{4x}\\)",
       "This comes from \\(2\\lambda^2-8\\lambda=0\\). The term is y, not y', so it is replaced by 1, not by \\(\\lambda\\)."
      ],
      [
       "\\(y=c_1e^{2x}+c_2e^{-2x}\\)",
       "Correct. \\(2\\lambda^2-8=0\\) gives \\(\\lambda=\\pm2\\), two real and distinct roots, one exponential for each."
      ],
      [
       "\\(y=c_1\\cos2x+c_2\\sin2x\\)",
       "This belongs to \\(\\lambda^2+4=0\\). Here \\(\\lambda^2=+4\\), so the roots are real and there is no cos or sin."
      ],
      [
       "\\(y=c_1e^{2x}+c_2xe^{2x}\\)",
       "This is the repeated case. The roots 2 and -2 are different numbers, so no x is needed."
      ]
     ],
     "a": 1,
     "src": "Sheet 8"
    },
    {
     "q": "Solve \\(y''-2y'+y=0\\).",
     "o": [
      [
       "\\(y=c_1e^x+c_2xe^x\\)",
       "Correct. \\((\\lambda-1)^2=0\\), the root 1 is repeated, so the second solution is multiplied by x."
      ],
      [
       "\\(y=c_1e^x+c_2e^x\\)",
       "The x is missing. This is only one solution, \\((c_1+c_2)e^x\\), but a second order DE needs two independent ones."
      ],
      [
       "\\(y=c_1e^{-x}+c_2xe^{-x}\\)",
       "The sign of the root is wrong: \\(\\lambda-1=0\\) gives +1. This would solve the DE with \\(+2y'\\)."
      ],
      [
       "\\(y=c_1e^x+c_2e^{-x}\\)",
       "This belongs to roots 1 and -1, that is \\(y''-y=0\\). Here the same root 1 comes twice."
      ]
     ],
     "a": 0,
     "src": "Sheet 8"
    },
    {
     "q": "Solve \\(y''-2y'-2y=0\\).",
     "o": [
      [
       "\\(y=e^x(c_1\\cos\\sqrt3x+c_2\\sin\\sqrt3x)\\)",
       "The discriminant is \\(4+8=12\\), positive, so the roots are real. Cos and sin appear only when it is negative."
      ],
      [
       "\\(y=c_1e^{(2+\\sqrt3)x}+c_2e^{(2-\\sqrt3)x}\\)",
       "The 2 was not divided by 2a: \\(\\frac{2\\pm2\\sqrt3}2=1\\pm\\sqrt3\\). Both parts of the numerator are divided."
      ],
      [
       "\\(y=c_1e^{-x}+c_2e^{2x}\\)",
       "This factors \\(\\lambda^2-\\lambda-2\\), whose middle coefficient is -1. Ours is -2, and it does not factor in whole numbers."
      ],
      [
       "\\(y=c_1e^{(1+\\sqrt3)x}+c_2e^{(1-\\sqrt3)x}\\)",
       "Correct. \\(\\lambda=\\frac{2\\pm\\sqrt{12}}2=1\\pm\\sqrt3\\), two real and distinct roots, so two exponentials."
      ]
     ],
     "a": 3,
     "src": "Sheet 8"
    },
    {
     "q": "Solve \\(y'''-3y'-2y=0\\).",
     "o": [
      [
       "\\(y=c_1e^{-x}+c_2e^{-x}+c_3e^{2x}\\)",
       "The x of the repeated root is missing, so the first two terms are really one, and only two constants remain."
      ],
      [
       "\\(y=c_1e^{x}+c_2xe^{x}+c_3e^{-2x}\\)",
       "All the signs are reversed. Test \\(\\lambda=1\\): \\(1-3-2=-4\\), so 1 is not a root."
      ],
      [
       "\\(y=c_1e^{-x}+c_2xe^{-x}+c_3e^{2x}\\)",
       "Correct. \\(\\lambda^3-3\\lambda-2=(\\lambda+1)^2(\\lambda-2)\\): the root -1 twice and the root 2 once."
      ],
      [
       "\\(y=c_1e^{-x}+c_2e^{2x}\\)",
       "A third order DE needs three constants. The root -1 is repeated and gives a second term with x."
      ]
     ],
     "a": 2,
     "src": "Sheet 8"
    },
    {
     "q": "Solve \\(2y'''-3y''+y'=0\\).",
     "o": [
      [
       "\\(y=c_1+c_2e^x+c_3e^{x/2}\\)",
       "Correct. \\(\\lambda(2\\lambda-1)(\\lambda-1)=0\\) gives 0, 1/2 and 1, and the root 0 gives a constant alone."
      ],
      [
       "\\(y=c_1e^x+c_2e^{x/2}\\)",
       "The root 0 was lost by dividing by \\(\\lambda\\). The order is 3, so three constants are needed."
      ],
      [
       "\\(y=c_1+c_2e^x+c_3e^{2x}\\)",
       "From \\(2\\lambda-1=0\\) the root is 1/2, not 2. The fraction was turned over."
      ],
      [
       "\\(y=c_1x+c_2e^x+c_3e^{x/2}\\)",
       "The root 0 appears once and gives \\(e^{0x}=1\\), a constant. An x would need the root 0 twice."
      ]
     ],
     "a": 0,
     "src": "Sheet 8"
    },
    {
     "q": "Solve \\(6\\frac{d^2y}{dx^2}+5\\frac{dy}{dx}-6y=0\\).",
     "o": [
      [
       "\\(y=c_1e^{-2x/3}+c_2e^{3x/2}\\)",
       "The signs are reversed. The brackets are \\((3\\lambda-2)(2\\lambda+3)\\), so the positive root is 2/3."
      ],
      [
       "\\(y=c_1e^{2x}+c_2e^{-3x}\\)",
       "The brackets were read without their coefficients: from \\(3\\lambda-2=0\\) the root is 2/3, not 2."
      ],
      [
       "\\(y=c_1e^{2x/3}+c_2e^{-3x/2}\\)",
       "Correct. \\(6\\lambda^2+5\\lambda-6=(3\\lambda-2)(2\\lambda+3)=0\\), so the roots are 2/3 and -3/2."
      ],
      [
       "\\(y=c_1e^{4x}+c_2e^{-9x}\\)",
       "These are the values \\(-5\\pm13\\) halved. The formula divides by \\(2a=12\\), not by 2."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "Solve \\(\\frac{d^2y}{dx^2}-4\\frac{dy}{dx}+13y=0\\).",
     "o": [
      [
       "\\(y=e^{-2x}(c_1\\cos3x+c_2\\sin3x)\\)",
       "This is the lecture example with \\(+4y'\\). Here the middle sign is minus, so \\(\\alpha=+2\\)."
      ],
      [
       "\\(y=e^{2x}(c_1\\cos3x+c_2\\sin3x)\\)",
       "Correct. \\(\\lambda=\\frac{4\\pm\\sqrt{16-52}}2=2\\pm3i\\), so the real part 2 goes to the exponential and 3 to cos and sin."
      ],
      [
       "\\(y=e^{3x}(c_1\\cos2x+c_2\\sin2x)\\)",
       "The two numbers are exchanged. The real part \\(\\alpha\\) belongs to the exponential, \\(\\beta\\) to cos and sin."
      ],
      [
       "\\(y=e^{2x}(c_1\\cos6x+c_2\\sin6x)\\)",
       "The square root is 6i, but it must be divided by 2 like the first part, which gives 3i."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "Solve \\(9\\frac{d^2y}{dx^2}+12\\frac{dy}{dx}+29y=0\\).",
     "o": [
      [
       "\\(y=e^{-6x}(c_1\\cos15x+c_2\\sin15x)\\)",
       "Divided by 2 only. The formula divides by \\(2a=18\\): \\(-\\frac{12}{18}=-\\frac23\\) and \\(\\frac{30}{18}=\\frac53\\)."
      ],
      [
       "\\(y=e^{2x/3}(c_1\\cos\\frac{5x}3+c_2\\sin\\frac{5x}3)\\)",
       "The sign of the real part is wrong. The formula starts with \\(-b=-12\\), so \\(\\alpha=-\\frac23\\)."
      ],
      [
       "\\(y=c_1e^{-2x/3}+c_2e^{5x/3}\\)",
       "The i was dropped. The discriminant is \\(144-1044=-900\\), negative, so cos and sin are needed."
      ],
      [
       "\\(y=e^{-2x/3}(c_1\\cos\\frac{5x}3+c_2\\sin\\frac{5x}3)\\)",
       "Correct. \\(\\lambda=\\frac{-12\\pm30i}{18}=-\\frac23\\pm\\frac53i\\), so \\(\\alpha=-\\frac23\\) and \\(\\beta=\\frac53\\). Both parts of the numerator are divided by 18."
      ]
     ],
     "a": 3,
     "src": "Sheet 2"
    },
    {
     "q": "Solve \\(4\\frac{d^2y}{dx^2}+4\\frac{dy}{dx}+y=0\\).",
     "o": [
      [
       "\\(y=c_1e^{-2x}+c_2xe^{-2x}\\)",
       "The fraction is turned over: from \\(2\\lambda+1=0\\) the root is -1/2, not -2."
      ],
      [
       "\\(y=c_1e^{-x/2}+c_2xe^{-x/2}\\)",
       "Correct. \\((2\\lambda+1)^2=0\\), so the root -1/2 is repeated and the second solution has an x."
      ],
      [
       "\\(y=c_1e^{x/2}+c_2xe^{x/2}\\)",
       "The sign is wrong. All coefficients are positive, so a positive root cannot make the sum zero."
      ],
      [
       "\\(y=e^{-x/2}(c_1\\cos x+c_2\\sin x)\\)",
       "Cos and sin need a negative discriminant. Here it is \\(16-16=0\\), the repeated case."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "The solution of \\(y''-4y'-5y=0,\\ y(0)=1,\\ y'(0)=0\\) is",
     "o": [
      [
       "\\(y=\\frac56e^{5x}+\\frac16e^{-x}\\)",
       "The two constants are exchanged. Then \\(y'(0)=\\frac{25}6-\\frac16=4\\), but it must be 0."
      ],
      [
       "\\(y=\\frac12e^{5x}+\\frac12e^{-x}\\)",
       "This satisfies \\(y(0)=1\\) but not the second condition: \\(y'(0)=\\frac52-\\frac12=2\\)."
      ],
      [
       "\\(y=\\frac16e^{-5x}+\\frac56e^{x}\\)",
       "The signs of the roots are reversed. \\((\\lambda-5)(\\lambda+1)=0\\) gives 5 and -1."
      ],
      [
       "\\(y=\\frac16e^{5x}+\\frac56e^{-x}\\)",
       "Correct. \\(c_1+c_2=1\\) and \\(5c_1-c_2=0\\) give \\(6c_1=1\\), so the constants are 1/6 and 5/6."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "The solution of \\(y'''-y''+4y'-4y=0\\) is",
     "o": [
      [
       "\\(y=c_1e^x+c_2\\cos2x+c_3\\sin2x\\)",
       "Correct. Grouping gives \\((\\lambda-1)(\\lambda^2+4)=0\\), so the roots are 1 and \\(\\pm2i\\)."
      ],
      [
       "\\(y=c_1e^x+c_2e^{2x}+c_3e^{-2x}\\)",
       "This takes \\(\\lambda^2-4=0\\). The bracket is \\(\\lambda^2+4\\), whose roots are imaginary."
      ],
      [
       "\\(y=c_1e^{-x}+c_2\\cos2x+c_3\\sin2x\\)",
       "The real root has the wrong sign: \\(\\lambda-1=0\\) gives +1. Test it: \\(1-1+4-4=0\\)."
      ],
      [
       "\\(y=c_1e^x+c_2\\cos4x+c_3\\sin4x\\)",
       "From \\(\\lambda^2=-4\\) the root is \\(\\pm2i\\), not \\(\\pm4i\\). The square root was forgotten."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "The solution of \\((D^4+2D^2+1)y=0\\) is",
     "o": [
      [
       "\\(y=c_1\\cos x+c_2\\sin x\\)",
       "Only two constants for a fourth order DE. The pair \\(\\pm i\\) is repeated, so a second copy with x is needed."
      ],
      [
       "\\(y=(c_1+c_2x)e^{x}+(c_3+c_4x)e^{-x}\\)",
       "This is the solution for \\((\\lambda^2-1)^2=0\\). Here the bracket is \\(\\lambda^2+1\\), with imaginary roots."
      ],
      [
       "\\(y=(c_1\\cos x+c_2\\sin x)+x(c_3\\cos x+c_4\\sin x)\\)",
       "Correct. \\((\\lambda^2+1)^2=0\\) gives \\(\\pm i\\) twice, so the second copy is multiplied by x."
      ],
      [
       "\\(y=e^x(c_1\\cos x+c_2\\sin x+c_3x\\cos x+c_4x\\sin x)\\)",
       "The real part of the roots is 0, so the exponential is \\(e^{0x}=1\\) and does not appear."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "Solve \\(y''-7y'=0\\).",
     "o": [
      [
       "\\(y=c_1e^{\\sqrt7x}+c_2e^{-\\sqrt7x}\\)",
       "This solves \\(y''-7y=0\\). Here the second term is y', so it becomes \\(7\\lambda\\), not 7."
      ],
      [
       "\\(y=c_1+c_2e^{7x}\\)",
       "Correct. \\(\\lambda^2-7\\lambda=\\lambda(\\lambda-7)=0\\), so the roots are 0 and 7, and the root 0 gives a constant."
      ],
      [
       "\\(y=c_2e^{7x}\\)",
       "The root 0 is lost. A second order DE has two constants in its general solution."
      ],
      [
       "\\(y=c_1x+c_2e^{7x}\\)",
       "The root 0 gives \\(e^{0x}=1\\), a constant, not x. Check: for y = x the left side is -7."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which DE has the characteristic roots \\(1\\pm2i\\)?",
     "o": [
      [
       "\\(y''+2y'+5y=0\\)",
       "Its roots are \\(-1\\pm2i\\). The sum of the roots is 2, and the y' coefficient is minus the sum."
      ],
      [
       "\\(y''-2y'-3y=0\\)",
       "The product was taken as \\(1-4=-3\\). But \\((1+2i)(1-2i)=1+4=5\\), because \\(i^2=-1\\)."
      ],
      [
       "\\(y''-2y'+5y=0\\)",
       "Correct. The sum of the roots is 2 and their product is 5, so \\(\\lambda^2-2\\lambda+5=0\\)."
      ],
      [
       "\\(y''-2y'+3y=0\\)",
       "Its roots are \\(1\\pm\\sqrt2i\\). The constant term must be the product of the roots, which is 5."
      ]
     ],
     "a": 2
    },
    {
     "q": "The solution of \\(y''-16y=0\\) is",
     "o": [
      [
       "\\(y=c_1\\cos4x+c_2\\sin4x\\)",
       "This solves \\(y''+16y=0\\). With the minus sign \\(\\lambda^2=16\\) and the roots are real."
      ],
      [
       "\\(y=c_1e^{4x}+c_2xe^{4x}\\)",
       "This is for the root 4 repeated. Here the roots are 4 and -4, which are different."
      ],
      [
       "\\(y=c_1+c_2e^{16x}\\)",
       "This solves \\(y''-16y'=0\\), where the second term has y' and not y."
      ],
      [
       "\\(y=c_1e^{4x}+c_2e^{-4x}\\)",
       "Correct. \\(\\lambda^2=16\\) gives \\(\\lambda=\\pm4\\), two real and distinct roots with one exponential each."
      ]
     ],
     "a": 3
    },
    {
     "q": "If \\(y=e^{2x}\\), then \\((D^2-3D)y\\) equals",
     "o": [
      [
       "\\(-2e^{2x}\\)",
       "Correct. \\(D^2y=4e^{2x}\\) and \\(3Dy=6e^{2x}\\), so the difference is \\(-2e^{2x}\\)."
      ],
      [
       "\\(e^{2x}\\)",
       "This takes \\(4-3=1\\): Dy was written as \\(e^{2x}\\) without the 2 that comes from differentiating."
      ],
      [
       "\\(-4e^{2x}\\)",
       "This takes \\(2-6\\): the second derivative is \\(4e^{2x}\\), because the 2 comes down twice."
      ],
      [
       "\\(10e^{2x}\\)",
       "The two parts were added. There is a minus between them, so it is \\(4-6\\), not \\(4+6\\)."
      ]
     ],
     "a": 0
    },
    {
     "q": "The complementary solution \\(y_c\\) is itself a solution of the given non-homogeneous DE.",
     "o": [
      [
       "True",
       "The book says the opposite: \\(y_c\\) gives 0 on the right side, while the given DE has a right side that is not 0."
      ],
      [
       "False",
       "Correct. \\(y_c\\) solves only the corresponding homogeneous DE. The particular solution is the one that satisfies the given DE."
      ]
     ],
     "a": 1
    },
    {
     "q": "The difference of any two solutions of a non-homogeneous linear DE is a solution of the corresponding homogeneous DE.",
     "o": [
      [
       "True",
       "Correct. Both give the same right side g, and \\(g-g=0\\). This is why the general solution is \\(y_c+y_p\\)."
      ],
      [
       "False",
       "Substituting \\(Y_1-Y_2\\) gives \\(g-g=0\\) because the DE is linear, so the statement holds (it is in the book)."
      ]
     ],
     "a": 0
    },
    {
     "q": "The complementary solution is",
     "o": [
      [
       "\\(y_p\\)",
       "\\(y_p\\) is the particular solution: any solution of the non-homogeneous equation, not the complementary one."
      ],
      [
       "\\(y_c\\)",
       "Correct. The complementary (homogeneous) solution is written \\(y_c\\): it solves the DE when the right side is zero. (L7, Complementary and particular solutions)"
      ],
      [
       "\\(y_m\\)",
       "This symbol is not used in the lecture; the three symbols are y_c, y_p and y_G."
      ],
      [
       "\\(y_n\\)",
       "This symbol names no solution in the lecture: only y_c, y_p and y_G are defined there."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2023/24, Exam 2022/23"
    },
    {
     "q": "If we have \\(\\lambda_1,\\lambda_2\\) repeated roots then \\(y_c\\) is",
     "o": [
      [
       "\\(y=cxe^{2x}+e^{4x}\\)",
       "The exponents 2 and 4 are two different roots, and the second term has no constant."
      ],
      [
       "\\(y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\)",
       "Correct. For repeated roots \\(\\lambda_1=\\lambda_2=\\lambda\\) the second solution is multiplied by x: \\(y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\). (L7, Second Order Linear Homogeneous DE)"
      ],
      [
       "\\(y=2x+6x^3\\)",
       "A polynomial with fixed numbers has no arbitrary constants and no exponential of the root."
      ],
      [
       "\\(2x\\)",
       "2x has no root λ and no arbitrary constants, so it cannot be the general form."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2023/24, Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "When \\(\\lambda_1,\\lambda_2\\) are complex conjugate then",
     "o": [
      [
       "\\(\\lambda_{1,2}=\\alpha\\pm2b\\)",
       "There is no i, so these are two real numbers, not complex ones."
      ],
      [
       "\\(\\lambda_{1,2}=2x+\\alpha\\)",
       "Roots of the characteristic equation are numbers; they never contain x, and one value is not a pair."
      ],
      [
       "\\(\\lambda_{1,2}=\\alpha\\pm i\\beta\\)",
       "Correct. A complex conjugate pair has the same real part α and opposite imaginary parts: \\(\\alpha\\pm i\\beta\\). Then \\(y=e^{\\alpha x}(c_1\\cos\\beta x+c_2\\sin\\beta x)\\). (L7, Second Order Linear Homogeneous DE)"
      ],
      [
       "\\(\\lambda_{1,2}=2x+i\\beta\\)",
       "The real part must be a number α, not 2x, and the conjugate root with the minus sign is missing."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Exam 2023/24, Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "The solution of \\(y''+9y=0\\) is",
     "o": [
      [
       "\\(y=c_1\\cos3x+c_2\\sin3x\\)",
       "Correct. \\(\\lambda^2+9=0\\) gives \\(\\lambda=\\pm3i\\), so α = 0, β = 3 and \\(y=c_1\\cos3x+c_2\\sin3x\\). (L7, Example)"
      ],
      [
       "\\(\\sin x\\)",
       "Substituting \\(\\sin x\\) gives \\(-\\sin x+9\\sin x=8\\sin x\\), which is not zero."
      ],
      [
       "\\(\\cos x\\)",
       "Substituting \\(\\cos x\\) gives \\(-\\cos x+9\\cos x=8\\cos x\\), which is not zero."
      ],
      [
       "\\(3x\\)",
       "For \\(y=3x\\) the second derivative is 0, so the left side is \\(27x\\), not zero."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24, Exam 2022/23"
    },
    {
     "q": "The general solution \\(y_G=\\)",
     "o": [
      [
       "\\(y_c+y_p\\)",
       "Correct. The general solution is the complementary solution plus the particular solution: \\(y_G=y_c+y_p\\). (L7, Complementary and particular solutions)"
      ],
      [
       "\\(y_c-y_p\\)",
       "The two parts are added; subtracting would give minus f(x) on the right side."
      ],
      [
       "\\(y_M+y_L\\)",
       "The symbols y_M and y_L are not defined anywhere in the lecture."
      ],
      [
       "\\(y_L-y_M\\)",
       "These symbols are not in the lecture, and the parts are added, not subtracted."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "The solution of \\(y''+2y'+y=0\\) is",
     "o": [
      [
       "\\(y=c_1e^{-x}+c_2xe^{-x}\\)",
       "Correct. \\((\\lambda+1)^2=0\\) gives the repeated root -1, so \\(y=c_1e^{-x}+c_2xe^{-x}\\). (L7, Example)"
      ],
      [
       "\\(y=c_1+c_2\\)",
       "This is just a constant k; substituting gives k = 0, so it is not the general solution."
      ],
      [
       "\\(y=2x+2\\)",
       "Substituting gives \\(0+4+2x+2=2x+6\\), which is not zero."
      ],
      [
       "\\(y=3x+1\\)",
       "Substituting gives \\(0+6+3x+1=3x+7\\), which is not zero."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "When \\(\\lambda_1,\\lambda_2\\) are real and distinct then \\(y_c\\) is",
     "o": [
      [
       "\\(c_1e^{\\lambda_1x}+c_2e^{\\lambda_2x}\\)",
       "Correct. Each distinct real root gives one exponential: \\(y_c=c_1e^{\\lambda_1x}+c_2e^{\\lambda_2x}\\). (L7, Second Order Linear Homogeneous DE)"
      ],
      [
       "\\(cx+\\sin x\\)",
       "A sine needs complex roots, and the roots λ do not appear here at all."
      ],
      [
       "\\(\\cos2x\\)",
       "A cosine comes from complex roots α ± iβ, not from real distinct ones."
      ],
      [
       "\\(2x\\)",
       "2x has no exponential and no arbitrary constants, so it is not a general form."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The complementary (or homogeneous) solution is",
     "o": [
      [
       "\\(y_p\\)",
       "\\(y_p\\) is the particular solution of the non-homogeneous equation."
      ],
      [
       "\\(y_c\\)",
       "Correct. The complementary solution is written \\(y_c\\); it solves the DE when the right side is zero. (L7, Complementary and particular solutions)"
      ],
      [
       "\\(y_n\\)",
       "This symbol names no solution in the lecture: only y_c, y_p and y_G are defined there."
      ],
      [
       "\\(y_s\\)",
       "This symbol names no solution in the lecture: only y_c, y_p and y_G are defined there."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "The solution of \\(y''+4y'+13y=0\\) is",
     "o": [
      [
       "\\(y_c=e^{-2x}(c_1\\cos3x+c_2\\sin3x)\\)",
       "Correct. The characteristic equation \\(\\lambda^2+4\\lambda+13=0\\) gives the complex roots \\(\\lambda=\\frac{-4\\pm\\sqrt{16-52}}2=-2\\pm3i\\), so \\(y_c=e^{-2x}(c_1\\cos3x+c_2\\sin3x)\\). (L7, Example)"
      ],
      [
       "\\(y_c=e^{2x}\\)",
       "Substituting gives \\((4+8+13)e^{2x}=25e^{2x}\\), which is not zero."
      ],
      [
       "\\(y_c=\\sin x\\)",
       "Substituting gives \\(12\\sin x+4\\cos x\\), which is not zero."
      ],
      [
       "\\(y_c=2x\\)",
       "Substituting gives \\(0+8+26x\\), which is not zero."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The solution of \\(y''-4y'+4y=0\\) is",
     "o": [
      [
       "\\(y=c_1e^{2x}+c_2xe^{2x}\\)",
       "Correct. \\((\\lambda-2)^2=0\\) gives the repeated root 2, so \\(y=c_1e^{2x}+c_2xe^{2x}\\). (L7, Example)"
      ],
      [
       "\\(y=e^{4x}+e^{2x}\\)",
       "The number 4 is not a root of the characteristic equation: \\(e^{4x}\\) gives \\((16-16+4)e^{4x}=4e^{4x}\\), not zero."
      ],
      [
       "\\(y=2x+1\\)",
       "Substituting gives \\(0-8+8x+4=8x-4\\), which is not zero."
      ],
      [
       "\\(y=e^{4x}\\)",
       "Substituting gives \\((16-16+4)e^{4x}=4e^{4x}\\), which is not zero."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The solution of \\(y''+9y=0\\) is",
     "o": [
      [
       "\\(y_c=c_1\\cos3x+c_2\\sin3x\\)",
       "Correct. \\(\\lambda^2+9=0\\) gives \\(\\lambda=\\pm3i\\), so \\(y=c_1\\cos3x+c_2\\sin3x\\). (L7, Example)"
      ],
      [
       "\\(y_c=c_1\\sin2x+c_2\\cos2x\\)",
       "These solve \\(y''+4y=0\\); here β must be 3, not 2."
      ],
      [
       "\\(y_c=3x+\\sin3x\\)",
       "The part 3x gives \\(9\\cdot3x=27x\\), which is not zero, and there are no constants."
      ],
      [
       "\\(y_c=c_1\\sin3x\\)",
       "It is a solution, but only half of it: a second order DE needs two independent solutions."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The general solution of the DE \\(y''+10y'+25y=4e^{-5x}\\) is",
     "o": [
      [
       "\\(y_p=2x+4\\)",
       "Substituting gives \\(0+20+50x+100\\), a polynomial, not \\(4e^{-5x}\\)."
      ],
      [
       "\\(y_p=(2x^2)e^{-5x}\\)",
       "Correct. \\(y_p=2x^2e^{-5x}\\) gives \\(y_p''+10y_p'+25y_p=4e^{-5x}\\), so it is the only choice that fits. Strictly it is the particular solution; the full general solution is \\(y_G=c_1e^{-5x}+c_2xe^{-5x}+2x^2e^{-5x}\\). (L7, Complementary and particular solutions)"
      ],
      [
       "\\(y_p=4x+1\\)",
       "Substituting gives \\(0+40+100x+25\\), a polynomial, not \\(4e^{-5x}\\)."
      ],
      [
       "\\(y_p=5x+2\\)",
       "Substituting gives \\(0+50+125x+50\\), a polynomial, not \\(4e^{-5x}\\)."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 8,
   "title": "Matrices, Inverse and Matrix Equations",
   "notes": [
    {
     "h": "What a matrix is",
     "pts": [
      "An <b>m×n matrix</b> A is a rectangular array of mn real numbers arranged in <b>m horizontal rows</b> and <b>n vertical columns</b>. The matrix A has <b>size m×n</b> (the book says <b>order</b>; the slide also says dimensions m by n). The number of rows is given first.",
      "The element in row i and column j is written \\(a_{ij}\\). The first subscript refers to the row number, the second to the column number. A horizontal set of elements is a row, a vertical set is a column.",
      "<b>Slide example</b>: \\[A=\\begin{bmatrix}2&5&3&7\\\\2&3&1&0\\\\6&1&9&4\\\\6&4&0&7\\end{bmatrix}\\] \\(a_{13}=3\\) (row 1, column 3) and \\(a_{34}=4\\) (row 3, column 4). This matrix is 4×4.",
      "<b>Sizes from the book</b>: \\[\\begin{bmatrix}2&-1&1\\\\-1&0&3\\end{bmatrix}\\text{ is }2\\times3,\\qquad \\begin{bmatrix}2\\\\-1\\\\1\\end{bmatrix}\\text{ is }3\\times1\\] A 1×1 matrix, a single element, is simply a <b>scalar</b>. The elements may be numbers, functions or symbols."
     ]
    },
    {
     "h": "Types of matrices",
     "pts": [
      "The types on the slide are in the table. The <b>main diagonal</b> \\(a_{11},a_{22},\\dots,a_{nn}\\) goes from the top left to the bottom right, and it exists for a square matrix.",
      "<b>Square</b>: number of rows = number of columns. <b>Upper triangular</b>: all elements below the main diagonal are 0. <b>Lower triangular</b>: all elements above it are 0. <b>Diagonal</b>: all elements outside it are 0.",
      "<b>Identity</b> \\(I_n\\): a diagonal matrix with every diagonal element equal to 1 (the book calls it the unit matrix, U or 1). It is square, diagonal and symmetric. <b>Zero matrix</b> O: every element is 0; it may have any size.",
      "<b>Row matrix</b> (row vector): one row. <b>Column matrix</b> (column vector): one column. With n elements each is called an <b>n-vector</b>; both slide examples are 3-vectors."
     ],
     "table": [
      [
       "Type",
       "Slide example"
      ],
      [
       "Square",
       "\\(\\begin{bmatrix}3&-1&-3\\\\2&4&0\\\\-1&5&6\\end{bmatrix}\\)"
      ],
      [
       "Upper triangular",
       "\\(\\begin{bmatrix}3&-1&-3\\\\0&4&7\\\\0&0&6\\end{bmatrix}\\)"
      ],
      [
       "Lower triangular",
       "\\(\\begin{bmatrix}3&0&0\\\\-2&4&0\\\\2&7&-6\\end{bmatrix}\\)"
      ],
      [
       "Diagonal",
       "\\(\\begin{bmatrix}3&0&0\\\\0&-4&0\\\\0&0&-6\\end{bmatrix}\\)"
      ],
      [
       "Identity",
       "\\(I_2=\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}\\)"
      ],
      [
       "Zero",
       "\\(O_{2\\times3}=\\begin{bmatrix}0&0&0\\\\0&0&0\\end{bmatrix}\\)"
      ],
      [
       "Row matrix",
       "\\(\\begin{bmatrix}1&7&-3\\end{bmatrix}\\)"
      ],
      [
       "Column matrix",
       "\\(\\begin{bmatrix}3\\\\-2\\\\4\\end{bmatrix}\\)"
      ]
     ],
     "fig": [
      "la-types"
     ],
     "figAt": {
      "la-types": 1
     },
     "figH": {
      "la-types": "Which elements must be 0?"
     }
    },
    {
     "h": "Equality, addition, subtraction and multiplication by a scalar",
     "pts": [
      "<b>Equal matrices</b> (book): two matrices are equal if and only if (1) they are of the same order, and (2) each element of one equals the element in the same place of the other. A 3×2 and a 2×3 matrix can never be equal.",
      "<b>Sum</b>: the sum of two m×n matrices \\(A=[a_{ij}]\\) and \\(B=[b_{ij}]\\) is the m×n matrix \\(C=[c_{ij}]\\) with \\(c_{ij}=a_{ij}+b_{ij}\\). <b>If the sizes differ, the sum is not defined</b>: \"can not do\" in the exam.",
      "<b>Slide example</b>: \\[A=\\begin{bmatrix}1&2&3\\\\0&5&3\\\\4&7&2\\end{bmatrix},\\quad B=\\begin{bmatrix}-2&1&3\\\\3&2&6\\\\3&2&5\\end{bmatrix}\\]\\[A+B=\\begin{bmatrix}-1&3&6\\\\3&7&9\\\\7&9&7\\end{bmatrix}\\]\\[A-B=\\begin{bmatrix}3&1&0\\\\-3&3&-3\\\\1&5&-3\\end{bmatrix}\\]\\[B-A=\\begin{bmatrix}-3&-1&0\\\\3&-3&3\\\\-1&-5&3\\end{bmatrix}\\]",
      "<b>Rules</b>: \\[A+B=B+A\\]\\[A+(B+C)=(A+B)+C\\]\\[A+O=O+A=A\\]\\[A-A=-A+A=O\\]",
      "<b>Scalar multiplication</b>: the product of an m×n matrix by a real number r multiplies <b>every</b> element: \\(b_{ij}=r\\,a_{ij}\\). \\[-3\\begin{bmatrix}-1&2&0\\\\0&-2&3\\\\3&1&-3\\end{bmatrix}=\\begin{bmatrix}3&-6&0\\\\0&6&-9\\\\-9&-3&9\\end{bmatrix}\\] (The slide prints 9 as the first element; \\((-3)(-1)=3\\) ‡.) \\[\\tfrac12\\begin{bmatrix}4&3\\\\1&8\\end{bmatrix}=\\begin{bmatrix}2&\\frac32\\\\\\frac12&4\\end{bmatrix}\\]",
      "<b>Rules</b> for real numbers r and s: \\[(r+s)A=rA+sA\\]\\[r(A+B)=rA+rB\\]\\[r(sA)=(rs)A,\\qquad 1A=A\\]",
      "<b>The exam form</b> \\(2A+4B\\) or \\(5A-B\\): multiply first, then add. Our example: \\(A=\\begin{bmatrix}1&2\\\\0&3\\end{bmatrix}\\), \\(B=\\begin{bmatrix}2&-1\\\\1&4\\end{bmatrix}\\): \\[2A+4B=\\begin{bmatrix}2&4\\\\0&6\\end{bmatrix}+\\begin{bmatrix}8&-4\\\\4&16\\end{bmatrix}=\\begin{bmatrix}10&0\\\\4&22\\end{bmatrix}\\]\\[5A-B=\\begin{bmatrix}5&10\\\\0&15\\end{bmatrix}-\\begin{bmatrix}2&-1\\\\1&4\\end{bmatrix}=\\begin{bmatrix}3&11\\\\-1&11\\end{bmatrix}\\] <b>Note</b>: \\(5A-B\\) subtracts every element, so \\(10-(-1)=11\\)."
     ]
    },
    {
     "h": "The dot product and the product of two matrices",
     "pts": [
      "<b>Dot (scalar or inner) product</b> of two n-vectors, a row U and a column V: \\[U\\cdot V=u_1v_1+u_2v_2+\\dots+u_nv_n\\] The result is one number.",
      "<b>Slide example</b>: \\[\\begin{bmatrix}2&-3&4&3\\end{bmatrix}\\begin{bmatrix}4\\\\3\\\\-1\\\\5\\end{bmatrix}=(2)(4)+(-3)(3)+(4)(-1)+(3)(5)\\]\\[=8-9-4+15=10\\] The book: \\[\\begin{bmatrix}1&2&3\\end{bmatrix}\\begin{bmatrix}4\\\\5\\\\6\\end{bmatrix}=4+10+18=32\\]",
      "<b>When can we multiply?</b> Two matrices A and B can be multiplied only if <b>the number of columns of A equals the number of rows of B</b>. The result takes the outer numbers: \\[A_{m\\times p}\\,B_{p\\times n}=C_{m\\times n}\\] The book says A and B are then <b>conformable</b> for multiplication.",
      "<b>How</b>: the element in the ith row and jth column of AB is the dot product of the <b>ith row of A</b> and the <b>jth column of B</b>: \\[c_{ij}=\\text{Row}_i(A)\\cdot\\text{Col}_j(B)\\]\\[=a_{i1}b_{1j}+a_{i2}b_{2j}+\\dots+a_{ip}b_{pj}\\] In short: <b>row times column</b>, never element times element.",
      "<b>Example 1</b>: \\[\\begin{bmatrix}2&1\\\\3&0\\end{bmatrix}\\begin{bmatrix}4&6\\\\2&-1\\end{bmatrix}\\]\\[=\\begin{bmatrix}8+2&12-1\\\\12+0&18+0\\end{bmatrix}=\\begin{bmatrix}10&11\\\\12&18\\end{bmatrix}\\]",
      "<b>Example 2</b> (asked in Final 2023/2024): \\[A=\\begin{bmatrix}-1&3&2\\\\1&4&2\\\\0&-2&3\\end{bmatrix},\\quad B=\\begin{bmatrix}-2&4&1\\\\3&2&-1\\\\3&0&2\\end{bmatrix}\\]\\[AB=\\begin{bmatrix}2+9+6&-4+6+0&-1-3+4\\\\-2+12+6&4+8+0&1-4+4\\\\0-6+9&0-4+0&0+2+6\\end{bmatrix}\\]\\[=\\begin{bmatrix}17&2&0\\\\16&12&1\\\\3&-4&8\\end{bmatrix}\\] <b>The slide writes 4 for the last element; the correct value is \\((0)(1)+(-2)(-1)+(3)(2)=8\\)</b> ‡.",
      "<b>Example 3</b>, 2×3 times 3×2 gives 2×2: \\[\\begin{bmatrix}3&-1&-2\\\\-8&1&6\\end{bmatrix}\\begin{bmatrix}-1&2\\\\4&0\\\\6&-2\\end{bmatrix}\\]\\[=\\begin{bmatrix}-3-4-12&6+0+4\\\\8+4+36&-16+0-12\\end{bmatrix}=\\begin{bmatrix}-19&10\\\\48&-28\\end{bmatrix}\\]",
      "<b>Section</b>, 2×3 times 3×3 gives 2×3: \\[\\begin{bmatrix}2&4&3\\\\1&0&-2\\end{bmatrix}\\begin{bmatrix}5&3&4\\\\7&1&-1\\\\-2&0&5\\end{bmatrix}\\]\\[=\\begin{bmatrix}10+28-6&6+4+0&8-4+15\\\\5+0+4&3+0+0&4+0-10\\end{bmatrix}\\]\\[=\\begin{bmatrix}32&10&19\\\\9&3&-6\\end{bmatrix}\\] The board marks the two inner numbers (they must be equal) and writes \\(AB\\ne BA\\).",
      "<b>Two misprints in the book</b> ‡. Its example \\(\\begin{bmatrix}1&0&2\\\\3&-1&-1\\end{bmatrix}\\begin{bmatrix}1&0&2\\\\-1&2&1\\\\1&3&0\\end{bmatrix}\\) is given as \\(\\begin{bmatrix}3&6&2\\\\5&1&5\\end{bmatrix}\\); that is right only if the last element of the first matrix is +1. And it says a column times a row is undefined; in fact an n×1 times a 1×n matrix exists and is n×n, as in the book's own exercise b)."
     ],
     "fig": [
      "la-rowcol"
     ],
     "figAt": {
      "la-rowcol": 3
     },
     "figH": {
      "la-rowcol": "Row times column, one element at a time"
     }
    },
    {
     "h": "Rules of multiplication, powers, and AB = BA",
     "pts": [
      "<b>Rules on the slide</b>: \\[A(BC)=(AB)C\\]\\[A(B+C)=AB+AC\\]\\[(A+B)C=AC+BC\\] and for an m×n matrix A: \\[AI_n=A,\\qquad I_mA=A\\]",
      "<b>Multiplication is not commutative in general</b>: \\(AB\\ne BA\\), even when both products exist. In AB we say that B is <b>pre-multiplied</b> by A, or that A is <b>post-multiplied</b> by B. So keep the order of the factors in every step.",
      "<b>Powers</b>: \\(A^n=AA\\dots A\\) (n times), only for a square matrix. Because AB and BA differ, the book gives \\[(A+B)^2=A^2+AB+BA+B^2\\] and not \\(A^2+2AB+B^2\\).",
      "<b>Problem 1</b> (left unsolved on the slide): \\[A=\\begin{bmatrix}2&1&4\\\\0&1&2\\\\1&3&0\\end{bmatrix},\\text{ find }A^2\\text{ and }A^4\\]\\[A^2=AA=\\begin{bmatrix}4+0+4&2+1+12&8+2+0\\\\0+0+2&0+1+6&0+2+0\\\\2+0+0&1+3+0&4+6+0\\end{bmatrix}\\]\\[=\\begin{bmatrix}8&15&10\\\\2&7&2\\\\2&4&10\\end{bmatrix}\\]",
      "\\(A^4\\) does not need three more products: \\(A^4=A^2A^2\\). \\[\\begin{bmatrix}64+30+20&120+105+40&80+30+100\\\\16+14+4&30+49+8&20+14+20\\\\16+8+20&30+28+40&20+8+100\\end{bmatrix}\\]\\[A^4=\\begin{bmatrix}114&265&210\\\\34&87&54\\\\44&98&128\\end{bmatrix}\\]",
      "<b>Problem 2</b>: let \\(A=\\begin{bmatrix}1&1\\\\0&1\\end{bmatrix}\\). Find all matrices B such that \\(AB=BA\\). Let \\(B=\\begin{bmatrix}x&y\\\\z&w\\end{bmatrix}\\). \\[AB=\\begin{bmatrix}x+z&y+w\\\\z&w\\end{bmatrix},\\quad BA=\\begin{bmatrix}x&x+y\\\\z&z+w\\end{bmatrix}\\] Equal matrices have equal elements: \\(x+z=x\\) gives \\(z=0\\); \\(y+w=x+y\\) gives \\(x=w\\).",
      "The other two equations add nothing new. With \\(x=w=t\\) and \\(y=r\\): \\[B=\\begin{bmatrix}t&r\\\\0&t\\end{bmatrix},\\qquad t,r\\in\\mathbb R\\]"
     ],
     "fig": [
      "la-abba"
     ],
     "figAt": {
      "la-abba": 6
     },
     "figH": {
      "la-abba": "AB against BA"
     }
    },
    {
     "h": "Transpose of a matrix",
     "pts": [
      "The <b>transpose</b> of an m×n matrix \\(A=[a_{ij}]\\) is the n×m matrix \\(A^T\\) obtained by <b>interchanging the rows and the columns</b> of A, so \\(A^T=[a_{ji}]\\).",
      "<b>Slide examples</b>: \\[\\begin{bmatrix}3&4\\\\-2&5\\end{bmatrix}^T=\\begin{bmatrix}3&-2\\\\4&5\\end{bmatrix},\\qquad \\begin{bmatrix}3&-2&5\\end{bmatrix}^T=\\begin{bmatrix}3\\\\-2\\\\5\\end{bmatrix}\\]\\[\\begin{bmatrix}1&-1&1&-1\\\\3&4&5&6\\\\2&-2&2&-2\\\\7&8&9&0\\end{bmatrix}^T=\\begin{bmatrix}1&3&2&7\\\\-1&4&-2&8\\\\1&5&2&9\\\\-1&6&-2&0\\end{bmatrix}\\]",
      "<b>Rules</b>: \\[(A^T)^T=A\\]\\[(A+B)^T=A^T+B^T\\]\\[(AB)^T=B^TA^T\\]\\[(rA)^T=rA^T\\]",
      "<b>The order turns round in the product</b>: \\((AB)^T=B^TA^T\\), and in the book also \\((ABCD)^T=D^TC^TB^TA^T\\)."
     ],
     "fig": [
      "la-transpose"
     ],
     "figAt": {
      "la-transpose": 1
     },
     "figH": {
      "la-transpose": "Every row becomes a column"
     }
    },
    {
     "h": "Symmetric and skew symmetric matrices",
     "pts": [
      "A square matrix A is <b>symmetric</b> if \\(A^T=A\\), that is \\(a_{ij}=a_{ji}\\): it is the same on both sides of the main diagonal. \\[C=\\begin{bmatrix}1&-1&3&4\\\\-1&8&5&6\\\\3&5&9&-2\\\\4&6&-2&0\\end{bmatrix}=C^T\\]",
      "A square matrix A is <b>skew symmetric</b> if \\(A^T=-A\\), that is \\(a_{ij}=-a_{ji}\\). \\[C=\\begin{bmatrix}0&-1&-3&4\\\\1&0&5&-6\\\\3&-5&0&-2\\\\-4&6&2&0\\end{bmatrix},\\quad C^T=-C\\] Every element of its main diagonal is <b>0</b>, because \\(a_{ii}=-a_{ii}\\).",
      "<b>If A is an n×n matrix, then \\(A+A^T\\) and \\(AA^T\\) are both symmetric</b>: \\[(A+A^T)^T=A^T+(A^T)^T=A^T+A=A+A^T\\]\\[(AA^T)^T=(A^T)^TA^T=AA^T\\]",
      "<b>If A is an n×n matrix, then \\(A-A^T\\) is skew symmetric</b>: \\[(A-A^T)^T=A^T-(A^T)^T\\]\\[=A^T-A=-(A-A^T)\\]",
      "<b>If A and B are symmetric, then \\(AB+BA\\) is also symmetric</b>: \\[(AB+BA)^T=(AB)^T+(BA)^T\\]\\[=B^TA^T+A^TB^T=BA+AB=AB+BA\\]",
      "<b>If A and B are skew symmetric, then \\(AB+BA\\) is symmetric</b> (not skew): \\[(AB+BA)^T=B^TA^T+A^TB^T\\]\\[=(-B)(-A)+(-A)(-B)\\]\\[=BA+AB=AB+BA\\]"
     ],
     "fig": [
      "la-symm"
     ],
     "figAt": {
      "la-symm": 3
     },
     "figH": {
      "la-symm": "Make a symmetric or a skew matrix ‡"
     }
    },
    {
     "h": "Inverse of a matrix: definition and rules",
     "pts": [
      "An n×n matrix A is said to be <b>invertible</b> (or <b>has inverse</b>) if there exists an n×n matrix B such that \\[AB=BA=I_n\\] The matrix B, denoted by \\(A^{-1}\\), is called the <b>inverse</b> of A.",
      "If there is no such matrix B, then A is called <b>singular</b>; otherwise A is called <b>nonsingular</b>. Test from Lecture 5: A is nonsingular if and only if \\(|A|\\ne0\\).",
      "<b>The book's idea</b>: for numbers \\(aa^{-1}=a^{-1}a=1\\), and dividing by a is multiplying by \\(a^{-1}\\). For matrices there is <b>no division</b>; we multiply by \\(A^{-1}\\), and I plays the part of 1.",
      "<b>Notes</b>: the inverse of a matrix is <b>unique</b>. If A and B are nonsingular, then these are nonsingular too: \\[(A^{-1})^{-1}=A\\]\\[(A^T)^{-1}=(A^{-1})^T\\]\\[(AB)^{-1}=B^{-1}A^{-1}\\]\\[(A^n)^{-1}=(A^{-1})^n\\]",
      "In the product <b>the order turns round</b>, as with the transpose; the book also gives \\((ABC)^{-1}=C^{-1}B^{-1}A^{-1}\\). (In the last note the slide says \"A is nonsingular\"; it means \\(A^n\\) ‡.)"
     ]
    },
    {
     "h": "Inverse of an n×n matrix by row operations",
     "pts": [
      "<b>The method of the slides</b>: (1) form the n×2n matrix \\([A\\,|\\,I_n]\\); (2) transform this matrix to the <b>reduced row echelon form</b>, using row operations on the whole row; (3) there are two possibilities. Obtaining \\([I_n\\,|\\,A^{-1}]\\): the job has been done. Obtaining \\([C\\ne I_n\\,|\\,??]\\) where C has a <b>zero row</b>: A is <b>singular</b>.",
      "<b>Allowed row operations</b>: interchange two rows, multiply a row by a number that is not 0, add a multiple of one row to another. <b>Order of work</b>: make the 1 of column 1, zeros under it, then the 1 of column 2, and so on; then the zeros above the diagonal.",
      "<b>Example</b>: \\[A=\\begin{bmatrix}1&0&-2\\\\2&1&3\\\\4&2&5\\end{bmatrix}\\]\\[\\left[\\begin{array}{ccc|ccc}1&0&-2&1&0&0\\\\2&1&3&0&1&0\\\\4&2&5&0&0&1\\end{array}\\right]\\] \\(R_2-2R_1\\) and \\(R_3-4R_1\\): \\[\\left[\\begin{array}{ccc|ccc}1&0&-2&1&0&0\\\\0&1&7&-2&1&0\\\\0&2&13&-4&0&1\\end{array}\\right]\\]",
      "\\(R_3-2R_2\\), then multiply row 3 by −1: \\[\\left[\\begin{array}{ccc|ccc}1&0&-2&1&0&0\\\\0&1&7&-2&1&0\\\\0&0&-1&0&-2&1\\end{array}\\right]\\]\\[\\left[\\begin{array}{ccc|ccc}1&0&-2&1&0&0\\\\0&1&7&-2&1&0\\\\0&0&1&0&2&-1\\end{array}\\right]\\]",
      "\\(R_1+2R_3\\) and \\(R_2-7R_3\\): \\[\\left[\\begin{array}{ccc|ccc}1&0&0&1&4&-2\\\\0&1&0&-2&-13&7\\\\0&0&1&0&2&-1\\end{array}\\right]\\]\\[A^{-1}=\\begin{bmatrix}1&4&-2\\\\-2&-13&7\\\\0&2&-1\\end{bmatrix}\\] <b>Check</b> \\(AA^{-1}=I\\): first row, \\((1)(1)+0+(-2)(0)=1\\) and \\((1)(4)+0+(-2)(2)=0\\)."
     ],
     "fig": [
      "la-inverse"
     ],
     "figAt": {
      "la-inverse": 4
     },
     "figH": {
      "la-inverse": "From [A | I] to [I | A⁻¹]"
     }
    },
    {
     "h": "Inverse of a 2×2 matrix",
     "pts": [
      "\\[A=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}\\ \\Rightarrow\\ A^{-1}=\\frac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}\\] In words: <b>exchange</b> the two elements of the main diagonal, <b>change the signs</b> of the other two, and divide by the determinant. It exists only if \\(ad-bc\\ne0\\).",
      "<b>Slide example</b>: \\[A=\\begin{bmatrix}2&1\\\\6&4\\end{bmatrix}\\]\\[A^{-1}=\\frac{1}{(2)(4)-(1)(6)}\\begin{bmatrix}4&-1\\\\-6&2\\end{bmatrix}\\]\\[=\\frac12\\begin{bmatrix}4&-1\\\\-6&2\\end{bmatrix}=\\begin{bmatrix}2&-0.5\\\\-3&1\\end{bmatrix}\\]",
      "<b>Check</b>: \\[AA^{-1}=\\begin{bmatrix}2&1\\\\6&4\\end{bmatrix}\\begin{bmatrix}2&-0.5\\\\-3&1\\end{bmatrix}=\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}=I_2\\] Always do this check; it takes ten seconds.",
      "<b>Section</b>: \\[B=\\begin{bmatrix}7&2\\\\-3&1\\end{bmatrix},\\quad |B|=7-(-6)=13\\]\\[B^{-1}=\\frac1{13}\\begin{bmatrix}1&-2\\\\3&7\\end{bmatrix}\\] You may leave \\(\\frac1{13}\\) outside. (The board names the matrix by columns, a, b then c, d, so its formula shows −c and −b exchanged; the rule is the same.)"
     ],
     "fig": [
      "la-inv2"
     ],
     "figAt": {
      "la-inv2": 0
     },
     "figH": {
      "la-inv2": "The 2×2 inverse in four steps"
     }
    },
    {
     "h": "Book: the adjugate (cofactor) method for the inverse",
     "pts": [
      "The <b>adjugate matrix</b> of a square matrix A is formed by replacing each element \\(a_{ij}\\) by its cofactor \\(A_{ij}\\) and <b>transposing</b> the result: \\[\\mathrm{adj}\\,A=[A_{ij}]^T=[A_{ji}]\\]\\[A^{-1}=\\frac{\\mathrm{adj}\\,A}{|A|},\\qquad |A|\\ne0\\]",
      "The cofactor is \\(A_{ij}=(-1)^{i+j}M_{ij}\\): delete row i and column j, take the 2×2 determinant, and use the signs \\(\\begin{bmatrix}+&-&+\\\\-&+&-\\\\+&-&+\\end{bmatrix}\\) (Lecture 5).",
      "<b>Book example</b>: \\[A=\\begin{bmatrix}3&1&2\\\\5&-4&1\\\\-1&2&1\\end{bmatrix}\\] Row 1: \\[A_{11}=\\begin{vmatrix}-4&1\\\\2&1\\end{vmatrix}=-6\\]\\[A_{12}=-\\begin{vmatrix}5&1\\\\-1&1\\end{vmatrix}=-6\\]\\[A_{13}=\\begin{vmatrix}5&-4\\\\-1&2\\end{vmatrix}=6\\]",
      "Row 2: \\(A_{21}=-\\begin{vmatrix}1&2\\\\2&1\\end{vmatrix}=3\\), \\(A_{22}=\\begin{vmatrix}3&2\\\\-1&1\\end{vmatrix}=5\\), \\(A_{23}=-\\begin{vmatrix}3&1\\\\-1&2\\end{vmatrix}=-7\\). Row 3: \\(A_{31}=\\begin{vmatrix}1&2\\\\-4&1\\end{vmatrix}=9\\), \\(A_{32}=-\\begin{vmatrix}3&2\\\\5&1\\end{vmatrix}=7\\), \\(A_{33}=\\begin{vmatrix}3&1\\\\5&-4\\end{vmatrix}=-17\\).",
      "Write the cofactors of each <b>row</b> as a <b>column</b>: \\[\\mathrm{adj}\\,A=\\begin{bmatrix}-6&3&9\\\\-6&5&7\\\\6&-7&-17\\end{bmatrix}\\] and by the first row \\[|A|=3(-6)+1(-6)+2(6)=-12\\]",
      "\\[A^{-1}=-\\frac1{12}\\begin{bmatrix}-6&3&9\\\\-6&5&7\\\\6&-7&-17\\end{bmatrix}\\]\\[=\\begin{bmatrix}0.5&-0.25&-0.75\\\\0.5&-0.42&-0.58\\\\-0.5&0.58&1.42\\end{bmatrix}\\] (The book prints 17 for the last cofactor; it is \\(-12-5=-17\\), and the book's inverse, 1.42, agrees with −17 ‡.)",
      "<b>Which method in the exam?</b> If the question does not name one, both are right for a 3×3. The slides teach \\([A|I]\\); the adjugate has more small determinants but no fractions until the end."
     ],
     "fig": [
      "la-adj"
     ],
     "figAt": {
      "la-adj": 4
     },
     "figH": {
      "la-adj": "Every cofactor finds its place"
     }
    },
    {
     "h": "Matrix equations: X = A⁻¹B",
     "pts": [
      "If \\(AX=B\\) is a linear system of <b>n equations in n unknowns</b> and A is <b>nonsingular</b> (A is row equivalent to \\(I_n\\)), then the system has a <b>unique solution</b> obtained by \\[X=A^{-1}B\\]",
      "<b>Why</b>: multiply both sides by \\(A^{-1}\\) <b>on the left</b>: \\[A^{-1}(AX)=A^{-1}B\\]\\[(A^{-1}A)X=A^{-1}B\\]\\[I\\,X=A^{-1}B\\] So \\(BA^{-1}\\) is wrong here. For \\(YA=C\\) multiply on the right: \\(Y=CA^{-1}\\).",
      "<b>Slide example</b>: solve \\(AX=B\\) with the matrix whose inverse we found above. \\[A=\\begin{bmatrix}1&0&-2\\\\2&1&3\\\\4&2&5\\end{bmatrix},\\quad B=\\begin{bmatrix}-3\\\\7\\\\12\\end{bmatrix}\\]\\[X=\\begin{bmatrix}1&4&-2\\\\-2&-13&7\\\\0&2&-1\\end{bmatrix}\\begin{bmatrix}-3\\\\7\\\\12\\end{bmatrix}\\]\\[=\\begin{bmatrix}-3+28-24\\\\6-91+84\\\\0+14-12\\end{bmatrix}=\\begin{bmatrix}1\\\\-1\\\\2\\end{bmatrix}\\]",
      "<b>Book example</b> (a circuit with two nodes and two meshes): \\[i_1+i_2+i_3=0\\]\\[3i_1+i_2+2i_3=2\\]\\[2i_1+2i_2+i_3=6\\]\\[A^{-1}=\\frac12\\begin{bmatrix}-3&1&1\\\\1&-1&1\\\\4&0&-2\\end{bmatrix}\\]\\[X=\\frac12\\begin{bmatrix}-3&1&1\\\\1&-1&1\\\\4&0&-2\\end{bmatrix}\\begin{bmatrix}0\\\\2\\\\6\\end{bmatrix}=\\begin{bmatrix}4\\\\2\\\\-6\\end{bmatrix}\\]",
      "<b>Example with \\(A^T\\) and a matrix on the right</b>: \\[A=\\begin{bmatrix}1&1&0\\\\1&0&0\\\\1&2&1\\end{bmatrix},\\quad B=\\begin{bmatrix}2&3\\\\1&0\\\\0&2\\end{bmatrix}\\] First \\[A^{-1}=\\begin{bmatrix}0&1&0\\\\1&-1&0\\\\-2&1&1\\end{bmatrix}\\] (i) \\[(A^2)^{-1}=(A^{-1})^2=\\begin{bmatrix}1&-1&0\\\\-1&2&0\\\\-1&-2&1\\end{bmatrix}\\]",
      "(ii) \\(A^TX=B\\): \\[X=(A^T)^{-1}B=(A^{-1})^TB\\]\\[=\\begin{bmatrix}0&1&-2\\\\1&-1&1\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}2&3\\\\1&0\\\\0&2\\end{bmatrix}=\\begin{bmatrix}1&-4\\\\1&5\\\\0&2\\end{bmatrix}\\] (iii) \\(YA=B^T\\): \\[Y=B^TA^{-1}=\\begin{bmatrix}2&1&0\\\\3&0&2\\end{bmatrix}\\begin{bmatrix}0&1&0\\\\1&-1&0\\\\-2&1&1\\end{bmatrix}\\]\\[=\\begin{bmatrix}1&1&0\\\\-4&5&2\\end{bmatrix}\\] Y is the transpose of X, because (iii) is the transpose of (ii)."
     ]
    },
    {
     "h": "The homogeneous system AX = O and a singular matrix",
     "pts": [
      "\\(AX=O\\) (all constants 0) is called <b>homogeneous</b>. \\(X=O\\) always solves it: this is the <b>trivial solution</b>.",
      "If A is <b>nonsingular</b>, then \\(AX=O\\) has <b>only the trivial solution</b>. If A is an n×n <b>singular</b> matrix, then \\(AX=O\\) has a <b>nontrivial solution</b> (infinitely many solutions).",
      "<b>Example</b>: \\(A=\\begin{bmatrix}1&2&1\\\\1&3&0\\\\1&1&2\\end{bmatrix}\\). (i) Is A nonsingular? \\(R_2-R_1\\), \\(R_3-R_1\\): \\[\\left[\\begin{array}{ccc|ccc}1&2&1&1&0&0\\\\0&1&-1&-1&1&0\\\\0&-1&1&-1&0&1\\end{array}\\right]\\] \\(R_1-2R_2\\), \\(R_3+R_2\\): \\[\\left[\\begin{array}{ccc|ccc}1&0&3&3&-2&0\\\\0&1&-1&-1&1&0\\\\0&0&0&-2&1&1\\end{array}\\right]\\] The left part has a zero row, so <b>A is singular</b>. (Quick test: \\(|A|=6-4-2=0\\).)",
      "(ii) Solve \\(AX=O\\) from the reduced form: \\[\\left[\\begin{array}{ccc|c}1&0&3&0\\\\0&1&-1&0\\\\0&0&0&0\\end{array}\\right]\\]\\[x+3z=0,\\qquad y-z=0\\] Put \\(z=t\\): \\(x=-3t,\\ y=t\\). \\[S=\\left\\{\\begin{bmatrix}-3t\\\\t\\\\t\\end{bmatrix}\\;:\\;t\\in\\mathbb R\\right\\}\\] Check: \\(-3t+2t+t=0\\)."
     ]
    },
    {
     "h": "Book: partitioned matrices, rules in one place, and exercises",
     "pts": [
      "<b>Sub-matrix</b>: what remains of a matrix Z after deleting some rows and some columns. From a 4×4 Z, deleting row 3 and columns 2 and 4 leaves \\(\\begin{bmatrix}z_{11}&z_{13}\\\\z_{21}&z_{23}\\\\z_{41}&z_{43}\\end{bmatrix}\\).",
      "<b>Partitioning</b>: broken lines cut a matrix into sub-matrices of adjacent rows and columns, \\(Z=\\begin{bmatrix}Z_1&Z_2\\\\Z_3&Z_4\\end{bmatrix}\\). Partitioned matrices are multiplied by the same rule, row into column: \\[\\begin{bmatrix}A_1\\\\A_2\\end{bmatrix}\\begin{bmatrix}B_1&B_2\\end{bmatrix}=\\begin{bmatrix}A_1B_1&A_1B_2\\\\A_2B_1&A_2B_2\\end{bmatrix}\\] It breaks a large product into smaller, more manageable portions.",
      "<b>Use</b>: when only some unknowns are of interest. From \\(z_aI_1+z_bI_2=V_1\\) and \\(z_cI_1+z_dI_2=V_2\\) (here \\(I_1,I_2\\) are columns of currents): \\[I_2=z_d^{-1}V_2-z_d^{-1}z_cI_1\\]\\[(z_a-z_bz_d^{-1}z_c)I_1=V_1-z_bz_d^{-1}V_2\\] With \\(z_1=z_a-z_bz_d^{-1}z_c\\): \\[I_1=z_1^{-1}(V_1-z_bz_d^{-1}V_2)\\]",
      "<b>The book's last rule, a transform</b>: with \\(I=CI'\\) and \\(V=CV'\\), the equation \\(ZI=V\\) becomes \\[C^{-1}ZC\\,I'=V'\\] \\(C^{-1}ZC\\) is called a transform of Z, and \\(I'=C^{-1}Z^{-1}C\\,V'\\).",
      "<b>Book exercises, \"using the matrices solve the system\"</b>: the answers are in the table. In f and j the coefficient matrix is singular, so there are infinitely many solutions, written with \\(z=t\\).",
      "<b>Book exercises, \"find the product AB and BA\"</b>. c) \\(A=\\begin{bmatrix}2&8\\\\0&11\\end{bmatrix}\\), \\(B=\\begin{bmatrix}3&2\\\\-1&2\\end{bmatrix}\\): \\[AB=\\begin{bmatrix}-2&20\\\\-11&22\\end{bmatrix},\\quad BA=\\begin{bmatrix}6&46\\\\-2&14\\end{bmatrix}\\] d) \\(A=\\begin{bmatrix}4&8\\\\-2&0\\end{bmatrix}\\), \\(B=\\begin{bmatrix}1&-3\\\\5&-2\\end{bmatrix}\\): \\[AB=\\begin{bmatrix}44&-28\\\\-2&6\\end{bmatrix},\\quad BA=\\begin{bmatrix}10&8\\\\24&40\\end{bmatrix}\\] h) \\(A=\\begin{bmatrix}1&5\\\\-1&2\\\\0&-3\\end{bmatrix}\\), \\(B=\\begin{bmatrix}-1&-4&-1\\\\1&-2&0\\end{bmatrix}\\): \\[AB=\\begin{bmatrix}4&-14&-1\\\\3&0&1\\\\-3&6&0\\end{bmatrix},\\quad BA=\\begin{bmatrix}3&-10\\\\3&1\\end{bmatrix}\\] (a, b, g, i and j are in the Q&A.)"
     ],
     "table": [
      [
       "Exercise",
       "System",
       "Solution (x, y, z)"
      ],
      [
       "a",
       "\\(x+2y=5,\\ y-3z=5,\\ 3x-z=4\\)",
       "(1, 2, −1)"
      ],
      [
       "b",
       "\\(x+y=13,\\ y-z=5,\\ x-z=2\\)",
       "(5, 8, 3)"
      ],
      [
       "c",
       "\\(4x+3y=4,\\ 2x+2y-2z=0,\\ 5x+3y+z=-2\\)",
       "(−11, 16, 5)"
      ],
      [
       "d",
       "\\(x-2y-3z=0,\\ 3x+2y-z=0,\\ 3y+z=0\\)",
       "(0, 0, 0)"
      ],
      [
       "e",
       "\\(6x-2z=8,\\ x+2y=5,\\ -y+3z=-5\\)",
       "(1, 2, −1)"
      ],
      [
       "f",
       "\\(2x-y+z=0,\\ x+2y-2z=0,\\ 3x+y-z=0\\)",
       "(0, t, t)"
      ],
      [
       "g",
       "\\(-x+3y=-72,\\ 3x+4y-4z=-4,\\ -20x-12y+5z=-50\\)",
       "(12, −20, −10)"
      ],
      [
       "h",
       "\\(16x+16y+17z=10,\\ -14x+17y-3z=75,\\ -5x-11y-18z=43\\)",
       "(2, 5, −6)"
      ],
      [
       "i",
       "\\(x+2y-z=1,\\ 2x+3y+z=2,\\ x+3y-2z=1\\)",
       "(1, 0, 0)"
      ],
      [
       "j",
       "\\(x+y+2z=4,\\ x-2y+z=0,\\ x-5y=-4\\)",
       "\\(\\left(\\frac{8-5t}{3},\\frac{4-t}{3},t\\right)\\)"
      ],
      [
       "k",
       "\\(x+2y+3z=14,\\ 3x+2y+z=10,\\ 3x+y+2z=11\\)",
       "(1, 2, 3)"
      ],
      [
       "l",
       "\\(x+y+z=4,\\ x+2y+4z=12,\\ 2x-3y-z=4\\)",
       "(2, −1, 3)"
      ]
     ]
    }
   ],
   "cards": [
    [
     "m×n matrix",
     "A rectangular array of mn real numbers arranged in m horizontal rows and n vertical columns. Its size (order) is m×n, rows first."
    ],
    [
     "\\(a_{ij}\\)",
     "The element in row i and column j. The first subscript is the row number, the second the column number."
    ],
    [
     "Square matrix",
     "Number of rows = number of columns."
    ],
    [
     "Upper and lower triangular matrix",
     "Upper: all elements below the main diagonal are 0. Lower: all elements above the main diagonal are 0."
    ],
    [
     "Diagonal matrix and identity matrix",
     "Diagonal: all elements outside the main diagonal are 0. Identity \\(I_n\\): a diagonal matrix with ones on the main diagonal."
    ],
    [
     "When are two matrices equal?",
     "They have the same order, and every element of one equals the element in the same place of the other."
    ],
    [
     "When can we add two matrices?",
     "Only when they have the same size. Then add the corresponding elements. A 2×2 and a 2×1 matrix can not be added."
    ],
    [
     "Multiplication by a scalar r",
     "Every element is multiplied by r: \\(b_{ij}=r\\,a_{ij}\\)."
    ],
    [
     "When does AB exist, and what is its size?",
     "When the number of columns of A equals the number of rows of B. (m×p)(p×n) gives m×n."
    ],
    [
     "How is an element of AB computed?",
     "\\(c_{ij}=\\) row i of A times column j of B: \\(a_{i1}b_{1j}+a_{i2}b_{2j}+\\dots+a_{ip}b_{pj}\\)."
    ],
    [
     "Is AB equal to BA?",
     "Not in general: matrix multiplication is not commutative. So \\((A+B)^2=A^2+AB+BA+B^2\\)."
    ],
    [
     "Transpose rules",
     "\\((A^T)^T=A\\), \\((A+B)^T=A^T+B^T\\), \\((AB)^T=B^TA^T\\), \\((rA)^T=rA^T\\)."
    ],
    [
     "Symmetric matrix",
     "A square matrix with \\(A^T=A\\), that is \\(a_{ij}=a_{ji}\\). Always symmetric: \\(A+A^T\\) and \\(AA^T\\)."
    ],
    [
     "Skew symmetric matrix",
     "A square matrix with \\(A^T=-A\\), that is \\(a_{ij}=-a_{ji}\\). Its main diagonal is zero. \\(A-A^T\\) is always skew symmetric."
    ],
    [
     "Inverse of a matrix",
     "The matrix \\(A^{-1}\\) with \\(AA^{-1}=A^{-1}A=I_n\\). It is unique. A matrix that has no inverse is singular."
    ],
    [
     "Rules of the inverse",
     "\\((A^{-1})^{-1}=A\\), \\((A^T)^{-1}=(A^{-1})^T\\), \\((AB)^{-1}=B^{-1}A^{-1}\\), \\((A^n)^{-1}=(A^{-1})^n\\)."
    ],
    [
     "Inverse of a 2×2 matrix",
     "\\[\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}^{-1}=\\frac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}\\]"
    ],
    [
     "Inverse of an n×n matrix by row operations",
     "Form \\([A|I_n]\\) and reduce. If you reach \\([I_n|A^{-1}]\\) it is done; if the left part gets a zero row, A is singular."
    ],
    [
     "Adjugate matrix",
     "Replace each element by its cofactor and transpose the result. Then \\(A^{-1}=\\frac{\\mathrm{adj}\\,A}{|A|}\\)."
    ],
    [
     "Solution of AX = B",
     "If A is nonsingular the solution is unique: \\(X=A^{-1}B\\) (the inverse on the left). For \\(YA=C\\): \\(Y=CA^{-1}\\)."
    ],
    [
     "The homogeneous system AX = O",
     "A nonsingular: only the trivial solution X = O. A singular: nontrivial solutions, infinitely many."
    ]
   ],
   "qa": [
    [
     "If \\(A=\\begin{bmatrix}2&1&4\\\\0&1&2\\\\1&3&0\\end{bmatrix}\\), find \\(A^2\\) and \\(A^4\\).",
     "\\[A^2=AA=\\begin{bmatrix}8&15&10\\\\2&7&2\\\\2&4&10\\end{bmatrix}\\] For example the first row is \\(4+0+4=8\\), \\(2+1+12=15\\), \\(8+2+0=10\\). \\[A^4=A^2A^2=\\begin{bmatrix}114&265&210\\\\34&87&54\\\\44&98&128\\end{bmatrix}\\] First element: \\(64+30+20=114\\).",
     "Lecture example"
    ],
    [
     "Let \\(A=\\begin{bmatrix}1&1\\\\0&1\\end{bmatrix}\\). Find all matrices B such that \\(AB=BA\\).",
     "Let \\(B=\\begin{bmatrix}x&y\\\\z&w\\end{bmatrix}\\). \\[\\begin{bmatrix}x+z&y+w\\\\z&w\\end{bmatrix}=\\begin{bmatrix}x&x+y\\\\z&z+w\\end{bmatrix}\\] Then \\(x+z=x\\) gives \\(z=0\\) and \\(y+w=x+y\\) gives \\(w=x\\). So \\[B=\\begin{bmatrix}t&r\\\\0&t\\end{bmatrix},\\quad t,r\\in\\mathbb R\\]",
     "Lecture example"
    ],
    [
     "Find the inverse of the matrix \\(A=\\begin{bmatrix}1&0&-2\\\\2&1&3\\\\4&2&5\\end{bmatrix}\\).",
     "Start from \\([A|I_3]\\). \\(R_2-2R_1\\) and \\(R_3-4R_1\\); then \\(R_3-2R_2\\); then \\(-R_3\\): \\[\\left[\\begin{array}{ccc|ccc}1&0&-2&1&0&0\\\\0&1&7&-2&1&0\\\\0&0&1&0&2&-1\\end{array}\\right]\\] \\(R_1+2R_3\\) and \\(R_2-7R_3\\): \\[A^{-1}=\\begin{bmatrix}1&4&-2\\\\-2&-13&7\\\\0&2&-1\\end{bmatrix}\\]",
     "Lecture example"
    ],
    [
     "Let \\(A=\\begin{bmatrix}1&2&1\\\\1&3&0\\\\1&1&2\\end{bmatrix}\\). (i) Is A a nonsingular matrix? Explain. (ii) Solve the linear system \\(AX=O\\).",
     "(i) No. Reducing \\([A|I_3]\\) gives a zero row in the left part (also \\(|A|=1(6)-2(2)+1(-2)=0\\)), so A is singular. (ii) The reduced form gives \\(x+3z=0\\) and \\(y-z=0\\). With \\(z=t\\): \\[X=\\begin{bmatrix}-3t\\\\t\\\\t\\end{bmatrix},\\quad t\\in\\mathbb R\\] infinitely many solutions.",
     "Lecture example"
    ],
    [
     "Let \\(A=\\begin{bmatrix}1&1&0\\\\1&0&0\\\\1&2&1\\end{bmatrix}\\) and \\(B=\\begin{bmatrix}2&3\\\\1&0\\\\0&2\\end{bmatrix}\\). (i) Find \\((A^2)^{-1}\\). (ii) Find X such that \\(A^TX=B\\). (iii) Find Y such that \\(YA=B^T\\).",
     "\\[A^{-1}=\\begin{bmatrix}0&1&0\\\\1&-1&0\\\\-2&1&1\\end{bmatrix}\\] (i) \\[(A^2)^{-1}=(A^{-1})^2=\\begin{bmatrix}1&-1&0\\\\-1&2&0\\\\-1&-2&1\\end{bmatrix}\\] (ii) \\[X=(A^{-1})^TB=\\begin{bmatrix}1&-4\\\\1&5\\\\0&2\\end{bmatrix}\\] (iii) \\[Y=B^TA^{-1}=\\begin{bmatrix}1&1&0\\\\-4&5&2\\end{bmatrix}\\]",
     "Lecture example"
    ],
    [
     "Prove that for any n×n matrix A, \\(A+A^T\\) is symmetric and \\(A-A^T\\) is skew symmetric.",
     "Use \\((A+B)^T=A^T+B^T\\) and \\((A^T)^T=A\\). \\[(A+A^T)^T=A^T+A=A+A^T\\] so it equals its transpose: symmetric. \\[(A-A^T)^T=A^T-A=-(A-A^T)\\] so its transpose is its negative: skew symmetric.",
     "Lecture example"
    ],
    [
     "Find the products AB and BA: g) \\(A=\\begin{bmatrix}1&2&2\\\\2&3&1\\end{bmatrix}\\), \\(B=\\begin{bmatrix}1&3\\\\1&4\\\\2&2\\end{bmatrix}\\); j) \\(A=\\begin{bmatrix}3&4&1\\\\0&-2&3\\\\2&1&-1\\end{bmatrix}\\), \\(B=\\begin{bmatrix}1&-2&1\\\\0&3&8\\\\4&1&-2\\end{bmatrix}\\).",
     "g) \\[AB=\\begin{bmatrix}7&15\\\\7&20\\end{bmatrix},\\quad BA=\\begin{bmatrix}7&11&5\\\\9&14&6\\\\6&10&6\\end{bmatrix}\\] j) \\[AB=\\begin{bmatrix}7&7&33\\\\12&-3&-22\\\\-2&-2&12\\end{bmatrix}\\]\\[BA=\\begin{bmatrix}5&9&-6\\\\16&2&1\\\\8&12&9\\end{bmatrix}\\] In both cases AB and BA are different; in g) even the sizes differ.",
     "Book"
    ],
    [
     "Find the products AB and BA: a) \\(A=\\begin{bmatrix}1&-2\\end{bmatrix}\\), \\(B=\\begin{bmatrix}3\\\\-4\\end{bmatrix}\\); b) \\(A=\\begin{bmatrix}5\\\\2\\end{bmatrix}\\), \\(B=\\begin{bmatrix}3&-7\\end{bmatrix}\\); i) \\(A=\\begin{bmatrix}3&8&-2\\\\4&1&0\\\\2&3&8\\end{bmatrix}\\), \\(B=\\begin{bmatrix}1&4\\\\2&5\\\\3&6\\end{bmatrix}\\).",
     "a) \\[AB=11,\\quad BA=\\begin{bmatrix}3&-6\\\\-4&8\\end{bmatrix}\\] b) \\[AB=\\begin{bmatrix}15&-35\\\\6&-14\\end{bmatrix},\\quad BA=1\\] i) \\[AB=\\begin{bmatrix}13&40\\\\6&21\\\\32&71\\end{bmatrix}\\] and BA does not exist, because B has 2 columns and A has 3 rows.",
     "Book"
    ],
    [
     "Find the inverse of \\(A=\\begin{bmatrix}3&1&2\\\\5&-4&1\\\\-1&2&1\\end{bmatrix}\\) by the adjugate matrix.",
     "Cofactors: row 1: −6, −6, 6; row 2: 3, 5, −7; row 3: 9, 7, −17. Transpose them: \\[\\mathrm{adj}\\,A=\\begin{bmatrix}-6&3&9\\\\-6&5&7\\\\6&-7&-17\\end{bmatrix}\\] \\(|A|=3(-6)+1(-6)+2(6)=-12\\). \\[A^{-1}=-\\frac1{12}\\begin{bmatrix}-6&3&9\\\\-6&5&7\\\\6&-7&-17\\end{bmatrix}\\]",
     "Book"
    ],
    [
     "Find the sum A + B and the difference A − B: a) \\[A=\\begin{bmatrix}1&2\\\\-1&0\\end{bmatrix},\\quad B=\\begin{bmatrix}3&2\\\\1&-2\\end{bmatrix}\\] b) \\[A=\\begin{bmatrix}-4&5\\\\2&7\\end{bmatrix},\\quad B=\\begin{bmatrix}-3&-3\\\\0&11\\end{bmatrix}\\] c) \\[A=\\begin{bmatrix}-11&13\\\\28&43\\end{bmatrix},\\quad B=\\begin{bmatrix}-6&18\\\\22&-3\\end{bmatrix}\\] g) \\[A=\\begin{bmatrix}1&4\\\\6&15\\\\-12&3\\end{bmatrix},\\quad B=\\begin{bmatrix}5&-6\\\\11&-23\\\\51&35\\end{bmatrix}\\] h) \\[A=\\begin{bmatrix}-4&71\\\\22&9\\\\17&-19\\end{bmatrix},\\quad B=\\begin{bmatrix}52&12\\\\-5&0\\\\100&-24\\end{bmatrix}\\] i) \\[A=\\begin{bmatrix}-8&91\\\\33&64\\\\-1&-14\\end{bmatrix},\\quad B=\\begin{bmatrix}-8&32\\\\12&-77\\\\-98&36\\end{bmatrix}\\]",
     "Add or subtract the elements in the same places. a) \\[A+B=\\begin{bmatrix}4&4\\\\0&-2\\end{bmatrix},\\quad A-B=\\begin{bmatrix}-2&0\\\\-2&2\\end{bmatrix}\\] b) \\[A+B=\\begin{bmatrix}-7&2\\\\2&18\\end{bmatrix},\\quad A-B=\\begin{bmatrix}-1&8\\\\2&-4\\end{bmatrix}\\] c) \\[A+B=\\begin{bmatrix}-17&31\\\\50&40\\end{bmatrix},\\quad A-B=\\begin{bmatrix}-5&-5\\\\6&46\\end{bmatrix}\\] g) \\[A+B=\\begin{bmatrix}6&-2\\\\17&-8\\\\39&38\\end{bmatrix},\\quad A-B=\\begin{bmatrix}-4&10\\\\-5&38\\\\-63&-32\\end{bmatrix}\\] h) \\[A+B=\\begin{bmatrix}48&83\\\\17&9\\\\117&-43\\end{bmatrix},\\quad A-B=\\begin{bmatrix}-56&59\\\\27&9\\\\-83&5\\end{bmatrix}\\] i) \\[A+B=\\begin{bmatrix}-16&123\\\\45&-13\\\\-99&22\\end{bmatrix},\\quad A-B=\\begin{bmatrix}0&59\\\\21&141\\\\97&-50\\end{bmatrix}\\]",
     "Book"
    ]
   ],
   "quiz": [
    {
     "q": "If \\(A=\\begin{bmatrix}2&5&3&7\\\\2&3&1&0\\\\6&1&9&4\\\\6&4&0&7\\end{bmatrix}\\), then \\(a_{34}=\\)",
     "o": [
      [
       "\\(0\\)",
       "This is \\(a_{43}\\), row 4 and column 3. The first subscript is the row."
      ],
      [
       "\\(9\\)",
       "This is \\(a_{33}\\), which stands in the third column, not in the fourth."
      ],
      [
       "\\(4\\)",
       "Correct. Row 3 is 6, 1, 9, 4 and its fourth element is 4."
      ],
      [
       "\\(7\\)",
       "This is \\(a_{44}\\) (and \\(a_{14}\\)). Row 3 is needed, not row 4 or row 1."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "If \\(A=\\begin{bmatrix}-1&3&2\\\\1&4&2\\\\0&-2&3\\end{bmatrix}\\) and \\(B=\\begin{bmatrix}-2&4&1\\\\3&2&-1\\\\3&0&2\\end{bmatrix}\\), the element in row 3 and column 3 of AB is",
     "o": [
      [
       "\\(8\\)",
       "Correct. Row 3 of A times column 3 of B: \\((0)(1)+(-2)(-1)+(3)(2)=0+2+6=8\\)."
      ],
      [
       "\\(4\\)",
       "This is \\(0-2+6\\): minus times minus was missed. The slide prints 4, but the product is 8 ‡."
      ],
      [
       "\\(6\\)",
       "This is only \\((3)(2)\\), element times element. The whole row and the whole column are needed."
      ],
      [
       "\\(1\\)",
       "This is the element of row 2 and column 3: \\(1-4+4=1\\)."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "If \\(A=\\begin{bmatrix}3&-1&-2\\\\-8&1&6\\end{bmatrix}\\) and \\(B=\\begin{bmatrix}-1&2\\\\4&0\\\\6&-2\\end{bmatrix}\\), then \\(AB=\\)",
     "o": [
      [
       "\\(\\begin{bmatrix}-19&48\\\\10&-28\\end{bmatrix}\\)",
       "This is the transpose of the product: the element 48 belongs to row 2, column 1."
      ],
      [
       "\\(\\begin{bmatrix}5&10\\\\48&-4\\end{bmatrix}\\)",
       "Two products lost their minus sign: \\((-2)(6)=-12\\) and \\((6)(-2)=-12\\)."
      ],
      [
       "AB does not exist",
       "A is 2×3 and B is 3×2: the inner numbers are equal, so the product exists and is 2×2."
      ],
      [
       "\\(\\begin{bmatrix}-19&10\\\\48&-28\\end{bmatrix}\\)",
       "Correct. Each row of A times each column of B: \\(-3-4-12\\), \\(6+0+4\\), \\(8+4+36\\), \\(-16+0-12\\)."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "Let \\(A=\\begin{bmatrix}1&1\\\\0&1\\end{bmatrix}\\). All matrices B with \\(AB=BA\\) have the form",
     "o": [
      [
       "\\(\\begin{bmatrix}t&0\\\\r&t\\end{bmatrix}\\)",
       "The condition \\(x+z=x\\) makes the lower left element z equal to 0, not the upper right one."
      ],
      [
       "\\(\\begin{bmatrix}t&r\\\\0&t\\end{bmatrix}\\)",
       "Correct. The conditions are \\(z=0\\) and \\(x=w\\); y is free."
      ],
      [
       "\\(\\begin{bmatrix}t&r\\\\0&s\\end{bmatrix}\\) with any t, r, s",
       "The condition \\(y+w=x+y\\) forces the two diagonal elements to be equal."
      ],
      [
       "\\(\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}\\) only",
       "The identity does commute with A, but so does A itself and many others."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "\\((AB)^T=\\)",
     "o": [
      [
       "\\(A^TB^T\\)",
       "The order must be reversed. With sizes 2×3 and 3×4, \\(A^TB^T\\) does not even exist."
      ],
      [
       "\\(AB\\)",
       "This is true only when the product AB is symmetric, not in general."
      ],
      [
       "\\(B^TA^T\\)",
       "Correct. The transpose of a product is the product of the transposes in the reversed order."
      ],
      [
       "\\(BA\\)",
       "The order was reversed but the transposes were forgotten."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which matrix is skew symmetric?",
     "o": [
      [
       "\\(\\begin{bmatrix}1&2\\\\-2&1\\end{bmatrix}\\)",
       "The main diagonal must be 0, because \\(a_{ii}=-a_{ii}\\). Here it is 1, 1."
      ],
      [
       "\\(\\begin{bmatrix}0&2\\\\2&0\\end{bmatrix}\\)",
       "Here \\(a_{12}=a_{21}\\), so this matrix is symmetric, not skew symmetric."
      ],
      [
       "\\(\\begin{bmatrix}2&0\\\\0&-2\\end{bmatrix}\\)",
       "This is a diagonal matrix, and every diagonal matrix equals its transpose: symmetric."
      ],
      [
       "\\(\\begin{bmatrix}0&2\\\\-2&0\\end{bmatrix}\\)",
       "Correct. Its transpose has −2 above and 2 below, which is the negative of the matrix."
      ]
     ],
     "a": 3
    },
    {
     "q": "Find the inverse of \\(A=\\begin{bmatrix}1&0&-2\\\\2&1&3\\\\4&2&5\\end{bmatrix}\\).",
     "o": [
      [
       "\\(\\begin{bmatrix}1&4&-2\\\\-2&-13&7\\\\0&2&-1\\end{bmatrix}\\)",
       "Correct. The row operations on \\([A|I]\\) give it, and the product with A is the identity."
      ],
      [
       "\\(\\begin{bmatrix}1&-2&0\\\\4&-13&2\\\\-2&7&-1\\end{bmatrix}\\)",
       "This is the transpose of the inverse, that is \\((A^T)^{-1}\\)."
      ],
      [
       "\\(\\begin{bmatrix}1&4&-2\\\\-2&13&7\\\\0&2&-1\\end{bmatrix}\\)",
       "The middle sign is lost: row 2 of A times column 2 gives \\(8+13+6=27\\), not 1."
      ],
      [
       "\\(\\begin{bmatrix}-1&0&2\\\\-2&-1&-3\\\\-4&-2&-5\\end{bmatrix}\\)",
       "This is \\(-A\\). The inverse is not found by changing the signs."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "A is nonsingular with \\(A^{-1}=\\begin{bmatrix}1&4&-2\\\\-2&-13&7\\\\0&2&-1\\end{bmatrix}\\) and \\(B=\\begin{bmatrix}-3\\\\7\\\\12\\end{bmatrix}\\). The solution of \\(AX=B\\) is",
     "o": [
      [
       "\\(\\begin{bmatrix}-1\\\\1\\\\-2\\end{bmatrix}\\)",
       "All the signs are reversed. The first element is \\(-3+28-24=+1\\)."
      ],
      [
       "\\(\\begin{bmatrix}1\\\\-1\\\\2\\end{bmatrix}\\)",
       "Correct. Multiply the inverse by B on its right: \\(-3+28-24=1\\), \\(6-91+84=-1\\), \\(0+14-12=2\\)."
      ],
      [
       "\\(\\begin{bmatrix}1\\\\1\\\\2\\end{bmatrix}\\)",
       "The second element is \\(6-91+84=-1\\); its sign was lost."
      ],
      [
       "\\(\\begin{bmatrix}-3\\\\-91\\\\-12\\end{bmatrix}\\)",
       "Only the main diagonal of the inverse was multiplied by B. Each row must be multiplied by the whole column."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "The solution set of \\(AX=O\\) for \\(A=\\begin{bmatrix}1&2&1\\\\1&3&0\\\\1&1&2\\end{bmatrix}\\) is",
     "o": [
      [
       "only \\(\\begin{bmatrix}0\\\\0\\\\0\\end{bmatrix}\\)",
       "That is the case when A is nonsingular. Here \\(|A|=0\\), so there are more solutions."
      ],
      [
       "\\(\\begin{bmatrix}3t\\\\t\\\\t\\end{bmatrix}\\)",
       "The first equation would give \\(3t+2t+t=6t\\), which is not 0 for every t."
      ],
      [
       "\\(\\begin{bmatrix}-3t\\\\t\\\\t\\end{bmatrix}\\)",
       "Correct. The reduced form gives \\(x=-3z\\) and \\(y=z\\), with \\(z=t\\) free."
      ],
      [
       "empty: there is no solution",
       "A homogeneous system always has at least the trivial solution \\(X=O\\)."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "If A is 2×3 and B is 3×4, then AB is",
     "o": [
      [
       "3×3",
       "These are the two inner numbers. They must be equal, and then they disappear."
      ],
      [
       "4×2",
       "This is the size of \\((AB)^T\\). The rows of A come first."
      ],
      [
       "not defined",
       "A has 3 columns and B has 3 rows, so the product exists. It is BA that does not exist."
      ],
      [
       "2×4",
       "Correct. (2×3)(3×4): the inner numbers are equal and the outer numbers give the size."
      ]
     ],
     "a": 3
    },
    {
     "q": "If \\(A=\\begin{bmatrix}1&4\\\\-2&0\\end{bmatrix}\\) and \\(B=\\begin{bmatrix}2&1\\\\-1&3\\end{bmatrix}\\), then \\(2A-3B=\\)",
     "o": [
      [
       "\\(\\begin{bmatrix}-4&5\\\\-7&-9\\end{bmatrix}\\)",
       "The lower left element is \\(-4-(-3)=-1\\): minus times minus was missed."
      ],
      [
       "\\(\\begin{bmatrix}-4&5\\\\-1&-9\\end{bmatrix}\\)",
       "Correct. \\(\\begin{bmatrix}2&8\\\\-4&0\\end{bmatrix}-\\begin{bmatrix}6&3\\\\-3&9\\end{bmatrix}\\): multiply each matrix by its number, then subtract element by element."
      ],
      [
       "\\(\\begin{bmatrix}8&11\\\\-7&9\\end{bmatrix}\\)",
       "This is \\(2A+3B\\). The question asks for a difference."
      ],
      [
       "\\(\\begin{bmatrix}-1&3\\\\-1&-3\\end{bmatrix}\\)",
       "This is \\(A-B\\): the numbers 2 and 3 were not used."
      ]
     ],
     "a": 1
    },
    {
     "q": "The inverse of \\(\\begin{bmatrix}3&5\\\\1&2\\end{bmatrix}\\) is",
     "o": [
      [
       "\\(\\begin{bmatrix}2&-5\\\\-1&3\\end{bmatrix}\\)",
       "Correct. The determinant is \\(6-5=1\\); exchange 3 and 2 and change the signs of 5 and 1."
      ],
      [
       "\\(\\begin{bmatrix}-3&5\\\\1&-2\\end{bmatrix}\\)",
       "The signs of the main diagonal were changed. It should be exchanged, and the other two change sign."
      ],
      [
       "\\(\\begin{bmatrix}2&5\\\\1&3\\end{bmatrix}\\)",
       "The diagonal was exchanged correctly, but the signs of 5 and 1 were not changed."
      ],
      [
       "\\(\\begin{bmatrix}\\frac13&\\frac15\\\\1&\\frac12\\end{bmatrix}\\)",
       "The inverse of a matrix is not found by taking the reciprocal of each element."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which matrix is singular?",
     "o": [
      [
       "\\(\\begin{bmatrix}4&6\\\\3&2\\end{bmatrix}\\)",
       "Its determinant is \\(8-18=-10\\), which is not 0, so it has an inverse."
      ],
      [
       "\\(\\begin{bmatrix}0&1\\\\1&0\\end{bmatrix}\\)",
       "Its determinant is −1. Zeros on the diagonal do not make a matrix singular."
      ],
      [
       "\\(\\begin{bmatrix}4&6\\\\2&3\\end{bmatrix}\\)",
       "Correct. The determinant is \\(12-12=0\\); row 1 is twice row 2."
      ],
      [
       "\\(\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}\\)",
       "This is the identity matrix. Its determinant is 1 and it is its own inverse."
      ]
     ],
     "a": 2
    },
    {
     "q": "For square matrices, \\((A+B)^2=A^2+2AB+B^2\\).",
     "o": [
      [
       "True",
       "This is the rule for numbers. It needs \\(AB=BA\\), which is not true for matrices in general."
      ],
      [
       "False",
       "Correct. The product gives \\(A^2+AB+BA+B^2\\), and AB and BA are different in general."
      ]
     ],
     "a": 1
    },
    {
     "q": "If A and B are skew symmetric, then \\(AB+BA\\) is skew symmetric.",
     "o": [
      [
       "True",
       "The two minus signs cancel in \\((-B)(-A)=BA\\), so the transpose is the matrix itself, not its negative."
      ],
      [
       "False",
       "Correct. The transpose is the same matrix, \\((AB+BA)^T=BA+AB\\), so the sum is symmetric."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "If A and B are nonsingular n×n matrices, then \\((AB)^{-1}=\\)",
     "o": [
      [
       "\\(A^{-1}B^{-1}\\)",
       "The order must be reversed: \\(AB\\,A^{-1}B^{-1}\\) does not simplify to I in general."
      ],
      [
       "\\(\\frac{1}{AB}\\)",
       "There is no division of matrices. The inverse is written with the power −1."
      ],
      [
       "\\(BA\\)",
       "The order is reversed but the two inverses are missing."
      ],
      [
       "\\(B^{-1}A^{-1}\\)",
       "Correct. \\(AB\\,B^{-1}A^{-1}=A\\,I\\,A^{-1}=I\\). The inside pair cancels first."
      ]
     ],
     "a": 3
    },
    {
     "q": "If we have \\(A=\\begin{bmatrix}6&9\\\\3&3\\end{bmatrix},\\ B=\\begin{bmatrix}6\\\\0\\end{bmatrix}\\) then \\(A+4B=\\)",
     "o": [
      [
       "0",
       "A sum is zero only when the two matrices have the same size and are opposite; here the sizes differ."
      ],
      [
       "\\(\\begin{bmatrix}9&4\\\\3&1\\end{bmatrix}\\)",
       "No 2×2 answer is possible: B has one column only, so there is nothing to add to the second column of A."
      ],
      [
       "\\(\\begin{bmatrix}4&5\\\\6&3\\end{bmatrix}\\)",
       "No 2×2 answer is possible: B has one column only, so there is nothing to add to the second column of A."
      ],
      [
       "can not do",
       "Correct. A is 2×2 and B is 2×1, so 4B is also 2×1. Addition needs two matrices of the same size, so it cannot be done. (L8, Matrix Addition)"
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "The inverse of a 2×2 matrix \\(A=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}\\) exists if and only if",
     "o": [
      [
       "\\(a=d\\)",
       "Equal diagonal elements do not guarantee it: \\(\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}\\) has a = d but determinant 0."
      ],
      [
       "\\(bc=ad\\)",
       "This makes \\(ad-bc=0\\), exactly the case in which the inverse does not exist."
      ],
      [
       "\\(\\det(A)\\ne0\\)",
       "Correct. A is nonsingular if and only if \\(|A|\\ne0\\); the formula \\(A^{-1}=\\frac1{ad-bc}[\\dots]\\) divides by the determinant. (L5, Properties of Determinants; L8, Inverse of a Matrix)"
      ],
      [
       "\\(a\\ne d\\)",
       "Not needed: the identity matrix has a = d = 1 and it has an inverse."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "The inverse of \\(A=\\begin{bmatrix}2&3\\\\1&4\\end{bmatrix}\\) is",
     "o": [
      [
       "\\(\\frac15\\begin{bmatrix}4&-3\\\\-1&2\\end{bmatrix}\\)",
       "Correct. \\(ad-bc=8-3=5\\). Exchange 2 and 4, change the signs of 3 and 1, and divide by 5. (L8, Inverse of a Matrix)"
      ],
      [
       "\\(\\begin{bmatrix}2&1\\\\3&2\\end{bmatrix}\\)",
       "This is A with its elements moved, with no division by 5. The product with A starts with \\(2\\cdot2+3\\cdot3=13\\), not 1."
      ],
      [
       "\\(\\begin{bmatrix}3&1\\\\2&0\\end{bmatrix}\\)",
       "The product with A starts with \\(2\\cdot3+3\\cdot2=12\\), not 1, so it is not the inverse."
      ],
      [
       "\\(\\begin{bmatrix}4&3\\\\1&2\\end{bmatrix}\\)",
       "The signs of 3 and 1 were not changed and there is no division by the determinant 5."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "If A is invertible, then \\((A^{-1})^{-1}\\) is",
     "o": [
      [
       "\\(A\\)",
       "Correct. The inverse of the inverse returns the original matrix: \\((A^{-1})^{-1}=A\\). (L8, Inverse of a Matrix, Note)"
      ],
      [
       "\\(-A\\)",
       "\\(A^{-1}(-A)=-I\\), not I, so -A is not the inverse of the inverse."
      ],
      [
       "\\(A^T\\)",
       "The transpose exchanges rows and columns; it equals A only for symmetric matrices."
      ],
      [
       "\\(2A\\)",
       "\\(A^{-1}(2A)=2I\\), not the identity I, so the factor 2 is wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The identity matrix is",
     "o": [
      [
       "\\(\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}\\)",
       "Correct. The identity matrix has 1 on the main diagonal and 0 everywhere else. (L8, Types of Matrices)"
      ],
      [
       "\\(\\begin{bmatrix}1&3\\\\0&2\\end{bmatrix}\\)",
       "It has 3 above the diagonal and 2 on it, so it is only upper triangular."
      ],
      [
       "\\(\\begin{bmatrix}1&5\\\\0&1\\end{bmatrix}\\)",
       "The diagonal is right, but the 5 above it must be 0."
      ],
      [
       "\\(\\begin{bmatrix}0&1\\\\0&1\\end{bmatrix}\\)",
       "The first diagonal element is 0 and there is a 1 outside the diagonal."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "If we have \\(A=\\begin{bmatrix}4&2\\\\3&7\\end{bmatrix},\\ B=\\begin{bmatrix}5\\\\0\\end{bmatrix}\\) then \\(A+5B=\\)",
     "o": [
      [
       "0",
       "A sum is zero only when the two matrices have the same size and are opposite; here the sizes differ."
      ],
      [
       "\\(\\begin{bmatrix}6&1\\\\9&0\\end{bmatrix}\\)",
       "No 2×2 answer is possible: B has one column only, so there is nothing to add to the second column of A."
      ],
      [
       "\\(\\begin{bmatrix}5&10\\\\8&6\\end{bmatrix}\\)",
       "No 2×2 answer is possible: B has one column only, so there is nothing to add to the second column of A."
      ],
      [
       "can not do",
       "Correct. A is 2×2 and B is 2×1, so 5B is also 2×1. Addition needs two matrices of the same size, so it cannot be done. (L8, Matrix Addition)"
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "If \\(AX=B\\), then \\(X=\\)",
     "o": [
      [
       "\\(AB\\)",
       "Multiplying by A again does not remove it; the inverse of A is needed."
      ],
      [
       "\\(A^{-1}B\\)",
       "Correct. Multiply both sides on the left by \\(A^{-1}\\): \\(A^{-1}AX=A^{-1}B\\), so \\(X=A^{-1}B\\) (A nonsingular). (L8, Matrix Equations)"
      ],
      [
       "\\(XA\\)",
       "X itself appears in this answer, so it gives no solution, and the order is changed."
      ],
      [
       "\\(B^{-1}A\\)",
       "B is the constants column; it is A that must be inverted, not B."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "The identity matrix is \\(\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}\\).",
     "o": [
      [
       "True",
       "Correct. It has 1 on the main diagonal and 0 elsewhere: this is the 2×2 identity matrix. (L8, Types of Matrices)"
      ],
      [
       "False",
       "Every element fits the definition: ones on the main diagonal and zeros elsewhere."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "In the square matrix (rows = columns).",
     "o": [
      [
       "True",
       "Correct. A square matrix has the same number of rows and columns. (L8, Types of Matrices)"
      ],
      [
       "False",
       "The lecture defines it exactly so: number of rows = number of columns."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "If \\(A=\\begin{bmatrix}3&4\\\\-2&5\\end{bmatrix}\\), then \\(A^T=\\begin{bmatrix}3&-2\\\\4&5\\end{bmatrix}\\).",
     "o": [
      [
       "True",
       "Correct. Rows become columns: the first row 3, 4 is now the first column. (L8, Transpose of a Matrix, the same example)"
      ],
      [
       "False",
       "Each row of A is a column of the given matrix, so nothing in it is wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "If \\(A=\\begin{bmatrix}2&1\\\\6&4\\end{bmatrix}\\), then \\(A^{-1}=\\begin{bmatrix}2&5\\\\-3&1\\end{bmatrix}\\).",
     "o": [
      [
       "True",
       "Three elements fit, but the product with A gives \\(2\\cdot5+1\\cdot1=11\\) where the identity needs 0."
      ],
      [
       "False",
       "Correct. \\(ad-bc=8-6=2\\), so \\(A^{-1}=\\frac12\\begin{bmatrix}4&-1\\\\-6&2\\end{bmatrix}=\\begin{bmatrix}2&-0.5\\\\-3&1\\end{bmatrix}\\). The paper has 5 instead of -0.5. (L8, Inverse of a Matrix, the same example)"
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "If \\(A=\\begin{bmatrix}2&1\\\\3&0\\end{bmatrix}\\) and \\(B=\\begin{bmatrix}4&6\\\\2&-1\\end{bmatrix}\\), then \\(AB=\\begin{bmatrix}10&11\\\\12&18\\end{bmatrix}\\).",
     "o": [
      [
       "True",
       "Correct. Row times column: 8 + 2 = 10, 12 - 1 = 11, 12 + 0 = 12, 18 + 0 = 18. (L8, Matrix Multiplication, Example 1)"
      ],
      [
       "False",
       "All four elements were checked with row times column and they agree with the statement."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "If \\(A=\\begin{bmatrix}1&2&3\\\\0&5&3\\\\4&7&2\\end{bmatrix}\\), \\(B=\\begin{bmatrix}-2&1&3\\\\3&2&6\\\\3&2&5\\end{bmatrix}\\), then \\(A-B=\\begin{bmatrix}3&1&0\\\\-3&3&-3\\\\1&5&-3\\end{bmatrix}\\).",
     "o": [
      [
       "True",
       "Correct. Subtract element by element: 1 + 2 = 3, 2 - 1 = 1, 3 - 3 = 0, and so on; all nine agree. (L8, Matrix Addition, the same example)"
      ],
      [
       "False",
       "All nine differences agree, also the one with a double minus: 1 - (-2) = 3."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "If we have \\(A=\\begin{bmatrix}1&2\\\\8&3\\end{bmatrix},\\ B=\\begin{bmatrix}3\\\\0\\end{bmatrix}\\) then \\(A+5B=\\)",
     "o": [
      [
       "0",
       "A sum is zero only when the two matrices have the same size and are opposite; here the sizes differ."
      ],
      [
       "\\(\\begin{bmatrix}6&1\\\\9&0\\end{bmatrix}\\)",
       "No 2×2 answer is possible: B has one column only, so there is nothing to add to the second column of A."
      ],
      [
       "\\(\\begin{bmatrix}5&10\\\\8&6\\end{bmatrix}\\)",
       "No 2×2 answer is possible: B has one column only, so there is nothing to add to the second column of A."
      ],
      [
       "can not do",
       "Correct. A is 2×2 and B is 2×1, so 5B is also 2×1. Addition needs two matrices of the same size, so it cannot be done. (L8, Matrix Addition)"
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23"
    },
    {
     "q": "If \\(A=\\begin{bmatrix}3&2\\\\1&7\\end{bmatrix},\\ B=\\begin{bmatrix}8&3\\\\1&9\\end{bmatrix}\\), then \\(A\\cdot B\\) is",
     "o": [
      [
       "\\(\\begin{bmatrix}26&27\\\\15&66\\end{bmatrix}\\)",
       "Correct. Row by column: 24 + 2 = 26, 9 + 18 = 27, 8 + 7 = 15, 3 + 63 = 66. (L8, Matrix Multiplication)"
      ],
      [
       "\\(\\begin{bmatrix}2&1\\\\-2&0\\end{bmatrix}\\)",
       "All elements of A and B are positive, so no element of AB can be negative."
      ],
      [
       "\\(\\begin{bmatrix}3&2\\\\0&5\\end{bmatrix}\\)",
       "The first element must be 3·8 + 2·1 = 26; here only the first row of A is copied."
      ],
      [
       "\\(\\begin{bmatrix}-1&5\\\\4&8\\end{bmatrix}\\)",
       "All elements of A and B are positive, so the element -1 is impossible."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 9,
   "title": "Laplace Transform",
   "notes": [
    {
     "h": "What the Laplace transform is",
     "pts": [
      "<b>Before you start</b>: this lecture comes from the older slides of the class Drive, and the finals of 2023/2024 and 2025/2026 do not ask it. Check with your doctors whether this chapter is included this year.",
      "The <b>Laplace transform (LT)</b> is a special type of a wider class of <b>integral transforms</b>, used to simplify the methods of solution of many engineering problems.",
      "Its applications: ODE, PDE, integral equations, evaluation of integrals, and others. In this chapter it is used to solve <b>initial value problems</b> of linear ODEs.",
      "<b>Definition</b>: let f(t) be a function defined on the interval \\(0\\lt t\\lt\\infty\\). Its Laplace transform F(s) is \\[F(s)=L[f(t)]=\\int_0^\\infty e^{-st}f(t)\\,dt\\] provided that this improper integral converges.",
      "The improper integral means a limit: \\[\\int_0^\\infty e^{-st}f(t)\\,dt=\\lim_{b\\to\\infty}\\int_0^be^{-st}f(t)\\,dt\\]",
      "The input is a function of <b>t</b>, the result is a function of <b>s</b>. The variable t disappears in the integral. Small letter for the function, capital letter for its transform: f and F, y and Y."
     ],
     "fig": [
      "la-lap-area"
     ],
     "figAt": {
      "la-lap-area": 4
     },
     "figH": {
      "la-lap-area": "F(s) is an area: move s and watch it"
     }
    },
    {
     "h": "L[1], L[t] and L[e^(at)] from the definition",
     "pts": [
      "<b>(i) f(t) = 1</b>: \\[L[1]=\\int_0^\\infty e^{-st}dt=\\left[\\frac{e^{-st}}{-s}\\right]_0^\\infty\\] \\[=0-\\frac1{-s}=\\frac1s,\\quad s\\gt0\\]",
      "<b>(ii) f(t) = t</b>, by parts: \\[L[t]=\\left[\\frac{te^{-st}}{-s}\\right]_0^\\infty+\\frac1s\\int_0^\\infty e^{-st}dt\\] \\[=0+\\frac1s\\cdot\\frac1s=\\frac1{s^2},\\quad s\\gt0\\]",
      "<b>(iii) f(t) = e<sup>at</sup></b>: \\[L[e^{at}]=\\int_0^\\infty e^{-st}e^{at}dt=\\int_0^\\infty e^{-(s-a)t}dt\\] \\[=\\left[-\\frac{e^{-(s-a)t}}{s-a}\\right]_0^\\infty=\\frac1{s-a},\\quad s\\gt a\\]",
      "The condition on s makes the exponential go to 0 at infinity. For \\(e^{at}\\) the power is \\(-(s-a)t\\), so we need \\(s-a\\gt0\\)."
     ]
    },
    {
     "h": "Table of Laplace transforms of some basic functions",
     "pts": [
      "<b>Learn this table by heart</b>: the choice questions of the older finals come straight from it, and every other method ends at it.",
      "For \\(t^n\\), n = 1, 2, 3, ...: \\(L[t^2]=\\frac{2!}{s^3}=\\frac2{s^3}\\), \\(L[t^3]=\\frac{3!}{s^4}=\\frac6{s^4}\\), \\(L[t^4]=\\frac{24}{s^5}\\). The power of s is one more than the power of t.",
      "cos and cosh have <b>s</b> on top, sin and sinh have <b>ω</b> on top. The circular functions (cos, sin) have <b>+ω²</b>, the hyperbolic ones (cosh, sinh) have <b>−ω²</b>."
     ],
     "table": [
      [
       "f(t)",
       "F(s)"
      ],
      [
       "\\(1\\)",
       "\\(\\frac1s\\)"
      ],
      [
       "\\(t\\)",
       "\\(\\frac1{s^2}\\)"
      ],
      [
       "\\(t^n\\)",
       "\\(\\frac{n!}{s^{n+1}}\\)"
      ],
      [
       "\\(e^{at}\\)",
       "\\(\\frac1{s-a}\\)"
      ],
      [
       "\\(\\cos\\omega t\\)",
       "\\(\\frac s{s^2+\\omega^2}\\)"
      ],
      [
       "\\(\\sin\\omega t\\)",
       "\\(\\frac\\omega{s^2+\\omega^2}\\)"
      ],
      [
       "\\(\\cosh\\omega t\\)",
       "\\(\\frac s{s^2-\\omega^2}\\)"
      ],
      [
       "\\(\\sinh\\omega t\\)",
       "\\(\\frac\\omega{s^2-\\omega^2}\\)"
      ]
     ],
     "fig": [
      "la-lap-table"
     ],
     "figAt": {
      "la-lap-table": 2
     },
     "figH": {
      "la-lap-table": "The table as a matching game"
     }
    },
    {
     "h": "Linearity, and products of sin and cos",
     "pts": [
      "<b>Linearity</b>: if \\(F(s)=L[f(t)]\\), \\(G(s)=L[g(t)]\\) and a, b are constants, then \\[L[af(t)+bg(t)]=aF(s)+bG(s)\\] So work term by term and keep the constants in front. It does not work for a product.",
      "<b>Lecture example</b>: \\[L[3t+2\\cos5t]=3L[t]+2L[\\cos5t]\\] \\[=\\frac3{s^2}+\\frac{2s}{s^2+25}\\]",
      "<b>Section examples</b>: \\[L[3e^{2t}+t+4]=\\frac3{s-2}+\\frac1{s^2}+\\frac4s\\] \\[L[6e^{-2t}+3t^4+2\\sin3t+4\\cos2t]\\] \\[=\\frac6{s+2}+\\frac{72}{s^5}+\\frac6{s^2+9}+\\frac{4s}{s^2+4}\\] Here \\(3\\cdot4!=72\\) and \\(2\\cdot3=6\\).",
      "<b>A square or a product of sin and cos</b> is not in the table. First turn it into a sum with an identity: \\[\\sin^2A=\\tfrac12(1-\\cos2A)\\] \\[\\cos^2A=\\tfrac12(1+\\cos2A)\\] \\[\\sin A\\cos B=\\tfrac12[\\sin(A-B)+\\sin(A+B)]\\]",
      "<b>sin²3t</b> (section): \\(\\frac12-\\frac12\\cos6t\\), so \\[F(s)=\\frac1{2s}-\\frac s{2(s^2+36)}\\]",
      "<b>sin 3t cos 4t</b> (section): \\(\\frac12[\\sin(-t)+\\sin7t]\\), and \\(\\sin(-t)=-\\sin t\\): \\[F(s)=\\frac12\\left[\\frac{-1}{s^2+1}+\\frac7{s^2+49}\\right]\\]",
      "<b>sin³t</b> (section): \\[\\sin t\\cdot\\tfrac12(1-\\cos2t)=\\tfrac34\\sin t-\\tfrac14\\sin3t\\] \\[F(s)=\\frac34\\cdot\\frac1{s^2+1}-\\frac14\\cdot\\frac3{s^2+9}\\]"
     ]
    },
    {
     "h": "LT of the derivatives",
     "pts": [
      "<b>First derivative</b>: let \\(F(s)=L[f(t)]\\), then \\[L[f'(t)]=sF(s)-f(0)\\]",
      "<b>Proof</b>, by parts: \\[L[f']=\\int_0^\\infty e^{-st}f'(t)dt\\] \\[=\\left[e^{-st}f(t)\\right]_0^\\infty+s\\int_0^\\infty e^{-st}f(t)dt\\] \\[=0-f(0)+sF(s)\\] (we need \\(e^{-st}f(t)\\to0\\) as \\(t\\to\\infty\\)).",
      "<b>Second derivative</b> (book): \\[L[f''(t)]=s^2F(s)-sf(0)-f'(0)\\]",
      "<b>Book example, sin²t</b>: \\(f'(t)=2\\sin t\\cos t=\\sin2t\\) and f(0) = 0, so \\[sF(s)-0=\\frac2{s^2+4}\\] \\[F(s)=\\frac2{s(s^2+4)}\\]",
      "A derivative in t becomes a <b>multiplication by s</b>. This is why a differential equation becomes an algebraic equation."
     ]
    },
    {
     "h": "Derivative of the LT: multiplying by t",
     "pts": [
      "Let \\(F(s)=L[f(t)]\\), then \\[L[tf(t)]=-\\frac d{ds}F(s)\\] \\[L[t^nf(t)]=(-1)^n\\frac{d^n}{ds^n}F(s),\\ n=1,2,3,\\dots\\]",
      "<b>Proof</b>: \\[\\frac d{ds}F(s)=\\int_0^\\infty\\frac d{ds}e^{-st}f(t)\\,dt\\] \\[=-\\int_0^\\infty e^{-st}\\,tf(t)\\,dt=-L[tf(t)]\\]",
      "<b>Example (i) t cos 2t</b>: \\[L[\\cos2t]=\\frac s{s^2+4}\\] \\[L[t\\cos2t]=-\\frac{(s^2+4)-s(2s)}{(s^2+4)^2}=\\frac{s^2-4}{(s^2+4)^2}\\]",
      "<b>Example (ii) t²e<sup>−3t</sup></b>: \\[L[e^{-3t}]=\\frac1{s+3}\\] \\[\\frac d{ds}\\to\\frac{-1}{(s+3)^2},\\quad\\frac{d^2}{ds^2}\\to\\frac2{(s+3)^3}\\] \\((-1)^2=1\\), so \\(L[t^2e^{-3t}]=\\frac2{(s+3)^3}\\).",
      "<b>t³e<sup>−2t</sup></b> (section), three derivatives of \\(\\frac1{s+2}\\): \\[-\\frac{d^3}{ds^3}\\left[\\frac1{s+2}\\right]=\\frac6{(s+2)^4}\\]",
      "<b>t²cos 3t</b> (Final 2022/2023): \\[F'=\\frac{9-s^2}{(s^2+9)^2},\\quad F''=\\frac{2s(s^2-27)}{(s^2+9)^3}\\] and \\(L[t^2\\cos3t]=F''\\)."
     ]
    },
    {
     "h": "The first shifting theorem: multiplying by e^(at)",
     "pts": [
      "Let \\(F(s)=L[f(t)]\\), then \\[L[e^{at}f(t)]=F(s-a)\\] Find the transform without the exponential, then replace <b>every</b> s by \\(s-a\\).",
      "The sign turns around: \\(e^{2t}\\) gives \\(s-2\\), and \\(e^{-3t}\\) gives \\(s+3\\).",
      "<b>Lecture examples</b>: \\[L[t^2]=\\frac2{s^3}\\Rightarrow L[t^2e^{-3t}]=\\frac2{(s+3)^3}\\] \\[L[\\cos3t]=\\frac s{s^2+9}\\] \\[\\Rightarrow L[e^{2t}\\cos3t]=\\frac{s-2}{(s-2)^2+9}\\]",
      "<b>Both rules together, te<sup>−t</sup>cos 3t</b>: first multiply by t, then shift by −1. \\[L[t\\cos3t]=\\frac{s^2-9}{(s^2+9)^2}\\] \\[L[te^{-t}\\cos3t]=\\frac{(s+1)^2-9}{[(s+1)^2+9]^2}\\]",
      "<b>Section examples</b>: \\[L[e^{2t}\\cos4t]=\\frac{s-2}{(s-2)^2+16}\\] \\[L[t^3e^{-2t}]=\\frac6{(s+2)^4}\\] \\[L[e^{-t}(t+1)^2]=\\frac2{(s+1)^3}+\\frac2{(s+1)^2}+\\frac1{s+1}\\] For the last one expand first: \\((t+1)^2=t^2+2t+1\\).",
      "<b>e<sup>t</sup>cos²4t</b> (left as an exercise in the section): \\(\\cos^24t=\\frac12+\\frac12\\cos8t\\), then shift by 1: \\[\\frac1{2(s-1)}+\\frac{s-1}{2[(s-1)^2+64]}\\]"
     ],
     "fig": [
      "la-lap-shift"
     ],
     "figAt": {
      "la-lap-shift": 1
     },
     "figH": {
      "la-lap-shift": "Multiply by e^(at): the whole graph slides"
     }
    },
    {
     "h": "The inverse Laplace transform",
     "pts": [
      "<b>Definition</b>: a function f(t) is said to be the inverse LT of another function F(s) if \\(L[f(t)]=F(s)\\), and we write \\[L^{-1}[F(s)]=f(t)\\]",
      "It is a <b>linear operator</b>: \\[L^{-1}[aF(s)+bG(s)]=aL^{-1}[F(s)]+bL^{-1}[G(s)]\\]",
      "<b>Method 1</b>: use the definition and the basic theorems, that is read the table from right to left. Fix the constant on top so that it matches.",
      "<b>Lecture example 1</b>: \\[L^{-1}\\left[\\frac1{s+2}\\right]=e^{-2t}\\] For \\(\\frac1{s(s+2)}\\), dividing F(s) by s is the same as integrating f from 0 to t: \\[L^{-1}\\left[\\frac1{s(s+2)}\\right]=\\int_0^te^{-2\\tau}d\\tau\\] \\[=\\tfrac12(1-e^{-2t})\\]",
      "<b>Section examples</b>: \\[L^{-1}\\left[\\frac3s+\\frac4{s+2}\\right]=3+4e^{-2t}\\] \\[L^{-1}\\left[\\frac1{s^2+16}\\right]=\\frac14\\sin4t\\] \\[L^{-1}\\left[\\frac{s-3}{s^2+36}\\right]=\\cos6t-\\frac12\\sin6t\\] \\[L^{-1}\\left[\\frac6{s^4}\\right]=t^3\\]",
      "In the second one the table needs 4 on top, so we write \\(\\frac14\\cdot\\frac4{s^2+16}\\). In the third, \\(3=\\frac12\\cdot6\\)."
     ],
     "table": [
      [
       "F(s)",
       "Inverse transform"
      ],
      [
       "\\(\\frac cs\\)",
       "\\(c\\)"
      ],
      [
       "\\(\\frac c{s-a}\\)",
       "\\(ce^{at}\\)"
      ],
      [
       "\\(\\frac\\omega{s^2+\\omega^2}\\)",
       "\\(\\sin\\omega t\\)"
      ],
      [
       "\\(\\frac s{s^2+\\omega^2}\\)",
       "\\(\\cos\\omega t\\)"
      ],
      [
       "\\(\\frac c{s^n}\\)",
       "\\(\\frac c{(n-1)!}t^{n-1}\\)"
      ]
     ]
    },
    {
     "h": "Inverse by completing the square",
     "pts": [
      "<b>Lecture example 2 (1)</b>: \\(L^{-1}\\left[\\frac1{s^2}\\right]=t\\), and s became s + 2, so \\[L^{-1}\\left[\\frac1{(s+2)^2}\\right]=te^{-2t}\\]",
      "<b>Steps for a quadratic that has no real factors</b>: (1) complete the square, \\((s-a)^2+\\omega^2\\). (2) Write the top with \\((s-a)\\) and a rest. (3) Give the sine its ω on top. (4) Multiply by \\(e^{at}\\).",
      "<b>Lecture example 2 (2)</b> (Final 2021/2022): \\[s^2-4s+20=(s-2)^2+16\\] \\[\\frac s{(s-2)^2+16}=\\frac{(s-2)+2}{(s-2)^2+16}\\] \\[L^{-1}=e^{2t}\\left(\\cos4t+\\tfrac12\\sin4t\\right)\\] because \\(2=\\frac12\\cdot4\\).",
      "<b>Section</b>: \\[\\frac s{(s-3)^2+64}\\ \\to\\ e^{3t}\\left(\\cos8t+\\tfrac38\\sin8t\\right)\\] \\[\\frac{s+6}{(s+4)^2+49}\\ \\to\\ e^{-4t}\\left(\\cos7t+\\tfrac27\\sin7t\\right)\\] In the second, \\(s+6=(s+4)+2\\).",
      "<b>Section</b>: \\(\\frac{s+8}{s^2+6s+34}\\). \\[s^2+6s+34=(s+3)^2+25\\] \\[s+8=(s+3)+5\\] \\[L^{-1}=e^{-3t}(\\cos5t+\\sin5t)\\] The 5 on top is already the ω of the sine, so its coefficient is 1. (The notebook photo writes 5 sin 5t; that is wrong ‡.)"
     ],
     "fig": [
      "la-lap-square"
     ],
     "figAt": {
      "la-lap-square": 1
     },
     "figH": {
      "la-lap-square": "Completing the square, line by line"
     }
    },
    {
     "h": "Inverse by partial fractions (book)",
     "pts": [
      "<b>Method 2</b>: factor the denominator, split into simple fractions, find the constants, then use the table.",
      "<b>(1) Different linear factors</b>: \\[\\frac{s+1}{s^3+s^2-6s}=\\frac{s+1}{s(s+3)(s-2)}\\] \\[=\\frac{-1/6}s+\\frac{-2/15}{s+3}+\\frac{3/10}{s-2}\\] \\[L^{-1}=-\\frac16-\\frac2{15}e^{-3t}+\\frac3{10}e^{2t}\\]",
      "A constant here comes quickly by covering its factor and putting in the root ‡. For s = 0: \\(\\frac{0+1}{(3)(-2)}=-\\frac16\\). For s = −3: \\(\\frac{-2}{(-3)(-5)}=-\\frac2{15}\\). For s = 2: \\(\\frac3{2\\cdot5}=\\frac3{10}\\).",
      "<b>(2) A repeated factor</b> needs one fraction for each power: \\[\\frac{s+2}{s(s-1)^2}=\\frac As+\\frac B{s-1}+\\frac C{(s-1)^2}\\] \\[=\\frac2s-\\frac2{s-1}+\\frac3{(s-1)^2}\\] \\[L^{-1}=2-2e^t+3te^t\\] (The end of this line is cut off in the book ‡.)",
      "<b>(3) A quadratic factor</b> gets Bs + C on top: \\[\\frac s{(s-1)(s^2+1)}=\\frac{\\frac12}{s-1}+\\frac{-\\frac12s+\\frac12}{s^2+1}\\] \\[L^{-1}=\\tfrac12e^t-\\tfrac12\\cos t+\\tfrac12\\sin t\\]"
     ],
     "fig": [
      "la-lap-partial"
     ],
     "figAt": {
      "la-lap-partial": 2
     },
     "figH": {
      "la-lap-partial": "Cover a factor, get its constant"
     }
    },
    {
     "h": "Solving initial value problems with LT (book)",
     "pts": [
      "The book's diagram: the problem in t-space → apply LT → an algebraic (subsidiary) problem in s → solve it → apply the inverse LT → the solution in t-space.",
      "<b>The four steps</b>: (1) Assume that the LT of y(t) is Y(s). (2) Apply LT to both sides of the DE, using the initial conditions, to get an algebraic equation in Y(s). (3) Solve it for Y(s). (4) Apply the inverse LT to get y(t).",
      "<b>Example 1</b>: \\(y'+2y=0\\), y(0) = 1. \\[sY-1+2Y=0\\] \\[Y=\\frac1{s+2}\\ \\Rightarrow\\ y=e^{-2t}\\]",
      "<b>Example 2</b>: \\(y'-4y=1\\), y(0) = 1. \\[sY-1-4Y=\\frac1s\\] \\[Y=\\frac1{s-4}+\\frac1{s(s-4)}\\] \\[\\frac1{s(s-4)}=\\frac14\\left(\\frac1{s-4}-\\frac1s\\right)\\] \\[y=\\frac54e^{4t}-\\frac14\\]",
      "<b>Check your answer</b> ‡: put t = 0 in the result. Here \\(\\frac54-\\frac14=1=y(0)\\)."
     ],
     "fig": [
      "la-lap-trip"
     ],
     "figAt": {
      "la-lap-trip": 1
     },
     "figH": {
      "la-lap-trip": "The round trip: t world, s world, and back"
     }
    },
    {
     "h": "Second order initial value problems (book)",
     "pts": [
      "<b>Example 3</b>: \\(y''+4y=e^{-t}\\), y(0) = 2, y'(0) = 1. (The book prints only the solution; the problem is read from its first lines ‡.) \\[s^2Y-2s-1+4Y=\\frac1{s+1}\\] \\[Y=\\frac{2s^2+3s+2}{(s+1)(s^2+4)}\\] \\[=\\frac1{5(s+1)}+\\frac{9s+6}{5(s^2+4)}\\] \\[y=\\tfrac15e^{-t}+\\tfrac95\\cos2t+\\tfrac35\\sin2t\\]",
      "<b>Example 4</b>: \\(y''+4y'+3y=e^t\\), y(0) = 0, y'(0) = 2. \\[s^2Y-2+4sY+3Y=\\frac1{s-1}\\] \\[Y=\\frac{2s-1}{(s-1)(s+1)(s+3)}\\] \\[y=\\tfrac18e^t+\\tfrac34e^{-t}-\\tfrac78e^{-3t}\\]",
      "<b>Example 5</b>: \\(y''+4y'+3y=0\\), y(0) = 3, y'(0) = 1. \\[(s^2+4s+3)Y-3s-13=0\\] \\[Y=\\frac{3s+13}{(s+1)(s+3)}=\\frac5{s+1}-\\frac2{s+3}\\] \\[y=5e^{-t}-2e^{-3t}\\] The 13 is \\(y'(0)+4y(0)=1+12\\).",
      "<b>Example 6</b>: \\(y''-5y'+6y=e^{-t}\\), y(0) = 0, y'(0) = 2. \\[(s^2-5s+6)Y-2=\\frac1{s+1}\\] \\[Y=\\frac2{(s-2)(s-3)}+\\frac1{(s+1)(s-2)(s-3)}\\] \\[y=\\tfrac94e^{3t}-\\tfrac73e^{2t}+\\tfrac1{12}e^{-t}\\]"
     ],
     "fig": [
      "la-lap-start"
     ],
     "figAt": {
      "la-lap-start": 3
     },
     "figH": {
      "la-lap-start": "Does the answer start where the question says?"
     }
    },
    {
     "h": "Systems of differential equations (book)",
     "pts": [
      "Mechanical and electrical systems with several components lead to <b>systems</b> of DEs. Apply LT to every equation; you get algebraic equations in X(s) and Y(s), solve them together.",
      "<b>Example 7</b>: \\(x''-2x'+3y'+2y=4\\), \\(2y'-x'+3y=0\\), with x(0) = x'(0) = y(0) = 0. \\[s^2X-2sX+3sY+2Y=\\frac4s\\] \\[2sY-sX+3Y=0\\] The book prints −X(s) in the second line; the transform of −x' is −sX(s), and its later lines agree with that ‡.",
      "From the second equation \\(X=\\frac{(2s+3)Y}s\\). Put it in the first: \\[Y=\\frac2{s(s+2)(s-1)}\\] \\[X=\\frac{4s+6}{s^2(s+2)(s-1)}\\]",
      "By partial fractions: \\[x=-\\tfrac72-3t+\\tfrac16e^{-2t}+\\tfrac{10}3e^t\\] \\[y=-1+\\tfrac13e^{-2t}+\\tfrac23e^t\\]"
     ]
    },
    {
     "h": "Book exercises with answers",
     "pts": [
      "The book prints no answers. The answers below are ours, and each one was checked ‡. Do each one yourself first.",
      "Number 15, \\(L^{-1}\\left[\\frac{s^2}{(s+1)^3}\\right]\\) (the book prints (s + 1)3, the 3 is a power): write \\(s=(s+1)-1\\), so \\(s^2=(s+1)^2-2(s+1)+1\\): \\[\\frac1{s+1}-\\frac2{(s+1)^2}+\\frac1{(s+1)^3}\\] \\[f(t)=e^{-t}\\left(1-2t+\\tfrac12t^2\\right)\\]",
      "Number 17, first shifting: (i) \\(e^t(\\cos2t-3\\sin5t)\\): \\[\\frac{s-1}{(s-1)^2+4}-\\frac{15}{(s-1)^2+25}\\] (ii) \\(e^{-2t}\\cos4t\\): \\[\\frac{s+2}{(s+2)^2+16}\\]",
      "Number 18, \\(y''-6y'+9y=t^2e^{3t}\\), y(0) = 2, y'(0) = 17: \\[(s-3)^2Y=2s+5+\\frac2{(s-3)^3}\\] \\[Y=\\frac2{s-3}+\\frac{11}{(s-3)^2}+\\frac2{(s-3)^5}\\] \\[y=e^{3t}\\left(2+11t+\\tfrac1{12}t^4\\right)\\]",
      "Number 19, \\(x''+10x-4y=0\\), \\(-4x+y''+4y=0\\), x(0) = y(0) = 0, x'(0) = 1, y'(0) = −1: \\[x=\\tfrac{\\sqrt3}5\\sin2\\sqrt3t-\\tfrac{\\sqrt2}{10}\\sin\\sqrt2t\\] \\[y=-\\tfrac{\\sqrt3}{10}\\sin2\\sqrt3t-\\tfrac{\\sqrt2}5\\sin\\sqrt2t\\]",
      "Number 20, \\(y'-3y=13\\sin2t\\), y(0) = 6: \\[Y=\\frac6{s-3}+\\frac{26}{(s-3)(s^2+4)}\\] \\[y=8e^{3t}-2\\cos2t-3\\sin2t\\]",
      "Number 21, \\(y'''+2y''-y'-2y=\\sin3t\\), y(0) = y'(0) = 0, y''(0) = 1. The left side is \\((s-1)(s+1)(s+2)Y-1\\): \\[y=\\tfrac{13}{60}e^t-\\tfrac{13}{20}e^{-t}+\\tfrac{16}{39}e^{-2t}\\] \\[+\\tfrac3{130}\\cos3t-\\tfrac1{65}\\sin3t\\]"
     ],
     "table": [
      [
       "Exercise",
       "Laplace transform"
      ],
      [
       "1. \\(2\\sinh t-4\\)",
       "\\(\\frac2{s^2-1}-\\frac4s\\)"
      ],
      [
       "2. \\(t^2-3t+5\\)",
       "\\(\\frac2{s^3}-\\frac3{s^2}+\\frac5s\\)"
      ],
      [
       "3. \\(4t\\sin2t\\)",
       "\\(\\frac{16s}{(s^2+4)^2}\\)"
      ],
      [
       "4. \\(t-\\cos5t\\)",
       "\\(\\frac1{s^2}-\\frac s{s^2+25}\\)"
      ],
      [
       "5. \\((t+4)^2\\)",
       "\\(\\frac2{s^3}+\\frac8{s^2}+\\frac{16}s\\)"
      ],
      [
       "6. \\(3e^{-t}+\\sin6t\\)",
       "\\(\\frac3{s+1}+\\frac6{s^2+36}\\)"
      ],
      [
       "7. \\(t^3-3t+\\cos4t\\)",
       "\\(\\frac6{s^4}-\\frac3{s^2}+\\frac s{s^2+16}\\)"
      ],
      [
       "8. \\(-3\\cos2t+5\\sin4t\\)",
       "\\(\\frac{20}{s^2+16}-\\frac{3s}{s^2+4}\\)"
      ],
      [
       "9. \\(te^{4t}\\)",
       "\\(\\frac1{(s-4)^2}\\)"
      ],
      [
       "10. \\(t^2e^{-2t}\\)",
       "\\(\\frac2{(s+2)^3}\\)"
      ],
      [
       "11. \\(e^t\\cos t\\)",
       "\\(\\frac{s-1}{(s-1)^2+1}\\)"
      ],
      [
       "12. \\(t(t-2)e^{3t}\\)",
       "\\(\\frac2{(s-3)^3}-\\frac2{(s-3)^2}\\)"
      ],
      [
       "13. \\(t^3-\\sinh2t\\)",
       "\\(\\frac6{s^4}-\\frac2{s^2-4}\\)"
      ],
      [
       "14. \\(e^{-2t}+4e^t\\)",
       "\\(\\frac1{s+2}+\\frac4{s-1}\\)"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Definition of the Laplace transform",
     "\\(F(s)=L[f(t)]=\\int_0^\\infty e^{-st}f(t)\\,dt\\), provided that this improper integral converges."
    ],
    [
     "\\(L[1]\\)",
     "\\(\\frac1s\\), for s > 0"
    ],
    [
     "\\(L[t]\\) and \\(L[t^n]\\)",
     "\\(\\frac1{s^2}\\) and \\(\\frac{n!}{s^{n+1}}\\)"
    ],
    [
     "\\(L[e^{at}]\\)",
     "\\(\\frac1{s-a}\\), for s > a"
    ],
    [
     "\\(L[\\cos\\omega t]\\)",
     "\\(\\frac s{s^2+\\omega^2}\\)"
    ],
    [
     "\\(L[\\sin\\omega t]\\)",
     "\\(\\frac\\omega{s^2+\\omega^2}\\)"
    ],
    [
     "\\(L[\\cosh\\omega t]\\)",
     "\\(\\frac s{s^2-\\omega^2}\\)"
    ],
    [
     "\\(L[\\sinh\\omega t]\\)",
     "\\(\\frac\\omega{s^2-\\omega^2}\\)"
    ],
    [
     "Linearity of the LT",
     "\\(L[af(t)+bg(t)]=aF(s)+bG(s)\\)"
    ],
    [
     "LT of the first derivative",
     "\\(L[f'(t)]=sF(s)-f(0)\\)"
    ],
    [
     "LT of the second derivative",
     "\\(L[f''(t)]=s^2F(s)-sf(0)-f'(0)\\)"
    ],
    [
     "Derivative of the LT",
     "\\(L[tf(t)]=-\\frac d{ds}F(s)\\)"
    ],
    [
     "\\(L[t^nf(t)]\\)",
     "\\((-1)^n\\frac{d^n}{ds^n}F(s)\\), n = 1, 2, 3, ..."
    ],
    [
     "First shifting theorem",
     "\\(L[e^{at}f(t)]=F(s-a)\\)"
    ],
    [
     "Definition of the inverse LT",
     "f(t) is the inverse LT of F(s) if \\(L[f(t)]=F(s)\\); we write \\(L^{-1}[F(s)]=f(t)\\)."
    ],
    [
     "\\(L^{-1}\\left[\\frac c{s^n}\\right]\\)",
     "\\(\\frac c{(n-1)!}t^{n-1}\\)"
    ],
    [
     "\\(L^{-1}\\left[\\frac{F(s)}s\\right]\\)",
     "\\(\\int_0^tf(\\tau)\\,d\\tau\\)"
    ],
    [
     "\\(\\sin^2A\\), \\(\\cos^2A\\) and \\(\\sin A\\cos B\\)",
     "\\(\\frac12(1-\\cos2A)\\), \\(\\frac12(1+\\cos2A)\\) and \\(\\frac12[\\sin(A-B)+\\sin(A+B)]\\)"
    ],
    [
     "Four steps for an initial value problem",
     "(1) Let the LT of y(t) be Y(s). (2) Apply LT to both sides with the initial conditions. (3) Solve the algebraic equation for Y(s). (4) Apply the inverse LT to get y(t)."
    ],
    [
     "When do we complete the square?",
     "When the denominator is a quadratic without real factors: \\(s^2-4s+20=(s-2)^2+16\\)."
    ]
   ],
   "qa": [
    [
     "Find the Laplace transform of (i) \\(t^2e^{-3t}\\), (ii) \\(e^{2t}\\cos3t\\), (iii) \\(te^{-t}\\cos3t\\).",
     "(i) \\(L[t^2]=\\frac2{s^3}\\), and shifting by −3 replaces s with s + 3: \\(\\frac2{(s+3)^3}\\). (ii) \\(L[\\cos3t]=\\frac s{s^2+9}\\), so \\(L[e^{2t}\\cos3t]=\\frac{s-2}{(s-2)^2+9}\\). (iii) First multiply by t: \\[L[t\\cos3t]=-\\frac d{ds}\\left[\\frac s{s^2+9}\\right]=\\frac{s^2-9}{(s^2+9)^2}\\] Then replace s with s + 1: \\[L[te^{-t}\\cos3t]=\\frac{(s+1)^2-9}{[(s+1)^2+9]^2}\\]",
     "Lecture example"
    ],
    [
     "Find the inverse Laplace transform of (1) \\(\\frac1{s+2}\\) and (2) \\(\\frac1{s(s+2)}\\).",
     "(1) From the table \\(L^{-1}\\left[\\frac1{s+2}\\right]=e^{-2t}\\). (2) Dividing by s means integrating from 0 to t: \\[\\int_0^te^{-2\\tau}d\\tau=\\frac12(1-e^{-2t})\\] Partial fractions give the same: \\(\\frac1{s(s+2)}=\\frac12\\left(\\frac1s-\\frac1{s+2}\\right)\\).",
     "Lecture example"
    ],
    [
     "Prove that \\(L[f'(t)]=sF(s)-f(0)\\).",
     "Start from the definition and integrate by parts with \\(u=e^{-st}\\) and \\(dv=f'(t)dt\\): \\[L[f']=\\left[e^{-st}f(t)\\right]_0^\\infty+s\\int_0^\\infty e^{-st}f(t)dt\\] At infinity \\(e^{-st}f(t)\\) goes to 0, and at 0 it is f(0). The last integral is F(s). So \\(L[f'(t)]=sF(s)-f(0)\\).",
     "Lecture proof"
    ],
    [
     "Prove that \\(L[tf(t)]=-\\frac d{ds}F(s)\\), and use it for \\(t\\sin3t\\).",
     "\\[\\frac d{ds}F(s)=\\int_0^\\infty\\frac d{ds}\\left(e^{-st}\\right)f(t)dt\\] \\[=-\\int_0^\\infty e^{-st}tf(t)dt=-L[tf(t)]\\] so \\(L[tf(t)]=-\\frac d{ds}F(s)\\). For \\(t\\sin3t\\): \\(F(s)=\\frac3{s^2+9}\\), \\(F'(s)=\\frac{-6s}{(s^2+9)^2}\\), so \\[L[t\\sin3t]=\\frac{6s}{(s^2+9)^2}\\]"
    ],
    [
     "Solve \\(y''+4y'+3y=0\\), y(0) = 3, y'(0) = 1, with the Laplace transform.",
     "Let L[y] = Y(s). Transform both sides: \\[s^2Y-3s-1+4(sY-3)+3Y=0\\] \\[(s^2+4s+3)Y=3s+13\\] \\[Y=\\frac{3s+13}{(s+1)(s+3)}=\\frac5{s+1}-\\frac2{s+3}\\] So \\(y=5e^{-t}-2e^{-3t}\\). Check: y(0) = 5 − 2 = 3 and y'(0) = −5 + 6 = 1.",
     "Book example 5"
    ],
    [
     "Solve \\(y'-4y=1\\), y(0) = 1, with the Laplace transform.",
     "\\[sY-1-4Y=\\frac1s\\] \\[Y=\\frac1{s-4}+\\frac1{s(s-4)}\\] The inverse of the first part is \\(e^{4t}\\), and \\(\\frac1{s(s-4)}=\\frac14\\left(\\frac1{s-4}-\\frac1s\\right)\\) gives \\(\\frac14e^{4t}-\\frac14\\). So \\[y=\\frac54e^{4t}-\\frac14\\]",
     "Book example 2"
    ],
    [
     "Find \\(L[\\sin^23t]\\) and \\(L[\\sin3t\\cos4t]\\).",
     "Use identities first. \\(\\sin^23t=\\frac12-\\frac12\\cos6t\\), so \\[L[\\sin^23t]=\\frac1{2s}-\\frac s{2(s^2+36)}\\] \\(\\sin3t\\cos4t=\\frac12[\\sin(-t)+\\sin7t]\\), so \\[L[\\sin3t\\cos4t]=\\frac12\\left[\\frac7{s^2+49}-\\frac1{s^2+1}\\right]\\]",
     "Lecture: section example"
    ],
    [
     "Find \\(L^{-1}\\left[\\frac{s+8}{s^2+6s+34}\\right]\\).",
     "Complete the square: \\(s^2+6s+34=(s+3)^2+25\\). Write the top as \\((s+3)+5\\): \\[\\frac{s+3}{(s+3)^2+25}+\\frac5{(s+3)^2+25}\\] The first part gives \\(e^{-3t}\\cos5t\\), the second \\(e^{-3t}\\sin5t\\) because 5 is already ω. The answer is \\(e^{-3t}(\\cos5t+\\sin5t)\\).",
     "Lecture: section example"
    ]
   ],
   "quiz": [
    {
     "q": "\\(L[\\cosh3t]\\) is",
     "o": [
      [
       "\\(\\frac s{s^2+9}\\)",
       "This is the transform of cos 3t; the hyperbolic function has a minus sign."
      ],
      [
       "\\(\\frac s{s^2-9}\\)",
       "Correct. From the table, cosh has s on top and the minus sign below."
      ],
      [
       "\\(\\frac3{s^2-9}\\)",
       "This is the transform of sinh 3t, which has ω on top and not s."
      ],
      [
       "\\(\\frac3{s^2+9}\\)",
       "This is the transform of sin 3t: both the top and the sign are different here."
      ]
     ],
     "a": 1
    },
    {
     "q": "Find the Laplace transform of \\(e^{2t}\\cos3t\\).",
     "o": [
      [
       "\\(\\frac s{(s-2)^2+9}\\)",
       "The s on top was not shifted; every s in F(s) must become s − 2."
      ],
      [
       "\\(\\frac{s+2}{(s+2)^2+9}\\)",
       "The sign is reversed: this is the transform of \\(e^{-2t}\\cos3t\\)."
      ],
      [
       "\\(\\frac1{s-2}\\cdot\\frac s{s^2+9}\\)",
       "The two transforms were multiplied, but the transform of a product is not the product of transforms."
      ],
      [
       "\\(\\frac{s-2}{(s-2)^2+9}\\)",
       "Correct. Take \\(\\frac s{s^2+9}\\) and replace every s with s − 2."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "Find the Laplace transform of \\(te^{-t}\\cos3t\\).",
     "o": [
      [
       "\\(\\frac{(s+1)^2-9}{[(s+1)^2+9]^2}\\)",
       "Correct. \\(L[t\\cos3t]=\\frac{s^2-9}{(s^2+9)^2}\\), and then s is replaced with s + 1."
      ],
      [
       "\\(\\frac{s^2-9}{(s^2+9)^2}\\)",
       "This is only the transform of t cos 3t; the shift for the exponential is missing."
      ],
      [
       "\\(\\frac{(s-1)^2-9}{[(s-1)^2+9]^2}\\)",
       "The shift goes the wrong way: this belongs to \\(te^{t}\\cos3t\\)."
      ],
      [
       "\\(\\frac{9-(s+1)^2}{[(s+1)^2+9]^2}\\)",
       "The minus sign of the rule for multiplying by t was forgotten."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Find the inverse Laplace transform of \\(\\frac1{s(s+2)}\\).",
     "o": [
      [
       "\\(1-e^{-2t}\\)",
       "The factor one half is lost: integrating \\(e^{-2\\tau}\\) divides by 2."
      ],
      [
       "\\(\\frac12(1+e^{-2t})\\)",
       "The sign is wrong: at t = 0 the integral from 0 to 0 must be 0, and this gives 1."
      ],
      [
       "\\(\\frac12(1-e^{-2t})\\)",
       "Correct. It is the integral of \\(e^{-2\\tau}\\) from 0 to t, or partial fractions."
      ],
      [
       "\\(te^{-2t}\\)",
       "This is the inverse of \\(\\frac1{(s+2)^2}\\), which has a repeated factor."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "Find the Laplace transform of \\(4t\\sin2t\\).",
     "o": [
      [
       "\\(\\frac{-16s}{(s^2+4)^2}\\)",
       "The rule has a minus sign in front of the derivative, and it was forgotten."
      ],
      [
       "\\(\\frac{8}{s^2(s^2+4)}\\)",
       "The transforms of 4t and sin 2t were multiplied, which is not allowed."
      ],
      [
       "\\(\\frac{4s}{(s^2+4)^2}\\)",
       "This is the transform of t sin 2t only; the constant 4 is missing."
      ],
      [
       "\\(\\frac{16s}{(s^2+4)^2}\\)",
       "Correct. The derivative of \\(\\frac2{s^2+4}\\) is \\(\\frac{-4s}{(s^2+4)^2}\\); then the minus sign and the factor 4."
      ]
     ],
     "a": 3,
     "src": "Book exercise 3"
    },
    {
     "q": "Find the Laplace transform of \\((t+4)^2\\).",
     "o": [
      [
       "\\(\\frac2{s^3}+\\frac{16}s\\)",
       "The middle term 8t of the expansion was forgotten."
      ],
      [
       "\\(\\frac2{s^3}+\\frac8{s^2}+\\frac{16}s\\)",
       "Correct. Expand first: \\(t^2+8t+16\\), then transform each term."
      ],
      [
       "\\(\\left(\\frac1{s^2}+\\frac4s\\right)^2\\)",
       "The transform was squared; the transform of a square is not the square of the transform."
      ],
      [
       "\\(\\frac1{s^3}+\\frac8{s^2}+\\frac{16}s\\)",
       "The factorial is missing: the transform of t² has 2! = 2 on top."
      ]
     ],
     "a": 1,
     "src": "Book exercise 5"
    },
    {
     "q": "Find the Laplace transform of \\(e^{-2t}+4e^t\\).",
     "o": [
      [
       "\\(\\frac1{s-2}+\\frac4{s+1}\\)",
       "Both signs are reversed: \\(e^{at}\\) gives s − a below."
      ],
      [
       "\\(\\frac1{s+2}+\\frac1{s-4}\\)",
       "The constant 4 was put into the exponent; it only multiplies the term."
      ],
      [
       "\\(\\frac1{s+2}+\\frac4{s-1}\\)",
       "Correct. In the first a = −2, in the second a = 1 with the constant 4 in front."
      ],
      [
       "\\(\\frac5{(s+2)(s-1)}\\)",
       "The two fractions were joined wrongly; the sum has a top that contains s."
      ]
     ],
     "a": 2,
     "src": "Book exercise 14"
    },
    {
     "q": "For \\(y'+2y=0\\), y(0) = 1, what is Y(s)?",
     "o": [
      [
       "\\(\\frac1{s+2}\\)",
       "Correct. \\(sY-1+2Y=0\\) gives (s + 2)Y = 1, and then y is an exponential."
      ],
      [
       "\\(\\frac{-1}{s+2}\\)",
       "The initial value moved to the other side without changing its sign."
      ],
      [
       "\\(\\frac1{s-2}\\)",
       "The sign of 2 was changed: the term 2Y stays positive next to sY."
      ],
      [
       "\\(0\\)",
       "The initial value was left out of L[y'] = sY − y(0), so all of Y vanished."
      ]
     ],
     "a": 0,
     "src": "Book example 1"
    },
    {
     "q": "What is \\(L[t^4]\\)?",
     "o": [
      [
       "\\(\\frac{24}{s^4}\\)",
       "The power of s must be one more than the power of t, so 5."
      ],
      [
       "\\(\\frac{24}{s^5}\\)",
       "Correct. The rule gives 4! = 24 on top and the power 4 + 1 = 5 below."
      ],
      [
       "\\(\\frac4{s^5}\\)",
       "The top must be the factorial 4! = 24, not the power 4 itself."
      ],
      [
       "\\(\\frac{120}{s^5}\\)",
       "This uses 5! on top; the factorial belongs to the power of t, which is 4."
      ]
     ],
     "a": 1
    },
    {
     "q": "If \\(L[f(t)]=F(s)\\), f(0) = 2 and f'(0) = 5, then \\(L[f''(t)]\\) is",
     "o": [
      [
       "\\(s^2F(s)-5s-2\\)",
       "The two initial values were exchanged: s multiplies f(0), not f'(0)."
      ],
      [
       "\\(s^2F(s)+2s+5\\)",
       "Both signs are wrong: the initial values are subtracted in the rule."
      ],
      [
       "\\(sF(s)-2\\)",
       "This is the transform of the first derivative and not of the second one."
      ],
      [
       "\\(s^2F(s)-2s-5\\)",
       "Correct. In the rule f(0) is multiplied by s and f'(0) stands alone."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is \\(L^{-1}\\left[\\frac{10}{s^2+25}\\right]\\)?",
     "o": [
      [
       "\\(2\\sin5t\\)",
       "Correct. ω = 5 and \\(10=2\\cdot5\\), so the constant 2 stays in front."
      ],
      [
       "\\(10\\sin5t\\)",
       "The 5 that the sine needs on top was not taken out of the 10."
      ],
      [
       "\\(2\\cos5t\\)",
       "The cosine needs s on top, but here the top is only a number."
      ],
      [
       "\\(\\frac25\\sin5t\\)",
       "10 was divided by 25 instead of by ω = 5."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is \\(L^{-1}\\left[\\frac{s-3}{s^2-6s+13}\\right]\\)?",
     "o": [
      [
       "\\(e^{-3t}\\cos2t\\)",
       "The sign of the shift is reversed: s − 3 comes from \\(e^{3t}\\)."
      ],
      [
       "\\(e^{3t}\\cos4t\\)",
       "The number 4 is ω squared, so the angle is 2t and not 4t."
      ],
      [
       "\\(e^{3t}\\cos2t\\)",
       "Correct. The denominator is \\((s-3)^2+4\\) and the top is exactly s − 3."
      ],
      [
       "\\(e^{3t}\\left(\\cos2t-\\frac32\\sin2t\\right)\\)",
       "The −3 was counted twice: it is already used inside s − 3."
      ]
     ],
     "a": 2
    },
    {
     "q": "\\(L[\\sin^22t]\\) equals",
     "o": [
      [
       "\\(\\frac4{(s^2+4)^2}\\)",
       "This is the square of the transform of sin 2t, and that is not the transform of the square."
      ],
      [
       "\\(\\frac1{2s}+\\frac s{2(s^2+16)}\\)",
       "The plus sign belongs to the square of the cosine, not of the sine."
      ],
      [
       "\\(\\frac1{2s}-\\frac s{2(s^2+4)}\\)",
       "The angle must be doubled: 2A = 4t, so ω² is 16 and not 4."
      ],
      [
       "\\(\\frac1{2s}-\\frac s{2(s^2+16)}\\)",
       "Correct. \\(\\sin^22t=\\frac12-\\frac12\\cos4t\\), and each term is in the table."
      ]
     ],
     "a": 3
    },
    {
     "q": "True or False: \\(L[f(t)g(t)]=F(s)\\,G(s)\\) for all functions f and g.",
     "o": [
      [
       "True",
       "Linearity is only about sums and constants; a product of functions does not split."
      ],
      [
       "False",
       "Correct. For f = g = t the left side is \\(\\frac2{s^3}\\) but the product is \\(\\frac1{s^4}\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "\\(L[e^{at}]=\\frac1{s-a}\\) holds only for",
     "o": [
      [
       "s > 0 for every value of a",
       "For a = 3 and s = 1 the integrand is \\(e^{2t}\\), and its integral diverges."
      ],
      [
       "s > a",
       "Correct. The power −(s − a)t must go to minus infinity, so s − a must be positive."
      ],
      [
       "s &lt; a",
       "Then the exponential grows without limit and the integral does not converge."
      ],
      [
       "s = a",
       "Then the integrand is 1, the integral is infinite, and the fraction has a zero below."
      ]
     ],
     "a": 1
    },
    {
     "q": "The Laplace transform of \\(\\cos wt\\) is",
     "o": [
      [
       "\\(\\frac{s}{s^2+w^2}\\)",
       "Correct. From the table: \\(L[\\cos wt]=\\frac{s}{s^2+w^2}\\). (L9, Table of Laplace transforms)"
      ],
      [
       "\\(\\frac{w}{s^2+w^2}\\)",
       "This is the transform of sin wt: w in the numerator belongs to the sine."
      ],
      [
       "1",
       "A transform of cos wt must depend on s and w; 1 is not in the table."
      ],
      [
       "\\(t\\)",
       "t is the variable that disappears in the integral; the answer is a function of s."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "The inverse Laplace transform of \\(\\frac1{s^2}\\) is",
     "o": [
      [
       "1",
       "\\(L[1]=\\frac1s\\), with s to the first power, so 1 belongs to \\(\\frac1s\\) and not to \\(\\frac1{s^2}\\)."
      ],
      [
       "\\(t^2\\)",
       "\\(L[t^2]=\\frac{2!}{s^3}=\\frac2{s^3}\\), which has the third power of s in the denominator."
      ],
      [
       "\\(t\\)",
       "Correct. \\(L[t]=\\frac1{s^2}\\), so \\(L^{-1}\\left[\\frac1{s^2}\\right]=t\\). (L9, Definition, example ii; Inverse LT, Example 2)"
      ],
      [
       "2",
       "\\(L[2]=\\frac2s\\); a constant always gives the first power of s."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    },
    {
     "q": "The Laplace transform \\(L[3t+2\\cos5t]\\) is",
     "o": [
      [
       "\\(\\frac3{s^2}+\\frac{2s}{s^2+25}\\)",
       "Correct. Linearity: \\(3\\cdot\\frac1{s^2}+2\\cdot\\frac{s}{s^2+25}\\). (L9, the same example)"
      ],
      [
       "1",
       "The answer must be a function of s with one part for each term."
      ],
      [
       "\\(\\frac1{s^2}\\)",
       "This is only L[t]: the factor 3 and the whole cosine term are missing."
      ],
      [
       "\\(t\\)",
       "t is the variable that disappears in the integral; the answer is a function of s."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "The Laplace transform of 1 is",
     "o": [
      [
       "3",
       "A transform is a function of s; the integral of e^(-st) does not give the number 3."
      ],
      [
       "\\(\\frac1s\\)",
       "Correct. \\(\\int_0^\\infty e^{-st}dt=\\frac1s\\) for s > 0. (L9, Definition, example i)"
      ],
      [
       "\\(2x\\)",
       "A transform is a function of s; there is no x in this problem."
      ],
      [
       "\\(\\frac1{s^2}\\)",
       "This is the transform of t, not of the constant 1."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "The Laplace transform of \\(e^{at}\\) is",
     "o": [
      [
       "\\(\\frac1s\\)",
       "This is the transform of 1, the special case a = 0 only."
      ],
      [
       "\\(\\frac1{s-a}\\)",
       "Correct. \\(\\int_0^\\infty e^{-(s-a)t}dt=\\frac1{s-a}\\) for s > a. (L9, Definition, example iii)"
      ],
      [
       "\\(\\frac1{s+a}\\)",
       "The sign is reversed: this is the transform of \\(e^{-at}\\)."
      ],
      [
       "\\(\\frac12\\)",
       "A number without s and a cannot be the transform of an exponential."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "The derivative of the Laplace transform is",
     "o": [
      [
       "\\(L[tf(t)]=-\\frac{dF(s)}{ds}\\)",
       "Correct. Multiplying by t in the time domain is minus the derivative in s: \\(L[tf(t)]=-\\frac{d}{ds}F(s)\\). (L9, Derivative of the LT)"
      ],
      [
       "\\(L[f(t)]=-F(s)\\)",
       "This has no derivative and is false: L[f(t)] is F(s) itself, without a minus."
      ],
      [
       "\\(L[T]=L[F]\\)",
       "It only says two transforms are equal; no derivative and no factor t appear."
      ],
      [
       "\\(t[f(t)]=f\\)",
       "This is not a transform at all, and it is true only when t = 1."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The inverse Laplace transform of \\(\\frac1{s+2}\\) is",
     "o": [
      [
       "\\(\\sin2x\\)",
       "\\(L[\\sin2t]=\\frac2{s^2+4}\\), which has a square in the denominator."
      ],
      [
       "\\(e^{-2t}\\)",
       "Correct. \\(L[e^{at}]=\\frac1{s-a}\\) with a = -2 gives \\(e^{-2t}\\). (L9, Inverse LT, Example 1)"
      ],
      [
       "\\(\\cos4x\\)",
       "\\(L[\\cos4t]=\\frac{s}{s^2+16}\\), which has a square in the denominator."
      ],
      [
       "\\(4x\\)",
       "\\(L[4t]=\\frac4{s^2}\\), which has no shift by 2 in its denominator."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "The Laplace transform of t is",
     "o": [
      [
       "\\(2x\\)",
       "A transform is a function of s; there is no x in this problem."
      ],
      [
       "\\(\\frac1{s^2}\\)",
       "Correct. \\(\\int_0^\\infty te^{-st}dt=\\frac1{s^2}\\). (L9, Definition, example ii)"
      ],
      [
       "\\(\\frac1{s-a}\\)",
       "This is the transform of \\(e^{at}\\), the exponential function, not of t."
      ],
      [
       "\\(\\frac1s\\)",
       "This is the transform of the constant 1; t gives one more power of s."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "The Laplace transform \\(F(s)\\) is",
     "o": [
      [
       "\\(F(s)=0\\)",
       "The transform is zero only for the zero function, not in general."
      ],
      [
       "\\(F(s)=L[f(t)]=\\int_0^\\infty e^{-st}f(t)\\,dt\\)",
       "Correct. The definition: \\(F(s)=L[f(t)]=\\int_0^\\infty e^{-st}f(t)\\,dt\\). (L9, Definition)"
      ],
      [
       "\\(F(s)=\\int_{-\\infty}^{\\infty}f(t)\\cos2x\\,dt\\)",
       "The factor \\(e^{-st}\\) is missing, the lower limit must be 0, and there is no s."
      ],
      [
       "\\(F(s)=L(s)\\)",
       "It transforms S itself instead of a function f(t), and gives no integral."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 10,
   "title": "Fourier Series",
   "notes": [
    {
     "h": "Periodic functions",
     "pts": [
      "<b>Before you start</b>: this lecture comes from the older slides of the class Drive, and the finals of 2023/2024 and 2025/2026 do not ask it. Check with your doctors whether this chapter is included this year.",
      "<b>Definition</b>: a function f(x) is said to be <b>periodic with period p &gt; 0</b> if f(x) is defined for all real x, and \\(f(x+p)=f(x)\\) for all x, where p is the <b>smallest</b> number satisfying this property.",
      "(1) <b>sin x and cos x</b> are periodic with period 2π, since \\(\\sin(x+2\\pi)=\\sin x\\) and \\(\\cos(x+2\\pi)=\\cos x\\).",
      "(2) <b>sin nx and cos nx</b> are also periodic, with period \\(\\frac{2\\pi}n\\). For example sin 4x repeats every \\(\\frac\\pi2\\).",
      "(3) We shall consider <b>f(x) = 1</b> as periodic with any period.",
      "(4) The sum \\[a_0+a_1\\cos x+b_1\\sin x\\] \\[+a_2\\cos2x+b_2\\sin2x\\] is periodic with period 2π: every term repeats after 2π.",
      "<b>The figure</b>: the graph of sin x passes through 0 at x = 0, π, 2π, 3π and goes between −1 and 1. The graph of cos x starts at 1 at x = 0 and is 0 at \\(\\frac\\pi2,\\frac{3\\pi}2,\\frac{5\\pi}2\\)."
     ],
     "fig": [
      "la-four-period"
     ],
     "figAt": {
      "la-four-period": 3
     },
     "figH": {
      "la-four-period": "sin nx: how many periods fit in 2π?"
     }
    },
    {
     "h": "The Fourier series for period 2L",
     "pts": [
      "Any continuous periodic function f(x) of period <b>2L</b> can be represented by the trigonometric series \\[f(x)=\\frac{a_0}2+\\sum_{n=1}^\\infty\\left(a_n\\cos\\frac{n\\pi}Lx\\right.\\] \\[\\left.+\\,b_n\\sin\\frac{n\\pi}Lx\\right)\\]",
      "The period is <b>2L</b>, so L is <b>half</b> of the period. Period 2 gives L = 1; the interval [−3, 3] gives L = 3; period 2π gives L = π.",
      "This is also true for any <b>piecewise continuous</b> function (it has a finite number of points of discontinuity in a period). At a point of <b>jump discontinuity</b> c the series gives the average: \\[f(c)=\\frac{f(c^+)+f(c^-)}2\\] where \\(f(c^+)\\) and \\(f(c^-)\\) are the right-hand and left-hand limits of f at c.",
      "Example: a function that jumps from 0 to 1 at c: its series gives \\(\\frac{0+1}2=\\frac12\\) there."
     ]
    },
    {
     "h": "The Fourier coefficients",
     "pts": [
      "<b>For period 2L</b>: \\[a_0=\\frac1L\\int_{-L}^Lf(x)\\,dx\\] \\[a_n=\\frac1L\\int_{-L}^Lf(x)\\cos\\frac{n\\pi}Lx\\,dx\\] \\[b_n=\\frac1L\\int_{-L}^Lf(x)\\sin\\frac{n\\pi}Lx\\,dx\\]",
      "<b>For period 2π</b> (L = π) the representation becomes the simplified form \\[f(x)=\\frac{a_0}2+\\sum_{n=1}^\\infty(a_n\\cos nx+b_n\\sin nx)\\]",
      "with \\[a_0=\\frac1\\pi\\int_{-\\pi}^\\pi f(x)\\,dx\\] \\[a_n=\\frac1\\pi\\int_{-\\pi}^\\pi f(x)\\cos nx\\,dx\\] \\[b_n=\\frac1\\pi\\int_{-\\pi}^\\pi f(x)\\sin nx\\,dx\\]",
      "<b>Remember</b>: a goes with cos, b goes with sin. The first term of the series is \\(\\frac{a_0}2\\), which is the average value of f over one period.",
      "<b>Harmonic analysis</b> is the name for the computation and study of Fourier series. It is extremely useful as a way to break up an arbitrary periodic function into a set of simple terms that can be plugged in, solved individually, and then recombined to obtain the solution to the original problem, or an approximation to it to whatever accuracy is desired or practical."
     ],
     "fig": [
      "la-four-area"
     ],
     "figAt": {
      "la-four-area": 3
     },
     "figH": {
      "la-four-area": "A coefficient is green area minus red area"
     }
    },
    {
     "h": "Values and integrals you need every time",
     "pts": [
      "For every integer n = 0, 1, 2, ...: \\[\\sin n\\pi=0,\\qquad\\cos n\\pi=(-1)^n\\] So cos nπ is 1 for even n and −1 for odd n.",
      "It follows that \\(1-\\cos n\\pi\\) is 0 for even n and 2 for odd n. Also \\(-(-1)^n=(-1)^{n+1}\\).",
      "\\[\\int\\cos nx\\,dx=\\frac{\\sin nx}n\\] \\[\\int\\sin nx\\,dx=-\\frac{\\cos nx}n\\]",
      "By parts: \\[\\int x\\cos nx\\,dx=\\frac{x\\sin nx}n+\\frac{\\cos nx}{n^2}\\] \\[\\int x\\sin nx\\,dx=-\\frac{x\\cos nx}n+\\frac{\\sin nx}{n^2}\\]",
      "Always find \\(a_0\\) <b>alone</b>. The formula for \\(a_n\\) has n in the denominator, so it cannot be used for n = 0."
     ]
    },
    {
     "h": "Example 1: the square wave",
     "pts": [
      "\\[f(x)=\\begin{cases}0&-\\pi\\le x\\lt0\\\\1&0\\le x\\lt\\pi\\end{cases}\\] and \\(f(x+2\\pi)=f(x)\\). This was the 15 mark question of the Final 2021/2022. The graph is 1 on (0, π), 0 on (π, 2π), and so on, with jumps at every multiple of π.",
      "<b>a<sub>0</sub></b>: \\[a_0=\\frac1\\pi\\int_{-\\pi}^00\\,dx+\\frac1\\pi\\int_0^\\pi1\\,dx\\] \\[=0+\\frac1\\pi(\\pi)=1\\]",
      "<b>a<sub>n</sub></b>: \\[a_n=\\frac1\\pi\\int_0^\\pi\\cos nx\\,dx=\\frac1\\pi\\left[\\frac{\\sin nx}n\\right]_0^\\pi\\] \\[=\\frac1{n\\pi}(\\sin n\\pi-\\sin0)=0\\]",
      "<b>b<sub>n</sub></b>: \\[b_n=\\frac1\\pi\\int_0^\\pi\\sin nx\\,dx=-\\frac1\\pi\\left[\\frac{\\cos nx}n\\right]_0^\\pi\\] \\[=-\\frac1{n\\pi}(\\cos n\\pi-\\cos0)\\] This is 0 if n is even and \\(\\frac2{n\\pi}\\) if n is odd. (One line of the slide writes sin x dx; it must be sin nx dx ‡.)",
      "<b>The series</b>: \\[f(x)=\\frac12+\\frac2\\pi\\sin x+\\frac2{3\\pi}\\sin3x\\] \\[+\\frac2{5\\pi}\\sin5x+\\frac2{7\\pi}\\sin7x+\\dots\\]",
      "<b>In sigma notation</b>: odd integers can be written as n = 2k − 1, so \\[\\frac12+\\sum_{k=1}^\\infty\\frac2{(2k-1)\\pi}\\sin(2k-1)x\\]",
      "The slide begins this series with \\(a_0\\), but by its own definition the first term is \\(\\frac{a_0}2=\\frac12\\) ‡. The value ½ on the slide is right.",
      "At the jumps x = 0, ±π, ±2π, ... all the sines are 0, and the series gives ½, the average of 0 and 1."
     ],
     "fig": [
      "la-four-build"
     ],
     "figAt": {
      "la-four-build": 5
     },
     "figH": {
      "la-four-build": "Build the wave: add terms and watch"
     }
    },
    {
     "h": "Example 2: the triangular wave",
     "pts": [
      "\\(f(x)=|x|\\) for \\(-1\\le x\\le1\\), and \\(f(x+2)=f(x)\\) for all x. The period is 2, so <b>L = 1</b>. The graph is a zigzag: 0 at the even integers and 1 at the odd integers.",
      "\\[a_0=\\int_{-1}^1|x|dx=\\int_{-1}^0(-x)dx+\\int_0^1x\\,dx\\] \\[=\\frac12+\\frac12=1\\]",
      "\\(|x|\\cos(n\\pi x)\\) is an even function, so \\[a_n=2\\int_0^1x\\cos(n\\pi x)\\,dx\\] By parts with \\(u=x\\), \\(dv=\\cos(n\\pi x)dx\\): \\[=2\\left[\\frac x{n\\pi}\\sin(n\\pi x)\\right]_0^1-\\frac2{n\\pi}\\int_0^1\\sin(n\\pi x)dx\\] \\[=0+\\frac2{n^2\\pi^2}(\\cos n\\pi-1)\\]",
      "So \\(a_n=0\\) if n is even and \\(a_n=-\\frac4{n^2\\pi^2}\\) if n is odd.",
      "\\(|x|\\sin(n\\pi x)\\) is an odd function, so \\(b_n=\\int_{-1}^1|x|\\sin(n\\pi x)dx=0\\).",
      "<b>The series</b>: \\[\\frac12-\\frac4{\\pi^2}\\cos\\pi x-\\frac4{9\\pi^2}\\cos3\\pi x\\] \\[-\\frac4{25\\pi^2}\\cos5\\pi x-\\dots\\] \\[=\\frac12-\\sum_{k=1}^\\infty\\frac{4\\cos((2k-1)\\pi x)}{(2k-1)^2\\pi^2}\\] (The slide writes n = 1 under this sum; the letter must be k ‡.)",
      "<b>For which x is f(x) equal to the sum of its series?</b> The triangular wave is continuous everywhere, so by the Fourier Convergence Theorem they are equal <b>for all x</b>."
     ]
    },
    {
     "h": "Proving 1 + 1/3² + 1/5² + ... = π²/8",
     "pts": [
      "The slide asks: use Example 2 to prove that \\[\\sum_{k=1}^\\infty\\frac1{(2k-1)^2}=1+\\frac1{3^2}+\\frac1{5^2}+\\dots=\\frac{\\pi^2}8\\]",
      "For −1 ≤ x ≤ 1: \\[|x|=\\frac12-\\sum_{k=1}^\\infty\\frac{4\\cos[(2k-1)\\pi x]}{(2k-1)^2\\pi^2}\\] Put <b>x = 0</b>; every cosine becomes 1: \\[0=\\frac12-\\frac4{\\pi^2}\\sum_{k=1}^\\infty\\frac1{(2k-1)^2}\\]",
      "So \\[\\sum_{k=1}^\\infty\\frac1{(2k-1)^2}=\\frac12\\cdot\\frac{\\pi^2}4=\\frac{\\pi^2}8\\]",
      "<b>The idea</b>: a Fourier series with a good value of x gives the sum of a number series. Choose x so that every cosine or sine becomes a simple number."
     ],
     "fig": [
      "la-four-pi"
     ],
     "figAt": {
      "la-four-pi": 2
     },
     "figH": {
      "la-four-pi": "The sum climbs to π²/8"
     }
    },
    {
     "h": "Even and odd functions (book)",
     "pts": [
      "<b>Even function</b>: \\(f(-x)=f(x)\\) for all x; the graph is symmetric about the <b>y-axis</b>. Examples: \\(x^2,\\ \\cos x,\\ 5x^6,\\ 2\\sin^2x\\). (The book prints \"2sin2x\" with the power lost; sin 2x itself is odd ‡.)",
      "<b>Odd function</b>: \\(f(-x)=-f(x)\\) for all x; the graph is symmetric about the <b>origin</b>. Examples: \\(x,\\ x^3,\\ \\sin x,\\ 5x^7-2\\sin^3x\\).",
      "If f is even: \\[\\int_{-L}^Lf(x)dx=2\\int_0^Lf(x)dx\\] If f is odd: \\[\\int_{-L}^Lf(x)dx=0\\]",
      "<b>Products</b> ‡: even × even = even, odd × odd = even, even × odd = odd. This is why b<sub>n</sub> = 0 for an even f (even × sin is odd) and a<sub>n</sub> = 0 for an odd f (odd × cos is odd).",
      "A function can be neither even nor odd, like the 0 and 1 square wave of Example 1. Then all three coefficients must be calculated."
     ],
     "fig": [
      "la-four-even"
     ],
     "figAt": {
      "la-four-even": 1
     },
     "figH": {
      "la-four-even": "Even, odd or neither? Test it"
     }
    },
    {
     "h": "Fourier cosine series and sine series (book)",
     "pts": [
      "<b>f even, period 2L</b>: all \\(b_n\\) become 0. The series has only cosines: \\[f(x)=\\frac{a_0}2+\\sum_{n=1}^\\infty a_n\\cos\\frac{n\\pi}Lx\\] \\[a_0=\\frac2L\\int_0^Lf(x)\\,dx\\] \\[a_n=\\frac2L\\int_0^Lf(x)\\cos\\frac{n\\pi}Lx\\,dx\\]",
      "<b>f odd, period 2L</b>: all \\(a_n\\) become 0 (and \\(a_0\\) too). The series has only sines: \\[f(x)=\\sum_{n=1}^\\infty b_n\\sin\\frac{n\\pi}Lx\\] \\[b_n=\\frac2L\\int_0^Lf(x)\\sin\\frac{n\\pi}Lx\\,dx\\]",
      "Notice the factor \\(\\frac2L\\) and the limits 0 to L: we take twice the half interval. Do not write \\(\\frac2L\\) with the limits −L to L."
     ]
    },
    {
     "h": "Sawtooth with period 2: f(t) = t (book example 2)",
     "pts": [
      "\\(f(t)=t\\) for \\(-1\\le t\\le1\\), \\(f(t+2)=f(t)\\), sketched for −3 ≤ t ≤ 3. The period is 2L = 2, so L = 1. The graph rises in a straight line from −1 to 1, then drops back to −1 at t = ±1, ±3.",
      "\\[a_0=\\int_{-1}^1t\\,dt=\\left[\\frac{t^2}2\\right]_{-1}^1=0\\] \\[a_n=\\int_{-1}^1t\\cos n\\pi t\\,dt=0\\] The function is odd, so this was expected.",
      "\\[b_n=\\int_{-1}^1t\\sin n\\pi t\\,dt\\] \\[=\\left[-\\frac{t\\cos n\\pi t}{n\\pi}\\right]_{-1}^1+\\left[\\frac{\\sin n\\pi t}{n^2\\pi^2}\\right]_{-1}^1\\] \\[=-\\frac{2\\cos n\\pi}{n\\pi}=\\frac{2(-1)^{n+1}}{n\\pi}\\]",
      "\\[f(t)=\\sum_{n=1}^\\infty\\frac{2(-1)^{n+1}}{n\\pi}\\sin n\\pi t\\] \\[=\\frac2\\pi\\sin\\pi t-\\frac2{2\\pi}\\sin2\\pi t+\\frac2{3\\pi}\\sin3\\pi t-\\dots\\]"
     ]
    },
    {
     "h": "Sawtooth with period 2π: f(x) = x (book examples 3 and 4)",
     "pts": [
      "<b>Example 3</b>: \\(f(x)=x\\) for \\(-\\pi\\lt x\\le\\pi\\), \\(f(x+2\\pi)=f(x)\\). (The book loses the minus sign before the first π ‡.) f is odd, so all \\(a_n=0\\) and \\[b_n=\\frac2\\pi\\int_0^\\pi x\\sin nx\\,dx=-\\frac2n\\cos n\\pi\\] \\[=(-1)^{n+1}\\frac2n\\]",
      "<b>The series</b>: \\[2\\left[\\sin x-\\frac12\\sin2x+\\frac13\\sin3x-\\dots\\right]\\]",
      "<b>For which x is f(x) equal to the sum?</b> For all x except x = ±π, ±3π, ±5π, ..., the jumps. There the series gives \\(\\frac{\\pi+(-\\pi)}2=0\\).",
      "<b>Example 4</b> solves the same function with the full formulas: \\[a_n=\\left[\\frac{\\cos nx}{n^2\\pi}+\\frac{x\\sin nx}{n\\pi}\\right]_{-\\pi}^\\pi=0\\] \\[b_n=\\left[\\frac{\\sin nx}{n^2\\pi}-\\frac{x\\cos nx}{n\\pi}\\right]_{-\\pi}^\\pi=\\frac2n(-1)^{n+1}\\] The interval is [−π, π] (the book prints infinity signs ‡).",
      "Its series: \\[2\\sin x-\\sin2x+\\tfrac23\\sin3x-\\tfrac12\\sin4x\\] \\[+\\tfrac25\\sin5x-\\dots\\] The constant term and the cosine coefficients are all zero: only sine terms."
     ],
     "fig": [
      "la-four-terms"
     ],
     "figAt": {
      "la-four-terms": 1
     },
     "figH": {
      "la-four-terms": "The sawtooth, one sine at a time"
     }
    },
    {
     "h": "A function on [−3, 3] (book example 5)",
     "pts": [
      "\\[f(x)=\\begin{cases}0&-3\\le x\\le0\\\\x&0\\le x\\le3\\end{cases}\\] Here <b>L = 3</b>. The function is neither even nor odd, so we need all the coefficients.",
      "\\[a_0=\\frac13\\int_0^3x\\,dx=\\frac13\\cdot\\frac92=\\frac32\\]",
      "\\[a_n=\\frac13\\int_0^3x\\cos\\frac{n\\pi x}3dx\\] \\[=\\left[\\frac3{n^2\\pi^2}\\cos\\frac{n\\pi x}3+\\frac x{n\\pi}\\sin\\frac{n\\pi x}3\\right]_0^3\\] \\[=\\frac3{n^2\\pi^2}\\left[(-1)^n-1\\right]\\]",
      "\\[b_n=\\frac13\\int_0^3x\\sin\\frac{n\\pi x}3dx\\] \\[=\\left[\\frac3{n^2\\pi^2}\\sin\\frac{n\\pi x}3-\\frac x{n\\pi}\\cos\\frac{n\\pi x}3\\right]_0^3\\] \\[=\\frac3{n\\pi}(-1)^{n+1}\\]",
      "<b>The series</b> on [−3, 3]: \\[f(x)=\\frac34+\\sum_{n=1}^\\infty\\left[\\frac{3[(-1)^n-1]}{n^2\\pi^2}\\cos\\frac{n\\pi x}3\\right.\\] \\[\\left.+\\frac{3(-1)^{n+1}}{n\\pi}\\sin\\frac{n\\pi x}3\\right]\\] The first term is \\(\\frac{a_0}2=\\frac34\\)."
     ]
    },
    {
     "h": "How to solve any Fourier question",
     "pts": [
      "<b>Steps</b>: (1) Find the period and L. (2) Is f even, odd or neither? (3) Calculate \\(a_0\\) alone. (4) Calculate \\(a_n\\) and \\(b_n\\), and use sin nπ = 0, cos nπ = (−1)<sup>n</sup>. (5) Separate even n and odd n if needed. (6) Write the series, starting with \\(\\frac{a_0}2\\).",
      "<b>Usual mistakes</b>: writing \\(a_0\\) instead of \\(\\frac{a_0}2\\); taking L as the whole period; forgetting to divide by n in the integral; losing the −(−1) from cos 0.",
      "If f is given by two formulas, split every integral at the point where the formula changes.",
      "<b>Quick check</b> ‡: \\(\\frac{a_0}2\\) must be the average height of the graph. In Example 1 the function is 1 half of the time, so the average is ½."
     ],
     "table": [
      [
       "Function",
       "Period",
       "a₀",
       "aₙ",
       "bₙ"
      ],
      [
       "0 then 1",
       "2π",
       "1",
       "0",
       "\\(\\frac2{n\\pi}\\), n odd"
      ],
      [
       "|x| on [−1, 1]",
       "2",
       "1",
       "\\(-\\frac4{n^2\\pi^2}\\), n odd",
       "0"
      ],
      [
       "t on [−1, 1]",
       "2",
       "0",
       "0",
       "\\(\\frac{2(-1)^{n+1}}{n\\pi}\\)"
      ],
      [
       "x on [−π, π]",
       "2π",
       "0",
       "0",
       "\\(\\frac{2(-1)^{n+1}}n\\)"
      ],
      [
       "0 then x on [−3, 3]",
       "6",
       "\\(\\frac32\\)",
       "\\(\\frac{3[(-1)^n-1]}{n^2\\pi^2}\\)",
       "\\(\\frac{3(-1)^{n+1}}{n\\pi}\\)"
      ]
     ]
    }
   ],
   "cards": [
    [
     "When is f(x) periodic with period p?",
     "When f(x) is defined for all real x and f(x + p) = f(x) for all x, where p > 0 is the smallest number satisfying this property."
    ],
    [
     "Period of sin nx and cos nx",
     "\\(\\frac{2\\pi}n\\)"
    ],
    [
     "Fourier series for period 2L",
     "\\(f(x)=\\frac{a_0}2+\\sum_{n=1}^\\infty\\left(a_n\\cos\\frac{n\\pi}Lx+b_n\\sin\\frac{n\\pi}Lx\\right)\\)"
    ],
    [
     "Fourier series for period 2π",
     "\\(f(x)=\\frac{a_0}2+\\sum_{n=1}^\\infty(a_n\\cos nx+b_n\\sin nx)\\)"
    ],
    [
     "\\(a_0\\) for period 2L",
     "\\(\\frac1L\\int_{-L}^Lf(x)\\,dx\\)"
    ],
    [
     "\\(a_n\\) for period 2L",
     "\\(\\frac1L\\int_{-L}^Lf(x)\\cos\\frac{n\\pi}Lx\\,dx\\)"
    ],
    [
     "\\(b_n\\) for period 2L",
     "\\(\\frac1L\\int_{-L}^Lf(x)\\sin\\frac{n\\pi}Lx\\,dx\\)"
    ],
    [
     "Value of the series at a jump c",
     "\\(\\frac{f(c^+)+f(c^-)}2\\), the average of the right-hand and left-hand limits"
    ],
    [
     "\\(\\sin n\\pi\\) and \\(\\cos n\\pi\\) for an integer n",
     "0 and \\((-1)^n\\)"
    ],
    [
     "Even function",
     "f(−x) = f(x); the graph is symmetric about the y-axis. Examples: \\(x^2,\\ \\cos x\\)."
    ],
    [
     "Odd function",
     "f(−x) = −f(x); the graph is symmetric about the origin. Examples: \\(x,\\ x^3,\\ \\sin x\\)."
    ],
    [
     "Integral from −L to L of an even and of an odd function",
     "Even: \\(2\\int_0^Lf(x)dx\\). Odd: 0."
    ],
    [
     "Fourier series of an even function",
     "Only cosines: \\(b_n=0\\), \\(a_n=\\frac2L\\int_0^Lf(x)\\cos\\frac{n\\pi}Lx\\,dx\\), and \\(a_0=\\frac2L\\int_0^Lf(x)dx\\)."
    ],
    [
     "Fourier series of an odd function",
     "Only sines: \\(a_0=a_n=0\\), \\(b_n=\\frac2L\\int_0^Lf(x)\\sin\\frac{n\\pi}Lx\\,dx\\)."
    ],
    [
     "Series of the square wave (0 on [−π, 0), 1 on [0, π))",
     "\\(\\frac12+\\frac2\\pi\\left(\\sin x+\\frac{\\sin3x}3+\\frac{\\sin5x}5+\\dots\\right)\\)"
    ],
    [
     "Series of |x| on [−1, 1], period 2",
     "\\(\\frac12-\\frac4{\\pi^2}\\left(\\cos\\pi x+\\frac{\\cos3\\pi x}9+\\frac{\\cos5\\pi x}{25}+\\dots\\right)\\)"
    ],
    [
     "Series of x on (−π, π], period 2π",
     "\\(2\\left(\\sin x-\\frac12\\sin2x+\\frac13\\sin3x-\\dots\\right)\\)"
    ],
    [
     "\\(1+\\frac1{3^2}+\\frac1{5^2}+\\dots\\)",
     "\\(\\frac{\\pi^2}8\\), from the series of |x| at x = 0"
    ],
    [
     "Harmonic analysis",
     "The computation and study of Fourier series: breaking up an arbitrary periodic function into a set of simple terms that are solved individually and then recombined."
    ]
   ],
   "qa": [
    [
     "Find the Fourier series of the triangular wave function defined by \\(f(x)=|x|\\) for −1 ≤ x ≤ 1 and f(x + 2) = f(x) for all x. For which values of x is f(x) equal to the sum of its Fourier series?",
     "The period is 2, so L = 1. f is even, so \\(b_n=0\\). \\[a_0=2\\int_0^1x\\,dx=1\\] \\[a_n=2\\int_0^1x\\cos(n\\pi x)dx=\\frac2{n^2\\pi^2}(\\cos n\\pi-1)\\] This is 0 for even n and \\(-\\frac4{n^2\\pi^2}\\) for odd n. The series is \\[\\frac12-\\frac4{\\pi^2}\\cos\\pi x-\\frac4{9\\pi^2}\\cos3\\pi x\\] \\[-\\frac4{25\\pi^2}\\cos5\\pi x-\\dots\\] The function is continuous everywhere, so it equals the sum for all x.",
     "Lecture example"
    ],
    [
     "Use the Fourier series of |x| to prove that \\(1+\\frac1{3^2}+\\frac1{5^2}+\\dots=\\frac{\\pi^2}8\\).",
     "For −1 ≤ x ≤ 1: \\[|x|=\\frac12-\\frac4{\\pi^2}\\sum_{k=1}^\\infty\\frac{\\cos[(2k-1)\\pi x]}{(2k-1)^2}\\] Put x = 0. The left side is 0 and every cosine is 1: \\[0=\\frac12-\\frac4{\\pi^2}\\sum_{k=1}^\\infty\\frac1{(2k-1)^2}\\] So the sum is \\(\\frac12\\cdot\\frac{\\pi^2}4=\\frac{\\pi^2}8\\).",
     "Lecture example"
    ],
    [
     "Find the Fourier series of the saw tooth function f(x) = x for −π < x ≤ π, f(x + 2π) = f(x). For which x is f(x) equal to the sum of its series?",
     "f is odd, so \\(a_0=a_n=0\\). \\[b_n=\\frac2\\pi\\int_0^\\pi x\\sin nx\\,dx\\] \\[=\\frac2\\pi\\left[-\\frac{x\\cos nx}n+\\frac{\\sin nx}{n^2}\\right]_0^\\pi\\] \\[=-\\frac2n\\cos n\\pi=(-1)^{n+1}\\frac2n\\] The series is \\[2\\left[\\sin x-\\frac12\\sin2x+\\frac13\\sin3x-\\dots\\right]\\] It equals f(x) for all x except x = ±π, ±3π, ±5π, ..., where it gives 0.",
     "Book example 3"
    ],
    [
     "Find the Fourier series on [−3, 3] of f(x) = 0 for −3 ≤ x ≤ 0 and f(x) = x for 0 ≤ x ≤ 3.",
     "L = 3. \\[a_0=\\frac13\\int_0^3x\\,dx=\\frac32\\] \\[a_n=\\frac13\\int_0^3x\\cos\\frac{n\\pi x}3dx=\\frac3{n^2\\pi^2}[(-1)^n-1]\\] \\[b_n=\\frac13\\int_0^3x\\sin\\frac{n\\pi x}3dx=\\frac3{n\\pi}(-1)^{n+1}\\] The series is \\(f(x)=\\frac34+\\sum_{n=1}^\\infty\\left[a_n\\cos\\frac{n\\pi x}3+b_n\\sin\\frac{n\\pi x}3\\right]\\) with these coefficients.",
     "Book example 5"
    ],
    [
     "Write the Fourier series of a function with period 2L and the formulas of its coefficients. What does the series give at a jump?",
     "\\[f(x)=\\frac{a_0}2+\\sum_{n=1}^\\infty\\left(a_n\\cos\\frac{n\\pi}Lx+b_n\\sin\\frac{n\\pi}Lx\\right)\\] \\[a_0=\\frac1L\\int_{-L}^Lf(x)dx\\] \\[a_n=\\frac1L\\int_{-L}^Lf(x)\\cos\\frac{n\\pi}Lx\\,dx\\] \\[b_n=\\frac1L\\int_{-L}^Lf(x)\\sin\\frac{n\\pi}Lx\\,dx\\] At a jump c the series gives the average \\(\\frac{f(c^+)+f(c^-)}2\\)."
    ],
    [
     "Find the Fourier series of f(x) = −1 for −π ≤ x < 0 and f(x) = 1 for 0 ≤ x < π, with period 2π.",
     "f is odd (apart from the value at the jumps), so \\(a_0=a_n=0\\). \\[b_n=\\frac2\\pi\\int_0^\\pi\\sin nx\\,dx=\\frac2{n\\pi}(1-\\cos n\\pi)\\] This is 0 for even n and \\(\\frac4{n\\pi}\\) for odd n. The series is \\[\\frac4\\pi\\left(\\sin x+\\frac{\\sin3x}3+\\frac{\\sin5x}5+\\dots\\right)\\] Check: this f is 2 times the square wave of Example 1 minus 1."
    ],
    [
     "What are even and odd functions, and how do they shorten a Fourier series?",
     "Even: f(−x) = f(x), symmetric about the y-axis. Odd: f(−x) = −f(x), symmetric about the origin. For an even function all \\(b_n=0\\), and the series has only the constant and cosines. For an odd function \\(a_0\\) and all \\(a_n\\) are 0, and the series has only sines. In both cases the coefficient is \\(\\frac2L\\) times the integral from 0 to L."
    ]
   ],
   "quiz": [
    {
     "q": "In the square wave of Example 1 (0 on [−π, 0) and 1 on [0, π)), the coefficient \\(b_n\\) is",
     "o": [
      [
       "\\(\\frac2{n\\pi}\\) for even n and 0 for odd n",
       "The cases are exchanged: for even n, cos nπ = 1 and the difference is 0."
      ],
      [
       "\\(\\frac2{n\\pi}\\) for odd n and 0 for even n",
       "Correct. The integral gives \\(\\frac1{n\\pi}(1-\\cos n\\pi)\\), where the bracket is 2 for odd n and 0 for even n."
      ],
      [
       "\\(\\frac1{n\\pi}\\) for every n",
       "The two values at the ends were not combined: 1 − cos nπ is 0 or 2, never 1."
      ],
      [
       "0 for every n",
       "This is the result for the cosine coefficients of this function."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "What is the coefficient \\(a_0\\) of the triangular wave f(x) = |x|, −1 ≤ x ≤ 1, with period 2?",
     "o": [
      [
       "0",
       "That would be the integral of x itself, an odd function; |x| is never negative."
      ],
      [
       "\\(\\frac12\\)",
       "This is \\(\\frac{a_0}2\\), the first term of the series, and not the coefficient."
      ],
      [
       "2",
       "The area is 1 only, and it is divided by L = 1, not by one half."
      ],
      [
       "1",
       "Correct. L = 1, and the two triangles under the graph have area ½ each."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "For which values of x is the triangular wave f(x) equal to the sum of its Fourier series?",
     "o": [
      [
       "For all x",
       "Correct. The function is continuous everywhere, so the series equals it at every point."
      ],
      [
       "For all x except the odd integers",
       "At odd integers the graph has a corner but no jump, so the series still equals f."
      ],
      [
       "Only for −1 ≤ x ≤ 1",
       "Both the function and its series repeat with period 2, so they agree outside too."
      ],
      [
       "Only for x = 0",
       "x = 0 is only the point used to find the sum π²/8."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "For f(t) = t, −1 ≤ t ≤ 1, f(t + 2) = f(t), the coefficient \\(b_n\\) is",
     "o": [
      [
       "\\(\\frac{2(-1)^n}{n\\pi}\\)",
       "The minus sign from integrating the sine was lost; for n = 1 the answer must be positive."
      ],
      [
       "\\(\\frac{2(-1)^{n+1}}n\\)",
       "This is for the period 2π, where L = π; here L = 1 and π stays below."
      ],
      [
       "\\(\\frac{2(-1)^{n+1}}{n\\pi}\\)",
       "Correct. Integration by parts gives \\(-\\frac{2\\cos n\\pi}{n\\pi}\\), and \\(-(-1)^n=(-1)^{n+1}\\)."
      ],
      [
       "0",
       "The function is odd, so the cosine coefficients vanish and not the sine ones."
      ]
     ],
     "a": 2,
     "src": "Book example"
    },
    {
     "q": "For the saw tooth function f(x) = x, −π &lt; x ≤ π, with period 2π, the series does <b>not</b> equal f(x) at",
     "o": [
      [
       "x = 0, ±2π, ±4π, ...",
       "At these points f is continuous, and both f and the series are 0."
      ],
      [
       "every x, since a series is only an approximation",
       "The full infinite series equals f wherever f is continuous; only partial sums approximate."
      ],
      [
       "no point at all",
       "There are jumps from π to −π, and there the series gives 0 and not π."
      ],
      [
       "x = ±π, ±3π, ±5π, ...",
       "Correct. These are the jumps; the series gives the average 0 there."
      ]
     ],
     "a": 3,
     "src": "Book example"
    },
    {
     "q": "For f(x) = 0 on [−3, 0] and f(x) = x on [0, 3], the first (constant) term of the Fourier series is",
     "o": [
      [
       "\\(\\frac32\\)",
       "This is \\(a_0\\) itself; the series starts with \\(\\frac{a_0}2\\)."
      ],
      [
       "\\(\\frac34\\)",
       "Correct. \\(a_0=\\frac13\\cdot\\frac92=\\frac32\\), and the series starts with half of it."
      ],
      [
       "\\(\\frac92\\)",
       "This is the integral of x from 0 to 3 before dividing by L = 3 and by 2."
      ],
      [
       "0",
       "The function is never negative and not always zero, so its average is positive."
      ]
     ],
     "a": 1,
     "src": "Book example"
    },
    {
     "q": "What is the period of \\(\\cos5x\\)?",
     "o": [
      [
       "\\(10\\pi\\)",
       "2π was multiplied by 5; a bigger n makes the wave repeat faster."
      ],
      [
       "\\(\\frac\\pi5\\)",
       "After π/5 the function changes its sign, so it is only half of the period."
      ],
      [
       "\\(\\frac{2\\pi}5\\)",
       "Correct. For cos nx the period is 2π divided by n, here n = 5."
      ],
      [
       "\\(2\\pi\\)",
       "cos 5x does return after 2π, but the period is the smallest such number."
      ]
     ],
     "a": 2
    },
    {
     "q": "A function has period 8. Which L goes into the Fourier formulas?",
     "o": [
      [
       "4",
       "Correct. The period is 2L = 8, so L is half of it."
      ],
      [
       "8",
       "This is the whole period; the interval −L to L would then be 16 long."
      ],
      [
       "16",
       "The period was doubled, but 2L = 8 means that we divide by 2."
      ],
      [
       "\\(4\\pi\\)",
       "The number π does not enter here; it appears only when the period contains it."
      ]
     ],
     "a": 0
    },
    {
     "q": "At a point c, f jumps from the value 2 on the left to the value 7 on the right. The Fourier series at c gives",
     "o": [
      [
       "7",
       "The series does not follow the right-hand value; it takes the middle of the jump."
      ],
      [
       "4.5",
       "Correct. The series gives the average of the two limits, (2 + 7)/2."
      ],
      [
       "5",
       "This is the size of the jump, 7 − 2, and not the middle of it."
      ],
      [
       "It has no value at c",
       "The series does have a sum there: the average of the two one-sided limits."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which of these functions is <b>odd</b>?",
     "o": [
      [
       "\\(x\\sin x\\)",
       "Odd times odd is even: replacing x with −x changes nothing."
      ],
      [
       "\\(x^2+\\cos x\\)",
       "Both terms are even, so their sum is even as well."
      ],
      [
       "\\(x^3+1\\)",
       "The constant 1 is even, so this sum is neither even nor odd."
      ],
      [
       "\\(x^3\\cos x\\)",
       "Correct. An odd function times an even function is odd."
      ]
     ],
     "a": 3
    },
    {
     "q": "If f is even with period 2L, then",
     "o": [
      [
       "all \\(b_n\\) are 0 and the series has only a constant and cosines",
       "Correct. f(x) times a sine is odd, and its integral from −L to L is 0."
      ],
      [
       "all \\(a_n\\) are 0 and the series has only sines",
       "This describes an odd function, where f times a cosine is odd."
      ],
      [
       "\\(a_0\\) is 0 and all the other coefficients can remain",
       "The average of an even function need not be 0; for |x| it is ½."
      ],
      [
       "all \\(a_n\\) and all \\(b_n\\) are equal to each other",
       "Nothing makes them equal; for an even function the b's vanish."
      ]
     ],
     "a": 0
    },
    {
     "q": "For f(x) = −1 on [−π, 0) and 1 on [0, π), period 2π, what is \\(b_3\\)?",
     "o": [
      [
       "\\(\\frac2{3\\pi}\\)",
       "This is \\(b_3\\) of the wave between 0 and 1; here the jump is twice as big."
      ],
      [
       "0",
       "Only the even n give 0; for n = 3, cos 3π = −1."
      ],
      [
       "\\(\\frac4{3\\pi}\\)",
       "Correct. \\(b_n=\\frac2{n\\pi}(1-\\cos n\\pi)\\), and for n = 3 the bracket is 2."
      ],
      [
       "\\(-\\frac4{3\\pi}\\)",
       "The sign is lost: 1 − cos 3π = 1 + 1 = 2, a positive number."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is \\(a_0\\) for f(x) = x² on [−π, π] with period 2π?",
     "o": [
      [
       "\\(\\frac{\\pi^2}3\\)",
       "This is \\(\\frac{a_0}2\\), the average value of x², which is the first term of the series."
      ],
      [
       "0",
       "x² is an even function and never negative, so its integral is not 0."
      ],
      [
       "\\(\\frac{2\\pi^3}3\\)",
       "The factor \\(\\frac1\\pi\\) in front of the integral was forgotten."
      ],
      [
       "\\(\\frac{2\\pi^2}3\\)",
       "Correct. \\(\\frac1\\pi\\cdot\\frac{2\\pi^3}3\\), since the integral from −π to π is \\(\\frac{2\\pi^3}3\\)."
      ]
     ],
     "a": 3
    },
    {
     "q": "True or False: in a Fourier series the constant term is \\(a_0\\).",
     "o": [
      [
       "True",
       "In this course's definition the series starts with \\(\\frac{a_0}2\\), half of the coefficient."
      ],
      [
       "False",
       "Correct. With \\(a_0=\\frac1L\\int_{-L}^Lf(x)dx\\) the constant term is \\(\\frac{a_0}2\\)."
      ]
     ],
     "a": 1
    },
    {
     "q": "The Fourier series for continuous periodic functions with period \\(2\\pi\\) is",
     "o": [
      [
       "\\(f(x)=\\frac{a_0}2+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)\\)",
       "Correct. With L = π the general series simplifies to \\(\\frac{a_0}2+\\sum(a_n\\cos nx+b_n\\sin nx)\\). (L10, Fourier Series with period 2π)"
      ],
      [
       "\\(f(x)=2x\\)",
       "This is a straight line: it is not periodic and it is not a series."
      ],
      [
       "\\(f(x)=\\cos2x\\)",
       "This is one single periodic function, not the general series with coefficients."
      ],
      [
       "\\(f(x)=2x+14\\)",
       "This is a straight line: it is not periodic and has no coefficients a and b."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "In the Fourier series the coefficient \\(a_0\\) is",
     "o": [
      [
       "\\(\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)dx\\)",
       "Correct. For period 2π: \\(a_0=\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)dx\\). (L10, Fourier Series with period 2π)"
      ],
      [
       "\\(\\frac1\\pi\\)",
       "This is only the factor in front; the integral of f(x) is missing."
      ],
      [
       "\\(\\frac1{2\\pi}\\)",
       "This has no f(x), so it would give the same number for every function."
      ],
      [
       "\\(f(x)\\)",
       "A coefficient is a number found by an integral, not the function itself."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "In the Fourier series the coefficient \\(b_n\\) is",
     "o": [
      [
       "\\(\\frac1{2\\pi}\\)",
       "There is no f(x) and no n, so this cannot be the coefficient of sin nx."
      ],
      [
       "\\(3\\pi\\)",
       "This is a fixed number; the coefficients depend on the function and on n."
      ],
      [
       "\\(\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx\\)",
       "Correct. \\(b_n=\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx\\); b goes with the sine. (L10, Fourier Series with period 2π)"
      ],
      [
       "\\(\\pi\\)",
       "This is a fixed number; the coefficients depend on the function and on n."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam 2025/2026",
   "meta": "2 hours · 60 marks · BS 102 Linear Algebra · first year · Dr. Shereen Magdy, Dr. Marwa Yahya",
   "note": "Transcribed from two clear photos of all 4 printed pages. There is no official key: every answer is solved from the lectures and checked by computer. In Question 2 (a)(i) the sign between 2A and B looks like a division sign in the photo; matrices cannot be divided in this course, so it is read as 2A + B. \"Invers\" is corrected to \"inverse\".",
   "sections": [
    {
     "title": "Question 1 · Multiple choice (one mark each)",
     "marks": "20 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The complementary solution is",
       "o": [
        "\\(y_p\\)",
        "\\(y_c\\)",
        "\\(y_m\\)",
        "\\(y_n\\)"
       ],
       "a": 1,
       "why": "Correct. The complementary (homogeneous) solution is written \\(y_c\\): it solves the DE when the right side is zero. (L7, Complementary and particular solutions)",
       "ow": [
        "\\(y_p\\) is the particular solution: any solution of the non-homogeneous equation, not the complementary one.",
        null,
        "This symbol is not used in the lecture; the three symbols are y_c, y_p and y_G.",
        "This symbol names no solution in the lecture: only y_c, y_p and y_G are defined there."
       ]
      },
      {
       "type": "mcq",
       "q": "The equation of \\(\\frac{d^8y}{dx^8}+y=0\\) is",
       "o": [
        "order 5",
        "order 2",
        "order 8",
        "order 6"
       ],
       "a": 2,
       "why": "Correct. The order is the order of the highest derivative in the equation. Here it is \\(\\frac{d^8y}{dx^8}\\), so the order is 8. (L1, Order of DE's)",
       "ow": [
        "The derivative in the equation is the 8th one, so the order cannot be 5.",
        "The derivative in the equation is the 8th one, so the order cannot be 2.",
        null,
        "The derivative in the equation is the 8th one, so the order cannot be 6."
       ]
      },
      {
       "type": "mcq",
       "q": "The equation \\(\\left(\\frac{d^3y}{dx^3}\\right)^2+\\left(\\frac{d^2y}{dx^2}\\right)^5+y^7=y\\) is",
       "o": [
        "degree 1",
        "degree 5",
        "degree 2",
        "degree 3"
       ],
       "a": 2,
       "why": "Correct. The degree is the exponent of the highest derivative. The highest derivative is the third one and its exponent is 2, so the degree is 2. (L1, Degree of DE's)",
       "ow": [
        "Degree 1 would need the third derivative without a power; here it is squared.",
        "5 is the power of the second derivative, which is not the highest derivative.",
        null,
        "3 is the order of the equation (the third derivative), not its degree."
       ]
      },
      {
       "type": "mcq",
       "q": "The equation \\((x\\sin y)dx+(x+y\\cos x)dy=0\\) is",
       "o": [
        "ODE",
        "PDE",
        "ODP",
        "OFD"
       ],
       "a": 0,
       "why": "Correct. It has only dx and dy: one independent variable and ordinary derivatives, so it is an ordinary differential equation, ODE. (L1, Types of DE's)",
       "ow": [
        null,
        "A PDE needs partial derivatives with respect to two or more independent variables; there are none here.",
        "ODP is not a type of equation: the letters of ODE were changed to look similar.",
        "OFD is not a type of equation; the lecture has only the two types ODE and PDE."
       ]
      },
      {
       "type": "mcq",
       "q": "If we have \\(A=\\begin{bmatrix}6&9\\\\3&3\\end{bmatrix},\\ B=\\begin{bmatrix}6\\\\0\\end{bmatrix}\\) then \\(A+4B=\\)",
       "o": [
        "0",
        "\\(\\begin{bmatrix}9&4\\\\3&1\\end{bmatrix}\\)",
        "\\(\\begin{bmatrix}4&5\\\\6&3\\end{bmatrix}\\)",
        "can not do"
       ],
       "a": 3,
       "why": "Correct. A is 2×2 and B is 2×1, so 4B is also 2×1. Addition needs two matrices of the same size, so it cannot be done. (L8, Matrix Addition)",
       "ow": [
        "A sum is zero only when the two matrices have the same size and are opposite; here the sizes differ.",
        "No 2×2 answer is possible: B has one column only, so there is nothing to add to the second column of A.",
        "No 2×2 answer is possible: B has one column only, so there is nothing to add to the second column of A.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "If we have \\(\\lambda_1,\\lambda_2\\) repeated roots then \\(y_c\\) is",
       "o": [
        "\\(y=cxe^{2x}+e^{4x}\\)",
        "\\(y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\)",
        "\\(y=2x+6x^3\\)",
        "\\(2x\\)"
       ],
       "a": 1,
       "why": "Correct. For repeated roots \\(\\lambda_1=\\lambda_2=\\lambda\\) the second solution is multiplied by x: \\(y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\). (L7, Second Order Linear Homogeneous DE)",
       "ow": [
        "The exponents 2 and 4 are two different roots, and the second term has no constant.",
        null,
        "A polynomial with fixed numbers has no arbitrary constants and no exponential of the root.",
        "2x has no root λ and no arbitrary constants, so it cannot be the general form."
       ]
      },
      {
       "type": "mcq",
       "q": "The equation given \\(\\begin{vmatrix}6&2\\\\3&x\\end{vmatrix}=0\\) by the determinant is",
       "o": [
        "\\(x=1\\)",
        "\\(x=2\\)",
        "\\(x=\\sin x\\)",
        "\\(x=0\\)"
       ],
       "a": 0,
       "why": "Correct. \\(6x-(2)(3)=0\\), so \\(6x=6\\) and \\(x=1\\). (L5, Determinant of a 2×2 matrix; Sheet 6)",
       "ow": [
        null,
        "With x = 2 the determinant is \\(12-6=6\\), not zero.",
        "The determinant gives the simple equation \\(6x-6=0\\); no sine appears in it.",
        "With x = 0 the determinant is \\(0-6=-6\\), not zero."
       ]
      },
      {
       "type": "mcq",
       "q": "When the differential equation involves ordinary derivatives it is called",
       "o": [
        "ODE",
        "PDE",
        "1",
        "5"
       ],
       "a": 0,
       "why": "Correct. A DE with ordinary derivatives is an ordinary differential equation, ODE. (L1, What is the Differential Equation?)",
       "ow": [
        null,
        "PDE is the name when the equation has partial derivatives, not ordinary ones.",
        "A number like 1 can be an order or a degree, but it is not the name of a type.",
        "A number like 5 can be an order or a degree, but it is not the name of a type."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is a first-order differential equation?",
       "o": [
        "\\(y''+y=0\\)",
        "\\(\\frac{dy}{dx}=xy\\)",
        "\\(3x=0\\)",
        "\\(y=2x\\)"
       ],
       "a": 1,
       "why": "Correct. \\(\\frac{dy}{dx}=xy\\) contains a derivative, and the highest one is the first derivative, so the order is 1. (L1, Order of DE's)",
       "ow": [
        "The highest derivative is the second one, so this equation has order 2.",
        null,
        "There is no derivative at all, so this is an algebraic equation, not a DE.",
        "This is a function (a straight line); without a derivative it is not a DE."
       ]
      },
      {
       "type": "mcq",
       "q": "Find the determinant of the matrix \\(A=\\begin{bmatrix}2&3\\\\4&5\\end{bmatrix}\\)",
       "o": [
        "-2",
        "2",
        "7",
        "9"
       ],
       "a": 0,
       "why": "Correct. \\(ad-bc=(2)(5)-(3)(4)=10-12=-2\\). (L5, Determinant of a 2×2 matrix)",
       "ow": [
        null,
        "The order of subtraction is reversed: 12 - 10 = 2, but the rule is ad - bc.",
        "7 is 2 + 5, the sum of the main diagonal, not the determinant.",
        "9 is 4 + 5, the sum of the second row, which has no role in ad - bc."
       ]
      },
      {
       "type": "mcq",
       "q": "The inverse of a 2×2 matrix \\(A=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}\\) exists if and only if",
       "o": [
        "\\(a=d\\)",
        "\\(bc=ad\\)",
        "\\(\\det(A)\\ne0\\)",
        "\\(a\\ne d\\)"
       ],
       "a": 2,
       "why": "Correct. A is nonsingular if and only if \\(|A|\\ne0\\); the formula \\(A^{-1}=\\frac1{ad-bc}[\\dots]\\) divides by the determinant. (L5, Properties of Determinants; L8, Inverse of a Matrix)",
       "ow": [
        "Equal diagonal elements do not guarantee it: \\(\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}\\) has a = d but determinant 0.",
        "This makes \\(ad-bc=0\\), exactly the case in which the inverse does not exist.",
        null,
        "Not needed: the identity matrix has a = d = 1 and it has an inverse."
       ]
      },
      {
       "type": "mcq",
       "q": "The inverse of \\(A=\\begin{bmatrix}2&3\\\\1&4\\end{bmatrix}\\) is",
       "o": [
        "\\(\\frac15\\begin{bmatrix}4&-3\\\\-1&2\\end{bmatrix}\\)",
        "\\(\\begin{bmatrix}2&1\\\\3&2\\end{bmatrix}\\)",
        "\\(\\begin{bmatrix}3&1\\\\2&0\\end{bmatrix}\\)",
        "\\(\\begin{bmatrix}4&3\\\\1&2\\end{bmatrix}\\)"
       ],
       "a": 0,
       "why": "Correct. \\(ad-bc=8-3=5\\). Exchange 2 and 4, change the signs of 3 and 1, and divide by 5. (L8, Inverse of a Matrix)",
       "ow": [
        null,
        "This is A with its elements moved, with no division by 5. The product with A starts with \\(2\\cdot2+3\\cdot3=13\\), not 1.",
        "The product with A starts with \\(2\\cdot3+3\\cdot2=12\\), not 1, so it is not the inverse.",
        "The signs of 3 and 1 were not changed and there is no division by the determinant 5."
       ]
      },
      {
       "type": "mcq",
       "q": "If \\(\\begin{vmatrix}2x&5\\\\8&x\\end{vmatrix}=\\begin{vmatrix}6&5\\\\8&3\\end{vmatrix}\\), then \\(x=\\)",
       "o": [
        "\\(\\pm3\\)",
        "1",
        "0",
        "6"
       ],
       "a": 0,
       "why": "Correct. \\(2x^2-40=18-40\\), so \\(2x^2=18\\), \\(x^2=9\\) and \\(x=\\pm3\\). (L5, Determinant of a 2×2 matrix)",
       "ow": [
        null,
        "With x = 1 the left side is -38, but the right side is -22.",
        "With x = 0 the left side is -40, but the right side is -22.",
        "With x = 6 the left side is 32, but the right side is -22."
       ]
      },
      {
       "type": "mcq",
       "q": "The solution of first order ODE by using separable differential equations if \\(\\frac{dy}{dx}=2xy^2\\) is",
       "o": [
        "\\(y=-\\frac1{x^2+c}\\)",
        "\\(y=x^2+1\\)",
        "\\(y=x\\)",
        "\\(y=2x\\)"
       ],
       "a": 0,
       "why": "Correct. \\(y^{-2}dy=2x\\,dx\\) gives \\(-\\frac1y=x^2+c\\), so \\(y=-\\frac1{x^2+c}\\). (L2, Separable Differential Equations, example)",
       "ow": [
        null,
        "Its derivative is \\(2x\\), but the DE needs \\(2x(x^2+1)^2\\).",
        "Its derivative is 1, but the right side of the DE would become \\(2x^3\\).",
        "Its derivative is 2, but the right side of the DE would become \\(8x^3\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "If \\(A=\\begin{bmatrix}K&2\\\\3&4\\end{bmatrix}\\) and \\(\\det(A)=10\\), what is the value of K?",
       "o": [
        "1",
        "2",
        "5",
        "4"
       ],
       "a": 3,
       "why": "Correct. \\(4K-6=10\\), so \\(4K=16\\) and \\(K=4\\). (L5, Determinant of a 2×2 matrix)",
       "ow": [
        "With K = 1 the determinant is -2, not the required 10.",
        "With K = 2 the determinant is 2, not the required 10.",
        "With K = 5 the determinant is 14, not the required 10.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The determinant of \\(A=\\begin{bmatrix}0&1\\\\-1&0\\end{bmatrix}\\)",
       "o": [
        "0",
        "-1",
        "1",
        "2"
       ],
       "a": 2,
       "why": "Correct. \\((0)(0)-(1)(-1)=0+1=1\\). (L5, Determinant of a 2×2 matrix)",
       "ow": [
        "Only the main diagonal product is 0; the other product is -1 and it is subtracted.",
        "The minus sign of the rule was forgotten: subtracting -1 gives +1.",
        null,
        "The products are 0 and -1, so 0 - (-1) can only be 1, never 2."
       ]
      },
      {
       "type": "mcq",
       "q": "If A is invertible, then \\((A^{-1})^{-1}\\) is",
       "o": [
        "\\(A\\)",
        "\\(-A\\)",
        "\\(A^T\\)",
        "\\(2A\\)"
       ],
       "a": 0,
       "why": "Correct. The inverse of the inverse returns the original matrix: \\((A^{-1})^{-1}=A\\). (L8, Inverse of a Matrix, Note)",
       "ow": [
        null,
        "\\(A^{-1}(-A)=-I\\), not I, so -A is not the inverse of the inverse.",
        "The transpose exchanges rows and columns; it equals A only for symmetric matrices.",
        "\\(A^{-1}(2A)=2I\\), not the identity I, so the factor 2 is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "When \\(\\lambda_1,\\lambda_2\\) are complex conjugate then",
       "o": [
        "\\(\\lambda_{1,2}=\\alpha\\pm2b\\)",
        "\\(\\lambda_{1,2}=2x+\\alpha\\)",
        "\\(\\lambda_{1,2}=\\alpha\\pm i\\beta\\)",
        "\\(\\lambda_{1,2}=2x+i\\beta\\)"
       ],
       "a": 2,
       "why": "Correct. A complex conjugate pair has the same real part α and opposite imaginary parts: \\(\\alpha\\pm i\\beta\\). Then \\(y=e^{\\alpha x}(c_1\\cos\\beta x+c_2\\sin\\beta x)\\). (L7, Second Order Linear Homogeneous DE)",
       "ow": [
        "There is no i, so these are two real numbers, not complex ones.",
        "Roots of the characteristic equation are numbers; they never contain x, and one value is not a pair.",
        null,
        "The real part must be a number α, not 2x, and the conjugate root with the minus sign is missing."
       ]
      },
      {
       "type": "mcq",
       "q": "The solution by using Cramer's rule to solve the equations is",
       "o": [
        "\\(X=\\frac{\\Delta x}{\\Delta},\\ Y=\\frac{\\Delta Y}{\\Delta},\\ Z=\\frac{\\Delta Z}{\\Delta}\\)",
        "\\(x=\\frac{\\Delta x}{\\Delta},\\ y=\\frac{\\Delta y}{y},\\ z=\\frac{\\Delta m}{\\Delta}\\)",
        "\\(X=\\frac{\\Delta z}{z},\\ y=\\frac{\\Delta x}{\\Delta},\\ z=\\frac{\\Delta x}{\\Delta}\\)",
        "\\(x=\\frac{\\Delta x}{\\Delta},\\ y=\\frac{\\Delta z}{\\Delta},\\ z=\\frac{\\Delta x}{\\Delta}\\)"
       ],
       "a": 0,
       "why": "Correct. Each unknown is its own determinant (its column replaced by the constants) divided by the determinant Δ of the coefficients. The slides write the same with D. (L6, Cramer's Rule 3×3)",
       "ow": [
        null,
        "y is divided by y instead of Δ, and Δm does not exist in a system of x, y and z.",
        "The numerators belong to other unknowns, and the first one is divided by z instead of Δ.",
        "Only x is right: y uses Δz and z uses Δx, so the replaced columns are exchanged."
       ]
      },
      {
       "type": "mcq",
       "q": "If \\(A=\\begin{bmatrix}4&0\\\\0&5\\end{bmatrix}\\), what is \\(\\det(A)\\)?",
       "o": [
        "9",
        "20",
        "0",
        "-1"
       ],
       "a": 1,
       "why": "Correct. A is a diagonal matrix, so the determinant is the product of the diagonal: 4 × 5 = 20. (L5, Properties of Determinants)",
       "ow": [
        "9 is the sum 4 + 5; the determinant uses the product of the diagonal.",
        null,
        "The zeros are off the diagonal; only their product is 0, and 20 - 0 = 20.",
        "-1 is 4 - 5, a difference of the diagonal elements, not a product."
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Matrices",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "a) If \\(A=\\begin{bmatrix}2&1&3\\\\4&2&1\\\\3&1&2\\end{bmatrix}\\) and \\(B=\\begin{bmatrix}1&3&2\\\\2&1&4\\\\3&0&2\\end{bmatrix}\\), find: i) \\(2A+B\\) &nbsp; ii) \\(A-5B\\) &nbsp; iii) \\(A\\cdot B\\) &nbsp; iv) \\(A^{-1}\\) [10 marks]",
       "ans": "<b>i) 2A + B</b>: multiply every element of A by 2, then add element by element.<br>\\[2A=\\begin{bmatrix}4&2&6\\\\8&4&2\\\\6&2&4\\end{bmatrix}\\]\\[2A+B=\\begin{bmatrix}5&5&8\\\\10&5&6\\\\9&2&6\\end{bmatrix}\\]<b>ii) A - 5B</b><br>\\[5B=\\begin{bmatrix}5&15&10\\\\10&5&20\\\\15&0&10\\end{bmatrix}\\]\\[A-5B=\\begin{bmatrix}-3&-14&-7\\\\-6&-3&-19\\\\-12&1&-8\\end{bmatrix}\\]<b>iii) A·B</b>: row of A times column of B.<br>Row 1: \\(2+2+9=13\\), \\(6+1+0=7\\), \\(4+4+6=14\\)<br>Row 2: \\(4+4+3=11\\), \\(12+2+0=14\\), \\(8+8+2=18\\)<br>Row 3: \\(3+2+6=11\\), \\(9+1+0=10\\), \\(6+4+4=14\\)\\[AB=\\begin{bmatrix}13&7&14\\\\11&14&18\\\\11&10&14\\end{bmatrix}\\]<b>iv) A<sup>-1</sup></b> by row operations on \\([A|I]\\) (the lecture's method).<br>Divide R1 by 2, then \\(R_2-4R_1\\) and \\(R_3-3R_1\\):\\[\\left[\\begin{array}{ccc|ccc}1&\\frac12&\\frac32&\\frac12&0&0\\\\0&0&-5&-2&1&0\\\\0&-\\frac12&-\\frac52&-\\frac32&0&1\\end{array}\\right]\\]Exchange R2 and R3, then multiply the new R2 by -2 and R3 by \\(-\\frac15\\):\\[\\left[\\begin{array}{ccc|ccc}1&\\frac12&\\frac32&\\frac12&0&0\\\\0&1&5&3&0&-2\\\\0&0&1&\\frac25&-\\frac15&0\\end{array}\\right]\\]\\(R_2-5R_3\\) and \\(R_1-\\frac32R_3\\), then \\(R_1-\\frac12R_2\\):\\[A^{-1}=\\begin{bmatrix}-\\frac35&-\\frac15&1\\\\1&1&-2\\\\\\frac25&-\\frac15&0\\end{bmatrix}\\]Check: \\(|A|=2(4-1)-1(8-3)+3(4-6)=6-5-6=-5\\ne0\\), and \\(AA^{-1}=I\\)."
      },
      {
       "type": "written",
       "q": "b) Find the inverse of the matrix: i) \\(\\begin{bmatrix}1&2&3\\\\0&1&4\\\\5&6&0\\end{bmatrix}\\) &nbsp; ii) \\(\\begin{bmatrix}5&3\\\\6&4\\end{bmatrix}\\) [10 marks]",
       "ans": "<b>i)</b> Write \\([A|I]\\) and use row operations.<br>\\(R_3-5R_1\\):\\[\\left[\\begin{array}{ccc|ccc}1&2&3&1&0&0\\\\0&1&4&0&1&0\\\\0&-4&-15&-5&0&1\\end{array}\\right]\\]\\(R_1-2R_2\\) and \\(R_3+4R_2\\):\\[\\left[\\begin{array}{ccc|ccc}1&0&-5&1&-2&0\\\\0&1&4&0&1&0\\\\0&0&1&-5&4&1\\end{array}\\right]\\]\\(R_1+5R_3\\) and \\(R_2-4R_3\\):\\[\\left[\\begin{array}{ccc|ccc}1&0&0&-24&18&5\\\\0&1&0&20&-15&-4\\\\0&0&1&-5&4&1\\end{array}\\right]\\]\\[A^{-1}=\\begin{bmatrix}-24&18&5\\\\20&-15&-4\\\\-5&4&1\\end{bmatrix}\\]Check: first row of A times first column: \\(-24+40-15=1\\).<br><b>ii)</b> 2×2 formula: \\(ad-bc=(5)(4)-(3)(6)=2\\).\\[A^{-1}=\\frac12\\begin{bmatrix}4&-3\\\\-6&5\\end{bmatrix}=\\begin{bmatrix}2&-1.5\\\\-3&2.5\\end{bmatrix}\\]"
      }
     ]
    },
    {
     "title": "Question 3 · System and differential equations",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Solve system of the equations: \\[x+2y+3z=9\\]\\[2x+3y+z=8\\]\\[3x+y+2z=10\\] [10 marks]",
       "ans": "Cramer's rule (no method is required by the question).\\[\\Delta=\\begin{vmatrix}1&2&3\\\\2&3&1\\\\3&1&2\\end{vmatrix}=1(6-1)-2(4-3)+3(2-9)=5-2-21=-18\\ne0\\]\\[\\Delta x=\\begin{vmatrix}9&2&3\\\\8&3&1\\\\10&1&2\\end{vmatrix}=9(5)-2(16-10)+3(8-30)=45-12-66=-33\\]\\[\\Delta y=\\begin{vmatrix}1&9&3\\\\2&8&1\\\\3&10&2\\end{vmatrix}=1(16-10)-9(4-3)+3(20-24)=6-9-12=-15\\]\\[\\Delta z=\\begin{vmatrix}1&2&9\\\\2&3&8\\\\3&1&10\\end{vmatrix}=1(30-8)-2(20-24)+9(2-9)=22+8-63=-33\\]\\[x=\\frac{-33}{-18}=\\frac{11}6,\\quad y=\\frac{-15}{-18}=\\frac56,\\quad z=\\frac{-33}{-18}=\\frac{11}6\\]Check in the first equation: \\(\\frac{11}6+\\frac{10}6+\\frac{33}6=\\frac{54}6=9\\). The answers are fractions; that is correct."
      },
      {
       "type": "written",
       "q": "b) i) Solve the differential equation \\(\\frac{dy}{dx}=\\frac{y^2}{x}\\) (by using separable)",
       "ans": "Separate the variables: divide by \\(y^2\\) and multiply by dx.\\[\\frac{dy}{y^2}=\\frac{dx}{x}\\]Integrate both sides:\\[\\int y^{-2}dy=\\int\\frac{dx}x\\]\\[-\\frac1y=\\ln|x|+c\\]\\[y=-\\frac1{\\ln|x|+c}\\]Check: \\(y'=\\frac{1}{(\\ln|x|+c)^2}\\cdot\\frac1x=\\frac{y^2}x\\). (y = 0 is also a solution ‡; it is lost when dividing by \\(y^2\\).)"
      },
      {
       "type": "written",
       "q": "b) ii) Solve the differential equation \\(y''+2y'+y=0\\) (parts i and ii together: 10 marks)",
       "ans": "Characteristic equation:\\[\\lambda^2+2\\lambda+1=0\\]\\[(\\lambda+1)^2=0\\]\\[\\lambda_1=\\lambda_2=-1\\]Repeated roots, so the second solution is multiplied by x:\\[y=c_1e^{-x}+c_2xe^{-x}\\](L7, the same example.)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024",
   "meta": "2 hours · 60 marks · BS 102 Linear Algebra · first year · Dr. Shereen Magdy, Dr. Marwa Yahya",
   "note": "Transcribed from two photos of all 4 printed pages; the small fractions of question 16 are blurred but readable. There is no official key and no student marks: every answer is solved from the lectures and checked by computer. Statement 6 of Question 2 is printed without a verb; it means that rows = columns in a square matrix. \"Stetment\" is corrected.",
   "sections": [
    {
     "title": "Question 1 · Multiple choice (one mark each)",
     "marks": "20 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The complementary solution is",
       "o": [
        "\\(y_p\\)",
        "\\(y_c\\)",
        "\\(y_m\\)",
        "\\(y_n\\)"
       ],
       "a": 1,
       "why": "Correct. The complementary (homogeneous) solution is written \\(y_c\\): it solves the DE when the right side is zero. (L7, Complementary and particular solutions)",
       "ow": [
        "\\(y_p\\) is the particular solution: any solution of the non-homogeneous equation, not the complementary one.",
        null,
        "This symbol is not used in the lecture; the three symbols are y_c, y_p and y_G.",
        "This symbol names no solution in the lecture: only y_c, y_p and y_G are defined there."
       ]
      },
      {
       "type": "mcq",
       "q": "The equation of \\(\\frac{d^5y}{dx^5}+y=0\\) is",
       "o": [
        "order 2",
        "order 5",
        "order 3",
        "order 4"
       ],
       "a": 1,
       "why": "Correct. The order is the order of the highest derivative in the equation. Here it is \\(\\frac{d^5y}{dx^5}\\), so the order is 5. (L1, Order of DE's)",
       "ow": [
        "The derivative in the equation is the 5th one, so the order cannot be 2.",
        null,
        "The derivative in the equation is the 5th one, so the order cannot be 3.",
        "The derivative in the equation is the 5th one, so the order cannot be 4."
       ]
      },
      {
       "type": "mcq",
       "q": "The identity matrix is",
       "o": [
        "\\(\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}\\)",
        "\\(\\begin{bmatrix}1&3\\\\0&2\\end{bmatrix}\\)",
        "\\(\\begin{bmatrix}1&5\\\\0&1\\end{bmatrix}\\)",
        "\\(\\begin{bmatrix}0&1\\\\0&1\\end{bmatrix}\\)"
       ],
       "a": 0,
       "why": "Correct. The identity matrix has 1 on the main diagonal and 0 everywhere else. (L8, Types of Matrices)",
       "ow": [
        null,
        "It has 3 above the diagonal and 2 on it, so it is only upper triangular.",
        "The diagonal is right, but the 5 above it must be 0.",
        "The first diagonal element is 0 and there is a 1 outside the diagonal."
       ]
      },
      {
       "type": "mcq",
       "q": "The equation \\((2x\\sin y)dx+(1+\\cos x)dy=0\\) is",
       "o": [
        "ODE",
        "PDE",
        "ODP",
        "OFD"
       ],
       "a": 0,
       "why": "Correct. It has only dx and dy: one independent variable and ordinary derivatives, so it is an ordinary differential equation, ODE. (L1, Types of DE's)",
       "ow": [
        null,
        "A PDE needs partial derivatives with respect to two or more independent variables; there are none here.",
        "ODP is not a type of equation: the letters of ODE were changed to look similar.",
        "OFD is not a type of equation; the lecture has only the two types ODE and PDE."
       ]
      },
      {
       "type": "mcq",
       "q": "If we have \\(A=\\begin{bmatrix}4&2\\\\3&7\\end{bmatrix},\\ B=\\begin{bmatrix}5\\\\0\\end{bmatrix}\\) then \\(A+5B=\\)",
       "o": [
        "0",
        "\\(\\begin{bmatrix}6&1\\\\9&0\\end{bmatrix}\\)",
        "\\(\\begin{bmatrix}5&10\\\\8&6\\end{bmatrix}\\)",
        "can not do"
       ],
       "a": 3,
       "why": "Correct. A is 2×2 and B is 2×1, so 5B is also 2×1. Addition needs two matrices of the same size, so it cannot be done. (L8, Matrix Addition)",
       "ow": [
        "A sum is zero only when the two matrices have the same size and are opposite; here the sizes differ.",
        "No 2×2 answer is possible: B has one column only, so there is nothing to add to the second column of A.",
        "No 2×2 answer is possible: B has one column only, so there is nothing to add to the second column of A.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "If we have \\(\\lambda_1,\\lambda_2\\) repeated roots then \\(y_c\\) is",
       "o": [
        "\\(y=cxe^{2x}+e^{4x}\\)",
        "\\(y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\)",
        "\\(y=2x+6x^3\\)",
        "\\(2x\\)"
       ],
       "a": 1,
       "why": "Correct. For repeated roots \\(\\lambda_1=\\lambda_2=\\lambda\\) the second solution is multiplied by x: \\(y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\). (L7, Second Order Linear Homogeneous DE)",
       "ow": [
        "The exponents 2 and 4 are two different roots, and the second term has no constant.",
        null,
        "A polynomial with fixed numbers has no arbitrary constants and no exponential of the root.",
        "2x has no root λ and no arbitrary constants, so it cannot be the general form."
       ]
      },
      {
       "type": "mcq",
       "q": "If \\(AX=B\\), then \\(X=\\)",
       "o": [
        "\\(AB\\)",
        "\\(A^{-1}B\\)",
        "\\(XA\\)",
        "\\(B^{-1}A\\)"
       ],
       "a": 1,
       "why": "Correct. Multiply both sides on the left by \\(A^{-1}\\): \\(A^{-1}AX=A^{-1}B\\), so \\(X=A^{-1}B\\) (A nonsingular). (L8, Matrix Equations)",
       "ow": [
        "Multiplying by A again does not remove it; the inverse of A is needed.",
        null,
        "X itself appears in this answer, so it gives no solution, and the order is changed.",
        "B is the constants column; it is A that must be inverted, not B."
       ]
      },
      {
       "type": "mcq",
       "q": "The determinant of matrix \\(A=\\begin{bmatrix}-6&3\\\\-1&1\\end{bmatrix}\\) is",
       "o": [
        "-4",
        "-3",
        "2",
        "1"
       ],
       "a": 1,
       "why": "Correct. \\((-6)(1)-(3)(-1)=-6+3=-3\\). (L5, Determinant of a 2×2 matrix)",
       "ow": [
        "The products are -6 and -3; -6 - (-3) is -3, so -4 is an arithmetic slip.",
        null,
        "2 is 3 - 1, the difference of the second column, not ad - bc.",
        "1 is only one element of the matrix, not the result of ad - bc."
       ]
      },
      {
       "type": "mcq",
       "q": "When \\(\\lambda_1,\\lambda_2\\) are complex conjugate then",
       "o": [
        "\\(\\lambda_{1,2}=\\alpha\\pm2b\\)",
        "\\(\\lambda_{1,2}=\\alpha\\pm i\\beta\\)",
        "\\(\\lambda_{1,2}=2x+\\alpha\\)",
        "\\(\\lambda_{1,2}=2x+i\\beta\\)"
       ],
       "a": 1,
       "why": "Correct. A complex conjugate pair has the same real part α and opposite imaginary parts: \\(\\alpha\\pm i\\beta\\). Then \\(y=e^{\\alpha x}(c_1\\cos\\beta x+c_2\\sin\\beta x)\\). (L7, Second Order Linear Homogeneous DE)",
       "ow": [
        "There is no i, so these are two real numbers, not complex ones.",
        null,
        "Roots of the characteristic equation are numbers; they never contain x, and one value is not a pair.",
        "The real part must be a number α, not 2x, and the conjugate root with the minus sign is missing."
       ]
      },
      {
       "type": "mcq",
       "q": "The solution by using Cramer's rule to solve the equations is",
       "o": [
        "\\(X=\\frac{\\Delta x}{\\Delta},\\ Y=\\frac{\\Delta Y}{\\Delta},\\ Z=\\frac{\\Delta Z}{\\Delta}\\)",
        "\\(X=\\frac{\\Delta z}{z},\\ y=\\frac{\\Delta x}{\\Delta},\\ z=\\frac{\\Delta x}{\\Delta}\\)",
        "\\(x=\\frac{\\Delta x}{\\Delta},\\ y=\\frac{\\Delta y}{y},\\ z=\\frac{\\Delta m}{\\Delta}\\)",
        "\\(x=\\frac{\\Delta x}{\\Delta},\\ y=\\frac{\\Delta z}{\\Delta},\\ z=\\frac{\\Delta x}{\\Delta}\\)"
       ],
       "a": 0,
       "why": "Correct. Each unknown is its own determinant (its column replaced by the constants) divided by the determinant Δ of the coefficients. The slides write the same with D. (L6, Cramer's Rule 3×3)",
       "ow": [
        null,
        "The numerators belong to other unknowns, and the first one is divided by z instead of Δ.",
        "y is divided by y instead of Δ, and Δm does not exist in a system of x, y and z.",
        "Only x is right: y uses Δz and z uses Δx, so the replaced columns are exchanged."
       ]
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\begin{vmatrix}1&2&1\\\\0&3&4\\\\3&1&4\\end{vmatrix}\\) is",
       "o": [
        "50",
        "13",
        "23",
        "40"
       ],
       "a": 2,
       "why": "Correct. \\(1(12-4)-2(0-12)+1(0-9)=8+24-9=23\\). (L5, Determinant of a 3×3 matrix)",
       "ow": [
        "The three terms are 8, +24 and -9; no choice of their signs gives 50.",
        "The three terms 8, +24 and -9 add to 23; 13 is ten less, an addition slip.",
        null,
        "The last term is -9; the value 40 needs +8 there, which the matrix does not give."
       ]
      },
      {
       "type": "mcq",
       "q": "If \\(\\begin{vmatrix}2x&5\\\\8&x\\end{vmatrix}=\\begin{vmatrix}6&5\\\\8&3\\end{vmatrix}\\), then \\(x=\\)",
       "o": [
        "4",
        "\\(\\pm3\\)",
        "20",
        "10"
       ],
       "a": 1,
       "why": "Correct. \\(2x^2-40=18-40\\), so \\(2x^2=18\\), \\(x^2=9\\) and \\(x=\\pm3\\). (L5, Determinant of a 2×2 matrix)",
       "ow": [
        "With x = 4 the left side is -8, but the right side is -22.",
        null,
        "With x = 20 the left side is 760, but the right side is -22.",
        "With x = 10 the left side is 160, but the right side is -22."
       ]
      },
      {
       "type": "mcq",
       "q": "The equation \\(\\left(\\frac{d^4y}{dx^4}\\right)^2+\\left(\\frac{d^2y}{dx^2}\\right)^7+y^9=y\\) is",
       "o": [
        "degree 1",
        "degree 5",
        "degree 2",
        "degree 3"
       ],
       "a": 2,
       "why": "Correct. The highest derivative is the fourth one and its exponent is 2, so the degree is 2. The powers 7 and 9 do not count. (L1, Degree of DE's)",
       "ow": [
        "Degree 1 would need the fourth derivative without a power; here it is squared.",
        "No exponent 5 appears in the equation; the exponents are 2, 7 and 9.",
        null,
        "No exponent 3 appears; the exponent of the highest derivative is 2."
       ]
      },
      {
       "type": "mcq",
       "q": "The solution of \\(y''+9y=0\\) is",
       "o": [
        "\\(y=c_1\\cos3x+c_2\\sin3x\\)",
        "\\(\\sin x\\)",
        "\\(\\cos x\\)",
        "\\(3x\\)"
       ],
       "a": 0,
       "why": "Correct. \\(\\lambda^2+9=0\\) gives \\(\\lambda=\\pm3i\\), so α = 0, β = 3 and \\(y=c_1\\cos3x+c_2\\sin3x\\). (L7, Example)",
       "ow": [
        null,
        "Substituting \\(\\sin x\\) gives \\(-\\sin x+9\\sin x=8\\sin x\\), which is not zero.",
        "Substituting \\(\\cos x\\) gives \\(-\\cos x+9\\cos x=8\\cos x\\), which is not zero.",
        "For \\(y=3x\\) the second derivative is 0, so the left side is \\(27x\\), not zero."
       ]
      },
      {
       "type": "mcq",
       "q": "The determinant of the matrix \\(A=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}\\) is",
       "o": [
        "ab - ac",
        "ab - cd",
        "ad - bc",
        "bd - ac"
       ],
       "a": 2,
       "why": "Correct. The product of the main diagonal minus the product of the other diagonal: ad - bc. (L5, Determinant of a 2×2 matrix)",
       "ow": [
        "Both products contain a and d is missing; the rule multiplies along the diagonals.",
        "These are products along the rows, not along the diagonals.",
        null,
        "These are products along the columns, not along the diagonals."
       ]
      },
      {
       "type": "mcq",
       "q": "The exact differential equation \\(M(x,y)dx+N(x,y)dy=0\\) is such that",
       "o": [
        "\\(\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}\\)",
        "\\(\\frac{\\partial y}{\\partial x}=\\frac{\\partial n}{\\partial m}\\)",
        "\\(\\frac{\\partial y}{\\partial m}=\\frac{\\partial y}{\\partial x}\\)",
        "\\(\\frac{\\partial y}{\\partial N}=\\frac{\\partial x}{\\partial M}\\)"
       ],
       "a": 0,
       "why": "Correct. The test of exactness: M is differentiated with respect to y and N with respect to x, and both are equal. (L3, Exact Differential Equations)",
       "ow": [
        null,
        "The test differentiates M and N; here M and N stand in the wrong places.",
        "N does not appear at all, so this cannot compare the two parts of the equation.",
        "The fractions are upside down and N is paired with y instead of x."
       ]
      },
      {
       "type": "mcq",
       "q": "The DE \\((2y^2x-3)dx+(2yx^2+7)dy=0\\) is",
       "o": [
        "Exact",
        "Not exact",
        "Even",
        "Odd"
       ],
       "a": 0,
       "why": "Correct. \\(\\frac{\\partial M}{\\partial y}=4yx\\) and \\(\\frac{\\partial N}{\\partial x}=4yx\\) are equal, so the DE is exact. (L3, first example on exact DEs)",
       "ow": [
        null,
        "It would be not exact only if the two partial derivatives were different; both are 4xy.",
        "Even is a word for functions with f(-x) = f(x), not for a type of DE here.",
        "Odd is a word for functions with f(-x) = -f(x), not for a type of DE here."
       ]
      },
      {
       "type": "mcq",
       "q": "The general solution \\(y_G=\\)",
       "o": [
        "\\(y_c+y_p\\)",
        "\\(y_c-y_p\\)",
        "\\(y_M+y_L\\)",
        "\\(y_L-y_M\\)"
       ],
       "a": 0,
       "why": "Correct. The general solution is the complementary solution plus the particular solution: \\(y_G=y_c+y_p\\). (L7, Complementary and particular solutions)",
       "ow": [
        null,
        "The two parts are added; subtracting would give minus f(x) on the right side.",
        "The symbols y_M and y_L are not defined anywhere in the lecture.",
        "These symbols are not in the lecture, and the parts are added, not subtracted."
       ]
      },
      {
       "type": "mcq",
       "q": "The solution of \\(y''+2y'+y=0\\) is",
       "o": [
        "\\(y=c_1e^{-x}+c_2xe^{-x}\\)",
        "\\(y=c_1+c_2\\)",
        "\\(y=2x+2\\)",
        "\\(y=3x+1\\)"
       ],
       "a": 0,
       "why": "Correct. \\((\\lambda+1)^2=0\\) gives the repeated root -1, so \\(y=c_1e^{-x}+c_2xe^{-x}\\). (L7, Example)",
       "ow": [
        null,
        "This is just a constant k; substituting gives k = 0, so it is not the general solution.",
        "Substituting gives \\(0+4+2x+2=2x+6\\), which is not zero.",
        "Substituting gives \\(0+6+3x+1=3x+7\\), which is not zero."
       ]
      },
      {
       "type": "mcq",
       "q": "The equation given \\(\\begin{vmatrix}6&2\\\\3&x\\end{vmatrix}=0\\) by the determinant is",
       "o": [
        "\\(x=1\\)",
        "\\(x=2\\)",
        "\\(x=\\sin x\\)",
        "\\(x=0\\)"
       ],
       "a": 0,
       "why": "Correct. \\(6x-(2)(3)=0\\), so \\(6x=6\\) and \\(x=1\\). (L5, Determinant of a 2×2 matrix; Sheet 6)",
       "ow": [
        null,
        "With x = 2 the determinant is \\(12-6=6\\), not zero.",
        "The determinant gives the simple equation \\(6x-6=0\\); no sine appears in it.",
        "With x = 0 the determinant is \\(0-6=-6\\), not zero."
       ]
      }
     ]
    },
    {
     "title": "Question 2 · True or false",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "The DE \\(\\left(\\frac{d^2y}{dx^2}\\right)^5+y=0\\) is order 2.",
       "a": 0,
       "why": "Correct. The highest derivative is the second one, so the order is 2; the power 5 is the degree. (L1, Order of DE's)",
       "ow": [
        null,
        "The 5 is the degree (the exponent), it does not change the order, which is 2."
       ]
      },
      {
       "type": "tf",
       "q": "The exact DE \\(M(x,y)dx+N(x,y)dy=0\\) is such that \\(\\frac{\\partial M}{\\partial x}=\\frac{\\partial N}{\\partial y}\\).",
       "a": 1,
       "why": "Correct. The letters x and y are exchanged. The condition is \\(\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}\\). (L3, Exact Differential Equations)",
       "ow": [
        "It looks like the condition, but M must be differentiated with respect to y and N with respect to x.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "If \\(\\frac{\\partial M}{\\partial y}\\ne\\frac{\\partial N}{\\partial x}\\), the DE is not exact.",
       "a": 0,
       "why": "Correct. Equality of these two partial derivatives is the test for exactness, so if they differ the DE is not exact and needs an integrating factor. (L3, DE's Reducible to Exact)",
       "ow": [
        null,
        "The equality is a necessary condition, so an exact DE can never have different values here."
       ]
      },
      {
       "type": "tf",
       "q": "The value of \\(\\begin{vmatrix}3&4\\\\-1&2\\end{vmatrix}\\) is 10.",
       "a": 0,
       "why": "Correct. \\((3)(2)-(4)(-1)=6+4=10\\). (L5, Determinant of a 2×2 matrix, the same example)",
       "ow": [
        null,
        "The rule gives 6 - (-4), which is 6 + 4 = 10; it is 2 only if the minus sign is lost."
       ]
      },
      {
       "type": "tf",
       "q": "The identity matrix is \\(\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}\\).",
       "a": 0,
       "why": "Correct. It has 1 on the main diagonal and 0 elsewhere: this is the 2×2 identity matrix. (L8, Types of Matrices)",
       "ow": [
        null,
        "Every element fits the definition: ones on the main diagonal and zeros elsewhere."
       ]
      },
      {
       "type": "tf",
       "q": "In the square matrix (rows = columns).",
       "a": 0,
       "why": "Correct. A square matrix has the same number of rows and columns. (L8, Types of Matrices)",
       "ow": [
        null,
        "The lecture defines it exactly so: number of rows = number of columns."
       ]
      },
      {
       "type": "tf",
       "q": "If \\(A=\\begin{bmatrix}3&4\\\\-2&5\\end{bmatrix}\\), then \\(A^T=\\begin{bmatrix}3&-2\\\\4&5\\end{bmatrix}\\).",
       "a": 0,
       "why": "Correct. Rows become columns: the first row 3, 4 is now the first column. (L8, Transpose of a Matrix, the same example)",
       "ow": [
        null,
        "Each row of A is a column of the given matrix, so nothing in it is wrong."
       ]
      },
      {
       "type": "tf",
       "q": "If \\(A=\\begin{bmatrix}2&1\\\\6&4\\end{bmatrix}\\), then \\(A^{-1}=\\begin{bmatrix}2&5\\\\-3&1\\end{bmatrix}\\).",
       "a": 1,
       "why": "Correct. \\(ad-bc=8-6=2\\), so \\(A^{-1}=\\frac12\\begin{bmatrix}4&-1\\\\-6&2\\end{bmatrix}=\\begin{bmatrix}2&-0.5\\\\-3&1\\end{bmatrix}\\). The paper has 5 instead of -0.5. (L8, Inverse of a Matrix, the same example)",
       "ow": [
        "Three elements fit, but the product with A gives \\(2\\cdot5+1\\cdot1=11\\) where the identity needs 0.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "If \\(A=\\begin{bmatrix}2&1\\\\3&0\\end{bmatrix}\\) and \\(B=\\begin{bmatrix}4&6\\\\2&-1\\end{bmatrix}\\), then \\(AB=\\begin{bmatrix}10&11\\\\12&18\\end{bmatrix}\\).",
       "a": 0,
       "why": "Correct. Row times column: 8 + 2 = 10, 12 - 1 = 11, 12 + 0 = 12, 18 + 0 = 18. (L8, Matrix Multiplication, Example 1)",
       "ow": [
        null,
        "All four elements were checked with row times column and they agree with the statement."
       ]
      },
      {
       "type": "tf",
       "q": "If \\(A=\\begin{bmatrix}1&2&3\\\\0&5&3\\\\4&7&2\\end{bmatrix}\\), \\(B=\\begin{bmatrix}-2&1&3\\\\3&2&6\\\\3&2&5\\end{bmatrix}\\), then \\(A-B=\\begin{bmatrix}3&1&0\\\\-3&3&-3\\\\1&5&-3\\end{bmatrix}\\).",
       "a": 0,
       "why": "Correct. Subtract element by element: 1 + 2 = 3, 2 - 1 = 1, 3 - 3 = 0, and so on; all nine agree. (L8, Matrix Addition, the same example)",
       "ow": [
        null,
        "All nine differences agree, also the one with a double minus: 1 - (-2) = 3."
       ]
      }
     ]
    },
    {
     "title": "Question 3 · System and inverse",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Solve the system: \\[5x+3y+4z=-3\\]\\[4x-6y-6z=6\\]\\[6x+z=-3\\] (5 marks)",
       "ans": "Cramer's rule. The third equation has no y, so its coefficient is 0.\\[\\Delta=\\begin{vmatrix}5&3&4\\\\4&-6&-6\\\\6&0&1\\end{vmatrix}=5(-6-0)-3(4+36)+4(0+36)=-30-120+144=-6\\]\\[\\Delta x=\\begin{vmatrix}-3&3&4\\\\6&-6&-6\\\\-3&0&1\\end{vmatrix}=-3(-6)-3(6-18)+4(0-18)=18+36-72=-18\\]\\[\\Delta y=\\begin{vmatrix}5&-3&4\\\\4&6&-6\\\\6&-3&1\\end{vmatrix}=5(6-18)+3(4+36)+4(-12-36)=-60+120-192=-132\\]\\[\\Delta z=\\begin{vmatrix}5&3&-3\\\\4&-6&6\\\\6&0&-3\\end{vmatrix}=5(18-0)-3(-12-36)-3(0+36)=90+144-108=126\\]\\[x=\\frac{-18}{-6}=3,\\quad y=\\frac{-132}{-6}=22,\\quad z=\\frac{126}{-6}=-21\\]Check: \\(5(3)+3(22)+4(-21)=15+66-84=-3\\), and \\(6(3)-21=-3\\)."
      },
      {
       "type": "written",
       "q": "b) Find the inverse of the matrix: i) \\(\\begin{bmatrix}7&2&1\\\\0&3&-1\\\\-3&4&-2\\end{bmatrix}\\) &nbsp; ii) \\(\\begin{bmatrix}3&4\\\\-2&5\\end{bmatrix}\\) (5 marks)",
       "ans": "<b>i)</b> Determinant (does the inverse exist?): \\(7(-6+4)-2(0-3)+1(0+9)=-14+6+9=1\\ne0\\).<br>Here the cofactor (adjugate) method of the course book is shorter: \\(A^{-1}=\\frac1{|A|}\\,\\mathrm{adj}A\\), where adj A is the transpose of the cofactors.<br>Cofactors of row 1: \\(-2,\\ 3,\\ 9\\)<br>Cofactors of row 2: \\(-(-4-4)=8,\\ (-14+3)=-11,\\ -(28+6)=-34\\)<br>Cofactors of row 3: \\((-2-3)=-5,\\ -(-7-0)=7,\\ 21\\)<br>Transpose them and divide by 1:\\[A^{-1}=\\begin{bmatrix}-2&8&-5\\\\3&-11&7\\\\9&-34&21\\end{bmatrix}\\]Check: row 1 of A times column 1: \\(-14+6+9=1\\); times column 2: \\(56-22-34=0\\). Row operations on \\([A|I]\\) give the same matrix.<br><b>ii)</b> \\(ad-bc=(3)(5)-(4)(-2)=15+8=23\\).\\[A^{-1}=\\frac1{23}\\begin{bmatrix}5&-4\\\\2&3\\end{bmatrix}\\]"
      }
     ]
    },
    {
     "title": "Question 4 · Matrices and a differential equation",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "a) If \\(A=\\begin{bmatrix}-1&3&2\\\\1&4&2\\\\0&-2&3\\end{bmatrix}\\) and \\(B=\\begin{bmatrix}-2&4&1\\\\3&2&-1\\\\3&0&2\\end{bmatrix}\\), find: i) \\(2A+4B\\) &nbsp; ii) \\(AB\\) &nbsp; iii) \\(5A-B\\) (15 marks)",
       "ans": "<b>i) 2A + 4B</b>\\[2A=\\begin{bmatrix}-2&6&4\\\\2&8&4\\\\0&-4&6\\end{bmatrix},\\quad 4B=\\begin{bmatrix}-8&16&4\\\\12&8&-4\\\\12&0&8\\end{bmatrix}\\]\\[2A+4B=\\begin{bmatrix}-10&22&8\\\\14&16&0\\\\12&-4&14\\end{bmatrix}\\]<b>ii) AB</b>, row by column:<br>Row 1: \\(2+9+6=17\\), \\(-4+6+0=2\\), \\(-1-3+4=0\\)<br>Row 2: \\(-2+12+6=16\\), \\(4+8+0=12\\), \\(1-4+4=1\\)<br>Row 3: \\(0-6+9=3\\), \\(0-4+0=-4\\), \\(0+2+6=8\\)\\[AB=\\begin{bmatrix}17&2&0\\\\16&12&1\\\\3&-4&8\\end{bmatrix}\\]This is Example 2 of the matrices lecture. The slide writes 4 for the last element, but \\((0)(1)+(-2)(-1)+(3)(2)=8\\) ‡.<br><b>iii) 5A - B</b>\\[5A=\\begin{bmatrix}-5&15&10\\\\5&20&10\\\\0&-10&15\\end{bmatrix}\\]\\[5A-B=\\begin{bmatrix}-3&11&9\\\\2&18&11\\\\-3&-10&13\\end{bmatrix}\\]"
      },
      {
       "type": "written",
       "q": "b) Solve the DE \\(y''+5y'+6y=0\\) (5 marks)",
       "ans": "Characteristic equation:\\[\\lambda^2+5\\lambda+6=0\\]\\[(\\lambda+2)(\\lambda+3)=0\\]\\[\\lambda_1=-2,\\quad\\lambda_2=-3\\]Real and distinct roots:\\[y=c_1e^{-2x}+c_2e^{-3x}\\](L7, the same example.)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2023/2024 · Model A",
   "meta": "1 hour · 20 marks · BS 102 Linear Algebra · first year · Dr. Shereen Magdy, Dr. Marwa Yahya",
   "note": "Transcribed from one clear photo of the single page. The three other photos in the folder are a student's handwritten solution of the same paper; it was used only to compare and agrees with these answers. The paper does not print the marks of each question. \"Crammer\" is corrected to Cramer.",
   "sections": [
    {
     "title": "Question 1 · Cramer's rule",
     "marks": "",
     "items": [
      {
       "type": "written",
       "q": "Solve the system of linear equations by using Cramer's method: \\[x_1+3x_2=5\\]\\[2x_1+2x_2=6\\]",
       "ans": "\\[\\Delta=\\begin{vmatrix}1&3\\\\2&2\\end{vmatrix}=(1)(2)-(3)(2)=-4\\ne0\\]Replace the first column by the constants:\\[\\Delta x_1=\\begin{vmatrix}5&3\\\\6&2\\end{vmatrix}=10-18=-8\\]Replace the second column by the constants:\\[\\Delta x_2=\\begin{vmatrix}1&5\\\\2&6\\end{vmatrix}=6-10=-4\\]\\[x_1=\\frac{\\Delta x_1}\\Delta=\\frac{-8}{-4}=2,\\qquad x_2=\\frac{\\Delta x_2}\\Delta=\\frac{-4}{-4}=1\\]Check: \\(2+3(1)=5\\) and \\(2(2)+2(1)=6\\)."
      }
     ]
    },
    {
     "title": "Question 2 · Solve the DE",
     "marks": "",
     "items": [
      {
       "type": "written",
       "q": "1) Solve the DE \\((x^2+4)y'=2xy\\)",
       "ans": "Separate the variables: divide by y and by \\(x^2+4\\).\\[(x^2+4)\\frac{dy}{dx}=2xy\\]\\[\\frac{dy}y=\\frac{2x}{x^2+4}dx\\]Integrate; the numerator 2x is the derivative of \\(x^2+4\\):\\[\\ln|y|=\\ln(x^2+4)+c\\]With \\(C=\\pm e^c\\):\\[y=C(x^2+4)\\]Check: \\(y'=2Cx\\), so \\((x^2+4)y'=2Cx(x^2+4)=2xy\\)."
      },
      {
       "type": "written",
       "q": "2) Solve the DE \\((2y^2x-3)dx+(2yx^2+7)dy=0\\)",
       "ans": "<b>Test:</b> \\(M=2y^2x-3\\) and \\(N=2yx^2+7\\).\\[\\frac{\\partial M}{\\partial y}=4yx=\\frac{\\partial N}{\\partial x}\\]The DE is exact, so there is \\(f(x,y)=c\\) with \\(f_x=M\\), \\(f_y=N\\).<br><b>Integrate M with respect to x:</b>\\[f=\\int(2y^2x-3)dx+h(y)=y^2x^2-3x+h(y)\\]<b>Compare \\(f_y\\) with N:</b>\\[2yx^2+h'(y)=2yx^2+7\\]\\[h'(y)=7,\\quad h(y)=7y\\]<b>Solution:</b>\\[x^2y^2-3x+7y=c\\](L3, the same example.)"
      }
     ]
    },
    {
     "title": "Question 3 · Exact or not",
     "marks": "",
     "items": [
      {
       "type": "written",
       "q": "1) Check whether the DE is exact or not: \\((\\cos^2x\\sin x)dy+(y\\cos^3x-1)dx=0\\)",
       "ans": "Here M is the part with dx and N is the part with dy (the paper writes dy first):\\[M=y\\cos^3x-1,\\qquad N=\\cos^2x\\sin x\\]\\[\\frac{\\partial M}{\\partial y}=\\cos^3x\\]\\[\\frac{\\partial N}{\\partial x}=\\cos^3x-2\\cos x\\sin^2x\\]They are different, so the DE is <b>not exact</b>.<br>(The question asks only for the check. The lecture then makes it exact with \\(\\mu=\\sec^2x\\) and gets \\(y\\sin x-\\tan x=c\\).)"
      },
      {
       "type": "written",
       "q": "2) Check whether the DE is exact or not: \\((y^2+xy+y)dx+(x^2+3xy+2x)dy=0\\)",
       "ans": "\\[M=y^2+xy+y,\\qquad N=x^2+3xy+2x\\]\\[\\frac{\\partial M}{\\partial y}=2y+x+1\\]\\[\\frac{\\partial N}{\\partial x}=2x+3y+2\\]They are different, so the DE is <b>not exact</b>.<br>(Only the check is asked. In the lecture the integrating factor \\(\\mu=y\\) makes it exact and gives \\(xy^3+\\frac12x^2y^2+xy^2=c\\).)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023",
   "meta": "2 hours · 60 marks · BS 102 Linear Algebra · first year · Dr. Shereen Magdy, Dr. Abdelraheam Ahmed",
   "note": "Transcribed from two dark photos of all 4 printed pages. A student ticked some choices and wrote a few numbers; there is no official key. The answers here are solved from the lectures and checked by computer; the student's marks on questions 5, 11 and 12 are wrong. In Question 2 (a)(iii) the printed s looks like a 5; it is read as s.",
   "sections": [
    {
     "title": "Question 1 · Multiple choice (one mark each)",
     "marks": "20 marks",
     "items": [
      {
       "type": "mcq",
       "q": "In the mathematical induction we replace k with",
       "o": [
        "\\(k\\)",
        "\\(k+1\\)",
        "\\(1\\)",
        "\\(2k\\)"
       ],
       "a": 1,
       "why": "Correct. We assume \\(P_k\\) and prove \\(P_{k+1}\\), so k is replaced by k + 1. (L4, Principle of Mathematical Induction, Example 1)",
       "ow": [
        "Nothing would change: P(k) is the assumption itself, not the next step.",
        null,
        "The value 1 is used in the base case for n, not to replace k in the inductive step.",
        "2k jumps over many integers; the proof must go to the very next one."
       ]
      },
      {
       "type": "mcq",
       "q": "The complementary solution is",
       "o": [
        "\\(y_p\\)",
        "\\(y_c\\)",
        "\\(y_m\\)",
        "\\(y_n\\)"
       ],
       "a": 1,
       "why": "Correct. The complementary (homogeneous) solution is written \\(y_c\\): it solves the DE when the right side is zero. (L7, Complementary and particular solutions)",
       "ow": [
        "\\(y_p\\) is the particular solution: any solution of the non-homogeneous equation, not the complementary one.",
        null,
        "This symbol is not used in the lecture; the three symbols are y_c, y_p and y_G.",
        "This symbol names no solution in the lecture: only y_c, y_p and y_G are defined there."
       ]
      },
      {
       "type": "mcq",
       "q": "The Fourier series for continuous periodic functions with period \\(2\\pi\\) is",
       "o": [
        "\\(f(x)=\\frac{a_0}2+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)\\)",
        "\\(f(x)=2x\\)",
        "\\(f(x)=\\cos2x\\)",
        "\\(f(x)=2x+14\\)"
       ],
       "a": 0,
       "why": "Correct. With L = π the general series simplifies to \\(\\frac{a_0}2+\\sum(a_n\\cos nx+b_n\\sin nx)\\). (L10, Fourier Series with period 2π)",
       "ow": [
        null,
        "This is a straight line: it is not periodic and it is not a series.",
        "This is one single periodic function, not the general series with coefficients.",
        "This is a straight line: it is not periodic and has no coefficients a and b."
       ]
      },
      {
       "type": "mcq",
       "q": "The equation of \\(\\frac{d^4y}{dx^4}+y=0\\) is",
       "o": [
        "order 4",
        "order 2",
        "order 3",
        "order 6"
       ],
       "a": 0,
       "why": "Correct. The order is the order of the highest derivative in the equation. Here it is \\(\\frac{d^4y}{dx^4}\\), so the order is 4. (L1, Order of DE's)",
       "ow": [
        null,
        "The derivative in the equation is the 4th one, so the order cannot be 2.",
        "The derivative in the equation is the 4th one, so the order cannot be 3.",
        "The derivative in the equation is the 4th one, so the order cannot be 6."
       ]
      },
      {
       "type": "mcq",
       "q": "The equation \\(\\left(\\frac{d^3y}{dx^3}\\right)^2+\\left(\\frac{d^2y}{dx^2}\\right)^5+y^7=y\\) is",
       "o": [
        "degree 1",
        "degree 5",
        "degree 2",
        "degree 3"
       ],
       "a": 2,
       "why": "Correct. The degree is the exponent of the highest derivative. The highest derivative is the third one and its exponent is 2, so the degree is 2. (L1, Degree of DE's)",
       "ow": [
        "Degree 1 would need the third derivative without a power; here it is squared.",
        "5 is the power of the second derivative, which is not the highest derivative.",
        null,
        "3 is the order of the equation (the third derivative), not its degree."
       ],
       "key": "A student's pencil tick is on degree 5; that is wrong."
      },
      {
       "type": "mcq",
       "q": "The equation \\((x\\sin y)dx+(x+y\\cos x)dy=0\\) is",
       "o": [
        "ODE",
        "PDE",
        "ODP",
        "OFD"
       ],
       "a": 0,
       "why": "Correct. It has only dx and dy: one independent variable and ordinary derivatives, so it is an ordinary differential equation, ODE. (L1, Types of DE's)",
       "ow": [
        null,
        "A PDE needs partial derivatives with respect to two or more independent variables; there are none here.",
        "ODP is not a type of equation: the letters of ODE were changed to look similar.",
        "OFD is not a type of equation; the lecture has only the two types ODE and PDE."
       ]
      },
      {
       "type": "mcq",
       "q": "The Laplace transform of \\(\\cos wt\\) is",
       "o": [
        "\\(\\frac{s}{s^2+w^2}\\)",
        "\\(\\frac{w}{s^2+w^2}\\)",
        "1",
        "\\(t\\)"
       ],
       "a": 0,
       "why": "Correct. From the table: \\(L[\\cos wt]=\\frac{s}{s^2+w^2}\\). (L9, Table of Laplace transforms)",
       "ow": [
        null,
        "This is the transform of sin wt: w in the numerator belongs to the sine.",
        "A transform of cos wt must depend on s and w; 1 is not in the table.",
        "t is the variable that disappears in the integral; the answer is a function of s."
       ]
      },
      {
       "type": "mcq",
       "q": "If we have \\(A=\\begin{bmatrix}1&2\\\\8&3\\end{bmatrix},\\ B=\\begin{bmatrix}3\\\\0\\end{bmatrix}\\) then \\(A+5B=\\)",
       "o": [
        "0",
        "\\(\\begin{bmatrix}6&1\\\\9&0\\end{bmatrix}\\)",
        "\\(\\begin{bmatrix}5&10\\\\8&6\\end{bmatrix}\\)",
        "can not do"
       ],
       "a": 3,
       "why": "Correct. A is 2×2 and B is 2×1, so 5B is also 2×1. Addition needs two matrices of the same size, so it cannot be done. (L8, Matrix Addition)",
       "ow": [
        "A sum is zero only when the two matrices have the same size and are opposite; here the sizes differ.",
        "No 2×2 answer is possible: B has one column only, so there is nothing to add to the second column of A.",
        "No 2×2 answer is possible: B has one column only, so there is nothing to add to the second column of A.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The inverse Laplace transform of \\(\\frac1{s^2}\\) is",
       "o": [
        "1",
        "\\(t^2\\)",
        "\\(t\\)",
        "2"
       ],
       "a": 2,
       "why": "Correct. \\(L[t]=\\frac1{s^2}\\), so \\(L^{-1}\\left[\\frac1{s^2}\\right]=t\\). (L9, Definition, example ii; Inverse LT, Example 2)",
       "ow": [
        "\\(L[1]=\\frac1s\\), with s to the first power, so 1 belongs to \\(\\frac1s\\) and not to \\(\\frac1{s^2}\\).",
        "\\(L[t^2]=\\frac{2!}{s^3}=\\frac2{s^3}\\), which has the third power of s in the denominator.",
        null,
        "\\(L[2]=\\frac2s\\); a constant always gives the first power of s."
       ]
      },
      {
       "type": "mcq",
       "q": "The Laplace transform \\(L[3t+2\\cos5t]\\) is",
       "o": [
        "\\(\\frac3{s^2}+\\frac{2s}{s^2+25}\\)",
        "1",
        "\\(\\frac1{s^2}\\)",
        "\\(t\\)"
       ],
       "a": 0,
       "why": "Correct. Linearity: \\(3\\cdot\\frac1{s^2}+2\\cdot\\frac{s}{s^2+25}\\). (L9, the same example)",
       "ow": [
        null,
        "The answer must be a function of s with one part for each term.",
        "This is only L[t]: the factor 3 and the whole cosine term are missing.",
        "t is the variable that disappears in the integral; the answer is a function of s."
       ]
      },
      {
       "type": "mcq",
       "q": "In the Fourier series the coefficient \\(a_0\\) is",
       "o": [
        "\\(\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)dx\\)",
        "\\(\\frac1\\pi\\)",
        "\\(\\frac1{2\\pi}\\)",
        "\\(f(x)\\)"
       ],
       "a": 0,
       "why": "Correct. For period 2π: \\(a_0=\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)dx\\). (L10, Fourier Series with period 2π)",
       "ow": [
        null,
        "This is only the factor in front; the integral of f(x) is missing.",
        "This has no f(x), so it would give the same number for every function.",
        "A coefficient is a number found by an integral, not the function itself."
       ]
      },
      {
       "type": "mcq",
       "q": "If we have \\(\\lambda_1,\\lambda_2\\) repeated roots then \\(y_c\\) is",
       "o": [
        "\\(y=cxe^{2x}+e^{4x}\\)",
        "\\(y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\)",
        "\\(y=2x+6x^3\\)",
        "\\(2x\\)"
       ],
       "a": 1,
       "why": "Correct. For repeated roots \\(\\lambda_1=\\lambda_2=\\lambda\\) the second solution is multiplied by x: \\(y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\). (L7, Second Order Linear Homogeneous DE)",
       "ow": [
        "The exponents 2 and 4 are two different roots, and the second term has no constant.",
        null,
        "A polynomial with fixed numbers has no arbitrary constants and no exponential of the root.",
        "2x has no root λ and no arbitrary constants, so it cannot be the general form."
       ],
       "key": "A student's pen mark is on option a; that is wrong."
      },
      {
       "type": "mcq",
       "q": "The solution of \\(y''+9y=0\\) is",
       "o": [
        "\\(y=c_1\\cos3x+c_2\\sin3x\\)",
        "\\(\\sin x\\)",
        "\\(\\cos x\\)",
        "\\(3x\\)"
       ],
       "a": 0,
       "why": "Correct. \\(\\lambda^2+9=0\\) gives \\(\\lambda=\\pm3i\\), so α = 0, β = 3 and \\(y=c_1\\cos3x+c_2\\sin3x\\). (L7, Example)",
       "ow": [
        null,
        "Substituting \\(\\sin x\\) gives \\(-\\sin x+9\\sin x=8\\sin x\\), which is not zero.",
        "Substituting \\(\\cos x\\) gives \\(-\\cos x+9\\cos x=8\\cos x\\), which is not zero.",
        "For \\(y=3x\\) the second derivative is 0, so the left side is \\(27x\\), not zero."
       ]
      },
      {
       "type": "mcq",
       "q": "The equation given \\(\\begin{vmatrix}6&2\\\\3&x\\end{vmatrix}=0\\) by the determinant is",
       "o": [
        "\\(x=1\\)",
        "\\(x=2\\)",
        "\\(x=\\sin x\\)",
        "\\(x=0\\)"
       ],
       "a": 0,
       "why": "Correct. \\(6x-(2)(3)=0\\), so \\(6x=6\\) and \\(x=1\\). (L5, Determinant of a 2×2 matrix; Sheet 6)",
       "ow": [
        null,
        "With x = 2 the determinant is \\(12-6=6\\), not zero.",
        "The determinant gives the simple equation \\(6x-6=0\\); no sine appears in it.",
        "With x = 0 the determinant is \\(0-6=-6\\), not zero."
       ]
      },
      {
       "type": "mcq",
       "q": "In the Fourier series the coefficient \\(b_n\\) is",
       "o": [
        "\\(\\frac1{2\\pi}\\)",
        "\\(3\\pi\\)",
        "\\(\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx\\)",
        "\\(\\pi\\)"
       ],
       "a": 2,
       "why": "Correct. \\(b_n=\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx\\); b goes with the sine. (L10, Fourier Series with period 2π)",
       "ow": [
        "There is no f(x) and no n, so this cannot be the coefficient of sin nx.",
        "This is a fixed number; the coefficients depend on the function and on n.",
        null,
        "This is a fixed number; the coefficients depend on the function and on n."
       ]
      },
      {
       "type": "mcq",
       "q": "When \\(\\lambda_1,\\lambda_2\\) are complex conjugate then",
       "o": [
        "\\(\\lambda_{1,2}=\\alpha\\pm2b\\)",
        "\\(\\lambda_{1,2}=\\alpha\\pm i\\beta\\)",
        "\\(\\lambda_{1,2}=2x+\\alpha\\)",
        "\\(\\lambda_{1,2}=2x+i\\beta\\)"
       ],
       "a": 1,
       "why": "Correct. A complex conjugate pair has the same real part α and opposite imaginary parts: \\(\\alpha\\pm i\\beta\\). Then \\(y=e^{\\alpha x}(c_1\\cos\\beta x+c_2\\sin\\beta x)\\). (L7, Second Order Linear Homogeneous DE)",
       "ow": [
        "There is no i, so these are two real numbers, not complex ones.",
        null,
        "Roots of the characteristic equation are numbers; they never contain x, and one value is not a pair.",
        "The real part must be a number α, not 2x, and the conjugate root with the minus sign is missing."
       ]
      },
      {
       "type": "mcq",
       "q": "The Laplace transform of 1 is",
       "o": [
        "3",
        "\\(\\frac1s\\)",
        "\\(2x\\)",
        "\\(\\frac1{s^2}\\)"
       ],
       "a": 1,
       "why": "Correct. \\(\\int_0^\\infty e^{-st}dt=\\frac1s\\) for s > 0. (L9, Definition, example i)",
       "ow": [
        "A transform is a function of s; the integral of e^(-st) does not give the number 3.",
        null,
        "A transform is a function of s; there is no x in this problem.",
        "This is the transform of t, not of the constant 1."
       ]
      },
      {
       "type": "mcq",
       "q": "The Laplace transform of \\(e^{at}\\) is",
       "o": [
        "\\(\\frac1s\\)",
        "\\(\\frac1{s-a}\\)",
        "\\(\\frac1{s+a}\\)",
        "\\(\\frac12\\)"
       ],
       "a": 1,
       "why": "Correct. \\(\\int_0^\\infty e^{-(s-a)t}dt=\\frac1{s-a}\\) for s > a. (L9, Definition, example iii)",
       "ow": [
        "This is the transform of 1, the special case a = 0 only.",
        null,
        "The sign is reversed: this is the transform of \\(e^{-at}\\).",
        "A number without s and a cannot be the transform of an exponential."
       ]
      },
      {
       "type": "mcq",
       "q": "The solution by using Cramer's rule to solve the equations is",
       "o": [
        "\\(X=\\frac{\\Delta x}{\\Delta},\\ Y=\\frac{\\Delta Y}{\\Delta},\\ Z=\\frac{\\Delta Z}{\\Delta}\\)",
        "\\(X=\\frac{\\Delta z}{z},\\ y=\\frac{\\Delta x}{\\Delta},\\ z=\\frac{\\Delta x}{\\Delta}\\)",
        "\\(x=\\frac{\\Delta x}{\\Delta},\\ y=\\frac{\\Delta y}{y},\\ z=\\frac{\\Delta m}{\\Delta}\\)",
        "\\(x=\\frac{\\Delta x}{\\Delta},\\ y=\\frac{\\Delta z}{\\Delta},\\ z=\\frac{\\Delta x}{\\Delta}\\)"
       ],
       "a": 0,
       "why": "Correct. Each unknown is its own determinant (its column replaced by the constants) divided by the determinant Δ of the coefficients. The slides write the same with D. (L6, Cramer's Rule 3×3)",
       "ow": [
        null,
        "The numerators belong to other unknowns, and the first one is divided by z instead of Δ.",
        "y is divided by y instead of Δ, and Δm does not exist in a system of x, y and z.",
        "Only x is right: y uses Δz and z uses Δx, so the replaced columns are exchanged."
       ]
      },
      {
       "type": "mcq",
       "q": "The value of \\(\\begin{vmatrix}1&1&2\\\\2&3&1\\\\3&4&-5\\end{vmatrix}\\) is",
       "o": [
        "-8",
        "4",
        "2",
        "5"
       ],
       "a": 0,
       "why": "Correct. \\(1(-15-4)-1(-10-3)+2(8-9)=-19+13-2=-8\\). (L5, Determinant of a 3×3 matrix; Sheet 6 i)",
       "ow": [
        null,
        "The expansion gives -19 + 13 - 2; no part of it is 4, the sum is -8.",
        "2 is only the last element of the first row, not the expansion.",
        "The value 5 ignores the expansion; the three terms -19, 13 and -2 add to -8."
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Laplace, matrices, induction",
     "marks": "30 marks",
     "items": [
      {
       "type": "written",
       "q": "a) i) Find the Laplace transform \\(L[t+\\sin5t]\\) (3 marks)",
       "ans": "Linearity and the table:\\[L[t]=\\frac1{s^2},\\qquad L[\\sin5t]=\\frac5{s^2+25}\\]\\[L[t+\\sin5t]=\\frac1{s^2}+\\frac5{s^2+25}\\]"
      },
      {
       "type": "written",
       "q": "a) ii) Find the Laplace transform \\(L[t^2\\cos3t]\\) (3 marks)",
       "ans": "Use \\(L[t^nf(t)]=(-1)^n\\frac{d^n}{ds^n}F(s)\\) with n = 2.\\[F(s)=L[\\cos3t]=\\frac{s}{s^2+9}\\]First derivative (quotient rule):\\[F'(s)=\\frac{(s^2+9)-s(2s)}{(s^2+9)^2}=\\frac{9-s^2}{(s^2+9)^2}\\]Second derivative:\\[F''(s)=\\frac{-2s(s^2+9)^2-(9-s^2)\\,2(s^2+9)(2s)}{(s^2+9)^4}\\]Divide by \\(s^2+9\\):\\[F''(s)=\\frac{-2s(s^2+9)-4s(9-s^2)}{(s^2+9)^3}=\\frac{2s^3-54s}{(s^2+9)^3}\\]Since \\((-1)^2=1\\):\\[L[t^2\\cos3t]=\\frac{2s(s^2-27)}{(s^2+9)^3}\\]"
      },
      {
       "type": "written",
       "q": "a) iii) Find \\(L^{-1}\\left[\\frac1{(s+2)^2}\\right]\\) (2 marks)",
       "ans": "\\[L^{-1}\\left[\\frac1{s^2}\\right]=t\\]Here s is replaced by \\(s+2=s-(-2)\\), so by the shifting theorem multiply by \\(e^{-2t}\\):\\[L^{-1}\\left[\\frac1{(s+2)^2}\\right]=te^{-2t}\\](L9, Inverse LT, Example 2)"
      },
      {
       "type": "written",
       "q": "b) If we have \\(A=\\begin{bmatrix}2&4\\\\3&5\\end{bmatrix},\\ B=\\begin{bmatrix}4&3\\\\1&4\\end{bmatrix}\\), then find: i) \\(2A+4B\\) &nbsp; ii) \\(5A-B\\) &nbsp; iii) \\(A\\cdot B\\) &nbsp; iv) \\(A^{-1}\\) (12 marks: 3 + 3 + 3 + 3)",
       "ans": "<b>i)</b>\\[2A+4B=\\begin{bmatrix}4&8\\\\6&10\\end{bmatrix}+\\begin{bmatrix}16&12\\\\4&16\\end{bmatrix}=\\begin{bmatrix}20&20\\\\10&26\\end{bmatrix}\\]<b>ii)</b>\\[5A-B=\\begin{bmatrix}10&20\\\\15&25\\end{bmatrix}-\\begin{bmatrix}4&3\\\\1&4\\end{bmatrix}=\\begin{bmatrix}6&17\\\\14&21\\end{bmatrix}\\]<b>iii)</b> Row by column: \\(8+4=12\\), \\(6+16=22\\), \\(12+5=17\\), \\(9+20=29\\).\\[AB=\\begin{bmatrix}12&22\\\\17&29\\end{bmatrix}\\]<b>iv)</b> \\(ad-bc=(2)(5)-(4)(3)=-2\\).\\[A^{-1}=\\frac1{-2}\\begin{bmatrix}5&-4\\\\-3&2\\end{bmatrix}=\\begin{bmatrix}-2.5&2\\\\1.5&-1\\end{bmatrix}\\]Check: first element of \\(AA^{-1}\\): \\(2(-2.5)+4(1.5)=1\\)."
      },
      {
       "type": "written",
       "q": "c) i) Prove by mathematical induction that \\(1+2+2^2+2^3+\\dots+2^{n-1}=2^n-1\\) (5 marks)",
       "ans": "Let \\(P_n:\\ 1+2+2^2+\\dots+2^{n-1}=2^n-1\\).<br><b>Base case, n = 1:</b> left side 1, right side \\(2^1-1=1\\). \\(P_1\\) is true.<br><b>Induction hypothesis:</b> assume \\(P_k\\) is true:\\[1+2+2^2+\\dots+2^{k-1}=2^k-1\\]<b>Show \\(P_{k+1}\\):</b> \\(1+2+\\dots+2^{k-1}+2^k=2^{k+1}-1\\).<br>Start with the left side:\\[(1+2+\\dots+2^{k-1})+2^k\\]\\[=(2^k-1)+2^k\\quad\\text{(hypothesis)}\\]\\[=2\\cdot2^k-1=2^{k+1}-1\\]This is the right side of \\(P_{k+1}\\). By mathematical induction \\(P_n\\) is true for all natural numbers n. (L4, Example 4)"
      },
      {
       "type": "written",
       "q": "c) ii) Prove by mathematical induction that \\(1^3+2^3+\\dots+n^3=\\frac{n^2(n+1)^2}{4}\\) (5 marks)",
       "ans": "<b>Base case, n = 1:</b> left side \\(1^3=1\\), right side \\(\\frac{1\\cdot4}4=1\\). \\(P_1\\) is true.<br><b>Induction hypothesis:</b> assume \\(P_k\\):\\[1^3+2^3+\\dots+k^3=\\frac{k^2(k+1)^2}4\\]<b>Show \\(P_{k+1}\\):</b>\\[1^3+\\dots+k^3+(k+1)^3=\\frac{(k+1)^2(k+2)^2}4\\]Start with the left side and use the hypothesis:\\[\\frac{k^2(k+1)^2}4+(k+1)^3\\]\\[=\\frac{(k+1)^2}4\\left[k^2+4(k+1)\\right]\\]\\[=\\frac{(k+1)^2(k^2+4k+4)}4\\]\\[=\\frac{(k+1)^2(k+2)^2}4\\]This is the right side of \\(P_{k+1}\\). By mathematical induction the formula is true for all natural numbers n."
      }
     ]
    },
    {
     "title": "Question 3 · System and differential equations",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "a) Solve the system of linear equations: \\[3a-b-5c=22\\]\\[4c=-12-a-2b\\]\\[2a-19=6b+3c\\] (5 marks)",
       "ans": "First put every equation in the form a, b, c = constant:\\[3a-b-5c=22\\]\\[a+2b+4c=-12\\]\\[2a-6b-3c=19\\]Cramer's rule:\\[\\Delta=\\begin{vmatrix}3&-1&-5\\\\1&2&4\\\\2&-6&-3\\end{vmatrix}=3(-6+24)+1(-3-8)-5(-6-4)=54-11+50=93\\]\\[\\Delta a=\\begin{vmatrix}22&-1&-5\\\\-12&2&4\\\\19&-6&-3\\end{vmatrix}=22(18)+1(36-76)-5(72-38)=396-40-170=186\\]\\[\\Delta b=\\begin{vmatrix}3&22&-5\\\\1&-12&4\\\\2&19&-3\\end{vmatrix}=3(36-76)-22(-3-8)-5(19+24)=-120+242-215=-93\\]\\[\\Delta c=\\begin{vmatrix}3&-1&22\\\\1&2&-12\\\\2&-6&19\\end{vmatrix}=3(38-72)+1(19+24)+22(-6-4)=-102+43-220=-279\\]\\[a=\\frac{186}{93}=2,\\quad b=\\frac{-93}{93}=-1,\\quad c=\\frac{-279}{93}=-3\\]Check: \\(3(2)+1+15=22\\)."
      },
      {
       "type": "written",
       "q": "b) i) Solve the DE \\((x^2+4)y'=2xy\\) (by using separable)",
       "ans": "Separate the variables: divide by y and by \\(x^2+4\\).\\[(x^2+4)\\frac{dy}{dx}=2xy\\]\\[\\frac{dy}y=\\frac{2x}{x^2+4}dx\\]Integrate; the numerator 2x is the derivative of \\(x^2+4\\):\\[\\ln|y|=\\ln(x^2+4)+c\\]With \\(C=\\pm e^c\\):\\[y=C(x^2+4)\\]Check: \\(y'=2Cx\\), so \\((x^2+4)y'=2Cx(x^2+4)=2xy\\)."
      },
      {
       "type": "written",
       "q": "b) ii) Solve the DE \\((2y^2x-3)dx+(2yx^2+7)dy=0\\) (by using exact differential equation; parts i and ii together: 5 marks)",
       "ans": "<b>Test:</b> \\(M=2y^2x-3\\) and \\(N=2yx^2+7\\).\\[\\frac{\\partial M}{\\partial y}=4yx=\\frac{\\partial N}{\\partial x}\\]The DE is exact, so there is \\(f(x,y)=c\\) with \\(f_x=M\\), \\(f_y=N\\).<br><b>Integrate M with respect to x:</b>\\[f=\\int(2y^2x-3)dx+h(y)=y^2x^2-3x+h(y)\\]<b>Compare \\(f_y\\) with N:</b>\\[2yx^2+h'(y)=2yx^2+7\\]\\[h'(y)=7,\\quad h(y)=7y\\]<b>Solution:</b>\\[x^2y^2-3x+7y=c\\](L3, the same example.)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2021/2022 (Mathematics III)",
   "meta": "2 hours · 60 marks · Mathematics (III) BS 210 · second year · Dr. Shereen Magdy, Dr. Marwa Yahya",
   "note": "The course had another name and year then, but the content is the same; it also examines induction, Laplace and Fourier, which the finals of 2023/2024 and 2025/2026 do not. Transcribed from photos of all 4 printed pages. A tear covers two words in the text of question 6; they are read from the same question in the later papers, and its options are clear. Question 7 prints the first option without the x in the second term, and a pen added it. Question 10 asks for the general solution, but its options are particular solutions. A student's marks are on the paper; there is no official key, and every answer here is solved from the lectures and checked by computer.",
   "sections": [
    {
     "title": "Question 1 · Multiple choice (one mark each)",
     "marks": "20 marks",
     "items": [
      {
       "type": "mcq",
       "q": "If \\(\\begin{vmatrix}x-1&2\\\\1&2\\end{vmatrix}=0\\), then the value of x is",
       "o": [
        "-2",
        "0",
        "4",
        "2"
       ],
       "a": 3,
       "why": "Correct. \\(2(x-1)-2=0\\), so \\(2x-4=0\\) and \\(x=2\\). (L5, Determinant of a 2×2 matrix)",
       "ow": [
        "With x = -2 the determinant is \\(2(-3)-2=-8\\), not zero.",
        "With x = 0 the determinant is \\(2(-1)-2=-4\\), not zero.",
        "With x = 4 the determinant is \\(2(3)-2=4\\), not zero.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "When \\(\\lambda_1,\\lambda_2\\) are real and distinct then \\(y_c\\) is",
       "o": [
        "\\(c_1e^{\\lambda_1x}+c_2e^{\\lambda_2x}\\)",
        "\\(cx+\\sin x\\)",
        "\\(\\cos2x\\)",
        "\\(2x\\)"
       ],
       "a": 0,
       "why": "Correct. Each distinct real root gives one exponential: \\(y_c=c_1e^{\\lambda_1x}+c_2e^{\\lambda_2x}\\). (L7, Second Order Linear Homogeneous DE)",
       "ow": [
        null,
        "A sine needs complex roots, and the roots λ do not appear here at all.",
        "A cosine comes from complex roots α ± iβ, not from real distinct ones.",
        "2x has no exponential and no arbitrary constants, so it is not a general form."
       ]
      },
      {
       "type": "mcq",
       "q": "The complementary (or homogeneous) solution is",
       "o": [
        "\\(y_p\\)",
        "\\(y_c\\)",
        "\\(y_n\\)",
        "\\(y_s\\)"
       ],
       "a": 1,
       "why": "Correct. The complementary solution is written \\(y_c\\); it solves the DE when the right side is zero. (L7, Complementary and particular solutions)",
       "ow": [
        "\\(y_p\\) is the particular solution of the non-homogeneous equation.",
        null,
        "This symbol names no solution in the lecture: only y_c, y_p and y_G are defined there.",
        "This symbol names no solution in the lecture: only y_c, y_p and y_G are defined there."
       ]
      },
      {
       "type": "mcq",
       "q": "The solution of \\(y''+4y'+13y=0\\) is",
       "o": [
        "\\(y_c=e^{-2x}(c_1\\cos3x+c_2\\sin3x)\\)",
        "\\(y_c=e^{2x}\\)",
        "\\(y_c=\\sin x\\)",
        "\\(y_c=2x\\)"
       ],
       "a": 0,
       "why": "Correct. The characteristic equation \\(\\lambda^2+4\\lambda+13=0\\) gives the complex roots \\(\\lambda=\\frac{-4\\pm\\sqrt{16-52}}2=-2\\pm3i\\), so \\(y_c=e^{-2x}(c_1\\cos3x+c_2\\sin3x)\\). (L7, Example)",
       "ow": [
        null,
        "Substituting gives \\((4+8+13)e^{2x}=25e^{2x}\\), which is not zero.",
        "Substituting gives \\(12\\sin x+4\\cos x\\), which is not zero.",
        "Substituting gives \\(0+8+26x\\), which is not zero."
       ]
      },
      {
       "type": "mcq",
       "q": "If \\(A=\\begin{bmatrix}3&2\\\\1&7\\end{bmatrix},\\ B=\\begin{bmatrix}8&3\\\\1&9\\end{bmatrix}\\), then \\(A\\cdot B\\) is",
       "o": [
        "\\(\\begin{bmatrix}26&27\\\\15&66\\end{bmatrix}\\)",
        "\\(\\begin{bmatrix}2&1\\\\-2&0\\end{bmatrix}\\)",
        "\\(\\begin{bmatrix}3&2\\\\0&5\\end{bmatrix}\\)",
        "\\(\\begin{bmatrix}-1&5\\\\4&8\\end{bmatrix}\\)"
       ],
       "a": 0,
       "why": "Correct. Row by column: 24 + 2 = 26, 9 + 18 = 27, 8 + 7 = 15, 3 + 63 = 66. (L8, Matrix Multiplication)",
       "ow": [
        null,
        "All elements of A and B are positive, so no element of AB can be negative.",
        "The first element must be 3·8 + 2·1 = 26; here only the first row of A is copied.",
        "All elements of A and B are positive, so the element -1 is impossible."
       ]
      },
      {
       "type": "mcq",
       "q": "If we have \\(\\lambda_1,\\lambda_2\\) repeated roots then \\(y_c\\) is",
       "o": [
        "\\(y=cxe^{2x}+e^{4x}\\)",
        "\\(y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\)",
        "\\(y=2x+6x^3\\)",
        "\\(2x\\)"
       ],
       "a": 1,
       "why": "Correct. For repeated roots \\(\\lambda_1=\\lambda_2=\\lambda\\) the second solution is multiplied by x: \\(y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\). (L7, Second Order Linear Homogeneous DE)",
       "ow": [
        "The exponents 2 and 4 are two different roots, and the second term has no constant.",
        null,
        "A polynomial with fixed numbers has no arbitrary constants and no exponential of the root.",
        "2x has no root λ and no arbitrary constants, so it cannot be the general form."
       ]
      },
      {
       "type": "mcq",
       "q": "The solution of \\(y''-4y'+4y=0\\) is",
       "o": [
        "\\(y=c_1e^{2x}+c_2xe^{2x}\\)",
        "\\(y=e^{4x}+e^{2x}\\)",
        "\\(y=2x+1\\)",
        "\\(y=e^{4x}\\)"
       ],
       "a": 0,
       "why": "Correct. \\((\\lambda-2)^2=0\\) gives the repeated root 2, so \\(y=c_1e^{2x}+c_2xe^{2x}\\). (L7, Example)",
       "ow": [
        null,
        "The number 4 is not a root of the characteristic equation: \\(e^{4x}\\) gives \\((16-16+4)e^{4x}=4e^{4x}\\), not zero.",
        "Substituting gives \\(0-8+8x+4=8x-4\\), which is not zero.",
        "Substituting gives \\((16-16+4)e^{4x}=4e^{4x}\\), which is not zero."
       ]
      },
      {
       "type": "mcq",
       "q": "The solution of \\(y''+9y=0\\) is",
       "o": [
        "\\(y_c=c_1\\cos3x+c_2\\sin3x\\)",
        "\\(y_c=c_1\\sin2x+c_2\\cos2x\\)",
        "\\(y_c=3x+\\sin3x\\)",
        "\\(y_c=c_1\\sin3x\\)"
       ],
       "a": 0,
       "why": "Correct. \\(\\lambda^2+9=0\\) gives \\(\\lambda=\\pm3i\\), so \\(y=c_1\\cos3x+c_2\\sin3x\\). (L7, Example)",
       "ow": [
        null,
        "These solve \\(y''+4y=0\\); here β must be 3, not 2.",
        "The part 3x gives \\(9\\cdot3x=27x\\), which is not zero, and there are no constants.",
        "It is a solution, but only half of it: a second order DE needs two independent solutions."
       ]
      },
      {
       "type": "mcq",
       "q": "When \\(\\lambda_1,\\lambda_2\\) are complex conjugate then",
       "o": [
        "\\(\\lambda_{1,2}=\\alpha\\pm2b\\)",
        "\\(\\lambda_{1,2}=\\alpha\\pm i\\beta\\)",
        "\\(\\lambda_{1,2}=2x+\\alpha\\)",
        "\\(\\lambda_{1,2}=2x+i\\beta\\)"
       ],
       "a": 1,
       "why": "Correct. A complex conjugate pair has the same real part α and opposite imaginary parts: \\(\\alpha\\pm i\\beta\\). Then \\(y=e^{\\alpha x}(c_1\\cos\\beta x+c_2\\sin\\beta x)\\). (L7, Second Order Linear Homogeneous DE)",
       "ow": [
        "There is no i, so these are two real numbers, not complex ones.",
        null,
        "Roots of the characteristic equation are numbers; they never contain x, and one value is not a pair.",
        "The real part must be a number α, not 2x, and the conjugate root with the minus sign is missing."
       ]
      },
      {
       "type": "mcq",
       "q": "The general solution of the DE \\(y''+10y'+25y=4e^{-5x}\\) is",
       "o": [
        "\\(y_p=2x+4\\)",
        "\\(y_p=(2x^2)e^{-5x}\\)",
        "\\(y_p=4x+1\\)",
        "\\(y_p=5x+2\\)"
       ],
       "a": 1,
       "why": "Correct. \\(y_p=2x^2e^{-5x}\\) gives \\(y_p''+10y_p'+25y_p=4e^{-5x}\\), so it is the only choice that fits. Strictly it is the particular solution; the full general solution is \\(y_G=c_1e^{-5x}+c_2xe^{-5x}+2x^2e^{-5x}\\). (L7, Complementary and particular solutions)",
       "ow": [
        "Substituting gives \\(0+20+50x+100\\), a polynomial, not \\(4e^{-5x}\\).",
        null,
        "Substituting gives \\(0+40+100x+25\\), a polynomial, not \\(4e^{-5x}\\).",
        "Substituting gives \\(0+50+125x+50\\), a polynomial, not \\(4e^{-5x}\\)."
       ]
      },
      {
       "type": "mcq",
       "q": "The derivative of the Laplace transform is",
       "o": [
        "\\(L[tf(t)]=-\\frac{dF(s)}{ds}\\)",
        "\\(L[f(t)]=-F(s)\\)",
        "\\(L[T]=L[F]\\)",
        "\\(t[f(t)]=f\\)"
       ],
       "a": 0,
       "why": "Correct. Multiplying by t in the time domain is minus the derivative in s: \\(L[tf(t)]=-\\frac{d}{ds}F(s)\\). (L9, Derivative of the LT)",
       "ow": [
        null,
        "This has no derivative and is false: L[f(t)] is F(s) itself, without a minus.",
        "It only says two transforms are equal; no derivative and no factor t appear.",
        "This is not a transform at all, and it is true only when t = 1."
       ]
      },
      {
       "type": "mcq",
       "q": "The inverse Laplace transform of \\(\\frac1{s+2}\\) is",
       "o": [
        "\\(\\sin2x\\)",
        "\\(e^{-2t}\\)",
        "\\(\\cos4x\\)",
        "\\(4x\\)"
       ],
       "a": 1,
       "why": "Correct. \\(L[e^{at}]=\\frac1{s-a}\\) with a = -2 gives \\(e^{-2t}\\). (L9, Inverse LT, Example 1)",
       "ow": [
        "\\(L[\\sin2t]=\\frac2{s^2+4}\\), which has a square in the denominator.",
        null,
        "\\(L[\\cos4t]=\\frac{s}{s^2+16}\\), which has a square in the denominator.",
        "\\(L[4t]=\\frac4{s^2}\\), which has no shift by 2 in its denominator."
       ]
      },
      {
       "type": "mcq",
       "q": "The Laplace transform of t is",
       "o": [
        "\\(2x\\)",
        "\\(\\frac1{s^2}\\)",
        "\\(\\frac1{s-a}\\)",
        "\\(\\frac1s\\)"
       ],
       "a": 1,
       "why": "Correct. \\(\\int_0^\\infty te^{-st}dt=\\frac1{s^2}\\). (L9, Definition, example ii)",
       "ow": [
        "A transform is a function of s; there is no x in this problem.",
        null,
        "This is the transform of \\(e^{at}\\), the exponential function, not of t.",
        "This is the transform of the constant 1; t gives one more power of s."
       ]
      },
      {
       "type": "mcq",
       "q": "The Laplace transform of 1 is",
       "o": [
        "3",
        "\\(\\frac1s\\)",
        "\\(2x\\)",
        "\\(\\frac1{s^2}\\)"
       ],
       "a": 1,
       "why": "Correct. \\(\\int_0^\\infty e^{-st}dt=\\frac1s\\) for s > 0. (L9, Definition, example i)",
       "ow": [
        "A transform is a function of s; the integral of e^(-st) does not give the number 3.",
        null,
        "A transform is a function of s; there is no x in this problem.",
        "This is the transform of t, not of the constant 1."
       ]
      },
      {
       "type": "mcq",
       "q": "The Fourier series for continuous periodic functions with period \\(2\\pi\\) is",
       "o": [
        "\\(f(x)=\\frac{a_0}2+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)\\)",
        "\\(f(x)=2x\\)",
        "\\(f(x)=\\cos2x\\)",
        "\\(f(x)=2x+14\\)"
       ],
       "a": 0,
       "why": "Correct. With L = π the general series simplifies to \\(\\frac{a_0}2+\\sum(a_n\\cos nx+b_n\\sin nx)\\). (L10, Fourier Series with period 2π)",
       "ow": [
        null,
        "This is a straight line: it is not periodic and it is not a series.",
        "This is one single periodic function, not the general series with coefficients.",
        "This is a straight line: it is not periodic and has no coefficients a and b."
       ]
      },
      {
       "type": "mcq",
       "q": "The Laplace transform \\(F(s)\\) is",
       "o": [
        "\\(F(s)=0\\)",
        "\\(F(s)=L[f(t)]=\\int_0^\\infty e^{-st}f(t)\\,dt\\)",
        "\\(F(s)=\\int_{-\\infty}^{\\infty}f(t)\\cos2x\\,dt\\)",
        "\\(F(s)=L(s)\\)"
       ],
       "a": 1,
       "why": "Correct. The definition: \\(F(s)=L[f(t)]=\\int_0^\\infty e^{-st}f(t)\\,dt\\). (L9, Definition)",
       "ow": [
        "The transform is zero only for the zero function, not in general.",
        null,
        "The factor \\(e^{-st}\\) is missing, the lower limit must be 0, and there is no s.",
        "It transforms S itself instead of a function f(t), and gives no integral."
       ]
      },
      {
       "type": "mcq",
       "q": "The solution by using Cramer's rule to solve the equations is",
       "o": [
        "\\(X=\\frac{\\Delta x}{\\Delta},\\ Y=\\frac{\\Delta Y}{\\Delta},\\ Z=\\frac{\\Delta Z}{\\Delta}\\)",
        "\\(X=\\frac{\\Delta z}{z},\\ y=\\frac{\\Delta x}{\\Delta},\\ z=\\frac{\\Delta x}{\\Delta}\\)",
        "\\(x=\\frac{\\Delta x}{\\Delta},\\ y=\\frac{\\Delta y}{y},\\ z=\\frac{\\Delta m}{\\Delta}\\)",
        "\\(x=\\frac{\\Delta x}{\\Delta},\\ y=\\frac{\\Delta z}{\\Delta},\\ z=\\frac{\\Delta x}{\\Delta}\\)"
       ],
       "a": 0,
       "why": "Correct. Each unknown is its own determinant (its column replaced by the constants) divided by the determinant Δ of the coefficients. The slides write the same with D. (L6, Cramer's Rule 3×3)",
       "ow": [
        null,
        "The numerators belong to other unknowns, and the first one is divided by z instead of Δ.",
        "y is divided by y instead of Δ, and Δm does not exist in a system of x, y and z.",
        "Only x is right: y uses Δz and z uses Δx, so the replaced columns are exchanged."
       ]
      },
      {
       "type": "mcq",
       "q": "In the mathematical induction we replace k with",
       "o": [
        "\\(k+1\\)",
        "\\(k-1\\)",
        "\\(2k\\)",
        "\\(3k\\)"
       ],
       "a": 0,
       "why": "Correct. We assume \\(P_k\\) and prove \\(P_{k+1}\\), so k is replaced by k + 1. (L4, Principle of Mathematical Induction, Example 1)",
       "ow": [
        null,
        "k - 1 goes backwards, while induction moves forward from k to the next integer.",
        "2k jumps over many integers; the proof must go to the very next one.",
        "3k jumps over many integers; the proof must go to the very next one."
       ]
      },
      {
       "type": "mcq",
       "q": "The sum of the first k even integers is",
       "o": [
        "\\(k(k+2)\\)",
        "\\(k(k+1)\\)",
        "\\(k(k-1)\\)",
        "\\(k(k-4)\\)"
       ],
       "a": 1,
       "why": "Correct. \\(2+4+6+\\dots+2k=k(k+1)\\). For k = 3: 2 + 4 + 6 = 12 = 3 × 4. (L4, Example 2)",
       "ow": [
        "For k = 1 it gives 3, but the first even integer is 2 (this is the sum 3 + 5 + ... ).",
        null,
        "For k = 1 it gives 0, but the first even integer is 2.",
        "For k = 1 it gives -3, and a sum of positive integers cannot be negative."
       ]
      },
      {
       "type": "mcq",
       "q": "The equation of \\(\\frac{d^2y}{dx^2}+y=0\\) is",
       "o": [
        "order 4",
        "order 2",
        "order 3",
        "order 6"
       ],
       "a": 1,
       "why": "Correct. The order is the order of the highest derivative in the equation. Here it is \\(\\frac{d^2y}{dx^2}\\), so the order is 2. (L1, Order of DE's)",
       "ow": [
        "The highest derivative here is the second one, so the order cannot be 4.",
        null,
        "The highest derivative here is the second one, so the order cannot be 3.",
        "The highest derivative here is the second one, so the order cannot be 6."
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Mathematical induction",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "1) Prove by mathematical induction that \\[(n+1)^2+(n+2)^2+(n+3)^2+\\dots+(2n)^2=\\frac{n(2n+1)(7n+1)}6\\] (5 marks)",
       "ans": "<b>Base case, n = 1:</b> the left side has one term, \\((1+1)^2=4\\). The right side is \\(\\frac{1\\cdot3\\cdot8}6=4\\). \\(P_1\\) is true.<br><b>Induction hypothesis:</b> assume \\(P_k\\):\\[(k+1)^2+(k+2)^2+\\dots+(2k)^2=\\frac{k(2k+1)(7k+1)}6\\]<b>Show \\(P_{k+1}\\):</b>\\[(k+2)^2+\\dots+(2k+2)^2=\\frac{(k+1)(2k+3)(7k+8)}6\\]Compare the two left sides: the new sum starts at \\((k+2)^2\\), so \\((k+1)^2\\) leaves, and two new terms \\((2k+1)^2\\) and \\((2k+2)^2\\) enter. So the left side of \\(P_{k+1}\\) is\\[\\frac{k(2k+1)(7k+1)}6-(k+1)^2+(2k+1)^2+(2k+2)^2\\]Since \\((2k+2)^2=4(k+1)^2\\):\\[=\\frac{k(2k+1)(7k+1)}6+(2k+1)^2+3(k+1)^2\\]Write everything over 6:\\[k(2k+1)(7k+1)=14k^3+9k^2+k\\]\\[6(2k+1)^2=24k^2+24k+6\\]\\[18(k+1)^2=18k^2+36k+18\\]Sum:\\[\\frac{14k^3+51k^2+61k+24}6\\]The right side of \\(P_{k+1}\\):\\[(k+1)(2k+3)(7k+8)=(2k^2+5k+3)(7k+8)\\]\\[=14k^3+51k^2+61k+24\\]Both sides are equal, so \\(P_{k+1}\\) is true. By mathematical induction the formula is true for all natural numbers n."
      },
      {
       "type": "written",
       "q": "2) Prove by mathematical induction that \\(1+2+2^2+2^3+\\dots+2^{n-1}=2^n-1\\) (5 marks)",
       "ans": "Let \\(P_n:\\ 1+2+2^2+\\dots+2^{n-1}=2^n-1\\).<br><b>Base case, n = 1:</b> left side 1, right side \\(2^1-1=1\\). \\(P_1\\) is true.<br><b>Induction hypothesis:</b> assume \\(P_k\\) is true:\\[1+2+2^2+\\dots+2^{k-1}=2^k-1\\]<b>Show \\(P_{k+1}\\):</b> \\(1+2+\\dots+2^{k-1}+2^k=2^{k+1}-1\\).<br>Start with the left side:\\[(1+2+\\dots+2^{k-1})+2^k\\]\\[=(2^k-1)+2^k\\quad\\text{(hypothesis)}\\]\\[=2\\cdot2^k-1=2^{k+1}-1\\]This is the right side of \\(P_{k+1}\\). By mathematical induction \\(P_n\\) is true for all natural numbers n. (L4, Example 4)"
      }
     ]
    },
    {
     "title": "Question 3 · Laplace transform",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "1) Find the Laplace transform of \\(t\\cos2t\\) (5 marks)",
       "ans": "Use \\(L[tf(t)]=-\\frac{d}{ds}F(s)\\) with \\(f(t)=\\cos2t\\).\\[F(s)=\\frac{s}{s^2+4}\\]\\[F'(s)=\\frac{(s^2+4)-s(2s)}{(s^2+4)^2}=\\frac{4-s^2}{(s^2+4)^2}\\]\\[L[t\\cos2t]=-F'(s)=\\frac{s^2-4}{(s^2+4)^2}\\](L9, the same example.)"
      },
      {
       "type": "written",
       "q": "2) Find the Laplace transform of \\(t^2e^{-3t}\\) (5 marks)",
       "ans": "Use \\(L[t^2f(t)]=(-1)^2F''(s)\\) with \\(f(t)=e^{-3t}\\).\\[F(s)=\\frac1{s+3}\\]\\[F'(s)=-\\frac1{(s+3)^2},\\qquad F''(s)=\\frac2{(s+3)^3}\\]\\[L[t^2e^{-3t}]=\\frac2{(s+3)^3}\\]Shifting gives the same: \\(L[t^2]=\\frac2{s^3}\\) and s is replaced by s + 3. (L9, the same example.)"
      },
      {
       "type": "written",
       "q": "3) Find \\(L^{-1}\\left[\\frac{s}{s^2-4s+20}\\right]\\) (5 marks)",
       "ans": "Complete the square in the denominator:\\[s^2-4s+20=(s-2)^2+16\\]Write the numerator with \\(s-2\\):\\[\\frac{s}{(s-2)^2+4^2}=\\frac{s-2}{(s-2)^2+4^2}+\\frac{2}{(s-2)^2+4^2}\\]The sine needs 4 in the numerator, so \\(2=\\frac12\\cdot4\\):\\[=\\frac{s-2}{(s-2)^2+4^2}+\\frac12\\cdot\\frac{4}{(s-2)^2+4^2}\\]By the shifting theorem (a = 2):\\[L^{-1}\\left[\\frac{s}{s^2-4s+20}\\right]=e^{2t}\\cos4t+\\frac12e^{2t}\\sin4t\\](L9, Inverse LT, Example 2.)"
      }
     ]
    },
    {
     "title": "Question 4 · Fourier series",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "Find the Fourier coefficients and Fourier series of the function defined by \\[f(x)=\\begin{cases}0&-\\pi\\le x\\lt0\\\\1&0\\le x\\lt\\pi\\end{cases}\\] (15 marks)",
       "ans": "The period is 2π, so L = π.<br><b>a<sub>0</sub>:</b>\\[a_0=\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)dx=\\frac1\\pi\\int_0^\\pi1\\,dx=1\\]<b>a<sub>n</sub>:</b>\\[a_n=\\frac1\\pi\\int_0^\\pi\\cos nx\\,dx=\\frac1\\pi\\left[\\frac{\\sin nx}n\\right]_0^\\pi=0\\]because \\(\\sin n\\pi=0\\).<br><b>b<sub>n</sub>:</b>\\[b_n=\\frac1\\pi\\int_0^\\pi\\sin nx\\,dx=-\\frac1{n\\pi}\\left[\\cos nx\\right]_0^\\pi\\]\\[b_n=\\frac{1-\\cos n\\pi}{n\\pi}=\\frac{1-(-1)^n}{n\\pi}\\]So \\(b_n=0\\) for even n, and \\(b_n=\\frac2{n\\pi}\\) for odd n.<br><b>Series:</b>\\[f(x)=\\frac{a_0}2+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)\\]\\[=\\frac12+\\frac2\\pi\\left(\\sin x+\\frac{\\sin3x}3+\\frac{\\sin5x}5+\\dots\\right)\\]\\[=\\frac12+\\sum_{k=1}^{\\infty}\\frac2{(2k-1)\\pi}\\sin(2k-1)x\\]At the jump x = 0 the series gives \\(\\frac12\\), the average of 0 and 1. (L10, Example 1)"
      }
     ]
    }
   ]
  }
 ]
};
