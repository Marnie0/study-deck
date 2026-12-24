// Midterm scope and exam-focused summary for algo: English and Egyptian Arabic per point. Merged by build.mjs.
window.MIDTERM = window.MIDTERM || {};
MIDTERM.algo = {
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
   "h": "Algorithm basics",
   "ar_h": "أساسيات الـ algorithm",
   "pts": [
    [
     "<b>Algorithm:</b> a step-by-step procedure, a set of instructions executed in a certain order to get the desired output.",
     "الـ <b>algorithm</b>: خطوات بتتنفذ بترتيب معين عشان نوصل للـ output المطلوب."
    ],
    [
     "<b>Correct</b> = right output for every possible input. <b>Efficient</b> = least time and space.",
     "الـ <b>correct</b> صح مع كل input. والـ <b>efficient</b> أقل وقت ومساحة."
    ],
    [
     "<b>Characteristics:</b> unambiguous, input (0 or more), output (1 or more), finiteness, feasibility, independent.",
     "الخصائص: unambiguous، والـ input صفر أو أكتر، والـ output واحد أو أكتر، و finiteness و feasibility و independent."
    ],
    [
     "<b>Analysis</b> predicts the cost. <b>Design</b> creates an efficient algorithm.",
     "الـ <b>analysis</b> بيتوقع التكلفة، والـ <b>design</b> بيعمل algorithm كفء."
    ],
    [
     "<b>Pseudocode:</b> informal, human readable, no restriction of styles. ← assigns, = compares.",
     "الـ <b>pseudocode</b> وصف informal مالوش شكل إجباري. السهم بيخزن، واليساوي بيقارن."
    ],
    [
     "<b>Types:</b> sorting, searching, graph, patterns (string), numerical. Older slides, categories: search, sort, insert, update, delete.",
     "الأنواع: sorting و searching و graph و patterns و numerical. وتصنيفات السلايدات القديمة: search و sort و insert و update و delete."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Complexity and analysis",
   "ar_h": "الـ complexity والتحليل",
   "pts": [
    [
     "<b>Time complexity:</b> amount of time as a function of the input size (count the operations). <b>Space complexity:</b> amount of memory as a function of the input size.",
     "الـ <b>time complexity</b> الوقت بدلالة حجم الـ input (بنعد العمليات). والـ <b>space complexity</b> الـ memory بدلالة حجم الـ input."
    ],
    [
     "<b>Space = fixed part + variable part</b> (older slides).",
     "المساحة = <b>جزء ثابت + جزء متغير</b> (سلايدات قديمة)."
    ],
    [
     "<b>Asymptotic analysis:</b> the mathematical framing of run-time performance. Input bound: everything except the input is constant.",
     "الـ <b>asymptotic analysis</b> إطار رياضي لأداء الـ algorithm، وكل حاجة غير الـ input ثابتة."
    ],
    [
     "<b>A priori:</b> theoretical, before implementation. <b>A posterior:</b> empirical, after implementation.",
     "الـ <b>a priori</b> نظري قبل التنفيذ، والـ <b>a posterior</b> عملي بعده."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "The three cases and the three notations",
   "ar_h": "الحالات التلاتة والرموز التلاتة",
   "pts": [
    [
     "<b>Worst:</b> maximum operations, upper bound, <b>O</b>.",
     "الـ <b>worst</b>: أكبر عدد عمليات، upper bound، ورمزها <b>O</b>."
    ],
    [
     "<b>Best:</b> minimum operations, lower bound, <b>Ω</b>.",
     "الـ <b>best</b>: أقل عدد عمليات، lower bound، ورمزها <b>Ω</b>."
    ],
    [
     "<b>Θ:</b> the lower and the upper bound together.",
     "الـ <b>Θ</b>: الـ lower والـ upper bound مع بعض."
    ],
    [
     "<b>Average:</b> all inputs, needs the probability distribution, rarely done.",
     "الـ <b>average</b>: كل الـ inputs، ومحتاج الـ probability distribution، ونادرًا ما بيتعمل."
    ],
    [
     "<b>Worked example, linear search in 6 elements:</b> best 1 comparison, worst 6, average (6 + 1)/2 = 3.5.",
     "مثال محلول، linear search في 6 عناصر: الـ best مقارنة واحدة، والـ worst 6، والـ average 7 على 2 يعني 3.5."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Describe asymptotic notation</b>, 5 marks (Exam 2024/25): O, Ω and Θ, each with its bound, its case and an example.",
     "سؤال مقالي بـ 5 درجات: <b>Describe asymptotic notation</b> (Exam 2024/25). اكتب التلات رموز، وكل رمز بالـ bound بتاعه وحالته ومثال."
    ],
    [
     "<b>Describe asymptotic analysis</b>, 5 marks (Exam 2023/24, CS205): definition, input bound, the three cases, the notations.",
     "سؤال مقالي بـ 5 درجات: <b>Describe asymptotic analysis</b> (Exam 2023/24 ورقة CS205). اكتب التعريف، و input bound، والحالات التلاتة، والرموز."
    ],
    [
     "MCQ: <b>what time complexity measures</b> (number of operations) and <b>the purpose of asymptotic notation</b> (compare growth rates) (Exam 2025/26).",
     "اختياري في Exam 2025/26: <b>الـ time complexity بتقيس إيه</b> (عدد العمليات)، و<b>الهدف من الـ asymptotic notation</b> (مقارنة الـ growth rates)."
    ],
    [
     "MCQ: <b>best case for linear search</b> = lower bound (Exam 2023/24, CS212).",
     "اختياري: <b>الـ best case للـ linear search</b> هو الـ lower bound (Exam 2023/24 ورقة CS212)."
    ],
    [
     "MCQ: <b>maximum amount of time</b> = worst case, and <b>a set of well-defined instructions</b> = algorithm (Exam 2023/24, CS205).",
     "اختياري: <b>أقصى وقت</b> هو الـ worst case، و<b>مجموعة تعليمات محددة</b> هي الـ algorithm (Exam 2023/24 ورقة CS205)."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Counting steps",
   "ar_h": "عدّ الخطوات",
   "pts": [
    [
     "<b>Loop line:</b> i&lt;n costs End - Start + 1, i&lt;=n costs one more. <b>Body</b> = loop line - 1.",
     "سطر الـ loop مع <bdi dir=\"ltr\">i&lt;n</bdi> بـ <bdi dir=\"ltr\">End - Start + 1</bdi>، ومع اليساوي بنزود 1. و<b>الـ body أقل من السطر بواحد</b>."
    ],
    [
     "Not counted: <code>int x;</code>, method headers, braces. Counted as 1: assignment, print, return.",
     "مش بنعد التعريف من غير قيمة ولا سطر الـ method ولا الأقواس. وبنعد 1 لكل assignment و print و return."
    ],
    [
     "<b>Nested: multiply. Consecutive: add.</b>",
     "اللي <b>جوه بعض بنضربهم</b>، واللي <b>ورا بعض بنجمعهم</b>."
    ],
    [
     "<b>Worked example:</b> x = 5; for i&lt;=n { for j&lt;n { two lines } } → 1 + (n + 1) + n*n + 2n(n - 1) = 3n<sup>2</sup> - n + 2 = O(n<sup>2</sup>).",
     "مثال محلول، loop باليساوي وجواها loop من غير يساوي وسطرين:<br><span class=\"ltr\">1 + (n+1) + n<sup>2</sup> + ‎2n(n-1)</span><br><span class=\"ltr\">= ‎3n<sup>2</sup> - n + 2 = O(n<sup>2</sup>)</span>"
    ],
    [
     "<b>j&lt;=i:</b> body n(n + 1)/2, loop line n(n + 1)/2 + 1 (lab form).",
     "لو الـ <b>j لحد i</b>: الـ body <bdi dir=\"ltr\">n(n+1)/2</bdi> وسطر الـ loop بزيادة 1 بشكل الـ lab."
    ],
    [
     "<b>Space:</b> size of each array + 1 for each simple variable.",
     "المساحة: حجم كل array، و 1 لكل متغير بسيط."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Recognize the order of a loop",
   "ar_h": "اعرف الـ order من شكل الـ loop",
   "pts": [
    [
     "i = i + c → <b>O(n)</b>. i = i * c or i / c → <b>O(log n)</b>. i = i<sup>c</sup> or a root → <b>O(log log n)</b>.",
     "الجمع بيدي <bdi dir=\"ltr\">O(n)</bdi>، والضرب أو القسمة بيدوا <bdi dir=\"ltr\">O(log n)</bdi>، والأس أو الجذر بيدوا <bdi dir=\"ltr\">O(log log n)</bdi>."
    ],
    [
     "Stops when 1 + 2 + ... + k passes n → <b>O(√n)</b>.",
     "لو بتقف على مجموع متزايد يعدي n يبقى <bdi dir=\"ltr\">O(√n)</bdi>."
    ],
    [
     "Linear loop with a log loop inside → <b>O(n log n)</b>. Unconditional <b>break</b> in the inner loop → it runs once, O(n).",
     "لوب عادية وجواها log تبقى <bdi dir=\"ltr\">O(n log n)</bdi>. ولو فيه <b>break</b> من غير شرط في الجوانية بتلف مرة واحدة يعني <bdi dir=\"ltr\">O(n)</bdi>."
    ],
    [
     "<b>Order:</b> 1 &lt; log n &lt; √n &lt; n &lt; n log n &lt; n<sup>2</sup> &lt; n<sup>3</sup> &lt; 2<sup>n</sup> &lt; n! &lt; n<sup>n</sup>.",
     "الترتيب:<br><span class=\"ltr\">1 &lt; log n &lt; √n &lt; n &lt; n log n</span><br><span class=\"ltr\">&lt; n<sup>2</sup> &lt; n<sup>3</sup> &lt; 2<sup>n</sup> &lt; n! &lt; n<sup>n</sup></span>"
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Results to know",
   "ar_h": "نتايج لازم تبقى عارفها",
   "pts": [
    [
     "Sum of an array 2n + 3. Add matrices 2n<sup>2</sup> + 2n + 1. <b>Multiply matrices 2n<sup>3</sup> + 3n<sup>2</sup> + 2n + 1, space 3n<sup>2</sup> + 4.</b>",
     "مجموع array بـ <bdi dir=\"ltr\">‎2n + 3</bdi>، وجمع المصفوفات <bdi dir=\"ltr\">‎2n<sup>2</sup> + ‎2n + 1</bdi>. وضرب المصفوفات:<br><span class=\"ltr\">f(n) = ‎2n<sup>3</sup> + ‎3n<sup>2</sup> + ‎2n + 1</span><br><span class=\"ltr\">S(n) = ‎3n<sup>2</sup> + 4</span>"
    ],
    [
     "Selection sort: slide 2n<sup>2</sup> - 4n + 4, exact comparisons n(n - 1)/2, O(n<sup>2</sup>).",
     "الـ selection sort: السلايد <bdi dir=\"ltr\">‎2n<sup>2</sup> - ‎4n + 4</bdi>، والمقارنات بالظبط <bdi dir=\"ltr\">n(n-1)/2</bdi>."
    ],
    [
     "arrayMax: O(n). prefixAverages2: O(n).",
     "الـ arrayMax والـ prefixAverages2 الاتنين <bdi dir=\"ltr\">O(n)</bdi>."
    ],
    [
     "Largest accepted order: N ≤ 10K → N<sup>2</sup>, N ≤ 1M → N log N, N ≤ 400 → N<sup>3</sup>.",
     "أسوأ order مقبول: لحد ‎10K ينفع <bdi dir=\"ltr\">N<sup>2</sup></bdi>، ولحد مليون <bdi dir=\"ltr\">N log N</bdi>، ولحد 400 <bdi dir=\"ltr\">N<sup>3</sup></bdi>."
    ],
    [
     "<b>Slide answer and tight bound differ in two lecture codes:</b> Sheet 2 problem 7 (slide O(n<sup>5</sup>), tight O(n<sup>4</sup>)) and example 7 (slide O(log log n), whole code O(log n)). Write the slide answer, then the remark. ‡",
     "فيه كودين إجابة السلايد فيهم غير الحد الأدق: مسألة 7 في Sheet 2 (السلايد <bdi dir=\"ltr\">O(n<sup>5</sup>)</bdi> والأدق <bdi dir=\"ltr\">O(n<sup>4</sup>)</bdi>)، ومثال 7 (السلايد <bdi dir=\"ltr\">O(log log n)</bdi> والكود كله <bdi dir=\"ltr\">O(log n)</bdi>). اكتب إجابة السلايد وبعدها الملحوظة. ‡"
    ]
   ]
  },
  {
   "lec": 2,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Time and space complexity of matrix multiplication</b>, 4 marks (Exam 2025/26): the lecture example word for word. Write the count beside every line, then f(n), then S(n).",
     "سؤال <b>الوقت والمساحة لضرب المصفوفات</b> بـ 4 درجات (Exam 2025/26)، نفس مثال المحاضرة. اكتب العدد جنب كل سطر وبعدين <bdi dir=\"ltr\">f(n)</bdi> وبعدين <bdi dir=\"ltr\">S(n)</bdi>."
    ],
    [
     "<b>Step execution and big O of a nested loop with j&lt;=i</b>, 5 marks (Exam 2024/25): Lab 2 example 1. Answer (3n<sup>2</sup> + 3n)/2 + 2n + 3 = O(n<sup>2</sup>).",
     "سؤال <b>الـ S.E والـ Big O لـ loop فيها j لحد i</b> بـ 5 درجات (Exam 2024/25)، وهو مثال 1 في Lab 2. الإجابة:<br><span class=\"ltr\">(‎3n<sup>2</sup> + ‎3n)/2 + ‎2n + 3 = O(n<sup>2</sup>)</span>"
    ],
    [
     "True/False: <b>\"An O(log N) algorithm is slower than an O(N) algorithm\" → False</b> (Exam 2024/25 and both Exam 2023/24 papers).",
     "صح وغلط: <b>الـ <bdi dir=\"ltr\">O(log N)</bdi> أبطأ من <bdi dir=\"ltr\">O(N)</bdi></b>، الإجابة <b>False</b> (Exam 2024/25 والورقتين بتوع Exam 2023/24)."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Divide and conquer",
   "ar_h": "الفكرة العامة",
   "pts": [
    [
     "Three steps: <b>divide</b> into disjoint subsets, <b>conquer</b> recursively, <b>combine</b>. Base case = constant size.",
     "تلات خطوات: نقسم، نحل كل جزء بالـ recursion، نجمع. والوقوف عند حجم ثابت."
    ],
    [
     "Applications: binary search, merge sort, quick sort, max and min, Strassen's matrix multiplication.",
     "التطبيقات خمسة: البحث الثنائي و merge و quick وأكبر وأصغر رقم و Strassen."
    ],
    [
     "Advantages: difficult problems, efficiency, parallelism, memory (cache) access.",
     "المميزات: المشاكل الصعبة، والكفاءة، والتوازي، والـ cache."
    ],
    [
     "Disadvantages: overhead, complexity, difficulty of implementation, memory limitations.",
     "العيوب: وقت زيادة، وتعقيد، وصعوبة التنفيذ، والذاكرة."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Size goes down by subtraction: T(n) = aT(n-b) + f(n)",
   "ar_h": "الحجم بينقص بالطرح",
   "pts": [
    [
     "a &lt; 1: O(f(n)). a = 1: O(n f(n)). a &gt; 1: O(f(n) a<sup>n/b</sup>).",
     "بص على a: أقل من واحد الشغل نفسه، تساوي واحد نضرب في n، أكبر نضرب في <bdi dir=\"ltr\">a<sup>n/b</sup></bdi>."
    ],
    [
     "T(n-1)+1 is O(n). T(n-1)+n is O(n<sup>2</sup>). T(n-1)+log n is O(n log n). 2T(n-1)+1 is O(2<sup>n</sup>).",
     "احفظ الأربعة بالترتيب: <bdi dir=\"ltr\">O(n)</bdi> ، <bdi dir=\"ltr\">O(n<sup>2</sup>)</bdi> ، <bdi dir=\"ltr\">O(n log n)</bdi> ، <bdi dir=\"ltr\">O(2<sup>n</sup>)</bdi>."
    ],
    [
     "Backward substitution: replace T two or three times, write the pattern after k times, put k = n. Example: T(n-k) + k gives T(0) + n.",
     "التعويض لورا: عوض مرتين تلاتة، اكتب النمط بعد k مرة، وحط <bdi dir=\"ltr\">k = n</bdi>."
    ],
    [
     "Recursion tree: add the work of all levels. Two calls each time: 1 + 2 + 4 + … + 2<sup>n</sup> = 2<sup>n+1</sup> - 1.",
     "الشجرة: اجمع شغل كل المستويات. نداءين كل مرة يدوا <bdi dir=\"ltr\">2<sup>n+1</sup> - 1</bdi>."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Size is divided: T(n) = aT(n/b) + f(n)",
   "ar_h": "الحجم بيتقسم",
   "pts": [
    [
     "Write f(n) = n<sup>k</sup> log<sup>p</sup> n, then compare \\(\\log_b a\\) with k.",
     "اكتب الشغل الزيادة وطلع منه k و p، وقارن اللوجاريتم بـ k."
    ],
    [
     "Bigger than k: \\(O(n^{\\log_b a})\\). Example 8T(n/2) + n<sup>2</sup>: 3 &gt; 2, O(n<sup>3</sup>).",
     "اللوجاريتم أكبر: الأس هو اللوجاريتم. مثال: <bdi dir=\"ltr\">‎8T(n/2) + n<sup>2</sup></bdi> ناتجه <bdi dir=\"ltr\">O(n<sup>3</sup>)</bdi>."
    ],
    [
     "Equal: log<sup>p+1</sup>. Example 2T(n/2) + n log n: O(n log<sup>2</sup> n). If p = -1: log log n. If p &lt; -1: no log.",
     "متساويين: زود واحد على p. ولو p سالب 1 يبقى <bdi dir=\"ltr\">log log n</bdi>، ولو أقل من غير log."
    ],
    [
     "Smaller than k: O(n<sup>k</sup> log<sup>p</sup> n), and for p &lt; 0 O(n<sup>k</sup>). Example 2T(n/2) + n<sup>2</sup>/log n: O(n<sup>2</sup>).",
     "اللوجاريتم أصغر: الإجابة هي الشغل الزيادة نفسه، ولو p سالبة نشيل الـ log."
    ],
    [
     "Constant extra work k = 0, linear k = 1, quadratic k = 2.",
     "كلمة constant يعني صفر، و linear يعني 1، و quadratic يعني 2."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Sheet 1 programs",
   "ar_h": "برامج Sheet 1",
   "pts": [
    [
     "Binary strings: put 0, call i+1, put 1, call i+1, print at i = n. n = 3: 15 calls, 8 prints, O(2<sup>n</sup>).",
     "الـ binary strings: حط صفر ونادي، حط واحد ونادي، واطبع لما الخانات تخلص."
    ],
    [
     "Radix k: a loop over k digits, O(k<sup>n</sup>). LIS: take or skip every item, O(2<sup>n</sup>).",
     "أساس k: نعمل loop على الأرقام. والـ LIS: ناخد العنصر أو نسيبه."
    ],
    [
     "Stairs: ways(n-1) + ways(n-2) + ways(n-3), ways(0) = 1. n = 4 gives 7.",
     "السلالم: اجمع آخر 3، والبداية 1. لـ 4 سلالم الناتج 7."
    ],
    [
     "Colouring: try m = 1, 2, 3, … with all m<sup>n</sup> colourings. Cheapest path: try all paths, unmark cells when returning.",
     "التلوين: زود الألوان لحد ما تنفع. أرخص طريق: جرب الكل وشيل العلامة وإنت راجع."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Write the recurrence from words and find the Big O with the master theorem, two algorithms, 6 marks (Exam 2025/26). It is Sheet 3 question 9 with new numbers.",
     "كتابة المعادلة من الكلام وحلها بالـ master theorem، سؤال بـ 6 درجات في 25/26، ومأخوذ من Sheet 3 سؤال 9."
    ],
    [
     "Strassen's matrix multiplication uses divide and conquer (Exam 2025/26).",
     "طريقة Strassen نوعها divide and conquer، وجت اختياري في 25/26."
    ],
    [
     "In the answer write a, b, k, p, the logarithm, the case, then the result. Each one can carry marks.",
     "اكتب في إجابتك a و b و k و p واللوجاريتم ورقم الحالة وبعدين الناتج، كل خطوة ممكن يبقى عليها درجة."
    ],
    [
     "Sheet 1 has not appeared in the papers we have; it is still the doctors' own sheet.",
     "أسئلة Sheet 1 مجتش في الورق اللي معانا، بس هي شيت الدكاترة فذاكرها."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Linear search",
   "ar_h": "البحث الخطي",
   "pts": [
    [
     "Check the items one by one from the start; return the location when it matches; works on unsorted data.",
     "نقارن واحد واحد من الأول ونرجع المكان، ومش محتاج ترتيب."
    ],
    [
     "Best O(1), worst O(n), average (n + 1)/2 comparisons, O(n).",
     "أحسن حالة <bdi dir=\"ltr\">O(1)</bdi> وأسوأ حالة <bdi dir=\"ltr\">O(n)</bdi> والمتوسط حوالي نص العناصر."
    ],
    [
     "Example: find 20 in 10 50 30 70 80 60 20 90 40: index 6, 7 comparisons.",
     "مثال: 20 عند index 6 بعد 7 مقارنات."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Binary search",
   "ar_h": "البحث الثنائي",
   "pts": [
    [
     "Sorted data only. mid = low + (high - low)/2. Key bigger: low = mid + 1. Key smaller: high = mid - 1. low &gt; high: not found.",
     "لازم ترتيب. احسب النص: لو المطلوب أكبر روح يمين، ولو أصغر روح شمال، ولو الحدين اتعكسوا يبقى مش موجود."
    ],
    [
     "Find 31 in 10 14 19 26 27 31 33 35 42 44: mid 4 (27), mid 7 (35), mid 5 (31). Found, 3 comparisons.",
     "مثال 31: نقارن بـ 27 وبعدين 35 وبعدين نلاقيه عند 5."
    ],
    [
     "Best O(1), average and worst O(log n). At most floor(log<sub>2</sub> n) + 1 comparisons: 1000 items need 10.",
     "أحسن حالة <bdi dir=\"ltr\">O(1)</bdi> والباقي <bdi dir=\"ltr\">O(log n)</bdi>. ألف عنصر محتاجين 10 مقارنات بالكتير."
    ],
    [
     "Recursive: T(n) = T(n/2) + 1, case 2, O(log n). Space O(log n); the loop version needs O(1).",
     "بالـ recursion المعادلة <bdi dir=\"ltr\">T(n) = T(n/2) + 1</bdi> والمساحة <bdi dir=\"ltr\">O(log n)</bdi>، وبالـ loop المساحة ثابتة."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Traps",
   "ar_h": "الفخاخ",
   "pts": [
    [
     "\"Always faster\" is false. Unsorted data, a key at the start or a small array: linear wins.",
     "كلمة دايما أسرع غلط، الخطي ممكن يكسب."
    ],
    [
     "Older slide: the recursive form swaps the two halves. Correct: middle greater than the key means go left ‡.",
     "السلايد القديمة عكست النصين. الصح: النص أكبر من المطلوب يبقى شمال ‡."
    ],
    [
     "Index or position: Java starts at 0, the BSearch slide starts at 1. Say which one you use.",
     "خد بالك من العد: الـ Java من صفر وخوارزم السلايد من 1."
    ],
    [
     "O(n log n) is never the cost of a search in this lecture; it belongs to merge sort.",
     "لو شفت <bdi dir=\"ltr\">n log n</bdi> مع بحث يبقى غلط، دي بتاعة الترتيب."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Explain the binary search algorithm, 10 marks (Exam 2024/25): definition, steps, pseudocode, an example table, complexity.",
     "اشرح الـ binary search بـ 10 درجات في 24/25: تعريف وخطوات و pseudocode ومثال وتعقيد."
    ],
    [
     "Explain linear search, its algorithm or its pseudocode, 5 marks (both 2023/24 papers).",
     "اشرح الـ linear search بـ 5 درجات في ورقتين 23/24، مرة algorithm ومرة pseudocode."
    ],
    [
     "True/False: linear best case O(n log n) is false, O(1) is true; binary search O(log n) is true, O(n log n) is false (Exam 2024/25, 2023/24).",
     "صح وغلط على الـ Big O بيتكرر: أحسن حالة للخطي <bdi dir=\"ltr\">O(1)</bdi>، والثنائي <bdi dir=\"ltr\">O(log n)</bdi>."
    ],
    [
     "\"Binary search is always faster than linear search\": false (both 2023/24 papers). Main advantage: better time complexity for large datasets (Exam 2025/26).",
     "جملة دايما أسرع غلط وجت مرتين. والميزة الأساسية هي وقت أحسن مع البيانات الكبيرة."
    ],
    [
     "Unsorted list: sequential search (both 2023/24 papers), even when the values are uniformly distributed (CS205 paper, 2023/24).",
     "قايمة مش مترتبة يبقى الإجابة sequential search، حتى لو كتب إن القيم موزعة بانتظام."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Merge sort",
   "ar_h": "الـ Merge sort",
   "pts": [
    [
     "Divide and conquer: <b>divide</b> into equal halves, <b>sort</b> each half recursively, <b>merge</b> them in a sorted manner. Base case: one element.",
     "قسم نصين، ورتب كل نص بالـ recursion، وادمج. ونقف عند عنصر واحد."
    ],
    [
     "<b>Merge:</b> compare the first elements of the two sorted parts, take the smaller, move its index. When a part ends, copy the rest of the other.",
     "في الدمج خد الأصغر من أول الجزئين كل مرة، ولما جزء يخلص انسخ باقي التاني."
    ],
    [
     "T(n) = 2T(n/2) + n → <b>O(n log n)</b> in every case. Tree: lg n + 1 levels of cn → cn lg n + cn.",
     "الوقت <b>n log n</b> في كل الحالات، لأن كل مستوى cn وعدد المستويات lg n وواحد."
    ],
    [
     "<b>Not in place:</b> Θ(n) extra space. Stable (with &lt;=) ‡.",
     "محتاجة مساحة إضافية قد n، وهي stable لو العلامة أصغر من أو يساوي ‡."
    ],
    [
     "<b>Example:</b> 8 3 2 9 7 1 5 4 → 3 8 | 2 9 | 1 7 | 4 5 → 2 3 8 9 | 1 4 5 7 → 1 2 3 4 5 7 8 9.",
     "مثال السلايد: أزواج، وبعدين رباعيات، وبعدين الـ array كلها. ارسم التقسيم والدمج."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Quick sort",
   "ar_h": "الـ Quick sort",
   "pts": [
    [
     "<b>Partition</b> around a pivot, then call itself <b>twice</b> on the two subarrays. After a partition the pivot is in its final position.",
     "نقسم حوالين الـ pivot وننادي مرتين على الجزئين. وبعد كل partition الـ pivot مكانه بيثبت."
    ],
    [
     "<b>Pivot first</b> (pp, L, H): L stops at a value &gt; pivot, H stops at a value ≤ pivot, swap; when H &lt; L swap pp with <b>H</b>.",
     "الـ pivot في الأول: L تقف عند الأكبر، و H عند الأصغر أو المساوي، ونبدلهم. ولما يعدوا بعض نبدل الـ pivot مع <b>H</b>."
    ],
    [
     "<b>Pivot last:</b> the same two pointers, but at the end swap the pivot with <b>L</b>.",
     "الـ pivot في الآخر: نفس الكلام، بس في الآخر نبدله مع <b>L</b>."
    ],
    [
     "<b>Example, pivot first:</b> 21 50 14 19 30 17 40 27 12 13 → pass 1: 17 13 14 19 12 <b>21</b> 40 27 30 50 → pass 2: 12 13 14 <b>17</b> 19 21 40 27 30 50.",
     "مثال الشيت: بعد أول pass الـ 21 ثبتت، وبعد التانية الـ 17 ثبتت. وبنمشي على الشمال الأول."
    ],
    [
     "<b>Example, pivot last (13):</b> the same array → 12 <b>13</b> 14 19 30 17 40 27 21 50.",
     "نفس الـ array والـ pivot آخر عنصر: الـ 13 بتقعد في مكان 1."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Analysis of quick sort",
   "ar_h": "تحليل الـ quick sort",
   "pts": [
    [
     "<b>Best:</b> split in the middle, T(n) = 2T(n/2) + Θ(n) = <b>Θ(n log n)</b>. <b>Average:</b> random arrays, Θ(n log n).",
     "الأحسن لما التقسيم في النص، والمتوسط مع العشوائي، والاتنين <b>n log n</b>."
    ],
    [
     "<b>Worst:</b> sorted array with the first or last item as pivot, T(n) = T(n-1) + Θ(n) = <b>Θ(n<sup>2</sup>)</b>.",
     "الأسوأ: array <b>مترتبة</b> والـ pivot أول أو آخر عنصر، والناتج n تربيع."
    ],
    [
     "Even a 9 to 1 split gives O(n lg n).",
     "حتى تقسيم 9 لـ 1 بيفضل n log n."
    ],
    [
     "<b>Improvements:</b> median of three, and insertion sort on small sub files: 20-25% better.",
     "التحسين: median of three، والتحويل لـ insertion sort مع الأجزاء الصغيرة."
    ],
    [
     "<b>Difference:</b> merge sort works in the combine step and is safe in the worst case; quick sort works in the partition step and needs no second array.",
     "الفرق: الـ merge شغلها في الدمج ومضمونة، والـ quick شغلها في التقسيم ومن غير array تانية."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Write the merge sort algorithm (4 marks) and apply it to <b>38 27 43 3 9 82 10</b> (6 marks) (Exam 2025/26). The numbers are question 6 of Sheet 3.",
     "اكتب كود الـ merge sort وطبقه على أرقام الشيت، والاتنين على 10 درجات في 25/26."
    ],
    [
     "Quick sort is based on divide and conquer (Exam 2025/26, Exam 2023/24); quick sort is greedy: False (Exam 2023/24).",
     "استراتيجية الـ quick sort هي divide and conquer، ومش greedy."
    ],
    [
     "Quick sort divides the array into <b>three</b> sub arrays: <b>False</b>, two (Exam 2024/25, Exam 2023/24).",
     "جملة تلاتة sub arrays غلط، هم اتنين."
    ],
    [
     "Which sort is the fastest? The course answer is <b>quick sort</b> (Exam 2023/24, both papers), meaning on average.",
     "أسرع sort إجابة المادة فيها <b>quick sort</b>، والمقصود في المتوسط."
    ],
    [
     "Merge sort uses divide and conquer: True (Exam 2024/25).",
     "الـ merge sort بتستخدم divide and conquer: صح."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Decrease and conquer",
   "ar_h": "الـ Decrease and conquer",
   "pts": [
    [
     "<b>Steps:</b> reduce to a smaller instance of the same problem, solve it, extend its solution. Also called <b>inductive</b> or <b>incremental</b>; top-down or bottom-up.",
     "صغر، وحل، وكمل الحل. واسمها كمان inductive أو incremental."
    ],
    [
     "<b>3 types:</b> by a constant (usually 1): insertion sort. By a constant factor (usually half): binary search. Variable-size.",
     "الأنواع: بمقدار ثابت زي الـ insertion، وبنسبة ثابتة زي الـ binary search، ومتغير."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Insertion sort",
   "ar_h": "الـ Insertion sort",
   "pts": [
    [
     "Take the next element v, shift every greater element of the sorted part one place right, put v in the hole. n - 1 passes, starting from the <b>2nd</b> element.",
     "خد العنصر اللي عليه الدور، وزحزح الأكبر منه يمين، وحطه في الفاضي. وابدأ من العنصر التاني."
    ],
    [
     "<b>Worst</b> n(n-1)/2 = O(n<sup>2</sup>), reverse order. <b>Best</b> n - 1 = O(n), sorted. In place, <b>stable</b>, best for small and nearly sorted arrays.",
     "الأسوأ لما تكون بالعكس، والأحسن لما تكون مترتبة. in place و stable ومناسبة للصغير وشبه المترتب."
    ],
    [
     "<b>Example:</b> 23 78 45 8 32 56 → 23 78 45 8 32 56 → 23 45 78 8 32 56 → 8 23 45 78 32 56 → 8 23 32 45 78 56 → 8 23 32 45 56 78.",
     "مثال السلايد خطوة خطوة. لاحظ إن الجزء اليمين مش بيتلمس لحد ما دوره ييجي."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Selection sort",
   "ar_h": "الـ Selection sort",
   "pts": [
    [
     "Find the <b>smallest</b> of the unsorted part and swap it with the first element of that part. One swap per pass at most.",
     "دور على الأصغر في اللي لسه وبدله مع أول عنصر فيه. تبديلة واحدة بالكتير كل pass."
    ],
    [
     "Always n(n-1)/2 comparisons: best = average = worst = <b>O(n<sup>2</sup>)</b>. Not stable ‡.",
     "المقارنات ثابتة، فالتلات حالات n تربيع. ومش stable ‡."
    ],
    [
     "<b>Example:</b> 7 4 5 9 8 2 1 → 1 4 5 9 8 2 7 → 1 2 5 9 8 4 7 → 1 2 4 9 8 5 7 → 1 2 4 5 8 9 7 → 1 2 4 5 7 9 8 → 1 2 4 5 7 8 9.",
     "مثال الـ lab: 7 عناصر يعني 6 passes."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Bubble sort",
   "ar_h": "الـ Bubble sort",
   "pts": [
    [
     "Compare each pair of <b>adjacent</b> elements, swap if not in order. After each pass the largest value is at the end.",
     "قارن الجيران وبدل لو غلط. وبعد كل pass الأكبر بيوصل للآخر."
    ],
    [
     "Average and worst <b>O(n<sup>2</sup>)</b>. With the <b>swapped</b> flag the best case is O(n) ‡.",
     "المتوسط والأسوأ n تربيع، وبالـ flag أحسن حالة O(n) ‡."
    ],
    [
     "<b>Example:</b> 14 33 27 35 10 → 14 27 33 10 35 → 14 27 10 33 35 → 14 10 27 33 35 → 10 14 27 33 35.",
     "المثال ده فيه 4 passes لأن الـ 10 بتتحرك مكان واحد كل مرة."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Variations and choosing",
   "ar_h": "التغييرات واختيار الـ sort",
   "pts": [
    [
     "<b>Descending:</b> turn the comparison sign. <b>Sorted part on the right:</b> selection picks the largest for the last place; insertion starts from the element before the last and shifts to the left.",
     "التنازلي: اقلب العلامة. والمترتب على اليمين: الـ selection تودي الأكبر للآخر، والـ insertion تبدأ من قبل الأخير."
    ],
    [
     "Nearly sorted → insertion. Largest five only → selection or bubble. Equal keys keep their order → a stable sort (insertion).",
     "شبه مترتبة insertion، وأكبر 5 بس selection أو bubble، والمتساويين بترتيبهم stable."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Describe the pseudocode of <b>one simple sort</b>, 5 marks: insertion (Exam 2024/25), selection and bubble (the two papers of Exam 2023/24). Learn the three.",
     "سؤال وصف sort بسيطة بـ 5 درجات جه في 3 أوراق، كل مرة واحدة مختلفة. احفظ التلاتة."
    ],
    [
     "Worst case of selection sort is O(n<sup>2</sup>): True (Exam 2024/25, both papers of Exam 2023/24). Worst case of insertion sort: O(n<sup>2</sup>) (Exam 2025/26).",
     "أسوأ حالة الـ selection والـ insertion n تربيع، ودي اتكررت في كل الأوراق."
    ],
    [
     "Bubble sort: worst case O(log n) is False (Exam 2024/25); average O(n log n) is False (both papers of Exam 2023/24); its curve is close to n<sup>2</sup> (Exam 2023/24).",
     "أي كلام غير n تربيع على متوسط أو أسوأ حالة الـ bubble يبقى غلط."
    ],
    [
     "Fastest for <b>small arrays</b>: insertion sort (Exam 2023/24). Binary search can reduce the comparisons of insertion sort: True (Exam 2023/24).",
     "الأسرع مع الصغير insertion، والـ binary search بتقلل مقارناتها: صح."
    ]
   ]
  }
 ]
};
