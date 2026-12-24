// Final-exam revision for mob: every lecture, exam-focused summary in English and Egyptian Arabic per point. Merged by build.mjs.
window.FINAL = window.FINAL || {};
FINAL.mob = {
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
  },
  {
   "lec": 5,
   "h": "The intent in one look",
   "ar_h": "الـ intent في نظرة",
   "pts": [
    [
     "<b>Intent</b> = the message passed between components (activities, content providers, broadcast receivers, services).",
     "الـ intent رسالة بين الـ components."
    ],
    [
     "Uses: activity <code>startActivity( )</code>, service <code>startService( )</code>, broadcast <code>sendBroadcast( )</code>.",
     "الاستخدامات 3: شاشة، و service، و broadcast، وكل واحد له method."
    ],
    [
     "Figure: Main Activity sends <b>intents</b> (with <b>extras</b>) to the sub-activities, and <b>results</b> come back.",
     "الرسمة: الـ main بتبعت intents ومعاها extras، والـ results بترجع لها."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Explicit and implicit",
   "ar_h": "الـ explicit والـ implicit",
   "pts": [
    [
     "<b>Explicit:</b> specifies the component by class name, inside your own app.<br><code>new Intent(this, SecondActivity.class)</code>",
     "الـ explicit فيه اسم الـ class وبيبقى جوه تطبيقك."
    ],
    [
     "<b>Implicit:</b> does not specify the component; action + data, for other applications.<br><code>new Intent(Intent.ACTION_VIEW)</code> + <code>setData(Uri.parse(...))</code>",
     "الـ implicit فيه action و data بس، وبيوصل لتطبيقات تانية."
    ],
    [
     "Delivery: Activity A → Android System compares with the <b>intent filters</b> in the manifest files → Activity B <code>onCreate()</code>. Several matches = a <b>dialog</b>.",
     "السيستم بيقارن بالـ intent filters، ولو فيه أكتر من واحد بيظهر dialog."
    ],
    [
     "After building any intent you must send it: <code>startActivity(i);</code>",
     "متنساش سطر الإرسال، من غيره مفيش حاجة بتتفتح."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Older slides: Intent object and filters",
   "ar_h": "سلايدات قديمة: الـ Intent object والـ filters",
   "pts": [
    [
     "Six parts: component name, action, data, category, extras, flag.",
     "ستة أجزاء: الاسم والـ action والـ data والـ category والـ extras والـ flag."
    ],
    [
     "Component name: <code>setComponent()</code>, <code>setClass()</code>, <code>setClassName()</code>; read with <code>getComponent()</code>.",
     "اسم الـ component له 3 methods للكتابة وواحدة للقراءة."
    ],
    [
     "Actions: VIEW shows data, DIAL shows the dialer, CALL calls, EDIT edits, MAIN is the first activity, BATTERY_LOW warns.",
     "احفظ الفرق بين DIAL اللي بتعرض لوحة الأرقام و CALL اللي بتتصل."
    ],
    [
     "Filter = expression in the manifest with <b>action, data, category</b>; values are literal strings.",
     "الـ filter في الـ manifest وله 3 عناصر، والقيم string كاملة."
    ],
    [
     "Extras: <code>putExtra(key, value)</code> then <code>getIntent().getExtras().getString(key)</code>.",
     "الـ extras بتتبعت بـ <code>putExtra</code> وتتقري بنفس الـ key."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Essay, 8 marks:</b> What is intent? What is the purpose of using intents? Describe types of intents. (Exam 2023/24 Summer, Revision sheet 2023/24 Essay 7)",
     "سؤال مقالي كامل: التعريف، والـ 3 استخدامات، والنوعين بمثال لكل واحد."
    ],
    [
     "<b>MCQ:</b> What is used to allow components to communicate? Intents. (Exam 2025/26, both revision sheets)",
     "سؤال اختياري اتكرر في الامتحان وفي الـ sheets، وإجابته intents."
    ],
    [
     "<b>MCQ:</b> How to send messages between activities? Intent. (Revision sheet 2023/24)",
     "إرسال الرسايل بين الـ activities بيبقى بالـ intent."
    ],
    [
     "<b>True:</b> Interprocess communication protocol among activities is called intents. (Revision sheet 2024/25)",
     "العبارة دي صح في الـ sheet."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Services: types",
   "ar_h": "الـ services: الأنواع",
   "pts": [
    [
     "<b>Service</b> = component for long-running work in the background, <b>no UI</b>, own lifecycle. Examples: music, download, database.",
     "الـ service شغل طويل في الخلفية من غير UI."
    ],
    [
     "<b>Foreground</b> (started): notification, cannot be dismissed, <b>stays alive</b> after the app is terminated.",
     "الـ foreground ليها notification وبتعيش بعد قفل التطبيق."
    ],
    [
     "<b>Background</b> (started): no notification, <b>ends with the app</b>. Example: compact storage.",
     "الـ background من غير notification وبتقف مع التطبيق."
    ],
    [
     "<b>Bound</b>: <code>bindService( )</code>, client-server, IPC, destroyed when <b>all</b> clients unbind.",
     "الـ bound علاقة client و server، وبتقف لما الكل يفك."
    ],
    [
     "2025 slide: bound <b>can</b> be started; started <b>cannot</b> be bound. Older slides: you can bind to a started one. The exam sentence with \"not vice versa\" is <b>False</b> in both.",
     "احفظ الاتجاه: الـ bound ممكن تبقى started. وعبارة الامتحان المعكوسة False."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Lifecycle and methods",
   "ar_h": "الـ lifecycle والـ methods",
   "pts": [
    [
     "Unbounded: <code>startService</code> → onCreate → onStartCommand → running → onDestroy.",
     "عمود الـ unbounded فيه onStartCommand."
    ],
    [
     "Bounded: <code>bindService</code> → onCreate → onBind → clients bound → onUnbind → onDestroy.",
     "عمود الـ bounded فيه onBind و onUnbind."
    ],
    [
     "Stop a started service: <code>stopSelf( )</code> by itself, <code>stopService( )</code> by another component. No onStop, no paused.",
     "الإيقاف من جوه بـ <code>stopSelf</code>، ومن بره بـ <code>stopService</code>."
    ],
    [
     "onCreate = one-time setup. onDestroy = clean up resources, last call.",
     "الأولى للتجهيز والأخيرة للتنضيف."
    ],
    [
     "Older slides: a service that is started <b>and</b> bound stops only after it is stopped and all clients unbind.",
     "لو started و bound مع بعض، لازم إيقاف وفك ربط الاتنين."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Threads",
   "ar_h": "الـ threads",
   "pts": [
    [
     "<b>Thread</b> = lightweight process, a single sequential flow with a beginning and an end, inside a program. <b>Multithreading</b> = tasks executing concurrently.",
     "مسار واحد جوه برنامج، والـ multithreading أكتر من مهمة concurrently."
    ],
    [
     "<b>Services are not background threads</b>: they run on the thread that created them.",
     "الـ service بتشتغل على نفس الـ thread اللي عملها."
    ],
    [
     "Service vs thread: Android component vs OS feature; restarted vs no guarantee; own lifecycle vs lifecycle of the process.",
     "تلات فروق: النوع، وإعادة التشغيل، والـ lifecycle."
    ],
    [
     "Two rules: no long tasks on the main thread; no UI change from a background thread.",
     "الشغل الطويل بره الـ main، والـ UI من الـ main بس."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Essay figure, 6 marks:</b> show by figure only the service lifecycle of bound and unbound services (Exam 2025/26). With description, 8 marks (Exam 2023/24 Summer, Revision sheet 2023/24 Essay 9).",
     "رسمة الـ lifecycle جت مرتين، فاتدرب ترسمها من غير ما تبص."
    ],
    [
     "<b>Essay, 8 marks:</b> compare between threads and services (Exam 2023/24 Summer, Revision sheet 2023/24 Essay 8).",
     "مقارنة الـ threads والـ services سؤال مقالي ثابت."
    ],
    [
     "<b>MCQ:</b> startService( ) initiates foreground and background services (Exams 2025/26 and 2024/25); paused is not a service state (Exam 2024/25); file download is a service (Exam 2025/26); services handle background processing (Exam 2023/24 Summer).",
     "أسئلة اختياري متكررة: <code>startService( )</code>، و paused، وتحميل الملفات."
    ],
    [
     "<b>False:</b> started converted into bound but not vice versa; services are background threads (Exam 2025/26); background services stay alive after the app; all services are destroyed by unbindService( ); concurrency = parallelism; startCommand( ) invokes startService( ) (Exam 2024/25); two types only; threads and services are the same (Exam 2023/24 Summer).",
     "كل العبارات دي غلط، وراجع سبب كل واحدة في الـ quiz."
    ],
    [
     "<b>True:</b> threads run in a concurrent manner (Exam 2025/26); upload and download outside the main thread; services as a special type of activity with no UI (revision sheets).",
     "العبارات دي صح، ومنها إن الـ threads بتشتغل concurrently."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "What it is",
   "ar_h": "هو إيه",
   "pts": [
    [
     "<b>Broadcast receiver</b>: a component that responds to messages (<b>intents</b>) broadcasted by the system or other applications; a dedicated listener.",
     "الـ <b>receiver</b> هو component بيرد على intents السيستم أو التطبيقات التانية بتذيعها."
    ],
    [
     "<b>Events</b>: low battery, incoming calls and SMS, wifi, bluetooth, charger.",
     "الأحداث: البطارية، المكالمات والـ SMS، الـ wifi، الـ bluetooth، الشاحن."
    ],
    [
     "<b>No user interface</b> (uses a notification), and <b>not for long-running tasks</b>: less than 10 seconds.",
     "مالوش <b>UI</b> وبينبه بـ notification، ومش للشغل الطويل: أقل من 10 ثواني."
    ],
    [
     "<b>Two aspects</b>: broadcasting (intent, action, message, send) and receiving (extend BroadcastReceiver, <code>onReceive( )</code>, register).",
     "جانبين: <b>إرسال</b> (intent و action ورسالة) و <b>استقبال</b> (class و <code>onReceive( )</code> وتسجيل)."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Static vs dynamic",
   "ar_h": "الـ static ضد الـ dynamic",
   "pts": [
    [
     "<b>Static</b> (System): in the <b>manifest</b>, works when the app is <b>closed</b>, lifecycle <b>independent</b>, more resources, e.g. device boot.",
     "الـ <b>static</b>: في الـ manifest، شغال والتطبيق مقفول، مستقل، بيستهلك أكتر، ومثاله الـ boot."
    ],
    [
     "<b>Dynamic</b> (Custom): <code>registerReceiver( )</code> at <b>runtime</b>, works only while the app runs (active or minimized), <b>tied</b> to its component, more efficient, e.g. network change, button click.",
     "الـ <b>dynamic</b>: بـ <code>registerReceiver( )</code> من الكود، شغال مع التطبيق بس، مربوط بالـ component اللي سجله، أوفر، ومثاله تغيير الشبكة."
    ],
    [
     "<b>5 system events</b>: BOOT_COMPLETED (needs a permission), POWER_CONNECTED, POWER_DISCONNECTED, BATTERY_LOW, BATTERY_OKAY.",
     "الأحداث <b>الخمسة</b>: الموبايل فتح (محتاج permission)، الشاحن اتوصل، اتفصل، البطارية ضعفت، رجعت كويسة."
    ],
    [
     "<b>Example</b>: airplane mode while the app is open: <code>IntentFilter</code>, then object, then <code>registerReceiver(receiver, filter)</code>; end with <code>unregisterReceiver(receiver)</code>.",
     "مثال: وضع الطيران والتطبيق مفتوح: نعمل <code>IntentFilter</code> ثم object ثم <code>registerReceiver</code>، وفي الآخر <code>unregisterReceiver</code>."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Receiver vs service vs listener",
   "ar_h": "الـ receiver والـ service والـ listener",
   "pts": [
    [
     "<b>Receiver vs service</b>: event driven vs task driven; under 10 seconds vs indefinitely until stopped; triggered by broadcasts vs explicitly invoked; manifest or runtime vs manifest only; minimum vs more resources.",
     "الـ <b>receiver ضد الـ service</b>: حدث ضد شغل، قصير ضد طويل، بيشتغل بـ broadcast ضد بنشغلها بنفسنا، manifest أو كود ضد manifest بس، وموارد أقل ضد أكتر."
    ],
    [
     "Neither has a user interface; a receiver can start an activity if needed.",
     "الاتنين مالهمش <b>UI</b>، والـ receiver ممكن يفتح activity لو محتاج."
    ],
    [
     "<b>Receiver vs listener</b>: core component vs interface on a view; broadcasts vs a user action; <code>onReceive( )</code> vs <code>onClick( )</code>; manifest or <code>registerReceiver( )</code> vs <code>setOnClickListener( )</code>.",
     "الـ <b>receiver ضد الـ listener</b>: الأول component بيستنى broadcast وبـ <code>onReceive( )</code>، والتاني interface على view بيستنى المستخدم وبـ <code>onClick( )</code>."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Essay</b>: compare broadcast receivers and listeners (Exam 2025/26, 6 marks).",
     "سؤال مقالي: قارن بين الـ receivers والـ listeners، فاينل <bdi dir=\"ltr\">2025/26</bdi>."
    ],
    [
     "<b>Essay</b>: compare services and broadcast receivers (Exam 2024/25, 8 marks).",
     "سؤال مقالي: قارن بين الـ services والـ receivers، فاينل <bdi dir=\"ltr\">2024/25</bdi>."
    ],
    [
     "<b>True</b>: dynamic receivers are registered using Java code; <code>onReceive( )</code> is called to receive a broadcast intent (Exam 2025/26); the lifecycle of a static receiver is independent (Exam 2024/25).",
     "جمل <b>صح</b>: الـ dynamic بيتسجل بالكود، و <code>onReceive( )</code> بتستقبل الـ broadcast، والـ static مستقل."
    ],
    [
     "<b>MCQ</b>: ideal for receiving broadcasts while an app is active = <b>dynamic</b> (Exam 2024/25); responds to broadcasting messages = broadcast receivers (Exam 2023/24 Summer).",
     "اختياري: الـ ideal والتطبيق active هو الـ <b>dynamic</b>، واللي بيرد على الـ broadcasts هو الـ receivers."
    ],
    [
     "<b>False</b>: \"static receivers cannot work if the app is closed\" (Exam 2023/24 Summer and the revision sheet).",
     "جملة <b>غلط</b>: إن الـ static مايشتغلش والتطبيق مقفول، وجت في الصيف وفي الشيت."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "What a content provider is",
   "ar_h": "الـ content provider في سطور",
   "pts": [
    [
     "<b>Manages access to a structured set of data</b>, encapsulates it, defines its security, and shares it with other applications.",
     "بيدير الوصول لبيانات <b>منظمة</b> ويأمنها ويشاركها مع التطبيقات التانية."
    ],
    [
     "<b>Built-in examples</b>: Contacts, Media Storage, Calendar. They are providers, <b>not services</b>.",
     "الأمثلة الجاهزة: الـ Contacts والـ Media Storage والـ Calendar، ودول <b>مش services</b>."
    ],
    [
     "<b>Two scenarios</b>: access an existing provider in another app; create a new provider to share your data.",
     "حالتين: نوصل لـ provider <b>موجود</b>، أو نعمل واحد <b>جديد</b>."
    ],
    [
     "<b>Five uses</b>: sharing data, widget, search suggestions, synchronizing with a server, loading the UI with a CursorLoader.",
     "خمس استخدامات: مشاركة، و widget، وبحث، ومزامنة، وتحميل الـ UI."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Components and the figure",
   "ar_h": "المكونات والرسمة",
   "pts": [
    [
     "<b>ContentProvider</b> = server side, handles data requests. <b>ContentResolver</b> = client side, single global instance, maps authorities to providers. <b>Content URI</b> = identifies the data.",
     "الـ <b>ContentProvider</b> سيرفر، والـ <b>ContentResolver</b> client وعنده الـ mapping، والـ <b>URI</b> عنوان البيانات."
    ],
    [
     "<code>content://authority/path/id</code>: provider name / table / row (optional). <b>Example</b>: <code>content://com.example.app.provider/users/1</code>.",
     "العنوان فيه اسم الـ provider ثم الجدول ثم الصف، والصف <b>اختياري</b>."
    ],
    [
     "<b>Figure</b>: Activity or Fragment, CursorLoader, ContentResolver, ContentProvider, Data storage, with two-way arrows.",
     "الرسمة بالترتيب: الشاشة، ثم <b>CursorLoader</b>، ثم <b>ContentResolver</b>، ثم <b>ContentProvider</b>، ثم التخزين، والأسهم رايحة جاية."
    ],
    [
     "<b>Query in 4 steps</b>: call the resolver's query; it extracts the authority; it directs the request to the provider; the provider returns a <b>Cursor</b> or an exception.",
     "الـ query في 4 خطوات: ننادي الـ resolver، يطلع الـ authority، يوجه للـ provider، ويرجع <b>Cursor</b> أو exception."
    ],
    [
     "<b>Provider vs resolver</b>: server vs client; defines vs utilizes the CRUD methods; enforces vs requires permissions.",
     "الفرق: سيرفر ضد client، وبيعرف الـ methods ضد بيستخدمها، وبيفرض الـ permissions ضد محتاجها."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "query( ), SQLite and the internet",
   "ar_h": "الـ query( ) والـ SQLite والإنترنت",
   "pts": [
    [
     "<b>query( ) vs SQL</b>: Uri = FROM, projection = columns, selection = WHERE, selectionArgs = values of ?, sortOrder = ORDER BY.",
     "المقابلة: الـ <b>Uri</b> مكان FROM، والـ <b>projection</b> أعمدة، والـ <b>selection</b> شرط، والـ <b>sortOrder</b> ترتيب."
    ],
    [
     "<b>Example</b>: selection <code>price &gt; ?</code> with <code>{\"50\"}</code> on prices 10, 120, 300, 50 returns the two rows 120 and 300.",
     "مثال: الشرط أكبر من 50 على الأسعار 10 و 120 و 300 و 50 بيرجع <b>صفين</b> بس."
    ],
    [
     "<b>SQLite</b> = built-in database. <code>openOrCreateDatabase</code>, <code>execSQL</code> (no result), <code>insert</code> (row ID or -1), <code>rawQuery</code> (Cursor), then close.",
     "الـ <b>SQLite</b> هي الجاهزة في Android: نفتح، وننفذ بـ <code>execSQL</code>، ونضيف بـ <code>insert</code>، ونقرا بـ <code>rawQuery</code>، ونقفل."
    ],
    [
     "<b>SQLiteOpenHelper</b>: <code>onCreate</code> makes the tables, <code>onUpgrade</code> changes them.",
     "الـ <b>SQLiteOpenHelper</b>: الأولى <code>onCreate</code> بتعمل الجداول، والتانية <code>onUpgrade</code> بتحدثها."
    ],
    [
     "<b>Internet</b>: no network on the main thread; a repository hides the data source; check <code>isConnected( )</code> first.",
     "الإنترنت: ممنوع على الـ <b>main thread</b>، والـ repository بيخبي المصدر، واختبر <code>isConnected( )</code> الأول."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Essay</b>: describe and draw the interaction between content provider, other classes and storage (Exam 2025/26, 6 marks).",
     "سؤال مقالي: ارسم واشرح التفاعل بين الـ provider والباقي، فاينل <bdi dir=\"ltr\">2025/26</bdi>."
    ],
    [
     "<b>Essay</b>: describe core components of content providers (Exam 2024/25, 8 marks).",
     "سؤال مقالي: اشرح المكونات الأساسية، فاينل <bdi dir=\"ltr\">2024/25</bdi>."
    ],
    [
     "<b>MCQ</b>: stores the mapping from authorities = <b>content resolver</b> (Exam 2025/26); handles data requests = <b>server side</b>; identifies data = <b>content URI</b> (Exam 2024/25); manages data sharing = <b>content provider</b> (Exam 2023/24 Summer).",
     "اختياري: صاحب الـ mapping هو الـ <b>resolver</b>، والـ provider هو الـ <b>server side</b>، واللي بيحدد البيانات هو الـ <b>URI</b>."
    ],
    [
     "<b>False</b>: the resolver provides access to <b>activities</b> (Exam 2024/25 and 2023/24 Summer); contacts and calendars are built-in <b>services</b> (Exam 2025/26).",
     "جمل <b>غلط</b>: إن الـ resolver بيوصل للـ activities، وإن الـ contacts والـ calendar services."
    ],
    [
     "<b>True</b>: CursorLoader is used to access a content provider through the UI (Exam 2024/25); a content provider presents data to external applications (Exam 2023/24 Summer).",
     "جمل <b>صح</b>: الـ CursorLoader بيوصل للـ provider من الـ UI، والـ provider بيعرض بيانات لتطبيقات تانية."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Definitions",
   "ar_h": "التعريفات",
   "pts": [
    [
     "<b>Mobile application:</b> a software application designed to run on smartphones, tablets and other mobile devices.",
     "الـ mobile application هو software application معمول للموبايل والتابلت."
    ],
    [
     "<b>Native:</b> built for one platform with its libraries. <b>Web based:</b> hosted on the web, opened in the browser with HTML5. <b>Hybrid:</b> a web app inside a thin native container.",
     "الـ native لمنصة واحدة، والـ web من المتصفح، والـ hybrid ويب جوه غلاف native."
    ],
    [
     "<b>Activity:</b> single screen. <b>View:</b> item on it. <b>Layout:</b> invisible container that manages positions and sizes. <b>Event:</b> action when the user interacts.",
     "الـ activity شاشة، والـ view عنصر، والـ layout وعاء مش باين، والـ event لما المستخدم يعمل حاجة."
    ],
    [
     "<b>Unique because of hardware restrictions:</b> small screen, limited battery, changing connection, sensors.",
     "المميز في الموبايل هو قيود الـ hardware: شاشة صغيرة وبطارية محدودة واتصال متغير."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Native against web based",
   "ar_h": "الـ native قصاد الـ web",
   "pts": [
    [
     "<b>Native pros:</b> fast, hardware access, in the stores, approved, SDK tools. <b>Cons:</b> expensive, costly maintenance, slow updates, lost among many apps.",
     "الـ native سريع وبيوصل للجهاز ومتراجع، بس غالي وتحديثه بطيء."
    ],
    [
     "<b>Web pros:</b> one code base, no store, fast release, nothing to download. <b>Cons:</b> limited device access, many browsers, hard to discover, security not checked.",
     "الـ web كود واحد وبينزل بسرعة، بس محدود وصعب تلاقيه ومش متراجع."
    ],
    [
     "<b>Table of the book:</b> HTML5 has only geolocation and swipe; native and hybrid have everything; only native is fast.",
     "من الجدول: الـ HTML5 له الـ geolocation والـ swipe بس، والـ native لوحده السريع."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "The development process",
   "ar_h": "مراحل التطوير",
   "pts": [
    [
     "<b>Slides:</b> Initiation, Design, Development, Acceptance (testing), Support.",
     "مراحل السلايدز بالترتيب: <span class=\"ltr\">Initiation, Design, Development, Acceptance, Support</span>"
    ],
    [
     "<b>Design:</b> process flow, wire frame, storyboard, architecture design, test planning.",
     "الـ design خمس أجزاء: الخطوات، وعناصر الشاشة، والـ storyboard، والـ architecture، وخطة الاختبار."
    ],
    [
     "<b>Releases:</b> prototype (proof of concept), alpha (core, not fully tested), beta (most, light testing), release candidate (all, tested).",
     "النسخ أربعة: فكرة، ثم الأساسي، ثم أغلبه، ثم كله ومتجرب."
    ],
    [
     "<b>Book:</b> Inception, Design (UX then UI), Development, Stabilization, Deployment.",
     "مراحل الكتاب بالترتيب: <span class=\"ltr\">Inception, Design, Development, Stabilization, Deployment</span>"
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Issues and considerations",
   "ar_h": "المشاكل والاعتبارات",
   "pts": [
    [
     "<b>Five design issues:</b> operating system, screen, connectivity, battery, hardware (availability and time delay).",
     "خمس مشاكل: النظام، والشاشة، والاتصال، والبطارية، والـ hardware."
    ],
    [
     "<b>Cycles:</b> Android one per activity; iOS one for the app and one for the view.",
     "الـ Android دورة لكل activity، والـ iOS دورتين."
    ],
    [
     "<b>iOS:</b> sandbox, strict multitasking. <b>Android:</b> permissions in the manifest, fragmentation, services.",
     "الـ iOS فيه sandbox وصارم، والـ Android فيه permissions واختلاف أجهزة."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Only the 2023/2024 papers of the Flutter syllabus.</b> The Android finals did not ask this lecture.",
     "المحاضرة دي في امتحانات 2023/2024 بس. الـ finals بتاعة الـ Android ماجابتش منها."
    ],
    [
     "<b>Two essays, 5 marks each:</b> the development process, and native against web based (Final 2023/24).",
     "سؤالين مقالي، كل واحد بخمس درجات: مراحل التطوير، والـ native ضد الـ web (Final 2023/24)."
    ],
    [
     "<b>Choices in both papers:</b> definition of a mobile application, layout, event, and why mobile development is unique (Final and Midterm 2023/24).",
     "اختياري جه في الورقتين: تعريف الـ mobile application، والـ layout، والـ event، وليه الموبايل مميز."
    ],
    [
     "<b>Midterm only:</b> language of hybrid apps, legacy language (Java), HTML5 for multimedia, native definition, Android is not an app type, advantages of development platforms, characteristics of mobile apps (Midterm 2023/24).",
     "في الـ midterm بس: لغة الـ hybrid، واللغة القديمة Java، والـ HTML5 للـ multimedia، وتعريف الـ native، وإن Android مش نوع app، ومميزات منصات التطوير، وصفات الـ mobile apps."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Flutter in short",
   "ar_h": "الـ Flutter باختصار",
   "pts": [
    [
     "Open source framework by <b>Google</b>: natively compiled, multi-platform, <b>single codebase</b>. Parts: SDK and widget framework.",
     "هو framework من Google، كود واحد لكل المنصات. وجزئينه الـ SDK ومكتبة الـ widgets."
    ],
    [
     "<b>Advantages:</b> high performance, immediate updates, custom widgets, mild learning curve. <b>Disadvantages:</b> large files, few third-party libraries, issues with iOS.",
     "مميزاته: أداء، وتحديث فوري، و widgets، وسهولة. وعيوبه: حجم كبير، ومكتبات قليلة، ومشاكل iOS."
    ],
    [
     "<b>Commands:</b> flutter doctor, flutter create, flutter pub get, flutter run.",
     "الأوامر أربعة: فحص، وإنشاء، وتنزيل packages، وتشغيل."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Dart in short",
   "ar_h": "الـ Dart باختصار",
   "pts": [
    [
     "<b>Benefits:</b> optimized for UI, productive development, fast on all platforms.",
     "فوايدها تلاتة: للواجهات، وتطوير سريع، وسريعة في كل مكان."
    ],
    [
     "<b>Modes:</b> production (default, speed, ignores asserts and types); checked (catches type errors at run time).",
     "الـ production للسرعة، والـ checked بيمسك أخطاء الأنواع."
    ],
    [
     "<b>Variables:</b> var fixes the type at the first value; <code>String?</code> allows null; const at compile time, final once, late before use.",
     "الـ var بيثبت على أول قيمة، وعلامة الاستفهام بتسمح بالـ null، و const و final و late."
    ],
    [
     "<b>Functions:</b> <code>bool isEven(int n) =&gt; n % 2 == 0;</code> <code>[ ]</code> positional optional, <code>{ }</code> named.",
     "مثال الـ function المختصرة: <code>bool isEven(int n) =&gt; n % 2 == 0;</code>"
    ],
    [
     "<b>Classes:</b> <code>Laptop(this.id, this.name, this.ram);</code> extends, @override, with for mixins, <code>..</code> for the cascade.",
     "الـ constructor بـ <code>this.id</code>، والوراثة بـ extends، والـ mixin بـ with."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "App structure and widgets",
   "ar_h": "شكل الـ app والـ widgets",
   "pts": [
    [
     "main, runApp, MaterialApp, Scaffold, Center, Text. The widgets are written in <b>build( )</b>.",
     "بالترتيب من بره لجوه، وكل الـ widgets جوه الـ build: <span class=\"ltr\">MaterialApp, Scaffold, Center, Text</span>"
    ],
    [
     "<b>Stateless</b> is immutable. <b>Stateful</b> keeps state and rebuilds with <b>setState( )</b>.",
     "الـ stateless ثابت، والـ stateful بيترسم تاني بـ setState."
    ],
    [
     "<b>Scaffold:</b> appBar, body, floatingActionButton, bottomNavigationBar, drawer.",
     "الـ Scaffold فيه خمس أجزاء: فوق، والمحتوى، والزرار، وتحت، والجنب."
    ],
    [
     "<b>Layout:</b> Container, Center, Column, Row, SingleChildScrollView. <b>Expanded</b> shares free space, <b>SizedBox</b> makes a gap.",
     "الـ layout خمسة، ومعاهم Expanded بيقسم الفاضي و SizedBox بيعمل مسافة."
    ],
    [
     "<b>Lab widgets:</b> TextFormField with validator, Card, ListTile, ListView.builder, GridView.count, ThemeData.",
     "بتوع الـ lab: الـ TextFormField والـ Card والـ ListTile والـ ListView والـ GridView والـ ThemeData."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Only the 2023/2024 papers of the Flutter syllabus.</b> The Android finals did not ask Flutter; the 2025 labs use it.",
     "في امتحانات 2023/2024 بس. الـ finals بتاعة Android ماجابتهوش، بس الـ labs شغالة بيه."
    ],
    [
     "<b>Two essays, 5 marks each:</b> advantages and disadvantages of Flutter; the two runtime modes of Dart (Final 2023/24).",
     "سؤالين مقالي بخمس درجات: مميزات وعيوب Flutter، والـ runtime modes بتاعة Dart (Final 2023/24)."
    ],
    [
     "<b>Four code questions:</b> isEven, class Laptop with 3 objects, the code of a Center text and a FloatingActionButton, the result of a Row with three Expanded (Final 2023/24).",
     "أربع أسئلة كود: الـ isEven، والـ Laptop، وكود النص والزرار، ونتيجة الـ Row (Final 2023/24)."
    ],
    [
     "<b>Choices in both papers:</b> Dart, Flutter as the open source framework, purpose of Scaffold, stateless widget, button types (Final and Midterm 2023/24).",
     "اختياري في الورقتين: تعريف Dart، و Flutter، ووظيفة الـ Scaffold، والـ stateless، وأنواع الزراير."
    ],
    [
     "<b>Also asked:</b> runApp, build, SizedBox, Key, Image, flutter create, import, benefits of Dart, the stateful widget refreshes the screen (2023/24 papers).",
     "وجه كمان: runApp و build و SizedBox و Key و Image و flutter create و import وفوايد Dart، وإن الـ stateful هو اللي بيعمل refresh للشاشة."
    ]
   ]
  }
 ]
};
