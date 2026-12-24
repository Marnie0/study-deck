// Final-exam revision for cg: every lecture, exam-focused summary in English and Egyptian Arabic per point. Merged by build.mjs.
window.FINAL = window.FINAL || {};
FINAL.cg = {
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
   "h": "Definitions to write word for word",
   "ar_h": "تعريفات تتكتب بالنص",
   "pts": [
    [
     "<b>Computer graphics</b>: any use of computers to create and manipulate images.",
     "تعريف المادة: استخدام الكمبيوتر لعمل الصور والتعديل فيها."
    ],
    [
     "<b>Imaging</b>: 2D image. <b>Modeling</b>: 3D object. <b>Rendering</b>: 2D images from 3D models. <b>Animation</b>: changes of objects over time.",
     "المهام الأربعة: صورة، جسم، تحويل الجسم لصورة، تغير مع الزمن."
    ],
    [
     "<b>Rasterization</b>: converts the vertex information output by the geometry pipeline into pixel information needed by the video display.",
     "الـ rasterization: من vertices لـ pixels."
    ],
    [
     "<b>Aliasing</b>: distortion artifacts when a high-resolution signal is represented at a lower resolution. <b>Anti-aliasing</b> removes it.",
     "الـ aliasing تشوه بسبب دقة أقل، والـ anti-aliasing بيشيله."
    ],
    [
     "<b>Frame buffer</b>: an array of computer memory used to store an image to be displayed.",
     "الـ frame buffer ذاكرة الصورة المعروضة."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "The pipeline in one look",
   "ar_h": "الـ pipeline في نظرة",
   "pts": [
    [
     "<b>Application</b> (CPU, software): reads the geometry database and the user input, changes the view or scene.",
     "المرحلة الأولى على الـ CPU: قراية البيانات والدخل."
    ],
    [
     "<b>Geometry</b>: loaded models, model transformation, viewing, hidden surface elimination, shading.",
     "المرحلة التانية: مكان الجسم، والكاميرا، والمستخبي، والألوان."
    ],
    [
     "<b>Rasterization</b>: sampling, texture mapping, image composition, quantization, framebuffer / display.",
     "المرحلة التالتة: من pixels لحد الشاشة."
    ],
    [
     "<b>Spaces</b>: Model, World, View, NDC, Display.",
     "محطات الإحداثيات خمسة بالترتيب ده."
    ],
    [
     "<b>Shading</b>: constant = own colour only. Flat = own colour + lighting, one colour for one face.",
     "الـ constant لون الجسم بس، والـ flat معاه الإضاءة ولون لكل وش."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Lists and one short example",
   "ar_h": "قوايم ومثال صغير",
   "pts": [
    [
     "<b>Six applications</b>: entertainment, medical imaging, CAD, scientific visualisation, simulation, virtual reality.",
     "التطبيقات الستة بترتيب السلايد."
    ],
    [
     "<b>Passive</b>: only watching (screen saver). <b>Interactive</b>: an input device such as a mouse.",
     "الفرق بين الاتنين هو جهاز الإدخال."
    ],
    [
     "<b>Building blocks</b>: vertex (3D point), edge (two vertices), polygon (connected vertices), mesh (connected polygons).",
     "مكونات الشكل من الصغير للكبير."
    ],
    [
     "<b>Example</b>: a 512 x 512 screen needs a frame buffer of 512 x 512 = 262,144 elements.",
     "مثال: اضرب العرض في الطول تطلع عدد العناصر."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>What is the graphics pipeline?</b> A sequence of stages that process 3D models to produce a 2D image (Exam 2025/26).",
     "امتحان 2025/26 سأل عن معنى الـ pipeline. الفخ هو الاختيار اللي بيبدأ من ‎2D لـ ‎3D."
    ],
    [
     "<b>Frame buffer</b> as a definition or MCQ: the memory area that stores the displayed image (Midterm 2022/23, Midterm 2023/24, Midterm Summer 2023/24).",
     "الـ frame buffer جه تعريف واختياري في الميدترم، والإجابة دايمًا ذاكرة الصورة."
    ],
    [
     "<b>MCQ sheet of the doctors</b>: the goal of CG (all of the above), raster against vector, the rasterizer, the framebuffer, 2D and 3D points.",
     "شيت الـ MCQ بتاع الدكاترة فيه سبع أسئلة من المحاضرة دي، وكلها محلولة في الـ quiz."
    ],
    [
     "<b>Sheet 1</b>: the four definitions, applications, passive against interactive, the pipeline drawing with rasterization.",
     "شيت 1 كله من المحاضرة: التعريفات، والتطبيقات، والمقارنة، ورسمة الـ pipeline."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Definitions to write word for word",
   "ar_h": "تعريفات تتكتب بالنص",
   "pts": [
    [
     "<b>Pixel</b>: the smallest addressable unit on the display surface. <b>Image</b>: a 2D array of pixels with color coding.",
     "الـ pixel أصغر وحدة ليها عنوان، والـ image مصفوفة ‎2D منها."
    ],
    [
     "<b>Resolution</b>: the number of points on the screen; higher means sharper but more memory. <b>Depth</b>: bits per pixel.",
     "الـ resolution عدد النقط، والـ depth عدد الـ bits لكل نقطة."
    ],
    [
     "<b>Refresh rate</b>: the rate at which the picture is redrawn (30-60 times per second).",
     "الـ refresh rate معدل إعادة رسم الصورة."
    ],
    [
     "<b>Phosphor persistence</b>: the time for the emitted light to decay to <b>one-tenth</b>. Low persistence needs a higher refresh rate.",
     "الـ persistence زمن الوصول لعُشر الشدة، مش النص ولا العُشرين."
    ],
    [
     "<b>Frame buffer</b>: the memory area that stores the image being displayed.",
     "الـ frame buffer ذاكرة الصورة المعروضة."
    ],
    [
     "<b>Raster system</b>: the beam is swept one row at a time from top to bottom; each row is a scan line.",
     "الـ raster system الشعاع بيمشي صف صف من فوق لتحت."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Devices and the CRT",
   "ar_h": "الأجهزة والـ CRT",
   "pts": [
    [
     "<b>Analog input</b>: track ball, joystick, mouse, scanner (need A/D). <b>Digital</b>: keyboard, digitized camera, data glove, touch panel, light pen.",
     "الـ analog محتاج A/D، والـ digital لأ. احفظ 4 مقابل 5."
    ],
    [
     "<b>Hardcopy</b>: permanent (printer, plotter). <b>Softcopy</b>: volatile (monitor).",
     "الـ hardcopy دايم، والـ softcopy مؤقت."
    ],
    [
     "<b>CRT parts</b>: filament (gun), control grid, focusing, deflection, phosphor screen.",
     "مكونات الـ CRT بترتيب الرسمة."
    ],
    [
     "<b>Raster</b>: whole screen, pixels, shaded pictures. <b>Random</b>: only lines, end points stored, less memory.",
     "الـ raster للصور، والـ random للخطوط بس."
    ],
    [
     "<b>Colour</b>: beam penetration (2 layers, 4 colours); shadow mask (3 dots, 3 guns, raster scan).",
     "الـ shadow mask مع الـ raster scan."
    ],
    [
     "<b>Interlacing</b>: even lines, then odd lines, each with half of the raster lines.",
     "الـ interlacing الزوجي وبعده الفردي."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Flat panels: the written question",
   "ar_h": "الـ flat panels: السؤال المقالي",
   "pts": [
    [
     "<b>LCD</b>: polarized light, two glass plates with polarizers at right angles, liquid crystal, rows and columns, voltage gives on-off.",
     "الـ LCD خمس كلمات سر: polarized، لوحين، متعامدين، liquid crystal، جهد."
    ],
    [
     "<b>LED</b>: an array of light emitting diodes with red, green and blue lights; more current gives more light.",
     "الـ LED مصفوفة diodes بتلات ألوان، والتيار بيتحكم في الشدة."
    ],
    [
     "<b>Plasma</b>: discharge excites the gas (He, Xe), UV light, phosphors. Wide angle, but more power.",
     "الـ plasma غاز ثم UV ثم فوسفور."
    ],
    [
     "<b>OLED</b>: electrons and holes recombine in the organic emissive layer and give light; no back light.",
     "الـ OLED اتحاد electrons و holes في طبقة عضوية."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Calculations",
   "ar_h": "حسابات",
   "pts": [
    [
     "<b>Colours</b> = 2<sup>bits</sup>. 24 bits: 256 x 256 x 256 = 16,777,216.",
     "عدد الألوان هو 2 أس عدد الـ bits."
    ],
    [
     "<b>Memory</b> = width x height x depth / 8 bytes. 800 x 600 at 24 bits = 1,440,000 bytes.",
     "الذاكرة: العرض في الطول في الـ bits، وبعدها نقسم على 8."
    ],
    [
     "<b>Gamma (book)</b>: 0.5 with gamma 2 shows 0.25 of the maximum.",
     "مثال الـ gamma: نص تربيع يساوي ربع."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>How does an LED monitor display pictures?</b> (Exam 2025/26, Exam Summer 2023/24, Exam 2022/23). <b>LCD</b> in Exam 2023/24.",
     "السؤال المقالي الثابت في كل فاينل: الـ LED جه 3 مرات، والـ LCD مرة. ذاكر الاتنين."
    ],
    [
     "<b>Definitions</b>: refresh rate, pixel, resolution, image, phosphor persistence, frame buffer (Midterm Summer 2023/24, Midterm 2022/23).",
     "التعريفات سؤال الميدترم المقالي عليه 5 درجات."
    ],
    [
     "<b>MCQs that repeat</b>: shadow mask = raster scan, random scan = line drawing, pixels in the frame buffer, primary output = video monitor, refresh rate = picture redrawn (Exam 2025/26, Midterm 2023/24 with the official key).",
     "أسئلة الـ MCQ بتتكرر كل سنة، والميدترم 2023/24 ليه إجابة رسمية بتأكدها."
    ],
    [
     "<b>Devices</b>: which is not an input device? Impact printers (Exam 2025/26, Exam 2022/23). Sensors for hand and finger motion: data glove (Exam 2022/23).",
     "الطابعة هي اللي مش جهاز إدخال، والحساسات للصوابع هي الـ data glove."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Definitions",
   "ar_h": "التعريفات",
   "pts": [
    [
     "<b>Scan conversion:</b> digitizing a picture definition into a set of pixel-intensity for storage in the frame buffer.",
     "تحويل وصف الصورة لـ pixels تتخزن في الـ frame buffer."
    ],
    [
     "<b>DDA</b> = Digital Differential Analyzer.",
     "احفظ الاختصار بالترتيب: Digital وبعدها Differential وبعدها Analyzer."
    ],
    [
     "Next pixel: horizontal x + 1, vertical y + 1, diagonal both. General: x + 1 and the closest pixel by <b>vertical distance</b> (similar triangles).",
     "الأفقي x، والرأسي y، والقطري الاتنين، والعام زود x واختار الأقرب رأسيًا."
    ],
    [
     "All three algorithms here assume <b>0 ≤ m ≤ 1</b> and x0 &lt; x1. The start pixel comes before the loop; the loop runs dx times.",
     "الشرط: الميل من 0 لـ 1 والبداية على الشمال. أول pixel قبل الـ loop."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "The three algorithms in one view",
   "ar_h": "التلات طرق في نظرة واحدة",
   "pts": [
    [
     "<b>DDA:</b> m = dy/dx; y = y + m; pixel (x, Round(y)) with Round(y) = Floor(0.5 + y).",
     "ضيف الميل، وقرّب للرسم بس، والنص لفوق."
    ],
    [
     "<b>Midpoint:</b> d = dy - dx/2. d &lt; 0: E, d + dy. d ≥ 0: NE, d + dy - dx.",
     "سالب خليك على y، صفر أو موجب اطلع."
    ],
    [
     "<b>Bresenham:</b> P = 2dy - dx. P &lt; 0: y stays, P + 2dy. P ≥ 0: y + 1, P + 2(dy - dx).",
     "نفس الـ midpoint مضروب في 2."
    ],
    [
     "P = 2d, so the pixels are the same. DDA: floating point and rounding, time consuming. Bresenham: integers only, no division, test for zero.",
     "النتيجة واحدة، والفرق في نوع الحساب والسرعة."
    ],
    [
     "d1 &lt; d2 means the lower pixel is nearer, so P<sub>k</sub> is <b>negative</b>.",
     "لو d1 أصغر يبقى P سالبة."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Short worked examples",
   "ar_h": "أمثلة سريعة",
   "pts": [
    [
     "<b>DDA</b> (0,0) to (12,3): m = 0.25, y = 0, 0.25, 0.5, 0.75, 1, ... gives (0,0) (1,0) (2,1) (3,1) (4,1) (5,1) (6,2) (7,2) (8,2) (9,2) (10,3) (11,3) (12,3).",
     "الميل ربع، وعند نص بالظبط نطلع لفوق."
    ],
    [
     "<b>Midpoint</b> (4,8) to (10,12): d = 1, -1, 3, 1, -1, 3 gives (5,9) (6,9) (7,10) (8,11) (9,11) (10,12).",
     "البداية 1، وضيف 4 لو سالب، واطرح 2 لو غير كده."
    ],
    [
     "<b>Bresenham</b> (5,3) to (15,10): P = 4, -2, 12, 6, 0, -6, 8, 2, -4, 10 gives (6,4) (7,4) (8,5) (9,6) (10,7) (11,7) (12,8) (13,9) (14,9) (15,10).",
     "البداية 4، وضيف 14 أو اطرح 6، والصفر بيطلع."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Traps",
   "ar_h": "فخاخ",
   "pts": [
    [
     "Never continue DDA from the rounded y. Keep the .5 in the midpoint d when dx is odd.",
     "كمّل من y الأصلية مش المتقربة، وسيب النص في d."
    ],
    [
     "d = 0 and P = 0 go <b>up</b> (NE). The book code sends d = 0 to E: follow the slides.",
     "الصفر بيطلع لفوق حسب السلايدز."
    ],
    [
     "Checks: last pixel = end point, dx + 1 pixels, exactly dy upward moves.",
     "راجع: النهاية، وعدد الـ pixels، وعدد مرات الطلوع."
    ],
    [
     "Slope &gt; 1: step on y. Falling line: y - 1 with |dy|. Right to left: swap the end points (book and older slides).",
     "خط واقف امشي على y، ونازل انقص y، ومن اليمين بدّل النقطتين."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Pseudo code of one algorithm (5 marks)</b> in every final: DDA (Exam 2025/26), midpoint (Exam Summer 2023/24 and 2022/23), Bresenham (Exam 2023/24).",
     "كل فاينال فيه pseudo code لطريقة من التلاتة، فاحفظهم كلهم."
    ],
    [
     "<b>Trace a line (5 to 10 marks):</b> Bresenham (5,3) to (15,10) (Exam 2025/26); midpoint (4,8) to (10,12) (Exam Summer 2023/24); Bresenham (20,41) to (30,44) (Exam 2023/24); DDA (4,3) to (14,10) (Exam 2022/23).",
     "سؤال تتبع ثابت، وساعات مطلوب معاه رسم."
    ],
    [
     "<b>Midterms:</b> DDA (0,0) to (12,3) and midpoint (36,42) to (47,51), again and again (Midterm 2022/23, 2023/24 and summer 2023/24).",
     "الميدتيرم بيكرر نفس الخطين دول."
    ],
    [
     "<b>Compare DDA and midpoint</b>: ideas, equations, accuracy, 3 marks (Exam 2022/23).",
     "مقارنة بالتلات عناوين دي."
    ],
    [
     "<b>MCQ in the finals:</b> the definition of scan conversion and the expansion of DDA (all four finals), the sign of P when d1 &lt; d2 (three of them); also the disadvantage of DDA, time consuming (Exam 2022/23).",
     "أسئلة الاختيارات الثابتة: التعريف، والاختصار، وإشارة P، وعيب الـ DDA."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Drawing a circle",
   "ar_h": "رسم الدايرة",
   "pts": [
    [
     "<b>Version 1:</b> y = sqrt(R<sup>2</sup> - x<sup>2</sup>), x from -R to R, two pixels per x. <b>Version 2:</b> (R cos θ, R sin θ), θ from 0 to 360.",
     "الأولى بالجذر والتانية بالزاوية."
    ],
    [
     "Both need <b>massive floating-point computation</b>; version 1 also leaves gaps at the sides.",
     "الاتنين حسابهم تقيل، والأولى فيها فراغات."
    ],
    [
     "<b>F(x, y) = x<sup>2</sup> + y<sup>2</sup> - R<sup>2</sup></b>: 0 on, negative inside, positive outside.",
     "صفر على الدايرة، سالب جوه، موجب بره."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Midpoint circle",
   "ar_h": "الـ Midpoint circle",
   "pts": [
    [
     "Start (0, r), <b>d = 5/4 - r</b>, repeat while x &lt; y.",
     "ابدأ من فوق وقف عند خط 45."
    ],
    [
     "<b>d ≤ 0: E</b>, d + 2x + 3. <b>d &gt; 0: SE</b>, y - 1, d + 2x - 2y + 5. Use the <b>old</b> x and y.",
     "سالب يمين، موجب يمين وتحت، وبالقيم القديمة."
    ],
    [
     "<b>Example r = 6:</b> d = -4.75, -1.75, 3.25, 0.25 gives (0,6) (1,6) (2,6) (3,5) (4,4). The slide's (2,5) is wrong ‡.",
     "مسألة الشيت. نقطة السلايد التانية غلط، الصح (2,6). ‡"
    ],
    [
     "Then use <b>eight-way symmetry</b>: change signs, exchange x and y. ‡",
     "كمّل الدايرة بتبديل الإشارات والأماكن. ‡"
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Region filling",
   "ar_h": "ملء المناطق",
   "pts": [
    [
     "<b>Region filling:</b> a process of coloring in a definite area or region. Rectangle: two nested loops.",
     "تلوين منطقة محددة، والمستطيل بـ loop جوه loop."
    ],
    [
     "<b>Scan line:</b> intersections, sort by x, fill between pairs (draw when the parity is odd).",
     "تقاطعات، ترتيب، وتلوين كل زوج."
    ],
    [
     "<b>Example</b> y = 8: 2, 4.5, 8.5, 13: fill 2 to 4 and 9 to 12.",
     "لوّن بين الأول والتاني وبين التالت والرابع."
    ],
    [
     "<b>Edge coherence:</b> x<sub>i+1</sub> = x<sub>i</sub> + 1/m.",
     "ضيف مقلوب الميل كل صف."
    ],
    [
     "<b>Flood fill:</b> start from the seed, inspect the surrounding 8 pixels, repeat until the region is filled.",
     "ابدأ من الـ seed وانتشر."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "From the book",
   "ar_h": "من الكتاب",
   "pts": [
    [
     "Storage formats: image only, display memory, compressed memory, information.",
     "أربع طرق للتخزين."
    ],
    [
     "A character = ASCII byte + attribute byte (blink 1, background 3, intensity 1, foreground 3 bits).",
     "الحرف 2 bytes: الكود والشكل."
    ],
    [
     "Six functions: set the graphic mode, clear the screen, draw primitives, fill areas, put text, return to text mode.",
     "ست وظائف أساسية، احفظهم بالترتيب."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Likely questions",
   "ar_h": "أسئلة متوقعة",
   "pts": [
    [
     "<b>No past paper that we have asks this lecture.</b> The line algorithms of Lecture 3 come every time.",
     "مفيش امتحان عندنا جاب من المحاضرة دي. ركز على الخطوط الأول."
    ],
    [
     "Sheet 3 asks for the steps of the midpoint circle algorithm and the trace for radius 6, so these two are the most likely.",
     "الشيت طالب خطوات الـ midpoint circle وتتبع نصف قطر 6، فدول الأقرب ييجوا."
    ],
    [
     "MCQ sheet: the function used in the midpoint method is x<sup>2</sup> + y<sup>2</sup> - r<sup>2</sup>.",
     "سؤال الـ MCQ: دالة الدايرة بجمع المربعين وطرح مربع نصف القطر."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "The basic matrices",
   "ar_h": "المصفوفات الأساسية",
   "pts": [
    [
     "<b>Translation</b> adds: x + tx, y + ty. Straight-line path. \\[\\begin{bmatrix}1&0&t_x\\\\0&1&t_y\\\\0&0&1\\end{bmatrix}\\]",
     "الـ translation جمع في خط مستقيم، والمسافات في العمود الأخير. \\[\\begin{bmatrix}1&0&t_x\\\\0&1&t_y\\\\0&0&1\\end{bmatrix}\\]"
    ],
    [
     "<b>Scaling</b> multiplies: x·sx, y·sy. Changes the size. \\[\\begin{bmatrix}s_x&0&0\\\\0&s_y&0\\\\0&0&1\\end{bmatrix}\\]",
     "الـ scaling ضرب وبيغير الحجم، والعوامل على القطر. \\[\\begin{bmatrix}s_x&0&0\\\\0&s_y&0\\\\0&0&1\\end{bmatrix}\\]"
    ],
    [
     "<b>Rotation</b> along a circular path, positive is counterclockwise. \\[\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0\\\\\\sin\\theta&\\cos\\theta&0\\\\0&0&1\\end{bmatrix}\\]",
     "الـ rotation مسار دايري، والموجب عكس عقارب الساعة، والسالب فوق. \\[\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0\\\\\\sin\\theta&\\cos\\theta&0\\\\0&0&1\\end{bmatrix}\\]"
    ],
    [
     "<b>Find the matrix from two points</b>: translation = new minus old, scaling = new divided by old. P(3,2) to Q(5,5): T(2,3). P(6,2) to Q(3,4): S(0.5, 2).",
     "لو مديلك نقطة قبل وبعد: في الـ translation اطرح، وفي الـ scaling اقسم."
    ],
    [
     "<b>Homogeneous coordinates</b>: (x, y, 1) with 3×3 matrices, so that translation is also a multiplication.",
     "الـ homogeneous coordinates بتزود 1 عشان الـ translation يبقى ضرب."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Reflection and shearing",
   "ar_h": "الـ Reflection والـ Shearing",
   "pts": [
    [
     "<b>Reflection</b> = mirror image, rotating by 180° about the axis. x axis: (x, -y). y axis: (-x, y). Origin: (-x, -y). Line y = x: (y, x).",
     "الـ reflection صورة مراية بـ 180 درجة. حوالين محور x اقلب y، وحوالين محور y اقلب x، وحوالين \\(y=x\\) بدلهم."
    ],
    [
     "The matrix for y = 0 has six zeros, two 1s and one -1.",
     "مصفوفة الانعكاس حوالين \\(y=0\\) فيها 6 أصفار."
    ],
    [
     "<b>Shear</b> in x: x' = x + shx·y. In y: y' = y + shy·x. Three 1s on the diagonal, determinant 1, area stays. Also termed skewing. ‡",
     "الـ shear في x بيزود على x مقدار من y. القطر 3 خانات بواحد والمساحة ثابتة، واسمه skewing ‡."
    ],
    [
     "Example: unit square, shear x by 2: (0,1) goes to (2,1) and (1,1) goes to (3,1).",
     "مثال المربع مع shear بـ 2: الضلع اللي فوق بس هو اللي بيتزحلق."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Sequences and pivot rotation",
   "ar_h": "السلاسل واللف حوالين نقطة",
   "pts": [
    [
     "The <b>first</b> transformation stands at the <b>far right</b>. Multiplication is associative, not commutative. In a printed list of steps follow the <b>arrows of the figure</b>: Sheet 4 prints the product (last name first), Final 2023/2024 prints the time order (first name first). Both start with T(2,0).",
     "أول عملية <b>أقصى اليمين</b>، والترتيب بيفرق. ولو السلسلة مكتوبة أسماء، امشي ورا <b>أسهم الرسمة</b>: الشيت كاتبها بترتيب الضرب، وفاينال <bdi dir=\"ltr\">2023/2024</bdi> كاتبها بترتيب التنفيذ، والاتنين بيبدأوا بـ \\(T(2,0)\\)."
    ],
    [
     "Translations add, scales multiply, rotations add.",
     "النقل بيتجمع والـ scaling بيتضرب والزوايا بتتجمع."
    ],
    [
     "<b>Pivot rotation</b>: to the origin, rotate, back. \\[M=T(x_r,y_r)R(\\theta)T(-x_r,-y_r)\\] \\[\\footnotesize \\begin{bmatrix}\\cos\\theta&-\\sin\\theta&x_r \\,(1-\\cos\\theta)+y_r \\,\\sin\\theta\\\\\\sin\\theta&\\cos\\theta&y_r \\,(1-\\cos\\theta)-x_r \\,\\sin\\theta\\\\0&0&1\\end{bmatrix}\\]",
     "اللف حوالين نقطة: ودي للـ origin، لف، رجع. \\[M=T(x_r,y_r)R(\\theta)T(-x_r,-y_r)\\]"
    ],
    [
     "<b>Example</b>: (2,2) by 90°. \\[M=\\begin{bmatrix}0&-1&4\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\] Check: the pivot does not move.",
     "المثال المشهور \\((2,2)\\) بـ \\(90^\\circ\\): \\[M=\\begin{bmatrix}0&-1&4\\\\1&0&0\\\\0&0&1\\end{bmatrix}\\] وراجع إن الـ pivot ثابت."
    ],
    [
     "<b>Scaling about a fixed point</b>: the same three steps with S in the middle; last column xf(1 - sx), yf(1 - sy).",
     "الـ scaling حوالين نقطة نفس الخطوات بس S في النص."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Pivot rotation, 10 marks</b>: triangle around (xr, yr) by θ (Final 2025/2026); line around (2,2) by 90° (Final Summer 2023/2024). Write the steps in words and then the matrices.",
     "سؤال الـ pivot بـ 10 درجات: مثلث حوالين \\((x_r,y_r)\\) في فاينال <bdi dir=\"ltr\">2025/2026</bdi>، وخط حوالين \\((2,2)\\) في فاينال صيف <bdi dir=\"ltr\">2023/2024</bdi>. اكتب الخطوات بالكلام وبعدها المصفوفات."
    ],
    [
     "<b>Sequence on the unit square, 9 marks</b>: T(2,0), R(90), T(0,1), draw three positions (Final 2023/2024). The sheet has a fourth step.",
     "سلسلة المربع بـ 9 درجات في فاينال <bdi dir=\"ltr\">2023/2024</bdi>، ارسم التلات مواضع واكتب المصفوفات. الشيت فيه خطوة رابعة."
    ],
    [
     "<b>Matrix from a drawing, 6 marks</b>: rotate 60°, translate (2,2), shear-x 2, scale (2,2) (Final 2022/2023).",
     "اكتب المصفوفة من الرسمة بـ 6 درجات في فاينال <bdi dir=\"ltr\">2022/2023</bdi>."
    ],
    [
     "<b>Midterm Summer 2023/2024, 5 marks</b>: the scale matrix from P(6,2) to Q(3,4), or the translation matrix from P(3,2) to Q(5,5).",
     "ميدترم صيف <bdi dir=\"ltr\">2023/2024</bdi> بـ 5 درجات: هات مصفوفة الـ scale أو الـ translation من نقطتين."
    ],
    [
     "<b>MCQs in every final</b>: straight line path; scaling alters the size; the 3×3 shear has three 1s; the basic transformations are all three.",
     "اختياري كل فاينال: الـ translation خط مستقيم، الـ scaling بيغير الحجم، الـ shear فيه 3 خانات بواحد، والأساسيات التلاتة كلهم."
    ],
    [
     "<b>MCQs in some finals</b>: reflection rotates by 180 degrees (three finals); the rotated point in polar form; a rotation needs the angle θ; the y = 0 reflection has six zeros; mirror image = reflection; shearing = skewing.",
     "اختياري بييجي ساعات: الـ reflection بـ 180 درجة (في تلات فاينالات)، والنقطة بالـ polar بعد اللف، والـ rotation محتاج الزاوية، والـ reflection حوالين \\(y=0\\) فيه 6 أصفار، والـ shearing هو skewing."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "The 4 × 4 matrices",
   "ar_h": "المصفوفات 4 في 4",
   "pts": [
    [
     "3D = 2D plus z. A point is (x, y, z, 1) and matrices are 4×4 with last row 0 0 0 1.",
     "الـ ‎3D هو الـ ‎2D وزيادة z، والنقطة 4 أرقام والمصفوفة \\(4\\times4\\)."
    ],
    [
     "<b>Translation</b>: add, distances in the last column. P(5,7,3) with T(-2,-1,3) gives (3,6,6).",
     "الـ translation جمع: \\((5,7,3)\\) مع \\((-2,-1,3)\\) بتدي \\((3,6,6)\\)."
    ],
    [
     "<b>Scaling</b>: factors on the diagonal. About a fixed point the last column is (1 - s) times the point.",
     "الـ scaling على القطر، وحوالين نقطة ثابتة العمود الأخير هو النقطة في (1 ناقص العامل)."
    ],
    [
     "<b>Shear</b> w.r.t. an axis: that coordinate stays; the other two add a multiple of it (factors in its column).",
     "الـ shear بالنسبة لمحور: إحداثي المحور ثابت والتانيين بياخدوا منه."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Rotation and reflection: find the missing letter",
   "ar_h": "اللف والانعكاس: دور على الحرف الناقص",
   "pts": [
    [
     "<b>x-y plane</b> = about <b>z</b>. \\[R_z=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]",
     "الـ x-y plane يعني حوالين z: \\[R_z=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]"
    ],
    [
     "<b>y-z plane</b> = about <b>x</b>. \\[R_x=\\begin{bmatrix}1&0&0&0\\\\0&\\cos\\theta&-\\sin\\theta&0\\\\0&\\sin\\theta&\\cos\\theta&0\\\\0&0&0&1\\end{bmatrix}\\]",
     "الـ y-z plane يعني حوالين x: \\[R_x=\\begin{bmatrix}1&0&0&0\\\\0&\\cos\\theta&-\\sin\\theta&0\\\\0&\\sin\\theta&\\cos\\theta&0\\\\0&0&0&1\\end{bmatrix}\\]"
    ],
    [
     "<b>z-x plane</b> = about <b>y</b>, minus sign in the third row. \\[R_y=\\begin{bmatrix}\\cos\\theta&0&\\sin\\theta&0\\\\0&1&0&0\\\\-\\sin\\theta&0&\\cos\\theta&0\\\\0&0&0&1\\end{bmatrix}\\]",
     "الـ z-x plane يعني حوالين y والسالب تحت: \\[R_y=\\begin{bmatrix}\\cos\\theta&0&\\sin\\theta&0\\\\0&1&0&0\\\\-\\sin\\theta&0&\\cos\\theta&0\\\\0&0&0&1\\end{bmatrix}\\]"
    ],
    [
     "<b>Reflection</b>: x-y plane: -z. y-z plane: -x. z-x plane: -y. About an axis = 180° rotation, two signs change.",
     "الانعكاس على plane بيقلب الحرف الناقص، وحوالين محور بيقلب الحرفين التانيين."
    ],
    [
     "Example: (1,2,3) by 90°: about X (1,-3,2), about Y (3,2,-1), about Z (-2,1,3).",
     "مثال \\((1,2,3)\\) بـ \\(90^\\circ\\): حوالين X بتبقى \\((1,-3,2)\\) وحوالين Y بتبقى \\((3,2,-1)\\) وحوالين Z بتبقى \\((-2,1,3)\\)."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Two steps in one matrix",
   "ar_h": "خطوتين في مصفوفة واحدة",
   "pts": [
    [
     "The first step stands at the right. Write each matrix, then the product, then the result.",
     "أول خطوة على اليمين. اكتب مصفوفة كل خطوة، وبعدين الضرب، وبعدين الناتج."
    ],
    [
     "Rotate θ in x-y, then reflect in y-z: \\(M=F\\,R\\). \\[M=\\begin{bmatrix}-\\cos\\theta&\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]",
     "لف في x-y وبعدين اعكس على y-z: \\[M=\\begin{bmatrix}-\\cos\\theta&\\sin\\theta&0&0\\\\\\sin\\theta&\\cos\\theta&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}\\]"
    ],
    [
     "Rotate θ in x-y, then β in y-z: \\(M=R_x(\\beta)R_z(\\theta)\\). \\[\\footnotesize M=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\cos\\beta \\,\\sin\\theta&\\cos\\beta \\,\\cos\\theta&-\\sin\\beta&0\\\\\\sin\\beta \\,\\sin\\theta&\\sin\\beta \\,\\cos\\theta&\\cos\\beta&0\\\\0&0&0&1\\end{bmatrix}\\]",
     "لف θ في x-y وبعدين β في y-z: \\[\\footnotesize M=\\begin{bmatrix}\\cos\\theta&-\\sin\\theta&0&0\\\\\\cos\\beta \\,\\sin\\theta&\\cos\\beta \\,\\cos\\theta&-\\sin\\beta&0\\\\\\sin\\beta \\,\\sin\\theta&\\sin\\beta \\,\\cos\\theta&\\cos\\beta&0\\\\0&0&0&1\\end{bmatrix}\\]"
    ],
    [
     "\"Keeping a point fixed\" always means three matrices: translate, transform, translate back.",
     "كلمة fixed معناها دايما تلات مصفوفات: ودي، اعمل، رجع."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Rotate, then reflect, 5 marks</b>: Final 2025/2026 and Final Summer 2023/2024 (and Sheet 4 Q1).",
     "لف وبعدين اعكس بـ 5 درجات: فاينال <bdi dir=\"ltr\">2025/2026</bdi> وفاينال صيف <bdi dir=\"ltr\">2023/2024</bdi>، وهو نفسه سؤال 1 في شيت 4."
    ],
    [
     "<b>Two rotations</b>: Final 2023/2024 (6 marks) and Final 2022/2023 (4 marks), also in the solved problems.",
     "لفتين ورا بعض: فاينال <bdi dir=\"ltr\">2023/2024</bdi> بـ 6 درجات وفاينال <bdi dir=\"ltr\">2022/2023</bdi> بـ 4 درجات."
    ],
    [
     "<b>MCQ</b>: P = (5,7,3), T = (-2,-1,3), final point (3,6,6), in three finals.",
     "اختياري في تلات فاينالات: الناتج \\((3,6,6)\\)."
    ],
    [
     "Shearing, scaling about a fixed point and rotation about an arbitrary axis have no question in the papers we have, but the solved problems train the first two ideas. Do not skip them.",
     "الـ shearing والـ fixed point والمحور المايل ماجوش في الامتحانات اللي معانا، بس موجودين في المسائل المحلولة والمحاضرة، فماتسيبهمش."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Coordinate systems and mapping",
   "ar_h": "أنظمة الإحداثيات والتحويل",
   "pts": [
    [
     "<b>Viewing transformation:</b> maps picture coordinates to device coordinates. Order: world → NDC → screen.",
     "الـ viewing transformation بينقل من إحداثيات الصورة لإحداثيات الجهاز، والترتيب:<span class=\"ltr\">World → NDC → Screen</span>"
    ],
    [
     "<b>World:</b> natural units of the problem, no device. <b>NDC:</b> no hardware dependencies, -1 to 1 (definition slide: 0 to 1). <b>Device:</b> (0,0) to (Xmax, Ymax).",
     "الـ world بوحدات المسألة، والـ NDC مش مربوط بجهاز ومداه من <bdi dir=\"ltr\">-1</bdi> لـ <bdi dir=\"ltr\">1</bdi>، والـ device إحداثيات الشاشة نفسها."
    ],
    [
     "<b>Window</b> = part of the world we choose. <b>Viewport</b> = region of the screen where it is displayed.",
     "الـ window جزء من الـ world، والـ viewport مكان على الشاشة."
    ],
    [
     "<b>World to NDC:</b> \\(s_x=\\frac{2}{r-l}\\), \\(d_x=-\\frac{r+l}{r-l}\\). <b>NDC to screen:</b> sx = width/2, dx = width/2 + Dxmin.",
     "من الـ world للـ NDC: \\(s_x=\\frac{2}{r-l}\\) و \\(d_x=-\\frac{r+l}{r-l}\\). ومن الـ NDC للشاشة نص العرض، ونص العرض زائد أقل x."
    ],
    [
     "<b>Direct:</b> VX = scale × (WX - WXmin) + VXmin, scale = viewport width / window width. Example: (2.5, 3.5) goes to (27.5, 21.25).",
     "التحويل المباشر: نطرح أقل قيمة في الـ window، نضرب في الـ scale، ونزود أقل قيمة في الـ viewport. مثال الكتاب ناتجه <bdi dir=\"ltr\">(27.5, 21.25)</bdi>."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Clipping points and lines",
   "ar_h": "قص النقط والخطوط",
   "pts": [
    [
     "<b>Clipping</b> = removal of part of a scene; only what is inside the window is drawn.",
     "الـ clipping إزالة جزء من المشهد، وبيترسم بس اللي جوه الـ window."
    ],
    [
     "<b>Keep a point if</b> xmin ≤ x ≤ xmax <b>and</b> ymin ≤ y ≤ ymax. The border counts as inside.",
     "النقطة بتفضل لو الـ x والـ y <b>الاتنين</b> جوه المدى، والحد نفسه محسوب جوه."
    ],
    [
     "<b>Why clip:</b> no drawing outside the frame buffer; no time wasted on pixels outside the window.",
     "بنقص عشان منرسمش بره الـ frame buffer ومنضيعش وقت على بكسلات مش هتظهر."
    ],
    [
     "<b>Solving equations</b> works, but there are four edges, so much work. Cohen-Sutherland tests with codes first.",
     "حل المعادلات شغال بس كتير لأن فيه 4 حدود. وخوارزمية Cohen-Sutherland بتختبر بالأكواد الأول."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Cohen-Sutherland in five lines",
   "ar_h": "خوارزمية Cohen-Sutherland في 5 سطور",
   "pts": [
    [
     "<b>Code T B R L.</b> Above: 1001 1000 1010. Middle: 0001 0000 0010. Below: 0101 0100 0110.",
     "الترتيب T B R L يعني فوق، تحت، يمين، شمال. والـ window نفسها كودها <bdi dir=\"ltr\">0000</bdi>."
    ],
    [
     "<b>OR = 0000: accept. AND not 0000: reject.</b> Otherwise clip.",
     "لو الـ OR أصفار نقبل، ولو الـ AND مش أصفار نرفض، وغير كده نقص."
    ],
    [
     "Read the code of the outside point from left to right; clip at the first 1. T/B: x = x0 + (y - y0)/m. R/L: y = y0 + m(x - x0).",
     "نقرا كود النقطة اللي بره من الشمال لليمين ونقص عند أول 1. في T و B نحسب x، وفي R و L نحسب y."
    ],
    [
     "Recode the new point and repeat: a point with two 1 bits may need two clips.",
     "نحسب الكود من جديد ونعيد، والطرف اللي فيه اتنين 1 ممكن يتقص مرتين."
    ],
    [
     "<b>Example:</b> window (0,0) to (5,3), P1(-1,0) = 0001, P2(4,5) = 1000, m = 1. Left: (0,1). Top: (2,3). Visible: (0,1) to (2,3).",
     "مثال الامتحان: مع الشمال <bdi dir=\"ltr\">(0,1)</bdi> ومع فوق <bdi dir=\"ltr\">(2,3)</bdi>، وده الجزء الظاهر."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Clipping polygons",
   "ar_h": "قص المضلعات",
   "pts": [
    [
     "Input: list of vertices. Output: one or more polygons, perhaps with new vertices that are on no original edge.",
     "الـ input قايمة نقط، والـ output مضلع أو أكتر، وممكن فيه نقط جديدة مش على الأضلاع الأصلية."
    ],
    [
     "A clipped triangle has at most 7 sides; a concave polygon can become several polygons.",
     "المثلث أقصاه 7 أضلاع بعد القص، والـ concave ممكن يبقى كذا مضلع."
    ],
    [
     "<b>Sutherland-Hodgeman:</b> one window edge at a time; the output list is the input of the next edge.",
     "خوارزمية Sutherland-Hodgeman: حد واحد في المرة، والناتج يدخل على اللي بعده."
    ],
    [
     "<b>4 cases:</b> in→in: vertex. in→out: intersection. out→out: nothing. out→in: intersection + vertex.",
     "الحالات: جوه لجوه النقطة، جوه لبره التقاطع، بره لبره مفيش، بره لجوه التقاطع والنقطة."
    ],
    [
     "<b>Example:</b> triangle (1,1), (6,1), (1,6) in window (0,0) to (4,4) becomes (1,1), (4,1), (4,3), (3,4), (1,4).",
     "مثال: مثلث في window من <bdi dir=\"ltr\">(0,0)</bdi> لـ <bdi dir=\"ltr\">(4,4)</bdi> بيبقى خماسي:<span class=\"ltr\">(1,1), (4,1), (4,3), (3,4), (1,4)</span>"
    ]
   ]
  },
  {
   "lec": 7,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Clip P1(-1,0), P2(4,5)</b> in the window x = 0, y = 0, x = 5, y = 3: the same numbers in all four finals (2025/2026, summer 2023/2024, 2023/2024, 2022/2023), 4 to 5 marks. Answer: (0,1) to (2,3).",
     "<b>قص الخط <bdi dir=\"ltr\">P1(-1,0), P2(4,5)</bdi></b> جه بنفس الأرقام في الأربع فاينالات (2025/2026 وصيفي 2023/2024 و2023/2024 و2022/2023) وعليه من 4 لـ 5 درجات. الناتج من <bdi dir=\"ltr\">(0,1)</bdi> لـ <bdi dir=\"ltr\">(2,3)</bdi>."
    ],
    [
     "<b>Describe the Cohen-Sutherland algorithm</b> (Final 2023/2024, 5 marks): write the codes, the OR and AND tests, the intersection formulas and \"recode and repeat\".",
     "<b>اشرح خوارزمية Cohen-Sutherland</b> (فاينال 2023/2024 وعليه 5 درجات): اكتب الأكواد واختبار الـ OR والـ AND وقوانين التقاطع وإننا بنعيد."
    ],
    [
     "<b>MCQ:</b> elimination of parts of a scene outside a window = clipping (2025/2026, summer 2023/2024, 2023/2024). The space where the model is defined = world coordinate system (summer 2023/2024, 2023/2024). Viewport = a region of the screen where graphics are displayed (2025/2026).",
     "<b>اختياري:</b> إزالة الأجزاء اللي بره الـ window هي clipping. والمكان اللي بنعرف فيه الـ model هو الـ world coordinate system. والـ viewport هو مكان على الشاشة بيتعرض فيه الرسم."
    ],
    [
     "<b>MCQ with a problem:</b> \"for a point to be clipped, which condition...\" (summer 2023/2024, 2023/2024). Two options are halves of the condition for keeping a point: ymin &lt; y &lt; ymax and xmin &lt; x &lt; xmax. The full test needs both.",
     "<b>اختياري فيه مشكلة:</b> شرط قص النقطة (صيفي 2023/2024 و2023/2024). فيه اختيارين كل واحد نص الشرط، واحد للـ x وواحد للـ y، والشرط الكامل محتاج الاتنين."
    ],
    [
     "<b>Not asked in the papers we have:</b> the mapping formulas and polygon clipping. They are in the slides, so know the idea and the four cases.",
     "<b>مجاش في الامتحانات اللي عندنا:</b> قوانين الـ mapping وقص المضلعات. بس موجودين في الـ slides، فاعرف الفكرة والأربع حالات."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Definition and types",
   "ar_h": "التعريف والأنواع",
   "pts": [
    [
     "<b>Colour model:</b> an orderly system for creating a whole range of colours from a small set of primary colours.",
     "الـ color model نظام مرتب بيعمل ألوان كتير من عدد صغير من الألوان الأساسية."
    ],
    [
     "<b>Additive:</b> light, transmitted, RGB, displays. <b>Subtractive:</b> inks, reflected, CMYK, printing.",
     "الـ additive بالضوء للشاشات، والـ subtractive بالأحبار للطباعة."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "RGB",
   "ar_h": "الـ RGB",
   "pts": [
    [
     "R + G + B = <b>white</b>; no light = black. G + B = cyan, R + B = magenta, R + G = yellow.",
     "التلاتة أبيض ومن غير ضوء أسود، وكل ضوئين بيدوا لون من الـ CMY."
    ],
    [
     "<b>Cube:</b> black (0,0,0), white (1,1,1), greys on the diagonal between them.",
     "المكعب: الأسود والأبيض ركنين متقابلين، والرمادي على القطر بينهم."
    ],
    [
     "256 levels for each colour: 2^24 = <b>16,777,216</b> colours, 24 bits per pixel.",
     "كل لون 256 درجة، والمجموع حوالي 16.7 مليون لون بـ 24 bits."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "CMYK",
   "ar_h": "الـ CMYK",
   "pts": [
    [
     "C = W - R, M = W - G, Y = W - B: each ink absorbs its <b>complementary</b> colour.",
     "كل حبر بيمتص اللون المكمل له:<span class=\"ltr\">C = W - R , M = W - G , Y = W - B</span>"
    ],
    [
     "C + Y = green, C + M = blue, M + Y = red, C + M + Y = black (in theory).",
     "كل حبرين بيدوا لون من الـ RGB، والتلاتة أسود نظريا."
    ],
    [
     "<b>Why K:</b> not a very good black, bad for the paper, longer drying time.",
     "بنزود K لأن الأسود ضعيف والورق بيتأثر والنشفان أطول."
    ],
    [
     "<b>Gamut:</b> CMYK is smaller than RGB, not a strict subset, not triangular.",
     "الـ gamut بتاع CMYK أصغر، بس مش جزء كامل من RGB، ومش مثلث."
    ],
    [
     "<b>Example:</b> RGB (0.2, 0.5, 0.9) → CMY (0.8, 0.5, 0.1).",
     "مثال: نطرح كل قيمة من 1 فيطلع <bdi dir=\"ltr\">(0.8, 0.5, 0.1)</bdi>."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "HSV and the extra topics of the book",
   "ar_h": "الـ HSV وإضافات الكتاب",
   "pts": [
    [
     "<b>Hue</b> 0 to 360 degrees (red 0, green 120, blue 240). <b>Saturation</b> 0 to 100% (purity). <b>Value</b> 0 to 100% (brightness). HSV = HSB.",
     "الـ hue زاوية، والـ saturation نقاء، والـ value سطوع. والـ HSV هو نفسه الـ HSB."
    ],
    [
     "HSV: polar coordinates, 1970s, colour pickers and image editing.",
     "مبني على polar coordinates من السبعينات، وبيستخدم في الـ color pickers وبرامج الصور."
    ],
    [
     "<b>Book:</b> radiance = energy out, luminance = energy perceived, brightness = subjective. Hue + saturation = chromaticity.",
     "من الكتاب: طاقة خارجة، وطاقة محسوسة، وإحساس شخصي. والـ hue مع الـ saturation اسمهم chromaticity."
    ],
    [
     "<b>Book:</b> HSI = how humans describe colour; YIQ = American TV, grey separated from colour; indexed image = data matrix + colour map.",
     "من الكتاب: الـ HSI زي وصف الناس للون، والـ YIQ للتليفزيون في أمريكا، والـ indexed image فيها data matrix و color map."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>One written question in every final, 4 to 5 marks,</b> and it starts with \"What is the color model?\" in three of the four.",
     "<b>سؤال مقالي في كل فاينال عليه من 4 لـ 5 درجات</b>، وفي تلاتة من الأربعة بيبدأ بتعريف الـ color model."
    ],
    [
     "<b>Main properties of RGB</b> (Final 2025/2026).",
     "<b>خصائص الـ RGB الأساسية</b> (فاينال 2025/2026)."
    ],
    [
     "<b>Types of colour models, and explain RGB</b> (Final 2023/2024).",
     "<b>أنواع الـ color models مع شرح الـ RGB</b> (فاينال 2023/2024)."
    ],
    [
     "<b>Explain the CMY model</b> (Final, summer 2023/2024): inks, reflected light, the three equations, and why K is added.",
     "<b>اشرح الـ CMY</b> (فاينال صيفي 2023/2024): الأحبار والضوء المنعكس والمعادلات التلاتة وليه بنزود K."
    ],
    [
     "<b>Compare RGB and CMYK</b> (Final 2022/2023): use the table.",
     "<b>قارن بين RGB و CMYK</b> (فاينال 2022/2023): اكتبها جدول."
    ],
    [
     "HSV and the book topics are in no paper we have.",
     "الـ HSV وإضافات الكتاب مجوش في أي امتحان عندنا."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Godot and GDScript",
   "ar_h": "أساسيات Godot و GDScript",
   "pts": [
    [
     "This lecture is for the <b>practical</b> (lab work: 10 marks). No past paper in our files asks it.",
     "المحاضرة دي <b>للعملي</b> (شغل اللاب 10 درجات)، ومفيش امتحان قديم معانا سأل فيها."
    ],
    [
     "Everything is a <b>node</b>; a tree of nodes saved as <code>.tscn</code> is a <b>scene</b>; a scene inside another is an <b>instance</b>.",
     "كل حاجة <b>node</b>، وشجرة الـ nodes المحفوظة هي <b>scene</b>، ولما تستخدمها جوه scene تانية تبقى <b>instance</b>."
    ],
    [
     "<code>_ready()</code> once, <code>_process(delta)</code> every frame, <code>_physics_process(delta)</code> at 60 Hz.",
     "الـ <code>_ready</code> مرة واحدة، والـ <code>_process</code> كل frame، والـ <code>_physics_process</code> ستين مرة في الثانية."
    ],
    [
     "speed × delta: 200 px/s at 50 fps is 200 × 0.02 = 4 px per frame.",
     "السرعة في الـ delta، مثال على 50 fps:<pre>200 * 0.02 = 4 px</pre>"
    ],
    [
     "<b>Signal:</b> declare, connect, emit. Nodes stay decoupled.",
     "الـ <b>signal</b>: تعريف، وبعدين connect، وبعدين emit، والـ nodes بتفضل مفصولة عن بعض."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Player and world",
   "ar_h": "الـ player والعالم",
   "pts": [
    [
     "Static = never moves; Character = your code; Rigid = physics engine.",
     "الـ Static ثابت، والـ Character بالكود بتاعك، والـ Rigid بالـ physics engine."
    ],
    [
     "Movement: gravity, jump if <code>is_on_floor()</code>, <code>velocity.x = dir * SPEED</code>, <code>move_and_slide()</code>. Up is negative y.",
     "ترتيب الحركة: جاذبية، ونط لو على الأرض، وسرعة أفقية، وبعدين <code>move_and_slide</code>. وفوق معناها y سالب."
    ],
    [
     "Coyote time: 0.15 s after the ledge. Jump buffer: 100 to 150 ms before landing.",
     "الـ coyote time بعد الحافة، والـ jump buffer قبل ما ينزل على الأرض."
    ],
    [
     "TileMapLayer holds the tiles, TileSet defines them, Terrains choose edges automatically.",
     "الـ TileMapLayer فيه الرسم، والـ TileSet فيه التعريف، والـ Terrains بتختار الحواف لوحدها."
    ],
    [
     "Parallax: near = fast, far = slow. Motion Scale 0.4 and camera 100 px: the layer moves 40 px.",
     "في الـ parallax القريب أسرع. لو الـ scale بـ 0.4 والكاميرا اتحركت 100، الطبقة بتتحرك 40."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Enemies",
   "ar_h": "الأعداء",
   "pts": [
    [
     "State machine: one state at a time: IDLE, PATROL, CHASE, ATTACK, HURT, DEAD.",
     "الـ state machine حالة واحدة في كل لحظة:<pre>IDLE, PATROL, CHASE\nATTACK, HURT, DEAD</pre>"
    ],
    [
     "Hitbox deals damage, hurtbox receives it. Layer = I exist here, mask = I detect these.",
     "الـ hitbox بيضرب والـ hurtbox بيتضرب. الـ layer مكاني، والـ mask اللي بشوفه."
    ],
    [
     "Pathfinding: NavigationRegion2D + NavigationPolygon in the level, NavigationAgent2D in the enemy.",
     "الـ pathfinding: الـ region والـ polygon في الـ level، والـ agent جوه العدو."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "UI and finishing the game",
   "ar_h": "الواجهة وتقفيل اللعبة",
   "pts": [
    [
     "CanvasLayer keeps the HUD on top; anchors fit it to every screen; PauseMenu needs Process Mode = Always.",
     "الـ CanvasLayer بيخلي الـ HUD فوق، والـ anchors بتظبطه على أي شاشة، والـ PauseMenu لازم يبقى Always."
    ],
    [
     "Inventory: ItemData (Resource), Inventory (Node, signal), InventoryUI (rebuilds the grid).",
     "الـ inventory تلات أجزاء: ItemData للبيانات، و Inventory للقايمة والـ signal، و InventoryUI للرسم."
    ],
    [
     "Autoload = lives across scenes (GameManager, SoundManager). Save JSON to <code>user://</code>.",
     "الـ Autoload عايش مع كل الـ scenes. والحفظ JSON في <code>user://</code>."
    ],
    [
     "Export needs the export templates; for itch.io ZIP the web build and choose Kind: HTML.",
     "الـ export لازمه الـ templates، ولموقع itch.io اضغط نسخة الـ web واختار HTML."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Likely questions",
   "ar_h": "أسئلة متوقعة",
   "pts": [
    [
     "<b>No past paper asks this lecture.</b> These are our guesses for the practical discussion, not questions the doctors gave.",
     "<b>مفيش امتحان قديم سأل في المحاضرة دي.</b> دي توقعاتنا لمناقشة العملي، مش أسئلة من الدكاترة."
    ],
    [
     "Compare the three physics bodies. Explain <code>_ready</code> against <code>_process</code>. What is delta for?",
     "قارن بين التلات bodies. إيه الفرق بين <code>_ready</code> و <code>_process</code>؟ وليه بنضرب في delta؟"
    ],
    [
     "Explain your movement code line by line. Why check <code>is_on_floor()</code>?",
     "اشرح كود الحركة بتاعك سطر سطر. وليه بتسأل <code>is_on_floor</code>؟"
    ],
    [
     "What is a signal? Show one in your game. How does your enemy decide to chase?",
     "يعني إيه signal؟ وريني واحد في لعبتك. والعدو بيقرر يطارد إزاي؟"
    ]
   ]
  }
 ]
};
