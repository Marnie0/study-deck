// Midterm scope and exam-focused summary for la: English and Egyptian Arabic per point. Merged by build.mjs.
window.MIDTERM = window.MIDTERM || {};
MIDTERM.la = {
 "lecs": [
  1,
  2,
  3,
  5,
  6
 ],
 "scope": "Lectures 1 to 6",
 "scope_ar": "من المحاضرة 1 لـ 6",
 "sections": [
  {
   "lec": 1,
   "h": "DE, type and solution",
   "ar_h": "المعادلة ونوعها وحلها",
   "pts": [
    [
     "<b>DE</b>: an equation that involves ordinary or partial derivatives.",
     "الـ DE معادلة فيها مشتقات عادية أو جزئية."
    ],
    [
     "<b>ODE</b>: ordinary derivatives, one independent variable (d, primes, dx and dy). <b>PDE</b>: partial derivatives (\\(\\partial\\)), two or more independent variables.",
     "الـ ODE مشتقات عادية ومتغير مستقل واحد، والـ PDE مشتقات جزئية بحرف \\(\\partial\\) ومتغيرين أو أكتر."
    ],
    [
     "<b>Solution</b>: a function that satisfies the DE. Explicit: y alone (\\(y=2\\sin x\\) for \\(y''+y=0\\)). Implicit: y mixed with x (\\(\\ln x+e^{-y/x}+5=0\\)).",
     "الحل دالة بتحقق المعادلة. الـ explicit فيه y لوحدها، والـ implicit فيه y متداخلة مع x."
    ],
    [
     "<b>Check any answer</b> by substituting. \\(y=e^{3x}\\) in \\(y''-9y=0\\): \\(9e^{3x}-9e^{3x}=0\\), true.",
     "اتأكد من أي حل بالتعويض. مثال: \\(y=e^{3x}\\) في \\(y''-9y=0\\) بيطلع صفر."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Order and degree",
   "ar_h": "الرتبة والدرجة",
   "pts": [
    [
     "<b>Order</b> = the highest derivative. \\(\\frac{d^8y}{dx^8}+y=0\\): order 8.",
     "الرتبة هي أعلى مشتقة. مثال: \\(\\frac{d^8y}{dx^8}+y=0\\) رتبتها 8."
    ],
    [
     "<b>Degree</b> = the exponent of the highest derivative only. Ignore the powers of y, x and lower derivatives.",
     "الدرجة أس أعلى مشتقة بس. سيب أسس y و x والمشتقات الأقل."
    ],
    [
     "<b>Worked example</b>: \\(\\left(\\frac{d^3y}{dx^3}\\right)^2+\\left(\\frac{d^2y}{dx^2}\\right)^5+y^7=y\\): highest is the third derivative, order 3; its exponent is 2, degree 2.",
     "مثال محلول: \\(\\left(\\frac{d^3y}{dx^3}\\right)^2+\\left(\\frac{d^2y}{dx^2}\\right)^5+y^7=y\\) أعلى مشتقة التالتة يبقى رتبة 3، وأسها 2 يبقى درجة 2."
    ],
    [
     "\\(\\frac{d^2y}{dx^2}\\) is order 2, degree 1. \\(\\left(\\frac{dy}{dx}\\right)^2\\) is order 1, degree 2.",
     "الفرق: \\(\\frac{d^2y}{dx^2}\\) رتبة 2 ودرجة 1، لكن \\(\\left(\\frac{dy}{dx}\\right)^2\\) رتبة 1 ودرجة 2."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Linearity and homogeneity",
   "ar_h": "الـ linearity والـ homogeneity",
   "pts": [
    [
     "<b>Linear form</b>: \\[a_n\\frac{d^ny}{dx^n}+\\dots+a_1\\frac{dy}{dx}+a_0y=f(x)\\]",
     "شكل الـ linear: \\[a_n\\frac{d^ny}{dx^n}+\\dots+a_1\\frac{dy}{dx}+a_0y=f(x)\\]"
    ],
    [
     "<b>Two properties</b>: (1) y and all its derivatives are of the first degree; (2) all the coefficients are functions of x only, or constants.",
     "الخاصيتين: (1) y ومشتقاتها من الدرجة الأولى. (2) المعاملات في x بس أو ثوابت."
    ],
    [
     "<b>Nonlinear signs</b>: \\(y^7\\), \\((y'')^5\\), \\(yy'''\\), \\(e^y\\), \\(\\sin y\\).",
     "علامات الـ nonlinear: أس على y أو مشتقتها، أو \\(yy'''\\)، أو \\(e^y\\)، أو \\(\\sin y\\)."
    ],
    [
     "<b>Homogeneous</b> if \\(f(x)=0\\), <b>non-homogeneous</b> if not, after moving all y terms left. \\(y'''+xy''+x^2y'=y\\) is homogeneous.",
     "بعد نقل كل الـ y شمال: لو \\(f(x)=0\\) تبقى homogeneous وإلا non-homogeneous. مثال: \\(y'''+xy''+x^2y'=y\\) homogeneous."
    ],
    [
     "<b>Worked example</b>: \\(dy+xy\\,dx=0\\) is \\(y'+xy=0\\): ODE, order 1, degree 1, linear, homogeneous.",
     "مثال محلول: \\(dy+xy\\,dx=0\\) يعني \\(y'+xy=0\\)، وتصنيفها ODE، رتبة 1، درجة 1، linear، homogeneous."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>The order</b> of \\(\\frac{d^ny}{dx^n}+y=0\\) with a changed n: 8 (Exam 2025/26), 5 (Exam 2023/24), 4 (Exam 2022/23), 2 (Exam 2021/22).",
     "بيسألوا عن رتبة \\(\\frac{d^ny}{dx^n}+y=0\\) وبيغيروا n كل سنة: كانت 8 و 5 و 4 و 2."
    ],
    [
     "<b>The degree</b>: the \\((y''')^2+(y'')^5+y^7=y\\) equation, answer 2 (Exam 2025/26 and Exam 2022/23); with \\(\\left(\\frac{d^4y}{dx^4}\\right)^2\\), 7 and 9, answer 2 (Exam 2023/24).",
     "الدرجة: معادلة الأسس 2 و 5 و 7 إجابتها degree 2، وجت مرتين. ونسخة تانية بأسس 2 و 7 و 9 إجابتها برضه 2."
    ],
    [
     "<b>ODE or PDE</b>: \\((x\\sin y)dx+(x+y\\cos x)dy=0\\) is an ODE (Exam 2025/26 and Exam 2022/23); \\((2x\\sin y)dx+(1+\\cos x)dy=0\\) is an ODE (Exam 2023/24).",
     "النوع: أي معادلة فيها dx و dy بس إجابتها ODE، وجت في آخر تلات فاينال معانا."
    ],
    [
     "The definition of an ODE, and which equation is first order: \\(\\frac{dy}{dx}=xy\\) (Exam 2025/26).",
     "تعريف الـ ODE، وأنهي معادلة من الرتبة الأولى: \\(\\frac{dy}{dx}=xy\\) (امتحان 2025/26)."
    ],
    [
     "True or false: \\(\\left(\\frac{d^2y}{dx^2}\\right)^5+y=0\\) is order 2. True (Exam 2023/24).",
     "صح ولا غلط: \\(\\left(\\frac{d^2y}{dx^2}\\right)^5+y=0\\) رتبتها 2. الإجابة صح (امتحان 2023/24)."
    ],
    [
     "No paper we have asks linear or nonlinear directly. It is the whole of Sheet 1, so know it.",
     "مفيش امتحان معانا سأل linear ولا nonlinear مباشرة، بس شيت 1 كله عليها فاعرفها كويس."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Which method?",
   "ar_h": "أنهي طريقة؟",
   "pts": [
    [
     "<b>Separable</b>: the right side factors into g(x)h(y). Factor first: \\(xy+2y+x+2=(x+2)(y+1)\\).",
     "الـ separable: اليمين بيتحلل لجزء x في جزء y. حلّل الأول: \\(xy+2y+x+2=(x+2)(y+1)\\)."
    ],
    [
     "<b>Reducible</b>: a repeated group \\(ax+by+c\\). Put \\(u=ax+by+c,\\ \\frac{du}{dx}=a+b\\frac{dy}{dx}\\).",
     "الـ reducible: مجموعة متكررة. خد \\(u=ax+by+c\\) والمشتقة \\(\\frac{du}{dx}=a+b\\frac{dy}{dx}\\)."
    ],
    [
     "<b>Homogeneous</b>: all terms of the same degree, a function of \\(\\frac yx\\). Put \\(y=ux,\\ \\frac{dy}{dx}=u+x\\frac{du}{dx}\\).",
     "الـ homogeneous: كل الحدود نفس الدرجة. خد \\(y=ux\\) والمشتقة \\(\\frac{dy}{dx}=u+x\\frac{du}{dx}\\)."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Separable DEs and IVP",
   "ar_h": "فصل المتغيرات والشرط الابتدائي",
   "pts": [
    [
     "<b>Steps</b>: factor, separate, integrate both sides, one constant c, then the condition.",
     "الخطوات: حلّل، افصل، كامل، حط c، وبعدين الشرط."
    ],
    [
     "<b>Worked example</b>: \\(\\frac{dy}{dx}=2xy^2\\): \\(y^{-2}dy=2x\\,dx\\), \\(-\\frac1y=x^2+C\\), \\(y=-\\frac1{x^2+C}\\).",
     "مثال محلول: \\(\\frac{dy}{dx}=2xy^2\\) بعد الفصل \\(-\\frac1y=x^2+C\\) يبقى \\(y=-\\frac1{x^2+C}\\)."
    ],
    [
     "<b>IVP example</b>: \\(\\frac{dy}{dx}=e^{x+y-1},\\ y(0)=1\\): \\(e^x=-e^{1-y}+c\\), \\(c=2\\), \\(e^x+e^{1-y}-2=0\\).",
     "مثال IVP: \\(\\frac{dy}{dx}=e^{x+y-1}\\) والشرط \\(y(0)=1\\)، الناتج \\(e^x+e^{1-y}-2=0\\)."
    ],
    [
     "From ln to a product: \\(\\ln|y|=\\ln(x^2+4)+c\\) gives \\(y=C(x^2+4)\\). The constant <b>multiplies</b>.",
     "لما تشيل الـ ln الثابت بيبقى <b>مضروب</b>: \\(\\ln|y|=\\ln(x^2+4)+c\\) يعني \\(y=C(x^2+4)\\)."
    ],
    [
     "<b>Integrals</b>: \\(\\int\\frac{f'}f=\\ln|f|\\), \\(\\int\\frac{dx}{x^2+a^2}=\\frac1a\\tan^{-1}\\frac xa\\), \\(\\int\\ln x\\,dx=x\\ln x-x\\), \\(\\int\\frac{dy}{y(1-y)}=\\ln|y|-\\ln|1-y|\\).",
     "التكاملات المهمة: \\(\\int\\frac{f'}f=\\ln|f|\\) و \\(\\int\\frac{dx}{x^2+a^2}=\\frac1a\\tan^{-1}\\frac xa\\) و \\(\\int\\ln x\\,dx=x\\ln x-x\\)."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Substitution u = ax + by + c",
   "ar_h": "التعويض u = ax + by + c",
   "pts": [
    [
     "<b>Worked example</b>: \\(\\frac{dy}{dx}=(2x+y+7)^2\\): \\(\\frac{du}{dx}=2+u^2\\), \\(\\frac1{\\sqrt2}\\tan^{-1}\\frac{2x+y+7}{\\sqrt2}=x+c\\).",
     "مثال محلول: \\(\\frac{dy}{dx}=(2x+y+7)^2\\) بتبقى \\(\\frac{du}{dx}=2+u^2\\)، والحل \\(\\frac1{\\sqrt2}\\tan^{-1}\\frac{2x+y+7}{\\sqrt2}=x+c\\)."
    ],
    [
     "\\(\\frac{dy}{dx}=\\sin(x+y+1)\\): \\(\\tan u-\\sec u=x+c\\). The slide prints plus; minus is right ‡.",
     "مثال \\(\\sin(x+y+1)\\): الناتج \\(\\tan u-\\sec u=x+c\\). السلايد كاتبة موجب، والصح سالب ‡."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Homogeneous DEs, u = y/x",
   "ar_h": "معادلات homogeneous والتعويض u = y/x",
   "pts": [
    [
     "\\(x\\frac{du}{dx}=f(u)-u\\), then \\(\\int\\frac{du}{f(u)-u}=\\ln|x|+c\\), then put \\(u=\\frac yx\\) back.",
     "بعد التعويض \\(x\\frac{du}{dx}=f(u)-u\\)، افصل وكامل، وفي الآخر رجّع \\(u=\\frac yx\\)."
    ],
    [
     "<b>Worked example</b>: \\(x\\frac{dy}{dx}=y+xe^{y/x}\\): \\(x\\frac{du}{dx}=e^u\\), so \\(-e^{-y/x}=\\ln|x|+c\\).",
     "مثال محلول: \\(x\\frac{dy}{dx}=y+xe^{y/x}\\) بتبقى \\(x\\frac{du}{dx}=e^u\\)، والحل \\(-e^{-y/x}=\\ln|x|+c\\)."
    ],
    [
     "\\(\\frac{dy}{dx}=\\frac{x+y}{x-y}\\): \\(\\tan^{-1}u-\\frac12\\ln(1+u^2)=\\ln|x|+c\\).",
     "مثال \\(\\frac{x+y}{x-y}\\): الحل \\(\\tan^{-1}u-\\frac12\\ln(1+u^2)=\\ln|x|+c\\)."
    ],
    [
     "If the DE has \\(\\frac{dx}{dy}\\), use \\(u=\\frac xy,\\ x=uy\\) instead.",
     "لو المشتقة \\(\\frac{dx}{dy}\\) اعكس وخد \\(u=\\frac xy\\)."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Solve</b> \\((x^2+4)y'=2xy\\) (Midterm 2023/24 and Exam 2022/23): \\(\\frac{dy}y=\\frac{2x}{x^2+4}dx\\), so \\(y=C(x^2+4)\\).",
     "جت في الميدتيرم 2023/24 وفاينال 2022/23: \\((x^2+4)y'=2xy\\)، افصل \\(\\frac{dy}y=\\frac{2x}{x^2+4}dx\\) والحل \\(y=C(x^2+4)\\)."
    ],
    [
     "<b>Solve</b> \\(\\frac{dy}{dx}=\\frac{y^2}x\\) (Exam 2025/26): \\(-\\frac1y=\\ln|x|+c\\), so \\(y=-\\frac1{\\ln|x|+c}\\).",
     "جت في فاينال 2025/26: \\(\\frac{dy}{dx}=\\frac{y^2}x\\) والحل \\(y=-\\frac1{\\ln|x|+c}\\)."
    ],
    [
     "<b>Choice</b>: the solution of \\(\\frac{dy}{dx}=2xy^2\\) is \\(y=-\\frac1{x^2+c}\\) (Exam 2025/26).",
     "سؤال اختيار في فاينال 2025/26: حل \\(\\frac{dy}{dx}=2xy^2\\) هو \\(y=-\\frac1{x^2+c}\\)."
    ],
    [
     "No paper we have asks a homogeneous DE or \\(u=ax+by+c\\) directly, but Sheet 3 has eight different ones, so practise both.",
     "مفيش امتحان معانا سأل homogeneous ولا \\(u=ax+by+c\\) مباشرة، بس شيت 3 مليان منهم فاتدرب عليهم."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Exact DEs",
   "ar_h": "الـ Exact",
   "pts": [
    [
     "<b>Condition</b>: \\(M\\,dx+N\\,dy=0\\) is exact when \\(\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}\\). M goes with dx, N with dy, whichever is written first.",
     "الشرط: \\(\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}\\). الـ M مع \\(dx\\) والـ N مع \\(dy\\) مهما كان الترتيب."
    ],
    [
     "<b>Solve</b>: \\(f=\\int M\\,dx+h(y)\\), then \\(f_y=N\\) gives \\(h'(y)\\). Answer: \\(f(x,y)=c\\).",
     "الحل: كامل M وزود \\(h(y)\\)، وساوي \\(f_y\\) بـ N، والناتج \\(f(x,y)=c\\)."
    ],
    [
     "Or start with \\(f=\\int N\\,dy+g(x)\\) and use \\(f_x=M\\).",
     "أو ابدأ بـ \\(f=\\int N\\,dy+g(x)\\) وساوي \\(f_x\\) بـ M."
    ],
    [
     "Section shortcut: integrate both, write all the terms, a repeated term only once.",
     "اختصار السكشن: كامل الاتنين واكتب كل الحدود، والمتكرر مرة واحدة."
    ],
    [
     "<b>Example</b>: \\((2y^2x-3)dx+(2yx^2+7)dy=0\\). Both derivatives are \\(4yx\\). \\[x^2y^2-3x+7y=c\\]",
     "مثال الامتحانات: \\((2y^2x-3)dx+(2yx^2+7)dy=0\\). المشتقتين \\(4yx\\) والحل: \\[x^2y^2-3x+7y=c\\]"
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Not exact: the integrating factor",
   "ar_h": "مش exact: هات الـ integrating factor",
   "pts": [
    [
     "Case (I), x only: \\(\\frac1N(M_y-N_x)=A(x)\\), \\(\\mu=e^{\\int A\\,dx}\\).",
     "الحالة (I): اقسم الفرق على N، ولو طلع x بس يبقى \\(\\mu=e^{\\int A\\,dx}\\)."
    ],
    [
     "Case (II), y only: \\(\\frac1M(M_y-N_x)=B(y)\\), \\(\\mu=e^{-\\int B\\,dy}\\). Mind the minus.",
     "الحالة (II): اقسم على M، ولو طلع y بس يبقى \\(\\mu=e^{-\\int B\\,dy}\\) بالسالب."
    ],
    [
     "Multiply the <b>whole</b> equation by \\(\\mu\\), then solve as exact.",
     "اضرب المعادلة <b>كلها</b> في \\(\\mu\\) وحل زي الـ exact."
    ],
    [
     "<b>Example</b>: \\((y^2+xy+y)dx+(x^2+3xy+2x)dy=0\\): \\(B=-\\frac1y\\), \\(\\mu=y\\), \\[xy^3+\\tfrac12x^2y^2+xy^2=c\\]",
     "مثال: \\((y^2+xy+y)dx+(x^2+3xy+2x)dy=0\\) فيها \\(B=-\\frac1y\\) و \\(\\mu=y\\) والحل: \\[xy^3+\\tfrac12x^2y^2+xy^2=c\\]"
    ],
    [
     "<b>Example</b>: \\((\\cos^2x\\sin x)dy+(y\\cos^3x-1)dx=0\\): \\(\\mu=\\sec^2x\\), \\[y\\sin x-\\tan x=c\\]",
     "مثال: \\((\\cos^2x\\sin x)dy+(y\\cos^3x-1)dx=0\\) فيها \\(\\mu=\\sec^2x\\) والحل: \\[y\\sin x-\\tan x=c\\]"
    ],
    [
     "Common forms: \\(x\\,dy+y\\,dx=d(xy)\\), \\(\\frac{x\\,dy-y\\,dx}{x^2}=d(\\frac yx)\\), \\(\\frac{x\\,dy-y\\,dx}{x^2+y^2}=d(\\tan^{-1}\\frac yx)\\).",
     "أشكال تحفظها: \\(x\\,dy+y\\,dx=d(xy)\\) و \\(\\frac{x\\,dy-y\\,dx}{x^2}=d(\\frac yx)\\) و \\(\\frac{x\\,dy-y\\,dx}{x^2+y^2}=d(\\tan^{-1}\\frac yx)\\)."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Linear DEs",
   "ar_h": "الـ Linear",
   "pts": [
    [
     "<b>Form</b>: \\(y'+p(x)y=q(x)\\). Make the coefficient of \\(y'\\) equal to 1 first.",
     "الشكل \\(y'+p(x)y=q(x)\\)، وخلي معامل \\(y'\\) واحد الأول."
    ],
    [
     "\\(\\mu=e^{\\int p\\,dx}\\), then \\(\\mu y=\\int\\mu q\\,dx+c\\).",
     "هات \\(\\mu=e^{\\int p\\,dx}\\) وبعدين \\(\\mu y=\\int\\mu q\\,dx+c\\)."
    ],
    [
     "\\(e^{k\\ln x}=x^k\\): so \\(p=-\\frac3x\\) gives \\(\\mu=x^{-3}\\).",
     "افتكر \\(e^{k\\ln x}=x^k\\)، يعني \\(p=-\\frac3x\\) تدي \\(\\mu=x^{-3}\\)."
    ],
    [
     "<b>Example</b>: \\(\\cos x\\,y'+y\\sin x=1\\): \\(\\mu=\\sec x\\), \\(y\\sec x=\\tan x+c\\).",
     "مثال: \\(\\cos x\\,y'+y\\sin x=1\\) فيها \\(\\mu=\\sec x\\) والحل \\(y\\sec x=\\tan x+c\\)."
    ],
    [
     "If it is not linear in y, try x as the function: \\(\\frac{dx}{dy}+p(y)x=q(y)\\).",
     "لو مش linear في y، جرب x تبقى هي الدالة: \\(\\frac{dx}{dy}+p(y)x=q(y)\\)."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Bernoulli DEs",
   "ar_h": "معادلة Bernoulli",
   "pts": [
    [
     "<b>Form</b>: \\(y'+p(x)y=q(x)y^n\\). Substitute \\(u=y^{1-n}\\).",
     "الشكل \\(y'+p(x)y=q(x)y^n\\) والتعويض \\(u=y^{1-n}\\)."
    ],
    [
     "New DE: \\(u'+(1-n)p\\,u=(1-n)q\\), linear in u. Solve it, then return to y.",
     "المعادلة الجديدة \\(u'+(1-n)p\\,u=(1-n)q\\) وهي linear. حلها وارجع لـ y."
    ],
    [
     "<b>Example</b>: \\(xy'=4y+x^2\\sqrt y\\): \\(n=\\frac12\\), \\(u=\\sqrt y\\), \\(u'-\\frac2xu=\\frac x2\\), \\[\\sqrt y=x^2\\left(\\tfrac12\\ln x+c\\right)\\]",
     "مثال: \\(xy'=4y+x^2\\sqrt y\\) فيها \\(n=\\frac12\\) و \\(u=\\sqrt y\\) و \\(u'-\\frac2xu=\\frac x2\\) والحل: \\[\\sqrt y=x^2\\left(\\tfrac12\\ln x+c\\right)\\]"
    ],
    [
     "<b>Example</b>: \\(y'+xy=xy^3\\): \\(z=y^{-2}=1+Ce^{x^2}\\).",
     "مثال: \\(y'+xy=xy^3\\) حلها \\(z=y^{-2}=1+Ce^{x^2}\\)."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Solve \\((2y^2x-3)dx+(2yx^2+7)dy=0\\): Midterm 2023/24 and Exam 2022/23 in writing; \"exact or not\" as a choice in Exam 2023/24.",
     "حل \\((2y^2x-3)dx+(2yx^2+7)dy=0\\): جت مقالي في ميدترم <bdi dir=\"ltr\">2023/24</bdi> وفاينال <bdi dir=\"ltr\">2022/23</bdi>، وجت اختياري (exact ولا لأ) في فاينال <bdi dir=\"ltr\">2023/24</bdi>."
    ],
    [
     "The condition \\(\\frac{\\partial M}{\\partial y}=\\frac{\\partial N}{\\partial x}\\) as a choice and two true or false items (Exam 2023/24). One of them exchanges x and y: False.",
     "شرط الـ exact جه اختياري ومرتين صح وغلط في فاينال <bdi dir=\"ltr\">2023/24</bdi>. واحدة منهم بدلت x و y يبقى False."
    ],
    [
     "\"Check whether the DE is exact or not\" for the two integrating factor examples (Midterm 2023/24). Only the test was asked.",
     "ميدترم <bdi dir=\"ltr\">2023/24</bdi> طلب \"exact or not\" بس على مثالين الـ integrating factor، من غير حل."
    ],
    [
     "Linear and Bernoulli have no direct question in the papers we have, but both are in the lecture, and linear DEs are in Sheets 2 and 3. Do not skip them.",
     "الـ linear والـ Bernoulli ماجوش مباشر في الامتحانات اللي معانا، بس موجودين في المحاضرة، وكمان الـ linear في الشيتات. ماتسيبهمش."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "2×2 and 3×3",
   "ar_h": "محددات 2×2 و 3×3",
   "pts": [
    [
     "\\(\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc\\). Example: \\(\\begin{vmatrix}3&4\\\\-1&2\\end{vmatrix}=6-(-4)=10\\).",
     "القانون \\(ad-bc\\). مثال: \\(\\begin{vmatrix}3&4\\\\-1&2\\end{vmatrix}=6-(-4)=10\\)."
    ],
    [
     "3×3 by the first row, signs plus, minus, plus: \\[a_{11}M_{11}-a_{12}M_{12}+a_{13}M_{13}\\]",
     "الـ <bdi dir=\"ltr\">3×3</bdi> بالصف الأول والإشارات موجب سالب موجب: \\[a_{11}M_{11}-a_{12}M_{12}+a_{13}M_{13}\\]"
    ],
    [
     "Example: \\[\\begin{vmatrix}9&8&7\\\\6&5&4\\\\3&2&2\\end{vmatrix}=9(2)-8(0)+7(-3)=-3\\]",
     "مثال: \\[\\begin{vmatrix}9&8&7\\\\6&5&4\\\\3&2&2\\end{vmatrix}=9(2)-8(0)+7(-3)=-3\\]"
    ],
    [
     "Diagonal rule (3×3 only): repeat columns 1 and 2, three products down to the right minus three products down to the left.",
     "طريقة الأقطار للـ <bdi dir=\"ltr\">3×3</bdi> بس: كرر أول عمودين، والنازل يمين موجب والنازل شمال سالب."
    ],
    [
     "Cofactor \\(A_{ik}=(-1)^{i+k}M_{ik}\\). Expand along any row or column; choose the one with zeros.",
     "الـ cofactor هو الـ minor بإشارة مكانه، وفك بالصف أو العمود اللي فيه أصفار."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Properties",
   "ar_h": "الخواص",
   "pts": [
    [
     "\\(|A^T|=|A|\\). Interchange two rows: \\(-|A|\\). Add a multiple of a row to another: no change.",
     "الـ transpose وجمع مضاعف صف مبيغيروش حاجة، والتبديل بيعكس الإشارة."
    ],
    [
     "Zero at once: two equal or proportional rows (columns), or a zero row (column).",
     "المحدد صفر على طول لو في صفين متساويين أو متناسبين، أو صف كله أصفار."
    ],
    [
     "One row times r: \\(r|A|\\). The whole n×n matrix times r: \\(r^n|A|\\). For 3×3, \\(|2A|=8|A|\\).",
     "صف واحد في r يبقى \\(r|A|\\)، والمصفوفة كلها يبقى \\(r^n|A|\\)."
    ],
    [
     "\\(|AB|=|A||B|\\), \\(|A^n|=|A|^n\\), \\(|A^{-1}|=\\frac{1}{|A|}\\). But \\(|A+B|\\ne|A|+|B|\\) in general.",
     "الضرب والأس والمعكوس ليهم قواعد: \\(|AB|=|A||B|\\) و \\(|A^{-1}|=\\frac{1}{|A|}\\)، والجمع مالوش قاعدة."
    ],
    [
     "A is nonsingular (has an inverse) if and only if \\(|A|\\ne0\\).",
     "المصفوفة nonsingular يعني ليها معكوس، وده لو المحدد مش صفر."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Triangular form",
   "ar_h": "الشكل المثلث",
   "pts": [
    [
     "Triangular or diagonal: multiply the main diagonal. \\(\\begin{vmatrix}1&3&6\\\\0&2&5\\\\0&0&4\\end{vmatrix}=8\\).",
     "المثلثة والقطرية: اضرب القطر الرئيسي. مثال: \\(\\begin{vmatrix}1&3&6\\\\0&2&5\\\\0&0&4\\end{vmatrix}=8\\)."
    ],
    [
     "4×4: make zeros below the diagonal with \\(R_i-kR_j\\), keep outside every sign and every factor.",
     "الـ <bdi dir=\"ltr\">4×4</bdi>: اعمل أصفار تحت القطر، وسجّل بره أي إشارة أو عامل مشترك."
    ],
    [
     "Example 1 of the lecture: interchange \\(R_2,R_3\\), then \\(-(2)(4)(3)(-1)=24\\).",
     "المثال الأول في المحاضرة: بدّل الصف 2 مع 3، وبعدين \\(-(2)(4)(3)(-1)=24\\)."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Equation given by a determinant",
   "ar_h": "معادلة مكتوبة بـ determinant",
   "pts": [
    [
     "Expand with x inside, put it equal to the right side, solve, check.",
     "فك المحدد والـ x جواه، ساوي بالطرف اليمين، حل، وعوّض للتأكد."
    ],
    [
     "\\(\\begin{vmatrix}x-1&4\\\\1&x+2\\end{vmatrix}=0\\): \\(x^2+x-6=0\\), so \\(x=2\\) or \\(x=-3\\).",
     "مثال: \\(\\begin{vmatrix}x-1&4\\\\1&x+2\\end{vmatrix}=0\\) بتدي \\(x^2+x-6=0\\)، والحل 2 أو \\(-3\\)."
    ],
    [
     "When \\(x^2\\) equals a positive number, write \\(\\pm\\).",
     "لو \\(x^2\\) طلعت رقم موجب، اكتب \\(\\pm\\)."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "\\(\\begin{vmatrix}6&2\\\\3&x\\end{vmatrix}=0\\), answer \\(x=1\\): the same choice in Exams 2022/2023, 2023/2024 and 2025/2026.",
     "السؤال \\(\\begin{vmatrix}6&2\\\\3&x\\end{vmatrix}=0\\) والإجابة \\(x=1\\): اتكرر في <bdi dir=\"ltr\">2022/2023</bdi> و <bdi dir=\"ltr\">2023/2024</bdi> و <bdi dir=\"ltr\">2025/2026</bdi>."
    ],
    [
     "\\(\\begin{vmatrix}2x&5\\\\8&x\\end{vmatrix}=\\begin{vmatrix}6&5\\\\8&3\\end{vmatrix}\\), answer \\(x=\\pm3\\) (Exams 2023/2024 and 2025/2026).",
     "محدد بيساوي محدد: \\(\\begin{vmatrix}2x&5\\\\8&x\\end{vmatrix}=\\begin{vmatrix}6&5\\\\8&3\\end{vmatrix}\\) والإجابة \\(\\pm3\\) (امتحانات <bdi dir=\"ltr\">2023/2024</bdi> و <bdi dir=\"ltr\">2025/2026</bdi>)."
    ],
    [
     "\\(\\begin{vmatrix}x-1&2\\\\1&2\\end{vmatrix}=0\\), answer 2 (Exam 2021/2022), and find K when \\(\\det(A)=10\\) (Exam 2025/2026).",
     "معادلة \\(\\begin{vmatrix}x-1&2\\\\1&2\\end{vmatrix}=0\\) والإجابة 2 (امتحان <bdi dir=\"ltr\">2021/2022</bdi>)، وهات K لو المحدد 10 (امتحان <bdi dir=\"ltr\">2025/2026</bdi>)."
    ],
    [
     "A 2×2 value or the formula \\(ad-bc\\) (Exams 2023/2024 and 2025/2026).",
     "قيمة محدد <bdi dir=\"ltr\">2×2</bdi> أو القانون نفسه \\(ad-bc\\) (امتحانات <bdi dir=\"ltr\">2023/2024</bdi> و <bdi dir=\"ltr\">2025/2026</bdi>)."
    ],
    [
     "A 3×3 value: \\(-8\\) from Sheet 6 (Exam 2022/2023) and 23 (Exam 2023/2024).",
     "قيمة محدد <bdi dir=\"ltr\">3×3</bdi>: مسألة Sheet 6 اللي ناتجها \\(-8\\) (امتحان <bdi dir=\"ltr\">2022/2023</bdi>)، وواحدة ناتجها 23 (امتحان <bdi dir=\"ltr\">2023/2024</bdi>)."
    ],
    [
     "The same work comes back inside Cramer's rule (Lecture 6) and the inverse (Lecture 8), where most of the written marks are.",
     "نفس الحسابات بترجع في Cramer (المحاضرة 6) والمعكوس (المحاضرة 8)، ودول عليهم أغلب درجات المقالي."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Cramer's rule",
   "ar_h": "قانون Cramer",
   "pts": [
    [
     "Also called the <b>determinant method</b>. For a system with as many equations as unknowns and a unique solution (\\(D\\ne0\\)).",
     "اسمها كمان determinant method. شرطها عدد المعادلات قد المجاهيل و \\(D\\ne0\\)."
    ],
    [
     "\\(AX=B\\): A the coefficients (square), X the variables, B the constants.",
     "النظام \\(AX=B\\): المعاملات والمجاهيل والثوابت."
    ],
    [
     "\\[x=\\frac{\\Delta x}{\\Delta},\\quad y=\\frac{\\Delta y}{\\Delta},\\quad z=\\frac{\\Delta z}{\\Delta}\\] The slides write D for Δ.",
     "احفظ القانون: \\[x=\\frac{\\Delta x}{\\Delta},\\quad y=\\frac{\\Delta y}{\\Delta},\\quad z=\\frac{\\Delta z}{\\Delta}\\] والسلايد بتكتب D بدل Δ."
    ],
    [
     "\\(\\Delta x\\): replace <b>column 1</b> with the constants; \\(\\Delta y\\): column 2; \\(\\Delta z\\): column 3.",
     "الثوابت بتتحط مكان <b>عمود</b> المجهول: الأول لـ x والتاني لـ y والتالت لـ z."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "The steps, with an example",
   "ar_h": "الخطوات بمثال",
   "pts": [
    [
     "(1) Arrange: same order of unknowns, constant on the right, 0 for a missing unknown. \\(x+z=2y\\) becomes \\(x-2y+z=0\\).",
     "(1) رتّب: نفس الترتيب، والثابت يمين، والناقص صفر. مثلا \\(x+z=2y\\) بتبقى \\(x-2y+z=0\\)."
    ],
    [
     "(2) Compute Δ and write \\(\\Delta\\ne0\\). (3) Compute the other determinants. (4) Divide. (5) Check in one equation.",
     "(2) احسب Δ واكتب إنها مش صفر. (3) باقي المحددات. (4) اقسم. (5) عوّض وتأكد."
    ],
    [
     "2×2: \\(2x-y=5,\\ x+y=4\\): \\(D=3,\\ D_x=9,\\ D_y=3\\), so \\(x=3,\\ y=1\\).",
     "مثال <bdi dir=\"ltr\">2×2</bdi>: \\(2x-y=5,\\ x+y=4\\) المحددات 3 و 9 و 3، والحل \\(x=3,\\ y=1\\)."
    ],
    [
     "3×3: \\(x+y+z=6,\\ y+3z=11,\\ x-2y+z=0\\): 9, 9, 18, 27, so (1, 2, 3).",
     "مثال <bdi dir=\"ltr\">3×3</bdi>: \\(x+y+z=6,\\ y+3z=11,\\ x-2y+z=0\\) المحددات 9 و 9 و 18 و 27، والحل 1 و 2 و 3."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Special cases and other methods",
   "ar_h": "حالات خاصة وطرق تانية",
   "pts": [
    [
     "\\(D=0\\): the rule cannot be used (no solution or infinitely many ‡). \\(D_x=0\\) with \\(D\\ne0\\): \\(x=0\\).",
     "لو \\(D=0\\) القانون مينفعش. ولو \\(D_x=0\\) بس يبقى \\(x=0\\) عادي."
    ],
    [
     "Gauss: triangular form, then back-substitution. Gauss-Jordan: unit matrix, read the answer.",
     "طريقة Gauss توصل لمثلث وتعوّض لورا، و Gauss-Jordan توصل لـ unit matrix وتقرا الحل."
    ],
    [
     "Operations for 100 equations: Cramer about \\(10^{162}\\), Gauss 343 300. Large systems: Gauss.",
     "لـ 100 معادلة: Cramer حوالي \\(10^{162}\\) عملية و Gauss حوالي 343300 بس."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "The formula with Δ as a choice: in all four finals (Exams 2021/2022, 2022/2023, 2023/2024 and 2025/2026).",
     "القانون بالـ Δ اختياري: في الأربع فاينالات (<bdi dir=\"ltr\">2021/2022</bdi> و <bdi dir=\"ltr\">2022/2023</bdi> و <bdi dir=\"ltr\">2023/2024</bdi> و <bdi dir=\"ltr\">2025/2026</bdi>)."
    ],
    [
     "A 2×2 system \"by using Cramer's method\": \\(x_1+3x_2=5,\\ 2x_1+2x_2=6\\), answer 2 and 1 (Midterm 2023/2024).",
     "نظام معادلتين: \\(x_1+3x_2=5,\\ 2x_1+2x_2=6\\) والحل 2 و 1 (ميدترم <bdi dir=\"ltr\">2023/2024</bdi>)."
    ],
    [
     "Sheet 7 system 3 word for word (Exam 2022/2023), answer \\(a=2,\\ b=-1,\\ c=-3\\).",
     "النظام التالت من Sheet 7 بالنص (امتحان <bdi dir=\"ltr\">2022/2023</bdi>)، والحل \\(a=2,\\ b=-1,\\ c=-3\\)."
    ],
    [
     "\\(5x+3y+4z=-3,\\ 4x-6y-6z=6,\\ 6x+z=-3\\), answer 3, 22, −21 (Exam 2023/2024): the third equation has no y.",
     "نظام فيه معادلة من غير y (امتحان <bdi dir=\"ltr\">2023/2024</bdi>): \\[5x+3y+4z=-3\\]\\[4x-6y-6z=6\\]\\[6x+z=-3\\] والحل 3 و 22 و \\(-21\\)."
    ],
    [
     "\\(x+2y+3z=9,\\ 2x+3y+z=8,\\ 3x+y+2z=10\\), answer \\(\\frac{11}6,\\frac56,\\frac{11}6\\) (Exam 2025/2026). Fractions can be right.",
     "نظام حله كسور (امتحان <bdi dir=\"ltr\">2025/2026</bdi>): \\[x+2y+3z=9\\]\\[2x+3y+z=8\\]\\[3x+y+2z=10\\] والحل \\(\\frac{11}6,\\frac56,\\frac{11}6\\)، والكسور عادي."
    ]
   ]
  }
 ]
};
