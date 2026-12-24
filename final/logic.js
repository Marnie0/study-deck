// Final-exam revision for logic: every lecture, exam-focused summary in English and Egyptian Arabic per point. Merged by build.mjs.
window.FINAL = window.FINAL || {};
FINAL.logic = {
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
   "h": "Analog, digital and sampling",
   "ar_h": "الـ analog والـ digital والـ sampling",
   "pts": [
    [
     "<b>Analog</b>: continuous values (time, pressure, distance, sound, temperature). <b>Digital</b>: a sequence of discrete values. Noise affects analog more.",
     "الـ analog قيمه متصلة، والـ digital قيمه منفصلة والـ noise بتأثر عليه أقل."
    ],
    [
     "Conversion: <b>sampling → quantizing → encoding</b>. Into the computer an <b>ADC</b>, out of it a <b>DAC</b>.",
     "ترتيب التحويل: sampling وبعدين quantizing وبعدين encoding. الداخل ADC والخارج DAC."
    ],
    [
     "<b>Sampling</b>: determining the amplitude at set time intervals. <b>Rate</b>: samples per second. <b>Resolution</b>: bits per sample. Quality depends on both.",
     "فرق بين التلاتة: القياس نفسه، وعدد العينات في الثانية، وعدد الـ bits للعينة. والجودة على الـ rate والـ resolution."
    ],
    [
     "<b>File size</b> = rate × seconds × resolution. 2 min, 100 samples/s, 10 bits: 120,000 bits = 15,000 bytes; / 1024 = 14.65, <b>about 15 KB</b>.",
     "حجم الملف: اضرب التلاتة، وبعدين اقسم على 8 وعلى 1024. مثال المحاضرة بيطلع حوالي <b><bdi dir=\"ltr\">15 KB</bdi></b>."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Logic levels and pulses",
   "ar_h": "مستويات الجهد والـ pulses",
   "pts": [
    [
     "<b>Positive logic</b>: HIGH = 1, LOW = 0. <b>Negative logic</b>: LOW = 1, HIGH = 0.",
     "الـ positive: العالي 1. الـ negative: الواطي 1."
    ],
    [
     "HIGH 2 V to 3.3 V, LOW 0 V to 0.8 V, <b>0.8 V to 2 V unacceptable</b>. 0.5 V is a LOW. The two ranges never overlap.",
     "المدى الممنوع من <bdi dir=\"ltr\">0.8 V</bdi> لـ <bdi dir=\"ltr\">2 V</bdi>، و <bdi dir=\"ltr\">0.5 V</bdi> تتقري LOW."
    ],
    [
     "<b>Positive-going pulse</b>: LOW, HIGH, LOW. <b>Negative-going</b>: HIGH, LOW, HIGH. <b>Pulse width</b> is measured between the 50% points.",
     "الـ positive-going تطلع وترجع، والـ negative-going تنزل وترجع، والعرض بين نقطتي النص."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Waveforms and the clock",
   "ar_h": "الموجات والـ clock",
   "pts": [
    [
     "<b>Periodic</b>: repeats at a fixed interval T. <b>Nonperiodic</b>: does not. f = 1/T, T = 1/f. 50 Hz repeats every <b>20 ms</b>.",
     "الـ periodic بتتكرر كل T ثابتة، والتردد مقلوبها. تردد <bdi dir=\"ltr\">50 Hz</bdi> يعني كل <b><bdi dir=\"ltr\">20 ms</bdi></b>."
    ],
    [
     "<b>Duty cycle</b> = (tw / T) × 100%. T = 4 tw gives 25%; T = 5 tw gives 20%. tw = 25 µs, T = 150 µs: <b>16.67%</b> and f = <b>6.67 kHz</b>.",
     "الـ duty cycle العرض على الـ period: أربع أضعاف <bdi dir=\"ltr\">25%</bdi>، وخمس أضعاف <bdi dir=\"ltr\">20%</bdi>. والتردد من الـ period مش من العرض."
    ],
    [
     "<b>Clock</b>: periodic timing waveform, period = one bit time, carries no information. Leading = rising = positive edge; trailing = falling = negative edge.",
     "الـ clock توقيت بس من غير معلومات، والـ period بتاعها bit time. leading هي الطلوع و trailing هي النزول."
    ],
    [
     "<b>Timing diagram</b>: shows the actual time relationship of two or more waveforms.",
     "الـ timing diagram علاقة موجتين أو أكتر في الزمن."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Data transfer",
   "ar_h": "نقل البيانات",
   "pts": [
    [
     "<b>Serial</b>: one line, one bit at a time, slow, long distances, USB. <b>Parallel</b>: one line per bit, fast, short distances, LPT.",
     "الـ serial خط واحد وأبطأ وللبعيد. الـ parallel خط لكل bit وأسرع وللقريب."
    ],
    [
     "8 bits at 100 kHz: T = 10 µs, <b>serial 80 µs, parallel 10 µs</b>.",
     "على <bdi dir=\"ltr\">100 kHz</bdi>: الـ serial <b><bdi dir=\"ltr\">80 µs</bdi></b> والـ parallel <b><bdi dir=\"ltr\">10 µs</bdi></b>. الاتنين دايمًا في الاختيارات."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Programmable logic, ICs and instruments",
   "ar_h": "الـ programmable logic والـ ICs والأجهزة",
   "pts": [
    [
     "Programmable logic = <b>PLD</b> (SPLD: PAL, GAL; CPLD) or <b>FPGA</b> = field-programmable gate array. Programmed by the manufacturer or the user.",
     "الـ PLD منه SPLD و CPLD، والـ <b>FPGA</b> معناها field-programmable gate array."
    ],
    [
     "PAL: programmed once. GAL: many times. CPLD: many SPLDs. FPGA: logic blocks + programmable interconnections + I/O blocks.",
     "الـ PAL مرة واحدة، والـ GAL مرات كتير، والـ CPLD كذا SPLD، والـ FPGA أعلى كثافة."
    ],
    [
     "Gates per chip: SSI up to 10, MSI 10 to 100, LSI to 10,000, VLSI to 100,000, ULSI above.",
     "عدد الـ gates: لحد 10 ثم 100 ثم 10,000 ثم 100,000 وبعدها ULSI."
    ],
    [
     "<b>Logic analyzer</b>: multiple digital signals (16 to 136 channels). <b>Oscilloscope</b>: voltage against time for a few signals. <b>Signal generator</b>: generates digital signals. <b>DC power supply</b>: ac to regulated dc.",
     "الـ logic analyzer لإشارات كتير، والـ oscilloscope لإشارات قليلة، والـ signal generator بيولد، والـ power supply من ac لـ dc."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Duty cycle</b> with T = 4 tw, 25% (Exams 2023/24 first term, 2022/23 second term, Summer 2022/23, 2022/23 first term) and T = 5 tw, 20% (Exam 2023/24 second term).",
     "سؤال الـ duty cycle جه في 5 امتحانات: أربع أضعاف <bdi dir=\"ltr\">25%</bdi> وخمس أضعاف <bdi dir=\"ltr\">20%</bdi>."
    ],
    [
     "<b>Transfer time at 100 kHz</b>: serial 80 µs (Exams 2023/24 first term and 2022/23 second term), parallel 10 µs (Exam 2023/24 second term). Number of lines (Exam 2024/25).",
     "وقت النقل على <bdi dir=\"ltr\">100 kHz</bdi>: مرة serial ومرة parallel، واقرا الكلمة كويس. وفي 2024/25 سألوا عن عدد الخطوط."
    ],
    [
     "<b>Midterm 2022/23, Question 1</b> (forms A and B): from a drawn wave find f = 250 Hz, periodic, duty cycle 50%, then serial 8 µs and parallel 1 µs. <b>Question 2</b> has the audio file: 15 KB in form A, 27 KB in form B.",
     "الميدتيرم: السؤال الأول كله من هنا، تقرا الموجة وتطلع التردد والـ duty cycle ووقت النقل. ومعاه حجم ملف الصوت في السؤال التاني."
    ],
    [
     "<b>25 µs and 150 µs</b>, frequency and duty cycle, as a written problem (Exam 2023/24 first term, second level). <b>Audio file, 15 KB</b> (Exam 2023/24 first term).",
     "مسألتين المحاضرة جم مقالي بنفس الأرقام في امتحانات 2023/24."
    ],
    [
     "<b>True or False</b>, same sentences each year: positive logic, periodic wave, sampling, sampling rate, nonperiodic, analog against digital, parallel over long distances (False).",
     "الصح والغلط بيتكرر بنفس الجمل: الـ positive logic والـ periodic والـ sampling والمسافات."
    ],
    [
     "From the book: <b>FPGA</b> (Exams 2023/24 and 2022/23 first term), <b>logic analyzer</b> (three exams), signal generators (Exam 2022/23 second term), <b>power supply dc to ac: False</b> (Exam 2022/23, English program).",
     "من الكتاب: معنى FPGA والـ logic analyzer والـ signal generator، وجملة إن الـ power supply بيحول من dc لـ ac غلط."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Conversions",
   "ar_h": "التحويلات",
   "pts": [
    [
     "Bases: decimal 10, binary 2, octal 8, hexadecimal 16 with <b>six letters</b> A to F. n bits count up to <b>2<sup>n</sup> − 1</b>.",
     "الـ hex فيه 6 حروف من A لـ F، وأكبر رقم بـ n bits هو <bdi dir=\"ltr\">2<sup>n</sup> − 1</bdi>."
    ],
    [
     "<b>To decimal</b>: digit × weight, then add. (1001001.011)<sub>2</sub> = 73.375; (F0C)<sub>16</sub> = 3852; (756)<sub>8</sub> = 494.",
     "لعشري: كل رقم في وزنه واجمع، والأوزان بعد العلامة نص وربع وتمن."
    ],
    [
     "<b>From decimal</b>: divide for the whole part (remainders upward), multiply for the fraction (integers downward). (745.853)<sub>10</sub> = (1351.6645)<sub>8</sub>; 50.75 = 110010.11.",
     "من عشري: قسمة والبواقي من تحت لفوق، وضرب للكسر من فوق لتحت."
    ],
    [
     "<b>Octal = 3 bits, hexadecimal = 4 bits</b>, grouped from the point. (271.A)<sub>16</sub> = 0010 0111 0001.1010; (0.011010101)<sub>2</sub> = (0.325)<sub>8</sub>.",
     "الـ octal ثلاثات والـ hex أربعات، والتقسيم من عند العلامة."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Binary arithmetic and signed numbers",
   "ar_h": "الحساب والأرقام بالإشارة",
   "pts": [
    [
     "1 + 1 = 10, 1 + 1 + 1 = 11; 0 − 1 = 1 with a borrow. 10101 − 00111 = 01110 (21 − 7 = 14).",
     "تلات وحايد بـ <bdi dir=\"ltr\">11</bdi>، وصفر ناقص واحد بـ 1 مع استلاف."
    ],
    [
     "<b>Sign bit = leftmost</b>: 0 positive, 1 negative. Sign-magnitude −53 = 10110101. Range with 4 bits: −7 to +7.",
     "الإشارة أول bit على <b>الشمال</b>. مدى الـ 4 bits من <bdi dir=\"ltr\">−7</bdi> لـ <bdi dir=\"ltr\">+7</bdi>."
    ],
    [
     "<b>1's complement</b>: invert. <b>2's complement</b>: invert, then add 1. 11001010 → 00110101 → 00110110.",
     "اقلب بس، أو اقلب وزود 1: <span class=\"ltr\">11001010 → 00110101 → 00110110</span>"
    ],
    [
     "<b>A − B</b>: complement B only, add, discard the carry. Sign bit 1 means negative: complement again to read it. 29 − 36: 00011101 + 11011100 = 11111001 = −7.",
     "الطرح: complement للسالب بس، واجمع، وارمي الـ carry. ولو الناتج أوله 1 يبقى سالب: <bdi dir=\"ltr\">29 − 36 = −7</bdi>."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "BCD and BCD addition",
   "ar_h": "الـ BCD وجمعه",
   "pts": [
    [
     "<b>BCD (8421)</b>: each decimal digit alone in 4 bits. 795 = 0111 1001 0101. The codes 1010 to 1111 are not used.",
     "كل خانة لوحدها في 4 bits، والأكواد من <bdi dir=\"ltr\">1010</bdi> لـ <bdi dir=\"ltr\">1111</bdi> غلط، فاستبعدها من الاختيارات."
    ],
    [
     "Advantages: easy conversion, digital displays. Disadvantage: wasteful.",
     "مميزاته التحويل السهل والشاشات، وعيبه تضييع أكواد."
    ],
    [
     "<b>Addition</b> ‡: if a group is &gt; 9 or gives a carry, add <b>0110</b> and carry 1. 65 + 58: 1011 1101 + 0110 0110 = 0001 0010 0011 = 123.",
     "الجمع ‡: مجموعة أكبر من 9 أو طلع منها carry نزود <bdi dir=\"ltr\">0110</bdi>. مثال الامتحان <bdi dir=\"ltr\">65 + 58 = 123</bdi>."
    ],
    [
     "No correction when every group is 9 or less: 113 + 101 = 0010 0001 0100 = 214.",
     "لو كل المجموعات 9 أو أقل ومفيش carry يبقى مفيش تصحيح، زي <bdi dir=\"ltr\">113 + 101</bdi>."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Parity and other error codes",
   "ar_h": "الـ parity وأكواد الأخطاء",
   "pts": [
    [
     "<b>Even parity</b>: the total number of 1s is even. <b>Odd parity</b>: odd. The bit can be at the beginning or the end; one system uses only one kind.",
     "الـ even عدد الوحايد زوجي، والـ odd فردي، والنظام بيستخدم نوع واحد."
    ],
    [
     "Detects a <b>single bit error only</b>; two errors pass. 1101000 in an even system: three 1s, <b>error</b>.",
     "بيكتشف خطأ واحد بس. <bdi dir=\"ltr\">1101000</bdi> في نظام even فيها 3 وحايد يبقى غلط."
    ],
    [
     "<b>CRC</b> detects only. <b>Hamming</b> detects and corrects a single-bit error ‡.",
     "الـ CRC بيكتشف بس، والـ Hamming بيكتشف ويصلح bit واحد ‡."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Midterm 2022/23, Question 2</b>: convert to binary and add in 2's complement form: −46 and 25 = 11101011 (form A), −92 and 35 = 11000111 (form B).",
     "الميدتيرم: جمع رقم سالب ورقم موجب بالـ <bdi dir=\"ltr\">‎2's complement</bdi>. اكتب كل الخطوات."
    ],
    [
     "<b>BCD addition</b>, written: 65 + 58 (Exam 2022/23 first term) and 113 + 101 (Exam 2022/23 first term, English program).",
     "جمع الـ BCD جه مقالي في ورقتين 2022/23 ترم أول: مرة بتصحيح ومرة من غير."
    ],
    [
     "<b>2's complement</b> of a given number: 11001101 → 00110011 (Exam 2022/23 first term), 110001100 → 001110100 (English program), −6 in 4 bits = 1010 (Exam 2024/25).",
     "اختيارات: هات الـ <bdi dir=\"ltr\">‎2's complement</bdi>. اقلب وزود 1 وخد بالك من عدد الـ bits."
    ],
    [
     "<b>BCD</b>: how many bits for one digit (4) and the code of 37 (Exam 2024/25), the code of 795 (Exam 2023/24 second term).",
     "الـ BCD: كام bit للخانة (4)، وكود 37 وكود 795."
    ],
    [
     "<b>Parity</b>: detects 1 bit error (Exam 2023/24 second term); find the group with an even or odd parity error (Exams 2022/23 first term, both papers).",
     "الـ parity: بيكتشف خطأ واحد، ومين من المجموعات فيها خطأ. عد الوحايد."
    ],
    [
     "<b>True or False</b>, all False: the rightmost bit is the sign bit; the 1's complement of 1100 is 0101; hexadecimal has four letters; CRC corrects an error; Hamming is for two-bit errors (Exams 2022/23 first term, both papers).",
     "جمل صح وغلط كلها False: الإشارة على اليمين، والـ hex فيه 4 حروف، والـ CRC بيصلح، والـ Hamming لخطأين."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "The seven gates",
   "ar_h": "الـ gates السبعة",
   "pts": [
    [
     "<b>Logic gate:</b> electronic circuit, one or more inputs, only one output. n inputs give \\(2^n\\) rows.",
     "الـ <b>gate</b> دايرة إلكترونية بمدخل أو أكتر ومخرج واحد. و n مدخلات يعني \\(2^n\\) صف."
    ],
    [
     "<b>NOT:</b> A'. One input only. Bubble = inversion.",
     "الـ <b>NOT</b> بتقلب، وليها مدخل واحد بس، والـ bubble معناها قلب."
    ],
    [
     "<b>AND:</b> 1 only when all inputs are 1. <b>NAND:</b> 0 only when all inputs are 1.",
     "الـ <b>AND</b> بـ 1 بس لو كله 1. والـ <b>NAND</b> بـ 0 بس لو كله 1."
    ],
    [
     "<b>OR:</b> 0 only when all inputs are 0. <b>NOR:</b> 1 only when all inputs are 0.",
     "الـ <b>OR</b> بـ 0 بس لو كله 0. والـ <b>NOR</b> بـ 1 بس لو كله 0."
    ],
    [
     "<b>XOR</b> = A'B + AB': 1 when the inputs are opposite. <b>XNOR</b> = A'B' + AB: 1 when they are the same.",
     "الـ <b>XOR</b> بـ 1 لو المدخلين مختلفين. والـ <b>XNOR</b> بـ 1 لو زي بعض."
    ],
    [
     "<b>NAND detecting LOWs = negative-OR. NOR detecting all LOWs = negative-AND.</b>",
     "الـ <b>NAND لما تكشف LOW اسمها negative-OR</b>، والـ <b>NOR لما تكشف إن كله LOW اسمها negative-AND</b>."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Applications",
   "ar_h": "التطبيقات",
   "pts": [
    [
     "<b>Seat belt alarm: AND.</b> Ignition on, belt unbuckled, 30 s timer: all three.",
     "إنذار الحزام بـ <b>AND</b>: عربية شغالة وحزام مفكوك و timer بـ 30 ثانية، التلاتة مع بعض."
    ],
    [
     "<b>Intrusion detection: OR.</b> Two windows and a door, any one open.",
     "إنذار السرقة بـ <b>OR</b>: شباكين وباب، وأي واحد يكفي."
    ],
    [
     "<b>Failure of one of two identical circuits: XOR.</b> HIGH = failure.",
     "عطل واحدة من دايرتين متطابقتين بـ <b>XOR</b>: الـ HIGH يعني فيه عطل."
    ],
    [
     "<b>1's complement:</b> one inverter for each bit. 11010001 gives 00101110.",
     "الـ <b>‎1's complement</b> بـ inverter لكل bit. مثلًا <bdi dir=\"ltr\">11010001</bdi> تبقى <bdi dir=\"ltr\">00101110</bdi>."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "NAND circuits",
   "ar_h": "دواير الـ NAND",
   "pts": [
    [
     "<b>NOT:</b> (A.A)' = A'. <b>AND:</b> NAND then NAND as inverter. <b>OR:</b> (A'.B')' = A + B.",
     "الـ <b>NOT</b> بـ NAND واحدة مدخلاتها متوصلة. والـ <b>AND</b> بـ 2. والـ <b>OR</b> بـ 3."
    ],
    [
     "<b>Proof:</b> truth table with a column for each gate. For the OR circuit, A' = 1 1 0 0, B' = 1 0 1 0, X = 0 1 1 1.",
     "الإثبات بـ truth table فيه عمود لكل gate. في دايرة الـ OR المخرج يطلع <bdi dir=\"ltr\">0 1 1 1</bdi>."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Circuit, equation, truth table",
   "ar_h": "دايرة ومعادلة وجدول",
   "pts": [
    [
     "<b>Circuit to equation:</b> name the gates, write each statement, fill the table, expand from the output back.",
     "من الدايرة للمعادلة: سمي الـ gates، اكتب جملة كل واحدة، املا الجدول، وفك من المخرج لورا."
    ],
    [
     "<b>Example:</b> P = A OR B, Q = B NAND C, R = P XOR Q, X = R OR C. X = 0 only for 010, 100, 110.",
     "مثال المحاضرة: المخرج X بصفر في <bdi dir=\"ltr\">010</bdi> و <bdi dir=\"ltr\">100</bdi> و <bdi dir=\"ltr\">110</bdi> بس."
    ],
    [
     "<b>Word problem:</b> each sentence is an AND term, value 0 is a complement, \"or\" between sentences is an OR gate. Wind turbine: X = S'T + SW + T'W.",
     "المسألة الكلامية: كل جملة AND term، والقيمة 0 يعني complement، وبين الجمل OR. التوربينة: <bdi dir=\"ltr\">X = S'T + SW + T'W</bdi>."
    ],
    [
     "<b>Waveforms:</b> cut time at every edge, read the inputs, use the truth table. A = 1 1 0 0 1 0 and B = 0 1 1 0 0 1: XOR = 1 0 1 0 1 1.",
     "الموجات: قطع الوقت عند كل edge وطبق الجدول. المدخلات <bdi dir=\"ltr\">1 1 0 0 1 0</bdi> و <bdi dir=\"ltr\">0 1 1 0 0 1</bdi> تطلع في الـ XOR <bdi dir=\"ltr\">1 0 1 0 1 1</bdi>."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Intrusion alarm uses an OR gate: True</b> (Exams 2024/25, 2023/24 first term, Summer 2022/23, 2022/23 first term). The sentence with AND is False (2023/24 first term, first level).",
     "إنذار السرقة بيستخدم <b>OR: صح</b> (2024/25 و2023/24 ترم أول وصيفي 2022/23 و2022/23 ترم أول). ولو قالوا AND تبقى غلط (2023/24 ترم أول)."
    ],
    [
     "<b>Seat belt alarm with an OR gate or an XOR gate: False</b>, it is AND (Exams 2022/23 second term and English program).",
     "إنذار الحزام لو قالوا <b>OR أو XOR تبقى غلط</b>، هو AND (2022/23 ترم تاني والبرنامج الإنجليزي)."
    ],
    [
     "<b>Two identical circuits with an XNOR gate: False</b>, it is XOR (Exam 2023/24 second term).",
     "الدايرتين المتطابقتين لو قالوا <b>XNOR تبقى غلط</b>، هي XOR (2023/24 ترم تاني)."
    ],
    [
     "<b>XOR output is 0 if the inputs are opposite: False</b> (2022/23 first term and English program).",
     "مخرج الـ XOR بصفر لو المدخلين مختلفين: <b>غلط</b> (2022/23 ترم أول والبرنامج الإنجليزي)."
    ],
    [
     "<b>MCQ on when the output is LOW or HIGH:</b> AND with A, B, C (2023/24 and 2022/23 first term), AND and OR (2022/23 English program), HIGH only when all inputs are LOW = NOR (2024/25).",
     "اختياري على إمتى المخرج LOW أو HIGH: الـ AND بـ 3 مدخلات (2023/24 و2022/23 ترم أول)، والـ AND والـ OR (البرنامج الإنجليزي)، و HIGH بس لما كله LOW يبقى NOR (2024/25)."
    ],
    [
     "<b>What an inverter does:</b> all of the statements (2023/24 first term, 2022/23 English program).",
     "الـ inverter بيعمل إيه: <b>كل الاختيارات صح</b> (2023/24 ترم أول والبرنامج الإنجليزي)."
    ],
    [
     "<b>Written, 10 marks:</b> show that one NAND circuit acts as NOT and another as OR (Summer 2022/23). Draw a truth table for each.",
     "المقالي بـ 10 درجات: أثبت إن دايرة NAND بتشتغل NOT والتانية OR (صيفي 2022/23). اعمل truth table لكل واحدة."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Terms and definitions",
   "ar_h": "التعريفات",
   "pts": [
    [
     "<b>Variable:</b> a symbol for an action, a condition or data, with value 0 or 1. <b>Complement:</b> the inverse, A'. <b>Literal:</b> a variable or its complement.",
     "الـ <b>variable</b> قيمته 0 أو 1، والـ <b>complement</b> عكسه، والـ <b>literal</b> أي واحد من الاتنين."
    ],
    [
     "<b>Sum term</b> (OR of literals): 0 only if each literal is 0. A + B' + C + D' = 0 at A = 0, B = 1, C = 0, D = 1.",
     "الـ <b>sum term</b> بصفر بس لما كله أصفار: من غير شرطة 0 وبشرطة 1."
    ],
    [
     "<b>Product term</b> (AND of literals): 1 only if each literal is 1. AB'CD' = 1 at A = 1, B = 0, C = 1, D = 0.",
     "الـ <b>product term</b> بواحد بس لما كله 1: من غير شرطة 1 وبشرطة 0."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Laws and rules",
   "ar_h": "القوانين والقواعد",
   "pts": [
    [
     "Commutative: A + B = B + A, AB = BA. Associative: A + (B + C) = (A + B) + C. Distributive: A(B + C) = AB + AC.",
     "الـ commutative ترتيب، والـ associative أقواس، والـ distributive توزيع أو عامل مشترك."
    ],
    [
     "Rules 1 to 4: A + 0 = A, A + 1 = 1, A . 0 = 0, <b>A . 1 = A</b>.",
     "قواعد 0 و1: الـ OR مع 1 بواحد، والـ AND مع 0 بصفر، و<b>الـ AND مع 1 بترجع A</b>."
    ],
    [
     "Rules 5 to 9: A + A = A, A + A' = 1, A . A = A, <b>A . A' = 0</b>, (A')' = A.",
     "المتغير مع مقلوبه: الجمع واحد و<b>الضرب صفر</b>. ومع نفسه يفضل زي ما هو."
    ],
    [
     "Rule 10: A + AB = A. Rule 11: A + A'B = A + B. Rule 12: (A + B)(A + C) = A + BC.",
     "قاعدة 10 البلع، وقاعدة 11 شيل المقلوب، وقاعدة 12 المشترك يطلع بره:<span class=\"ltr\">A + AB = A</span><span class=\"ltr\">A + A'B = A + B</span><span class=\"ltr\">(A + B)(A + C) = A + BC</span>"
    ]
   ]
  },
  {
   "lec": 4,
   "h": "DeMorgan",
   "ar_h": "نظريات DeMorgan",
   "pts": [
    [
     "First: the complement of a product is the sum of the complements, (XY)' = X' + Y' (NAND = negative-OR).",
     "الأولى: مقلوب الضرب هو جمع المقلوبات<span class=\"ltr\">(XY)' = X' + Y'</span>"
    ],
    [
     "Second: the complement of a sum is the product of the complements, (X + Y)' = X'Y' (NOR = negative-AND).",
     "التانية: مقلوب الجمع هو ضرب المقلوبات<span class=\"ltr\">(X + Y)' = X'Y'</span>"
    ],
    [
     "Example: (AB' + C'D + EF)' = (A' + B)(C + D')(E' + F'). Break the outer bar first.",
     "اكسر الشرطة اللي بره الأول وغير العلامة<span class=\"ltr\">(AB' + C'D + EF)'</span><span class=\"ltr\">= (A' + B)(C + D')(E' + F')</span>"
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Simplification",
   "ar_h": "التبسيط",
   "pts": [
    [
     "Order: DeMorgan, open the brackets, remove XX' = 0 and repeats, absorb (rule 10), factor and use X + X' = 1, try rule 11. Name the rule at each step.",
     "الترتيب: DeMorgan، فك الأقواس، شيل الأصفار والمكرر، البلع، عامل مشترك، قاعدة 11. واكتب القاعدة جنب كل خطوة."
    ],
    [
     "AB + A(B + C) + B(B + C) = AB + AC + B + BC = <b>B + AC</b>: five gates become two.",
     "مثال المحاضرة الأول ناتجه <bdi dir=\"ltr\">B + AC</bdi>، من 5 بوابات لاتنين."
    ],
    [
     "[AB'(C + BD) + A'B']C = AB'C + A'B'C = B'C(A + A') = <b>B'C</b>.",
     "مثال المحاضرة التاني ناتجه <bdi dir=\"ltr\">B'C</bdi>."
    ],
    [
     "Combining: BC + BC' = B (the idea of the K-map). Consensus: BC + B'D + CD = BC + B'D.",
     "الـ combining حدين يبقوا واحد، والـ consensus فيه حد زيادة يتشال."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Simplify, 5 to 10 marks:</b> [AB'(C + BD) + A'B']C = B'C (Exam First term 2022/23); (X + Y)'(X' + Y) = X'Y' and A + AB + AB'C = A (Exams First term 2023/24).",
     "سؤال التبسيط من 5 لـ 10 درجات. مثال المحاضرة نفسه جه في الترم الأول 2022/23 وناتجه <bdi dir=\"ltr\">B'C</bdi>، وفي 2023/24 جه <bdi dir=\"ltr\">X'Y'</bdi> و<bdi dir=\"ltr\">A</bdi>."
    ],
    [
     "<b>Simplify, more papers:</b> AB + BC + B'C = AB + C (Summer 2022/23); A'B'C + A'BC + AB' = A'C + AB' (Second term 2022/23); X'Y'Z + YZ + XZ = Z (English program 2022/23).",
     "وكمان: الصيف 2022/23 ناتجه <bdi dir=\"ltr\">AB + C</bdi>، والترم التاني 2022/23 ناتجه <bdi dir=\"ltr\">A'C + AB'</bdi>، والبرنامج الإنجليزي ناتجه Z."
    ],
    [
     "<b>DeMorgan's sentence, True or False</b> (Second term 2023/24, Second term 2022/23, Summer 2022/23, First term 2022/23): product goes with sum of complements, sum goes with product of complements. The complement of A + B is A'B' (Exam 2024/25).",
     "جملة DeMorgan صح وغلط في 4 امتحانات: مقلوب الضرب جمع، ومقلوب الجمع ضرب. وفي 2024/25 سألوا عن مقلوب <bdi dir=\"ltr\">A + B</bdi> وهو <bdi dir=\"ltr\">A'B'</bdi>."
    ],
    [
     "<b>Values of a term:</b> A + B' + C + D' = 0 at 0, 1, 0, 1 (Second term 2023/24 and 2022/23); A'BC'D = 1 at 0, 1, 0, 1 (First term 2023/24).",
     "قيم الحدود: في السؤالين دول الإجابة <bdi dir=\"ltr\">A=0, B=1, C=0, D=1</bdi>."
    ],
    [
     "<b>Rules:</b> \"A . 1 = 1\" is not valid, and a variable multiplied by its complement is 0 (First term 2023/24 and 2022/23); A + AB = A (Exam 2024/25); associative law of addition (English program 2022/23).",
     "القواعد: <bdi dir=\"ltr\">A . 1 = 1</bdi> غلط، والمتغير في مقلوبه بصفر، و<bdi dir=\"ltr\">A + AB = A</bdi>، والـ associative هو نقل الأقواس."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "SOP and POS",
   "ar_h": "الـ SOP والـ POS",
   "pts": [
    [
     "<b>SOP</b> = product terms ORed: AB + BCD + AC, one AND gate per term and one OR gate. <b>POS</b> = sum terms ANDed: (A + B)(B + C + D)(A + C), one OR gate per term and one AND gate.",
     "الـ <b>SOP</b> بوابات AND وبعدهم OR. والـ <b>POS</b> بوابات OR وبعدهم AND."
    ],
    [
     "<b>Standard form:</b> every term has all the variables. Missing X: multiply by (X + X') in SOP, add XX' in POS.",
     "الشكل <b>standard</b>: كل حد فيه كل المتغيرات، والناقص يتكمل بـ <bdi dir=\"ltr\">(X + X')</bdi>."
    ],
    [
     "<b>Minterm:</b> product, 1 in its row only, 0 is written with a bar. <b>Maxterm:</b> sum, 0 in its row only, 1 is written with a bar. Row 101: AB'C and A' + B + C'.",
     "الـ <b>minterm</b> ضرب والـ 0 بشرطة. والـ <b>maxterm</b> جمع والـ 1 بشرطة. مثال الصف 101: <bdi dir=\"ltr\">AB'C</bdi> و<bdi dir=\"ltr\">A' + B + C'</bdi>."
    ],
    [
     "<b>Σ</b> = rows with 1, <b>Π</b> = rows with 0. Σ(3, 4, 6, 7) = Π(0, 1, 2, 5).",
     "السيجما صفوف الواحايد والباي صفوف الأصفار<span class=\"ltr\">Σ(3, 4, 6, 7) = Π(0, 1, 2, 5)</span>"
    ]
   ]
  },
  {
   "lec": 5,
   "h": "The Karnaugh map",
   "ar_h": "الـ K-map",
   "pts": [
    [
     "2<sup>n</sup> cells: 8 for three variables, 16 for four. Labels in Gray code: 00, 01, 11, 10.",
     "عدد الخلايا 8 لتلات متغيرات و16 لأربعة، والترتيب <bdi dir=\"ltr\">00, 01, 11, 10</bdi>."
    ],
    [
     "Adjacent = one variable changes: four sides and wrap-around edges, never the diagonal.",
     "الجيران من الأربع نواحي والحواف، <b>ومش بالورب</b>."
    ],
    [
     "Rules: every 1 circled; sizes 1, 2, 4, 8, 16; as large as possible; may wrap around; may overlap.",
     "كل 1 يتغطى، والحجم من قوى 2، وأكبر ما يمكن، والتداخل مسموح."
    ],
    [
     "Keep the variables that stay the same (1: A, 0: A'), drop those that change. Four variables: 2 cells give 3 letters, 4 cells give 2, 8 cells give 1.",
     "اكتب الثابت وشيل المتغير. في 4 متغيرات: 2 خلية = 3 حروف، و4 = حرفين، و8 = حرف واحد."
    ],
    [
     "<b>Don't care X:</b> as 1 if it enlarges a group, else 0. <b>POS:</b> group the 0s and write 0 as A, 1 as A'.",
     "الـ <b>X</b> خدها 1 لو بتكبر المجموعة. وللـ <b>POS</b> اجمع الأصفار واكتب بالعكس."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "One worked example per method",
   "ar_h": "مثال محلول لكل طريقة",
   "pts": [
    [
     "<b>4 inputs:</b> Σ(0, 2, 3, 5, 6, 7, 8, 9, 10)<pre>AB\\CD 00  01  11  10\n00    1   0   1   1\n01    0   1   1   1\n11    0   0   0   0\n10    1   1   0   1</pre>Y = A'C + A'BD + AB'C' + B'D'",
     "أربع مداخل، والأركان الأربعة مجموعة:<pre>AB\\CD 00  01  11  10\n00    1   0   1   1\n01    0   1   1   1\n11    0   0   0   0\n10    1   1   0   1</pre><span class=\"ltr\">Y = A'C + A'BD + AB'C' + B'D'</span>"
    ],
    [
     "<b>Don't care:</b> 1s at 0, 2, 3, 6, 7, 8, 9 and X at 5, 10 to 15: Y = A + C + B'D'.",
     "مع الـ X: نص الخريطة يدي A، ونص يدي C، والأركان<span class=\"ltr\">Y = A + C + B'D'</span>"
    ],
    [
     "<b>POS:</b> 0s at 0, 1, 2, 3, 6 (three variables): A(B' + C), equal to AB' + AC.",
     "الـ POS من الأصفار<span class=\"ltr\">A(B' + C) = AB' + AC</span>"
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Drawing the circuit",
   "ar_h": "رسم الدايرة",
   "pts": [
    [
     "Inputs on the left, outputs on the right, gates flow left to right. A T junction connects; crossing wires connect only with a dot.",
     "الدخل شمال والخرج يمين. شكل T متوصل، والتقاطع محتاج نقطة."
    ],
    [
     "One inverter for each variable that appears with a bar, one AND per term, one OR at the end.",
     "كل متغير عليه شرطة ليه inverter واحد، وكل حد AND، وفي الآخر OR."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>One full design in every final, 10 to 15 marks</b>: truth table, K-map, equation, logic diagram. Write all four parts.",
     "تصميم كامل في كل فاينال من 10 لـ 15 درجة: الجدول والخريطة والمعادلة والرسم. اكتب الأربعة كلهم."
    ],
    [
     "<b>Majority of three</b> (Exam 2024/25): AB + BC + AC. <b>Majority of four</b> (Summer 2022/23): ABC + ABD + ACD + BCD.",
     "أغلبية تلاتة (2024/25) وأغلبية أربعة (صيف 2022/23)<span class=\"ltr\">AB + BC + AC</span><span class=\"ltr\">ABC + ABD + ACD + BCD</span>"
    ],
    [
     "<b>Half or more of four</b> (First term 2023/24, second level; English program 2022/23): AB + AC + AD + BC + BD + CD.",
     "نص أو أكتر من أربعة، جت مرتين: حد لكل زوج<span class=\"ltr\">AB + AC + AD + BC + BD + CD</span>"
    ],
    [
     "<b>Prime number</b> (First term 2023/24, first level): A'B'C + A'BD + B'CD + BC'D.",
     "العدد الأولي (الترم الأول 2023/24)<span class=\"ltr\">A'B'C + A'BD + B'CD + BC'D</span>"
    ],
    [
     "<b>X ≥ Y, two bits each</b> (Second term 2023/24): Y1'Y0' + X1X0 + X1Y1' + X0Y1' + X1Y0'. <b>Less than 3</b> (Second term 2022/23): A'B' + A'C'.",
     "المقارنة (الترم التاني 2023/24)، وأقل من 3 (الترم التاني 2022/23)<span class=\"ltr\">Y1'Y0' + X1X0 + X1Y1' + X0Y1' + X1Y0'</span><span class=\"ltr\">A'B' + A'C'</span>"
    ],
    [
     "<b>Segment G with don't cares</b> (First term 2022/23): a + bc' + b'c + cd'.",
     "الـ segment G بالـ don't care (الترم الأول 2022/23)<span class=\"ltr\">G = a + bc' + b'c + cd'</span>"
    ],
    [
     "<b>Short questions</b> (English program 2022/23): a 3-variable map has 8 cells, not six; A'B + ABC needs two AND gates, one OR gate and an inverter.",
     "أسئلة قصيرة: خريطة 3 متغيرات 8 خلايا مش 6، و<bdi dir=\"ltr\">A'B + ABC</bdi> محتاجة 2 AND و OR و inverter واحد."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Combinational or sequential",
   "ar_h": "الـ combinational والـ sequential",
   "pts": [
    [
     "<b>Combinational:</b> logic gates only, memoryless, outputs from the <b>current inputs</b>. Half adder, full adder, comparator, MUX, DEMUX, decoder, encoder, parity generator/checker.",
     "بوابات بس، من غير memory، والخرج من المدخلات الحالية."
    ],
    [
     "<b>Sequential:</b> gates + memory element, outputs from the <b>previous output and current inputs</b>. Flip-flop, register, counter.",
     "فيها memory. أمثلة السلايد تلاتة: flip-flop و register و counter."
    ],
    [
     "Composition rules: every element combinational; every node an input or connected to exactly one output; outputs specified in terms of inputs; no cyclic paths.",
     "أربع قواعد، وأشهرهم: مفيش cyclic path."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Half-adder and full-adder",
   "ar_h": "الـ half-adder والـ full-adder",
   "pts": [
    [
     "<b>Half-adder:</b> 2 inputs, 2 outputs. \\(S=A\\oplus B\\), \\(C=AB\\).",
     "مدخلين وخرجين: XOR للـ sum و AND للـ carry."
    ],
    [
     "<b>Full-adder:</b> 3 inputs (A, B, Cin), 2 outputs. \\(S=A\\oplus B\\oplus C_{in}\\), \\(C_{out}=AB+AC_{in}+BC_{in}\\).",
     "تلات مدخلات وخرجين. الفرق إنه بيقبل input carry."
    ],
    [
     "Count the ones: odd gives S = 1; two or more give Cout = 1. <b>Example:</b> 1, 1, 1 gives S = 1, Cout = 1; 1, 0, 1 gives S = 0, Cout = 1.",
     "عد الواحدات: فردي للـ sum، واتنين فأكتر للـ carry."
    ],
    [
     "Two half-adders + one OR gate = one full-adder.",
     "اتنين half-adder ومعاهم OR يعملوا full-adder."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Parallel adder",
   "ar_h": "الـ parallel adder",
   "pts": [
    [
     "An <b>n-bit parallel adder adds two n-bit numbers</b> with n full-adders. C0 = 0, each Cout goes to the next Cin, the last carry is the MSB of the result.",
     "رقمين كل واحد n bits، وكل Cout داخل على اللي بعده."
    ],
    [
     "<b>Example, 1010 + 1011:</b> C1 = 0, C2 = 1, C3 = 0, C4 = 1, S = 0101, result <b>10101</b> (10 + 11 = 21).",
     "مثال الامتحان: الناتج <bdi dir=\"ltr\">10101</bdi> يعني 21. اكتب الـ carries كلها."
    ],
    [
     "Ripple carry: every stage waits for the previous carry (4 × 8 ns = 32 ns). Look-ahead: \\(C_g=AB\\), \\(C_p=A+B\\), \\(C_{out}=C_g+C_pC_{in}\\), much faster.",
     "الـ ripple بطيء لأنه بيستنى، والـ look-ahead بيحسب الـ carries مرة واحدة."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Subtractor and comparator",
   "ar_h": "الـ subtractor والـ comparator",
   "pts": [
    [
     "A − B = A + (−B): invert B and set the <b>initial carry to 1</b>.",
     "اقلب الـ B وحط الـ initial carry بواحد."
    ],
    [
     "Adder-subtractor: XOR on each B bit with control M, and C0 = M. <b>M = 0 adds, M = 1 subtracts.</b>",
     "الـ M بصفر جمع، وبواحد طرح."
    ],
    [
     "<b>Example, 0111 − 0011:</b> 0111 + 1100 + 1 gives S = 0100 (7 − 3 = 4).",
     "مثال: سبعة ناقص تلاتة يساوي أربعة، <bdi dir=\"ltr\">0100</bdi>"
    ],
    [
     "Equality comparator: one <b>XNOR</b> per pair of bits, all into one <b>AND</b>. Output 1 = equal. <b>Example:</b> 11 and 10 give 0.",
     "واحدة XNOR لكل زوج و AND للكل، والخرج بواحد يعني متساويين."
    ],
    [
     "Larger number: start at the MSB; the first difference decides. <b>Example:</b> 0110 &gt; 0011 because A2 = 1 and B2 = 0.",
     "ابدأ من أعلى خانة، وأول فرق هو الحكم."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "\"An n-bit parallel adder can add\": <b>two n-bit binary numbers</b> (Final 2023/2024 second term and first term, Final 2022/2023 second term, Summer 2022/2023).",
     "سؤال ثابت، بيغيروا الـ n بس: 3 أو 4 أو 6، والإجابة رقمين كل واحد n bits."
    ],
    [
     "\"Examples of combinational logic circuit\" as MCQ, or \"Adder, decoder and Mux are combinational\" as True (most finals). In the MCQ reject any choice with a flip-flop, register or counter.",
     "ارفض أي اختيار فيه flip-flop أو register أو counter."
    ],
    [
     "\"A half-adder has a carry output only\": <b>False</b>. \"Both bits 1 and carry 1, the sum is 1\": <b>True</b> (Final 2023/2024 first term second level, Final 2022/2023 first term).",
     "الأولى غلط والتانية صح، وبيتكرروا بالنص."
    ],
    [
     "\"A combinational circuit has memory elements\", \"its output depends on previous inputs\", \"a full adder is not needed in a parallel adder\": all three <b>False</b> (Final 2024/2025).",
     "التلات جمل دول من آخر امتحان وكلهم غلط."
    ],
    [
     "\"To subtract, the initial carry is\": <b>1</b> (Final 2023/2024 second term).",
     "في الطرح الـ initial carry بواحد."
    ],
    [
     "Written, 15 marks: 4-bit parallel adder with 1010 + 1011 and the intermediate carries (Final 2023/2024 first term).",
     "سؤال كبير: ارسم الأربع full-adders واعمل جدول بالـ carries."
    ],
    [
     "Written, 10 marks: a circuit that gives 1 when two 4-bit numbers are equal: four XNOR and one 4-input AND (Final 2022/2023 second term).",
     "أربعة XNOR داخلين على AND بأربع مدخلات."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Decoder",
   "ar_h": "الـ decoder",
   "pts": [
    [
     "<b>Decoder:</b> detects the presence of a specified combination of bits (code) and indicates it by a specified output level. n inputs, up to 2<sup>n</sup> outputs, one active at a time.",
     "الـ <b>decoder</b> بيكتشف code معين على المدخلات. الـ n مدخل ليهم لحد 2<sup>n</sup> مخرج، وواحد بس active."
    ],
    [
     "<b>2-to-4:</b> Q0 = A'B', Q1 = A'B, Q2 = AB', Q3 = AB. Two inverters, four AND gates.",
     "الـ <bdi dir=\"ltr\">‎2-to-4</bdi> مخارجه <bdi dir=\"ltr\">A'B'</bdi> و <bdi dir=\"ltr\">A'B</bdi> و <bdi dir=\"ltr\">AB'</bdi> و <bdi dir=\"ltr\">AB</bdi>، بـ 2 inverters و4 AND."
    ],
    [
     "<b>Detect one code:</b> AND gate, invert the 0 bits. 1001: A3A2'A1'A0. NAND gives an active-LOW output.",
     "عشان تكتشف code واحد: AND واقلب الأصفار. الـ 1001 تبقى <bdi dir=\"ltr\">A3A2'A1'A0</bdi>."
    ],
    [
     "<b>4-to-16 from five 2-to-4:</b> AB select which decoder is enabled, CD select its output. 1001 gives D9.",
     "الـ <bdi dir=\"ltr\">‎4-to-16</bdi> من 5: الـ AB بتختار الـ decoder والـ CD بتختار المخرج. مثلًا <bdi dir=\"ltr\">1001</bdi> تطلع D9."
    ],
    [
     "<b>Any function = decoder + OR.</b> Full adder: Sum = Σ(1, 2, 4, 7), Cout = Σ(3, 5, 6, 7).",
     "أي function بـ decoder و OR. الـ full adder: الـ <bdi dir=\"ltr\">Sum = Σ(1,2,4,7)</bdi> والـ <bdi dir=\"ltr\">Cout = Σ(3,5,6,7)</bdi>."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Encoder",
   "ar_h": "الـ encoder",
   "pts": [
    [
     "<b>Encoder:</b> reverse of the decoder. One active input line becomes a code. n outputs, up to 2<sup>n</sup> inputs.",
     "الـ <b>encoder</b> عكس الـ decoder: خط واحد active بيبقى code. الـ n مخرج ليهم لحد 2<sup>n</sup> مدخل."
    ],
    [
     "<b>Decimal-to-BCD:</b> 10 inputs, 4 outputs, four OR gates. A3 = 8 + 9, A2 = 4 + 5 + 6 + 7, A1 = 2 + 3 + 6 + 7, A0 = 1 + 3 + 5 + 7 + 9.",
     "الـ <b>decimal-to-BCD</b> فيه 10 مدخلات و4 مخارج و4 OR gates، وكل مخرج عليه الأرقام اللي عمودها فيه 1."
    ],
    [
     "<b>Priority encoder:</b> encodes only the highest active input.",
     "الـ <b>priority encoder</b> بيشفر أعلى مدخل active بس."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Multiplexer and demultiplexer",
   "ar_h": "الـ MUX والـ DEMUX",
   "pts": [
    [
     "<b>MUX:</b> many inputs, one output, n select lines for 2<sup>n</sup> inputs (8 inputs: 3 lines).",
     "الـ <b>MUX</b> من كتير لواحد، و n select lines لـ 2<sup>n</sup> مدخل، يعني 8 مدخلات بـ 3."
    ],
    [
     "<b>2:1:</b> Y = D0S' + D1S. <b>4:1:</b> Y = D0S1'S0' + D1S1'S0 + D2S1S0' + D3S1S0.",
     "معادلة الـ 2:1 <span class=\"ltr\">Y = D0S' + D1S</span>والـ 4:1 كل مدخل مضروب في الـ select بتاعه."
    ],
    [
     "<b>Function on a 4:1 MUX:</b> S1 = A, S0 = B, then each data input is F of its group. Example Σ(1, 2, 6, 7): D0 = C, D1 = C', D2 = 0, D3 = 1.",
     "تنفيذ function: وصل A و B على الـ select وكل مجموعة تدي مدخل. مثال <bdi dir=\"ltr\">Σ(1,2,6,7)</bdi> يدي C ثم <bdi dir=\"ltr\">C'</bdi> ثم 0 ثم 1."
    ],
    [
     "<b>DEMUX = data distributor:</b> one input, many outputs. The unselected outputs are 0.",
     "الـ <b>DEMUX = data distributor</b>: من واحد لكتير، واللي مش مختار بيبقى 0."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Parity",
   "ar_h": "الـ parity",
   "pts": [
    [
     "<b>Parity bit:</b> makes the total number of 1s even or odd. <b>EX-OR gates</b> do the check: 0 for an even number of 1s, 1 for an odd number.",
     "الـ <b>parity bit</b> بيخلي عدد الوحايد زوجي أو فردي، والـ <b>EX-OR</b> بيطلع 0 للزوجي و1 للفردي."
    ],
    [
     "<b>Example:</b> data 1011, even parity: P = 1. Four bits need three XOR gates. Two errors are not detected.",
     "مثال: <bdi dir=\"ltr\">1011</bdi> مع even parity يبقى <bdi dir=\"ltr\">P = 1</bdi>. والـ 4 bits عايزين 3 XOR، ولو 2 bits غلطوا مش هيتكشفوا."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>\"Data distributors are basically the same as\": demultiplexers</b> (Exams 2023/24 second and first term, 2022/23 second term).",
     "سؤال الـ <b>data distributors</b> إجابته demultiplexers (2023/24 ترم تاني وأول، و2022/23 ترم تاني)."
    ],
    [
     "<b>Definition of the decoder</b> as True/False or MCQ (2023/24 first term, Summer 2022/23), and \"only one output is active\": True (2024/25).",
     "تعريف الـ <b>decoder</b> صح وغلط أو اختياري (2023/24 ترم أول وصيفي 2022/23)، وإن مخرج واحد بس active: صح (2024/25)."
    ],
    [
     "<b>Gates for parity: EX-OR</b> (2024/25, 2023/24 second term).",
     "الـ gates المناسبة للـ parity هي <b>EX-OR</b> (2024/25 و2023/24 ترم تاني)."
    ],
    [
     "<b>\"A 1-to-8 MUX requires 2 selection lines\": False</b>, it needs 3 (2023/24 and 2022/23 first term). Encoder with n outputs: 2<sup>n</sup> inputs (2023/24 second term).",
     "جملة إن الـ MUX بـ 8 خطوط محتاج 2 select <b>غلط</b>، محتاج 3 (2023/24 و2022/23 ترم أول). والـ encoder بـ n مخرج ليه 2<sup>n</sup> مدخل (2023/24 ترم تاني)."
    ],
    [
     "<b>Definition of the multiplexer:</b> one input from many to the output: True (2024/25); several data inputs, one data output, and selection inputs (2022/23 English program).",
     "تعريف الـ <b>MUX</b>: بيختار مدخل من كتير: صح (2024/25). وفي الاختياري: كذا data input ومخرج واحد و selection inputs (2022/23 البرنامج الإنجليزي)."
    ],
    [
     "<b>Written, 10 marks each:</b> 4-to-16 decoder from 2-to-4 (2024/25), F with a MUX 4:1 and full adder with a decoder (2023/24 second term), MUX 2:1 (2023/24 first term), 2-to-4 decoder (Summer 2022/23).",
     "المقالي بـ 10 درجات للسؤال: <bdi dir=\"ltr\">‎4-to-16</bdi> من <bdi dir=\"ltr\">‎2-to-4</bdi> (2024/25)، و function بـ MUX والـ full adder بـ decoder (2023/24 ترم تاني)، و MUX 2:1 (2023/24 ترم أول)، و <bdi dir=\"ltr\">‎2-to-4</bdi> بالـ gates (صيفي 2022/23)."
    ],
    [
     "<b>Sheet 2</b> asks the full adder with a 3-8 decoder and the 4-to-16 decoder from five decoders. Both came in finals.",
     "الـ <b>Sheet 2</b> فيه الـ full adder بالـ decoder والـ <bdi dir=\"ltr\">‎4-to-16</bdi> من 5، والاتنين جم في الامتحانات."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Sequential circuits and latches",
   "ar_h": "الـ sequential والـ latches",
   "pts": [
    [
     "Sequential = combinational circuit + storage element. Next state = f(inputs, state). Output depends on the <b>input and the previous output</b>.",
     "الخرج من المدخلات والخرج السابق."
    ],
    [
     "Latch: temporary storage device with <b>two stable states (bistable)</b>, works by feedback. Latch = <b>level</b>, flip-flop = <b>edge</b>.",
     "الـ latch بالـ level والـ flip-flop بالـ edge."
    ],
    [
     "<b>SR latch (NOR):</b> 10 set, 01 reset, 00 memory, 11 invalid (both outputs 0). <b>3 valid states.</b>",
     "تلات حالات صالحة، والـ <bdi dir=\"ltr\">11</bdi> هي الـ invalid."
    ],
    [
     "Active-LOW latch (NAND) is the opposite: 01 set, 10 reset, 11 no change, 00 invalid.",
     "الـ NAND عكسها، الصفر هو اللي بيشغل."
    ],
    [
     "<b>D latch:</b> CLK = 1 transparent (Q = D), CLK = 0 opaque (Q holds). \\(S=CLK\\cdot D\\), \\(R=CLK\\cdot\\overline{D}\\): no invalid case.",
     "بواحد مفتوح وبصفر مقفول، ومفيش invalid."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Flip-flops",
   "ar_h": "الـ flip-flops",
   "pts": [
    [
     "<b>D:</b> two D latches; Q = D at the rising edge, otherwise it holds. Synchronous input. Triangle = edge, bubble = negative edge.",
     "بياخد D عند الـ edge بس."
    ],
    [
     "<b>SR:</b> 00 no change, 01 reset, 10 set, 11 indeterminate.",
     "زي الـ latch بس عند الـ edge."
    ],
    [
     "<b>JK:</b> 00 no change, 01 RESET, 10 SET, <b>11 toggle</b>. \\(D=J\\overline{Q}+\\overline{K}Q\\).",
     "الـ J للـ set، والـ K للـ reset، والاتنين يقلب."
    ],
    [
     "<b>T ‡:</b> 0 no change, 1 toggle. \\(Q_{n+1}=T\\oplus Q_n\\).",
     "بصفر يفضل وبواحد يقلب."
    ],
    [
     "<b>Conversions:</b> D from SR: S = D, R = D'. D from JK: J = D, K = D'. T from JK: J = K = T.",
     "الـ D محتاجة NOT واحدة، والـ T توصيل المدخلين ببعض."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Waveforms",
   "ar_h": "رسم الـ waveforms",
   "pts": [
    [
     "<b>Latch:</b> copy D while CLK = 1, flat line while CLK = 0.",
     "انسخ D والـ clock عالية، وثبّت وهي واطية."
    ],
    [
     "<b>Flip-flop:</b> vertical line at each active edge, read the inputs there, change Q only there.",
     "انزل بخط من كل edge واقرا المدخلات عنده بس."
    ],
    [
     "<b>Example (three flip-flops):</b> A B at five edges = 00, 11, 00, 01, 00. D: 0 1 0 0 0. T: 0 1 1 1 1. JK: 0 1 1 0 0.",
     "مثال الشيت والامتحان: احفظ طريقة الجدول ده."
    ],
    [
     "Write the assumptions: which edge, and the starting value of Q.",
     "اكتب افتراضك: أنهي edge، و Q بدأت بكام."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "\"An edge-triggered D flip-flop (or D-latch) changes state whenever the D input changes\": <b>False</b> (in six finals; two printed solutions wrote True for the flip-flop, against the lecture).",
     "غلط حسب المحاضرة. في حلين مطبوعين كاتبينها صح، بس المحاضرة والكتاب ضدهم."
    ],
    [
     "\"D flip-flop changes its state during the\": <b>rising edge</b>. \"D-latch changes its state during\": <b>clock level is 1</b> (Finals 2022/2023 to 2023/2024).",
     "اقرا الكلمة كويس: flip-flop يبقى edge، و latch يبقى level."
    ],
    [
     "\"The truth table for an S-R latch (or flip-flop) has how many VALID states\": <b>3</b> (four finals). \"S-R latch is memory when\": <b>S = 0, R = 0</b>.",
     "تلاتة، والـ memory لما الاتنين بصفر."
    ],
    [
     "\"J-K flip-flop is RESET when\": <b>j=0, k=1</b>. \"SET when\": <b>j=1, k=0</b> (Finals 2023/2024 first term, 2022/2023 second term and summer).",
     "الـ K للـ reset والـ J للـ set."
    ],
    [
     "Written, Final 2024/2025: the three flip-flops waveform (15 marks) and D from JK (5 marks), both word for word from Sheet 2.",
     "آخر امتحان جاب سؤالين من الشيت بالنص، يعني 20 درجة. حل الشيت كله."
    ],
    [
     "Written, second-term finals: S-R flip-flop waveform (2023/2024, 5 marks), D latch and D flip-flop outputs (2022/2023, 10 marks).",
     "رسمة waveform ثابتة في امتحان الترم التاني."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "CMOS and TTL (the exam part)",
   "ar_h": "الـ CMOS والـ TTL (الجزء بتاع الامتحان)",
   "pts": [
    [
     "<b>CMOS = Complementary metal-oxide-semiconductor.</b> <b>TTL = Transistor-transistor logic.</b>",
     "احفظ الاسمين حرفيا، الاختيارات بتلعب في كلمة واحدة."
    ],
    [
     "<b>TTL:</b> bipolar junction transistor, <b>more power, low speed</b>.",
     "الـ TTL: BJT و power أكتر وأبطأ."
    ],
    [
     "<b>CMOS:</b> field effect transistor, <b>less power, faster speed</b>. Pairs of transistors.",
     "الـ CMOS: FET و power أقل وأسرع."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Registers",
   "ar_h": "الـ registers",
   "pts": [
    [
     "Shift registers <b>consist of arrangements of flip-flops</b>; used for the <b>storage and transfer of data</b>.",
     "مجموعة flip-flops للتخزين والنقل."
    ],
    [
     "Two functions: data storage and data movement. One flip-flop = one bit.",
     "تخزين وتحريك، وكل flip-flop بـ bit."
    ],
    [
     "<b>Example:</b> 1, 0, 1, 1 into a shift-right register from 0000: 1000, 0100, 1010, <b>1101</b>.",
     "الجديد يدخل من الشمال والباقي يتزق يمين."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Counters and state machines (book)",
   "ar_h": "الـ counters والـ state machines (الكتاب)",
   "pts": [
    [
     "<b>Asynchronous:</b> no common clock; Q0' clocks FF1. <b>Synchronous:</b> common clock for all.",
     "الفرق في الـ clock: مشتركة ولا لأ."
    ],
    [
     "n flip-flops: \\(2^n\\) states. 2-bit: 00, 01, 10, 11, 00. <b>Example:</b> a 3-bit counter after 13 pulses is at 101.",
     "اقسم على عدد الحالات وخد الباقي."
    ],
    [
     "3-bit synchronous: J0 = K0 = 1, J1 = K1 = Q0, J2 = K2 = Q0 · Q1.",
     "كل خانة بتقلب لما كل اللي تحتها واحدات."
    ],
    [
     "Moore: outputs from the present state only. Mealy: present state and inputs.",
     "الـ Moore حالة بس، والـ Mealy حالة ومدخلات."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Electrical characteristics (book)",
   "ar_h": "الخصائص الكهربية (الكتاب)",
   "pts": [
    [
     "\\(V_{NH}=V_{OH(min)}-V_{IH(min)}\\), \\(V_{NL}=V_{IL(max)}-V_{OL(max)}\\). <b>Example,</b> 5 V CMOS: 0.9 V and 1.17 V; TTL: 0.4 V and 0.4 V.",
     "الـ noise margin طرح، والـ CMOS أحسن."
    ],
    [
     "\\(P_D=V_{CC}I_{CC}\\), with the average current at 50% duty. <b>Example:</b> 2 µA and 3.6 µA at 5 V give 14 µW.",
     "متوسط التيارين في الجهد."
    ],
    [
     "TTL power is constant with frequency; CMOS power increases with it.",
     "الـ TTL ثابت والـ CMOS بيزيد مع التردد."
    ],
    [
     "Speed-power product in pJ, lower is better. Fan-out = maximum number of load inputs.",
     "الـ product الأقل أحسن، والـ fan-out عدد أحمال."
    ],
    [
     "Tri-state: HIGH, LOW, high-Z. Open-collector and open-drain need a pull-up resistor.",
     "الـ high-Z يعني الخرج مفصول."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "\"TTL uses field effect transistor\": <b>False</b> (Final 2023/2024 second term and first term, Final 2022/2023 second term). \"CMOS uses bipolar junction transistor\": <b>False</b> (Summer 2022/2023).",
     "نفس الفكرة بالوشين، والاتنين غلط."
    ],
    [
     "\"TTL consumes less power than CMOS\": <b>False</b> (Final 2023/2024 second term). \"TTL consumes more power than CMOS\": <b>True</b> (Final 2022/2023 second term). \"CMOS consumes less power than TTL\": <b>True</b> (Summer 2022/2023).",
     "اقرا مين الأول ومين التاني، وركز في more و less."
    ],
    [
     "\"TTL operates at faster speed than CMOS\": <b>False</b> (Final 2023/2024 first term).",
     "الأسرع هي الـ CMOS في جدول المحاضرة."
    ],
    [
     "\"The CMOS is a\": <b>Complementary metal-oxide-semiconductor</b> (Final 2022/2023 second term, Summer). \"The TTL is a\": <b>Transistor Transistor Logic</b> (Final 2023/2024 first term).",
     "سؤال الاسم الكامل، فرق كلمة واحدة بين الاختيارات."
    ],
    [
     "\"Lowest power consumption\": <b>CMOS</b>. \"TTL logic uses which type of transistor\": <b>BJT</b> (Final 2024/2025).",
     "سؤالين في آخر امتحان من نفس الجدول."
    ],
    [
     "\"Shift registers consist of arrangements of flip-flops\": <b>True</b> (Final 2023/2024 first term). Counters, state machines and the electrical characteristics were not asked in any paper we found.",
     "الـ counters والـ state machines وأرقام الكتاب مجوش في أي امتحان لقيناه، فابدأ بالجدول."
    ]
   ]
  }
 ]
};
