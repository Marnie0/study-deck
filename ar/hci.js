// Egyptian Arabic for HCI, aligned item by item with hci.js (then extra/hci.js and summary/hci.js items, in build order).
window.AR = window.AR || {};
AR.hci = {
 "lectures": {
  "1": {
   "notes": [
    {
     "h": "هتتعلم إيه في الكورس ده",
     "pts": [
      "إيه اللي محتاجين نعرفه عشان نصمم computerized systems الـ users بتوعها ياخدوا منها <b>أقصى استفادة</b> <b>بسهولة</b>.",
      "الـ HCI بيشمل دراسة <b>البني آدمين</b> (احتياجاتهم، قدراتهم، حدودهم، ...).",
      "وبيشمل دراسة <b>الـ computer technologies</b> اللي ممكن تحسّن التفاعل بين الـ users والكمبيوتر.",
      "وبيشمل دراسة <b>الطرق والتفضيلات والصعوبات اللي بتقابل الـ users</b> بتوع الأنظمة الحالية أو القديمة.",
      "غالباً هتحس إنك عارف حاجات من المادة دي، عشان إنتوا بني آدمين، وبتستخدموا التكنولوجيا، وطلبة كمبيوتر."
     ]
    },
    {
     "h": "يعني إيه HCI؟",
     "pts": [
      "<b>الـ HCI</b>: التفاعل بين الـ user والكمبيوتر، أو العلاقة بين الـ users والـ computer systems.",
      "صورة: user وكمبيوتر بينهم سهم في الاتجاهين مكتوب عليه \"Interaction\".",
      "الـ <b>Human Computer Interaction (HCI)</b> هو <b>multidisciplinary field of study</b> بيركز على تصميم الـ computer technology، وبالذات التفاعل بين البني آدمين (الـ users) والكمبيوتر.",
      "في الأول كان الـ HCI مهتم بالكمبيوتر بس، وبعد كده اتوسع وبقى بيغطي <b>تقريباً كل أشكال الـ information technology design</b>."
     ],
     "figH": {
      "user-computer": "الـ HCI: التفاعل بين الـ user والـ computer"
     }
    },
    {
     "h": "الـ 3 أجزاء بتوع الـ HCI (pie chart)",
     "pts": [
      "فيه pie chart بـ 3 أجزاء: الـ Human والـ Computer والـ Interaction.",
      "الـ <b>Human</b>: فيه الـ Communication theory والـ Industrial design والـ Social science والـ Cognitive psychology والـ Human factors.",
      "الـ <b>Computer</b>: فيه الـ Computer graphic والـ Operating system والـ Programming language.",
      "الـ <b>Interaction</b>: فيه الـ Interaction design."
     ],
     "figH": {
      "hci-parts": "الـ 3 أجزاء بتوع الـ HCI والمجالات اللي في كل جزء"
     }
    },
    {
     "h": "إيه هو الـ HCI؟ تفاصيل زيادة من slides السنة اللي فاتت",
     "pts": [
      "فيه مصطلحات بتتقال بنفس المعنى:<br>• الـ <b>HCI</b> (Human Computer Interaction)<br>• الـ <b>HMI</b> (Human Machine Interaction)<br>• الـ <b>MMI</b> (Man Machine Interaction)",
      "الـ HCI بيتعامل مع الـ <b>Design</b> والـ <b>Implementation</b> والـ <b>Evaluation</b> بتاع الـ interactive systems.",
      "فيه 3 أجزاء بيتقابلوا في الـ HCI:<br>• الـ <b>User</b> (قدراته العقلية والجسدية)<br>• الـ <b><bdi dir=\"ltr\">Computer&nbsp;/&nbsp;Machine</bdi></b> (أجهزة الـ <bdi dir=\"ltr\">input/output</bdi>)<br>• الـ <b>Interaction</b> (الـ interfaces والـ HCI patterns والـ design والـ usability evaluation)"
     ]
    },
    {
     "h": "يعني إيه interaction design؟",
     "pts": [
      "تعريف <b>Sharp, Rogers, and Preece (2019)</b>:<span class=\"ltr\">\"Designing interactive products to support the way people communicate and interact in their everyday and working lives.\"</span>",
      "تعريف <b>Winograd (1997)</b>:<span class=\"ltr\">\"The design of spaces for human communication and interaction.\"</span>"
     ]
    },
    {
     "h": "أهداف الـ interaction design",
     "pts": [
      "<b>نطوّر products تبقى usable</b>: الـ usability معناها <b>سهل تتعلمه، effective في الاستخدام، وبيدّي تجربة ممتعة</b>.",
      "<b>نشرك الـ users في الـ design process</b>."
     ]
    },
    {
     "h": "أهداف الـ HCI",
     "pts": [
      "نصمم عشان <b>الناس</b>، وعشان <b>الـ tasks</b>، وعشان <b>البيئات</b> اللي الـ users عايشين وشغالين فيها (زي organization مثلاً).",
      "نخلي التفاعل أسهل: نصمم systems <b>سهلة وطبيعية و intuitive</b> عشان <b>نوفر وقت</b> و<b>نقلل التكلفة</b>.",
      "نصمم GUIs (إزاي نتعلمها، ونستخدمها بكفاءة، ونقيّمها ونقارن بينها) وكمان web interfaces.",
      "نستكشف <bdi dir=\"ltr\">paradigms/prototypes</bdi> جديدة للتفاعل، ونطوّر models و theories للتفاعل."
     ]
    },
    {
     "h": "الـ Invisible Interface (Idle Concept)",
     "pts": [
      "إحنا عايزين نخلي الـ interface <b>invisible على قد ما نقدر</b>، عشان الـ users يقضوا وقت قليل مركزين في الـ interface، ويركزوا بدل كده في الـ <b>task</b> اللي بيحاولوا يخلصوها.",
      "هدفنا كـ designers إننا نخلي البني آدمين يحسوا إنهم <b>بيتفاعلوا مع الـ task على طول</b>، والـ interface بتاعنا يختفي في نص التفاعل ده.",
      "الـ user المفروض <b>يفكر في الـ task مش في الأداة (tool)</b>.",
      "رسمة (diagram): الـ USER على الشمال، والـ TASK (clipboard عليها علامة صح) على اليمين، وأسهم رايحة جاية بينهم بتعدي على الـ INTERFACE (شاشة كمبيوتر) في النص."
     ],
     "figH": {
      "invisible-interface": "الـ interface الخفي: الـ user بيفكر في الـ task مش في الأداة"
     }
    },
    {
     "h": "التفاعل مع الـ Task والـ invisible interface",
     "pts": [
      "الـ user في الحقيقة عايز يخلّص <b>task</b> (يشتري أونلاين، يتفرج على فيديو، يترجم نص). الـ system مجرد وسيلة، فالـ user في الحقيقة بيتفاعل مع الـ task.",
      "مثال: في محاضرة أونلاين على Zoom، الدكتور بيتفاعل مع الطلبة، مش مع الكمبيوتر.",
      "زي حكم الماتش بالظبط، الـ interface بيبقى ناجح لما <b>محدش ياخد باله منه</b>."
     ]
    },
    {
     "h": "مثال على design وحش و design كويس: أزرار الأسانسير",
     "pts": [
      "الـ controls والـ labels بتوع الأسانسير في <b>الصف اللي تحت شكلهم كلهم واحد</b>، فسهل تدوس على label بالغلط بدل زرار الـ control.",
      "صورة (www.baddesigns.com):<br>• الصف اللي فوق فيه أرقام الأدوار 1 و 2 و 3، وجنب كل رقم زرار.<br>• الصف اللي تحت فيه DOOR OPEN، وزرار، وعلامة X، و <bdi dir=\"ltr\">STOP/RUN</bdi>، وجرس، وزرار، و DOOR CLOSE وزرار، والـ labels والزراير كلهم نفس المربعات.<br>• وفيه سهم أحمر بيشاور على label في الصف اللي تحت.",
      "الناس مش بتغلط نفس الغلطة مع الـ labels والزراير في <b>الصف اللي فوق</b>. ليه؟ (سؤال للمناقشة؛ الـ slide مش بتدّي إجابة)"
     ],
     "figH": {
      "elevator": "تصميم وحش: زراير أسانسير كلها شبه بعض"
     }
    },
    {
     "h": "ليه الـ vending machine دي وحشة كده؟",
     "pts": [
      "<b>لازم تدوس على زرار الأول عشان تشغّل الـ reader</b>.",
      "<b>في العادي</b> بتحط الفلوس (الـ bill) الأول قبل ما تختار.",
      "فالمكنة <b>بتخالف convention معروف</b>.",
      "صورة: الـ labels اللي على المكنة مكتوب فيها \"STEP 1 PUSH ANY BUTTON TO START UNIT\" و \"STEP 2 FOLLOW DIRECTIONS ON DISPLAY\" و \"STEP 3 TAKE RECEIPT PLACE ON DASH\"؛ وفيه سهم بيشاور على فتحة الفلوس.",
      "صورة: لافتة 'REQUIRED' فيها مواعيد الشغل (<bdi dir=\"ltr\">7:00&nbsp;a.m.&nbsp;-&nbsp;10:00&nbsp;p.m.</bdi>)؛ وسهم بيشاور على فتحة الفلوس، وهي منفصلة عن الـ label بتاع <bdi dir=\"ltr\">STEP 1 'PUSH ANY BUTTON TO START UNIT'</bdi>."
     ],
     "figH": {
      "vending": "تصميم وحش: ماكينة بيع بتكسر الترتيب المعتاد"
     }
    },
    {
     "h": "الـ Design كويس: الـ marble answering machine",
     "pts": [
      "الـ <b>Marble answering machine (Bishop, 1995)</b>. صورة: إيد بتشيل بلية (marble) من صينية والبلي بيتدحرج فيها على مجرى.",
      "مبنية على <b>الطريقة اللي الحاجات اليومية بتتصرف بيها</b>.",
      "<b>سهلة، و intuitive، وممتعة في الاستخدام</b>.",
      "محتاجة بس <b>one-step actions</b> عشان تعمل الـ core tasks."
     ],
     "figH": {
      "marble": "تصميم كويس: الـ marble answering machine"
     }
    },
    {
     "h": "الـ Design كويس و design وحش: ريموت TiVo",
     "pts": [
      "ليه <b>ريموت TiVo</b> متصمم أحسن بكتير من الريموتات العادية؟",
      "<b>على شكل فول سوداني (peanut)</b> عشان يتمسك في الإيد.",
      "الـ <b>Layout منطقي</b> و<b>زراير color-coded ومميزة</b>.",
      "<b>زراير سهل تلاقيها</b>."
     ],
     "figH": {
      "tivo": "تصميم كويس: ريموت الـ TiVo قصاد الريموت العادي"
     }
    },
    {
     "h": "مشكلة (dilemma): التفاعل مع الـ smart TV",
     "pts": [
      "إيه أحسن طريقة تتفاعل بيها مع الـ smart TV؟ وليه؟ (سؤال للمناقشة؛ الـ slide مش بتدّي إجابة)",
      "(1) الـ <b>Pecking</b>: باستخدام grid keyboard عن طريق ريموت.",
      "(2) الـ <b>Swiping</b>: على صفين alphanumeric باستخدام touchpad على الريموت.",
      "(3) الـ <b>Voice control</b>: باستخدام ريموت أو smart speaker.",
      "صور: شاشة search على التليفزيون فيها grid keyboard حروف وأرقام (فيه Space و Delete و Clear)، وشاشة Apple ID Sign In فيها صف حروف من a لـ z وصف أرقام ورموز (.com و .net و .edu)."
     ],
     "figH": {
      "smart-tv": "مقارنة بين 3 طرق للكتابة على الـ smart TV"
     }
    },
    {
     "h": "الـ User research مهم: جهاز Qualcomm لسواقين التريلات",
     "pts": [
      "<b>جهاز Qualcomm لسواقين التريلات (truckers)</b>.",
      "النسخة الأولى كان فيها <b>زراير صغيرة</b>.",
      "الـ User interface اكتشف findings مفاجئة (ده كلام الـ slide؛ وعنوان الـ slide هو 'User Research is important'، فالمقصود إن الـ user research هو اللي اكتشف): السواقين غالباً <b>إيديهم كبيرة</b> وغالباً <b>لابسين جوانتي</b>.",
      "الـ design الأحسن: <b>touch screen كبيرة</b> و<b>stylus pen</b>.",
      "صورة: سواق بيستخدم الجهاز وهو متركب جنب الدركسيون."
     ],
     "figH": {
      "truckers": "الـ user research: جهاز Qualcomm لسواقين التريلات، قبل وبعد"
     }
    },
    {
     "h": "الـ UI design process (3 أجزاء)",
     "pts": [
      "المحاضرة الخامسة بتاعة السنة دي بتدرّس الـ <bdi dir=\"ltr\">3</bdi> components دول باسم الـ <b>UX Design Process</b>: الـ user research (الـ users والـ tasks بتاعتهم والأبحاث القديمة)، والـ design and prototyping، والـ evaluation (improvement). شوف <bdi dir=\"ltr\">L5, UX Design Process</bdi> و<bdi dir=\"ltr\">L5, 1- User Research</bdi>."
     ]
    },
    {
     "h": "الـ UI design process: الـ software development هو research",
     "pts": [
      "الـ Software development هو research: مش بس إنك تعمل software، ده كمان <b>إنك تتعلم إزاي تعمل الـ software الأنسب لهدفه</b> (دي واحدة من الـ 12 characteristics اللي اتدرست في Software Engineering)."
     ]
    },
    {
     "h": "مشكلة الـ full-featured systems (MS Office)",
     "pts": [
      "برامج الـ productivity الكاملة فيها features كتير عشان تغطي كل الاحتياجات الممكنة.",
      "الـ features الأكتر معناها:<br>• البرنامج يحسسك إنه معقد<br>• الحاجات أصعب في إنك تلاقيها أو تتعلمها<br>• التركيز يبقى على الأداة أكتر من الـ task",
      "الـ <b>Bloatware</b>: منتج فيه features كتير أوي، أو megabytes كتير أوي، أو بطيء أوي، أو صعب أوي في الاستخدام، أو ببساطة \"كتير أوي\".",
      "في Office <bdi dir=\"ltr\">97–2003</bdi>:<br>• الصحافة سمّته \"bloated\"<br>• كان فيه list طويلة جداً من الـ feature requests<br>• الناس حسّت إنها متحكمة أقل<br>• الـ menus والـ toolbars كانت مليانة ومش scalable<br>• الناس مكانتش بتاخد بالها من الـ features الجديدة ولا بتستخدمها"
     ]
    },
    {
     "h": "آليات Office 2000 (وليه فشلت)",
     "pts": [
      "الـ <b>Adaptive (personalized) menus</b>: الـ menu الرئيسية بتعرض list قصيرة بالـ commands الأكتر احتمال تستخدمها؛ وفيه <b>chevron</b> في الآخر بيفتح الـ menu كاملة.",
      "الـ <b>Rafted toolbars</b>: اتنين toolbars أو أكتر بيتشاركوا سطر واحد؛ وفيه algorithm بيتوقع الزراير الأقل استخداماً وبينقلها لـ <b>overflow</b> area.",
      "ليه فشلت: الـ customization مكانش سهل ولا دقيق. الـ short menus الغلط كانت بتجبر الـ user يعمل scan تاني للـ menu الكاملة، فالـ <b>scanning خد ضعف الوقت</b>. وبعدين اتقفلوا by default.",
      "القاعدة:<span class=\"ltr\"><b>\"Auto-customization, unless it does a perfect job, is usually worse than no customization at all.\"</b></span>يعني الـ auto-customization لو مش شغال perfect، غالباً بيبقى أوحش من إنك متعملش customization خالص."
     ]
    },
    {
     "h": "من التخمين للـ data",
     "pts": [
      "قبل 2003، القرارات كانت في الغالب <b>تخمين</b>: \"based on feel, estimation, and guess work\" يعني بالإحساس والتقدير والتخمين.",
      "الـ Office 2003 قدّم الـ <b>CEIP</b> (Customer Experience Improvement Program)، وهي balloon مكتوب فيها <bdi dir=\"ltr\">\"Help make Office better\"</bdi> بتسجّل الـ users وبتجمع usage data و hardware data <b>anonymous</b>.",
      "لـ Office 2007 الفريق كان عنده data لأكتر من <b>1.3 billion sessions</b>. جالهم data من Word و Outlook كتير لدرجة إن <b>70% منها اترمى</b>.",
      "اتعلموا:<br>• أنهي commands بتتستخدم كتير<br>• أنهي بتتستخدم ورا بعض<br>• أنهي بتتستخدم <b>7x أكتر بالـ keyboard</b> من الماوس<br>• الناس بتفتح كام document في نفس الوقت<br>• الشاشات حجمها قد إيه"
     ]
    },
    {
     "h": "مثال: البحث في مكتبة كتب أونلاين",
     "pts": [
      "تصميم الـ search feature لمكتبة كتب أونلاين.",
      "أول mock-up فيه [header and menus] فوق؛ وبعدين صف فيه [Search box]، و drop-down [by Title]، وزرار [Go]؛ وبعدين 4 مربعات كتب:<span class=\"ltr\">[Book 1], [Book 2], [Book 3], [Book 3]</span>",
      "تاني mock-up: نفس الـ layout بألوان فاقعة (header أصفر، search box أزرق، drop-down أخضر، زرار Go برتقاني)، و 3 كتب، ووش smiley كارتون وجنبه speech bubble مكتوب فيها \"Reading Rox\".",
      "الـ <b>Design وحش</b>: <b>الـ user research component تقريباً مش موجود</b>."
     ],
     "figH": {
      "book-mockups": "البحث في مكتبة الكتب الأونلاين: اتنين mock-ups"
     }
    },
    {
     "h": "مثال: الـ International Children's Digital Library (ICDL)",
     "pts": [
      "الـ <b>HCIL</b> هي اللي صممت الـ <b>international children digital library</b>.",
      "صورة (screenshot) للـ home page (University of Maryland):<br>• العنوان:<span class=\"ltr\">\"International Children's Digital Library, A Library for the World's Children\"</span>• لينكات The Foundation:<span class=\"ltr\">Mission, Board of Advisors, Foundation Team, Sponsors, For Researchers &amp; Librarians</span>• فيه partnership مع الـ Human-Computer Interaction Lab بتاع University of Maryland، بدعم من الـ iSchool والـ Computer Science Department بتوع UMD.<br>• زرار READ BOOKS!<br>• قوايم كتب حسب اللغة، واللون، والشكل، والـ format، والـ genre (أنواع مختلفة)، والشخصية، والحقيقي ضد الخيالي (true vs. make believe).<br>• الـ Our Mission: الـ ICDL Foundation بتنشر التسامح واحترام الثقافات المختلفة عن طريق إنها توفر الوصول لأحسن أدب أطفال من كل حتة في العالم.<br>• وفيه labels تانية: لينك <b>Book list</b> و <b>Library News and Notes (June 2, 2021)</b>.",
      "صورة (screenshot) لصفحة الـ Simple Search: زراير كبيرة بالصور عشان تدور بيها:<br>• حسب لون الغلاف:<span class=\"ltr\">Rainbow, Red, Orange, Yellow, Green, Blue Covers</span>• حسب السن:<span class=\"ltr\">Three to Five, Six to Nine, Ten to Thirteen</span>• وزراير تانية:<span class=\"ltr\">Make Believe Books, True Books, Short/Medium/Long Books, Recently Added Books, Award Winning Books, Fairy Tales and Folk Tales, Kid Characters, Real Animal Characters, Imaginary Creature Characters, Picture Books, Chapter Books</span>• وكمان search box للـ Keywords.<br>وفيها كمان صفوف <b>Featured Books</b> و <b>From Our Shelves</b>، و filter <b>Show Any Language books</b>، و <b>More Choices</b>، و <b>Search By Collections</b> و <b>Browse Exhibitions</b>.",
      "صفحة الـ search بتاعة الـ ICDL <b>design كويس</b>: <b>أكتر من 3 مليون unique visitors</b>، والـ users فضّلوا الـ <b>visual search</b> (<b>71% من عمليات البحث</b>)."
     ],
     "figH": {
      "icdl-search": "البحث بالصور في الـ ICDL للأطفال"
     }
    },
    {
     "h": "الـ Case studies",
     "pts": [
      "الدروس: الـ designer الشاطر بيفهم المشاكل من <b>وجهة نظر الـ user</b> و<b>بيشتغل مع الـ users بدل ما يخمّن</b>."
     ]
    },
    {
     "h": "الـ User experience وحشة: الـ form بتاعة عيادة الدكتور",
     "pts": [
      "إزاي ممكن نتجنب الـ user experience الوحشة دي بـ design أحسن؟ (سؤال للمناقشة؛ الـ slide مش بتدّي إجابة)",
      "واحد قعد <b>30 دقيقة على الأقل</b> يملا <b>form في عيادة دكتور</b>، كانت بتطلب العنوان ورقم التليفون والإيميل والـ social security number <b>في المتوسط 3 مرات</b> لـ <b>10 أشخاص وجهات مختلفة على الأقل</b> (ابني، المريض، أنا، مراتي، دكاترته، دكاترة الأسنان، الصيدليات، شركات التأمين، بيانات الاتصال في الطوارئ، والأطراف المسؤولة ...).",
      "بعد ما خلص وعمل submit، جاتله الرسالة دي: <b>\"Internal server error\"</b> (وجنبها وش زعلان)."
     ],
     "figH": {
      "doctor-form": "تجربة استخدام وحشة: الـ form بتاعة عيادة الدكتور"
     }
    },
    {
     "h": "اعتبارات الـ design (Design considerations)",
     "pts": [
      "لازم ناخد في اعتبارنا: <b>مين الـ users</b>، و<b>إيه الـ activities اللي بتتعمل</b>، و<b>التفاعل بيحصل فين</b>.",
      "لازم <b>نعمل optimize للتفاعلات</b> اللي الـ users بيعملوها مع الـ product، عشان <b>تناسب الـ activities والاحتياجات بتاعة الـ users</b>."
     ]
    },
    {
     "h": "أنهي نوع design؟",
     "pts": [
      "فيه مصطلحات تانية كتير بتتقال وبتركز على الحاجة اللي بتتصمم، زي <b>الـ user interface design والـ software design والـ user-centered design والـ product design والـ web design والـ experience design (UX)</b>.",
      "<b>الـ Interaction design هو الـ umbrella term</b> اللي بيغطي كل الجوانب دي.",
      "وهو <b>أساسي لكل الـ disciplines والـ fields والـ approaches</b> اللي بتهتم بالبحث وتصميم computer-based systems للناس."
     ]
    },
    {
     "h": "الفرق بين الـ UI والـ UX والـ HCI",
     "pts": [
      "الـ <b>UI Design</b> (User Interface) هو الـ <b>interactivity والـ look and feel</b> بتاع شاشة المنتج أو صفحة الويب. والـ <b>UX Design</b> (User Experience) هو <b>التجربة الكاملة</b> بتاعة الـ user مع المنتج أو الموقع. والاتنين موجودين في slides المحاضرة الخامسة بتاعة السنة دي بالأمثلة: شوف <bdi dir=\"ltr\">L5, UI Design vs UX Design</bdi>."
     ]
    },
    {
     "h": "الـ UI والـ UX والـ HCI: زيادة من slides السنة اللي فاتت",
     "pts": [
      "الـ UI Design يعني إنك تصمم الحاجة حلوة على الشاشة.",
      "الـ UX بيـ<b>حدد (dictate)</b> التفاعلات.",
      "أما الـ <b>HCI</b> فهو في الأساس عن <b>فهم</b> التفاعل بين البني آدمين والكمبيوتر.",
      "الأنظمة القديمة كانت شغالة على أجهزة غالية، فالمهندسين ركزوا على software كفء وطنّشوا الـ usability. النهارده عشان تنجح لازم design يكون <b>user-centric</b> ومركز على الـ usability وتجربة حلوة وسلسة."
     ]
    },
    {
     "h": "الـ Interaction design والمجالات التانية (diagram)",
     "pts": [
      "رسمة (diagram): دايرة مكتوب عليها Interaction Design في النص، وحواليها 3 مجموعات.",
      "الـ <b>Academic Disciplines</b> (أسهم داخلة على الـ ID):<span class=\"ltr\">Ergonomics, Psychology/Cognitive Science, Informatics, Engineering, Computer Science/Software Engineering, Social Sciences (e.g. Sociology, Anthropology)</span>",
      "الـ <b>Design Practices</b> (أسهم داخلة على الـ ID):<span class=\"ltr\">Graphic Design, Product Design, Artist-Design, Industrial Design, Film Industry</span>",
      "الـ <b>Interdisciplinary Fields</b> (أسهم في الاتجاهين مع الـ ID):<span class=\"ltr\">Human Factors (HF), Cognitive Engineering, Human-Computer Interaction (HCI), Cognitive Ergonomics, Computer-Supported Cooperative Work (CSCW), Information Systems</span>"
     ],
     "figH": {
      "id-umbrella": "الـ interaction design والمجالات اللي حواليه"
     }
    },
    {
     "h": "العلاقة بين الـ ID والـ HCI والمجالات التانية (جدول)",
     "pts": [
      "<b>الـ Academic disciplines اللي بتساهم في الـ ID</b> هي الـ Psychology والـ Social Sciences والـ Computing Sciences والـ Engineering والـ Ergonomics والـ Informatics.",
      "<b>الـ Design practices اللي بتساهم في الـ ID</b> هي الـ Graphic design والـ Product design والـ Artist-design والـ Industrial design والـ Film industry."
     ]
    },
    {
     "h": "مكان الـ HCI وسط المجالات",
     "pts": [
      "الـ <b>Engineering</b> مع الـ <b>Psychology</b> بيطلّعوا الـ <b>Human Factors Engineering</b>، يعني تصميم التفاعل بين الناس والمنتجات أو الـ systems أو الأجهزة.",
      "الـ Human Factors Engineering بيتفرع لـ <b>Industrial Design</b> و<b>HCI</b> و<b>Product Design</b>.",
      "والـ HCI نفسه بيتفرع لـ <b>UI Design</b> و<b>UX Design</b> و<b>Interaction</b> design.",
      "مثال على حدود الإنسان: البني آدم يقدر يفرّق بين <b>ملايين الألوان</b> لكن حوالي <b>30 درجة رمادي</b> بس.",
      "الفرق بين الـ HCI والـ human factors engineering بيقل، عشان أجهزة أكتر بقت computerized."
     ]
    }
   ],
   "cards": [
    "التفاعل بين الـ user والكمبيوتر، أو العلاقة بين الـ users والـ computer systems.",
    "الـ HMI (Human Machine Interaction) والـ MMI (Man Machine Interaction).",
    "الـ Design والـ implementation والـ evaluation بتاع الـ interactive systems.",
    "الـ Interactivity والـ look and feel بتاع شاشة المنتج أو صفحة الويب.",
    "التجربة الكاملة بتاعة الـ user مع المنتج أو الموقع.",
    "تصميم التفاعل بين الناس والمنتجات أو الـ systems أو الأجهزة (Engineering + Psychology).",
    "حوالي 30 (في مقابل ملايين الألوان).",
    "الـ interface بيختفي عشان الـ users يركزوا على الـ task مش على الأداة.",
    "الترتيب:<span class=\"ltr\">User research → Design and prototyping → Evaluation</span>وبعدها تحسين.",
    "أكتر من 3M unique visitors؛ والـ visual search اتستخدم في 71% من عمليات البحث.",
    "زراير صغيرة، بس الـ truckers إيديهم كبيرة وبيلبسوا جوانتيات. الحل: touch screen كبيرة و stylus pen.",
    "منتج فيه features كتير أوي، أو megabytes كتير، أو بطيء أوي، أو صعب أوي، أو ببساطة \"كتير أوي\".",
    "فيها list قصيرة بالـ commands المتوقع استخدامها؛ والـ chevron بيفتح الـ menu كاملة.",
    "الـ Toolbars بتتشارك سطر واحد؛ والزراير الأقل استخداماً بتروح overflow area.",
    "لو مش شغال perfect، غالباً بيبقى أوحش من إنك متعملش customization خالص.",
    "الـ Customer Experience Improvement Program: بيجمع usage data anonymous من users بتوع Office 2003.",
    "أكتر من 1.3 billion sessions؛ و70% من data الـ <bdi dir=\"ltr\">Word/Outlook</bdi> اترمت.",
    "ده field متعدد التخصصات (multidisciplinary) بيركز على تصميم الـ computer technology، وبالذات التفاعل بين البني آدمين (الـ users) والكمبيوتر. واتوسع من الكمبيوتر لتقريباً كل أشكال الـ information technology design.",
    "البني آدمين (احتياجاتهم، قدراتهم، حدودهم)، والـ computer technologies اللي ممكن تحسّن التفاعل بين الـ user والكمبيوتر، والطرق والتفضيلات والصعوبات اللي بتقابل الـ users بتوع الأنظمة الحالية أو القديمة.",
    "الـ Human والـ Computer والـ Interaction.",
    "الـ communication theory والـ industrial design والـ social science والـ cognitive psychology والـ human factors.",
    "الـ computer graphic والـ operating system والـ programming language. والجزء بتاع الـ Interaction هو الـ interaction design.",
    "التعريف:<span class=\"ltr\">\"Designing interactive products to support the way people communicate and interact in their everyday and working lives.\"</span>",
    "التعريف:<span class=\"ltr\">\"The design of spaces for human communication and interaction.\"</span>",
    "نطوّر products تبقى usable، ونشرك الـ users في الـ design process.",
    "سهل تتعلمه، effective في الاستخدام، وبيدّي تجربة ممتعة.",
    "الـ labels والـ controls في الصف اللي تحت شكلهم كلهم واحد، فسهل تدوس على label بالغلط بدل زرار الـ control.",
    "لازم تدوس على زرار الأول عشان تشغّل الـ reader، مع إن في العادي بتحط الفلوس قبل ما تختار، فهي بتخالف convention معروف.",
    "من Bishop (1995)، وهو design كويس: مبنية على الطريقة اللي الحاجات اليومية بتتصرف بيها؛ سهلة و intuitive وممتعة في الاستخدام؛ one-step actions بس للـ core tasks.",
    "على شكل فول سوداني (peanut) عشان يتمسك في الإيد؛ layout منطقي وزراير color-coded ومميزة؛ زراير سهل تلاقيها.",
    "الـ pecking على grid keyboard عن طريق ريموت؛ swiping على صفين alphanumeric على touchpad في الريموت؛ voice control باستخدام ريموت أو smart speaker.",
    "الـ Design وحش: الـ user research component تقريباً مش موجود.",
    "صممتها HCIL. Design كويس: أكتر من 3 مليون unique visitors؛ والـ users فضّلوا الـ visual search (71% من عمليات البحث).",
    "أكتر من 30 دقيقة، والعنوان والتليفون والإيميل والـ SSN اتطلبوا في المتوسط 3 مرات لـ 10 أشخاص وجهات على الأقل، وبعدين <bdi dir=\"ltr\">\"Internal server error\"</bdi>، يعني user experience وحشة.",
    "ناخد في اعتبارنا مين الـ users، وإيه الـ activities اللي بتتعمل، والتفاعل بيحصل فين؛ ونعمل optimize للتفاعلات عشان تناسب الـ activities والاحتياجات بتاعة الـ users.",
    "الـ Interaction design.",
    "الـ psychology والـ social sciences والـ computing sciences والـ engineering والـ ergonomics والـ informatics.",
    "الـ graphic design والـ product design والـ artist-design والـ industrial design والـ film industry.",
    "المجالات دي هي:<span class=\"ltr\">Human Factors (HF), Cognitive Engineering, Human-Computer Interaction (HCI), Cognitive Ergonomics, Computer-Supported Cooperative Work (CSCW), Information Systems</span>"
   ],
   "qa": [
    "نصمم عشان الناس والـ tasks والبيئات؛ نسهّل التفاعل بـ systems سهلة وطبيعية و intuitive توفر وقت وتقلل التكلفة؛ نصمم ونتعلم ونستخدم ونقيّم الـ GUIs والـ web interfaces؛ نستكشف interaction paradigms جديدة؛ ونطوّر models و theories للتفاعل.",
    "الـ HCI عن فهم التفاعل بين البني آدمين والكمبيوتر. الـ UX design عن تحديد (dictating) التفاعلات دي (التجربة الكاملة). الـ UI design عن إنك تصمم الحاجة حلوة على الشاشة (الـ look والـ feel والـ interactivity).",
    "مع الـ task. الـ system وسيلة عشان يخلّص task زي الشرا أونلاين. في محاضرة Zoom الدكتور بيتفاعل مع الطلبة مش مع اللابتوب. والـ interface الكويس محدش بياخد باله منه، زي الحكم الكويس.",
    "الـ users (مهاراتهم، اللي بيشتتهم، الاحتياجات الخاصة زي الأطفال وكبار السن وذوي الإعاقة)، والـ tasks اللي عايزين يخلصوها، والـ research الموجود عن قدرات الإنسان وحدوده وإدراكه.",
    "الـ designer الشاطر بيفهم المشاكل من وجهة نظر الـ user وبيشتغل مع الـ users بدل ما يخمّن هم بيحبوا إيه.",
    "الـ Customization مكانش سهل ولا دقيق. الـ short menu الغلط كانت بتجبر الـ users يعملوا scan للـ menu الكاملة تاني (الـ scanning خد ضعف الوقت)، وده زوّد التعقيد وقلّل الكفاءة. وبعدين اتقفلوا by default.",
    "عن طريق الـ CEIP، اللي جمع usage data anonymous (أكتر من 1.3B sessions): أنهي commands بتتستخدم، وبأنهي ترتيب، keyboard ولا ماوس، عدد الـ documents المفتوحة، وحجم الشاشات.",
    "البرنامج يحسسك إنه معقد، وبيبقى أصعب تلاقي أو تتعلم إزاي تعمل الحاجات، والـ users بيركزوا على الأداة أكتر من الـ task.",
    "الـ HCI هو التفاعل بين الـ user والكمبيوتر، أو العلاقة بين الـ users والـ computer systems. وهو multidisciplinary field of study بيركز على تصميم الـ computer technology، وبالذات التفاعل بين البني آدمين (الـ users) والكمبيوتر؛ وفي الأول كان مهتم بالكمبيوتر بس، وبعد كده اتوسع وبقى بيغطي تقريباً كل أشكال الـ information technology design. وبيشمل دراسة: (1) البني آدمين (احتياجاتهم، قدراتهم، حدودهم)<br>(2) الـ computer technologies اللي ممكن تحسّن التفاعل بين الـ users والكمبيوتر<br>(3) الطرق والتفضيلات والصعوبات اللي بتقابل الـ users بتوع الأنظمة الحالية أو القديمة.",
    "التعريفات:<br>(1) تعريف Sharp و Rogers و Preece (2019):<span class=\"ltr\">\"Designing interactive products to support the way people communicate and interact in their everyday and working lives\"</span>(2) تعريف Winograd (1997):<span class=\"ltr\">\"The design of spaces for human communication and interaction\"</span>الأهداف:<br>(1) نطوّر products تبقى usable، والـ usability معناها سهل تتعلمه، و effective في الاستخدام، وبيدّي تجربة ممتعة.<br>(2) نشرك الـ users في الـ design process.",
    "(1) بنخلي الـ interface invisible على قد ما نقدر عشان الـ users يقضوا وقت قليل مركزين في الـ interface، ويركزوا بدل كده في الـ task اللي بيحاولوا يخلصوها.<br>(2) هدف الـ designer إنه يخلي البني آدمين يحسوا إنهم بيتفاعلوا مع الـ task على طول، والـ interface يختفي في نص التفاعل ده.<br>(3) الـ user المفروض يفكر في الـ task مش في الأداة (tool).",
    "(1) النسخة الأولى من جهاز Qualcomm لسواقين التريلات كان فيها زراير صغيرة.<br>(2) الـ User interface (الـ user research) اكتشف findings مفاجئة: السواقين غالباً إيديهم كبيرة وغالباً لابسين جوانتي.<br>(3) الـ design الأحسن استخدم touch screen كبيرة و stylus pen.",
    "الـ Vending machine:<br>(1) لازم تدوس على زرار الأول عشان تشغّل الـ reader<br>(2) في العادي بتحط الفلوس الأول قبل ما تختار<br>(3) فهي بتخالف convention معروف.<br>الـ Marble answering machine <bdi dir=\"ltr\">(Bishop, 1995)</bdi>:<br>(1) مبنية على الطريقة اللي الحاجات اليومية بتتصرف بيها<br>(2) سهلة و intuitive وممتعة في الاستخدام<br>(3) محتاجة بس one-step actions عشان تعمل الـ core tasks.",
    "(1) الـ search بتاع مكتبة الكتب الأونلاين كان design وحش، عشان الـ user research component كان تقريباً مش موجود.<br>(2) الـ International Children's Digital Library، اللي صممتها HCIL، صفحة الـ search بتاعتها design كويس: أكتر من 3 مليون unique visitors، والـ users فضّلوا الـ visual search (71% من عمليات البحث).",
    "(1) مين الـ users<br>(2) إيه الـ activities اللي بتتعمل<br>(3) التفاعل بيحصل فين. وكمان لازم نعمل optimize للتفاعلات اللي الـ users بيعملوها مع الـ product عشان تناسب الـ activities والاحتياجات بتاعة الـ users.",
    "فيه مصطلحات كتير بتركز على الحاجة اللي بتتصمم زي الـ user interface design والـ software design والـ user-centered design والـ product design والـ web design والـ experience design (UX)؛ والـ interaction design هو الـ umbrella term اللي بيغطي كل الجوانب دي، وهو أساسي لكل الـ disciplines والـ fields والـ approaches اللي بتهتم بالبحث وتصميم computer-based systems للناس. <br>الـ academic disciplines هي:<span class=\"ltr\">Psychology, Social Sciences, Computing Sciences, Engineering, Ergonomics, Informatics</span>والـ design practices هي:<span class=\"ltr\">Graphic design, Product design, Artist-design, Industrial design, Film industry</span>",
    "(1) الـ <b>User research</b>: إنك تتعلم عن الـ users (مهاراتهم، والحاجات اللي ممكن تشتتهم، والاحتياجات الخاصة زي الأطفال وكبار السن والناس اللي عندهم إعاقات)، والـ tasks اللي بيحاولوا يخلصوها، والـ research الموجود عن قدرات الإنسان وحدوده والـ perception.<br>(2) الـ <b>Design and prototyping</b> للـ interface.<br>(3) الـ <b>User interface evaluation</b> (improvement)."
   ],
   "quiz": [
    [
     "الـ Human Computer Interaction ده الاسم الكامل للـ HCI نفسه، بس المحاضرة بتقول إن الـ HMI والـ MMI كمان مصطلحات بنفس المعنى، فلو اخترت دي بس هتفوّت اتنين <bdi dir=\"ltr\">(L1, What is HCI?)</bdi>.",
     "الـ HMI واحد من المصطلحات اللي بتتقال بالتبادل، بس الـ HCI والـ MMI كمان بيوصفوا نفس المجال، فالإجابة الكاملة هي \"All the above\" <bdi dir=\"ltr\">(L1, What is HCI?)</bdi>.",
     "الـ MMI مصطلح منهم فعلاً، بس كمان الـ HCI والـ HMI؛ والسؤال عايز الكل، يعني \"All the above\" <bdi dir=\"ltr\">(L1, What is HCI?)</bdi>.",
     "صح. الـ HCI والـ HMI والـ MMI كلهم بيتقالوا على نفس المجال."
    ],
    [
     "الـ UX بيغطي التجربة الكاملة بتاعة الـ user، وده أوسع من الـ look and feel بتاع الشاشة.",
     "صح. الـ UI design هو الـ interactivity والـ look and feel بتاع الشاشة أو الصفحة.",
     "ده المجال الأب اللي بيتكلم عن تفاعل الناس مع المنتجات أو الـ systems أو الأجهزة.",
     "ده أخو الـ HCI تحت الـ human factors engineering؛ مش تصميم شاشات."
    ],
    [
     "الموضوع مش إننا نشيل الـ visuals؛ الموضوع عن الانتباه.",
     "صح. الـ interface بيختفي والـ user بيفكر في الـ task مش في الأداة.",
     "إنك تخبي features في menus مش بيخلي التفاعل مباشر.",
     "نوع الـ modality ملوش علاقة؛ أي interface ممكن يحاول يبقى invisible."
    ],
    [
     "قليل أوي: الإنسان بيقدر يفرّق بين حوالي 30 درجة رمادي، يعني عشر أضعاف الرقم ده، وده برضه رقم صغير جداً جنب ملايين الألوان <bdi dir=\"ltr\">(L1, HCI hierarchy)</bdi>.",
     "صح. مثال حدود الإنسان في المحاضرة هو حوالي 30 درجة رمادي.",
     "كتير بعشر أضعاف. مثال حدود الإنسان في المحاضرة بيقارن ملايين الألوان بحوالي 30 درجة رمادي بس <bdi dir=\"ltr\">(L1, HCI hierarchy)</bdi>.",
     "كتير جداً. الفكرة من المثال إننا بنفرّق بين درجات رمادي قليلة أوي: حوالي 30 بس، قصاد ملايين الألوان <bdi dir=\"ltr\">(L1, HCI hierarchy)</bdi>."
    ],
    [
     "صح. الترتيب هو:<span class=\"ltr\">user research → design and prototyping → evaluation</span>",
     "الـ Evaluation (improvement) هو الجزء التالت والأخير: مش هتقدر تقيّم الـ interface غير بعد ما تعمل research على الـ users وتصممه <bdi dir=\"ltr\">(L1, UI design process)</bdi>.",
     "الـ Design and prototyping هو الجزء التاني؛ بييجي بعد الـ user research، لأنك لازم تفهم الـ users والـ tasks بتاعتهم قبل ما تصمم <bdi dir=\"ltr\">(L1, UI design process)</bdi>.",
     "الـ Implementation مش واحد من الـ 3 أجزاء المذكورين."
    ],
    [
     "الـ 17% دي نفس الرقم الصح بس مقلوب: الـ visual search اتستخدم في 71% من عمليات البحث، وده بيوضح إن المستخدمين فضّلوه <bdi dir=\"ltr\">(L1, Case studies)</bdi>.",
     "الـ 50% معناها إن مفيش تفضيل واضح، بس المحاضرة بتقول إن الـ visual search اتستخدم في 71% من عمليات البحث، يعني أغلبية واضحة <bdi dir=\"ltr\">(L1, Case studies)</bdi>.",
     "صح. نسبة 71% من عمليات البحث استخدمت الـ visual search.",
     "كتير. الـ International Children's Digital Library قالت إن الـ visual search اتستخدم في 71% من عمليات البحث، مش 91% <bdi dir=\"ltr\">(L1, Case studies)</bdi>."
    ],
    [
     "العكس: الأجهزة زمان كانت غالية، فالمهندسين كانوا بيعملوا optimize للـ software عشان الماكينة وبيتجاهلوا الـ usability خالص <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "صح. المهندسين كانوا بيعملوا optimize للجهاز الغالي، مش لتجربة الـ user.",
     "الـ User-centric design ده بيوصف الأنظمة النهارده، اللي نجاحها معتمد على الـ usability. الأنظمة القديمة كانت machine-centric، تركيزها على software كفء <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "الـ invisible interface دي فكرة مثالية حديثة، المستخدم فيها بيركز على الـ task. الأنظمة القديمة كانت متجاهلة الـ usability أصلاً، فكانت بعيدة عنها خالص <bdi dir=\"ltr\">(L1, Invisible interface)</bdi>."
    ],
    [
     "صح. الاتنين بيصبّوا في الـ human factors engineering في رسمة الـ hierarchy.",
     "دول تحت الـ human factors engineering، مش فوقه.",
     "الـ Art والـ Marketing مش موجودين في رسمة الـ hierarchy أصلاً. الـ Human factors engineering جاي من Engineering + Psychology <bdi dir=\"ltr\">(L1, HCI hierarchy)</bdi>.",
     "دول فروع من الـ human factors engineering، مش مصادره."
    ],
    [
     "صح. المحاضرة بتسمي ده \"software development is research\".",
     "الجملة متاخدة من المحاضرة بالنص، فهي صح."
    ],
    [
     "التجربة الكاملة مع المنتج أو الموقع دي تعريف الـ UX design. الـ UI design هو بس الـ interactivity والـ look and feel بتاع الشاشة أو الصفحة <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "صح. الـ UI هو الـ look والـ feel والـ interactivity؛ الـ UX هو التجربة الكاملة."
    ],
    [
     "الزراير الصغيرة كانت هي المشكلة، مش حاجة بيفضلوها.",
     "الـ design الأحسن أصلاً استخدم touch screen كبيرة.",
     "صح. وده السبب إن الزراير الصغيرة فشلت.",
     "الـ Voice systems مش جزء من case الـ Qualcomm أصلاً. الـ research لقى إن سواقين التريلات إيديهم كبيرة ولابسين جوانتيات، فالحل كان touch screen كبيرة مع stylus <bdi dir=\"ltr\">(L1, Qualcomm device)</bdi>."
    ],
    [
     "حالة سواقين التريلات مفيهاش أي ذكر للـ voice input. مشكلة الجهاز الأولاني كانت زراير صغيرة الإيدين الكبيرة اللابسة جوانتيات مش قادرة تدوس عليها <bdi dir=\"ltr\">(L1, Qualcomm device)</bdi>.",
     "صح. جهاز الـ Qualcomm الأولاني كان فيه زراير صغيرة، وفشل عشان الـ user research بيّن إن السواقين غالباً إيديهم كبيرة ولابسين جوانتيات <bdi dir=\"ltr\">(L1, Qualcomm device)</bdi>.",
     "الـ touch screen الكبيرة مع الـ stylus pen دي كانت التصميم المحسّن اللي جه بعد الـ user research، مش النسخة الأولانية <bdi dir=\"ltr\">(L1, Qualcomm device)</bdi>.",
     "الجهاز كان ليه interface فعلاً؛ مشكلته كانت الزراير الصغيرة. والحل خلّى فيه شاشة وخلاها touch screen كبيرة <bdi dir=\"ltr\">(L1, Qualcomm device)</bdi>."
    ],
    [
     "صح. الـ adaptive menu بيعرض الأول list قصيرة بالـ commands اللي غالباً هتستخدمها؛ ولما تدوس على الـ chevron اللي في آخرها بتفتح الـ menu كلها <bdi dir=\"ltr\">(L1, Office 2000 mechanisms)</bdi>.",
     "الـ double right-click مش جزء من الـ adaptive menus. المحاضرة بتقول إن الـ chevron اللي في آخر الـ menu القصيرة هو اللي بيفتحها <bdi dir=\"ltr\">(L1, Office 2000 mechanisms)</bdi>.",
     "الـ overflow area تبع الـ rafted toolbars.",
     "مفيش في المحاضرة حاجة اسمها تفضل دايس فتتفتح. الـ adaptive menu الكاملة بتتفتح بالضغط على الـ chevron اللي في آخرها <bdi dir=\"ltr\">(L1, Office 2000 mechanisms)</bdi>."
    ],
    [
     "الأيقونات عمرها ما كانت المشكلة. المشكلة إن لو الـ short menu غلط، المستخدم بيضطر يعمل scan للـ full menu كمان <bdi dir=\"ltr\">(L1, Office 2000 mechanisms)</bdi>.",
     "صح. لما الـ short menu المتوقعة متكونش فيها الـ command، المستخدم بيعملها scan، وبعدين يفتحها ويعمل scan للـ full menu تاني، فالـ scanning بياخد حوالي ضعف الوقت <bdi dir=\"ltr\">(L1, Office 2000 mechanisms)</bdi>.",
     "الـ CEIP ملوش علاقة بـ Office 2000: ده جه بعدين في Office 2003 عشان يجمع usage data، ومكانش بيبطّأ الـ menu scanning <bdi dir=\"ltr\">(L1, From guesswork to data)</bdi>.",
     "الـ Toolbars مااتشالتش: الـ rafted toolbars كانت بتشارك سطر واحد وبتنقل الزراير المتوقع إنها أقل استخدام لـ overflow area <bdi dir=\"ltr\">(L1, Office 2000 mechanisms)</bdi>."
    ],
    [
     "أصغر بألف مرة: الفريق كان عنده أكتر من 1.3 billion session، مش million <bdi dir=\"ltr\">(L1, From guesswork to data)</bdi>.",
     "الـ 13 million أقل بكتير من الرقم الحقيقي. في Office 2007 الفريق كان عنده أكتر من 1.3 billion session من الـ usage data <bdi dir=\"ltr\">(L1, From guesswork to data)</bdi>.",
     "صح. الـ CEIP إدّى فريق Office 2007 أكتر من 1.3 billion session؛ والـ data بتاعة Word وOutlook كانت كتير لدرجة إن 70% منها اترمى <bdi dir=\"ltr\">(L1, From guesswork to data)</bdi>.",
     "الـ 70 جاية من معلومة تانية: 70% من data الـ Word والـ Outlook اترمت. الإجمالي كان أكتر من 1.3 billion session <bdi dir=\"ltr\">(L1, From guesswork to data)</bdi>."
    ],
    [
     "الـ Usage data بقت متاحة بس مع الـ CEIP في Office 2003. قبل كده الفريق مكانش عنده data حقيقية يبني عليها قراراته <bdi dir=\"ltr\">(L1, From guesswork to data)</bdi>.",
     "صح. فريق Office اعترف إن القرارات قبل 2003 كانت \"based on feel, estimation, and guess work\"، لحد ما الـ CEIP جاب usage data حقيقية <bdi dir=\"ltr\">(L1, From guesswork to data)</bdi>.",
     "المحاضرة مقالتش إن القرارات كانت جاية من usability labs. قالت إنها كانت مبنية على الإحساس والتقدير والتخمين <bdi dir=\"ltr\">(L1, From guesswork to data)</bdi>.",
     "الـ Competitor analysis مش مذكور خالص. القرارات قبل 2003 كانت مبنية على الإحساس والتقدير والتخمين، واللي اتستبدل بعدين بـ data الـ CEIP <bdi dir=\"ltr\">(L1, From guesswork to data)</bdi>."
    ],
    [
     "الـ HCI عن التفاعل أو العلاقة بين الـ users والكمبيوتر، مش عن أداء الـ hardware.",
     "صح. ده تعريف الـ HCI اللي في الـ slide <bdi dir=\"ltr\">(L1, What is HCI?)</bdi>.",
     "الـ programming language مجرد item واحد في جزء الـ Computer في الـ pie chart بتاع الـ HCI.",
     "الـ Computer graphic item واحد في جزء الـ Computer؛ والـ HCI بيغطي الـ human والـ computer والـ interaction."
    ],
    [
     "صح. الـ slide بتقول إن الـ HCI هو multidisciplinary field اتوسع من الكمبيوتر لتقريباً كل أشكال الـ IT design <bdi dir=\"ltr\">(L1, What is HCI?)</bdi>.",
     "غلط. الـ slide بتقول التوسع ده بالظبط."
    ],
    [
     "الـ Operating system في جزء الـ Computer.",
     "الـ Interaction design هو الـ item الوحيد في جزء الـ Interaction.",
     "صح. جزء الـ Human فيه communication theory و industrial design و social science و cognitive psychology و human factors <bdi dir=\"ltr\">(L1, The three parts of HCI (pie chart))</bdi>.",
     "الـ Programming language في جزء الـ Computer."
    ],
    [
     "الـ Winograd (1997) عرّفه إنه:<span class=\"ltr\">\"the design of spaces for human communication and interaction\".</span>",
     "صح. الـ slide بتنسب الـ quote ده لـ Sharp و Rogers و Preece (2019) <bdi dir=\"ltr\">(L1, What is interaction design?)</bdi>.",
     "الـ Bishop (1995) هو بتاع الـ marble answering machine.",
     "الـ HCIL هي اللي صممت الـ International Children's Digital Library."
    ],
    [
     "الـ slides بتعرّف الـ usability إنها سهل تتعلمه، و effective في الاستخدام، وممتع.",
     "صح. ده معنى الـ usability في الـ slide تحت هدف \"develop usable products\" <bdi dir=\"ltr\">(L1, Goals of interaction design)</bdi>.",
     "الـ features مش جزء من تعريف الـ usability في الـ slide.",
     "الشكل والألوان مش جزء من التعريف اللي في الـ slide؛ الـ usability معناها سهل تتعلمه، effective في الاستخدام، وبيدّي تجربة ممتعة."
    ],
    [
     "الـ slide بتقول العكس: نشرك الـ users في الـ design process.",
     "صح. الأهداف هي إننا نطوّر products تبقى usable ونشرك الـ users في الـ design process <bdi dir=\"ltr\">(L1, Goals of interaction design)</bdi>.",
     "فكرة الـ invisible interface هدفها إن الـ interface يبقى invisible على قد ما نقدر.",
     "ده مش مذكور في الـ slides."
    ],
    [
     "دي كانت مشكلة جهاز Qualcomm بتاع سواقين التريلات.",
     "صح. ده الشرح اللي في الـ slide <bdi dir=\"ltr\">(L1, Example of bad and good design: elevator controls)</bdi>.",
     "ده وصف الـ vending machine.",
     "الـ slide بتقول إن الناس مش بتغلط نفس الغلطة في الصف اللي فوق."
    ],
    [
     "الزراير الـ color-coded كانت ميزة في ريموت TiVo؛ والـ slide مش بتقول كده عن الـ vending machine.",
     "دي كانت الـ form بتاعة عيادة الدكتور.",
     "صح. في العادي بتحط الفلوس قبل ما تختار <bdi dir=\"ltr\">(L1, Why is this vending machine so bad?)</bdi>.",
     "الرسالة دي كانت في آخر مثال الـ form بتاعة عيادة الدكتور."
    ],
    [
     "صح. وكمان هي سهلة و intuitive وممتعة في الاستخدام <bdi dir=\"ltr\">(L1, Good design: marble answering machine)</bdi>.",
     "ده وصف ريموت TiVo.",
     "ده كان الـ design الأحسن لجهاز Qualcomm بتاع السواقين.",
     "الـ Visual search كان في صفحة الـ search بتاعة الـ ICDL."
    ],
    [
     "اختيار غلط. ده موجود على الـ slide كسبب.",
     "اختيار غلط. ده موجود على الـ slide كسبب.",
     "اختيار غلط. ده موجود على الـ slide كسبب.",
     "صح. الـ Voice control جه بس كاختيار واحد في الـ smart TV dilemma، مش كسبب لـ TiVo <bdi dir=\"ltr\">(L1, Good and bad design: TiVo remote)</bdi>."
    ],
    [
     "ده الـ pecking.",
     "صح. ده الاختيار التاني في الـ slide <bdi dir=\"ltr\">(L1, Dilemma: interacting with a smart TV)</bdi>.",
     "ده الـ voice control.",
     "الـ stylus pen كان في جهاز السواقين."
    ],
    [
     "عدد الزوار (3 مليون) اتذكر للـ design الكويس بتاع الـ ICDL.",
     "صح. ده حكم الـ slide <bdi dir=\"ltr\">(L1, Example case: online book library search)</bdi>.",
     "الـ Visual search كان الميزة الكويسة في الـ ICDL.",
     "الـ mock-ups الاتنين فيهم search box و drop-down بـ by-Title وزرار Go."
    ],
    [
     "كان فيها أكتر من 3 مليون unique visitors والـ visual search هو اللي اتفضّل.",
     "صح. دي الأرقام اللي في الـ slide <bdi dir=\"ltr\">(L1, Example case: International Children's Digital Library (ICDL))</bdi>.",
     "الـ slide بتقول 71%، مش 17%.",
     "ده حصل مع الـ form بتاعة عيادة الدكتور."
    ],
    [
     "صح. خدت 30 دقيقة على الأقل وخلصت بـ \"Internal server error\" <bdi dir=\"ltr\">(L1, Bad user experience: the doctor's office form)</bdi>.",
     "الأرقام معكوسة: في المتوسط 3 مرات لـ 10 أشخاص وجهات على الأقل.",
     "الـ 30 دي الدقايق اللي اتقضت، مش عدد الناس.",
     "الـ 71% هي نسبة عمليات الـ visual search في الـ ICDL."
    ],
    [
     "اختيار غلط. ده مذكور.",
     "اختيار غلط. ده مذكور.",
     "اختيار غلط. ده مذكور.",
     "صح. الاعتبارات المذكورة هي مين، وإيه الـ activities، وفين؛ والتكلفة مش واحدة منهم <bdi dir=\"ltr\">(L1, Design considerations)</bdi>."
    ],
    [
     "الـ Web design واحد من المصطلحات اللي تحت الـ umbrella.",
     "صح. الـ slide بتقول إن الـ interaction design هو الـ umbrella term اللي بيغطي كل دول <bdi dir=\"ltr\">(L1, Which kind of design?)</bdi>.",
     "الـ Graphic design هو design practice بتساهم في الـ ID.",
     "الـ Software design واحد من المصطلحات اللي تحت الـ umbrella."
    ],
    [
     "الـ Ergonomics هي academic discipline.",
     "الـ Informatics هي academic discipline.",
     "صح. الـ design practices هي graphic design و product design و artist-design و industrial design و film industry <bdi dir=\"ltr\">(L1, Relationship between ID, HCI and other fields)</bdi>.",
     "الـ Psychology هي academic discipline."
    ],
    [
     "الـ academic disciplines هي ergonomics و <bdi dir=\"ltr\">psychology/cognitive science</bdi> و informatics و engineering و <bdi dir=\"ltr\">computer science/software engineering</bdi> و social sciences.",
     "الـ design practices هي graphic و product و artist-design و industrial design و film industry.",
     "صح. الـ CSCW متذكرة مع الـ HF والـ cognitive engineering والـ HCI والـ cognitive ergonomics والـ information systems <bdi dir=\"ltr\">(L1, Interaction design and other fields (diagram))</bdi>.",
     "الجزء ده فيه computer graphic و operating system و programming language."
    ],
    [
     "الـ HCI هدفه العكس: إنه يصمم computer systems سهلة وطبيعية و intuitive تسهّل التفاعل بتاع الـ user <bdi dir=\"ltr\">(L1, Objective of HCI)</bdi>.",
     "الـ Security مش مذكورة في أهداف الـ HCI؛ الأهداف عن التصميم للناس وللـ tasks وللبيئات، وتسهيل التفاعل <bdi dir=\"ltr\">(L1, Objective of HCI)</bdi>.",
     "كفاءة الماكينة كانت تركيز الأنظمة القديمة، لما الـ usability مكانتش في دماغ حد. الـ HCI عن تفاعل الـ user، مش عن سرعة الماكينة <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "صح. النهارده نجاح أي system محتاج design يكون user-centric، مركّز على الـ <b>usability</b> وعلى <b>user experience</b> لطيفة (smooth) <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>."
    ],
    [
     "الـ HCI عن التفاعل بين الـ users والكمبيوتر وإزاي نسهّله، مش عن مدى تعقيد الـ code <bdi dir=\"ltr\">(L1, What is HCI?)</bdi>.",
     "صح. الـ HCI هو التفاعل بين الـ user والكمبيوتر، أو <b>العلاقة بين الـ users والـ computer systems</b> <bdi dir=\"ltr\">(L1, What is HCI?)</bdi>.",
     "أداء الـ hardware مش هو التركيز؛ الـ HCI بيدرس البني آدمين (احتياجاتهم وقدراتهم وحدودهم) والتكنولوجيا اللي بتحسّن تفاعلهم مع الكمبيوتر <bdi dir=\"ltr\">(L1, What is HCI?)</bdi>.",
     "الـ HCI دايماً فيه إنسان: هو التفاعل بين الـ <b>user</b> والكمبيوتر، مش كمبيوتر مع كمبيوتر <bdi dir=\"ltr\">(L1, What is HCI?)</bdi>."
    ],
    [
     "ده مش مصطلح من الكورس. في المحاضرة الـ UX مكتوب UX Design (User Experience) <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "الـ U في UX معناها User مش Unified: الـ UX Design (User Experience) بيغطي التجربة الكاملة بتاعة الـ user مع المنتج <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "صح. المحاضرة كاتباه <b>UX Design (User Experience)</b>: بيغطي التجربة الكاملة بتاعة الـ user مع المنتج أو الـ website <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "الـ X معناها Experience مش Execution: الـ UX عن التجربة الكاملة بتاعة الـ user مع المنتج أو الـ website <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>."
    ],
    [
     "ده مش مصطلح من الكورس. المحاضرة كاتبة الـ UI كده: UI Design (User Interface) <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "الـ I معناها Interface: الـ UI design هو الـ interactivity والـ look and feel بتاع شاشة المنتج أو صفحة الـ web <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "صح. المحاضرة كاتباه <b>UI Design (User Interface)</b>: الـ interactivity والـ look and feel بتاع شاشة المنتج أو صفحة الـ web <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "ده خالط المصطلحات ببعض: الـ Experience تبع الـ UX (User Experience)، والـ U معناها User مش Unified <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>."
    ],
    [
     "الـ UI Design فرع من فروع الـ HCI في رسمة الـ hierarchy of fields اللي في المحاضرة، فهو جزء أساسي من الـ HCI <bdi dir=\"ltr\">(L1, HCI in a broader hierarchy of fields)</bdi>.",
     "المحاضرة بتقول إن نجاح أي system النهارده محتاج design مركّز على الـ <b>usability</b>، فالـ usability في قلب الـ HCI <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "صح. الـ Machine learning مش جزء من الـ HCI في الكورس؛ الـ HCI بيتفرع لـ UI design و UX design و interaction design، وتركيزه على الـ usability والـ user experience <bdi dir=\"ltr\">(L1, HCI in a broader hierarchy of fields)</bdi>.",
     "الـ UX Design فرع من فروع الـ HCI في الـ hierarchy اللي في المحاضرة، والـ user experience اللطيفة شرط للنجاح <bdi dir=\"ltr\">(L1, HCI in a broader hierarchy of fields)</bdi>."
    ],
    [
     "الـ HCI مش دراسة الماكينة لوحدها؛ هو التفاعل بين الـ user والكمبيوتر، وكمان بيدرس البني آدمين (احتياجاتهم وقدراتهم وحدودهم) <bdi dir=\"ltr\">(L1, What is HCI?)</bdi>.",
     "أداء الـ algorithms ده موضوع كفاءة software، وده كان تركيز الأنظمة القديمة لما الـ usability مكانتش في دماغ حد؛ الـ HCI عن تفاعل الـ user <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "الـ Networking والـ databases مش جزء من تعريف الـ HCI؛ الـ HCI هو العلاقة بين الـ users والـ computer systems <bdi dir=\"ltr\">(L1, What is HCI?)</bdi>.",
     "صح. الـ HCI هو التفاعل بين الـ user والكمبيوتر، وبيتعامل مع الـ <b>design والـ implementation والـ evaluation</b> بتاع الـ interactive systems اللي الـ users بتوعها بياخدوا أقصى استفادة بسهولة <bdi dir=\"ltr\">(L1, What is HCI?)</bdi>."
    ],
    [
     "ده هدف فعلاً: الـ HCI بيصمم للناس، ومنهم الـ users اللي عندهم احتياجات خاصة زي الأطفال وكبار السن وذوي الإعاقة، وهدفه إنه يسهّل التفاعل مع الكمبيوتر <bdi dir=\"ltr\">(L1, Objectives of HCI; User research)</bdi>.",
     "ده هدف فعلاً: المحاضرة بتقول إن نجاح أي system النهارده محتاج design يكون user-centric و<b>مركّز على الـ usability</b> <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "صح. الـ HCI هدفه العكس: إنه <b>يصمم systems سهلة وطبيعية و intuitive</b> توفّر الوقت وتقلل التكاليف <bdi dir=\"ltr\">(L1, Objectives of HCI)</bdi>. وL1 كمان بتوضح إن الـ features لما تزيد وتزيد بتخلي الـ app يبان معقد.",
     "ده هدف فعلاً: المحاضرة بتقول إن النجاح محتاج user experience لطيفة (smooth)، والـ UX design فرع من فروع الـ HCI <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>."
    ],
    [
     "صح. الـ UI design هو:<span class=\"ltr\">\"interactivity, look and feel of product screen or web page\"</span>أما الـ UX design فهو:<span class=\"ltr\">\"covers a user's <b>overall experience</b> with the product or website\"</span>ده في <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "المحاضرة بتعرّف كل واحد لوحده: الـ UI هو الـ look and feel بتاع الشاشة، والـ UX هو التجربة الكاملة، وهما فرعين منفصلين تحت الـ HCI <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "ولا تعريف فيهم عن الـ coding. الـ UI عن إنك تصمم الحاجات بشكل حلو للشاشة، والـ UX عن التجربة الكاملة وتحديد (dictating) التفاعلات <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "المحاضرة بتوري الـ UI design والـ UX design كفرعين منفصلين من الـ HCI؛ واحد مش بيحل محل التاني <bdi dir=\"ltr\">(L1, HCI in a broader hierarchy of fields)</bdi>."
    ],
    [
     "التركيز على software كفء ده كان طريقة بناء الأنظمة القديمة، لما \"usability was not thought of\"؛ النهارده الـ design لازم يكون user-centric <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "صح. الـ HCI هدفه:<span class=\"ltr\">\"design easy, natural and intuitive computer systems\"</span>والنجاح محتاج design:<span class=\"ltr\">\"focused on usability and pleasant (smooth) user experience\"</span>ده في <bdi dir=\"ltr\">(L1, Objectives of HCI; UI vs UX vs HCI)</bdi>.",
     "الـ process بيبدأ بالـ user research وبيخلص بالـ user interface evaluation؛ والمحاضرة بتقول اشتغل مع الـ users بدل ما تخمّن <bdi dir=\"ltr\">(L1, UI design process; Case studies)</bdi>.",
     "الهدف العكس: systems سهلة وطبيعية و intuitive توفّر الوقت وتقلل التكاليف <bdi dir=\"ltr\">(L1, Objectives of HCI)</bdi>."
    ],
    [
     "صح. الـ 3 components هما:<br>(1) الـ user research<br>(2) الـ <b>design and prototyping of the interface</b><br>(3) الـ user interface evaluation (improvement)<br>ده في <bdi dir=\"ltr\">(L1, UI design process)</bdi>.",
     "الـ Marketing مش واحد من الـ 3 components بتوع الـ UI design process <bdi dir=\"ltr\">(L1, UI design process)</bdi>.",
     "الـ Coding مش مذكور كـ component؛ الـ 3 components هما user research، و design and prototyping، و evaluation <bdi dir=\"ltr\">(L1, UI design process)</bdi>.",
     "الـ Evaluation (improvement) هو الـ component التالت، اللي بييجي بعد الـ design and prototyping، مش بعد الـ user research على طول <bdi dir=\"ltr\">(L1, UI design process)</bdi>."
    ],
    [
     "الـ Animations مش جزء من الـ user research. الـ User research عن إنك تتعلم عن الـ users والـ tasks بتاعتهم قبل ما تصمم <bdi dir=\"ltr\">(L1, User Research)</bdi>.",
     "إنك تختبر الـ interface وتحسّنه ده الـ component التالت، الـ user interface evaluation، مش الـ user research اللي بييجي الأول <bdi dir=\"ltr\">(L1, UI Design Process)</bdi>.",
     "الـ Coding مش مذكور في الـ UI design process خالص. الـ components بتوعه هما user research، و design and prototyping، و evaluation <bdi dir=\"ltr\">(L1, UI Design Process)</bdi>.",
     "صح. في الـ user research بتتعلم عن الـ <b>users</b> (مهاراتهم، واللي بيشتتهم، واحتياجاتهم الخاصة) والـ <b>tasks</b> اللي بيحاولوا يخلّصوها، عشان الـ design يتبني عليهم <bdi dir=\"ltr\">(L1, User Research)</bdi>."
    ],
    [
     "المحاضرة بتذكر نتيجة من نوع عكس كده: الـ users فضّلوا الـ <b>visual</b> search، اللي اتستخدم في 71% من عمليات البحث <bdi dir=\"ltr\">(L1, Example Case)</bdi>.",
     "صح. صفحة البحث بتاعة الـ ICDL اللي صممها الـ HCIL كانت design كويس وزارها أكتر من 3 مليون unique visitor، والـ <b>visual search كان مفضّل عند الـ users (71% من عمليات البحث)</b> <bdi dir=\"ltr\">(L1, Example Case)</bdi>.",
     "مفيش حاجة في المحاضرة بتأيد ده. الـ visual search الـ interactive بتاع الـ ICDL كان الطريقة المفضّلة للبحث <bdi dir=\"ltr\">(L1, Example Case)</bdi>.",
     "المحاضرة بتقدّم الـ ICDL كـ design كويس الـ users حبوه، والـ HCI هدفه systems سهلة وطبيعية و intuitive <bdi dir=\"ltr\">(L1, Objective of HCI)</bdi>."
    ],
    [
     "صح. المحاضرة بتقول إن هدفنا إننا نساعد البني آدمين <b>يحسّوا إنهم بيتفاعلوا مع الـ task مباشرة</b> والـ interface يختفي في نص التفاعل ده <bdi dir=\"ltr\">(L1, Invisible Interface)</bdi>.",
     "كلمة <bdi dir=\"ltr\">\"Invisible\"</bdi> مش معناها إنك تخبي الـ functions. معناها إن الـ users بيقضوا وقت قليل مركزين على الـ interface وبيركزوا على الـ task بتاعتهم <bdi dir=\"ltr\">(L1, Invisible Interface)</bdi>.",
     "الـ prompts اللي على طول بتشد الانتباه للـ interface، أما الـ invisible interface فهو اللي الـ user بينساه، زي حكم الماتش اللي محدش واخد باله منه <bdi dir=\"ltr\">(L1, Human-Computer or Human-Task interaction)</bdi>.",
     "الـ input الكتير بيخلي الـ user يفكر في الأداة. والمحاضرة بتقول إن الـ user المفروض يفكر في الـ task مش في الأداة <bdi dir=\"ltr\">(L1, Invisible Interface)</bdi>."
    ],
    [
     "الـ Installation مش واحد من الـ components. التلاتة هما user research، و design and prototyping، و user interface evaluation <bdi dir=\"ltr\">(L1, UI Design Process)</bdi>.",
     "الـ Marketing مش جزء من الـ UI design process. الـ 3 components بتوعه هما user research، و design and prototyping، و evaluation <bdi dir=\"ltr\">(L1, UI Design Process)</bdi>.",
     "صح. الـ 3 components المتنصوح بيهم هما:<br>(1) الـ user research<br>(2) الـ design and prototyping of the interface<br>(3) الـ <b>user interface evaluation (improvement)</b><br>ده في <bdi dir=\"ltr\">(L1, UI Design Process)</bdi>.",
     "الـ Data entry مش component في الـ UI design process؛ الـ component التالت هو الـ user interface evaluation <bdi dir=\"ltr\">(L1, UI Design Process)</bdi>."
    ],
    [
     "صح. الـ slide بتقول:<span class=\"ltr\">\"<b>The user should think about the task rather than thinking about the tool</b>\"</span>ده في <bdi dir=\"ltr\">(L1, Invisible Interface)</bdi>.",
     "الهدف العكس: الـ users المفروض يقضوا وقت قليل مركزين على الـ interface ويركزوا على الـ task بدل كده <bdi dir=\"ltr\">(L1, Invisible Interface)</bdi>.",
     "إنك تتشيك على الـ updates ده انتباه للأداة. في الـ invisible interface الـ user بينسى الـ interface وبيشتغل على الـ task <bdi dir=\"ltr\">(L1, Human-Computer or Human-Task interaction)</bdi>.",
     "الزراير والـ menus دي الأداة. المحاضرة عايزة الـ users يركزوا على الـ task اللي بيحاولوا يخلّصوها، مش على الـ interface <bdi dir=\"ltr\">(L1, Invisible Interface)</bdi>."
    ],
    [
     "الـ HCI مش عن تصميم الـ hardware. هو التفاعل (العلاقة) بين الـ users والـ computer systems، وبيتعامل مع الـ design والـ implementation والـ evaluation بتاع الـ <b>interactive systems</b> <bdi dir=\"ltr\">(L1, What is HCI?)</bdi>.",
     "صح. الـ HCI هو <b>التفاعل بين الـ user والكمبيوتر</b>، أو العلاقة بين الـ users والـ computer systems. بيتعامل مع الـ design والـ implementation والـ evaluation بتاع الـ interactive systems، زي الـ GUIs والـ web interfaces <bdi dir=\"ltr\">(L1, What is HCI? / Objective of HCI)</bdi>."
    ],
    [
     "صح. الـ HCI عن التفاعل بين الـ user والكمبيوتر، ومن أهدافه '<b>How to make the user interaction with computer easier?</b>' عن طريق إننا نصمم systems سهلة وطبيعية و intuitive <bdi dir=\"ltr\">(L1, What is HCI? / Objective of HCI)</bdi>.",
     "أهداف الـ HCI في المحاضرة متمركزة حوالين إننا نسهّل تفاعل الـ user مع الكمبيوتر، والـ HCI بيدرس تكنولوجيا الكمبيوتر اللي ممكن تحسّن التفاعل بين الـ users والكمبيوتر <bdi dir=\"ltr\">(L1, Objective of HCI)</bdi>."
    ],
    [
     "صح. المحاضرة بتقول إن نجاح أي computer system النهارده محتاج الـ design يبقى <b>user-centric ومركّز على الـ usability</b> وعلى user experience سلسة، والـ HCI هدفه systems سهلة وطبيعية و intuitive واستخدام efficient للـ interfaces <bdi dir=\"ltr\">(L1, UI vs UX vs HCI / Objective of HCI)</bdi>.",
     "المحاضرة بتقول العكس: الـ systems الأولانية كانت بتتجاهل الـ usability، بس النهارده النجاح محتاج design مركّز على الـ usability، والـ HCI هدفه استخدام سهل و efficient <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>."
    ],
    [
     "أهداف الـ HCI عن إننا نسهّل تفاعل الـ user بـ systems سهلة وطبيعية و intuitive، والنجاح محتاج design مركّز على الـ <b>usability</b>. الـ Privacy والـ security بيظهروا بس كقاعدة للتعامل مع data الـ users في الـ research <bdi dir=\"ltr\">(L1, Objective of HCI; L5, Privacy and Security)</bdi>.",
     "صح. أهداف الـ HCI إننا نسهّل تفاعل الـ user مع الكمبيوتر ونصمم systems سهلة وطبيعية و intuitive؛ والنجاح محتاج design يبقى user-centric و<b>مركّز على الـ usability</b> <bdi dir=\"ltr\">(L1, Objective of HCI / UI vs UX vs HCI)</bdi>."
    ],
    [
     "صح. في الـ hierarchy بتاع المجالات، الـ <b>Engineering + Psychology</b> بيكوّنوا الـ Human Factors Engineering، والـ HCI فرع منه، والـ HCI بيتفرع لـ UI و UX و interaction <b>design</b>. والـ HCI كمان بيدرس البني آدمين (احتياجاتهم وقدراتهم وحدودهم) وتكنولوجيا الكمبيوتر <bdi dir=\"ltr\">(L1, HCI in a broader hierarchy of fields)</bdi>.",
     "المحاضرة حاطة الـ HCI تحت الـ Human Factors Engineering (Engineering + Psychology)، وبتقول إن الـ HCI بيتعامل مع design الـ interactive systems، وإنه بيدرس البني آدمين وتكنولوجيا الكمبيوتر الاتنين، فهو فعلاً واخد من التلاتة <bdi dir=\"ltr\">(L1, HCI in a broader hierarchy of fields / What is HCI?)</bdi>."
    ],
    [
     "الـ HCI هدفه العكس. من أهداف الـ HCI إنه يسهّل التفاعل عن طريق تصميم systems <b>سهلة وطبيعية و intuitive</b> بتوفر الوقت وبتقلل التكاليف <bdi dir=\"ltr\">(L1, Objective of HCI)</bdi>.",
     "صح. المحاضرة بتقول إن الـ HCI لازم يسهّل تفاعل الـ user مع الكمبيوتر ويصمم systems <b>سهلة وطبيعية و intuitive</b> عشان توفر الوقت وتقلل التكاليف، مش systems معقدة <bdi dir=\"ltr\">(L1, Objective of HCI)</bdi>."
    ],
    [
     "واحد من أهداف الـ HCI المذكورة هو <b>designing web interfaces</b>، فالـ HCI واضح إنه بينطبق على الـ web design <bdi dir=\"ltr\">(L1, Objective of HCI)</bdi>.",
     "صح. المحاضرة بتذكر <b>designing web interfaces</b> كهدف من أهداف الـ HCI، جنب تصميم الـ GUIs <bdi dir=\"ltr\">(L1, Objective of HCI)</bdi>. والـ guidelines بتاعة الـ forms والـ layout والـ navigation لصفحات الويب كمان جزء من الكورس <bdi dir=\"ltr\">(L9, L10)</bdi>."
    ],
    [
     "صح. ده تعريف المحاضرة: الـ <b>UX Design</b> (User Experience) بيغطي التجربة الكاملة بتاعة الـ user مع الـ product أو الـ website <bdi dir=\"ltr\">(L1, UI vs UX)</bdi>.",
     "الجملة دي هي تعريف الـ slide نفسها للـ UX Design. الـ <b>UI Design</b> هو اللي بيتكلم عن الـ interactivity والـ look and feel بتاع شاشة الـ product أو صفحة الويب <bdi dir=\"ltr\">(L1, UI vs UX)</bdi>."
    ],
    [
     "صح. المحاضرة بتوري 3 أجزاء بيتقابلوا في الـ HCI: الـ <b>User</b> (قدراته العقلية والجسدية)، والـ <b><bdi dir=\"ltr\">Computer&nbsp;/&nbsp;Machine</bdi></b> (أجهزة الـ <bdi dir=\"ltr\">input/output</bdi>)، والـ <b>Interaction</b> (الـ interfaces والـ HCI patterns والـ design والـ usability evaluation) <bdi dir=\"ltr\">(L1, What is HCI)</bdi>.",
     "الـ figure بتاع الـ HCI في المحاضرة فيه الـ 3 أجزاء دول بالظبط: الـ User، والـ <bdi dir=\"ltr\">Computer&nbsp;/&nbsp;Machine</bdi>، والـ Interaction اللي بينهم <bdi dir=\"ltr\">(L1, What is HCI)</bdi>."
    ],
    [
     "الكورس بيطبّق الـ HCI على حاجات أكتر بكتير من الـ desktops: جهاز الـ touch-screen بتاع Qualcomm لسواقين التريلات (L1)، وأنشطة تصميم mobile app <bdi dir=\"ltr\">(L1, Activity)</bdi>، والملاحظة إن الفرق بين الـ HCI والـ human factors engineering بيقل لأن <b>أجهزة أكتر وأكتر بقت computerized</b> (L1).",
     "صح. الـ HCI بيغطي كل الأجهزة الـ computerized. المحاضرة بتقول إن <b>أجهزة أكتر وأكتر بقت computerized</b> <bdi dir=\"ltr\">(L1, HCI in a broader hierarchy)</bdi>، والكورس بيستخدم أمثلة زي جهاز الـ touch-screen بتاع Qualcomm لسواقين التريلات و mobile app لمحبين الكورة (L1)."
    ]
   ],
   "extra": [
    [
     "صح. المحاضرة بتقول إن الـ HCI بيتعامل مع الـ Design والـ Implementation والـ Evaluation بتاع الـ interactive systems.",
     "الـ HCI بيدرس التفاعل بين الـ users والكمبيوتر، مش الـ supply chain بتاع الـ hardware.",
     "دي أنشطة business، مش الـ 3 أنشطة اللي المحاضرة بتذكرها للـ HCI.",
     "دي تفاصيل visual؛ الـ HCI بيغطي الـ design والـ implementation والـ evaluation كله للـ interactive systems."
    ],
    [
     "الـ Industrial Design واحد من الـ 3 فروع بتوع الـ Human Factors Engineering.",
     "صح. الـ UX Design متفرع من الـ HCI (الـ HCI بيتقسم لـ UI و UX و Interaction design)، مش من الـ Human Factors Engineering مباشرة.",
     "الـ HCI واحد من الـ 3 فروع بتوع الـ Human Factors Engineering.",
     "الـ Product Design واحد من الـ 3 فروع بتوع الـ Human Factors Engineering."
    ],
    [
     "النصّين مقلوبين: المحاضرة بتقول إن الفجوة بتقل، عشان أجهزة أكتر (مش أقل) بقت computerized <bdi dir=\"ltr\">(L1, HCI hierarchy)</bdi>.",
     "صح. الفرق بـ<b>يقل</b>، عشان أجهزة أكتر بقت computerized."
    ],
    [
     "العكس هو الصح: الـ UX بيحدد (dictates) والـ HCI بيفهم.",
     "الـ look and feel ده الـ UI design. الـ UX هو التجربة الكاملة والـ HCI عن فهم التفاعلات.",
     "صح. المحاضرة بتقول إن الـ UX عن تحديد (dictating) التفاعلات، والـ HCI في الأساس عن فهم التفاعل بين البني آدمين والكمبيوتر.",
     "أجهزة الـ <bdi dir=\"ltr\">input/output</bdi> هي جزء الـ <bdi dir=\"ltr\">\"computer\"</bdi> بس. الـ HCI بيغطي كمان الـ user والـ interaction."
    ],
    [
     "لسه محدش بيعمل design أو prototype؛ الفريق بيتعلم عن الـ users.",
     "الـ Evaluation بيختبر ويحسّن design موجود؛ هنا لسه مفيش design.",
     "الـ Implementation مش واحد من الـ 3 أجزاء بتوع الـ UI design process، ومفيش code بيتكتب.",
     "صح. الـ User research معناه إنك تتعلم عن الـ users (مهاراتهم، اللي بيشتتهم، الاحتياجات الخاصة زي كبار السن) والـ previous research عن قدرات الإنسان وإدراكه."
    ],
    [
     "صح. الأهداف هي التصميم للناس، وللـ tasks، وللبيئات اللي الـ users عايشين وشغالين فيها (زي organization).",
     "التصميم للبيئة مذكور صراحةً كواحد من أهداف الـ HCI."
    ],
    [
     "صح. دي فكرة الـ human-task interaction: الـ user عايز يخلّص task والـ system مجرد وسيلة.",
     "الفكرة عكس كده: الـ user المفروض يفكر في الـ task مش في الأداة.",
     "المثال مش نقد لـ Zoom؛ هو بيوضح إن الـ users بيتفاعلوا مع الـ task.",
     "المثال عن الـ task والناس، مش عن الـ hardware."
    ],
    [
     "جزء الـ User عن القدرات العقلية والجسدية.",
     "صح. جزء الـ Interaction بيغطي الـ interfaces والـ HCI patterns والـ design والـ usability evaluation.",
     "جزء الـ <bdi dir=\"ltr\">Computer/Machine</bdi> عن أجهزة الـ <bdi dir=\"ltr\">input/output</bdi>.",
     "الـ Human Factors Engineering هو المجال الأب للـ HCI، مش واحد من أجزاءه التلاتة."
    ],
    [
     "تشبيه الحكم معناه العكس.",
     "صح. زي الحكم، الـ interface بيبقى ناجح لما <b>محدش ياخد باله منه</b>، عشان الـ users يركزوا على الـ task (الـ invisible interface)."
    ],
    [
     "الـ invisible interface بيخلي الـ users يركزوا على الـ task. الـ form ده بيخلي الـ user يتخانق مع الأداة.",
     "إنه يطلب نفس الداتا كذا مرة وبعدين يفشل ده معناه إن الـ users محدش فهمهم.",
     "صح. المحاضرة بتدي الـ form ده كمثال لـ UX وحش: متكرر، وبطيء، وبيخلص بـ error.",
     "الـ Industrial design فرع منفصل؛ المثال ده عن user experience وحشة في web form."
    ],
    [
     "الزراير الصغيرة كانت المشكلة في النسخة الأولى.",
     "المحاضرة مذكرتش voice input؛ الـ redesign استخدم شاشة.",
     "لو فيه keys أكتر، ده معناه targets أصغر كمان للإيدين اللي لابسة جوانتيات.",
     "صح. الـ design الأحسن كان touch screen كبيرة مع stylus pen."
    ],
    [
     "صح. ده تعريف المحاضرة للـ bloatware.",
     "ده وصف الـ CEIP، اللي Microsoft استخدمته عشان تستبدل التخمين بالـ data.",
     "دي الـ adaptive (personalized) menu.",
     "إن اتنين toolbars أو أكتر يشاركوا سطر واحد ده الـ rafted toolbar، واحدة من mechanisms الـ Office 2000. الـ Bloatware هو منتج فيه features كتير زيادة عن اللزوم أو ببساطة حاجات كتير أوي <bdi dir=\"ltr\">(L1, Full-featured systems)</bdi>."
    ],
    [
     "دي الـ adaptive (personalized) menu.",
     "صح. الـ Rafted toolbars بتحط اتنين toolbars أو أكتر على سطر واحد، وفيه algorithm بيتوقع الزراير الأقل استخدام وبينقلها لـ overflow area <bdi dir=\"ltr\">(L1, Office 2000 mechanisms)</bdi>.",
     "الـ toolbars فضلت موجودة؛ بس اتشاركت سطر وخبّت شوية زراير.",
     "المحاضرة مقالتش كده؛ استخدام الـ keyboard كان finding من الـ CEIP."
    ],
    [
     "صح. الـ customization مكانش سهل ولا دقيق، فالآليات دي اتقفلت by default بعدين.",
     "المحاضرة بتقول إنها فشلت واتقفلت by default."
    ],
    [
     "ده مذكور كنتيجة لزيادة الـ features.",
     "ده مذكور كنتيجة لزيادة الـ features.",
     "صح. اللي حصل العكس: مع Office <bdi dir=\"ltr\">97–2003</bdi> الناس حسّت إنها متحكمة <b>أقل</b>.",
     "ده مذكور كنتيجة لزيادة الـ features."
    ],
    [
     "الـ CEIP مكانش بيجمع أسامي ولا emails: الـ usage والـ hardware data بتاعته كانت anonymous، من المستخدمين اللي اشتركوا عن طريق بالونة \"Help make Office better\" <bdi dir=\"ltr\">(L1, From guesswork to data)</bdi>.",
     "المحاضرة مذكرتش فيديو؛ الـ CEIP جمع usage و hardware data.",
     "رأي الصحافة كان جزء من المشكلة، مش data من الـ CEIP.",
     "صح. الـ balloon سجّلت الـ users والـ CEIP جمع usage و hardware data بشكل anonymous."
    ],
    [
     "صح. الفريق عرف إن فيه commands بتتستخدم 7x أكتر بالـ keyboard من الماوس.",
     "\"الضعف\" مرتبط بإن الـ short menus الغلط خلّت الـ scanning ياخد ضعف الوقت، مش باستخدام الـ keyboard.",
     "الـ 70 دي نسبة data الـ Word و Outlook اللي اترمت.",
     "الـ 1.3 مرتبطة بالـ 1.3+ billion sessions، مش باستخدام الـ keyboard."
    ],
    [
     "مااحتفظوش بيها كلها: جالهم data من Word وOutlook كتير لدرجة إن 70% منها اترمى <bdi dir=\"ltr\">(L1, From guesswork to data)</bdi>.",
     "صح. جالهم data من Word و Outlook كتير لدرجة إن <b>70% منها اترمى</b>."
    ],
    [
     "الـ Office case وضّح إن features كتير أوي بتودي لـ bloatware.",
     "صح. دي القاعدة اللي طلعت من الـ adaptive menus والـ rafted toolbars، لما التوقعات الغلط خلّت الـ scanning ياخد ضعف الوقت.",
     "فريق Office بعد عن التخمين وراح للـ data.",
     "ده حل الـ Qualcomm truckers، مش درس الـ auto-customization."
    ],
    [
     "صح. دي من المشاكل المذكورة لـ Office <bdi dir=\"ltr\">97–2003</bdi>.",
     "المحاضرة بتذكر المشاكل دي بالظبط لـ Office <bdi dir=\"ltr\">97–2003</bdi>."
    ],
    [
     "غلط. تعريفهم هو <span class=\"ltr\">\"Designing interactive products to support the way people communicate and interact in their everyday and working lives.\"</span>",
     "غلط. الباحث Bishop سنة 1995 ده بتاع الـ marble answering machine، مش تعريف للـ interaction design.",
     "صح. الباحث Winograd سنة 1997 عرّف الـ interaction design إنه تصميم مساحات للتواصل والتفاعل بين البشر.",
     "غلط. الباحث Knapp et al. سنة 2016 ده مصدر الـ Google Design Sprints (في المحاضرة التانية)."
    ],
    [
     "صح. جزء الـ Interaction في الـ pie chart فيه الـ Interaction design.",
     "غلط. جزء الـ Human فيه الـ Communication theory والـ Industrial design والـ Social science والـ Cognitive psychology والـ Human factors.",
     "غلط. جزء الـ Computer فيه الـ Computer graphic والـ Operating system والـ Programming language.",
     "غلط. هو مكتوب تحت جزء الـ Interaction."
    ],
    [
     "غلط. الـ Human factors في جزء الـ Human.",
     "غلط. الـ Communication theory في جزء الـ Human.",
     "غلط. الـ Interaction design هو جزء الـ Interaction.",
     "صح. جزء الـ Computer فيه الـ Computer graphic والـ Operating system والـ Programming language."
    ],
    [
     "غلط. جزء الـ Interaction فيه الـ Interaction design بس.",
     "صح. الـ Programming language في جزء الـ Computer، وجزء الـ Interaction فيه الـ Interaction design بس."
    ],
    [
     "غلط. جزء الـ User بيتوصف بالقدرات العقلية والجسدية.",
     "صح. جزء الـ <bdi dir=\"ltr\">Computer&nbsp;/&nbsp;Machine</bdi> هو أجهزة الـ <bdi dir=\"ltr\">input/output</bdi>.",
     "غلط. جزء الـ Interaction هو الـ interfaces والـ HCI patterns والـ design والـ usability evaluation.",
     "غلط. الـ Task مش من الـ 3 أجزاء؛ الأجزاء هي الـ User والـ Computer والـ Interaction."
    ],
    [
     "غلط. دي أول حاجة الـ HCI بيدرسها.",
     "غلط. دي تاني حاجة الـ HCI بيدرسها.",
     "صح. المحاضرة ذكرت البني آدمين والـ computer technologies وطرق وتفضيلات وصعوبات الـ users، وتكلفة تصنيع الـ hardware مش منهم.",
     "غلط. دي تالت حاجة الـ HCI بيدرسها."
    ],
    [
     "غلط. المحاضرة بتقول إن الـ HCI مجال multidisciplinary، مش مجال واحد.",
     "صح. الـ HCI هو multidisciplinary field of study بيركز على تصميم الـ computer technology والتفاعل بين البني آدمين والكمبيوتر."
    ],
    [
     "غلط. الـ features الكتير بتوصل للـ bloatware، والمحاضرة بتنتقده.",
     "غلط. الهدف عكس كده، إن الـ interface محدش ياخد باله منه.",
     "غلط. الـ User research component في الـ design process، مش حاجة نستبدلها.",
     "صح. الـ systems السهلة والطبيعية والـ intuitive بتسهّل التفاعل عشان نوفر وقت ونقلل التكلفة."
    ],
    [
     "صح. الاتنين مذكورين في أهداف الـ HCI.",
     "غلط. المحاضرة ذكرت الاتنين كأهداف للـ HCI."
    ],
    [
     "صح. الـ Pecking إنك تكتب على grid keyboard بالريموت.",
     "غلط. ده الـ Swiping، الطريقة التانية.",
     "غلط. ده الـ Voice control، الطريقة التالتة.",
     "غلط. ده الـ design الأحسن لجهاز Qualcomm بتاع السواقين."
    ],
    [
     "غلط. الـ slide بتعرض الـ pecking والـ swiping والـ voice control من غير ما تختار واحدة.",
     "صح. الـ smart TV dilemma سؤال للمناقشة، والـ slide مش بتدّي إجابة."
    ],
    [
     "غلط. كلمة invisible بتوصف الـ interface الكويس اللي محدش بياخد باله منه.",
     "صح. الصحافة سمّت الـ Office كلمة \"bloated\".",
     "غلط. كلمة rafted دي اسم الـ toolbars بتاعة Office 2000 اللي بتتشارك سطر واحد.",
     "غلط. كلمة personalized اسم تاني للـ adaptive menus بتاعة Office 2000."
    ],
    [
     "صح. الـ adaptive (personalized) menu بتعرض list قصيرة بالـ commands الأكتر احتمال، والـ chevron بيفتحها كاملة.",
     "غلط. المحاضرة وصفت الـ adaptive (personalized) menus بالظبط كده."
    ],
    [
     "غلط. فترة Office <bdi dir=\"ltr\">97–2003</bdi> هي اللي اتسمّت bloated، والحاجات دي من Office 2000.",
     "غلط. الـ Office 2003 هو اللي قدّم الـ CEIP.",
     "صح. الـ adaptive menus والـ rafted toolbars هم آليات Office 2000.",
     "غلط. الـ Office 2007 اتصمم من الـ usage data بتاعة الـ CEIP."
    ],
    [
     "غلط. الـ Office 2000 قدّم الـ adaptive menus والـ rafted toolbars.",
     "غلط. الـ Office 2007 استخدم الـ data اللي الـ CEIP جمعها.",
     "غلط. قبل 2003 القرارات كانت في الغالب تخمين.",
     "صح. الـ Office 2003 قدّم الـ CEIP بالـ balloon اللي مكتوب فيها <bdi dir=\"ltr\">\"Help make Office better\"</bdi>."
    ],
    [
     "غلط. المحاضرة بتقول إن الـ data كانت anonymous.",
     "صح. الـ CEIP جمع usage data و hardware data مجهولة الهوية (anonymous)."
    ],
    [
     "غلط. نسبة <bdi dir=\"ltr\">71%</bdi> دي نسبة البحث بالـ visual search في الـ ICDL.",
     "صح. اترمى <bdi dir=\"ltr\">70%</bdi> من data الـ Word والـ Outlook.",
     "غلط. رقم 30 ده عدد درجات الرمادي اللي البني آدم بيفرّق بينها.",
     "غلط. رقم 7 جه في إن commands بتتستخدم 7x أكتر بالـ keyboard، مش نسبة data اترمت."
    ],
    [
     "غلط. دي حاجة اتعلموها من الـ data.",
     "غلط. دي حاجة اتعلموها من الـ data.",
     "غلط. دي حاجة اتعلموها من الـ data.",
     "صح. الـ data كانت anonymous، واللي اتعلموه كان عن الـ commands وترتيبها والـ keyboard ضد الماوس وعدد الـ documents المفتوحة وحجم الشاشات."
    ],
    [
     "غلط. الـ tasks هي اللي الـ users عايزين يعملوه، زي الشرا أونلاين.",
     "صح. التعلم عن الـ users بيشمل مهاراتهم والحاجات اللي بتشتتهم واحتياجاتهم الخاصة (الأطفال وكبار السن وذوي الإعاقة).",
     "غلط. الـ previous research بند لوحده عن قدرات الإنسان وحدوده وإدراكه.",
     "غلط. الـ Design and prototyping هو تاني component في الـ process، مش جزء من الـ user research."
    ],
    [
     "غلط. الـ Microsoft دي بتاعة حالة الـ Office.",
     "غلط. الـ Qualcomm عملت الجهاز بتاع السواقين.",
     "غلط. الـ Google جت في المحاضرة التانية (الـ Design Sprints والـ UCD process).",
     "صح. الـ HCIL (الـ Human-Computer Interaction Lab بتاع University of Maryland) هو اللي صممها."
    ],
    [
     "غلط. ده درس الـ adaptive menus والـ rafted toolbars بتوع Office 2000.",
     "صح. عنوان الـ slide هو <bdi dir=\"ltr\">\"User research is important\"</bdi>، والـ research لقى إن السواقين إيديهم كبيرة ولابسين جوانتي.",
     "غلط. ده درس الـ vending machine.",
     "غلط. دي حالة برامج الـ Office الكاملة."
    ],
    [
     "صح. دي واحدة من الـ design considerations في المحاضرة.",
     "غلط. المحاضرة ذكرت ده كـ design consideration."
    ],
    [
     "صح. المحاضرة قالت كده بالظبط عن الـ interaction design كـ umbrella term.",
     "غلط. المحاضرة قالت كده صراحة."
    ],
    [
     "غلط. الـ Graphic design من الـ design practices.",
     "غلط. الـ Artist-design من الـ design practices.",
     "صح. الـ academic disciplines هي الـ Psychology والـ Social Sciences والـ Computing Sciences والـ Engineering والـ Ergonomics والـ Informatics.",
     "غلط. الـ Industrial design من الـ design practices."
    ],
    [
     "صح. الـ HCI بيتفرع لـ UI Design و UX Design و Interaction design.",
     "غلط. الـ Human Factors Engineering بيتفرع لـ Industrial Design و HCI و Product Design.",
     "غلط. الـ Product Design أخو الـ HCI تحت الـ Human Factors Engineering.",
     "غلط. الـ Psychology مع الـ Engineering بيطلّعوا الـ Human Factors Engineering."
    ]
   ]
  },
  "2": {
   "notes": [
    {
     "h": "الـ interaction design فيه إيه؟",
     "pts": [
      "الـ interaction design <b>عبارة عن process</b>:",
      "بيركز على <b>اكتشاف الـ requirements</b>، و<b>التصميم</b> اللي يحقق الـ requirements دي، و<b>عمل prototypes</b>، و<b>تقييمها (evaluating)</b>.",
      "بيركز على <b>الـ users وأهدافهم</b>.",
      "بيشمل إزاي <b>توازن بين الـ requirements اللي بتتعارض مع بعض</b>.",
      "<b>إنك تطلّع alternatives وتختار من بينها ده المفتاح.</b>"
     ]
    },
    {
     "h": "افتكر: الـ interaction design process",
     "pts": [
      "الـ interaction design process فيه <b>3 components</b>:<br>(1) الـ <b>User research</b><br>(2) الـ <b>Design and prototyping</b><br>(3) الـ <b>Evaluation (improvement)</b>.",
      "الـ User research معناه <b>إنك تشتغل مع الـ users بدل ما تخمّن</b> (<b>user-centric design</b>). تجاهل الـ user research حاجة منتشرة. دخّل الـ users عشان القرارات تبقى مبنية على الواقع مش على التخمين.",
      "الـ User research: يعني <b>invisible interfaces</b> (<b>task-oriented design</b>)."
     ]
    },
    {
     "h": "الـ User-centered design",
     "pts": [
      "زمان كنا بنصمم الـ systems عشان تحقق <b>functional specification</b> معينة.",
      "الـ <b>User-centered design</b> هو design بياخد احتياجات الـ user في الاعتبار في <b>كل خطوة</b>."
     ]
    },
    {
     "h": "الـ double diamond of design",
     "pts": [
      "الـ <b>double diamond of design</b> فيه 4 phases:<span class=\"ltr\"><b>Discover</b> → <b>Define</b> → <b>Develop</b> → <b>Deliver</b></span>• الـ <b>Discover</b>: فهم للمشكلة (insight into the problem).<br>• الـ <b>Define</b>: المنطقة اللي هنركز عليها.<br>• الـ <b>Develop</b>: حلول محتملة.<br>• الـ <b>Deliver</b>: حلول شغالة فعلاً.",
      "الرسمة: 2 diamonds جنب بعض. الـ diamond الأولانية بتبدأ من نقطة اسمها <b>Problem</b>، وبتوسع في الـ Discover وبتضيق في الـ Define لحد نقطة اسمها <bdi dir=\"ltr\"><b>Problem Definition</b> / <b>Design Brief</b></bdi>.",
      "الـ diamond التانية بتبدأ من النقطة دي، وبتوسع في الـ Develop وبتضيق في الـ Deliver لحد نقطة اسمها <b>Solution</b>."
     ],
     "figH": {
      "double-diamond": "الـ double diamond بمراحله الأربعة: Discover و Define و Develop و Deliver"
     }
    },
    {
     "h": "الـ 4 basic activities بتوع الـ interaction design",
     "pts": [
      "الـ 4 basic activities بتوع الـ interaction design:<br>(1) الـ <b>Discovering requirements</b><br>(2) الـ <b>Designing alternatives</b><br>(3) الـ <b>Prototyping alternative designs</b><br>(4) الـ <b>Evaluating product and its user experience throughout</b>، يعني تقييم المنتج والـ user experience بتاعته طول الوقت."
     ]
    },
    {
     "h": "الـ simple interaction design lifecycle model",
     "pts": [
      "الـ lifecycle model البسيط ده <b>مثال على user-centered design approach</b>.",
      "الرسمة: الـ process بيدخل من <b>Discovering requirements</b>. وبين الـ Discovering requirements والـ <b>Designing alternatives</b> فيه أسهم رايحة جاية في الاتجاهين.",
      "من الـ Designing alternatives فيه سهم رايح للـ <b>Prototyping</b>، والـ Prototyping ليه سهم راجع للـ Designing alternatives.",
      "ومن الـ Prototyping فيه سهم رايح للـ <b>Evaluating</b>.",
      "من الـ Evaluating فيه أسهم راجعة للـ Discovering requirements وللـ Designing alternatives، وسهم واحد بيطلع برة الـ cycle للـ <b>Final product</b>."
     ],
     "figH": {
      "id-lifecycle": "دورة حياة بسيطة للـ interaction design، خطوة بخطوة"
     }
    },
    {
     "h": "فيه lifecycle model تاني، هو Google Design Sprints",
     "pts": [
      "فيه lifecycle model تاني، هو <b>Google Design Sprints</b> (<b>Knapp et al., 2016</b>).",
      "الـ Google Design Sprint فيه 5 steps:<span class=\"ltr\">(1) <b>Unpack</b> → (2) <b>Sketch</b> → (3) <b>Decide</b> → (4) <b>Prototype</b> → (5) <b>Test</b></span>",
      "الـ steps بتعمل cycle اسمها <b>Iterate</b>، وبعد الـ Test بترجع للـ Unpack تاني:<span class=\"ltr\">Unpack → Sketch → Decide → Prototype → Test → Unpack</span>",
      "المصدر: Google Design Sprints (used courtesy of Agile Marketing)."
     ],
     "figH": {
      "design-sprint": "الـ Google Design Sprints: خمس خطوات في دايرة"
     }
    },
    {
     "h": "الـ Design life cycle (حسب Joyner)",
     "pts": [
      "الـ design life cycle بتاع Joyner هو <b>iterative process فيه 4 phases</b>، وبعد الـ Evaluation بترجع للـ Need finding:<span class=\"ltr\"><b>Need finding</b> → <b>Design alternative</b> → <b>Prototyping</b> → <b>Evaluation</b> → Need finding</span>"
     ],
     "figH": {
      "joyner-cycle": "دورة حياة التصميم عند Joyner"
     }
    },
    {
     "h": "الـ User-centered design process (Google)",
     "pts": [
      "الـ process بيمشي كده، والـ iteration هو الأساس:<span class=\"ltr\"><b>Understand → Specify → Design → Evaluate</b></span>",
      "• الـ <b>Understand</b>: الـ users بيجرّبوا المنتج إزاي (research كتير).<br>• الـ <b>Specify</b>: أهم user problem محتاجين نحلها.<br>• الـ <b>Design</b>: حلول، وبعدين نبدأ نبني.<br>• الـ <b>Evaluate</b>: نختبر مع users حقيقيين."
     ],
     "figH": {
      "google-ucd": "الـ user-centered design process بتاعة Google"
     }
    },
    {
     "h": "فين الـ \"user research\"؟",
     "pts": [
      "كل من Joyner و Google مش بيدّوه خطوة لوحده لأنه <b>جزء أساسي من كل مرحلة</b>، وعشان محدش يفتكره خطوة بتتعمل مرة واحدة في الأول.",
      "الباحث Joyner بيقول: <b>\"you need users early and often\"</b> يعني محتاج الـ users من بدري وكتير.",
      "الـ Google: الـ user research مستمر وبيحصل <b>قبل وأثناء وبعد</b> مرحلة الـ design.",
      "بس إنك تخليه component واضح لوحده برضه مفيد: بيمنع إنك تستهون بيه، وكمان بقى أكتر وأكتر وظيفة لناس متخصصين."
     ]
    },
    {
     "h": "مين بيعمل الـ <bdi dir=\"ltr\">UI/UX design</bdi>؟",
     "pts": [
      "الـ <b>Software engineer</b> بيصمم الـ system كله، وغالباً يعرف حاجة بسيطة عن الـ HCI.",
      "أو <b><bdi dir=\"ltr\">UI/UX designer</bdi></b> في فريق الـ development، وده بقى منتشر أكتر في الشركات الصغيرة والمتوسطة.",
      "أو <b>specialists</b> لكل دور، زي الـ UX researcher والـ UX designer والـ visual designer والـ UX engineer، في الشركات الكبيرة زي Google."
     ]
    },
    {
     "h": "شوية practical issues",
     "pts": [
      "شوية practical issues في الـ interaction design:",
      "مين الـ users؟",
      "إيه احتياجات الـ users (needs)؟",
      "إزاي نطلّع alternative designs؟",
      "إزاي نختار من بين الـ alternatives؟",
      "إزاي ندمج الـ interaction design activities مع الـ lifecycle models التانية؟"
     ]
    },
    {
     "h": "مين الـ <bdi dir=\"ltr\">users/stakeholders</bdi>؟",
     "pts": [
      "مين هم الـ users ده <b>مش حاجة واضحة</b>:",
      "فيه <b>382 نوع مختلف (distinct types) من الـ users للـ smartphone apps</b> (<b>Sha Zhao et al, 2016</b>).",
      "منتجات كتير معمولة عشان يستخدمها قطاعات كبيرة من الناس، فالـ <b>user بيبقى \"everybody\"</b>.",
      "الـ <b>Stakeholders</b> هم مجموعة <b>أكبر من مجموعة الـ direct users</b>.",
      "إنك <b>تحدد الـ stakeholders</b> ده بيساعدك تحدد المجموعات اللي لازم تدخّلها في الـ interaction design activities."
     ]
    },
    {
     "h": "إيه احتياجات الـ users؟",
     "pts": [
      "<b>الـ users نادراً ما بيعرفوا إيه الممكن.</b>",
      "بدل كده: <b>استكشف الـ problem space</b>؛ <b>ادرس مين الـ users</b>؛ <b>ادرس الـ user activities</b> عشان تشوف إيه اللي ممكن يتحسن.",
      "<b>ركز على أهداف الناس (goals)، والـ usability، والـ user experience goals.</b>"
     ]
    },
    {
     "h": "أنواع الـ user research حسب إمتى (WHEN)",
     "pts": [
      "<b>(1) الـ <bdi dir=\"ltr\">Foundational (strategic / generative)</bdi></b>: بيحصل <b>قبل ما أي حاجة تتصمم</b>. الهدف إنك تحدد مشاكل الـ users وإيه اللي هنبنيه. بتتكلم مع الـ users عن الـ pain points بتاعتهم، وبيطلّعلك فرص الفريق مكانش هيفكر فيها.",
      "<b>(2) الـ Tactical (design)</b>: بيحصل <b>أثناء مرحلة الـ design</b>. بيقولك المنتج المفروض يتبني إزاي، ومحتاج user feedback على الـ prototypes.",
      "<b>(3) الـ Post-launch</b>: هل نجحنا؟ هل الـ system بيلبّي احتياجات الـ users؟"
     ]
    },
    {
     "h": "أنواع الـ user research حسب مين (WHO)",
     "pts": [
      "الـ <b>Primary research</b>: ده research إنت بتعمله بنفسك. الطرق زي الـ interviews والـ focus groups والـ surveys والـ usability studies والـ participant observations.",
      "الـ <b>Secondary research</b>: ده research حد تاني عمله. ومصادره زي الكتب والـ journals وحاجات شبه كده.",
      "الـ Secondary research مهم في الأول عشان تجمع statistics وحقائق وأرقام. بيوفر مجهود ووقت وبيدعم الـ primary findings. وغالباً بيعمله researchers عندهم خبرة في organizations موثوقة، وده صعب تكرره.",
      "ناس كتير من الـ practitioners مش عارفين يستخدموه إزاي. الكورسات (زي الـ psychology والـ cognition) ومجتمعات الـ <bdi dir=\"ltr\">HCI/UX</bdi> بتساعد."
     ]
    },
    {
     "h": "إزاي نطلّع alternatives",
     "pts": [
      "<b>البني آدمين بيميلوا إنهم يفضلوا ماسكين في الحاجة اللي شغالة.</b>",
      "<b>إنك تفكر في alternatives بيساعدك تلاقي designs أحسن.</b>",
      "الـ alternative designs بتيجي منين؟",
      "الـ <b>'Flair and creativity'</b>، يعني research و synthesis.",
      "الـ <b>Cross-fertilization of ideas</b>: تلاقح الأفكار من وجهات نظر مختلفة.",
      "<b>الـ users نفسهم ممكن يطلّعوا designs مختلفة.</b>",
      "<b>دوّر على inspiration</b>: من منتجات و domain شبه بعض، أو من منتجات و domain مختلفين."
     ]
    },
    {
     "h": "إزاي نختار من بين الـ alternatives",
     "pts": [
      "الـ interaction design بيركز على <b>الـ behavior اللي باين من برة (externally-visible) واللي يتقاس (measurable)</b>.",
      "<b>الـ Technical feasibility</b> (هل ينفع يتنفذ تقنياً).",
      "<b>الـ Evaluation مع الـ users أو الـ peers</b>: استخدم <b>prototypes، مش static documentation</b>، عشان <b>الـ behavior هو المفتاح</b>.",
      "الـ <b>Quality thresholds</b>: <b>كل مجموعة stakeholders ليها quality thresholds مختلفة</b>؛ و<b>الـ usability والـ user experience goals بيوصلوك للـ criteria المناسبة</b>."
     ]
    },
    {
     "h": "نشاط: mobile app لمحبين الكورة",
     "pts": [
      "إنت مشارك في design <b>mobile application لمحبين الكورة</b> عشان يتفرجوا على الماتشات ويعرفوا النتايج والإحصائيات.",
      "فكّر في layout للـ interface تشوفه usable وسهل.",
      "تقدر تفكر في <b>plan للـ user research</b>؟ هتعمله إزاي عشان تفهم احتياجات الـ users وتفضيلاتهم أحسن؟",
      "تقدر تفكر إزاي <b>تجمع usage data</b> بنفس الطريقة اللي <b>Microsoft عملتها في design الـ Office 2007</b>؟ إيه الـ data اللي ممكن تفيد، وإزاي الـ data دي تساعد في تحسين الـ UI؟"
     ]
    }
   ],
   "cards": [
    "ده design بياخد احتياجات الـ user في الاعتبار في كل خطوة.",
    "الـ design life cycle بتاع Joyner:<span class=\"ltr\">Need finding → Design alternatives → Prototyping → Evaluation (iterative).</span>",
    "المراحل:<span class=\"ltr\">Understand → Specify → Design → Evaluate</span>والـ iteration هو الأساس.",
    "الجملة:<span class=\"ltr\">\"You need users early and often.\"</span>يعني محتاج الـ users من بدري وكتير.",
    "اسمه كمان strategic أو generative. بيحصل قبل ما أي حاجة تتصمم؛ بيلاقي مشاكل الـ users وإيه اللي هنبنيه.",
    "اسمه كمان design research. بيحصل أثناء مرحلة الـ design؛ بيستخدم feedback على الـ prototype عشان نقرر هنبني إزاي.",
    "بعد الـ release: هل نجحنا وهل بيلبّي احتياجات الـ users؟",
    "ده research إنت بتعمله بنفسك، زي الـ interviews والـ focus groups والـ surveys والـ usability studies والـ observations.",
    "ده research حد تاني عمله، ومصادره زي الكتب والـ journals وحاجات شبه كده.",
    "اكتشاف الـ requirements، والتصميم اللي يحقق الـ requirements، وعمل prototypes وتقييمها؛ والـ users وأهدافهم؛ وإزاي توازن بين الـ requirements اللي بتتعارض مع بعض.",
    "إنك تطلّع alternatives وتختار من بينها.",
    "(1) الـ User research<br>(2) الـ Design and prototyping<br>(3) الـ Evaluation (improvement).",
    "إنك تشتغل مع الـ users بدل ما تخمّن (user-centric design)؛ و invisible interfaces (task-oriented design).",
    "المراحل:<span class=\"ltr\">Discover → Define → Develop → Deliver</span>(1) الـ Discover: فهم للمشكلة.<br>(2) الـ Define: المنطقة اللي هنركز عليها.<br>(3) الـ Develop: حلول محتملة.<br>(4) الـ Deliver: حلول شغالة فعلاً.",
    "الترتيب:<span class=\"ltr\">Problem → Problem Definition / Design Brief → Solution</span>الـ Problem في البداية، والـ Problem Definition أو الـ Design Brief في النص، والـ Solution في النهاية.",
    "(1) الـ Discovering requirements<br>(2) الـ Designing alternatives<br>(3) الـ Prototyping alternative designs<br>(4) الـ Evaluating product and its user experience throughout.",
    "الـ User-centered design approach.",
    "الـ Evaluating (الـ cycle هي Discovering requirements، و Designing alternatives، و Prototyping، و Evaluating، وبعدين الـ Final product).",
    "من Knapp et al. (2016)، والخطوات:<span class=\"ltr\">Unpack → Sketch → Decide → Prototype → Test</span>وبعدين iterate.",
    "مين الـ users؟ إيه احتياجات الـ users؟ إزاي نطلّع alternative designs؟ إزاي نختار من بين الـ alternatives؟ إزاي ندمج الـ interaction design activities مع الـ lifecycle models التانية؟",
    "عددهم 382 <bdi dir=\"ltr\">(Sha Zhao et al, 2016)</bdi>.",
    "عشان منتجات كتير معمولة عشان يستخدمها قطاعات كبيرة من الناس.",
    "مجموعة أكبر من مجموعة الـ direct users؛ وتحديدهم بيساعد تحدد المجموعات اللي لازم تدخّلها في الـ interaction design activities.",
    "استكشف الـ problem space، وادرس مين الـ users، وادرس الـ user activities عشان تشوف إيه اللي ممكن يتحسن.",
    "أهداف الناس (goals)، والـ usability، والـ user experience goals.",
    "البني آدمين بيميلوا إنهم يفضلوا ماسكين في الحاجة اللي شغالة؛ وإنك تفكر في alternatives بيساعدك تلاقي designs أحسن.",
    "الـ 'Flair and creativity' (research و synthesis)؛ والـ cross-fertilization of ideas من وجهات نظر مختلفة؛ الـ users ممكن يطلّعوا designs مختلفة؛ دوّر على inspiration (منتجات و domain شبه بعض أو مختلفين).",
    "الـ behavior اللي باين من برة واللي يتقاس (externally-visible and measurable)؛ الـ technical feasibility؛ الـ evaluation مع الـ users أو الـ peers؛ الـ quality thresholds.",
    "عشان الـ behavior هو المفتاح.",
    "كل مجموعة stakeholders ليها quality thresholds مختلفة؛ والـ usability والـ user experience goals بيوصلوك للـ criteria المناسبة."
   ],
   "qa": [
    "(1) الـ <bdi dir=\"ltr\">Foundational (strategic/generative)</bdi>: قبل ما أي حاجة تتصمم، عشان نلاقي مشاكل الـ users وإيه اللي هنبنيه.<br>(2) الـ Tactical (design): أثناء الـ design، بنستخدم feedback على الـ prototype عشان نقرر هنبني إزاي.<br>(3) الـ Post-launch: بعد الـ launch، عشان نشوف نجحنا ولا لأ والـ system بيلبّي احتياجات الـ users ولا لأ.",
    "لأنهم شايفينه جزء أساسي من كل مرحلة، وعايزين يتجنبوا الفكرة الغلط إنه خطوة واحدة في الأول. وشركة Google بتقول إنه بيحصل قبل وأثناء وبعد الـ design.",
    "(1) الـ software engineer بيصمم الـ system كله.<br>(2) أو <bdi dir=\"ltr\">UI/UX designer</bdi> في فريق الـ development، وده منتشر في الشركات الصغيرة والمتوسطة.<br>(3) أو كذا specialist في الشركات الكبيرة، زي الـ UX researcher والـ UX designer والـ visual designer والـ UX engineer.",
    "الـ interaction design عبارة عن process:<br>(1) بيركز على اكتشاف الـ requirements، والتصميم اللي يحقق الـ requirements، وعمل prototypes وتقييمها<br>(2) بيركز على الـ users وأهدافهم<br>(3) بيشمل إزاي توازن بين الـ requirements اللي بتتعارض مع بعض. وإنك تطلّع alternatives وتختار من بينها ده المفتاح.",
    "فيه 4 phases:<br>(1) الـ Discover: فهم للمشكلة <bdi dir=\"ltr\">(insight into the problem)</bdi><br>(2) الـ Define: المنطقة اللي هنركز عليها<br>(3) الـ Develop: حلول محتملة<br>(4) الـ Deliver: حلول شغالة فعلاً.<br>الـ diamond الأولانية بتروح من الـ Problem للـ <bdi dir=\"ltr\">Problem Definition / Design Brief</bdi>؛ والتانية بتروح من هناك للـ Solution.",
    "الـ 4 activities:<br>(1) الـ Discovering requirements<br>(2) الـ Designing alternatives<br>(3) الـ Prototyping alternative designs<br>(4) الـ Evaluating product and its user experience throughout<br>والـ simple lifecycle model مثال على user-centered design approach: بيدخل من الـ Discovering requirements، اللي مربوطة في الاتجاهين بالـ Designing alternatives؛ والـ Designing alternatives بتودّي للـ Prototyping (ورجوع)؛ والـ Prototyping بيودّي للـ Evaluating؛ والـ Evaluating بيرجع تاني للـ Discovering requirements والـ Designing alternatives، أو بيطلع للـ Final product.",
    "الـ Google Design Sprints (Knapp et al., 2016):<span class=\"ltr\">Unpack → Sketch → Decide → Prototype → Test</span>وبعدين iterate.<br>والـ design life cycle بتاع Joyner هو iterative process فيه 4 phases:<span class=\"ltr\">Need finding → Design alternative → Prototyping → Evaluation</span>والاتنين iterative cycles.",
    "(1) مين الـ users؟<br>(2) إيه احتياجات الـ users؟<br>(3) إزاي نطلّع alternative designs؟<br>(4) إزاي نختار من بين الـ alternatives؟<br>(5) إزاي ندمج الـ interaction design activities مع الـ lifecycle models التانية؟",
    "الـ users مش واضحين: فيه 382 نوع مختلف من الـ users للـ smartphone apps (Sha Zhao et al, 2016)، ومنتجات كتير معمولة لقطاعات كبيرة من الناس، فالـ user بيبقى \"everybody\". الـ Stakeholders أكبر من مجموعة الـ direct users، وتحديدهم بيساعد تحدد المجموعات اللي لازم تدخّلها في الـ interaction design activities. الـ users نادراً ما بيعرفوا إيه الممكن، فبدل كده: (1) استكشف الـ problem space<br>(2) ادرس مين الـ users<br>(3) ادرس الـ user activities عشان تشوف إيه اللي ممكن يتحسن. وركز على أهداف الناس (goals)، والـ usability، والـ user experience goals.",
    "البني آدمين بيميلوا إنهم يفضلوا ماسكين في الحاجة اللي شغالة، وإنك تفكر في alternatives بيساعدك تلاقي designs أحسن.<br>المصادر:<br>(1) الـ 'flair and creativity'، يعني research و synthesis<br>(2) الـ cross-fertilization of ideas من وجهات نظر مختلفة<br>(3) الـ users ممكن يطلّعوا designs مختلفة<br>(4) دوّر على inspiration: من منتجات و domain شبه بعض، أو من منتجات و domain مختلفين.<br>الاختيار:<br>(1) الـ interaction design بيركز على الـ behavior اللي باين من برة واللي يتقاس (externally-visible and measurable)<br>(2) الـ technical feasibility<br>(3) الـ evaluation مع الـ users أو الـ peers، باستخدام prototypes مش static documentation، عشان الـ behavior هو المفتاح<br>(4) الـ quality thresholds: كل مجموعة stakeholders ليها quality thresholds مختلفة، والـ usability والـ user experience goals بيوصلوك للـ criteria المناسبة.",
    "الـ design life cycle بتاع Joyner هو <b>iterative process فيه 4 phases</b>:<br>(1) الـ Need finding<br>(2) الـ Design alternatives<br>(3) الـ Prototyping<br>(4) الـ Evaluation، وبعدين ترجع للـ need finding تاني.<br>مفيش phase منفصلة اسمها <bdi dir=\"ltr\">\"user research\"</bdi> لأن الـ user research جزء أساسي من كل phase، وزي ما Joyner بيقول:<span class=\"ltr\">\"you need users early and often\"</span>",
    "المراحل هي الـ Understand والـ Specify والـ Design والـ Evaluate، و<b>الـ iteration هي الأساس</b> وإنت ماشي في الـ process.<br>(1) الـ <b>Understand</b>: الـ users بيجرّبوا الـ product إزاي (research كتير).<br>(2) الـ <b>Specify</b>: أهم مشكلة عند الـ user محتاجين نحلها.<br>(3) الـ <b>Design</b>: حلول لمشكلة الـ user، ونبدأ نبني.<br>(4) الـ <b>Evaluate</b>: بنعمل test مع users حقيقيين.",
    "(1) الـ <b>Primary research</b>: ده research إنت بتعمله بنفسك. والـ methods المشهورة زي الـ interviews والـ focus groups والـ surveys والـ usability studies والـ participant observations.<br>(2) الـ <b>Secondary research</b>: ده research حد تاني عمله. مصادر المعلومات المشهورة: الكتب والـ journals والحاجات اللي شبههم.",
    "(1) مهم خصوصاً <b>في أول الـ project</b> عشان تجمع statistics و facts و figures مفيدة عن الـ users.<br>(2) لو المعلومات دي موجودة، <b>بتوفر مجهود ووقت كبير جداً</b> و<b>بتدعم نتايج الـ primary research</b>.<br>(3) نتايجه غالباً بيعملها researchers عندهم خبرة ومتخصصين في research organizations موثوقة، فصعب عليك تعمل زيها.<br>(4) فيه practitioners كتير مش عارفين عنه أو مش عارفين يستفيدوا إزاي من المعلومات المتاحة اللي ليها علاقة بـ users الـ project بتاعهم. الكورسات والـ training في حاجات زي الـ psychology والـ cognition، وإنك تبقى عضو في HCI و UX communities، بيساعدوا."
   ],
   "quiz": [
    [
     "الـ Usability tests تبع الـ tactical أو الـ post-launch.",
     "الـ research اللي بيحصل بعد ما المنتج يتصمم وينزل ده الـ post-launch research (نجحنا ولا لأ؟). الـ Foundational research بيحصل قبل ما أي حاجة تتصمم <bdi dir=\"ltr\">(L2, Types by WHEN)</bdi>.",
     "الـ Marketing campaigns مش توقيت من توقيتات الـ research. التلاتة هما foundational (قبل الـ design)، وtactical (أثناء الـ design)، وpost-launch <bdi dir=\"ltr\">(L2, Types by WHEN)</bdi>.",
     "صح. بيحدد المشاكل وإيه اللي هنبنيه."
    ],
    [
     "الـ Tactical (design) research بيحصل <b>أثناء</b> مرحلة الـ design. اللي بعد الـ launch ده الـ post-launch research.",
     "صح. الـ Tactical research بيحصل أثناء الـ design وبيستخدم feedback على الـ prototypes."
    ],
    [
     "ده الـ user-centered design process بتاع Google.",
     "صح. الـ iterative design life cycle بتاع Joyner هو:<span class=\"ltr\">Need finding → Design alternatives → Prototyping → Evaluation</span>وبعدين يرجع للـ need finding تاني <bdi dir=\"ltr\">(L2, Design life cycle)</bdi>.",
     "الـ Plan و Build و Test و Deploy دول software development cycle عام. أما الـ cycle بتاع Joyner فهو:<span class=\"ltr\">Need finding → Design alternatives → Prototyping → Evaluation</span>ده في <bdi dir=\"ltr\">(L2, Design life cycle)</bdi>.",
     "دي مش مراحل Joyner، لأن Joyner معندوش مرحلة coding ولا launch. والـ cycle بتاعه هو:<span class=\"ltr\">Need finding → Design alternatives → Prototyping → Evaluation</span>ده في <bdi dir=\"ltr\">(L2, Design life cycle)</bdi>."
    ],
    [
     "الـ research اللي حد تاني عمله (كتب، journals) ده الـ secondary research. الـ Primary research هو اللي إنت بتعمله بنفسك، زي الـ interviews أو الـ surveys <bdi dir=\"ltr\">(L2, Types by WHO)</bdi>.",
     "صح. الـ Primary research هو اللي إنت بتعمله بنفسك."
    ],
    [
     "صح. قراية الـ literature الموجودة دي secondary research.",
     "الـ Focus groups دي primary research: إنت اللي بتعملها بنفسك مع الـ users. المحاضرة حاطاها مع الـ interviews والـ surveys والـ usability studies والـ observations <bdi dir=\"ltr\">(L2, Types by WHO)</bdi>.",
     "الـ Interviews طريقة primary، عشان إنت اللي بتعملها بنفسك. الوحيدة اللي معتمدة على research حد تاني عمله هي الـ literature review <bdi dir=\"ltr\">(L2, Types by WHO)</bdi>.",
     "الـ Surveys طريقة primary: إنت اللي بتصممها وتنفذها بنفسك. قراية الـ literature الموجودة هي الطريقة الـ secondary هنا <bdi dir=\"ltr\">(L2, Types by WHO)</bdi>."
    ],
    [
     "صح. الاتنين مذكورين كطرق primary منتشرة.",
     "هم مذكورين صراحةً تحت الـ primary research."
    ],
    [
     "صح. إنك تستخدم research حد تاني عمله ده secondary research.",
     "الـ Papers اللي كتبها ناس تانيين دي secondary sources."
    ],
    [
     "صح. الـ Surveys مذكورة ضمن الطرق الـ primary.",
     "الـ Surveys واحدة من الطرق الـ primary المذكورة."
    ],
    [
     "ضيق أوي: \"before design\" ده الـ foundational research بس. وشركة Google بتقول إن الـ user research مستمر: قبل وأثناء وبعد الـ design <bdi dir=\"ltr\">(L2, Where is user research?)</bdi>.",
     "ضيق أوي: بعد الـ launch ده الـ post-launch research بس. وشركة Google بتقول إن الـ user research بيحصل قبل وأثناء وبعد مرحلة الـ design <bdi dir=\"ltr\">(L2, Where is user research?)</bdi>.",
     "صح. وشركة Google بتسميه جزء مستمر من الـ life cycle.",
     "المحاضرة عمرها ما ربطت الـ research بالـ budget. Google بيعتبره جزء مستمر من الـ life cycle، قبل وأثناء وبعد الـ design <bdi dir=\"ltr\">(L2, Where is user research?)</bdi>."
    ],
    [
     "صح. الـ Discover هي أول phase وبتدّي فهم للمشكلة (insight into the problem) <bdi dir=\"ltr\">(L2, The double diamond of design)</bdi>.",
     "الـ Define هي الـ phase اللي بتحدد المنطقة اللي هنركز عليها، مش الـ insight into the problem.",
     "الـ Develop هي الـ phase بتاعة الحلول المحتملة.",
     "الـ Deliver هي آخر phase، وبتدّي حلول شغالة فعلاً."
    ],
    [
     "الـ Problem هو الاسم اللي في بداية الـ diamond الأولانية.",
     "صح. النقطة اللي في النص بين الـ 2 diamonds اسمها Problem Definition و Design Brief <bdi dir=\"ltr\">(L2, The double diamond of design)</bdi>.",
     "الـ Solution هو الاسم اللي في آخر الـ diamond التانية.",
     "الـ Final product هو المخرج بتاع الـ simple lifecycle model، مش اسم في الـ double diamond."
    ],
    [
     "دي activity رقم 1 من الـ 4 basic activities.",
     "دي activity رقم 3 من الـ 4 basic activities.",
     "دي activity رقم 4 من الـ 4 basic activities.",
     "صح. الـ 4 activities هم discovering requirements، و designing alternatives، و prototyping alternative designs، و evaluating؛ والـ user manual مش واحدة منهم <bdi dir=\"ltr\">(L2, Four basic activities of interaction design)</bdi>."
    ],
    [
     "صح. الـ slide بتقول إن الـ model ده مثال على user-centered design approach <bdi dir=\"ltr\">(L2, A simple interaction design lifecycle model)</bdi>.",
     "الـ slide بتقول user-centered، مش technology-centered.",
     "الرسمة مليانة loops راجعة لـ activities قبلها، يعني هو iterative.",
     "الـ Google Design Sprints متقدمة كـ lifecycle model تاني منفصل."
    ],
    [
     "الـ Discovering requirements هي المكان اللي الـ process بيدخل منه، مش اللي بيطلع منه.",
     "الـ Designing alternatives بتودّي للـ prototyping، مش للـ final product.",
     "الـ Prototyping بيودّي للـ evaluating، مش للـ final product على طول.",
     "صح. السهم اللي رايح للـ final product طالع من الـ Evaluating؛ والأسهم التانية اللي طالعة من الـ Evaluating بترجع لورا <bdi dir=\"ltr\">(L2, A simple interaction design lifecycle model)</bdi>."
    ],
    [
     "الـ Discover و Define و Develop و Deliver دول الـ phases بتوع الـ double diamond.",
     "صح. الـ steps بتوع الـ Google Design Sprint هم:<span class=\"ltr\">1 Unpack, 2 Sketch, 3 Decide, 4 Prototype, 5 Test</span>وبعدين iterate <bdi dir=\"ltr\">(L2, Another lifecycle model: Google Design Sprints)</bdi>.",
     "أول 4 دول الـ phases بتوع Joyner، مش Google Design Sprints.",
     "دي الكلمات الصح بس بترتيب غلط؛ الـ Unpack بتيجي الأول، والـ Decide بتيجي قبل الـ Prototype."
    ],
    [
     "3 ده عدد الـ components بتوع الـ interaction design process (user research، و design and prototyping، و evaluation).",
     "صح. الـ cycle بتاع Joyner فيه 4 phases، هما الـ need finding والـ design alternative والـ prototyping والـ evaluation <bdi dir=\"ltr\">(L2, Design life cycle (according to Joyner))</bdi>.",
     "5 ده عدد الـ steps في الـ Google Design Sprints.",
     "2 ده عدد الـ diamonds في الـ double diamond."
    ],
    [
     "صح. الـ slide بتذكر 382 نوع مختلف من الـ users للـ smartphone apps <bdi dir=\"ltr\">(L2, Who are the users/stakeholders?)</bdi>.",
     "الرقم اللي على الـ slide هو 382، مش 38.",
     "2016 دي سنة الدراسة، مش عدد أنواع الـ users.",
     "الرقم اللي على الـ slide هو 382، مش 3,820."
    ],
    [
     "الـ slide بتقول العكس: الـ stakeholders أكبر من مجموعة الـ direct users.",
     "صح. الـ stakeholders أكبر من مجموعة الـ direct users <bdi dir=\"ltr\">(L2, Who are the users/stakeholders?)</bdi>."
    ],
    [
     "الـ slide بتقول إن الـ users نادراً ما بيعرفوا إيه الممكن؛ وده مالوش علاقة.",
     "صح. ده السبب اللي الـ slide بتقوله <bdi dir=\"ltr\">(L2, Who are the users/stakeholders?)</bdi>.",
     "382 ده عدد أنواع الـ users المختلفة للـ smartphone apps، مش سبب إن الـ user بيبقى everybody.",
     "الـ stakeholders أكبر من مجموعة الـ direct users، فهم مش نفس المجموعة."
    ],
    [
     "ده بيتجاهل نقطة الـ slide إن الـ users نادراً ما بيعرفوا إيه الممكن.",
     "صح. دول الـ 3 حاجات اللي الـ slide بتذكرهم تحت \"Instead\" <bdi dir=\"ltr\">(L2, What are the users' needs?)</bdi>.",
     "المحاضرة بتأكد على الشغل مع الـ users بدل التخمين.",
     "الـ slide بتذكر إنك تدوّر على inspiration من منتجات شبه بعض كمصدر للـ alternatives، مش إنك تنسخ، وده مش الإجابة بتاعة إزاي نلاقي الـ needs."
    ],
    [
     "صح. النقطتين موجودين على الـ slide بتاعة توليد الـ alternatives <bdi dir=\"ltr\">(L2, How to generate alternatives)</bdi>.",
     "الـ slide بتقول النقطتين: البني آدمين بيميلوا إنهم يفضلوا ماسكين في الحاجة اللي شغالة، وإنك تفكر في alternatives بيساعدك تلاقي designs أحسن."
    ],
    [
     "دي مذكورة كمصدر للـ alternative designs.",
     "دي مذكورة كمصدر للـ alternative designs.",
     "دي مذكورة كمصدر للـ alternative designs.",
     "صح. الـ Technical feasibility دي criterion لاختيار بين الـ alternatives <bdi dir=\"ltr\">(L2, How to choose among alternatives)</bdi>، مش واحدة من المصادر المذكورة تحت 'Where do alternative designs come from?' <bdi dir=\"ltr\">(L2, How to generate alternatives)</bdi>."
    ],
    [
     "الـ slide كمان بتضيف منتجات و domain مختلفين.",
     "صح. الـ slide بتقول دوّر على inspiration من منتجات و domain شبه بعض، أو من منتجات و domain مختلفين <bdi dir=\"ltr\">(L2, How to generate alternatives)</bdi>.",
     "الـ static documentation اتذكرت في اختيار الـ alternatives (والـ prototypes هي المفضلة)، مش كمصدر inspiration.",
     "الـ slide بتذكر إنك تدوّر على inspiration من منتجات و domains، وكمان بتقول إن الـ users ممكن يطلّعوا designs."
    ],
    [
     "التكلفة مش هي السبب اللي على الـ slide.",
     "صح. الـ slide بتقول prototypes، مش static documentation، عشان الـ behavior هو المفتاح <bdi dir=\"ltr\">(L2, How to choose among alternatives)</bdi>.",
     "دي النقطة بتاعة إزاي نلاقي احتياجات الـ users، مش بتاعة تقييم الـ alternatives.",
     "الـ Technical feasibility دي criterion منفصل؛ والسبب المذكور إن الـ behavior هو المفتاح."
    ],
    [
     "الـ slide بتقول إن كل مجموعة stakeholders ليها quality thresholds مختلفة.",
     "صح. النقطتين مذكورين تحت الـ quality thresholds <bdi dir=\"ltr\">(L2, How to choose among alternatives)</bdi>.",
     "الـ slide بتربط الـ thresholds بمجموعات الـ stakeholders وبالـ usability والـ user experience goals، مش بالـ technical team بس.",
     "الـ Quality thresholds مذكورة جنب الـ evaluation مع الـ users أو الـ peers، مش بديل ليها."
    ],
    [
     "الـ slide بتقول externally-visible behavior، مش الـ internal structure.",
     "صح. الـ slide بتقول إن الـ interaction design بيركز على الـ behavior اللي باين من برة واللي يتقاس (externally-visible and measurable) <bdi dir=\"ltr\">(L2, How to choose among alternatives)</bdi>.",
     "ده عكس اللي الـ slide بتقوله.",
     "الـ slide بتتكلم عن behavior باين ويتقاس، مش الألوان بس."
    ],
    [
     "صح. دول الـ 3 components اللي على الـ Remember slide <bdi dir=\"ltr\">(L2, Remember: the interaction design process)</bdi>.",
     "دول 3 من الـ 4 phases بتوع الـ double diamond.",
     "دول 3 من الـ 5 steps بتوع الـ Google Design Sprint.",
     "الـ Need finding دي phase عند Joyner؛ والـ coding والـ deployment مش موجودين على الـ slides."
    ],
    [
     "صح. الـ slide بتقول إن توليد الـ alternatives والاختيار من بينها هو المفتاح <bdi dir=\"ltr\">(L2, What is involved in interaction design?)</bdi>.",
     "الـ slide بتأكد على الـ alternatives؛ وإن البني آدمين بيفضلوا ماسكين في حاجة واحدة شغالة ده متقدم كميل لازم نتغلب عليه.",
     "الـ slide بتقول إن الـ interaction design بيشمل إزاي توازن بين الـ requirements اللي بتتعارض، مش إنك تتجنبها.",
     "الـ prototypes مفضلة على الـ static documentation عشان الـ behavior هو المفتاح."
    ],
    [
     "الـ Journals مذكورة في المحاضرة كمصدر شائع للـ secondary research، اللي هو research عمله حد تاني <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>.",
     "الـ research papers المنشورة دي research عمله حد تاني، فهي secondary research، زي الكتب والـ journals اللي المحاضرة بتذكرها <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>.",
     "صح. الـ interview ده research إنت اللي بتعمله بنفسك، فهو <b>primary</b> research method، مش مصدر secondary <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>.",
     "الكتب مذكورة في المحاضرة كمصدر شائع للـ secondary research <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>."
    ],
    [
     "صح. الـ Secondary research هو research عمله حد تاني، وبتلاقيه في مصادر زي الكتب والـ journals <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>.",
     "الـ Focus groups دي research إنت اللي بتعمله بنفسك، ومذكورة كـ <b>primary</b> research method <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>.",
     "الـ Usability studies مذكورة كـ <b>primary</b> research method، لأنك إنت اللي بتعملها بنفسك <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>.",
     "الـ Participant observation مذكورة كـ <b>primary</b> research method، لأنك إنت اللي بتجمع الـ data بنفسك <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>."
    ],
    [
     "الـ Interviews دي research إنت اللي بتعمله بنفسك، فهي <b>primary</b> research method <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>.",
     "الـ case study ممكن يبقى أي نوع فيهم: لو إنت اللي عامله يبقى primary، ولو بتقرا واحد حد تاني نشره يبقى secondary. بس المصادر اللي المحاضرة فعلاً بتذكرها للـ secondary research هي الكتب والـ journals، فدي أحسن إجابة <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>.",
     "إنك تختبر prototype مع الـ users ده research إنت اللي بتعمله بنفسك، زي الـ usability studies المذكورة تحت الـ <b>primary</b> research <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>.",
     "صح. الـ Secondary research هو research عمله حد تاني، ومصادر المعلومات الشائعة بتاعته هي <b>الكتب والـ journals</b> <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>."
    ],
    [
     "الـ Secondary research هو research عمله حد تاني وبيستخدم data موجودة، وممكن كمان تكون قديمة أوي؛ مش بيدّيك feedback لايف من الـ users بتوعك <bdi dir=\"ltr\">(L2, Types of user research by Who; L5, Primary vs secondary research)</bdi>.",
     "الـ Secondary research <b>بيدعم</b> (backs up) نتايج الـ primary research؛ مش بيحل محلها <bdi dir=\"ltr\">(L2, Secondary research)</bdi>.",
     "صح. في أول المشروع بيجمع statistics و facts و figures مفيدة عن الـ users، وغالباً رخيص وسريع، فبيوفّر مجهود ووقت ضخم <bdi dir=\"ltr\">(L2, Secondary research; L5, Primary vs secondary research)</bdi>.",
     "الـ Secondary research بيجاوب على أسئلة عن قدرات الإنسان وحدوده (زي معلومات عن عمى الألوان) وعن مجموعات users عندها مشاكل مشتركة، مش عن التكنولوجيا بس <bdi dir=\"ltr\">(L5, Secondary research benefits)</bdi>."
    ],
    [
     "صح. الـ Secondary research هو research عمله حد تاني، ومصادره الشائعة هي <b>الكتب والـ journals</b> <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>.",
     "إنك تراقب الـ users بنفسك ده participant observation، وهو <b>primary</b> research method <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>.",
     "إنك تشتغل مع الـ users مباشرة (زي الـ interviews والـ focus groups والـ usability studies) ده research إنت اللي بتعمله بنفسك، فهو <b>primary</b> research <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>.",
     "الـ Experiments اللي بتعملها بنفسك مذكورة كأمثلة للـ <b>primary</b> research، اللي إنت فيه اللي بتجمع الـ data <bdi dir=\"ltr\">(L5, Primary vs secondary research)</bdi>."
    ],
    [
     "الـ Interviews اللي بتعملها بنفسك دي <b>primary</b> research؛ الـ secondary research هو research عمله حد تاني <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>.",
     "المحاضرة عمرها ما قالت كده. الـ Secondary research بيجمع statistics و facts و figures وبيدعم نتايج الـ primary؛ مش بيلغي الحاجة لتحليل الـ data <bdi dir=\"ltr\">(L2, Secondary research)</bdi>.",
     "صح. الـ Secondary research بيدوّر على <b>existing data</b>، والمحاضرة بتقول:<span class=\"ltr\">\"if such information exists, it saves enormous effort and time\"</span>ده في <bdi dir=\"ltr\">(L2, Secondary research; L5, Primary vs secondary table)</bdi>.",
     "إنك تجمع الـ data بنفسك ده primary research (\"research that you conduct yourself\")؛ الـ secondary data حد تاني اللي جمعها <bdi dir=\"ltr\">(L2, Types of user research by Who)</bdi>."
    ],
    [
     "الـ Foundational research بيحصل قبل ما أي حاجة تتصمم، فلسه مفيش interface تختبره؛ الاختبار بالـ prototypes تبع الـ tactical (design) research <bdi dir=\"ltr\">(L2, Types of user research by When)</bdi>.",
     "الـ User research عن فهم الـ users ومشاكلهم، مش عن سرعة الـ coding <bdi dir=\"ltr\">(L2, Types of user research by When)</bdi>.",
     "صح. الـ <bdi dir=\"ltr\">Foundational (strategic/generative) research</bdi> له:<span class=\"ltr\">\"goal to <b>identify user problems and what should we build</b> to solve them\"</span>ده في <bdi dir=\"ltr\">(L2, Types of user research by When)</bdi>.",
     "المحاضرة بتوصف الـ foundational research إنه كلام مع الـ users وتحديد الـ pain points بتاعتهم، مش دراسة الـ marketing بتاع المنافسين <bdi dir=\"ltr\">(L2, Types of user research by When)</bdi>."
    ],
    [
     "الـ Experiments متصنفة تحت الـ primary research (data إنت اللي بتجمعها بنفسك). الـ Secondary research بيستخدم data حد تاني جمعها <bdi dir=\"ltr\">(L5, Primary vs secondary table)</bdi>.",
     "الـ Secondary research هو research حد تاني عمله من مصادر زي الكتب والـ journals، فهو مش original data <bdi dir=\"ltr\">(L2, Types of user research based on Who)</bdi>.",
     "صح. الـ Secondary research بيستخدم شغل موجود عمله ناس تانيين، والمحاضرة بتقول إنه بيوفر مجهود ووقت و<b>بيدعم نتايج الـ primary research</b> <bdi dir=\"ltr\">(L2, Secondary Research)</bdi>.",
     "دي مش فايدة، والمحاضرة مقالتهاش: نتايج الـ secondary research غالباً بيعملها researchers عندهم خبرة ومتخصصين، وصعب إنك تعمل زيها. العيب اللي المحاضرة ذكرته هو إن الـ data ممكن تبقى قديمة أوي أو مش specific كفاية <bdi dir=\"ltr\">(L2, Secondary Research; L5 table)</bdi>."
    ],
    [
     "الـ Usability studies والـ participant observations متذكورين كـ methods للـ <b>primary</b> research، وهو الـ research اللي إنت بتعمله بنفسك <bdi dir=\"ltr\">(L2, Types of user research based on Who)</bdi>.",
     "صح. إنك تراقب الـ users في usability study ده research إنت بتعمله بنفسك، فهو <b>primary</b> research. المحاضرة بتذكر الـ usability studies والـ participant observations كـ primary methods؛ والـ secondary research هو research حد تاني عمله، زي الكتب والـ journals <bdi dir=\"ltr\">(L2, Types of user research based on Who)</bdi>."
    ],
    [
     "صح. الـ Secondary research بيستخدم <b>data موجودة</b> حد تاني جمعها (كتب و journals وحاجات شبههم). مهم في أول الـ project عشان تجمع statistics و facts و figures عن الـ users، وبيوفر مجهود ووقت كبير جداً <bdi dir=\"ltr\">(L2, Secondary research; L5, Primary vs secondary)</bdi>.",
     "الـ Secondary research هو بالظبط استخدام data موجودة حد تاني عملها: statistics و facts و figures من كتب و journals و research organizations <bdi dir=\"ltr\">(L2, Secondary research)</bdi>. والعيب المعروف بتاعه إن الـ data الموجودة دي ممكن تبقى قديمة أوي، وده بيأكد إنها data من الماضي <bdi dir=\"ltr\">(L5, Primary vs secondary)</bdi>."
    ],
    [
     "الـ Interviews متذكورة كـ method للـ <b>primary</b> research، يعني research إنت بتعمله بنفسك، مش secondary research <bdi dir=\"ltr\">(L2, Types of user research based on Who)</bdi>.",
     "صح. إنك تعمل interviews بنفسك ده <b>primary</b> research؛ والمحاضرة حاطة الـ interviews أول واحدة في الـ primary methods. الـ Secondary research هو research حد تاني عمله، زي الكتب والـ journals <bdi dir=\"ltr\">(L2, Types of user research based on Who)</bdi>."
    ],
    [
     "الـ Secondary research واحد من نوعين الـ user research حسب \"Who\" في الكورس، ومهم في أول الـ project عشان تجمع statistics و facts و figures عن الـ users <bdi dir=\"ltr\">(L2, Secondary research; L5, Secondary research benefits)</bdi>.",
     "صح. الـ <b>Secondary research</b> (research حد تاني عمله، زي الكتب والـ journals) نوع من أنواع الـ user research في الكورس. بيوفر مجهود ووقت، وبيدعم نتايج الـ primary، وبيجاوب على أسئلة عن قدرات الإنسان وحدوده، زي عمى الألوان <bdi dir=\"ltr\">(L2, Secondary research; L5, Secondary research benefits)</bdi>."
    ]
   ],
   "extra": [
    [
     "ده الـ design life cycle بتاع Joyner، مش process بتاع Google.",
     "لازم تفهم الـ users قبل ما تحدد (specify) المشكلة.",
     "صح. الـ process بتاع Google هو Understand و Specify و Design و Evaluate، والـ iteration هو الأساس.",
     "إنك تصمم قبل ما تفهم الـ users هو بالظبط اللي الـ user-centered design بيتجنبه."
    ],
    [
     "الـ Testing مع users حقيقيين ده الـ Evaluate step، آخر خطوة في:<span class=\"ltr\">Understand → Specify → Design → Evaluate</span>ده في <bdi dir=\"ltr\">(L2, Google UCD process)</bdi>.",
     "تصميم الحلول والبدء في البناء ده الـ Design step، واللي بييجي بعد ما الـ Specify يختار المشكلة اللي هنحلها <bdi dir=\"ltr\">(L2, Google UCD process)</bdi>.",
     "إنك تفهم الـ users بيعيشوا تجربة المنتج إزاي ده الـ Understand step، أول خطوة وأكتر خطوة فيها research <bdi dir=\"ltr\">(L2, Google UCD process)</bdi>.",
     "صح. الـ Specify معناها إنك تختار أهم user problem محتاج تتحل."
    ],
    [
     "التصميم على functional specification ده الطريقة اللي الـ systems <i>كانت</i> بتتصمم بيها زمان.",
     "صح. الـ User-centered design بياخد احتياجات الـ user في الاعتبار في <b>كل خطوة</b>."
    ],
    [
     "صح. الـ User research جزء أساسي من كل مرحلة، فمش خطوة واحدة.",
     "الاتنين بيقولوا إن الـ users مطلوبين طول الوقت، مش إن الـ research ملوش لازمة.",
     "المحاضرة مقالتش أي حاجة زي كده؛ الـ research جزء أساسي من الـ design.",
     "الـ Secondary research بيدعم الـ primary research؛ مش بيحل محل الـ user research."
    ],
    [
     "إنك تستنى للآخر هو بالظبط اللي Joyner بيحذّر منه.",
     "صح. الباحث Joyner بيقول \"you need users early and often\".",
     "دي فكرة الـ \"one-time step\" اللي المحاضرة رافضاها.",
     "دي مش جملة Joyner؛ الـ users مطلوبين طول الوقت."
    ],
    [
     "الـ Tactical research بيحصل أثناء الـ design ومحتاج feedback على الـ prototypes.",
     "الـ Post-launch research بيحصل بعد الـ release عشان نشوف النجاح.",
     "صح. بيحصل قبل ما أي حاجة تتصمم، بيتكلم مع الـ users عن الـ pain points، وبيقرر إيه اللي هيتبني.",
     "الفريق بيتكلم مع الـ users بنفسه، يبقى primary؛ وكمان \"secondary\" ده تقسيم حسب WHO مش WHEN."
    ],
    [
     "صح. دي بالظبط أسئلة الـ post-launch research.",
     "المحاضرة بتعرّف الـ post-launch research بالأسئلة دي."
    ],
    [
     "الـ Foundational research بيحصل قبل ما أي حاجة تتصمم.",
     "المنتج لسه متعملوش launch.",
     "الفريق بيجمع الـ feedback بنفسه، والـ secondary ده تقسيم WHO.",
     "صح. الـ Tactical research بيحصل أثناء الـ design، بيقول المنتج يتبني إزاي، وبيستخدم feedback على الـ prototypes."
    ],
    [
     "صح. المحاضرة بتذكر الفوايد دي للـ secondary research في الأول.",
     "الـ Primary research هو اللي specific لاحتياجاتك.",
     "الـ Secondary research بيدعم الـ primary findings؛ مش بيلغيها.",
     "الـ Foundational research ده primary research بيتعمل قبل ما أي حاجة تتصمم."
    ],
    [
     "صح. المحاضرة بتقول إن الـ component الواضح بيمنع إنك تستهون بيه، وكمان بقى أكتر وأكتر دور للـ specialists.",
     "المحاضرة بتذكر فوايد إنك تخلي الـ user research واضح لوحده."
    ],
    [
     "غلط. الـ Discover بيدّي فهم للمشكلة (insight into the problem).",
     "صح. الـ Define هو المنطقة اللي هنركز عليها، وبيضيّق الـ diamond الأولانية لحد الـ <bdi dir=\"ltr\">Problem Definition / Design Brief</bdi>.",
     "غلط. الـ Develop بيطلّع حلول محتملة.",
     "غلط. الـ Deliver بيدّي حلول شغالة فعلاً."
    ],
    [
     "غلط. الـ Discover بييجي قبل الـ Define.",
     "غلط. الـ Define (في الـ diamond الأولانية) بييجي قبل الـ Develop (في التانية).",
     "صح. الـ Discover والـ Define هم الـ diamond الأولانية، والـ Develop والـ Deliver هم التانية.",
     "غلط. الـ process بيبدأ بالـ Discover من نقطة الـ Problem."
    ],
    [
     "غلط. الـ Problem هي نقطة بداية الـ diamond الأولانية.",
     "غلط. الـ <bdi dir=\"ltr\">Problem Definition / Design Brief</bdi> هي النقطة اللي بين الـ 2 diamonds.",
     "غلط. الـ Final product هو مخرج الـ simple interaction design lifecycle model.",
     "صح. الـ diamond التانية بتوسع في الـ Develop وبتضيق في الـ Deliver لحد الـ Solution."
    ],
    [
     "صح. بتبدأ من الـ Problem وبتوسع في الـ Discover وبتضيق في الـ Define لحد الـ <bdi dir=\"ltr\">Problem Definition / Design Brief</bdi>.",
     "غلط. الرسمة بتوضح إن الـ diamond الأولانية شكلها كده بالظبط."
    ],
    [
     "صح. المحاضرة نسبت الـ Google Design Sprints لـ Knapp et al. سنة 2016.",
     "غلط. الباحث Sha Zhao et al سنة 2016 هو اللي لقى 382 نوع من users الـ smartphone apps.",
     "غلط. الباحث Joyner بتاع الـ design life cycle اللي فيه 4 phases وبيبدأ بالـ Need finding.",
     "غلط. الباحث Winograd سنة 1997 إدّى تعريف للـ interaction design (في المحاضرة الأولى)."
    ],
    [
     "غلط. الـ Unpack أول step، قبل الـ Sketch.",
     "غلط. الـ Prototype بييجي بعد الـ Decide.",
     "صح. الترتيب هو الـ Unpack ثم الـ Sketch ثم الـ Decide ثم الـ Prototype ثم الـ Test.",
     "غلط. الـ Test آخر step، بعد الـ Prototype."
    ],
    [
     "صح. الـ 5 steps بيعملوا cycle اسمها Iterate، وبعد الـ Test بترجع للـ Unpack.",
     "غلط. الرسمة بتوضح إن الـ steps cycle اسمها Iterate."
    ],
    [
     "غلط. الاتنين فيهم الخطوة دي (الـ Prototype في الـ sprint والـ Prototyping عند Joyner).",
     "غلط. الـ Evaluation هي رابع phase عند Joyner.",
     "غلط. الـ Design alternative هي تاني phase عند Joyner.",
     "صح. الـ Decide تالت step في الـ sprint، وphases الـ Joyner هي الـ Need finding والـ Design alternative والـ Prototyping والـ Evaluation."
    ],
    [
     "غلط. الـ Specify هو أهم user problem محتاجين نحلها.",
     "صح. الـ Understand هو إزاي الـ users بيجرّبوا المنتج، وفيه research كتير.",
     "غلط. الـ Design هو إنك تطلّع حلول وتبدأ تبني.",
     "غلط. الـ Evaluate هو الاختبار مع users حقيقيين."
    ],
    [
     "غلط. الاختبار مع الـ users الحقيقيين تبع الـ Evaluate، مش الـ Design.",
     "صح. الاختبار مع users حقيقيين ده الـ Evaluate، والـ Design هو الحلول وإننا نبدأ نبني."
    ],
    [
     "صح. الـ process بيدخل من الـ Discovering requirements، وبينه وبين الـ Designing alternatives أسهم في الاتجاهين.",
     "غلط. الـ Designing alternatives بييجي بعد الـ Discovering requirements.",
     "غلط. الـ Prototyping بنوصله من الـ Designing alternatives.",
     "غلط. الـ Evaluating هو اللي الـ cycle بيطلع منه للـ Final product."
    ],
    [
     "غلط. السهم اللي للـ Final product طالع من الـ Evaluating، مش من الـ Prototyping.",
     "صح. الـ Prototyping بيودّي للـ Evaluating، والـ Evaluating بس هو اللي ليه سهم للـ Final product."
    ],
    [
     "غلط. الـ activity بتقول إن التقييم بيحصل طول الوقت (throughout)، مش مرة واحدة في الآخر.",
     "صح. رابع activity اسمها <bdi dir=\"ltr\">\"Evaluating product and its user experience throughout\"</bdi>، يعني طول الوقت."
    ],
    [
     "غلط. المحاضرة بتقول استخدم prototypes، مش static documentation.",
     "غلط. إنك تطلّع alternatives وتختار منها ده المفتاح.",
     "صح. الـ interaction design بيشمل إزاي توازن بين الـ requirements المتعارضة.",
     "غلط. التصميم عشان functional specification بس ده الطريقة القديمة، والـ user-centered design جه مكانها."
    ],
    [
     "غلط. الـ User-centric design هي الفكرة التانية، إنك تشتغل مع الـ users بدل ما تخمّن.",
     "غلط. التصميم حسب الـ functional specification هو الطريقة القديمة، ومالوش علاقة بالـ invisible interfaces.",
     "غلط. المصطلح ده مش مستخدم في المحاضرة للـ invisible interfaces.",
     "صح. في الـ User research، الـ invisible interfaces معناها task-oriented design."
    ],
    [
     "غلط. المحاضرة بتقول إن تجاهله منتشر، مش نادر.",
     "صح. المحاضرة بتقول إن تجاهل الـ user research منتشر، فلازم ندخّل الـ users عشان القرارات تبقى على الواقع مش التخمين."
    ],
    [
     "غلط. دي الحالة اللي فيها engineer واحد بيصمم كل حاجة وغالباً يعرف حاجة بسيطة عن الـ HCI.",
     "صح. الشركات الكبيرة فيها specialists لكل دور.",
     "غلط. ده بقى منتشر في الشركات الصغيرة والمتوسطة.",
     "غلط. المحاضرة مذكرتش الاختيار ده."
    ],
    [
     "صح. المحاضرة قالت كده بالظبط.",
     "غلط. المحاضرة بتقول إنه بقى منتشر أكتر في الشركات الصغيرة والمتوسطة."
    ],
    [
     "غلط. الـ UX researcher مذكور.",
     "غلط. الـ Visual designer مذكور.",
     "صح. الأدوار المذكورة هي الـ UX researcher والـ UX designer والـ visual designer والـ UX engineer.",
     "غلط. الـ UX engineer مذكور."
    ],
    [
     "غلط. دي أول practical issue.",
     "غلط. دي practical issue مذكورة.",
     "غلط. دي آخر practical issue مذكورة.",
     "صح. الـ 5 issues هم: مين الـ users، واحتياجاتهم، وإزاي نطلّع alternatives، وإزاي نختار منها، وإزاي ندمج مع الـ lifecycle models التانية."
    ],
    [
     "صح. ده بالظبط اللي المحاضرة قالت نركز عليه.",
     "غلط. الـ users نادراً ما بيعرفوا إيه الممكن.",
     "غلط. الـ Technical feasibility معيار لاختيار الـ alternatives، مش التركيز في احتياجات الـ users.",
     "غلط. التصميم حسب الـ functional specification هو الطريقة القديمة."
    ],
    [
     "غلط. الـ stakeholders مجموعة أكبر من الـ direct users.",
     "صح. تحديد الـ stakeholders بيساعد تحدد المجموعات اللي تدخّلها في الـ interaction design activities.",
     "غلط. مفيش حاجة في المحاضرة بتلغي الـ user research، ده جزء من كل مرحلة.",
     "غلط. كل مجموعة stakeholders ليها quality thresholds مختلفة."
    ],
    [
     "صح. الـ Foundational research (strategic أو generative) بيعمل كده بالظبط، قبل أي تصميم.",
     "غلط. المحاضرة وصفت الـ foundational research بالشكل ده."
    ],
    [
     "غلط. المحاضرة مقالتش كده، قالت إنها مفيدة في أول المشروع.",
     "غلط. الـ interviews طريقة من طرق الـ primary research.",
     "صح. نتايج الـ secondary research غالباً بيطلّعها researchers خبرة ومتخصصين في organizations موثوقة.",
     "غلط. الـ Post-launch نوع research حسب الوقت، مش هو السبب."
    ],
    [
     "صح. المحاضرة بتقول إن ناس كتير مش عارفين يستخدموه، والكورسات والمجتمعات بتساعد.",
     "غلط. المحاضرة قالت كده صراحة."
    ],
    [
     "غلط. مصادر الـ alternatives هي الـ flair and creativity والـ cross-fertilization والـ users والـ inspiration.",
     "غلط. الـ stakeholders مجموعة أكبر من الـ direct users، والـ feasibility مش بتحددهم.",
     "غلط. معرفة الـ users بتبقى باستكشاف الـ problem space ودراسة الـ users.",
     "صح. الاختيار بيبقى بالـ behavior اللي باين ويتقاس، والـ technical feasibility، والـ evaluation مع الـ users أو الـ peers، والـ quality thresholds."
    ]
   ]
  },
  "3": {
   "notes": [
    {
     "h": "يعني إيه الـ cognition؟",
     "pts": [
      "الـ <b>Cognition</b> بيشمل التفكير، والتذكر، والتعلم، والسرحان (daydreaming)، واتخاذ القرارات، والرؤية، والقراية، والكلام، والكتابة…",
      "طرق لتصنيف الـ cognition على مستوى أعلى: <b>fast vs slow thinking (Kahneman, 2011)</b>."
     ]
    },
    {
     "h": "نشاط: أنهي حاجة فيها fast thinking وأنهي فيها slow thinking؟",
     "pts": [
      "الـ slide بتسأل أنهي من دول فيه fast thinking وأنهي فيه slow thinking:",
      "<span class=\"ltr\">2 + 2 =</span>",
      "<span class=\"ltr\">21 × 29 =</span>",
      "لون عينيك إيه؟",
      "كام لون في قوس قزح؟",
      "كام شهر في السنة فيه 31 يوم؟",
      "اسم أول مدرسة دخلتها إيه؟",
      "الـ slide مش بتدي إجابات؛ ده سؤال للمناقشة في المحاضرة."
     ],
     "figH": {
      "fast-slow": "تفكير سريع ولا بطيء؟ صنّف الأسئلة"
     }
    },
    {
     "h": "فهم الـ cognition بيساعد في إيه؟",
     "pts": [
      "بيدينا معرفة بالحاجات اللي نقدر نتوقع إن الـ users يعملوها واللي منقدرش نتوقعها منهم.",
      "بيحدد ويشرح طبيعة وأسباب المشاكل اللي الـ users بيقابلوها.",
      "بيوفر theories، و modeling tools، و guidance، و methods ممكن توصلنا لـ design أحسن للـ interactive products."
     ]
    },
    {
     "h": "الـ Cognitive processes",
     "pts": [
      "(1) الـ Attention",
      "(2) الـ Perception",
      "(3) الـ Memory",
      "(4) الـ Learning",
      "(5) الـ Reading والـ speaking والـ listening",
      "(6) الـ Problem-solving والـ planning والـ reasoning والـ decision-making"
     ]
    },
    {
     "h": "الـ Attention",
     "pts": [
      "الـ <b>Attention</b> بيخلينا نركز على المعلومات اللي ليها علاقة باللي إحنا بنعمله.",
      "بيشمل الحواس السمعية (audio) و/أو البصرية (visual).",
      "فيه attention <b>focused</b> وفيه attention <b>divided</b>.",
      "توصية للـ design: المعلومات اللي على الـ interface لازم تكون متنظمة بشكل يشد الـ attention بتاع الـ users، مثلاً تستخدم perceptual boundaries (windows) وألوان."
     ]
    },
    {
     "h": "نشاط: دوّر على سعر الأوتيل (شاشتين)",
     "pts": [
      "<b>الشاشة الأولى</b> (الـ task: تلاقي سعر الـ double room في الـ Quality Inn في Pennsylvania): شاشة غامقة عنوانها \"Pennsylvania\" والـ entries مكتوبة ورا بعض.<br>• كل entry على شكل:<span class=\"ltr\">City Motel/Hotel: Name</span>وتحتها في السطر اللي بعده رقم التليفون وسعر الـ S (single) والـ D (double).<br>• مثال:<span class=\"ltr\">Bedford Motel/Hotel: Crinaline Courts (814) 623-9511 S: $118 D: $120</span>",
      "الـ entries اللي في الشاشة الأولى:<span class=\"ltr\"><b>Bedford</b>: Crinaline Courts, Holiday Inn, Midway, Penn Manor, Quality Inn, Terrace</span><span class=\"ltr\"><b>Bradley</b>: De Soto, Holiday House, Holiday Inn</span><span class=\"ltr\"><b>Breezewood</b>: Best Western Plaza, Motel 70</span>والسطر المطلوب هو:<span class=\"ltr\">Bedford Motel/Hotel: Quality Inn (814) 623-5189 S: $123 D: $128</span>",
      "<b>الشاشة التانية</b> (الـ task: تلاقي سعر الـ double room في الـ Holiday Inn في Columbia): شاشة غامقة عنوانها \"South Carolina\" ومترتبة في columns:<span class=\"ltr\">City | Motel/Hotel | Area code | Phone | Rates (Single, Double)</span>وصفوف Charleston متجمعة مع بعض، وصفوف Columbia متجمعة تحتها.",
      "أوتيلات Charleston:<span class=\"ltr\">Best Western, Days Inn, Holiday Inn N, Holiday Inn SW, Howard Johnsons, Ramada Inn, Sheraton Inn</span>أوتيلات Columbia:<span class=\"ltr\">Best Western, Carolina Inn, Days Inn, Holiday Inn NW, Howard Johnsons, Quality Inn, Ramada Inn, Vagabond Inn</span>والصف المطلوب هو:<span class=\"ltr\">Columbia, Holiday Inn NW, 803, 794-9440, $132, $139</span>",
      "الباحث <b>Tullis (1987)</b> لقى إن الشاشتين طلّعوا نتايج مختلفة جداً:<br>• الشاشة الأولى أخدت في المتوسط <b>5.5 ثانية</b> عشان تدوّر فيها؛<br>• والشاشة التانية أخدت <b>3.2 ثانية</b>.",
      "طب ليه، مع إن الاتنين فيهم نفس الـ density من المعلومات؟ السبب هو الـ <b>Spacing</b>:",
      "في الشاشة الأولى، المعلومات لازقة في بعض (bunched up)، وده بيخلي التدوير صعب.",
      "في الشاشة التانية، الحروف متجمعة في vertical categories من المعلومات، وده بيخليه أسهل."
     ],
     "figH": {
      "hotel-search": "دوّر على سعر الفندق: الشاشتين وقت كل واحدة"
     }
    },
    {
     "h": "الـ Multitasking والـ attention",
     "pts": [
      "ينفع نعمل كذا task في نفس الوقت من غير ما واحدة أو أكتر منهم تتأثر بشكل سلبي؟",
      "الـ <b>Multitasking</b> ممكن يخلي الناس يتوهوا من حبل أفكارهم (train of thought)، ويغلطوا، ويحتاجوا يبدأوا من الأول.",
      "الباحثين <b>Ophir et al. (2009)</b> قارنوا بين الـ heavy multitaskers والـ light multitaskers:",
      "الـ heavy multitaskers كانوا أكتر عرضة للتشتت من اللي نادراً ما بيعملوا multitasking.",
      "الـ heavy multitaskers بيتشتتوا بسهولة وبيلاقوا صعوبة في إنهم يفلتروا المعلومات اللي ملهاش لازمة (irrelevant)."
     ]
    },
    {
     "h": "الـ Multitasking في الشغل",
     "pts": [
      "بقى منتشر أكتر وأكتر إن الموظفين يعملوا multitasking.",
      "مثلاً، الناس اللي شغالين في المستشفيات لازم يتابعوا كذا شاشة في أوضة العمليات بتديهم أنواع جديدة من المعلومات real-time.",
      "وده محتاج attention مستمر من الـ clinician عشان يشوف لو فيه أي data غريبة أو شاذة (unusual or anomalous).",
      "فيه احتياج إننا نطوّر attention and scanning strategies جديدة."
     ]
    },
    {
     "h": "إزاي نطلّع alternatives",
     "pts": [
      "البني آدمين بيميلوا إنهم يمسكوا في الحاجة اللي شغالة.",
      "إنك تفكر في alternatives بيساعدك تلاقي designs أحسن.",
      "الـ alternative designs بتيجي منين؟",
      "(1) الـ <b>'Flair and creativity'</b>، يعني research و synthesis.",
      "(2) الـ <b>Cross-fertilization of ideas</b> من وجهات نظر مختلفة.",
      "(3) <b>الـ Users ممكن يطلّعوا designs مختلفة</b>.",
      "(4) الـ <b>Seek inspiration</b>: منتجات و domain شبه بعض، أو منتجات و domain مختلفين."
     ]
    },
    {
     "h": "ينفع تستخدم الموبايل وإنت سايق؟ لأ!",
     "pts": [
      "السؤال معروض مع صورة لست سايقة عربية وإيد واحدة على الدريكسيون وهي بتبص في الموبايل اللي في إيدها التانية.",
      "الإجابة هي <b>لأ!</b>",
      "السواقة متطلبة جداً (very demanding).",
      "السواقين عرضة إنهم يتشتتوا.",
      "فيه احتمال كبير إنهم يعملوا حوادث.",
      "الـ reaction times بتاعة السواقين للأحداث الخارجية بتبقى أطول لما يكونوا بيتكلموا في التليفون في العربية (<b>Caird et al., 2018</b>).",
      "السواقين اللي بيستخدموا الموبايل بيعتمدوا أكتر على توقعاتهم للي غالباً هيحصل بعد كده، عشان المكالمة واخدة الـ attention بتاعهم.",
      "الـ Response time بيبقى أبطأ للأحداث اللي مش متوقعة (<b>Briggs et al., 2018</b>).",
      "السواقين كتير بيحاولوا يتخيلوا وش الشخص التاني (اللي بيكلموه) شكله إيه. وده بينافس على الـ processing resources اللي محتاجينها عشان ياخدوا بالهم من اللي قدامهم ويتصرفوا."
     ],
     "figH": {
      "phone-driving": "ليه استخدام الموبايل وإنت سايق خطر"
     }
    },
    {
     "h": "هل الـ hands-free phones أأمن وإنت سايق؟",
     "pts": [
      "<b>لأ</b>، لأن نفس نوع الـ cognitive processing بيحصل وإنت بتتكلم.",
      "ونفس الحاجة بتحصل لما تتكلم مع راكب قاعد جنبك في الكرسي اللي قدام.",
      "بس الاتنين (السواق والراكب) يقدروا يوقفوا في نص الجملة لو شافوا خطر (hazard)، وده بيخلي السواق يحوّل على الطريق على طول.",
      "فالكلام مع راكب قاعد قدام أقل خطورة من الكلام مع شخص بعيد (remote).",
      "الشخص البعيد اللي على الناحية التانية من التليفون مش شايف اللي السواق شايفه (not privy)، وهيكمل الكلام حتى لو فيه خطر.",
      "وده بيصعّب على السواق إنه يحوّل كل الـ attention بتاعه على الطريق."
     ]
    },
    {
     "h": "الـ Design implications للـ attention",
     "pts": [
      "الـ Context: خلّي المعلومة <b>salient</b> (بارزة) لما يكون لازم ننتبه لها في مرحلة معينة من الـ task.",
      "استخدم techniques عشان توصل لده، مثلاً اللون، والترتيب (ordering)، والـ spacing، والـ underlining، والـ sequencing، والـ animation.",
      "متزحمش الـ visual interfaces بمعلومات كتير أوي (cluttering).",
      "فكّر تصمم طرق مختلفة تدعم إن الـ user يعمل switching بشكل فعال ويرجع للـ interface تاني."
     ]
    },
    {
     "h": "الـ Perception",
     "pts": [
      "الـ <b>Perception</b>: إزاي المعلومات بتتاخد من العالم وبتتحول لـ experiences.",
      "الـ implication الواضحة إننا نصمم representations سهل إنها تتدرك (readily perceivable)، مثلاً:",
      "الـ Text لازم يكون مقروء (legible).",
      "الـ Icons لازم تكون سهل نفرّق بينها ونقراها."
     ]
    },
    {
     "h": "نشاط: الـ color contrast ضد الـ borders والـ white space",
     "pts": [
      "<b>الشاشة الأولى: <bdi dir=\"ltr\">\"Is color contrast good? Find Italian\"</bdi></b>: فيها grid مقاسه <bdi dir=\"ltr\">4&nbsp;×&nbsp;4</bdi> من المجموعات، كل مجموعة list فيها ست أسامي.<br>• مثال على مجموعة:<span class=\"ltr\">Black Hills Forest, Cheyenne River, Social Science, South San Jose, Badlands Park, Juvenile Justice</span>• المجموعات مفصولة عن بعض بالـ <b>color contrast</b> بس (خلفيات لبني فاتح وأبيض بالتبادل).<br>• الكلمة <bdi dir=\"ltr\">\"Italian\"</bdi> هي تاني item في المجموعة اللي في الصف التالت، العمود الأول:<span class=\"ltr\">Performing Arts, Italian, Coaches, McKees Rocks, Glenwood Springs, Urban Affairs</span>",
      "<b>الشاشة التانية: <bdi dir=\"ltr\">\"Are borders and white space better? Find French\"</bdi></b>: فيها grid مقاسه <bdi dir=\"ltr\">4&nbsp;×&nbsp;4</bdi> من مجموعات فيها ست أسامي.<br>• مثال على مجموعة:<span class=\"ltr\">Webmaster, Russian, Athletics, Go Shockers, Degree Options, Newsletter</span>• كل مجموعة جوه <b>border</b> ومفصولة عن الباقي بـ <b>white space</b>.<br>• الكلمة <bdi dir=\"ltr\">\"French\"</bdi> في المجموعة اللي في الصف التالت، العمود التالت:<span class=\"ltr\">Staff, Aerospace, Choral Dept., Alberg Hall, French, Spanish</span>",
      "الباحث <b>Weller (2004)</b> لقى إن الناس أخدوا وقت أقل عشان يلاقوا الـ items لما المعلومات كانت متجمعة باستخدام <b>border</b> (الشاشة التانية) مقارنة باستخدام <b>color contrast</b> (الشاشة الأولى).",
      "فيه ناس بتقول إن الـ white space الكتير أوي في صفحات الويب بيضر عملية التدوير (search): بيخلي صعب تلاقي المعلومة.",
      "إنت موافق؟ (سؤال للمناقشة؛ الـ slide مش بتدي إجابة)"
     ],
     "figH": {
      "word-grids": "تباين الألوان قصاد الـ borders والمسافات الفاضية: دوّر على الكلمة"
     }
    },
    {
     "h": "نشاط: أنهي واحد أسهل في القراية وليه؟",
     "pts": [
      "الـ slide بتعرض نفس النص، \"What is the time?\"، في خمس مربعات:",
      "(1) كلام أحمر على خلفية أخضر غامق textured (شكلها رخام).",
      "(2) كلام أصفر على خلفية برتقاني.",
      "(3) كلام أحمر على خلفية برتقاني.",
      "(4) كلام أسود على خلفية بيضا.",
      "(5) كلام أبيض على خلفية صفرا (mustard).",
      "الـ slide بتسأل أنهي واحد أسهل في القراية وليه، ومش بتدي إجابة؛ ده سؤال للمناقشة."
     ],
     "figH": {
      "time-boxes": "أنهي نص أسهل في القراية؟"
     }
    },
    {
     "h": "الـ Design implications للـ perception",
     "pts": [
      "الـ Icons لازم تخلي الـ users <b>يفرّقوا</b> معناها بسهولة.",
      "الـ <b>Bordering and spacing</b> طرق بصرية فعالة لتجميع (grouping) المعلومات.",
      "الأصوات لازم تكون مسموعة وسهل نفرّق بينها.",
      "اعمل research على techniques الـ <b>color contrast</b> الصح وإنت بتصمم interface:",
      "الأصفر على أسود أو أزرق تمام.",
      "الأصفر على أخضر أو أبيض ممنوع خالص (a no-no)."
     ]
    }
   ],
   "cards": [
    "التفكير، والتذكر، والتعلم، والسرحان (daydreaming)، واتخاذ القرارات، والرؤية، والقراية، والكلام، والكتابة…",
    "الـ Fast vs slow thinking <bdi dir=\"ltr\">(Kahneman, 2011)</bdi>.",
    "(1) معرفة بالحاجات اللي نقدر نتوقع إن الـ users يعملوها واللي منقدرش.<br>(2) بيحدد ويشرح طبيعة وأسباب المشاكل اللي الـ users بيقابلوها.<br>(3) بيوفر theories و modeling tools و guidance و methods بتوصل لـ interactive products أحسن.",
    "الـ cognitive processes هي:<span class=\"ltr\">Attention; perception; memory; learning; reading, speaking and listening; problem-solving, planning, reasoning and decision-making</span>",
    "بيخلينا نركز على المعلومات اللي ليها علاقة باللي بنعمله. بيشمل الحواس السمعية و/أو البصرية. فيه focused و divided attention.",
    "نظّم المعلومات اللي على الـ interface بشكل يشد الـ attention بتاع الـ users، مثلاً perceptual boundaries (windows) وألوان.",
    "الشاشة الأولى (المعلومات لازقة في بعض): في المتوسط 5.5 ثانية للتدوير. الشاشة التانية (متجمعة في vertical categories): في المتوسط 3.2 ثانية.",
    "الـ Spacing: المعلومات في الشاشة الأولى لازقة في بعض (bunched up)؛ والتانية بتجمّع الحروف في vertical categories من المعلومات.",
    "قارنوا بين الـ heavy والـ light multitaskers: الـ heavy multitaskers كانوا أكتر عرضة للتشتت ولقوا صعوبة في إنهم يفلتروا المعلومات اللي ملهاش لازمة.",
    "الناس بيتوهوا من حبل أفكارهم (train of thought)، وبيغلطوا، وبيحتاجوا يبدأوا من الأول.",
    "ناس شغالين في مستشفى بيتابعوا كذا شاشة فيها معلومات real-time في أوضة العمليات؛ محتاج attention مستمر و attention and scanning strategies جديدة.",
    "(1) الـ 'Flair and creativity'، يعني research و synthesis.<br>(2) الـ Cross-fertilization of ideas من وجهات نظر مختلفة.<br>(3) الـ Users ممكن يطلّعوا designs مختلفة.<br>(4) الـ Seek inspiration، يعني ندوّر على منتجات و domain شبه بعض أو مختلفين.",
    "الـ reaction times بتاعة السواقين للأحداث الخارجية بتبقى أطول لما يكونوا بيتكلموا في التليفون في العربية.",
    "الـ Response time بيبقى أبطأ للأحداث اللي مش متوقعة (السواقين اللي بيستخدموا الموبايل).",
    "لأ، نفس نوع الـ cognitive processing بيحصل وإنت بتتكلم.",
    "الاتنين يقدروا يوقفوا في نص الجملة لما يشوفوا خطر؛ أما الشخص البعيد فمش شايف اللي السواق شايفه (not privy) وبيكمل كلام وقت الخطر.",
    "خلّي المعلومة salient لما نحتاجها في مرحلة من الـ task؛ استخدم اللون، والـ ordering، والـ spacing، والـ underlining، والـ sequencing، والـ animation؛ ابعد عن الـ clutter؛ ادعم الـ switching الفعال والرجوع للـ interface.",
    "إزاي المعلومات بتتاخد من العالم وبتتحول لـ experiences.",
    "الـ Text لازم يكون مقروء (legible)؛ الـ icons لازم تكون سهل نفرّق بينها ونقراها.",
    "الناس أخدوا وقت أقل عشان يلاقوا الـ items المتجمعة باستخدام border (الشاشة التانية) عن اللي باستخدام color contrast (الشاشة الأولى).",
    "فيه ناس بتقول إن الـ white space الكتير أوي في صفحات الويب بيضر الـ search: بيخلي صعب تلاقي المعلومة.",
    "الأصفر على أسود أو أزرق تمام؛ الأصفر على أخضر أو أبيض ممنوع خالص (a no-no).",
    "الـ Icons سهل نفرّق بينها؛ الـ bordering والـ spacing بيجمّعوا المعلومات؛ الأصوات مسموعة وسهل نفرّق بينها؛ اعمل research على الـ color contrast الصح."
   ],
   "qa": [
    "الـ Cognition هو التفكير، والتذكر، والتعلم، والسرحان (daydreaming)، واتخاذ القرارات، والرؤية، والقراية، والكلام، والكتابة… وممكن يتصنف على مستوى أعلى لـ fast vs slow thinking (Kahneman, 2011). فهمه بيساعد لأنه: (1) بيدينا معرفة بالحاجات اللي نقدر نتوقع إن الـ users يعملوها واللي منقدرش نتوقعها منهم<br>(2) بيحدد ويشرح طبيعة وأسباب المشاكل اللي الـ users بيقابلوها<br>(3) بيوفر theories، و modeling tools، و guidance، و methods ممكن توصلنا لـ design أحسن للـ interactive products.",
    "(1) الـ Attention<br>(2) الـ Perception<br>(3) الـ Memory<br>(4) الـ Learning<br>(5) الـ Reading والـ speaking والـ listening<br>(6) الـ Problem-solving والـ planning والـ reasoning والـ decision-making.",
    "الباحث Tullis قارن بين شاشتين فيهم معلومات عن أوتيلات وليهم نفس الـ density من المعلومات. الشاشة الأولى أخدت في المتوسط 5.5 ثانية للتدوير والتانية أخدت 3.2 ثانية. السبب هو الـ spacing: في الشاشة الأولى المعلومات لازقة في بعض (bunched up)، وده بيخلي التدوير صعب؛ وفي التانية الحروف متجمعة في vertical categories من المعلومات، وده بيخليه أسهل.",
    "الـ Multitasking ممكن يخلي الناس يتوهوا من حبل أفكارهم (train of thought)، ويغلطوا، ويحتاجوا يبدأوا من الأول. والباحثين Ophir et al. (2009) قارنوا بين الـ heavy والـ light multitaskers: الـ heavy multitaskers كانوا أكتر عرضة للتشتت من اللي نادراً ما بيعملوا multitasking، وبيتشتتوا بسهولة وبيلاقوا صعوبة في إنهم يفلتروا المعلومات اللي ملهاش لازمة. في الشغل، الـ multitasking بقى منتشر أكتر وأكتر، مثلاً الناس اللي شغالين في المستشفيات بيتابعوا كذا شاشة فيها معلومات real-time في أوضة العمليات، وده محتاج attention مستمر عشان يشوفوا لو فيه data غريبة أو شاذة، فمحتاجين attention and scanning strategies جديدة.",
    "لأ.<br>(1) السواقة متطلبة جداً.<br>(2) السواقين عرضة إنهم يتشتتوا.<br>(3) فيه احتمال كبير إنهم يعملوا حوادث.<br>(4) الـ reaction times للأحداث الخارجية بتبقى أطول لما يكونوا بيتكلموا في التليفون (Caird et al., 2018).<br>(5) السواقين اللي على التليفون بيعتمدوا أكتر على توقعاتهم للي هيحصل بعد كده، عشان المكالمة واخدة الـ attention بتاعهم.<br>(6) الـ Response time بيبقى أبطأ للأحداث اللي مش متوقعة (Briggs et al., 2018).<br>(7) السواقين بيتخيلوا وش الشخص التاني، وده بينافس على الـ processing resources اللي محتاجينها عشان ياخدوا بالهم من اللي قدامهم ويتصرفوا. الـ Hands-free phones مش أأمن، لأن نفس نوع الـ cognitive processing بيحصل وإنت بتتكلم. الكلام مع راكب قاعد قدام أقل خطورة، لأن الاتنين يقدروا يوقفوا في نص الجملة لما يشوفوا خطر، أما الشخص البعيد فمش شايف اللي السواق شايفه وبيكمل كلام، وده بيصعّب على السواق إنه يحوّل كل الـ attention بتاعه على الطريق.",
    "(1) الـ Context: خلّي المعلومة salient لما يكون لازم ننتبه لها في مرحلة معينة من الـ task.<br>(2) استخدم techniques زي اللون، والـ ordering، والـ spacing، والـ underlining، والـ sequencing، والـ animation.<br>(3) متزحمش الـ visual interfaces بمعلومات كتير أوي.<br>(4) فكّر تصمم طرق مختلفة تدعم الـ switching الفعال والرجوع للـ interface.",
    "الـ Perception هو إزاي المعلومات بتتاخد من العالم وبتتحول لـ experiences. الـ Representations لازم تكون سهل إنها تتدرك، مثلاً الـ text يكون مقروء والـ icons سهل نفرّق بينها ونقراها. والباحث Weller (2004) لقى إن الناس لقوا الـ items أسرع لما المعلومات كانت متجمعة باستخدام border عن لما كانت باستخدام color contrast. الـ Design implications:<br>(1) الـ icons لازم تخلي الـ users يفرّقوا معناها بسهولة<br>(2) الـ bordering والـ spacing طرق بصرية فعالة لتجميع المعلومات<br>(3) الأصوات لازم تكون مسموعة وسهل نفرّق بينها<br>(4) اعمل research على techniques الـ color contrast الصح: الأصفر على أسود أو أزرق تمام، والأصفر على أخضر أو أبيض ممنوع خالص (a no-no).",
    "البني آدمين بيميلوا إنهم يمسكوا في الحاجة اللي شغالة، بس إنك تفكر في alternatives بيساعدك تلاقي designs أحسن. الـ Alternatives بتيجي من:<br>(1) الـ 'Flair and creativity'، يعني research و synthesis<br>(2) الـ Cross-fertilization of ideas من وجهات نظر مختلفة<br>(3) الـ Users ممكن يطلّعوا designs مختلفة<br>(4) الـ Seek inspiration: منتجات و domain شبه بعض، أو منتجات و domain مختلفين."
   ],
   "quiz": [
    [
     "صح. الـ slide بتصنّف الـ cognition على مستوى أعلى لـ fast vs slow thinking، وبتستشهد بـ Kahneman (2011). <bdi dir=\"ltr\">(L3, What is cognition?)</bdi>",
     "الباحثين Ophir et al. (2009) قارنوا بين الـ heavy والـ light multitaskers في جزء الـ multitasking؛ ده مش طريقة لتصنيف الـ cognition.",
     "الـ Focused والـ divided دول أنواع الـ attention، و Tullis (1987) هي دراسة التدوير في الشاشات، مش تصنيف للـ cognition.",
     "الباحث Weller (2004) قارن بين التجميع بالـ border والتجميع بالـ color contrast في الـ perception؛ ده مش تصنيف للـ cognition."
    ],
    [
     "الـ Memory هي تالت cognitive process في الـ slide.",
     "صح. الـ cognitive processes هي الـ attention، والـ perception، والـ memory، والـ learning، والـ <bdi dir=\"ltr\">reading/speaking/listening</bdi>، والـ <bdi dir=\"ltr\">problem-solving/planning/reasoning/decision-making</bdi>؛ والـ prototyping مش منهم. <bdi dir=\"ltr\">(L3, Cognitive processes)</bdi>",
     "الـ Perception هي تاني cognitive process في الـ slide.",
     "دي سادس cognitive process في الـ slide."
    ],
    [
     "صح. دي واحدة من التلات طرق اللي فهم الـ cognition بيساعد بيها، جنب إننا نعرف الـ users يقدروا يعملوا إيه وميقدروش يعملوا إيه، وإنه بيوفر theories و tools و methods. <bdi dir=\"ltr\">(L3, How can understanding cognition help?)</bdi>",
     "الـ slide حاطة الكلام ده بالظبط كواحدة من الطرق اللي فهم الـ cognition بيساعد بيها."
    ],
    [
     "ده تعريف الـ perception، مش الـ attention.",
     "الـ slide بتقول إن الـ attention بيشمل الحواس السمعية و/أو البصرية، مش البصرية بس.",
     "صح. ده تعريف الـ attention في الـ slide، وهو بيشمل الحواس السمعية و/أو البصرية وممكن يكون focused أو divided. <bdi dir=\"ltr\">(L3, Attention)</bdi>",
     "المحاضرة بتسأل هل ده ممكن أصلاً، وبتقول إن الـ multitasking بيسبب أخطاء وإن الواحد يتوه من حبل أفكاره؛ ده مش تعريف الـ attention."
    ],
    [
     "الـ 5.5 ثانية كانت المتوسط بتاع الشاشة الأولى، اللي المعلومات فيها كانت لازقة في بعض.",
     "صح. الشاشة الأولى أخدت في المتوسط 5.5 ثانية والشاشة التانية أخدت 3.2 ثانية. <bdi dir=\"ltr\">(L3, Activity: find the hotel price (two screens))</bdi>",
     "الرقم ده مش موجود في الـ slides؛ الشاشة التانية أخدت 3.2 ثانية.",
     "الرقم ده مش موجود في الـ slides؛ الوقتين كانوا 5.5 s و 3.2 s."
    ],
    [
     "الـ slide مش بتذكر اللون كسبب؛ السبب اللي بتديه هو الـ spacing.",
     "الشاشتين كان فيهم نفس الـ density من المعلومات؛ والسبب المذكور هو الـ spacing.",
     "صح. الشاشة الأولى بتلزّق المعلومات في بعض، أما التانية فبتجمّع الحروف في vertical categories، وده بيخلي التدوير أسهل. <bdi dir=\"ltr\">(L3, Activity: find the hotel price (two screens))</bdi>",
     "الـ Borders هي طريقة التجميع في الـ activity بتاع Weller (2004)، مش في شاشات Tullis."
    ],
    [
     "العكس: الـ heavy multitaskers بيلاقوا صعوبة في إنهم يفلتروا المعلومات اللي ملهاش لازمة.",
     "الدراسة لقت إن الـ heavy multitaskers كانوا أكتر عرضة للتشتت.",
     "الـ heavy multitaskers هم اللي كانوا أكتر عرضة للتشتت، مش الـ light.",
     "صح. الـ heavy multitaskers بيتشتتوا بسهولة وبيلاقوا صعوبة في إنهم يفلتروا المعلومات اللي ملهاش لازمة. <bdi dir=\"ltr\">(L3, Multitasking and attention)</bdi>"
    ],
    [
     "صح. الـ slide بتقول التأثيرات دي بالظبط للـ multitasking. <bdi dir=\"ltr\">(L3, Multitasking and attention)</bdi>",
     "الـ slide بتقول إن الـ multitasking ممكن يسبب المشاكل دي بالظبط."
    ],
    [
     "صح. لازم يدّوا attention مستمر للمعلومات الـ real-time عشان يشوفوا لو فيه أي data غريبة أو شاذة. <bdi dir=\"ltr\">(L3, Multitasking at work)</bdi>",
     "ده مش المثال اللي في الـ slide؛ مثال الـ multitasking في الشغل هو الناس اللي شغالين في المستشفى في أوضة العمليات.",
     "الطيارين مش مذكورين في المحاضرة؛ المثال هو الناس اللي شغالين في المستشفى.",
     "الطلبة مش هم المثال اللي في الـ slide؛ المثال هو الناس اللي شغالين في المستشفى في أوضة العمليات."
    ],
    [
     "ده أول مصدر مذكور في الـ slide.",
     "ده تاني مصدر مذكور في الـ slide.",
     "صح. الـ slide بتقول إن البني آدمين بيميلوا إنهم يمسكوا في الحاجة اللي شغالة، بس التفكير في alternatives بيساعد نلاقي designs أحسن؛ فده مش مذكور كمصدر. الـ alternative designs بتيجي من 'flair and creativity'، والـ cross-fertilization of ideas، وإن الـ users يطلّعوا designs مختلفة، والـ seek inspiration. <bdi dir=\"ltr\">(L3, How to generate alternatives)</bdi>",
     "ده رابع مصدر مذكور في الـ slide."
    ],
    [
     "الباحث Tullis (1987) درس وقت التدوير في شاشتين فيهم معلومات عن أوتيلات.",
     "صح. الـ slide بتستشهد بـ Caird et al. (2018) إن الـ reaction times بتبقى أطول لما السواق بيتكلم في التليفون في العربية. <bdi dir=\"ltr\">(L3, Is it OK to use a phone when driving? No!)</bdi>",
     "الباحث Weller (2004) درس تجميع المعلومات بالـ borders مقابل الـ color contrast.",
     "الباحثين Ophir et al. (2009) قارنوا بين الـ heavy والـ light multitaskers."
    ],
    [
     "الـ slide بتقول لأ: نفس نوع الـ cognitive processing بيحصل وإنت بتتكلم، فالـ hands-free مش بيخليها أأمن.",
     "صح. الـ Hands-free phones مش أأمن، لأن نفس نوع الـ cognitive processing بيحصل وإنت بتتكلم. <bdi dir=\"ltr\">(L3, Are hands-free phones safer to use when driving?)</bdi>"
    ],
    [
     "علو الصوت مش مذكور؛ السبب إن الراكب يقدر يشوف الخطر ويبطّل كلام.",
     "الـ slide بتقول إن نفس الحاجة (نفس الـ processing) بتحصل لما تتكلم مع راكب قاعد قدام.",
     "صح. الشخص البعيد بيكمل المكالمة وقت الخطر، وده بيصعّب على السواق إنه يحوّل كل الـ attention بتاعه على الطريق. <bdi dir=\"ltr\">(L3, Are hands-free phones safer to use when driving?)</bdi>",
     "ده مش مذكور؛ السبب إن الراكب يقدر يوقف في نص الجملة لما يشوف خطر."
    ],
    [
     "الـ slide بتقول العكس: متزحمش الـ visual interfaces بمعلومات كتير أوي.",
     "صح. استخدم techniques زي اللون، والـ ordering، والـ spacing، والـ underlining، والـ sequencing، والـ animation. <bdi dir=\"ltr\">(L3, Design implications for attention)</bdi>",
     "اللون والـ animation مذكورين كـ techniques عشان تخلي المعلومة salient.",
     "الـ slide بتقول ادعم الـ switching الفعال والرجوع للـ interface."
    ],
    [
     "صح. ده تعريف الـ slide؛ والـ implication الواضحة إننا نصمم representations سهل إنها تتدرك. <bdi dir=\"ltr\">(L3, Perception)</bdi>",
     "ده تعريف الـ attention.",
     "دي أمثلة على الـ cognition بشكل عام.",
     "ده الـ multitasking."
    ],
    [
     "ده عكس النتيجة: الـ borders (الشاشة التانية) كانت أسرع من الـ color contrast (الشاشة الأولى).",
     "ده رأي 'some' بيقولوه، وبعده سؤال \"Do you agree?\"؛ مش نتيجة Weller.",
     "صح. الباحث Weller (2004) لقى إن التجميع بالـ border (الشاشة التانية) كسب الـ color contrast (الشاشة الأولى). <bdi dir=\"ltr\">(L3, Activity: color contrast vs borders and white space)</bdi>",
     "دي نتيجة Tullis (1987) للشاشة الأولى بتاعة الأوتيلات."
    ],
    [
     "الـ slide بتقول إن الأصفر على أسود تمام.",
     "الـ slide بتقول إن الأصفر على أزرق تمام.",
     "صح. الأصفر على أخضر أو أبيض ممنوع خالص (a no-no)، أما الأصفر على أسود أو أزرق فتمام. <bdi dir=\"ltr\">(L3, Design implications for perception)</bdi>",
     "الـ slide مش بتقول إن الأسود على أبيض a no-no؛ التركيبات الممنوعة هي الأصفر على أخضر أو أبيض."
    ],
    [
     "صح. دي واحدة من الـ design implications للـ perception. <bdi dir=\"ltr\">(L3, Design implications for perception)</bdi>",
     "الـ slide حاطة الجملة دي كـ design implication."
    ]
   ],
   "extra": [
    [
     "غلط. المحاضرة بتقول الـ attention بيشمل الحواس السمعية و/أو البصرية، مش البصرية بس.",
     "غلط. السمعية لوحدها ناقصة، المحاضرة بتقول audio و/أو visual.",
     "صح. الـ attention بيشمل الحواس السمعية و/أو البصرية. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. اللمس والشم مش مذكورين، المحاضرة بتقول السمعية و/أو البصرية."
    ],
    [
     "صح. الـ slide بتقول فيه attention من نوع focused ونوع divided. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. المحاضرة فعلاً بتذكر الـ focused والـ divided attention."
    ],
    [
     "صح. مثال الـ slide هو الـ perceptual boundaries (windows) والألوان. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. الـ procedures الطويلة المعقدة بتزود الـ cognitive load، دي حاجة نبعد عنها مش طريقة نشد بيها الـ attention.",
     "غلط. ده اسمه cluttering، والـ design implications بتقول نبعد عنه.",
     "غلط. المعلومات الـ bunched up هي اللي خلت شاشة Tullis الأولى أصعب في التدوير."
    ],
    [
     "غلط. الـ 3.2 ثانية دي الشاشة التانية، اللي متجمعة في vertical categories.",
     "غلط. الـ 2.3 ثانية دي الفرق بين الشاشتين، مش وقت تدوير.",
     "غلط. مفيش شاشة في الدراسة أخدت 7.2 ثانية.",
     "صح. الشاشة الأولى أخدت في المتوسط 5.5 ثانية للتدوير. <bdi dir=\"ltr\">(L3)</bdi>"
    ],
    [
     "غلط. الفرق مش 1.7، الحساب هو:<span class=\"ltr\">5.5 − 3.2 = 2.3</span>",
     "صح. الحساب:<span class=\"ltr\">5.5 − 3.2 = 2.3 s</span>يعني أسرع بـ 2.3 ثانية. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. الـ 3.2 ثانية دي وقت الشاشة التانية نفسها، مش الفرق.",
     "غلط. الـ 8.7 دي مجموع الاتنين، مش الفرق."
    ],
    [
     "غلط. الشاشتين فيهم نفس الـ density من المعلومات، والفرق كان في الـ spacing.",
     "صح. الشاشتين فيهم نفس الـ density، والتانية كانت أسرع بسبب الـ spacing (الـ vertical categories). <bdi dir=\"ltr\">(L3)</bdi>"
    ],
    [
     "غلط. الباحث Weller قارن التجميع بالـ border قصاد الـ color contrast (شاشتين Italian و French).",
     "غلط. الباحثين Ophir et al. قارنوا الـ heavy بالـ light multitaskers.",
     "صح. الباحث Tullis (1987) قاس وقت شاشتين الأوتيلات: 5.5 ثانية قصاد 3.2 ثانية. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. الباحثين Caird et al. درسوا الـ reaction times للسواقين وهما بيتكلموا في التليفون."
    ],
    [
     "صح. الـ heavy multitaskers بيتشتتوا بسهولة وبيلاقوا صعوبة يفلتروا المعلومات اللي ملهاش لازمة. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. ده بالظبط اللي Ophir et al. لقوه عن الـ heavy multitaskers."
    ],
    [
     "غلط. المحاضرة مقالتش كده، ورقم 7 ده من نظرية Miller عن الـ memory.",
     "صح. محتاجين attention مستمر عشان نلاقي أي data غريبة، فلازم attention and scanning strategies جديدة. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. الـ hands-free phones اتذكرت في مثال السواقة بس.",
     "غلط. العكس، الـ clinician محتاج attention مستمر عشان يشوف لو فيه data غريبة أو شاذة."
    ],
    [
     "غلط. الـ multitasking موضوعه الـ attention، مش توليد الـ alternatives.",
     "غلط. ده من الـ memory، وهو بالعكس، إحنا بنعمل recognize أحسن من الـ recall.",
     "غلط. الـ learn by doing عن الطريقة اللي الناس بتفضل تتعلم بيها، مش عن الـ alternatives.",
     "صح. البني آدمين بيميلوا يمسكوا في الحاجة اللي شغالة، والتفكير في alternatives بيساعد نلاقي designs أحسن. <bdi dir=\"ltr\">(L3)</bdi>"
    ],
    [
     "غلط. ده الـ cross-fertilization of ideas، وده مصدر تاني.",
     "غلط. إن الـ users يطلّعوا designs ده مصدر لوحده في الـ list.",
     "غلط. ده الـ seek inspiration.",
     "صح. الـ 'Flair and creativity' يعني research و synthesis. <bdi dir=\"ltr\">(L3)</bdi>"
    ],
    [
     "غلط. المحاضرة بتقول الـ inspiration ممكن ييجي من منتجات و domain شبه بعض أو مختلفين.",
     "صح. الـ seek inspiration بيبقى من منتجات و domain شبه بعض أو مختلفين. <bdi dir=\"ltr\">(L3)</bdi>"
    ],
    [
     "صح. عشان المكالمة واخدة الـ attention، السواق بيعتمد أكتر على توقعاته للي هيحصل. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. الراكب اتذكر كطرف كلام أقل خطورة، مش حاجة السواق بيعتمد عليها.",
     "غلط. الـ perceptual boundaries توصية design للـ interface، مش جزء من مثال السواقة.",
     "غلط. الـ reaction times بتبقى أطول مش أسرع وإنت بتتكلم في التليفون <bdi dir=\"ltr\">(Caird et al., 2018)</bdi>."
    ],
    [
     "غلط. الـ hands-free مش أأمن، لأن نفس الـ cognitive processing بيحصل وإنت بتتكلم.",
     "صح. الباحثين Briggs et al. (2018) لقوا إن الـ response time أبطأ للأحداث اللي مش متوقعة. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. بالعكس، الراكب أقل خطورة من الشخص الـ remote.",
     "غلط. ده عكس Ophir et al. (2009)، الـ heavy multitaskers بيلاقوا الـ filtering صعب."
    ],
    [
     "صح. السواق كتير بيتخيل وش اللي بيكلمه، وده بينافس على الـ processing resources اللي محتاجها للطريق. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. المحاضرة قالت ده بالظبط كسبب إن الموبايل خطر وإنت سايق."
    ],
    [
     "غلط. نفس الحاجة (نفس الـ cognitive processing) بتحصل مع الراكب، هو بس أقل خطورة من الـ remote caller.",
     "صح. نفس الـ processing بيحصل مع الراكب، وهو أقل خطورة بس عشان الاتنين يقدروا يوقفوا في نص الجملة لو فيه hazard. <bdi dir=\"ltr\">(L3)</bdi>"
    ],
    [
     "غلط. ده اللي الراكب اللي قدام يقدر يعمله، لأنه شايف الـ hazard هو كمان.",
     "غلط. المحاضرة بتقول العكس، بيصعب على السواق يحوّل كل الـ attention للطريق.",
     "صح. الشخص الـ remote بيكمل كلام وقت الـ hazard، وده بيصعّب على السواق يحوّل كل الـ attention للطريق. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. الـ reaction times بتطول مش بتقصر وإنت بتتكلم في التليفون."
    ],
    [
     "غلط. الـ ordering موجود في الـ list (اللون، والـ ordering، والـ spacing، والـ underlining، والـ sequencing، والـ animation).",
     "غلط. الـ animation من الـ techniques اللي في الـ list.",
     "غلط. الـ underlining من الـ techniques اللي في الـ list.",
     "صح. الـ time stamping طريقة لـ labelling الـ digital information (من الـ memory)، مش technique للـ attention. <bdi dir=\"ltr\">(L3)</bdi>"
    ],
    [
     "صح. متزحمش الـ visual interfaces بمعلومات كتير. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. البعد عن الـ cluttering واحدة من الـ design implications الأربعة للـ attention."
    ],
    [
     "صح. الـ text لازم يكون legible والـ icons سهل نفرّق بينها ونقراها. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. ده design implication للقراية والكلام والسماع (من محاضرة 4).",
     "غلط. ده design implication للـ memory (من محاضرة 4).",
     "غلط. دعم الـ switching والرجوع ده design implication للـ attention."
    ],
    [
     "غلط. ده الـ color contrast، واتستخدم في شاشة الـ Italian.",
     "صح. الشاشة التانية استخدمت border و white space، والناس لقوا الـ items فيها أسرع. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. الـ vertical categories دي وصف شاشة Tullis التانية بتاعة الأوتيلات.",
     "غلط. المعلومات الـ bunched up دي وصف شاشة Tullis الأولى."
    ],
    [
     "غلط. الأصفر على أسود أو أزرق تمام، والممنوع هو الأصفر على أخضر أو أبيض.",
     "صح. الأصفر على أسود (أو أزرق) تمام، والممنوع هو الأصفر على أخضر أو أبيض. <bdi dir=\"ltr\">(L3)</bdi>"
    ],
    [
     "صح. فيه ناس بتقول إن الـ white space الكتير بيصعّب إنك تلاقي المعلومة. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. المحاضرة فعلاً بتذكر الرأي ده (وبتسأل إنت موافق ولا لأ)."
    ],
    [
     "صح. الأصوات لازم تكون مسموعة وسهل نفرّق بينها. <bdi dir=\"ltr\">(L3)</bdi>",
     "غلط. الـ salience والـ animation دول techniques للـ attention في المعلومات البصرية، مش قاعدة الأصوات.",
     "غلط. المحاضرة بتطلب الأصوات تبقى مسموعة وسهل نفرّق بينها، مفيش حاجة عن طويلة أو مستمرة.",
     "غلط. الـ bordering والـ spacing بيجمعوا المعلومات البصرية، ملهمش علاقة بالأصوات."
    ]
   ]
  },
  "4": {
   "notes": [
    {
     "h": "الـ Memory",
     "pts": [
      "الـ <b>Memory</b> معناها إننا نفتكر أنواع مختلفة من المعرفة اللي بتخلي الناس تتصرف صح، زي مثلاً إنك تتعرف على وش حد أو تفتكر اسمه.",
      "إحنا الأول بنعمل <b>encode</b> للمعرفة وبعدين بنعملها <b>retrieve</b>.",
      "إحنا مش بنفتكر كل حاجة: الـ memory فيها <b>filtering</b> و processing للحاجات اللي بنركز معاها (attended to).",
      "الـ <b>Context</b> مهم في طريقة ما بنفتكر بيها (يعني فين، وإمتى، وإزاي، وهكذا).",
      "إحنا بنعمل <b>recognize</b> للحاجات أحسن بكتير من إننا نعملها <b>recall</b>.",
      "بنفتكر حاجات أقل عن الأشياء اللي صورناها بالكاميرا عن لما بنشوفها بعينينا على طول (<b>Henkel, 2014</b>)."
     ]
    },
    {
     "h": "الـ Context مهم",
     "pts": [
      "الـ Context بيأثر على قد إيه المعلومة ممكن نعملها retrieve بعد كده.",
      "ساعات بيبقى صعب على الناس يفتكروا معلومة اتعملها encode في context مختلف.",
      "مثال:<span class=\"ltr\">\"You are on a train and someone comes up to you and says hello. You don't recognize him for a few moments, but then realize it is one of your neighbors. You are only used to seeing your neighbor in the hallway of your apartment building, and seeing him out of context makes him difficult to recognize initially.\"</span>يعني إنت في القطر وحد جه سلّم عليك، مش عارفه لثواني وبعدين تكتشف إنه جارك، عشان إنت متعود تشوفه في طرقة العمارة بس، فلما شفته out of context بقى صعب تعرفه في الأول."
     ]
    },
    {
     "h": "نشاط (Activity): إيه اللي سهل نفتكره",
     "pts": [
      "نشاط (Activity): حاول تفتكر تواريخ أعياد ميلاد جدودك.",
      "حاول تفتكر غلاف آخر كتابين قريتهم.",
      "أنهي فيهم كان أسهل؟ وليه؟",
      "الناس شاطرة جداً في إنها تفتكر الـ <b>visual cues</b> عن الحاجات، زي لون الحاجات، ومكان الأشياء، والعلامات اللي على أي حاجة.",
      "وبيلاقوا صعوبة أكتر في إنهم يتعلموا ويفتكروا الـ <b>arbitrary material</b>، زي أعياد الميلاد وأرقام التليفونات."
     ],
     "figH": {
      "remember-activity": "إيه السهل نفتكره: الإشارات المرئية قصاد المعلومات العشوائية"
     }
    },
    {
     "h": "المشكلة في الـ '7, + or - 2' الكلاسيكية",
     "pts": [
      "نظرية <b>George Miller (1956)</b> عن قد إيه معلومات الناس تقدر تفتكرها.",
      "الـ immediate memory capacity عند الناس محدودة جداً بـ <b>7, + or - 2</b>.",
      "اتطبقت في الـ interaction design لما بنفكر هنعرض كام option.",
      "بس هل ده استخدام كويس لنظرية في الـ HCI؟ هل هي مفيدة؟ (أسئلة للنقاش؛ السلايد مش بيدي إجابة)",
      "لما بنعمل interface، هل المفروض الـ designer:<br>• يعرض 7 options بس في الـ menu؟<br>• يعرض 7 icons بس على الـ tool bar؟<br>• ميحطش أكتر من 7 bullets في list؟<br>• يحط 7 items بس في الـ pull down menu؟<br>• يحط 7 tabs بس فوق في صفحة الموقع؟<br>(سؤال للنقاش؛ السلايد مش بيدي إجابة)",
      "السلايد فيها صف من 7 smiley faces بألوان مختلفة (أحمر، بنفسجي، أزرق، أصفر، أسود، أبيض، لبني)."
     ],
     "figH": {
      "seven-plus-minus": "قاعدة Miller بتاعة 7 ± 2: نعرض كام اختيار؟"
     }
    },
    {
     "h": "الـ Design implications للـ memory",
     "pts": [
      "نقلل الـ <b>cognitive load</b> بإننا نبعد عن الـ procedures الطويلة والمعقدة عشان نخلّص الـ tasks.",
      "نصمم interfaces بتشجع على الـ <b>recognition بدل الـ recall</b>.",
      "ندي الـ users طرق مختلفة لـ <b>labelling الـ digital information</b> عشان يساعدهم يعرفوها تاني بسهولة، زي الـ folders، والـ categories، واللون، والـ flagging، والـ time stamping."
     ]
    },
    {
     "h": "الـ Learning",
     "pts": [
      "الـ <b>Learning</b> معناه تجميع skills ومعرفة، وده بيعتمد على الـ memory.",
      "فيه نوعين أساسيين:<br>• الـ <b>incidental learning</b> (زي إنك تتعرف على وشوش الناس، أو إيه اللي عملته النهارده)<br>• الـ <b>intentional learning</b> (زي المذاكرة لامتحان، أو إنك تتعلم تطبخ).",
      "الـ Intentional learning أصعب بكتير!",
      "فيه technologies كتير اتعملت عشان تساعد (زي الـ multimedia، والـ animations، والـ VR).",
      "الناس بتلاقي صعوبة إنها تتعلم من إنها تمشي ورا instructions في manual.",
      "الناس بتفضل <b>تتعلم بالممارسة (learn by doing)</b>."
     ]
    },
    {
     "h": "الـ Design implications للـ learning",
     "pts": [
      "نصمم interfaces بـ<b>تشجع على الـ exploration</b>.",
      "نصمم interfaces بـ<b>تقيّد وتوجّه (constrain and guide)</b> اللي بيتعلموا.",
      "الـ <b>Dynamically linking</b> بين الـ concepts والـ representations ممكن يسهّل تعلم الحاجات المعقدة."
     ]
    },
    {
     "h": "القراية والكلام والسماع<span class=\"ltr\">Reading, speaking, and listening</span>",
     "pts": [
      "السهولة اللي الناس بتقرا أو تسمع أو تتكلم بيها بتختلف:",
      "ناس كتير بتفضل الـ <b>listening</b> عن القراية.",
      "الـ <b>Reading</b> ممكن تبقى أسرع من الكلام أو السماع.",
      "الـ Listening محتاج cognitive effort أقل من القراية أو الكلام."
     ]
    },
    {
     "h": "الـ Applications",
     "pts": [
      "الـ <b>Voice user interfaces</b> بتخلي الـ users يتفاعلوا معاها بإنهم يسألوا أسئلة، زي Google Voice و Siri و Alexa.",
      "الـ <b>Speech-output systems</b> بتستخدم speech متولد صناعياً (artificially-generated)، زي الـ written text-to-speech systems للناس ضعاف البصر (visually impaired).",
      "الـ <b>Natural-language systems</b> بتخلي الـ users يكتبوا أسئلة وبترد عليهم بردود نصية (text-based)، زي الـ chatbots."
     ]
    },
    {
     "h": "الـ Design implications للقراية والكلام والسماع",
     "pts": [
      "الـ menus والـ instructions اللي بالصوت (speech-based) لازم تبقى <b>قصيرة</b>.",
      "<b>نبرز الـ intonation</b> بتاع الأصوات المتولدة صناعياً: لأنها أصعب في الفهم من الأصوات البشرية.",
      "ندي فرص إن الـ user <b>يكبّر النص</b> على الشاشة."
     ]
    },
    {
     "h": "الـ Problem-solving والـ planning والـ reasoning والـ decision-making",
     "pts": [
      "كل العمليات دي فيها <b>reflective cognition</b>، زي إنك تفكر هتعمل إيه، وإيه الـ options، وإيه العواقب (consequences).",
      "غالباً بتبقى فيها عمليات واعية (conscious processes)، ونقاش مع الناس (أو مع نفسك)، واستخدام <b>artifacts</b>، زي الخرايط، والكتب، والورقة والقلم.",
      "ممكن تبقى فيها إنك تمشي في scenarios مختلفة وتقرر أنهي فيهم الـ option الأحسن.",
      "إنك توازن بين البدائل (Weighing up alternatives)."
     ]
    }
   ],
   "cards": [
    "إننا نفتكر أنواع مختلفة من المعرفة اللي بتخلي الناس تتصرف صح (زي إنك تتعرف على وش حد أو تفتكر اسمه).",
    "الأول encode، وبعدين retrieve للمعرفة.",
    "لأ. الـ memory فيها filtering و processing للحاجات اللي بنركز معاها.",
    "إحنا بنعمل recognize للحاجات أحسن بكتير من إننا نعملها recall.",
    "بنفتكر حاجات أقل عن الأشياء اللي صورناها عن لما بنشوفها بعينينا على طول.",
    "قد إيه المعلومة ممكن نعملها retrieve بعد كده. (الـ Context يعني فين، وإمتى، وإزاي، وهكذا؛ وممكن يبقى صعب تفتكر معلومة اتعملها encode في context مختلف.)",
    "جار إنت متعود تشوفه في طرقة العمارة بس سلّم عليك في القطر؛ وهو out of context بيبقى صعب تعرفه في الأول.",
    "الـ Visual cues: لون الحاجات، ومكان الأشياء، والعلامات اللي على أي حاجة.",
    "الـ Arbitrary material، زي أعياد الميلاد وأرقام التليفونات.",
    "نظرية بتقول إن الـ immediate memory capacity عند الناس محدودة جداً بـ 7, + or - 2؛ واتطبقت في الـ interaction design لما بنقرر هنعرض كام option.",
    "(1) نقلل الـ cognitive load بإننا نبعد عن الـ procedures الطويلة والمعقدة.<br>(2) نشجع على الـ recognition بدل الـ recall.<br>(3) ندي طرق مختلفة لـ labelling الـ digital information، زي الـ folders والـ categories واللون والـ flagging والـ time stamping.",
    "تجميع skills ومعرفة، وده بيعتمد على الـ memory.",
    "إنك تتعرف على وشوش الناس، أو إيه اللي عملته النهارده.",
    "المذاكرة لامتحان، أو إنك تتعلم تطبخ. والـ Intentional learning أصعب بكتير.",
    "الـ Multimedia، والـ animations، والـ VR.",
    "بالممارسة (by doing). وبيلاقوا صعوبة إنهم يتعلموا من إنهم يمشوا ورا instructions في manual.",
    "(1) نشجع على الـ exploration<br>(2) نقيّد ونوجّه اللي بيتعلموا (constrain and guide)<br>(3) نعمل dynamic linking بين الـ concepts والـ representations عشان نسهّل تعلم الحاجات المعقدة.",
    "ناس كتير بتفضل السماع عن القراية؛ القراية ممكن تبقى أسرع من الكلام أو السماع؛ السماع محتاج cognitive effort أقل من القراية أو الكلام.",
    "بتخلي الـ users يتفاعلوا بإنهم يسألوا أسئلة، زي Google Voice و Siri و Alexa.",
    "بتستخدم speech متولد صناعياً، زي الـ written text-to-speech systems للناس ضعاف البصر.",
    "بتخلي الـ users يكتبوا أسئلة وبترد بردود نصية، زي الـ chatbots.",
    "(1) الـ menus والـ instructions بالصوت تكون قصيرة<br>(2) نبرز الـ intonation بتاع الأصوات المتولدة صناعياً (أصعب في الفهم من الأصوات البشرية)<br>(3) نسمح بتكبير النص على الشاشة.",
    "الـ Reflective cognition: إنك تفكر هتعمل إيه، وإيه الـ options، وإيه العواقب.",
    "الخرايط، والكتب، والورقة والقلم."
   ],
   "qa": [
    "الـ Memory معناها إننا نفتكر أنواع مختلفة من المعرفة اللي بتخلي الناس تتصرف صح، زي مثلاً إنك تتعرف على وش حد أو تفتكر اسمه.<br>(1) إحنا الأول بنعمل encode للمعرفة وبعدين بنعملها retrieve.<br>(2) إحنا مش بنفتكر كل حاجة: فيها filtering و processing للحاجات اللي بنركز معاها.<br>(3) الـ Context مهم في طريقة ما بنفتكر بيها (فين، وإمتى، وإزاي، وهكذا).<br>(4) إحنا بنعمل recognize للحاجات أحسن بكتير من إننا نعملها recall.<br>(5) بنفتكر حاجات أقل عن الأشياء اللي صورناها عن لما بنشوفها بعينينا على طول (Henkel, 2014).",
    "الـ Context بيأثر على قد إيه المعلومة ممكن نعملها retrieve بعد كده، وممكن يبقى صعب تفتكر معلومة اتعملها encode في context مختلف. مثال: إنت في القطر وحد جه قالك hello؛ مش بتعرفه لثواني، وبعدين تكتشف إنه واحد من جيرانك. إنت متعود تشوفه في طرقة العمارة بس، فلما تشوفه out of context بيبقى صعب تعرفه في الأول.",
    "نظرية George Miller (1956) عن قد إيه معلومات الناس تقدر تفتكرها: الـ immediate memory capacity عند الناس محدودة جداً بـ 7, + or - 2. واتطبقت في الـ interaction design لما بنفكر هنعرض كام option. المحاضرة بتشكك في ده (\"The problem with the classic 7, + or - 2\"): هل ده استخدام كويس لنظرية في الـ HCI، وهل هي مفيدة؟ لما بنعمل interface، هل المفروض الـ designer يعرض 7 options بس في الـ menu، ويعرض 7 icons بس على الـ tool bar، وميحطش أكتر من 7 bullets في list، ويحط 7 items بس في الـ pull down menu، ويحط 7 tabs بس فوق في صفحة الموقع؟ (متقالة كأسئلة؛ السلايدز مش بتدي إجابة)",
    "(1) نقلل الـ cognitive load بإننا نبعد عن الـ procedures الطويلة والمعقدة عشان نخلّص الـ tasks.<br>(2) نصمم interfaces بتشجع على الـ recognition بدل الـ recall.<br>(3) ندي الـ users طرق مختلفة لـ labelling الـ digital information عشان يساعدهم يعرفوها تاني بسهولة، زي الـ folders، والـ categories، واللون، والـ flagging، والـ time stamping.",
    "الـ Learning معناه تجميع skills ومعرفة، وده بيعتمد على الـ memory. فيه نوعين أساسيين:<br>(1) الـ Incidental learning، زي إنك تتعرف على وشوش الناس، أو إيه اللي عملته النهارده.<br>(2) الـ Intentional learning، زي المذاكرة لامتحان، أو إنك تتعلم تطبخ؛ وده أصعب بكتير، وفيه technologies كتير اتعملت عشان تساعد، زي الـ multimedia والـ animations والـ VR.<br>والناس بتلاقي صعوبة إنها تتعلم من إنها تمشي ورا instructions في manual وبتفضل تتعلم بالممارسة (learn by doing).<br>الـ Design implications:<br>(1) نصمم interfaces بتشجع على الـ exploration.<br>(2) نصمم interfaces بتقيّد وتوجّه اللي بيتعلموا (constrain and guide).<br>(3) الـ Dynamically linking بين الـ concepts والـ representations ممكن يسهّل تعلم الحاجات المعقدة.",
    "السهولة اللي الناس بتقرا أو تسمع أو تتكلم بيها بتختلف: ناس كتير بتفضل السماع عن القراية؛ القراية ممكن تبقى أسرع من الكلام أو السماع؛ السماع محتاج cognitive effort أقل من القراية أو الكلام. <br>الـ Applications:<br>(1) الـ Voice user interfaces بتخلي الـ users يتفاعلوا بإنهم يسألوا أسئلة، زي Google Voice و Siri و Alexa.<br>(2) الـ Speech-output systems بتستخدم speech متولد صناعياً (text-to-speech systems للناس ضعاف البصر).<br>(3) الـ Natural-language systems بتخلي الـ users يكتبوا أسئلة وبترد بردود نصية (chatbots).<br>الـ Design implications:<br>(1) الـ menus والـ instructions اللي بالصوت لازم تبقى قصيرة.<br>(2) نبرز الـ intonation بتاع الأصوات المتولدة صناعياً، لأنها أصعب في الفهم من الأصوات البشرية.<br>(3) ندي فرص إن الـ user يكبّر النص على الشاشة.",
    "(1) كل العمليات دي فيها reflective cognition، زي إنك تفكر هتعمل إيه، وإيه الـ options، وإيه العواقب.<br>(2) غالباً بتبقى فيها عمليات واعية (conscious processes)، ونقاش مع الناس (أو مع نفسك)، واستخدام artifacts زي الخرايط، والكتب، والورقة والقلم.<br>(3) ممكن تبقى فيها إنك تمشي في scenarios مختلفة وتقرر أنهي فيهم الـ option الأحسن.<br>(4) إنك توازن بين البدائل (weighing up alternatives)."
   ],
   "quiz": [
    [
     "صح. السلايد بتقول إننا الأول بنعمل encode وبعدين retrieve للمعرفة (L4, Memory).",
     "الـ Weighing up alternatives تبع الـ problem-solving والـ planning والـ reasoning والـ decision-making، مش تبع خطوات الـ memory.",
     "الـ Learning by doing هو الطريقة اللي الناس بتفضل تتعلم بيها؛ مش أول خطوة في الـ memory.",
     "الـ Accentuating intonation ده design implication للأصوات المتولدة صناعياً، مش خطوة في الـ memory."
    ],
    [
     "السلايد بتقول العكس: إحنا مش بنفتكر كل حاجة، لأن الـ memory فيها filtering و processing للحاجات اللي بنركز معاها.",
     "صح. إحنا مش بنفتكر كل حاجة؛ الـ memory فيها filtering و processing للحاجات اللي بنركز معاها (L4, Memory)."
    ],
    [
     "ده عكس السلايد، اللي بتقول إننا بنعمل recognize للحاجات أحسن بكتير من الـ recall.",
     "صح. إحنا بنعمل recognize للحاجات أحسن بكتير من إننا نعملها recall (L4, Memory).",
     "أرقام التليفونات arbitrary material، والناس بتلاقيها أصعب في الحفظ من الـ visual cues زي اللون.",
     "الناس بتلاقي صعوبة إنها تتعلم من manual وبتفضل تتعلم بالممارسة (by doing)."
    ],
    [
     "دي نظرية George Miller (1956)، مش اللي لقاه Henkel.",
     "صح. السلايد بتنسب ده لـ Henkel, 2014 (L4, Memory).",
     "دي نقطة عن القراية والكلام والسماع، مش اللي لقاه Henkel.",
     "السلايدز بتقول إن الـ intentional learning أصعب بكتير، وده مش منسوب لـ Henkel."
    ],
    [
     "صح. إنت بتشوفه في طرقة العمارة بس، فلما يبقى out of context بيبقى صعب تعرفه في الأول (L4, Context is important).",
     "السلايدز بتدي أعياد الميلاد وأرقام التليفونات كأمثلة على الـ arbitrary material؛ أما التعرف على الوشوش فده مثال على الـ memory والـ incidental learning.",
     "حد Miller مش هو التفسير اللي اتقال؛ السلايد بتفسرها بالـ context.",
     "اللي لقاه Henkel عن التصوير ده نقطة منفصلة؛ مثال القطر عن الـ context."
    ],
    [
     "أعياد الميلاد متقالة كـ arbitrary material، والناس بتلاقيها أصعب في إنها تتعلمها وتفتكرها.",
     "أرقام التليفونات متقالة كـ arbitrary material، وده أصعب في الحفظ.",
     "صح. الناس شاطرة جداً في إنها تفتكر الـ visual cues زي لون الحاجات، ومكان الأشياء، والعلامات اللي على أي حاجة <bdi dir=\"ltr\">(L4, Activity: what is easy to remember)</bdi>.",
     "السلايدز بتقول إن الناس بتلاقي صعوبة إنها تتعلم من إنها تمشي ورا instructions في manual."
    ],
    [
     "السلايد بتقول 7, + or - 2، مش 5.",
     "صح. نظرية Miller بتقول إن الـ immediate memory capacity محدودة جداً بـ 7, + or - 2 (L4, The problem with the classic '7, + or - 2').",
     "السلايد بتقول 7, + or - 2، مش 9.",
     "السلايد بتقول 7, + or - 2، مش 10."
    ],
    [
     "صح. السلايد بتقول إنها اتطبقت في الـ interaction design لما بنفكر هنعرض كام option (L4, The problem with the classic '7, + or - 2').",
     "الـ Intonation بتاع الأصوات الصناعية ده design implication للـ speech، مش تطبيق لنظرية Miller.",
     "الـ Labelling، زي الـ folders والـ categories واللون والـ flagging والـ time stamping، ده design implication للـ memory، مش تطبيق Miller.",
     "التشجيع على الـ exploration ده design implication للـ learning."
    ],
    [
     "ده عكس السلايد، اللي بتقول نشجع على الـ recognition بدل الـ recall.",
     "السلايد بتقول نقلل الـ cognitive load بإننا نبعد عن الـ procedures الطويلة والمعقدة.",
     "صح. السلايد بتذكر الـ folders، والـ categories، واللون، والـ flagging، والـ time stamping عشان تساعد الـ users يعرفوا المعلومة تاني (L4, Design implications for memory).",
     "الـ menus اللي بالصوت لازم تبقى قصيرة، وده implication للـ speech، مش للـ memory."
    ],
    [
     "أمثلة الـ Intentional learning هي المذاكرة لامتحان وإنك تتعلم تطبخ.",
     "صح. السلايد بتدي التعرف على وشوش الناس وإيه اللي عملته النهارده كأمثلة على الـ incidental learning (L4, Learning).",
     "كلمة Reflective بتتقال على الـ cognition في الـ problem-solving والـ decision-making، ومش نوع من أنواع الـ learning في السلايدز.",
     "الـ Arbitrary material (أعياد الميلاد، أرقام التليفونات) بتتكلم عن الحاجات الصعب نفتكرها، مش نوع learning."
    ],
    [
     "صح. السلايد بتقول إن الـ intentional learning أصعب بكتير (L4, Learning).",
     "السلايد بتقول صراحةً إن الـ intentional learning أصعب بكتير."
    ],
    [
     "السلايدز بتقول إن الناس بتلاقي صعوبة إنها تتعلم بالطريقة دي.",
     "صح. الناس بتفضل تتعلم بالممارسة (by doing) (L4, Learning).",
     "الـ Arbitrary material أصعب في إنك تتعلمه وتفتكره.",
     "الأصوات الصناعية أصعب في الفهم من الأصوات البشرية؛ ومش متقالة إنها الطريقة المفضلة للتعلم."
    ],
    [
     "دي واحدة من الـ design implications التلاتة للـ learning.",
     "دي واحدة من الـ design implications التلاتة للـ learning.",
     "دي واحدة من الـ design implications التلاتة للـ learning، عشان تسهّل تعلم الحاجات المعقدة.",
     "صح. تكبير النص ده design implication للقراية والكلام والسماع، مش للـ learning <bdi dir=\"ltr\">(L4, Design implications for reading, speaking, and listening)</bdi>."
    ],
    [
     "السلايد بتقول إن السماع محتاج cognitive effort أقل من القراية أو الكلام.",
     "صح. السلايد بتقول إن القراية ممكن تبقى أسرع من الكلام أو السماع (L4, Reading, speaking, and listening).",
     "السلايد بتقول إن ناس كتير بتفضل السماع عن القراية.",
     "السلايد بتقول إن السهولة اللي الناس بتقرا أو تسمع أو تتكلم بيها بتختلف."
    ],
    [
     "أمثلة الـ Voice user interfaces هي Google Voice و Siri و Alexa.",
     "مثال الـ Speech-output هو الـ written text-to-speech systems للناس ضعاف البصر.",
     "صح. الـ Natural-language systems بتخلي الـ users يكتبوا أسئلة وبترد بردود نصية، زي الـ chatbots (L4, Applications).",
     "أمثلة الـ Labelling هي الـ folders، والـ categories، واللون، والـ flagging، والـ time stamping."
    ],
    [
     "صح. الـ Speech-output systems بتستخدم speech متولد صناعياً، زي الـ written text-to-speech systems للناس ضعاف البصر (L4, Applications).",
     "الـ Natural-language systems بتاخد أسئلة مكتوبة وبترد بردود نصية، زي الـ chatbots.",
     "الـ Voice user interfaces بتخلي الـ users يسألوا أسئلة، زي Google Voice و Siri و Alexa.",
     "أمثلة الـ Incidental learning هي التعرف على الوشوش وإيه اللي عملته النهارده."
    ],
    [
     "صح. ده السبب اللي السلايد بتقوله (L4, Design implications for reading, speaking, and listening).",
     "السلايد بتقول إن القراية ممكن تبقى أسرع من الكلام أو السماع؛ وده مش السبب اللي اتقال.",
     "الـ 7, + or - 2 بتاعة Miller عن كام option هنعرضهم، مش عن الـ intonation بتاع الكلام.",
     "التشجيع على الـ exploration ده design implication للـ learning."
    ],
    [
     "كلمة Incidental نوع من أنواع الـ learning في السلايدز، مش الـ cognition اللي العمليات دي فيها.",
     "صح. كل العمليات دي فيها reflective cognition، زي إنك تفكر هتعمل إيه، والـ options، والعواقب <bdi dir=\"ltr\">(L4, Problem-solving, planning, reasoning, and decision-making)</bdi>.",
     "كلمة Arbitrary بتتقال على الحاجات الصعب نفتكرها، زي أعياد الميلاد وأرقام التليفونات.",
     "الـ Visual cues عن الحاجات اللي الناس بتفتكرها كويس، مش الـ cognition بتاعة العمليات دي."
    ],
    [
     "دول أمثلة على الـ voice user interfaces.",
     "دول طرق للـ labelling بتاع الـ digital information (design implication للـ memory).",
     "صح. السلايد بتذكر الخرايط، والكتب، والورقة والقلم كـ artifacts <bdi dir=\"ltr\">(L4, Problem-solving, planning, reasoning, and decision-making)</bdi>.",
     "دي technologies اتعملت عشان تساعد في الـ intentional learning."
    ]
   ],
   "extra": [
    [
     "غلط. ده سؤال الـ multitasking من الـ attention (محاضرة 3)، مش تعريف الـ memory.",
     "صح. الـ memory إننا نفتكر معرفة بتخلي الناس تتصرف صح، زي إنك تعرف وش حد. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. إن المعلومة تتاخد وتتحول لـ experiences ده الـ perception.",
     "غلط. تجميع الـ skills والمعرفة ده الـ learning."
    ],
    [
     "غلط. الترتيب معكوس، إحنا بنعمل encode الأول وبعدين retrieve.",
     "صح. إحنا بنعمل encode الأول وبعدين retrieve. <bdi dir=\"ltr\">(L4)</bdi>"
    ],
    [
     "صح. الـ context بيأثر على الـ retrieval، والمعلومة اللي اتعملها encode في context مختلف ممكن تبقى صعبة تتفتكر. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. الناس شاطرة جداً في تذكر الـ visual cues.",
     "غلط. الـ recognition هو الأسهل، إحنا بنعمل recognize أحسن بكتير من الـ recall.",
     "غلط. المحاضرة ربطت صعوبة التذكر بتغيير الـ context، مش بالـ incidental learning."
    ],
    [
     "غلط. الـ visual cues (اللون، والمكان، والعلامات) هي اللي الناس بتفتكرها كويس جداً.",
     "غلط. الـ incidental نوع من الـ learning، مش المصطلح اللي المحاضرة استخدمته هنا.",
     "صح. الـ arbitrary material زي أعياد الميلاد وأرقام التليفونات أصعب في التعلم والتذكر. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. الـ reflective cognition عن الـ problem-solving والـ decision-making، مش عن الحاجات الصعبة في التذكر."
    ],
    [
     "صح. الناس بتفتكر الـ visual cues كويس، زي لون الحاجات ومكانها والعلامات اللي عليها. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. العلامات اللي على الحاجة من الـ visual cues اللي المحاضرة قالت الناس بتفتكرها كويس جداً."
    ],
    [
     "غلط. الباحث Henkel (2014) موضوعه إننا بنفتكر أقل عن الحاجات اللي صورناها.",
     "غلط. الباحث Tullis (1987) قاس وقت التدوير في شاشتين أوتيلات (محاضرة 3).",
     "غلط. الباحث Kahneman (2011) هو بتاع الـ fast vs slow thinking (محاضرة 3).",
     "صح. نظرية George Miller (1956) بتقول الـ immediate memory محدودة بـ <bdi dir=\"ltr\">7,&nbsp;+&nbsp;or&nbsp;-&nbsp;2</bdi>. <bdi dir=\"ltr\">(L4)</bdi>"
    ],
    [
     "غلط. كده طبقت الـ + 2 بس، والحد الأقل هو:<span class=\"ltr\">7 − 2 = 5</span>",
     "صح. الحساب:<span class=\"ltr\">7 − 2 = 5, 7 + 2 = 9</span>يعني من 5 لـ 9 حاجات. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. الـ 2 دي هي الفرق، مش الحد الأقل، والمدى من 5 لـ 9.",
     "غلط. كده طبقت الـ − 2 بس، والحد الأعلى هو:<span class=\"ltr\">7 + 2 = 9</span>"
    ],
    [
     "غلط. المحاضرة بس بتسأل هل الـ designer يعمل كده (وهل الـ <bdi dir=\"ltr\">7,&nbsp;+&nbsp;or&nbsp;-&nbsp;2</bdi> استخدام كويس لنظرية في الـ HCI)، ومش بتدي إجابة.",
     "صح. دي أسئلة للنقاش تحت عنوان مشكلة الـ <bdi dir=\"ltr\">7,&nbsp;+&nbsp;or&nbsp;-&nbsp;2</bdi>، والـ slides مش بتدي إجابة. <bdi dir=\"ltr\">(L4)</bdi>"
    ],
    [
     "صح. نقلل الـ cognitive load بإننا نبعد عن الـ procedures الطويلة والمعقدة. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. الـ intonation بنبرزه في الأصوات الصناعية، ومش هو اللي الـ procedures الطويلة بتزوده.",
     "غلط. الـ exploration حاجة بنشجعها (في الـ learning)، مش بنقللها.",
     "غلط. الـ interfaces المفروض تشجع الـ recognition، مش تقلله."
    ],
    [
     "غلط. الـ folders موجودة في الـ list (الـ folders، والـ categories، واللون، والـ flagging، والـ time stamping).",
     "غلط. الـ flagging من طرق الـ labelling اللي في الـ list.",
     "صح. الـ dynamically linking بين الـ concepts والـ representations ده design implication للـ learning، مش طريقة labelling. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. الـ time stamping من طرق الـ labelling اللي في الـ list."
    ],
    [
     "غلط. أمثلة الـ incidental هي إنك تعرف الوشوش واللي عملته النهارده.",
     "صح. المذاكرة للامتحان وتعلم الطبخ أمثلة على الـ intentional learning. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. الـ reflective cognition بيغطي الـ problem-solving والـ planning والـ reasoning والـ decision-making.",
     "غلط. الـ arbitrary material (أعياد الميلاد وأرقام التليفونات) حاجات صعبة التذكر، مش نوع learning."
    ],
    [
     "غلط. اللي عملته النهارده ده مثال المحاضرة على الـ incidental learning.",
     "صح. ده incidental learning (زي إنك تعرف الوشوش)، والـ intentional زي المذاكرة للامتحان. <bdi dir=\"ltr\">(L4)</bdi>"
    ],
    [
     "غلط. دول voice user interfaces.",
     "غلط. دول artifacts بنستخدمها في الـ reflective cognition (الـ problem-solving والـ planning).",
     "صح. فيه technologies كتير اتعملت عشان تساعد، زي الـ multimedia والـ animations والـ VR. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. دول طرق لـ labelling الـ digital information (من الـ memory)."
    ],
    [
     "صح. دي تالت design implication للـ learning. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. المحاضرة ذكرت دي كـ design implication للـ learning."
    ],
    [
     "غلط. التشتت مشكلة من الـ attention (محاضرة 3)، مش هدف للـ design.",
     "غلط. الـ designer المفروض يقلل الـ cognitive load، مش يحمّل الـ users زيادة.",
     "غلط. الناس بتلاقي صعوبة تتعلم من الـ instructions اللي في الـ manual.",
     "صح. نصمم interfaces بتقيّد وتوجّه (constrain and guide) اللي بيتعلم. <bdi dir=\"ltr\">(L4)</bdi>"
    ],
    [
     "صح. الـ listening محتاج cognitive effort أقل من القراية أو الكلام. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. الـ slide بتقول إن الـ listening محتاج cognitive effort أقل."
    ],
    [
     "غلط. بالعكس، ناس كتير بتفضل الـ listening عن القراية.",
     "صح. ناس كتير بتفضل الـ listening عن القراية (مع إن القراية ممكن تبقى أسرع). <bdi dir=\"ltr\">(L4)</bdi>"
    ],
    [
     "صح. الـ voice user interfaces بتخلي الـ user يتفاعل بإنه يسأل، زي الـ Google Voice والـ Siri والـ Alexa. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. الـ natural-language systems بتاخد أسئلة مكتوبة وترد بنص، زي الـ chatbots.",
     "غلط. الـ speech-output systems بتستخدم speech صناعي، زي الـ text-to-speech لضعاف البصر.",
     "غلط. الـ artifacts حاجات زي الخرايط والكتب والورقة والقلم."
    ],
    [
     "غلط. ده speech-output system (الـ text-to-speech).",
     "غلط. ده الـ labelling للـ digital information، ودي design implication للـ memory.",
     "صح. الـ natural-language systems بتخلي الـ user يكتب سؤاله وترد بنص، زي الـ chatbots. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. الـ VR اتذكر كـ technology بتساعد في الـ learning، مش natural-language system."
    ],
    [
     "غلط. فكرة الـ <bdi dir=\"ltr\">7,&nbsp;+&nbsp;or&nbsp;-&nbsp;2</bdi> دي نظرية Miller عن الـ memory والمحاضرة بتشكك فيها، والقاعدة هنا إنها تبقى قصيرة.",
     "صح. الـ menus والـ instructions اللي بالصوت لازم تبقى قصيرة. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. الـ intonation بتاع الأصوات الصناعية لازم نبرزه، مش نخليه flat.",
     "غلط. المحاضرة بتقول قصيرة، والطول كمان بيزود الـ cognitive load."
    ],
    [
     "غلط. هي أصعب في الفهم من الأصوات البشرية، وعشان كده بنبرز الـ intonation بتاعها.",
     "صح. هي أصعب في الفهم، فبنبرز الـ intonation بتاعها. <bdi dir=\"ltr\">(L4)</bdi>"
    ],
    [
     "غلط. معكوسة، وهي تبع الـ memory، الصح إننا نشجع الـ recognition بدل الـ recall.",
     "غلط. الـ menus اللي بالصوت لازم تبقى قصيرة.",
     "غلط. المحاضرة مش بتمنع الصوت الصناعي، بتقول نبرز الـ intonation بتاعه.",
     "صح. ندي فرص إن الـ user يكبّر النص على الشاشة. <bdi dir=\"ltr\">(L4)</bdi>"
    ],
    [
     "صح. الـ problem-solving والـ planning والـ reasoning والـ decision-making فيهم reflective cognition، يعني تفكر هتعمل إيه وإيه الـ options والعواقب. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. ده incidental learning.",
     "غلط. الـ filtering للي بنركز معاه ده وصف الـ memory.",
     "غلط. الـ bordering والـ spacing دول design implications للـ perception (محاضرة 3)."
    ],
    [
     "صح. ممكن يبقى فيهم إنك تمشي في scenarios مختلفة وتختار أحسن option وتوازن بين البدائل. <bdi dir=\"ltr\">(L4)</bdi>",
     "غلط. المحاضرة ذكرت الاتنين كجزء من الـ problem-solving والـ planning والـ reasoning والـ decision-making."
    ]
   ]
  },
  "5": {
   "notes": [
    {
     "h": "الـ UI Design والـ UX Design",
     "pts": [
      "الـ <b>UI Design</b> (User Interface): بيتكلم عن الـ <b>interactivity والـ look and feel</b> بتاع شاشة المنتج أو صفحة الويب.",
      "الـ <b>UX Design</b> (User Experience): بيغطي <b>التجربة الكاملة</b> بتاعة الـ user مع المنتج أو الموقع.",
      "الفرق بينهم وبين الـ HCI متشرح في المحاضرة الأولى <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
      "عجلة الـ <b>UX</b> في الـ slide فيها: الـ Useful والـ Satisfiable والـ Convenient والـ Credible والـ Accessible والـ Desirable والـ Valuable.",
      "عجلة الـ <b>UI</b> في الـ slide فيها: الـ Color Scheme والـ Typography والـ Layout والـ Images والـ Forms والـ Buttons والـ Content."
     ],
     "figH": {
      "hc-ux-ui-wheels": "عجلة الـ UX وعجلة الـ UI: إيه اللي تحت كل واحد"
     }
    },
    {
     "h": "الـ UI designers والـ UX designers بيركزوا على إيه",
     "pts": [
      "الـ <b>UI Design</b> هو الـ <b>visual appearance</b> (الشكل). والـ UI designers بيركزوا على:<br>• الألوان والـ typography<br>• الزراير والـ icons<br>• الـ layout والـ spacing<br>• الصور والـ visual style<br>• الـ consistency بين الشاشات",
      "الـ <b>UX Design</b> هو الـ <b>user experience</b> (التجربة). والـ UX designers بيركزوا على:<br>• احتياجات الـ user والـ research<br>• الـ user journeys والـ flows<br>• الـ wireframes والـ prototypes<br>• سهولة الاستخدام<br>• الـ usability testing"
     ],
     "figH": {
      "hc-ui-ux-focus": "الشاشات اللي بيرسمها الـ UI designer والحيطة اللي بيشتغل عليها الـ UX designer"
     }
    },
    {
     "h": "مثال: app لتوصيل الأكل",
     "pts": [
      "تخيل إنك بتصمم app لطلب البيتزا.",
      "الـ <b>UI designer</b>: بيقرر شكل صور البيتزا، والألوان اللي الـ app هيستخدمها، وشكل الزراير، والكلام هيظهر فين.",
      "الـ <b>UX designer</b>: بيتأكد إن الزبون يقدر يلاقي البيتزا، ويظبط الأوردر بتاعه، ويدفع بسهولة، ويتابع الـ delivery من غير ما يتلخبط.",
      "الـ app الجميل اللي الـ navigation بتاعه ملخبط عنده <b>UI كويس بس UX وحش</b>.",
      "الـ app السهل في الاستخدام بس شكله مش حلو ممكن يبقى عنده <b>UX كويس بس UI وحش</b>.",
      "وأحسن المنتجات بتجمع الاتنين."
     ],
     "figH": {
      "hc-pizza-app": "الـ pizza app: غيّر الـ UI والـ UX بين كويس ووحش"
     }
    },
    {
     "h": "محتاج إيه من skills؟",
     "pts": [
      "خد بالك إن <b>Figma</b> بيتستخدم للـ UI والـ UX الاتنين."
     ]
    },
    {
     "h": "الـ Invisible Interface (Idle Concept)",
     "pts": [
      "الـ interface لازم يبقى <b>خفي على قد ما نقدر</b>، عشان الـ user يفكر في الـ <b>task</b> مش في الأداة. متشرحة كاملة مع الرسمة بتاعتها في المحاضرة الأولى <bdi dir=\"ltr\">(L1, Invisible Interface (Idle Concept))</bdi>."
     ]
    },
    {
     "h": "الـ UX Design Process",
     "pts": [
      "فيه <bdi dir=\"ltr\">3</bdi> components موصى بيهم:<br><bdi dir=\"ltr\">1-</bdi> الـ user research.<br><bdi dir=\"ltr\">2-</bdi> الـ design and prototyping بتاع الـ interface.<br><bdi dir=\"ltr\">3-</bdi> الـ user interface evaluation (improvement).",
      "الرسمة اللي في الـ slide عبارة عن <b>cycle</b>:<span class=\"ltr\">User Research → Design → Build → User Research</span>",
      "جوه الـ cycle فيه جملتين، الأولى بين الـ User Research والـ Design:<span class=\"ltr\">Iterate to validate your ideas</span>والتانية بين الـ Design والـ Build:<span class=\"ltr\">Iterate to design around constraints</span>",
      "المرحلة التالتة في الرسمة هي <b>Build</b>، بينما الـ component التالت في الـ list هو الـ <b>evaluation (improvement)</b>، والاتنين موجودين في الـ slide."
     ],
     "figH": {
      "hc-ux-process": "دورة الـ UX design process، فيها الـ research والـ design والـ build"
     }
    },
    {
     "h": "<bdi dir=\"ltr\">1-</bdi> الـ User Research: لازم تتعلم إيه",
     "pts": [
      "الـ <b>Users</b> اللي هيستخدموا الـ system بتاعك: مهاراتهم، والحاجات اللي ممكن تشتتهم، والاحتياجات الخاصة زي الأطفال وكبار السن وذوي الإعاقة.",
      "الـ <b>Tasks</b> اللي الـ users بيحاولوا يخلصوها من خلال الـ system.",
      "ومش بس تتعلم من الـ users، لكن كمان من <b>الأبحاث اللي اتعملت قبل كده</b> عن قدرات الإنسان وحدوده وإزاي الناس بتدرك الحاجات."
     ]
    },
    {
     "h": "(1) الـ Surveys",
     "pts": [
      "طريقة قوية تجمع بيها <b>ردود سريعة</b> في وقت قصير من <b>عدد كبير من الـ users</b> (نظرة عامة واسعة).",
      "غالباً بتتعمل <b>online</b> وسهل تعملها.",
      "وهي من <b>أرخص</b> methods الـ user research.",
      "ممكن تبقى <b>خطوة أولى</b> عشان تجمع insights عامة عن الدوافع والتفضيلات والأولويات والـ pain points بتاعة الـ users، والنتايج بتساعد في التخطيط لأنشطة بعد كده زي الـ interviews.",
      "وممكن <b>تيجي بعد</b> activity تانية (interview أو usability study)، وتستخدم نتايج الـ method اللي قبلها عشان تخطط للـ survey."
     ]
    },
    {
     "h": "نصايح لتصميم survey كويس",
     "pts": [
      "<b>خليها صغيرة على قد ما تقدر.</b>",
      "الأسئلة الكتير بتأثر على الـ <b>response rate</b> وعلى <b>الـ reliability بتاعة الـ data</b> (الـ slide كاتبة <bdi dir=\"ltr\">\"response rate reliability of data\"</bdi>، ناقصها كلمة <bdi dir=\"ltr\">\"and\"</bdi>).",
      "اسأل <b>أقل عدد من الأسئلة</b> يجيب الـ data اللي محتاجها وعارف إنك هتستخدمها.",
      "<b>خلي بالك من الـ bias.</b>",
      "خد <b>feedback من المشاركين</b> عن الـ survey نفسه."
     ],
     "figH": {
      "hc-survey-fit": "مكان الـ surveys في الـ user research، وإزاي تخليها كويسة"
     }
    },
    {
     "h": "فوايد الـ Secondary research",
     "pts": [
      "بيجاوب على أسئلة عن <b>قدرات الإنسان وحدوده</b>. مثال: تصمم لـ users عندهم color-blindness باستخدام حقائق عن عمى الألوان.",
      "بيجاوب على أسئلة عن <b>مجموعات users عندهم مشاكل مشتركة</b>. مثال: app لبلد فقير، الـ users فيه غالباً معاهم <b>أجهزة low-end</b>."
     ]
    },
    {
     "h": "أنواع الـ user research حسب إيه (WHAT)",
     "pts": [
      "الـ <b>Quantitative</b> يعني data طبيعتها <b>أرقام</b> (قياسات، عدّ). أسهل للـ engineers والناس الـ technical.",
      "الـ <b>Qualitative</b>: ملاحظات عن <b>ليه وإزاي</b> الحاجات بتحصل، وغالباً مبنية على interviews. أصعب على الناس الـ technical، بس هي اللي محتاجينها عشان نفهم بجد."
     ],
     "figH": {
      "hc-qual-quant": "الـ data دي quantitative ولا qualitative؟ صنّفها"
     }
    },
    {
     "h": "الـ Primary ضد الـ secondary research",
     "figH": {
      "hc-primary-secondary": "الـ research ده primary ولا secondary؟ صنّف الـ methods وقارن بينهم"
     }
    },
    {
     "h": "نصايح عامة للـ research methods",
     "pts": [
      "الـ User research لازم <b>يتخطط له من بدري</b>. لو interview، اكتب <b>script</b> بالأسئلة قبلها بدل ما تسأل أسئلة عشوائية.",
      "التخطيط مش معناه إنك تبقى ناشف: خليك flexible أثناء الـ activity (<b>الـ script مش كتاب مقدس</b>).",
      "الـ Methods مش بدايل لبعض. استخدم <b>combination</b> منهم بترتيب مناسب.",
      "الـ <b>Testing والـ iteration</b> بيحسّنوا أي technique.",
      "الـ <b>Privacy والـ security</b> بتاعة data الـ users حاجة أساسية."
     ]
    },
    {
     "h": "الـ Privacy والـ security",
     "pts": [
      "• اجمع بس الـ data اللي محتاجها.<br>• متربطش الـ data اللي جمعتها بـ PII أو SPII.<br>• ومتحتفظش بالـ data بعد ما متبقاش محتاجها.",
      "الـ <b>PII (Personally Identifiable Information)</b>: تفاصيل ممكن تعرّف بيها الـ user: <b>الأسامي، عنوان البيت، الـ email، رقم التليفون</b>.",
      "الـ <b>SPII (Sensitive PII)</b>، وهي data لو ضاعت أو اتسرقت ممكن تعمل ضرر مالي أو إحراج أو تمييز: <b>الـ social security number، رخصة السواقة، أرقام الباسبور، أرقام الحسابات المالية، تاريخ الميلاد</b>."
     ],
     "figH": {
      "hc-pii-spii": "الـ data دي PII ولا sensitive PII؟ صنّفها"
     }
    }
   ],
   "cards": [
    "الـ data أرقام: قياسات وعدّ. أسهل للناس الـ technical.",
    "ملاحظات عن ليه وإزاي الحاجات بتحصل، غالباً من interviews.",
    "الأسامي، عنوان البيت، الـ email، رقم التليفون.",
    "الـ SSN، رخصة السواقة، رقم الباسبور، أرقام الحسابات المالية، تاريخ الميلاد.",
    "الميزة: specific لاحتياجاتك وإنت متحكم في الـ quality.<br>العيب: بيكلّف أكتر وبياخد وقت أطول.",
    "رخيص وسريع / ممكن يكون قديم أوي أو مش specific كفاية.",
    "خطط من بدري، بس خليك flexible أثناء الـ activity.",
    "الـ users كتير، وقت قصير، أونلاين، رخيص؛ نظرة عامة واسعة.",
    "الـ UI Design هو الـ visual appearance، والـ UX Design هو الـ user experience.",
    "الاتنين: Figma بيتستخدم للـ UI والـ UX.",
    "الـ Useful والـ Satisfiable والـ Convenient والـ Credible والـ Accessible والـ Desirable والـ Valuable.",
    "الـ Color Scheme والـ Typography والـ Layout والـ Images والـ Forms والـ Buttons والـ Content.",
    "الألوان والـ typography، والزراير والـ icons، والـ layout والـ spacing، والصور والـ visual style، والـ consistency بين الشاشات.",
    "احتياجات الـ user والـ research، والـ user journeys والـ flows، والـ wireframes والـ prototypes، وسهولة الاستخدام، والـ usability testing.",
    "الـ UI: صور البيتزا والألوان وشكل الزراير ومكان الكلام.<br>الـ UX: يلاقي البيتزا، ويظبط الأوردر، ويدفع بسهولة، ويتابع الـ delivery من غير لخبطة.",
    "ده الـ app الجميل اللي الـ navigation بتاعه ملخبط. (واللي سهل الاستخدام بس شكله مش حلو ممكن يبقى UX كويس وUI وحش. وأحسن المنتجات بتجمع الاتنين.)",
    "الـ visual design والـ color theory والـ typography والـ layout and composition والـ design systems وأدوات زي Figma.",
    "الـ user research والـ problem-solving والـ information architecture والـ user flows والـ journey maps والـ wireframing والـ usability testing وأدوات زي Figma وأدوات الـ research والـ testing.",
    "الـ cycle:<span class=\"ltr\">User Research → Design → Build → User Research</span>وجواها:<span class=\"ltr\">Iterate to validate your ideas</span><span class=\"ltr\">Iterate to design around constraints</span>",
    "الـ users (مهاراتهم، والحاجات اللي بتشتتهم، والاحتياجات الخاصة)، والـ tasks اللي بيحاولوا يخلصوها، والأبحاث القديمة عن قدرات الإنسان وحدوده وإدراكه.",
    "خليها صغيرة على قد ما تقدر (الأسئلة الكتير بتأثر على الـ response rate والـ reliability)، واسأل أقل حاجة محتاجها وهتستخدمها، وخلي بالك من الـ bias، وخد feedback من المشاركين."
   ],
   "qa": [
    "الـ Primary إنت اللي بتجمعه، زي الـ surveys والـ focus groups والـ interviews والـ observations والـ experiments؛ وهو specific لاحتياجاتك وإنت متحكم في الـ quality، بس بيكلّف أكتر وبياخد وقت أطول. الـ Secondary حد تاني جمعه (data موجودة زي الكتب والـ journals)؛ رخيص وسريع، بس ممكن يكون قديم أوي أو مش specific كفاية. والاتنين ممكن يبقوا qualitative أو quantitative.",
    "اجمع بس اللي محتاجه، متربطش الـ data اللي جمعتها بـ PII أو SPII، ومتسيبش الـ data متخزنة بعد ما متبقاش محتاجها.",
    "خطط من بدري (زي script للـ interview)؛ خليك flexible (الـ script مش كتاب مقدس)؛ اعمل combination من الـ methods بترتيب مناسب؛ حسّن بالـ testing والـ iteration؛ واحمي الـ privacy والـ security بتاعة data الـ users.",
    "خليها صغيرة على قد ما تقدر، لأن الأسئلة الكتير بتقلل الـ response rate والـ reliability. اسأل أقل عدد أسئلة للـ data اللي هتستخدمها. خلي بالك من الـ bias. وخد feedback من المشاركين عن الـ survey.",
    "الـ <b>UI Design</b> هو الـ interactivity والـ look and feel بتاع شاشة المنتج أو صفحة الويب (الألوان والـ typography، والزراير والـ icons، والـ layout والـ spacing، والصور والـ visual style، والـ consistency بين الشاشات).<br>الـ <b>UX Design</b> بيغطي التجربة الكاملة بتاعة الـ user مع المنتج أو الموقع (احتياجات الـ user والـ research، والـ user journeys والـ flows، والـ wireframes والـ prototypes، وسهولة الاستخدام، والـ usability testing).<br>مثال app البيتزا: الـ UI designer بيقرر شكل صور البيتزا والألوان وشكل الزراير ومكان الكلام، والـ UX designer بيتأكد إن الزبون يلاقي البيتزا ويظبط الأوردر ويدفع بسهولة ويتابع الـ delivery من غير لخبطة.<br>الـ app الجميل اللي الـ navigation بتاعه ملخبط عنده UI كويس بس UX وحش، وأحسن المنتجات بتجمع الاتنين.",
    "فيه <bdi dir=\"ltr\">3</bdi> components موصى بيهم: الـ user research، والـ design and prototyping بتاع الـ interface، والـ user interface evaluation (improvement).<br>وفي الـ user research بتتعلم عن الـ users (مهاراتهم، والحاجات اللي بتشتتهم، والاحتياجات الخاصة زي الأطفال وكبار السن وذوي الإعاقة)، والـ tasks اللي بيحاولوا يخلصوها من خلال الـ system، والأبحاث القديمة عن قدرات الإنسان وحدوده وإزاي الناس بتدرك الحاجات.",
    "الـ <b>Quantitative research</b>: فيه data طبيعتها أرقام، زي الـ measures والـ counts. أسهل على الـ engineers والناس الـ technical إنهم يتعاملوا معاه.<br>الـ <b>Qualitative research</b>: بيركّز على ملاحظات عن ليه وإزاي الحاجات بتحصل، وغالباً مبني على interviews. الـ Qualitative analysis أصعب على الناس الـ technical، بس هو اللي محتاجينه عشان نفهم بجد.",
    "الـ <b>PII</b> (Personally Identifiable Information): تفاصيل معينة ممكن تتستخدم عشان تعرّف الـ user، زي الأسامي، وعنوان البيت، والـ email address، ورقم التليفون.<br>الـ <b>SPII</b> (Sensitive Personally Identifiable Information)، وهي data لو ضاعت أو اتكشفت أو اتسرقت ممكن تسبب للـ users بتوعك ضرر مالي أو إحراج أو تمييز، زي الـ social security number، ورخصة السواقة، وأرقام الباسبور، وأرقام الحسابات المالية، وتاريخ الميلاد.",
    "الـ survey طريقة قوية إنك تجمع ردود سريعة في وقت قصير من عدد كبير من الـ users (<b>نظرة واسعة</b>).<br>(1) غالباً بيتعمل أونلاين وسهل تعمله.<br>(2) هو من <b>أرخص</b> methods الـ user research.<br>(3) ممكن يبقى خطوة أولى عشان تجمع insights عامة عن دوافع الـ users وتفضيلاتهم وأولوياتهم والـ pain points بتاعتهم؛ ونتايجه بتساعد في التخطيط لأنشطة بعد كده زي الـ interviews.<br>(4) وممكن كمان ييجي بعد activity تانية (interview أو usability study)، وتستخدم نتايج الـ method اللي قبله عشان تخطط للـ survey."
   ],
   "quiz": [
    [
     "الأسامي دي PII عادي: بتعرّف الـ user بس مش في لستة الـ sensitive. الـ SPII هي data لو ضاعت ممكن تسبب ضرر مالي أو إحراج أو تمييز (L5, Privacy and security).",
     "عنوان البيت متصنّف PII، مع الأسامي والـ email والتليفون. مش من أمثلة الـ SPII زي الـ SSN أو أرقام الحسابات المالية (L5, Privacy and security).",
     "الـ Email address ده PII عادي في لستة المحاضرة. الـ SPII بتشمل الـ SSN والـ driver's license والـ passport وأرقام الحسابات المالية وتاريخ الميلاد (L5, Privacy and security).",
     "صح. لو دول ضاعوا ممكن يحصل ضرر مالي."
    ],
    [
     "صح. الـ PII هي التفاصيل اللي ممكن تعرّف الـ user، وأمثلة المحاضرة هي الأسامي وعنوان البيت والـ email ورقم التليفون (L5, Privacy and security).",
     "الجملة صح: مطابقة لتعريف الـ PII في المحاضرة، والأسامي ورقم التليفون الاتنين من أمثلة الـ PII (L5, Privacy and security)."
    ],
    [
     "الـ data الرقمية (زي الـ measures والـ counts) دي اللي بتعرّف الـ quantitative research. الـ Qualitative research هو ملاحظات عن ليه وإزاي الحاجات بتحصل (L5, Types by WHAT).",
     "صح. الـ Qualitative research عن ليه وإزاي، مش أرقام."
    ],
    [
     "الـ Quantitative data رقمية: measures وcounts. أوصاف اللي بنعملهم interview بتشرح ليه وإزاي، وده اللي بيخليها qualitative (L5, Types by WHAT).",
     "صح. الأوصاف والشروحات دي qualitative.",
     "الـ \"Average data\" مش نوع من أنواع الـ research data. حسب الـ WHAT، الـ research يا quantitative (أرقام) يا qualitative (ليه وإزاي) بس (L5, Types by WHAT).",
     "الـ \"Gathering data\" مش نوع data؛ الـ gathering يعني مجرد تجميع. الأوصاف اللي جاية من الـ interviews دي qualitative data (L5, Types by WHAT)."
    ],
    [
     "المحاضرة مخصّتش الـ designers. قالت إن الـ quantitative research (الرقمي) أسهل على الـ engineers والناس الـ technical (L5, Types by WHAT).",
     "صح. الـ Quantitative research رقمي (زي الـ measures والـ counts)، فالمحاضرة بتقول إنه أسهل على الـ engineers والناس الـ technical؛ والـ qualitative أصعب عليهم (L5, Types by WHAT).",
     "الـ Marketing teams مش مذكورين. المحاضرة بتقول إن الـ quantitative research أسهل على الـ engineers والناس الـ technical (L5, Types by WHAT).",
     "الأطفال ملهمش أي علاقة بالنقطة دي. الـ Quantitative research متقال عليه إنه أسهل على الـ engineers والناس الـ technical (L5, Types by WHAT)."
    ],
    [
     "صح. الـ Privacy والـ security بتوع الـ user data حاجة أساسية: اجمع اللي محتاجه بس، متربطوش بـ <bdi dir=\"ltr\">PII/SPII</bdi>، وامسحه لما متبقاش محتاجه <bdi dir=\"ltr\">(L5, General tips)</bdi>.",
     "الـ Privacy بتزوّد الحرص؛ مش بتسرّع الحاجات.",
     "العكس: الـ privacy guidelines بتحدد إنت بتجمع إيه، وبتفصله عن الـ <bdi dir=\"ltr\">PII/SPII</bdi>، وبتمسحه بعد الاستخدام، فمفيش حاجة بتتنشر للعامة <bdi dir=\"ltr\">(L5, Privacy and security)</bdi>.",
     "الـ Privacy مش بديل لأي method؛ الـ interviews لسه بتستخدم. الـ Privacy مهمة عشان بتحمي الـ user data (L5, Privacy and security)."
    ],
    [
     "صح. خطط من بدري، بس الـ script مش كتاب مقدس.",
     "المحاضرة بتقول إن التخطيط مش معناه التشدد: \"the script is not a bible\"، فلازم تفضل flexible أثناء الـ session (L5, General tips).",
     "اعمل combination من الـ methods؛ الـ qualitative مطلوب عشان تفهم بجد.",
     "الـ Privacy والـ security بتوع الـ user data متصنفين إنهم essential، فعمرك ما تضحي بيهم عشان الراحة (L5, General tips)."
    ],
    [
     "المحاضرة بتقول خطط بدري واكتب script بالأسئلة بدل ما تسأل أسئلة عشوائية (L5, General tips).",
     "صح. الـ User research لازم يتخطط له بدري: للـ interview اكتب script بالأسئلة قبلها، وفي نفس الوقت خليك flexible لأن الـ script is not a bible (L5, General tips).",
     "تجاهل الـ context مش خطوة تحضير. نصيحة المحاضرة إنك تخطط بدري بـ script فيه الأسئلة (L5, General tips).",
     "الـ User research هدفه احتياجات الـ user والـ pain points بتاعته، مش التفاصيل الـ technical بس. خطوة التحضير هي كتابة script بالأسئلة (L5, General tips)."
    ],
    [
     "الـ Surveys من أرخص الطرق؛ الـ interviews أغلى.",
     "صح. الـ Interviews بتبقى synchronous وغالباً محتاجة incentives."
    ],
    [
     "الـ surveys الطويلة بتضر الـ response rate والـ reliability.",
     "صح. نصيحة الـ survey إنك تخليه صغير على قد ما تقدر، لأن الأسئلة الكتير بتقلل الـ response rate والـ reliability بتاعة الـ data (L5, Surveys)."
    ],
    [
     "أسئلة أكتر يعني data أكتر تتعالج، فالـ analysis بيبقى أبطأ. التأثير الحقيقي هو response rate أقل وdata أقل reliability (L5, Surveys).",
     "الأسئلة الزيادة مش بتزود الدقة: اللي بيجاوب بيتعب فبيجاوب أوحش، وده بيقلل الـ reliability. عشان كده الـ surveys لازم تبقى صغيرة على قد ما تقدر (L5, Surveys).",
     "الـ surveys الطويلة بتتعب اللي بيجاوبوا، فناس أقل بتكمّلها. المحاضرة بتقول إن الأسئلة الكتير بتقلل الـ response rate (L5, Surveys).",
     "صح. المحاضرة بتحذّر إن الأسئلة الكتير بتقلل الـ response rate وبتأثر على الـ reliability، فخلي الـ survey صغير على قد ما تقدر (L5, Surveys)."
    ],
    [
     "الـ focus group ده primary research، بس هو مناقشة جماعية بتدّي أوصاف وآراء؛ والـ research اللي مبني على الـ interviews بيبقى <b>qualitative</b> (L5, Types of user research by What).",
     "إنك تقرا reports نشرها حد تاني ده <b>secondary</b> research، مش primary (L2, Types of user research by Who).",
     "الـ Interviews دي primary research، بس الـ qualitative research \"often based on interviews\"، فده <b>qualitative</b> مش quantitative (L5, Types of user research by What).",
     "صح. الـ Quantitative research فيه data of numeric nature، زي الـ measures والـ counts؛ ولما تجمعها بنفسك يبقى primary research (L5, Types of user research by What)."
    ],
    [
     "الكورس بيقول إن الـ secondary data ممكن تكون قديمة أوي و/أو مش specific كفاية، أما في الـ primary research فإنت اللي بتتحكم في الـ quality (L5, Primary vs secondary research).",
     "المحاضرة بتقارن بينهم: الـ primary إنت اللي بتجمعه، والـ secondary حد تاني جمعه، ولكل واحد مميزات وعيوب مختلفة (L5, Primary vs secondary research).",
     "صح. الـ Primary data إنت اللي بتجمعها (زي الـ surveys والـ interviews والـ observations والـ experiments)، أما الـ secondary research فمعناه إنك بتدوّر على <b>existing data</b> حد تاني جمعها (L5, Primary vs secondary research).",
     "العكس: الـ primary research غالباً بيكلّف أكتر وبياخد وقت أطول، والـ secondary research غالباً رخيص وسريع (L5, Primary vs secondary research)."
    ],
    [
     "صح. الـ Surveys طريقة قوية تجمع بيها ردود سريعة في وقت قصير من <b>عدد كبير من الـ users</b> (نظرة عامة واسعة) (L5, Surveys).",
     "الإجابات على الأسئلة ممكن يبقى فيها recall bias و reporting bias، يعني الناس تدّي إجابات مثالية أكتر من الواقع (L7, Challenges of data gathered by asking questions).",
     "الكورس بيوصف الـ secondary research إنه هو اللي \"usually cheap and quick\"؛ والـ survey ده primary research، اللي غالباً بيكلّف أكتر وبياخد وقت أطول (L5, Primary vs secondary research).",
     "الـ methods مش بدايل لبعض: استخدم combination منهم بترتيب مناسب، ونتايج الـ survey بتساعد تخطط للأنشطة اللي بعده زي الـ interviews <bdi dir=\"ltr\">(L5, General tips; Surveys)</bdi>."
    ],
    [
     "مش مصطلح الكورس. المحاضرة كاتبة الـ PII كـ Personally Identifiable Information: تفاصيل معينة ممكن تتستخدم عشان تعرف الـ user مين (L5, Privacy and security).",
     "مش مصطلح الكورس. الـ PII هي Personally Identifiable Information، زي الأسامي وعنوان البيت والـ email address ورقم التليفون (L5, Privacy and security).",
     "قريب بس مش المصطلح بالظبط: هي <b>Personally Identifiable</b> Information، يعني تفاصيل <b>ممكن</b> تتستخدم عشان تعرف الـ user مين (L5, Privacy and security).",
     "صح. الـ PII هي <b>Personally Identifiable Information</b>: تفاصيل معينة ممكن تتستخدم عشان تعرف الـ user مين، زي الأسامي وعنوان البيت والـ email address ورقم التليفون (L5, Privacy and security)."
    ],
    [
     "صح. رقم التليفون وعنوان البيت والـ email address كلهم في لستة الـ PII اللي في المحاضرة: تفاصيل معينة ممكن تتستخدم عشان تعرف الـ user مين (L5, Privacy and security).",
     "رقم التليفون PII، بس مش هو الوحيد هنا: عنوان البيت والـ email address كمان في لستة الـ PII، فالإجابة الكاملة \"All of the following\" (L5, Privacy and security).",
     "عنوان البيت PII، بس رقم التليفون والـ email address كمان PII، فالاختيار ده لوحده ناقص (L5, Privacy and security).",
     "الـ email address ده PII، بس كمان رقم التليفون وعنوان البيت، فالإجابة الكاملة \"All of the following\" (L5, Privacy and security)."
    ],
    [
     "صح. الميزة الأساسية للـ secondary research إنه <b>غالباً رخيص وسريع</b>؛ لو المعلومة موجودة، بيوفّر مجهود ووقت ضخم <bdi dir=\"ltr\">(L5, Primary vs secondary research; L2, Secondary research)</bdi>.",
     "إنه يكون specific لاحتياجاتك دي ميزة الـ <b>primary</b> research؛ الـ secondary data ممكن تكون مش specific كفاية (L5, Primary vs secondary research).",
     "الكورس بيقول إن الـ secondary data ممكن تكون قديمة أوي و/أو مش specific كفاية، أما في الـ primary research فإنت اللي بتتحكم في الـ quality (L5, Primary vs secondary research).",
     "الـ Secondary research بيدعم (backs up) نتايج الـ primary research؛ مش بيحل محلها (L2, Secondary research). والـ methods المفروض تتجمع مع بعض، مش تتستخدم كبدايل (L5, General tips)."
    ],
    [
     "مش مصطلح الكورس. الـ S معناها <b>Sensitive</b>، يعني data لو ضاعت أو اتسرقت ممكن تسبب ضرر مادي أو إحراج أو تمييز (L5, Privacy and security).",
     "مش مصطلح الكورس. الـ SPII عن الـ data الشخصية بتاعة الـ users زي رقم الـ social security ورقم الـ passport، مش system infrastructure (L5, Privacy and security).",
     "مش مصطلح الكورس. الـ SPII هي Sensitive Personally Identifiable Information، نوع من data الـ user، مش index (L5, Privacy and security).",
     "صح. الـ SPII هي <b>Sensitive Personally Identifiable Information</b>، يعني data لو ضاعت أو اتكشفت (compromised) أو اتسرقت، ممكن تسبب للـ users ضرر مادي أو إحراج أو تمييز (L5, Privacy and security)."
    ],
    [
     "صح. الـ Surveys غالباً بتتعمل online وبتجمع ردود سريعة في وقت قصير من <b>عدد كبير من الـ users</b> (نظرة عامة واسعة) (L5, Surveys).",
     "الـ data بتاعة الـ survey بتتجمع عشان تتستخدم: الكورس بيقول اسأل بس أقل عدد من الأسئلة يجيب الـ data اللي محتاجها وعارف إنك هتستخدمها (L5, Tips for a good survey design).",
     "الـ methods مش بدايل لبعض؛ استخدم combination. والـ Surveys غالباً بتساعد تخطط لأنشطة qualitative بعدها زي الـ interviews <bdi dir=\"ltr\">(L5, General tips; Surveys)</bdi>.",
     "الكورس بيقول العكس عن طريقة إنك تسأل أسئلة: الإجابات ممكن يبقى فيها recall bias و reporting bias، والحل إنك تجمعها مع الـ usability studies والـ observation <bdi dir=\"ltr\">(L7, Challenges of data gathered by asking questions)</bdi>."
    ],
    [
     "صح. الـ SPII هي data لو ضاعت أو اتكشفت (compromised) أو اتسرقت ممكن تسبب للـ users <b>ضرر مادي أو إحراج أو تمييز</b>، فمحتاجة حماية زيادة عن الـ PII العادية (L5, Privacy and security).",
     "الكورس بيعرّف الـ SPII بالضرر اللي ممكن تسببه لو ضاعت أو اتسرقت، مش بأي استخدام في الـ marketing (L5, Privacy and security).",
     "الـ SPII هي data شخصية: رقم الـ social security، والـ driver's license، وأرقام الـ passport، وأرقام الحسابات المالية، وتاريخ الميلاد (L5, Privacy and security).",
     "العكس: ضياع الـ SPII ممكن يسبب ضرر مادي أو إحراج أو تمييز، والكورس بيقول متربطش الـ data اللي جمعتها بالـ PII والـ SPII (L5, Privacy and security)."
    ],
    [
     "توفير الوقت والتكلفة ده ميزة الـ <b>secondary</b> research (غالباً رخيص وسريع)؛ الـ primary research غالباً بيكلّف أكتر وبياخد وقت أطول (L5, Primary vs secondary research).",
     "صح. الـ Primary research إنت اللي بتعمله مع الـ users بتوعك (زي الـ interviews والـ surveys والـ observations)، فهو <b>specific لاحتياجاتك وإنت اللي بتتحكم في الـ quality</b> (L5, Primary vs secondary research).",
     "مفيش حاجة في الكورس بتقول كده؛ الـ secondary research متنصوح بيه، خصوصاً في أول المشروع (L2, Secondary research).",
     "الكورس بيقول إن الـ secondary research قيّم: غالباً بيعمله researchers عندهم خبرة في organizations موثوقة، وبيدعم نتايج الـ primary. نقطة ضعفه إن الـ data ممكن تكون قديمة أوي أو مش specific كفاية <bdi dir=\"ltr\">(L2, Secondary research; L5, Primary vs secondary research)</bdi>."
    ],
    [
     "الكورس مقالش إن الـ primary research دايماً biased؛ بالعكس، من مميزاته إنك إنت اللي بتتحكم في الـ quality (L5, Primary vs secondary research).",
     "العكس: من أهم مميزات الـ primary research إنه <b>specific لاحتياجاتك</b> (L5, Primary vs secondary research).",
     "صح. العيب الأساسي للـ primary research إنه <b>غالباً بيكلّف أكتر وبياخد وقت أطول</b> (L5, Primary vs secondary research).",
     "إن الـ data ممكن تكون قديمة أوي ده عيب الـ <b>secondary</b> research، مش الـ primary (L5, Primary vs secondary research)."
    ],
    [
     "الحسابات بتشتغل على أرقام، وده <b>quantitative</b> research (يعني data of numeric nature، زي الـ measures والـ counts) (L5, Types of user research by What).",
     "صح. الـ Qualitative research:<span class=\"ltr\">\"focuses on <b>observations</b> about why and how things happen\"</span>وهو:<span class=\"ltr\">\"often based on <b>interviews</b>\"</span>ده في <bdi dir=\"ltr\">(L5, Types of user research by What)</bdi>.",
     "الـ usage data اللي بتتسجل (logged)، زي الـ counts اللي Microsoft جمعتها عن طريق الـ CEIP، دي أرقام، فهي quantitative مش qualitative <bdi dir=\"ltr\">(L5, Types of user research by What; L1, CEIP)</bdi>.",
     "الـ Numeric ratings دي data of numeric nature، وده quantitative research (L5, Types of user research by What)."
    ],
    [
     "الـ Observations عن ليه وإزاي الحاجات بتحصل دي بتوصف الـ <b>qualitative</b> research (L5, Types of user research by What).",
     "صح. الـ Quantitative research:<span class=\"ltr\">\"involves <b>data of numeric nature</b>. Examples: measures and counts\"</span>ده في <bdi dir=\"ltr\">(L5, Types of user research by What)</bdi>.",
     "نص الـ interviews ده qualitative data؛ الـ <bdi dir=\"ltr\">qualitative research \"often based on interviews\"</bdi> <bdi dir=\"ltr\">(L5, Types of user research by What)</bdi>.",
     "الـ User stories وصفية مش أرقام، والمحاضرة بتعرّف الـ quantitative data إنها measures و counts (L5, Types of user research by What)."
    ],
    [
     "الـ Measures والـ counts هما أمثلة المحاضرة للـ <b>quantitative</b> research (L5, Types of user research by What).",
     "الـ Automated analytics بتطلّع data أرقام، وده quantitative research مش qualitative (L5, Types of user research by What).",
     "الـ data الأرقام بتوصف الـ quantitative research؛ الـ qualitative research عن ليه وإزاي الحاجات بتحصل (L5, Types of user research by What).",
     "صح. الـ Qualitative research:<span class=\"ltr\">\"focuses on <b>observations about why and how things happen</b>\"</span>وغالباً مبني على الـ interviews <bdi dir=\"ltr\">(L5, Types of user research by What)</bdi>."
    ],
    [
     "صح. من الـ general tips:<span class=\"ltr\">\"Testing and iteration is your way to <b>improve any technique</b>\"</span>ده في <bdi dir=\"ltr\">(L5, General tips for research methods)</bdi>.",
     "الـ User research عن إنك تشرك الـ users وتشتغل معاهم بدل ما تخمّن؛ والـ testing والـ iteration مش بيقللوا ده <bdi dir=\"ltr\">(L2, User-centered design; L5, General tips)</bdi>.",
     "الـ tips بتقول العكس: الـ methods مش بدايل لبعض، فـ <bdi dir=\"ltr\">\"use a combination of methods in a relevant order\"</bdi> <bdi dir=\"ltr\">(L5, General tips for research methods)</bdi>.",
     "الـ <bdi dir=\"ltr\">Planning ahead \"does not mean to be strict\"</bdi>؛ الـ flexibility مطلوبة و<bdi dir=\"ltr\">\"the script is not bible\"</bdi> <bdi dir=\"ltr\">(L5, General tips for research methods)</bdi>."
    ],
    [
     "المحاضرة بتقول العكس: الـ methods مش بدايل لبعض، فالمفروض تستخدم combination منهم (L5, General tips for research methods).",
     "صح. المحاضرة بتقول إن الـ methods المختلفة مش بدايل لبعض في one-step process، والصح هو:<span class=\"ltr\"><b>use a combination of methods in a relevant order</b></span>ده في <bdi dir=\"ltr\">(L5, General tips for research methods)</bdi>.",
     "النصيحة بتقول إن الـ combination لازم يكون بـ <b>relevant order</b>، وإن الـ research لازم يتخطط له من بدري، مش عشوائي (L5, General tips for research methods).",
     "ده بالظبط اللي الـ slide بترفضه:<span class=\"ltr\">\"Different methods are not alternatives in a one step process\"</span>ده في <bdi dir=\"ltr\">(L5, General tips for research methods)</bdi>."
    ],
    [
     "صح. المحاضرة بتقول خلّي الـ survey صغير على قد ما تقدر لأن <b>الأسئلة الكتير بتأثر على الـ response rate وعلى الـ reliability بتاعة الـ data</b>؛ اسأل أقل عدد من الأسئلة محتاجه (L5, Tips for a good survey design).",
     "الـ survey القصير أسهل في إنك تكمّله، مش أصعب. الفكرة من إنه يفضل صغير إنك تحافظ على الـ response rate (L5, Tips for a good survey design).",
     "العكس: النصيحة إنك تسأل أقل عدد من الأسئلة يجيب الـ data اللي محتاجها وعارف إنك هتستخدمها (L5, Tips for a good survey design).",
     "إنه يفضل قصير الهدف منه إجابات واضحة و reliable. ولخبطة اللي بيجاوبوا ضد principles الـ L6 اللي هي Be Clear و Be Concise <bdi dir=\"ltr\">(L6, Be Clear / Be Concise)</bdi>."
    ],
    [
     "المحاضرة بتقول العكس: الـ planning ahead مش معناه إنك تبقى strict، لأن <b><bdi dir=\"ltr\">\"script is not a bible\"</bdi></b> <bdi dir=\"ltr\">(L5, General tips for research methods)</bdi>.",
     "المحاضرة بتذكر الاتنين: اعمل plan من بدري، وكمان \"testing and iteration is your way to improve any technique\". الـ Planning مش بيحل محل الـ iteration (L5, General tips for research methods).",
     "صح. المحاضرة بتقول:<span class=\"ltr\">\"Planning ahead does not mean to be strict, <b>flexibility is required during the activity</b> (script is not bible)\"</span>ده في <bdi dir=\"ltr\">(L5, General tips for research methods)</bdi>.",
     "غلط: الـ slide بتقول إن الـ flexibility مطلوبة أثناء الـ activity، فإنت بتتأقلم حسب الحاجة (L5, General tips for research methods)."
    ],
    [
     "صح. جدول الـ primary vs secondary بيذكر إن الميزة الأساسية للـ secondary research إنه <b>غالباً رخيص وسريع</b> (L5, The difference between Primary and Secondary Research).",
     "الـ Secondary research بيستخدم data موجودة حد تاني جمعها (\"looking for existing data\")، فمش بيدّي data جديدة (L5, Primary vs secondary table).",
     "التكلفة دي عيب الـ primary research (\"usually costs more and takes longer\"). الـ Secondary research غالباً رخيص (L5, Primary vs secondary table).",
     "إنه ياخد وقت أطول ده العيب الأساسي للـ primary research. الـ Secondary research سريع وبيوفّر مجهود ووقت ضخم <bdi dir=\"ltr\">(L5 table; L2, Secondary Research)</bdi>."
    ],
    [
     "صح. في جدول المقارنة، الـ primary data <b>إنت اللي بتجمعها</b> (زي الـ surveys والـ focus groups والـ interviews والـ observations والـ experiments)، أما الـ secondary research معناه <b>إنك تدور على data موجودة</b> حد تاني جمعها (L5, Primary vs secondary table).",
     "الجملة مطابقة للمحاضرة: الـ primary research هو research إنت بتعمله بنفسك، والـ secondary research هو research حد تاني عمله، وبيستخدم data موجودة <bdi dir=\"ltr\">(L2, Types of user research based on Who; L5 table)</bdi>."
    ],
    [
     "صح. في جدول الـ primary vs secondary، العيب الأساسي للـ primary research إنه <b>غالباً بيكلّف أكتر وبياخد وقت أطول</b>، أما الـ secondary research فغالباً رخيص وسريع (L5, Primary vs secondary research).",
     "جدول المحاضرة بيقول العكس: الـ primary research غالباً بيكلّف أكتر وبياخد وقت أطول، والـ secondary research <b>غالباً رخيص وسريع</b> (L5, Primary vs secondary research)."
    ],
    [
     "صح. جدول الـ primary vs secondary بيقول إن الفايدة الأساسية للـ secondary research إنه <b>غالباً رخيص وسريع</b>، والعيب الأساسي للـ primary research إنه غالباً بيكلّف أكتر وبياخد وقت أطول (L5, Primary vs secondary research).",
     "الجدول بيقول إن الـ secondary research غالباً رخيص وسريع، والـ primary research <b>غالباً بيكلّف أكتر وبياخد وقت أطول</b> (L5, Primary vs secondary research). والـ L2 كمان بتقول إن معلومات الـ secondary الموجودة بتوفر مجهود ووقت كبير جداً."
    ]
   ],
   "extra": [
    [
     "الـ Social security number ده Sensitive PII، لأن ضياعه ممكن يسبب ضرر مالي. الحاجات اللي PII بس هي الأسامي وعنوان البيت والـ email والتليفون (L5, Privacy and security).",
     "صح. الـ Email address مذكور تحت الـ PII (مع الأسامي وعنوان البيت ورقم التليفون)، مش تحت الـ SPII.",
     "أرقام الـ Passport في لستة الـ SPII، يعني data لو ضاعت ممكن تسبب ضرر أو تمييز. الـ Email address هو الاختيار اللي PII عادي (L5, Privacy and security).",
     "تاريخ الميلاد مذكور كـ Sensitive PII."
    ],
    [
     "ده post-launch research، مش اللي حقائق عمى الألوان بتقولهولك.",
     "الـ survey بتاع الفريق نفسه يبقى primary research.",
     "صح. المحاضرة بتدي التصميم لـ users عندهم color-blindness كمثال على secondary research عن قدرات الإنسان وحدوده.",
     "قراية حقائق منشورة عن عمى الألوان مبتجمعش أي user data خالص."
    ],
    [
     "ده عيب الـ primary research؛ الـ secondary غالباً رخيص وسريع.",
     "دي ميزة الـ primary research.",
     "الجدول بيقول إن الـ secondary research ممكن يبقى qualitative أو quantitative.",
     "صح. ده العيب الأساسي للـ secondary research في الجدول."
    ],
    [
     "جدول primary vs secondary بيقول إن الاتنين ممكن يبقوا qualitative أو quantitative. الـ Interviews مثلاً primary وqualitative (L5, Primary vs secondary).",
     "صح. الـ primary والـ secondary research الاتنين ممكن يبقوا qualitative أو quantitative."
    ],
    [
     "صح. الـ Surveys بتدي ردود سريعة من users كتير في وقت قصير، وهي من أرخص الطرق.",
     "الـ Interviews بتاخد وقت أكتر بكتير لكل user وبتكلّف أكتر.",
     "ده بطيء ومينفعش يوصل لعدد كبير من الـ users بسرعة.",
     "الـ group interviews برضه بتاخد وقت أكتر بكتير لكل مشارك من الـ survey."
    ],
    [
     "دي ميزة الـ secondary research.",
     "صح. دي الميزة الأساسية للـ primary research في الجدول.",
     "ده وصف الـ secondary research (بتدوّر على data موجودة).",
     "المحاضرة بتقول إن الـ user research لازم يتخطط له من بدري."
    ],
    [
     "المحاضرة بتقول إن الـ methods مش بدايل.",
     "صح. الـ Methods مش بدايل لبعض؛ استخدم <b>combination</b> منهم بترتيب مناسب."
    ],
    [
     "الـ \"Only collect the data you need\" دي أول privacy guideline، فهي مش الإجابة (L5, Privacy and security).",
     "الـ \"Do not associate collected data with PII or SPII\" واحدة من الـ privacy guidelines التلاتة، فهي مش الإجابة (L5, Privacy and security).",
     "صح. ده بيكسر قاعدة \"متحتفظش بالـ data بعد ما متبقاش محتاجها\".",
     "الـ \"Do not keep data after you no longer need it\" دي guideline حقيقية. الاختيار اللي بيكسرها، إنك تحتفظ بالـ data على طول، هو الإجابة (L5, Privacy and security)."
    ],
    [
     "صح. الـ Surveys ممكن تبقى خطوة أولى عشان تخطط للـ interviews، وممكن كمان تيجي بعد interview أو usability study.",
     "المحاضرة بتقول صراحةً إن الـ survey ممكن كمان تيجي بعد interview أو usability study."
    ],
    [
     "المشكلة مش في اختيار الـ methods، المشكلة في الـ data اللي بتتجمع.",
     "دي نصيحة عامة، بس مش هي اللي الـ survey ده كاسرها.",
     "النصيحة دي عن تحسين الـ survey، مش عن إيه الـ data اللي تتجمع.",
     "صح. الـ survey بيطلب PII عمره ما هيستخدمه، فبيكسر نصيحة الـ survey وقاعدة الـ privacy الاتنين."
    ],
    [
     "صح. ده تعريف الـ UI Design في الـ slide <bdi dir=\"ltr\">(L5, UI Design vs UX Design)</bdi>.",
     "ده تعريف الـ UX Design مش الـ UI Design <bdi dir=\"ltr\">(L5, UI Design vs UX Design)</bdi>.",
     "ده وصف الـ HCI، مش الـ UI Design <bdi dir=\"ltr\">(L1, UI vs UX vs HCI)</bdi>.",
     "ده الـ user research، أول component في الـ UX Design Process <bdi dir=\"ltr\">(L5, 1- User Research)</bdi>."
    ],
    [
     "عجلة الـ UI فيها الـ Color Scheme والـ Typography والـ Layout والـ Images والـ Forms والـ Buttons والـ Content <bdi dir=\"ltr\">(L5, UI Design vs UX Design)</bdi>.",
     "صح. عجلة الـ UX فيها الـ Useful والـ Satisfiable والـ Convenient والـ Credible والـ Accessible والـ Desirable والـ Valuable <bdi dir=\"ltr\">(L5, UI Design vs UX Design)</bdi>.",
     "العجلتين مفيش بينهم كلمة مشتركة، والكلمتين دول في عجلة الـ UX بس <bdi dir=\"ltr\">(L5, UI Design vs UX Design)</bdi>.",
     "الكلمتين دول موجودين في عجلة الـ UX، مع الـ Useful والـ Satisfiable والـ Convenient والـ Desirable والـ Valuable <bdi dir=\"ltr\">(L5, UI Design vs UX Design)</bdi>."
    ],
    [
     "الألوان والـ typography في لستة الـ UI designers <bdi dir=\"ltr\">(L5, What UI designers and UX designers focus on)</bdi>.",
     "الزراير والـ icons في لستة الـ UI designers <bdi dir=\"ltr\">(L5, What UI designers and UX designers focus on)</bdi>.",
     "صح. الـ UX designers بيركزوا على احتياجات الـ user والـ research، والـ user journeys والـ flows، والـ wireframes والـ prototypes، وسهولة الاستخدام، والـ usability testing <bdi dir=\"ltr\">(L5, What UI designers and UX designers focus on)</bdi>.",
     "الـ consistency بين الشاشات في لستة الـ UI designers <bdi dir=\"ltr\">(L5, What UI designers and UX designers focus on)</bdi>."
    ],
    [
     "الـ UX designer بيتأكد إن الزبون يلاقي البيتزا ويظبط الأوردر ويدفع بسهولة ويتابع الـ delivery من غير لخبطة <bdi dir=\"ltr\">(L5, An example: a food delivery app)</bdi>.",
     "صح. صور البيتزا والألوان وشكل الزراير ومكان الكلام دي شغلانة الـ UI designer في مثال الـ slide <bdi dir=\"ltr\">(L5, An example: a food delivery app)</bdi>.",
     "الزبون بيستخدم الـ app، في الـ slide بيدور على البيتزا ويدفع، لكن مش هو اللي بيقرر الـ visual design <bdi dir=\"ltr\">(L5, An example: a food delivery app)</bdi>.",
     "الـ slide بتدي الشغلانة دي للـ UI designer، فهو قرار designer <bdi dir=\"ltr\">(L5, An example: a food delivery app)</bdi>."
    ],
    [
     "ده الـ app السهل في الاستخدام بس شكله مش حلو <bdi dir=\"ltr\">(L5, An example: a food delivery app)</bdi>.",
     "الـ navigation الملخبط مشكلة UX، فالـ UX مش ممكن يبقى كويس، وأحسن المنتجات بتجمع الاتنين <bdi dir=\"ltr\">(L5, An example: a food delivery app)</bdi>.",
     "الـ app جميل يعني الـ UI كويس، والـ UX بس اللي وحش <bdi dir=\"ltr\">(L5, An example: a food delivery app)</bdi>.",
     "صح. جميل يعني UI كويس، والـ navigation الملخبط يعني UX وحش <bdi dir=\"ltr\">(L5, An example: a food delivery app)</bdi>."
    ],
    [
     "الـ slide بتقول العكس: Figma بيتستخدم للـ UI والـ UX الاتنين <bdi dir=\"ltr\">(L5, What skills do you need?)</bdi>.",
     "صح. جدول الـ skills بيقول إن Figma بيتستخدم للـ UI والـ UX الاتنين <bdi dir=\"ltr\">(L5, What skills do you need?)</bdi>."
    ],
    [
     "صح. دول الـ <bdi dir=\"ltr\">3</bdi> components اللي في الـ slide <bdi dir=\"ltr\">(L5, UX Design Process)</bdi>.",
     "الـ coding والـ marketing مش من الـ components الموصى بيها <bdi dir=\"ltr\">(L5, UX Design Process)</bdi>.",
     "دول activities للـ user research، مش الـ <bdi dir=\"ltr\">3</bdi> components بتوع الـ process <bdi dir=\"ltr\">(L5, 1) Surveys)</bdi>.",
     "دول UI design skills من جدول الـ skills، مش components في الـ process <bdi dir=\"ltr\">(L5, What skills do you need?)</bdi>."
    ],
    [
     "الـ slide بتقول مش بس من الـ users، لكن كمان من الأبحاث القديمة عن قدرات الإنسان وحدوده <bdi dir=\"ltr\">(L5, 1- User Research)</bdi>.",
     "صح. مش بس من الـ users، لكن كمان من الأبحاث القديمة عن قدرات الإنسان وحدوده وإزاي الناس بتدرك الحاجات <bdi dir=\"ltr\">(L5, 1- User Research)</bdi>."
    ]
   ]
  },
  "6": {
   "notes": [
    {
     "h": "6 مبادئ: Clear و Concise و Specific و Expressive و Unbiased و Usable",
     "pts": [
      "كل مبدأ ليه أمثلة \"<bdi dir=\"ltr\">Don't ask this…</bdi>\" و\"<bdi dir=\"ltr\">Instead, ask this…</bdi>\".",
      "الممتحنين كتير بيطلبوا منك تقيّم سؤال بيها. ‡"
     ],
     "figH": {
      "hc-six-principles": "الـ 6 مبادئ: متسألش كده، واسأل كده بدلها"
     }
    },
    {
     "h": "خليك واضح (Be Clear)",
     "pts": [
      "<b>حط labels توضّح الـ numeric scale.</b><br>متسألش:<span class=\"ltr\">From 1 to 5, rate your satisfaction with.. (1, 2, 3, 4, 5)</span>اسأل بدلها:<span class=\"ltr\">1 - Highly dissatisfied, 2 - Dissatisfied, 3 - Neutral, 4 - Satisfied, 5 - Highly Satisfied</span>",
      "<b>تجنب الـ ranges المتداخلة.</b> السؤال:<span class=\"ltr\">How many times per week do you watch Hulu?</span>متحطش:<span class=\"ltr\">0-2, 2-5, 5-10, 10-20, 20+</span>لأن الأرقام <bdi dir=\"ltr\">2, 5, 10, 20</bdi> كل واحد فيهم داخل في range اتنين. حط بدلها:<span class=\"ltr\">0-2, 3-5, 6-10, 11-19, 20+</span>",
      "<b>لو شاكك، زوّد تفاصيل.</b><br>متسألش:<span class=\"ltr\">Do you own a tablet computer? (Yes / No)</span>اسأل بدلها:<span class=\"ltr\">Do you own a tablet computer (i.e., any computer with a touchscreen and detachable keyboard)? (Yes / No)</span>",
      "<b>حط إطار زمني (timebox) للأسئلة بتاعة التكرار.</b><br>متسألش:<span class=\"ltr\">How often do you exercise? (Never / Rarely / Occasionally / Frequently / Always)</span>اسأل بدلها:<span class=\"ltr\">In the past seven days, how many times have you exercised?</span>والاختيارات:<span class=\"ltr\">0 / 1-2 / 3-4 / 5-6 / 7 or more</span>(الـ slide كاتبة <bdi dir=\"ltr\">5-7</bdi> و<bdi dir=\"ltr\">7 or more</bdi>، ودول متداخلين عند الـ <bdi dir=\"ltr\">7</bdi>، وده عكس القاعدة بتاعتها)."
     ],
     "figH": {
      "hc-clear-ranges": "الـ ranges المتداخلة والـ scale من غير labels: جرّب قيمة"
     }
    },
    {
     "h": "خليك مختصر (Be Concise)",
     "pts": [
      "<b>اسأل بلغة بسيطة (plain language).</b><br>متسألش:<span class=\"ltr\">What was the overall level of cleanliness that you observed within the car that you rented? (Very clean / Somewhat clean / Not clean at all)</span>اسأل بدلها، بنفس الـ <bdi dir=\"ltr\">3</bdi> إجابات:<span class=\"ltr\">How clean was the car?</span>"
     ]
    },
    {
     "h": "خليك محدد (Be Specific)",
     "pts": [
      "<b>ابعد عن الأسئلة عن الأفكار الكبيرة أوي (super-big ideas).</b><br>متسألش:<span class=\"ltr\">How satisfied were you with the interface?</span>اسأل بدلها:<span class=\"ltr\">How satisfied were you with how quickly the interface responded to your commands? (and more follow-up questions)</span>",
      "<b>ابعد عن الـ <bdi dir=\"ltr\">\"double-barrel\"</bdi> questions</b> (حاجتين في سؤال واحد).<br>متسألش:<span class=\"ltr\">How satisfied are you with the speed and availability of your mobile connection?</span>قسّمه لسؤالين:<span class=\"ltr\">…the speed of your mobile connection?</span><span class=\"ltr\">…the availability of your mobile connection?</span>",
      "<b>ابعد عن الأسئلة اللي فيها internal conflict.</b><br>متسألش:<span class=\"ltr\">How satisfied were you with your food?</span>اسأل بدلها:<span class=\"ltr\">How satisfied were you with the temperature of your food?</span><span class=\"ltr\">…with the appearance of your food?</span><span class=\"ltr\">…with the flavor of your food?</span>"
     ]
    },
    {
     "h": "خلّي الـ user يعبّر (Be Expressive)",
     "pts": [
      "<b>ركّز على رأي الـ user.</b><br>متسألش:<span class=\"ltr\">Is our subscription price too high?</span>اسأل بدلها:<span class=\"ltr\">Do you feel our subscription price is too high, too low, or about right?</span>",
      "<b>استخدم ranges بدل الأسئلة بتاعة <bdi dir=\"ltr\">yes/no</bdi>.</b><br>متسألش:<span class=\"ltr\">Do you use social media? (Yes / No)</span>اسأل بدلها:<span class=\"ltr\">In the past seven days, how much time have you spent on social media?</span>والاختيارات:<span class=\"ltr\">0 hours / &lt;1 hour / 1-2 hours / 3-5 hours / 6-9 hours / 10+ hours</span>",
      "<b>ادّي مستويات للتكرار أو الموافقة.</b><br>متحطش بس:<span class=\"ltr\">Dissatisfied / Satisfied</span>للسؤال:<span class=\"ltr\">How satisfied are you with this interface?</span>حط بدلها:<span class=\"ltr\">Highly dissatisfied / Dissatisfied / Neutral / Satisfied / Highly Satisfied</span>",
      "<b>اسمح بأكتر من اختيار لما ينفع</b>، يعني checkboxes بدل radio buttons. السؤال:<span class=\"ltr\">What social media platform do you use most?</span>والاختيارات:<span class=\"ltr\">Facebook, Snapchat, Instagram, Twitter, LinkedIn, Pinterest</span>"
     ],
     "figH": {
      "hc-expressive": "خلّي الـ user يعبّر: كل سؤال قبل وبعد"
     }
    },
    {
     "h": "خليك محايد (Be Unbiased)",
     "pts": [
      "<b>اسمح للـ users يضيفوا nominal categories</b>. السؤال:<span class=\"ltr\">What social media platform do you use most?</span>بنفس الـ list وزيادة عليها:<span class=\"ltr\">Other: ____</span>",
      "<b>سيب الأسئلة اللي ممكن تكون open-ended مفتوحة.</b><br>متسألش بـ options ثابتة:<span class=\"ltr\">Why did you choose our service over our competitors? (Reputation / Price / Recommendation / Reviews / Other: ____)</span>اسأل نفس السؤال وسيب الإجابة مفتوحة.",
      "<b>ابعد عن الـ leading questions.</b><br>متسألش:<span class=\"ltr\">Did our brand-new AI-based interface generate better recommendations? (Yes! / No :( )</span>اسأل بدلها:<span class=\"ltr\">How satisfied were you with the recommendations the interface generated? (Dissatisfied / Neutral / Satisfied)</span>",
      "<b>ابعد عن الـ loaded questions.</b><br>متسألش:<span class=\"ltr\">In the past seven days, how much time have you <i>wasted</i> on social media?</span>اسأل بدلها:<span class=\"ltr\">In the past seven days, how much time have you <i>spent</i> on social media?</span>"
     ]
    },
    {
     "h": "خلّي الـ survey سهل الاستخدام (Be Usable)",
     "pts": [
      "• حط <b>progress bar</b>.<br>• خلي <b>أطوال الصفحات ثابتة</b>.<br>• <b>رتّب الأسئلة بشكل منطقي</b>.<br>• <b>نبّه الـ users على الأسئلة اللي متجاوبتش</b>.<br>• و<b>اعمل preview للـ survey بنفسك</b>."
     ],
     "figH": {
      "hc-usable-survey": "survey سهل الاستخدام: شغّل كل نصيحة وجاوبه"
     }
    },
    {
     "h": "تمرين: قيّم أسئلة الـ survey دي",
     "pts": [
      "السؤال ده <b>scale مش واضح / معكوس</b>:<span class=\"ltr\">\"On a scale of 1 to 4 with 1 meaning 'a lot' and 4 meaning 'not at all', how much do you enjoy exercising?\"</span>",
      "السؤال <bdi dir=\"ltr\">\"Why do you like to exercise?\"</bdi> ده <b>leading question</b> لأنه بيفترض إنك بتحبه.",
      "السؤال ده:<span class=\"ltr\">\"On a scale of 1 to 6 with 1 meaning 'not at all' and 6 meaning 'a lot', how much do you like audiobooks?\"</span>فيه <b>عدد options بيتغير</b> (<bdi dir=\"ltr\">4</bdi> ضد <bdi dir=\"ltr\">6</bdi>) و<b>scale معكوس</b> مقارنة بالسؤال الأول.",
      "السؤال <bdi dir=\"ltr\">\"Have you listened to an audiobook this year?\"</bdi> ده <b>سؤال <bdi dir=\"ltr\">yes/no</bdi></b>. استخدم ranges.",
      "الـ slide كاتبة <bdi dir=\"ltr\">5</bdi> مشاكل جنب الأسئلة دي:<span class=\"ltr\">Ambiguous scale, Changing number of options, Reversing scale, Leading questions, Yes/no questions</span>ومش قايلة كل مشكلة تبع أنهي سؤال، فالتوصيل اللي فوق ده قراءتنا إحنا."
     ],
     "figH": {
      "hc-evaluate-questions": "تمرين: اعرف إيه الغلط في كل سؤال"
     }
    }
   ],
   "cards": [
    "الـ 6 قواعد هي:<span class=\"ltr\">Be Clear, Concise, Specific, Expressive, Unbiased, Usable.</span>",
    "بيسأل عن حاجتين في نفس الوقت، زي \"speed and availability\". قسّمه (Be Specific).",
    "بيزقّ الـ user ناحية إجابة معينة (\"our brand-new AI interface…\"). الحل: صياغة محايدة (Be Unbiased).",
    "فيه كلمة فيها حكم (\"wasted\"). الحل: كلمة محايدة (\"spent\").",
    "الـ ranges الصح <bdi dir=\"ltr\">(Be Clear)</bdi> هي:<span class=\"ltr\">0-2, 3-5, 6-10, 11-19, 20+</span>",
    "اسأل بـ ranges <bdi dir=\"ltr\">(Be Expressive)</bdi>، زي <bdi dir=\"ltr\">\"In the past 7 days, how much time…\"</bdi>.",
    "ضيف option \"Other: ___\" (Be Unbiased).",
    "الـ Progress bar، أطوال صفحات ثابتة، ترتيب منطقي، تنبيه على اللي متجاوبش، preview بنفسك.",
    "اسأل <bdi dir=\"ltr\">\"In the past seven days, how many times…\"</bdi> بدل <bdi dir=\"ltr\">\"Rarely/Frequently\"</bdi> <bdi dir=\"ltr\">(Be Clear)</bdi>.",
    "الـ scale لازم يبقى عليه labels، زي:<span class=\"ltr\">1 - Highly dissatisfied … 5 - Highly Satisfied</span><bdi dir=\"ltr\">(Be Clear)</bdi>.",
    "السؤال القصير:<span class=\"ltr\">How clean was the car?</span>بدل الجملة الطويلة عن الـ overall level of cleanliness <bdi dir=\"ltr\">(Be Concise)</bdi>.",
    "سؤال واسع أوي:<span class=\"ltr\">How satisfied were you with the interface?</span>الأحسن تسأل عن حاجة واحدة (سرعة الاستجابة) وبعدها follow-up questions <bdi dir=\"ltr\">(Be Specific)</bdi>.",
    "السؤال:<span class=\"ltr\">How satisfied were you with your food?</span>قسّمه لـ temperature و appearance و flavor <bdi dir=\"ltr\">(Be Specific)</bdi>.",
    "الـ <bdi dir=\"ltr\">5</bdi> مشاكل هما:<span class=\"ltr\">Ambiguous scale, Changing number of options, Reversing scale, Leading questions, Yes/no questions</span>"
   ],
   "qa": [
    "(1) الـ Be Clear (labels للـ scales، من غير ranges متداخلة، تفاصيل زيادة، timebox للتكرار)<br>(2) الـ Be Concise (لغة بسيطة: <bdi dir=\"ltr\">\"How clean was the car?\"</bdi>)<br>(3) الـ Be Specific (من غير أفكار كبيرة أوي، من غير double-barrel، من غير internal conflict)<br>(4) الـ Be Expressive (ركّز على الآراء، ranges بدل <bdi dir=\"ltr\">yes/no</bdi>، مستويات موافقة، أكتر من اختيار)<br>(5) الـ Be Unbiased (ضيف <bdi dir=\"ltr\">\"Other\"</bdi>، سيب الأسئلة المفتوحة مفتوحة، تجنب الكلمات الـ leading والـ loaded)<br>(6) الـ Be Usable (progress bar، صفحات ثابتة، ترتيب منطقي، تنبيه على اللي متجاوبش، preview).",
    "ده loaded question: كلمة \"wasted\" فيها حكم على اللي بيجاوب. اسأل \"…how much time have you spent on social media?\"",
    "ده سؤال <bdi dir=\"ltr\">yes/no</bdi> بيدّي معلومات قليلة. استخدم ranges:<span class=\"ltr\">\"In the past seven days, how much time have you spent on social media? 0 / &lt;1 / 1-2 / 3-5 / 6-9 / 10+ hours\"</span>",
    "ده double-barrel question: بيسأل عن حاجتين. قسّمه لسؤال عن الـ speed وسؤال عن الـ availability.",
    "الأول فيه <b>scale مش واضح / معكوس</b>.<br>التاني <b>leading question</b> لأنه بيفترض إنك بتحب التمرين.<br>التالت بيغيّر <b>عدد الـ options</b> (<bdi dir=\"ltr\">4</bdi> قصاد <bdi dir=\"ltr\">6</bdi>) و<b>بيعكس الـ scale</b> مقارنة بالأول.<br>الرابع <b>سؤال <bdi dir=\"ltr\">yes/no</bdi></b>، فاستخدم ranges بداله.<br>والـ slide كاتبة المشاكل:<span class=\"ltr\">Ambiguous scale, Changing number of options, Reversing scale, Leading questions, Yes/no questions</span> والـ slide مش قايلة كل مشكلة تبع أنهي سؤال، فالتوصيل ده قراءتنا إحنا."
   ],
   "quiz": [
    [
     "الـ Overlapping ranges (زي <bdi dir=\"ltr\">0‑2,&nbsp;2‑5</bdi>) دي rule من Be Clear عن اختيارات الإجابة الرقمية. السؤال ده مفيهوش ranges خالص؛ هو بيجمع الـ speed والـ availability في سؤال واحد <bdi dir=\"ltr\">(L6, Be Specific)</bdi>.",
     "صح. بيسأل عن حاجتين في نفس الوقت، فقسّمه.",
     "السماح بـ multiple selections (checkboxes) دي نصيحة من Be Expressive عن الـ answer controls. العيب هنا إنه بيسأل عن حاجتين مرة واحدة، الـ speed والـ availability (L6, Be Specific).",
     "ده عن الـ usability بتاعة الـ survey، مش عن السؤال ده."
    ],
    [
     "صح. كلمة \"Wasted\" فيها حكم. استخدم \"spent\".",
     "الـ double-barrel question بيسأل عن حاجتين في نفس الوقت. ده بيسأل عن حاجة واحدة، الوقت على الـ social media؛ المشكلة في كلمة الحكم \"wasted\" (L6, Be Unbiased).",
     "كونه open-ended مش هي المشكلة؛ المحاضرة نفسها بتقول سيب الأسئلة المفتوحة مفتوحة. العيب هو الكلمة الـ loaded \"wasted\" (L6, Be Unbiased).",
     "الـ Timeboxing حاجة كويسة؛ المشكلة في اختيار الكلمة."
    ],
    [
     "الـ ranges دي بتشترك في حدودها: الـ 2 و5 و10 و20 كل واحد فيهم واقع في range-ين، فاللي إجابته 5 بالظبط عنده اختيارين صح (L6, Be Clear).",
     "صح. كل قيمة تبع range واحد بس.",
     "الـ 5 والـ 10 كل واحد فيهم ظاهر في range-ين:<span class=\"ltr\">(0-5, 5-10), (5-10, 10+)</span>يعني الـ ranges متداخلة، وده اللي Be Clear بيقول تبعد عنه <bdi dir=\"ltr\">(L6, Be Clear)</bdi>.",
     "الـ <bdi dir=\"ltr\">Some / Many / A lot</bdi> دي كلمات مبهمة من غير أرقام، فهي مش ranges أصلاً، وكل واحد بيفهمها بشكل مختلف <bdi dir=\"ltr\">(L6, Be Clear)</bdi>."
    ],
    [
     "الموضوع عن العدل مع كل الإجابات، مش عن الاختصار.",
     "صح. بيسمح للـ users يضيفوا nominal categories.",
     "الـ Usable بيغطي الـ progress bars والترتيب والحاجات دي.",
     "الـ Be Clear بيغطي إنك تعمل label للـ scales، وranges مش متداخلة، وتفاصيل زيادة، والـ timeboxing. إضافة \"Other: ____\" بتخلي الـ users يضيفوا nominal categories، ودي rule من Be Unbiased (L6, Be Unbiased)."
    ],
    [
     "مش <bdi dir=\"ltr\">yes/no</bdi>: كلمة \"why\" بتستدعي إجابة مفتوحة. العيب إنه مفترض إنك بتحب الرياضة، وده بيخليه leading <bdi dir=\"ltr\">(L6, Exercise)</bdi>.",
     "صح. بيفترض إن الشخص بيحب التمرين.",
     "الـ Overlapping ranges بتنطبق بس على اختيارات الإجابة الرقمية، والسؤال ده مفيهوش. عيبه إنه مفترض إن الشخص بيحب الرياضة (L6, Exercise).",
     "إنه قصير ده حاجة كويسة (Be Concise). المشكلة إنه مفترض إن اللي بيجاوب بيحب الرياضة، فبيوجّهه (L6, Exercise)."
    ],
    [
     "صح. وكمان أطوال صفحات ثابتة، وترتيب منطقي، وتنبيهات للأسئلة اللي متجاوبتش، والـ preview.",
     "تجنب الـ double-barrel questions ده تبع Be Specific (قسّم الأسئلة اللي بتسأل عن حاجتين)، مش Be Usable (L6, Be Specific).",
     "الـ Plain language دي rule من Be Concise (\"How clean was the car?\"). الـ Be Usable عن الـ survey نفسه: progress bar، طول الصفحة، الترتيب، الـ alerts، الـ preview (L6, Be Concise).",
     "تجنب الكلمات الـ loaded زي \"wasted\" ده rule من Be Unbiased، مش Be Usable (L6, Be Unbiased)."
    ],
    [
     "سؤال <bdi dir=\"ltr\">yes/no</bdi> بيدّي معلومات أقل كمان؛ الـ Be Expressive بيقول استخدم ranges بدل <bdi dir=\"ltr\">yes/no</bdi> <bdi dir=\"ltr\">(L6, Be Expressive)</bdi>.",
     "صح. الـ Be Clear بيقول حط إطار زمني للأسئلة بتاعة التكرار: كلمات زي Rarely أو Frequently معناها بيختلف من واحد للتاني، لكن \"في آخر 7 أيام\" مع أرقام حاجة محددة. (الـ slide كاتبة <bdi dir=\"ltr\">5-7</bdi> و<bdi dir=\"ltr\">7 or more</bdi> ودول متداخلين عند الـ <bdi dir=\"ltr\">7</bdi>، فهنا اتكتبت <bdi dir=\"ltr\">5-6</bdi>.) <bdi dir=\"ltr\">(L6, Be Clear)</bdi>.",
     "ده بيسأل عن حاجة تانية (الأسباب، مش التكرار)، وكمان \"Why do you…\" مفترض إن الشخص بيتمرن، فبيبقى leading (L6, Be Unbiased).",
     "الـ scale من <bdi dir=\"ltr\">1‑5</bdi> من غير labels بيكسر rule الـ Be Clear بتاعة <bdi dir=\"ltr\">\"label numeric scales\"</bdi>، وكمان لسه مش بيقيس الشخص بيتمرن قد إيه <bdi dir=\"ltr\">(L6, Be Clear)</bdi>."
    ],
    [
     "ده عكس النصايح: الـ surveys لازم تبقى صغيرة على قد ما تقدر والأسئلة مختصرة وواضحة، لأن الـ surveys الطويلة بتضر الـ response rate والـ reliability <bdi dir=\"ltr\">(L5, Surveys; L6)</bdi>.",
     "صح. خلي الـ survey صغير على قد ما تقدر، واكتب الأسئلة بوضوح، وابعد عن الـ bias، وخد feedback من المشاركين عن الـ survey نفسه <bdi dir=\"ltr\">(L5, Surveys; L6, six principles)</bdi>.",
     "الـ User research لازم يتخطط له بدري؛ survey من غير تخطيط بيكسر الـ general tips والـ six question principles (L5, General tips).",
     "الـ methods لازم تتجمع مع بعض، والمحاضرة بتقول سيب الأسئلة المفتوحة مفتوحة، فالأسئلة الـ quantitative بس مش هي المبدأ (L6, Be Unbiased)."
    ],
    [
     "المبدأ هو <bdi dir=\"ltr\">\"Be UNbiased\"</bdi>. (الـ answer sheet بتاع <bdi dir=\"ltr\">2024/25</bdi> حاطط الإجابة True، وده شكله typo في السؤال. جاوب من المحاضرة.)",
     "صح حسب المحاضرة: المبدأ هو Be Unbiased."
    ],
    [
     "الكورس بيقول العكس: خلّي الـ survey صغير على قد ما تقدر، لأن الأسئلة الكتير بتأثر على الـ response rate وعلى الـ reliability بتاعة الـ data (L5, Tips for a good survey design).",
     "صح. أسئلة الـ survey الكويسة لازم تكون <b>Be Clear</b> و<b>Be Concise</b>، وبلغة بسيطة زي <bdi dir=\"ltr\">\"How clean was the car?\"</bdi> <bdi dir=\"ltr\">(L6, How to ask good survey questions)</bdi>.",
     "الكورس بيقول اسأل أقل عدد من الأسئلة يجيب الـ data اللي محتاجها وعارف إنك هتستخدمها، فالأسئلة اللي ملهاش علاقة لازم تتشال (L5, Tips for a good survey design).",
     "ده بيكسر الـ <b>Be Concise</b>: الأسئلة لازم تكون بلغة بسيطة، مش كلام كتير أو technical (L6, Be Concise). والـ survey بيجمع آراء الـ users، مش بيمتحنهم."
    ],
    [
     "الكورس عايز الـ surveys تبقى سريعة في الإجابة: خليها صغيرة على قد ما تقدر، والـ survey المتصمم كويس مش المفروض ياخد وقت طويل (L5, Tips for a good survey design).",
     "صح. تحت <b>Be Usable</b> الكورس بيقول <bdi dir=\"ltr\">\"Preview the survey yourself\"</bdi>، وبيطلب feedback من المشاركين على الـ survey، فالمشاكل اللي ضد قواعد الـ Be Clear والـ Be Specific بتتمسك قبل ما الـ survey ينزل <bdi dir=\"ltr\">(L6, Be Usable; L5, Tips for a good survey design)</bdi>.",
     "الـ Surveys معمولة عشان تجمع ردود سريعة من عدد كبير من الـ users؛ واختبار الـ survey مش بيغيّر عدد الردود اللي محتاجها (L5, Surveys).",
     "الكورس بينصح بأسئلة الاختيارات زي الـ ranges ومستويات الموافقة والسماح بأكتر من اختيار (L6, Be Expressive)، فالاختبار مش هدفه إنه يشيلها."
    ],
    [
     "صح. اتنين من الـ 6 principles بتوع أسئلة الـ survey الكويسة هما <b>Be Clear</b> و<b>Be Unbiased</b> (ابعد عن الـ leading والـ loaded questions)، عشان الإجابات تعكس رأي الـ user الحقيقي (L6, How to ask good survey questions).",
     "ده بيكسر الـ <b>Be Clear</b> والـ <b>Be Concise</b>: الأسئلة لازم تكون بلغة بسيطة، ولو مش متأكد بتزوّد تفاصيل زيادة عشان الـ users يفهموا <bdi dir=\"ltr\">(L6, Be Clear; Be Concise)</bdi>.",
     "الكورس مقالش كده. تحت <b>Be Usable</b> بيقول نبّه الـ users على الأسئلة اللي متجاوبتش، ونصايح الـ survey بتاعته عن إن الـ survey يفضل صغير و unbiased <bdi dir=\"ltr\">(L6, Be Usable; L5, Tips for a good survey design)</bdi>.",
     "الكورس بينصح بالـ ranges ومستويات التكرار أو الموافقة والـ multiple selections (L6, Be Expressive). وبيقول بس إن الأسئلة اللي هي open-ended بطبيعتها تفضل open."
    ],
    [
     "صح. اتنين من الـ 6 principles بتوع أسئلة الـ survey الكويسة هما <b>Be Clear</b> و<b>Be Concise</b> (لغة بسيطة، زي <bdi dir=\"ltr\">\"How clean was the car?\"</bdi>) <bdi dir=\"ltr\">(L6, How to ask good survey questions)</bdi>.",
     "ده بيكسر الـ \"Be Clear\"، اللي بيقولك اعمل labels للـ scales، وابعد عن الـ ranges اللي بتتداخل، وزوّد تفاصيل لو مش متأكد (L6, Be Clear).",
     "ده <b>double-barrel</b> question، والـ \"Be Specific\" بيقولك ابعد عنه وقسّمه لأسئلة منفصلة (L6, Be Specific).",
     "ده بيكسر الـ <bdi dir=\"ltr\">\"Be Concise\"</bdi>، لأن السؤال:<span class=\"ltr\">\"What was the overall level of cleanliness that you observed within the car?\"</span>لازم تبقى:<span class=\"ltr\">\"How clean was the car?\"</span>ده في <bdi dir=\"ltr\">(L6, Be Concise)</bdi>."
    ],
    [
     "الـ \"Order your questions logically\" مذكورة تحت <b>Be Usable</b>، وده principle هدفه يخلي الـ survey أسهل في إنك تكمّله، مش إنه يبعّد الناس عنه (L6, Be Usable).",
     "الترتيب المنطقي ده guideline من الـ \"Be Usable\" لأسئلة الـ survey الكويسة؛ بيشيل اللخبطة مش بيزوّدها (L6, Be Usable).",
     "صح. الـ \"Order your questions logically\" واحدة من نصايح الـ <b>Be Usable</b> (مع الـ progress bar، وأطوال الصفحات الثابتة، والتنبيه على الأسئلة اللي متجاوبتش، والـ previewing)، ودول بيخلّوا الـ survey سهل على اللي بيجاوبوا إنهم يكمّلوه (L6, Be Usable).",
     "الـ principles بتاعة الـ survey في المحاضرة هدفها إجابات واضحة و reliable؛ والترتيب المنطقي ده guideline من الـ \"Be Usable\"، مش حاجة بتضر الدقة (L6, Be Usable)."
    ],
    [
     "صح. تحت <b>Be Unbiased</b> المحاضرة بتقول ابعد عن الـ leading questions، زي:<span class=\"ltr\">\"Did our brand-new AI-based interface generate better recommendations?\"</span>والـ loaded questions (زي <bdi dir=\"ltr\">\"wasted\"</bdi>) <bdi dir=\"ltr\">(L6, Be Unbiased)</bdi>.",
     "الثبات (consistency) متنصوح بيه مش حاجة نبعد عنها: الـ Be Usable بيقول خلّي أطوال الصفحات ثابتة، والـ exercise بتاع L6 بينتقد الـ scales اللي عدد اختياراتها واتجاهها بيتغير من سؤال للتاني <bdi dir=\"ltr\">(L6, Be Usable / Exercise)</bdi>.",
     "ترتيب الأسئلة بشكل منطقي واحد من نصايح الـ Be Usable، فالمفروض يتعمل مش نبعد عنه (L6, Be Usable).",
     "الصياغة المحايدة (neutral wording) هي الحل اللي المحاضرة بتديه للـ loaded والـ leading questions، زي \"spent\" بدل \"wasted\" (L6, Be Unbiased)."
    ],
    [
     "المحاضرة بتعتبر أسئلة الـ <bdi dir=\"ltr\">yes/no</bdi> مشكلة: تحت <b>Be Expressive</b> بتقول استخدم ranges بدل <bdi dir=\"ltr\">yes/no</bdi>، لأن إجابة <bdi dir=\"ltr\">yes/no</bdi> بتدي معلومات قليلة <bdi dir=\"ltr\">(L6, Be Expressive)</bdi>.",
     "صح. أسئلة الـ <bdi dir=\"ltr\">yes/no</bdi> بتدي معلومات قليلة. مبدأ الـ <b>Be Expressive</b> بيقول استخدم ranges بدالها، مثلاً بدل <bdi dir=\"ltr\">\"Do you use social media?\"</bdi> تقول:<span class=\"ltr\">\"In the past seven days, how much time have you spent on social media?\"</span>ده في <bdi dir=\"ltr\">(L6, Be Expressive)</bdi>."
    ],
    [
     "الـ Qualitative research بيركّز على ملاحظات عن <b>ليه وإزاي</b> الحاجات بتحصل <bdi dir=\"ltr\">(L5, Types of user research based on What)</bdi>. إجابة الـ <bdi dir=\"ltr\">yes/no</bdi> مبتشرحش لا ده ولا ده، والمحاضرة بتقول استبدل أسئلة الـ <bdi dir=\"ltr\">yes/no</bdi> بـ ranges <bdi dir=\"ltr\">(L6, Be Expressive)</bdi>.",
     "صح. الـ Qualitative data عن <b>ليه وإزاي</b> الحاجات بتحصل، وغالباً بتيجي من interviews <bdi dir=\"ltr\">(L5)</bdi>. أسئلة الـ <bdi dir=\"ltr\">yes/no</bdi> بتدي معلومات قليلة، فالمحاضرة بتقول استخدم ranges بدالها، وسيب الأسئلة الـ open-ended زي <bdi dir=\"ltr\">\"Why did you choose our service?\"</bdi> مفتوحة <bdi dir=\"ltr\">(L6, Be Expressive; Be Unbiased)</bdi>."
    ],
    [
     "الكورس مش بيطلب أسئلة <bdi dir=\"ltr\">yes/no</bdi> خالص. تحت <b>Be Expressive</b> بيقول استخدم ranges بدل <bdi dir=\"ltr\">yes/no</bdi>، وبيدي <bdi dir=\"ltr\">\"Have you listened to an audiobook this year?\"</bdi> كمثال لسؤال <bdi dir=\"ltr\">yes/no</bdi> ضعيف تستبدله بـ ranges <bdi dir=\"ltr\">(L6, Be Expressive; Exercise)</bdi>.",
     "صح. المحاضرة عمرها ما قالت إن الـ surveys لازم دايماً تخلط معاها أسئلة <bdi dir=\"ltr\">yes/no</bdi>؛ هي بتقولك <b>استبدل أسئلة الـ <bdi dir=\"ltr\">yes/no</bdi> بـ ranges</b> (Be Expressive) وخلي الـ survey صغير على قد ما تقدر، واسأل بس اللي محتاجه <bdi dir=\"ltr\">(L6, Be Expressive; L5, Tips for a good survey design)</bdi>."
    ]
   ],
   "extra": [
    [
     "صح. الـ Scales لازم يبقى ليها labels، زي:<span class=\"ltr\">\"1 - Highly dissatisfied … 5 - Highly Satisfied\"</span>",
     "السؤال قصير أصلاً؛ المشكلة إن الـ scale ملوش labels.",
     "مفيش كلمة loaded فيها مشاعر في السؤال.",
     "الـ progress bar عن الـ survey كله، مش عن scale واحد من غير labels."
    ],
    [
     "السؤال الأصلي بيسأل عن حاجة واحدة بس.",
     "صح. ده مثال المحاضرة على اللغة البسيطة تحت Be Concise.",
     "التغيير في الصياغة، مش في شكل الإجابة.",
     "السؤال الأصلي مش بيزقّ الـ user ناحية إجابة."
    ],
    [
     "مفيهوش كلمة loaded زي \"wasted\".",
     "الـ Overlapping ranges محتاجة اختيارات رقمية زي <bdi dir=\"ltr\">0‑2,&nbsp;2‑5</bdi>؛ والسؤال ده مفيهوش. عيبه إنه بيخلط الـ temperature والشكل والطعم <bdi dir=\"ltr\">(L6, Be Specific)</bdi>.",
     "صح. ده مثال \"avoid internal conflict\" تحت Be Specific: ممكن حد يحب الطعم ومش عاجباه الحرارة.",
     "بيسأل عن مستوى رضا، مش <bdi dir=\"ltr\">yes/no</bdi>."
    ],
    [
     "الـ Radio buttons بتسمح باختيار واحد بس.",
     "صح. السماح بأكتر من اختيار معناه إنك تستخدم <b>checkboxes بدل radio buttons</b>."
    ],
    [
     "بيسأل عن حاجة واحدة (الـ recommendations).",
     "الـ Timeboxing لأسئلة التكرار؛ وده مش منها.",
     "الـ \"Other: ____\" للـ lists بتاعة categories، مش للسؤال ده.",
     "صح. إنه يمدح الـ interface \"الـ brand-new AI-based\" ويلمّح لكلمة \"better\" ده بيوجّه الـ user. ده مثال المحاضرة على الـ leading question."
    ],
    [
     "صح. ده مثال المحاضرة على التركيز على رأي الـ user.",
     "الترتيب عن تسلسل الأسئلة، مش عن الصياغة دي.",
     "الـ Overlapping ranges ليها علاقة باختيارات الإجابة الرقمية، والسؤال ده مفيهوش. إعادة الصياغة بتضيف <bdi dir=\"ltr\">\"too low / about right\"</bdi> عشان تلقط رأي الـ user <bdi dir=\"ltr\">(L6, Be Expressive)</bdi>.",
     "النسخة الجديدة أطول أصلاً؛ الهدف إنك تاخد رأي الـ user."
    ],
    [
     "مش بيفترض إجابة ولا بيمدح حاجة.",
     "صح. تمرين المحاضرة بيعتبره <bdi dir=\"ltr\">yes/no</bdi>؛ والـ ranges (زي في <bdi dir=\"ltr\">\"Be Expressive\"</bdi>) بتدي إجابات أغنى. (الـ slide مش قايلة كل مشكلة تبع أنهي سؤال، فالتوصيل ده قراءتنا إحنا.)",
     "الـ loaded question فيه كلمة حكم زي <bdi dir=\"ltr\">\"wasted\"</bdi>؛ السؤال ده محايد. عيبه هو شكل الـ <bdi dir=\"ltr\">yes/no</bdi> <bdi dir=\"ltr\">(L6, Exercise)</bdi>.",
     "مفيهوش ranges خالص، وده هو المشكلة الحقيقية."
    ],
    [
     "صح. تحت Be Unbiased: سيب الأسئلة المفتوحة مفتوحة.",
     "المحاضرة بتقول إن السؤال ده متجبرهوش على options ثابتة."
    ],
    [
     "الـ double-barrel question بيسأل عن حاجتين مرة واحدة، لكن كل سؤال هنا بيسأل عن الاستمتاع بس. العيب هو إن الـ scales مش متسقة (L6, Exercise).",
     "الاختصار حاجة كويسة (Be Concise). المشكلة الحقيقية إن الـ scale بيتغير من 4 لـ 6 اختيارات واتجاهه بيتعكس (L6, Exercise).",
     "صح. تمرين المحاضرة بيشاور على إن عدد الـ options بيتغير وإن الـ scale معكوس. (الـ slide مش قايلة كل مشكلة تبع أنهي سؤال، فالتوصيل ده قراءتنا إحنا.)",
     "الـ \"Other\" للـ lists بتاعة categories، مش للـ numeric scales."
    ],
    [
     "صح. ده مثال المحاضرة على إنك تزوّد تفاصيل تحت Be Clear.",
     "المحاضرة ذاكرة المثال ده بالظبط تحت Be Clear."
    ],
    [
     "صح. ده الـ scale اللي عليه labels في الـ slide <bdi dir=\"ltr\">(L6, Be Clear)</bdi>.",
     "ده الـ scale اللي في \"<bdi dir=\"ltr\">Don't ask this</bdi>\" في الـ slide: الأرقام من غير labels <bdi dir=\"ltr\">(L6, Be Clear)</bdi>.",
     "دي الإجابة بتاعة المستويين اللي الـ slide بتقول نتجنبها في levels of agreement <bdi dir=\"ltr\">(L6, Be Expressive)</bdi>.",
     "دي كلمات التكرار اللي الـ slide بتقول نغيّرها بـ timebox، وهي مش أرقام أصلاً <bdi dir=\"ltr\">(L6, Be Clear)</bdi>."
    ],
    [
     "صح. اللي اتمرن <bdi dir=\"ltr\">7</bdi> مرات هتنفع له إجابتين، وده عكس قاعدة تجنب الـ ranges المتداخلة، والصح <bdi dir=\"ltr\">5-6</bdi> و<bdi dir=\"ltr\">7 or more</bdi> <bdi dir=\"ltr\">(L6, Be Clear)</bdi>.",
     "دول عدد مرات، والجملة <bdi dir=\"ltr\">\"in the past seven days\"</bdi> موضحة المعنى، والـ labels للـ rating scales <bdi dir=\"ltr\">(L6, Be Clear)</bdi>.",
     "الـ double-barrel معناه سؤال واحد عن حاجتين، وده سؤال واحد عن التمرين <bdi dir=\"ltr\">(L6, Be Specific)</bdi>.",
     "جرّب القيمة <bdi dir=\"ltr\">7</bdi>: داخلة في <bdi dir=\"ltr\">5-7</bdi> وفي <bdi dir=\"ltr\">7 or more</bdi>، فالـ ranges متداخلة <bdi dir=\"ltr\">(L6, Be Clear)</bdi>."
    ],
    [
     "ده سؤال <bdi dir=\"ltr\">yes/no</bdi>، وكمان لسه عن الـ interface كله <bdi dir=\"ltr\">(L6, Be Expressive)</bdi>.",
     "صح. ده حل الـ slide للـ super-big idea: اسأل عن حاجة واحدة محددة <bdi dir=\"ltr\">(L6, Be Specific)</bdi>.",
     "ده بيضيف حاجة تانية، فبقى double-barrel ولسه واسع <bdi dir=\"ltr\">(L6, Be Specific)</bdi>.",
     "كلمة <bdi dir=\"ltr\">wasted</bdi> كلمة loaded، والـ Be Unbiased بيقول نتجنبها <bdi dir=\"ltr\">(L6, Be Unbiased)</bdi>."
    ],
    [
     "دي أول حاجة في الـ list <bdi dir=\"ltr\">(L6, Be Usable)</bdi>.",
     "دي آخر حاجة في الـ list <bdi dir=\"ltr\">(L6, Be Usable)</bdi>.",
     "دي موجودة في الـ list <bdi dir=\"ltr\">(L6, Be Usable)</bdi>.",
     "صح. الـ plain language تحت الـ Be Concise، والـ Be Usable فيه الـ progress bar والـ page lengths الثابتة والترتيب المنطقي والتنبيهات والـ preview <bdi dir=\"ltr\">(L6, Be Concise)</bdi>."
    ],
    [
     "دي أول مشكلة في الـ slide <bdi dir=\"ltr\">(L6, Exercise)</bdi>.",
     "دي موجودة في الـ slide <bdi dir=\"ltr\">(L6, Exercise)</bdi>.",
     "صح. الـ <bdi dir=\"ltr\">5</bdi> هما الـ ambiguous scale والـ changing number of options والـ reversing scale والـ leading questions والـ yes/no questions، والـ double-barrel تحت الـ Be Specific <bdi dir=\"ltr\">(L6, Exercise)</bdi>.",
     "دي آخر مشكلة في الـ slide <bdi dir=\"ltr\">(L6, Exercise)</bdi>."
    ]
   ]
  },
  "7": {
   "notes": [
    {
     "h": "(2) الـ Interviews",
     "pts": [
      "الـ research technique <b>الأكتر انتشاراً</b>.",
      "فهم أعمق وأشمل:<br>• أسئلة مفتوحة وأسئلة \"ليه\" أكتر (وJoyner بيقول ركّز على الـ <b>6 Ws</b>، وهما who و what و where و when و why و how)<br>• مساحة لـ follow-up questions<br>• تفكير في الأحداث النادرة.",
      "عدد الـ users اللي تقدر تعملهم interview أقل بكتير من اللي تقدر تعملهم survey.",
      "<b>أغلى</b>:<br>• الـ <b>synchronous</b> (اللي بيعمل الـ interview بيدّي وقت لكل شخص)<br>• الـ <b>incentives</b> (اللي بيتعملهم interview غالباً مستنيين مقابل).",
      "الـ Interviews والـ surveys ممكن يتعملوا ورا بعض بأي ترتيب، وتستخدم نتايج واحد عشان تخطط للتاني."
     ],
     "figH": {
      "hc-interview-vs-survey": "الـ interviews قصاد الـ surveys: العمق والانتشار والتكلفة، وإزاي تستخدمهم ورا بعض"
     }
    },
    {
     "h": "نصايح لـ interview كويس",
     "pts": [
      "<b>خطط من بدري</b> وجهّز الأسئلة قبل الـ interview.",
      "أثناء الـ interview فيه مفتاحين:<br>• <b>اسمع كويس</b> (الـ user هو اللي المفروض يتكلم أغلب الوقت)<br>• <b>اكتب notes</b> (واحد يسأل وواحد يكتب؛ الـ audio recording مش كفاية؛ اكتب المشاعر وردود الفعل).",
      "<b>سيب شوية وقت بين الـ interviews.</b>"
     ],
     "figH": {
      "hc-good-interview": "الـ interview الكويس: قبله وأثناءه وبين الـ interviews"
     }
    },
    {
     "h": "الـ Interview لأفراد ضد groups",
     "figH": {
      "hc-indiv-group": "الـ interview مع أفراد أو مع groups: كل واحد بيدّيك إيه"
     }
    },
    {
     "h": "تحديات الـ data اللي بتتجمع بالأسئلة",
     "pts": [
      "التخطيط بياخد وقت ومجهود أكتر من اللي ممكن يكون عند الفريق.",
      "تحليل الـ qualitative data مش سهل.",
      "الـ <b>Recall bias</b>: إجابات مش دقيقة عن حاجات حصلت زمان.",
      "الـ <b>Reporting bias</b>: الناس بتدّي إجابات مثالية أكتر من الواقع.",
      "الحل: اعمل combination مع techniques تانية زي <b>participant observation و usability studies و secondary research</b>."
     ],
     "figH": {
      "hc-ask-challenges": "تحديات الأسئلة، والـ 2 biases، والحل"
     }
    },
    {
     "h": "الـ Design: أقدر أعمله؟",
     "pts": [
      "بيقول Scott Klemmer:<span class=\"ltr\">\"Designing great user interfaces requires enormous creativity and a lot of hard work…\"</span>يعني الـ interfaces العظيمة محتاجة إبداع ضخم وشغل كتير، بس الـ interfaces الكويسة سهلة لو عارف الـ methods والـ techniques والـ principles الأساسية.",
      "بيقول Joyner إن <bdi dir=\"ltr\">\"design is very hard\"</bdi>، يعني الـ design صعب جداً.",
      "الـ Designers بيقولوا: \"إحنا مش فنانين؛ وفي أغلب الحالات مش موهوبين في الرسم كمان.\" الـ Design مش بيطلّع لوحات تتعلق على الحيطة.",
      "الموهبة والإبداع ميزة. متقفلش الإبداع؛ امشي على النصايح وتجنب أكبر أخطاء الـ design."
     ]
    }
   ],
   "cards": [
    "الـ Interviews.",
    "الـ 6 Ws هي:<span class=\"ltr\">Who, What, Where, When, Why, How.</span>",
    "لأنها synchronous (وقت لكل شخص) ومحتاجة incentives.",
    "اسمع كويس (الـ user يتكلم أغلب الوقت) واكتب notes (الـ audio مش كفاية).",
    "إجابات مش دقيقة عن حاجات حصلت زمان.",
    "الناس بتدّي إجابات مثالية أكتر من الواقع.",
    "وقت أكتر لكل شخص، logistics أسهل، privacy أكتر.",
    "الـ feedback أكتر؛ والنقاش بيطلّع الـ assumptions على السطح."
   ],
   "qa": [
    "خطط من بدري وجهّز الأسئلة قبل الـ interview. وأثناءه، اسمع كويس عشان الـ user يتكلم أغلب الوقت، واكتب notes (واحد يسأل وواحد يكتب؛ الـ audio مش كفاية؛ اكتب المشاعر وردود الفعل). وسيب شوية وقت بين الـ interviews.",
    "الأفراد: وقت أكتر لكل مشارك، logistics أسهل، privacy أكتر. الـ Groups: أسهل تاخد feedback أكتر والنقاش بيطلّع الـ assumptions، بس ممكن تقابل confounding personalities ومشاكل \"presentation of self\".",
    "التخطيط بياخد وقت؛ تحليل الـ qualitative صعب؛ الـ recall bias؛ الـ reporting bias (إجابات مثالية). الحل إنك تعمل combination مع participant observation و usability studies و secondary research.",
    "الـ Surveys بتوصل لـ users كتير بسرعة وبرخص (نظرة عامة واسعة). الـ Interviews بتوصل لـ users أقل بس بتدّي فهم أعمق (أسئلة ليه، follow-ups، أحداث نادرة) وبتكلّف أكتر (عشان الـ synchronous والـ incentives). وممكن تجمعهم بأي ترتيب.",
    "الـ Interviews هي الـ user research technique <b>الأكتر انتشاراً</b>.<br>(1) بتدّي فهم أعمق وأشمل للـ users: أسئلة open-ended وأسئلة \"why\" أكتر (بيقول Joyner ركّز على الـ <b>6 Ws</b>، وهي who و what و where و when و why و how)، ومساحة لـ follow-up questions، وتفكير في الأنشطة والأحداث النادرة.<br>(2) عدد الـ users اللي ممكن تعملهم interview أقل بكتير من الـ surveys.<br>(3) أغلى: <b>synchronous</b> (اللي بيعمل الـ interview بيدّي وقت لكل interviewee) و<b>incentives</b> (اللي بنعملهم interview غالباً بيستنوا تعويض).<br>(4) الـ Interviews والـ surveys ممكن يتعملوا ورا بعض بأي ترتيب، وتستخدم نتايج واحد عشان تخطط للتاني."
   ],
   "quiz": [
    [
     "صح. المحاضرة بتبدأ جزء الـ interviews بإنها بتقول إن الـ interview هو أشهر research technique، ومتقدّر عشان بيدّي فهم أعمق من خلال أسئلة \"why\" المفتوحة (L7, Interviews).",
     "المحاضرة بتسمي الـ interviews الـ technique الأكتر انتشاراً."
    ],
    [
     "الـ Listen well واحدة من الحاجتين الأساسيتين أثناء الـ interview، بس الـ take notes هي التانية، فالإجابة الكاملة \"a & c\" (L7, Tips for a good interview).",
     "ده عكس النصيحة الحقيقية: المحاضرة بتقول <b>سيب</b> شوية وقت بين الـ interviews (L7, Tips for a good interview).",
     "الـ Take notes واحدة من الحاجتين الأساسيتين، بس الـ listening well هي التانية، فلو اخترتها لوحدها تبقى ناقصة؛ الإجابة \"a & c\" (L7, Tips for a good interview).",
     "صح. اسمع كويس <b>و</b>اكتب notes هما المفتاحين."
    ],
    [
     "صح. الأفراد: \"easier to coordinate the logistics\".",
     "جدول المقارنة بيقول إن الـ logistics أسهل مع الأفراد."
    ],
    [
     "الـ Special software مش مذكور. الـ Interviews أغلى عشان هي synchronous (وقت لكل interviewee) وكمان اللي بنعملهم interview غالباً بيستنوا incentives (L7, Interviews).",
     "صح. الـ Interviews بتبقى synchronous، فاللي بيعمل الـ interview بيدّي وقت لكل شخص، واللي بنعملهم interview غالباً بيستنوا تعويض (incentives) (L7, Interviews).",
     "الـ Interviews مش لازم تبقى online، وده مش سبب التكلفة. السبب هو الوقت الـ synchronous لكل interviewee زائد الـ incentives (L7, Interviews).",
     "الـ Interviews بتجمع qualitative data في الغالب (إجابات \"why\" مفتوحة)، مش أرقام، وده ملوش أي علاقة بتكلفتها (L7, Interviews)."
    ],
    [
     "الـ Recall bias هو إن الذاكرة مش دقيقة عن أحداث فاتت.",
     "صح. الـ Reporting bias هو لما الناس تدّي إجابات أكثر مثالية من الواقع؛ والـ recall bias هو إجابات مش دقيقة عن أحداث فاتت (L7, Challenges of asking questions).",
     "الـ Selection bias مش من الـ biases اللي في المحاضرة. إن الناس تحكي نسخة مثالية من الواقع ده الـ reporting bias (L7, Challenges of asking questions).",
     "الـ Confirmation bias مش متغطي هنا. المحاضرة بتسمّي اتنين biases بس، recall وreporting؛ والإجابات اللي أكثر مثالية من الواقع دي reporting bias (L7, Challenges)."
    ],
    [
     "دي ميزة الـ individual interviews.",
     "صح. في الـ group interviews المناقشة بين المشاركين ممكن تبيّن الـ assumptions، وكمان أسهل تجيب feedback أكتر (L7, Individuals vs groups).",
     "الـ Individual interviews أسهل في التنسيق.",
     "العكس: مع الـ groups ممكن تحتاج تتعامل مع confounding personalities، ودي متصنفة كعيب من عيوب الـ groups (L7, Individuals vs groups)."
    ],
    [
     "الـ Quantitative research بيدّي أرقام (زي الـ measures والـ counts) بتوريك إيه اللي بيحصل، مش ليه. الـ Motivations محتاجة qualitative research (L5, Types by WHAT).",
     "الـ Secondary research هو data حد تاني جمعها، وممكن تبقى قديمة أوي أو مش specific كفاية للـ users بتوعك، فمتقدرش لوحدها تدّيك فهم عميق (L5, Primary vs secondary).",
     "الـ Experiments مجرد primary method واحدة، مش من تقسيمات الـ WHAT. فهم ليه وإزاي الـ users بيتصرفوا كده ده الـ qualitative research (L5, Types by WHAT).",
     "صح. بيغطي ليه وإزاي الحاجات بتحصل."
    ]
   ],
   "extra": [
    [
     "الـ \"Where\" واحدة من الـ 6 Ws بتوع Joyner (وهي who و what و where و when و why و how)، فهي مش الغريبة (L7, Interviews).",
     "الـ \"How\" موجودة في لستة الـ 6 Ws (وهي who و what و where و when و why و how)، حتى لو مش بتبدأ بـ W (L7, Interviews).",
     "الـ \"Why\" واحدة من الـ 6 Ws، والـ interviews متقدّرة بالظبط عشان أسئلة \"why\" المفتوحة دي (L7, Interviews).",
     "صح. الـ 6 Ws هما who و what و where و when و why و how. و\"Which\" مش منهم."
    ],
    [
     "صح. الـ Recall bias هو إنك تدّي إجابات مش دقيقة عن حاجات فاتت.",
     "الـ Reporting bias هو إجابات مثالية أكتر من الواقع، مش نسيان.",
     "دي مشكلة في الـ group interviews عن إزاي الناس عايزة تبان قدام غيرها.",
     "دي مشكلة group interview، مش غلطة ذاكرة."
    ],
    [
     "صح. \"More privacy for participants\" مذكورة كميزة للـ interview مع الأفراد.",
     "الجدول بيذكر الـ privacy الأكتر كميزة للـ individual interviews."
    ],
    [
     "الـ Surveys برضه بتجمع data بالأسئلة، فعندها نفس الـ biases.",
     "صح. ده الحل المذكور في المحاضرة.",
     "الـ Leading questions بتزوّد الـ bias بدل ما تقلله.",
     "التحليل صعب، بس إنك تتخطاه مش هو الحل."
    ],
    [
     "مفيش حاجة في السيناريو عن الوقت بين الـ interviews.",
     "مفيش حاجة بتقول إن الأسئلة متجهزتش.",
     "صح. المحاضرة بتقول واحد يسأل وواحد تاني يكتب notes (ومعاها المشاعر وردود الفعل)، والـ audio لوحده مش كفاية.",
     "دي مش نصيحة؛ الـ individual والـ group interviews كل واحد ليه مميزات وعيوب."
    ],
    [
     "دي ميزة الـ individual interviews.",
     "دي ميزة الـ individual interviews.",
     "دي خاصية الـ individual interviews.",
     "صح. دي المشاكل المذكورة للـ group interviews."
    ],
    [
     "الـ Joyner بيقول العكس: <bdi dir=\"ltr\">\"design is very hard\"</bdi>. اللي بيضيف إن الـ interfaces الكويسة نسبياً سهلة لو تعرف الـ methods والـ principles الأساسية هو Klemmer <bdi dir=\"ltr\">(L7, Design: can I?)</bdi>.",
     "صح. جملة Joyner هي <bdi dir=\"ltr\">\"design is very hard\"</bdi>. وKlemmer بيضيف إن الـ UIs العظيمة محتاجة creativity وشغل جامد، أما الكويسة نسبياً فسهلة بالـ basic methods <bdi dir=\"ltr\">(L7, Design: can I?)</bdi>."
    ],
    [
     "صح. \"Listen well\": الـ user المفروض يتكلم أغلب الوقت.",
     "اللي بيعمل الـ interview المفروض يسمع كويس، مش يسيطر على الكلام.",
     "اللي بيكتب الـ notes بيسجّل؛ مش المفروض يقود الكلام.",
     "المحاضرة بتقول الـ user هو اللي يتكلم أغلب الوقت."
    ],
    [
     "الـ Designers بيقولوا \"we are not artists\"؛ موهبة الرسم مش شرط.",
     "صح. ده باقي كلام Klemmer.",
     "المحاضرة بتقول الـ design مش بيطلّع لوحات تتعلق على الحيطة.",
     "المحاضرة بتقول متقفلش الإبداع."
    ],
    [
     "صح. المحاضرة بتقول إن الـ interviews والـ surveys ممكن يتعملوا ورا بعض بأي ترتيب، ونتايج واحد بتستخدم في تخطيط التاني (L7, Interviews).",
     "أي ترتيب مسموح؛ وكل واحد ممكن يتستخدم عشان تخطط للتاني."
    ]
   ]
  },
  "8": {
   "notes": [
    {
     "h": "أكبر أخطاء ممكن الـ designer يعملها (Joyner)",
     "pts": [
      "<b>أكبر غلطة</b>: إنك تنط على طول تصمم interface <b>من غير ما تفهم الـ users أو الـ task</b>.",
      "<b>تاني أكبر غلطة</b>: إنك تثبت على <b>فكرة design واحدة</b> أو نوع واحد من الأفكار <b>بدري أوي</b>."
     ],
     "figH": {
      "hc-design-mistakes": "أكبر غلطتين في الـ design عند Joyner، والصح تعمل إيه"
     }
    },
    {
     "h": "الـ Design alternatives",
     "pts": [
      "مرحلة لوحدها في الـ cycle بتاع Joyner. استكشف alternatives كتير ومتنوعة بدل ما تركز على واحد من الأول.",
      "الغلطة دي منتشرة لما تكون <b>بتحسّن system موجود</b>، لأنك بتبقى محبوس في الـ interface الحالي بتاعه. النصيحة: <b>ابعد نفسك عن الحلول الموجودة</b>، على الأقل وقت الـ brainstorming.",
      "الـ design النهائي غالباً بيبقى <b>combination</b> من alternatives اتستكشفت قبل كده.",
      "كام alternative؟ <b>أكتر ما تقدر.</b>",
      "مثال: <b>أول ماوس من Microsoft</b> اتعمله <b>أكتر من 100 prototype</b>."
     ],
     "figH": {
      "hc-alternatives": "الـ design alternatives: استكشف كتير، وابعد عن الـ interface الموجود، واجمع الأحسن"
     }
    },
    {
     "h": "الـ Prototyping",
     "pts": [
      "أغلب الناس فاكرة إن الـ prototype نسخة سريعة أو صغيرة من الحاجة الحقيقية. والفهم ده مش مفيد.",
      "بالنسبة للـ designers:<span class=\"ltr\"><b>\"Rapidly creating an approximation of a design so that you can quickly get feedback.\"</b></span>يعني تعمل بسرعة نسخة تقريبية من الـ design عشان تاخد feedback بسرعة.",
      "بيقول Klemmer:<span class=\"ltr\"><b>\"A prototype is not about the artifact, it's about feedback and iteration.\"</b></span>يعني الـ prototype مش عن الحاجة نفسها، هو عن الـ feedback والـ iteration.",
      "بيقول Joyner إن الـ design هو process iterative فيه brainstorming وتجميع وسيب وتعديل وتحسين للأفكار، وده محتاج كذا فكرة تبدأ بيهم.",
      "الـ prototype الكويس بيخليك تاخد <b>feedback مفيد (constructive)</b> وتعمل iteration. ومش لازم يشبه المنتج النهائي.",
      "الـ Prototypes اللي مش بتدّيك معرفة جديدة بتضيّع الـ design process. وبيقول Klemmer:<span class=\"ltr\"><b>\"prototypes are questions, ask a lot of them.\"</b></span>يعني الـ prototypes أسئلة، اسأل كتير منها."
     ],
     "figH": {
      "hc-prototype-loop": "الـ prototyping: نسخة تقريبية سريعة عشان الـ feedback والـ iteration"
     }
    }
   ],
   "cards": [
    "إنك تنط على طول للـ design من غير ما تفهم الـ users أو الـ task.",
    "إنك تثبت على فكرة design واحدة (أو نوع واحد) بدري أوي.",
    "ابعد نفسك عن الحلول الموجودة وقت الـ brainstorming.",
    "أكتر ما تقدر.",
    "أكتر من 100 prototype.",
    "إنك تعمل بسرعة نسخة تقريبية من الـ design عشان تاخد feedback بسرعة.",
    "مش عن الـ artifact؛ عن الـ feedback والـ iteration. \"Prototypes are questions, ask a lot of them.\""
   ],
   "qa": [
    "الغلطتين حسب Joyner هما:<br>(1) إنك تنط على طول للـ design من غير ما تفهم الـ users أو الـ task.<br>(2) إنك تثبت على فكرة design واحدة أو نوع واحد بدري أوي.",
    "إنك تعمل بسرعة نسخة تقريبية من الـ design عشان تاخد feedback سريع. أهميته جاية من الـ feedback والـ iteration، مش من الـ artifact نفسه. والـ prototype الكويس بيخليك تاخد feedback مفيد و constructive.",
    "إنك تركز على alternative واحد بدري ده غلطة كبيرة. الاستكشاف الواسع بيوصّل لـ designs أحسن، والـ design النهائي غالباً بيبقى combination من alternatives. حاول تعمل أكتر ما تقدر (زي 100+ prototype لأول ماوس من Microsoft)."
   ],
   "quiz": [
    [
     "قلة الـ prototypes مش واحدة من الغلطتين اللي Joyner سمّاهم. أكبر غلطة إنك تنط على الـ design من غير ما تفهم الـ users أو الـ task (L8, Biggest mistakes).",
     "صح. أكبر غلطة عند Joyner إنك تنط على طول لتصميم الـ interface من غير ما تفهم الـ users أو الـ task؛ والتانية إنك تثبت على فكرة واحدة بدري أوي (L8, Biggest mistakes).",
     "الـ User feedback متشجّع عليه طول الوقت: الـ prototypes موجودة أصلاً عشان تجيب feedback وتعمل iterate. أكبر غلطة عند Joyner هي التصميم من غير فهم الـ users (L8, Prototyping).",
     "الغلطة التانية إنك تثبت على فكرة واحدة <b>بدري</b> أوي."
    ],
    [
     "استكشاف alternatives كتير ده النصيحة مش الغلطة: حاول توصل لأكبر عدد تقدر عليه. الغلطة إنك تبقى captured بالـ interface الحالي (L8, Design alternatives).",
     "صح. ابعد نفسك عن الحلول الموجودة.",
     "تجاهل الـ feedback حاجة وحشة، بس الغلطة المرتبطة بتحسين system موجود هي إنك تبقى captured بالـ interface الحالي بتاعه (L8, Design alternatives).",
     "الوقت على الـ prototypes مش هو الغلطة المذكورة؛ الـ prototypes متشجّع عليها. تحسين system موجود بيغريك تفضل captured بالـ interface الحالي بتاعه (L8, Design alternatives)."
    ],
    [
     "قليل جداً. مثال المحاضرة على استكشاف الـ alternatives هو أول Microsoft mouse، اللي اتعمله أكتر من 100 prototype (L8, Design alternatives).",
     "قليل: أول Microsoft mouse عدّى على أكتر من 100 prototype، والمثال ده بيتقال عشان يوضح إنك لازم تستكشف أكبر عدد alternatives تقدر عليه (L8, Design alternatives).",
     "قريب، بس المحاضرة بتقول <b>أكتر</b> من 100، مش 100 بالظبط، فالإجابة الدقيقة \"More than 100\" (L8, Design alternatives).",
     "صح. أول Microsoft mouse كان ليه أكتر من 100 prototype، ودي مثال المحاضرة على إنك تستكشف أكبر عدد design alternatives تقدر عليه (L8, Design alternatives)."
    ],
    [
     "الـ Prototypes عكس الـ final products: هي approximations للـ design بتتعمل بسرعة عشان تجيب feedback سريع (L8, Prototyping).",
     "صح. \"Prototypes are questions, ask a lot of them.\"",
     "الـ Klemmer بيقول:<span class=\"ltr\">\"a prototype is not about the artifact, it's about feedback and iteration\"</span>فهي مش حاجات للعرض والتفاخر <bdi dir=\"ltr\">(L8, Prototyping)</bdi>.",
     "لو شفت الـ prototype كمجرد mock-up بسيط هتفوّت الهدف منه، لأن Klemmer بيعامل الـ prototypes كأسئلة بتجمع feedback (L8, Prototyping)."
    ],
    [
     "صح. المحاضرة بتعرّف الـ prototype الكويس إنه اللي بيخليك تجيب feedback مفيد (constructive) وتعمل iterate على الـ design (L8, Prototyping).",
     "ده تعريف المحاضرة للـ prototype الكويس."
    ],
    [
     "المحاضرة بتقول مش لازم يشبه المنتج النهائي.",
     "صح. الـ prototype الكويس بيسمح بـ feedback مفيد وconstructive وبالـ iteration؛ ومش لازم يشبه الـ final product (L8, Prototyping).",
     "الجملة <bdi dir=\"ltr\">\"A quick or small version of the real thing\"</bdi> ده الفهم الشائع اللي المحاضرة بتقول عليه مش مفيد. الـ prototype هو approximation بيتعمل عشان تجيب feedback <bdi dir=\"ltr\">(L8, Prototyping)</bdi>.",
     "الـ Polish مش هو الهدف: الـ prototype مش لازم يشبه الـ final product، واللي شكلها مخلّص بتجيب feedback constructive أقل من الـ sketches <bdi dir=\"ltr\">(L8; L9, Lo-fi)</bdi>."
    ],
    [
     "إنك تثبت على واحد ده تاني أكبر غلطة.",
     "صح. استكشف مدى واسع بدل فكرة واحدة من الأول: حاول توصل لأكبر عدد alternatives تقدر عليه، زي الـ 100+ prototype بتوع أول Microsoft mouse (L8, Design alternatives).",
     "المحاضرة مش حاطة رقم ثابت زي تلاتة. إجابتها \"as many as you can\" (L8, Design alternatives).",
     "الـ Design alternatives مرحلة كاملة في الـ cycle بتاع Joyner، ولو نطّيتها يبقى ثبّت على فكرة واحدة بدري، ودي تاني أكبر غلطة (L8, Design alternatives)."
    ],
    [
     "ده الفهم الشائع بس اللي مش مفيد واللي المحاضرة بترفضه:<span class=\"ltr\">\"a quick / small version of the real thing\"</span>ده في <bdi dir=\"ltr\">(L8, Prototyping)</bdi>.",
     "صح. بالنسبة للـ designers، الـ prototyping هو:<span class=\"ltr\">\"rapidly creating an approximation of a design so that you can quickly <b>get feedback</b>\"</span>والـ Klemmer بيقول إن الـ prototype عن الـ <b>feedback والـ iteration</b> <bdi dir=\"ltr\">(L8, Prototyping)</bdi>.",
     "الـ Prototypes هي الطريقة اللي بتاخد بيها feedback من الـ users، مش بديل عنه؛ الـ tactical research:<span class=\"ltr\">\"requires user feedback through use of prototype\"</span>ده في <bdi dir=\"ltr\">(L2, Types of user research; L8, Prototyping)</bdi>.",
     "المحاضرة بتوصف الـ design كـ iterative process فيه brainstorming وإنك تجمع أفكار وتسيب أفكار وتراجعها وتحسّنها، فالـ prototype عشان تعمل iteration، مش عشان تقفل الـ design مرة واحدة (L8, Prototyping)."
    ],
    [
     "ده عكس النصيحة: إنك تتحبس في الـ interface الحالي غلطة شائعة جداً، فالمفروض تبعد نفسك عن الحلول الموجودة (L8, Design alternatives).",
     "صح. نصيحة المحاضرة هي:<span class=\"ltr\">\"try to <b>distance yourself from the existing solutions</b>, at least initially during the brainstorming sessions\"</span>ده في <bdi dir=\"ltr\">(L8, Design alternatives)</bdi>.",
     "إنك تثبت على فكرة design واحدة بدري أوي دي تاني أكبر غلطة عند Joyner؛ الـ brainstorming هدفه إنه يطلّع أفكار كتير <bdi dir=\"ltr\">(L8, Biggest mistakes; L9, Brainstorming)</bdi>.",
     "الـ design process معتمد على الـ feedback: الـ prototypes موجودة عشان تاخد feedback وتعمل iteration، وفي الـ team sessions الناس بتشارك أفكار وتزوّد عليها <bdi dir=\"ltr\">(L8, Prototyping; L9, Brainstorming)</bdi>. مفيش حاجة بتقول ابعد عن الـ feedback."
    ],
    [
     "صح. حسب Joyner، <b>أكبر غلطة</b> إنك تنط على طول لتصميم interface من غير ما تفهم الـ users أو تفهم الـ task (L8, Biggest mistakes a designer can make).",
     "دي بالظبط أكبر غلطة عند Joyner. إنك تثبت على فكرة design واحدة بدري أوي دي <b>تاني</b> أكبر غلطة عنده، مش الأكبر (L8, Biggest mistakes a designer can make)."
    ],
    [
     "الـ Joyner بيسمي ده <b>تاني أكبر غلطة</b>: إنك تثبت على فكرة design واحدة أو نوع واحد من أفكار الـ design بدري أوي <bdi dir=\"ltr\">(L8, Biggest mistakes a designer can make)</bdi>.",
     "صح. إنك تثبت على فكرة design واحدة بدري أوي دي <b>تاني أكبر غلطة</b> عند Joyner. بدل كده، استكشف مجموعة أوسع من الـ design alternatives، على قد ما تقدر <bdi dir=\"ltr\">(L8, Biggest mistakes; Design alternatives)</bdi>."
    ],
    [
     "صح. المحاضرة بتقول: عشان توصل لـ design كويس، <b>استكشف مجموعة أوسع من الـ design alternatives الممكنة</b> (L8, Design alternatives).",
     "الـ slide بتقول العكس: عشان توصل لـ design كويس لازم تستكشف مجموعة أوسع من الـ design alternatives الممكنة، على قد ما تقدر (L8, Design alternatives)."
    ],
    [
     "صح. الـ slide بتعتبر إنك تركّز جامد على alternative واحد من الأول خالص <b>غلطة كبيرة</b>، وبتقول إنها منتشرة جداً لما تحسّن system موجود، لأنك بتبقى محبوس في الـ interface الحالي بتاعه (L8, Design alternatives).",
     "المحاضرة بتسمي التركيز الجامد على alternative واحد من الأول غلطة كبيرة، وبتقول إن الغلطة دي <b>منتشرة جداً</b> لما تحسّن system موجود (L8, Design alternatives)."
    ],
    [
     "صح. نصيحة المحاضرة إنك:<span class=\"ltr\">\"try to <b>distance yourself from the existing solutions</b>, at least initially during the brainstorming sessions\"</span>عشان متبقاش محبوس في الـ interface الحالي <bdi dir=\"ltr\">(L8, Design alternatives)</bdi>.",
     "الـ slide بتقول ده كنصيحة: ابعد نفسك عن الحلول الموجودة، على الأقل أثناء الـ brainstorming، لأن إنك تبقى محبوس في الـ interface الحالي غلطة منتشرة جداً (L8, Design alternatives)."
    ],
    [
     "الـ slide بتقول العكس: النجاح في إن يبقى عندك كذا alternative <b>مهم في المراحل الأولى</b> من الـ design (L8, Design alternatives).",
     "صح. المحاضرة بتقول إن النجاح في إن يبقى عندك كذا alternative <b>مهم في المراحل الأولى</b> من الـ design، ولازم يبقى عندك على قد ما تقدر منهم (L8, Design alternatives)."
    ],
    [
     "صح. ممكن تختار alternative واحد وتعمله finalize، بس المحاضرة بتقول إن <b>الأشهر</b> إن الـ final design يبقى combination من الـ alternatives اللي استكشفتها قبل كده (L8, Design alternatives).",
     "الـ slide بتقول إن اختيار alternative واحد ممكن، بس الأشهر إن الـ final design يبقى <b>combination</b> من الـ alternatives اللي اتستكشفت قبل كده (L8, Design alternatives)."
    ],
    [
     "مثال المحاضرة عكس كده: اتعمل <b>أكتر من 100 prototype</b> لأول mouse من Microsoft (L8, Example).",
     "صح. أول mouse من Microsoft كان ليه <b>أكتر من 100 prototype</b>، وده مثال المحاضرة على إنك تستكشف alternatives على قد ما تقدر (L8, Example)."
    ],
    [
     "المحاضرة بتقول إن أغلب الناس فاكرين الـ prototype نسخة سريعة أو صغيرة من الحاجة الحقيقية، بس <b>ده مش فهم مفيد</b>. بالنسبة للـ designers، هو إنك تعمل بسرعة approximation للـ design عشان تاخد feedback بسرعة (L8, Prototyping).",
     "صح. الـ slide بتقول إن النظرة دي:<span class=\"ltr\">\"quick / small version of the real thing\"</span><b>مش فهم مفيد</b>. بالنسبة للـ designers، الـ prototyping هو:<span class=\"ltr\">\"rapidly creating an approximation of a design so that you can quickly get feedback\"</span>ده في <bdi dir=\"ltr\">(L8, Prototyping)</bdi>."
    ],
    [
     "صح. بيقول Klemmer:<span class=\"ltr\">\"prototype is not about the artifact, it's about <b>feedback and iteration</b>\"</span>يعني الـ prototype الكويس هو اللي بيخليك تاخد feedback مفيد وتعمل iteration على الـ design بتاعك (L8, Prototyping).",
     "المحاضرة بتقول إن قيمة الـ prototype هي بالظبط الـ feedback والـ iteration (Klemmer)، وبتعرّف الـ prototyping بإنه إنك تاخد feedback بسرعة (L8, Prototyping)."
    ],
    [
     "الـ slide بتقول إن الـ prototype الكويس هو اللي بيخليك تاخد feedback مفيد وتعمل iteration، وبتكمّل:<span class=\"ltr\"><b>\"not a one that resembles your final product\"</b></span>ده في <bdi dir=\"ltr\">(L8, Prototyping)</bdi>.",
     "صح. الـ prototype الكويس هو اللي بيخليك تاخد feedback مفيد وتعمل iteration على الـ design بتاعك، <b>مش اللي شبه الـ final product</b> (L8, Prototyping)."
    ],
    [
     "صح. الـ prototype الكويس بيخليك تاخد <b>feedback مفيد</b>، والـ slide بتعتبر الـ useful feedback هو نفسه الـ <b>constructive feedback</b> (L8, Prototyping).",
     "المحاضرة بتقول إن هدف الـ prototype إنك تاخد feedback مفيد و constructive؛ والـ prototypes اللي مبتديش أي معرفة جديدة بتضيّع الـ design process (L8, Prototyping)."
    ],
    [
     "صح. بيقول Klemmer:<span class=\"ltr\"><b>\"prototypes are questions, ask a lot of them\"</b></span>ده في <bdi dir=\"ltr\">(L8, Prototyping)</bdi>.",
     "دي نصيحة Klemmer نفسه: الـ prototypes أسئلة، ولازم تسأل كتير منها (L8, Prototyping)."
    ]
   ],
   "extra": [
    [
     "الـ Joyner عايز alternatives أكتر ما تقدر؛ الفريق عمل قليل أوي.",
     "إنك تبعد نفسك دي النصيحة، مش الغلطة.",
     "صح. الـ 3 variations من نفس الـ layout دول نوع واحد من الأفكار، واتختار بدري أوي.",
     "السيناريو بيقول إنهم عملوا user research الأول؛ ودي أكبر غلطة، مش دي."
    ],
    [
     "إنك تبقى محبوس في الـ interface الحالي هو بالظبط الغلطة.",
     "الـ Design alternatives مرحلة لوحدها ومينفعش تتخطاها.",
     "ده بيثبّت الـ design الموجود أكتر كمان.",
     "صح. دي نصيحة المحاضرة لما تحسّن system موجود."
    ],
    [
     "التثبيت على فكرة واحدة بدري أوي دي تاني أكبر غلطة عند Joyner. الأكبر هي إنك تنط على الـ design من غير ما تفهم الـ users أو الـ task (L8, Biggest mistakes).",
     "صح. أكبر غلطة إنك تنط للـ design من غير ما تفهم الـ users أو الـ task؛ وإنك تثبت على فكرة واحدة بدري هي <b>تاني</b> أكبر غلطة."
    ],
    [
     "صح. الـ design النهائي غالباً بيبقى combination من alternatives قديمة.",
     "إنك تثبت على أول فكرة دي غلطة.",
     "المحاضرة مش بتختار الـ designs على حسب عدد الـ features.",
     "الـ Design iterative ومبني على الـ feedback."
    ],
    [
     "المحاضرة بتقول إن الفهم المنتشر ده مش مفيد.",
     "صح. ده التعريف بالنسبة للـ designers.",
     "الـ prototype نسخة تقريبية عشان الـ feedback، مش المنتج النهائي.",
     "الـ Klemmer بيقول الـ prototype مش عن الـ artifact."
    ],
    [
     "الـ Polish ده عن الـ artifact، واللي Klemmer بيقول إنه مش المقصود.",
     "الجملة ملهاش علاقة بالـ code.",
     "صح. الجملة:<span class=\"ltr\">\"A prototype is not about the artifact, it's about feedback and iteration.\"</span>",
     "الـ prototype الكويس مش لازم يشبه المنتج النهائي."
    ],
    [
     "صح. المحاضرة بتقول كده، وعشان كده Klemmer بيقول \"prototypes are questions, ask a lot of them.\"",
     "المحاضرة بتقول إن الـ prototypes دي بتضيّع الـ design process."
    ],
    [
     "الـ prototype الكويس مش لازم يشبه المنتج النهائي.",
     "الـ prototype مش عن الـ artifact.",
     "المفروض تستكشف alternatives أكتر ما تقدر.",
     "صح. الـ Prototypes اللي مبتدّيش معرفة جديدة بتضيّع الـ process، وزي ما اتقال:<span class=\"ltr\">\"prototypes are questions, ask a lot of them.\"</span>"
    ],
    [
     "صح. الـ Joyner بيقول الـ process ده محتاج كذا فكرة تبدأ بيهم.",
     "إنك تثبت على فكرة واحدة بدري دي غلطة كبيرة.",
     "الـ Prototypes معمولة عشان feedback سريع، مش code خلصان.",
     "مفيش حاجة في المحاضرة دي بتشترط hi-fi الأول؛ الأفكار بتيجي الأول."
    ],
    [
     "صح. المحاضرة بتقول إن الـ design alternatives مرحلة لوحدها في الـ cycle بتاع Joyner.",
     "هي مرحلة لوحدها في الترتيب ده:<span class=\"ltr\">Need finding → Design alternatives → Prototyping → Evaluation</span>"
    ]
   ]
  },
  "9": {
   "notes": [
    {
     "h": "الـ Prototypes والـ fidelity",
     "pts": [
      "الـ Prototypes بتتواصل بيها مع الـ stakeholders. وليها 4 جماهير: <b>الزملاء (colleagues)، الـ clients، الـ users، وإنت نفسك</b>.",
      "الـ <b>Fidelity</b>: الـ design قريب قد إيه من الـ look and feel بتاع المنتج النهائي. فيه prototypes <b>low-fidelity (lo-fi)</b> و<b>high-fidelity (hi-fi)</b>.",
      "ابدأ بالـ lo-fi، وانقل للـ hi-fi وإنت ماشي في الـ design."
     ]
    },
    {
     "h": "قوة الـ low-fidelity prototypes",
     "pts": [
      "<b>أسرع وأسهل وأرخص</b> في إنك تعملها.",
      "الـ Hi-fi مش ممكن في الأول لأن تفاصيل كتير لسه متقررتش.",
      "<b>الناس بتبقى مستعدة تتكلم أكتر بكتير</b> لما تديهم sketch من لما تديهم حاجة شكلها خلصان.",
      "بيقول Konstan: الـ prototype اللي باين إنه معمول بمجهود قليل (زي مرسوم بالإيد) بياخد <b>constructive feedback</b> أكتر.",
      "التفاصيل الكتير أوي بتخلي الناس تدّي feedback في <b>مستوى أقل (lower level)</b> من المطلوب.",
      "ونصيحة Google: اعرض <b>أفكار high-level</b> في الأول؛ وركّز على التفاصيل والشاشات بعدين."
     ],
     "figH": {
      "hc-fidelity": "نفس الشاشة بـ low fidelity و high fidelity، وكل واحدة بتفيدك في إيه"
     }
    },
    {
     "h": "أنشطة الـ design والـ brainstorming",
     "pts": [
      "كل design activity يا إما بتساعد الـ <b>designer يفكر ويتخيل</b>، يا إما بتساعد <b>أعضاء الفريق والـ stakeholders يتخيلوا ويتواصلوا</b>، يا إما الاتنين.",
      "الـ Brainstorming هدفه يطلّع أفكار كتير. وبيقول Joyner: <b>ابدأ بـ brainstorming فردي</b>، لأن الـ groups بتتجمع على أفكار بدري أوي.",
      "نصايح:<br>• اكتب أفكار أكتر ما تقدر<br>• كل فكرة كلمتين أو جملة<br>• <b>خلي هدفك 20</b><br>• <b>متقيّمش ومتستبعدش</b> أي فكرة<br>• خد breaks أو اعمل كذا session<br>• والـ team sessions للمشاركة وإضافة أفكار، مش للتضييق."
     ],
     "figH": {
      "hc-brainstorm": "اعمل brainstorming بالقواعد: لوحدك الأول، وهدفك 20 فكرة، ومتحكمش على أي فكرة"
     }
    },
    {
     "h": "ليه ندرس design؟ والـ design-development process",
     "pts": [
      "• فيه طلبة هيلمعوا كـ designers.<br>• والـ developers كتير بيعملوا design لما ميكونش فيه designers.<br>• والـ developers بيشتغلوا أحسن مع الـ designers لما يفهموا الـ process.",
      "الـ <b>Handoff process</b>: الـ design يخلص، وبعدين يتسلّم للـ development (ورا بعض - sequential).",
      "الـ <b>Handshake process</b>: الـ design والـ development ماشيين <b>بالتوازي (in parallel)</b> مع sync points كتير."
     ],
     "figH": {
      "hc-handoff": "الـ handoff قصاد الـ handshake: الـ design والـ development ورا بعض ولا بالتوازي"
     }
    },
    {
     "h": "الـ Wireframes",
     "pts": [
      "<b>رسم تخطيطي (schematic) للهيكل الأساسي للشاشة</b>. معمول من خطوط وأشكال بسيطة (مستطيلات، دواير) مع شوية text، والخطوط شكلها زي السلوك (wires).",
      "<b>مفيهوش ألوان ولا font styles</b> عن قصد، عشان نركز على الـ structure. يعني الـ Wireframe هو <b>هيكل (skeleton) فيه placeholders</b>.",
      "شركة Google بتسميه \"key part of the design process\" يعني جزء أساسي من الـ design process.",
      "الـ Wireframes مش فن. هي بتنظم المعلومات وتوصّلها بوضوح.",
      "الأهداف:<br>(1) تقرر الـ structure الأساسي للصفحة قبل الألوان والصور<br>(2) تخلي الفريق متفق من بدري، فتوفر وقت وموارد<br>(3) توجّه الـ feedback للمستوى الصح (الـ structure والـ function، مش الألوان والـ typography)<br>(4) تمسك العناصر المنسية أو المش منظمة من بدري.",
      "إمتى: <b>بعد الـ foundational user research</b>، أول ما يبقى فيه <b>site map</b> مبدئي (هرم المحتوى - content hierarchy)."
     ]
    },
    {
     "h": "الـ Wireframing standards والـ process",
     "pts": [
      "الـ Standards:<br>• الـ text كخطوط أفقية أو placeholder text<br>• الصور كمستطيلات أو دواير فيها <b>X</b><br>• الـ calls to action كمستطيلات أو دواير<br>• و<b>annotation</b> مظبوط.",
      "الـ Process:<br>• ابدأ بـ <b>ورقة وقلم</b>. الهدف الأول إنك <b>توصل</b> لـ design، مش إنك تعرض واحد.<br>• ارسم <b>5 versions على الأقل</b> لكل شاشة.<br>• اعمل iteration بالـ feedback.<br>• والهدف التاني إنك تنقل الفكرة من دماغك للورقة بسرعة، فتجاهل الخطوط المستقيمة والمسافات والـ alignment في المرحلة دي.",
      "بعدين استخدم tools زي <b>Figma و Adobe XD و Sketch و Balsamiq و Pencil</b>.",
      "مثال في المحاضرة: app لتمشية الكلاب (dog-walking app)."
     ],
     "figH": {
      "hc-wireframe": "بناء wireframe بالـ standards، وخطوات الـ wireframing"
     }
    },
    {
     "h": "إرشادات تصميم الـ Forms",
     "pts": [
      "الـ commands المهمة تبقى <b>buttons مش links</b>، لأن الـ buttons بتشد العين. بس <b>متعرضش</b> كل الـ commands كـ buttons.",
      "• الـ <b>Breadcrumbs</b> بتوري الـ users هم <b>فين</b>، لما يكون فيه اختيارات كتير.<br>• الـ <b>Progress bars</b> بتوري الـ users هم فين <b>وفاضل إيه</b>، لـ path واحد محدد مسبقاً.",
      "لما الـ form يتبعت بنجاح، بنأكد ده بـ <b>confirmation page</b>.",
      "<b>الـ Error messages تبقى جنب الـ field</b> اللي فيه الغلط. وتغيير لون الـ border بتاع الـ field (زي الأحمر) ده المفضّل.",
      "الـ Text boxes تدّي <b>مساحة كفاية</b> للإجابة.",
      "الـ Fields يبقى فيها <b>hints أو أمثلة أو الـ format المطلوب</b>.",
      "<b>شيل الـ actions المتكررة</b>: افتكر تفضيلات العملاء.",
      "اعمل <b>فرق واضح بين الـ primary والـ secondary calls-to-action</b> (زي \"Go Pro\" يبان أكتر من \"Free Trial\")."
     ],
     "figH": {
      "hc-where-am-i": "أنا فين؟ الـ breadcrumbs لما الاختيارات كتير، والـ progress bar لـ path واحد",
      "hc-form-fix": "لاقي مشاكل form مثال وصلّحها"
     }
    }
   ],
   "cards": [
    "الزملاء، الـ clients، الـ users، وإنت نفسك.",
    "الـ design قريب قد إيه من الـ look and feel بتاع المنتج النهائي.",
    "الناس بتبقى مستعدة تتكلم وتدّي constructive feedback على sketch أكتر من حاجة شكلها خلصان.",
    "الفردي الأول؛ الـ groups بتتجمع على أفكار بدري أوي.",
    "خلي هدفك 20 فكرة؛ ومتقيّمش أي واحدة.",
    "رسم تخطيطي للهيكل الأساسي للشاشة: خطوط، أشكال، شوية text، من غير ألوان ولا fonts. هيكل فيه placeholders.",
    "بعد الـ foundational research، أول ما يبقى فيه site map مبدئي.",
    "مستطيل أو دايرة فيها X.",
    "الـ tools المشهورة هي:<span class=\"ltr\">Figma, Adobe XD, Sketch, Balsamiq, Pencil</span>",
    "الـ Handoff يعني الـ design وبعدين الـ development (ورا بعض).<br>الـ Handshake يعني الاتنين بالتوازي مع syncs كتير.",
    "الـ Breadcrumbs: إنت فين. الـ Progress bar: إنت فين وفاضل إيه (path ثابت)."
   ],
   "qa": [
    "أسرع وأسهل وأرخص. الـ Hi-fi مستحيل في الأول لأن التفاصيل لسه متقررتش. الناس بتبقى مستعدة تتكلم عن sketch أكتر، والـ prototype المرسوم بالإيد بياخد constructive feedback أكتر (Konstan). التفاصيل الكتير بتنزّل الـ feedback لمستوى أقل من المطلوب. ونصيحة Google هي إنك تعرض أفكار high-level في الأول والتفاصيل بعدين.",
    "رسم تخطيطي للهيكل الأساسي للشاشة، معمول من خطوط وأشكال بسيطة مع شوية text، ومن غير ألوان ولا fonts عن قصد، عشان نركز على الـ structure (هيكل فيه placeholders). الأهداف: تقرر الـ structure قبل الـ visuals؛ تخلي الفريق متفق بدري وتوفر موارد؛ تاخد feedback في المستوى الصح؛ وتمسك العناصر المنسية أو المش منظمة بدري.",
    "الـ Handoff: الـ design بيخلص ويتسلّم للـ development، واحد ورا التاني. الـ Handshake: الـ design والـ development ماشيين بالتوازي مع sync points كتير.",
    "ابدأ فردي. اكتب أفكار أكتر ما تقدر، كل واحدة كلمتين أو جملة. خلي هدفك 20. متقيّمش ومتستبعدش أفكار. خد breaks أو اعمل كذا session. والـ team sessions للمشاركة وإضافة أفكار، مش لتضييق الاختيارات.",
    "الـ text كخطوط أفقية أو placeholder text؛ الصور كمستطيلات أو دواير فيها X؛ الـ calls to action كمستطيلات أو دواير؛ و text annotations مظبوطة.",
    "الـ Prototypes بتستخدم كطريقة <b>للتواصل مع الـ stakeholders</b>. وبتخدم 4 audiences مختلفين:<br>(1) الـ Colleagues<br>(2) الـ Clients<br>(3) الـ Users<br>(4) الـ Yourself.",
    "(1) ابدأ بـ <b>pen and paper</b>.<br>(2) أول هدف: <b>إنك توصل لـ design، مش إنك تعرض design</b>.<br>(3) لكل شاشة، ارسم wireframe versions بديلة (5 versions على الأقل).<br>(4) عدّي على كام iteration بـ feedback لو متاح.<br>(5) تاني هدف: الـ wireframe بينقل الفكرة من دماغك للورق بأسرع وأسهل طريقة، فمتركزش في المرحلة دي على تفاصيل بتبطّأ الـ process، زي الخطوط المستقيمة والـ spacing والـ alignment.<br>(6) استخدم الـ tools بعد الـ iterations الأولانية بتاعة الـ paper wireframes. والـ tools المشهورة هي:<span class=\"ltr\">Figma, Adobe XD, Sketch, Balsamiq, Pencil</span>"
   ],
   "quiz": [
    [
     "معكوس: الـ <b>LOW</b>-fidelity prototypes هي اللي أسرع وأسهل وأرخص.",
     "صح. الجملة مقلوبة: الـ low-fidelity prototypes هي اللي أسرع وأسهل وأرخص في عملها، وعشان كده بتبدأ lo-fi وتنقل لـ hi-fi بعدين (L9, Power of lo-fi)."
    ],
    [
     "العكس: الـ lo-fi prototypes أسرع وأسهل وأرخص، ودي بالظبط قوتها (L9, Power of lo-fi).",
     "الـ UI المفصّل والواقعي ده high fidelity، قريب جداً من الـ look and feel النهائي. الـ Lo-fi prototypes مجرد sketches تقريبية (L9, Prototypes and fidelity).",
     "صح. الـ Lo-fi prototypes سريعة ورخيصة، والناس بتتكلم براحتها أكتر عن sketch، فبتدّي feedback constructive تقدر تعمل عليه iterate بسرعة (L9, Power of lo-fi).",
     "الـ Lo-fi مش بديل للـ hi-fi: بتبدأ بالـ lo-fi وبتنقل للـ hi-fi وإنت ماشي في الـ design (L9, Prototypes and fidelity)."
    ],
    [
     "الـ Wireframes مفيهاش ألوان ولا font styles عن قصد. عرض الـ visual design النهائي ده شغل الـ hi-fi prototypes، مش الـ wireframes (L9, Wireframes).",
     "الـ Wireframes ملهاش علاقة بالـ backend code؛ هي schematic للـ outline بتاع الشاشة، بتستخدم عشان تحدد structure الصفحة (L9, Wireframes).",
     "صح. الـ wireframe هو schematic للـ outline الأساسي للشاشة، skeleton فيه placeholders، من غير ألوان ولا fonts عشان يركز على الـ structure (L9, Wireframes).",
     "الـ Wireframes بتترسم مش بتتكتب code: ورقة وقلم الأول، وبعدين tools زي Figma أو Balsamiq. بتحدد الـ structure قبل أي visual design أو code (L9, Wireframes)."
    ],
    [
     "الـ Visual Studio والـ Eclipse دول IDEs لكتابة الـ code. أدوات الـ wireframing في المحاضرة هي Figma وAdobe XD وSketch وBalsamiq وPencil (L9, Wireframing process).",
     "الـ Word والـ Excel أدوات office، ومش في لستة المحاضرة. أدوات الـ wireframing هي Figma وAdobe XD وSketch وBalsamiq وPencil (L9, Wireframing process).",
     "صح. التلاتة موجودين في list المحاضرة (مع Adobe XD و Pencil).",
     "الـ Final Cut Pro والـ Premiere برامج مونتاج فيديو. أدوات الـ wireframing المذكورة هي Figma وAdobe XD وSketch وBalsamiq وPencil (L9, Wireframing process)."
    ],
    [
     "بدري أوي: الـ wireframes بتتعمل بعد الـ foundational user research، لما يبقى عندك initial site map (L9, Wireframes).",
     "صح. الـ Wireframes بتيجي بعد الـ foundational user research، أول ما يبقى فيه initial site map (content hierarchy) ترتّبه (L9, Wireframes).",
     "الـ Wireframes دي skeletons من نوع lo-fi، والمحاضرة بتقول ابدأ lo-fi وانقل لـ hi-fi، فهي بتيجي قبل الـ hi-fi prototypes (L9, Prototypes and fidelity).",
     "الـ Wireframes بتيجي بدري: هدفها إنها تثبّت الـ structure وتلقط العناصر المنسية قبل الألوان والصور، بعد الـ foundational research (L9, Wireframes)."
    ],
    [
     "إنك تعرض الـ text كخطوط أفقية أو placeholder text ده واحد من الـ wireframing standards، فهو مش الإجابة (L9, Wireframing standards).",
     "رسم الصور كمستطيلات أو دواير فيها X ده standard مذكور في الـ wireframing، فهو مش الإجابة (L9, Wireframing standards).",
     "صح. الـ Wireframes بتتجنب الألوان والـ font styles عن قصد.",
     "رسم الـ Calls to action كمستطيلات أو دواير ده standard مذكور. الغريب هنا هو الألوان والـ typography المفصّلة (L9, Wireframing standards)."
    ],
    [
     "الـ Groups بتتجمع على أفكار بدري أوي، ودي المشكلة.",
     "صح. كل عضو بيعمل مجموعة أفكاره الأول.",
     "نصايح الـ Brainstorming بتقول متقيّمش ومتستبعدش أي فكرة؛ الهدف إنك تطلع أكبر عدد أفكار، حوالي 20 (L9, Brainstorming).",
     "إنك تبدأ بـ final design بيلغي فكرة الـ brainstorming أصلاً، اللي هدفها توليد أفكار كتير، وبتبدأ بشكل فردي (L9, Brainstorming)."
    ],
    [
     "الـ guideline إنها تظهر جنب الـ field.",
     "صح. الـ Error messages بتتحط جنب الـ field اللي فيه الغلط، عشان الـ user يشوف بالظبط إيه اللي يصلّحه؛ وتغيير لون الـ border بتاع الـ field (أحمر مثلاً) هو المفضّل (L9, Form design).",
     "آخر الصفحة بعيد عن الـ field اللي سبب الغلط. الـ guideline بتحط الرسالة جنب الـ field ده (L9, Form design).",
     "الـ page title مش مكان أخطاء الـ form؛ الـ user هيضطر يدوّر على الـ field. الأخطاء مكانها جنب الـ input الغلط (L9, Form design)."
    ],
    [
     "الـ Breadcrumbs بتوري إنت فين بس، لما يكون فيه اختيارات كتير.",
     "صح. الـ progress bar بيوري الـ users هما فين وفاضل إيه، على path محدد ووحيد؛ والـ breadcrumbs بتوري هما فين بس (L9, Form design).",
     "الـ Tabs بتنقلك بين sections بس مش بتوري الخطوات الفاضلة على path ثابت؛ ده شغل الـ progress bar (L9, Form design).",
     "الـ Links للتنقل، مش لعرض إنت فين. والـ guideline كمان بتقول إن الـ commands المهمة لازم تبقى buttons مش links (L9, Form design)."
    ],
    [
     "صح. الـ Prototypes بتتواصل بيها مع الـ stakeholders، والمحاضرة بتسمّي أربع audiences، وهما الـ colleagues والـ clients والـ users وإنت نفسك (L9, Prototypes and fidelity).",
     "ضيق أوي: الـ users جمهور واحد بس، لكن الـ prototypes بتخدم كمان الـ colleagues والـ clients وإنت نفسك (L9, Prototypes and fidelity).",
     "الـ Managers مش في اللستة. الأربع audiences هما colleagues وclients وusers وإنت نفسك (L9, Prototypes and fidelity).",
     "الـ Competitors مش stakeholders بتعملهم prototype. الـ audiences هما colleagues وclients وusers وإنت نفسك (L9, Prototypes and fidelity)."
    ],
    [
     "الـ Wireframes مش فن: هي من غير ألوان ولا font styles عن قصد عشان التركيز يفضل على الـ structure (L9, Wireframes).",
     "صح. المحاضرة بتقول:<span class=\"ltr\">\"A good wireframe is not about artistic drawing, it is all about <b>organizing and communicating information clearly</b> to colleagues\"</span>ده في <bdi dir=\"ltr\">(L9, Wireframes are not art)</bdi>.",
     "الـ wireframe بيحدد الـ structure الأساسي للصفحة <b>قبل</b> ما الحاجات الـ visual زي الألوان تتضاف، وهو من غير ألوان عن قصد (L9, Wireframes).",
     "الـ Wireframes بتوجّه الـ stakeholders والـ users إنهم يدّوا feedback على المستوى الصح، فهي بتجيب feedback مش بتحل محله (L9, Wireframes are not art)."
    ],
    [
     "الـ Tools زي Figma و Adobe XD و Sketch و Balsamiq و Pencil بييجوا بعدين:<span class=\"ltr\">\"make use of tools after initial iterations of paper wireframes\"</span>ده في <bdi dir=\"ltr\">(L9, Wireframing process)</bdi>.",
     "صح. الـ process بيبدأ \"with <b>pen and paper</b>\"، وإنت بترسم نسخ بديلة (alternative versions) لكل شاشة (5 على الأقل) (L9, Wireframing process).",
     "أول هدف هو \"reaching a design, not showing a design\"؛ إنت بتعمل iteration على كذا نسخة، فمفيش حاجة final في الأول (L9, Wireframing process).",
     "الـ Feedback بييجي بعد ما يبقى عندك sketches: إنت <bdi dir=\"ltr\">\"go through some iterations with feedback if available\"</bdi> <bdi dir=\"ltr\">(L9, Wireframing process)</bdi>. الـ Testing مش أول خطوة في الـ wireframing."
    ],
    [
     "الـ Word ده word processor ومش موجود في لستة أدوات الـ wireframing اللي في المحاضرة، وهي:<span class=\"ltr\">Figma, Adobe XD, Sketch, Balsamiq, Pencil</span>ده في <bdi dir=\"ltr\">(L9, Wireframing process)</bdi>.",
     "الـ Photoshop مش في لستة المحاضرة؛ أداة Adobe المذكورة للـ wireframing هي <b>Adobe XD</b> (L9, Wireframing process).",
     "صح. الـ <b>Figma</b> أول واحدة في لستة المحاضرة لأدوات الـ wireframing الشائعة، وهي:<span class=\"ltr\">Figma, Adobe XD, Sketch, Balsamiq, Pencil</span>ده في <bdi dir=\"ltr\">(L9, Wireframing process)</bdi>.",
     "الـ PowerPoint ده برنامج presentations ومش من أدوات الـ wireframing اللي المحاضرة بتذكرها (L9, Wireframing process)."
    ],
    [
     "صح. الـ guidelines بتاعة الـ forms والـ navigation كلها بتدي الـ users feedback واضح على اللي عملوه: الـ form لما يتبعت بنجاح بيتأكد بـ <b>confirmation page</b>، ورسايل الـ error بتظهر جنب الـ field اللي حصل فيه الغلط، وأي حاجة بتتداس عليها بيبان عليها تغيير واضح لما تعدي عليها بالماوس (hover) <bdi dir=\"ltr\">(L9, Form design guidelines; L10, Navigation)</bdi>.",
     "الـ guidelines بتقول العكس: أكّد الـ submission الناجح بـ confirmation page، واعرض الـ errors جنب الـ field، وخلي فيه تغيير واضح على الـ hover، عشان الـ users يشوفوا نتيجة اللي عملوه على طول <bdi dir=\"ltr\">(L9, Form design guidelines; L10, Navigation)</bdi>."
    ],
    [
     "المحاضرة بتقول إن <b>الـ wireframes مش فن</b>: الـ wireframe الكويس مش عن الرسم الفني، هو عن تنظيم المعلومات وتوصيلها بوضوح. ومقصود إن مفيهوش ألوان ولا font styles، عشان التركيز يبقى على الـ structure (L9, Wireframes are not art).",
     "صح. الـ wireframe الكويس <b>مش عن الرسم الفني</b>؛ هو كله عن تنظيم المعلومات وتوصيلها بوضوح للزملاء، ومقصود إنه يسيب الألوان والـ font styles عشان يركّز على الـ structure <bdi dir=\"ltr\">(L9, Wireframes; Wireframes are not art)</bdi>."
    ],
    [
     "صح. في مرحلة الـ pen-and-paper، أول هدف هو <b>إنك توصل لـ design، مش إنك تعرض design</b>، والهدف التاني إنك تنقل الفكرة من دماغك للورق بأسرع ما يمكن، فمفيش تركيز على تفاصيل زي الخطوط المستقيمة والـ spacing والـ alignment (L9, Wireframing process).",
     "الـ slide بتقول ده بالظبط لمرحلة الـ pen-and-paper: توصل لـ design (مش تعرضه)، وتحط الفكرة على الورق بسرعة، ومتركزش على الخطوط المستقيمة والـ spacing والـ alignment في المرحلة دي (L9, Wireframing process)."
    ],
    [
     "صح. اتنين من أغراض الـ wireframe المذكورة هما إنه يوجّه الـ feedback للمستوى الصح (<b>الـ structure والـ function</b>، مش الألوان والـ typography) و<b>إنه يمسك المشاكل بدري</b> اللي جاية من element متنسي أو مش متنظم (L9, Wireframes are not art).",
     "الـ slide بتذكر النقطتين كأغراض للـ wireframe، وهما الـ feedback عن الـ structure والـ function، وإنه يمسك بدري المشاكل اللي سببها elements متنسية أو مش متنظمة (L9, Wireframes are not art)."
    ],
    [
     "المحاضرة بتقول ارسم <b>5 versions على الأقل</b> لكل شاشة على الورق وعدّي على كام iteration قبل ما تنقل لـ tools زي Figma أو Balsamiq (L9, Wireframing process).",
     "صح. لكل شاشة بترسم wireframe versions بديلة، <b>5 على الأقل</b>، وبتعدّي على iterations؛ والـ tools بتستخدمها بس بعد الـ iterations الأولانية بتاعة الـ paper wireframes (L9, Wireframing process)."
    ],
    [
     "صح. واحد من الـ wireframing industry standards هو الـ <b>proper annotation</b> بالكلام عشان الـ wireframe يبقى واضح، والـ wireframes أصلاً عن توصيل المعلومات بوضوح للزملاء والـ stakeholders (L9, Wireframing industry standards).",
     "الـ Proper annotation متذكور كـ wireframing industry standard، وبيستخدم عشان الـ wireframe يبقى واضح للناس التانية (L9, Wireframing industry standards)."
    ]
   ],
   "extra": [
    [
     "الـ Fidelity عن الـ look and feel، مش عدد الشاشات.",
     "صح. ده تعريف المحاضرة للـ fidelity.",
     "الـ Lo-fi أسرع، بس السرعة مش هي التعريف.",
     "الـ Fidelity ملهاش علاقة بعدد اللي اختبروا."
    ],
    [
     "كلام Konstan في صالح الـ prototypes اللي باينة بمجهود قليل.",
     "الـ Users واحد من الـ 4 جماهير بتوع الـ prototypes.",
     "صح. ده كلام Konstan في المحاضرة.",
     "التفاصيل الكتير بتخلي الناس تدّي feedback في مستوى <b>أقل</b> من المطلوب."
    ],
    [
     "صح. بيسيبوا الألوان والـ font styles عشان يركزوا على الـ structure (هيكل فيه placeholders).",
     "المحاضرة بتقول الـ wireframes مفيهاش ألوان ولا font styles عن قصد."
    ],
    [
     "الـ Handoff ورا بعض: الـ design يخلص، وبعدين يروح للـ development.",
     "الـ Brainstorming بيطلّع أفكار؛ مش design-development process.",
     "الـ Wireframing نشاط design، مش طريقة لتنظيم الـ design والـ development.",
     "صح. في الـ handshake process، الـ design والـ development ماشيين بالتوازي مع sync points كتير."
    ],
    [
     "صح. نصايح الـ brainstorming بتقول هدفك يبقى 20 فكرة، كل واحدة كام كلمة أو جملة، من غير ما تقيّم أو تستبعد أي واحدة (L9, Brainstorming).",
     "الـ 5 دي أقل عدد sketch versions لكل شاشة في الـ wireframing.",
     "الـ 3 دي عدد الألوان في palette بسيطة (المحاضرة الجاية)، مش أفكار.",
     "أكتر من 100 ده عدد الـ prototypes لأول ماوس من Microsoft."
    ],
    [
     "الـ guideline ليها حدود: الـ commands المهمة لازم تبقى buttons مش links، بس متعرضش كل الـ commands كـ buttons (L9, Form design).",
     "صح. الـ commands المهمة تبقى buttons مش links، بس <b>متعرضش</b> كل الـ commands كـ buttons."
    ],
    [
     "الـ version الواحدة معناها إنك ثبتّ على فكرة واحدة.",
     "صح. الـ process بيقول ارسم 5 versions على الأقل لكل شاشة.",
     "الـ 20 ده عدد الأفكار في الـ brainstorming.",
     "الـ 3 قليلين: الـ wireframing process بيقول ارسم 5 versions على الأقل لكل شاشة بالورقة والقلم (L9, Wireframing process)."
    ],
    [
     "مفيش error هنا، فـ guideline الـ error-message مش منطبقة. العيب إن اتنين calls-to-action شكلهم واحد بالظبط (L9, Form design).",
     "الـ Confirmation pages بتيجي بعد submission ناجح، وهنا مفيش حاجة اتبعتت. الزراير المتطابقة بتكسر rule الـ primary vs secondary CTA (L9, Form design).",
     "صح. مثال المحاضرة إن \"Go Pro\" يبان أكتر من \"Free Trial\".",
     "إزالة الـ repetitive actions معناها إنك تفتكر الـ preferences، وهنا مفيش حاجة بتتكرر. الزراير المتطابقة بتكسر rule الـ primary vs secondary CTA (L9, Form design)."
    ],
    [
     "الـ Progress bars لـ path واحد محدد، وبتوري فاضل إيه.",
     "الـ confirmation page بتأكد إن الـ form اتبعت بنجاح.",
     "الـ Hints بتساعد في ملو الـ fields؛ مش بتوري المكان.",
     "صح. الـ Breadcrumbs بتوري الـ users هم فين لما يكون فيه اختيارات كتير."
    ],
    [
     "في المرحلة دي الهدف إنك تنقل الفكرة من دماغك للورق بسرعة، فالمحاضرة بتقول تجاهل الخطوط المستقيمة والـ spacing والـ alignment (L9, Wireframing process).",
     "صح. الهدف إنك تنقل الفكرة من دماغك للورقة بسرعة، فتجاهل الخطوط المستقيمة والمسافات والـ alignment."
    ]
   ]
  },
  "10": {
   "notes": [
    {
     "h": "الـ Forms (تكملة)",
     "pts": [
      "<b>التزم بـ color palette بسيطة من 3 ألوان.</b> أكتر من 3 primary colors صعب وبيلخبط الـ users.",
      "<b>الـ Alert messages تبقى consistent</b> في الموقع كله. متغيرش اللون ولا الـ style ولا المكان.",
      "<b>الفرق بين Close و Cancel</b>: لو فيه button واحد بس يبقى <b>\"Close\"</b>. لو فيه اتنين (Action button وواحد للقفل) استخدم <b>\"Cancel\"</b> مش \"Close\". والـ Cancel غالباً بيبقى <b>على اليمين</b> و<b>مش لافت للنظر</b>.",
      "<b>الـ Error messages</b>:<br>• اكتب المشكلة في الـ <b>title</b><br>• اشرح باختصار <b>حصلت ليه</b> تحت الـ title<br>• ولو ينفع حط link عشان <b>يكمّل الـ task أو يرجع</b> للحالة اللي قبلها<br>• وادّي recommendations لـ <b>الخطوة الجاية</b>.",
      "<b>الـ System notice</b> فيه:<br>• زرار \"Action\"<br>• زرار \"Remind me later\"<br>• مربع \"Don't show again\".<br>ورسايل الـ notice متبقاش طويلة ولا عامة (generic)."
     ],
     "figH": {
      "hc-close-cancel": "تختار Close ولا Cancel؟ اختار اسم زرار القفل",
      "hc-messages": "أجزاء الـ error message والـ system notice الكويسين"
     }
    },
    {
     "h": "الـ Layout",
     "pts": [
      "أهم معلومات تبقى <b>above the fold</b> (الجزء اللي باين من غير scroll).",
      "<b>المعلومات المرتبطة ببعض تتجمع</b> بـ <b>frame</b> أو <b>separator</b>.",
      "<b>اللون بيجمّع وينظّم العناصر</b> (زي fields الـ HR والـ Technical والـ Payroll).",
      "<b>العناصر المرتبطة تبقى مترتبة منطقياً</b>، زي:<span class=\"ltr\">First/Middle/Last name; Start/End date; Origin/Destination</span>",
      "الـ <b>logo بتاعك في نفس المكان في كل صفحة</b> (من غير ما يتحرك).",
      "الـ <b>background مش معقد</b> ومش بيشتت عن المحتوى."
     ],
     "figH": {
      "hc-layout": "صلّح صفحة مثال بإرشادات الـ layout"
     }
    },
    {
     "h": "الـ Navigation",
     "pts": [
      "فيه <b>call-to-action واضح</b> بيقول للـ users يعملوا إيه بعد كده. الـ CTA ده button لافت للنظر للخطوة الجاية الأكتر انتشاراً.",
      "واضح <b>الـ users فين</b> في الموقع، مثلاً بالـ <b>breadcrumbs</b>.",
      "فيه <b>links واضحة للـ Home page والـ categories في كل صفحة</b>.",
      "<b>الـ Navigation tabs فوق</b> في الصفحة.",
      "فيه <b>تغيير واضح لما تعمل hover</b> على أي حاجة بتتداس.",
      "الـ <b>company logo بيودّي للـ homepage</b>.",
      "ارسم الـ <b>\"Red Routes\"</b>: سلسلة الصفحات أو الـ actions اللي العملاء بيستخدموها أكتر حاجة عشان يخلصوا الـ tasks."
     ],
     "figH": {
      "hc-navigation": "إرشادات الـ navigation على موقع مثال"
     }
    }
   ],
   "cards": [
    "التزم بـ color palette بسيطة من 3 ألوان.",
    "الـ label هو <bdi dir=\"ltr\">\"Close\"</bdi>.",
    "الـ label هو <bdi dir=\"ltr\">\"Cancel\"</bdi> (مش <bdi dir=\"ltr\">\"Close\"</bdi>)، ويكون على اليمين ومش لافت للنظر.",
    "المشكلة في الـ title؛ حصلت ليه؛ link يكمّل أو يرجع؛ recommendations للخطوة الجاية.",
    "الـ Action، و<bdi dir=\"ltr\">\"Remind me later\"</bdi>، و<bdi dir=\"ltr\">\"Don't show again\"</bdi>.",
    "الجزء من الصفحة اللي باين من غير scroll؛ حط فيه أهم المعلومات.",
    "بـ frame أو separator أو لون.",
    "سلسلة الصفحات أو الـ actions اللي العملاء بيستخدموها أكتر حاجة عشان يخلصوا الـ tasks.",
    "نفس المكان في كل صفحة، وبيودّي للـ homepage."
   ],
   "qa": [
    "اكتب المشكلة في الـ title؛ اشرح باختصار حصلت ليه؛ ولو ينفع حط link يكمّل الـ task أو يرجع للحالة اللي قبلها؛ وادّي recommendations للخطوة الجاية.",
    "أهم المعلومات above the fold؛ جمّع المعلومات المرتبطة (frame أو separator)؛ استخدم اللون للتجميع؛ رتّب العناصر المرتبطة منطقياً؛ خلي الـ logo في نفس المكان في كل صفحة؛ وخلي الـ background بسيط.",
    "الـ CTA واضح للي يتعمل بعد كده؛ وضّح الـ users فين (breadcrumbs)؛ والـ links للـ Home والـ categories في كل صفحة؛ الـ tabs فوق؛ تغيير واضح في الـ hover على الحاجات اللي بتتداس؛ الـ logo بيودّي للـ homepage؛ وارسم الـ Red Routes.",
    "لو فيه button واحد بس بنستخدم <bdi dir=\"ltr\">\"Close\"</bdi>.<br>لو فيه اتنين buttons (action وواحد للقفل) بنستخدم <bdi dir=\"ltr\">\"Cancel\"</bdi>، وغالباً على اليمين ومش لافت للنظر."
   ],
   "quiz": [
    [
     "الـ Cancel بيتستخدم لما يكون فيه كمان action button.",
     "صح. لما الـ dialog يبقى فيه button واحد بس، لازم يقول \"Close\". الـ \"Cancel\" بيستخدم بس لما يبقى فيه اتنين buttons، واحد للـ action وواحد للقفل (L10, Close vs Cancel).",
     "الـ \"Exit\" مش label موجود في الـ guideline. الـ rule هي \"Close\" لو فيه dismiss button واحد، و\"Cancel\" جنب action button (L10, Close vs Cancel).",
     "الـ \"Abort\" مش label بتستخدمه الـ guideline؛ وكمان شكله حاد وtechnical. الـ dismiss button الوحيد لازم يقول \"Close\" (L10, Close vs Cancel)."
    ],
    [
     "صح. الـ form guideline بتقول التزم بـ <bdi dir=\"ltr\">3-color</bdi> palette بسيطة، لأن أكتر من 3 primary colors بيبقى صعب وبيلخبط الـ users (L10, Forms).",
     "الألوان الكتير بتكسر الـ guideline: أكتر من 3 primary colors صعب وبيلخبط الـ users، فخليك على <bdi dir=\"ltr\">3-color</bdi> palette بسيطة (L10, Forms).",
     "لون واحد مش هو الـ rule. الـ guideline هي <bdi dir=\"ltr\">3-color</bdi> palette بسيطة؛ الحد إنك متعديش 3 (L10, Forms).",
     "الـ 7 أكتر من ضعف الحد. أكتر من 3 primary colors بيلخبط الـ users، فالـ guideline بتقول <bdi dir=\"ltr\">3-color</bdi> palette بسيطة (L10, Forms)."
    ],
    [
     "ضيق أوي: \"above the fold\" هو كل اللي باين من غير scrolling، مش الـ header بس. المعلومات الأهم بتتحط هناك (L10, Layout).",
     "صح. حط أهم المعلومات هناك.",
     "العكس: الـ footer عادةً بيبقى below the fold، مش باين لحد ما تعمل scroll. الـ Above the fold هو الجزء اللي باين من غير scrolling (L10, Layout).",
     "مفيش حاجة متطبّقة: \"the fold\" هو الحافة اللي تحت لأول شاشة، واللي فوقها هو اللي الـ users بيشوفوه من غير scrolling (L10, Layout)."
    ],
    [
     "الـ Red Routes ملهاش علاقة بالـ errors. هي سلسلة الصفحات أو الـ actions اللي الـ customers بيستخدموها أكتر حاجة عشان يخلّصوا الـ tasks (L10, Navigation).",
     "صح. إنك تعمل map للـ \"Red Routes\" معناه تحدد سلسلة الصفحات أو الـ actions اللي الـ customers بيستخدموها أكتر حاجة عشان يخلّصوا الـ tasks، عشان الـ navigation يدعمها (L10, Navigation).",
     "كلمة \"Red\" ملهاش علاقة بلون الـ link: الـ Red Routes هي أشهر paths من الصفحات أو الـ actions اللي الـ customers بيستخدموها عشان يخلّصوا الـ tasks (L10, Navigation).",
     "الـ Red Routes هي الـ paths اللي الـ customers بيستخدموها أكتر، مش paths ممنوعين منها (L10, Navigation)."
    ],
    [
     "صح. واحدة من الـ navigation guidelines إن الـ company logo يبقى link للـ homepage (والـ layout rule بتخليه في نفس المكان في كل صفحة) (L10, Navigation).",
     "الـ Navigation tabs مكانها فوق في الصفحة، مش تحت (L10, Navigation).",
     "الـ guideline بتقول العكس: لازم يبقى فيه تغيير واضح في الـ hover على أي حاجة clickable، عشان الـ users يعرفوا إنها بتتداس (L10, Navigation).",
     "الـ links بتاعة الـ Home والـ categories مكانها في كل صفحة."
    ],
    [
     "صح. أول error-message guideline إنك تقول المشكلة في الـ title، وبعدين تقول باختصار حصلت ليه، وتحط link تكمّل بيه أو ترجع، وتقترح الخطوة الجاية (L10, Forms).",
     "الـ stack trace الطويل مش شرح مختصر. الـ guideline بتقول اكتب المشكلة في الـ title، وبعدين اشرح باختصار حصلت ليه (L10, Forms).",
     "الاعتذار مش من الـ error-message guidelines. أول خطوة إنك تقول المشكلة في الـ title (L10, Forms).",
     "قفل الـ app بيضيّع شغل الـ user. الـ guidelines عايزة link يكمّل الـ task أو يرجع للـ state اللي قبلها، مع اقتراح الخطوة الجاية (L10, Forms)."
    ],
    [
     "الـ guideline بتقول يمين ومش لافت للنظر.",
     "صح. الـ Cancel غالباً بيتحط على اليمين ومش ملفت للنظر، عشان الـ action button هو اللي ياخد انتباه الـ user (L10, Close vs Cancel).",
     "أعلى الصفحة مش مكان زراير الـ dialog. الـ Cancel غالباً بيتحط على اليمين ومش ملفت للنظر (L10, Close vs Cancel).",
     "الـ Cancel لازم يفضل باين، بس مش ملفت، وعادةً على اليمين؛ لو استخبى الـ users مش هيعرفوا يقفلوا (L10, Close vs Cancel)."
    ]
   ],
   "extra": [
    [
     "صح. لما يكون فيه اتنين buttons (action وواحد للقفل)، استخدم \"Cancel\" مش \"Close\".",
     "الـ <bdi dir=\"ltr\">\"Close\"</bdi> بتتستخدم بس لما يكون فيه button واحد.",
     "قاعدة المحاضرة إنها \"Cancel\" جنب الـ action button.",
     "الـ button ده تبع الـ system notice، مش confirmation dialog."
    ],
    [
     "ده جزء من أجزاء الـ system notice.",
     "صح. رسايل الـ notice متبقاش طويلة ولا generic.",
     "ده جزء من أجزاء الـ system notice.",
     "ده جزء من أجزاء الـ system notice."
    ],
    [
     "ده بيكسر الـ guideline بتاعة الـ consistency.",
     "صح. الـ Alert messages لازم تبقى consistent في الموقع كله؛ متغيرش اللون ولا الـ style ولا المكان."
    ],
    [
     "إنك تشرح باختصار الـ error حصل ليه، تحت الـ title، دي تاني error-message guideline، فهي مش الإجابة (L10, Forms).",
     "الـ link اللي يكمّل الـ task أو يرجع للـ state اللي قبلها ده guideline مذكورة، فهي مش الإجابة (L10, Forms).",
     "صح. الـ guidelines بتقول اكتب المشكلة في الـ title واشرح حصلت ليه.",
     "اقتراح الخطوة الجاية ده آخر error-message guideline، فهو مش الإجابة (L10, Forms)."
    ],
    [
     "المشكلة في ترتيب الـ fields، مش في إنها باينة ولا لأ.",
     "مفيش حاجة في السيناريو عن الألوان.",
     "مفيش حاجة في السيناريو عن الـ logo.",
     "صح. الأسامي لازم تترتب <bdi dir=\"ltr\">First/Middle/Last</bdi>، مش تتلخبط مع fields تانية."
    ],
    [
     "صح. الـ logo مينفعش يتحرك من صفحة للتانية.",
     "المشكلة في مكان الـ logo، مش الـ background.",
     "الـ Red Routes هي الـ paths اللي العملاء بيستخدموها أكتر، مش مكان الـ logo.",
     "ده عن buttons الـ dialog، مش عن الـ logo."
    ],
    [
     "صح. دي واحدة من الـ navigation guidelines.",
     "المحاضرة بتذكر التغيير الواضح في الـ hover كـ navigation guideline."
    ],
    [
     "الـ Fonts مش طريقة التجميع في المحاضرة.",
     "صح. المعلومات المرتبطة بتتجمع بـ frame أو separator.",
     "الـ fold عن اللي باين من غير scroll، مش عن التجميع.",
     "مش كل الـ commands تبقى buttons، والـ buttons مش بتجمّع معلومات."
    ],
    [
     "الـ Links للـ Home والـ categories في كل صفحة دي guideline لوحدها. الـ CTA هو button ملفت للنظر لأشهر خطوة جاية (L10, Navigation).",
     "الـ Breadcrumbs بتوري الـ users فين، مش يعملوا إيه بعد كده.",
     "صح. الـ CTA الواضح بيقول للـ users يعملوا إيه بعد كده.",
     "الـ Alert messages بتبلّغ الـ users؛ مش هي الـ CTA."
    ],
    [
     "ده ضد الـ layout guideline.",
     "صح. الـ background ميبقاش معقد وميشتتش عن المحتوى."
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
       "why": "الـ HCI بدأ بالكمبيوتر، بس دلوقتي بيغطي تقريباً كل أشكال الـ information technology design <bdi dir=\"ltr\">(L1)</bdi>.",
       "ow": [
        "الفخ في كلمة \"only\": الـ HCI كان في الأول عن الكمبيوتر بس، ودلوقتي بيغطي تقريباً كل أشكال الـ information technology <bdi dir=\"ltr\">(L1)</bdi>.",
        null
       ]
      },
      {
       "why": "في الـ pie chart بتاعة المحاضرة، الـ Human فيه communication theory و industrial design و social science و cognitive psychology و human factors <bdi dir=\"ltr\">(L1)</bdi>.",
       "ow": [
        null,
        "الـ pie chart حاطة الـ industrial design تحت Human. الـ Computer فيه computer graphics و operating system و programming language، والـ Interaction فيه interaction design <bdi dir=\"ltr\">(L1)</bdi>."
       ]
      },
      {
       "why": "الـ designing alternatives واحد من الـ 4 basic activities، والمحاضرة بتقول إن توليد alternatives والاختيار بينهم هو الأساس <bdi dir=\"ltr\">(L2)</bdi>.",
       "ow": [
        "العكس: المحاضرة بتقول إن توليد alternatives والاختيار بينهم هو الأساس <bdi dir=\"ltr\">(L2)</bdi>. وإنك تثبت على فكرة واحدة بدري دي غلطة معروفة <bdi dir=\"ltr\">(L8)</bdi>.",
        null
       ]
      },
      {
       "why": "الـ cognition بيغطي التفكير والتذكر والتعلم والـ decision-making والقراية والكلام والكتابة <bdi dir=\"ltr\">(L3)</bdi>.",
       "ow": [
        null,
        "التلاتة موجودين في لستة المحاضرة عن الـ cognition <bdi dir=\"ltr\">(L3)</bdi>."
       ]
      },
      {
       "why": "توصية الـ attention: نظّم المعلومات عشان تشد انتباه الـ user، مثلاً بالـ perceptual boundaries (windows) والـ colors <bdi dir=\"ltr\">(L3, Attention)</bdi>.",
       "ow": [
        null,
        "المحاضرة ذاكرة الـ colors مع الـ perceptual boundaries (windows) كطرق تشد الانتباه <bdi dir=\"ltr\">(L3)</bdi>."
       ]
      },
      {
       "why": "دي خانة الـ drawback في جدول المقارنة: الـ secondary data ممكن تبقى قديمة أوي أو مش specific كفاية <bdi dir=\"ltr\">(L5)</bdi>.",
       "ow": [
        null,
        "ده العيب المكتوب في جدول المحاضرة بالظبط. الميزة بتاعة الـ secondary إنه رخيص وسريع <bdi dir=\"ltr\">(L5)</bdi>."
       ]
      },
      {
       "why": "الـ progress bar بيبيّن الـ user فين وفاضله إيه في طريق خطواته ثابتة. الـ breadcrumbs بتبيّن هو فين بس <bdi dir=\"ltr\">(L9)</bdi>.",
       "ow": [
        null,
        "دي جملة المحاضرة عن الـ progress bar. الـ breadcrumbs هي اللي بتبيّن هو فين بس <bdi dir=\"ltr\">(L9)</bdi>."
       ]
      },
      {
       "why": "معكوسة: بنبدأ بالـ lo-fi وننقل للـ hi-fi مع تقدم الـ design <bdi dir=\"ltr\">(L9)</bdi>.",
       "ow": [
        "الترتيب معكوس. الـ hi-fi مش ممكن في الأول لأن تفاصيل كتير لسه متحددتش <bdi dir=\"ltr\">(L9)</bdi>.",
        null
       ]
      },
      {
       "why": "الـ surveys غالباً بتتعمل online وسهل تتعمل، وكمان من أرخص الطرق <bdi dir=\"ltr\">(L5)</bdi>.",
       "ow": [
        "النصين غلط: الـ slide بتقول إنها غالباً online وسهل تتعمل <bdi dir=\"ltr\">(L5)</bdi>.",
        null
       ]
      },
      {
       "why": "الـ slide بتقول إن كل دول فيهم reflective cognition: بتفكر هتعمل إيه، وإيه الـ options، وإيه النتايج <bdi dir=\"ltr\">(L4)</bdi>.",
       "ow": [
        null,
        "دي أول جملة في الـ slide بتاعة الأربعة دول <bdi dir=\"ltr\">(L4)</bdi>."
       ]
      },
      {
       "why": "كلمة \"must never\" قوية زيادة. الـ slide اللي عنوانها <bdi dir=\"ltr\">\"The problem with the classic 7 ± 2\"</bdi> بتسأل بس هل نحط 7 icons على الـ tool bar، وهل ده استخدام كويس للنظرية. حد الـ Miller عن اللي الناس بتفتكره، والـ icons قدام عين الـ user فبيتعرف عليها ومش محتاج يفتكرها <bdi dir=\"ltr\">(L4)</bdi>.",
       "ow": [
        "حوالي 7 دي نصيحة مفيدة مش قانون. المحاضرة نفسها بتشكك في القاعدة، والـ icons بتتشاف مش بتتحفظ <bdi dir=\"ltr\">(L4)</bdi>.",
        null
       ]
      },
      {
       "why": "الـ attention بيشمل السمع و/أو البصر <bdi dir=\"ltr\">(L3)</bdi>.",
       "ow": [
        "الـ slide بتقول <bdi dir=\"ltr\">\"audio and/or visual senses\"</bdi>، يعني السمع كمان محسوب <bdi dir=\"ltr\">(L3)</bdi>.",
        null
       ]
      },
      {
       "why": "دي من الـ implications بتاعة الـ perception: الـ text يتقري بسهولة، والـ icons سهل تتميّز وتتقري <bdi dir=\"ltr\">(L3)</bdi>.",
       "ow": [
        null,
        "دي جملة الـ slide بالحرف تحت الـ perception <bdi dir=\"ltr\">(L3)</bdi>."
       ]
      },
      {
       "why": "ترتيب الـ 4 activities: الـ discovering requirements، وبعدين الـ designing alternatives، وبعدين الـ prototyping، وبعدين الـ evaluating <bdi dir=\"ltr\">(L2)</bdi>.",
       "ow": [
        "الـ prototyping هو التالت، والـ discovering requirements هو الأول <bdi dir=\"ltr\">(L2)</bdi>.",
        null
       ]
      },
      {
       "why": "الـ design considerations بتبدأ بمين الـ users وبيعملوا إيه وفين، وبعدها بنعمل optimize للـ interactions على حسب احتياجاتهم <bdi dir=\"ltr\">(L1)</bdi>.",
       "ow": [
        null,
        "مينفعش تطابق احتياجات الـ users قبل ما تعرف هما مين، ودي أول حاجة في الـ design considerations <bdi dir=\"ltr\">(L1)</bdi>."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ alert messages لازم تبقى شبه بعض في الموقع كله: متغيرش اللون ولا الـ style ولا المكان، عشان الـ user يعرفها على طول <bdi dir=\"ltr\">(L10)</bdi>.",
       "ow": [
        "العكس: إن شكل الـ alerts يتغير هو اللي بيلخبط الـ users <bdi dir=\"ltr\">(L10)</bdi>.",
        "الـ consistency عشان الـ user يتعرف عليها، ملهاش علاقة بالسرعة <bdi dir=\"ltr\">(L10)</bdi>.",
        null,
        "الـ alert الثابت بيحافظ على شكله ومكانه، مش بيغير الـ layout <bdi dir=\"ltr\">(L10)</bdi>."
       ]
      },
      {
       "why": "لو فيه زرار واحد بس يبقى اسمه <bdi dir=\"ltr\">\"Close\"</bdi>. الـ <bdi dir=\"ltr\">\"Cancel\"</bdi> بنستخدمه لما يبقى فيه زرارين: action وواحد للخروج <bdi dir=\"ltr\">(L10)</bdi>.",
       "ow": [
        "الـ Cancel محتاج action جنبه يلغيه، فهو التاني من زرارين <bdi dir=\"ltr\">(L10)</bdi>.",
        null,
        "الـ Submit ده action، والـ action لازم جنبه زرار خروج. قاعدة المحاضرة للزرار الوحيد هي Close <bdi dir=\"ltr\">(L10)</bdi>.",
        "الـ Save برضه action فبييجي معاه Cancel. الزرار الوحيد هو Close <bdi dir=\"ltr\">(L10)</bdi>."
       ]
      },
      {
       "why": "الـ wireframe رسم تخطيطي للـ outline الأساسي بتاع الشاشة: خطوط وأشكال بسيطة وشوية text، من غير ألوان ولا font styles <bdi dir=\"ltr\">(L9)</bdi>.",
       "ow": [
        "الـ wireframe بييجي بدري ومفيهوش ألوان ولا fonts. الشكل النهائي ده الـ hi-fi <bdi dir=\"ltr\">(L9)</bdi>.",
        null,
        "ده رسم على ورق أو في tool زي Figma، مفيش برمجة <bdi dir=\"ltr\">(L9)</bdi>.",
        "بيوضح شاشة، مش الـ data متخزنة إزاي <bdi dir=\"ltr\">(L9)</bdi>."
       ]
      },
      {
       "why": "الـ secondary research بيوفر وقت ومجهود وبيدعم نتايج الـ primary، لأن حد تاني عمله خلاص <bdi dir=\"ltr\">(L2)</bdi>.",
       "ow": [
        "هو في العادي رخيص لأن الـ data موجودة أصلاً <bdi dir=\"ltr\">(L5)</bdi>.",
        "ده نوع research في الأول. لسه فيه design و prototyping و evaluation بعده <bdi dir=\"ltr\">(L2)</bdi>.",
        null,
        "بييجي بدري وبيساعدك تخطط للـ primary وتدعمه <bdi dir=\"ltr\">(L2)</bdi>."
       ]
      },
      {
       "why": "الـ Joyner بيقول ركّز على الـ <bdi dir=\"ltr\">6 Ws</bdi>: <bdi dir=\"ltr\">who, what, where, when, why, how</bdi> <bdi dir=\"ltr\">(L7)</bdi>.",
       "ow": [
        "3 قليل. اللستة: <bdi dir=\"ltr\">who, what, where, when, why, how</bdi> <bdi dir=\"ltr\">(L7)</bdi>.",
        "4 قليل. اللستة: <bdi dir=\"ltr\">who, what, where, when, why, how</bdi> <bdi dir=\"ltr\">(L7)</bdi>.",
        "ده الفخ: 5 كلمات بس بتبدأ بحرف W، والمحاضرة بتعدّ <bdi dir=\"ltr\">\"how\"</bdi> معاهم فيبقوا 6 <bdi dir=\"ltr\">(L7)</bdi>.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "من <bdi dir=\"ltr\">L2 (by WHO)</bdi> ومعاه جدول <bdi dir=\"ltr\">L5</bdi>. ده نفس سؤال الـ <bdi dir=\"ltr\">primary vs secondary</bdi> بتاع فاينل <bdi dir=\"ltr\">2024/25</bdi> و<bdi dir=\"ltr\">2025/26</bdi> بكلام جديد. متلخبطوش بالـ <bdi dir=\"ltr\">\"When\"</bdi> (foundational و tactical و post-launch) ولا بالـ <bdi dir=\"ltr\">\"What\"</bdi> (quantitative و qualitative).",
       "ans": "الـ <bdi dir=\"ltr\">\"Who\"</bdi> يعني مين اللي بيعمل الـ research. نوعين:<br>1. الـ <b>Primary research</b>: <b>إنت بتعمله بنفسك</b>. الطرق: interviews و focus groups و surveys و usability studies و participant observations.<br>2. الـ <b>Secondary research</b>: <b>حد تاني عمله</b>، زي الكتب والـ journals والتقارير والإحصائيات. مهم في أول المشروع لأنه بيوفر وقت ومجهود وبيدعم نتايج الـ primary.<br>المقارنة: الـ primary على مقاس احتياجك وإنت متحكم في الـ quality، بس أغلى وأطول. الـ secondary رخيص وسريع، بس ممكن يبقى قديم أو مش specific كفاية."
      },
      {
       "why": "من <bdi dir=\"ltr\">L2</bdi>. السؤال بيقول ارسم، فالدرجات على الرسمة: اتنين diamond، والأربع أسامي بالترتيب، والتلات نقط Problem و Problem Definition و Solution. بيوسع يعني أفكار كتير، وبيضيق يعني بنختار.",
       "ans": "ارسم اتنين diamond جنب بعض زي الرسمة، وعليهم 4 phases:<br>1. الـ <b>Discover</b> (الأول بيوسع): فهم للمشكلة.<br>2. الـ <b>Define</b> (بيضيق): المنطقة اللي هنركز عليها، وبينتهي عند الـ <b>Problem Definition</b> أو الـ design brief.<br>3. الـ <b>Develop</b> (التاني بيوسع): حلول محتملة.<br>4. الـ <b>Deliver</b> (بيضيق): حلول شغالة، وبينتهي عند الـ <b>Solution</b>."
      },
      {
       "why": "من <bdi dir=\"ltr\">L3</bdi> و <bdi dir=\"ltr\">L4</bdi>. اكتب الستة الأول وبعدين تعريفين بس. الـ attention والـ perception أقصر اتنين في الحفظ.",
       "ans": "الـ 6 cognitive processes:<br>1. Attention<br>2. Perception<br>3. Memory<br>4. Learning<br>5. Reading, speaking and listening<br>6. Problem-solving, planning, reasoning and decision-making<br>وتعريف اتنين منهم:<br>الـ <b>Attention</b> بيخلينا نركز على المعلومات المهمة للي بنعمله، بالسمع و/أو البصر، وممكن يبقى focused أو divided.<br>الـ <b>Perception</b> هو إزاي المعلومة بتتجاب من العالم وتتحول لتجربة.<br>وممكن تختار بدالهم: الـ <b>Memory</b> إننا نسترجع أنواع معرفة مختلفة تخلينا نتصرف صح (الأول encode وبعدين retrieve)، والـ <b>Learning</b> تراكم مهارات ومعرفة معتمد على الـ memory."
      },
      {
       "why": "من <bdi dir=\"ltr\">L5</bdi>. أسامي الـ 10 skills من الـ slide، والشرح القصير من عندنا عشان السؤال بيقول <bdi dir=\"ltr\">\"discuss\"</bdi>. الأضمن تكتب 5 لكل ناحية.",
       "ans": "الـ UI design محتاج: الـ <b>visual design</b> (شاشات شكلها واضح وحلو)، والـ <b>color theory</b> (ألوان ماشية مع بعض وتتقري)، والـ <b>typography</b> (خطوط وأحجام سهلة)، والـ <b>layout and composition</b> (ترتيب الحاجات وتجميعها)، والـ <b>design systems</b> (نفس الزراير والـ styles في كل شاشة).<br>والـ UX design محتاج: الـ <b>user research</b> (تعرف الـ users محتاجين إيه)، والـ <b>problem-solving</b> (تحوّل المشكلة لـ design)، والـ <b>information architecture</b> (تنظم المحتوى)، والـ <b>user flows and journey maps</b> (خطوات الـ user)، والـ <b>wireframing and usability testing</b> (ترسم بدري وتجرب مع الـ users).<br>والاتنين محتاجين tools زي Figma."
      }
     ]
    },
    {
     "items": [
      {
       "why": "من <bdi dir=\"ltr\">L6</bdi> بأمثلة المحاضرة نفسها. فاينل <bdi dir=\"ltr\">2025/26</bdi> سأل نفس السؤال تقريباً. المطلوب هنا مثالين <b>كويسين</b>، فمتكتبش النسخ الغلط.",
       "ans": "الـ 6 مبادئ:<br>1. الـ <b>Be Clear</b>: اكتب label لكل رقم في الـ scale، ومفيش ranges متداخلة، وحدد فترة زمنية.<br>2. الـ <b>Be Concise</b>: سؤال قصير بلغة بسيطة.<br>3. الـ <b>Be Specific</b>: حاجة واحدة في السؤال، يعني من غير double-barrel.<br>4. الـ <b>Be Expressive</b>: ranges أو درجات موافقة بدل <bdi dir=\"ltr\">yes/no</bdi>، واسمح بأكتر من اختيار.<br>5. الـ <b>Be Unbiased</b>: من غير كلام leading أو loaded، وزوّد <bdi dir=\"ltr\">\"Other: ____\"</bdi>.<br>6. الـ <b>Be Usable</b>: progress bar وترتيب منطقي وتنبيه للأسئلة اللي متجاوبتش.<br>المثال الأول كويس لأن ليه فترة زمنية والـ ranges مش متداخلة. والتاني كويس لأنه مش leading وبيسأل عن حاجة واحدة وكل رقم عليه label."
      },
      {
       "why": "القواعد من <bdi dir=\"ltr\">L9</bdi> و <bdi dir=\"ltr\">L10</bdi>، والشاشات تصميمنا إحنا. في الامتحان 4 أو 5 شاشات واضحة وجنب كل جزء القاعدة بتاعته كفاية: Home وصفحة الكورس وتسليم task والتأكيد وشاشة للدكتور. السؤال قال students و doctors فارسم شاشة لكل واحد على الأقل. المحاضرة بتقول الـ tabs فوق في صفحة الويب، والموبايل غالباً بيحطها تحت.",
       "ans": "<b>1. الـ users:</b> الطالب عايز يتفرج على المحاضرة ويسلّم الـ task ويحل الـ quiz ويشوف درجاته. والدكتور عايز ينزّل محاضرات و tasks ويصحح ويرد على الأسئلة. اسأل الاتنين الأول بـ interviews وبعدين survey.<br><b>2. الرسمة:</b> 8 شاشات فوق، 6 للطالب و2 للدكتور. الأرقام البرتقالي هي القواعد:<br>1. الـ logo في نفس المكان في كل شاشة وبيفتح الـ Home.<br>2. أهم حاجة فوق، تبان من غير scroll (الـ above the fold).<br>3. الحاجات المرتبطة ببعض متجمعة في frame.<br>4. زرار أساسي واحد واضح (call to action) في كل شاشة.<br>5. الـ tabs وفيها Home في كل شاشة.<br>6. الـ user عارف هو فين: breadcrumbs و tab متعلّم.<br>7. الـ progress bar لما الخطوات تبقى ثابتة.<br>8. مثال أو format مكتوب جوه الـ field.<br>9. الـ error جنب الـ field بتاعه، border أحمر، وإزاي يتصلح.<br>10. صفحة تأكيد بعد النجاح.<br>11. متسألش مرتين: افتكر الـ user عمل إيه.<br>12. الـ Cancel على اليمين ومش لافت للنظر.<br><b>3. سهل للطالب ليه:</b> أقرب deadline أول حاجة في الـ Home، والـ app فاكر الفيديو وقف فين، وإجابات الـ quiz بتتحفظ.<br><b>4. سهل للدكتور ليه:</b> أول شاشة بتقوله فاضل كام ملف يتصحح، وزرار <bdi dir=\"ltr\">\"Save and next\"</bdi> بيفتح اللي بعده على طول، ونفس الـ tabs بتاعة الطالب.<br><b>5. الشكل النهائي:</b> 3 ألوان بالكتير، وخلفية بسيطة، وخط كبير، والـ alerts شكلها ثابت.<br><b>6. الـ process:</b> wireframes على ورق (5 نسخ على الأقل لكل شاشة)، وبعدين feedback، وبعدين hi-fi في Figma، وبعدين usability test، وتعيد."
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
       "why": "الـ Papers والـ studies دي حد تاني عملها، يبقى ده secondary research (L2).",
       "ow": [
        null,
        "الـ Papers والـ studies اللي فاتت حد تاني هو اللي عملها، وده بالظبط تعريف المحاضرة للـ secondary research (كتب، journals). الـ Primary هو الـ research اللي إنت بتعمله بنفسك (L2)."
       ]
      },
      {
       "why": "الـ Tactical (design) research بيحصل <b>أثناء</b> الـ design. الـ research اللي بييجي بعد الـ launch اسمه post-launch research (L2).",
       "ow": [
        "الـ Tactical (design) research بيحصل <b>أثناء</b> مرحلة الـ design، باستخدام feedback على الـ prototypes. الـ research اللي بعد الـ launch اسمه post-launch research (L2, Types by WHEN).",
        null
       ]
      },
      {
       "why": "معكوس. الـ Low-fidelity prototypes هي اللي أسرع وأسهل وأرخص (L9).",
       "ow": [
        "مقلوبة: الـ low-fidelity prototypes هي اللي أسرع وأسهل وأرخص، وعشان كده بتبدأ lo-fi وتنقل لـ hi-fi بعدين (L9, Power of lo-fi).",
        null
       ]
      },
      {
       "why": "المقارنة حاطة \"easier to coordinate the logistics\" تحت الأفراد (L7).",
       "ow": [
        null,
        "جدول individuals vs groups حاطط \"easier to coordinate the logistics\" كميزة للـ individual interviews، فالجملة صح (L7)."
       ]
      },
      {
       "why": "خلي الـ surveys صغيرة على قد ما تقدر. الأسئلة الكتير بتقلل الـ response rate والـ reliability (L5).",
       "ow": [
        "الـ surveys الطويلة بتضر: النصيحة إنك تخلي الـ survey صغير على قد ما تقدر، لأن الأسئلة الكتير بتقلل الـ response rate والـ reliability (L5, Surveys).",
        null
       ]
      },
      {
       "why": "ده الـ UI design. الـ UX هو التجربة الكاملة (L1).",
       "ow": [
        "الـ Interactivity والـ look and feel بتوع الشاشة أو الصفحة دول الـ UI design. الـ UX design هو التجربة الكاملة للـ user مع المنتج أو الموقع (L1, UI vs UX vs HCI).",
        null
       ]
      },
      {
       "why": "الـ Surveys مذكورة ضمن الطرق الـ primary المنتشرة (L2).",
       "ow": [
        null,
        "الـ Surveys واحدة من طرق الـ primary research في المحاضرة، مع الـ interviews والـ focus groups والـ usability studies والـ observations، عشان إنت اللي بتعملها بنفسك (L2)."
       ]
      },
      {
       "why": "الكورس كله عن الـ user-centered design: دخّل الـ users من بدري وكتير، والـ prototypes معمولة أصلاً عشان تاخد feedback <bdi>(L2، L8)</bdi>.",
       "ow": [
        "الـ User-centered design محتاج الـ users في كل خطوة: <bdi dir=\"ltr\">\"you need users early and often\"</bdi>، والـ prototypes معمولة أصلاً عشان تجيب feedback وتعمل iterate <bdi dir=\"ltr\">(L2; L8)</bdi>.",
        null
       ]
      },
      {
       "why": "الـ Focus groups والـ interviews الاتنين في لستة الطرق الـ primary في المحاضرة (مع الـ surveys والـ usability studies والـ observations)، عشان إنت اللي بتعملهم بنفسك (L2, Types by WHO).",
       "ow": [
        null,
        "الـ Focus groups والـ interviews الاتنين في لستة الطرق الـ primary في المحاضرة، عشان إنت اللي بتعملهم بنفسك (L2, Types by WHO)."
       ]
      },
      {
       "why": "الـ data الأرقام دي quantitative. الـ Qualitative عن ليه وإزاي (L5).",
       "ow": [
        "الـ data الرقمية، زي الـ measures والـ counts، دي quantitative. الـ Qualitative research هو ملاحظات عن ليه وإزاي الحاجات بتحصل، وغالباً بييجي من الـ interviews (L5, Types by WHAT).",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ Privacy بتحمي الـ PII والـ SPII بتوع الـ users. باقي الاختيارات ملهاش علاقة أو عكس الـ privacy.",
       "ow": [
        null,
        "الـ Privacy مش بتسرّع الـ research: الـ guidelines بتضيف حرص (اجمع اللي محتاجه بس، متربطوش بـ <bdi dir=\"ltr\">PII/SPII</bdi>، امسحه بعد الاستخدام) <bdi dir=\"ltr\">(L5)</bdi>.",
        "ده عكس الـ privacy: المفروض تجمع الـ data اللي محتاجها بس، وتفصلها عن الـ <bdi dir=\"ltr\">PII/SPII</bdi>، وتمسحها لما متبقاش محتاجها <bdi dir=\"ltr\">(L5)</bdi>.",
        "الـ Privacy مش بديل لأي research method؛ الـ interviews لسه مطلوبة. هي مهمة عشان بتحمي الـ user data (L5)."
       ]
      },
      {
       "why": "خطط من بدري، بس \"الـ script مش كتاب مقدس\". اعمل combination من الـ methods وخلي الـ privacy أساسية.",
       "ow": [
        null,
        "المحاضرة بتقول إن التخطيط مش معناه التشدد: \"the script is not a bible\"، فعدّل وإنت في الـ session (L5, General tips).",
        "الـ methods لازم تتجمع بترتيب مناسب، والـ qualitative research هو اللي بيدّي فهم حقيقي، فالـ quantitative بس غلط (L5).",
        "الـ Privacy والـ security بتوع الـ user data متصنفين essential، فعمرك ما تضحي بيهم عشان الراحة (L5, General tips)."
       ]
      },
      {
       "why": "في <bdi dir=\"ltr\">L5</bdi>: الـ quantitative (data أرقام) هي:<span class=\"ltr\">\"easier for engineers and technical people to handle\"</span>يعني أسهل للـ engineers والناس الـ technical.",
       "ow": [
        "المحاضرة مخصّتش الـ designers؛ قالت إن الـ quantitative research (الرقمي) أسهل على الـ engineers والناس الـ technical (L5).",
        null,
        "الـ Marketing teams مش مذكورين. الـ Quantitative research أسهل على الـ engineers والناس الـ technical (L5, Types by WHAT).",
        "الأطفال ملهمش علاقة بالنقطة دي. الـ Quantitative research متقال عليه إنه أسهل على الـ engineers والناس الـ technical (L5)."
       ]
      },
      {
       "why": "خليه صغير، وواضح، وخلي بالك من الـ bias، وخد feedback من المشاركين.",
       "ow": [
        "ده عكس النصايح: خلي الـ surveys صغيرة على قد ما تقدر والأسئلة مختصرة، لأن الـ surveys الطويلة بتضر الـ response rate والـ reliability <bdi dir=\"ltr\">(L5; L6)</bdi>.",
        null,
        "الـ Research لازم يتخطط له بدري؛ survey من غير تخطيط بيكسر الـ general research tips (L5, General tips).",
        "المحاضرة بتقول سيب الأسئلة المفتوحة مفتوحة واعمل combination من الـ methods، فالأسئلة الـ quantitative بس مش هي المبدأ (L6, Be Unbiased)."
       ]
      },
      {
       "why": "نفس سؤال رقم 1، متطبع مرتين في الورقة.",
       "ow": [
        null,
        "الـ Privacy مش بتسرّع الـ research: الـ guidelines بتضيف حرص (اجمع اللي محتاجه بس، متربطوش بـ <bdi dir=\"ltr\">PII/SPII</bdi>، امسحه بعد الاستخدام) <bdi dir=\"ltr\">(L5)</bdi>.",
        "ده عكس الـ privacy: المفروض تجمع الـ data اللي محتاجها بس، وتفصلها عن الـ <bdi dir=\"ltr\">PII/SPII</bdi>، وتمسحها لما متبقاش محتاجها <bdi dir=\"ltr\">(L5)</bdi>.",
        "الـ Privacy مش بديل لأي research method؛ الـ interviews لسه مطلوبة. هي مهمة عشان بتحمي الـ user data (L5)."
       ]
      },
      {
       "why": "الـ wireframe هيكل فيه placeholders ومفيهوش ألوان ولا fonts عن قصد.",
       "ow": [
        "الـ Wireframes مفيهاش ألوان ولا font styles عن قصد؛ عرض الـ visual design النهائي ده شغل الـ hi-fi prototypes (L9, Wireframes).",
        "الـ Wireframes ملهاش علاقة بالـ backend؛ هي schematic للـ outline الأساسي للشاشة (L9, Wireframes).",
        null,
        "الـ Wireframes بتترسم (ورقة وقلم، وبعدين Figma وBalsamiq…)، مش بتتكتب code، وبتيجي قبل الـ visual design والـ code (L9)."
       ]
      },
      {
       "why": "المحاضرة بتذكر Figma و Adobe XD و Sketch و Balsamiq و Pencil.",
       "ow": [
        "الـ Visual Studio والـ Eclipse دول IDEs للـ code. أدوات الـ wireframing في المحاضرة هي Figma وAdobe XD وSketch وBalsamiq وPencil (L9).",
        "الـ Word والـ Excel أدوات office، مش في اللستة. أدوات الـ wireframing هي Figma وAdobe XD وSketch وBalsamiq وPencil (L9).",
        null,
        "الـ Final Cut Pro والـ Premiere برامج مونتاج فيديو. أدوات الـ wireframing هي Figma وAdobe XD وSketch وBalsamiq وPencil (L9)."
       ]
      },
      {
       "why": "الـ Lo-fi سريع ورخيص وبياخد constructive feedback أكتر.",
       "ow": [
        "العكس: الـ lo-fi prototypes أسرع وأسهل وأرخص، ودي بالظبط قوتها (L9, Power of lo-fi).",
        "الـ UI المفصّل والواقعي ده high fidelity، قريب جداً من الـ look and feel النهائي؛ الـ lo-fi prototypes مجرد sketches تقريبية (L9).",
        null,
        "الـ Lo-fi مش بديل للـ hi-fi: بتبدأ بالـ lo-fi وبتنقل للـ hi-fi وإنت ماشي في الـ design (L9, Prototypes and fidelity)."
       ]
      },
      {
       "why": "الـ Observation ده primary (إنت اللي بتعمله) و qualitative (إزاي وليه). الـ statistics والأرقام quantitative، والـ logs الموجودة مش data متجمعة جديد.",
       "ow": [
        "الـ Statistical analysis بيشتغل على أرقام، فهو quantitative مش qualitative، حتى لو الـ survey نفسه كان primary (L5, Types by WHAT).",
        "الـ Data اللي طبيعتها رقمية دي تعريف الـ quantitative research، عكس اللي السؤال عايزه (L5, Types by WHAT).",
        null,
        "الـ system logs الموجودة دي data موجودة أصلاً، مش إنت اللي جمعتها من study، وكمان الـ logs أغلبها counts (quantitative)، مش ليه وإزاي (L5)."
       ]
      },
      {
       "why": "المحاضرة <bdi dir=\"ltr\">L5</bdi> بتقول:<span class=\"ltr\">\"effort should be done before the interview to write a script of the questions\"</span>يعني لازم تتعب قبل الـ interview وتكتب script بالأسئلة.",
       "ow": [
        "المحاضرة بتقول خطط بدري واكتب script بالأسئلة بدل ما تسأل أسئلة عشوائية (L5, General tips).",
        null,
        "تجاهل الـ context مش خطوة تحضير. الـ researchers لازم يخططوا بدري بـ script فيه الأسئلة (L5, General tips).",
        "الـ User research عن احتياجات الـ users والـ pain points بتاعتهم، مش التفاصيل الـ technical بس. خطوة التحضير هي كتابة script بالأسئلة (L5)."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الجدول اللي في L5 slide 6 هو بالظبط المطلوب. ارسمه.",
       "ans": "<table><tr><th></th><th dir=\"ltr\">Primary</th><th dir=\"ltr\">Secondary</th></tr><tr><td>مين بيجمعه</td><td>إنت (أو حد إنت مأجّره)</td><td>حد تاني</td></tr><tr><td>أمثلة</td><td dir=\"ltr\">Surveys, focus groups, interviews, observations, experiments</td><td>بتبص على data موجودة، زي الكتب والـ journals والـ reports</td></tr><tr><td>qualitative ولا quantitative؟</td><td>أي واحد فيهم</td><td>أي واحد فيهم</td></tr><tr><td>الميزة</td><td>specific لاحتياجاتك؛ وإنت متحكم في الـ quality</td><td>غالباً رخيص وسريع</td></tr><tr><td>العيب</td><td>بيكلّف أكتر وبياخد وقت أطول</td><td>ممكن يكون قديم أوي أو مش specific كفاية</td></tr></table>"
      },
      {
       "why": "اذكر الـ 6 principles وادّي مثال \"متسألش كده / اسأل كده بدلها\" لكل واحد. كده تغطي الدرجات.",
       "ans": "<b>الـ Be Clear</b>: اكتب labels للـ numeric scales، زي:<span class=\"ltr\">1 - Highly dissatisfied … 5 - Highly Satisfied</span>وكمان تجنب الـ ranges المتداخلة (زي <bdi dir=\"ltr\">0‑2,&nbsp;3‑5,&nbsp;6‑10</bdi>)؛ زوّد تفاصيل لو شاكك؛ اعمل timebox للتكرار <bdi dir=\"ltr\">(\"in the past seven days…\")</bdi>.<br><b>الـ Be Concise</b>: لغة بسيطة <bdi dir=\"ltr\">(\"How clean was the car?\")</bdi>.<br><b>الـ Be Specific</b>: تجنب الأفكار الكبيرة أوي؛ تجنب الـ double-barrel questions (قسّم <bdi dir=\"ltr\">\"speed and availability\"</bdi>)؛ تجنب الـ internal conflict (قسّم <bdi dir=\"ltr\">\"food\"</bdi> لـ temperature و appearance و flavor).<br><b>الـ Be Expressive</b>: ركّز على الآراء <bdi dir=\"ltr\">(\"too high, too low, or about right?\")</bdi>؛ واستخدم ranges بدل <bdi dir=\"ltr\">yes/no</bdi>؛ مستويات موافقة؛ اسمح بأكتر من اختيار.<br><b>الـ Be Unbiased</b>: ضيف <bdi dir=\"ltr\">\"Other: ___\"</bdi>؛ سيب الأسئلة المفتوحة مفتوحة؛ تجنب الـ leading questions؛ تجنب الكلمات الـ loaded (<bdi dir=\"ltr\">\"wasted\"</bdi> تبقى <bdi dir=\"ltr\">\"spent\"</bdi>).<br><b>الـ Be Usable</b>: الـ progress bar، وطول صفحات ثابت، وترتيب منطقي، وتنبيه على الأسئلة اللي متجاوبتش، اعمل preview للـ survey."
      },
      {
       "why": "من L2 slides <bdi dir=\"ltr\">11–12</bdi>.",
       "ans": "<b>(1) الـ <bdi dir=\"ltr\">Foundational (strategic / generative)</bdi></b>: قبل ما أي حاجة تتصمم. بيحدد مشاكل الـ users وإيه اللي هيتبني عن طريق الكلام مع الـ users عن الـ pain points بتاعتهم، وبيطلّع فرص الفريق مكانش هيفكر فيها.<br><b>(2) الـ Tactical (design)</b>: أثناء مرحلة الـ design. بيقول المنتج يتبني إزاي، باستخدام user feedback على الـ prototypes.<br><b>(3) الـ Post-launch</b>: بعد الـ release. هل نجحنا؟ هل الـ system بيلبّي احتياجات الـ users؟"
      },
      {
       "why": "من L9 slide 11 (رسمة الـ timeline: نقطة تسليم واحدة ضد sync points كتير).",
       "ans": "<b>الـ Handoff process</b>: مرحلة الـ design بتخلص خالص، وبعدين الـ design بيتسلّم للـ development (ورا بعض، نقطة تسليم واحدة).<br><b>الـ Handshake process</b>: الـ design والـ development ماشيين <b>بالتوازي</b> وبيعملوا sync في نقط كتير أثناء المشروع، فالمشاكل بتتمسك بدري."
      }
     ]
    },
    {
     "items": [
      {
       "why": "الدرجات بتيجي من إنك تطبّق guidelines المحاضرات، زي الـ user research والـ wireframes والـ forms والـ layout والـ navigation (L9–L10). اذكر اسم الـ guideline جنب كل قرار design.",
       "ans": "<b>(1) ابدأ من الـ user research.</b> كبار السن محتاجين <b>text كبير و touch targets كبيرة</b> (زي case الـ truckers). خلي عدد الخطوات قليل واللغة بسيطة.<br><b>(2) الـ Home screen (above the fold):</b> الـ logo فوق على الشمال (في نفس المكان في كل شاشة، وبيودّي للـ home)؛ وفيه <b>search bar</b> كبير <bdi dir=\"ltr\">(\"Search doctor, specialty…\")</bdi>؛ أيقونات الـ specialties في grid (زي Cardiology و Dentistry…)؛ وفيه card بعنوان <bdi dir=\"ltr\">\"My upcoming appointment\"</bdi>؛ و<b>tab bar</b> تحت فيه:<span class=\"ltr\">Home · Search · Appointments · Profile</span><b>(3) قايمة الدكاترة:</b> filters (زي الـ specialty والمنطقة والسعر والـ rating)؛ وكل card فيها صورة واسم والـ specialty والـ rating وأقرب ميعاد فاضي، و<b><bdi dir=\"ltr\">primary CTA \"Book\"</bdi></b>.<br><b>(4) الـ Booking flow</b> path ثابت، فاستخدم <b>progress bar</b>:<span class=\"ltr\">Doctor → Date/Time → Details → Confirm</span>افتكر data المريض (<b>remove repetitive actions</b>)؛ والـ fields فيها <b>hints و formats</b>؛ و<b>الـ errors جنب الـ field</b> مع border أحمر.<br><b>(5) الـ Confirmation page</b> بعد الحجز، زي:<span class=\"ltr\">\"Appointment booked with Dr. X, Sun 10:00\"</span>ومعاها <bdi dir=\"ltr\">\"Add to calendar\"</bdi>.<br><b>(6) إلغاء الميعاد:</b> dialog فيه action button اسمه <bdi dir=\"ltr\">\"Cancel appointment\"</bdi> و button اسمه <bdi dir=\"ltr\">\"Keep\"</bdi> يكون secondary مش لافت للنظر على اليمين؛ و alert style ثابت.<br><b>(7) القواعد الـ visual:</b> الـ palette من 3 ألوان، background بسيط، المعلومات المرتبطة متجمعة بـ frames، وفرق واضح بين الـ primary والـ secondary CTA.<br><b>(8) الأدوار التانية:</b> الدكاترة والـ admins ليهم schedule view (يوم/أسبوع) وشاشة manage-slots.<br><b>(9) الـ Process:</b> ارسم 5+ paper wireframes لكل شاشة، اختبر مع المرضى وكبار السن، اعمل iteration، وبعدين اعمل hi-fi على Figma."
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
       "why": "الـ User research بيغطي الـ users <b>و</b>الـ tasks بتاعتهم (L1).",
       "ow": [
        null,
        "الـ User research معناه إنك تتعلم عن الـ users <b>و</b>الـ tasks اللي بيحاولوا يخلّصوها، والـ user في الحقيقة بيتعامل مع الـ task، مش الـ system (L1)."
       ]
      },
      {
       "why": "الـ <bdi dir=\"ltr\">L2</bdi> بتقول إن الـ <bdi dir=\"ltr\">tactical research \"takes place during the design phase\"</bdi> يعني أثناء الـ design. اللي بعد الـ design phase يبقى post-launch research. حل الطالب غالباً كاتب <bdi dir=\"ltr\">\"after\"</bdi> بشكل مش دقيق؛ جاوب من المحاضرة إلا لو الدكتور قال غير كده.",
       "ow": [
        "الـ Tactical (design) research بيحصل <b>أثناء</b> مرحلة الـ design، باستخدام feedback على الـ prototypes. اللي بييجي بعدها اسمه post-launch research (L2, Types by WHEN).",
        null
       ]
      },
      {
       "why": "مقلوبة. الـ Low-fidelity prototypes هي اللي أسرع وأسهل وأرخص؛ والـ hi-fi مش ممكن أصلاً في الأول عشان التفاصيل لسه متحددتش (L9, Power of lo-fi).",
       "ow": [
        "مقلوبة: الـ low-fidelity prototypes هي اللي أسرع وأسهل وأرخص، وعشان كده بتبدأ lo-fi وتنقل لـ hi-fi بعدين (L9, Power of lo-fi).",
        null
       ]
      },
      {
       "why": "المحاضرة بتوصف الـ interview إنه أشهر research technique، ومتقدّر عشان بيدّي فهم أعمق من خلال أسئلة \"why\" المفتوحة والـ follow-ups (L7, Interviews).",
       "ow": [
        null,
        "المحاضرة بتبدأ جزء الـ interviews بإنها بتسمّي الـ interview أشهر research technique، فالجملة صح (L7, Interviews)."
       ]
      },
      {
       "why": "الأفراد أسهل في تنسيق الـ logistics.",
       "ow": [
        null,
        "جدول individuals vs groups حاطط \"easier to coordinate the logistics\" كميزة للـ individual interviews، فالجملة صح (L7)."
       ]
      },
      {
       "why": "الـ research اللي حد تاني عمله اسمه secondary. الـ Primary هو اللي إنت بتعمله بنفسك.",
       "ow": [
        "الـ research اللي حد تاني عمله (كتب، journals) ده secondary research. الـ Primary research هو اللي إنت بتعمله بنفسك، زي الـ interviews والـ surveys (L2).",
        null
       ]
      },
      {
       "why": "المبدأ هو \"Be UNbiased\". حل الطالب غالباً معتبرها typo وأصلها \"Be unbiased\". بس زي ما هي مكتوبة، الجملة غلط.",
       "ow": [
        "واحد من الـ six principles هو \"Be Unbiased\" (ابعد عن الأسئلة الـ leading والـ loaded، واسمح بـ \"Other\")، فإنك تبقى biased عمره ما يبقى كويس للـ survey (L6).",
        null
       ]
      },
      {
       "why": "الـ Interactivity والـ look and feel بتوع الشاشة أو الصفحة ده تعريف الـ UI design. الـ UX design هو التجربة الكاملة للـ user مع المنتج أو الموقع (L1, UI vs UX vs HCI).",
       "ow": [
        "الـ Interactivity والـ look and feel بتوع الشاشة أو الصفحة دول الـ UI design. الـ UX design هو التجربة الكاملة للـ user مع المنتج أو الموقع (L1, UI vs UX vs HCI).",
        null
       ]
      },
      {
       "why": "ده تعريف الـ PII في المحاضرة: تفاصيل ممكن تعرّف الـ user، وأمثلتها الأسامي وعنوان البيت والـ email address ورقم التليفون (L5, Privacy and security).",
       "ow": [
        null,
        "الجملة مطابقة لتعريف الـ PII في المحاضرة: تفاصيل ممكن تعرّف الـ user، زي الأسامي وعنوان البيت والـ email ورقم التليفون (L5)."
       ]
      },
      {
       "why": "الـ Surveys من أرخص الطرق؛ الـ interviews محتاجة وقت لكل شخص و incentives.",
       "ow": [
        "مقلوبة: الـ surveys من أرخص الطرق، أما الـ interviews فأغلى عشان هي synchronous واللي بنعملهم interview بيستنوا incentives <bdi dir=\"ltr\">(L5; L7)</bdi>.",
        null
       ]
      },
      {
       "why": "ده تعريف L1 بالحرف: الـ HCI هو التفاعل بين الـ user والـ computer، أو العلاقة بين الـ users والـ computer systems (L1, What is HCI?).",
       "ow": [
        null,
        "ده تعريف المحاضرة بالحرف: الـ HCI هو التفاعل بين الـ user والـ computer، أو العلاقة بين الـ users والـ computer systems (L1)."
       ]
      },
      {
       "why": "التجربة الكاملة للـ user مع المنتج أو الموقع دي الـ UX design. الـ UI design هو بس الـ interactivity والـ look and feel بتوع الشاشة أو الصفحة (L1, UI vs UX vs HCI).",
       "ow": [
        "التجربة الكاملة مع المنتج أو الموقع دي الـ UX design. الـ UI design هو الـ interactivity والـ look and feel بتوع الشاشة أو الصفحة (L1, UI vs UX vs HCI).",
        null
       ]
      },
      {
       "why": "الـ <bdi dir=\"ltr\">L1</bdi> بتقول <bdi dir=\"ltr\">\"software development is research\"</bdi>، يعني مش بس إنك تعمل software، لكن كمان إنك تتعلم إزاي تعمل الـ software الأنسب للغرض بتاعه <bdi dir=\"ltr\">(L1, UI design process)</bdi>.",
       "ow": [
        null,
        "الجملة مأخوذة من نقطة المحاضرة إن \"software development is research\": إنك تتعلم إزاي تبني الـ software الأنسب للغرض بتاعه (L1)."
       ]
      },
      {
       "why": "ده تعريف المحاضرة للـ prototype الكويس: بيسمح بـ feedback مفيد (constructive) وبالـ iteration، ومش لازم يشبه الـ final product (L8, Prototyping).",
       "ow": [
        null,
        "ده تعريف المحاضرة للـ prototype الكويس: اللي بيسمح بـ feedback مفيد وconstructive وبالـ iteration على الـ design (L8, Prototyping)."
       ]
      },
      {
       "why": "الـ data الرقمية، زي الـ measures والـ counts، دي quantitative research. الـ Qualitative research هو ملاحظات عن ليه وإزاي الحاجات بتحصل، وغالباً بييجي من الـ interviews (L5, Types by WHAT).",
       "ow": [
        "الـ data الرقمية، زي الـ measures والـ counts، دي quantitative. الـ Qualitative research هو ملاحظات عن ليه وإزاي الحاجات بتحصل (L5, Types by WHAT).",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ HCI (Human Computer Interaction) والـ HMI (Human Machine Interaction) والـ MMI (Man Machine Interaction) بيتقالوا بالتبادل لنفس المجال، فالتلاتة صح (L1, What is HCI?).",
       "ow": [
        "الـ Human Computer Interaction هو الـ HCI نفسه، بس الـ HMI والـ MMI مصطلحات صح برضه، فلو اخترت ده بس تبقى ناقصة (L1).",
        "الـ HMI مصطلح منهم، بس الـ HCI والـ MMI كمان، فالإجابة الكاملة \"All the above\" (L1).",
        "الـ MMI مصطلح منهم، بس الـ HCI والـ HMI كمان، فالإجابة الكاملة \"All the above\" (L1).",
        null
       ]
      },
      {
       "why": "الأسامي والعنوان والـ email دول PII عادي. أرقام الحسابات المالية هي الـ SPII.",
       "ow": [
        "الأسامي دي PII عادي: بتعرّف الـ user بس مش في اللستة الـ sensitive (زي الـ SSN والـ license والـ passport والحسابات المالية وتاريخ الميلاد) (L5).",
        "عنوان البيت متصنّف PII مع الأسامي والـ email والتليفون؛ مش من أمثلة الـ SPII (L5, Privacy and security).",
        "الـ Email address ده PII عادي في لستة المحاضرة. الـ SPII هي data لو ضاعت ممكن تسبب ضرر مالي أو إحراج أو تمييز (L5).",
        null
       ]
      },
      {
       "why": "الـ <bdi dir=\"ltr\">\"Tips for good interview\"</bdi> في <bdi dir=\"ltr\">L7</bdi> بتبدأ بـ:<span class=\"ltr\">\"Plan ahead and prepare your questions before the interview time\"</span>و <bdi dir=\"ltr\">L5</bdi> بتقول اكتب interview script. كلام المحاضرة بيطابق <bdi dir=\"ltr\">\"Interview\"</bdi>. حل الطالب معلّم على Survey، فاذكر جملة المحاضرة لو اتسألت.",
       "ow": [
        null,
        "الـ Surveys لازم يتخطط لها برضه، بس الجملة دي نصيحة الـ interview <bdi dir=\"ltr\">(L7)</bdi> اللي بتقول:<span class=\"ltr\">\"Plan ahead and prepare your questions before the interview\"</span>وحل الطالب معلّم على الاختيار ده.",
        "الـ Observation مش موضوع الجملة دي. النصيحة المقتبسة من tips الـ interview: حضّر أسئلتك قبل الـ interview (L7).",
        "الإجابة موجودة في المحاضرة: tips الـ interview بتبدأ بـ <bdi dir=\"ltr\">\"Plan ahead and prepare your questions before the interview\"</bdi> <bdi dir=\"ltr\">(L7)</bdi>."
       ]
      },
      {
       "why": "اسمع كويس واكتب notes هما المفتاحين. و(b) عكس النصيحة الحقيقية.",
       "ow": [
        "الـ Listen well واحدة من الحاجتين الأساسيتين أثناء الـ interview، بس الـ take notes هي التانية، فالإجابة الكاملة \"a & c\" (L7).",
        "ده عكس النصيحة الحقيقية: المحاضرة بتقول <b>سيب</b> شوية وقت بين الـ interviews (L7, Tips for a good interview).",
        "الـ Take notes واحدة من الحاجتين الأساسيتين، بس الـ listening well هي التانية، فالإجابة الكاملة \"a & c\" (L7).",
        null
       ]
      },
      {
       "why": "أوصاف اللي بنعملهم interview بتشرح ليه وإزاي الحاجات بتحصل، وده تعريف المحاضرة للـ qualitative data؛ أما الـ quantitative data فرقمية (زي الـ measures والـ counts) (L5, Types by WHAT).",
       "ow": [
        "الـ Quantitative data رقمية (زي الـ measures والـ counts). أوصاف اللي بنعملهم interview بتشرح ليه وإزاي، فهي qualitative (L5).",
        null,
        "الـ \"Average data\" مش نوع research data. حسب الـ WHAT، الـ data يا quantitative (أرقام) يا qualitative (ليه وإزاي) بس (L5).",
        "الـ \"Gathering data\" مجرد تجميع data، مش نوع data. الأوصاف اللي جاية من الـ interviews دي qualitative data (L5)."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "جدول المقارنة في L5.",
       "ans": "الـ Primary إنت اللي بتجمعه، زي الـ surveys والـ focus groups والـ interviews والـ observations والـ experiments؛ وهو specific لاحتياجاتك وإنت متحكم في الـ quality؛ بيكلّف أكتر وبياخد وقت أطول.<br>الـ Secondary حد تاني جمعه، زي الـ data الموجودة والكتب والـ journals؛ رخيص وسريع؛ ممكن يكون قديم أوي أو مش specific كفاية.<br>والاتنين ممكن يبقوا qualitative أو quantitative."
      },
      {
       "why": "ده تمرين L6. والـ labels بتاعة إجاباته كانت:<span class=\"ltr\">ambiguous scale, changing number of options, reversing scale, leading questions, yes/no questions</span>",
       "ans": "السؤال <b>(i)</b>: ده <b>سؤال <bdi dir=\"ltr\">yes/no</bdi></b> (مش expressive). استخدم ranges:<span class=\"ltr\">\"In the past seven days, how much time have you spent on social media? 0 / &lt;1 / 1-2 / 3-5 / 6-9 / 10+ hours\"</span>السؤال <b>(ii)</b>: ده <b>Leading question</b>: بيفترض إن الشخص بيحب التمرين. اسأل <bdi dir=\"ltr\">\"How do you feel about exercising?\"</bdi> أو اسأل الأول هو بيتمرن ولا لأ.<br>السؤال <b>(iii)</b>: ده <b>Loaded question</b>: كلمة <bdi dir=\"ltr\">\"wasted\"</bdi> فيها حكم. استخدم <bdi dir=\"ltr\">\"spent\"</bdi>.<br>السؤال <b>(iv)</b>: ده <b>Scale مش واضح / معكوس</b>: إن <bdi dir=\"ltr\">1&nbsp;=&nbsp;\"a lot\"</bdi> ماشي عكس الاتجاه المعتاد من الصغير للكبير، والـ scale من 4 نقط مفيهوش نص محايد.<br>السؤال <b>(v)</b>: هنا <b>عدد الـ options بيتغير</b> (6 هنا ضد 4 في iv) و<b>اتجاه الـ scale معكوس</b> مقارنة بـ (iv). خلي طول الـ scale واتجاهه ثابتين في الـ survey كله."
      },
      {
       "why": "الـ <bdi dir=\"ltr\">L7 slide 4</bdi>، وهي كمان الإجابة الرسمية.",
       "ans": "خطط من بدري وجهّز أسئلتك قبل الـ interview.<br>أثناء الـ interview، فيه مفتاحين للنجاح:<br>• اسمع كويس: الـ user هو اللي المفروض يتكلم أغلب الوقت.<br>• اكتب notes: واحد يسأل والتاني يكتب (الـ audio recording مش كفاية)؛ اكتب المشاعر وردود الفعل ونبرة الصوت.<br>سيب شوية وقت بين الـ interviews."
      },
      {
       "why": "الـ <bdi dir=\"ltr\">L9 slides 5–6</bdi>.",
       "ans": "• الـ Lo-fi prototypes أسرع وأسهل وأرخص في إنك تعملها.<br>• الـ Hi-fi مش عملي في الأول لأن القرارات عن تفاصيل كتير لسه متاخدتش.<br>• الناس بتبقى مستعدة تتكلم أكتر بكتير لما تديهم sketch من حاجة شكلها خلصان.<br>• بيقول Konstan إن الـ prototype اللي باين إنه بمجهود قليل (مرسوم بالإيد) بيطلّع constructive feedback أهم وأكتر.<br>• التفاصيل الكتير بتخلي الناس تدّي feedback في مستوى أقل من المطلوب.<br>• نصيحة Google: في الأول اعرض أفكار high-level؛ وبعدين ركّز على التفاصيل زي شاشات الـ app."
      }
     ]
    },
    {
     "items": [
      {
       "why": "الإجابة الرسمية (L9 slide 13). لو زوّدت الـ 4 purposes تاخد الدرجة كاملة.",
       "ans": "رسم تخطيطي (schematic) للهيكل الأساسي لشاشة في system.<br>• معمول بخطوط وأشكال بسيطة (مستطيلات، دواير…) مع شوية text؛ والخطوط شكلها كأنها معمولة من سلوك (wires).<br>• مفيهوش ألوان ولا font styles عن قصد، عشان نركز على الـ structure.<br>• الـ Wireframe يعني هيكل (skeleton) فيه placeholders."
      },
      {
       "why": "الممتحنين بيدّوا درجات على تطبيق guidelines بأساميها من L9–L10. اكتب جنب كل قرار القاعدة اللي ماشي عليها.",
       "ans": "<b>الـ Research الأول:</b> مين بيشتري (الأعمار والأجهزة، وهل الموبايلات low-end؟) وأهم الـ tasks بتاعتهم، زي الـ search والـ compare والـ buy والـ track order، ودول الـ <b>red routes</b>.<br><b>الـ Home (above the fold):</b> فيها logo فوق على الشمال وبيودّي للـ home؛ وفيها search bar؛ والـ category chips؛ والـ banner للعروض؛ والـ tab bar تحت فيه:<span class=\"ltr\">Home · Categories · Cart · Orders · Account</span><b>قايمة المنتجات:</b> grid cards (فيها صورة واسم وسعر و rating) مع filters و sort؛ و breadcrumbs بتوري الـ user هو فين، زي:<span class=\"ltr\">Home › Men › Shoes</span><b>صفحة المنتج:</b> صور، سعر، اختيار المقاس/اللون؛ الـ <bdi dir=\"ltr\">primary CTA \"Add to cart\"</bdi> باين أكتر و<bdi dir=\"ltr\">\"Add to wishlist\"</bdi> يكون secondary.<br><b>الـ Checkout</b> path ثابت، فاستخدم <b>progress bar</b>:<span class=\"ltr\">Cart → Shipping → Payment → Confirm</span>عنوان و card محفوظين (remove repetitive actions)، و <bdi dir=\"ltr\">hints/formats</bdi> في الـ fields، والـ errors جنب الـ field.<br><b>الـ Confirmation page</b> فيها رقم الأوردر والـ tracking.<br><b>القواعد الـ visual:</b> الـ palette من 3 ألوان، والـ background بسيط، والتجميع بـ frames، والـ alerts ثابتة، وحالات الـ <bdi dir=\"ltr\">hover/press</bdi> واضحة، والـ Cancel على اليمين ومش لافت للنظر.<br><b>الـ Process:</b> الخطوات بالترتيب، مع 5+ versions لكل شاشة، والـ test بيبقى مع الـ users:<span class=\"ltr\">paper wireframes → feedback → Figma hi-fi → test → iterate</span>"
      }
     ]
    }
   ]
  }
 ]
};

// Midterm 2026/2027 (papers/hci.js): the exam, and its lecture-quiz copies spliced in after each lecture's own items, before the summary items.
AR.hci.exams.push({
 "sections": [
  {
   "items": [
    {
     "why": "المحاضرة 6 بتدّي ست مبادئ للـ survey questions الكويسة: Clear وConcise وSpecific وExpressive وUnbiased وUsable. الصياغة الواضحة والمحايدة هي اتنين منهم: تحط labels للـ scales، ومفيش ranges متداخلة، ومفيش leading questions <bdi dir=\"ltr\">(L6)</bdi>.",
     "ow": [
      "المحاضرة بتقول سيب الأسئلة اللي ممكن تكون open-ended مفتوحة، مش إن كل الأسئلة تبقى مفتوحة. وكمان بتنصح بالـ ranges ودرجات الموافقة <bdi dir=\"ltr\">(L6, Be Expressive)</bdi>.",
      null,
      "إن كل الأسئلة تبقى إجبارية مش من الست مبادئ. لما تجبر الناس يجاوبوا بيسيبوا الـ survey أو يجاوبوا أي حاجة (ممارسة عامة، مش في السلايدز).",
      "ده ضد Be Concise: اسأل بلغة بسيطة. الأسئلة اللي المستخدم مش فاهمها بتطلّع إجابات غلط <bdi dir=\"ltr\">(L6)</bdi>."
     ]
    },
    {
     "why": "الـ Google Design Sprint (Knapp et al., 2016): <bdi dir=\"ltr\">Unpack → Sketch → Decide → Prototype → Test</bdi> وبعدين iterate. في Decide الفريق بيختار أحسن فكرة من اللي اترسموا في الخطوة اللي قبلها، ودي اللي بيعملها prototype بعد كده <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      "الاختبار هو الخطوة الخامسة، Test <bdi dir=\"ltr\">(L2)</bdi>.",
      null,
      "بناء الـ prototype هو الخطوة الرابعة، Prototype، وبتيجي بعد Decide <bdi dir=\"ltr\">(L2)</bdi>.",
      "فهم المشكلة والمستخدمين بيبقى في أول خطوة، Unpack <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "الـ HCI قايم على تصميم منتجات تفاعلية الناس تعرف تستخدمها: الـ usability <bdi dir=\"ltr\">(L1)</bdi>، والـ user interface والـ user experience <bdi dir=\"ltr\">(L5)</bdi>. الـ machine learning مجال تاني في علوم الحاسب؛ ممكن المنتج يستخدمه، بس مش من العوامل الأساسية في الـ HCI.",
     "ow": [
      null,
      "الـ UI عامل أساسي: شكل الشاشة وإحساسها والتفاعل معاها <bdi dir=\"ltr\">(L5)</bdi>.",
      "الـ UX عامل أساسي: التجربة الكاملة للمستخدم مع المنتج <bdi dir=\"ltr\">(L5)</bdi>.",
      "الـ usability عامل أساسي: سهل تتعلمه، فعّال، وتجربته ممتعة <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "الـ perception هو إزاي المعلومة بتتاخد من العالم وتتحول لتجربة <bdi dir=\"ltr\">(L3)</bdi>. إنك تشوف وش وتعرف إنه حد تعرفه بيبدأ من هنا. المحاضرة 4 بتستخدم نفس المثال للـ memory، بس الـ memory مش من الاختيارات.",
     "ow": [
      "الـ planning ده reflective cognition: تفكر تعمل إيه وإيه النتايج <bdi dir=\"ltr\">(L4)</bdi>. التعرف على وش حاجة سريعة وتلقائية.",
      "الـ problem-solving كمان reflective cognition <bdi dir=\"ltr\">(L4)</bdi>. مفيش مشكلة بتحلها لما تعرف وش.",
      null,
      "الـ decision-making معناه تختار بين اختيارات <bdi dir=\"ltr\">(L4)</bdi>. التعرف على وش مفيهوش اختيار."
     ]
    },
    {
     "why": "الـ decision-making من مجموعة الـ reflective cognition مع الـ problem-solving والـ planning والـ reasoning: تفكر تعمل إيه، وإيه الاختيارات، وإيه النتايج، وبعدين تختار واحد <bdi dir=\"ltr\">(L4)</bdi>.",
     "ow": [
      "حفظ الكلمات ده memory وlearning، عمليات معرفية تانية <bdi dir=\"ltr\">(L3, L4)</bdi>.",
      null,
      "النسيان عيب في الـ memory، مش طريقة للقرار <bdi dir=\"ltr\">(L4)</bdi>.",
      "تجاهل المشاكل عكس الـ problem-solving والـ decision-making."
     ]
    },
    {
     "why": "في الـ lifecycle بتاع الـ interaction design، تقييم الـ prototype مع مستخدمين حقيقيين بيوريك التصميم بيلبّي احتياجاتهم ولا لأ وفين محتاج يتغير. والعملية iterative: تصميم، prototype، تقييم، وإعادة تصميم. وخطوة Test في الـ Design Sprint بتعمل نفس الحاجة <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      "معكوسة: الاختبار موجود عشان تلاقي تحسينات للـ iteration الجاية <bdi dir=\"ltr\">(L2)</bdi>.",
      null,
      "معكوسة: لما تكتشف المشاكل بدري على prototype رخيص بتوفّر فلوس بعدين.",
      "المستخدمين بيدّوا feedback؛ والمصممين لسه هما اللي بياخدوا قرارات التصميم."
     ]
    },
    {
     "why": "جدول \"What skills do you need?\" في المحاضرة 5 بيحط مهارات الـ UX: user research وproblem-solving وinformation architecture وuser flows وjourney maps وwireframing وusability testing <bdi dir=\"ltr\">(L5)</bdi>.",
     "ow": [
      null,
      "الـ visual design مهارة UI في نفس الجدول <bdi dir=\"ltr\">(L5)</bdi>.",
      "الـ color theory مهارة UI في نفس الجدول <bdi dir=\"ltr\">(L5)</bdi>.",
      "الـ layout and composition مهارة UI في نفس الجدول <bdi dir=\"ltr\">(L5)</bdi>."
     ]
    },
    {
     "why": "المحاضرة 1 بتعدّد الـ academic disciplines اللي بتساهم في الـ interaction design. الـ psychology والـ cognitive science هما اللي بيدرسوا الناس بتفكر إزاي: attention وperception وmemory وlearning وdecision-making <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الـ informatics عن المعلومات وإزاي الأنظمة بتعالجها، مش تفكير الإنسان.",
      "الـ engineering عن بناء الأنظمة التقنية.",
      null,
      "الـ industrial design من الـ design practices، عن شكل واستخدام المنتجات المادية <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "العمليات المعرفية في المحاضرة 3: attention وperception وmemory وlearning وreading/speaking/listening وproblem-solving/planning/reasoning/decision-making. والـ attention أولهم <bdi dir=\"ltr\">(L3)</bdi>.",
     "ow": [
      null,
      "التنفس عملية جسمانية، مش عقلية.",
      "الدورة الدموية عملية جسمانية، مش عقلية.",
      "الهضم عملية جسمانية، مش عقلية."
     ]
    },
    {
     "why": "الـ pie chart في المحاضرة 1، \"The three parts of HCI\"، بيحط computer graphics وoperating system وprogramming language تحت Computer <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الـ Interaction فيه interaction design بس في الـ pie chart <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ Human فيه communication theory وindustrial design وsocial science وcognitive psychology وhuman factors <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ cognitive psychology مش component؛ ده واحد من العناصر تحت Human <bdi dir=\"ltr\">(L1)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ pie chart في المحاضرة 1، \"The three parts of HCI\"، بيحط communication theory تحت Human، مع industrial design وsocial science وcognitive psychology وhuman factors <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الـ Computer فيه computer graphics وoperating system وprogramming language <bdi dir=\"ltr\">(L1)</bdi>.",
      null,
      "ده الاختيار اللي بيخدع، بس في الـ pie chart الـ Interaction فيه interaction design بس <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ Programming مش component؛ الـ programming language واحد من العناصر تحت Computer <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "الـ pie chart في المحاضرة 1 بيحط operating system تحت Computer، مع computer graphics وprogramming language <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الـ communication theory تحت Human في الـ pie chart <bdi dir=\"ltr\">(L1)</bdi>.",
      null,
      "الـ human factors تحت Human <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ social science تحت Human <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "المحاضرة 2 بتحط الـ interviews والـ participant observations تحت الـ primary research، يعني بحث بتعمله بنفسك مع مستخدمين حقيقيين. المستخدمين نادرًا ما يعرفوا إيه الممكن، فلما تتفرج عليهم وهما شغالين بتشوف مشاكل عمرهم ما هيقولوها، والـ interview بيخليك تسأل «ليه» <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      "التخمين هو اللي الـ user research جاي يشيله: تخمين المصممين كتير بيطلع غلط <bdi dir=\"ltr\">(L2)</bdi>.",
      "اختيار ألوان عشوائي ده visual design من غير تخطيط ومبيقولش حاجة عن احتياجات المستخدم.",
      null,
      "متأخر أوي: الاحتياجات لازم تتعرف قبل التصميم، في الـ foundational research <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "في المحاضرة 1: الـ HCI هو التفاعل بين المستخدم والكمبيوتر، أو العلاقة بين المستخدمين والأنظمة. بيدرس الإنسان، والتقنيات اللي بتحسّن تفاعله مع الكمبيوتر، وطرق المستخدمين وتفضيلاتهم والصعوبات اللي بتقابلهم <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "ده computer engineering؛ الـ HCI عن الناس وهي بتستخدم الأنظمة، مش السرعة <bdi dir=\"ltr\">(L1)</bdi>.",
      "ده networking أو distributed systems، ومفيش إنسان في الصورة.",
      null,
      "مش هدف للـ HCI؛ بالعكس، هو عايز أنظمة أبسط وأسهل."
     ]
    },
    {
     "why": "في حالة Office في المحاضرة 1، الـ menus والـ toolbars كانت مليانة لدرجة إن الناس حسّت إنها مش متحكمة؛ والـ adaptive menus عرضت قايمة قصيرة بالأوامر اللي غالبًا هتستخدمها. الاختيارات القليلة أسهل تتقري وتتفكر، وده مربوط كمان بـ Miller's 7 ± 2 في المحاضرة 4 <bdi dir=\"ltr\">(L1, L4)</bdi>.",
     "ow": [
      "التقليل معناه تعرض اختيارات أقل، مش صفر. الـ adaptive menus خلّت كل الأوامر موجودة وعرضت المتوقع الأول <bdi dir=\"ltr\">(L1)</bdi>.",
      null,
      "بالعكس: الـ menus المزحومة هي اللي بتلخبط، والتقليل بيقلل اللخبطة <bdi dir=\"ltr\">(L1)</bdi>.",
      "عدد عناصر الـ menu مبيغيرش حجم الشاشة؛ السبب هو محدودية ذاكرة وانتباه المستخدم."
     ]
    },
    {
     "why": "الرسمة في المحاضرة 1 للمجالات اللي حوالين الـ interaction design بتحط Human Factors (HF) في الـ Interdisciplinary Fields (أسهم في الاتجاهين مع الـ ID)، مع cognitive engineering وHCI وcognitive ergonomics وCSCW وinformation systems <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      null,
      "الـ Design Practices هي graphic design وproduct design وartist-design وindustrial design وfilm industry <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ film industry عنصر واحد تحت Design Practices، مش category <bdi dir=\"ltr\">(L1)</bdi>.",
      "ده الفخ: الـ HF بياخد من الـ ergonomics والـ psychology والـ engineering، بس الرسمة بتحطه مع الـ interdisciplinary fields مش الـ academic disciplines <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "في الـ Google Design Sprint (<bdi dir=\"ltr\">Unpack → Sketch → Decide → Prototype → Test</bdi> وبعدين iterate)، الـ Test بييجي بعد الـ Prototype على طول: الـ prototype بيتعرض على مستخدمين حقيقيين عشان تاخد الـ feedback بتاعهم للدورة الجاية. والـ process بتاع Google بيخلص بنفس الطريقة: «Evaluate: test with real users» <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      "توليد الأفكار هو خطوة Sketch <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ business plan مش خطوة في أي lifecycle model في المحاضرة.",
      "اختيار الفريق بيحصل قبل الـ sprint، مش في مرحلة منه.",
      null
     ]
    },
    {
     "why": "التصميم iterative: الـ Design Sprint ماشي <bdi dir=\"ltr\">Unpack → Sketch → Decide → Prototype → Test</bdi> وبعدين iterate، والـ lifecycle بتاع Joyner (need finding، design alternatives، prototyping، evaluation) برضه دايرة. الـ feedback السلبي هو اللي الدورة الجاية بتستخدمه عشان تصلّح التصميم <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      "الـ feedback السلبي على prototype حاجة عادية؛ ده input للـ iteration الجاية، مش سبب تلغي المشروع <bdi dir=\"ltr\">(L2)</bdi>.",
      "كده بتلغي فايدة الاختبار: هتنزّل حاجة المستخدمين وضّحوا إنها مش نافعة معاهم.",
      "ده ضد الـ user-centered design، اللي بياخد احتياجات المستخدم في الاعتبار في كل خطوة <bdi dir=\"ltr\">(L2)</bdi>.",
      null
     ]
    },
    {
     "why": "المحاضرة 2 بتعرّف الـ user-centered design إنه تصميم بياخد احتياجات المستخدم في الاعتبار في كل خطوة، وبتقول إن الـ simple lifecycle model (requirements، alternatives، prototype، evaluate) مثال عليه <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      null,
      "ده بيبدأ من منتج منافس، مش من المستخدمين بتوعك، واحتياجاتهم ممكن تختلف.",
      "الـ user-centered design قايم على التقييم مع المستخدمين؛ من غير اختبار عمرك ما هتتأكد إن التصميم مناسب ليهم <bdi dir=\"ltr\">(L2)</bdi>.",
      "بالعكس: كده المطوّر هو اللي في المركز مش المستخدم."
     ]
    },
    {
     "why": "المحاضرة 3: الـ attention بيخلينا نركّز على المعلومة اللي ليها علاقة باللي بنعمله <bdi dir=\"ltr\">(L3)</bdi>.",
     "ow": [
      "اتخاذ القرار عملية تانية، مع الـ problem-solving والـ planning والـ reasoning <bdi dir=\"ltr\">(L3, L4)</bdi>.",
      "تخزين المعلومة ده memory <bdi dir=\"ltr\">(L4)</bdi>.",
      "النسيان عيب في الـ memory، مش attention <bdi dir=\"ltr\">(L4)</bdi>.",
      null
     ]
    },
    {
     "why": "العملية المعرفية السادسة في المحاضرة 3 هي problem-solving وplanning وreasoning وdecision-making. اختيار الإجابة معناه توزن الاختيارات وتختار واحد، والمحاضرة 4 بتسمي ده reflective cognition <bdi dir=\"ltr\">(L3, L4)</bdi>.",
     "ow": [
      null,
      "النوم حالة جسمانية، مش عملية معرفية.",
      "التنفس عملية جسمانية، مش معرفية.",
      "الهضم عملية جسمانية، مش معرفية."
     ]
    },
    {
     "why": "المحاضرة 2: المستخدمين نادرًا ما يعرفوا إيه الممكن، فاستكشف الـ problem space، واعرف مين المستخدمين، وادرس أنشطتهم عشان تشوف إيه ممكن يتحسّن. غير كده ممكن تعمل حل كويس لمشكلة غلط. وعشان كده الـ sprint بيبدأ بـ Unpack ودورة Joyner بتبدأ بـ need finding <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      "البحث عشان تفهم المستخدمين، مش تقلّلهم؛ منتجات كتير معمولة لـ «everybody» <bdi dir=\"ltr\">(L2)</bdi>.",
      "البحث بيزوّد خطوة في الأول؛ بيوفّر إعادة شغل بعدين بس مبيخلّصش حاجة على طول.",
      null,
      "البحث مش بديل للاختبار؛ الدورة لسه بتخلص بـ Test/Evaluate وبتعيد <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "العمليات المعرفية في المحاضرة 3 هي attention وperception وmemory وlearning وreading/speaking/listening وproblem-solving/planning/reasoning/decision-making. الهضم مش في القايمة؛ ده عملية جسمانية <bdi dir=\"ltr\">(L3)</bdi>.",
     "ow": [
      null,
      "الـ learning عملية معرفية، رقم 4 في القايمة <bdi dir=\"ltr\">(L3)</bdi>.",
      "الـ attention عملية معرفية، رقم 1 في القايمة <bdi dir=\"ltr\">(L3)</bdi>.",
      "الـ memory عملية معرفية، رقم 3 في القايمة <bdi dir=\"ltr\">(L3)</bdi>."
     ]
    },
    {
     "why": "المحاضرة 1: النهارده نجاح أي نظام محتاج تصميم user-centric مركّز على الـ usability وuser experience لطيفة وسلسة؛ والـ HCI هدفه منتجات usable. والمحاضرة 2 بتقول ركّز على أهداف الناس والـ usability والـ user experience goals <bdi dir=\"ltr\">(L1, L2)</bdi>.",
     "ow": [
      "بالعكس: الـ HCI بيخلي الأنظمة أسهل؛ في حالة Office الـ menus المزحومة خلّت الناس تحس إنها مش متحكمة <bdi dir=\"ltr\">(L1)</bdi>.",
      null,
      "كفاءة الماكينة كانت تركيز الأنظمة القديمة اللي تجاهلت الـ usability؛ الـ HCI عن المستخدم <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ security مجال تاني، مش الهدف الأساسي للـ HCI."
     ]
    },
    {
     "why": "الـ reasoning في مجموعة الـ problem-solving والـ planning والـ reasoning والـ decision-making، ودول فيهم reflective cognition: تفكر تعمل إيه، وإيه الاختيارات، وإيه النتايج <bdi dir=\"ltr\">(L3, L4)</bdi>. النوتس مبتعرّفش الـ reasoning لوحده؛ و«التفكير المنطقي» هو معناه المعروف.",
     "ow": [
      "الجري نشاط جسماني، مش عملية معرفية.",
      "النوم حالة جسمانية؛ مبتفكرش بالمنطق وإنت نايم.",
      "السمع perception بالحواس: بياخد المعلومة، والـ reasoning هو اللي بيشتغل عليها <bdi dir=\"ltr\">(L3)</bdi>.",
      null
     ]
    },
    {
     "why": "المحاضرة 4: الـ problem-solving والـ planning والـ reasoning والـ decision-making كلهم فيهم reflective cognition، يعني تفكر تعمل إيه، وإيه الاختيارات، وإيه النتايج. وهي عمليات واعية، وكتير بتستخدم نقاش وأدوات زي الخرايط والكتب والورقة والقلم <bdi dir=\"ltr\">(L4)</bdi>.",
     "ow": [
      "حركة جسمانية، مش تفكير.",
      "دي الحواس، وبتتبع الـ perception: بتاخد المعلومة، مش تفكير عالي المستوى <bdi dir=\"ltr\">(L3)</bdi>.",
      null,
      "وظايف جسمانية أساسية، مش عمليات معرفية."
     ]
    },
    {
     "why": "قاعدة Miller (1956) بتاعة 7 ± 2: الذاكرة الفورية محدودة جدًا، واتطبقت في الـ interaction design لما نحدد نعرض كام اختيار. السلايد بتسأل هل نحط 7 tabs بس فوق صفحة الويب؛ والـ 7 بس هي اللي جوه 7 ± 2 <bdi dir=\"ltr\">(L4)</bdi>.",
     "ow": [
      null,
      "الـ 15 أكتر بكتير من 9، أعلى حد في 7 ± 2 <bdi dir=\"ltr\">(L4)</bdi>.",
      "السلايد بتسأل عن 7 bullets بالكتير؛ و20 تقريبًا تلات أضعاف <bdi dir=\"ltr\">(L4)</bdi>.",
      "السلايد بتسأل عن 7 icons بس في الـ toolbar؛ و12 أكتر حتى من 9 <bdi dir=\"ltr\">(L4)</bdi>."
     ]
    },
    {
     "why": "المحاضرة 2، \"How to choose among alternatives\": قيّم الأفكار بالـ technical feasibility، والتقييم مع المستخدمين أو الزملاء (prototypes مش static documentation)، والـ quality thresholds، والـ usability والـ user experience goals هي اللي بتدّي المعايير. ودي خطوة Decide في الـ sprint <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      "الـ requirements هي معايير الاختيار؛ لو اتجاهلتها مفيش حاجة تختار على أساسها <bdi dir=\"ltr\">(L2)</bdi>.",
      null,
      "مستحيل بوقت وموارد محدودة، وبتتخطى خطوة الاختيار بين البدائل <bdi dir=\"ltr\">(L2)</bdi>.",
      "الاختيار الصح محتاج معلومات أكتر، زي التقييم مع المستخدمين أو الزملاء <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "الـ Google Design Sprint في المحاضرة 2 (Knapp et al., 2016) دايرة: <bdi dir=\"ltr\">Unpack → Sketch → Decide → Prototype → Test</bdi> وبعدين iterate. بيوصل من المشكلة لـ prototype متجرّب، والـ sprint قصير (خمس أيام في كتاب Knapp) <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      "الـ sprint بيروح من الـ sketches للـ prototype على طول؛ والمحاضرة 2 بتقول استخدم prototypes مش static documentation.",
      "آخر خطوة، Test، معمولة عشان تاخد feedback من المستخدمين <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ sketching والـ deciding شغل فريق؛ مفيش حاجة في الموديل بتلغي الشغل الجماعي.",
      null
     ]
    },
    {
     "why": "الـ pie chart في المحاضرة 1، \"The three parts of HCI\": Human (communication theory وindustrial design وsocial science وcognitive psychology وhuman factors)، وComputer (computer graphics وoperating system وprogramming language)، وInteraction (interaction design) <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "دي أنشطة تطوير؛ والـ programming language عنصر واحد تحت Computer <bdi dir=\"ltr\">(L1)</bdi>.",
      "دي أجزاء نظام كمبيوتر؛ ناقصها الإنسان والتفاعل <bdi dir=\"ltr\">(L1)</bdi>.",
      null,
      "دي مواد دراسية؛ الـ cognitive psychology عنصر تحت Human، والرياضيات مش موجودة في الرسمة <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    }
   ]
  }
 ]
});
AR.hci.lectures[1].quiz.splice(34, 0, ...[
 [
  "الـ informatics عن المعلومات وإزاي الأنظمة بتعالجها، مش تفكير الإنسان.",
  "الـ engineering عن بناء الأنظمة التقنية.",
  "صح. المحاضرة 1 بتعدّد الـ academic disciplines اللي بتساهم في الـ interaction design. الـ psychology والـ cognitive science هما اللي بيدرسوا الناس بتفكر إزاي: attention وperception وmemory وlearning وdecision-making <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ industrial design من الـ design practices، عن شكل واستخدام المنتجات المادية <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "الـ Interaction فيه interaction design بس في الـ pie chart <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ Human فيه communication theory وindustrial design وsocial science وcognitive psychology وhuman factors <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ cognitive psychology مش component؛ ده واحد من العناصر تحت Human <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. الـ pie chart في المحاضرة 1، \"The three parts of HCI\"، بيحط computer graphics وoperating system وprogramming language تحت Computer <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "الـ Computer فيه computer graphics وoperating system وprogramming language <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. الـ pie chart في المحاضرة 1، \"The three parts of HCI\"، بيحط communication theory تحت Human، مع industrial design وsocial science وcognitive psychology وhuman factors <bdi dir=\"ltr\">(L1)</bdi>.",
  "ده الاختيار اللي بيخدع، بس في الـ pie chart الـ Interaction فيه interaction design بس <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ Programming مش component؛ الـ programming language واحد من العناصر تحت Computer <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "الـ communication theory تحت Human في الـ pie chart <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. الـ pie chart في المحاضرة 1 بيحط operating system تحت Computer، مع computer graphics وprogramming language <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ human factors تحت Human <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ social science تحت Human <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "ده computer engineering؛ الـ HCI عن الناس وهي بتستخدم الأنظمة، مش السرعة <bdi dir=\"ltr\">(L1)</bdi>.",
  "ده networking أو distributed systems، ومفيش إنسان في الصورة.",
  "صح. في المحاضرة 1: الـ HCI هو التفاعل بين المستخدم والكمبيوتر، أو العلاقة بين المستخدمين والأنظمة. بيدرس الإنسان، والتقنيات اللي بتحسّن تفاعله مع الكمبيوتر، وطرق المستخدمين وتفضيلاتهم والصعوبات اللي بتقابلهم <bdi dir=\"ltr\">(L1)</bdi>.",
  "مش هدف للـ HCI؛ بالعكس، هو عايز أنظمة أبسط وأسهل."
 ],
 [
  "التقليل معناه تعرض اختيارات أقل، مش صفر. الـ adaptive menus خلّت كل الأوامر موجودة وعرضت المتوقع الأول <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. في حالة Office في المحاضرة 1، الـ menus والـ toolbars كانت مليانة لدرجة إن الناس حسّت إنها مش متحكمة؛ والـ adaptive menus عرضت قايمة قصيرة بالأوامر اللي غالبًا هتستخدمها. الاختيارات القليلة أسهل تتقري وتتفكر، وده مربوط كمان بـ Miller's 7 ± 2 في المحاضرة 4 <bdi dir=\"ltr\">(L1, L4)</bdi>.",
  "بالعكس: الـ menus المزحومة هي اللي بتلخبط، والتقليل بيقلل اللخبطة <bdi dir=\"ltr\">(L1)</bdi>.",
  "عدد عناصر الـ menu مبيغيرش حجم الشاشة؛ السبب هو محدودية ذاكرة وانتباه المستخدم."
 ],
 [
  "صح. الرسمة في المحاضرة 1 للمجالات اللي حوالين الـ interaction design بتحط Human Factors (HF) في الـ Interdisciplinary Fields (أسهم في الاتجاهين مع الـ ID)، مع cognitive engineering وHCI وcognitive ergonomics وCSCW وinformation systems <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ Design Practices هي graphic design وproduct design وartist-design وindustrial design وfilm industry <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ film industry عنصر واحد تحت Design Practices، مش category <bdi dir=\"ltr\">(L1)</bdi>.",
  "ده الفخ: الـ HF بياخد من الـ ergonomics والـ psychology والـ engineering، بس الرسمة بتحطه مع الـ interdisciplinary fields مش الـ academic disciplines <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "بالعكس: الـ HCI بيخلي الأنظمة أسهل؛ في حالة Office الـ menus المزحومة خلّت الناس تحس إنها مش متحكمة <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. المحاضرة 1: النهارده نجاح أي نظام محتاج تصميم user-centric مركّز على الـ usability وuser experience لطيفة وسلسة؛ والـ HCI هدفه منتجات usable. والمحاضرة 2 بتقول ركّز على أهداف الناس والـ usability والـ user experience goals <bdi dir=\"ltr\">(L1, L2)</bdi>.",
  "كفاءة الماكينة كانت تركيز الأنظمة القديمة اللي تجاهلت الـ usability؛ الـ HCI عن المستخدم <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ security مجال تاني، مش الهدف الأساسي للـ HCI."
 ],
 [
  "دي أنشطة تطوير؛ والـ programming language عنصر واحد تحت Computer <bdi dir=\"ltr\">(L1)</bdi>.",
  "دي أجزاء نظام كمبيوتر؛ ناقصها الإنسان والتفاعل <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. الـ pie chart في المحاضرة 1، \"The three parts of HCI\": Human (communication theory وindustrial design وsocial science وcognitive psychology وhuman factors)، وComputer (computer graphics وoperating system وprogramming language)، وInteraction (interaction design) <bdi dir=\"ltr\">(L1)</bdi>.",
  "دي مواد دراسية؛ الـ cognitive psychology عنصر تحت Human، والرياضيات مش موجودة في الرسمة <bdi dir=\"ltr\">(L1)</bdi>."
 ]
]);
AR.hci.lectures[2].quiz.splice(28, 0, ...[
 [
  "الاختبار هو الخطوة الخامسة، Test <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. الـ Google Design Sprint (Knapp et al., 2016): <bdi dir=\"ltr\">Unpack → Sketch → Decide → Prototype → Test</bdi> وبعدين iterate. في Decide الفريق بيختار أحسن فكرة من اللي اترسموا في الخطوة اللي قبلها، ودي اللي بيعملها prototype بعد كده <bdi dir=\"ltr\">(L2)</bdi>.",
  "بناء الـ prototype هو الخطوة الرابعة، Prototype، وبتيجي بعد Decide <bdi dir=\"ltr\">(L2)</bdi>.",
  "فهم المشكلة والمستخدمين بيبقى في أول خطوة، Unpack <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "معكوسة: الاختبار موجود عشان تلاقي تحسينات للـ iteration الجاية <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. في الـ lifecycle بتاع الـ interaction design، تقييم الـ prototype مع مستخدمين حقيقيين بيوريك التصميم بيلبّي احتياجاتهم ولا لأ وفين محتاج يتغير. والعملية iterative: تصميم، prototype، تقييم، وإعادة تصميم. وخطوة Test في الـ Design Sprint بتعمل نفس الحاجة <bdi dir=\"ltr\">(L2)</bdi>.",
  "معكوسة: لما تكتشف المشاكل بدري على prototype رخيص بتوفّر فلوس بعدين.",
  "المستخدمين بيدّوا feedback؛ والمصممين لسه هما اللي بياخدوا قرارات التصميم."
 ],
 [
  "التخمين هو اللي الـ user research جاي يشيله: تخمين المصممين كتير بيطلع غلط <bdi dir=\"ltr\">(L2)</bdi>.",
  "اختيار ألوان عشوائي ده visual design من غير تخطيط ومبيقولش حاجة عن احتياجات المستخدم.",
  "صح. المحاضرة 2 بتحط الـ interviews والـ participant observations تحت الـ primary research، يعني بحث بتعمله بنفسك مع مستخدمين حقيقيين. المستخدمين نادرًا ما يعرفوا إيه الممكن، فلما تتفرج عليهم وهما شغالين بتشوف مشاكل عمرهم ما هيقولوها، والـ interview بيخليك تسأل «ليه» <bdi dir=\"ltr\">(L2)</bdi>.",
  "متأخر أوي: الاحتياجات لازم تتعرف قبل التصميم، في الـ foundational research <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "توليد الأفكار هو خطوة Sketch <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ business plan مش خطوة في أي lifecycle model في المحاضرة.",
  "اختيار الفريق بيحصل قبل الـ sprint، مش في مرحلة منه.",
  "صح. في الـ Google Design Sprint (<bdi dir=\"ltr\">Unpack → Sketch → Decide → Prototype → Test</bdi> وبعدين iterate)، الـ Test بييجي بعد الـ Prototype على طول: الـ prototype بيتعرض على مستخدمين حقيقيين عشان تاخد الـ feedback بتاعهم للدورة الجاية. والـ process بتاع Google بيخلص بنفس الطريقة: «Evaluate: test with real users» <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "الـ feedback السلبي على prototype حاجة عادية؛ ده input للـ iteration الجاية، مش سبب تلغي المشروع <bdi dir=\"ltr\">(L2)</bdi>.",
  "كده بتلغي فايدة الاختبار: هتنزّل حاجة المستخدمين وضّحوا إنها مش نافعة معاهم.",
  "ده ضد الـ user-centered design، اللي بياخد احتياجات المستخدم في الاعتبار في كل خطوة <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. التصميم iterative: الـ Design Sprint ماشي <bdi dir=\"ltr\">Unpack → Sketch → Decide → Prototype → Test</bdi> وبعدين iterate، والـ lifecycle بتاع Joyner (need finding، design alternatives، prototyping، evaluation) برضه دايرة. الـ feedback السلبي هو اللي الدورة الجاية بتستخدمه عشان تصلّح التصميم <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "صح. المحاضرة 2 بتعرّف الـ user-centered design إنه تصميم بياخد احتياجات المستخدم في الاعتبار في كل خطوة، وبتقول إن الـ simple lifecycle model (requirements، alternatives، prototype، evaluate) مثال عليه <bdi dir=\"ltr\">(L2)</bdi>.",
  "ده بيبدأ من منتج منافس، مش من المستخدمين بتوعك، واحتياجاتهم ممكن تختلف.",
  "الـ user-centered design قايم على التقييم مع المستخدمين؛ من غير اختبار عمرك ما هتتأكد إن التصميم مناسب ليهم <bdi dir=\"ltr\">(L2)</bdi>.",
  "بالعكس: كده المطوّر هو اللي في المركز مش المستخدم."
 ],
 [
  "البحث عشان تفهم المستخدمين، مش تقلّلهم؛ منتجات كتير معمولة لـ «everybody» <bdi dir=\"ltr\">(L2)</bdi>.",
  "البحث بيزوّد خطوة في الأول؛ بيوفّر إعادة شغل بعدين بس مبيخلّصش حاجة على طول.",
  "صح. المحاضرة 2: المستخدمين نادرًا ما يعرفوا إيه الممكن، فاستكشف الـ problem space، واعرف مين المستخدمين، وادرس أنشطتهم عشان تشوف إيه ممكن يتحسّن. غير كده ممكن تعمل حل كويس لمشكلة غلط. وعشان كده الـ sprint بيبدأ بـ Unpack ودورة Joyner بتبدأ بـ need finding <bdi dir=\"ltr\">(L2)</bdi>.",
  "البحث مش بديل للاختبار؛ الدورة لسه بتخلص بـ Test/Evaluate وبتعيد <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "الـ requirements هي معايير الاختيار؛ لو اتجاهلتها مفيش حاجة تختار على أساسها <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. المحاضرة 2، \"How to choose among alternatives\": قيّم الأفكار بالـ technical feasibility، والتقييم مع المستخدمين أو الزملاء (prototypes مش static documentation)، والـ quality thresholds، والـ usability والـ user experience goals هي اللي بتدّي المعايير. ودي خطوة Decide في الـ sprint <bdi dir=\"ltr\">(L2)</bdi>.",
  "مستحيل بوقت وموارد محدودة، وبتتخطى خطوة الاختيار بين البدائل <bdi dir=\"ltr\">(L2)</bdi>.",
  "الاختيار الصح محتاج معلومات أكتر، زي التقييم مع المستخدمين أو الزملاء <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "الـ sprint بيروح من الـ sketches للـ prototype على طول؛ والمحاضرة 2 بتقول استخدم prototypes مش static documentation.",
  "آخر خطوة، Test، معمولة عشان تاخد feedback من المستخدمين <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ sketching والـ deciding شغل فريق؛ مفيش حاجة في الموديل بتلغي الشغل الجماعي.",
  "صح. الـ Google Design Sprint في المحاضرة 2 (Knapp et al., 2016) دايرة: <bdi dir=\"ltr\">Unpack → Sketch → Decide → Prototype → Test</bdi> وبعدين iterate. بيوصل من المشكلة لـ prototype متجرّب، والـ sprint قصير (خمس أيام في كتاب Knapp) <bdi dir=\"ltr\">(L2)</bdi>."
 ]
]);
AR.hci.lectures[3].quiz.splice(18, 0, ...[
 [
  "الـ planning ده reflective cognition: تفكر تعمل إيه وإيه النتايج <bdi dir=\"ltr\">(L4)</bdi>. التعرف على وش حاجة سريعة وتلقائية.",
  "الـ problem-solving كمان reflective cognition <bdi dir=\"ltr\">(L4)</bdi>. مفيش مشكلة بتحلها لما تعرف وش.",
  "صح. الـ perception هو إزاي المعلومة بتتاخد من العالم وتتحول لتجربة <bdi dir=\"ltr\">(L3)</bdi>. إنك تشوف وش وتعرف إنه حد تعرفه بيبدأ من هنا. المحاضرة 4 بتستخدم نفس المثال للـ memory، بس الـ memory مش من الاختيارات.",
  "الـ decision-making معناه تختار بين اختيارات <bdi dir=\"ltr\">(L4)</bdi>. التعرف على وش مفيهوش اختيار."
 ],
 [
  "صح. العمليات المعرفية في المحاضرة 3: attention وperception وmemory وlearning وreading/speaking/listening وproblem-solving/planning/reasoning/decision-making. والـ attention أولهم <bdi dir=\"ltr\">(L3)</bdi>.",
  "التنفس عملية جسمانية، مش عقلية.",
  "الدورة الدموية عملية جسمانية، مش عقلية.",
  "الهضم عملية جسمانية، مش عقلية."
 ],
 [
  "اتخاذ القرار عملية تانية، مع الـ problem-solving والـ planning والـ reasoning <bdi dir=\"ltr\">(L3, L4)</bdi>.",
  "تخزين المعلومة ده memory <bdi dir=\"ltr\">(L4)</bdi>.",
  "النسيان عيب في الـ memory، مش attention <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. المحاضرة 3: الـ attention بيخلينا نركّز على المعلومة اللي ليها علاقة باللي بنعمله <bdi dir=\"ltr\">(L3)</bdi>."
 ],
 [
  "صح. العملية المعرفية السادسة في المحاضرة 3 هي problem-solving وplanning وreasoning وdecision-making. اختيار الإجابة معناه توزن الاختيارات وتختار واحد، والمحاضرة 4 بتسمي ده reflective cognition <bdi dir=\"ltr\">(L3, L4)</bdi>.",
  "النوم حالة جسمانية، مش عملية معرفية.",
  "التنفس عملية جسمانية، مش معرفية.",
  "الهضم عملية جسمانية، مش معرفية."
 ],
 [
  "صح. العمليات المعرفية في المحاضرة 3 هي attention وperception وmemory وlearning وreading/speaking/listening وproblem-solving/planning/reasoning/decision-making. الهضم مش في القايمة؛ ده عملية جسمانية <bdi dir=\"ltr\">(L3)</bdi>.",
  "الـ learning عملية معرفية، رقم 4 في القايمة <bdi dir=\"ltr\">(L3)</bdi>.",
  "الـ attention عملية معرفية، رقم 1 في القايمة <bdi dir=\"ltr\">(L3)</bdi>.",
  "الـ memory عملية معرفية، رقم 3 في القايمة <bdi dir=\"ltr\">(L3)</bdi>."
 ]
]);
AR.hci.lectures[4].quiz.splice(19, 0, ...[
 [
  "حفظ الكلمات ده memory وlearning، عمليات معرفية تانية <bdi dir=\"ltr\">(L3, L4)</bdi>.",
  "صح. الـ decision-making من مجموعة الـ reflective cognition مع الـ problem-solving والـ planning والـ reasoning: تفكر تعمل إيه، وإيه الاختيارات، وإيه النتايج، وبعدين تختار واحد <bdi dir=\"ltr\">(L4)</bdi>.",
  "النسيان عيب في الـ memory، مش طريقة للقرار <bdi dir=\"ltr\">(L4)</bdi>.",
  "تجاهل المشاكل عكس الـ problem-solving والـ decision-making."
 ],
 [
  "الجري نشاط جسماني، مش عملية معرفية.",
  "النوم حالة جسمانية؛ مبتفكرش بالمنطق وإنت نايم.",
  "السمع perception بالحواس: بياخد المعلومة، والـ reasoning هو اللي بيشتغل عليها <bdi dir=\"ltr\">(L3)</bdi>.",
  "صح. الـ reasoning في مجموعة الـ problem-solving والـ planning والـ reasoning والـ decision-making، ودول فيهم reflective cognition: تفكر تعمل إيه، وإيه الاختيارات، وإيه النتايج <bdi dir=\"ltr\">(L3, L4)</bdi>. النوتس مبتعرّفش الـ reasoning لوحده؛ و«التفكير المنطقي» هو معناه المعروف."
 ],
 [
  "حركة جسمانية، مش تفكير.",
  "دي الحواس، وبتتبع الـ perception: بتاخد المعلومة، مش تفكير عالي المستوى <bdi dir=\"ltr\">(L3)</bdi>.",
  "صح. المحاضرة 4: الـ problem-solving والـ planning والـ reasoning والـ decision-making كلهم فيهم reflective cognition، يعني تفكر تعمل إيه، وإيه الاختيارات، وإيه النتايج. وهي عمليات واعية، وكتير بتستخدم نقاش وأدوات زي الخرايط والكتب والورقة والقلم <bdi dir=\"ltr\">(L4)</bdi>.",
  "وظايف جسمانية أساسية، مش عمليات معرفية."
 ],
 [
  "صح. قاعدة Miller (1956) بتاعة 7 ± 2: الذاكرة الفورية محدودة جدًا، واتطبقت في الـ interaction design لما نحدد نعرض كام اختيار. السلايد بتسأل هل نحط 7 tabs بس فوق صفحة الويب؛ والـ 7 بس هي اللي جوه 7 ± 2 <bdi dir=\"ltr\">(L4)</bdi>.",
  "الـ 15 أكتر بكتير من 9، أعلى حد في 7 ± 2 <bdi dir=\"ltr\">(L4)</bdi>.",
  "السلايد بتسأل عن 7 bullets بالكتير؛ و20 تقريبًا تلات أضعاف <bdi dir=\"ltr\">(L4)</bdi>.",
  "السلايد بتسأل عن 7 icons بس في الـ toolbar؛ و12 أكتر حتى من 9 <bdi dir=\"ltr\">(L4)</bdi>."
 ]
]);
AR.hci.lectures[5].quiz.splice(11, 0, ...[
 [
  "صح. الـ HCI قايم على تصميم منتجات تفاعلية الناس تعرف تستخدمها: الـ usability <bdi dir=\"ltr\">(L1)</bdi>، والـ user interface والـ user experience <bdi dir=\"ltr\">(L5)</bdi>. الـ machine learning مجال تاني في علوم الحاسب؛ ممكن المنتج يستخدمه، بس مش من العوامل الأساسية في الـ HCI.",
  "الـ UI عامل أساسي: شكل الشاشة وإحساسها والتفاعل معاها <bdi dir=\"ltr\">(L5)</bdi>.",
  "الـ UX عامل أساسي: التجربة الكاملة للمستخدم مع المنتج <bdi dir=\"ltr\">(L5)</bdi>.",
  "الـ usability عامل أساسي: سهل تتعلمه، فعّال، وتجربته ممتعة <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "صح. جدول \"What skills do you need?\" في المحاضرة 5 بيحط مهارات الـ UX: user research وproblem-solving وinformation architecture وuser flows وjourney maps وwireframing وusability testing <bdi dir=\"ltr\">(L5)</bdi>.",
  "الـ visual design مهارة UI في نفس الجدول <bdi dir=\"ltr\">(L5)</bdi>.",
  "الـ color theory مهارة UI في نفس الجدول <bdi dir=\"ltr\">(L5)</bdi>.",
  "الـ layout and composition مهارة UI في نفس الجدول <bdi dir=\"ltr\">(L5)</bdi>."
 ]
]);
AR.hci.lectures[6].quiz.splice(9, 0, ...[
 [
  "المحاضرة بتقول سيب الأسئلة اللي ممكن تكون open-ended مفتوحة، مش إن كل الأسئلة تبقى مفتوحة. وكمان بتنصح بالـ ranges ودرجات الموافقة <bdi dir=\"ltr\">(L6, Be Expressive)</bdi>.",
  "صح. المحاضرة 6 بتدّي ست مبادئ للـ survey questions الكويسة: Clear وConcise وSpecific وExpressive وUnbiased وUsable. الصياغة الواضحة والمحايدة هي اتنين منهم: تحط labels للـ scales، ومفيش ranges متداخلة، ومفيش leading questions <bdi dir=\"ltr\">(L6)</bdi>.",
  "إن كل الأسئلة تبقى إجبارية مش من الست مبادئ. لما تجبر الناس يجاوبوا بيسيبوا الـ survey أو يجاوبوا أي حاجة (ممارسة عامة، مش في السلايدز).",
  "ده ضد Be Concise: اسأل بلغة بسيطة. الأسئلة اللي المستخدم مش فاهمها بتطلّع إجابات غلط <bdi dir=\"ltr\">(L6)</bdi>."
 ]
]);

// Final revision practice questions (Arabic whys), appended in the same order as extra/hci.js
AR.hci.lectures["7"].extra = (AR.hci.lectures["7"].extra || []).concat([
 [
  "الاتنين بيسألوا أسئلة، بس المحاضرة بتقول إن عدد اللي بنعملهم interview أقل بكتير من اللي بنعملهم survey (L7, Interviews).",
  "صح. عدد الـ users اللي تقدر تعملهم interview أقل بكتير من الـ survey، لأن كل interview بياخد وقت الـ interviewer.",
  "معكوسة. الوصول لعدد كبير من الـ users بسرعة ده ميزة الـ surveys (L5, Surveys).",
  "الـ Interviews مش مقصورة على الأنظمة القديمة، والحد اللي المحاضرة بتقوله هو عدد الـ users (L7, Interviews)."
 ],
 [
  "عدد أقل مش معناه أرخص: الـ interviews أغلى لأنها synchronous ومحتاجة incentives (L7, Interviews).",
  "صح. الـ Interviews أغلى: الـ interviewer بيدّي وقت لكل واحد، واللي بنعملهم interview غالباً مستنيين مقابل."
 ],
 [
  "دي واحدة من الأسباب المكتوبة للفهم الأعمق (L7, Interviews).",
  "دي واحدة من الأسباب المكتوبة للفهم الأعمق (L7, Interviews).",
  "دي واحدة من الأسباب المكتوبة للفهم الأعمق (L7, Interviews).",
  "صح. دي ميزة الـ surveys. الـ Interviews بتوصل لعدد أقل بكتير."
 ],
 [
  "صح. الـ Synchronous معناها إن الـ interviewer بيقعد وقت مع كل interviewee، وده سبب من أسباب إن الـ interviews أغلى.",
  "الرد بعدين ده asynchronous، وده أسلوب الـ online surveys مش الـ interviews (L5, Surveys).",
  "ده وصف لـ group session، مش معنى الـ synchronous. المقصود وقت الـ interviewer مع كل شخص (L7, Interviews).",
  "مفيش حاجة automatic في الـ interview؛ فيه حد بيسأل وحد بياخد notes (L7, Tips for a good interview)."
 ],
 [
  "الـ Recall bias هو إن الذاكرة عن الماضي مش دقيقة. هنا الإجابة اتعملت أحسن من الحقيقة، وده reporting bias (L7, Challenges).",
  "صح. ادّت إجابة أحسن من الحقيقة، وده تعريف المحاضرة للـ reporting bias.",
  "الـ \"presentation of self\" مكتوبة كمشكلة في الـ group interviews، وده رد فردي عن عادتها هي (L7, Individuals vs groups).",
  "الـ leading question عيب في صياغة السؤال (L6). السؤال مدفعهاش لإجابة معينة، هي اللي جمّلت إجابتها (L7, Challenges)."
 ],
 [
  "ده الـ reporting bias. أما الـ recall bias فهو إجابات مش دقيقة عن حاجات حصلت زمان (L7, Challenges).",
  "صح. الـ Recall bias إجابات مش دقيقة عن أحداث فاتت، والإجابات الأحسن من الحقيقة اسمها reporting bias."
 ],
 [
  "دي أول تحدي في لستة المحاضرة (L7, Challenges).",
  "دي في لستة التحديات بتاعة المحاضرة (L7, Challenges).",
  "الـ Recall bias واحد من الـ biases الاتنين اللي المحاضرة بتسميهم تحديات (L7, Challenges).",
  "صح. العكس هو الصح: إجابات الـ interviews qualitative، وتحليل الـ qualitative data مش سهل."
 ],
 [
  "صح. دي أول تحدي المحاضرة بتذكره للـ data اللي بتيجي من الأسئلة.",
  "المحاضرة كاتبة ده بالظبط كتحدي (L7, Challenges)."
 ],
 [
  "صح. الـ Interviews بتسمح بالتفكير في الأحداث النادرة، وده حاجة الـ survey القصير صعب يمسكها.",
  "ممرضة واحدة مش users كتير؛ والوصول لعدد كبير ميزة الـ surveys (L5, Surveys).",
  "الـ Interviews هي الطريقة الأغلى مش الأرخص (L7, Interviews).",
  "الـ notes واحدة من المفتاحين أثناء الـ interview (L7, Tips for a good interview)."
 ],
 [
  "صح. دي أول سطر تحت الـ individuals، جنب الـ logistics الأسهل والـ privacy الأكتر.",
  "في الـ group الوقت بيتقسم على ناس كتير. والـ groups ميزتها feedback أكتر ونقاش (L7, Individuals vs groups).",
  "الجدول كاتبها تحت الـ individuals بس (L7, Individuals vs groups).",
  "الـ Surveys بتاخد وقت قليل مع كل شخص. والسطر ده في جدول الـ interviews تحت الـ individuals (L7, Individuals vs groups)."
 ],
 [
  "الـ Individual interviews بتدّي privacy أكتر، وده الوضع العكسي (L7, Individuals vs groups).",
  "صح. في الـ group الناس ممكن تهتم بشكلها قدام الباقيين بدل ما تجاوب بصراحة، والجدول كاتبها تحت الـ groups.",
  "المحاضرة كاتبة المشكلة دي في جدول الـ interviews تحت الـ groups (L7, Individuals vs groups).",
  "الـ Secondary research بيستخدم data حد تاني جمعها، فمفيش participants أصلاً (L2)."
 ],
 [
  "الـ feedback الأكتر ميزة للـ groups، بس المواضيع الحساسة محتاجة privacy، والـ groups مبتديهاش (L7, Individuals vs groups).",
  "النقاش ميزة للـ groups، بس المرضى ممكن يتحفظوا قدام غيرهم (\"presentation of self\") (L7, Individuals vs groups).",
  "صح. الـ privacy الأكتر للـ participants مكتوبة تحت الـ individual interviews.",
  "الـ Individual interviews مبتوصلش لـ users أكتر؛ هي بتاخد وقت أكتر مع كل participant (L7, Individuals vs groups)."
 ],
 [
  "صح. \"Easier to get more feedback\" أول ميزة مكتوبة تحت الـ groups.",
  "الجدول كاتب ده بالظبط كميزة للـ groups (L7, Individuals vs groups)."
 ],
 [
  "الأسئلة مكانتش المشكلة؛ المشكلة إن الـ sessions دخلت في بعض من غير فاصل (L7, Tips for a good interview).",
  "الـ Listening مفتاح أثناء الـ interview. ومشكلتها جاية من إنها مسابتش وقت بين الـ interviews (L7, Tips for a good interview).",
  "التحويل لـ groups مش نصيحة، ومش هيحل اللخبطة (L7, Tips for a good interview).",
  "صح. نصيحة المحاضرة إنك تسيب وقت بين الـ interviews."
 ],
 [
  "صح. دي أول نصيحة، و<bdi dir=\"ltr\">L5</bdi> بتزود إنك تكتب script للأسئلة قبل الـ interview.",
  "الوقت بين الـ interviews بيفيد بعد الـ session، والمشكلة هنا بدأت قبلها (L7, Tips for a good interview).",
  "الـ notes بتسجل اللي اتقال؛ مش هتجيب أسئلة متحضرتش أصلاً (L7, Tips for a good interview).",
  "دي مش نصيحة: <bdi dir=\"ltr\">L5</bdi> بتقول إن الـ script مش كتاب مقدس، فالتعديل مسموح. المشكلة إن مفيش خطة خالص (L5)."
 ],
 [
  "المحاضرة طالبة أكتر من بيانات الشخص: اكتب الـ emotions والـ reactions (L7, Tips for a good interview).",
  "صح. الـ notes لازم تمسك الـ emotions والـ reactions، وده سبب إن الـ audio recording مش كفاية.",
  "المحاضرة مش طالبة أوقات؛ طالبة الـ emotions والـ reactions (L7, Tips for a good interview).",
  "المحاضرة بتقول إن الـ audio recording مش كفاية (L7, Tips for a good interview)."
 ],
 [
  "صح. الـ Interviews بتسمح بأسئلة open-ended و\"why\" أكتر، ومعاها follow-ups.",
  "أسئلة الـ yes/no مقفولة، و<bdi dir=\"ltr\">L6</bdi> بتحذّر منها في الـ surveys كمان. الـ Interviews قيمتها في أسئلة \"why\" المفتوحة (L7, Interviews).",
  "الـ Rating scales بتدّي أرقام وده يناسب الـ surveys. الـ Interviews بتدوّر على الـ why (L7, Interviews).",
  "الـ Checkboxes أداة survey (L6, Be Expressive)، مش اللي بيدّي الـ interviews قيمتها (L7, Interviews)."
 ],
 [
  "مفيش حاجة في المحاضرة بتقول إن الـ design لازم يبقى وحش؛ الفكرة إن الـ design مش فن (L7, Design).",
  "العكس: الـ designers بيقولوا إن أغلبهم مش موهوبين في الرسم كمان (L7, Design).",
  "صح. ده بالظبط اللي المحاضرة بتنقله عن الـ designers.",
  "المحاضرة بتقول متقفلش الـ creativity؛ الموهبة والـ creativity ميزة (L7, Design)."
 ],
 [
  "الموهبة ميزة مش شرط: الـ interfaces الكويسة كفاية سهلة لو عارف الـ methods والـ techniques والـ principles الأساسية (L7, Design).",
  "صح. الـ designers بيقولوا إنهم غالباً مش موهوبين في الرسم؛ اتبع النصايح وابعد عن أكبر الأخطاء."
 ],
 [
  "صح. المحاضرة بتنقل عن Joyner إن \"design is very hard\".",
  "كلام Klemmer إن الـ interfaces العظيمة محتاجة creativity ضخمة وشغل، بس الكويسة كفاية سهلة بالـ methods الأساسية (L7, Design).",
  "الـ Miller ده بتاع حد الـ memory <bdi dir=\"ltr\">7&nbsp;±&nbsp;2</bdi> في <bdi dir=\"ltr\">L4</bdi>، مش جملة عن الـ design.",
  "الـ Tullis ده بتاع دراسة شاشات الفنادق والـ spacing في <bdi dir=\"ltr\">L3</bdi>، مش جملة عن الـ design."
 ],
 [
  "الـ survey بيدّي صورة واسعة من users كتير، والفريق محتاج عمق و\"why\" من عدد قليل (L7, Interviews).",
  "صح. الـ Interviews بتدّي فهم أعمق بأسئلة \"why\" والـ follow-ups مع users أقل.",
  "الـ Secondary research data حد تاني؛ مش هتشرح ليه الـ users دول بيسيبوا الـ feature دي (L2).",
  "إنك تعيد التصميم من غير ما تفهم الـ users ده أكبر غلطة عند Joyner (L8)."
 ],
 [
  "المحاضرة كاتبة العكس كتحدي: تحليل الـ qualitative data مش سهل (L7, Challenges).",
  "صح. تحليل الـ qualitative data مش سهل، وده واحد من تحديات الأسئلة."
 ],
 [
  "صح. الـ Recall bias (إجابات مش دقيقة عن الماضي) والـ reporting bias (إجابات أحسن من الحقيقة).",
  "دول مش في المحاضرة؛ هي بتسمي الـ recall والـ reporting bias (L7, Challenges).",
  "الـ Leading والـ loaded دول أسئلة survey فيها عيب من <bdi dir=\"ltr\">L6</bdi> (Be Unbiased)، مش الـ biases الاتنين بتوع <bdi dir=\"ltr\">L7</bdi>.",
  "الـ Recall bias صح، بس التاني اسمه reporting bias (L7, Challenges)."
 ],
 [
  "صح. المحاضرة كاتبة المساحة لأسئلة الـ follow-up مع أسئلة \"why\" المفتوحة والتفكير في الأحداث النادرة.",
  "أسئلة الـ follow-up مكتوبة كسبب للفهم الأعمق (L7, Interviews)."
 ],
 [
  "المفتاحين أثناء الـ interview هما اسمع كويس وخد notes. وسيب وقت ده نصيحة لوحدها لما بين الـ interviews (L7, Tips for a good interview).",
  "صح. المفتاحين أثناء الـ interview هما اسمع كويس وخد notes، والوقت ده لما بين الـ interviews."
 ]
]);
AR.hci.lectures["8"].extra = (AR.hci.lectures["8"].extra || []).concat([
 [
  "الاتنين متبدلين. التصميم من غير ما تفهم الـ users أو الـ task هو الأكبر (L8, Biggest mistakes).",
  "ولا واحدة منهم من غلطتين Joyner، والمحاضرة عايزة alternatives أكتر ما تقدر (L8, Design alternatives).",
  "صح. ده ترتيب Joyner.",
  "الألوان والـ fonts تفاصيل؛ وأخطاء Joyner عن الـ users والـ tasks والأفكار (L8, Biggest mistakes)."
 ],
 [
  "الـ <bdi dir=\"ltr\">40</bdi> فكرة المختلفة بتبعد عن الغلطة التانية، بس إنهم مكلموش users ده أكبر غلطة (L8, Biggest mistakes).",
  "صح. التصميم من غير فهم الـ users أو الـ task أكبر غلطة، والأفكار الكتير المختلفة بتبعد عن التانية.",
  "الغلطة التانية هي الثبات على فكرة أو genre واحد بدري، والـ <bdi dir=\"ltr\">40</bdi> فكرة المختلفة عكسها (L8, Biggest mistakes).",
  "هم جربوا أفكار كتير مختلفة، فمثبتوش بدري (L8, Biggest mistakes)."
 ],
 [
  "هم فهموا الـ users والـ task الأول، فبعدوا عن أكبر غلطة (L8, Biggest mistakes).",
  "الـ <bdi dir=\"ltr\">30</bdi> فكرة المختلفة عكس الثبات على فكرة واحدة بدري (L8, Biggest mistakes).",
  "عملوا user research وجربوا أفكار كتير، وده بيبعد عن الاتنين (L8, Biggest mistakes).",
  "صح. فهم الـ users والـ task الأول بيبعد عن أكبر غلطة، والأفكار الكتير المختلفة بتبعد عن التانية."
 ],
 [
  "صح. الغلطة فكرة واحدة أو genre واحد من الأفكار، فلو عندك نسخ كتير من نفس النوع برضه غلطة.",
  "الألوان تفاصيل شكلية؛ والغلطة عن أنواع الأفكار (L8, Biggest mistakes).",
  "عدم فهم الـ users ده الغلطة الأولى، مش جزء من التانية (L8, Biggest mistakes).",
  "المحاضرة عن أفكار الـ design، مش الـ code (L8, Biggest mistakes)."
 ],
 [
  "الغلطة إنك تثبت بدري أوي، قبل ما تجرب alternatives كفاية (L8, Biggest mistakes).",
  "صح. الغلطة إنك تثبت على فكرة أو genre واحد بدري أوي."
 ],
 [
  "صح. <span class=\"ltr\">Need finding → Design alternatives → Prototyping → Evaluation</span>",
  "الـ Evaluation هي آخر مرحلة، والـ alternatives بتيجي بعد الـ need finding على طول (L2, Lifecycle models).",
  "لازم تفهم احتياجات الـ users الأول؛ وإنك تطلّع alternatives قبل كده ده أكبر غلطة (L8).",
  "المحاضرة بتقول إن الـ design alternatives مرحلة لوحدها في دورة Joyner (L8, Design alternatives)."
 ],
 [
  "ده الـ need finding، المرحلة اللي قبل الـ alternatives (L2, Lifecycle models).",
  "صح. المرحلة دي عن استكشاف alternatives كتير بدل واحدة من الأول.",
  "الاختبار مع الـ users ده الـ evaluation (L2, Lifecycle models).",
  "الـ code بييجي بعد الـ design، ومش جزء من استكشاف الـ alternatives (L8, Design alternatives)."
 ],
 [
  "المحاضرة بتقول إن غلطة الفكرة الواحدة منتشرة بالذات لما تطوّر system موجود (L8, Design alternatives).",
  "صح. لما تطوّر system موجود بتبقى محبوس في الـ interface بتاعه، فاستكشاف الـ alternatives مهم أكتر."
 ],
 [
  "الـ Combining موجود في لستة Joyner (L8, Prototyping).",
  "الـ Abandoning موجود في لستة Joyner (L8, Prototyping).",
  "الـ Revising موجود في لستة Joyner (L8, Prototyping).",
  "صح. تثبيت أول فكرة ده تاني أكبر غلطة، مش جزء من الـ iterative process."
 ],
 [
  "صح. الـ alternatives: \"أكتر ما تقدر\"، والـ prototypes: \"ask a lot of them\".",
  "الاتنين بيقولوا كتير: alternatives أكتر ما تقدر، و prototypes كتير لأنها أسئلة (L8)."
 ],
 [
  "صح. \"كام alternative؟ أكتر ما تقدر\"، والـ mouse هو المثال.",
  "ده تاني أكبر غلطة عند Joyner، عكس المثال (L8, Biggest mistakes).",
  "المثال عن عدد الـ prototypes، والـ prototypes الكويسة مش لازم تشبه المنتج النهائي (L8, Prototyping).",
  "الـ mouse ده hardware واتعمله برضه أكتر من <bdi dir=\"ltr\">100</bdi> prototype (L8, Design alternatives)."
 ],
 [
  "النسخة التقريبية مش المنتج النهائي، والمحاضرة رافضة فكرة \"نسخة صغيرة من الحاجة الحقيقية\" (L8, Prototyping).",
  "مفيش في التعريف حاجة بتشترط code؛ والـ sketch ممكن يبقى نسخة تقريبية (L9, Power of lo-fi).",
  "صح. الهدف feedback سريع، فنسخة تقريبية خشنة كفاية.",
  "الهدف الـ feedback، والـ prototypes ليها <bdi dir=\"ltr\">4</bdi> جماهير: الزملاء والـ clients والـ users وإنت نفسك (L9)."
 ],
 [
  "features أكتر مش هتخليه prototype بمعنى الـ designers؛ التعريف عن الـ feedback (L8, Prototyping).",
  "صح. \"نسخة صغيرة من الحاجة الحقيقية\" فهم مش مفيد؛ الـ prototype هدفه الـ feedback والـ iteration.",
  "التكلفة مش جزء من التعريف (L8, Prototyping).",
  "الشكل النهائي مش مطلوب؛ الـ prototype الكويس مش لازم يشبه المنتج النهائي (L8, Prototyping)."
 ],
 [
  "صح. ادّى feedback مفيد ونقدر نعمل عليه iteration، ومش لازم يشبه المنتج النهائي.",
  "الـ prototype اللي مبيدّيش معرفة جديدة بيضيّع الـ design process (L8, Prototyping).",
  "المنتج اللي نزل مش نسخة تقريبية سريعة عشان الـ feedback (L8, Prototyping).",
  "الـ poster ده artifact، والـ prototype عن الـ feedback والـ iteration مش الـ artifact (L8, Prototyping)."
 ],
 [
  "متبدلين. لستة أكبر الأخطاء بتاعة Joyner، وجملة الأسئلة بتاعة Klemmer (L8).",
  "صح. Joyner هو اللي قال أكبر غلطتين، وKlemmer قال إن الـ prototypes أسئلة.",
  "الـ Konstan في <bdi dir=\"ltr\">L9</bdi> كلامه عن إن الـ prototype اللي شكله بمجهود قليل بياخد constructive feedback أكتر؛ وB بتاعة Klemmer.",
  "الـ Miller بتاع حد الـ memory <bdi dir=\"ltr\">7&nbsp;±&nbsp;2</bdi> <bdi dir=\"ltr\">(L4)</bdi>؛ وA بتاعة Joyner."
 ],
 [
  "الـ prototype الكويس مش لازم يشبه المنتج النهائي، والفكرة الواحدة تاني أكبر غلطة (L8).",
  "صح. alternatives كتير و prototypes كتير يعني أسئلة كتير اتسألت و feedback أكتر للـ iteration.",
  "الاختبار كويس، بس Team A سأل سؤال واحد عن فكرة واحدة، و Team B جرّب أفكار كتير (L8, Design alternatives).",
  "الـ Prototypes بتيجي قبل الـ design النهائي؛ معمولة عشان الـ feedback والـ iteration (L8, Prototyping)."
 ],
 [
  "الـ prototype عن الـ feedback والـ iteration؛ والتثبيت بيتجاهل الـ feedback (L8, Prototyping).",
  "إنك تنزّل المنتج من غير ما تتصرف في الـ feedback ده بيقفز على الـ iteration (L8, Prototyping).",
  "صح. الـ feedback بيودّي للـ iteration: عدّل وحسّن، وبعدين اعمل prototype تاني.",
  "الـ feedback هو أساس الـ prototyping أصلاً (L8, Prototyping)."
 ],
 [
  "صح. الاتنين بيقولوا إن الـ prototype موجود عشان نتعلم حاجة جديدة من الـ feedback.",
  "المحاضرة رافضة التانية وبتقول إنها فهم مش مفيد (L8, Prototyping).",
  "دول عكس بعض؛ والثبات بدري تاني أكبر غلطة (L8).",
  "الأولى غلط: الـ prototype الكويس مش لازم يشبه المنتج النهائي (L8, Prototyping)."
 ],
 [
  "هنا فيه فكرة واحدة بس، فالـ alternatives الكتير مش هي المشكلة (L8, Design alternatives).",
  "الـ prototype متشطّب، فالألوان موجودة؛ والشكل مش بيحل المشكلة الحقيقية (L8).",
  "مفيش هنا interviews كتير أصلاً (L8, Biggest mistakes).",
  "صح. فكرة واحدة مهما كانت متشطّبة لسه تاني أكبر غلطة عند Joyner."
 ],
 [
  "إنك تعملها مرة واحدة عكس الـ iteration (L8, Prototyping).",
  "صح. Joyner بيسمي الـ design عملية iterative فيها combining و abandoning و revising و improving للأفكار.",
  "المحاضرة بتنصح إنك تبعد عن الحلول الموجودة (L8, Design alternatives).",
  "الـ iteration ماشية بالـ feedback، مش بإضافة features من غير اختبار (L8, Prototyping)."
 ],
 [
  "Joyner بيقول إن الـ design iterative وفيه brainstorming و combining و abandoning و revising و improving (L8, Prototyping).",
  "صح. الـ design iterative ومحتاج كذا فكرة تبدأ بيهم."
 ],
 [
  "إنك تبقى محبوس بيضيّق أفكارك، مش بيكترها (L8, Design alternatives).",
  "المحاضرة رابطة الخطر ده بأفكار الـ designer، مش بالـ feedback بتاع الـ users (L8, Design alternatives).",
  "صح. وعشان كده المحاضرة بتقول ابعد عن الحلول الموجودة، على الأقل وقت الـ brainstorming.",
  "الأداء مش المشكلة؛ المشكلة إن أفكار الـ design بتبقى ضيقة (L8, Design alternatives)."
 ],
 [
  "الـ design النهائي غالباً خليط من الـ alternatives اللي اتجربت، مش الأبعد. والبُعد عن الحلول الموجودة على الأقل وقت الـ brainstorming (L8, Design alternatives).",
  "صح. الـ design النهائي غالباً خليط من الـ alternatives اللي اتجربت قبل كده."
 ],
 [
  "صح. الـ prototype سؤال: اعمل بسرعة نسخة تقريبية عشان تاخد feedback على النقطة دي بالظبط.",
  "إنك تستنى الإطلاق ده بيقفز على الـ prototyping، اللي معمول عشان feedback سريع (L8, Prototyping).",
  "أي سؤال design ينفع يتسأل بـ prototype؛ \"ask a lot of them\" (L8, Prototyping).",
  "تشطيب كل الشاشات الأول بطيء ومش محتاج عشان السؤال ده (L8, Prototyping)."
 ],
 [
  "صح. نصيحة Joyner في <bdi dir=\"ltr\">L2</bdi> إنك تجيب الـ users بدري وكتير، وده بالظبط اللي أكبر غلطة بتسيبه.",
  "دي قاعدة حالة الـ Office من <bdi dir=\"ltr\">L1</bdi> عن الـ adaptive menus، مش عن فهم الـ users الأول.",
  "ده حد الـ memory بتاع Miller من <bdi dir=\"ltr\">L4</bdi>.",
  "دي نصيحة user research عن التعديل أثناء الـ session <bdi dir=\"ltr\">(L5)</bdi>، مش عكس أكبر غلطة."
 ]
]);
AR.hci.lectures["9"].extra = (AR.hci.lectures["9"].extra || []).concat([
 [
  "معكوسة. ابدأ بالـ lo-fi وانقل للـ hi-fi وإنت ماشي في الـ design (L9, Prototypes and fidelity).",
  "صح. ابدأ بالـ lo-fi، وبعدين انقل للـ hi-fi وإنت ماشي في الـ design."
 ],
 [
  "الـ tools زي Figma و Adobe XD موجودة؛ السبب في الـ design نفسه (L9, Power of lo-fi).",
  "الـ users يقدروا يشوفوها؛ المحاضرة بتقول إنهم بيتكلموا أكتر عن الـ sketches، بس ده مش سبب إن الـ hi-fi مستحيل بدري (L9, Power of lo-fi).",
  "صح. الـ hi-fi محتاج تفاصيل لسه متقررتش في الأول.",
  "الـ hi-fi هو الغالي في أي وقت؛ والـ lo-fi هو الأرخص (L9, Power of lo-fi)."
 ],
 [
  "الـ Recall bias عن ذكريات مش دقيقة عن الماضي <bdi dir=\"ltr\">(L7)</bdi>، مش عن تفاصيل الـ prototype.",
  "صح. التفاصيل بتنزّل الـ feedback لمستوى الألوان والـ fonts، وإنت في الأول عايز feedback high-level.",
  "الـ Handshake عن الـ design والـ development ماشيين بالتوازي (L9, Design-development process).",
  "الـ Reporting bias هو إجابات أحسن من الحقيقة <bdi dir=\"ltr\">(L7)</bdi>، مش التركيز على الألوان."
 ],
 [
  "معكوسة: أفكار high-level الأول، والتفاصيل والشاشات بعدين (L9, Power of lo-fi).",
  "إنك تعرض المنتج النهائي بس مبيسيبش مكان لـ feedback بدري (L9, Power of lo-fi).",
  "دي مش نصيحة Google؛ الأفكار لازم تتعرض بدري (L9, Power of lo-fi).",
  "صح. دي نصيحة Google في المحاضرة."
 ],
 [
  "صح. دي واحدة من نقط قوة الـ lo-fi prototypes.",
  "المحاضرة بتقول ده بالظبط عن الـ sketches (L9, Power of lo-fi)."
 ],
 [
  "الـ design activities عن التفكير والتواصل، مش الـ code (L9, Brainstorming).",
  "مفيش design activity بتلغي الـ research؛ ده الـ wireframes نفسها بتيجي بعد الـ foundational research (L9, Wireframes).",
  "صح. ده كلام المحاضرة عن الـ design activities.",
  "تقييم واستبعاد الأفكار ده اللي نصايح الـ brainstorming بتقول متعملوش (L9, Brainstorming)."
 ],
 [
  "صح. الـ groups بتتجمع على أفكار بدري أوي، فابدأ لوحدك.",
  "لو ده السبب كنا هنبدأ بـ group. المشكلة إن الـ groups بتتجمع على فكرة بدري (L9, Brainstorming).",
  "الـ team sessions مسموحة، للمشاركة وإضافة أفكار (L9, Brainstorming).",
  "الـ brainstorming مش للتقييم؛ النصيحة إنك متقيّمش ومتستبعدش أفكار (L9, Brainstorming)."
 ],
 [
  "خلي هدفك <bdi dir=\"ltr\">20</bdi> دي نصيحة (L9, Brainstorming).",
  "دي نصيحة: خلي كل فكرة قصيرة (L9, Brainstorming).",
  "دي نصيحة (L9, Brainstorming).",
  "صح. النصيحة العكس: متقيّمش ومتستبعدش أي فكرة."
 ],
 [
  "المحاضرة بتقول إن الـ team sessions للمشاركة وإضافة أفكار، مش للتضييق (L9, Brainstorming).",
  "صح. الـ team sessions للمشاركة والإضافة، مش للتضييق."
 ],
 [
  "دي واحدة من الأسباب التلاتة (L9, Why study design?).",
  "دي واحدة من الأسباب التلاتة (L9, Why study design?).",
  "دي واحدة من الأسباب التلاتة (L9, Why study design?).",
  "صح. المحاضرة بتقول إن الـ developers بيشتغلوا أحسن <b>مع</b> الـ designers، مش بدالهم."
 ],
 [
  "صح. الـ design بيخلص وبعدين بيتسلّم للـ development، يعني sequential بنقطة تسليم واحدة.",
  "الـ Handshake فيه الـ design والـ development بالتوازي مع sync points كتير؛ وهنا هم ورا بعض (L9, Design-development process).",
  "الـ Brainstorming بيطلّع أفكار؛ مش طريقة لتنظيم الـ design والـ development (L9, Brainstorming).",
  "الـ Wireframing نشاط design، مش الـ design-development process (L9, Wireframes)."
 ],
 [
  "ده وصف الـ handoff. في الـ handshake الـ design والـ development ماشيين بالتوازي (L9, Design-development process).",
  "صح. الـ Handshake بيمشّي الـ design والـ development بالتوازي مع sync points كتير."
 ],
 [
  "الـ Lo-fi خشن زي sketch بالإيد؛ ده بقى قريب من الـ look and feel النهائي (L9, Prototypes and fidelity).",
  "صح. الـ Fidelity هي قد إيه الـ design قريب من الـ look and feel النهائي، وده قريب جداً.",
  "الـ Wireframes مفيهاش ألوان ولا font styles عن قصد (L9, Wireframes).",
  "الـ site map هو الـ content hierarchy، مش mock-up (L9, Wireframes)."
 ],
 [
  "ده الهدف رقم <bdi dir=\"ltr\">(1)</bdi> (L9, Wireframes).",
  "ده الهدف رقم <bdi dir=\"ltr\">(2)</bdi> (L9, Wireframes).",
  "ده الهدف رقم <bdi dir=\"ltr\">(4)</bdi> (L9, Wireframes).",
  "صح. الـ Wireframes مفيهاش ألوان ولا font styles عن قصد، وبتبعد الـ feedback عنهم."
 ],
 [
  "الهدف ده عن العناصر الناقصة، مش عن مستوى الـ feedback (L9, Wireframes).",
  "الـ Annotation ده standard من standards الـ wireframing، مش واحد من الأهداف الأربعة (L9, Wireframing standards).",
  "صح. لما الـ wireframe ميبقاش فيه ألوان، الـ feedback بيروح للـ structure والـ function.",
  "الـ Hi-fi بيزوّد تفاصيل الألوان أكتر، فالمشكلة تكبر (L9, Power of lo-fi)."
 ],
 [
  "صح. المحاضرة بتشرح الـ site map على إنه الـ content hierarchy.",
  "الـ site map عن محتوى الموقع، مش أماكن الـ users (L9, Wireframes).",
  "الـ site map بييجي قبل الـ wireframes، والـ hi-fi بييجي بعد كده بكتير (L9, Wireframes).",
  "الـ tools هي Figma و Adobe XD و Sketch و Balsamiq و Pencil؛ أما الـ site map فهو الـ content hierarchy (L9, Wireframes)."
 ],
 [
  "الـ text بيترسم خطوط أفقية أو placeholder text (L9, Wireframing standards).",
  "الـ X مش علامة مسح؛ ده الرمز المتعارف عليه للصورة (L9, Wireframing standards).",
  "صح. الصور بتترسم مستطيلات أو دواير فيها X.",
  "الـ Error messages دي form guideline، مش رمز wireframe (L9, Form design)."
 ],
 [
  "المحاضرة بتقول إن الهدف الأول توصل لـ design، مش تعرض واحد (L9, Wireframing process).",
  "صح. الهدف الأول إنك توصل لـ design، والتاني إنك تنقل الفكرة للورقة بسرعة.",
  "الخطوط المستقيمة والمسافات والـ alignment المفروض تتجاهلها في المرحلة دي (L9, Wireframing process).",
  "الـ tools بتيجي بعد مرحلة الورق (L9, Wireframing process)."
 ],
 [
  "الـ Breadcrumbs بتوري الـ users هم فين لما يكون فيه اختيارات كتير، بس مش بتوري فاضل إيه في path ثابت (L9, Form design).",
  "الـ confirmation page بتيجي بعد الـ submission الناجح، مش أثناء الخطوات (L9, Form design).",
  "الـ hints بتساعد في ملء الـ field، مش بتوري التقدم (L9, Form design).",
  "صح. الـ progress bar بيوري الـ users هم فين وفاضل إيه، لـ path واحد محدد مسبقاً."
 ],
 [
  "القاعدة العكس: الـ commands المهمة تبقى buttons، لأن الـ buttons بتشد العين (L9, Form design).",
  "صح. الـ commands المهمة buttons مش links، لأن الـ buttons بتشد العين."
 ],
 [
  "صح. الـ submission الناجح بيتأكد بـ confirmation page.",
  "الـ Error messages للأخطاء، مش للنجاح (L9, Form design).",
  "إنك تمسح الـ form من غير كلام مبيقولش للـ user حاجة؛ والقاعدة confirmation page (L9, Form design).",
  "الـ progress bar بيوري خطوات path ثابت، مش إن الـ submission نجح (L9, Form design)."
 ],
 [
  "المحاضرة مش بتنصح بده؛ هي بتفضّل تغيير لون الـ border بتاع الـ field (L9, Form design).",
  "الـ popup بعيد عن الـ field بيكسر قاعدة إن الـ errors تبقى جنب الـ field (L9, Form design).",
  "صح. تغيير لون الـ border بتاع الـ field هو المفضّل.",
  "شيل الـ field بيمنع الـ user إنه يصلّح الغلط (L9, Form design)."
 ],
 [
  "مفيش مشكلة CTA هنا؛ المشكلة تكرار نفس البيانات (L9, Form design).",
  "صح. المحل المفروض يفتكر العنوان بدل ما يسأل كل مرة.",
  "حجم الـ box مش المشكلة؛ المشكلة كتابة نفس الحاجة تاني (L9, Form design).",
  "الـ Breadcrumbs بتوري الـ users فين؛ مش بتوفّر البيانات المتكررة (L9, Form design)."
 ],
 [
  "القاعدة بتقول إن الـ text boxes تدّي مساحة كفاية للإجابة (L9, Form design).",
  "صح. الـ text boxes لازم تدّي مساحة كفاية للإجابة."
 ],
 [
  "إنك تخبّي الـ field مش هيعرّف الـ users الـ format (L9, Form design).",
  "الـ errors مكانها جنب الـ field، والحل الحقيقي إنك تمنعها بـ hint للـ format (L9, Form design).",
  "الـ links مش للـ input fields؛ والمشكلة إن الـ format مش موجود (L9, Form design).",
  "صح. الـ fields لازم يبقى فيها hints أو أمثلة أو الـ format المطلوب، زي <bdi dir=\"ltr\">DD/MM/YYYY</bdi>."
 ]
]);
AR.hci.lectures["10"].extra = (AR.hci.lectures["10"].extra || []).concat([
 [
  "القاعدة color palette بسيطة من <bdi dir=\"ltr\">3</bdi> ألوان؛ وأكتر من <bdi dir=\"ltr\">3</bdi> primary colors صعب وبيلخبط الـ users (L10, Forms).",
  "صح. التزم بـ palette بسيطة من <bdi dir=\"ltr\">3</bdi> ألوان؛ أكتر من <bdi dir=\"ltr\">3</bdi> primary colors بيلخبط الـ users."
 ],
 [
  "الـ \"Cancel\" للـ dialog اللي فيه زرارين، action وواحد للقفل. والزرار الواحد يبقى \"Close\" (L10, Forms).",
  "الزرار ده تبع الـ system notice، مش رسالة بزرار واحد (L10, Forms).",
  "صح. لو فيه زرار واحد بس يبقى \"Close\".",
  "الـ \"Abort\" مش في القاعدة؛ الزرار الواحد يبقى \"Close\" (L10, Forms)."
 ],
 [
  "صح. ده ترتيب المحاضرة.",
  "المشكلة الأول في الـ title، والسبب تحتها (L10, Forms).",
  "الـ recommendations للخطوة الجاية بتيجي في الآخر، بعد المشكلة وسببها (L10, Forms).",
  "كتابة المشكلة في الـ title هي أول خطوة (L10, Forms)."
 ],
 [
  "الجزء ده موجود: \"Payment failed\" هي المشكلة في الـ title (L10, Forms).",
  "صح. بعد الـ title بييجي وصف قصير لسبب المشكلة، زي إن الكارت expired.",
  "الألوان قاعدة form تانية، مش جزء من الـ error message (L10, Forms).",
  "المربع ده للـ system notices، مش الـ error messages (L10, Forms)."
 ],
 [
  "صح. اكتب المشكلة في الـ title، وبعدين اشرح باختصار حصلت ليه تحته.",
  "المحاضرة حاطة السبب تحت الـ title على طول (L10, Forms)."
 ],
 [
  "الاتنين موجودين: \"Payment failed\" هو الـ title و\"Your card has expired\" هو السبب (L10, Forms).",
  "دول تبع الـ system notice، مش الـ error message (L10, Forms).",
  "دول عناصر forms من <bdi dir=\"ltr\">L9</bdi> للنجاح والـ paths الثابتة، مش أجزاء من الـ error message.",
  "صح. الـ user متساب متعلّق: زوّد طريقة يرجع بيها (زي الـ cart) ونصيحة زي \"استخدم كارت تاني\"."
 ],
 [
  "صح. الـ system notice فيه زرار \"Action\" وزرار \"Remind me later\" ومربع \"Don't show again\".",
  "الـ \"Remind me later\" مكتوب ضمن عناصر الـ system notice (L10, Forms)."
 ],
 [
  "متبدلين: الـ error message ليها <bdi dir=\"ltr\">4</bdi> أجزاء، والـ notice فيه <bdi dir=\"ltr\">3</bdi> عناصر (L10, Forms).",
  "الـ notice فيه <bdi dir=\"ltr\">3</bdi> بس: Action و Remind me later و Don't show again (L10, Forms).",
  "صح. الـ error message: الـ title والسبب والـ link والخطوة الجاية (<bdi dir=\"ltr\">4</bdi>). والـ notice: الـ Action والـ Remind me later والـ Don't show again (<bdi dir=\"ltr\">3</bdi>).",
  "الـ error message ليها <bdi dir=\"ltr\">4</bdi> أجزاء، مش <bdi dir=\"ltr\">2</bdi> (L10, Forms)."
 ],
 [
  "صح. الـ action المهم لازم يبان من غير scroll.",
  "مفيش كلام عن الـ background؛ المشكلة مكان الزرار (L10, Layout).",
  "الترتيب عن fields مرتبطة زي first/last name، مش مكان زرار واحد (L10, Layout).",
  "مفيش alert هنا (L10, Forms)."
 ],
 [
  "قاعدة الـ palette بتحدد عدد الـ primary colors؛ مش عن تجميع الـ fields (L10, Forms).",
  "دي أجزاء من الـ form، مش alerts (L10, Forms).",
  "صح. مثال المحاضرة fields الـ HR والـ Technical والـ Payroll متجمعة باللون.",
  "الألوان دي بتعلّم مجموعات fields؛ وقاعدة الـ background عن إنه ميشتتش عن المحتوى (L10, Layout)."
 ],
 [
  "صح. الـ Navigation tabs تبقى فوق في الصفحة.",
  "الـ navigation guideline بتقول ده بالظبط (L10, Navigation)."
 ],
 [
  "الـ progress bar لـ path واحد محدد فيه خطوات فاضلة، مش للتنقل بين الأقسام (L9, Form design).",
  "صح. لازم يبقى واضح الـ users فين في الموقع، مثلاً بالـ breadcrumbs.",
  "الـ system notice بيبلّغ بحاجة وفيه Action و Remind me later؛ مش بيوري المكان (L10, Forms).",
  "الـ background مش بيقول للـ users هم فين (L10, Layout)."
 ],
 [
  "القاعدة طالبة links واضحة للـ Home page والـ categories في كل صفحة (L10, Navigation).",
  "صح. لازم يبقى فيه links واضحة للـ Home page والـ categories في كل صفحة."
 ],
 [
  "صح. الـ Red Routes هي سلسلة الصفحات أو الـ actions اللي العملاء بيستخدموها أكتر عشان يخلصوا الـ tasks، وطلب الأكل هو الـ task الأساسية.",
  "الـ users نادراً بيعملوا ده؛ والـ Red Route هو اللي العملاء بيستخدموه أكتر (L10, Navigation).",
  "ناس قليلة بتروح هناك؛ مش route بيتستخدم كتير (L10, Navigation).",
  "كلمة \"Red\" مش معناها اللون ولا الـ errors؛ الـ Red Routes هي الـ paths الأكتر استخدام (L10, Navigation)."
 ],
 [
  "دي layout guideline (L10, Layout).",
  "دي layout guideline (L10, Layout).",
  "دي layout guideline (L10, Layout).",
  "صح. القاعدة العكس: الـ logo في نفس المكان في كل صفحة."
 ],
 [
  "صح. مكتوبة تحت الـ navigation، مع الـ CTA والـ breadcrumbs والـ Home links والـ tabs اللي فوق والـ logo link والـ Red Routes.",
  "الـ Layout فيه الـ above the fold والتجميع والألوان والترتيب المنطقي ومكان الـ logo والـ background (L10, Layout).",
  "الـ Error messages فيها الـ title والسبب والـ link والخطوة الجاية (L10, Forms).",
  "الـ System notices فيها Action و Remind me later و Don't show again (L10, Forms)."
 ],
 [
  "الـ Navigation عن الـ CTAs والمكان والـ links والـ tabs والـ hover والـ logo link والـ Red Routes (L10, Navigation).",
  "اللون موجود في الـ layout كـ \"color groups and structures items\"، بس قاعدة الـ <bdi dir=\"ltr\">3</bdi> ألوان في جزء الـ forms (L10, Forms).",
  "صح. دي أول حاجة في جزء الـ forms، مع الـ alerts الـ consistent والـ Close قصاد الـ Cancel والـ error messages والـ system notices.",
  "الـ Wireframes مفيهاش ألوان خالص (L9, Wireframes)."
 ],
 [
  "ممكن الـ logo يكون في نفس المكان فعلاً؛ المشكلة إنه مش بيودّي في حتة (L10, Navigation).",
  "صح. قاعدة الـ navigation دي بتقول إن الـ logo بيودّي للـ homepage.",
  "الـ CTA زرار لافت للنظر للخطوة الجاية، مش الـ logo (L10, Navigation).",
  "الـ Red Routes عن الـ paths الأكتر استخدام، مش الـ link بتاع الـ logo (L10, Navigation)."
 ],
 [
  "الـ background المعقد حاجة نبعد عنها، مش نزوّدها (L10, Layout).",
  "ألوان أكتر بتلخبط الـ users (L10, Forms).",
  "ده تبع الـ system notice، ومش بيوجّه للخطوة الجاية (L10, Forms).",
  "صح. الـ CTA الواضح بيقول للـ users يعملوا إيه بعد كده: زرار لافت للنظر للخطوة الجاية الأكتر انتشاراً."
 ],
 [
  "الـ cards باينة أصلاً؛ المشكلة إن شكلها مش بيقول إنها بتتداس (L10, Navigation).",
  "مفيش alerts هنا (L10, Forms).",
  "صح. التغيير الواضح مع الـ hover بيوري الـ users إيه اللي بيتداس.",
  "الترتيب عن fields مرتبطة زي التواريخ والأسامي، مش إن الحاجة بتتداس (L10, Layout)."
 ],
 [
  "صح. الـ alerts الـ consistent في جزء الـ forms، ومكان الـ logo في جزء الـ layout.",
  "الاتنين متحطوطين زي ما الجملة بتقول: الـ alerts تحت الـ forms، ومكان الـ logo تحت الـ layout (L10)."
 ],
 [
  "الـ confirmation page بتأكد الـ submission والـ alerts بتبلّغ؛ ولا واحد فيهم بيوري المكان (L9, L10).",
  "صح. الـ Breadcrumbs بتوري الـ users فين وسط اختيارات كتير، والـ progress bar بيوري هم فين وفاضل إيه في path ثابت (L9, L10).",
  "دي قواعد شكلية؛ مش بتوري المكان (L10, Forms, Layout).",
  "دول بيقفلوا الـ dialogs؛ مش بيوروا المكان (L10, Forms)."
 ],
 [
  "مفيش كلام عن الـ logo؛ المشكلة مكان الـ tabs (L10, Navigation).",
  "ترتيب الـ tabs مظبوط؛ مكانها هو المشكلة (L10, Navigation).",
  "مكان الـ Cancel عن الـ dialogs، مش الـ navigation بتاع الصفحة (L10, Forms).",
  "صح. الـ Navigation tabs مكانها فوق في الصفحة."
 ],
 [
  "صح. مكان الـ logo قاعدة layout، والـ link بتاعه قاعدة navigation.",
  "متبدلين. المكان layout، والـ link للـ home ده navigation (L10).",
  "الـ logo مينفعش يتحرك؛ بيفضل في نفس المكان في كل صفحة (L10, Layout).",
  "الـ logo بيودّي للـ homepage، مش الـ categories (L10, Navigation)."
 ],
 [
  "فيه زرارين (action وواحد للقفل)، فـ\"Cancel\" هو الاسم الصح؛ المشكلة في مكانه وشكله (L10, Forms).",
  "صح. هنا الـ Cancel على الشمال ولافت للنظر، عكس القاعدة.",
  "زرارين مش بيكسروا قاعدة الـ palette؛ المشكلة مكان الـ Cancel وشكله (L10, Forms).",
  "الـ dialog قصير؛ الطول مش المشكلة (L10, Forms)."
 ]
]);

// Midterm set 2 and the re-sit (papers/hci.js): the two exams, then the quiz copies of their new questions after each lecture's earlier paper questions.
AR.hci.exams.push({
 "sections": [
  {
   "items": [
    {
     "why": "الـ invisible interface (idle concept): المستخدم بيقضّي وقت قليل مع الـ interface ويركّز في الـ task، وبيحس إنه بيتعامل مع الـ task نفسها والـ interface بيختفي <bdi dir=\"ltr\">(L1, L5)</bdi>.",
     "ow": [
      "الـ prompts طول الوقت بتشد الانتباه للـ interface، عكس الـ invisible <bdi dir=\"ltr\">(L1)</bdi>.",
      null,
      "invisible مش معناها مستخبي: الوظايف موجودة، بس المستخدم بيفكر في الـ task مش الأداة <bdi dir=\"ltr\">(L1)</bdi>.",
      "الإدخال اليدوي الكتير بيخلّي المستخدم يفكر في الأداة مش الـ task <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "الـ interaction design عملية iterative: تكتشف الـ requirements وتصمم وتعمل prototype وتقيّم، وترجع لو فيه حاجة غلط. الـ user research معمول عشان تشتغل مع المستخدمين بدل ما تخمّن، فالفهم الغلط بيتصلّح قبل التصميم <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      null,
      "الـ research معمول عشان يحط اللي المستخدمين محتاجينه مكان التخمين؛ لو تجاهلته يبقى ضيّعته <bdi dir=\"ltr\">(L2)</bdi>.",
      "لو نزّلت منتج مبني على فهم غلط هتحل المشكلة الغلط <bdi dir=\"ltr\">(L2)</bdi>.",
      "الخطة الأصلية هي اللي الـ research لسه مبيّن إنها غلط <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "الـ HCI مجال multidisciplinary عن تصميم التكنولوجيا والتفاعل بين الإنسان والكمبيوتر، ودلوقتي بيغطي تقريباً كل أشكال تصميم الـ information technology. هو عن الناس وهي بتستخدم الأنظمة، مش تصميم الـ hardware <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الـ HCI بيدرس الإنسان والتكنولوجيا والتفاعل بينهم، وأغلبه عن الـ software interfaces؛ الـ hardware مش تركيزه <bdi dir=\"ltr\">(L1)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ design process ليه 3 components: 1- User research، 2- Design and prototyping، 3- Evaluation (improvement). الـ research الأول <bdi dir=\"ltr\">(L2, L5)</bdi>.",
     "ow": [
      "الـ Evaluation (improvement) هو الـ component التالت <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ Design and prototyping هو التاني، ومبني على اللي الـ research لقاه <bdi dir=\"ltr\">(L2)</bdi>.",
      null,
      "الـ Implementation مش من التلات components اللي على السلايد <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "رسمة الـ interaction design بتعدّد الـ academic disciplines: Ergonomics وPsychology/Cognitive Science وInformatics وEngineering وComputer Science/Software Engineering وSocial Sciences <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الـ Graphic design من الـ design practices <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ Product design من الـ design practices <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ Film industry من الـ design practices <bdi dir=\"ltr\">(L1)</bdi>.",
      null
     ]
    },
    {
     "why": "الذاكرة محدودة (7 ± 2 بتاعة Miller)، والـ design implications بتقول قلّل الـ cognitive load وابعد عن الخطوات الطويلة المعقدة. اختيارات أقل في نفس الوقت يعني حاجات أقل تشيلها في دماغك <bdi dir=\"ltr\">(L4)</bdi>.",
     "ow": [
      "معكوسة: الاختيارات الكتير هي اللي بتلخبط <bdi dir=\"ltr\">(L4)</bdi>.",
      "إنك تعرض اختيارات أقل عن الـ load، مش عن إخفاء المعلومات <bdi dir=\"ltr\">(L4)</bdi>.",
      null,
      "معكوسة: الهدف interface أبسط <bdi dir=\"ltr\">(L4)</bdi>."
     ]
    },
    {
     "why": "الـ pull-down menu بتفتح لستة تحت عنوانها: هي نفسها الـ drop-down menu. المحاضرة 4 بتسأل \"place only 7 items on a pull down menu\" <bdi dir=\"ltr\">(L4)</bdi>.",
     "ow": [
      null,
      "الـ text box مكان بتكتب فيه، مش menu <bdi dir=\"ltr\">(L9)</bdi>.",
      "الـ toolbar صف icons، والسلايد بيذكره لوحده (\"7 icons on a tool bar\") <bdi dir=\"ltr\">(L4)</bdi>.",
      "الـ search engine أداة تدوّر بيها على معلومات، مش menu."
     ]
    },
    {
     "why": "ده post-launch research، الـ user research حسب \"When\": بعد النزول بيسأل \"Did we succeed? Does the system meet user needs?\" <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      null,
      "معكوسة: الـ reviews بتلاقي مشاكل تتصلّح في الإصدار الجاي <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ reviews بتلاقي إيه اللي يتصلّح، مش features تتشال <bdi dir=\"ltr\">(L2)</bdi>.",
      "جمع الـ reviews هو نفسه تواصل مع العملاء <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "العملية المعرفية السادسة في المحاضرة 3 هي problem-solving وplanning وreasoning وdecision-making. اختيار الإجابة معناه توزن الاختيارات وتختار واحد، والمحاضرة 4 بتسمي ده reflective cognition <bdi dir=\"ltr\">(L3, L4)</bdi>.",
     "ow": [
      "النوم حالة جسمانية، مش عملية معرفية.",
      null,
      "الهضم عملية جسمانية، مش معرفية.",
      "التنفس عملية جسمانية، مش معرفية."
     ]
    },
    {
     "why": "إنك تطلّع alternatives وتختار بينهم حاجة أساسية: الناس بتمسك في اللي شغال، والـ alternatives بتساعدك تلاقي تصميم أحسن <bdi dir=\"ltr\">(L2, L8)</bdi>.",
     "ow": [
      "معكوسة: الـ alternatives بتيجي من الـ flair والـ creativity وتبادل الأفكار <bdi dir=\"ltr\">(L2)</bdi>.",
      null,
      "لسه محتاج المستخدمين يقيّموا ويختاروا بين الـ alternatives <bdi dir=\"ltr\">(L2)</bdi>.",
      "مفيش حاجة بتضمن أول فكرة؛ عشان كده بتقارن <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "الـ problem-solving والـ planning والـ reasoning والـ decision-making كلهم reflective cognition: تفكر تعمل إيه وإيه الاختيارات والنتايج. الـ reasoning يعني تفكير منطقي <bdi dir=\"ltr\">(L4)</bdi>.",
     "ow": [
      "الحركة مش cognitive process <bdi dir=\"ltr\">(L3)</bdi>.",
      "السمع perception/listening، مش reasoning <bdi dir=\"ltr\">(L3, L4)</bdi>.",
      "النوم مش cognitive process <bdi dir=\"ltr\">(L3)</bdi>.",
      null
     ]
    },
    {
     "why": "جدول \"What skills do you need?\" في المحاضرة 5 بيحط مهارات الـ UX: user research وproblem-solving وinformation architecture وuser flows وjourney maps وwireframing وusability testing <bdi dir=\"ltr\">(L5)</bdi>.",
     "ow": [
      "الـ visual design مهارة UI في نفس الجدول <bdi dir=\"ltr\">(L5)</bdi>.",
      "الـ layout and composition مهارة UI في نفس الجدول <bdi dir=\"ltr\">(L5)</bdi>.",
      "الـ color theory مهارة UI في نفس الجدول <bdi dir=\"ltr\">(L5)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ design practices اللي بتساهم في الـ interaction design: Graphic design وProduct design وArtist-design وIndustrial design والـ Film industry <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الـ Sociology من الـ social sciences، يعني academic discipline <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ Engineering academic discipline <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ Psychology academic discipline <bdi dir=\"ltr\">(L1)</bdi>.",
      null
     ]
    },
    {
     "why": "السلايد بيعدّد قاعدة الـ 7 من 7 ± 2 بتاعة Miller: \"Have no more than 7 bullets in a list\" <bdi dir=\"ltr\">(L4)</bdi>.",
     "ow": [
      "معكوسة: bullets أكتر يعني load أكتر <bdi dir=\"ltr\">(L4)</bdi>.",
      null,
      "القاعدة بتحدد عدد اللستة، مش بتشيلها <bdi dir=\"ltr\">(L4)</bdi>.",
      "الـ 10 أكتر من الـ 7 اللي في السلايد <bdi dir=\"ltr\">(L4)</bdi>."
     ]
    },
    {
     "why": "الـ problem-solving والـ planning والـ reasoning والـ decision-making كلهم فيهم reflective cognition: تفكر تعمل إيه، وإيه الاختيارات، وإيه النتايج <bdi dir=\"ltr\">(L4)</bdi>.",
     "ow": [
      "الراحة مش cognition <bdi dir=\"ltr\">(L3)</bdi>.",
      "الحاجات الأوتوماتيك عكس التفكير الـ reflective <bdi dir=\"ltr\">(L4)</bdi>.",
      null,
      "استقبال الأصوات perception/listening <bdi dir=\"ltr\">(L3, L4)</bdi>."
     ]
    },
    {
     "why": "الـ UX Design (User Experience) بيغطي التجربة الكاملة للمستخدم مع المنتج أو الموقع <bdi dir=\"ltr\">(L5)</bdi>.",
     "ow": [
      null,
      "مش مصطلح من المحاضرات؛ الـ U معناها User <bdi dir=\"ltr\">(L5)</bdi>.",
      "الـ usability هدف للتصميم، بس الـ UX هي User Experience <bdi dir=\"ltr\">(L5)</bdi>.",
      "مش مصطلح من المحاضرات <bdi dir=\"ltr\">(L5)</bdi>."
     ]
    },
    {
     "why": "في الـ pie chart بتاع التلات أجزاء، الـ Interaction فيه الـ interaction design: \"designing interactive products to support the way people communicate and interact\" <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الـ Operating system تحت Computer <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ Human factors تحت Human <bdi dir=\"ltr\">(L1)</bdi>.",
      null,
      "الـ Social science تحت Human <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "Be Expressive: استخدم ranges بدل أسئلة yes/no، وادّي مستويات تكرار أو موافقة. إجابة yes/no مفيهاش تفاصيل <bdi dir=\"ltr\">(L6)</bdi>.",
     "ow": [
      "إجابات yes/no هي اللي المحاضرة بتقول بدّلها بـ ranges، عشان مفيهاش تفاصيل <bdi dir=\"ltr\">(L6)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ attention بيخلّينا نركّز في المعلومة المهمة للي بنعمله، بالسمع أو النظر <bdi dir=\"ltr\">(L3)</bdi>، والـ listening من الـ cognitive processes: \"reading, speaking and listening\" <bdi dir=\"ltr\">(L3)</bdi>.",
     "ow": [
      "الـ planning ده reflective cognition، عملية تانية <bdi dir=\"ltr\">(L3, L4)</bdi>.",
      "دي وظايف جسم، مش cognitive processes <bdi dir=\"ltr\">(L3)</bdi>.",
      null,
      "الـ memory بتساعد بعدين، بس الاستماع محتاج attention وlistening، مش memory \"بس\" <bdi dir=\"ltr\">(L3)</bdi>."
     ]
    },
    {
     "why": "Miller (1956): الذاكرة الفورية بتشيل 7 ± 2. والسلايد بيطبّقها: \"Present only 7 options on a menu\" <bdi dir=\"ltr\">(L4)</bdi>.",
     "ow": [
      "أكتر من الـ 7 اللي في السلايد <bdi dir=\"ltr\">(L4)</bdi>.",
      "رقم السلايد 7؛ الـ 5 أقل حد في 7 ± 2 بس <bdi dir=\"ltr\">(L4)</bdi>.",
      "مش في السلايد <bdi dir=\"ltr\">(L4)</bdi>.",
      null
     ]
    },
    {
     "why": "رسمة الـ interaction design بتحط Computer-Supported Cooperative Work (CSCW) في الـ interdisciplinary fields <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "مش الاسم اللي على السلايد <bdi dir=\"ltr\">(L1)</bdi>.",
      null,
      "مش الاسم اللي على السلايد <bdi dir=\"ltr\">(L1)</bdi>.",
      "مش الاسم اللي على السلايد <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "سلايد الـ Google Design Sprint فيه الخمس خطوات (Unpack وSketch وDecide وPrototype وTest) ودايرة مكتوب عليها \"Iterate\" بترجع عليهم كلهم <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      "الدورة كلها بتتكرر، مش Test بس <bdi dir=\"ltr\">(L2)</bdi>.",
      "الدورة كلها بتتكرر، مش Sketch بس <bdi dir=\"ltr\">(L2)</bdi>.",
      "الدايرة اللي في السلايد مكتوب عليها \"Iterate\" <bdi dir=\"ltr\">(L2)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ software development هو research: كمان عملية إنك تتعلم تعمل الـ software الأنسب لغرضه <bdi dir=\"ltr\">(L1)</bdi>. والتعلّم محتاج دليل موثوق، والـ testing هو اللي بيدّيه؛ وفي الـ design process التقييم مع المستخدمين هو اللي بيحسّن التصميم <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      "معكوسة: الـ prototypes معمولة عشان تتختبر وتجيب feedback <bdi dir=\"ltr\">(L8)</bdi>.",
      "طول الكود مش سبب للـ testing.",
      "معكوسة: الـ testing بيلاقي المشاكل بدري وهي رخيصة في التصليح.",
      null
     ]
    },
    {
     "why": "سلايد \"When creating an interface, should the designer…\" بيطبّق الـ 7 على كل عنصر: 7 options في الـ menu، و7 icons في الـ tool bar، و7 bullets في اللستة، و7 items في الـ pull-down menu، و7 tabs في الموقع <bdi dir=\"ltr\">(L4)</bdi>.",
     "ow": [
      "السلايد بيقول 7 tabs، مش 2 <bdi dir=\"ltr\">(L4)</bdi>.",
      null,
      "السلايد بيحدد الـ icons في الـ tool bar بـ 7؛ مش بيشيلها <bdi dir=\"ltr\">(L4)</bdi>.",
      "معكوسة: السلايد بيقلّل الاختيارات <bdi dir=\"ltr\">(L4)</bdi>."
     ]
    },
    {
     "why": "من أهداف الـ interaction design إنك تعمل usable products: الـ usability معناها سهل تتعلمه، فعّال، وتجربته ممتعة <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      null,
      "الـ usability أول هدف للـ interaction design على السلايد <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "الـ HCI مجال multidisciplinary. الرسمة حوالين الـ interaction design فيها academic disciplines (psychology/cognitive science وcomputer science…) وdesign practices (graphic وproduct design…) وinterdisciplinary fields <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      null,
      "المحاضرة بتقول إن الـ HCI multidisciplinary وبتحط حواليه الـ psychology والـ design practices والـ computer science <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "الـ pie chart في المحاضرة 1، \"The three parts of HCI\": Human (communication theory وindustrial design وsocial science وcognitive psychology وhuman factors)، وComputer (computer graphics وoperating system وprogramming language)، وInteraction (interaction design) <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "دي مواد دراسية؛ الـ cognitive psychology عنصر تحت Human، والرياضيات مش موجودة في الرسمة <bdi dir=\"ltr\">(L1)</bdi>.",
      "دي أنشطة تطوير؛ والـ programming language عنصر واحد تحت Computer <bdi dir=\"ltr\">(L1)</bdi>.",
      null,
      "دي أجزاء نظام كمبيوتر؛ ناقصها الإنسان والتفاعل <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "صفحة البحث المرئي في الـ ICDL (بحث باللون والشكل والإحساس…) كانت تصميم كويس: أكتر من 3 مليون زائر، والمستخدمين فضّلوا البحث المرئي (71% من عمليات البحث) <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "التصميم البسيط المرئي للأطفال هو اللي نجح <bdi dir=\"ltr\">(L1)</bdi>.",
      "صفحة الـ ICDL تفاعلية واستخدمها ملايين <bdi dir=\"ltr\">(L1)</bdi>.",
      "التصميم نجح عشان معتمد على الصور، مش الكلام الطويل <bdi dir=\"ltr\">(L1)</bdi>.",
      null
     ]
    },
    {
     "why": "في المحاضرة 1: الـ HCI هو التفاعل بين المستخدم والكمبيوتر، أو العلاقة بين المستخدمين والأنظمة. بيدرس الإنسان، والتقنيات اللي بتحسّن تفاعله مع الكمبيوتر، وطرق المستخدمين وتفضيلاتهم والصعوبات اللي بتقابلهم <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "مش هدف للـ HCI؛ بالعكس، هو عايز أنظمة أبسط وأسهل.",
      "ده networking أو distributed systems، ومفيش إنسان في الصورة.",
      null,
      "ده computer engineering؛ الـ HCI عن الناس وهي بتستخدم الأنظمة، مش السرعة <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "المحاضرة 2: المستخدمين نادرًا ما يعرفوا إيه الممكن، فاستكشف الـ problem space، واعرف مين المستخدمين، وادرس أنشطتهم عشان تشوف إيه ممكن يتحسّن. غير كده ممكن تعمل حل كويس لمشكلة غلط. وعشان كده الـ sprint بيبدأ بـ Unpack ودورة Joyner بتبدأ بـ need finding <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      "البحث عشان تفهم المستخدمين، مش تقلّلهم؛ منتجات كتير معمولة لـ «everybody» <bdi dir=\"ltr\">(L2)</bdi>.",
      "البحث مش بديل للاختبار؛ الدورة لسه بتخلص بـ Test/Evaluate وبتعيد <bdi dir=\"ltr\">(L2)</bdi>.",
      "البحث بيزوّد خطوة في الأول؛ بيوفّر إعادة شغل بعدين بس مبيخلّصش حاجة على طول.",
      null
     ]
    }
   ]
  }
 ]
});
AR.hci.exams.push({
 "sections": [
  {
   "items": [
    {
     "why": "الـ 7 ± 2 بتاعة Miller: الذاكرة الفورية بتشيل حوالي 7 حاجات، واتطبّقت كـ \"Present only 7 options on a menu\" <bdi dir=\"ltr\">(L4)</bdi>.",
     "ow": [
      "أكتر من 7 <bdi dir=\"ltr\">(L4)</bdi>.",
      "رقم القاعدة 7 <bdi dir=\"ltr\">(L4)</bdi>.",
      null,
      "معكوسة: القاعدة بتحدد الاختيارات <bdi dir=\"ltr\">(L4)</bdi>."
     ]
    },
    {
     "why": "الـ design practices اللي بتساهم في الـ interaction design: Graphic design وProduct design وArtist-design وIndustrial design والـ Film industry <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الـ Informatics academic discipline <bdi dir=\"ltr\">(L1)</bdi>.",
      null,
      "الـ Anthropology من الـ social sciences، academic discipline <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ Psychology/Cognitive Science academic discipline <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "نصايح الـ survey: خليه صغير على قد ما تقدر، عشان الأسئلة الكتير بتأثر على الـ response rate والـ reliability بتاعة الداتا <bdi dir=\"ltr\">(L5)</bdi>.",
     "ow": [
      "أسئلة أكتر يعني داتا أكتر تتحلل، مش تحليل أسرع <bdi dir=\"ltr\">(L5)</bdi>.",
      "معكوسة: الـ surveys الطويلة بتخلّي الناس تبطّل تجاوب <bdi dir=\"ltr\">(L5)</bdi>.",
      null,
      "الأسئلة الكتير بتقلّل الـ reliability، مش بتزوّد الدقة <bdi dir=\"ltr\">(L5)</bdi>."
     ]
    },
    {
     "why": "الـ ICDL مكتبة لأطفال العالم. نجاحها جه من إن التصميم معمول حوالين الأطفال: بحث مرئي (باللون والشكل والإحساس) فضّلوه عن الكلام (71% من البحث) <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الأطفال استخدموا البحث المرئي، مش اختيارات كلام <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ ICDL بتحترم الثقافات المختلفة بكتب من كل العالم <bdi dir=\"ltr\">(L1)</bdi>.",
      "الدرس عن فهم المستخدمين، مش الـ algorithms <bdi dir=\"ltr\">(L1)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ HCI اتوسّع من الكمبيوتر لتقريباً كل أشكال تصميم الـ information technology، والـ \"web design\" من المصطلحات اللي المحاضرة بتحطها تحت الـ interaction design <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "المحاضرة بتعدّ الـ web design من أنواع الـ interaction design، فمبادئ الـ HCI بتنطبق عليه <bdi dir=\"ltr\">(L1)</bdi>.",
      null
     ]
    },
    {
     "why": "ده post-launch research، الـ user research حسب \"When\": بعد النزول بيسأل \"Did we succeed? Does the system meet user needs?\" <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      "معكوسة: الـ reviews بتلاقي مشاكل تتصلّح في الإصدار الجاي <bdi dir=\"ltr\">(L2)</bdi>.",
      "جمع الـ reviews هو نفسه تواصل مع العملاء <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ reviews بتلاقي إيه اللي يتصلّح، مش features تتشال <bdi dir=\"ltr\">(L2)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ HCI قايم على تصميم منتجات تفاعلية الناس تعرف تستخدمها: الـ usability <bdi dir=\"ltr\">(L1)</bdi>، والـ user interface والـ user experience <bdi dir=\"ltr\">(L5)</bdi>. الـ machine learning مجال تاني في علوم الحاسب؛ ممكن المنتج يستخدمه، بس مش من العوامل الأساسية في الـ HCI.",
     "ow": [
      null,
      "الـ usability عامل أساسي: سهل تتعلمه، فعّال، وتجربته ممتعة <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ UX عامل أساسي: التجربة الكاملة للمستخدم مع المنتج <bdi dir=\"ltr\">(L5)</bdi>.",
      "الـ UI عامل أساسي: شكل الشاشة وإحساسها والتفاعل معاها <bdi dir=\"ltr\">(L5)</bdi>."
     ]
    },
    {
     "why": "من أهداف الـ interaction design إنك تعمل usable products: الـ usability معناها سهل تتعلمه، فعّال، وتجربته ممتعة <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      null,
      "الـ usability أول هدف للـ interaction design على السلايد <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "الـ memory معناها إنك تفتكر أنواع معرفة مختلفة: الأول encode وبعدين retrieve <bdi dir=\"ltr\">(L4)</bdi>.",
     "ow": [
      "الـ speaking جزء من reading, speaking and listening <bdi dir=\"ltr\">(L4)</bdi>.",
      "الـ attention بيختار تركّز في إيه <bdi dir=\"ltr\">(L3)</bdi>.",
      null,
      "الـ perception بيحوّل المعلومة من العالم لتجربة <bdi dir=\"ltr\">(L3)</bdi>."
     ]
    },
    {
     "why": "الـ decision-making ده reflective cognition: تفكر في الاختيارات والنتايج، وتوزن الـ alternatives، وتقرر أحسن اختيار <bdi dir=\"ltr\">(L4)</bdi>.",
     "ow": [
      "القرار بيواجه المشكلة، مش بيهرب منها <bdi dir=\"ltr\">(L4)</bdi>.",
      null,
      "معكوسة: الـ decision-making بيوزن الـ alternatives <bdi dir=\"ltr\">(L4)</bdi>.",
      "جمع المعلومات قبل القرار؛ القرار هو الاختيار <bdi dir=\"ltr\">(L4)</bdi>."
     ]
    },
    {
     "why": "الـ UI Design (User Interface) هو التفاعل وشكل وإحساس شاشة المنتج أو صفحة الويب <bdi dir=\"ltr\">(L5)</bdi>.",
     "ow": [
      "مش مصطلح من المحاضرات <bdi dir=\"ltr\">(L5)</bdi>.",
      null,
      "مش مصطلح من المحاضرات <bdi dir=\"ltr\">(L5)</bdi>.",
      "مش مصطلح من المحاضرات <bdi dir=\"ltr\">(L5)</bdi>."
     ]
    },
    {
     "why": "الـ Human Computer Interaction (HCI): التفاعل بين المستخدم والكمبيوتر، أو العلاقة بين المستخدمين والأنظمة <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الـ I معناها Interaction مش Interface؛ الـ interface ده معنى الـ UI <bdi dir=\"ltr\">(L1, L5)</bdi>.",
      "مش مصطلح من المحاضرات <bdi dir=\"ltr\">(L1)</bdi>.",
      null,
      "مش مصطلح من المحاضرات <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "الـ surveys طريقة قوية تجيب ردود سريعة في وقت قصير من عدد كبير من المستخدمين (broad view)، وغالباً online وسهل تعمله <bdi dir=\"ltr\">(L5)</bdi>.",
     "ow": [
      "الـ surveys بتدّي صورة عامة؛ لسه محتاج interviews للفهم الأعمق <bdi dir=\"ltr\">(L5, L7)</bdi>.",
      "كل method محتاجة تحليل <bdi dir=\"ltr\">(L5)</bdi>.",
      null,
      "المحاضرة بتقارن الـ surveys بالوصول والتكلفة مش الدقة؛ والـ methods بتتجمع مش بتترتب <bdi dir=\"ltr\">(L5)</bdi>."
     ]
    },
    {
     "why": "سلايد المحاضرة 4 بيطبّق 7 ± 2 بتاعة Miller: \"Present only 7 options on a menu\". سبع اختيارات يبقى rule of 7 <bdi dir=\"ltr\">(L4)</bdi>.",
     "ow": [
      "مش في السلايد <bdi dir=\"ltr\">(L4)</bdi>.",
      null,
      "مش في السلايد <bdi dir=\"ltr\">(L4)</bdi>.",
      "مش في السلايد؛ الـ 5 أقل حد في 7 ± 2 بس <bdi dir=\"ltr\">(L4)</bdi>."
     ]
    },
    {
     "why": "نصايح الـ research methods: الـ methods مش alternatives في خطوة واحدة؛ استخدم combination منهم بترتيب مناسب <bdi dir=\"ltr\">(L5)</bdi>.",
     "ow": [
      "الترتيب مهم: النصيحة بتقول \"relevant order\" <bdi dir=\"ltr\">(L5)</bdi>.",
      null,
      "النصيحة بتقول اجمع أكتر من method <bdi dir=\"ltr\">(L5)</bdi>.",
      "ده بالظبط اللي النصيحة بتقول إنهم مش كده <bdi dir=\"ltr\">(L5)</bdi>."
     ]
    },
    {
     "why": "الـ user research مهم: أول نسخة من جهاز Qualcomm لسواقين التريلات كان فيها زراير صغيرة. الـ research لقى إن السواقين إيديهم كبيرة وبيلبسوا جوانتيات، فالتصميم الأحسن كان شاشة touch كبيرة وقلم stylus <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الشاشة الكبيرة هي التصميم الأحسن اللي جه بعد الـ research <bdi dir=\"ltr\">(L1)</bdi>.",
      null,
      "مش في السلايد <bdi dir=\"ltr\">(L1)</bdi>.",
      "الجهاز كان فيه شاشة؛ المشكلة كانت الزراير الصغيرة <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "في حالة Office في المحاضرة 1، الـ menus والـ toolbars كانت مليانة لدرجة إن الناس حسّت إنها مش متحكمة؛ والـ adaptive menus عرضت قايمة قصيرة بالأوامر اللي غالبًا هتستخدمها. الاختيارات القليلة أسهل تتقري وتتفكر، وده مربوط كمان بـ Miller's 7 ± 2 في المحاضرة 4 <bdi dir=\"ltr\">(L1, L4)</bdi>.",
     "ow": [
      "عدد عناصر الـ menu مبيغيرش حجم الشاشة؛ السبب هو محدودية ذاكرة وانتباه المستخدم.",
      null,
      "بالعكس: الـ menus المزحومة هي اللي بتلخبط، والتقليل بيقلل اللخبطة <bdi dir=\"ltr\">(L1)</bdi>.",
      "التقليل معناه تعرض اختيارات أقل، مش صفر. الـ adaptive menus خلّت كل الأوامر موجودة وعرضت المتوقع الأول <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "المحاضرة 1 بتعدّد الـ academic disciplines اللي بتساهم في الـ interaction design. الـ psychology والـ cognitive science هما اللي بيدرسوا الناس بتفكر إزاي: attention وperception وmemory وlearning وdecision-making <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الـ informatics عن المعلومات وإزاي الأنظمة بتعالجها، مش تفكير الإنسان.",
      "الـ engineering عن بناء الأنظمة التقنية.",
      "الـ industrial design من الـ design practices، عن شكل واستخدام المنتجات المادية <bdi dir=\"ltr\">(L1)</bdi>.",
      null
     ]
    },
    {
     "why": "جدول المهارات: الـ UI design محتاج visual design وcolor theory وtypography وlayout and composition وdesign systems وأدوات زي Figma <bdi dir=\"ltr\">(L5)</bdi>.",
     "ow": [
      "الـ Usability testing مهارة UX (\"wireframing and usability testing\") <bdi dir=\"ltr\">(L5)</bdi>.",
      "الـ user flows والـ journey maps مهارة UX <bdi dir=\"ltr\">(L5)</bdi>.",
      null,
      "الـ User research أول مهارة UX في الجدول <bdi dir=\"ltr\">(L5)</bdi>."
     ]
    },
    {
     "why": "الـ software development هو research: كمان عملية إنك تتعلم تعمل الـ software الأنسب لغرضه <bdi dir=\"ltr\">(L1)</bdi>. والتعلّم محتاج دليل موثوق، والـ testing هو اللي بيدّيه؛ وفي الـ design process التقييم مع المستخدمين هو اللي بيحسّن التصميم <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      "معكوسة: الـ prototypes معمولة عشان تتختبر وتجيب feedback <bdi dir=\"ltr\">(L8)</bdi>.",
      "معكوسة: الـ testing بيلاقي المشاكل بدري وهي رخيصة في التصليح.",
      null,
      "طول الكود مش سبب للـ testing."
     ]
    },
    {
     "why": "رسمة الـ interaction design بتعدّد الـ interdisciplinary fields: Human Factors (HF) وCognitive Engineering وHCI وCognitive Ergonomics وCSCW وInformation Systems <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الـ design practices هي graphic وproduct وartist وindustrial design والأفلام <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ Social sciences discipline واحدة، مش category <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ Ergonomics لوحدها academic discipline؛ الـ Cognitive Ergonomics interdisciplinary field <bdi dir=\"ltr\">(L1)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ Google Design Sprint: Unpack ← Sketch ← Decide ← Prototype ← Test. في الـ Sketch الفريق بيطلّع حلول ويرسمها، وبعدين Decide بيختار واحد <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      "الاختبار آخر خطوة، Test <bdi dir=\"ltr\">(L2)</bdi>.",
      null,
      "الـ feedback بيتجمع في Test <bdi dir=\"ltr\">(L2)</bdi>.",
      "النزول مش خطوة في الـ sprint <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "الـ UX Design (User Experience) بيغطي التجربة الكاملة للمستخدم مع المنتج أو الموقع <bdi dir=\"ltr\">(L5)</bdi>.",
     "ow": [
      "مش مصطلح من المحاضرات <bdi dir=\"ltr\">(L5)</bdi>.",
      "مش مصطلح من المحاضرات؛ الـ U معناها User <bdi dir=\"ltr\">(L5)</bdi>.",
      "الـ usability هدف للتصميم، بس الـ UX هي User Experience <bdi dir=\"ltr\">(L5)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ prototype هو \"rapidly creating an approximation of a design so that you can quickly get feedback\" <bdi dir=\"ltr\">(L8)</bdi>. وفي الـ sprint، الـ Prototype بيبني نموذج للفكرة اللي اتختارت في Decide، والـ Test بيحطه قدام المستخدمين <bdi dir=\"ltr\">(L2)</bdi>.",
     "ow": [
      "الـ prototype تقريب، مش المنتج النهائي <bdi dir=\"ltr\">(L8)</bdi>.",
      "مش خطوة في الـ sprint <bdi dir=\"ltr\">(L2)</bdi>.",
      "مش خطوة في الـ sprint <bdi dir=\"ltr\">(L2)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ pie chart: الـ Human فيه communication theory وindustrial design وsocial science وcognitive psychology وhuman factors <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الـ Computer graphics تحت Computer <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ Operating system تحت Computer <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ Programming language تحت Computer <bdi dir=\"ltr\">(L1)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ lifecycle model ودورة Joyner الاتنين iterative: تصمم وتعمل prototype وتقيّم وتعيد باللي اتعلمته. Klemmer: الـ prototype عن الـ feedback والـ iteration <bdi dir=\"ltr\">(L2, L8)</bdi>.",
     "ow": [
      "إنك تمسك في فكرة واحدة بدري من أكبر أخطاء Joyner <bdi dir=\"ltr\">(L8)</bdi>.",
      "التقييم جزء من كل دورة <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ iteration يعني تغيّر التصميم بالـ feedback <bdi dir=\"ltr\">(L2)</bdi>.",
      null
     ]
    },
    {
     "why": "الرسمة في المحاضرة 1 للمجالات اللي حوالين الـ interaction design بتحط Human Factors (HF) في الـ Interdisciplinary Fields (أسهم في الاتجاهين مع الـ ID)، مع cognitive engineering وHCI وcognitive ergonomics وCSCW وinformation systems <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      null,
      "الـ Design Practices هي graphic design وproduct design وartist-design وindustrial design وfilm industry <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ film industry عنصر واحد تحت Design Practices، مش category <bdi dir=\"ltr\">(L1)</bdi>.",
      "ده الفخ: الـ HF بياخد من الـ ergonomics والـ psychology والـ engineering، بس الرسمة بتحطه مع الـ interdisciplinary fields مش الـ academic disciplines <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "الـ pie chart في المحاضرة 1 بيحط operating system تحت Computer، مع computer graphics وprogramming language <bdi dir=\"ltr\">(L1)</bdi>.",
     "ow": [
      "الـ social science تحت Human <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ communication theory تحت Human في الـ pie chart <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ human factors تحت Human <bdi dir=\"ltr\">(L1)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ learning هو تراكم المهارات والمعرفة، وبيعتمد على الـ memory؛ وممكن يبقى incidental أو intentional <bdi dir=\"ltr\">(L4)</bdi>.",
     "ow": [
      "مش cognitive process <bdi dir=\"ltr\">(L3)</bdi>.",
      "معكوسة: الـ learning بياخد المعلومة <bdi dir=\"ltr\">(L4)</bdi>.",
      "معكوسة: ده النسيان <bdi dir=\"ltr\">(L4)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ design process ليه 3 components: 1- User research، 2- Design and prototyping، 3- Evaluation (improvement). الـ research الأول <bdi dir=\"ltr\">(L2, L5)</bdi>.",
     "ow": [
      "الـ Evaluation (improvement) هو الـ component التالت <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ Implementation مش من التلات components اللي على السلايد <bdi dir=\"ltr\">(L2)</bdi>.",
      null,
      "الـ Design and prototyping هو التاني، ومبني على اللي الـ research لقاه <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    }
   ]
  }
 ]
});
AR.hci.lectures[1].quiz.splice(43, 0, ...[
 [
  "الـ prompts طول الوقت بتشد الانتباه للـ interface، عكس الـ invisible <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. الـ invisible interface (idle concept): المستخدم بيقضّي وقت قليل مع الـ interface ويركّز في الـ task، وبيحس إنه بيتعامل مع الـ task نفسها والـ interface بيختفي <bdi dir=\"ltr\">(L1, L5)</bdi>.",
  "invisible مش معناها مستخبي: الوظايف موجودة، بس المستخدم بيفكر في الـ task مش الأداة <bdi dir=\"ltr\">(L1)</bdi>.",
  "الإدخال اليدوي الكتير بيخلّي المستخدم يفكر في الأداة مش الـ task <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "الـ HCI بيدرس الإنسان والتكنولوجيا والتفاعل بينهم، وأغلبه عن الـ software interfaces؛ الـ hardware مش تركيزه <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. الـ HCI مجال multidisciplinary عن تصميم التكنولوجيا والتفاعل بين الإنسان والكمبيوتر، ودلوقتي بيغطي تقريباً كل أشكال تصميم الـ information technology. هو عن الناس وهي بتستخدم الأنظمة، مش تصميم الـ hardware <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "الـ Graphic design من الـ design practices <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ Product design من الـ design practices <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ Film industry من الـ design practices <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. رسمة الـ interaction design بتعدّد الـ academic disciplines: Ergonomics وPsychology/Cognitive Science وInformatics وEngineering وComputer Science/Software Engineering وSocial Sciences <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "الـ Sociology من الـ social sciences، يعني academic discipline <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ Engineering academic discipline <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ Psychology academic discipline <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. الـ design practices اللي بتساهم في الـ interaction design: Graphic design وProduct design وArtist-design وIndustrial design والـ Film industry <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "الـ Operating system تحت Computer <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ Human factors تحت Human <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. في الـ pie chart بتاع التلات أجزاء، الـ Interaction فيه الـ interaction design: \"designing interactive products to support the way people communicate and interact\" <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ Social science تحت Human <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "مش الاسم اللي على السلايد <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. رسمة الـ interaction design بتحط Computer-Supported Cooperative Work (CSCW) في الـ interdisciplinary fields <bdi dir=\"ltr\">(L1)</bdi>.",
  "مش الاسم اللي على السلايد <bdi dir=\"ltr\">(L1)</bdi>.",
  "مش الاسم اللي على السلايد <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "معكوسة: الـ prototypes معمولة عشان تتختبر وتجيب feedback <bdi dir=\"ltr\">(L8)</bdi>.",
  "معكوسة: الـ testing بيلاقي المشاكل بدري وهي رخيصة في التصليح.",
  "صح. الـ software development هو research: كمان عملية إنك تتعلم تعمل الـ software الأنسب لغرضه <bdi dir=\"ltr\">(L1)</bdi>. والتعلّم محتاج دليل موثوق، والـ testing هو اللي بيدّيه؛ وفي الـ design process التقييم مع المستخدمين هو اللي بيحسّن التصميم <bdi dir=\"ltr\">(L2)</bdi>.",
  "طول الكود مش سبب للـ testing."
 ],
 [
  "صح. من أهداف الـ interaction design إنك تعمل usable products: الـ usability معناها سهل تتعلمه، فعّال، وتجربته ممتعة <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ usability أول هدف للـ interaction design على السلايد <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "صح. الـ HCI مجال multidisciplinary. الرسمة حوالين الـ interaction design فيها academic disciplines (psychology/cognitive science وcomputer science…) وdesign practices (graphic وproduct design…) وinterdisciplinary fields <bdi dir=\"ltr\">(L1)</bdi>.",
  "المحاضرة بتقول إن الـ HCI multidisciplinary وبتحط حواليه الـ psychology والـ design practices والـ computer science <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "التصميم البسيط المرئي للأطفال هو اللي نجح <bdi dir=\"ltr\">(L1)</bdi>.",
  "صفحة الـ ICDL تفاعلية واستخدمها ملايين <bdi dir=\"ltr\">(L1)</bdi>.",
  "التصميم نجح عشان معتمد على الصور، مش الكلام الطويل <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. صفحة البحث المرئي في الـ ICDL (بحث باللون والشكل والإحساس…) كانت تصميم كويس: أكتر من 3 مليون زائر، والمستخدمين فضّلوا البحث المرئي (71% من عمليات البحث) <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "الـ Informatics academic discipline <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. الـ design practices اللي بتساهم في الـ interaction design: Graphic design وProduct design وArtist-design وIndustrial design والـ Film industry <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ Anthropology من الـ social sciences، academic discipline <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ Psychology/Cognitive Science academic discipline <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "الأطفال استخدموا البحث المرئي، مش اختيارات كلام <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ ICDL بتحترم الثقافات المختلفة بكتب من كل العالم <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. الـ ICDL مكتبة لأطفال العالم. نجاحها جه من إن التصميم معمول حوالين الأطفال: بحث مرئي (باللون والشكل والإحساس) فضّلوه عن الكلام (71% من البحث) <bdi dir=\"ltr\">(L1)</bdi>.",
  null
 ],
 [
  "المحاضرة بتعدّ الـ web design من أنواع الـ interaction design، فمبادئ الـ HCI بتنطبق عليه <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. الـ HCI اتوسّع من الكمبيوتر لتقريباً كل أشكال تصميم الـ information technology، والـ \"web design\" من المصطلحات اللي المحاضرة بتحطها تحت الـ interaction design <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "الـ I معناها Interaction مش Interface؛ الـ interface ده معنى الـ UI <bdi dir=\"ltr\">(L1, L5)</bdi>.",
  "مش مصطلح من المحاضرات <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. الـ Human Computer Interaction (HCI): التفاعل بين المستخدم والكمبيوتر، أو العلاقة بين المستخدمين والأنظمة <bdi dir=\"ltr\">(L1)</bdi>.",
  "مش مصطلح من المحاضرات <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "الـ design practices هي graphic وproduct وartist وindustrial design والأفلام <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ Social sciences discipline واحدة، مش category <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ Ergonomics لوحدها academic discipline؛ الـ Cognitive Ergonomics interdisciplinary field <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. رسمة الـ interaction design بتعدّد الـ interdisciplinary fields: Human Factors (HF) وCognitive Engineering وHCI وCognitive Ergonomics وCSCW وInformation Systems <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "الـ Computer graphics تحت Computer <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ Operating system تحت Computer <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ Programming language تحت Computer <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. الـ pie chart: الـ Human فيه communication theory وindustrial design وsocial science وcognitive psychology وhuman factors <bdi dir=\"ltr\">(L1)</bdi>."
 ]
]);
AR.hci.lectures[2].quiz.splice(37, 0, ...[
 [
  "صح. الـ interaction design عملية iterative: تكتشف الـ requirements وتصمم وتعمل prototype وتقيّم، وترجع لو فيه حاجة غلط. الـ user research معمول عشان تشتغل مع المستخدمين بدل ما تخمّن، فالفهم الغلط بيتصلّح قبل التصميم <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ research معمول عشان يحط اللي المستخدمين محتاجينه مكان التخمين؛ لو تجاهلته يبقى ضيّعته <bdi dir=\"ltr\">(L2)</bdi>.",
  "لو نزّلت منتج مبني على فهم غلط هتحل المشكلة الغلط <bdi dir=\"ltr\">(L2)</bdi>.",
  "الخطة الأصلية هي اللي الـ research لسه مبيّن إنها غلط <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "صح. ده post-launch research، الـ user research حسب \"When\": بعد النزول بيسأل \"Did we succeed? Does the system meet user needs?\" <bdi dir=\"ltr\">(L2)</bdi>.",
  "معكوسة: الـ reviews بتلاقي مشاكل تتصلّح في الإصدار الجاي <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ reviews بتلاقي إيه اللي يتصلّح، مش features تتشال <bdi dir=\"ltr\">(L2)</bdi>.",
  "جمع الـ reviews هو نفسه تواصل مع العملاء <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "معكوسة: الـ alternatives بتيجي من الـ flair والـ creativity وتبادل الأفكار <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. إنك تطلّع alternatives وتختار بينهم حاجة أساسية: الناس بتمسك في اللي شغال، والـ alternatives بتساعدك تلاقي تصميم أحسن <bdi dir=\"ltr\">(L2, L8)</bdi>.",
  "لسه محتاج المستخدمين يقيّموا ويختاروا بين الـ alternatives <bdi dir=\"ltr\">(L2)</bdi>.",
  "مفيش حاجة بتضمن أول فكرة؛ عشان كده بتقارن <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "الدورة كلها بتتكرر، مش Test بس <bdi dir=\"ltr\">(L2)</bdi>.",
  "الدورة كلها بتتكرر، مش Sketch بس <bdi dir=\"ltr\">(L2)</bdi>.",
  "الدايرة اللي في السلايد مكتوب عليها \"Iterate\" <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. سلايد الـ Google Design Sprint فيه الخمس خطوات (Unpack وSketch وDecide وPrototype وTest) ودايرة مكتوب عليها \"Iterate\" بترجع عليهم كلهم <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "الاختبار آخر خطوة، Test <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. الـ Google Design Sprint: Unpack ← Sketch ← Decide ← Prototype ← Test. في الـ Sketch الفريق بيطلّع حلول ويرسمها، وبعدين Decide بيختار واحد <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ feedback بيتجمع في Test <bdi dir=\"ltr\">(L2)</bdi>.",
  "النزول مش خطوة في الـ sprint <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "الـ prototype تقريب، مش المنتج النهائي <bdi dir=\"ltr\">(L8)</bdi>.",
  "مش خطوة في الـ sprint <bdi dir=\"ltr\">(L2)</bdi>.",
  "مش خطوة في الـ sprint <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. الـ prototype هو \"rapidly creating an approximation of a design so that you can quickly get feedback\" <bdi dir=\"ltr\">(L8)</bdi>. وفي الـ sprint، الـ Prototype بيبني نموذج للفكرة اللي اتختارت في Decide، والـ Test بيحطه قدام المستخدمين <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "إنك تمسك في فكرة واحدة بدري من أكبر أخطاء Joyner <bdi dir=\"ltr\">(L8)</bdi>.",
  "التقييم جزء من كل دورة <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ iteration يعني تغيّر التصميم بالـ feedback <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. الـ lifecycle model ودورة Joyner الاتنين iterative: تصمم وتعمل prototype وتقيّم وتعيد باللي اتعلمته. Klemmer: الـ prototype عن الـ feedback والـ iteration <bdi dir=\"ltr\">(L2, L8)</bdi>."
 ]
]);
AR.hci.lectures[3].quiz.splice(23, 0, ...[
 [
  "الـ planning ده reflective cognition، عملية تانية <bdi dir=\"ltr\">(L3, L4)</bdi>.",
  "دي وظايف جسم، مش cognitive processes <bdi dir=\"ltr\">(L3)</bdi>.",
  "صح. الـ attention بيخلّينا نركّز في المعلومة المهمة للي بنعمله، بالسمع أو النظر <bdi dir=\"ltr\">(L3)</bdi>، والـ listening من الـ cognitive processes: \"reading, speaking and listening\" <bdi dir=\"ltr\">(L3)</bdi>.",
  "الـ memory بتساعد بعدين، بس الاستماع محتاج attention وlistening، مش memory \"بس\" <bdi dir=\"ltr\">(L3)</bdi>."
 ]
]);
AR.hci.lectures[4].quiz.splice(23, 0, ...[
 [
  "معكوسة: الاختيارات الكتير هي اللي بتلخبط <bdi dir=\"ltr\">(L4)</bdi>.",
  "إنك تعرض اختيارات أقل عن الـ load، مش عن إخفاء المعلومات <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. الذاكرة محدودة (7 ± 2 بتاعة Miller)، والـ design implications بتقول قلّل الـ cognitive load وابعد عن الخطوات الطويلة المعقدة. اختيارات أقل في نفس الوقت يعني حاجات أقل تشيلها في دماغك <bdi dir=\"ltr\">(L4)</bdi>.",
  "معكوسة: الهدف interface أبسط <bdi dir=\"ltr\">(L4)</bdi>."
 ],
 [
  "صح. الـ pull-down menu بتفتح لستة تحت عنوانها: هي نفسها الـ drop-down menu. المحاضرة 4 بتسأل \"place only 7 items on a pull down menu\" <bdi dir=\"ltr\">(L4)</bdi>.",
  "الـ text box مكان بتكتب فيه، مش menu <bdi dir=\"ltr\">(L9)</bdi>.",
  "الـ toolbar صف icons، والسلايد بيذكره لوحده (\"7 icons on a tool bar\") <bdi dir=\"ltr\">(L4)</bdi>.",
  "الـ search engine أداة تدوّر بيها على معلومات، مش menu."
 ],
 [
  "الحركة مش cognitive process <bdi dir=\"ltr\">(L3)</bdi>.",
  "السمع perception/listening، مش reasoning <bdi dir=\"ltr\">(L3, L4)</bdi>.",
  "النوم مش cognitive process <bdi dir=\"ltr\">(L3)</bdi>.",
  "صح. الـ problem-solving والـ planning والـ reasoning والـ decision-making كلهم reflective cognition: تفكر تعمل إيه وإيه الاختيارات والنتايج. الـ reasoning يعني تفكير منطقي <bdi dir=\"ltr\">(L4)</bdi>."
 ],
 [
  "معكوسة: bullets أكتر يعني load أكتر <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. السلايد بيعدّد قاعدة الـ 7 من 7 ± 2 بتاعة Miller: \"Have no more than 7 bullets in a list\" <bdi dir=\"ltr\">(L4)</bdi>.",
  "القاعدة بتحدد عدد اللستة، مش بتشيلها <bdi dir=\"ltr\">(L4)</bdi>.",
  "الـ 10 أكتر من الـ 7 اللي في السلايد <bdi dir=\"ltr\">(L4)</bdi>."
 ],
 [
  "الراحة مش cognition <bdi dir=\"ltr\">(L3)</bdi>.",
  "الحاجات الأوتوماتيك عكس التفكير الـ reflective <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. الـ problem-solving والـ planning والـ reasoning والـ decision-making كلهم فيهم reflective cognition: تفكر تعمل إيه، وإيه الاختيارات، وإيه النتايج <bdi dir=\"ltr\">(L4)</bdi>.",
  "استقبال الأصوات perception/listening <bdi dir=\"ltr\">(L3, L4)</bdi>."
 ],
 [
  "أكتر من الـ 7 اللي في السلايد <bdi dir=\"ltr\">(L4)</bdi>.",
  "رقم السلايد 7؛ الـ 5 أقل حد في 7 ± 2 بس <bdi dir=\"ltr\">(L4)</bdi>.",
  "مش في السلايد <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. Miller (1956): الذاكرة الفورية بتشيل 7 ± 2. والسلايد بيطبّقها: \"Present only 7 options on a menu\" <bdi dir=\"ltr\">(L4)</bdi>."
 ],
 [
  "السلايد بيقول 7 tabs، مش 2 <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. سلايد \"When creating an interface, should the designer…\" بيطبّق الـ 7 على كل عنصر: 7 options في الـ menu، و7 icons في الـ tool bar، و7 bullets في اللستة، و7 items في الـ pull-down menu، و7 tabs في الموقع <bdi dir=\"ltr\">(L4)</bdi>.",
  "السلايد بيحدد الـ icons في الـ tool bar بـ 7؛ مش بيشيلها <bdi dir=\"ltr\">(L4)</bdi>.",
  "معكوسة: السلايد بيقلّل الاختيارات <bdi dir=\"ltr\">(L4)</bdi>."
 ],
 [
  "أكتر من 7 <bdi dir=\"ltr\">(L4)</bdi>.",
  "رقم القاعدة 7 <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. الـ 7 ± 2 بتاعة Miller: الذاكرة الفورية بتشيل حوالي 7 حاجات، واتطبّقت كـ \"Present only 7 options on a menu\" <bdi dir=\"ltr\">(L4)</bdi>.",
  "معكوسة: القاعدة بتحدد الاختيارات <bdi dir=\"ltr\">(L4)</bdi>."
 ],
 [
  "الـ speaking جزء من reading, speaking and listening <bdi dir=\"ltr\">(L4)</bdi>.",
  "الـ attention بيختار تركّز في إيه <bdi dir=\"ltr\">(L3)</bdi>.",
  "صح. الـ memory معناها إنك تفتكر أنواع معرفة مختلفة: الأول encode وبعدين retrieve <bdi dir=\"ltr\">(L4)</bdi>.",
  "الـ perception بيحوّل المعلومة من العالم لتجربة <bdi dir=\"ltr\">(L3)</bdi>."
 ],
 [
  "القرار بيواجه المشكلة، مش بيهرب منها <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. الـ decision-making ده reflective cognition: تفكر في الاختيارات والنتايج، وتوزن الـ alternatives، وتقرر أحسن اختيار <bdi dir=\"ltr\">(L4)</bdi>.",
  "معكوسة: الـ decision-making بيوزن الـ alternatives <bdi dir=\"ltr\">(L4)</bdi>.",
  "جمع المعلومات قبل القرار؛ القرار هو الاختيار <bdi dir=\"ltr\">(L4)</bdi>."
 ],
 [
  "مش في السلايد <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. سلايد المحاضرة 4 بيطبّق 7 ± 2 بتاعة Miller: \"Present only 7 options on a menu\". سبع اختيارات يبقى rule of 7 <bdi dir=\"ltr\">(L4)</bdi>.",
  "مش في السلايد <bdi dir=\"ltr\">(L4)</bdi>.",
  "مش في السلايد؛ الـ 5 أقل حد في 7 ± 2 بس <bdi dir=\"ltr\">(L4)</bdi>."
 ],
 [
  "مش cognitive process <bdi dir=\"ltr\">(L3)</bdi>.",
  "معكوسة: الـ learning بياخد المعلومة <bdi dir=\"ltr\">(L4)</bdi>.",
  "معكوسة: ده النسيان <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. الـ learning هو تراكم المهارات والمعرفة، وبيعتمد على الـ memory؛ وممكن يبقى incidental أو intentional <bdi dir=\"ltr\">(L4)</bdi>."
 ]
]);
AR.hci.lectures[5].quiz.splice(13, 0, ...[
 [
  "صح. الـ UX Design (User Experience) بيغطي التجربة الكاملة للمستخدم مع المنتج أو الموقع <bdi dir=\"ltr\">(L5)</bdi>.",
  "مش مصطلح من المحاضرات؛ الـ U معناها User <bdi dir=\"ltr\">(L5)</bdi>.",
  "الـ usability هدف للتصميم، بس الـ UX هي User Experience <bdi dir=\"ltr\">(L5)</bdi>.",
  "مش مصطلح من المحاضرات <bdi dir=\"ltr\">(L5)</bdi>."
 ],
 [
  "مش مصطلح من المحاضرات <bdi dir=\"ltr\">(L5)</bdi>.",
  "صح. الـ UI Design (User Interface) هو التفاعل وشكل وإحساس شاشة المنتج أو صفحة الويب <bdi dir=\"ltr\">(L5)</bdi>.",
  "مش مصطلح من المحاضرات <bdi dir=\"ltr\">(L5)</bdi>.",
  "مش مصطلح من المحاضرات <bdi dir=\"ltr\">(L5)</bdi>."
 ],
 [
  "الـ surveys بتدّي صورة عامة؛ لسه محتاج interviews للفهم الأعمق <bdi dir=\"ltr\">(L5, L7)</bdi>.",
  "كل method محتاجة تحليل <bdi dir=\"ltr\">(L5)</bdi>.",
  "صح. الـ surveys طريقة قوية تجيب ردود سريعة في وقت قصير من عدد كبير من المستخدمين (broad view)، وغالباً online وسهل تعمله <bdi dir=\"ltr\">(L5)</bdi>.",
  "المحاضرة بتقارن الـ surveys بالوصول والتكلفة مش الدقة؛ والـ methods بتتجمع مش بتترتب <bdi dir=\"ltr\">(L5)</bdi>."
 ],
 [
  "الترتيب مهم: النصيحة بتقول \"relevant order\" <bdi dir=\"ltr\">(L5)</bdi>.",
  "صح. نصايح الـ research methods: الـ methods مش alternatives في خطوة واحدة؛ استخدم combination منهم بترتيب مناسب <bdi dir=\"ltr\">(L5)</bdi>.",
  "النصيحة بتقول اجمع أكتر من method <bdi dir=\"ltr\">(L5)</bdi>.",
  "ده بالظبط اللي النصيحة بتقول إنهم مش كده <bdi dir=\"ltr\">(L5)</bdi>."
 ],
 [
  "الـ Usability testing مهارة UX (\"wireframing and usability testing\") <bdi dir=\"ltr\">(L5)</bdi>.",
  "الـ user flows والـ journey maps مهارة UX <bdi dir=\"ltr\">(L5)</bdi>.",
  "صح. جدول المهارات: الـ UI design محتاج visual design وcolor theory وtypography وlayout and composition وdesign systems وأدوات زي Figma <bdi dir=\"ltr\">(L5)</bdi>.",
  "الـ User research أول مهارة UX في الجدول <bdi dir=\"ltr\">(L5)</bdi>."
 ]
]);
AR.hci.lectures[6].quiz.splice(10, 0, ...[
 [
  "إجابات yes/no هي اللي المحاضرة بتقول بدّلها بـ ranges، عشان مفيهاش تفاصيل <bdi dir=\"ltr\">(L6)</bdi>.",
  "صح. Be Expressive: استخدم ranges بدل أسئلة yes/no، وادّي مستويات تكرار أو موافقة. إجابة yes/no مفيهاش تفاصيل <bdi dir=\"ltr\">(L6)</bdi>."
 ]
]);

// Final 2026/27: its questions in the lecture quizzes, after each lecture's earlier paper questions (papers/hci.js, end)
AR.hci.lectures[1].quiz.splice(59, 0, ...[
 [
  "الفخ في كلمة \"only\": الـ HCI كان في الأول عن الكمبيوتر بس، ودلوقتي بيغطي تقريباً كل أشكال الـ information technology <bdi dir=\"ltr\">(L1)</bdi>.",
  "إجابة صح. الـ HCI بدأ بالكمبيوتر، بس دلوقتي بيغطي تقريباً كل أشكال الـ information technology design <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "إجابة صح. في الـ pie chart بتاعة المحاضرة، الـ Human فيه communication theory و industrial design و social science و cognitive psychology و human factors <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ pie chart حاطة الـ industrial design تحت Human. الـ Computer فيه computer graphics و operating system و programming language، والـ Interaction فيه interaction design <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "إجابة صح. الـ design considerations بتبدأ بمين الـ users وبيعملوا إيه وفين، وبعدها بنعمل optimize للـ interactions على حسب احتياجاتهم <bdi dir=\"ltr\">(L1)</bdi>.",
  "مينفعش تطابق احتياجات الـ users قبل ما تعرف هما مين، ودي أول حاجة في الـ design considerations <bdi dir=\"ltr\">(L1)</bdi>."
 ]
]);
AR.hci.lectures[2].quiz.splice(44, 0, ...[
 [
  "العكس: المحاضرة بتقول إن توليد alternatives والاختيار بينهم هو الأساس <bdi dir=\"ltr\">(L2)</bdi>. وإنك تثبت على فكرة واحدة بدري دي غلطة معروفة <bdi dir=\"ltr\">(L8)</bdi>.",
  "إجابة صح. الـ designing alternatives واحد من الـ 4 basic activities، والمحاضرة بتقول إن توليد alternatives والاختيار بينهم هو الأساس <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "الـ prototyping هو التالت، والـ discovering requirements هو الأول <bdi dir=\"ltr\">(L2)</bdi>.",
  "إجابة صح. ترتيب الـ 4 activities: الـ discovering requirements، وبعدين الـ designing alternatives، وبعدين الـ prototyping، وبعدين الـ evaluating <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "هو في العادي رخيص لأن الـ data موجودة أصلاً <bdi dir=\"ltr\">(L5)</bdi>.",
  "ده نوع research في الأول. لسه فيه design و prototyping و evaluation بعده <bdi dir=\"ltr\">(L2)</bdi>.",
  "إجابة صح. الـ secondary research بيوفر وقت ومجهود وبيدعم نتايج الـ primary، لأن حد تاني عمله خلاص <bdi dir=\"ltr\">(L2)</bdi>.",
  "بييجي بدري وبيساعدك تخطط للـ primary وتدعمه <bdi dir=\"ltr\">(L2)</bdi>."
 ]
]);
AR.hci.lectures[3].quiz.splice(24, 0, ...[
 [
  "إجابة صح. الـ cognition بيغطي التفكير والتذكر والتعلم والـ decision-making والقراية والكلام والكتابة <bdi dir=\"ltr\">(L3)</bdi>.",
  "التلاتة موجودين في لستة المحاضرة عن الـ cognition <bdi dir=\"ltr\">(L3)</bdi>."
 ],
 [
  "إجابة صح. توصية الـ attention: نظّم المعلومات عشان تشد انتباه الـ user، مثلاً بالـ perceptual boundaries (windows) والـ colors <bdi dir=\"ltr\">(L3, Attention)</bdi>.",
  "المحاضرة ذاكرة الـ colors مع الـ perceptual boundaries (windows) كطرق تشد الانتباه <bdi dir=\"ltr\">(L3)</bdi>."
 ],
 [
  "الـ slide بتقول <bdi dir=\"ltr\">\"audio and/or visual senses\"</bdi>، يعني السمع كمان محسوب <bdi dir=\"ltr\">(L3)</bdi>.",
  "إجابة صح. الـ attention بيشمل السمع و/أو البصر <bdi dir=\"ltr\">(L3)</bdi>."
 ],
 [
  "إجابة صح. دي من الـ implications بتاعة الـ perception: الـ text يتقري بسهولة، والـ icons سهل تتميّز وتتقري <bdi dir=\"ltr\">(L3)</bdi>.",
  "دي جملة الـ slide بالحرف تحت الـ perception <bdi dir=\"ltr\">(L3)</bdi>."
 ]
]);
AR.hci.lectures[4].quiz.splice(35, 0, ...[
 [
  "إجابة صح. الـ slide بتقول إن كل دول فيهم reflective cognition: بتفكر هتعمل إيه، وإيه الـ options، وإيه النتايج <bdi dir=\"ltr\">(L4)</bdi>.",
  "دي أول جملة في الـ slide بتاعة الأربعة دول <bdi dir=\"ltr\">(L4)</bdi>."
 ],
 [
  "حوالي 7 دي نصيحة مفيدة مش قانون. المحاضرة نفسها بتشكك في القاعدة، والـ icons بتتشاف مش بتتحفظ <bdi dir=\"ltr\">(L4)</bdi>.",
  "إجابة صح. كلمة \"must never\" قوية زيادة. الـ slide اللي عنوانها <bdi dir=\"ltr\">\"The problem with the classic 7 ± 2\"</bdi> بتسأل بس هل نحط 7 icons على الـ tool bar، وهل ده استخدام كويس للنظرية. حد الـ Miller عن اللي الناس بتفتكره، والـ icons قدام عين الـ user فبيتعرف عليها ومش محتاج يفتكرها <bdi dir=\"ltr\">(L4)</bdi>."
 ]
]);
AR.hci.lectures[5].quiz.splice(18, 0, ...[
 [
  "إجابة صح. دي خانة الـ drawback في جدول المقارنة: الـ secondary data ممكن تبقى قديمة أوي أو مش specific كفاية <bdi dir=\"ltr\">(L5)</bdi>.",
  "ده العيب المكتوب في جدول المحاضرة بالظبط. الميزة بتاعة الـ secondary إنه رخيص وسريع <bdi dir=\"ltr\">(L5)</bdi>."
 ],
 [
  "النصين غلط: الـ slide بتقول إنها غالباً online وسهل تتعمل <bdi dir=\"ltr\">(L5)</bdi>.",
  "إجابة صح. الـ surveys غالباً بتتعمل online وسهل تتعمل، وكمان من أرخص الطرق <bdi dir=\"ltr\">(L5)</bdi>."
 ]
]);
AR.hci.lectures[7].quiz.splice(7, 0, ...[
 [
  "3 قليل. اللستة: <bdi dir=\"ltr\">who, what, where, when, why, how</bdi> <bdi dir=\"ltr\">(L7)</bdi>.",
  "4 قليل. اللستة: <bdi dir=\"ltr\">who, what, where, when, why, how</bdi> <bdi dir=\"ltr\">(L7)</bdi>.",
  "ده الفخ: 5 كلمات بس بتبدأ بحرف W، والمحاضرة بتعدّ <bdi dir=\"ltr\">\"how\"</bdi> معاهم فيبقوا 6 <bdi dir=\"ltr\">(L7)</bdi>.",
  "إجابة صح. الـ Joyner بيقول ركّز على الـ <bdi dir=\"ltr\">6 Ws</bdi>: <bdi dir=\"ltr\">who, what, where, when, why, how</bdi> <bdi dir=\"ltr\">(L7)</bdi>."
 ]
]);
AR.hci.lectures[9].quiz.splice(10, 0, ...[
 [
  "إجابة صح. الـ progress bar بيبيّن الـ user فين وفاضله إيه في طريق خطواته ثابتة. الـ breadcrumbs بتبيّن هو فين بس <bdi dir=\"ltr\">(L9)</bdi>.",
  "دي جملة المحاضرة عن الـ progress bar. الـ breadcrumbs هي اللي بتبيّن هو فين بس <bdi dir=\"ltr\">(L9)</bdi>."
 ],
 [
  "الترتيب معكوس. الـ hi-fi مش ممكن في الأول لأن تفاصيل كتير لسه متحددتش <bdi dir=\"ltr\">(L9)</bdi>.",
  "إجابة صح. معكوسة: بنبدأ بالـ lo-fi وننقل للـ hi-fi مع تقدم الـ design <bdi dir=\"ltr\">(L9)</bdi>."
 ],
 [
  "الـ wireframe بييجي بدري ومفيهوش ألوان ولا fonts. الشكل النهائي ده الـ hi-fi <bdi dir=\"ltr\">(L9)</bdi>.",
  "إجابة صح. الـ wireframe رسم تخطيطي للـ outline الأساسي بتاع الشاشة: خطوط وأشكال بسيطة وشوية text، من غير ألوان ولا font styles <bdi dir=\"ltr\">(L9)</bdi>.",
  "ده رسم على ورق أو في tool زي Figma، مفيش برمجة <bdi dir=\"ltr\">(L9)</bdi>.",
  "بيوضح شاشة، مش الـ data متخزنة إزاي <bdi dir=\"ltr\">(L9)</bdi>."
 ]
]);
AR.hci.lectures[10].quiz.splice(7, 0, ...[
 [
  "العكس: إن شكل الـ alerts يتغير هو اللي بيلخبط الـ users <bdi dir=\"ltr\">(L10)</bdi>.",
  "الـ consistency عشان الـ user يتعرف عليها، ملهاش علاقة بالسرعة <bdi dir=\"ltr\">(L10)</bdi>.",
  "إجابة صح. الـ alert messages لازم تبقى شبه بعض في الموقع كله: متغيرش اللون ولا الـ style ولا المكان، عشان الـ user يعرفها على طول <bdi dir=\"ltr\">(L10)</bdi>.",
  "الـ alert الثابت بيحافظ على شكله ومكانه، مش بيغير الـ layout <bdi dir=\"ltr\">(L10)</bdi>."
 ]
]);
