// Midterm scope and exam-focused summary for arch: English and Egyptian Arabic per point. Merged by build.mjs.
window.MIDTERM = window.MIDTERM || {};
MIDTERM.arch = {
 "lecs": [
  1,
  2,
  3,
  4
 ],
 "scope": "Lectures 1 to 4",
 "scope_ar": "من المحاضرة 1 لـ 4",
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
  }
 ]
};
