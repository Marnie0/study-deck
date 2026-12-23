// Final-exam revision for ics: every lecture, exam-focused summary in English and Egyptian Arabic per point. Merged by build.mjs.
window.FINAL = window.FINAL || {};
FINAL.ics = {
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
   "h": "Definitions to write word for word",
   "ar_h": "تعريفات تتكتب بالنص",
   "pts": [
    [
     "<b>Computer:</b> an electronic device, operating under the control of instructions stored in its own memory, that can accept data (input), process the data according to specified rules, produce information (output), and store the information for future use.",
     "الـ computer جهاز إلكتروني بيشتغل بتعليمات متخزنة في الـ memory بتاعته، وبيستقبل ويعالج ويطلع ويخزن."
    ],
    [
     "<b>Digital Revolution</b> = an ongoing process of change brought about by digital technology. <b>Information Age</b> = a period when information is easy to access. <b>Digitization</b> = converting text, numbers, sound, photos, and video into data.",
     "الـ revolution عملية مستمرة، والـ age فترة، والـ digitization تحويل لـ data."
    ],
    [
     "<b>Memory</b> holds data temporarily; <b>storage</b> keeps it on a permanent basis; a <b>file</b> is a named collection of data on a storage medium; a <b>program</b> is a series of instructions.",
     "الـ memory مؤقتة والـ storage دايم، والـ file بيانات ليها اسم، والـ program سلسلة تعليمات."
    ],
    [
     "Most processing takes place in the <b>CPU</b>; in most modern computers it is a <b>microprocessor</b>.",
     "معظم المعالجة بتحصل في الـ CPU، وهو microprocessor في الأجهزة الحديثة."
    ],
    [
     "<b>Computer science:</b> the study of computation and information; fundamentally problem-solving. <b>Informatics:</b> applying the methods of computer and information sciences in other fields of science.",
     "الـ computer science دراسة الحوسبة والمعلومات، والـ informatics تطبيقها في علوم تانية."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Types of computers: pick the type from its keyword",
   "ar_h": "أنواع الكمبيوتر: اعرف النوع من الكلمة",
   "pts": [
    [
     "<b>PC:</b> small, single-user, based on a microprocessor.",
     "الـ PC صغير ولمستخدم واحد ومبني على microprocessor."
    ],
    [
     "<b>Workstation:</b> single-user, more powerful microprocessor, higher-quality monitor.",
     "الـ workstation لمستخدم واحد برضه، بس معالج أقوى وشاشة أحسن."
    ],
    [
     "<b>Minicomputer:</b> multi-user, from <b>10 to hundreds</b> of users; desk-sized; medium-sized organizations or departments.",
     "الـ minicomputer من <b>10 لمئات</b> المستخدمين وبحجم مكتب."
    ],
    [
     "<b>Mainframe:</b> multi-user, many <b>hundreds or thousands</b> of users; very large volumes of data; large organizations.",
     "الـ mainframe <b>مئات أو آلاف</b> وبيانات ضخمة ومؤسسات كبيرة."
    ],
    [
     "<b>Supercomputer:</b> extremely fast, hundreds of millions of instructions per second; missile guidance and satellites; most expensive.",
     "الـ supercomputer سرعة خارقة وصواريخ وأقمار صناعية وأغلى نوع."
    ],
    [
     "<b>LAB 1 six types:</b> supercomputers, mainframes, minicomputers, microcomputers, mobile devices, embedded computers.",
     "الـ lab فيه ست أنواع: مفيهمش workstation وفيهم الـ mobile والـ embedded."
    ],
    [
     "<b>Example:</b> 60 users at the same time in one department: 60 is between 10 and hundreds, so it is a minicomputer. 3000 users: a mainframe.",
     "مثال: قسم فيه 60 مستخدم في نفس الوقت يبقى minicomputer، ولو 3000 يبقى mainframe."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Data, information, knowledge",
   "ar_h": "الـ data والـ information والـ knowledge",
   "pts": [
    [
     "<b>Data:</b> raw, unorganized facts and figures: text, graphics, audio, or video.",
     "الـ data حقايق خام مش منظمة."
    ],
    [
     "<b>Information:</b> processed data with relevance and purpose; answers who, what, where, when.",
     "الـ information بيانات اتعالجت وليها هدف، وبتجاوب على مين وإيه وفين وإمتى."
    ],
    [
     "<b>Knowledge:</b> application of data and information; know-how and understanding; answers how.",
     "الـ knowledge تطبيق وفهم، وبتجاوب على إزاي."
    ],
    [
     "Processing data produces information, and processing information produces knowledge.",
     "معالجة الـ data بتطلع information، ومعالجة الـ information بتطلع knowledge."
    ],
    [
     "<b>Example:</b> 45, 80, 62 (data); \"the average of the three marks is 62.3\" (information); \"how to help the student who got 45\" (knowledge).",
     "مثال: درجات لوحدها data، والمتوسط information، وإزاي تساعد الطالب الضعيف knowledge."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Lists: write them complete and in order",
   "ar_h": "قوايم تتكتب كاملة وبالترتيب",
   "pts": [
    [
     "<b>Four phases:</b> Data Processing, Personal Computing, Network Computing, Cloud Computing.",
     "المراحل الأربعة: أجهزة ضخمة، بعدها شخصي، بعدها شبكات، بعدها cloud."
    ],
    [
     "<b>Dates:</b> World War II (1939 to 1945) first digital computers; 1950s business applications; 1980s the beginning according to some historians.",
     "التواريخ: الحرب العالمية التانية لأول digital computers، والخمسينات للشركات، والتمانينات بداية الثورة عند بعض المؤرخين."
    ],
    [
     "<b>People:</b> al-Jazari robots (1206), Lovelace first program, Boole Boolean logic, Turing theory and artificial intelligence.",
     "الأسماء: الجزري للروبوتات، والـ Lovelace لأول برنامج، والـ Boole للـ logic، والـ Turing للذكاء الاصطناعي."
    ],
    [
     "<b>Four operations:</b> input, processing, output, storage. <b>Five functions:</b> the same four plus control.",
     "العمليات أربعة، ولو قال functionalities يبقوا خمسة بزيادة الـ control."
    ],
    [
     "<b>Five characteristics:</b> speed, accuracy, diligence, storage capability, versatility.",
     "الخصائص خمسة: سرعة ودقة وعدم تعب وتخزين وتعدد استخدامات."
    ],
    [
     "<b>Mobile devices:</b> tablet computers, e-book readers, smartphones. <b>Embedded:</b> microwaves, dishwashers, televisions, cars.",
     "الـ mobile devices تلاتة، والـ embedded جوه الأجهزة المنزلية والعربيات."
    ],
    [
     "<b>Informatics fields:</b> psycho, eco, business, geographic, engineering, astro, disaster, health.",
     "فروع الـ informatics: نفسي وبيئة وأعمال وجغرافيا وهندسة وفلك وكوارث وصحة."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "\"What is Data, Information and Knowledge?\" as a written question (Midterm 2023/24).",
     "سؤال مقالي: عرف الـ data والـ information والـ knowledge <bdi dir=\"ltr\">(Midterm 2023/24)</bdi>."
    ],
    [
     "MCQ that give the definition and ask for the type: minicomputer, mainframe, workstation (Midterm 2023/24), and mainframe again (Exam 2023/24).",
     "اختياري بيديك التعريف وانت تختار النوع: الـ minicomputer والـ mainframe والـ workstation <bdi dir=\"ltr\">(Midterm 2023/24)</bdi>، والـ mainframe تاني في الـ final بتاع نفس السنة."
    ],
    [
     "The definition of a computer as MCQ (Midterm 2023/24 and Exam 2023/24).",
     "تعريف الكمبيوتر اختياري <bdi dir=\"ltr\">(Midterm 2023/24, Exam 2023/24)</bdi>."
    ],
    [
     "Supercomputers: high processing power (Exam 2024/25), and extraordinary speed for missile guidance systems and satellites (Exam 2021/22).",
     "الـ supercomputer: قوته العالية <bdi dir=\"ltr\">(Exam 2024/25)</bdi>، والسرعة الخارقة للصواريخ والأقمار <bdi dir=\"ltr\">(Exam 2021/22)</bdi>."
    ],
    [
     "\"In a computer, most processing takes place in\" the CPU (Exam 2021/22).",
     "معظم المعالجة بتحصل فين؟ في الـ CPU <bdi dir=\"ltr\">(Exam 2021/22)</bdi>."
    ],
    [
     "The finals 2025/26 and 2022/23 have no question from this lecture. The digital revolution, informatics and the computer science fields are in this year's LEC 1 and its exercises, and no paper has asked them yet, so learn them as likely questions.",
     "امتحانات <bdi dir=\"ltr\">2025/26</bdi> و <bdi dir=\"ltr\">2022/23</bdi> مفيهمش أسئلة من المحاضرة دي. الـ digital revolution والـ informatics والمجالات في محاضرة السنة دي وتمارينها ولسه مجوش في ورق، فذاكرهم كأسئلة متوقعة."
    ],
    [
     "Written in Midterm 2021/22 Form B: the <b>four primary operations</b> (input, processing, output, storage) and the <b>six types</b> by physical size and processing power, 5 marks each.",
     "جه مقالي في ميدتيرم <bdi dir=\"ltr\">2021/22</bdi> نموذج B: <b>الأربع عمليات</b> و <b>الست أنواع</b> حسب الحجم وقوة المعالجة، وكل سؤال بخمس درجات."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Hardware, software and the five units",
   "ar_h": "الـ hardware والـ software والوحدات الخمسة",
   "pts": [
    [
     "<b>Hardware</b> = physical elements (tangible objects). <b>Software</b> = programs: instructions and data.",
     "الـ <b>Hardware</b> العناصر المادية اللي بتتلمس. والـ <b>Software</b> البرامج، يعني تعليمات وبيانات."
    ],
    [
     "<b>Five units</b>: input, central processing, primary memory, secondary storage, output.",
     "<b>الوحدات الخمسة</b>: الإدخال والمعالجة والـ primary memory والـ secondary storage والإخراج."
    ],
    [
     "<b>Computer system</b> (LAB 1): hardware, software, data, communications, people ware.",
     "الـ <b>Computer system</b> في الـ lab خمسة: الـ hardware والـ software والـ data والـ communications والـ people ware."
    ],
    [
     "<b>Input</b>: human form to computer form (keyboard, mouse, microphone, scanner). <b>Output</b>: electronic information to human-readable form (monitor, printer, speakers, plotter).",
     "الـ <b>Input</b> من شكل الإنسان لشكل الكمبيوتر (زي الـ keyboard والـ microphone). والـ <b>Output</b> من إلكتروني لشكل بنقراه (زي الـ monitor والـ speakers)."
    ],
    [
     "<b>System software</b> = operating system, manages hardware, runs in the background (Windows, Linux, Unix, Mac OSX, DOS). <b>Application software</b> = specific tasks (Word, Excel, Photoshop); cannot run without system software.",
     "الـ <b>System software</b> هو نظام التشغيل: بيدير الـ hardware في الخلفية، زي Windows. والـ <b>Application software</b> لمهام معينة زي Word، ومايشتغلش من غير الأول."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "CPU, buses and machine cycle",
   "ar_h": "الـ CPU والـ buses والـ machine cycle",
   "pts": [
    [
     "<b>CPU</b> = microprocessor = processor: ALU + CU + registers (Sheet 1 key: ALU, CU, interface unit).",
     "الـ <b>CPU</b> هو الـ processor، وفيه الـ ALU والـ CU والـ registers. (حل Sheet 1 كاتب الـ interface unit التالتة.)"
    ],
    [
     "<b>ALU</b>: arithmetic and logical operations (comparing). <b>CU</b>: controls and co-ordinates components. <b>Registers</b>: very fast, inside the CPU, hold the data to be executed next.",
     "الـ <b>ALU</b> للحساب والمقارنة. والـ <b>CU</b> بيتحكم وينسق. والـ <b>Registers</b> ذاكرة سريعة جدًا جوه الـ CPU للبيانات اللي هتتنفذ بعد كده."
    ],
    [
     "<b>System bus</b>: CPU and memory. <b>Expansion buses</b>: CPU and peripheral devices. <b>Interface unit</b>: moves data between the CPU and other hardware.",
     "الـ <b>System bus</b> بين الـ CPU والـ memory. والـ <b>Expansion buses</b> بين الـ CPU والأجهزة الخارجية. والـ <b>Interface unit</b> بتنقل بين الـ CPU وباقي الـ hardware."
    ],
    [
     "<b>Machine cycle</b>: Fetch, Decode, Execute, Store. The result goes to registers or memory.",
     "الـ <b>Machine cycle</b> أربع خطوات، والناتج بيروح لـ registers أو memory:<span class=\"ltr\">Fetch → Decode → Execute → Store</span>"
    ],
    [
     "<b>Clock</b> synchronizes operations; <b>word size</b> = data handled at one time (32 or 64 bits); <b>cache</b> = very fast chips on or close to the CPU.",
     "الـ <b>Clock</b> بيظبط توقيت العمليات. والـ <b>word size</b> البيانات في المرة الواحدة (32 أو 64). والـ <b>cache</b> رقايق سريعة جدًا جنب الـ CPU."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Memory and storage",
   "ar_h": "الـ memory والتخزين",
   "pts": [
    [
     "<b>RAM</b>: temporary, volatile, read and write ‡. <b>ROM</b>: permanent, non-volatile, cannot be modified (BIOS).",
     "الـ <b>RAM</b> مؤقتة و volatile وبنقرا ونكتب عليها ‡. والـ <b>ROM</b> دايمة و non-volatile ومينفعش تتعدل، زي بتاعة الـ BIOS."
    ],
    [
     "<b>RAM vs hard disk</b>: memory vs storage, small vs large, temporary vs permanent, chips vs platters, working copy vs original copy.",
     "الـ <b>RAM قصاد الـ hard disk</b>: ذاكرة قصاد تخزين، صغيرة قصاد كبير، مؤقتة قصاد دايم، chips قصاد platters، نسخة الشغل قصاد الأصل."
    ],
    [
     "<b>Secondary memory</b>: hard disk (magnetic), optical disk (laser), flash memory (chips, no moving parts).",
     "الـ <b>Secondary memory</b> تلاتة: الـ hard disk مغناطيسي، والـ optical disk بالليزر، والـ flash من chips ومفيهاش أجزاء بتتحرك."
    ],
    [
     "<b>Capacities</b>: CD 700 MB, DVD 8.4 GB, Blu-ray 50 GB.",
     "<b>السعات</b>:<span class=\"ltr\">CD 700 MB, DVD 8.4 GB, Blu-ray 50 GB</span>"
    ],
    [
     "<b>SRAM</b>: no refresh, faster, expensive, cache. <b>DRAM</b>: refresh, slower, cheaper, main memory. ‡",
     "الـ <b>SRAM</b> أسرع وأغلى ومن غير refresh وللـ cache. والـ <b>DRAM</b> أبطأ وأرخص ومحتاجة refresh وللـ main memory. ‡"
    ],
    [
     "<b>Speed order</b>: registers, cache, RAM, hard disk. ‡",
     "<b>ترتيب السرعة</b> من الأسرع: ‡<span class=\"ltr\">registers → cache → RAM → hard disk</span>"
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Units: rules and one worked example each",
   "ar_h": "الوحدات: القواعد ومثال محلول لكل نوع",
   "pts": [
    [
     "<b>Storage</b>: 1 byte = 8 bits; then × 1024 each step: KB, MB, GB, TB.",
     "<b>التخزين</b>: الـ byte فيه 8 bits، وبعد كده كل خطوة ضرب في 1024:<span class=\"ltr\">KB → MB → GB → TB</span>"
    ],
    [
     "<b>Example</b>: 3 MB = 3 × 1024 × 1024 × 8 = <b>25165824 bits</b>.",
     "<b>مثال</b>:<span class=\"ltr\">3 MB = 3 × 1024 × 1024 × 8</span><span class=\"ltr\">= 25165824 bits</span>"
    ],
    [
     "<b>Speed</b>: 1 Hz = 1 cycle per second; 1 MHz = 1,000,000 Hz (the slide's 1000 Hz is an error ‡); 1 GHz = 1000 MHz. Example: 2.5 GHz = 2500 MHz.",
     "<b>السرعة</b>: الـ Hz دورة في الثانية، والـ MHz مليون Hz (رقم 1000 في الـ slide غلط ‡):<span class=\"ltr\">2.5 GHz = 2500 MHz</span>"
    ],
    [
     "<b>Codes</b>: text = ASCII (7 bits, 128 characters ‡), EBCDIC, Unicode; graphics = bitmap of pixels.",
     "<b>الأكواد</b>: النص بـ ASCII (سبعة bits يعني 128 حرف ‡) أو EBCDIC أو Unicode. والصور bitmap من pixels."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Compare RAM and ROM</b> (Final 2023/24, Midterm 2023/24); compare SRAM and DRAM (Exam 2024/25).",
     "<b>قارن بين الـ RAM والـ ROM</b> (فاينل وميدترم 2023/24)، وقارن بين الـ SRAM والـ DRAM (امتحان 2024/25)."
    ],
    [
     "<b>Computer components and compare between them</b>: hardware and software (Final 2023/24). <b>Hardware components, a sentence about each</b>: the five units (Midterm 2023/24).",
     "<b>مكونات الكمبيوتر وقارن بينهم</b>: الـ hardware والـ software (فاينل 2023/24). و<b>جملة عن كل hardware component</b>: الوحدات الخمسة (ميدترم 2023/24)."
    ],
    [
     "<b>Factors that define the performance of a microprocessor</b> (Exam 2024/25) and <b>factors that speed up the CPU</b> (Midterm 2021/22 Form A): clock speed, word size, cache, bus width and speed; the book adds architecture and memory.",
     "<b>عوامل أداء الـ microprocessor</b> (فاينل 2024/25) و<b>عوامل تسريع الـ CPU</b> (ميدتيرم 2021/22): الـ clock والـ word size والـ cache والـ bus. والكتاب بيزود الـ architecture والـ memory."
    ],
    [
     "<b>The machine cycle:</b> its order (Exams 2025/26, 2024/25, 2022/23), and \"What is a machine cycle?\" written (Midterm 2021/22 Form B). <b>The parts of the CPU</b>, written (Midterm 2021/22 Form A).",
     "الـ <b>machine cycle</b>: ترتيبه (امتحانات 2025/26 و 2024/25 و 2022/23)، وتعريفه مقالي (ميدتيرم 2021/22 نموذج B). و<b>أجزاء الـ CPU</b> مقالي (نموذج A)."
    ],
    [
     "<b>Which unit or memory is it?</b> CU, ALU, registers, RAM, ROM, hard disk by their slide sentences (Exams 2025/26, 2023/24, 2022/23, 2021/22). Learn the sentences word for word.",
     "<b>دي أنهي وحدة أو ذاكرة؟</b> بيجيبوا جملة الـ slide بالنص عن الـ CU والـ ALU والـ registers والـ RAM والـ ROM والـ hard disk (في أغلب الامتحانات)، فاحفظ الجمل زي ما هي."
    ],
    [
     "<b>True/False traps</b>: monitor is input (False), software is the physical equipment (False), magnetic disks use lasers (False), ROM is erasable (False), ink-jet is better than laser (False), ASCII uses 6 bits (False ‡).",
     "<b>فخاخ True/False</b> وكلها False: إن الـ monitor جهاز إدخال، وإن الـ software هو الأجزاء المادية، وإن الـ magnetic disk بالليزر، وإن الـ ROM بتتمسح، وإن الـ ink-jet أحسن من الـ laser، وإن الـ ASCII بيستخدم 6 bits ‡."
    ],
    [
     "<b>From the course book, not the slides:</b> speech recognition, cluster, pipelining, heat, UPC, SSD, and the hybrid drive ‡ (Exams 2025/26, 2024/25, 2022/23). <b>True/False sentences are copied from the exercises at the end of each book chapter</b>: eight of the ten in Exam 2025/26. Solve them all; they are in this quiz.",
     "<b>من كتاب الكورس مش من الـ slides</b>: الـ speech recognition والـ cluster والـ pipelining والحرارة والـ UPC والـ SSD، والـ hybrid ‡. و<b>جمل True/False منقولة من تمارين آخر كل شابتر في الكتاب</b>: تمانية من عشرة في فاينل 2025/26. حلهم كلهم، موجودين في الـ quiz هنا."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "The systems",
   "ar_h": "الأنظمة",
   "pts": [
    [
     "<b>Base</b> = number of digits. Binary 2 (0, 1), octal 8 (0 to 7), decimal 10 (0 to 9), hexadecimal 16 (0 to 9 and A = 10 to F = 15).",
     "الـ base هو عدد الأرقام: الـ binary بـ 2، والـ octal بـ 8، والـ decimal بـ 10، والـ hexadecimal بـ 16 ومعاه حروف من A لـ F."
    ],
    [
     "<b>Bit</b> = binary digit, the smallest unit. 8 bits = 1 byte. <b>MSB</b> = leftmost bit, <b>LSB</b> = rightmost bit.",
     "الـ bit أصغر وحدة، و8 منها byte. الـ MSB على الشمال والـ LSB على اليمين."
    ],
    [
     "<b>n bits</b> hold 2<sup>n</sup> values, largest 2<sup>n</sup> − 1. 6 bits: 64 values, largest 63.",
     "عدد القيم 2 أس n وأكبر رقم أقل بواحد. الـ 6 bits يدوا 64 قيمة وآخرهم 63."
    ],
    [
     "Binary, octal, decimal and hexadecimal are <b>positional</b>; Roman numbers are not.",
     "الأنظمة الأربعة positional، لكن الـ Roman numbers لأ."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "To decimal: multiply and add",
   "ar_h": "التحويل لـ decimal: اضرب واجمع",
   "pts": [
    [
     "Binary places: 16 8 4 2 1 . 0.5 0.25 0.125 0.0625. (10100.101)<sub>2</sub> = (20.625)<sub>10</sub>.",
     "اجمع قيم الأماكن اللي فيها 1 بس. مثال <bdi dir=\"ltr\">(10100.101)<sub>2</sub> = (20.625)<sub>10</sub></bdi>"
    ],
    [
     "Octal places: 512 64 8 1 . 0.125. (723)<sub>8</sub>: 7×64 + 2×8 + 3 = 467.",
     "الـ octal بقوى الـ 8. الرقم <bdi dir=\"ltr\">(723)<sub>8</sub></bdi> يساوي 467."
    ],
    [
     "Hexadecimal places: 256 16 1 . 0.0625. (1BD)<sub>16</sub>: 256 + 11×16 + 13 = 445.",
     "الـ hexadecimal بقوى الـ 16 والحروف بأرقامها. الرقم <bdi dir=\"ltr\">(‎1BD)<sub>16</sub></bdi> يساوي 445."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "From decimal: divide, and multiply the fraction",
   "ar_h": "التحويل من decimal: قسمة، والكسر ضرب",
   "pts": [
    [
     "Whole part: divide by the new base, remainders <b>bottom to top</b>. (87)<sub>10</sub> = (1010111)<sub>2</sub>, (156)<sub>10</sub> = (234)<sub>8</sub>, (1000)<sub>10</sub> = (3E8)<sub>16</sub>.",
     "الجزء الصحيح: اقسم على الـ base الجديد واقرا البواقي من تحت لفوق، والباقي من 10 لـ 15 يتكتب حرف."
    ],
    [
     "Fraction: multiply by the new base, whole digits <b>top to bottom</b>. 0.625: 1.25, 0.5, 1.0 gives .101.",
     "الكسر: اضرب في الـ base الجديد واقرا من فوق لتحت. الكسر 0.625 بيطلع 101."
    ],
    [
     "A fraction may never end: (42.55)<sub>10</sub> = (101010.10001100...)<sub>2</sub>. Write some digits and three dots.",
     "ممكن الكسر ميخلصش، فاكتب كام خانة وبعدها نقط."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Binary, octal and hexadecimal: groups",
   "ar_h": "بين binary و octal و hexadecimal: مجموعات",
   "pts": [
    [
     "Octal = 3 bits (4 2 1). (010110110)<sub>2</sub> = (266)<sub>8</sub>, (375)<sub>8</sub> = (011111101)<sub>2</sub>.",
     "كل رقم octal بـ 3 bits. مثال <bdi dir=\"ltr\">(010110110)<sub>2</sub> = (266)<sub>8</sub></bdi>"
    ],
    [
     "Hexadecimal = 4 bits (8 4 2 1). (1010110110)<sub>2</sub> = (2B6)<sub>16</sub>, (5B)<sub>16</sub> = (01011011)<sub>2</sub>.",
     "كل رقم hexadecimal بـ 4 bits. مثال <bdi dir=\"ltr\">(1010110110)<sub>2</sub> = (‎2B6)<sub>16</sub></bdi>"
    ],
    [
     "Start at the point. Fill with zeros on the left of the whole part and on the right of the fraction.",
     "ابدأ من عند العلامة. الأصفار على شمال الصحيح وعلى يمين الكسر."
    ],
    [
     "Octal and hexadecimal: go through binary. (753)<sub>8</sub> = (111101011)<sub>2</sub> = (1EB)<sub>16</sub>, (56A)<sub>16</sub> = (2552)<sub>8</sub>.",
     "بين octal و hexadecimal عدي على الـ binary. مثال <bdi dir=\"ltr\">(753)<sub>8</sub> = (‎1EB)<sub>16</sub></bdi>"
    ]
   ]
  },
  {
   "lec": 3,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Number systems are in every paper we have</b>, mostly as conversions with written steps. In Exam 2024/25 the conversions come as the decimal check of the arithmetic (Lecture 4).",
     "الـ number systems موجودة في كل الامتحانات اللي معانا، وأغلبها تحويلات بالخطوات. في 2024/25 جت كمراجعة لناتج العمليات الحسابية بتاعة محاضرة 4."
    ],
    [
     "<b>Binary to decimal</b> is the most repeated: Exam 2023/24 and Midterm 2023/24 (whole numbers), Exam 2025/26 and Exam 2022/23 (with a fraction).",
     "التحويل من binary لـ decimal هو أكتر واحد بيتكرر، ومرتين جه بكسر (2025/26 و2022/23)."
    ],
    [
     "<b>Decimal to octal</b>: (736)<sub>10</sub> and (756)<sub>10</sub> (Midterm 2021/22, Forms A and B, 5 marks) and Exam 2025/26. Decimal to binary with a fraction (Exam 2023/24, Midterm 2023/24), decimal to hexadecimal (Exam 2022/23).",
     "التحويل من decimal: لـ <b>octal</b> في ميدتيرم 2021/22 بالنموذجين (الرقمين 736 و 756) وفي 2025/26، ولـ binary بكسر (2023/24 والميدترم)، ولـ hexadecimal في 2022/23."
    ],
    [
     "<b>Octal to hexadecimal</b> (Exam 2023/24, Midterm 2023/24) and hexadecimal to octal (Exam 2021/22): show the binary step.",
     "بين octal و hexadecimal في 2023/24 والميدترم و2021/22. لازم تكتب خطوة الـ binary."
    ],
    [
     "<b>Hexadecimal to binary</b> (Exam 2023/24), octal to binary (Midterm 2023/24), octal to decimal (Exam 2025/26).",
     "التحويلات المباشرة كمان: hexadecimal لـ binary في 2023/24، و octal لـ binary في الميدترم، و octal لـ decimal في 2025/26."
    ],
    [
     "<b>MCQ and True/False:</b> base of octal, two digits in binary, how many letters hexadecimal has (six) (Exam 2021/22), 0s and 1s as the state of a switch (Exam 2023/24).",
     "الاختياري والصح والغلط: أساس الـ octal، وعدد أرقام الـ binary، وعدد حروف الـ hexadecimal وهو ستة (2021/22)، والـ 0 والـ 1 كحالة مفتاح (2023/24)."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Add and subtract in binary",
   "ar_h": "الجمع والطرح في الـ binary",
   "pts": [
    [
     "Line up from the right, <b>point under point</b>, and fill empty places with 0.",
     "رص الأرقام من اليمين و<b>العلامة تحت العلامة</b>، والفاضي املاه أصفار."
    ],
    [
     "Add: 1 + 1 = 10 (write 0 carry 1), 1 + 1 + 1 = 11 (write 1 carry 1). Write the last carry.",
     "الجمع: لو المجموع اتنين اكتب 0 وشيل 1، ولو تلاتة اكتب 1 وشيل 1. وآخر carry بيتكتب."
    ],
    [
     "Example: 1011 + 111 = <b>10010</b> (11 + 7 = 18).",
     "مثال على الجمع:<span class=\"ltr\">1011 + 111 = <b>10010</b></span><span class=\"ltr\">11 + 7 = 18</span>"
    ],
    [
     "Subtract: 0 − 1 borrows, so the 0 becomes 2. Zeros passed on the way become 1 and the 1 that lent becomes 0.",
     "الطرح: صفر ناقص 1 نستلف فيبقى 2. الأصفار اللي في السكة تبقى 1، والـ 1 اللي سلف يبقى 0."
    ],
    [
     "Example: 1001 − 11 = <b>110</b>, top digits after borrowing 0 1 2 1 (9 − 3 = 6).",
     "مثال على الطرح، والأرقام اللي فوق بعد الاستلاف <bdi dir=\"ltr\">0 1 2 1</bdi><span class=\"ltr\">1001 − 11 = <b>110</b></span><span class=\"ltr\">9 − 3 = 6</span>"
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Subtract with complements",
   "ar_h": "الطرح بالـ complement",
   "pts": [
    [
     "<b>1's complement</b> = invert all bits. <b>2's complement</b> = invert all bits, then add 1 at the last place. By eye: copy up to the first 1 from the right, invert the rest.",
     "الـ <b>‎1's</b> نعكس كل الخانات. والـ <b>‎2's</b> نعكس ونجمع 1 على آخر خانة. وبالنظر: ننزل لحد أول 1 من اليمين ونعكس الباقي."
    ],
    [
     "Same length first, complement <b>the second number only</b>, then add.",
     "نفس الطول الأول، والـ complement <b>للرقم التاني بس</b>، وبعدين نجمع."
    ],
    [
     "Final carry <b>1 = positive</b>: 1's method adds the 1, 2's method drops it.",
     "الـ final carry <b>لو 1 يبقى موجب</b>: في الـ ‎1's نجمعه، وفي الـ ‎2's نحذفه."
    ],
    [
     "Final carry <b>0 = negative</b>: complement the result the same way and write a <b>minus</b>.",
     "الـ final carry <b>لو 0 يبقى سالب</b>: نجيب نفس نوع الـ complement للناتج ونحط <b>سالب</b>."
    ],
    [
     "1's example: 1100 − 0101: 1100 + 1010 = (1) 0110, + 1 = <b>0111</b> (12 − 5 = 7).",
     "مثال الـ ‎1's:<span class=\"ltr\">1100 + 1010 = (1) 0110</span><span class=\"ltr\">0110 + 1 = <b>0111</b></span>"
    ],
    [
     "2's example: 10110 − 11010: 10110 + 00110 = (0) 11100, 2's complement 00100, answer <b>−00100</b> (22 − 26 = −4).",
     "مثال الـ ‎2's وناتجه سالب:<span class=\"ltr\">10110 + 00110 = (0) 11100</span><span class=\"ltr\">11100 → 00100</span><span class=\"ltr\"><b>−00100</b></span>"
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Multiply and divide in binary",
   "ar_h": "الضرب والقسمة في الـ binary",
   "pts": [
    [
     "Multiply: one row per digit, each shifted one place left; a 0 gives a zero row that still counts as a shift. Then add.",
     "الضرب: صف لكل رقم وكل صف متزحلق خانة شمال، والصفر ليه صف أصفار بيتحسب في الزحلقة. وبعدين نجمع."
    ],
    [
     "Example: 1011 × 101 = 1011 + 00000 + 101100 = <b>110111</b> (11 × 5 = 55).",
     "مثال على الضرب:<span class=\"ltr\">1011 + 00000 + 101100 = <b>110111</b></span><span class=\"ltr\">11 × 5 = 55</span>"
    ],
    [
     "Fractions: multiply without the points, then count the digits after both points from the right.",
     "الكسور: اضرب من غير العلامة، وبعدين عد الخانات اللي بعد العلامة في الرقمين من اليمين."
    ],
    [
     "Divide ‡: fits, write 1 and subtract; does not fit, write 0; bring down the next digit. Example: 11011 ÷ 11 = <b>1001</b> (27 ÷ 3 = 9).",
     "القسمة ‡: لو يدخل اكتب 1 واطرح، لو لا اكتب 0، ونزّل اللي بعده. مثال:<span class=\"ltr\">11011 ÷ 11 = <b>1001</b></span><span class=\"ltr\">27 ÷ 3 = 9</span>"
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Octal and hexadecimal",
   "ar_h": "الـ octal والـ hexadecimal",
   "pts": [
    [
     "Add: when a column reaches 8 (octal) or 16 (hexadecimal), subtract the base, write the rest, carry 1.",
     "الجمع: لو العمود وصل 8 في الـ octal أو 16 في الـ hexadecimal، اطرح الأساس واكتب الباقي وشيل 1."
    ],
    [
     "Subtract: a borrowed 1 is worth 8 (octal) or 16 (hexadecimal), and the lender goes down by 1.",
     "الطرح: المستلف بـ 8 في الـ octal و16 في الـ hexadecimal، والخانة اللي سلفت تنقص 1."
    ],
    [
     "Octal example: 6225 − 3276 = <b>2727</b> (3221 − 1726 = 1495).",
     "مثال octal:<span class=\"ltr\">6225 − 3276 = <b>2727</b></span>"
    ],
    [
     "Hexadecimal example: A10C + 8162 = <b>1226E</b> (41228 + 33122 = 74350).",
     "مثال hexadecimal:<span class=\"ltr\">A10C + 8162 = <b>‎1226E</b></span>"
    ]
   ]
  },
  {
   "lec": 4,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Arithmetic came in three of the five finals: 2025/26 (4 marks), 2024/25 (16 marks) and 2022/23 (9 marks), and in both forms of Midterm 2021/22 (5 marks of 20: one addition, one subtraction).",
     "العمليات الحسابية جت في 3 فاينالات من 5: <bdi dir=\"ltr\">2025/26</bdi> (4 درجات)، و<bdi dir=\"ltr\">2024/25</bdi> (16 درجة)، و<bdi dir=\"ltr\">2022/23</bdi> (9 درجات). وفي نموذجين ميدتيرم <bdi dir=\"ltr\">2021/22</bdi> بخمس درجات من 20."
    ],
    [
     "Plain binary addition and subtraction (Exam 2025/26).",
     "جمع وطرح binary عادي <bdi dir=\"ltr\">(Exam 2025/26)</bdi>"
    ],
    [
     "Multiplication with fractions, two subtractions <b>by the 2's complement</b> (one positive, one negative) and a division, each with a decimal check (Exam 2024/25).",
     "ضرب بكسور، وطرحين <b>بالـ ‎2's complement</b> واحد موجب وواحد سالب، وقسمة، وكل واحدة معاها تأكد بالعشري <bdi dir=\"ltr\">(Exam 2024/25)</bdi>"
    ],
    [
     "Binary multiplication, one octal addition and one hexadecimal addition; the last two are word for word from Sheet 2 Q2 (Exam 2022/23).",
     "ضرب binary، وجمع octal، وجمع hexadecimal، والاتنين الأخيرين بالنص من Sheet 2 <bdi dir=\"ltr\">(Exam 2022/23)</bdi>"
    ],
    [
     "Marks are lost on: a missing minus sign, different lengths before the complement, and dropping the carry in the 1's method.",
     "الدرجات بتضيع في: نسيان علامة السالب، ونسيان توحيد الطول قبل الـ complement، وحذف الـ carry في طريقة الـ ‎1's."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Core definitions",
   "ar_h": "التعريفات الأساسية",
   "pts": [
    [
     "<b>Database</b> = organized collection of data. <b>DBMS</b> = group of programs that manipulate it and give an interface. <b>DBA</b> = the skilled professional who directs it.",
     "البيانات المنظمة هي الـ database، والبرامج اللي بتديرها هي الـ DBMS، والشخص المسئول هو الـ DBA."
    ],
    [
     "Data = raw facts. Organized in a meaningful way, it becomes information. <b>BI</b> = enough of the right information, in a timely manner and usable form.",
     "الـ data حقائق خام، ولما تتنظم تبقى information. والـ BI هي المعلومة الصح في وقتها وبشكل مفيد."
    ],
    [
     "Hierarchy: bits, characters, fields, records, files, databases. A byte is typically eight bits.",
     "الترتيب:<br><span class=\"ltr\">bits, characters, fields, records, files, databases</span>"
    ],
    [
     "Entity = class of people, places or things. Attribute = its characteristic. Data item = a specific value. Primary key = <b>uniquely</b> identifies the record.",
     "الـ entity فئة، والـ attribute صفة، والـ data item قيمة، والـ primary key بيحدد الـ record بشكل فريد."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Approaches and design",
   "ar_h": "الطرق والتصميم",
   "pts": [
    [
     "Traditional: separate files for each program. Database approach: one shared pool of related data.",
     "التقليدي ملفات لكل برنامج، والـ database approach فيه pool واحد مشترك."
    ],
    [
     "Disadvantages: more complexity, more difficult to recover from a failure, more expensive.",
     "العيوب: أعقد، وأصعب في الرجوع بعد العطل، وأغلى."
    ],
    [
     "Consider: content, access, logical structure, physical organization.",
     "فكر في المحتوى، والوصول، والتركيب المنطقي، والمكان الفعلي."
    ],
    [
     "Logical design = abstract model. Physical design = starts from the logical one and tunes performance and cost. ER diagram = data model with basic graphical symbols.",
     "الـ logical نموذج مجرد، والـ physical بيظبطه للأداء والتكلفة، والـ ER diagram رسمة العلاقات."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Relational model",
   "ar_h": "الـ relational model",
   "pts": [
    [
     "Data in two-dimensional tables: rows = entities, columns = attributes, domain = allowable values.",
     "كل حاجة في جداول: الصفوف entities، والأعمدة attributes، والـ domain هو القيم المسموحة."
    ],
    [
     "Select = remove rows. Project = remove columns. Join = combine tables. Link = tables with a common attribute.",
     "الـ select للصفوف، والـ project للأعمدة، والـ join يجمع، والـ link يربط بعنصر مشترك."
    ],
    [
     "Worked example: the Widgets project has dept 632, dept 632 has manager 549-77-1001, and that SSN is Bill Buckley.",
     "مثال: الـ project اسمه Widgets تبع قسم <bdi dir=\"ltr\">632</bdi>، ومديره رقمه <bdi dir=\"ltr\">549-77-1001</bdi>، وده Bill Buckley."
    ],
    [
     "Data cleanup fixes inconsistencies and eliminates redundancies and anomalies.",
     "الـ data cleanup بيصلح التناقضات ويشيل التكرار والشواذ."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "DBMS",
   "ar_h": "الـ DBMS",
   "pts": [
    [
     "Types: flat file (no relationship between records), single user (Access, FileMaker, InfoPath), multiple user (Oracle, Sybase, IBM).",
     "الأنواع: flat file من غير علاقات، و single user لشخص واحد، و multiple user لعشرات أو مئات."
    ],
    [
     "Schema describes the entire database, DDL defines it, the data dictionary details all its data, DML manipulates the data, SQL is the ANSI standard query language.",
     "الـ schema توصف، والـ DDL تعرّف، والـ data dictionary يفصّل، والـ DML تتعامل مع الـ data، والـ SQL هي اللغة القياسية."
    ],
    [
     "Access paths: logical (LAP) = programs to DBMS. Physical (PAP) = DBMS to the storage device.",
     "الـ LAP بين البرامج والـ DBMS، والـ PAP بين الـ DBMS والـ storage."
    ],
    [
     "Selecting a DBMS: size, cost, concurrent users, performance, integration, vendor. DaaS = the provider does the administration.",
     "الاختيار حسب الحجم، والتكلفة، وعدد الـ users، والأداء، والتكامل، والـ vendor. والـ DaaS إدارته على مقدم الخدمة."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "BI tools and other databases",
   "ar_h": "أدوات الـ BI وأنواع تانية",
   "pts": [
    [
     "Warehouse = many sources, for management decisions. Mart = subset of it. Mining = automated discovery of patterns.",
     "الـ warehouse من مصادر كتير، والـ mart جزء منها، والـ mining اكتشاف أوتوماتيك للأنماط."
    ],
    [
     "OLAP = top-down, query-driven. Data mining = bottom-up, discovery-driven. Same purpose.",
     "الـ OLAP بيمشي top-down بالأسئلة، والـ data mining بيمشي bottom-up بالاكتشاف، والهدف واحد."
    ],
    [
     "Distributed = data spread over several smaller databases. Replicated = duplicate set of frequently used data.",
     "الـ distributed متوزعة، والـ replicated نسخة مكررة."
    ],
    [
     "Object-oriented = data + processing instructions. ORDBMS = third parties add data types and operations. Spatial = by location.",
     "الـ object-oriented فيها data مع تعليماتها، والـ ORDBMS بيقبل إضافات من برة، والـ spatial حسب المكان."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Likely questions",
   "ar_h": "أسئلة متوقعة",
   "pts": [
    [
     "Databases are in <b>none of the papers we have</b> (five finals and three midterm papers), so revise this lecture last, but do not skip it: it is taught material.",
     "الـ databases <b>مجتش في أي ورقة من اللي عندنا</b> (خمس finals وتلات ورقات ميدتيرم). راجعها في الآخر بس متسيبهاش، لأنها جزء من المنهج."
    ],
    [
     "MCQ and True/False style: one definition with the terms swapped (select and project, DDL and DML, distributed and replicated, warehouse and mart).",
     "شكل السؤال المتوقع: تعريف متبدل مع أخوه، زي select مكان project أو DDL مكان DML."
    ],
    [
     "Short comparison style: traditional and database approach, logical and physical design, OLAP and data mining.",
     "المقارنات المتوقعة: الطريقة التقليدية والـ database approach، والـ logical والـ physical design، والـ OLAP والـ data mining."
    ],
    [
     "List style: hierarchy of data, three disadvantages, four DBMS functions, six characteristics for selecting a DBMS.",
     "القوايم المتوقعة: ترتيب الـ data، والعيوب التلاتة، ووظايف الـ DBMS الأربعة، ومعايير الاختيار الستة."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Definitions to know word for word",
   "ar_h": "تعريفات احفظها بالنص",
   "pts": [
    [
     "<b>Data communications</b>: the exchange of data between two devices via some form of transmission medium. Components: message, sender, receiver, medium, protocol.",
     "تبادل data بين جهازين عن طريق وسط. والمكونات خمسة: رسالة ومرسل ومستقبل ووسط و protocol."
    ],
    [
     "<b>Network</b>: a set of devices (nodes) connected by communication links. A printer can be a node; air can be a link.",
     "الـ <b>network</b> أجهزة (nodes) متوصلة بـ links. الطابعة node والهوا link."
    ],
    [
     "<b>Protocol</b>: a set of rules that govern data communications: what, how and when.",
     "الـ <b>protocol</b> مجموعة قواعد: إيه وإزاي وإمتى."
    ],
    [
     "<b>Syntax</b> = format of the data. <b>Semantics</b> = meaning of the bits. <b>Timing</b> = when and at what speed.",
     "الـ syntax شكل، والـ semantics معنى، والـ timing وقت وسرعة."
    ],
    [
     "<b>Guided media</b> provide a conduit from one device to another: twisted-pair, coaxial, fiber-optic.",
     "الـ <b>guided media</b> تلات كابلات: twisted-pair و coaxial و fiber-optic."
    ],
    [
     "<b>The Internet</b>: a communication system that has brought a wealth of information to our fingertips and organized it for our use. It is a WAN. You reach it through an ISP.",
     "الـ <b>Internet</b> نظام اتصال جاب المعلومات تحت إيدينا ونظمها. وهو WAN، وبتوصله عن طريق ISP."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Lists and pairs that get swapped",
   "ar_h": "قوايم وحاجات بتتبدل",
   "pts": [
    [
     "<b>Simplex</b> one direction; <b>half-duplex</b> both, not at the same time; <b>full-duplex</b> both at the same time.",
     "الـ simplex اتجاه واحد، والـ half اتجاهين بالدور، والـ full اتجاهين مع بعض."
    ],
    [
     "<b>Criteria</b>: performance (delay, throughput), reliability (failure rate, availability/robustness), security (errors, malicious users).",
     "المعايير تلاتة: performance بالـ delay والـ throughput، و reliability بالأعطال، و security ضد الأخطاء والمؤذيين."
    ],
    [
     "<b>Point-to-point</b>: single transmitter and receiver. <b>Multipoint</b>: multiple recipients of a single transmission.",
     "الـ point-to-point اتنين بس، والـ multipoint كذا مستقبل لنفس الإرسال."
    ],
    [
     "<b>Hub</b> sends to all, <b>switch</b> only to the appropriate device. <b>Bridge</b> joins similar networks, <b>gateway</b> dissimilar ones. <b>NIC</b> connects a computer to a network.",
     "الـ hub للكل والـ switch للمقصود بس. والـ bridge للمتشابه والـ gateway للمختلف. والـ NIC بيوصل الكمبيوتر بالشبكة."
    ],
    [
     "<b>Classes of networks</b>: by size PAN, LAN, MAN, WAN; by topology mesh, star, bus, ring; by architecture client-server, peer-to-peer.",
     "التقسيمات: بالمساحة، وبالـ topology، وبالـ architecture اللي هي client-server و peer-to-peer."
    ],
    [
     "<b>Synchronous</b>: at regular, specified intervals. <b>Asynchronous</b>: sent when ready.",
     "الـ synchronous في مواعيد منتظمة ومحددة، والـ asynchronous وقت ما يجهز."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Topologies in four lines",
   "ar_h": "الـ topologies في أربع سطور",
   "pts": [
    [
     "<b>Mesh</b>: every device to every other. Robust; great amount of cabling and I/O ports. Example ‡: 5 devices need 5 × 4 / 2 = 10 links and 4 ports each.",
     "الـ <b>mesh</b> كل جهاز بكل جهاز: قوية وكابلاتها كتير. مثال ‡: خمس أجهزة محتاجين 10 links وكل جهاز 4 ports."
    ],
    [
     "<b>Star</b>: a link from each station to a central hub. One link fails: only it is affected. The hub fails: the whole system is dead.",
     "الـ <b>star</b> كله على hub: سلك يقع واحد بس يتأثر، والـ hub يقع كله يموت."
    ],
    [
     "<b>Bus</b>: one main cable. Easy to install; a break in the cable stops all transmission.",
     "الـ <b>bus</b> كابل واحد: سهلة التركيب، وأي قطع بيوقف الكل."
    ],
    [
     "<b>Ring</b>: closed loop with repeaters. Easy to install and reconfigure; traffic in one direction; a break can disable the entire network.",
     "الـ <b>ring</b> دايرة بـ repeaters: سهلة، بس اتجاه واحد وقطع واحد ممكن يوقفها."
    ],
    [
     "<b>Hybrid</b>: a mix, for example a star backbone with a bus network.",
     "الـ <b>hybrid</b> خليط، زي star ومعاها bus."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "PAN, LAN, MAN, WAN",
   "ar_h": "الـ PAN والـ LAN والـ MAN والـ WAN",
   "pts": [
    [
     "<b>PAN</b>: a few meters; Bluetooth devices, smartwatches; Bluetooth, Infrared, Zigbee; 1 to 10 Mbps (limited).",
     "الـ <b>PAN</b> كام متر: أجهزة Bluetooth وساعات ذكية، وسرعة محدودة من 1 لـ 10 Mbps."
    ],
    [
     "<b>LAN</b>: building or campus; office, school; Ethernet or Wi-Fi; 100 Mbps to 10 Gbps (high).",
     "الـ <b>LAN</b> مبنى: مكتب أو مدرسة، بالـ Ethernet أو الـ Wi-Fi، وسرعة عالية من 100 Mbps لـ 10 Gbps."
    ],
    [
     "<b>MAN</b>: city or town; citywide Wi-Fi, ISP backbone; fiber, coaxial or wireless; 100 Mbps to 1 Gbps (moderate).",
     "الـ <b>MAN</b> مدينة: زي Wi-Fi على مستوى المدينة، وسرعة متوسطة من 100 Mbps لـ 1 Gbps."
    ],
    [
     "<b>WAN</b>: country, continent, global; the Internet, multinational companies; fiber, satellite, leased lines; 1 Mbps to 100 Gbps (variable).",
     "الـ <b>WAN</b> دولة أو العالم: مثالها الـ Internet، وسرعة متغيرة من 1 Mbps لـ 100 Gbps."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "HTTP and URLs",
   "ar_h": "الـ HTTP والـ URLs",
   "pts": [
    [
     "<b>HTTP</b>: the protocol between web browsers and web servers. TCP port 80, 443 secure. The official name is Hypertext Transfer Protocol ‡ (the slide writes Transport).",
     "الـ <b>HTTP</b> بين الـ browser والـ server: port 80 والآمن 443. والاسم الرسمي فيه كلمة Transfer ‡، والـ slide كاتبها Transport."
    ],
    [
     "<b>URL</b> gives the location. <b>URN</b> is a unique, persistent name, independent of location. <b>URI</b> = URLs + URNs.",
     "الـ URL مكان، والـ URN اسم ثابت، والـ URI بيجمعهم."
    ],
    [
     "General form: <code>resource_type://domain:port/filepathname?querystring#anchor</code>",
     "الشكل العام بالترتيب: الـ protocol وبعده الـ domain والـ port والمسار والـ query والـ anchor."
    ],
    [
     "Example: <code>http://cs.ubbcluj.ro/index.php?view=2&amp;size=default</code>: protocol http, domain cs.ubbcluj.ro, default port 80, path /index.php, query view=2 and size=default.",
     "مثال: اللي بعد علامة الاستفهام هو الـ query، والـ port مش مكتوب يبقى 80، والمسار <code>/index.php</code>."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Topologies are in all five finals</b>: central cable = bus (Exams 2025/26, 2022/23), central hub = star (Exams 2024/25, 2022/23), one-way token in a ring (Exam 2021/22).",
     "الـ topologies في الخمس finals: كابل في النص يبقى bus، و hub في النص يبقى star، والـ token في الـ ring بيلف في اتجاه واحد."
    ],
    [
     "<b>Written</b>: compare PAN, LAN, MAN and WAN (Exam 2024/25); compare bus and star (Exam 2023/24); describe the types of topology (Exam 2021/22).",
     "المقالي: قارن الـ PAN والـ LAN والـ MAN والـ WAN في <bdi dir=\"ltr\">2024/25</bdi>، وقارن الـ bus والـ star في <bdi dir=\"ltr\">2023/24</bdi>، واشرح أنواع الـ topology في <bdi dir=\"ltr\">2021/22</bdi>."
    ],
    [
     "<b>Client-server and peer-to-peer are classes by architecture</b>: the same MCQ in three papers (Exams 2025/26, 2024/25, 2022/23).",
     "سؤال client-server و peer-to-peer اتكرر بنفس الصيغة في تلات امتحانات، والإجابة <b>architecture</b>."
    ],
    [
     "<b>Devices</b> (Book, Ch. 7): the NIC connects a computer to a network (Exams 2025/26, 2022/23); the switch sends to just the appropriate device (Exam 2022/23); bridge for similar networks, gateway for dissimilar ones (Exam 2025/26).",
     "الأجهزة: الـ NIC والـ switch والـ bridge والـ gateway، وكلها من كتاب الكورس (شابتر 7) مش من الـ slides، وبتيجي."
    ],
    [
     "<b>True/False traps</b>: \"the Internet is a LAN\" is False (Exam 2025/26); \"wired networks use radio waves\" is False (Exams 2024/25, 2022/23); \"a gateway connects similar networks\" is False (Exam 2025/26).",
     "فخاخ صح وغلط: إن الـ Internet شبكة LAN، وإن الـ wired بتستخدم radio waves، وإن الـ gateway للشبكات المتشابهة. التلاتة غلط."
    ],
    [
     "<b>Exam 2021/22</b> also asked: half-duplex, synchronous transmission, twisted-pair for home telephones, fiber-optic for high speed, and what WAN stands for.",
     "امتحان <bdi dir=\"ltr\">2021/22</bdi> سأل كمان عن الـ half-duplex والـ synchronous والـ twisted-pair في البيوت والـ fiber-optic والاسم الكامل للـ WAN."
    ],
    [
     "<b>\"Telecommunication system consists of\"</b>: both hardware and software (Exam 2025/26).",
     "سؤال مكونات نظام الـ telecommunication جه في <bdi dir=\"ltr\">2025/26</bdi>، والإجابة hardware و software مع بعض."
    ],
    [
     "Not asked yet in these papers, but taught: network criteria, protocol elements, HTTP and URLs.",
     "حاجات لسه مجتش بس مشروحة: معايير الشبكة وعناصر الـ protocol والـ HTTP والـ URLs."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Software and the operating system",
   "ar_h": "الـ software والـ operating system",
   "pts": [
    [
     "<b>Systems software</b> coordinates the activities of hardware and programs; <b>applications software</b> helps users solve particular problems.",
     "الـ <b>systems</b> بينسق الـ hardware والبرامج، والـ <b>applications</b> بيحل مشكلة معينة للمستخدم."
    ],
    [
     "<b>OS functions (7)</b>: hardware functions, user interface, hardware independence, memory, processing, access to resources, files. Removing viruses is <b>not</b> one.",
     "وظايف الـ OS سبعة: الـ hardware والـ interface والـ hardware independence والـ memory والـ processing والـ access والملفات. مسح الفيروسات <b>مش</b> منهم."
    ],
    [
     "<b>Role</b>: interface or buffer between application software and hardware. The <b>API</b> links application software to the OS.",
     "دوره وسيط بين الـ application والـ hardware. والـ <b>API</b> بيربط الـ application بالـ OS."
    ],
    [
     "<b>Multitasking</b>: more than one <b>program</b>, single processor. <b>Time-sharing</b>: multiple <b>users</b>, single processor. <b>Scalability</b>: easy adaptation to more users or tasks.",
     "الـ <b>Multitasking</b> أكتر من برنامج. الـ <b>Time-sharing</b> أكتر من مستخدم. الـ <b>Scalability</b> يستحمل الزيادة بسهولة."
    ],
    [
     "<b>Interfaces</b>: command-based and GUI; most systems today use a GUI. <b>Access</b>: protection against unauthorized access, logins and passwords.",
     "الـ <b>Interfaces</b> نوعين: أوامر و GUI، والأغلب النهارده GUI. والـ <b>Access</b> حماية و logins و passwords."
    ],
    [
     "<b>Disk management</b>: free space management, storage allocation, disk scheduling. Backup of files belongs to file management.",
     "الـ <b>Disk management</b>: المساحة الفاضية وتوزيع التخزين وترتيب طلبات القرص. والـ backup تبع إدارة الملفات."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Booting and utilities",
   "ar_h": "الـ booting والـ utilities",
   "pts": [
    [
     "<b>Six steps</b>: BIOS and setup, POST, OS loads, system configuration, system utilities, users authenticated.",
     "الخطوات: (1) الـ BIOS. (2) الـ POST. (3) تحميل الـ OS. (4) الـ configuration. (5) الـ utilities. (6) الـ login."
    ],
    [
     "<b>BIOS</b>: instructions that the computer uses to accept input and output. <b>POST</b>: tests RAM, input/output devices and disks; beep + error message on a problem.",
     "الـ <b>BIOS</b> تعليمات استقبال الـ input والـ output. والـ <b>POST</b> بيختبر الـ RAM والأجهزة والأقراص، ولو فيه مشكلة بيصفّر."
    ],
    [
     "<b>Registry</b>: database about peripherals and software. <b>Driver</b>: utility program that makes peripheral devices function properly. <b>CMOS</b>: where to look for the OS.",
     "الـ <b>Registry</b> قاعدة بيانات عن الـ peripherals والـ software. والـ <b>Driver</b> بيخلي الـ peripheral يشتغل صح. والـ <b>CMOS</b> بيحدد مكان الـ OS."
    ],
    [
     "<b>Load</b> = from a storage device to <b>memory</b> (not to hardware). The OS <b>kernel</b> is loaded in step 3.",
     "كلمة <b>Load</b> يعني نقل للـ <b>memory</b> مش للـ hardware. والـ <b>kernel</b> بيتحمّل في الخطوة 3."
    ],
    [
     "<b>Utilities</b>: compression, screen saver, virus detection; uninstall utility removes a program with no pieces left. They are not the core of the OS. ‡",
     "الـ <b>Utilities</b>: ضغط و screen saver واكتشاف فيروسات. والـ uninstall بيشيل البرنامج من غير بواقي. ومش من قلب الـ OS. ‡"
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Application software",
   "ar_h": "الـ Application software",
   "pts": [
    [
     "<b>Proprietary</b>: one-of-a-kind, in-house (for its own use) or contract (for a particular company). <b>Off-the-shelf</b>: existing program, standard or customized.",
     "الـ <b>Proprietary</b> فريد: in-house لنفسها أو contract لشركة معينة. والـ <b>Off-the-shelf</b> جاهز: زي ما هو أو متعدل."
    ],
    [
     "<b>Personal</b>: word processing, spreadsheet, database, on-line services, graphics. <b>Suite</b>: programs designed to be used together, with the same commands and icons.",
     "برامج الـ <b>Personal</b>: كتابة وجداول وقواعد بيانات وخدمات أونلاين ورسومات. والـ <b>Suite</b> باقة برامج بنفس الأوامر والأيقونات."
    ],
    [
     "<b>Workgroup</b>: groupware (share ideas, coordinate work). <b>Enterprise</b>: payroll, general ledger, order entry, human resources; ERP vendors such as SAP and Oracle.",
     "الـ <b>Workgroup</b>: الـ groupware للمشاركة والتنسيق. والـ <b>Enterprise</b>: مرتبات وحسابات وطلبات، وشركات ERP زي SAP وزي Oracle."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Languages and translators",
   "ar_h": "اللغات والـ translators",
   "pts": [
    [
     "<b>Generations</b>: 1 machine, 2 assembly, 3 high level, 4 results not how (SQL, SAS), 5 visual interface (Visual Basic, PC COBOL, Visual C++).",
     "الأجيال: الأول machine، التاني assembly، التالت high level، الرابع النتيجة مش الطريقة زي SQL، الخامس visual زي Visual Basic."
    ],
    [
     "<b>Assembler</b>: assembly to machine. <b>Compiler</b>: high level to machine, whole program at once. <b>Interpreter</b>: high level to machine, line by line while running.",
     "الـ <b>Assembler</b> من assembly. الـ <b>Compiler</b> من high level مرة واحدة. الـ <b>Interpreter</b> من high level سطر سطر وهو شغال. وكلهم بيطلعوا machine language."
    ],
    [
     "Example: a C++ file is the <b>source program</b>; the compiler gives the <b>object program</b> in machine language (stage 1); then the CPU executes it (stage 2).",
     "مثال: ملف <bdi dir=\"ltr\">C++</bdi> هو الـ <b>source program</b>، والـ compiler يطلع <b>object program</b> بالـ machine language (Stage 1)، وبعدين الـ CPU ينفذه (Stage 2)."
    ],
    [
     "<b>OOP</b>: encapsulation = group items into an object; polymorphism = one procedure, multiple objects; inheritance = get the attributes of the class.",
     "الـ <b>OOP</b>: الـ encapsulation تجميع، والـ polymorphism نفس الـ procedure لكذا object، والـ inheritance ياخد صفات الـ class."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Viruses",
   "ar_h": "الفيروسات",
   "pts": [
    [
     "<b>Virus</b> attaches to programs; <b>e-mail virus</b> mails itself to the address book; <b>Trojan horse</b> pretends, then does damage when run; <b>worm</b> uses networks and security holes.",
     "الـ <b>Virus</b> بيلزق في برامج. الـ <b>e-mail virus</b> بيبعت نفسه. الـ <b>Trojan</b> بيدّعي ويضر. الـ <b>worm</b> بالشبكة والثغرات."
    ],
    [
     "<b>Signs</b>: less storage, slower programs, unexpected error messages, system halts.",
     "العلامات: مساحة أقل وبرامج أبطأ ورسايل خطأ غريبة والجهاز يقف."
    ],
    [
     "<b>Tips</b>: delete suspicious e-mails, do not open unknown attachments, download from reputable sources, update the antivirus every two weeks, back up.",
     "الوقاية: امسح المشبوه وما تفتحش ملف مش عارفه ونزّل من مصدر موثوق وحدّث الـ antivirus كل أسبوعين واعمل backup."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Definitions as MCQ, word for word</b>: BIOS, registry, driver (Exam 2025/26 and Exam 2022/23); multitasking, translator, application software, contract software (Exam 2023/24).",
     "تعريفات MCQ بالنص: الـ BIOS والـ registry والـ driver (في 2025/26 و 2022/23)، والـ multitasking والـ translator والـ contract software (في 2023/24)."
    ],
    [
     "<b>OS functions \"except\"</b>: the answer is removing viruses (Exam 2025/26 and Exam 2022/23). Disk management \"except\": backup of files (Exam 2025/26).",
     "سؤال وظايف الـ OS \"except\" إجابته مسح الفيروسات (2025/26 و 2022/23). وسؤال الـ disk management إجابته الـ backup (2025/26)."
    ],
    [
     "<b>Purpose of the OS</b>: a collection of programs that manage and coordinate the activities in the computer system (Exam 2025/26); to manage hardware and software resources, and it manages file creation and deletion (Exam 2024/25).",
     "وظيفة الـ OS نفسها: بيدير وينسق شغل الجهاز (2025/26)، وبيدير موارد الـ hardware والـ software، وهو المسؤول عن إنشاء ومسح الملفات (2024/25)."
    ],
    [
     "<b>True/False repeated</b>: a computer can run without an OS (False); most OS use a command line (False) (Exam 2025/26 and Exam 2022/23). Mobile devices need an OS (True) (Exam 2025/26).",
     "صح وغلط متكرر: الكمبيوتر يشتغل من غير OS (غلط)، ومعظم الأنظمة command line (غلط)، والموبايل محتاج OS (صح)."
    ],
    [
     "<b>Compiler and interpreter</b>: \"the programmer needs ...\": if \"either a or b\" is offered with both, choose it (Exam 2022/23); if only the compiler is offered, choose the compiler (Exam 2025/26). Interpreter = line by line (Exam 2024/25).",
     "سؤال المبرمج محتاج إيه للترجمة: لو الاتنين موجودين ومعاهم \"either a or b\" اختارها (2022/23)، ولو الـ compiler بس اختاره (2025/26). والـ interpreter سطر سطر (2024/25)."
    ],
    [
     "<b>Written</b>: differences between compiler and assembler (Exam 2023/24). True/False: a compiler translates C++ source code to machine code (True) (Exam 2021/22).",
     "المقالي: الفرق بين الـ compiler والـ assembler (2023/24). وصح وغلط: الـ compiler بيترجم <bdi dir=\"ltr\">C++</bdi> لـ machine code (صح) (2021/22)."
    ],
    [
     "<b>From the course book, not the slides:</b> firewall prevents unauthorized access; programs are mapped to <b>absolute addresses</b> (True) (Exam 2024/25). Uninstall utility, and \"more than one task\" without multitasking: closest is multiprocessing (Exam 2025/26 and Exam 2022/23). Utilities are not the OS core (False) ‡. <b>The six booting steps</b> came written in Midterm 2021/22 Form A.",
     "حاجات من <b>كتاب الكورس</b> مش السلايدات: الـ firewall بيمنع الدخول غير المصرح، والبرامج بتتربط بـ <b>absolute addresses</b> وده صح (2024/25). والـ uninstall utility، ولو مفيش multitasking الأقرب multiprocessing (2025/26 و 2022/23). والـ utilities مش قلب الـ OS ‡. و<b>خطوات الـ booting الستة</b> جت مقالي في ميدتيرم 2021/22."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Definitions and lists",
   "ar_h": "التعريفات والقوايم",
   "pts": [
    [
     "<b>Algorithm</b>: a sequential solution of any problem, written in human understandable form.",
     "الـ algorithm: حل متسلسل لأي مشكلة مكتوب بشكل مفهوم."
    ],
    [
     "<b>6 properties</b>: finiteness, properly defined, input, output, effectiveness, independent to any other programming language.",
     "الخصائص ستة: بينتهي، محدد، له مدخلات ومخرجات، فعال، ومستقل عن اللغة."
    ],
    [
     "<b>Flowchart</b> = diagrammatic representation of an algorithm. <b>Pseudocode</b> = informal English-like text that helps develop algorithms.",
     "الـ flowchart رسم، والـ pseudocode كلام شبه الإنجليزي."
    ],
    [
     "<b>Merits (6)</b>: explains logic, coding effective and faster, effective communication, different symbols, documentation, easy to find and remove bugs.",
     "المميزات ستة: شرح المنطق، كود أسرع، تواصل، رموز مختلفة، توثيق، واكتشاف الأخطاء."
    ],
    [
     "<b>Demerits (4)</b>: time consuming and monotonous, difficult to maintain, occupies space, translation to a program is difficult.",
     "العيوب أربعة: وقت وملل، صعب التعديل، مساحة، وصعب التحويل لبرنامج."
    ],
    [
     "<b>Two phases</b>: problem solving (gives the algorithm), implementation (gives the program). <b>7 steps</b>: understand, plan, write, translate, test, production, maintain.",
     "مرحلتين: حل المشكلة وبعدها التنفيذ. وسبع خطوات: افهم، خطط، اكتب، ترجم، اختبر، شغل، صون."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Symbols and constructs",
   "ar_h": "الرموز والتركيبات",
   "pts": [
    [
     "<b>Oval</b> start/end, <b>parallelogram</b> input/output, <b>rectangle</b> process, <b>diamond</b> decision, <b>arrow</b> direction, <b>circle</b> connector.",
     "الـ oval بداية ونهاية، الـ parallelogram إدخال وإخراج، الـ rectangle حساب، الـ diamond قرار، السهم اتجاه، والدايرة توصيل."
    ],
    [
     "Draw from top to bottom. A diamond has two exits, marked Yes and No.",
     "ارسم من فوق لتحت، والـ diamond له مخرجين مكتوب عليهم Yes و No."
    ],
    [
     "<b>Three constructs</b>: sequence, selection, repetition. Input, process and output are the parts of the problem.",
     "التركيبات تلاتة: تتابع واختيار وتكرار."
    ],
    [
     "Relational operators: &gt; &lt; = ≥ ≤ ≠. <b>mod</b> (%) is the remainder: 17 mod 5 = 2.",
     "علامات المقارنة ستة، و mod هي باقي القسمة، يعني 17 على 5 باقيها 2."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Sequence and decision: worked examples",
   "ar_h": "أمثلة على التتابع والقرار",
   "pts": [
    [
     "<b>Sequence</b> (rectangle 9 by 6):<pre>Step 1: Start\nStep 2: Input L, W\nStep 3: Area = L * W\nStep 4: Print Area\nStep 5: End</pre>Prints 54.",
     "التتابع: إدخال وحساب وطباعة. مع 9 و 6 الناتج 54."
    ],
    [
     "<b>Decision</b>:<pre>Step 1: Start\nStep 2: Input N\nStep 3: If N mod 2 = 0 then\n          Print \"even\"\n        Else\n          Print \"odd\"\n        Endif\nStep 4: End</pre>13 gives odd, because 13 mod 2 = 1.",
     "القرار: زوجي ولا فردي بباقي القسمة على 2. الـ 13 باقيها 1 يبقى فردي."
    ],
    [
     "<b>Largest</b>: MAX = N1; if N2 &gt; MAX then MAX = N2; if N3 &gt; MAX then MAX = N3; print MAX. 6, 11, 8 gives 6, 11, 11.",
     "الأكبر: ابدأ بأول رقم وغيره كل ما تلاقي أكبر. المثال بينتهي بـ 11."
    ],
    [
     "<b>Grades</b>: test from the top: S ≥ 85 Ex, else S ≥ 75 VG, else S ≥ 65 G, else S ≥ 50 Pass, else Fail. 74 gives G.",
     "التقديرات: ابدأ من أعلى حد وانزل. الـ 74 تقديرها G."
    ],
    [
     "Check the error case <b>first</b>: divisor 0, or a height of zero or less.",
     "حالة الخطأ تتسأل <b>الأول</b>، زي القسمة على صفر أو طول سالب."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Loops: worked example",
   "ar_h": "مثال على الـ loop",
   "pts": [
    [
     "Three parts: <b>start</b> before the loop, <b>condition</b>, <b>change</b> inside. Sum and Count start at 0, a product starts at 1.",
     "تلات أجزاء: بداية وشرط وتغيير. المجموع بيبدأ بصفر والضرب بواحد."
    ],
    [
     "<b>Factorial</b>:<pre>Step 1: Start\nStep 2: Input N\nStep 3: Fact = 1\nStep 4: I = 1\nStep 5: While I &lt;= N do\nStep 6:   Fact = Fact * I\nStep 7:   I = I + 1\nStep 8: End while\nStep 9: Print Fact\nStep 10: End</pre>N = 4: Fact = 1, 2, 6, <b>24</b>.",
     "الـ factorial: نضرب في I ونزودها لحد N. مع 4 القيم 1 وبعدها 2 وبعدها 6 وبعدها 24."
    ],
    [
     "<b>For N students</b>: Input N and Count = 1 before; input, average, IF and Count = Count + 1 inside; condition Count ≤ N.",
     "لـ N طالب: نقرا N قبل الـ loop، وكل شغل الطالب جواها مع زيادة العداد."
    ],
    [
     "<b>Stop at a negative number</b>: read once before the loop and again at the end of each pass.",
     "الوقوف عند رقم سالب: قراية قبل الـ loop وقراية في آخر كل لفة."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "A design question is in <b>every final</b>, usually with the flowchart <b>and</b> the pseudocode (Exam 2021/22 asked for a flowchart and C++ code). It carries 9 to 20 marks and is the largest written part in all of them except Exam 2024/25.",
     "سؤال التصميم موجود في <b>كل فاينال</b>، غالبا بالرسم والـ pseudocode مع بعض (وفي 2021/22 كان رسم وكود <bdi dir=\"ltr\">C++</bdi>). عليه من 9 لـ 20 درجة، وهو أكبر جزء مقالي في كل الامتحانات ما عدا 2024/25."
    ],
    [
     "Area of a piece of land; average of 3 quizzes for N students with Passed or Failed (Exam 2025/26).",
     "مساحة أرض، ومتوسط تلات كويزات لـ N طالب مع ناجح أو راسب، في 2025/26."
    ],
    [
     "Rectangle area, circle area and circumference: Exercise 3 Q4 (Exam 2024/25).",
     "مساحة المستطيل والدايرة ومحيطها، في 2024/25."
    ],
    [
     "Advantages and disadvantages of a flowchart; Megabyte to Gigabyte; largest of four numbers; the definition of an algorithm (Exam 2023/24).",
     "مميزات وعيوب الـ flowchart، وتحويل ميجا لجيجا، وأكبر أربع أرقام، وتعريف الـ algorithm، في 2023/24."
    ],
    [
     "N factorial with input, output, process and a test for N = 6; odd or even (Exam 2022/23).",
     "الـ factorial مع المدخلات والمخرجات وتجربة رقم 6، وزوجي وفردي، في 2022/23."
    ],
    [
     "Tall or Short with an error message for a height of zero or less, as a flowchart and code (Exam 2021/22).",
     "طويل ولا قصير مع رسالة خطأ لو الطول صفر أو أقل، في 2021/22."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Python and strings",
   "ar_h": "أساسيات Python والـ strings",
   "pts": [
    [
     "Types: text <b>str</b>; numeric <b>int, float, complex</b>; sequence <b>list, tuple, range</b>; mapping <b>dict</b>; set <b>set, frozenset</b>.",
     "الأنواع خمس مجموعات: النص، والأرقام، والـ sequence، والـ mapping، والـ set."
    ],
    [
     "<code>input()</code> gives text ‡, so write <code>float(input(\"...\"))</code> for numbers. In print, a comma adds a space and + joins.",
     "اللي بييجي من input نص ‡، فحوله لرقم. وفي print الفاصلة بتحط مسافة والجمع بيلزق."
    ],
    [
     "Index starts at <b>0</b>; the last character is <b>-1</b>. In <code>b[start:end]</code> the end is <b>not included</b>.",
     "العد من <b>0</b> وآخر حرف <bdi dir=\"ltr\">-1</bdi>، والنهاية في الـ slice <b>مش محسوبة</b>."
    ],
    [
     "Example, b = \"Hello, World!\": b[1] = e, b[2:5] = llo, b[:5] = Hello, b[2:] = llo, World!, b[-5:-2] = orl.",
     "مثال على نفس الجملة:<pre>b[1]     e\nb[2:5]   llo\nb[:5]    Hello\nb[2:]    llo, World!\nb[-5:-2] orl</pre>"
    ],
    [
     "Methods: upper, lower, isupper, islower, replace, index, count, find, and len(txt). They return a new value; the string itself does not change ‡",
     "الـ methods بترجع قيمة جديدة، والنص الأصلي مش بيتغير ‡"
    ],
    [
     "Escape codes: \\' single quote, \\\" double quote, \\\\ backslash, \\n new line, \\t tab, \\b backspace.",
     "أكواد الـ escape بتبدأ كلها بـ backslash: للتنصيص، والسطر الجديد، والـ tab، والمسح لورا."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Numbers and math",
   "ar_h": "الأرقام والـ math",
   "pts": [
    [
     "<b>int</b>: whole, unlimited length. <b>float</b>: has decimals or an e (35e3 = 35000.0). <b>complex</b>: has a j. int(2.8) = 2 (cut, not rounded).",
     "الصحيح int، واللي فيه كسر أو e نوعه float، واللي فيه j نوعه complex. والـ int بتقطع الكسر."
    ],
    [
     "No import: min, max, round, abs, pow. Import math: sqrt, log, floor, ceil, exp, pi.",
     "دوال من غير import: الأصغر والأكبر والتقريب والمطلق والأس. والباقي محتاج math."
    ],
    [
     "For 7.3: round = 7, floor = 7, <b>ceil = 8</b>. For 7.5: round = 8, ceil = 8. round(2.5) = 2 ‡",
     "مثال 7.3: التقريب 7، والـ floor برضه 7، والـ <b>ceil بـ 8</b>. والـ 2.5 بتتقرب لـ 2 ‡"
    ],
    [
     "log(8) = 2.079 (natural), log(8,2) = 3.0. The lab's comment \"base 10\" beside log(8) is wrong ‡",
     "الـ log من غير أساس هو الطبيعي، وكلام المعمل إنه لأساس 10 غلط ‡"
    ],
    [
     "Quadratic: d = pow(b,2) - (4*a*c), then (-b ± sqrt(d)) / (2*a). For 1, 5, 6: d = 1, roots -3 and -2.",
     "المعادلة التربيعية: احسب d الأول. لو الأرقام 1 و 5 و 6 يبقى d بـ 1 والجذور <bdi dir=\"ltr\">-3</bdi> و <bdi dir=\"ltr\">-2</bdi>."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Lists",
   "ar_h": "الـ lists",
   "pts": [
    [
     "[ ]: <b>ordered, changeable, allow duplicates</b>, any mix of types. Same index and slice rules as strings.",
     "صفاتها: <b>مترتبة، وبتتغير، والتكرار مسموح</b>، وأي أنواع مع بعض."
    ],
    [
     "Add: <b>append</b> (end), <b>insert(i, v)</b> (at an index), <b>extend</b> (another list).",
     "الإضافة: في الآخر، أو في مكان محدد، أو عناصر list تانية."
    ],
    [
     "Remove: <b>remove(value)</b> first occurrence, <b>pop(i)</b> or pop() the last, <b>del x[i]</b>, <b>clear()</b> empties, <b>del x</b> deletes the list.",
     "الحذف: remove بالقيمة، و pop برقم المكان أو الأخير، و clear بتفضي، و del واسمها بتمسحها خالص."
    ],
    [
     "sort() ascending, sort(reverse = True) descending, reverse() only turns the order around.",
     "الـ sort تصاعدي، ومعاها <bdi dir=\"ltr\">reverse = True</bdi> تنازلي، والـ reverse لوحدها بتقلب بس."
    ],
    [
     "Trace: [4, 8, 2], append(6), insert(1, 9), pop(2) gives [4, 9, 2, 6].",
     "تتبع سريع:<pre>[4, 8, 2]\nappend(6)    [4, 8, 2, 6]\ninsert(1, 9) [4, 9, 8, 2, 6]\npop(2)       [4, 9, 2, 6]</pre>"
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Dictionaries",
   "ar_h": "الـ dictionaries",
   "pts": [
    [
     "{key: value}: <b>ordered</b> (from 3.7 ‡), <b>changeable, no duplicate keys</b>. Read with x[\"k\"] or x.get(\"k\").",
     "أزواج key و value، والـ key مش بيتكرر، وبتقرا بالقوسين أو بـ get."
    ],
    [
     "keys(), values(), items() (pairs as tuples). Change or add with x[\"k\"] = v or update({...}).",
     "تلات دوال للقراءة، والتغيير والإضافة بنفس الطريقة: لو الـ key موجود بيتغير ولو جديد بيتضاف."
    ],
    [
     "Remove: pop(\"k\"), popitem() (last inserted), del x[\"k\"], clear(), del x.",
     "الحذف: pop بالـ key، و popitem لآخر واحد دخل، و del، و clear."
    ],
    [
     "Nested: go from the outer dictionary inwards: x[\"child2\"][\"name\"] is Tobias.",
     "الـ nested: ادخل من بره لجوه:<pre>x[\"child2\"][\"name\"]</pre>"
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Likely questions",
   "ar_h": "أسئلة متوقعة",
   "pts": [
    [
     "<b>No paper we have asks Python</b> (five finals and the midterms). It is lab work and Chapter 9 of the course book, so revise Lectures 1 to 4 and 6 to 8 first, and treat these as a guess.",
     "<b>مفيش ولا امتحان معانا سأل في Python</b>. ده شغل معمل وشابتر 9 في الكتاب، فذاكر المحاضرات من 1 لـ 4 ومن 6 لـ 8 الأول، واعتبر اللي جاي ده توقع."
    ],
    [
     "\"What is the output?\" on a slice, on round and ceil, or on a list after append, insert and pop.",
     "سؤال \"إيه الناتج؟\" على slice، أو على round و ceil، أو على list بعد كذا عملية."
    ],
    [
     "The labs' own exercises: I LEVE PYTHEN, learn python, descending list, My name is Kelly, squares, the z in baz, the key history.",
     "تمارين المعمل نفسها: الاستبدال والتكبير، والترتيب التنازلي، ودمج قايمتين، والمربعات، والوصول لحرف أو قيمة جوه nested."
    ],
    [
     "Short programs: circumference, perimeter, area of a square, the quadratic formula. The same problems can be asked as a flowchart and pseudocode (Lecture 8).",
     "برامج قصيرة: محيط دايرة، ومحيط مستطيل، ومساحة مربع، والمعادلة التربيعية. ونفس المسائل ممكن تتطلب flowchart و pseudocode زي المحاضرة 8."
    ],
    [
     "Definition: \"What is the difference between ceil() and round()?\" (asked in LAB 6).",
     "تعريف: الفرق بين ceil و round، وده سؤال موجود في LAB 6."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Conditions",
   "ar_h": "الشروط",
   "pts": [
    [
     "Six comparisons: <code>==</code> <code>!=</code> <code>&lt;</code> <code>&lt;=</code> <code>&gt;</code> <code>&gt;=</code>. One <code>=</code> stores, two <code>==</code> compare.",
     "المقارنات ستة، والمساواة بعلامتين. العلامة الواحدة للتخزين بس."
    ],
    [
     "<code>if</code> tests, <code>elif</code> tries another condition if the previous ones were not true, <code>else</code> catches the rest. Only one branch runs ‡.",
     "الـ <code>if</code> الأول، وبعدها <code>elif</code> لو اللي فات غلط، والـ <code>else</code> للباقي. فرع واحد بس بيتنفذ ‡."
    ],
    [
     "Every block starts after a colon and is <b>indented</b>. No indentation: <code>IndentationError</code>.",
     "بعد النقطتين لازم السطر يدخل لجوه، وإلا هيطلع <code>IndentationError</code>."
    ],
    [
     "<code>and</code>: both true. <code>or</code>: at least one true. <code>not</code>: reverses. An empty block needs <code>pass</code>.",
     "الـ <code>and</code> عايزة الاتنين، والـ <code>or</code> كفاية واحد، والـ <code>not</code> بتعكس. والـ block الفاضي محتاج <code>pass</code>."
    ],
    [
     "Short hand: <code>print(\"A\") if a &gt; b else print(\"B\")</code>. With a = 2, b = 330 it prints B.",
     "المختصر في سطر واحد: لو الشرط صح ينفذ اللي على الشمال، وإلا ينفذ اللي بعد <code>else</code>."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Loops",
   "ar_h": "الـ loops",
   "pts": [
    [
     "<code>while</code>: repeats as long as the condition is true; increase i yourself or it never ends.",
     "الـ <code>while</code> بتلف طول ما الشرط صح، ومتنساش تزود <code>i</code>."
    ],
    [
     "<code>for</code>: once for each item of a list, tuple, dictionary, set or string.",
     "الـ <code>for</code> بتلف مرة لكل عنصر."
    ],
    [
     "<code>range(6)</code> is 0 to 5, <code>range(2, 6)</code> is 2 to 5, <code>range(2, 30, 3)</code> is 2, 5, ..., 29. The stop value is never included.",
     "الـ <code>range</code> عمرها ما بتوصل لرقم النهاية: الـ <code>range(6)</code> آخرها 5."
    ],
    [
     "<code>break</code> ends the loop, <code>continue</code> skips one iteration. <code>else</code> after a loop runs when it finishes, but not after <code>break</code>.",
     "الـ <code>break</code> بتنهي، والـ <code>continue</code> بتنط لفة، والـ <code>else</code> بتتنفذ في الآخر إلا لو خرجنا بـ <code>break</code>."
    ],
    [
     "Trace example: i = 1, s = 0, then while i &lt; 10: s += i, i += 3. The rounds use i = 1, 4, 7, so s = 12 and i ends at 10.",
     "مثال تتبع: بنجمع 1 و 4 و 7 فالمجموع 12، و <code>i</code> بتقف عند 10 لأن الشرط بقى غلط."
    ],
    [
     "Star shapes: outer loop = rows, inner loop = stars of the row with <code>end=\"\"</code>, then <code>print()</code>.",
     "أشكال النجوم: البرانية للصفوف والجوانية للنجوم، وبعدها <code>print()</code> عشان ننزل سطر."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Functions",
   "ar_h": "الـ functions",
   "pts": [
    [
     "A block of code which only runs when it is called. <code>def</code> defines it; the name with parentheses calls it.",
     "كود مش بيشتغل غير لما تناديه. <code>def</code> للتعريف، والاسم مع القوسين للنداء."
    ],
    [
     "Parameter = variable in the definition. Argument = value sent in the call. The number must match, or you get a <code>TypeError</code>.",
     "الـ parameter في التعريف والـ argument في النداء، ولو العدد مختلف هيطلع <code>TypeError</code>."
    ],
    [
     "<code>*kids</code> receives a tuple. <code>child1 = \"Ali\"</code> in the call: order does not matter. <code>country = \"Egypt\"</code> in the definition: default value.",
     "النجمة بتستلم tuple، واسم الـ parameter في النداء بيلغي أهمية الترتيب، والقيمة في التعريف هي الـ default."
    ],
    [
     "<code>return</code> gives a value back: with <code>return 5 * x</code>, 3 gives 15. <code>print</code> only shows it.",
     "الـ <code>return</code> بترجع القيمة للي نادى، والـ <code>print</code> بتعرضها بس."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Likely questions",
   "ar_h": "أسئلة متوقعة",
   "pts": [
    [
     "No past paper we have (five finals and the midterms) asks Python. It is lab work, Chapter 9 of the course book and an objective of this year's course, so it may still enter the new exams.",
     "مفيش ولا امتحان من اللي معانا (خمسة final والـ midterms) سأل في Python. بس هو شغل المعمل وشابتر 9 في الكتاب وهدف من أهداف كورس السنة دي، فممكن يدخل."
    ],
    [
     "Most likely form: the output of a short loop (break, continue, range), or a program from the labs: squares, star shapes, calculator, even numbers.",
     "أقرب شكل للسؤال: ناتج loop صغيرة، أو برنامج من المعمل زي المربعات والنجوم والـ calculator والأرقام الزوجية."
    ],
    [
     "The same logic is asked every year as flowchart and pseudocode: average of 3 quizzes with Passed or Failed (Exam 2025/26), N factorial and odd or even (Exam 2022/23), Tall or Short (Exam 2021/22, with C++).",
     "نفس التفكير بييجي كل سنة flowchart و pseudocode: متوسط الـ quizzes في 25/26، والـ factorial والزوجي والفردي في 22/23، والطول في 21/22."
    ]
   ]
  }
 ]
};
