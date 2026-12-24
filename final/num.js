// Final-exam revision for num: every lecture, exam-focused summary in English and Egyptian Arabic per point. Merged by build.mjs.
window.FINAL = window.FINAL || {};
FINAL.num = {
 "lecs": [
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9
 ],
 "scope": "All 9 lectures",
 "scope_ar": "كل الـ 9 محاضرات",
 "sections": [
  {
   "lec": 1,
   "h": "Rounding",
   "ar_h": "التقريب",
   "pts": [
    [
     "Look at the <b>first digit you drop</b>: 0 to 4 chop, 5 to 9 add 1 to the last kept digit.",
     "بص على أول رقم هترميه: من 0 لـ 4 اقطع، ومن 5 لـ 9 زود واحد."
    ],
    [
     "<b>d.p.</b> count from the point; <b>s.f.</b> count from the first nonzero digit. \\(\\pi\\): 3.142 (4 s.f.), 3.1416 (4 d.p.).",
     "الـ d.p. من بعد العلامة، والـ s.f. من أول رقم مش صفر."
    ],
    [
     "<b>To 4 d.p.:</b> 0.12345 → 0.1235, 0.5555555 → 0.5556, \\(\\frac13\\) → 0.3333, 0.000127351 → 0.0001 ‡.",
     "أهم أمثلة الأربع أرقام العشرية، وكلها جاية من المحاضرة والامتحانات. الأخير في السلايد مكتوب غلط ‡."
    ],
    [
     "Round only at the end; never round twice.",
     "قرب في الآخر بس، ومتقربش مرتين ورا بعض."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "The four errors",
   "ar_h": "الأخطاء الأربعة",
   "pts": [
    [
     "\\[e=\\Delta x=x-x_a\\qquad\\delta=|x-x_a|\\]",
     "الخطأ بإشارته هو \\(e\\)، والمطلق من غير إشارة هو \\(\\delta\\). الـ \\(x\\) هي الحقيقية."
    ],
    [
     "\\[\\varepsilon_t=\\left|\\frac{x-x_a}{x}\\right|\\qquad\\varepsilon_a=\\left|\\frac{x-x_a}{x_a}\\right|\\]Times 100 for a percentage.",
     "النسبي للحقيقي بنقسم على الحقيقي، والنسبي للتقريبي بنقسم على التقريبي."
    ],
    [
     "<b>Example</b> \\(x=59.5\\), \\(x_a=59.7\\): \\(e=-0.2\\), \\(\\delta=0.2\\), \\(\\varepsilon_t=0.3361\\%\\), \\(\\varepsilon_a=0.3350\\%\\).",
     "مثال المحاضرة بالأربع نتايج."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "When the true value is unknown (course book)",
   "ar_h": "لما القيمة الحقيقية مش معروفة (الكتاب)",
   "pts": [
    [
     "\\(E_a\\) = present \\(-\\) previous; \\(\\epsilon_a=\\frac{E_a}{\\text{present}}\\). Example: 10.2646 then 9.8799 gives 3.894%.",
     "اطرح القديمة من الحالية واقسم على الحالية."
    ],
    [
     "Stop when \\(|\\epsilon_a|\\le\\epsilon_s\\) (the tolerance).",
     "وقف لما الخطأ النسبي يوصل للـ tolerance أو أقل."
    ],
    [
     "\\(|\\epsilon_a|\\le0.5\\times10^{2-m}\\,\\%\\) gives at least \\(m\\) correct significant digits. Example: 0.0695% gives 2.",
     "الحدود 0.5% لرقمين و0.05% لتلاتة و0.005% لأربعة."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Round-off against truncation (course book)",
   "ar_h": "الـ round-off والـ truncation (الكتاب)",
   "pts": [
    [
     "<b>Round-off:</b> numbers stored with few digits, \\(\\frac13\\approx0.333333\\).",
     "ده خطأ تخزين الأرقام."
    ],
    [
     "<b>Truncation:</b> a mathematical procedure cut short: few terms of a series, a finite \\(\\Delta x\\), few rectangles.",
     "ده خطأ قطع العملية الرياضية: حدود قليلة أو خطوة كبيرة أو مستطيلات قليلة."
    ],
    [
     "<b>Example:</b> \\(\\int_3^9x^2dx=234\\), two rectangles give 135, truncation error 99.",
     "التكامل الصح 234 والمستطيلين 135، يبقى الخطأ 99."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>The formula</b> \\(\\delta=|x-x_a|\\): in all five papers with choice questions (Finals 2020/2021, 2021/2022, 2022/2023 version 1, 2023/2024, 2025/2026).",
     "قانون الخطأ المطلق جه في كل الامتحانات الاختياري الخمسة، يعني درجة مضمونة."
    ],
    [
     "<b>Exact and numerical given:</b> 4.567 and 3.476 → 1.091 (Finals 2020/2021, 2021/2022, 2025/2026); 4.324 and 2.547 → 1.777 (Final 2023/2024); 59.5 and 59.7 → 0.2 (Final 2022/2023, version 1).",
     "بيديك الحقيقي والتقريبي ويطلب الخطأ: اطرح وشيل الإشارة. والأرقام نفسها بتتكرر."
    ],
    [
     "<b>Round to 4 decimal places:</b> \\(\\frac13\\) (Final 2020/2021), 0.12345 (Final 2021/2022), 0.5555555 (Final 2022/2023, version 1), 0.555555 (Final 2023/2024). Not in Final 2025/2026.",
     "سؤال التقريب لأربع أرقام عشرية جه في أربع امتحانات، ومجاش في 2025/2026."
    ],
    [
     "It has never been an essay on its own, but the integration essay sometimes asks for the error: exact value minus the result of the rule.",
     "مجاش مقالي لوحده، بس في مقالي التكامل ساعات بيطلبوا الخطأ، وهو نفس القانون."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Jacobi in one minute",
   "ar_h": "طريقة Jacobi في دقيقة",
   "pts": [
    [
     "<b>Purpose:</b> solve a system of <b>linear</b> equations \\(Ax=b\\) by iteration.",
     "الهدف: حل نظام معادلات <b>خطية</b> بالتكرار."
    ],
    [
     "<b>Two assumptions:</b> unique solution; no zeros on the main diagonal.",
     "الشرطين: حل وحيد، ومفيش أصفار على القطر."
    ],
    [
     "<b>Formula:</b> \\[x_i^{(k)}=\\frac{1}{a_{ii}}\\left[b_i-\\sum_{j\\ne i}a_{ij}x_j^{(k-1)}\\right]\\]",
     "القانون: الطرف اليمين ناقص باقي الحدود بالقيم القديمة، والكل على معامل القطر."
    ],
    [
     "<b>All values on the right are old</b> (iteration k - 1). This is the only difference from Gauss-Seidel.",
     "كل القيم اللي على اليمين <b>قديمة</b>، وده الفرق الوحيد عن Gauss-Seidel."
    ],
    [
     "From a zero start, iteration 1 is \\(\\frac{b_i}{a_{ii}}\\).",
     "لو البداية أصفار، الدورة الأولى هي \\(\\frac{b_i}{a_{ii}}\\)."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Worked example",
   "ar_h": "مثال محلول",
   "pts": [
    [
     "\\[4x_1-x_2=3\\] \\[-x_1+4x_2-x_3=2\\] \\[-x_2+4x_3=3\\] Rewrite: \\(x_1=\\frac{3+x_2}{4}\\), \\(x_2=\\frac{2+x_1+x_3}{4}\\), \\(x_3=\\frac{3+x_2}{4}\\).",
     "النظام ده جه في 3 امتحانات. أول خطوة إعادة الكتابة."
    ],
    [
     "Iteration 1: \\(0.75,\\ 0.5,\\ 0.75\\).",
     "الدورة الأولى: \\(\\frac34\\) و \\(\\frac24\\) و \\(\\frac34\\)."
    ],
    [
     "Iteration 2: \\(\\frac{3+0.5}{4}=0.875\\), \\(\\frac{2+0.75+0.75}{4}=0.875\\), \\(\\frac{3+0.5}{4}=0.875\\).",
     "الدورة التانية: التلاتة طلعوا 0.875. ولو كملت هتوصل للحل وهو واحد للكل."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Matrix form and stopping",
   "ar_h": "المصفوفات والوقوف",
   "pts": [
    [
     "\\(A=D-L-U\\) and \\[x^{(k)}=D^{-1}(L+U)x^{(k-1)}+D^{-1}b=Tx^{(k-1)}+c\\]",
     "الشكل المصفوفي: L و U بإشارة معكوسة، وبنضرب في معكوس القطر."
    ],
    [
     "Stop when two rows agree to the wanted digits, or when \\(\\frac{\\|x^{(k)}-x^{(k-1)}\\|_\\infty}{\\|x^{(k)}\\|_\\infty}\\lt TOL\\).",
     "نقف لو صفين طلعوا زي بعض بعد التقريب، أو لو الـ norm النسبية أقل من السماحية."
    ],
    [
     "Infinity norm = largest absolute value: \\(\\|(2,-4,1)\\|_\\infty=4\\).",
     "الـ infinity norm هي أكبر قيمة مطلقة."
    ],
    [
     "Put the largest coefficient of each row on the diagonal first, by exchanging equations.",
     "قبل ما تبدأ بدّل المعادلات لحد ما أكبر معامل يبقى على القطر."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Mistakes that cost marks",
   "ar_h": "غلطات بتضيع درجات",
   "pts": [
    [
     "Using a new value inside the same iteration: that is Gauss-Seidel, and its numbers are usually among the wrong options.",
     "استخدام القيمة الجديدة فورا: ده Gauss-Seidel، ونتيجته غالبا موجودة وسط الاختيارات."
    ],
    [
     "Forgetting a negative diagonal: in \\(2x_1-x_2-7x_3=3\\) divide by \\(-7\\), so \\(x_3^{(1)}=-0.429\\).",
     "نسيان القطر السالب: لو القطر \\(-7\\) اقسم عليه بإشارته."
    ],
    [
     "Rounding while iterating: keep full calculator precision, and round only what you write.",
     "ما تقربش وانت شغال. سيب الأرقام كاملة على الآلة وقرّب اللي بتكتبه بس."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>The system \\(5x_1-2x_2+3x_3=-1\\) …:</b> first iteration (Final 2021/2022), second iteration (Finals 2020/2021 and 2021/2022), and as an essay (Final 2022/2023, version 2). Answers: \\(-0.200,\\ 0.222,\\ -0.429\\) then \\(0.146,\\ 0.203,\\ -0.517\\).",
     "المثال الأول في المحاضرة هو أكتر سؤال بيتكرر: الدورة الأولى والتانية، وجه كمان مقالي."
    ],
    [
     "<b>The system \\(4x_1-x_2=3\\) …:</b> first iteration (Final 2022/2023 version 1, Final 2023/2024, and \\(x_3\\) alone in Final 2025/2026), second iteration (Final 2023/2024).",
     "النظام التاني المتكرر حله 0.75 و 0.5 و 0.75، وبعدها 0.875 للكل."
    ],
    [
     "<b>Ideas (Final 2025/2026):</b> the main purpose of the Jacobi method, and the formula of \\(x_2^{(2)}\\).",
     "في فاينال 2025/2026 سألوا عن هدف الطريقة، وعن قانون المجهول التاني في الدورة التانية."
    ],
    [
     "The matrix form, the algorithm and the stopping test have not appeared in any paper on file, but they are in the lecture.",
     "الشكل المصفوفي والخوارزمية وشرط الوقوف ما جوش في الامتحانات اللي معانا، بس هم جوه المحاضرة."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Gauss-Seidel in one minute",
   "ar_h": "طريقة Gauss-Seidel في دقيقة",
   "pts": [
    [
     "An <b>improvement of the Jacobi method</b> for systems of linear equations.",
     "تحسين لطريقة Jacobi، ولنفس النوع من المسائل."
    ],
    [
     "<b>Rule:</b> use the most recent value of every unknown: \\[\\begin{aligned}x_i^{(k)}=\\frac{1}{a_{ii}}\\Big[&b_i-\\sum_{j\\lt i}a_{ij}x_j^{(k)}\\\\&-\\sum_{j\\gt i}a_{ij}x_j^{(k-1)}\\Big]\\end{aligned}\\]",
     "استخدم أحدث قيمة: اللي قبل المجهول جديد، واللي بعده قديم."
    ],
    [
     "\\(x_2^{(2)}=\\frac{1}{a_{22}}[b_2-a_{21}x_1^{(2)}-a_{23}x_3^{(1)}]\\)",
     "القانون ده جه بالنص: الأول برقم 2 والتالت برقم 1."
    ],
    [
     "\\(x_1^{(1)}\\) is the same as in Jacobi; the others differ.",
     "أول مجهول في الدورة الأولى زي Jacobi، والباقي مختلف."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Worked example",
   "ar_h": "مثال محلول",
   "pts": [
    [
     "\\[10x_1-x_2=9\\] \\[-x_1+10x_2-2x_3=7\\] \\[-2x_2+10x_3=6\\] Iteration 1: \\(x_1=0.9\\), \\(x_2=\\frac{7+0.9}{10}=0.79\\), \\(x_3=\\frac{6+2(0.79)}{10}=0.758\\).",
     "ده سؤال مقالي جه في فاينال 2020/2021. الدورة الأولى \\((0.9,\\ 0.79,\\ 0.758)\\)."
    ],
    [
     "Iteration 2: \\(x_1=\\frac{9+0.79}{10}=0.979\\), \\(x_2=\\frac{7+0.979+1.516}{10}=0.9495\\), \\(x_3=\\frac{6+1.899}{10}=0.7899\\).",
     "الدورة التانية \\((0.979,\\ 0.9495,\\ 0.7899)\\)."
    ],
    [
     "Iteration 3: \\(0.99495,\\ 0.957475,\\ 0.791495\\).",
     "الدورة التالتة \\((0.99495,\\ 0.957475,\\ 0.791495)\\) وقريبة جدا من الحل."
    ],
    [
     "Jacobi's first iteration of this system is \\(0.9,\\ 0.7,\\ 0.6\\): do not mix them.",
     "طريقة Jacobi بتدي \\((0.9,\\ 0.7,\\ 0.6)\\) في الأول، فما تخلطش بينهم."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Convergence",
   "ar_h": "التقارب",
   "pts": [
    [
     "<b>Diagonally dominant:</b> \\(|a_{ii}|\\ge\\sum_{j\\ne i}|a_{ij}|\\) in all rows, strictly greater in at least one. Then Gauss-Seidel always converges.",
     "القطر أكبر من أو يساوي مجموع الباقي في كل الصفوف، وأكبر تماما في واحد على الأقل: التقارب مضمون."
    ],
    [
     "Not dominant: it <b>may or may not</b> converge. Try exchanging the equations.",
     "مش متحقق: ممكن وممكن. جرب تبدّل المعادلات."
    ],
    [
     "A zero on the diagonal: exchange equations before anything else.",
     "صفر على القطر: بدّل المعادلات قبل أي حاجة."
    ],
    [
     "For the same accuracy in the lecture example: 5 iterations against 10 for Jacobi.",
     "في مثال المحاضرة 5 دورات قدام 10 لـ Jacobi."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Mistakes that cost marks",
   "ar_h": "غلطات بتضيع درجات",
   "pts": [
    [
     "Using an old value where a new one is ready. Write the superscripts first.",
     "استخدام قيمة قديمة والجديدة موجودة. اكتب أرقام الدورات فوق المجاهيل الأول."
    ],
    [
     "Losing a sign: in \\(3x_1+6x_2+2x_3=0\\) the first \\(x_2\\) is \\(-0.166667\\), negative.",
     "ضياع الإشارة: المجهول التاني هنا سالب \\(-0.166667\\)."
    ],
    [
     "Rounding between the steps: keep all the digits on the calculator.",
     "التقريب في النص: سيب الأرقام كاملة على الآلة."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>First iteration of a system:</b> \\(3x_1-x_2+x_3=1\\) … (Finals 2020/2021 and 2022/2023 version 1), \\(10x_1-x_2=9\\) … (Final 2021/2022, and \\(x_1\\) alone in Final 2025/2026), \\(45x_1+2x_2+3x_3=58\\) … (Final 2023/2024), \\(10x_1+x_2+2x_3=44\\) … (Final 2025/2026).",
     "الدورة الأولى هي أكتر سؤال، والأنظمة بترجع بنفس الأرقام."
    ],
    [
     "<b>Second iteration</b> of \\(45x_1+2x_2+3x_3=58\\) … (Final 2023/2024) and <b>third iteration</b> of \\(3x_1-x_2+x_3=1\\) … (Final 2020/2021).",
     "الدورة التانية جت في فاينال 2023/2024، والتالتة في فاينال 2020/2021."
    ],
    [
     "<b>Essay (Final 2020/2021):</b> the first three iterations of \\(10x_1-x_2=9\\) … from zero.",
     "المقالي: أول 3 دورات من نظام، وهو المثال المحلول فوق."
    ],
    [
     "<b>Ideas (Final 2025/2026):</b> which method improves Jacobi, and the formula of \\(x_2^{(2)}\\).",
     "في فاينال 2025/2026: مين تحسين لـ Jacobi، وقانون المجهول التاني في الدورة التانية."
    ],
    [
     "Papers sometimes misprint a digit or a sign in these options: compute first, then take the option that fits the other values.",
     "الورق ساعات فيه رقم أو إشارة غلط في الاختيارات. احسب الأول واختار اللي باقي أرقامه مظبوطة."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "The formula",
   "ar_h": "القانون",
   "pts": [
    [
     "\\[x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\] Minus, derivative at the bottom, current value everywhere.",
     "القانون: \\[x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\] سالب، والمشتقة تحت، والقيمة الحالية في كل مكان."
    ],
    [
     "From Taylor: \\(f(p)=0\\), drop the term with \\((p-p_0)^2\\), solve for p.",
     "الإثبات من Taylor: حط \\(f(p)=0\\)، شيل حد \\((p-p_0)^2\\)، وهات p."
    ],
    [
     "On the graph: \\(p_1\\) is where the <b>tangent</b> at \\((p_0,f(p_0))\\) cuts the x axis.",
     "على الرسم: \\(p_1\\) هي مكان ما <b>المماس</b> يقطع محور x."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Solving a question",
   "ar_h": "خطوات الحل",
   "pts": [
    [
     "Start: \\(x_0=\\frac{a+b}{2}\\). No interval? Sign table, then the middle.",
     "البداية: \\(x_0=\\frac{a+b}{2}\\). مفيش فترة؟ اعمل جدول إشارات وخد النص."
    ],
    [
     "Stop when the wanted decimals repeat. \"First three iterations\" means \\(x_1,x_2,x_3\\) only.",
     "اقف لما الأرقام العشرية المطلوبة تتكرر. ولو قال أول تلات iterations يبقى \\(x_1,x_2,x_3\\) وبس."
    ],
    [
     "Example: \\(3x^2+3x-5=0\\), \\(x_0=0.5\\): 0.95833, 0.88631, 0.88444, 0.88444. Root <b>0.8844</b>.",
     "مثال: \\(3x^2+3x-5=0\\) من 0.5: القيم 0.95833 وبعدها 0.88631 وبعدها 0.88444 وبتتكرر. الجذر <b>0.8844</b>."
    ],
    [
     "Example: \\(2x^3+x^2-1=0\\), \\(x_0=0.5\\): 0.7, 0.65945, 0.65730, 0.65730. Root <b>0.657</b>.",
     "مثال: \\(2x^3+x^2-1=0\\) من 0.5: القيم 0.7 وبعدها 0.65945 وبعدها 0.65730 وبتتكرر. الجذر <b>0.657</b>."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Failure, and the secant method",
   "ar_h": "الفشل، وطريقة الـ secant",
   "pts": [
    [
     "Fails if \\(f'(x_n)=0\\), and may jump or cycle from a poor start. It is an <b>open</b> method: fast, not guaranteed.",
     "بيفشل لو \\(f'(x_n)=0\\)، وممكن ينط أو يلف لو البداية وحشة. طريقة <b>open</b>: سريعة ومش مضمونة."
    ],
    [
     "Secant (course book): two guesses, no derivative. \\[x_{i+1}=x_i-\\frac{f(x_i)(x_i-x_{i-1})}{f(x_i)-f(x_{i-1})}\\]",
     "الـ secant (كتاب المادة): تخمينين ومن غير مشتقة. \\[x_{i+1}=x_i-\\frac{f(x_i)(x_i-x_{i-1})}{f(x_i)-f(x_{i-1})}\\]"
    ]
   ]
  },
  {
   "lec": 4,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "The formula itself: a choice question in all five papers with choices (2020/2021, 2021/2022, 2022/2023 version 1, 2023/2024, 2025/2026).",
     "القانون نفسه: اختياري في الخمس ورق اللي فيهم اختياري (<bdi dir=\"ltr\">2020/2021</bdi> و <bdi dir=\"ltr\">2021/2022</bdi> و <bdi dir=\"ltr\">2022/2023</bdi> النسخة الأولى و <bdi dir=\"ltr\">2023/2024</bdi> و <bdi dir=\"ltr\">2025/2026</bdi>)."
    ],
    [
     "A full essay in four of the six papers: 2020/2021 and 2021/2022 (3x² + 3x - 5), 2022/2023 version 2 (x³ - 3x² - 4), 2023/2024 (2x³ + x² - 1).",
     "مقالي كامل في أربع ورق من ستة: <bdi dir=\"ltr\">2020/2021</bdi> و <bdi dir=\"ltr\">2021/2022</bdi> نفس المعادلة \\(3x^2+3x-5\\)، و <bdi dir=\"ltr\">2022/2023</bdi> النسخة التانية \\(x^3-3x^2-4\\)، و <bdi dir=\"ltr\">2023/2024</bdi> المعادلة \\(2x^3+x^2-1\\)."
    ],
    [
     "One or more steps as a choice: \\(x^2-3\\) (2020/2021), \\(x^3-3x^2-4\\) (2021/2022), \\(x^2-2\\) (2022/2023 version 1), \\(x^2-8x+11\\) (2025/2026).",
     "خطوة أو أكتر في الاختياري: \\(x^2-3\\) في <bdi dir=\"ltr\">2020/2021</bdi>، و \\(x^3-3x^2-4\\) في <bdi dir=\"ltr\">2021/2022</bdi>، و \\(x^2-2\\) في <bdi dir=\"ltr\">2022/2023</bdi> النسخة الأولى، و \\(x^2-8x+11\\) في <bdi dir=\"ltr\">2025/2026</bdi>."
    ],
    [
     "The start value \\(x_0=\\frac{a+b}{2}\\): a choice in 2020/2021.",
     "قيمة البداية \\(x_0=\\frac{a+b}{2}\\): اختياري في <bdi dir=\"ltr\">2020/2021</bdi>."
    ],
    [
     "The secant method and Newton's method for a maximum have never come in the papers we have.",
     "طريقة الـ secant ونيوتن للـ maximum ماجوش في أي ورقة معانا."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "The condition and the idea",
   "ar_h": "الشرط والفكرة",
   "pts": [
    [
     "f continuous and \\(f(a)f(b)\\lt0\\): <b>at least one</b> root in (a, b) (Intermediate Value Theorem).",
     "الدالة متصلة و \\(f(a)f(b)\\lt0\\) يبقى فيه <b>جذر واحد على الأقل</b> بين a و b، من الـ IVT."
    ],
    [
     "\\[x_0=\\frac{a+b}{2}\\] Keep the half whose ends have <b>opposite signs</b>, and repeat.",
     "هات النص: \\[x_0=\\frac{a+b}{2}\\] وخلي النص اللي طرفيه <b>إشارتهم مختلفة</b> وكرر."
    ],
    [
     "It is a <b>bracketing</b> method, also called <b>binary-search</b>. No interval given? Make a sign table.",
     "هي طريقة <b>bracketing</b> واسمها كمان <b>binary-search</b>. مفيش فترة؟ اعمل جدول إشارات."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Worked example",
   "ar_h": "مثال محلول",
   "pts": [
    [
     "\\(x^3-x-1\\): f(1) = -1, f(2) = 5. \\[x_0=1.5,\\ f=0.875\\Rightarrow[1,1.5]\\] \\[x_1=1.25,\\ f=-0.297\\Rightarrow[1.25,1.5]\\] \\[x_2=1.375,\\ f=0.225\\]",
     "المعادلة \\(x^3-x-1\\) والطرفين \\(-1\\) و 5: \\[x_0=1.5,\\ f=0.875\\Rightarrow[1,1.5]\\] \\[x_1=1.25,\\ f=-0.297\\Rightarrow[1.25,1.5]\\] \\[x_2=1.375,\\ f=0.225\\]"
    ],
    [
     "\\(x^3-x-2\\) on [1, 2]: 1.5, 1.75, 1.625, 1.5625, ... root <b>1.52</b>.",
     "المعادلة \\(x^3-x-2\\) على [1, 2]: القيم 1.5 وبعدها 1.75 وبعدها 1.625 وبعدها 1.5625، والجذر <b>1.52</b>."
    ],
    [
     "Slide error ‡: the middle of [1.25, 1.5] is 1.375, not 1.3125.",
     "غلطة السلايد ‡: نص [1.25, 1.5] هو 1.375 مش 1.3125."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Stopping and error",
   "ar_h": "الوقوف والخطأ",
   "pts": [
    [
     "\\(|\\varepsilon_a|=\\left|\\frac{new-old}{new}\\right|\\times100\\), or \\(|p_n-p_{n-1}|\\lt\\varepsilon\\).",
     "الخطأ: \\(|\\varepsilon_a|=\\left|\\frac{new-old}{new}\\right|\\times100\\)، أو الفرق \\(|p_n-p_{n-1}|\\lt\\varepsilon\\)."
    ],
    [
     "Bound: \\(|p_n-p|\\le\\frac{b-a}{2^n}\\). Iterations: \\(n\\ge\\frac{\\ln((b-a)/\\varepsilon)}{\\ln2}\\), rounded up. [1, 2] with \\(10^{-3}\\): 10.",
     "الحد: \\(|p_n-p|\\le\\frac{b-a}{2^n}\\). وعدد الخطوات \\(n\\ge\\frac{\\ln((b-a)/\\varepsilon)}{\\ln2}\\) وقرب لفوق. مثلا [1, 2] بدقة \\(10^{-3}\\) يبقى 10."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Advantages and drawbacks",
   "ar_h": "المميزات والعيوب",
   "pts": [
    [
     "Good: always convergent; the error can be guaranteed.",
     "المميزات: دايما بتوصل، وتقدر تضمن حد للخطأ."
    ],
    [
     "Bad: slow; a guess near the root does not help; fails when f only touches the axis (\\(x^2=0\\)); may go to a singularity (\\(\\frac1x\\)).",
     "العيوب: بطيئة، والتخمين القريب مش بيفيد، ومش بتنفع لو المنحنى بيلمس المحور بس زي \\(x^2=0\\)، وممكن تروح لـ singularity زي \\(\\frac1x\\)."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Final 2025/2026, essay: the first three iterations of \\(x^3-x-1\\), with no interval given. Answer: 1.5, 1.25, 1.375.",
     "فاينال <bdi dir=\"ltr\">2025/2026</bdi> مقالي: أول تلات iterations للدالة \\(x^3-x-1\\) من غير فترة. الإجابة 1.5 وبعدها 1.25 وبعدها 1.375."
    ],
    [
     "Final 2022/2023 version 1, essay: solve \\(x^3-x-2=0\\) on [1, 2]. Answer: about 1.52.",
     "فاينال <bdi dir=\"ltr\">2022/2023</bdi> النسخة الأولى مقالي: حل \\(x^3-x-2=0\\) على [1, 2]. الإجابة 1.52 تقريبا."
    ],
    [
     "Both equations are in Sheet 3, so solve the whole sheet. In the other four papers the essay on roots was Newton-Raphson.",
     "المعادلتين موجودين في Sheet 3، فحل الشيت كله. وفي الأربع ورق التانيين مقالي الجذور كان نيوتن."
    ],
    [
     "No choice question on bisection has come in the papers we have.",
     "مفيش سؤال اختياري على الـ bisection في الورق اللي معانا."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "The idea",
   "ar_h": "الفكرة",
   "pts": [
    [
     "\\(p\\) is a fixed point of \\(g\\) if \\(g(p)=p\\): the curve meets the line \\(y=x\\).",
     "رقم بيدخل الدالة ويطلع زي ما هو."
    ],
    [
     "Write \\(f(x)=0\\) as \\(x=g(x)\\), then repeat\\[x_{n+1}=g(x_n)\\]until the wanted decimals repeat or \\(|p-p_0|\\lt TOL\\).",
     "رتب المعادلة وكرر التعويض لحد ما الأرقام تثبت."
    ],
    [
     "<b>Example:</b> \\(x^2-x-1=0\\), \\(x=\\sqrt{x+1}\\), from 1.5: 1.5811, 1.6066, 1.6145, … → 1.6180.",
     "مثال من الشيت بيوصل لـ 1.6180."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "The two theorems",
   "ar_h": "النظريتين",
   "pts": [
    [
     "<b>Existence:</b> \\(g\\) continuous and \\(g(x)\\in[a,b]\\) for all \\(x\\in[a,b]\\): at least one.",
     "الوجود: متصلة وقيمها جوه الفترة."
    ],
    [
     "<b>Uniqueness and convergence:</b> also \\(|g'(x)|\\le k\\lt1\\): exactly one, and the iteration reaches it from any \\(p_0\\) in \\([a,b]\\).",
     "الوحدانية والوصول: حجم المشتقة أقل من 1."
    ],
    [
     "<b>Speed:</b> \\(|p_n-p|\\le k^n|p_0-p|\\); smaller \\(k\\), faster.",
     "كل ما \\(k\\) أصغر كان أسرع."
    ],
    [
     "The conditions are sufficient, not necessary: \\(3^{-x}\\) on \\([0,1]\\) has \\(|g'(0)|=1.0986\\) but still one fixed point.",
     "الشروط كافية مش ضرورية، ومثالها \\(3^{-x}\\)."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Choosing the form",
   "ar_h": "اختيار الصورة",
   "pts": [
    [
     "Sign table → interval → \\(x_0=\\) middle → write 2 or 3 forms → keep the one with \\(|g'(x_0)|\\lt1\\) → iterate.",
     "جدول إشارات، وبعدين نص الفترة، وبعدين الصور، وبعدين المشتقة، وبعدين التكرار."
    ],
    [
     "<b>Example</b> \\(2x^3-2x-5=0\\), \\(x_0=1.5\\): \\((x+2.5)^{1/3}\\) has 0.13 (good), \\(x^3-2.5\\) has 6.75 (bad). Values 1.5874, 1.5989, 1.6004, 1.6006.",
     "خد الجذر التكعيبي لأن مشتقته 0.13، والجذر 1.6006."
    ],
    [
     "<b>Five forms of \\(x^3+4x^2-10=0\\):</b> (a) diverges, (b) undefined, (c) slow, 0.66, (d) fast, below 0.15, (e) Newton, fastest. Root 1.365230013.",
     "مثال المحاضرة الكبير: اتنين فشلوا وتلاتة وصلوا بسرعات مختلفة."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Likely questions",
   "ar_h": "أسئلة متوقعة",
   "pts": [
    [
     "<b>No past paper we have asks this lecture directly</b> (six final papers from 2020/2021 to 2025/2026 were checked). Keep it short, but know it: it is in the lecture and on Sheet 4.",
     "مفيش أي امتحان من الستة اللي معانا سأل في المحاضرة دي مباشرة. بس هي في المحاضرة والشيت، فذاكرها بسرعة ومتسيبهاش."
    ],
    [
     "<b>Most likely essay:</b> find a root by fixed point iteration (Sheet 4), with the choice of \\(g\\) justified by \\(|g'|\\lt1\\).",
     "أقرب مقالي: هات الجذر زي شيت 4، ومتنساش تكتب ليه اخترت الصورة دي."
    ],
    [
     "<b>Most likely choice questions:</b> the formula \\(x_{n+1}=g(x_n)\\), the definition \\(g(p)=p\\), the condition \\(|g'(x)|\\lt1\\), and one step \\(x_1\\).",
     "أقرب اختياري: القانون والتعريف وشرط المشتقة وأول خطوة."
    ],
    [
     "<b>Trap on Sheet 4:</b> \\(x^2-2x+3=0\\) has no real root ‡.",
     "خد بالك: رقم 4 في الشيت مالهاش جذر حقيقي. ‡"
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Ideas and definitions",
   "ar_h": "الأفكار والتعريفات",
   "pts": [
    [
     "<b>Interpolation:</b> the curve through given points, and f(x) for x <b>inside</b> the table. <b>Extrapolation:</b> x <b>outside</b> it.",
     "جوه الجدول interpolation، وبره الجدول extrapolation."
    ],
    [
     "The interpolating polynomial is <b>unique</b>: n + 1 points, degree at most n.",
     "الـ polynomial وحيد، ودرجته بالكتير عدد النقط ناقص 1."
    ],
    [
     "<b>Equal</b> spacing: Newton. <b>Unequal</b> spacing: Lagrange.",
     "مسافات متساوية Newton، ومش متساوية Lagrange."
    ],
    [
     "<b>Weierstrass:</b> a continuous function on a closed bounded interval has a polynomial as close as desired.",
     "أي دالة متصلة على فترة مغلقة فيه polynomial قريب منها قد ما تحب."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Differences",
   "ar_h": "الفروق",
   "pts": [
    [
     "<b>Forward</b> \\(\\Delta y_0=y_1-y_0\\). <b>Backward</b> \\(\\nabla y_1=y_1-y_0\\). The same number, two names.",
     "نفس الرقم باسمين، فبتعمل جدول واحد للقانونين."
    ],
    [
     "\\(\\Delta^2y_0=y_2-2y_1+y_0\\). Every column: lower minus upper.",
     "كل عمود: اللي تحت ناقص اللي فوق."
    ],
    [
     "Degree n: the nth differences are constant, \\(a_0\\,n!\\,h^n\\), the next are 0. Stop there.",
     "لو عمود طلع ثابت وقف عنده، لأن الباقي أصفار."
    ],
    [
     "<b>Right to left:</b> for the next value, repeat the constant and add back. 3, 9, 63, 213, 507 gives 192, 486, <b>993</b>.",
     "القيمة اللي بعد الجدول: كرر الثابت واجمع من اليمين للشمال."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "The two formulas",
   "ar_h": "القانونين",
   "pts": [
    [
     "<b>Forward</b> (near the beginning): \\[y_0+p\\Delta y_0+\\frac{p(p-1)}{2!}\\Delta^2y_0+\\cdots\\] \\[p=\\frac{x-x_0}{h}\\]",
     "قريب من الأول: أول صف في الجدول، والأقواس بتنقص."
    ],
    [
     "<b>Backward</b> (near the end): \\[y_n+p\\nabla y_n+\\frac{p(p+1)}{2!}\\nabla^2y_n+\\cdots\\] \\[p=\\frac{x-x_n}{h}\\]",
     "قريب من الآخر: آخر رقم في كل عمود، والأقواس بتزيد، و p غالبًا سالبة."
    ],
    [
     "\\(h=x_1-x_0\\), \\(x_1=x_0+h\\), \\(x=x_0+ph\\).",
     "قيمة h هي طول الخطوة، و p عدد الخطوات."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Worked example",
   "ar_h": "مثال محلول",
   "pts": [
    [
     "x = 1, 2, 3, 4 and y = 5, 2, 6, 3. Differences: −3, 4, −3; 7, −7; −14.",
     "الجدول: الفروق الأولى، وبعدها التانية، وبعدها التالتة سالب 14."
    ],
    [
     "f(1.1), p = 0.1: \\(5-0.3-0.315-0.399=\\mathbf{3.986}\\).",
     "الأولى forward بأول رقم في كل عمود."
    ],
    [
     "f(3.5), p = −0.5: \\(3+1.5+0.875+0.875=\\mathbf{6.25}\\).",
     "التانية backward بآخر رقم في كل عمود."
    ],
    [
     "<b>The polynomial:</b> leave p in terms of x. 1, 2, 1, 10 at 0 to 3: \\(2x^3-7x^2+6x+1\\), f(4) = <b>41</b>.",
     "عشان تجيب الـ polynomial سيب p بدلالة x وفك."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "The <b>forward formula</b> and <b>p</b> in words of the slide: choice questions (Finals 2020/21, 2021/22, 2022/23, 2023/24).",
     "قانون forward وتعريف p اختيارات في كل السنين تقريبًا."
    ],
    [
     "The <b>backward formula</b> (Finals 2021/22, 2022/23, 2023/24) and its p (Finals 2020/21, 2021/22).",
     "قانون backward جه تلات مرات، و p بتاعته مرتين."
    ],
    [
     "<b>h</b> = \\(x_1-x_0\\) (Finals 2022/23, 2023/24, 2025/26), and \\(x_1=x_0+h\\) (Final 2025/26).",
     "قيمة h جت في آخر تلات امتحانات."
    ],
    [
     "The symbols \\(\\Delta\\) and \\(\\nabla\\) (Finals 2020/21, 2021/22, 2023/24).",
     "أنهي رمز forward وأنهي backward: سؤال مجاني."
    ],
    [
     "f(1.1) = <b>3.986</b> and f(3.5) = <b>6.25</b> from the lecture example (Finals 2020/21, 2021/22, 2022/23).",
     "مثال المحاضرة بييجي بنفس أرقامه، احفظ الناتجين."
    ],
    [
     "Essay: 1, 0.808, 0.664, 0.616, 0.712 at 0.1 and 0.7: <b>0.901</b> and <b>0.643</b> (Finals 2020/21, 2021/22, 2022/23).",
     "مقالي متكرر تلات مرات: الأولى forward والتانية backward."
    ],
    [
     "Essay: 354, 332, 291, 260, 231, 204 at 22: p = 0.4, <b>352.223</b> (Finals 2023/24, 2025/26). f(4) = 41 is a choice question (Final 2023/24).",
     "آخر امتحانين جابوا نفس الجدول عند 22، والناتج \\(352.223\\)."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "The idea and the linear formula",
   "ar_h": "الفكرة والقانون الخطي",
   "pts": [
    [
     "Use Lagrange when the x values are <b>not equally spaced</b>. No h, no p, no difference table.",
     "المسافات مش متساوية يبقى Lagrange، من غير h ولا p ولا جدول."
    ],
    [
     "\\[P(x)=\\frac{x-x_1}{x_0-x_1}f(x_0)\\] \\[+\\frac{x-x_0}{x_1-x_0}f(x_1)\\]",
     "احفظ القانون ده بالنص، بييجي في كل امتحان فيه اختيارات."
    ],
    [
     "\\(L_0(x_0)=1\\), \\(L_0(x_1)=0\\), \\(L_1(x_0)=0\\), \\(L_1(x_1)=1\\).",
     "كل L بواحد عند نقطتها وصفر عند التانية."
    ],
    [
     "<b>(2, 4), (5, 1):</b> \\(P(x)=-x+6\\).",
     "أكتر سؤال متكرر. جرب النقطتين في الاختيارات."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "The general formula",
   "ar_h": "القانون العام",
   "pts": [
    [
     "\\[P(x)=\\sum_k L_k(x)f(x_k)\\] \\[L_k(x)=\\prod_{i\\neq k}\\frac{x-x_i}{x_k-x_i}\\]",
     "البسط x ناقص كل النقط التانية، والمقام نقطتي ناقص كل النقط التانية."
    ],
    [
     "n + 1 points: degree <b>at most n</b>, and the polynomial is <b>unique</b>.",
     "الدرجة بالكتير عدد النقط ناقص 1، والـ polynomial وحيد."
    ],
    [
     "The L values at any x add up to <b>1</b>; some may be negative.",
     "مجموع الأوزان 1، ودي أسرع مراجعة قبل الضرب في y."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Worked examples",
   "ar_h": "أمثلة محلولة",
   "pts": [
    [
     "<b>1/x</b>, nodes 2, 2.75, 4: \\(\\frac1{22}x^2-\\frac{35}{88}x+\\frac{49}{44}\\), f(3) = 29/88 = <b>0.32955</b>.",
     "مثال المحاضرة، والأوزان عند 3 هي سالب سدس و 16 على 15 وعُشر."
    ],
    [
     "<b>(0, 0), (1, 1), (3, 0):</b> only one term stays: \\(\\frac12(3x-x^2)\\).",
     "أي نقطة y فيها بصفر حدها بيختفي."
    ],
    [
     "<b>0, 1, 2, 5 with 2, 3, 12, 14:</b> weights at 3 are 0.4, −1.5, 2, 0.1, so f(3) = <b>21.7</b>.",
     "أربع نقط: احسب الأوزان الأربعة وبعدين اضرب واجمع."
    ],
    [
     "<b>cos 0.45</b>, nodes 0, 0.6, 0.9: 0.898100, error <b>0.002347</b> (radians).",
     "التمرين المحلول، وخلي الآلة على radian."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "The <b>linear formula</b> as a choice question (Finals 2020/21, 2021/22, 2022/23, 2023/24, 2025/26).",
     "القانون الخطي جه في الخمس امتحانات اللي فيها اختيارات."
    ],
    [
     "The polynomial through <b>(2, 4), (5, 1)</b> (the same five years; an essay in version 2 of the Final 2022/23).",
     "النقطتين دول جم في نفس الخمس سنين، ومرة منهم مقالي."
    ],
    [
     "The quadratic through (0, 0), (1, 1), (3, 0) (Final 2023/24).",
     "الدرجة التانية جت اختيارات مرة واحدة."
    ],
    [
     "Essays: f(3) from 2, 2.75, 4 (Final 2020/21), and the polynomial and f(3) from 0, 1, 2, 5 (Final 2022/23).",
     "المقالي بيطلب قيمة عند 3، مرة بتلات نقط ومرة بأربعة."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Integration rules",
   "ar_h": "قوانين التكامل",
   "pts": [
    [
     "\\(h=\\frac{b-a}n\\), the same for both rules; n intervals give n + 1 values of y.",
     "قانون h واحد في القاعدتين، وعدد قيم y أكبر من n بواحد."
    ],
    [
     "<b>Trapezoidal:</b> \\[\\frac h2[y_0+y_n+2(\\text{all the rest})]\\] any n.",
     "قاعدة trapezoidal: الطرفين مرة والباقي كله في 2، والمعامل \\(\\frac h2\\)، وأي n تنفع."
    ],
    [
     "<b>Simpson:</b> \\[\\frac h3[y_0+y_n+4y_{odd}+2y_{even}]\\] n even only; \\(y_n\\) is not in the \"even\" group.",
     "قاعدة Simpson: الفردي في 4 والزوجي اللي جوه في 2، والمعامل \\(\\frac h3\\)، وبتشتغل مع n زوجي بس."
    ],
    [
     "<b>Error</b> = |exact − approximate|. Simpson is exact up to degree 3 ‡.",
     "الخطأ هو الفرق من غير إشارة، و Simpson خطأها صفر لحد الدرجة التالتة ‡."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "One worked integral",
   "ar_h": "تكامل محلول",
   "pts": [
    [
     "\\(\\int_1^2x^2dx\\), \\(n=4\\): \\(h=0.25\\), y = 1, 1.5625, 2.25, 3.0625, 4.",
     "مثال المحاضرة: قيمة h هي 0.25 وعندنا خمس قيم للـ y."
    ],
    [
     "\\[T=0.125[5+2(6.875)]=2.34375\\] \\[S=\\tfrac{0.25}3[5+4(4.625)+2(2.25)]=2.33333\\]",
     "الناتجين 2.34375 و 2.33333."
    ],
    [
     "Exact \\(\\frac73\\); errors 0.01042 and 0.",
     "الحقيقي \\(\\frac73\\)، فالخطأ 0.01042 في الأولى وصفر في التانية."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Differential equations",
   "ar_h": "المعادلات التفاضلية",
   "pts": [
    [
     "Problem: \\(y'=f(x,y)\\), \\(y(x_0)=y_0\\). Leave \\(y'\\) alone first.",
     "المسألة: ميل معروف وقيمة بداية، ولازم \\(y'\\) تبقى لوحدها الأول."
    ],
    [
     "<b>Euler (course book):</b> \\(y_{n+1}=y_n+hf(x_n,y_n)\\).",
     "طريقة Euler من الكتاب: ميل واحد من أول الخطوة."
    ],
    [
     "<b>Order two:</b> \\[y_{n+1}=y_n+\\frac12(k_1+k_2)\\] \\[k_1=hf(x_n,y_n),\\] \\[k_2=hf(x_n+h,y_n+k_1)\\]",
     "الدرجة التانية: متوسط ميلين، واحد في الأول وواحد في الآخر."
    ],
    [
     "<b>Order four:</b> \\[y_{n+1}=y_n+\\frac16(k_1+2k_2+2k_3+k_4)\\] \\(k_2,k_3\\) at the middle, \\(k_4\\) at the end with full \\(k_3\\).",
     "الدرجة الرابعة: الأوزان 1 و 2 و 2 و 1 على 6، والاتنين اللي في النص عند نص الخطوة."
    ],
    [
     "\\(y'=x+y\\), \\(y(0)=1\\), \\(h=0.1\\): order two gives 1.11; order four has k = 0.1, 0.11, 0.1105, 0.12105 and gives 1.110342.",
     "مثال سريع: التانية بتدي 1.11 والرابعة بتدي 1.110342."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>The essay:</b> one integral by both rules, n = 4, in five papers: \\(\\int_0^1x^3\\) with the error (Final 2025/2026), \\(\\int_0^4x^2\\) (Final 2023/2024), \\(\\int_1^2x^2\\) with both errors (Final 2022/2023, version 1), \\(\\int_0^1\\frac{dx}{1+x^2}\\) (Finals 2021/2022 and 2020/2021).",
     "السؤال المقالي: نفس التكامل بالقاعدتين بأربع أجزاء، جه في <b>خمس امتحانات</b>، ومرتين كان معاه حساب الخطأ."
    ],
    [
     "<b>h with 8 intervals</b> for \\(\\int_{0.2}^{1.0}\\sqrt{1+x^3}\\,dx\\): answer 0.1 (Finals 2023/2024, 2022/2023 version 2, 2021/2022). The formula of h itself: Final 2020/2021.",
     "حساب h لنفس التكامل بتمن أجزاء اتكرر تلات مرات والإجابة 0.1، وقانون h نفسه جه مرة."
    ],
    [
     "<b>Order four formula</b> (Finals 2023/2024, 2022/2023 version 1, 2021/2022); <b>order two formula</b> (Finals 2022/2023 version 1, 2021/2022). In 2023/2024 no option was fully right: choose the one with \\(y_n\\) and \\(\\frac16\\).",
     "قانون الدرجة الرابعة جه تلات مرات والتانية مرتين، كلهم <b>اختياري</b>. وفي 2023/2024 القانون مطبوع ناقص، فاختار اللي فيه \\(y_n\\) و \\(\\frac16\\)."
    ],
    [
     "The trapezoidal formula with one strip and Simpson's formula (Final 2020/2021); the trapezoidal value of \\(\\int_1^2x^2dx\\) (Final 2022/2023, version 1).",
     "قانون trapezoidal بشريحة واحدة وقانون Simpson جم في 2020/2021، وناتج مثال المحاضرة جه اختياري."
    ],
    [
     "No paper on file asks you to solve a differential equation or asks about Euler, but learn one step of order two and four.",
     "مفيش امتحان من اللي معانا طلب حل معادلة تفاضلية ولا سأل عن Euler، بس اتعلم خطوة واحدة من كل درجة احتياطي."
    ]
   ]
  }
 ]
};
