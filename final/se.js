// Final-exam revision for se: every lecture, exam-focused summary in English and Egyptian Arabic per point. Merged by build.mjs.
window.FINAL = window.FINAL || {};
FINAL.se = {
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
  10,
  11,
  12,
  13
 ],
 "scope": "All 13 lectures",
 "scope_ar": "كل الـ 13 محاضرات",
 "sections": [
  {
   "lec": 1,
   "h": "Definitions to write word for word",
   "ar_h": "تعريفات تتكتب بالنص",
   "pts": [
    [
     "<b>Software</b> = executable code + associated libraries + documentation. In the older slides: programs, procedures, and possibly associated documentation and data.",
     "السوفتوير هو كود ومكتبات وتوثيق. وفي السلايدات القديمة برامج و procedures وممكن توثيق وبيانات."
    ],
    [
     "<b>Software engineering (IEEE)</b> = a systematic, disciplined, quantifiable approach to the development, operation and maintenance of software.",
     "تعريف الـ IEEE: منهج منظم ومنضبط وقابل للقياس، في التطوير والتشغيل والصيانة."
    ],
    [
     "<b>Older definition</b>: applies computer science and mathematics to achieve cost-effective solutions to software problems.",
     "التعريف القديم: علوم الحاسب مع الرياضيات عشان حلول موفرة لمشاكل السوفتوير."
    ],
    [
     "<b>Abstraction</b> omits irrelevant details. <b>Decomposition</b> splits into smaller independent problems. Example: ignoring how a course is stored is abstraction, splitting login from payment is decomposition.",
     "الـ abstraction بتخبي تفاصيل، والـ decomposition بتقسم. مثال: تتجاهل طريقة التخزين دي abstraction، وتفصل الدخول عن الدفع دي decomposition."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Lists that come as choices",
   "ar_h": "القوايم اللي بتيجي اختياري",
   "pts": [
    [
     "<b>Why essential (5):</b> large software, scalability, cost, dynamic nature, quality management.",
     "خمسة أسباب: حجم كبير، وتوسع، وتكلفة، وطبيعة متغيرة، وجودة."
    ],
    [
     "<b>Operational (8):</b> budget, usability, efficiency, correctness, functionality, dependability, security, safety.",
     "التشغيل تمن صفات، ومنهم الميزانية والسلامة والأمان."
    ],
    [
     "<b>Transitional (4):</b> portability, interoperability, reusability, adaptability.",
     "الانتقال أربعة، وكلهم عن الحركة بين البيئات."
    ],
    [
     "<b>Maintenance (4):</b> modularity, maintainability, flexibility, scalability.",
     "الصيانة أربعة، ومنهم المرونة والتوسع."
    ],
    [
     "<b>Process activities (4):</b> specification, development, validation, evolution. <b>Not</b> dependence.",
     "الأنشطة أربعة، والـ dependence مش منهم."
    ],
    [
     "<b>Crisis (5):</b> late, over budget, unreliable, difficult to maintain, performed poorly.",
     "الأزمة خمس صفات: تأخير، وتكلفة، وعدم ثقة، وصيانة صعبة، وأداء ضعيف."
    ],
    [
     "<b>Challenges (3):</b> heterogeneity, delivery, trust.",
     "التحديات تلاتة: التنوع والتسليم والثقة."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Comparisons",
   "ar_h": "المقارنات",
   "pts": [
    [
     "<b>Programming</b>: narrow, one task, hours or days. <b>Software engineering</b>: broad, whole lifecycle, months or years.",
     "البرمجة ضيقة وقصيرة، والهندسة واسعة وطويلة."
    ],
    [
     "<b>Generic</b>: any customer, the developer owns the specification. <b>Customized</b>: one customer, who owns the specification. The dentist appointments system is generic.",
     "الـ generic قراره عند المطور، والـ customized قراره عند العميل. ونظام مواعيد الأسنان generic."
    ],
    [
     "<b>Computer science</b> = theory. <b>Software engineering</b> = practice. <b>Systems engineering</b> = hardware + software + process, and contains software engineering.",
     "علوم الحاسب نظري، وهندسة السوفتوير عملي، وهندسة النظم أوسع وبتحتوي هندسة السوفتوير."
    ],
    [
     "<b>Functional</b> = what the system does. <b>Non-functional</b> = how well it does it.",
     "الأولى الوظيفة نفسها، والتانية جودة تنفيذها."
    ],
    [
     "<b>Costs</b>: about 60% development, 40% testing. For custom software, evolution often costs more than development.",
     "التكلفة حوالي 60% تطوير و40% اختبار، والـ evolution في المخصوص غالبًا أكتر من التطوير."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Software engineering is essential for managing the challenge of ...</b>: scalability (Exam 2025/26). \"Small software\" and \"static nature\" are the opposites of the slide.",
     "امتحان 2025/26 سأل عن التحدي والإجابة Scalability. الاختيارات التانية عكس السلايد."
    ],
    [
     "<b>Good software satisfies ...</b>: usability, reusability and maintainability, so all answers (Exam 2025/26).",
     "امتحان 2025/26 كمان: صفة من كل جانب، والإجابة الكل."
    ],
    [
     "<b>Attributes of good software</b>: Maintainability & functionality (both 2023/24 exams and the revision sheet).",
     "صفات السوفتوير الكويس جت في ورقتين 2023/24 وفي الشيت: الاختيار اللي فيه الصفتين."
    ],
    [
     "<b>Which is not a software process activity?</b> Dependence (Exam 2023/24, first term).",
     "سؤال مين مش من الأنشطة جه في 2023/24 ترم أول، والإجابة Dependence."
    ],
    [
     "<b>IEEE definition of software</b>, true (Exam 2021/22).",
     "تعريف السوفتوير جه صح وغلط في 2021/22 والإجابة صح."
    ],
    [
     "<b>Revision sheet traps, all false:</b> computer engineering \"generally not covers\"; software \"can be manufactured\" like other artifacts; umbrella activities \"only in the initial phases\"; software succeeds by \"the objectives of its designers\".",
     "فخاخ الشيت الأربعة كلها غلط: كلمة not مع الـ computer engineering، والتصنيع، وكلمة only مع الـ umbrella activities، وكلمة designers."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "The five phases (write them every year)",
   "ar_h": "الخمس مراحل: السؤال اللي بيتكرر",
   "pts": [
    [
     "<b>1. Requirements analysis and definition:</b> services, constraints, goals, by consultation with the user, understandable by users and staff.",
     "الأولى متطلبات: خدمات وقيود وأهداف بالاتفاق مع المستخدم."
    ],
    [
     "<b>2. System and software design:</b> split to hardware or software, then represent the functions ready to become programs.",
     "التانية تصميم: توزيع هاردوير وسوفتوير، وبعده تمثيل الوظايف."
    ],
    [
     "<b>3. Implementation and unit testing:</b> programs or program units, each verified against its specification.",
     "التالتة كتابة الوحدات واختبار كل وحدة لوحدها."
    ],
    [
     "<b>4. System testing:</b> units integrated and tested as a complete system, then delivered to the customer.",
     "الرابعة اختبار النظام كله متجمع، وبعدها التسليم."
    ],
    [
     "<b>5. Operation and maintenance:</b> the longest. Correct errors, improve units, enhance services.",
     "الخامسة أطول مرحلة: تصليح وتحسين وتطوير."
    ],
    [
     "<b>Figure:</b> four steps down, with arrows from Operations and Maintenance back to every step.",
     "الرسمة أربع درجات، وصندوق الصيانة طالع منه سهم لكل درجة."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "The models in one line each",
   "ar_h": "كل نموذج في سطر",
   "pts": [
    [
     "<b>Classical waterfall:</b> sequential, theoretical, rigid. Feature: <b>linearity</b>.",
     "الـ waterfall الكلاسيكي خطي ونظري وجامد."
    ],
    [
     "<b>Iterative waterfall:</b> adds <b>feedback paths</b> for error correction.",
     "الـ iterative هو نفسه ومعاه طرق رجوع."
    ],
    [
     "<b>Prototyping:</b> a <b>toy version</b>. Loop: design, prototyping, customer evaluation, review. Best for GUI and unclear requirements.",
     "الـ prototyping نسخة لعبة، ومناسب للـ GUI والمتطلبات الناقصة."
    ],
    [
     "<b>Evolutionary:</b> <b>successive versions</b> (incremental). Hard to divide into acceptable versions.",
     "الـ evolutionary نسخ شغالة ورا بعض، وعيبه صعوبة التقسيم."
    ],
    [
     "<b>Spiral:</b> each loop is a phase with four quadrants. Feature: <b>risk management</b>. Large, complex projects.",
     "الـ spiral كل لفة مرحلة، وأهم حاجة المخاطر، وللمشاريع الكبيرة."
    ],
    [
     "<b>V-model:</b> <b>testing</b> from the start. Verification goes down the left, validation goes up the right.",
     "الـ V-model اختبار من أول يوم: شمال verification ويمين validation."
    ],
    [
     "<b>Agile:</b> small tested releases. Feature: <b>feedback</b> from people.",
     "الـ Agile إصدارات صغيرة والتحكم برأي الناس."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "V-model pairs, XP and Scrum",
   "ar_h": "أزواج الـ V-model والـ XP والـ Scrum",
   "pts": [
    [
     "Requirements with <b>acceptance</b>, functional specifications with <b>system</b>, system design with <b>integration</b>, unit design with <b>unit</b> test. Example: a wrong interface between two modules is caught in the integration test.",
     "أربع أزواج من فوق لتحت. مثال: غلطة في الربط بين جزئين بتتمسك في الـ integration test."
    ],
    [
     "<b>Acceptance tests are done by the customers.</b>",
     "العميل هو اللي بيعمل الـ acceptance test."
    ],
    [
     "<b>XP cycle:</b> user story, tasks, release, evaluation. <b>Principles:</b> incremental planning, small release, simple design, test, refactoring, pair programmers.",
     "دورة الـ XP أربع خطوات، ومبادئه ستة."
    ],
    [
     "<b>Scrum:</b> team (up to 7), product owner, scrum master, product backlog.",
     "الـ Scrum فيه فريق وصاحب منتج و scrum master وقايمة شغل."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Costs",
   "ar_h": "التكلفة",
   "pts": [
    [
     "<b>Fig. 4 peaks:</b> requirements and design 46% in command and control, testing 50% in operating systems, implementation 28% in business systems.",
     "أعلى نسبة تصميم في أنظمة التحكم، وأعلى اختبار في أنظمة التشغيل، وأعلى تنفيذ في أنظمة الأعمال."
    ],
    [
     "<b>Maintenance</b> costs 2 to 4 times the development, because requirements change. Example: development $50,000 gives maintenance of $100,000 to $200,000.",
     "الصيانة من مرتين لأربع مرات. مثال: تطوير بـ 50 ألف معناه صيانة من 100 لـ 200 ألف."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Phases of the software life cycle</b>, essay, 5 marks (Exam 2021/22, Exam 2022/23, both 2023/24 exams, and the revision sheet).",
     "مراحل دورة الحياة مقالي 5 درجات في أربع امتحانات وفي الشيت. لازم تتحفظ."
    ],
    [
     "<b>Which SDLC is best and why?</b> written (Exam 2025/26, Question 2b).",
     "أنهي نموذج أحسن وليه، مقالي في 2025/26."
    ],
    [
     "<b>Most important feature</b> of Waterfall, Agile, Spiral, V-model: linearity, feedback, risk management, testing (Exam 2025/26, four choices).",
     "أهم ميزة لكل نموذج، أربع أسئلة اختيار في 2025/26."
    ],
    [
     "<b>Definitions:</b> \"descriptive and diagrammatic representation\" is SDLC; \"sequential approach\" is waterfall (Exam 2025/26).",
     "تعريفين في 2025/26: الوصف والرسم معناه SDLC، والتسلسلي معناه waterfall."
    ],
    [
     "<b>Which SDLC for ...?</b> GUI: prototype. New text editor: iterative waterfall, our choice (Exam 2025/26).",
     "اختيار النموذج في 2025/26: الـ GUI إجابته prototype، والـ text editor اخترنا iterative waterfall."
    ],
    [
     "<b>Revision sheet:</b> \"seven phases\" is false (five); Scrum emphasizes incremental progress; \"only deliverable is the working program\" is false.",
     "الشيت: المراحل خمسة مش سبعة، والـ Scrum تقدم تدريجي، والـ agile بيطلّع حاجات غير البرنامج."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "The framework in one look",
   "ar_h": "الـ framework في نظرة واحدة",
   "pts": [
    [
     "<b>Goals (3):</b> correctness, usability, cost effectiveness.",
     "الأهداف التلاتة: يشتغل صح، وسهل على الناس، وتكلفته مناسبة."
    ],
    [
     "<b>Activities (5):</b> requirements, design, implementation, validation, support.",
     "الأنشطة الخمسة بالترتيب ده بالظبط."
    ],
    [
     "<b>Principles (4):</b> system design, software design, process support, process management.",
     "المبادئ الأربعة: اتنين design واتنين process."
    ],
    [
     "<b>Process:</b> steps to produce a finished product that both meets its requirements and satisfies the goals.",
     "الـ process هي الخطوات اللي بتلبي الـ requirements والأهداف مع بعض."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Sentences to know word for word",
   "ar_h": "جمل تتحفظ بالحرف",
   "pts": [
    [
     "<b>Correctness:</b> performs its intended function properly, consistently, and predictably.",
     "المنتج بيعمل وظيفته صح وباستمرار وبشكل متوقع."
    ],
    [
     "<b>Cost effectiveness:</b> total development and operational costs <b>meet</b> users' needs.",
     "إجمالي التكلفة <b>بيناسب</b> احتياج المستخدمين."
    ],
    [
     "<b>Requirements:</b> define the problem and the constraints the product <b>must satisfy</b>.",
     "نعرّف المشكلة والقيود اللي <b>لازم</b> تتحقق."
    ],
    [
     "<b>Detailed design</b> produces the <b>internal</b> module designs.",
     "الـ detailed design بيطلع التصميم <b>الداخلي</b>."
    ],
    [
     "<b>Requirement</b> is validated with <b>users and designers</b>; the final step assures the product <b>meets</b> users' needs.",
     "المراجعة مع <b>الـ users والـ designers</b>، والخطوة الأخيرة بتأكد إنه <b>بيلبي</b> الاحتياج."
    ],
    [
     "<b>Software requirements</b> are generally produced by the <b>system design</b> activity.",
     "الـ software requirements بيطلعوا من الـ <b>system design</b>."
    ],
    [
     "<b>Support systems</b> include the <b>full</b> life cycle, from early requirements through <b>final</b> test and field support.",
     "أنظمة الدعم فيها الـ life cycle <b>كاملة</b> لحد الـ <b>final test</b>."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Design considerations and maturity levels",
   "ar_h": "اعتبارات التصميم ومستويات الـ maturity",
   "pts": [
    [
     "<b>Modularity</b> = how systems should be structured. <b>Abstraction and information hiding</b> = unessential information inaccessible. <b>Localization</b> = related things close. <b>Uniformity</b> = consistency. <b>Conformability</b> = information to verify correctness is explicit.",
     "الـ modularity للتركيب، والـ hiding بيمنع الوصول للي مش مهم، والـ localization بيقرب المرتبط، والـ uniformity اتساق، والـ conformability معلومات التحقق مكتوبة."
    ],
    [
     "<b>Levels:</b> 1 initial (ad hoc), 2 repeatable (basic controls), 3 defined (process group), 4 managed (measurements), 5 optimizing (improvement).",
     "المستويات: عشوائي، وبعده ضوابط، وبعده process group، وبعده قياسات، وبعده تحسين مستمر."
    ],
    [
     "<b>Example:</b> a company that plans every project, but where each team has its own method, is at <b>level 2</b>.",
     "مثال: شركة بتخطط لكل مشروع بس كل فريق ليه طريقته، تبقى في <b>المستوى 2</b>."
    ],
    [
     "<b>167 projects:</b> about 85% at level 1, 14% at level 2, very few at level 3.",
     "الأرقام: حوالي 85% في المستوى الأول و 14% في التاني، وقليل جدًا في التالت."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Reliability",
   "ar_h": "الـ reliability",
   "pts": [
    [
     "<b>Definition:</b> how well software provides the services expected of it by its users. Reliable = correct + meets its initial specifications + performs as specified.",
     "مقياس لحد فين بيقدم الخدمات المتوقعة. وشرطه: صح، ومطابق للـ specification، وبيشتغل زي ما اتكتب."
    ],
    [
     "<b>Four aspects:</b> environment and specification, design, implementation, documentation.",
     "أربع حاجات بالترتيب: specification و design و implementation و documentation."
    ],
    [
     "The documentation <b>must</b> describe system facilities correctly and point out critical areas.",
     "الـ documentation <b>لازم</b> توصف الإمكانيات صح وتنبه للأماكن الحرجة."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Essay, 5 marks:</b> clarify the software engineering framework goals (Exam 2024/25).",
     "سؤال مقالي بـ 5 درجات عن أهداف الـ framework (Exam 2024/25)."
    ],
    [
     "<b>True or false</b> with one word changed, in every paper from 2021/22 to 2024/25: must satisfy, internal, should, inaccessible, meets, final test.",
     "صح وغلط بكلمة متغيرة في كل ورقة من 2021/22 لحد 2024/25. الكلمات: must satisfy و internal و should و inaccessible و meets و final test."
    ],
    [
     "<b>Choices that repeat:</b> requirement validated with users and designers; support systems include the full life cycle; modularity as the feature of code.",
     "اختيارات متكررة: المراجعة مع users و designers، والـ full life cycle، والـ modularity."
    ],
    [
     "<b>On the revision sheet as essays:</b> framework goals, framework activities, design considerations, software reliability.",
     "عناوين مقالي في شيت المراجعة: الأهداف، والأنشطة، واعتبارات التصميم، والـ reliability."
    ],
    [
     "The newest slides and the 2025/26 paper have nothing from this lecture, so study it after the newest lectures.",
     "السلايدز الجديدة وامتحان 2025/26 مفيهمش حاجة من هنا، فذاكرها بعد المحاضرات الجديدة."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "DevOps in one page",
   "ar_h": "الـ DevOps في صفحة",
   "pts": [
    [
     "<b>Definition</b>: a culture which promotes collaboration between Development and Operations to deploy code to production faster in an automated and repeatable way.",
     "التعريف: ثقافة تعاون بين الـ development والـ operations عشان الكود ينزل أسرع وبشكل آلي ومتكرر."
    ],
    [
     "<b>Loop</b>: Plan, Code, Build, Test, Release, Deploy, Operate, Monitor, back to Plan. Drawn as an infinity sign.",
     "الدورة: plan ثم code ثم build ثم test ثم release ثم deploy ثم operate ثم monitor، ونرجع للأول. وبترسمها إنفينيتي."
    ],
    [
     "<b>One tool each</b>: Code Git, Build Maven, Test JUnit, Release Jenkins, Deploy Docker, Operate Kubernetes, Monitor Nagios. Plan: none on the slide.",
     "أداة لكل مرحلة: الـ code معاه Git، والـ build معاه Maven، والـ test معاه JUnit، والـ release معاه Jenkins، والـ deploy معاه Docker، والـ operate معاه Kubernetes، والـ monitor معاه Nagios."
    ],
    [
     "<b>DevOps against Agile</b>: both teams or development only; CI, CD, CT or Scrum, Kanban; time and quality equal or time first; feedback from monitoring tools or from customers; automation or agility only.",
     "الفرق عن الـ Agile: الفريقين ولا التطوير بس، الوقت والجودة متساويين ولا الوقت الأول، الـ feedback من أدوات المراقبة ولا من العملاء، وفيه automation ولا لأ."
    ],
    [
     "<b>Git</b> is local version control software; <b>GitHub</b> is the cloud service that hosts Git repositories.",
     "الـ Git على جهازك، والـ GitHub على الـ cloud."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Requirements",
   "ar_h": "الـ requirements",
   "pts": [
    [
     "<b>Six analyst questions</b>: the problem, why solve it, possible solutions, exact input and output data, likely complexities, data formats with external systems.",
     "أسئلة الـ analyst الستة: المشكلة، ليه نحلها، الحلول، الداتا الداخلة والخارجة، الصعوبات، وشكل تبادل البيانات مع الخارج."
    ],
    [
     "<b>Stakeholders</b>: end users, clients and sponsors, development team. Direct or indirect interest.",
     "الـ stakeholders: المستخدمين، والعملاء والممولين، وفريق التطوير. ومصلحتهم مباشرة أو غير مباشرة."
    ],
    [
     "<b>Functional</b> = what the system must do. <b>Non-functional</b> = how it behaves (performance, security, reliability, usability, scalability, maintainability, portability).",
     "الـ functional يعني بيعمل إيه، والـ non-functional يعني بيتصرف إزاي: سرعة وأمان وسهولة وتحمل."
    ],
    [
     "<b>Example</b>: \"process card payments\" is functional; \"checkout in under 3 seconds\" is non-functional.",
     "مثال: الدفع بالكارت functional، وإنه يخلص في أقل من 3 ثواني non-functional."
    ],
    [
     "<b>Writing one</b>: R1 withdraw cash, then R1.1 option, R1.2 account type, R1.3 amount; each with input and output.",
     "إزاي تكتبها: R1 سحب، وتحتها R1.1 و R1.2 و R1.3، وكل واحدة بـ input و output."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "The SRS",
   "ar_h": "الـ SRS",
   "pts": [
    [
     "<b>Parts (lecture)</b>: functional, non-functional, goals of implementation. <b>Components (lab)</b>: introduction, overall description, specific requirements.",
     "الأجزاء في المحاضرة: functional و non-functional و goals of implementation. وفي السكشن: introduction و overall description و specific requirements."
    ],
    [
     "<b>Six properties</b>: concise, structured, black-box view, conceptual integrity, response to undesired events, verifiable.",
     "الصفات الستة: مختصر، منظم، black-box view، فيه conceptual integrity، رد على الأحداث غير المرغوبة، و verifiable."
    ],
    [
     "<b>Without it</b>: wrong system for the customer, developers guess, maintenance is hard, manuals are hard. <b>Unstructured</b>: hard to understand, hard to modify, no conceptual integrity, ambiguous.",
     "من غيره: السيستم غلط والمبرمج بيخمن والصيانة والـ manuals صعبة. ولو مش منظم: صعب الفهم والتعديل وغامض."
    ],
    [
     "<b>RTM</b>: follows each requirement from its origin to the final product (lineage, accountability, traceability).",
     "الـ RTM بيتابع كل requirement من أصله للمنتج النهائي."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Decision tree and table",
   "ar_h": "الـ decision tree والـ decision table",
   "pts": [
    [
     "<b>Tree</b>: edges are conditions, leaves are actions. <b>Table</b>: conditions on top, actions below, each column a rule.",
     "الشجرة: الـ edges شروط والـ leaves هي الـ actions. الجدول: الشروط فوق والـ actions تحت وكل عمود rule."
    ],
    [
     "<b>Method</b>: n yes/no conditions give 2<sup>n</sup> rules; mark the actions; merge columns with the same actions and put a dash.",
     "الطريقة: عدد الـ rules يساوي 2 أس عدد الشروط، علّم الـ actions، وادمج الأعمدة المتشابهة وحط شرطة."
    ],
    [
     "<b>Worked example</b>: sales promotion has 3 conditions, 8 rules, then 4: (Y,Y,Y) 5% + 5%; (Y,Y,N) 5%; (Y,N,-) 25$ coupon; (N,-,-) 5$ coupon.",
     "مثال الخصومات: 3 شروط يبقوا 8 rules وبعد التبسيط 4: مميز وطلب كبير وكارت ياخد 5% مرتين، من غير كارت 5%، مميز بطلب صغير كوبون 25، وغير المميز كوبون 5."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>\"Describe with drawing the DevOps model\"</b> (Exam 2025/2026, Question 2a): definition, the loop with eight stages, a line for each stage, then the features.",
     "سؤال \"Describe with drawing the DevOps model\" جه في <bdi dir=\"ltr\">Exam 2025/2026</bdi>: التعريف والرسمة بالـ 8 مراحل وسطر لكل مرحلة وبعدهم المميزات."
    ],
    [
     "<b>\"What is a Functional Requirement?\"</b> (Exam 2023/2024, first term): it specifies the tasks the program must complete.",
     "سؤال \"What is a Functional Requirement?\" جه في <bdi dir=\"ltr\">Exam 2023/2024</bdi> الترم الأول: المهام اللي البرنامج لازم يعملها."
    ],
    [
     "<b>Likely next</b>: the sales promotion tree and table is a solved question in the slides that no paper we have has asked yet. Practise drawing both from memory.",
     "متوقع: سؤال الخصومات محلول في السلايدات ولسه مجاش في أي ورقة عندنا، فاتدرب ترسم الشجرة والجدول من دماغك."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Definitions to know word for word",
   "ar_h": "تعريفات تتحفظ بالحرف",
   "pts": [
    [
     "<b>Requirements analysis and definition:</b> establishing what services the system should provide and the constraints under which it must operate.",
     "تحديد الخدمات والقيود."
    ],
    [
     "<b>User defines</b> his requirements, goals and constraints; <b>software staff</b> must fully understand <b>all</b> the user's definitions and terminologies.",
     "المستخدم بيحدد تلات حاجات، والفريق لازم يفهم <b>كل</b> تعريفاته ومصطلحاته."
    ],
    [
     "<b>Requirement</b> = can be <b>tested</b>. <b>Goal</b> = more general characteristic. Example: \"within 2 seconds\" against \"fast\".",
     "الـ requirement ينفع يتختبر والـ goal صفة عامة. زي في خلال ثانيتين مقابل سريع."
    ],
    [
     "<b>Requirements document:</b> a set of precisely stated properties or constraints, which a software system must satisfy.",
     "خصائص أو قيود مكتوبة بدقة ولازم تتحقق."
    ],
    [
     "<b>Non-functional requirement:</b> a restriction or constraint placed on the system service.",
     "قيد محطوط على خدمة النظام."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Lists",
   "ar_h": "القوايم",
   "pts": [
    [
     "<b>Nine parts:</b> introduction, hardware, conceptual model, functional, database, non-functional, maintenance information, glossary, index.",
     "تسع أجزاء بالترتيب ده."
    ],
    [
     "<b>System model (Salter):</b> control, function, data.",
     "تلات عناصر: control و function و data."
    ],
    [
     "<b>Natural language, two problems:</b> kinds of requirements not distinguished; several requirements in one paragraph.",
     "مشكلتين: الأنواع متلخبطة، وكذا requirement في فقرة واحدة."
    ],
    [
     "<b>Languages:</b> RSL = real-time; PSL/PSA = information processing; SADT = management information systems (no report generator).",
     "كل لغة وتخصصها، والـ SADT بس اللي مش محتاجة report generator."
    ],
    [
     "<b>Semantics:</b> operational, denotational, axiomatic. <b>Algebraic specification:</b> interface part and axioms part.",
     "تلات طرق للـ semantics، وجزئين للـ algebraic."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "The two figures",
   "ar_h": "الرسمتين",
   "pts": [
    [
     "<b>Office (Fig. 9):</b> User to Electronic Mail, Document Preparation, Information Retrieval, Spreadsheet. Mail to Communication and Database. Document Preparation and Spreadsheet to Information Retrieval. Communication and Information Retrieval to Database.",
     "نظام المكتب: الـ User لأربع خدمات، والميل للـ Communication والـ Database، والـ Document Preparation والـ Spreadsheet للـ Information Retrieval، والاتنين اللي تحت للـ Database."
    ],
    [
     "<b>Mail (Fig. 10):</b> User to Send, File, Read, Acknowledge, Forward. Send to Communication System. Acknowledge and Forward to Send. File, Read, Delete to Document Database.",
     "نظام الميل: الـ User لخمس خدمات، والـ Send للـ Communication، والـ Acknowledge والـ Forward للـ Send، والـ File والـ Read والـ Delete للـ Document Database."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Specification",
   "ar_h": "الـ specification",
   "pts": [
    [
     "<b>Software specification:</b> part of design, expressed in a <b>high-level</b> abstract way; abstract definitions of components, <b>not</b> user services.",
     "جزء من الـ design بشكل <b>high-level</b>، عن الـ components <b>مش</b> الـ user services."
    ],
    [
     "<b>Three design stages:</b> specify the components, high-level design of their relations, detailed design of each.",
     "تلات مراحل: specification، وبعدها العلاقات، وبعدها تفصيل كل component."
    ],
    [
     "<b>Formal:</b> a notation which is mathematically sound. <b>Advantages:</b> prove, study mathematically, process by computer. <b>Problem:</b> difficult for large systems.",
     "الـ formal سليمة رياضيًا. المميزات: إثبات ودراسة ومعالجة. والعيب صعبة في الأنظمة الكبيرة."
    ],
    [
     "<b>Interface</b> = input and output constraints. <b>Operational</b> = the transformation written explicitly.",
     "الـ interface قيود بس، والـ operational بتكتب التحويل."
    ],
    [
     "<b>Example:</b> from <code>pop(push(s,x)) = s</code> and <code>top(push(s,x)) = x</code>, <code>top(pop(push(push(new,5),8)))</code> is 5.",
     "مثال على الـ axioms: ناتج <code>top(pop(push(push(new,5),8)))</code> هو 5."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Essay:</b> conceptual model of an electronic mail system (Exam 2022/23); of an office system (Exam 2021/22).",
     "مقالي رسمة: الميل في Exam 2022/23، والمكتب في Exam 2021/22."
    ],
    [
     "<b>Essay:</b> advantages of formal specifications of software components (Exam 2021/22).",
     "مقالي مميزات الـ formal specification في Exam 2021/22."
    ],
    [
     "<b>Choices:</b> definition of requirements analysis (twice), a requirement can be tested, what the user defines in the first phase (Exams 2021/22 and 2022/23).",
     "اختيارات: تعريف الـ requirements analysis، والـ requirement ينفع يتختبر، والمستخدم بيحدد إيه."
    ],
    [
     "<b>True or false (Exams 2021/22 to 2024/25):</b> interface specification (true), \"components, user services\" (false), \"low-level abstract way\" (false), definition of non-functional (true).",
     "صح وغلط: الـ interface specification صح، وشيل كلمة not غلط، و low-level غلط، وتعريف الـ non-functional صح."
    ],
    [
     "The 2025/26 paper asked nothing from these older slides; its requirements material is in Lecture 4.",
     "امتحان 2025/26 مجابش من السلايدز دي، والـ requirements الجديدة في المحاضرة 4."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Definitions to write word for word",
   "ar_h": "تعريفات تتكتب بالنص",
   "pts": [
    [
     "<b>Software design:</b> a process to transform user requirements into some suitable form, which helps the programmer in software coding and implementation (\"what\" to \"how\").",
     "الـ design بيحوّل طلبات المستخدم لشكل يساعد المبرمج، يعني من \"إيه\" لـ \"إزاي\"."
    ],
    [
     "<b>Four levels:</b> data (data structures), architectural (structural units, classes), high-level (sub-systems and modules), detailed (logical structure of each module and interfaces).",
     "المستويات بالترتيب أربعة، واربط كل واحد بالناتج بتاعه."
    ],
    [
     "<b>Modularization:</b> dividing a software system into discrete and independent modules; \"divide and conquer\".",
     "تقسيم السيستم لأجزاء مستقلة بفكرة \"فرّق تسُد\"."
    ],
    [
     "<b>Cohesion:</b> <b>intra</b>-dependability within elements of a module, want HIGH. <b>Coupling:</b> <b>inter</b>-dependability among modules, want LOW.",
     "الأول جوه الـ module وعايزينه عالي، والتاني بين الـ modules وعايزينه واطي."
    ],
    [
     "<b>Top-down:</b> whole system, decompose, from scratch. <b>Bottom-up:</b> basic components, compose, from an existing system.",
     "من فوق لتحت لو من الصفر، ومن تحت لفوق لو فيه سيستم موجود."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "DFD rules",
   "ar_h": "قواعد الـ DFD",
   "pts": [
    [
     "<b>DFD:</b> graphical representation of data flow in an information system. No control, no branches (that is the flowchart).",
     "رسمة لحركة الداتا بس، والـ control مكانه الـ flowchart."
    ],
    [
     "<b>Symbols:</b> rectangle = entity, circle = process, two parallel lines = data store, arrow = data flow.",
     "المستطيل entity، والدايرة process، والخطين store، والسهم داتا بتتحرك."
    ],
    [
     "<b>Context diagram = level 0:</b> one bubble numbered 0, external entities, named flows. Then 0.1, 0.2 ...; children of x are x.1, x.2 ...",
     "دايرة واحدة رقمها 0، وبعدها 0.1 و 0.2، وكل دايرة ولادها بياخدوا رقمها الأول."
    ],
    [
     "<b>Balancing:</b> flows into and out of a bubble must match the next level.",
     "الداخل والخارج ثابتين بين المستويات."
    ],
    [
     "<b>Guidelines:</b> single bubble with noun name; entities only in the context diagram; 3 to 7 bubbles for each decomposition.",
     "تلات قواعد: دايرة واحدة، والـ entities في الـ context بس، ومن 3 لـ 7 دواير."
    ],
    [
     "<b>Shortcomings:</b> imprecise labels, no control aspects, subjective decomposition, no specific guidance.",
     "العيوب أربعة: اسم مش كفاية، ومفيش control، وتقسيم بالرأي، ومفيش طريقة محددة."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Data dictionary",
   "ar_h": "الـ data dictionary",
   "pts": [
    [
     "<b>Notation:</b> <code>+</code> made of; <code>[a,b]</code> one of; <code>(b)</code> optional; <code>{x}5</code> five times; <code>{x}*</code> zero or more; <code>=</code> equivalence; <code>/* */</code> comment.",
     "الزائد معناها متكون من، والمربع اختيار، والعادي اختياري، والمعقوف تكرار."
    ],
    [
     "<b>Worked example, Tic-Tac-Toe:</b> move: integer /* 1 to 9 */; display: game + result; game: board; board: {integer}9; result: [\"computer won\", \"human won\", \"draw\"].",
     "مثال محلول لازم يتحفظ: خمس سطور للعبة."
    ],
    [
     "<b>Supermarket ‡ (ours):</b> customer-details = residence-address + telephone-number + driving-license-number; sales-info = {CN + purchase-value}*; winner-list = surprise-gift-winner-list + gold-coin-winner-list; the first list is {...}10, the second is {...}*.",
     "السوبر ماركت حلنا إحنا ‡: بيانات العميل تلات حاجات، وقايمة الهدايا عددها 10، وقايمة الدهب عددها مفتوح."
    ],
    [
     "<b>Check:</b> every arrow name and every store in your drawing has a line, and every line ends in simple types.",
     "راجع إن كل سهم وكل store ليه سطر، وإن كل سطر بيوصل في الآخر لنوع بسيط."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Drawing a DFD in the exam",
   "ar_h": "إزاي ترسم DFD في الامتحان",
   "pts": [
    [
     "<b>1.</b> Underline who gives data and who gets it: these are the entities. Draw them around bubble 0.",
     "أول خطوة: طلّع مين بيدّي داتا ومين بياخد، وارسمهم حوالين الدايرة رقم 0."
    ],
    [
     "<b>2.</b> Turn the verbs of the text into 3 to 7 bubbles, for example Register-customer, Register-sales, Generate-winner-list.",
     "تاني خطوة: الأفعال اللي في النص تبقى دواير، من 3 لـ 7."
    ],
    [
     "<b>3.</b> Data kept for later is a store: board, Customer-data, Sales-info. Data goes in or out of a store only through a bubble ‡.",
     "تالت خطوة: أي داتا هنحتاجها بعدين تبقى store، وماتدخلش ولا تخرج غير عن طريق دايرة ‡."
    ],
    [
     "<b>4.</b> Name every flow, number every bubble, check that both levels balance.",
     "آخر خطوة: سمّي كل سهم، ورقّم كل دايرة، واتأكد إنها balanced."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Tic-Tac-Toe:</b> draw the context diagram and level 1 DFD, then write its data dictionary (Exam 2025/2026).",
     "لعبة Tic-Tac-Toe جت كاملة: الرسمتين والـ dictionary (فاينال 2025/2026)."
    ],
    [
     "<b>MCQ:</b> which technique measures inter-dependability among modules (coupling), and which measures intra-dependability within a module (cohesion) (Exam 2025/2026).",
     "سؤالين اختياري على الـ cohesion والـ coupling (فاينال 2025/2026)."
    ],
    [
     "<b>Likely next:</b> the same two questions on the supermarket or the RMS example, because the slides solve them in the same way.",
     "المتوقع بعد كده: نفس السؤال على السوبر ماركت أو الـ RMS."
    ],
    [
     "<b>Older papers</b> ask the older chapter: the payroll DFD and the sentence \"each stage in the diagram\" (Lecture 7).",
     "الامتحانات الأقدم بتسأل من الشابتر القديم: رسمة المرتبات وجملة \"each stage\" (محاضرة 7)."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Sentences the exams copy",
   "ar_h": "جمل الامتحان بينقلها بالنص",
   "pts": [
    [
     "<b>Classification:</b> top-down functional design and object oriented design.",
     "التصنيف اتنين بس، واللي بييجي في الاختيارات الأول منهم."
    ],
    [
     "Each program may then be designed in forms of <b>interacting sub components</b>.",
     "الكلمة المطلوبة هي <bdi dir=\"ltr\">sub components</bdi>."
    ],
    [
     "DFD document describes how <b>data input</b> is transformed to be output, with <b>each</b> stage representing distinct transformation. \"One stage\" = false.",
     "كلمة each صح، وكلمة one غلط."
    ],
    [
     "<b>Structure charts</b> describe the <b>programming system</b> as a hierarchy of parts, displayed as a tree.",
     "الـ structure charts بتوصف الـ <bdi dir=\"ltr\">programming system</bdi> على شكل شجرة."
    ],
    [
     "<b>Mathematical verification</b> of design correctness is a <b>difficult and expensive</b> process.",
     "صعبة وغالية، الاتنين مع بعض."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Notations",
   "ar_h": "الـ notations",
   "pts": [
    [
     "<b>High level:</b> DFD and structure charts. <b>Detailed and control:</b> DDL. Flowcharts are informal and inadequate.",
     "المستوى العالي DFD و structure charts، والتفاصيل DDL، والـ flowcharts مش كفاية."
    ],
    [
     "<b>DFD parts:</b> annotated arrows, annotated bubbles, operators * and +. No control, no sequencing.",
     "تلات مكونات، ومفيش control ولا ترتيب."
    ],
    [
     "<b>Structure chart symbols:</b> rectangle, arrow, circled arrow. No order of activation.",
     "تلات رموز، ومش بيقول مين الأول."
    ],
    [
     "<b>Worked example, payroll DFD:</b> read employee record + read monthly pay data, then validate, then compute salary (with pay rates and tax tables), then tax, pension, payslip, bank, social security.",
     "مثال المرتبات: قرايتين، تأكيد، حساب، وخمس مخارج."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Methods",
   "ar_h": "طرق التصميم",
   "pts": [
    [
     "<b>Five stages:</b> understand the problem; gross features of a solution; DFD; structure chart; describe each abstraction.",
     "خمس مراحل بالترتيب ده بالظبط."
    ],
    [
     "<b>Aim of DFD to structure chart:</b> high cohesion, low coupling; units for input, output, transform or coordinate flow.",
     "الهدف ترابط عالي واعتماد قليل، وكل unit ليها نوع واحد من أربعة."
    ],
    [
     "<b>Object-oriented:</b> objects with permitted operations, message passing, information hiding, abstract data types; most natural at the highest and lowest levels.",
     "الـ objects بتتكلم برسايل، والأسلوب ده طبيعي في أعلى وأقل مستوى."
    ],
    [
     "No single approach fits a large system: combine both.",
     "مفيش أسلوب واحد ينفع لكل حاجة، بنجمع الاتنين."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Validation and architecture",
   "ar_h": "الـ validation والـ architecture",
   "pts": [
    [
     "<b>Two aims:</b> correct (verification: proof or informal argument) and valid (meets the requirements in full: design reviews).",
     "الأول بالإثبات والتاني بالمراجعة."
    ],
    [
     "<b>Proof:</b> Ada, on the implementation; C, on the detailed design.",
     "مع Ada نثبت الكود، ومع C نثبت التصميم."
    ],
    [
     "<b>Phenomena, library example:</b> physical book = environment-hidden; bar code = environment-visible; internal identifier = implementation-hidden.",
     "الكتاب مخفي، والـ bar code ظاهر، والـ pointer مخفي جوه البرنامج."
    ],
    [
     "<b>Client-server:</b> servers, clients, network. <b>Generic</b> model bottom-up, <b>reference</b> model top-down (OSI, 7 layers).",
     "تلات أجزاء للـ client-server، والـ reference model مثاله الـ OSI."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>True or false, DFD \"one stage\"</b> (Exam 2024/2025, 2023/2024 first term, 2022/2023, 2021/2022): false.",
     "جملة one stage جت أربع مرات، وإجابتها غلط."
    ],
    [
     "<b>MCQ:</b> classification (both 2023/2024 papers, 2022/2023); DFD describes data input (both 2023/2024, 2022/2023, 2021/2022); interacting sub components (2023/2024 spring, 2022/2023, 2021/2022); mathematical verification (2023/2024 first term, 2022/2023); structure charts describe (2021/2022). The last two also came as true or false: \"easy and expensive\" = false (both 2023/2024), \"hierarchy of parts, as a tree\" = true (2023/2024 spring).",
     "خمس أسئلة اختياري بيتكرروا بنفس الاختيارات، وآخر اتنين فيهم جم كمان صح وغلط."
    ],
    [
     "<b>Essay, 5 marks:</b> formulation and description of a software design (Exam 2023/2024 spring, 2022/2023).",
     "مقال بخمس درجات: الخمس مراحل."
    ],
    [
     "<b>Drawing, 5 marks:</b> payroll system DFD (Exam 2024/2025).",
     "رسمة نظام المرتبات بخمس درجات."
    ],
    [
     "<b>On the revision sheet, not yet in a paper we have:</b> the purpose of validating a software design.",
     "موجود في شيت المراجعة ولسه ماجاش عندنا: ليه بنعمل validation."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Programming methodology",
   "ar_h": "الـ programming methodology",
   "pts": [
    [
     "<b>Top-down:</b> structure must be <b>hierarchical</b>; the lowest level uses basic language facilities. More readable, more reliable.",
     "الـ top-down: شكل هرمي، وآخر مستوى بأدوات اللغة، وبرامجها أوضح وأوثق."
    ],
    [
     "<b>Bottom-up:</b> the converse; building blocks from the lower levels up to the highest design level. Local optimizations at the expense of system quality.",
     "الـ bottom-up: العكس، blocks من تحت لفوق، والأجزاء كويسة على حساب الكل."
    ],
    [
     "<b>Small</b> hierarchical programs: top-down. <b>Large</b> systems: neither strict way; factor out the service components, the rest top-down, services in advance or in parallel.",
     "الصغير الهرمي top-down. والكبير: اعزل الـ services واعملها الأول أو بالتوازي والباقي top-down."
    ],
    [
     "Future: more component reuse, so the emphasis is on component interconnections.",
     "المستقبل reuse أكتر، والتركيز على توصيل الـ components."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Information hiding and style",
   "ar_h": "الإخفاء والـ style",
   "pts": [
    [
     "<b>Need to know:</b> a unit accesses only the objects its function requires; the existence of the others is concealed.",
     "الـ need to know: كل وحدة تشوف اللي محتاجاه بس."
    ],
    [
     "<b>3 advantages:</b> not corrupted; more secure with data independence; representation can change without changing its users.",
     "تلات مميزات: مفيش تخريب، وأمان مع data independence، وتغيير التمثيل بحرية."
    ],
    [
     "<b>Style determines readability.</b> No rigid rules, only guidelines. Names close to or identical to the real-world entities.",
     "الـ style بيحدد القراءة، ومفيش قواعد جامدة، والأسماء من الواقع."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Programming environments",
   "ar_h": "بيئات البرمجة",
   "pts": [
    [
     "Classes: language-oriented, teaching, and software engineering environments (all stages of the life cycle).",
     "أنواعها: language-oriented و teaching و software engineering لكل المراحل."
    ],
    [
     "<b>7 facilities:</b> communications software, target machine simulators, testing and debugging tools, test processing tools, requirement specification and analysis tools, computer-aided design, project management tools.",
     "سبع إمكانيات: توصيل، ومحاكاة، واختبار مع debugging، ومعالجة اختبار، ومتطلبات، وتصميم، وإدارة مشروع."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Program portability",
   "ar_h": "الـ portability",
   "pts": [
    [
     "Run under more than one <b>computer / operating system configuration</b>. More machines, greater market. Documentation is ported too.",
     "يشتغل على أكتر من جهاز ونظام، والـ documentation تتنقل معاه."
    ],
    [
     "<b>3 techniques:</b> emulation by micro code; abstract machine language; preprocessors between dialects.",
     "تلات طرق: emulation، و abstract machine، و preprocessors."
    ],
    [
     "<b>Machine:</b> word length, character set, number representation. <b>Operating system:</b> libraries, files, input/output, job control.",
     "من الجهاز: الـ word والحروف والأرقام. ومن النظام: libraries وملفات و input/output و job control."
    ],
    [
     "Libraries: standardized (application) or installation (users). Terminal: special file in UNIX, separate device elsewhere. Isolate hardware-specific code in procedures.",
     "المكتبات نوعين، والـ terminal ملف خاص في UNIX. واعزل كود الـ hardware في procedures."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Specify / describe Programming Methodology</b>, 5 marks (Exam 2024/25; Exam 2023/24, first term; Revision sheet). Write the two definitions, the comparison, and the rule for large systems.",
     "سؤال المقال الثابت بـ 5 درجات: الـ programming methodology. اكتب التعريفين والمقارنة وحالة الأنظمة الكبيرة."
    ],
    [
     "\"Top-down development requires that the program structure to be ...\": <b>hierarchical</b> (MCQ in Exam 2023/24 spring term, Exam 2022/23, Exam 2021/22; also true or false in Exam 2023/24 spring term, answer True).",
     "جملة الـ top-down اتكررت في تلات امتحانات، والكلمة دايمًا hierarchical."
    ],
    [
     "\"Programs should be written so that they may be implemented under more than one computer / operating system configuration\": <b>Program Portability</b> (Exam 2023/24, first term; Exam 2021/22).",
     "جملة أكتر من computer أو operating system: الإجابة Program Portability، وجت مرتين."
    ],
    [
     "The principle of \"need to know\" to control access to system data: <b>Information hiding</b>, not encapsulation (Exam 2022/23).",
     "مبدأ الـ need to know إجابته information hiding مش encapsulation."
    ],
    [
     "On the doctors' revision sheet but in none of the papers we have: the advantages of information hiding, and the facilities of a programming environment. The newest paper (Exam 2025/26) asks nothing from this lecture.",
     "مميزات الإخفاء وإمكانيات الـ environment موجودين في الـ revision sheet ولسه مجوش في الامتحانات اللي معانا. وأحدث امتحان مفيهوش حاجة من المحاضرة دي."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "UML and models",
   "ar_h": "الـ UML والـ models",
   "pts": [
    [
     "<b>UML</b>: graphical language for visualizing, specifying, constructing, documenting. Not a method. Supported by the OMG.",
     "الـ UML لغة رسم: visualizing و specifying و constructing و documenting. مش method، وبتدعمها OMG."
    ],
    [
     "<b>Structural</b>: class, component, deployment, object, composite structure, package. <b>Behavioral</b>: activity, state machine, use case + interaction (sequence, communication, interaction overview, timing).",
     "الـ structural: class و component و deployment و object و composite structure و package. والـ behavioral: activity و state machine و use case ومعاهم الـ interaction الأربعة."
    ],
    [
     "<b>Four aims</b>: visualize, specify, template for construction, document decisions. <b>Four principles</b>: choice matters, levels of precision, connected to reality, no single model is enough.",
     "الأهداف: تتخيل، تحدد، template، توثق. والمبادئ: الاختيار مهم، درجات دقة، مربوط بالواقع، ومفيش model واحد كفاية."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Use case and activity",
   "ar_h": "الـ use case والـ activity",
   "pts": [
    [
     "<b>Use case</b>: ellipse; <b>actor</b>: stick figure outside the system rectangle (person, organization, external system).",
     "الـ use case بيضاوي، والـ actor stick figure بره المستطيل: شخص أو مؤسسة أو سيستم."
    ],
    [
     "<b>include</b>: always, arrow from the base. <b>extend</b>: optional, arrow to the base. ATM: three use cases include Validate PIN.",
     "الـ include دايماً والسهم من الأساسي. الـ extend اختياري والسهم للأساسي. في الـ ATM التلاتة include للـ Validate PIN."
    ],
    [
     "<b>Activity</b>: filled circle start, rounded box activity, diamond decision with [guards], thick bar fork or join, ringed circle end.",
     "الـ activity: دايرة مليانة بداية، مستطيل مدور نشاط، معين decision، خط تخين fork أو join، ودايرة في حلقة نهاية."
    ],
    [
     "<b>Decision</b> takes one path; <b>fork</b> starts all of them.",
     "الـ decision طريق واحد، والـ fork كل الطرق."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Class diagram",
   "ar_h": "الـ class diagram",
   "pts": [
    [
     "<b>Box</b>: name, attributes, operations. <code>+</code> public, <code>#</code> protected, <code>-</code> private. <code>-height: int = 10</code>.",
     "المربع: اسم و attributes و operations. علامة <code>+</code> معناها public و<code>#</code> معناها protected و<code>-</code> معناها private."
    ],
    [
     "<b>Lines</b>: association solid; aggregation empty diamond; composition filled diamond; generalization empty triangle at the parent; dependency dashed arrow; realization dashed with a triangle.",
     "الخطوط: association خط، aggregation معين فاضي، composition معين مليان، generalization مثلث عند الـ parent، dependency سهم مقطع، realization مقطع بمثلث."
    ],
    [
     "<b>Example</b>: Institution 1 to 1..* Researcher; Researcher 1..* to 1..5 Research Interests.",
     "مثال: الجامعة 1 والباحثين <bdi dir=\"ltr\">1..*</bdi>، والباحثين <bdi dir=\"ltr\">1..*</bdi> والاهتمامات <bdi dir=\"ltr\">1..5</bdi>."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Sequence and state",
   "ar_h": "الـ sequence والـ state",
   "pts": [
    [
     "<b>Sequence</b>: objects with underlined names, dashed lifelines, activation boxes, messages; time goes down. Synchronous waits, asynchronous does not, return is dashed.",
     "الـ sequence: objects و lifelines و activation و messages والزمن لتحت. الـ synchronous بيستنى والـ asynchronous لأ، والرجوع مقطع."
    ],
    [
     "<b>Fragments</b>: ref (another interaction), opt (if), alt (if / else), loop (repeat).",
     "الـ fragments: الـ ref مرجع، والـ opt يعني if، والـ alt يعني if / else، والـ loop تكرار."
    ],
    [
     "<b>State</b>: one object; rounded states, events on arrows, [guards]. Taxi: Waiting, Get_Taxi, Riding, Reach_Destination.",
     "الـ state لـ object واحد: حالات والأحداث على الأسهم. مثال التاكسي: Waiting وبعدها Riding."
    ],
    [
     "<b>Car agency</b>: Entered, Reviewed, Investigated, (Garage), Queued, Repaired, Customer Review, Released.",
     "العربية: Entered ثم Reviewed ثم Investigated ثم ممكن Garage ثم Queued ثم Repaired ثم Customer Review ثم Released."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Likely questions",
   "ar_h": "أسئلة متوقعة",
   "pts": [
    [
     "<b>No final paper we have asks this lecture.</b> UML appears only as a wrong option. It is this term's lab material, so it can come in the lab exam.",
     "مفيش أي final عندنا سأل في المحاضرة دي، والـ UML ظهر كاختيار غلط بس. لكنها مادة السكشن الترم ده، فممكن تيجي في امتحان العملي."
    ],
    [
     "<b>Practise drawing</b>: the ATM use case diagram, the login activity diagram, the researchers class diagram, the ATM sequence diagram and the car agency state machine.",
     "اتدرب ترسم: الـ use case بتاع الـ ATM، والـ activity بتاع الـ login، والـ class diagram بتاع الباحثين، والـ sequence بتاع الـ ATM، والـ state machine بتاع العربيات."
    ],
    [
     "<b>Likely definitions</b>: association against aggregation against composition; include against extend; synchronous against asynchronous.",
     "تعريفات متوقعة: الفرق بين association و aggregation و composition، وبين include و extend، وبين synchronous و asynchronous."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "The seven steps and the three drawings",
   "ar_h": "السبع خطوات والتلات رسومات",
   "pts": [
    [
     "Identify tasks, break down, dependencies, estimate durations, allocate resources, plan dates, critical path.",
     "حدد، وقسم، واعتماديات، ومدد، و resources، وتواريخ، و critical path."
    ],
    [
     "<b>WBS</b> = what (a tree). <b>Activity network</b> = order (boxes and arrows, ending in Finish 0). <b>Gantt chart</b> = when (bars on a time axis).",
     "الـ WBS إيه المطلوب، والشبكة الترتيب، والـ Gantt المواعيد."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Calculation method",
   "ar_h": "طريقة الحساب",
   "pts": [
    [
     "Duration = EF - ES. ES = <b>max</b> EF of predecessors. EF = ES + duration.",
     "المدة بالطرح، والـ ES أكبر EF قبلها."
    ],
    [
     "Backwards: LF = <b>min</b> LS of successors, LS = LF - duration, slack = LS - ES ‡.",
     "من الآخر: الـ LF أصغر LS بعدها، والـ slack هو الـ LS ناقص الـ ES ‡."
    ],
    [
     "<b>MT = the maximum of all paths.</b> That path is critical, its tasks have slack 0.",
     "أقل وقت هو أطول مسار، والـ slack عليه صفر."
    ],
    [
     "A slip: recalculate. The project is late by the slip minus the slack, when the slip is larger than the slack (for one task slipping alone).",
     "لو task واحدة اتأخرت: التأخير ناقص الـ slack هو تأخير المشروع. ولو أكتر من واحدة احسب من الأول."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Solved problems to remember",
   "ar_h": "المسائل المحلولة",
   "pts": [
    [
     "<b>MIS:</b> Specification 15, Design database 45, Code database 105, Integrate and test 120 = <b>285</b>. Other paths 210 and 75. Slack: GUI tasks 75, manual 210.",
     "مسألة الـ MIS: المسار من ناحية الـ database بـ 285، والتانيين 210 و 75."
    ],
    [
     "<b>A to L</b> (J after G): E, F, G, J, K, L = <b>20 days</b>. H, E, K slip 2 each: <b>24 days</b>. With J after F, as the table prints, it would be 18.",
     "تمرين A لـ L: الأصل 20 يوم، وبعد التأخير 24. ولو J بعد F يبقى 18."
    ],
    [
     "<b>HW1:</b> T1, T2, T4, T7 = <b>14 months</b>. <b>HW2:</b> 2, 5, 6, 9, 11, 12 = <b>37 weeks</b>.",
     "الواجبين: الأول 14 شهر، والتاني 37 أسبوع."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Microsoft Project",
   "ar_h": "الـ Microsoft Project",
   "pts": [
    [
     "Task names, durations, links (FS, SS, FF), Gantt view, schedule options, baseline before the first task.",
     "أسماء، ومدد، وربط، و Gantt، وإعدادات، و baseline قبل البداية."
    ],
    [
     "Milestone = duration 0, a diamond. Critical tasks are red. PERT shows links, Gantt shows time. Lead is negative, lag is positive.",
     "الـ milestone مدتها صفر، والـ critical أحمر، والـ lead بالسالب."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Activity network, Gantt chart and critical path of the MIS table</b>, word for word from the slides (Exam 2025/26, Question 3). The table gives only ES and EF: find the durations first.",
     "مسألة الـ MIS بالنص جت في أحدث امتحان. الجدول فيه ES و EF بس، فابدأ بالمدد."
    ],
    [
     "The older papers (2021 to 2025) have no question from this lecture. In the newest style it is a main question.",
     "الامتحانات الأقدم مفيهاش سؤال من هنا، بس في الشكل الجديد ده سؤال أساسي."
    ],
    [
     "Likely next: exercise A to L with the slip, HW1 and HW2, because they are the other problems in the same slides.",
     "المتوقع بعد كده: تمرين A لـ L بالتأخير والواجبين، لأنهم باقي مسائل نفس السلايدات."
    ]
   ]
  },
  {
   "lec": 11,
   "h": "Management and metrics",
   "ar_h": "الإدارة والـ metrics",
   "pts": [
    [
     "Software project management = <b>first layer</b>; begins before technical work, ends when the software is retired.",
     "إدارة المشروع هي <b>أول layer</b>، بتبدأ قبل الشغل التقني وبتخلص لما السوفتوير يتقاعد."
    ],
    [
     "<b>Seven things:</b> scope, risks, resources, tasks, milestones, effort (cost), schedule.",
     "السبع حاجات: الـ scope والـ risks والـ resources والـ tasks والـ milestones والـ effort والـ schedule."
    ],
    [
     "<b>Why measure (5):</b> quality, productivity of people, benefits of new tools, baseline for estimation, justify requests.",
     "بنقيس لخمس أسباب: الجودة، إنتاجية الناس، فايدة الأدوات، baseline للتقدير، تبرير الطلبات."
    ],
    [
     "<b>Direct:</b> cost, effort; LOC, speed, memory, defects. <b>Indirect:</b> functionality, quality, complexity, efficiency, maintainability, other \"abilities\".",
     "الـ <b>direct</b>: التكلفة والجهد والسطور والسرعة والذاكرة والأعطال. والـ <b>indirect</b>: الجودة والتعقيد والكفاءة وباقي الـ abilities."
    ],
    [
     "Size-oriented = direct. Function-oriented = indirect. Human-oriented = people and their view of the tools.",
     "الـ size مباشر، والـ function غير مباشر، والـ human عن الناس."
    ],
    [
     "Productivity = KLOC/pm, quality = defects/KLOC, cost = $/LOC, documentation = pages/KLOC; with FP put FP in place of KLOC or LOC.",
     "أربع نسب: الإنتاجية والجودة والتكلفة والتوثيق، ومع الـ function points بنحط FP مكان السطور."
    ]
   ]
  },
  {
   "lec": 11,
   "h": "Estimation",
   "ar_h": "التقدير",
   "pts": [
    [
     "<b>FP:</b> five counts × weights = count-total; FP = count-total × (0.65 + 0.01 ΣF<sub>i</sub>) ‡ (slide: 0.6). Average weights: 4, 5, 4, 10, 7.",
     "الـ <b>FP</b>: خمس أعداد في الأوزان، وبعدين نضرب في القوس. السلايد كاتبة 0.6 والأصل 0.65 ‡. أوزان الـ average بالترتيب: 4 ثم 5 ثم 4 ثم 10 ثم 7."
    ],
    [
     "Four options: delay (not practical), decomposition, empirical model, computerized tools.",
     "أربع اختيارات: التأجيل (مش عملي)، الـ decomposition، الـ empirical model، الأدوات الجاهزة."
    ],
    [
     "E = (a + 4m + b)/6. Example: 400, 500, 900 → 550.",
     "الـ expected value: الأرجح وزنه 4 والقسمة على 6. مثال: 400 و500 و900 يطلع 550."
    ],
    [
     "<b>Effort = FP / productivity:</b> 310/5.5 = 56.36; 330/5.5 = 60; 550/5.5 = 100 person-months.",
     "الجهد هو الـ FP على الإنتاجية: 310 يطلع 56.36، و330 يطلع 60، و550 يطلع 100."
    ],
    [
     "<b>Putnam:</b> K = L³/(C<sub>k</sub>³ t<sub>d</sub>⁴) person-years; C<sub>k</sub> = 2000, 8000, 11,000.",
     "موديل <b>Putnam</b>: الجهد بالسنين، والوقت أُس 4 في المقام، والثابت 2000 أو 8000 أو 11,000."
    ],
    [
     "<b>Planning</b> combines measurement and estimation <b>with</b> risk analysis and scheduling. Plan: 8 parts, Introduction to Appendices. Budget: software 80% (75% development, 25% maintenance), hardware 20%.",
     "الـ <b>planning</b> بيجمع القياس والتقدير <b>مع</b> المخاطر والجدولة. الخطة 8 أجزاء. والميزانية 80% software و20% hardware."
    ]
   ]
  },
  {
   "lec": 11,
   "h": "COCOMO",
   "ar_h": "موديل COCOMO",
   "pts": [
    [
     "a, b, d: <b>organic</b> 2.4, 1.05, 0.38; <b>semi-detached</b> 3.0, 1.12, 0.35; <b>embedded</b> 3.6, 1.20, 0.32.",
     "الثوابت بالترتيب a ثم b ثم d. الـ organic:<br><bdi dir=\"ltr\">2.4, 1.05, 0.38</bdi><br>والـ semi-detached:<br><bdi dir=\"ltr\">3.0, 1.12, 0.35</bdi><br>والـ embedded:<br><bdi dir=\"ltr\">3.6, 1.20, 0.32</bdi>"
    ],
    [
     "E = a (KLOC)<sup>b</sup>, TDEV = 2.5 E<sup>d</sup>, staffing = E / TDEV, productivity = LOC / E ‡.",
     "الجهد من الحجم، والوقت من الجهد، والأشخاص بقسمتهم، والإنتاجية السطور على الجهد ‡."
    ],
    [
     "Application → organic; utility → semi-detached; system → embedded ‡.",
     "الـ application يبقى organic، والـ utility يبقى semi-detached، والـ system يبقى embedded ‡."
    ],
    [
     "<b>Example:</b> application, 39,800 LOC: E = 114.84 PM, TDEV = 15.16 months, staffing 7.57 (8), productivity 346.6 LOC/PM.",
     "مثال: application من 39800 سطر، الجهد 114.84، والوقت 15.16 شهر، وحوالي 8 أشخاص، والإنتاجية 346.6 سطر في الشهر."
    ]
   ]
  },
  {
   "lec": 11,
   "h": "SEL, Walston-Felix and complexity",
   "ar_h": "موديلات SEL و Walston-Felix والتعقيد",
   "pts": [
    [
     "<b>SEL:</b> E = 1.4 L<sup>0.93</sup>, D = 4.6 L<sup>0.26</sup>. <b>Walston-Felix:</b> E = 5.2 L<sup>0.91</sup>, D = 4.1 L<sup>0.36</sup>.",
     "موديل <b>SEL</b>:<br><span class=\"ltr\">E = 1.4 L<sup>0.93</sup>, D = 4.6 L<sup>0.26</sup></span><br>موديل <b>Walston-Felix</b>:<br><span class=\"ltr\">E = 5.2 L<sup>0.91</sup>, D = 4.1 L<sup>0.36</sup></span>"
    ],
    [
     "Invert the given one: L = (C/a)<sup>1/b</sup>. <b>D = 50:</b> SEL L = 9670.11, E = 7121.63; W-F L = 1040.36, E = 2894.95.",
     "اعكس معادلة المعطى وهات الـ L الأول. لو المدة 50 شهر: جهد الـ SEL يطلع 7121.63، وجهد Walston-Felix يطلع 2894.95."
    ],
    [
     "<b>Complexity:</b> n1 = 16, n2 = 24, V(G) = 16, P = 94: W = 110, N1 = 64, N2 = 110.04, E = 33973.6, N0 = 49.4.",
     "مسألة التعقيد المتكررة: الـ W بـ 110، والـ N1 بـ 64، والـ N2 بـ 110.04، والـ E بـ 33973.6، والـ N0 بـ 49.4."
    ]
   ]
  },
  {
   "lec": 11,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>COCOMO:</b> application project of 39,800 lines with the four outputs, and MCQ on software types and 1 KLOC embedded (Exam 2025/2026); 400 KLOC in all three models, 15 marks (Exam 2024/2025); 4000 LOC embedded, 10 marks (Exam 2023/2024 spring); 4000 LOC organic, 5 marks (Exam 2023/2024 first term).",
     "الـ <b>COCOMO</b> أكتر حاجة: 39800 سطر بالأربع نواتج ومعاها اختياري على الأنواع (Exam 2025/2026)، و400 KLOC بالتلات موديلات بـ 15 درجة (Exam 2024/2025)، و4000 سطر embedded ثم organic (امتحانين 2023/2024)."
    ],
    [
     "<b>Successful software project</b>, 5 marks (Exams 2024/2025 and both 2023/2024).",
     "سؤال <b>successful software project</b> بخمس درجات (Exam 2024/2025 وامتحانين 2023/2024)."
    ],
    [
     "<b>Effort from FP</b>, 5 marks: 550, 310 and 330 FP with 5.5 FP/pm (Exams 2023/2024 first term, 2022/2023, 2021/2022).",
     "الجهد من الـ <b>FP</b> بخمس درجات، والإنتاجية دايمًا 5.5 (امتحانات 2023/2024 first term و2022/2023 و2021/2022)."
    ],
    [
     "<b>Walston-Felix and SEL</b> for 50 months, 5 marks (Exams 2024/2025, 2023/2024 spring).",
     "موديل <b>Walston-Felix مع SEL</b> لمدة 50 شهر بخمس درجات (امتحانين 2024/2025 و2023/2024 spring)."
    ],
    [
     "<b>W, E, N0</b> with the formulas printed, 5 marks (Exams 2022/2023, 2021/2022).",
     "مسألة <b>W و E و N0</b> والمعادلات مكتوبة، بخمس درجات (امتحانين 2022/2023 و2021/2022)."
    ],
    [
     "<b>True or false, one word changed:</b> first / second layer, direct / indirect, \"with\" / \"without\" risk analysis (2021/2022 to 2024/2025).",
     "صح وغلط بكلمة متغيرة: first بقت second، و indirect بقت direct، و with بقت without (من 2021/2022 لـ 2024/2025)."
    ]
   ]
  },
  {
   "lec": 12,
   "h": "Testing in one minute",
   "ar_h": "الـ testing في دقيقة",
   "pts": [
    [
     "<b>Program testing</b> = part of the <b>validation</b> process, during implementation and when it is complete, with data similar to the <b>real</b> data.",
     "الـ testing جزء من الـ validation، أثناء التنفيذ وبعده، ببيانات شبه الـ <b>real</b> data."
    ],
    [
     "<b>Testing</b> establishes the existence of errors. <b>Debugging</b> locates and corrects them.",
     "الـ testing يثبت وجود الخطأ، والـ debugging يلاقيه ويصلحه."
    ],
    [
     "Testing shows the <b>presence</b> of errors, never their absence. It is a <b>destructive</b> process.",
     "الاختبار بيثبت الوجود مش العدم، وهو عملية destructive."
    ],
    [
     "<b>Verification</b>: meets the specification. <b>Validation</b>: meets the customer's requirements.",
     "كلمة specification تبقى verification، وكلمة customer تبقى validation."
    ],
    [
     "<b>Tester's goal ‡:</b> find bugs, early, and make sure they get fixed.",
     "هدف الـ tester يلاقي الـ bugs بدري ويتأكد إنها اتصلحت ‡."
    ],
    [
     "<b>V-model:</b> testing runs through the whole life cycle; requirements with acceptance test, functional specifications with system test, system design with integration test, unit design with unit test.",
     "الـ V-model: الاختبار من أول المشروع، وكل مرحلة شمال ليها اختبار قصادها يمين."
    ],
    [
     "<b>Dynamic ‡</b> = running software. <b>Static ‡</b> = without running it.",
     "البرنامج شغال يبقى dynamic، ومن غير تشغيل يبقى static ‡."
    ]
   ]
  },
  {
   "lec": 12,
   "h": "The five stages",
   "ar_h": "المراحل الخمسة",
   "pts": [
    [
     "<b>1. Function (unit)</b>: each function operates correctly, one clear specification, independent of functions at the same level.",
     "الأولى function: كل واحدة لوحدها وليها specification واضحة."
    ],
    [
     "<b>2. Module</b>: stand-alone entity, without other modules.",
     "التانية module: لوحده من غير الباقي."
    ],
    [
     "<b>3. Sub-system</b>: module interfaces; modules are assumed correct.",
     "التالتة sub-system: تركيز على الـ interfaces."
    ],
    [
     "<b>4. System (integration)</b>: the entire system; functions and dynamic characteristics match the requirements.",
     "الرابعة system: السيستم كله زي المتطلبات."
    ],
    [
     "<b>5. Acceptance</b>: real data; demonstrates errors in the requirement definition.",
     "الخامسة acceptance: بيانات حقيقية وبتكشف أخطاء المتطلبات."
    ],
    [
     "Stages 1 and 2: programming team, no formal specification. Others: formally specified in the project plan. Add modules <b>one at a time</b>.",
     "أول اتنين على فريق البرمجة، والباقي مكتوب في الـ project plan. وضيف الـ modules واحد واحد."
    ]
   ]
  },
  {
   "lec": 12,
   "h": "Top-down against bottom-up",
   "ar_h": "الـ top-down قصاد الـ bottom-up",
   "pts": [
    [
     "<b>Top-down:</b> from the sub-system down, with <b>stubs</b>. Good: design errors early, working system early. Bad: stubs are hard to write, output is hard to observe.",
     "الـ top-down من فوق ومعاه stubs. الحلو: أخطاء التصميم بدري وسيستم شغال بدري. الوحش: الـ stubs صعبة والناتج صعب يتشاف."
    ],
    [
     "<b>Bottom-up:</b> functions, then modules, then sub-system. Good: test cases are easier. Bad: no working program until the last module, design errors late.",
     "الـ bottom-up من تحت لفوق. الحلو: الـ test cases أسهل. الوحش: مفيش برنامج شغال غير في الآخر وأخطاء التصميم متأخرة."
    ],
    [
     "<b>Practice:</b> a combination; controlled top-down, facilities ranked by importance.",
     "في الواقع خليط: controlled top-down والوظايف مترتبة بالأهمية."
    ]
   ]
  },
  {
   "lec": 12,
   "h": "Test cases and partitions",
   "ar_h": "الـ test cases والـ partitions",
   "pts": [
    [
     "<b>Test case</b> = input + function under test + expected output. <b>Test data</b> = the input only.",
     "الـ test case تلات أجزاء، والـ test data هي الـ input بس."
    ],
    [
     "<b>Equivalence partitioning ‡:</b> below (invalid), inside (valid), above (invalid); values a - 1, a, middle, b, b + 1.",
     "كل range ليه تلات مجموعات: تحته غلط، وجواه صح، وفوقه غلط، والقيم على الحدود ‡."
    ],
    [
     "<b>Example:</b> 5 inputs, each a 3-digit integer &gt;= 100. Number: 4, <b>5</b>, 6. Value: 99, <b>100, 500, 999</b>, 1000.",
     "مثال الامتحان: العدد 4 و5 و6، والقيم 99 و100 و500 و999 و1000. الصح هو 5 في العدد، ومن 100 لحد 999 في القيمة."
    ],
    [
     "<b>Paint ‡:</b> open, pencil, shapes, color, fill, eraser, text, undo, page edge, save and open, invalid file, exit without saving.",
     "الـ Paint ‡: لف على الأدوات واحدة واحدة، وزود حالة على حدود الصفحة وحالة ملف غلط."
    ]
   ]
  },
  {
   "lec": 12,
   "h": "Testing tools",
   "ar_h": "أدوات الاختبار",
   "pts": [
    [
     "Validation is the <b>most expensive</b> stage: up to <b>half</b> of the costs (real-time), about <b>one third</b> (others).",
     "أغلى مرحلة: لحد النص في الـ real-time والتلت في الباقي."
    ],
    [
     "<b>Test data generators:</b> automatically generate a large number of test inputs.",
     "الـ test data generators بتطلع inputs كتير أوتوماتيك."
    ],
    [
     "<b>EFS (dynamic analyzers):</b> count how many times each statement is executed; instrumentation part + display part; they detect statements never executed.",
     "الـ EFS بيعد تنفيذ كل جملة، وفيه جزئين، وبيكشف اللي ماتنفذش."
    ]
   ]
  },
  {
   "lec": 12,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Essay, 5 marks:</b> the stages of the testing process (Exam 2024/25, 2023/24 spring term, 2022/23, 2021/22).",
     "سؤال مقال بخمس درجات: مراحل الـ testing process، جه في أربع امتحانات من الخمسة القدام."
    ],
    [
     "<b>MCQ (Exam 2025/26):</b> verification, validation, goal of the tester, dynamic testing, main data for a spreadsheet.",
     "اختياري في أحدث امتحان: الـ verification والـ validation وهدف الـ tester والـ dynamic testing وبيانات الـ spreadsheet."
    ],
    [
     "<b>Problems (Exam 2025/26):</b> test cases for Paint; partitions for a program with 5 inputs of 3 digits.",
     "مسايل في أحدث امتحان: اعمل test cases للـ Paint، وهات الـ partitions لبرنامج بياخد 5 مدخلات."
    ],
    [
     "<b>True or false and MCQ (older papers):</b> real data, module as a stand-alone entity, acceptance testing, definition of program testing, meaning of debugging. One word is usually changed.",
     "صح وغلط في الامتحانات القديمة: جمل السلايد بالنص مع <b>تغيير كلمة واحدة</b>، زي real لما تبقى non-real."
    ]
   ]
  },
  {
   "lec": 13,
   "h": "SQA and quality",
   "ar_h": "الـ SQA والجودة",
   "pts": [
    [
     "<b>SQA</b> = an <b>umbrella activity</b> applied throughout the software engineering process.",
     "الـ SQA نشاط <b>مظلة</b> طول المشروع."
    ],
    [
     "<b>Seven jobs:</b> 1. methods and tools; 2. formal technical reviews; 3. multi-tier testing; 4. control of documentation and changes; 5. compliance with standards; 6. measurement; 7. record keeping.",
     "السبعة: (1) الطرق والأدوات (2) المراجعات (3) الاختبار (4) المستندات والتغيير (5) الـ standards (6) القياس (7) السجلات."
    ],
    [
     "<b>Quality</b> = conformance to explicit functional and performance <b>requirements</b>, documented <b>standards</b>, and <b>implicit characteristics</b>.",
     "الجودة مطابقة للمتطلبات والـ standards والصفات الضمنية."
    ],
    [
     "Lack of quality = <b>customer dissatisfaction</b>; usual measure = <b>defect reports</b>.",
     "غياب الجودة عميل مش راضي، وبتتقاس بالـ defect reports."
    ]
   ]
  },
  {
   "lec": 13,
   "h": "Quality factors and metrics",
   "ar_h": "العوامل والمقاييس",
   "pts": [
    [
     "<b>Operational:</b> correctness, reliability, efficiency, integrity, usability.",
     "وإنت بتستخدمه خمسة: correctness و reliability و efficiency و integrity و usability."
    ],
    [
     "<b>Revision:</b> maintainability (fix an error), flexibility (modify), testability (test).",
     "وإنت بتعدله تلاتة: maintainability و flexibility و testability."
    ],
    [
     "<b>Transition:</b> portability (new environment), reusability (other applications), interoperability (couple systems).",
     "وإنت بتنقله تلاتة: portability و reusability و interoperability."
    ],
    [
     "<b>Integrity</b> controls access by <b>unauthorized</b> persons.",
     "الـ integrity بتمنع <b>غير</b> المصرح لهم."
    ],
    [
     "<b>F = c1 m1 + c2 m2 + ... + cn mn</b>: c are regression coefficients, m are metrics. Example ‡: 0.3 × 8 + 0.5 × 6 + 0.2 × 4 = 6.2.",
     "المعادلة ضرب وجمع: كل وزن في الـ metric بتاعه. المثال ناتجه <bdi dir=\"ltr\">6.2</bdi> ‡."
    ],
    [
     "<b>21 metrics</b>, from auditability to training; many are graded <b>subjectively</b> with a checklist.",
     "المقاييس 21، وكتير منها بالتقدير الشخصي بـ checklist."
    ]
   ]
  },
  {
   "lec": 13,
   "h": "SQA activities and reviews",
   "ar_h": "الأنشطة والمراجعات",
   "pts": [
    [
     "<b>SQA group</b> = the customer's in-house representative. Quality is <b>designed in</b>, not imposed after the fact.",
     "الفريق ممثل العميل، والجودة بتتصمم من الأول."
    ],
    [
     "<b>FTR</b> = a stylized meeting of technical staff with the sole purpose of uncovering quality problems; the central activity.",
     "الـ FTR اجتماع فني هدفه الوحيد كشف مشاكل الجودة."
    ],
    [
     "<b>Change control:</b> formalize requests, evaluate the nature, control the impact; in development and maintenance.",
     "التغيير: طلب رسمي وتقييم وتحكم في التأثير، في التطوير والصيانة."
    ],
    [
     "<b>Reviews</b> = filter. Purposes: point out improvements; confirm parts that need none; uniform or predictable quality.",
     "المراجعات فلتر، وأهدافها تلاتة: تحسينات، وتأكيد السليم، وجودة متوقعة."
    ],
    [
     "<b>Formal inspection:</b> peers, active producer, completed product, find defects, roles, specific steps, at least <b>three</b> people.",
     "الـ formal inspection: زملا، وصاحب الشغل مشارك، ومنتج خلصان، وأقل عدد تلاتة."
    ],
    [
     "<b>Checklist</b> = items or questions that focus the reviewer on potential problems.",
     "الـ checklist أسئلة بتركز المراجع على المشاكل المحتملة."
    ]
   ]
  },
  {
   "lec": 13,
   "h": "Reliability numbers",
   "ar_h": "حسابات الـ reliability",
   "pts": [
    [
     "<b>F(n) = 1 - R(n)</b>. 10 errors in 200 tests: F(1) = 0.05, R(1) = 0.95.",
     "احتمال الفشل والنجاح مجموعهم واحد. مثال السلايد: <span class=\"ltr\">F(1) = 0.05, R(1) = 0.95</span>"
    ],
    [
     "<b>Error rate</b> = 1 / time between errors. Every 2 days: 0.5 per day = F(1).",
     "الـ error rate مقلوب الوقت: كل يومين يبقى نص في اليوم."
    ],
    [
     "<b>Several days ‡:</b> R(n) = R(1)^n: 0.5, 0.25, 0.125, 0.0625.",
     "لكذا يوم اضرب ‡، والناتج بيقل كل يوم للنص."
    ]
   ]
  },
  {
   "lec": 13,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Essay, 5 marks:</b> \"Describe / Explain Software Quality Assurance (SQA)\" (Exam 2024/25, 2023/24 spring term, 2023/24 first term).",
     "سؤال مقال بخمس درجات عن الـ SQA، جه في تلات امتحانات. احفظ التعريف والسبعة."
    ],
    [
     "<b>True or false:</b> integrity with \"authorized\" instead of \"unauthorized\" is false (Exam 2023/24 first term).",
     "صح وغلط على الـ integrity: كتبوها authorized يبقى غلط."
    ],
    [
     "<b>True or false:</b> document standardization and the database (Exam 2024/25): true ‡, not in the slides.",
     "صح وغلط على الـ document standardization: جاوبناها صح ‡ وهي مش في السلايدز."
    ],
    [
     "The newest paper (2025/26) has no question from this lecture; the static / dynamic testing question of Lecture 12 uses the review idea ‡.",
     "أحدث امتحان مفيهوش سؤال من المحاضرة دي، بس فكرة الـ review مفيدة في سؤال الـ static testing ‡."
    ]
   ]
  }
 ]
};
