// Final-exam revision for calc: every lecture, exam-focused summary in English and Egyptian Arabic per point. Merged by build.mjs.
window.FINAL = window.FINAL || {};
FINAL.calc = {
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
   "h": "Domain: the conditions",
   "ar_h": "الـ domain: الشروط",
   "pts": [
    [
     "Polynomial (no denominator, no root): \\(\\mathbb{R}\\). Example: \\(x^9+4x+2\\).",
     "لو polynomial من غير مقام ولا جذر يبقى \\(\\mathbb{R}\\)، زي \\(x^9+4x+2\\)."
    ],
    [
     "Fraction: denominator \\(\\neq 0\\). Example: \\(\\frac{2x}{x^2-9}\\) gives \\(\\mathbb{R}\\setminus\\{-3,3\\}\\).",
     "الكسر: المقام مش صفر. مثال \\(\\frac{2x}{x^2-9}\\) يطلع \\(\\mathbb{R}\\setminus\\{-3,3\\}\\)."
    ],
    [
     "Root on top: inside \\(\\ge 0\\), closed bracket. Example: \\(\\sqrt{x-4}\\) gives \\([4,\\infty)\\).",
     "جذر فوق: اللي جواه \\(\\ge 0\\) وقوس مقفول. مثال \\(\\sqrt{x-4}\\) يطلع \\([4,\\infty)\\)."
    ],
    [
     "Root in the denominator: inside \\(\\gt 0\\), open bracket. Example: \\(\\frac{x+1}{\\sqrt x}\\) gives \\((0,\\infty)\\).",
     "جذر في المقام: اللي جواه \\(\\gt 0\\) وقوس مفتوح. مثال \\(\\frac{x+1}{\\sqrt x}\\) يطلع \\((0,\\infty)\\)."
    ],
    [
     "Several parts: one condition for each, then the intersection. Example: \\(\\frac{\\sqrt{x-1}}{x-5}\\) gives \\([1,\\infty)\\setminus\\{5\\}\\).",
     "أكتر من جزء: شرط لكل واحد وبعدين التقاطع. مثال \\(\\frac{\\sqrt{x-1}}{x-5}\\) يطلع \\([1,\\infty)\\setminus\\{5\\}\\)."
    ],
    [
     "\\((3,\\infty)\\) and \\(]3,\\infty[\\) are the same interval. Dividing by a negative number turns the inequality sign.",
     "الفترة \\((3,\\infty)\\) هي نفسها \\(]3,\\infty[\\). والقسمة على سالب بتقلب العلامة."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Sign table",
   "ar_h": "جدول الإشارات",
   "pts": [
    [
     "Factor, mark the zeros in order, test one number in each piece. Zeros of the denominator are never included.",
     "حلل، حط الأصفار بالترتيب، جرب رقم من كل جزء. وأصفار المقام عمرها ما تدخل."
    ],
    [
     "Quadratic with \\(a\\gt 0\\): plus outside the roots, minus between them. \\(x^2+x-6\\gt 0\\) gives \\((-\\infty,-3)\\cup(2,\\infty)\\).",
     "تربيعية معاملها موجب: موجبة بره الجذرين وسالبة بينهم. \\(x^2+x-6\\gt 0\\) تطلع \\((-\\infty,-3)\\cup(2,\\infty)\\)."
    ],
    [
     "Fraction: \\(\\frac{x-1}{x+2}\\ge 0\\) gives \\((-\\infty,-2)\\cup[1,\\infty)\\).",
     "كسر: \\(\\frac{x-1}{x+2}\\ge 0\\) تطلع \\((-\\infty,-2)\\cup[1,\\infty)\\)."
    ],
    [
     "\\(x^2\\gt 9\\) means \\(x\\lt -3\\) or \\(x\\gt 3\\), never \\(x\\gt\\pm3\\).",
     "لو \\(x^2\\gt 9\\) يبقى \\(x\\lt -3\\) أو \\(x\\gt 3\\)، واوعى تكتب \\(x\\gt\\pm3\\)."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Composition",
   "ar_h": "تركيب الدوال",
   "pts": [
    [
     "\\(f\\circ g=f(g(x))\\): put g inside f. \\(g\\circ f=g(f(x))\\): put f inside g.",
     "الـ \\(f\\circ g\\) يعني حط g جوه f. والـ \\(g\\circ f\\) يعني حط f جوه g."
    ],
    [
     "Example: \\(f(x)=\\sqrt{x+1}\\), \\(g(x)=\\frac{1}{x-3}\\). Then \\(f(g(x))=\\sqrt{\\frac{1}{x-3}+1}\\) and \\(g(f(x))=\\frac{1}{\\sqrt{x+1}-3}\\).",
     "مثال: \\(\\sqrt{x+1}\\) و \\(\\frac{1}{x-3}\\). الأولى \\(\\sqrt{\\frac{1}{x-3}+1}\\) والتانية \\(\\frac{1}{\\sqrt{x+1}-3}\\)."
    ],
    [
     "Domains there: \\(D_f=[-1,\\infty)\\), \\(D_g=\\mathbb{R}\\setminus\\{3\\}\\). Write them as two separate lines in the answer.",
     "الـ domain لكل واحدة: \\([-1,\\infty)\\) و \\(\\mathbb{R}\\setminus\\{3\\}\\). اكتبهم في سطرين منفصلين."
    ],
    [
     "Domain of \\(f(g(x))\\) ‡: x must be allowed in g, and g(x) must be allowed in f.",
     "الـ domain بتاع \\(f(g(x))\\) ‡: الـ x تنفع في g، والناتج ينفع في f."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Definitions and small methods",
   "ar_h": "تعريفات وطرق سريعة",
   "pts": [
    [
     "Function: to each x exactly one y. Vertical line test: each vertical line meets the curve at no more than one point.",
     "الدالة: لكل x قيمة y واحدة بس. والاختبار: كل خط رأسي يقابل الرسم في نقطة واحدة على الأكتر."
    ],
    [
     "Point on a graph: put its x in f and compare with its y. Example: \\((3,12)\\) is not on \\(\\left(x-\\frac12\\right)(x+2)\\), since \\(f(3)=12.5\\).",
     "نقطة على الرسم: عوض بالـ x وقارن بالـ y. مثال \\((3,12)\\) مش على الرسم لأن \\(f(3)=12.5\\)."
    ],
    [
     "Intersection: set the formulas equal. \\(x^2-10x+9=x-9\\) gives \\((9,0)\\) and \\((2,-7)\\).",
     "التقاطع: ساوي المعادلتين. \\(x^2-10x+9=x-9\\) تطلع \\((9,0)\\) و \\((2,-7)\\)."
    ],
    [
     "Quadratic formula: \\(x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\); no real solution if \\(b^2-4ac\\lt 0\\).",
     "القانون العام: \\(x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\)، ومفيش حل لو \\(b^2-4ac\\lt 0\\)."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "The domain is in every Calculus paper we have, mostly as choice questions: a polynomial, a fraction, a root, or a root in the denominator. Every Final we have, from 2017/2018 to 2025/2026, has at least one.",
     "سؤال الـ domain موجود في كل امتحان عندنا، وغالبا اختياري: polynomial أو كسر أو جذر أو جذر في المقام. وكل Final عندنا من 2017/2018 لـ 2025/2026 فيه سؤال واحد على الأقل."
    ],
    [
     "The same long question keeps coming back: \\(f(x)=\\frac{1}{x+5}\\), \\(g(x)=\\sqrt{x-4}\\), find \\(f(g(x))\\), \\(g(f(x))\\) and the two domains (Finals 2025/2026 and 2021/2022, Midterms 2023/2024 and 2022/2023). Finals 2024/2025 and 2017/2018 use \\(\\sqrt{x+3}\\) with \\(\\frac{1}{x-2}\\).",
     "نفس السؤال الطويل بيتكرر: الدالتين \\(\\frac{1}{x+5}\\) و \\(\\sqrt{x-4}\\)، هات \\(f(g(x))\\) و \\(g(f(x))\\) والـ domain بتاع كل واحدة (Final 2025/2026 و 2021/2022، و Midterm 2023/2024 و 2022/2023). وفي Final 2024/2025 و 2017/2018 جت \\(\\sqrt{x+3}\\) مع \\(\\frac{1}{x-2}\\)."
    ],
    [
     "Lecture examples come word for word: \\(\\sqrt{4-x}+\\frac{2}{x+1}\\), \\(\\frac{2x}{x^2-4}\\) and \\(\\frac{x^2}{\\sqrt{3-x}}\\) (all three in Final 2023/2024).",
     "أمثلة المحاضرة بتيجي بالحرف: \\(\\sqrt{4-x}+\\frac{2}{x+1}\\) و \\(\\frac{2x}{x^2-4}\\) و \\(\\frac{x^2}{\\sqrt{3-x}}\\) (التلاتة في Final 2023/2024)."
    ],
    [
     "Once each: \"the set where f is <b>not</b> defined\" (Final 2018/2019), a fraction under one root (Midterm 2018/2019), and the intersection of two lines (Final 2021/2022).",
     "جم مرة واحدة: \"المجموعة اللي الدالة <b>مش</b> معرفة عليها\" (Final 2018/2019)، وكسر كامل تحت جذر (Midterm 2018/2019)، وتقاطع خطين (Final 2021/2022)."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Inverse functions",
   "ar_h": "الدالة العكسية",
   "pts": [
    [
     "Inverse = switch x and y. \\(f^{-1}(b)=a\\) means \\(f(a)=b\\). It is not \\(\\frac1{f(x)}\\).",
     "العكسية يعني بدل x و y. \\(f^{-1}(b)=a\\) معناها \\(f(a)=b\\)، ومش هي \\(\\frac1{f(x)}\\)."
    ],
    [
     "<b>Find the formula:</b> write y, switch, solve for y, write the domain. Example: \\(y=3x+8\\) gives \\(x=3y+8\\), so \\(f^{-1}(x)=\\frac{x-8}3\\).",
     "<b>لإيجاد القانون:</b> بدل وحل في y واكتب الـ domain. مثال: \\(y=3x+8\\) بتدي \\(f^{-1}(x)=\\frac{x-8}3\\)."
    ],
    [
     "<b>Find one value \\(f^{-1}(b)\\):</b> solve \\(f(x)=b\\), trying small numbers if needed. Example: \\(f(x)=\\sqrt{x^3+2x+6}\\), \\(f^{-1}(3)\\): \\(x^3+2x=3\\), so \\(x=1\\).",
     "<b>قيمة واحدة \\(f^{-1}(b)\\):</b> حل \\(f(x)=b\\) وجرب أرقام صغيرة. مثال: \\(\\sqrt{x^3+2x+6}=3\\) يبقى \\(x^3+2x=3\\) و \\(x=1\\)."
    ],
    [
     "<b>Fraction:</b> multiply out, collect y, factor y. \\(y=\\frac{2x-5}{x+3}\\) gives \\(f^{-1}(x)=\\frac{3x+5}{2-x}\\) (the book's \\(3x-5\\) is a sign error ‡).",
     "<b>الكسر:</b> اضرب، لم الـ y، خدها عامل مشترك. \\(\\frac{2x-5}{x+3}\\) عكسيتها \\(\\frac{3x+5}{2-x}\\) (الكتاب كاتب \\(3x-5\\) ودي غلطة إشارة ‡)."
    ],
    [
     "Domain of \\(f^{-1}\\) = range of f. Range of \\(f^{-1}\\) = domain of f. The graphs mirror each other in \\(y=x\\).",
     "الـ domain والـ range بيتبدلوا، والرسمتين مراية لبعض حوالين \\(y=x\\)."
    ],
    [
     "An inverse function exists only if f is <b>one-to-one</b> (horizontal line test). For even powers restrict the domain, then choose \\(+\\) or \\(-\\) to match it. Example: \\(x^2+3,\\ x\\le -2\\) has inverse \\(-\\sqrt{x-3}\\).",
     "لازم f تبقى <b>one-to-one</b> (اختبار الخط الأفقي). مع الأس الزوجي قيد الـ domain واختار الإشارة اللي تناسبه. مثال: \\(x^2+3\\) مع \\(x\\le -2\\) عكسيتها \\(-\\sqrt{x-3}\\)."
    ],
    [
     "<b>Prove inverses:</b> show \\(f(g(x))=x\\) and \\(g(f(x))=x\\).",
     "<b>لإثبات إنهم عكس بعض:</b> لازم \\(f(g(x))=x\\) وكمان \\(g(f(x))=x\\)."
    ],
    [
     "\\(b^x\\) and \\(\\log_bx\\) are inverses, and so are \\(e^x\\) and \\(\\ln x\\).",
     "الأسية \\(b^x\\) عكسها \\(\\log_bx\\)، و \\(e^x\\) عكسها \\(\\ln x\\)."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Even and odd functions",
   "ar_h": "الدوال الزوجية والفردية",
   "pts": [
    [
     "<b>Even:</b> \\(f(-x)=f(x)\\), symmetric about the y-axis: \\(x^2,\\ |x|,\\ \\cos x\\). <b>Odd:</b> \\(f(-x)=-f(x)\\), symmetric about the origin: \\(x^3,\\ \\frac1x,\\ \\sin x,\\ \\tan x\\).",
     "<b>الزوجية:</b> نفس الناتج ومتماثلة حوالين محور y زي \\(x^2\\) و \\(\\cos x\\). <b>الفردية:</b> الإشارة بتتقلب ومتماثلة حوالين الأصل زي \\(x^3\\) و \\(\\sin x\\)."
    ],
    [
     "<b>Test:</b> put \\((-x)\\), simplify, compare. \\(x^2-1\\) is even, \\(-3x^5\\) is odd, \\(|x-1|\\) and \\((x+1)^2\\) are neither.",
     "<b>الاختبار:</b> حط \\((-x)\\) وبسط وقارن. \\(x^2-1\\) زوجية، \\(-3x^5\\) فردية، \\(|x-1|\\) و \\((x+1)^2\\) ولا واحدة."
    ],
    [
     "<b>Combining:</b> sums keep the type. For products odd times odd is <b>even</b>, even times odd is odd ‡ (the book's \"same goes for odd\" is wrong for products).",
     "<b>الجمع والضرب:</b> الجمع بيحافظ على النوع. في الضرب فردية في فردية بتطلع <b>زوجية</b>، وزوجية في فردية بتطلع فردية ‡ (كلام الكتاب غلط في الضرب)."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Limits",
   "ar_h": "النهايات",
   "pts": [
    [
     "A limit is about x <b>near</b> a, not at a. It exists if and only if the left and right limits exist and are equal.",
     "الـ limit بيبص <b>جنب</b> a مش عندها. وموجود لو وبس لو الشمال واليمين موجودين ومتساويين."
    ],
    [
     "<b>Method:</b> substitute. A number: done. \\(\\frac00\\): factor and cancel. Nonzero over 0: does not exist ‡.",
     "<b>الطريقة:</b> عوض. طلع رقم خلاص. طلع \\(\\frac00\\) حلل واختصر. رقم على صفر يبقى مش موجود ‡."
    ],
    [
     "Example: \\(\\lim_{x\\to -3}\\frac{3x+9}{x^2-9}=\\lim_{x\\to -3}\\frac3{x-3}=-\\frac12\\).",
     "مثال: اختصر \\((x+3)\\) يفضل \\(\\frac3{x-3}\\) وعند <bdi dir=\"ltr\">-3</bdi> بيساوي \\(-\\frac12\\)."
    ],
    [
     "\\(\\lim_{x\\to 2}\\frac{x^2-4}{x-2}=4\\), but \\(\\lim_{x\\to 2}\\frac{x^2-5}{x-2}\\) does not exist. And \\(\\lim_{x\\to 0}\\frac{\\sin x}x=1\\).",
     "احفظ التلاتة: \\(\\frac{x^2-4}{x-2}\\) عند 2 بـ 4، و \\(\\frac{x^2-5}{x-2}\\) عند 2 مش موجودة، و \\(\\frac{\\sin x}x\\) عند الصفر بـ 1."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "L'Hospital's rule ‡",
   "ar_h": "قاعدة L'Hospital ‡",
   "pts": [
    [
     "Only for \\(\\frac00\\) or \\(\\frac{\\infty}{\\infty}\\): differentiate the top and the bottom separately, then substitute. For \\(\\infty-\\infty\\) make one fraction first. ‡",
     "بس مع \\(\\frac00\\) أو \\(\\frac{\\infty}{\\infty}\\): فاضل فوق لوحده وتحت لوحده وعوض. ومع \\(\\infty-\\infty\\) وحد المقامات الأول. ‡"
    ],
    [
     "Example: \\(\\frac1x-\\frac1{e^x-1}=\\frac{e^x-1-x}{x(e^x-1)}\\). Using the rule twice as \\(x\\to 0\\) gives \\(\\frac12\\). ‡",
     "مثال: \\(\\frac1x-\\frac1{e^x-1}\\) وحد المقامات وطبق القاعدة مرتين عند الصفر يطلع \\(\\frac12\\). ‡"
    ]
   ]
  },
  {
   "lec": 2,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "A value of the inverse without solving for it, \\(f^{-1}(8)\\) of a square root (Midterm 2018/2019).",
     "قيمة العكسية من غير ما تجيب قانونها، \\(f^{-1}(8)\\) لدالة جذر (Midterm 2018/2019)."
    ],
    [
     "The function g with \\(f(g(x))=g(f(x))=x\\), that is, the inverse of \\(f(x)=11x^7+12\\) (Midterm 2018/2019).",
     "الدالة g اللي \\(f(g(x))=g(f(x))=x\\)، يعني العكسية بتاعة \\(11x^7+12\\) (Midterm 2018/2019)."
    ],
    [
     "Limits come through the definition of the derivative (Finals 2021/2022, 2022/2023 and 2025/2026, Midterm 2018/2019; see Lecture 3), and once through L'Hospital's rule (Final 2017/2018).",
     "الـ limits بتيجي جوه تعريف المشتقة (Final 2021/2022 و Final 2022/2023 و Final 2025/2026 و Midterm 2018/2019، شوف المحاضرة التالتة)، ومرة واحدة بقاعدة L'Hospital في Final 2017/2018."
    ],
    [
     "Even and odd functions, and a plain \"find the limit\" by factoring, have not come in any paper we have. Know them, but give your time to domains, lines and derivatives first.",
     "الزوجية والفردية وحساب limit بالتحليل ماجوش في أي امتحان عندنا. اعرفهم، بس خلي وقتك الأول للـ domain والخطوط والمشتقات."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Straight lines",
   "ar_h": "الخطوط المستقيمة",
   "pts": [
    [
     "\\(y=mx+b\\): m is the slope, b the y-intercept. Get y alone first: \\(y=\\frac{x+1}{3}=\\frac13x+\\frac13\\), slope \\(\\frac13\\).",
     "الشكل \\(y=mx+b\\): الـ m هي الميل. اعزل y الأول، مثلا \\(\\frac{x+1}{3}\\) ميلها \\(\\frac13\\)."
    ],
    [
     "Two points: \\(m=\\frac{y_2-y_1}{x_2-x_1}\\). Example (4, 3), (2, 5): \\(\\frac{5-3}{2-4}=-1\\).",
     "من نقطتين: فرق y على فرق x. مثال <bdi dir=\"ltr\">(4, 3)</bdi> و <bdi dir=\"ltr\">(2, 5)</bdi> الميل سالب واحد."
    ],
    [
     "Point-slope form: \\(y-y_1=m(x-x_1)\\). Through (−1, 1) with slope \\(\\frac12\\): \\(y=\\frac12x+\\frac32\\).",
     "المعادلة: \\(y-y_1=m(x-x_1)\\). مثال: بيعدي بـ <bdi dir=\"ltr\">(−1, 1)</bdi> وميله نص، يبقى \\(y=\\frac12x+\\frac32\\)."
    ],
    [
     "<b>Parallel</b>: same slope. <b>Perpendicular</b>: \\(m_1m_2=-1\\). Perpendicular to \\(y=2x\\) through (2, 0): \\(y=-0.5x+1\\).",
     "المتوازي نفس الميل، والعمودي حاصل ضربهم <bdi dir=\"ltr\">−1</bdi>. مثال: عمودي على \\(y=2x\\) ومن <bdi dir=\"ltr\">(2, 0)</bdi> يبقى \\(y=-0.5x+1\\)."
    ],
    [
     "Horizontal line: slope 0. Vertical line: slope undefined.",
     "الأفقي ميله صفر، والرأسي مالوش ميل."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Definition of the derivative",
   "ar_h": "تعريف المشتقة",
   "pts": [
    [
     "\\[f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}\\] It is the slope of the tangent line and the rate of change.",
     "احفظ التعريف ده زي ما هو: \\[f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}\\] ومعناه ميل المماس ومعدل التغير."
    ],
    [
     "Plan: put (x + h) for every x, subtract f(x), simplify, cancel h, then let h = 0.",
     "الخطة: عوّض بـ \\((x+h)\\)، اطرح، بسّط، اشطب h، وبعدها بس h بصفر."
    ],
    [
     "The trick depends on the type: polynomial, expand; fraction, common denominator; root, multiply by the conjugate.",
     "الحيلة حسب النوع: كثيرة الحدود فك الأقواس، والكسر وحّد المقامات، والجذر اضرب في الـ conjugate."
    ],
    [
     "Results to know: \\(\\frac{1}{2x+5}\\) gives \\(\\frac{-2}{(2x+5)^2}\\); \\(\\sqrt x\\) gives \\(\\frac{1}{2\\sqrt x}\\); \\(-x^2+2\\) gives \\(-2x\\).",
     "النواتج المهمة: \\(\\frac{1}{2x+5}\\) بتدي \\(\\frac{-2}{(2x+5)^2}\\)، والجذر بيدي \\(\\frac{1}{2\\sqrt x}\\)."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Rules",
   "ar_h": "القواعد",
   "pts": [
    [
     "Power rule: \\((x^r)'=r\\,x^{r-1}\\). Constant: 0. \\((mx+b)'=m\\).",
     "قاعدة القوة: نزّل الأس واطرح واحد. الثابت مشتقته صفر، والخط مشتقته ميله."
    ],
    [
     "Rewrite first: \\(\\sqrt[3]{x^4}=x^{4/3}\\), \\(\\frac{1}{x^2}=x^{-2}\\). Example: \\(\\frac{1-x^3}{x}=x^{-1}-x^2\\) gives \\(-\\frac{1}{x^2}-2x\\).",
     "حوّل لأسس الأول: \\(\\sqrt[3]{x^4}=x^{4/3}\\) والـ \\(\\frac{1}{x^2}=x^{-2}\\). ولو المقام حد واحد اقسم."
    ],
    [
     "Constant multiple and sum: keep the number, differentiate term by term. \\(6x^2+3x+5\\) gives \\(12x+3\\).",
     "الرقم المضروب بيفضل، والجمع حد حد. مثال: \\(6x^2+3x+5\\) بتدي \\(12x+3\\)."
    ],
    [
     "<b>General power rule</b>: \\(([g]^r)'=r[g]^{r-1}g'\\). \\((3x-5)^3\\) gives \\(9(3x-5)^2\\).",
     "القوس المرفوع لأس: نزّل، قلل، واضرب في مشتقة اللي جوه. مثال: \\((3x-5)^3\\) بتدي \\(9(3x-5)^2\\)."
    ],
    [
     "\\((\\sqrt g)'=\\frac{g'}{2\\sqrt g}\\). \\(\\sqrt{3x^2+4}\\) gives \\(\\frac{3x}{\\sqrt{3x^2+4}}\\).",
     "الجذر: مشتقة اللي جوه على ضعف الجذر. مثال: \\(\\sqrt{3x^2+4}\\) بتدي \\(\\frac{3x}{\\sqrt{3x^2+4}}\\)."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Tangent lines, higher derivatives and motion",
   "ar_h": "المماس والمشتقات الأعلى والحركة",
   "pts": [
    [
     "Tangent at a: \\(y-f(a)=f'(a)(x-a)\\). \\(y=x^2\\) at (−0.4, 0.16): \\(y=-0.8x-0.16\\).",
     "المماس: \\(y-f(a)=f'(a)(x-a)\\). الـ y من الدالة والميل من المشتقة."
    ],
    [
     "Normal: slope \\(-\\frac{1}{f'(a)}\\). Horizontal tangent: \\(f'(x)=0\\). Parallel to a line of slope m: \\(f'(x)=m\\).",
     "العمودي ميله \\(-\\frac{1}{f'(a)}\\). والأفقي \\(f'(x)=0\\). والموازي لخط: ساوي المشتقة بميل الخط."
    ],
    [
     "Second derivative: differentiate again. \\(3x^4+4x^2\\) gives \\(36x^2+8\\), which is 152 at \\(x=2\\).",
     "المشتقة التانية: اشتق مرتين وبعدين عوّض. مثال: \\(36x^2+8\\) عند 2 بتساوي 152."
    ],
    [
     "\\(v=s'\\), \\(a=v'=s''\\). Rocket \\(160t-16t^2\\): \\(v(0)=160\\), \\(a=-32\\), lands at \\(t=10\\) with \\(v=-160\\).",
     "السرعة مشتقة الموضع والعجلة مشتقة السرعة. الصاروخ بيوصل الأرض عند 10 ثواني بسرعة <bdi dir=\"ltr\">−160</bdi>."
    ],
    [
     "Stops: \\(v=0\\). Hits the ground: \\(s=0\\). Distance before stopping: t from \\(v=0\\), then put it in s.",
     "لو وقف يبقى \\(v=0\\)، ولو خبط الأرض \\(s=0\\). والمسافة قبل الوقوف: هات t وعوّض في s."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Read the slope from an equation, or from two points: in all three latest papers (Exams 2023/24, 2024/25 and 2025/26).",
     "اقرا الميل من المعادلة أو هاته من نقطتين: جه في امتحانات <bdi dir=\"ltr\">2023/24</bdi> و <bdi dir=\"ltr\">2024/25</bdi> و <bdi dir=\"ltr\">2025/26</bdi>."
    ],
    [
     "The line through (3, 1) and (4, −1), \\(y=-2(x-3)+1\\): the same question in Exams 2021/22, 2024/25 and 2025/26.",
     "الخط اللي بيعدي بـ <bdi dir=\"ltr\">(3, 1)</bdi> و <bdi dir=\"ltr\">(4, −1)</bdi> اتكرر بالنص في <bdi dir=\"ltr\">2021/22</bdi> و <bdi dir=\"ltr\">2024/25</bdi> و <bdi dir=\"ltr\">2025/26</bdi>."
    ],
    [
     "Rules of parallel and perpendicular lines and the point-slope form, as statements (Exams 2023/24 and 2024/25).",
     "جمل نظري عن المتوازي والمتعامد والـ point-slope form (امتحانات <bdi dir=\"ltr\">2023/24</bdi> و <bdi dir=\"ltr\">2024/25</bdi>)."
    ],
    [
     "Definition of the derivative as a choice (Midterm 2018/19, Exams 2021/22 and 2025/26), and as an essay on \\(\\frac{1}{2x+5}\\) (Exam 2022/23).",
     "التعريف جه اختيارات (ميدترم <bdi dir=\"ltr\">2018/19</bdi> وامتحانات <bdi dir=\"ltr\">2021/22</bdi> و <bdi dir=\"ltr\">2025/26</bdi>)، وجه مقالي على \\(\\frac{1}{2x+5}\\) في <bdi dir=\"ltr\">2022/23</bdi>."
    ],
    [
     "General power rule: \\((x^4-7x+1)^{30}\\) (Exams 2021/22 and 2025/26) and \\(\\sqrt{4x^2+5}\\) at 1 (Midterm 2018/19, Exams 2022/23 and 2024/25).",
     "القوة العامة: \\((x^4-7x+1)^{30}\\) في <bdi dir=\"ltr\">2021/22</bdi> و <bdi dir=\"ltr\">2025/26</bdi>، والجذر \\(\\sqrt{4x^2+5}\\) عند 1 اتكرر تلات مرات."
    ],
    [
     "Short derivatives of a constant, a line and a polynomial (Exams 2021/22, 2022/23, 2024/25 and 2025/26).",
     "مشتقات سريعة لثابت أو خط أو كثيرة حدود (امتحانات <bdi dir=\"ltr\">2021/22</bdi> و <bdi dir=\"ltr\">2022/23</bdi> و <bdi dir=\"ltr\">2024/25</bdi> و <bdi dir=\"ltr\">2025/26</bdi>)."
    ],
    [
     "Tangent and normal lines, tangents parallel to a line, acceleration and stopping distance (Midterm and Exam 2018/19).",
     "المماس والعمودي، والمماس الموازي لخط، والعجلة ومسافة الوقوف (ميدترم وفاينال <bdi dir=\"ltr\">2018/19</bdi>)."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "The rules in one place",
   "ar_h": "القواعد كلها في مكان واحد",
   "pts": [
    [
     "<b>Product:</b> \\((fg)'=f'g+fg'\\). Never \\(f'g'\\).",
     "الضرب: مشتقة الأولى في التانية زائد الأولى في مشتقة التانية."
    ],
    [
     "<b>Quotient:</b> \\(\\left(\\frac fg\\right)'=\\frac{f'g-fg'}{g^2}\\). Start with the top; keep the bottom squared.",
     "القسمة: مشتقة البسط في المقام ناقص البسط في مشتقة المقام، على المقام تربيع."
    ],
    [
     "<b>Chain:</b> \\([f(g(x))]'=f'(g(x))\\,g'(x)\\). Most used: \\((u^n)'=nu^{n-1}u'\\) and \\((\\sqrt u)'=\\frac{u'}{2\\sqrt u}\\).",
     "السلسلة: اشتق اللي بره واللي جوه ثابت، واضرب في مشتقة اللي جوه."
    ],
    [
     "Only a number on top or on the bottom? Use a negative power or take the number out, no quotient rule.",
     "لو فيه رقم لوحده في البسط أو المقام، بلاش quotient rule: أس سالب أو طلّع الرقم بره."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Tables to memorise",
   "ar_h": "جداول للحفظ",
   "pts": [
    [
     "\\((\\sin x)'=\\cos x\\), \\((\\cos x)'=-\\sin x\\), \\((\\tan x)'=\\sec^2x\\), \\((\\cot x)'=-\\csc^2x\\).",
     "المثلثية: اللي بيبدأ بـ c مشتقته بالسالب."
    ],
    [
     "\\((\\sin^{-1}x)'=\\frac{1}{\\sqrt{1-x^2}}\\), \\((\\tan^{-1}x)'=\\frac{1}{1+x^2}\\), \\((\\sec^{-1}x)'=\\frac{1}{|x|\\sqrt{x^2-1}}\\).",
     "العكسية: الـ sin معاها جذر وناقص، والـ tan معاها زائد من غير جذر."
    ],
    [
     "\\(\\cos^{-1}\\), \\(\\cot^{-1}\\), \\(\\csc^{-1}\\): the same three with a minus. (The First rev misprints \\(\\cot^{-1}x\\) as \\(\\cot^2x\\). ‡)",
     "التلاتة التانيين نفس القوانين بالسالب. وخلي بالك من غلطة الطباعة في cot."
    ],
    [
     "With an inside u, multiply by \\(u'\\): \\((\\tan^{-1}(x^3))'=\\frac{3x^2}{1+x^6}\\).",
     "لو جواها دالة، ربّعها كلها في المقام واضرب في مشتقتها."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Method: product and quotient with brackets",
   "ar_h": "طريقة حل: ضرب وقسمة بأقواس",
   "pts": [
    [
     "<b>Product:</b> \\(y=(x+2)^4(3x-1)^2\\). \\(y'=4(x+2)^3(3x-1)^2+6(x+2)^4(3x-1)\\). Take out the smaller powers: \\(2(x+2)^3(3x-1)(9x+4)\\).",
     "في الضرب: اشتق كل قوس بالـ chain rule جوه الـ product، وبعدين خد أصغر الأسس عامل مشترك."
    ],
    [
     "<b>Quotient:</b> \\(y=\\frac{2x-1}{x+3}\\). \\(y'=\\frac{2(x+3)-(2x-1)}{(x+3)^2}=\\frac{7}{(x+3)^2}\\).",
     "في القسمة: وزّع السالب على القوس كله، وبسّط البسط بس."
    ],
    [
     "<b>Quotient with a power:</b> \\(\\frac{x^3}{(x^2+4)^2}\\) gives \\(\\frac{x^2(12-x^2)}{(x^2+4)^3}\\) after cancelling one bracket.",
     "لو المقام قوس تربيع، اشطب قوس واحد فأس المقام يبقى 3 بدل 4."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Method: slope with trigonometric functions",
   "ar_h": "طريقة حل: الميل مع الدوال المثلثية",
   "pts": [
    [
     "Differentiate, then put the number. \\(f(x)=5\\sin x+2x\\) at \\(\\pi\\): \\(f'(x)=5\\cos x+2\\), so the slope is \\(-5+2=-3\\).",
     "اشتق الأول وبعدين عوّض، والزاوية بالـ radian."
    ],
    [
     "\\(f(x)=2\\tan^{-1}x+5x\\) at 0: \\(f'(0)=2+5=7\\). At 0, \\(\\sin^{-1}\\) and \\(\\tan^{-1}\\) have slope 1, \\(\\cos^{-1}\\) has slope \\(-1\\).",
     "عند الصفر المشتقات العكسية بـ 1 أو \\(-1\\)، فالحسبة في ثانية."
    ],
    [
     "\\(\\sin^2x\\) has the power outside: \\(2\\sin x\\cos x\\). \\(\\sin(x^2)\\) has it inside: \\(2x\\cos(x^2)\\).",
     "شوف الأس فين الأول: بره الدالة ولا جوه الزاوية."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Method: implicit curves and tangent lines",
   "ar_h": "طريقة حل: الاشتقاق الضمني والمماس",
   "pts": [
    [
     "Differentiate both sides. Every y gives a \\(y'\\); \\((xy)'=y+xy'\\). Put the point, find \\(y'=m\\), then \\(y-y_1=m(x-x_1)\\).",
     "اشتق الطرفين، كل y معاها \\(y'\\)، عوّض بالنقطة، هات الميل، واكتب المعادلة."
    ],
    [
     "\\(x^2+y^2=25\\) at \\((3,4)\\): \\(6+8y'=0\\), \\(m=-\\frac34\\), \\(y-4=-\\frac34(x-3)\\).",
     "مثال الدايرة: الميل \\(-\\frac34\\)، وبعدها عوّض في معادلة الخط."
    ],
    [
     "\\(y^2+ye^x=e^{2x}+1\\) at \\((0,1)\\): \\(2y'+y'+1=2\\), \\(m=\\frac13\\), \\(y=\\frac13x+1\\).",
     "مثال الامتحان: بعد التعويض \\(3y'=1\\)، والمعادلة \\(y=\\frac13x+1\\)."
    ],
    [
     "\\(y=\\sqrt{x^2+16}\\) at \\(x=3\\): \\(y_1=5\\), \\(m=\\frac35\\), \\(y-5=\\frac35(x-3)\\).",
     "لو مديك x بس، هات y من الدالة الأصلية الأول."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Differentiate a quotient</b> such as \\(\\frac{x}{x+1}\\) or \\(\\frac{x}{x-1}\\) (Exam 2025/26, Exam 2024/25, and inside an essay part in Exam 2023/24).",
     "كسر بسيط زي \\(\\frac{x}{x+1}\\) بيتكرر، اختياري ومقالي. الأول ناتجه موجب 1 على المقام تربيع، والتاني سالب 1."
    ],
    [
     "<b>Product of brackets with powers</b> such as \\((2x+2)^3(5x+1)\\) or \\((2x+1)(4x+3)^2\\) (Exam 2025/26, Exam 2024/25), and in Exam 2023/24 with an ln term added. \\((6x^3-x)(10-20x)\\) from the First rev came as true or false (Exam 2024/25).",
     "ضرب أقواس عليها أسس، سؤال مقالي ثابت في آخر 3 سنين. اكتب السطر الأول كامل وبعدين بسّط."
    ],
    [
     "<b>Sin and roots:</b> \\(2\\sqrt x-3\\sin x\\) as a choice (Exam 2022/23); \\(x^2\\sin x\\) and \\(\\sqrt x(1+x)\\) (Midterm 2022/23).",
     "الـ sin والجذر: جم اختياري في الفاينال كجمع، وفي الميدتيرم كضرب."
    ],
    [
     "<b>Slope at a point:</b> \\(3\\cos x+4x\\) at \\(\\frac{\\pi}{2}\\) and \\(3\\cos^{-1}x+4x\\) at 0 (Exam 2021/22 and the 2017/18 and 2018/19 finals). Both slopes are 1. In Exam 2021/22 the item \\(3\\sin^{-1}x-4x\\) at 0 has the true value \\(-1\\), which is not among its choices.",
     "سؤال الميل بييجي بنفس الأرقام: الناتج 1 في الاتنين. وفيه سؤال في 2021/22 إجابته الصح \\(-1\\) ومش موجودة في الاختيارات."
    ],
    [
     "<b>Tangent to</b> \\(y^2+ye^x=e^{2x}+1\\) at \\((0,1)\\) (Exam 2017/18 and Exam 2021/22), and the slope of \\(x+y=xy\\) at \\((2,2)\\), which is \\(-1\\) (Exam 2021/22).",
     "المماس ده جه مرتين بالنص، والمعادلة \\(y=\\frac13x+1\\). وجه كمان صح وغلط على \\(x+y=xy\\) والميل \\(-1\\)."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Three functions, three jobs",
   "ar_h": "تلات دوال، تلات وظايف",
   "pts": [
    [
     "\\(f\\): <b>where</b> (the y values). \\(f'\\): <b>slope</b> (up or down). \\(f''\\): <b>concavity</b> (∪ or ∩).",
     "الدالة نفسها للمكان والـ y، والمشتقة الأولى للاتجاه، والتانية للتقعر."
    ],
    [
     "\\(f'\\gt 0\\) increasing, \\(f'\\lt 0\\) decreasing. \\(f''\\gt 0\\) concave up ∪, \\(f''\\lt 0\\) concave down ∩.",
     "الأولى موجبة طالع وسالبة نازل. التانية موجبة ∪ وسالبة ∩."
    ],
    [
     "<b>Critical value:</b> \\(f'(a)=0\\) (or \\(f'\\) does not exist while f is defined). It is only a candidate.",
     "القيمة الحرجة مرشحة بس، مش لازم تطلع قمة ولا قاع."
    ],
    [
     "<b>First derivative test:</b> + to − is a maximum; − to + is a minimum; no change is nothing (saddle point).",
     "من موجب لسالب قمة، من سالب لموجب قاع، من غير تغيير saddle point."
    ],
    [
     "<b>Second derivative test:</b> at a critical value, \\(f''\\lt 0\\) is a maximum, \\(f''\\gt 0\\) is a minimum, \\(f''=0\\) says nothing.",
     "سالب قمة، موجب قاع، صفر ارجع للاختبار الأول."
    ],
    [
     "<b>Inflection point:</b> \\(f''=0\\) <b>and</b> the sign of \\(f''\\) changes.",
     "الانقلاب محتاج شرطين: بصفر <b>و</b>الإشارة تتغير."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "The full question in 6 lines",
   "ar_h": "السؤال الكامل في 6 سطور",
   "pts": [
    [
     "Example \\(f(x)=x^3-3x^2-9x+3\\): \\[f'=3(x+1)(x-3)=0\\] \\[x=-1,\\ 3\\]",
     "الأول فاضل وحلل: القيم الحرجة سالب 1 و 3."
    ],
    [
     "Signs +, −, +: increasing on \\((-\\infty,-1)\\cup(3,\\infty)\\), decreasing on \\((-1,3)\\).",
     "الإشارات موجب سالب موجب، يبقى طالعة نازلة طالعة."
    ],
    [
     "Local max \\((-1,8)\\), local min \\((3,-24)\\); y always from the original f.",
     "القمة \\((-1,8)\\) والقاع \\((3,-24)\\)، والـ y من f الأصلية."
    ],
    [
     "\\(f''=6x-6=0\\) at 1: concave down on \\((-\\infty,1)\\), concave up on \\((1,\\infty)\\), inflection \\((1,-8)\\).",
     "التقعر بيتغير عند 1، والانقلاب \\((1,-8)\\)."
    ],
    [
     "<b>Fourth degree trap:</b> \\(3x^4-8x^3+1\\) has \\(f'=12x^2(x-2)\\). \\(x^2\\) never changes sign, so min \\((2,-15)\\) and <b>no local maximum</b>; inflection at 0 and \\(\\frac43\\).",
     "فخ الدرجة الرابعة: العامل المربع ما بيغيرش الإشارة، فالصفر مش قمة ولا قاع، بس هو نقطة انقلاب."
    ],
    [
     "<b>Closed interval:</b> compare f at the critical values inside and at both ends. \\(x^3-3x^2-9x+1\\) on \\([-2,6]\\): absolute max \\((6,55)\\), absolute min \\((3,-26)\\).",
     "في الفترة المغلقة احسب الأطراف كمان، وقارن كل قيم y."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Asymptotes and limits at infinity",
   "ar_h": "الـ asymptotes والنهايات عند ما لا نهاية",
   "pts": [
    [
     "Top power smaller: limit 0. Equal powers: ratio of the leading coefficients, \\(\\frac{10x^2+100}{5x^2-8}\\to2\\). Top power larger: no finite limit.",
     "أس البسط أصغر: صفر. متساويين: اقسم المعاملات. أس البسط أكبر: مفيش نهاية محدودة."
    ],
    [
     "Horizontal asymptote \\(y=\\) the limit; vertical asymptote \\(x=a\\) where the denominator is zero.",
     "الأفقي من النهاية، والرأسي من صفر المقام."
    ],
    [
     "\\(\\frac{12}{x}+3x+1\\), \\(x\\gt 0\\): minimum \\((2,13)\\), asymptotes the y-axis and the line \\(y=3x+1\\).",
     "مثال المحاضرة: قاع \\((2,13)\\)، ومحور y والخط المايل \\(y=3x+1\\) هما الـ asymptotes."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Optimization and motion",
   "ar_h": "الـ optimization والحركة",
   "pts": [
    [
     "Objective (what to maximize or minimize) + constraint (the fixed number); substitute to get one variable; derivative = 0; check with \\(f''\\).",
     "معادلتين: المطلوب والثابت. عوض لحد ما يفضل متغير واحد، وفاضل وساوي بصفر واتأكد."
    ],
    [
     "Garden with 300 m of fence: \\(A=150x-x^2\\), \\(x=75\\), so 75 m × 75 m.",
     "الجنينة: المشتقة بصفر عند 75، يعني مربع."
    ],
    [
     "Cost \\(20x+15y\\) with \\(xy=75\\): \\(x=7.5\\), \\(y=10\\). Canvas \\(2x^2+2xy\\) with \\(x^2y=250\\): \\(x=5\\), \\(y=10\\).",
     "التكلفة: 7.5 و 10. والمظلة: 5 و 10."
    ],
    [
     "Ball \\(f(t)=-12t^2+32t+150\\): \\(f'(t)=0\\) at \\(t=\\frac43\\) s, maximum height \\(\\frac{514}{3}\\) ft.",
     "أقصى ارتفاع لما السرعة بصفر: الوقت من المشتقة، والارتفاع من f الأصلية."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>The full written question</b> (increasing, decreasing, local max and min, concavity, inflection): \\(3x^4-4x^3+2\\) (Final 2024/2025, Midterm 2022/2023 Model B, Final 2017/2018) and \\(x^3-3x^2-9x+1\\) (Final 2021/2022, Midterm 2023/2024 Model A).",
     "السؤال المقالي الكامل بيتكرر <b>بنفس الدوال بالنص</b>، فاحفظ خطواته."
    ],
    [
     "<b>Another written one:</b> \\((x-2)^4+1\\) (Final 2018/2019): derivatives, intervals, max and min, concavity, and the trap that there is no inflection point.",
     "في فاينال 2018/2019 جت دالة قوس أس 4، والفخ إن مفيش نقطة انقلاب."
    ],
    [
     "<b>Choice questions:</b> the maximum of \\(4x-x^2\\), its place or its value (Finals 2021/2022, 2018/2019, 2017/2018); largest interval of increase, decrease or concavity (Final 2021/2022, Midterm 2018/2019); the inflection point of \\(x^3-6x^2\\) (Final 2018/2019); local maximum on \\([-2,6]\\), endpoints counted (Final 2022/2023); local max or min points of \\(3x^4-8x^3+1\\) (it has no maximum), \\(x^4-12x^3\\) and \\(x^3-3x^2-9x+3\\) (Midterm 2018/2019).",
     "الاختياري: مكان القمة أو قيمتها، وفترات التزايد والتناقص والتقعر، ونقطة الانقلاب."
    ],
    [
     "Read the word: \"at x =\" wants x, \"value\" wants y, \"point\" wants \\((x,y)\\). Wrong choices are often a correct number for a different question.",
     "الاختيارات الغلط غالبًا أرقام صح بس لسؤال تاني، فركز المطلوب x ولا y ولا النقطة."
    ],
    [
     "Optimization word problems have not appeared in any paper on file, but they are in the lecture.",
     "مسايل الـ optimization ما جتش في أي امتحان من اللي معانا، بس هي جوه المحاضرة فذاكرها."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Rules to memorise",
   "ar_h": "قواعد لازم تتحفظ",
   "pts": [
    [
     "\\[(e^x)'=e^x\\]\\[(e^{g})'=e^{g}\\,g'\\]Copy the exponential, multiply by the derivative of the exponent.",
     "انقل الـ exponential زي ما هي واضرب في مشتقة الأس."
    ],
    [
     "\\[(b^x)'=b^x\\ln b\\]\\[(b^{g})'=b^{g}\\,g'\\ln b\\]",
     "لو الأساس مش \\(e\\) زود الضرب في \\(\\ln b\\)."
    ],
    [
     "\\[(\\ln x)'=\\frac1x\\qquad(\\ln g)'=\\frac{g'}{g}\\]",
     "مشتقة \\(\\ln\\) هي مشتقة اللي جوه على اللي جوه."
    ],
    [
     "\\[(\\log_bg)'=\\frac{g'}{g\\ln b}\\]\\(\\log x\\) with no base means base 10.",
     "نفس قاعدة \\(\\ln\\) بس \\(\\ln b\\) في المقام، والـ \\(\\log x\\) من غير أساس يعني 10."
    ],
    [
     "<b>Laws:</b> \\(\\ln(xy)=\\ln x+\\ln y\\), \\(\\ln\\frac1x=-\\ln x\\), \\(\\ln\\frac xy=\\ln x-\\ln y\\), \\(\\ln x^b=b\\ln x\\). Nothing for \\(\\ln(x+y)\\).",
     "الضرب جمع والقسمة طرح والأس ينزل قدام، ومفيش قانون للجمع اللي جوه."
    ],
    [
     "\\(e^{\\ln x}=x\\) for \\(x\\gt 0\\), \\(\\ln e^x=x\\), \\(\\ln 1=0\\), \\(b^x=e^{x\\ln b}\\).",
     "الـ \\(e\\) والـ \\(\\ln\\) بيلغوا بعض، والـ \\(\\ln 1\\) بصفر."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Differentiate: one example per type",
   "ar_h": "التفاضل: مثال لكل نوع",
   "pts": [
    [
     "<b>e with a bracket in the power:</b> \\(y=e^{(2x+5)^3}\\), \\(y'=6(2x+5)^2e^{(2x+5)^3}\\).",
     "لو الأس قوس مرفوع، مشتقته لوحدها محتاجة سلسلة وبعدين اضرب."
    ],
    [
     "<b>Power inside ln:</b> \\(y=\\ln(3x+2)^5=5\\ln(3x+2)\\), \\(y'=\\frac{15}{3x+2}\\). Bring the power down first.",
     "لو الأس على القوس اللي جوه \\(\\ln\\)، نزله الأول وبعدين فاضل."
    ],
    [
     "<b>Power on the whole ln:</b> \\(y=[\\ln(e^{2x}+1)]^2\\), \\(y'=\\frac{4e^{2x}\\ln(e^{2x}+1)}{e^{2x}+1}\\). Use the power rule.",
     "لو الأس على الـ \\(\\ln\\) كلها استخدم قاعدة القوة مش خاصية اللوغاريتم."
    ],
    [
     "<b>ln of a fraction:</b> expand first. \\(y=\\ln\\frac{x^2\\sin x}{2x+1}\\) gives \\(y'=\\frac2x+\\cot x-\\frac{2}{2x+1}\\).",
     "لو \\(\\ln\\) لكسر كبير فك الأول بالقوانين وبعدين فاضل كل حد."
    ],
    [
     "<b>Product:</b> \\((x\\ln x)'=\\ln x+1\\); \\((x^2e^{-x})'=e^{-x}(2x-x^2)\\).",
     "الضرب بيطلع حدين دايما، وخد الـ exponential عامل مشترك في الآخر."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Logarithmic differentiation",
   "ar_h": "التفاضل اللوغاريتمي",
   "pts": [
    [
     "<b>Use it</b> for a big product or quotient, or when \\(x\\) is in the base <b>and</b> in the exponent.",
     "استخدمه في الضرب والقسمة الكبيرة، أو لما x تبقى في الأساس والأس مع بعض."
    ],
    [
     "<b>Steps:</b> ln of both sides, expand, differentiate (left side \\(\\frac{y'}{y}\\)), multiply by \\(y\\), write the original function instead of \\(y\\).",
     "الخطوات: خد \\(\\ln\\)، فك، فاضل، اضرب في y، وعوض بالدالة الأصلية."
    ],
    [
     "<b>Example:</b> \\(y=x^x\\): \\(\\ln y=x\\ln x\\), \\(\\frac{y'}{y}=\\ln x+1\\), \\(y'=x^x(\\ln x+1)\\).",
     "مثال \\(x^x\\): الناتج \\(x^x(\\ln x+1)\\)، احفظه."
    ],
    [
     "If \\(x^x\\) is in the bottom, its part of \\(\\frac{y'}{y}\\) is \\(-\\ln x-1\\).",
     "لو \\(x^x\\) في المقام نصيبها \\(-\\ln x-1\\)، والسالب على الحدين."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Equations, tangents, max and min",
   "ar_h": "المعادلات والمماس والعظمى والصغرى",
   "pts": [
    [
     "<b>Unknown in the power:</b> join the exponentials, isolate, take ln. \\(e^{2-x}=4\\) gives \\(x=2-\\ln 4\\).",
     "المجهول في الأس: لم الأسس، خليها لوحدها، وخد \\(\\ln\\)."
    ],
    [
     "<b>Unknown inside ln:</b> isolate, then go to \\(e\\). \\(5\\ln 2x=8\\) gives \\(x=\\frac{e^{1.6}}{2}\\approx 2.477\\).",
     "المجهول جوه \\(\\ln\\): خليها لوحدها وحول لـ \\(e\\)."
    ],
    [
     "<b>\\(e^x\\) is never zero.</b> \\(5^x(6-3x)=0\\) has only \\(x=2\\).",
     "الـ exponential عمرها ما بتبقى صفر، فارمي العامل ده."
    ],
    [
     "<b>Tangent to \\(y^2+ye^x=e^{2x}+1\\) at \\((0,1)\\):</b> \\(2yy'+y'e^x+ye^x=2e^{2x}\\), \\(y'=\\frac13\\), \\(y=\\frac13x+1\\).",
     "المماس الضمني: فاضل، عوض بالنقطة، الميل تلت."
    ],
    [
     "<b>Max and min:</b> \\(f=-1+(x-1)^2e^x\\), \\(f'=e^x(x-1)(x+1)\\): max \\((-1,\\,0.472)\\), min \\((1,-1)\\).",
     "خد \\(e^x\\) عامل مشترك، ساوي الباقي بالصفر، وعوض في الدالة الأصلية."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Growth and decay",
   "ar_h": "النمو والاضمحلال",
   "pts": [
    [
     "\\[P'=kP\\ \\Rightarrow\\ P(t)=P_0e^{kt}\\]\\(k\\gt 0\\) growth, \\(k\\lt 0\\) decay.",
     "خد الـ k من المعادلة وحطها في الأس، والقيمة الابتدائية قدام."
    ],
    [
     "<b>When?</b> \\(t=\\frac{1}{k}\\ln\\frac{P}{P_0}\\). <b>Double:</b> \\(\\frac{\\ln 2}{k}\\). <b>Half-life:</b> \\(\\frac{\\ln 0.5}{k}\\).",
     "سؤال \"امتى\": اقسم على البداية وخد \\(\\ln\\) واقسم على k."
    ],
    [
     "<b>How fast?</b> Put \\(P\\) in \\(P'=kP\\); no exponential is needed.",
     "سؤال \"بسرعة قد إيه\": عوض في المعادلة التفاضلية على طول."
    ],
    [
     "<b>Example:</b> \\(Q'=-0.06Q\\), \\(Q(0)=50\\): \\(Q(24)\\approx 11.8\\) mg, 10 mg after about 26.8 hours, half-life about 11.55 hours.",
     "مثال الدوا: 11.8 مللي جرام بعد 24 ساعة، ووقت النص 11.55 ساعة."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Choice questions:</b> derivatives of \\(e^x\\), \\(e^{2x+1}\\), \\(x^2e^x\\), \\(\\ln(x+1)\\), \\(\\ln(6x+1)\\) (Final 2025/2026). True or false on \\((\\ln x)'=\\frac1x\\) (Final 2024/2025).",
     "أسئلة اختياري مباشرة على مشتقة \\(e\\) و \\(\\ln\\) في فاينال 2025/2026، وصح وغلط في 2024/2025."
    ],
    [
     "<b>Written, every final from 2023/2024 on:</b> one \\(e^{(\\ldots)}\\) and one \\(\\ln(\\ldots)^n\\). Examples: \\(e^{(3x+1)^2}\\) and \\(\\ln(4x+3)^4\\) (Final 2025/2026), \\(e^{5x+1}\\) and \\(\\ln(3x+1)^4\\) (Final 2024/2025), \\(e^{(x^2+3)^4}\\) and \\(\\ln(2x^3+1)^5\\) (Final 2023/2024).",
     "المقالي من 2023/2024 وبعدها: لازم واحدة \\(e\\) وواحدة \\(\\ln\\) بأس. دول أضمن درجات في المحاضرة."
    ],
    [
     "<b>Midterm:</b> \\(y=\\ln x^2\\) (Midterm 2022/2023), answer \\(\\frac2x\\).",
     "في الميدتيرم جه \\(\\ln x^2\\) وإجابته \\(\\frac2x\\)."
    ],
    [
     "<b>Tangent line</b> to \\(y^2+ye^x=e^{2x}+1\\) at \\((0,1)\\) (Finals 2017/2018 and 2021/2022).",
     "معادلة المماس دي جت بالنص في 2017/2018 و 2021/2022."
    ],
    [
     "<b>Logarithmic differentiation</b> with \\(x^x\\) in the bottom, and a <b>population</b> problem (Finals 2017/2018 and 2018/2019). The world population question is the lecture example word for word.",
     "التفاضل اللوغاريتمي ومسألة السكان جم في 2017/2018 و 2018/2019، ومسألة سكان العالم هي مثال المحاضرة بالنص."
    ],
    [
     "<b>Only once:</b> L'Hospital's rule ‡ (Final 2017/2018), not in the present lectures.",
     "قاعدة L'Hospital جت مرة واحدة في 2017/2018 ومش في المحاضرات الحالية. ‡"
    ]
   ]
  },
  {
   "lec": 7,
   "h": "The method in five steps",
   "ar_h": "الطريقة في خمس خطوات",
   "pts": [
    [
     "(1) Open brackets or divide each term: integrals have no product rule and no quotient rule. (2) Write roots and fractions as powers. (3) Integrate term by term. (4) One \\(+c\\). (5) Differentiate back to check.",
     "خطوات الحل: (1) افتح الأقواس أو اقسم كل حد، لأن مفيش قاعدة ضرب ولا قسمة. (2) حول الجذور والكسور لأسس. (3) كامل حد حد. (4) اكتب \\(+c\\) مرة واحدة. (5) فاضل إجابتك للمراجعة."
    ],
    [
     "Power rule: \\(\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+c\\) for \\(n\\ne-1\\), and \\(\\int\\frac1x\\,dx=\\ln|x|+c\\).",
     "قاعدة القوة: \\(\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+c\\) لكل \\(n\\ne-1\\)، و \\(\\int\\frac1x\\,dx=\\ln|x|+c\\)."
    ],
    [
     "Example, dividing first: \\[\\int\\frac{4x^{10}-2x^4+15x^2}{x^3}\\,dx\\]\\[=\\int\\left(4x^7-2x+\\frac{15}{x}\\right)dx\\]\\[=\\frac12x^8-x^2+15\\ln|x|+c\\]",
     "مثال على القسمة: \\[\\int\\frac{4x^{10}-2x^4+15x^2}{x^3}\\,dx\\]\\[=\\int\\left(4x^7-2x+\\frac{15}{x}\\right)dx\\]\\[=\\frac12x^8-x^2+15\\ln|x|+c\\]"
    ],
    [
     "F is an antiderivative of f when \\(F'=f\\). The indefinite integral \\(F(x)+c\\) is the whole family; its curves are vertical translations of each other.",
     "الـ F تبقى antiderivative للـ f لما \\(F'=f\\)، والتكامل غير المحدد هو العيلة كلها \\(F(x)+c\\)، ومنحنياتها نفس المنحنى مرفوع أو منزل."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "The formulas that come most",
   "ar_h": "أكتر قوانين بتيجي",
   "pts": [
    [
     "\\(\\int e^{kx}\\,dx=\\frac1ke^{kx}+c\\), \\(\\int a^x\\,dx=\\frac{a^x}{\\ln a}+c\\).",
     "الأسية: \\(\\int e^{kx}\\,dx=\\frac1ke^{kx}+c\\)، ولو الأساس a يبقى \\(\\int a^x\\,dx=\\frac{a^x}{\\ln a}+c\\)."
    ],
    [
     "\\(\\int\\sin x\\,dx=-\\cos x+c\\), \\(\\int\\cos x\\,dx=\\sin x+c\\), \\(\\int\\sec^2x\\,dx=\\tan x+c\\), \\(\\int\\csc^2x\\,dx=-\\cot x+c\\).",
     "الـ trig: تكامل \\(\\sin x\\) هو \\(-\\cos x\\)، و \\(\\cos x\\) هو \\(\\sin x\\)، و \\(\\sec^2x\\) هو \\(\\tan x\\)، و \\(\\csc^2x\\) هو \\(-\\cot x\\)، وكلهم زائد c."
    ],
    [
     "\\(\\int\\sec x\\tan x\\,dx=\\sec x+c\\), \\(\\int\\csc x\\cot x\\,dx=-\\csc x+c\\), \\(\\int\\sinh x\\,dx=\\cosh x+c\\), \\(\\int\\cosh x\\,dx=\\sinh x+c\\).",
     "وكمان: تكامل \\(\\sec x\\tan x\\) هو \\(\\sec x\\)، و \\(\\csc x\\cot x\\) هو \\(-\\csc x\\)، و \\(\\sinh x\\) هو \\(\\cosh x\\) من غير سالب، و \\(\\cosh x\\) هو \\(\\sinh x\\)."
    ],
    [
     "\\(\\int\\frac{1}{\\sqrt{a^2-x^2}}\\,dx=\\sin^{-1}\\frac xa+c\\), \\(\\int\\frac{1}{x^2+a^2}\\,dx=\\frac1a\\tan^{-1}\\frac xa+c\\). Example: \\(\\int\\frac{4}{x^2+36}\\,dx=\\frac23\\tan^{-1}\\frac x6+c\\).",
     "الـ inverse trig: بالجذر \\(\\sin^{-1}\\frac xa\\)، ومن غير جذر \\(\\frac1a\\tan^{-1}\\frac xa\\). مثال \\(\\int\\frac{4}{x^2+36}\\,dx=\\frac23\\tan^{-1}\\frac x6+c\\)."
    ],
    [
     "Slide error: \\(\\int\\frac{1}{x^2-a^2}\\,dx=-\\frac1a\\coth^{-1}\\frac xa+c\\); the lecture lost the minus. ‡",
     "غلطة في السلايد: \\(\\int\\frac{1}{x^2-a^2}\\,dx=-\\frac1a\\coth^{-1}\\frac xa+c\\)، والمحاضرة ناسية السالب. ‡"
    ]
   ]
  },
  {
   "lec": 7,
   "h": "When f and f' are both there, and trig squares",
   "ar_h": "لما الدالة ومشتقتها موجودين، وتربيع الـ trig",
   "pts": [
    [
     "\\(\\int\\frac{f'}{f}\\,dx=\\ln|f|+c\\). Example: \\(\\int\\frac{x}{x^2+1}\\,dx=\\frac12\\ln(x^2+1)+c\\).",
     "مشتقة على دالة: \\(\\int\\frac{f'}{f}\\,dx=\\ln|f|+c\\). مثال \\(\\int\\frac{x}{x^2+1}\\,dx=\\frac12\\ln(x^2+1)+c\\)."
    ],
    [
     "\\(\\int f'e^f\\,dx=e^f+c\\). Example: \\(\\int x^2e^{x^3}dx=\\frac13e^{x^3}+c\\).",
     "مشتقة جنب \\(e^f\\): الناتج \\(e^f+c\\). مثال \\(\\int x^2e^{x^3}dx=\\frac13e^{x^3}+c\\)."
    ],
    [
     "\\(\\int f'f^n\\,dx=\\frac{f^{n+1}}{n+1}+c\\). Example: \\(\\int\\frac{\\ln x}{x}\\,dx=\\frac{(\\ln x)^2}{2}+c\\), but \\(\\int\\frac{1}{x\\ln x}\\,dx=\\ln|\\ln x|+c\\).",
     "مشتقة جنب قوة: \\(\\frac{f^{n+1}}{n+1}+c\\). مثال \\(\\int\\frac{\\ln x}{x}\\,dx=\\frac{(\\ln x)^2}{2}+c\\)، إنما \\(\\int\\frac{1}{x\\ln x}\\,dx=\\ln|\\ln x|+c\\)."
    ],
    [
     "\\(\\int\\sin^2x\\,dx=\\frac x2-\\frac{\\sin2x}{4}+c\\), \\(\\int\\cos^2x\\,dx=\\frac x2+\\frac{\\sin2x}{4}+c\\), \\(\\int\\tan^2x\\,dx=\\tan x-x+c\\).",
     "التربيع بالمتطابقات: \\(\\int\\sin^2x\\,dx=\\frac x2-\\frac{\\sin2x}{4}+c\\)، والـ \\(\\cos^2\\) زيها بالموجب، و \\(\\int\\tan^2x\\,dx=\\tan x-x+c\\)."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Definite integral and area",
   "ar_h": "التكامل المحدد والمساحة",
   "pts": [
    [
     "If f is continuous on \\([a,b]\\): \\(\\int_a^bf(x)\\,dx=F(b)-F(a)\\). The answer is a number, with no c.",
     "لو f متصلة على \\([a,b]\\): \\(\\int_a^bf(x)\\,dx=F(b)-F(a)\\). الناتج رقم ومن غير c."
    ],
    [
     "Example: \\(\\int_1^4\\left(\\sqrt x-\\frac1{x^2}\\right)dx=\\left[\\frac23x^{3/2}+x^{-1}\\right]_1^4=\\frac{47}{12}\\).",
     "مثال: \\(\\int_1^4\\left(\\sqrt x-\\frac1{x^2}\\right)dx=\\left[\\frac23x^{3/2}+x^{-1}\\right]_1^4=\\frac{47}{12}\\)."
    ],
    [
     "Signed area \\(=A_1-A_2\\); total area \\(=A_1+A_2\\). The integral gives the signed one: \\(\\int_0^2(x^2-2x)\\,dx=-\\frac43\\).",
     "الـ signed area بالطرح \\(A_1-A_2\\)، والـ total area بالجمع \\(A_1+A_2\\). والتكامل بيدي الـ signed، زي \\(\\int_0^2(x^2-2x)\\,dx=-\\frac43\\)."
    ],
    [
     "Area under \\(\\sin x\\) on \\([0,\\pi]\\): \\([-\\cos x]_0^\\pi=1+1=2\\).",
     "المساحة تحت \\(\\sin x\\) على \\([0,\\pi]\\): التعويض \\([-\\cos x]_0^\\pi=1+1=2\\)."
    ],
    [
     "Average value on \\([a,b]\\): \\(\\frac{1}{b-a}\\int_a^bf(x)\\,dx\\). ‡ Not in the lecture files, but asked in old papers.",
     "متوسط قيمة الدالة: \\(\\frac{1}{b-a}\\int_a^bf(x)\\,dx\\). ‡ مش في ملفات المحاضرات بس جه في امتحانات قديمة."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "One-line choices from the table: \\(\\int\\frac1x\\,dx\\), \\(\\int e^{2x}\\,dx\\), \\(\\int dx\\), \\(\\int\\frac{1}{x+1}\\,dx\\), \\(\\int\\frac{1}{1+x^2}\\,dx\\) (Exam 2025/26). \\(\\int\\frac{1}{1+x^2}\\,dx\\) came in every final from 2021/22 to 2025/26.",
     "اختياري من سطر واحد من الجدول: \\(\\int\\frac1x\\,dx\\) و \\(\\int e^{2x}\\,dx\\) و \\(\\int dx\\) و \\(\\int\\frac{1}{x+1}\\,dx\\) و \\(\\int\\frac{1}{1+x^2}\\,dx\\) في فاينال <bdi dir=\"ltr\">2025/2026</bdi>. وآخر واحدة جت في كل فاينال من <bdi dir=\"ltr\">2021/2022</bdi> لحد <bdi dir=\"ltr\">2025/2026</bdi>."
    ],
    [
     "\\(\\int\\sec^2x\\,dx\\) and \\(\\int\\frac{1}{\\sqrt{1-x^2}}\\,dx\\) (Exam 2024/25), and the same with \\(a^2\\) (Exam 2023/24).",
     "تكامل \\(\\sec^2x\\) و \\(\\int\\frac{1}{\\sqrt{1-x^2}}\\,dx\\) في <bdi dir=\"ltr\">2024/2025</bdi>، ونفس التانية بـ \\(a^2\\) في <bdi dir=\"ltr\">2023/2024</bdi>."
    ],
    [
     "Lecture examples word for word: Example 1.1 e (Exam 2024/25), Example 1.1 f and Example 2.2 (Exam 2023/24), Example 2 a (Exam 2022/23).",
     "أمثلة المحاضرة بالنص: مثال 1.1 فقرة e في <bdi dir=\"ltr\">2024/2025</bdi>، ومثال 1.1 فقرة f ومثال 2.2 في <bdi dir=\"ltr\">2023/2024</bdi>، ومثال 2 فقرة a في <bdi dir=\"ltr\">2022/2023</bdi>."
    ],
    [
     "\\(\\int\\sin^2x\\,dx\\) with the identity (Exam 2022/23), and short definite integrals (Exam 2022/23, Exam 2018/19).",
     "تكامل \\(\\sin^2x\\) بالمتطابقة في <bdi dir=\"ltr\">2022/2023</bdi>، وتكاملات محددة قصيرة في <bdi dir=\"ltr\">2022/2023</bdi> و <bdi dir=\"ltr\">2018/2019</bdi>."
    ],
    [
     "Splitting a fraction with a root, \\(\\int\\frac{1-x}{\\sqrt{1-x^2}}\\,dx=\\sin^{-1}x+\\sqrt{1-x^2}+c\\) (Exam 2017/18).",
     "تقسيم كسر فيه جذر: \\(\\int\\frac{1-x}{\\sqrt{1-x^2}}\\,dx=\\sin^{-1}x+\\sqrt{1-x^2}+c\\) في <bdi dir=\"ltr\">2017/2018</bdi>."
    ],
    [
     "A choice with no \\(+c\\) is often a trap (but some papers leave c out of every choice), so differentiate the choices back when you are not sure.",
     "الاختيار اللي من غير \\(+c\\) غالبا فخ، بس فيه ورق سايب c من كل الاختيارات، فلو مش متأكد فاضل الاختيارات وشوف مين يرجع الدالة."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "The method for every question",
   "ar_h": "الطريقة لأي سؤال",
   "pts": [
    [
     "<b>Sketch, limits, integrand, integral.</b> The integrand is the size of one slice: height for an area, \\(\\pi r^2\\) for a disk, \\(\\pi(R^2-r^2)\\) for a washer, \\(2\\pi(\\text{radius})(\\text{height})\\) for a shell.",
     "<b>ارسم، هات الحدود، اكتب الشريحة، كامل.</b> الشريحة في المساحة ارتفاع، وفي الـ disk \\(\\pi r^2\\)، وفي الـ washer \\(\\pi(R^2-r^2)\\)، وفي الـ shell محيط في ارتفاع."
    ],
    [
     "<b>No limits in the question?</b> Put the two functions equal. <b>Not sure who is on top?</b> Test one number between the meeting points.",
     "<b>مفيش حدود في السؤال؟</b> ساوي الدالتين. <b>مش عارف مين فوق؟</b> جرب رقم بين نقطتي التقاطع."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Areas",
   "ar_h": "المساحات",
   "pts": [
    [
     "<b>With dx:</b> \\(\\int_a^b(\\text{upper}-\\text{lower})\\,dx\\). Example: \\(2-x^2\\) and \\(-x\\) meet at \\(-1\\), 2, so \\(A=\\int_{-1}^2(2-x^2+x)\\,dx=\\frac92\\).",
     "<b>مع dx:</b> اللي فوق ناقص اللي تحت. مثال: \\(2-x^2\\) و \\(-x\\) بيتقابلوا عند \\(-1\\) و 2، يبقى \\(A=\\int_{-1}^2(2-x^2+x)\\,dx=\\frac92\\)."
    ],
    [
     "<b>With dy</b> (curves \\(x=\\dots\\)): \\(\\int_c^d(\\text{right}-\\text{left})\\,dy\\). Example: \\(y=x^2\\), \\(y=2-x\\), x-axis: \\(\\int_0^1(2-y-\\sqrt y)\\,dy=\\frac56\\).",
     "<b>مع dy</b> لما المنحنيات \\(x=\\dots\\): اليمين ناقص الشمال. مثال: \\(y=x^2\\) و \\(y=2-x\\) ومحور x بيدوا \\(\\int_0^1(2-y-\\sqrt y)\\,dy=\\frac56\\)."
    ],
    [
     "<b>Curve crosses the axis or the other curve:</b> split and add. \\(x^2-3x\\) on \\([0,4]\\): \\(\\frac92+\\frac{11}6=\\frac{19}3\\), not \\(-\\frac83\\). \\(x^2\\) and \\(2-x^2\\) on \\([0,2]\\): \\(\\frac43+\\frac83=4\\).",
     "<b>لو فيه تقاطع مع المحور أو المنحنى التاني:</b> قسم واجمع. \\(x^2-3x\\) على \\([0,4]\\) بتدي \\(\\frac92+\\frac{11}6=\\frac{19}3\\) مش \\(-\\frac83\\). و \\(x^2\\) مع \\(2-x^2\\) على \\([0,2]\\) بتدي \\(\\frac43+\\frac83=4\\)."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Motion",
   "ar_h": "الحركة",
   "pts": [
    [
     "\\(v=v_0+\\int a\\,dt\\), \\(s=s_0+\\int v\\,dt\\). From rest: \\(v_0=0\\). Highest point: \\(v=0\\). Example: \\(a=6t-2\\) from rest gives \\(v(3)=21\\).",
     "السرعة هي \\(v=v_0+\\int a\\,dt\\) والموضع \\(s=s_0+\\int v\\,dt\\). من السكون يعني \\(v_0=0\\)، وأعلى نقطة يعني \\(v=0\\). مثال: \\(a=6t-2\\) من السكون بتدي \\(v(3)=21\\)."
    ],
    [
     "<b>Net</b> distance \\(=\\int v\\,dt\\), <b>total</b> \\(=\\int|v|\\,dt\\). Example: \\(v=-9.8t+19.6\\) for 4 seconds: net 0, total 39.2 m.",
     "<b>الصافية</b> \\(\\int v\\,dt\\) و<b>الكلية</b> \\(\\int|v|\\,dt\\). مثال: \\(v=-9.8t+19.6\\) في 4 ثواني، الصافية صفر والكلية 39.2 متر."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Volumes",
   "ar_h": "الأحجام",
   "pts": [
    [
     "<b>Disks</b> (region touches the axis): \\(\\pi\\int r^2\\). Example: \\(\\sqrt x\\) on \\([0,4]\\) about the x-axis: \\(\\pi\\int_0^4x\\,dx=8\\pi\\).",
     "<b>الـ disks</b> لما المنطقة لازقة في المحور: \\(\\pi\\int r^2\\). مثال: \\(\\sqrt x\\) على \\([0,4]\\) حوالين محور x بتدي \\(8\\pi\\)."
    ],
    [
     "<b>Washers</b> (a hole): \\(\\pi\\int(R^2-r^2)\\), never \\((R-r)^2\\). Example: \\(y=\\frac{x^2}4\\), \\(x=0\\), \\(y=1\\) about the x-axis: \\(\\pi\\int_0^2\\left(1-\\frac{x^4}{16}\\right)dx=\\frac85\\pi\\).",
     "<b>الـ washers</b> لما فيه فتحة: \\(\\pi\\int(R^2-r^2)\\) وعمرها ما تبقى \\((R-r)^2\\). مثال: \\(y=\\frac{x^2}4\\) و \\(x=0\\) و \\(y=1\\) حوالين محور x بتدي \\(\\frac85\\pi\\)."
    ],
    [
     "<b>Another line:</b> measure the radii from it. \\(y=4-x^2\\), \\(y=0\\) about \\(x=3\\): \\(R=3+\\sqrt{4-y}\\), \\(r=3-\\sqrt{4-y}\\), \\(V=64\\pi\\).",
     "<b>خط تاني غير المحور:</b> قيس أنصاف الأقطار منه. \\(y=4-x^2\\) مع \\(y=0\\) حوالين \\(x=3\\): الكبير \\(3+\\sqrt{4-y}\\) والصغير \\(3-\\sqrt{4-y}\\) والناتج \\(64\\pi\\)."
    ],
    [
     "<b>Shells</b> (strip parallel to the axis): \\(2\\pi\\int x(f-g)\\,dx\\) about the y-axis. Example: \\(x+1\\) and \\((x-1)^2\\): \\(2\\pi\\int_0^3(3x^2-x^3)\\,dx=\\frac{27}2\\pi\\).",
     "<b>الـ shells</b> لما الشريحة موازية للمحور: حوالين محور y القانون \\(2\\pi\\int x(f-g)\\,dx\\). مثال: \\(x+1\\) و \\((x-1)^2\\) بيدوا \\(\\frac{27}2\\pi\\)."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Length and surface",
   "ar_h": "الطول ومساحة السطح",
   "pts": [
    [
     "<b>Arc length:</b> \\(s=\\int_a^b\\sqrt{1+(y')^2}\\,dx\\). For a cable \\(y=a\\cosh\\frac xa\\) the root becomes \\(\\cosh\\frac xa\\). Example 2.14: \\(10(e-e^{-1})\\approx23.5\\) feet.",
     "<b>طول القوس:</b> \\(s=\\int_a^b\\sqrt{1+(y')^2}\\,dx\\). في الكابل \\(y=a\\cosh\\frac xa\\) الجذر بيبقى \\(\\cosh\\frac xa\\). ومثال 2.14 ناتجه \\(10(e-e^{-1})\\) حوالي 23.5 قدم."
    ],
    [
     "<b>Surface of revolution ‡:</b> \\(S=2\\pi\\int y\\sqrt{1+(y')^2}\\,dx\\). For the sphere \\(y\\sqrt{1+(y')^2}=r\\), so \\(S=2\\pi r\\cdot2r=4\\pi r^2\\). (Average value ‡: see Lecture 7.)",
     "<b>سطح الدوران ‡:</b> \\(S=2\\pi\\int y\\sqrt{1+(y')^2}\\,dx\\). في الكرة \\(y\\sqrt{1+(y')^2}=r\\) يبقى \\(S=4\\pi r^2\\). (والـ average value ‡ في المحاضرة السابعة.)"
    ]
   ]
  },
  {
   "lec": 8,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>An area question comes in every final from 2017/18 to 2025/26 that we have.</b> Written, straight from the lecture: Example 2.9 (Exam 2023/24) and Example 2.10 (Exam 2022/23). Also the region between \\(2x-x^2\\) and \\(x^2-2x\\) (Exam 2018/19).",
     "<b>سؤال مساحة موجود في كل فاينال معانا من <bdi dir=\"ltr\">2017/2018</bdi> لـ <bdi dir=\"ltr\">2025/2026</bdi>.</b> المقالي من المحاضرة بالنص: مثال 2.9 في <bdi dir=\"ltr\">2023/2024</bdi> ومثال 2.10 في <bdi dir=\"ltr\">2022/2023</bdi>. وكمان المنطقة بين \\(2x-x^2\\) و \\(x^2-2x\\) في <bdi dir=\"ltr\">2018/2019</bdi>."
    ],
    [
     "<b>Short choices:</b> area under \\(x+1\\) on \\([0,2]\\) and under \\(x^2\\) on \\([0,1]\\) (Exam 2025/26); true or false on Example 2.5 (Exam 2024/25); the formula \"upper minus lower\" (Exam 2023/24).",
     "<b>اختياري قصير:</b> المساحة تحت \\(x+1\\) على \\([0,2]\\) وتحت \\(x^2\\) على \\([0,1]\\) في <bdi dir=\"ltr\">2025/2026</bdi>، وصح وغلط على مثال 2.5 في <bdi dir=\"ltr\">2024/2025</bdi>، وقانون اللي فوق ناقص اللي تحت في <bdi dir=\"ltr\">2023/2024</bdi>."
    ],
    [
     "<b>Same idea, more short ones:</b> between \\(x^2\\) and \\(\\sqrt x\\), between x and \\(x^2\\) (Exam 2021/22); under \\(3x^2\\) on \\([0,2]\\) (Exam 2021/22 and Exam 2018/19).",
     "<b>أسئلة قصيرة كمان بنفس الفكرة:</b> بين \\(x^2\\) و \\(\\sqrt x\\) وبين x و \\(x^2\\) في <bdi dir=\"ltr\">2021/2022</bdi>، وتحت \\(3x^2\\) على \\([0,2]\\) في <bdi dir=\"ltr\">2021/2022</bdi> و <bdi dir=\"ltr\">2018/2019</bdi>."
    ],
    [
     "<b>Motion:</b> the velocity after 2 seconds from rest (Exam 2018/19); the time of maximum height (Exam 2017/18).",
     "<b>الحركة:</b> السرعة بعد ثانيتين من السكون في <bdi dir=\"ltr\">2018/2019</bdi>، وزمن أقصى ارتفاع في <bdi dir=\"ltr\">2017/2018</bdi>."
    ],
    [
     "<b>Only in Exam 2017/18:</b> area with dy, a volume by disks, the length of a \\(\\cosh\\) cable, and the surface of the sphere ‡. Average value ‡ came in Exam 2017/18 and Exam 2018/19.",
     "<b>في فاينال <bdi dir=\"ltr\">2017/2018</bdi> بس:</b> مساحة مع dy، وحجم بالـ disks، وطول كابل \\(\\cosh\\)، وسطح الكرة ‡. والـ average value ‡ جه في <bdi dir=\"ltr\">2017/2018</bdi> و <bdi dir=\"ltr\">2018/2019</bdi>."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Choose the method",
   "ar_h": "اختار الطريقة",
   "pts": [
    [
     "Ask in order: table or algebra? \\(f(ax+b)\\)? inner function with its derivative beside it? quadratic with no real factors? bottom that factors? product of two kinds?",
     "اسأل بالترتيب: جدول أو تبسيط؟ \\(f(ax+b)\\)؟ دالة جوه ومشتقتها جنبها؟ تربيعي مابيتحللش؟ مقام بيتحلل؟ ضرب نوعين مختلفين؟"
    ],
    [
     "\\(\\int xe^{x^2}dx\\) is substitution, \\(\\int xe^x\\,dx\\) is by parts. \\(\\int\\frac{\\ln x}{x}\\,dx\\) is substitution, \\(\\int\\frac{\\ln x}{x^2}\\,dx\\) is by parts.",
     "تكامل \\(xe^{x^2}\\) بالتعويض، وتكامل \\(xe^x\\) بـ by parts. وتكامل \\(\\frac{\\ln x}{x}\\) بالتعويض، وتكامل \\(\\frac{\\ln x}{x^2}\\) بـ by parts."
    ],
    [
     "Always differentiate the answer back, and never forget \\(+c\\).",
     "فاضل الإجابة دايما للمراجعة، ومتنساش \\(+c\\)."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Substitution and completing the square",
   "ar_h": "التعويض وإكمال المربع",
   "pts": [
    [
     "Steps: u = inner function, find du, replace everything, integrate, return to x. For \\(f(ax+b)\\) divide by a.",
     "الخطوات: u هي اللي جوه، هات du، بدل كل حاجة، كامل، ارجع لـ x. ومع \\(f(ax+b)\\) اقسم على a."
    ],
    [
     "Three shapes:\\[\\int f'f^n\\,dx=\\frac{f^{n+1}}{n+1}+c,\\ n\\ne-1\\]\\[\\int\\frac{f'}{f}\\,dx=\\ln|f|+c\\]\\[\\int f'e^f\\,dx=e^f+c\\]",
     "التلات أشكال:\\[\\int f'f^n\\,dx=\\frac{f^{n+1}}{n+1}+c,\\ n\\ne-1\\]\\[\\int\\frac{f'}{f}\\,dx=\\ln|f|+c\\]\\[\\int f'e^f\\,dx=e^f+c\\]"
    ],
    [
     "Example: \\(\\int\\frac{x}{(x^2+9)^4}\\,dx\\), \\(u=x^2+9\\):\\[\\frac12\\int u^{-4}du=-\\frac{1}{6(x^2+9)^3}+c\\]",
     "مثال: \\(\\int\\frac{x}{(x^2+9)^4}\\,dx\\) مع \\(u=x^2+9\\):\\[\\frac12\\int u^{-4}du=-\\frac{1}{6(x^2+9)^3}+c\\]"
    ],
    [
     "Complete the square: half the x-number in the bracket, subtract its square.\\[x^2+4x+5=(x+2)^2+1\\]\\[\\int\\frac{r\\,dx}{(x\\pm a)^2+w^2}=\\frac rw\\tan^{-1}\\frac{x\\pm a}{w}+c\\]",
     "إكمال المربع: نص معامل x في القوس واطرح مربعه.\\[x^2+4x+5=(x+2)^2+1\\]\\[\\int\\frac{r\\,dx}{(x\\pm a)^2+w^2}=\\frac rw\\tan^{-1}\\frac{x\\pm a}{w}+c\\]"
    ],
    [
     "Under a root with \\(-x^2\\) it becomes \\(\\sin^{-1}\\):\\[8x-x^2=4^2-(x-4)^2\\]\\[\\int\\frac{dx}{\\sqrt{8x-x^2}}=\\sin^{-1}\\frac{x-4}{4}+c\\]",
     "تحت جذر ومعاه \\(-x^2\\) بيطلع \\(\\sin^{-1}\\):\\[8x-x^2=4^2-(x-4)^2\\]\\[\\int\\frac{dx}{\\sqrt{8x-x^2}}=\\sin^{-1}\\frac{x-4}{4}+c\\]"
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Integration by parts",
   "ar_h": "التكامل بالتجزئة by parts",
   "pts": [
    [
     "Formula: \\(\\int u\\,dv=uv-\\int v\\,du\\). Choose u by ILATE: Inverse, Logarithm, Algebraic, Trigonometric, Exponential.",
     "القانون: \\(\\int u\\,dv=uv-\\int v\\,du\\). اختار u بترتيب ILATE: عكسية، ln، جبرية، مثلثية، أسية."
    ],
    [
     "Example: \\(\\int x\\ln x\\,dx\\), \\(u=\\ln x\\), \\(v=\\frac{x^2}{2}\\):\\[\\frac{x^2}{2}\\ln x-\\frac{x^2}{4}+c\\]",
     "مثال: \\(\\int x\\ln x\\,dx\\) مع \\(u=\\ln x\\) و \\(v=\\frac{x^2}{2}\\):\\[\\frac{x^2}{2}\\ln x-\\frac{x^2}{4}+c\\]"
    ],
    [
     "Alone, \\(\\ln x\\), \\(\\tan^{-1}x\\) and \\(\\sin^{-1}x\\) take \\(dv=1\\,dx\\).\\[\\int\\ln x\\,dx=x\\ln x-x+c\\]",
     "لو \\(\\ln x\\) أو \\(\\tan^{-1}x\\) أو \\(\\sin^{-1}x\\) لوحدها، خد \\(dv=1\\,dx\\).\\[\\int\\ln x\\,dx=x\\ln x-x+c\\]"
    ],
    [
     "\\(x^n\\) with sin, cos or e: tabular way, signs \\(+,-,+\\). \\(\\int x^2e^{2x}dx=\\left(\\frac12x^2-\\frac12x+\\frac14\\right)e^{2x}+c\\).",
     "لو \\(x^n\\) مع sin أو cos أو e استخدم الجدول والإشارات بالتبادل. مثلا \\(\\int x^2e^{2x}dx=\\left(\\frac12x^2-\\frac12x+\\frac14\\right)e^{2x}+c\\)."
    ],
    [
     "\\(e^x\\cos x\\): by parts twice, I comes back.\\[I=\\frac{e^x(\\cos x+\\sin x)}{2}+c\\]",
     "في \\(e^x\\cos x\\) اعمل by parts مرتين والتكامل I بيرجع.\\[I=\\frac{e^x(\\cos x+\\sin x)}{2}+c\\]"
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Partial fractions",
   "ar_h": "الكسور الجزئية",
   "pts": [
    [
     "First check: degree of the top less than the bottom (if not, divide), then factor the bottom.",
     "الأول اتأكد إن درجة البسط أقل من المقام (ولو لأ اقسم)، وبعدين حلل المقام."
    ],
    [
     "Forms: \\(\\frac{A}{x-r}\\); repeated \\(\\frac{A}{x-r}+\\frac{B}{(x-r)^2}\\); irreducible quadratic \\(\\frac{Bx+C}{x^2+px+q}\\).",
     "الأشكال: خطي \\(\\frac{A}{x-r}\\)، ومكرر \\(\\frac{A}{x-r}+\\frac{B}{(x-r)^2}\\)، وتربيعي مابيتحللش \\(\\frac{Bx+C}{x^2+px+q}\\)."
    ],
    [
     "Example with cover-up: \\(\\frac{5x-3}{(x+1)(x-3)}\\). At \\(x=-1\\): \\(A=\\frac{-8}{-4}=2\\). At \\(x=3\\): \\(B=\\frac{12}{4}=3\\).\\[2\\ln|x+1|+3\\ln|x-3|+c\\]",
     "مثال بالتغطية: \\(\\frac{5x-3}{(x+1)(x-3)}\\). عند \\(x=-1\\) يبقى \\(A=\\frac{-8}{-4}=2\\). وعند \\(x=3\\) يبقى \\(B=\\frac{12}{4}=3\\).\\[2\\ln|x+1|+3\\ln|x-3|+c\\]"
    ],
    [
     "With limits: change the limits to u, or go back to x and keep the old ones.\\[\\int_0^2xe^{1-x^2}dx=\\frac12(e-e^{-3})\\]",
     "مع حدود: حول الحدود لـ u، أو ارجع لـ x وسيب الحدود القديمة.\\[\\int_0^2xe^{1-x^2}dx=\\frac12(e-e^{-3})\\]"
    ],
    [
     "Repeated factor (book): \\(\\frac{x}{(x-1)(x+1)^2}\\) has \\(A=\\frac14,\\ B_1=-\\frac14,\\ B_2=\\frac12\\).\\[\\frac14\\ln|x-1|-\\frac14\\ln|x+1|\\]\\[\\quad-\\frac{1}{2(x+1)}+c\\]",
     "عامل مكرر (الكتاب): \\(\\frac{x}{(x-1)(x+1)^2}\\) فيها \\(A=\\frac14,\\ B_1=-\\frac14,\\ B_2=\\frac12\\).\\[\\frac14\\ln|x-1|-\\frac14\\ln|x+1|\\]\\[\\quad-\\frac{1}{2(x+1)}+c\\]"
    ]
   ]
  },
  {
   "lec": 9,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "By parts is in every final from 2022/23 on: \\(\\int x\\ln x\\,dx\\) (Exam 2025/26 and Exam 2024/25), \\(\\int x^2\\ln x\\,dx\\) (Exam 2023/24), \\(\\int(2x+1)e^x\\,dx\\) (Exam 2022/23).",
     "الـ by parts في كل فاينال من <bdi dir=\"ltr\">2022/2023</bdi>: \\(\\int x\\ln x\\,dx\\) في <bdi dir=\"ltr\">2025/2026</bdi> و <bdi dir=\"ltr\">2024/2025</bdi>، و \\(\\int x^2\\ln x\\,dx\\) في <bdi dir=\"ltr\">2023/2024</bdi>، و \\(\\int(2x+1)e^x\\,dx\\) في <bdi dir=\"ltr\">2022/2023</bdi>."
    ],
    [
     "Substitution, written: \\(\\int\\frac{x}{(x^2+4)^5}\\,dx\\) (Exam 2025/26) and \\(\\int\\frac{x}{3x^2+1}\\,dx\\) (Exam 2024/25).",
     "التعويض كسؤال مقالي: \\(\\int\\frac{x}{(x^2+4)^5}\\,dx\\) في <bdi dir=\"ltr\">2025/2026</bdi>، و \\(\\int\\frac{x}{3x^2+1}\\,dx\\) في <bdi dir=\"ltr\">2024/2025</bdi>."
    ],
    [
     "Substitution, as choices: \\(\\int\\frac{\\cos\\sqrt x}{2\\sqrt x}\\,dx\\) and \\(\\int\\frac{dx}{x\\ln x}\\), the lecture's Examples 2 and 5, and \\(\\int\\cos^3x\\,dx\\) (Exam 2023/24). As true or false: \\(\\int_1^6\\frac{(\\ln x)^6}{x}\\,dx\\) (Exam 2021/22).",
     "التعويض كاختياري: \\(\\int\\frac{\\cos\\sqrt x}{2\\sqrt x}\\,dx\\) و \\(\\int\\frac{dx}{x\\ln x}\\)، ودول مثال 2 ومثال 5 في المحاضرة، ومعاهم \\(\\int\\cos^3x\\,dx\\) في <bdi dir=\"ltr\">2023/2024</bdi>. وصح وغلط: \\(\\int_1^6\\frac{(\\ln x)^6}{x}\\,dx\\) في <bdi dir=\"ltr\">2021/2022</bdi>."
    ],
    [
     "Completing the square: \\(x^2+4x+5\\) in the bottom, the lecture's Ex 3 (Exam 2023/24 and Exam 2022/23).",
     "إكمال المربع: المقام \\(x^2+4x+5\\)، وده مثال 3 في المحاضرة، جه في <bdi dir=\"ltr\">2023/2024</bdi> و <bdi dir=\"ltr\">2022/2023</bdi>."
    ],
    [
     "Partial fractions once: \\(\\int\\frac{5x-3}{x^2-2x-3}\\,dx\\), the lecture's opening example (Exam 2022/23).",
     "الكسور الجزئية مرة واحدة: \\(\\int\\frac{5x-3}{x^2-2x-3}\\,dx\\)، مثال المحاضرة الأول، في <bdi dir=\"ltr\">2022/2023</bdi>."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Definitions to memorise",
   "ar_h": "تعريفات للحفظ",
   "pts": [
    [
     "<b>DE:</b> an equation that involves ordinary or partial derivatives. Ordinary = <b>ODE</b>, partial = <b>PDE</b>.",
     "الـ DE معادلة فيها مشتقات: عادية يبقى ODE، وجزئية يبقى PDE."
    ],
    [
     "<b>Order</b> = the highest derivative. <b>Degree</b> = the highest exponent of the highest derivative.",
     "الـ order رقم أعلى مشتقة، والـ degree الأس اللي على أعلى مشتقة."
    ],
    [
     "<b>Linear:</b> (1) \\(y\\) and all its derivatives are of the first degree; (2) all coefficients are functions of \\(x\\) only or constants.",
     "الـ linear: (1) الـ \\(y\\) ومشتقاتها درجة أولى. (2) المعاملات في \\(x\\) بس أو ثوابت."
    ],
    [
     "<b>Homogeneous:</b> \\(f(x)=0\\) in the linear form. <b>Non-homogeneous:</b> \\(f(x)\\ne0\\).",
     "لو \\(f(x)=0\\) تبقى homogeneous، ولو مش صفر تبقى non-homogeneous."
    ],
    [
     "<b>Explicit solution:</b> \\(y\\) alone. <b>Implicit solution:</b> \\(x\\) and \\(y\\) in one relation.",
     "الـ explicit الـ \\(y\\) فيه لوحدها، والـ implicit علاقة بين \\(x\\) و\\(y\\)."
    ],
    [
     "<b>Initial condition:</b> \\(y(x_0)=y_0\\). <b>IVP:</b> find the solution of the DE that satisfies it.",
     "الـ initial condition شكلها \\(y(x_0)=y_0\\)، والـ IVP إنك تلاقي الحل اللي بيحققها."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Recognise the type",
   "ar_h": "اعرف النوع",
   "pts": [
    [
     "\\((y''')^2+(y'')^5+y^7=y\\): ODE, order 3, degree 2, nonlinear.",
     "المعادلة \\((y''')^2+(y'')^5+y^7=y\\): نوعها ODE، والـ order بـ 3، والـ degree بـ 2، وهي nonlinear."
    ],
    [
     "<b>Nonlinear signs:</b> \\(y^2\\), \\((y')^2\\), \\(yy'\\), \\(e^y\\), \\(\\sin y\\). But \\(x^2y'\\) and \\(\\sin x\\) are fine.",
     "علامات الـ nonlinear: \\(y^2\\)، \\((y')^2\\)، \\(yy'\\)، \\(e^y\\)، \\(\\sin y\\). أما \\(x^2y'\\) و\\(\\sin x\\) فعادي."
    ],
    [
     "<b>Separable:</b> \\(\\frac{dy}{dx}=g(x)\\cdot h(y)\\). Factor first; \\(e^{x+y}=e^xe^y\\). A sum such as \\(x+y\\) is not separable.",
     "الـ separable شكلها \\(\\frac{dy}{dx}=g(x)\\cdot h(y)\\). حلّل الأول. والجمع زي \\(x+y\\) مش separable."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Solve by separation",
   "ar_h": "الحل بالـ separation",
   "pts": [
    [
     "<b>Steps:</b> factor, separate, integrate both sides, one constant \\(C\\), use the condition, find \\(y\\) if easy, check by differentiating.",
     "الخطوات: حلّل، افصل، كامل الطرفين، ثابت واحد \\(C\\)، عوّض بالشرط، هات \\(y\\) لو سهلة، واتأكد بالاشتقاق."
    ],
    [
     "<b>Direct:</b> \\(y'=2xy^2\\):\\[-\\frac1y=x^2+C\\]\\[y=-\\frac1{x^2+C}\\]",
     "مثال مباشر: \\(y'=2xy^2\\):\\[-\\frac1y=x^2+C\\]\\[y=-\\frac1{x^2+C}\\]"
    ],
    [
     "<b>Substitution:</b> \\(y'=2x(1+y^2)e^{x^2}\\):\\[\\tan^{-1}y=e^{x^2}+C\\]",
     "مثال فيه substitution: \\(y'=2x(1+y^2)e^{x^2}\\):\\[\\tan^{-1}y=e^{x^2}+C\\]"
    ],
    [
     "<b>IVP:</b> \\(y'=e^{x+y-1}\\), \\(y(0)=1\\):\\[e^x=-e^{1-y}+c,\\quad c=2\\]\\[e^x+e^{1-y}-2=0\\]",
     "مثال IVP: \\(y'=e^{x+y-1}\\) والشرط \\(y(0)=1\\):\\[e^x=-e^{1-y}+c,\\quad c=2\\]\\[e^x+e^{1-y}-2=0\\]"
    ],
    [
     "<b>Factoring:</b> \\((x^2y+2x^2)y'=xy+2y+x+2\\):\\[\\frac{y+2}{y+1}\\,dy=\\frac{x+2}{x^2}\\,dx\\]\\[y+\\ln|y+1|=\\ln|x|-\\frac2x+c\\]",
     "مثال factoring: \\((x^2y+2x^2)y'=xy+2y+x+2\\):\\[\\frac{y+2}{y+1}\\,dy=\\frac{x+2}{x^2}\\,dx\\]\\[y+\\ln|y+1|=\\ln|x|-\\frac2x+c\\]"
    ],
    [
     "<b>With \\(\\ln|y|\\):</b> \\(y'=ky\\) gives \\(y=Ce^{kx}\\); the constant is multiplied.",
     "مع \\(\\ln|y|\\): المعادلة \\(y'=ky\\) حلها \\(y=Ce^{kx}\\)، والثابت مضروب."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Traps",
   "ar_h": "فخاخ",
   "pts": [
    [
     "The degree is not the biggest power you see; it is the power of the <b>highest derivative</b>.",
     "الـ degree مش أكبر أس شايفه، ده أس <b>أعلى مشتقة</b>."
    ],
    [
     "\\(\\int e^{1-y}dy=-e^{1-y}\\) and \\(\\int y^{-2}dy=-\\frac1y\\): do not lose the minus sign.",
     "ماتنساش السالب في \\(\\int e^{1-y}dy=-e^{1-y}\\) وفي \\(\\int y^{-2}dy=-\\frac1y\\)."
    ],
    [
     "Write \\(C\\) at the integration step, before you solve for \\(y\\).",
     "اكتب \\(C\\) لحظة التكامل، قبل ما تجيب \\(y\\)."
    ],
    [
     "Slide 26 prints \\(\\ln x+e^{y/x}+5=0\\); the right solution is \\(\\ln x+e^{-y/x}+5=0\\) ‡.",
     "سلايد 26 مطبوع فيه \\(e^{y/x}\\)، والحل الصح \\(\\ln x+e^{-y/x}+5=0\\) ‡."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>No Calculus (Mathematics I) paper we have asked differential equations</b>, and no sheet covers them. Study Lectures 1 to 9 first.",
     "ولا امتحان Calculus (رياضة 1) من اللي عندنا سأل في الـ differential equations، ومفيش شيت عليها. ذاكر المحاضرات من 1 لـ 9 الأول."
    ],
    [
     "They came only in the <b>Mathematics II final 2022/2023</b>: \"Solve the D.E\" with two parts, worth 20 marks of 60.",
     "جت بس في <b>فاينال Mathematics II سنة 2022/2023</b>: سؤال \"Solve the D.E\" من جزئين، وعليه 20 درجة من 60."
    ],
    [
     "Both parts were lecture examples word for word: \\((x^2y+2x^2)\\frac{dy}{dx}=xy+2y+x+2\\) and \\(\\frac{dy}{dx}=2xy^2\\).",
     "الجزئين كانوا أمثلة المحاضرة بالنص: \\((x^2y+2x^2)\\frac{dy}{dx}=xy+2y+x+2\\) و\\(\\frac{dy}{dx}=2xy^2\\)."
    ],
    [
     "<b>If it is asked, most likely (our guess):</b> solve a separable DE or the IVP of slide 39, or give the order, degree and linearity of an equation.",
     "لو جت، المتوقع (تخمين مننا): حل separable DE أو الـ IVP بتاعة سلايد 39، أو تحديد الـ order والـ degree والـ linearity لمعادلة."
    ]
   ]
  }
 ]
};
