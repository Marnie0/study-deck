// Final-exam revision for arch: every lecture, exam-focused summary in English and Egyptian Arabic per point. Merged by build.mjs.
window.FINAL = window.FINAL || {};
FINAL.arch = {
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
   "h": "Architecture against organization",
   "ar_h": "الـ architecture قصاد الـ organization",
   "pts": [
    [
     "<b>Architecture</b> = attributes of a system <b>visible to the programmer</b>, direct impact on the logical execution of a program.",
     "الـ architecture هي اللي المبرمج بيشوفه وبيأثر على تنفيذ البرنامج."
    ],
    [
     "Its attributes: <b>instruction set, number of bits for data representation, I/O mechanisms, addressing techniques</b>.",
     "صفاتها أربعة: التعليمات، وعدد الـ bits، وطرق الـ I/O، والـ addressing."
    ],
    [
     "<b>Organization</b> = <b>operational units and their interconnections</b> that realize the architectural specifications.",
     "الـ organization هي الوحدات وتوصيلها اللي بتنفذ المواصفات."
    ],
    [
     "Its attributes: <b>control signals, interfaces with peripherals, memory technology</b> (hidden from the programmer).",
     "صفاتها تلاتة ومخفية عن المبرمج: الـ control signals، والـ interfaces، والـ memory technology."
    ],
    [
     "<b>Example:</b> multiply instruction exists? Architecture. Multiply unit or repeated addition? Organization.",
     "مثال الضرب: وجود التعليمة architecture، وطريقة تنفيذها organization."
    ],
    [
     "<b>Family</b> (Intel x86, IBM System/370): same architecture → code compatibility; organization differs.",
     "عيلة الأجهزة: نفس الـ architecture فالكود يشتغل عليهم، والـ organization مختلفة."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Structure, function and the four functions",
   "ar_h": "الـ structure والـ function والوظايف الأربعة",
   "pts": [
    [
     "<b>Structure</b> = the way components relate to each other. <b>Function</b> = the operation of each component as part of the structure.",
     "الـ structure علاقة الأجزاء ببعض، والـ function شغل كل جزء."
    ],
    [
     "<b>Four functions:</b> data processing, data storage, data movement, control.",
     "الوظايف أربعة: معالجة، وتخزين، ونقل، وتحكم."
    ],
    [
     "<b>Short-term</b> = data being worked on at the moment. <b>Long-term</b> = files for subsequent retrieval and update.",
     "الـ short-term للشغل الحالي، والـ long-term ملفات لبعدين."
    ],
    [
     "<b>I/O</b> = device directly connected (peripheral). <b>Data communications</b> = longer distances, remote device.",
     "الـ I/O مع جهاز متوصل مباشرة، والـ data communications مع جهاز بعيد."
    ],
    [
     "<b>Four operations:</b> (a) movement, (b) storage, (c) processing from/to storage, (d) processing from storage to I/O.",
     "العمليات أربعة: نقل، وتخزين، ومعالجة ترجع للـ storage، ومعالجة طالعة للـ I/O."
    ],
    [
     "<b>Example:</b> sort a file and save it again = (c); read a file, add, show on screen = (d).",
     "مثال: ترتيب ملف وحفظه تاني يبقى (c)، وقراءة ملف وجمعه وعرضه على الشاشة يبقى (d)."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "The three levels of structure",
   "ar_h": "المستويات التلاتة للـ structure",
   "pts": [
    [
     "<b>Simplest view:</b> storage, processing, peripherals, communication lines.",
     "أبسط شكل: تخزين، ومعالجة، وأجهزة، وخطوط اتصال."
    ],
    [
     "<b>Computer:</b> CPU, main memory, I/O, system interconnection.",
     "الكمبيوتر أربع أجزاء: الـ CPU، والـ main memory، والـ I/O، والـ system interconnection."
    ],
    [
     "<b>CPU:</b> control unit, ALU, registers, CPU interconnection.",
     "الـ CPU أربع أجزاء: الـ control unit، والـ ALU، والـ registers، والـ CPU interconnection."
    ],
    [
     "<b>Control unit:</b> sequencing logic, registers and decoders, control memory.",
     "الـ control unit تلات أجزاء: الـ sequencing logic، والـ registers والـ decoders، والـ control memory."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Definition of computer architecture</b> (Midterm 2023/24, Model A) and <b>computer organization</b> (Midterm 2023/24, Model B). True/False with the two swapped (Exam 2024/25 Summer).",
     "تعريف الـ architecture جه في ميدتيرم 2023/24 نموذج A، والـ organization في نموذج B، وفي Summer 2024/25 جم صح وغلط بتعريف مبدل."
    ],
    [
     "<b>Structure against function</b>, 5 marks (Exam 2023/24, first term).",
     "الفرق بين الـ structure والـ function جه بخمس درجات في الترم الأول 2023/24."
    ],
    [
     "<b>Short-term against long-term storage</b>, 5 marks, and two True/False on the same definitions (Exam 2024/25 Summer).",
     "الفرق بين الـ short-term والـ long-term جه بخمس درجات في Summer 2024/25، ومعاه سؤالين صح وغلط."
    ],
    [
     "<b>I/O against data communications</b> (Exam 2024/25, first term).",
     "الفرق بين الـ I/O والـ data communications جه في الترم الأول 2024/25."
    ],
    [
     "<b>\"Components that provide internal storage to the CPU\"</b> = registers, MCQ (Exam 2024/25 Summer).",
     "سؤال اختياري في Summer 2024/25: التخزين الداخلي للـ CPU هو الـ registers."
    ],
    [
     "Most of these are <b>review questions</b> at the end of the chapter, so learn all seven answers.",
     "معظم الأسئلة دي هي الـ review questions اللي في آخر الشابتر، فاحفظ إجابات السبعة."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "ENIAC, IAS and the memory word",
   "ar_h": "الـ ENIAC والـ IAS وشكل الكلمة",
   "pts": [
    [
     "<b>ENIAC</b> (1943 to 1946): 18,000 vacuum tubes, 30 tons, 15,000 sq ft, 140 KW, 5,000 additions/s, 20 accumulators of 10 decimal digits, programmed by switches.",
     "الـ ENIAC: فيه 18,000 tube ووزنه 30 طن وبيستهلك 140 KW وبيجمع 5,000 مرة في الثانية، وبيتبرمج بالـ switches."
    ],
    [
     "<b>IAS</b> (von Neumann, 1952): stored program. <b>Four components:</b> main memory, ALU, control unit, I/O equipment.",
     "الـ IAS أول فكرة stored program، وأجزاؤه أربعة: الـ memory والـ ALU والـ control unit والـ I/O."
    ],
    [
     "<b>Memory:</b> 1000 words × 40 bits. Number word: bit 0 = sign. Instruction word: 2 × 20 bits, each 8-bit opcode + 12-bit address.",
     "الـ memory فيها 1000 كلمة في 40 bit. الكلمة رقم واحد أو تعليمتين، وكل تعليمة opcode تمانية و address اتناشر."
    ],
    [
     "<b>Example:</b> bits 00100001 000000111100 = STOR M(60).",
     "مثال: الـ opcode ده STOR والعنوان 60، يبقى التعليمة <code>STOR M(60)</code>."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "IAS registers and cycle",
   "ar_h": "الـ registers والـ cycle",
   "pts": [
    [
     "<b>MBR</b> = the word. <b>MAR</b> = its address. <b>IR</b> = 8-bit opcode being executed. <b>IBR</b> = right-hand instruction waiting. <b>PC</b> = address of the next instruction pair. <b>AC, MQ</b> = operands and results.",
     "الـ MBR فيه الكلمة، والـ MAR عنوانها، والـ IR الـ opcode الحالي، والـ IBR التعليمة اليمين المستنية، والـ PC عنوان الزوج الجاي، والـ AC والـ MQ للحساب."
    ],
    [
     "80-bit product: most significant 40 bits in <b>AC</b>, least significant 40 in <b>MQ</b>. Division: quotient in MQ, remainder in AC.",
     "في الضرب النص الأعلى في الـ AC والأقل في الـ MQ. وفي القسمة الناتج في الـ MQ والباقي في الـ AC."
    ],
    [
     "<b>Fetch:</b> from the IBR, or PC → MAR → memory → MBR → IBR and IR. <b>Execute:</b> interpret the opcode and do it.",
     "الـ fetch من الـ IBR لو جاهزة، أو من الـ memory عن طريق MAR و MBR. وبعدها الـ execute."
    ],
    [
     "<b>Flowchart:</b> Q1 next instruction in IBR? Q2 left instruction required? Then decode, then load / jump / conditional jump / add.",
     "الـ flowchart سؤالين: موجودة في الـ IBR؟ ومحتاجين الشمال؟ وبعدها decode وأربع فروع."
    ],
    [
     "<b>PC + 1</b> only when the <b>right</b> instruction is taken. Left taken: PC stays.",
     "الـ PC بيزيد مع التعليمة اليمين بس، ومع الشمال ثابت."
    ],
    [
     "<b>21 instructions:</b> data transfer 7, unconditional branch 2, conditional branch 2, arithmetic 8, address modify 2.",
     "التعليمات 21 في خمس أنواع: سبعة واتنين واتنين وتمانية واتنين."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Generations",
   "ar_h": "الأجيال",
   "pts": [
    [
     "<b>1st</b> vacuum tubes 1946 to 1957. <b>2nd</b> transistors 1958 to 1964. <b>3rd</b> integrated circuits, 1965 on. <b>4th</b> semiconductor memory and microprocessors.",
     "الأجيال: الأول vacuum tubes، والتاني transistors، والتالت integrated circuits، والرابع semiconductor memory و microprocessors."
    ],
    [
     "<b>Tubes against transistors:</b> large, heavy, hot against smaller, cheaper, less heat, solid state, silicon (Bell Labs 1947).",
     "الـ tubes كبيرة وتقيلة وسخنة، والـ transistors أصغر وأرخص وأقل حرارة ومن السيليكون."
    ],
    [
     "<b>Family (System/360):</b> same instruction set, same OS; increasing speed, I/O ports, memory size, cost.",
     "صفات العيلة ستة: نفس التعليمات ونفس الـ OS، وبيزيد فيها السرعة والـ ports والـ memory والسعر."
    ],
    [
     "<b>PDP-8:</b> first minicomputer, bus structure (Omnibus), $16,000.",
     "الـ PDP-8 أول minicomputer، وجاب الـ bus structure."
    ],
    [
     "<b>IC scale by gates:</b> SSI up to 10, MSI 10 to 100, LSI to 10,000, VLSI to 100,000, ULSI above. By devices the limits are 100, 3,000, 100,000 and 100,000,000.",
     "تصنيف الـ IC بالـ gates حدوده 10 و100 و10,000 و100,000. وبالـ devices حدوده 100 و3,000 و100,000 و100 مليون."
    ],
    [
     "<b>Microprocessor:</b> all CPU components on one chip; first 4004 (1971, 4 bit), 8008 (1972), 8080 (1974, general purpose). Named by the bits of its ALU.",
     "الـ microprocessor كل الـ CPU على chip واحدة، وأولهم 4004، واسمه بعدد bits الـ ALU."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Performance, CISC/RISC, embedded",
   "ar_h": "الأداء و CISC/RISC والـ embedded",
   "pts": [
    [
     "<b>Pipelining:</b> execute one instruction while fetching/decoding the next. Two stages: n + 1 slots against 2n ‡; 6 instructions: 7 against 12.",
     "الـ pipelining بينفذ تعليمة وبيجيب اللي بعدها. ست تعليمات تاخد 7 خانات بدل 12 ‡."
    ],
    [
     "<b>Balance problem:</b> memory speed lags. Fix: wider DRAM, cache, on-chip cache, faster buses and hierarchy of buses.",
     "المشكلة إن الـ memory أبطأ. الحل: DRAM أعرض، و cache، و buses أسرع."
    ],
    [
     "<b>I/O solutions:</b> caching, buffering, higher-speed buses, more elaborate bus structures, multiple processors.",
     "حلول الـ I/O خمسة: الـ caching والـ buffering، و buses أسرع وأعقد، وأكتر من processor."
    ],
    [
     "<b>CISC:</b> many, complex, variable size, hard to decode. <b>RISC:</b> few, fixed size, quick decode, many registers.",
     "الـ CISC تعليمات كتير ومعقدة وحجمها متغير، والـ RISC قليلة وثابتة و registers كتير."
    ],
    [
     "<b>Embedded system:</b> special purpose, internal microcontroller, fixed program. <b>ARM:</b> RISC, high speed, small die, low power.",
     "الـ embedded system لمهمة محددة وبرنامج ثابت، والـ ARM مبني على RISC وسريع وصغير وموفر في الطاقة."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Draw (and describe) the IAS flowchart:</b> Exam 2024/25 first term, and Exam 2023/24 first term (5 marks).",
     "رسم الـ flowchart بتاع الـ IAS جه في الترم الأول 2024/25، والترم الأول 2023/24 بخمس درجات."
    ],
    [
     "<b>Describe the IAS instruction cycle</b>, 5 marks (Exam 2024/25 Summer).",
     "وصف الـ instruction cycle جه بخمس درجات في Summer 2024/25."
    ],
    [
     "<b>IAS registers:</b> IR and AC (Midterm 2023/24, Model A), MBR and PC (Midterm 2023/24, Model B); MBR, IBR and the 40-bit word as True/False (Exam 2024/25 Summer).",
     "الـ registers: الـ IR والـ AC في ميدتيرم نموذج A، والـ MBR والـ PC في نموذج B، وفي Summer 2024/25 صح وغلط على MBR و IBR والـ 40 bit."
    ],
    [
     "<b>Vacuum tubes against transistors</b>, 5 marks (Exam 2023/24, first term), and two MCQ (Exam 2024/25 Summer).",
     "الفرق بين الـ vacuum tubes والـ transistors جه بخمس درجات في 2023/24، وسؤالين اختياري في Summer 2024/25."
    ],
    [
     "<b>Four main components of any general-purpose computer</b> (Exam 2023/24, second term).",
     "الأربع مكونات الأساسية للكمبيوتر جم في الترم التاني 2023/24."
    ],
    [
     "<b>Pipelining</b> as the way to execute multiple instructions, MCQ (Exam 2024/25 Summer).",
     "سؤال اختياري عن الـ pipelining جه في Summer 2024/25."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Fetch and execute",
   "ar_h": "الـ fetch والـ execute",
   "pts": [
    [
     "<b>Fetch:</b> PC holds the address, fetch the instruction, increment PC (unless told otherwise), load into IR, interpret and perform.",
     "الـ <b>fetch</b>: الـ PC فيه العنوان، هات التعليمة، زود الـ PC، حطها في الـ IR، فسر ونفذ."
    ],
    [
     "<b>Execute:</b> processor-memory, processor I/O, data processing, control (149, then 182 instead of 150), combination.",
     "الـ <b>execute</b>: نقل مع الـ memory، نقل مع الـ I/O، عملية على البيانات، control (149 ثم 182 بدل 150)، أو خليط."
    ],
    [
     "<b>Registers:</b> PC = address of instruction, IR = instruction being executed, AC = temporary storage; MAR and MBR for memory, I/O AR and I/O BR for I/O.",
     "الـ registers: الـ PC عنوان، الـ IR تعليمة، الـ AC تخزين مؤقت، والـ MAR والـ MBR للـ memory، والـ I/O AR والـ I/O BR للـ I/O."
    ],
    [
     "<b>Program:</b> a sequence of steps; the control unit takes a unique code for each operation and issues the control signals.",
     "البرنامج سلسلة خطوات، والـ control unit بياخد كود العملية ويطلع الـ control signals."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Program execution problem",
   "ar_h": "مسألة تنفيذ البرنامج",
   "pts": [
    [
     "First hex digit = opcode: <b>1 load, 2 store, 5 add</b>. Last three digits = address. Format: 4 + 12 bits.",
     "أول رقم هو الـ opcode: <b>1 يعني load و2 يعني store و5 يعني add</b>. والتلاتة الباقيين العنوان."
    ],
    [
     "Two boxes per instruction. Fetch box: only IR changes. Execute box: AC changes (load, add) or a memory word changes (store).",
     "كل تعليمة مربعين: الـ fetch بيغير الـ IR، والـ execute بيغير الـ AC أو مكان في الـ memory."
    ],
    [
     "PC in the boxes: <b>300, 301, 301, 302, 302, 303</b>, as in the lecture figure.",
     "الـ PC في المربعات زي الرسمة: <span class=\"ltr\">300, 301, 301, 302, 302, 303</span>"
    ],
    [
     "<b>Example:</b> 1940, 5941, 2941 with 0003 and 0002: AC = 0003, then 0005, then 941 = 0005.",
     "مثال: مع <bdi dir=\"ltr\">0003</bdi> و<bdi dir=\"ltr\">0002</bdi> الـ AC يبقى <bdi dir=\"ltr\">0003</bdi> ثم <bdi dir=\"ltr\">0005</bdi> ثم 941 فيها <bdi dir=\"ltr\">0005</bdi>."
    ],
    [
     "<b>Add in hexadecimal:</b> 000C + 0005 = 0011, not 0017. After 2FF comes 300. A store does not clear AC.",
     "الجمع <b>hexadecimal</b>: <span class=\"ltr\">‎000C + 0005 = 0011</span> وبعد <bdi dir=\"ltr\">‎2FF</bdi> بييجي 300، والـ store مش بيفضي الـ AC."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Interrupts",
   "ar_h": "الـ interrupts",
   "pts": [
    [
     "<b>Four classes:</b> program (overflow, division by zero), timer (pre-emptive multi-tasking), I/O (completion or error), hardware failure.",
     "أربع أنواع: program و timer و I/O و hardware failure، واكتب مثال كل واحد."
    ],
    [
     "<b>If pending:</b> suspend, save context, PC = start of handler, process, restore context and continue.",
     "لو فيه interrupt: وقف، احفظ الـ context، روح للـ handler، نفذ، رجع الـ context وكمل."
    ],
    [
     "<b>Multiple:</b> disable (sequential, the others pending) or priorities (nested, higher interrupts lower).",
     "لو أكتر من واحد: يا disable وبالدور، يا priorities والأعلى يقطع الأقل."
    ],
    [
     "<b>Example:</b> printer 10 to 15, communications 15 to 25, disk 25 to 35, printer 35 to 40, then the user program.",
     "مثال الوقت: printer من 10 لـ 15، communications لـ 25، disk لـ 35، printer لـ 40."
    ],
    [
     "<b>WRITE:</b> without interrupts the processor waits. With them I/O runs concurrently; if I/O is long, the program hangs up at the next WRITE.",
     "من غير interrupts الـ processor بيستنى. بيها الـ I/O شغال مع البرنامج، ولو طويل بيقف عند الـ WRITE اللي بعدها."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Interconnection and buses",
   "ar_h": "التوصيل والـ buses",
   "pts": [
    [
     "<b>Five transfers:</b> memory to processor, processor to memory, I/O to processor, processor to I/O, I/O to or from memory (DMA).",
     "خمس أنواع نقل، والخامس بين الـ I/O والـ memory بالـ <b>DMA</b> من غير الـ processor."
    ],
    [
     "<b>Bus:</b> communication pathway connecting two or more devices, shared, one device at a time. System bus = CPU + memory + I/O.",
     "الـ bus مسار مشترك، جهاز واحد في المرة. والـ system bus بيوصل الـ CPU والـ memory والـ I/O."
    ],
    [
     "<b>Data bus:</b> width = performance. <b>Address bus:</b> width = maximum memory (16 bits: 64K). <b>Control bus:</b> read/write, interrupt request, clock.",
     "عرض الـ data bus للأداء، وعرض الـ address bus لأقصى memory (16 خط يدوا ‎64K)، والـ control bus للتحكم والتوقيت."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>The program execution problem, 10 marks:</b> in 5 of the 6 papers (Exams Summer 2024/25, first term 2024/25, second term 2023/24, Midterm 2023/24 models A and B). Step 1 is given; you draw the rest.",
     "مسألة <b>تنفيذ البرنامج بـ 10 درجات</b> جت في 5 من 6 امتحانات. بيديك Step 1 وإنت ترسم الباقي."
    ],
    [
     "<b>What changes between papers:</b> the start address (300 or 705), the store location (940 or 941) and the data (0002 and 0006, 0512 and 0317, 000C and 0005).",
     "اللي بيتغير: عنوان البداية (300 أو 705)، ومكان التخزين (940 أو 941)، والأرقام. فاقرا آخر تعليمة كويس."
    ],
    [
     "<b>Explain the fetch cycle and the execute cycle</b> (Exam 2023/24 first term, 5 marks; Midterm 2023/24: fetch in model A, execute in model B).",
     "اشرح الـ <b>fetch والـ execute</b> (ترم أول 2023/24 بـ 5 درجات، والـ midterm نموذج A و B)."
    ],
    [
     "<b>True or False: PC contains the address of the next instruction</b>: True (Exam Summer 2024/25).",
     "صح ولا غلط: الـ PC فيه عنوان التعليمة الجاية، <b>صح</b> (صيفي 2024/25)."
    ],
    [
     "Interrupt classes, multiple interrupts and the bus structure are review questions of the lecture, not asked yet in the papers we have.",
     "أنواع الـ interrupts والـ multiple interrupts والـ bus structure من أسئلة المراجعة، ولسه مجوش في الامتحانات اللي معانا."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Instructions",
   "ar_h": "التعليمات",
   "pts": [
    [
     "<b>Four elements:</b> opcode, source operand reference, result operand reference, next instruction reference.",
     "أربع عناصر: الـ opcode والـ source والـ result والـ next instruction."
    ],
    [
     "<b>Four types:</b> data processing, data storage (memory), data movement (I/O), program flow control.",
     "أربع أنواع: معالجة، وتخزين، ونقل I/O، وتحكم في المسار."
    ],
    [
     "<b>Addresses:</b> 3: a = b + c; 2: a = a + b; 1: accumulator; 0: stack (push a, push b, add, pop c).",
     "عدد العناوين: 3 ثم 2 ثم 1 بالـ accumulator ثم 0 بالـ stack."
    ],
    [
     "<b>More addresses</b> = complex instructions, short program. <b>Fewer</b> = simple instructions, long program, faster fetch.",
     "عناوين أكتر: تعليمة معقدة وبرنامج قصير. أقل: تعليمة بسيطة وبرنامج أطول و fetch أسرع."
    ],
    [
     "<b>Operands:</b> addresses, numbers, characters, logical data.",
     "الـ operands: عناوين وأرقام وحروف و logical data."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Operations and shifts",
   "ar_h": "العمليات والـ shifts",
   "pts": [
    [
     "<b>Seven types:</b> data transfer, arithmetic, logical, conversion, I/O, system control, transfer of control.",
     "سبع أنواع: <span class=\"ltr\">transfer, arithmetic, logical, conversion, I/O, system control, transfer of control</span>"
    ],
    [
     "<b>Logical shift</b> fills with 0. <b>Arithmetic shift</b> keeps the sign: right = / 2, left = x 2 without overflow. <b>Rotate</b> loses nothing.",
     "الـ logical بيملا أصفار، والـ arithmetic بيحافظ على الإشارة، والـ rotate مبيضيعش حاجة."
    ],
    [
     "<b>10100110 by 3 to the right:</b> logical 00010100, arithmetic 11110100, rotate 11010100.",
     "يمين 3 على <bdi dir=\"ltr\">10100110</bdi>: <span class=\"ltr\">logical 00010100</span> <span class=\"ltr\">arithmetic 11110100</span> <span class=\"ltr\">rotate 11010100</span>"
    ],
    [
     "<b>10100110 by 3 to the left:</b> logical 00110000, arithmetic 10110000, rotate 00110101.",
     "شمال 3 على <bdi dir=\"ltr\">10100110</bdi>: <span class=\"ltr\">logical 00110000</span> <span class=\"ltr\">arithmetic 10110000</span> <span class=\"ltr\">rotate 00110101</span>"
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Addressing modes",
   "ar_h": "الـ addressing modes",
   "pts": [
    [
     "<b>Immediate:</b> operand in the instruction (ADD 5). No memory reference, fast, limited range.",
     "الـ <b>immediate</b>: الرقم جوه التعليمة، سريع ومداه محدود."
    ],
    [
     "<b>Direct, EA = A:</b> one memory reference, no calculation, limited address space.",
     "الـ <b>direct</b>: زيارة واحدة ومساحة محدودة <span class=\"ltr\">EA = A</span>"
    ],
    [
     "<b>Indirect, EA = (A):</b> large address space 2<sup>n</sup>, may be nested, multiple accesses, slower.",
     "الـ <b>indirect</b>: مساحة كبيرة وزيارتين أو أكتر فأبطأ <span class=\"ltr\">EA = (A)</span>"
    ],
    [
     "<b>Register, EA = R:</b> no memory access, very fast, few registers.",
     "الـ <b>register</b>: من غير memory وسريع جدًا بس العدد قليل <span class=\"ltr\">EA = R</span>"
    ],
    [
     "<b>Register indirect, EA = (R):</b> large address space, one fewer access than indirect.",
     "الـ <b>register indirect</b>: أقل من الـ indirect بزيارة <span class=\"ltr\">EA = (R)</span>"
    ],
    [
     "<b>Displacement, EA = A + (R):</b> relative (PC), base-register (A = displacement), indexing (A = base, arrays).",
     "الـ <b>displacement</b>: ومنه relative و base-register و indexing <span class=\"ltr\">EA = A + (R)</span>"
    ],
    [
     "<b>Stack:</b> operand on top of the stack. <b>Preindex</b> EA = (A + (R)); <b>postindex</b> EA = (A) + (R) (older slides).",
     "الـ <b>stack</b> على القمة. والـ preindex يجمع الأول، والـ postindex يقرا الـ pointer الأول."
    ],
    [
     "<b>Example:</b> A = 40, cell 40 = 70, cell 70 = 12. Immediate gives 40, direct 70, indirect 12.",
     "مثال: A بـ 40 والخانة 40 فيها 70 والخانة 70 فيها 12. الـ immediate يدي 40، والـ direct 70، والـ indirect 12."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Addressing modes are in all 6 papers.</b> Always draw the diagram, write EA, one example, then advantages and disadvantages.",
     "الـ addressing modes في <b>كل الـ 6 امتحانات</b>. ارسم، واكتب الـ EA، ومثال، ثم المميزات والعيوب."
    ],
    [
     "<b>Draw and describe:</b> direct and indirect (Exam 2024/25 first term); direct and register indirect (Exam 2023/24 second term); immediate, indirect and register, 10 marks (Exam 2023/24 first term).",
     "ارسم واشرح: direct و indirect (2024/25 ترم أول)، و direct و register indirect (2023/24 ترم تاني)، و immediate و indirect و register (2023/24 ترم أول)."
    ],
    [
     "<b>Advantages and disadvantages</b> of immediate, direct and indirect, 10 marks (Exam Summer 2024/25).",
     "المميزات والعيوب للـ immediate والـ direct والـ indirect بـ 10 درجات (صيفي 2024/25)."
    ],
    [
     "<b>Describe briefly</b> (Midterm 2023/24): direct and register indirect (model A), immediate and indirect (model B).",
     "اشرح باختصار في الـ midterm 2023/24: نموذج A فيه direct و register indirect، ونموذج B فيه immediate و indirect."
    ],
    [
     "<b>MCQ and True/False on the number of memory references</b> (Exam Summer 2024/25): none = immediate (and register); single = direct; register indirect is not \"no memory reference\".",
     "اختياري وصح وغلط على <b>عدد زيارات الـ memory</b> (صيفي 2024/25): ولا زيارة يبقى immediate (وكمان register)، وواحدة يبقى direct."
    ],
    [
     "Displacement, stack, shifts and the number of addresses are review questions, not asked yet in the papers we have.",
     "الـ displacement والـ stack والـ shifts وعدد العناوين من أسئلة المراجعة، ولسه مجوش في الامتحانات اللي معانا."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Characteristics",
   "ar_h": "الخصايص",
   "pts": [
    [
     "<b>Eight:</b> location, capacity, unit of transfer, access method, performance, physical type, physical characteristics, organization.",
     "التمانية: المكان، السعة، وحدة النقل، طريقة الوصول، الأداء، النوع المادي، الخصايص الفيزيائية، التنظيم."
    ],
    [
     "<b>Location:</b> CPU (registers, L1), internal (main), external (secondary). <b>Transfer:</b> internal a word, external a block.",
     "المكان: CPU أو internal أو external. والنقل: word جوه و block بره."
    ],
    [
     "<b>Capacity:</b> address of A bits gives 2<sup>A</sup> units. Example: 24 bits give 16 M; 64 K units need 16 bits.",
     "السعة: 2 أس طول العنوان. مثلا 24 bit يدوا <bdi dir=\"ltr\">16 M</bdi>، و <bdi dir=\"ltr\">64 K</bdi> محتاجين 16 bit."
    ],
    [
     "<b>Access:</b> sequential (tape) and direct (disk) depend on location; random (RAM) and associative (cache) are independent of it.",
     "الوصول: الـ tape والـ disk الوقت فيهم حسب المكان، والـ RAM والـ cache الوقت فيهم ثابت."
    ],
    [
     "<b>Performance:</b> access time, cycle time = access + recovery (60 + 40 = 100 ns), transfer rate in bits/second.",
     "الأداء: access time، و cycle time يعني الوصول زائد الاسترجاع، و transfer rate بالـ bits في الثانية."
    ],
    [
     "<b>Physical type:</b> semiconductor (RAM), magnetic (disk, tape), optical (CD, DVD). <b>Volatile</b> loses data without power; <b>non-volatile</b> does not.",
     "النوع: semiconductor و magnetic و optical. والـ volatile بتضيع مع الكهربا والـ non-volatile لأ."
    ],
    [
     "<b>Hierarchy:</b> registers, L1, L2, L3, main memory, disk cache, disk, optical, tape. Only SRAM = very fast but very expensive.",
     "الهرم: registers وبعدها تلات مستويات cache وبعدها main memory وبعدها disk cache وبعدها disk وبعدها optical وبعدها tape."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "DRAM and SRAM",
   "ar_h": "الـ DRAM والـ SRAM",
   "pts": [
    [
     "<b>DRAM:</b> charge in capacitors, leaks, needs refresh circuits, simpler, smaller, cheaper, slower, main memory, analogue.",
     "الـ DRAM: شحنة في capacitor بتسرب ومحتاجة refresh، أبسط وأصغر وأرخص وأبطأ، للـ main memory، و analogue."
    ],
    [
     "<b>SRAM:</b> on/off switches (flip-flops), no leak, no refresh, more complex, larger, more expensive, faster, cache, digital.",
     "الـ SRAM: عبارة عن flip-flops من غير تسريب ولا refresh، أعقد وأكبر وأغلى وأسرع، للـ cache، و digital."
    ],
    [
     "<b>Both are volatile.</b>",
     "الاتنين volatile، متنساش تكتبها في الآخر."
    ],
    [
     "<b>DRAM write:</b> voltage on the bit line, then signal the address line. <b>Read:</b> select the address line, charge goes to the sense amplifier, compare with a reference, restore the charge.",
     "كتابة الـ DRAM: جهد على الـ bit line وبعدها الـ address line. القراية: الشحنة تروح للـ sense amplifier وتتقارن وبعدها نرجعها."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "ROM types",
   "ar_h": "أنواع الـ ROM",
   "pts": [
    [
     "<b>ROM</b> uses: microprogramming, library subroutines, systems programs (BIOS). All types are nonvolatile.",
     "استخدامات الـ ROM: الـ microprogramming والـ library subroutines والـ BIOS. وكل الأنواع nonvolatile."
    ],
    [
     "<b>ROM:</b> masks, no erase. <b>PROM:</b> electrically once, no erase. Both read-only.",
     "الـ ROM بالـ masks والـ PROM بالكهربا مرة واحدة، والاتنين مبيتمسحوش."
    ],
    [
     "<b>Read-mostly:</b> EPROM (UV, whole chip), EEPROM (electrically, byte), flash (electrically, block).",
     "الـ read-mostly تلاتة: الـ EPROM بالـ UV كله، والـ EEPROM بالكهربا byte، والـ flash بالكهربا block."
    ],
    [
     "<b>EEPROM:</b> writes at any time without erasing prior contents, much slower to write than to read, more expensive than EPROM.",
     "الـ EEPROM بيتكتب من غير مسح القديم، وكتابته أبطأ بكتير من قرايته، وأغلى من الـ EPROM."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Main memory, errors, faster DRAM",
   "ar_h": "الـ main memory والأخطاء والـ DRAM الأسرع",
   "pts": [
    [
     "<b>Banks:</b> K banks service k requests at once, rate × K. Consecutive words in different banks speed up a block transfer.",
     "الـ banks: لو عددهم K السرعة تتضرب في K، والـ words المتتالية في banks مختلفة بتسرع نقل الـ block."
    ],
    [
     "<b>Hard failure:</b> permanent defect (environment, manufacturing; older slides: wear). <b>Soft error:</b> random, nondestructive (power supply).",
     "الـ hard عطل دايم، والـ soft تغيير عشوائي من غير تلف وسببه مشاكل الكهربا."
    ],
    [
     "<b>DRAM is asynchronous</b>, the processor waits. <b>SDRAM:</b> external clock, burst mode, multiple banks (older slides: mode register).",
     "الـ DRAM العادية بتخلي الـ processor يستنى. الـ SDRAM ليها clock و burst mode وأكتر من bank."
    ],
    [
     "<b>DDR:</b> twice per clock (rising and falling edge), theoretically twice as fast. 100 MHz × 64 bits: SDRAM 6400, DDR 12800 Mbit/s. Then DDR2, DDR3.",
     "الـ DDR مرتين في الـ clock فنظريا الضعف، وبعدها DDR2 و DDR3. مثلا <bdi dir=\"ltr\">6400</bdi> تبقى <bdi dir=\"ltr\">12800</bdi>."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>DRAM against SRAM</b>: Exam Summer 2024/25 (5 marks), Exam 2024/25 first term, Exam 2023/24 first term (5 marks). Also a True/False on whether static RAM needs refresh circuits (no).",
     "الفرق بين الـ DRAM والـ SRAM جه في تلات امتحانات final. وجه كمان صح وغلط عن الـ refresh في الـ static RAM والإجابة إنها مش محتاجاه."
    ],
    [
     "<b>ROM types</b>: ROM, PROM, EPROM (Exam 2023/24 second term); the same plus flash (Exam 2023/24 first term, 5 marks).",
     "الفرق بين أنواع الـ ROM جه مرتين، مرة لحد الـ EPROM ومرة ومعاهم الـ flash."
    ],
    [
     "<b>MCQ:</b> the nature of RAM is volatile (Exam Summer 2024/25).",
     "سؤال اختياري عن طبيعة الـ RAM، والإجابة volatile."
    ],
    [
     "<b>Likely next:</b> the other review questions of the chapter, since papers are built from them: access methods, performance parameters, analog against digital, SDRAM, DDR.",
     "المتوقع بعد كده باقي أسئلة المراجعة في آخر الشابتر، لأن الامتحانات بتتاخد منها: طرق الوصول، ومقاييس الأداء، والـ SDRAM والـ DDR."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Cache basics",
   "ar_h": "أساسيات الـ cache",
   "pts": [
    [
     "<b>Cache:</b> small, fast memory between main memory and the CPU. CPU to cache: words (fast). Cache to main memory: blocks (slow).",
     "الـ cache ذاكرة صغيرة سريعة في النص. مع الـ CPU بتنقل words، ومع الـ main memory بتنقل blocks."
    ],
    [
     "<b>Down the hierarchy:</b> cost per bit falls, capacity rises, access time rises, frequency of access falls.",
     "وانت نازل في الهرم: التكلفة تقل، والسعة تزيد، والوقت يزيد، ومرات الوصول تقل."
    ],
    [
     "<b>Read:</b> receive RA; in cache? Yes: fetch and deliver. No: access main memory, allocate a line, then load the block and deliver the word in parallel.",
     "القراية: استلم العنوان، موجود؟ لو أيوه سلم. لو لأ هات الـ block وخصص line، وبعدها حمل وسلم مع بعض."
    ],
    [
     "<b>Design elements:</b> addressing, size, mapping and replacement, write policy (older slides: block size, number of caches).",
     "عناصر التصميم: addressing والحجم والـ mapping مع الـ replacement والـ write policy."
    ],
    [
     "<b>Logical cache:</b> virtual addresses, before the MMU, faster, flushed on each context switch. <b>Physical:</b> after the MMU.",
     "الـ logical قبل الـ MMU وأسرع وبتتفضى مع كل context switch، والـ physical بعد الـ MMU."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Mapping",
   "ar_h": "الـ mapping",
   "pts": [
    [
     "<b>Direct:</b> i = j mod m, one line only. 19 mod 8 = line 3. Fields 8 + 14 + 2. Simple and cheap; two blocks of one line cause many misses.",
     "الـ direct: مكان واحد لكل block، والباقي على عدد الـ lines. بسيط ورخيص بس ممكن misses كتير."
    ],
    [
     "<b>Associative:</b> any line. Fields 22 + 2. All tags are compared, so searching is expensive.",
     "الـ associative: أي line، والعنوان tag و word، والتدوير غالي."
    ],
    [
     "<b>Set-associative:</b> i = j mod n, any line of one set, m = n × k. 19 mod 4 = set 3 (slots 6, 7). Fields 9 + 13 + 2. A compromise.",
     "الـ set-associative: set محددة وأي line جواها، وهو حل وسط بين الاتنين."
    ],
    [
     "<b>Tag size:</b> direct s − r, associative s, set-associative s − d. Always: address = s + w, block = 2<sup>w</sup>, blocks in main memory = 2<sup>s</sup>.",
     "حجم الـ tag: نطرح الـ line أو الـ set من s، وفي الـ associative هو s كلها."
    ],
    [
     "<b>Address 16339C:</b> direct tag 16, line 0CE7. Associative tag 058CE7. 2-way tag 02C, set 0CE7. Word 0.",
     "العنوان <bdi dir=\"ltr\">‎16339C</bdi>: في الـ direct الـ tag <bdi dir=\"ltr\">16</bdi>، وفي الـ associative <bdi dir=\"ltr\">‎058CE7</bdi>، وفي الـ ‎2-way <bdi dir=\"ltr\">‎02C</bdi>."
    ],
    [
     "<b>Sizes from scratch</b> (1 MB, 16 KB cache, 16-byte block): address 20, word 4, 1024 lines. Direct 6 + 10 + 4, 2-way 7 + 9 + 4, associative 16 + 4.",
     "حساب من الصفر: العنوان 20 والـ word بـ 4 و 1024 line. في الـ direct الـ tag بـ 6، وفي الـ ‎2-way بـ 7، وفي الـ associative بـ 16."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Replacement and write policy",
   "ar_h": "الاستبدال والكتابة",
   "pts": [
    [
     "<b>Direct:</b> no choice. <b>Others (in hardware):</b> FIFO (in the cache longest), LRU (not used for longest), fewest hits, random.",
     "الـ direct مفيهوش اختيار. والباقي: FIFO أو LRU أو أقل hits أو random."
    ],
    [
     "<b>Example, one 2-way set, blocks 3, 7, 3, 11, 3:</b> LRU removes 7, 2 hits. FIFO removes 3, 1 hit.",
     "مثال: الـ LRU بيشيل 7 ويطلع 2 hits، والـ FIFO بيشيل 3 ويطلع hit واحد."
    ],
    [
     "<b>Write through:</b> cache and main memory together; lots of traffic; slows down writes; I/O may address main memory directly.",
     "الـ write through بتكتب في الاتنين، زحمة وكتابة أبطأ."
    ],
    [
     "<b>Write back:</b> cache only, update bit; written at replacement if the bit is set; other caches get out of sync; I/O through the cache.",
     "الـ write back بتكتب في الـ cache وتعلم update bit، والكتابة في الـ main memory وقت الاستبدال."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>One cache mapping question in every final.</b> Direct mapping in detail (Exam 2023/24, second term). Associative mapping, draw and describe (Exam 2024/25, first term).",
     "فيه سؤال mapping في كل final. الـ direct بالتفصيل جه في الترم التاني <bdi dir=\"ltr\">2023/24</bdi>، والـ associative بالرسم جه في الترم الأول <bdi dir=\"ltr\">2024/25</bdi>."
    ],
    [
     "<b>The three mappings compared</b>, 10 marks (Exam 2023/24, first term). <b>Pros and cons of direct and associative</b>, 5 marks (Exam Summer 2024/25).",
     "مقارنة التلات أنواع جت بـ 10 درجات. ومميزات وعيوب الـ direct والـ associative جت بـ 5 درجات."
    ],
    [
     "<b>MCQ:</b> to reduce the memory access time we use cache (Exam Summer 2024/25).",
     "سؤال اختياري: عشان نقلل وقت الوصول بنستخدم cache."
    ],
    [
     "<b>For a \"describe in detail\" answer write:</b> the idea, the rule, the address fields with sizes, the organization drawing, one worked address, the summary formulas, pros and cons.",
     "لو السؤال describe in detail اكتب: الفكرة، والقاعدة، وأجزاء العنوان، ورسمة التنظيم، ومثال عنوان، والقوانين، والمميزات والعيوب."
    ],
    [
     "<b>Not asked alone yet:</b> set-associative mapping, the read flowchart, replacement algorithms and write policy. They are review questions of the chapter, so prepare them.",
     "لسه مجوش لوحدهم: الـ set-associative، والـ flowchart، والـ replacement، والـ write policy. بس كلهم أسئلة مراجعة في الشابتر فذاكرهم."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Magnetic disk",
   "ar_h": "الـ magnetic disk",
   "pts": [
    [
     "<b>Substrate</b>: nonmagnetic platter with a magnetized coating (iron oxide). Was aluminium, now <b>glass and ceramic</b>: uniform surface (reliability), fewer defects (fewer errors), stiffer, resists shock/damage.",
     "الـ <b>substrate</b> قرص مش مغناطيسي عليه طبقة iron oxide. مميزات الـ glass and ceramic: سطح متساوي، وعيوب أقل، وأصلب، وبيستحمل الصدمات."
    ],
    [
     "<b>Head</b> is stationary, <b>platter</b> rotates. Write: current makes a magnetic field. Modern read: separate head whose <b>resistance</b> depends on the field (MR sensor, older slides).",
     "الـ <b>head</b> ثابت والـ <b>platter</b> بيلف. الكتابة بمجال من التيار، والقراية الحديثة بمقاومة بتتغير (الـ MR sensor في السلايدز القديمة)."
    ],
    [
     "<b>Track</b> = ring, <b>sector</b> = part of a track (minimum block), <b>cylinder</b> = aligned tracks of all platters.",
     "الـ <b>track</b> حلقة، والـ <b>sector</b> حتة منها وأصغر block، والـ <b>cylinder</b> كل الـ tracks المتحاذية."
    ],
    [
     "<b>CAV</b>: one speed, easy addressing, outer space wasted, lower density. <b>CLV</b>: slower at the outer edge, track capacity and rotational delay increase outward, complex circuitry. <b>Zones</b>: fixed bits per track in each zone.",
     "الـ <b>CAV</b> سرعة واحدة وسهل بس بيضيّع مساحة بره. الـ <b>CLV</b> بيبطأ بره، والسعة والـ rotational delay بيزيدوا، ودوائره أعقد. والـ <b>zones</b> كل منطقة فيها عدد bits ثابت لكل track."
    ],
    [
     "<b>ST506</b>: 30 sectors a track, 600 bytes a sector, 512 of data.",
     "فورمات <b>ST506</b>: الـ track فيه 30 sector، والـ sector بـ 600 byte منهم 512 بيانات."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Access time",
   "ar_h": "الـ access time",
   "pts": [
    [
     "<b>Seek</b>: head to the track. <b>Rotational</b>: wait for the start of the sector. <b>Transfer</b>: data passes under the head.",
     "الـ <b>seek</b> تحريك الـ head، والـ <b>rotational</b> انتظار الـ sector، والـ <b>transfer</b> مرور البيانات."
    ],
    [
     "<b>Latency</b> = seek + rotational. <b>Access</b> = latency + transfer. Example: 9 + 4 + 0.5: latency 13 ms, access 13.5 ms.",
     "الـ <b>latency</b> بتجمع أول اتنين، والـ <b>access</b> بيزود التالت. مثال:<br><span class=\"ltr\">9 + 4 = 13 ms</span><span class=\"ltr\">13 + 0.5 = 13.5 ms</span>"
    ]
   ]
  },
  {
   "lec": 7,
   "h": "RAID levels",
   "ar_h": "مستويات الـ RAID",
   "pts": [
    [
     "<b>RAID</b>: Redundant Arrays of Independent Disks; many physical disks, one logical drive, data distributed.",
     "الـ <b>RAID</b> كذا قرص حقيقي والـ O/S شايفهم واحد، والبيانات متوزعة."
    ],
    [
     "<b>0</b>: striping, N disks, fast, no redundancy. <b>1</b>: mirroring, 2N, read either, write both, expensive.",
     "الـ <b>0</b> توزيع بس من غير أمان. الـ <b>1</b> نسختين، تقرا من أي واحدة وتكتب في الاتنين، وغالي."
    ],
    [
     "<b>2</b>: Hamming code, N + m, not used. <b>3</b>: bit-interleaved, one parity disk, very high transfer rate. Both are parallel access.",
     "الـ <b>2</b> بـ Hamming ومش مستخدم. الـ <b>3</b> بقرص parity واحد وسرعة نقل عالية. الاتنين parallel access."
    ],
    [
     "<b>4</b>: block parity on one disk (bottleneck). <b>5</b>: parity spread on all disks. <b>6</b>: two parities, N + 2, three failures to lose data, write penalty. All are independent access.",
     "الـ <b>4</b> الـ parity على قرص واحد (زحمة). الـ <b>5</b> متوزع. الـ <b>6</b> اتنين parity، ولازم تلات أقراص يقعوا، وكتابته أبطأ. التلاتة independent access."
    ],
    [
     "<b>Parity example</b>: 1010 ⊕ 0110 ⊕ 1100 ⊕ 0011 = 0011. A lost disk = XOR of all the others. After a write: X4' = X4 ⊕ X1 ⊕ X1'.",
     "مثال الـ <b>parity</b>:<br><span class=\"ltr\">1010 ⊕ 0110 ⊕ 1100 ⊕ 0011 = 0011</span>القرص اللي وقع هو XOR لكل الباقيين. وبعد الكتابة:<br><span class=\"ltr\">X4' = X4 ⊕ X1 ⊕ X1'</span>"
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Optical disks and tape",
   "ar_h": "الـ optical disks والـ tape",
   "pts": [
    [
     "<b>CD-ROM</b>: 650 Mbytes, pits, reflecting laser, CLV. <b>R</b> = write once, <b>RW</b> = rewrite. <b>DVD</b>: up to 17 Gbytes double-sided. <b>Blu-ray</b>: 405 nm laser, 25 Gbytes a layer.",
     "الـ <b>CD-ROM</b> حوالي 650 ميجا و pits و laser و CLV. الـ <b>R</b> مرة واحدة والـ <b>RW</b> كذا مرة. الـ <b>DVD</b> لحد 17 جيجا، والـ <b>Blu-ray</b> 25 جيجا للطبقة."
    ],
    [
     "<b>Magnetic tape</b>: serial access, slow, very cheap, backup and archive.",
     "الـ <b>magnetic tape</b> بالترتيب، وبطيء، ورخيص جدًا، وللـ backup والـ archive."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Three RAID levels</b>, 10 marks each time (Final 2023/2024, first term and second term). Prepare 0, 1 and 5 with their figures.",
     "اشرح <b>3 مستويات RAID</b>، بـ 10 درجات في فاينال <bdi dir=\"ltr\">2023/2024</bdi> الترم الأول والتاني. جهّز 0 و 1 و 5 برسمهم."
    ],
    [
     "<b>CAV against CLV</b> (Final 2023/2024 first term, 10 marks; Summer 2024/2025, 5 marks).",
     "الفرق بين الـ <b>CAV والـ CLV</b>: فاينال <bdi dir=\"ltr\">2023/2024</bdi> ترم أول بـ 10 درجات، وصيف <bdi dir=\"ltr\">2024/2025</bdi> بـ 5."
    ],
    [
     "<b>Access time</b> = seek + rotational + transfer (MCQ, Summer 2024/2025).",
     "مكونات الـ <b>access time</b> جت MCQ في صيف <bdi dir=\"ltr\">2024/2025</bdi>."
    ],
    [
     "The other review questions of the lecture have not been asked yet in the papers we have: substrate benefits, striped data, parallel against independent access, CD against DVD, tape.",
     "باقي أسئلة المراجعة لسه ماجتش في الامتحانات اللي عندنا: مميزات الـ substrate، والـ striped data، والـ parallel والـ independent، والـ CD والـ DVD، والشريط."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "I/O modules and devices",
   "ar_h": "الـ I/O modules والأجهزة",
   "pts": [
    [
     "<b>Why not connect directly</b>: various operating methods, different amounts of data, slower than memory/CPU, different formats and word lengths.",
     "ليه مش مباشر؟ طرق تشغيل مختلفة، وكميات مختلفة، وأبطأ، والـ format والـ word length مختلفين."
    ],
    [
     "<b>I/O module functions</b>: control and timing, processor communication, device communication, data buffering, error detection.",
     "وظايف الـ <b>I/O module</b> خمسة: تحكم وتوقيت، والـ processor، والجهاز، والـ buffering، والأخطاء."
    ],
    [
     "<b>Control and timing</b>: check status, status returned, request if ready, module gets data, module sends data to CPU.",
     "خطوات الـ <b>control and timing</b>: يسأل، ويرد، ويطلب لو جاهز، ويجيب، ويبعت."
    ],
    [
     "<b>Devices</b>: human readable (screen), machine readable (monitoring and control), communication (modem, NIC).",
     "الأجهزة تلات أنواع: للإنسان، وللمعدات، وللأجهزة البعيدة."
    ],
    [
     "<b>Device structure</b>: data, control signals, status signals, control logic, transducer, buffer.",
     "تركيب الجهاز ست حاجات: data و control و status، والـ control logic والـ transducer والـ buffer."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "The three techniques",
   "ar_h": "التلات طرق",
   "pts": [
    [
     "<b>Programmed</b>: CPU sends the command, repeats the status check until ready, moves the word. Wastes CPU time, no interrupts.",
     "الـ <b>programmed</b>: الـ CPU يبعت الأمر ويفضل يسأل لحد ما يجهز وينقل الكلمة. وقت ضايع ومفيش interrupts."
    ],
    [
     "<b>Interrupt-driven</b>: CPU does other work; the module interrupts when ready; CPU saves context and moves the word. Checked at the end of each instruction cycle; higher priority can interrupt lower.",
     "الـ <b>interrupt-driven</b>: الـ CPU يشتغل، والـ module يقاطعه لما يجهز، فيحفظ الـ context وينقل. الفحص في آخر كل instruction cycle، والـ priority الأعلى تقاطع الأقل."
    ],
    [
     "<b>DMA</b>: CPU gives read/write, device address, starting memory address, amount. The controller moves the block and interrupts once.",
     "الـ <b>DMA</b>: الـ CPU يديه نوع العملية والجهاز وعنوان البداية والكمية، وهو ينقل الـ block ويقاطع مرة واحدة."
    ],
    [
     "<b>Example, 8 words</b>: programmed 8 commands, 0 interrupts; interrupt-driven 8 and 8; DMA 1 and 1.",
     "مثال على 8 كلمات: الـ programmed 8 أوامر من غير interrupts، والـ interrupt-driven 8 و 8، والـ DMA واحد وواحد."
    ],
    [
     "<b>I/O commands (older slides)</b>: control, test, read, write.",
     "أوامر الـ I/O من <b>السلايدز القديمة</b>: control و test و read و write."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "DMA configurations",
   "ar_h": "أشكال الـ DMA",
   "pts": [
    [
     "<b>Detached, single bus</b>: bus twice, CPU suspended twice. <b>Integrated, single bus</b>: once. <b>Separate I/O bus</b>: once.",
     "الـ <b>detached</b> مرتين، والـ <b>integrated</b> مرة، والـ <b>separate I/O bus</b> مرة."
    ],
    [
     "<b>Example, 100 words</b>: 200 bus uses when detached, 100 with the other two.",
     "مثال 100 كلمة: الـ detached بيستخدم الـ bus 200 مرة، والتانيين 100."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Every final has one question from this lecture. <b>Draw and describe interrupt-driven input of a block</b> (Final 2024/2025 first term, 10 marks). Learn flowchart (b) by heart.",
     "كل فاينال فيه سؤال من المحاضرة دي. منها <b>ارسم واشرح الـ interrupt-driven</b> (فاينال <bdi dir=\"ltr\">2024/2025</bdi> ترم أول، 10 درجات). احفظ الـ flowchart (b)."
    ],
    [
     "<b>List the three techniques and describe programmed I/O</b> (Final 2023/2024 second term, 10 marks). <b>Describe all three</b> (Final 2023/2024 first term, 10 marks).",
     "اذكر <b>التلات طرق واشرح الـ programmed</b> (فاينال <bdi dir=\"ltr\">2023/2024</bdi> ترم تاني، 10 درجات)، و<b>اشرح التلاتة</b> (نفس السنة ترم أول، 10 درجات)."
    ],
    [
     "<b>Why not connect peripherals directly to the system bus?</b> (Summer 2024/2025, 5 marks).",
     "سؤال <b>ليه مش بنوصّل الأجهزة مباشرة</b> جه في صيف <bdi dir=\"ltr\">2024/2025</bdi> بـ 5 درجات."
    ],
    [
     "DMA configurations, functions of the I/O module and the device structure are review questions not asked yet in the papers we have.",
     "أشكال الـ DMA ووظايف الـ I/O module وتركيب الجهاز من أسئلة المراجعة، ولسه ماجوش في الامتحانات اللي عندنا."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "ALU and integers",
   "ar_h": "الـ ALU والأعداد الصحيحة",
   "pts": [
    [
     "<b>ALU:</b> does the calculations; everything else is there to service it. Handles integers, may handle floating point (real) numbers.",
     "الـ <b>ALU</b> بيعمل الحسابات وكل حاجة تانية بتخدمه. بيتعامل مع integers، وممكن floating point."
    ],
    [
     "<b>In:</b> control unit, registers. <b>Out:</b> registers, flags.",
     "المداخل: الـ control unit والـ registers. المخارج: الـ registers والـ flags."
    ],
    [
     "Only 0 and 1: no minus sign, no period. 41 = 00101001.",
     "معانا 0 و 1 بس، مفيش علامة سالب ولا نقطة. مثال: <bdi dir=\"ltr\">41 = 00101001</bdi>."
    ],
    [
     "<b>Sign-magnitude:</b> left most bit is the sign (0 positive, 1 negative). +18 = 00010010, -18 = 10010010.",
     "الـ <b>sign-magnitude</b>: أول bit شمال للإشارة. <span class=\"ltr\">+18 = 00010010</span><span class=\"ltr\">-18 = 10010010</span>"
    ],
    [
     "<b>Its two problems:</b> consider both sign and magnitude in arithmetic; two representations of zero.",
     "ليه <b>مشكلتين</b>: لازم نراعي الإشارة والقيمة في الحساب، وفيه شكلين للصفر."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Addition and subtraction",
   "ar_h": "الجمع والطرح",
   "pts": [
    [
     "Normal binary addition; monitor the sign bit for overflow.",
     "جمع binary عادي، ونراقب الـ sign bit عشان الـ overflow."
    ],
    [
     "<b>a - b = a + (-b):</b> twos complement of the subtrahend, added to the minuend. Only addition and complement circuits are needed.",
     "في الطرح: <span class=\"ltr\">a - b = a + (-b)</span>يعني complement للمطروح وجمع، فمحتاجين دايرتين بس."
    ],
    [
     "Example: 7 - 2: 0010 becomes 1110, then 0111 + 1110 = (1)0101 = 5.",
     "مثال <bdi dir=\"ltr\">7 - 2</bdi>: الـ 0010 تبقى 1110، وبعدين <span class=\"ltr\">0111 + 1110 = (1)0101</span>يعني 5."
    ],
    [
     "<b>Hardware:</b> B register, complementer, SW (add or subtract), adder, A register (also takes the result), OF (overflow bit).",
     "الهاردوير: B register و complementer و SW (بيختار) و adder و A register (وبيرجعله الناتج) و OF."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Unsigned binary multiplication",
   "ar_h": "الضرب: Unsigned binary multiplication",
   "pts": [
    [
     "<b>By hand:</b> multiplier bit 1 = copy the multiplicand at its place, 0 = zeros, then add. The result is double length (2n bits).",
     "بالإيد: لو الـ bit بـ 1 انسخ الـ multiplicand في خانته، ولو صفر اكتب أصفار، وبعدين اجمع. الناتج طوله <bdi dir=\"ltr\">‎2n</bdi>."
    ],
    [
     "<b>Block diagram:</b> M over the n-Bit Adder; C, A, Q in a row under it; Shift and Add Control Logic reads Q<sub>0</sub>, sends Add and Shift Right.",
     "الـ block diagram: الـ M فوق الـ adder، وتحته C و A و Q في صف، والـ control logic بيقرا Q<sub>0</sub> وبيبعت Add و Shift Right."
    ],
    [
     "<b>Flowchart:</b> C, A &#8592; 0, M, Q, Count &#8592; n. Q<sub>0</sub> = 1? Yes: C, A &#8592; A + M. Always: shift right C, A, Q; Count - 1. Count = 0? No: repeat. Yes: END.",
     "الـ flowchart: قيم البداية، وبعدين نسأل على Q<sub>0</sub>: لو 1 نجمع. وفي كل الأحوال shift وننقص الـ Count، ونكرر لحد ما يبقى صفر."
    ],
    [
     "<b>Shift:</b> 0 to C, C to A, A to Q. An Add changes only C and A.",
     "الـ shift: صفر يدخل C، والـ C يدخل A، والـ A يدخل Q. والـ Add بيغير C و A بس."
    ],
    [
     "<b>Short example, 11 × 13</b> (M = 1011, Q = 1101), A Q after each cycle: 0101 1110, 0010 1111, 0110 1111, 1000 1111 = 143.",
     "مثال سريع 11 في 13، قيمة A و Q بعد كل cycle: <span class=\"ltr\">0101 1110</span><span class=\"ltr\">0010 1111</span><span class=\"ltr\">0110 1111</span><span class=\"ltr\">1000 1111 = 143</span>"
    ],
    [
     "<b>Rows</b> = 1 + n shifts + one add per 1 in the multiplier. Write both numbers with the same n (above 15 use 5 bits).",
     "عدد السطور: سطر بداية، و n shifts، و Add لكل 1 في الـ multiplier. والرقمين بنفس عدد الـ bits (أكبر من 15 يبقى 5 bits)."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Real numbers",
   "ar_h": "الأرقام اللي فيها كسور",
   "pts": [
    [
     "1001.1010 = 8 + 1 + 0.5 + 0.125 = 9.625 (the slide prints 2<sup>4</sup> by mistake; it is 2<sup>3</sup> ‡).",
     "مثال السلايد: <span class=\"ltr\">1001.1010 = 9.625</span>والسلايد كاتب <bdi dir=\"ltr\">2<sup>4</sup></bdi> غلط، الصح <bdi dir=\"ltr\">2<sup>3</sup></bdi> ‡."
    ],
    [
     "<b>Fixed point: very limited. Moving point: how do you show where it is?</b>",
     "النقطة الثابتة <b>محدودة جدًا</b>، والمتحركة <b>لازم نبين مكانها إزاي</b>."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Unsigned binary multiplication is in all four finals.</b> 10 marks where the paper prints the marks.",
     "الـ <b>unsigned binary multiplication جه في الأربع امتحانات فاينال كلهم</b>، وبـ 10 درجات في الورق اللي مكتوب عليه الدرجة."
    ],
    [
     "<b>9 by 9 = 0101 0001 = 81</b> (Exam Summer 2024/25 with block diagram and flowchart; Exam 2023/24 second term with the flowchart).",
     "مسألة 9 في 9: <span class=\"ltr\">0101 0001 = 81</span>(صيفي 2024/25 بالـ block diagram والـ flowchart، و2023/24 ترم تاني بالـ flowchart)."
    ],
    [
     "<b>13 by 13 = 1010 1001 = 169</b> (Exam 2024/25 first term): block diagram, flowchart and execution, with two carries.",
     "مسألة 13 في 13: <span class=\"ltr\">1010 1001 = 169</span>(ترم أول 2024/25) وفيها carry مرتين."
    ],
    [
     "<b>9 by 11 = 0110 0011 = 99</b> using the hardware implementation (Exam 2023/24 first term).",
     "مسألة 9 في 11: <span class=\"ltr\">0110 0011 = 99</span>بالـ hardware implementation (ترم أول 2023/24)."
    ],
    [
     "<b>11 by 13</b> is the review question on slide 13, the same style as the finals.",
     "مسألة <b>11 في 13</b> هي الـ review question في السلايد 13، ونفس شكل الفاينال."
    ],
    [
     "<b>MCQ:</b> computer arithmetic primarily deals with binary numbers (Exam Summer 2024/25).",
     "اختياري: الـ computer arithmetic بيتعامل أساسًا مع <b>binary numbers</b> (صيفي 2024/25)."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Labs 1 and 2",
   "ar_h": "اللاب 1 و 2",
   "pts": [
    [
     "<b>Program</b> &gt; <b>instruction</b> &gt; <b>micro-operation</b>. Instruction = op-code + operand address.",
     "البرنامج جواه instructions، وكل instruction جواها micro-operations. والـ instruction فيها op-code و operand address."
    ],
    [
     "<b>16-bit IR:</b> bits 14-12 not 111 = memory reference (bit 15: 0 direct, 1 indirect). 111 with bit 15 = 0: register; with 1: I/O.",
     "الـ IR بـ 16 bits: لو مش 111 يبقى memory (وأول bit direct أو indirect). ولو 111: صفر register و 1 يبقى I/O."
    ],
    [
     "<b>Cycle:</b> fetch, decode, execute, store results.",
     "الدورة: fetch وبعدين decode وبعدين execute وبعدين store."
    ],
    [
     "<b>SISD</b> one processor; <b>SIMD</b> same instruction, many data; <b>MISD</b> many instructions, one dataset; <b>MIMD</b> many and many.",
     "الـ SISD processor واحد، والـ SIMD نفس الأمر على بيانات كتير، والـ MISD أوامر كتير على نفس البيانات، والـ MIMD كتير وكتير."
    ],
    [
     "<b>Shared:</b> global memory, easy to program, one failure affects all, hard to extend. <b>Distributed:</b> local memories, slightly difficult to program, safer, easy to extend.",
     "الـ shared: memory واحدة وبرمجة أسهل بس العطل بيوقف الكل. الـ distributed: كل واحد بالـ memory بتاعته، أأمن وأسهل في التوسع."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Lab 3",
   "ar_h": "اللاب 3",
   "pts": [
    [
     "<b>Signed magnitude:</b> check the range &plusmn;(2<sup>m-1</sup> - 1), convert, add the sign bit. m = 8: +66 = 01000010, -122 = 11111010, -201 out of range.",
     "الـ signed magnitude: اتأكد من المدى، حول، وحط الإشارة. <span class=\"ltr\">+66 = 01000010</span><span class=\"ltr\">-122 = 11111010</span>والـ <bdi dir=\"ltr\">-201</bdi> برا المدى."
    ],
    [
     "<b>Rules:</b> X.X' = 0, X + X' = 1, X + 1 = 1, X + X = X. Example: A(A + B) = A + AB = A(1 + B) = A.",
     "القواعد المهمة: <span class=\"ltr\">X.X' = 0 , X + X' = 1 , X + 1 = 1</span>مثال: <span class=\"ltr\">A(A + B) = A</span>"
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Lab 4: Emu8086",
   "ar_h": "اللاب 4: الـ Emu8086",
   "pts": [
    [
     "<b>General:</b> AX, BX, CX, DX, SI, DI, SP, BP. <b>Special:</b> IP, Flags. <b>Segment:</b> CS, DS, ES, SS.",
     "أنواع الـ registers: <span class=\"ltr\">General: AX BX CX DX SI DI SP BP</span><span class=\"ltr\">Special: IP, Flags</span><span class=\"ltr\">Segment: CS DS ES SS</span>"
    ],
    [
     "MOV, ADD, SUB, XCHG, AND, OR, XOR: the result is in the first operand (XCHG changes both).",
     "الناتج دايمًا في الـ operand الأول، والـ XCHG بيغير الاتنين."
    ],
    [
     "(5 + 3 - 2) in CX: MOV AX,5; ADD AX,3; SUB AX,2; MOV CX,AX gives 6.",
     "مثال <bdi dir=\"ltr\">5 + 3 - 2</bdi>: <pre>MOV AX,5\nADD AX,3\nSUB AX,2\nMOV CX,AX</pre>الناتج 6."
    ],
    [
     "MUL BX: result in DX:AX. DIV BX: quotient AX, remainder DX; write MOV DX,0 first. ‡",
     "الضرب ناتجه في DX:AX. والقسمة الناتج في AX والباقي في DX، وصفر الـ DX الأول. ‡"
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Labs 5 and 7",
   "ar_h": "اللاب 5 و 7",
   "pts": [
    [
     "<b>Half adder:</b> S = A &oplus; B, C = AB.",
     "الـ half adder: <span class=\"ltr\">S = A &oplus; B , C = AB</span>"
    ],
    [
     "<b>Full adder:</b> Sum = 1 for an odd number of ones; Carry out = B.Cin + A.B + A.Cin.",
     "الـ full adder: الـ Sum بـ 1 لو عدد الوحايد فردي، و <span class=\"ltr\">Cout = B.Cin + A.B + A.Cin</span>"
    ],
    [
     "<b>Seven-segment:</b> nibble ABCD in, seven circuits, outputs a to g. Example: 7 = a, b, c.",
     "الـ seven-segment: 4 bits داخلين و 7 دواير و 7 مخارج. مثال: رقم 7 هو a و b و c."
    ],
    [
     "<b>Segment e</b> = B'D' + AB + AC + CD'.",
     "الـ segment e: <span class=\"ltr\">e = B'D' + AB + AC + CD'</span>"
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Likely questions",
   "ar_h": "أسئلة متوقعة",
   "pts": [
    [
     "No written final or midterm in the folders asks the labs directly, and no practical exam was found. The points below come from the lab assignments.",
     "مفيش ولا فاينال أو ميدتيرم مكتوب بيسأل في اللابات مباشرة، ومفيش امتحان عملي في الملفات. الأسئلة دي من الـ assignments بتاعة اللابات."
    ],
    [
     "Write a short Emu8086 program: add, subtract, exchange, multiply, divide, and read the registers after it.",
     "اكتب برنامج صغير على الـ Emu8086: جمع وطرح وتبديل وضرب وقسمة، وقول قيمة الـ registers بعده."
    ],
    [
     "Represent numbers in signed magnitude for a given m, and say which are out of range.",
     "مثل أرقام بالـ signed magnitude حسب قيمة m، وقول مين برا المدى."
    ],
    [
     "Simplify an expression, draw it with gates, or extract it from a drawing.",
     "بسط معادلة، أو ارسمها بالـ gates، أو استخرجها من رسمة."
    ],
    [
     "Half adder and full adder: truth table, equations and circuit.",
     "الـ half adder والـ full adder: الجدول والمعادلات والرسمة."
    ],
    [
     "One row or one segment of the seven-segment table.",
     "صف واحد أو segment واحد من جدول الـ seven-segment."
    ],
    [
     "Shared against distributed memory MIMD.",
     "الفرق بين الـ shared والـ distributed memory."
    ]
   ]
  }
 ]
};
