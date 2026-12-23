// Final-exam revision for cp: every lecture, exam-focused summary in English and Egyptian Arabic per point. Merged by build.mjs.
window.FINAL = window.FINAL || {};
FINAL.cp = {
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
   "h": "Systems, languages and steps",
   "ar_h": "الأنظمة واللغات والخطوات",
   "pts": [
    [
     "Computer = input, processing, output. System = <b>hardware</b> (external or internal) + <b>software</b>.",
     "الكمبيوتر = إدخال ومعالجة وإخراج. وبيتكوّن من hardware و software."
    ],
    [
     "<b>System software</b>: O.S, device driver, compiler. <b>Application software</b>: Word, Excel, photo and video editing.",
     "الـ system software زي الـ O.S والـ device driver والـ compiler. والـ application زي Word وبرامج الصور والفيديو."
    ],
    [
     "<b>Syntax</b> = the rules of the language. <b>Source program</b> = the code you write. High-level instructions = <b>statements</b>.",
     "الـ syntax قواعد اللغة، والـ source program الكود اللي بتكتبه، وتعليمات الـ high-level اسمها statements."
    ],
    [
     "Machine (0s and 1s) and assembly are <b>low level</b>. <b>Assembler</b> translates assembly; <b>compiler or interpreter</b> translates high level.",
     "الـ machine والـ assembly الاتنين low level. الـ assembler للـ assembly، والـ compiler أو الـ interpreter للـ high-level."
    ],
    [
     "<b>7 steps:</b> understand, plan the logic, write, translate, test, put into production, maintain.",
     "السبع خطوات: افهم، خطط، اكتب، ترجم، اختبر، شغّل، صيانة."
    ],
    [
     "Syntax error: found by the translator in step 4. Logic error: runs with a wrong result, found by testing in step 5, so it is <b>harder</b> to find ‡.",
     "الـ syntax error المترجم بيمسكه في خطوة 4. الـ logic error بيشتغل وناتجه غلط وبتمسكه بالتجربة في خطوة 5، فهو <b>أصعب</b> ‡."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Flowcharts",
   "ar_h": "الـ flowcharts",
   "pts": [
    [
     "<b>Flowchart</b> = graphical representation of an algorithm using symbols, shapes and arrows.",
     "الـ flowchart رسم للـ algorithm بأشكال ورموز وأسهم."
    ],
    [
     "Oval: start/stop. Parallelogram: input/output. Rectangle: processing. Diamond: decision (two exits). Circle: connector. Arrow: flow line.",
     "الـ oval بداية ونهاية، والـ parallelogram إدخال وإخراج، والـ rectangle حساب، والـ diamond سؤال بمخرجين، والدايرة توصيل، والسهم اتجاه."
    ],
    [
     "Three structures: <b>sequence</b> (step by step), <b>selection</b> (branches), <b>repetition</b> (until the exit condition).",
     "تلات أشكال: خطوات ورا بعض، أو اختيار بين طرق، أو تكرار لحد شرط الخروج."
    ],
    [
     "While: test first, 0 or more runs. Do while: test last, 1 or more runs. For: initialization, test, body, update, back to test.",
     "الـ while بتسأل الأول وممكن ماتلفّش. الـ do while بتسأل في الآخر وبتلف مرة على الأقل. الـ for بترجع بعد الـ update للـ test."
    ],
    [
     "<b>Method:</b> underline in, out and rule; choose the structure; set counters to 0 before the loop; draw top to bottom; label Yes and No; trace normal, boundary and invalid values.",
     "<b>الطريقة:</b> حدد الداخل والطالع والقاعدة، اختار الشكل، صفّر العدّادات قبل الـ loop، ارسم من فوق لتحت، اكتب Yes و No، وجرّب قيمة عادية وعلى الحد وغلط."
    ],
    [
     "<b>Worked example:</b> total seconds = hours*3600 + minutes*60 + seconds. For 1, 2, 3: 3600 + 120 + 3 = <b>3723</b>.",
     "مثال محلول: ساعة ودقيقتين و 3 ثواني بالثواني:<span class=\"ltr\">3600 + 120 + 3 = 3723</span>"
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Pseudocode",
   "ar_h": "الـ pseudocode",
   "pts": [
    [
     "<b>Pseudocode</b> = English-like plan of the logical steps. Pseudo = false. No syntax, so it cannot be compiled or interpreted.",
     "الـ pseudocode خطة شبه الإنجليزي، ومعناها كود كدّاب: مالهاش syntax ومايتعملهاش compile."
    ],
    [
     "<b>3 guidelines:</b> no language specific commands, one task per line, capitalize keywords.",
     "تلات قواعد: مفيش أوامر لغة معينة، وسطر لكل مهمة، والـ keywords capital."
    ],
    [
     "Keywords: READ/OBTAIN/GET, PRINT/DISPLAY/SHOW, COMPUTE/CALCULATE/DETERMINE, SET/INIT, INCREMENT.",
     "الكلمات بالترتيب (إدخال ثم إخراج ثم حساب ثم بداية ثم زيادة واحد):<span class=\"ltr\">READ, OBTAIN, GET</span><span class=\"ltr\">PRINT, DISPLAY, SHOW</span><span class=\"ltr\">COMPUTE, CALCULATE, DETERMINE</span><span class=\"ltr\">SET, INIT</span><span class=\"ltr\">INCREMENT</span>"
    ],
    [
     "<b>IF</b> ... THEN ... ELSE ... ENDIF: two alternatives, ELSE optional. <b>CASE</b> ... OF ... OTHERS ... ENDCASE: many exclusive values, OTHERS optional.",
     "الـ IF بين طريقين والـ ELSE اختياري. الـ CASE لقيم كتير محددة والـ OTHERS اختياري."
    ],
    [
     "<b>WHILE</b> repeats while true (test on top). <b>REPEAT-UNTIL</b> stops when true (test at the bottom). <b>FOR</b> = counting loop.",
     "الـ WHILE بتكرر طول ما الشرط true، والـ REPEAT بتقف لما يبقى true، والـ FOR للعدد المعروف."
    ],
    [
     "<b>Worked example:</b> validation, then decision:<pre>INPUT Height\nWHILE Height &lt;= 0 DO\n  OUTPUT \"Invalid Height.\"\n  INPUT Height\nENDWHILE\nIF Height &gt;= 175 THEN\n  OUTPUT \"Tall\"\nELSE\n  OUTPUT \"Short\"\nENDIF</pre>Inputs 0 then 175: one invalid message, then Tall.",
     "مثال محلول: الأول تأكد إن القيمة صح وبعدها قرر:<pre>INPUT Height\nWHILE Height &lt;= 0 DO\n  OUTPUT \"Invalid Height.\"\n  INPUT Height\nENDWHILE\nIF Height &gt;= 175 THEN\n  OUTPUT \"Tall\"\nELSE\n  OUTPUT \"Short\"\nENDIF</pre>لو دخّلت 0 وبعدها 175: رسالة غلط مرة واحدة وبعدها Tall."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "True/False: \"Logic errors are easier to find than syntax errors.\" <b>False</b> (Exam 2024/25, Exam 2025/26).",
     "صح وغلط: الـ logic errors أسهل من الـ syntax errors؟ الإجابة <b>False</b>، جت في 2024/25 و 2025/26."
    ],
    [
     "True/False: a flow chart shows the steps representing an algorithm using various shapes of boxes. <b>True</b> (Exam 2022/23 first term, Exam 2023/24).",
     "صح وغلط: الـ flowchart بيوضح خطوات الـ algorithm بأشكال مختلفة؟ الإجابة <b>True</b>، جت في 2022/23 (الترم الأول) و 2023/24."
    ],
    [
     "Every midterm Question 1 is \"design a flowchart, then write the C++ program\", 10 of 20 marks: day name (2023/24 A), course name (2023/24 B), salary status (2022/23 B).",
     "سؤال 1 في كل midterm: ارسم flowchart واكتب برنامج <bdi dir=\"ltr\">C++</bdi>، بـ 10 من 20. جه: اسم اليوم (2023/24 نموذج A)، واسم المادة (نموذج B)، وحالة المرتب (2022/23 نموذج B)."
    ],
    [
     "The passenger survey of this lecture came as Question 1 of an undated midterm (set 2); set 1 asked for a loop over 50 numbers.",
     "مثال استبيان الركاب بتاع المحاضرة دي جه بنفسه سؤال أول في midterm مش مكتوب سنته (set 2)، و set 1 كان loop على 50 رقم."
    ],
    [
     "So practise drawing: a chain of diamonds for \"according to the table\", and a loop with counters for \"ends the process\".",
     "يبقى اتدرّب على رسمتين: سلسلة diamonds لأسئلة الجدول، و loop بعدّادات لأسئلة \"لحد ما يدخل قيمة معينة\"."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Program structure and comments",
   "ar_h": "شكل البرنامج والـ comments",
   "pts": [
    [
     "Order: <code>#include &lt;iostream&gt;</code>, <code>using namespace std;</code>, <code>int main()</code>, { statements }, <code>return 0;</code>. Every statement ends with a semicolon; #include does not.",
     "الترتيب ثابت: include وبعدها namespace وبعدها main وبعدها القوسين وفي الآخر <code>return 0;</code>. كل statement بـ semicolon إلا سطر include."
    ],
    [
     "A program must have a main function; execution begins there. return 0 means it terminated successfully.",
     "لازم function اسمها main لأن التنفيذ بيبدأ منها، و<code>return 0</code> يعني خلص بنجاح."
    ],
    [
     "Single line comment: <code>//</code>. Block comment for multiple lines: <code>/* ... */</code>. Always neglected by the compiler, written anywhere, any number of times, no effect on the executable size.",
     "تعليق السطر الواحد <code>//</code> وتعليق السطور الكتير <code>/* */</code>. الـ compiler بيتجاهلهم، وينفعوا في أي مكان، ومش بيكبّروا الـ executable."
    ],
    [
     "Example: <code>// cout &lt;&lt; 5;</code> prints nothing.",
     "مثال: <code>// cout &lt;&lt; 5;</code> مش بيطبع حاجة خالص."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Variables and constants",
   "ar_h": "الـ variables والـ constants",
   "pts": [
    [
     "Variable: a name given to a memory location whose contents can be changed during program execution. It holds one value at a time.",
     "المتغير اسم لمكان في الـ memory محتواه بيتغير، وبيشيل قيمة واحدة في المرة."
    ],
    [
     "Names: letters, digits, underscore only; begin with a letter or underscore; no spaces, no special characters, no reserved words; case sensitive.",
     "الاسم حروف وأرقام و underscore بس، ويبدأ بحرف أو underscore، من غير مسافات ورموز وكلمات محجوزة، والحرف الكبير غير الصغير."
    ],
    [
     "Valid: <code>A_3</code>, <code>w234</code>. Not valid: <code>10rate</code>, <code>W#d</code>, <code>Modern-Acadmy</code>, <code>int</code>.",
     "أسماء صح زي <code>A_3</code> و<code>w234</code>. وأسماء غلط زي <code>‎10rate</code> و<code>W#d</code> و<code>int</code>."
    ],
    [
     "Not initialized = garbage value. Commas between names: <code>int a, b;</code> not <code>int a; b;</code>",
     "من غير قيمة يبقى جواه garbage. وبين الأسماء comma: <code>int a, b;</code> مش <code>int a; b;</code>"
    ],
    [
     "Global: outside all functions. Local: inside a function or a block.",
     "الـ global بره كل الـ functions، والـ local جوه function أو block."
    ],
    [
     "Constant: <code>const int x = 7;</code> The value is given in the declaration and never changed. <code>const int x; x = 7;</code> has two errors.",
     "الثابت بياخد قيمته في الإعلان: <code>const int x = 7;</code>. أما <code>const int x; x = 7;</code> ففيها غلطتين."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Data types",
   "ar_h": "أنواع البيانات",
   "pts": [
    [
     "<code>int</code> whole numbers, <code>float</code> about 7 digits, <code>double</code> about 15 digits, <code>char</code> one character in single quotes, <code>string</code> text in double quotes, <code>bool</code> 1 (true) or 0 (false).",
     "الـ int أرقام صحيحة، والـ float حوالي 7 أرقام، والـ double حوالي 15، والـ char حرف بين single quotes، والـ string نص بين double quotes، والـ bool قيمتين بس."
    ],
    [
     "Signed int: -2147483648 to 2147483647. Unsigned: 0 to 4294967295.",
     "مدى الـ signed int:<span class=\"ltr\">-2147483648 to 2147483647</span>والـ unsigned:<span class=\"ltr\">0 to 4294967295</span>"
    ],
    [
     "19.54 needs float or double, never int. There is no type called real. The types do not take the same storage.",
     "رقم زي 19.54 عايز float أو double. مفيش نوع اسمه real في <bdi dir=\"ltr\">C++</bdi>، والأنواع مش بتاخد نفس المساحة."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Output, input and escape sequences",
   "ar_h": "الطباعة والإدخال والـ escape sequences",
   "pts": [
    [
     "<code>cout &lt;&lt;</code> for output, <code>cin &gt;&gt;</code> for input; both need iostream. <code>cin &lt;&lt; x;</code> is an error and prints nothing.",
     "الطباعة <code>cout &lt;&lt;</code> والإدخال <code>cin &gt;&gt;</code> والاتنين محتاجين iostream. وسطر <code>cin &lt;&lt; x;</code> غلط ومش بيطبع حاجة."
    ],
    [
     "Text in quotes prints as it is, a name without quotes prints its value: y = 10, <code>cout &lt;&lt; \"y = \" &lt;&lt; y;</code> prints y = 10.",
     "النص بين quotes بيتطبع زي ما هو، والاسم من غيرها بتتطبع قيمته. لو y بـ 10 فسطر <code>cout &lt;&lt; \"y = \" &lt;&lt; y;</code> بيطبع <code>y = 10</code>."
    ],
    [
     "<code>\\n</code> new line, <code>\\t</code> tab (moves the cursor by a number of spaces), <code>\\b</code> backspace, <code>\\\\</code> backslash, <code>\\'</code> <code>\\\"</code> <code>\\?</code> the character itself.",
     "أهمهم <code>\\n</code> سطر جديد، و<code>\\t</code> مسافة tab، و<code>\\b</code> رجوع خانة، و<code>\\\\</code> بتطبع backslash."
    ],
    [
     "Trap: <code>\"one\\two\"</code> prints one, a tab, then wo, because <code>\\t</code> takes the t.",
     "الفخ المشهور: <code>\"one\\two\"</code> بيطبع one وبعدها tab وبعدها wo، لأن حرف t دخل في الـ escape."
    ],
    [
     "<code>getline(cin, s);</code> reads a full line including spaces; <code>cin &gt;&gt; s;</code> reads one word.",
     "سطر كامل بالمسافات بـ <code>getline(cin, s);</code>، وكلمة واحدة بـ <code>cin &gt;&gt; s;</code>."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Programs to know by heart",
   "ar_h": "برامج لازم تعرف تكتبها",
   "pts": [
    [
     "Percentage: float variables, <code>percentage = mark/fullexam * 100;</code> 45 of 60 gives 75. Never write 100%.",
     "النسبة المئوية بمتغيرات float: 45 من 60 يطلع 75، واوعى تكتب علامة % في الكود."
    ],
    [
     "Areas: length*length and length*width. 5 and 3 give 25 and 15.",
     "المساحات: الطول في نفسه، والطول في العرض. الرقمين 5 و3 يطلعوا 25 و15."
    ],
    [
     "Square root: <code>#include &lt;math.h&gt;</code> (or cmath) and <code>sqrt(number)</code>. 1296 gives 36.",
     "الجذر التربيعي بـ <code>sqrt(number)</code> ومعاه <code>#include &lt;math.h&gt;</code>. رقم 1296 يطلع 36."
    ],
    [
     "Total seconds: hours*3600 + mins*60 + seconds. 2, 15, 30 gives 8130.",
     "إجمالي الثواني: الساعات في 3600 والدقايق في 60 وزود الثواني. لو 2 و15 و30 يطلع 8130."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Comments: anywhere and any number of times (Exam 2024/25); // for multiple lines? False (Exam 2023/24); which form is a comment (Exam 2021/22, Exam 2022/23 second term); a commented cout prints nothing (Midterm 2023/24 A and B, both undated midterms).",
     "الـ comments بتيجي كتير: مكانها وعددها (2024/25)، وهل // لكذا سطر؟ لأ (2023/24)، وشكلها (2021/22 و2022/23)، وسطر cout عليه comment بيطبع nothing (الميدتيرمات)."
    ],
    [
     "\"Comments are statements in C++\" (Exam 2022/23 first term): the slide says \"non executable statement\" and the lecture notes book writes \"comment statements\", so our answer is <b>True</b>. A typed answer key of that paper prints <b>False</b>. If the sentence comes again, ask the doctors which one they mark.",
     "جملة «الـ comments تعتبر statements» (فاينال 2022/23 الترم الأول): السلايد مسميها non executable statement والمذكرة كاتبة comment statements، فإجابتنا <b>True</b>. بس فيه إجابة نموذجية مكتوبة للورقة دي بتقول <b>False</b>، فاسأل الدكاترة بيعتمدوا أنهي واحدة."
    ],
    [
     "Names: a correct variable name, first character, spaces and special characters, case sensitive (Exam 2024/25, 2023/24, 2022/23 both terms, 2021/22).",
     "أسماء المتغيرات: أنهي اسم صح، وأول حرف، والرموز، والـ case sensitive (كل الفاينالات من 2021/22 لحد 2024/25)."
    ],
    [
     "Types: bool has two values (Exam 2023/24, 2022/23 first term, 2021/22); same storage? False (Exam 2022/23 second term, 2021/22); 19.54 (Exam 2024/25); real is not a type (Exam 2020/21).",
     "أنواع البيانات: الـ bool قيمتين (2023/24 و2022/23 و2021/22)، ونفس المساحة؟ لأ (2022/23 و2021/22)، ورقم 19.54 (2024/25)، و real مش نوع (2020/21)."
    ],
    [
     "Escapes: \\n (Exam 2023/24, 2022/23 first term), \\t (Exam 2024/25), <code>\" one\\two\\three\"</code> (Midterm 2023/24 A and B).",
     "الـ escapes: سطر جديد (2023/24 و2022/23)، والـ tab (2024/25)، وفخ <code>\" one\\two\\three\"</code> (ميدتيرم 2023/24)."
    ],
    [
     "Input / output: correct cout line (Exam 2022/23 both terms), &gt;&gt; for output? False (Exam 2022/23 second term), iostream needed (Exam 2020/21), getline (Exam 2025/26), <code>cin &lt;&lt; x &lt;&lt; y;</code> (undated midterms).",
     "الإدخال والإخراج: سطر cout الصحيح (2022/23)، و iostream (2020/21)، و getline (2025/26)، و<code>cin &lt;&lt; x &lt;&lt; y;</code> (الميدتيرمات اللي من غير تاريخ)."
    ],
    [
     "Find the errors: a const without a value and a missing semicolon (Exam 2020/21); wrong arrow with cout and a semicolon after #include (Exam 2025/26); missing semicolon after namespace std (Exam 2021/22).",
     "اكتشاف الأخطاء: الـ const من غير قيمة (2020/21)، والسهم الغلط مع cout والـ semicolon بعد include (2025/26)، والـ semicolon الناقصة بعد std (2021/22)."
    ],
    [
     "More one-mark lines: a program must have a main function, True (Exam 2022/23 second term); a variable's contents can't be changed, False (Exam 2023/24); a variable stores only one value at a time, True (Exam 2024/25); the computer carries out what follows //, False (Exam 2021/22); a code line ends with a semicolon, and <code>int A; b;</code> needs a comma (Exam 2020/21).",
     "جمل تانية بدرجة واحدة: البرنامج لازم فيه main صح (2022/23 الترم التاني)، ومحتوى المتغير ماينفعش يتغير غلط (2023/24)، والمتغير بيشيل قيمة واحدة في المرة صح (2024/25)، والكمبيوتر بينفذ اللي بعد <code>//</code> غلط (2021/22)، والسطر بينتهي بـ semicolon، وسطر <code>int A; b;</code> محتاج comma (2020/21)."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Assignment and arithmetic",
   "ar_h": "الـ assignment والعمليات الحسابية",
   "pts": [
    [
     "<b>=</b> assigns the right value (rvalue) to the variable at the left (lvalue). The lvalue <b>has to be a variable</b>.",
     "علامة <code>=</code> بتحط قيمة اليمين (rvalue) في الـ variable اللي على الشمال (lvalue)، و<b>لازم الشمال يكون variable</b>."
    ],
    [
     "<code>a = 2+(b=5);</code> gives b = 5, a = 7. <code>a = b = c = 5;</code> makes all three 5.",
     "السطر الأول تحت بيخلي b بـ 5 و a بـ 7، والتاني بيخلي التلاتة بـ 5:<pre>a = 2+(b=5);\na = b = c = 5;</pre>"
    ],
    [
     "Five arithmetic operators: + - * / % . <b>int / int = int</b>, the fraction is cut: 17/5 = 3. <b>%</b> is the remainder: 17%5 = 2, integers only.",
     "العمليات خمسة. القسمة بين int و int <b>بتشيل الكسر</b>، وعلامة % بتجيب الباقي وللـ integers بس:<pre>17/5 = 3\n17%5 = 2</pre>"
    ],
    [
     "<code>float a = 31/3;</code> stores <b>10</b>, not 10.3 as the slide writes. Use 31.0/3 for the fraction ‡",
     "السطر ده بيخزن <b>10</b> مش 10.3 زي السلايد، ولو عايز الكسر اكتب 31.0 ‡<pre>float a = 31/3;</pre>"
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Precedence and compound assignment",
   "ar_h": "الأولوية والـ compound assignment",
   "pts": [
    [
     "Order: <b>( )</b> innermost first, then <b>* / %</b>, then <b>+ -</b>. Same level: <b>left to right</b>. The assignment is last.",
     "الترتيب: الأقواس من جوه لبره، وبعدها الضرب والقسمة والباقي، وبعدهم الجمع والطرح. نفس المستوى <b>من الشمال لليمين</b>، والتخزين آخر حاجة."
    ],
    [
     "Worked example: 6 + 8 / 4 * 3 - 1 = 6 + 2 * 3 - 1 = 6 + 6 - 1 = <b>11</b>.",
     "مثال محلول:<pre>6 + 8 / 4 * 3 - 1\n6 + 2 * 3 - 1\n6 + 6 - 1\n11</pre>"
    ],
    [
     "Average: <code>(g1 + g2 + g3) / 3.0</code>. Without the parentheses only g3 is divided.",
     "المتوسط لازم قوسين حوالين الجمع، من غيرهم آخر رقم بس بيتقسم:<pre>(g1 + g2 + g3) / 3.0</pre>"
    ],
    [
     "<b>+= -= *= /= %=</b>: <code>x += 10;</code> means <code>x = x + 10;</code>. Example: x = 10; x += 5 (15); x /= 4 (3); x %= 2 (<b>1</b>).",
     "الـ compound assignment بيعمل العملية على القيمة الحالية. مثال بالتتبع:<pre>x = 10;\nx += 5;   // 15\nx /= 4;   // 3\nx %= 2;   // 1</pre>"
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Increment and decrement",
   "ar_h": "الزيادة والنقصان",
   "pts": [
    [
     "++ increases and -- decreases <b>by one</b>. <code>C++;</code> <code>C+=1;</code> <code>C=C+1;</code> are equivalent.",
     "علامة ++ بتزود <b>واحد</b> وعلامة -- بتنقص <b>واحد</b>. التلات سطور دول زي بعض:<pre>C++;\nC += 1;\nC = C + 1;</pre>"
    ],
    [
     "<b>Prefix</b>: change first, then use. a = 13; c = --a; gives c = 12, a = 12. c = ++a/2 with a = 13 gives 14/2 = 7.",
     "الـ <b>prefix</b> غيّر الأول وبعدين استخدم. كل سطر بيبدأ و a بـ 13:<pre>c = --a;    // c=12, a=12\nc = ++a/2;  // c=7,  a=14</pre>"
    ],
    [
     "<b>Postfix</b>: use the old value, then change. a = 13; c = a--; gives c = 13, a = 12.",
     "الـ <b>postfix</b> استخدم القديمة وبعدين غيّر. لو a بـ 13:<pre>c = a--;    // c=13, a=12</pre>"
    ],
    [
     "x = 8; <code>cout &lt;&lt; x++ &lt;&lt; --x;</code> prints <b>88</b>: 8, then up to 9, back to 8. There is no space between them. (Order guaranteed only since C++17 ‡)",
     "لو x بـ 8 السطر ده بيطبع <b>88</b> لازقين: طبع 8، زادت لـ 9، رجعت 8 واتطبعت:<pre>cout &lt;&lt; x++ &lt;&lt; --x;</pre>"
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Comparison, logical and conditional operators",
   "ar_h": "المقارنة والـ logical والـ conditional",
   "pts": [
    [
     "Relational: &gt; &lt; &gt;= &lt;= . Equality: == != . The result is Boolean: true (printed 1) or false (printed 0 ‡).",
     "علامات المقارنة أربعة، والمساواة اتنين. النتيجة true بتتطبع 1 أو false بتتطبع 0 ‡<pre>&gt;  &lt;  &gt;=  &lt;=\n==  !=</pre>"
    ],
    [
     "<b>= is not ==</b>. <code>if (payCode = 4)</code> stores 4 and is always true, because 4 is nonzero.",
     "العلامة الواحدة <b>مش</b> زي الاتنين. السطر ده بيخزن 4 وبيبقى دايمًا true لأن 4 مش صفر:<pre>if (payCode = 4)</pre>"
    ],
    [
     "<b>&amp;&amp;</b> true only if both are true. <b>||</b> false only if both are false. <b>!</b> reverses.",
     "الـ <b>AND</b> صح لو الاتنين صح بس. الـ <b>OR</b> غلط لو الاتنين غلط بس. الـ <b>NOT</b> بتعكس."
    ],
    [
     "<b>condition ? result1 : result2</b>. m = 20; <code>cout &lt;&lt; (m&gt;20 ? m+5 : m-25);</code> 20 &gt; 20 is false, so it prints 20 - 25 = <b>-5</b>.",
     "الـ conditional operator: لو الشرط صح خد الأولى، لو غلط خد التانية. مثال و m بـ 20، الشرط غلط لأنهم متساويين فالناتج <bdi dir=\"ltr\">-5</bdi>:<pre>cout &lt;&lt; (m&gt;20 ? m+5 : m-25);</pre>"
    ]
   ]
  },
  {
   "lec": 3,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>c = --a, ++a or a++</b> as an MCQ in all 7 finals: with --a in 2024/25, 2023/24 and both 2022/23 papers, ++a/2 in 2025/26, a++ in 2021/22, ++a in 2020/21.",
     "سؤال <b>قيمة c</b> مع الـ prefix أو الـ postfix جه MCQ في السبع finals كلهم. النقصان جه في 2024/25 و 2023/24 والورقتين بتوع 2022/23، والباقي زيادة."
    ],
    [
     "<b>Conditional operator inside cout</b>: every midterm and Exam 2025/26. Check the case of two equal numbers.",
     "الـ <b>conditional operator جوه cout</b> جه في كل الـ midterms وفي Exam 2025/26. ركز في حالة التساوي."
    ],
    [
     "<b><code>cout &lt;&lt; x++ &lt;&lt; --x;</code></b>: every midterm. The answer is the same number printed twice, with no space.",
     "السطر ده جه في كل الـ midterms، والإجابة نفس الرقم مرتين لازقين:<pre>cout &lt;&lt; x++ &lt;&lt; --x;</pre>"
    ],
    [
     "<b>Precedence</b> True/False and MCQ: same level goes left to right (Exam 2024/25), addition is not always before subtraction (Exam 2021/22), ( ) is the highest (Exam 2022/23 second term).",
     "أسئلة <b>الأولوية</b>: نفس المستوى من الشمال لليمين (Exam 2024/25)، والجمع مش دايمًا قبل الطرح (Exam 2021/22)، والأقواس أعلى حاجة (Exam 2022/23 الترم التاني)."
    ],
    [
     "<b>Compound assignment and adding 1</b>: a+=10 (Exam 2024/25), x=x+1 (Exam 2023/24 and 2022/23 first term), x += then x -= traced (Exam 2020/21).",
     "الـ <b>compound assignment</b> وزيادة 1: جم في Exam 2024/25 و 2023/24 و 2022/23 الترم الأول، وتتبع بالأرقام في Exam 2020/21."
    ],
    [
     "<b>Names of the operators</b>: &amp;&amp; and || are logical operators, ++ is the increment operator (Exam 2021/22), &amp;&amp; is AND (Exam 2020/21), -- decrements by one, not two (Exam 2024/25).",
     "<b>أسماء العلامات</b>: الـ AND والـ OR اسمهم logical operators، وعلامة ++ اسمها increment (Exam 2021/22)، وعلامة -- بتنقص واحد مش اتنين (Exam 2024/25)."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "if and if…else",
   "ar_h": "الـ if والـ if…else",
   "pts": [
    [
     "<b>if</b> = single-selection: performs the action if the condition is true, skips it if false. <b>else is optional.</b>",
     "الـ if لوحدها: تنفذ أو تفوّت، والـ else مش إجبارية."
    ],
    [
     "<b>if…else</b> = double-selection: exactly one of the two parts runs.",
     "الـ if…else لازم جزء واحد بالظبط يتنفذ."
    ],
    [
     "More than one statement needs <code>{ }</code>. Without them only the first statement belongs to the if.",
     "أكتر من أمر يبقى لازم أقواس، وإلا أول أمر بس هو اللي تبع الـ if."
    ],
    [
     "Conditional operator: <code>cout &lt;&lt; (grade &gt;= 60 ? \"Passed\" : \"Failed\");</code> does the same as if…else.",
     "الـ conditional operator بديل مختصر لـ if…else: قيمة الـ true قبل النقطتين والـ false بعدها."
    ],
    [
     "Flowchart: diamond with True and False arrows. In if the False arrow goes to the statement below; in if…else it goes to the body of else.",
     "الشرط في معين. سهم الـ False في if بيعدّي، وفي if…else بيروح لجسم الـ else."
    ],
    [
     "<b>Even or odd:</b> <code>if (n % 2 == 0)</code> Even, else Odd. Example: <code>7 % 2 = 1</code>, so 7 is odd.",
     "الزوجي والفردي: باقي القسمة على 2 لو صفر زوجي. مثال: 7 باقيها 1 يبقى فردي."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "else if chains",
   "ar_h": "سلسلة else if",
   "pts": [
    [
     "Conditions are tested from top to bottom; the <b>first true one</b> runs and the rest are skipped; <b>else</b> runs if all are false.",
     "من فوق لتحت، أول شرط صح بينفذ والباقي بيتساب، والـ else لو كله غلط."
    ],
    [
     "Ranges: start with the <b>highest limit</b>: <code>&gt;= 90</code>, then <code>&gt;= 80</code>, then <code>&gt;= 70</code>. Example: 89 fails the first test and gives B.",
     "في المدى ابدأ بالأكبر. مثال: 89 مش محققة أول شرط فتاخد B."
    ],
    [
     "Check the input first: <code>if (d &gt;= 0 &amp;&amp; d &lt;= 100)</code>, with an error message in the else.",
     "اتأكد من المدى الأول وحط رسالة الغلط في الـ else."
    ],
    [
     "An else belongs to the nearest if before it that has no else. ‡",
     "الـ else دايمًا تبع أقرب if قبلها ملهاش else."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "switch",
   "ar_h": "الـ switch",
   "pts": [
    [
     "<b>switch</b> = multiple-selection: one of many actions, depending on the value of an <b>integer expression</b> (<code>int</code> or <code>char</code>).",
     "الـ switch بتختار من كتير حسب قيمة <code>int</code> أو <code>char</code>، والـ float مينفعش."
    ],
    [
     "The <b>controlling expression</b> is compared with each case label. A label is a <b>constant</b>, not a range.",
     "اللي بين القوسين بيتقارن بكل case، والـ case قيمة ثابتة مش مدى."
    ],
    [
     "<b>break</b> ends the switch. Without it, all cases after the matching one run too.",
     "الـ break بتخرج، ومن غيرها بيكمل على كل اللي تحت."
    ],
    [
     "<b>default</b> runs if nothing matches. A case needs no braces for several statements.",
     "الـ default لو مفيش تطابق، والـ case مش محتاجة أقواس."
    ],
    [
     "Same action for several values: <code>case 4: case 6: case 9: case 11:</code>",
     "كذا قيمة لنفس الـ action؟ اكتب الـ cases ورا بعض من غير break بينهم."
    ],
    [
     "Range trick: <code>temp = degree / 10;</code>. Example: 85 gives 8, so case 8 prints B.",
     "حيلة المدى: اقسم على 10 قسمة صحيحة. مثال: 85 بتدي 8 يعني B."
    ],
    [
     "Pseudocode: <code>CASE x OF ... OTHERS: ... ENDCASE</code>",
     "الـ pseudocode بتاعها بكلمات CASE و OF و OTHERS و ENDCASE."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Traps in code reading",
   "ar_h": "الفخاخ في قراية الكود",
   "pts": [
    [
     "<code>if (x = 0)</code> stores 0 and is false; <code>if (x = 5)</code> stores 5 and is true. Compare with <code>==</code>.",
     "علامة يساوي الواحدة بتخزن مش بتقارن: الصفر بيبقى False وأي رقم تاني True."
    ],
    [
     "<code>if (x &gt; 5);</code> the semicolon ends the if, so the next statement always runs. ‡",
     "الـ semicolon بعد الشرط بتقفل الـ if، واللي بعدها بيتنفذ دايمًا."
    ],
    [
     "<code>=&gt;</code>, <code>&gt; =</code>, <code>Else</code>, <code>case 1;</code> and <code>else (x &lt; 0)</code> are compile errors.",
     "دول كلهم غلط compile، فتّش عليهم في سؤال طلّع الأخطاء."
    ],
    [
     "<code>case '+'</code> uses single quotes, because the variable is a char.",
     "الـ char دايمًا بين single quotes، زي <code>'+'</code>."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Flowchart and program (10 marks), midterm Question 1:</b> day name from 1 to 7 with an error message (Midterm 2023/24, Form A); course name from 1 to 4 (Midterm 2023/24, Form B).",
     "سؤال الميدتيرم الأول بـ 10 درجات: اسم اليوم من رقمه، أو اسم المادة من رقمها. الاتنين switch ومعاهم flowchart."
    ],
    [
     "<b>Salary status:</b> average of 3 months, more than 10000 Rich, 2000 to 10000 Moderate, less than 2000 Poor (Midterm 2022/23, Form B). It is a range, so use else if, and <code>float</code> for the average.",
     "حالة المرتب: احسب متوسط 3 شهور وبعدين else if لأنه مدى، وخلي المتوسط <code>float</code>."
    ],
    [
     "<b>Even or odd program</b> (Exam 2020/21, 5 marks); the same test is used inside bigger programs in later finals.",
     "برنامج الزوجي والفردي جه لوحده بـ 5 درجات، وبيجي كمان جوه برامج أكبر."
    ],
    [
     "<b>True or False:</b> \"Every if statement must have a corresponding else\" is False (Exam 2020/21). \"The conditional operator ?: can be used as an alternative to if-else\" is True (Exam 2025/26).",
     "صح وغلط: إن كل if لازم ليها else دي غلط، وإن الـ conditional operator بديل لـ if-else دي صح."
    ],
    [
     "Read which day is number 1: the exam said Day1 = Sunday, while the lab's example starts with Monday.",
     "اقرا السؤال كويس: الامتحان بدأ الأسبوع بـ Sunday، ومثال المعمل بدأه بـ Monday."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "The three loops",
   "ar_h": "التلات أنواع",
   "pts": [
    [
     "<b>for</b>: number of iterations known. <b>while</b>: number not known. <b>do…while</b>: the body must run at least once.",
     "الـ for لما العدد معروف، والـ while لما مش معروف، والـ do…while لما الجسم لازم يتنفذ مرة على الأقل."
    ],
    [
     "<b>while</b> = pre tested / entry control: zero or more times. <b>do…while</b> = post tested / exit control: at least once.",
     "الـ while شرطها في الأول وممكن متتنفذش خالص، والـ do…while شرطها في الآخر وبتتنفذ مرة على الأقل."
    ],
    [
     "A loop repeats <b>while its condition is true</b>. Loops repeat; making a choice is the job of if and switch.",
     "الـ loop بتكرر طول ما الشرط true. الاختيار بين حاجات شغل الـ if والـ switch مش الـ loops."
    ],
    [
     "<code>for (initialization; condition; increase)</code>: two semicolons. <code>do { } while (condition);</code>: semicolon at the end.",
     "الـ for جوه قوسها 2 semicolon، والـ do…while آخرها semicolon إجبارية."
    ],
    [
     "Order in for: initialization (once) → condition → body → increase → condition again.",
     "ترتيب الـ for: البداية مرة واحدة، وبعدها الشرط، وبعده الجسم، وبعده الزيادة، ونرجع للشرط."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Counting and tracing",
   "ar_h": "العد والتتبع",
   "pts": [
    [
     "<code>i = 0; i &lt; n</code> and <code>i = 1; i &lt;= n</code> run n times; <code>i = 0; i &lt;= n</code> runs n + 1 times.",
     "من 0 وأصغر من n يبقى n مرة، ومن 1 وأصغر من أو يساوي n برضه n مرة، ومن 0 مع يساوي بتزيد لفة."
    ],
    [
     "Trace with a table: one row for each check of the condition. Example: s = 0, i = 1, while (i &lt; 20) { s += i; i *= 3; } gives i = 1, 3, 9, 27 and s = 13.",
     "التتبع بجدول، وكل صف مرة شفنا فيها الشرط. في المثال المتغير بياخد 1 و 3 و 9 ويقف عند 27 والمجموع 13."
    ],
    [
     "After the loop the counter holds the first value that made the condition false.",
     "بعد الـ loop العداد بيبقى أول قيمة خلت الشرط false."
    ],
    [
     "Nested loops: the inner loop runs completely for every pass of the outer loop. n rows with 1, 2, … n stars print n(n + 1)/2 stars.",
     "في الـ nested loops اللي جوه بتلف كلها مع كل لفة بره. مثلث 5 صفوف فيه 15 نجمة."
    ],
    [
     "Shapes: triangle <code>star &lt;= row</code>; upside down <code>star &lt;= n + 1 - row</code>.",
     "المثلث العادي شرطه لحد row، والمقلوب لحد <bdi dir=\"ltr\">n + 1 - row</bdi>."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "break and continue",
   "ar_h": "الـ break والـ continue",
   "pts": [
    [
     "<b>break</b> exits the loop (or switch) at once. Printing 1 to 10 with break at 5 gives 1 2 3 4.",
     "الـ break بتخرج من الـ loop على طول، فطباعة 1 لـ 10 مع break عند 5 بتقف عند 4."
    ],
    [
     "<b>continue</b> skips the rest of this iteration only. With continue at 5 the output is 1 2 3 4 6 7 8 9 10.",
     "الـ continue بتنط باقي اللفة دي بس، فبيتطبع كله ما عدا 5."
    ],
    [
     "After continue: for executes the increment then the test; while and do…while go straight to the test.",
     "بعد الـ continue الـ for بتنفذ الزيادة وبعدين الشرط، والـ while والـ do…while بيروحوا للشرط على طول."
    ],
    [
     "In while, put the update before continue, or the loop never ends.",
     "في الـ while حط الزيادة قبل الـ continue وإلا الـ loop مش هتقف."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Program patterns",
   "ar_h": "قوالب البرامج",
   "pts": [
    [
     "Start values: sum = 0, counter = 0, product (factorial) = 1. Example 3! : res = 1, 2, 6.",
     "المجموع والعداد بيبدأوا بـ 0، والضرب بيبدأ بـ 1. مثلًا 3 factorial بيطلع 6."
    ],
    [
     "Digits: n % 10 takes the last digit, n = n / 10 removes it. 125 gives 5 + 2 + 1 = 8.",
     "الأرقام: باقي القسمة على 10 بيجيب آخر رقم، والقسمة بتشيله. مع 125 المجموع 8."
    ],
    [
     "Binary: num % 2, then num = num / 2. The bits print in reverse: 52 prints 001011, the binary is 110100.",
     "الـ binary: باقي القسمة على 2 وبعدين نقسم. البواقي بتطلع بالعكس، فـ 52 بيطبع معكوس 110100."
    ],
    [
     "Stop value: read before the loop and again at the end of the body, <code>while (number != 999)</code>.",
     "رقم الإيقاف: نقرا قبل الـ loop ونقرا تاني في آخر الجسم، فالـ 999 متتحسبش."
    ],
    [
     "Validation: <code>while (mark &lt; 0 || mark &gt; 100)</code> read again. Use ||, not &amp;&amp;.",
     "التحقق: نعيد القراءة طول ما الدرجة أقل من 0 أو أكبر من 100، بعلامة OR مش AND."
    ],
    [
     "Average = sum of the group / count of the same group, after the loop, with a float sum.",
     "المتوسط بعد الـ loop، وبنقسم على عدد نفس المجموعة، والمجموع نوعه float."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Best loop when the number of iterations is known: for (Exam 2025/26 and 2024/25). for syntax and order (Exam 2022/23 Second Term). How many times i = 0; i &lt; 5 runs: 5 (Exam 2025/26).",
     "أنسب loop لما العدد معروف هي for، وجت في 25/26 و 24/25. وجه كمان شكل الـ for وعدد لفاتها."
    ],
    [
     "True/False on \"at least once\": while False, do…while True (Exam 2022/23 both terms, Exam 2020/21).",
     "جملة مرة على الأقل بتتكرر: مع while تبقى False، ومع do…while تبقى True."
    ],
    [
     "True/False: continue terminates the whole program (False), nested loops are allowed (True) (Exam 2025/26); loops make a choice (False) (Exam 2020/21).",
     "جه صح وغلط على إن الـ continue بتقفل البرنامج وده غلط، وإن الـ nested loops مسموحة وده صح."
    ],
    [
     "Programs (10 marks): sum of the digits (Exam 2024/25), numbers from 100 up with 999 to stop (Exam 2022/23 First Term), marks with a count of invalid entries (Exam 2022/23 Second Term).",
     "البرامج: مجموع أرقام العدد، والوقوف عند 999، وعد مرات الإدخال الغلط. كل واحد عليه 10 درجات."
    ],
    [
     "Five errors in a do…while that averages 50 numbers (Exam 2022/23 First Term). Print 5 10 15 20 30 35 40 50 with continue (Exam 2020/21).",
     "جه سؤال 5 أخطاء على do…while بتحسب متوسط 50 رقم، وسؤال طباعة أرقام بالـ continue مع تخطي رقمين."
    ],
    [
     "Midterms: flowchart and program with a loop (average of the positives among 50 numbers; the passenger survey that stops at Z), and the output of break and continue at 5 (undated midterms, sets 1 and 2).",
     "في الـ midterm: برنامج و flowchart فيهم loop، وناتج الـ break والـ continue عند 5."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Array basics",
   "ar_h": "أساسيات الـ array",
   "pts": [
    [
     "<b>Array</b> = fixed-size sequential collection of elements of the <b>same type</b>, in <b>adjacent</b> memory locations.",
     "الـ array عناصر من <b>نفس النوع</b>، حجمها ثابت، وجنب بعض في الـ memory."
    ],
    [
     "The <b>subscript</b> = <b>index</b> = number of elements from the beginning. First = <b>0</b> (zeroth element), last = <b>size - 1</b>.",
     "الـ subscript هو الـ index. أول واحد صفر، وآخر واحد الحجم ناقص واحد."
    ],
    [
     "\"The <b>fourth element</b>\" is <code>a[3]</code>; \"array <b>element 4</b>\" is <code>a[4]</code>, the fifth in order.",
     "كلمة fourth اطرح منها واحد، لكن element 4 خدها زي ما هي."
    ],
    [
     "A subscript is an integer or an integer <b>expression</b>, evaluated first: a = 5, b = 6, so <code>C[a+b]</code> is <code>C[11]</code>.",
     "الـ subscript لو expression بيتحسب الأول وبعدين نروح للمكان."
    ],
    [
     "Advantages: less code, random access, easy to traverse, manipulate and sort. Disadvantage: <b>fixed size</b>.",
     "المميزات خمسة: كود أقل ووصول مباشر وسهولة اللف والتعديل والترتيب. والعيب إن الحجم ثابت."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Declare and initialize",
   "ar_h": "التعريف والقيم الابتدائية",
   "pts": [
    [
     "<code>type arrayName[arraySize];</code> The size is an <b>integer constant greater than zero</b>.",
     "النوع ثم الاسم ثم الحجم بين أقواس مربعة، والحجم رقم صحيح ثابت أكبر من صفر."
    ],
    [
     "<b>Fewer</b> values than the size: the rest are <b>0</b>. <code>int a[4] = {3, 5};</code> gives 3, 5, 0, 0.",
     "لو القيم أقل، الباقي أصفار."
    ],
    [
     "<b>More</b> values than the size: <b>compilation error</b>. <b>No size</b> <code>int a[] = {3, 5, 7};</code>: the compiler counts 3.",
     "لو القيم أكتر يبقى error، ولو الحجم متساب الـ compiler بيعدهم."
    ],
    [
     "All zeros: <code>{0}</code> or <code>{}</code>. But <code>int a[5] = {1};</code> is 1, 0, 0, 0, 0.",
     "التصفير بصفر أو بأقواس فاضية. لكن لو كتبت 1، أول عنصر بس اللي بياخدها."
    ],
    [
     "Memory = <b>declared size × bytes of the type</b>, not the filled elements: <code>int c[10]</code> takes 40 bytes.",
     "المساحة بتتحسب من الحجم المعرّف والنوع، مش من اللي اتملى."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Addresses and sizeof",
   "ar_h": "العناوين والـ sizeof",
   "pts": [
    [
     "<code>&amp;</code> is the <b>address operator</b>: <code>&amp;a[2]</code> is an address, <code>a[2]</code> is a value.",
     "علامة <code>&amp;</code> بتجيب العنوان، ومن غيرها بتاخد القيمة."
    ],
    [
     "The <b>array name</b> alone = address of the <b>first element</b> = <code>&amp;a[0]</code>.",
     "اسم الـ array لوحده هو عنوان أول عنصر."
    ],
    [
     "Number of elements = <code>sizeof(a) / sizeof(a[0])</code>, for example 40 / 4 = 10.",
     "عدد العناصر هو الحجم كله مقسوم على حجم عنصر واحد."
    ],
    [
     "Int addresses grow by 4: if a[0] is at 1000, a[3] is at 1000 + 3 × 4 = 1012.",
     "العناوين بتزيد 4 في الـ int، فالمكان 3 عنوانه 1012 لو البداية 1000."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "The programs to know by heart",
   "ar_h": "البرامج اللي لازم تحفظ شكلها",
   "pts": [
    [
     "<b>Read</b>, then <b>use</b>:<pre>const int SIZE = 5;\nint a[SIZE];\nfor (int i = 0; i &lt; SIZE; i++)\n  cin &gt;&gt; a[i];</pre>",
     "ابدأ كل برنامج كده: حجم ثابت، array، و loop بتقرا من صفر لحد قبل الحجم."
    ],
    [
     "<b>Sum and average</b>: sum = 0 before the loop, <code>sum += a[i];</code> inside, divide after. 7, 5, 6, 12, 35, 27 gives 92 and 15.3333.",
     "المجموع يبدأ من صفر، والقسمة بعد الـ loop، وخلي النوع double عشان الكسر."
    ],
    [
     "<b>Maximum</b>: <code>max = a[0]</code>, loop from 1, <code>if (a[i] &gt; max) max = a[i];</code>. To save the index too, use <b>braces</b>. 5, 7, 9, 12, 20 gives 20 at index 4.",
     "الأكبر يبدأ من أول عنصر مش من صفر. ولو هتحفظ المكان كمان لازم أقواس للـ if."
    ],
    [
     "<b>Names with the highest mark</b>: two parallel arrays, find the maximum, then a second loop prints every name whose mark equals it.",
     "الأسماء والدرجات في 2 arrays بنفس الترتيب. هات الأعلى، ولف تاني اطبع كل اللي زيه."
    ],
    [
     "<b>Count</b>: <code>if (a[i] &gt; 18) count++;</code> <b>Even</b>: <code>a[i] % 2 == 0</code>. \"Older than\" is &gt;, \"or higher\" is &gt;=.",
     "في العد اختبر العنصر مش المكان، وركز هل الحد نفسه محسوب ولا لأ."
    ],
    [
     "<b>Reverse</b>: <code>for (int i = 4; i &gt;= 0; i--) cout &lt;&lt; a[i];</code> With 3, 8, 1, 9, 4 it gives 4, 9, 1, 8, 3.",
     "للطباعة بالعكس ابدأ من آخر مكان وانزل لحد الصفر، والصفر نفسه داخل."
    ],
    [
     "<b>Trace</b>: work from the inside out. list = {2, 1, 2, 1}: <code>list[list[2] + list[3]]</code> = list[2 + 1] = list[3] = 1.",
     "في التتبع احسب اللي جوه الأول، واعمل جدول صغير للمتغيرات."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "\"Array element n\" or \"the nth element\": which subscript? Every final has one, for example array element 6 (Exam 2023/24) and the 4th element (Exam 2024/25).",
     "سؤال الـ subscript موجود في كل فاينال: اقرا الجملة كويس، ترتيب ولا رقم عنصر."
    ],
    [
     "Index of the last data item for 5 or 10 elements (Exams 2021/22 to 2024/25): size - 1, so 4 or 9.",
     "مكان آخر عنصر: الحجم ناقص واحد."
    ],
    [
     "Address operator &amp; (Exams 2021/22 to 2024/25); address of the first element = the array name (Exams 2022/23, 2023/24, 2024/25).",
     "علامة العنوان واسم الـ array كعنوان لأول عنصر بييجوا كتير جدا."
    ],
    [
     "True/False: memory depends on how many elements have data (Exams 2022/23, 2023/24): <b>False</b>, on the declared size. One typed answer key of the 2022/23 paper marks it True; that is against the lecture and against sizeof.",
     "جملة المساحة بتعتمد على اللي اتملى: غلط، بتعتمد على الحجم المعرّف. فيه إجابة مكتوبة لورقة <bdi dir=\"ltr\">2022/23</bdi> معلّماها صح، بس ده عكس المحاضرة وعكس الـ sizeof."
    ],
    [
     "10 to 15 mark programs: names with the highest mark or salary (2023/24, 2022/23), grade of a name (2024/25), even and odd of 100 numbers (2025/26), temperatures of 365 days (2022/23, 2021/22).",
     "برامج الدرجات الكبيرة: صاحب أعلى درجة أو مرتب، والزوجي والفردي، ودرجات حرارة السنة."
    ],
    [
     "Find five errors in an array program that prints the sum and average (Exams 2025/26, 2021/22); output of a loop that passes the end of the array (Exam 2022/23).",
     "فيه كمان سؤال طلّع 5 غلطات في برنامج مجموع ومتوسط، وسؤال ناتج loop بتعدي آخر الـ array."
    ],
    [
     "Sheet 2 on the array fractions came as a full 10-mark question (Exam 2020/21), with a char array ending in \\0 ‡ in the MCQ.",
     "سؤال fractions بتاع Sheet 2 جه زي ما هو تقريبا في فاينال <bdi dir=\"ltr\">2020/21</bdi> بعشر درجات."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "2D arrays: the essentials",
   "ar_h": "أساسيات الـ ‎2D array",
   "pts": [
    [
     "A 2D array is the <b>simplest multidimensional array</b>: a <b>list of 1D arrays</b>, used for tables of rows and columns.",
     "أبسط multidimensional array، وهي list من الـ ‎1D arrays على شكل جدول."
    ],
    [
     "<code>type arrayName[rows][columns];</code> <code>int a[3][4];</code> is 3-by-4 and has 12 elements, all of one type.",
     "الصفوف الأول وبعدها الأعمدة، وعدد العناصر حاصل ضربهم، وكلهم من نفس النوع."
    ],
    [
     "Subscripts start at 0: first <code>a[0][0]</code>, last <code>a[2][3]</code>. <code>a[0][1]</code> is the 2nd element of the 1st row.",
     "العد من صفر، فآخر عنصر رقمه الحجم ناقص واحد في كل بُعد."
    ],
    [
     "<code>a(0, 1)</code> is a syntax error: it tries to call a function a.",
     "الأقواس المدورة والـ comma غلط، لازم قوسين مربعين لكل رقم."
    ],
    [
     "<code>int t[3][3][3];</code> is a 3D array with 27 elements and 3 subscripts.",
     "الـ ‎3D بتضرب 3 أحجام في بعض، فهنا 27 عنصر."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Initialization",
   "ar_h": "الـ initialization",
   "pts": [
    [
     "A 2D array <b>can</b> be initialized in its declaration: <code>int b[2][2] = { {1, 2}, {3, 4} };</code>",
     "ينفع تدي القيم وقت التعريف زي الـ ‎1D بالظبط."
    ],
    [
     "Missing values are 0: { {1}, {3, 4} } gives rows 1 0 and 3 4.",
     "أي خانة ناقصة في الصف بتبقى صفر."
    ],
    [
     "Inner braces are optional; without them values fill <b>row by row</b>.",
     "من غير الأقواس الداخلية القيم بتتوزع صف صف."
    ],
    [
     "More rows or values than the size is a compilation error.",
     "لو القيم أكتر من الحجم البرنامج مش هيعمل compile."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Reading, printing and tracing",
   "ar_h": "القراية والطباعة والتتبع",
   "pts": [
    [
     "Outer loop i &lt; rows, inner loop j &lt; columns. Swapped limits go outside the array.",
     "الـ i للصفوف والـ j للأعمدة، ولو بدلتهم هتخرج برا الـ array."
    ],
    [
     "Table form: <code>\"\\t\"</code> after each element, <code>cout &lt;&lt; endl;</code> after the inner loop.",
     "الـ tab بعد كل عنصر، والسطر الجديد بعد ما الصف يخلص."
    ],
    [
     "Example: with a[i][j] = i + j in a 3 × 3 array the rows are 0 1 2, 1 2 3, 2 3 4.",
     "مثال: كل عنصر مجموع رقمينه، فكل صف بيزيد واحد عن اللي قبله."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Matrix operations",
   "ar_h": "العمليات على المصفوفات",
   "pts": [
    [
     "<b>Add:</b> same size, <code>C[i][j] = A[i][j] + B[i][j];</code>",
     "الجمع لنفس الحجم، وكل عنصر على اللي في نفس مكانه."
    ],
    [
     "<b>Multiply:</b> (n × m)(m × k) = n × k. <code>C[i][j] = 0;</code> then over k: <code>C[i][j] += A[i][k] * B[k][j];</code>",
     "الضرب بـ 3 loops، ولازم تصفّر العنصر قبل الـ loop بتاعة k."
    ],
    [
     "Example: rows {1, 2}, {3, 4} times rows {5, 6}, {7, 8} gives rows 19 22 and 43 50. The first is 1*5 + 2*7 = 19.",
     "مثال: أول عنصر هو الصف الأول في العمود الأول، <bdi dir=\"ltr\">5 + 14 = 19</bdi>."
    ],
    [
     "<b>Sum of all:</b> total = 0, then <code>total = total + X[i][j];</code> in two loops. With 1 to 25 the sum is 325.",
     "مجموع الكل: صفّر الأول وبعدين زود كل عنصر."
    ],
    [
     "<b>Diagonal:</b> add only if <code>i == j</code>, or one loop with <code>X[i][i]</code>. With 1 to 25 in a 5 × 5 array: 65.",
     "القطر: اجمع بس لما رقم الصف يساوي رقم العمود."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Write a program: read a 5 × 5 array and sum its diagonal, 10 marks (Exam 2023/24, also Sheet 5).",
     "برنامج مجموع القطر بـ 10 درجات (Exam 2023/24)، وموجود كمان في الـ sheet."
    ],
    [
     "Output of printing <code>a[i][i]</code> when a[i][j] = i + j in a 5 × 5 array: 02468, 10 marks (Exam 2024/25).",
     "سؤال output على القطر بـ 10 درجات (Exam 2024/25)، والأرقام بتطلع لازقة."
    ],
    [
     "The array called table: declare, count, fill with i + j, print as a table, 10 marks (Exam 2021/22, from Sheet 6).",
     "سؤال الـ table كامل بـ 10 درجات (Exam 2021/22)، وهو نفس سؤال 6 في الـ sheet."
    ],
    [
     "Find the error: too many rows of values and swapped loops (Exam 2020/21).",
     "تصليح أخطاء: صفوف قيم زيادة و loops متبدلة (Exam 2020/21)."
    ],
    [
     "Short questions: value of an element from a flat list (Exam 2020/21); same data type, and what int arr[3][4] means (Exam 2025/26); \"a 2D array cannot be initialized\" is <b>false</b> (Exam 2023/24 and 2022/23).",
     "أسئلة صغيرة: قيمة عنصر، ونوع الداتا الواحد، ومعنى الحجم 3 في 4. وجملة إن الـ ‎2D مابتتعملهاش initialization غلط."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Headers and math functions",
   "ar_h": "الـ headers ودوال الحساب",
   "pts": [
    [
     "<code>&lt;iostream&gt;</code>: cin, cout. <code>&lt;iomanip&gt;</code>: setfill, setw, setprecision (format only). <code>&lt;cmath&gt;</code>: all math functions. <code>&lt;cstdlib&gt;</code>: conversions, memory allocation, random numbers. <code>&lt;ctime&gt;</code>: time and date.",
     "أي دالة حساب يبقى <code>cmath</code>، والتنسيق <code>iomanip</code>، والقراءة والطباعة <code>iostream</code>، والوقت <code>ctime</code>، والأرقام العشوائية <code>cstdlib</code>."
    ],
    [
     "<code>pow(2, 7)</code> = 128, <code>pow(9, .5)</code> = 3, <code>sqrt(9.0)</code> = 3, <code>fabs(-8.76)</code> = 8.76, <code>fmod(2.6, 1.2)</code> = 0.2, <code>log10(100.0)</code> = 2, <code>exp(1.0)</code> = 2.718282.",
     "احفظ الأمثلة دي زي ما هي. و <code>log</code> لوحدها أساسها e، مش 10."
    ],
    [
     "<code>ceil</code> goes up: 9.2 gives 10, -9.8 gives -9. <code>floor</code> goes down: 9.2 gives 9, -9.8 gives -10. sin, cos and tan take <b>radians</b>.",
     "الـ <code>ceil</code> لفوق والـ <code>floor</code> لتحت، حتى مع السالب. والزوايا بالـ radians."
    ],
    [
     "Arguments may be constants, variables or expressions. Example: c = 13, d = 3, f = 4: <code>sqrt(c + d * f)</code> = sqrt(25) = 5.",
     "الـ argument بيتحسب كله الأول وبعدين يدخل الدالة. هنا 25، وجذرها 5."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Prototype, call, definition",
   "ar_h": "الـ prototype والـ call والـ definition",
   "pts": [
    [
     "Prototype: <code>int square(int);</code> (semicolon). Call: <code>square(6)</code>. Definition: <code>int square(int y) { return y * y; }</code> (no semicolon after the header).",
     "التلاتة لازم نفس الاسم بالحرف. الـ semicolon بعد الـ prototype بس، مش بعد header الـ definition."
    ],
    [
     "The prototype gives the <b>name, return type, number, types and order</b> of the parameters. It is unnecessary if the function is defined before the call.",
     "الـ prototype فيه الاسم ونوع الـ return وعدد وأنواع وترتيب الـ parameters. ولو الدالة فوق الاستدعاء مش محتاجه."
    ],
    [
     "Definition = return type + name + parameters (optional) + body. <b>void</b> = no returned value.",
     "التعريف أربع أجزاء، والـ parameters اختيارية، والـ <code>void</code> يعني مفيش قيمة راجعة."
    ],
    [
     "<b>Signature</b> = name + argument types, <b>without</b> the return type. Same signature with different return types in one scope = compilation error.",
     "الـ <b>signature</b> اسم وأنواع بس. ولو اتنين زي بعض فيها واختلفوا في الـ return يبقى error."
    ],
    [
     "Execution starts at <b>main</b>, jumps to the function at the call, then returns to the code after the call. A function may call another one, but not contain its definition ‡.",
     "التنفيذ بيبدأ من <code>main</code>، ويروح للدالة ويرجع. وينفع دالة تنادي دالة، بس مينفعش تتعرف جواها ‡."
    ],
    [
     "Every parameter has its own type: <code>(double x, double y)</code>, never <code>(double x, y)</code>.",
     "نوع قبل كل parameter، والاختصار syntax error."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Writing and tracing functions",
   "ar_h": "كتابة وتتبع الـ functions",
   "pts": [
    [
     "Prints inside? <b>void</b>, called alone: <code>Even_odd(n);</code>. Gives an answer back? <b>return</b> it, and use the call in cout: <code>cout &lt;&lt; circleArea(r);</code>",
     "بتطبع بنفسها يبقى <code>void</code> وتتنادى لوحدها. بترجع قيمة يبقى الاستدعاء جوه <code>cout</code>."
    ],
    [
     "Trace from the inside out (Sheet 11): h(2) = 4 + 6 - 1 = 9, g(2) = 36, f(2) = 36 + 3 = <b>39</b>; g(h(2)) = g(9) = <b>400</b>; k(45) = <b>92</b>.",
     "ابدأ من جوه لبره، ومتخلطش بين استدعاء جوه استدعاء وبين الضرب."
    ],
    [
     "Prime check: loop i from 2 to n - 1; <code>if (n % i == 0) return 0;</code> and <code>return 1;</code> only <b>after</b> the loop. For 25 it stops at i = 5 and returns 0.",
     "في الـ prime: أول قاسم تلاقيه رجع 0، والـ 1 بعد ما الـ loop تخلص بس."
    ],
    [
     "Powers: <code>ib * pow(1 + p / 100.0, n)</code>. With 1000, 5 and 2: 1000 × 1.05<sup>2</sup> = 1102.5.",
     "للأس استخدم <code>pow</code>، واكتب <code>100.0</code> عشان الكسر ميضيعش."
    ],
    [
     "<code>5 / 9</code> is 0 (integer division). Write <code>5.0 / 9</code>: 100 Fahrenheit = 68 × 5/9 = 37.7778.",
     "قسمة <code>int</code> على <code>int</code> بتضيع الكسر، فخلي واحد منهم فيه نقطة عشرية."
    ],
    [
     "Recursion ‡: direct = a function calls itself; indirect = A calls B and B calls A. It needs a base case. fact(4) = 4 × 3 × 2 × 1 = 24.",
     "الـ recursion لازم ليها base case توقفها. والـ indirect يعني دالتين بينادوا بعض ‡."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Errors to look for",
   "ar_h": "أخطاء تدور عليها",
   "pts": [
    [
     "Missing <b>;</b> after the prototype, or after the call.",
     "الـ semicolon ناقصة بعد الـ prototype أو بعد الاستدعاء."
    ],
    [
     "Different names: <code>findarea</code> / <code>findArea</code>, <code>convert</code> / <code>covert</code>. C++ is case sensitive.",
     "اسم الدالة مختلف بين الاستدعاء والتعريف، حتى لو في حرف كبير وصغير بس."
    ],
    [
     "<code>void</code> with <code>return value;</code>, or a non-void function without return.",
     "دالة <code>void</code> وبترجع قيمة، أو دالة ليها نوع ومفيهاش <code>return</code>."
    ],
    [
     "Wrong number of arguments, a parameter without a type, a missing header such as <code>&lt;cmath&gt;</code>.",
     "عدد الـ arguments غلط، أو parameter من غير نوع، أو الـ header ناقص."
    ],
    [
     "<code>= =</code> or <code>! =</code> with a space, <code>Int</code> or <code>Cin</code> with a capital, a space inside a variable name.",
     "مسافة جوه علامة المقارنة، أو حرف كبير في الكلمات المحجوزة، أو مسافة في اسم متغير."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>The header trap</b>: \"to use sqrt / cos / log<sub>10</sub> / abs include iomanip\" is <b>False</b>, it is cmath (Exams 2021/22 and both terms of 2022/23); \"iomanip has cin and cout\" is <b>False</b> (Exam 2024/25).",
     "أكتر سؤال بيتكرر هو الـ header: الحساب من <code>cmath</code>، والـ <code>iomanip</code> للتنسيق بس (امتحانات <bdi dir=\"ltr\">2021/22</bdi> و <bdi dir=\"ltr\">2022/23</bdi> و <bdi dir=\"ltr\">2024/25</bdi>)."
    ],
    [
     "<b>(double x, y) is a syntax error</b>: True (Exam 2024/25). <b>Execution starts at main</b>; <b>void is not a return value</b> (Exam 2023/24).",
     "سؤال نوع كل parameter جه في <bdi dir=\"ltr\">2024/25</bdi>، وسؤالين البداية من <code>main</code> والـ <code>void</code> جم في <bdi dir=\"ltr\">2023/24</bdi>."
    ],
    [
     "<b>Exam 2025/26</b>: functions can call other functions; functions reduce code repetition; the correct declaration is <code>int fun(int)</code>; no returned value means void.",
     "امتحان <bdi dir=\"ltr\">2025/26</bdi> سأل: الدالة تقدر تنادي غيرها، وبتقلل التكرار، والـ declaration الصح، والـ <code>void</code>."
    ],
    [
     "<b>Exam 2020/21</b>: a function may have no parameters and no return value (True); a definition inside another definition (False). <b>Exam 2021/22</b>: indirect recursion.",
     "امتحان <bdi dir=\"ltr\">2020/21</bdi> سأل عن دالة من غير parameters ولا return، وعن تعريف دالة جوه دالة. و <bdi dir=\"ltr\">2021/22</bdi> سأل عن الـ indirect recursion."
    ],
    [
     "<b>Programs</b>: Even_odd (Exams 2022/23 first term and 2021/22), prime with a function that returns 1 or 0 and the savings balance with pow (Exam 2025/26), circleArea (Exam 2020/21).",
     "البرامج اللي جت: <code>Even_odd</code> مرتين، والـ prime وحساب التوفير في <bdi dir=\"ltr\">2025/26</bdi>، و <code>circleArea</code> في <bdi dir=\"ltr\">2020/21</bdi>."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Value and reference",
   "ar_h": "الـ value والـ reference",
   "pts": [
    [
     "<b>By value:</b> a <b>copy</b> of the argument's value is passed; changes do <b>not</b> affect the original.",
     "الـ <b>value</b>: نسخة من القيمة بتتبعت، والأصل مش بيتأثر."
    ],
    [
     "<b>By reference:</b> <b>the variable itself</b> is passed; the function can modify the original directly.",
     "الـ <b>reference</b>: المتغير نفسه بيتبعت، والـ function بتعدّل الأصل."
    ],
    [
     "Write <b>&amp; after the type</b> in the header: <code>void duplicate (int&amp; a)</code>. The call stays <code>duplicate (x)</code>.",
     "علامة الـ &amp; بعد الـ type في الـ header، والنداء بيفضل عادي من غيرها."
    ],
    [
     "<b>duplicate</b> with 1, 3, 7: with &amp; prints x=2, y=6, z=14; without &amp; prints x=1, y=3, z=7.",
     "مثال duplicate: مع &amp; القيم اتضاعفت 2 و 6 و 14، ومن غيرها فضلت 1 و 3 و 7."
    ],
    [
     "<b>Trace method:</b> draw one box per by-value parameter, but for a reference write a second name on the caller's box. Example: <code>mix(int a, int&amp; b)</code> with x=4, y=5 and body a=a+b; b=a*2; gives x=4, y=18.",
     "طريقة التتبع: الـ value ارسمله خانة جديدة، والـ reference اكتب اسم تاني على نفس الخانة. في المثال x فضلت 4 و y بقت 18."
    ],
    [
     "<b>More than one result:</b> use reference parameters. prevnext(100, y, z) gives y = 99 and z = 101.",
     "عايز أكتر من نتيجة؟ استخدم reference parameters، زي prevnext مع 100 بتطلّع 99 و 101."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Default values",
   "ar_h": "القيم الافتراضية",
   "pts": [
    [
     "Only the <b>last parameters</b> can have defaults: <code>int divide (int a, int b=2)</code>.",
     "الـ defaults على <b>آخر parameters</b> بس، يعني من ناحية اليمين."
    ],
    [
     "Not passed: the default is used. Passed: the default is ignored.",
     "مبعتّش قيمة ياخد الـ default، بعتّ قيمة الـ default يتلغي."
    ],
    [
     "<b>Example:</b> divide(12) = 12/2 = 6 and divide(20,4) = 20/4 = 5.",
     "مثال: الأولى 12 على 2 تطلع 6، والتانية 20 على 4 تطلع 5."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Function overloading",
   "ar_h": "الـ function overloading",
   "pts": [
    [
     "<b>Same name</b>, different <b>number or types of parameters</b> (different signatures).",
     "نفس الاسم مع اختلاف <b>عدد أو أنواع</b> الـ parameters."
    ],
    [
     "Used to create several functions of the same name that perform <b>similar tasks, but on different data types</b>.",
     "بنستخدمه لشغل متشابه على أنواع داتا مختلفة، والجملة دي بتيجي بالنص."
    ],
    [
     "The compiler chooses by the <b>number, types and order</b> of the arguments.",
     "الـ compiler بيختار من عدد وأنواع وترتيب الـ arguments."
    ],
    [
     "A different <b>return type alone</b> is a compilation error.",
     "اختلاف نوع الـ return لوحده بيطلّع compilation error."
    ],
    [
     "<b>Examples:</b> square(7) = 49 (int), square(7.5) = 56.25 (double); operate(5,2) = 10, and with floats 5.0 and 2.0 it gives 2.5.",
     "أمثلة: مربع 7 يطلع 49 بنسخة الـ int، ومربع 7.5 يطلع 56.25 بنسخة الـ double، و operate بتضرب الـ int وتقسم الـ float."
    ],
    [
     "<b>Area program:</b><pre>double area(double r)\n{ return 3.14 * r * r; }\ndouble area(double l, double w)\n{ return l * w; }</pre>For a triangle: 0.5 * b * h, never 1/2.",
     "برنامج المساحات: نسخة برقم واحد للدايرة ونسخة برقمين للمستطيل. وللمثلث اضرب في 0.5 ومتكتبش <bdi dir=\"ltr\">1/2</bdi>."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Template minimum (Sheet 9)",
   "ar_h": "الـ template بتاع minimum (Sheet 9)",
   "pts": [
    [
     "Not in the slides, only in the sheet:<pre>template &lt;class T&gt;\nT minimum(T a, T b)\n{\n  if (a &lt; b) return a;\n  else return b;\n}</pre>",
     "مش في الـ slides، في الـ sheet بس. احفظ سطر الـ template وبعده الـ function اللي بترجّع الأصغر."
    ],
    [
     "<b>Example:</b> minimum(7, 3) = 3 and minimum(2.5, 4.1) = 2.5. Both arguments must have the same type ‡",
     "مثال: الأصغر من 7 و 3 هو 3، ومن 2.5 و 4.1 هو 2.5. ولازم الاتنين نفس النوع."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>True/False on overloading</b>, almost the lecture sentence word for word (Exams 2025/26, 2023/24, 2022/23 both terms, 2021/22). Also as MCQ: \"Can we overload functions in C++?\" Yes (Exam 2022/23 Second Term).",
     "سؤال صح وغلط على الـ overloading بجملة المحاضرة تقريبًا في أغلب السنين، ومرة MCQ: ينفع نعمل overloading؟ أيوه."
    ],
    [
     "<b>True/False on value versus reference</b>, often with the two definitions swapped (Exams 2024/25, 2023/24, 2022/23 Second Term, 2020/21). Look for \"copy\" and \"the variable itself\".",
     "صح وغلط على الـ value والـ reference، وكتير بيبدّلوا التعريفين. دوّر على كلمة copy وعبارة the variable itself."
    ],
    [
     "<b>Program:</b> area of circle and triangle by overloading, 10 marks (Exam 2024/25); circle and rectangle, 5 marks (Exam 2023/24) and 10 marks (Exam 2022/23 Second Term).",
     "برنامج المساحات بالـ overloading جه 3 مرات: دايرة ومثلث، ودايرة ومستطيل مرتين."
    ],
    [
     "<b>Output question:</b> an overloaded sum with int and string versions, 10 marks (Exam 2023/24). Two ints are added, two chars are added as ASCII codes, and two strings are joined.",
     "سؤال output على sum بنسختين: الـ int بيتجمع، والـ char بيتجمع بالـ ASCII، والـ string بيتلزق في بعضه."
    ],
    [
     "Default values and templates have not appeared in the papers we have; Sheet 9 asks for the template.",
     "الـ default values والـ templates مجوش في الامتحانات اللي معانا، بس الـ template مطلوبة في الـ sheet."
    ]
   ]
  }
 ]
};
