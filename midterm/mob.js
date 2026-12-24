// Midterm scope and exam-focused summary for mob: English and Egyptian Arabic per point. Merged by build.mjs.
window.MIDTERM = window.MIDTERM || {};
MIDTERM.mob = {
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
   "h": "Definitions to memorise",
   "ar_h": "تعريفات للحفظ",
   "pts": [
    [
     "<b>Mobile application development:</b> processes and procedures involved in writing software for small, wireless computing devices such as smartphones or tablets.",
     "عمليات وإجراءات لكتابة software لأجهزة صغيرة لاسلكية."
    ],
    [
     "<b>Android:</b> Linux-based, open source, free operating system, developed by the Open Handset Alliance (more than 80 companies) and Google.",
     "نظام مبني على Linux ومفتوح المصدر، والمالك هو التحالف مش Google لوحدها."
    ],
    [
     "<b>API:</b> lets two software components communicate using definitions and protocols (weather app example).",
     "وسيط بين برنامجين، ومثاله برنامج الطقس."
    ],
    [
     "<b>DVM</b> = Dalvik Virtual Machine. <b>APK</b> = Android Package Kit. <b>AVD</b> = Android Virtual Device.",
     "احفظ الاختصارات بالنص."
    ],
    [
     "<b>Code path:</b> <code>.java</code> to <code>.class</code> (javac) to <code>.dex</code> (Dex compiler) to <code>.apk</code> (aapt).",
     "رحلة الكود: java ثم class ثم dex ثم apk."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Architecture in one look",
   "ar_h": "الطبقات في نظرة واحدة",
   "pts": [
    [
     "<b>4 layers:</b> Applications; Application Framework; Libraries + Android Runtime; Linux Kernel. (5 sections.)",
     "أربع طبقات من فوق لتحت، وخمس أقسام."
    ],
    [
     "<b>Linux kernel:</b> lowest, drivers, talks to the hardware.",
     "أقل طبقة وبتكلم الـ hardware."
    ],
    [
     "<b>Application Framework:</b> reusable components and services for the developer.",
     "مكونات وخدمات جاهزة للمبرمج."
    ],
    [
     "<b>Top layer:</b> Applications; if it is not among the choices, answer Application Framework.",
     "الأعلى Applications، ولو مش موجودة اختار Application Framework."
    ],
    [
     "<b>Android Runtime:</b> Core Libraries + Dalvik VM.",
     "فيه Core Libraries ومعاها Dalvik."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "The four components",
   "ar_h": "المكونات الأربعة",
   "pts": [
    [
     "<b>Activity:</b> a single visible screen; only one is main; moves to others by intents.",
     "شاشة واحدة، وواحدة بس main."
    ],
    [
     "<b>Service:</b> long-running, background, no UI, not a separate process or thread (GPS, music).",
     "شغل طويل في الخلفية من غير شاشة."
    ],
    [
     "<b>Broadcast receiver:</b> listens for events; a filter acts as a key; no UI; responds with an activity or a notification.",
     "بيسمع أحداث بـ filter زي المفتاح، ومن غير شاشة."
    ],
    [
     "<b>Content provider:</b> manages and shares data: query, insert, delete, update; a wrapper that hides the physical data.",
     "بيدير البيانات ويشاركها بأربع methods."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Project files",
   "ar_h": "ملفات المشروع",
   "pts": [
    [
     "<b>java</b> (old name <code>src</code>): the code, <code>MainActivity.java</code> is made automatically.",
     "فولدر الكود، وملف الـ main بيتعمل لوحده."
    ],
    [
     "<b>res:</b> drawable (images), layout (screens), mipmap (launcher icons), values (strings, colors, styles).",
     "كل الموارد اللي مش كود في أربع فولدرات."
    ],
    [
     "<b>Texts:</b> <code>res/values/strings.xml</code>.",
     "النصوص كلها في الملف ده."
    ],
    [
     "<b>Gradle:</b> automated build system: app builds and dependencies.",
     "بيبني البرنامج ويدير المكتبات."
    ],
    [
     "<b>Manifest, 7 jobs:</b> package; components; classes and capabilities; my permissions; others' permissions; libraries; hardware features.",
     "سبع مهام للـ manifest، احفظهم بالترتيب."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Essay: what is the manifest file and its importance?</b> (Exam 2025/26, Exam 2023/24 summer)",
     "مقالي الـ manifest جه مرتين، فاكتب التعريف والسبع نقط."
    ],
    [
     "<b>Essay: define mobile application development and describe the basic components.</b> (Exam 2024/25)",
     "التعريف ومعاه المكونات الأربعة، عليه 8 درجات."
    ],
    [
     "<b>MCQ: who owns Android?</b> Open Handset Alliance. <b>What is in res?</b> All. (Exam 2025/26)",
     "المالك هو التحالف، والـ res فيه كل اللي مذكور."
    ],
    [
     "<b>MCQ: weather forecasts</b> are displayed by widgets. (Exam 2025/26, Exam 2023/24 summer)",
     "الطقس بالـ widgets، اتكرر مرتين."
    ],
    [
     "<b>MCQ: file for application configuration</b> = Manifest; <b>layer that interacts with hardware</b> = Linux kernel. (Exam 2024/25)",
     "ملف الإعدادات هو الـ manifest، والـ hardware مع الـ kernel."
    ],
    [
     "<b>MCQ: top layer</b> = Application Framework; <b>the manifest contains</b> permissions. (Exam 2023/24 summer)",
     "أعلى طبقة من الاختيارات، والـ manifest فيه الصلاحيات."
    ],
    [
     "<b>True or False:</b> \"open source, Linux-based\": True (Exam 2025/26). \"Java class is converted into dex File\": True (Exam 2023/24 summer).",
     "الجملتين دول إجابتهم True."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Activity basics",
   "ar_h": "أساسيات الـ activity",
   "pts": [
    [
     "<b>Definition:</b> a component that provides a screen users can interact with; a single screen with supporting Java code.",
     "شاشة واحدة بكود Java."
    ],
    [
     "<b>No main( ):</b> the system invokes callback methods. An app may have many activities, <b>one running at a time</b>.",
     "النظام بينادي، وواحدة بس running في الوقت الواحد."
    ],
    [
     "<b>Register every activity in the manifest</b>, or it does not appear.",
     "من غير تسجيل في الـ manifest مش هتظهر."
    ],
    [
     "The mobile OS is <b>not</b> a true multitasking system: it places apps in <b>states</b>. iOS has a life cycle too.",
     "مش multitasking حقيقي، والـ iOS كمان ليه life cycle."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "The seven methods",
   "ar_h": "السبع methods",
   "pts": [
    [
     "<b>onCreate(Bundle):</b> first created, UI setup, mandatory, the only one with a parameter.",
     "الأولى والإجبارية والوحيدة بـ parameter."
    ],
    [
     "<b>onStart:</b> about to be visible. <b>onResume:</b> starts interacting, has focus.",
     "الأولى هتبان، والتانية جاهزة للتعامل."
    ],
    [
     "<b>onPause:</b> about to lose focus, still visible, save data. <b>onStop:</b> no longer visible.",
     "الأولى لسه باينة، والتانية اختفت."
    ],
    [
     "<b>onRestart:</b> back from stopped, before onStart. <b>onDestroy:</b> about to be closed.",
     "الأولى رجوع، والتانية نهاية."
    ],
    [
     "<b>Traces:</b> launch = onCreate, onStart, onResume. Home = onPause, onStop. Return = onRestart, onStart, onResume. Back = onPause, onStop, onDestroy.",
     "الأربع سيناريوهات دول احفظهم بالترتيب."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "States and killing",
   "ar_h": "الحالات والقتل",
   "pts": [
    [
     "<b>Running:</b> foreground, focus. <b>Paused:</b> no focus, still visible. <b>Stopped:</b> completely hidden, keeps its state information.",
     "شغالة، ثم باينة من غير focus، ثم مستخبية."
    ],
    [
     "<b>Killable</b> = can be terminated by the system when memory is critically low: <b>onPause, onStop, onDestroy</b>.",
     "التعريف والتلات أسماء مع بعض."
    ],
    [
     "<b>Save in onPause:</b> the only one guaranteed to complete before the kill.",
     "احفظ فيها لأنها المضمونة."
    ],
    [
     "<b>Bundle:</b> key-value pairs, current state of the activity, parameter of onCreate only.",
     "مفتاح وقيمة، ولـ <code>onCreate</code> بس."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Stack and R.java",
   "ar_h": "الـ stack وملف R.java",
   "pts": [
    [
     "<b>Stack:</b> new activity on top; the previous is pushed down; Back terminates the top. Open A, B, C, Back: B is active.",
     "الجديدة فوق، و Back بتشيلها."
    ],
    [
     "<b>R.java:</b> generated by the Android SDK, connects XML with Java, do not edit. Use <code>R.type.name</code>, e.g. <code>R.string.hello_world</code>.",
     "بيعمله الـ SDK ومتعدلوش، وبتناديه بالنوع والاسم."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Essay: show by figure only the relation among the lifecycle methods</b>, and describe the killable state used to commit data changes. (Exam 2024/25)",
     "الرسمة ومعاها <code>onPause</code>، عليهم 8 درجات."
    ],
    [
     "<b>Essay: five states (methods), killable states, which one saves and why.</b> (Exam 2023/24 summer)",
     "خمس methods والـ killable وليه <code>onPause</code>."
    ],
    [
     "<b>MCQ:</b> not in focus but still visible = paused state. (Exam 2023/24 summer)",
     "باينة من غير focus تبقى paused."
    ],
    [
     "<b>True or False:</b> \"Bundle stores information about the current state\": True. \"OnStart is the first method to call\": False. (Exam 2025/26)",
     "الأولى True، والتانية False لأن الأولى هي <code>onCreate</code>."
    ],
    [
     "<b>True or False:</b> \"The operating system on a mobile is a true multitasking operating system\": False. (Exam 2024/25)",
     "مش multitasking حقيقي، فالإجابة False."
    ],
    [
     "<b>Sheet slips to know:</b> the first method is onCreate (one key says onClick); a paused activity is still visible (the old sheet says not visible).",
     "غلطتين في الشيت القديم: الأولى هي <code>onCreate</code>، والـ paused لسه باينة."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "MVC",
   "ar_h": "الـ MVC",
   "pts": [
    [
     "<b>MVC</b> = software design pattern that separates <b>user interface, business, and input logic</b>.",
     "نمط تصميم بيفصل الـ UI عن الـ business عن الـ input logic."
    ],
    [
     "<b>Model</b>: stores the data, knows nothing about the interface, domain logic + database + network.",
     "الـ Model للبيانات وقواعد الشغل، ومايعرفش الشاشة."
    ],
    [
     "<b>View</b>: what is visible on the screen; shows the data of the Model.",
     "الـ View كل اللي باين على الشاشة."
    ],
    [
     "<b>Controller</b>: links both, core application logic, gets the user input, updates the Model.",
     "الـ Controller بيربط الاتنين ويستقبل تصرفات المستخدم."
    ],
    [
     "Figure: View to Model <b>Get Data</b>; Controller to Model <b>Update Data</b>; Controller to View <b>Update Presentation</b>.",
     "الأسهم: Get Data، وبعدها Update Data، وبعدها Update Presentation."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "View, ViewGroup and layouts",
   "ar_h": "الـ View والـ ViewGroup والـ layouts",
   "pts": [
    [
     "<b>View</b>: rectangular area, drawing and event handling, <b>parent of all widgets</b>. A view you design = a widget.",
     "الـ View مستطيل بيرسم وبيستقبل أحداث، وأب كل الـ widgets."
    ],
    [
     "<b>ViewGroup</b>: collection of views, <b>parent of all layouts</b> (<code>android.view.ViewGroup</code>), invisible container.",
     "الـ ViewGroup أب كل الـ layouts، وصندوق مش ظاهر."
    ],
    [
     "<b>Layout manager</b>: a class to bind views and control their locations. <b>Problem solved:</b> screens of different dimensions.",
     "الـ layout manager بيربط الـ views ويتحكم في مكانهم، وحل مشكلة مقاسات الشاشات."
    ],
    [
     "<b>Linear</b>: one horizontal or vertical row. <b>Relative</b>: relative to each other or the parent. <b>Table</b>: rows and columns.",
     "الـ Linear اتجاه واحد، والـ Relative بالنسبة لغيره، والـ Table صفوف وأعمدة."
    ],
    [
     "<b>XML is not a layout type</b>; it is the language of the file. The book adds absolute, frame, list view, grid view.",
     "الـ XML لغة مش نوع layout. والكتاب زود absolute و frame و list و grid."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "LinearLayout attributes",
   "ar_h": "الـ attributes بتاعة الـ LinearLayout",
   "pts": [
    [
     "<b>Orientation</b>: horizontal (default) or vertical, never diagonal; <code>setOrientation( )</code> at runtime.",
     "الاتجاه أفقي (default) أو رأسي بس، ومفيش diagonal."
    ],
    [
     "<b>Fill model</b>: width and height are a must. <code>125dip</code> = fixed; <code>wrap_content</code> = natural size; <code>match_parent</code> = <code>fill_parent</code> = as big as the parent.",
     "العرض والطول إجباري: رقم ثابت، أو على قد المحتوى، أو على قد الـ parent."
    ],
    [
     "<b>gravity</b>: content inside the widget. <b>layout_gravity</b>: widget inside its parent. Default: left and top.",
     "الـ gravity للكلام جوه، والـ layout_gravity للعنصر نفسه، والـ default شمال وفوق."
    ],
    [
     "<b>Margin</b> = space outside. <b>Padding</b> = space inside.",
     "الـ margin بره، والـ padding جوه."
    ],
    [
     "<b>Weight</b> (default 0) shares the extra space. Example: weights 1, 2, 1 give the second view 2/4 = half.",
     "الـ weight بيوزع المساحة الزيادة، وقيمته الأصلية صفر. في 1 و2 و1 التاني ياخد النص."
    ],
    [
     "Units: <b>dp</b> for sizes, <b>sp</b> for text, px = real pixel. At 160 dpi 1dp = 1px.",
     "الوحدات: dp للمقاسات، و sp للكلام."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Essay: \"What is MVC? Describe its components.\" (Exam 2024/25, 8 marks; both revision sheets).",
     "مقالي الـ MVC ومكوناته جه في 24/25 بـ 8 درجات."
    ],
    [
     "Essay: layout manager, the problem it solved, two types (Exam 2025/26, 6 marks; both revision sheets).",
     "مقالي الـ layout manager والمشكلة ونوعين جه في 25/26 بـ 6 درجات."
    ],
    [
     "MCQ: layouts are subclasses of ViewGroup (Exam 2025/26); the parent of all widgets is View (Exam 2024/25).",
     "سألوا في أب الـ layouts في 25/26، وأب الـ widgets في 24/25."
    ],
    [
     "MCQ: \"not a type of layout\" = XML (Exam 2024/25 and Summer 2023/24).",
     "سؤال اللي مش نوع layout جه مرتين، والإجابة XML."
    ],
    [
     "True or False: gravity is the same as layout_gravity, <b>False</b> (Exam 2024/25 and Summer 2023/24); wrap_content fills its natural space, <b>True</b> (Exam 2025/26).",
     "جملة إن الـ gravity زي الـ layout_gravity غلط وجت مرتين، وجملة الـ wrap_content صح."
    ],
    [
     "True or False: linear layout positions elements relative to each other, <b>False</b>; the goal of MVC, <b>True</b> (Exam Summer 2023/24).",
     "في summer: الـ linear بيرتب بالنسبة لبعض غلط، وهدف الـ MVC صح."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Basic widgets",
   "ar_h": "الـ widgets الأساسية",
   "pts": [
    [
     "<b>TextView</b> = label, output, not editable. <b>EditText</b> = textBox, input, editable by default.",
     "الـ TextView للعرض، والـ EditText للكتابة."
    ],
    [
     "Read: <code>getText().toString()</code>. Write: <code>setText(\"...\")</code>. Convert numbers: <code>Integer.parseInt(s)</code>.",
     "القراية ترجع نص، فلو رقم حوله."
    ],
    [
     "<b>Button</b> is a subclass of TextView; <b>ImageButton</b> of ImageView. ImageView displays an <b>image resource</b> (<code>android:src</code>).",
     "الـ Button من TextView، والـ ImageButton من ImageView."
    ],
    [
     "CheckBox: several options. RadioGroup and Spinner: one option. A checked radio button cannot be unchecked by the user.",
     "الـ CheckBox كذا اختيار، والـ radio واحد ومابيتشالش."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Java side: layout, listener, Toast",
   "ar_h": "جزء الـ Java",
   "pts": [
    [
     "<code>setContentView(R.layout.main)</code> is written in <b>MainActivity.java</b>; <code>findViewById(R.id.x)</code> gets a widget; <b>R</b> is generated.",
     "جملة عرض الـ layout في الـ Java مش في الـ XML."
    ],
    [
     "<code>btn.setOnClickListener(...)</code>, then <code>onClick(View v)</code> runs on the click. The interface is <code>View.OnClickListener</code>.",
     "ركب الـ listener، والـ onClick تشتغل مع الضغطة."
    ],
    [
     "<b>Toast</b> = a class, a message for a short time: <code>Toast.makeText(context, text, duration).show()</code>.",
     "الـ Toast محتاج context ونص ومدة وبعدهم show."
    ],
    [
     "Two wrong keys in the 2023/24 sheet: makeText needs Context, <b>Text</b>, Duration; setContentView is in the <b>Java</b> file.",
     "مفتاحين غلط في الشيت: الـ makeText فيها Text، والـ setContentView في ملف الـ Java."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Fragments",
   "ar_h": "الـ fragments",
   "pts": [
    [
     "<b>Fragment</b> = mini activity: reusable portion of the UI with its <b>own layout, lifecycle and input events</b>.",
     "جزء من الواجهة ليه layout و lifecycle و events خاصين بيه."
    ],
    [
     "Must be <b>hosted</b> by an activity or another fragment. Gives <b>modularity and reusability</b>.",
     "لازم مضيف، وبيدي modularity و reusability."
    ],
    [
     "<b>Static</b>: in the XML of the activity, <b>cannot be replaced</b> at run time. <b>Dynamic</b>: FragmentManager; add, delete, replace.",
     "الـ static مابيتبدلش، والـ dynamic بيتبدل."
    ],
    [
     "Activity paused: its fragments stop too. Multiple instances of one class are allowed.",
     "لو الـ activity وقفت يقفوا، وينفع كذا نسخة."
    ],
    [
     "Replace: <code>getFragmentManager()</code>, <code>beginTransaction()</code>, <code>replace(id, fr)</code>, <code>commit()</code>.",
     "بالترتيب، وآخرهم commit."
    ],
    [
     "Create two: project, activity_main.xml, two classes with <code>onCreateView</code>, two layouts, MainActivity.java.",
     "الخمس خطوات بالترتيب."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "MCQ: the component that displays a part of an activity = fragment (Exam 2025/26); own layout, lifecycle and input events = fragment (Exam 2024/25).",
     "تعريف الـ fragment جه اختياري في 25/26 و24/25."
    ],
    [
     "Static fragment cannot be replaced at run time: MCQ (Exam 2025/26), True or False (Exam 2024/25).",
     "جملة الـ static مابيتبدلش جت مرتين."
    ],
    [
     "MCQ: callback when a view is clicked = onClickListener; formatted label = Text view (Exam Summer 2023/24).",
     "في summer سألوا عن الـ onClickListener والـ Text view."
    ],
    [
     "Essay: compare broadcast receivers and listeners (Exam 2025/26, 6 marks): view and user against system and apps, <code>onClick</code> against <code>onReceive</code>.",
     "مقارنة الـ listener والـ receiver جت مقالي في 25/26 بـ 6 درجات."
    ],
    [
     "Likely essay, in the 2024/25 revision sheet: \"What is a fragment in Android? Describe the way it works.\"",
     "سؤال متوقع من الشيت: يعني إيه fragment وبيشتغل إزاي."
    ]
   ]
  }
 ]
};
