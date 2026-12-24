// Midterm scope and exam-focused summary for logic: English and Egyptian Arabic per point. Merged by build.mjs.
window.MIDTERM = window.MIDTERM || {};
MIDTERM.logic = {
 "lecs": [
  1,
  2
 ],
 "scope": "Lectures 1 to 2",
 "scope_ar": "من المحاضرة 1 لـ 2",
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
  }
 ]
};
