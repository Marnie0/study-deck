// Midterm scope and exam-focused summary for phy: English and Egyptian Arabic per point. Merged by build.mjs.
window.MIDTERM = window.MIDTERM || {};
MIDTERM.phy = {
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
  }
 ]
};
