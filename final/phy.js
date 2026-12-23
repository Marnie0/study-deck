// Final-exam revision for phy: every lecture, exam-focused summary in English and Egyptian Arabic per point. Merged by build.mjs.
window.FINAL = window.FINAL || {};
FINAL.phy = {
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
   "h": "Electric charge",
   "ar_h": "الشحنة الكهربية",
   "pts": [
    [
     "<b>Two kinds</b> (named by Franklin): negative (electrons) and positive (protons). <b>Same sign repel, opposite signs attract.</b>",
     "نوعين بس: المتشابه بيتنافر والمختلف بيتجاذب."
    ],
    [
     "<b>Conserved</b> in an isolated system: rubbing <b>transfers electrons</b>, it does not create charge. Glass and silk: glass +, silk −. Rubber and fur: rubber −, fur +.",
     "محفوظة: الدعك بينقل إلكترونات. الزجاج موجب مع الحرير، والمطاط سالب مع الفرو."
    ],
    [
     "<b>Quantized</b> (Millikan, 1909): \\(q=\\pm Ne\\), N an integer, \\(e=1.6\\times10^{-19}\\ \\mathrm C\\). Number of electrons: \\(n=Q/e\\).",
     "مكممة: عدد صحيح من شحنة الإلكترون. عدد الإلكترونات بالقسمة."
    ],
    [
     "<b>Units:</b> \\(Q=It\\), so 1 C = 1 A·s, and a kiloampere·hour is a unit of charge. 2 A for 2 s: 4 C, or \\(2.5\\times10^{19}\\) electrons.",
     "الكولوم أمبير في ثانية، وأي تيار في زمن يبقى شحنة."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Coulomb's law",
   "ar_h": "قانون كولوم",
   "pts": [
    [
     "\\[F_e=k_e\\frac{|q_1||q_2|}{r^2}\\] \\[k_e=\\frac{1}{4\\pi\\varepsilon_0}=8.99\\times10^9\\ \\mathrm{N\\cdot m^2/C^2}\\]",
     "القانون ده أهم سطر في المحاضرة، والشحنات فيه بالمقدار من غير إشارة: \\[F_e=k_e\\frac{|q_1||q_2|}{r^2}\\]"
    ],
    [
     "<b>Statement:</b> proportional to the <b>product</b> of the charges, inversely proportional to the <b>square</b> of the separation, directed along the <b>line joining them</b>.",
     "طردي مع حاصل الضرب (مش المجموع)، وعكسي مع مربع المسافة، وعلى الخط الواصل."
    ],
    [
     "<b>Example:</b> hydrogen atom, \\(r=5.3\\times10^{-11}\\ \\mathrm m\\): \\(F_e=8.2\\times10^{-8}\\ \\mathrm N\\).",
     "مثال الهيدروجين بيطلع \\(8.2\\times10^{-8}\\ \\mathrm N\\)."
    ],
    [
     "<b>Equal charges:</b> \\(q=r\\sqrt{F/k_e}\\). 0.1 N at 0.5 m gives \\(1.7\\times10^{-6}\\ \\mathrm C\\).",
     "لو الشحنتين متساويتين والمطلوب قيمتهم: المسافة في جذر القوة على الثابت."
    ],
    [
     "<b>Ratios:</b> r tripled, F/9; r halved, 4F; both charges doubled, 4F.",
     "أسئلة النسب: ربّع تغير المسافة واقلبه، واضرب في تغير الشحنات."
    ],
    [
     "<b>Pair of forces:</b> \\(\\vec F_{21}=-\\vec F_{12}\\), equal sizes always. \\(q_1q_2>0\\) repulsion, \\(q_1q_2\\lt0\\) attraction.",
     "القوتين دايما متساويتين وعكس بعض، والضرب السالب معناه تجاذب."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Resultant force on one charge",
   "ar_h": "محصلة القوى على شحنة",
   "pts": [
    [
     "\\(\\vec F_1=\\vec F_{21}+\\vec F_{31}+\\vec F_{41}\\), a <b>vector</b> sum. Steps: sizes with \\(|q|\\), draw arrows (away from like, toward unlike), split, add x and y separately.",
     "احسب المقادير، ارسم الأسهم، حلل، واجمع كل محور لوحده."
    ],
    [
     "<b>Right triangle (Example 1.2):</b> 5, −2, 5 µC and a = 0.1 m: 9 N left and 11 N at 45°, so \\(\\vec F_3=(-1.1\\hat i+7.9\\hat j)\\ \\mathrm N\\).",
     "مثال 1.2 بيطلع \\((-1.1\\hat i+7.9\\hat j)\\ \\mathrm N\\)، والمسافة على الوتر \\(\\sqrt2\\,a\\)."
    ],
    [
     "<b>Forces on the axes:</b> on 5 nC from 6 nC (0.3 m) and −3 nC (0.1 m): \\((-2.99\\times10^{-6}\\hat i-1.35\\times10^{-5}\\hat j)\\ \\mathrm N\\).",
     "لو كل قوة على محور مفيش تحليل، إشارات بس."
    ],
    [
     "<b>Equilateral triangle</b>, side 0.5 m, on 2 µC: \\((0.036\\hat i-0.436\\hat j)\\ \\mathrm N\\). x takes cos 60°, <b>y takes sin 60°</b> ‡ (the solved sheet uses cos by mistake).",
     "المثلث المتساوي: x بتاخد cos و y بتاخد sin. ‡ حل الشيت غلطان في y."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Zero net force",
   "ar_h": "المكان اللي القوة فيه صفر",
   "pts": [
    [
     "<b>Equal charges:</b> midway between them, for any third charge.",
     "شحنتين متساويتين: في النص بالظبط، مهما كانت التالتة."
    ],
    [
     "<b>Same sign, unequal:</b> between them, nearer the smaller. Set the two forces equal, cancel \\(k_e\\) and \\(q_3\\), take the root. 6 µC at 0 and 15 µC at 2 m: x = 0.775 m.",
     "نفس الإشارة ومش متساويتين: أقرب للأصغر. ساوي القوتين وخد الجذر، ومثال 1.3 بيطلع \\(0.775\\ \\mathrm m\\)."
    ],
    [
     "<b>Beads 3q and q:</b> x = 0.634 d from 3q, stable if the third bead is positive.",
     "مسألة الخرز: 0.634 من المسافة، ومستقرة لو التالتة موجبة."
    ],
    [
     "<b>Identical spheres joined by a wire:</b> each takes half of the total charge (with signs). 12 and −18 nC become −3 nC each: attraction turns into repulsion.",
     "كورتين متماثلتين وسلك: اجمع بالإشارات واقسم على 2."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "The force is <b>inversely</b> proportional to the <b>square of the distance</b> (Exams January 2025/26, January 2023/24, January 2022/23) and <b>directly</b> to the <b>product</b> of the charges (Exam January 2024/25).",
     "سؤال الاختيار الثابت: عكسي مع مربع المسافة، وطردي مع حاصل الضرب. اقرا الكلمة كويس directly ولا inversely."
    ],
    [
     "True or false: \"proportional to the <b>sum</b> of the charges\" is <b>False</b> (Exams January 2025/26 and January 2022/23). The full statement with the product and the square is <b>True</b> (Exam August 2022/23).",
     "صح وغلط: لو كاتب sum تبقى غلط، ولو product مع square تبقى صح."
    ],
    [
     "Zero net force between two identical charges: <b>midway</b> (Exam August 2022/23 as a choice, Exam January 2023/24 as true or false).",
     "شحنتين متماثلتين: المكان في النص، وجت مرتين."
    ],
    [
     "A <b>vector force</b> problem with three charges: the −3 nC charge of the axes figure (Exam January 2024/25), the equilateral triangle (Exam August 2022/23), the right triangle of Example 1.2 (Exam January 2022/23).",
     "مسألة 3 شحنات جت في 3 امتحانات من 5، وكلها رسومات من المحاضرة والشيت. حلها بإيدك."
    ],
    [
     "The bank also has the short number questions: 1/9 for a tripled distance, 0.2 N, 1.7 µC, 42 µC, and the hydrogen atom.",
     "مسائل البنك القصيرة مهمة برضه، لأن الامتحان بياخد منه تقريبا بالنص."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "The field, the force and the unit",
   "ar_h": "المجال والقوة والوحدة",
   "pts": [
    [
     "\\(\\vec E=\\vec F_e/q_0\\): the electric force on a <b>positive test charge</b> divided by the test charge. Unit <b>N/C</b> = J/(C·m).",
     "المجال هو القوة على شحنة اختبار موجبة مقسومة عليها، ووحدته \\(\\mathrm{N/C}\\)."
    ],
    [
     "The test charge is a small positive detector with <b>no fixed value</b>. The field belongs to the <b>source</b> and exists without it.",
     "شحنة الاختبار كاشف صغير مالوش قيمة محددة، والمجال خاصية للمصدر."
    ],
    [
     "\\(\\vec F=q\\vec E\\): along \\(\\vec E\\) for +q, opposite for −q. Example: \\(4\\ \\mu\\mathrm C\\) in \\(5\\times10^4\\ \\mathrm{N/C}\\) gives <b>0.2 N</b>.",
     "القوة مع المجال للموجبة وعكسه للسالبة. مثال 2.1 بيطلع \\(0.2\\ \\mathrm N\\)."
    ],
    [
     "Point charge: \\(E=k_e|q|/r^2\\), <b>outward from +, inward to −</b>. Example: \\(2\\times10^{-9}\\ \\mathrm C\\) at 10 cm gives <b>1800 N/C</b>.",
     "الشحنة النقطية: خارج من الموجب وداخل على السالب. حوّل السنتي لمتر وربّع."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Several charges: superposition",
   "ar_h": "أكتر من شحنة: الـ superposition",
   "pts": [
    [
     "Find each size without the sign, draw each arrow (away from +, toward −), split into x and y, add, then \\(E=\\sqrt{E_x^2+E_y^2}\\).",
     "احسب كل مقدار من غير إشارة، ارسم الأسهم، حلل، اجمع، وبعدين فيثاغورس."
    ],
    [
     "<b>Example 2.2:</b> 7 µC at the origin, −5 µC at x = 0.30 m, point (0, 0.4): \\((1.1\\,\\hat i+2.5\\,\\hat j)\\times10^5\\), size \\(2.7\\times10^5\\ \\mathrm{N/C}\\) at 66°.",
     "مثال 2.2: المحصلة \\(2.7\\times10^5\\ \\mathrm{N/C}\\) بزاوية \\(66^\\circ\\) فوق x الموجب."
    ],
    [
     "<b>On one line:</b> give each field a + or − and add. Sheet 2 Q9: −5.75 + 11.2 + 18.7 = <b>24.2 N/C</b>.",
     "لو كله على خط واحد: إشارات وجمع بس، زي مسألة 9 في الشيت وناتجها 24.2."
    ],
    [
     "<b>Zero field:</b> same signs, between the charges; opposite signs, outside on the side of the smaller ‡. −2.50 and 6.00 µC, 1 m apart: <b>1.82 m</b> beyond the −2.50 µC.",
     "المجال صفر: نفس الإشارة بينهم، ومختلفين بره ناحية الأصغر ‡."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "The dipole (full proof)",
   "ar_h": "الـ dipole (الإثبات كامل)",
   "pts": [
    [
     "Dipole: \\(+q\\) and \\(-q\\) a distance \\(2a\\) apart. On the perpendicular axis \\(E_1=E_2=k_eq/(y^2+a^2)\\).",
     "الـ dipole شحنتين متساويتين ومختلفتين، والنقطة على بعد متساوي منهم."
    ],
    [
     "\\(E_y=0\\), \\(E_x=2E_1\\cos\\theta\\), \\(\\cos\\theta=a/(y^2+a^2)^{1/2}\\).",
     "مركبات y بتتلغي ومركبات x بتتجمع، والـ \\(\\cos\\) من المثلث."
    ],
    [
     "\\[E=k_e\\frac{2qa}{(y^2+a^2)^{3/2}}\\] and for \\(y\\gg a\\): \\[E=k_e\\frac{2qa}{y^3}\\] Direction: from the +q side to the −q side.",
     "القانون الكامل وبعده التقريب: المجال بيقل مع <b>مكعب</b> المسافة، واتجاهه من ناحية الموجبة للسالبة."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Electric field lines",
   "ar_h": "خطوط المجال",
   "pts": [
    [
     "Introduced by <b>Faraday</b>. \\(\\vec E\\) is <b>tangent</b> to the line, in the direction of the arrow.",
     "أول واحد استخدمها Faraday، والمجال مماس للخط في اتجاه السهم."
    ],
    [
     "Lines per unit area (perpendicular surface) are proportional to the size of E: <b>close = strong, far apart = weak</b>.",
     "كثافة الخطوط بتقول قوة المجال: قريبة يعني قوي وبعيدة يعني ضعيف."
    ],
    [
     "Lines leave + and end on −. The number of lines is proportional to the charge: 6 lines into \\(q_1\\), 18 out of \\(q_2\\), so \\(q_1/q_2=-1/3\\).",
     "الخطوط من الموجب للسالب وعددها على قد الشحنة، والنسبة في مسألة 7 تلت بالسالب."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Motion in a uniform field",
   "ar_h": "الحركة في مجال منتظم",
   "pts": [
    [
     "\\(ma=qE\\), so \\(a=qE/m\\), constant in a uniform field. +q along E, −q opposite.",
     "العجلة ثابتة في المجال المنتظم، والموجبة مع المجال والسالبة عكسه."
    ],
    [
     "<b>Example 2.4:</b> electron, 200 N/C: \\(a=-3.51\\times10^{13}\\ \\mathrm{m/s^2}\\).",
     "مثال 2.4: إلكترون في \\(200\\ \\mathrm{N/C}\\) والعجلة سالبة لأن شحنته سالبة."
    ],
    [
     "<b>Sheet 2 Q8:</b> proton, \\(-6\\times10^5\\ \\mathrm{N/C}\\): \\(a=-5.75\\times10^{13}\\ \\mathrm{m/s^2}\\) (the sheet prints −5.67 and the electron's mass ‡).",
     "مسألة 8: استخدم كتلة البروتون، والناتج الصح 5.75 مش 5.67 ‡."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>F = qE</b> with numbers: 300 N/C on 0.03 C gives 9 N (Exams January 2025/26 and January 2023/24); 400 N/C on 0.02 C gives 8 N (Exams August 2022/23 and January 2022/23).",
     "مسألة \\(F=qE\\) بالأرقام جت في 4 امتحانات، والشحنة بتبقى بالكولوم جاهزة."
    ],
    [
     "<b>E = F/q:</b> 15 N on 5 C gives 3 V/m (Exam January 2024/25). <b>Unit</b> N/C (Exam January 2025/26).",
     "العكس كمان بييجي: قوة على شحنة، ومعاه سؤال الوحدة."
    ],
    [
     "\"The field is most directly related to <b>the force</b> acting on a test charge\" (Exams January 2025/26, August 2022/23, January 2022/23). A test charge: \"none of the above\" (Exam January 2023/24).",
     "التعريف: المجال مرتبط بـ<b>القوة</b> مش بشحنة الاختبار، وشحنة الاختبار مالهاش قيمة محددة."
    ],
    [
     "<b>Field-line figures:</b> Y positive, Z negative (Exams January 2025/26 and August 2022/23); ratio 1/3 (Exam January 2023/24). The sign of the charge gives the direction of the field, True (Exams January 2025/26 and January 2022/23).",
     "رسومات الخطوط: Y موجبة و Z سالبة، والنسبة تلت. وإشارة الشحنة هي اللي بتحدد اتجاه المجال، والجملة دي صح."
    ],
    [
     "<b>Dipole proof</b> with \\(y\\gg a\\) as a long question (Exams January 2024/25 and January 2022/23). True or false: +q at (0, 1) and −q at (0, −1) give a field along −y at (1, 0), True (Exam January 2025/26).",
     "إثبات الـ dipole جه مقالي مرتين، فاتدرب تكتبه بالرسمة والخطوات. وجه كمان صح وغلط والـ dipole واقف رأسي، والمجال في اتجاه y السالب."
    ],
    [
     "<b>Three charges on one line:</b> field at a point, then the force on a charge there (Exam January 2023/24). Point charge: 1800 N/C at 10 cm (Exam January 2022/23).",
     "مسألة 3 شحنات على خط: المجال الأول وبعدين القوة على شحنة محطوطة هناك."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Electric flux",
   "ar_h": "الفيض الكهربي",
   "pts": [
    [
     "<b>Flux</b> = field times the area perpendicular to it: \\(\\Phi_E=EA\\). It is proportional to the number of field lines through the surface. Unit \\(\\mathrm{N\\cdot m^2/C}\\).",
     "<b>الفيض</b> هو المجال في المساحة العمودية عليه \\(\\Phi_E=EA\\)، وبيتناسب مع عدد الخطوط اللي بتعدي. ووحدته \\(\\mathrm{N\\cdot m^2/C}\\)."
    ],
    [
     "<b>Tilted surface:</b> \\(\\Phi_E=EA\\cos\\theta\\), with \\(\\theta\\) between the field and the <b>normal</b>. General form: \\(\\Phi_E=\\oint\\vec E\\cdot d\\vec A\\).",
     "<b>سطح مايل:</b> \\(\\Phi_E=EA\\cos\\theta\\) والزاوية مع <b>العمودي على السطح</b>. والصورة العامة \\(\\Phi_E=\\oint\\vec E\\cdot d\\vec A\\)."
    ],
    [
     "<b>Sign:</b> + at \\(0^\\circ\\) (lines leave), 0 at \\(90^\\circ\\), - at \\(180^\\circ\\) (lines enter).",
     "<b>الإشارة:</b> موجب عند \\(0^\\circ\\) (خارجة)، وصفر عند \\(90^\\circ\\)، وسالب عند \\(180^\\circ\\) (داخلة)."
    ],
    [
     "<b>Cube in a uniform field:</b> \\(-EA+EA+0+0+0+0=0\\).",
     "<b>مكعب في مجال منتظم:</b> \\(-EA+EA+0+0+0+0=0\\)، يعني الفيض الكلي صفر."
    ],
    [
     "<b>Example:</b> \\(E=2\\times10^4\\ \\mathrm{N/C}\\), car bottom \\(18\\ \\mathrm{m^2}\\), slope \\(10^\\circ\\): \\(\\Phi_E=(2\\times10^4)(18)\\cos10^\\circ=355\\ \\mathrm{kN\\cdot m^2/C}\\).",
     "<b>مثال:</b> قاع عربية \\(18\\ \\mathrm{m^2}\\) على ميل \\(10^\\circ\\) والمجال \\(2\\times10^4\\ \\mathrm{N/C}\\). الفيض \\(355\\ \\mathrm{kN\\cdot m^2/C}\\)."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Gauss's law",
   "ar_h": "قانون جاوس",
   "pts": [
    [
     "<b>Statement:</b> the total electric flux through any closed surface equals the net charge inside divided by the permittivity: \\[\\Phi_E=\\oint\\vec E\\cdot d\\vec A=\\frac{q_{in}}{\\varepsilon_0}\\] There is no \\(4\\pi\\) in it.",
     "<b>النص:</b> الفيض الكلي خلال أي سطح مقفول يساوي الشحنة المحصلة جوه على السماحية: \\[\\Phi_E=\\oint\\vec E\\cdot d\\vec A=\\frac{q_{in}}{\\varepsilon_0}\\] ومفيش \\(4\\pi\\) في القانون."
    ],
    [
     "The flux depends <b>only on the net charge inside</b>, not on the shape or size of the surface, nor on the place of the charge inside.",
     "الفيض بيعتمد على <b>الشحنة المحصلة اللي جوه بس</b>، مش على الشكل ولا الحجم ولا مكان الشحنة جوه."
    ],
    [
     "<b>Point charge q in a sphere:</b> charge tripled: flux tripled. Radius doubled, cube, or charge moved inside: no change. Charge moved outside: zero.",
     "<b>شحنة جوه كرة:</b> لو الشحنة بقت 3 أضعاف الفيض 3 أضعاف. لو نصف القطر اتضاعف أو بقى مكعب أو الشحنة اتحركت جوه، مفيش تغيير. ولو طلعت بره، صفر."
    ],
    [
     "<b>Example:</b> \\(12\\ \\mathrm{\\mu C}\\) at the centre of a shell: \\[\\Phi_E=\\frac{12\\times10^{-6}}{8.85\\times10^{-12}}=1.36\\times10^6\\ \\mathrm{N\\cdot m^2/C}\\] Half of it, \\(6.78\\times10^5\\), passes through a hemisphere.",
     "<b>مثال:</b> شحنة \\(12\\ \\mathrm{\\mu C}\\) في مركز قشرة: الفيض \\(1.36\\times10^6\\ \\mathrm{N\\cdot m^2/C}\\)، ونص الكرة بياخد نصه \\(6.78\\times10^5\\)."
    ],
    [
     "<b>One face of a cube</b> with the charges placed symmetrically around its centre: \\(q_{in}/6\\varepsilon_0\\). For 5 µC and six of -1 µC: \\(-18.8\\ \\mathrm{kN\\cdot m^2/C}\\).",
     "<b>وجه واحد من مكعب</b> والشحنات متماثلة حوالين المركز: \\(q_{in}/6\\varepsilon_0\\). مثال الشيت طلع \\(-18.8\\ \\mathrm{kN\\cdot m^2/C}\\)."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "The solid insulating sphere",
   "ar_h": "الكرة المصمتة العازلة",
   "pts": [
    [
     "<b>Compare r with a first.</b> Outside: \\(E=k_eQ/r^2\\). Surface: \\(E=k_eQ/a^2\\) (greatest). Inside: \\(E=k_eQr/a^3\\). Centre: 0.",
     "<b>قارن \\(r\\) بـ \\(a\\) الأول.</b> بره: \\(E=k_eQ/r^2\\). على السطح: \\(E=k_eQ/a^2\\) وده الأكبر. جوه: \\(E=k_eQr/a^3\\). وفي المركز صفر."
    ],
    [
     "Why r is on top inside: only \\(q_{in}=Qr^3/a^3\\) is enclosed, and it is divided by the area \\(4\\pi r^2\\).",
     "ليه \\(r\\) في البسط جوه؟ لأن الشحنة اللي جوه بس \\(Qr^3/a^3\\) وبتتقسم على المساحة \\(4\\pi r^2\\)."
    ],
    [
     "<b>Example:</b> \\(Q=26\\ \\mathrm{\\mu C}\\), \\(a=0.4\\ \\mathrm m\\). At 0: 0. At 0.1 m: \\(365\\ \\mathrm{kN/C}\\). At 0.4 m: \\(1.46\\ \\mathrm{MN/C}\\). At 0.6 m: \\(649\\ \\mathrm{kN/C}\\) (the book and the bank print 469; the slides print 649).",
     "<b>مثال:</b> \\(Q=26\\ \\mathrm{\\mu C}\\) و\\(a=0.4\\ \\mathrm m\\). في المركز صفر، وعند 10 سم \\(365\\ \\mathrm{kN/C}\\)، وعند 40 سم \\(1.46\\ \\mathrm{MN/C}\\)، وعند 60 سم \\(649\\ \\mathrm{kN/C}\\) (الكتاب والبنك كاتبين 469، والسلايد كاتب 649)."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Rod, sheet and plates",
   "ar_h": "القضيب واللوح واللوحين",
   "pts": [
    [
     "<b>Infinite rod:</b> \\(E=2k_e\\lambda/r\\), gaussian cylinder, \\(q_{in}=\\lambda\\ell\\), area \\(2\\pi r\\ell\\).",
     "<b>قضيب لا نهائي:</b> \\(E=2k_e\\lambda/r\\)، وسطح جاوس أسطوانة مساحتها \\(2\\pi r\\ell\\) والشحنة جواها \\(\\lambda\\ell\\)."
    ],
    [
     "<b>Filament (slide example):</b> \\(\\lambda=90\\ \\mathrm{\\mu C/m}\\): 16.2 MN/C at 10 cm, 8.09 MN/C at 20 cm, 1.62 MN/C at 100 cm.",
     "<b>مثال الفتيلة (السلايد):</b> \\(\\lambda=90\\ \\mathrm{\\mu C/m}\\)، والمجال بالميجا: 16.2 عند 10 سم، و8.09 عند 20 سم، و1.62 عند 100 سم."
    ],
    [
     "<b>Insulating sheet:</b> \\(E=\\sigma/2\\varepsilon_0\\) (two ends). <b>Conducting plate</b>, and <b>between two opposite plates:</b> \\(E=\\sigma/\\varepsilon_0\\).",
     "<b>لوح عازل:</b> \\(E=\\sigma/2\\varepsilon_0\\) لأن فيه قاعدتين. <b>لوح موصل</b> أو <b>بين لوحين متضادين:</b> \\(E=\\sigma/\\varepsilon_0\\)."
    ],
    [
     "<b>Example, rod law:</b> long shell, 36 kN/C at 0.19 m, length 2.4 m: \\(\\lambda=Er/2k_e=3.80\\times10^{-7}\\ \\mathrm{C/m}\\), \\(Q=\\lambda L=913\\ \\mathrm{nC}\\). Inside the shell \\(E=0\\).",
     "<b>مثال على قانون القضيب:</b> قشرة طولها 2.4 متر والمجال 36 كيلو عند 19 سم: \\(\\lambda=Er/2k_e=3.80\\times10^{-7}\\ \\mathrm{C/m}\\) و\\(Q=\\lambda L=913\\ \\mathrm{nC}\\). وجوه القشرة صفر."
    ],
    [
     "<b>Example, plates:</b> \\(A=100\\ \\mathrm{cm^2}=10^{-2}\\ \\mathrm{m^2}\\), \\(q=8.85\\times10^{-10}\\ \\mathrm C\\): \\(E=q/A\\varepsilon_0=10^4\\ \\mathrm{N/C}\\).",
     "<b>مثال على اللوحين:</b> \\(A=100\\ \\mathrm{cm^2}=10^{-2}\\ \\mathrm{m^2}\\) و\\(q=8.85\\times10^{-10}\\ \\mathrm C\\): المجال \\(E=q/A\\varepsilon_0=10^4\\ \\mathrm{N/C}\\)."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Name the law:</b> \"the total electric flux through any closed surface is equal to the charge inside divided by permittivity\" is <b>Gauss's law</b> (Exams January 2025/26, January 2024/25, August 2022/23, and bank Q23).",
     "<b>اسم القانون:</b> الفيض الكلي خلال سطح مقفول يساوي الشحنة على السماحية، ده <b>قانون جاوس</b> (امتحانات يناير 2025/26 ويناير 2024/25 وأغسطس 2022/23، وسؤال 23 في البنك)."
    ],
    [
     "<b>True or false on the flux:</b> it depends on the net charge inside and is independent of shape and size: True (January 2024/25, August 2022/23, January 2022/23). The reversed sentence is False (January 2025/26).",
     "<b>صح وغلط على الفيض:</b> بيعتمد على الشحنة اللي جوه ومش على الشكل والحجم: صح (يناير 2024/25 وأغسطس 2022/23 ويناير 2022/23). والجملة المقلوبة غلط (يناير 2025/26)."
    ],
    [
     "<b>True or false on the statement:</b> divided by the permittivity: True (January 2023/24). Divided by \\(4\\pi\\varepsilon\\): False (August 2022/23).",
     "<b>صح وغلط على النص:</b> القسمة على السماحية: صح (يناير 2023/24). والقسمة على \\(4\\pi\\varepsilon\\): غلط (أغسطس 2022/23)."
    ],
    [
     "<b>Solid sphere, one number:</b> 26 µC, a = 0.4 m, at 0.6 m: \\(649\\times10^3\\ \\mathrm{N/C}\\) (January 2024/25, January 2022/23). 20 µC, a = 0.3 m, at 0.3 m: \\(2\\times10^6\\ \\mathrm{N/C}\\) (January 2023/24).",
     "<b>الكرة المصمتة بالأرقام:</b> 26 ميكرو ونصف قطر 0.4 عند 0.6 متر: \\(649\\times10^3\\ \\mathrm{N/C}\\) (يناير 2024/25 ويناير 2022/23). و20 ميكرو ونصف قطر 0.3 على السطح: \\(2\\times10^6\\ \\mathrm{N/C}\\) (يناير 2023/24)."
    ],
    [
     "<b>Long question, 10 marks:</b> Example 2.6 with \"what happens to the total flux and why\" for five changes (January 2025/26). Write the law first, then one reason for each part.",
     "<b>سؤال مقالي بـ 10 درجات:</b> مثال 2.6، إيه اللي بيحصل للفيض وليه في خمس حالات (يناير 2025/26). اكتب القانون الأول، وبعدها سبب لكل فقرة."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Definition and units",
   "ar_h": "التعريف والوحدات",
   "pts": [
    [
     "A <b>capacitor</b> is two conducting plates separated by an insulator (dielectric). It stores charge: \\(+Q\\) on one plate, \\(-Q\\) on the other.",
     "المكثف لوحين موصلين بينهم عازل، وبيخزن شحنة: \\(+Q\\) على لوح و\\(-Q\\) على التاني."
    ],
    [
     "<b>Capacitance</b> is the ratio of the charge on one plate to the voltage difference between the plates: \\(C=Q/\\Delta V\\), in farads.",
     "السعة هي شحنة لوح واحد على فرق الجهد \\(C=Q/\\Delta V\\)، ووحدتها الفاراد."
    ],
    [
     "\\(1\\ \\mathrm F=1\\ \\mathrm{C/V}=1\\ \\mathrm{C^2/J}\\). µ is \\(10^{-6}\\), n is \\(10^{-9}\\), p is \\(10^{-12}\\).",
     "الفاراد كولوم على فولت. الميكرو \\(10^{-6}\\) والنانو \\(10^{-9}\\) والبيكو \\(10^{-12}\\)."
    ],
    [
     "C is <b>constant</b> for a given capacitor and always positive. Changing Q or ΔV does not change it.",
     "السعة <b>ثابتة</b> للمكثف الواحد ودايما موجبة، وتغيير الشحنة أو الجهد مش بيغيرها."
    ],
    [
     "<b>Example:</b> 4.00 µF on 12.0 V: \\(Q=4.00\\times12.0=48.0\\,\\mu\\mathrm C\\).",
     "<b>مثال:</b> مكثف 4 ميكروفاراد على 12 فولت شحنته \\(48.0\\,\\mu\\mathrm C\\)."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Parallel-plate capacitor",
   "ar_h": "المكثف متوازي اللوحين",
   "pts": [
    [
     "\\(C=\\varepsilon_0A/d\\), and with a dielectric \\(C=\\varepsilon A/d\\). Larger area, smaller spacing or higher permittivity gives a greater C.",
     "القانون \\(C=\\varepsilon_0A/d\\). مساحة أكبر أو مسافة أصغر أو سماحية أعلى تدي سعة أكبر."
    ],
    [
     "\\(2A\\): \\(2C\\). \\(2d\\): \\(C/2\\). \\(2\\varepsilon\\): \\(2C\\). \\(2A\\) with \\(2d\\): unchanged.",
     "ضعف المساحة ضعف السعة، وضعف المسافة نص السعة، والاتنين مع بعض السعة زي ما هي."
    ],
    [
     "\\(E=Q/\\varepsilon_0A\\) and \\(\\Delta V=Ed\\). Charge doubled: E and ΔV are doubled, C is the same.",
     "المجال \\(E=Q/\\varepsilon_0A\\) والجهد \\(\\Delta V=Ed\\). لو الشحنة اتضاعفت الاتنين يتضاعفوا والسعة ثابتة."
    ],
    [
     "<b>Isolated:</b> Q is fixed, so \\(2A\\) halves the voltage and \\(2d\\) doubles it. <b>On a battery:</b> ΔV is fixed and Q follows C ‡",
     "<b>معزول:</b> الشحنة ثابتة، فضعف المساحة ينزل الجهد للنص وضعف المسافة يضاعفه. <b>على البطارية:</b> الجهد ثابت والشحنة بتمشي مع السعة ‡"
    ],
    [
     "<b>Example:</b> \\(A=2\\times10^{-4}\\ \\mathrm{m^2}\\), \\(d=1\\ \\mathrm{mm}\\): \\(C=1.77\\times10^{-12}\\ \\mathrm F=1.77\\ \\mathrm{pF}\\). (The papers print \\(2\\times10^{4}\\) by mistake ‡)",
     "<b>مثال:</b> المساحة \\(2\\times10^{-4}\\ \\mathrm{m^2}\\) والمسافة 1 ملي، السعة 1.77 بيكوفاراد. (الورق كاتب الأس موجب بالغلط ‡)"
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Series and parallel",
   "ar_h": "التوالي والتوازي",
   "pts": [
    [
     "<b>Parallel:</b> same voltage, charges add, \\(C_{eq}=C_1+C_2+\\dots\\), <b>greater</b> than any one.",
     "<b>التوازي:</b> الجهد واحد والشحنات بتتجمع والسعات بتتجمع، والناتج <b>أكبر</b> من أي واحدة."
    ],
    [
     "<b>Series:</b> same charge, voltages add, \\(\\frac1{C_{eq}}=\\frac1{C_1}+\\frac1{C_2}+\\dots\\), <b>less</b> than any one.",
     "<b>التوالي:</b> الشحنة واحدة والجهود بتتجمع والمقلوبات بتتجمع، والناتج <b>أقل</b> من أي واحدة."
    ],
    [
     "Two in series: \\(\\frac{C_1C_2}{C_1+C_2}\\). n equal ones: \\(C/n\\) in series, \\(nC\\) in parallel.",
     "اتنين توالي: الضرب على الجمع. ولو متساويين: \\(C/n\\) توالي و\\(nC\\) توازي."
    ],
    [
     "<b>Example, 5 and 12 µF on 9 V.</b> Parallel: 17 µF, 45 and 108 µC, total 153 µC. Series: 3.53 µF, 31.8 µC on each, 6.35 and 2.65 V.",
     "<b>مثال، 5 و12 ميكروفاراد على 9 فولت.</b> توازي: 17 ميكروفاراد والشحنة الكلية 153. توالي: 3.53 ميكروفاراد و31.8 ميكروكولوم على كل واحد."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Networks: the long problem (6 or 10 marks)",
   "ar_h": "الدواير: السؤال الطويل (6 أو 10 درجات)",
   "pts": [
    [
     "Reduce from the inside, find \\(Q=C_{eq}\\Delta V\\), then go back: series keeps the charge, parallel keeps the voltage \\(\\Delta V_p=Q/C_p\\).",
     "بسط من جوه لبره، وهات \\(Q=C_{eq}\\Delta V\\)، وبعدين ارجع: التوالي نفس الشحنة، والتوازي نفس الجهد \\(\\Delta V_p=Q/C_p\\)."
    ],
    [
     "<b>Example (15 series 3) parallel 6, then series 20 µF, on 15 V:</b> 2.50, then 8.50, then 5.96 µF. \\(Q=89.5\\,\\mu\\mathrm C\\) on the 20; \\(\\Delta V_p=10.5\\ \\mathrm V\\); 63.2 µC on the 6; 26.3 µC on the 15 and on the 3.",
     "<b>مثال (15 توالي 3) توازي 6 وبعدهم 20 على 15 فولت:</b> السعات 2.50 ثم 8.50 ثم 5.96. الشحنة 89.5 على الـ 20، والجهد على التوازي 10.5 فولت، و63.2 على الـ 6، و26.3 على الـ 15 والـ 3."
    ],
    [
     "<b>Example 17.4, (6 parallel 11.4), 17.4 µF on 9 V:</b> \\(C_{eq}=5.80\\,\\mu\\mathrm F\\), \\(Q=52.2\\,\\mu\\mathrm C\\) on each 17.4, 3.00 V on the pair, 18.0 and 34.2 µC.",
     "<b>مثال 17.4 وبعده (6 توازي 11.4) وبعده 17.4 على 9 فولت:</b> المكافئ 5.80 والشحنة 52.2 على كل 17.4، والتوازي عليه 3 فولت وشحناته 18 و34.2."
    ],
    [
     "<b>Check every time:</b> parallel charges add up to the total charge, series voltages add up to the battery voltage.",
     "<b>راجع كل مرة:</b> شحنات التوازي مجموعها الشحنة الكلية، وجهود التوالي مجموعها جهد البطارية."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Definition, unit and formula:</b> charge on one plate over the voltage between the plates, in farads: True (January 2024/25); the farad is C/V: True (January 2025/26); \\(C=\\varepsilon_0A/d\\) as a choice, and proportional to the plate area: True (August 2022/23).",
     "<b>التعريف والوحدة والقانون:</b> شحنة لوح واحد على فرق الجهد بالفاراد: صح (يناير 2024/25). الفاراد هو كولوم على فولت: صح (يناير 2025/26). والقانون \\(C=\\varepsilon_0A/d\\) جه اختياري، وإن السعة طردية مع المساحة: صح (أغسطس 2022/23)."
    ],
    [
     "<b>Use of \\(C=Q/\\Delta V\\):</b> 1 F with 2 C needs 2 V (January 2025/26); 2 F with 10 C needs 5 V (January 2024/25); 1 mC at 100 V is 10 µF (January 2022/23).",
     "<b>تعويض مباشر في \\(C=Q/\\Delta V\\):</b> شحنة 2 كولوم على 1 فاراد محتاجة 2 فولت (يناير 2025/26)، و10 كولوم على 2 فاراد 5 فولت (يناير 2024/25)، و1 ملي كولوم عند 100 فولت 10 ميكروفاراد (يناير 2022/23)."
    ],
    [
     "<b>What is the same:</b> in parallel, V only (January 2025/26, January 2022/23). In series, Q only (August 2022/23).",
     "<b>إيه اللي بيفضل واحد:</b> في التوازي الجهد بس (يناير 2025/26 ويناير 2022/23). في التوالي الشحنة بس (أغسطس 2022/23)."
    ],
    [
     "<b>Changing the plates:</b> A and d both doubled, unchanged (January 2025/26, January 2022/23); A doubled, C doubled (January 2024/25); permittivity doubled, C doubled (January 2025/26); smaller d, greater C (January 2023/24, January 2022/23); charge doubled, field doubled (January 2023/24).",
     "<b>تغيير اللوحين:</b> المساحة والمسافة اتضاعفوا مع بعض، مفيش تغيير (يناير 2025/26 ويناير 2022/23). المساحة لوحدها، السعة الضعف (يناير 2024/25). السماحية، السعة الضعف (يناير 2025/26). مسافة أقل، سعة أكبر (يناير 2023/24 ويناير 2022/23). الشحنة اتضاعفت، المجال اتضاعف (يناير 2023/24)."
    ],
    [
     "<b>True or false traps:</b> \"parallel is always less\" is False (January 2025/26, January 2023/24). \"Series is always greater\" is False (January 2024/25, January 2022/23).",
     "<b>فخ الصح والغلط:</b> التوازي دايما أقل: غلط (يناير 2025/26 ويناير 2023/24). التوالي دايما أكبر: غلط (يناير 2024/25 ويناير 2022/23)."
    ],
    [
     "<b>Total charge of 5 and 12 µF in parallel on 9 V:</b> \\(153\\times10^{-6}\\ \\mathrm C\\) (January 2025/26, January 2024/25).",
     "<b>الشحنة الكلية لـ 5 و12 ميكروفاراد توازي على 9 فولت:</b> الناتج \\(153\\times10^{-6}\\ \\mathrm C\\) (يناير 2025/26 ويناير 2024/25)."
    ],
    [
     "<b>Network problems with charges:</b> 8, (6 parallel 2), 8 µF on 9 V (January 2025/26); Sheet 3 Q3 (January 2023/24); Sheet 3 Q7 (August 2022/23).",
     "<b>دايرة وشحنة كل مكثف:</b> دايرة 8 وبعدها (6 توازي 2) وبعدها 8 على 9 فولت (يناير 2025/26)، و Sheet 3 سؤال 3 (يناير 2023/24)، و Sheet 3 سؤال 7 (أغسطس 2022/23)."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Current and charge",
   "ar_h": "التيار والشحنة",
   "pts": [
    [
     "\\(i=\\dfrac{dq}{dt}\\), \\(Q=\\int i\\,dt\\), and \\(Q=It\\) for a constant current.",
     "معاك الشحنة فاضِل، ومعاك التيار كامِل، ولو ثابت اضرب في الزمن."
    ],
    [
     "\\(1\\ \\mathrm{A}=1\\ \\mathrm{C/s}\\). Coulomb = ampere × second. <b>Ampere-hour = charge</b> (3600 C).",
     "الأمبير كولوم على ثانية، والأمبير ساعة شحنة."
    ],
    [
     "Direction: that of positive charge, opposite to electrons. DC constant with time; AC sinusoidal.",
     "الاتجاه مع الموجب وعكس الإلكترونات. المستمر ثابت والمتردد sine."
    ],
    [
     "<b>Example:</b> \\(i=3t^2-t\\) from 1 s to 2 s: \\(\\left[t^3-t^2/2\\right]_1^2=6-0.5=5.5\\ \\mathrm{C}\\).",
     "مثال: كامِل وعوّض بالحدين يطلع 5.5 كولوم."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Resistance, Ohm's law, power",
   "ar_h": "المقاومة وقانون أوم والقدرة",
   "pts": [
    [
     "\\(R=\\rho\\,\\dfrac lA\\); \\(\\rho\\) in \\(\\Omega\\cdot\\mathrm m\\); \\(\\sigma=1/\\rho\\) in \\((\\Omega\\cdot\\mathrm m)^{-1}\\). Conductivity is <b>not</b> 1/resistance.",
     "التوصيلية مقلوب المقاومة النوعية، مش مقلوب المقاومة."
    ],
    [
     "\\(\\Delta V=iR\\): <b>directly</b> proportional. Slope of the I against \\(\\Delta V\\) line = 1/R.",
     "العلاقة طردية، وميل رسمة التيار مع الجهد مقلوب المقاومة."
    ],
    [
     "\\(P=i\\Delta V=i^2R=\\Delta V^2/R\\), in <b>watts</b>: the rate at which electrical energy is used.",
     "القدرة معدل استهلاك الطاقة ووحدتها الوات."
    ],
    [
     "<b>Example:</b> aluminum, 0.1 m, \\(2\\times10^{-4}\\ \\mathrm{m^2}\\), \\(2.82\\times10^{-8}\\ \\mathrm{\\Omega\\cdot m}\\): \\(R=1.41\\times10^{-5}\\ \\mathrm{\\Omega}\\).",
     "مثال: حوّل السنتي لمتر الأول، وبعدين عوّض في قانون المقاومة."
    ],
    [
     "<b>Example:</b> 100 W in 120 Ω: \\(\\Delta V=\\sqrt{PR}=110\\ \\mathrm{V}\\), \\(I=\\sqrt{P/R}=0.91\\ \\mathrm{A}\\).",
     "مثال: قدرة ومقاومة، خد الجذر: الجهد ضرب والتيار قسمة."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Series and parallel",
   "ar_h": "التوالي والتوازي",
   "pts": [
    [
     "<b>Series:</b> same current, voltages add, \\(R_{eq}=\\sum R\\), greater than any one. More resistors: <b>less</b> current.",
     "التوالي: تيار واحد، والمكافئة مجموع، وزيادة المقاومات بتقلل التيار."
    ],
    [
     "<b>Parallel:</b> same voltage, currents add, \\(1/R_{eq}=\\sum1/R\\), less than the smallest. More resistors: <b>more</b> total current.",
     "التوازي: جهد واحد، والمكافئة أصغر من الأصغر، وزيادة الفروع بتزوّد التيار."
    ],
    [
     "\\(R_1=2R_2\\): in series \\(V_1=2V_2\\); in parallel \\(I_1=\\frac12I_2\\).",
     "الضعف في المقاومة: ضعف الجهد في التوالي، ونص التيار في التوازي."
    ],
    [
     "<b>Example 4.5:</b> 8 + 4 + (6 ∥ 3) = 14 Ω; 42 V gives 3 A, split into 1 A (6 Ω) and 2 A (3 Ω).",
     "مثال: بسّط التوازي، اجمع التوالي، هات التيار الكلي، وبعدين وزّعه بالجهد المشترك."
    ],
    [
     "<b>Example 4.6:</b> 3, 6, 9 Ω in parallel on 18 V: 6, 3, 2 A; 108, 54, 36 W; \\(R_{eq}=1.64\\ \\mathrm{\\Omega}\\).",
     "مثال: في التوازي أصغر مقاومة بتاخد أكبر تيار وأكبر قدرة."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Batteries",
   "ar_h": "البطاريات",
   "pts": [
    [
     "<b>emf</b> = the maximum possible voltage that the battery can provide between its terminals = open-circuit voltage.",
     "تعريف الـ emf بالنص: أكبر جهد ممكن بين الطرفين، وبيتقاس من غير تيار."
    ],
    [
     "\\(\\Delta V=\\varepsilon-Ir=IR\\); \\(I=\\dfrac{\\varepsilon}{R+r}\\); \\(I\\varepsilon=I^2R+I^2r\\).",
     "جهد الأطراف أقل من الـ emf بمقدار \\(Ir\\)، والقدرة بتتوزع على الحمل والداخلية."
    ],
    [
     "<b>Example:</b> 12.0 V, 0.05 Ω, load 3.00 Ω: \\(I=3.93\\ \\mathrm{A}\\), \\(\\Delta V=11.8\\ \\mathrm{V}\\).",
     "مثال: اقسم على 3.05 مش على 3."
    ],
    [
     "Only the emf is constant. The current and the terminal voltage change with the load.",
     "الثابت هو الـ emf بس."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Units:</b> coulomb = ampere·second (Exam January 2025/26), ampere = C/s (January 2024/25), kiloampere·hour = charge (January 2023/24), ampere-hour = charge (August 2022/23).",
     "الوحدات في كل ورقة تقريبًا: كولوم وأمبير وأمبير ساعة."
    ],
    [
     "<b>Rate of using electrical energy is in watts</b> (Exams January 2025/26, January 2023/24, August 2022/23).",
     "سؤال الوات اتكرر في تلات امتحانات بنفس النص."
    ],
    [
     "<b>Power with current or resistance:</b> 500 W and 4 A: 125 V (January 2025/26); 600 W and 4 A: 37.5 Ω (January 2024/25); lamp 120 Ω, 100 W: 0.91 A (August 2022/23), 110 V (January 2022/23).",
     "مسائل القدرة ثابتة: سخان ولمبة، والأرقام بتتبدل بس."
    ],
    [
     "<b>Ohm and battery:</b> 0.5 A in 60 Ω: 30 V (January 2025/26, August 2022/23); 12.0 V battery with 0.05 Ω and 3.00 Ω: 3.93 A (January 2025/26).",
     "أوم مباشر، ومثال البطارية 4.1 بنفس أرقامه."
    ],
    [
     "<b>Charge:</b> \\(i=3t^2-t\\): 5.5 C (January 2023/24); 2 A for 2 s: 4 C (August and January 2022/23); 0.5 A for one hour: 1800 C (January 2022/23).",
     "الشحنة: تكامل مرة، وضرب في الزمن الباقي."
    ],
    [
     "<b>Aluminum cylinder:</b> 10 cm gives \\(1.4\\times10^{-5}\\ \\mathrm{\\Omega}\\) (January 2022/23); 20 cm and \\(3\\times10^{-4}\\ \\mathrm{m^2}\\) gives \\(1.9\\times10^{-5}\\ \\mathrm{\\Omega}\\) (January 2023/24).",
     "أسطوانة الألومنيوم جت مرتين بأبعاد مختلفة، فاحسب ومتحفظش."
    ],
    [
     "<b>Parallel sets:</b> 2, 4, 8 Ω: 1.1 Ω (August 2022/23); four 20 Ω on 20 V: 4.0 A total (January 2022/23).",
     "التوازي: اقلب في الآخر، وفرّق بين التيار الكلي وتيار الواحدة."
    ],
    [
     "<b>True or False:</b> \"adding resistors in parallel decreases the current\" is False; \"in series increases the current\" is False; \"conductivity = 1/resistance\" is False; Ohm's law \"inversely\" is False; the emf definition is True.",
     "الصح والغلط المتكرر: كلمة واحدة بتتغير، زي directly و inversely، أو increase و decrease."
    ],
    [
     "No written question in the five papers found is on this lecture alone, but every Kirchhoff problem (Lecture 6) uses \\(\\Delta V=iR\\), its signs and \\(P=i^2R\\).",
     "مفيش سؤال مقالي على المحاضرة دي لوحدها في الخمس ورقات اللي معانا، بس مسائل كيرشوف كلها مبنية عليها."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Circuit words and Kirchhoff's rules",
   "ar_h": "كلمات الدايرة وقواعد كيرشوف",
   "pts": [
    [
     "<b>Node:</b> connection point of two or more elements (no element between points = one node). <b>Branch:</b> one element. <b>Loop:</b> closed path. <b>Independent loop:</b> has a branch that is in no other loop.",
     "النقطة ملتقى عناصر، والفرع عنصر، والـ loop مسار مقفول، والمستقل فيه فرع خاص بيه."
    ],
    [
     "<b>Junction rule:</b> \\(\\sum I_{in}=\\sum I_{out}\\) (conservation of charge). <b>Loop rule:</b> \\(\\sum\\Delta V=0\\) around a closed loop (conservation of energy).",
     "الأولى حفظ شحنة عند النقطة، والتانية حفظ طاقة على اللفّة."
    ],
    [
     "<b>Signs:</b> resistor with the current \\(-IR\\), against it \\(+IR\\). Battery − to + \\(+\\varepsilon\\), + to − \\(-\\varepsilon\\).",
     "المقاومة بصّ على التيار، والبطارية بصّ على اللوحين بس."
    ],
    [
     "A <b>negative</b> current: real direction opposite to the arrow, size right. Keep the sign while you substitute.",
     "السالب معناه عكس السهم، وعوّض بيه بإشارته."
    ],
    [
     "All arrows leaving a junction: \\(I_1+I_2+I_3=0\\).",
     "لو كله خارج يبقى المجموع صفر."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Solving a two-loop circuit",
   "ar_h": "حل دايرة فيها لفّتين",
   "pts": [
    [
     "Steps: arrows, one junction equation, two loop equations, substitute, check at the junction.",
     "الخطوات: أسهم، معادلة نقطة، معادلتين لفّة، تعويض، وبعدين راجع عند النقطة."
    ],
    [
     "<b>Example:</b> 12 V with 2 Ω and 6 V with 2 Ω feed 4 Ω. \\(6-2I_2-4I_3=0\\), \\(12-2I_1-4I_3=0\\), \\(I_1+I_2=I_3\\): 2.4, −0.6, 1.8 A.",
     "مثال 5.3: التيارات 2.4 وسالب 0.6 و1.8 أمبير."
    ],
    [
     "<b>With an ammeter:</b> its reading is a known current. Start with the loop that has one unknown.",
     "لو فيه أميتر، قراءته تيار معلوم، فابدأ باللفّة اللي فيها مجهول واحد."
    ],
    [
     "<b>With a capacitor, steady state:</b> its branch has \\(I=0\\). Find the currents, then a loop through the capacitor: \\(Q=C\\Delta V_{cap}\\).",
     "لو فيه مكثف في الحالة المستقرة، تيار فرعه صفر، وجهده من لفّة بتعدّي عليه."
    ],
    [
     "<b>Potential difference between two points:</b> walk from one to the other and add the ΔV of each element.",
     "لفرق الجهد بين نقطتين امشي من الأولى للتانية واجمع بالإشارات."
    ],
    [
     "<b>Power:</b> \\(P=I^2R\\) with the current <b>of that resistor</b>; a parallel pair of equal resistors takes half each.",
     "في القدرة استخدم تيار المقاومة نفسها، والمتوازيين المتساويين كل واحد ليه النص."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "RC circuits",
   "ar_h": "دواير RC",
   "pts": [
    [
     "\\(\\tau=RC\\) in <b>seconds</b>; the emf does not matter. MΩ × µF = s.",
     "ثابت الزمن مقاومة في سعة وبالثانية، والبطارية ملهاش دخل."
    ],
    [
     "<b>Charging:</b> \\(q=C\\varepsilon(1-e^{-t/RC})\\), \\(V_C=\\varepsilon(1-e^{-t/RC})\\), \\(V_R=\\varepsilon e^{-t/RC}\\), \\(I=\\frac{\\varepsilon}{R}e^{-t/RC}\\).",
     "في الشحن: الشحنة وجهد المكثف بيزيدوا، والتيار وجهد المقاومة بيقلّوا."
    ],
    [
     "<b>Discharging:</b> \\(q=Q_{max}e^{-t/RC}\\); the current is opposite to the charging current.",
     "في التفريغ: الأسّي لوحده، والتيار معكوس."
    ],
    [
     "After one τ: charging 63.2% reached; discharging 36.8% left, 63.2% lost.",
     "بعد ثابت زمن واحد: الشحن وصل 63.2%، والتفريغ فاضل فيه 36.8%."
    ],
    [
     "<b>Example:</b> 1.00 MΩ, 5.00 µF, 30.0 V: τ = 5.00 s, Q = 150 µC, at 10.0 s \\(I=30e^{-2}=4.06\\,\\mu\\mathrm A\\).",
     "مثال السلايد: 5 ثواني، و150 ميكرو كولوم، و4.06 ميكرو أمبير."
    ],
    [
     "<b>Example:</b> 60% in 0.9 s: \\(e^{-0.9/RC}=0.4\\), \\(RC=0.982\\ \\mathrm s\\).",
     "مثال: خد لوغاريتم الباقي 0.4 مش 0.6."
    ],
    [
     "For a discharge use the R that the <b>capacitor</b> sees with the battery removed (Example 5.7: 3.6 Ω, 8.29 µs).",
     "في التفريغ احسب المقاومة من عند المكثف والبطارية متشالة."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Ammeter circuit</b> (find \\(I_1,I_2,\\varepsilon\\)): 2.00 A gives 0.714 A, 1.29 A, 12.6 V (Exam January 2025/26); 3.00 A gives 0.600 A, 2.40 A, 14.4 V (Exam August 2022/23).",
     "دايرة الأميتر جت مرتين بأرقام مختلفة، والطريقة واحدة."
    ],
    [
     "<b>Multiloop circuit with a 6.00 µF capacitor</b> (Exams January 2024/25 and January 2022/23): 1.38, −0.364, 1.02 A and 66.0 µC.",
     "دايرة المكثف جت بنفس الأرقام في امتحانين."
    ],
    [
     "<b>Power in each resistor</b>, 50 V and 20 V with three 2.0 Ω (Exam January 2023/24): 800, 50, 450 W.",
     "سؤال القدرة جه بتلات مقاومات 2 أوم، والنص فيه 50 وات."
    ],
    [
     "<b>Time constant:</b> 6.00 MΩ and 4.00 µF: 24.0 s (Exam August 2022/23); 4 MΩ and 3 µF: 12 s (Exam January 2022/23). The 12 V is not needed.",
     "ثابت الزمن اضرب وخلاص، والـ 12 فولت مش محتاجها."
    ],
    [
     "<b>Units of RC:</b> second, so \"none of these\" (Exam January 2022/23).",
     "وحدة RC ثانية، ومش موجودة في الاختيارات فتبقى none of these."
    ],
    [
     "<b>Junction with three arrows leaving:</b> \\(I_1+I_2+I_3=0\\) (Exam August 2022/23).",
     "سؤال النقطة: التلاتة خارجين فالمجموع صفر."
    ],
    [
     "Every one of the five papers found has one Kirchhoff problem (5 to 10 marks).",
     "كل ورقة من الخمسة اللي معانا فيها مسألة كيرشوف، فاتدرب عليها كويس."
    ],
    [
     "<b>RC charging and time constant</b> came only in the two 2022/23 papers. The three newer papers do not ask them, and the December 2023 slides leave the RC part out, but the 2023-24 book and Sheet 5 keep it: revise it after Kirchhoff.",
     "الـ RC جه في ورقتين <bdi dir=\"ltr\">2022/23</bdi> بس، والتلات ورق الأحدث مجابوهوش، وسلايدز ديسمبر 2023 مش فيها الجزء ده. بس لسه في كتاب <bdi dir=\"ltr\">2023-24</bdi> وشيت 5، فراجعه بعد كيرشوف."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Magnetic field and the force on a charge",
   "ar_h": "المجال المغناطيسي والقوة على شحنة",
   "pts": [
    [
     "A magnetic field surrounds any <b>moving</b> charge and any permanent magnet. Lines leave north and enter south (outside the magnet).",
     "المجال المغناطيسي موجود حوالين أي شحنة <b>بتتحرك</b> وأي مغناطيس، والخطوط بره بتخرج من north وتدخل south."
    ],
    [
     "\\[F_B=qvB\\sin\\theta\\] F is perpendicular to both v and B; v and B may make any angle.",
     "القوة \\(F_B=qvB\\sin\\theta\\) عمودية على السرعة وعلى المجال، لكن السرعة والمجال ممكن بينهم أي زاوية."
    ],
    [
     "Zero when v is parallel or antiparallel to B, or the charge is at rest. Maximum \\(qvB\\) when perpendicular.",
     "صفر لو السرعة مع المجال أو عكسه أو الشحنة واقفة، وأكبر حاجة لو عمودي."
    ],
    [
     "Unit: \\(1\\ \\mathrm{T}=1\\ \\mathrm{N/(A\\cdot m)}=1\\ \\mathrm{N/(C\\cdot m/s)}=1\\ \\mathrm{kg/(C\\cdot s)}=10^4\\ \\mathrm{G}\\).",
     "الوحدة tesla، وكل الأشكال دي نفسها: \\(\\mathrm{N/(A\\cdot m)}\\) و \\(\\mathrm{kg/(C\\cdot s)}\\) و \\(10^4\\ \\mathrm{G}\\)."
    ],
    [
     "Example: proton \\(3\\times10^6\\ \\mathrm{m/s}\\), 0.300 T, \\(37^\\circ\\): \\(F=8.67\\times10^{-14}\\ \\mathrm{N}\\), \\(a=F/m=5.19\\times10^{13}\\ \\mathrm{m/s^2}\\).",
     "مثال الشيت: القوة \\(8.67\\times10^{-14}\\ \\mathrm{N}\\) والعجلة \\(5.19\\times10^{13}\\ \\mathrm{m/s^2}\\)."
    ],
    [
     "Accelerated through a voltage: first \\(v=\\sqrt{2q\\Delta V/m}\\), then the force. Electron, 2400 V, 1.70 T: \\(7.90\\times10^{-12}\\ \\mathrm{N}\\) maximum, 0 minimum.",
     "لو الشحنة اتسارعت بفرق جهد، هات السرعة الأول \\(v=\\sqrt{2q\\Delta V/m}\\) وبعدين القوة."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Right-hand rule",
   "ar_h": "قاعدة اليد اليمنى",
   "pts": [
    [
     "Fingers along v (or the current), curl toward B, thumb = force on a <b>positive</b> charge. For an electron reverse the answer.",
     "الصوابع مع السرعة أو التيار، وتتني ناحية المجال، والإبهام هو القوة على <b>الموجبة</b>. للـ electron اعكس."
    ],
    [
     "Dot = out of the page (+z). Cross = into the page (-z).",
     "النقطة خارجة من الورقة، والـ cross داخلة فيها."
    ],
    [
     "Check with \\(\\hat i\\times\\hat j=\\hat k\\), \\(\\hat j\\times\\hat k=\\hat i\\), \\(\\hat k\\times\\hat i=\\hat j\\); reversed order gives a minus sign ‡.",
     "راجع بالدورة \\(\\hat i\\times\\hat j=\\hat k\\) وأخواتها، والترتيب المعكوس بالسالب ‡."
    ],
    [
     "Example: proton v along \\(+z\\), force along \\(+x\\): B is along \\(-y\\).",
     "مثال: السرعة \\(+z\\) والقوة \\(+x\\)، يبقى المجال \\(-y\\)."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Electric force against magnetic force",
   "ar_h": "الـ electric force قصاد الـ magnetic force",
   "pts": [
    [
     "Direction: electric along E; magnetic perpendicular to B.",
     "الاتجاه: الكهربية مع المجال، والمغناطيسية عمودية عليه."
    ],
    [
     "Motion: electric acts at rest or moving; magnetic acts only on a moving charge.",
     "الحركة: الكهربية في كل الأحوال، والمغناطيسية بس لو الشحنة بتتحرك."
    ],
    [
     "Work: electric does work; a steady magnetic field does no work, so the speed stays constant.",
     "الشغل: الكهربية بتعمل شغل، والمغناطيسية لا، فمقدار السرعة ثابت."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Force on a wire and circular motion",
   "ar_h": "القوة على سلك والحركة في دايرة",
   "pts": [
    [
     "\\[F_B=ILB\\sin\\theta\\] Zero when the current is parallel to the field, maximum when perpendicular.",
     "السلك: \\(F_B=ILB\\sin\\theta\\)، صفر لو موازي وأكبر حاجة لو عمودي."
    ],
    [
     "Example: 6 cm, 40 A, 0.5 T, perpendicular: \\(1.2\\ \\mathrm{N}\\).",
     "مثال: 6 cm و 40 A و 0.5 T والزاوية \\(90^\\circ\\)، القوة \\(1.2\\ \\mathrm{N}\\)."
    ],
    [
     "Lifting a wire: \\(ILB=mg\\), so \\(B=(m/L)g/I\\). With 0.5 g/cm and 2 A: 0.245 T.",
     "رفع السلك: ساوي القوة بالوزن، \\(B=(m/L)g/I=0.245\\ \\mathrm{T}\\)."
    ],
    [
     "\\[r=\\frac{mv}{qB},\\quad \\omega=\\frac{qB}{m}\\] \\[T=\\frac{2\\pi m}{qB},\\quad f=\\frac{qB}{2\\pi m}\\]",
     "قوانين الدايرة الأربعة: \\[r=\\frac{mv}{qB},\\quad \\omega=\\frac{qB}{m}\\] \\[T=\\frac{2\\pi m}{qB},\\quad f=\\frac{qB}{2\\pi m}\\]"
    ],
    [
     "\\(\\omega\\), \\(T\\) and \\(f\\) do not depend on the speed or the radius. Example: proton, 14 cm, 0.35 T: \\(v=qBr/m=4.7\\times10^6\\ \\mathrm{m/s}\\).",
     "الـ \\(\\omega\\) والـ \\(T\\) والـ \\(f\\) مش بيعتمدوا على السرعة. مثال: \\(v=qBr/m=4.7\\times10^6\\ \\mathrm{m/s}\\)."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Torque and magnetic moment",
   "ar_h": "الـ torque والـ magnetic moment",
   "pts": [
    [
     "\\[\\mu=NIA,\\quad \\tau=\\mu B\\sin\\theta=NIAB\\sin\\theta\\] Units: \\(\\mathrm{A\\cdot m^2}\\) and \\(\\mathrm{N\\cdot m}\\).",
     "القانونين: \\(\\mu=NIA\\) و \\(\\tau=\\mu B\\sin\\theta\\)، والوحدات \\(\\mathrm{A\\cdot m^2}\\) و \\(\\mathrm{N\\cdot m}\\)."
    ],
    [
     "\\(\\theta\\) is between B and the <b>normal</b>. B parallel to the plane: \\(\\theta=90^\\circ\\), maximum. B perpendicular to the plane: zero.",
     "الزاوية مع <b>العمودي</b>. المجال موازي للمستوى يعني أكبر torque، وعمودي على المستوى يعني صفر."
    ],
    [
     "Example: 25 turns, 5.40 cm × 8.50 cm, 15.0 mA, 0.350 T parallel to the plane: \\(\\mu=1.72\\times10^{-3}\\ \\mathrm{A\\cdot m^2}\\), \\(\\tau=6.02\\times10^{-4}\\ \\mathrm{N\\cdot m}\\).",
     "مثال: \\(\\mu=1.72\\times10^{-3}\\ \\mathrm{A\\cdot m^2}\\) و \\(\\tau=6.02\\times10^{-4}\\ \\mathrm{N\\cdot m}\\)."
    ],
    [
     "Circle problems: change the diameter or the circumference to a radius first, and cm to m.",
     "مسائل الدايرة: هات نصف القطر من القطر أو المحيط الأول، وحوّل الـ cm لـ m."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Unit of the magnetic field, N/(A·m) (Exams January 2025/26 and 2023/24; as True/False in January 2024/25).",
     "وحدة المجال \\(\\mathrm{N/(A\\cdot m)}\\) جت في يناير <bdi dir=\"ltr\">2025/26</bdi> و<bdi dir=\"ltr\">2023/24</bdi>، وصح وغلط في <bdi dir=\"ltr\">2024/25</bdi>."
    ],
    [
     "Wire force: maximum when perpendicular, zero when parallel, often with the two swapped to trap you (Exams January 2025/26, January 2023/24, August 2022/23, January 2022/23).",
     "القوة على السلك: أكبر حاجة لما يبقى عمودي وصفر لما يبقى موازي، وبيقلبوهم عشان يوقعوك. جت في 4 امتحانات."
    ],
    [
     "\"Magnetic force acts on a charged particle only when the particle is in motion\": True (Exams January 2024/25, January 2023/24, August 2022/23).",
     "جملة إن القوة المغناطيسية بتأثر بس على شحنة بتتحرك: <b>True</b>، جت في 3 امتحانات."
    ],
    [
     "Electron moving north, field south: force zero (Exams January 2023/24 and August 2022/23). Velocity parallel or antiparallel to B: zero (January 2025/26).",
     "الـ electron ماشي شمال والمجال جنوب: القوة <b>صفر</b>، جت في امتحانين."
    ],
    [
     "Units of the magnetic dipole moment, ampere·meter² (Exams August 2022/23 and January 2022/23). Moment of a 120-turn loop, 6 A, 4 cm by 8 cm: 2.3 A·m² (January 2022/23).",
     "وحدة الـ dipole moment هي \\(\\mathrm{A\\cdot m^2}\\) في امتحانين، ومسألة الـ 120 لفة وناتجها \\(2.3\\ \\mathrm{A\\cdot m^2}\\) في يناير <bdi dir=\"ltr\">2022/23</bdi>."
    ],
    [
     "Long problem: proton, \\(10^7\\ \\mathrm{m/s}\\) along \\(+z\\), \\(a=2\\times10^{13}\\ \\mathrm{m/s^2}\\) along \\(+x\\): \\(B=2.09\\times10^{-2}\\ \\mathrm{T}\\) along \\(-y\\) (Exam January 2024/25).",
     "مسألة طويلة في يناير <bdi dir=\"ltr\">2024/25</bdi>: المجال \\(2.09\\times10^{-2}\\ \\mathrm{T}\\) ناحية \\(-y\\). هي السؤال التاني في الشيت بالظبط."
    ],
    [
     "The 2400 V electron with a new field, 1.9 T: \\(8.8\\times10^{-12}\\ \\mathrm{N}\\) (Exam January 2023/24). \"Torque is the force to rotate an object about some axis\" is the slide's sentence (Exam January 2022/23).",
     "مسألة الـ 2400 V جت بمجال جديد 1.9 T والناتج \\(8.8\\times10^{-12}\\ \\mathrm{N}\\). وجملة الـ torque بتاعة السلايد جت صح وغلط في <bdi dir=\"ltr\">2022/23</bdi>."
    ],
    [
     "<b>Torque and dipole moment</b> came only in the two 2022/23 papers. The three newer papers do not ask them, and the December 2023 slides and Sheet 6 leave them out, but the 2023-24 book keeps them: revise them after the force on a charge and on a wire.",
     "الـ torque والـ dipole moment جم في ورقتين <bdi dir=\"ltr\">2022/23</bdi> بس. التلات ورق الأحدث مجابوهمش، وسلايدز وشيت 6 بتوع ديسمبر 2023 مش فيهم الجزء ده. بس لسه في كتاب <bdi dir=\"ltr\">2023-24</bdi>، فراجعهم بعد القوة على الشحنة والسلك."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Solenoid: the exam formula",
   "ar_h": "الـ solenoid: قانون الامتحان",
   "pts": [
    [
     "<b>Solenoid</b> = a coil of wire that acts as a magnet when a current flows through it. Inside: \\(B=\\mu_0nI=\\mu_0\\frac{N}{L}I\\). Outside: \\(B=0\\).",
     "الـ solenoid ملف بيشتغل كمغناطيس لما يمر فيه تيار. المجال جوه \\(\\mu_0\\frac{N}{L}I\\) وبره صفر."
    ],
    [
     "\\(\\mu_0=4\\pi\\times10^{-7}\\ \\mathrm{T\\,m/A}\\), \\(n=N/L\\) turns per meter, \\(L\\) in meters, \\(B\\) in tesla.",
     "الثابت \\(\\mu_0=4\\pi\\times10^{-7}\\)، والطول لازم بالمتر، و\\(n\\) عدد اللفات في المتر."
    ],
    [
     "Double \\(N\\) or \\(I\\): B doubles. Double \\(L\\) with the same \\(N\\): B halves. The coil radius does not matter.",
     "لو ضاعفت \\(N\\) أو \\(I\\) المجال يتضاعف، ولو ضاعفت الطول بنفس اللفات يبقى النص. ونصف القطر مالوش دعوة."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Solenoid: one example per type",
   "ar_h": "الـ solenoid: مثال لكل نوع",
   "pts": [
    [
     "<b>Find B:</b> 500 turns, 0.10 m, 4.0 A: \\(4\\pi\\times10^{-7}\\times5000\\times4=0.0251\\ \\mathrm{T}\\approx25\\ \\mathrm{mT}\\).",
     "المطلوب المجال: 500 لفة على 0.1 متر و4 أمبير، الناتج \\(25\\ \\mathrm{mT}\\)."
    ],
    [
     "<b>Find I:</b> \\(I=\\frac{BL}{\\mu_0N}\\). 15 cm, 100 turns, \\(5.1\\times10^{-5}\\ \\mathrm{T}\\): \\(6.1\\times10^{-2}\\ \\mathrm{A}\\). Sheet 7: 1000 turns, 0.4 m, \\(10^{-4}\\ \\mathrm{T}\\): 31.8 mA.",
     "المطلوب التيار: نستخدم \\(\\frac{BL}{\\mu_0N}\\). مثال 7.1 يطلع \\(6.1\\times10^{-2}\\ \\mathrm{A}\\) وسؤال Sheet 7 يطلع \\(31.8\\ \\mathrm{mA}\\)."
    ],
    [
     "<b>Only the wire diameter given:</b> \\(n=1/d\\). 1.0 mm and 0.081 A: \\(1.02\\times10^{-4}\\ \\mathrm{T}\\) ‡ (slide and exam print \\(1.02\\times10^{-2}\\)).",
     "لو مديك قطر السلك بس: \\(n=1/d\\). المثال يطلع \\(1.02\\times10^{-4}\\ \\mathrm{T}\\) ‡، والسلايد والامتحان كاتبين \\(10^{-2}\\)."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Moving charge, wires and loops (book)",
   "ar_h": "الشحنة المتحركة والأسلاك والحلقات (الكتاب)",
   "pts": [
    [
     "<b>Moving charge:</b> \\(B=\\frac{\\mu_0}{4\\pi}\\frac{qv\\sin\\varphi}{r^2}\\). A charge at rest gives no magnetic field. Bohr atom: 12.5 T.",
     "الشحنة المتحركة: المجال مع \\(1/r^2\\)، والشحنة الواقفة مجالها المغناطيسي صفر. ذرة Bohr تطلع \\(12.5\\ \\mathrm{T}\\)."
    ],
    [
     "<b>Biot-Savart:</b> \\(\\vec B=\\frac{\\mu_0}{4\\pi}\\int\\frac{I\\,d\\vec l\\times\\hat r}{r^2}\\).",
     "قانون Biot-Savart هو جمع مجال أجزاء السلك: \\(\\frac{\\mu_0}{4\\pi}\\int\\frac{I\\,d\\vec l\\times\\hat r}{r^2}\\)."
    ],
    [
     "<b>Long straight wire:</b> \\(B=\\frac{\\mu_0I}{2\\pi r}\\). 1 A at 1 m: \\(2\\times10^{-7}\\ \\mathrm{T}\\). The lines are closed circles around the wire.",
     "السلك الطويل: \\(\\frac{\\mu_0I}{2\\pi r}\\)، و1 أمبير على بعد متر يدي \\(2\\times10^{-7}\\ \\mathrm{T}\\). الخطوط دواير مقفولة."
    ],
    [
     "<b>N loops, center:</b> \\(B=\\frac{\\mu_0NI}{2a}\\). 0.1 m, 10 A, \\(3\\times10^{-3}\\ \\mathrm{T}\\): 48 turns. Arc: \\(\\frac{\\mu_0I\\theta}{4\\pi R}\\); three quarters of a circle: \\(\\frac{3\\mu_0I}{8R}\\).",
     "مركز الملف الدائري: \\(\\frac{\\mu_0NI}{2a}\\)، والمثال يطلع 48 لفة. تلات أرباع دايرة مجالها \\(\\frac{3\\mu_0I}{8R}\\)."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Two wires",
   "ar_h": "سلكين مع بعض",
   "pts": [
    [
     "<b>Force per length:</b> \\(\\frac Fl=\\frac{\\mu_0I_1I_2}{2\\pi r}\\). 5 A, 8 A, 10 cm: \\(8.0\\times10^{-5}\\ \\mathrm{N/m}\\).",
     "القوة على وحدة الطول: \\(\\frac{\\mu_0I_1I_2}{2\\pi r}\\)، والمثال يطلع \\(8.0\\times10^{-5}\\ \\mathrm{N/m}\\)."
    ],
    [
     "<b>Same direction attract, opposite directions repel.</b> The force has the same size on both wires.",
     "نفس الاتجاه تجاذب، وعكس بعض تنافر. والقوة نفس المقدار على السلكين."
    ],
    [
     "<b>Fields cancel</b> between two same-direction currents, nearer the smaller one: \\(I\\) and \\(5I\\) give \\(r=d/6\\) from \\(I\\).",
     "المجالين بيلغوا بعض بين السلكين لو التيارين في نفس الاتجاه، وأقرب للتيار الصغير: \\(r=d/6\\)."
    ],
    [
     "<b>1 ampere:</b> two infinite parallel wires, 1 m apart in empty space, force exactly \\(2\\times10^{-7}\\ \\mathrm{N}\\) per meter.",
     "الأمبير: سلكين لا نهائيين بينهم متر في الفراغ والقوة \\(2\\times10^{-7}\\ \\mathrm{N}\\) لكل متر."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>One choose question on the solenoid in every final.</b> 500 turns, 0.1 m, 4 A: 25 mT (Final January 2025/2026, August 2022/2023, January 2022/2023).",
     "سؤال اختياري واحد على الـ solenoid في كل فاينل. أشهرهم 500 لفة و0.1 متر و4 أمبير وإجابته \\(25\\ \\mathrm{mT}\\)، جه في يناير 2025/2026 وأغسطس 2022/2023 ويناير 2022/2023."
    ],
    [
     "15 cm, 100 turns, \\(5.1\\times10^{-5}\\ \\mathrm{T}\\): \\(6.1\\times10^{-2}\\ \\mathrm{A}\\) (Final January 2023/2024). The bank's printed letter A is wrong, D is right. ‡",
     "سؤال الـ 15 سم والـ 100 لفة إجابته \\(6.1\\times10^{-2}\\ \\mathrm{A}\\)، جه في يناير 2023/2024. حرف A المكتوب في البنك غلط والصح D ‡."
    ],
    [
     "Wire of 1 mm, 0.081 A: mark \\(1.02\\times10^{-2}\\ \\mathrm{T}\\) if it is the only 1.02 (Final January 2024/2025); the true value is \\(1.02\\times10^{-4}\\ \\mathrm{T}\\). ‡",
     "سؤال سلك الـ 1 مم: لو مفيش غير \\(1.02\\times10^{-2}\\) علّم عليه، جه كده في يناير 2024/2025، والقيمة الحقيقية \\(1.02\\times10^{-4}\\ \\mathrm{T}\\) ‡."
    ],
    [
     "Biot-Savart, straight wires, parallel wires and loops were not asked in these five papers. They are in the book and its Sheet 7, so revise them after the solenoid.",
     "باقي الفصل (Biot-Savart والأسلاك والحلقات) مجاش في الخمس ورق دول، لكنه في الكتاب وشيت 7 بتاعه، فراجعه بعد الـ solenoid."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Faraday's and Lenz's laws",
   "ar_h": "قانون فاراداي وقانون لنز",
   "pts": [
    [
     "<b>Faraday:</b> the emf induced in a circuit is directly proportional to the time rate of change of the magnetic <b>flux</b> through the circuit.",
     "النص: الـ emf متناسبة مع معدل تغير <b>الفيض</b>، ولو لقيت كلمة field مكانه يبقى False."
    ],
    [
     "\\[\\varepsilon=-N\\frac{d\\Phi_B}{dt},\\quad\\Phi_B=BA\\cos\\theta\\] θ is with the normal to the loop.",
     "القانون: \\[\\varepsilon=-N\\frac{d\\Phi_B}{dt},\\quad\\Phi_B=BA\\cos\\theta\\] والزاوية مع العمودي على اللفة."
    ],
    [
     "An emf appears when B, the area, or the angle changes with time. Magnet at rest: no deflection. Magnet away: opposite deflection.",
     "لازم المجال أو المساحة أو الزاوية يتغير. المغناطيس واقف يبقى مفيش تيار، وبيبعد يبقى تيار عكسي."
    ],
    [
     "<b>Lenz:</b> the induced current is in the direction that creates a magnetic field that opposes the <b>change</b> in magnetic flux through the loop. It gives the minus sign and follows from conservation of energy.",
     "قانون لنز: التيار المستحث بيعارض <b>التغير</b> في الفيض. منه جات علامة السالب، وأصله حفظ الطاقة."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Solving an emf problem",
   "ar_h": "إزاي تحل مسألة emf",
   "pts": [
    [
     "Field changes: \\(|\\varepsilon|=NA\\cos\\theta\\,\\frac{\\Delta B}{\\Delta t}\\). Example: 200 turns, side 18 cm, 0 to 0.50 T in 0.80 s: \\(200\\times0.0324\\times0.5/0.8=4.05\\ \\mathrm{V}\\).",
     "لو المجال بيتغير نستخدم \\(NA\\cos\\theta\\,\\frac{\\Delta B}{\\Delta t}\\). مثال المحاضرة ناتجه \\(4.05\\ \\mathrm{V}\\) والسلايد مقربه \\(4.1\\)."
    ],
    [
     "Time asked: \\(\\Delta t=\\frac{NA\\,\\Delta B}{|\\varepsilon|}\\). 500 turns, diameter 10 cm, 0.2 T, 10 kV: \\(7.85\\times10^{-5}\\ \\mathrm{s}\\).",
     "لو طالب الزمن: \\(\\Delta t=\\frac{NA\\,\\Delta B}{|\\varepsilon|}\\)، ومسألة الشيت ناتجها \\(7.85\\times10^{-5}\\ \\mathrm{s}\\)."
    ],
    [
     "B given as a function of t: differentiate first, then put the time. \\(B=0.01t+0.04t^2\\) at 5 s: \\(0.41\\ \\mathrm{T/s}\\), emf 61.8 mV.",
     "لو المجال معادلة نفاضل الأول وبعدها نعوض. مسألة الشيت معدلها \\(0.41\\ \\mathrm{T/s}\\) والناتج \\(61.8\\ \\mathrm{mV}\\)."
    ],
    [
     "Flip by 180°: \\(|\\varepsilon|=\\frac{2NBA}{\\Delta t}\\). Current: \\(I=|\\varepsilon|/R\\).",
     "قلب الملف 180 درجة يدي \\(\\frac{2NBA}{\\Delta t}\\)، والتيار دايما \\(|\\varepsilon|/R\\)."
    ],
    [
     "Length of a square coil's wire: find the side \\(\\ell\\) from \\(|\\varepsilon|=\\frac{N\\ell^2\\Delta B\\cos\\theta}{\\Delta t}\\), then \\(4\\ell N\\). Sheet 8: 1.36 m, 272 m.",
     "طول سلك الملف المربع: نطلع الضلع من القانون وبعدها \\(4\\ell N\\). ناتج الشيت \\(272\\ \\mathrm{m}\\)."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Motional emf and inductance (book)",
   "ar_h": "الـ emf الحركية والـ inductance (من الكتاب)",
   "pts": [
    [
     "\\(|\\varepsilon|=B\\ell v\\), \\(I=B\\ell v/R\\). Example: 2.5 T, 1.2 m, 2 m/s, 6 Ω: 6 V and 1 A.",
     "القانون \\(B\\ell v\\) وبعده التيار بالقسمة على المقاومة. مثال: \\(2.5\\times1.2\\times2=6\\ \\mathrm{V}\\) على 6 أوم بأمبير واحد."
    ],
    [
     "\\(\\varepsilon_L=-L\\frac{dI}{dt}\\). Unit: henry = V·s/A. Steady current: zero emf. Example: 3 mH, 0.2 to 1.5 A in 0.2 s: 19.5 mV.",
     "الحث الذاتي \\(\\varepsilon_L=-L\\frac{dI}{dt}\\)، والتيار الثابت يدي صفر. مثال الكتاب ناتجه \\(19.5\\ \\mathrm{mV}\\)."
    ],
    [
     "\\(L=\\frac{N\\Phi_B}{I}=\\frac{\\mu_0N^2A}{\\ell}\\): geometry only, not the current. Example: 300 turns, 25 cm, 4 cm²: 0.181 mH.",
     "الـ L من الشكل بس مش من التيار: \\(\\frac{\\mu_0N^2A}{\\ell}\\)، ومثال الكتاب \\(0.181\\ \\mathrm{mH}\\)."
    ],
    [
     "Series: add (same current). Parallel: reciprocals (same voltage). Example: \\(12+10+20=42\\), with 7 in parallel 6, then \\(+8+4=18\\ \\mathrm{H}\\).",
     "التوالي جمع والتوازي مقلوبات زي المقاومات. مثال الكتاب: 42 مع 7 على التوازي بـ 6، زائد 8 و 4 يبقى 18 هنري."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Wording of Faraday's law, in every paper.</b> \"rate of change of the magnetic <b>field</b>\": False (Exam January 2022/23, 2023/24, 2024/25). \"rate of change of the magnetic <b>flux</b>\": True (Exam January 2025/26) and the right choice (Exam August 2022/23).",
     "نص قانون فاراداي جه في كل الامتحانات: كلمة field يبقى False في تلات امتحانات يناير، وكلمة flux هي الصح في يناير 2025/26 وأغسطس 2022/23."
    ],
    [
     "<b>Statement of Lenz's law</b>: True or False (Exam January 2024/25), choose the name of the law (Exam January 2023/24).",
     "نص قانون لنز جه صح وغلط في يناير 2024/25، واختيار اسم القانون في يناير 2023/24."
    ],
    [
     "<b>The rate of change of the field quadruples:</b> the emf also quadruples, it does not double (Exam January 2023/24, August 2022/23).",
     "معدل تغير المجال بقى 4 أضعاف يبقى الـ emf كمان 4 أضعاف مش الضعف، وجه في يناير 2023/24 وأغسطس 2022/23."
    ],
    [
     "<b>Problems:</b> time to reduce the field, \\(7.85\\times10^{-5}\\ \\mathrm{s}\\) (Exam January 2025/26); current in one loop, 0.8 mA (Exam January 2023/24); 300 turns of side 12 cm, 2.88 V (Exam August 2022/23); wire length, 272 m (Exam January 2022/23).",
     "المسائل: الزمن \\(7.85\\times10^{-5}\\ \\mathrm{s}\\) في يناير 2025/26، وتيار اللفة \\(0.8\\ \\mathrm{mA}\\) في يناير 2023/24، وملف 300 لفة \\(2.88\\ \\mathrm{V}\\) في أغسطس 2022/23، وطول السلك \\(272\\ \\mathrm{m}\\) في يناير 2022/23."
    ],
    [
     "Motional emf and inductance were not asked in any of the five papers. They are in the book, so learn the formulas after the Faraday problems.",
     "الـ emf الحركية والـ inductance مجوش في أي امتحان من الخمسة، بس موجودين في الكتاب، فذاكر قوانينهم بعد مسائل فاراداي."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "The wave in one look",
   "ar_h": "الموجة في نظرة واحدة",
   "pts": [
    [
     "Created by the <b>vibration of an electric charge</b>. Fields E and B are perpendicular to each other and to the motion: a <b>transverse</b> wave that needs <b>no medium</b>.",
     "بتتولد من <b>اهتزاز شحنة كهربية</b>، والمجالين عموديين على بعض وعلى الحركة، يعني <b>مستعرضة</b> ومش محتاجة وسط."
    ],
    [
     "\\(E=E_{max}\\cos(kx-\\omega t)\\) and \\(B=B_{max}\\cos(kx-\\omega t)\\).",
     "المعادلتين نفس الـ cos: \\(E=E_{max}\\cos(kx-\\omega t)\\) و\\(B=B_{max}\\cos(kx-\\omega t)\\)."
    ],
    [
     "In the lecture: E along y, B along z, motion along +x. The direction of \\(\\vec E\\times\\vec B\\) is the direction of propagation.",
     "في المحاضرة الكهربي على y والمغناطيسي على z والحركة على x. واتجاه \\(\\vec E\\times\\vec B\\) هو اتجاه الانتشار."
    ],
    [
     "It carries energy and momentum, so it exerts pressure on a surface.",
     "الموجة شايلة طاقة وكمية حركة، عشان كده بتضغط على السطح."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "The relations to memorise",
   "ar_h": "العلاقات اللي لازم تتحفظ",
   "pts": [
    [
     "\\(k=\\frac{2\\pi}{\\lambda}\\), \\(\\omega=2\\pi f\\), \\(T=\\frac1f\\).",
     "الأساسيات التلاتة: \\(k=\\frac{2\\pi}{\\lambda}\\) و\\(\\omega=2\\pi f\\) و\\(T=\\frac1f\\)."
    ],
    [
     "\\(c=\\frac{\\omega}{k}=\\lambda f=\\frac{1}{\\sqrt{\\varepsilon_0\\mu_0}}=3\\times10^8\\ \\mathrm{m/s}\\).",
     "السرعة ليها 3 صور: \\(c=\\frac{\\omega}{k}=\\lambda f=\\frac{1}{\\sqrt{\\varepsilon_0\\mu_0}}\\)."
    ],
    [
     "\\(\\frac{E_{max}}{B_{max}}=c\\), so \\(B_{max}=\\frac{E_{max}}{c}\\) (very small) and it does not depend on the frequency.",
     "نسبة المجالين \\(\\frac{E_{max}}{B_{max}}=c\\)، فالمغناطيسي رقم صغير جدا، والتردد مالوش دعوة."
    ],
    [
     "kHz is \\(10^3\\), MHz is \\(10^6\\), GHz is \\(10^9\\) Hz.",
     "الكيلو \\(10^3\\) والميجا \\(10^6\\) والجيجا \\(10^9\\) هرتز."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "The full wave problem, step by step",
   "ar_h": "مسألة الموجة الكاملة خطوة خطوة",
   "pts": [
    [
     "Example: \\(f=50\\ \\mathrm{MHz}\\), \\(E_{max}=600\\ \\mathrm{V/m}\\), along +x. First \\[\\lambda=\\frac{3\\times10^8}{50\\times10^6}=6.0\\ \\mathrm{m}\\] \\[T=\\frac1f=2.0\\times10^{-8}\\ \\mathrm{s}\\]",
     "مثال: التردد \\(50\\ \\mathrm{MHz}\\) والمجال \\(600\\ \\mathrm{V/m}\\) على x. الأول: \\[\\lambda=\\frac{3\\times10^8}{50\\times10^6}=6.0\\ \\mathrm{m}\\] \\[T=\\frac1f=2.0\\times10^{-8}\\ \\mathrm{s}\\]"
    ],
    [
     "Then \\[B_{max}=\\frac{600}{3\\times10^8}=2.0\\times10^{-6}\\ \\mathrm{T}\\] \\[\\omega=2\\pi f=3.14\\times10^8\\ \\mathrm{rad/s}\\] \\[k=\\frac{2\\pi}{6.0}=1.05\\ \\mathrm{rad/m}\\]",
     "بعد كده: \\[B_{max}=\\frac{600}{3\\times10^8}=2.0\\times10^{-6}\\ \\mathrm{T}\\] \\[\\omega=2\\pi f=3.14\\times10^8\\ \\mathrm{rad/s}\\] \\[k=\\frac{2\\pi}{6.0}=1.05\\ \\mathrm{rad/m}\\]"
    ],
    [
     "Last, write both fields: \\[E_y=600\\cos(1.05x-3.14\\times10^8t)\\] \\[B_z=2.0\\times10^{-6}\\cos(1.05x-3.14\\times10^8t)\\]",
     "في الآخر نكتب المجالين: \\[E_y=600\\cos(1.05x-3.14\\times10^8t)\\] \\[B_z=2.0\\times10^{-6}\\cos(1.05x-3.14\\times10^8t)\\]"
    ],
    [
     "If the equation is given, go backwards: amplitude before cos, k in front of x, then \\(\\lambda=\\frac{2\\pi}{k}\\), \\(f=\\frac c\\lambda\\), \\(\\omega=ck\\).",
     "لو المعادلة هي المعطى امشي بالعكس: القيمة العظمى قبل الـ cos، و\\(k\\) قبل x، وبعدين \\(\\lambda=\\frac{2\\pi}{k}\\) و\\(f=\\frac c\\lambda\\) و\\(\\omega=ck\\)."
    ],
    [
     "If E points along \\(-y\\) while the wave moves along +x, then B points along \\(-z\\) (Sheet 10, question 3).",
     "لو الكهربي على y السالب والموجة ماشية x الموجب، يبقى المغناطيسي على z السالب (سؤال 3 في الشيت)."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Energy and pressure (book only)",
   "ar_h": "الطاقة والضغط (من الكتاب بس)",
   "pts": [
    [
     "Poynting vector \\(\\vec S=\\frac{1}{\\mu_0}\\vec E\\times\\vec B\\), in \\(\\mathrm{W/m^2}\\). Its average is the intensity \\(I=\\frac{E_{max}B_{max}}{2\\mu_0}=\\frac{E_{max}^2}{2\\mu_0c}\\).",
     "الـ Poynting vector هو \\(\\vec S=\\frac{1}{\\mu_0}\\vec E\\times\\vec B\\)، ومتوسطه هو الشدة \\(I=\\frac{E_{max}^2}{2\\mu_0c}\\)."
    ],
    [
     "\\(I=\\frac{power}{area}\\): \\(4\\pi r^2\\) for an isotropic source, \\(\\pi r^2\\) for a beam. Example: 100 W at 10 m gives \\(0.080\\ \\mathrm{W/m^2}\\).",
     "الشدة قدرة على مساحة: كرة \\(4\\pi r^2\\) للمصدر المنتظم، ودايرة \\(\\pi r^2\\) للشعاع. مثال: 100 وات على بعد 10 متر تدي \\(0.080\\ \\mathrm{W/m^2}\\)."
    ],
    [
     "Momentum: \\(p=\\frac Uc\\) absorbed, \\(\\frac{2U}{c}\\) reflected. Pressure: \\(P=\\alpha\\frac{\\bar S}{c}\\), with \\(\\alpha=1\\) absorbed and \\(\\alpha=2\\) reflected. Example: \\(25\\ \\mathrm{W/m^2}\\) absorbed gives \\(8.33\\times10^{-8}\\ \\mathrm{N/m^2}\\).",
     "كمية الحركة \\(\\frac Uc\\) للامتصاص والضعف للانعكاس. والضغط \\(P=\\alpha\\frac{\\bar S}{c}\\). مثال: شدة \\(25\\ \\mathrm{W/m^2}\\) اتمصت تدي \\(8.33\\times10^{-8}\\ \\mathrm{N/m^2}\\)."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Mistakes that lose marks",
   "ar_h": "غلطات بتضيع درجات",
   "pts": [
    [
     "Putting f in front of t in place of \\(\\omega=2\\pi f\\), or \\(1/\\lambda\\) in front of x in place of \\(k=2\\pi/\\lambda\\).",
     "تحط \\(f\\) قبل t بدل \\(\\omega=2\\pi f\\)، أو \\(1/\\lambda\\) قبل x بدل \\(k=2\\pi/\\lambda\\)."
    ],
    [
     "Multiplying by c to get B. Divide: the magnetic amplitude in tesla must come out 300 million times smaller than the electric amplitude in V/m.",
     "تضرب في سرعة الضوء عشان تجيب المغناطيسي. الصح القسمة، والرقم بالتسلا لازم يطلع أصغر 300 مليون مرة من رقم الكهربي."
    ],
    [
     "Forgetting to change MHz, GHz or cm, using the diameter as the radius, or forgetting the 2 in the average intensity.",
     "تنسى تحول الميجا والجيجا والسنتي، أو تستخدم القطر مكان نص القطر، أو تنسى الـ 2 في الشدة."
    ],
    [
     "‡ Question bank Q96 prints \\(k=3\\times10^{-3}\\), which gives \\(\\omega=9\\times10^5\\ \\mathrm{rad/s}\\). The key \\(9\\times10^{14}\\) needs \\(k=3\\times10^6\\).",
     "‡ سؤال 96 في البنك مطبوع فيه \\(k=3\\times10^{-3}\\) وده يدي \\(\\omega=9\\times10^5\\ \\mathrm{rad/s}\\)، وإجابة البنك \\(9\\times10^{14}\\) محتاجة \\(k=3\\times10^6\\)."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "A long wave problem in four of the five papers. Read \\(E_y=100\\cos(1\\times10^7x-\\omega t)\\) and find \\(B_{max}\\), \\(\\lambda\\), f (Exam 2024/25), and also the expression of B (Exam 2023/24).",
     "مسألة موجة طويلة في 4 امتحانات من 5. اقرا المعادلة \\(E_y=100\\cos(1\\times10^7x-\\omega t)\\) وهات \\(B_{max}\\) و\\(\\lambda\\) و\\(f\\) (امتحان 2024/25)، ومعاهم معادلة المغناطيسي (امتحان 2023/24)."
    ],
    [
     "Example 10.1 with new numbers, 30 MHz and 550 N/C (Exam August 2022/23): \\(\\lambda=10\\ \\mathrm{m}\\), \\(B_{max}=1.83\\times10^{-6}\\ \\mathrm{T}\\).",
     "مثال 10.1 بأرقام جديدة، \\(30\\ \\mathrm{MHz}\\) و\\(550\\ \\mathrm{N/C}\\) (امتحان أغسطس 2022/23): \\(\\lambda=10\\ \\mathrm{m}\\) و\\(B_{max}=1.83\\times10^{-6}\\ \\mathrm{T}\\)."
    ],
    [
     "Sheet 10 question 2 with new numbers, 6 GHz and 500 V/m (Exam January 2022/23): write E and B with \\(k=126\\ \\mathrm{rad/m}\\) and \\(\\omega=3.77\\times10^{10}\\ \\mathrm{rad/s}\\).",
     "سؤال 2 في الشيت بأرقام جديدة، \\(6\\ \\mathrm{GHz}\\) و\\(500\\ \\mathrm{V/m}\\) (امتحان يناير 2022/23): اكتب المعادلتين بـ \\(k=126\\ \\mathrm{rad/m}\\) و\\(\\omega=3.77\\times10^{10}\\ \\mathrm{rad/s}\\)."
    ],
    [
     "Short items from the bank: the ratio E/B is the speed of light (Exam 2024/25, Exam August 2022/23), \\(\\vec E\\times\\vec B\\) gives the direction of propagation (Exam August 2022/23), and 300 m is 1 MHz (Exam January 2022/23).",
     "أسئلة قصيرة من البنك: نسبة المجالين هي سرعة الضوء (امتحان 2024/25 وأغسطس 2022/23)، واتجاه \\(\\vec E\\times\\vec B\\) هو اتجاه الانتشار (أغسطس 2022/23)، و300 متر يعني \\(1\\ \\mathrm{MHz}\\) (يناير 2022/23)."
    ],
    [
     "Exam January 2025/26 had no question from this lecture. No paper so far asked intensity or radiation pressure.",
     "امتحان يناير 2025/26 مجاش فيه ولا سؤال من المحاضرة دي. ومفيش امتحان لحد دلوقتي سأل في الشدة أو ضغط الإشعاع."
    ]
   ]
  }
 ]
};
