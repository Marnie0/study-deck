// Midterm scope and exam-focused summary for cp: English and Egyptian Arabic per point. Merged by build.mjs.
window.MIDTERM = window.MIDTERM || {};
MIDTERM.cp = {
 "lecs": [
  1,
  2,
  3,
  4,
  5
 ],
 "scope": "Lectures 1 to 5",
 "scope_ar": "من المحاضرة 1 لـ 5",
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
  }
 ]
};
