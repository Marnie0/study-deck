// Egyptian Arabic for Computer Programming, aligned item by item with cp.js and extra/cp.js.
window.AR = window.AR || {};
AR.cp = {
 "lectures": {
  "1": {
   "notes": [
    {
     "h": "الـ computer system: مدخلات ومعالجة ومخرجات",
     "pts": [
      "الـ <b>computer</b> جهاز بياخد <b>input</b>، ويعمل عليه <b>processing</b>، وبعدها يطلّع <b>output</b>. السلايد راسمها تلات مربعات ورا بعض:<span class=\"ltr\">Input → Process → Output</span>",
      "أي computer system متكوّن من حتتين كبار: الـ <b>hardware</b> والـ <b>software</b>.",
      "الـ <b>hardware</b> هو الأجهزة اللي تقدر تلمسها بإيدك وبيتكوّن منها الـ computer system. وهو نوعين: <b>External</b> (برّه الجهاز) و<b>Internal</b> (جوّه الجهاز). أمثلة السلايد: الكيبورد والـ hard disk والسماعات.",
      "من التلات أمثلة دول: الكيبورد والسماعات external، والـ hard disk عادةً internal ‡.",
      "الأجهزة اللي في صور السلايد:<span class=\"ltr\">hard drive, monitor, keyboard</span><span class=\"ltr\">processor chip, mouse, CPU, speakers</span><span class=\"ltr\">CD-ROM drive, scanner, printer</span><span class=\"ltr\">DVD drive, floppy disk drive</span><span class=\"ltr\">zip drive, microphone, PC camera</span>خد بالك إن صورة الـ CPU في السلايد هي الكيسة كلها.",
      "الـ <b>software</b> هو البرامج اللي بتتحكم في الـ computer system. يعني سلسلة تعليمات (sequence of instructions) مكتوبة بلغات برمجة عشان تعمل مهمة محددة.",
      "الـ software نوعين: (1) الـ <b>System software</b> بيخلي المستخدم يتواصل مع الكمبيوتر، زي الـ operating system والـ device driver والـ compiler. (2) الـ <b>Application software</b> بيخلي المستخدم يعمل مهمة معينة، زي Word وبرامج تعديل الصور والفيديو. خد بالك: الـ <b>compiler</b> هنا تبع الـ system."
     ]
    },
    {
     "h": "لغات البرمجة: الـ keywords والـ syntax والتلات أنواع",
     "pts": [
      "المبرمجين بيكتبوا بلغات مختلفة. فيه اللي بيشتغل بلغة واحدة بس، وفيه اللي عارف كذا لغة وبيختار الأنسب للمهمة اللي قدامه.",
      "كل لغة ليها <b>keywords</b> خاصة بيها (الكلمات اللي بتفهمها)، وليها <b>قواعد</b> لترتيب التعليمات.",
      "التعليمات المكتوبة بلغة برمجة اسمها <b>program code</b> أو <b>source program</b>. القواعد نفسها اسمها <b>syntax</b>. والغلط في استخدام اللغة اسمه <b>syntax error</b>.",
      "لغات الكمبيوتر <b>تلات أنواع</b>: (1) الـ machine language. (2) الـ assembly language. (3) الـ high-level language. أول اتنين اسمهم <b>low-level</b>.",
      "الـ <b>assembler</b> بيحوّل برنامج الـ assembly لـ machine code، لأن الكمبيوتر مابيفهمش الـ assembly لوحده. رسمة السلايد: ملف فيه <code>add 2, 3, result</code> يدخل على الـ assembler ويطلع ملف فيه <code>1101101010011010</code>.",
      "التعليمات في الـ high-level language اسمها <b>statements</b>. واللي بيترجمها لـ machine code برنامج اسمه <b>compiler</b> أو <b>interpreter</b>. الفرق: الـ compiler بيترجم البرنامج كله الأول وبعدين يشتغل، والـ interpreter بيترجم وينفذ سطر سطر ‡.",
      "اللغات المشهورة في صورة السلايد تمانية:<span class=\"ltr\">C, C++, Java, PHP</span><span class=\"ltr\">Python, C#, HTML, JavaScript</span>خد بالك: الـ HTML في الحقيقة markup language لوصف صفحات الويب مش لغة برمجة ‡، بس السلايد حاططها في القايمة.",
      "صورة المقارنة بتقول: الـ low level أصفار ووحايد ووقت التنفيذ فيها ناحية <b>fast</b>، والـ high level كود مقروء للبني آدم بس الشريط ناحية <b>slow</b>. يعني واحدة أقرب للجهاز والتانية أقرب ليك."
     ]
    },
    {
     "h": "مثال محلول: نفس التعليمات بالـ assembly وبالـ machine code",
     "pts": [
      "السلايد فيه تعليمتين assembly:<pre>add $s0, $s1, $s2\nsub $t0, $t3, $t5</pre>الأولى بتجمع s1 و s2 وتحط الناتج في s0. والتانية بتطرح t5 من t3 وتحط الناتج في t0 ‡.",
      "كل تعليمة بتبقى <b>32 bit</b> متقسمين على ست خانات:<span class=\"ltr\">op 6, rs 5, rt 5</span><span class=\"ltr\">rd 5, shamt 5, funct 6</span>المجموع:<span class=\"ltr\">6+5+5+5+5+6 = 32</span>",
      "معنى الخانات: الـ rs والـ rt هما الداخلين، والـ rd هو مكان الناتج، والـ funct بتقول العملية إيه: <code>100000</code> يعني جمع و<code>100010</code> يعني طرح ‡.",
      "غلطة في السلايد ‡: كاتب أول صف كده:<span class=\"ltr\">rs 11110, rt 01100, rd 10010</span>بس الـ hex اللي جنبه بيدّي:<span class=\"ltr\">rs 10001, rt 10010, rd 10000</span>الجدول هنا فيه الأرقام الصح، والصف التاني في السلايد سليم.",
      "الفكرة من المثال: محدش عايز يكتب أصفار ووحايد بإيده. الـ assembler بيعملها للـ assembly، والـ compiler أو الـ interpreter بيعملها للـ high-level language."
     ]
    },
    {
     "h": "خطوات البرمجة السبعة",
     "pts": [
      "السلايد راسمهم <b>دايرة</b>، يعني بعد الصيانة بترجع تفهم المشكلة من الأول:<pre>1 Understand the problem\n2 Plan the logic\n3 Write the program (code)\n4 Translate the program into\n  machine language\n5 Test the program\n6 Put the program into production\n7 Maintain the program\n  (then back to 1)</pre>",
      "<b>(1) افهم المشكلة.</b> المبرمج بيكتب برامج عشان يلبّي احتياجات ناس تانية، فلازم يفهم المستخدم عايز إيه الأول. البرنامج المتصمم كويس ممكن ياخد اجتماع <b>قصير</b>، والمتصمم وحش ممكن ياخد <b>ساعات اجتماعات كتير</b>.",
      "<b>(2) خطط الـ logic.</b> بترتب الخطوات اللي بتوديك من الـ input الموجود للـ output المطلوب. الأدوات هي الـ <b>flowchart</b> والـ <b>pseudocode</b>. هنا الـ syntax بتاع اللغة <b>مش</b> بيشغلنا.",
      "<b>(3) اكتب الكود.</b> أمثلة اللغات:<span class=\"ltr\">C++, Java, Python, C#, C</span><span class=\"ltr\">FORTRAN, Pascal, Basic</span>الـ <b>syntax</b> (الإملاء والعلامات الصح) بيبقى مهم أول ما تختار اللغة. والمبرمج الخبرة بيدمج التخطيط والكتابة في خطوة واحدة.",
      "<b>(4) ترجم الكود.</b> اللغات كتير بس الكمبيوتر عارف لغة واحدة: الـ machine language بتاعته. برامج الترجمة (الـ compiler أو الـ interpreter) بتحوّل الـ high-level لـ machine language. لو المترجم معرفش يترجم يبقى فيه <b>syntax error</b>، ولازم يتصلّح عشان الـ compilation تكمل.",
      "<b>(5) اختبر البرنامج (simulation).</b> بتدخّل <b>sample data</b> مختارة بعناية. لو اكتشفت غلط، ممكن تحتاج تغيّر في الـ <b>program logic</b> أو في الـ object design نفسه.",
      "<b>(6) شغّل البرنامج فعليًا (production).</b> البرنامج بقى جاهز لاستخدام المؤسسة. الوقت ممكن يطول أو يقصر حسب طبيعة البرنامج وحجمه. وهنا بيبان هو لبّى احتياج المستخدم ولا لأ.",
      "<b>(7) الصيانة (maintenance).</b> يعني تعمل التغييرات المطلوبة. السبب: المستخدم طلب حاجات زيادة مكانتش موجودة في المواصفات الأصلية."
     ],
     "figH": {
      "cp-steps": "السبع خطوات بيلفّوا في دايرة"
     }
    },
    {
     "h": "الـ syntax error والـ logic error (بييجوا في الـ final)",
     "pts": [
      "الـ <b>syntax error</b>: غلطة في قواعد اللغة (إملاء أو علامات). المترجم بيكتشفها في الخطوة 4 ويقولك عليها، والبرنامج مش هيتترجم غير لما تصلّحها.",
      "الـ <b>logic error</b>: الخطوات نفسها غلط، فالبرنامج بيتترجم ويشتغل عادي بس الناتج غلط ‡. بتكتشفه في الخطوة 5 لما تجرّب بـ sample data وتقارن الناتج باللي حسبته بإيدك.",
      "يبقى الـ logic error <b>أصعب</b> في اكتشافه من الـ syntax error، لأن مفيش حاجة بتشاورلك عليه. الجملة دي جت صح وغلط في final سنة 2024/25 وسنة 2025/26.",
      "مثال من عندنا: متوسط 4 و 8 و 9 هو 7. لو نسيت الأقواس وكتبت:<pre>num1 + num2 + num3 / 3</pre>هيقسم num3 بس على 3 والناتج يطلع 15:<span class=\"ltr\">4 + 8 + 3 = 15</span>ومش هتظهر أي رسالة error لأن الـ syntax سليم."
     ],
     "figH": {
      "cp-errors": "تلات نسخ من نفس السطر: مين اللي بيمسك الغلطة؟"
     }
    },
    {
     "h": "الـ flowchart: التعريف والرموز",
     "pts": [
      "الـ <b>flowchart</b> هو <b>رسم للـ algorithm</b> بأشكال ورموز وأسهم. المبرمجين بيستخدموه كأداة تخطيط قبل الكود، والرموز بتتوصل ببعض عشان تبيّن مشي المعلومات والمعالجة.",
      "الـ <b>algorithm</b> هو خطوات <b>واضحة ومرتبة</b> بتحل مشكلة، وبتوصل للـ output المطلوب مع أي input سليم في <b>وقت محدود</b> (من مذكرة المادة).",
      "احفظ الرموز بالشكل: (1) السهم بيوصل ويوري الاتجاه. (2) الـ <b>oval</b> للبداية والنهاية. (3) الـ <b>parallelogram</b> (متوازي الأضلاع) للـ input والـ output. (4) الـ <b>rectangle</b> (المستطيل) للحسابات. (5) الـ <b>diamond</b> (المعيّن) للسؤال وله طريقين. (6) الدايرة الصغيرة بتوصل خطوط ببعض.",
      "رسمة الـ Lab فيها نفس الستة، وزيادة عليهم <b>اتنين</b>: الـ <b>Document</b> (مستطيل قاعدته متموّجة) والـ <b>Permanent Database or file</b> (شكل جوانبه منحنية).",
      "طريقتنا في كتابة الأشكال تحت: الـ <code>( )</code> يعني oval، والـ <code>/ /</code> يعني parallelogram، والـ <code>[ ]</code> يعني rectangle، والـ <code>&lt; &gt;</code> يعني diamond. في الامتحان ارسم الأشكال الحقيقية.",
      "الـ flowchart العام اللي في سلايد التعريف:<pre>        ( Start )\n            |\n            v\n        / Input /\n            |\n            v\n    [ Process Input ]\n            |\n +---------&gt;v\n |   &lt; Processed? &gt;-Yes-&gt;( End )\n |          | No\n |          v\n +---/ Manual Input /</pre>بياخد input ويعالجه ويسأل: اتعالج؟ لو أيوه يخلص، ولو لأ ياخد <b>manual input</b> (مستطيل سقفه مايل) ويرجع للسؤال تاني."
     ],
     "figH": {
      "cp-symbols": "اضغط على الشكل: اسمه وشغلته"
     }
    },
    {
     "h": "الشكل الأول: الـ sequence وأربع flowcharts",
     "pts": [
      "الـ flowchart بيتبني من تلات أشكال:<span class=\"ltr\">sequence, selection, repetition</span>في الـ <b>sequence</b> الخطوات ورا بعض، ومينفعش تبدأ خطوة غير لما اللي قبلها تخلص.<pre>     ( Start )\n         |\n         v\n   [ Do Step A ]\n         |\n         v\n   [ Do Step B ]\n         |\n         v\n   [ Do Step C ]\n         |\n         v\n      ( End )</pre>",
      "<b>مثال 1 (محاضرة و Lab):</b> اقرا رقمين واطبع مجموعهم.<pre>       ( Start )\n           |\n           v\n     / Read n1, n2 /\n           |\n           v\n    [ Sum = n1 + n2 ]\n           |\n           v\n      / Print sum /\n           |\n           v\n        ( End )</pre>جرّبها: 2 و 3 يطلع 5.",
      "<b>مثال 2:</b> اقرا ضلع المربع واطبع المساحة.<pre>           ( Start )\n               |\n               v\n     / Output \"Enter the side\n        length of a square\" /\n               |\n               v\n         / Input Side /\n               |\n               v\n     [ Area = side * side ]\n               |\n               v\n         / Print area /\n               |\n               v\n            ( End )</pre>جرّبها: ضلع 5 يطلع 25.",
      "<b>مثال 3 (محاضرة و Lab):</b> اقرا تلات أرقام واطبع المتوسط.<pre>           ( Start )\n               |\n               v\n / Output \"Enter three numbers\" /\n               |\n               v\n    / Input num1, num2, num3 /\n               |\n               v\n          [ average =\n      (num1+num2+num3)/3 ]\n               |\n               v\n        / Print average /\n               |\n               v\n            ( End )</pre>الأقواس مهمة، من غيرها num3 بس هو اللي هيتقسم. جرّبها بـ 4 و 8 و 9 والناتج 7:<span class=\"ltr\">21 / 3 = 7</span>",
      "<b>مثال 4:</b> اقرا ساعات ودقايق وثواني واطبع المدة كلها بالثواني (الدقيقة 60 ثانية، والساعة 3600 ثانية).<pre>           ( Start )\n               |\n               v\n   / Output \"Enter hours,\n       minutes, and seconds\" /\n               |\n               v\n / Input hours, minutes, seconds /\n               |\n               v\n       [ Total seconds =\n         (hours*3600)\n       + (minutes*60)\n       + seconds ]\n               |\n               v\n     / Print Total seconds /\n               |\n               v\n            ( End )</pre>جرّبها بساعة ودقيقتين و 3 ثواني:<span class=\"ltr\">3600 + 120 + 3 = 3723</span>",
      "الهيكل واحد كل مرة: بداية، رسالة، input، حساب، output، نهاية. الرسالة والإدخال والطباعة في parallelogram، والحساب بس في rectangle."
     ],
     "figH": {
      "cp-seq": "شغّل الأربع flowcharts بأرقام من عندك"
     }
    },
    {
     "h": "الشكل التاني: الـ selection",
     "pts": [
      "الـ <b>selection</b> يعني تختار بين طريقين (branches) حسب شرط بيظهر وإنت ماشي في الـ algorithm.<pre>           ( Start )\n               |\n               v\n  +-Yes--&lt; Condition? &gt;--No-+\n  |                         |\n  v                         v\n[ Process 1 ]     [ Process 2 ]\n  |                         |\n  +------------+------------+\n               |\n               v\n            ( End )</pre>",
      "اللي بيتنفذ <b>واحد بس</b> من الاتنين، وبعدها الطريقين بيتجمعوا تاني. لازم تكتب Yes و No (أو True و False) على المخرجين، من غيرهم الـ diamond مالوش معنى.",
      "<b>الأكبر بين رقمين.</b> السلايدات كاتباها pseudocode بس، ودي رسمتنا ليها:<pre>           ( Start )\n               |\n               v\n         / Read x, y /\n               |\n               v\n  +--Yes---&lt; x &gt; y? &gt;---No--+\n  |                         |\n  v                         v\n[ max = x ]         [ max = y ]\n  |                         |\n  +------------+------------+\n               |\n               v\n         / Print max /\n               |\n               v\n            ( End )</pre>جرّبها: 9 و 4 يطلع 9، و 4 و 9 يطلع 9، ولو متساويين 5 و 5 يمشي في No ويطلع 5 وده صح برضه.",
      "<b>لو الاختيارات أكتر من اتنين</b> (تقدير أو يوم أو اسم مادة): اعمل <b>سلسلة diamonds</b> تحت بعض. كل No بتنزل للسؤال اللي بعده، وآخر No هي رسالة الـ invalid:<pre>&lt; = 1? &gt; Yes: / Output \"Math\" /\n   No: down\n&lt; = 2? &gt; Yes: / Output \"Physics\" /\n   No: down\n   ...\nlast No: / Output \"Invalid\" /\nall outputs join, then ( End )</pre>"
     ],
     "figH": {
      "cp-max": "الأكبر بين رقمين: أنهي طريق هيتنفذ؟"
     }
    },
    {
     "h": "الشكل التالت: الـ repetition وتلات رسومات للـ loop",
     "pts": [
      "الـ <b>repetition</b> (الـ looping) جزء من الكود بيتكرر لحد ما يتحقق شرط اسمه <b>exit condition</b>. الطرق تلاتة:<span class=\"ltr\">For, While, Do While</span>",
      "الـ <b>while</b>: السؤال <b>الأول</b> وبعدين الشغل.<pre>        ( Start )\n            |\n +---------&gt;v\n |   &lt; Condition? &gt;-False--+\n |          | True         |\n |          v              |\n |     [ Do Task ]         |\n |          |              |\n +----------+              v\n                        ( End )</pre>لو الشرط False من البداية، الـ task مش هتتنفذ ولا مرة.",
      "الـ <b>do while</b>: الشغل الأول والسؤال <b>في الآخر</b>، فالـ task بتتنفذ <b>مرة على الأقل</b>.<pre>        ( Start )\n            |\n +---------&gt;v\n |     [ Do Task ]\n |          |\n |          v\n +-True-&lt; Condition? &gt;\n            | False\n            v\n         ( End )</pre>",
      "الـ <b>for</b>: الـ initialization مرة واحدة، وبعدها test ثم body ثم update، والسهم يرجع للـ <b>test</b> مش للـ initialization.<pre>            |\n            v\n[ Initialization Expression ]\n            |\n +---------&gt;v\n | &lt; Test Condition &gt;-false-+\n |          | true          |\n |          v               |\n |   [ for Loop Body ]      |\n |          |               |\n |          v               |\n |  [ Update Expression ]   |\n |          |               |\n +----------+               v\n                Loop Terminates</pre>",
      "في التلات رسومات: <b>true بتكرر و false بتخرج</b>. والفرق السريع بين الـ loop والـ selection إن الـ loop فيه سهم راجع لفوق."
     ],
     "figH": {
      "cp-loops": "الـ While والـ Do While والـ For: الـ body بتتنفذ كام مرة؟"
     }
    },
    {
     "h": "مثال محلول: flowchart استبيان الركاب",
     "pts": [
      "<b>السؤال:</b> ارسم flowchart لبرنامج بيقرا نوع الراكب: حرف S يعني Senior، وحرف A يعني Adult، وحرف C يعني Child. أي قيمة تانية تتجاهل، ما عدا Z بتنهي البرنامج. (جه بنفسه سؤال أول في midterm ومعاه برنامج <bdi dir=\"ltr\">C++</bdi>.)",
      "<b>الـ flowchart بتاع السلايد خطوة خطوة</b> (السهم ← معناه: المتغير بياخد القيمة دي):<pre>(1) ( START )\n(2) [ Senior ← 0\n      Adult  ← 0\n      Child  ← 0 ]\n(3) / INPUT Type /\n(4) &lt; Is Type = \"S\" ? &gt;\n     Yes: [ Senior ← Senior + 1 ]\n          back to (3)\n     No:  down to (5)\n(5) &lt; Is Type = \"A\" ? &gt;\n     Yes: [ Adult ← Adult + 1 ]\n          back to (3)\n     No:  down to (6)\n(6) &lt; Is Type = \"C\" ? &gt;\n     Yes: [ Child ← Child + 1 ]\n          back to (3)\n     No:  down to (7)\n(7) &lt; Is Type = \"Z\" ? &gt;\n     No:  back to (3)\n     Yes: down to (8)\n(8) / OUTPUT \"Seniors \", Senior\n      OUTPUT \"Adults \", Adult\n      OUTPUT \"Children \", Child /\n(9) ( END )</pre>",
      "<b>خد بالك من تلات حاجات:</b> (1) العدّادات بتبدأ من 0 <b>قبل</b> الـ loop. (2) كل الطرق بترجع لـ INPUT Type ما عدا Z، فبيقرا قيمة جديدة كل مرة. (3) الطباعة بعد الـ loop، فبتحصل مرة واحدة.",
      "<b>تتبّع</b> (الجدول) بالقيم دي بالترتيب:<span class=\"ltr\">S, A, x, S, Z</span>حرف x بيقع في الأربع أسئلة فبيتجاهل. الناتج:<span class=\"ltr\">Seniors 2, Adults 1, Children 0</span>"
     ],
     "figH": {
      "cp-survey": "شغّل استبيان الركاب حرف حرف"
     }
    },
    {
     "h": "طريقة ثابتة لأي سؤال flowchart",
     "pts": [
      "كل midterm لحد دلوقتي سؤاله الأول flowchart ومعاه برنامج <bdi dir=\"ltr\">C++</bdi> (نص الدرجة: 10 من 20). الطريقة دي إحنا مجمّعينها من أمثلة المحاضرة، امشي عليها بالترتيب.",
      "<b>(1) حط خط تحت تلات حاجات</b> في السؤال: إيه اللي داخل (reads أو inputs أو takes)، وإيه اللي طالع (prints أو displays أو outputs)، وإيه القاعدة اللي بينهم. وادّي كل قيمة اسم متغير.",
      "<b>(2) اختار الشكل من كلام السؤال.</b> معادلة بس يبقى <b>sequence</b>. فيه شرط أو جدول أو رسالة غلط يبقى <b>selection</b>. فيه عدد مرات أو \"لحد ما\" أو \"حاول تاني\" يبقى <b>repetition</b>. وأسئلة كتير بتخلط بينهم.",
      "<b>(3) لو فيه عدّاد أو مجموع</b>، صفّره في rectangle قبل ما الـ loop تبدأ.",
      "<b>(4) ارسم من فوق لتحت</b>: الـ oval للبداية، والـ parallelogram لكل رسالة أو إدخال، والـ rectangle لكل حساب، والـ diamond لكل سؤال وعليه Yes و No، وبعدها parallelogram للنتيجة، وآخر حاجة oval للنهاية.",
      "<b>(5) اختبره بـ trace table</b>: قيمة عادية، وقيمة على الحد بالظبط (زي 175 أو 50 أو 0)، وقيمة غلط. كل طريق لازم يوصل للنهاية، وكل loop لازم حاجة فيها تتغيّر عشان تقف.",
      "<b>(6) حوّله لكود</b> شكل شكل من الجدول اللي فوق: الـ input بـ <code>cin</code>، والـ output بـ <code>cout</code>، والـ diamond بـ <code>if</code>، ولو فيه سهم راجع لفوق يبقى <code>while</code> أو <code>for</code>. كلمات الـ <bdi dir=\"ltr\">C++</bdi> شرحها في المحاضرات 2 و 4 و 5.",
      "<b>تدريب من عندنا:</b> اقرا درجات لحد ما يدخل <bdi dir=\"ltr\">-1</bdi>، واطبع كام درجة 50 أو أكتر. الداخل: mark. الطالع: count. فيه تكرار وجواه شرط.<pre>(1) ( Start )\n(2) [ count = 0 ]\n(3) / Input mark /\n(4) &lt; mark = -1 ? &gt;\n     Yes: go to (7)\n     No:  down to (5)\n(5) &lt; mark &gt;= 50 ? &gt;\n     Yes: [ count = count + 1 ]\n          then to (6)\n     No:  straight to (6)\n(6) go back to (3)\n(7) / Print count /\n(8) ( End )</pre>",
      "نفس الخطة <b>pseudocode</b>:<pre>Step 1: Begin\nStep 2: SET count = 0\nStep 3: READ mark\nStep 4: WHILE mark is not -1 DO\n          IF mark &gt;= 50 THEN\n            INCREMENT count\n          ENDIF\n          READ mark\n        ENDWHILE\nStep 5: PRINT count\nStep 6: Stop</pre>تتبّع القيم دي:<span class=\"ltr\">70, 50, 20, -1</span>الـ count بيبقى 1 وبعدين 2 ويفضل 2، والـ loop تقف وتطبع <b>2</b>. درجة 50 اتحسبت لأن الشرط فيه علامة يساوي."
     ],
     "figH": {
      "cp-views": "خطة واحدة بتلات لغات: اضغط على شكل وشوف سطره"
     }
    },
    {
     "h": "الـ pseudocode: التعريف والقواعد وأمثلة الـ sequence",
     "pts": [
      "الـ <b>pseudocode</b> (بتتنطق سو-دو-كود) كتابة شبه الإنجليزي بيخطط بيها المبرمج الخطوات المنطقية لحل المشكلة. وفي الـ Lab اسمها: إنجليزي منظّم (structured English) لوصف الـ algorithms.",
      "كلمة <b>pseudo</b> معناها <b>FALSE</b>، يعني pseudocode = كود كدّاب. <b>مالوش syntax</b> زي لغات البرمجة، وعشان كده الكمبيوتر <b>مايقدرش يعمله compile ولا interpret</b>.",
      "<b>القواعد الأساسية تلاتة:</b> (1) ماتستخدمش أوامر خاصة بلغة معينة. (2) كل سطر فيه مهمة واحدة بس. (3) اكتب الـ keywords حروف capital.",
      "الـ <b>sequence</b> هنا يعني كل action في سطر لوحده، وكلهم على نفس المسافة من الشمال. الكلمات المشهورة في الجدول: للإدخال<span class=\"ltr\">READ, OBTAIN, GET</span>وللإخراج<span class=\"ltr\">PRINT, DISPLAY, SHOW</span>وللحساب<span class=\"ltr\">COMPUTE, CALCULATE, DETERMINE</span>وللقيمة الابتدائية<span class=\"ltr\">SET, INIT</span>ولزيادة واحد<span class=\"ltr\">INCREMENT</span>",
      "<b>مجموع رقمين.</b> نسخة المحاضرة:<pre>Start\nRead n1,n2\nSet sum=n1+n2\nPrint sum\nEnd</pre>ونسخة الـ Lab بخطوات مرقّمة:<pre>Step1: Begin\nStep2: Set variables n1, n2\nStep3: Read n1,n2\nStep4: Compute sum= n1+n2\nStep5: Print sum\nStep6: End</pre>",
      "<b>مساحة المربع:</b><pre>Step 1: Begin\nStep 2: Declare variable side.\nStep 3: Read variable side.\nStep 4: area= side * side.\nStep 5: print area\nStep 6: Stop</pre>",
      "<b>متوسط 3 أرقام:</b><pre>Step 1: Begin\nStep 2: Declare variables\n        num1, num2, num3.\nStep 3: Read variables\n        num1, num2, num3.\nStep 4: sum= num1+ num2+ num3\nStep 5: avg=sum/3.0\nStep 6: print avg\nStep 7: Stop</pre>الـ Lab كاتب نفس الخطوات بس بكلمات Set و Calculate و End. ليه 3.0 مش 3؟ عشان في <bdi dir=\"ltr\">C++</bdi> قسمة رقم صحيح على 3 بتضيّع الكسر (المحاضرة 3).",
      "<b>المدة كلها بالثواني:</b><pre>Step 1: Begin\nStep 2: DECLARE Hours, Minutes,\n        Seconds, TotalSeconds\nStep 3: OUTPUT \"Enter the number\n        of hours:\"\nStep 4: INPUT Hours\nStep 5: OUTPUT \"Enter the number\n        of minutes:\"\nStep 6: INPUT Minutes\nStep 7: OUTPUT \"Enter the number\n        of seconds:\"\nStep 8: INPUT Seconds\nStep 9: TotalSeconds &lt;-\n        (Hours * 3600)\n        + (Minutes * 60) + Seconds\nStep 10: OUTPUT \"Total number of\n         seconds is \", TotalSeconds\nStep 11: Stop</pre>كل إدخال قبله رسالة خاصة بيه. والعلامة <code>&lt;-</code> معناها: بياخد القيمة."
     ]
    },
    {
     "h": "الـ pseudocode بتاع الـ selection: الـ IF والـ CASE",
     "pts": [
      "الـ <b>IF-THEN-ELSE</b> بيختار بين <b>طريقين</b> بأربع keywords:<span class=\"ltr\">IF, THEN, ELSE, ENDIF</span>والشكل العام:<pre>IF condition THEN\n  sequence 1\nELSE\n  sequence 2\nENDIF</pre>",
      "الـ ELSE والـ sequence 2 <b>اختياريين</b>. لو الشرط true بيتنفذ sequence 1، غير كده بيتنفذ sequence 2.",
      "<b>مثال: الأكبر بين رقمين.</b> النسخة السليمة:<pre>Step 1: Begin\nStep 2: Declare variables x,y,max.\nStep 3: Read variables x,y.\nStep 4: IF x &gt; y THEN\n          max = x\n        ELSE\n          max = y\n        ENDIF\n        Print max\nStep 5: Stop</pre>غلطة في السلايد ‡: كاتب print max جوّه أول branch وكاتبها تاني بعد الـ IF، فلو x أكبر هيطبع الناتج <b>مرتين</b>. الصح تطبع مرة واحدة بعد الـ IF.",
      "الـ <b>CASE</b> بيختار من <b>كذا طريق</b> (multiway branch)، والشروط <b>mutually exclusive</b> يعني واحد بس منهم اللي يتحقق. الـ keywords أربعة:<span class=\"ltr\">CASE, OF, OTHERS, ENDCASE</span>",
      "الشكل العام للـ CASE:<pre>CASE expression OF\n  condition 1 : sequence 1\n  condition 2 : sequence 2\n  ...\n  condition n : sequence n\n  OTHERS:\n    default sequence\nENDCASE</pre>الـ OTHERS ومعاها الـ default sequence <b>اختياريين</b>. والـ conditions عادةً <b>أرقام أو حروف</b> بتمثل قيمة الـ expression.",
      "<b>مثال: اسم المادة.</b> خد رقم المادة واطبع اسمها:<pre>Step 1: Begin\nStep 2: Output \"Enter the course\n        number\".\nStep 3: Input Courseno.\nStep 4: case Courseno of\n          1: output \"Math\"\n          2: output \"Physics\"\n          3: output \"Biology\"\n          4: output \"Chemistry\"\n          5: output \"English\"\n          Otherwise\n            Output \"Invalid course\n                    number\"\n        Endcase\nStep 5: Stop</pre>جرّبها: رقم 3 يطلع Biology، ورقم 8 يطلع رسالة الـ invalid. السلايد كاتب هنا Otherwise بدل OTHERS ونفس المعنى.",
      "<b>أستخدم IF ولا CASE؟</b> لو مقارنة أو مدى (زي الطول أكبر من أو يساوي 175) يبقى IF. لو متغير واحد بيتقارن بقيم محددة (أرقام أو حروف) يبقى CASE."
     ]
    },
    {
     "h": "الـ pseudocode بتاع التكرار: الـ WHILE والـ REPEAT والـ FOR",
     "pts": [
      "الـ <b>WHILE</b> الشرط بتاعها <b>فوق</b>، وبتبدأ بـ WHILE وتنتهي بـ ENDWHILE.<pre>WHILE condition\n  sequence\nENDWHILE</pre>مش بتدخل الـ loop غير لو الشرط true. وبعد كل لفة (iteration) بيتسأل الشرط تاني، وبتفضل تلف طول ما هو <b>true</b>.",
      "الـ <b>REPEAT-UNTIL</b> زي الـ WHILE بس الشرط <b>تحت</b> في الآخر.<pre>REPEAT\n  sequence\nUNTIL condition</pre>يبقى بتتنفذ مرة على الأقل، و<b>بتقف لما الشرط يبقى true</b> ‡، يعني عكس الـ WHILE.",
      "غلطة في السلايدات الجديدة ‡: بتقول إن الفرق بين REPEAT-UNTIL والـ do while إن الشرط تحت. بس الـ do while شرطها تحت أصلًا! المقارنة الصح مع الـ <b>WHILE</b>، زي سلايدات 2023-2024. الفرق الحقيقي عن الـ do while: دي بتكرر طول ما الشرط true، والـ REPEAT بتكرر لحد ما يبقى true.",
      "الـ <b>FOR</b> للتكرار <b>عدد مرات معروف</b>، واسمها <b>counting loop</b>. الـ keywords هما FOR و ENDFOR.<pre>FOR iteration bounds\n  sequence\nENDFOR</pre>",
      "نفس الشغلانة بالتلات طرق (مثال من عندنا) وكلهم بيطبعوا <bdi dir=\"ltr\">1 2 3</bdi>:<pre>SET n = 1\nWHILE n &lt;= 3\n  PRINT n\n  INCREMENT n\nENDWHILE</pre><pre>SET n = 1\nREPEAT\n  PRINT n\n  INCREMENT n\nUNTIL n &gt; 3</pre><pre>FOR n = 1 TO 3\n  PRINT n\nENDFOR</pre>لاحظ إن شرط الـ WHILE <b>عكس</b> شرط الـ UNTIL.",
      "<b>مثال: Tall ولا Short.</b> خد الطول من المستخدم. لو 175 أو أكتر اطبع Tall، ولو أقل اطبع Short. والطول ماينفعش يبقى صفر أو أقل.<pre>Step 1: Begin\nStep 2: DECLARE Height\nStep 3: OUTPUT \"Enter the height\"\nStep 4: INPUT Height\nStep 5: WHILE Height &lt;= 0 DO\n          OUTPUT \"Invalid Height.\n                  Try again.\"\n          INPUT Height\n        ENDWHILE\nStep 6: IF Height &gt;= 175 THEN\n          OUTPUT \"Tall\"\n        ELSE\n          OUTPUT \"Short\"\n        ENDIF\nStep 7: Stop</pre>",
      "دي طريقة الـ <b>validation</b>: طول ما القيمة غلط، اطبع رسالة واقرا تاني. تتبّع القيم دي:<span class=\"ltr\">0, -5, 175</span>هتطلع رسالة الـ invalid مرتين وبعدها Tall، لأن 175 على الحد وبتتحسب Tall.",
      "سطر INPUT Height اللي <b>جوّه</b> الـ loop أساسي. من غيره الطول مش هيتغيّر والشرط هيفضل true والـ loop مش هتقف أبدًا."
     ],
     "figH": {
      "cp-height": "طويل ولا قصير: امشي مع الـ pseudocode سطر سطر"
     }
    },
    {
     "h": "من مذكرة المادة: رمزين زيادة، والـ PERFORM، وليه الـ high-level",
     "pts": [
      "المادة ليها كمان <b>مذكرة مطبوعة</b> (<bdi dir=\"ltr\">2023/2024</bdi>). أغلبها نفس السلايدات، والجزء ده واللي بعده فيهم الزيادة اللي تخص المحاضرة دي. مفيش امتحان عندنا سأل عنها بالاسم، بس تمارينها شبه السؤال الأول في الميدتيرم.",
      "المذكرة بتعد <b>سبع رموز</b>: خمسة هما نفس أشكال السلايدات، و<b>اتنين جداد</b>. الأول الـ off-page connector: مربع صغير آخره مدبب، ومعناه إن الرسم بيكمل في <b>صفحة تانية</b>. والتاني الـ predefined process: مستطيل بخطين على كل جنب، ومعناه عملية جاهزة زي function. والمذكرة مش بتعد السهم.",
      "القاعدة: الـ flowchart ليه <b>دخول واحد وخروج واحد</b>. وأي برنامج معمول من تلات أشكال: تتابع، وقرار، وتكرار.",
      "لو الأسهم هتتقاطع استخدم <b>دواير مرقمة</b>: السهم يدخل دايرة عليها 3 ويكمل من دايرة تانية عليها 3.",
      "خد بالك من الكلام: المذكرة بتسمي الـ loop اللي بتسأل <b>الأول</b> do while، واللي بتسأل <b>بعد</b> الـ body اسمها do until. لكن في <bdi dir=\"ltr\">C++</bdi> الـ <code>do…while</code> بتسأل في <b>الآخر</b>. في الامتحان امشي على معنى <bdi dir=\"ltr\">C++</bdi> بتاع محاضرة 5.",
      "كلمات زيادة في الـ pseudocode: <code>READ data FROM source</code> و <code>WRITE data TO destination</code>. ولو عندك خطوات بتتكرر، اديها اسم واحد ونادي عليها بـ <b>PERFORM</b>، وممكن تبعتلها قيم. دي نفس فكرة الـ functions في محاضرة 8.",
      "فايدة الـ pseudocode إنه <b>كوبري</b> بين الفكرة والبرنامج الحقيقي، وهو نفس الـ flowchart بس مكتوب كلام.",
      "عيوب الـ assembly اتنين: محتاج <b>أوامر كتير جدًا</b> لأبسط حاجة، والأوامر <b>بتختلف من processor للتاني</b>. الـ high-level بتحل الاتنين، لأن الـ compiler هو اللي بيكتب أوامر الجهاز، واللغة <b>مش مربوطة بالـ hardware</b>."
     ]
    },
    {
     "h": "مسائل محلولة من المذكرة: الترتيب، والأكبر والأصغر",
     "pts": [
      "عشان تبدّل قيمتين لازم <b>خانة تالتة</b> اسمها <code>temp</code>. من غيرها أول قيمة بتضيع.",
      "مثال 1، ترتيب 3 أرقام تصاعدي: قارن كل اتنين جنب بعض. الأول مع التاني، وبعدين التاني مع التالت، وبعدين الأول مع التاني <b>تاني مرة</b>.",
      "جرب 9 و 4 و 7 في الجدول. بعد تاني IF <b>الأكبر</b> بيبقى في الآخر. وتالت IF مهمة لو الأصغر جه في الآخر، زي 9 و 7 و 4.",
      "في الـ flowchart كل IF عبارة عن <b>diamond</b>: الـ True بتروح لمستطيل فيه سطور التبديل وترجع للخط الأساسي، والـ False بتنزل على طول. رسمة المذكرة مكررة أول تبديل في التلات مستطيلات وبتطبع رقمين بس، والصح هو الـ pseudocode اللي هنا ‡.",
      "مثال 3، ترتيب 4 أرقام بخمس مقارنات بالترتيب ده بالظبط. بعد أول أربعة الأصغر بيبقى في الأول والأكبر في الآخر، والخامسة بترتب الاتنين اللي في النص. مع 8 و 3 و 6 و 1 الناتج في الآخر <bdi dir=\"ltr\">1 3 6 8</bdi>.",
      "مثال 4 و 5، الأكبر في A والأصغر في B من 3 أرقام بـ IF جوه IF. امشي مع كل طريق لحد آخره.",
      "مع 5 و 2 و 9: أول شرط صح، والتاني غلط، والتالت غلط، فالأكبر 9 والأصغر 2. جربنا كل الترتيبات للتلات algorithms، حتى الأرقام المتساوية، وطلعت كلها صح."
     ]
    }
   ],
   "cards": [
    "جهاز بياخد input ويعالجه وبعدها يطلّع output.",
    "الأجهزة الملموسة اللي بيتكوّن منها الكمبيوتر، وهي external أو internal.",
    "برامج بتتحكم في الكمبيوتر: سلسلة تعليمات مكتوبة عشان تعمل مهمة محددة.",
    "الـ system بيخليك تتواصل مع الكمبيوتر (ومنه الـ compiler)، والـ application بيعمل مهمة معينة زي Word.",
    "الـ keywords كلمات بتفهمها اللغة، والـ syntax قواعدها، والـ source program الكود المكتوب، والـ syntax error غلطة في استخدام القواعد.",
    "تلات أنواع: machine و assembly ودول low level، والتالت high-level.",
    "تعليمات على شكل أصفار ووحايد، وهي اللغة الوحيدة اللي الكمبيوتر عارفها.",
    "بيحوّل برنامج الـ assembly لـ machine code.",
    "شبه الإنجليزي وسهلة، وتعليماتها اسمها statements، وبيترجمها compiler أو interpreter.",
    "بالترتيب: افهم، خطط، اكتب، ترجم، اختبر، شغّل في الـ production، وبعدها الصيانة.",
    "الـ flowchart والـ pseudocode، ووقتها الـ syntax مش بيشغلنا.",
    "الـ syntax error المترجم بيقولك عليه، والـ logic error البرنامج بيشتغل بس ناتجه غلط فاكتشافه أصعب ‡.",
    "تغييرات مطلوبة بعد التشغيل، بسبب طلبات زيادة مكانتش في المواصفات الأصلية.",
    "رسم للـ algorithm بأشكال ورموز وأسهم، وبنستخدمه في التخطيط قبل الكود.",
    "السهم للاتجاه، والـ oval للبداية والنهاية، والـ parallelogram للإدخال والإخراج، والـ rectangle للحساب، والـ diamond للسؤال، والدايرة بتوصل الخطوط.",
    "خطوات ورا بعض، أو اختيار بين طرق، أو تكرار لحد ما شرط الخروج يتحقق.",
    "الـ while بتسأل الأول وممكن ماتلفّش، والـ do while بتسأل في الآخر فبتلف مرة على الأقل، والـ for بترجع بعد الـ update للـ test.",
    "كتابة شبه الإنجليزي لتخطيط الخطوات. معناها كود كدّاب: مالوش syntax ومايتعملوش compile.",
    "مفيش أوامر خاصة بلغة، وكل سطر مهمة واحدة، والـ keywords حروف capital.",
    "خمس مجموعات: للإدخال وللإخراج وللحساب وللقيمة الابتدائية ولزيادة واحد. مثال من كل مجموعة:<span class=\"ltr\">READ, PRINT, COMPUTE, SET</span><span class=\"ltr\">INCREMENT</span>",
    "الـ IF بين طريقين، والـ CASE من كذا طريق بقيم محددة. الـ ELSE والـ OTHERS اختياريين.",
    "الـ WHILE بتكرر طول ما الشرط true، والـ REPEAT بتقف لما الشرط يبقى true، والـ FOR لعدد مرات معروف.",
    "خطوات واضحة من غير لبس بتحل مشكلة، وبتوصل للـ output المطلوب في وقت محدود.",
    "الأول مستطيل بخطين على الجنب لعملية جاهزة زي function. والتاني مربع آخره مدبب معناه إن الرسم بيكمل في صفحة تانية."
   ],
   "qa": [
    "هنقرا ضلع المربع لوحده، وطول وعرض المستطيل لوحدهم. (حل Lab 2 بيقرا الطول والعرض بس وبيستخدم الطول كضلع للمربع، والاتنين صح.) بالترتيب: (1) الـ oval بتاع البداية. (2) اقرا side. (3) احسب مساحة المربع. (4) اقرا length و width. (5) احسب مساحة المستطيل. (6) اطبع الاتنين. (7) النهاية. جرّبها بضلع 4 وطول 5 وعرض 3 والناتج 16 و 15. كود الـ <bdi dir=\"ltr\">C++</bdi> في المحاضرة 2.",
    "ده sequence بس من غير أي diamond: بداية، اقرا الرقمين، اجمع في rectangle، اطبع في parallelogram، نهاية. جرّبها بـ 2 و 3 والناتج 5.",
    "استخدم CASE لأن عندك متغير واحد بيتقارن بأرقام محددة وواحد بس اللي هيطابق. ماتنساش OTHERS لرسالة الـ invalid و ENDCASE في الآخر. رقم 2 يطلع Physics ورقم 9 يطلع الـ invalid.",
    "فيه جزئين: الأول WHILE بتفضل تطلب الطول طول ما هو صفر أو أقل، ولازم INPUT جوّاها. والتاني IF بتختار Tall لو 175 أو أكتر، غير كده Short.",
    "السبع خطوات: (1) افهم المستخدم عايز إيه. (2) خطط بالـ flowchart والـ pseudocode. (3) اكتب الكود. (4) ترجمه وصلّح الـ syntax errors. (5) اختبره بـ sample data. (6) شغّله فعليًا. (7) صيانة لو المستخدم طلب حاجات زيادة.",
    "الـ machine أصفار ووحايد والكمبيوتر بيفهمها على طول. الـ assembly أسهل شوية ومحتاجة assembler. والـ high-level شبه الإنجليزي وتعليماتها statements ومحتاجة compiler أو interpreter.",
    "ارسم الشكل وجنبه اسمه ووظيفته: السهم للاتجاه، والـ oval للبداية والنهاية، والـ parallelogram للإدخال والإخراج، والـ rectangle للحساب، والـ diamond لسؤال له إجابتين، والدايرة بتوصل خطوط ببعض.",
    "الـ sequence خطوات ورا بعض، والـ selection اختيار بين طرق حسب شرط، والـ repetition تكرار لحد ما الـ exit condition يتحقق.",
    "عشان الـ syntax error المترجم بيوقف عنده ويقولك، لكن الـ logic error البرنامج بيشتغل عادي والناتج غلط ومحدش بينبهك ‡. المثال: متوسط من غير أقواس لـ 4 و 8 و 9 يطلع 15 بدل 7.",
    "الـ WHILE شرطها فوق وبتكرر طول ما هو true وممكن ماتلفّش خالص. الـ REPEAT شرطها تحت وبتلف مرة على الأقل وبتقف لما يبقى true ‡. والـ FOR لما عدد المرات معروف.",
    "الأولى: أوامر أقل، لأن سطر واحد بيعمل شغل أوامر assembly كتير. والتانية: مش مربوطة بـ processor معين، فنفس البرنامج بيشتغل على أجهزة مختلفة بعد الـ compile. وكمان أسهل في القراية والتصليح.",
    "المجموع يبدأ من صفر. طول ما الرقم أكبر من صفر: اجمعه ونقصه واحد وارجع للشرط. لما يبقى صفر اطبع المجموع. مع 5 المجموع بيمشي 5 وبعدين 9 و 12 و 14 و 15.",
    "ده sequence بس من غير أي شرط: اقرا z، واحسب المعادلة، واطبع الناتج. مع 2 الناتج 115.",
    "الناتج لازم يبدأ من 1 مش صفر، لأن أي حاجة في صفر بصفر. وبعدين اضرب في الرقم n مرة. مع 2 و 5 الناتج 32.",
    "ابدأ بأول رقم على إنه الأكبر والأصغر مع بعض، وبعدين قارن كل رقم جديد بيهم. متبدأش من صفر، لأن لو كل الأرقام سالبة هيطلع الأكبر غلط. ناتج المثال: الأصغر سالب 1 والأكبر 70."
   ],
   "quiz": [
    [
     "برنامج Word بيعمل مهمة محددة (كتابة مستندات)، فهو application software.",
     "برامج تعديل الصور من أمثلة السلايد على الـ application software.",
     "صح. السلايد حاطط الـ O.S والـ device driver والـ compiler تحت الـ system software.",
     "برامج المونتاج بتعمل مهمة معينة للمستخدم، فهي application software."
    ],
    [
     "صح. القواعد دي اسمها syntax، واللي يكسرها يطلع له syntax error.",
     "الـ source program هو الكود اللي إنت كتبته، مش القواعد نفسها.",
     "الـ statements هي تعليمات الـ high-level language، والقواعد هي اللي بتقول تتكتب إزاي.",
     "الـ keywords هي الكلمات اللي اللغة بتفهمها، ودي حاجة غير القواعد."
    ],
    [
     "الـ interpreter بيترجم الـ high-level languages مش الـ assembly.",
     "الـ compiler بيترجم الـ high-level language، والـ assembly ليها مترجم خاص بيها.",
     "الـ device driver برنامج نظام بيشغّل جهاز، ومالوش علاقة بترجمة البرامج.",
     "صح. الـ assembler بياخد ملف الـ assembly ويطلّع ملف machine code."
    ],
    [
     "الاختبار هو الخطوة 5، ولازم البرنامج يتترجم الأول عشان يشتغل.",
     "صح. الترتيب: 3 اكتب، 4 ترجم، 5 اختبر.",
     "التخطيط هو الخطوة 2 وبييجي قبل كتابة الكود.",
     "الـ production هي الخطوة 6 بعد الترجمة والاختبار."
    ],
    [
     "الـ parallelogram للإدخال والإخراج زي قراية الأرقام وطباعة المتوسط.",
     "الـ diamond بيسأل سؤال له إجابتين، والخطوة دي بتحسب مش بتسأل.",
     "صح. الـ rectangle هو رمز الـ processing للعمليات الحسابية.",
     "الـ oval للبداية والنهاية بس، ومش بنكتب فيه حسابات."
    ],
    [
     "دي قاعدة كتابة للبني آدمين بس، ومفيش compiler بيقبل pseudocode بأي حروف.",
     "صح إنها غلط. الحروف الـ capital للتنظيم بس، والـ pseudocode مالوش syntax فمايتعملوش compile."
    ],
    [
     "ده ناتج اللي نسي يضرب الدقايق في 60 وجمعها زي ما هي.",
     "صح. الحساب:<span class=\"ltr\">7200 + 300 + 30 = 7530</span>",
     "ده ناتج ضرب الدقايق في 3600 بدل 60.",
     "ده ناتج ضرب الساعات في 60 بدل 3600."
    ],
    [
     "صح. الجدول بيقول إن الـ diamond فيه اختيارين: true و false.",
     "الـ diamond دايمًا له مخرجين. ولو الاختيارات أكتر بنعمل كذا diamond ورا بعض."
    ],
    [
     "حرف A موجود تلات مرات (الأول والرابع والسادس)، فمينفعش يبقى 2.",
     "ده لو حسبت K على إنه C، بس K بيتجاهل لأنه مش من الحروف المطلوبة.",
     "تاني قيمة هي S، يبقى Senior زاد واحد ومينفعش يفضل 0.",
     "صح. فيه S واحدة و A تلاتة و C واحدة، و K اتجاهلت و Z قفلت الـ loop."
    ],
    [
     "الـ while بتسأل الأول، فلو الشرط false من البداية مش هتلف ولا مرة.",
     "صح. الـ task بتيجي قبل السؤال، فبتتنفذ مرة على الأقل.",
     "الـ for بتسأل بعد الـ initialization على طول، فممكن الـ body مايتنفذش.",
     "الـ branch بيتنفذ بس لو السؤال ودّى عليه، فممكن مايتنفذش خالص."
    ],
    [
     "صح. السلايد كاتب إن INCREMENT معناها زوّد واحد.",
     "كلمة DETERMINE من مجموعة الحساب مع COMPUTE و CALCULATE.",
     "كلمة INIT زي SET بتدّي المتغير أول قيمة، مش بتزوّد.",
     "كلمة OBTAIN للإدخال زي READ و GET."
    ],
    [
     "الصفر والسالب الاتنين غلط فالرسالة بتطلع مرتين، و 175 مش أقل من 175.",
     "عدد الرسايل صح، بس الشرط أكبر من أو يساوي 175، فالـ 175 مش Short.",
     "صح. الصفر والسالب بيطلعوا الرسالة مرتين، وبعدها 175 بتحقق الشرط فتطلع Tall.",
     "الـ loop بتقف أول ما الطول يبقى أكبر من صفر، و 175 سليمة فمفيش رسالة تالتة."
    ],
    [
     "صح. أول PRINT جوّه الـ branch والتانية بعد الـ ENDIF، فالاتنين بيتنفذوا.",
     "ده لو فيه PRINT واحدة بس، لكن فيه واحدة تانية بعد الـ ENDIF بتتنفذ دايمًا.",
     "الـ ELSE مش بيتنفذ لأن الشرط true، فالـ 4 عمرها ما هتتطبع.",
     "ده الرقم الأصغر، ومش هيتخزن في max غير لو الشرط false."
    ],
    [
     "ده ناتج نسيان واحدة من الخانتين الـ 6 bit (الـ op أو الـ funct).",
     "ده لو حسبت الست خانات كلهم 5، بس الـ op والـ funct كل واحدة 6.",
     "صح. المجموع:<span class=\"ltr\">6+5+5+5+5+6 = 32</span>",
     "ده لو حسبت الست خانات كلهم 6، بس الأربعة اللي في النص كل واحدة 5."
    ],
    [
     "بعد ما يطبع 3 الـ n بتبقى 4 والشرط لسه false، فبيلف كمان مرة.",
     "صح. بعد ما يطبع 4 الـ n بتبقى 5 والشرط يبقى true فيقف.",
     "الـ n بتوصل 5 بس الـ loop بتقف قبل ما تطبعها.",
     "ده لو فهمت UNTIL على إنها WHILE. الـ UNTIL بتكمل طول ما الشرط false."
    ],
    [
     "صح. طول ما فيه syntax error المترجم مش هيكمل، فلازم تصلّحه.",
     "اللي بيشتغل رغم الغلط هو الـ logic error. أما مع الـ syntax error مفيش برنامج مترجم يشتغل أصلًا."
    ],
    [
     "دي القاعدة التالتة في السلايد، يبقى هي فعلًا من القواعد.",
     "دي القاعدة التانية في السلايد: مهمة واحدة في كل سطر.",
     "دي القاعدة الأولى في السلايد: ماتستخدمش أوامر لغة معينة.",
     "صح. الـ semicolon من syntax لغات زي <bdi dir=\"ltr\">C++</bdi>، والـ pseudocode مالوش syntax."
    ],
    [
     "كلمة English لرقم 5 بس. الـ CASE بيدوّر على القيمة بالظبط مش الأقرب.",
     "كلمة Math لرقم 1، والـ CASE مش بيرجع يلف من الأول.",
     "ده لو جزء الـ default مش موجود، بس المثال فيه Otherwise.",
     "صح. رقم 6 مش مطابق لأي حالة، فبيتنفذ جزء الـ Otherwise."
    ],
    [
     "ده مربع صغير آخره مدبب، ومعناه إن الرسم بيكمل في صفحة تانية.",
     "المستطيل العادي خط واحد، وده للحسابات.",
     "ده الـ oval بتاع البداية والنهاية.",
     "صح: عملية جاهزة متعرفة قبل كده زي function."
    ],
    [
     "صح: بعد الأول 5 و 6 و 2، وبعد التاني 5 و 2 و 6.",
     "ده الناتج النهائي بعد الشرط التالت.",
     "ده بعد أول شرط بس.",
     "كده إنت نسيت أول شرط وبدأت بالتاني."
    ],
    [
     "العكس هو الصح: الـ logic error أصعب لأن البرنامج بيشتغل عادي بس النتيجة غلط.",
     "الـ syntax error الـ compiler بيقولك عليه، لكن الـ logic error لازم تكتشفه بنفسك بالتجربة."
    ],
    [
     "الـ flowchart رسم للـ algorithm بأشكال ورموز وأسهم، ودي نفس فكرة الجملة.",
     "اللي بيكتب الخطوات بكلام مش بأشكال هو الـ pseudocode، مش الـ flowchart."
    ]
   ],
   "extra": [
    [
     "الـ WHILE بتسأل الأول والشرط false، فالـ Loop A مش بتلف خالص.",
     "الـ REPEAT بتسأل في الآخر، يعني الـ body اتنفذ مرة قبل السؤال.",
     "صح. الأولى شرطها فوق و false، والتانية نفذت مرة وبعدها الشرط true فوقفت.",
     "الـ B هتكمل لو شرط الـ UNTIL false، بس هو true من أول مرة فبتقف."
    ],
    [
     "ده وقف لفة بدري، بس لما i تبقى 4 الشرط لسه true.",
     "صح. المجموع:<span class=\"ltr\">1 + 2 + 3 + 4 = 10</span>وبعدها i بتبقى 5 والـ loop تقف.",
     "ده جمع 5 كمان، بس لما i تبقى 5 الشرط false ومش بيدخل.",
     "ده آخر رقم اتجمع مش المجموع، والمطبوع هو sum."
    ],
    [
     "صح. الكود سليم لغويًا، والغلط في الخطة نفسها وبيبان بس لما تجرّب وتقارن بحسابك.",
     "الـ compiler مطلعش أي رسالة، والقسمة على 2 مسموحة في اللغة بس هي المعادلة الغلط.",
     "وقت التخطيط الـ syntax مش بيشغلنا، والبرنامج ده مكسرش أي قاعدة في اللغة.",
     "إنه اتترجم معناه إن الـ syntax سليم بس. متوسط تلات درجات لازم يتقسم على 3."
    ],
    [
     "الاختبار بيكتشف الأخطاء قبل التشغيل، وهنا مفيش غلطة في البرنامج.",
     "الترجمة بتحوّل الكود لـ machine language ومالهاش دعوة بالطلبات الجديدة.",
     "الـ production حصلت من ست شهور لما البرنامج بدأ يتستخدم.",
     "صح. الصيانة هي التغييرات بسبب طلبات زيادة مكانتش في المواصفات الأصلية."
    ],
    [
     "صح. الحساب:<span class=\"ltr\">8 + 2 + 1 = 11</span>وده رقم الـ register t3 ‡.",
     "رقم 13 بيتكتب 01101 وده الـ rt (اللي هو t5) في نفس التعليمة.",
     "رقم 8 بيتكتب 01000 وده الـ rd (اللي هو t0) مكان الناتج.",
     "ده لو قريت الأرقام من اليمين للشمال، بس الـ bit اللي على الشمال هو الأكبر."
    ],
    [
     "ده كان محتاج INCREMENT n جوّه الـ loop، وهنا مفيش حاجة بتغيّر n.",
     "بعد أول طباعة بيتسأل الشرط تاني وهو لسه true، فبيكرر.",
     "صح. الـ n فاضلة 1 على طول، فشرط الخروج عمره ما هيتحقق.",
     "الشرط true من البداية، فبيدخل الـ loop ويطبع."
    ],
    [
     "ده المتوسط الصح بس محتاج الأقواس اللي الطالب نسيها.",
     "صح. القسمة بتتعمل قبل الجمع:<span class=\"ltr\">4 + 8 + 3 = 15</span>",
     "ده المجموع من غير قسمة، بس num3 لسه بتتقسم على 3.",
     "ده جمع 4 و 9 بس، ونسي num2 اللي قيمتها 8."
    ],
    [
     "ده جوانبه اليمين والشمال هي المنحنية وقاعدته مستقيمة.",
     "الـ Process مستطيل عادي أضلاعه كلها مستقيمة.",
     "الـ Connector دايرة بتوصل الخطوط ببعض.",
     "صح. الـ Document مستطيل قاعدته متموّجة زي الورقة."
    ],
    [
     "صح. زي عدّادات الركاب، لازم يتصفّر مرة واحدة قبل ما الـ loop تبدأ.",
     "كده المجموع هيتصفّر كل لفة وكل الأرقام القديمة تضيع.",
     "كده هتمسح المجموع قبل الطباعة وهيطلع 0 دايمًا.",
     "الـ diamond للأسئلة بس، وإعطاء قيمة لمتغير مكانه الـ rectangle."
    ],
    [
     "ده حسب الصفر كمان، والصفر مش أكبر من صفر.",
     "صح. اللي أكبر من صفر هما 3 و 7 بس.",
     "ده عدد لفات الـ loop، بس الزيادة جوّه الـ IF فمش بتحصل كل مرة.",
     "ده مجموع 3 و 7، بس INCREMENT بتزوّد واحد مش قيمة x."
    ],
    [
     "دي القيمة بعد تلات لفات، والـ loop بتلف أربع مرات.",
     "دي القيمة بعد خمس لفات، بس الـ i بتاخد 1 لـ 4 بس.",
     "صح. الـ p بتتضاعف أربع مرات:<span class=\"ltr\">1, 2, 4, 8, 16</span>",
     "ده لو جمعت 2 كل مرة بدل ما تضرب في 2."
    ],
    [
     "المحاضرة قالت إن الـ OTHERS والـ default sequence اختياريين.",
     "الشروط mutually exclusive، يعني واحد بس بالكتير اللي يتحقق.",
     "كلمة ENDIF بتقفل الـ IF، أما دي بتتقفل بـ ENDCASE.",
     "صح. الـ CASE بيختار من كذا طريق حسب شروط واحد بس منها يتحقق."
    ]
   ]
  },
  "2": {
   "notes": [
    {
     "h": "مقدمة عن البرمجة بـ <bdi dir=\"ltr\">C++</bdi>",
     "pts": [
      "البرنامج (<b>Program</b>) هو مجموعة التعليمات المكتوبة اللي المبرمج كتبها.",
      "التعليمات المكتوبة بلغة high-level بيترجمها الـ <b>compiler</b> أوتوماتيك، إنت بتكتب وهو بيترجم.",
      "تعليمات البرنامج بتتخزن وتتعالج جوه الكمبيوتر على شكل أصفار ووحايد (binary digits)، والشكل ده اسمه <b>machine code</b>.",
      "لغة <bdi dir=\"ltr\">C++</bdi> مشهورة جدًا في التطبيقات اللي الأداء فيها حرج وبتعتمد على السرعة.",
      "استخدامات <bdi dir=\"ltr\">C++</bdi> في السلايد خمسة: (1) تصميم الـ web browsers. (2) التطبيقات الطبية. (3) الـ embedded systems. (4) تصميم أنظمة التشغيل O.S. (5) تصميم الـ compilers."
     ]
    },
    {
     "h": "أول برنامج، سطر سطر",
     "pts": [
      "أحسن طريقة تبدأ بيها تعلّم لغة برمجة إنك تكتب برنامج. ده الأول:<pre>// printing a line of text.\n#include &lt;iostream&gt;\nusing namespace std;\nint main ( )\n{\ncout &lt;&lt; \"Hello World!\";\nreturn 0;\n}</pre>الناتج على الشاشة <code>Hello World!</code>",
      "الأجزاء الستة بالترتيب: (1) الـ comments. (2) تحميل <code>&lt;iostream&gt;</code>. (3) إعلان الـ namespace. (4) الـ main. (5) طباعة الجملة. (6) الخروج بـ <code>return 0</code>.",
      "كلمة <code>return</code> هي طريقة للخروج من الـ function. و<code>return 0</code> هنا معناها إن البرنامج خلص بنجاح.",
      "كل statement لازم ينتهي بـ semicolon <code>;</code>، إنما سطر <code>#include</code> وسطر <code>int main ( )</code> من غيرها.",
      "الـ labs كاتبة <code>void main()</code>، لكن الـ <bdi dir=\"ltr\">C++</bdi> القياسية عايزة <code>int main()</code>. الـ g++ بيرفض الـ void، والـ Visual Studio بيقبلها ‡. في الامتحان اكتب <code>int main()</code> ومعاها <code>return 0;</code>."
     ],
     "figH": {
      "cp-firstprog": "الست أجزاء بتوع أول برنامج"
     }
    },
    {
     "h": "الـ Comments",
     "pts": [
      "الـ comment رسالة لأي حد هيقرا الكود، وبنستخدمه لتوثيق الـ source code، وبيخلي البرنامج أسهل في القراية وملفت للعين.",
      "السلايد بيسميه non executable statement، والـ compiler دايمًا بيتجاهله. يعني لو سطر <code>cout</code> قدامه <code>//</code> يبقى مش هيطبع أي حاجة.",
      "ممكن تكتب comments في أي مكان وأي عدد من المرات، ومش بتكبّر حجم الـ executable file.",
      "لو كتبت التعليق من غير <code>//</code> أو <code>/*</code> و<code>*/</code>، الـ compiler هيفتكره كود <bdi dir=\"ltr\">C++</bdi> وغالبًا هيطلعلك error أو أكتر.",
      "النوع الأول هو الـ <b>single line comment</b>: بيبدأ بـ <code>//</code> وبينتهي مع نهاية السطر.",
      "النوع التاني هو الـ <b>multiple line</b> أو <b>block comment</b>: بيبدأ بـ <code>/*</code> وبينتهي بـ <code>*/</code>. لو نسيت القفلة هيطلع error اسمه unterminated comment ‡.",
      "مثال السلايد وفيه النوعين:<pre>/* my second program in C++\nwith more comments */\n#include &lt;iostream&gt;\nusing namespace std;\nint main ( )\n{\ncout &lt;&lt; \"Hello World! \";\n// prints Hello World!\ncout &lt;&lt; \"I'm a C++ program\";\n// prints I'm a C++ program\nreturn 0;\n}</pre>الناتج كله على سطر واحد لأن مفيش أمر بسطر جديد:<span class=\"ltr\"><code>Hello World! I'm a C++ program</code></span>",
      "المثال التاني صورة من compiler قديم (Turbo <bdi dir=\"ltr\">C++</bdi>) بيوريك النوعين: <code>// Input two numbers</code> سطر واحد، وتلات سطور بين <code>/*</code> و<code>*/</code>. حاجات زي <code>iostream.h</code> و<code>clrscr()</code> و<code>getch()</code> ستايل قديم، ماتكتبهاش في برنامج حديث ‡."
     ]
    },
    {
     "h": "الـ Variables وقواعد التسمية الستة",
     "pts": [
      "الـ <b>variable</b> اسم بنديه لمكان في الـ memory محتواه ممكن يتغير وإحنا بنشغّل البرنامج. وبيشيل قيمة واحدة في المرة، الجديدة بتمسح القديمة.",
      "كل variable لازم ياخد اسم مميز مايتكررش، والاسم ده اسمه <b>identifier</b>.",
      "رسمة السلايد: خانات في الـ memory وكل خانة ليها عنوان. المتغير <code>num1</code> جواه 65 و<code>num2</code> جواه 100. الـ <b>L-value</b> هو عنوان المكان، والـ <b>R-value</b> هو القيمة اللي جواه.",
      "القاعدة الأولى: لغة <bdi dir=\"ltr\">C++</bdi> <b>case sensitive</b>، يعني الحرف الكبير غير الصغير. <code>Sum</code> و<code>sum</code> متغيرين مختلفين.",
      "القاعدة التانية: الاسم لازم يكون كلمة واحدة، فيها حروف وأرقام وشرطة تحتية <code>_</code> بس.",
      "القاعدة التالتة: ممنوع المسافات والرموز الخاصة زي <bdi dir=\"ltr\"># * ? - @ ! $ % &amp;</bdi>.",
      "القاعدة الرابعة: الاسم لازم يبدأ بحرف، وينفع يبدأ بـ underscore، لكن عمره ما يبدأ برقم.",
      "القاعدة الخامسة: الاسم ماينفعش يكون كلمة محجوزة (reserved word).",
      "القاعدة السادسة: الاسم يكون له معنى مناسب، زي <code>area</code> بدل <code>x</code>."
     ]
    },
    {
     "h": "الكلمات المحجوزة وتمرين valid / not valid",
     "pts": [
      "الكلمات المحجوزة اللي في السلايد:<pre>int      float    double\nstring   short    long\nfor      while    if\nbreak    default  do\ncase     return   cout\ncontinue goto     char\nconst    void     false\nclass    cin      new</pre>دي أمثلة، مش كل الكلمات المحجوزة.",
      "تمرين السلايد محلول في الجدول: 7 أسماء صح و7 غلط. التمرين بيسأل «ليه»، فاكتب القاعدة اللي الاسم كسرها.",
      "للأمانة <code>cin</code> و<code>cout</code> و<code>string</code> أسماء من الـ standard library مش keywords بالمعنى الحرفي ‡. بس المادة حاطاهم مع المحجوز، فإجابتك على <code>cin</code> تكون not valid."
     ],
     "figH": {
      "cp-namecheck": "اختبر أي اسم على القواعد"
     }
    },
    {
     "h": "الـ declaration والـ initialization",
     "pts": [
      "الـ <b>declaration</b> هو statement بيحدد اسم المتغير ونوعه. الشكل العام <code>Data_type Variable_name;</code> زي <code>int a;</code>.",
      "ممكن كمان، لو حابب، تعمل <b>initialization</b> يعني تديله أول قيمة في نفس السطر: <code>int a = 2;</code>.",
      "لو ماديتلوش قيمة، المتغير جواه قيمة مجهولة لحد ما تديله قيمة، والقيمة دي اسمها <b>garbage</b>.",
      "رسمة الـ RAM على خطوتين. الأولى: تعلن <code>int a;</code> و<code>int b;</code> فيتحجز مكان بس. التانية: <code>a=2;</code> و<code>b=3;</code> فالقيم تتكتب في المكان.",
      "كذا متغير من نفس النوع يتكتبوا في سطر واحد وبينهم <b>comma</b>: <code>int n1, n2, sum;</code>. لو كتبت <code>int n1; n2;</code> ده error، لأن أول semicolon قفلت الإعلان و n2 ما اتعلنش.",
      "لازم تعلن المتغير قبل ما تستخدمه وبنفس الحروف بالظبط: بعد <code>int Total = 9;</code> سطر <code>cout &lt;&lt; total;</code> مش هيعمل compile."
     ],
     "figH": {
      "cp-ram": "إيه اللي بيحصل في الـ RAM سطر سطر"
     }
    },
    {
     "h": "أنواع البيانات الأساسية",
     "pts": [
      "المحاضرة فيها ست أنواع. احفظ لكل نوع الوصف والـ range ومثال من الجدول.",
      "الـ char بياخد single quotes والـ string بياخد double quotes: <code>char ch = 'a';</code> و<code>string s = \"white\";</code>. لو عكستهم مش هيعمل compile.",
      "الـ <b>bool</b> له قيمتين بس: <bdi dir=\"ltr\">1 (true)</bdi> أو <bdi dir=\"ltr\">0 (false)</bdi>، و<code>cout</code> بيطبعهم 1 و0.",
      "لو الرقم فيه كسر استخدم <code>float</code> (حوالي 7 أرقام) أو <code>double</code> (حوالي 15 رقم)، والاتنين اسمهم floating types. الـ <code>int</code> بيرمي الكسر: <code>int a = 3.99;</code> بتخزن 3 ‡.",
      "الأنواع مش كلها بتاخد نفس المساحة. على أجهزتنا الـ char والـ bool بايت واحد، والـ int والـ float أربعة، والـ double تمانية ‡.",
      "جدول الـ lab بيقول نفس الكلام: الـ string حروف وأرقام زي Bob123، والـ integer أرقام صحيحة، والـ float رقم بعلامة عشرية، والـ character بيتخزن كرقم (97 في الـ ASCII هو حرف a الصغير)، والـ boolean قيم منطقية. وفي الكود اكتب <code>true</code> و<code>false</code> بحروف صغيرة ‡."
     ],
     "figH": {
      "cp-sixtypes": "اضغط على النوع: مثال وحجم و range"
     }
    },
    {
     "h": "الـ scope: متغير global ومتغير local",
     "pts": [
      "المتغير يا إما <b>global</b> يا إما <b>local</b>، وده اسمه الـ scope بتاعه.",
      "الـ <b>global variable</b> بيتعلن في جسم الـ source code نفسه، بره كل الـ functions.",
      "الـ <b>local variable</b> بيتعلن جوه جسم function أو جوه block، والـ block هو الكود اللي بين القوسين <code>{ }</code>.",
      "مثال ‡:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint g = 5;     // global\nint main()\n{\nint x = 2;     // local to main\ncout &lt;&lt; g + x; // prints 7\nreturn 0;\n}</pre>المتغير g يبقى global لأنه مكتوب فوق الـ main، و x يبقى local لأنه جواها.",
      "الـ local معروف جوه الـ block بتاعه بس. لو كتبت <code>{ int k = 3; } cout &lt;&lt; k;</code> هيطلع error إن k مش متعلن في الـ scope ده ‡."
     ],
     "figH": {
      "cp-globloc": "أنهي متغيرات معروفة في السطر ده؟"
     }
    },
    {
     "h": "الثوابت بكلمة const",
     "pts": [
      "الـ <b>constants</b> قيم ثابتة البرنامج ماينفعش يغيرها.",
      "كلمة <code>const</code> بتعلن ثابت بنوع محدد، والشكل العام كده:<pre>const Data_type Constant_name\n      = Constant_value;</pre>",
      "الثابت لازم ياخد قيمته <b>في نفس سطر الإعلان</b>، وبعد كده مفيش أي assignment ينفع عليه.",
      "برنامج السلايد الغلط:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main ()\n{\nconst int x; // Error 1\nx = 7;       // Error 2\nreturn 0;\n}</pre>فيه غلطتين: (1) الـ x لازم تاخد قيمة وقت الإعلان. (2) ماينفعش تعدّل const بعد كده. الصح <code>const int x = 7;</code>. الغلطة دي جت في فاينال 2020/21."
     ]
    },
    {
     "h": "الـ Escape Sequences",
     "pts": [
      "الـ escape sequences بتمثل حروف خاصة. بتتكون من حرفين أو أكتر: الأول الـ backslash <code>\\</code> واسمه <b>Escape character</b>، والباقي بيحدد المعنى.",
      "فيه اتنين بييجوا كتير: <code>\\n</code> بينزل سطر جديد، و<code>\\t</code> بيحرك الـ cursor كام مسافة (tab).",
      "الـ compiler بيقرا الـ backslash مع الحرف اللي بعدها حتى لو في نص كلمة. السطر ده:<pre>cout &lt;&lt; \"Red\\nGreen\\tBlue\";</pre>بيطبع Red في سطر، وتحته Green وبعدها tab وبعدها Blue.",
      "عشان تطبع backslash حقيقية اكتبها مرتين: <code>\"C:\\\\new\\\\table\"</code> بتطبع <code>C:\\new\\table</code>. لو كتبتها مرة واحدة، حرف الـ n وحرف الـ t هيضيعوا في الـ escape.",
      "مثال السلايد الطويل (النص في البرنامج سطر واحد):<pre>cout &lt;&lt; \"This will be followed by\n a newline \\n and after this I want\n a horizontal tab \\t. Now here I want\n a backslash \\\\ and I want to write\n this word in \\\" double quotes \\\" and\n this in \\' single quotes \\'. Let us\n see if all this works correctly \\?\n Okay\\by\";</pre>على الشاشة: سطر جديد، وبعدين مسافة الـ tab، وبعدين علامة واحدة من كل رمز. وفي الآخر <code>Okay\\by</code> بتظهر <b>Okay</b>، لأن <code>\\b</code> رجّعت الـ cursor على حرف y واتكتب فوقه y تاني.",
      "غلطة في السلايد ‡: البرنامج ده آخره <code>Return 0;</code> بحرف R كبير، وده مش بيعمل compile. الصح <code>return 0;</code>.",
      "الامتحانات بتحط اختيارين مش في السلايد: <code>\\r</code> بترجع لأول نفس السطر، و<code>\\a</code> بتعمل صوت تنبيه ‡. ولا واحدة فيهم بتنزل سطر جديد."
     ],
     "figH": {
      "cp-cursor": "امشي ورا الـ cursor على الشاشة"
     }
    },
    {
     "h": "الـ input والـ output: الـ streams و cin و cout",
     "pts": [
      "الإدخال والإخراج في <bdi dir=\"ltr\">C++</bdi> بيتم على شكل سلسلة bytes ورا بعض، واسمها <b>streams</b>.",
      "الـ <b>input stream</b>: الـ bytes ماشية من الجهاز (زي الـ keyboard) للـ main memory.",
      "الـ <b>output stream</b>: العكس، من الـ main memory للجهاز (زي شاشة العرض).",
      "الـ <b>iostream</b> اختصار standard input-output stream، وهو الـ header file اللي فيه تعريف <code>cin</code> و<code>cout</code>، ومن غير ما تعمله include مش هيشتغلوا. (السلايد مرة بيقول عليهم functions، والصح إنهم objects ‡.)",
      "للطباعة <code>cout &lt;&lt;</code> وللإدخال <code>cin &gt;&gt;</code>، والسهم بيوريك البيانات ماشية فين. <code>cin &lt;&lt; x;</code> و<code>cout &gt;&gt; x;</code> الاتنين errors.",
      "اللي بين double quotes بيتطبع زي ما هو، والاسم من غير quotes بتتطبع قيمته. لو x بـ 25 يبقى <code>cout &lt;&lt; \"x = \" &lt;&lt; x;</code> بتطبع <code>x = 25</code>.",
      "السطر <code>cin &gt;&gt; a &gt;&gt; b;</code> بيملا المتغيرات بنفس ترتيب الكتابة. وكل <code>cout</code> جديدة مش بتنزل سطر لوحدها، لازم <code>\"\\n\"</code> أو <code>endl</code>.",
      "الـ <b>getline</b> مش في السلايدات، بس موجودة في مذكرة المادة وجت في فاينال 2025/26: <code>cin &gt;&gt; name;</code> بتقف عند أول مسافة، أما <code>getline(cin, name);</code> فبتقرا السطر كله بالمسافات.<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\nstring name;\ngetline(cin, name);\ncout &lt;&lt; name;\nreturn 0;\n}</pre>لو كتبت Ali Hassan هيطبع الاسمين، ومع cin هيطبع Ali بس."
     ],
     "figH": {
      "cp-streams": "من الـ keyboard للـ memory، ومن الـ memory للشاشة"
     }
    },
    {
     "h": "برنامج المحاضرة: النسبة المئوية",
     "pts": [
      "المطلوب: برنامج ياخد درجة الطالب والدرجة النهائية للامتحان ويطبع النسبة المئوية.",
      "البرنامج بعد التصحيح:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main ( )\n{\nfloat mark, fullexam, percentage;\ncout &lt;&lt; \"Please enter a mark: \";\ncin &gt;&gt; mark;\ncout &lt;&lt; \"Please enter a full exam: \";\ncin &gt;&gt; fullexam;\npercentage = mark/fullexam * 100;\ncout &lt;&lt; \"The percentage is: \";\ncout &lt;&lt; percentage;\nreturn 0;\n}</pre>",
      "تشغيل السلايد: الدرجة 25 من 100 يطلع <b>25</b>. وتشغيل تاني: 45 من 60 يعني <bdi dir=\"ltr\">45 / 60 = 0.75</bdi> في 100 يطلع <b>75</b>.",
      "غلطة في السلايد ‡: كاتب <code>*100%;</code> وده syntax error، لأن <code>%</code> في <bdi dir=\"ltr\">C++</bdi> عملية باقي القسمة (محاضرة 3) مش علامة نسبة. اكتب <code>* 100;</code>.",
      "ليه <code>float</code>؟ لو المتغيرين <code>int</code> هتبقى <bdi dir=\"ltr\">45/60 = 0</bdi> (قسمة صحيحة، محاضرة 3) والبرنامج يطبع 0. دي logic error: بيعمل compile بس الناتج غلط."
     ],
     "figH": {
      "cp-percent": "شغّل النسبة المئوية بـ float وبعدها بـ int"
     }
    },
    {
     "h": "لاب 1: Visual Studio و Hello World والجمع",
     "pts": [
      "خطوات مشروع جديد في Visual Studio:<span class=\"ltr\">File → New → Project → Visual C++</span><span class=\"ltr\">Win32 Console Application → name → OK</span><span class=\"ltr\">Next → Empty Project → Finish</span>وبعدها كليك يمين على اسم المشروع في الـ Solution Explorer:<span class=\"ltr\">Add → New item → C++ File → name → Add</span>",
      "ملاحظات عامة: اسم المشروع يعبّر عن وظيفته. لو قايمة مش ظاهرة افتح <b>View</b>، وهتحتاج الـ Solution Explorer والـ Error List والـ Start Page.",
      "أول برنامج، وتشغيله بـ <b>Ctrl+F5</b>:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main()\n{\ncout &lt;&lt; \"Hello World \\n \" &lt;&lt; endl;\nreturn 0;\n}</pre>بيطبع Hello World وينزل سطرين: واحد من <code>\\n</code> وواحد من <code>endl</code>. والـ lab بيطلب منك تجرب تطبع اسمك.",
      "المثال الأول: اقرا رقمين من المستخدم واطبع مجموعهم.<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main()\n{\nint n1, n2, sum;\ncin &gt;&gt; n1;\ncin &gt;&gt; n2;\nsum = n1 + n2;\ncout &lt;&lt; sum;\nreturn 0;\n}</pre>لو دخلت 12 و30 الناتج <b>42</b>."
     ]
    },
    {
     "h": "لاب 2: المساحات والجذر التربيعي وإجمالي الثواني",
     "pts": [
      "التكليف: مساحة المربع والمستطيل. المربع <bdi dir=\"ltr\">Length*Length</bdi> والمستطيل <bdi dir=\"ltr\">Length*Width</bdi>. الـ flowchart: بداية، اطلب الطول والعرض، اقراهم، احسب مساحة المربع، احسب مساحة المستطيل، اطبع الاتنين، نهاية. الإدخال والإخراج متوازي أضلاع، والحساب مستطيل، والبداية والنهاية بيضاوي.",
      "الـ pseudocode بتاعها:<pre>1 Begin\n2 Declare Length, Width\n3 Read Length, Width\n4 Square = Length * Length\n5 Rectangle = Length * Width\n6 Print area of Square\n7 Print area of Rectangle\n8 Stop</pre>",
      "كود الـ <bdi dir=\"ltr\">C++</bdi>:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main()\n{\nfloat length, width;\nfloat sqrArea, rectArea;\ncout &lt;&lt; \"Please enter length \\n\";\ncin &gt;&gt; length;\ncout &lt;&lt; \"Please enter width \\n\";\ncin &gt;&gt; width;\nsqrArea = length*length;\nrectArea = length*width;\ncout &lt;&lt; \"The area of the Square = \"\n     &lt;&lt; sqrArea &lt;&lt; \"\\n\";\ncout &lt;&lt; \"The area of the Rectangle = \"\n     &lt;&lt; rectArea &lt;&lt; \"\\n\";\nreturn 0;\n}</pre>لو دخلت 5 و3 المربع <b>25</b> والمستطيل <b>15</b>.",
      "التاسك الأول: الجذر التربيعي لرقم. الخطوات: بداية، اطلب الرقم، اقراه، احسب <code>sqrt(num)</code>، اطبع الجذر، نهاية.",
      "الدالة <code>sqrt</code> محتاجة header الرياضة:<pre>#include &lt;iostream&gt;\n#include &lt;math.h&gt;\nusing namespace std;\nint main()\n{\nfloat number, root;\ncout &lt;&lt; \"Enter number whose root\"\n     &lt;&lt; \" is to be found : \";\ncin &gt;&gt; number;\nroot = sqrt(number);\ncout &lt;&lt; \"Square root of \" &lt;&lt; number\n     &lt;&lt; \" is \" &lt;&lt; root;\nreturn 0;\n}</pre>لو دخلت 1296 يطلع <b>36</b>، لأن <bdi dir=\"ltr\">36 × 36 = 1296</bdi>.",
      "غلطات السلايد في التاسك الأول ‡: <code>Using</code> و<code>Void</code> بحرف كبير، وعلامات التنصيص مايلة. الصح <code>using</code> و<code>int main()</code> وعلامات <code>\"</code> عادية.",
      "التاسك التاني: إجمالي الثواني. الدقيقة 60 ثانية والساعة 3600 ثانية. القانون:<span class=\"ltr\">(hours*3600) + (minutes*60) + seconds</span>والـ flowchart بتاعه تسلسل عادي: اطلب، اقرا، احسب، اطبع.",
      "الـ pseudocode فيه 11 خطوة: ابدأ، أعلن الأربع متغيرات، وبعدين لكل واحد من الساعات والدقايق والثواني اعمل OUTPUT للسؤال و INPUT للقيمة، وبعدين احسب TotalSeconds، واطبعه، و Stop.",
      "كود الـ <bdi dir=\"ltr\">C++</bdi>:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main()\n{\nint hours, mins, seconds;\nint totalSeconds;\ncout &lt;&lt; \"Enter number of hours \\n\";\ncin &gt;&gt; hours;\ncout &lt;&lt; \"Enter number of minutes \\n\";\ncin &gt;&gt; mins;\ncout &lt;&lt; \"Enter number of Seconds \\n\";\ncin &gt;&gt; seconds;\ntotalSeconds = (hours*3600)\n             + (mins*60) + seconds;\ncout &lt;&lt; \"The Total Seconds = \"\n     &lt;&lt; totalSeconds &lt;&lt; \"\\n\";\nreturn 0;\n}</pre>لو دخلت 2 و15 و30:<span class=\"ltr\">7200 + 900 + 30 = 8130</span>"
     ],
     "figH": {
      "cp-labruns": "شغّل برامج اللاب بأرقام من عندك"
     }
    },
    {
     "h": "اكتشف الأخطاء: تدريب على الفاينال",
     "pts": [
      "أربع امتحانات فاينال جابوا كود وطلبوا الأخطاء والتصحيح. راجع بالترتيب: (1) الـ semicolons. (2) الحروف الكبيرة والصغيرة. (3) كل متغير متعلن وبين الأسماء comma. (4) اتجاه الأسهم مع cout و cin. (5) علامات التنصيص مقفولة ونوعها صح. (6) الـ const واخد قيمة. (7) الحساب نفسه.",
      "الـ <b>syntax error</b> بيكسر قواعد اللغة فالبرنامج مش بيعمل compile. والـ <b>logic error</b> البرنامج بيشتغل بس الناتج غلط. وفاينال 2025/26 طلب تكتب نوع الغلطة كمان.",
      "التدريب الأول: البرنامج المفروض يطبع مجموع رقمين. طلّع خمس أخطاء:<pre>#include &lt;iostream&gt;\nusing namespace std\nint main() {\nint n1, n2; sum;\ncout &gt;&gt; \"Enter two numbers\";\ncin &gt;&gt; n1 &gt;&gt; n2;\nsum = n1 + n2;\ncout &lt;&lt; \"Sum = &lt;&lt; sum;\nReturn 0;\n}</pre>",
      "الحل، وكلهم syntax errors: (1) ناقص semicolon بعد <code>std</code>. (2) <code>n2; sum;</code> تبقى <code>n2, sum;</code>. (3) <code>cout &gt;&gt;</code> تبقى <code>cout &lt;&lt;</code>. (4) علامة التنصيص مش مقفولة. (5) <code>Return</code> تبقى <code>return</code>.<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\nint n1, n2, sum;\ncout &lt;&lt; \"Enter two numbers\";\ncin &gt;&gt; n1 &gt;&gt; n2;\nsum = n1 + n2;\ncout &lt;&lt; \"Sum = \" &lt;&lt; sum;\nreturn 0;\n}</pre>",
      "التدريب التاني: الامتحان من 60 والمفروض البرنامج يطبع النسبة بالكسور. طلّع خمس أخطاء:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\nconst float full;\nfull = 60;\nint mark, percentage;\ncin &lt;&lt; mark;\npercentage = mark/full * 100%;\ncout &lt;&lt; Percentage;\nreturn 0;\n}</pre>",
      "الحل: (1) الـ const من غير قيمة واتغير بعد كده، اكتب <code>const float full = 60;</code> (الـ compiler بيشتكي من السطرين، بس تصحيح واحد بيحلهم، فحسبناهم غلطة واحدة). (2) <code>cin &lt;&lt;</code> تبقى <code>cin &gt;&gt;</code>. (3) <code>100%</code> تبقى <code>100</code>. (4) <code>Percentage</code> بحرف كبير مش متعلن. (5) دي logic error: الـ <code>int</code> بيضيّع الكسر، استخدم <code>float</code>.<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\nconst float full = 60;\nfloat mark, percentage;\ncin &gt;&gt; mark;\npercentage = mark/full * 100;\ncout &lt;&lt; percentage;\nreturn 0;\n}</pre>لو دخلت 50 يطبع 83.3333 ومع int كان هيطبع 83.",
      "الجدول فيه أخطاء سطر واحد للتدريب: غطّي عمود الصح وصحّح كل سطر بنفسك."
     ],
     "figH": {
      "cp-fivebugs": "اضغط على الخمس غلطات"
     }
    },
    {
     "h": "من Lab 3 والمذكرة: أحجام الأرقام، والـ ASCII، والبرنامج بيتبني إزاي",
     "pts": [
      "أول Lab 3 فيه جدول <b>الأنواع والأحجام</b>، وزود <code>short</code> (2 byte) و <code>long int</code> (8 bytes). والمذكرة زودت أنواع الـ <code>unsigned</code>.",
      "النوع اللي بإشارة (signed) بيحجز أول bit على الشمال للسالب والموجب. والـ unsigned مفيهوش إشارة، فبيبدأ من صفر ويوصل للضعف.",
      "الـ char بياخد <b>byte واحد يعني 8 bits</b>، واللي بيتخزن هو رقمه في الـ <b>ASCII</b>. قيم الخانات من الشمال: <bdi dir=\"ltr\">128 64 32 16 8 4 2 1</bdi>.",
      "حرف A الكبير رقمه 65 يعني 64 زائد 1، وبيتخزن <code>01000001</code>. وحرف a الصغير اللي الـ Lab سايبه سؤال رقمه 97 يعني 64 و 32 و 1، وبيتخزن <code>01100001</code>.",
      "الـ <code>float</code> فيه bit للإشارة، و 8 للأس، و 23 للكسر، وعشان كده دقته حوالي 7 أرقام بس.",
      "رحلة البرنامج: (1) الـ <b>edit</b> بتكتب الكود. (2) الـ <b>compile</b> بيحوله لـ object code ويطلع أخطاء الـ syntax. (3) الـ <b>linker</b> بيربطه بالمكتبات الجاهزة ويطلع الـ executable. (4) الـ <b>execute</b> بيتحمل في الـ memory والـ CPU بينفذه أمر أمر. وتصليح الأخطاء المنطقية اسمه <b>debugging</b>.",
      "السطور اللي بتبدأ بـ <code>#</code> دي أوامر للـ <b>preprocessor</b>، والـ <code>#include</code> بتحط محتوى الملف مكانها.",
      "السطور الفاضية والمسافات الـ compiler <b>بيتجاهلها</b>، إلا اللي جوه الكلام بين علامات التنصيص."
     ]
    }
   ],
   "cards": [
    "البرنامج هو التعليمات المكتوبة اللي المبرمج عملها، والـ compiler بيترجمها لـ machine code.",
    "الشكل اللي الكمبيوتر بيخزن بيه التعليمات ويعالجها: أصفار ووحايد.",
    "خمس استخدامات: المتصفحات، التطبيقات الطبية، الـ embedded systems، أنظمة التشغيل، والـ compilers.",
    "السطر ده بيجيب محتوى ملف iostream عشان cin و cout يشتغلوا، ومن غير semicolon.",
    "كل عناصر الـ standard library متعلنة جوه namespace اسمه std، والسطر ده بيخليك تكتب cout على طول.",
    "التنفيذ بيبدأ من main، ولازم يكون في البرنامج function بالاسم ده.",
    "كلمة return بتخرج من الـ function، والصفر معناه إن البرنامج خلص بنجاح.",
    "رسالة للي بيقرا الكود: الـ compiler بيتجاهلها ومش بتكبّر حجم الـ executable.",
    "نوعين: سطر واحد بـ <code>//</code>، وكذا سطر بين <code>/*</code> و<code>*/</code>.",
    "اسم لمكان في الـ memory، ومحتواه ممكن يتغير وقت تشغيل البرنامج.",
    "الاسم المميز اللي بنديه للمتغير.",
    "القواعد الستة: (1) case sensitive. (2) كلمة واحدة. (3) من غير مسافات ورموز. (4) تبدأ بحرف أو underscore. (5) مش كلمة محجوزة. (6) ليها معنى.",
    "الـ declaration بيحدد نوع المتغير واسمه، زي <code>int a;</code>",
    "القيمة المجهولة اللي جوه المتغير قبل ما تديله قيمة.",
    "المدى للـ signed حوالي 2 مليار سالب وموجب، وللـ unsigned من صفر لحوالي 4 مليار.",
    "الـ float دقته حوالي 7 أرقام، والـ double حوالي 15 رقم ومداه أكبر بكتير.",
    "قيمتين بس: صح يعني 1، وغلط يعني 0.",
    "الـ char حرف واحد بين single quotes، والـ string كلام بين double quotes.",
    "الـ global بره كل الـ functions، والـ local جوه function أو block.",
    "قيمة ثابتة بكلمة <code>const</code>، ولازم تاخد قيمتها في سطر الإعلان نفسه.",
    "سبعة في الجدول، وأهمهم <code>\\n</code> لسطر جديد و<code>\\t</code> للـ tab و<code>\\\\</code> لطباعة backslash.",
    "الإدخال من الـ keyboard للـ memory، والإخراج من الـ memory للشاشة.",
    "بيربط الـ object code اللي طلع من الـ compiler بالمكتبات الجاهزة، ويطلع ملف الـ executable.",
    "بيتخزن رقمه 65 في byte واحد. والحرف الصغير رقمه 97."
   ],
   "qa": [
    "الصح كل اسم بيبدأ بحرف وفيه حروف وأرقام و underscore بس. والغلط: <code>Temp?</code> و<code>W#d</code> و<code>Modern-Acadmy</code> فيهم رموز خاصة، و<code>‎10rate</code> و<code>1233</code> بيبدأوا برقم، و<code>cin</code> و<code>int</code> كلمات محجوزة.",
    "الفكرة: اقرا الدرجتين كـ <code>float</code>، اقسم واضرب في 100، واطبع. اوعى تكتب <code>100%</code> لأنها syntax error، واوعى تستخدم <code>int</code> لأن القسمة هتطلع صفر.",
    "اقرا الطول والعرض، والمربع الطول في نفسه، والمستطيل الطول في العرض. لو الأرقام 5 و3 يبقى الناتج 25 و15.",
    "استخدم <code>sqrt</code> وماتنساش تعمل include لـ <code>math.h</code> (أو <code>cmath</code>)، من غيرها الـ compiler مش هيعرف الدالة.",
    "الساعة 3600 ثانية والدقيقة 60. مثال للمراجعة: ساعة و20 دقيقة و45 ثانية:<span class=\"ltr\">3600 + 1200 + 45 = 4845</span>",
    "خمس غلطات: (1) الـ const من غير قيمة. (2) ناقص semicolon. (3) السهم مع cin لازم <code>&gt;&gt;</code>. (4) غلطة منطقية: لازم تضرب في نصف القطر مرتين. (5) النص بين double quotes. ولو نصف القطر 2 الناتج 12.56.",
    "الـ compiler شايف <code>\\n</code> سطر جديد، فبيطبع <code>C:</code> وتحتها <code>ew</code>. عشان تطبع الـ backslash نفسها اكتبها مرتين <code>\\\\</code>.",
    "الـ global متعلن بره كل الـ functions، والـ local متعلن جوه function أو block ومعروف جواه بس. المثال بيطبع 7.",
    "الـ input stream من الجهاز للـ memory وبنستخدم <code>cin &gt;&gt;</code>، والـ output stream من الـ memory للشاشة وبنستخدم <code>cout &lt;&lt;</code>، والاتنين محتاجين iostream."
   ],
   "quiz": [
    [
     "الاسم ده بيبدأ برقم، والاسم لازم يبدأ بحرف أو underscore.",
     "الرمز # من الرموز الخاصة الممنوعة في الأسماء.",
     "الاسم ده صح: بيبدأ بحرف وفيه underscore ورقم بس.",
     "الشرطة دي علامة طرح، رمز خاص ممنوع. لو underscore كانت تنفع."
    ],
    [
     "مفيش حد أدنى لطول الاسم، حرف واحد زي a ينفع.",
     "الإجابة دي صح: كلمة int محجوزة لنوع بيانات، فماينفعش تبقى اسم متغير.",
     "الحروف الصغيرة مسموحة عادي، زي area.",
     "الأرقام اختيارية، واسم زي Ahmed صح من غير أي رقم."
    ],
    [
     "مفيش قيمة هنا، والثابت لازم ياخد قيمته وقت الإعلان.",
     "القيمة جت متأخر، والـ const ماينفعش تعمله assignment بعد الإعلان.",
     "ناقص نوع البيانات، الشكل الصح فيه const وبعدها النوع وبعدها الاسم.",
     "الإجابة دي صح: const والنوع والاسم والقيمة كلهم في statement واحد."
    ],
    [
     "الـ compiler بيتجاهل الـ comments، فمش بيوصل منها حاجة للـ executable.",
     "الإجابة دي صح: المحاضرة بتقول إن الـ comments مش بتكبّر حجم الـ executable file."
    ],
    [
     "الإجابة دي صح: كل اللي بين علامتي الـ block comment متجاهَل، فاللي بيتنفذ أول وآخر سطر.",
     "الـ block comment مش بينتهي مع السطر، بيكمّل لحد القفلة، فـ Three كمان متجاهلة.",
     "ده لو شلت علامات الـ comment، إنما الـ statements اللي جواها مش بتتنفذ.",
     "الجزء اللي في النص بس هو الـ comment، أول وآخر cout شغالين عادي."
    ],
    [
     "الـ cout الجديدة مش بتنزل سطر، لازم \\n أو endl.",
     "الإجابة دي صح: الطباعة بتكمل من نفس المكان، ومحدش كتب مسافة ولا سطر جديد.",
     "مفيش مسافة جوه أي علامات تنصيص، فمش هتظهر مسافة بين الكلمتين.",
     "الـ cout التانية مش بتمسح الأولى، الاتنين بيفضلوا على الشاشة."
    ],
    [
     "كل اتنين backslash في الكود بيطلعوا واحدة بس على الشاشة.",
     "الـ backslash مش بتختفي، كتابتها مرتين هي طريقة طباعتها.",
     "ده ناتج الكتابة بـ backslash واحدة، لما \\n و\\t يتقروا escape.",
     "الإجابة دي صح: كل اتنين بيطبعوا واحدة، وباقي الحروف عادية."
    ],
    [
     "المتغير الـ local مش بيتصفّر لوحده، لازم تكتب الصفر بنفسك.",
     "الإعلان بيحجز مكان فعلًا، بس القيمة اللي جواه لسه مجهولة.",
     "الإجابة دي صح: من غير initialization القيمة مجهولة واسمها garbage.",
     "حرف x هو اسم المكان مش محتواه، والـ int بيشيل رقم."
    ],
    [
     "الإجابة دي صح:<span class=\"ltr\">10800 + 300 + 10 = 11110</span>",
     "هنا الساعات اتضربت في 60 بدل 3600.",
     "هنا الدقايق اتجمعت من غير ما تتضرب في 60.",
     "هنا نسيت تجمع العشر ثواني اللي في الآخر."
    ],
    [
     "ده لو a خدت 7، لكن cin بتملا بالترتيب المكتوب و b مكتوبة الأول.",
     "الإجابة دي صح: الـ b خدت 7 والـ a خدت 4، فالناتج <bdi dir=\"ltr\">4 - 7 = -3</bdi>.",
     "الـ 11 مجموع الرقمين، والكود بيطرح.",
     "العملية مش بين quotes، فبتتطبع قيمتها مش حروفها."
    ],
    [
     "الـ main نفسها function، فالمتعلن جواها يبقى local.",
     "المتغير اللي جوه block يبقى local للـ block ده بس.",
     "ملف iostream فيه تعريفات الإدخال والإخراج، مش متغيرات برنامجك.",
     "الإجابة دي صح: في جسم الـ source code بره كل الـ functions."
    ],
    [
     "أكبر قيمة للـ signed int حوالي 2.1 مليار، أقل من المطلوب.",
     "الـ bool له قيمتين بس، واحد أو صفر.",
     "الإجابة دي صح: المدى من صفر لحد 4294967295 والرقم جواه.",
     "الـ char لحرف واحد بس، صغير جدًا على الرقم ده."
    ],
    [
     "الإجابة دي صح: من الجهاز للـ memory يبقى إدخال، و cin هي اللي بتقراه.",
     "الإخراج عكس الاتجاه، من الـ memory للشاشة.",
     "الـ escape sequence هي backslash بعدها حرف جوه النص، زي \\n.",
     "الـ namespace مكان بتتعلن فيه الأسماء، زي std."
    ],
    [
     "فيه اتنين: حرف B الكبير، والـ semicolon الناقصة.",
     "الإجابة دي صح: الـ B مش متعلنة لأن اللغة case sensitive، وسطر cout ناقصه semicolon.",
     "سطرين بس هما الغلط، إعلان المتغيرات واتجاه الأسهم سليم.",
     "البرنامج مش هيعمل compile أصلًا، فيه غلطتين syntax."
    ],
    [
     "السطر التاني شال الـ 10 وحط 25، والمتغير بيحتفظ بآخر قيمة بس.",
     "أول price بين quotes فبتتطبع كنص مش كقيمة.",
     "مفيش علامة يساوي ولا مسافة جوه الـ quotes، فمش هيظهروا.",
     "الإجابة دي صح: النص بيتطبع زي ما هو، وبعده القيمة الحالية 25 على طول."
    ],
    [
     "دي نتيجة القسمة بس، والبرنامج بعدها بيضرب في 100.",
     "هنا القسمة معكوسة: الدرجة النهائية على درجة الطالب.",
     "الإجابة دي صح:<span class=\"ltr\">18 / 24 * 100 = 75</span>",
     "الصفر بيطلع لو المتغيرات int، وهنا هي float."
    ],
    [
     "ده بيشتغل قبل الـ compiler على السطور اللي أولها علامة الشباك.",
     "صح: بيجمع الـ object code مع المكتبات ويطلع الـ executable.",
     "ده بيترجم لـ object code بس، ولسه مش ملف كامل.",
     "ده لكتابة الكود وتعديله بس."
    ],
    [
     "ده 99، يعني حرف c الصغير.",
     "ده 65، يعني حرف A.",
     "صح: 67 هي 64 و 2 و 1.",
     "ده 69، يعني حرف E."
    ],
    [
     "قراية كلمة واحدة دي شغل cin اللي بتقف عند أول مسافة ‡.",
     "الـ getline بتقرا السطر كله بالمسافات لحد ما المستخدم يدوس Enter. الدالة دي مش في السلايدات، بس موجودة في مذكرة المادة، فاحفظها.",
     "الطباعة شغل cout، لكن getline بتقرا.",
     "الـ getline بتخزن نص في string مش أرقام ‡."
    ],
    [
     "الـ comment ينفع يتكتب في أي مكان وأي عدد مرات، والـ compiler بيتجاهله.",
     "مفيش أي حد لعدد الـ comments ولا مكانها."
    ],
    [
     "أسماء زي W#d في المحاضرة مش valid بسبب الرمز اللي فيها.",
     "اسم المتغير فيه حروف وأرقام و underscore بس، من غير مسافات ولا رموز."
    ],
    [
     "المتغير مكان واحد في الـ memory، والقيمة الجديدة بتمسح القديمة.",
     "عشان تخزن كذا قيمة مع بعض محتاج array مش متغير واحد."
    ],
    [
     "الـ void معناها مفيش قيمة أصلًا.",
     "النوع double بيخزن أرقام فيها كسر زي 19.54.",
     "الـ int بيشيل الكسر ويخليها 19.",
     "فيه نوع مناسب وهو double."
    ],
    [
     "الـ \\r بترجع لأول نفس السطر ‡.",
     "الـ \\n بتنزل سطر جديد.",
     "الـ \\a بتطلع صوت بس ‡.",
     "الـ \\t هي الـ tab وبتحرك الـ cursor كام مسافة."
    ],
    [
     "لو حطيت // مرة واحدة السطور اللي بعدها هتتنفذ عادي.",
     "علامة // لسطر واحد بس، ولو كذا سطر بنستخدم علامة الـ block."
    ],
    [
     "اللي قيمته ثابتة هو الـ constant مش الـ variable.",
     "المتغير قيمته بتتغير أثناء التشغيل، ومن هنا جه اسمه."
    ],
    [
     "نوع الـ bool مالوش غير قيمتين: true يعني 1 و false يعني 0.",
     "مفيش قيمة تالتة للـ bool عشان الجملة تبقى غلط."
    ],
    [
     "لغة <bdi dir=\"ltr\">C++</bdi> بتفرق بين الـ capital والـ small، يعني Sum غير sum.",
     "لو كانت غلط كان Sum و sum بقوا متغير واحد، وده مش بيحصل."
    ],
    [
     "أول اختيار بادئ بحرف وفيه حروف وأرقام و underscore بس، فماشي مع كل القواعد.",
     "بادئ بعلامة $ وهي من الرموز الممنوعة في المحاضرة.",
     "بادئ برقم 7، والاسم لازم يبدأ بحرف أو underscore.",
     "برضه بادئ برقم 7، ووجود الـ underscore في النص مش بيصلحه."
    ],
    [
     "الـ \\r بترجع الـ cursor لأول نفس السطر من غير ما تنزل سطر جديد ‡.",
     "الـ \\n معناها سطر جديد، وأي كلام بعدها بينزل على السطر اللي تحته.",
     "الـ \\a بتطلع صوت تنبيه بس، مش بتنزل سطر ‡.",
     "فيه إجابة صح فعلًا وهي \\n، فمينفعش نقول ولا واحدة."
    ],
    [
     "أي برنامج <bdi dir=\"ltr\">C++</bdi> لازم فيه main لأن التنفيذ بيبدأ منها.",
     "من غير main النظام مش هيلاقي مكان يبدأ منه."
    ],
    [
     "لو الحجم واحد مكانش double هيبقى أدق من float.",
     "كل نوع ليه حجم مختلف، مثلًا char بياخد 1 byte و int بياخد 4 و double بياخد 8 ‡."
    ],
    [
     "الاسم لازم يبدأ بحرف أو underscore، دي قاعدة في المحاضرة.",
     "البديل إنه يبدأ برقم أو رمز، والاتنين ممنوعين."
    ],
    [
     "لغة <bdi dir=\"ltr\">C++</bdi> بتفرق بين الـ capital والـ small، يعني Sum غير sum.",
     "لو كانت غلط كان Sum و sum بقوا متغير واحد، وده مش بيحصل."
    ],
    [
     "اتجاه السهم بيوضح: مع cin البيانات داخلة على المتغير.",
     "العلامة دي بتيجي مع cin للإدخال، والإخراج بالعلامة التانية مع cout."
    ],
    [
     "الطريقة دي صح بس لوحدها ناقصة، لأن فيه طريقة السطر الواحد كمان.",
     "ده خلط بين الطريقتين، وعلامة القفل مالهاش لازمة مع السطر الواحد.",
     "الطريقة دي صح بس لوحدها ناقصة، لأن فيه طريقة الـ block كمان.",
     "لغة <bdi dir=\"ltr\">C++</bdi> فيها طريقتين للـ comment: سطر واحد وكذا سطر، فالإجابة اللي بتجمع الاتنين هي الصح."
    ],
    [
     "كلمة Out مش موجودة في <bdi dir=\"ltr\">C++</bdi>، وكمان علامة قفل النص ناقصة.",
     "الصح cout حروفها small وبعدها علامتين الإخراج والكلام بين double quotes وفي الآخر semicolon.",
     "كلمة Cout بحرف capital مش معروفة، والنص من غير quotes.",
     "فيه جملة صح كاملة وهي الاختيار التاني."
    ],
    [
     "المحاضرة سمت الـ comment بالنص \"Non executable statement\"، والمذكرة كاتبة comment statements، فإجابتنا True. <b>لكن الإجابة المكتوبة للورقة دي بتقول False</b>، ودي كمان قاعدة اللغة الدقيقة ‡. اسأل الدكاترة بيعتمدوا أنهي واحدة.",
     "الإجابة المكتوبة اختارت دي، وبقواعد اللغة الدقيقة الـ comment مش statement ‡. بس السلايد والمذكرة الاتنين مسمينه statement."
    ],
    [
     "أول اختيار بادئ بحرف وفيه حروف وأرقام و underscore بس، فماشي مع كل القواعد.",
     "بادئ بعلامة $ وهي من الرموز الممنوعة في المحاضرة.",
     "بادئ برقم 7، والاسم لازم يبدأ بحرف أو underscore.",
     "برضه بادئ برقم 7، ووجود الـ underscore في النص مش بيصلحه."
    ],
    [
     "أي أمر بعد العلامة دي على نفس السطر مش هيتنفذ.",
     "الكلام اللي بعد // هو comment والـ compiler بيتجاهله."
    ],
    [
     "الـ cin والـ cout موجودين في iostream فلازم نعمله include.",
     "الـ headers التانية ليها شغل مختلف، زي cmath للرياضة."
    ],
    [
     "الاختيار ده مش باين في الصورة، بس الإجابة مش محتاجاه.",
     "مفيش نوع اسمه real في <bdi dir=\"ltr\">C++</bdi>، والأرقام اللي بكسر نوعها float أو double.",
     "النوع int موجود للأرقام الصحيحة.",
     "النوع double موجود للأرقام اللي بكسر."
    ],
    [
     "كل statement في <bdi dir=\"ltr\">C++</bdi> بتنتهي بـ semicolon.",
     "النقطة بتيجي جوه الأرقام العشرية.",
     "الـ comma بتفصل بين المتغيرات.",
     "الـ slash علامة القسمة."
    ],
    [
     "الـ void معناها مفيش قيمة.",
     "النوعين float و double بتوع الأرقام اللي بكسر، يعني floating point.",
     "مفيش نوع أساسي اسمه fixed ‡.",
     "الـ integral للأرقام الصحيحة زي int."
    ],
    [
     "الـ semicolon قفلت الجملة بعد A، فـ b بقت مش متعرفة. الصح نفصل بينهم بـ comma.",
     "الحروف الـ capital مسموحة عادي.",
     "ينفع تعرف كذا متغير في سطر واحد.",
     "فيه سببين غلط، فمينفعش كلهم."
    ],
    [
     "الـ semicolon بعد num1 خلت num2 مش متعرفة.",
     "المتغيرات من نفس النوع بنفصلها بـ comma وفي الآخر semicolon.",
     "النوع int مش مناسب لرقم بكسر، مع إن الـ compiler بيحوله لـ 5 ‡.",
     "النص محتاج double quotes، والـ single quotes لحرف واحد بس."
    ]
   ],
   "extra": [
    [
     "دي النسبة الحقيقية، لكن المتغيرين int فالكسر ضاع قبل الضرب.",
     "الإجابة دي صح: القسمة بين اتنين int بتطلع صفر، وصفر في 100 يفضل صفر.",
     "فيه ضرب في 100 بعد القسمة، والقسمة الصحيحة أصلًا شالت الكسر.",
     "الـ 45 قيمة mark بس، والمطبوع ناتج العملية كلها."
    ],
    [
     "الإجابة دي صح: الـ \\b رجّعت الـ cursor على حرف b واتكتب فوقه c.",
     "هنا اتجاهلت \\b، والـ cursor رجع خانة قبل ما c تتكتب.",
     "حرف b اللي بعد الـ backslash جزء من الـ escape، مش حرف بيتطبع.",
     "السطر الجديد محتاج \\n، إنما \\b دي backspace."
    ],
    [
     "حرف k اسم عادي وصحيح، مش كلمة محجوزة.",
     "مسموح تعمل block جوه function، القوسين الداخليين سليمين.",
     "المتغير k قيمته 3، وغياب القيمة أصلًا مش بيوقف الـ compile.",
     "الإجابة دي صح: الـ k معروفة جوه القوسين الداخليين بس، وسطر cout بره."
    ],
    [
     "تاني علامة تنصيص قفلت النص بدري، فـ Hi بقت بره والسطر مش هيعمل compile.",
     "الـ single quotes لحرف واحد بس، والنص عايز double quotes.",
     "الإجابة دي صح: كل \\\" بتطبع علامة تنصيص من غير ما تقفل النص.",
     "الـ escape character هو الـ backslash مش الـ slash، فالنص برضه بيتقفل بدري."
    ],
    [
     "البرنامج مش هيوصل للتشغيل، الـ compiler هيقف عند cout.",
     "الإجابة دي صح: تعريف cout جوه iostream، ومن غيره الاسم مجهول.",
     "الـ main بداية التنفيذ بس، مش بتجيب أي ملفات.",
     "السطر الجديد له علاقة بـ \\n، وهنا البرنامج أصلًا مش هيعمل compile."
    ],
    [
     "الإجابة دي صح: الـ char بياخد single quotes، و\"a\" بين double quotes يبقى string.",
     "كلمة true واحدة من قيمتين الـ bool، السطر سليم.",
     "الـ double بيخزن أرقام بكسور، فـ 2.5 مناسبة.",
     "الـ string بياخد نص بين double quotes زي المكتوب بالظبط."
    ],
    [
     "الـ float دقته حوالي 7 أرقام بس، فالباقي هيضيع.",
     "الـ int للأرقام الصحيحة بس ومش بيحتفظ بالكسر.",
     "الـ bool صح أو غلط بس، ماينفعش يخزن قياس.",
     "الإجابة دي صح: الـ double دقته حوالي 15 رقم، فالـ 12 في الأمان."
    ],
    [
     "العملية ماشية مع قواعد اللغة، فالبرنامج بيعمل compile ويشتغل.",
     "البرنامج اللي فيه syntax error مش بيشتغل، والرقم ده محتاج ضرب في 3600.",
     "الإجابة دي صح: بيشتغل بس بيطلع 1050 بدل 8130:<span class=\"ltr\">120 + 900 + 30 = 1050</span>",
     "ده الناتج الصحيح بـ 3600، والطالب ضرب الساعات في 60."
    ],
    [
     "بعد حرف m التاني فيه \\n، فآخر 4 بتنزل سطر تالت.",
     "الإجابة دي صح: الـ endl قفلت أول سطر، والـ \\n قفلت التاني.",
     "حرف m بين quotes نص، فبيتطبع الحرف مش القيمة.",
     "الـ endl والـ \\n الاتنين بينزلوا سطر، فمش هيبقى سطر واحد."
    ],
    [
     "الإجابة دي صح: الـ lab كاتب إن التشغيل بـ Ctrl+F5.",
     "الاختصار ده بيحفظ الملف بس، مش بيشغّل البرنامج ‡.",
     "الاختصار ده بينسخ النص المحدد، مالوش علاقة بالتشغيل ‡.",
     "الاختصار ده بيقفل الشاشة كلها ‡."
    ],
    [
     "لو حطيت quotes هتتطبع كلمة sum نفسها، مش ده سبب الـ error.",
     "المتغير اللي بيستلم الناتج بيتكتب على الشمال، فالسطر سليم.",
     "الـ cin تقدر تقرا كذا متغير في نفس السطر عادي.",
     "الإجابة دي صح: أول semicolon قفلت الإعلان، فـ sum مالهاش نوع. اكتب comma مكانها."
    ],
    [
     "ده محتاج getline عشان تقرا السطر كله بالمسافات.",
     "كلمة name من غير quotes، فبتتطبع القيمة مش الكلمة.",
     "الإجابة دي صح: الـ cin بتقف عند أول مسافة، فاللي اتخزن Ali بس ‡.",
     "الـ cin بتقرا من الأول، فبتاخد أول كلمة مش آخر كلمة."
    ]
   ]
  },
  "3": {
   "notes": [
    {
     "h": "علامة الـ assignment (=): الـ lvalue والـ rvalue وتتبع برنامج كامل",
     "pts": [
      "الـ <b>assignment operator</b> علامته <code>=</code> وشغلته إنه <b>يحط قيمة جديدة في variable</b>.",
      "اللي على شمال العلامة اسمه <b>lvalue</b> (يعني left value) واللي على يمينها اسمه <b>rvalue</b> (يعني right value). الـ lvalue <b>لازم يكون variable</b>، لكن الـ rvalue ينفع يكون constant أو variable أو ناتج عملية أو خليط منهم.",
      "يبقى السطرين دول error لأن الشمال مش variable:<pre>5 = a;\na + b = 9;</pre>",
      "أمثلة المحاضرة الأربعة:<pre>a = 5;\na = b;\na = 2+(b=5);\na = b = c = 5;</pre>في التالت b بتاخد 5 الأول وبعدين a بتاخد 2 زائد 5 يعني <b>7</b>. وفي الرابع التلاتة بياخدوا 5، والتنفيذ من اليمين للشمال ‡.",
      "برنامج المحاضرة، والـ comments بتوريك القيم بعد كل سطر (علامة ? يعني لسه قيمة مش معروفة):<pre>// assignment operator\n#include &lt;iostream&gt;\nusing namespace std;\nint main ()\n{\n  int a, b;   // a:?,  b:?\n  a = 10;     // a:10, b:?\n  b = 4;      // a:10, b:4\n  a = b;      // a:4,  b:4\n  b = 7;      // a:4,  b:7\n  cout &lt;&lt; \"a:\";\n  cout &lt;&lt; a;\n  cout &lt;&lt; \" b:\";\n  cout &lt;&lt; b;\n  return 0;\n}</pre>الناتج: <span class=\"ltr\">a:4 b:7</span>",
      "الفكرة المهمة: السطر <code>a = b;</code> <b>بينسخ</b> قيمة b في اللحظة دي بس. لما b تبقى 7 بعد كده، a بتفضل 4. والقيمة القديمة 10 ضاعت."
     ],
     "figH": {
      "cp-assign": "امشي مع a و b سطر سطر: علامة يساوي بتنسخ مرة واحدة"
     }
    },
    {
     "h": "العمليات الحسابية وقسمة الأعداد الصحيحة وباقي القسمة",
     "pts": [
      "العمليات الحسابية في الـ <bdi dir=\"ltr\">C++</bdi> <b>خمسة</b>: الجمع والطرح والضرب والقسمة والـ modulus (باقي القسمة). مثال لو x بـ 17 و y بـ 5:<pre>x+y = 22\nx-y = 12\nx*y = 85\nx/y = 3\nx%y = 2</pre>",
      "<b>قسمة الأعداد الصحيحة:</b> لو الطرفين int الناتج int، والكسر <b>بيتشال من غير تقريب</b>:<pre>31/3  = 10\n19/10 = 1\n3/6   = 0\n2/4   = 0</pre>",
      "علامة <b>%</b> بتجيب <b>باقي القسمة</b>. الـ 31 فيها عشر تلاتات وباقي 1، فالناتج 1. ولو الرقم الأول أصغر، هو نفسه الباقي:<pre>31%3 = 1\n3%6  = 3</pre>",
      "مثال المحاضرة:<pre>float a = 31/3;\nfloat b = 31%3;\nint   c = 31/3;\nint   d = 31%3;</pre>القيم الحقيقية:<pre>a = 10\nb = 1\nc = 10\nd = 1</pre>السلايد كاتبة إن a بـ 10.3 وده غلط، لأن 31 و 3 الاتنين int فالقسمة بتطلع 10 <b>قبل</b> ما تتخزن في الـ float. وكمان الـ cout بيطبع b على إنها 1 مش 1.00 ‡",
      "عشان تحافظ على الكسر خلي طرف منهم رقم عشري، والسطر ده بيطبع 10.3333 ‡<pre>float a = 31.0/3;\ncout &lt;&lt; a;</pre>",
      "علامة % بتشتغل مع <b>الـ integers بس</b>. لو طرف منها float أو double البرنامج مش هيعمل compile ‡",
      "تلات استخدامات هتقابلك في البرامج الجاية: (1) العدد زوجي لو <code>n % 2</code> طلعت 0. (2) آخر رقم في العدد بييجي من <code>n % 10</code>. (3) حذف آخر رقم بييجي من <code>n / 10</code>. مثال:<pre>472 % 10 = 2\n472 / 10 = 47</pre>",
      "الحساب بيتنفذ بس لو <b>بره</b> الـ quotes. لو x بـ 7، أول سطر بيطبع 14 والتاني بيطبع الكلام زي ما هو:<pre>cout &lt;&lt; x+x;\ncout &lt;&lt; \"x+x\";</pre>"
     ],
     "figH": {
      "cp-divmod": "القسمة بتعد المجموعات الكاملة، والباقي هو اللي فاضل"
     }
    },
    {
     "h": "برنامج المحاضرة: نمشي مع قيمة sum سطر سطر",
     "pts": [
      "المحاضرة بتسأل عن output برنامج بيغير <code>sum</code> خمس مرات. القاعدة: اليمين بيتحسب بالقيمة <b>القديمة</b> وبعدين الناتج بيتخزن مكانها.",
      "البرنامج بعد التصليح (بـ int):<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main( )\n{ int sum = 0;\n  cout &lt;&lt; \" the value of sum is\"\n       &lt;&lt; \" initially set to \"\n       &lt;&lt; sum &lt;&lt; endl;\n  sum = sum + 98;\n  cout &lt;&lt; \"sum is now: \"\n       &lt;&lt; sum &lt;&lt; endl;\n  sum = sum - 70;\n  cout &lt;&lt; \" sum is now: \"\n       &lt;&lt; sum &lt;&lt; endl;\n  sum = sum * 20;\n  cout &lt;&lt; \"sum is now : \"\n       &lt;&lt; sum &lt;&lt; endl;\n  sum = sum / 6;\n  cout &lt;&lt; \"sum is now:\"\n       &lt;&lt; sum &lt;&lt; endl;\n  sum = sum % 3;\n  cout &lt;&lt; \"sum is now:\"\n       &lt;&lt; sum &lt;&lt; endl;\n  return 0; }</pre>",
      "الناتج:<pre> the value of sum is initially\n set to 0\nsum is now: 98\n sum is now: 28\nsum is now : 560\nsum is now:93\nsum is now:0</pre>أول رسالة بتظهر على الشاشة في سطر واحد.",
      "السلايد معرفة sum على إنها float وبعدها كاتبة <code>sum % 3</code> وده <b>مش بيعمل compile</b> لأن % محتاجة integers. الحل int زي هنا، أو الـ function اللي اسمها fmod من الـ cmath. وكمان السلايد ناسية قفلة القوس في سطر الـ main وحاطة quotes مايلة، والصح quotes عادية ‡",
      "مع الـ float أول خمس قيم هيطلعوا زي تحت، والقسمة بتحافظ على الكسر لأن sum نفسها float:<pre>0\n98\n28\n560\n93.3333</pre>"
     ],
     "figH": {
      "cp-sumrun": "نفس الخمس سطور مرة بـ int ومرة بـ float"
     }
    },
    {
     "h": "أولوية العمليات: مين يتنفذ الأول",
     "pts": [
      "<b>قواعد الأولوية</b> في الجدول: الأقواس الأول، وبعدها الضرب والقسمة والباقي، وبعدهم الجمع والطرح. واللي في <b>نفس المستوى</b> بيتنفذوا من <b>الشمال لليمين</b>.",
      "نفس المستوى يعني من الشمال لليمين:<pre>10 - 4 - 3 = 6 - 3 = 3\n24 / 4 * 2 = 6 * 2 = 12</pre>يعني الضرب <b>مش</b> قبل القسمة، والجمع <b>مش</b> قبل الطرح.",
      "أقواس جوه أقواس، ابدأ باللي جوه خالص:<pre>2 * (3 + (8 - 2) / 2)\n2 * (3 + 6 / 2)\n2 * (3 + 3)\n12</pre>",
      "مثال المحاضرة، والأرقام تحت بتقول ترتيب التنفيذ. في الـ <bdi dir=\"ltr\">C++</bdi> لازم تكتب علامة الضرب بنفسك:<pre>z = p * r % q + w / x - y;\n  6   1   2   4   3   5</pre>الضرب الأول، وبعده الباقي، وبعده القسمة، وبعدها الجمع، وبعده الطرح، و<b>آخر حاجة</b> التخزين في z.",
      "نفس السطر بأرقام:<pre>p=7 r=3 q=4 w=20 x=5 y=2\n1) 7*3  = 21\n2) 21%4 = 1\n3) 20/5 = 4\n4) 1+4  = 5\n5) 5-2  = 3\n6) z    = 3</pre>",
      "جدول السلايد فيه العمليات الحسابية بس. ده ترتيب كل علامات المحاضرة، من الأعلى للأقل ‡<pre>1   ( )\n2   ++  --  !\n3   *  /  %\n4   +  -\n5   &lt;&lt;  &gt;&gt;   (cout, cin)\n6   &lt;  &lt;=  &gt;  &gt;=\n7   ==  !=\n8   &amp;&amp;\n9   ||\n10  ? :  =  +=  -=  ...</pre>"
     ],
     "figH": {
      "cp-precedence": "عملية عملية: جرّب سطور المحاضرة أو اكتب من عندك"
     }
    },
    {
     "h": "الأولوية جوه البرامج: أربع نواتج ومتوسط تلات أرقام",
     "pts": [
      "مثال المحاضرة، المطلوب الـ output:<pre>#include&lt;iostream&gt;\nusing namespace std;\nint main( )\n{\n  float a, b, c, d;\n  a = 8 + 2 * 3;\n  b = ( 5 * 2 - 3 ) / 6;\n  c = 5 * 2 - 3 / 6;\n  d = 4 + 2 / 4 * 8;\n  cout &lt;&lt; \"a=\" &lt;&lt; a &lt;&lt; endl\n       &lt;&lt; \"b=\" &lt;&lt; b &lt;&lt; endl;\n  cout &lt;&lt; \"c=\" &lt;&lt; c &lt;&lt; endl\n       &lt;&lt; \"d=\" &lt;&lt; d &lt;&lt; endl;\n  return 0; }</pre>",
      "الناتج:<pre>a=14\nb=1\nc=10\nd=4</pre>المتغيرات float، بس كل الأرقام اللي في العمليات int، فكل قسمة هنا قسمة صحيحة والكسر بيضيع. الخطوات في الجدول.",
      "الأقواس بتغير الناتج: b و c فيهم نفس الأرقام، بس الأولى طلعت 1 والتانية 10. ولو كتبت 6.0 بدل 6 كانت b هتطلع 1.16667 ‡",
      "<b>متوسط تلات أرقام.</b> الدرجات 8.5 و 12.0 و 9.0، والسطر ده <b>غلط</b>:<pre>avg = grade1 + grade2\n      + grade3 / 3.0;</pre>لأن grade3 بس هي اللي بتتقسم، فالناتج 8.5 زائد 12 زائد 3 يعني <b>23.5</b>.",
      "السطر <b>الصح</b> محتاج أقواس عشان الجمع يحصل الأول: المجموع 29.5 وعلى 3.0 يطلع <b>9.83333</b>.<pre>#include&lt;iostream&gt;\nusing namespace std;\nint main( )\n{\n  float avg;\n  float grade1, grade2, grade3;\n  grade1 = 8.5;\n  grade2 = 12.0;\n  grade3 = 9.0;\n  avg = (grade1 + grade2\n         + grade3) / 3.0;\n  cout &lt;&lt; \"the average is \"\n       &lt;&lt; avg;\n  return 0; }</pre>"
     ]
    },
    {
     "h": "علامات التجميع (compound assignment)",
     "pts": [
      "لما تحب تغير قيمة variable <b>بعملية على القيمة اللي متخزنة فيه دلوقتي</b> بتستخدم الـ <b>compound assignment operators</b>. السلايدات مسمياها كمان accumulation operators.",
      "مثال المحاضرة:<pre>// compound assignment operators\n#include &lt;iostream&gt;\nusing namespace std;\nint main ( )\n{\n  int a, b = 3;\n  a = b;\n  a += 2;  // same as a = a+2\n  cout &lt;&lt; a;\n  return 0;\n}</pre>الناتج <b>5</b> لأن a خدت 3 وبعدين زادت 2.",
      "مثال على الخمس علامات بالتتبع:<pre>int x = 20;\nx += 4;   // 24\nx /= 5;   // 4  (24/5)\nx *= 3;   // 12\nx %= 7;   // 5\nx -= 8;   // -3\ncout &lt;&lt; x;</pre>الناتج <bdi dir=\"ltr\">-3</bdi>. خد بالك إن 24 على 5 طلعت 4 لأنها قسمة صحيحة، وباقي 12 على 7 هو 5.",
      "اليمين كله بيتحسب الأول، يعني السطرين دول نفس المعنى، ولو x بـ 5 هتبقى 25 مش 13 ‡<pre>x *= 2 + 3;\nx = x * (2 + 3);</pre>",
      "اكتب العلامتين لازقين وبالترتيب ده. أول سطر تحت فيه مسافة فمش بيعمل compile، والتاني معناه إن a تاخد 15 والقيمة القديمة تضيع ‡<pre>x + = 2;\na =+ 15;</pre>",
      "جدول السلايد كاتب <code>Sum</code> مرة و <code>sum</code> مرة. الـ <bdi dir=\"ltr\">C++</bdi> بتفرق بين الكبير والصغير، فاكتب الاسم بنفس الشكل دايمًا."
     ]
    },
    {
     "h": "الزيادة والنقصان: الـ prefix والـ postfix",
     "pts": [
      "علامة <b>الزيادة</b> <code>++</code> وعلامة <b>النقصان</b> <code>--</code> بيزودوا أو ينقصوا قيمة الـ variable <b>بواحد بس</b>، وهما زي <code>+=1</code> و <code>-=1</code> بالترتيب.",
      "التلات سطور دول نفس الشغل، كل واحد بيزود C بواحد:<pre>C++;\nC += 1;\nC = C + 1;</pre>",
      "ممكن تكتبها <b>prefix</b> يعني قبل اسم الـ variable زي <code>++a</code> أو <b>suffix</b> يعني بعده زي <code>a++</code>. والـ suffix اسمه كمان <b>postfix</b> ‡",
      "الـ <b>prefix</b> زي <code>++a</code>: القيمة بتزيد <b>قبل</b> ما التعبير يتحسب. غيّر الأول وبعدين استخدم.",
      "الـ <b>suffix</b> زي <code>a++</code>: القيمة القديمة بتتستخدم في التعبير، <b>وبعدين</b> الـ variable يزيد. استخدم الأول وبعدين غيّر.",
      "مثالين المحاضرة:<pre>B = 3;\nA = ++B;   // A=4, B=4</pre><pre>B = 3;\nA = B++;   // A=3, B=4</pre>في الأول B زادت قبل ما تتنسخ، وفي التاني اتنسخت وبعدين زادت. <b>في الحالتين B بقت 4</b>، والفرق في A بس.",
      "لو العلامة لوحدها في السطر، <code>a++;</code> و <code>++a;</code> نفس النتيجة. الفرق بيظهر بس لما القيمة بتتستخدم في نفس السطر ‡"
     ],
     "figH": {
      "cp-prepost": "غيّر الأول ولا استخدم الأول؟ ركّب سطر الامتحان بنفسك"
     }
    },
    {
     "h": "تتبع ++ و -- زي أسئلة الامتحان",
     "pts": [
      "<b>طريقة التتبع:</b> (1) لو العلامة قبل الاسم غيّر الـ variable دلوقتي. (2) احسب السطر بالقيمة الحالية. (3) لو العلامة بعد الاسم غيّره في الآخر. الجدول بيبدأ كل سطر من جديد وقيمة a فيه <b>8</b>.",
      "الطباعة بنفس الفكرة:<pre>int n = 4;\ncout &lt;&lt; n++ &lt;&lt; endl; // prints 4\ncout &lt;&lt; n &lt;&lt; endl;   // prints 5\ncout &lt;&lt; --n &lt;&lt; endl; // prints 4</pre>",
      "<b>سطر الميدترم المشهور.</b> لو x بـ 6:<pre>cout &lt;&lt; x++ &lt;&lt; --x;</pre>أول جزء بيطبع 6 القديمة و x تبقى 7، والتاني بينقصها لـ 6 ويطبعها. الشاشة فيها <b>66</b> لازقين لأن مفيش حاجة بتطبع مسافة.",
      "ليه بنحذر منه: السطر ده بيغير x مرتين في جملة واحدة. الترتيب من الشمال لليمين مضمون بس من <bdi dir=\"ltr\">C++17</bdi>، وقبل كده النتيجة مش محددة. الامتحانات بتستخدمه وعايزة الحل من الشمال لليمين، والـ g++ بيطلع نفس الحل ‡",
      "في برامجك إنت غيّر الـ variable مرة واحدة في الجملة واكتبها على سطرين:<pre>cout &lt;&lt; x++ &lt;&lt; endl;\ncout &lt;&lt; --x;</pre>"
     ]
    },
    {
     "h": "علامات المقارنة والمساواة",
     "pts": [
      "عشان تقارن بين تعبيرين بتستخدم <b>relational and equality operators</b>. النتيجة <b>Boolean</b> يعني يا إما <b>true</b> يا إما <b>false</b>.",
      "عندنا أربع علامات relational وعلامتين equality زي تحت. العلامة اللي من حرفين بتتكتب من غير مسافة في النص.<pre>relational:  &gt;   &lt;   &gt;=   &lt;=\nequality:    ==  !=</pre>",
      "أمثلة بأرقام، وخد بالك إن <code>&gt;=</code> بتقبل التساوي:<pre>(7 == 5)   // false\n(5 &gt; 4)    // true\n(3 != 2)   // true\n(6 &gt;= 6)   // true\n(5 &lt; 5)    // false</pre>",
      "ينفع أي تعبير صحيح. لو a بـ 2 و b بـ 3 و c بـ 6:<pre>(a == 5)      // false: 2 is not 5\n(a*b &gt;= c)    // true:  6 &gt;= 6\n(b+4 &gt; a*c)   // false: 7 &gt; 12\n((b=2) == a)  // true:  2 == 2</pre>",
      "آخر مثال فيه <code>(b=2)</code> ودي <b>assignment</b> مش مقارنة: b بقت 2 وبعدين اتقارنت بـ a. وبعد السطر ده b قيمتها 2 مش 3.",
      "الحساب بيتنفذ <b>قبل</b> المقارنة. والـ cout بيطبع الـ true على إنها <b>1</b> والـ false على إنها <b>0</b>، ولازم المقارنة تبقى بين قوسين ‡<pre>cout &lt;&lt; (a &gt; b);</pre>"
     ]
    },
    {
     "h": "برنامج المحاضرة: مقارنة بين رقمين",
     "pts": [
      "البرنامج بيقرا رقمين ويجرب عليهم الست علامات، كل علامة في <code>if</code> لوحدها:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main ( )\n{\n  int num1, num2;\n  cout &lt;&lt; \"Enter two integers, \"\n       &lt;&lt; \"and I will tell you \\n\"\n       &lt;&lt; \"the relationships \"\n       &lt;&lt; \"they satisfy: \";\n  cin &gt;&gt; num1 &gt;&gt; num2;\n  if ( num1 == num2 )\n    cout &lt;&lt; num1\n         &lt;&lt; \" is equal to \"\n         &lt;&lt; num2 &lt;&lt; endl;\n  if ( num1 != num2 )\n    cout &lt;&lt; num1\n         &lt;&lt; \" is not equal to \"\n         &lt;&lt; num2 &lt;&lt; endl;\n  if ( num1 &lt; num2 )\n    cout &lt;&lt; num1\n         &lt;&lt; \" is less than \"\n         &lt;&lt; num2 &lt;&lt; endl;\n  if ( num1 &gt; num2 )\n    cout &lt;&lt; num1\n         &lt;&lt; \" is greater than \"\n         &lt;&lt; num2 &lt;&lt; endl;\n  if ( num1 &lt;= num2 )\n    cout &lt;&lt; num1\n         &lt;&lt; \" is less than or\"\n         &lt;&lt; \" equal to \"\n         &lt;&lt; num2 &lt;&lt; endl;\n  if ( num1 &gt;= num2 )\n    cout &lt;&lt; num1\n         &lt;&lt; \" is greater than or\"\n         &lt;&lt; \" equal to \"\n         &lt;&lt; num2 &lt;&lt; endl;\n  return 0; // program ends\n}</pre>",
      "الـ <b>if statement</b> بتختبر الشرط. لو <b>true</b> الـ body بيتنفذ، ولو لأ <b>بيتساب</b>. ولو عايز أكتر من جملة في الـ body حطهم بين <b>braces</b> <code>{ }</code>.",
      "التلات تشغيلات في الجدول. كل مرة بتطلع <b>تلات سطور بالظبط</b>، لأن أي رقمين بيحققوا تلات شروط من الستة.",
      "في السلايد جملتين الأصغر والأكبر من غير مسافة في الآخر، فالرقم التاني هيطلع لازق في الكلام. هنا زودنا المسافة ‡"
     ],
     "figH": {
      "cp-sixtests": "رقمين وست اختبارات ودايمًا تلات سطور"
     }
    },
    {
     "h": "اللخبطة بين == و =",
     "pts": [
      "علامة <b>يساوي واحدة</b> <code>=</code> معناها <b>assignment</b>: بتحط اللي على يمينها في الـ variable اللي على شمالها. <b>العلامتين</b> <code>==</code> معناهم <b>equality</b>: بيسألوا هل الطرفين متساويين.",
      "الاختبار الصح:<pre>if ( payCode == 4 )\n  cout &lt;&lt; \"You get a bonus!\"\n       &lt;&lt; endl;</pre>هنا بنسأل هل payCode قيمتها 4، والـ bonus يتطبع في الحالة دي بس، وقيمتها مش بتتغير.",
      "الاختبار الغلط:<pre>if ( payCode = 4 )\n  cout &lt;&lt; \"You get a bonus!\"\n       &lt;&lt; endl;</pre>هنا payCode <b>بقت</b> 4، والـ 4 مش صفر فالشرط <b>true</b>. يعني الـ bonus <b>هيتطبع دايمًا</b> حتى لو القيمة كانت 1، والقيمة القديمة ضاعت.",
      "أي رقم مستخدم كشرط بيبقى true لو مش صفر و false لو صفر. فالشرط ده دايمًا false ‡<pre>if ( n = 0 )</pre>",
      "ده مش syntax error: البرنامج بيعمل compile عادي ويمكن يطلع warning بس، فهو <b>logic error</b> لازم تلاقيه بنفسك ‡"
     ],
     "figH": {
      "cp-bonus": "علامة يساوي واحدة ولا اتنين؟ شوف مين ياخد الـ bonus"
     }
    },
    {
     "h": "الـ logical operators: علامات AND و OR و NOT",
     "pts": [
      "الـ <b>logical operators</b> بنستخدمها عشان <b>نجمع شرطين أو أكتر</b>، أو <b>نعكس</b> نتيجة شرط. والنتيجة Boolean يا true يا false.",
      "التلات علامات بأمثلة المحاضرة:<pre>&amp;&amp;  AND   if (x&gt;y &amp;&amp; x&lt;=20)\n||  OR    if (x&gt;y || x&lt;30)\n!   NOT   if (!x)</pre>",
      "علامة <b>AND</b> بتطلع true لو <b>الاتنين</b> true بس، وأي حالة تانية false.",
      "علامة <b>OR</b> بتطلع true لو <b>واحد على الأقل</b> true، ومش بتبقى false غير لما <b>الاتنين</b> يبقوا false.",
      "علامة <b>NOT</b> <b>بتعكس</b> الشرط، يعني بترجع true لما الشرط يكون false.",
      "السلايدات راسمة كمان الـ logic gates: بوابة NOT بتطلع A وفوقها شرطة، وبوابة AND بتطلع AB، وبوابة OR بتطلع <bdi dir=\"ltr\">A+B</bdi>.",
      "عشان تختبر رقم جوه مدى اكتب شرطين زي أول سطر. الشكل الرياضي اللي في التاني بيعمل compile بس نتيجته غلط ‡<pre>(0 &lt; i) &amp;&amp; (i &lt; 5)\n0 &lt; i &lt; 5   // wrong test</pre>"
     ],
     "figH": {
      "cp-logicgate": "غيّر a و b وشوف البوابة وجدولها"
     }
    },
    {
     "h": "تمارين محلولة على الـ logical expressions",
     "pts": [
      "ترتيب الشغل: الأقواس، وبعدها الحساب، وبعده المقارنات، وبعدها AND، وبعدها OR ‡. الجدول حل التمارين التمانية بتاعة المحاضرة والقيم فيها:<pre>i = 3, k = 5, j = 0, m = -2</pre>",
      "في آخر تمرين 4 على 5 قسمة صحيحة بصفر، فالناتج 9، والـ 9 مش أصغر من 2 يبقى false.",
      "<b>المطلوب الـ output (1)</b> وقيمة i بـ 4:<pre>cout &lt;&lt; (14+4*4 &lt; 5*(4+3)- ++i);\n14+16 &lt; 5*7 - ++i\n30    &lt; 35 - 5\n30    &lt; 30     // false</pre>الناتج <b>0</b>، والـ prefix خلى i بـ 5 قبل ما تتستخدم.",
      "<b>المطلوب الـ output (2)</b> وقيمة i بـ 4 من الأول:<pre>cout &lt;&lt; (14+4*4 &gt;\n         5*(4+3) - i++ - 1);\n14+16 &gt; 5*7 - i++ - 1\n30    &gt; 35 - 4 - 1\n30    &gt; 30     // false</pre>الناتج <b>0</b>، والـ postfix استخدم 4 القديمة وبعدها i بقت 5. السلايد واقفة عند آخر مقارنة وناسية الـ semicolon.",
      "الـ 30 مش أصغر من 30 ومش أكبر منها، فالاتنين بيطبعوا 0. لو كانت العلامة فيها يساوي كانوا هيطبعوا 1."
     ],
     "figH": {
      "cp-logexp": "التمارين التمانية والـ outputs الاتنين خطوة خطوة"
     }
    },
    {
     "h": "الـ conditional operator (علامة ? :)",
     "pts": [
      "الـ <b>conditional operator</b> بيختبر شرط ويرجع <b>قيمة لو الشرط true</b> و<b>قيمة تانية لو false</b>. شكله:<pre>condition ? result1 : result2</pre>لو الشرط true بياخد <b>result1</b> اللي قبل النقطتين، ولو false بياخد <b>result2</b> اللي بعدهم.",
      "أمثلة المحاضرة:<pre>7==5 ? 4 : 3    // 3\n7==5+2 ? 4 : 3  // 4\n5&gt;3 ? a : b     // value of a\na&gt;b ? a : b     // the greater</pre>(1) السبعة مش 5 فالناتج 3. (2) السبعة بتساوي 5 زائد 2 فالناتج 4. (3) الشرط صح فبياخد قيمة a. (4) بيرجع الأكبر فيهم.",
      "برنامج المحاضرة (الأكبر من رقمين):<pre>// conditional operator\n#include &lt;iostream&gt;\nusing namespace std;\nint main ( )\n{\n  int a, b, c;\n  a = 2;\n  b = 7;\n  c = (a &gt; b) ? a : b;\n  cout &lt;&lt; c;\n  return 0;\n}</pre>الناتج <b>7</b> لأن الشرط false فـ c خدت b.",
      "<b>على شكل الميدترم</b> و m بـ 3:<pre>cout &lt;&lt; (m&lt;=3 ? m-8 : m+8);</pre>الشرط true لأن فيه تساوي، فالناتج <bdi dir=\"ltr\">-5</bdi>. ركز لو الرقمين <b>متساويين</b>: علامة الأكبر أو الأصغر لوحدها بتطلع false، ومعاها يساوي بتطلع true.",
      "جوه الـ cout لازم التعبير كله يبقى بين قوسين. السطر ده من غيرهم مش بيعمل compile لأن علامة الطباعة بتتنفذ قبل المقارنة ‡<pre>cout &lt;&lt; m&lt;4 ? m+1 : m-1;</pre>",
      "بيعمل شغل if و else صغيرين في سطر واحد، وهتشوف نفس الاختيار بـ if و else في المحاضرة 4."
     ],
     "figH": {
      "cp-ternary": "الشرط true ولا false: أنهي قيمة هتتطبع؟"
     }
    },
    {
     "h": "من المذكرة: خلط الأنواع، والـ casting، وقواعد الـ &amp;&amp; والـ ||",
     "pts": [
      "لو int و float اتقابلوا في نفس العملية، الـ int بيتحول لنسخة <b>float</b> وقت الحساب بس، والمتغير نفسه مبيتغيرش في الـ memory.",
      "الـ <b>casting</b> معناه إنك تطلب التحويل بنفسك: <code>static_cast&lt;float&gt;(count)</code>. بتحتاجه لما تقسم int على int وعايز الكسر.",
      "البرنامج بيطبع 42.5 وبعدها 3 وبعدها 3.25. التانية int على int فالكسر ضاع حتى لو هتتخزن في float. والتالتة حولنا الأول قبل القسمة.",
      "لازم التحويل يكون <b>قبل</b> القسمة. لو حولت الناتج بعد القسمة يبقى الكسر ضاع خلاص ‡.",
      "أفخاخ من جدول المذكرة: <code>4+2*3</code> بـ 10، و <code>(4+2)*3</code> بـ 18. و <code>0.5 (a+b)</code> غلط لأن علامة الضرب ناقصة. ومتوسط رقمين بيطلع صح بالكسر بس لو هما float.",
      "الـ &amp;&amp; والـ || <b>بيقفوا بدري</b>: أول ما النتيجة تتعرف، الباقي مش بيتحسب. لو شمال الـ &amp;&amp; غلط يبقى الكل غلط، ولو شمال الـ || صح يبقى الكل صح.",
      "ده بيحمي من القسمة على صفر: لو n بصفر، الجزء اللي فيه القسمة مش بيتنفذ أصلًا.",
      "قانون <b>De Morgan</b> عشان تعكس شرط: اعكس كل جزء، و<b>بدّل الـ &amp;&amp; بـ ||</b>. مثال: الدرجة السليمة من 0 لـ 100، فالدرجة الغلط هي <code>m &lt; 0 || m &gt; 100</code>. وده شرط الـ validation في برامج الفاينال."
     ]
    }
   ],
   "cards": [
    "علامة <code>=</code> بتحط القيمة اللي على اليمين في الـ variable اللي على الشمال.",
    "اللي على الشمال lvalue ولازم variable، واللي على اليمين rvalue وينفع رقم أو variable أو ناتج عملية.",
    "الأول b بتاخد 5، وبعدين a بتاخد 2 زائد 5 يعني 7.",
    "خمسة: جمع وطرح وضرب وقسمة وباقي القسمة.",
    "لو الطرفين int الناتج int والكسر بيتشال من غير تقريب.",
    "باقي القسمة، وللـ integers بس. باقي 31 على 3 هو 1.",
    "بيتخزن 10 لأن القسمة int قبل التخزين. لو عايز الكسر اكتب <code>31.0/3</code> ‡",
    "الأقواس الأول، وبعدها الضرب والقسمة والباقي، وبعدهم الجمع والطرح، ونفس المستوى من الشمال لليمين.",
    "الضرب، وبعده الباقي، وبعده القسمة، وبعدها الجمع، وبعده الطرح، والتخزين آخر واحد (السادس).",
    "لازم قوسين حوالين الجمع، من غيرهم آخر درجة بس هي اللي بتتقسم.",
    "بيعملوا عملية على القيمة المتخزنة دلوقتي في الـ variable ويخزنوا الناتج فيه.",
    "بيزودوا أو ينقصوا قيمة الـ variable بواحد بس.",
    "غيّر الأول وبعدين استخدم. في المثال A و B الاتنين بقوا 4.",
    "استخدم القديمة الأول وبعدين غيّر. في المثال A خدت 3 و B بقت 4.",
    "بيطبع 66 لازقين: 6 القديمة، وبعدين x تزيد وترجع 6 وتتطبع.",
    "أربع علامات للمقارنة، ونتيجتهم true أو false.",
    "علامتين: واحدة بتسأل متساويين، والتانية بتسأل مختلفين.",
    "الواحدة بتخزن، والاتنين بيقارنوا.",
    "بيخلي payCode بـ 4 والشرط دايمًا true لأن 4 مش صفر.",
    "الـ AND محتاجة الاتنين صح، والـ OR يكفيها واحد، والـ NOT بتعكس.",
    "في حالة واحدة بس: لما الاتنين يبقوا false.",
    "بيرجع اللي قبل النقطتين لو الشرط true، واللي بعدهم لو false.",
    "بيحول القيمة لـ float وقت الحساب، فالقسمة بتطلع بالكسر.",
    "اعكس كل جزء، وبدّل علامة AND بـ OR والعكس."
   ],
   "qa": [
    "بالترتيب: (1) true لأن الشرطين صح. (2) true لأن التاني صح. (3) false لأن الـ NOT عكست شرط صح. (4) true لأن 3 أصغر من 5. (5) false لأن الأول غلط. (6) true لأن الأول صح. (7) false لأن الاتنين غلط. (8) false لأن 4 على 5 بصفر فالناتج 9 وهو مش أصغر من 2.",
    "(أ) الشمال 30، واليمين 35 ناقص 5 يعني 30، والـ 30 مش أصغر من 30 فبيطبع 0. (ب) الشمال 30، واليمين 35 ناقص 4 ناقص 1 يعني 30، والـ 30 مش أكبر من 30 فبيطبع 0. وفي الحالتين i بقت 5.",
    "قيمة a هي 14. وقيمة b هي 1 لأن 7 على 6 قسمة صحيحة. وقيمة c هي 10 لأن 3 على 6 بصفر. وقيمة d هي 4 لأن 2 على 4 بصفر. الأرقام كلها int فالكسر بيضيع قبل التخزين.",
    "مع int القيم هي 0 وبعدها 98 وبعدها 28 وبعدها 560 وبعدها 93 وآخرها 0. مع float القسمة بتطلع 93.3333، وسطر الباقي مش بيعمل compile لأن % للـ integers بس ‡",
    "الاتنين بيزودوا a بواحد. الـ prefix بيزود الأول وبعدين القيمة تتستخدم، والـ suffix بيستخدم القديمة وبعدين يزود. المثال وقيمة B بـ 3 في الحالتين:<pre>A = ++B;  // A=4, B=4\nA = B++;  // A=3, B=4</pre>",
    "الواحدة بتخزن قيمة اليمين في الشمال، والاتنين بيقارنوا الطرفين. في السطر ده payCode بتبقى 4، والـ 4 مش صفر فالشرط دايمًا true والرسالة بتتطبع كل مرة. الصح تكتب علامتين.",
    "(1) الأقواس الأول، والجواني قبل البراني. (2) الضرب والقسمة والباقي من الشمال لليمين. (3) الجمع والطرح من الشمال لليمين. في السطر: الضرب، وبعده الباقي، وبعده القسمة، وبعدها الجمع، وبعده الطرح، وفي الآخر التخزين في z.",
    "السطر الأول b بتاخد 5 و a تبقى 6. السطر التاني a بتزيد لـ 7 الأول وبعدين c تاخد 7. في الآخر a بـ 7 و b بـ 5 و c بـ 7.",
    "الفكرة إن الشرط بيختار الأكبر:<pre>int a, b;\ncin &gt;&gt; a &gt;&gt; b;\nint max = (a &gt; b) ? a : b;\ncout &lt;&lt; \"Max = \" &lt;&lt; max;</pre>لو دخلت 4 و 9 هيطبع <span class=\"ltr\">Max = 9</span>"
   ],
   "quiz": [
    [
     "كأن a مربوطة بـ b، والحقيقة إنها نسخة مرة واحدة بس.",
     "كده نسيت سطر النسخ اللي شال الـ 10 وحط 4.",
     "دي القيم قبل آخر سطر، وبعده b بقت 7.",
     "صح. الـ a نسخت 4 وبعدها b لوحدها بقت 7."
    ],
    [
     "القيم معكوسة، الـ 5 راحت لـ b والمجموع راح لـ a.",
     "صح. الأول b بتاخد 5 وبعدين a بتاخد 2 زائد 5.",
     "القوس له قيمة 5 بتتجمع على الـ 2، فـ a مش هتبقى 2.",
     "الـ 7 راحت لـ a بس، و b واخدة 5 من جوه القوس."
    ],
    [
     "صح. الـ 31 فيها عشر تلاتات والباقي 1.",
     "الـ 10 ناتج القسمة، والمطلوب هنا الباقي.",
     "ده ناتج قسمة عشرية، وعلامة % بتجيب الباقي.",
     "الباقي صفر لو العدد بيقبل القسمة زي 30، لكن 31 بيسيب 1."
    ],
    [
     "ده لو كتبت كله في سطر واحد، لكن هنا كل سطر بيخلص ويتخزن قبل اللي بعده.",
     "ده 98 في 20، يعني سطر الطرح اتنسى.",
     "صح. القيم ماشية 98 وبعدها 28 وبعدها 560.",
     "الـ 28 هي القيمة بعد الطرح، ولسه فيه ضرب في 20."
    ],
    [
     "القسمة رقم 3 لأنها على يمين الضرب والباقي.",
     "الجمع رقم 4 لأنه بيستنى الضرب والباقي والقسمة.",
     "الضرب رقم 1 لأنه أول واحد من الشمال.",
     "صح. نفس مستوى الضرب، وبييجي بعده على طول من الشمال لليمين."
    ],
    [
     "ده لو كتبت 6.0، لكن 7 و 6 الاتنين int فالكسر ضاع.",
     "صح. القوس بـ 7، والـ 7 على 6 قسمة صحيحة بتطلع 1.",
     "ده لو مفيش أقواس، وده ناتج c في المثال مش b.",
     "الصفر يطلع لو اللي فوق أصغر من 6، وهو هنا 7."
    ],
    [
     "صح. الـ 2 على 4 بصفر، وصفر في 8 بصفر، يفضل 4.",
     "ده لو 2 على 4 بنص، لكن بين الـ integers بصفر.",
     "ده لو مشيت من الشمال من غير أولوية وبكسور.",
     "ده لو ضربت 4 في 8 الأول، والصح القسمة لأنها على الشمال."
    ],
    [
     "ده المتوسط الصح، بس محتاج قوسين حوالين الجمع.",
     "ده المجموع من غير قسمة، لكن آخر درجة بتتقسم.",
     "صح. القسمة الأول بـ 3، وبعدين 8.5 زائد 12 زائد 3.",
     "ده لو قسمت التانية ونسيت التالتة."
    ],
    [
     "ده ناتج الـ prefix اللي بيزود قبل النسخ.",
     "صح. الـ 3 اتنسخت الأول وبعدين B زادت لـ 4.",
     "النسخ صح، بس B بتزيد بعده ومش هتفضل 3.",
     "معكوسة، الزيادة بتحصل لـ B مش لـ A."
    ],
    [
     "قيمة a هي 2 مش 5 يبقى false.",
     "الحساب الأول: 7 و 12، والـ 7 مش أكبر من 12.",
     "الطرفين 6 يعني متساويين، فـ \"مش متساويين\" تبقى false.",
     "صح. الـ 6 أكبر من أو تساوي 6 لأن العلامة بتقبل التساوي."
    ],
    [
     "ده شغل العلامتين، لكن الواحدة بتخزن 4 ومش بتختبر القيمة القديمة.",
     "صح. القيمة بقت 4 وهي مش صفر، فالرسالة بتتطبع دايمًا."
    ],
    [
     "صح. التاني صح، والـ OR يكفيها واحد.",
     "الشرط جوه صح، والـ NOT عكسته لـ false.",
     "الأول غلط، والـ AND محتاجة الاتنين.",
     "الاتنين غلط، فالـ OR كمان false."
    ],
    [
     "ده يطلع مع الـ postfix لأن اليمين هيبقى 31، لكن الـ prefix خلى i بـ 5.",
     "الـ 30 قيمة كل طرف، واللي بيتطبع نتيجة المقارنة.",
     "صح. الطرفين 30، والـ 30 مش أصغر من 30 يعني 0.",
     "المعنى صح، بس الـ cout بيطبعها رقم 0 مش كلمة ‡"
    ],
    [
     "ده لو الشرط غلط، لكن 5 زائد 2 بـ 7 فالشرط صح.",
     "الـ 7 طرف في المقارنة، والناتج لازم 4 أو 3.",
     "الـ 1 نتيجة المقارنة لوحدها، وبعدها بنختار 4 أو 3.",
     "صح. الجمع الأول، والشرط true فبياخد القيمة الأولى."
    ],
    [
     "صح. الرقمين int فالقسمة طلعت 10 قبل التخزين.",
     "دي اللي مكتوبة في السلايد، بس الكسر ضاع قبل ما يتخزن ‡",
     "ده ناتج القسمة لو طرف منهم عشري زي 31.0.",
     "الـ 1 هو الباقي، والعلامة هنا قسمة."
    ],
    [
     "ده لو أخدت ناتج القسمة 3، لكن العلامة بتاخد الباقي 2.",
     "صح. الباقي 2، وفي 4 بـ 8، وناقص 3 بـ 5.",
     "الـ 8 قبل آخر سطر، ولسه هننقص 3.",
     "الـ 2 بعد أول سطر بس، ولسه فيه عمليتين."
    ],
    [
     "اللي جوه الـ quotes مش بيتحسب، بيتطبع زي ما هو.",
     "التانية بره الـ quotes فبتتحسب وتتطبع كرقم.",
     "صح. الكلام اتطبع زي ما هو، واللي بره اتحسب 18.",
     "كده نسيت الكلام اللي بين الـ quotes."
    ],
    [
     "ده مع الـ prefix، لكن الـ postfix بيطبع القديمة.",
     "الـ k زادت بعد أول طباعة، فالتانية لازم تبقى الجديدة.",
     "معكوسة، الأول القديمة 4 وبعدها الجديدة 5.",
     "صح. طبع 4 وبعدين زادت فطبع 5."
    ],
    [
     "صح. الـ OR يكفيها واحد صح، فمش بتبقى false غير لو الاتنين غلط.",
     "جدول الـ OR فيه حالة false واحدة بس، وهي لما الاتنين false."
    ],
    [
     "أول قسمة int على int، فالكسر ضاع قبل ما يتخزن.",
     "صح: الأولى 3 والتانية بعد التحويل 3.5.",
     "التحويل خلى التانية تحتفظ بالكسر.",
     "العكس: التحويل موجود في التانية."
    ],
    [
     "العلامة اللي في النص متبدلتش، والشرط ده عمره ما يتحقق.",
     "كده بترفض 1 و 10 وهما مقبولين.",
     "ده صح مع أي رقم، فمش عكس الشرط.",
     "صح: اعكس كل مقارنة وبدّل AND بـ OR."
    ],
    [
     "الرقم 7 يطلع لو الشرط صح، وهو هنا غلط.",
     "الشرط 7 أصغر من 4 غلط، فبياخد القيمة اللي بعد النقطتين وهي b يعني 4.",
     "الصفر هو نتيجة المقارنة لوحدها، لكن هنا بنرجع a أو b.",
     "الجملة مكتوبة صح ومفيهاش أي error."
    ],
    [
     "الرقم 19 هو القيمة القديمة قبل الزيادة والقسمة.",
     "الـ prefix بيزود الأول فـ a بقت 20، وبعدين 20 على 2 يساوي 10.",
     "الرقم 21 معناه زودنا 2، وده مش اللي مكتوب.",
     "الرقم 18 معناه نقصنا، والعلامة هنا زيادة وبعدها قسمة."
    ],
    [
     "عشان تنقص 2 بتكتب x -= 2، لكن العلامتين دول operator واحد بينقص 1.",
     "علامة -- بتنقص واحد بس، مش اتنين."
    ],
    [
     "لو كانت من اليمين كان <bdi dir=\"ltr\">10 - 4 - 3</bdi> هيطلع 9، لكن الناتج الصح 3.",
     "العمليات اللي ليها نفس الأولوية بتتنفذ من الشمال لليمين."
    ],
    [
     "الـ prefix بينقص الأول وبعدين القيمة تتنسخ، فـ a بقت 19 و c خدت 19.",
     "الرقم 20 هو القيمة القديمة، وده يحصل مع a--.",
     "الرقم 21 معناه زيادة، والعلامة هنا نقصان.",
     "الرقم 18 معناه نقصنا 2، والعلامة بتنقص 1 بس."
    ],
    [
     "الـ compound assignment بيجمع عملية مع التخزين، زي += .",
     "ده تخزين عادي للقيمة 15 الموجبة.",
     "ده assignment عادي بينسخ b في a.",
     "دي مقارنة مش تخزين."
    ],
    [
     "السطر الأول بياخد قيمة x ويزود عليها 1 ويخزنها تاني في x.",
     "الشمال بتاع علامة = لازم يكون متغير، و 1+x تعبير مش متغير، فده compilation error.",
     "علامة := مش موجودة في <bdi dir=\"ltr\">C++</bdi> أصلًا.",
     "ده بيخزن القيمة 1 في x ويمسح القديمة، والصح علامة += مش العكس."
    ],
    [
     "الرقم 6 مالوش علاقة بـ 15 ناقص واحد.",
     "الرقم 7 نص الـ 15 تقريبًا، ومفيش قسمة هنا.",
     "الرقم 8 مش ناتج إنقاص 15 مرة واحدة.",
     "الـ prefix بينقص الأول وبعدين القيمة تتنسخ، فـ a بقت 14 و c خدت 14."
    ],
    [
     "الأقواس دايمًا بتتنفذ الأول.",
     "الـ assignment آخر حاجة بتتنفذ.",
     "الضرب بييجي بعد الأقواس.",
     "الزيادة قبل الضرب والجمع، بس الأقواس قبلها."
    ],
    [
     "الرقم 13 يطلع مع ++a.",
     "الـ prefix بينقص الأول وبعدين القيمة تتنسخ، فـ a بقت 11 و c خدت 11.",
     "الرقم 12 القيمة القديمة، وده مع a--.",
     "الرقم 10 معناه نقصنا 2."
    ],
    [
     "الرقم 6 محتاج 4 مرات نقصان.",
     "الرقم 7 محتاج 3 مرات نقصان.",
     "الرقم 8 معناه نقصنا 2، والعلامة بتنقص 1.",
     "الـ prefix بينقص الأول وبعدين القيمة تتنسخ، فـ a بقت 9 و c خدت 9."
    ],
    [
     "في <bdi dir=\"ltr\">10 - 4 + 3</bdi> الطرح بيتنفذ الأول والناتج 9.",
     "الجمع والطرح ليهم نفس الأولوية، واللي على الشمال بيتنفذ الأول."
    ],
    [
     "الرقم 6 معناه نقصان، والعلامة هنا زيادة.",
     "الـ postfix بينسخ القيمة الأول فـ c تاخد 7، وبعدين a تبقى 8.",
     "الرقم 8 هو قيمة a بعد الزيادة مش c.",
     "الرقم 9 معناه زودنا 2."
    ],
    [
     "علامات AND و OR بتربط بين الشروط، واسمها logical operators.",
     "الـ equality بتقارن قيمتين زي == .",
     "الـ class member بتوصل لأجزاء الـ object.",
     "الـ comma بتفصل بين تعبيرات زي في الـ for."
    ],
    [
     "علامة ++ بتزود المتغير بواحد.",
     "دي مش علامة موجودة في <bdi dir=\"ltr\">C++</bdi>.",
     "دي كمان مش علامة موجودة.",
     "علامة الناقص للطرح مش للزيادة."
    ],
    [
     "علامة واحدة منها معناها العنوان.",
     "دي علامة OR.",
     "علامة AND هي <code>&amp;&amp;</code> وبتبقى true لو الشرطين صح.",
     "دي علامة الجمع."
    ],
    [
     "الرقم 6 يطلع مع a++.",
     "الـ prefix بيزود الأول فـ a بقت 7 و c خدت 7.",
     "الرقم 8 معناه زودنا 2.",
     "الرقم 9 معناه زودنا 3."
    ],
    [
     "الرقم ده مش بيطلع من أي خطوة، ومفيش قسمة.",
     "الضرب الأول يطلع 6، وبعدين 5 زائد 6 يساوي 11، وبعدين ناقص 2 يساوي 9.",
     "دي عمليات حسابية مش مقارنة.",
     "الرقم 3 معناه نسينا سطر الجمع."
    ]
   ],
   "extra": [
    [
     "الـ 7 آخر رقم، لكن إحنا شلناه الأول بالقسمة.",
     "الـ 8 رقم المئات، ومحتاج قسمة على 100.",
     "ده ناتج القسمة لوحدها، ولسه هناخد الباقي.",
     "صح. القسمة 482 وباقيها على 10 هو 2."
    ],
    [
     "الطرفين int فالناتج 4، ونوع avg مش بيفرق.",
     "صح. طرف منهم عشري فالكسر موجود.",
     "القوس بيطلع 4 الأول، وضربها في 1.0 متأخر.",
     "ده بيخزن الباقي وهو 1."
    ],
    [
     "صح. الحساب بالـ 5 القديمة يطلع 11، وبعدها a بقت 6.",
     "ده مع الـ prefix لأنه بيحسب بـ 6.",
     "الـ b صح، بس a نفسها بتزيد وتبقى 6.",
     "ده لو جمعت 2 و 1 الأول، والصح الضرب قبل الجمع."
    ],
    [
     "ده لو ضربت في 3 وبعدين زودت 2، والصح اليمين كله الأول.",
     "ده جمع كل الأرقام، لكن العلامة ضرب.",
     "صح. اليمين بـ 5، والـ 4 في 5 بـ 20 ‡",
     "الـ 5 هي اليمين بس، ولسه هتتضرب في x القديمة."
    ],
    [
     "الـ n فعلًا بقت 0، بس الصفر كشرط معناه false.",
     "ده مع علامتين، لكن الواحدة غيرت n لصفر.",
     "الشرط false فالكلمة دي مش هتتطبع، و n مبقتش 5.",
     "صح. اتخزن صفر، والصفر false فاشتغل الـ else ‡"
    ],
    [
     "أول شرط بس هو الصح، والـ AND محتاجة الاتنين، والـ NOT كمان طلعت false.",
     "صح. الجزئين طلعوا false، فالـ OR بصفر.",
     "الناتج هنا 1 أو 0، مش قيمة p.",
     "دي قيمة q، والتعبير ناتجه 1 أو 0 بس."
    ],
    [
     "صح. لازم الشرطين مع بعض، والعلامتين بيقبلوا 10 و 20.",
     "مع الـ OR أي رقم هيعدي، زي 50 لأنه أكبر من 10.",
     "المقارنة الأولى بتطلع 0 أو 1 وده دايمًا أصغر من 20 ‡",
     "كده الـ 10 والـ 20 نفسهم بره المدى."
    ],
    [
     "ده لو طرحت قبل الضرب الأخير، والضرب أولوية.",
     "ده لو أخدت ناتج القسمة 2 بدل الباقي 1.",
     "صح. الباقي 1، والقوس 5، وفي 2 بـ 10، والناتج 10.",
     "ده لو نسيت تضرب القوس في 2."
    ],
    [
     "الـ 7 للعدد الزوجي، والـ 15 فردي فالشرط غلط.",
     "ده لو جمعت 3 و 1 الأول، ومفيش أقواس.",
     "الـ 1 هو الباقي اللي في الشرط، مش الناتج.",
     "صح. الشرط غلط فأخدنا التانية: 45 زائد 1."
    ],
    [
     "الطباعة بتتنفذ قبل المقارنة، فالسطر مش بيعمل compile ‡",
     "صح. القوسين خلوا المقارنة الأول، والناتج 1 أو 0.",
     "ده نص بين quotes، بيتطبع زي ما هو من غير مقارنة.",
     "دي بتنسخ b في a وتطبعها، مش بتقارن."
    ],
    [
     "صح. الاتنين خدوا 3، وبعدها b لوحدها بقت 4.",
     "ده لو بدأت من الشمال، والتخزين بيمشي من اليمين.",
     "كده نسيت سطر زيادة b.",
     "زيادة b مش بتأثر على a و c، كل واحد له نسخته."
    ],
    [
     "ده الباقي الرياضي، بس العلامة دي مش بتقبل double ‡",
     "الـ <bdi dir=\"ltr\">C++</bdi> مش بيحول 7.5 لـ 7 من نفسه هنا.",
     "صح. علامة الباقي للـ integers بس، والـ d نوعها double ‡",
     "ده ناتج القسمة، والعلامة هنا باقي."
    ]
   ]
  },
  "4": {
   "notes": [
    {
     "h": "أنواع الـ selection statements التلاتة",
     "pts": [
      "الـ selection يعني البرنامج يختار ينفذ إيه. عندنا تلات أنواع: <code>if</code> بتنفذ أو تفوّت، و<code>if…else</code> بتختار واحد من اتنين، و<code>switch</code> بتختار واحد من كتير.",
      "الأسماء سهلة الحفظ: single عندها action واحد يتنفذ أو يتساب، و double بين اتنين مختلفين، و multiple بين كتير.",
      "المعمل قالها كده: لو عايز شوية أوامر تتنفذ بس لما شرط معين يتحقق، استخدم if أو switch."
     ]
    },
    {
     "h": "الـ if: الكتابة والـ block والـ flowchart والـ pseudocode",
     "pts": [
      "الـ <code>if</code> اسمها single-selection لأنها يا تنفذ الـ action يا تتجاهله. والـ action ممكن يكون أمر واحد، أو مجموعة أوامر جوه <code>{ }</code>.",
      "فيه شكلين للكتابة: أمر واحد بعد الشرط على طول، أو block بين القوسين <code>{ }</code> لو الأوامر أكتر من واحد. الشرط نفسه لازم يكون بين <code>( )</code>.",
      "هنا أمر واحد بس، فمش محتاجين أقواس. الطباعة بتحصل بس لو قيمة x هي 100.",
      "لو عايز أكتر من أمر يتبعوا الـ if، حطهم في block. الاتنين هنا يتنفذوا مع بعض أو يتسابوا مع بعض.",
      "من غير أقواس، الـ if بتمسك أول أمر بس، واللي بعده بيتنفذ دايمًا. المسافات في أول السطر شكل بس، الـ compiler مش بيبص عليها.",
      "في الـ flowchart الشرط جوه معين (diamond). لو True بندخل على جسم الـ if وبعدين نكمل، ولو False بنلف حواليه ونروح للأمر اللي بعد الـ if على طول.",
      "الـ pseudocode سطرين: الشرط، وتحته الـ action داخل شوية لجوه.",
      "مثال النجاح: لو الدرجة 60 أو أكتر يطبع passed، ولو أقل مش بيطبع أي حاجة، لأن مفيش else. وخد بالك إن 60 نفسها ناجح بسبب <code>&gt;=</code>."
     ],
     "figH": {
      "cp-if-braces": "أنهي سطور تبع الـ if؟"
     }
    },
    {
     "h": "برامج الـ if: رقم موجب وترتيب رقمين والقيمة المطلقة",
     "pts": [
      "البرنامج بيقرا رقم، ولو أكبر من صفر يطبعه. آخر سطر بره الـ if، فبيتطبع في كل الأحوال.",
      "مع 5 بيطبع السطرين، ومع <code>-5</code> بيطبع السطر الأخير بس. والصفر كمان بيتساب لأن الشرط <code>&gt; 0</code>.",
      "عشان نبدّل قيمتين محتاجين متغير تالت يشيل القيمة الأولى مؤقتًا، زي ما تبدّل كوبايتين محتاج كوباية فاضية.",
      "اتتبع بالترتيب: (1) نحفظ 9 في RememberValue1، (2) نحط 4 مكان الأولى، (3) نرجّع 9 في التانية. لو نسيت المتغير التالت، القيمتين هيبقوا 4 و 4 وتضيع الـ 9.",
      "الـ flowchart بيسأل: هل الرقمين مش مترتبين؟ لو أيوه يعمل التبديل، ولو لأ يعدّي، وفي الآخر الطريقين يتقابلوا والرقمين مترتبين.",
      "لو الرقم سالب نقلب إشارته بـ <code>value = -value</code> فيبقى موجب ونطبعه.",
      "مع <code>-8</code> الناتج 8. أما مع 8 مش بيطبع حاجة خالص، لأن الطباعة نفسها جوه الـ if. لو عايزها دايمًا، طلّع الـ <code>cout</code> بره القوس.",
      "السؤال في المعين: الرقم سالب؟ لو أيوه نعكس الإشارة، ولو لأ الرقم تمام زي ما هو. بعد نقطة التقابل الرقم أكيد مش سالب."
     ],
     "figH": {
      "cp-if-swap": "ترتيب رقمين: ليه محتاجين متغير تالت؟"
     }
    },
    {
     "h": "الـ if…else",
     "pts": [
      "الـ <code>if…else</code> اسمها double-selection لأنها بتختار بين اتنين actions مختلفين، ولازم واحد منهم يتنفذ.",
      "لو الشرط True ينفذ جسم الـ if ويفوّت الـ else، ولو False العكس. مستحيل الاتنين يتنفذوا سوا.",
      "لاحظ إن <code>else</code> ملهاش شرط بعدها. ولو الـ action أكتر من أمر لازم أقواس، سواء مع if أو مع else.",
      "هنا دايمًا فيه سطر هيتطبع: يا x is 100 يا x is not 100، حسب قيمة x.",
      "معين واحد وطالع منه سهمين: True لجسم الـ if و False لجسم الـ else، وبعدين الطريقين يتقابلوا. الفرق عن الـ if لوحدها إن طريق الـ False عليه شغل.",
      "نفس البرنامج بطريقتين. الـ conditional operator شكله: الشرط، وبعده <code>?</code> وقيمة الـ true، وبعدها <code>:</code> وقيمة الـ false. الدكاترة بيحبوا السؤال ده، فاحفظ الشكلين.",
      "الـ else اختيارية: ممكن تكتب if لوحدها عادي، لكن مينفعش else من غير if قبلها."
     ],
     "figH": {
      "cp-if-else": "الـ if والـ if…else والـ conditional operator بدرجة من عندك"
     }
    },
    {
     "h": "برامج الـ if…else",
     "pts": [
      "الرقم السري ثابت <code>const</code> فمحدش يقدر يغيره في البرنامج. المقارنة بـ <code>==</code> مش بـ <code>=</code>.",
      "جسم الـ if فيه أمرين، عشان كده الأقواس لازمة. وخد بالك إن 100 نفسها داخلة بسبب <code>&lt;=</code>، رغم إن العنوان بيقول أقل من 100.",
      "لو الأول أصغر، الـ Max هو التاني، وإلا يبقى الأول. ولو متساويين بيدخل الـ else، والنتيجة برضه صح.",
      "في الـ flowchart الطريقين بيحطوا قيمة في Max، فأي طريق نمشي فيه الـ Max بيطلع مظبوط.",
      "البرنامج ده بيعتبر الصفر positive لأن الشرط <code>&gt;= 0</code>. السطر الأخير بره الـ if…else فبيتطبع دايمًا.",
      "المعمل بيكتب الـ pseudocode بخطوات مرقمة، والـ IF لازم تتقفل بـ ENDIF. اتعود على الشكل ده لأنه المطلوب في المعمل.",
      "ترتيب الـ flowchart في الامتحان: بيضاوي للبداية والنهاية، ومتوازي أضلاع للإدخال والطباعة، ومعين للشرط، وعلى كل سهم اكتب Yes أو No.",
      "لو دخلت صفر في برنامج المعمل هيقول Negative وده غلط. عشان كده التمرين بيطلب تزود حالة الصفر، والحل في الجزء اللي جاي."
     ]
    },
    {
     "h": "الـ nested if…else والـ else if: أكتر من شرطين",
     "pts": [
      "لما الاختيارات تبقى أكتر من اتنين، بنرص شروط ورا بعض بـ <code>else if</code>.",
      "الشروط بتتجرب من فوق لتحت، وأول شرط True جسمه بس اللي يتنفذ والباقي كله يتساب. والـ else الأخيرة لو كل الشروط طلعت False.",
      "الـ pseudocode نفس الفكرة: كل شرط وتحته الـ action بتاعه.",
      "كل سهم False بيوديك للمعين اللي بعده، وآخر False بيوديك لجسم الـ else، وبعدين كله يتجمع تحت.",
      "تلات حالات محتاجين شرطين و else واحدة: أكبر من صفر، أصغر من صفر، والباقي أكيد صفر، فمش محتاجين نكتب له شرط.",
      "رسمة المعمل بتوريك الأسهم: مع 2 أول شرط، ومع 0 تاني شرط، ومع <code>-2</code> الـ else. وفي التلاتة بعد ما الجسم يخلص بننط على الكود اللي بعد السلسلة كلها.",
      "هنا الـ if التانية جوه الأولى فعلًا: الـ outer بتسأل الرقم مش صفر؟ والـ inner بتسأل موجب ولا لأ. لو صفر مش بندخل جوه خالص، بنروح للـ else الخارجية.",
      "لو فيه اتنين if ورا بعض و else واحدة من غير أقواس، الـ else بتاعت أقرب if ليها. حط أقواس وريّح نفسك."
     ],
     "figH": {
      "cp-if-sign": "موجب ولا سالب ولا صفر: تلات نسخ سطر سطر"
     }
    },
    {
     "h": "تحويل الدرجة لتقدير بالـ else if",
     "pts": [
      "الـ if الخارجية بتتأكد إن الدرجة بين 0 و 100 (validation)، وجواها سلسلة الـ else if بتحدد التقدير. لو الدرجة بره المدى بنروح للـ else الأخيرة ورسالة الغلط.",
      "جرّب الحدود دايمًا: 90 تقديرها A و 89 تقديرها B، و 70 تقديرها C و 69 راسب. أما 101 و <code>-1</code> فبيطلعوا رسالة إن الدرجة غلط.",
      "لما توصل للشرط التاني انت عارف إن الدرجة أقل من 90، فمش لازم تكتبها تاني.",
      "ابدأ بالأكبر. لو بدأت بـ <code>&gt;= 70</code> كل الناجحين هياخدوا C، لأن أول شرط صح هو اللي بيتنفذ.",
      "كود الـ slide فيه مسافة جوه <code>&gt;=</code> وعلامات تنصيص مايلة وناقصه <code>using namespace std;</code>، فلو نقلته زي ما هو مش هيشتغل. اكتب النسخة اللي فوق."
     ],
     "figH": {
      "cp-if-grade": "من الدرجة للتقدير: أول شرط true هو اللي بيكسب"
     }
    },
    {
     "h": "الـ switch: بتشتغل إزاي",
     "pts": [
      "الـ switch بتختار action من كتير حسب قيمة integer expression. الـ <code>int</code> والـ <code>char</code> ينفعوا، لكن الـ <code>float</code> مينفعش.",
      "لو بتقارن متغير واحد بقيم محددة، الـ switch أحسن: أسرع في الغالب وشكلها أوضح وأسهل في الفهم.",
      "كل <code>case</code> بعدها قيمة ثابتة وبعدها <code>:</code> مش <code>;</code>. ومتنساش <code>break;</code> في آخر كل case.",
      "الـ controlling expression هو اللي بين القوسين بعد كلمة switch. البرنامج يحسبه مرة ويقارن قيمته بكل case label.",
      "لما يلاقي case مطابقة يبدأ ينفذ من عندها، ويفضل ماشي لحد ما يقابل break أو آخر الـ switch.",
      "الـ default زي else الأخيرة: لأي قيمة ملهاش case. الدكاترة بينصحوا تكتبها دايمًا، خصوصًا لرسالة الغلط.",
      "جوه الـ case الواحدة تقدر تكتب أكتر من أمر من غير <code>{ }</code>، عكس الـ if.",
      "الـ break بتخرجك من الـ switch كلها على أول أمر بعدها، وبتمنع إنك تقع في الـ case اللي بعدها.",
      "من غير break بيبدأ من الـ case الصح ويكمل على كل اللي تحتها. مع 2 هيطبع كلمة Two وبعدها Three وبعدها Other، ومش هيطبع One لأنها فوق.",
      "معينات تحت بعض، كل واحد بيسأل القيمة تساوي الثابت ده؟ لو Yes ينفذ الـ block ويخرج، ولو No ينزل للي بعده، وآخر No يروح للـ Default code."
     ],
     "figH": {
      "cp-sw-break": "شيل الـ break وشوف الـ switch بتكمّل على اللي تحت"
     }
    },
    {
     "h": "الـ pseudocode بتاع الـ switch: جملة CASE من المعمل",
     "pts": [
      "احفظ الأربع كلمات بالترتيب: CASE وبعدها OF وبعدها OTHERS وبعدها ENDCASE.",
      "مفيش break في الـ pseudocode: كل condition ليها الـ sequence بتاعتها وخلاص، و OTHERS هي الـ default.",
      "الـ OTHERS اختيارية، والـ conditions في العادة أرقام أو حروف.",
      "مثال أيام الأسبوع: هنا 1 يعني Monday. في الامتحان اقرا السؤال الأول، لأنه ممكن يبدأ الأسبوع بيوم تاني زي Sunday.",
      "التحويل مباشر: كل رقم يبقى <code>case</code> ومعاه <code>break</code>، والـ OTHERWISE تبقى <code>default</code>."
     ],
     "figH": {
      "cp-sw-case": "الـ CASE في الـ pseudocode والـ switch في الكود: حتة حتة"
     }
    },
    {
     "h": "برنامج الـ switch الأول: آلة حاسبة",
     "pts": [
      "العملية متخزنة في متغير <code>char</code>، عشان كده كل case مكتوبة بين single quotes زي <code>'+'</code>.",
      "المستخدم دخل علامة الطرح، فالبرنامج نط على الـ case بتاعتها، وطبع الناتج، وبعدين break خرجته من الـ switch.",
      "لو شلت كل الـ break، بعد الطرح هيعمل ضرب وقسمة ويطبع رسالة الغلط كمان. الجمع لأ، لأنه فوق.",
      "القسمة هنا بكسور لأن الأرقام <code>float</code>. وعلامة <code>%</code> ملهاش case فبتروح للـ default.",
      "الـ flowchart بتاع المعمل فيه أربع معينات تحت بعض، كل Yes بتحسب result، والأربعة يتجمعوا على طباعة واحدة. وآخر No يطبع Bad op.",
      "القسمة على صفر محدش اتأكد منها في الـ slides. لو زودت if صغيرة جوه الـ case بتاعة القسمة يبقى حلك أحسن."
     ],
     "figH": {
      "cp-sw-calc": "شغّل flowchart الآلة الحاسبة بتاع المعمل"
     }
    },
    {
     "h": "برنامج الـ switch التاني: الدرجة لتقدير",
     "pts": [
      "الـ case مش بتاخد مدى، بتاخد قيمة واحدة. فالفكرة الذكية إننا نقسم على 10 قسمة صحيحة، فكل العشرة أرقام يبقوا رقم واحد.",
      "لاحظ الـ cases المتجمعة من غير break بينهم: 10 و 9 بينفذوا نفس الأمر، ومن 6 لـ 0 كلهم راسبين.",
      "هنا إحنا سايبين الـ break بمزاجنا عشان أكتر من قيمة تعمل نفس الحاجة.",
      "مع 85 القسمة بتدي 8 فالتقدير B. ومع 69 بتدي 6 فبيطبع You Fail.",
      "فيه غلطة: 105 على 10 بتدي 10 فياخد A، و <code>-5</code> بتدي صفر فيبقى راسب، والاتنين المفروض رسالة غلط. الحل إنك تحط الـ switch جوه if بتتأكد من المدى الأول."
     ],
     "figH": {
      "cp-sw-ten": "القسمة على 10 بتختار الـ case (وبتغلط مع 105)"
     }
    },
    {
     "h": "برنامج الـ switch التالت: عدد أيام الشهر",
     "pts": [
      "الشهور اللي ليها نفس العدد متجمعة مع بعض. وشهر 2 جواه if…else لأن عدد أيامه بيعتمد على السنة، فبنسأل عن السنة في الحالة دي بس.",
      "الـ slide اتأكدت من القسمة على 400 بس، فسنة 2024 هتطلع 28 يوم وده غلط. القاعدة الكاملة: تقبل القسمة على 4 ومتقبلش على 100، أو تقبل على 400.",
      "جرّب بنفسك: 2024 كبيسة، و 1900 لأ لأنها بتقبل على 100 ومش على 400، و 2000 كبيسة لأنها بتقبل على 400.",
      "لو دخلت شهر 5 مثلًا البرنامج مش هيسألك عن السنة أصلًا."
     ],
     "figH": {
      "cp-sw-month": "أيام الشهر: شرط السلايد وقاعدة السنة الكبيسة الكاملة"
     }
    },
    {
     "h": "تمارين المعمل محلولة",
     "pts": [
      "الشرط <code>!= 10</code> معناه أي رقم غير 10. كان ممكن تعملها بالعكس بـ <code>== 10</code> وتبدّل الرسالتين.",
      "باقي القسمة على 2: لو صفر يبقى زوجي، وإلا فردي. ده أشهر سؤال if…else في الامتحانات فاحفظه.",
      "متغير واحد وقيم محددة، يبقى switch هي الأنسب. وأي رقم تاني يروح للـ default.",
      "الشرطين لازم يتحققوا سوا فبنستخدم <code>&amp;&amp;</code>. حل المعمل كان من غير علامة يساوي، فاللي عنده 18 أو 30 بالظبط هيترفض. لو السؤال قال من 18 لـ 30 اكتب <code>&gt;=</code> و <code>&lt;=</code>.",
      "الـ if جوه if هنا بدل الـ <code>&amp;&amp;</code>: مش بنسأل السؤال التاني غير لو الأول اتحقق. ولازم else لكل واحدة عشان الرفض يتطبع في الحالتين.",
      "الـ <code>||</code> عشان نقبل الحرف كبير أو صغير، لأن <code>'A'</code> غير <code>'a'</code>. وخد بالك إن حل المعمل بدّل D و F عن اللي مكتوب في السؤال، فامشي على نص السؤال.",
      "اجمع الخمس درجات بين قوسين وبعدين اقسم على 5، واستخدم <code>float</code> عشان الكسور. بعد كده سلسلة else if من الأكبر للأصغر."
     ]
    },
    {
     "h": "طلّع الغلطة",
     "pts": [
      "فيه غلط بيوقف الـ compiler وده سهل يتلاقي، وفيه غلط بيعدّي ويطلع نتيجة غلط. أخطرهم أربعة: علامة <code>=</code> بدل <code>==</code>، والـ semicolon بعد الـ if، والمدى المكتوب على بعضه، ونسيان الـ break.",
      "جرّب تطلع الخمس غلطات بنفسك قبل ما تبص على الحل اللي تحت.",
      "الغلطات: (1) ناقص semicolon بعد تعريف mark، (2) اتجاه الأسهم مع cin، (3) علامة أكبر من أو يساوي مقلوبة، (4) أمرين بعد الـ if من غير أقواس، (5) كلمة else مكتوبة بحرف كبير.",
      "بعض الـ slides كاتبة <code>void main</code> وده قديم. في الامتحان اكتب <code>int main()</code> و <code>return 0;</code> وانت مطمن."
     ]
    },
    {
     "h": "واجب Lab 4 وتمارين المذكرة",
     "pts": [
      "واجب Lab 4: ارسم الـ <b>flowchart</b> واكتب الـ <b>pseudocode</b> لتلات برامج من الـ Lab: التيشيرت، وتقييم المنتج، والمنحة. كود الـ <bdi dir=\"ltr\">C++</bdi> بتاعهم في القسم بتاع تمارين الـ Lab.",
      "الأول التيشيرت بـ if: اقرا الرقم، واسأل هو غير 10 ولا لأ. الـ Yes تطبع تمام، والـ No تطبع محجوز، والسهمين يتقابلوا قبل النهاية.",
      "التاني تقييم المنتج بـ switch: سلسلة من 4 <b>diamonds</b> تحت بعض. كل Yes تروح لطباعة، وكل No تنزل للسؤال اللي بعده، وآخر No تطبع رقم غلط.",
      "التالت المنحة بـ if: نفس شكل الأول، والسؤال جوه الـ diamond إن السن من 18 لـ 30.",
      "أصغر رقم من 3: افترض إن الأول هو الأصغر وصحح بعد كده. استخدم <b>اتنين if منفصلين</b> مش else if، لأن لازم تقارن الرقمين.",
      "ترتيب الشروط مهم: ابدأ من طرف المدى. لو حطيت شرط الـ 50 في الأول، اللي جايب 90 هيقف عنده ويطلع pass بس."
     ]
    }
   ],
   "cards": [
    "التلات أنواع: <code>if</code> و <code>if…else</code> و <code>switch</code>.",
    "لو الشرط True ينفذ، ولو False يفوّت ويكمل اللي بعده.",
    "لازم واحد من الاتنين يتنفذ: الـ if لو True، والـ else لو False.",
    "بتختار action واحد من كتير حسب قيمة integer expression.",
    "الـ single هي if، والـ double هي if…else، والـ multiple هي switch.",
    "لو أكتر من أمر لازم block، ولو أمر واحد فالأقواس اختيارية.",
    "لأ، الـ else اختيارية. لكن مينفعش else من غير if.",
    "الترتيب ثابت: الشرط، وبعده علامة الاستفهام وقيمة الـ true، وبعدها النقطتين وقيمة الـ false.",
    "أول شرط True هو اللي بيكسب والباقي بيتساب، ولو مفيش يبقى الـ else.",
    "متنساش تقفل بـ ENDIF.",
    "اللي بين القوسين بعد كلمة switch، وقيمته بتتقارن بكل case.",
    "لما القيمة متطابقش أي case، زي الـ else الأخيرة.",
    "بتخرجك من الـ switch وبتمنع النزول على الـ case اللي بعدها.",
    "بيكمل على كل اللي تحت الـ case المطابقة من غير ما يقارن تاني.",
    "متغير واحد وقيم محددة يبقى switch. أما المدى زي أكبر من 90 فـ if.",
    "أربع كلمات، والـ OTHERS اختيارية وهي مقابل default.",
    "لازم متغير تالت يحفظ القيمة الأولى قبل ما نمسحها.",
    "القسمة الصحيحة على 10 بتحوّل كل مدى لرقم واحد ينفع في case.",
    "باقي القسمة على 2 لو صفر يبقى زوجي.",
    "تقبل على 4 ومش على 100، أو تقبل على 400. الـ slide كتبت 400 بس."
   ],
   "qa": [
    "العملية نخزنها في <code>char</code> والرقمين <code>float</code>، وبعدين switch على العملية وكل case بتطبع ناتجها ومعاها break. وزودنا if صغيرة تمنع القسمة على صفر، والـ default لأي علامة غلط.",
    "متغير واحد وتلات قيم ثابتة، يبقى switch بتلات cases. الـ default زيادة مننا لأي سنة تانية، والدكاترة بينصحوا بيها دايمًا.",
    "السؤال عايز تلات حاجات: الـ flowchart والـ pseudocode والكود. الفكرة كلها في الشرط <code>number % 2 == 0</code>. في الـ pseudocode علامة يساوي واحدة عادي، لكن في الكود لازم اتنين.",
    "زودنا <code>else if</code> للسالب، والـ else الأخيرة بقت للصفر. والأقواس لازمة لما يكون تحت الـ if أو الـ else أكتر من أمر.",
    "اجمع بين قوسين واقسم على 5، وبعدين سلسلة else if من الأكبر للأصغر. لو بدأت بالـ 60 كل الناجحين هياخدوا D.",
    "الشرطين مع بعض بـ <code>&amp;&amp;</code>. حل المعمل من غير علامة يساوي فبيرفض 18 و 30، والأدق إنك تدخّلهم.",
    "قارن بعدد الـ actions: الـ if عندها واحد يتنفذ أو يتساب، و if…else بين اتنين، و switch بين كتير وبتقارن قيمة صحيحة بثوابت.",
    "الـ break بتخرج من الـ switch، والـ default لأي قيمة ملهاش case. ولو شلت break هيكمل تنفيذ على كل اللي تحت.",
    "قيم محددة لمتغير واحد يبقى switch، زي رقم الشهر. أما المدى أو الكسور أو أكتر من متغير يبقى else if.",
    "القسمة الصحيحة بتحوّل كل عشر درجات لرقم واحد ينفع case. والعيب إن 105 بتتحسب 10 فتاخد A، فلازم if تتأكد من المدى الأول.",
    "اقرا الدرجة، وارفض الغلط الأول، وبعدين انزل من الأعلى للأقل بـ else if. الحدود 85 و 75 و 65 و 50 من عندنا لأن المذكرة مش محدداها، فاستخدم اللي في السؤال."
   ],
   "quiz": [
    [
     "السطر ده جوه الـ if، والرقم سالب فالشرط False والـ block كله بيتساب.",
     "الـ block اتساب، والسطر اللي بعده بره الـ if فبيتطبع مع أي رقم.",
     "الـ if بتتحكم في اللي بين القوسين بس، والسطر الأخير بره.",
     "السطرين بيظهروا مع بعض بس لو الرقم أكبر من صفر زي 5."
    ],
    [
     "ده ناتج الـ case بتاعة الجمع، والمستخدم دخل علامة طرح.",
     "دي رسالة الـ default، بتظهر بس لو مفيش case مطابقة.",
     "البرنامج نط على الـ case بتاعة الطرح وطبع الناتج، و break خرجته.",
     "الإشارة ضايعة: 2.3 أصغر من 4.5 فالناتج لازم يبقى سالب."
    ],
    [
     "صفر مش أكبر من صفر، فأول شرط طلع False.",
     "صفر مش أصغر من صفر، فالشرط التاني كمان False.",
     "طالما السلسلة آخرها else، لازم جزء واحد يتنفذ.",
     "الشرطين طلعوا False فالـ else هي اللي اتنفذت وطبعت إن الرقم صفر."
    ],
    [
     "من غير أقواس الـ if بتمسك أول أمر بس، فلو أكتر من أمر لازم نجمعهم.",
     "الأمر الواحد بيشتغل من غير أقواس عادي، فمش شرط دايمًا.",
     "الـ else ملهاش علاقة، المهم عدد الأوامر في كل جزء.",
     "الشرط مكانه بين <code>( )</code>، أما <code>{ }</code> فللأوامر."
    ],
    [
     "الأربعاء رقم 3 لأن العد بادئ من Monday برقم 1.",
     "العد كده: 1 الاتنين، 2 التلات، 3 الأربع، 4 الخميس.",
     "الـ CASE بتنفذ الـ sequence بتاعتها بس، التكملة دي بتحصل في الـ <bdi dir=\"ltr\">C++</bdi> من غير break.",
     "الرسالة دي لأي رقم بره من 1 لـ 7، و 4 جوه المدى."
    ],
    [
     "تقدر تكتب if زي ما انت عايز في البرنامج، الاسم بيتكلم عن الـ actions.",
     "الجسم ممكن يبقى block فيه أوامر كتير، وبرضه اسمها single.",
     "فيه action واحد بس يا يتنفذ يا يتساب، ومن هنا جه الاسم.",
     "الشرط ممكن يبقى فيه أكتر من متغير، وموضوع المتغير الواحد ده نصيحة استخدام الـ switch."
    ],
    [
     "هو اللي بين القوسين بعد كلمة switch، بيتحسب وبعدين يتقارن بالـ cases.",
     "دي اسمها case label، وهي اللي بنقارن بيها.",
     "الـ default فيها أوامر بتتنفذ لو مفيش تطابق، مش expression.",
     "الـ break ملهاش شرط، أول ما نوصلها بنخرج من الـ switch."
    ],
    [
     "الشرط اتحقق فلازم التبديل يحصل، و Value1 مش هتفضل 12.",
     "دي القيم بعد تاني خطوة بس، لسه الخطوة التالتة بترجّع 12.",
     "المتغير المؤقت بيشيل القيمة القديمة للأول وهي 12 مش 5.",
     "حفظنا 12، وبعدين الأول بقى 5، وبعدين التاني بقى 12."
    ],
    [
     "الشرط False فالـ A مش هتتطبع.",
     "من غير أقواس الـ if ماسكة أول أمر بس، والتاني بيتنفذ دايمًا.",
     "ده كان هيحصل لو الأمرين جوه أقواس، المسافات لوحدها مش كفاية.",
     "الـ A محتاجة x أكبر من 5، وهي بـ 3."
    ],
    [
     "أول شرط False، والتاني <code>&gt;= 80</code> بيشمل 80 نفسها فالتقدير B.",
     "الـ C بتتجرب بعد الـ B، والسلسلة وقفت خلاص عند B.",
     "الـ A محتاجة 90 أو أكتر، و 80 أقل.",
     "في الـ else if أول شرط صح بس اللي بيتنفذ، الاتنين مع بعض لو كانت if منفصلة."
    ],
    [
     "ده لو كان فيه break بعد الـ B، ومفيش.",
     "الـ break اللي بعد C خرجتنا قبل ما نوصل للـ default.",
     "دخلنا من case 2 وطبعنا B، ونزلنا على case 3 وطبعنا C، وبعدين break.",
     "الـ case 1 فوق المطابقة، والتنفيذ بينزل لتحت بس."
    ],
    [
     "الـ x اتغيرت، لأن علامة يساوي الواحدة بتخزن صفر فيها.",
     "صح إن x بقت صفر، بس الصفر معناه False فالـ else هي اللي اشتغلت.",
     "علامة <code>=</code> مش بتقارن، دي بتخزن وبتغير x.",
     "خزّنا صفر، وقيمة الشرط صفر يعني False، فاشتغلت الـ else وبعدها اتطبع صفر."
    ],
    [
     "لو الشرط True بناخد القيمة اللي قبل النقطتين، ولو False اللي بعدها.",
     "القيمتين متبدلين، فده بيطبع الأصغر.",
     "الرموز مكانها غلط، علامة الاستفهام الأول وبعدها النقطتين.",
     "ده بيطبع نتيجة المقارنة نفسها 1 أو 0 مش الرقم."
    ],
    [
     "القسمة بين int و int بتدي رقم صحيح، مفيش 7.9 هنا.",
     "القسمة الصحيحة بتدي 7، فبندخل case 7 وتقديرها C.",
     "القسمة الصحيحة بترمي الكسر ومش بتقرّب لفوق.",
     "الـ 9 ده باقي القسمة <code>%</code> مش ناتج القسمة."
    ],
    [
     "دي قاعدة الـ if والـ else، لكن الـ case مش محتاجة أقواس.",
     "الـ case بتاخد أوامر كتير من غير أقواس لحد الـ break."
    ],
    [
     "ده int عادي، وبرنامج أيام الشهر بيستخدمه.",
     "الـ char مسموح، والآلة الحاسبة شغالة بيه.",
     "الـ switch عايزة integer expression، والـ float مينفعش فيها.",
     "ده int، وبرنامج التقديرات بيستخدمه بعد القسمة على 10."
    ],
    [
     "متغير واحد وقيم ثابتة معروفة، ودي بالظبط شغلانة الـ switch.",
     "ده مدى بعلامة أكبر من، والـ case بتاخد قيمة ثابتة، فاستخدم if.",
     "هنا بنقارن متغيرين ببعض، والـ case لازم تبقى ثابت.",
     "ده مدى، وكمان الـ float مينفعش في الـ switch."
    ],
    [
     "اللي عنده 18 أو 30 بالظبط هيترفض، لأن علامة يساوي ناقصة.",
     "مع <code>||</code> أي سن هيتقبل، لأن أي رقم لازم يحقق واحد من الشرطين.",
     "بيشتغل بس غلط: أول مقارنة بتدي 0 أو 1، وده دايمًا أصغر من 30.",
     "لازم الشرطين سوا، وعلامة يساوي بتدخّل 18 و 30."
    ],
    [
     "جسم الـ if على سهم الـ True، والـ False لازم يعدّي من جنبه.",
     "بنفوّت الجسم ونكمل على الأمر اللي بعد الـ if.",
     "السهم اللي بيرجع للشرط ده loop مش selection.",
     "مفيش else في السؤال، الشكل ده بتاع if…else."
    ],
    [
     "الـ b أصغر من a فالقيمة بقت 1، والباقي اتنط.",
     "صح: بعد ما ياخد b مش بيبص على c خالص، فمع 4 و 3 و 1 هيطبع 3.",
     "هنا طبع 1 فعلًا، بس جرب 4 و 3 و 1 هتلاقيه غلط.",
     "القيمة بتبدأ 4 بس بتتغير لـ 1 قبل الطباعة."
    ],
    [
     "الـ conditional operator بيختار بين قيمتين حسب الشرط، زي if و else بالظبط.",
     "المحاضرة كتبت نفس مثال النجاح والرسوب بالطريقتين."
    ],
    [
     "مثال passed في المحاضرة فيه if بس من غير else.",
     "الـ if ممكن تيجي لوحدها، والـ else اختيارية."
    ]
   ],
   "extra": [
    [
     "ده لو الـ else تبع الـ if الأولى، بس هي تبع أقرب if ليها.",
     "الـ X محتاجة b أكبر من 3، وهي بـ 2.",
     "الشرط الأول True والتاني False، فالـ else القريبة طبعت Y وبعدها Z دايمًا.",
     "السطر الأخير بره كل الـ if، فالـ Z لازم تتطبع."
    ],
    [
     "أول شرط اتحقق على طول، فاتطبع C والباقي متجربش.",
     "شرط الـ 90 في الآخر، والبرنامج مش هيوصله أصلًا.",
     "ده لو كانوا تلات if منفصلين، لكن else if بتقف عند أول صح.",
     "الدرجة محققة أول شرط، فأكيد فيه حاجة هتتطبع."
    ],
    [
     "دي نتيجة الـ else if، لكن هنا كل if بتتجرب لوحدها.",
     "الدرجة أقل من 90 فالـ A مش هتتطبع.",
     "شرط الـ 80 كمان اتحقق، فالـ B هتتطبع قبلها.",
     "أول شرط False، والتاني والتالت الاتنين True فاتطبعوا الاتنين."
    ],
    [
     "سنة 2000 بتقبل على 400 فطلعت 29، وهي فعلًا كبيسة.",
     "سنة 2024 كبيسة، لكن باقي قسمتها على 400 مش صفر فالبرنامج هيقول 28.",
     "سنة 2023 مش كبيسة، والبرنامج قال 28 وده صح.",
     "سنة 1900 بتقبل على 100 ومش على 400، يعني مش كبيسة و 28 صح."
    ],
    [
     "ده لو مفيش semicolon، لكنها قفلت الـ if بدري.",
     "الأمر الفاضي مسموح، فالكود بيشتغل وممكن بس يطلع warning.",
     "الـ semicolon بقت هي جسم الـ if، فالسطرين اللي بعدها بيتنفذوا دايمًا.",
     "السطر الأخير كمان بره الـ if فلازم يتطبع."
    ],
    [
     "باقي قسمة 14 على 4 هو 2، فبندخل case 2.",
     "المقارنة بباقي القسمة مش بالـ 14 نفسها، والباقي ليه case.",
     "ده محتاج رقم بيقبل القسمة على 4 زي 12 أو 16.",
     "فيه break بعد two فمش هننزل على الـ default."
    ],
    [
     "المفروض كده، بس 104 على 10 بتدي 10 وليها case، فمش بنوصل للـ default.",
     "الرسوب لقيم temp من 0 لـ 6، وهنا temp بـ 10.",
     "الـ B هي case 8 يعني من 80 لـ 89.",
     "القسمة الصحيحة بتدي 10، و case 10 بتنزل على case 9 فيطبع A، ودي غلطة في البرنامج."
    ],
    [
     "الـ else ملهاش شرط، ولو عايز شرط اكتب else if.",
     "الأمر اللي قبل else لازم يتقفل بـ semicolon زي أي أمر.",
     "كل جزء فيه أمر واحد، فالأقواس اختيارية.",
     "علامة <code>&gt;=</code> مكتوبة صح، العكس هو اللي غلط."
    ],
    [
     "الحرف الكبير غير الصغير، فأول case مش مطابقة.",
     "الـ case دي مفيهاش break فالتنفيذ نزل على اللي بعدها.",
     "طبعنا 2 ونزلنا على اللي بعدها وطبعنا 3، وبعدين break.",
     "الـ break اللي بعد 3 منعتنا نوصل للـ default."
    ],
    [
     "دي البداية بس، وأول شرط غيّرها.",
     "بدأت 4 وبعدين بقت 9، والـ 7 مش أكبر من 9 ففضلت زي ما هي.",
     "آخر مقارنة مع m اللي بقت 9، مش مع الـ 4.",
     "مفيش جمع هنا، القيمة الجديدة بتمسح القديمة."
    ],
    [
     "الـ 30 مش أكبر من 30، لكنها أكبر من 20 فالتاني اتحقق.",
     "العلامة <code>&gt;</code> من غير يساوي، فالـ 30 نفسها مش داخلة.",
     "الـ Cold للأقل من 20 لما الشرطين يبقوا False.",
     "السلسلة بينفذ منها جزء واحد بس."
    ],
    [
     "التعبير ده بيتحسب الأول ونتيجته 1، فمش هيمسك الـ 2.",
     "لو n بـ 1 هنخرج على طول من غير طباعة.",
     "الـ case لازم يبقى بعدها قيمة ثابتة مش مقارنة فيها متغير.",
     "مفيش break بعد case 1 فبتنزل على case 2، والقيمتين يطبعوا low."
    ]
   ]
  },
  "5": {
   "notes": [
    {
     "h": "أوامر التكرار: 3 أنواع وإمتى نستخدم كل واحد",
     "pts": [
      "أمر التكرار (الـ loop) بيعيد نفس الأوامر <b>طول ما الشرط true</b>. الشرط ده اسمه الـ <b>loop-continuation condition</b>.",
      "عندنا في <bdi dir=\"ltr\">C++</bdi> <b>3 أنواع</b> بس: الـ <b>for</b> والـ <b>while</b> والـ <b>do…while</b>.",
      "الـ <b>for</b> بتكرر مجموعة أوامر بعداد وشرط. خد بالك: السلايد كاتبة إنها بتكرر لحد ما الشرط يتحقق، والأدق إنها بتكرر <b>طول ما</b> الشرط true وبتقف لما يبقى false ‡.",
      "الـ <b>while</b> بتكرر طول ما الشرط true، وبتشوف الشرط <b>قبل</b> الجسم.",
      "الـ <b>do…while</b> زي الـ while بالظبط، بس الشرط بيتشاف <b>بعد</b> التنفيذ، فالجسم مضمون يتنفذ <b>مرة على الأقل</b> حتى لو الشرط عمره ما اتحقق.",
      "عدد مرات التنفيذ: في الـ while والـ for <b>صفر أو أكتر</b>، وفي الـ do…while <b>مرة على الأقل</b>. يعني لو الشرط false من الأول، جسم الـ for والـ while مش هيتنفذ خالص.",
      "نختار إزاي؟ لو عارف عدد اللفات بالظبط استخدم <b>for</b>. لو العدد مش معروف استخدم <b>while</b>. ولو الجسم لازم يتنفذ مرة قبل أي شرط استخدم <b>do…while</b>.",
      "ليه أصلًا نستخدم loops؟ الـ Lab بيبدأ ببرنامج كاتب نفس سطر الطباعة 5 مرات ورا بعض، والـ loop الواحدة بتعمل نفس الشغل بسطر طباعة واحد."
     ]
    },
    {
     "h": "أمر for: الشكل والـ 4 خطوات والـ flowchart",
     "pts": [
      "الشكل العام: جوه القوس 3 أجزاء بينهم 2 semicolon، وهم البداية وبعدها الشرط وبعده الزيادة أو النقصان. لو الجسم أمر واحد ممكن نشيل الأقواس <code>{ }</code>.",
      "الخطوات الأربعة: (1) البداية بتتنفذ <b>مرة واحدة بس</b>. (2) الشرط بيتشاف: لو true نكمل، ولو false نخرج. (3) الجسم بيتنفذ. (4) الزيادة بتتنفذ ونرجع للخطوة 2 مش للخطوة 1.",
      "بكلام الـ Lab: الشرط بيتشاف <b>قبل</b> ما ندخل الجسم، والـ loop بتلف <b>عدد مرات محدد</b>، ومتغير الـ loop بناخد له قيمة ابتدائية وبعدين نقارنه بالحد وفي الآخر نحدثه.",
      "مكونات السطر الأول: كلمة for، واسم متغير التحكم، وقيمته الابتدائية، والـ semicolon الأولى، والشرط وفيه آخر قيمة مسموحة، والـ semicolon التانية، والزيادة. الاتنين semicolon <b>إجباريين</b>.",
      "الـ flowchart: مستطيل البداية، وبعده معين الشرط. لو true ننزل على مستطيل الجسم وبعده مستطيل الزيادة وسهم راجع <b>للمعين</b>. لو false نخرج على الأمر اللي بعد الـ loop.",
      "عدد اللفات: لو بدأت من 1 والشرط أصغر من أو يساوي n يبقى n مرة. لو بدأت من 0 والشرط أصغر من n برضه n مرة. لكن من 0 ومع أصغر من أو يساوي تبقى n وزيادة واحدة. وبعد الـ loop المتغير بيبقى أول قيمة خلت الشرط false.",
      "الـ comma بتخلينا نكتب أكتر من تعبير في نفس الخانة، زي متغيرين في البداية. هنا n طالعة من 0 والتانية نازلة من 100، بيتقابلوا عند 50 بعد <b>50 لفة</b>.",
      "المتغير اللي بنعرفه جوه قوس الـ for بيعيش <b>جوه الـ loop بس</b> ‡. لو محتاجه بعدها عرفه قبلها، زي مثال الـ break في المحاضرة.",
      "الفخ المشهور: semicolon في آخر سطر الـ for بتخلي الجسم <b>فاضي</b>، والأوامر اللي تحت بتتنفذ مرة واحدة بس ‡."
     ],
     "figH": {
      "cp-forsteps": "الأربع خطوات بتوع الـ for: مين بيتنفذ دلوقتي، وكام مرة؟"
     }
    },
    {
     "h": "برامج for: العد التنازلي والمجاميع",
     "pts": [
      "العد التنازلي: بنبدأ من 10 وننقص 1 كل لفة. لما n توصل 0 الشرط بيبقى false فالصفر مش بيتطبع، وبعدها كلمة FIRE مرة واحدة لأنها بره الـ loop.",
      "مجموع الأرقام من 0 لـ 10 طالع 55. لازم sum تبدأ بصفر وإلا هيبقى فيها garbage value.",
      "مجموع الأرقام الزوجية من 0 لـ 100: نبدأ من 0 ونزود 2 كل مرة، والناتج <b>2550</b>.",
      "مجموع الفردي من 0 لـ 100: نفس الزيادة 2 بس نبدأ من 1، والناتج <b>2500</b>. آخر رقم اتجمع 99.",
      "طباعة من 1 لـ 5 في الـ Lab: السلايد كاتبة الأرقام لازقة في بعض، بس البرنامج بيطبع مسافة بعد كل رقم ‡. وفي خانة الزيادة مفيش فرق بين <code>++i</code> و <code>i++</code>.",
      "مجموع أول n رقم طبيعي: بنقرا n من المستخدم ونلف من 1 لحد n ونجمع. مع 10 الناتج 55.",
      "السلايدات كاتبة <code>void main()</code> وعلامة أصغر من أو يساوي بمسافة في النص. في إجابتك اكتب <code>int main()</code> ومعاها <code>return 0;</code> واكتب العلامة من غير مسافة ‡.",
      "جدول التتبع تحت لمجموع أول 4 أرقام: كل صف هو مرة شفنا فيها الشرط، وآخر صف هو المرة اللي الشرط فيها بقى false. اعمل نفس الجدول في الامتحان."
     ],
     "figH": {
      "cp-sums": "التلات مجاميع لفة لفة"
     }
    },
    {
     "h": "الـ nested loops وجدول الضرب",
     "pts": [
      "الـ nested loop يعني loop جوه loop. في <b>كل لفة واحدة</b> من اللي بره، اللي جوه بتلف <b>كلها من الأول</b>.",
      "برنامج جدول الضرب: اللي بره بتمسك الرقم i، واللي جوه بتضربه في كل j من 1 لحد x، وبعد ما اللي جوه تخلص بيتطبع خط فاصل.",
      "مع x بـ 5 بيطبع جدول 1 كله وبعده الخط، وبعدين جدول 2 وهكذا، وآخر عملية فيه 5 في 5 بـ 25.",
      "عدد المرات: سطر الضرب بيتنفذ <bdi dir=\"ltr\">5 × 5 = 25</bdi> مرة، والخط الفاصل 5 مرات بس لأنه تبع اللي بره.",
      "الأقواس مهمة: الـ for اللي جوه من غير أقواس، فجسمها <b>أول أمر بس</b>. عشان كده الخط الفاصل مش جزء منها.",
      "التتبع في الجدول اللي فوق لما x تبقى 2: لاحظ إن j بترجع 1 مع كل i جديدة."
     ],
     "figH": {
      "cp-timetables": "جدول الضرب: اللي جوه بتبدأ من الأول مع كل i"
     }
    },
    {
     "h": "رسم الأشكال بالـ nested loops",
     "pts": [
      "الطريقة: الـ loop اللي بره بتعد <b>الصفوف</b>، واللي جوه بتطبع <b>محتوى الصف الواحد</b>، وبعدها سطر جديد. كل الأسئلة دي نفس الكود والفرق في شرط اللي جوه.",
      "مثلث الأرقام: الصف رقم 3 بيطبع الرقم 3 تلات مرات، لأن شرط اللي جوه بيقف عند row، والمطبوع هو row نفسها.",
      "مثلث النجوم: نفس الفكرة بس بنطبع نجمة. الصف رقم row فيه عدد نجوم بيساوي row.",
      "الشكل المقلوب (الـ assignment): عدد النجوم في الصف هو <bdi dir=\"ltr\">N + 1 - Row</bdi>. الصف الأول 5 نجوم والصف الخامس نجمة واحدة. ده الحل اللي بيشتغل مع أي عدد صفوف.",
      "الحل التاني في السلايد بيبدأ من 5 وينزل. ده صح <b>مع 5 صفوف بس</b>: مع 3 صفوف بيطبع 5 و 4 و 3 نجوم. عشان يبقى عام ابدأ من n بدل 5 ‡.",
      "عدد النجوم كله في مثلث n صف هو مجموع الأرقام من 1 لحد n. مع 5 صفوف يبقى 15 نجمة.",
      "الجدول بيوريك إن تغيير صغير في الشرط أو في المطبوع بيغير الشكل كله. أول 3 أشكال من المحاضرة والباقي تدريب زيادة ‡."
     ],
     "figH": {
      "cp-shapes": "ابني الشكل: غيّر الـ loop اللي جوه وشوف الناتج"
     }
    },
    {
     "h": "أمر while: الشرط في الأول",
     "pts": [
      "الـ while بتكرر حسب الشرط، والشرط في <b>الأول</b>، عشان كده اسمها <b>pre tested</b> أو <b>entry control</b> loop. احفظ الاسمين.",
      "بنشوف الشرط الأول. طول ما هو true الجسم بيتنفذ، وأول ما يبقى false بنخرج.",
      "الشكل العام: البداية <b>قبل</b> الـ loop، والشرط في القوس، والزيادة <b>جوه</b> الجسم. ومفيش semicolon بعد القوس.",
      "الخطوات السبعة في السلايد: (1) نوصل للـ while. (2) نشوف الشرط. (3) لو true ندخل الجسم ولو false نخرج. (4) الجسم. (5) التحديث. (6) نرجع للشرط. (7) الأوامر اللي بعد الـ loop. في الـ flowchart معين الشرط بييجي <b>قبل</b> مستطيل الجسم.",
      "طباعة الأرقام من 1 لـ 5 كل رقم في سطر. السلايد ناسية قوس قفل الـ loop قبل <code>return 0;</code> ومن غيره البرنامج مش هيعمل compile ‡.",
      "الـ flowchart بتاعه: Start وبعده مستطيل البداية وبعده معين الشرط. لو T نطبع وبعدين نزود 1 ونرجع للمعين، ولو F يبقى Stop.",
      "مثال الـ Lab بيطبع الجملة 5 مرات لأن i بتاخد القيم من 0 لحد 4. ركز على التلات أجزاء: بداية وشرط وتحديث.",
      "نفس مثال الأرقام من 1 لـ 5 بالـ while: البداية طلعت بره والزيادة نزلت جوه.",
      "أي for تتكتب while والعكس: طلع البداية قبل الـ loop ونزل الزيادة آخر الجسم ‡. الفرق الوحيد بيظهر مع continue."
     ]
    },
    {
     "h": "برامج while: الـ factorial والتحويل لـ binary",
     "pts": [
      "الـ factorial يعني ضرب الأرقام من 1 لحد الرقم. لازم res تبدأ بـ <b>1</b> مش 0، لأن الضرب في صفر بصفر. مع 3 الناتج 6.",
      "الـ flowchart الأول: نجهز c و res بواحد، نقرا num، وبعدين المعين. لو T نضرب ونزود c ونرجع، ولو F نطبع res ونقف.",
      "الـ flowchart التاني بيضرب بالنزول: بنضرب في N وبعدين ننقص N بواحد، لحد ما نوصل لـ 1.",
      "غلطة في السلايد: المعين بيسأل عن Fact والصح يسأل عن <b>N</b>، هل هي أكبر من أو تساوي 1. بشرط السلايد هنكمل لحد ما نضرب في صفر والناتج يطلع 0 بدل 6 ‡.",
      "التحويل لـ binary: نقسم على 2 كل مرة، والباقي هو الـ bit. باقي القسمة بييجي بـ <code>num % 2</code> وبعدها نقسم الرقم نفسه.",
      "فيه غلطتين في السلايد ‡: (1) مكتوب <code>num /2;</code> ودي بتحسب ومش بتخزن، فالرقم مش بيتغير والـ loop مش بتقف، والصح <code>num = num / 2;</code>. (2) البواقي بتطلع بالعكس، فالبرنامج بيطبع 001011 مش 110100 زي ما السلايد كاتبة. اقرا المطبوع من اليمين للشمال.",
      "عشان يطلع بالترتيب الصح ‡: بدل ما نطبع كل bit على طول، بنحطه في خانته، أول واحد في الآحاد واللي بعده في العشرات وهكذا. مع 52 بيطلع 110100. ده للأرقام الصغيرة لحد 511.",
      "التتبع في الجدول للرقم 52: البواقي لو قريتها من تحت لفوق بتديك 110100. راجعها: <bdi dir=\"ltr\">32 + 16 + 4 = 52</bdi>."
     ],
     "figH": {
      "cp-factorial": "شغّل الـ flowcharts بتوع الـ factorial، وغلطة السلايد",
      "cp-tobinary": "من decimal لـ binary: الـ bits بتيجي منين"
     }
    },
    {
     "h": "الـ loops اللي بتقف حسب المدخل: رقم إيقاف وتحقق وعدادات",
     "pts": [
      "مجموع الأرقام الموجبة: أول رقم سالب بيوقف الـ loop ومش بيتجمع. مع 6 و 12 و 7 و 0 وبعدهم رقم سالب الناتج 25. الصفر مش بيوقف.",
      "القالب: نقرا مرة <b>قبل</b> الـ loop، وجوه نعالج الرقم وبعدين نقرا اللي بعده في <b>آخر</b> الجسم. كده رقم الإيقاف عمره ما بيتحسب.",
      "القيمة اللي بتوقف الإدخال اسمها <b>sentinel</b> ‡. في الامتحانات جه الرقم 999 وجه حرف Z الـ capital، وخد بالك إن <bdi dir=\"ltr\">C++</bdi> بتفرق بين الـ capital والـ small.",
      "تفكيك الرقم: باقي القسمة على 10 بيجيب آخر رقم، والقسمة على 10 بتشيله، ونكرر لحد الصفر. مثلًا 472 مجموع أرقامه 13.",
      "التحقق من المدخل: بنكرر القراءة <b>طول ما القيمة غلط</b>. الدرجة غلط لو أقل من 0 <b>أو</b> أكبر من 100، فنستخدم OR. ولو السؤال طالب عدد المرات الغلط نزود عداد جوه.",
      "الفخ: لو كتبت AND مكان OR الشرط مستحيل يتحقق، لأن مفيش رقم أقل من 0 وأكبر من 100 في نفس الوقت، فكل القيم الغلط هتعدي.",
      "العداد بيبدأ بـ 0 ويزيد 1، والمجموع بيبدأ بـ 0 ويزيد بالقيمة. المتوسط هو المجموع على عدد <b>نفس</b> المجموعة. خلي sum نوعها float عشان الكسر، واتأكد إن العدد مش صفر قبل القسمة ‡.",
      "التتبع في الجدول لمثال الـ Lab: لاحظ إن آخر صف الشرط فيه false فالمجموع ثبت على 25."
     ],
     "figH": {
      "cp-inputloops": "الـ loops اللي بتقف حسب المدخل، سطر سطر"
     }
    },
    {
     "h": "أمر do…while: الشرط في الآخر",
     "pts": [
      "الـ do…while الشرط فيها في <b>الآخر</b>، عشان كده اسمها <b>post tested</b> أو <b>exit control</b> loop.",
      "حتى لو الشرط false من أول مرة، الجسم بيتنفذ <b>مرة على الأقل</b>. دي أكتر جملة بتيجي في الامتحان.",
      "الشكل العام: كلمة do وبعدها الجسم وبعده while والشرط، والـ semicolon في الآخر <b>إجبارية</b>، وكلمة do كلها small.",
      "الخطوات: ندخل الجسم على طول، وبعده التحديث، وبعدين الشرط. لو true نرجع لأول الجسم، ولو false نخرج. في الـ flowchart مستطيل الجسم بييجي <b>قبل</b> معين الشرط.",
      "برنامج الأرقام من 1 لـ 10: بنطبع وبعدين نزود وبعدين نسأل. لما counter توصل 11 الشرط بيبقى false ونخرج.",
      "الـ UML activity diagram: دايرة مليانة للبداية، وبعدها خطوة الطباعة وخطوة الزيادة، وبعدهم معين صغير. لو لسه أصغر من أو يساوي 10 نرجع للطباعة، ولو أكبر من 10 نروح لدايرة النهاية. لاحظ إن المعين بعد الجسم.",
      "مثال الـ Lab: المتغير بادئ بـ 2 والشرط أصغر من 1، يعني false من الأول، ومع ذلك الجملة اتطبعت مرة. لو كانت while مكنش هيتطبع حاجة.",
      "نفس مثال الأرقام من 1 لـ 5 بالـ do…while.",
      "مجموع الموجب بالـ do…while: الحيلة إن number بادئة بـ <b>0</b> والجمع <b>قبل</b> القراءة، فأول لفة بتجمع صفر، والرقم السالب بيخرجنا قبل ما يتجمع."
     ],
     "figH": {
      "cp-whiledo": "الشرط false من الأول: الـ while قصاد الـ do…while"
     }
    },
    {
     "h": "الـ pseudocode والـ infinite loops",
     "pts": [
      "الـ WHILE في الـ pseudocode بتتقفل بكلمة ENDWHILE. المثال بيطبع من 0 لـ 4، وبيكمل طول ما i أصغر من 5.",
      "الـ FOR بنكتب فيها حدود اللفات وبتتقفل بكلمة ENDFOR. نفس المثال من 0 لـ 4.",
      "الـ REPEAT بتنفذ الأول وبتسأل في الآخر، وبتتقفل بكلمة UNTIL.",
      "غلطة في سلايد الـ Lab: كاتبة UNTIL مع أصغر من 5. كلمة UNTIL معاها شرط <b>الوقوف</b>، فالصح أكبر من أو يساوي 5 ‡. بشرط السلايد هيطبع 0 بس ويقف.",
      "الفرق: الاتنين شرطهم في الآخر، بس UNTIL بتقف لما الشرط يبقى <b>true</b>، والـ do…while بتكمل لما يبقى <b>true</b>. يعني كل شرط عكس التاني.",
      "الـ infinite loop شرطها عمره ما بيبقى false. في الـ do…while قيمة count مش بتتغير فالشرط دايمًا true، وفي الـ for الرقم بيزيد فدايمًا أكبر من صفر.",
      "الأسباب المعتادة: نسيت الزيادة، أو بتزود في الاتجاه الغلط، أو حسبت ومخزنتش، أو كتبت علامة يساوي واحدة في الشرط ‡، أو حطيت semicolon بعد قوس الـ while ‡.",
      "ساعات بنكتب infinite loop <b>قاصدين</b> ونحط جواها break عشان نخرج."
     ]
    },
    {
     "h": "أمر break",
     "pts": [
      "الـ break بتخرج <b>فورًا</b> من الـ while أو الـ for أو الـ do…while أو الـ switch، والبرنامج بيكمل من <b>أول أمر بعدها</b>.",
      "استخداماتها: (1) الخروج بدري من الـ loop. (2) تخطي باقي الـ switch.",
      "المثال الأول: لما count تبقى 5 الـ break بتخرجنا قبل الطباعة، فاتطبع من 1 لـ 4 بس، والرسالة بتقول إن count وقفت عند 5.",
      "الجسم اتنفذ كامل <b>4 مرات بس</b> بدل 10. والـ count فضلت 5 لأن الزيادة <b>مش</b> بتتنفذ بعد الـ break.",
      "المثال التاني: بيجمع لحد 10 أرقام، ولو المستخدم دخل 0 بيخرج بدري. يعني الـ loop ليها طريقتين تقف بيهم.",
      "المثال التالت: <code>while (true)</code> مش بتقف لوحدها، والـ break هي المخرج الوحيد لما المستخدم يدخل 0.",
      "في الـ nested loops الـ break بتخرج من <b>أقرب loop</b> هي جواها بس، واللي بره بتكمل عادي ‡."
     ]
    },
    {
     "h": "أمر continue",
     "pts": [
      "الـ continue بتنط <b>باقي أوامر اللفة دي بس</b> وتكمل <b>اللفة اللي بعدها</b>، ومش بتقفل الـ loop.",
      "بعدها على طول: في الـ while والـ do…while بنروح <b>للشرط</b>. وفي الـ for بننفذ <b>الزيادة الأول</b> وبعدين الشرط. الفرق ده مهم.",
      "المثال الأول: لما count تبقى 5 بننط الطباعة ونروح للزيادة، والـ loop بتكمل 5 لفات كمان. الناقص من المطبوع رقم 5 بس.",
      "المثال التاني بيطبع الأرقام من 0 لـ 20 اللي مش بتقبل القسمة على 4. اتطبع 15 رقم، واتنط 6 أرقام منهم الصفر.",
      "الخطر في الـ while: لو الزيادة مكتوبة <b>بعد</b> الـ continue هتتنط هي كمان، فالمتغير يثبت على 5 والـ loop مش هتقف ‡. الحل: خلي الزيادة <b>قبل</b> الـ continue.",
      "سؤال Sheet 17: الأرقام من 11 لـ 20 والناقص 14 و 15 و 17. بدأنا من 10 وزودنا في أول الجسم عشان الـ continue متنطش الزيادة.",
      "الخلاصة: الـ break بتسيب الـ loop كلها، والـ continue بتسيب اللفة دي بس. والاتنين غالبًا جوه if."
     ],
     "figH": {
      "cp-breakcontinue": "الـ break ولا الـ continue: كل رقم حصله إيه؟"
     }
    },
    {
     "h": "طلع الغلط: أخطاء الـ loops في الامتحان",
     "pts": [
      "طريقة الإجابة: اكتب السطر الغلط، وقول ليه غلط، واكتب الصح. ودور في 5 أماكن: البداية والشرط والزيادة واتجاه الـ assignment والسطر اللي بعد الـ loop.",
      "تدريب: البرنامج المفروض يقرا 20 سعر ويطبع المتوسط، وفيه <b>5 أخطاء</b>. حاول تطلعهم قبل ما تبص على الحل.",
      "الغلطة الأولى: المتغير total من غير قيمة ابتدائية، يعني فيه garbage. لازم يبدأ بصفر.",
      "الغلطة التانية: اتجاه علامة الـ cin معكوس، والصح <code>cin &gt;&gt; price;</code> .",
      "الغلطة التالتة: العداد بينقص وبيبعد عن 20، ولازم يزيد 1.",
      "الغلطة الرابعة: ناقص semicolon بعد شرط الـ do…while، ودي إجبارية.",
      "الغلطة الخامسة: المتوسط قسمة مش ضرب، يعني المجموع على العدد.",
      "البرنامج بعد التصليح: مع الأسعار من 1 لـ 20 المتوسط طلع 10.5. الكسر ظهر لأن total نوعها float.",
      "الجدول فيه باقي الأخطاء المشهورة: فيه منها بيوقف الـ compiler، وفيه بيعدي ويطلع ناتج غلط من غير ما ينبهك."
     ],
     "figH": {
      "cp-fixloop": "اضغط على الخمس سطور الغلط"
     }
    },
    {
     "h": "برامج الـ Sheet: قراءة وتحقق وعد ومتوسط",
     "pts": [
      "أغلب برامج الـ Sheet والامتحان ليها <b>نفس الهيكل</b>: (1) نصفر العدادات. (2) loop من نوع for بالعدد المعروف. (3) نقرا قيمة. (4) جواها while بتعيد القراءة لو القيمة غلط. (5) نعد أو نجمع بـ if. (6) نطبع <b>بعد</b> الـ loop.",
      "سؤال Sheet 12: بنقرا 50 وزن من 10 لـ 300. المتوسط للي أقل من 80 بس، فلازم نقسم على عددهم هم مش على 50. الـ 80 نفسها مش أقل من 80، والـ 100 نفسها مش أكبر من 100.",
      "كلمة inclusive معناها إن الطرفين مسموحين، فشرط الغلط يبقى أقل من 10 أو أكبر من 300 من غير يساوي.",
      "في Sheet 14 بنغير العدد لـ 150 والمدى من 1 لـ 80 والشرط أكبر من 12، والـ 12 نفسها مرفوضة. وفي Sheet 16 بنجمع 50 درجة ونحسب المتوسط <b>بعد</b> الـ loop ونقارنه بـ 70. الحلول الكاملة في الـ Q&amp;A.",
      "البرامج دي <b>مش محتاجة array</b>، لأن كل قيمة بنستخدمها مرة وخلاص. الـ array بنحتاجها لما نرجع للقيم بعد ما نخلص قراءة، وده في محاضرة 6."
     ]
    },
    {
     "h": "من المذكرة: غلطة الواحد الزيادة، والـ mean والـ variance",
     "pts": [
      "الـ <b>off-by-one error</b> يعني الـ loop بتلف مرة زيادة أو مرة ناقصة. البرنامج بيعمل compile عادي، فدي logic error.",
      "مثال حقيقي: في سؤال الخمس أخطاء بتاع فاينال <bdi dir=\"ltr\">2022/23</bdi> ترم أول، فيه حل مكتوب بادئ العداد من صفر والشرط <code>counter &lt;= 50</code>، فبيقرا <b>51</b> رقم. الصح <code>counter &lt; 50</code>.",
      "راجع الأطراف بإيدك: من صفر وأصغر من N تلف N مرة، ومن واحد وأصغر من أو يساوي N تلف N مرة، لكن من صفر وأصغر من أو يساوي N تلف <b>مرة زيادة</b>.",
      "برنامج الـ <b>mean</b> والـ <b>variance</b>: أول loop بترفض أي عدد بره 1 لـ 10، والتانية بتجمع الأرقام ومربعاتها. مع 2 و 4 و 6 الـ mean بـ 4 والـ variance بـ 2.66667.",
      "بالإيد: المجموع 12 على 3 بـ 4. والمربعات 56 على 3 ناقص 16 بـ 2.66667."
     ]
    }
   ],
   "cards": [
    "أمر بيكرر نفس الأوامر طول ما الشرط true، والشرط ده اسمه الـ loop-continuation condition.",
    "تلات أنواع بس: الـ for والـ while والـ do…while.",
    "في الـ for والـ while صفر أو أكتر، وفي الـ do…while مرة على الأقل.",
    "لو العدد معروف for، ولو مش معروف while، ولو لازم ينفذ مرة الأول يبقى do…while.",
    "البداية وبعدها الشرط وبعده الزيادة، وبينهم 2 semicolon، ومفيش semicolon بعد القوس.",
    "البداية مرة واحدة، وبعدها الشرط، وبعده الجسم، وبعده الزيادة، ونرجع للشرط.",
    "بتفصل بين أكتر من تعبير في نفس الخانة. المثال ده بيلف 50 مرة والاتنين بيتقابلوا عند 50.",
    "ده وصف الـ while، لأن الشرط في الأول قبل الجسم.",
    "ده وصف الـ do…while، لأن الشرط في الآخر فالجسم بيتنفذ مرة على الأقل.",
    "كلمة do وبعدها الجسم وبعده while والشرط، والـ semicolon في الآخر إجبارية.",
    "بتخرج فورًا من الـ loop أو الـ switch ونكمل من أول أمر بعدها.",
    "الخروج بدري من الـ loop، وتخطي باقي الـ switch.",
    "بتنط باقي أوامر اللفة دي وتكمل اللفة اللي بعدها، والـ loop مش بتقف.",
    "في الـ for الزيادة الأول وبعدها الشرط، وفي الـ while والـ do…while الشرط على طول.",
    "المجموع والعداد بيبدأوا بصفر، والضرب بيبدأ بواحد.",
    "باقي القسمة على 10 بيجيب آخر رقم، والقسمة على 10 بتشيله.",
    "بنقسم على 2 وناخد الباقي كل مرة، والبواقي بتطلع بالعكس فبنقراها من الآخر للأول.",
    "اللي بره للصفوف، واللي جوه لمحتوى الصف، وبعدها سطر جديد.",
    "المثلث العادي لحد row، والمقلوب لحد n زائد 1 ناقص row.",
    "الاتنين شرطهم في الآخر، بس UNTIL معاها شرط الوقوف والـ do…while معاها شرط الاستمرار.",
    "هي loop شرطها عمره ما يبقى false، والمخرج منها هو break.",
    "بنكرر القراءة طول ما الدرجة أقل من 0 أو أكبر من 100، والعلامة OR مش AND."
   ],
   "qa": [
    "بنستخدم for لأن العدد معروف 50، ومعاها while للتحقق. المتوسط بنقسمه على عدد اللي أقل من 80 مش على 50، وقبل القسمة بنتأكد إن العدد مش صفر.",
    "عدادين بيبدأوا بصفر، والعمر الغلط بنطلبه تاني ومش بيتحسب مع المرفوضين. الـ 12 نفسها مرفوضة لأن السؤال قال أكبر من 12.",
    "بنتحقق من كل درجة ونجمعها، والمتوسط بيتحسب بعد ما الـ loop تخلص. لو المتوسط 70 بالظبط يبقى Good لأن السؤال قال أكبر من أو يساوي.",
    "الناقص 14 و 15 و 17، فبنعمل لهم continue. أهم نقطة إن الزيادة في أول الجسم قبل الـ continue، وإلا الـ loop هتعلق عند 14.",
    "الـ while الشرط في الأول واسمها pre tested وممكن متتنفذش خالص. الـ do…while الشرط في الآخر واسمها post tested وبتتنفذ مرة على الأقل وآخرها semicolon.",
    "الـ break بتخرج من الـ loop كلها فبيتطبع لحد 4. الـ continue بتنط اللفة دي بس فبيتطبع كله ما عدا 5.",
    "البداية مرة واحدة، وبعدها الشرط، وبعده الجسم، وبعده الزيادة، والرجوع بيكون للشرط مش للبداية.",
    "طلعنا البداية قبل الـ loop ونزلنا الزيادة آخر الجسم. التلاتة بيطبعوا 3 و 7 و 11 و 15، والـ do…while طلعت زيهم لأن الشرط true من الأول.",
    "نفس فكرة النجوم المقلوبة، بس بنطبع عداد الـ loop اللي جوه بدل النجمة. عدد اللي في الصف هو n زائد 1 ناقص رقم الصف.",
    "الـ for بتسأل قبل الـ body وممكن متتنفذش خالص، وبنستخدمها لما العدد معروف. والـ do…while بتسأل بعده فلازم تتنفذ مرة على الأقل، وفي آخرها semicolon.",
    "الأول جمع فبيبدأ من صفر، والتاني ضرب فبيبدأ من واحد. مع 5 الأول بيطبع 15، ومع 2 و 5 التاني بيطبع 32.",
    "اقرا أول رقم واعتبره الأكبر والأصغر، وبعدين قارن الباقي من تاني رقم. الناتج سالب 1 و 70."
   ],
   "quiz": [
    [
     "الـ break مكتوبة قبل الطباعة، فالـ 5 مش بتلحق تتطبع.",
     "الـ 4 آخر رقم اتطبع، بس بعدها العداد زاد وبقى 5 وهي اللي عملت الـ break.",
     "لما العداد بقى 5 خرجنا على طول قبل الطباعة وقبل الزيادة، ففضل 5.",
     "ده شغل الـ continue اللي بتنط 5 بس وتكمل، مش الـ break."
    ],
    [
     "من 0 لـ 20 فيه 21 رقم، واتنط منهم 6 يبقى فاضل 15.",
     "ده لو نسيت إن الصفر كمان بيقبل القسمة على 4 فبيتنط.",
     "دي عدد الأرقام اللي اتنطت مش اللي اتطبعت.",
     "ده معناه إن رقم واحد بس اتنط، والـ continue بتتنفذ مع كل مضاعفات 4."
    ],
    [
     "الـ 100 هي بداية المتغير التاني، بس الاتنين بيتحركوا فالمسافة بتقل 2 كل لفة.",
     "واحد طالع وواحد نازل، فبيتقابلوا عند 50 بعد 50 لفة والشرط يبقى false.",
     "لما الاتنين يبقوا 50 الشرط false على طول، فمفيش لفة زيادة.",
     "المسافة بينهم 100 وهو رقم زوجي، فلازم يتقابلوا والـ loop تقف."
    ],
    [
     "مستحيل المتغير يساوي 3 قيم في نفس الوقت، فمفيش رقم هيتنط.",
     "كده هيتنط 16 كمان، وهو موجود في المطلوب.",
     "أي رقم لازم يختلف عن واحد منهم على الأقل، فالشرط دايمًا true ومفيش حاجة هتتطبع.",
     "الناقص 14 و 15 و 17، وعلامة OR بتنط أي واحد فيهم."
    ],
    [
     "ده اللي كان هيحصل لو while، لكن الـ do…while بتنفذ الأول وبعدين تسأل.",
     "بعد أول لفة المتغير بقى 3 والشرط false، فمفيش لفة تانية.",
     "الجسم اتنفذ مرة وبعدها الشرط طلع false فخرجنا.",
     "عشان تبقى infinite لازم الشرط يفضل true، وهنا false من أول مرة."
    ],
    [
     "البواقي بتطلع من آخر bit لأول bit، فالمطبوع معكوس الرقم الحقيقي.",
     "ده الـ binary الصح لـ 52، بس البرنامج بيطبع البواقي بالعكس.",
     "دي قيم num بعد كل قسمة، والبرنامج بيطبع الباقي مش num.",
     "ناقص آخر باقي، لأن لما num تبقى 1 الشرط لسه true."
    ],
    [
     "اللي بيتعاد كل لفة هو الشرط، ولو البداية اتعادت العداد عمره ما هيتقدم.",
     "البداية بتتنفذ مرة واحدة بس، وبعد الزيادة بنرجع للشرط."
    ],
    [
     "شرط الـ for بيتشاف قبل كل لفة مش بعدها.",
     "الـ while شرطها في الأول، واسمها pre tested أو entry control.",
     "وجود loop جوه loop مش بيغير مكان الشرط.",
     "الشرط فيها في الآخر بعد ما الجسم يتنفذ."
    ],
    [
     "المجموع صح، بس بعد جمع 9 المتغير اتضرب كمان مرة وبقى 27.",
     "المتغير أخد 1 و 3 و 9 والمجموع 13، ولما بقى 27 الشرط وقف.",
     "كده جمعت 27 كمان، وهي أكبر من 20 فالجسم متنفذش معاها.",
     "كده وقفت لفة بدري، لأن 9 أقل من 20 فلازم تتجمع."
    ],
    [
     "ده الجدول الكامل لو j بتوصل 3 دايمًا، لكن هنا بتقف عند i.",
     "دي قيم j لوحدها، والمطبوع هو حاصل الضرب.",
     "مع 1 بيطبع 1، ومع 2 بيطبع 2 و 4، ومع 3 بيطبع 3 و 6 و 9.",
     "دي قيم i زي مثلث الأرقام، لكن هنا بنطبع حاصل الضرب."
    ],
    [
     "كانت هتبقى 4 لو مفيش semicolon بعد القوس، لكن هي بقت جسم الـ loop.",
     "الـ loop أصلًا 4 لفات، والأوامر اللي في الأقواس مش جزء منها.",
     "الأوامر اللي بعد الـ loop بتتنفذ عادي بعد ما الـ loop الفاضية تخلص.",
     "الـ semicolon خلت الجسم فاضي، والأقواس اللي بعدها اتنفذت مرة واحدة."
    ],
    [
     "الوزن غلط لو أقل من 10 أو أكبر من 300، وبنكرر طول ما ده حاصل.",
     "مفيش رقم أقل من 10 وأكبر من 300 مع بعض، فالغلط هيعدي.",
     "ده شرط الوزن الصح، يعني هيفضل يسأل طول ما المستخدم بيدخل صح.",
     "علامة يساوي هترفض 10 و 300 نفسهم، وكلمة inclusive معناها إنهم مسموحين."
    ],
    [
     "مفيش خانة زيادة في الاتنين دول، فبنروح للشرط على طول.",
     "تنفيذ الزيادة قبل الشرط موجود في الـ for بس."
    ],
    [
     "ده كان هيحصل في for، لكن هنا الزيادة جوه الجسم فاتنطت.",
     "عند 5 الـ continue نطت الزيادة، فالمتغير ثبت على 5 والشرط true على طول.",
     "ده شغل الـ break، لكن الـ continue بترجع للشرط ومش بتخرج.",
     "الـ continue مسموحة في التلات أنواع، فالكود بيعمل compile عادي."
    ],
    [
     "بعد 7 المتغير بقى 4 وهي أكبر من 3، فلسه فيه لفة كمان.",
     "بعد 4 المتغير بقى 1 والشرط false، فالـ 1 مش بتتطبع.",
     "اتطبع 10 و 7 و 4، ولما بقى 1 الشرط وقف.",
     "ده لو الطرح قبل الطباعة، لكن هنا بنطبع الأول."
    ],
    [
     "ده بيطبع المثلث العادي اللي بيبدأ بنجمة واحدة.",
     "الصف الأول هيبقى ناقص نجمة والأخير فاضي، لأن الـ 1 الزيادة ناقصة.",
     "دي نسخة السلايد اللي بتبدأ من 5، وصح مع 5 صفوف بس.",
     "الصف الأول n نجمة والصف الأخير نجمة واحدة، مع أي عدد صفوف."
    ],
    [
     "دي مجموع الأرقام الفردية لو بدأنا من 1.",
     "مجموع الزوجي من 0 لـ 20 هو ضعف 55 يعني 110.",
     "دي مجموع كل الأرقام من 0 لـ 20 لو الزيادة 1.",
     "كده نسيت تجمع 20، والشرط فيه يساوي فلازم تتجمع."
    ],
    [
     "بعد 3 لفات res بقت 6 و c زادت لحد 4.",
     "كانت 3 وقت الضرب، بس الزيادة اتنفذت في آخر نفس اللفة.",
     "دي القيم بعد اللفة الرابعة.",
     "دي القيم النهائية بعد 5 لفات."
    ],
    [
     "الـ loop مش بتقف قبل ما العداد يوصل 21.",
     "ده لو الشرط أصغر من 20 من غير يساوي.",
     "لما العداد يبقى 21 الشرط غلط فبتقف.",
     "صح: لما العداد يبقى 20 الشرط لسه صح فبيقرا رقم زيادة."
    ],
    [
     "الـ continue مش بتقفل الـ loop أصلًا، فما بالك بالبرنامج كله. اللي بيخرج من الـ loop هو break.",
     "الـ continue بتنط باقي أوامر اللفة دي بس وتكمل اللفة اللي بعدها، والبرنامج شغال عادي."
    ],
    [
     "ينفع loop جوه loop، زي مثال النجوم وجدول الضرب.",
     "أمثلة النجوم والـ ‎2D arrays كلها for جوه for، يعني مسموح."
    ],
    [
     "عشان تبقى 6 مرات لازم الشرط يكون أصغر من أو يساوي 5.",
     "المتغير i بياخد 0 و 1 و 2 و 3 و 4، يعني 5 مرات بس."
    ],
    [
     "الـ while أحسن لما العدد مش معروف.",
     "الـ do-while بنختارها لما الجسم لازم يتنفذ مرة على الأقل.",
     "لو عدد اللفات معروف بنستخدم for، وده كلام المحاضرة بالنص.",
     "الـ infinite loop مش بتقف، فمفيش عدد معروف."
    ],
    [
     "الـ while للحالات اللي العدد فيها مش معروف.",
     "الـ do while لما الجسم لازم يتنفذ مرة على الأقل.",
     "لو عارفين عدد اللفات يبقى for هي الأنسب.",
     "السؤال عن الأفضل، والمحاضرة حددت for بس."
    ],
    [
     "الوصف ده بتاع do while اللي الشرط فيها في الآخر.",
     "الـ while بتشوف الشرط الأول، فممكن متتنفذش ولا مرة."
    ],
    [
     "الترتيب: البداية وبعدها الشرط وبعده الزيادة، وبينهم semicolon.",
     "الترتيب غلط، البداية لازم تكون الأول.",
     "مستخدم comma بدل semicolon وقوس القفل ناقص.",
     "الاختيار الأول صح بالظبط."
    ],
    [
     "الشرط في الآخر، فالجسم بيتنفذ مرة على الأقل.",
     "أول مرة بتحصل قبل ما الشرط يتشاف أصلًا."
    ],
    [
     "اللي بيتنفذ مرة على الأقل هو do while.",
     "الـ while بتشوف الشرط الأول، فممكن الجسم ميتنفذش خالص."
    ],
    [
     "الوصف ده بتاع الـ selection مش الـ loops.",
     "الاختيار شغل if و switch، لكن الـ loops للتكرار."
    ]
   ],
   "extra": [
    [
     "كأن الـ break خرجت من الاتنين، وهي بتخرج من اللي جوه بس.",
     "ده ناتج الـ continue اللي بتنط 2 وتكمل لـ 3.",
     "الشرط قبل الطباعة، فأي زوج فيه j بـ 2 مش هيتطبع.",
     "مع كل i بيتطبع أول زوج بس، وبعدها نخرج من اللي جوه ونكمل بره."
    ],
    [
     "دي مجموع 1 لـ 7 كله، لكن 3 و 6 اتنطوا.",
     "جمعنا 1 و 2 و 4 و 5 و 7، وعند 8 الـ break خرجتنا.",
     "كده جمعت 8 كمان، والـ break كانت قبل الجمع.",
     "ده لو مفيش break خالص وجمعت 8 و 10."
    ],
    [
     "كل لفة بناخد آخر رقم ونحطه في آخر الناتج، فالرقم بيتعكس.",
     "الأرقام بتتاخد من اليمين، فالناتج معكوس مش نفس الرقم.",
     "ده مجموع الأرقام، وكان محتاج نجمع من غير الضرب في 10.",
     "كده وقفت قبل رقم 4، والشرط لسه true لما n تبقى 4."
    ],
    [
     "ده لو المتغير متعرف قبل الـ loop، لكن هنا بينتهي معاها.",
     "بعد الـ loop القيمة كانت هتبقى 3 مش 2، وأصلًا المتغير مش موجود بره.",
     "المتغير متعرف جوه قوس الـ for، فالسطر الأخير بيستخدم اسم مش متعرف.",
     "الشرط بيبقى false بعد 3 لفات، فمفيش حاجة infinite."
    ],
    [
     "ناقص الـ semicolon بعد الشرط، ودي إجبارية هنا.",
     "الجسم وبعده الشرط في القوس وبعده الـ semicolon.",
     "الجسم لازم يبقى بين do و while، وهنا الشرط جه قبله.",
     "لغة <bdi dir=\"ltr\">C++</bdi> بتفرق بين الـ capital والـ small، فالكلمتين دول مش keywords."
    ],
    [
     "عشان تقف لازم الشرط يبقى false، وهنا كل مرة بيتخزن 5 من جديد.",
     "علامة يساوي واحدة بتخزن مش بتقارن، فالـ loop مش بتقف خالص."
    ],
    [
     "كده نسيت آخر لفة، لأن 4 أكبر من 2.",
     "كده عديت الصفر، والشرط عنده false.",
     "ده لو النقصان 1 كل مرة، وهنا بننقص 4.",
     "المتغير بياخد 20 و 16 و 12 و 8 و 4 يعني 5 لفات."
    ],
    [
     "شرط UNTIL هو شرط الوقوف، وبعد طباعة 4 المتغير بيبقى 5 فنقف.",
     "بعد أول طباعة الشرط بيبقى true فنقف، ويتطبع 0 بس.",
     "بعد طباعة 3 المتغير بيبقى 4 فنقف، والـ 4 مش هتتطبع.",
     "بعد أول لفة الشرط true على طول، فيتطبع 0 بس."
    ],
    [
     "ده مربع كامل 6 في 6، لكن اللي جوه بتقف عند رقم الصف.",
     "ده مثلث 5 صفوف، وهنا عندنا 6 صفوف.",
     "مجموع الأرقام من 1 لـ 6 بيساوي 21.",
     "دي عدد الصفوف أو نجوم آخر صف بس."
    ],
    [
     "ده المجموع اللي كنا عايزينه، بس كان لازم الجمع يبقى قبل القراءة.",
     "أول رقم ضاع، والـ 999 اتجمعت قبل ما الشرط يشوفها.",
     "ده مجموع التلاتة، لكن الـ 10 اتمسحت قبل ما تتجمع.",
     "كده نسيت إن 999 اتجمعت قبل ما نرجع للشرط."
    ],
    [
     "كده قبلت الـ 12، والشرط أكبر من 12.",
     "كده حسبت 0 و 81 مع المرفوضين، ودول إدخال غلط مش بيتعد.",
     "كده لغيت التحقق وحسبت 81 مقبول و 0 مرفوض.",
     "المقبول 13 و 80، والمرفوض 12 و 5، والـ 0 والـ 81 مش بيتحسبوا."
    ],
    [
     "دي آخر قيمة الشرط عندها true، وبعدها الزيادة اتنفذت كمان مرة.",
     "المتغير بياخد 1 و 5 و 9 و 13، فعمره ما بيبقى 10.",
     "أول قيمة خلت الشرط false هي 13، وبتتطبع مرة واحدة.",
     "الـ semicolon خلت الجسم فاضي، فالطباعة مرة واحدة بعد الـ loop."
    ]
   ]
  },
  "6": {
   "notes": [
    {
     "h": "يعني إيه array؟",
     "pts": [
      "الـ <b>data structures</b> هي مجموعات من داتا ليها علاقة ببعض. والـ <b>array</b> واحدة منهم: مجموعة عناصر ورا بعض، حجمها ثابت، وكلها <b>من نفس النوع</b>.",
      "ممكن تتخيل الـ array على إنها <b>شوية variables من نفس النوع</b> متجمعين تحت اسم واحد.",
      "بدل ما تعرّف 100 متغير منفصلين، بتعرّف array واحدة وتوصل لكل عنصر برقمه. مثال الـ Lab: فصل فيه 27 طالب، فـ array واحدة بتشيل الـ 27 درجة.",
      "العناصر متخزنة في <b>أماكن جنب بعض في الـ memory</b>. أصغر عنوان (address) بتاع أول عنصر، وأكبر عنوان بتاع آخر عنصر.",
      "مميزات الـ array في الـ Lab خمسة: (1) كود أقل، (2) بتوصل لأي عنصر على طول (random access)، (3) سهل تلف على الداتا كلها، (4) سهل تعدّل فيها، (5) سهل ترتبها.",
      "العيب الوحيد المكتوب في الـ Lab هو الـ <b>fixed size</b>: العدد اللي حددته في الأول مش هيتغير بعد كده.",
      "فيه نوعين: الـ <b>single dimensional</b> وده موضوع المحاضرة دي، والـ <b>multidimensional</b> وده في المحاضرة 7."
     ]
    },
    {
     "h": "الـ index أو الـ subscript: إزاي تشاور على عنصر واحد",
     "pts": [
      "الجدول ده هو رسمة المحاضرة: array اسمها <code>c</code> فيها 12 عنصر. عشان تشاور على عنصر بتكتب اسم الـ array وبعده رقم المكان بين أقواس مربعة <bdi dir=\"ltr\">[ ]</bdi>.",
      "رقم المكان اسمه الرسمي <b>subscript</b> أو <b>index</b>، الاتنين نفس الحاجة. معناه: العنصر ده بعيد كام خطوة عن أول الـ array.",
      "أول عنصر الـ subscript بتاعه <b>صفر</b> مش واحد، وساعات بيسموه الـ <b>zeroth element</b>.",
      "آخر subscript دايما أقل من عدد العناصر بواحد. لو الحجم n يبقى آخر index هو <bdi dir=\"ltr\">n-1</bdi>. يعني 12 عنصر آخرهم رقم 11. وفي مثال الـ Lab عندنا 6 عناصر، آخرهم مكانه 5 وقيمته 15.",
      "اسم الـ array بيمشي على نفس قواعد تسمية المتغيرات اللي في المحاضرة 2.",
      "فرّق بين الـ index والـ value: الـ index هو المكان، والـ value هي القيمة اللي جواه. في <code>c[4]</code> المكان 4 والقيمة 1543.",
      "الجملة دي بتطبع مجموع أول 3 عناصر، والناتج <bdi dir=\"ltr\">-39</bdi>.",
      "العنصر بتتعامل معاه زي أي متغير عادي: تجمعه، تقسمه، تطبعه، أو تحط فيه قيمة. هنا القيمة صفر فالناتج صفر."
     ],
     "figH": {
      "cp-arrbox": "اضغط على أي خانة: مكانها وقيمتها وترتيبها"
     }
    },
    {
     "h": "الـ subscript كـ expression، والفرق بين \"fourth element\" و \"array element 4\"",
     "pts": [
      "الـ subscript لازم يبقى رقم صحيح، أو expression ناتجه رقم صحيح. ماينفعش كسر.",
      "البرنامج بيحسب اللي جوه الأقواس <b>الأول</b>، وبعدين يروح للعنصر اللي رقمه طلع.",
      "مثال المحاضرة: المجموع 11، فالقيمة 2 بتتحط في <code>C[11]</code>. الـ 11 ده مكان، والـ 2 دي القيمة.",
      "ممكن الـ subscript نفسه يبقى عنصر من array. ابدأ دايما <b>من جوه لبره</b>: هات القيمة اللي جوه، واستخدمها كـ index.",
      "خلي بالك: الـ <bdi dir=\"ltr\">C++</bdi> مش بيراجع وراك ‡. لو عندك 10 عناصر وكتبت <code>a[10]</code> الكود هيعمل compile عادي بس هيقرا من بره الـ array، والناتج مش مضمون.",
      "الجدول فيه array حجمها 5. الجملتين شكلهم واحد بس كل واحدة بتشاور على مكان مختلف، والسؤال ده بييجي تقريبا كل سنة.",
      "لو قال <b>fourth element</b> فده ترتيب: عد من الأول، واطرح واحد عشان تجيب الـ subscript. يبقى 3.",
      "لو قال <b>array element 4</b> فالرقم هو الـ subscript نفسه من غير طرح. يبقى 4، وده في الترتيب العنصر الخامس.",
      "القاعدة: كلمة الترتيب (زي fourth) اطرح منها واحد. ورقم بعد كلمة element خده زي ما هو.",
      "مثال تاني: الـ seventh element مكانه 6، لكن array element 7 مكانه 7 وهو التامن في الترتيب."
     ],
     "figH": {
      "cp-arrnth": "العنصر الرابع حاجة، والـ array element 4 حاجة تانية"
     }
    },
    {
     "h": "تعريف الـ array",
     "pts": [
      "محتاج 3 حاجات بالترتيب: النوع، وبعده الاسم، وبعده عدد العناصر بين أقواس مربعة.",
      "أول مثال بيعرّف array اسمها <code>balance</code> فيها 10 عناصر من النوع double.",
      "الحجم لازم يبقى <b>رقم صحيح ثابت أكبر من صفر</b>، والنوع أي data type صحيح في <bdi dir=\"ltr\">C++</bdi>.",
      "ممكن تعرّف أكتر من array من نفس النوع في سطر واحد وتفصل بينهم بـ comma.",
      "الأحسن تحط الحجم في <b>const</b>. لو عايز تغيره بعدين هتعدل سطر واحد بس.",
      "الـ compiler بيحجز المكان كله ساعة التعريف: عدد العناصر مضروب في حجم العنصر الواحد. يعني 10 عناصر int بياخدوا 40 byte.",
      "يبقى المساحة بتعتمد على <b>النوع والحجم اللي عرّفته</b>، ومالهاش دعوة إنت مليت كام عنصر. دي جملة صح وغلط متكررة في الامتحانات."
     ]
    },
    {
     "h": "إزاي تدي الـ array قيم من الأول",
     "pts": [
      "الطريقة الأولى عنصر عنصر: بتعرّف الـ array مرة واحدة، وبعدها تحط القيم <b>من غير ما تكرر النوع</b>. الـ slide مكررة كلمة double قدام كل سطر، وده مش بيعمل compile ‡.",
      "الطريقة التانية في سطر واحد: القيم كلها بين أقواس معقوفة وبينهم comma. القيمة الرابعة في الـ slide مكتوبة مرة 17.0 ومرة 7.0، وده غلط كتابة ‡.",
      "عشان تصفّر كل العناصر استخدم أي طريقة من الاتنين دول.",
      "لو القيم أقل من الحجم، الباقي اللي على اليمين بيبقى <b>أصفار</b>. عشان كده لو كتبت 1 بس بين الأقواس، أول عنصر بس هو اللي بـ 1 والباقي أصفار.",
      "لو القيم أكتر من الحجم فده <b>error في الـ compile</b>. المثال فيه 6 قيم و5 أماكن بس. عدد القيم لازم يبقى أقل من أو يساوي الحجم.",
      "لو سبت الأقواس المربعة فاضية، الـ compiler بيعد القيم ويحدد الحجم بنفسه. 5 قيم يبقى 5 عناصر.",
      "لو ماديتش قيم خالص، العناصر جواها <b>garbage values</b> ‡ زي أي متغير عادي جوه الـ main. املا الـ array قبل ما تقرا منها."
     ],
     "figH": {
      "cp-arrinit": "تمن تعريفات: إيه اللي في الـ memory بعد كل واحد؟"
     }
    },
    {
     "h": "الوصول للعناصر، والقراية والطباعة بـ loop",
     "pts": [
      "عشان توصل لعنصر اكتب اسم الـ array، وبعده الـ index بين أقواس مربعة.",
      "أول جملة بتقرا العنصر <b>العاشر</b> وتحطه في متغير. والتانية بتكتب في العنصر <b>الخامس</b>. لاحظ إن الترتيب أكبر من الـ index بواحد.",
      "أي برنامج arrays فيه 3 خطوات: (1) تعريف، (2) تحط قيم، (3) توصل للقيم وتستخدمها.",
      "الـ for هي أنسب loop هنا لأن العدد معروف. ابدأ من <b>صفر</b> واستخدم علامة أصغر من، من غير يساوي.",
      "البرنامج ده بيلف على العناصر كلها ويطبع كل واحد في سطر. اللف على العناصر اسمه traversing.",
      "مثال 1 في الـ Lab: loop بتقرا 5 أرقام وتخزنهم، و loop تانية بتطبعهم. كل لفة بتقرا في عنصر جديد لأن <code>i</code> بتزيد.",
      "ماينفعش تقرا أو تطبع array أرقام كلها مرة واحدة. لازم loop. ولو طبعت الاسم لوحده هيطلعلك address مش القيم."
     ],
     "figH": {
      "cp-arrloop": "تلات أشكال للـ loop: واحد بس بيزور كل عنصر مرة"
     }
    },
    {
     "h": "برامج المحاضرة: طباعة الـ array في جدول",
     "pts": [
      "الـ <code>setw</code> بتحجز عدد خانات <b>للحاجة اللي بعدها بس</b>، والكلام بيتزق لليمين. لازم معاها الـ header اللي اسمه iomanip.",
      "البرنامج الأول: القيم متحطة ساعة التعريف، والـ loop بتطبع رقم المكان وجنبه القيمة.",
      "لاحظ إن العمود الأول بيبدأ من 0 وبينتهي عند 9، مع إن العدد 10.",
      "البرنامج التاني بيملا الـ array بـ loop، وكل عنصر قيمته رقم مكانه زائد 100. الـ comment اللي في الـ slide بيقول أصفار، بس الكود مش بيعمل كده ‡.",
      "البرنامج التالت بيملا الـ array بالأرقام الزوجية من 2 لـ 20 بالمعادلة دي:<span class=\"ltr\">s[i] = 2 + 2 * i</span>لما الـ index يبقى صفر القيمة 2، ولما يبقى 9 القيمة 20.",
      "لو طلب منك رقمين بعد العلامة العشرية ‡ استخدم الجملة دي مع iomanip. دي بتفضل شغالة على كل اللي بعدها، عكس setw. جت في فاينال <bdi dir=\"ltr\">2020/21</bdi>."
     ],
     "figH": {
      "cp-arrfill": "تلات loops بتملا array (التالتة هي التمرين الأول)"
     }
    },
    {
     "h": "تمارين تتبع على الـ index",
     "pts": [
      "أول تمرين: الـ loop بتملا الأماكن الفردية بس، والأماكن الزوجية فاضلة أصفار من التعريف. الأرقام بتتطبع لازقة في بعض لأن مفيش مسافة:<span class=\"ltr\">0203040506</span>",
      "تاني تمرين: ابدأ من جوه لبره. في السطر التالت اجمع القيمتين الأول، المجموع 3، وبعدين هات العنصر رقم 3. الناتج:<span class=\"ltr\">2212</span>",
      "تالت تمرين: نسخة معكوسة. أول عنصر في الجديدة هو آخر عنصر في القديمة. المكان المقابل بيتحسب كده:<span class=\"ltr\">size - 1 - h</span>",
      "الـ slide كاتبة الناتج في سطرين، الأصلية وتحتها المعكوسة. عشان يطلع كده فعلا لازم كل array تتطبع في loop لوحدها.",
      "فيه غلطتين في الـ slide ‡: ناقص semicolon، وجملة الطباعة فيها endl في النص، فالناتج الحقيقي 11 سطر قصير مش سطرين.",
      "الـ slides دي كاتبة <code>void main</code> والصح في <bdi dir=\"ltr\">C++</bdi> إنها <code>int main</code> ‡."
     ],
     "figH": {
      "cp-arrnest": "مكان جوّه مكان: افتحها من جوّه لبره",
      "cp-arrmirror": "النسخة المعكوسة عنصر عنصر"
     }
    },
    {
     "h": "العناوين واسم الـ array والـ sizeof",
     "pts": [
      "علامة <code>&amp;</code> هي الـ address operator. من غيرها بتاخد القيمة، وبيها بتاخد مكان العنصر في الـ memory.",
      "البرنامج بيقرا الحجم والعناصر، وبعدين يطبع كل قيمة وجنبها عنوانها، وفي الآخر يطبع اسم الـ array لوحده.",
      "العناوين بتزيد 4 كل مرة، لأن الـ int بياخد 4 bytes، وده دليل إن العناصر جنب بعض. الأرقام نفسها مكتوبة hexadecimal وبتتغير كل تشغيلة ‡.",
      "اسم الـ array لوحده هو <b>عنوان أول عنصر</b>. يعني طباعة <code>a</code> زي طباعة <code>&amp;a[0]</code> بالظبط. وده سؤال متكرر.",
      "خلاصة الحتة دي: لو فيه أقواس من غير علامة العنوان يبقى قيمة، ولو الاسم لوحده يبقى عنوان.",
      "الـ <code>sizeof</code> بتديك الحجم بالـ bytes. البرنامج بيستخدمها عشان يعرف عدد العناصر من غير ما تكتبه بإيدك.",
      "المهم في الناتج 3 أرقام: الحجم كله 40، والعنصر الواحد 4، وعدد العناصر 10.",
      "عدد العناصر بيطلع من قسمة حجم الـ array كلها على حجم عنصر واحد، مش العكس.",
      "تصحيحات ‡: برنامج الـ sizeof في الـ slide فيه علامة طباعة زيادة وعلامة ناقصة وناقص endl. وبرنامج العناوين بياخد الحجم من المستخدم، وده بيشتغل على g++ بس، والقاعدة إن الحجم يبقى ثابت."
     ],
     "figH": {
      "cp-arraddr": "قيمة ولا عنوان ولا حجم؟ اضغط على أي تعبير"
     }
    },
    {
     "h": "برامج تانية: expressions وأصفار وحجم متساب",
     "pts": [
      "القيم اللي بين الأقواس ممكن تبقى expressions. هنا فيه 7 قيم لـ 10 عناصر.",
      "الحساب بيمشي من الشمال لليمين، وقيمة n بتتغير في السكة. آخر 3 عناصر مالهمش قيم فبقوا أصفار.",
      "افتكر من المحاضرة 3: لو العلامة بعد المتغير، بناخد القيمة القديمة وبعدين يتغير. لكن الجمع مع يساوي بيديك القيمة الجديدة.",
      "أقواس فاضية معناها إن العشر عناصر كلهم أصفار.",
      "هنا الحجم متساب والقيم كتير، والـ compiler عدهم 43. عشان كده آخر index طلع 42 مش 43.",
      "في اتنين من الـ slides دي الحجم متعرّف int عادي ‡. اكتب قبلها <code>const</code> عشان تبقى صح."
     ],
     "figH": {
      "cp-arrexpr": "شوف n وهي بتتغيّر والقيم بتتحسب"
     }
    },
    {
     "h": "المجموع والمتوسط والـ maximum ومكانه (Lab 6)",
     "pts": [
      "مثال 2: المجموع بيبدأ من <b>صفر</b>، وكل لفة بنزود عليه عنصر. القسمة بتحصل مرة واحدة <b>بعد</b> الـ loop.",
      "المجموع 92 والمتوسط 15.3333. لو كل المتغيرات int الكسر هيضيع ويطلع 15.",
      "مثال 3: افترض إن أول عنصر هو الأكبر، وقارنه بالباقي. كل ما تلاقي أكبر، حدّث <b>القيمة والمكان مع بعض</b>.",
      "الـ slide ناسية أقواس الـ if ‡، فسطر الـ index بيتنفذ كل لفة ودايما يطلع 4. طلع صح عندهم بالصدفة لأن الأكبر كان آخر واحد. جملتين تحت if لازم أقواس معقوفة.",
      "ابدأ الـ max من <b>أول عنصر</b> مش من صفر. لو كل الأرقام سالبة زي درجات الحرارة، الصفر هيفضل هو الأكبر وده غلط. وللأصغر اعكس علامة المقارنة.",
      "لو عايز اسم صاحب أعلى درجة: اعمل 2 arrays متوازيين، نفس الـ index لنفس الشخص. لف مرة تجيب أعلى درجة، ومرة تانية تطبع كل اللي جابوها، لأن ممكن يبقوا أكتر من واحد."
     ],
     "figH": {
      "cp-arrmax": "المجموع والأكبر، والأقواس الناقصة بتعمل إيه"
     }
    },
    {
     "h": "أنماط البرامج في الـ Sheet وواجب الـ Lab",
     "pts": [
      "معظم البرامج نفس الشكل: loop تخزن، و loop تستخدم. اللي بيتغير سطر واحد في النص زي الجدول. صفّر العدادات قبل الـ loop واطبع بعدها.",
      "ركز في الكلام: older than 18 يعني الـ 18 نفسها مش محسوبة. لكن 18 or older معناها إنها محسوبة.",
      "في Sheet 13 النجاح من 13 وانت طالع، فالـ 13 نفسها ناجحة. محتاج عدادين و if معاها else.",
      "عشان تطبع بالعكس ابدأ من آخر index وانزل لحد الصفر. الشرط لازم يبقى أكبر من <b>أو يساوي</b> صفر، وإلا أول رقم مش هيتطبع.",
      "لعد الزوجي والفردي اختبر <b>العنصر نفسه</b> مش رقم مكانه. دي غلطة مشهورة.",
      "لو السؤال محدد range، حط while بعد القراية تعيد الإدخال طول ما الرقم بره الحدود. الربط بينهم بـ OR.",
      "واجب الـ Lab فيه برنامجين: درجات 4 طلاب، ومحل البقالة. الاتنين محلولين في الـ Q&amp;A بتاعة المحاضرة دي."
     ]
    },
    {
     "h": "تدريب: طلّع الغلط",
     "pts": [
      "الفاينال كتير بيجيب برنامج فيه 5 غلطات. راجع بالترتيب: (1) الـ header والـ semicolon، (2) الحجم مع عدد القيم، (3) الـ loop، (4) القيمة الابتدائية، (5) كتابة العنصر بالـ index، (6) الأقواس، (7) اتجاه العلامات في الطباعة والقراية، (8) القسمة.",
      "جرب بنفسك الأول قبل ما تبص على الحل: الكود المفروض يطبع متوسط 4 درجات وفيه 5 غلطات.",
      "الحل: (1) الحجم أصغر من عدد القيم، (2) المجموع بادئ من 1، (3) الـ loop بتعدي آخر عنصر، (4) الجمع مكتوب بالعكس، (5) علامة الطباعة غلط. بعد التصحيح الناتج 14.25.",
      "اكتب نوع الغلطة كمان: الـ syntax بيوقف الـ compile، والـ logic بيشتغل بس الناتج غلط، والقسمة على صفر غلطة run-time ‡."
     ]
    },
    {
     "h": "الـ char arrays والـ \\0 ‡ (إضافة صغيرة)",
     "pts": [
      "الجزء ده مش في الـ slides، بس فاينال <bdi dir=\"ltr\">2020/21</bdi> جاب عليه سؤال ‡. الكلمة ممكن تتخزن في array من النوع char، كل حرف في عنصر.",
      "لازم الكلام ينتهي بحرف خاص اسمه الـ null character، وده بيقول للـ <bdi dir=\"ltr\">C++</bdi> إن الكلام خلص هنا ‡.",
      "لو كتبت الكلمة بين double quotes الـ null بيتضاف لوحده ‡. عشان كده كلمة من 4 حروف بتاخد 5 عناصر.",
      "لو كتبت حرف حرف لازم تحط الـ null بإيدك في الآخر ‡. لو نسيته هتبقى array حروف عادية مش string، والطباعة هتكمل قراية بعد آخرها.",
      "لو الحجم أكبر من الكلمة عادي، الباقي أصفار. لكن 4 أماكن لكلمة من 4 حروف error، لأن مفيش مكان للـ null ‡.",
      "الاستثناء هنا إن طباعة اسم الـ char array بتطلع <b>الكلام نفسه</b> مش العنوان ‡."
     ]
    },
    {
     "h": "من المذكرة: زيادات على الـ arrays",
     "pts": [
      "الأقواس المربعة ليها <b>استخدامين</b>: في التعريف بتقول <b>الحجم</b>، وفي أي حتة تانية بتقول <b>رقم العنصر</b>. والنوع بيتكتب في التعريف بس.",
      "الحجم لازم يكون <b>ثابت</b> ومعروف قبل ما البرنامج يشتغل.",
      "القيم في الأول: الـ array اللي جوه function (الـ local) فيها قيم عشوائية لو ما اديتهاش قيم. والـ <b>global</b> بتتملي <b>أصفار</b> لوحدها.",
      "لو الحجم 5 وكتبت المكان رقم 5، مفيش <b>compilation error</b>، بس البرنامج ممكن يغلط وهو شغال.",
      "لو كتبت <code>a[2]++</code> فإنت بتزود <b>القيمة</b> اللي في المكان 2 مش المكان نفسه.",
      "العنصر نفسه ممكن يبقى index. في البرنامج: b خدت العنصر رقم 3 يعني 40، والعنصر رقم 0 قيمته 1، فالتعديل حصل في العنصر رقم 1 وبقى 82، وآخر عنصر زاد وبقى 2.",
      "مثال المجموع في المذكرة ناتجه <b>12206</b>، بالجمع جوه for.",
      "بنستخدم الـ arrays في المصفوفات والجداول والـ strings وغيرها. ميزتها إن الوصول <b>سريع</b> لو عارف المكان، وعيبها إن الحجم <b>ثابت</b> والبحث والمسح بطيئين."
     ]
    }
   ],
   "cards": [
    "مجموعة عناصر ورا بعض، حجمها ثابت، وكلها من نفس النوع.",
    "مجموعات من داتا ليها علاقة ببعض، والـ array واحدة منهم.",
    "في أماكن جنب بعض. أصغر عنوان لأول عنصر وأكبر عنوان لآخر عنصر.",
    "الرقم اللي بين الأقواس المربعة، ومعناه العنصر بعيد كام خطوة عن الأول.",
    "صفر، وبيسموه ساعات الـ zeroth element.",
    "الحجم ناقص واحد. لو العدد 12 يبقى آخر index هو 11.",
    "ده ترتيب، فاطرح واحد: 3.",
    "هنا الرقم هو الـ subscript نفسه: 4، وهو الخامس في الترتيب.",
    "الترتيب: النوع، وبعده الاسم، وبعده الحجم بين أقواس مربعة.",
    "رقم صحيح ثابت أكبر من صفر.",
    "رقم صحيح أو expression ناتجه رقم صحيح، وبيتحسب الأول قبل ما نروح للعنصر.",
    "الباقي اللي على اليمين بيبقى أصفار.",
    "بيطلع error في الـ compile.",
    "الـ compiler بيعد القيم بنفسه، فالعدد 3.",
    "يا إما صفر بين الأقواس، يا إما أقواس فاضية.",
    "النوع والحجم اللي اتعرّف، مش عدد العناصر اللي اتملت.",
    "اقسم حجم الـ array كلها على حجم عنصر واحد.",
    "العلامة هي <code>&amp;</code>، وبتجيب مكان العنصر في الـ memory مش قيمته.",
    "اسم الـ array لوحده هو عنوان أول عنصر.",
    "المميزات: كود أقل، ووصول مباشر لأي عنصر، وسهولة اللف والتعديل والترتيب. العيب: الحجم ثابت.",
    "افترض إن أول عنصر هو الأكبر، وقارنه بالباقي، وحدّثه كل ما تلاقي أكبر، واطبع بعد الـ loop.",
    "لازم ينتهي بالـ null character، والـ double quotes بتضيفه لوحدها ‡.",
    "الـ global بتبقى أصفار لوحدها، والـ local فيها قيم عشوائية."
   ],
   "qa": [
    "ركز في الفرق: الـ fourth element مكانه 3، والـ seventh element مكانه 6، لكن array element 4 مكانه 4، و array element 9 مكانه 9. الـ sheet بيقفز في الترقيم من (f) لـ (i). في الناتج كل العناصر أصفار ما عدا مكان 6 ومكان 9.",
    "محتاج 2 arrays: واحدة أسماء (string) وواحدة درجات (float)، ونفس الـ index لنفس الطالب. الخطوات: (1) اقرا وراجع الدرجة من 0 لـ 50 واجمع، (2) اقسم على 10، (3) هات أعلى درجة، (4) لف تاني واطبع كل اسم درجته بتساوي الأعلى. الحرف s اللي بين القوسين في السؤال معناه إنهم ممكن يبقوا أكتر من واحد.",
    "الـ loop الأولى بتخزن، والتانية بتستخدم القيم المتخزنة زي ما السؤال طالب. العداد بيبدأ من صفر، والشرط أكبر من 18 من غير يساوي. لو دخلت الأرقام من 1 لـ 100 الناتج 82.",
    "المطلوب array واحدة ومجموع وعدادين. النجاح من 13 وانت طالع، يعني الشرط أكبر من أو يساوي. الناجحين والراسبين مجموعهم لازم يطلع 100، ودي طريقة سريعة تراجع بيها.",
    "اقرا عادي من صفر لأربعة، واطبع من أربعة لصفر. الغلطات المشهورة: تبدأ من 5 (بره الـ array)، أو تنسى علامة يساوي فأول رقم مايتطبعش.",
    "أبسط برنامج في الموضوع ده: 4 عناصر، وفيه loop بتقرا وبعدها loop بتطبع. النوع float عشان الدرجة ممكن يبقى فيها كسر.",
    "عدد الأصناف جاي من المستخدم، بس حجم الـ array لازم يبقى ثابت. الحل: عرّف 100 مكان واستخدم أول n بس. احفظ مكان الأغلى مش سعره بس، لأن المكان بيديك رقم الصنف والسعر مع بعض. الناتج في المثال: الصنف رقم 2 والمجموع 220.",
    "التعريف لازم يبقى فيه 3 كلمات: حجم ثابت، وعناصر متتالية، ونفس النوع. المميزات خمسة والعيب واحد وهو إن الحجم ثابت.",
    "أربع طرق: (1) عنصر عنصر، (2) قايمة كاملة في سطر واحد، (3) تصفير الكل، (4) من غير حجم والـ compiler يعد. لو القيم أقل الباقي أصفار، ولو أكتر error.",
    "الأولى قيمة، والتانية والتالتة عنوان أول عنصر. وعدد العناصر بيطلع من قسمة الحجم الكلي على حجم عنصر واحد، وفي المثال 10.",
    "أربع loops على نفس الـ array الأصلية. في التالتة قف قبل آخر عنصر، لأن مفيش حاجة بعده. المجموع 61. وحل المذكرة مكتوب بلغة تانية ومش هيعمل compile في <bdi dir=\"ltr\">C++</bdi> ‡.",
    "اقرا كل رقم وخزنه، ولو أكبر من أو يساوي 10 زود العداد. المذكرة بتجمع ناتج الشرط نفسه، لأن الصح بواحد والغلط بصفر.",
    "ابدأ الاتنين بأول عنصر، ولف على الباقي. الأكبر 234 والأصغر 4."
   ],
   "quiz": [
    [
     "صح: النوع وبعده الاسم وبعده الحجم، والصفر بين الأقواس بيصفّر العناصر كلها.",
     "الحجم متساب، فالـ compiler هيعد قيمة واحدة ويعمل array من عنصر واحد بس.",
     "الحجم لازم يبقى بين أقواس مربعة. الأقواس المدورة مش بتعمل array والسطر مش هيعمل compile.",
     "مفيش أقواس مربعة، فده متغير واحد عادي قيمته صفر مش array."
    ],
    [
     "ده اسمه array element 4، وفي الترتيب هو الخامس.",
     "صح: العد بيبدأ من صفر، فالرابع في الترتيب مكانه 3.",
     "هنا زودت واحد بدل ما تطرح واحد. المكان 5 بتاع العنصر السادس.",
     "الأقواس المدورة معناها إنك بتنادي function، والعنصر لازم أقواس مربعة."
    ],
    [
     "المكان 8 هو التاسع في الترتيب، لكن array element 9 معناها إن الـ subscript نفسه 9.",
     "آخر مكان في 10 عناصر هو 9، فالمكان 10 بره الـ array.",
     "صح: الرقم بعد كلمة element هو الـ subscript نفسه، وهنا هو آخر عنصر.",
     "مفيش عنصر متحدد. اسم الـ array لوحده ماينفعش تحط فيه قيمة، وده error."
    ],
    [
     "المكان 7 هو array element 7، وده التامن في الترتيب.",
     "المكان 8 بتاع العنصر التاسع، يعني بعد المطلوب بمكانين.",
     "المكان صح بس الجملة مقلوبة: المتغير لازم يبقى على الشمال والقيمة على اليمين.",
     "صح: السابع في الترتيب مكانه 6، والعنصر مكتوب على شمال علامة التساوي."
    ],
    [
     "بتبدأ من المكان 5 وده بره الـ array، وبتقف قبل الصفر فأول رقم مش هيتطبع.",
     "صح: بتبدأ من آخر مكان 4 وتنزل لحد الصفر، فالخمسة بيتطبعوا بالعكس.",
     "الشرط ناقصه يساوي، فالـ loop هتقف قبل المكان صفر وأول رقم هيضيع.",
     "دي بتطبع بنفس ترتيب الإدخال مش بالعكس."
    ],
    [
     "دي بتحسب كمان اللي عندهم 18 بالظبط، وهما مش أكبر من 18.",
     "هنا بتختبر رقم المكان مش السن، فالناتج مالوش علاقة بالأعمار.",
     "صح: بتختبر السن المتخزن، وأكبر من 18 معناها من غير يساوي.",
     "الاسم من غير index هو عنوان أول عنصر مش سن، فماينفعش يتقارن بـ 18."
    ],
    [
     "صح: من 13 وانت طالع يعني الـ 13 نفسها ناجحة، فلازم يساوي.",
     "اللي جاب 13 بالظبط هيتحسب راسب مع إنه ناجح.",
     "الاتجاه معكوس: دي بتختار من صفر لـ 13 وأغلبهم راسبين.",
     "هنا المكان والقيمة متبدلين: بتختبر طالب واحد بس وتقارن درجته بالعداد."
    ],
    [
     "ده لو القيم اتحطت في الأماكن الزوجية، يعني نسيت الزائد واحد اللي في الـ subscript.",
     "الأماكن صح بس القيم غلط: الكود بيخزن h زائد 2 فالبداية من 2.",
     "الأصفار ناقصة: الـ loop التانية بتطبع العشر عناصر كلهم.",
     "صح: الأماكن الفردية خدت من 2 لـ 6 والأماكن الزوجية فضلت أصفار."
    ],
    [
     "في السطر التالت رقم 3 هو المكان بس، والمطلوب القيمة اللي في المكان ده وهي 1.",
     "صح: الأول 2، والتاني 2، والتالت مكانه 3 وقيمته 1، والرابع بيرجع لـ 2.",
     "ده لو عديت الأماكن من واحد بدل صفر، فقريت القيمة التانية بدل التالتة.",
     "الناتج التاني والتالت متبدلين: التاني قيمته 2 والتالت قيمته 1."
    ],
    [
     "دي القيم مكتوبة جنب بعض. علامة الجمع بتجمعهم الأول وبعدين تطبع.",
     "هنا جمعت أرقام الأماكن، والمطلوب جمع القيم اللي جواها.",
     "صح: مجموع أول 3 قيم بيطلع سالب 39.",
     "علامة السالب ضاعت: أول قيمة سالب 45 مش 45."
    ],
    [
     "صح: الـ subscript بيتحسب الأول ويطلع 11، والقيمة 2 بتتخزن هناك.",
     "المكان والقيمة متبدلين: اللي بين الأقواس هو المكان.",
     "المكان 11 هو رقم 12 في الترتيب لأن العد من صفر.",
     "المجموع رقم واحد وهو 11، فعنصر واحد بس اللي بيتغير."
    ],
    [
     "الـ <bdi dir=\"ltr\">C++</bdi> مش بيرمي القيم الزيادة في هدوء، ده بيرفض السطر كله.",
     "الحجم بيتحدد من القيم بس لو الأقواس فاضية، وهنا مكتوب 5.",
     "القيم مش بتلف وترجع للأول، والسطر أصلا مش بيعمل compile.",
     "صح: 6 قيم و5 أماكن بس، فده error في الـ compile."
    ],
    [
     "دي قيمة n قبل آخر عملية. الجمع بيحصل الأول وبعدين القيمة الجديدة بتتخزن.",
     "صح: زادت لـ 7.5 ورجعت 6.5 وبعدين زادت 2 فبقت 8.5.",
     "هنا نسيت خطوة النقصان اللي رجعت القيمة لـ 6.5.",
     "الأصفار للأماكن اللي مالهاش قيم: 7 و8 و9. المكان 6 له قيمة."
    ],
    [
     "ده ناتج البرنامج الصح. من غير أقواس سطر المكان مش تابع للـ if.",
     "المكان صح، بس الأكبر بيتغير لما نلاقي أكبر منه بس، فبيفضل 20.",
     "صح: أول سطر بس تابع للـ if، والتاني بيتنفذ كل لفة ويقف عند 4.",
     "دي القيم الابتدائية، والـ loop غيرت الاتنين."
    ],
    [
     "صح: المكان بيتحجز للحجم المعرّف كله، 20 في 8 بـ 160.",
     "ده حساب العناصر المليانة بس، والحجز بيبقى للعشرين كلهم.",
     "هنا استخدمت حجم الـ int، والـ double بياخد 8.",
     "ده عدد العناصر مش عدد الـ bytes اللي الـ array بتاخدها."
    ],
    [
     "دي بتنفع مع الصفر بس، لأن الباقي بيبقى أصفار. هنا أول عنصر بس بـ 5.",
     "صح إنها غلط: أول عنصر بس اللي بـ 5 والتسعة الباقيين أصفار."
    ],
    [
     "العناصر بتتطبع بـ loop. الاسم لوحده مش معناه كل العناصر.",
     "صح إنها غلط: اسم الـ array هو عنوان أول عنصر، فهيطبع عنوان."
    ],
    [
     "أول قيمة مش بتروح للآخر، دي اتمسحت في أول خطوة.",
     "مفيش حاجة كتبت صفر في الآخر، وآخر عنصر فضل زي ما هو بـ 5.",
     "ده تحريك لليمين، والكود بيجيب العنصر اللي بعده يعني تحريك للشمال.",
     "صح: كل مكان خد قيمة اللي بعده، وآخر واحد فضل 5."
    ],
    [
     "ده أول عنصر، وأي array بتبدأ من المكان صفر.",
     "الناتج 6، وده جوه الحدود من 0 لـ 7.",
     "صح: الأماكن من 0 لـ 7، والمكان 8 مش موجود.",
     "الناتج 7 وده آخر عنصر موجود."
    ],
    [
     "ده العنصر اللي جوه بس، ولازم قيمته تبقى المكان.",
     "ده العنصر رقم 1، مش اللي مطلوب.",
     "صح: اللي جوه قيمته 3، فالمطلوب العنصر رقم 3 وقيمته 1.",
     "العنصر رقم صحيح، فينفع يتحط كمكان عادي."
    ],
    [
     "حجم الـ array كلها على حجم عنصر واحد بيطلع عدد العناصر، زي 40 على 4 يساوي 10.",
     "المحاضرة استخدمت نفس التعبير ده وطلع العدد مظبوط."
    ],
    [
     "ده متغير int عادي مش array.",
     "كلمة array مش بتتكتب في الـ declaration.",
     "الترتيب: النوع وبعده الاسم وبعده الـ size بين أقواس مربعة.",
     "الترتيب مقلوب، النوع لازم يكون الأول."
    ],
    [
     "الـ index رقم 2 هو العنصر التالت.",
     "العد من 0، فالعنصر الرابع رقمه 3.",
     "الـ index رقم 4 هو العنصر الخامس.",
     "الرقم 6 عدد العناصر، وآخر index هو 5."
    ],
    [
     "القيم بين أقواس معقوفة، ولو الـ size مش مكتوب الـ compiler بيعد القيم لوحده.",
     "الأقواس حوالين القيم ناقصة.",
     "الـ size بيتكتب بين أقواس مربعة مش مدورة.",
     "الأقواس غلط بعد الاسم وناقصة حوالين القيم."
    ],
    [
     "عناصر الـ array جنب بعض في الـ memory وكل واحد بنوصله بالـ index.",
     "مثال العناوين في المحاضرة بيبين إن كل عنصر بعد اللي قبله بـ 4 bytes."
    ],
    [
     "ده أول عنصر.",
     "العد من 0 فالعنصر الرابع هو رقم 3.",
     "ده العنصر الخامس في الترتيب.",
     "ده العنصر التالت."
    ],
    [
     "اسم الـ array لوحده هو عنوان أول عنصر، فطباعته بتطبع العنوان. حرف t ناقص في الورقة غلطة مطبعية.",
     "ده بيطبع قيمة أول عنصر مش عنوانه.",
     "ده بيطبع قيمة تاني عنصر.",
     "فيه اختيار صح وهو طباعة اسم الـ array."
    ],
    [
     "علامة @ مش operator في <bdi dir=\"ltr\">C++</bdi> أصلًا، وممنوعة كمان في أسماء المتغيرات.",
     "علامة # بتبدأ سطر preprocessor زي include، ومالهاش علاقة بالعناوين.",
     "علامة <code>&amp;</code> قبل اسم المتغير بترجع عنوانه في الـ memory، زي <code>&amp;a[j]</code> في مثال الـ arrays.",
     "علامة % بتجيب باقي القسمة، مش العنوان."
    ],
    [
     "الـ index رقم 8 موجود، بس ده العنصر رقم 9 في الترتيب مش الأخير.",
     "الـ index رقم 5 موجود، بس ده العنصر رقم 6 في الترتيب مش الأخير.",
     "العد بيبدأ من 0، فآخر index هو عدد العناصر ناقص واحد، يعني 9.",
     "الـ index رقم 6 موجود، بس ده العنصر رقم 7 في الترتيب مش الأخير."
    ],
    [
     "ده بيطلع الحجم بالـ bytes مش العدد.",
     "حجم الـ array كلها على حجم عنصر واحد يطلع عدد العناصر.",
     "القسمة مقلوبة ونتيجتها 0.",
     "الضرب في 10 مالوش معنى هنا."
    ],
    [
     "أول نص في الجملة صح (نوع البيانات)، بس التاني غلط: المهم الـ size المعلن مش العناصر المليانة.",
     "الـ memory بتتحجز وقت الـ declaration على حسب نوع البيانات والـ size المكتوب، مش عدد العناصر اللي اتملت. مثلًا <code>int c[10]</code> بتاخد 40 byte حتى لو فاضية. فيه إجابة مكتوبة لورقة <bdi dir=\"ltr\">2022/23</bdi> معلّماها صح، بس ده عكس المحاضرة."
    ],
    [
     "بنوصل لأي عنصر باسم الـ array وبعده رقمه بين الأقواس المربعة، والرقم ده اسمه subscript أو index.",
     "الجملة سليمة، زي c[4] بالظبط: الاسم c والـ subscript هو 4."
    ],
    [
     "الرقم 5 بتاع \"العنصر السادس\" ودي عبارة مختلفة.",
     "الرقم 4 هو array element 4 مش 6.",
     "عبارة \"array element 6\" معناها إن الـ subscript هو 6 نفسه، وهو في الترتيب العنصر رقم 7 لأن العد بيبدأ من 0.",
     "هو السابع في الترتيب بس الـ subscript بتاعه 6."
    ],
    [
     "التعبير array[0] هو قيمة أول عنصر مش عنوانه.",
     "الأقواس المدورة معناها استدعاء function، وده غلط مع الـ array.",
     "التعبير array[1] قيمة تاني عنصر، لا عنوان ولا أول عنصر.",
     "اسم الـ array لوحده هو عنوان أول عنصر فيها."
    ],
    [
     "عبارة \"array element 5\" معناها إن الـ subscript هو 5 نفسه، وهو في الترتيب العنصر رقم 6 لأن العد بيبدأ من 0.",
     "الرقم 4 بتاع \"العنصر الخامس\" ودي عبارة تانية.",
     "هو السادس في الترتيب بس الـ subscript بتاعه 5.",
     "الإجابة الصح موجودة وهي 5."
    ],
    [
     "الـ index رقم 3 موجود، بس ده العنصر رقم 4 في الترتيب مش الأخير.",
     "الرقم 5 هو عدد العناصر نفسه، والـ index ده بره الـ array.",
     "العد بيبدأ من 0، فآخر index هو عدد العناصر ناقص واحد، يعني 4.",
     "الرقم 88 بره الـ array خالص، آخر index مسموح هو 4."
    ],
    [
     "صح بس ناقص، لأن نفس الرقم اسمه index كمان.",
     "الـ members هي القيم المتخزنة نفسها، مش أرقام أماكنها.",
     "صح بس ناقص، لأن نفس الرقم اسمه subscript كمان.",
     "الرقم ده اسمه subscript واسمه كمان index، فالاختيارين A و C صح مع بعض."
    ],
    [
     "كل عناصر الـ array من نفس النوع.",
     "الـ array ممكن تكون أي نوع مش char بس.",
     "مينفعش نوعين في array واحدة.",
     "فيه اختيارات غلط، فمينفعش كلهم."
    ],
    [
     "أول عنصر رقمه 0 واسمه كمان zeroth element.",
     "دي جملة المحاضرة، والرقم 1 بتاع العنصر التاني."
    ],
    [
     "الجزء الصح بس إنه السادس، لكن الرقم 6 بتاع العنصر السابع.",
     "الـ subscript بتاعه 5 مش 6، وهو فعلًا العنصر السادس وبيتكتب <bdi dir=\"ltr\">c[5]</bdi>."
    ],
    [
     "مفيش نوع بيانات، والـ size بين أقواس غلط.",
     "أول كلمة لازم تكون نوع بيانات زي int.",
     "ده متغير واحد اسمه array مش array حقيقية.",
     "الترتيب: النوع والاسم والـ size بين أقواس مربعة."
    ],
    [
     "الـ array مجموعة عناصر من نفس النوع.",
     "العناصر مش مختلفة في النوع، وممكن القيم تتكرر كمان.",
     "الـ array ليها نوع واحد بس.",
     "الاختيار الأول هو التعريف الصح."
    ],
    [
     "الغلط في آخر الجملة بس: النوع واحد مش مختلف.",
     "الـ array عناصرها كلها من نفس النوع."
    ],
    [
     "الوصف ده بتاع \"العنصر الرابع\" اللي رقمه 3، مش array element 4.",
     "عبارة array element 4 معناها <bdi dir=\"ltr\">a[4]</bdi> وهو العنصر الخامس."
    ],
    [
     "الـ double quotes بتضيف علامة النهاية لوحدها.",
     "النص في الـ char array لازم ينتهي بـ \\0، والاختيار ده من غيرها فمش string سليمة.",
     "الـ size أكبر من النص وده مسموح والباقي أصفار.",
     "علامة النهاية مكتوبة بإيدنا، فهو سليم."
    ]
   ],
   "extra": [
    [
     "ده مجموع الستة كلهم، والـ loop بتنط عنصر كل مرة.",
     "صح: الأماكن 0 و2 و4، ومجموع قيمهم 12.",
     "ده مجموع الأماكن الفردية، والـ loop بادئة من صفر.",
     "هنا جمعت أرقام الأماكن نفسها مش القيم."
    ],
    [
     "هنا جمعت الرقم على طول، بس كل عنصر بياخد 4 bytes.",
     "ده عنوان المكان 5 مش 6.",
     "صح: قبله 6 عناصر، كل واحد 4 bytes، يعني 24 بعد البداية.",
     "ده عنوان المكان 7، لأن أول عنصر عند 1000 نفسها."
    ],
    [
     "صح: المكان 4 مالوش قيمة فهو صفر، والمجموع 9.",
     "هنا افترضت إن آخر قيمة بتتكرر، والحقيقة الباقي أصفار.",
     "الـ garbage بيحصل لو مفيش قايمة قيم خالص، لكن هنا فيه.",
     "القيم الأقل مسموحة، الـ error لما القيم تبقى أكتر."
    ],
    [
     "دي القيمة بعد لفة واحدة، والـ loop بتلف 3 مرات.",
     "دي القيمة بعد لفتين، ولسه فاضل لفة.",
     "دي لفة زيادة: القيمة بعد التالتة 1، والرابعة كانت هتديك 5.",
     "صح: الخطوات 2 وبعدها 4 وبعدها 1."
    ],
    [
     "هنا حسبت الـ 18 مرتين مع إن الشرط أكبر من بس.",
     "صح: 25 و19 بس اللي أكبر من 18.",
     "ده مجموع القيمتين، لكن العداد بيزيد واحد كل مرة.",
     "ده عدد العناصر اللي الشرط ماتحققش معاها."
    ],
    [
     "ده الأكبر الحقيقي، بس الكود مش هيلاقيه لأنه بادئ من صفر.",
     "ده أصغر رقم، والشرط بيدور على الأكبر.",
     "صح: مفيش رقم أكبر من صفر فالقيمة ماتغيرتش. لازم تبدأ من أول عنصر.",
     "ده أول عنصر، بس الكود مابدأش منه وهو مش أكبر من صفر."
    ],
    [
     "صح: الـ loop بتلف 6 مرات والأماكن 5 بس. الشرط يبقى أصغر من 5.",
     "لو بدأت من 1 هتسيب أول عنصر. البداية صح والغلط في النهاية.",
     "كل عنصر متغير عادي، فالقراية بـ cin طبيعية جدا.",
     "القيم الابتدائية اختيارية، ممكن تعرّف وتملا بعدين."
    ],
    [
     "الحجم ناتجه 10 وده رقم صحيح ثابت، فمسموح.",
     "هنا الحجم const وده أسلوب المحاضرة نفسه.",
     "النوع ممكن يبقى أي نوع صحيح، والـ string واحد منهم.",
     "صح إنها المخالفة: الحجم لازم رقم صحيح، و2.5 كسر."
    ],
    [
     "ده محتاج array تانية زي المحاضرة، لأن أول قيمتين بيضيعوا قبل ما يتنسخوا.",
     "صح: أول مكانين اتغيروا، وبعدين آخر مكانين خدوا القيم الجديدة.",
     "الـ array بتتغير من أول خطوة، أول عنصر بقى 4.",
     "ده لو الـ loop بدأت من الآخر، لكنها بادئة من أول مكان."
    ],
    [
     "ماينفعش تساوي array بـ array مرة واحدة، ده error في الـ compile ‡.",
     "دي جملة واحدة لمكان واحد، وكمان المكان 3 بره الاتنين.",
     "صح: بتنسخ عنصر عنصر في الأماكن 0 و1 و2.",
     "الاتجاه معكوس: كده بتمسح a بقيم مش معروفة من b."
    ],
    [
     "دي الحروف بس، لكن فيه كمان الـ null في الآخر ‡.",
     "صح: 4 حروف ومعاهم الـ null اللي بيتضاف لوحده ‡.",
     "العنصر الواحد بيشيل حرف واحد، والكلمة 4 حروف.",
     "هنا ضربت في حجم الـ int، والسؤال أصلا عن عدد العناصر."
    ],
    [
     "ده لو الزيادة حصلت الأول. هنا القيمة القديمة بتتستخدم قبل الزيادة.",
     "بعد أول سطر المكان بقى 2، فالتاني مش هيطبع نفس العنصر.",
     "هنا عديت من واحد، والمكان 1 هو العنصر التاني.",
     "صح: طبع المكان 1 الأول، وبعدين زاد وطبع المكان 2."
    ]
   ]
  },
  "7": {
   "notes": [
    {
     "h": "الـ multidimensional arrays: array بأكتر من بُعد",
     "pts": [
      "لغة <bdi dir=\"ltr\">C++</bdi> بتسمح بـ array ليها أكتر من بُعد. بتكتب الـ type وبعده الاسم، وبعدهم حجم كل بُعد في قوسين مربعين لوحده.",
      "أي array ليها بُعدين أو أكتر اسمها multidimensional، ومش لازم تقف عند اتنين.",
      "مثال الـ ‎3D: عندك 3 أبعاد وكل واحد حجمه 3، فعدد العناصر هو ضرب الأحجام في بعض ويطلع 27.",
      "الرسمة عبارة عن 3 جداول ورا بعض. الرقم اللي في الخانة معناه: رقم الجدول، وبعده الصف، وبعده العمود. خد بالك الرسمة بتعد من 1 لكن الـ subscripts في الكود بتبدأ من صفر، فبننقص واحد من كل رقم.",
      "رسمة المقارنة بتقول إن كل بُعد زيادة معناه اتجاه جديد و subscript زيادة. الجدول فيه حجم كل مثال وعدد عناصره."
     ],
     "figH": {
      "cp-2d-box3": "اضغط على خانة: من رقم الرسمة لعنوانها في الكود"
     }
    },
    {
     "h": "الـ ‎2D array: صفوف وأعمدة",
     "pts": [
      "أبسط شكل من الـ multidimensional هو الـ ‎2D، وهو اللي عليه الأسئلة.",
      "تخيلها كأنها array وكل عنصر فيها هو نفسه array عادية، يعني كل صف عبارة عن ‎1D array.",
      "بنستخدمها لما الداتا شكلها جدول، زي درجات طلبة في كذا مادة.",
      "لو عندك m صفوف و n أعمدة يبقى اسمها m-by-n، وعدد العناصر هو ضرب الاتنين.",
      "في الـ declaration أول رقم دايمًا الصفوف، والتاني الأعمدة. الاسم بيمشي على نفس قواعد تسمية الـ variables.",
      "المثال الأول فيه 12 عنصر، والتاني فيه 8. الضرب بيجيب العدد في ثانية.",
      "كل العناصر من نفس النوع، مفيش صف int وصف تاني double.",
      "حجم الـ array في الـ memory هو عدد العناصر مضروب في حجم العنصر الواحد، فالـ 12 عنصر int بياخدوا 48 bytes. ‡"
     ]
    },
    {
     "h": "الـ subscripts: رقم الصف ورقم العمود",
     "pts": [
      "عشان توصل لعنصر محتاج رقمين: الصف الأول وبعده العمود. دي قاعدة ثابتة.",
      "الجدول هو نفس رسمة المحاضرة. في العنصر <code>a[2][1]</code> حرف الـ a هو اسم الـ array، والـ 2 رقم الصف، والـ 1 رقم العمود.",
      "العد بيبدأ من صفر، فآخر عنصر في array حجمها 3 في 4 هو <code>a[2][3]</code>. لو كتبت <code>a[3][4]</code> تبقى خرجت برا الـ array.",
      "السطر ده بيطبع تاني عنصر في أول صف، لأن الصفر معناه الأول والواحد معناه التاني.",
      "رسمة اللاب مسمية الصفوف من 1، لكن اللي مكتوب جوه الخانة بيبدأ من صفر. يعني الصف التالت رقمه 2.",
      "ممنوع تكتب الرقمين بينهم comma جوه أقواس مدورة. الـ compiler هيفتكر إنك بتنادي function اسمها a ويطلع error.",
      "كمان الـ comma جوه قوس مربع واحد غلط. كل رقم ليه قوسين مربعين لوحده. ‡"
     ],
     "figH": {
      "cp-2d-index": "اختار الحجم واضغط على عنصر: أنهي صف وأنهي عمود؟"
     }
    },
    {
     "h": "الـ initialization: تدي قيم وقت الـ declaration",
     "pts": [
      "ينفع تدي القيم في نفس سطر الـ declaration زي الـ ‎1D، بس هنا كل صف قيمه جوه أقواس لوحده.",
      "هنا كل صف واخد قيمه كاملة: الصف الأول 1 و 2، والصف التاني 3 و 4.",
      "لو صف ناقص قيم، الباقي فيه بيتملى أصفار. الصف الأول خد 1 بس فالخانة التانية بقت صفر، والـ 3 ماطلعتش مكانها.",
      "كل سطر جوه الأقواس هو صف. أول سطر للصف رقم صفر وهكذا، والترتيب ده بيسهّل القراية.",
      "الأقواس الداخلية اختيارية. من غيرها القيم بتتوزع صف صف: يملا الصف الأول كله وبعدين ينزل على التاني.",
      "مثال اللاب بنفس الفكرة: مرة بأقواس لكل صف ومرة من غيرها، والنتيجة واحدة. اكتب واحدة بس في برنامجك.",
      "لما تكون القيم ناقصة، الأقواس بتفرق: بيها كل صف بيكمل أصفار لوحده، ومن غيرها القيم تملا الصف الأول الأول.",
      "لو كتبت قيم أكتر من المكان، سواء صفوف زيادة أو قيم زيادة في صف، البرنامج مش هيعمل compile.",
      "ينفع تسيب عدد الصفوف فاضي لو كاتب القيم، لكن عدد الأعمدة لازم يتكتب. ‡"
     ],
     "figH": {
      "cp-2d-init": "كل قيمة في القايمة بتروح فين؟"
     }
    },
    {
     "h": "الـ nested loops: إزاي تلف على كل العناصر",
     "pts": [
      "عشان تلف على جدول محتاج loop جوه loop: الخارجية للصفوف والداخلية للأعمدة.",
      "مع كل صف، الـ loop الداخلية بتلف لفة كاملة على أعمدته، وبعدها ننزل للصف اللي بعده.",
      "مثال المحاضرة: <bdi dir=\"ltr\">5</bdi> صفوف وعمودين. الـ i لحد أصغر من 5 والـ j لحد أصغر من 2، نفس أرقام الـ declaration بالترتيب.",
      "الناتج 10 سطور لأن الـ endl جوه الـ loop الداخلية، فكل عنصر نزل في سطر لوحده.",
      "اللي جوه علامات التنصيص بيتطبع زي ما هو، والـ i والـ j برا العلامات عشان تتطبع قيمتهم مش الحرف نفسه.",
      "الجدول بيتتبع array تانية حجمها 2 في 3. لاحظ إن الـ j بترجع صفر كل ما الـ i تزيد. في الامتحان اعمل جدول زي ده."
     ],
     "figH": {
      "cp-2d-loop": "شغّل الـ loops الاتنين سطر سطر"
     }
    },
    {
     "h": "الطباعة على شكل جدول",
     "pts": [
      "مثال اللاب: بنطبع الـ array على شكل جدول. كلمة traversing معناها إننا نعدي على كل العناصر.",
      "كل صف في سطر لوحده، والعمودين تحت بعض مظبوطين.",
      "الـ tab بيظبط الأعمدة. الـ endl مكانها بعد الـ loop الداخلية وجوه الخارجية، يعني لما الصف يخلص.",
      "مكان الـ endl بيغير الشكل كله: جوه الداخلية كل عنصر في سطر، بعدها كل صف في سطر، ومن غيرها كله لازق في سطر واحد.",
      "الـ loop الخارجية لازم ليها أقواس عشان جواها حاجتين: الـ loop الداخلية وسطر الـ endl."
     ],
     "figH": {
      "cp-2d-endl": "سطر endl واحد في 3 أماكن بيطلّع 3 أشكال"
     }
    },
    {
     "h": "القراية من الـ user (لاب 7، المثال الأول)",
     "pts": [
      "المطلوب ناخد القيم من الـ user ونخزنها. نفس الـ loops بتاعة الطباعة بس مع <code>cin</code>.",
      "البرنامج ليه جزئين: loops للقراية وبعدها loops للطباعة. اسم المتغير في الـ loop التانية n بدل i، ومفيش فرق.",
      "القيم بتدخل صف صف: 1 و 12 للصف الأول، و 20 و 40 للصف التاني.",
      "سلايد اللاب فيها غلطات ‡: علامة تنصيص ناقصة، وقوس الـ for التالتة مش مقفول، وقوس إغلاق ناقص، والـ endl في مكان غلط. وكمان آخر سطر إدخال المفروض <code>num[1][1]</code>."
     ]
    },
    {
     "h": "جمع مصفوفتين",
     "pts": [
      "عشان تجمع لازم المصفوفتين نفس الحجم. بتجمع كل عنصر على العنصر اللي في نفس مكانه.",
      "برنامج المحاضرة فيه 3 خطوات: اقرا الأولى، اقرا التانية، اجمع واطبع. كل خطوة ليها nested loop.",
      "اتأكد بنفسك: العنصر اللي في الصف 1 والعمود 2 في الأولى قيمته 8، وفي التانية 80، والمجموع 88.",
      "السلايد بتطبع الأرقام لازقة في بعض، فزودنا tab وسطر جديد. وكمان <code>void main</code> مش standard، استخدم <code>int main</code>. ‡",
      "في اللاب الـ user هو اللي بيحدد الحجم. بنحجز أكبر حجم 5 في 5 ونلف لحد r و c بس.",
      "كل العناصر بواحد فكل ناتج 2. لو الـ user كتب رقم أكبر من 5 هنخرج برا الـ array، فالأحسن نتأكد من الرقم الأول. ‡"
     ],
     "figH": {
      "cp-mat-add": "الجمع: نفس المكان مع نفس المكان"
     }
    },
    {
     "h": "ضرب مصفوفتين",
     "pts": [
      "شرط الضرب إن عدد أعمدة الأولى يساوي عدد صفوف التانية. الناتج بياخد صفوف الأولى وأعمدة التانية.",
      "كل عنصر في الناتج هو صف من الأولى في عمود من التانية: اضرب كل زوج واجمع. مش ضرب العناصر اللي في نفس المكان.",
      "امسك الصف الأول من A وامشي بيه على العمود الأول من B: <bdi dir=\"ltr\">7 + 18 + 33 = 58</bdi>. كرر مع كل صف وكل عمود.",
      "محتاجين 3 loops: الـ i لصفوف A، والـ j لأعمدة B، والـ k بتمشي على الحجم المشترك، فهي عمود في A وصف في B.",
      "برنامج المحاضرة بعد التصليح. لاحظ إن الـ k لحد أصغر من 5 لأن 5 هو الرقم المشترك بين المصفوفتين.",
      "تتبع الـ k: بنبدأ من صفر، وبعد أول لفة المجموع 7، وبعد التانية 25، وبعد التالتة 58.",
      "لازم تصفّر العنصر قبل الـ loop بتاعة k، عشان الجمع يبدأ من صفر مش من garbage.",
      "غلطة في السلايد ‡: مكتوب <code>j++</code> في loop الـ k. كده الـ k تفضل صفر والـ loop ماتخلصش والـ j تخرج برا الـ array. الصح <code>k++</code>. وكمان السلايد مابتطبعش الناتج.",
      "سؤال الـ sheet بيطلب الأحجام من الـ user. سمينا الـ loop التالتة x لأن الـ k بقت اسم حجم. جربناه بأرقام المثال وطلع نفس الناتج."
     ],
     "figH": {
      "cp-mat-mul": "الضرب: صف من A بيقابل عمود من B"
     }
    },
    {
     "h": "مجموع كل العناصر",
     "pts": [
      "الفكرة: متغير اسمه total يبدأ بصفر، وكل لفة بنزود عليه العنصر اللي واقفين عنده.",
      "جربناه بالأرقام من 1 لحد 25 والمجموع طلع 325، وهو نفس ناتج قانون مجموع الأرقام المتتالية.",
      "خلي بالك من 3 أماكن: التصفير قبل الـ loops، والجمع جوه الداخلية، والطباعة بعد الاتنين.",
      "تتبع سريع: المجموع بيكبر مع كل عنصر لحد ما يوصل 28.",
      "لو عايز مجموع كل صف لوحده، صفّر المجموع في أول كل صف واطبعه بعد ما الصف يخلص. لو نسيت التصفير هيتراكم على اللي قبله. ‡"
     ],
     "figH": {
      "cp-2d-sum": "مجموع الكل ولا مجموع كل صف: التصفير مكانه فين؟"
     }
    },
    {
     "h": "مجموع الـ diagonal",
     "pts": [
      "الـ diagonal هو القطر اللي نازل من فوق شمال لتحت يمين، ورقم الصف فيه بيساوي رقم العمود.",
      "نفس برنامج المجموع بالظبط، بس زودنا شرط إن الـ i تساوي الـ j قبل الجمع. السؤال ده جه بـ 10 درجات.",
      "مع الأرقام من 1 لـ 25، كل عنصر في القطر بيزيد 6 عن اللي قبله، والمجموع 65.",
      "المقارنة بعلامتين لازقين في بعض. علامة واحدة معناها assignment وهتبوظ عداد الصفوف. السلايد فيها مسافة بين العلامتين وده مش هيعمل compile. ‡",
      "ممكن loop واحدة بس، لأن الرقمين متساويين فبنكتب الـ i مرتين.",
      "في أسئلة الـ output، لو كل عنصر هو مجموع رقمينه، يبقى عنصر القطر ضعف الـ i. من غير مسافات الأرقام بتطلع لازقة.",
      "القطر التاني بينزل من فوق يمين، ومجموع رقمينه ثابت: في 5 في 5 المجموع 4. ‡"
     ],
     "figH": {
      "cp-2d-diag": "انزل على القطر في array حجمها 5 في 5"
     }
    },
    {
     "h": "سؤال محلول: الـ array اللي اسمها table (شيت 6)",
     "pts": [
      "المطلوب الأول الـ declaration. الـ constant بيتكتب مرتين، مرة للصفوف ومرة للأعمدة.",
      "عدد العناصر 9، صفوف في أعمدة.",
      "كل عنصر قيمته رقم الصف زائد رقم العمود، فالصف الأول 0 و 1 و 2 وكل صف بعده بيزيد واحد.",
      "المطلوب الأخير الطباعة كجدول. القيم هنا مختلفة عن المطلوب اللي قبله، والصفوف ناقصة عن قصد.",
      "الخانات الناقصة أصفار: الصف الأول ناقصه واحدة والصف الأخير ناقصه اتنين."
     ]
    },
    {
     "h": "واجب اللاب: عملية بين اتنين array حسب الـ operator",
     "pts": [
      "المطلوب: اقرا اتنين array حجمهم 3 في 3، وبعدهم علامة العملية، ونفذها بينهم.",
      "حلنا بيمشي عنصر عنصر وبيستخدم الـ switch بتاعة المحاضرة 4 عشان يختار العملية.",
      "دي نتايج الأربع عمليات. الشرطة اللي بين المجموعات بتفصل الصفوف عن بعض.",
      "حولنا الرقم لـ double عشان قسمة int على int بترمي الكسر. وقبلها بنتأكد إن المقسوم عليه مش صفر.",
      "السؤال ماحددش نوع الضرب. اللي هنا عنصر في عنصر، ولو طلبوا matrix multiplication استخدم الـ 3 loops."
     ]
    },
    {
     "h": "طلّع الغلطة: تدريب",
     "pts": [
      "الجدول فيه أشهر الغلطات. غطي آخر عمودين وحاول الأول، لأن سؤال تصليح الأخطاء بييجي كتير.",
      "امشي بالترتيب ده: (1) الأقواس، (2) عدد القيم، (3) الـ i مع الصفوف والـ j مع الأعمدة، (4) علامة أصغر من بس، (5) كل loop بتزود المتغير بتاعها، (6) علامتين يساوي في الشرط، (7) مكان الـ endl والأقواس.",
      "الخروج برا حدود الـ array غالبًا الـ compiler مش بيقولك عليه. البرنامج بيشتغل ويطلع قيم غلط أو يقع. ‡"
     ],
     "figH": {
      "cp-2d-limits": "حدود غلط: شوف الـ loop وهي بتخرج برّه الـ array"
     }
    },
    {
     "h": "مثال 3 و 4 في Lab 7: الأكبر، ومجموع كل صف",
     "pts": [
      "مثال 3، أكبر رقم في array <bdi dir=\"ltr\">2 × 3</bdi>: ابدأ بأول عنصر وقارن كل العناصر بيه. مع 1 و 2 و 3 و 10 و 100 و 4 الناتج 100.",
      "لو عايز <b>الأصغر</b> اعكس علامة المقارنة بس.",
      "مثال 4، مجموع كل صف: 3 طلبة وكل طالب ليه 5 درجات. الناتج 280 و 411 و 434.",
      "أهم سطر هو تصفير المجموع بعد طباعة كل صف. من غيره التاني هيطلع 691 بدل 411.",
      "الطباعة جوه الـ loop الخارجية وبعد الداخلية، فبتحصل مرة لكل صف. ولو عايز مجموع كل <b>عمود</b> بدّل الـ loops: الـ j بره والـ i جوه."
     ]
    },
    {
     "h": "من المذكرة: الـ ‎2D في سطر واحد، والـ struct والـ union والـ enum",
     "pts": [
      "الجزء ده في المذكرة بس مش في السلايدات، ومفيش امتحان عندنا سأل عنه. اعرف التعريفات.",
      "أي array <bdi dir=\"ltr\">‎2D</bdi> ممكن تتكتب <bdi dir=\"ltr\">‎1D</bdi>. مكان العنصر هو رقم الصف في عرض الصف زائد رقم العمود. يعني صف 1 وعمود 3 والعرض 5 يبقى المكان 8.",
      "الـ <code>#define</code> بتدي اسم لقيمة ثابتة، من غير يساوي ومن غير semicolon. ولو عايز تكبّر الـ array بتغير سطر واحد.",
      "المساحة بتكبر بسرعة مع كل بُعد زيادة. مثال المذكرة بيحتاج أكتر من 3 جيجا.",
      "الـ <b>struct</b> مجموعة بيانات تحت اسم واحد، وممكن تكون من <b>أنواع مختلفة</b> عكس الـ array. واسمها بيبقى نوع جديد، وبتوصل لأي جزء بـ <b>نقطة</b>.",
      "ممكن تعمل array من الـ struct وتبعت كل عنصر لـ function تطبعه. البرنامج بيطبع اسم كل فيلم وسنته.",
      "الـ <b>union</b> شكلها زي الـ struct، بس كل الأجزاء في <b>نفس المكان</b> في الـ memory. حجمها قد أكبر جزء، ولو غيرت واحد الباقي بيتأثر، فبتشيل قيمة واحدة في المرة.",
      "الـ <b>enum</b> نوع جديد قيمه أسماء إنت بتكتبها. الترقيم بيبدأ من <b>صفر</b> ويزيد واحد، إلا لو حددت رقم. مثلًا لو يناير بواحد يبقى مارس بتلاتة."
     ]
    }
   ],
   "cards": [
    "أي array ليها بُعدين أو أكتر، وكل بُعد ليه قوسين مربعين لوحده.",
    "جدول من صفوف وأعمدة، وكل صف فيه عبارة عن ‎1D array.",
    "اسم الـ array بييجي من عدد الصفوف الأول وبعده الأعمدة.",
    "أول رقم للصفوف والتاني للأعمدة، دايمًا بالترتيب ده.",
    "الصف الأول وبعده العمود، في الـ declaration وفي الوصول للعنصر.",
    "العد من صفر، فآخر رقم في كل بُعد هو الحجم ناقص واحد.",
    "الصفر هو أول صف، والواحد هو تاني عمود.",
    "الأقواس المدورة معناها نداء function، والـ array محتاجة أقواس مربعة.",
    "الخانة الناقصة في الصف بتاخد صفر.",
    "من غير الأقواس الداخلية القيم بتملا الصف الأول كله وبعدين التاني.",
    "اضرب الأحجام التلاتة في بعض ويطلع 27.",
    "الخارجية للصفوف والداخلية للأعمدة.",
    "الـ endl بعد الـ loop الداخلية عشان السطر يخلص مع الصف.",
    "كل عنصر على اللي في نفس مكانه، ولازم نفس الحجم.",
    "الرقمين اللي في النص لازم يتساووا، والناتج بياخد الرقمين اللي على الأطراف.",
    "صف من الأولى في عمود من التانية، والـ k هي اللي بتلف في النص.",
    "صفّر المجموع الأول، وبعدين زود كل عنصر.",
    "عناصر القطر رقم الصف فيها بيساوي رقم العمود.",
    "مجموعة بيانات من أنواع مختلفة تحت اسم واحد، وبتوصل لكل جزء بنقطة.",
    "زي الـ struct بس كل الأجزاء في مكان واحد، وحجمها قد أكبر جزء.",
    "نوع قيمه أسماء متحددة، ومترقمة من صفر إلا لو حددت رقم."
   ],
   "qa": [
    "الناتج حجمه n في k. اقرا الأحجام الأول، وبعدها الأولى والتانية، وبعدين 3 loops: الصف، والعمود، والحجم المشترك. ماتنساش تصفّر العنصر قبل الـ loop التالتة.",
    "اقرا الـ 25 رقم، وبعدين لف تاني واجمع بس لما رقم الصف يساوي رقم العمود. المقارنة بعلامتين <code>==</code> مش واحدة.",
    "أربع مطاليب: declaration بالـ constant مرتين، وعدد العناصر 9، و nested loop بتحط مجموع الرقمين، و nested loop للطباعة. في الأخير القيم الناقصة بتطلع أصفار.",
    "لما الاتنين مربعين بنفس الحجم، كل الـ loops بتقف عند نفس الرقم N. الباقي زي الضرب العادي: صف في عمود.",
    "اقرا الاتنين، وبعدين العلامة في متغير char. جوه الـ nested loop استخدم switch وطبّق العملية على كل عنصرين في نفس المكان. في القسمة اتأكد إن الرقم مش صفر.",
    "عرّفها الأول: list من الـ ‎1D arrays على شكل جدول. بعدها اكتب شكل الـ declaration، وبعدها إن الوصول للعنصر برقم الصف ثم رقم العمود والعد من صفر.",
    "الطرق: (1) قيم كاملة لكل صف، (2) قيم ناقصة والباقي أصفار، (3) من غير أقواس داخلية والقيم بتملا صف صف.",
    "فيه 4 غلطات: مفيش تصفير، والـ loop التالتة بتزود المتغير الغلط، والضرب مش بيتجمع على اللي قبله، ورقمين B معكوسين.",
    "الجمع محتاج نفس الحجم و 2 loops. الضرب محتاج أعمدة الأولى تساوي صفوف التانية و 3 loops، وفيه تصفير وتجميع."
   ],
   "quiz": [
    [
     "الـ comma جوه قوس واحد مش مسموحة، كل بُعد ليه قوسين لوحده.",
     "صح، النوع وبعده الاسم وبعده الصفوف والأعمدة، كل واحد في قوسين.",
     "الأقواس المدورة بتاعة الـ functions، والـ array محتاجة أقواس مربعة.",
     "كده عملت ‎1D array فيها 3 عناصر بس، مفيش أعمدة."
    ],
    [
     "الرقم 3 هو عدد الصفوف بس، وكل صف جواه 3 عناصر.",
     "الرقم 6 جه من الجمع، والمفروض نضرب.",
     "الرقم 8 هو ترتيب آخر عنصر لو بدأت من صفر، مش العدد.",
     "صح، صفوف في أعمدة يعني 9."
    ],
    [
     "دي بتخزن حاصل الضرب مش المجموع.",
     "كده بتكتب في القطر بس عشان الرقمين هما الـ i.",
     "صح، رقم الصف زائد رقم العمود بيتخزن في نفس العنصر.",
     "رقم واحد معناه صف كامل، ومينفعش تحط رقم في صف كامل."
    ],
    [
     "صح، كل صف بياخد قيمه من الشمال والباقي أصفار.",
     "ده ناتج القيم من غير أقواس داخلية، لكن الأقواس هنا بتحدد الصف.",
     "الأصفار بتيجي في آخر الصف مش في أوله.",
     "هنا كل list اتكتبت في عمود، والصح إنها صف."
    ],
    [
     "علامة واحدة يعني assignment، فالـ i هتتغير والـ loop تبوظ.",
     "الشرط ده بيختار العناصر اللي فوق القطر.",
     "الشرط ده بيختار 4 عناصر تانية خالص برا القطر.",
     "صح، في القطر رقم الصف بيساوي رقم العمود."
    ],
    [
     "صح، صف من الأولى في عمود من التانية وكل ناتج بيتجمع.",
     "ده ضرب عنصر في عنصر، مش ضرب مصفوفات.",
     "رقمين B معكوسين، فبقى بيضرب صف في صف.",
     "من غير تجميع، كل لفة بتمسح اللي قبلها وآخر ناتج بس بيفضل."
    ],
    [
     "الـ m هو الحجم المشترك وبيختفي من الناتج.",
     "ده حجم الأولى، لكن أعمدة الناتج بتيجي من التانية.",
     "صح، صفوف الأولى وأعمدة التانية.",
     "الترتيب معكوس، الصفوف من الأولى والأعمدة من التانية."
    ],
    [
     "صح، الصفر أول صف والواحد تاني عنصر فيه.",
     "ده مكانه <code>a[1][0]</code>، يعني بدلت الصف بالعمود.",
     "ده مكانه <code>a[0][0]</code>، والعمود رقم 1 هو التاني.",
     "ده مكانه <code>a[1][1]</code>، وإحنا في الصف رقم صفر."
    ],
    [
     "الشكل ده مش بيوصل لعنصر، الصح <code>a[0][1]</code>.",
     "صح إنها غلط، الـ compiler هيحاول ينادي function اسمها a ويطلع error."
    ],
    [
     "الرقم 3 في الصف التاني، والأقواس بتمنعه يطلع فوق.",
     "الرقم 1 هو أول عنصر في الصف، والسؤال على التاني.",
     "صح، الصف خد قيمة واحدة والباقي بقى صفر.",
     "الـ garbage بيحصل لو مفيش list خالص، لكن هنا الناقص بيبقى صفر."
    ],
    [
     "الرقم 9 هو عدد عناصر جدول واحد من التلاتة.",
     "صح، اضرب التلات أحجام في بعض.",
     "الرقم 3 هو عدد الـ subscripts لكل عنصر، مش عدد العناصر.",
     "الرقم 18 ناسي جدول، لأن 0 و 1 و 2 تلات جداول."
    ],
    [
     "صح، الأقواس الداخلية اختيارية والقيم بتملا صف صف.",
     "مفيش فرق طالما القيم كاملة، الأقواس بس بتوضح الصف."
    ],
    [
     "الرقم ده من 20 زائد 35، يعني بدلت الصف بالعمود في العنصر التاني.",
     "الرقم ده بيطلع لو عديت من 1 بدل صفر.",
     "علامة الجمع بتجمع الرقمين، مش بتطبعهم جنب بعض.",
     "صح، <bdi dir=\"ltr\">20 + 50 = 70</bdi>."
    ],
    [
     "الطباعة جوه الـ nested loops عادية جدًا، وده مثال المحاضرة.",
     "الشكل المكتوب صح، والأقواس المدورة هي اللي غلط.",
     "صح، الصفوف 2 بس والـ i بتوصل لحد 4، فبنخرج برا الـ array.",
     "العد بيبدأ من صفر، ولو بدأت من 1 هتسيب أول صف وأول عمود."
    ],
    [
     "صح، الأرقام الزوجية 8 و 6 و 4 ومجموعهم 18.",
     "ده مجموع الكل، والشرط بيسمح بالزوجي بس.",
     "ده مجموع الفردي، والشرط بيختار الزوجي.",
     "ده عددهم مش مجموعهم."
    ],
    [
     "الـ compiler بيقبلها، لأن الـ j متاحة جوه الـ loops الداخلية.",
     "صح، الـ k بتفضل صفر والـ loop مابتقفش، والصح <code>k++</code>.",
     "الشرط صحيح من البداية فالـ loop بتشتغل، المشكلة إنها مابتقفش.",
     "كانت هتلف 5 مرات لو الـ k بتزيد، لكن اللي بيزيد هو الـ j."
    ],
    [
     "ده لو الـ endl بعد الـ loop الداخلية، لكنها هنا جواها.",
     "ده لو مفيش endl خالص، وهي موجودة وبتتنفذ 4 مرات.",
     "ده ترتيب الأعمدة، والكود بيمشي صف صف.",
     "صح، الـ endl جوه الداخلية فكل عنصر في سطر."
    ],
    [
     "صح، الصف رقم 1 في العمود رقم صفر: <bdi dir=\"ltr\">4 + 15 = 19</bdi>.",
     "ده آخر حاصل ضرب بس، وناقص نجمع عليه 4.",
     "ده ضرب عنصر في اللي في نفس مكانه، مش صف في عمود.",
     "ده العنصر اللي في الصف صفر والعمود 1، يعني بدلت الرقمين."
    ],
    [
     "صح: الأول 8، والتاني اتجمع عليه فبقى 15.",
     "ده البرنامج الصح اللي بيصفّر المجموع.",
     "الطباعة بعد كل صف، فالأول بيطلع لوحده.",
     "الصف الأول بيتجمع قبل الطباعة."
    ],
    [
     "ممكن يبقى فيها string وأرقام مع بعض.",
     "ده الـ array. الـ struct بنوصلها باسم الجزء بعد النقطة.",
     "صح: الـ array نوع واحد، والـ struct أنواع مختلفة.",
     "دي الـ union. الـ struct كل جزء ليه مكانه."
    ],
    [
     "الـ array كلها ليها نوع واحد مكتوب قبل اسمها، والـ ‎2D زيها.",
     "مفيش مكان في الـ declaration تكتب فيه نوع تاني لبعض العناصر."
    ],
    [
     "أول رقم للصفوف والتاني للأعمدة، يعني 3 صفوف و 4 أعمدة.",
     "الترتيب دايمًا صفوف وبعدها أعمدة، فالجملة سليمة."
    ],
    [
     "النص التاني غلط: الـ ‎2D array كمان بتاخد قيمها في سطر الـ declaration.",
     "الاتنين ينفع يتعمل لهم initialization وقت التعريف، والـ ‎2D بنكتب قيم كل صف جوه أقواس."
    ],
    [
     "الرقم 5 مكانه <bdi dir=\"ltr\">y[1][1]</bdi>.",
     "القيم بتملا صف صف: الصف رقم 1 فيه 4 و 5 و 6، والعمود رقم 2 فيه يبقى 6.",
     "الرقم 2 مكانه <bdi dir=\"ltr\">y[0][1]</bdi>، وده بيطلع لو عديت من 1.",
     "الرقم 4 مكانه <bdi dir=\"ltr\">y[1][0]</bdi>."
    ]
   ],
   "extra": [
    [
     "ده القطر العادي اللي رقمينه متساويين، والشرط هنا مختلف.",
     "صح، العناصر 2 و 6 و 9 ومجموعهم 17.",
     "ده مجموع العمود اللي في النص.",
     "ده مجموع الـ 9 عناصر، والشرط بيختار 3 بس."
    ],
    [
     "دي نواتج الجمع، والكود بيضرب.",
     "ده الصف رقم 1، والمطلوب الصف رقم 2.",
     "صح، الصف ثابت على 2 فبنضرب 2 في كل عمود، ومن غير مسافات.",
     "ده العمود رقم 2 وفيه 3 عناصر، والكود ماشي على الصف."
    ],
    [
     "صح، الـ 4 نزلت أول الصف التاني وكل اللي بعدها أصفار.",
     "مفيش عد تلقائي، القيم الناقصة بتبقى أصفار.",
     "الصف الأول فيه 3 أماكن بس، فالقيمة الرابعة نزلت تحت.",
     "دول أول عنصرين في الصف رقم صفر، والسؤال على الصف رقم 1."
    ],
    [
     "ده لو القيم من غير أقواس داخلية، وهنا كل قيمة في صف.",
     "الأصفار عناصر برضه وبتتطبع، والعدد الكلي 6.",
     "القيمة بتقعد في أول الصف والصفر بعدها.",
     "صح، كل صف فيه القيمة وبعدها صفر، وكله لازق."
    ],
    [
     "ده مكان الـ 9 التانية، والشرط أكبر من بس فمش هتتغير.",
     "صح، أول 9 في الصف صفر والعمود 1، والتانية مش أكبر منها.",
     "ده نفس المكان بس بالعد من 1، والبرنامج بيخزن من صفر.",
     "الـ r والـ c بيتغيروا مع الـ max، ومش بيفضلوا أصفار."
    ],
    [
     "دي مقبولة، والناقص في كل صف بيبقى أصفار.",
     "دي مقبولة، والعنصر الرابع بيبقى صفر.",
     "صح، الصف الأول واخد 3 قيم والأعمدة 2 بس.",
     "دي مقبولة، والصف التالت كله أصفار."
    ],
    [
     "ده عدد عناصر المصفوفة الأولى بس.",
     "ده عدد عناصر الناتج، وكل واحد محتاج 3 مرات.",
     "ده عدد عناصر التانية، ولسه هنكرر مع كل صف من الأولى.",
     "صح، اضرب عدد لفات الـ 3 loops في بعض."
    ],
    [
     "صح، أعمدة الأولى 2 وصفوف التانية 2، والناتج 3 في 6.",
     "أعمدة الأولى 2 وصفوف التانية 3، ينفع بس لو عكست الترتيب.",
     "الحجم المتساوي شرط الجمع مش الضرب.",
     "المقارنة بين أعمدة الأولى وصفوف التانية، مش بين الصفوف."
    ],
    [
     "هنا الصف هو الثابت، فبيطبع الصف رقم 1.",
     "صح، العمود ثابت على 1 والـ i ماشية على الصفوف.",
     "الصفوف 3 بس، والـ loop بتوصل للصف رقم 3 اللي مش موجود.",
     "ده العمود رقم صفر، والمطلوب رقم 1."
    ],
    [
     "ده المجموع الصح لكل صف، بس الكود ناقصه تصفير مع كل صف.",
     "دي مجاميع الأعمدة، والكود ماشي على الصفوف.",
     "صح، المجموع القديم فضل موجود فالتاني طلع 21.",
     "الطباعة جوه الـ loop الخارجية، فبتتنفذ مرتين."
    ],
    [
     "الترتيب معكوس، اللي بيتطبع الأول قيمته 3.",
     "دول عنصرين تانيين في b مش المطلوبين.",
     "الـ 3 صح، لكن الـ 5 مكانها الصف 1 والعمود 1.",
     "صح، الصفوف بقت أعمدة، فأول رقم 3 والتاني 4."
    ],
    [
     "صح، كل رقم هو الحجم ناقص واحد.",
     "دي الأحجام نفسها، وكل رقم فيهم برا الحدود بواحد.",
     "العدد فعلًا 24، لكن الرقم التالت آخره 3.",
     "الترتيب معكوس، وأول رقم آخره 1."
    ]
   ]
  },
  "8": {
   "notes": [
    {
     "h": "ليه بنستخدم الـ functions، وأنواعها",
     "pts": [
      "الـ <b>function</b> هي مجموعة أوامر بتعمل <b>مهمة واحدة بس</b>. البرنامج الكبير بنقسمه لبرامج صغيرة (subprograms)، وكل واحد منهم اسمه function.",
      "أي برنامج فيه على الأقل function واحدة، وهي <code>main()</code>.",
      "تخيل الـ function مكنة: بتدخلها <b>parameters</b>، الجسم بتاعها بيشتغل، وبتطلعلك <b>return value</b>. في رسمة الـ lab دخلنا 4 وطلع 11:<span class=\"ltr\">y = ‎2x + 3 = 2(4) + 3 = 11</span>",
      "الـ functions بتخليك تقسم البرنامج لوحدات، كل وحدة قايمة بنفسها وبتعمل شغلها.",
      "التقسيم ده بيسهّل إنك تلاقي الغلط وتصلحه (debug) وتعدّل في البرنامج بعدين (maintain).",
      "عشان تعرف تستخدمها تاني (reusability)، خلي كل function تعمل مهمة واحدة واضحة، واسمها يقول هي بتعمل إيه.",
      "الأوامر اللي جوه الـ function بتتكتب <b>مرة واحدة</b>، وبتتنادى من أكتر من مكان، وباقي الـ functions مش شايفة اللي جواها.",
      "أنواع الـ functions اتنين: <b>predefined</b> جاهزة في الـ <bdi dir=\"ltr\">C++</bdi> Standard Library، و<b>user-defined</b> إنت اللي بتكتبها. وأي برنامج بيجمع بين الاتنين.",
      "الـ library الجاهزة فيها دوال للحسابات، والـ strings، والحروف، والـ input/output، واكتشاف الأخطاء، وحاجات تانية كتير."
     ],
     "figH": {
      "cp-fn-machine": "الـ function مكنة: دخّل قيمة وشوف"
     }
    },
    {
     "h": "الـ headers الجاهزة",
     "pts": [
      "الدوال الجاهزة متعرفة أصلًا في اللغة. أول ما تعمل <code>#include</code> للـ header، تقدر تستخدم الدوال اللي فيه.",
      "الـ headers فيها الـ prototypes بتاعة الدوال، فأي برنامج يعمل include للـ header يقدر يعيد استخدامها.",
      "الفخ اللي بييجي كل سنة تقريبًا: أي دالة حساب محتاجة <code>cmath</code>. أما <code>iomanip</code> فهو لتنسيق الـ output بس، والـ <code>cin</code> والـ <code>cout</code> من <code>iostream</code>.",
      "في الـ lab هتلاقي <code>math.h</code>، وده الاسم القديم بتاع لغة C لنفس الـ header. في الامتحان اكتب <code>cmath</code> زي المحاضرة ‡."
     ]
    },
    {
     "h": "دوال الحساب الجاهزة",
     "pts": [
      "كل دوال <code>cmath</code> اسمها <b>global functions</b>. بتناديها بالاسم، وبعده أقواس فيها الـ <b>arguments</b>.",
      "الـ argument ممكن يكون (1) رقم ثابت، أو (2) متغير، أو (3) expression كامل، حتى لو جواه استدعاء تاني زي <code>sqrt(sqrt(x))</code>. وخلي بالك: <code>‎6x</code> في الـ slide غلط في الكود، لازم <code>6 * x</code> ‡.",
      "دوال الحساب بتاخد <code>double</code> وبترجع <code>double</code>. والدالة <code>pow</code> بتاخد اتنين: الأساس الأول وبعده الأس.",
      "كل parameter لازم نوعه يتكتب قبله. لو كتبت <code>(double x, y)</code> يبقى syntax error، حتى لو الاختصار ده شغال مع المتغيرات العادية.",
      "مثال المحاضرة: اللي جوه القوس بيتحسب الأول، والضرب قبل الجمع، وبعدين الجذر:<span class=\"ltr\">3 * 4 = 12</span><span class=\"ltr\">13 + 12 = 25</span><span class=\"ltr\">sqrt(25) = 5</span>",
      "مع السالب ركز: الـ <code>ceil</code> دايمًا لفوق (الأكبر)، والـ <code>floor</code> دايمًا لتحت (الأصغر). والرقم <bdi dir=\"ltr\">-9</bdi> أكبر من <bdi dir=\"ltr\">-10</bdi>.",
      "القيمة اللي الدالة بترجعها بتحل محل الاستدعاء نفسه. هنا <code>pow</code> رجعت 8 واتخزنت في <code>result</code>:<span class=\"ltr\">return value = function(parameters)</span>",
      "مفيش علامة أس في <bdi dir=\"ltr\">C++</bdi>. اكتب <code>x * x</code> أو <code>pow(x, 2)</code>. وفي مسألة حساب التوفير اكتب <code>100.0</code> مش <code>100</code>، عشان لو p نوعه int القسمة متضيعش الكسر."
     ],
     "figH": {
      "cp-fn-ceilfloor": "الـ ceil لفوق والـ floor لتحت"
     }
    },
    {
     "h": "أجزاء الـ function التلاتة، والتنفيذ بيتحرك إزاي",
     "pts": [
      "أي function ليها 3 أجزاء: (1) الـ <b>prototype</b> يعني الإعلان عنها، (2) الـ <b>call</b> يعني الاستدعاء، (3) الـ <b>definition</b> يعني الكود نفسه.",
      "بص على الشكل ده واحفظه: الـ prototype فوق <code>main</code> وآخره semicolon، والـ call جوه <code>main</code>، والـ definition تحت ومن غير semicolon بعد القوس.",
      "الخطوة الأولى: التنفيذ <b>دايمًا بيبدأ من main</b>، مش من أول function مكتوبة في الملف.",
      "الخطوة التانية: لما التنفيذ يوصل لسطر الاستدعاء، بينط جوه الـ function وينفذ كل اللي جواها.",
      "الخطوة التالتة: لما الـ function تخلص، بيرجع لـ <code>main</code> ويكمل من بعد الاستدعاء على طول. الرسمة في الـ slide سهم رايح وسهم راجع.",
      "تتبع: مع إن <code>show</code> مكتوبة فوق، أول حاجة بتطبع هي 1 لأن البداية من <code>main</code>. وكل استدعاء بيطبع 2 من جديد.",
      "أي function تقدر <b>تنادي</b> غيرها، لكن مينفعش <b>تعرّف</b> function جوه function ‡.",
      "لازم الـ prototype والـ header والـ call يتفقوا في <b>عدد</b> و<b>نوع</b> و<b>ترتيب</b> الـ parameters وفي نوع الـ return، وإلا هيطلع compilation error.",
      "حاجتين مهمين: لو بعت int لدالة مستنية double، الـ compiler بيحوله لوحده عادي ‡. ولو بدلت ترتيب اتنين من نفس النوع مش هيطلع error، بس الناتج هيطلع غلط ‡."
     ],
     "figH": {
      "cp-fn-jump": "امشي مع الـ control جوه الدالة وارجع",
      "cp-fn-agree": "اكسر البرنامج: الـ compiler هيقول إيه؟"
     }
    },
    {
     "h": "الـ prototype، وامتى لازم تكتبه",
     "pts": [
      "الـ prototype بيقول للـ compiler: (1) اسم الـ function ونوع اللي بترجعه، (2) عدد الـ parameters، (3) أنواعهم، (4) ترتيبهم. ومش بيقول الكود اللي جواها.",
      "آخره <b>semicolon</b> لازم. وأسماء الـ parameters اختيارية فيه: تكتب النوع بس أو النوع والاسم، الاتنين صح.",
      "الـ user-defined function محتاجة prototype لو الـ definition بتاعها مكتوب تحت الاستدعاء.",
      "الدوال الجاهزة الـ prototype بتاعها موجود في الـ header، فكفاية تعمل <code>#include</code>.",
      "لو كتبت الـ function كلها <b>فوق</b> <code>main</code>، مش محتاج prototype، لأن الـ definition بيقوم بدوره. برامج الـ lab كلها كده.",
      "لو ناديت على function لسه متعرفتش ومفيش prototype فوق، هيطلع <b>compilation error</b>."
     ]
    },
    {
     "h": "الـ definition وأجزاؤه الأربعة",
     "pts": [
      "الـ definition عبارة عن <b>header</b> (السطر الأول) و<b>body</b> (اللي بين القوسين).",
      "أولًا الـ <b>Return Type</b>: نوع القيمة اللي هترجع. لو الدالة مش بترجع حاجة، النوع هو <code>void</code>.",
      "ثانيًا الـ <b>Function Name</b>: اسم الدالة. والاسم مع الـ parameter list بيعملوا الـ <b>signature</b>.",
      "ثالثًا الـ <b>Parameters</b>: القيم اللي بتبعتها وقت الاستدعاء. وهي <b>اختيارية</b>، يعني ممكن دالة من غير أي parameters.",
      "رابعًا الـ <b>Function Body</b>: الأوامر اللي بتحدد الدالة بتعمل إيه.",
      "الدالة الـ <code>void</code> مينفعش ترجع قيمة. وينفع دالة من غير parameters ومن غير return مع بعض، زي <code>draw_line</code>. وكلمة void جوه القوسين معناها مفيش parameters ‡.",
      "الـ <code>return</code> بترجع القيمة و<b>بتنهي</b> الدالة فورًا، وأي سطر بعدها مش بيتنفذ ‡. ولو الدالة مش void، لازم كل طريق فيها يوصل لـ return ‡.",
      "الـ <b>parameter</b> هو المتغير المكتوب في الـ header، والـ <b>argument</b> هو القيمة اللي بتبعتها في الاستدعاء.",
      "المتغيرات اللي جوه الدالة <b>local</b>: لو فيه x جوه الدالة و x في <code>main</code>، دول اتنين مختلفين خالص."
     ]
    },
    {
     "h": "الـ signature، ومثال أكبر رقم من تلاتة",
     "pts": [
      "الـ <b>signature</b> هي اسم الدالة وأنواع الـ arguments بس. <b>نوع الـ return مش منها</b>.",
      "الـ <b>scope</b> هو الجزء من البرنامج اللي الدالة معروفة فيه. وفي نفس الـ scope لازم كل دالة ليها signature مختلفة.",
      "لو دالتين ليهم نفس الـ signature ومختلفين في نوع الـ return بس، ده <b>compilation error</b>.",
      "مثال الـ parameters الكتير: بنفترض إن x هو الأكبر، وبعدين نقارن y، وبعدين z، وكل ما نلاقي أكبر نحدّث <code>maximumValue</code>.",
      "التتبع: بدأنا بـ 70، وبعدين 95 أكبر فبقت 95، وبعدين 88 مش أكبر من 95، فالدالة رجعت 95.",
      "لو كتبت الـ prototype بـ <code>void</code> والـ header بـ <code>int</code>، الـ compiler هيطلع error لأن نوع الـ return مش متطابق.",
      "لما الدالة تخلص شغلها: يا إما <b>ترجع نتيجة</b>، يا إما ترجع الـ <b>control</b> بس للي ناداها (لو void)."
     ],
     "figH": {
      "cp-fn-maximum": "الدالة maximum سطر سطر"
     }
    },
    {
     "h": "برامج المحاضرة من 1 لـ 3",
     "pts": [
      "الـ <b>library function</b> جاهزة: بتناديها على طول، ومش محتاج تكتب الكود بتاعها.",
      "مثال 1: بنقرا رقم ونحسب جذره بالدالة الجاهزة <code>sqrt</code>. متنساش <code>cmath</code>. لو دخلت 26 هيطلع <bdi dir=\"ltr\">5.09902</bdi>.",
      "مثال 2: الـ loop بتنادي <code>square</code> عشر مرات. في كل لفة قيمة x بتروح لـ y، والدالة بترجع y في y.",
      "مثال 3: الدالة <code>max</code> بتقارن رقمين وبترجع الأكبر. القيمة اللي رجعت اتخزنت في <code>ret</code>.",
      "التتبع: 100 أكبر من 200؟ لأ، يبقى ندخل على else، و <code>result</code> تبقى 200 وترجع."
     ]
    },
    {
     "h": "برامج المحاضرة من 4 لـ 6، وأخطاء الـ slides فيها",
     "pts": [
      "مثال 4: الدالة بتاخد العرض والطول وبترجع المساحة، يعني 4 في 5 بـ 20.",
      "أخطاء الـ slide هنا ‡: (1) أسماء متغيرات فيها مسافة، (2) semicolon ناقصة بعد الاستدعاء، (3) اسم الدالة مرة بحرف a صغير ومرة كبير، (4) علامات تنصيص مايلة، (5) <code>void main</code> بدل <code>int main</code>.",
      "مثال 5: دالتين في برنامج واحد. قبل القسمة لازم نتأكد إن b مش صفر.",
      "غلطة الـ slide: لو b بصفر، الدالة بتطبع الرسالة ومش بترجع أي قيمة، و <code>main</code> تطبع رقم ملوش معنى. الحل إننا نشيك في <code>main</code> قبل ما ننادي ‡.",
      "مثال 6: بنطرح 32 وبعدين نضرب في خمسة على تسعة. لو دخلت 212 يطلع 100.",
      "أهم غلطة في الـ slides: <code>5 / 9</code> الاتنين int فالناتج <b>صفر</b>، والبرنامج هيطلع 0 لأي درجة حرارة. اكتب <code>5.0 / 9</code>. وكمان اسم الدالة في التعريف ناقص حرف n ‡."
     ],
     "figH": {
      "cp-fn-ninths": "ليه محوّل السلايد دايمًا بيطبع 0؟"
     }
    },
    {
     "h": "برامج المحاضرة من 7 لـ 9: دوال void",
     "pts": [
      "مثال 7: لو باقي القسمة على 2 بصفر يبقى زوجي. الدالة بتطبع بنفسها، فنوعها <code>void</code> وبنناديها في سطر لوحدها. ودي جت في الامتحان مرتين باسم <code>Even_odd</code>.",
      "مثال 8: <code>draw_line</code> بترسم سطر فيه 5 نجوم. كتبناها مرة واحدة وناديناها <b>5 مرات</b>، وده بالظبط معنى الـ reusability.",
      "حتى لو الدالة مش بتاخد حاجة، لازم تكتب القوسين الفاضيين وقت الاستدعاء، ومن غيرهم الدالة مش هتشتغل ‡.",
      "مثال 9: في الـ slide فيه if و else بس، فالصفر بيطلع negative وده غلط. زودنا حالة الصفر ‡.",
      "تختار إزاي؟ لو الدالة هتطبع بنفسها خليها <code>void</code> وناديها لوحدها. لو <code>main</code> محتاجة الناتج، خليها ترجعه وحط الاستدعاء جوه <code>cout</code> أو في متغير.",
      "مينفعش تحط دالة <code>void</code> جوه <code>cout</code>، لأن مفيش قيمة راجعة تتطبع ‡."
     ],
     "figH": {
      "cp-fn-drawline": "اتكتبت مرة واتنادت خمس مرات"
     }
    },
    {
     "h": "الـ lab: جمع 3 أرقام، والعمليات الأربعة، والزوجي والفردي",
     "pts": [
      "الطريقة الأولى: الأرقام مكتوبة في الاستدعاء نفسه، والناتج 18.",
      "الطريقة التانية: الأرقام من المستخدم. لاحظ إن الدالة <b>متغيرتش</b>، اللي اتغير <code>main</code> بس.",
      "الطريقة التالتة: الدالة <code>void</code> وبتطبع بنفسها، فالاستدعاء لوحده من غير <code>cout</code>.",
      "في الـ slides مكتوب <code>Int</code> و <code>Cin</code> بحرف كبير، وده مش هيشتغل. لازم small ‡.",
      "تمرين العمليات الأربعة: كل عملية ليها دالة لوحدها، وكل دالة بتعمل حاجة واحدة بس.",
      "القسمة طلعت 0 لأن 3 و 4 الاتنين int. لو خليت الدالة والـ parameters كلهم <code>double</code> هيطلع <bdi dir=\"ltr\">0.75</bdi> ‡.",
      "نفس فكرة <code>odd_even</code> بتاعة المحاضرة. وفي الـ slide كاتبين <code>void main</code> ومعاها <code>return 0</code>، ودول مينفعوش مع بعض ‡."
     ]
    },
    {
     "h": "الـ lab: الترتيب، ومعادلة الدرجة التانية، والـ palindrome",
     "pts": [
      "الترتيب بدالة جاهزة اسمها <code>sort</code> من الـ header اللي اسمه <code>algorithm</code>. بترتب من الصغير للكبير.",
      "بنديها حاجتين: بداية الـ array، والمكان اللي بعد آخر عنصر. واسم الـ array هو عنوان أول عنصر.",
      "معادلة الدرجة التانية: بنقرا a و b و c ونطبق القانون مرتين، مرة بالزائد ومرة بالناقص.",
      "الكود بيستخدم <code>pow</code> و <code>sqrt</code>. خلي بالك من القوسين حوالين <code>(2 * a)</code>، من غيرهم هتقسم على 2 وتضرب في a.",
      "الحل بإيدك:<span class=\"ltr\">16 - 12 = 4, sqrt(4) = 2</span><span class=\"ltr\">x1 = (4 + 2) / 2 = 3</span><span class=\"ltr\">x2 = (4 - 2) / 2 = 1</span>",
      "الـ <b>palindrome</b> كلمة بتتقري زي ما هي من الناحيتين، زي <code>abcba</code>.",
      "دوال الـ strings في الـ lab: <code>strcpy</code> بتنسخ، و <code>_strrev</code> بتقلب، و <code>strcmp</code> بتقارن وبترجع <b>0 لو الاتنين زي بعض</b> (مش 1، ركز).",
      "غلطة في الـ slide: النسخ بيكون <b>من التاني للأول</b>، يعني من الـ source للـ destination. و <code>_strrev</code> شغالة في Visual Studio بس ‡.",
      "النسخة دي شغالة على أي compiler: بنقلب الكلمة بـ loop، ونحط <code>\\0</code> في الآخر، وبعدين نقارن بـ <code>strcmp</code> ‡."
     ]
    },
    {
     "h": "الـ sheet 10 و 11: تتبع الاستدعاءات، والـ recursion",
     "pts": [
      "سؤال 10 في الـ sheet: المحيط 2 في ط في نق، والمساحة ط في نق في نق. الدالتين بيرجعوا <code>double</code> زي المطلوب بالظبط.",
      "سؤال 11: كل دالة بتنادي على اللي قبلها. ابدأ من جوه لبره، واكتب كل قيمة أول ما تحسبها عشان متحسبهاش تاني.",
      "أول واحدة ناتجها 39:<span class=\"ltr\">k(2) = 2 * 3 = 6</span><span class=\"ltr\">h(2) = 4 + 6 - 1 = 9</span><span class=\"ltr\">g(2) = 4 * 9 = 36</span><span class=\"ltr\">f(2) = 36 + 3 = 39</span>",
      "تاني واحدة ناتجها 400، لأن ناتج h بيدخل على g:<span class=\"ltr\">h(2) = 9</span><span class=\"ltr\">k(9) = 20</span><span class=\"ltr\">h(9) = 81 + 20 - 1 = 100</span><span class=\"ltr\">g(9) = 4 * 100 = 400</span>",
      "تالت واحدة ناتجها 92:<span class=\"ltr\">g(2) + h(2) = 36 + 9 = 45</span><span class=\"ltr\">k(45) = 2 * 46 = 92</span>",
      "الـ <b>recursion</b> مش في الـ slides الحالية بس جت مرة في امتحان <bdi dir=\"ltr\">2021/22</bdi>. لو الدالة نادت <b>نفسها</b> يبقى direct. ولو A نادت B، و B رجعت نادت A، يبقى <b>indirect</b> ‡.",
      "لازم <b>base case</b> توقف الاستدعاءات، وإلا البرنامج هيفضل ينادي لحد ما يقع ‡. هنا بنقف لما n توصل 1.",
      "التتبع: بننزل لحد 1، وبعدين نرجع نضرب واحنا طالعين ‡:<span class=\"ltr\">fact(1) = 1</span><span class=\"ltr\">fact(2) = 2 * 1 = 2</span><span class=\"ltr\">fact(3) = 3 * 2 = 6</span><span class=\"ltr\">fact(4) = 4 * 6 = 24</span>"
     ],
     "figH": {
      "cp-fn-sheet11": "حل Sheet 11 من جوه لبره",
      "cp-fn-factorial": "الـ factorial: ننزل للـ base case ونرجع"
     }
    },
    {
     "h": "اكتشف الغلط، وإزاي تكتب function في الامتحان",
     "pts": [
      "جرب تطلع الخمس أخطاء بنفسك الأول قبل ما تبص على الحل. البرنامج المفروض يطبع متوسط 5 و 8.",
      "الحل: (1) semicolon ناقصة بعد الـ prototype، (2) اسم الدالة بحرف كبير في الاستدعاء، (3) النوع لازم <code>double</code> مش <code>void</code>، (4) الـ y ملهاش نوع، (5) غلطة منطق: القوسين ناقصين قبل القسمة على 2.",
      "بعد التصليح يطبع <bdi dir=\"ltr\">6.5</bdi>. أول 4 أخطاء الـ compiler بيمسكهم، لكن الخامسة البرنامج بيشتغل معاها ويطبع 9 وهي غلط.",
      "راجع بالترتيب: (1) الـ semicolon، (2) الاسم حرف بحرف في التلات أماكن، (3) نوع الـ return وعدد وأنواع وترتيب الـ parameters، (4) نوع قبل كل parameter، (5) الـ return، (6) الـ header.",
      "في الامتحان: خد الاسم <b>زي ما هو</b> من السؤال، وحدد إيه اللي داخل وإيه اللي راجع. اكتب الـ prototype، وبعده <code>main</code>، وبعده الـ definition.",
      "الدالة اللي بترد بآه أو لأ بترجع 1 أو 0. أول ما نلاقي رقم بيقسم n نرجع 0، ومنرجعش 1 غير <b>بعد</b> ما الـ loop تخلص كلها.",
      "التتبع: مع 25 وصلنا لـ 5 ولقينا الباقي 0، فرجعت 0. الغلطة المشهورة إنك تكتب <code>return 1</code> جوه الـ loop، ساعتها هتحكم من أول رقم بس."
     ],
     "figH": {
      "cp-fn-prime": "دالة الـ prime، الصح والغلط"
     }
    },
    {
     "h": "من المذكرة: مثال كامل، والأرقام العشوائية، ومصطلحات",
     "pts": [
      "الـ function زي <b>صندوق مقفول</b>: بتستخدم <code>sqrt</code> من غير ما تعرف جواه إيه. محتاج اسمها وبتاخد إيه وبترجع إيه.",
      "مثال الـ <b>factorial</b> بـ function، والتلات أجزاء متعلمين في الكود. الصفر بيترفض ويسأل تاني، ومع 5 بيطبع 120.",
      "وقت النداء: <b>نسخة</b> من الرقم بتروح للـ parameter، والـ memory بتتحجز، والـ body يشتغل، والـ return ترجع القيمة، وبعدها المكان بيتفضى.",
      "اللي بتبعته ممكن يكون رقم أو عملية أو نداء تاني. وبالـ factorial تقدر تحسب الـ binomial coefficient.",
      "الأرقام العشوائية: <code>rand()</code> من الـ cstdlib، وقبلها مرة واحدة بس الـ <b>seed</b> بـ <code>srand(time(0));</code>. المذكرة كاتبة random و srandom، ودول مش موجودين في الـ Visual Studio ‡.",
      "عشان تجيب رقم في مدى: باقي القسمة على 6 من 0 لـ 5، زود واحد يبقى <b>زهر</b> من 1 لـ 6. البرنامج بيرمي 1000 مرة، والناتج بيتغير كل مرة وبيبقى قريب من <bdi dir=\"ltr\">0.167</bdi>.",
      "مصطلحات: الـ <b>procedure</b> بتعمل حاجة ومش بترجع قيمة. والـ <b>predicate</b> بترجع صح أو غلط. والـ <b>side effect</b> أي حاجة بتغيرها الـ function براها. والـ <b>stepwise refinement</b> إنك تقسم المهمة الكبيرة لأصغر فأصغر."
     ]
    }
   ],
   "cards": [
    "مجموعة أوامر بتعمل مهمة واحدة بس، والبرنامج الكبير بيتقسم لـ functions.",
    "نوعين: جاهزة من الـ library، أو إنت اللي بتكتبها.",
    "بتقسم البرنامج، وبتسهل اكتشاف الغلط والتعديل، وبتتكتب مرة وتتستخدم كتير، واللي جواها مستخبي عن الباقي.",
    "ده بتاع الـ <code>cin</code> والـ <code>cout</code>.",
    "ده لتنسيق الـ output بس، ومفيهوش أي دوال حساب.",
    "ده بتاع كل دوال الحساب، وهو إجابة سؤال الـ header اللي بيتكرر.",
    "الأول للتحويلات والـ memory والأرقام العشوائية، والتاني للوقت والتاريخ.",
    "الـ <code>ceil</code> لفوق والـ <code>floor</code> لتحت، وركز مع الأرقام السالبة.",
    "الأساس الأول وبعده الأس. والأس نص معناه جذر تربيعي.",
    "الـ <code>log</code> أساسها e، والـ <code>log10</code> أساسها 10.",
    "الأولى القيمة المطلقة، والتانية باقي القسمة للأرقام اللي فيها كسور.",
    "ممكن رقم ثابت، أو متغير، أو expression كامل.",
    "التلاتة هم: الإعلان، والاستدعاء، والتعريف.",
    "بيقول الاسم ونوع الـ return، وعدد الـ parameters وأنواعهم وترتيبهم.",
    "لما الدالة تتكتب كلها فوق الاستدعاء. غير كده لازم prototype.",
    "نوع الـ return، والاسم، والـ parameters، والـ body.",
    "نوع الدالة اللي مش بترجع قيمة.",
    "الاسم وأنواع الـ arguments، ونوع الـ return مش منها.",
    "ده compilation error، لازم كل signature تبقى مختلفة.",
    "لازم يتفقوا في العدد والنوع والترتيب ونوع الـ return.",
    "الـ y ناقصها نوع، لازم نوع قبل كل parameter.",
    "الـ direct بتنادي نفسها، والـ indirect دالتين بينادوا بعض ‡.",
    "هات باقي القسمة على 6 وزود واحد، ونادي على srand مرة واحدة في الأول."
   ],
   "qa": [
    "اكتب كل دالة بنفس الاسم والنوع اللي في السؤال. المحيط 2 في ط في نق، والمساحة ط في نق في نق. والـ <code>main</code> بتقرا نصف القطر وتنادي وتطبع. وعشان الدالتين مكتوبين فوق <code>main</code> مش محتاجين prototype.",
    "احسب قيم الـ 2 الأول وخليها قدامك، وبعدين عوض. في (b) ناتج h هو اللي بيدخل على g، فلازم تحسب h تاني عند 9. والنواتج بالترتيب: <bdi dir=\"ltr\">39, 400, 92</bdi>.",
    "دالة لكل عملية، وكل واحدة بتاخد رقمين وبترجع الناتج. القسمة طلعت صفر لأن الأرقام <code>int</code>. لو عايز الكسر خلي النوع <code>double</code>، ومتنساش تتأكد إن الرقم التاني مش صفر.",
    "الفكرة: خد نسخة من الكلمة، اقلبها، وقارنها بالأصل. وأهم نقطة إن <code>strcmp</code> بترجع <b>0</b> لما الاتنين يبقوا زي بعض، فالشرط يبقى إن الناتج يساوي صفر.",
    "الـ prototype هو الإعلان عن الدالة: الاسم، ونوع الـ return، وعدد الـ parameters وأنواعهم وترتيبهم. ملوش لازمة لو الدالة نفسها مكتوبة فوق الاستدعاء.",
    "أربع أجزاء: نوع الـ return، والاسم، والـ parameters وهي اختيارية، والـ body. اكتب مثال <code>square</code> وطلع منه الأربعة، ده بيثبت إنك فاهم.",
    "البداية من <code>main</code>، وعند الاستدعاء بننط جوه الدالة وننفذها كلها، وبعدين نرجع نكمل من بعد الاستدعاء. ولو الدالة بترجع قيمة، القيمة بتتحط مكان الاستدعاء.",
    "الـ signature هي الاسم وأنواع الـ arguments. ومينفعش دالتين بنفس الـ signature في نفس الـ scope، حتى لو نوع الـ return مختلف.",
    "أربع أخطاء: (1) الـ semicolon بعد الـ prototype، (2) اسم الدالة في التعريف ناقص حرف، (3) النوع <code>void</code> ومعاه <code>return</code> بقيمة، (4) غلطة منطق في قسمة 5 على 9 لأنها بصفر. بعد التصليح يطبع <bdi dir=\"ltr\">37.7778</bdi>.",
    "أول function بترجع float مجموع التلاتة، والتانية بترجع int الأصغر: ابدأ بالأول وقارن التاني والتالت. الناتج 6.75 وبعدها 3."
   ],
   "quiz": [
    [
     "الـ 36 دي قيمة g بس، ولسه هنجمع عليها جذر h.",
     "كده جمعت 9 نفسها، والمطلوب جذرها اللي هو 3.",
     "صح. الحساب من جوه لبره:<span class=\"ltr\">h(2) = 9, g(2) = 36</span><span class=\"ltr\">36 + 3 = 39</span>",
     "هنا نسيت إن g بتضرب h في 4 قبل الجمع."
    ],
    [
     "صح. ناتج h وهو 9 بيدخل على g:<span class=\"ltr\">h(9) = 81 + 20 - 1 = 100</span><span class=\"ltr\">g(9) = 400</span>",
     "دي قيمة g لما ندخلها 2، لكن هنا داخل عليها 9.",
     "ده ضرب الاتنين في بعض، والمكتوب استدعاء جوه استدعاء مش ضرب.",
     "وقفت عند h، ولسه g هتضرب الناتج في 4."
    ],
    [
     "نسيت الواحد اللي k بتجمعه قبل ما تضرب في 2.",
     "جمعت الواحد بعد الضرب، والقوسين بيقولوا الجمع الأول.",
     "ضربت 36 في 9، والمطلوب جمعهم.",
     "صح. جمعنا الاتنين وبعدين ندهنا k:<span class=\"ltr\">36 + 9 = 45</span><span class=\"ltr\">2 * 46 = 92</span>"
    ],
    [
     "ده قانون المساحة مش المحيط.",
     "صح. الـ header زي الـ prototype، والقانون 2 في ط في نق.",
     "النوع <code>void</code> مختلف عن الـ prototype، ومينفعش يرجع قيمة.",
     "بتطبع بس ومش بترجع قيمة، مع إن نوعها <code>double</code>."
    ],
    [
     "جمعت الأول، والضرب أولوية أعلى من الجمع.",
     "صح. الضرب وبعده الجمع وبعده الجذر:<span class=\"ltr\">sqrt(13 + 12) = sqrt(25) = 5</span>",
     "دي قيمة الـ argument قبل ما ناخد الجذر.",
     "أخدت جذر 13 لوحدها، والمفروض القوس كله يتحسب الأول."
    ],
    [
     "دي نتيجة <code>floor</code> اللي بتنزل لتحت.",
     "دي القيمة المطلقة، شغل <code>fabs</code> مش <code>ceil</code>.",
     "صح. الـ <code>ceil</code> بتطلع لفوق، وأول رقم صحيح أكبر هو <bdi dir=\"ltr\">-9</bdi>.",
     "ضيعت علامة السالب، وده ناتج الرقم الموجب."
    ],
    [
     "دي قيم x نفسها، والبرنامج بيطبع ناتج الدالة.",
     "ده ضرب في 2، والدالة بتضرب الرقم في نفسه.",
     "وقفت عند 9، والشرط فيه علامة يساوي فالـ 10 داخلة.",
     "صح. الـ loop بتنادي الدالة عشر مرات وتطبع مربع كل رقم."
    ],
    [
     "صح. الاتنين <code>int</code>، فالكسر بيضيع والناتج صفر.",
     "ده الناتج لو كله <code>double</code>، لكن هنا كله <code>int</code>.",
     "القسمة الصحيحة بتقطع الكسر ومش بتقرب لفوق.",
     "ده لو قلبت الترتيب، لكن الأول هو 3 والتاني 4."
    ],
    [
     "نسيت السالب اللي قبل b في القانون، وهنا بيبقى موجب 4.",
     "صح. الجذر طلع 2:<span class=\"ltr\">(4 + 2) / 2 = 3</span><span class=\"ltr\">(4 - 2) / 2 = 1</span>",
     "نسيت تقسم على ‎2a في آخر خطوة.",
     "استخدمت 4 من غير ما تاخد الجذر بتاعها."
    ],
    [
     "نوع الـ return مش من الـ signature، وأنواع الـ parameters ناقصة.",
     "دول أجزاء الـ definition مش الـ signature.",
     "صح. الاسم وأنواع الـ arguments بس.",
     "الاسم ناقص، ونوع الـ return مش منها."
    ],
    [
     "نوع الـ return هو أول كلمة في الـ prototype.",
     "العدد باين من القايمة اللي بين القوسين.",
     "الأنواع مكتوبة بالترتيب، فالـ compiler عارفه.",
     "صح. الأوامر موجودة في الـ body جوه الـ definition بس."
    ],
    [
     "ده ناتج أول استدعاء بس، ولسه فيه واحد بره.",
     "صح. الاستدعاء الجواني الأول وبعده البراني:<span class=\"ltr\">3 * 2 + 1 = 7</span><span class=\"ltr\">7 * 2 + 1 = 15</span>",
     "نسيت تجمع الواحد في المرة التانية.",
     "ده ضرب، والمكتوب استدعاء جوه استدعاء."
    ],
    [
     "صح. احسب كل واحدة لوحدها:<span class=\"ltr\">-5 + 5 + 2.5 = 2.5</span>",
     "اعتبرت الـ <code>floor</code> بتساوي <bdi dir=\"ltr\">-4</bdi>، وهي بتنزل لـ <bdi dir=\"ltr\">-5</bdi>.",
     "اعتبرت الـ <code>ceil</code> بتساوي 4، وهي بتطلع لـ 5.",
     "سبت السالب، و <code>fabs</code> بتشيله."
    ],
    [
     "ده بتاع دوال الحساب زي <code>sqrt</code>.",
     "ده بتاع الوقت والتاريخ.",
     "صح. ده الـ header بتاع التحويلات والـ memory والأرقام العشوائية.",
     "ده بتاع تنسيق الـ output زي <code>setw</code>."
    ],
    [
     "صح. بنبدأ من <code>main</code>، وبعد كل استدعاء بنرجع نكمل.",
     "شغلت الدالة لأنها مكتوبة فوق، وهي مش بتشتغل غير لما تتنادى.",
     "أجلت الاستدعاءات للآخر، وكل واحد بيتنفذ في مكانه.",
     "الدالة اتنادت مرتين، فحرف B لازم يظهر مرتين."
    ],
    [
     "الـ compiler بيقرا من فوق لتحت، فلسه ميعرفش الدالة.",
     "نوع الـ return مش هيفرق، أي دالة لازم تتعرف قبل الاستدعاء.",
     "مفيش حاجة اسمها يتخطى الاستدعاء، البرنامج مش هيشتغل أصلًا.",
     "صح. لازم prototype فوق أو تنقل الدالة كلها قبل <code>main</code>."
    ],
    [
     "دي الإجابة الصح للحرارة لو كتبنا <code>5.0 / 9</code>.",
     "صح. قسمة 5 على 9 وهما <code>int</code> بصفر، وأي حاجة في صفر بصفر.",
     "كأنك قربت الكسر لـ 1، وقسمة الـ <code>int</code> بتقطع الكسر ومش بتقربه.",
     "ضربت في 5 ونسيت القسمة على 9، والقوسين بيقولوا القسمة الأول."
    ],
    [
     "صح. الـ definition اللي فوق بيقوم بدور الـ prototype.",
     "الـ prototype لازم بس لو الاستدعاء جه قبل التعريف."
    ],
    [
     "نوع الـ return مش من الـ signature، فالـ compiler مش هيعرف يفرق بينهم.",
     "الجملة غلط فعلًا، وده بيعمل compilation error."
    ],
    [
     "صح: الباقي من 0 لـ 5، ومع 5 يبقى من 5 لـ 10.",
     "كده بيوصل لحد 14.",
     "ده من 0 لـ 9.",
     "كده آخره 9 ومش بيوصل 10."
    ],
    [
     "لو الجملة صح مكانش main هتعرف تنادي على sqrt ولا أي دالة.",
     "أي function تقدر تنادي غيرها، و main نفسها function وبتنادي على الباقي."
    ],
    [
     "زيادة الـ memory مش هدف أي function.",
     "أوامر الـ function بتتكتب مرة واحدة وتتنادى كذا مرة، فالتكرار بيقل.",
     "بعد ما الـ function تخلص الـ control بيرجع للي ناداها والبرنامج يكمل.",
     "جسم الـ function فيه أي أوامر مش تعريف متغيرات بس."
    ],
    [
     "من غير أقواس ده متغير مش function.",
     "نوع الـ return ناقص.",
     "الـ prototype فيه نوع الـ return والاسم وأنواع الـ parameters، ده موجود كله في الاختيار ده.",
     "كلمة function مش keyword في <bdi dir=\"ltr\">C++</bdi>، والأقواس ناقصة."
    ],
    [
     "نوع int معناه إنها بترجع رقم صحيح.",
     "نوع float معناه إنها بترجع رقم بكسر.",
     "الـ function اللي مش بترجع قيمة نوعها void.",
     "نوع char معناه إنها بترجع حرف."
    ],
    [
     "الوصف ده بتاع iostream مش iomanip.",
     "الـ cin والـ cout جايين من iostream، لكن iomanip للتنسيق زي setw."
    ],
    [
     "كل parameter لازم يتكتب نوعه قبله، وإلا syntax error.",
     "الاختصار ده مسموح في تعريف المتغيرات العادية بس، مش في الـ parameters."
    ],
    [
     "الـ user-defined function مش بتشتغل غير لما main تناديها.",
     "الـ void نوع return بس، والدالة دي برضه مستنية حد يناديها.",
     "التنفيذ دايمًا بيبدأ من main.",
     "الإجابة موجودة وهي main."
    ],
    [
     "الـ void معناها إن الدالة مش بترجع قيمة.",
     "الدالة ممكن ترجع int زي square.",
     "الدالة ممكن ترجع char عادي.",
     "الدالة ممكن ترجع float زي Product."
    ],
    [
     "الـ header غلط: مفيش أي دالة رياضية جوه iomanip.",
     "الدوال الرياضية محتاجة cmath، لكن iomanip لتنسيق الـ output زي setw و setprecision."
    ],
    [
     "الـ header غلط: مفيش أي دالة رياضية جوه iomanip.",
     "الدوال الرياضية محتاجة cmath، لكن iomanip لتنسيق الـ output زي setw و setprecision."
    ],
    [
     "الـ header غلط: مفيش أي دالة رياضية جوه iomanip.",
     "الدوال الرياضية محتاجة cmath، لكن iomanip لتنسيق الـ output زي setw و setprecision."
    ],
    [
     "الـ indirect recursion يعني دالة A تنادي B و B ترجع تنادي A. الموضوع ده مش في المحاضرات الحالية ‡.",
     "لو الدالة نادت نفسها على طول كانت هتبقى direct، لكن هنا فيه دالة في النص ‡."
    ],
    [
     "ينفع، زي draw_line في المحاضرة: لا بتاخد ولا بترجع حاجة.",
     "الـ parameters اختيارية والـ return ممكن يكون void."
    ],
    [
     "الـ void معناها إن الدالة مش بترجع قيمة.",
     "لو كتبت return وبعدها قيمة جوه void هيطلع error."
    ],
    [
     "المسموح هو الاستدعاء جوه الدالة، لكن التعريف نفسه لازم يكون بره ‡.",
     "مينفعش تعرف function جوه function، لكن ينفع تناديها جواها ‡."
    ]
   ],
   "extra": [
    [
     "جمعت 4 و 3 وندهت مرة واحدة، والصح كل استدعاء لوحده.",
     "ده أول استدعاء بس، ولسه هنجمع التاني.",
     "صح. كل استدعاء بيبدأ s من صفر:<span class=\"ltr\">10 + 6 = 16</span>",
     "وقفت قبل n، والشرط فيه علامة يساوي."
    ],
    [
     "صح. الشرط false فرجعت 2، والسطر اللي بعد الـ return مش بيتنفذ.",
     "الـ 5 مش أكبر من 5، فالشرط false.",
     "الـ <code>return</code> أنهت الدالة، فكلمة done مش هتتطبع.",
     "سطر الطباعة بعد الـ <code>return</code> فمش بنوصله خالص."
    ],
    [
     "دي قيمة x اللي جوه الدالة، و <code>main</code> مش شايفاها.",
     "صح. دول متغيرين مختلفين، و x بتاعة <code>main</code> متلمستش.",
     "الزيادة حصلت لـ x اللي جوه الدالة مش بتاعة <code>main</code>.",
     "الـ 10 اتحطت في المتغير الـ local بس."
    ],
    [
     "جمعت قبل ما تضرب، والضرب الأول.",
     "حسبت الأس كأنه ضرب 2 في 3.",
     "قلبت الأساس والأس، والأساس هو الأول.",
     "صح. الدوال الأول وبعدها الضرب وبعده الجمع:<span class=\"ltr\">8 + 4 * 2 = 16</span>"
    ],
    [
     "صح. الباقي بعد ما نشيل 6:<span class=\"ltr\">7.5 - 3 * 2 = 1.5</span>",
     "ده ناتج القسمة، والدالة بترجع الباقي.",
     "ده عدد المرات، مش الباقي.",
     "ده باقي 7 كرقم صحيح، والدالة دي بتحافظ على الكسر."
    ],
    [
     "الـ parameters متعرفين في الـ header خلاص.",
     "الـ semicolon بتاعة الـ prototype بس مش الـ definition.",
     "صح. نوعها <code>int</code>، فلازم آخرها <code>return a;</code>.",
     "عادي جدًا يبقوا نفس النوع زي <code>maximum</code>."
    ],
    [
     "ده جمع الأرقام، والدالة بتضربهم.",
     "صح. بننزل لحد 1 وبعدين نضرب:<span class=\"ltr\">5 * 4 * 3 * 2 * 1 = 120</span>",
     "وقفت بعد أول استدعاء، والدالة بتكمل لحد 1.",
     "ده ناتج 4، ولسه هنضرب في 5."
    ],
    [
     "الكود بيعدي من الـ compiler، والمشكلة بتظهر وقت التشغيل.",
     "مفيش حاجة توقفه بعد أول مرة، كل استدعاء بيعمل واحد جديد.",
     "الـ indirect معناها دالتين بينادوا بعض، وده موضوع تاني.",
     "صح. الاستدعاءات بتملى الـ memory لحد ما البرنامج يقع."
    ],
    [
     "صح. حكم من أول رقم بس، ومجربش 3 اللي بتقسم 9.",
     "الـ <code>else</code> أنهت الدالة قبل ما نوصل لـ 3.",
     "الـ 9 مش prime، فالصفر كان هيبقى صح أصلًا.",
     "هي فعلًا بترجع 1، بس الـ 9 بتقبل القسمة على 3."
    ],
    [
     "البرنامج مش هيشتغل أصلًا عشان يطبع حاجة.",
     "الـ <bdi dir=\"ltr\">C++</bdi> مش بتحط صفر من عندها مكان الناقص.",
     "صح. الـ prototype عايز اتنين والاستدعاء باعت واحد.",
     "التحويل من <code>int</code> لـ <code>double</code> عادي، المشكلة في العدد."
    ],
    [
     "الـ 25 رجعت بس محدش طبعها.",
     "صح. القيمة رجعت وضاعت لأننا مستخدمنهاش.",
     "الدالة مفيهاش طباعة، والطباعة الوحيدة هي كلمة Done.",
     "مسموح تتجاهل القيمة الراجعة، فالبرنامج شغال."
    ],
    [
     "مشيت بالأسماء، والصح إن التوزيع بالترتيب.",
     "ده جمع، والدالة بتطرح.",
     "العدد والأنواع مظبوطين، فمفيش error.",
     "صح. أول قيمة مبعوتة 9 والتانية 4:<span class=\"ltr\">9 - 4 = 5</span>"
    ]
   ]
  },
  "9": {
   "notes": [
    {
     "h": "طريقتين لتمرير الـ arguments: بالقيمة وبالـ reference",
     "pts": [
      "فيه طريقتين نبعت بيهم الـ arguments للـ function في لغات كتير: الـ <b>pass-by-value</b> والـ <b>pass-by-reference</b>.",
      "الـ <b>pass by value</b>: وإنت بتنادي الـ function بتتعمل <b>نسخة من قيمة</b> الـ argument وتتبعت. أي تغيير في النسخة <b>مش بيأثر</b> على المتغير الأصلي عند اللي نادى.",
      "الـ <b>pass by reference</b>: <b>المتغير نفسه</b> هو اللي بيتبعت، فالـ function <b>تقدر تعدّل الأصل مباشرة</b>.",
      "خد بالك من الاسمين: الـ <b>argument</b> هو اللي بتكتبه في النداء (زي x و y)، والـ <b>parameter</b> هو المتغير اللي في رأس الـ function (زي a و b). لو الامتحان قال <b>formal parameters</b> يبقى قصده اللي في الـ header.",
      "<b>فخ الامتحان:</b> بيبدّلوا التعريفين. كلمة copy يبقى الكلام لازم عن الـ <b>value</b>، وعبارة the variable itself يبقى لازم عن الـ <b>reference</b>."
     ]
    },
    {
     "h": "الـ pass by value: مثال addition",
     "pts": [
      "البرنامج بيبعت 5 و 3 للـ function، وهي بتجمعهم في r وترجّع 8، والـ 8 بتتخزن في z وتتطبع.",
      "أول ما addition تتنادى، a بتبقى 5 و b بتبقى 3. أي تعديل فيهم جوه الـ function <b>مش هيأثر على x و y</b>، عشان اللي اتبعت نسخ من القيم بس.",
      "أسهم الـ slide: <b>وإحنا داخلين</b> الـ 5 بتتنسخ في a والـ 3 في b. <b>وإحنا راجعين</b> الـ return بينهي الـ function ويرجّع التحكم للي نادى، والقيمة 8 بتيجي مكان النداء وتتخزن في z."
     ],
     "figH": {
      "cp-argcopy": "مثال addition: القيم بتدخل وقيمة واحدة بترجع"
     }
    },
    {
     "h": "تتبع الـ memory: النداء بالقيمة",
     "pts": [
      "عشان تشوف بعينك إن الأصل في أمان، المثال ده (من عندنا) بيغيّر النسخ بالقصد: جوه بيطبع 12 و 36، وفي الـ main لسه 2 و 3.",
      "اقرا الجدول سطر سطر: فيه <b>أربع خانات</b> في الـ memory. خانتين x و y بتوع الـ main، وخانتين a و b بتوع change. مفيش ولا سطر جوه change بيلمس خانات x و y.",
      "لما الـ function تخلص، خانات a و b <b>بتختفي</b>. لو محتاج النتيجة بره يا إما ترجّعها بـ <b>return</b> يا إما تستخدم <b>reference</b> parameter."
     ],
     "figH": {
      "cp-memval": "أربع خانات: غيّر النسخ وبص على x و y"
     }
    },
    {
     "h": "الـ pass by reference: علامة الـ ampersand ومثال duplicate",
     "pts": [
      "في الـ <b>reference</b> إحنا <b>مش بنبعت نسخة</b>، إحنا بنبعت <b>المتغير نفسه</b>. أي تعديل في الـ parameter بيحصل في المتغير اللي قصاده في النداء.",
      "في تعريف الـ function بنكتب علامة <b>الـ ampersand (&amp;) بعد الـ type</b> بتاع كل parameter، زي <code>int&amp; a</code>. العلامة دي هي اللي بتقول reference مش value.",
      "البرنامج بيضاعف التلاتة: x من 1 لـ 2، و y من 3 لـ 6، و z من 7 لـ 14. الـ function نوعها void ومفيهاش return، ومع ذلك القيم اتغيرت عشان الـ &amp;.",
      "علامة الـ &amp; بتتكتب في <b>الـ prototype والـ definition</b>، مش في النداء. النداء عادي خالص بأسماء المتغيرات. ‡",
      "<b>ملاحظة على الـ slide:</b> الأقواس في مثال duplicate مرسومة بالعكس (القفلة مكان الفتحة). الكود اللي فوق هو الصح. ‡"
     ]
    },
    {
     "h": "تتبع الـ memory: النداء بالـ reference، والنسخة من غير الـ ampersand",
     "pts": [
      "هنا بنربط a بـ x، و b بـ y، و c بـ z. كل اتنين منهم <b>خانة واحدة ليها اسمين</b>، فأي تغيير في a هو تغيير في x نفسه (دي الأسهم اللي ليها راسين في الـ slide).",
      "<b>لو شلنا الـ &amp;:</b> الـ function هتاخد نسخ. البرنامج هيشتغل عادي من غير error، بس هيطبع القيم القديمة زي ما هي: 1 و 3 و 7.",
      "مثال التبديل (من عندنا) هو أشهر استخدام للـ reference: نفس الكود بالظبط، بس swapV بتبدّل نسخ فمفيش حاجة اتغيرت، و swapR بتبدّل المتغيرات نفسها فبقوا 3 و 8.",
      "ممكن <b>نفس الـ function تخلط النوعين</b> (مثال من عندنا): الـ parameter اللي عليه &amp; بس هو اللي بيأثر بره. يعني x فضلت 4 عشان راحت نسخة، و y بقت 18 عشان راحت reference."
     ],
     "figH": {
      "cp-dupref": "مثال duplicate بالـ & ومن غيرها",
      "cp-swapref": "الدوال swapV و swapR و mix خانة خانة"
     }
    },
    {
     "h": "إرجاع أكتر من قيمة: prevnext",
     "pts": [
      "الـ return بترجّع قيمة <b>واحدة</b> بس. لكن بالـ reference الـ function تقدر ترجّع <b>أكتر من قيمة</b>، كل reference parameter بيطلّع نتيجة.",
      "البرنامج بيبعت 100 ويطلّع رقمين: اللي قبله 99 في y واللي بعده 101 في z.",
      "<b>التتبع:</b> قيمة x بتتنسخ (value). أما prev فهي y نفسها فبيتخزن فيها 99، و next هي z نفسها فبيتخزن فيها 101. عادي إن y و z كانوا فاضيين، عشان الـ function بتكتب فيهم مش بتقرا منهم.",
      "<b>قاعدة سهلة:</b> الداخل value والنتايج reference. هنا x داخل، و prev و next نتايج."
     ],
     "figH": {
      "cp-prevnext": "نتيجتين من function واحدة نوعها void"
     }
    },
    {
     "h": "القيم الافتراضية للـ parameters",
     "pts": [
      "وإنت بتعلن الـ function تقدر تدّي <b>قيمة افتراضية لآخر parameters</b>. بتكتب علامة الـ assignment والقيمة جوه الـ declaration، زي <code>int b=2</code>.",
      "(1) لو <b>مبعتّش</b> قيمة للـ parameter ده، بياخد الـ default.<br>(2) لو <b>بعتّ</b> قيمة، الـ default بيتلغي وبتتاخد القيمة اللي بعتها.",
      "البرنامج بينادي divide مرتين: مرة برقم واحد ومرة برقمين، والناتج 6 وبعدها 5.",
      "النداء الأول بعت 12 بس، فالـ b خدت الـ default وهو 2 والناتج 6. النداء التاني بعت 20 و 4، فالـ default اتلغى والـ b بقت 4 والناتج 5.",
      "<b>كلمة the last parameters معناها من اليمين.</b> لو parameter خد default يبقى كل اللي بعده لازم ياخد default، وإلا compile error. ‡",
      "القيم اللي بتبعتها بتتوزع <b>من الشمال لليمين</b>. فلو بعتّ رقمين يبقوا للأول والتاني، والتالت ياخد الـ default. ومينفعش تعدّي واحد في النص. ‡",
      "لو فيه prototype، اكتب الـ default <b>مرة واحدة في الـ prototype</b>، ومتكررهاش في الـ definition تحت. ‡"
     ],
     "figH": {
      "cp-defaults": "مين اللي بيملا كل parameter: النداء ولا الـ default؟"
     }
    },
    {
     "h": "الـ function overloading: التعريف والقواعد",
     "pts": [
      "في الـ <bdi dir=\"ltr\">C++</bdi> ينفع أكتر من function يكون ليهم <b>نفس الاسم</b> بشرط إن <b>عدد الـ parameters أو أنواعهم</b> مختلف (يعني signatures مختلفة). ده اسمه <b>function overloading</b>.",
      "بنستخدمه عشان نعمل كذا function بنفس الاسم بيعملوا <b>شغل متشابه بس على أنواع داتا مختلفة</b>. الجملة دي بتيجي في الامتحان بالنص.",
      "الـ compiler بيختار الـ function المناسبة من <b>عدد وأنواع وترتيب</b> الـ arguments اللي في النداء.",
      "مثال جاهز: functions كتير في الـ <b>math library</b> معمول لها overloading. الـ standard بيطلب نسخة <bdi dir=\"ltr\">float</bdi> ونسخة <bdi dir=\"ltr\">double</bdi> ونسخة <bdi dir=\"ltr\">long double</bdi>.",
      "<b>نوع الـ return مش محسوب.</b> الـ signature هي الاسم وأنواع الـ parameters بس (محاضرة 8)، فلو الاختلاف في الـ return type لوحده يبقى compilation error. وأسماء الـ parameters كمان مش بتفرق."
     ],
     "figH": {
      "cp-sigcheck": "يبقى overloading سليم ولا compile error؟ احكم إنت"
     }
    },
    {
     "h": "أمثلة الـ overloading: square و operate",
     "pts": [
      "مثال square: الرقم 7 نوعه int فبتشتغل نسخة الـ int وتطلّع 49، والرقم 7.5 نوعه double فبتشتغل نسخة الـ double وتطلّع 56.25.",
      "الـ function بتطبع جملتها <b>الأول</b> وبعدين ترجّع الرقم والـ main يطبعه. وملاحظة: الـ slide ناسي المسافات جوه الـ quotes، فالكود بتاعه كان هيطبع الكلام لازق في الرقم. ‡",
      "مثال operate: نفس الاسم بس كل نسخة بتعمل حاجة مختلفة. نسخة الـ int بتضرب فالناتج 10، ونسخة الـ float بتقسم فالناتج 2.5.",
      "لو النداء باتنين int بيروح للنسخة الأولى (ضرب)، ولو باتنين float بيروح للنسخة التانية (قسمة). بص على <b>نوع المتغيرات</b> قبل ما تحسب.",
      "فكرة امتحان <bdi dir=\"ltr\">2023/24</bdi>: لو عندك نسخة int ونسخة string بس، الحرف بين single quotes هو char فبيروح لنسخة الـ <b>int</b> بالـ ASCII بتاعه، والنص بين double quotes بيروح لنسخة الـ <b>string</b> وعلامة الـ + بتلزق النصوص. ‡",
      "<b>النداء المحيّر:</b> لو خلطت int مع float الـ compiler مش هيعرف يختار ويطلّع error اسمه ambiguous. ونفس الكلام لو كتبت <code>5.0</code> على طول، لأنها double مش float. ‡"
     ],
     "figH": {
      "cp-overpick": "اضغط على نداء: الـ compiler هيختار أنهي نسخة؟"
     }
    },
    {
     "h": "برنامج الـ Lab: مساحة المربع والمستطيل والدايرة",
     "pts": [
      "المطلوب مساحة مربع ومستطيل ودايرة. عملنا اسم واحد cal_area بتلات نسخ. مع نصف قطر 5 الدايرة 78.5 والمستطيل 32 والمربع 144.",
      "إزاي كل نداء لقى نسخته: رقم int واحد يبقى المربع، واتنين int يبقى المستطيل، و rad نوعها float فبتروح لنسخة الـ double يعني الدايرة. ‡",
      "فيه كمان نسخة رابعة في الـ Lab نوعها void وبتاخد تلات parameters، والنتيجة بتطلع من الـ <b>reference</b> التالت. ده overloading سليم عشان العدد مختلف، بس الـ Lab مش بيناديها.",
      "أخطاء الـ slide اللي صلّحناها: كلمة float مكتوبة غلط، و cout بحرف كبير، والـ quotes مايلة، والـ main لازم تبقى int. دي نفس نوعية أخطاء سؤال «صحّح الكود». ‡"
     ],
     "figH": {
      "cp-calarea": "برنامج الـ Lab: تلات نداءات وتلات نسخ"
     }
    },
    {
     "h": "برنامج الامتحان: مساحتين بالـ overloading",
     "pts": [
      "تلات امتحانات final طلبوا مساحة <b>دايرة مع مستطيل أو مثلث بالـ overloading</b>. الدرجات على: نفس الاسم، و parameters مختلفة، والقوانين، والنداءين في الـ main. القالب ده بيحلهم كلهم.",
      "النداء برقم واحد بيروح للدايرة، والنداء برقمين بيروح للمستطيل. مع 3 و 4 و 2.5 الناتج 28.26 و 10.",
      "للمثلث غيّر النسخة التانية لـ <code>0.5 * b * h</code>. اوعى تكتب <bdi dir=\"ltr\">1/2</bdi> عشان دي integer division وبتطلّع صفر.",
      "<b>فخ:</b> المستطيل والمثلث الاتنين بياخدوا <b>رقمين double</b>، فمينفعش الاتنين يبقوا بنفس الاسم في برنامج واحد. غيّر اسم واحد منهم."
     ]
    },
    {
     "h": "الـ function template: برنامج minimum (Sheet 9)",
     "pts": [
      "الـ templates <b>مش موجودة في الـ slides</b>، بس سؤال 9 في الـ sheet طالبها: برنامج بـ function template اسمها minimum يطلّع الأصغر من اتنين. احفظ البرنامج ده وخلاص.",
      "الـ <b>function template</b> هي function واحدة مكتوبة لنوع عام اسمه <b>T</b>، والـ compiler بيحط النوع الحقيقي مكان T حسب اللي بعتّه في النداء. ‡",
      "البرنامج بينادي نفس الـ function بتلات أنواع: مرة int ومرة double ومرة char، وكل مرة بيرجّع الأصغر. حرف b أصغر من d عشان الـ ASCII بتاعه أقل. ‡",
      "سطر سطر: سطر الـ template بييجي قبل الـ function على طول ومن غير semicolon. بعد كده T بتتكتب مكان نوع الـ return ونوع الاتنين parameters. ‡",
      "لازم <b>الاتنين يكونوا نفس النوع</b>. لو بعتّ int مع double مش هيعمل compile، فاكتب الـ 3 على شكل <code>3.0</code>. ‡",
      "الفرق: في الـ <b>overloading</b> إنت بتكتب كذا function بنفس الاسم وممكن الكود يختلف. في الـ <b>template</b> بتكتب كود واحد بيشتغل على أنواع كتير. ‡"
     ],
     "figH": {
      "cp-minimum": "قالب واحد: شوف T وهي بتتحول لنوع حقيقي"
     }
    },
    {
     "h": "اكتشف الغلطة: الأخطاء المشهورة",
     "pts": [
      "كل صف في الجدول اتجرّب على الـ compiler. الأخطاء <b>نوعين</b>: نوع بيوقّفك (compile error)، ونوع البرنامج يشتغل بس <b>الناتج غلط</b> (logic error) زي نسيان الـ &amp;. ‡",
      "سؤال تدريب من عندنا بشكل الامتحان: البرنامج فيه خمس أخطاء. المطلوب إن twice تضاعف x اللي في الـ main، وإن rect تاخد ارتفاع افتراضي 2. حاول قبل ما تشوف الحل.",
      "الحل بالترتيب: (1) الـ area التانية نفس signature الأولى، خليها تاخد double. (2) الـ default لازم على آخر parameter. (3) ناقص &amp; في twice. (4) الـ reference محتاج متغير مش رقم. (5) لازم تبعت قيمة w لـ rect.",
      "بعد التصحيح: x بقت 10 فالمربع 100، والدايرة بنصف قطر 2 مساحتها 12.56، و rect بعرض 3 وارتفاع افتراضي 2 تطلّع 6."
     ]
    },
    {
     "h": "من المذكرة: إزاي تبعت array لـ function، والـ swap",
     "pts": [
      "السلايدات بتتكلم عن متغيرات عادية بس. المذكرة بتزود إنك تبعت <b>array</b> كاملة، وتمارين 5.4 و 5.5 محتاجة ده.",
      "في الـ function اكتب النوع والاسم و<b>أقواس فاضية</b>، وزود parameter للعدد لأنها مش هتعرفه لوحدها. وفي النداء اكتب <b>اسم الـ array بس</b> من غير أقواس.",
      "اللي بيتبعت فعلًا هو <b>عنوان أول عنصر</b> مش نسخة. عشان كده الـ function <b>تقدر تغير العناصر الأصلية</b> من غير علامة الـ reference.",
      "لكن <b>عنصر واحد</b> بيتبعت by value زي أي رقم، فالأصل مبيتغيرش. في البرنامج أول function زودت كل العناصر، والتانية غيرت نسخة بس، فالناتج <bdi dir=\"ltr\">8 9 10</bdi>.",
      "في الـ <bdi dir=\"ltr\">‎2D</bdi> <b>أول قوس بس</b> ينفع يبقى فاضي، والباقي لازم يتكتب حجمه، عشان الـ compiler يعرف مكان كل عنصر.",
      "مثال المذكرة: رتب رقمين بـ <b>swap</b> by reference. مع 9 و 4 بيطبع <bdi dir=\"ltr\">4 9</bdi>. من غير علامة الـ reference مفيش حاجة هتتغير.",
      "تختار إيه؟ الـ by value <b>أأمن</b> بس بترجع قيمة واحدة. استخدم by reference لو عايز تغير المتغير نفسه أو ترجع أكتر من قيمة."
     ]
    }
   ],
   "cards": [
    "الطريقتين هما الـ pass-by-value (نسخة) والـ pass-by-reference (المتغير نفسه).",
    "بتتبعت نسخة من القيمة، فالتغيير جوه الـ function مش بيوصل للأصل.",
    "المتغير نفسه بيتبعت، فالـ function بتعدّل الأصل مباشرة.",
    "علامة الـ &amp; بعد الـ type، زي <code>int&amp; a</code>.",
    "الـ argument في النداء، والـ parameter في رأس الـ function.",
    "القيم الأصلية اتضاعفت عشان الـ parameters عليها &amp;.",
    "من غير &amp; بتتضاعف نسخ بس، والقيم الأصلية زي ما هي ومفيش error.",
    "بنستخدم reference parameters، كل واحد بيطلّع نتيجة، زي prevnext.",
    "اللي قبل الـ 100 هو 99 في y، واللي بعده 101 في z.",
    "قيمة بتتاخد لو مبعتّش الـ argument ده، وبتتكتب بعلامة = في الـ declaration.",
    "الـ default بيتلغي وبتتاخد القيمة اللي بعتها.",
    "آخر parameters بس، يعني من ناحية اليمين.",
    "الأولى 6 بالـ default، والتانية 5 لأن الـ b بقت 4.",
    "كذا function بنفس الاسم بس عدد أو أنواع الـ parameters مختلفة.",
    "عشان نعمل شغل متشابه على أنواع داتا مختلفة بنفس الاسم.",
    "بيبص على عدد وأنواع وترتيب الـ arguments في النداء.",
    "لأ، نوع الـ return مش جزء من الـ signature فيطلع error.",
    "تلات نسخ: <bdi dir=\"ltr\">float</bdi> و <bdi dir=\"ltr\">double</bdi> و <bdi dir=\"ltr\">long double</bdi>.",
    "الـ int بيضرب فيطلع 10، والـ float بيقسم فيطلع 2.5.",
    "سطر الـ template الأول وبعده الـ function، و T مكان النوع.",
    "في الـ function أقواس فاضية ومعاها الحجم، وفي النداء اسم الـ array بس.",
    "أيوه، لأن اللي بيتبعت العنوان. لكن عنصر لوحده بيتبعت نسخة."
   ],
   "qa": [
    "الفكرة: بتكتب سطر الـ template وبعده function واحدة، و T بتاخد النوع من النداء. جرّبناه بـ 9 و 4 فطلّع 4، وبعدين بـ 2.5 و 1.5 فطلّع 1.5.",
    "تلات نسخ بنفس الاسم: int واحد للمربع، واتنين int للمستطيل، و double للدايرة. لازم rad يبقى double أو float، لأنه لو int هتشتغل نسخة المربع.",
    "الـ value بيبعت نسخة والأصل مش بيتغير، زي addition. الـ reference بيبعت المتغير نفسه بعلامة &amp; والأصل بيتغير، زي duplicate.",
    "البرنامج هيشتغل عادي بس الـ function هتضاعف نسخ، فالناتج هيفضل 1 و 3 و 7 زي ما هو.",
    "الأرقام التلاتة داخلة value، والنتيجتين طالعين reference. الناتج: المجموع 21 والمتوسط 7. واقسم على 3.0 عشان الـ integer division.",
    "لو مبعتّش قيمة بياخد الـ default، ولو بعتّ بيتلغي. فالأولى 12 على 2 تطلع 6، والتانية 20 على 4 تطلع 5.",
    "نفس الاسم لأكتر من function بشرط اختلاف عدد أو أنواع الـ parameters، ونوع الـ return لوحده مش كفاية. الـ compiler بيختار من عدد وأنواع وترتيب الـ arguments.",
    "الـ a نسخة من x فبقت 9 والـ x لسه 4. أما b فهي y نفسها، فبقت 18. الناتج 4 و 18.",
    "واحدة تقرا الأسماء والأعمار، والتانية تطبع. اللي سنه 21 بالظبط وصل، فالشرط أكبر من أو يساوي. والـ arrays نفسها هي اللي بتتملي مش نسخة.",
    "واحدة تقرا الـ array وواحدة ترجع المجموع. مع الأرقام من 1 لـ 50 الناتج 1275."
   ],
   "quiz": [
    [
     "ده الناتج لو مفيش &amp;، يعني لو الـ function اشتغلت على نسخ.",
     "صح: a و b و c هما المتغيرات نفسها، فكل واحد اتضاعف.",
     "التلاتة عليهم &amp; مش الأول بس، فـ y و z كمان بيتغيروا.",
     "دي أرقام مربعة، لكن العملية ضرب في 2 مش أس 2."
    ],
    [
     "صح: من غير &amp; بتتبعت نسخ، فالقيم بتتطبع من غير تغيير.",
     "الناتج ده محتاج &amp;، لأن مضاعفة النسخة مش بتوصل للـ main.",
     "الـ pass by value عادي ومفيش error، بس الأصل مش بيتغير.",
     "النسخ مش بيصفّر المتغير، الأصل بيفضل بقيمته."
    ],
    [
     "الـ y والـ z مش بياخدوا x نفسها، بياخدوا اللي قبلها واللي بعدها.",
     "الترتيب معكوس: prev هي y وبتاخد الأقل، و next هي z وبتاخد الأكبر.",
     "هي فعلًا void، بس النتايج بتطلع من الـ reference parameters.",
     "صح: prev هي y نفسها و next هي z نفسها، فبيتخزن فيهم 99 و 101."
    ],
    [
     "الـ 10 دي 20 على 2، لكن الـ default بيتلغي لما نبعت 4.",
     "النداء الأول بيقسم على الـ default وهو 2، فالناتج 6 مش 12.",
     "صح: الأولى بالـ default تطلع 6، والتانية بالـ 4 تطلع 5.",
     "رقم واحد كفاية هنا عشان الـ parameter التاني ليه default."
    ],
    [
     "النداء التاني باتنين float فبيشغّل نسخة القسمة مش الضرب.",
     "صح: الـ int بيضرب 5 في 2، والـ float بيقسم 5 على 2.",
     "النسختين متبدلين هنا: الـ int هو اللي بيضرب.",
     "الـ 2 دي integer division، لكن n و m نوعهم float فالكسر بيفضل."
    ],
    [
     "صح: T هو النوع العام للاتنين وللناتج، وبيرجع الأصغر.",
     "ناقص سطر الـ template، فالـ compiler مش عارف T دي إيه.",
     "المقارنة معكوسة، دي بترجّع الأكبر يعني maximum.",
     "دي بتطلّع الأصغر فعلًا، بس function عادية للـ int مش template."
    ],
    [
     "الـ 25 دي نسخة المربع، لكن rad نوعها float فبتروح لنسخة الدايرة.",
     "الرقم ده مساحة دايرة نصف قطرها 12، لكن 12 نوعه int فبيروح للمربع.",
     "الـ 12 دي جمع 8 و 4، لكن المستطيل بيضرب فالناتج 32.",
     "صح: الدايرة 78.5، والمستطيل 32، والمربع 144."
    ],
    [
     "ده الناتج لو فيه &amp;، لكن هنا نسخ فالـ main محتفظ بـ 9 و 4.",
     "جوه الـ function النسخ بتتغير فعلًا قبل الطباعة: 6 و 24.",
     "صح: النسخ بقت 6 و 24، والأصل في الـ main زي ما هو.",
     "الـ 36 حسبت بـ a القديمة، لكن a بقت 6 الأول فالناتج 24."
    ],
    [
     "صح: b نسخة بقت 3، و a هي x نفسها فبقت 18، و y فضلت 2.",
     "الـ b مفيش عليها &amp;، فالزيادة في النسخة بس و y لسه 2.",
     "الـ 12 دي 6 في 2، لكن b زادت الأول وبقت 3.",
     "الـ x بتتغير فعلًا عشان a عليها &amp;."
    ],
    [
     "ده بيحصل مع الـ value، لكن هنا الاتنين عليهم &amp;.",
     "ده لو مفيش متغير مؤقت، لكن t شايلة الـ 15.",
     "الـ 40 مش بتضيع، دي بتتخزن في m الأول.",
     "صح: t خدت 15، و m بقت 40، و n بقت 15."
    ],
    [
     "الـ b والـ c بعد default ومالهمش default، فده compile error.",
     "صح: الـ defaults على آخر parameters من ناحية اليمين.",
     "آخر parameter مالوش default واللي قبله ليهم، فمش هيعمل compile.",
     "بعد ما b خدت default لازم c كمان تاخد، مينفعش في النص بس."
    ],
    [
     "الـ 60 حطت الـ 4 في h، لكن القيم بتتوزع من الشمال فالـ 4 راحت لـ w.",
     "اللي مبعتّوش مش بيتجاهل، بياخد الـ default بتاعه.",
     "صح: 30 بالاتنين defaults، و 40 بـ default واحد، و 20 من غير ولا واحد.",
     "القيمة اللي بتتبعت بتلغي الـ default، فالنواتج بتختلف."
    ],
    [
     "صح: الـ parameters واحدة والاختلاف في الـ return بس، يعني نفس الـ signature.",
     "عدد الـ parameters مختلف، فده overloading سليم.",
     "نوع الـ parameter مختلف، وده كفاية حتى لو الـ return واحد.",
     "ترتيب الأنواع مختلف، فالـ compiler يقدر يفرق بينهم."
    ],
    [
     "نوع الـ return مش جزء من الـ signature والمتغير اللي بيستقبل مالوش دور.",
     "أسماء الـ parameters محلية جوه الـ function ومش بتفرق في الاختيار.",
     "مين اتكتب الأول مش بيفرق، اللي بيحدد هو الـ arguments.",
     "صح: دي قاعدة المحاضرة، عدد وأنواع وترتيب الـ arguments."
    ],
    [
     "ده نداء المحاضرة نفسه: تلات متغيرات int.",
     "صح: الـ 2 رقم مش متغير، فالـ reference مالوش حاجة يغيّرها.",
     "الترتيب ممكن يتغير عادي، وساعتها a بتبقى هي z.",
     "مسموح تبعت نفس المتغير تلات مرات، والتلاتة هيبقوا أسماء لـ x."
    ],
    [
     "لو كتبت &amp;x في النداء إنت كده بعتّ العنوان، ومش هيعمل compile.",
     "صح: الـ &amp; بتتكتب بعد الـ type في رأس الـ function، والنداء عادي."
    ],
    [
     "صح: زي prevnext اللي بتملى قيمتين في نداء واحد.",
     "الـ return بيرجّع قيمة واحدة، لكن كل reference بيطلّع نتيجة كمان."
    ],
    [
     "ده لو اتبعتت نسخة، لكن اللي بيتبعت العنوان.",
     "العدد المبعوت 2، فآخر عنصر متغيرش.",
     "صح: الأصل اتغير، بس أول عنصرين.",
     "الـ array مش محتاجة العلامة دي."
    ],
    [
     "قوسين فاضيين غلط، لأن طول الصف مش معروف.",
     "اللي ينفع يبقى فاضي هو الأول مش التاني.",
     "دي بتاخد رقم واحد مش array.",
     "صح: الأول فاضي، وطول الصف مكتوب."
    ],
    [
     "ده تعريف الـ overloading: نفس الاسم مع اختلاف نوع أو عدد الـ parameters.",
     "الجملة هي التعريف نفسه. الغلط يكون لو الاختلاف في نوع الـ return بس."
    ],
    [
     "في الـ reference المتغير نفسه بيتبعت، فأي تغيير جوه الدالة بيبان بره.",
     "اللي بيبعت نسخة هو الـ pass by value، لكن الجملة عن الـ reference وصح."
    ],
    [
     "التعريف المكتوب ده بتاع الـ pass by reference.",
     "في الـ pass by value بتتبعت نسخة من القيمة مش المتغير نفسه."
    ],
    [
     "ينفع نفس الاسم لأكتر من function لو عدد أو نوع الـ parameters مختلف.",
     "الجملة هي شرط المحاضرة بالظبط، فمش غلط."
    ],
    [
     "الجملة دي منقولة بالنص من المحاضرة عن الـ function overloading.",
     "مفيش غلط في الجملة: نفس الاسم مسموح طول ما الـ parameters مختلفة."
    ],
    [
     "التعريفين متبدلين في الجملة دي.",
     "النسخة بتتعمل في الـ pass by value، لكن في الـ reference المتغير نفسه بيتبعت."
    ],
    [
     "أيوه ينفع، نفس الاسم مع parameters مختلفة.",
     "المحاضرة عملت overloading لـ square و operate واشتغلوا.",
     "الـ error بيظهر بس لو نفس الـ signature اتكررت.",
     "الاختيار بيحصل وقت الـ compile فمفيش runtime error."
    ],
    [
     "التغيير في الأصل بيحصل مع الـ reference بس.",
     "في الـ call by value بنشتغل على نسخة، فالمتغير الأصلي مش بيتأثر."
    ]
   ],
   "extra": [
    [
     "ده حساب أول سطر بس، لكن b كمان هي x فبتتضاعف.",
     "ده ضاعف الـ 5 القديمة، لكن x كانت بقت 8.",
     "الـ x متبعتة reference مرتين، يبقى أكيد هتتغير.",
     "صح: الاتنين هما x نفسها، فبقت 8 وبعدين 16."
    ],
    [
     "صح: الـ s مشيت 10 ثم 11 ثم 16 ثم 17، والـ default اتاخد مرتين.",
     "الـ s متبعتة reference، فكل نداء بيغيّرها في الـ main.",
     "ده حساب النداء اللي فيه 5 بس، والباقي بيزوّد 1 بالـ default.",
     "الـ 5 مش بتتحفظ، النداء التالت بيرجع للـ default وهو 1."
    ],
    [
     "الـ n هي x نفسها، فالزيادة غيّرت x لـ 5.",
     "الـ 9 حسبت بالـ 3 القديمة، لكن الـ return بعد ما n بقت 5.",
     "صح: x بقت 5 من الـ reference، والـ return رجّع 25.",
     "حاصل الضرب بيترجع لـ y بس، مش بيتخزن في x."
    ],
    [
     "مفيش نسخة للـ char أصلًا، فلازم يروح لواحدة من الاتنين.",
     "صح: الـ char بيروح لنسخة الـ int بالـ ASCII بتاعه وهو 65.",
     "الـ char نوع صحيح، فبيفضّل نسخة الـ int عن الـ double.",
     "الـ 2.5 نوعها double وليها نسخة، فمفيش كسر بيتشال."
    ],
    [
     "ده محتاج يقص الـ 2.5 لـ 2، والـ compiler مش بيفضّل ده.",
     "ده محتاج x تبقى float، ومفيش قاعدة بتفضّل النسخة دي.",
     "النداء الواحد بيشغّل function واحدة بس، مش الاتنين.",
     "صح: كل نسخة ماسكة في argument واحد بس، فمفيش واحدة أحسن."
    ],
    [
     "صح: الـ 9 اتخزنت في النسخة وضاعت، والحل إننا نحط &amp;.",
     "ده محتاج &amp; في الـ header، لكن هنا الـ 9 راحت للنسخة.",
     "الـ x متحدد لها 0 من الأول ومحدش غيّرها، فمش garbage.",
     "الكود سليم في الـ syntax، الغلطة في المنطق فمفيش error."
    ],
    [
     "الـ 9 نوعها int، فالـ integer division بيشيل الكسر.",
     "صح: الأولى integer division بتطلع 4، والتانية double بتطلع 4.5.",
     "الـ 9.0 نوعها double فالنص بيفضل موجود.",
     "الـ integer division مش بيقرّب لفوق، بيقطع لـ 4."
    ],
    [
     "النسخة التانية كمان بتقبل رقم واحد بسبب الـ default، ومفيش أفضلية.",
     "النسخة الأولى مناسبة بنفس الدرجة، فمش هيختار دي لوحدها.",
     "صح: الـ default خلّى الاتنين ينفعوا مع رقم واحد، فالنداء ambiguous.",
     "الاختيار بيحصل وقت الـ compile، فالمشكلة بتظهر قبل التشغيل."
    ],
    [
     "الـ parameters عليها &amp;، فالـ a والـ b بتوع الـ main بيتغيروا كل مرة.",
     "ده بعد نداءين بس، والـ loop بيلف 3 مرات.",
     "ده بعد أربع نداءات، والـ loop بيقف بعد 3.",
     "صح: القيم مشيت 2 و 3 ثم 3 و 5 ثم 5 و 8."
    ],
    [
     "تكرار الـ default مرة تانية بيطلّع error حتى لو نفس القيمة.",
     "دي function تانية بـ parameter واحد، والأصلية هتفضل من غير definition.",
     "صح: الـ default بيتكتب مرة واحدة في الـ prototype بس.",
     "كل parameter لازم ليه type، وكمان مينفعش تكرر الـ default."
    ],
    [
     "الاتنين int، فـ T بقت int والناتج 6.",
     "صح: واحد int والتاني double، فمفيش نوع واحد ينفع لـ T.",
     "الاتنين double، فـ T بقت double والناتج 3.",
     "الاتنين char، والناتج حرف c عشان الـ ASCII بتاعه أصغر."
    ],
    [
     "صح: نادي الـ function في سطر لوحدها وبعدين اطبع r.",
     "الـ n متبعتة value فعادي تاخد رقم، الـ r بس هي اللي محتاجة متغير.",
     "الـ function بتكتب في r بس، فمش لازم يبقى فيها قيمة قبلها.",
     "واحدة في الـ main والتانية parameter في function تانية، فالاسم المكرر مسموح."
    ]
   ]
  }
 },
 "exams": [
  {
   "sections": [
    {
     "items": [
      {
       "why": "الـ continue بتنط باقي أوامر اللفة دي بس وتكمل اللفة اللي بعدها، والبرنامج شغال عادي.",
       "ow": [
        "الـ continue مش بتقفل الـ loop أصلًا، فما بالك بالبرنامج كله. اللي بيخرج من الـ loop هو break.",
        null
       ]
      },
      {
       "why": "حجم الـ array كلها على حجم عنصر واحد بيطلع عدد العناصر، زي 40 على 4 يساوي 10.",
       "ow": [
        null,
        "المحاضرة استخدمت نفس التعبير ده وطلع العدد مظبوط."
       ]
      },
      {
       "why": "ينفع loop جوه loop، زي مثال النجوم وجدول الضرب.",
       "ow": [
        null,
        "أمثلة النجوم والـ ‎2D arrays كلها for جوه for، يعني مسموح."
       ]
      },
      {
       "why": "الـ array كلها ليها نوع واحد مكتوب قبل اسمها، والـ ‎2D زيها.",
       "ow": [
        null,
        "مفيش مكان في الـ declaration تكتب فيه نوع تاني لبعض العناصر."
       ]
      },
      {
       "why": "ده تعريف الـ overloading: نفس الاسم مع اختلاف نوع أو عدد الـ parameters.",
       "ow": [
        null,
        "الجملة هي التعريف نفسه. الغلط يكون لو الاختلاف في نوع الـ return بس."
       ]
      },
      {
       "why": "أي function تقدر تنادي غيرها، و main نفسها function وبتنادي على الباقي.",
       "ow": [
        "لو الجملة صح مكانش main هتعرف تنادي على sqrt ولا أي دالة.",
        null
       ]
      },
      {
       "why": "أول رقم للصفوف والتاني للأعمدة، يعني 3 صفوف و 4 أعمدة.",
       "ow": [
        null,
        "الترتيب دايمًا صفوف وبعدها أعمدة، فالجملة سليمة."
       ]
      },
      {
       "why": "الـ conditional operator بيختار بين قيمتين حسب الشرط، زي if و else بالظبط.",
       "ow": [
        null,
        "المحاضرة كتبت نفس مثال النجاح والرسوب بالطريقتين."
       ]
      },
      {
       "why": "الـ syntax error الـ compiler بيقولك عليه، لكن الـ logic error لازم تكتشفه بنفسك بالتجربة.",
       "ow": [
        "العكس هو الصح: الـ logic error أصعب لأن البرنامج بيشتغل عادي بس النتيجة غلط.",
        null
       ]
      },
      {
       "why": "المتغير i بياخد 0 و 1 و 2 و 3 و 4، يعني 5 مرات بس.",
       "ow": [
        "عشان تبقى 6 مرات لازم الشرط يكون أصغر من أو يساوي 5.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "أوامر الـ function بتتكتب مرة واحدة وتتنادى كذا مرة، فالتكرار بيقل.",
       "ow": [
        "زيادة الـ memory مش هدف أي function.",
        null,
        "بعد ما الـ function تخلص الـ control بيرجع للي ناداها والبرنامج يكمل.",
        "جسم الـ function فيه أي أوامر مش تعريف متغيرات بس."
       ]
      },
      {
       "why": "الشرط 7 أصغر من 4 غلط، فبياخد القيمة اللي بعد النقطتين وهي b يعني 4.",
       "ow": [
        "الرقم 7 يطلع لو الشرط صح، وهو هنا غلط.",
        null,
        "الصفر هو نتيجة المقارنة لوحدها، لكن هنا بنرجع a أو b.",
        "الجملة مكتوبة صح ومفيهاش أي error."
       ]
      },
      {
       "why": "الترتيب: النوع وبعده الاسم وبعده الـ size بين أقواس مربعة.",
       "ow": [
        "ده متغير int عادي مش array.",
        "كلمة array مش بتتكتب في الـ declaration.",
        null,
        "الترتيب مقلوب، النوع لازم يكون الأول."
       ]
      },
      {
       "why": "لو عدد اللفات معروف بنستخدم for، وده كلام المحاضرة بالنص.",
       "ow": [
        "الـ while أحسن لما العدد مش معروف.",
        "الـ do-while بنختارها لما الجسم لازم يتنفذ مرة على الأقل.",
        null,
        "الـ infinite loop مش بتقف، فمفيش عدد معروف."
       ]
      },
      {
       "why": "الـ prefix بيزود الأول فـ a بقت 20، وبعدين 20 على 2 يساوي 10.",
       "ow": [
        "الرقم 19 هو القيمة القديمة قبل الزيادة والقسمة.",
        null,
        "الرقم 21 معناه زودنا 2، وده مش اللي مكتوب.",
        "الرقم 18 معناه نقصنا، والعلامة هنا زيادة وبعدها قسمة."
       ]
      },
      {
       "why": "الـ prototype فيه نوع الـ return والاسم وأنواع الـ parameters، ده موجود كله في الاختيار ده.",
       "ow": [
        "من غير أقواس ده متغير مش function.",
        "نوع الـ return ناقص.",
        null,
        "كلمة function مش keyword في <bdi dir=\"ltr\">C++</bdi>، والأقواس ناقصة."
       ]
      },
      {
       "why": "العد من 0، فالعنصر الرابع رقمه 3.",
       "ow": [
        "الـ index رقم 2 هو العنصر التالت.",
        null,
        "الـ index رقم 4 هو العنصر الخامس.",
        "الرقم 6 عدد العناصر، وآخر index هو 5."
       ]
      },
      {
       "why": "الـ getline بتقرا السطر كله بالمسافات لحد ما المستخدم يدوس Enter. الدالة دي مش في السلايدات، بس موجودة في مذكرة المادة، فاحفظها.",
       "ow": [
        "قراية كلمة واحدة دي شغل cin اللي بتقف عند أول مسافة ‡.",
        null,
        "الطباعة شغل cout، لكن getline بتقرا.",
        "الـ getline بتخزن نص في string مش أرقام ‡."
       ]
      },
      {
       "why": "القيم بين أقواس معقوفة، ولو الـ size مش مكتوب الـ compiler بيعد القيم لوحده.",
       "ow": [
        null,
        "الأقواس حوالين القيم ناقصة.",
        "الـ size بيتكتب بين أقواس مربعة مش مدورة.",
        "الأقواس غلط بعد الاسم وناقصة حوالين القيم."
       ]
      },
      {
       "why": "الـ function اللي مش بترجع قيمة نوعها void.",
       "ow": [
        "نوع int معناه إنها بترجع رقم صحيح.",
        "نوع float معناه إنها بترجع رقم بكسر.",
        null,
        "نوع char معناه إنها بترجع حرف."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "بنجرب نقسم الرقم على كل الأرقام من 2 لحد اللي قبله. لو لقينا باقي 0 يبقى مش prime ونرجع 0 على طول. لو الـ loop خلصت من غير ما نلاقي، نرجع 1. خلي بالك: السطر <code>return 1</code> لازم يكون بعد الـ loop مش جواها، والرقم 1 مش prime."
      },
      {
       "ans": "كلمة store معناها لازم array. أول loop بتقرا الـ 100 رقم، وتاني loop بتعد: لو باقي القسمة على 2 يساوي 0 زود even، وإلا زود odd. العدادين لازم يبدأوا بصفر، والطباعة بعد ما الـ loop تخلص."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الأس في <bdi dir=\"ltr\">C++</bdi> بنكتبه بـ <code>pow</code> ولازم معاها الـ header اللي اسمه cmath. المتغيرات ib و p و B نوعهم double عشان الكسور، و n نوعه int. القسمة على 100.0 مش 100 عشان متبقاش integer division لو p كان int."
      },
      {
       "ans": "الأخطاء الخمسة: (1) الـ semicolon بعد include، وده syntax. (2) المجموع بادئ بـ 1 بدل 0، وده logic. (3) الجمع مكتوب بالعكس، لازم total تكون على شمال علامة =، وده syntax. (4) القسمة على صفر، وده run-time error والصح على 50. (5) علامة الإدخال مكتوبة مع cout بدل علامة الإخراج، وده syntax. اكتب نوع كل غلطة لأن السؤال طالبه."
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "why": "الـ comment ينفع يتكتب في أي مكان وأي عدد مرات، والـ compiler بيتجاهله.",
       "ow": [
        null,
        "مفيش أي حد لعدد الـ comments ولا مكانها."
       ]
      },
      {
       "why": "اسم المتغير فيه حروف وأرقام و underscore بس، من غير مسافات ولا رموز.",
       "ow": [
        "أسماء زي W#d في المحاضرة مش valid بسبب الرمز اللي فيها.",
        null
       ]
      },
      {
       "why": "علامة -- بتنقص واحد بس، مش اتنين.",
       "ow": [
        "عشان تنقص 2 بتكتب x -= 2، لكن العلامتين دول operator واحد بينقص 1.",
        null
       ]
      },
      {
       "why": "الـ cin والـ cout جايين من iostream، لكن iomanip للتنسيق زي setw.",
       "ow": [
        "الوصف ده بتاع iostream مش iomanip.",
        null
       ]
      },
      {
       "why": "في الـ reference المتغير نفسه بيتبعت، فأي تغيير جوه الدالة بيبان بره.",
       "ow": [
        null,
        "اللي بيبعت نسخة هو الـ pass by value، لكن الجملة عن الـ reference وصح."
       ]
      },
      {
       "why": "كل parameter لازم يتكتب نوعه قبله، وإلا syntax error.",
       "ow": [
        null,
        "الاختصار ده مسموح في تعريف المتغيرات العادية بس، مش في الـ parameters."
       ]
      },
      {
       "why": "عناصر الـ array جنب بعض في الـ memory وكل واحد بنوصله بالـ index.",
       "ow": [
        null,
        "مثال العناوين في المحاضرة بيبين إن كل عنصر بعد اللي قبله بـ 4 bytes."
       ]
      },
      {
       "why": "المتغير مكان واحد في الـ memory، والقيمة الجديدة بتمسح القديمة.",
       "ow": [
        null,
        "عشان تخزن كذا قيمة مع بعض محتاج array مش متغير واحد."
       ]
      },
      {
       "why": "الـ syntax error بيظهر من الـ compiler، لكن الـ logic error محتاج تجربة وتفكير.",
       "ow": [
        "البرنامج اللي فيه logic error بيشتغل عادي، فاكتشافه أصعب مش أسهل.",
        null
       ]
      },
      {
       "why": "العمليات اللي ليها نفس الأولوية بتتنفذ من الشمال لليمين.",
       "ow": [
        "لو كانت من اليمين كان <bdi dir=\"ltr\">10 - 4 - 3</bdi> هيطلع 9، لكن الناتج الصح 3.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "العد من 0 فالعنصر الرابع هو رقم 3.",
       "ow": [
        "ده أول عنصر.",
        null,
        "ده العنصر الخامس في الترتيب.",
        "ده العنصر التالت."
       ]
      },
      {
       "why": "اسم الـ array لوحده هو عنوان أول عنصر، فطباعته بتطبع العنوان. حرف t ناقص في الورقة غلطة مطبعية.",
       "ow": [
        null,
        "ده بيطبع قيمة أول عنصر مش عنوانه.",
        "ده بيطبع قيمة تاني عنصر.",
        "فيه اختيار صح وهو طباعة اسم الـ array."
       ]
      },
      {
       "why": "النوع double بيخزن أرقام فيها كسر زي 19.54.",
       "ow": [
        "الـ void معناها مفيش قيمة أصلًا.",
        null,
        "الـ int بيشيل الكسر ويخليها 19.",
        "فيه نوع مناسب وهو double."
       ]
      },
      {
       "why": "علامة <code>&amp;</code> قبل اسم المتغير بترجع عنوانه في الـ memory، زي <code>&amp;a[j]</code> في مثال الـ arrays.",
       "ow": [
        "علامة @ مش operator في <bdi dir=\"ltr\">C++</bdi> أصلًا، وممنوعة كمان في أسماء المتغيرات.",
        "علامة # بتبدأ سطر preprocessor زي include، ومالهاش علاقة بالعناوين.",
        null,
        "علامة % بتجيب باقي القسمة، مش العنوان."
       ]
      },
      {
       "why": "الـ prefix بينقص الأول وبعدين القيمة تتنسخ، فـ a بقت 19 و c خدت 19.",
       "ow": [
        null,
        "الرقم 20 هو القيمة القديمة، وده يحصل مع a--.",
        "الرقم 21 معناه زيادة، والعلامة هنا نقصان.",
        "الرقم 18 معناه نقصنا 2، والعلامة بتنقص 1 بس."
       ]
      },
      {
       "why": "الـ \\t هي الـ tab وبتحرك الـ cursor كام مسافة.",
       "ow": [
        "الـ \\r بترجع لأول نفس السطر ‡.",
        "الـ \\n بتنزل سطر جديد.",
        "الـ \\a بتطلع صوت بس ‡.",
        null
       ]
      },
      {
       "why": "العد بيبدأ من 0، فآخر index هو عدد العناصر ناقص واحد، يعني 9.",
       "ow": [
        "الـ index رقم 8 موجود، بس ده العنصر رقم 9 في الترتيب مش الأخير.",
        "الـ index رقم 5 موجود، بس ده العنصر رقم 6 في الترتيب مش الأخير.",
        null,
        "الـ index رقم 6 موجود، بس ده العنصر رقم 7 في الترتيب مش الأخير."
       ]
      },
      {
       "why": "لو عارفين عدد اللفات يبقى for هي الأنسب.",
       "ow": [
        "الـ while للحالات اللي العدد فيها مش معروف.",
        "الـ do while لما الجسم لازم يتنفذ مرة على الأقل.",
        null,
        "السؤال عن الأفضل، والمحاضرة حددت for بس."
       ]
      },
      {
       "why": "حجم الـ array كلها على حجم عنصر واحد يطلع عدد العناصر.",
       "ow": [
        "ده بيطلع الحجم بالـ bytes مش العدد.",
        null,
        "القسمة مقلوبة ونتيجتها 0.",
        "الضرب في 10 مالوش معنى هنا."
       ]
      },
      {
       "why": "الـ compound assignment بيجمع عملية مع التخزين، زي += .",
       "ow": [
        null,
        "ده تخزين عادي للقيمة 15 الموجبة.",
        "ده assignment عادي بينسخ b في a.",
        "دي مقارنة مش تخزين."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "باقي القسمة على 10 بيجيب آخر رقم، والقسمة على 10 بتشيله. بنكرر لحد ما الرقم يبقى 0. مع 125: بنجمع 5 وبعدين 2 وبعدين 1 والمجموع 8. لازم sum تبدأ بصفر، والمتغير يكون int عشان القسمة تشيل الكسر."
      },
      {
       "ans": "الاتنين arrays ماشيين مع بعض: نفس الـ index هو نفس الطالب. في الجزء الأول بنلف على الأسماء ولما نلاقي الاسم نطبع الدرجة بنفس الـ index. في الجزء التاني بنحفظ index أكبر درجة وبعدين نطبع الاسم اللي عنده، والناتج Ali."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الناتج <bdi dir=\"ltr\">02468</bdi> لازق في بعضه. كل عنصر فيه مجموع رقم الصف والعمود، والـ loop التانية بتطبع الـ diagonal بس، يعني i زائد i: صفر و 2 و 4 و 6 و 8. مفيش مسافة ولا endl فمتكتبهمش متفرقين."
      },
      {
       "ans": "دالتين بنفس الاسم area: واحدة بتاخد r للدايرة والتانية بتاخد b و h للمثلث. الـ compiler بيفرق بينهم من عدد الـ arguments. اكتب 0.5 مش <bdi dir=\"ltr\">1/2</bdi> عشان القسمة الصحيحة بتطلع 0."
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "ans": "بنلف 50 مرة: لو الرقم 0 أو أكبر بنجمعه ونعده، ولو سالب بنزود عداد السالب. المتوسط هو المجموع على عدد الموجب بس مش على 50. خلينا sum نوعها float عشان الكسر، واتأكدنا إن العدد مش صفر قبل القسمة."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الشرط 5 أصغر من 4 غلط، فالناتج 5 ناقص 10 يساوي <bdi dir=\"ltr\">-5</bdi>."
      },
      {
       "ans": "لما count تساوي 5 الـ continue بتنط الطباعة بس والـ loop بتكمل لحد 10."
      },
      {
       "ans": "السطر كله comment بسبب العلامة اللي في أوله، فمفيش حاجة هتتطبع."
      },
      {
       "ans": "الـ cin للإدخال فمش بتطبع حاجة، وكمان العلامة معكوسة فالسطر ده أصلًا compilation error."
      },
      {
       "ans": "الـ postfix بيطبع 9 وبعدين يزود x لـ 10، والـ prefix بينقصها لـ 9 ويطبعها. الرقمين لازقين في بعض من غير مسافة."
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "ans": "بنصفر 3 عدادات وبنقرا الحرف. طول ما هو مش Z بنشوف: S أو A أو C ونزود العداد بتاعه، وأي حرف تاني بنتجاهله ونقرا تاني. الحل المطبوع كاتب z صغيرة، وده غلط لأن <bdi dir=\"ltr\">C++</bdi> بتفرق بين الـ capital والـ small فالـ loop مش هتقف مع Z."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الشرط 9 أكبر من 10 غلط، فالناتج 9 ناقص 12 يساوي <bdi dir=\"ltr\">-3</bdi>."
      },
      {
       "ans": "لما count تساوي 5 الـ break بتخرج من الـ loop كلها قبل الطباعة، فآخر رقم اتطبع 4."
      },
      {
       "ans": "السطر كله comment بسبب العلامة اللي في أوله، فمفيش حاجة هتتطبع."
      },
      {
       "ans": "الـ cin للإدخال فمش بتطبع حاجة، وكمان العلامة معكوسة فالسطر ده أصلًا compilation error."
      },
      {
       "ans": "الـ postfix بيطبع 5 وبعدين يزود x لـ 6، والـ prefix بينقصها لـ 5 ويطبعها. الرقمين لازقين في بعض من غير مسافة."
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "why": "علامة // لسطر واحد بس، ولو كذا سطر بنستخدم علامة الـ block.",
       "ow": [
        "لو حطيت // مرة واحدة السطور اللي بعدها هتتنفذ عادي.",
        null
       ]
      },
      {
       "why": "المتغير قيمته بتتغير أثناء التشغيل، ومن هنا جه اسمه.",
       "ow": [
        "اللي قيمته ثابتة هو الـ constant مش الـ variable.",
        null
       ]
      },
      {
       "why": "الـ flowchart رسم للـ algorithm بأشكال ورموز وأسهم، ودي نفس فكرة الجملة.",
       "ow": [
        null,
        "اللي بيكتب الخطوات بكلام مش بأشكال هو الـ pseudocode، مش الـ flowchart."
       ]
      },
      {
       "why": "الـ memory بتتحجز وقت الـ declaration على حسب نوع البيانات والـ size المكتوب، مش عدد العناصر اللي اتملت. مثلًا <code>int c[10]</code> بتاخد 40 byte حتى لو فاضية. فيه إجابة مكتوبة لورقة <bdi dir=\"ltr\">2022/23</bdi> معلّماها صح، بس ده عكس المحاضرة.",
       "ow": [
        "أول نص في الجملة صح (نوع البيانات)، بس التاني غلط: المهم الـ size المعلن مش العناصر المليانة.",
        null
       ]
      },
      {
       "why": "نوع الـ bool مالوش غير قيمتين: true يعني 1 و false يعني 0.",
       "ow": [
        null,
        "مفيش قيمة تالتة للـ bool عشان الجملة تبقى غلط."
       ]
      },
      {
       "why": "في الـ pass by value بتتبعت نسخة من القيمة مش المتغير نفسه.",
       "ow": [
        "التعريف المكتوب ده بتاع الـ pass by reference.",
        null
       ]
      },
      {
       "why": "لغة <bdi dir=\"ltr\">C++</bdi> بتفرق بين الـ capital والـ small، يعني Sum غير sum.",
       "ow": [
        null,
        "لو كانت غلط كان Sum و sum بقوا متغير واحد، وده مش بيحصل."
       ]
      },
      {
       "why": "ينفع نفس الاسم لأكتر من function لو عدد أو نوع الـ parameters مختلف.",
       "ow": [
        null,
        "الجملة هي شرط المحاضرة بالظبط، فمش غلط."
       ]
      },
      {
       "why": "بنوصل لأي عنصر باسم الـ array وبعده رقمه بين الأقواس المربعة، والرقم ده اسمه subscript أو index.",
       "ow": [
        null,
        "الجملة سليمة، زي c[4] بالظبط: الاسم c والـ subscript هو 4."
       ]
      },
      {
       "why": "الاتنين ينفع يتعمل لهم initialization وقت التعريف، والـ ‎2D بنكتب قيم كل صف جوه أقواس.",
       "ow": [
        "النص التاني غلط: الـ ‎2D array كمان بتاخد قيمها في سطر الـ declaration.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "عبارة \"array element 6\" معناها إن الـ subscript هو 6 نفسه، وهو في الترتيب العنصر رقم 7 لأن العد بيبدأ من 0.",
       "ow": [
        "الرقم 5 بتاع \"العنصر السادس\" ودي عبارة مختلفة.",
        "الرقم 4 هو array element 4 مش 6.",
        null,
        "هو السابع في الترتيب بس الـ subscript بتاعه 6."
       ]
      },
      {
       "why": "أول اختيار بادئ بحرف وفيه حروف وأرقام و underscore بس، فماشي مع كل القواعد.",
       "ow": [
        null,
        "بادئ بعلامة $ وهي من الرموز الممنوعة في المحاضرة.",
        "بادئ برقم 7، والاسم لازم يبدأ بحرف أو underscore.",
        "برضه بادئ برقم 7، ووجود الـ underscore في النص مش بيصلحه."
       ]
      },
      {
       "why": "السطر الأول بياخد قيمة x ويزود عليها 1 ويخزنها تاني في x.",
       "ow": [
        null,
        "الشمال بتاع علامة = لازم يكون متغير، و 1+x تعبير مش متغير، فده compilation error.",
        "علامة := مش موجودة في <bdi dir=\"ltr\">C++</bdi> أصلًا.",
        "ده بيخزن القيمة 1 في x ويمسح القديمة، والصح علامة += مش العكس."
       ]
      },
      {
       "why": "علامة <code>&amp;</code> قبل اسم المتغير بترجع عنوانه في الـ memory، زي <code>&amp;a[j]</code> في مثال الـ arrays.",
       "ow": [
        "علامة @ مش operator في <bdi dir=\"ltr\">C++</bdi> أصلًا، وممنوعة كمان في أسماء المتغيرات.",
        "علامة # بتبدأ سطر preprocessor زي include، ومالهاش علاقة بالعناوين.",
        null,
        "علامة % بتجيب باقي القسمة، مش العنوان."
       ]
      },
      {
       "why": "الـ prefix بينقص الأول وبعدين القيمة تتنسخ، فـ a بقت 14 و c خدت 14.",
       "ow": [
        "الرقم 6 مالوش علاقة بـ 15 ناقص واحد.",
        "الرقم 7 نص الـ 15 تقريبًا، ومفيش قسمة هنا.",
        "الرقم 8 مش ناتج إنقاص 15 مرة واحدة.",
        null
       ]
      },
      {
       "why": "الـ \\n معناها سطر جديد، وأي كلام بعدها بينزل على السطر اللي تحته.",
       "ow": [
        "الـ \\r بترجع الـ cursor لأول نفس السطر من غير ما تنزل سطر جديد ‡.",
        null,
        "الـ \\a بتطلع صوت تنبيه بس، مش بتنزل سطر ‡.",
        "فيه إجابة صح فعلًا وهي \\n، فمينفعش نقول ولا واحدة."
       ]
      },
      {
       "why": "العد بيبدأ من 0، فآخر index هو عدد العناصر ناقص واحد، يعني 9.",
       "ow": [
        "الـ index رقم 8 موجود، بس ده العنصر رقم 9 في الترتيب مش الأخير.",
        "الرقم 10 هو عدد العناصر نفسه، والـ index ده بره الـ array.",
        null,
        "الرقم 99 بره الـ array خالص، آخر index مسموح هو 9."
       ]
      },
      {
       "why": "اسم الـ array لوحده هو عنوان أول عنصر فيها.",
       "ow": [
        "التعبير array[0] هو قيمة أول عنصر مش عنوانه.",
        "الأقواس المدورة معناها استدعاء function، وده غلط مع الـ array.",
        "التعبير array[1] قيمة تاني عنصر، لا عنوان ولا أول عنصر.",
        null
       ]
      },
      {
       "why": "التنفيذ دايمًا بيبدأ من main.",
       "ow": [
        "الـ user-defined function مش بتشتغل غير لما main تناديها.",
        "الـ void نوع return بس، والدالة دي برضه مستنية حد يناديها.",
        null,
        "الإجابة موجودة وهي main."
       ]
      },
      {
       "why": "الـ void معناها إن الدالة مش بترجع قيمة.",
       "ow": [
        null,
        "الدالة ممكن ترجع int زي square.",
        "الدالة ممكن ترجع char عادي.",
        "الدالة ممكن ترجع float زي Product."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "محتاجين array للأسماء و array للدرجات بنفس الـ index. بنقرا ونجمع ونتأكد إن الدرجة من 0 لـ 50، وبعدين المتوسط هو المجموع على 10. بعدها نجيب أعلى درجة، وفي الآخر loop تطبع كل اسم درجته تساوي الأعلى، لأن ممكن أكتر من طالب."
      },
      {
       "ans": "الفكرة إن الدالتين اسمهم واحد (area)، بس واحدة بتاخد رقم واحد (نصف القطر) والتانية بتاخد رقمين (الطول والعرض). الـ compiler بيختار الدالة من عدد الـ arguments. لازم تكتب الاتنين بنفس الاسم وإلا مش هتبقى overloading."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "عناصر الـ diagonal هي اللي رقم الصف فيها يساوي رقم العمود. بنقرا الـ 25 رقم بـ loop جوه loop، وبعدين نجمع لما i تساوي j. خلي بالك المقارنة بعلامتين == مش واحدة."
      },
      {
       "ans": "أول سطر 7 لأن الاتنين int. تاني سطر 195 لأن الحروف بين single quotes هي char وبتتحول لأرقام الـ ASCII، يعني 97 زائد 98. تالت سطر ab لأن الـ double quotes معناها string وعلامة + بتلزق النصوص في بعض. ده overloading: الـ compiler بيختار حسب نوع الـ arguments."
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "ans": "الـ flowchart: Start وبعدها إدخال الرقم وبعدها 7 معينات ورا بعض، كل واحد لو Yes يطبع اسم اليوم ولو No يروح للي بعده، وآخر No يطبع رسالة الخطأ، وكله يتجمع على End. في الكود ركز إن اليوم رقم 1 هو Sunday زي السؤال، والحل المطبوع بدأ بـ Monday بالغلط. ومتنساش break."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الشرط 10 أكبر من 10 غلط، فبياخد القيمة التانية والناتج <bdi dir=\"ltr\">-2</bdi>."
      },
      {
       "ans": "سبعة زائد سبعة يساوي 14، ومفيش quotes فبيطبع الناتج مش الحروف."
      },
      {
       "ans": "السطر كله comment بسبب العلامة اللي في أوله، فمفيش حاجة هتتطبع."
      },
      {
       "ans": "الـ \\t هنا معناها tab وبتاكل حرف الـ t، فبيطلع one وبعدها wo وبعدها hree وبينهم مسافات tab."
      },
      {
       "ans": "الـ postfix بيطبع 7 وبعدين يزود x لـ 8، والـ prefix بينقصها لـ 7 ويطبعها. الرقمين لازقين في بعض من غير مسافة."
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "ans": "نفس فكرة الـ switch: كل رقم ليه case ومعاه break، والـ default لأي رقم تاني. في الـ flowchart أربع معينات ورا بعض، كل Yes يطبع اسم المادة، وآخر No يطبع إن الرقم غلط."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الشرط 11 أكبر من 11 غلط، فالناتج 11 ناقص 12 يساوي <bdi dir=\"ltr\">-1</bdi>."
      },
      {
       "ans": "تلاتة في تلاتة يساوي 9."
      },
      {
       "ans": "السطر كله comment بسبب العلامة اللي في أوله، فمفيش حاجة هتتطبع."
      },
      {
       "ans": "الـ \\t هنا معناها tab وبتاكل حرف الـ t، فبيطلع one وبعدها wo وبعدها hree وبينهم مسافات tab."
      },
      {
       "ans": "الـ postfix بيطبع 10 وبعدين يزود x لـ 11، والـ prefix بينقصها لـ 10 ويطبعها. الرقمين لازقين في بعض من غير مسافة."
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "why": "الـ while بتشوف الشرط الأول، فممكن متتنفذش ولا مرة.",
       "ow": [
        "الوصف ده بتاع do while اللي الشرط فيها في الآخر.",
        null
       ]
      },
      {
       "why": "الدوال الرياضية محتاجة cmath، لكن iomanip لتنسيق الـ output زي setw و setprecision.",
       "ow": [
        "الـ header غلط: مفيش أي دالة رياضية جوه iomanip.",
        null
       ]
      },
      {
       "why": "أي برنامج <bdi dir=\"ltr\">C++</bdi> لازم فيه main لأن التنفيذ بيبدأ منها.",
       "ow": [
        null,
        "من غير main النظام مش هيلاقي مكان يبدأ منه."
       ]
      },
      {
       "why": "الـ memory بتتحجز وقت الـ declaration على حسب نوع البيانات والـ size المكتوب، مش عدد العناصر اللي اتملت. مثلًا <code>int c[10]</code> بتاخد 40 byte حتى لو فاضية. فيه إجابة مكتوبة لورقة <bdi dir=\"ltr\">2022/23</bdi> معلّماها صح، بس ده عكس المحاضرة.",
       "ow": [
        "أول نص في الجملة صح (نوع البيانات)، بس التاني غلط: المهم الـ size المعلن مش العناصر المليانة.",
        null
       ]
      },
      {
       "why": "كل نوع ليه حجم مختلف، مثلًا char بياخد 1 byte و int بياخد 4 و double بياخد 8 ‡.",
       "ow": [
        "لو الحجم واحد مكانش double هيبقى أدق من float.",
        null
       ]
      },
      {
       "why": "الاسم لازم يبدأ بحرف أو underscore، دي قاعدة في المحاضرة.",
       "ow": [
        null,
        "البديل إنه يبدأ برقم أو رمز، والاتنين ممنوعين."
       ]
      },
      {
       "why": "لغة <bdi dir=\"ltr\">C++</bdi> بتفرق بين الـ capital والـ small، يعني Sum غير sum.",
       "ow": [
        null,
        "لو كانت غلط كان Sum و sum بقوا متغير واحد، وده مش بيحصل."
       ]
      },
      {
       "why": "الجملة دي منقولة بالنص من المحاضرة عن الـ function overloading.",
       "ow": [
        null,
        "مفيش غلط في الجملة: نفس الاسم مسموح طول ما الـ parameters مختلفة."
       ]
      },
      {
       "why": "النسخة بتتعمل في الـ pass by value، لكن في الـ reference المتغير نفسه بيتبعت.",
       "ow": [
        "التعريفين متبدلين في الجملة دي.",
        null
       ]
      },
      {
       "why": "العلامة دي بتيجي مع cin للإدخال، والإخراج بالعلامة التانية مع cout.",
       "ow": [
        "اتجاه السهم بيوضح: مع cin البيانات داخلة على المتغير.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "عبارة \"array element 5\" معناها إن الـ subscript هو 5 نفسه، وهو في الترتيب العنصر رقم 6 لأن العد بيبدأ من 0.",
       "ow": [
        null,
        "الرقم 4 بتاع \"العنصر الخامس\" ودي عبارة تانية.",
        "هو السادس في الترتيب بس الـ subscript بتاعه 5.",
        "الإجابة الصح موجودة وهي 5."
       ]
      },
      {
       "why": "الأقواس دايمًا بتتنفذ الأول.",
       "ow": [
        null,
        "الـ assignment آخر حاجة بتتنفذ.",
        "الضرب بييجي بعد الأقواس.",
        "الزيادة قبل الضرب والجمع، بس الأقواس قبلها."
       ]
      },
      {
       "why": "أيوه ينفع، نفس الاسم مع parameters مختلفة.",
       "ow": [
        null,
        "المحاضرة عملت overloading لـ square و operate واشتغلوا.",
        "الـ error بيظهر بس لو نفس الـ signature اتكررت.",
        "الاختيار بيحصل وقت الـ compile فمفيش runtime error."
       ]
      },
      {
       "why": "علامة <code>&amp;</code> قبل اسم المتغير بترجع عنوانه في الـ memory، زي <code>&amp;a[j]</code> في مثال الـ arrays.",
       "ow": [
        "علامة @ مش operator في <bdi dir=\"ltr\">C++</bdi> أصلًا، وممنوعة كمان في أسماء المتغيرات.",
        "علامة # بتبدأ سطر preprocessor زي include، ومالهاش علاقة بالعناوين.",
        null,
        "علامة % بتجيب باقي القسمة، مش العنوان."
       ]
      },
      {
       "why": "الـ prefix بينقص الأول وبعدين القيمة تتنسخ، فـ a بقت 11 و c خدت 11.",
       "ow": [
        "الرقم 13 يطلع مع ++a.",
        null,
        "الرقم 12 القيمة القديمة، وده مع a--.",
        "الرقم 10 معناه نقصنا 2."
       ]
      },
      {
       "why": "الترتيب: البداية وبعدها الشرط وبعده الزيادة، وبينهم semicolon.",
       "ow": [
        null,
        "الترتيب غلط، البداية لازم تكون الأول.",
        "مستخدم comma بدل semicolon وقوس القفل ناقص.",
        "الاختيار الأول صح بالظبط."
       ]
      },
      {
       "why": "العد بيبدأ من 0، فآخر index هو عدد العناصر ناقص واحد، يعني 4.",
       "ow": [
        "الـ index رقم 3 موجود، بس ده العنصر رقم 4 في الترتيب مش الأخير.",
        "الرقم 5 هو عدد العناصر نفسه، والـ index ده بره الـ array.",
        null,
        "الرقم 88 بره الـ array خالص، آخر index مسموح هو 4."
       ]
      },
      {
       "why": "لغة <bdi dir=\"ltr\">C++</bdi> فيها طريقتين للـ comment: سطر واحد وكذا سطر، فالإجابة اللي بتجمع الاتنين هي الصح.",
       "ow": [
        "الطريقة دي صح بس لوحدها ناقصة، لأن فيه طريقة السطر الواحد كمان.",
        "ده خلط بين الطريقتين، وعلامة القفل مالهاش لازمة مع السطر الواحد.",
        "الطريقة دي صح بس لوحدها ناقصة، لأن فيه طريقة الـ block كمان.",
        null
       ]
      },
      {
       "why": "الصح cout حروفها small وبعدها علامتين الإخراج والكلام بين double quotes وفي الآخر semicolon.",
       "ow": [
        "كلمة Out مش موجودة في <bdi dir=\"ltr\">C++</bdi>، وكمان علامة قفل النص ناقصة.",
        null,
        "كلمة Cout بحرف capital مش معروفة، والنص من غير quotes.",
        "فيه جملة صح كاملة وهي الاختيار التاني."
       ]
      },
      {
       "why": "اسم الـ array لوحده هو عنوان أول عنصر فيها.",
       "ow": [
        "التعبير array[0] هو قيمة أول عنصر مش عنوانه.",
        "الأقواس المدورة معناها استدعاء function، وده غلط مع الـ array.",
        "التعبير array[1] قيمة تاني عنصر، لا عنوان ولا أول عنصر.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الدرجة الصح من 0 لـ 100. طول ما الدرجة غلط بنزود العداد ونطلبها تاني، وبعد ما تبقى صح نقارن: أكبر من 50 يبقى Passed وإلا Failed. الـ 50 نفسها Failed لأن السؤال قال أكبر من. في الشرط استخدم علامة OR مش AND."
      },
      {
       "ans": "الفكرة إن الدالتين اسمهم واحد (area)، بس واحدة بتاخد رقم واحد (نصف القطر) والتانية بتاخد رقمين (الطول والعرض). الـ compiler بيختار الدالة من عدد الـ arguments. لازم تكتب الاتنين بنفس الاسم وإلا مش هتبقى overloading."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "بنخزن 365 قيمة، بس بندور على الأكبر في أول 20 يوم بس، يعني من index رقم 0 لحد 19. خلي max تبدأ بأول عنصر مش بصفر، لأن ممكن كل الدرجات تكون تحت الصفر."
      },
      {
       "ans": "مجموع العناصر السبعة 27. بس فيه مشكلة في الكود: الـ array فيها 7 عناصر يعني آخر index هو 6، والـ loop بتوصل لـ 7 فبتقرا قيمة عشوائية من بره الـ array. اكتب 27 ووضح إن الشرط المفروض يكون <bdi dir=\"ltr\">n &lt; 7</bdi>، كده غطيت الاحتمالين."
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "why": "الشرط في الآخر، فالجسم بيتنفذ مرة على الأقل.",
       "ow": [
        null,
        "أول مرة بتحصل قبل ما الشرط يتشاف أصلًا."
       ]
      },
      {
       "why": "الدوال الرياضية محتاجة cmath، لكن iomanip لتنسيق الـ output زي setw و setprecision.",
       "ow": [
        "الـ header غلط: مفيش أي دالة رياضية جوه iomanip.",
        null
       ]
      },
      {
       "why": "الـ flowchart رسم للـ algorithm بأشكال ورموز وأسهم، ودي نفس فكرة الجملة.",
       "ow": [
        null,
        "اللي بيكتب الخطوات بكلام مش بأشكال هو الـ pseudocode، مش الـ flowchart."
       ]
      },
      {
       "why": "الـ memory بتتحجز وقت الـ declaration على حسب نوع البيانات والـ size المكتوب، مش عدد العناصر اللي اتملت. مثلًا <code>int c[10]</code> بتاخد 40 byte حتى لو فاضية. فيه إجابة مكتوبة لورقة <bdi dir=\"ltr\">2022/23</bdi> معلّماها صح، بس ده عكس المحاضرة.",
       "ow": [
        "أول نص في الجملة صح (نوع البيانات)، بس التاني غلط: المهم الـ size المعلن مش العناصر المليانة.",
        null
       ]
      },
      {
       "why": "نوع الـ bool مالوش غير قيمتين: true يعني 1 و false يعني 0.",
       "ow": [
        null,
        "مفيش قيمة تالتة للـ bool عشان الجملة تبقى غلط."
       ]
      },
      {
       "why": "المحاضرة سمت الـ comment بالنص \"Non executable statement\"، والمذكرة كاتبة comment statements، فإجابتنا True. <b>لكن الإجابة المكتوبة للورقة دي بتقول False</b>، ودي كمان قاعدة اللغة الدقيقة ‡. اسأل الدكاترة بيعتمدوا أنهي واحدة.",
       "ow": [
        null,
        "الإجابة المكتوبة اختارت دي، وبقواعد اللغة الدقيقة الـ comment مش statement ‡. بس السلايد والمذكرة الاتنين مسمينه statement."
       ]
      },
      {
       "why": "لغة <bdi dir=\"ltr\">C++</bdi> بتفرق بين الـ capital والـ small، يعني Sum غير sum.",
       "ow": [
        null,
        "لو كانت غلط كان Sum و sum بقوا متغير واحد، وده مش بيحصل."
       ]
      },
      {
       "why": "الجملة دي منقولة بالنص من المحاضرة عن الـ function overloading.",
       "ow": [
        null,
        "مفيش غلط في الجملة: نفس الاسم مسموح طول ما الـ parameters مختلفة."
       ]
      },
      {
       "why": "بنوصل لأي عنصر باسم الـ array وبعده رقمه بين الأقواس المربعة، والرقم ده اسمه subscript أو index.",
       "ow": [
        null,
        "الجملة سليمة، زي c[4] بالظبط: الاسم c والـ subscript هو 4."
       ]
      },
      {
       "why": "الاتنين ينفع يتعمل لهم initialization وقت التعريف، والـ ‎2D بنكتب قيم كل صف جوه أقواس.",
       "ow": [
        "النص التاني غلط: الـ ‎2D array كمان بتاخد قيمها في سطر الـ declaration.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "عبارة \"array element 5\" معناها إن الـ subscript هو 5 نفسه، وهو في الترتيب العنصر رقم 6 لأن العد بيبدأ من 0.",
       "ow": [
        null,
        "الرقم 4 بتاع \"العنصر الخامس\" ودي عبارة تانية.",
        "هو السادس في الترتيب بس الـ subscript بتاعه 5.",
        "الإجابة الصح موجودة وهي 5."
       ]
      },
      {
       "why": "أول اختيار بادئ بحرف وفيه حروف وأرقام و underscore بس، فماشي مع كل القواعد.",
       "ow": [
        null,
        "بادئ بعلامة $ وهي من الرموز الممنوعة في المحاضرة.",
        "بادئ برقم 7، والاسم لازم يبدأ بحرف أو underscore.",
        "برضه بادئ برقم 7، ووجود الـ underscore في النص مش بيصلحه."
       ]
      },
      {
       "why": "السطر الأول بياخد قيمة x ويزود عليها 1 ويخزنها تاني في x.",
       "ow": [
        null,
        "الشمال بتاع علامة = لازم يكون متغير، و 1+x تعبير مش متغير، فده compilation error.",
        "علامة := مش موجودة في <bdi dir=\"ltr\">C++</bdi> أصلًا.",
        "ده بيخزن القيمة 1 في x ويمسح القديمة، والصح علامة += مش العكس."
       ]
      },
      {
       "why": "علامة <code>&amp;</code> قبل اسم المتغير بترجع عنوانه في الـ memory، زي <code>&amp;a[j]</code> في مثال الـ arrays.",
       "ow": [
        "علامة @ مش operator في <bdi dir=\"ltr\">C++</bdi> أصلًا، وممنوعة كمان في أسماء المتغيرات.",
        "علامة # بتبدأ سطر preprocessor زي include، ومالهاش علاقة بالعناوين.",
        null,
        "علامة % بتجيب باقي القسمة، مش العنوان."
       ]
      },
      {
       "why": "الـ prefix بينقص الأول وبعدين القيمة تتنسخ، فـ a بقت 9 و c خدت 9.",
       "ow": [
        "الرقم 6 محتاج 4 مرات نقصان.",
        "الرقم 7 محتاج 3 مرات نقصان.",
        "الرقم 8 معناه نقصنا 2، والعلامة بتنقص 1.",
        null
       ]
      },
      {
       "why": "الـ \\n معناها سطر جديد، وأي كلام بعدها بينزل على السطر اللي تحته.",
       "ow": [
        "الـ \\r بترجع الـ cursor لأول نفس السطر من غير ما تنزل سطر جديد ‡.",
        null,
        "الـ \\a بتطلع صوت تنبيه بس، مش بتنزل سطر ‡.",
        "فيه إجابة صح فعلًا وهي \\n، فمينفعش نقول ولا واحدة."
       ]
      },
      {
       "why": "العد بيبدأ من 0، فآخر index هو عدد العناصر ناقص واحد، يعني 4.",
       "ow": [
        "الـ index رقم 3 موجود، بس ده العنصر رقم 4 في الترتيب مش الأخير.",
        "الرقم 5 هو عدد العناصر نفسه، والـ index ده بره الـ array.",
        null,
        "الرقم 88 بره الـ array خالص، آخر index مسموح هو 4."
       ]
      },
      {
       "why": "الرقم ده اسمه subscript واسمه كمان index، فالاختيارين A و C صح مع بعض.",
       "ow": [
        "صح بس ناقص، لأن نفس الرقم اسمه index كمان.",
        "الـ members هي القيم المتخزنة نفسها، مش أرقام أماكنها.",
        "صح بس ناقص، لأن نفس الرقم اسمه subscript كمان.",
        null
       ]
      },
      {
       "why": "الصح cout حروفها small وبعدها علامتين الإخراج والكلام بين double quotes وفي الآخر semicolon.",
       "ow": [
        "كلمة Out مش موجودة في <bdi dir=\"ltr\">C++</bdi>، وكمان علامة قفل النص ناقصة.",
        null,
        "كلمة Cout بحرف capital مش معروفة، والنص من غير quotes.",
        "فيه جملة صح كاملة وهي الاختيار التاني."
       ]
      },
      {
       "why": "كل عناصر الـ array من نفس النوع.",
       "ow": [
        null,
        "الـ array ممكن تكون أي نوع مش char بس.",
        "مينفعش نوعين في array واحدة.",
        "فيه اختيارات غلط، فمينفعش كلهم."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "العدد مش معروف فبنستخدم while، والرقم 999 هو اللي بيوقف. بنقرا مرة قبل الـ loop ومرة في آخرها، عشان لو دخل 999 نقف على طول ومنطبعهاش مع إنها أكبر من 100. الإجابة المكتوبة نفس البرنامج بالظبط."
      },
      {
       "ans": "الدالة بتطبع بس ومش بترجع قيمة، فنوعها void. الرقم زوجي لو باقي قسمته على 2 يساوي 0. متنساش: الـ prototype فوق، والاستدعاء جوه main، والتعريف تحت، وبنفس الاسم بالحرف. الإجابة المكتوبة نفس الفكرة، بس كاتبة <code>void main</code> وعلامة المساواة بينها مسافة، والاتنين غلط في الـ compile."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "محتاجين array أسماء و array مرتبات بنفس الـ index. الرقمين 1000 و 40000 معناهم إننا نرفض أي مرتب بره المدى ونطلبه تاني. بعدها نجيب أكبر مرتب، وفي loop تانية نطبع كل اسم مرتبه يساوي الأكبر. الإجابة المكتوبة مش بترفض المرتب الغلط، وبادئة الأكبر من سالب 1 وده شغال. بس الكود زي ما هو مش بيعمل compile: الـ i مش متعرفة، وفيه حروف كبيرة غلط."
      },
      {
       "ans": "الأخطاء: (1) العداد بادئ بـ 50 والصح 0. (2) سطر الجمع مقلوب، لازم total تكون على الشمال. (3) بيزود number بدل العداد. (4) الشرط معكوس، والصح إن العداد أصغر من 50. (5) المتوسط هو المجموع على العدد مش جمعهم. وكمان كلمة Do لازم تكون small، ودي غلطة سادسة غالبًا مطبعية فاكتبها كملحوظة زيادة. الإجابة المكتوبة أول تلات تصليحات فيها زينا، بس آخر اتنين غلط: شرطها بيقرا 51 رقم، والمتوسط مقسوم على آخر رقم دخل مش على العدد. خليك على إجابتنا."
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "ans": "بنقرا 3 مرتبات ونحسب المتوسط، والأقواس حوالين الجمع ضرورية قبل القسمة. بعدين if و else if و else. لما نوصل للشرط التاني إحنا عارفين إن المتوسط مش أكبر من 10000، فكفاية نقارن بـ 2000. خلي avg نوعها float عشان الكسر ميضيعش."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الشرط 16 أصغر من 10 غلط، فالناتج 16 ناقص 12 يساوي 4."
      },
      {
       "ans": "الناتج 40 وبعده علامة = بمسافتين وبعدها 40. الـ quotes بتطبع اللي جواها زي ما هو."
      },
      {
       "ans": "اللي جوه الـ quotes بيتطبع زي ما هو، والـ \\t مسافة tab، واللي بره بيتحسب ويطلع 14."
      },
      {
       "ans": "النص اللي بين الـ quotes بيتطبع وبعده قيمة المتغير y."
      },
      {
       "ans": "أول واحدة بتطبع 10 وتزود، والتانية بتنقص وتطبع 10. على الشاشة الرقمين لازقين من غير مسافة."
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "why": "الدوال الرياضية محتاجة cmath، لكن iomanip لتنسيق الـ output زي setw و setprecision.",
       "ow": [
        "الـ header غلط: مفيش أي دالة رياضية جوه iomanip.",
        null
       ]
      },
      {
       "why": "الكلام اللي بعد // هو comment والـ compiler بيتجاهله.",
       "ow": [
        "أي أمر بعد العلامة دي على نفس السطر مش هيتنفذ.",
        null
       ]
      },
      {
       "why": "الاسم لازم يبدأ بحرف أو underscore، دي قاعدة في المحاضرة.",
       "ow": [
        null,
        "البديل إنه يبدأ برقم أو رمز، والاتنين ممنوعين."
       ]
      },
      {
       "why": "الـ indirect recursion يعني دالة A تنادي B و B ترجع تنادي A. الموضوع ده مش في المحاضرات الحالية ‡.",
       "ow": [
        null,
        "لو الدالة نادت نفسها على طول كانت هتبقى direct، لكن هنا فيه دالة في النص ‡."
       ]
      },
      {
       "why": "نوع الـ bool مالوش غير قيمتين: true يعني 1 و false يعني 0.",
       "ow": [
        null,
        "مفيش قيمة تالتة للـ bool عشان الجملة تبقى غلط."
       ]
      },
      {
       "why": "كل نوع ليه حجم مختلف، مثلًا char بياخد 1 byte و int بياخد 4 و double بياخد 8 ‡.",
       "ow": [
        "لو الحجم واحد مكانش double هيبقى أدق من float.",
        null
       ]
      },
      {
       "why": "الجمع والطرح ليهم نفس الأولوية، واللي على الشمال بيتنفذ الأول.",
       "ow": [
        "في <bdi dir=\"ltr\">10 - 4 + 3</bdi> الطرح بيتنفذ الأول والناتج 9.",
        null
       ]
      },
      {
       "why": "الجملة دي منقولة بالنص من المحاضرة عن الـ function overloading.",
       "ow": [
        null,
        "مفيش غلط في الجملة: نفس الاسم مسموح طول ما الـ parameters مختلفة."
       ]
      },
      {
       "why": "أول عنصر رقمه 0 واسمه كمان zeroth element.",
       "ow": [
        null,
        "دي جملة المحاضرة، والرقم 1 بتاع العنصر التاني."
       ]
      },
      {
       "why": "الـ subscript بتاعه 5 مش 6، وهو فعلًا العنصر السادس وبيتكتب <bdi dir=\"ltr\">c[5]</bdi>.",
       "ow": [
        "الجزء الصح بس إنه السادس، لكن الرقم 6 بتاع العنصر السابع.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "لغة <bdi dir=\"ltr\">C++</bdi> فيها طريقتين للـ comment: سطر واحد وكذا سطر، فالإجابة اللي بتجمع الاتنين هي الصح.",
       "ow": [
        "الطريقة دي صح بس لوحدها ناقصة، لأن فيه طريقة السطر الواحد كمان.",
        "ده خلط بين الطريقتين، وعلامة القفل مالهاش لازمة مع السطر الواحد.",
        "الطريقة دي صح بس لوحدها ناقصة، لأن فيه طريقة الـ block كمان.",
        null
       ]
      },
      {
       "why": "أول اختيار بادئ بحرف وفيه حروف وأرقام و underscore بس، فماشي مع كل القواعد.",
       "ow": [
        null,
        "بادئ بعلامة $ وهي من الرموز الممنوعة في المحاضرة.",
        "بادئ برقم 7، والاسم لازم يبدأ بحرف أو underscore.",
        "برضه بادئ برقم 7، ووجود الـ underscore في النص مش بيصلحه."
       ]
      },
      {
       "why": "الترتيب: النوع والاسم والـ size بين أقواس مربعة.",
       "ow": [
        "مفيش نوع بيانات، والـ size بين أقواس غلط.",
        "أول كلمة لازم تكون نوع بيانات زي int.",
        "ده متغير واحد اسمه array مش array حقيقية.",
        null
       ]
      },
      {
       "why": "علامة <code>&amp;</code> قبل اسم المتغير بترجع عنوانه في الـ memory، زي <code>&amp;a[j]</code> في مثال الـ arrays.",
       "ow": [
        "علامة @ مش operator في <bdi dir=\"ltr\">C++</bdi> أصلًا، وممنوعة كمان في أسماء المتغيرات.",
        "علامة # بتبدأ سطر preprocessor زي include، ومالهاش علاقة بالعناوين.",
        null,
        "علامة % بتجيب باقي القسمة، مش العنوان."
       ]
      },
      {
       "why": "الـ postfix بينسخ القيمة الأول فـ c تاخد 7، وبعدين a تبقى 8.",
       "ow": [
        "الرقم 6 معناه نقصان، والعلامة هنا زيادة.",
        null,
        "الرقم 8 هو قيمة a بعد الزيادة مش c.",
        "الرقم 9 معناه زودنا 2."
       ]
      },
      {
       "why": "الـ array مجموعة عناصر من نفس النوع.",
       "ow": [
        null,
        "العناصر مش مختلفة في النوع، وممكن القيم تتكرر كمان.",
        "الـ array ليها نوع واحد بس.",
        "الاختيار الأول هو التعريف الصح."
       ]
      },
      {
       "why": "العد بيبدأ من 0، فآخر index هو عدد العناصر ناقص واحد، يعني 4.",
       "ow": [
        "الـ index رقم 3 موجود، بس ده العنصر رقم 4 في الترتيب مش الأخير.",
        "الرقم 5 هو عدد العناصر نفسه، والـ index ده بره الـ array.",
        null,
        "الرقم 88 بره الـ array خالص، آخر index مسموح هو 4."
       ]
      },
      {
       "why": "الرقم ده اسمه subscript واسمه كمان index، فالاختيارين A و C صح مع بعض.",
       "ow": [
        "صح بس ناقص، لأن نفس الرقم اسمه index كمان.",
        "الـ members هي القيم المتخزنة نفسها، مش أرقام أماكنها.",
        "صح بس ناقص، لأن نفس الرقم اسمه subscript كمان.",
        null
       ]
      },
      {
       "why": "علامات AND و OR بتربط بين الشروط، واسمها logical operators.",
       "ow": [
        null,
        "الـ equality بتقارن قيمتين زي == .",
        "الـ class member بتوصل لأجزاء الـ object.",
        "الـ comma بتفصل بين تعبيرات زي في الـ for."
       ]
      },
      {
       "why": "علامة ++ بتزود المتغير بواحد.",
       "ow": [
        null,
        "دي مش علامة موجودة في <bdi dir=\"ltr\">C++</bdi>.",
        "دي كمان مش علامة موجودة.",
        "علامة الناقص للطرح مش للزيادة."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "كلمة inclusive معناها إن <bdi dir=\"ltr\">-25</bdi> و 100 مقبولين. طول ما القيمة بره المدى بنطلبها تاني. الأكبر بيبدأ من أول عنصر. ورقم اليوم هو الـ index زائد 1 لأن العد بيبدأ من 0."
      },
      {
       "ans": "الدالة بتطبع بس ومش بترجع قيمة، فنوعها void. الرقم زوجي لو باقي قسمته على 2 يساوي 0. متنساش: الـ prototype فوق، والاستدعاء جوه main، والتعريف تحت، وبنفس الاسم بالحرف."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الـ array فيها 9 عناصر، 3 في 3. الـ loop الخارجية للصفوف والداخلية للأعمدة، وكل عنصر قيمته مجموع رقم الصف ورقم العمود. في الطباعة الـ endl لازم يكون بعد الـ loop الداخلية مش جواها، عشان كل صف يبقى في سطر."
      },
      {
       "ans": "الأخطاء: (1) الـ semicolon ناقصة بعد std. (2) القيم 6 والـ size مكتوب 5، فبنخليه 6 ونعدل الشرط والقسمة معاه. (3) العداد بينقص بدل ما يزيد. (4) المتغير n مش متعرف، والصح عنصر الـ array. (5) قوس قفل الـ for ناقص. الناتج بعد التصليح: المجموع 92 والمتوسط 15.3333."
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "why": "الـ cin والـ cout موجودين في iostream فلازم نعمله include.",
       "ow": [
        null,
        "الـ headers التانية ليها شغل مختلف، زي cmath للرياضة."
       ]
      },
      {
       "why": "الـ if ممكن تيجي لوحدها، والـ else اختيارية.",
       "ow": [
        "مثال passed في المحاضرة فيه if بس من غير else.",
        null
       ]
      },
      {
       "why": "ينفع، زي draw_line في المحاضرة: لا بتاخد ولا بترجع حاجة.",
       "ow": [
        null,
        "الـ parameters اختيارية والـ return ممكن يكون void."
       ]
      },
      {
       "why": "الـ void معناها إن الدالة مش بترجع قيمة.",
       "ow": [
        null,
        "لو كتبت return وبعدها قيمة جوه void هيطلع error."
       ]
      },
      {
       "why": "الـ while بتشوف الشرط الأول، فممكن الجسم ميتنفذش خالص.",
       "ow": [
        "اللي بيتنفذ مرة على الأقل هو do while.",
        null
       ]
      },
      {
       "why": "مينفعش تعرف function جوه function، لكن ينفع تناديها جواها ‡.",
       "ow": [
        "المسموح هو الاستدعاء جوه الدالة، لكن التعريف نفسه لازم يكون بره ‡.",
        null
       ]
      },
      {
       "why": "في الـ call by value بنشتغل على نسخة، فالمتغير الأصلي مش بيتأثر.",
       "ow": [
        "التغيير في الأصل بيحصل مع الـ reference بس.",
        null
       ]
      },
      {
       "why": "الاختيار شغل if و switch، لكن الـ loops للتكرار.",
       "ow": [
        "الوصف ده بتاع الـ selection مش الـ loops.",
        null
       ]
      },
      {
       "why": "الـ array عناصرها كلها من نفس النوع.",
       "ow": [
        "الغلط في آخر الجملة بس: النوع واحد مش مختلف.",
        null
       ]
      },
      {
       "why": "عبارة array element 4 معناها <bdi dir=\"ltr\">a[4]</bdi> وهو العنصر الخامس.",
       "ow": [
        "الوصف ده بتاع \"العنصر الرابع\" اللي رقمه 3، مش array element 4.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "مفيش نوع اسمه real في <bdi dir=\"ltr\">C++</bdi>، والأرقام اللي بكسر نوعها float أو double.",
       "ow": [
        "الاختيار ده مش باين في الصورة، بس الإجابة مش محتاجاه.",
        null,
        "النوع int موجود للأرقام الصحيحة.",
        "النوع double موجود للأرقام اللي بكسر."
       ]
      },
      {
       "why": "علامة AND هي <code>&amp;&amp;</code> وبتبقى true لو الشرطين صح.",
       "ow": [
        "علامة واحدة منها معناها العنوان.",
        "دي علامة OR.",
        null,
        "دي علامة الجمع."
       ]
      },
      {
       "why": "كل statement في <bdi dir=\"ltr\">C++</bdi> بتنتهي بـ semicolon.",
       "ow": [
        null,
        "النقطة بتيجي جوه الأرقام العشرية.",
        "الـ comma بتفصل بين المتغيرات.",
        "الـ slash علامة القسمة."
       ]
      },
      {
       "why": "النوعين float و double بتوع الأرقام اللي بكسر، يعني floating point.",
       "ow": [
        "الـ void معناها مفيش قيمة.",
        null,
        "مفيش نوع أساسي اسمه fixed ‡.",
        "الـ integral للأرقام الصحيحة زي int."
       ]
      },
      {
       "why": "الـ prefix بيزود الأول فـ a بقت 7 و c خدت 7.",
       "ow": [
        "الرقم 6 يطلع مع a++.",
        null,
        "الرقم 8 معناه زودنا 2.",
        "الرقم 9 معناه زودنا 3."
       ]
      },
      {
       "why": "الـ semicolon قفلت الجملة بعد A، فـ b بقت مش متعرفة. الصح نفصل بينهم بـ comma.",
       "ow": [
        null,
        "الحروف الـ capital مسموحة عادي.",
        "ينفع تعرف كذا متغير في سطر واحد.",
        "فيه سببين غلط، فمينفعش كلهم."
       ]
      },
      {
       "why": "القيم بتملا صف صف: الصف رقم 1 فيه 4 و 5 و 6، والعمود رقم 2 فيه يبقى 6.",
       "ow": [
        "الرقم 5 مكانه <bdi dir=\"ltr\">y[1][1]</bdi>.",
        null,
        "الرقم 2 مكانه <bdi dir=\"ltr\">y[0][1]</bdi>، وده بيطلع لو عديت من 1.",
        "الرقم 4 مكانه <bdi dir=\"ltr\">y[1][0]</bdi>."
       ]
      },
      {
       "why": "المتغيرات من نفس النوع بنفصلها بـ comma وفي الآخر semicolon.",
       "ow": [
        "الـ semicolon بعد num1 خلت num2 مش متعرفة.",
        null,
        "النوع int مش مناسب لرقم بكسر، مع إن الـ compiler بيحوله لـ 5 ‡.",
        "النص محتاج double quotes، والـ single quotes لحرف واحد بس."
       ]
      },
      {
       "why": "النص في الـ char array لازم ينتهي بـ \\0، والاختيار ده من غيرها فمش string سليمة.",
       "ow": [
        "الـ double quotes بتضيف علامة النهاية لوحدها.",
        null,
        "الـ size أكبر من النص وده مسموح والباقي أصفار.",
        "علامة النهاية مكتوبة بإيدنا، فهو سليم."
       ]
      },
      {
       "why": "الضرب الأول يطلع 6، وبعدين 5 زائد 6 يساوي 11، وبعدين ناقص 2 يساوي 9.",
       "ow": [
        "الرقم ده مش بيطلع من أي خطوة، ومفيش قسمة.",
        null,
        "دي عمليات حسابية مش مقارنة.",
        "الرقم 3 معناه نسينا سطر الجمع."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "لو باقي القسمة على 2 يساوي 0 يبقى even، وإلا odd. المقارنة بعلامتين == مش علامة واحدة."
      },
      {
       "ans": "الدالة لازم تكون بنفس الاسم circleArea، وبتاخد نصف القطر وترجع المساحة. التربيع بنكتبه r مضروبة في r، والـ main بتقرا وتنادي وتطبع."
      },
      {
       "ans": "الأرقام ماشية بزيادة 5 من 5 لـ 50، والناقص 25 و 45. لما i تساوي أي واحد منهم الـ continue بتنط الطباعة وتكمل. خد بالك من الـ 45 كمان، كتير بينساها."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "اسم الـ array هو fractions زي ما السؤال قال في الأول، حتى لو سطر 2 في الورقة كاتب array a. ركز في الفرق: \"العنصر الرابع\" رقمه 3، لكن \"array element 4\" رقمه 4. ونفس الفكرة \"العنصر السابع\" رقمه 6. عشان رقمين بعد العلامة بنستخدم fixed و setprecision ومعاهم الـ header اللي اسمه iomanip، فالناتج <bdi dir=\"ltr\">3.33</bdi> و <bdi dir=\"ltr\">1.67</bdi> لأن التقريب لأقرب رقم."
      },
      {
       "ans": "(أ) القيم 5 صفوف والـ array 4 بس، والـ loops متبدلة: الصفوف للـ i والأعمدة للـ j. (ب) الـ const لازم ياخد قيمته وقت التعريف، وفيه semicolon ناقصة. (ج) الدالة void مش بترجع قيمة فمينفعش نساويها بـ x. (د) الـ semicolon بعد الـ if قفلتها، وعلامة الإخراج معكوسة، والـ quote في مكان غلط. (هـ) العلامة الصح <code>&gt;=</code> والرسالة مش ماشية مع الشرط."
      }
     ]
    }
   ]
  }
 ]
};
