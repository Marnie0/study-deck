// Midterm scope and exam-focused summary for num: English and Egyptian Arabic per point. Merged by build.mjs.
window.MIDTERM = window.MIDTERM || {};
MIDTERM.num = {
 "lecs": [
  1,
  2,
  3,
  4,
  5,
  6
 ],
 "scope": "Lectures 1 to 6",
 "scope_ar": "من المحاضرة 1 لـ 6",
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
  }
 ]
};
