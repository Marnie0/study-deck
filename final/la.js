// Final-exam revision for la: every lecture, exam-focused summary in English and Egyptian Arabic per point. Merged by build.mjs.
window.FINAL = window.FINAL || {};
FINAL.la = {
 "lecs": [
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10
 ],
 "scope": "All 10 lectures",
 "scope_ar": "كل الـ 10 محاضرات",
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
   "lec": 4,
   "h": "The method",
   "ar_h": "الطريقة",
   "pts": [
    [
     "\\(P_n\\) is the statement; the principle: \\(P_1\\) true, and \\(P_k\\) true makes \\(P_{k+1}\\) true, so \\(P_n\\) is true for all natural n.",
     "الجملة \\(P_n\\): لو \\(P_1\\) صح، و \\(P_k\\) بتوصل لـ \\(P_{k+1}\\)، يبقى صح لكل n."
    ],
    [
     "Write five lines: name \\(P_n\\); base case; assume \\(P_k\\); prove \\(P_{k+1}\\) from its left side; the closing sentence.",
     "اكتب خمس سطور: اسم العلاقة، الـ base case، فرض \\(P_k\\)، إثبات \\(P_{k+1}\\) من الشمال، جملة الختام."
    ],
    [
     "<b>Replace k with k + 1</b> in every place, with brackets: \\(2k+1\\) becomes \\(2k+3\\); \\(3^k-1\\) becomes \\(3^{k+1}-1\\).",
     "حط \\(k+1\\) مكان k في كل مكان بين قوسين: \\(2k+1\\) بتبقى \\(2k+3\\)."
    ],
    [
     "The new term is the last term at n = k + 1: \\(2n\\) gives \\(2k+2\\), \\(3n-2\\) gives \\(3k+1\\), \\(2^{n-1}\\) gives \\(2^k\\).",
     "الحد الجديد هو آخر حد عند \\(k+1\\): مثلا \\(3n-2\\) بيدي \\(3k+1\\)."
    ],
    [
     "If the statement is for n ≥ a, start at a: \\(2^n\\ge n^2\\) starts at 4.",
     "لو الجملة من أول a ابدأ من a، زي \\(2^n\\ge n^2\\) من 4."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "The worked proofs in one line",
   "ar_h": "الإثباتات في سطر",
   "pts": [
    [
     "\\(2+4+\\dots+2n=n(n+1)\\): \\[k(k+1)+2(k+1)=(k+1)(k+2)\\]",
     "الأعداد الزوجية: \\[k(k+1)+2(k+1)=(k+1)(k+2)\\]"
    ],
    [
     "\\(1+2+\\dots+n=\\frac{n(n+1)}2\\): \\[\\frac{k(k+1)}2+(k+1)=\\frac{(k+1)(k+2)}2\\]",
     "الأعداد من 1 لـ n: \\[\\frac{k(k+1)}2+(k+1)=\\frac{(k+1)(k+2)}2\\]"
    ],
    [
     "\\(1+2+\\dots+2^{n-1}=2^n-1\\): \\[(2^k-1)+2^k=2^{k+1}-1\\]",
     "قوى 2: \\[(2^k-1)+2^k=2^{k+1}-1\\]"
    ],
    [
     "Squares, \\(\\frac{n(n+1)(2n+1)}6\\): take out \\((k+1)\\), then \\(2k^2+7k+6=(k+2)(2k+3)\\).",
     "المربعات: خد \\((k+1)\\) بره، وبعدين \\(2k^2+7k+6=(k+2)(2k+3)\\)."
    ],
    [
     "Cubes, \\(\\frac{n^2(n+1)^2}4\\): take out \\((k+1)^2\\), then \\(k^2+4k+4=(k+2)^2\\).",
     "المكعبات: خد \\((k+1)^2\\) بره، وبعدين \\(k^2+4k+4=(k+2)^2\\)."
    ],
    [
     "\\((n+1)^2+\\dots+(2n)^2\\): \\((k+1)^2\\) leaves, \\((2k+1)^2\\) and \\((2k+2)^2\\) enter.",
     "لما أول حد بيتغير: \\((k+1)^2\\) بيخرج، ويدخل \\((2k+1)^2\\) و \\((2k+2)^2\\)."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Usual mistakes",
   "ar_h": "الأخطاء المشهورة",
   "pts": [
    [
     "Checking cases is not a proof: \\(2^{11}-1=2047=23\\times89\\).",
     "التجربة مش إثبات، زي \\(2^{11}-1=23\\times89\\)."
    ],
    [
     "\\(2^k+2^k=2^{k+1}\\), never \\(4^k\\) and never \\(2^{2k}\\).",
     "خلي بالك \\(2^k+2^k=2^{k+1}\\) مش \\(4^k\\)."
    ],
    [
     "Do not assume \\(P_{k+1}\\), and do not forget the base case.",
     "ماتفرضش \\(P_{k+1}\\)، وماتنساش الـ base case."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Prove \\(1+2+2^2+\\dots+2^{n-1}=2^n-1\\), 5 marks (Exam 2021/22 and Exam 2022/23).",
     "إثبات مجموع قوى 2، بـ 5 درجات في <bdi dir=\"ltr\">2021/22</bdi> و <bdi dir=\"ltr\">2022/23</bdi>."
    ],
    [
     "Prove the sum of cubes, 5 marks (Exam 2022/23), and \\((n+1)^2+\\dots+(2n)^2\\), 5 marks (Exam 2021/22).",
     "إثبات مجموع المكعبات في <bdi dir=\"ltr\">2022/23</bdi>، ومجموع \\((n+1)^2\\) لحد \\((2n)^2\\) في <bdi dir=\"ltr\">2021/22</bdi>."
    ],
    [
     "Choices: \"we replace k with k + 1\" (Exam 2021/22 and Exam 2022/23), and the sum of the first k even integers \\(k(k+1)\\) (Exam 2021/22).",
     "اختياري: بنحط \\(k+1\\) مكان k (في السنتين)، ومجموع أول k أعداد زوجية (<bdi dir=\"ltr\">2021/22</bdi>)."
    ],
    [
     "The finals of 2023/24 and 2025/26 have no question on this chapter.",
     "فاينل <bdi dir=\"ltr\">2023/24</bdi> و <bdi dir=\"ltr\">2025/26</bdi> مفيهمش أي سؤال من الشابتر ده."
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
  },
  {
   "lec": 7,
   "h": "Definitions to memorise",
   "ar_h": "تعريفات لازم تتحفظ",
   "pts": [
    [
     "Linear ODE of order n: y and its derivatives are of the first degree, and the coefficients are functions of x only or constants.",
     "الـ linear: الـ y ومشتقاتها درجة أولى، والمعاملات دوال في x بس أو ثوابت."
    ],
    [
     "\\(D=\\frac d{dx}\\), \\(D^ny=\\frac{d^ny}{dx^n}\\).",
     "الـ D معناها فاضل: \\(D^ny=\\frac{d^ny}{dx^n}\\)."
    ],
    [
     "<b>Complementary</b> \\(y_c\\): solves the homogeneous case. <b>Particular</b> \\(y_p\\): any solution of the non-homogeneous case. <b>General</b>: \\(y_G=y_c+y_p\\).",
     "الـ complementary رمزه \\(y_c\\) وبيحل الـ homogeneous. الـ particular رمزه \\(y_p\\) وبيحل الأصلية. والعام \\(y_G=y_c+y_p\\)."
    ],
    [
     "Order n: n independent solutions and n constants, \\(y=c_1y_1+\\dots+c_ny_n\\).",
     "الرتبة n فيها n حلول مستقلة و n ثوابت."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "The three root cases",
   "ar_h": "التلات حالات بتوع الجذور",
   "pts": [
    [
     "<b>Characteristic equation</b>: \\(y''\\to\\lambda^2\\), \\(y'\\to\\lambda\\), \\(y\\to1\\).",
     "الـ c/e: حط \\(\\lambda^2\\) مكان \\(y''\\) و \\(\\lambda\\) مكان \\(y'\\) و 1 مكان y."
    ],
    [
     "<b>Real and distinct</b>: \\(y=c_1e^{\\lambda_1x}+c_2e^{\\lambda_2x}\\). Example \\(y''+5y'+6y=0\\): roots -2, -3, \\[y=c_1e^{-2x}+c_2e^{-3x}\\]",
     "جذرين حقيقيين مختلفين: \\(y=c_1e^{\\lambda_1x}+c_2e^{\\lambda_2x}\\). مثال \\(y''+5y'+6y=0\\): \\[y=c_1e^{-2x}+c_2e^{-3x}\\]"
    ],
    [
     "<b>Repeated</b>: \\(y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\). Example \\(y''+2y'+y=0\\): root -1 twice, \\[y=c_1e^{-x}+c_2xe^{-x}\\]",
     "جذر متكرر: \\(y=c_1e^{\\lambda x}+c_2xe^{\\lambda x}\\). مثال \\(y''+2y'+y=0\\): \\[y=c_1e^{-x}+c_2xe^{-x}\\]"
    ],
    [
     "<b>Complex</b> \\(\\alpha\\pm i\\beta\\): \\(y=e^{\\alpha x}(c_1\\cos\\beta x+c_2\\sin\\beta x)\\). Example \\(y''+4y'+13y=0\\): \\(-2\\pm3i\\), \\[y=e^{-2x}(c_1\\cos3x+c_2\\sin3x)\\]",
     "جذور complex زي \\(\\alpha\\pm i\\beta\\): \\(y=e^{\\alpha x}(c_1\\cos\\beta x+c_2\\sin\\beta x)\\). مثال \\(y''+4y'+13y=0\\): \\[y=e^{-2x}(c_1\\cos3x+c_2\\sin3x)\\]"
    ],
    [
     "\\(y''+9y=0\\) gives \\(\\pm3i\\): cos and sin. \\(y''-9y=0\\) gives \\(\\pm3\\): exponentials.",
     "خد بالك من الإشارة: \\(y''+9y=0\\) فيها cos و sin، لكن \\(y''-9y=0\\) فيها exponentials."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Higher orders",
   "ar_h": "الرتب الأعلى",
   "pts": [
    [
     "Steps: set the c/e, find all the roots, write the independent solution of each root.",
     "الخطوات: اكتب الـ c/e، هات كل الجذور، واكتب حل لكل جذر."
    ],
    [
     "Root 0 gives a constant alone: \\(y'''-2y''-3y'=0\\) has roots 0, -1, 3, \\[y=c_1+c_2e^{-x}+c_3e^{3x}\\]",
     "الجذر صفر بيدي ثابت لوحده: \\(y'''-2y''-3y'=0\\) حلها \\[y=c_1+c_2e^{-x}+c_3e^{3x}\\]"
    ],
    [
     "Grouping: \\(y'''-y''+4y'-4y=0\\) gives \\((\\lambda-1)(\\lambda^2+4)=0\\), \\[y=c_1e^x+c_2\\cos2x+c_3\\sin2x\\]",
     "بالتجميع: \\(y'''-y''+4y'-4y=0\\) تبقى \\((\\lambda-1)(\\lambda^2+4)=0\\) وحلها \\[y=c_1e^x+c_2\\cos2x+c_3\\sin2x\\]"
    ],
    [
     "Repeated pair: \\((D^4+2D^2+1)y=0\\), \\[(c_1\\cos x+c_2\\sin x)+x(c_3\\cos x+c_4\\sin x)\\]",
     "زوج متكرر: \\((D^4+2D^2+1)y=0\\) حلها \\[(c_1\\cos x+c_2\\sin x)+x(c_3\\cos x+c_4\\sin x)\\]"
    ],
    [
     "\\((D^4-8D^2+16)y=0\\): roots 2, 2, -2, -2, \\[(c_1+c_2x)e^{2x}+(c_3+c_4x)e^{-2x}\\]",
     "المعادلة \\((D^4-8D^2+16)y=0\\) جذورها 2 مرتين و <bdi dir=\"ltr\">−2</bdi> مرتين: \\[(c_1+c_2x)e^{2x}+(c_3+c_4x)e^{-2x}\\]"
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Conditions, and a right side that is not zero",
   "ar_h": "الشروط، والطرف اليمين لما مايبقاش صفر",
   "pts": [
    [
     "<b>IVP</b>: general solution, differentiate, put the two conditions. \\(y''-4y'-5y=0\\), \\(y(0)=1\\), \\(y'(0)=0\\): \\[y=\\tfrac16e^{5x}+\\tfrac56e^{-x}\\]",
     "الـ IVP: هات الحل العام وفاضله وعوض بالشرطين. مثال \\(y''-4y'-5y=0\\) والشروط 1 وصفر: \\[y=\\tfrac16e^{5x}+\\tfrac56e^{-x}\\]"
    ],
    [
     "<b>BVP</b>: conditions at two different points; it may have no solution.",
     "الـ BVP: الشروط عند نقطتين مختلفتين، وممكن مايبقاش ليها حل."
    ],
    [
     "Choices for \\(y_p\\): substitute them in the DE. \\(y''+10y'+25y=4e^{-5x}\\) has \\(y_p=2x^2e^{-5x}\\).",
     "لو جالك اختيارات لـ \\(y_p\\) عوض بيهم. مثلا \\(y''+10y'+25y=4e^{-5x}\\) فيها \\(y_p=2x^2e^{-5x}\\)."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "\"The complementary solution is \\(y_c\\)\": a choice in all four finals (2021/22, 2022/23, 2023/24, 2025/26). \\(y_G=y_c+y_p\\) also came in Exam 2023/24.",
     "سؤال \"رمز الـ complementary solution\" جه في الأربع فاينالات (<bdi dir=\"ltr\">2021/22</bdi> و <bdi dir=\"ltr\">2022/23</bdi> و <bdi dir=\"ltr\">2023/24</bdi> و <bdi dir=\"ltr\">2025/26</bdi>). و \\(y_G=y_c+y_p\\) جت في <bdi dir=\"ltr\">2023/24</bdi>."
    ],
    [
     "The repeated root form and the complex roots \\(\\alpha\\pm i\\beta\\): choices in all four finals. The real and distinct form: Exam 2021/22.",
     "شكل حل الجذر المتكرر وشكل الجذور \\(\\alpha\\pm i\\beta\\) جم اختياري في الأربع فاينالات، وشكل الجذرين المختلفين في <bdi dir=\"ltr\">2021/22</bdi>."
    ],
    [
     "\\(y''+9y=0\\) as a choice: Exams 2021/22, 2022/23 and 2023/24.",
     "المعادلة \\(y''+9y=0\\) جت اختياري في <bdi dir=\"ltr\">2021/22</bdi> و <bdi dir=\"ltr\">2022/23</bdi> و <bdi dir=\"ltr\">2023/24</bdi>."
    ],
    [
     "\\(y''+2y'+y=0\\): written in Exam 2025/26, a choice in Exam 2023/24. \\(y''+5y'+6y=0\\): written, 5 marks, in Exam 2023/24.",
     "المعادلة \\(y''+2y'+y=0\\) جت مقالي في <bdi dir=\"ltr\">2025/26</bdi> واختياري في <bdi dir=\"ltr\">2023/24</bdi>، والمعادلة \\(y''+5y'+6y=0\\) مقالي بـ 5 درجات في <bdi dir=\"ltr\">2023/24</bdi>."
    ],
    [
     "Exam 2021/22 also asked \\(y''+4y'+13y=0\\), \\(y''-4y'+4y=0\\) and the \\(y_p\\) of \\(y''+10y'+25y=4e^{-5x}\\).",
     "فاينال <bdi dir=\"ltr\">2021/22</bdi> سأل كمان في \\(y''+4y'+13y=0\\) و \\(y''-4y'+4y=0\\) و \\(y_p\\) بتاعة \\(y''+10y'+25y=4e^{-5x}\\)."
    ],
    [
     "Higher orders (3 and 4) have not come in the papers we have, but they are in the lecture and in Sheet 8.",
     "الرتبة التالتة والرابعة ماجوش في الامتحانات اللي معانا، بس موجودين في المحاضرة و Sheet 8."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Types and simple operations",
   "ar_h": "الأنواع والعمليات البسيطة",
   "pts": [
    [
     "Size m×n: rows first. \\(a_{ij}\\): row i, column j.",
     "المقاس: الصفوف الأول. والـ \\(a_{ij}\\): صف وبعدين عمود."
    ],
    [
     "Square: rows = columns. Identity: ones on the main diagonal, zeros elsewhere. Triangular: zeros on one side of the diagonal.",
     "المربعة صفوفها قد أعمدتها، والـ identity قطرها وحايد والباقي أصفار، والمثلثة أصفارها في ناحية واحدة."
    ],
    [
     "Add and subtract only the <b>same size</b>: 2×2 plus 2×1 <b>can not be done</b>.",
     "الجمع والطرح لازم <b>نفس المقاس</b>: <bdi dir=\"ltr\">2×2</bdi> مع <bdi dir=\"ltr\">2×1</bdi> مينفعش."
    ],
    [
     "\\(2A+4B\\): multiply every element first, then add. Watch \\(5A-B\\) when B has negative elements.",
     "في \\(2A+4B\\) اضرب كل العناصر الأول وبعدين اجمع، وخد بالك من سوالب B في الطرح."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "The product, the transpose",
   "ar_h": "الضرب والـ transpose",
   "pts": [
    [
     "AB exists if columns of A = rows of B; (m×p)(p×n) = m×n. Element = <b>row of A times column of B</b>.",
     "الـ AB تنفع لو أعمدة A قد صفوف B، والعنصر صف من A في عمود من B."
    ],
    [
     "\\[\\begin{bmatrix}2&1\\\\3&0\\end{bmatrix}\\begin{bmatrix}4&6\\\\2&-1\\end{bmatrix}=\\begin{bmatrix}10&11\\\\12&18\\end{bmatrix}\\]",
     "مثال: \\[\\begin{bmatrix}2&1\\\\3&0\\end{bmatrix}\\begin{bmatrix}4&6\\\\2&-1\\end{bmatrix}=\\begin{bmatrix}10&11\\\\12&18\\end{bmatrix}\\]"
    ],
    [
     "\\(AB\\ne BA\\) in general. \\(AI=IA=A\\). \\(A^4=A^2A^2\\).",
     "الـ \\(AB\\ne BA\\) في العموم، والـ I زي الواحد، و \\(A^4=A^2A^2\\)."
    ],
    [
     "\\((AB)^T=B^TA^T\\). Symmetric: \\(A^T=A\\). Skew symmetric: \\(A^T=-A\\), zero diagonal.",
     "في الـ transpose الترتيب بيتعكس. الـ symmetric: \\(A^T=A\\)، والـ skew: \\(A^T=-A\\) وقطرها أصفار."
    ],
    [
     "\\(A+A^T\\) and \\(AA^T\\) are symmetric, \\(A-A^T\\) is skew symmetric.",
     "الـ \\(A+A^T\\) والـ \\(AA^T\\) الاتنين symmetric، والـ \\(A-A^T\\) skew."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "The inverse",
   "ar_h": "المعكوس",
   "pts": [
    [
     "\\(AA^{-1}=A^{-1}A=I\\). It exists if and only if \\(|A|\\ne0\\). \\((A^{-1})^{-1}=A\\), \\((AB)^{-1}=B^{-1}A^{-1}\\).",
     "المعكوس موجود لو وفقط لو \\(|A|\\ne0\\). و \\((A^{-1})^{-1}=A\\) و \\((AB)^{-1}=B^{-1}A^{-1}\\)."
    ],
    [
     "2×2: \\[\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}^{-1}=\\frac1{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}\\] Example: \\(\\begin{bmatrix}2&1\\\\6&4\\end{bmatrix}\\) gives \\(\\begin{bmatrix}2&-0.5\\\\-3&1\\end{bmatrix}\\).",
     "الـ <bdi dir=\"ltr\">2×2</bdi>: \\[A^{-1}=\\frac1{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}\\] مثال: \\(\\begin{bmatrix}2&1\\\\6&4\\end{bmatrix}\\) بتدي \\(\\begin{bmatrix}2&-0.5\\\\-3&1\\end{bmatrix}\\)."
    ],
    [
     "3×3, way 1: \\([A|I]\\to[I|A^{-1}]\\) by row operations. A zero row on the left: singular.",
     "الـ <bdi dir=\"ltr\">3×3</bdi> طريقة أولى: \\([A|I]\\) لحد ما توصل \\([I|A^{-1}]\\)، وصف أصفار معناه singular."
    ],
    [
     "3×3, way 2: cofactors with signs, transpose, divide by \\(|A|\\).",
     "طريقة تانية: cofactors بالإشارات، transpose، واقسم على المحدد."
    ],
    [
     "Check one row of A times one column of \\(A^{-1}\\): 1 on the diagonal, 0 elsewhere.",
     "راجع بضرب صف من A في عمود من المعكوس: 1 على القطر وصفر بره."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Matrix equations",
   "ar_h": "معادلات المصفوفات",
   "pts": [
    [
     "\\(AX=B\\Rightarrow X=A^{-1}B\\). \\(YA=C\\Rightarrow Y=CA^{-1}\\). Multiply on the side where A stands.",
     "المعادلة \\(AX=B\\) حلها \\(A^{-1}B\\)، والمعادلة \\(YA=C\\) حلها \\(CA^{-1}\\). اضرب من ناحية A."
    ],
    [
     "\\(AX=O\\): nonsingular A gives only \\(X=O\\); singular A gives infinitely many solutions.",
     "النظام \\(AX=O\\): لو A nonsingular الحل صفر بس، ولو singular حلول لا نهائية."
    ],
    [
     "\\(\\begin{bmatrix}1&2&1\\\\1&3&0\\\\1&1&2\\end{bmatrix}\\) is singular, and \\(X=(-3t,\\ t,\\ t)\\).",
     "المصفوفة \\(\\begin{bmatrix}1&2&1\\\\1&3&0\\\\1&1&2\\end{bmatrix}\\) singular، والحل \\(X=(-3t,\\ t,\\ t)\\)."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "\"\\(A+5B\\)\" or \"\\(A+4B\\)\" with a 2×2 and a 2×1 matrix: the answer is <b>can not do</b> (Exams 2022/2023, 2023/2024 and 2025/2026).",
     "سؤال \\(A+5B\\) أو \\(A+4B\\) بمصفوفة <bdi dir=\"ltr\">2×2</bdi> مع <bdi dir=\"ltr\">2×1</bdi>: الإجابة <b>can not do</b> (امتحانات <bdi dir=\"ltr\">2022/2023</bdi> و <bdi dir=\"ltr\">2023/2024</bdi> و <bdi dir=\"ltr\">2025/2026</bdi>)."
    ],
    [
     "Written: \\(2A+4B\\), \\(5A-B\\), AB and an inverse for 2×2 matrices (Exam 2022/2023) and for 3×3 (Exam 2023/2024, 15 marks); \\(2A+B\\), \\(A-5B\\), AB, \\(A^{-1}\\) (Exam 2025/2026, 10 marks).",
     "المقالي: \\(2A+4B\\) و \\(5A-B\\) و AB والمعكوس، على <bdi dir=\"ltr\">2×2</bdi> في <bdi dir=\"ltr\">2022/2023</bdi> وعلى <bdi dir=\"ltr\">3×3</bdi> في <bdi dir=\"ltr\">2023/2024</bdi> (15 درجة). وفي <bdi dir=\"ltr\">2025/2026</bdi> جه \\(2A+B\\) و \\(A-5B\\) و AB و \\(A^{-1}\\) (10 درجات)."
    ],
    [
     "Inverse of a 3×3 and a 2×2 matrix: \\(\\begin{bmatrix}1&2&3\\\\0&1&4\\\\5&6&0\\end{bmatrix}\\) and \\(\\begin{bmatrix}5&3\\\\6&4\\end{bmatrix}\\) (Exam 2025/2026), \\(\\begin{bmatrix}7&2&1\\\\0&3&-1\\\\-3&4&-2\\end{bmatrix}\\) and \\(\\begin{bmatrix}3&4\\\\-2&5\\end{bmatrix}\\) (Exam 2023/2024).",
     "معكوس <bdi dir=\"ltr\">3×3</bdi> ومعكوس <bdi dir=\"ltr\">2×2</bdi> في نفس السؤال: \\(\\begin{bmatrix}1&2&3\\\\0&1&4\\\\5&6&0\\end{bmatrix}\\) و \\(\\begin{bmatrix}5&3\\\\6&4\\end{bmatrix}\\) في <bdi dir=\"ltr\">2025/2026</bdi>، و \\(\\begin{bmatrix}7&2&1\\\\0&3&-1\\\\-3&4&-2\\end{bmatrix}\\) و \\(\\begin{bmatrix}3&4\\\\-2&5\\end{bmatrix}\\) في <bdi dir=\"ltr\">2023/2024</bdi>."
    ],
    [
     "Choices: the identity matrix, \\(AX=B\\) gives \\(X=A^{-1}B\\) (Exam 2023/2024); the inverse exists if \\(\\det(A)\\ne0\\), \\((A^{-1})^{-1}=A\\) (Exam 2025/2026); a 2×2 product (Exam 2021/2022).",
     "الاختياري: الـ identity و \\(X=A^{-1}B\\) في <bdi dir=\"ltr\">2023/2024</bdi>، وشرط \\(\\det(A)\\ne0\\) و \\((A^{-1})^{-1}=A\\) في <bdi dir=\"ltr\">2025/2026</bdi>، وضرب <bdi dir=\"ltr\">2×2</bdi> في <bdi dir=\"ltr\">2021/2022</bdi>."
    ],
    [
     "True or false taken from the slides with the same numbers: \\(A-B\\), \\(A^T\\), AB, \\(A^{-1}\\) (Exam 2023/2024). Redo the slide examples.",
     "صح وغلط من أمثلة السلايد بنفس الأرقام: \\(A-B\\) و \\(A^T\\) و AB و \\(A^{-1}\\) (امتحان <bdi dir=\"ltr\">2023/2024</bdi>)، فحل أمثلة السلايد تاني بإيدك."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Definition and table",
   "ar_h": "التعريف والجدول",
   "pts": [
    [
     "\\[F(s)=L[f(t)]=\\int_0^\\infty e^{-st}f(t)\\,dt\\]",
     "التعريف: \\[F(s)=\\int_0^\\infty e^{-st}f(t)\\,dt\\]"
    ],
    [
     "\\(1\\to\\frac1s\\), \\(t\\to\\frac1{s^2}\\), \\(t^n\\to\\frac{n!}{s^{n+1}}\\), \\(e^{at}\\to\\frac1{s-a}\\).",
     "احفظ: \\(1\\to\\frac1s\\) و \\(t\\to\\frac1{s^2}\\) و \\(t^n\\to\\frac{n!}{s^{n+1}}\\) و \\(e^{at}\\to\\frac1{s-a}\\)."
    ],
    [
     "\\(\\cos\\omega t\\to\\frac s{s^2+\\omega^2}\\), \\(\\sin\\omega t\\to\\frac\\omega{s^2+\\omega^2}\\); cosh and sinh are the same with −ω².",
     "الـ cos فوقها s والـ sin فوقها ω، والـ cosh والـ sinh زيهم بس ناقص \\(\\omega^2\\)."
    ],
    [
     "Linearity: \\(L[t+\\sin5t]=\\frac1{s^2}+\\frac5{s^2+25}\\).",
     "وزع على الجمع: \\(L[t+\\sin5t]=\\frac1{s^2}+\\frac5{s^2+25}\\)."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "The rules, one example each",
   "ar_h": "القواعد بمثال لكل واحدة",
   "pts": [
    [
     "Times t: minus the derivative in s. \\[L[t\\cos2t]=\\frac{s^2-4}{(s^2+4)^2}\\]",
     "مضروب في t: سالب المشتقة. \\[L[t\\cos2t]=\\frac{s^2-4}{(s^2+4)^2}\\]"
    ],
    [
     "Times \\(t^2\\): the second derivative, sign plus. \\(L[t^2e^{-3t}]=\\frac2{(s+3)^3}\\).",
     "مضروب في \\(t^2\\): المشتقة التانية بالموجب، \\(L[t^2e^{-3t}]=\\frac2{(s+3)^3}\\)."
    ],
    [
     "Times \\(e^{at}\\): replace every s with s − a. \\[L[e^{2t}\\cos3t]=\\frac{s-2}{(s-2)^2+9}\\]",
     "مضروب في \\(e^{at}\\): كل s تبقى \\(s-a\\). \\[L[e^{2t}\\cos3t]=\\frac{s-2}{(s-2)^2+9}\\]"
    ],
    [
     "A square or product of sin and cos: identity first. \\(\\sin^23t=\\frac12-\\frac12\\cos6t\\).",
     "تربيع أو ضرب sin و cos: المتطابقة الأول."
    ],
    [
     "Derivatives: \\(L[y']=sY-y(0)\\) and \\(L[y'']=s^2Y-sy(0)-y'(0)\\).",
     "المشتقات: \\(L[y']=sY-y(0)\\) و \\(L[y'']=s^2Y-sy(0)-y'(0)\\)."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Inverse transform",
   "ar_h": "التحويل العكسي",
   "pts": [
    [
     "Read the table backwards and fix the constant: \\(\\frac1{s^2+16}\\to\\frac14\\sin4t\\).",
     "اقرا الجدول بالعكس وظبط الثابت: \\(\\frac1{s^2+16}\\to\\frac14\\sin4t\\)."
    ],
    [
     "\\(\\frac1{s+2}\\to e^{-2t}\\), \\(\\frac1{(s+2)^2}\\to te^{-2t}\\), \\(\\frac1{s(s+2)}\\to\\frac12(1-e^{-2t})\\).",
     "خد بالك من الفرق: \\(\\frac1{s+2}\\to e^{-2t}\\) لكن \\(\\frac1{(s+2)^2}\\to te^{-2t}\\)."
    ],
    [
     "Complete the square: \\[\\frac s{s^2-4s+20}=\\frac{(s-2)+2}{(s-2)^2+16}\\] \\[\\to e^{2t}\\left(\\cos4t+\\tfrac12\\sin4t\\right)\\]",
     "إكمال المربع: \\[\\frac{(s-2)+2}{(s-2)^2+16}\\] \\[\\to e^{2t}\\left(\\cos4t+\\tfrac12\\sin4t\\right)\\]"
    ],
    [
     "Partial fractions: a repeated factor gets a fraction for each power, a quadratic gets Bs + C.",
     "الكسور الجزئية: المتكرر كسر لكل أس، والتربيعي بسطه \\(Bs+C\\)."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Initial value problems",
   "ar_h": "المعادلات بشروط ابتدائية",
   "pts": [
    [
     "Four steps: name Y(s); transform with the initial values; solve for Y; take the inverse.",
     "أربع خطوات: سمي Y، حول وعوض بالشروط، هات Y لوحدها، ارجع لـ t."
    ],
    [
     "Example: \\(y''+4y'+3y=0\\), y(0) = 3, y'(0) = 1: \\[Y=\\frac{3s+13}{(s+1)(s+3)}\\] \\[y=5e^{-t}-2e^{-3t}\\]",
     "مثال: \\(y''+4y'+3y=0\\) و \\(y(0)=3\\) و \\(y'(0)=1\\): \\[Y=\\frac{3s+13}{(s+1)(s+3)}\\] \\[y=5e^{-t}-2e^{-3t}\\]"
    ],
    [
     "Check with t = 0: the answer must give back y(0).",
     "راجع بـ \\(t=0\\)، لازم يطلع \\(y(0)\\)."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Choices from the table: the transform of 1 (Exam 2021/22 and Exam 2022/23), of t (Exam 2021/22), of e^(at) and cos wt (Exam 2022/23).",
     "اختياري من الجدول: تحويل 1 في السنتين، و t في <bdi dir=\"ltr\">2021/22</bdi>، و \\(e^{at}\\) و cos في <bdi dir=\"ltr\">2022/23</bdi>."
    ],
    [
     "The definition as an integral, and the rule for t f(t) (Exam 2021/22).",
     "التعريف بالتكامل، وقاعدة الضرب في t (<bdi dir=\"ltr\">2021/22</bdi>)."
    ],
    [
     "Written transforms: \\(t\\cos2t\\) and \\(t^2e^{-3t}\\) (Exam 2021/22), \\(t+\\sin5t\\) and \\(t^2\\cos3t\\) (Exam 2022/23).",
     "مقالي: \\(t\\cos2t\\) و \\(t^2e^{-3t}\\) في <bdi dir=\"ltr\">2021/22</bdi>، و \\(t+\\sin5t\\) و \\(t^2\\cos3t\\) في <bdi dir=\"ltr\">2022/23</bdi>."
    ],
    [
     "Written inverses: \\(\\frac s{s^2-4s+20}\\) (Exam 2021/22) and \\(\\frac1{(s+2)^2}\\) (Exam 2022/23).",
     "معكوس مقالي: \\(\\frac s{s^2-4s+20}\\) في <bdi dir=\"ltr\">2021/22</bdi>، و \\(\\frac1{(s+2)^2}\\) في <bdi dir=\"ltr\">2022/23</bdi>."
    ],
    [
     "No paper asks an initial value problem with LT, and the finals of 2023/24 and 2025/26 have no question on this chapter.",
     "مفيش امتحان طلب حل معادلة بالـ LT، وفاينل <bdi dir=\"ltr\">2023/24</bdi> و <bdi dir=\"ltr\">2025/26</bdi> مفيهمش الشابتر ده."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "The formulas",
   "ar_h": "القوانين",
   "pts": [
    [
     "Period 2L: \\[f(x)=\\frac{a_0}2+\\sum_{n=1}^\\infty\\left(a_n\\cos\\frac{n\\pi}Lx+b_n\\sin\\frac{n\\pi}Lx\\right)\\]",
     "دورة ‎2L: \\[f(x)=\\frac{a_0}2+\\sum_{n=1}^\\infty\\left(a_n\\cos\\frac{n\\pi}Lx+b_n\\sin\\frac{n\\pi}Lx\\right)\\]"
    ],
    [
     "\\[a_0=\\frac1L\\int_{-L}^Lf\\,dx\\] \\[a_n=\\frac1L\\int_{-L}^Lf\\cos\\frac{n\\pi x}Ldx\\] \\[b_n=\\frac1L\\int_{-L}^Lf\\sin\\frac{n\\pi x}Ldx\\]",
     "المعاملات: \\[a_0=\\frac1L\\int_{-L}^Lf\\,dx\\] \\[a_n=\\frac1L\\int_{-L}^Lf\\cos\\frac{n\\pi x}Ldx\\] \\[b_n=\\frac1L\\int_{-L}^Lf\\sin\\frac{n\\pi x}Ldx\\]"
    ],
    [
     "Period 2π: put L = π, so the angle is just nx and the factor is \\(\\frac1\\pi\\).",
     "دورة \\(2\\pi\\): حط \\(L=\\pi\\)، فالزاوية nx والعامل \\(\\frac1\\pi\\)."
    ],
    [
     "At a jump the series gives the average \\(\\frac{f(c^+)+f(c^-)}2\\): from 0 to 1 it gives ½.",
     "عند القفزة بتدي متوسط النهايتين: من 0 لـ 1 بتدي نص."
    ],
    [
     "\\(\\sin n\\pi=0\\) and \\(\\cos n\\pi=(-1)^n\\).",
     "احفظ: \\(\\sin n\\pi=0\\) و \\(\\cos n\\pi=(-1)^n\\)."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Short cuts",
   "ar_h": "الاختصارات",
   "pts": [
    [
     "f even: only \\(\\frac{a_0}2\\) and cosines. f odd: only sines. Use \\(\\frac2L\\int_0^L\\).",
     "زوجية يبقى cos بس، وفردية يبقى sin بس، واستخدم \\(\\frac2L\\int_0^L\\)."
    ],
    [
     "L is half of the period: on [−3, 3], L = 3. Find \\(a_0\\) alone, never from \\(a_n\\).",
     "خد L نص الدورة: من \\(-3\\) لـ 3 يبقى \\(L=3\\). واحسب \\(a_0\\) لوحدها."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Worked examples in one line",
   "ar_h": "الأمثلة في سطر",
   "pts": [
    [
     "Square wave 0 and 1: \\(a_0=1\\), \\(a_n=0\\), \\(b_n=\\frac{1-(-1)^n}{n\\pi}\\): \\[\\frac12+\\frac2\\pi\\left(\\sin x+\\frac{\\sin3x}3+\\frac{\\sin5x}5+\\dots\\right)\\]",
     "الموجة المربعة: \\(a_0=1\\) و \\(a_n=0\\) و \\(b_n=\\frac{1-(-1)^n}{n\\pi}\\): \\[\\frac12+\\frac2\\pi\\left(\\sin x+\\frac{\\sin3x}3+\\frac{\\sin5x}5+\\dots\\right)\\]"
    ],
    [
     "|x| on [−1, 1]: \\(a_0=1\\), \\(b_n=0\\): \\[\\frac12-\\frac4{\\pi^2}\\left(\\cos\\pi x+\\frac{\\cos3\\pi x}9+\\dots\\right)\\] With x = 0 it proves \\(1+\\frac1{3^2}+\\frac1{5^2}+\\dots=\\frac{\\pi^2}8\\).",
     "الموجة المثلثية: \\[\\frac12-\\frac4{\\pi^2}\\left(\\cos\\pi x+\\frac{\\cos3\\pi x}9+\\dots\\right)\\] ولو عوضت بصفر بتثبت مجموع \\(\\frac{\\pi^2}8\\)."
    ],
    [
     "x on (−π, π]: \\[2\\left(\\sin x-\\frac12\\sin2x+\\frac13\\sin3x-\\dots\\right)\\]",
     "سن المنشار: \\[2\\left(\\sin x-\\frac12\\sin2x+\\frac13\\sin3x-\\dots\\right)\\]"
    ]
   ]
  },
  {
   "lec": 10,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "The square wave of Example 1, coefficients and series, 15 marks (Exam 2021/22).",
     "الموجة المربعة، المعاملات والمتسلسلة، بـ 15 درجة (<bdi dir=\"ltr\">2021/22</bdi>)."
    ],
    [
     "Choice: the series for period 2π (Exam 2021/22 and Exam 2022/23).",
     "اختياري: شكل المتسلسلة لدورة \\(2\\pi\\) (في السنتين)."
    ],
    [
     "Choices: the formulas of \\(a_0\\) and \\(b_n\\) (Exam 2022/23).",
     "اختياري: قانون \\(a_0\\) وقانون \\(b_n\\) (<bdi dir=\"ltr\">2022/23</bdi>)."
    ],
    [
     "The finals of 2023/24 and 2025/26 have no question on this chapter.",
     "فاينل <bdi dir=\"ltr\">2023/24</bdi> و <bdi dir=\"ltr\">2025/26</bdi> مفيهمش أي سؤال من الشابتر ده."
    ]
   ]
  }
 ]
};
