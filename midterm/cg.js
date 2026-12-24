// Midterm scope and exam-focused summary for cg: English and Egyptian Arabic per point. Merged by build.mjs.
window.MIDTERM = window.MIDTERM || {};
MIDTERM.cg = {
 "lecs": [
  1,
  2,
  3,
  5
 ],
 "scope": "Lectures 1 to 5",
 "scope_ar": "من المحاضرة 1 لـ 5",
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
  }
 ]
};
