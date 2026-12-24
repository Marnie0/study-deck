// Midterm scope and exam-focused summary for stat: English and Egyptian Arabic per point. Merged by build.mjs.
window.MIDTERM = window.MIDTERM || {};
MIDTERM.stat = {
 "lecs": [
  1,
  2,
  3,
  4,
  5,
  6,
  7
 ],
 "scope": "Lectures 1 to 7",
 "scope_ar": "من المحاضرة 1 لـ 7",
 "sections": [
  {
   "lec": 1,
   "h": "Definitions",
   "ar_h": "التعريفات",
   "pts": [
    [
     "<b>Statistics</b>: the science of collecting, organizing, presenting, analyzing, interpreting numerical data for the purpose of assisting in making a more effective decision.",
     "التعريف خمس أفعال وهدف: جمع، تنظيم، عرض، تحليل، تفسير، عشان قرار أحسن."
    ],
    [
     "<b>Descriptive</b>: organize, summarize, present. <b>Inferential</b>: determine something about a population based on a sample (estimation, testing of hypothesis).",
     "الوصفي بيوصف اللي معاك، والـ inferential بيحكم على المجتمع من العينة."
    ],
    [
     "<b>Population</b>: all items of interest, sometimes infinite. <b>Sample</b>: a portion of it. <b>Element or member</b>: one specific subject or object in either.",
     "المجتمع هو الكل، والعينة جزء، والـ element فرد واحد."
    ],
    [
     "Population has a <b>parameter</b>, sample has a <b>statistic</b>.",
     "الـ P مع الـ P والـ S مع الـ S: مقياس المجتمع parameter، ومقياس العينة statistic."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Types of data",
   "ar_h": "أنواع البيانات",
   "pts": [
    [
     "<b>Qualitative</b>: categories (gender, major, payment). <b>Quantitative</b>: numbers (age, salary).",
     "الوصفي فئات، والكمي أرقام."
    ],
    [
     "<b>Discrete</b>: gaps, countable (bedrooms). <b>Continuous</b>: any value in a range (weight, height).",
     "المتقطع بيتعد وفيه gaps، والمتصل بيتقاس وياخد أي قيمة."
    ],
    [
     "<b>Levels</b>: nominal (no order), ordinal (order), interval (differences, no true zero), ratio (true zero).",
     "المستويات بالترتيب: أسماء، ترتيب، فروق ليها معنى، صفر حقيقي."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Stem and leaf",
   "ar_h": "رسمة الـ stem and leaf",
   "pts": [
    [
     "Stem = first digit(s), leaf = the next digit. Write the leaves, then sort each row.",
     "الـ stem أول رقم أو رقمين، والـ leaf اللي بعده. اكتب الأوراق وبعدين رتبها."
    ],
    [
     "Example 32, 25, 38, 21, 25:<pre>2 | 1 5 5\n3 | 2 8</pre>5 leaves for 5 values; the repeated 25 is written twice.",
     "مثال: الـ 25 متكررة فورقتها اتكتبت مرتين، وعدد الأوراق 5 زي عدد القيم."
    ],
    [
     "No observation is lost, and it is for quantitative data only.",
     "ميزتها إن القيم الأصلية بتفضل موجودة، وهي للكمي بس."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Frequency table",
   "ar_h": "الجدول التكراري",
   "pts": [
    [
     "Steps: number of classes (5 to 20), width, starting point (≤ smallest value), tally, table.",
     "الخطوات: عدد الفئات، الطول، البداية، الـ tally، الجدول."
    ],
    [
     "Width = (largest − smallest) ÷ classes. iPods: \\(\\frac{29-5}{5}=4.8\\approx5\\); frequencies 3, 6, 8, 8, 5.",
     "طول الفئة أكبر ناقص أصغر على العدد. مثال المحاضرة 4.8 تبقى 5، والتكرارات 3 و 6 و 8 و 8 و 5."
    ],
    [
     "The class 10- goes up to <b>less than</b> the next limit. Midpoint of 10- (to 20): 15.",
     "الفئة بتقف قبل بداية اللي بعدها. ومركز الفئة من 10 لـ 20 هو 15."
    ],
    [
     "Relative frequency \\(\\frac{f}{\\sum f}\\), percentage ×100. Example: 8 of 50 is 0.16 = 16%.",
     "النسبي هو التكرار على المجموع. مثال: 8 من 50 يعني 16%."
    ],
    [
     "Cumulative: ascending adds from 0, descending subtracts from n.",
     "المتجمع الصاعد بيجمع من صفر، والهابط بيطرح من n."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Which graph?",
   "ar_h": "أنهي رسمة؟",
   "pts": [
    [
     "<b>Histogram</b>: classes, adjacent bars. <b>Polygon</b>: dots at midpoints, plus a zero class at each end.",
     "الـ histogram أعمدة لازقة، والـ polygon نقط على المراكز وفئة صفر من كل ناحية."
    ],
    [
     "<b>Ogive</b>: cumulative frequency. <b>Dot diagram</b>: discrete data.",
     "الـ ogive للمتجمع، والـ dot diagram للمتقطع."
    ],
    [
     "<b>Bar chart</b> (gaps) and <b>pie chart</b> (angle = 360° × relative frequency): qualitative data. 14 of 30 is 168°.",
     "للوصفي: bar chart بفراغات، و pie chart زاويته 360 في النسبي. مثال: 14 من 30 تبقى 168 درجة."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Construct a <b>stem and leaf plot</b> for 12 two-digit values, 5 marks (Final Exam 2024/2025).",
     "رسمة <b>stem and leaf</b> لـ 12 رقم بخمس درجات (فاينل 2024/2025). دي أهم حاجة تتمرن عليها هنا."
    ],
    [
     "True or false: the definition of a <b>frequency distribution</b> (Midterm 2021/2022, Models A and B); the sample is a portion of the population (Model A).",
     "صح وغلط على تعريف الـ <b>frequency distribution</b> وإن العينة جزء من المجتمع (ميدترم 2021/2022)."
    ],
    [
     "True or false: the definition of an <b>element or member</b> (Final Exam 2022/2023, BS110).",
     "صح وغلط على تعريف الـ <b>element</b> (فاينل 2022/2023)."
    ],
    [
     "In the sheets: class midpoint (Sheet 2), discrete variable and its gaps (Revision 1), target population, qualitative, quantitative and inferential definitions (Revision 2023).",
     "في الشيتات: مركز الفئة، والـ gaps بتاعة المتقطع، وتعريفات المجتمع والوصفي والكمي والـ inferential."
    ],
    [
     "Histogram, polygon, ogive, bar and pie charts are in the lecture and the book, but no paper on file asks to draw them.",
     "الـ histogram وباقي الرسومات في المحاضرة والكتاب، بس مفيش امتحان معانا طلب رسمها. اعرف خطواتها احتياطي."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Words and definitions",
   "ar_h": "التعريفات",
   "pts": [
    [
     "Experiment: process with an uncertain outcome. Sample space S: the collection of all outcomes; its elements are sample points. Event: one or more outcomes.",
     "التجربة نتيجتها مش مضمونة، والـ S كل النتايج، والـ event نتيجة أو أكتر."
    ],
    [
     "Simple event: one and only one outcome. Compound: more than one.",
     "الـ simple واحدة بس، والـ compound أكتر من واحدة."
    ],
    [
     "Number of outcomes: \\(N^m\\). Three coins 8, two dice 36.",
     "عدد النتايج \\(N^m\\): تلات عملات 8، وزهرين 36."
    ],
    [
     "Classical: equally likely. Empirical: relative frequency from the past (110/113 = 0.973). Subjective: judgment.",
     "الـ classical بالعد، والـ empirical من الماضي، والـ subjective رأي."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Rules",
   "ar_h": "القواعد",
   "pts": [
    [
     "\\(0\\le P(E)\\le 1\\); impossible 0, sure 1; all outcomes add to 1.",
     "الاحتمال من صفر لواحد، ومجموع كل النتايج واحد."
    ],
    [
     "\\(P(E)=\\frac{n(E)}{n(S)}\\) when the outcomes are equally likely.",
     "اللي ينفعك على الكل: \\(\\frac{n(E)}{n(S)}\\)."
    ],
    [
     "Or: \\(P(A)+P(B)-P(A\\cap B)\\). Jack or spade: \\(\\frac{4+13-1}{52}=\\frac{16}{52}\\).",
     "مع or اجمع واطرح المشترك: \\(\\frac{4+13-1}{52}=\\frac{16}{52}\\)."
    ],
    [
     "Mutually exclusive: \\(P(A\\cap B)=0\\), so just add. King or queen: \\(\\frac{8}{52}=\\frac{2}{13}\\).",
     "لو متنافيين اجمع بس: king أو queen \\(\\frac{2}{13}\\)."
    ],
    [
     "Complement: \\(P(\\overline{A})=1-P(A)\\). At least one = 1 − none: three coins \\(\\frac{7}{8}\\).",
     "العكس واحد ناقص. و at least one يعني واحد ناقص ولا واحدة: \\(\\frac{7}{8}\\)."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Reading a contingency table",
   "ar_h": "قراءة الـ Contingency table",
   "pts": [
    [
     "One event: edge total ÷ grand total. College \\(\\frac{39}{200}=0.195\\).",
     "حدث واحد: مجموع الطرف على الإجمالي، زي \\(\\frac{39}{200}=0.195\\)."
    ],
    [
     "And: inside cell ÷ grand total. Female and elementary \\(\\frac{45}{200}=0.225\\).",
     "مع and الخانة اللي جوه على الإجمالي: \\(\\frac{45}{200}=0.225\\)."
    ],
    [
     "Or: row + column − cell. College or female \\(\\frac{39+112-17}{200}=0.67\\).",
     "مع or صف زائد عمود ناقص الخانة: \\(\\frac{39+112-17}{200}=0.67\\)."
    ],
    [
     "Two rows with \"and\": 0. Two rows with \"or\": add.",
     "صفين مع and الإجابة صفر، ومع or اجمع."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Finding an unknown",
   "ar_h": "إيجاد المجهول",
   "pts": [
    [
     "Write the condition as an equation. 8 red and w white, P(white) = half P(red): \\(w=4\\).",
     "حوّل الجملة لمعادلة: 8 أحمر و w أبيض بنص الاحتمال يبقى \\(w=4\\)."
    ],
    [
     "E1 four times each of three others: \\(7x=1\\), \\(P(E_1)=\\frac{4}{7}\\).",
     "لو E1 أربع أضعاف كل واحدة من تلاتة: \\(7x=1\\) و \\(P(E_1)=\\frac{4}{7}\\)."
    ],
    [
     "If balls are added, the total changes too: \\(\\frac{18+x}{40+x}=\\frac12\\), \\(x=4\\), P(yellow) = \\(\\frac{9}{44}\\).",
     "لو زودت كور الإجمالي بيزيد كمان: \\(x=4\\) والأصفر \\(\\frac{9}{44}\\)."
    ],
    [
     "Without replacement: \\(\\frac{4}{12}\\times\\frac{3}{11}\\times\\frac{2}{10}\\times\\frac{1}{9}=0.002\\).",
     "من غير إرجاع: قلّل العدد والإجمالي كل مرة: \\(\\frac{4}{12}\\times\\frac{3}{11}\\times\\frac{2}{10}\\times\\frac{1}{9}\\)."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "A table with several true or false items: marginal, and, or (Midterm 2021/2022, Summer Final 2022/2023, Final 2022/2023 BS212, Final 2024/2025) or a written table of 12 marks (Final 2023/2024).",
     "جدول وعليه كذا صح وغلط: ميدترم <bdi dir=\"ltr\">2021/2022</bdi> وفاينل <bdi dir=\"ltr\">2022/2023</bdi> و <bdi dir=\"ltr\">2024/2025</bdi>، وجه مقالي بـ 12 درجة في <bdi dir=\"ltr\">2023/2024</bdi>."
    ],
    [
     "Heart or face card = \\(\\frac{11}{26}\\) (Midterm 2021/2022 and Final 2022/2023 BS212). King or queen \\(\\frac{2}{13}\\) (both 2021/2022 models).",
     "سؤال heart أو face card إجابته \\(\\frac{11}{26}\\)، و king أو queen \\(\\frac{2}{13}\\)، واتكرروا."
    ],
    [
     "Two dice: sum 2, 4, 8, 9, \"8 or 9\", a named double (Midterms 2021/2022 and 2022/2023, Final 2023/2024).",
     "الزهرين: مجموع 2 أو 4 أو 8 أو 9، ورقم محدد مرتين (الميدترمات وفاينل <bdi dir=\"ltr\">2023/2024</bdi>)."
    ],
    [
     "The unknown from \"the sum is 1\", 10 marks: Final 2024/2025, Final 2022/2023 BS212 and BS110.",
     "المجهول من \"المجموع واحد\" بـ 10 درجات: فاينل <bdi dir=\"ltr\">2024/2025</bdi> وفاينل <bdi dir=\"ltr\">2022/2023</bdi> بالكودين."
    ],
    [
     "Definitions word for word: experiment, sample space, simple event, mutually exclusive, limits 0 and 1 (in almost every paper).",
     "التعريفات بالنص: experiment و sample space و simple event و mutually exclusive، وحدود الاحتمال."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Conditional probability",
   "ar_h": "الاحتمال الشرطي",
   "pts": [
    [
     "\\(P(B|A)=\\frac{P(A\\cap B)}{P(A)}\\): the event after the bar goes to the bottom.",
     "المشترك على اللي بعد الشرطة: \\(P(B|A)=\\frac{P(A\\cap B)}{P(A)}\\)."
    ],
    [
     "In a table: cell ÷ total of the <b>given</b> row or column. Tall given obese \\(\\frac{18}{60}=0.30\\), not \\(\\frac{18}{205}\\).",
     "في الجدول: الخانة على مجموع <b>المعروف</b>: \\(\\frac{18}{60}=0.30\\) مش على 205."
    ],
    [
     "Jack given red \\(\\frac{2}{26}\\). Sum 8 given first die even \\(\\frac{3}{18}\\).",
     "الـ jack بشرط أحمر \\(\\frac{2}{26}\\)، ومجموع 8 بشرط الأول زوجي \\(\\frac{3}{18}\\)."
    ],
    [
     "\\(P(A|B)\\) and \\(P(B|A)\\) are different: 0.78/0.82 and 0.78/0.83.",
     "عكس الشرط بيغير المقام، فالإجابة بتختلف."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Multiplication and independence",
   "ar_h": "الضرب والاستقلال",
   "pts": [
    [
     "Always: \\(P(A\\cap B)=P(A)P(B|A)\\). Without replacement: \\(\\frac59\\times\\frac48\\).",
     "دايمًا: \\(P(A\\cap B)=P(A)P(B|A)\\). ومن غير إرجاع: \\(\\frac59\\times\\frac48\\)."
    ],
    [
     "Independent: \\(P(A\\cap B)=P(A)P(B)\\). Two good items of 0.9: 0.81.",
     "لو independent اضرب على طول: قطعتين سليمتين \\(0.9\\times 0.9=0.81\\)."
    ],
    [
     "At least one good: \\(1-0.1\\times 0.1=0.99\\).",
     "واحدة على الأقل سليمة: \\(1-0.1\\times 0.1=0.99\\)."
    ],
    [
     "Mutually exclusive: common part 0. Independent: common part is the product.",
     "المتنافيين المشترك صفر، والمستقلين المشترك حاصل ضرب."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Bayes' theorem",
   "ar_h": "نظرية Bayes",
   "pts": [
    [
     "Steps: P(cause), P(result|cause), multiply, add, divide.",
     "الخطوات: اكتب احتمال المصدر والشرطي، اضرب، اجمع، اقسم."
    ],
    [
     "Machines 0.1, 0.2, 0.1 with equal capacity: \\(P(x|D)=\\frac{0.1}{0.4}=0.25\\).",
     "الماكينات: \\(\\frac{0.1}{0.4}=0.25\\)."
    ],
    [
     "Three coins, HH: square the head probabilities; ideal \\(=\\frac{9}{29}\\).",
     "العملات: ربّع لأنهم رميتين، والسليمة \\(\\frac{9}{29}\\)."
    ],
    [
     "Unequal causes: \\(\\frac{0.75(0.76)}{0.75(0.76)+0.25(0.68)}=0.7703\\).",
     "مصادر مش متساوية: لازم تضرب في 0.75 و 0.25، والناتج 0.7703."
    ],
    [
     "Most likely cause = the largest product. Printer: 0.009, 0.012, <b>0.015</b>, so \"other\" (0.417).",
     "أكتر سبب محتمل هو صاحب أكبر ناتج: في الطابعة 0.015 يعني other."
    ],
    [
     "Two balls: order stated, one path; not stated, both orders.",
     "لو الترتيب مذكور مسار واحد، ولو مش مذكور اجمع الاتنين."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "One or two \"given\" items on a table: Midterm 2021/2022 (both models), Summer Final 2022/2023, Final 2022/2023 BS212, Final 2023/2024 (part D), Final 2024/2025.",
     "سؤال أو اتنين given على جدول: جه في ميدترم <bdi dir=\"ltr\">2021/2022</bdi> وفاينل <bdi dir=\"ltr\">2022/2023</bdi> و <bdi dir=\"ltr\">2023/2024</bdi> و <bdi dir=\"ltr\">2024/2025</bdi>."
    ],
    [
     "A full Bayes problem: two urns, 13 marks (Summer Final 2022/2023); printer failure (Final 2023/2024); \\(P(A_1|B)\\) or \\(P(A_2|B)\\), 5 marks (Midterm 2022/2023).",
     "مسألة Bayes كاملة: الصندوقين بـ 13 درجة (الصيفي <bdi dir=\"ltr\">2022/2023</bdi>)، والطابعة (فاينل <bdi dir=\"ltr\">2023/2024</bdi>)، و 5 درجات في ميدترم <bdi dir=\"ltr\">2022/2023</bdi>."
    ],
    [
     "Short Bayes as true or false: the penny and dime boxes, \\(\\frac13\\) and 1 (Final 2022/2023 BS212).",
     "الـ penny والـ dime صح وغلط: \\(\\frac13\\) و 1 (فاينل <bdi dir=\"ltr\">2022/2023</bdi> كود BS212)."
    ],
    [
     "Independent events: the definition (Final 2023/2024) and two items of a process, 0.81 and 0.01 (Final 2022/2023 BS110).",
     "الـ independent: التعريف (فاينل <bdi dir=\"ltr\">2023/2024</bdi>) وقطعتين سليمتين 0.81 أو معيبتين 0.01 (فاينل <bdi dir=\"ltr\">2022/2023</bdi> كود BS110)."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Definitions",
   "ar_h": "التعريفات",
   "pts": [
    [
     "<b>Random variable</b>: its value is determined by the outcome of an experiment; a function that associates a real number with each element in the sample space.",
     "المتغير العشوائي: قيمته من نتيجة التجربة، أو دالة بتدي رقم حقيقي لكل عنصر في الـ sample space."
    ],
    [
     "<b>Discrete</b>: countable values (number of employees, heads, customers). <b>Continuous</b>: measured values in a range (time, distance, weight).",
     "الـ discrete بيتعد، والـ continuous بيتقاس."
    ],
    [
     "<b>Probability distribution</b>: lists all possible values and their corresponding probabilities.",
     "التوزيع: كل القيم الممكنة واحتمالاتها."
    ],
    [
     "<b>Two conditions</b>: \\(0\\le P(x)\\le 1\\) for each x, and \\(\\sum P(x)=1\\). A table with sum 1 and a negative probability is not valid.",
     "شرطين مع بعض: كل احتمال من 0 لـ 1، والمجموع واحد. لو فيه سالب يبقى غلط حتى لو المجموع واحد."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Reading the table and finding a constant",
   "ar_h": "قراءة الجدول والثابت المجهول",
   "pts": [
    [
     "At least 2: \\(x\\ge2\\). At most 2 = no more than 2: \\(x\\le2\\). More than 2: \\(x\\gt2\\). Less than 2: \\(x\\lt2\\).",
     "كلمتين at least و at most الرقم <b>داخل</b>، و more than و less than الرقم <b>بره</b>."
    ],
    [
     "Example: 0, 1, 2, 3 with 0.20, 0.15, 0.25, 0.40: \\(P(1\\lt x\\le3)=0.65\\), \\(P(x\\lt3)=1-0.40=0.60\\).",
     "مثال المحاضرة: \\(P(1\\lt x\\le3)=0.65\\) و \\(P(x\\lt3)=0.60\\)."
    ],
    [
     "Constant: sum = 1. Example: 0.13, 0.11, C, 0.23 gives \\(C=0.53\\). Example: \\(c(x^2+4)\\), x = 0 to 3, gives \\(30c=1\\).",
     "الثابت: ساوي المجموع بواحد. مثال: \\(C=1-0.47=0.53\\)، ومثال الدالة: \\(30c=1\\)."
    ],
    [
     "Three tosses, number of heads 0, 1, 2, 3: 1/8, 3/8, 3/8, 1/8.",
     "في 3 رميات عملة، الاحتمالات <bdi dir=\"ltr\">1/8, 3/8, 3/8, 1/8</bdi>."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Mean, variance, standard deviation",
   "ar_h": "المتوسط والتباين والانحراف المعياري",
   "pts": [
    [
     "\\(\\mu=E(x)=\\sum xP(x)\\). Do not divide by the number of values.",
     "المتوسط: \\(\\mu=\\sum xP(x)\\)، ومن غير قسمة على العدد."
    ],
    [
     "\\(\\sigma^2=\\sum x^2P(x)-\\mu^2\\), the same as \\(\\sum(x-\\mu)^2P(x)\\). \\(\\sigma=\\sqrt{\\sigma^2}\\).",
     "التباين: \\(\\sigma^2=\\sum x^2P(x)-\\mu^2\\)، والانحراف المعياري جذره."
    ],
    [
     "Example: x = 0 to 5 with 0.02, 0.20, 0.30, 0.30, 0.10, 0.08: \\(\\mu=2.5\\), \\(\\sum x^2P(x)=7.7\\), \\(\\sigma=\\sqrt{1.45}=1.204\\).",
     "مثال 4: المتوسط 2.5 و \\(\\sigma=\\sqrt{7.7-6.25}=1.204\\)."
    ],
    [
     "The mean measures the center; the standard deviation measures the <b>spread</b>.",
     "المتوسط للمركز، والانحراف المعياري للانتشار."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Slips in the material",
   "ar_h": "غلطات في الملزمة خد بالك منها",
   "pts": [
    [
     "Lecture Example 1 (c) <b>is valid</b>; the word \"not\" on the slide is a mistake ‡.",
     "جدول c في مثال 1 <b>valid</b>، وكلمة not في السلايد غلطة ‡."
    ],
    [
     "Lecture Example 2 (c): the question is \\(1\\lt x\\le3\\), so 0.65; the solution slide types \\(1\\le x\\) ‡.",
     "مثال 2 المطلوب التالت: السؤال \\(1\\lt x\\le3\\) والناتج 0.65، والسلايد كتب العلامة غلط ‡."
    ],
    [
     "Revision ONLINE 2023, \"at least 3 is 0.76\": the sheet prints False, but 0.53 + 0.23 = 0.76, so it is true ‡.",
     "شيت المراجعة قال على \"at least 3 is 0.76\" غلط، والحساب بيقول صح ‡."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "A distribution table followed by true or false items: single probabilities, more than, at most, at least, expected value, variance (Summer Final Exam 2022/2023; Final Exam 2022/2023 · BS110).",
     "جدول توزيع وتحته جمل صح وغلط: احتمالات، ومتوسط، و variance (صيفي 2022/2023 وفاينال BS110)."
    ],
    [
     "Find the constant: k, 2k, 3k (Final Exam 2023/2024); C in a table (Final Exam 2022/2023 · BS110); \\(c(x^2+4)\\) (Midterm 2021/2022).",
     "هات الثابت: <bdi dir=\"ltr\">k, ‎2k, ‎3k</bdi> في فاينال 2023/2024، و C من جدول في BS110، و \\(c(x^2+4)\\) في ميدتيرم 2021/2022."
    ],
    [
     "The formula of the expected value, \\(\\sum xP(x)\\) (Final Exam 2023/2024).",
     "قانون الـ expected value نفسه (فاينال 2023/2024)."
    ],
    [
     "Definitions: random variable, countable values means discrete, the mean does not measure the spread, the distribution is not the cumulative function (Midterm 2021/2022 A and B; Summer Final Exam 2022/2023).",
     "التعريفات: countable يعني discrete، والمتوسط مش بيقيس الـ spread، والتوزيع غير الـ cumulative (ميدتيرم 2021/2022 وصيفي 2022/2023)."
    ],
    [
     "Heads minus tails in three tosses: the values are the numbers 3, 1, −1, −3, not a list of outcomes (Midterm 2021/2022 A and B).",
     "عدد الـ heads ناقص الـ tails: القيم أرقام <bdi dir=\"ltr\">3, 1, −1, −3</bdi> مش قايمة نواتج (ميدتيرم 2021/2022)."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Binomial distribution",
   "ar_h": "توزيع الـ binomial",
   "pts": [
    [
     "n independent, identical trials; each is a success or a failure; p is the same on every trial. One repetition is a <b>trial</b> or <b>Bernoulli trial</b>.",
     "محاولات عددها n مستقلة ومتشابهة، نجاح أو فشل، و p ثابت. المحاولة الواحدة اسمها Bernoulli trial."
    ],
    [
     "\\[P(x)=\\frac{n!}{x!\\,(n-x)!}p^xq^{n-x}\\] \\(q=1-p\\), x = 0 to n. \\(P(0)=q^n\\).",
     "القانون: \\[P(x)=\\frac{n!}{x!\\,(n-x)!}p^xq^{n-x}\\] واختصار \\(P(0)=q^n\\)."
    ],
    [
     "\\(\\mu=np\\), \\(\\sigma^2=npq\\), \\(\\sigma=\\sqrt{npq}\\). Example: n = 20, p = 0.1: 2, 1.8, 1.342.",
     "المتوسط \\(np\\) والتباين \\(npq\\) والانحراف جذره. مثال \\(n=20\\) و \\(p=0.1\\): النواتج <bdi dir=\"ltr\">2, 1.8, 1.342</bdi>."
    ],
    [
     "Exactly: n = 10, p = 0.1, \\(P(2)=45(0.1)^2(0.9)^8=0.1937\\).",
     "مثال exactly: \\(45(0.1)^2(0.9)^8=0.1937\\)."
    ],
    [
     "At least one: \\(1-P(0)\\). Four throws with p = 0.8: \\(1-(0.2)^4=0.9984\\).",
     "على الأقل واحد: \\(1-P(0)\\)، ومثال اللاعب 0.9984."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Poisson distribution",
   "ar_h": "توزيع Poisson",
   "pts": [
    [
     "Number of occurrences in a period of time or space. Conditions: x discrete, occurrences random, occurrences independent.",
     "عدد مرات الحدوث في فترة زمن أو مكان. الشروط: discrete و random و independent."
    ],
    [
     "\\[P(x)=\\frac{\\mu^xe^{-\\mu}}{x!}\\] x = 0, 1, 2, ... \\(P(0)=e^{-\\mu}\\).",
     "القانون: \\[P(x)=\\frac{\\mu^xe^{-\\mu}}{x!}\\] واختصار \\(P(0)=e^{-\\mu}\\)."
    ],
    [
     "Mean = variance = \\(\\mu\\); \\(\\sigma=\\sqrt\\mu\\). The only parameter is \\(\\mu\\).",
     "المتوسط بيساوي التباين \\(\\mu\\)، والانحراف \\(\\sqrt\\mu\\)، ومفيش parameter غير \\(\\mu\\)."
    ],
    [
     "Exactly 2 breakdowns with \\(\\mu=3\\): \\(\\frac{9e^{-3}}2=0.2240\\). At most one: 0.1992.",
     "مثال الغسالة: عطلين 0.2240، وواحد على الأكتر 0.1992."
    ],
    [
     "<b>Change the interval first</b>: \\(\\mu_2=\\mu_1t_2/t_1\\). 2 accidents a week is 4 in two weeks: \\(P(x\\le3)=0.4335\\).",
     "<b>غيّر المتوسط الأول</b> لو الفترة اتغيرت: 2 في الأسبوع تبقى 4 في أسبوعين، والناتج 0.4335."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Choosing and reading the question",
   "ar_h": "الاختيار وقراية السؤال",
   "pts": [
    [
     "n and p given: binomial. An average per hour, week or page and no n: Poisson.",
     "فيه n و p يبقى binomial. فيه متوسط في فترة ومفيش n يبقى Poisson."
    ],
    [
     "\"None\" is 0; \"no more than 3\" is 0 to 3; \"fewer than 2\" is 0 and 1; \"more than 1\" is 1 − [P(0) + P(1)].",
     "كلمة none يعني 0، و no more than 3 من 0 لـ 3، و fewer than 2 يعني 0 و 1، و more than 1 اطرح الصفر والواحد من الواحد الصحيح."
    ],
    [
     "Large n and very small p: Poisson with \\(\\mu=np\\) (8000 items, p = 0.001, \\(\\mu=8\\)).",
     "لو n كبيرة و p صغيرة جدا، استخدم Poisson بـ \\(\\mu=np\\)."
    ],
    [
     "Slide slip: in the accidents example P(0) is 0.0183, not 0.18316 ‡.",
     "غلطة السلايد: في مثال الحوادث \\(P(0)=0.0183\\) مش 0.18316 ‡."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "A written binomial problem for 10 marks: p = 55%, sample of 12, exactly 9, answer 0.0923; the survey of 1250 is not n (Final Exam 2022/2023 · BS212).",
     "مسألة مقالي بـ 10 درجات: \\(p=0.55\\) و \\(n=12\\) و \\(x=9\\) والناتج 0.0923. الـ 1250 بتاعة الاستبيان مش n (فاينال BS212 2022/2023)."
    ],
    [
     "The mean np (Final Exam 2024/2025; Final Exam 2023/2024; Midterm 2022/2023 A and B) and the standard deviation (Midterm 2022/2023 A and B). In the Final Exam 2024/2025 the variance 2.4 is offered as the standard deviation.",
     "المتوسط \\(np\\) (فاينال 2024/2025 و 2023/2024 وميدتيرم 2022/2023) والانحراف المعياري (ميدتيرم 2022/2023). وفي فاينال 2024/2025 حطوا الـ variance وهي 2.4 على إنها standard deviation."
    ],
    [
     "Binomial true or false: none, exactly two, 20 percent of 5 accounts (Final Exam 2022/2023 · BS110); at least one, at most one (Midterm 2022/2023); planes that do not return (Final Exam 2023/2024).",
     "صح وغلط على none و exactly و at least one و at most one (فاينال BS110 وميدتيرم 2022/2023)، ومسألة الطيارات (فاينال 2023/2024)."
    ],
    [
     "Poisson with a changed interval: 6 per hour, then 10 minutes and 5 minutes (Summer Final Exam 2022/2023); 5 calls per hour, exactly three and fewer than two (Final Exam 2022/2023 · BS212).",
     "مسائل Poisson بفترة متغيرة: 6 في الساعة وبعدين 10 دقايق و 5 دقايق (صيفي 2022/2023)، و 5 مكالمات في الساعة (فاينال BS212)."
    ],
    [
     "The variance of a Poisson distribution is the mean (Final Exam 2023/2024).",
     "الـ variance في Poisson بتساوي المتوسط (فاينال 2023/2024)."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Center: mean, median, mode",
   "ar_h": "المركز: mean و median و mode",
   "pts": [
    [
     "<b>Mean</b> = sum ÷ number. 2, 4, 6, 10, 13: \\(\\frac{35}{5}=7\\).",
     "الـ <b>mean</b> المجموع على العدد. مثال: 35 على 5 يساوي 7."
    ],
    [
     "<b>Median</b>: order first, position \\(\\frac{n+1}{2}\\). 5, 8, 10, 17, 20 gives 10. Even n: average the two middle values, 67, 82, 92, 95 gives 87.",
     "الـ <b>median</b>: رتب الأول، والمكان \\(\\frac{n+1}{2}\\). ولو العدد زوجي متوسط الاتنين اللي في النص: 82 و 92 يبقى 87."
    ],
    [
     "<b>Mode</b>: the most frequent value; one, several, or none (every value appears equally often).",
     "الـ <b>mode</b> أكتر قيمة متكررة: واحد أو أكتر، أو مفيش لو كله متساوي."
    ],
    [
     "Outliers move the <b>mean</b>, not the median or the mode. Ordering is needed for the median only.",
     "القيم الشاذة بتأثر على الـ <b>mean</b> بس. والترتيب للـ median بس."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Center from a frequency table (book)",
   "ar_h": "المركز من جدول تكراري",
   "pts": [
    [
     "Mean \\(\\frac{\\sum xf}{\\sum f}\\) with midpoints. Classes 10-, 20-, 30-40 with 2, 5, 3: \\(\\frac{260}{10}=26\\).",
     "المتوسط بمراكز الفئات: \\(\\frac{260}{10}=26\\)."
    ],
    [
     "Mode \\(L.L.+\\frac{f_3}{f_1+f_3}\\times i\\): \\(20+\\frac{3}{5}\\times10=26\\).",
     "المنوال: التكرار اللي بعد الفئة على مجموع اللي قبلها واللي بعدها، يطلع 26."
    ],
    [
     "Median \\(L.L.+\\frac{\\frac{\\sum f}{2}-C.F.P.}{F}\\times i\\): \\(20+\\frac{5-2}{5}\\times10=26\\).",
     "الوسيط: المكان نص المجموع، ناقص المتجمع اللي قبل الفئة، على تكرارها، في الطول."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Spread",
   "ar_h": "التشتت",
   "pts": [
    [
     "<b>Range</b> = largest − smallest. In a table: end of the last class − start of the first.",
     "الـ <b>range</b> أكبر ناقص أصغر، وفي الجدول نهاية آخر فئة ناقص بداية أول فئة."
    ],
    [
     "<b>Sample variance</b> \\(s^2=\\frac{\\sum(x-\\bar{x})^2}{n-1}\\); population: divide by N. <b>Standard deviation</b> = \\(\\sqrt{\\text{variance}}\\).",
     "التباين للعينة على n − 1، وللمجتمع على N. والـ <b>standard deviation</b> جذره."
    ],
    [
     "Example 82, 95, 67, 92: \\(\\bar{x}=84\\), squares 4 + 121 + 289 + 64 = 478, \\(s^2=\\frac{478}{3}=159.33\\), \\(s=12.62\\).",
     "مثال: المتوسط 84، والمربعات 478، على 3 يساوي 159.33، والجذر 12.62."
    ],
    [
     "\\(\\sum(x-\\bar{x})=0\\) always. Variance and s are never negative; they are 0 when all values are equal.",
     "مجموع الانحرافات صفر دايما. والتباين عمره ما يبقى سالب، وصفر لو القيم متساوية."
    ],
    [
     "\\(C.V=\\frac{s}{\\bar{x}}\\times100\\) compares spreads in different units: s = 4, mean 20 gives 20%.",
     "الـ C.V بنقارن بيه وحدات مختلفة: 4 على 20 يعني 20%."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Quartiles and skewness",
   "ar_h": "الـ quartiles والـ skewness",
   "pts": [
    [
     "Positions \\((n+1)\\times\\frac14\\) and \\((n+1)\\times\\frac34\\) after ordering; \\(IQR=Q_3-Q_1\\). n = 9: positions 2.5 and 7.5, take averages.",
     "الأماكن ربع وتلات أرباع \\(n+1\\) بعد الترتيب، والـ IQR الفرق بينهم."
    ],
    [
     "mean &gt; median: <b>positive</b>, tail on the right. mean &lt; median: <b>negative</b>, tail on the left. Equal: symmetric.",
     "المتوسط أكبر: موجب والديل يمين. أصغر: سالب والديل شمال."
    ],
    [
     "First coefficient \\(\\frac{\\text{mean}-\\text{mode}}{\\sigma}\\), second \\(\\frac{3(\\text{mean}-\\text{median})}{\\sigma}\\). Scores above: \\(\\frac{3(84-87)}{12.62}=-0.713\\).",
     "المعامل الأول بالمنوال، والتاني بالوسيط ومضروب في 3. درجات المثال: \\(\\frac{3(84-87)}{12.62}=-0.713\\)."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "The mean and the median of a short list: in all five finals on file, 2022/2023 to 2024/2025; the mode in three of them. Order the data before the median.",
     "المتوسط والوسيط لقايمة صغيرة: جم في <b>كل</b> الفاينلات الخمسة اللي معانا، والمنوال في تلاتة منهم. رتب قبل الوسيط."
    ],
    [
     "The scores 82, 95, 67, 92: mean 84, median 87, s = 12.6, second skewness coefficient −0.713 (Final Exam 2023/2024).",
     "مثال 82 و 95 و 67 و 92 جه كامل في فاينل 2023/2024: المتوسط والوسيط والانحراف والالتواء."
    ],
    [
     "The trap \"the standard deviation is 170.3\": 170.3 was the variance, s = 13.05 (Final Exam 2024/2025).",
     "فخ فاينل 2024/2025: ادّى التباين 170.3 وقال ده الـ standard deviation، والصح 13.05."
    ],
    [
     "Standard deviation of five sample values, dividing by 4 (Midterm 2022/2023, Models A and B).",
     "الانحراف المعياري لخمس قيم والقسمة على 4 (ميدترم 2022/2023 النموذجين)."
    ],
    [
     "Definitions: dispersion (Summer 2022/2023, Midterm 2022/2023), central tendency (Midterm 2022/2023), range and not quartile, s as the root of the variance (Midterm 2021/2022).",
     "التعريفات: التشتت، والنزعة المركزية، والـ range اللي بيسموه quartile، وإن الانحراف جذر التباين."
    ],
    [
     "A positive skewness has its longer tail on the right (Final Exam 2023/2024).",
     "الـ skewness الموجب ديله الطويل <b>يمين</b> (فاينل 2023/2024)."
    ],
    [
     "Grouped mean, mode and range are only in Sheet 2; quartiles, C.V and grouped variance are in no paper on file.",
     "حسابات الجدول التكراري في Sheet 2 بس، والـ quartiles والـ C.V مجوش في أي امتحان معانا."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "The normal curve",
   "ar_h": "المنحنى الـ normal",
   "pts": [
    [
     "<b>Continuous variable:</b> any value over an interval, infinite number of values. \\(P(X=a)=0\\), so \\(\\lt\\) and \\(\\le\\) give the same answer.",
     "<b>المتغير المتصل:</b> أي قيمة جوه فترة، وعدد القيم لا نهائي. و\\(P(X=a)=0\\)، فعلامة اليساوي مش بتفرق."
    ],
    [
     "<b>Normal curve:</b> bell shaped, symmetrical around \\(\\mu\\), from \\(-\\infty\\) to \\(\\infty\\), mean = median = mode, total area 1 and 0.5 on each side.",
     "<b>المنحنى الـ normal:</b> جرس، ومتماثل حوالين \\(\\mu\\)، ومن \\(-\\infty\\) لـ \\(\\infty\\)، والمتوسط والـ median والـ mode متساويين، ومساحته 1 وكل ناحية 0.5."
    ],
    [
     "<b>Parameters:</b> \\(\\mu\\) (place) and \\(\\sigma\\) (width). Larger \\(\\sigma\\): lower and wider.",
     "<b>الـ parameters:</b> \\(\\mu\\) بتحدد المكان و\\(\\sigma\\) بتحدد العرض. لو \\(\\sigma\\) كبرت المنحنى يوطى ويعرض."
    ],
    [
     "<b>Standard normal:</b> mean <b>0</b>, standard deviation <b>1</b>, variance 1.",
     "<b>الـ standard normal:</b> متوسطه <b>صفر</b>، والـ standard deviation <b>1</b>، والـ variance برضه 1."
    ],
    [
     "<b>z:</b> \\[z=\\frac{x-\\mu}{\\sigma}\\] the distance from the mean in standard deviations. Back: \\(x=\\mu+z\\sigma\\).",
     "<b>قانون z:</b> \\[z=\\frac{x-\\mu}{\\sigma}\\] يعني البعد عن المتوسط بكام standard deviation. وبالعكس \\(x=\\mu+z\\sigma\\)."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "The table and the six cases",
   "ar_h": "الجدول والست حالات",
   "pts": [
    [
     "The table gives the <b>area from 0 to z</b>. Row = integer + first decimal, column = second decimal. Example 2.23: row 2.2, column .03, area .4871.",
     "الجدول بيدي <b>المساحة من 0 لـ z</b>. الصف للرقم الصحيح وأول رقم عشري، والعمود لتاني رقم. مثلاً 2.23: صف 2.2 وعمود .03 والمساحة .4871."
    ],
    [
     "<b>Negative z:</b> read the positive one, the curve is symmetrical. The area is never negative.",
     "<b>لو z سالبة:</b> اقرا الموجبة لأن المنحنى متماثل، والمساحة عمرها ما تبقى سالبة."
    ],
    [
     "<b>Tail</b>, \\(P(Z\\gt a)\\) or \\(P(Z\\lt-a)\\): \\(0.5-A\\). Example: \\(P(Z\\gt1.6)=0.5-0.4452=0.0548\\).",
     "<b>طرف</b>، \\(P(Z\\gt a)\\) أو \\(P(Z\\lt-a)\\): \\(0.5-A\\). مثال: \\(P(Z\\gt1.6)=0.5-0.4452=0.0548\\)."
    ],
    [
     "<b>More than half</b>, \\(P(Z\\lt a)\\) or \\(P(Z\\gt-a)\\): \\(0.5+A\\). Example: \\(P(Z\\lt1.52)=0.5+0.4357=0.9357\\).",
     "<b>أكبر من النص</b>، \\(P(Z\\lt a)\\) أو \\(P(Z\\gt-a)\\): \\(0.5+A\\). مثال: \\(P(Z\\lt1.52)=0.5+0.4357=0.9357\\)."
    ],
    [
     "<b>Between:</b> opposite sides, <b>add</b>: \\(P(-0.5\\lt Z\\lt1)=0.1915+0.3413=0.5328\\). Same side, <b>subtract</b>: \\(P(1\\lt Z\\lt1.6)=0.4452-0.3413=0.1039\\).",
     "<b>بين قيمتين:</b> ناحيتين مختلفتين <b>اجمع</b>: \\(P(-0.5\\lt Z\\lt1)=0.1915+0.3413=0.5328\\). ونفس الناحية <b>اطرح</b>: \\(P(1\\lt Z\\lt1.6)=0.4452-0.3413=0.1039\\)."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "A full problem",
   "ar_h": "مسألة كاملة",
   "pts": [
    [
     "Write \\(\\mu\\), \\(\\sigma\\) and the wanted probability, draw the bell, change to \\(z\\), read the table, add or subtract, write the answer.",
     "اكتب \\(\\mu\\) و\\(\\sigma\\) والمطلوب، وارسم الجرس، وحول لـ \\(z\\)، واقرا الجدول، واجمع أو اطرح، واكتب الإجابة."
    ],
    [
     "<b>Example:</b> \\(\\mu=1000,\\ \\sigma=100\\), income less than 790: \\[z=\\frac{790-1000}{100}=-2.10\\] \\[0.5-0.4821=0.0179\\]",
     "<b>مثال:</b> \\(\\mu=1000,\\ \\sigma=100\\)، والدخل أقل من 790: \\[z=\\frac{790-1000}{100}=-2.10\\] \\[0.5-0.4821=0.0179\\]"
    ],
    [
     "<b>How many?</b> Multiply by the total: 300 students, \\(P=0.0918\\), so \\(27.54\\approx28\\).",
     "<b>كام واحد؟</b> اضرب في العدد الكلي: 300 طالب والاحتمال 0.0918، يبقى \\(27.54\\approx28\\)."
    ],
    [
     "<b>Common mistakes:</b> giving the table number as the final answer, dividing by the variance, adding when both values are on the same side.",
     "<b>أشهر الأخطاء:</b> تكتب رقم الجدول كأنه الإجابة، أو تقسم على الـ variance، أو تجمع والقيمتين في نفس الناحية."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Between two values, equal distance:</b> \\(\\mu=75,\\ \\sigma=5\\), from 65 to 85: \\(0.4772+0.4772=0.9544\\) (Final 2024/25, 5 marks). \\(\\mu=155,\\ \\sigma=19\\), from 136 to 174: 0.6826 (Final 2023/24).",
     "<b>بين قيمتين على نفس البعد:</b> \\(\\mu=75,\\ \\sigma=5\\) من 65 لـ 85: \\(0.4772+0.4772=0.9544\\) (فاينال 2024/25، 5 درجات). و\\(\\mu=155,\\ \\sigma=19\\) من 136 لـ 174: 0.6826 (فاينال 2023/24)."
    ],
    [
     "<b>Less than, below the mean:</b> tube life less than 117: \\(z=-2\\), 0.0228 (Final 2023/24). Battery less than 2.3 years, \\(\\mu=3,\\ \\sigma=0.5\\): \\(z=-1.4\\), 0.0808 (Midterm 2022/23, Model A).",
     "<b>أقل من قيمة تحت المتوسط:</b> عمر اللمبة أقل من 117: \\(z=-2\\) والناتج 0.0228 (فاينال 2023/24). والبطارية أقل من 2.3 سنة: \\(z=-1.4\\) والناتج 0.0808 (ميدترم 2022/23 نموذج A)."
    ],
    [
     "<b>Less than, above the mean:</b> battery less than 3.6 years: \\(z=1.2\\), \\(0.5+0.3849=0.8849\\) (Midterm 2022/23, Model B).",
     "<b>أقل من قيمة فوق المتوسط:</b> البطارية أقل من 3.6 سنة: \\(z=1.2\\) والناتج \\(0.5+0.3849=0.8849\\) (ميدترم 2022/23 نموذج B)."
    ],
    [
     "<b>Exceeds:</b> cereal over 13.24 OZ, \\(\\mu=13,\\ \\sigma=0.1\\): \\(z=2.4\\), \\(0.5-0.4918=0.0082\\) (Final 2022/23 BS110, 10 marks).",
     "<b>أكبر من (exceeds):</b> وزن العلبة أكبر من 13.24 والمتوسط 13 و\\(\\sigma=0.1\\): \\(z=2.4\\) والناتج \\(0.5-0.4918=0.0082\\) (فاينال 2022/23 كود BS110، 10 درجات)."
    ],
    [
     "<b>True or false:</b> the normal curve is bell shaped: True (Midterm 2022/23, Model B). The mean of the standard normal is infinity: False, it is 0 (Final 2022/23 BS110).",
     "<b>صح وغلط:</b> المنحنى الـ normal شكله جرس: صح (ميدترم 2022/23 نموذج B). ومتوسط الـ standard normal ما لا نهاية: غلط، ده صفر (فاينال 2022/23 كود BS110)."
    ],
    [
     "The needed table numbers are <b>printed in the paper</b>. The marks are for the change to \\(z\\) and for choosing add or subtract.",
     "أرقام الجدول المطلوبة <b>بتبقى مطبوعة في الورقة</b>. الدرجات على التحويل لـ \\(z\\) وعلى إنك تختار تجمع ولا تطرح."
    ]
   ]
  }
 ]
};
