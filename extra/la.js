// Practice questions written for Study Deck (not the professor's), per lecture.
window.EXTRA = window.EXTRA || {};
EXTRA.la = {
 "1": [
  {
   "q": "Find the order and the degree of \\((y''')^4+(y')^6+y^8=x\\).",
   "o": [
    [
     "order 3, degree 8",
     "The 8 is the power of y itself, which is not a derivative at all."
    ],
    [
     "order 3, degree 4",
     "Correct. The highest derivative is \\(y'''\\) and the exponent written on it is 4."
    ],
    [
     "order 4, degree 3",
     "Exchanged: the three primes give the order, and the exponent 4 gives the degree."
    ],
    [
     "order 3, degree 6",
     "The 6 is on \\(y'\\), the first derivative, which is lower than \\(y'''\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which of these equations is linear?",
   "o": [
    [
     "\\(y''+\\sin y=0\\)",
     "y is inside the sine, so this term is not of the first degree in y."
    ],
    [
     "\\(yy''+y'=x\\)",
     "The coefficient of \\(y''\\) is y, but a coefficient must be a function of x only."
    ],
    [
     "\\(x^2y''+y'\\sin x=e^xy\\)",
     "Correct. The coefficients \\(x^2\\), \\(\\sin x\\) and \\(-e^x\\) depend on x only, and y has no power."
    ],
    [
     "\\(y''+(y')^2=x\\)",
     "The first derivative is squared, and property 1 needs all derivatives of the first degree."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which of these linear equations is non-homogeneous?",
   "o": [
    [
     "\\(y''=3y-xy'\\)",
     "Collect: \\(y''+xy'-3y=0\\). The right side is 0, so it is homogeneous."
    ],
    [
     "\\(xy'=y\\sin x\\)",
     "Collect: \\(xy'-y\\sin x=0\\). Every term contains y or its derivative, so it is homogeneous."
    ],
    [
     "\\(dy=x^2y\\,dx\\)",
     "Divide by dx: \\(y'-x^2y=0\\), which has the right side 0 and is homogeneous."
    ],
    [
     "\\(y'=xy+x\\)",
     "Correct. Collect: \\(y'-xy=x\\). The term x has no y, so \\(f(x)=x\\ne0\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "The heat type equation \\(\\frac{\\partial u}{\\partial t}=\\frac{\\partial^2u}{\\partial x^2}\\) is",
   "o": [
    [
     "PDE, order 2, degree 1",
     "Correct. The independent variables are t and x, and the highest derivative is \\(\\frac{\\partial^2u}{\\partial x^2}\\) with exponent 1."
    ],
    [
     "PDE, order 1, degree 2",
     "The 2 in \\(\\frac{\\partial^2u}{\\partial x^2}\\) counts differentiations; it is the order, not a power."
    ],
    [
     "ODE, order 2, degree 1",
     "u is differentiated with respect to t and with respect to x, two independent variables, so it is a PDE."
    ],
    [
     "PDE, order 3, degree 1",
     "The orders 1 and 2 of the two sides were added. The order is the highest one only."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which DE has the implicit solution \\(x^2+y^2=25\\)?",
   "o": [
    [
     "\\(\\frac{dy}{dx}=\\frac xy\\)",
     "Differentiating gives \\(2x+2yy'=0\\); the minus sign was lost when 2x moved to the other side."
    ],
    [
     "\\(\\frac{dy}{dx}=-\\frac xy\\)",
     "Correct. Differentiate both sides: \\(2x+2y\\frac{dy}{dx}=0\\), so \\(\\frac{dy}{dx}=-\\frac xy\\)."
    ],
    [
     "\\(\\frac{dy}{dx}=-\\frac yx\\)",
     "The fraction is upside down: from \\(2yy'=-2x\\) we divide by 2y, not by 2x."
    ],
    [
     "\\(\\frac{dy}{dx}=2x+2y\\)",
     "Here \\(y^2\\) was differentiated as 2y without the factor \\(\\frac{dy}{dx}\\), and the parts were added."
    ]
   ],
   "a": 1
  },
  {
   "q": "For which positive m is \\(y=x^m\\) a solution of \\(x^2y''-2y=0\\) (x > 0)?",
   "o": [
    [
     "m = 1",
     "Then \\(y''=0\\), so the left side is \\(-2x\\), which is not 0."
    ],
    [
     "\\(m=\\sqrt2\\)",
     "This solves \\(m^2=2\\), which comes from writing \\(y''\\) as \\(m^2x^{m-2}\\) instead of \\(m(m-1)x^{m-2}\\)."
    ],
    [
     "m = 2",
     "Correct. \\(m(m-1)=2\\) gives m = 2 or −1. With \\(y=x^2\\): \\(x^2\\cdot2-2x^2=0\\)."
    ],
    [
     "m = 3",
     "Then \\(y''=6x\\) and the left side is \\(6x^3-2x^3=4x^3\\), which is not 0 for x > 0."
    ]
   ],
   "a": 2
  },
  {
   "q": "Classify \\(\\frac{d^2x}{dt^2}+t^2x=\\cos t\\), where x is a function of t.",
   "o": [
    [
     "order 2, degree 1, linear, non-homogeneous",
     "Correct. The independent variable is t: the coefficient \\(t^2\\) has t only and \\(f(t)=\\cos t\\ne0\\)."
    ],
    [
     "order 2, degree 1, nonlinear",
     "The square is on t, the independent variable, so \\(t^2x\\) is an allowed linear term."
    ],
    [
     "order 2, degree 2, linear, non-homogeneous",
     "The exponent of \\(\\frac{d^2x}{dt^2}\\) is 1; the 2 in the symbol is the order."
    ],
    [
     "order 2, degree 1, linear, homogeneous",
     "\\(\\cos t\\) has no x in it, so it stays on the right side and f is not 0."
    ]
   ],
   "a": 0
  },
  {
   "q": "A DE has order 3 and degree 2. Which equation can it be?",
   "o": [
    [
     "\\((y'')^3+y=0\\)",
     "This has order 2 and degree 3, the two numbers exchanged."
    ],
    [
     "\\(y'''+(y')^2=x\\)",
     "Order 3 is right, but the exponent of \\(y'''\\) is 1; the square is on \\(y'\\)."
    ],
    [
     "\\(y'''+y^2=0\\)",
     "Order 3 is right, but the square is on y, so the degree is 1."
    ],
    [
     "\\((y''')^2+y''=x\\)",
     "Correct. The highest derivative is \\(y'''\\) (order 3) and it is squared (degree 2)."
    ]
   ],
   "a": 3
  },
  {
   "q": "The slide prints \\(\\ln x+e^{y/x}+5=0\\) as a solution of \\(xy'=y+xe^{y/x}\\). With \\(u=\\frac yx\\) the DE becomes \\(xu'=e^u\\). Which solution is right?",
   "o": [
    [
     "\\(\\ln x+e^{u}+5=0\\)",
     "Differentiating gives \\(\\frac1x+e^uu'=0\\), so \\(xu'=-e^{-u}\\), which is not \\(e^u\\)."
    ],
    [
     "\\(\\ln x+e^{-u}+5=0\\)",
     "Correct. Differentiating gives \\(\\frac1x-e^{-u}u'=0\\), so \\(xu'=e^u\\)."
    ],
    [
     "\\(\\ln x-e^{-u}+5=0\\)",
     "Differentiating gives \\(\\frac1x+e^{-u}u'=0\\), so \\(xu'=-e^{u}\\): the sign is wrong."
    ],
    [
     "\\(\\ln x-e^{u}+5=0\\)",
     "Differentiating gives \\(\\frac1x-e^uu'=0\\), so \\(xu'=e^{-u}\\), not \\(e^u\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "Written in the form \\(a_1\\frac{dy}{dx}+a_0y=f(x)\\), the DE \\(x\\,dy=(3y+x^2)dx\\) has",
   "o": [
    [
     "\\(a_1=x,\\ a_0=3,\\ f(x)=x^2\\)",
     "3y was moved to the left without changing its sign: it must become \\(-3y\\)."
    ],
    [
     "\\(a_1=1,\\ a_0=-3,\\ f(x)=x^2\\)",
     "The x that multiplies dy was lost; the coefficient of \\(\\frac{dy}{dx}\\) is x."
    ],
    [
     "\\(a_1=x,\\ a_0=-3,\\ f(x)=x^2\\)",
     "Correct. Divide by dx, then move only the y term to the left side: \\(x\\frac{dy}{dx}-3y=x^2\\)."
    ],
    [
     "\\(a_1=x,\\ a_0=-3-x^2,\\ f(x)=0\\)",
     "\\(x^2\\) is not multiplied by y, so it cannot be part of \\(a_0\\); it is f(x)."
    ]
   ],
   "a": 2
  },
  {
   "q": "A DE that contains \\(\\left(\\frac{d^2y}{dx^2}\\right)^3\\) as its highest derivative term can still be linear.",
   "o": [
    [
     "True",
     "Property 1 says that y and all its derivatives are of the first degree. A power 3 on a derivative breaks it."
    ],
    [
     "False",
     "Correct. Degree 3 means a derivative with the power 3, and a linear DE allows only the first degree."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which statement about \\(y=Ce^{-x}\\) and the DE \\(y'+y=0\\) is right?",
   "o": [
    [
     "It is a solution only for C = 1",
     "C is not limited: \\(y'=-Ce^{-x}\\), and \\(y'+y=0\\) whatever C is."
    ],
    [
     "It is a solution only for C = 0",
     "C = 0 gives y = 0, which is one solution, but every other C also satisfies the DE."
    ],
    [
     "It is not a solution",
     "The derivative is \\(-Ce^{-x}\\); its minus sign makes the sum with y equal to 0, so it is a solution."
    ],
    [
     "It is a solution for every constant C",
     "Correct. \\(y'=-Ce^{-x}\\), so \\(y'+y=0\\) and the constant C cancels whatever its value is."
    ]
   ],
   "a": 3
  }
 ],
 "2": [
  {
   "q": "Solve the IVP \\(\\frac{dy}{dx}=3x^2y,\\ y(0)=2\\).",
   "o": [
    [
     "\\(y=e^{x^3}+2\\)",
     "The constant was added after removing the ln; it must multiply: \\(e^{x^3+c}=Ce^{x^3}\\)."
    ],
    [
     "\\(y=e^{2x^3}\\)",
     "At \\(x=0\\) this is 1, so the condition \\(y(0)=2\\) is not satisfied."
    ],
    [
     "\\(y=2e^{x^3}\\)",
     "Correct. \\(\\ln|y|=x^3+c\\), so \\(y=Ce^{x^3}\\), and \\(y(0)=C=2\\). The condition fixes the constant."
    ],
    [
     "\\(y=2e^{6x}\\)",
     "\\(3x^2\\) was differentiated to 6x instead of integrated to \\(x^3\\)."
    ]
   ],
   "a": 2
  },
  {
   "q": "Solve \\(\\frac{dy}{dx}=\\frac{x^2+y^2}{xy}\\).",
   "o": [
    [
     "\\(y^2=x^2\\ln|x|+Cx^2\\)",
     "\\(\\frac{u^2}2=\\ln|x|+c\\) must be multiplied by 2; the 2 in front of the ln was lost."
    ],
    [
     "\\(y^2=2x^2\\ln|x|+Cx^2\\)",
     "Correct. \\(x\\frac{du}{dx}=\\frac{1+u^2}u-u=\\frac1u\\), so \\(\\frac{u^2}2=\\ln|x|+c\\). Multiply by 2 and by the square of x."
    ],
    [
     "\\(\\frac12\\ln(1+u^2)=\\ln|x|+c,\\ u=\\frac yx\\)",
     "This separates \\(x\\frac{du}{dx}=\\frac{1+u^2}u\\); the u from \\(\\frac{dy}{dx}=u+x\\frac{du}{dx}\\) was not subtracted."
    ],
    [
     "\\(y^2=2\\ln|x|+C\\)",
     "After \\(u^2=2\\ln|x|+C\\) only the left side was multiplied by \\(x^2\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "Solve the IVP \\(\\frac{dy}{dx}=(x+y)^2,\\ y(0)=0\\).",
   "o": [
    [
     "\\(y=\\tan x\\)",
     "\\(u=\\tan x\\) is right, but \\(u=x+y\\), so x must still be subtracted."
    ],
    [
     "\\(y=\\tan x+x\\)",
     "From \\(x+y=\\tan x\\) we get \\(y=\\tan x-x\\); the sign of x was not changed."
    ],
    [
     "\\(y=\\frac{(x+y)^3}3\\)",
     "\\((x+y)^2\\) was integrated as if y were a constant; first use \\(u=x+y\\)."
    ],
    [
     "\\(y=\\tan x-x\\)",
     "Correct. \\(u=x+y\\): \\(\\frac{du}{1+u^2}=dx\\), \\(\\tan^{-1}u=x+c\\), and \\(c=0\\). So x + y = tan x."
    ]
   ],
   "a": 3
  },
  {
   "q": "Solve \\(\\frac{dy}{dx}=y^2-1\\).",
   "o": [
    [
     "\\(\\frac12\\ln\\left|\\frac{y-1}{y+1}\\right|=x+c\\)",
     "Correct. \\(\\frac1{y^2-1}=\\frac{1/2}{y-1}-\\frac{1/2}{y+1}\\), then integrate each part. The two ln terms join into one fraction."
    ],
    [
     "\\(\\frac12\\ln|y^2-1|=x+c\\)",
     "Both fractions were taken with a plus sign; for \\(y=-1\\) the constant B is \\(-\\frac12\\)."
    ],
    [
     "\\(\\tan^{-1}y=x+c\\)",
     "The inverse tangent belongs to \\(\\frac1{y^2+1}\\); here the sign is minus and it factors."
    ],
    [
     "\\(\\frac14\\ln\\left|\\frac{y-1}{y+1}\\right|=x+c\\)",
     "\\(\\frac14\\) is for \\(y^2-4\\) (roots 2 and −2, distance 4). Here the distance is 2, so it is \\(\\frac12\\)."
    ]
   ],
   "a": 0
  },
  {
   "q": "Solve the IVP \\(\\frac{dy}{dx}=\\frac yx+1,\\ y(1)=2\\) with \\(u=\\frac yx\\) (x &gt; 0).",
   "o": [
    [
     "\\(y=\\ln x+2\\)",
     "This is u, not y: \\(u=\\ln x+2\\) and \\(y=ux\\) must still be formed."
    ],
    [
     "\\(y=x\\ln x+2\\)",
     "When \\(u=\\ln x+2\\) is multiplied by x, the constant 2 is multiplied too."
    ],
    [
     "\\(y=x\\ln x+2x\\)",
     "Correct. \\(x\\frac{du}{dx}=1\\), \\(u=\\ln x+c\\), \\(u(1)=2\\) gives \\(c=2\\). Then multiply all of u by x."
    ],
    [
     "\\(y=2x\\)",
     "Its derivative is 2, but \\(\\frac yx+1=3\\); it satisfies the condition only."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which substitution makes \\(\\frac{dy}{dx}=x+y\\) separable, and what is the result?",
   "o": [
    [
     "\\(u=\\frac yx\\), giving \\(x\\frac{du}{dx}=1\\)",
     "x + y is not a function of \\(\\frac yx\\): its degree is 1, not 0."
    ],
    [
     "\\(u=x+y\\), giving \\(\\frac{du}{dx}=1+u\\)",
     "Correct. \\(\\frac{du}{dx}=1+\\frac{dy}{dx}=1+u\\), so \\(\\ln|1+x+y|=x+c\\). The new DE has only u on the right side."
    ],
    [
     "\\(u=x+y\\), giving \\(\\frac{du}{dx}=u\\)",
     "The derivative of x inside u is 1 and it was left out."
    ],
    [
     "no substitution, it is already separable",
     "x + y is a sum, and a sum is not a product of an x part and a y part."
    ]
   ],
   "a": 1
  },
  {
   "q": "For \\(\\frac{dy}{dx}=\\sqrt{y-4x+3}\\) the right substitution gives",
   "o": [
    [
     "\\(\\frac{du}{dx}=\\sqrt u+3\\)",
     "The constant 3 has derivative 0. The number that appears is the coefficient of x, −4."
    ],
    [
     "\\(\\frac{du}{dx}=\\sqrt u+4\\)",
     "The coefficient of x is −4, so its derivative is −4, not +4."
    ],
    [
     "\\(\\frac{du}{dx}=-4\\sqrt u\\)",
     "The derivatives are added, not multiplied: \\(\\frac{du}{dx}=\\frac{dy}{dx}-4\\)."
    ],
    [
     "\\(\\frac{du}{dx}=\\sqrt u-4\\)",
     "Correct. \\(u=y-4x+3\\), so \\(\\frac{du}{dx}=\\frac{dy}{dx}-4\\) and \\(\\frac{dy}{dx}=\\sqrt u\\). The DE is now separable."
    ]
   ],
   "a": 3
  },
  {
   "q": "Solve \\(y\\frac{dx}{dy}=x+y\\).",
   "o": [
    [
     "\\(x=y(\\ln|y|+C)\\)",
     "Correct. With \\(u=\\frac xy\\): \\(\\frac{dx}{dy}=u+y\\frac{du}{dy}=u+1\\), so \\(u=\\ln|y|+C\\). Then multiply by y to get x."
    ],
    [
     "\\(x=y(C-\\ln|y|)\\)",
     "There is no minus sign: \\(y\\frac{du}{dy}=1\\), so the ln is positive."
    ],
    [
     "\\(y=x(\\ln|x|+C)\\)",
     "This solves \\(x\\frac{dy}{dx}=x+y\\); x and y were exchanged. The derivative in the question is dx/dy."
    ],
    [
     "\\(x=\\ln|y|+C\\)",
     "This is \\(u=\\frac xy\\); it must be multiplied by y to get x."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which DE is homogeneous (can be written \\(\\frac{dy}{dx}=f\\left(\\frac yx\\right)\\))?",
   "o": [
    [
     "\\((x+y^2)dx+xy\\,dy=0\\)",
     "The term x has degree 1 while \\(y^2\\) and xy have degree 2."
    ],
    [
     "\\((x+y+1)dx+x\\,dy=0\\)",
     "The constant 1 has degree 0 while x and y have degree 1."
    ],
    [
     "\\((x^2+y^2)dx-xy\\,dy=0\\)",
     "Correct. All the terms have degree 2, so \\(\\frac{dy}{dx}=\\frac{1+u^2}u\\) with \\(u=\\frac yx\\)."
    ],
    [
     "\\((x^2y+y)dx+x^3dy=0\\)",
     "\\(x^2y\\) and \\(x^3\\) have degree 3, but the single y has degree 1."
    ]
   ],
   "a": 2
  },
  {
   "q": "Given \\(\\frac{dy}{dx}=y\\ln x\\) and \\(y(1)=1\\), find \\(y(e)\\).",
   "o": [
    [
     "1",
     "The +1 of the condition was forgotten: with \\(\\ln y=x\\ln x-x\\) we get \\(\\ln y(e)=0\\)."
    ],
    [
     "e",
     "Correct. \\(\\ln y=x\\ln x-x+c\\), \\(0=-1+c\\), \\(c=1\\). At \\(x=e\\): \\(\\ln y=e-e+1=1\\). So y is e to the power 1."
    ],
    [
     "\\(e^e\\)",
     "This uses \\(\\int\\ln x\\,dx=x\\ln x\\) and forgets the \\(-x\\) of the integration by parts."
    ],
    [
     "\\(e^{1/e-1}\\)",
     "\\(\\ln x\\) was differentiated to \\(\\frac1x\\) instead of integrated by parts."
    ]
   ],
   "a": 1
  },
  {
   "q": "A student solves \\(\\frac{dy}{dx}=xy\\): (1) \\(\\frac{dy}y=x\\,dx\\), (2) \\(\\ln|y|=\\frac{x^2}2+c\\), (3) \\(y=e^{x^2/2}+c\\). Where is the first mistake?",
   "o": [
    [
     "Step 1",
     "Dividing by y and multiplying by dx separates the variables; this step is right."
    ],
    [
     "Step 2",
     "\\(\\int\\frac{dy}y=\\ln|y|\\) and \\(\\int x\\,dx=\\frac{x^2}2\\), with one constant; this step is right."
    ],
    [
     "There is no mistake",
     "Test it: the derivative of \\(e^{x^2/2}+c\\) is \\(xe^{x^2/2}\\), which is not xy unless \\(c=0\\)."
    ],
    [
     "Step 3",
     "Correct. \\(e^{x^2/2+c}=e^c\\,e^{x^2/2}\\), so the constant multiplies: \\(y=Ce^{x^2/2}\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "Solve \\(\\frac{dy}{dx}=\\frac{x-y}{x+y}\\).",
   "o": [
    [
     "\\(x^2-2xy-y^2=C\\)",
     "Correct. Differentiate: \\(2x-2y-2xy'-2yy'=0\\), so \\(y'=\\frac{x-y}{x+y}\\). It is the given DE again."
    ],
    [
     "\\(x^2-y^2=C\\)",
     "This solves \\(y'=\\frac xy\\); the terms with xy are missing."
    ],
    [
     "\\(x^2+2xy-y^2=C\\)",
     "Differentiating gives \\(y'=\\frac{x+y}{y-x}\\); the sign of the xy term is wrong."
    ],
    [
     "\\((x-y)^2=C\\)",
     "This gives \\(y'=1\\) only; the numerator alone was used."
    ]
   ],
   "a": 0
  }
 ],
 "3": [
  {
   "q": "Solve the IVP \\((2xy+1)dx+(x^2+4y^3)dy=0\\), \\(y(1)=1\\).",
   "o": [
    [
     "\\(x^2y+x+4y^4=6\\)",
     "\\(\\int4y^3dy=y^4\\), not \\(4y^4\\). The derivative of this answer would not give N back."
    ],
    [
     "\\(x^2y+y^4=2\\)",
     "The 1 in M was not integrated: \\(\\int1\\,dx=x\\) is missing."
    ],
    [
     "\\(x^2y+x+y^4=3\\)",
     "Correct. \\(f=x^2y+x+h(y)\\), \\(h=y^4\\). At (1, 1): \\(1+1+1=3\\). The equation is exact because both derivatives are 2x."
    ],
    [
     "\\(x^2y+x+y^4=0\\)",
     "The condition was not used. Putting x = 1, y = 1 gives 3, not 0."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which of these equations is exact?",
   "o": [
    [
     "\\(y\\,dx-x\\,dy=0\\)",
     "\\(M_y=1\\) but \\(N_x=-1\\). It needs a factor such as \\(\\frac1{x^2}\\). The two derivatives have opposite signs."
    ],
    [
     "\\((y+2x)dx+(x+2y)dy=0\\)",
     "Correct. \\(M_y=1\\) and \\(N_x=1\\). The solution is \\(x^2+xy+y^2=C\\). The two partial derivatives are equal."
    ],
    [
     "\\((x^2+y^2)dx+xy\\,dy=0\\)",
     "\\(M_y=2y\\) but \\(N_x=y\\): not equal. One is twice the other, so the test fails."
    ],
    [
     "\\(2y\\,dx+x\\,dy=0\\)",
     "\\(M_y=2\\) but \\(N_x=1\\): not equal. The coefficients would have to be the same number."
    ]
   ],
   "a": 1
  },
  {
   "q": "An integrating factor of the form \\(\\mu(y)\\) for \\(y\\,dx+3x\\,dy=0\\) is",
   "o": [
    [
     "\\(\\mu=y^2\\)",
     "Correct. \\(B=\\frac{1-3}y=-\\frac2y\\), \\(\\mu=e^{\\int\\frac2ydy}=y^2\\). Then \\(y^3dx+3xy^2dy=d(xy^3)\\). We divided by M, so this is case (II)."
    ],
    [
     "\\(\\mu=y^{-2}\\)",
     "The minus of case (II) was forgotten: the power is \\(-\\int B\\,dy=+2\\ln y\\)."
    ],
    [
     "\\(\\mu=2y\\)",
     "\\(e^{2\\ln y}\\) is \\(y^2\\), not \\(2y\\). A number in front of ln becomes a power, not a multiplier."
    ],
    [
     "\\(\\mu=y^3\\)",
     "With \\(y^3\\): \\(M_y=4y^3\\) and \\(N_x=3y^3\\), still not exact. The power is one too high."
    ]
   ],
   "a": 0
  },
  {
   "q": "\\(\\frac{x\\,dy-y\\,dx}{x^2}\\) is the exact differential of",
   "o": [
    [
     "\\(\\frac xy\\)",
     "\\(d\\left(\\frac xy\\right)=\\frac{y\\,dx-x\\,dy}{y^2}\\): different sign and different denominator."
    ],
    [
     "\\(xy\\)",
     "\\(d(xy)=x\\,dy+y\\,dx\\), with a plus and no denominator. It is the product, not the quotient."
    ],
    [
     "\\(\\tan^{-1}\\frac yx\\)",
     "Its differential has \\(x^2+y^2\\) in the denominator, not \\(x^2\\)."
    ],
    [
     "\\(\\frac yx\\)",
     "Correct. The quotient rule gives \\(d\\left(\\frac yx\\right)=\\frac{x\\,dy-y\\,dx}{x^2}\\). It is one of the common exact forms."
    ]
   ],
   "a": 3
  },
  {
   "q": "Solve \\(\\frac{dy}{dx}=\\frac1{x+e^y}\\).",
   "o": [
    [
     "\\(x=e^y+C\\)",
     "The term -x was dropped. The DE is \\(\\frac{dx}{dy}-x=e^y\\) and needs \\(\\mu=e^{-y}\\)."
    ],
    [
     "\\(x=e^y(y+C)\\)",
     "Correct. Linear in x: \\(\\frac{dx}{dy}-x=e^y\\), \\(\\mu=e^{-y}\\), \\(xe^{-y}=\\int1\\,dy=y+C\\). Turn the fraction over to see that x is the function."
    ],
    [
     "\\(x=ye^y+C\\)",
     "C must be multiplied by \\(e^y\\) too, when \\(xe^{-y}=y+C\\) is solved for x."
    ],
    [
     "\\(x=\\frac12e^{y}+Ce^{-y}\\)",
     "This solves \\(\\frac{dx}{dy}+x=e^y\\); here the x term is negative."
    ]
   ],
   "a": 1
  },
  {
   "q": "Solve \\(y'+y=y^2\\) with \\(y\\ne0\\).",
   "o": [
    [
     "\\(y=1+Ce^x\\)",
     "This is \\(u=\\frac1y\\). The last step back to y is missing."
    ],
    [
     "\\(y=\\frac1{1+Ce^{-x}}\\)",
     "The sign of p was not changed: the DE in u is \\(u'-u=-1\\), whose homogeneous part is \\(Ce^{x}\\)."
    ],
    [
     "\\(y=\\frac1{1+Ce^x}\\)",
     "Correct. \\(u=\\frac1y\\), \\(u'-u=-1\\), \\(\\mu=e^{-x}\\), \\(ue^{-x}=e^{-x}+C\\), so \\(u=1+Ce^x\\). Then turn u over to get y."
    ],
    [
     "\\(y=\\frac1{Ce^x-1}\\)",
     "Sign mistake: \\(\\int-e^{-x}dx=+e^{-x}\\), so u is \\(1+Ce^x\\). The number 1 must be positive."
    ]
   ],
   "a": 2
  },
  {
   "q": "For the Bernoulli DE \\(y'+\\frac yx=\\frac x{y^2}\\), the substitution and the new DE are",
   "o": [
    [
     "\\(u=y^3,\\ u'+\\frac3xu=3x\\)",
     "Correct. \\(\\frac x{y^2}=xy^{-2}\\), so \\(n=-2\\) and \\(1-n=3\\). Both p and q are multiplied by 3."
    ],
    [
     "\\(u=y^{-1},\\ u'-\\frac1xu=-x\\)",
     "This takes n = 2. The \\(y^2\\) is in the denominator, so \\(n=-2\\)."
    ],
    [
     "\\(u=y^3,\\ u'+\\frac1xu=x\\)",
     "The substitution is right, but p and q must both be multiplied by 3."
    ],
    [
     "\\(u=y^{-3},\\ u'-\\frac3xu=-3x\\)",
     "\\(1-n=1-(-2)=+3\\), so the power is 3, not -3. Subtracting a negative number adds it."
    ]
   ],
   "a": 0
  },
  {
   "q": "Write \\(2xy'+4y=x^3\\) (\\(x\\gt0\\)) in the standard form \\(y'+p(x)y=q(x)\\). Its integrating factor \\(\\mu=e^{\\int p\\,dx}\\) is",
   "o": [
    [
     "\\(\\mu=e^{4x}\\)",
     "This takes p = 4 without dividing by 2x."
    ],
    [
     "\\(\\mu=x^4\\)",
     "This takes \\(p=\\frac4x\\). Dividing by 2x gives \\(p=\\frac2x\\). Only the x was divided out, not the 2."
    ],
    [
     "\\(\\mu=2x\\)",
     "\\(e^{2\\ln x}=x^2\\), not \\(2x\\). The 2 becomes a power, not a multiplier."
    ],
    [
     "\\(\\mu=x^2\\)",
     "Correct. Divide by 2x: \\(y'+\\frac2xy=\\frac{x^2}2\\), so \\(\\mu=e^{2\\ln x}=x^2\\). The coefficient of \\(y'\\) must be 1 before p is read."
    ]
   ],
   "a": 3
  },
  {
   "q": "Solve the IVP \\(y'+2y=4\\), \\(y(0)=5\\).",
   "o": [
    [
     "\\(y=2+5e^{-2x}\\)",
     "At x = 0 this gives 7. The constant is \\(C=5-2=3\\)."
    ],
    [
     "\\(y=2+3e^{-2x}\\)",
     "Correct. \\(\\mu=e^{2x}\\), \\(ye^{2x}=2e^{2x}+C\\), and \\(5=2+C\\) gives C = 3. The constant is found from the condition at x = 0."
    ],
    [
     "\\(y=2+3e^{2x}\\)",
     "The sign of the power is wrong: dividing by \\(e^{2x}\\) gives \\(Ce^{-2x}\\)."
    ],
    [
     "\\(y=4+e^{-2x}\\)",
     "\\(\\int4e^{2x}dx=2e^{2x}\\), so the constant part is 2, not 4. Integrating the exponential divides by 2."
    ]
   ],
   "a": 1
  },
  {
   "q": "Solve the IVP \\(xy'+y=3x^2\\), \\(y(1)=2\\).",
   "o": [
    [
     "\\(y=x^2+1\\)",
     "C was not divided by x. From \\(xy=x^3+C\\) the second term is \\(\\frac Cx\\)."
    ],
    [
     "\\(y=3x-\\frac1x\\)",
     "The right side was not integrated correctly: \\(\\int3x^2dx=x^3\\)."
    ],
    [
     "\\(y=x^2+\\frac1x\\)",
     "Correct. \\(\\frac d{dx}(xy)=3x^2\\), \\(xy=x^3+C\\), and \\(2=1+C\\) gives C = 1. The left side is already the derivative of a product."
    ],
    [
     "\\(y=x^2+\\frac2x\\)",
     "The value 2 is y(1), not C. Substituting: \\(1\\cdot2=1+C\\), so C = 1."
    ]
   ],
   "a": 2
  },
  {
   "q": "The DE \\(y'+\\frac yx=x^2y^2\\), as written, is",
   "o": [
    [
     "linear in y",
     "The right side has \\(y^2\\), so it is not of the first degree in y."
    ],
    [
     "separable",
     "\\(x^2y^2-\\frac yx\\) cannot be written as a function of x times a function of y."
    ],
    [
     "homogeneous",
     "\\(x^2y^2-\\frac yx\\) is not a function of \\(\\frac yx\\) alone. The product \\(x^2y^2\\) cannot be written with the ratio only."
    ],
    [
     "Bernoulli",
     "Correct. \\(p=\\frac1x\\), \\(q=x^2\\), \\(n=2\\); the substitution is \\(u=y^{-1}\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "Solve \\(y''+y'=2\\) by putting \\(u=y'\\).",
   "o": [
    [
     "\\(y=2x+C_1e^{-x}+C_2\\)",
     "Correct. \\(u'+u=2\\), \\(u=2+Ce^{-x}\\); integrating gives \\(2x+C_1e^{-x}+C_2\\). Two integrations give two constants."
    ],
    [
     "\\(y=2+Ce^{-x}\\)",
     "This is \\(u=y'\\). It still has to be integrated to get y."
    ],
    [
     "\\(y=2x+C_1e^{x}+C_2\\)",
     "\\(\\mu=e^x\\), so after dividing u contains \\(e^{-x}\\), not \\(e^x\\)."
    ],
    [
     "\\(y=x^2+C_1x+C_2\\)",
     "This solves \\(y''=2\\); the term y' was ignored."
    ]
   ],
   "a": 0
  }
 ],
 "4": [
  {
   "q": "For \\((n+1)^2+(n+2)^2+\\dots+(2n)^2\\), what is the sum when n = 3?",
   "o": [
    [
     "91",
     "This is \\(1^2+2^2+\\dots+6^2\\); the sum must start at n + 1 = 4."
    ],
    [
     "14",
     "This is \\(1^2+2^2+3^2\\); here the terms go from 4 to 6."
    ],
    [
     "77",
     "Correct. The terms are \\(4^2+5^2+6^2=77\\), and the formula agrees: \\(\\frac{3\\cdot7\\cdot22}6=77\\)."
    ],
    [
     "52",
     "This is \\(4^2+6^2\\); the middle term \\(5^2\\) was left out."
    ]
   ],
   "a": 2
  },
  {
   "q": "From \\(P_k\\) to \\(P_{k+1}\\) in \\((n+1)^2+\\dots+(2n)^2\\), which change is right?",
   "o": [
    [
     "Remove \\((k+1)^2\\), add \\((2k+1)^2\\) and \\((2k+2)^2\\)",
     "Correct. The new sum starts at \\((k+2)^2\\) and ends at \\((2k+2)^2\\)."
    ],
    [
     "Keep all terms and add only \\((2k+2)^2\\)",
     "The first term also depends on n, and \\((2k+1)^2\\) is missing too."
    ],
    [
     "Remove \\((k+1)^2\\) and add only \\((2k+2)^2\\)",
     "Between \\((2k)^2\\) and \\((2k+2)^2\\) there is one more square, \\((2k+1)^2\\)."
    ],
    [
     "Keep all terms and add \\((2k+1)^2\\) and \\((2k+2)^2\\)",
     "The new sum starts at \\((k+2)^2\\), so the old first term \\((k+1)^2\\) must go."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which formula gives \\(3+7+11+\\dots+(4n-1)\\) for all n?",
   "o": [
    [
     "\\(n(n+2)\\)",
     "It gives 3 for n = 1 but 8 for n = 2, while 3 + 7 = 10."
    ],
    [
     "\\(n(2n+1)\\)",
     "Correct. n = 1 gives 3, n = 2 gives 10, and \\(k(2k+1)+(4k+3)=(k+1)(2k+3)\\)."
    ],
    [
     "\\(3n^2\\)",
     "It gives 3 for n = 1 but 12 for n = 2, while 3 + 7 = 10."
    ],
    [
     "\\(n(4n-1)\\)",
     "This is n times the last term; for n = 2 it gives 14 instead of 10."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the proof that \\(5+9+13+\\dots+(4n+1)=n(2n+3)\\), what is \\(k(2k+3)+(4k+5)\\) after factoring?",
   "o": [
    [
     "\\((k+1)(2k+3)\\)",
     "It expands to \\(2k^2+5k+3\\); the second bracket must also move to k + 1."
    ],
    [
     "\\((k+5)(2k+1)\\)",
     "It expands to \\(2k^2+11k+5\\), so the middle term is wrong."
    ],
    [
     "\\((k+1)(2k+4)\\)",
     "It expands to \\(2k^2+6k+4\\); 2(k + 1) + 3 is 2k + 5."
    ],
    [
     "\\((k+1)(2k+5)\\)",
     "Correct. The sum is \\(2k^2+7k+5=(k+1)(2k+5)\\), the right side for k + 1."
    ]
   ],
   "a": 3
  },
  {
   "q": "Assume \\(7^k-1=6m\\). Which line correctly proves that \\(7^{k+1}-1\\) is a multiple of 6?",
   "o": [
    [
     "\\(7(6m+1)-1=42m+6=6(7m+1)\\)",
     "Correct. From the hypothesis \\(7^k=6m+1\\), and then \\(7^{k+1}=7\\cdot7^k\\)."
    ],
    [
     "\\(7(6m)-1=42m-1\\)",
     "\\(7^k\\) is \\(6m+1\\), not \\(6m\\); and 42m − 1 is not a multiple of 6."
    ],
    [
     "\\(6m+7=6(m+1)+1\\)",
     "7 was added, but the next power needs multiplying: \\(7^{k+1}=7\\cdot7^k\\)."
    ],
    [
     "\\(7^{k+1}-1=6(m+1)\\)",
     "This only states a result; for k = 1, m = 1 it gives 12, but \\(7^2-1=48\\)."
    ]
   ],
   "a": 0
  },
  {
   "q": "The formula \\(1+3+\\dots+(2n-1)=n^2+2\\) is tested by induction. What happens?",
   "o": [
    [
     "The base case works, but the step fails",
     "It is the reverse: at n = 1 the formula gives 3 and the sum is 1."
    ],
    [
     "Both pieces fail for this formula",
     "The step is fine: the extra 2 stays on both sides."
    ],
    [
     "The step works, but the base case fails",
     "Correct. \\((k^2+2)+(2k+1)=(k+1)^2+2\\) works, but at n = 1 it says 1 = 3."
    ],
    [
     "Both pieces work, so the formula is true",
     "At n = 1 the left side is 1 and the right side is 3."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is the maximum number of regions made by 6 straight lines in the plane?",
   "o": [
    [
     "21",
     "This is 1 + 2 + ... + 6; the first region, before any line, was forgotten."
    ],
    [
     "12",
     "This would be 2 regions for each line, but the nth line adds n regions."
    ],
    [
     "64",
     "This is \\(2^6\\), doubling each time; the real numbers are 2, 4, 7, 11, 16, 22."
    ],
    [
     "22",
     "Correct. \\(\\frac{6^2+6+2}2=\\frac{44}2=22\\), or 1 + (1 + 2 + ... + 6) = 22."
    ]
   ],
   "a": 3
  },
  {
   "q": "A convex polygon has 10 vertices. How many diagonals does it have?",
   "o": [
    [
     "70",
     "The factor one half was forgotten; every diagonal was counted from both ends."
    ],
    [
     "35",
     "Correct. Put n = 10 in the diagonals formula: \\(\\frac12\\cdot10\\cdot(10-3)=35\\)."
    ],
    [
     "45",
     "This is \\(\\frac12\\cdot10\\cdot9\\): it counts the 10 sides as diagonals too."
    ],
    [
     "60",
     "This is \\(\\frac12\\cdot10\\cdot12\\), from \\(n+2\\) in place of \\(n-3\\); the formula has a minus."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the proof that \\((1+x)^n\\ge1+nx\\), why must \\(1+x\\) be positive?",
   "o": [
    [
     "So that the term \\(kx^2\\) is not negative",
     "\\(kx^2\\ge0\\) is true for every real x, because it is a square times a positive k."
    ],
    [
     "So that we never divide by zero in the step",
     "There is no division in this proof; that condition belongs to the geometric sum."
    ],
    [
     "So that multiplying both sides by \\(1+x\\) keeps the direction of the inequality",
     "Correct. Multiplying by a negative number would turn ≥ into ≤."
    ],
    [
     "So that the base case n = 1 is true",
     "For n = 1 both sides are 1 + x, equal for every x."
    ]
   ],
   "a": 2
  },
  {
   "q": "Use \\(1^3+2^3+\\dots+n^3=\\frac{n^2(n+1)^2}4\\) to find \\(1^3+2^3+\\dots+6^3\\).",
   "o": [
    [
     "441",
     "Correct. Put n = 6 in the formula for cubes: \\(\\frac{36\\cdot49}4=9\\cdot49=441\\)."
    ],
    [
     "91",
     "This is the sum of the first 6 squares, \\(\\frac{6\\cdot7\\cdot13}6\\)."
    ],
    [
     "1764",
     "This is \\(36\\cdot49\\); the division by 4 was forgotten."
    ],
    [
     "225",
     "This is the sum for n = 5 only, \\(\\frac{25\\cdot36}4\\): the term \\(6^3\\) is missing."
    ]
   ],
   "a": 0
  },
  {
   "q": "The sum \\(1+x+x^2+\\dots+x^n\\) with x = 3 and n = 4 is",
   "o": [
    [
     "40",
     "This uses \\(3^4\\) in place of \\(3^{n+1}=3^5\\), so the last term 81 is missing."
    ],
    [
     "121",
     "Correct. By the geometric sum formula \\(\\frac{3^5-1}{3-1}=\\frac{242}2=121\\)."
    ],
    [
     "242",
     "The division by x − 1 = 2 was forgotten."
    ],
    [
     "120",
     "The first term 1 was left out: 3 + 9 + 27 + 81 = 120."
    ]
   ],
   "a": 1
  },
  {
   "q": "After writing \\(P_k\\) and \\(P_{k+1}\\), what is the usual <b>first</b> line of the proof of the step for a sum?",
   "o": [
    [
     "Both sides of \\(P_{k+1}\\) written as equal, then simplified to 0 = 0",
     "That starts from what must be proved, so it assumes the goal."
    ],
    [
     "Left side of \\(P_k\\), with k replaced by 1",
     "This repeats the base case and does not reach k + 1."
    ],
    [
     "Right side of \\(P_k\\) multiplied by k + 1",
     "The new term is added to a sum; nothing is multiplied by k + 1."
    ],
    [
     "Left side of \\(P_{k+1}\\), with the first k terms replaced by the right side of \\(P_k\\)",
     "Correct. The hypothesis replaces the old sum, and the new term stays beside it."
    ]
   ],
   "a": 3
  }
 ],
 "5": [
  {
   "q": "Find the value of \\(\\begin{vmatrix}5&2&0\\\\1&3&4\\\\0&6&1\\end{vmatrix}\\).",
   "o": [
    [
     "\\(-103\\)",
     "This is \\(-105+2\\): the second term of the first row must be subtracted."
    ],
    [
     "\\(133\\)",
     "The first 2×2 determinant was taken as \\(3+24=27\\). It is \\(3-24=-21\\)."
    ],
    [
     "\\(-107\\)",
     "Correct. By the first row, whose last element is 0: \\(5(3-24)-2(1-0)+0=-105-2=-107\\)."
    ],
    [
     "\\(107\\)",
     "The size of the number is right, but \\(3-24\\) is negative, so the result is negative."
    ]
   ],
   "a": 2
  },
  {
   "q": "If \\(\\begin{vmatrix}x&2\\\\8&x\\end{vmatrix}=9\\), then x is",
   "o": [
    [
     "\\(\\pm5\\)",
     "Correct. Expand and compare with the right side: \\(x^2-16=9\\), so \\(x^2=25\\) and \\(x=\\pm5\\)."
    ],
    [
     "5 only",
     "\\((-5)^2\\) is also 25, so −5 is a second solution."
    ],
    [
     "\\(\\pm4\\)",
     "This solves \\(x^2-16=0\\). The right side here is 9, not 0."
    ],
    [
     "25",
     "25 is the value of \\(x^2\\); the square root was not taken."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which condition does NOT force the determinant of a 3×3 matrix to be zero?",
   "o": [
    [
     "Two columns are equal",
     "Two equal columns always give 0, the same as two equal rows."
    ],
    [
     "One row is three times another row",
     "Take the 3 out and two equal rows are left, so the determinant is 0."
    ],
    [
     "One column consists entirely of zeros",
     "Expand along that column: every term is 0, so the determinant is 0."
    ],
    [
     "One element of the main diagonal is zero",
     "Correct. It forces 0 only in a triangular or diagonal matrix. In general other products remain."
    ]
   ],
   "a": 3
  },
  {
   "q": "A and B are 3×3 matrices with \\(|A|=4\\) and \\(|B|=-2\\). Then \\(|A^2B^{-1}|=\\)",
   "o": [
    [
     "\\(8\\)",
     "The size is right, but dividing 16 by −2 gives a negative number."
    ],
    [
     "\\(-8\\)",
     "Correct. The power comes out and the inverse divides: \\(|A|^2\\cdot\\frac{1}{|B|}=16\\cdot\\left(-\\frac12\\right)=-8\\)."
    ],
    [
     "\\(-32\\)",
     "This is \\(16\\cdot(-2)\\): the inverse of B was treated as B."
    ],
    [
     "\\(-4\\)",
     "The square was taken as a double: this uses \\(2|A|=8\\) in place of \\(|A|^2=16\\)."
    ]
   ],
   "a": 1
  },
  {
   "q": "If \\(\\begin{vmatrix}a&b&c\\\\d&e&f\\\\g&h&i\\end{vmatrix}=5\\), then \\(\\begin{vmatrix}a&b&c\\\\d+2a&e+2b&f+2c\\\\g&h&i\\end{vmatrix}=\\)",
   "o": [
    [
     "\\(5\\)",
     "Correct. Twice row 1 was added to row 2, and that does not change a determinant."
    ],
    [
     "\\(10\\)",
     "Row 2 was not multiplied by 2; a multiple of another row was added to it."
    ],
    [
     "\\(15\\)",
     "This adds 5 + 2·5. The added part gives a determinant with two proportional rows, which is 0."
    ],
    [
     "\\(0\\)",
     "The new row 2 is not a multiple of row 1, so nothing forces the value to be 0."
    ]
   ],
   "a": 0
  },
  {
   "q": "For which k is the matrix \\(\\begin{bmatrix}k&6\\\\2&3\\end{bmatrix}\\) singular?",
   "o": [
    [
     "\\(k=1\\)",
     "This comes from \\(6k=2\\cdot3\\): the numbers were not paired along the diagonals."
    ],
    [
     "\\(k=9\\)",
     "This comes from \\(2k=6\\cdot3\\): k stands on the diagonal with 3, not with 2."
    ],
    [
     "\\(k=-4\\)",
     "This comes from \\(3k+12=0\\), but the second product is subtracted."
    ],
    [
     "\\(k=4\\)",
     "Correct. A singular matrix has determinant zero, so \\(3k-12=0\\) and \\(k=4\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "In the diagonal rule for a 3×3 determinant, which of these products is taken with a minus sign?",
   "o": [
    [
     "\\(a_{11}a_{22}a_{33}\\)",
     "This is the main diagonal itself, the first of the three plus products."
    ],
    [
     "\\(a_{12}a_{23}a_{31}\\)",
     "It goes down to the right, starting from the second column, so it is a plus product."
    ],
    [
     "\\(a_{12}a_{21}a_{33}\\)",
     "Correct. It lies on a diagonal going down to the left, so it is subtracted."
    ],
    [
     "\\(a_{13}a_{21}a_{32}\\)",
     "It goes down to the right, starting from the third column, so it is a plus product."
    ]
   ],
   "a": 2
  },
  {
   "q": "The cofactor of the element 4 in \\(\\begin{bmatrix}1&2&3\\\\0&5&4\\\\6&7&8\\end{bmatrix}\\) is",
   "o": [
    [
     "\\(-5\\)",
     "This is the minor \\((1)(7)-(2)(6)\\). The place (2, 3) has a minus, so the cofactor is +5."
    ],
    [
     "\\(5\\)",
     "Correct. The minor is \\(\\begin{vmatrix}1&2\\\\6&7\\end{vmatrix}=-5\\) and the sign is \\((-1)^{5}\\), so the cofactor is 5."
    ],
    [
     "\\(10\\)",
     "This deletes column 2. The element 4 stands in row 2 and column 3."
    ],
    [
     "\\(30\\)",
     "This deletes row 1. The element 4 stands in row 2, so row 2 must be deleted."
    ]
   ],
   "a": 1
  },
  {
   "q": "Solve \\(\\begin{vmatrix}1&0&x\\\\2&1&3\\\\x&0&4\\end{vmatrix}=0\\).",
   "o": [
    [
     "\\(x=\\pm2\\)",
     "Correct. Expand along column 2: \\(1\\cdot(4-x^2)=0\\), so \\(x=\\pm2\\)."
    ],
    [
     "\\(x=2\\) only",
     "\\(x=-2\\) also gives \\(4-x^2=0\\), so one solution is missing."
    ],
    [
     "\\(x=\\pm4\\)",
     "The equation is \\(x^2=4\\); 4 is the square of x, not x."
    ],
    [
     "There is no real solution",
     "That would be the case for \\(4+x^2=0\\), but the second product is subtracted."
    ]
   ],
   "a": 0
  },
  {
   "q": "Reduce \\(\\begin{vmatrix}1&2&3\\\\2&5&8\\\\-1&1&4\\end{vmatrix}\\) to triangular form. Its value is",
   "o": [
    [
     "\\(20\\)",
     "This multiplies the diagonal 1, 5, 4 before making the zeros. The rule needs a triangular matrix."
    ],
    [
     "\\(7\\)",
     "This stops after column 1, at the diagonal 1, 1, 7. There is still a 3 below the diagonal in column 2."
    ],
    [
     "\\(-1\\)",
     "No rows were interchanged, so nothing changes the sign."
    ],
    [
     "\\(1\\)",
     "Correct. \\(R_2-2R_1\\), \\(R_3+R_1\\), then \\(R_3-3R_2\\) gives the diagonal 1, 1, 1."
    ]
   ],
   "a": 3
  },
  {
   "q": "For every square matrix A, \\(|-A|=-|A|\\).",
   "o": [
    [
     "True",
     "It holds only when the size n is odd, because \\(|-A|=(-1)^n|A|\\)."
    ],
    [
     "False",
     "Correct. For a 2×2 matrix \\(|-A|=(-1)^2|A|=|A|\\). The sign changes only when n is odd."
    ]
   ],
   "a": 1
  },
  {
   "q": "A is a 2×2 matrix with \\(|A|=6\\). Then \\(|3A^{-1}|=\\)",
   "o": [
    [
     "\\(\\frac12\\)",
     "This is \\(3\\cdot\\frac16\\). The 3 multiplies two rows, so it gives \\(3^2=9\\)."
    ],
    [
     "\\(54\\)",
     "This is \\(9\\cdot6\\). The determinant of the inverse is \\(\\frac16\\), not 6."
    ],
    [
     "\\(\\frac32\\)",
     "Correct. Two rows give \\(3^2\\) and the inverse gives one sixth: \\(3^2\\cdot\\frac{1}{6}=\\frac96=\\frac32\\)."
    ],
    [
     "\\(\\frac{1}{18}\\)",
     "This is \\(\\frac{1}{3\\cdot6}\\): it is the determinant neither of \\(3A^{-1}\\) nor of \\((3A)^{-1}\\), which is \\(\\frac{1}{54}\\)."
    ]
   ],
   "a": 2
  }
 ],
 "6": [
  {
   "q": "In a 3×3 system \\(D=5\\) and \\(D_x=0\\). Then",
   "o": [
    [
     "the system has no solution",
     "No solution can happen only when \\(D=0\\). Here \\(D=5\\)."
    ],
    [
     "\\(x=0\\) and the solution is unique",
     "Correct. \\(D\\ne0\\) gives a unique solution, with \\(x=0/5=0\\)."
    ],
    [
     "the system has infinitely many solutions",
     "This can happen only when \\(D=0\\). A zero \\(D_x\\) alone does not cause it."
    ],
    [
     "\\(x=5\\) and the solution is unique",
     "Zero divided by five is zero: the fraction is \\(D_x/D=0/5\\), not 5."
    ]
   ],
   "a": 1
  },
  {
   "q": "For which k does the system \\(kx+2y=1,\\ 8x+ky=3\\) NOT have a unique solution?",
   "o": [
    [
     "\\(k=\\pm4\\)",
     "Correct. The solution is not unique when D is zero: \\(D=k^2-16=0\\) gives \\(k=4\\) or \\(k=-4\\)."
    ],
    [
     "\\(k=4\\) only",
     "The negative root is missing: \\(k=-4\\) also makes \\(k^2-16\\) zero."
    ],
    [
     "\\(k=0\\)",
     "Zero for k does not make D zero: \\(D=-16\\ne0\\), so the solution is unique."
    ],
    [
     "\\(k=16\\)",
     "16 is the value of the square \\(k^2\\), not of k. At \\(k=16\\), \\(D=240\\ne0\\)."
    ]
   ],
   "a": 0
  },
  {
   "q": "For a system of two equations \\(D=-4,\\ D_x=12,\\ D_y=-2\\). The solution is",
   "o": [
    [
     "\\(x=3,\\ y=-\\frac12\\)",
     "Both signs are wrong: 12 over −4 is −3, and −2 over −4 is plus one half."
    ],
    [
     "\\(x=-\\frac13,\\ y=2\\)",
     "The fractions are upside down: D must be below."
    ],
    [
     "\\(x=-48,\\ y=8\\)",
     "The determinants were multiplied by D. The rule divides by D."
    ],
    [
     "\\(x=-3,\\ y=\\frac12\\)",
     "Correct. Each determinant is divided by D: \\(x=\\frac{12}{-4}=-3\\) and \\(y=\\frac{-2}{-4}=\\frac12\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "All the constants of a 3×3 system are 0 and \\(D\\ne0\\). The solution is",
   "o": [
    [
     "\\(x=y=z=1\\)",
     "Putting 1 for every unknown gives the sum of the coefficients, which is not 0 in every equation when \\(D\\ne0\\)."
    ],
    [
     "infinitely many solutions",
     "With zero constants this happens only when \\(D=0\\)."
    ],
    [
     "\\(x=y=z=0\\)",
     "Correct. Each of \\(D_x,D_y,D_z\\) has a column of zeros, so each is 0."
    ],
    [
     "no solution",
     "Zeros for all the unknowns always satisfy such a system, so a solution exists."
    ]
   ],
   "a": 2
  },
  {
   "q": "13 items, pens and notebooks, cost 34 pounds. A pen costs 2 and a notebook costs 3. With \\(p+n=13\\) and \\(2p+3n=34\\), the numbers are",
   "o": [
    [
     "\\(p=8,\\ n=5\\)",
     "The numbers were exchanged. The cost would be \\(16+15=31\\), not 34."
    ],
    [
     "\\(p=5,\\ n=8\\)",
     "Correct. The three determinants are \\(D=1\\), \\(D_p=39-34=5\\), \\(D_n=34-26=8\\)."
    ],
    [
     "\\(p=-5,\\ n=-8\\)",
     "The sign of D was reversed. \\(D=(1)(3)-(1)(2)=1\\), and a number of items is positive."
    ],
    [
     "\\(p=6,\\ n=7\\)",
     "The sum is 13, but the cost would be \\(12+21=33\\), not 34."
    ]
   ],
   "a": 1
  },
  {
   "q": "The Gauss-Jordan method is finished when the coefficient part of the joint matrix has become",
   "o": [
    [
     "a unit (identity) matrix",
     "Correct. Then the last column holds the unknowns and they are read off directly."
    ],
    [
     "an upper triangular matrix",
     "That is the end of Gaussian elimination; back-substitution is still needed."
    ],
    [
     "a zero matrix",
     "Row operations cannot turn the coefficients of a uniquely solvable system into zeros."
    ],
    [
     "a symmetric matrix",
     "Symmetry says nothing about the unknowns being separated from each other."
    ]
   ],
   "a": 0
  },
  {
   "q": "The joint matrix is \\(\\begin{bmatrix}1&2&5\\\\3&4&11\\end{bmatrix}\\) (last column = constants). After \\(R_2-3R_1\\) row 2 is",
   "o": [
    [
     "\\(0,\\ -2,\\ 11\\)",
     "The operation acts on the whole row, so the constant must change too: \\(11-3(5)=-4\\)."
    ],
    [
     "\\(0,\\ 10,\\ 26\\)",
     "Here 3 times row 1 was added after the first element. It must be subtracted everywhere."
    ],
    [
     "\\(0,\\ 2,\\ 4\\)",
     "This is \\(3R_1-R_2\\), the subtraction in the reversed order."
    ],
    [
     "\\(0,\\ -2,\\ -4\\)",
     "Correct. Subtract three times row 1, element by element: \\(3-3=0\\), \\(4-6=-2\\), \\(11-15=-4\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "For 100 equations the book prefers Gauss elimination to Cramer's rule because",
   "o": [
    [
     "Cramer's rule gives a wrong answer for large n",
     "The rule is exact for every n. The problem is the time it needs."
    ],
    [
     "Gauss elimination needs no divisions",
     "It does need them. The count \\(\\frac{n^3}{3}+n^2-\\frac n3\\) includes multiplications and divisions."
    ],
    [
     "it needs about 343 300 operations, not about \\(10^{162}\\)",
     "Correct. Cramer's rule grows like \\(n^2\\times n!\\), Gauss only like \\(n^3/3\\)."
    ],
    [
     "Cramer's rule works only for \\(n\\le3\\)",
     "It was published for an arbitrary number of unknowns; it is only slow for large n."
    ]
   ],
   "a": 2
  },
  {
   "q": "A student solves \\(x+2y=5\\) and \\(4y-x=1\\) by Cramer's rule. The correct D (order x, y) is",
   "o": [
    [
     "\\(-9\\)",
     "This uses the row 4, −1 for the second equation. The order must be x, y, so the row is −1, 4."
    ],
    [
     "\\(6\\)",
     "Correct. The second row is −1, 4, so \\(D=(1)(4)-(2)(-1)=6\\)."
    ],
    [
     "\\(2\\)",
     "This is \\(4-2\\): minus times minus was missed in \\(-(2)(-1)\\)."
    ],
    [
     "\\(18\\)",
     "This is \\(D_x=(5)(4)-(2)(1)\\), with the constants in column 1."
    ]
   ],
   "a": 1
  },
  {
   "q": "The system \\(x+y=3,\\ 2x+2y=8\\) has",
   "o": [
    [
     "no solution",
     "Correct. \\(D=0\\), and the second equation says \\(x+y=4\\), which contradicts \\(x+y=3\\)."
    ],
    [
     "the solution \\(x=0,\\ y=0\\)",
     "Zeros give \\(0=3\\) in the first equation, which is false."
    ],
    [
     "infinitely many solutions",
     "That would need the second constant to be 6, so that both equations are the same."
    ],
    [
     "the unique solution \\(x=1,\\ y=2\\)",
     "It satisfies the first equation only: \\(2+4=6\\), not 8."
    ]
   ],
   "a": 0
  },
  {
   "q": "For \\(x+2z=7,\\ y-z=-1,\\ 2x+y=4\\) (order x, y, z), \\(D_z\\) is",
   "o": [
    [
     "\\(3\\)",
     "This is the value of z after the division, \\(D_z/D=\\frac{-9}{-3}\\)."
    ],
    [
     "\\(-3\\)",
     "This is D, the determinant of the coefficients: \\(1(0+1)+2(0-2)=-3\\)."
    ],
    [
     "\\(19\\)",
     "This is \\(5+14\\). The last 2×2 determinant is \\(0-2=-2\\), so the term is −14."
    ],
    [
     "\\(-9\\)",
     "Correct. The constants 7, −1, 4 replace the third column: \\(1(4+1)-0+7(0-2)=5-14=-9\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "Two rows of a system are interchanged (the equations are written in another order). In Cramer's rule",
   "o": [
    [
     "D changes its sign, so the solution changes its sign",
     "D does change its sign, but every \\(D_x,D_y\\) changes too, so the fractions stay."
    ],
    [
     "D becomes 0",
     "An interchange only changes the sign of a determinant; it cannot make a nonzero value 0."
    ],
    [
     "D and all the other determinants change sign, so the solution stays",
     "Correct. Minus over minus is plus: the solution does not depend on the order of the equations."
    ],
    [
     "nothing changes, not even D",
     "Interchanging two rows changes the sign of a determinant (Lecture 5)."
    ]
   ],
   "a": 2
  }
 ],
 "7": [
  {
   "q": "Solve the IVP \\(y''+4y=0,\\ y(0)=3,\\ y'(0)=8\\).",
   "o": [
    [
     "\\(y=3\\cos2x+8\\sin2x\\)",
     "The derivative of \\(\\sin2x\\) gives a factor 2, so the second condition is \\(2c_2=8\\), not \\(c_2=8\\)."
    ],
    [
     "\\(y=3\\cos2x+4\\sin2x\\)",
     "Correct. \\(\\lambda=\\pm2i\\); \\(y(0)=c_1=3\\) and \\(y'(0)=2c_2=8\\), so the constants are 3 and 4."
    ],
    [
     "\\(y=4\\cos2x+3\\sin2x\\)",
     "The constants are exchanged. At x = 0 the cos term is 1 and the sin term is 0, so \\(c_1=y(0)\\)."
    ],
    [
     "\\(y=3e^{2x}+4e^{-2x}\\)",
     "The roots are \\(\\pm2i\\), imaginary, so the solution has cos and sin. Also this gives 7 at x = 0."
    ]
   ],
   "a": 1
  },
  {
   "q": "Solve the IVP \\(y''-6y'+9y=0,\\ y(0)=2,\\ y'(0)=7\\).",
   "o": [
    [
     "\\(y=(2+7x)e^{3x}\\)",
     "The product rule was forgotten: \\(y'(0)=3c_1+c_2\\), so \\(c_2=7-6=1\\), not 7."
    ],
    [
     "\\(y=(2+13x)e^{3x}\\)",
     "Sign mistake in the last step: from \\(6+c_2=7\\) we subtract 6, we do not add it."
    ],
    [
     "\\(y=(2+x)e^{3x}\\)",
     "Correct. The root 3 is repeated, \\(c_1=2\\), and \\(y'(0)=3c_1+c_2=7\\) gives \\(c_2=1\\)."
    ],
    [
     "\\(y=2e^{3x}+\\frac13e^{-3x}\\)",
     "This treats the roots as 3 and -3. But \\(\\lambda^2-6\\lambda+9=(\\lambda-3)^2\\), one root twice."
    ]
   ],
   "a": 2
  },
  {
   "q": "Solve the boundary-value problem \\(y''-4y'+4y=0,\\ y(0)=1,\\ y(1)=0\\).",
   "o": [
    [
     "\\(y=(1-x)e^{2x}\\)",
     "Correct. \\(y=(c_1+c_2x)e^{2x}\\), \\(c_1=1\\), and \\((1+c_2)e^2=0\\) gives \\(c_2=-1\\). The root 2 is repeated, so the x term is there."
    ],
    [
     "\\(y=(1-2x)e^{2x}\\)",
     "This is the answer for \\(y'(0)=0\\), an initial condition. The second condition here is at x = 1."
    ],
    [
     "\\(y=e^{2x}\\)",
     "It satisfies the first condition only; at x = 1 it gives \\(e^2\\), which is not 0."
    ],
    [
     "\\(y=(1+x)e^{2x}\\)",
     "At x = 1 this gives \\(2e^2\\). The equation \\(1+c_2=0\\) gives a negative constant."
    ]
   ],
   "a": 0
  },
  {
   "q": "The boundary-value problem \\(y''+y=0,\\ y(0)=0,\\ y(\\pi)=1\\) has",
   "o": [
    [
     "the solution \\(y=\\sin x\\)",
     "\\(\\sin\\pi=0\\), so the second condition fails: it asks for the value 1 at that point."
    ],
    [
     "the solution \\(y=-\\cos x\\)",
     "At \\(\\pi\\) it does give 1, but at 0 it gives -1, so the first condition fails."
    ],
    [
     "infinitely many solutions \\(y=c\\sin x\\)",
     "That would be the case for \\(y(\\pi)=0\\). Every one of these functions is 0 at \\(\\pi\\), not 1."
    ],
    [
     "no solution",
     "Correct. \\(y(0)=0\\) gives \\(c_1=0\\), then \\(y(\\pi)=c_2\\sin\\pi=0\\), which can never be 1."
    ]
   ],
   "a": 3
  },
  {
   "q": "Solve \\((D^4-16)y=0\\).",
   "o": [
    [
     "\\(y=(c_1+c_2x)e^{2x}+(c_3+c_4x)e^{-2x}\\)",
     "This is for \\((\\lambda^2-4)^2=0\\), the lecture example with \\(-8D^2\\). Here \\(\\lambda^4-16=(\\lambda^2-4)(\\lambda^2+4)\\)."
    ],
    [
     "\\(y=c_1e^{2x}+c_2e^{-2x}+c_3\\cos2x+c_4\\sin2x\\)",
     "Correct. \\((\\lambda^2-4)(\\lambda^2+4)=0\\) gives the four roots \\(\\pm2\\) and \\(\\pm2i\\)."
    ],
    [
     "\\(y=c_1e^{2x}+c_2e^{-2x}\\)",
     "Only the real roots were used. A fourth order DE needs four constants; the roots \\(\\pm2i\\) are missing."
    ],
    [
     "\\(y=c_1e^{4x}+c_2e^{-4x}+c_3\\cos4x+c_4\\sin4x\\)",
     "From \\(\\lambda^4=16\\) we get \\(\\lambda^2=\\pm4\\) and then the numbers 2, not 4."
    ]
   ],
   "a": 1
  },
  {
   "q": "Solve \\((D^4+9D^2)y=0\\).",
   "o": [
    [
     "\\(y=c_1\\cos3x+c_2\\sin3x\\)",
     "The factor \\(\\lambda^2\\) was cancelled, so the root 0, which comes twice, is lost."
    ],
    [
     "\\(y=c_1+c_2\\cos3x+c_3\\sin3x\\)",
     "The root 0 is repeated twice, so it gives a constant and also a term with x. Four constants are needed."
    ],
    [
     "\\(y=c_1+c_2x+c_3\\cos3x+c_4\\sin3x\\)",
     "Correct. \\(\\lambda^2(\\lambda^2+9)=0\\): the root 0 twice gives \\(c_1+c_2x\\), and \\(\\pm3i\\) gives cos and sin."
    ],
    [
     "\\(y=c_1+c_2x+c_3e^{3x}+c_4e^{-3x}\\)",
     "This takes \\(\\lambda^2-9=0\\). With the plus sign the roots are \\(\\pm3i\\), so cos and sin appear."
    ]
   ],
   "a": 2
  },
  {
   "q": "The general solution of \\((D-2)^3y=0\\) is",
   "o": [
    [
     "\\(y=(c_1+c_2x+c_3x^2)e^{2x}\\)",
     "Correct. The root 2 comes three times, so the solutions are \\(e^{2x}\\), \\(xe^{2x}\\) and \\(x^2e^{2x}\\)."
    ],
    [
     "\\(y=c_1e^{2x}+c_2xe^{2x}\\)",
     "This is enough for a root repeated twice. Here the root comes three times and the order is 3."
    ],
    [
     "\\(y=c_1e^{2x}+c_2e^{4x}+c_3e^{6x}\\)",
     "The power 3 means the same root three times, not the multiples 2, 4 and 6 of the root."
    ],
    [
     "\\(y=(c_1+c_2x+c_3x^2)e^{-2x}\\)",
     "The sign of the root is wrong: \\(\\lambda-2=0\\) gives +2 in the exponential."
    ]
   ],
   "a": 0
  },
  {
   "q": "Solve \\(y'''-6y''+11y'-6y=0\\).",
   "o": [
    [
     "\\(y=c_1e^{-x}+c_2e^{-2x}+c_3e^{-3x}\\)",
     "The signs are reversed. Test \\(\\lambda=-1\\): \\(-1-6-11-6=-24\\), not 0."
    ],
    [
     "\\(y=c_1e^x+c_2xe^x+c_3e^{6x}\\)",
     "The product of these roots is 6, but their sum is 8, and it must be 6. The root 1 is not repeated."
    ],
    [
     "\\(y=c_1+c_2e^{2x}+c_3e^{3x}\\)",
     "The first root is 1, not 0. The root 0 is possible only when the constant term is missing."
    ],
    [
     "\\(y=c_1e^x+c_2e^{2x}+c_3e^{3x}\\)",
     "Correct. \\(\\lambda=1\\) is a root, and the rest is \\(\\lambda^2-5\\lambda+6=(\\lambda-2)(\\lambda-3)\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which is a particular solution of \\(y''-2y'+y=6e^x\\)?",
   "o": [
    [
     "\\(y_p=6e^x\\)",
     "\\(e^x\\) is part of \\(y_c\\) (the root 1 is repeated), so the left side becomes 0, not \\(6e^x\\)."
    ],
    [
     "\\(y_p=3x^2e^x\\)",
     "Correct. For \\(Ax^2e^x\\) the left side is \\(2Ae^x\\), so \\(2A=6\\) and \\(A=3\\)."
    ],
    [
     "\\(y_p=6xe^x\\)",
     "\\(xe^x\\) is also part of \\(y_c\\) because the root 1 is repeated, so the left side is again 0."
    ],
    [
     "\\(y_p=6x^2e^x\\)",
     "The left side becomes \\(12e^x\\). The derivative of \\(x^2\\) gives a factor 2 that must be divided out."
    ]
   ],
   "a": 1
  },
  {
   "q": "The general solution of \\(y''+4y=12\\) is",
   "o": [
    [
     "\\(y=c_1\\cos2x+c_2\\sin2x\\)",
     "This is \\(y_c\\) only; it gives 0 on the right side. The particular solution must be added."
    ],
    [
     "\\(y=c_1\\cos2x+c_2\\sin2x+12\\)",
     "A constant 12 gives \\(4\\cdot12=48\\) on the left. The constant must satisfy \\(4A=12\\)."
    ],
    [
     "\\(y=c_1\\cos2x+c_2\\sin2x+3\\)",
     "Correct. \\(y_c\\) comes from \\(\\lambda=\\pm2i\\), and \\(y_p=3\\) because \\(0+4\\cdot3=12\\)."
    ],
    [
     "\\(y=c_1e^{2x}+c_2e^{-2x}+3\\)",
     "The particular part is right, but \\(\\lambda^2+4=0\\) has imaginary roots, so \\(y_c\\) has cos and sin."
    ]
   ],
   "a": 2
  },
  {
   "q": "The characteristic roots of a third order homogeneous DE are \\(0\\) and \\(-1\\pm i\\). Its solution is",
   "o": [
    [
     "\\(y=c_1+c_2e^{-x}+c_3e^{x}\\)",
     "This uses the roots 0, -1 and 1. The i means cos and sin, not another real exponential."
    ],
    [
     "\\(y=e^{-x}(c_1+c_2\\cos x+c_3\\sin x)\\)",
     "The factor \\(e^{-x}\\) belongs only to the complex pair. The root 0 gives a constant alone."
    ],
    [
     "\\(y=c_1+c_2\\cos x+c_3\\sin x\\)",
     "The real part -1 of the pair was dropped; cos and sin must be multiplied by \\(e^{-x}\\)."
    ],
    [
     "\\(y=c_1+e^{-x}(c_2\\cos x+c_3\\sin x)\\)",
     "Correct. The root 0 gives the constant; for the pair \\(\\alpha=-1\\) and \\(\\beta=1\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which pair of functions is linearly independent?",
   "o": [
    [
     "\\(e^{3x}\\) and \\(xe^{3x}\\)",
     "Correct. Their ratio is x, which is not a constant, so neither is a constant multiple of the other."
    ],
    [
     "\\(\\sin x\\) and \\(-2\\sin x\\)",
     "The second is -2 times the first, a constant multiple, so they are dependent."
    ],
    [
     "\\(e^{x}\\) and \\(e^{x+1}\\)",
     "\\(e^{x+1}=e\\cdot e^x\\), and e is a constant number, so the second is a constant multiple of the first."
    ],
    [
     "\\(x^3\\) and \\(5x^3\\)",
     "Their ratio is the constant 5, like the book's example \\(x^2\\) and \\(5x^2\\), so they are dependent."
    ]
   ],
   "a": 0
  }
 ],
 "8": [
  {
   "q": "The product \\(\\begin{bmatrix}1\\\\2\\end{bmatrix}\\begin{bmatrix}3&4\\end{bmatrix}\\) is",
   "o": [
    [
     "\\(11\\)",
     "This is the product in the other order, row times column: \\(3+8\\)."
    ],
    [
     "\\(\\begin{bmatrix}3&4\\\\6&8\\end{bmatrix}\\)",
     "Correct. (2×1)(1×2) gives 2×2: each element of the column times each element of the row."
    ],
    [
     "\\(\\begin{bmatrix}3&8\\end{bmatrix}\\)",
     "This multiplies element by element, which is not the matrix product."
    ],
    [
     "not defined",
     "The first has 1 column and the second has 1 row, so the product is defined."
    ]
   ],
   "a": 1
  },
  {
   "q": "The adjugate matrix of A is",
   "o": [
    [
     "the transpose of the matrix of cofactors",
     "Correct. Replace each element by its cofactor and transpose: \\(\\mathrm{adj}\\,A=[A_{ij}]^T\\)."
    ],
    [
     "the matrix of cofactors divided by the determinant",
     "The transpose is missing, and the division belongs to the inverse, not to the adjugate."
    ],
    [
     "the matrix of minors without signs",
     "Minors need the signs \\((-1)^{i+j}\\) to become cofactors, and then a transpose."
    ],
    [
     "the transpose of A",
     "The transpose only exchanges rows and columns; no cofactors are computed."
    ]
   ],
   "a": 0
  },
  {
   "q": "For \\(A=\\begin{bmatrix}3&1&2\\\\5&-4&1\\\\-1&2&1\\end{bmatrix}\\) the cofactor \\(A_{21}\\) is",
   "o": [
    [
     "\\(-3\\)",
     "This is the minor \\((1)(1)-(2)(2)\\). The place (2, 1) has a minus sign, so the cofactor is +3."
    ],
    [
     "\\(-6\\)",
     "This is \\(A_{12}\\): row 1 and column 2 were deleted."
    ],
    [
     "\\(5\\)",
     "This is the element \\(a_{21}\\) itself, not its cofactor."
    ],
    [
     "\\(3\\)",
     "Correct. Delete row 2 and column 1 and use the minus of that place: \\(-\\begin{vmatrix}1&2\\\\2&1\\end{vmatrix}=-(1-4)=3\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "If \\(A=\\begin{bmatrix}1&1\\\\0&1\\end{bmatrix}\\), then \\(A^3=\\)",
   "o": [
    [
     "\\(\\begin{bmatrix}1&1\\\\0&1\\end{bmatrix}\\)",
     "Here each element was raised to the power 3. A power means repeated matrix multiplication."
    ],
    [
     "\\(\\begin{bmatrix}3&3\\\\0&3\\end{bmatrix}\\)",
     "This is \\(3A\\), the sum A + A + A, not the product."
    ],
    [
     "\\(\\begin{bmatrix}1&3\\\\0&1\\end{bmatrix}\\)",
     "Correct. \\(A^2=\\begin{bmatrix}1&2\\\\0&1\\end{bmatrix}\\), and times A once more the corner becomes 3."
    ],
    [
     "\\(\\begin{bmatrix}1&2\\\\0&1\\end{bmatrix}\\)",
     "This is \\(A^2\\). One more multiplication by A is needed."
    ]
   ],
   "a": 2
  },
  {
   "q": "If A is a square matrix with \\(A^2=I\\), then",
   "o": [
    [
     "\\(A=I\\) always",
     "A counterexample is \\(\\begin{bmatrix}0&1\\\\1&0\\end{bmatrix}\\): its square is I but it is not I."
    ],
    [
     "\\(A^{-1}=A\\)",
     "Correct. \\(A\\cdot A=I\\) is exactly the definition of the inverse, with \\(B=A\\)."
    ],
    [
     "A is singular",
     "From \\(|A|^2=|I|=1\\) the determinant is 1 or −1, so A is nonsingular."
    ],
    [
     "\\(A^{-1}=-A\\)",
     "The product would be \\(A\\cdot(-A)=-A^2=-I\\), which is not the identity matrix."
    ]
   ],
   "a": 1
  },
  {
   "q": "A is nonsingular and \\(YA=C\\). Then \\(Y=\\)",
   "o": [
    [
     "\\(CA^{-1}\\)",
     "Correct. Multiply on the right: \\(YAA^{-1}=CA^{-1}\\), so \\(Y=CA^{-1}\\)."
    ],
    [
     "\\(A^{-1}C\\)",
     "This multiplies on the left. It solves \\(AY=C\\), a different equation."
    ],
    [
     "\\(AC^{-1}\\)",
     "C was inverted in place of A. C may even be non-square."
    ],
    [
     "\\(\\frac CA\\)",
     "Division by a matrix is not defined; we multiply by the inverse on the correct side."
    ]
   ],
   "a": 0
  },
  {
   "q": "A is 3×2 and B is 2×3. Which statement is right?",
   "o": [
    [
     "Only AB exists",
     "BA also exists: B has 3 columns and A has 3 rows."
    ],
    [
     "Both exist and both are 3×3",
     "AB is 3×3, but BA is (2×3)(3×2), which is 2×2."
    ],
    [
     "A + B exists",
     "Addition needs the same size, and 3×2 is not the same as 2×3."
    ],
    [
     "AB is 3×3 and BA is 2×2",
     "Correct. Take the outer numbers in each order: 3 and 3, then 2 and 2."
    ]
   ],
   "a": 3
  },
  {
   "q": "The matrix \\(\\begin{bmatrix}1&2\\\\3&k\\end{bmatrix}\\) is nonsingular for",
   "o": [
    [
     "\\(k=6\\) only",
     "At \\(k=6\\) the determinant is 0, so this is the one value that makes it singular."
    ],
    [
     "every \\(k\\ne0\\)",
     "\\(k=6\\) is not 0 but it makes the determinant 0; and \\(k=0\\) gives −6, which is fine."
    ],
    [
     "every \\(k\\ne6\\)",
     "Correct. The determinant is \\(k-6\\), and it must not be 0."
    ],
    [
     "every \\(k\\ne\\frac23\\)",
     "This compares \\(3k\\) with 2. The diagonals are \\(1\\cdot k\\) and \\(2\\cdot3\\)."
    ]
   ],
   "a": 2
  },
  {
   "q": "If \\(A=\\begin{bmatrix}3&4\\\\2&3\\end{bmatrix}\\), then \\((A^T)^{-1}=\\)",
   "o": [
    [
     "\\(\\begin{bmatrix}3&-4\\\\-2&3\\end{bmatrix}\\)",
     "This is \\(A^{-1}\\). The transpose was forgotten."
    ],
    [
     "\\(\\begin{bmatrix}3&-2\\\\-4&3\\end{bmatrix}\\)",
     "Correct. \\(|A|=1\\), \\(A^{-1}=\\begin{bmatrix}3&-4\\\\-2&3\\end{bmatrix}\\), and its transpose is this matrix."
    ],
    [
     "\\(\\begin{bmatrix}3&2\\\\4&3\\end{bmatrix}\\)",
     "This is only the transpose \\(A^T\\). The inverse was not taken."
    ],
    [
     "\\(\\begin{bmatrix}-3&2\\\\4&-3\\end{bmatrix}\\)",
     "The signs were changed on the main diagonal; they change on the other two elements."
    ]
   ],
   "a": 1
  },
  {
   "q": "While reducing \\([A|I]\\), the left part gets a row of zeros. This means that",
   "o": [
    [
     "\\(A^{-1}\\) has a row of zeros",
     "There is no inverse at all, so it cannot have a row of zeros."
    ],
    [
     "the rows must be interchanged and the work continued",
     "An interchange moves the zero row but never removes it, so I cannot be reached."
    ],
    [
     "A is the zero matrix",
     "One zero row after the reduction only says that one row was a combination of the others."
    ],
    [
     "A is singular and has no inverse",
     "Correct. The left part can never become \\(I_n\\), so A is singular."
    ]
   ],
   "a": 3
  },
  {
   "q": "If \\(\\begin{bmatrix}x+y&2\\\\3&x-y\\end{bmatrix}=\\begin{bmatrix}7&2\\\\3&1\\end{bmatrix}\\), then",
   "o": [
    [
     "\\(x=4,\\ y=3\\)",
     "Correct. Equal matrices have equal elements: \\(x+y=7\\) and \\(x-y=1\\)."
    ],
    [
     "\\(x=3,\\ y=4\\)",
     "The sum is right but \\(x-y\\) would be −1, not 1."
    ],
    [
     "\\(x=7,\\ y=1\\)",
     "These are the values of \\(x+y\\) and \\(x-y\\), not of x and y."
    ],
    [
     "\\(x=8,\\ y=6\\)",
     "Adding the equations gives \\(2x=8\\); the division by 2 was forgotten."
    ]
   ],
   "a": 0
  },
  {
   "q": "For which matrices is \\(AA^T\\) symmetric?",
   "o": [
    [
     "only for symmetric A",
     "The proof \\((AA^T)^T=(A^T)^TA^T=AA^T\\) does not use any property of A."
    ],
    [
     "only for nonsingular A",
     "The inverse does not appear in the proof, so a singular A works too."
    ],
    [
     "for every matrix A",
     "Correct. \\((AA^T)^T=(A^T)^TA^T=AA^T\\) for any A. The book writes it \\((PP^T)^T=PP^T\\)."
    ],
    [
     "for no matrix except I",
     "Any example disproves this: \\(\\begin{bmatrix}1&2\\end{bmatrix}\\) times its transpose is the number 5, which is symmetric."
    ]
   ],
   "a": 2
  }
 ],
 "9": [
  {
   "q": "Find \\(L[t^2\\sin t]\\).",
   "o": [
    [
     "\\(\\frac{2-6s^2}{(s^2+1)^3}\\)",
     "The sign was changed as for one t, but \\((-1)^2=1\\) for two."
    ],
    [
     "\\(\\frac{2s}{(s^2+1)^2}\\)",
     "This is the transform of t sin t: only one derivative was taken."
    ],
    [
     "\\(\\frac{6s^2-2}{(s^2+1)^3}\\)",
     "Correct. It is the second derivative of \\(\\frac1{s^2+1}\\), with sign (−1)² = 1."
    ],
    [
     "\\(\\frac2{s^3(s^2+1)}\\)",
     "The transforms of t² and sin t were multiplied, which is not a rule."
    ]
   ],
   "a": 2
  },
  {
   "q": "Find \\(L^{-1}\\left[\\frac{2s+5}{s^2+2s+10}\\right]\\).",
   "o": [
    [
     "\\(e^{-t}(2\\cos3t+\\sin3t)\\)",
     "Correct. The denominator is \\((s+1)^2+9\\) and the top is 2(s + 1) + 3."
    ],
    [
     "\\(e^{-t}(2\\cos3t+3\\sin3t)\\)",
     "The rest 3 is already the ω of the sine, so its coefficient is 1."
    ],
    [
     "\\(e^{-t}\\left(2\\cos3t+\\frac53\\sin3t\\right)\\)",
     "The top was not rewritten with s + 1: 2s + 5 is 2(s + 1) + 3, so the rest is 3."
    ],
    [
     "\\(e^{t}(2\\cos3t+\\sin3t)\\)",
     "The shift has the wrong sign: s + 1 means a = −1."
    ]
   ],
   "a": 0
  },
  {
   "q": "Find \\(L^{-1}\\left[\\frac{s+7}{(s+1)(s-2)}\\right]\\).",
   "o": [
    [
     "\\(3e^{-2t}-2e^{t}\\)",
     "The constants are right but both exponents have the wrong sign."
    ],
    [
     "\\(3e^{2t}-2e^{-t}\\)",
     "Correct. At s = 2 the constant is 9/3 = 3, at s = −1 it is 6/(−3) = −2."
    ],
    [
     "\\(3e^{2t}+2e^{-t}\\)",
     "The second constant is negative: 6 divided by −3 is −2."
    ],
    [
     "\\(-2e^{2t}+3e^{-t}\\)",
     "The two constants were exchanged between the factors."
    ]
   ],
   "a": 1
  },
  {
   "q": "Solve \\(y'+y=2\\), y(0) = 0.",
   "o": [
    [
     "\\(y=2e^{-t}\\)",
     "At t = 0 this gives 2, but the initial value is 0."
    ],
    [
     "\\(y=2-2e^{t}\\)",
     "Then y' + y = −2e^t + 2 − 2e^t, which is not the constant 2."
    ],
    [
     "\\(y=2+2e^{-t}\\)",
     "At t = 0 this gives 4; the sign of the second fraction is wrong."
    ],
    [
     "\\(y=2-2e^{-t}\\)",
     "Correct. \\(Y=\\frac2{s(s+1)}=\\frac2s-\\frac2{s+1}\\), and the answer gives y(0) = 0 as required."
    ]
   ],
   "a": 3
  },
  {
   "q": "Solve \\(y''+9y=0\\), y(0) = 2, y'(0) = 3.",
   "o": [
    [
     "\\(y=2\\cos3t+\\sin3t\\)",
     "Correct. \\(Y=\\frac{2s+3}{s^2+9}\\), and the 3 on top is exactly the ω of the sine."
    ],
    [
     "\\(y=2\\cos3t+3\\sin3t\\)",
     "Its derivative at 0 is 9, not 3: the 3 on top is already used as ω."
    ],
    [
     "\\(y=3\\cos3t+2\\sin3t\\)",
     "Here y(0) = 3: the two initial values were exchanged."
    ],
    [
     "\\(y=2\\cos9t+\\frac13\\sin9t\\)",
     "ω was taken as 9, but s² + 9 has ω² = 9, so ω = 3."
    ]
   ],
   "a": 0
  },
  {
   "q": "For \\(y''+3y'+2y=0\\), y(0) = 1, y'(0) = 4, what is the numerator of \\(Y(s)=\\frac{?}{s^2+3s+2}\\)?",
   "o": [
    [
     "\\(s+4\\)",
     "The term 3y(0) = 3, which comes from the transform of 3y', is missing."
    ],
    [
     "\\(4s+1\\)",
     "The two initial values were exchanged, and the part from 3y' is missing."
    ],
    [
     "\\(s+7\\)",
     "Correct. Moving the initial values to the right gives \\(s\\,y(0)+y'(0)+3y(0)=s+4+3\\)."
    ],
    [
     "\\(-s-7\\)",
     "The initial values change their sign when they move to the other side."
    ]
   ],
   "a": 2
  },
  {
   "q": "If \\(L[f(t)]=\\frac1{s^2+4s+5}\\), then \\(L[e^{2t}f(t)]\\) is",
   "o": [
    [
     "\\(\\frac1{(s+4)^2+1}\\)",
     "The shift was made with s + 2; for \\(e^{2t}\\) we replace s with s − 2."
    ],
    [
     "\\(\\frac1{(s-2)(s^2+4s+5)}\\)",
     "The transform of the exponential was multiplied by F(s) instead of shifting."
    ],
    [
     "\\(\\frac{s-2}{(s-2)^2+1}\\)",
     "This is the transform of \\(e^{2t}\\cos t\\), a different function."
    ],
    [
     "\\(\\frac1{s^2+1}\\)",
     "Correct. \\(F(s)=\\frac1{(s+2)^2+1}\\), and replacing s with s − 2 cancels the shift."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which form is right for the partial fractions of \\(\\frac{s+4}{s(s+3)^2}\\)?",
   "o": [
    [
     "\\(\\frac As+\\frac B{(s+3)^2}\\)",
     "The fraction with the first power of s + 3 is missing, so it cannot fit in general."
    ],
    [
     "\\(\\frac As+\\frac B{s+3}+\\frac C{(s+3)^2}\\)",
     "Correct. A repeated factor needs one fraction for each of its powers."
    ],
    [
     "\\(\\frac As+\\frac B{s+3}+\\frac C{s+3}\\)",
     "Two fractions with the same denominator join into one; the square is lost."
    ],
    [
     "\\(\\frac As+\\frac{Bs+C}{s^2+9}\\)",
     "\\((s+3)^2\\) is not \\(s^2+9\\); this form is for a quadratic without real factors."
    ]
   ],
   "a": 1
  },
  {
   "q": "Find \\(L^{-1}\\left[\\frac5{(s-1)^4}\\right]\\).",
   "o": [
    [
     "\\(5t^3e^t\\)",
     "The division by 3! = 6 was forgotten: the inverse of \\(\\frac6{s^4}\\) is t³."
    ],
    [
     "\\(\\frac5{24}t^4e^t\\)",
     "The power of t is one less than the power of s: 3, not 4."
    ],
    [
     "\\(\\frac56t^3e^t\\)",
     "Correct. \\(L^{-1}\\left[\\frac5{s^4}\\right]=\\frac5{3!}t^3\\), then multiply by e^t for the shift."
    ],
    [
     "\\(\\frac56t^3e^{-t}\\)",
     "The shift has the wrong sign: s − 1 comes from \\(e^{t}\\)."
    ]
   ],
   "a": 2
  },
  {
   "q": "By the definition, \\(L[f]\\) for f(t) = 1 when 0 &lt; t &lt; 2 and f(t) = 0 when t &gt; 2 is",
   "o": [
    [
     "\\(\\frac{1-e^{-2s}}s\\)",
     "Correct. The integral of \\(e^{-st}\\) goes only from 0 to 2."
    ],
    [
     "\\(\\frac1s\\)",
     "This is for f = 1 on the whole interval; here f is 0 after t = 2."
    ],
    [
     "\\(\\frac{e^{-2s}}s\\)",
     "This is the integral from 2 to infinity, the part where f is 0."
    ],
    [
     "\\(\\frac{e^{-2s}-1}s\\)",
     "The sign is reversed: the integral of \\(e^{-st}\\) brings −1/s in front."
    ]
   ],
   "a": 0
  },
  {
   "q": "\\(L[\\sin5t\\cos3t]\\) equals",
   "o": [
    [
     "\\(\\frac2{s^2+4}+\\frac8{s^2+64}\\)",
     "The factor one half of the identity was forgotten."
    ],
    [
     "\\(\\frac12\\left[\\frac2{s^2+4}+\\frac8{s^2+64}\\right]\\)",
     "Correct. The product is half of sin 2t + sin 8t, with A − B = 2 and A + B = 8."
    ],
    [
     "\\(\\frac5{s^2+25}\\cdot\\frac s{s^2+9}\\)",
     "The transforms were multiplied; first turn the product into a sum."
    ],
    [
     "\\(\\frac12\\left[\\frac s{s^2+4}+\\frac s{s^2+64}\\right]\\)",
     "These are transforms of cosines; the identity gives two sines, with ω on top."
    ]
   ],
   "a": 1
  },
  {
   "q": "A student solves \\(y'-y=e^{2t}\\), y(0) = 1 and gets \\((s-1)Y=\\frac1{s-2}\\). What went wrong?",
   "o": [
    [
     "The right side should be \\(\\frac1{s+2}\\), the rest is right",
     "\\(e^{2t}\\) gives s − 2 below, so the right side was correct."
    ],
    [
     "The left side should be \\((s+1)Y\\), the rest is right",
     "The equation has −y, so sY − Y = (s − 1)Y was correct."
    ],
    [
     "The right side should be \\(\\frac2{s^2}\\), the rest is right",
     "That is the transform of 2t; the right side here is an exponential."
    ],
    [
     "The initial value was left out: it should be \\((s-1)Y-1=\\frac1{s-2}\\)",
     "Correct. L[y'] is sY − y(0) = sY − 1, so a −1 must appear."
    ]
   ],
   "a": 3
  }
 ],
 "10": [
  {
   "q": "What is \\(\\cos n\\pi-1\\) for odd n?",
   "o": [
    [
     "0",
     "This is the value for even n, where cos nπ = 1."
    ],
    [
     "−2",
     "Correct. For odd n, cos nπ = −1, and −1 − 1 = −2."
    ],
    [
     "2",
     "This is 1 − cos nπ, the same expression with the opposite sign."
    ],
    [
     "−1",
     "This is cos nπ alone, before subtracting the 1."
    ]
   ],
   "a": 1
  },
  {
   "q": "For f(x) = |x| on [−π, π] with period 2π, the coefficient \\(a_1\\) is",
   "o": [
    [
     "\\(\\frac4\\pi\\)",
     "The sign is lost: cos π − 1 is −2, so the coefficient is negative."
    ],
    [
     "\\(-\\frac4{\\pi^2}\\)",
     "This is for |x| on [−1, 1] with period 2, where L = 1."
    ],
    [
     "\\(-\\frac4\\pi\\)",
     "Correct. \\(a_n=\\frac2{\\pi n^2}(\\cos n\\pi-1)\\), and for n = 1 the bracket is −2."
    ],
    [
     "0",
     "The function is even, so the b's are 0; the a's with odd n are not."
    ]
   ],
   "a": 2
  },
  {
   "q": "For f(x) = 4 on [0, 2] and f(x) = 0 on [−2, 0), period 4, the coefficient \\(b_1\\) is",
   "o": [
    [
     "\\(\\frac8\\pi\\)",
     "Correct. L = 2 and \\(b_n=\\frac4{n\\pi}(1-\\cos n\\pi)\\), which is \\(\\frac8\\pi\\) for n = 1."
    ],
    [
     "\\(\\frac{16}\\pi\\)",
     "The factor \\(\\frac1L=\\frac12\\) in front of the integral was forgotten."
    ],
    [
     "\\(\\frac4\\pi\\)",
     "The bracket 1 − cos π is 2, not 1, because cos π = −1."
    ],
    [
     "\\(\\frac2\\pi\\)",
     "This is for a wave of height 1; the height here is 4."
    ]
   ],
   "a": 0
  },
  {
   "q": "Put \\(x=\\frac\\pi2\\) in the series \\(\\frac12+\\frac2\\pi\\left(\\sin x+\\frac{\\sin3x}3+\\frac{\\sin5x}5+\\dots\\right)\\) of the square wave. Which sum follows?",
   "o": [
    [
     "\\(1+\\frac13+\\frac15+\\frac17+\\dots=\\frac\\pi4\\)",
     "The sines at 3π/2, 7π/2, ... are −1, so the signs must change."
    ],
    [
     "\\(1-\\frac13+\\frac15-\\frac17+\\dots=\\frac\\pi4\\)",
     "Correct. The function is 1 at this point, so \\(\\frac12=\\frac2\\pi(1-\\frac13+\\frac15-\\dots)\\)."
    ],
    [
     "\\(1+\\frac1{3^2}+\\frac1{5^2}+\\dots=\\frac{\\pi^2}8\\)",
     "This true sum comes from the triangular wave at x = 0, not from this series."
    ],
    [
     "\\(1-\\frac13+\\frac15-\\frac17+\\dots=\\frac\\pi2\\)",
     "The value ½ was not used: 1 − ½ = ½, and half of π/2 is π/4."
    ]
   ],
   "a": 1
  },
  {
   "q": "The function f(x) = 3 + 2cos 4x − 5sin 7x is already a Fourier series of period 2π. Its \\(a_0\\) is",
   "o": [
    [
     "3",
     "This is the constant term \\(\\frac{a_0}2\\), not \\(a_0\\) itself."
    ],
    [
     "\\(\\frac32\\)",
     "The 3 was halved, but it is already the half; it must be doubled."
    ],
    [
     "0",
     "The average of f is 3, because only the two waves have average 0."
    ],
    [
     "6",
     "Correct. The constant term is \\(\\frac{a_0}2=3\\), so \\(a_0=6\\)."
    ]
   ],
   "a": 3
  },
  {
   "q": "A student writes for an odd f: \\(b_n=\\frac2L\\int_{-L}^Lf(x)\\sin\\frac{n\\pi}Lx\\,dx\\). What is wrong?",
   "o": [
    [
     "With the factor \\(\\frac2L\\) the limits must be 0 and L",
     "Correct. The 2 already replaces the left half; as written the result is twice too big."
    ],
    [
     "The sine must be a cosine, because f is odd",
     "f is odd and the sine is odd, so their product is even and this pair is right."
    ],
    [
     "The factor must be \\(\\frac1{2L}\\) with these limits",
     "With the limits −L and L the factor is \\(\\frac1L\\), not \\(\\frac1{2L}\\)."
    ],
    [
     "Nothing, the formula is right as it stands",
     "Compare with \\(\\frac1L\\int_{-L}^L\\): this one gives twice the right value."
    ]
   ],
   "a": 0
  },
  {
   "q": "For f(x) = 0 on [−π, 0] and f(x) = x on [0, π], period 2π, the coefficient \\(b_2\\) is",
   "o": [
    [
     "\\(\\frac12\\)",
     "The sign was lost: −cos 2π is −1, so the coefficient is negative."
    ],
    [
     "\\(-1\\)",
     "This is \\(b_2\\) of f(x) = x on the whole interval; here only half of it counts."
    ],
    [
     "\\(-\\frac12\\)",
     "Correct. \\(b_n=\\frac{(-1)^{n+1}}n\\), and for n = 2 this is negative."
    ],
    [
     "0",
     "The sine integral over [0, π] does not vanish; the function is not even."
    ]
   ],
   "a": 2
  },
  {
   "q": "What does the Fourier series on [−3, 3] of f = 0 (x ≤ 0), f = x (x ≥ 0) give at x = 3?",
   "o": [
    [
     "3",
     "This is only the limit from the left; from the right the next period starts at 0."
    ],
    [
     "0",
     "This is only the limit from the right, at the start of the next period."
    ],
    [
     "\\(\\frac34\\)",
     "This is the constant term, the average over the period, not the value at 3."
    ],
    [
     "\\(\\frac32\\)",
     "Correct. The periodic function jumps from 3 to 0 there, and the average is 1.5."
    ]
   ],
   "a": 3
  },
  {
   "q": "For f(x) = x² on [−π, π]: \\(x^2=\\frac{\\pi^2}3+4\\sum_{n=1}^\\infty\\frac{(-1)^n}{n^2}\\cos nx\\). Putting x = π gives",
   "o": [
    [
     "\\(1-\\frac1{2^2}+\\frac1{3^2}-\\dots=\\frac{\\pi^2}6\\)",
     "At x = π the factor cos nπ = (−1)^n removes the changing signs."
    ],
    [
     "\\(1+\\frac1{2^2}+\\frac1{3^2}+\\dots=\\frac{\\pi^2}6\\)",
     "Correct. cos nπ cancels the sign, so \\(\\pi^2-\\frac{\\pi^2}3=4\\sum\\frac1{n^2}\\)."
    ],
    [
     "\\(1+\\frac1{2^2}+\\frac1{3^2}+\\dots=\\frac{\\pi^2}{12}\\)",
     "π² − π²/3 is 2π²/3, and a quarter of it is π²/6."
    ],
    [
     "\\(1+\\frac1{2^2}+\\frac1{3^2}+\\dots=\\frac{2\\pi^2}3\\)",
     "The division by the factor 4 in front of the sum was forgotten."
    ]
   ],
   "a": 1
  },
  {
   "q": "If f(x) has the coefficients \\(a_0,a_n,b_n\\), then g(x) = f(x) + 5 has",
   "o": [
    [
     "\\(a_0+5\\) and the same \\(a_n\\), \\(b_n\\)",
     "The constant term is \\(\\frac{a_0}2\\), so \\(a_0\\) itself must grow by twice 5."
    ],
    [
     "the same \\(a_0\\), and every \\(a_n\\) grows by 5",
     "A constant does not touch the waves; it only lifts the average."
    ],
    [
     "\\(a_0+10\\) and the same \\(a_n\\), \\(b_n\\)",
     "Correct. The constant term grows by 5, and it is half of \\(a_0\\)."
    ],
    [
     "\\(a_0+5\\), \\(a_n+5\\) and \\(b_n+5\\)",
     "The integrals of 5cos nx and 5sin nx over a period are 0."
    ]
   ],
   "a": 2
  },
  {
   "q": "Why can \\(a_0\\) of |x| on [−1, 1] not be found from \\(a_n=\\frac2{n^2\\pi^2}(\\cos n\\pi-1)\\)?",
   "o": [
    [
     "Because n = 0 gives division by zero, so \\(a_0\\) needs its own integral",
     "Correct. The integration divided by n, which is allowed only for n ≥ 1."
    ],
    [
     "Because \\(a_0\\) belongs to the sine terms of the series",
     "\\(a_0\\) is the cosine case n = 0; the sine terms are the b's."
    ],
    [
     "Because |x| is odd and all its \\(a_n\\) are zero",
     "|x| is even; its a's for odd n are not zero."
    ],
    [
     "Because the formula is true only for even n",
     "The formula is true for all n ≥ 1; for even n it simply gives 0."
    ]
   ],
   "a": 0
  },
  {
   "q": "For f(x) = x + 1 on (−π, π] with period 2π, the Fourier series is",
   "o": [
    [
     "\\(2+2\\left(\\sin x-\\frac12\\sin2x+\\frac13\\sin3x-\\dots\\right)\\)",
     "\\(a_0=2\\), but the series starts with half of it, which is 1."
    ],
    [
     "\\(1+2\\left(\\sin x-\\frac12\\sin2x+\\frac13\\sin3x-\\dots\\right)\\)",
     "Correct. The constant 1 is added to the saw tooth series of x."
    ],
    [
     "\\(1+2\\left(\\cos x-\\frac12\\cos2x+\\frac13\\cos3x-\\dots\\right)\\)",
     "x is an odd function, so its part of the series has only sines."
    ],
    [
     "\\(2\\left(\\sin x-\\frac12\\sin2x+\\frac13\\sin3x-\\dots\\right)\\)",
     "This is the series of x alone; the constant 1 is missing."
    ]
   ],
   "a": 1
  }
 ]
};
