// Egyptian Arabic for Operating Systems, aligned item by item with os.js and extra/os.js.
window.AR = window.AR || {};
AR.os = {
 "lectures": {
  "1": {
   "notes": [
    {
     "h": "يعني إيه operating system؟ أهدافه والـ 4 components",
     "pts": [
      "الـ <b>OS</b> هو برنامج بيقف <b>وسيط بين الـ user</b> بتاع الكمبيوتر <b>وبين الـ hardware</b>.",
      "<b>أهداف الـ OS (3)</b>:<br>(1) إنه <b>يشغّل برامج الـ user</b> ويسهّل حل مشاكل الـ user<br>(2) يخلّي الـ computer system <b>مريح (convenient)</b> في الاستخدام<br>(3) يستخدم الـ hardware بطريقة <b>efficient</b>.",
      "الرسمة المتقسمة طبقات \"Four Components of a Computer System\": الـ users من 1 لـ n فوق، وبعدهم الـ system والـ application programs (زي الـ compiler والـ assembler والـ text editor والـ database system)، وبعدهم الـ operating system، وتحت خالص الـ computer hardware."
     ],
     "figH": {
      "os-four-components": "الـ 4 components بتوع الـ computer system، طبقة ورا طبقة"
     }
    },
    {
     "h": "الـ OS بيعمل إيه، تعريفه، وإزاي الكمبيوتر بيبدأ (startup)",
     "pts": [
      "ده <b>بيعتمد على وجهة النظر</b>: الـ users عايزين راحة و<b>سهولة استخدام</b> و<b>performance كويس</b> ومش فارق معاهم الـ resource utilization؛ الكمبيوتر المشترك (زي الـ <b>mainframe</b> والـ <b>minicomputer</b>) لازم يرضّي كل الـ users؛ الـ <b>workstations</b> ليها resources خاصة بيها بس غالبًا بتستخدم resources مشتركة من الـ <b>servers</b>؛ الأجهزة الـ <b>handheld</b> فقيرة في الـ resources ومتظبطة للـ usability وعمر البطارية؛ وفيه كمبيوترات (الـ <b>embedded</b> computers اللي في الأجهزة والعربيات) ملهاش user interface تقريبًا أو خالص.",
      "<b>الـ OS هو resource allocator</b>: بيدير كل الـ resources وبيحكم بين الطلبات اللي بتتعارض عشان الاستخدام يبقى efficient وعادل.",
      "<b>الـ OS هو control program</b>: بيتحكم في تنفيذ البرامج عشان يمنع الأخطاء والاستخدام الغلط للكمبيوتر.",
      "مفيش تعريف واحد متفق عليه. \"كل حاجة الـ vendor بيبعتهالك لما تطلب OS\" تقريب كويس (بس بيختلف جدًا).",
      "الـ <b>Kernel</b> هو \"البرنامج الوحيد اللي شغال طول الوقت على الكمبيوتر\". أي حاجة تانية يا إما <b>system program</b> (جاي مع الـ OS) يا إما <b>application program</b>.",
      "الـ <b>Bootstrap program</b>: بيتحمّل أول ما الجهاز يشتغل أو يعمل reboot؛ غالبًا متخزن في <b>ROM أو EPROM</b> (اسمها <b>firmware</b>)؛ بيعمل initialize لكل حاجة في السيستم؛ و<b>بيحمّل الـ OS kernel ويبدأ تشغيله</b>."
     ],
     "figH": {
      "os-startup": "تشغيل الكمبيوتر: من لحظة الـ power-up لحد ما الـ OS يشتغل"
     }
    },
    {
     "h": "تنظيم الـ computer system والـ interrupts",
     "pts": [
      "فيه CPU واحد أو أكتر والـ device controllers متوصلين ببعض عن طريق <b>common bus</b> بيدّيهم access لـ <b>shared memory</b>؛ الـ CPUs والأجهزة بيشتغلوا في نفس الوقت وبيتنافسوا على الـ memory cycles. والرسمة (slide 10، اسمها Computer-system operation) فيها الـ CPU، والـ disk controller ومعاه الـ disks، والـ USB controller ومعاه الـ mouse والـ keyboard والـ printer، والـ graphics adapter ومعاه الـ monitor، وكلهم على common bus واصل للـ memory.",
      "الـ <bdi dir=\"ltr\">I/O&nbsp;devices</bdi> والـ CPU بيشتغلوا <b>concurrently</b>. كل <b>device controller</b> مسؤول عن نوع معين من الأجهزة وعنده <b>local buffer</b>. الـ CPU بينقل الداتا بين الـ main memory والـ local buffers؛ والـ <bdi dir=\"ltr\">I/O</bdi> بيبقى من الجهاز للـ local buffer بتاع الـ controller.",
      "الـ device controller بيبلّغ الـ CPU إنه خلّص شغله عن طريق إنه يعمل <b>interrupt</b>.",
      "الـ interrupt بينقل التحكم للـ <b>interrupt service routine</b>، غالبًا عن طريق الـ <b>interrupt vector</b> (فيه عناوين كل الـ service routines). والـ interrupt architecture لازم <b>تحفظ عنوان الـ instruction اللي اتقاطعت</b>.",
      "الـ <b>trap</b> (أو <b>exception</b>) هو <b>interrupt جاي من الـ software</b> سببه يا إما <b>error</b> يا إما <b>طلب من الـ user</b>. الـ OS هو <b>interrupt driven</b>.",
      "<b>التعامل مع الـ interrupt</b>: الـ OS بيحفظ حالة الـ CPU بإنه يخزن الـ registers والـ program counter؛ بيعرف نوع الـ interrupt اللي حصل عن طريق الـ <b>polling</b> أو الـ <b>vectored interrupt system</b>؛ وفيه أجزاء code منفصلة بتقرر هيتعمل إيه لكل نوع interrupt."
     ],
     "figH": {
      "os-sys-org": "تنظيم الـ computer system: الـ CPUs والـ device controllers على bus واحد",
      "os-interrupts": "الـ interrupt بيوصل للـ CPU إزاي وبيتعامل معاه إزاي"
     }
    },
    {
     "h": "الـ <bdi dir=\"ltr\">I/O&nbsp;structure</bdi>، الـ storage، والـ DMA",
     "pts": [
      "الـ <b><bdi dir=\"ltr\">Synchronous&nbsp;I/O</bdi></b>: بعد ما الـ <bdi dir=\"ltr\">I/O</bdi> يبدأ، التحكم بيرجع لبرنامج الـ user <b>بس لما الـ <bdi dir=\"ltr\">I/O</bdi> يخلص</b> (wait instruction بتخلي الـ CPU idle لحد الـ interrupt الجاي، أو <b>wait loop</b> (تنافس على الوصول للـ memory))؛ بالكتير <bdi dir=\"ltr\">I/O&nbsp;request</bdi> واحد مستني، مفيش <bdi dir=\"ltr\">I/O</bdi> في نفس الوقت.",
      "الـ <b><bdi dir=\"ltr\">Asynchronous&nbsp;I/O</bdi></b>: بعد ما الـ <bdi dir=\"ltr\">I/O</bdi> يبدأ، التحكم بيرجع لبرنامج الـ user <b>من غير ما يستنى</b> الـ <bdi dir=\"ltr\">I/O</bdi> يخلص. الـ <b>System call</b>: طلب للـ OS إنه يسمح للـ user يستنى لحد ما الـ <bdi dir=\"ltr\">I/O</bdi> يخلص. الـ <b>device-status table</b> فيها entry لكل <bdi dir=\"ltr\">I/O&nbsp;device</bdi> بتوضح نوعه وعنوانه وحالته. والـ OS بيدوّر في الـ <bdi dir=\"ltr\">I/O&nbsp;device&nbsp;table</bdi> عشان يعرف حالة الجهاز ويعدّل الـ entry <b>عشان يضيف فيها الـ interrupt</b>.",
      "تعريفات الـ storage: الوحدة الأساسية للـ storage في الكمبيوتر هي الـ <b>bit</b>، وممكن يشيل قيمة من اتنين، 0 أو 1. أي storage تاني في الكمبيوتر مبني على <b>مجموعات من الـ bits</b>؛ ولو عندك bits كفاية، الكمبيوتر يقدر يمثّل أرقام وحروف وصور وأفلام وأصوات وdocuments وبرامج، وغيرهم. الـ <b>byte</b> فيه 8 bits، وفي أغلب الكمبيوترات هو أصغر حتة storage مريحة: مثلًا أغلب الكمبيوترات مفيهاش instruction تنقل bit بس فيها instruction تنقل byte. الـ <b>word</b> (مصطلح أقل استخدامًا) هي الوحدة الأساسية للداتا في الـ architecture بتاع الكمبيوتر، ومتكونة من byte أو أكتر: كمبيوتر عنده registers <bdi dir=\"ltr\">64-bit</bdi> و memory addressing <bdi dir=\"ltr\">64-bit</bdi> غالبًا الـ words بتاعته <bdi dir=\"ltr\">64-bit</bdi> (8 bytes). والكمبيوتر بينفذ عمليات كتير بحجم الـ word بتاعه مش byte byte.",
      "الـ storage في الكمبيوتر، ومعاه أغلب الـ throughput، بيتقاس ويتعامل معاه بالـ <b>bytes</b> ومجموعات الـ bytes:<span class=\"ltr\">KB (kilobyte) = 1,024 B<br>MB (megabyte) = 1,024² B<br>GB (gigabyte) = 1,024³ B<br>TB (terabyte) = 1,024⁴ B<br>PB (petabyte) = 1,024⁵ B</span>والمصنّعين غالبًا بيقرّبوا الأرقام دي ويقولوا إن الـ megabyte مليون byte والـ gigabyte مليار byte. قياسات الـ networking استثناء من القاعدة دي: بتتقاس بالـ <b>bits</b>، عشان الـ networks بتنقل الداتا bit bit.",
      "الـ <b>Main memory</b>: الـ storage الكبير الوحيد اللي الـ CPU يقدر يوصله مباشرة؛ random access؛ وغالبًا <b>volatile</b>. الـ <b>Secondary storage</b>: امتداد للـ main memory بمساحة كبيرة و<b>nonvolatile</b>.",
      "الـ <b>Hard disks</b>: أطباق (platters) معدن أو زجاج جامدة عليها مادة تسجيل مغناطيسي؛ سطح الديسك متقسم منطقيًا لـ <b>tracks</b>، وكل track متقسم لـ <b>sectors</b>؛ الـ <b>disk controller</b> بيحدد التعامل المنطقي بين الجهاز والكمبيوتر. الـ <b>Solid-state disks</b>: أسرع من الـ hard disks، وهي nonvolatile؛ فيها <b>technologies مختلفة</b>؛ وبقت منتشرة أكتر.",
      "الـ <b>Storage hierarchy</b> (من السريع الصغير الغالي للبطيء الكبير الرخيص):<span class=\"ltr\">registers → cache → main memory → solid-state disk → hard disk → optical disk → magnetic tapes</span>ومترتبة حسب <b>السرعة، التكلفة، والـ volatility</b>.",
      "الرسمة (slide 18، اسمها Storage-Device Hierarchy): هرم من 7 مستويات فوق بعض، الأضيق فوق والأعرض تحت:<span class=\"ltr\">registers, cache, main memory, solid-state disk, hard disk, optical disk, magnetic tapes</span>وبين كل مستويين جنب بعض فيه سهمين، واحد طالع لفوق وواحد نازل لتحت.",
      "الـ <b>Caching</b> <b>مبدأ مهم، بيتعمل على مستويات كتير</b> في الكمبيوتر (في الـ hardware، والـ operating system، والـ software): الداتا اللي بتستخدم بتتنسخ مؤقتًا من storage أبطأ لـ storage أسرع. الـ storage الأسرع (الـ cache) بيتشاف الأول عشان نعرف الداتا موجودة فيه ولا لأ: لو موجودة بتستخدمها من الـ cache على طول (سريع)؛ لو مش موجودة بتنسخها للـ cache وتستخدمها من هناك. الـ cache أصغر من الـ storage اللي بيعمله cache، فـ <b>الـ cache management مشكلة design مهمة</b>: حجم الـ cache والـ <b>replacement policy</b>. والـ main memory نفسها ممكن تعتبرها cache للـ secondary storage.",
      "فيه <b>Device driver</b> لكل device controller <b>عشان يدير الـ <bdi dir=\"ltr\">I/O</bdi></b>: بيدّي interface موحد بين الـ controller والـ kernel.",
      "الـ <b>DMA (Direct Memory Access)</b>: بيستخدم مع <b>الـ <bdi dir=\"ltr\">I/O&nbsp;devices</bdi> السريعة</b> اللي بتنقل بسرعة قريبة من سرعة الـ memory. الـ device controller بينقل <b>blocks</b> من الداتا من الـ buffer <b>مباشرة للـ main memory من غير تدخل الـ CPU</b>. <b>interrupt واحد بس لكل block</b>، بدل interrupt لكل byte.",
      "الرسمة (slide 20، اسمها Direct Memory Access Structure): الـ <bdi dir=\"ltr\">CPU (*N)</bdi> جواه thread of execution و cache. بين الـ cache والـ memory (اللي فيها instructions و data) فيه سهمين في الاتجاهين: <b>instruction execution cycle</b> و<b>data movement</b>. وبين الـ CPU والـ <bdi dir=\"ltr\">device (*M)</bdi> فيه 3 أسهم: <b><bdi dir=\"ltr\">I/O&nbsp;request</bdi></b> (من الـ CPU للـ device)، والـ <b>data</b> (في الاتجاهين)، و<b>interrupt</b> (من الـ device للـ CPU). وفيه سهم <b>DMA</b> في الاتجاهين بيوصّل الـ device بالـ memory مباشرة من غير ما يعدّي على الـ CPU."
     ],
     "figH": {
      "os-io-structure": "الـ I/O الـ synchronous والـ asynchronous: الـ control بيرجع للبرنامج إمتى",
      "os-units": "وحدات الـ storage: من الـ bit للـ bytes وأكبر",
      "os-storage-hierarchy": "ترتيب أجهزة الـ storage: السرعة والحجم والتكلفة",
      "os-caching": "الـ caching: بننسخ الـ data في storage أسرع",
      "os-dma": "تركيبة الـ direct memory access (DMA)",
      "os-dma-irq": "من غير DMA ومعاه: interrupt لكل byte قصاد interrupt واحد لكل block"
     }
    },
    {
     "h": "الـ performance بتاع مستويات الـ storage (slide 33)",
     "pts": [
      "النقل بين المستويات ممكن يكون explicit أو implicit. الداتا \"A\" بتنتقل كده:<span class=\"ltr\">disk → main memory → cache → hardware register</span>",
      "في الـ Multitasking: لازم دايمًا تستخدم <b>أحدث قيمة</b> أيًا كان مكانها. في الـ Multiprocessors: الـ hardware لازم يوفر <b>cache coherency</b> عشان كل الـ CPUs تشوف أحدث قيمة. في الـ Distributed systems: ممكن يبقى فيه كذا نسخة من نفس الداتا (أعقد كمان)."
     ],
     "figH": {
      "os-storage-levels": "مقارنة أداء مستويات الـ storage",
      "os-migrate": "الـ data \"A\" وهي طالعة من الـ disk لحد الـ register"
     }
    },
    {
     "h": "الـ computer-system architecture وهيكل الـ OS",
     "pts": [
      "أغلب الأنظمة بتستخدم general-purpose processor واحد (ومعاه special-purpose processors).",
      "أنظمة الـ <b>Multiprocessors</b> استخدامها وأهميتها بيزيدوا؛ واسمها كمان <b>parallel systems</b> أو <b>tightly-coupled systems</b>. مميزاتها:<br>(1) الـ <b>increased throughput</b><br>(2) الـ <b>economy of scale</b><br>(3) الـ <b>increased reliability</b>.",
      "• في الـ <b>asymmetric multiprocessing</b> كل processor متخصصله <b>task معينة</b>.<br>• وفي الـ <b>symmetric multiprocessing (SMP)</b> كل processor بيعمل <b>كل الـ tasks</b>.",
      "الـ <b>Dual-core design</b> فيه multi-chip و<b>multicore</b>؛ كل core ليه الـ registers والـ cache بتوعه، وبيشاركوا الـ memory. وفيه أنظمة فيها كل الـ chips، يعني <b>chassis جواه كذا system منفصل</b>.",
      "شكل (slide 22، اسمها A Dual-Core Design): فيه chip واحدة جواها مربعين، <b>CPU core0</b> و<b>CPU core1</b>؛ كل core ليه <b>registers</b> فوق الـ <b>cache</b> بتاعه. الخطوط اللي طالعة من الـ caches الاتنين بتتجمع وتنزل لـ <b>memory</b> واحدة برا الـ chip.",
      "شكل الـ memory في multiprogrammed system: الـ OS عند address 0، وبعده job 1 … job 4 لحد 512M."
     ],
     "figH": {
      "os-dualcore": "تصميم الـ dual-core: اتنين cores بيشاركوا memory واحدة",
      "os-multiprog": "الـ multiprogramming: الـ CPU يفضل شغال وهي الـ jobs مستنية الـ I/O"
     }
    },
    {
     "h": "عمليات الـ OS: الـ dual mode والـ timer",
     "pts": [
      "الـ OS <b>interrupt driven</b>، يعني فيه hardware interrupts من الأجهزة؛ و software interrupts (<b>exception أو trap</b>): زي الـ software error (القسمة على صفر)، أو طلب خدمة من الـ OS؛ ومشاكل تانية زي الـ infinite loops والـ processes اللي بتعدّل في بعض.",
      "الـ <b>Dual-mode operation</b> بتخلي الـ OS يحمي نفسه وباقي الـ system components، وفيها وضعين: <b>user mode</b> و<b>kernel mode</b>. الـ <b>mode bit</b> جاي من الـ hardware، وبيدّي القدرة إننا نفرّق امتى السيستم بيشغّل user code وامتى بيشغّل kernel code (الـ <b>kernel بـ 0 والـ user بـ 1</b>).",
      "فيه instructions <b>privileged</b>، ماينفعش تتنفذ غير في الـ kernel mode. الـ <b>system call</b> بتغير الـ mode لـ kernel (بـ trap، والـ mode bit بيبقى 0)؛ والرجوع من الـ call بيرجّعه user (والـ mode bit بيبقى 1).",
      "الرسمة (slide 27، اسمها Transition from User to Kernel Mode): شريطين بينهم خط. الشريط اللي فوق هو الـ <b>user process</b> (user mode، والـ mode bit بيبقى 1)، وفيه:<span class=\"ltr\">\"user process executing\" → \"calls system call\"</span>سهم مكتوب عليه <b><bdi dir=\"ltr\">trap, mode bit = 0</bdi></b> بينزل للشريط اللي تحت، الـ <b>kernel</b> (kernel mode، والـ mode bit بيبقى 0)، لـ \"execute system call\". وبعدين سهم مكتوب عليه <b><bdi dir=\"ltr\">return, mode bit = 1</bdi></b> بيطلع تاني لـ \"return from system call\" في شريط الـ user.",
      "الـ CPUs بقت بتدعم multi-mode operation أكتر، زي mode للـ <b>virtual machine manager (VMM)</b> عشان الـ guest VMs.",
      "الـ <b>Timer</b> بيمنع الـ infinite loop أو إن process تستحوذ على الـ resources: بيتظبط إنه يعمل interrupt بعد فترة؛ counter بيقل مع الـ physical clock؛ الـ OS هو اللي بيظبطه (<b>privileged instruction</b>)؛ بيعمل interrupt لما يوصل صفر؛ بيتظبط قبل ما الـ process تتعملها schedule عشان الـ OS يرجع ياخد التحكم أو يقفل برنامج عدّى الوقت المسموحله."
     ],
     "figH": {
      "os-intr-kinds": "interrupt من الـ hardware ولا من الـ software؟ صنّف الأحداث",
      "os-modes": "الـ dual mode: التحويل من الـ user mode للـ kernel mode والرجوع",
      "os-timer": "الـ timer: بيمنع أي process إنها تستولى على الـ CPU"
     }
    },
    {
     "h": "إدارة الـ process والـ memory والـ storage والـ <bdi dir=\"ltr\">I/O</bdi>؛ الـ protection والـ security",
     "pts": [
      "الـ <b>Process</b> هي برنامج شغال (program in execution)، وحدة شغل جوه السيستم. <b>الـ program حاجة passive، والـ process حاجة active</b>. الـ process محتاجة resources عشان تخلّص شغلها (زي الـ CPU والـ memory والـ <bdi dir=\"ltr\">I/O</bdi> والـ files، وكمان initialization data)؛ ولما تخلص لازم الـ resources اللي ينفع تتستخدم تاني ترجع تتستخدم. الـ <b>single-threaded</b> process ليها <b>program counter واحد</b> بيحدد مكان الـ instruction الجاية اللي هتتنفذ؛ والـ process بتنفذ الـ instructions ورا بعض، واحدة واحدة، لحد ما تخلص. الـ <b>multi-threaded</b> process ليها <b>program counter لكل thread</b>. وغالبًا السيستم بيبقى فيه processes كتير، شوية user وشوية operating system، شغالين concurrently على CPU واحد أو أكتر: الـ concurrency بتحصل بتقسيم الـ CPUs بين الـ <bdi dir=\"ltr\">processes/threads</bdi>.",
      "<b>أنشطة الـ process management</b>: إنشاء ومسح الـ user والـ system processes؛ عمل suspend وresume للـ processes؛ وتوفير mechanisms للـ <b>synchronization</b> والـ <b>communication</b> والتعامل مع الـ <b>deadlock</b>.",
      "عشان تشغّل برنامج، لازم كل (أو جزء من) الـ instructions تبقى في الـ memory، وكل (أو جزء من) الداتا اللي البرنامج محتاجها تبقى في الـ memory. الـ <b>Memory management</b> بيحدد إيه اللي يبقى في الـ memory وامتى، عشان يحسّن الـ CPU utilization وسرعة استجابة الكمبيوتر للـ users.",
      "<b>أنشطة الـ memory management</b>: متابعة أنهي أجزاء من الـ memory مستخدمة ومين بيستخدمها؛ تقرير أنهي processes وداتا تدخل الـ memory أو تخرج منها؛ و<b>allocating وdeallocating لمساحة الـ memory</b> حسب الحاجة.",
      "الـ <b>Storage management</b>: الـ OS بيدّي view موحد ومنطقي للـ data storage: بيحوّل الخصائص الفيزيائية لوحدة storage منطقية اسمها الـ <b>file</b>. كل medium بيتحكم فيه device (زي الـ disk drive والـ tape drive)؛ وخصائصه بتختلف في الـ access speed، والـ capacity، والـ data-transfer rate، والـ access method (sequential أو random). الـ <b>File-system management</b>: الـ files غالبًا بتتنظم في directories؛ وفي أغلب الأنظمة فيه access control بيحدد مين يقدر يوصل لإيه. أنشطة الـ OS: إنشاء ومسح الـ files والـ directories، والـ primitives للتعامل معاهم، وعمل mapping للـ files على الـ secondary storage، وعمل backup للـ files على storage media ثابتة (non-volatile).",
      "الـ <b>Mass-storage management</b>: غالبًا الـ disks بتستخدم عشان نخزن داتا مش هتكفي في الـ main memory أو داتا لازم تتحفظ فترة \"طويلة\". الإدارة الصح ليها <b>أهمية أساسية</b>: سرعة الكمبيوتر كلها متوقفة على الـ disk subsystem والـ algorithms بتاعته. أنشطة الـ OS: <b>الـ free-space management والـ storage allocation والـ disk scheduling</b>. فيه storage مش لازم يبقى سريع (‡ غالبًا اسمه tertiary storage): زي الـ optical storage والـ magnetic tape، وبرضه لازم يتدار (من الـ OS أو الـ applications)، وبيختلف ما بين <b>WORM</b> (اختصار لـ <bdi dir=\"ltr\">write-once, read-many-times</bdi>) و<b>RW</b> (اختصار لـ read-write).",
      "من أغراض الـ OS إنه <b>يخبي تفاصيل الـ hardware devices</b> عن الـ user. والـ <b><bdi dir=\"ltr\">I/O&nbsp;subsystem</bdi></b> مسؤول عن: memory management بتاع الـ <bdi dir=\"ltr\">I/O</bdi> ومنها <b>buffering</b> (تخزين الداتا مؤقتًا وهي بتتنقل)، والـ <b>caching</b> (تخزين أجزاء من الداتا في storage أسرع عشان الـ performance)، والـ <b>spooling</b> (إن output بتاع job يتداخل مع input بتاع jobs تانية)؛ وinterface عام للـ device drivers؛ وdrivers لـ hardware devices معينة.",
      "الـ <b>Protection</b>: أي mechanism بي<b>تحكم في access</b> الـ processes أو الـ users للـ resources اللي الـ OS معرّفها. الـ <b>Security</b>: <b>دفاع</b> السيستم ضد <b>الهجمات</b> الداخلية والخارجية (زي الـ denial-of-service والـ viruses والـ identity theft والـ theft of service).",
      "الأنظمة غالبًا بتفرّق بين الـ users الأول، عشان تحدد مين يقدر يعمل إيه. هويات الـ users (<b>user IDs</b> أو security IDs) فيها اسم ورقم مربوط بيه، واحد لكل user؛ وبعدين الـ user ID بيتربط بكل الـ files والـ processes بتاعة الـ user ده عشان يتحدد الـ access control. الـ group identifier (<b>group ID</b>) بيسمح إننا نعرّف مجموعة users وندير الـ controls بتاعتهم، وبعدين بيتربط هو كمان بكل process وfile. والـ <b>privilege escalation</b> بتخلي الـ user يتحول لـ effective ID بصلاحيات أكتر."
     ]
    }
   ],
   "cards": [
    "برنامج بيقف وسيط بين الـ user بتاع الكمبيوتر والـ hardware.",
    "يشغّل برامج الـ user ويسهّل حل المشاكل؛ يخلي السيستم مريح في الاستخدام؛ يستخدم الـ hardware بكفاءة (efficiently).",
    "الـ hardware والـ operating system والـ application programs والـ users.",
    "بيدير كل الـ resources؛ وبيحكم بين الطلبات المتعارضة عشان الاستخدام يبقى efficient وعادل.",
    "بيتحكم في تنفيذ البرامج عشان يمنع الأخطاء والاستخدام الغلط للكمبيوتر.",
    "البرنامج الوحيد اللي شغال طول الوقت على الكمبيوتر.",
    "بيتحمّل عند تشغيل الجهاز/الـ reboot من الـ ROM أو EPROM (firmware)؛ بيعمل initialize للسيستم، ويحمّل الـ kernel ويشغّله.",
    "ده interrupt جاي من الـ software سببه error أو طلب من الـ user.",
    "هو table فيها عناوين كل الـ interrupt service routines.",
    "الـ Polling، أو الـ vectored interrupt system.",
    "الـ controller بينقل blocks مباشرة بين الـ buffer والـ main memory من غير الـ CPU؛ وفيه interrupt واحد لكل block، مش لكل byte.",
    "الـ registers والـ cache والـ main memory والـ SSD والـ hard disk والـ optical disk والـ magnetic tape.",
    "الـ increased throughput والـ economy of scale والـ increased reliability.",
    "في الـ asymmetric كل processor ليه task معينة.<br>وفي الـ symmetric كل processor بيعمل كل الـ tasks.",
    "الـ kernel mode بـ 0، والـ user mode بـ 1.",
    "عشان يمنع الـ infinite loops أو إن process تستحوذ على الـ resources؛ الـ OS بيرجع ياخد التحكم لما الـ counter يوصل صفر.",
    "الـ Protection بتتحكم في الـ access للـ resources؛ الـ security بتدافع ضد الهجمات الداخلية والخارجية.",
    "الـ buffering: تخزين مؤقت أثناء النقل.<br>الـ caching: نسخة أسرع عشان الـ performance.<br>الـ spooling: الـ output بتاع job يتداخل مع الـ input بتاع jobs تانية."
   ],
   "qa": [
    "(1) يشغّل برامج الـ user ويسهّل حل مشاكل الـ user.<br>(2) يخلي الـ computer system مريح في الاستخدام.<br>(3) يستخدم الـ hardware بطريقة efficient.",
    "مفيش تعريف واحد متفق عليه. الـ OS برنامج بيقف وسيط بين الـ user والـ hardware. هو resource allocator (بيدير كل الـ resources وبيحكم بين الطلبات المتعارضة عشان الاستخدام يبقى efficient وعادل) وكمان control program (بيتحكم في تنفيذ البرامج عشان يمنع الأخطاء والاستخدام الغلط). \"كل حاجة الـ vendor بيبعتها\" ده تقريب؛ والبرنامج الوحيد اللي شغال طول الوقت هو الـ kernel، وأي حاجة تانية يا system program يا application program.",
    "الـ interrupt غالبًا بيطلع من الـ hardware (زي device controller خلّص <bdi dir=\"ltr\">I/O</bdi>) وبيبقى asynchronous؛ بينقل التحكم للـ interrupt service routine عن طريق الـ interrupt vector. الـ trap (exception) هو interrupt جاي من الـ software سببه يا error (زي القسمة على صفر أو invalid memory access) يا برنامج user بيطلب خدمة من الـ OS (system call).",
    "عشان الـ <bdi dir=\"ltr\">I/O&nbsp;devices</bdi> السريعة اللي بتنقل بسرعة قريبة من سرعة الـ memory. الـ device controller بينقل blocks كاملة من الداتا من الـ buffer بتاعه مباشرة للـ main memory من غير تدخل الـ CPU، وبيعمل interrupt واحد بس لكل block بدل واحد لكل byte، فالـ CPU بيفضى لشغل تاني.",
    "الـ Multiprogramming (batch) بيحط كذا job في الـ memory عشان الـ CPU دايمًا يلاقي حاجة يشغلها؛ لما job تستنى (زي <bdi dir=\"ltr\">I/O</bdi>) الـ OS بيحوّل لـ job تانية. هدفه كفاءة الـ CPU؛ ومفيش تفاعل مع الـ user. الـ Timesharing (multitasking) بيبدّل الـ CPU بين الـ jobs بسرعة جدًا لدرجة إن الـ users يقدروا يتفاعلوا مع كل برنامج شغال؛ الـ response time لازم يبقى أقل من ثانية، ومحتاج CPU scheduling وswapping وvirtual memory.",
    "فيه hardware mode bit بيفرّق بينهم (الـ kernel بـ 0 والـ user بـ 1). في الـ kernel mode الـ OS يقدر ينفذ privileged instructions ويوصل لكل الـ resources. في الـ user mode البرامج ماتقدرش تنفذ privileged instructions. الـ system call بتعمل trap للـ kernel mode والرجوع بيرجّعه user mode. ده بيحمي الـ OS وباقي الـ components من برامج الـ user.",
    "(1) الـ Hardware: بيوفر الـ computing resources الأساسية (الـ CPU والـ memory والـ <bdi dir=\"ltr\">I/O&nbsp;devices</bdi>).<br>(2) الـ Operating system: بيتحكم وينسّق استخدام الـ hardware بين الـ applications والـ users المختلفين.<br>(3) الـ Application programs: بتحدد الطرق اللي بتستخدم بيها resources السيستم عشان تحل مشاكل الـ users الحسابية (زي الـ word processors والـ compilers والـ web browsers والـ database systems والـ video games).<br>(4) الـ Users: ناس، أجهزة، كمبيوترات تانية.",
    "الـ bootstrap program بيتحمّل أول ما الجهاز يشتغل أو يعمل reboot. غالبًا متخزن في ROM أو EPROM (اسمها firmware). بيعمل initialize لكل حاجة في السيستم، وبيحمّل الـ operating system kernel ويبدأ تشغيله.",
    "أنظمة الـ multiprocessor استخدامها وأهميتها بيزيدوا؛ واسمها كمان parallel systems أو tightly-coupled systems. مميزاتها:<br>(1) الـ increased throughput<br>(2) الـ economy of scale<br>(3) الـ increased reliability. ليها نوعين: الـ asymmetric multiprocessing، وفيه كل processor متخصصله task معينة؛ والـ symmetric multiprocessing (SMP)، وفيه كل processor بيعمل كل الـ tasks.",
    "الـ Protection هي أي mechanism بيتحكم في access الـ processes أو الـ users للـ resources اللي الـ OS معرّفها. الـ Security هي دفاع السيستم ضد الهجمات الداخلية والخارجية، زي الـ denial-of-service والـ viruses والـ identity theft والـ theft of service."
   ],
   "quiz": [
    [
     "صح. الـ Static RAM هي أسرع RAM (بتستخدم في الـ caches، وهي \"CMOS SRAM\" في جدول الـ storage) وهي volatile.",
     "هي volatile، بس أبطأ من الـ SRAM عشان لازم تتعملها refresh. وفي الواقع هي اللي بتستخدم للـ main memory. خلي بالك إن جدول الـ storage في الـ slide (slide 33) كاتب \"CMOS SRAM\" كـ technology للـ main memory؛ ‡ بس الـ main memory الحقيقية DRAM.",
     "ذاكرة read-only و non-volatile (زي المكان اللي الـ bootstrap متخزن فيه).",
     "الـ EEPROM دي non-volatile (بتحتفظ بالداتا من غير كهربا) وكمان بطيئة في الكتابة، فهي غلط من الناحيتين: لا هي الأسرع ولا هي volatile."
    ],
    [
     "الـ RAM هي الـ main (primary) memory، مش secondary storage.",
     "الـ SSDs أسرع وبقت منتشرة، بس الإجابة الكلاسيك هي الـ magnetic disk.",
     "الـ magnetic tape بطيء وsequential-access، وبيستخدموه للـ backup والأرشيف (ده اللي الـ slide بتقول عليه \"some storage need not be fast\"، في Topic 1، جزء Mass-Storage Management؛ ‡ غالبًا اسمه tertiary storage)، مش هو الـ secondary storage المنتشر.",
     "صح. الـ hard (magnetic) disk هو أشهر secondary storage."
    ],
    [
     "صح. الـ access في الـ Flash (SSD) بياخد <bdi dir=\"ltr\">25,000–50,000</bdi> ns مقابل <bdi dir=\"ltr\">80–250</bdi> ns للـ main memory، والـ flash بتبقى nonvolatile.",
     "هي صح: الـ flash بتبقى nonvolatile وأبطأ من الـ DRAM."
    ],
    [
     "صح. الـ hardware interrupts جاية من الأجهزة؛ والـ software interrupts هي <bdi dir=\"ltr\">traps/exceptions</bdi> (errors أو system calls).",
     "الـ slides بتقول إن الـ OS interrupt driven من الـ hardware والـ software الاتنين."
    ],
    [
     "الـ kernel هو البرنامج الوحيد اللي شغال طول الوقت. الـ system والـ application programs هم كل الباقي.",
     "صح. أي حاجة غير الـ kernel يا system program يا application program."
    ],
    [
     "الـ RAM بتبقى volatile، فالـ bootstrap كان هيضيع لما الجهاز يطفي.",
     "صح. الـ bootstrap متخزن في ROM أو EPROM (firmware)."
    ],
    [
     "ده مكتوب صريح كـ activity من أنشطة الـ memory management.",
     "صح. أنشطة الـ memory management: متابعة الـ memory المستخدمة، تقرير إيه يدخل/يخرج، و<bdi dir=\"ltr\">allocating/deallocating</bdi> للمساحة."
    ],
    [
     "صح. الـ SSDs أسرع من الـ hard disks وnonvolatile.",
     "الـ slide بتقول: \"Solid-state disks – faster than hard disks\"."
    ],
    [
     "الإشارة اللي بيبعتها الـ device controller لما يخلّص عملية دي اسمها hardware interrupt. الـ trap بيطلع من الـ software، مش من device (Topic 1).",
     "صح. المحاضرة بتعرّف الـ trap أو الـ exception إنه software-generated interrupt سببه يا إما error (زي القسمة على صفر) يا إما طلب من الـ user لخدمة من الـ OS (Topic 1، جزء Common Functions of Interrupts).",
     "الجدول اللي فيه عناوين كل الـ interrupt service routines ده اسمه الـ interrupt vector، والـ CPU بيستخدمه عشان يلاقي الـ handler الصح؛ ده مش trap.",
     "ضبط الـ timer ده privileged instruction الـ OS بينفذها في الـ kernel mode عشان يرجع ياخد الكنترول بعدين. الـ trap ده interrupt event، مش instruction للـ timer."
    ],
    [
     "الـ main memory بتبقى volatile وفاضية لما الجهاز يشتغل.",
     "صح. الـ bootstrap program بيشتغل أول ما الجهاز يفتح أو يعمل reboot، فلازم يكون محطوط في ROM أو EPROM اللي هي non-volatile (firmware)؛ هو اللي بيعمل initialize للسيستم ويحمّل الـ kernel (Topic 1، جزء Computer Startup).",
     "الـ cache ذاكرة صغيرة وسريعة بس volatile، فبتبقى فاضية أول ما الجهاز يفتح ومينفعش تشيل البرنامج اللي بيشغّل الكمبيوتر؛ الـ bootstrap موجود في الـ <bdi dir=\"ltr\">ROM/EPROM</bdi>.",
     "الـ kernel على الـ disk، بس الـ bootstrap اللي بيحمّله موجود في الـ firmware."
    ],
    [
     "الـ interrupt لكل byte ده اللي بيحصل من غير DMA، لما الـ CPU ينقل كل byte بنفسه. الـ DMA معمول أصلًا عشان نتجنب ده مع الـ high-speed devices.",
     "الـ interrupt لكل word برضه نقل الـ CPU هو اللي ماسكه بوحدات صغيرة. مع الـ DMA الـ controller بينقل الـ block كله ويعمل interrupt مرة واحدة بس لكل block.",
     "صح. الـ controller بينقل الـ block كله، وبعدين يعمل interrupt مرة واحدة.",
     "الـ controller لسه بيعمل interrupt مرة عشان يقول إنه خلّص."
    ],
    [
     "الـ increased throughput ده الميزة رقم 1 في ليستة المحاضرة: processors أكتر يعني شغل أكتر في وقت أقل، فهو مش الإجابة.",
     "الـ economy of scale ده الميزة رقم 2 في المحاضرة: الـ processors بيتشاركوا الـ peripherals والـ storage والكهربا، فالـ multiprocessor بيتكلف أقل من كذا system منفصلين.",
     "الـ increased reliability ده الميزة رقم 3 في المحاضرة: لو processor وقع الباقيين بيكمّلوا شغل (graceful degradation)، فهو موجود في الليستة.",
     "الاختيار الصح. المميزات التلاتة المذكورة هي الـ throughput والـ economy of scale والـ reliability."
    ],
    [
     "صح. الـ kernel بـ 0 والـ user بـ 1 (الـ system call بتخليه 0، والرجوع بيخليه 1).",
     "الـ 1 ده الـ mode bit بتاع الـ user mode. الـ system call بتقلبه 0 (kernel)، ولما الـ call ترجع بيرجع 1 تاني (Topic 1، جزء dual-mode operation).",
     "الـ dual mode فيه modeين بس، user وkernel، فالـ bit يا 0 يا 1. الـ modes الزيادة زي VMM mode بتيجي من الـ multi-mode CPUs، مش من الـ dual-mode bit.",
     "الـ mode bit الـ hardware هو اللي بيظبطه حسب الكود user ولا kernel؛ مالوش أي علاقة بالـ process priority، اللي دي تبع الـ CPU scheduling."
    ],
    [
     "إن كل processor ياخد task معينة ده تعريف المحاضرة للـ asymmetric multiprocessing، يعني عكس الـ SMP.",
     "صح. المحاضرة بتعرّف الـ symmetric multiprocessing إن كل processor بيعمل كل الـ tasks، أما في الـ asymmetric multiprocessing كل processor بياخد task معينة (Topic 1، جزء Multiprocessors).",
     "ده نوع من الـ <bdi dir=\"ltr\">asymmetric (master/slave) multiprocessing</bdi>.",
     "الـ Multiprocessors بتبقى tightly coupled وبتشارك الـ memory."
    ]
   ],
   "extra": [
    [
     "بالعكس: في المحاضرة الـ kernel mode بيبقى 0 والـ user mode بيبقى 1، والبرنامج بيبدأ في الـ user mode.",
     "صح. الـ user mode قيمته 1، والـ system call بتعمل trap للـ kernel mode (0)، والرجوع من الـ call بيرجّع الـ bit للـ user mode (1).",
     "الـ system call لازم تحوّل للـ kernel mode، وإلا الـ privileged instructions ماكانتش هتتنفذ عشان الخدمة.",
     "برامج الـ user مابتشتغلش بالـ kernel-mode bit؛ ده كان هيبوّظ فكرة الـ dual-mode protection."
    ],
    [
     "لو كود الـ user يقدر يظبط الـ timer، الـ process كانت هتقدر تمسك الـ CPU للأبد، وده بالظبط اللي الـ timer بيمنعه.",
     "صح. الـ OS بيظبط الـ timer قبل ما يعمل schedule للـ process، وتحميله privileged instruction؛ ولما الـ counter يوصل صفر بيحصل interrupt يرجّع التحكم للـ OS."
    ],
    [
     "الـ interrupt vector فيه عناوين الـ interrupt service routines، مش حالة كل device.",
     "الـ page table بتعمل mapping للـ pages على الـ frames؛ مالهاش علاقة بحالة الأجهزة.",
     "صح. فيها entry لكل device (النوع، العنوان، الحالة)، والـ OS بيدوّر فيها عشان يلاقي حالة الجهاز ويعدّلها.",
     "الـ local buffer فيه الداتا اللي بتتنقل، مش المعلومات عن حالة كل device."
    ],
    [
     "الـ Registers أسرع من الـ cache، والـ solid-state disks فوق (أسرع من) الـ hard disks.",
     "الـ Cache لازم ييجي قبل الـ main memory: هو بين الـ registers والـ main memory.",
     "الـ Solid-state disks أسرع من الـ hard disks، فالـ SSD ييجي قبل الـ hard disk.",
     "صح. ده الـ hierarchy بتاع المحاضرة، مترتب حسب السرعة والتكلفة والـ volatility."
    ],
    [
     "صح. ده تعريف الـ spooling في المحاضرة.",
     "ده الـ buffering، مهمة تانية من مهام الـ <bdi dir=\"ltr\">I/O-subsystem</bdi>.",
     "تخزين أجزاء من الداتا في storage أسرع عشان الـ performance ده تعريف المحاضرة للـ caching، وده دور تاني من أدوار الـ <bdi dir=\"ltr\">I/O&nbsp;subsystem</bdi> غير الـ spooling.",
     "نقل block كامل من الـ buffer بتاع الـ controller للـ main memory من غير الـ CPU ده الـ DMA (Direct Memory Access)، مش spooling."
    ],
    [
     "الـ protection هي الـ mechanism اللي بيتحكم في access الـ processes أو الـ users للـ resources اللي الـ OS معرّفها؛ الدفاع ضد الهجمات ده security.",
     "صح. الـ Security هي الدفاع ضد الهجمات الداخلية والخارجية (زي الـ denial-of-service والـ viruses والـ identity theft والـ theft of service)؛ والـ protection هي access control."
    ],
    [
     "ده تقريب المصنّعين (1 MB ≈ مليون B)، مش اصطلاح الـ OS اللي هو 1,024² bytes.",
     "ده خلط بين الاصطلاحين:<span class=\"ltr\">1.5 × 1,024 × 1,000</span>أما الـ MB فهو:<span class=\"ltr\">1,024 × 1,024 bytes</span>",
     "صح. الحساب:<span class=\"ltr\">1.5 × 1,024 × 1,024 = 1.5 × 1,048,576 = 1,572,864 bytes</span>",
     "ده عدد الـ bits (× 8). السؤال عايز bytes."
    ],
    [
     "صح. الـ DMA بيعمل interrupt واحد لكل block (16 block)؛ وinterrupt لكل byte هيبقى:<span class=\"ltr\">16 × 1,024 = 16,384</span>",
     "الـ DMA بيعمل interrupt مرة لكل block، مش مرة للنقل كله، و\"without\" معناها لكل byte، مش لكل block.",
     "بالعكس: الـ DMA هو اللي بيقلل الـ interrupts لواحد لكل block.",
     "الـ DMA لسه بيعمل interrupt للـ CPU مرة بعد كل block."
    ],
    [
     "دي الفكرة الأساسية للـ multiprogramming (batch systems)، والـ timesharing بيبني عليها.",
     "صح. الـ Timesharing بيبدّل الـ jobs كتير جدًا لدرجة إن الـ users يقدروا يتفاعلوا معاها؛ المحاضرة بتدّي هدف إن الـ response time يبقى <bdi dir=\"ltr\">&lt;&nbsp;1&nbsp;second</bdi>.",
     "ده وصف الـ multiprogramming اللي بيبدّل بس لما الـ job تستنى.",
     "ده الـ asymmetric multiprocessing، وده hardware architecture، مش timesharing."
    ],
    [
     "في جدول الـ storage levels، الـ cache بيديره الـ hardware، مش الـ compiler. الـ compiler بيدير الـ registers بس.",
     "الـ main memory بيديرها الـ operating system.",
     "الـ Solid-state disks بيديرها الـ operating system.",
     "صح. الـ compiler هو اللي بيقرر أنهي قيم تتحط في الـ registers (الحجم <bdi dir=\"ltr\">&lt;&nbsp;1&nbsp;KB</bdi>، والـ access من <bdi dir=\"ltr\">0.25–⁠0.5&nbsp;ns</bdi>)."
    ],
    [
     "غلط، الـ device-status table فيها نوع وعنوان وحالة كل جهاز <bdi dir=\"ltr\">I/O</bdi>.",
     "صح. الـ interrupt بينقل التحكم للـ service routine عن طريق الـ interrupt vector، وفيه عناوين كل الـ service routines.",
     "غلط، الـ local buffer بتاع الـ device controller بيشيل الداتا اللي بتتنقل، مش عناوين routines.",
     "غلط، الـ bootstrap program بيعمل initialize للسيستم ويحمّل الـ kernel لما الجهاز يشتغل أو يعمل reboot."
    ],
    [
     "غلط، الـ device controller بيبلّغ بـ interrupt عادي من الـ hardware، أما الـ trap فجاي من الـ software.",
     "صح. الـ trap (أو exception) هو interrupt جاي من الـ software، سببه يا error يا طلب من الـ user."
    ],
    [
     "غلط، الـ DMA بينقل blocks للـ memory مباشرة والـ spooling بيداخل الـ output والـ input بتوع الـ jobs، ومفيش فيهم حاجة بتحدد نوع الـ interrupt.",
     "غلط، الـ mode bit بيفرق بين كود الـ user وكود الـ kernel، والـ timer بيمنع process إنها تحتكر الـ CPU.",
     "غلط، دول شغل الـ <bdi dir=\"ltr\">I/O</bdi> subsystem في إدارة الـ memory، مش طرق لتحديد نوع الـ interrupt.",
     "صح. في التعامل مع الـ interrupt الـ OS بيعرف نوعه بالـ polling أو بالـ vectored interrupt system."
    ],
    [
     "غلط، ده أول هدف من أهداف الـ OS.",
     "غلط، ده تاني هدف من أهداف الـ OS.",
     "صح. توفير الـ resources الأساسية ده دور الـ hardware في المكونات الأربعة، مش هدف من أهداف الـ OS.",
     "غلط، ده تالت هدف من أهداف الـ OS."
    ],
    [
     "صح. الـ application programs بتحدد إزاي الـ resources تتستخدم لحل مشاكل الـ users، والـ compilers والـ web browsers والـ video games من أمثلتها في المحاضرة.",
     "غلط، الـ hardware هو الـ CPU والـ memory والـ <bdi dir=\"ltr\">I/O&nbsp;devices</bdi> اللي بتوفر الـ resources الأساسية.",
     "غلط، الـ operating system (زي Windows وLinux) بيتحكم وينسّق استخدام الـ hardware.",
     "غلط، الـ users هم ناس أو أجهزة أو كمبيوترات تانية."
    ],
    [
     "غلط، الحكم بين الطلبات المتعارضة ده دور الـ OS كـ resource allocator.",
     "صح. الـ OS كـ control program بيتحكم في تنفيذ البرامج عشان يمنع الأخطاء والاستخدام الغلط، أما الحكم بين الطلبات المتعارضة فده شغل الـ resource allocator."
    ],
    [
     "غلط، الـ bootstrap program بيشتغل لما الجهاز يقوم أو يعمل reboot عشان يحمّل الـ kernel، مش شغال طول الوقت.",
     "صح. الـ kernel هو البرنامج الوحيد اللي شغال طول الوقت، وأي حاجة تانية يا system program يا application program.",
     "غلط، الـ system program بييجي مع الـ OS بس مش هو الـ kernel.",
     "غلط، الـ device driver بيدّي interface موحد بين الـ device controller والـ kernel."
    ],
    [
     "صح. الـ bootstrap program بيتحمّل لما الجهاز يشتغل، وبيعمل initialize للسيستم ويحمّل الـ kernel ويشغّله.",
     "غلط، تحميل الـ kernel وتشغيله هو بالظبط شغل الـ bootstrap program."
    ],
    [
     "غلط، الرجوع من غير ما يستنى ده الـ <bdi dir=\"ltr\">Asynchronous&nbsp;I/O</bdi>.",
     "غلط، الـ timer interrupt بيرجّع التحكم للـ OS من الـ process، ومالوش علاقة برجوع الـ <bdi dir=\"ltr\">I/O</bdi>.",
     "صح. في الـ <bdi dir=\"ltr\">Synchronous&nbsp;I/O</bdi> التحكم بيرجع بس لما الـ <bdi dir=\"ltr\">I/O</bdi> يخلص، فبيبقى فيه request واحد بالكتير مستني.",
     "غلط، الـ device-status table بيستخدمها الـ OS مع الـ <bdi dir=\"ltr\">Asynchronous&nbsp;I/O</bdi> عشان يتابع حالة كل جهاز."
    ],
    [
     "غلط، ده التقريب بتاع المصنّعين (الـ GB مليار byte)، مش <bdi dir=\"ltr\">1,024³</bdi>.",
     "غلط، الرقم ده هو <bdi dir=\"ltr\">2 KB</bdi> بس.",
     "غلط، الرقم ده هو <bdi dir=\"ltr\">2 MB</bdi> بس.",
     "صح. الحساب:<span class=\"ltr\">2 × 1,024³ = 2 × 1,073,741,824 = 2,147,483,648 B</span>"
    ],
    [
     "غلط، الـ byte فيه 8 bits بس، وده أصغر حتة مريحة مش الـ word.",
     "غلط، الـ 4 bytes دول <bdi dir=\"ltr\">32-bit</bdi> بس.",
     "صح. الحساب:<span class=\"ltr\">64 bits ÷ 8 = 8 bytes</span>زي مثال المحاضرة بالظبط.",
     "غلط، الـ 64 هو عدد الـ bits في الـ word مش عدد الـ bytes."
    ],
    [
     "غلط، الـ networking استثناء، وبيتقاس بالـ bits.",
     "صح. قياسات الـ networking بتبقى بالـ bits، عشان الـ networks بتنقل الداتا bit bit."
    ],
    [
     "صح. الـ main memory بتبقى random access وغالبًا volatile، والـ secondary storage هو الامتداد الـ nonvolatile.",
     "غلط، الـ nonvolatile ده وصف الـ secondary storage.",
     "غلط، الـ main memory بتبقى random access.",
     "غلط، في جدول الـ performance الـ compiler بيدير الـ registers، أما الـ main memory فبيديرها الـ operating system."
    ],
    [
     "غلط، الـ 4 ده حجم الـ block بالـ KB، مش عدد الـ blocks.",
     "صح. الحساب:<span class=\"ltr\">32 KB ÷ 4 KB = 8 blocks</span>والـ DMA بيعمل interrupt واحد بس لكل block.",
     "غلط، ده لو فيه interrupt لكل KB، والـ DMA مش كده.",
     "غلط، الرقم ده لو فيه interrupt لكل byte، وده بالظبط اللي الـ DMA بيمنعه."
    ],
    [
     "غلط، الـ compiler بيدير الـ registers.",
     "صح. الجدول بيقول إن الـ cache بيديرها الـ hardware.",
     "غلط، الـ OS بيدير الـ main memory والـ solid-state disk والـ magnetic disk.",
     "غلط، الـ device controller مسؤول عن نوع أجهزة معين، مش عن الـ cache."
    ],
    [
     "صح. المحاضرة بتقول إن الـ main memory ممكن تعتبرها cache للـ secondary storage.",
     "غلط، المحاضرة بتقول صراحة إن الـ main memory ممكن تتعتبر cache للـ secondary storage."
    ],
    [
     "صح. الـ multiprocessors محتاجة cache coherency من الـ hardware عشان كل الـ CPUs تشوف أحدث قيمة.",
     "غلط، الـ spooling هو تداخل الـ output بتاع job مع الـ input بتاع jobs تانية.",
     "غلط، الـ DMA بيخلي الـ device controller ينقل blocks للـ memory من غير الـ CPU.",
     "غلط، الـ privilege escalation بيخلي الـ user يتحوّل لـ effective ID بصلاحيات أكتر."
    ],
    [
     "غلط، الـ batch systems هي الـ multiprogramming اللي بيحط كذا job في الـ memory.",
     "غلط، الـ timesharing (multitasking) بيبدّل الـ CPU بين الـ jobs عشان الـ users يتفاعلوا.",
     "غلط، الـ embedded computers جوه الأجهزة والعربيات وملهاش user interface تقريبًا.",
     "صح. الـ multiprocessor systems اسمها كمان parallel systems أو tightly-coupled systems."
    ],
    [
     "غلط، إن كل processor يعمل كل الـ tasks ده الـ symmetric multiprocessing (SMP).",
     "صح. في الـ asymmetric multiprocessing كل processor ليه task معينة، أما إنه يعمل كل الـ tasks فده الـ SMP."
    ],
    [
     "غلط، الـ swapping بيدخّل ويطلّع الـ processes لما متكفيش الـ memory، مش هو اللي بيشغّل process مش متحمّلة كلها.",
     "غلط، الـ job scheduling بيختار الـ job اللي تشتغل في الـ multiprogramming.",
     "صح. الـ virtual memory بتسمح بتشغيل processes مش موجودة كلها في الـ memory.",
     "غلط، الـ DMA بينقل blocks بين الجهاز والـ main memory من غير الـ CPU."
    ],
    [
     "غلط، الـ cache coherency حاجة لازم الـ hardware يوفرها في الـ multiprocessors، مش mode.",
     "غلط، الـ polling طريقة لتحديد نوع الـ interrupt، مش mode للـ CPU.",
     "غلط، الـ DMA طريقة نقل للأجهزة السريعة، مش mode للـ CPU.",
     "صح. مثال المحاضرة على الـ multi-mode هو الـ VMM mode للـ guest VMs."
    ],
    [
     "صح. الـ process management فيها إنشاء ومسح وإيقاف واستكمال الـ processes، ومعاها الـ synchronization والـ communication والـ deadlock handling.",
     "غلط، ده نشاط من أنشطة الـ memory management.",
     "غلط، ده نشاط من أنشطة الـ file-system management.",
     "غلط، ده الـ spooling، وده شغل الـ <bdi dir=\"ltr\">I/O</bdi> subsystem."
    ],
    [
     "غلط، الـ process management بتاعة إنشاء ومسح وإيقاف واستكمال الـ processes والـ synchronization والـ communication والـ deadlock handling.",
     "غلط، الـ memory management بتتابع استخدام الـ memory وتدخّل وتطلّع الـ processes وتعمل allocate وdeallocate.",
     "صح. المحاضرة بتقول إن الـ free-space management والـ storage allocation والـ disk scheduling من أنشطة الـ mass-storage management.",
     "غلط، الـ <bdi dir=\"ltr\">I/O</bdi> subsystem بتاع الـ buffering والـ caching والـ spooling والـ device drivers."
    ],
    [
     "صح. الـ <bdi dir=\"ltr\">I/O</bdi> subsystem بيعرّف الـ buffering إنه تخزين الداتا مؤقتًا وهي بتتنقل.",
     "غلط، ده بالظبط تعريف الـ buffering في المحاضرة، أما تخزين أجزاء من الداتا في storage أسرع فده الـ caching."
    ],
    [
     "غلط، الـ group ID بيعرّف مجموعة users وبيترتبط بكل process وfile.",
     "صح. الـ privilege escalation بيسمح للـ user يتحوّل لـ effective ID بصلاحيات أكتر.",
     "غلط، الـ user ID هو اسم ورقم لكل user بيستخدم في الـ access control.",
     "غلط، الـ dual mode بيفصل بين الـ user mode والـ kernel mode عشان يحمي الـ OS."
    ],
    [
     "غلط، الـ security هي الدفاع عن السيستم ضد الهجمات الداخلية والخارجية.",
     "غلط، الـ privilege escalation هو التحوّل لـ effective ID بصلاحيات أكتر.",
     "غلط، الـ dual mode بيخلي الـ OS يحمي نفسه بالفصل بين كود الـ user والـ kernel، مش ده التعريف المطلوب.",
     "صح. الـ protection هي أي mechanism للتحكم في وصول الـ processes أو الـ users للـ resources اللي الـ OS بيعرّفها."
    ],
    [
     "صح. كل device controller عنده local buffer، والـ CPU بينقل الداتا بينه وبين الـ main memory، والـ <bdi dir=\"ltr\">I/O</bdi> بيبقى من الجهاز للـ buffer.",
     "غلط، المحاضرة بتقول كده بالظبط: كل controller عنده local buffer والـ CPU بينقل الداتا بينه وبين الـ main memory."
    ],
    [
     "غلط، الـ mainframe كمبيوتر مشترك لازم يرضّي كل الـ users.",
     "غلط، الـ workstations ليها resources خاصة بس بتستخدم resources مشتركة من الـ servers.",
     "صح. الأجهزة الـ handheld فقيرة في الـ resources ومتظبطة للـ usability وعمر البطارية.",
     "غلط، الـ embedded computers (في الأجهزة والعربيات) ملهاش user interface تقريبًا."
    ],
    [
     "صح. الـ single-threaded process ليها program counter واحد، وبتنفذ الـ instructions بالترتيب لحد ما تخلص.",
     "غلط، program counter لكل thread ده وصف الـ multi-threaded process.",
     "غلط، المحاضرة بتقول إن الـ single-threaded process ليها program counter واحد.",
     "غلط، عدد الـ program counters مرتبط بعدد الـ threads، مش بعدد الـ CPUs."
    ]
   ]
  },
  "2": {
   "notes": [
    {
     "h": "مفهوم الـ Process",
     "pts": [
      "الـ OS بيشغّل برامج كتير مختلفة: الـ batch systems بتشغّل <b>jobs</b>؛ والـ time-shared systems بتشغّل <b>user programs أو tasks</b>. الكتاب بيستخدم job وprocess تقريبًا بنفس المعنى.",
      "الـ <b>Process</b> هي برنامج شغال (program in execution)؛ والتنفيذ لازم يمشي بشكل <b>sequential</b>.",
      "أجزاء الـ process في الـ memory (من الـ max address لحد 0): الـ <b>stack</b> (داتا مؤقتة زي الـ function parameters والـ return addresses والـ local variables) بيكبر لتحت؛ الـ <b>heap</b> (memory بتتعملها allocation وقت التشغيل، زي <code>new</code> و<code>delete</code> و<code>malloc</code> و<code>free</code>) بيكبر لفوق؛ الـ <b>data section</b> (الـ global والـ static variables: متعرّفة برة الـ main function و<b>أي function تقدر توصلها</b>)؛ الـ <b>text section</b> (كود البرنامج). وكمان النشاط الحالي: الـ <b>program counter</b> والـ processor registers.",
      "الـ program حاجة <b>passive</b> متخزنة على الـ disk (executable file)؛ والـ process حاجة <b>active</b>. الـ program بيبقى process لما الـ executable file بتاعه يتحمّل في الـ memory. <b>تشغيل البرنامج بيبدأ بـ GUI mouse clicks، أو إنك تكتب اسمه في الـ command line، إلخ.</b>",
      "البرنامج الواحد ممكن يبقى كذا process (زي كذا user بيشغّلوا نفس البرنامج)."
     ],
     "figH": {
      "os-proc-memory": "الـ process جوه الـ memory: الـ stack والـ heap والـ data والـ text"
     }
    },
    {
     "h": "الـ Process states والـ PCB",
     "pts": [
      "والـ process وهي بتتنفذ، الـ <b>state</b> بتاعتها بتتغير:",
      "• الـ <b>new</b>: بتتعمل.<br>• الـ <b>running</b>: الـ instructions بتتنفذ.<br>• الـ <b>waiting</b>: مستنية event (إن <bdi dir=\"ltr\">I/O</bdi> يخلص، أو signal).<br>• الـ <b>ready</b>: مستنية تاخد processor.<br>• الـ <b>terminated</b>: خلصت تنفيذ.",
      "الانتقالات (state diagram):<span class=\"ltr\">new →<i>admitted</i>→ ready →<i>scheduler dispatch</i>→ running<br>running →<i>interrupt</i>→ ready<br>running →<i>I/O or event wait</i>→ waiting →<i>I/O or event completion</i>→ ready<br>running →<i>exit</i>→ terminated</span>",
      "على processor واحد <b>process واحدة بس تبقى running</b> في أي لحظة؛ وممكن كتير يبقوا ready أو waiting.",
      "الـ <b>PCB (Process Control Block، أو task control block)</b> فيه: الـ <b>process state</b> (زي running أو waiting وغيرهم)؛ رقم الـ process؛ الـ <b>program counter</b> (مكان الـ instruction اللي عليها الدور)؛ الـ <b>CPU registers</b> (محتوى كل الـ registers الخاصة بالـ process)؛ معلومات الـ CPU-scheduling (الـ priorities والـ scheduling queue pointers)؛ معلومات الـ memory-management (الـ memory المتخصصة للـ process)؛ معلومات الـ accounting (الـ CPU المستخدم، الوقت اللي عدّى من البداية، الـ time limits)؛ معلومات الـ <bdi dir=\"ltr\">I/O&nbsp;status</bdi> (أجهزة الـ <bdi dir=\"ltr\">I/O</bdi> المتخصصة للـ process، لستة الـ open files).",
      "رسمة (slide 6، اسمها Process Control Block): عمود فيه fields من فوق لتحت: الـ <b>process state</b>، والـ <b>process number</b>، والـ <b>program counter</b>، والـ <b>registers</b>، والـ <b>memory limits</b>، والـ <b>list of open files</b>، وبعدين • • • (fields تانية).",
      "الـ <b>Threads</b>: الـ process ممكن يبقى ليها كذا program counter، فكذا thread of control يشتغلوا في نفس الوقت؛ وساعتها الـ PCB لازم يخزن تفاصيل كل thread."
     ],
     "figH": {
      "os-state-diagram": "الـ state diagram بتاع الـ process: كل state وكل انتقال",
      "os-pcb": "الـ process control block (PCB)، field ورا field"
     }
    },
    {
     "h": "الـ Process scheduling: الـ queues والـ schedulers",
     "pts": [
      "الهدف: أقصى استخدام للـ CPU، وتبديل الـ processes على الـ CPU بسرعة عشان الـ time sharing. الـ <b>process scheduler</b> بيختار من الـ processes المتاحة مين يتنفذ بعد كده على الـ CPU.",
      "الـ scheduler بيحتفظ بـ scheduling queues للـ processes. الـ <b>Job queue</b>: كل الـ processes اللي في السيستم. الـ <b>Ready queue</b>: كل الـ processes اللي موجودة في الـ main memory، جاهزة ومستنية تتنفذ. الـ <b>Device queues</b>: الـ processes اللي مستنية <bdi dir=\"ltr\">I/O&nbsp;device</bdi>. الـ processes بتتنقل بين الـ queues المختلفة.",
      "رسمة (slide 9، اسمها Ready queue والـ <bdi dir=\"ltr\">I/O&nbsp;device&nbsp;queues</bdi> المختلفة): كل queue ليها <b>queue header</b> فيه pointer <b>head</b> وpointer <b>tail</b>.<br>• الـ <b>Ready queue</b> فيها:<span class=\"ltr\">head → PCB7 → PCB2 → null, tail → PCB2</span>وكل PCB فيه الـ registers وغيرها.<br>• الـ <b>Mag tape unit 0</b> والـ <b>mag tape unit 1</b>: الـ head والـ tail الاتنين null (فاضيين).<br>• الـ <b>Disk unit 0</b> فيها:<span class=\"ltr\">head → PCB3 → PCB14 → PCB6 → null, tail → PCB6</span>• الـ <b>Terminal unit 0</b>: الـ head والـ tail الاتنين بيشاوروا على PCB5، وبعده null.<br>وفيه device queues تانية (• • •).",
      "رسمة (slide 10، اسمها Representation of process scheduling): الـ <b>queueing diagram</b> بيمثل الـ queues والـ resources والـ flows. الـ processes الجديدة بتدخل الـ <b>ready queue</b> وبعدين الـ <b>CPU</b> وبعدين تخرج (الـ process تخلص)، أو من الـ CPU تروح لطريق من أربعة، وكل واحد بيرجع للـ ready queue:<span class=\"ltr\"><b>I/O request</b> → <b>I/O queue</b> → <b>I/O</b><br><b>time slice expired</b><br><b>fork a child</b> → <b>child executes</b><br><b>wait for an interrupt</b> → <b>interrupt occurs</b></span>",
      "الـ <b><bdi dir=\"ltr\">I/O-bound</bdi></b> process: بتقضي وقت في الـ <bdi dir=\"ltr\">I/O</bdi> أكتر من الحسابات، <b>CPU bursts قصيرة وكتير</b>. الـ <b>CPU-bound</b> process: بتقضي وقت أكتر في الحسابات، <b>CPU bursts قليلة وطويلة جدًا</b>.",
      "الـ <b>Mobile multitasking</b>: فيه mobile systems (زي النسخ الأولى من iOS) بتسمح لـ <b>process واحدة بس تشتغل، والباقي suspended</b>. وبسبب مساحة الشاشة وقيود الـ user interface، الـ iOS بيوفر <b>foreground</b> process واحدة (بتتحكم فيها من الـ user interface) وكذا <b>background</b> process (في الـ memory وشغالة، بس مش ظاهرة على الشاشة، وعليها قيود). القيود منها: task واحدة قصيرة، واستقبال notifications للـ events، وtasks معينة طويلة زي الـ audio playback. الـ Android بيشغّل foreground وbackground بقيود أقل؛ والـ background process بتستخدم <b>service</b> عشان تعمل الـ tasks؛ والـ service تقدر تفضل شغالة حتى لو الـ background process اتعملها suspend، ومالهاش user interface وبتستخدم memory صغيرة.",
      "رسمة (slide 12، اسمها Addition of medium-term scheduling): الـ <b>medium-term scheduler</b> ممكن يتضاف لو الـ degree of multiprogramming محتاجة تقل: يشيل الـ process من الـ memory، يخزنها على الـ disk، ويرجّعها من الـ disk تاني عشان تكمّل تنفيذ (<b>swapping</b>). والرسمة فيها 3 طرق:<span class=\"ltr\"><b>ready queue</b> → <b>CPU</b> → <b>end</b><br>CPU → <b>I/O waiting queues</b> → <b>I/O</b> → ready queue<br>CPU → <b>swap out</b> → <b>partially executed swapped-out processes</b> → <b>swap in</b> → ready queue</span>"
     ],
     "figH": {
      "os-device-queues": "الـ ready queue والـ queues بتاعة أجهزة الـ I/O",
      "os-queueing": "الـ queueing diagram: الـ process بتتنقل بين الـ queues إزاي",
      "os-medium-term": "الـ medium-term scheduling: الـ swap out والـ swap in للـ processes"
     }
    },
    {
     "h": "الـ Context switch",
     "pts": [
      "لما الـ CPU يحوّل لـ process تانية، السيستم لازم <b>يحفظ state الـ process القديمة</b> و<b>يحمّل الـ state المحفوظة للـ process الجديدة</b>. ده اسمه <b>context switch</b>.",
      "الـ context بتاع الـ process بيتمثل في الـ <b>PCB</b>. رسمة (slide 7، اسمها CPU switch from process to process) فيها 3 أعمدة: process P0 والـ operating system و process P1:<span class=\"ltr\">P0 <b>executing</b> → <b>interrupt or system call</b> → OS: <b>save state into PCB0</b> … <b>reload state from PCB1</b> → P1 <b>executing</b><br>→ interrupt or system call → OS: <b>save state into PCB1</b> … <b>reload state from PCB0</b> → P0 executing</span>والـ P0 بتبقى <b>idle</b> من وقت الحفظ لحد ما ترجع تشتغل، والـ P1 كانت idle لحد الـ reload؛ وفي الآخر P0 بتشتغل تاني وP1 بتبقى <b>idle</b>.",
      "وقت الـ context-switch ده <b>overhead</b> صافي: السيستم مابيعملش أي شغل مفيد وهو بيبدّل. كل ما الـ OS والـ PCB يبقوا أعقد، الـ switch ياخد وقت أطول.",
      "ده بيعتمد على دعم الـ hardware: فيه hardware بيوفر <b>كذا register set لكل CPU</b>، فكذا context يبقوا متحمّلين مرة واحدة.",
      "اللي الـ kernel بيعمله: يحفظ الـ PC والـ registers والـ state بتاعة الـ process الشغالة في الـ PCB بتاعها؛ يحدّث الـ state بتاعتها (<bdi dir=\"ltr\">ready/waiting</bdi>) وينقلها للـ queue المناسبة؛ يختار الـ process الجاية؛ يرجّع الـ PC والـ registers ومعلومات الـ memory بتاعتها من الـ PCB؛ يحوّل لـ user mode وينط على الـ PC المحفوظ بتاعها."
     ],
     "figH": {
      "os-cpu-switch": "الـ CPU وهي بتنقل من الـ process P0 لـ P1 وترجع"
     }
    },
    {
     "h": "العمليات على الـ processes: الإنشاء والإنهاء",
     "pts": [
      "العمليات على الـ processes: السيستم لازم يوفر mechanisms لـ <b>process creation</b> و<b>process termination</b>.",
      "الـ Parents بيعملوا children، فبيتكوّن <b>tree of processes</b> (في Linux، الـ init (pid 1) ولاده login وkthreadd وsshd؛ والـ login ولاده bash، والـ bash ولاده ps وemacs). الـ processes بتتعرف بـ <b>process identifier (PID)</b>.",
      "<b>اختيارات مشاركة الـ resources</b>: الـ parent والـ children بيشاركوا كل الـ resources؛ أو الـ children بيشاركوا جزء منها؛ أو مفيش مشاركة خالص. <b>اختيارات التنفيذ</b>: يشتغلوا concurrently، أو الـ parent يستنى لحد ما الـ children يخلصوا.",
      "الـ <b>Address space (code block) ليها نوعين</b>: الـ child نسخة من الـ parent، أو الـ child بيتحمّل فيه برنامج.",
      "في UNIX، الـ <b><code>fork()</code></b> بتعمل process جديدة (بترجع 0 في الـ child، والـ PID بتاع الـ child في الـ parent، وقيمة <bdi dir=\"ltr\">&lt;&nbsp;0</bdi> لو فيه error)؛ والـ <b><code>exec()</code></b> بتتستخدم بعد <code>fork()</code> وبتستبدل الـ memory space بتاع الـ process ببرنامج جديد؛ والـ parent بيعمل <b><code>wait()</code></b>. في Windows، الـ <b><bdi dir=\"ltr\">CreateProcess()</bdi></b> (زي إنها تشغّل mspaint.exe) وبعدين <bdi dir=\"ltr\">WaitForSingleObject()</bdi>.",
      "الـ <b>Termination</b>: الـ process بتنفذ آخر statement وبعدين <b>بتطلب من الـ OS إنه يمسحها</b> باستخدام الـ system call <b><code>exit()</code></b>؛ الـ status data بترجع من الـ child للـ parent (عن طريق <b><code>wait()</code></b>)؛ والـ OS بيعمل deallocate للـ resources بتاعة الـ process.",
      "الـ Parent ممكن يوقف تنفيذ الـ children بالـ system call <b><code>abort()</code></b>. من الأسباب: الـ child عدّى الـ resources المتخصصة له؛ الـ task اللي اتدّت للـ child ماتبقاش مطلوبة؛ الـ parent بيخرج والـ OS مابيسمحش للـ child يكمّل لو الـ parent بتاعه خلص.",
      "فيه operating systems مابتسمحش إن child يفضل موجود لو الـ parent بتاعه خلص: <b>لو process خلصت، كل الـ children بتوعها لازم يخلصوا هما كمان</b>. الـ <b>Cascading termination</b>: كل الـ children والـ grandchildren إلخ بيتقفلوا؛ والـ OS هو اللي بيبدأ الـ termination.",
      "السطر ده:<pre>pid = wait(&amp;status);</pre>بيرجّع الـ status والـ pid بتاع الـ child اللي خلص. الـ <b>Zombie</b>: خلصت، بس مفيش parent مستنيها (الـ parent لسه ماعملش <code>wait()</code>). الـ <b>Orphan</b>: الـ parent بتاعها خلص من غير ما يعمل <code>wait()</code>."
     ],
     "figH": {
      "os-fork-life": "إنشاء الـ process وإنهاؤها: <bdi dir=\"ltr\">fork(), exec(), wait(), exit()</bdi>"
     }
    },
    {
     "h": "الـ Chrome multiprocess architecture وموديلات الـ IPC",
     "pts": [
      "فيه browsers كتير كانت شغالة بـ process واحدة <b>(وفيه لسه كده)</b>: لو موقع واحد عمل مشكلة، الـ browser كله ممكن يعلّق أو يوقع. الـ <b>Chrome</b> فيه 3 أنواع processes، أولها الـ <b>Browser</b> process (الـ UI، والـ disk والـ <bdi dir=\"ltr\">network&nbsp;I/O</bdi>)؛ والـ <b>Renderer</b> processes (بترسم الصفحات وبتتعامل مع الـ HTML والـ JavaScript؛ واحدة جديدة لكل website؛ شغالة في <b>sandbox</b> بيقيّد الـ disk والـ <bdi dir=\"ltr\">network&nbsp;I/O</bdi>، <b>فبيقلل تأثير الـ security exploits</b>)؛ و<b>Plug-in</b> process لكل نوع plug-in. رسمة (في slide 19 فيه screenshot لـ Chrome بأربع tabs): <b>كل tab بتمثل process لوحدها</b>.",
      "الـ Processes يا إما <b>independent</b> يا إما <b>cooperating</b> (تقدر تأثر أو تتأثر بغيرها، ومنها مشاركة الداتا).",
      "أسباب الـ cooperating processes: <b>مشاركة المعلومات/الداتا، تسريع الحسابات (computation speedup)، الـ modularity، الراحة (convenience)</b>. ومحتاجين <b>IPC</b>.",
      "فيه موديلين للـ IPC، هما <b>shared memory</b> و<b>message passing</b> (الرسمة: (a) message passing عن طريق message queue في الـ kernel؛ و(b) فيها shared-memory region بين process A وB).",
      "الـ <b>Shared memory</b>: منطقة memory متشاركة بين الـ processes اللي بتتواصل؛ التواصل تحت تحكم <b>الـ user processes، مش الـ OS</b>؛ والمشكلة الكبيرة هي <b>الـ synchronization</b> بين أفعالهم.",
      "الـ <b>Producer–consumer problem</b>: الـ producer بيطلّع معلومات والـ consumer بيستهلكها. الـ <b>Unbounded buffer</b>: مفيش حد عملي؛ الـ <b>bounded buffer</b>: حجمه ثابت."
     ],
     "figH": {
      "os-chrome": "تصميم Chrome الـ multiprocess قصاد browser بـ process واحدة"
     }
    },
    {
     "h": "الـ Message passing، الـ synchronization، الـ buffering والـ sockets",
     "pts": [
      "الـ Message passing: الـ processes بتتواصل وتعمل synchronize <b>من غير shared variables</b>. العمليات: <b><bdi dir=\"ltr\">send(message)</bdi></b> و<b><bdi dir=\"ltr\">receive(message)</bdi></b>؛ وحجم الرسالة ثابت أو متغير. الـ P والـ Q لازم يعملوا <b>communication link</b> ويتبادلوا الرسايل.",
      "مسائل التنفيذ: الـ links بتتعمل إزاي؛ ينفع link يوصل أكتر من اتنين processes؛ كام link لكل pair؛ الـ capacity بتاعة الـ link؛ حجم الرسالة ثابت ولا متغير؛ unidirectional ولا bidirectional.",
      "تنفيذ الـ link:<br>• الـ <b>physical</b>، زي الـ shared memory والـ hardware bus والـ network.<br>• الـ <b>logical</b>، يعني direct أو indirect، والـ synchronous أو asynchronous، والـ automatic أو explicit buffering.",
      "الـ <b>Direct</b>: كل واحد بيسمّي التاني:<span class=\"ltr\">send(P, msg), receive(Q, msg)</span>الـ links بتتعمل أوتوماتيك؛ كل link لـ pair واحد بالظبط؛ كل pair ليه link واحد بالظبط؛ وغالبًا bidirectional.",
      "الـ <b>Indirect</b>: عن طريق <b>mailboxes (ports)</b> ليها IDs مميزة:<span class=\"ltr\">send(A, msg), receive(A, msg)</span>الـ link موجود بس لو بيشاركوا mailbox؛ الـ link ممكن يوصل processes كتير؛ والـ pair ممكن يشاركوا كذا link. العمليات هي الـ create mailbox والـ <bdi dir=\"ltr\">send/receive</bdi> والـ destroy. لو P1 وP2 وP3 بيشاركوا A وP1 بعت، مين يستلم؟ الحلول: إن الـ link يبقى بالكتير بين اتنين processes؛ أو إن process واحدة بس في المرة تقدر تعمل receive؛ أو السيستم يختار المستلم عشوائي ويبلّغ الـ sender.",
      "• الـ <b>blocking</b> يعني <b>synchronous</b>: الـ blocking send (الـ sender بيتوقف لحد ما الرسالة تتستلم)، والـ blocking receive (الـ receiver بيتوقف لحد ما رسالة تبقى متاحة).<br>• الـ <b>non-blocking</b> يعني <b>asynchronous</b>: ابعت وكمّل؛ واستلم رسالة صالحة أو null.<br>• ولو الاتنين blocking يبقى اسمها <b>rendezvous</b>.",
      "الـ <b>Buffering</b> (queue متوصلة بالـ link): الـ <b>zero capacity</b> (الـ sender يستنى الـ receiver، يعني rendezvous)؛ والـ <b>bounded capacity</b> (n رسالة؛ الـ sender يستنى لو مليانة)؛ والـ <b>unbounded</b> (الـ sender عمره ما يستنى).",
      "الـ <b>Socket</b> هو نقطة نهاية للتواصل (endpoint)، يعني:<span class=\"ltr\"><b>IP address + port</b></span>زي <bdi dir=\"ltr\">161.25.19.8:1625</bdi> يعني port 1625 على الـ host 161.25.19.8. التواصل بيبقى بين pair of sockets. الـ ports اللي أقل من 1024 well known (خدمات standard). والـ <b>127.0.0.1</b> هو الـ loopback (السيستم المحلي نفسه)."
     ]
    }
   ],
   "cards": [
    "برنامج شغال (program in execution)؛ كيان active.",
    "كيان passive: ملف executable متخزن على الـ disk.",
    "داتا مؤقتة زي الـ function parameters والـ return addresses والـ local variables.",
    "الـ Global والـ static variables.",
    "الـ memory اللي بتتعملها allocation وقت التشغيل (زي <code>new</code> و<code>malloc</code>).",
    "كود البرنامج.",
    "الـ new والـ ready والـ running والـ waiting والـ terminated.",
    "الـ State، الـ PC، الـ CPU registers، معلومات الـ scheduling، معلومات الـ memory-management، معلومات الـ accounting، معلومات الـ <bdi dir=\"ltr\">I/O&nbsp;status</bdi>.",
    "بيختار الـ processes اللي تدخل الـ ready queue؛ بيتحكم في الـ degree of multiprogramming؛ مش بيشتغل كتير (infrequent).",
    "بيختار الـ process الجاية اللي تشتغل على الـ CPU؛ بيتنادى كل كام millisecond.",
    "بيعمل swap للـ processes برة على الـ disk ويرجّعها تاني عشان يقلل الـ degree of multiprogramming.",
    "• الـ <bdi dir=\"ltr\">I/O-bound</bdi> فيه CPU bursts قصيرة وكتير.<br>• الـ CPU-bound فيه CPU bursts قليلة وطويلة جدًا.",
    "حفظ state الـ process القديمة في الـ PCB بتاعها وتحميل الجديدة؛ overhead صافي.",
    "الـ fork بتعمل child؛ الـ exec بتستبدل الـ memory بتاعته ببرنامج جديد؛ الـ wait بتخلي الـ parent يستنى child.",
    "الـ Zombie: خلصت بس الـ parent لسه ماعملش <code>wait()</code>.<br>الـ Orphan: الـ parent بتاعها خلص من غير ما يعمل <code>wait()</code>.",
    "في بعض الـ operating systems، لما process تخلص، كل الـ children والـ grandchildren إلخ بتوعها بيتقفلوا كمان؛ والـ OS هو اللي بيبدأ الـ termination.",
    "مشاركة الداتا، تسريع الحسابات، الـ modularity، الـ convenience.",
    "الـ Shared memory والـ message passing.",
    "الـ send والـ receive الاتنين blocking.",
    "نقطة نهاية للتواصل (endpoint)، وهي:<span class=\"ltr\">IP address + port</span>(زي <bdi dir=\"ltr\">161.25.19.8:1625</bdi>)."
   ],
   "qa": [
    "الـ program كيان passive: مجموعة instructions متخزنة على الـ disk كملف executable. الـ process كيان active: برنامج شغال، ليه program counter وregisters وstack وdata section وheap، وليه state. البرنامج بيبقى process لما يتحمّل في الـ memory، والبرنامج الواحد ممكن يبقى كذا process.",
    "الـ process بتمشي كده:<span class=\"ltr\">new → admitted → ready → scheduler dispatch → running</span>• الـ new يعني بتتعمل، والـ ready يعني مستنية تاخد CPU، والـ running يعني الـ instructions بتتنفذ.<br>• من الـ running:<span class=\"ltr\">interrupt → ready<br>I/O or event wait → waiting<br>exit → terminated</span>والـ waiting يعني مستنية event، والـ terminated يعني خلصت.<br>• من الـ waiting:<span class=\"ltr\">I/O or event completion → ready</span>",
    "الـ Short-term (الـ CPU scheduler) بيختار أنهي ready process تاخد الـ CPU بعد كده. بيشتغل كل كام millisecond، فلازم يبقى سريع. الـ Long-term (الـ job scheduler) بيختار أنهي processes تدخل الـ ready queue. بيشتغل كل كام ثانية أو دقيقة وبيتحكم في الـ degree of multiprogramming. الـ Medium-term بيعمل swap للـ processes من الـ memory للـ disk ويرجّعها بعدين، عشان يقلل الـ degree of multiprogramming.",
    "لما يحصل interrupt أو system call، الـ kernel بيحفظ الـ context (الـ PC، الـ registers، الـ state، معلومات الـ memory) بتاع الـ process الشغالة في الـ PCB بتاعها وينقلها للـ ready أو الـ waiting queue. بعدين الـ scheduler بيختار الـ process الجاية، والـ kernel بيحمّل الـ context بتاعها من الـ PCB ويكمّلها. الوقت ده overhead، والـ hardware اللي فيه كذا register set ممكن يقلله.",
    "الـ Shared memory: الـ processes بتعمل منطقة memory مشتركة وبتقرا وتكتب فيها مباشرة. سريع، والـ processes (مش الـ OS) هي اللي بتتحكم فيه، بس لازم يعملوا synchronize، زي الـ bounded-buffer producer-consumer. الـ Message passing: الـ processes بتتبادل رسايل بـ <bdi dir=\"ltr\">send/receive</bdi> على communication link، ممكن يبقى direct أو indirect (mailboxes)، وكمان blocking أو non-blocking، بـ zero أو bounded أو unbounded buffering. مش محتاج shared variables وأسهل في الـ distributed systems، بس كل رسالة بيدخل فيها الـ kernel.",
    "نقطة نهاية للتواصل (endpoint)، بتتعرف بـ IP address متوصل بيه port number (زي <bdi dir=\"ltr\">161.25.19.8:1625</bdi>). التواصل بيحصل بين pair of sockets. الـ ports اللي أقل من 1024 well known وبتستخدم للخدمات الـ standard، و127.0.0.1 هو الـ loopback address.",
    "الـ DMA بيتستخدم مع الـ <bdi dir=\"ltr\">high-speed&nbsp;I/O&nbsp;devices</bdi> اللي بتقدر تنقل داتا بسرعة قريبة من سرعة الـ memory. الـ device controller بينقل blocks من الداتا من الـ buffer storage على الـ main memory على طول من غير تدخل الـ CPU، وبيطلع <b>interrupt واحد لكل block</b> بدل interrupt لكل byte (Topic 1، جزء Direct Memory Access Structure).",
    "الـ <b><bdi dir=\"ltr\">I/O-bound&nbsp;process</bdi></b> بتقضي وقت في الـ <bdi dir=\"ltr\">I/O</bdi> أكتر من الحسابات: <b>CPU bursts قصيرة وكتير</b>. الـ <b>CPU-bound process</b> بتقضي وقت أكتر في الحسابات: <b>CPU bursts قليلة وطويلة جدًا</b>.",
    "الـ parent process بتعمل children processes، واللي بدورها بتعمل processes تانية، فبيتكوّن <b>tree of processes</b>؛ وكل process بتتعرف وتتدار بـ <b>process identifier (PID)</b>. اختيارات مشاركة الـ resources: الـ parent والـ children بيشاركوا كل الـ resources؛ أو الـ children بيشاركوا جزء من resources الـ parent؛ أو الـ parent والـ child مابيشاركوش أي resources. اختيارات التنفيذ: الـ parent والـ children يشتغلوا concurrently، أو الـ parent يستنى لحد ما الـ children يخلصوا. الـ Address space (code block) ليها نوعين: الـ child نسخة من الـ parent، أو الـ child بيتحمّل فيه برنامج. أمثلة UNIX: الـ system call <b><code>fork()</code></b> بتعمل process جديدة؛ والـ system call <b><code>exec()</code></b> بتتستخدم بعد <code>fork()</code> عشان تستبدل الـ memory space بتاع الـ process ببرنامج جديد.",
    "الـ process بتنفذ آخر statement وبعدين بتطلب من الـ OS إنه يمسحها باستخدام الـ system call <b><code>exit()</code></b>: الـ status data بترجع من الـ child للـ parent (عن طريق <code>wait()</code>)، والـ OS بيعمل deallocate للـ resources بتاعتها. الـ parent ممكن يقفل الـ children بالـ system call <b><code>abort()</code></b> لما الـ child يعدّي الـ resources المتخصصة له، أو الـ task اللي اتدّت له ماتبقاش مطلوبة، أو الـ parent بيخرج والـ OS مابيسمحش للـ child يكمّل لو الـ parent خلص. فيه operating systems مابتسمحش إن child يفضل موجود لو الـ parent بتاعه خلص (<b>cascading termination</b>: كل الـ children والـ grandchildren إلخ بيتقفلوا، والـ OS هو اللي بيبدأها). الـ parent ممكن يستنى child بالسطر ده:<pre>pid = wait(&amp;status)</pre>ودي بترجع الـ status information والـ pid بتاع الـ process اللي خلصت. لو مفيش parent مستني (معملش <code>wait()</code>)، الـ process بتبقى <b>zombie</b>؛ ولو الـ parent خلص من غير ما يعمل <code>wait()</code>، الـ process بتبقى <b>orphan</b>."
   ],
   "quiz": [
    [
     "الـ zombie هي اللي خلصت هي نفسها بس الـ parent بتاعها لسه ماعملش <code>wait()</code>.",
     "صح. لو الـ parent خلص من غير ما يعمل <code>wait()</code>، الـ process بتبقى orphan.",
     "كلمة \"Main\" مش نوع process في المحاضرة؛ بيفكّرك بالـ <bdi dir=\"ltr\">main()&nbsp;function</bdi> أو الـ main thread. الـ process اللي الـ parent بتاعها اتقفلت اسمها orphan.",
     "الـ renderer واحد من التلات أنواع process بتوع Chrome (بيعمل render لصفحات الويب، واحد لكل site). مالوش علاقة بإن الـ parent اتقفل."
    ],
    [
     "كلمة \"Save-and-restore\" بتوصف اللي بيحصل بس مش المصطلح بتاع المحاضرة. العملية اللي بتحفظ الـ state القديمة وتحمّل الجديدة اسمها context switch.",
     "كلمة \"State switch\" مش مصطلح في المحاضرة؛ لما الـ process تغيّر الـ state بتاعتها (زي من running لـ ready) ده state transition، أما حفظ وتحميل الـ contexts فده context switch.",
     "صح. لما الـ CPU يقلب على process تانية، السيستم بيحفظ الـ state بتاعة الـ process القديمة ويحمّل الـ state المحفوظة بتاعة الجديدة عن طريق الـ context switch؛ والـ context ده متخزن في الـ PCB (Topic 2، جزء Context Switch).",
     "غلط لأن في اختيار بيسمّيها: الـ context switch هو اللي بيحفظ الـ state بتاعة الـ process القديمة ويرجّع بتاعة اللي بعدها، زي ما هي متخزنة في الـ PCB."
    ],
    [
     "صح. الـ PC فيه مكان الـ instruction الجاية.",
     "الـ heap فيه الـ memory اللي بتتحجز dynamically وقت الـ run time (زي <code>malloc</code> و<code>new</code>). ده بيخزن data، مش عنوان الـ instruction الجاية.",
     "الـ data section فيها الـ global والـ static variables. عنوان الـ instruction الجاية موجود في الـ program counter.",
     "الـ Parameters والـ return addresses والـ local variables."
    ],
    [
     "الـ Short-term بيختار الـ process الجاية للـ CPU.",
     "الـ medium-term scheduler بيقلل الـ degree of multiprogramming إنه يعمل swap للـ processes على الـ disk ويرجّعها؛ مش هو اللي بيدخّل processes جديدة للـ ready queue.",
     "صح. الـ job scheduler بيتحكم في الـ degree of multiprogramming.",
     "غلط لأن الـ long-term (job) scheduler موجود في الاختيارات: هو اللي بيختار أنهي processes تدخل الـ ready queue."
    ],
    [
     "صح. المحاضرة بتقول لو مفيش parent مستني (معملش <code>wait()</code>)، الـ process اللي خلصت بتبقى zombie (Topic 2، جزء Process Termination). ‡ وبتفضل في الـ process table لحد ما الـ parent ياخد الـ status بتاعها.",
     "الـ orphan الـ parent بتاعها خلص من غير <code>wait()</code>.",
     "هي terminated، بس الاسم المحدد للحالة دي zombie.",
     "الـ init (pid 1، وهو systemd في الـ Linux الأحدث) ده الـ root بتاع الـ process tree اللي بيتبنّى الـ orphans؛ مش ده اسم الـ process اللي خلصت ومحدش عملها wait."
    ],
    [
     "كلمة \"Main\" مش مصطلح في الـ mobile multitasking. المحاضرة بتقسم الـ apps لـ foreground process واحدة وbackground processes.",
     "صح. الـ iOS بيوفر foreground process واحدة بتتحكم فيها من الـ user interface.",
     "الـ Background processes بتبقى في الـ memory بس مش على الشاشة.",
     "كلمة \"Display\" مش نوع process في المحاضرة. الـ app اللي ظاهرة على الشاشة وبتتحكم فيها من الـ user interface اسمها foreground process."
    ],
    [
     "الـ program هو الـ passive؛ الـ process هي الـ active.",
     "صح. الـ process كيان active (برنامج شغال)."
    ],
    [
     "مش لازم. الـ parent غالبًا بيستنى الـ child بـ <code>wait()</code>، ولو خرج الأول الـ child هيبقى orphan (أو هيتقفل بالـ cascading termination).",
     "صح. اختيارات التنفيذ هي \"run concurrently\" أو \"الـ parent يستنى لحد ما الـ children يخلصوا\". مفيش قاعدة إن الـ parent يخلص الأول."
    ],
    [
     "صح. الـ CPU الواحد بينفذ process واحدة في المرة؛ والباقي ready أو waiting.",
     "بـ processor واحد، process واحدة بس تبقى running في أي لحظة."
    ],
    [
     "كام CPU burst طويلين جدًا ده وصف الـ CPU-bound process، اللي بتقضي وقت في الحسابات أكتر من الـ <bdi dir=\"ltr\">I/O</bdi> (Topic 2، جزء schedulers).",
     "صح. بتقضي وقت في الـ <bdi dir=\"ltr\">I/O</bdi> أكتر من الحسابات.",
     "كل process محتاجة الـ CPU عشان تنفذ الـ instructions بتاعتها. الـ <bdi dir=\"ltr\">I/O-bound&nbsp;process</bdi> برضه ليها CPU bursts؛ بس كتير وقصيرين.",
     "وجود CPU burst واحد بس معناه إنها تحسب مرة وماترجعش من الـ <bdi dir=\"ltr\">I/O</bdi> تاني. الـ <bdi dir=\"ltr\">I/O-bound&nbsp;processes</bdi> بتبدّل بين CPU bursts كتير قصيرين والـ <bdi dir=\"ltr\">I/O</bdi>."
    ],
    [
     "فيه slot واحد دايمًا بيفضل فاضي عشان نفرّق بين \"full\" و\"empty\".",
     "صح. الحل يقدر يستخدم بس BUFFER_SIZE − 1 عنصر.",
     "الـ 11 أكبر من حجم الـ array: الـ <bdi dir=\"ltr\">buffer[BUFFER_SIZE]</bdi> فيه 10 slots بس، والحل بيستخدم منهم بالكتير:<span class=\"ltr\">BUFFER_SIZE − 1 = 9</span>",
     "الـ buffer اللي مالوش حد ده حالة الـ unbounded buffer. هنا ده bounded buffer حجمه ثابت 10، منهم 9 slots بس اللي ينفع تتستخدم."
    ],
    [
     "صح. الـ PCB فيه الـ program counter والـ CPU registers والـ <bdi dir=\"ltr\">I/O&nbsp;status&nbsp;information</bdi>، واللي منها ليستة الـ open files (Topic 2، جزء Process Control Block).",
     "الكود في الـ text section في الـ memory، مش في الـ PCB.",
     "الـ interrupt vector على مستوى السيستم كله، مش لكل process.",
     "الـ file allocation table دي structure تبع الـ file system على الـ disk ومشتركة بين كل الفايلات. الـ PCB بيلستّ الـ open files بتاعة الـ process نفسها بس."
    ],
    [
     "الـ asynchronous communication معناها <bdi dir=\"ltr\">send/receive</bdi> من النوع non-blocking. إن الطرفين يبقوا blocking ده synchronous واسمه rendezvous.",
     "صح. المحاضرة بتقول لما الـ send والـ receive الاتنين يبقوا blocking يبقى عندنا rendezvous: الـ sender والـ receiver بيستنوا بعض (Topic 2، جزء message passing).",
     "الـ unbounded buffering ده نوع من سعة الـ queue الـ sender فيه عمره ما بيستنى؛ ده بيتكلم عن الـ buffering، مش عن إن الـ calls الاتنين blocking.",
     "الـ indirect communication معناها إن الـ messages بتعدّي على mailboxes (ports). ده بيقول الـ messages رايحة فين، مش الـ send والـ receive بيعملوا block ولا لأ."
    ]
   ],
   "extra": [
    [
     "الـ PID بتاع الـ child هو اللي الـ parent بياخده، مش الـ child.",
     "صح. الـ <code>fork()</code> بترجع 0 في الـ child، والـ PID بتاع الـ child في الـ parent، وقيمة <bdi dir=\"ltr\">&lt;&nbsp;0</bdi> لو فيه error.",
     "الـ <code>fork()</code> مابترجّعش الـ PID بتاع الـ parent للـ child.",
     "القيمة <bdi dir=\"ltr\">&lt;&nbsp;0</bdi> معناها إن <code>fork()</code> فشلت ومفيش child اتعمل."
    ],
    [
     "ده بيعد أول <code>fork()</code> بس. الـ parent والـ child بتاعه الاتنين بيكملوا وينفذوا تاني <code>fork()</code>.",
     "ده بيزوّد process واحدة لكل <bdi dir=\"ltr\">fork()&nbsp;call</bdi>، وناسي إن أول child كمان بينفذ تاني <code>fork()</code>.",
     "صح. أول <code>fork()</code> بتدّي 2 processes؛ وكل واحدة فيهم بتنفذ تاني <code>fork()</code>، فيبقوا:<span class=\"ltr\">2 × 2 = 4</span>",
     "الرقم <bdi dir=\"ltr\">8&nbsp;=&nbsp;2³</bdi> محتاج تلات <code>fork()</code> calls. مع اتنين بس العدد بيتضاعف مرتين:<span class=\"ltr\">2 × 2 = 4</span>"
    ],
    [
     "مايقدرش، لأن الشرط:<span class=\"ltr\">((in + 1) % 8) == out</span>بيبقى <bdi dir=\"ltr\">(0&nbsp;==&nbsp;0)</bdi>، فالـ buffer بيتعامل على إنه full.",
     "الـ producer بيكتب عند index in، عمره ما بيكتب عند out، وكمان هو لازم يستنى هنا.",
     "صح. الحساب:<span class=\"ltr\">(7 + 1) % 8 = 0 = out</span>فالـ loop بتاع \"full\" بيلف. الحل بيستخدم بس:<span class=\"ltr\">BUFFER_SIZE − 1 = 7 slots</span>",
     "الـ Empty ده شرط الـ consumer، وهو <bdi dir=\"ltr\">(in&nbsp;==&nbsp;out)</bdi>، و<bdi dir=\"ltr\">7&nbsp;≠&nbsp;0</bdi>."
    ],
    [
     "صح. بيتضاف لما الـ degree of multiprogramming لازم يقل وبيشتغل بالـ swapping.",
     "هو بيختار بس أنهي ready process تاخد الـ CPU بعد كده، كل كام millisecond.",
     "هو بيتحكم في الـ degree of multiprogramming باختيار أنهي processes تدخل الـ ready queue؛ مابيعملهاش swap برة.",
     "الـ dispatcher بيعمل الـ context switch للـ process اللي الـ CPU scheduler اختارها؛ مابيعملش swap للـ memory images."
    ],
    [
     "الانتقال من الـ running للـ waiting بيحصل مع الـ <bdi dir=\"ltr\">I/O&nbsp;or&nbsp;event&nbsp;wait</bdi>، مش مع الـ interrupt.",
     "الـ New دي state الـ process وهي بتتعمل. الـ running process اللي جالها interrupt بترجع ready، عمرها ما بترجع new.",
     "هي ماخلصتش؛ هتشتغل تاني بعدين.",
     "صح. في الـ state diagram، السهم من الـ running للـ ready مكتوب عليه \"interrupt\"؛ الـ process بتستنى تتعملها dispatch تاني."
    ],
    [
     "إنك تسمّي الـ process التانية صريح ده الـ direct communication، زي:<span class=\"ltr\">send(P, msg), receive(Q, msg)</span>الـ indirect بتسمّي mailbox بدل كده.",
     "صح. الـ link موجود بس لو الـ processes بيشاركوا mailbox؛ والـ link الواحد ممكن يوصل processes كتير، والـ pair ممكن يشاركوا كذا mailbox.",
     "إن يكون في link واحد بالظبط بين كل اتنين processes دي خاصية الـ direct communication. مع الـ mailboxes ممكن الاتنين يشتركوا في كذا link.",
     "الـ links الأوتوماتيك خاصية الـ direct communication؛ مع الـ mailboxes الـ processes لازم يشاركوا mailbox."
    ],
    [
     "الـ stack فيه الـ function parameters والـ return addresses والـ local variables، وبيكبر لتحت.",
     "الـ data section فيه الـ global والـ static variables، ثابتين قبل ما البرنامج يشتغل.",
     "الـ text section فيها كود البرنامج، وبيتحدد أول ما البرنامج يتحمّل. الـ memory اللي بتيجي من <code>malloc()</code> وقت الـ run time بتتاخد من الـ heap.",
     "صح. الـ heap هو الـ memory اللي بتتعملها allocation ديناميك وقت التشغيل (زي <code>new</code> و<code>delete</code> و<code>malloc</code> و<code>free</code>) وبيكبر لفوق."
    ],
    [
     "صح. الـ 127.0.0.1 هو الـ loopback address (السيستم المحلي) والـ port 80 أقل من 1024، فهو well known.",
     "الـ Loopback صح، بس 5050 مش أقل من 1024، فمش well-known port.",
     "الـ Port 21 well known، بس 161.25.19.8 ده remote host، مش الـ loopback address.",
     "ده الـ remote host اللي في مثال المحاضرة، و1625 مش well-known port."
    ],
    [
     "حفظ وتحميل الـ PCBs ده bookkeeping؛ مفيش user process بتتقدم خلاله.",
     "صح. وقت الـ context-switch ده overhead صافي، وبيطول لما الـ OS والـ PCB يبقوا أعقد."
    ],
    [
     "في الـ shared memory، الـ user processes هي اللي بتتحكم في التواصل. والـ synchronization بينهم هي المشكلة الأساسية اللي لازم يحلّوها بنفسهم.",
     "صح. التواصل تحت تحكم الـ user processes، مش الـ OS، والـ synchronization بين أفعالهم هي المشكلة الكبيرة."
    ],
    [
     "غلط، الـ text section هو كود البرنامج.",
     "غلط، الـ data section فيها الـ global والـ static variables.",
     "غلط، الـ heap هو الـ memory اللي بتتحجز وقت التشغيل (زي <code>malloc</code>).",
     "صح. الـ stack بيشيل الداتا المؤقتة: الـ function parameters والـ return addresses والـ local variables."
    ],
    [
     "غلط، الـ stack فيه الـ function parameters والـ return addresses والـ local variables.",
     "صح. الـ data section فيها الـ global والـ static variables.",
     "غلط، الـ heap فيه الـ memory اللي بتتحجز ديناميكيًا وقت التشغيل.",
     "غلط، الـ text section فيه كود البرنامج."
    ],
    [
     "غلط، العكس: الـ stack فوق عند الـ max وبيكبر لتحت، والـ heap بيكبر لفوق.",
     "صح. من الـ max لصفر الترتيب هو الـ stack وبعدين الـ heap وبعدين الـ data وبعدين الـ text؛ والـ stack بيكبر لتحت والـ heap بيكبر لفوق."
    ],
    [
     "غلط، الـ executable file على الـ disk لسه program وهو passive.",
     "غلط، البرنامج المتخزن على الـ disk هو passive entity مش process.",
     "صح. البرنامج بيبقى process لما الـ executable file بتاعه يتحمّل في الـ memory.",
     "غلط، الـ terminated معناها إن الـ process خلّصت تنفيذ."
    ],
    [
     "صح. المحاضرة بتقول إن برنامج واحد ممكن يبقى كذا process، زي لما كذا user يشغّلوا نفس البرنامج.",
     "غلط، المحاضرة بتقول إن برنامج واحد فعلًا ممكن يبقى كذا process."
    ],
    [
     "غلط، الـ new معناها إن الـ process لسه بتتعمل.",
     "صح. الـ ready معناها مستنية تاخد processor.",
     "غلط، الـ waiting معناها مستنية event زي إن الـ <bdi dir=\"ltr\">I/O</bdi> يخلص أو signal.",
     "غلط، الـ running معناها إن الـ instructions بتاعتها بتتنفذ."
    ],
    [
     "صح. الانتقال من الـ running للـ waiting اسمه <bdi dir=\"ltr\">I/O or event wait</bdi>.",
     "غلط، الـ running بتروح ready لما يحصل interrupt، أو بتوصل ready بعدين لما الـ <bdi dir=\"ltr\">I/O</bdi> يخلص.",
     "غلط، الـ new هي بس الحالة وهي بتتعمل.",
     "غلط، الـ running بتروح terminated لما تعمل exit."
    ],
    [
     "غلط، الانتقال من الـ new للـ ready اسمه admitted.",
     "غلط، الانتقال من الـ running للـ ready اسمه interrupt.",
     "صح. الـ scheduler بيعمل dispatch للـ process الجاهزة على الـ CPU، يعني من الـ ready للـ running.",
     "غلط، الانتقال من الـ waiting للـ ready اسمه <bdi dir=\"ltr\">I/O or event completion</bdi>."
    ],
    [
     "غلط، مفيش سهم من الـ waiting للـ running، لازم ترجع ready وتستنى الـ dispatch.",
     "صح. لما الـ <bdi dir=\"ltr\">I/O</bdi> يخلص الـ process بتروح ready، والـ scheduler dispatch بس هو اللي يوديها running."
    ],
    [
     "غلط، الـ accounting information فيها الـ CPU المستخدم والوقت من البداية والـ time limits.",
     "غلط، الـ memory-management information فيها الـ memory المحجوزة للـ process.",
     "غلط، الـ <bdi dir=\"ltr\">I/O</bdi> status information فيها الأجهزة المحجوزة والـ open files.",
     "صح. الـ CPU-scheduling information فيها الـ priorities والـ scheduling queue pointers."
    ],
    [
     "غلط، الـ job queue فيها كل الـ processes اللي في السيستم.",
     "صح. الـ ready queue فيها كل الـ processes اللي في الـ main memory وجاهزة ومستنية تتنفذ.",
     "غلط، الـ device queue فيها الـ processes المستنية جهاز <bdi dir=\"ltr\">I/O</bdi>.",
     "غلط، الـ swapped-out processes اتنقلت من الـ memory للـ disk."
    ],
    [
     "غلط، الـ PCB7 في أول الـ ready queue.",
     "غلط، الـ PCB6 في آخر queue الـ disk unit 0.",
     "صح. الـ disk unit 0 شكلها كده:<span class=\"ltr\">head → PCB3 → PCB14 → PCB6 → null, tail → PCB6</span>",
     "غلط، الـ PCB5 هو الوحيد في queue الـ terminal unit 0."
    ],
    [
     "غلط، الـ long-term scheduler ميفضّلش نوع واحد، محتاج خليط.",
     "صح. الـ long-term scheduler لازم يختار خليط كويس من الـ <bdi dir=\"ltr\">I/O-bound</bdi> والـ CPU-bound processes."
    ],
    [
     "غلط، إنه نادر وممكن يبقى بطيء ده وصف الـ long-term scheduler.",
     "غلط، الـ swapping ده شغل الـ medium-term scheduler.",
     "غلط، اختيار مين يدخل الـ ready queue ده الـ long-term scheduler.",
     "صح. الـ short-term scheduler بيختار الـ process الجاية للـ CPU كل كام millisecond، فلازم يبقى سريع."
    ],
    [
     "صح. الـ long-term (job) scheduler بيتحكم في الـ degree of multiprogramming لأنه بيختار مين يدخل الـ ready queue.",
     "غلط، الـ short-term scheduler بيقرر بس مين من الجاهزين ياخد الـ CPU.",
     "غلط، الـ medium-term بيتضاف عشان يقلل الـ degree of multiprogramming بالـ swapping، لكن الجدول بيقول إن الـ long-term هو اللي بيتحكم فيه.",
     "غلط، المحاضرة بتحدد scheduler لده، وهو الـ long-term."
    ],
    [
     "صح. المحاضرة بتقول إن وقت الـ context switch بيعتمد على الـ hardware، زي إن يبقى فيه multiple register sets per CPU.",
     "غلط، المحاضرة بتقول كده صراحة عن دعم الـ hardware للـ context switch."
    ],
    [
     "غلط، لازم حالة الـ process القديمة تتحفظ وتتحط في queue الأول قبل ما نختار الجاية.",
     "غلط، لو رجّعنا الجديدة قبل ما نحفظ القديمة هنمسح الـ registers بتاعة القديمة قبل ما تتخزن.",
     "صح. ده ترتيب خطوات الـ kernel زي المحاضرة: يحفظ الـ PC والـ registers والـ state في الـ PCB القديم، ويحطها في الـ queue المناسبة، ويختار الجاية، ويرجّع الـ context بتاعها من الـ PCB، وبعدين يحوّل للـ user mode وينط للـ PC المحفوظ.",
     "غلط، التحويل للـ user mode هو آخر خطوة، بعد ما الـ context الجديد يرجع."
    ],
    [
     "غلط، الـ <code>fork()</code> بترجّع صفر في الـ child.",
     "غلط، في الـ parent الـ <code>fork()</code> بترجّع الـ PID بتاع الـ child.",
     "غلط، الـ zombie هي process خلصت والـ parent ما عملش <code>wait()</code>، والـ <code>fork()</code> مش بترجّع ده.",
     "صح. الـ <code>fork()</code> بترجّع رقم سالب لو فيه error، وكود المحاضرة بيطبع <bdi dir=\"ltr\">Fork Failed</bdi>."
    ],
    [
     "غلط، كل <code>fork()</code> بتتنفذ في كل process موجودة ساعتها، مش مرة واحدة بس.",
     "صح. كل <code>fork()</code> بتضاعف العدد:<span class=\"ltr\">1 → 2 → 4 → 8</span>",
     "غلط، الـ 6 معناها إن كل call بتزوّد اتنين بس، لكن الحقيقة إن كل call بتضاعف العدد.",
     "غلط، الـ 4 ده العدد بعد اتنين <code>fork()</code> بس."
    ],
    [
     "صح. الـ <code>exec()</code> بتتستخدم بعد الـ <code>fork()</code> عشان تبدّل الـ memory بتاعة الـ process ببرنامج جديد.",
     "غلط، الـ <code>wait()</code> بتخلي الـ parent يستنى الـ child وترجّع الـ status والـ pid.",
     "غلط، الـ <code>abort()</code> بتخلي الـ parent يقفل الـ child.",
     "غلط، الـ <code>exit()</code> بتطلب من الـ OS يمسح الـ process بعد آخر statement."
    ],
    [
     "غلط، إن الـ child يعدّي الـ resources المحجوزة له ده من الأسباب المذكورة.",
     "غلط، إن الـ task مبقتش مطلوبة ده من الأسباب المذكورة.",
     "غلط، ده تالت سبب مذكور في المحاضرة.",
     "صح. إن الـ child يبقى CPU-bound (CPU bursts قليلة وطويلة) مش سبب للـ <code>abort()</code> في المحاضرة."
    ],
    [
     "غلط، المحاضرة بتقول إن الـ cascading termination الـ OS هو اللي بيبدأها.",
     "صح. في الـ cascading termination كل الـ children والـ grandchildren بيتقفلوا، والـ operating system هو اللي بيبدأ الإنهاء."
    ],
    [
     "غلط، الـ browser process بيدير الـ user interface والـ disk والـ network.",
     "صح. الـ renderer processes بترسم الصفحات، واحدة لكل website، جوه sandbox بيحدّ الـ disk والـ network.",
     "غلط، الـ plug-in process بتتعمل لكل نوع plug-in.",
     "غلط، الـ service هي طريقة الـ background process في الـ Android عشان تعمل tasks."
    ],
    [
     "غلط، الـ information sharing من الأسباب المذكورة.",
     "غلط، الـ computation speedup من الأسباب المذكورة.",
     "صح. الأسباب هي الـ information sharing والـ computation speedup والـ modularity والـ convenience، أما الـ increased reliability فدي ميزة الـ multiprocessors من المحاضرة الأولى.",
     "غلط، الـ modularity من الأسباب المذكورة."
    ],
    [
     "صح. الحساب:<span class=\"ltr\">in = (9 + 1) % 10 = 0</span>يعني الـ index بيلف ويرجع للأول.",
     "غلط، الـ 10 ده لو نسيت الـ <code>%</code>، ومفيش index رقم 10 في buffer حجمه 10.",
     "غلط، الـ <code>in</code> بيزيد بعد ما العنصر يتخزن، فمينفعش يفضل 9.",
     "غلط، الناتج صفر مش واحد."
    ],
    [
     "غلط، لما <bdi dir=\"ltr\">in == out</bdi> يبقى مفيش حاجة تتاخد لسه.",
     "غلط، الـ consumer بيقرا من مكان الـ <code>out</code> نفسه، وكمان الـ buffer هنا فاضي أصلًا.",
     "صح. الـ consumer بيلف طول ما <bdi dir=\"ltr\">in == out</bdi>، وهنا الاتنين 4، يبقى الـ buffer فاضي.",
     "غلط، الـ buffer مش مليان:<span class=\"ltr\">(4 + 1) % 6 = 5 ≠ 4</span>وكمان المليان بيوقّف الـ producer مش الـ consumer."
    ],
    [
     "غلط، الـ message passing من غير shared variables، والداتا المشتركة دي الـ shared memory.",
     "صح. في الـ message passing الـ processes بتتواصل وتعمل synchronization من غير shared variables، بالـ send والـ receive."
    ],
    [
     "غلط، إن الـ link يوصّل processes كتير ده في الـ indirect (الـ mailboxes).",
     "غلط، كذا link لنفس الاتنين ده في الـ indirect.",
     "غلط، الـ mailboxes (ports) دي الـ indirect.",
     "صح. في الـ direct الـ processes بتسمّي بعض، والـ links بتتعمل automatic، و link واحد بالظبط لكل اتنين."
    ],
    [
     "صح. الحلول المذكورة: الـ link يبقى لاتنين بس، أو process واحدة بس تعمل receive في المرة، أو السيستم يختار الـ receiver عشوائي ويبلّغ الـ sender.",
     "غلط، توصيل الرسالة لكل الـ processes مش من الحلول المذكورة.",
     "غلط، الـ null هو اللي الـ non-blocking receive ممكن يرجّعه، مش حل لمشكلة الـ mailbox.",
     "غلط، المحاضرة مقالتش إن الحل نحوّل لـ direct communication."
    ],
    [
     "غلط، الـ sender اللي عمره ما يستنى ده في الـ unbounded capacity.",
     "غلط، إنه يستنى لما الـ n messages يتملوا ده الـ bounded capacity.",
     "صح. في الـ zero capacity مفيش messages بتستنى في الـ queue، فالـ sender لازم يستنى الـ receiver، وده الـ rendezvous.",
     "غلط، إنه يبعت ويكمل والـ receiver ياخد null ده الـ non-blocking (asynchronous)."
    ],
    [
     "صح. الـ non-blocking receive بيرجّع يا message سليمة يا null.",
     "غلط، المحاضرة بتعرّف الـ non-blocking receive كده بالظبط، والـ blocking receive هو اللي بيستنى."
    ],
    [
     "غلط، كده انت عكستهم، الـ IP address الأول وبعده الـ port.",
     "صح. الـ socket هو IP address ومعاه port، يعني الـ port رقم <bdi dir=\"ltr\">1625</bdi> على الـ host <bdi dir=\"ltr\">161.25.19.8</bdi>.",
     "غلط، الـ loopback هو <bdi dir=\"ltr\">127.0.0.1</bdi>.",
     "غلط، الـ well-known ports أقل من <bdi dir=\"ltr\">1024</bdi>، والـ <bdi dir=\"ltr\">1625</bdi> مش كده."
    ],
    [
     "صح. الـ ports اللي أقل من <bdi dir=\"ltr\">1024</bdi> معروفة وبتستخدم للـ standard services.",
     "غلط، المحاضرة بتقول إن الـ ports اللي أقل من <bdi dir=\"ltr\">1024</bdi> هي الـ well known."
    ],
    [
     "غلط، الـ foreground process هي اللي على الشاشة وبتتحكم فيها من الـ user interface.",
     "غلط، الـ renderer process دي بتاعة Chrome لرسم الصفحات.",
     "غلط، الـ plug-in process دي بتاعة Chrome لكل نوع plug-in.",
     "صح. الـ background process في الـ Android بتستخدم service، بتفضل شغالة لو الـ process اتعمل لها suspend، ومن غير UI وبـ memory قليلة."
    ],
    [
     "صح. الـ <code>wait()</code> بترجّع الـ status والـ pid بتاع الـ child اللي خلصت.",
     "غلط، عمل child وإرجاع الـ pid بتاعه ده الـ <code>fork()</code> في الـ parent.",
     "غلط، إرجاع صفر في الـ child ده الـ <code>fork()</code>.",
     "غلط، الـ <code>wait()</code> بترجّع معلومات الـ child اللي خلصت، مش الـ parent."
    ]
   ]
  },
  "3": {
   "notes": [
    {
     "h": "مفاهيم أساسية: الـ bursts، الـ scheduler، الـ preemption، الـ dispatcher",
     "pts": [
      "أعلى CPU utilization بتيجي من الـ multiprogramming. تنفيذ الـ process عبارة عن <b><bdi dir=\"ltr\">CPU–I/O&nbsp;burst&nbsp;cycle</bdi></b>، يعني CPU burst وبعده <bdi dir=\"ltr\">I/O&nbsp;burst</bdi>، وهكذا. والاهتمام الأساسي بتوزيع الـ CPU bursts.",
      "شكل (سلايد 2، الـ <bdi dir=\"ltr\">CPU–I/O&nbsp;burst&nbsp;cycle</bdi>): عمود فيه blocks بتتبادل، وفوقه وتحته نقط معناها إن الـ cycle مكملة:<span class=\"ltr\"><b>load store, add store, read from file</b> → <b>CPU burst</b></span><span class=\"ltr\"><b>wait for I/O</b> → <b>I/O burst</b></span><span class=\"ltr\"><b>store increment, index, write to file</b> → <b>CPU burst</b></span><span class=\"ltr\"><b>wait for I/O</b> → <b>I/O burst</b></span><span class=\"ltr\"><b>load store, add store, read from file</b> → <b>CPU burst</b></span><span class=\"ltr\"><b>wait for I/O</b> → <b>I/O burst</b></span>وهكذا.",
      "الـ <b>CPU scheduler</b> بيختار process من الـ <b>ready queue</b> ويدّيها CPU core (الـ queue ممكن تبقى مترتبة بطرق مختلفة).",
      "قرارات الـ scheduling بتحصل في 4 حالات، لما الـ process:<br><b>(1)</b> تتحول من running لـ waiting<br><b>(2)</b> تتحول من running لـ ready<br><b>(3)</b> تتحول من waiting لـ ready<br><b>(4)</b> تخلص (terminates).",
      "شكل (سلايد 3، الـ process states): خمس states هما <b>new</b> و<b>ready</b> و<b>running</b> و<b>waiting</b> و<b>terminated</b>. والأسهم:<span class=\"ltr\">new → ready (<b>admitted</b>)</span><span class=\"ltr\">ready → running (<b>scheduler dispatch</b>)</span><span class=\"ltr\">running → ready (<b>interrupt</b>)</span><span class=\"ltr\">running → waiting (<b>I/O or event wait</b>)</span><span class=\"ltr\">waiting → ready (<b>I/O or event completion</b>)</span><span class=\"ltr\">running → terminated (<b>exit</b>)</span>",
      "في الحالات 1 و4 <b>مفيش اختيار</b> من ناحية الـ scheduling: لازم process جديدة (<b>لو فيه واحدة موجودة في الـ ready queue</b>) تتختار عشان تتنفذ. أما في الحالات 2 و3 فيه اختيار.",
      "<b>الـ Preemptive scheduling ممكن يعمل race conditions</b> لما تبقى فيه داتا مشتركة: process تتعملها preempt وهي بتحدّث الداتا، والـ process التانية تقرا داتا مش متسقة (inconsistent).",
      "الـ <b>Dispatcher</b> بيدّي التحكم في الـ CPU للـ process اللي الـ scheduler اختارها: <b>switching context</b>، <b>التحويل لـ user mode</b>، و<b>النط للمكان الصح</b> في برنامج الـ user عشان يكمّله. الـ <b>Dispatch latency</b> هي الوقت اللي بياخده عشان يوقف process ويشغّل التانية.",
      "شكل (سلايد 6، الـ dispatch latency): فيه boxes متوصلة بأسهم لتحت:<span class=\"ltr\"><b>P0 executing</b> → <b>save state into PCB0</b> → <b>restore state from PCB1</b> → <b>P1 executing</b></span>وجنب الخطوتين اللي في النص (من آخر P0 executing لحد أول P1 executing) فيه قوس مكتوب عليه <b>dispatch latency</b>."
     ],
     "figH": {
      "os-burst-cycle": "دورة الـ CPU burst والـ I/O burst",
      "os-sched-states": "قرارات الـ scheduling بتحصل إمتى: الـ 4 حالات",
      "os-dispatch": "الـ dispatcher والـ dispatch latency"
     }
    },
    {
     "h": "معايير الـ scheduling والقوانين",
     "pts": [
      "الـ <b>CPU utilization</b>: خلّي الـ CPU مشغول على قد ما تقدر، والهدف <b>maximize</b>.",
      "الـ <b>Throughput</b>: عدد الـ processes اللي بتخلص في وحدة الزمن، والهدف <b>maximize</b>.",
      "الـ <b>Turnaround time</b>: الوقت اللي بتاخده process معينة عشان تتنفذ (من التقديم لحد ما تخلص)، والهدف <b>minimize</b>.",
      "الـ <b>Waiting time</b>: الوقت اللي الـ process قعدته مستنية <b>في الـ ready queue</b>، والهدف <b>minimize</b>.",
      "الـ <b>Response time</b>: الوقت من تقديم الـ request لحد ما <b>أول response</b> يطلع، والهدف <b>minimize</b>.",
      "طريقة الامتحان: ارسم الـ Gantt chart، اقرا الـ completion time (CT) لكل process، وبعدين احسب الـ TAT والـ WT لكل process وطلّع المتوسط. لو كل الـ processes وصلت عند 0، الـ WT في الـ non-preemptive schedule هو ببساطة وقت البداية بتاعها."
     ]
    },
    {
     "h": "الـ FCFS (<bdi dir=\"ltr\">First-Come, First-Served</bdi>)",
     "pts": [
      "الـ FCFS هو non-preemptive، والـ processes بتشتغل بترتيب الوصول. مثال المحاضرة فيه 3 processes كلهم واصلين عند 0:<span class=\"ltr\">P1 = 24, P2 = 3, P3 = 3</span>والـ Gantt chart اللي فوق للترتيب ده (P1 ثم P2 ثم P3).",
      "لو الترتيب P1 ثم P2 ثم P3، الـ waiting time هو:<span class=\"ltr\">WT: P1 = 0, P2 = 24, P3 = 27</span>والمتوسط:<span class=\"ltr\"><b>(0 + 24 + 27)/3 = 17</b></span>",
      "لو الترتيب P2 ثم P3 ثم P1، الـ Gantt chart بيبقى:<span class=\"ltr\"><b>P2 0–3 | P3 3–6 | P1 6–30</b></span>والـ waiting time:<span class=\"ltr\">WT: P1 = 6, P2 = 0, P3 = 3</span>والمتوسط:<span class=\"ltr\"><b>(6 + 0 + 3)/3 = 3</b></span>وده أحسن بكتير من الحالة اللي قبلها.",
      "الـ <b>Convoy effect</b>: الـ processes القصيرة اللي بتتزنق ورا واحدة طويلة بتخلي متوسط الـ waiting time في الـ FCFS كبير."
     ],
     "figH": {
      "os-fcfs-sim": "محاكي الـ FCFS: الـ Gantt chart وأوقات الانتظار"
     }
    },
    {
     "h": "الـ SJF (Shortest-Job-First) والـ SRTF",
     "pts": [
      "بنربط كل process بطول الـ <b>CPU burst الجاي</b> بتاعها ونشغّل الأقصر الأول (لو فيه تعادل بنستخدم الـ FCFS).",
      "<b>الـ SJF هو الـ optimal</b>: بيدّي <b>أقل متوسط waiting time</b> لأي مجموعة processes. الصعوبة إنك تعرف طول الـ burst الجاي (تسأل الـ user أو تقدّر).",
      "النسخة الـ <b>preemptive</b> اسمها <b>Shortest-Remaining-Time-First (SRTF)</b>: لما process جديدة توصل بـ burst أقصر من اللي فاضل من الشغالة، اعمل preempt.",
      "مثال الـ SJF في المحاضرة:<span class=\"ltr\">P1 = 6, P2 = 8, P3 = 7, P4 = 3</span>والـ chart:<span class=\"ltr\">P4 (0–3), P1 (3–9), P3 (9–16), P2 (16–24)</span>ومتوسط الـ WT:<span class=\"ltr\"><b>(3 + 16 + 9 + 0)/4 = 7</b></span>",
      "‡ جدول الـ SJF في الـ slide (سلايد <bdi dir=\"ltr\">15–16</bdi>) فيه بس <b>Process</b> و<b>Burst Time</b>، يعني:<span class=\"ltr\">P1 = 6, P2 = 8, P3 = 7, P4 = 3</span>فالـ chart بتاعه بيعامل كل الـ processes كأنها موجودة عند time 0. لو سؤال إدّاك كمان arrival times هي 0 و 2 و 4 و 5، الـ non-preemptive SJF بيدّي:<span class=\"ltr\">P1 0–6 | P4 6–9 | P3 9–16 | P2 16–24 → WT 0, 14, 5, 1 → 20/4 = 5</span>امشي على اللي السؤال بيقوله عن الـ arrival times.",
      "مثال على الـ Shortest-remaining-time-first (سلايد 17): دلوقتي بنضيف لتحليلنا فكرة <b>إن أوقات الوصول مختلفة وفيه preemption</b>.",
      "مثال الـ SRTF في المحاضرة (الأرقام هي الـ arrival والـ burst):<span class=\"ltr\">P1 0/8, P2 1/4, P3 2/9, P4 3/5</span>عند <bdi dir=\"ltr\">t&nbsp;=&nbsp;1</bdi> الـ P2 (4) أقل من اللي فاضل من P1 وهو 7، فـ P1 بتتعملها preempt.",
      "الـ Gantt chart بتاع الـ SRTF (الـ preemptive SJF):<span class=\"ltr\"><b>P1 0–1 | P2 1–5 | P4 5–10 | P1 10–17 | P3 17–26</b></span>ومتوسط الـ WT:<span class=\"ltr\">[(10 − 1) + (1 − 1) + (17 − 2) + (5 − 3)]/4 = <b>26/4 = 6.5</b></span>"
     ],
     "figH": {
      "os-sjf-sim": "محاكي الـ SJF: أقصر job الأول",
      "os-srtf-sim": "محاكي الـ SRTF: أقل وقت متبقي الأول، مع الـ preemption"
     }
    },
    {
     "h": "مثال على الـ SJF (سلايد <bdi dir=\"ltr\">15–16</bdi>)",
     "pts": [
      "الـ SJF scheduling chart:<span class=\"ltr\"><b>P4 0–3 | P1 3–9 | P3 9–16 | P2 16–24</b></span>ومتوسط الـ waiting time:<span class=\"ltr\"><b>(3 + 16 + 9 + 0)/4 = 7</b></span>"
     ]
    },
    {
     "h": "الـ Round Robin (RR)",
     "pts": [
      "كل process بتاخد حتة صغيرة من وقت الـ CPU، اسمها <b>time quantum q</b> (غالبًا <bdi dir=\"ltr\">10–100</bdi> ms). لما تخلص الـ process <b>بتتعملها preempt وتتحط في آخر الـ ready queue</b>. فيه timer بيعمل interrupt كل quantum.",
      "لو فيه n processes والـ quantum هو q، كل واحدة بتاخد <bdi dir=\"ltr\">1/n</bdi> من الـ CPU في حتت بالكتير q؛ <b>مفيش process تستنى أكتر من (n − 1)q</b> وحدة زمن.",
      "من ناحية الـ performance:<br>• لو الـ q كبير، الـ RR <b>بيتصرف زي <bdi dir=\"ltr\">FIFO/FCFS</bdi></b>.<br>• لو الـ q صغير، بيحصل context switches كتير أوي، فالـ q لازم يبقى كبير مقارنة بوقت الـ context-switch (الـ context switch بياخد <bdi dir=\"ltr\">&lt;&nbsp;10&nbsp;µs</bdi>).",
      "عادة <b>متوسط turnaround أعلى من الـ SJF بس response أحسن</b>.",
      "مثال على الـ RR بـ time quantum بيساوي 4 (سلايد <bdi dir=\"ltr\">20–21</bdi>)، فيه:<span class=\"ltr\">P1 = 24, P2 = 3, P3 = 3</span>والـ Gantt chart:<span class=\"ltr\"><b>P1 0–4 | P2 4–7 | P3 7–10 | P1 10–14 | P1 14–18 | P1 18–22 | P1 22–26 | P1 26–30</b></span>وبعد P3، الـ P1 بتبقى لوحدها وبتشتغل quantum ورا quantum. ومتوسط الـ WT:<span class=\"ltr\">[(30 − 24) + (7 − 3) + (10 − 3)]/3 = <b>17/3 = 5.67</b></span>والـ WT هنا بيساوي الـ completion ناقص الـ burst، لأن الكل واصل عند 0.",
      "الاصطلاح المستخدم في كل الإجابات المحلولة: لما الـ quantum بتاع process يخلص في نفس اللحظة اللي process جديدة بتوصل فيها، <b>الجديدة بتدخل الـ queue الأول</b> والـ process اللي اتعملها preempt بتقف وراها."
     ],
     "figH": {
      "os-rr-sim": "محاكي الـ Round Robin: جرّب قيم مختلفة للـ time quantum"
     }
    },
    {
     "h": "الـ Priority scheduling (والـ priority مع RR)",
     "pts": [
      "كل process ليها priority number (integer)؛ الـ CPU بيروح للـ priority الأعلى، <b>أصغر integer هو أعلى priority</b>. ممكن يبقى <b>preemptive أو non-preemptive</b>.",
      "<b>الـ SJF هو priority algorithm</b> الـ priority فيه عكس طول الـ CPU burst الجاي المتوقع.",
      "<b>المشكلة: starvation</b>: الـ processes اللي الـ priority بتاعها واطي ممكن عمرها ما تتنفذ. <b>الحل: aging</b>: نزوّد الـ priority بالتدريج للـ processes اللي بتستنى كتير.",
      "مثال المحاضرة (الأرقام هي الـ burst والـ priority):<span class=\"ltr\">P1 10/3, P2 1/1, P3 2/4, P4 1/5, P5 5/2</span>والـ chart:<span class=\"ltr\">P2 0–1 | P5 1–6 | P1 6–16 | P3 16–18 | P4 18–19</span>ومتوسط الـ WT:<span class=\"ltr\">(6 + 0 + 16 + 18 + 1)/5 = <b>41/5 = 8.2</b></span>",
      "<b>الـ Priority مع Round-Robin</b> (سلايد 25): شغّل الـ process اللي ليها أعلى priority؛ والـ processes اللي <b>ليها نفس الـ priority بتشتغل round-robin</b>. مثال (الأرقام هي الـ burst والـ priority):<span class=\"ltr\">P1 4/3, P2 5/2, P3 8/2, P4 7/1, P5 3/3</span>والـ Gantt chart بـ time quantum بيساوي 2:<span class=\"ltr\"><b>P4 0–7 | P2 7–9 | P3 9–11 | P2 11–13 | P3 13–15 | P2 15–16 | P3 16–20 | P1 20–22 | P5 22–24 | P1 24–26 | P5 26–27</b></span>ومتوسط الـ WT:<span class=\"ltr\">[(22) + (11) + (12) + (0) + (24)]/5 = <b>69/5 = 13.8</b></span>"
     ],
     "figH": {
      "os-prio-sim": "محاكي الـ priority scheduling",
      "os-prio-rr-sim": "محاكي الـ priority مع الـ Round Robin"
     }
    },
    {
     "h": "الـ Priority Scheduling مع Round-Robin (سلايد 25)",
     "pts": [
      "الـ P4 (priority 1) بتشتغل لوحدها <bdi dir=\"ltr\">0–7</bdi>؛ الـ P2 والـ P3 (priority 2) بيتبادلوا بـ quanta قد 2 لحد ما P2 تخلص عند 16، وبعدين P3 تشتغل <bdi dir=\"ltr\">16–20</bdi>؛ الـ P1 والـ P5 (priority 3) بيتبادلوا <bdi dir=\"ltr\">20–27</bdi>. وكل waiting time بيساوي الـ completion ناقص الـ burst:<span class=\"ltr\">P1 26 − 4 = 22, P2 16 − 5 = 11, P3 20 − 8 = 12, P4 7 − 7 = 0, P5 27 − 3 = 24 → 69/5 = 13.8</span>"
     ]
    },
    {
     "h": "الـ Multilevel queue والـ multilevel feedback queue",
     "pts": [
      "الـ <b>Multilevel queue</b>: مع الـ priority scheduling، بنعمل queue منفصلة لكل priority ونعمل schedule من الـ queue اللي ليها أعلى priority. الترتيب ممكن يبقى حسب نوع الـ process، من الأعلى للأوطى:<span class=\"ltr\"><b>real-time</b> → <b>system</b> → <b>interactive</b> → <b>batch</b></span>",
      "شكل (سلايد 26، الـ multilevel queue): فيه queue لكل مستوى priority:<span class=\"ltr\"><b>priority = 0</b>: T0 T1 T2 T3 T4</span><span class=\"ltr\"><b>priority = 1</b>: T5 T6 T7</span><span class=\"ltr\"><b>priority = 2</b>: T8 T9 T10 T11</span>وبعدين نقط (مستويات تانية)، وفي الآخر:<span class=\"ltr\"><b>priority = n</b>: Tx Ty Tz</span>اعمل schedule للـ process اللي في الـ queue اللي ليها أعلى priority.",
      "شكل (سلايد 27، الترتيب حسب نوع الـ process): أربع queues أفقية، كل واحدة فيها سهم داخل من الشمال وسهم خارج من اليمين؛ من فوق (<b>highest priority</b>) لتحت (<b>lowest priority</b>): الـ <b>real-time processes</b> والـ <b>system processes</b> والـ <b>interactive processes</b> والـ <b>batch processes</b>.",
      "الـ <b>Multilevel feedback queue</b>: الـ process <b>تقدر تتنقل بين الـ queues</b>. بيتعرف بـ: عدد الـ queues؛ الـ scheduling algorithm لكل queue؛ طريقة <b>ترقية (upgrade)</b> الـ process؛ طريقة <b>تنزيل (demote)</b> الـ process؛ وطريقة تحديد الـ process تدخل أنهي queue لما تحتاج خدمة.",
      "<b>الـ Aging ممكن يتعمل</b> باستخدام multilevel feedback queue.",
      "مثال:<br>• الـ Q0 شغالة RR بـ <bdi dir=\"ltr\">q&nbsp;=&nbsp;8&nbsp;ms</bdi>.<br>• الـ Q1 شغالة RR بـ <bdi dir=\"ltr\">q&nbsp;=&nbsp;16&nbsp;ms</bdi>.<br>• الـ Q2 شغالة FCFS.<br>والـ process الجديدة بتدخل Q0 وتاخد 8 ms؛ لو ماخلصتش بتنزل Q1 وتاخد 16 ms كمان؛ لو لسه ماخلصتش بتتعملها preempt وتنزل Q2.",
      "شكل (سلايد 29، الـ multilevel feedback queue): سهم داخل على الـ queue اللي <b><bdi dir=\"ltr\">quantum&nbsp;=&nbsp;8</bdi></b>؛ كل queue ليها سهم خارج على اليمين (الـ process بتخلص هناك)؛ وفيه خط من آخر الـ queue اللي <bdi dir=\"ltr\">quantum&nbsp;=&nbsp;8</bdi> نازل يدخل الـ queue اللي <b><bdi dir=\"ltr\">quantum&nbsp;=&nbsp;16</bdi></b>، وخط من آخر الـ queue دي نازل يدخل الـ queue اللي <b>FCFS</b>."
     ],
     "figH": {
      "os-mlq": "الـ multilevel queue، يعني queue لكل priority",
      "os-mlq-types": "الـ multilevel queue على حسب نوع الـ process",
      "os-mlfq": "الـ multilevel feedback queue: الـ processes بتتنقل بين الـ queues"
     }
    },
    {
     "h": "مسألة مراجعة محلولة (Topic 3 Q4، وكمان الـ <bdi dir=\"ltr\">Midterm&nbsp;2021/22</bdi>)",
     "pts": [
      "عندنا 4 processes كلهم واصلين عند time 0 بالترتيب P1…P4 (الـ burst والـ priority):<span class=\"ltr\">P1 = 10 (priority 3), P2 = 3 (1), P3 = 2 (2), P4 = 1 (4)</span>والجدول اللي فوق بيفصّل حالة الـ RR بـ <bdi dir=\"ltr\">q&nbsp;=&nbsp;1</bdi>.",
      "بالـ <b>FCFS</b>:<span class=\"ltr\">P1 0–10 | P2 10–13 | P3 13–15 | P4 15–16 → WT 0, 10, 13, 15</span>والمتوسط <b>9.5</b>.",
      "بالـ <b>SJF</b>:<span class=\"ltr\">P4 0–1 | P3 1–3 | P2 3–6 | P1 6–16 → WT P1 6, P2 3, P3 1, P4 0</span>والمتوسط <b>2.5</b>.",
      "بالـ <b>RR</b> (والـ q بيساوي 1):<span class=\"ltr\">P1 0–1 | P2 1–2 | P3 2–3 | P4 3–4 | P1 4–5 | P2 5–6 | P3 6–7 | P1 7–8 | P2 8–9 | P1 9–16 → WT P1 6, P2 6, P3 5, P4 3</span>والمتوسط <b>5</b>.",
      "بالـ <b>Priority</b>:<span class=\"ltr\">P2 0–3 | P3 3–5 | P1 5–15 | P4 15–16 → WT 5, 0, 3, 15</span>والمتوسط <b>5.75</b>.",
      "أقل متوسط waiting time بيبقى مع الـ <b>SJF (2.5)</b>، لأن الـ SJF مثبت إنه optimal.",
      "مراجعة Q5 (الـ starvation): <b>الـ SJF والـ priority</b> ممكن يعملوا starvation (الـ jobs الطويلة أو اللي الـ priority بتاعها واطي ممكن تستنى للأبد)؛ والحل هو <b>aging</b>. الـ FCFS والـ RR مافيهمش starvation. الـ slides وورقة المراجعة بيركزوا على الـ priority."
     ],
     "figH": {
      "os-review-sim": "مسألة المراجعة: كل الـ algorithms على نفس الـ processes"
     }
    }
   ],
   "cards": [
    "تنفيذ الـ process بيتبادل بين CPU bursts و<bdi dir=\"ltr\">I/O&nbsp;bursts</bdi>.",
    "لما الـ process تتحول من running لـ waiting، أو من running لـ ready، أو من waiting لـ ready، أو تخلص (terminates).",
    "الـ scheduling بيحصل بس لما الـ process تخلص أو تروح waiting (الحالات 1 و4).",
    "الـ switch context، والتحويل لـ user mode، والنط للمكان الصح في برنامج الـ user.",
    "الوقت اللي الـ dispatcher بياخده عشان يوقف process ويشغّل التانية.",
    "عدد الـ processes اللي بتخلص في وحدة الزمن (maximize).",
    "الـ completion ناقص الـ arrival (minimize).",
    "الوقت اللي في الـ ready queue، وبيساوي الـ turnaround ناقص الـ burst (minimize).",
    "الوقت من تقديم الـ request لحد أول response (minimize).",
    "الـ SJF (هو الـ optimal).",
    "الـ Shortest-Remaining-Time-First (SRTF).",
    "الـ FCFS (FIFO).",
    "مفيش process تستنى أكتر من (n − 1)q.",
    "الـ processes اللي الـ priority بتاعها واطي ممكن عمرها ما تشتغل؛ الحل aging (زوّد الـ priority مع الوقت).",
    "أصغر integer هو أعلى priority.",
    "الـ processes بتتنقل بين الـ queues (<bdi dir=\"ltr\">upgrade/demote</bdi>)؛ وممكن يتعمل بيه aging.",
    "الأعلى priority الأول؛ والـ priorities المتساوية بيتقاسموا الـ CPU بالـ round robin."
   ],
   "qa": [
    "الـ CPU scheduler بيختار process من الـ ready queue كل ما الـ process:<br>(1) تتحول من running لـ waiting<br>(2) أو تتحول من running لـ ready<br>(3) أو تتحول من waiting لـ ready<br>(4) أو تخلص.<br>في الحالات 1 و4 مفيش اختيار: لازم process جديدة تتختار. في الحالات 2 و3 فيه اختيار. لو الـ scheduling بيحصل في 1 و4 بس يبقى non-preemptive؛ غير كده يبقى preemptive. بعدين الـ dispatcher بيعمل switch context، ويحوّل لـ user mode، وينط للمكان الصح.",
    "الـ Non-preemptive: أول ما الـ process تاخد الـ CPU بتفضل ماسكاه لحد ما تخلص أو تروح waiting (القرارات بس في الحالات 1 و4)، زي الـ FCFS والـ SJF أو الـ priority الـ non-preemptive. الـ Preemptive: الـ CPU ممكن يتاخد من process شغالة لما تروح ready أو process تانية تبقى ready (الحالات 2 و3 كمان)، زي الـ RR والـ SRTF والـ preemptive priority. الـ preemption بيدّي response أحسن بس ممكن يعمل race conditions على الداتا المشتركة. أغلب الـ OSs الحديثة (زي Windows و macOS و Linux و UNIX) preemptive.",
    "الـ CPU utilization: خلّي الـ CPU مشغول (maximize). الـ Throughput: الـ processes اللي بتخلص في وحدة الزمن (maximize). الـ Turnaround time: وقت تنفيذ الـ process، من التقديم للنهاية (minimize). الـ Waiting time: الوقت اللي في الـ ready queue (minimize). الـ Response time: الوقت من الـ request لأول response (minimize).",
    "الـ Priority scheduling (والـ <bdi dir=\"ltr\">SJF/SRTF</bdi>، اللي هو priority حسب طول الـ burst) ممكن يعمل starvation للـ processes اللي الـ priority بتاعها واطي أو الطويلة، اللي ممكن عمرها ما تتنفذ. الحل هو الـ aging: مع مرور الوقت، زوّد الـ priority بتاع الـ processes المستنية. الـ FCFS والـ RR مايقدروش يعملوا starvation لـ process.",
    "لو الـ q كبير جدًا، الـ RR بيتحول لـ FCFS. لو الـ q صغير أوي، الـ CPU بيقضي أغلب وقته في الـ context switching (overhead). الـ q لازم يبقى كبير مقارنة بوقت الـ context-switch؛ عادة الـ q بيبقى <bdi dir=\"ltr\">10–100</bdi> ms والـ switch أقل من 10 µs.",
    "في (a) و (b):<br>• بالـ <b>FCFS</b>:<span class=\"ltr\">P1 0–10 | P2 10–13 | P3 13–15 | P4 15–16 → WT P1 0, P2 10, P3 13, P4 15 → 38/4 = 9.5</span>• بالـ <b>SJF</b>:<span class=\"ltr\">P4 0–1 | P3 1–3 | P2 3–6 | P1 6–16 → WT P1 6, P2 3, P3 1, P4 0 → 10/4 = 2.5</span>• بالـ <b>RR</b> (والـ q بيساوي 1):<span class=\"ltr\">P1 0–1 | P2 1–2 | P3 2–3 | P4 3–4 | P1 4–5 | P2 5–6 | P3 6–7 | P1 7–8 | P2 8–9 | P1 9–16 → WT P1 6, P2 6, P3 5, P4 3 → 20/4 = 5</span>• بالـ <b>Priority</b>:<span class=\"ltr\">P2 0–3 | P3 3–5 | P1 5–15 | P4 15–16 → WT P1 5, P2 0, P3 3, P4 15 → 23/4 = 5.75</span>وفي (c)، الـ <b>SJF</b> هو اللي بيدّي أقل متوسط waiting time (2.5)."
   ],
   "quiz": [
    [
     "الـ FCFS مش optimal: لو process طويلة في الأول بتخلّي القصيرين يستنوا (convoy effect). مثال المحاضرة بيدي 17 مع FCFS مقابل 3 لو رتبنا أحسن.",
     "صح. الـ SJF هو الـ optimal في متوسط الـ waiting time.",
     "الـ RR بيدّي response أحسن بس غالبًا <bdi dir=\"ltr\">waiting/turnaround</bdi> أعلى من الـ SJF.",
     "بيبقى optimal بس لو الـ priority تساوي طول الـ burst (يعني يتحول لـ SJF)."
    ],
    [
     "الـ starvation هي المشكلة نفسها: الـ low-priority processes ممكن عمرها ما تتنفذ. السؤال بيسأل عن الحل، واللي هو الـ aging.",
     "الـ ready queue ده المكان اللي الـ processes بتستنى فيه الـ CPU. ده جزء من الـ scheduling، مش حل لإن الـ low-priority processes تفضل blocked على طول.",
     "الـ wait queue فيها الـ processes اللي مستنية event أو <bdi dir=\"ltr\">I/O</bdi>. مبتعملش أي حاجة عشان ترفع الـ priority بتاعة الـ processes اللي عندها starvation.",
     "صح. نزوّد الـ priority بالتدريج للـ processes المستنية."
    ],
    [
     "الـ Busy waiting بيخلي الـ CPU مشغول بحاجة مش مفيدة.",
     "صح. الـ busy-wait loop بيضيّع CPU cycles كانت ممكن process تانية تستخدمها. محاضرة الـ <bdi dir=\"ltr\">I/O</bdi> بتقول إنه معقول بس لو الجهاز سريع، وغير كده مش efficient."
    ],
    [
     "الـ 3 دي متوسط الـ FCFS لو الترتيب كان P2 ثم P3 ثم P1:<span class=\"ltr\">(6 + 0 + 3)/3 = 3</span>لكن هنا P1 جاية الأول، فالـ jobs القصيرة بتستنى وراها.",
     "صح. الـ Gantt chart:<span class=\"ltr\">P1 0–24 | P2 24–27 | P3 27–30</span>والـ WT:<span class=\"ltr\">0 + 24 + 27 = 51, 51/3 = 17</span>(الـ FCFS في Topic 3).",
     "الـ 5.67 دي نتيجة الـ Round Robin بـ <bdi dir=\"ltr\">q&nbsp;=&nbsp;4</bdi> لنفس الـ processes:<span class=\"ltr\">WT 6 + 4 + 7 = 17, 17/3</span>الـ FCFS بيدي 17.",
     "الـ 27 دي الـ waiting time بتاع P3 لوحدها. المتوسط لازم يدخّل P1 (0) وP2 (24):<span class=\"ltr\">(0 + 24 + 27)/3 = 17</span>"
    ],
    [
     "صح، الحساب:<span class=\"ltr\">WT = 6 + 4 + 7 = 17, 17/3 = 5.67</span>",
     "الـ 17 دي متوسط الـ FCFS للترتيب ده. الـ RR بـ <bdi dir=\"ltr\">q&nbsp;=&nbsp;4</bdi> بيخلّي P2 وP3 يشتغلوا بدري، فالمتوسط بينزل لـ 5.67.",
     "الـ 4 دي الـ waiting time بتاع P2 بس (بتبدأ عند 4). المتوسط:<span class=\"ltr\">(6 + 4 + 7)/3 = 5.67</span>",
     "الـ 7 دي الـ waiting time بتاع P3 بس (بتبدأ عند 7). المتوسط:<span class=\"ltr\">(6 + 4 + 7)/3 = 5.67</span>"
    ],
    [
     "ده الـ non-preemptive SJF بأوقات الوصول دي.",
     "صح، الحساب:<span class=\"ltr\">WT = 9 + 0 + 15 + 2 = 26, 26/4 = 6.5</span>",
     "الـ 8.75 دي نتيجة الـ FCFS:<span class=\"ltr\">P1 0–8 | P2 8–12 | P3 12–21 | P4 21–26 → WT 0 + 7 + 10 + 18 = 35, 35/4 = 8.75</span>أما الـ SRTF فبيدي 6.5.",
     "مفيش schedule صح بيدي 5. الـ SRTF في السلايد:<span class=\"ltr\">P1 0–1 | P2 1–5 | P4 5–10 | P1 10–17 | P3 17–26 → WT 9 + 0 + 15 + 2 = 26, 26/4 = 6.5</span>"
    ],
    [
     "إن P1 تكمّل عشان بدأت الأول ده سلوك non-preemptive. الـ SRTF ده preemptive: أي process جديدة أقصر بتاخد الـ CPU.",
     "صح. الـ SRTF هو الـ SJF الـ preemptive: لما process توصل بـ burst (4) أقصر من الـ remaining time بتاع اللي شغالة (7)، بتعملها preempt. في السلايد P2 بتشتغل من 1 لـ 5 (الـ SRTF في Topic 3).",
     "المثال فيه CPU واحد، فـ process واحدة بس اللي بتشتغل في المرة؛ الـ scheduler لازم يختار، والـ SRTF بيختار اللي الـ remaining time بتاعها أقصر.",
     "الـ SRTF مفيهوش time quantum؛ الـ quanta دي تبع الـ Round Robin. الـ SRTF بيعمل reschedule كل ما process جديدة توصل."
    ],
    [
     "الانتقال من running لـ ready ومن waiting لـ ready دول الحالة 2 و3، اللي فيهم في اختيار؛ لو عملنا scheduling فيهم يبقى الـ scheme ده preemptive.",
     "صح. المحاضرة بتقول لو الـ scheduling بيحصل في الحالة 1 (من running لـ waiting) والحالة 4 (terminates) بس، يبقى الـ scheme ده nonpreemptive: الـ process بتفضل ماسكة الـ CPU لحد ما تسيبه بنفسها (Topic 3).",
     "إنشاء الـ process مش واحدة من الأربع حالات. الـ process الجديدة بتدخل الـ ready queue؛ والـ non-preemptive scheduler مش هياخد الـ CPU من اللي شغالة عشانها.",
     "الـ timer interrupt بينقل الـ process من running لـ ready (الحالة 2)، وده preemptive. الـ non-preemptive scheduling مبيستخدموش."
    ],
    [
     "الـ RR بـ quantum كبير مبيرتّبش حسب طول الـ burst. الـ SJF كان هيختار أقصر job الأول، لكن الـ RR بيفضل على ترتيب الوصول.",
     "صح. كل process بتخلص الـ burst بتاعها في quantum واحد، بترتيب الوصول.",
     "الـ RR مبيبصّش على الـ priorities. مع quantum ضخم هو ببساطة بيشغّل كل process لحد ما تخلص بترتيب الوصول، وده FCFS.",
     "الـ SRTF بيعمل preempt عشان الـ remaining time الأقصر. الـ quantum الكبير جدًا معناه مفيش preemption خالص، فالـ RR بيبقى FCFS:<span class=\"ltr\">\"q large → FIFO\"</span>"
    ],
    [
     "الـ switching context ده أول بند في ليستة المحاضرة للي الـ dispatcher بيعمله، فهو مش الإجابة.",
     "الـ switching to user mode ده تاني وظيفة للـ dispatcher في المحاضرة، وبيحصل قبل ما الـ process المختارة تشتغل.",
     "الـ jump للمكان الصح في الـ user program عشان يكمّل تشغيله ده تالت وظيفة للـ dispatcher في ليستة المحاضرة.",
     "الاختيار الصح. الاختيار ده شغل الـ CPU scheduler؛ الـ dispatcher بس بيدّيها الـ CPU."
    ],
    [
     "صح. الترتيب:<span class=\"ltr\">P2, P5, P1, P3, P4 → WT 6 + 0 + 16 + 18 + 1 = 41, 41/5 = 8.2</span>",
     "الـ 9.6 دي FCFS بالترتيب P1–P5:<span class=\"ltr\">WT = 0 + 10 + 11 + 13 + 14 = 48, 48/5 = 9.6</span>الـ priority بيشغّل P2 الأول وبيدي 8.2.",
     "الـ 3.2 دي نتيجة الـ SJF حسب الـ burst:<span class=\"ltr\">P2, P4, P3, P5, P1 → WT 0 + 1 + 2 + 4 + 9 = 16, 16/5 = 3.2</span>والـ priority مبيبصّش على طول الـ burst.",
     "الـ 5.4 دي Round Robin بـ <bdi dir=\"ltr\">q&nbsp;=&nbsp;1</bdi>، والحساب:<span class=\"ltr\">WT = 9 + 1 + 5 + 3 + 9 = 27, 27/5 = 5.4</span>الـ priority scheduling بيدي <bdi dir=\"ltr\">41/5&nbsp;=&nbsp;8.2</bdi>."
    ],
    [
     "الوقت من الـ submission لحد الـ completion ده الـ turnaround time. الـ waiting time بيحسب الوقت اللي في الـ ready queue بس.",
     "صح. المحاضرة بتعرّف الـ waiting time إنه مجموع الوقت اللي الـ process قعدته مستنية في الـ ready queue؛ والمفروض نقلله (الـ Scheduling Criteria في Topic 3).",
     "الوقت من تقديم الـ request لحد ما أول response يطلع ده الـ response time، وده criterion تاني منفصل.",
     "وقت الـ <bdi dir=\"ltr\">I/O</bdi> بيتقضي في الـ waiting state، مش في الـ ready queue. الـ waiting time بيحسب بس الوقت اللي الـ process فيه ready ومش شغالة."
    ]
   ],
   "extra": [
    [
     "ده متوسط الـ waiting time:<span class=\"ltr\">(0 + 4 + 6 + 13)/4</span>الـ Turnaround بيشمل الـ burst كمان.",
     "ده متوسط الـ completion time:<span class=\"ltr\">(5 + 8 + 16 + 18)/4 = 47/4 = 11.75</span>لازم تطرح الـ arrival time لكل واحدة.",
     "صح. الـ Gantt chart:<span class=\"ltr\">P1 0–5 | P2 5–8 | P3 8–16 | P4 16–18</span>والـ TAT بيساوي الـ CT ناقص الـ AT:<span class=\"ltr\">5, 7, 14, 15 → 41/4 = 10.25</span>",
     "ده متوسط الـ turnaround في الـ non-preemptive SJF للـ processes دي، مش FCFS."
    ],
    [
     "صح. الـ P1 بس اللي موجودة عند 0، فبتشتغل <bdi dir=\"ltr\">0–5</bdi>؛ وبعدين أقصر job جاهزة:<span class=\"ltr\">P4 5–7 | P2 7–10 | P3 10–18 → WT 0, 6, 8, 2 → 16/4 = 4</span>",
     "ده بيعامل كل الـ processes كأنها وصلت عند 0 (بالترتيب P4 ثم P2 ثم P1 ثم P3). لازم تحترم الـ arrival times، لأن P4 مش موجودة عند time 0.",
     "ده متوسط الـ waiting time في الـ FCFS لنفس الـ processes.",
     "ده متوسط الـ turnaround time، مش الـ waiting time."
    ],
    [
     "ده الـ non-preemptive SJF (الـ P1 من 0 لـ 6، وبعدين P3 ثم P4 ثم P2). الـ SRTF بيعمل preempt لـ P1 لما P2 توصل بـ burst أقصر.",
     "الـ 4.5 دي نتيجة الـ FCFS:<span class=\"ltr\">P1 0–6 | P2 6–9 | P3 9–10 | P4 10–12 → WT 0 + 5 + 7 + 6 = 18, 18/4 = 4.5</span>أما الـ SRTF فبيعمل preempt وبيدي 2.",
     "ده متوسط الـ turnaround time في الـ SRTF، مش الـ waiting time:<span class=\"ltr\">(12 + 4 + 1 + 3)/4</span>",
     "صح. الترتيب:<span class=\"ltr\">P1 0–1 | P2 1–2 | P3 2–3 | P2 3–5 | P4 5–7 | P1 7–12 → WT P1 6, P2 1, P3 0, P4 1 → 8/4 = 2</span>"
    ],
    [
     "ده الـ FCFS (الـ WT فيه 0 و 6 و 9). أما في الـ RR، فـ P1 بتتعملها preempt بعد 2 units.",
     "صح. الترتيب:<span class=\"ltr\">P1 0–2 | P2 2–4 | P3 4–5 | P1 5–7 | P2 7–8 | P1 8–10</span>والـ WT بيساوي الـ CT ناقص الـ burst:<span class=\"ltr\">4, 5, 4 → 13/3 ≈ 4.33</span>",
     "ده متوسط الـ turnaround:<span class=\"ltr\">(10 + 8 + 5)/3</span>اطرح الـ burst لكل واحدة عشان تجيب الـ waiting time.",
     "ده الـ SJF (الترتيب P3 ثم P2 ثم P1)، والـ RR مابيعملش كده."
    ],
    [
     "ده متوسط الـ waiting time:<span class=\"ltr\">(3 + 0 + 13 + 7)/4</span>",
     "ده ترتيب الـ FCFS (P1 ثم P2 ثم P3 ثم P4)، اللي بيتجاهل الـ priorities.",
     "ده بيعامل أكبر رقم على إنه أعلى priority. في المحاضرة أصغر integer هو الأعلى.",
     "صح. الترتيب:<span class=\"ltr\">P2 0–3 | P1 3–7 | P4 7–13 | P3 13–15</span>والـ TAT بيساوي الـ CT:<span class=\"ltr\">7, 3, 15, 13 → 38/4 = 9.5</span>"
    ],
    [
     "ده n × q. الـ process مابتستناش الـ quantum بتاعها هي، فهو (n − 1)q.",
     "صح. مفيش process تستنى أكتر من:<span class=\"ltr\">(n − 1)q = 4 × 20 = 80 ms</span>",
     "ده quantum واحد، وده صح بس لو فيه 2 processes.",
     "ده <bdi dir=\"ltr\">q&nbsp;/&nbsp;n</bdi>. كل process بتاخد <bdi dir=\"ltr\">1/n</bdi> من الـ CPU، بس في حتت حجمها q."
    ],
    [
     "صح. بتدخل Q0 وتاخد 8 ms، بتنزل Q1 تاخد 16 ms كمان (24 إجمالي)، وبعدين بتتعملها preempt وتنزل Q2 للـ 6 ms الباقيين.",
     "الـ quantum بتاع Q1 هو 16 ms بس، فبعد 24 ms إجمالي الـ process بتنزل لـ Q2.",
     "كل process جديدة بتدخل Q0؛ وبتنزل بس بعد ما تخلّص الـ quantum بتاعها.",
     "الـ quanta متلخبطة: Q0 ليها <bdi dir=\"ltr\">q&nbsp;=&nbsp;8</bdi> وQ1 ليها <bdi dir=\"ltr\">q&nbsp;=&nbsp;16</bdi>."
    ],
    [
     "الـ Turnaround (من التقديم للنهاية) لازم يبقى minimize.",
     "الـ Response time (من التقديم لأول response) لازم يبقى minimize.",
     "صح. الـ Throughput، عدد الـ processes اللي بتخلص في وحدة الزمن، بيبقى maximize (زي الـ CPU utilization).",
     "الـ waiting time، اللي هو الوقت في الـ ready queue، المفروض نقلله. الـ throughput والـ CPU utilization بس اللي بنزوّدهم."
    ],
    [
     "صح. الـ process ممكن تتعملها preempt وهي بتحدّث داتا مشتركة، والـ process اللي بعدها تقرا داتا مش متسقة.",
     "المحاضرة بتعتبر الـ race conditions على الداتا المشتركة هي تمن الـ preemption. الـ non-preemptive scheduling بيتجنب ده."
    ],
    [
     "الـ Real-time processes ليها أعلى priority، مش الـ interactive.",
     "ده الترتيب بالمقلوب: الـ batch processes ليها أقل priority والـ real-time ليها الأعلى.",
     "الـ real-time، مش الـ system، هي اللي في الأول، والـ batch، مش الـ interactive، هي الأخيرة. والترتيب الصح:<span class=\"ltr\">real-time → system → interactive → batch</span>",
     "صح. ده ترتيب المحاضرة حسب نوع الـ process."
    ],
    [
     "ده متوسط الـ turnaround time مش الـ waiting time:<span class=\"ltr\">(7 + 9 + 9 + 10)/4 = 8.75</span>",
     "صح. الـ Gantt chart:<span class=\"ltr\">P1 0–7 | P2 7–11 | P3 11–12 | P4 12–15</span>والـ WT هو البداية ناقص الوصول:<span class=\"ltr\">0, 5, 8, 7 → 20/4 = 5</span>",
     "ده لو اعتبرت الكل واصل عند 0 ونسيت الـ arrival times:<span class=\"ltr\">0, 7, 11, 12 → 30/4 = 7.5</span>",
     "ده الـ non-preemptive SJF مش الـ FCFS، الترتيب P1 ثم P3 ثم P4 ثم P2:<span class=\"ltr\">0 + 9 + 4 + 3 = 16 → 16/4 = 4</span>"
    ],
    [
     "ده الـ FCFS بترتيب الوصول، مش الـ SJF.",
     "ده الأطول الأول، عكس الـ SJF خالص.",
     "صح. الأقصر الأول، يعني 2 ثم 3 ثم 5 ثم 8:<span class=\"ltr\">P2 0–2 | P4 2–5 | P1 5–10 | P3 10–18</span>",
     "الـ P4 (3) أقصر من P1 (5)، يبقى P4 لازم تشتغل قبل P1."
    ],
    [
     "ده الـ FCFS بالترتيب الأصلي:<span class=\"ltr\">0 + 5 + 7 + 15 = 27 → 27/4 = 6.75</span>",
     "ده متوسط الـ turnaround في الـ SJF مش الـ waiting:<span class=\"ltr\">(2 + 5 + 10 + 18)/4 = 8.75</span>",
     "ده لو شغّلت P1 (5) قبل P4 (3)، والـ P4 أقصر فلازم تشتغل الأول:<span class=\"ltr\">0 + 2 + 7 + 10 = 19 → 19/4 = 4.75</span>",
     "صح. الكل واصل عند 0، فالـ WT هو وقت البداية:<span class=\"ltr\">P2 0, P4 2, P1 5, P3 10 → 17/4 = 4.25</span>"
    ],
    [
     "صح. الـ P1 مش بتتعملها preempt فبتشتغل من 0 لـ 7، وعند 7 الجاهزين هما P2 (4) و P3 (1) و P4 (4)، والـ P3 هي الأقصر.",
     "الاختيار بالوصول ده الـ FCFS، أما الـ SJF فبيختار الأقصر.",
     "لا الـ SJF ولا الـ FCFS بيختار آخر واحدة وصلت، والـ burst بتاعها (4) مش الأقصر.",
     "ده يحصل في الـ SRTF الـ preemptive، لكن الـ SJF العادي بيسيب P1 تكمّل."
    ],
    [
     "ده الـ FCFS:<span class=\"ltr\">0 + 6 + 9 + 9 = 24 → 24/4 = 6</span>",
     "صح. الـ Gantt:<span class=\"ltr\">P1 0–7 | P3 7–8 | P2 8–12 | P4 12–16</span>والتعادل بين P2 و P4 بيتحل بالـ FCFS، والـ WT:<span class=\"ltr\">P1 0, P2 7, P3 5, P4 9 → 21/4 = 5.25</span>",
     "ده الـ SRTF الـ preemptive على نفس الأرقام، مش الـ non-preemptive.",
     "ده متوسط الـ turnaround:<span class=\"ltr\">(7 + 11 + 6 + 13)/4 = 9.25</span>"
    ],
    [
     "ده الـ non-preemptive SJF، مفيش أي preemption فيه.",
     "ناقصه الـ preemption عند 4، لأن P3 (1) أقل من الباقي من P2 وهو 2.",
     "صح. عند 2 الـ P2 (4) أقل من الباقي من P1 (5)، وعند 4 الـ P3 (1) أقل من الباقي من P2 (2)، وعند 5 الباقي من P2 هو 2 وده أقل من P4 (4) فـ P2 بترجع تكمّل.",
     "عند 5 الباقي من P2 هو 2 وده أقصر من P4 (4)، يبقى P2 تشتغل قبل P4."
    ],
    [
     "صح. الـ CT هي 16 و 7 و 5 و 11، والـ WT:<span class=\"ltr\">WT = CT − AT − BT → 9, 1, 0, 2 → 12/4 = 3</span>",
     "ده الـ non-preemptive SJF على نفس الأرقام:<span class=\"ltr\">0 + 6 + 3 + 7 = 16 → 16/4 = 4</span>",
     "ده متوسط الـ turnaround:<span class=\"ltr\">(16 + 5 + 1 + 6)/4 = 7</span>",
     "ده متوسط الـ response time (أول مرة على الـ CPU ناقص الوصول):<span class=\"ltr\">0 + 0 + 0 + 2 = 2 → 2/4 = 0.5</span>"
    ],
    [
     "الـ 7 ده الوقت اللي P4 أخدت فيه الـ CPU، مش المدة من وصولها.",
     "الـ 6 ده الـ turnaround بتاع P4:<span class=\"ltr\">11 − 5 = 6</span>",
     "الـ P4 مابتبدأش أول ما توصل، لأن P2 لسه فاضلها 2 وده أقل من 4.",
     "صح. الـ response time هو أول مرة على الـ CPU ناقص الوصول:<span class=\"ltr\">7 − 5 = 2</span>"
    ],
    [
     "ده الـ FCFS:<span class=\"ltr\">0 + 9 + 14 = 23 → 23/3 = 7.67</span>",
     "ده الـ SJF:<span class=\"ltr\">0 + 2 + 7 = 9 → 9/3 = 3</span>",
     "صح. الـ Gantt:<span class=\"ltr\">P1 0–3 | P2 3–6 | P3 6–8 | P1 8–11 | P2 11–13 | P1 13–16</span>والـ WT هو الـ CT ناقص الـ burst:<span class=\"ltr\">7 + 8 + 6 = 21 → 21/3 = 7</span>",
     "ده متوسط الـ turnaround:<span class=\"ltr\">(16 + 13 + 8)/3 = 12.33</span>"
    ],
    [
     "عند 6 الـ P2 خلصت أول quantum بس ولسه فاضلها 2.",
     "صح. الـ P2 بتشتغل من 3 لـ 6، وتستنى P3 (من 6 لـ 8) و P1 (من 8 لـ 11)، وبعدين تخلص من 11 لـ 13.",
     "الـ 14 ده وقت خلاص P2 في الـ FCFS:<span class=\"ltr\">9 + 5 = 14</span>",
     "الـ 16 ده وقت خلاص P1 آخر واحدة."
    ],
    [
     "صح. عند 2 الـ P3 بتوصل مع انتهاء quantum الـ P1، فالـ queue بتبقى P2 ثم P3 ثم P1. وعند 4 الـ P4 بتوصل مع انتهاء quantum الـ P2، فالـ queue بتبقى P3 ثم P1 ثم P4 ثم P2.",
     "ده حاطط الـ process اللي اتعملها preempt قبل اللي لسه واصلة، عكس الاصطلاح بتاع الكورس.",
     "ده الـ FCFS، مفيش quantum خالص.",
     "الـ P4 وصلت عند 4، بعد ما P1 رجعت الـ queue عند 2، يبقى P1 تشتغل قبل P4."
    ],
    [
     "ده الـ FCFS على نفس الأرقام:<span class=\"ltr\">0 + 4 + 6 + 5 = 15 → 15/4 = 3.75</span>",
     "ده لو حطيت الـ process اللي اتعملها preempt قبل الجديدة:<span class=\"ltr\">6 + 4 + 4 + 4 = 18 → 18/4 = 4.5</span>",
     "ده متوسط الـ turnaround:<span class=\"ltr\">(11 + 9 + 3 + 5)/4 = 7</span>",
     "صح. الـ CT هي 11 و 10 و 5 و 9، والـ TAT هي 11 و 9 و 3 و 5، والـ WT:<span class=\"ltr\">WT = TAT − BT → 6 + 6 + 2 + 3 = 17 → 17/4 = 4.25</span>"
    ],
    [
     "ده لو اعتبرت الرقم الأكبر هو الأعلى priority:<span class=\"ltr\">P1, P4, P2, P3 → 0 + 6 + 9 + 11 = 26 → 6.5</span>",
     "ده الـ SJF على نفس الـ bursts، مش الـ priority.",
     "صح. الترتيب حسب الـ priority:<span class=\"ltr\">P3 0–4 | P2 4–6 | P4 6–9 | P1 9–15</span>والـ WT:<span class=\"ltr\">P1 9, P2 4, P3 0, P4 6 → 19/4 = 4.75</span>",
     "ده متوسط الـ turnaround:<span class=\"ltr\">(15 + 6 + 4 + 9)/4 = 8.5</span>"
    ],
    [
     "ده الـ non-preemptive:<span class=\"ltr\">P1 0–5 | P2 5–8 | P4 8–10 | P3 10–14</span>",
     "صح. الـ P2 بتعمل preempt لـ P1 عند 1:<span class=\"ltr\">P1 0–1 | P2 1–4 | P4 4–6 | P1 6–10 | P3 10–14</span>والـ WT:<span class=\"ltr\">5 + 0 + 8 + 1 = 14 → 14/4 = 3.5</span>",
     "ده متوسط الـ turnaround:<span class=\"ltr\">(10 + 3 + 12 + 3)/4 = 7</span>",
     "ده متوسط الـ response time:<span class=\"ltr\">0 + 0 + 8 + 1 = 9 → 9/4 = 2.25</span>"
    ],
    [
     "ده لو شغّلت P1 و P3 ورا بعض من غير RR بين اللي ليهم نفس الـ priority.",
     "ده متوسط الـ turnaround:<span class=\"ltr\">(9 + 4 + 12 + 14)/4 = 9.75</span>",
     "ده متوسط الـ response time:<span class=\"ltr\">4 + 0 + 6 + 12 = 22 → 22/4 = 5.5</span>",
     "صح. الـ Gantt:<span class=\"ltr\">P2 0–4 | P1 4–6 | P3 6–8 | P1 8–9 | P3 9–12 | P4 12–14</span>والـ WT هو الـ CT ناقص الـ burst:<span class=\"ltr\">6 + 0 + 7 + 12 = 25 → 25/4 = 6.25</span>"
    ],
    [
     "صح. الـ q (15) أكبر من كل الـ bursts، فالـ RR بيتصرف زي الـ FCFS:<span class=\"ltr\">0 + 12 + 17 = 29 → 29/3 = 9.67</span>",
     "ده الـ RR بـ q بيساوي 5:<span class=\"ltr\">P1 0–5 | P2 5–10 | P3 10–14 | P1 14–21 → 24/3 = 8</span>",
     "ده الـ SJF:<span class=\"ltr\">0 + 4 + 9 = 13 → 13/3 = 4.33</span>",
     "ده متوسط الـ turnaround في الـ FCFS:<span class=\"ltr\">(12 + 17 + 21)/3 = 16.67</span>"
    ],
    [
     "الترتيب معكوس، الـ FCFS هو الأسوأ هنا (9.67) والـ SJF هو الأحسن (4.33).",
     "الـ RR بيدّي 8 وده أكتر من الـ SJF (4.33)، والـ SJF هو الـ optimal.",
     "صح. الـ SJF بيدّي 4.33 وبعده الـ RR بـ 8 وبعده الـ FCFS بـ 9.67، والـ SJF دايمًا بيدّي أقل متوسط waiting time.",
     "الـ FCFS (9.67) أسوأ من الـ RR (8) هنا، لأن P2 و P3 القصيرين مستنيين ورا P1 (الـ convoy effect)."
    ],
    [
     "ده قسمة على n، لكن الحد هو (n − 1)q، يعني نقسم على 3.",
     "صح. القانون:<span class=\"ltr\">(n − 1)q = 60 → 3q = 60 → q = 20 ms</span>",
     "الـ 60 ده أقصى انتظار نفسه، مش الـ quantum.",
     "ده ضرب بدل القسمة:<span class=\"ltr\">4 × 60 = 240</span>"
    ],
    [
     "صح. بتدخل Q0 وتاخد 8 ms، ومش بتخلص فبتنزل Q1، والـ 12 ms الباقيين بيكفيهم الـ quantum بتاع 16 ms.",
     "الـ quantum بتاع Q1 هو 16 ms مش 8، يبقى الـ 12 الباقيين بيخلصوا في Q1.",
     "الـ Q0 بتدّي 8 ms بس، وبعدها الـ process بتنزل Q1.",
     "ده يحصل لو الـ burst أكبر من 24 ms، لكن دي بتخلص بعد 20 ms:<span class=\"ltr\">8 + 12 = 20</span>"
    ],
    [
     "الـ throughput معدل في وحدة الزمن، مش عدد processes وخلاص.",
     "الـ 16 ده الوقت الكلي، مش عدد processes في وحدة الزمن.",
     "الـ 4 processes أخدوا 16 وحدة زمن، مش وحدة واحدة.",
     "صح. الـ throughput هو عدد الـ processes اللي بتخلص في وحدة الزمن:<span class=\"ltr\">4/16 = 0.25</span>"
    ],
    [
     "دول الحالتين 1 و 4، ومفيش فيهم اختيار، لازم process جديدة تتختار.",
     "دول سهم الـ admitted وسهم الـ scheduler dispatch، مش من الحالات الأربعة.",
     "صح. الحالتين 2 و 3 فيهم اختيار، والـ scheduling فيهم هو اللي بيخلي الـ scheduler يبقى preemptive.",
     "الـ termination هي الحالة 4، ومفيهاش اختيار."
    ],
    [
     "صح. السهم من running لـ ready مكتوب عليه interrupt.",
     "ده السهم من running لـ waiting.",
     "ده السهم من ready لـ running.",
     "ده السهم من waiting لـ ready."
    ],
    [
     "الـ Response time هو من الـ submission لحد أول response.",
     "صح. الـ Dispatch latency بتشمل الـ save state في PCB0 والـ restore state من PCB1.",
     "الـ Waiting time هو الوقت اللي الـ process بتقضيه في الـ ready queue.",
     "الـ Time quantum هو الحتة من وقت الـ CPU اللي كل process بتاخدها في الـ RR."
    ],
    [
     "الـ Turnaround time من الـ submission لحد الـ completion، مش لحد أول response.",
     "الـ Waiting time بيحسب الوقت في الـ ready queue بس.",
     "الـ Dispatch latency هو وقت الـ dispatcher عشان يبدّل بين process والتانية.",
     "صح. الـ Response time هو من الـ submission لحد أول response، ولازم نعمله minimize."
    ],
    [
     "صح. في الـ FCFS الترتيب 24 و 3 و 3 بيدّي متوسط WT قد 17، أما 3 و 3 و 24 فبيدّي 3 بس.",
     "الـ SRTF بيخلي الأقصر يعمل preempt للطويلة، فالقصيرين مش بيتزنقوا.",
     "الـ RR بيدّي كل process quantum بالدور، فالقصيرين بيخلصوا بدري.",
     "الـ SJF بيشغّل القصيرين الأول، فعمرهم ما بيستنوا ورا واحدة طويلة."
    ],
    [
     "دي مشكلة الـ RR لما الـ quantum يبقى صغير أوي.",
     "الـ convoy effect بتاع الـ FCFS، والـ SJF بيتجنبه.",
     "صح. الـ SJF محتاج طول الـ CPU burst الجاي، فلازم تسأل الـ user أو تقدّره.",
     "الـ race conditions بتيجي من الـ preemption عمومًا، مش هي صعوبة الـ SJF."
    ],
    [
     "الترتيب بالـ arrival time ده الـ FCFS.",
     "صح. كل ما الـ burst الجاي المتوقع يقصر، الـ priority يعلى.",
     "الـ quantum بتاع الـ RR والـ multilevel feedback queue، مش الـ SJF.",
     "ده وصف الـ aging، اللي هو حل الـ starvation."
    ],
    [
     "ده من الحاجات اللي بتعرّفها.",
     "ده من الحاجات اللي بتعرّفها.",
     "ده من الحاجات اللي بتعرّفها.",
     "صح. الـ scheduler ده بيتعرّف بعدد الـ queues، والـ algorithm بتاع كل queue، وطريقة الـ upgrade والـ demote، وطريقة اختيار الـ queue اللي الـ process تدخلها."
    ],
    [
     "ده يحصل لما الـ q يبقى كبير أوي.",
     "صح. الـ q لازم يبقى كبير مقارنة بوقت الـ context switch (اللي بياخد أقل من <bdi dir=\"ltr\">10&nbsp;µs</bdi>).",
     "الـ RR بيخدم كل الـ processes بالدور، فمش بيعمل starvation.",
     "أقل متوسط waiting time بيدّيه الـ SJF، مش الـ quantum الصغير."
    ],
    [
     "الـ processes اللي في الـ waiting مستنية <bdi dir=\"ltr\">I/O</bdi> أو event، مش مستنية الـ CPU.",
     "الـ PCB فيه الـ state المحفوظة للـ process، والـ dispatcher بيستخدمه وقت الـ switch.",
     "الـ processes اللي في الـ new لازم تتعمل لها admitted للـ ready الأول قبل ما تتعمل لها schedule.",
     "صح. الـ CPU scheduler بيختار process من الـ ready queue ويدّيها CPU core."
    ],
    [
     "صح. كل block فيه <bdi dir=\"ltr\">wait&nbsp;for&nbsp;I/O</bdi> هو <bdi dir=\"ltr\">I/O&nbsp;burst</bdi> بين اتنين CPU bursts.",
     "الـ CPU bursts هي الـ blocks اللي فيها حسابات زي الـ load store والـ add store.",
     "الـ dispatch latency في شكل الـ dispatcher، مش في الـ burst cycle.",
     "الـ time quantum بتاع الـ Round Robin."
    ],
    [
     "مفيش اختيار في الحالتين دول، لازم process جديدة تتختار.",
     "صح. في الحالتين 1 و 4 مفيش اختيار، الاختيار موجود في 2 و 3 بس."
    ],
    [
     "الـ FCFS عمره ما بياخد الـ CPU من process شغالة.",
     "صح. الـ FCFS هو non-preemptive، الـ process بتفضل ماسكة الـ CPU لحد ما تخلص أو تروح waiting."
    ],
    [
     "الحد في المحاضرة هو <bdi dir=\"ltr\">(n&nbsp;−&nbsp;1)q</bdi> مش nq.",
     "صح. الحد في المحاضرة هو <bdi dir=\"ltr\">(n&nbsp;−&nbsp;1)q</bdi>، لأن الـ process بتستنى باقي الـ processes بس."
    ],
    [
     "صح. ده بالظبط كلام المحاضرة عن الـ performance بتاع الـ RR.",
     "المحاضرة بتقول إن الـ RR متوسط الـ turnaround فيه أعلى من الـ SJF بس الـ response أحسن."
    ],
    [
     "الاصطلاح عكس كده، أصغر integer هو أعلى priority.",
     "صح. أصغر integer هو أعلى priority (يعني P2 اللي الـ priority بتاعها 1 بتشتغل الأول)."
    ],
    [
     "صح. لما process مستنية تطلع queue أعلى، ده هو الـ aging.",
     "المحاضرة بتقول إن الـ aging ينفع يتعمل بالـ multilevel feedback queue."
    ],
    [
     "التنقل بين الـ queues هو اللي بيميّز الـ multilevel feedback queue.",
     "صح. الـ multilevel feedback queue بس هي اللي بتسمح بالـ upgrade والـ demote."
    ],
    [
     "الـ RR بيدّي كل process quantum بالدور، فمفيش process بتستنى للأبد.",
     "صح. الـ FCFS والـ RR مش بيعملوا starvation، أما الـ SJF والـ priority فممكن، والحل aging."
    ],
    [
     "صح. كل أنظمة التشغيل الحديثة تقريبًا بتستخدم preemptive scheduling.",
     "المحاضرة بتقول إن Windows و macOS و Linux و UNIX كلهم preemptive."
    ],
    [
     "الاصطلاح بتاع الكورس عكس كده، الجديدة بتدخل الـ queue الأول.",
     "صح. الجديدة بتدخل الأول والـ process اللي اتعملها preempt بتقف وراها."
    ],
    [
     "صح. الـ process بتستنى من 0 لحد ما تبدأ ومحدش بيقاطعها، فالـ WT هو وقت البداية (زي 0 و 24 و 27 في الـ FCFS).",
     "لو الوصول عند 0 ومفيش preemption، الانتظار الوحيد بيبقى قبل ما الـ process تبدأ."
    ],
    [
     "صح. الـ CPU utilization والـ throughput بنعملهم maximize، والـ turnaround والـ waiting والـ response بنعملهم minimize.",
     "المحاضرة بتقول الاتجاهات دي بالظبط للـ criteria."
    ]
   ]
  },
  "4": {
   "notes": [
    {
     "h": "خلفية، والـ base والـ limit registers",
     "pts": [
      "البرنامج لازم يتجاب من الـ disk للـ memory ويتحط جوة process عشان يشتغل.",
      "<b>الـ main memory والـ registers</b> هما الـ storage الوحيد اللي الـ CPU يقدر يوصله مباشرةً.",
      "الـ memory unit مابتشوفش غير سلسلة من الـ <b>addresses + read requests</b>، أو <b>address + data</b> ومعاهم <b>write requests</b>.",
      "الوصول للـ register بياخد CPU clock واحدة (أو أقل)، والـ main memory ممكن تاخد cycles كتير.",
      "الـ <b>cache</b> قاعد بين الـ main memory والـ CPU registers.",
      "الـ <b>protection</b> بتاع الـ memory لازم عشان الشغل يبقى صح.",
      "زوج <b>base وlimit registers</b> بيحددوا الـ logical address space بتاع الـ process.",
      "الـ CPU لازم يتشيك على كل memory access طالع من الـ user mode، عشان يتأكد إنه <b>بين الـ base والـ limit</b> بتوع الـ user ده.",
      "شكل (سلايد 3): الـ memory عمود، فيه الـ <b>operating system</b> من <bdi dir=\"ltr\">0</bdi> لحد <bdi dir=\"ltr\">256000</bdi>، وبعدين process لحد <bdi dir=\"ltr\">300040</bdi>، و process لحد <bdi dir=\"ltr\">420940</bdi>، و process لحد <bdi dir=\"ltr\">880000</bdi>، وبعدين memory فاضية لحد <bdi dir=\"ltr\">1024000</bdi>. والـ process اللي في النص:<span class=\"ltr\">base = 300040, limit = 120900</span>يعني الـ process اللي بعدها بتبدأ عند:<span class=\"ltr\">300040 + 120900 = 420940</span>وآخر address legal هو <b><bdi dir=\"ltr\">420939</bdi></b>.",
      "شكل (سلايد 4، الـ hardware address protection): الـ <b>address</b> اللي طالع من الـ CPU بيتقارن الأول مع الـ <b>base</b> بعلامة ≥، وبعدين مع الـ <b>base + limit</b> بعلامة &lt;. لو الإجابة yes في الاتنين بيروح للـ memory، ولو no في أي واحد فيهم بيحصل <b>trap</b> للـ operating system monitor، وده اسمه:<span class=\"ltr\">trap: addressing error</span>",
      "يعني الـ access يبقى legal بس لو:<span class=\"ltr\"><b>base ≤ address &lt; base + limit</b></span>وهنا:<span class=\"ltr\">300040 ≤ address &lt; 420940</span>"
     ],
     "figH": {
      "os-base-map": "سلايد 3: الـ memory ومعاها الـ base والـ limit",
      "os-base-limit": "سلايد 4: الـ hardware address protection بيتشيك على كل address"
     }
    },
    {
     "h": "الـ Address binding؛ الـ logical مقابل الـ physical addresses؛ الـ MMU",
     "pts": [
      "البرامج اللي على الـ disk وجاهزة تتجاب للـ memory عشان تتنفذ بتكوّن <b>input queue</b>.",
      "من غير دعم، البرنامج لازم يتحمّل عند العنوان <b><bdi dir=\"ltr\">0000</bdi></b>.",
      "مش مريح إن أول user process يبقى الـ physical address بتاعها دايمًا <bdi dir=\"ltr\">0000</bdi>.",
      "طب إزاي مايبقاش كده؟ الـ addresses في الكود بعد الـ compile بتعمل <b>bind</b> لـ <b>relocatable addresses</b>، يعني مثلًا:<span class=\"ltr\">\"14 bytes from beginning of this module\"</span>",
      "الـ addresses بتتمثل بأشكال مختلفة في مراحل عمر البرنامج. في الـ source code بتبقى غالبًا <b>symbolic</b> (زي الـ variables).",
      "الـ <b>linker أو الـ loader</b> بيعمل bind للـ relocatable addresses لـ <b>absolute addresses</b>، زي <bdi dir=\"ltr\">74014</bdi>.",
      "كل binding بيعمل mapping من address space لـ address space تانية.",
      "الـ binding بتاع الـ instructions والـ data للـ memory addresses ممكن يحصل في <b>3 مراحل مختلفة</b>.",
      "في الـ <b>compile time</b>: لو مكان الـ memory معروف من الأول، بيطلع <b>absolute code</b>، ولازم تعمل <b>recompile</b> لو مكان البداية اتغير.",
      "في الـ <b>load time</b>: لازم يطلع <b>relocatable code</b> لو مكان الـ memory مش معروف وقت الـ compile.",
      "في الـ <b>execution time</b>: الـ binding بيتأجل لوقت التشغيل لو الـ process ممكن تتنقل وهي شغالة من memory segment لواحدة تانية.",
      "والـ execution-time binding محتاج <b>دعم hardware</b> للـ address maps (زي الـ base والـ limit registers).",
      "شكل (سلايد 7، الـ multistep processing):<span class=\"ltr\">source program → compiler or assembler → object module → linkage editor → load module → loader → in-memory binary memory image</span>والـ linkage editor بياخد كمان الـ other object modules، والـ loader بياخد الـ system library، والـ in-memory image بينضم ليها الـ dynamically loaded system library عن طريق الـ <b>dynamic linking</b>.",
      "الأقواس اللي جنب الشكل: الـ compiler أو الـ assembler هو الـ <b>compile time</b>، ومن الـ linkage editor لحد الـ loader هو الـ <b>load time</b>، والـ in-memory image هي الـ <b>execution time</b> (run time).",
      "فكرة وجود <b>logical address space</b> مربوط بـ <b>physical address space</b> منفصل هي الأساس في الـ memory management الصح.",
      "الـ <b>Logical address</b>: الـ CPU هو اللي بيطلّعه، وبيتسمى كمان <b>virtual address</b>.",
      "الـ <b>Physical address</b>: العنوان اللي الـ memory unit بتشوفه.",
      "الـ logical والـ physical addresses <b>نفس الحاجة</b> في الـ compile-time والـ load-time binding، و<b>بيختلفوا في الـ execution-time</b> binding.",
      "الـ <b>Logical address space</b>: مجموعة كل الـ <b>virtual</b> addresses اللي الـ CPU بيطلّعها وقت تنفيذ البرنامج.",
      "الـ <b>Physical address space</b>: مجموعة كل الـ <b>actual</b> addresses، وكل واحد منهم data element معينة في الـ memory. (السلايد كاتب:<span class=\"ltr\">generated by a program</span>بس البرنامج بيطلّع logical addresses، وعمره ما بيشوف الـ physical addresses، سلايد 8 و9.)",
      "وبمعنى تاني: الـ physical addresses اللي بتقابل الـ logical addresses دي. ‡",
      "الـ <b>MMU</b> (Memory-Management Unit): ده hardware device بيعمل mapping من virtual لـ physical addresses وقت التشغيل.",
      "أبسط طريقة: قيمة الـ <b>relocation register</b> بتتجمع على كل address الـ user process بتطلّعه لحظة ما بيتبعت للـ memory.",
      "الـ <b>base register</b> بقى اسمه هنا <b>relocation register</b>.",
      "برنامج الـ user بيتعامل مع <b>logical</b> addresses بس، و<b>عمره ما بيشوف</b> الـ physical addresses الحقيقية.",
      "الـ execution-time binding بيحصل لما يبقى فيه reference لمكان في الـ memory، فالـ logical address بيتربط بالـ physical address.",
      "شكل (سلايد 10، الـ dynamic relocation باستخدام relocation register):<span class=\"ltr\">CPU → logical 346 → MMU (relocation 14000) → physical <b>14346</b> → memory</span>لأن:<span class=\"ltr\">14000 + 346 = <b>14346</b></span>",
      "الـ bullets في سلايد 10 بتتكلم عن الـ <b>dynamic loading</b> (العنوان كاتب Dynamic relocation، بس آخر bullet بيقول dynamic loading صراحة): الـ routine مابتتحمّلش غير لما تتنادى.",
      "استخدام أحسن لمساحة الـ memory: الـ routine اللي مش مستخدمة عمرها ما بتتحمّل.",
      "كل الـ routines متخزنة على الـ disk بـ relocatable load format.",
      "مفيدة لما يبقى فيه كود كبير محتاجينه عشان يتعامل مع <b>حالات نادرة الحدوث</b>.",
      "ومثال مشهور عليها كود الـ error handling. ‡",
      "مش محتاجة دعم خاص من الـ OS: بتتعمل من خلال تصميم البرنامج، والـ OS ممكن يساعد بإنه يوفر libraries تنفذ الـ dynamic loading."
     ],
     "figH": {
      "os-binding-steps": "سلايد 7: من الـ source program لحد الـ memory image",
      "os-mmu-reloc": "سلايد 10: الـ MMU بيجمع الـ relocation register على كل logical address"
     }
    },
    {
     "h": "الـ Swapping",
     "pts": [
      "الـ process ممكن تتعملها <b>swap</b> مؤقتًا برة الـ memory لـ <b>backing store</b>، وبعدين ترجع تاني للـ memory عشان تكمّل تنفيذ.",
      "فمجموع الـ physical memory space بتاعة الـ processes ممكن يعدّي الـ physical memory الموجودة.",
      "الـ <b>backing store</b> هو disk سريع وكبير كفاية يشيل نسخ من كل الـ memory images بتاعة كل الـ users، ولازم يوفر direct access للـ memory images دي.",
      "الـ <b><bdi dir=\"ltr\">roll out, roll in</bdi></b> نوع من الـ swapping بيستخدم مع الـ priority-based scheduling algorithms: الـ process اللي أولويتها أقل بتتعملها swap out، عشان اللي أعلى تتحمّل وتتنفذ.",
      "الجزء الأكبر من وقت الـ swap هو الـ <b>transfer time</b>، وإجمالي الـ transfer time بيتناسب طرديًا مع كمية الـ memory اللي بتتعملها swap.",
      "السيستم بيحتفظ بـ <b>ready queue</b> للـ processes الجاهزة تشتغل واللي الـ memory images بتاعتها على الـ disk.",
      "شكل (سلايد 12، الـ schematic view): الـ main memory فيها الـ operating system والـ user space، والـ backing store فيه process P1 و process P2. الخطوة <b>1 هي الـ swap out</b>، بتنقل الـ P1 من الـ user space للـ backing store. والخطوة <b>2 هي الـ swap in</b>، بتنقل الـ P2 من الـ backing store للـ user space.",
      "لو الـ process الجاية على الـ CPU مش في الـ memory، لازم نعمل swap out لـ process و swap in للـ process المطلوبة، فالـ context switch time ممكن يبقى عالي جدًا.",
      "مثال سلايد 13: process حجمها <bdi dir=\"ltr\">100 MB</bdi> بتتعملها swap على hard disk سرعته <bdi dir=\"ltr\">50 MB/sec</bdi>:<span class=\"ltr\">swap out = 100 ÷ 50 = 2 s = <b>2000 ms</b></span>",
      "وبعدها swap in لـ process بنفس الحجم، <bdi dir=\"ltr\">2000 ms</bdi> كمان، فإجمالي جزء الـ swapping في الـ context switch:<span class=\"ltr\">2000 + 2000 = <b>4000 ms = 4 s</b></span>"
     ],
     "figH": {
      "os-swapping": "سلايدات 12 و13: الـ swap out والـ swap in ووقت الـ swap"
     }
    },
    {
     "h": "الـ Contiguous allocation ومشكلة الـ dynamic storage-allocation",
     "pts": [
      "الـ main memory لازم تشيل الـ OS والـ user processes مع بعض.",
      "وهي resource محدود، فلازم الـ allocation يبقى efficient. والـ <b>contiguous allocation</b> طريقة من الطرق الأولى.",
      "الـ main memory عادةً بتتقسم لـ <b>two partitions</b>. الـ <b>resident OS</b> غالبًا بيبقى في الـ <b>low memory</b> ومعاه الـ interrupt vector.",
      "والـ <b>user processes</b> بتبقى في الـ <b>high memory</b>.",
      "كل process موجودة في <b>section واحدة contiguous</b> من الـ memory.",
      "الـ <b>relocation registers</b> بتستخدم عشان تحمي الـ user processes من بعض، وتمنع تغيير الـ code والـ data بتوع الـ OS.",
      "الـ <b>base register</b> فيه قيمة أصغر physical address.",
      "الـ <b>limit register</b> فيه الـ range بتاع الـ logical addresses، يعني كل logical address لازم يبقى <b>أقل من الـ limit register</b>.",
      "الـ <b>MMU</b> بيعمل mapping للـ logical address <i>dynamically</i>.",
      "شكل (سلايد 15، الـ hardware support للـ relocation والـ limit registers):<span class=\"ltr\">CPU → logical address → &lt; limit register ?</span>لو yes:<span class=\"ltr\">+ relocation register → physical address → memory</span>لو no:<span class=\"ltr\"><b>trap: addressing error</b></span>",
      "الـ <b>Multiple-partition allocation</b>: الـ degree of multiprogramming محدود بعدد الـ partitions.",
      "بنستخدم <b>variable-partition</b> sizes عشان الكفاءة، يعني كل partition حجمه على قد احتياج الـ process.",
      "الـ <b>Hole</b> هو block من الـ memory المتاحة، والـ holes بأحجام مختلفة متفرقة في الـ memory.",
      "لما process توصل، بتاخد memory من hole كبير كفاية يساعها.",
      "الـ process اللي بتخرج بتفضّي الـ partition بتاعها، و<b>الـ free partitions اللي جنب بعض بتتجمع</b>.",
      "الـ OS بيحتفظ بمعلومات عن: (a) الـ allocated partitions، و(b) الـ free partitions يعني الـ holes.",
      "شكل (سلايد 16): أربع أعمدة memory. الأول فيه الـ OS و process <bdi dir=\"ltr\">5</bdi> و process <bdi dir=\"ltr\">8</bdi> و process <bdi dir=\"ltr\">2</bdi>. بعدها process <bdi dir=\"ltr\">8</bdi> بتخرج وتسيب <b>hole</b>، وبعدها process <bdi dir=\"ltr\">9</bdi> تاخد جزء من الـ hole ويفضل hole أصغر، وبعدها process <bdi dir=\"ltr\">10</bdi> تاخد جزء من اللي فاضل، ويفضل hole أصغر تحتها.",
      "الـ <b>Dynamic storage-allocation problem</b>: إزاي نلبّي request حجمه <i>n</i> من لستة الـ free holes؟",
      "الـ <b>First-fit</b>: ادّي <b>أول</b> hole كبير كفاية.",
      "الـ <b>Best-fit</b>: ادّي <b>أصغر</b> hole كبير كفاية، ولازم تدوّر في اللستة كلها إلا لو مترتبة بالحجم. وده بيطلّع أصغر hole متبقي.",
      "الـ <b>Worst-fit</b>: ادّي <b>أكبر</b> hole، ولازم برضه تدوّر في اللستة كلها. وده بيطلّع أكبر hole متبقي.",
      "الـ First-fit والـ best-fit أحسن من الـ worst-fit في السرعة واستخدام الـ storage.",
      "مثال سلايد 18: خمس partitions بالترتيب:<span class=\"ltr\">100, 500, 200, 300, 600 KB</span>والـ processes بالترتيب:<span class=\"ltr\">212, 417, 112, 426 KB</span>أنهي algorithm بيستخدم الـ memory بأكفأ طريقة؟",
      "الطريقة: امشي على الـ processes <b>بالترتيب</b>. بعد كل placement الـ hole بيصغر، واللي فاضل منه ممكن ياخد processes بعدين.",
      "الـ <b>First-fit</b> (سلايد 19):<span class=\"ltr\">212K → 500K, 417K → 600K</span><span class=\"ltr\">112K → 288K (new partition 288K = 500K − 212K)</span>والـ 426K <b>لازم تستنى</b>.",
      "الـ <b>Best-fit</b>:<span class=\"ltr\">212K → 300K, 417K → 500K, 112K → 200K, 426K → 600K</span>",
      "الـ <b>Worst-fit</b>:<span class=\"ltr\">212K → 600K, 417K → 500K</span><span class=\"ltr\">112K → 388K (new partition 388K = 600K − 212K)</span>والـ 426K <b>لازم تستنى</b>.",
      "في المثال ده، <b>الـ best-fit طلع الأحسن</b>، لأنه الوحيد اللي حط الأربع processes.",
      "سلايد 20 بيعرض نفس الإجابة في table، وفيه √ تحت الـ partition اللي كل process راحتله. والخانات الصفرا (الـ <bdi dir=\"ltr\">500 KB</bdi> في الـ first-fit، والـ <bdi dir=\"ltr\">600 KB</bdi> في الـ worst-fit) هي الـ partitions اللي اتاخدت مرتين."
     ],
     "figH": {
      "os-reloc-limit": "سلايد 15: الـ hardware support للـ relocation والـ limit registers",
      "os-holes": "سلايد 16: الـ holes بتظهر وبتتملى",
      "os-fit-sim": "سلايدات 18 و19: الـ First-fit والـ best-fit والـ worst-fit على partitions المثال",
      "os-fit-grid": "سلايد 20: نفس المثال في table"
     }
    },
    {
     "h": "الـ Fragmentation",
     "pts": [
      "الـ <b>External fragmentation</b>: إجمالي مساحة الـ memory موجود ويكفي الطلب، بس <b>مش contiguous</b>.",
      "وبيحصل مع الـ variable partitions والـ segmentation. ‡",
      "الـ <b>Internal fragmentation</b>: الـ memory المخصصة ممكن تبقى <b>أكبر شوية من المطلوب</b>، والفرق ده memory جوة الـ partition بس <b>مش مستخدمة</b>.",
      "والـ paging لسه فيه internal fragmentation (سلايد 29).",
      "وبشكل عام بيحصل مع الـ fixed-size blocks. ‡",
      "بنقلل الـ external fragmentation بالـ <b>compaction</b>: نعمل <b>defragment</b> لمحتويات الـ memory عشان نجمّع كل الـ free memory في block واحد كبير.",
      "الـ compaction ممكن <b>بس لو الـ relocation dynamic</b>، وبيتعمل وقت الـ execution.",
      "مشكلة الـ <bdi dir=\"ltr\">I/O</bdi> وقت الـ compaction: إما <b>نثبّت (latch) الـ job في الـ memory</b> وهي بتعمل <bdi dir=\"ltr\">I/O</bdi>، أو نعمل <bdi dir=\"ltr\">I/O</bdi> في <b>الـ OS buffers</b> بس.",
      "والـ backing store عنده نفس مشاكل الـ fragmentation."
     ],
     "figH": {
      "os-ext-frag": "الـ External fragmentation والـ compaction"
     }
    },
    {
     "h": "الـ Segmentation",
     "pts": [
      "الـ <b>Segmentation</b> هو memory-management scheme بيدعم <b>نظرة الـ user للـ memory</b>.",
      "البرنامج عبارة عن مجموعة <b>segments</b>.",
      "الـ segment وحدة منطقية، زي:<span class=\"ltr\">main program, procedure, function, method, object, local variables, global variables, common block, stack, symbol table, arrays</span>",
      "شكل (سلايد 23، نظرة الـ user للبرنامج): الـ logical address space فيها blocks منفصلة:<span class=\"ltr\">subroutine, stack, symbol table, Sqrt, main program</span>",
      "شكل (سلايد 24، الـ logical view): الـ segments رقم <bdi dir=\"ltr\">1</bdi> و <bdi dir=\"ltr\">2</bdi> و <bdi dir=\"ltr\">3</bdi> و <bdi dir=\"ltr\">4</bdi> في الـ user space بتتحط في أماكن منفصلة في الـ physical memory، والترتيب من فوق:<span class=\"ltr\">1, 4, 2, 3</span>وفيه مساحة فاضية بين الـ <bdi dir=\"ltr\">4</bdi> والـ <bdi dir=\"ltr\">2</bdi> وتحت الـ <bdi dir=\"ltr\">3</bdi>.",
      "الـ logical address بيتكون من اتنين:<span class=\"ltr\"><b>&lt;segment-number, offset&gt;</b></span>",
      "الـ <b>Segment table</b> بتعمل mapping للـ logical addresses اللي فيها بُعدين لـ physical addresses. (السلايد كاتب:<span class=\"ltr\">maps two-dimensional physical addresses</span>بس العنوان اللي بيتكون من بُعدين هو الـ logical، يعني:<span class=\"ltr\">&lt;segment-number, offset&gt;</span>)",
      "كل entry في الـ table فيها <b>base</b>، وهو أول physical address الـ segment موجود عنده في الـ memory.",
      "وفيها <b>limit</b>، وهو طول الـ segment.",
      "الـ <b>STBR</b> (segment-table base register) بيشاور على مكان الـ segment table في الـ memory.",
      "الـ <b>STLR</b> (segment-table length register) بيقول عدد الـ segments اللي البرنامج مستخدمها، ورقم الـ segment s يبقى legal لو:<span class=\"ltr\"><b>s &lt; STLR</b></span>",
      "الـ <b>Protection</b>: مع كل entry في الـ segment table فيه <b>validation bit</b>:<span class=\"ltr\">validation bit = 0 ⇒ illegal segment</span>",
      "وكل entry فيها كمان صلاحيات <b><bdi dir=\"ltr\">read/write/execute</bdi></b>.",
      "الـ protection bits مرتبطة بالـ segments، و<b>مشاركة الكود بتحصل على مستوى الـ segment</b>.",
      "وبما إن الـ segments أطوالها مختلفة، الـ memory allocation بيبقى <b>dynamic storage-allocation problem</b>.",
      "يعني الـ segmentation فيه external fragmentation. ‡",
      "شكل (سلايد 27، الـ segmentation hardware): الـ CPU بيطلّع <bdi dir=\"ltr\">(s, d)</bdi>. والـ <b>s</b> بيدخل على الـ segment table ويجيب الـ limit والـ base. وبعدين بنسأل:<span class=\"ltr\"><b>d &lt; limit</b> ?</span>لو yes:<span class=\"ltr\"><b>base + d</b> → physical memory</span>لو no:<span class=\"ltr\"><b>trap: addressing error</b></span>",
      "مثال سلايد 28، والـ segment table مكتوبة <bdi dir=\"ltr\">(limit, base)</bdi>:<span class=\"ltr\">seg 0 subroutine (1000, 1400)</span><span class=\"ltr\">seg 1 Sqrt (400, 6300)</span><span class=\"ltr\">seg 2 main program (400, 4300)</span><span class=\"ltr\">seg 3 stack (1100, 3200)</span><span class=\"ltr\">seg 4 symbol table (1000, 4700)</span>",
      "ترتيبهم في الـ physical memory على السلايد:<span class=\"ltr\">seg 0: 1400–2400</span><span class=\"ltr\">seg 3: 3200–4300</span><span class=\"ltr\">seg 2: 4300–4700</span><span class=\"ltr\">seg 4: 4700–5700</span><span class=\"ltr\">seg 1: 6300–6700</span>",
      "الـ byte رقم <bdi dir=\"ltr\">53</bdi> من الـ segment رقم 2:<span class=\"ltr\">4300 + 53 = <b>4353</b></span>",
      "الـ byte رقم <bdi dir=\"ltr\">852</bdi> من الـ segment رقم 3:<span class=\"ltr\">3200 + 852 = <b>4052</b></span>",
      "الـ byte رقم <bdi dir=\"ltr\">1222</bdi> من الـ segment رقم 0:<span class=\"ltr\">1222 ≥ 1000 → <b>trap</b></span>لأن الـ segment ده طوله <bdi dir=\"ltr\">1000 bytes</bdi> بس."
     ],
     "figH": {
      "os-seg-view": "سلايدات 23 و24: نظرة الـ user والـ logical view للـ segmentation",
      "os-seg-hw": "سلايد 27: الـ segmentation hardware خطوة بخطوة",
      "os-segment-xlate": "سلايد 28 والسؤال 6: الترجمة من <bdi dir=\"ltr\">(segment, offset)</bdi> لـ physical address"
     }
    },
    {
     "h": "الـ Paging والـ address translation",
     "pts": [
      "الـ physical address space بتاع الـ process ممكن يبقى <b>noncontiguous</b>، فالـ process بتاخد physical memory في أي وقت تكون متاحة فيه.",
      "الـ Paging <b>بيتجنب الـ external fragmentation</b>.",
      "وبيتجنب مشكلة الحتت اللي أحجامها مختلفة في الـ memory.",
      "بنقسم الـ physical memory لـ blocks ثابتة الحجم اسمها <b>frames</b>.",
      "وحجم الـ frame هو power of 2، ما بين <bdi dir=\"ltr\">512 bytes</bdi> و <bdi dir=\"ltr\">16 Mbytes</bdi>.",
      "وبنقسم الـ logical memory لـ blocks بنفس الحجم اسمها <b>pages</b>.",
      "بنتابع كل الـ free frames.",
      "عشان نشغّل برنامج حجمه <b>N</b> pages، لازم نلاقي <b>N</b> free frames ونحمّل البرنامج.",
      "وبنعمل <b>page table</b> تترجم من logical لـ physical addresses.",
      "والـ backing store كمان بيتقسم لـ pages.",
      "الـ Paging <b>لسه فيه internal fragmentation</b>.",
      "الـ address اللي الـ CPU بيطلّعه بيتقسم لـ: <b>page number p</b>، وده بيستخدم كـ index في الـ page table، واللي فيها الـ base address بتاع كل page في الـ physical memory.",
      "و <b>page offset d</b>، وده بيتجمع مع الـ base address عشان يحدد الـ physical memory address اللي بيتبعت للـ memory unit.",
      "شكل (سلايد 30): لو الـ logical address space حجمها 2<sup>m</sup> والـ page size حجمها 2<sup>n</sup>، يبقى:<span class=\"ltr\"><b>p = high m − n bits, d = low n bits</b></span>",
      "شكل (سلايد 31، الـ paging hardware): الـ CPU بيطلّع <bdi dir=\"ltr\">(p, d)</bdi>. والـ <b>p</b> بيدخل على الـ page table ويجيب الـ frame <b>f</b>. والـ physical address بيبقى <bdi dir=\"ltr\">(f, d)</bdi>، والـ d زي ما هو. والـ frame f بتغطي العناوين:<span class=\"ltr\">f0000…0000 → f1111…1111</span>",
      "شكل (سلايد 32، الـ paging model): الـ page table فيها:<span class=\"ltr\">0 → 1, 1 → 4, 2 → 3, 3 → 7</span>يعني الـ page رقم <bdi dir=\"ltr\">0</bdi> في الـ frame رقم <bdi dir=\"ltr\">1</bdi>، والـ page رقم <bdi dir=\"ltr\">1</bdi> في الـ frame رقم <bdi dir=\"ltr\">4</bdi>، والـ page رقم <bdi dir=\"ltr\">2</bdi> في الـ frame رقم <bdi dir=\"ltr\">3</bdi>، والـ page رقم <bdi dir=\"ltr\">3</bdi> في الـ frame رقم <bdi dir=\"ltr\">7</bdi>. والـ frames <span class=\"ltr\">0, 2, 5, 6</span>فاضية.",
      "<b>حساب الـ internal fragmentation</b> (سلايد 33): الـ page size هو <bdi dir=\"ltr\">2,048 bytes</bdi> والـ process size هو <bdi dir=\"ltr\">72,766 bytes</bdi>، فالـ process بتبقى:<span class=\"ltr\">35 × 2,048 = 71,680</span><span class=\"ltr\">72,766 − 71,680 = 1,086</span><span class=\"ltr\">35 pages + 1,086 bytes</span>يعني محتاجة <bdi dir=\"ltr\">36 frames</bdi>.",
      "والـ internal fragmentation:<span class=\"ltr\">2,048 − 1,086 = <b>962 bytes</b></span>",
      "أسوأ حالة للـ fragmentation هي:<span class=\"ltr\">1 frame − 1 byte</span>",
      "وفي المتوسط الـ fragmentation بيبقى نص frame size.",
      "يبقى نخلّي الـ frame size صغير؟ بس كل page table entry بياخد memory عشان نتابعه.",
      "الـ pages الأصغر معناها fragmentation أقل، بس entries أكتر في الـ page table. ‡",
      "وأحجام الـ pages بتكبر مع الوقت.",
      "والـ Solaris بيدعم حجمين للـ page:<span class=\"ltr\">8 KB, 4 MB</span>",
      "نظرة الـ process والـ physical memory بقوا مختلفين جدًا.",
      "وبالتنفيذ ده، الـ process تقدر توصل بس للـ memory بتاعتها."
     ],
     "figH": {
      "os-paging-hw": "سلايدات 30 و31: الـ paging hardware خطوة بخطوة",
      "os-paging-model": "سلايد 32: الـ pages والـ page table والـ frames",
      "os-page-frag": "سلايد 33: الـ internal fragmentation في آخر frame"
     }
    },
    {
     "h": "الـ Paging مقابل الـ segmentation"
    }
   ],
   "cards": [
    "الـ Main memory والـ registers.",
    "بيحددوا الـ logical address space بتاع الـ process؛ وكل access لازم يحقق <bdi dir=\"ltr\">base ≤ address &lt; base + limit</bdi>.",
    "الـ compile time والـ load time والـ execution time.",
    "الـ Logical: الـ CPU بيطلّعه (virtual).<br>الـ Physical: اللي الـ memory unit بتشوفه.",
    "في الـ execution-time binding.",
    "ده hardware بيعمل mapping من virtual لـ physical addresses وقت التشغيل (زي إنه يجمع الـ relocation register).",
    "الـ routine مابتتحمّلش غير لما تتنادى؛ مش محتاج دعم خاص من الـ OS.",
    "نقل الـ process مؤقتًا للـ backing store وترجيعها عشان تكمّل التنفيذ.",
    "اعمل swap out لـ process الـ priority بتاعها أوطى عشان تشغّل واحدة أعلى.",
    "أول hole كبير كفاية / أصغر hole كبير كفاية / أكبر hole.",
    "إجمالي الـ free memory كفاية، بس مش contiguous.",
    "الـ block المخصص أكبر شوية من المطلوب؛ الجزء اللي مش مستخدم جوة الـ partition.",
    "بتحرّك محتويات الـ memory عشان الـ free memory تبقى block واحد كبير؛ محتاجة dynamic relocation.",
    "الـ Base (عنوان البداية) والـ limit (الطول).",
    "الـ Segment-table base register (مكان الـ table)، والـ length register (عدد الـ segments، والـ s لازم يبقى <bdi dir=\"ltr\">s&nbsp;&lt;&nbsp;STLR</bdi>).",
    "الـ frame هو block ثابت من الـ physical memory، والـ page هي block بنفس الحجم من الـ logical memory.",
    "مفيش external fragmentation، بس فيه internal fragmentation في آخر page.",
    "الـ Page number p (الـ <bdi dir=\"ltr\">m&nbsp;−&nbsp;n&nbsp;bits</bdi> العالية) والـ offset d (الـ n bits الواطية).",
    "الـ programs اللي على الـ disk وجاهزة تتجاب للـ memory عشان تتنفذ.",
    "الـ Logical: مجموعة كل الـ virtual addresses اللي الـ CPU بيطلّعها وقت تنفيذ البرنامج.<br>الـ Physical: مجموعة كل الـ actual addresses، وكل واحد منهم data element معينة في الـ memory.",
    "الـ backing store هو disk سريع وكبير كفاية يشيل نسخ من كل الـ memory images بتاعة كل الـ users، وفيه direct access ليها.",
    "الـ hole هو block من الـ memory المتاحة، والـ holes بأحجام مختلفة متفرقة في الـ memory.",
    "بيتابع (a) الـ allocated partitions، و(b) الـ free partitions يعني الـ holes.",
    "لما الـ validation bit يبقى <bdi dir=\"ltr\">0</bdi> يبقى الـ segment illegal.",
    "على مستوى الـ segment، لأن الـ protection bits مرتبطة بالـ segments.",
    "بتترجم من logical لـ physical addresses، والـ page number p هو الـ index بتاعها، وفيها الـ base address (الـ frame) بتاع كل page.",
    "الحجم power of 2، ما بين <bdi dir=\"ltr\">512 bytes</bdi> و <bdi dir=\"ltr\">16 Mbytes</bdi>.",
    "أسوأ حالة:<span class=\"ltr\">1 frame − 1 byte</span>وفي المتوسط نص frame size.",
    "حجمين للـ page:<span class=\"ltr\">8 KB, 4 MB</span>"
   ],
   "qa": [
    "زوج registers بيحدد الـ logical address space بتاع الـ process. الـ base فيه أصغر physical address legal، والـ limit فيه حجم الـ range. الـ CPU hardware بيتشيك على كل memory access في الـ user-mode: لو <bdi dir=\"ltr\">base ≤ address &lt; base + limit</bdi> بيكمّل؛ غير كده بيعمل trap للـ OS بـ addressing error. الـ OS بس هو اللي يقدر يحمّلهم، باستخدام privileged instructions. ‡",
    "الـ logical (virtual) address الـ CPU بيطلّعه وقت تنفيذ البرنامج. الـ physical address هو اللي الـ memory unit بتشوفه فعلًا. هما نفس الحاجة مع الـ compile-time والـ load-time binding بس بيختلفوا مع الـ execution-time binding، لما الـ MMU بيعمل mapping من logical لـ physical وقت التشغيل (زي إنه يجمع الـ relocation register). البرنامج عمره ما بيشوف غير logical addresses.",
    "الـ First-fit:<span class=\"ltr\">212 → 500, 417 → 600, 112 → 288</span>(وفاضل 288 بعد الأولى)، والـ 426 لازم يستنى.<br>الـ Best-fit:<span class=\"ltr\">212 → 300, 417 → 500, 112 → 200, 426 → 600</span>الـ Worst-fit:<span class=\"ltr\">212 → 600, 417 → 500, 112 → 388</span>(وفاضل 388 بعد الأولى)، والـ 426 لازم يستنى.<br>الـ Best-fit هو اللي بيستخدم الـ memory بأكفأ طريقة هنا لأنه الوحيد اللي حط الأربعة.",
    "الـ External: فيه free memory إجمالي كفاية للطلب، بس مش contiguous. والـ compaction بيقلله. بيحصل مع الـ variable partitions والـ segmentation. ‡ الـ Internal: الـ process بتاخد block أكبر شوية من اللي طلبته، والمساحة اللي مش مستخدمة جوة الـ partition بتضيع. بيحصل مع الـ fixed-size blocks زي الـ paging، زي <bdi dir=\"ltr\">962 bytes</bdi> في آخر page حجمها <bdi dir=\"ltr\">2 KB</bdi>.",
    "الـ physical memory بتتقسم لـ frames ثابتة الحجم والـ logical memory لـ pages بنفس الحجم. الـ process اللي فيها N pages بتتحمّل في أي N free frames، ومش لازم يبقوا contiguous. الـ page table بتعمل mapping لكل page number على الـ frame بتاعه. الـ address بتاع الـ CPU بيتقسم لـ page number p (الـ index في الـ page table) وoffset d. الـ Paging بيتجنب الـ external fragmentation بس لسه فيه internal fragmentation. والـ physical address بيساوي <bdi dir=\"ltr\">frame × page size + d</bdi>. ‡",
    "الـ Paging بيستخدم pages ثابتة الحجم مش باينة للـ user. الـ address بتاعه <bdi dir=\"ltr\">(p,&nbsp;d)</bdi> مع page table فيها frames، وفيه internal fragmentation بس مفيش external. الـ Segmentation بيستخدم segments منطقية أحجامها متغيرة بتطابق نظرة الـ user (زي الـ main والـ stack والـ functions…). الـ address بتاعه <bdi dir=\"ltr\">(s,&nbsp;d)</bdi> مع segment table فيها base وlimit، وفيه external fragmentation بس مفيش internal. الـ Segments بتتعملها allocation بـ <bdi dir=\"ltr\">first/best/worst&nbsp;fit</bdi>، والـ protection والمشاركة بييجوا طبيعي لكل segment. ‡",
    "الـ MMU ده hardware device بيعمل mapping من virtual (logical) لـ physical addresses وقت التشغيل. في أبسط طريقة، قيمة الـ relocation register (ده الاسم الجديد للـ base register) بتتجمع على كل address الـ user process بتطلّعه لحظة ما بيتبعت للـ memory، مثلًا:<span class=\"ltr\">14000 + 346 = 14346</span>وبرنامج الـ user بيتعامل مع logical addresses بس، وعمره ما بيشوف الـ physical addresses الحقيقية.",
    "نتأكد الأول إن الـ offset أقل من الـ length، وبعدين نجمع الـ base.<br>(a):<span class=\"ltr\">430 &lt; 600 → 219 + 430 = <b>649</b></span>(b):<span class=\"ltr\">10 &lt; 14 → 2300 + 10 = <b>2310</b></span>(c):<span class=\"ltr\">500 ≥ 100 → <b>trap (addressing error)</b></span>(d):<span class=\"ltr\">400 &lt; 580 → 1327 + 400 = <b>1727</b></span>(e):<span class=\"ltr\">112 ≥ 96 → <b>trap (addressing error)</b></span>"
   ],
   "quiz": [
    [
     "الـ partition اللي <bdi dir=\"ltr\">100 KB</bdi> أصغر من <bdi dir=\"ltr\">112 KB</bdi>، فالـ first-fit بيعدّيها وياخد أول hole بعدها يكفي: الـ <bdi dir=\"ltr\">288 KB</bdi> اللي فاضلين في الـ partition اللي <bdi dir=\"ltr\">500 KB</bdi> <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "صح. بعد ما الـ 212 يروح الـ 500، أول hole ≥ 112 هو الـ <bdi dir=\"ltr\">288 K</bdi> المتبقي.",
     "الـ partition اللي <bdi dir=\"ltr\">200 KB</bdi> دي اختيار الـ best-fit (أصغر hole ≥ <bdi dir=\"ltr\">112 KB</bdi>)؛ الـ first-fit بيقف قبلها، عند الـ hole اللي <bdi dir=\"ltr\">288 KB</bdi> الفاضل في الـ <bdi dir=\"ltr\">500 KB</bdi> <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ hole اللي <bdi dir=\"ltr\">388 KB</bdi> (<bdi dir=\"ltr\">600 − 212</bdi>) ده اختيار الـ worst-fit، عشان الـ worst-fit حط الـ <bdi dir=\"ltr\">212 KB</bdi> في الـ <bdi dir=\"ltr\">600 KB</bdi>؛ الـ first-fit حط 212 في الـ 500 و417 في الـ 600 <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "الـ first-fit بيحط:<span class=\"ltr\">212 → 500, 417 → 600, 112 → 288</span>وبعدين مفيش hole ≥ <bdi dir=\"ltr\">426 KB</bdi>، فالـ <bdi dir=\"ltr\">426 KB</bdi> لازم تستنى (Topic 4، مثال الـ Dynamic Storage-Allocation).",
     "صح. هو الوحيد اللي بيحط الأربع processes.",
     "الـ worst-fit بيحط:<span class=\"ltr\">212 → 600, 417 → 500, 112 → 388</span>وبعدين مفيش hole ≥ <bdi dir=\"ltr\">426 KB</bdi>، فالـ <bdi dir=\"ltr\">426 KB</bdi> لازم تستنى <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "مش متساويين: الـ first-fit والـ worst-fit الاتنين بيسيبوا الـ process اللي <bdi dir=\"ltr\">426 KB</bdi> مستنية، أما الـ best-fit بيحط الأربعة، فالسلايد بيقول إن الـ best-fit هو الأحسن هنا <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "الـ Internal هو مساحة ضايعة جوة block متخصص.",
     "صح. المحاضرة بتعرّف الـ external fragmentation: مجموع الـ memory الفاضية يكفي الـ request، بس مش contiguous. والـ compaction ممكن يقللها <bdi dir=\"ltr\">(Topic 4, Fragmentation)</bdi>.",
     "الـ thrashing مشكلة تبع الـ virtual memory (process مشغولة إنها تعمل swap للـ pages رايح جاي، Topic 5)، مش memory فاضية متقسمة holes مش contiguous.",
     "الـ page fault ده reference لـ page مش موجودة في الـ memory <bdi dir=\"ltr\">(Topic 5)</bdi>؛ مالوش علاقة بإن المساحة الفاضية متفرقة في holes مش contiguous."
    ],
    [
     "الـ <bdi dir=\"ltr\">1,086 B</bdi> دي المستخدم فعلًا من آخر page:<span class=\"ltr\">72,766 − 35 × 2,048</span>والجزء الضايع هو:<span class=\"ltr\">2,048 − 1,086 = 962 B</span>وده من Topic 4.",
     "صح، لأن <bdi dir=\"ltr\">72,766 = 35 × 2,048 + 1,086</bdi>، فآخر frame بيضيّع <bdi dir=\"ltr\">2,048 − 1,086 = 962 B</bdi>.",
     "الـ <bdi dir=\"ltr\">2,047 B</bdi> (frame واحد − <bdi dir=\"ltr\">1 byte</bdi>) دي أسوأ internal fragmentation، وبتحصل بس لما آخر page يبقى فيها <bdi dir=\"ltr\">1 byte</bdi>؛ هنا فيها <bdi dir=\"ltr\">1,086 B</bdi> <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ <bdi dir=\"ltr\">0 B</bdi> محتاجة حجم الـ process يبقى مضاعف مظبوط لـ 2,048؛ الـ 72,766 بيفضل منها باقي <bdi dir=\"ltr\">1,086 B</bdi>، فـ <bdi dir=\"ltr\">962 B</bdi> من آخر frame بيضيعوا <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "الـ 590 <bdi dir=\"ltr\">(= 90 + 500)</bdi> بتجمع الـ offset من غير ما تتشيك على الـ limit الأول؛ وبما إن 500 ≥ الـ length 100، الـ hardware بيعمل trap بدل ما يطلّع address <bdi dir=\"ltr\">(Topic 4, Segmentation)</bdi>.",
     "الـ 500 دي الـ offset نفسه من غير ما نضيف الـ base؛ وفي كل الأحوال الـ offset 500 أكبر من الـ segment length 100، فالـ access بيعمل trap <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "صح. الـ offset أكبر من طول الـ segment.",
     "الـ 190 <bdi dir=\"ltr\">(= base 90 + length 100)</bdi> يعني آخر الـ segment، مش ترجمة الـ offset 500؛ وبما إن 500 ≥ 100 الـ access بيعمل trap <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "صح. الأول نتشيك الـ offset على الـ limit: <bdi dir=\"ltr\">400&nbsp;&lt;&nbsp;580</bdi>، يبقى legal؛ والـ physical address هو:<span class=\"ltr\">base + offset = 1327 + 400 = 1727</span>وده من الـ Segmentation Example في Topic 4.",
     "الـ 1907 دي بتجمع الـ segment length (آخر الـ segment) بدل الـ offset 400:<span class=\"ltr\">1907 = 1327 + 580</span>والصح:<span class=\"ltr\">1327 + 400 = 1727</span>وده من Topic 4.",
     "مفيش trap لأن الـ offset 400 أقل من الـ length 580؛ الـ trap بيحصل بس لما offset ≥ limit <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ 980 دي بتجمع الـ offset على الـ length بدل الـ base:<span class=\"ltr\">980 = 580 + 400</span>والـ physical address هو:<span class=\"ltr\">base + offset = 1327 + 400 = 1727</span>وده من Topic 4."
    ],
    [
     "مع الـ compile-time binding بيتعمل absolute code، فالـ logical والـ physical addresses بيبقوا زي بعض <bdi dir=\"ltr\">(Topic 4, Address Binding)</bdi>.",
     "مع الـ load-time binding الـ relocatable code بيتثبت وقت الـ load، فالـ logical والـ physical برضه بيبقوا زي بعض؛ بيختلفوا بس في الـ execution-time binding <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "صح. الـ logical والـ physical addresses بيبقوا زي بعض في الـ compile-time والـ load-time binding، بس بيختلفوا في الـ execution-time binding، اللي فيه الـ MMU بيعمل الـ mapping وقت الـ run time <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ link time مش واحدة من التلات مراحل binding في المحاضرة (الـ compile والـ load والـ execution)؛ الـ addresses بتختلف بس مع الـ execution-time binding <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "الـ DMA controller بينقل blocks من الـ <bdi dir=\"ltr\">I/O&nbsp;data</bdi> على طول بين الـ device والـ memory <bdi dir=\"ltr\">(Topic 1, Topic 8)</bdi>؛ مبيترجمش addresses.",
     "صح. الـ Memory-Management Unit ده الـ hardware اللي بيعمل map للـ logical (virtual) addresses لـ physical وقت الـ run time، مثلًا بإنه يضيف الـ relocation register <bdi dir=\"ltr\">(Topic 4, MMU)</bdi>.",
     "الـ dispatcher ده الـ module اللي بيدي كنترول الـ CPU للـ process اللي اختارها الـ short-term scheduler <bdi dir=\"ltr\">(Topic 3)</bdi>؛ مبيعملش map للـ addresses.",
     "الـ interrupt vector ده جدول عناوين الـ interrupt service routines <bdi dir=\"ltr\">(Topic 1)</bdi>؛ مبيترجمش الـ virtual addresses لـ physical."
    ],
    [
     "ده بالمقلوب: الـ frames الثابتة الحجم معناها إن أي free frame بتنفع، فالـ paging بيتجنب الـ external fragmentation، بس آخر page ممكن تبقى فاضية جزئيًا (internal) <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "صح. الـ pages بتاعة الـ process ممكن تتحط في أي free frames، فالـ paging بيتجنب الـ external fragmentation، بس آخر frame نادرًا ما بيتملي، فلسه في internal fragmentation <bdi dir=\"ltr\">(Topic 4, Paging)</bdi>.",
     "الـ page faults تبع الـ demand paging <bdi dir=\"ltr\">(Topic 5)</bdi>، والـ paging مبيتجنبهاش؛ نقطة المحاضرة إنه بيتجنب الـ external، مش الـ internal fragmentation.",
     "الـ paging مبيتجنبش الـ swapping (الـ pages لسه ممكن تتعمل swap)؛ والـ compaction ده علاج الـ external fragmentation، اللي الـ paging بيلغي الحاجة ليه أصلًا <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "الـ <bdi dir=\"ltr\">2 s</bdi> دي الـ swap-out بس:<span class=\"ltr\">100 MB ÷ 50 MB/s = 2000 ms</span>والسؤال بيحسب كمان الـ swap-in لـ process بنفس الحجم <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "صح. الـ swap out بياخد <bdi dir=\"ltr\">100 MB ÷ 50 MB/s = 2000 ms</bdi>، وزائد swap in بنفس الحجم بياخد <bdi dir=\"ltr\">2000 ms</bdi>، يبقى المجموع <bdi dir=\"ltr\">4000 ms = 4 s</bdi> <bdi dir=\"ltr\">(Topic 4, Context Switch Time including Swapping)</bdi>.",
     "الـ <bdi dir=\"ltr\">0.5 s</bdi> جاية من القسمة بالمقلوب <bdi dir=\"ltr\">(50&nbsp;÷&nbsp;100)</bdi>؛ والوقت:<span class=\"ltr\">size ÷ rate = 100 ÷ 50 = 2 s</span>لكل اتجاه، يعني <bdi dir=\"ltr\">4 s</bdi> في المجموع <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ <bdi dir=\"ltr\">50 s</bdi> مش طالعة من أي خطوة: كل transfer بياخد:<span class=\"ltr\">100 MB ÷ 50 MB/s = 2 s</span>فالـ out + in بيبقوا <bdi dir=\"ltr\">4 s</bdi>، وده من Topic 4."
    ],
    [
     "الـ low n bits دول الـ page offset d، اللي بيحدد الـ byte جوه الـ page اللي حجمها 2<sup>n</sup> <bdi dir=\"ltr\">(Topic 4, Address Translation Scheme)</bdi>.",
     "صح. مع address space حجمه 2<sup>m</sup> وpages حجمها 2<sup>n</sup> byte، الـ low n bits هم الـ offset d والـ high m − n bits هم الـ page number p <bdi dir=\"ltr\">(Topic 4, Address Translation Scheme)</bdi>.",
     "الـ m bits كلهم دول الـ logical address كله؛ وبيتقسم لـ page number (الـ high m − n bits) وoffset (الـ low n bits) <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ n − m بالسالب لأن الـ page أصغر من الـ address space <bdi dir=\"ltr\">(n &lt; m)</bdi>؛ الـ page number بياخد الـ high m − n bits <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "الـ first-fit بياخد أول hole يكفي أيًا كان حجمه، فاللي بيفضل منه مش الأكبر؛ الـ worst-fit هو اللي بيختار أكبر hole عن قصد <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ best-fit بياخد أصغر hole يكفي، فبيطلّع أصغر leftover hole، عكس المطلوب <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "صح. الـ worst-fit بيحجز أكبر hole (بيدوّر في الليستة كلها)، وده بيطلّع أكبر leftover hole <bdi dir=\"ltr\">(Topic 4, Dynamic Storage-Allocation)</bdi>.",
     "الـ next-fit (first-fit بيبدأ من المكان اللي آخر search وقف عنده) مش في المحاضرة؛ ومن التلات strategies اللي اتشرحوا، الـ worst-fit هو اللي بيسيب أكبر hole <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "صح. المحاضرة بتقول إن الـ main memory والـ registers هما الـ storage الوحيد اللي الـ CPU يقدر يوصله مباشرةً <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ backing store ده disk بيستخدم في الـ swapping، والبرنامج لازم يتجاب من الـ disk للـ memory عشان يشتغل <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "البرامج لازم تتجاب من الـ disk للـ memory عشان تشتغل، لأن الـ CPU مايقدرش يوصل للـ disk مباشرةً <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ input queue هي البرامج اللي على الـ disk ومستنية تتجاب للـ memory، مش storage الـ CPU بيقرا منه <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "صح. سلايد 10: الـ routine مابتتحمّلش غير لما تتنادى، وده بيدّي استخدام أحسن لمساحة الـ memory، وآخر bullet بيسميها dynamic loading <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ swapping بينقل process كاملة لـ backing store وبيرجعها، مش بيأجل تحميل routine لحد أول مرة تتنادى فيها <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ compaction بيحرك محتويات الـ memory عشان يجمع الـ free memory، ومالوش دعوة بتأجيل تحميل الـ routines <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ <bdi dir=\"ltr\">roll out, roll in</bdi> نوع من الـ swapping مع الـ priority، بيعمل swap out للـ process الأقل أولوية <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "الـ absolute code بيطلع لما مكان الـ memory يبقى معروف من الأول (compile-time binding)، وده عكس الحالة دي <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "صح. في الـ load time لازم يطلع relocatable code لو مكان الـ memory مش معروف وقت الـ compile <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ symbolic addresses هي أسامي الـ variables في الـ source code، والكود بعد الـ compile بيعمل bind لـ relocatable addresses <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "كلمة virtual اسم تاني للـ logical address اللي الـ CPU بيطلّعه، مش نوع كود بيطلع من الـ compiler <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "صح. سلايد 14: الـ base register فيه قيمة أصغر physical address <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ range بتاع الـ logical addresses في الـ limit register، وكل logical address لازم يبقى أقل منه <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "السلايد بيقول أصغر physical address، وآخر الـ range بييجي من <bdi dir=\"ltr\">base + limit</bdi> <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "عدد الـ segments في الـ STLR، وده تبع الـ segmentation <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "ده الشيك بتاع سلايد 4 بالـ <bdi dir=\"ltr\">base + limit</bdi>، إنما مع الـ relocation register الـ logical address بيتقارن بالـ limit بس <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "صح. لو yes بيتجمع عليه الـ relocation register ويطلع physical address ويروح للـ memory (سلايد 15).",
     "الـ trap هو فرع الـ no، لما الـ logical address مايبقاش أقل من الـ limit <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ logical address عمره ما بيتبعت زي ما هو، لازم الـ relocation يتجمع عليه الأول <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "صح. <bdi dir=\"ltr\">852 &lt; 1100</bdi>، فالـ physical address هو:<span class=\"ltr\">3200 + 852 = 4052</span><bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ <bdi dir=\"ltr\">4300</bdi> هو <bdi dir=\"ltr\">3200 + 1100</bdi>، يعني نهاية الـ segment رقم <bdi dir=\"ltr\">3</bdi>، والـ byte رقم <bdi dir=\"ltr\">852</bdi> جوّاها <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ <bdi dir=\"ltr\">1952</bdi> ده <bdi dir=\"ltr\">852 + 1100</bdi>، جمع الـ offset على الـ limit، والصح هو base + offset <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "مفيش trap، لأن <bdi dir=\"ltr\">852 &lt; 1100</bdi> <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "صح. سلايد 25: الـ s يبقى legal لو <bdi dir=\"ltr\">s &lt; STLR</bdi> <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ STLR هو عدد الـ segments، فآخر رقم legal هو <bdi dir=\"ltr\">STLR − 1</bdi> <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ limit بيتقارن بالـ offset d، مش برقم الـ segment <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ STBR فيه مكان الـ segment table في الـ memory، ومش بيتقارن بالـ s <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "صح. سلايد 30: الـ page number p بيستخدم كـ index في الـ page table <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ offset d بيتجمع مع الـ base address، ومش بيستخدم كـ index <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ f هو اللي الـ table بترجّعه، مش اللي بيدخل عليها <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ STLR تبع الـ segmentation، مش الـ paging <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "ضياع frame كاملة معناه إن آخر page فاضية خالص فمش محتاجينها، وأسوأ حالة هي frame إلا byte واحد <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "صح. أسوأ حالة:<span class=\"ltr\">1 frame − 1 byte = 2,048 − 1 = 2,047</span><bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ <bdi dir=\"ltr\">1,024</bdi> هي نص frame، وده متوسط الـ fragmentation <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "الـ <bdi dir=\"ltr\">962</bdi> هي نتيجة مثال السلايد للـ process اللي حجمها <bdi dir=\"ltr\">72,766</bdi>، مش أسوأ حالة <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ],
    [
     "صح. سلايد 16: الـ process اللي بتخرج بتفضّي الـ partition بتاعها، والـ free partitions اللي جنب بعض بتتجمع <bdi dir=\"ltr\">(Topic 4)</bdi>.",
     "السلايد بيقول كده بالظبط: الـ free partitions اللي جنب بعض بتتجمع لما process تخرج <bdi dir=\"ltr\">(Topic 4)</bdi>."
    ]
   ],
   "extra": [
    [
     "ده legal: الشرط هو <bdi dir=\"ltr\">base ≤ address</bdi>، والـ 2000 هي الـ base نفسها.",
     "ده legal: <bdi dir=\"ltr\">2000 ≤ 2250 &lt; 2000 + 500 = 2500</bdi>، فبيعدّي من الـ check بتاع الـ base والـ limit الاتنين ومبيعملش trap <bdi dir=\"ltr\">(Topic 4, base and limit registers)</bdi>.",
     "ده legal، لأنه آخر address قبل:<span class=\"ltr\">base + limit = 2500</span>",
     "صح. الـ addresses الـ legal بتحقق <bdi dir=\"ltr\">base ≤ address &lt; base + limit = 2500</bdi>، فـ 2500 برة الـ range وبيعمل trap."
    ],
    [
     "الـ logical address بتاع الـ user عمره ما بيتبعت للـ memory زي ما هو؛ قيمة الـ relocation بتتجمع عليه.",
     "صح، لأن <bdi dir=\"ltr\">250 &lt; 300</bdi> (الـ limit)، فالـ physical address هو <bdi dir=\"ltr\">250 + 5000 = 5250</bdi>.",
     "الـ limit بيتقارن بالـ logical address <bdi dir=\"ltr\">(250&nbsp;&lt;&nbsp;300)</bdi>، مش بالـ physical address.",
     "ده بيجمع الـ limit، مش الـ offset؛ والصح <bdi dir=\"ltr\">physical = logical + relocation</bdi>."
    ],
    [
     "صح:<span class=\"ltr\">p = 1100 DIV 512 = 2, d = 1100 MOD 512 = 76</span><span class=\"ltr\">frame(2) = 7 → 7 × 512 + 76 = 3660</span>",
     "ده أول frame 7. لسه لازم تجمع الـ offset 76.",
     "ده بيستخدم frame 5 (الـ frame بتاع page 0). رقم الـ page هو 2، مش 0.",
     "مع الـ paging الـ logical address بيتترجم؛ بيساوي الـ physical address بس لو page 2 كانت في frame 2."
    ],
    [
     "بالعكس: الـ offset محتاج <bdi dir=\"ltr\">n&nbsp;=&nbsp;9&nbsp;bits</bdi> عشان يوصل لـ <bdi dir=\"ltr\">512&nbsp;=&nbsp;2⁹&nbsp;bytes</bdi> جوة الـ page.",
     "صح. لما <bdi dir=\"ltr\">m = 13, n = 9</bdi>، الـ page number هو الـ <bdi dir=\"ltr\">m&nbsp;−&nbsp;n&nbsp;=&nbsp;4&nbsp;bits</bdi> العالية (<bdi dir=\"ltr\">16 page</bdi>) والـ offset هو الـ <bdi dir=\"ltr\">9 bits</bdi> الواطية.",
     "الـ fields الاتنين مع بعض لازم يساووا الـ address اللي <bdi dir=\"ltr\">13-bit</bdi>، فالـ page number بس <bdi dir=\"ltr\">13 − 9</bdi> bits.",
     "الـ offset بيغطي page واحدة بس (2⁹ bytes)، مش الـ address space كله."
    ],
    [
     "الـ <bdi dir=\"ltr\">4 frames</bdi> بيشيلوا <bdi dir=\"ltr\">4,096 bytes</bdi> بس؛ الـ <bdi dir=\"ltr\">904 bytes</bdi> الباقيين محتاجين frame خامس. وكمان 904 ده الجزء المستخدم من آخر page، مش الضايع.",
     "الـ <bdi dir=\"ltr\">5 frames</bdi> صح، بس <bdi dir=\"ltr\">904 bytes</bdi> ده المستخدم من آخر frame. الضايع هو <bdi dir=\"ltr\">1,024 − 904</bdi>.",
     "صح، لأن <bdi dir=\"ltr\">5,000 = 4 × 1,024 + 904</bdi>، فمحتاجين <bdi dir=\"ltr\">5 frames</bdi>؛ والـ internal fragmentation هي <bdi dir=\"ltr\">1,024 − 904 = 120 bytes</bdi>.",
     "الـ Paging مافيهوش external fragmentation، بس آخر page غالبًا فيها internal fragmentation."
    ],
    [
     "الـ First-fit بيحط:<span class=\"ltr\">350 → 400, 200 → 250, 300 → 600</span>والكل اتحط.",
     "الـ Best-fit بيحط:<span class=\"ltr\">350 → 400, 200 → 250, 300 → 600</span>والكل اتحط.",
     "الـ Worst-fit مش بيلاقي hole كبير كفاية للـ process اللي <bdi dir=\"ltr\">300 KB</bdi>.",
     "صح. الـ 350 بتروح للـ 600 (فاضل 250)، والـ 200 بتروح للـ 400 (فاضل 200)؛ فالـ holes بقت <bdi dir=\"ltr\">150, 200, 250, 250</bdi>، والـ <bdi dir=\"ltr\">300 KB</bdi> لازم تستنى."
    ],
    [
     "رقم الـ segment 4 مش legal: الـ s لازم يبقى <bdi dir=\"ltr\">&lt; STLR = 4</bdi>، فده بيعمل trap حتى لو الـ offset صغير.",
     "صح، لأن <bdi dir=\"ltr\">s = 3 &lt; 4</bdi> و<bdi dir=\"ltr\">d = 150 &lt; 200</bdi>، فالـ physical address هو <bdi dir=\"ltr\">900 + 150 = 1050</bdi>.",
     "الـ offset لازم يبقى أقل من الـ limit بالظبط؛ والـ 200 مش أقل من 200، فبيعمل trap.",
     "250 ≥ الـ limit 200، فده addressing error."
    ],
    [
     "صح. لو مكان الـ memory معروف من الأول، الـ compiler بيطلّع absolute code؛ وتغيير مكان البداية معناه recompile.",
     "الـ Load-time binding بيطلّع relocatable code، لأن المكان مش معروف وقت الـ compile.",
     "الـ Execution-time binding بيأجل الـ binding لوقت التشغيل، فالـ process ممكن كمان تتنقل وهي شغالة.",
     "الـ Dynamic loading معناه تحميل الـ routine بس لما تتنادى؛ مش مرحلة binding بتطلّع absolute code."
    ],
    [
     "صح. الـ Compaction بيحرّك الـ processes في الـ memory، وده ممكن بس لما الـ addresses بتاعتها تتعمل bind وقت الـ execution.",
     "مع الـ compile-time أو الـ load-time binding الـ process ماينفعش تتحرك، فالـ compaction مش ممكن."
    ],
    [
     "المحاضرة بتقول إن الـ dynamic loading مش محتاج دعم خاص من الـ OS؛ الـ OS ممكن بس يساعد بإنه يوفر libraries.",
     "صح. بيتعمل من خلال تصميم البرنامج: الـ routine بتتحمّل بس لما تتنادى. والـ OS ممكن يساعد بإنه يوفر libraries."
    ]
   ]
  },
  "5": {
   "notes": [
    {
     "h": "خلفية: ليه الـ virtual memory",
     "pts": [
      "الكود لازم يبقى في الـ memory عشان يتنفذ، بس نادرًا ما البرنامج كله بيستخدم (زي كود الـ errors، والـ routines اللي مش بتتستخدم كتير، والـ data structures الكبيرة) ومش كله محتاجينه في نفس الوقت.",
      "تنفيذ برنامج متحمّل جزء منه بس معناه: البرنامج <b>مابقاش محدود بالـ physical memory</b>؛ كل برنامج بيستخدم memory أقل، فـ <b>برامج أكتر تشتغل في نفس الوقت</b> (↑ الـ CPU utilization والـ throughput من غير ما الـ response أو الـ turnaround time يزيدوا)؛ و<b><bdi dir=\"ltr\">I/O</bdi> أقل</b> للتحميل أو الـ swap، فكل برنامج بيشتغل أسرع.",
      "الـ <b>Virtual memory</b> معناها فصل الـ logical memory بتاعة الـ user عن الـ physical memory. جزء بس من البرنامج محتاج يبقى في الـ memory؛ الـ logical address space ممكن يبقى <b>أكبر بكتير من الـ physical address space</b>؛ الـ address spaces ممكن تتشارك بين كذا process؛ إنشاء الـ process بيبقى أكفأ؛ برامج أكتر تشتغل concurrently؛ و<bdi dir=\"ltr\">I/O</bdi> أقل للتحميل أو الـ swap.",
      "الـ <b>Virtual address space</b>: النظرة المنطقية لإزاي الـ process متخزنة، غالبًا بتبدأ من 0 وcontiguous؛ والـ physical memory متنظمة في page frames والـ MMU بيعمل mapping من logical لـ physical.",
      "بيتعمل عن طريق <b>demand paging</b> أو <b>demand segmentation</b>."
     ],
     "figH": {
      "os-vm-space": "الـ virtual memory: الجزء المحتاجينه بس من البرنامج هو اللي في الـ memory"
     }
    },
    {
     "h": "الـ Demand paging والـ valid–invalid bit",
     "pts": [
      "هات الـ page للـ memory <b>بس لما تحتاجها</b>: <bdi dir=\"ltr\">I/O</bdi> أقل (مفيش <bdi dir=\"ltr\">I/O</bdi> ملوش لازمة)، والـ memory أقل، والـ response أسرع، والـ users أكتر. شبه paging system مع swapping.",
      "لما الـ page تبقى مطلوبة بنعملها reference:<br>• لو <b>الـ reference مش valid</b> بنعمل abort.<br>• لو <b>الـ page مش في الـ memory</b> بنجيبها للـ memory.",
      "الـ <b>Lazy swapper</b>: عمره ما بيعمل swap لـ page للـ memory إلا لو هتتحتاج. والـ swapper اللي بيتعامل مع pages اسمه <b>pager</b>.",
      "لو الـ pages المطلوبة موجودة أصلًا في الـ memory، مفيش فرق عن الـ paging العادي؛ غير كده لازم الـ page تتكشف وتتحمّل من غير ما سلوك البرنامج يتغير أو نحتاج نغير الكود. وده محتاج وظايف جديدة في الـ MMU.<br><b>الفكرة الأساسية</b> (سلايد 7): مع الـ swapping، الـ <b>pager بيخمّن</b> أنهي pages هتستخدم قبل ما الـ process تطلع تاني، ويدخّل <b>الـ pages دي بس</b> في الـ memory. طب نحدد المجموعة دي إزاي؟ هو ده اللي محتاج الوظايف الجديدة في الـ MMU.",
      "الـ <b>Valid–invalid bit</b> لكل page-table entry:<br>• الـ <b>v</b> معناها إن الـ page في الـ memory (memory resident).<br>• الـ <b>i</b> معناها إنها مش في الـ memory.<br> في الأول كل الـ entries بتبقى <b>i</b>. لو الـ MMU لقى <b>i</b> وقت الترجمة، بيحصل <b>page fault</b>.",
      "مثال السلايد (page table وفيه pages مش في الـ memory): الـ logical pages من <b>A لـ H</b> (0 لـ 7)، والموجود في الـ memory بس <b>A وC وF</b> في الـ frames <b>4 و6 و9</b> (الـ bit بتاعهم <b>v</b>)، وباقي الـ entries كلها <b>i</b>، والـ 8 pages كلهم موجودين على الـ backing store (الـ disk)."
     ],
     "figH": {
      "os-demand-paging": "جرّب الـ demand paging: اعمل reference للـ pages وشوف الـ valid–invalid bits"
     }
    },
    {
     "h": "التعامل مع الـ Page fault",
     "pts": [
      "أول reference لـ page مش موجودة في الـ memory <b>بيعمل trap للـ OS، وده اسمه page fault</b>.",
      "1) الـ OS بيبص في table تانية عشان يقرر: لو الـ reference مش valid يعمل abort، ولو الـ page مجرد مش في الـ memory يكمّل.",
      "2) دوّر على <b>free frame</b>.",
      "3) اعمل swap للـ page جوة الـ frame عن طريق disk operation متعملها schedule.",
      "4) عدّل الـ tables عشان توضح إن الـ page بقت في الـ memory: <b>خلّي قيمة الـ validation bit هي v</b>.",
      "5) <b>اعمل restart للـ instruction</b> اللي عملت الـ page fault.",
      "الرسمة اللي في السلايد بتقسّم نفس الخطوات لـ <b>6</b>: (1) <b>reference</b> (load M)، (2) <b>trap</b> للـ OS (الـ entry قيمته i)، (3) الـ page موجودة على الـ <b>backing store</b>، (4) <b>نجيب</b> الـ page الناقصة في free frame، (5) <b>نعمل reset للـ page table</b>، (6) <b>نعيد تنفيذ الـ instruction</b>. لو السؤال قال \"ارسم / سمّي الرسمة\" استخدم الـ 6 دول."
     ],
     "figH": {
      "os-page-fault": "التعامل مع الـ page fault خطوة بخطوة"
     }
    },
    {
     "h": "مراحل الـ demand paging (أسوأ حالة)",
     "pts": [
      "(1) اعمل trap للـ operating system.",
      "(2) احفظ الـ user registers والـ process state.",
      "(3) حدد إن الـ interrupt كان page fault.",
      "(4) اتأكد إن الـ page reference كان legal وحدد مكان الـ page على الـ disk.",
      "(5) اطلب read من الـ disk لـ free frame: استنى في الـ device queue لحد ما يتخدم؛ استنى الـ seek و/أو الـ latency time بتاع الجهاز؛ ابدأ نقل الـ page للـ free frame.",
      "(6) وإنت مستني، ادّي الـ CPU لـ user تاني.",
      "(7) استلم interrupt من الـ <bdi dir=\"ltr\">disk&nbsp;I/O&nbsp;subsystem</bdi> (الـ <bdi dir=\"ltr\">I/O</bdi> خلص).",
      "(8) احفظ الـ registers والـ process state بتوع الـ user التاني.",
      "(9) صحّح الـ page table (والـ tables التانية) عشان توضح إن الـ page بقت في الـ memory.",
      "(10) استنى لحد ما الـ CPU يتدّي للـ process دي تاني.",
      "(11) رجّع الـ user registers والـ process state والـ page table الجديدة، وبعدين كمّل الـ instruction اللي اتقاطعت."
     ],
     "figH": {
      "os-fault-stages": "الـ 11 مرحلة بتوع الـ page fault، ومين ماسك الـ CPU"
     }
    },
    {
     "h": "الـ Page replacement",
     "pts": [
      "<b>مفيش free frame؟</b> يعني كل الـ frames مستخدمة. الـ OS محتاج <b>algorithm</b>: يعمل <b>terminate</b> للـ process؟ يعمل <b>swap out</b> لـ process كاملة؟ ولا <b>يستبدل page</b>؟ الـ Page replacement: دوّر على page في الـ memory مش مستخدمة فعلًا وطلّعها (page out). عايزين algorithm يدّي <b>أقل عدد page faults</b>. ونفس الـ page ممكن تدخل كذا مرة.",
      "الـ page replacement الأساسي: (1) لاقي مكان الـ page المطلوبة على الـ disk<br>(2) لاقي free frame: لو فيه واحد استخدمه، غير كده استخدم page-replacement algorithm يختار <b>victim frame</b> و<b>اكتبه على الـ disk لو dirty</b><br>(3) هات الـ page المطلوبة في الـ frame اللي فضي وحدّث الـ page والـ frame tables<br>(4) اعمل restart للـ instruction اللي عملت الـ trap.",
      "لاحظ إن دلوقتي ممكن يبقى فيه <b>2 page transfers</b> لكل page fault (out + in).",
      "الـ <b>Frame-allocation</b> algorithm بيقرر كل process تاخد كام frame وأنهي frames تتبدل؛ والـ <b>page-replacement</b> algorithm عايز أقل page-fault rate في أول access وفي الـ re-access.",
      "بنقيّم بإننا نشغّل الـ algorithm على <b>reference string</b> (أرقام pages بس) ونعد الـ faults. <b>الـ access المتكرر لـ page موجودة أصلًا في الـ memory مش fault.</b> النتايج بتعتمد على عدد الـ frames. وكل مرة بنملا frame فاضي في الأول بتتحسب fault برضه."
     ],
     "figH": {
      "os-replace-basic": "الـ page replacement الأساسي: page transfer واحد أو اتنين لكل fault"
     }
    },
    {
     "h": "الـ FIFO والـ Optimal والـ LRU على string المحاضرة (3 frames)",
     "pts": [
      "الـ Reference string:<span class=\"ltr\">7,0,1,2,0,3,0,4,2,3,0,3,0,3,2,1,2,0,1,7,0,1</span>الجدول بيوضح الـ <b>FIFO</b>؛ الـ bold معناه page لسه متحمّلة، وحرف F معناه fault.",
      "الـ <b>FIFO</b>: استبدل الـ page اللي قعدت في الـ memory <b>أطول وقت</b> (بتتابعها بـ FIFO queue)، والنتيجة <b>15 faults</b>.",
      "الـ <b>Optimal (OPT)</b>: استبدل الـ page اللي <b>مش هتتستخدم لأطول فترة جاية</b>، والنتيجة <b>9 faults</b> (أقل حاجة ممكنة). ماتقدرش تعرف المستقبل، فالـ OPT بيستخدم عشان <b>نقيس</b> الـ algorithms التانية كويسة قد إيه.",
      "الـ <b>LRU (Least Recently Used)</b>: استخدم <b>الماضي مش المستقبل</b>: <b>اربط بكل page آخر وقت اتستخدمت فيه</b>، واستبدل الـ page اللي <b>ماتستخدمتش من أطول وقت</b>، والنتيجة <b>12 faults</b>: أحسن من الـ FIFO، وأوحش من الـ OPT؛ وهو algorithm كويس عمومًا وبيستخدم كتير.",
      "الـ <b>Belady's anomaly</b> (FIFO): مع الـ reference string ده:<span class=\"ltr\">1,2,3,4,1,2,5,1,2,3,4,5</span>الـ 3 frames بيدّوا 9 faults بس الـ 4 frames بيدّوا 10. <b>زيادة الـ frames ممكن تعمل page faults أكتر.</b> الـ LRU والـ OPT دول <b>stack algorithms</b> وعمرهم ما بيعانوا منها."
     ],
     "figH": {
      "os-replace-sim": "محاكي الـ page replacement: الـ FIFO والـ Optimal والـ LRU",
      "os-belady": "الـ Belady's anomaly: لما الـ frames تزيد الـ faults بتزيد (في الـ FIFO بس)"
     }
    },
    {
     "h": "جدول الـ Optimal (string المحاضرة، 3 frames)",
     "pts": [
      "الـ <b>Optimal</b> بيدّي 9 faults. عند ref 2 (الـ reference الرابع)، الـ page 7 عمرها ما هتتستخدم تاني، فاستبدل 7. عند ref 3، من بين <bdi dir=\"ltr\">2,&nbsp;0,&nbsp;1</bdi> الـ page اللي هتتستخدم أبعد حاجة في المستقبل هي 1، فاستبدل 1. عند ref 4، من بين <bdi dir=\"ltr\">2,&nbsp;0,&nbsp;3</bdi> الأبعد هي 0، فاستبدل 0."
     ],
     "figH": {
      "os-opt-why": "الـ Optimal بيختار كل victim ليه: إمتى كل page هتتستخدم تاني"
     }
    },
    {
     "h": "جدول الـ LRU (string المحاضرة، 3 frames)",
     "pts": [
      "الـ <b>LRU</b> بيدّي 12 faults. عند ref 4 (الـ reference التامن)، الـ pages اللي في الـ memory هي <bdi dir=\"ltr\">2,&nbsp;0,&nbsp;3</bdi> وآخر استخدام ليهم: الـ 2 في position 4، والـ 0 في 7، والـ 3 في 6، فاستبدل 2 (الـ least recently used)."
     ],
     "figH": {
      "os-lru-why": "الـ LRU بيختار كل victim ليه: آخر مرة كل page اتستخدمت"
     }
    },
    {
     "h": "تنفيذ الـ LRU والـ LRU approximations",
     "pts": [
      "الـ <b>Counter implementation</b>: كل page entry ليها counter؛ كل ما الـ page تتعملها reference، انسخ الـ clock في الـ counter. عشان تستبدل، دوّر على <b>أصغر قيمة counter</b> (محتاج search في الـ table).",
      "الـ <b>Stack implementation</b>: احتفظ بـ stack فيه أرقام الـ pages على شكل doubly-linked؛ لما page تتعملها reference، انقلها لفوق (محتاج تغيير 6 pointers). كل update أغلى، بس <b>مفيش search عشان الـ replacement</b> (الـ LRU page في الآخر تحت).",
      "الـ <b>Reference bit</b>: كل page ليها bit، في الأول 0، بيبقى 1 لما تتعملها reference؛ استبدل أي page الـ bit بتاعها 0 (لو موجودة)، بس مانعرفش الترتيب.",
      "الـ <b>Second-chance (clock) algorithm</b> هو FIFO مع الـ hardware reference bit. لو الـ page اللي هتتبدل الـ bit بتاعها 0، استبدلها؛ لو 1، خليه 0، سيب الـ page في الـ memory وشوف الـ page اللي بعدها بنفس القواعد.",
      "الـ <b>Counting algorithms</b> بتعد الـ references: الـ <b>LFU</b> (Least Frequently Used) بيستبدل الـ page اللي ليها <b>أصغر count</b>؛ الـ <b>MFU</b> (Most Frequently Used) بيستبدل الـ page اللي ليها أكبر count، على أساس إن الـ page اللي ليها أصغر count غالبًا لسه داخلة ولسه ماتستخدمتش."
     ],
     "figH": {
      "os-lru-impl": "الـ LRU بطريقتين: بالـ counters وبالـ stack",
      "os-second-chance": "الـ reference bit والـ second-chance (clock) algorithm",
      "os-lfu-mfu": "الـ counting algorithms: الـ LFU والـ MFU"
     }
    }
   ],
   "cards": [
    "فصل الـ logical memory بتاعة الـ user عن الـ physical memory؛ جزء بس من البرنامج محتاج يبقى في الـ memory.",
    "الـ Demand paging والـ demand segmentation.",
    "هات الـ page للـ memory بس لما تحتاجها.",
    "عمره ما بيعمل swap in لـ page إلا لو هتتحتاج؛ والـ swapper اللي بيتعامل مع pages اسمه pager.",
    "الـ v يعني الـ page في الـ memory؛ والـ i يعني مش في الـ memory (في الأول كله i)؛ ولو لقينا i وقت الترجمة يبقى page fault.",
    "بيحصل trap للـ OS لما page متعملها reference ماتبقاش في الـ memory.",
    "اتشيك على الـ reference (abort لو مش valid)، لاقي free frame، اقرا الـ page جوه، خلّي الـ bit بـ v، اعمل restart للـ instruction.",
    "الـ frame اللي الـ page replacement اختاره؛ بيتكتب على الـ disk الأول لو dirty.",
    "استبدل أقدم page في الـ memory.",
    "استبدل الـ page اللي مش هتتستخدم لأطول وقت في المستقبل؛ أقل faults؛ بيستخدم كـ benchmark.",
    "استبدل الـ page اللي ماتستخدمتش لأطول وقت في الماضي.",
    "مع الـ FIFO، زيادة الـ frames ممكن تعمل page faults أكتر. على الـ string:<span class=\"ltr\">1,2,3,4,1,2,5,1,2,3,4,5</span>بيطلع 9 faults بـ 3 frames، و10 بـ 4.",
    "الـ FIFO بيدي 15، والـ OPT بيدي 9، والـ LRU بيدي 12.",
    "الـ FIFO + الـ reference bit: الـ bit اللي بـ 1 بيتمسح وبنعدّي عليه؛ اللي بـ 0 بيتبدل.",
    "الـ LFU بيستبدل أصغر reference count؛ الـ MFU بيستبدل الأكبر.",
    "الـ Stack doubly-linked؛ انقل الـ page اللي اتعملها reference لفوق (6 pointer changes)؛ مفيش search عن الـ victim."
   ],
   "qa": [
    "البرامج مابقتش محدودة بحجم الـ physical memory، لأن الـ logical address space ممكن يبقى أكبر بكتير. كل برنامج بيستخدم memory أقل، فبرامج أكتر بتشتغل concurrently، وده بيدّي CPU utilization وthroughput أعلى. محتاجين <bdi dir=\"ltr\">I/O</bdi> أقل لتحميل أو swap البرامج، فبتشتغل أسرع. الـ address spaces ممكن تتشارك بين الـ processes، وإنشاء الـ process بيبقى أكفأ.",
    "(1) اعمل trap للـ OS.<br>(2) احفظ الـ user registers والـ process state.<br>(3) حدد إن الـ interrupt كان page fault.<br>(4) اتأكد إن الـ reference كان legal ولاقي الـ page على الـ disk.<br>(5) اطلب disk read لـ free frame: استنى في الـ queue، واستنى الـ seek والـ latency، وبعدين الـ transfer.<br>(6) وإنت مستني، ادّي الـ CPU لـ user تاني.<br>(7) استلم الـ interrupt بتاع إن الـ <bdi dir=\"ltr\">disk&nbsp;I/O</bdi> خلص.<br>(8) احفظ الـ registers والـ state بتوع الـ user التاني.<br>(9) صحّح الـ page table عشان توضح إن الـ page في الـ memory.<br>(10) استنى لحد ما الـ CPU يتدّي للـ process دي تاني.<br>(11) رجّع الـ registers والـ state والـ page table الجديدة، وكمّل الـ instruction اللي اتقاطعت.",
    "الـ FIFO بيدّي 15 page faults، والـ Optimal بيدّي 9 page faults، والـ LRU بيدّي 12 page faults. الـ OPT هو أقل حاجة ممكنة؛ والـ LRU في النص بين الـ FIFO والـ OPT.",
    "الـ Page replacement: الـ OS بيلاقي الـ page المطلوبة على الـ disk، وبعدين بيستخدم replacement algorithm (زي الـ FIFO والـ OPT والـ LRU…) عشان يختار victim frame. لو الـ victim كان dirty بيتكتب على الـ disk، وبعدين الـ page الجديدة بتتقري جوة الـ frame، والـ page والـ frame tables بيتحدّثوا، والـ instruction اللي عملت الـ fault بتتعملها restart. ممكن يبقى فيه two page transfers لكل fault.",
    "مع الـ FIFO page replacement، زيادة عدد الـ frames ممكن تزوّد عدد الـ page faults. مع 1,2,3,4,1,2,5,1,2,3,4,5، الـ FIFO بيدّي 9 faults بـ 3 frames و10 بـ 4 frames. الـ stack algorithms زي الـ LRU والـ OPT مابيعانوش منها."
   ],
   "quiz": [
    [
     "صح. الـ FIFO دايمًا بيطرد الـ page اللي اتحملت الأول؛ ولو تتبعت الـ 22 reference على 3 frames هيطلعلك 15 fault، وده نفس نتيجة الـ FIFO في المحاضرة <bdi dir=\"ltr\">(Topic 5, FIFO Algorithm)</bdi>.",
     "الـ 12 fault دي نتيجة الـ LRU على الـ string ده (أحسن من الـ FIFO وأوحش من الـ OPT)؛ إنما الـ FIFO اللي بيطرد حسب وقت التحميل بيدي 15 <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "الـ 9 faults دي نتيجة الـ Optimal، وهي أقل حاجة ممكنة للـ string ده؛ الـ FIFO بيعمل أوحش لأنه مش بيبص على الاستخدام في المستقبل، فبيدي 15 <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "الـ 22 معناها إن كل reference عمل fault، بس الـ references اللي بتتكرر لـ pages موجودة أصلًا في frame بتبقى hits؛ الـ FIFO بيدي 15 <bdi dir=\"ltr\">(Topic 5)</bdi>."
    ],
    [
     "صح. الـ OPT بيستبدل الـ page اللي مش هتتستخدم لأطول وقت في المستقبل؛ وعلى الـ string ده بـ 3 frames بيدي 9 faults، واللي الـ slide بتسميه optimal <bdi dir=\"ltr\">(Topic 5, Optimal Algorithm)</bdi>.",
     "الـ 12 fault دي الـ LRU، اللي بيبص على الماضي مش المستقبل؛ إنما الـ OPT عشان عارف الـ references الجاية بيوصل لـ 9 <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "الـ 15 fault دي الـ FIFO، اللي بيطرد أقدم page اتحملت؛ الـ OPT بيجيب أقل رقم ممكن، 9 <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "الـ 8 أقل من الـ minimum الحقيقي: مفيش algorithm يقدر يغلب الـ OPT، والـ OPT هنا بيدي 9 (خلي بالك: الـ 8 دي نتيجة الـ OPT للـ exam string الأقصر اللي فيه 14 reference) <bdi dir=\"ltr\">(Topic 5)</bdi>."
    ],
    [
     "الـ 15 دي عدد الـ FIFO للـ string ده؛ الـ LRU بيحتفظ بالـ pages اللي اتستخدمت قريب فبيجيب 12 <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "صح. الـ LRU بيستبدل الـ page اللي ماتستخدمتش لأطول وقت في الماضي؛ وعلى الـ string ده بـ 3 frames بيدي 12 fault، يعني «أحسن من الـ FIFO بس أوحش من الـ OPT» <bdi dir=\"ltr\">(Topic 5, LRU)</bdi>.",
     "الـ 10 دي عدد الـ LRU للـ exam string الأقصر اللي فيه 14 reference، مش للـ string ده اللي فيه 22، واللي الـ LRU بيدي فيه 12 <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "الـ 9 دي الـ OPT، أقل رقم ممكن؛ الـ LRU مايقدرش يشوف المستقبل، فبيجيب 12 <bdi dir=\"ltr\">(Topic 5)</bdi>."
    ],
    [
     "صح. شوف حل امتحان 2026 للجدول كامل.",
     "ده الـ string الأطول بتاع المحاضرة اللي فيه 22 reference.",
     "الـ 8 دي عدد الـ Optimal للـ string ده اللي فيه 14 reference؛ الـ FIFO بيطرد حسب وقت التحميل فبيعمل 11 fault <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "الـ 10 دي عدد الـ LRU للـ string ده اللي فيه 14 reference؛ الـ FIFO بيعمل واحدة زيادة، يعني 11 <bdi dir=\"ltr\">(Topic 5)</bdi>."
    ],
    [
     "الـ FIFO بيستبدل أقدم page (اللي اتحملت الأول)، بغض النظر هتتستخدم في المستقبل ولا لأ <bdi dir=\"ltr\">(Topic 5, FIFO)</bdi>.",
     "الـ LRU بيستبدل الـ page اللي ماتستخدمتش لأطول وقت في الماضي؛ يعني بيستخدم معلومات الماضي عشان يقرّب من الـ OPT <bdi dir=\"ltr\">(Topic 5, LRU)</bdi>.",
     "صح. الـ Optimal (OPT) algorithm بيستبدل الـ page اللي مش هتتستخدم لأطول فترة؛ وعشان محتاج يعرف المستقبل، بيتستخدم كـ benchmark <bdi dir=\"ltr\">(Topic 5, Optimal Algorithm)</bdi>.",
     "الـ LFU بيستبدل الـ page اللي عندها أصغر reference count، يعني معتمد على الـ counts اللي فاتت، مش على الاستخدام في المستقبل <bdi dir=\"ltr\">(Topic 5, Counting Algorithms)</bdi>."
    ],
    [
     "الـ Belady's anomaly مش مقارنة بين algorithms؛ هي إن الـ FIFO بيجيب faults أكتر لما تديله frames أكتر. والـ LRU ده stack algorithm وعمره ما بيحصل فيه كده <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "صح. الـ Belady's anomaly معناها إن مع الـ FIFO، زيادة الـ frames ممكن تعمل page faults أكتر. والـ stack algorithms زي الـ LRU والـ OPT مابيحصلش فيها كده <bdi dir=\"ltr\">(Topic 5, FIFO)</bdi>.",
     "صحيح إن الـ OPT مايتنفذش (عشان محتاج يعرف المستقبل)، بس دي معلومة تانية خالص؛ الـ Belady's anomaly هي إن الـ FIFO بيعمل faults أكتر مع frames أكتر <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "الـ faults مش متوقع إنها تقل بشكل linear مع الـ frames، والـ anomaly أصلًا هي المفاجأة العكسية: مع الـ FIFO، زيادة الـ frames ممكن تعني faults أكتر <bdi dir=\"ltr\">(Topic 5)</bdi>."
    ],
    [
     "صح. وقت الـ translation في الـ MMU، لو الـ page-table entry الـ valid–invalid bit بتاعها بيساوي i، بيحصل page fault: يعني trap للـ OS، وهو بقى بيتشيك على الـ reference ويحمّل الـ page <bdi dir=\"ltr\">(Topic 5, Valid-Invalid Bit)</bdi>.",
     "الـ process مابتتقفلش على طول: الـ OS الأول بيبص في table تانية؛ لو الـ reference مش valid بس هو اللي بيعمل abort، أما لو الـ page مجرد مش موجودة في الـ memory فبيجيبها <bdi dir=\"ltr\">(Topic 5, Page Fault)</bdi>.",
     "الـ TLB hit معناها إن الـ translation اتلاقت في الـ TLB، ودي مش موضوع المحاضرة دي؛ الـ bit لما يبقى i معناه إن الـ page مش valid في الـ memory، فبيحصل page fault <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "لأ، فيه حاجة بتحصل فعلًا: الـ bit لما يبقى i معناه إن الـ page يا invalid يا مش في الـ memory، فالـ MMU بيعمل trap للـ OS بـ page fault <bdi dir=\"ltr\">(Topic 5)</bdi>."
    ],
    [
     "إنك تجيب الـ process كلها وقت الـ load ده عكس الـ lazy swapping بالظبط؛ الـ demand paging بيجيب الـ page بس لما تبقى مطلوبة <bdi dir=\"ltr\">(Topic 5, Demand Paging)</bdi>.",
     "صح. الـ swapper اللي بيتعامل مع pages اسمه pager.",
     "الـ pages الـ «dirty» (اللي اتعدلت) بتفرق وقت طرد الـ victim، لأنها لازم تتكتب تاني على الـ disk؛ إنما الـ lazy swapper فكرته إنه يحمّل الـ pages بس عند الطلب <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "الـ lazy swapper مش random: عمره ما بيدخّل page للـ memory إلا لو هتبقى مطلوبة <bdi dir=\"ltr\">(Topic 5, Demand Paging)</bdi>."
    ],
    [
     "الـ pages مابتتقريش مرتين عشان الأمان؛ الـ transfers الاتنين هما إنك تكتب الـ victim الـ dirty على الـ disk، وبعدين تقرا الـ page المطلوبة <bdi dir=\"ltr\">(Topic 5, Page Replacement)</bdi>.",
     "صح. لو مفيش frame فاضي بيتختار victim؛ ولو الـ victim ده dirty (اتعدل) لازم يتكتب على الـ disk الأول، وبعدين الـ page المطلوبة تتقري: يعني ممكن 2 page transfers <bdi dir=\"ltr\">(Topic 5, Page Replacement)</bdi>.",
     "الـ page table بيتعملها update في الـ memory بس، مش بتتنسخ على الـ disk؛ الـ transfers الاتنين هما الـ victim الـ dirty طالع والـ page الجديدة داخلة <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "الـ process والـ OS مش كل واحد بياخد نسخة؛ الـ transfers الاتنين هما كتابة الـ victim الـ dirty برا وقراية الـ page الجديدة جوا <bdi dir=\"ltr\">(Topic 5)</bdi>."
    ],
    [
     "بس الـ page اللي الـ reference bit بتاعها بيساوي 0 هي اللي بتتبدل؛ أما الـ page اللي الـ bit بتاعها بيساوي 1 فالـ bit بيتصفّر وهي بتفضل في الـ memory <bdi dir=\"ltr\">(Topic 5, Second-chance algorithm)</bdi>.",
     "صح. الـ Second-chance هو <bdi dir=\"ltr\">FIFO + reference bit</bdi>: لو الـ bit بـ 1، بيتخلي 0 والـ page بتفضل في الـ memory، والـ search بيكمّل على الـ page اللي بعدها <bdi dir=\"ltr\">(Topic 5, Second-chance)</bdi>.",
     "الكتابة على الـ disk بتحصل بس للـ victim الـ dirty اللي بيتبدل؛ إنما الـ page اللي الـ bit بتاعها بيساوي 1 مابتتبدلش، بس الـ bit بتاعها بيتصفّر <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "مفيش حاجة اسمها MFU list في الـ second-chance؛ الـ MFU ده counting algorithm تاني خالص. الـ page اللي الـ bit بتاعها 1 بيتعمله 0 وبتفضل <bdi dir=\"ltr\">(Topic 5)</bdi>."
    ],
    [
     "صح. الـ virtual memory بتفصل الـ logical memory عن الـ physical، فمحتاج جزء بس من البرنامج يبقى في الـ memory، والـ logical address space ممكن يبقى أكبر من الـ physical memory <bdi dir=\"ltr\">(Topic 5, Background)</bdi>.",
     "الـ virtual memory معناها <bdi dir=\"ltr\">I/O</bdi> أقل (بيتحمّل بس الـ pages المطلوبة)، بس الـ pages لسه بتيجي من الـ disk عند الـ page faults، فالـ <bdi dir=\"ltr\">I/O</bdi> مابيتلغيش <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "الـ MMU لازم عشان الـ mapping من logical لـ physical.",
     "الـ demand paging أصلًا معتمد على الـ page faults: أول reference لـ page مش في الـ memory بيعمل trap للـ OS. فالـ virtual memory ماتقدرش تضمن إن مفيش faults <bdi dir=\"ltr\">(Topic 5)</bdi>."
    ],
    [
     "صح. في الـ counter implementation، كل reference بينسخ الـ clock في الـ counter بتاع الـ entry؛ ووقت الـ replacement الـ OS لازم يدوّر في الـ table على أصغر counter (الأقدم) <bdi dir=\"ltr\">(Topic 5, LRU)</bdi>.",
     "نقل الـ page اللي اتعملها reference لفوق الـ stack (doubly-linked) ده الـ stack implementation، واللي بيوفّر الـ search وقت الـ replacement <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "إنك محتاج تعرف الـ references الجاية ده شرط الـ OPT؛ الـ LRU بيستخدم معلومات الماضي بس، واللي متسجلة في الـ counters <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "طريقة الـ counter محتاجة hardware support، يعني clock بيتنسخ في counter جوه كل page-table entry مع كل reference <bdi dir=\"ltr\">(Topic 5, LRU)</bdi>."
    ]
   ],
   "extra": [
    [
     "الـ 7 دي عدد الـ Optimal للـ string ده، اللي بيطرد الـ page اللي هتتستخدم في أبعد وقت في المستقبل؛ الـ FIFO بيطرد حسب وقت التحميل فبيعمل 9 faults <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "ده عدد الـ LRU. الـ FIFO بيطرد حسب وقت التحميل وبيرمي الـ page 3 قبل ما تتحتاج تاني على طول.",
     "ده بيعد كل reference. تاني reference لـ 3 (position 4) ده hit.",
     "صح. الـ faults بتحصل كده:<span class=\"ltr\">1, 3, 0, (3 hit), 5 (out 1), 6 (out 3), 3 (out 0), 1 (out 5), 0 (out 6), 2 (out 3) = 9</span>والـ out معناها الـ page اللي اتطردت."
    ],
    [
     "صح. الـ 1 و3 و0 بيعملوا faults، والـ 3 hit، والـ 5 بيطرد 1، والـ 6 بيطرد 0، والـ 3 hit، والـ 1 بيطرد 5، والـ 0 بيطرد 6، والـ 2 بيطرد 3، يعني <b>8 faults</b>.",
     "ده الـ FIFO. الـ LRU بيحتفظ بـ page 3 لأنها اتستخدمت قريب، فالـ reference السابع hit.",
     "ده الـ Optimal، اللي بيبص على المستقبل؛ الـ LRU بيستخدم الماضي بس.",
     "ده ساب الـ 3 faults بتوع ملو الـ frames الفاضية في الأول. دول بيتحسبوا faults."
    ],
    [
     "ده الـ LRU. لما 5 توصل، الـ Optimal بيطرد 0 (اللي هتتستخدم أبعد حاجة في المستقبل)، مش 1.",
     "الـ 9 دي عدد الـ FIFO للـ string ده: بيطرد حسب وقت التحميل (مثلًا بيرمي الـ 3 قبل ما تتطلب على طول)؛ الـ Optimal بيدي 7 <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "صح. الـ 1 و3 و0 بيعملوا faults، والـ 3 hit، والـ 5 بيطرد 0 (هتتستخدم في الآخر)، والـ 6 بيطرد 5 (مش هتتستخدم تاني)، والـ 3 و1 hit، والـ 0 و2 faults، يعني <b>7</b>.",
     "ده ناسي الملو الأولاني: أول 3 references على frames فاضية faults برضه."
    ],
    [
     "الـ bit بتاع A بـ 1، فبتاخد second chance: الـ bit بتاعها بيتمسح وبتفضل.",
     "الـ algorithm بيبدأ من أقدم page، وكمان الـ bit بتاع D بـ 1.",
     "صح. الـ page A والـ page B الـ bit بتاعهم 1، فكل واحد بيتحط 0 ونعدّي عليه؛ أما الـ page C فالـ bit بتاعها 0، فبتتبدل.",
     "الـ bit بتاع B كمان 1، فهي كمان بتاخد second chance."
    ],
    [
     "بالعكس: الـ LFU بيشيل أصغر count والـ MFU الأكبر.",
     "صح. الـ MFU بيشيل أكبر <bdi dir=\"ltr\">count&nbsp;(R&nbsp;=&nbsp;9)</bdi>؛ والـ LFU بيشيل أصغر <bdi dir=\"ltr\">count&nbsp;(Q&nbsp;=&nbsp;2)</bdi>.",
     "الـ LFU بس هو اللي بيختار أصغر count. الـ MFU بيقول إن الـ page اللي ليها أصغر count غالبًا لسه داخلة.",
     "الـ MFU بس هو اللي بيختار أكبر <bdi dir=\"ltr\">count&nbsp;(R&nbsp;=&nbsp;9)</bdi>؛ الـ LFU بيستبدل الـ page اللي عندها أصغر count، يعني <bdi dir=\"ltr\">Q&nbsp;=&nbsp;2</bdi> <bdi dir=\"ltr\">(Topic 5, Counting Algorithms)</bdi>."
    ],
    [
     "الترتيب غلط: الـ tables لازم توضح إن الـ page في الـ memory قبل ما الـ instruction تتعملها restart، وإلا هتعمل fault تاني.",
     "الـ Abort بيحصل بس لو الـ reference مش valid، وده بيتعرف في step 1.",
     "الـ i معناها \"مش في الـ memory\". بعد التحميل، الـ bit لازم يبقى v.",
     "صح. دول steps 4 و5 من التعامل مع الـ page fault في المحاضرة."
    ],
    [
     "المحاضرة بتقول إن الـ LRU والـ OPT دول stack algorithms وعمرهم ما بيعانوا من الـ Belady's anomaly.",
     "صح. الـ Belady's anomaly (يعني frames أكتر تجيب faults أكتر) بتأثر على الـ FIFO. الـ LRU والـ OPT دول stack algorithms ومحصّنين منها."
    ],
    [
     "كل ملو لـ frame فاضي في الأول بيبقى page fault برضه، لأن الـ page ماكانتش في الـ memory.",
     "صح. المحاضرة بتعد كل ملو أولاني كـ fault؛ بس الـ access المتكرر لـ page موجودة أصلًا في الـ memory هو اللي مش fault."
    ],
    [
     "صح. الـ page اللي اتعملها reference بتتنقل لفوق الـ doubly-linked stack، والـ LRU page دايمًا تحت.",
     "نسخ الـ clock مع كل reference والـ search على أصغر counter وقت الـ replacement ده الـ counter implementation، واللي الـ trade-off بتاعه عكس الـ stack بالظبط <bdi dir=\"ltr\">(Topic 5)</bdi>.",
     "الـ stack المترتب حسب الاستخدام الأخير ده LRU، مش FIFO؛ الـ FIFO بيرتب حسب وقت التحميل.",
     "ده عيب الـ reference bit الواحد."
    ],
    [
     "تضييع: stage 6 في المحاضرة بيدّي الـ CPU لـ user تاني وقت الانتظار.",
     "صح. في الـ stage رقم 6، وإنت مستني، ادّي الـ CPU لـ user تاني؛ والـ disk interrupt (stage 7) بيقول إنه خلص بعدين.",
     "الـ instruction ماينفعش تتعملها restart غير بعد ما الـ page تبقى في الـ memory والـ tables تتصحح.",
     "الـ page fault الـ legal حدث عادي؛ الـ process بتكمّل، مش بتتقفل."
    ]
   ]
  },
  "6": {
   "notes": [
    {
     "h": "الـ System model والـ 4 necessary conditions",
     "pts": [
      "السيستم بيتكون من resource types هي R1 و R2 لحد Rm (زي الـ CPU cycles والـ memory space والـ <bdi dir=\"ltr\">I/O&nbsp;devices</bdi>)؛ وكل نوع Ri ليه <b>Wi instances</b>. وكل process بتستخدم الـ resource بالترتيب ده:<span class=\"ltr\"><b>request → use → release</b></span>",
      "الـ Deadlock ممكن يحصل لو <b>الـ 4 شروط اتحققوا مع بعض في نفس الوقت</b>:",
      "أولاً، الـ <b>Mutual exclusion</b>: يعني process واحدة بس في المرة تقدر تستخدم الـ resource.",
      "تانيًا، الـ <b>Hold and wait</b>: يعني process ماسكة resource واحد على الأقل ومستنية تاخد resources زيادة ماسكاها processes تانية.",
      "تالتًا، الـ <b>No preemption</b>: الـ resource مايتسابش غير بمزاج الـ process اللي ماسكاه، بعد ما تخلّص الـ task بتاعتها.",
      "رابعًا، الـ <b>Circular wait</b>: فيه مجموعة من الـ processes المستنية <bdi dir=\"ltr\">{P0,&nbsp;P1,&nbsp;…,&nbsp;Pn}</bdi> بحيث P0 مستنية resource ماسكاه P1، وP1 مستنية P2، وهكذا لحد <bdi dir=\"ltr\">Pn−1</bdi> اللي مستنية Pn، وPn مستنية P0."
     ],
     "figH": {
      "os-dl-conditions": "الـ 4 necessary conditions واحدة واحدة، على 3 processes"
     }
    },
    {
     "h": "الـ Resource-allocation graph (RAG)",
     "pts": [
      "الـ Vertices V متقسمة لنوعين. الأول الـ processes، وبتترسم دواير:<span class=\"ltr\"><b>P</b> = {P1…Pn}</span>والتاني الـ resource types، وبتترسم مربعات فيها نقطة لكل instance:<span class=\"ltr\"><b>R</b> = {R1…Rm}</span>",
      "الـ <b>Request edge</b> بيروح من الـ process للـ resource:<span class=\"ltr\">Pi → Rj</span>والـ <b>Assignment edge</b> بيروح من الـ resource للـ process (من نقطة الـ instance للـ process):<span class=\"ltr\">Rj → Pi</span>",
      "مثال الـ slide (مفيش deadlock، والـ instances: <span class=\"ltr\">R1 = 1, R2 = 2, R3 = 1, R4 = 3</span>والـ R4 مالهاش edges):<br>• الـ assignments:<span class=\"ltr\">R1 → P2, R2 → P1, R2 → P2, R3 → P3</span>• الـ requests:<span class=\"ltr\">P1 → R1, P2 → R3</span>يعني P3 تقدر تخلص، وبعدين P2، وبعدين P1.",
      "الـ graph اللي فيه deadlock: نفس اللي فات، وزيادة عليه<span class=\"ltr\">P3 → R2</span>وكده فيه two cycles:<span class=\"ltr\">P1 → R1 → P2 → R3 → P3 → R2 → P1</span><span class=\"ltr\">P2 → R3 → P3 → R2 → P2</span>والـ P1 وP2 وP3 كلهم في deadlock.",
      "الـ graph اللي فيه cycle بس <b>مفيش deadlock</b>:<span class=\"ltr\">P1 → R1 → P3 → R2 → P1</span>بس الـ instance التاني من R1 ماسكاه P2، والتاني من R2 ماسكاه P4. والـ P2 والـ P4 يقدروا يسيبوا، فالـ cycle بتتكسر.",
      "<b>حقائق أساسية</b>:<br>• لو مفيش cycle يبقى <b>مفيش deadlock</b>.<br>• لو فيه cycle و<b>instance واحد بس لكل resource type</b> يبقى <b>فيه deadlock</b>.<br>• لو فيه cycle وكذا instance لكل نوع يبقى فيه <b>احتمال</b> deadlock."
     ],
     "figH": {
      "os-dl-rag": "الـ 3 resource-allocation graphs اللي في الـ notes: من غير deadlock، وفيه deadlock، وفيه cycle من غير deadlock"
     }
    },
    {
     "h": "طرق التعامل مع الـ deadlocks والـ deadlock prevention",
     "pts": [
      "نضمن إن السيستم <b>عمره ما</b> يدخل deadlock state، وده بالـ <b>deadlock prevention</b> أو بالـ <b>deadlock avoidance</b>.",
      "نسيب السيستم يدخل deadlock state وبعدين <b>نعمل recover</b> (detection + recovery).",
      "<b>نتجاهل المشكلة</b> ونعمل نفسنا إن الـ deadlocks عمرها ما بتحصل: ده اللي أغلب الـ operating systems بتعمله، ومنهم UNIX.",
      "الـ <b>Prevention</b> بيقيّد طرق عمل الـ requests، عشان شرط واحد على الأقل من الأربعة مايتحققش."
     ],
     "figH": {
      "os-dl-ordering": "منع الـ circular wait: اطلب الـ resources بترتيب تصاعدي"
     }
    },
    {
     "h": "الـ Deadlock avoidance والـ safe state",
     "pts": [
      "الـ Avoidance محتاج <b>معلومات مسبقة (a priori)</b>: أبسط موديل، كل process بتعلن <b>أقصى عدد</b> resources من كل نوع ممكن تحتاجه. الـ algorithm بيفحص الـ resource-allocation state ديناميك (الـ available والـ allocated والـ maximum demands) عشان عمره ما يبقى فيه circular wait.",
      "مع كل request، السيستم بيقرر هل الـ allocation الفوري هيسيب السيستم في <b>safe state</b>.",
      "الـ <b>Safe state</b> يعني فيه sequence فيها <b>كل</b> الـ processes:<span class=\"ltr\">&lt;P1, P2, …, Pn&gt;</span>بحيث الطلبات الباقية لكل Pi ممكن تتلبى من الـ resources المتاحة دلوقتي، زائد الـ resources اللي ماسكاها كل Pj اللي قبلها (يعني <bdi dir=\"ltr\">j &lt; i</bdi>). ولو احتياجات Pi مش متاحة دلوقتي، بتستنى لحد ما كل الـ Pj يخلصوا، وبعدين تاخد الـ resources بتاعتها، تتنفذ، ترجّعها وتخلص، وبعدين Pi+1 تقدر تكمّل.",
      "<b>لو الـ state كانت Safe يبقى مفيش deadlocks. ولو Unsafe يبقى فيه احتمال deadlock.</b> الـ Avoidance معناها نضمن إن السيستم عمره ما يدخل unsafe state. (الـ deadlock states جزء من الـ unsafe states.)",
      "لو فيه instance واحد لكل resource type، استخدم <b>resource-allocation graph</b> (بـ claim edges). ولو كذا instance، استخدم الـ <b>banker's algorithm</b>.",
      "الـ <b>Banker's algorithm</b>: كذا instance؛ كل process لازم تعلن من الأول أقصى استخدام ليها؛ الـ process اللي بتطلب ممكن تضطر تستنى؛ والـ process اللي بتاخد كل الـ resources بتاعتها لازم ترجّعها في وقت محدود."
     ],
     "figH": {
      "os-dl-safe": "الـ safe والـ unsafe والـ deadlock states"
     }
    },
    {
     "h": "الـ data structures والـ algorithms بتوع الـ Banker's",
     "pts": [
      "الـ n هو عدد الـ processes، والـ m هو عدد الـ resource types.",
      "• الـ <b>Available</b> [m]: لو <bdi dir=\"ltr\">available[j] = k</bdi> يبقى فيه k instances من Rj متاحين.<br>• الـ <b>Max</b> [n×m]: الـ Pi ممكن تطلب بالكتير k من Rj.<br>• الـ <b>Allocation</b> [n×m]: الـ Pi ماسكة دلوقتي k من Rj.<br>• الـ <b>Need</b> [n×m]: الـ Pi ممكن تحتاج k زيادة من Rj.<span class=\"ltr\"><b>Need = Max − Allocation</b></span>",
      "تشيك: الـ Available بيساوي إجمالي الـ instances ناقص مجموع كل column في الـ Allocation. استخدمه عشان تتأكد من أي snapshot.",
      "مقاسات الـ vectors: الـ <b>Work</b> طوله <b>m</b> (خانة لكل resource type، وبيبدأ = Available)، والـ <b>Finish</b> طوله <b>n</b> (خانة لكل process، وFinish[i] = false لكل i من 0 لـ n−1). والـ <b>Request_i</b> هو الـ request vector بتاع Pi: لو <b>Request_i[j] = k</b> يبقى Pi <b>عايز k instances من Rj</b>. الـ Resource-request algorithm: هل Request_i ≤ Need_i؟ (لأ → error لأنه عدّى الـ maximum claim بتاعه)، هل Request_i ≤ Available؟ (لأ → Pi يستنى)، بعدين نعمل كأننا اديناله (Available −= Request و Allocation_i += Request و Need_i −= Request) وندّيله بجد بس لو الـ state الجديدة <b>safe</b>، غير كده Pi يستنى ونرجّع الـ state القديمة."
     ]
    },
    {
     "h": "مثال Banker's محلول (المحاضرة، وكمان review Q3)",
     "pts": [
      "فيه 5 processes من P0 لـ P4، والـ instances هي <bdi dir=\"ltr\">A = 10, B = 5, C = 7</bdi>. والـ Available بيساوي (3, 3, 2).",
      "لف على P0…P4 أكتر من مرة، واختار أول process الـ Need بتاعها ≤ Work:",
      "الـ Work بيبدأ (3,3,2): الـ P0 محتاجة (7,4,3)؟ لأ. والـ <b>P1</b> محتاجة (1,2,2)، وده ≤ (3,3,2) ✓، فـ:<span class=\"ltr\">Work = (3,3,2) + (2,0,0) = (5,3,2)</span>",
      "الـ P2 محتاجة <bdi dir=\"ltr\">(6,0,0)</bdi>؟ لأ <bdi dir=\"ltr\">(6&nbsp;&gt;&nbsp;5)</bdi>. الـ <b>P3</b> محتاجة <bdi dir=\"ltr\">(0,1,1)</bdi> ✓ فبتخلص:<span class=\"ltr\">(5,3,2) + (2,1,1) = (7,4,3)</span>",
      "الـ <b>P4</b> محتاجة <bdi dir=\"ltr\">(4,3,1)</bdi> ✓ فبتخلص:<span class=\"ltr\">(7,4,3) + (0,0,2) = (7,4,5)</span>",
      "اللفة التانية:<span class=\"ltr\"><b>P0</b> (7,4,3) ✓ → (7,4,5) + (0,1,0) = (7,5,5)</span><span class=\"ltr\"><b>P2</b> (6,0,0) ✓ → (7,5,5) + (3,0,2) = (10,5,7)</span>والـ (10,5,7) هي الإجماليات ✓.",
      "كل الـ Finish بقت true، يبقى السيستم <b>SAFE</b>، والـ sequence هي:<span class=\"ltr\"><b>&lt;P1, P3, P4, P0, P2&gt;</b></span>وفيه ترتيبات safe تانية، زي:<span class=\"ltr\">&lt;P1, P3, P0, P2, P4&gt;</span>",
      "تمرين زيادة (الكتاب): لو P1 طلبت دلوقتي (1,0,2):<br>• الـ Request ≤ Need (1,2,2) ✓ و≤ Available (3,3,2) ✓.<br>• نفترض إننا اديناها، فيبقى:<span class=\"ltr\">Available = (2,3,0), Alloc P1 = (3,0,2), Need P1 = (0,2,0)</span>والـ Safety لسه بتلاقي:<span class=\"ltr\">&lt;P1, P3, P4, P0, P2&gt;</span>فالـ request <b>بيتقبل (granted)</b>."
     ],
     "figH": {
      "os-dl-bankers": "الـ safety algorithm بتاع الـ Banker's على الـ snapshot بتاع المحاضرة، خطوة خطوة",
      "os-dl-request": "جرّب الـ resource-request algorithm: اختار process و request"
     }
    },
    {
     "h": "الـ Deadlock detection",
     "pts": [
      "نسيب السيستم يدخل deadlock state، وبعدين نشغّل <b>detection algorithm</b> و<b>recovery scheme</b>.",
      "لو فيه <b>instance واحد لكل resource type</b>: احتفظ بـ <b>wait-for graph</b>، والـ nodes فيه هي الـ processes، وفيه سهم<span class=\"ltr\">Pi → Pj</span>لو Pi مستنية Pj، وبنجيبه من الـ RAG بإننا نشيل الـ resource nodes. دوّر على cycle كل فترة: <b>وجود cycle معناه إن فيه deadlock</b>. واكتشاف الـ cycle بياخد <b><bdi dir=\"ltr\">O(n²)&nbsp;operations</bdi></b> لـ n vertices.",
      "<b>لو فيه كذا instance</b>: استخدم الـ <bdi dir=\"ltr\">Available [m]</bdi>، والـ <bdi dir=\"ltr\">Allocation [n×m]</bdi>، والـ <bdi dir=\"ltr\"><b>Request</b>&nbsp;[n×m]</bdi> (الطلبات الحالية). زي الـ safety algorithm بالظبط بفرقين: الـ <bdi dir=\"ltr\">Finish[i]</bdi> بتبدأ true لو:<span class=\"ltr\">Allocation_i = 0</span>وبيستخدم <b><bdi dir=\"ltr\">Request_i&nbsp;≤&nbsp;Work</bdi></b> بدل الـ Need.",
      "في الآخر، لو:<span class=\"ltr\">Finish[i] == false</span>لأي i، السيستم في <b>deadlock</b>، وكل Pi الـ <bdi dir=\"ltr\">Finish[i]</bdi> بتاعها بـ false تبقى في deadlock.",
      "مثال:<span class=\"ltr\">A = 7, B = 2, C = 6; Available (0,0,0)</span>• الـ Allocation:<span class=\"ltr\">P0 010, P1 200, P2 303, P3 211, P4 002</span>• الـ Request:<span class=\"ltr\">P0 000, P1 202, P2 000, P3 100, P4 002</span>• الـ Work:<span class=\"ltr\">P0 → (0,1,0), P2 → (3,1,3), P3 → (5,2,4), P1 → (7,2,4), P4 → (7,2,6)</span>يعني الـ sequence هي:<span class=\"ltr\"><b>&lt;P0, P2, P3, P1, P4&gt;</b></span>ومفيش deadlock.",
      "لو P2 طلبت دلوقتي C كمان واحد:<span class=\"ltr\">Request P2 = 001</span>الـ P0 تقدر تخلص:<span class=\"ltr\">Work = 0,1,0</span>بس مفيش أي request تاني ينفع يتلبى. <b>فيه deadlock، فيه P1 وP2 وP3 وP4.</b>",
      "إمتى ونشغّل الـ detection كل قد إيه بيعتمد على الـ deadlock بيحصل قد إيه، وكام process لازم تتعملها roll back (واحدة لكل disjoint cycle). لو شغّلناه بشكل عشوائي ممكن يلاقي cycles كتير ومايقولش أنهي process هي اللي \"سببت\" الـ deadlock.",
      "مثال السلايد (من الـ RAG للـ wait-for graph): الـ edges في الـ RAG هي P1 → R1 → P2، وP2 → R3 → P5، وP2 → R4 → P3، وP2 → R5، وP3 → R5 → P4، وP4 → R2 → P1. لما نشيل الـ resource nodes ونوصّل الـ processes ببعض يطلع الـ <b>wait-for graph</b>: <b>P1 → P2</b>، و<b>P2 → P3 وP4 وP5</b>، و<b>P3 → P4</b>، و<b>P4 → P1</b>. فيه cycles: P1 → P2 → P4 → P1 وP1 → P2 → P3 → P4 → P1، يبقى <b>P1 وP2 وP3 وP4 عاملين deadlock</b>، وP5 مش مستني حد. (كل resource ليه instance واحد، فالـ cycle = deadlock.)"
     ],
     "figH": {
      "os-dl-detect": "الـ detection algorithm على مثال الـ notes، قبل وبعد ما الـ P2 تطلب C زيادة"
     }
    },
    {
     "h": "الـ Recovery من الـ deadlock",
     "pts": [
      "الـ <b>Process termination</b>: اعمل abort لـ <b>كل</b> الـ processes اللي في deadlock، أو abort لـ <b>process واحدة في المرة</b> لحد ما الـ cycle تتشال.",
      "ترتيب الـ abort بيراعي: (1) الـ priority بتاع الـ process<br>(2) حسبت قد إيه وفاضلها قد إيه عشان تخلص<br>(3) الـ resources اللي استخدمتها<br>(4) الـ resources اللي محتاجاها عشان تخلص<br>(5) كام process هنحتاج نقفلها<br>(6) هل هي interactive ولا batch.",
      "الـ <b>Resource preemption</b>: <b>اختيار الـ victim</b> (أقل تكلفة)؛ الـ <b>rollback</b> (نرجع لـ safe state ونعيد تشغيل الـ process من هناك)؛ الـ <b>starvation</b> (نفس الـ process ممكن تتختار victim على طول، فنحط عدد الـ rollbacks في الـ cost factor)."
     ]
    }
   ],
   "cards": [
    "الـ mutual exclusion والـ hold and wait والـ no preemption والـ circular wait (كلهم مع بعض في نفس الوقت).",
    "الـ request، وبعدين الـ use، وبعدين الـ release.",
    "الـ Request edge:<span class=\"ltr\">Pi → Rj</span>والـ Assignment edge:<span class=\"ltr\">Rj → Pi</span>",
    "مفيش deadlock.",
    "يبقى فيه Deadlock.",
    "احتمال deadlock.",
    "إما الـ prevent أو الـ avoid؛ أو الـ detect and recover؛ أو الـ ignore (أغلب الـ OSs ومنهم UNIX).",
    "ترتيب كامل (total ordering) للـ resource types؛ والطلب يبقى بترتيب تصاعدي.",
    "الـ Resource utilization واطي؛ والـ starvation ممكنة.",
    "فيه sequence لكل الـ processes كل واحدة فيها احتياجاتها ممكن تتلبى من الـ available + الـ resources اللي سابتها اللي قبلها.",
    "لو Safe يبقى مفيش deadlock. ولو Unsafe يبقى فيه احتمال deadlock.",
    "الـ Need بيتحسب كده:<span class=\"ltr\">Need = Max − Allocation</span>",
    "الـ Avoidance مع كذا instance لكل resource type.",
    "الـ nodes هي الـ processes، وفيه سهم<span class=\"ltr\">Pi → Pj</span>لو Pi مستنية Pj؛ ووجود cycle معناه deadlock (في حالة الـ single instances).",
    "بيستخدم الـ Request بدل الـ Need؛ والـ <bdi dir=\"ltr\">Finish[i]</bdi> بتبدأ true لو:<span class=\"ltr\">Allocation_i = 0</span>",
    "اختيار الـ victim، الـ rollback، الـ starvation.",
    "الـ safe sequence:<span class=\"ltr\">&lt;P1, P3, P4, P0, P2&gt;</span>"
   ],
   "qa": [
    "• الـ <b>Mutual exclusion</b>: يعني process واحدة بس في المرة تقدر تستخدم الـ resource.<br>• الـ <b>Hold and wait</b>: يعني process ماسكة resource واحد على الأقل ومستنية أكتر ماسكاها processes تانية.<br>• الـ <b>No preemption</b>: الـ resources مابتتسابش غير بمزاج الـ process بعد ما الـ task تخلص.<br>• الـ <b>Circular wait</b>: مجموعة <bdi dir=\"ltr\">{P0…Pn}</bdi> كل واحدة مستنية resource ماسكاه اللي بعدها، وPn مستنية P0.<br>والأربعة لازم يتحققوا مع بعض في نفس الوقت.",
    "نضمن إن شرط من الأربعة عمره ما يتحقق:<br>• الـ Mutual exclusion: استخدم resources ينفع تتشارك على قد ما تقدر (read-only files)، مع إنه لازم يتحقق للـ resources اللي ماينفعش تتشارك.<br>• الـ Hold and wait: اطلب كل الـ resources قبل ما تبدأ، أو اطلب بس وإنت مش ماسك حاجة (utilization واطي، starvation).<br>• الـ No preemption: الـ process اللي مش قادرة تاخد resource جديد بتسيب كل الـ resources اللي ماسكاها.<br>• الـ Circular wait: اعمل ترتيب كامل للـ resource types واطلب بترتيب تصاعدي، زي:<span class=\"ltr\">tape = 1, disk = 5, printer = 12</span>",
    "الـ Need بيساوي Max − Allocation:<span class=\"ltr\">P0 7 4 3, P1 1 2 2, P2 6 0 0, P3 0 1 1, P4 4 3 1</span>والـ Work بيمشي كده:<span class=\"ltr\">332 → P1 (532) → P3 (743) → P4 (745) → P0 (755) → P2 (10 5 7)</span>الكل خلص، فالسيستم safe والـ sequence هي:<span class=\"ltr\">&lt;P1, P3, P4, P0, P2&gt;</span>",
    "الـ Prevention بيقيّد طريقة عمل الـ requests عشان شرط من الأربعة عمره ما يتحقق؛ وهو static وممكن يضيّع resources. الـ Avoidance بيستخدم الـ maximum claims اللي متعلنة من الأول وبيوافق على الـ request بس لو الـ state اللي هتنتج safe (banker's algorithm أو RAG بـ claim edges). الـ Detection بيسيب الـ deadlocks تحصل، ويشغّل wait-for graph أو detection algorithm كل فترة، وبعدين يعمل recover بالـ termination أو الـ resource preemption.",
    "الـ Process termination: اعمل abort لكل الـ processes اللي في deadlock، أو واحدة واحدة لحد ما الـ cycle تتكسر، وبنختار حسب الـ priority، الوقت اللي حسبته والباقي، الـ resources المستخدمة والمطلوبة، عدد الـ processes، وinteractive ولا batch. الـ Resource preemption: اختار victim بأقل تكلفة، اعمله roll back لـ safe state وشغّله من الأول، وامنع الـ starvation بإنك تحسب الـ rollbacks في الـ cost."
   ],
   "quiz": [
    [
     "الـ Mutual exclusion واحد من الـ 4 شروط: process واحدة بس في المرة اللي تقدر تستخدم الـ resource <bdi dir=\"ltr\">(Topic 6, Deadlock Characterization)</bdi>.",
     "الـ Hold and wait واحد من الـ 4 شروط: process ماسكة resource واحد على الأقل وبتستنى resources ماسكاها processes تانية <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "الاختيار الصح. الشرط هو NO preemption.",
     "الـ Circular wait واحد من الـ 4 شروط: P0 مستنية P1، وP1 مستنية P2، …، وPn مستنية P0 <bdi dir=\"ltr\">(Topic 6)</bdi>."
    ],
    [
     "لأ، لو فيه cycle وكل resource type ليه instance واحد بس، يبقى كل process في الـ cycle مستنية resource ماسكاه اللي بعدها، فيبقى فيه deadlock <bdi dir=\"ltr\">(Topic 6, Basic Facts)</bdi>.",
     "صح. قاعدة المحاضرة: لو الـ graph فيه cycle وفيه instance واحد بس لكل resource type، يبقى فيه deadlock <bdi dir=\"ltr\">(Topic 6, Resource-Allocation Graph)</bdi>.",
     "«مجرد احتمال» دي بتنطبق لما الـ resource types يبقى ليها كذا instance؛ إنما مع instance واحد لكل type، الـ cycle معناه deadlock أكيد <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "الـ safe state بتضمن إن مفيش deadlock، بس الـ cycle مع resources ليها instance واحد ده deadlock حقيقي فعلًا <bdi dir=\"ltr\">(Topic 6)</bdi>."
    ],
    [
     "إنك تجمع الـ Allocation على الـ Max ده بيعدّ زيادة؛ الـ Need هو اللي الـ process لسه ممكن تطلبه، فالـ Allocation بيتطرح، يعني <bdi dir=\"ltr\">Need = Max − Allocation</bdi> <bdi dir=\"ltr\">(Topic 6, Banker's Algorithm)</bdi>.",
     "صح. الـ <bdi dir=\"ltr\">Need[i,j]</bdi> هو عدد الـ instances الزيادة من Rj اللي الـ process Pi ممكن تطلبها: أقصى طلب ليها ناقص اللي ماسكاه فعلًا، يعني <bdi dir=\"ltr\">Max[i,j]</bdi> − <bdi dir=\"ltr\">Allocation[i,j]</bdi> <bdi dir=\"ltr\">(Topic 6, Banker's Algorithm)</bdi>.",
     "الـ Available ده الـ pool الفاضي بتاع السيستم كله؛ بيتقارن بالـ Need، مش بيتستخدم في تعريفه، والقاعدة هي <bdi dir=\"ltr\">Need = Max − Allocation</bdi> <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "ده الطرح بالمقلوب؛ وبما إن Allocation ≤ Max فهيطلع صفر أو قيم سالبة، والصح هو <bdi dir=\"ltr\">Need = Max − Allocation</bdi> <bdi dir=\"ltr\">(Topic 6)</bdi>."
    ],
    [
     "الـ P0 محتاجة 7 من A وموجود 3 بس <bdi dir=\"ltr\">(7&nbsp;&gt;&nbsp;3)</bdi>، فماتقدرش تشتغل الأول؛ هي بتخلص قرب آخر الـ safe sequence <bdi dir=\"ltr\">&lt;P1, P3, P4, P0, P2&gt;</bdi> <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "صح. الـ safety check محتاج Need ≤ Work: و(1, 2, 2) ≤ (3, 3, 2) في كل resource، فالـ P1 بتشتغل الأول، زي الـ safe sequence <bdi dir=\"ltr\">&lt;P1, P3, P4, P0, P2&gt;</bdi> <bdi dir=\"ltr\">(Topic 6, Banker's example)</bdi>.",
     "الـ P2 محتاجة 6 من A وموجود 3 بس <bdi dir=\"ltr\">(6&nbsp;&gt;&nbsp;3)</bdi>، فلازم تستنى؛ دي آخر process في الـ safe sequence <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "الـ P4 محتاجة 4 من A وموجود 3 بس <bdi dir=\"ltr\">(4&nbsp;&gt;&nbsp;3)</bdi>؛ ماتقدرش تشتغل غير بعد ما P1 وP3 يرجّعوا الـ resources بتاعتهم <bdi dir=\"ltr\">(Topic 6)</bdi>."
    ],
    [
     "الـ Unsafe معناها إن الـ deadlock ممكن، مش أكيد.",
     "صح. المحاضرة بتقول: لو السيستم في safe state يبقى مفيش deadlocks؛ ولو في unsafe state يبقى فيه احتمال deadlock <bdi dir=\"ltr\">(Topic 6, Safe State)</bdi>.",
     "«الـ deadlock مستحيل» ده وصف الـ safe state؛ الـ unsafe state هي اللي الـ deadlock بيبقى فيها ممكن <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "مش لازم أي process تتعملها abort: الـ unsafe معناها بس إن الـ deadlock ممكن يحصل؛ والـ avoidance ببساطة بيخلي الـ processes تستنى عشان السيستم يفضل safe <bdi dir=\"ltr\">(Topic 6)</bdi>."
    ],
    [
     "الـ Mutual exclusion مابيتشالش بالترتيب؛ بيتشال بس للـ resources الـ sharable زي الـ read-only files <bdi dir=\"ltr\">(Topic 6, Deadlock Prevention)</bdi>.",
     "الـ Hold and wait بيتمنع إن الـ process تطلب كل الـ resources قبل ما تبدأ، أو تطلب بس وهي مش ماسكة حاجة، مش بترتيب الـ resource types <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "الـ No preemption بيتمنع إن الـ process ترجّع كل الـ resources اللي ماسكاها لما طلبها مايتلبّاش، مش بترتيب الـ resources <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "صح. لما تفرض total ordering على الـ resource types وكل process تطلبهم بترتيب تصاعدي، بيبقى مستحيل يتكوّن cycle من الانتظار، فالـ circular wait بيتمنع <bdi dir=\"ltr\">(Topic 6, Deadlock Prevention)</bdi>."
    ],
    [
     "الـ Prevention بيقيّد طريقة الطلب وبيقلل الـ resource utilization؛ والمحاضرة بتقول إن أغلب الأنظمة، ومنها UNIX، ببساطة بتتجاهل الـ deadlocks <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "الـ Avoidance محتاج أقصى طلب لكل process من الأول، وsafety check مع كل request، وده مكلّف أوي على الـ OSs العامة؛ الـ UNIX بيتجاهل المشكلة <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "صح. المحاضرة بتذكر الجملة دي:<span class=\"ltr\">«ignore the problem and pretend that deadlocks never occur in the system»</span>على إنها اللي بتستخدمه أغلب الـ operating systems، ومنها UNIX <bdi dir=\"ltr\">(Topic 6, Methods for Handling Deadlocks)</bdi>.",
     "إنك تشغّل الـ detection كل millisecond هيضيّع CPU time رهيب؛ الـ detection بيتشغّل كل فين وفين، وأغلب الـ OSs (UNIX) بتتجاهل الـ deadlocks أصلًا <bdi dir=\"ltr\">(Topic 6)</bdi>."
    ],
    [
     "ده للـ avoidance مع كذا instance.",
     "صح. الـ cycle معناها deadlock؛ والـ detection بياخد <bdi dir=\"ltr\">O(n²)</bdi>.",
     "الـ page table بتربط الـ pages بالـ frames في الـ memory management (Topic 4)؛ ملهاش أي علاقة بمين مستني مين <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "الـ Need matrix تبع الـ banker's algorithm للـ multiple instances؛ مع الـ single instances الـ detection بيستخدم wait-for graph <bdi dir=\"ltr\">(Topic 6)</bdi>."
    ],
    [
     "صح. الـ slide بتذكر عيوب الطريقة دي لمنع الـ hold-and-wait، وهما الـ low resource utilization (الـ resources بتتمسك بدري أوي قبل ما تتستخدم) والـ possible starvation <bdi dir=\"ltr\">(Topic 6, Deadlock Prevention)</bdi>.",
     "الـ Circular wait ده شرط deadlock تاني منفصل، والـ race conditions بتيجي من shared data مش متزامنة؛ العيوب المذكورة هي low utilization والـ starvation <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "الـ External fragmentation دي مشكلة في الـ memory allocation (Topic 4)، مش تمن إنك تطلب كل الـ resources في الأول <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "لأ، فيه عيوب: المحاضرة بتذكر low resource utilization وpossible starvation <bdi dir=\"ltr\">(Topic 6)</bdi>."
    ],
    [
     "اختبار الـ initialization على الـ Allocation مش الـ Request، يعني <bdi dir=\"ltr\">Finish[i] = true</bdi> لو <bdi dir=\"ltr\">Allocation_i = 0</bdi>؛ أما <bdi dir=\"ltr\">Request_i ≤ Work</bdi> فده بيتشيك عليه بعدين جوه الـ loop <bdi dir=\"ltr\">(Topic 6, Detection Algorithm)</bdi>.",
     "صح. الـ process اللي مش ماسكة حاجة ماينفعش تبقى جزء من deadlock.",
     "الـ Need ≤ Available ده اختبار الـ safety بتاع الـ banker's؛ الـ detection algorithm بيقارن Request_i ≤ Work جوه الـ loop، مش وقت الـ initialization <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "الـ <bdi dir=\"ltr\">Finish[i]</bdi> ماينفعش تبدأ true على طول، وإلا عمرك ما هتلاقي حد في deadlock؛ هي بتبدأ false لكل process عندها <bdi dir=\"ltr\">Allocation_i&nbsp;≠&nbsp;0</bdi> <bdi dir=\"ltr\">(Topic 6)</bdi>."
    ],
    [
     "اختيار الـ victim بأقل تكلفة ده واحد من الـ 3 issues اللي المحاضرة بتذكرها للـ recovery بالـ resource preemption <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "الـ Rollback، يعني ترجّع الـ process لـ safe state معينة وتعيد تشغيلها، ده واحد من الـ preemption issues المذكورة <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "الـ Starvation issue مذكورة: ممكن نفس الـ process تتختار victim كل مرة، فعدد الـ rollbacks بيدخل في حساب الـ cost <bdi dir=\"ltr\">(Topic 6)</bdi>.",
     "الاختيار الصح. الـ Compaction مفهوم من الـ memory management."
    ]
   ],
   "extra": [
    [
     "ده بيجمع الـ Allocation على الـ Max، والصح هو <bdi dir=\"ltr\">Need = Max − Allocation</bdi>.",
     "صح <bdi dir=\"ltr\">(Topic 6, Banker's Algorithm)</bdi>. الـ Need بيساوي Max − Allocation، فللـ P2:<span class=\"ltr\">(4, 1, 3) − (0, 1, 1) = (4, 0, 2)</span>",
     "ده الـ Max بتاع P2. هي ماسكة أصلًا (0, 1, 1)، ولازم يتطرح.",
     "الطرح معكوس (Allocation − Max)."
    ],
    [
     "ده مجموع columns الـ Allocation. والـ Available بيساوي الـ Total ناقص المجموع ده.",
     "دي الإجماليات؛ فيه instances متخصصة أصلًا.",
     "صح <bdi dir=\"ltr\">(Topic 6)</bdi>. مجموع أعمدة الـ Allocation هو:<span class=\"ltr\">(1+2+0+1, 0+1+1+1, 1+0+1+0) = (4, 3, 2)</span>فالـ Available بيساوي:<span class=\"ltr\">(6, 4, 5) − (4, 3, 2) = (2, 1, 3)</span>",
     "الـ <bdi dir=\"ltr\">(2,&nbsp;2,&nbsp;1)</bdi> دي الـ Need بتاع P0، يعني:<span class=\"ltr\">(3, 2, 2) − (1, 0, 1)</span>والـ Available هو الـ Total ناقص كل الـ allocations <bdi dir=\"ltr\">(Topic 6)</bdi>، يعني:<span class=\"ltr\">(6, 4, 5) − (4, 3, 2) = (2, 1, 3)</span>"
    ],
    [
     "الـ P0 ماينفعش تبدأ: محتاجة 2 من B والمتاح 1 بس.",
     "الـ P2 ماينفعش تبدأ: محتاجة 4 من A والمتاح 2 بس.",
     "الـ P3 ماينفعش تبدأ: محتاجة 2 من B والمتاح 1 بس.",
     "صح. الـ Work بيمشي كده:<span class=\"ltr\">P1 → (4, 2, 3), P2 → (4, 3, 4), P3 → (5, 4, 4), P0 → (6, 4, 5)</span>الكل خلص، فالـ state safe."
    ],
    [
     "الشروط دي بتعدّي، بس الـ state المفترضة لازم تبقى safe كمان، وهي مش safe.",
     "الـ Request (1, 1, 0) ≤ Need (2, 2, 1)، فمش بيعدّي الـ claim.",
     "صح. نفترض إن الـ Available بقى <bdi dir=\"ltr\">(1,&nbsp;0,&nbsp;3)</bdi>، والـ Need بتاع P0 بقى <bdi dir=\"ltr\">(1,&nbsp;1,&nbsp;1)</bdi>. ولما <bdi dir=\"ltr\">B&nbsp;=&nbsp;0</bdi>، مفيش process تقدر تخلص (P0 وP1 وP3 كلهم محتاجين B؛ والـ P2 محتاجة 4 A)، فالـ state القديمة بترجع وP0 بتستنى.",
     "الـ Safety لازم تتشيك على الـ state الجديدة بعد الـ allocation المفترض، مش القديمة."
    ],
    [
     "صح. الـ P2 مش طالبة حاجة، فالـ Work يبقى (1, 1). وبعدين:<span class=\"ltr\">P0 (0, 1) ✓ → (2, 1); P1 (1, 0) ✓ → (3, 2)</span>وكل الـ Finish بقت true.",
     "كانوا هيتزنقوا بس لو P2 عمرها ما سابت الـ resources بتاعتها؛ الـ request بتاع P2 هو (0, 0)، فهي بتخلص الأول.",
     "إن الـ <bdi dir=\"ltr\">Available&nbsp;=&nbsp;0</bdi> مش معناه deadlock: الـ process اللي <bdi dir=\"ltr\">Request&nbsp;≤&nbsp;Work</bdi> بتاعها (P2) لسه تقدر تخلص وتسيب.",
     "الـ P2 مش محتاجة حاجة زيادة، فهي أول واحدة تخلص."
    ],
    [
     "ده بس لو فيه instance واحد لكل resource type. مع كذا instance الـ cycle معناها احتمال بس (مثال الـ <bdi dir=\"ltr\">P2/P4</bdi> في المحاضرة).",
     "صح. الـ cycle مع كذا instance لكل نوع معناها إن الـ deadlock ممكن بس؛ زي إن P2 وP4 يقدروا يسيبوا ويكسروا الـ cycle."
    ],
    [
     "لأن:<span class=\"ltr\">F(tape) = 1 &lt; 5</span>والطلبات لازم تبقى بترتيب تصاعدي، فماينفعش تطلب الـ tape وهي ماسكة الـ disk.",
     "جزء الـ tape لسه بيكسر الترتيب التصاعدي.",
     "كده الـ circular wait مش هيتمنع. الطلبات لازم تمشي على الـ total ordering.",
     "صح. الـ <bdi dir=\"ltr\">F(printer) = 12</bdi> أكبر من <bdi dir=\"ltr\">F(disk) = 5</bdi>، فالطلب بترتيب الـ enumeration التصاعدي."
    ],
    [
     "صح. المحاضرة بتحصر الطريقة دي في الـ resources دي.",
     "إنك تاخد printer في نص الـ job ماينفعش يترجع بشكل نضيف؛ الـ state بتاعته مش سهل تتحفظ.",
     "الـ Read-only files ينفع تتشارك، وده تبع الـ mutual exclusion، مش الـ preemption.",
     "المحاضرة بتحصرها في الـ resources اللي الـ state بتاعتها ينفع تتحفظ وترجع."
    ],
    [
     "صح. المحاضرة بتدّي <bdi dir=\"ltr\">O(n²)</bdi> لاكتشاف الـ cycle في الـ wait-for graph (instance واحد لكل resource type).",
     "المحاضرة بتقول إن اكتشاف الـ cycle محتاج <bdi dir=\"ltr\">O(n²)&nbsp;operations</bdi> لـ n vertices."
    ],
    [
     "ده الـ recovery بالـ process termination، مش حل لـ starvation الـ victim.",
     "الـ Rollback مسألة منفصلة؛ مابيمنعش إن نفس الـ victim يتختار تاني.",
     "صح. حساب عدد الـ rollbacks في الـ cost بيمنع نفس الـ process من الـ starvation.",
     "الـ Aging هو حل الـ starvation في الـ CPU scheduling (Lecture 3)، مش الحل اللي اتقال لاختيار الـ victim."
    ]
   ]
  },
  "7": {
   "notes": [
    {
     "h": "مفهوم الـ File، الـ attributes والـ operations",
     "pts": [
      "الـ file هو <b>contiguous logical address space</b>.<br>• أنواعه: <b>data</b> (numeric و character و binary) و<b>program</b>.<br>• المحتوى بيحدده اللي عمل الـ file، زي الـ text file والـ source file والـ executable file وغيرهم.",
      "الـ <b>Attributes</b>:<br>• الـ <b>Name</b>: المعلومة الوحيدة اللي بتتحفظ بشكل البني آدم يقدر يقراه.<br>• الـ <b>Identifier</b>: هو tag أو رقم مميز جوة الـ file system.<br>• الـ <b>Type</b>.<br>• الـ <b>Location</b>: هو pointer لمكان الـ file على الجهاز.<br>• الـ <b>Size</b>.<br>• الـ <b>Protection</b>: مين يقدر يقرا ويكتب وينفذ.<br>• الـ <b>Time والـ date والـ user identification</b>: للـ protection والـ security ومتابعة الاستخدام.<br>والـ extended attributes فيها حاجات زي الـ file checksum.",
      "المعلومات عن الـ files بتتحفظ في الـ <b>directory structure</b>، اللي متخزن على الـ disk.",
      "الـ <b>Operations</b>:<br>• الـ create.<br>• الـ write عند الـ write pointer.<br>• الـ read عند الـ read pointer.<br>• الـ reposition جوة الـ file (<b>seek</b>).<br>• الـ delete والـ truncate.<br>• الـ <b><bdi dir=\"ltr\">open(Fi)</bdi></b>: دوّر في الـ directory على الـ disk على الـ entry Fi وانقل محتواه للـ memory.<br>• الـ <b><bdi dir=\"ltr\">close(Fi)</bdi></b>: انقل محتوى الـ entry Fi اللي في الـ memory ورجّعه للـ directory على الـ disk.",
      "<b>خريطة الشابتر</b> (سلايد 1، مفيدة تبدأ بيها أي سؤال مقالي): الـ <b>File-System Interface</b> = الـ file concept، والـ access methods، والـ directory structure، والـ file sharing، والـ protection. والـ <b>File-System Implementation</b> = الـ file-system structure، والـ directory implementation، والـ allocation methods.",
      "مثال سلايد 4: شباك الـ <b>Properties</b> بتاع أي file في الـ Windows بيعرض الـ attributes دي: الـ type، والـ location، والـ size (والـ size on disk)، ووقت الـ created والـ modified والـ accessed، وحاجات زي read-only وhidden."
     ],
     "figH": {
      "os-file-open": "الـ file operations: الـ open والـ close بينقلوا الـ directory entry بين الـ disk والـ memory إزاي"
     }
    },
    {
     "h": "الـ Open files، أنواع الـ files وهيكل الـ file",
     "pts": [
      "الداتا المطلوبة عشان ندير الـ open files: الـ <b>open-file table</b> (بتتابع الـ files المفتوحة)؛ الـ <b>file pointer</b> (آخر مكان <bdi dir=\"ltr\">read/write</bdi>، لكل process)؛ الـ <b>file-open count</b> (عدد مرات فتح الـ file، عشان الـ entry بتاعه يتشال لما آخر process تقفله)؛ الـ <b>access rights</b> (معلومات الـ access-mode لكل process).",
      "أنواع الـ files حسب الـ extension:<br>• الـ executable زي exe و com و bin أو من غير extension: برنامج machine language جاهز يشتغل.<br>• الـ object زي obj و o: متعمله compile، machine language، بس مش linked.<br>• الـ source code زي c و cc و java و pas و asm و a: كود بلغات مختلفة.<br>• الـ batch زي bat و sh: أوامر للـ command interpreter.<br>• الـ text زي txt و doc: داتا نصية ومستندات.<br>• الـ word processor زي wp و tex و rtf و doc: فورمات الـ word processors المختلفة.<br>• الـ library زي lib و a و so و dll: مكتبات routines للمبرمجين.<br>• الـ print or view زي ps و pdf و jpg: file (ASCII أو binary) بفورمات للطباعة أو العرض.<br>• الـ archive زي arc و zip و tar: files مرتبطة متجمعة في file واحد، وساعات مضغوطة، للأرشفة أو التخزين.<br>• الـ multimedia زي mpeg و mov و rm و mp3 و avi: binary file فيه audio أو A/V.",
      "الـ <b>File structure</b>:<br>• مفيش structure (none)، يعني سلسلة words أو bytes.<br>• الـ simple record structure، زي الـ lines أو الـ fixed length أو الـ variable length.<br>• الـ complex structures، زي الـ formatted document أو الـ relocatable load file.<br>واللي بيحدده يا الـ <b>operating system</b> يا الـ <b>program</b>.",
      "الـ <b>Open-file locking</b> (سؤال المراجعة رقم 3؛ مفيش سلايد شارحه، فده من الكتاب): بعض الـ OSs والـ network file systems بتخلّي الـ process تعمل <b>lock</b> على file مفتوح (أو جزء منه) عشان تمنع processes تانية تدخل عليه في نفس الوقت، وده بيمنع إن الداتا تبوظ لو برنامجين كتبوا في نفس المكان. الـ <b>shared lock</b> ممكن كذا process ياخدوه مع بعض (زي الـ reader lock: كتير يقروا)، والـ <b>exclusive lock</b> process واحدة بس تمسكه (زي الـ writer lock). والباقيين يستنوا لحد ما الـ lock يتفك. الـ <b>Mandatory</b> locking: الـ OS بيفرض الـ lock على كل access (الـ Windows). الـ <b>Advisory</b> locking: الـ processes هي اللي لازم تتشيك على الـ lock بنفسها والـ OS مش بيمنعها (الـ UNIX)."
     ],
     "figH": {
      "os-open-count": "الـ open files: الـ open-file table والـ file-open count والـ file pointer بتاع كل process"
     }
    },
    {
     "h": "الـ Access methods",
     "pts": [
      "الـ <b>Sequential access</b> ماشي على موديل الـ tape (البداية، والمكان الحالي، والنهاية).<br>• الـ operations هي read next و write next و reset.<br>• مفيش read بعد آخر write (rewrite).<br>• في رسمة السلايد: الـ <b>read or write</b> بيحرّك الـ current position لقدام، والـ <b>rewind</b> (reset) بيرجّعه للبداية.",
      "الـ <b>Direct access</b>: الـ file عبارة عن logical records ثابتة الطول.<br>• الـ operations هي read n و write n و position to n و read next و write next و rewrite n.<br>• الـ <b>n</b> هنا هو الـ <b>relative block number</b>.<br>• الـ relative block numbers بتخلي الـ OS يقرر الـ file يتحط فين.",
      "محاكاة الـ sequential access على direct-access file بـ current position <b>cp</b>:<span class=\"ltr\">reset → cp = 0</span><span class=\"ltr\">read next → read cp; cp = cp + 1</span><span class=\"ltr\">write next → write cp; cp = cp + 1</span>"
     ],
     "figH": {
      "os-access-methods": "الـ access methods: الـ sequential والـ direct، والـ sequential متعمل على direct access"
     }
    },
    {
     "h": "الـ Directory structure",
     "pts": [
      "الـ directory مجموعة nodes فيها معلومات عن كل الـ files. <b>الـ directory structure والـ files الاتنين موجودين على الـ disk.</b>",
      "الـ operations هي الـ search عن file، والـ create file، والـ delete file، والـ list directory، والـ rename file، والـ <b>traverse</b> للـ file system (يعني تعدّي على كل directory وكل file جوه الـ directory structure).",
      "أهداف التنظيم: الـ <b>Efficiency</b> (تلاقي الـ file بسرعة)؛ الـ <b>Naming</b> (مريح للـ users: اتنين users ممكن يستخدموا نفس الاسم لـ files مختلفة، والـ file الواحد ممكن يبقى ليه كذا اسم)؛ الـ <b>Grouping</b> (تجميع منطقي حسب الخصائص، زي كل برامج الـ Java، كل الـ games).",
      "الـ <b>Tree-structured</b>:<br>• الـ search efficient، وفيه إمكانية grouping.<br>• فيه current (working) directory، زي:<pre>cd /spell/mail/prog\ntype list</pre>وبعد الـ cd، الـ <code>type list</code> بيستخدم الاسم النسبي list، يعني /spell/mail/prog/list.<br>• الـ path names يا absolute يا relative.<br>• الـ files والـ subdirectories الجديدة بتتعمل في الـ current directory بالأوامر دي:<pre>rm &lt;file-name&gt;\nmkdir &lt;dir-name&gt;</pre>• زي لما تكون في <bdi dir=\"ltr\">/mail</bdi> وتعمل:<pre>mkdir count</pre>• مسح \"mail\" بيمسح الـ subtree كله اللي جذره mail.",
      "مصطلحات: في الـ <b>two-level directory</b> كل user ليه <b>UFD (user file directory)</b>، وكل الـ UFDs تحت الـ <b>MFD (master file directory)</b>. الـ Single-level: directory واحد لكل الـ users → <b>naming problem</b> (كل الأسامي لازم تبقى unique) و<b>grouping problem</b>. الـ Two-level: directory منفصل لكل user → نفس الاسم ينفع لـ users مختلفين، والـ search efficient، بس مفيش grouping؛ والـ file بيتسمّى بـ <b>path name</b>."
     ],
     "figH": {
      "os-dir-structures": "أنواع الـ directory structure: الـ single-level والـ two-level والـ tree"
     }
    },
    {
     "h": "الـ File sharing والـ protection",
     "pts": [
      "المشاركة في الـ multi-user systems حاجة مرغوبة وممكن تتعمل عن طريق <b>protection scheme</b>. في الـ distributed systems الـ files بتتشارك على network؛ والـ <b>NFS (Network File System)</b> طريقة مشهورة للـ distributed file-sharing.",
      "الـ <b>User IDs</b> بتعرّف الـ users، فينفع نحط permissions لكل user؛ الـ <b>group IDs</b> بتحط الـ users في groups ليها group access rights. كل file أو directory ليه <b>owner</b> و<b>group</b>.",
      "الـ <bdi dir=\"ltr\">owner/creator</bdi> بيتحكم في <b>إيه اللي يتعمل ومين يعمله</b>. وأنواع الـ access هي <b>read و write و execute و append و delete و list</b>.",
      "في <bdi dir=\"ltr\">UNIX/Linux</bdi>، الـ modes هي read و write و execute لـ 3 classes هما <b>owner</b> و<b>group</b> و<b>public</b>.<br>مثال:<span class=\"ltr\">owner 7 = RWX 111</span><span class=\"ltr\">group 6 = RW- 110</span><span class=\"ltr\">public 1 = --X 001</span>يعني الأمر:<pre>chmod 761 game</pre>اطلب من الـ manager يعمل group (زي G) ويضيف الـ users، وبعدين ظبط الـ access بتاع الـ file.<br>والـ Windows بيستخدم access-control lists، زي الـ full control والـ modify والـ read &amp; execute والـ read والـ write.<br>وفي شاشة الـ Windows 7 اللي في السلايد، كل <b>user أو group</b> (زي SYSTEM وAdministrators وGuest) ليه entry خاصة بيه، وكل permission (ومعاهم الـ <b>special permissions</b>) بيتظبط <b>Allow</b> أو <b>Deny</b>."
     ],
     "figH": {
      "os-chmod": "الـ protection في الـ UNIX/Linux: الـ read والـ write والـ execute للـ owner والـ group والـ public"
     }
    },
    {
     "h": "تنفيذ الـ File-system: الهيكل وتنفيذ الـ directory",
     "pts": [
      "الـ <b>file</b> وحدة تخزين منطقية، مجموعة معلومات مرتبطة ببعض.<br>• الـ file system موجود على الـ secondary storage (disks).<br>• بيوفر الـ user interface للـ storage، يعني mapping من الـ logical للـ physical.<br>• وبيوفر access efficient ومريح، يعني store و locate و retrieve.",
      "الـ Disks بتوفر in-place rewrite وrandom access؛ والـ <bdi dir=\"ltr\">I/O</bdi> بيتعمل في <b>blocks of sectors</b> (غالبًا 512 bytes).",
      "الـ <b>File control block (FCB)</b>: ده storage structure فيه معلومات عن الـ file. الـ <b>device driver</b> بيتحكم في الجهاز الـ physical.",
      "الـ <b>Linear list</b> فيها أسامي الـ files مع pointers للـ data blocks: سهلة في البرمجة بس بتاخد وقت (linear search)؛ ممكن نخليها sorted بـ linked list أو B+ tree.",
      "الـ <b>Hash table</b> هي linear list ومعاها hash structure، وده بيقلل وقت الـ search في الـ directory.<br>• فيه <b>collisions</b>، يعني اسمين بيروحوا لنفس المكان بعد الـ hash.<br>• كويسة بس لو الـ entries ثابتة الحجم، أو استخدم الـ chained-overflow method."
     ],
     "figH": {
      "os-dir-impl": "تنفيذ الـ directory: الـ search في linear list مقارنةً بالـ hash table"
     }
    },
    {
     "h": "الـ Allocation methods: الـ contiguous والـ linked والـ FAT والـ indexed",
     "pts": [
      "الـ allocation method هي إزاي الـ disk blocks بتتخصص للـ files، وأنواعها <b>contiguous و linked و indexed</b>.",
      "الـ <b>Contiguous</b>: كل file بياخد مجموعة blocks ورا بعض.<br>• أحسن performance في أغلب الحالات.<br>• بسيط، لأننا محتاجين بس <b>الـ starting block والـ length</b>.<br>• مثال directory (الـ start والـ length):<span class=\"ltr\">count 0/2, tr 14/3, mail 19/6, list 28/4, f 6/2</span>• المشاكل: إيجاد مساحة، ومعرفة حجم الـ file مقدمًا، والـ <b>external fragmentation</b>، والحاجة لـ compaction سواء off-line أو on-line.",
      "الـ <b>Linked</b>: كل file عبارة عن linked list من blocks متفرقة في أي حتة على الـ disk.<br>• كل block فيه pointer للي بعده، والـ file بيخلص عند null pointer.<br>• لما الـ file يحتاج block جديد بننادي الـ <b>free-space management system</b>.<br>• الـ directory فيه البداية والنهاية، زي jeep اللي بيبدأ (start) عند 9 وبيخلص (end) عند 25، والـ chain بتاعته:<span class=\"ltr\">9 → 16 → 1 → 10 → 25</span><b>المميزات</b>: مفيش external fragmentation، ومفيش compaction، ومش محتاج تعلن الحجم وقت الإنشاء.<br><b>العيوب</b>: الـ reliability (الـ pointers ممكن تضيع أو تبوظ)؛ والوصول لـ block ممكن ياخد <bdi dir=\"ltr\">I/Os</bdi> و seeks كتير (مفيش direct access efficient)؛ ومحتاجين مساحة للـ pointers.",
      "الـ <b>FAT (File-Allocation Table)</b>: نوع من الـ linked allocation بيحط الـ links في table في أول الـ volume.<br>الـ directory entry \"test\" فيه start block 217، والسلسلة:<span class=\"ltr\">FAT[217] = 618, FAT[618] = 339</span>والـ 339 هو <b>آخر block</b>: الـ entry بتاعته فيها علامة نهاية الـ file (فاضية في السلايد، وإحنا بنكتبها <bdi dir=\"ltr\">−1</bdi> زي الـ <bdi dir=\"ltr\">−1</bdi> اللي بتنهي chain الـ jeep). والـ <bdi dir=\"ltr\">−1</bdi> اللي تحت في الرسمة دي جزء من اسم الصف <b><bdi dir=\"ltr\">no. of disk blocks − 1</bdi></b>: يعني الـ FAT فيه entry لكل disk block، مترقمة من 0 لـ (عدد الـ disk blocks − 1).",
      "الـ <b>Indexed</b>: كل file ليه <b><bdi dir=\"ltr\">index block(s)</bdi></b> خاص بيه فيه pointers للـ data blocks بتاعته، زي الـ index block 19 بتاع jeep اللي فيه:<span class=\"ltr\">9, 16, 1, 10, 25, −1, …</span>• بيدعم <b>random (direct) access</b> و dynamic access <b>من غير external fragmentation</b>، بس فيه <b>overhead الـ index block</b>.<br>• لو الـ file أقصاه 256 KB والـ blocks حجمها 512 byte، يبقى عندنا 512 block، ومحتاجين <b>index block واحد</b> بس.<br>• (السلايد بيقول bytes، والكتاب بيحسبها بالـ <b>words</b>: 512 pointer كل واحد word بيملوا block واحد حجمه 512 word.)<br>• لو طول الـ file مش محدود (والـ block حجمه 512 words) استخدم <b>linked scheme</b>: اربط blocks الـ index table ببعض، من غير حد للحجم."
     ],
     "figH": {
      "os-fat": "الـ FAT: بنمشي ورا الـ file اللي اسمه test في الـ File-Allocation Table",
      "os-alloc-methods": "الـ allocation methods: الـ contiguous والـ linked والـ indexed على نفس الـ disk"
     }
    }
   ],
   "cards": [
    "الـ Contiguous logical address space؛ مجموعة معلومات مرتبطة ليها اسم على الـ secondary storage.",
    "الـ name والـ identifier والـ type والـ location والـ size والـ protection والـ <bdi dir=\"ltr\">time/date/user identification</bdi>.",
    "الـ Name.",
    "الـ Open: دوّر في الـ directory وانقل الـ entry Fi للـ memory.<br>الـ Close: رجّعه للـ directory على الـ disk.",
    "الـ open-file table والـ file pointer والـ file-open count والـ access rights.",
    "الـ sequential فيه <bdi dir=\"ltr\">read/write&nbsp;next</bdi> و reset.<br>الـ direct فيه read n و write n بالـ relative block number.",
    "الـ efficiency والـ naming والـ grouping.",
    "مشكلة الـ naming (أسامي unique) ومشكلة الـ grouping.",
    "فيه directory منفصل لكل user؛ نفس الأسامي مسموحة؛ الـ search efficient؛ مفيش grouping.",
    "الـ Owner واخد RWX (7)، والـ group واخد RW (6)، والـ public واخد X (1).",
    "الـ read والـ write والـ execute والـ append والـ delete والـ list.",
    "هو storage structure فيه معلومات عن الـ file.",
    "الـ Collisions؛ محتاج entries ثابتة الحجم أو chained overflow.",
    "الـ contiguous والـ linked والـ indexed.",
    "الـ External fragmentation؛ لازم تعرف حجم الـ file؛ إيجاد مساحة.",
    "المميزات: مفيش external fragmentation، ومش محتاج تعرف الحجم.<br>العيوب: الـ reliability، والـ access بطيء، ومحتاج مساحة للـ pointers.",
    "الـ Linked allocation والـ links بتاعة الـ block اللي بعده محفوظة في table (الـ <bdi dir=\"ltr\">−1</bdi> معناه نهاية الـ file).",
    "كل file ليه index block فيه pointers، وبيدّي random access، ومفيش external fragmentation، بس فيه overhead للـ index."
   ],
   "qa": [
    "الـ Name (المعلومة الوحيدة اللي البني آدم يقدر يقراها)، الـ identifier (رقم مميز جوة الـ file system)، الـ type، الـ location (pointer لمكان الجهاز)، الـ size، الـ protection (مين يقدر يقرا أو يكتب أو ينفذ)، والـ time والـ date والـ user identification (للـ protection والـ security ومتابعة الاستخدام). وبيتحفظوا في الـ directory structure على الـ disk.",
    "الـ operations:<br>• الـ create.<br>• الـ write عند الـ write pointer.<br>• الـ read عند الـ read pointer.<br>• الـ reposition جوة الـ file (seek).<br>• الـ delete والـ truncate.<br>• الـ <bdi dir=\"ltr\">open(Fi)</bdi>: دوّر في الـ directory على الـ disk وانقل الـ entry للـ memory.<br>• الـ <bdi dir=\"ltr\">close(Fi)</bdi>: رجّع الـ entry للـ directory على الـ disk.",
    "الـ single-level فيه directory واحد لكل الـ users. بسيط، بس فيه مشكلة naming (كل أسامي الـ files لازم تبقى unique) ومشكلة grouping.<br>الـ two-level فيه directory منفصل لكل user. الـ users المختلفين يقدروا يستخدموا نفس اسم الـ file (الـ path name هو اللي بيحدد الـ file) والـ search efficient، بس لسه مفيش إمكانية grouping.",
    "الـ Linked: كل file عبارة عن linked list من disk blocks ممكن تبقى متفرقة في أي حتة. كل block بيشاور على اللي بعده، والـ directory فيه أول (وآخر) block، والـ file بيخلص عند null pointer. مافيهوش external fragmentation، ومش محتاج compaction ولا حجم معلن، بس مش reliable لو pointer ضاع، والـ direct access بطيء (<bdi dir=\"ltr\">I/Os</bdi> وseeks كتير)، والـ pointers بتاخد مساحة. الـ FAT نوع منه والـ links محفوظة في table. الـ Indexed: كل file ليه index block خاص بيه فيه pointers لكل الـ data blocks بتاعته، والـ directory بيشاور على الـ index block. بيدعم random access من غير external fragmentation، بس كل file عليه overhead الـ index block. الـ files الكبيرة بتستخدم linked scheme من الـ index blocks.",
    "كل file بياخد مجموعة disk blocks ورا بعض، والـ directory بيخزن بس الـ starting block والـ length. بسيط وبيدّي أحسن performance (sequential وdirect access سريعين). مشاكله: إيجاد مساحة لـ file جديد، معرفة حجم الـ file مقدمًا، والـ external fragmentation، اللي محتاجة compaction يا off-line يا on-line.",
    "بعض الـ OSs والـ network file systems بتخلّي الـ process تعمل lock على file مفتوح (أو جزء منه) عشان processes تانية ماتدخلش عليه في نفس الوقت، وده بيمنع إن الداتا تبوظ. الـ shared lock ممكن كذا process ياخدوه مع بعض (زي الـ reader lock)، والـ exclusive lock واحدة بس (زي الـ writer lock)، والباقي يستنى لحد ما يتفك. الـ Mandatory: الـ OS بيفرضه (الـ Windows). الـ Advisory: الـ processes تتشيك بنفسها (الـ UNIX). (سؤال مراجعة في Topic 7؛ مفيش سلايد شارحه، فده من الكتاب.)",
    "الـ Sequential access (موديل الـ tape): read next و write next و reset، ومفيش read بعد آخر write؛ الـ read أو الـ write بيمشّي المكان الحالي لقدام والـ rewind بيرجّعه للأول. الـ Direct access: الـ file عبارة عن records طولها ثابت: read n و write n و position to n و read next و write next و rewrite n، والـ n هو الـ relative block number. وممكن نعمل sequential على direct بالـ cp: reset → cp = 0؛ read next → read cp وبعدين cp = cp + 1؛ write next → write cp وبعدين cp = cp + 1."
   ],
   "quiz": [
    [
     "الـ identifier ده tag فريد (رقم) بيعرّف الـ file جوه الـ file system، فهو مش في صورة يقدر البني آدم يقراها <bdi dir=\"ltr\">(Topic 7, File Attributes)</bdi>.",
     "صح. في لستة الـ file attributes في المحاضرة، الـ name هو المعلومة الوحيدة اللي متخزنة في صورة human-readable؛ أما الـ identifier والـ location وغيرهم فدول للـ system <bdi dir=\"ltr\">(Topic 7, File Attributes)</bdi>.",
     "الـ location ده pointer لمكان الـ file على الـ device، معمول للـ system، مش اسم البني آدم يقراه <bdi dir=\"ltr\">(Topic 7)</bdi>.",
     "الـ protection دي معلومات access-control (مين يقدر يعمل read وwrite وexecute)، مش الـ attribute اللي بيتقري؛ ده الـ name <bdi dir=\"ltr\">(Topic 7)</bdi>."
    ],
    [
     "صح. الـ files محتاجة blocks ورا بعض.",
     "الـ Linked allocation مافيهوش external fragmentation: كل block بيشاور على اللي بعده، فأي free block في أي حتة على الـ disk ينفع يتستخدم <bdi dir=\"ltr\">(Topic 7, Linked Allocation)</bdi>.",
     "الـ Indexed allocation بيدّي dynamic access من غير external fragmentation؛ التمن بتاعه هو الـ overhead بتاع الـ index block <bdi dir=\"ltr\">(Topic 7, Indexed Allocation)</bdi>.",
     "الـ FAT ده نوع من الـ linked allocation (الـ links للـ block اللي بعده متخزنة في table)، فالـ blocks ممكن تبقى متفرقة ومفيش external fragmentation <bdi dir=\"ltr\">(Topic 7)</bdi>."
    ],
    [
     "دي مشاكل الـ contiguous allocation؛ المحاضرة بتعدّ «no external fragmentation, no compaction» كـ advantages للـ linked allocation <bdi dir=\"ltr\">(Topic 7)</bdi>.",
     "صح. الـ slide بتعدّ عيوب الـ linked allocation: الـ pointers ممكن تضيع أو تبوظ، والوصول لـ block ممكن ياخد <bdi dir=\"ltr\">I/Os</bdi> وseeks كتير، ومحتاجين مساحة للـ pointers <bdi dir=\"ltr\">(Topic 7, Linked Allocation)</bdi>.",
     "إنك تحدد الحجم من الأول دي مشكلة الـ contiguous allocation؛ الـ linked allocation بيعدّ «no need to declare file size at creation» كـ advantage <bdi dir=\"ltr\">(Topic 7)</bdi>.",
     "الـ overhead بتاع الـ index block ده تمن الـ indexed allocation؛ الـ linked allocation بدل كده بيحط pointer جوه كل data block <bdi dir=\"ltr\">(Topic 7)</bdi>."
    ],
    [
     "الـ free block بيتعلّم بـ 0 في الـ FAT؛ أما الـ <bdi dir=\"ltr\">−1</bdi> فهو علامة نهاية الـ file، يعني block 339 هو آخر block في الـ file <bdi dir=\"ltr\">(Topic 7, File-Allocation Table)</bdi>.",
     "صح. كل entry في الـ FAT فيها رقم الـ block اللي بعده في الـ file؛ والسلسلة اللي بتبدأ من الـ start block (217 في المثال) بتخلص عند entry قيمتها <bdi dir=\"ltr\">−1</bdi>، يعني block 339 هو آخر block <bdi dir=\"ltr\">(Topic 7, File-Allocation Table)</bdi>.",
     "الـ <bdi dir=\"ltr\">−1</bdi> مش بيعلّم bad block؛ في مثال الـ FAT بتاع المحاضرة هو علامة نهاية الـ file في آخر السلسلة <bdi dir=\"ltr\">(Topic 7)</bdi>.",
     "البداية في الـ directory entry (217 في المثال)."
    ],
    [
     "الـ read والـ write والـ execute معناها <bdi dir=\"ltr\">7&nbsp;=&nbsp;111</bdi>، وده رقم الـ owner في 761؛ رقم الـ group هو 6 <bdi dir=\"ltr\">(Topic 7, Access Lists and Groups)</bdi>.",
     "صح. الأرقام بالترتيب هي الـ owner والـ group والـ public؛ ورقم الـ group هو 6، يعني 110 بالـ binary، يعني RW-، يعني الـ group يقدر يعمل read وwrite بس مش execute <bdi dir=\"ltr\">(Topic 7, Access Lists and Groups)</bdi>.",
     "الـ execute بس معناها <bdi dir=\"ltr\">1&nbsp;=&nbsp;001</bdi>، وده رقم الـ public (others) في 761؛ ورقم الـ group هو 6، يعني RW- <bdi dir=\"ltr\">(Topic 7)</bdi>.",
     "لو مفيش access خالص يبقى <bdi dir=\"ltr\">0&nbsp;=&nbsp;000</bdi>، ومفيش ولا رقم في 761 بـ 0؛ والـ group واخد <bdi dir=\"ltr\">6&nbsp;=&nbsp;110</bdi>، يعني read و write <bdi dir=\"ltr\">(Topic 7)</bdi>."
    ],
    [
     "صح. لما يبقى فيه directory واحد لكل الـ users، كل الـ files لازم يبقى ليها أسماء unique (مشكلة الـ naming) ومفيش تجميع منطقي للـ files (مشكلة الـ grouping) <bdi dir=\"ltr\">(Topic 7, Single-Level Directory)</bdi>.",
     "المشكلتين اللي في الـ slide هما الـ naming (كل الأسماء unique) والـ grouping (مفيش logical groups)؛ سرعة الـ search مش واحدة منهم <bdi dir=\"ltr\">(Topic 7)</bdi>.",
     "الـ External fragmentation دي مشكلة في الـ disk allocation (الـ contiguous allocation)، مش مشكلة في الـ directory structure <bdi dir=\"ltr\">(Topic 7)</bdi>.",
     "الـ single-level directory مفيهوش path names أصلًا؛ الـ path names بتيجي مع الـ two-level والـ tree-structured directories <bdi dir=\"ltr\">(Topic 7)</bdi>."
    ],
    [
     "بالعكس: لما تعمل hash لاسم الـ file بتوصل للـ entry على طول، وده بيقلّل الـ directory search time مقارنة بالـ linear list <bdi dir=\"ltr\">(Topic 7, Directory Implementation)</bdi>.",
     "صح. الـ hash table اللي فوق الـ linear list بتقلّل الـ directory search time، بس لازم تتعامل مع الـ collisions، لما اسمين files يطلعوا على نفس الـ location <bdi dir=\"ltr\">(Topic 7, Directory Implementation)</bdi>.",
     "الـ hash table بتتحسب من أسماء الـ files، فالأسماء لسه مطلوبة؛ هي بس بتسرّع الوصول ليها <bdi dir=\"ltr\">(Topic 7)</bdi>.",
     "الـ directory implementation ملهوش علاقة بطريقة allocation الـ data blocks؛ الـ entries بس بتشاور على الـ data blocks <bdi dir=\"ltr\">(Topic 7)</bdi>."
    ],
    [
     "الـ Sequential access بيستخدم:<span class=\"ltr\">read next / write next / reset</span>وبيمشي في الـ file بالترتيب، مش برقم block n <bdi dir=\"ltr\">(Topic 7, Access Methods)</bdi>.",
     "صح. الـ Direct access بيتعامل مع الـ file كـ fixed-length logical records بـ operations زي read n وwrite n وposition to n، والـ n هنا relative block number <bdi dir=\"ltr\">(Topic 7, Access Methods)</bdi>.",
     "الـ Indexed-sequential access مش في المحاضرة دي، اللي بتغطي الـ sequential والـ direct access بس؛ والـ <bdi dir=\"ltr\">read&nbsp;n&nbsp;/&nbsp;write&nbsp;n</bdi> ده الـ direct access <bdi dir=\"ltr\">(Topic 7)</bdi>.",
     "الـ Linked ده disk allocation method (كل block بيشاور على اللي بعده)، مش file access method <bdi dir=\"ltr\">(Topic 7)</bdi>."
    ],
    [
     "صح. المحاضرة بتعدّ البيانات اللازمة لإدارة الـ open files: الـ open-file table، والـ file pointer لكل process، والـ file-open count، والـ access rights لكل process <bdi dir=\"ltr\">(Topic 7, Open Files)</bdi>.",
     "الـ page table والـ TLB بيترجموا الـ memory addresses (جزء الـ memory management في Topics <bdi dir=\"ltr\">4–5</bdi>)؛ مش بيتستخدموا لمتابعة الـ open files <bdi dir=\"ltr\">(Topic 7)</bdi>.",
     "الـ segment table بتعمل map للـ segments في الـ memory في الـ segmentation <bdi dir=\"ltr\">(Topic 4)</bdi>؛ أما الـ open files فبتتتابع في الـ open-file table <bdi dir=\"ltr\">(Topic 7)</bdi>.",
     "الـ interrupt vector فيه عناوين الـ interrupt service routines <bdi dir=\"ltr\">(Topic 1)</bdi>؛ ملهوش أي علاقة بالـ open files <bdi dir=\"ltr\">(Topic 7)</bdi>."
    ],
    [
     "صح. لأن:<span class=\"ltr\">256 KB / 512 B = 512 data block</span>والـ pointers بتاعتهم بتكفي في index block واحد.",
     "كنا هنحتاج 2 index blocks لو الـ 512 pointer مكانوش هيكفّوا في block واحد؛ بس المحاضرة بتقول إن 1 index block بس كفاية لـ 256 KB بـ blocks حجمها 512 <bdi dir=\"ltr\">(Topic 7)</bdi>.",
     "الـ 512 ده عدد الـ data blocks (256 KB ÷ 512 B)؛ والـ 512 pointer بتوعهم كلهم بيدخلوا في index block واحد <bdi dir=\"ltr\">(Topic 7)</bdi>.",
     "الـ 256 ده حجم الـ file بالـ KB، مش عدد blocks؛ الـ file فيه 512 data block، وكلهم متعملّهم index بـ index block واحد <bdi dir=\"ltr\">(Topic 7)</bdi>."
    ]
   ],
   "extra": [
    [
     "الـ Read وwrite وexecute يعني <bdi dir=\"ltr\">7&nbsp;=&nbsp;111</bdi>، وده رقم الـ owner في 754؛ رقم الـ group هو <bdi dir=\"ltr\">5&nbsp;=&nbsp;101</bdi> <bdi dir=\"ltr\">(Topic 7)</bdi>.",
     "الـ read بس معناها <bdi dir=\"ltr\">4&nbsp;=&nbsp;100</bdi>، وده رقم الـ public في 754؛ ورقم الـ group هو 5، يعني 101، يعني R-X <bdi dir=\"ltr\">(Topic 7)</bdi>.",
     "صح. في 754 الأرقام بالترتيب هي الـ owner والـ group والـ public؛ والـ group قيمته 5، يعني 101 بالـ binary، يعني R-X، يعني الـ group يقدر يعمل read وexecute بس مش write <bdi dir=\"ltr\">(Topic 7, Access Lists and Groups)</bdi>.",
     "ده كان هيبقى <bdi dir=\"ltr\">6&nbsp;=&nbsp;110</bdi>، بس رقم الـ group هنا 5."
    ],
    [
     "صح. الحساب:<span class=\"ltr\">Owner RW- = 110 = 6</span><span class=\"ltr\">group R-- = 100 = 4</span><span class=\"ltr\">public --- = 000 = 0</span>",
     "الـ <bdi dir=\"ltr\">2&nbsp;=&nbsp;010</bdi> يعني write بس، مش read بس، للـ group.",
     "الأرقام بترتيب الـ owner والـ group والـ public؛ هنا الـ owner والـ group متبدلين.",
     "الـ 7 بيدّي الـ owner execute كمان، والـ 5 بيدّي الـ group execute."
    ],
    [
     "غلط بواحد: الـ blocks هي <bdi dir=\"ltr\">20,&nbsp;21,&nbsp;22,&nbsp;23,&nbsp;24</bdi>، فـ 24 هو الـ block الخامس (الأخير).",
     "ده مكان الـ block جوة الـ file. لازم يتجمع على الـ start block.",
     "الـ 25 بعد نهاية الـ file (start + length).",
     "صح. الـ file واخد <bdi dir=\"ltr\">20–24</bdi>؛ والـ block الرابع هو:<span class=\"ltr\">start + 3 = 23</span>والـ direct access السهل ده هو سبب إن الـ contiguous allocation الـ performance بتاعه كويس."
    ],
    [
     "الـ chain مابتقفش عند 12: الـ <bdi dir=\"ltr\">FAT[12]</bdi> بيشاور على block 3.",
     "صح. امشي ورا الـ links من الـ start block؛ الـ <bdi dir=\"ltr\">−1</bdi> بيعلّم نهاية الـ file عند block 3.",
     "الـ <bdi dir=\"ltr\">−1</bdi> ده علامة نهاية الـ file في الـ FAT، مش رقم block <bdi dir=\"ltr\">(Topic 7)</bdi>، فالـ file فيه 3 blocks بس:<span class=\"ltr\">5 → 12 → 3</span>",
     "الـ FAT نوع من الـ linked allocation؛ الـ blocks ممكن تبقى متفرقة في أي حتة."
    ],
    [
     "بيقرا عند المكان الحالي قبل ما يزوّد الـ cp.",
     "الـ read next كمان بيحرّك الـ position: بيعمل:<span class=\"ltr\">read cp; cp = cp + 1</span>فالـ cp بيبقى 5 <bdi dir=\"ltr\">(Topic 7, Simulation of Sequential Access)</bdi>.",
     "الـ <bdi dir=\"ltr\">cp&nbsp;=&nbsp;0</bdi> ده شغل الـ reset، مش الـ read next.",
     "صح. في محاكاة الـ sequential access، الـ read next معناها:<span class=\"ltr\">read block cp; cp = cp + 1</span>فبيتقري block 4 والـ cp بيبقى 5 <bdi dir=\"ltr\">(Topic 7, Simulation of Sequential Access on Direct-access File)</bdi>."
    ],
    [
     "صح. ده تعريف المحاضرة؛ والـ <bdi dir=\"ltr\">close(F<sub>i</sub>)</bdi> بترجّع الـ entry اللي في الـ memory للـ directory على الـ disk.",
     "الـ open بتجيب الـ directory entry، مش كل داتا الـ file.",
     "إنك ترجّع الـ entry اللي في الـ memory للـ directory structure على الـ disk ده شغل الـ <bdi dir=\"ltr\">close(F<sub>i</sub>)</bdi>، عكس الـ open <bdi dir=\"ltr\">(Topic 7, File Operations)</bdi>.",
     "إنك تعمل file جديد فاضي ده الـ create operation؛ الـ <bdi dir=\"ltr\">open(F<sub>i</sub>)</bdi> بيدوّر على entry موجودة ويجيبها في الـ memory <bdi dir=\"ltr\">(Topic 7)</bdi>."
    ],
    [
     "تسجيل آخر <bdi dir=\"ltr\">read/write&nbsp;location</bdi> لكل process ده شغل الـ file pointer، مش الـ open count <bdi dir=\"ltr\">(Topic 7, Open Files)</bdi>.",
     "الـ access mode لكل process بيتخزن كمعلومات الـ access-rights، مش في الـ file-open count <bdi dir=\"ltr\">(Topic 7, Open Files)</bdi>.",
     "صح. لما العدد يوصل صفر، الـ entry ممكن يتشال من الـ open-file table.",
     "دي معلومات حجم/مكان الـ file، مش داتا الـ open-file."
    ],
    [
     "العكس: الـ naming اتحل والـ grouping لأ.",
     "صح. الـ files بتتعنون كـ <bdi dir=\"ltr\">user/file</bdi>، فالأسامي لازم تبقى unique لكل user بس؛ والـ grouping محتاج tree structure.",
     "الـ user لسه مايقدرش يعمل grouping للـ files بتاعته؛ ده محتاج tree-structured directory.",
     "الـ search بيبقى efficient، ومشكلة الـ naming بين الـ users بتتحل."
    ],
    [
     "صح. المحاضرة بتقول إن مسح \"mail\" بيمسح الـ subtree كله اللي جذره mail.",
     "في مثال الـ tree في المحاضرة، مسح الـ directory بيشيل كل اللي تحته."
    ],
    [
     "معرفة الحجم مقدمًا دي مشكلة الـ contiguous allocation. الـ Linked files بتكبر block block.",
     "صح. الـ Linked allocation مافيهوش external fragmentation، ومش محتاج compaction ومش محتاج الحجم وقت الإنشاء."
    ]
   ]
  },
  "8": {
   "notes": [
    {
     "h": "نظرة عامة والـ <bdi dir=\"ltr\">I/O&nbsp;hardware</bdi>",
     "pts": [
      "إدارة الـ <bdi dir=\"ltr\">I/O</bdi> <b>جزء أساسي</b> من تصميم وتشغيل الـ OS، و<b>جانب مهم من تشغيل الكمبيوتر</b>: الـ <bdi dir=\"ltr\">I/O&nbsp;devices</bdi> مختلفة جدًا عن بعض، فيه طرق كتير للتحكم فيها، الـ performance لازم يتدار، وأنواع أجهزة جديدة بتظهر كتير.",
      "<b>المفاهيم المشتركة</b>: الأجهزة بتتعامل مع الكمبيوتر بـ <b>signals</b> بتعدّي على <b>port</b> و<b>bus</b> و<b>controller</b>. الـ Ports والـ buses والـ device controllers هي اللي بتوصّل الأجهزة. الـ <b>Device drivers</b> بتخبي تفاصيل الجهاز وبتدّي interface موحد للـ <bdi dir=\"ltr\">I/O&nbsp;subsystem</bdi> عشان يوصل للأجهزة.",
      "أنواع الأجهزة: الـ <b>storage</b> والـ <b>transmission</b> والـ <b>human-interface</b>.",
      "• الـ <b>Port</b> هو نقطة توصيل للجهاز.<br>• الـ <b>Bus</b> هو shared direct access، زي الـ <b>PCI</b> المنتشر في الـ PCs والـ servers، والـ PCI Express (PCIe)، والـ <b>expansion bus</b> اللي بيوصّل أجهزة بطيئة نسبيًا زي الـ keyboard والـ <bdi dir=\"ltr\">serial/parallel&nbsp;ports</bdi>.<br>• الـ <b>Controller (host adapter)</b> هو إلكترونيات بتشغّل الـ port أو الـ bus أو الجهاز؛ ساعات بيبقى integrated، وساعات circuit board منفصلة؛ وفيه processor و microcode و private memory و bus controller وغيرهم.",
      "رسمة الـ PC bus النموذجية:<span class=\"ltr\">processor + cache → bridge/memory controller → memory</span>والـ PCI bus بيوصّل الـ graphics controller (للـ monitor)، والـ SCSI controller (وليه <b>SCSI bus</b> خاص بيه عليه الـ disks)، والـ IDE disk controller (للـ disks)، والـ expansion bus interface (للـ keyboard والـ parallel والـ serial ports)."
     ],
     "figH": {
      "os-io-pc-bus": "شكل الـ bus في الـ PC: الـ ports والـ buses والـ controllers بيوصّلوا الـ devices إزاي"
     }
    },
    {
     "h": "الـ Device registers، الـ addressing والـ polling",
     "pts": [
      "الـ <bdi dir=\"ltr\">I/O&nbsp;instructions</bdi> بتتحكم في الأجهزة. الأجهزة ليها registers الـ driver بيحط فيها commands وaddresses و<b>data هيكتبها</b>، أو <b>يقرا منها الداتا</b> <b>بعد ما الـ command يتنفذ</b>، وهي الـ registers دي: الـ <b>data-in</b> والـ <b>data-out</b> والـ <b>status</b> والـ <b>control</b> (غالبًا <bdi dir=\"ltr\">1–4</bdi> bytes، أو FIFO buffer).",
      "الأجهزة ليها addresses، بتستخدمها <b><bdi dir=\"ltr\">direct&nbsp;I/O&nbsp;instructions</bdi></b> أو <b><bdi dir=\"ltr\">memory-mapped&nbsp;I/O</bdi></b> (الـ data والـ command registers بتاعة الجهاز بتتعمل mapping في الـ address space بتاع الـ processor، خصوصًا للـ address spaces الكبيرة زي الـ graphics).",
      "الـ <bdi dir=\"ltr\">PC&nbsp;I/O&nbsp;port&nbsp;ranges</bdi> (جزء منها):<pre>000–00F DMA controller\n020–021 interrupt controller\n040–043 timer\n200–20F game controller\n2F8–2FF serial port (secondary)\n320–32F hard-disk controller\n378–37F parallel port\n3D0–3DF graphics controller\n3F0–3F7 diskette-drive controller\n3F8–3FF serial port (primary)</pre>",
      "<b>الـ Polling (handshaking) لكل byte</b> بيمشي كده:<br>(1) الـ host بيقرا الـ <b>busy bit</b> من الـ status register لحد ما يبقى 0.<br>(2) الـ host بيظبط الـ read أو الـ write bit، ولو write بينسخ الداتا في الـ data-out.<br>(3) الـ host بيظبط <b>command-ready</b>.<br>(4) الـ controller بيظبط الـ busy وينفذ النقل.<br>(5) الـ controller بيمسح الـ busy والـ error والـ command-ready لما النقل يخلص.",
      "الخطوة 1 دي <b>busy-wait cycle</b>: معقولة لو الجهاز سريع، بس <b>مش efficient لو الجهاز بطيء</b> (الـ CPU كان ممكن يحوّل لـ tasks تانية)."
     ],
     "figH": {
      "os-io-port-map": "الـ addresses بتاعة الـ PC I/O ports: اعرف الـ address ده تبع أنهي device",
      "os-io-polling": "الـ polling لـ byte واحد: الـ 5 خطوات بتوع الـ handshaking مع device سريع و device بطيء"
     }
    },
    {
     "h": "الـ Interrupts",
     "pts": [
      "ساعات بيبقى أكفأ إن الـ controller <b>يبلّغ الـ CPU</b> لما الجهاز يبقى جاهز. الـ Interrupts بتخلي الجهاز يبلّغ الـ CPU بأي event.",
      "الـ CPU فيه سلك، اسمه <b>Interrupt Request Line (IRL)</b>، بيحس بيه <b>بعد تنفيذ كل instruction</b>. لما controller يبعت signal عليه، الـ CPU بيعمل <b>state save</b> وينط للـ <b>interrupt-handler routine</b> عند address ثابت.",
      "الـ interrupt handler بيحدد السبب، يعمل الـ processing المطلوب، يعمل <b>state restore</b>، وينفذ return-from-interrupt instruction عشان يرجّع الـ CPU لحالته اللي كان فيها.",
      "الـ <b><bdi dir=\"ltr\">Interrupt-driven&nbsp;I/O&nbsp;cycle</bdi></b> بيمشي كده:<br>(1) الـ device driver بيبدأ الـ <bdi dir=\"ltr\">I/O</bdi>.<br>(2) الـ <bdi dir=\"ltr\">I/O&nbsp;controller</bdi> بيبدأ الـ <bdi dir=\"ltr\">I/O</bdi>.<br>(3) الـ input جاهز، الـ output خلص أو حصل error: الـ controller بيطلّع interrupt signal.<br>(4) الـ CPU، وهو بيتشيك بين الـ instructions، بيستلم الـ interrupt وينقل التحكم للـ handler.<br>(5) الـ handler بيعالج الداتا ويرجع من الـ interrupt.<br>(6) الـ CPU بيكمّل الـ task اللي اتقاطعت.<br>(7) نرجع لخطوة 1: الـ device driver يبدأ الـ <bdi dir=\"ltr\">I/O</bdi> اللي بعده.<br>وفيه loop متقطّع ناحية الـ CPU معناه إن <b>الـ CPU وهو شغال بيتشيك على الـ interrupts بين كل instruction والتانية</b>.<br><b>للامتحان (سؤال المراجعة 2)</b>: لازم تعرف <b>ترسمها</b> عمودين، <b>CPU</b> | <b><bdi dir=\"ltr\">I/O&nbsp;controller</bdi></b>، بالـ 7 أسهم مترقمين (الرسمة موجودة في الـ Q&A بتاع المحاضرة دي).",
      "<b>الـ Intel Pentium event-vector table</b>:<pre>0 divide error\n1 debug exception\n2 null interrupt\n3 breakpoint\n4 INTO-detected overflow\n5 bound range exception\n6 invalid opcode\n7 device not available\n8 double fault\n9 coprocessor segment overrun (reserved)\n10 invalid task state segment\n11 segment not present\n12 stack fault\n13 general protection\n14 <b>page fault</b>\n15 reserved\n16 floating-point error\n17 alignment check\n18 machine check\n19–31 reserved\n<b>32–255 maskable interrupts</b></pre>"
     ],
     "figH": {
      "os-io-irq-cycle": "الـ interrupt-driven I/O cycle خطوة بخطوة",
      "os-io-vectors": "الـ Intel Pentium event-vector table: دوّر على رقم vector"
     }
    },
    {
     "h": "الـ Direct Memory Access (DMA)",
     "pts": [
      "الـ DMA بيتجنب الـ <b><bdi dir=\"ltr\">programmed&nbsp;I/O</bdi></b> (byte واحد في المرة) في نقل الداتا الكبيرة. محتاج <b>DMA controller</b> و<b>بيعدّي على الـ CPU (bypass)</b> عشان ينقل الداتا مباشرة بين الـ <bdi dir=\"ltr\">I/O&nbsp;device</bdi> والـ memory.",
      "الـ OS بيكتب <b>DMA command block</b> في الـ memory:<br>(1) الـ source والـ destination addresses.<br>(2) الـ read أو write mode.<br>(3) عدد الـ bytes.<br>(4) بيكتب مكان الـ command block للـ DMA controller.<br>(5) الـ <b>bus mastering</b>: الـ DMA controller بياخد الـ bus من الـ CPU (<b>cycle stealing</b>، بس برضه أكفأ بكتير).<br>(6) لما يخلص، بيعمل <b>interrupt</b> عشان يقول إنه خلص.",
      "<b>مميزات الـ DMA</b>: الـ CPU بيفضى من النقل byte byte ويقدر يعمل شغل تاني؛ <b>interrupt واحد بس لكل block</b> بدل لكل byte؛ الأجهزة السريعة بتنقل بسرعة قريبة من سرعة الـ memory؛ و interrupts وcontext switches أقل بتحسّن الـ performance عمومًا.",
      "شكل رسمة الـ 6 steps: الـ <b>CPU</b> (ومعاه الـ <b>cache</b>) والـ <b>memory</b> (وفيها الـ <b>buffer عند X</b>) على الـ <b>CPU memory bus</b>، والـ <b>DMA / bus / interrupt controller</b> بيوصّل الـ CPU memory bus بالـ <b>PCI bus</b>، والـ <b>IDE disk controller</b> والـ disks بتوعه متعلّقين على الـ PCI bus. الخطوات 1 و2 عند الـ CPU (الـ device driver)، و3 و4 عند الـ disk controller، و5 و6 عند الـ DMA controller."
     ],
     "figH": {
      "os-io-dma-six": "الـ DMA transfer في 6 خطوات: الـ C بتقل لحد 0، وبعدين interrupt واحد"
     }
    },
    {
     "h": "الـ <bdi dir=\"ltr\">Application&nbsp;I/O&nbsp;interface</bdi>؛ الـ block والـ character devices",
     "pts": [
      "الـ <bdi dir=\"ltr\">I/O&nbsp;system&nbsp;calls</bdi> بتجمّع تصرفات الأجهزة في classes عامة. <b>الـ device-driver layer بيخبي الفروق بين الـ <bdi dir=\"ltr\">I/O&nbsp;controllers</bdi> عن الـ kernel</b>؛ والأجهزة الجديدة اللي بتستخدم protocols متنفذة أصلًا مش محتاجة شغل زيادة. وكل OS ليه الـ <bdi dir=\"ltr\">I/O&nbsp;subsystem&nbsp;structures</bdi> والـ driver frameworks بتوعه.",
      "هيكل الـ <bdi dir=\"ltr\">kernel&nbsp;I/O</bdi> بيمشي من فوق لتحت:<span class=\"ltr\">kernel → kernel I/O subsystem → device drivers → device controllers → devices</span>والـ device drivers فيها drivers للـ SCSI والـ keyboard والـ mouse والـ PCI bus والـ floppy والـ ATAPI.<br>الجزء الـ <b>software</b> هو الـ kernel والـ <bdi dir=\"ltr\">kernel&nbsp;I/O</bdi> subsystem والـ <b>device drivers</b>، والجزء الـ <b>hardware</b> هو الـ <b>device controllers</b> والأجهزة نفسها (SCSI devices والـ keyboard والـ mouse والـ PCI bus والـ floppy-disk drives والـ ATAPI devices زي الـ disks والـ tapes والـ drives). والخط بين الـ drivers والـ controllers هو <b>الحد بين الـ software والـ hardware</b>.",
      "الأجهزة بتختلف في أبعاد كتير: <b>الـ character-stream أو الـ block</b>؛ و<b>الـ sequential أو الـ random-access</b>؛ و<b>الـ synchronous أو الـ asynchronous</b>؛ و<b>الـ sharable أو الـ dedicated</b>؛ و<b>سرعة التشغيل</b>؛ و<b>الـ read-write أو الـ read-only أو الـ write-only</b>.",
      "الـ <b>Block devices</b> زي الـ disk drives: الـ commands هي read و write و seek؛ والوصول بيبقى <bdi dir=\"ltr\">raw&nbsp;I/O</bdi> أو <bdi dir=\"ltr\">direct&nbsp;I/O</bdi> أو file-system access؛ والـ memory-mapped file access ممكن (الـ file بيتعمله mapping على الـ virtual memory والـ clusters بتيجي عن طريق الـ demand paging)؛ والـ DMA.",
      "الـ <b>Character devices</b> زي الـ keyboards والـ mice والـ serial ports: الـ commands هي <code>get()</code> و<code>put()</code>؛ وفيه libraries فوقيهم بتسمح بالـ line editing."
     ],
     "figH": {
      "os-io-kernel": "الـ Kernel I/O structure: من الـ kernel لحد الـ device",
      "os-io-block-char": "الـ block devices والـ character devices: اختار device وشوف نوعه والـ commands بتاعته"
     }
    },
    {
     "h": "الـ Performance",
     "pts": [
      "الـ <bdi dir=\"ltr\">I/O</bdi> عامل كبير في performance السيستم: بيطلب من الـ CPU ينفذ كود الـ device-driver، وبيعمل <b>context switches بسبب الـ interrupts</b>، وبيعمل <b>نسخ للداتا (data copying)</b>.",
      "<b>الـ overheads بتاعة خدمة الـ interrupt</b>: لما interrupt يحصل، الـ process الشغالة بتتقاطع و<b>الـ state بتاعتها بتتحفظ في الـ PCB بتاعها</b>؛ وبعدين الـ interrupt service routine بتشتغل عشان تتعامل مع الـ interrupt؛ ولما تخلص، <b>الـ state بتاعة الـ process بترجع</b> وبتكمّل. فالـ overheads فيها تكلفة <b>حفظ واسترجاع الـ process state</b> (وكمان تنفيذ الـ ISR والـ context switches اللي فيها).",
      "<b>إزاي نحسّن الـ performance</b>: قلل عدد الـ context switches؛ قلل نسخ الداتا؛ قلل الـ interrupts باستخدام transfers كبيرة وsmart controllers وpolling؛ استخدم DMA؛ استخدم hardware devices أذكى؛ ووازن بين performance الـ CPU والـ memory والـ bus والـ <bdi dir=\"ltr\">I/O</bdi> عشان أعلى throughput.",
      "<b>أسئلة المراجعة بتاعة الدكاترة للشابتر ده</b> (سلايد 18): (1) مميزات الـ <b>DMA</b>، (2) <b>ارسم</b> الـ <bdi dir=\"ltr\">interrupt-driven I/O cycle</bdi>، (3) الـ <b>6 steps</b> بتوع الـ DMA transfer، (4) الـ <b>overheads بتاعة خدمة الـ interrupt</b>، (5) إزاي <b>نحسّن الـ performance</b>. الـ DMA جه في 4 امتحانات final: الـ 6 steps في 2023/24 و2025/26، والمميزات في 2021/22 و2024/25، والـ interrupt overheads في 2022/23، وتحسين الـ performance في 2026/27."
     ],
     "figH": {
      "os-io-isr-cost": "الـ overheads بتاعة خدمة الـ interrupt، وليه الـ interrupts الأقل أحسن"
     }
    }
   ],
   "cards": [
    "الـ port هو نقطة توصيل، والـ bus هو shared direct access (زي الـ PCI والـ PCIe والـ expansion bus)، والـ controller هو إلكترونيات بتشغّل port أو bus أو جهاز.",
    "الـ data-in والـ data-out والـ status والـ control.",
    "الـ Device registers متعملها mapping في الـ address space بتاع الـ processor.",
    "الـ host بيفضل يقرا الـ busy bit لحد ما يبقى 0؛ كويس للأجهزة السريعة، وتضييع للبطيئة.",
    "سلك في الـ CPU بيتحس بعد كل instruction؛ الـ controller بيبعت عليه signal عشان يطلب خدمة.",
    "بيلاقي السبب، يعالجه، يرجّع الـ state، ويرجع من الـ interrupt.",
    "الـ Page fault.",
    "<bdi dir=\"ltr\">32–255</bdi>.",
    "الـ Controller بينقل الداتا مباشرة بين الجهاز والـ memory، من غير الـ CPU.",
    "الـ DMA controller بياخد الـ memory bus من الـ CPU وقت النقل.",
    "الـ <bdi dir=\"ltr\">Source/destination addresses</bdi>، والـ <bdi dir=\"ltr\">read/write&nbsp;mode</bdi>، وعدد الـ bytes.",
    "الـ block devices زي الـ disks (بـ read و write و seek)، والـ character devices زي الـ keyboards والـ mice (بـ get و put).",
    "حفظ واسترجاع الـ process state، وكمان تشغيل الـ ISR.",
    "الـ Context switches أقل، ونسخ داتا أقل، والـ interrupts أقل، والـ DMA، وأجهزة أذكى، والـ components متوازنة."
   ],
   "qa": [
    "الـ DMA بينقل blocks كبيرة مباشرة بين الجهاز والـ memory من غير الـ CPU، فبيتجنب الـ <bdi dir=\"ltr\">programmed&nbsp;I/O</bdi> اللي بيبقى byte واحد في المرة. الـ CPU بيبقى فاضي يعمل شغل تاني وقت النقل. بيطلع interrupt واحد بس لكل block بدل لكل byte، وده بيقلل overhead الـ interrupts والـ context switches. الأجهزة السريعة تقدر تنقل بسرعة قريبة من سرعة الـ memory. ومع إنه بيسرق bus cycles، برضه أكفأ بكتير.",
    "(1) الـ device driver بيتقاله ينقل داتا الـ disk لـ buffer عند address X.<br>(2) الـ driver بيقول للـ disk controller ينقل C bytes من الـ disk للـ buffer عند X.<br>(3) الـ disk controller بيبدأ الـ DMA transfer.<br>(4) الـ disk controller بيبعت كل byte للـ DMA controller.<br>(5) الـ DMA controller بينقل الـ bytes للـ buffer X، وبيزوّد الـ memory address ويقلل C لحد ما <bdi dir=\"ltr\">C&nbsp;=&nbsp;0</bdi>.<br>(6) لما <bdi dir=\"ltr\">C&nbsp;=&nbsp;0</bdi>، الـ DMA بيعمل interrupt للـ CPU عشان يقول إنه خلص.",
    "لما interrupt يحصل، الـ process الشغالة بتتقاطع والـ state بتاعتها بتتحفظ في الـ PCB بتاعها. وبعدين الـ interrupt service routine بتشتغل عشان تتعامل مع الـ interrupt. لما التعامل يخلص، الـ process state بترجع والـ process بتكمّل. فالـ overheads هي حفظ واسترجاع الـ process state (context switches)، وتنفيذ الـ handler، وأي نسخ داتا مرتبط بيه.",
    "قلل عدد الـ context switches؛ قلل نسخ الداتا؛ قلل الـ interrupts باستخدام transfers كبيرة وsmart controllers وpolling؛ استخدم DMA؛ استخدم hardware devices أذكى؛ ووازن بين performance الـ CPU والـ memory والـ bus والـ <bdi dir=\"ltr\">I/O</bdi> عشان أعلى throughput.",
    "الـ CPU (الـ device driver) بيبدأ الـ <bdi dir=\"ltr\">I/O</bdi>. الـ <bdi dir=\"ltr\">I/O&nbsp;controller</bdi> بيبدأ العملية. لما الـ input يبقى جاهز، أو الـ output يخلص أو يحصل error، الـ controller بيطلّع interrupt signal. الـ CPU بيتشيك على الـ interrupts بين الـ instructions، بيستلمه وينقل التحكم للـ interrupt handler. الـ handler بيعالج الداتا ويرجع من الـ interrupt. والـ CPU بيكمّل الـ task اللي اتقاطعت."
   ],
   "quiz": [
    [
     "نقل الـ data byte بـ byte عن طريق الـ CPU ده الـ <bdi dir=\"ltr\">programmed&nbsp;I/O</bdi>؛ والمحاضرة بتقول إن الـ DMA بيتستخدم بالظبط عشان نتجنبه في نقل الـ data الكبيرة <bdi dir=\"ltr\">(Topic 8, Direct Memory Access)</bdi>.",
     "صح. الـ DMA بيتستخدم عشان نتجنب الـ <bdi dir=\"ltr\">programmed&nbsp;I/O</bdi> في نقل الـ data الكبيرة: الـ DMA controller بيعدّي الـ CPU وينقل الـ data مباشرة بين الـ <bdi dir=\"ltr\">I/O&nbsp;device</bdi> والـ memory <bdi dir=\"ltr\">(Topic 8, Direct Memory Access)</bdi>.",
     "ترجمة الـ logical لـ physical addresses ده شغل الـ MMU <bdi dir=\"ltr\">(Topic 4)</bdi>؛ الـ DMA بينقل blocks من الـ <bdi dir=\"ltr\">I/O&nbsp;data</bdi> بين الـ device والـ memory.",
     "اختيار أنهي process يشتغل ده شغل الـ CPU scheduler <bdi dir=\"ltr\">(Topic 3)</bdi>؛ الـ DMA ده hardware لنقل الـ <bdi dir=\"ltr\">I/O&nbsp;data</bdi> من غير الـ CPU <bdi dir=\"ltr\">(Topic 8)</bdi>."
    ],
    [
     "إن الـ disk controller يبدأ الـ DMA transfer دي step 3، قرب البداية؛ الـ <bdi dir=\"ltr\">C&nbsp;=&nbsp;0</bdi> بنوصله في الآخر بس، في step 6 <bdi dir=\"ltr\">(Topic 8, Six Steps Process)</bdi>.",
     "صح. في step 5 الـ DMA controller بينقل الـ bytes لـ buffer X، وبيزوّد الـ address ويقلّل الـ C؛ ولما <bdi dir=\"ltr\">C&nbsp;=&nbsp;0</bdi> (step 6) بيعمل interrupt للـ CPU عشان يقوله إنه خلص <bdi dir=\"ltr\">(Topic 8, Six Steps Process)</bdi>.",
     "إن الـ device driver يتقاله ينقل الـ disk data لـ buffer X دي step 1، بداية العملية، مش اللي بيحصل عند <bdi dir=\"ltr\">C&nbsp;=&nbsp;0</bdi> <bdi dir=\"ltr\">(Topic 8)</bdi>.",
     "الـ bus مش بيتسلّم للـ disk؛ الـ DMA controller هو اللي بياخد الـ bus (bus mastering) أثناء الـ transfer، وعند <bdi dir=\"ltr\">C&nbsp;=&nbsp;0</bdi> بيعمل interrupt للـ CPU <bdi dir=\"ltr\">(Topic 8)</bdi>."
    ],
    [
     "مرة كل ثانية كانت هتخلّي الاستجابة للـ interrupts بطيئة جدًا؛ الـ CPU بيشيّك على الـ Interrupt Request Line بعد تنفيذ كل instruction <bdi dir=\"ltr\">(Topic 8, Interrupts)</bdi>.",
     "صح. الـ CPU hardware فيه سلك اسمه الـ Interrupt Request Line، بيشيّك عليه بعد تنفيذ كل instruction؛ لو فيه controller عمله assert، الـ CPU بيحفظ الـ state ويروح للـ handler <bdi dir=\"ltr\">(Topic 8, Interrupts)</bdi>.",
     "لو بيشيّك بس وهو idle، الـ CPU وهو مشغول كان هيتجاهل الـ devices؛ الـ line بيتشيّك عليها بعد كل instruction، مشغول أو لأ <bdi dir=\"ltr\">(Topic 8)</bdi>.",
     "الـ IRL بيتشيّك عليها بعد كل instruction، عشان الـ interrupts اللي جاية من أي controller؛ الـ DMA بيستخدم interrupt بس عشان يعلن إنه خلص <bdi dir=\"ltr\">(Topic 8)</bdi>."
    ],
    [
     "العكس: بيضيّع وقت الـ CPU مع الأجهزة البطيئة.",
     "صح. الـ host بيقرا الـ busy bit تاني وتالت لحد ما يبقى 0؛ والمحاضرة بتقول إن الـ busy-wait cycle ده معقول لو الـ device سريع، بس inefficient لو الـ device بطيء <bdi dir=\"ltr\">(Topic 8, I/O Hardware)</bdi>.",
     "في الـ busy waiting الـ CPU نفسه بيعمل polling على الـ status register؛ الـ DMA فكرته العكس، بينقل الـ data من غير الـ CPU ويعمل interrupt مرة واحدة في الآخر <bdi dir=\"ltr\">(Topic 8)</bdi>.",
     "الـ Busy waiting (الـ polling على الـ busy bit) ده handshake بين الـ host والـ controller لأي device، مش مقصور على الـ block devices <bdi dir=\"ltr\">(Topic 8)</bdi>."
    ],
    [
     "الـ Disk drives هي مثال المحاضرة على الـ block devices، والـ commands بتاعتها read وwrite وseek <bdi dir=\"ltr\">(Topic 8, Block and Character Devices)</bdi>.",
     "صح. المحاضرة بتعدّ الـ keyboards والـ mice والـ serial ports كـ character devices؛ الـ commands بتاعتهم <code>get()</code> و<code>put()</code>، وفوقيهم libraries للـ line editing <bdi dir=\"ltr\">(Topic 8, Block and Character Devices)</bdi>.",
     "الـ SSD ده storage drive بيتقري بالـ blocks، زي الـ disk drive، فهو block device (read وwrite وseek)، مش character device <bdi dir=\"ltr\">(Topic 8)</bdi>.",
     "الـ Seek ده command بتاع الـ block devices (read وwrite وseek)؛ الـ character devices زي الـ keyboards بتستخدم <code>get()</code> و<code>put()</code> بس <bdi dir=\"ltr\">(Topic 8)</bdi>."
    ],
    [
     "الـ Polling هو إن الـ CPU يقرا الـ busy bit بتاع الـ device تاني وتالت (busy-wait)؛ مش إن الـ DMA controller ياخد الـ bus <bdi dir=\"ltr\">(Topic 8)</bdi>.",
     "صح. في خطوات الـ DMA، الـ bus mastering بيخلّي الـ DMA controller ياخد الـ memory bus من الـ CPU؛ وده الـ cycle stealing، ومع ذلك لسه أكفأ بكتير من الـ <bdi dir=\"ltr\">programmed&nbsp;I/O</bdi> <bdi dir=\"ltr\">(Topic 8, DMA)</bdi>.",
     "الـ Spooling بيعمل overlap بين الـ output بتاع job والـ input بتاع jobs تانية <bdi dir=\"ltr\">(Topic 1, I/O subsystem)</bdi>؛ ملهوش علاقة بأخد الـ bus.",
     "الـ context switch بيحفظ الـ state بتاع process ويحمّل state process تاني <bdi dir=\"ltr\">(Topic 2)</bdi>؛ أما إن الـ DMA controller ياخد الـ bus فده الـ cycle stealing <bdi dir=\"ltr\">(Topic 8)</bdi>."
    ],
    [
     "الجملة «Reduce number of context switches» دي أول نقطة في لستة المحاضرة لتحسين الـ <bdi dir=\"ltr\">I/O&nbsp;performance</bdi> <bdi dir=\"ltr\">(Topic 8, Performance)</bdi>.",
     "الجملة «Reduce data copying» موجودة في لستة تحسين الـ performance؛ الـ copying واحد من تكاليف الـ <bdi dir=\"ltr\">I/O</bdi> المذكورة <bdi dir=\"ltr\">(Topic 8)</bdi>.",
     "الجملة «Use DMA» موجودة في اللستة: بيريّح الـ CPU من نقل الـ data byte بـ byte <bdi dir=\"ltr\">(Topic 8, How to Improve the Performance)</bdi>.",
     "الاختيار الصح. كل interrupt ليه تمن: save وrestore للـ state، فالمحاضرة بتقول قلّل الـ interrupts (بالـ large transfers والـ smart controllers والـ polling)، مش زوّدها <bdi dir=\"ltr\">(Topic 8, Performance)</bdi>."
    ],
    [
     "الـ Divide error هو vector 0، أول entry في الـ Pentium event-vector table؛ أما vector 14 فهو الـ page fault <bdi dir=\"ltr\">(Topic 8)</bdi>.",
     "صح. في الـ Intel Pentium event-vector table، الـ entries من <bdi dir=\"ltr\">0–31</bdi> دي events محددة؛ و vector 14 هو الـ page fault <bdi dir=\"ltr\">(Topic 8, Intel Pentium Processor Event-Vector Table)</bdi>.",
     "الـ General protection هو vector 13، الـ entry اللي قبل الـ page fault (14) على طول <bdi dir=\"ltr\">(Topic 8, Event-Vector Table)</bdi>.",
     "الـ Maskable interrupts بتستخدم الرينج <bdi dir=\"ltr\">32–255</bdi>، مش vector واحد؛ و vector 14 هو الـ page fault <bdi dir=\"ltr\">(Topic 8)</bdi>."
    ],
    [
     "صح. لما يحصل interrupt، الـ state بتاع الـ process اللي شغال بيتحفظ في الـ PCB بتاعه، والـ service routine تشتغل، وبعدين الـ state يرجع؛ فالـ overhead هو تكلفة الـ saving والـ restoring للـ process state <bdi dir=\"ltr\">(Topic 8, Performance)</bdi>.",
     "خدمة الـ interrupt مش بتعمل page table؛ الـ page tables بتتعمل للـ processes في الـ memory management <bdi dir=\"ltr\">(Topic 4)</bdi>. التكلفة هي <bdi dir=\"ltr\">saving/restoring</bdi> للـ state.",
     "عمل format للـ disk مش جزء من خدمة الـ interrupt؛ الـ overhead في المحاضرة هو saving وrestoring للـ state بتاع الـ process اللي اتقاطع <bdi dir=\"ltr\">(Topic 8)</bdi>.",
     "الـ Compaction هو تحريك محتوى الـ memory عشان نحل الـ external fragmentation <bdi dir=\"ltr\">(Topic 4)</bdi>، مش جزء من الـ interrupt handling <bdi dir=\"ltr\">(Topic 8)</bdi>."
    ],
    [
     "دي بتستخدم <bdi dir=\"ltr\">I/O&nbsp;instructions</bdi> خاصة وport addresses.",
     "صح. في الـ <bdi dir=\"ltr\">memory-mapped&nbsp;I/O</bdi>، الـ data والـ command registers بتوع الـ device بيتعملّهم map في الـ address space بتاع الـ processor، خصوصًا للـ address spaces الكبيرة زي الـ graphics <bdi dir=\"ltr\">(Topic 8, I/O Hardware)</bdi>.",
     "الـ Virtual memory بتعمل map للـ logical pages بتاعة الـ process على frames <bdi dir=\"ltr\">(Topic 5)</bdi>؛ أما map الـ device registers في الـ address space فده الـ <bdi dir=\"ltr\">memory-mapped&nbsp;I/O</bdi> <bdi dir=\"ltr\">(Topic 8)</bdi>.",
     "الـ DMA بينقل data بين الـ device والـ memory من غير الـ CPU؛ مش بيعمل map للـ device registers في الـ address space <bdi dir=\"ltr\">(Topic 8)</bdi>."
    ]
   ],
   "extra": [
    [
     "الـ DMA controller بيحدّث القيمتين بعد كل byte بينقله.",
     "القيم متبدلة: 500 byte خلصوا، يبقى فاضل 1,548 والـ address اتقدم 500.",
     "صح. الـ DMA controller بيزوّد الـ memory address ويقلل C مع كل byte، لحد ما <bdi dir=\"ltr\">C&nbsp;=&nbsp;0</bdi>.",
     "الـ DMA controller بيزوّد الـ memory address وهو بيقلّل الـ C، فبعد 500 byte الـ address اللي بعده هو X + 500، مش X − 500 <bdi dir=\"ltr\">(Topic 8, Six Steps)</bdi>."
    ],
    [
     "الـ Source والـ destination addresses هما item 1 في الـ DMA command block اللي الـ OS بيكتبه في الـ memory <bdi dir=\"ltr\">(Topic 8, Direct Memory Access)</bdi>.",
     "صح. الـ command block فيه الـ source والـ destination addresses، والـ <bdi dir=\"ltr\">read/write&nbsp;mode</bdi> وعدد الـ bytes؛ الـ PCB مش فيه.",
     "الـ Read or write mode ده item 2 في الـ DMA command block <bdi dir=\"ltr\">(Topic 8, Direct Memory Access)</bdi>.",
     "الـ count of bytes ده item 3 في الـ DMA command block؛ والـ controller بيقلّله وهو بينقل <bdi dir=\"ltr\">(Topic 8)</bdi>."
    ],
    [
     "الـ diskette-drive controller بيستخدم الـ ports 3F0–3F7، اللي بتخلص قبل 3FA على طول؛ الـ 3FA جوه رينج الـ primary serial port 3F8–3FF <bdi dir=\"ltr\">(Topic 8, I/O Port Locations)</bdi>.",
     "الـ secondary serial port بيستخدم 2F8–2FF؛ الـ 3FA جوه 3F8–3FF، يعني الـ primary serial port <bdi dir=\"ltr\">(Topic 8, I/O Port Locations)</bdi>.",
     "الـ graphics controller بيستخدم 3D0–3DF، تحت 3FA؛ الـ 3FA واقعة في 3F8–3FF، يعني الـ primary serial port <bdi dir=\"ltr\">(Topic 8)</bdi>.",
     "صح. الـ primary serial port بيستخدم 3F8–3FF، و3FA جوة الـ range ده."
    ],
    [
     "صح. الـ vectors من 0 لـ 31 events معينة (زي الـ divide error والـ page fault…) أو reserved؛ ومن <bdi dir=\"ltr\">32–255</bdi> maskable interrupts.",
     "الـ page fault هو vector واحد بس رقم 14 من الـ specific events <bdi dir=\"ltr\">0–31</bdi>، مش الرينج <bdi dir=\"ltr\">32–255</bdi> <bdi dir=\"ltr\">(Topic 8, Event-Vector Table)</bdi>.",
     "الـ reserved entries هي 15 و19–31، جوه الـ <bdi dir=\"ltr\">0–31</bdi>؛ أما الـ vectors من <bdi dir=\"ltr\">32–255</bdi> فبتتستخدم للـ maskable interrupts <bdi dir=\"ltr\">(Topic 8)</bdi>.",
     "الـ Divide error هو vector واحد رقم 0؛ والـ vectors من <bdi dir=\"ltr\">32–255</bdi> فيها الـ maskable interrupts <bdi dir=\"ltr\">(Topic 8, Event-Vector Table)</bdi>."
    ],
    [
     "دي step 1، بتحصل قبل ما الـ host يظبط الـ command-ready.",
     "الـ Polling مابيستخدمش interrupts؛ الـ host بيفضل يتشيك على الـ status register.",
     "صح. في الـ step رقم 4 الـ controller بيشوف الـ command-ready، يظبط الـ busy ويعمل النقل؛ وفي step 5 بيمسح الـ busy والـ error والـ command-ready.",
     "في الـ write ده بيتعمل في step 2، قبل ما الـ command-ready يتظبط."
    ],
    [
     "الـ Data-in فيه الداتا اللي الـ host بيقراها من الجهاز.",
     "الـ Data-out فيه الداتا اللي الـ host بيكتبها للجهاز.",
     "الـ control register للـ commands اللي جاية من الـ host؛ والـ busy bit اللي الـ host بيعمله polling بيتبلّغ في مكان تاني.",
     "صح. الـ busy (والـ error) bits موجودين في الـ status register."
    ],
    [
     "صح. الـ Block devices كمان بتسمح بالـ <bdi dir=\"ltr\">raw&nbsp;I/O</bdi> والـ memory-mapped file access والـ DMA؛ والـ character devices ممكن يتحط فوقيها line editing.",
     "بالعكس: الـ seek ليها معنى بس مع الـ random-access block devices زي الـ disks.",
     "الـ character devices بس هي اللي بتستخدم <code>get()</code> و<code>put()</code>؛ الـ disk drives دي block devices والـ commands بتاعتها read وwrite وseek <bdi dir=\"ltr\">(Topic 8, Block and Character Devices)</bdi>.",
     "بالعكس: الـ keyboards والـ mice والـ serial ports هي character devices؛ والـ disk drives هي block devices."
    ],
    [
     "الـ PCI بيوصّل الـ graphics والـ SCSI والـ IDE controllers؛ والأجهزة البطيئة متعلقة على الـ expansion bus اللي وراه.",
     "ده بيربط الـ processor بالـ memory، مش الـ keyboard أو الـ ports.",
     "صح. الـ expansion bus interface اللي على الـ PCI bus بيوصّل الـ keyboard والـ parallel والـ serial ports.",
     "الـ SCSI bus بيوصّل الـ SCSI controller بالـ disks؛ الـ devices البطيئة زي الـ keyboard والـ serial والـ parallel ports قاعدة على الـ expansion bus <bdi dir=\"ltr\">(Topic 8, Typical PC Bus Structure)</bdi>."
    ],
    [
     "صح. الـ handler بيحدد السبب، يعمل الـ processing المطلوب، يرجّع الـ state ويرجع من الـ interrupt.",
     "ده بالظبط اللي المحاضرة بتقوله عن إزاي الـ interrupt handler بيخلص."
    ],
    [
     "الـ busy-waiting بيضيّع الـ CPU مع الأجهزة البطيئة. وعشان كده إن الـ controller يبلّغ الـ CPU (interrupt) ساعات بيبقى أكفأ.",
     "صح. الـ Polling معقول للأجهزة السريعة بس مش efficient للبطيئة؛ والـ interrupts بتخلي الجهاز هو اللي يبلّغ الـ CPU بدل كده."
    ]
   ]
  }
 },
 "exams": [
  {
   "sections": [
    {
     "items": [
      {
       "why": "الـ Topic 1، سلايد 3. 3 نقط، سطر لكل واحدة. ونفس السؤال جه في فاينل <bdi dir=\"ltr\">2023/24</bdi>.",
       "ans": "(1) <b>تشغيل برامج الـ user</b> وتسهيل حل مشاكل الـ user.<br>(2) إن الـ computer system يبقى <b>مريح (convenient)</b> في الاستخدام.<br>(3) استخدام الـ hardware بطريقة <b>efficient</b>."
      },
      {
       "why": "الـ Topic 2. ارسم الـ diagram وكل سهم عليه اسمه، وبعدين عرّف الـ 5 states. جه كمان في فاينل <bdi dir=\"ltr\">2024/25</bdi> و<bdi dir=\"ltr\">2021/22</bdi>. وبعد الـ I/O الـ process بترجع <b>ready</b>، عمرها ما بتروح running على طول.",
       "ans": "<pre>        admitted            interrupt            exit\n  new ─────────► ready ◄──────────── running ─────────► terminated\n                   ▲   ───────────────►  │\n                   │   scheduler dispatch│\n   I/O or event    │                     │ I/O or event wait\n   completion      └────── waiting ◄─────┘</pre>• الـ <b>new</b>: الـ process بتتعمل.<br>• الـ <b>ready</b>: مستنية تاخد processor.<br>• الـ <b>running</b>: الـ instructions بتتنفذ.<br>• الـ <b>waiting</b>: مستنية event (إن الـ <bdi dir=\"ltr\">I/O</bdi> يخلص، أو signal).<br>• الـ <b>terminated</b>: خلصت تنفيذ."
      },
      {
       "why": "الـ Topic 3، سلايد <bdi dir=\"ltr\">3–5</bdi>. كلمة \"Differentiate\" معناها جدول، والـ 4 حالات بتوع الـ scheduling هما اللي عليهم الدرجات. جه كمان في فاينل <bdi dir=\"ltr\">2022/23</bdi>.",
       "ans": "الـ <b>Non-preemptive</b>: الـ scheduling بيحصل بس لما الـ process تتحول من running لـ waiting أو تخلص (الحالات 1 و4). أول ما الـ process تاخد الـ CPU بتفضل ماسكاه لحد ما تسيبه. أمثلة: FCFS و SJF و non-preemptive priority.<br>الـ <b>Preemptive</b>: الـ scheduling بيحصل كمان لما الـ process تروح من running لـ ready، أو من waiting لـ ready (الحالات 2 و3)، فالـ CPU ممكن يتاخد منها. أمثلة: RR و SRTF و preemptive priority. ممكن يعمل race conditions على الداتا المشتركة. بيستخدمه Windows وmacOS وLinux وUNIX."
      },
      {
       "why": "الـ Topic 6، سلايد 3. لازم تكتب إنهم <b>مع بعض في نفس الوقت</b>. جه كمان في فاينل <bdi dir=\"ltr\">2024/25</bdi> و<bdi dir=\"ltr\">2022/23</bdi> و<bdi dir=\"ltr\">2021/22</bdi>.",
       "ans": "الـ Deadlock ممكن يحصل لو الـ 4 شروط اتحققوا <b>مع بعض في نفس الوقت</b>:<br>(1) الـ <b>Mutual exclusion</b>، يعني process واحدة بس في المرة تقدر تستخدم الـ resource.<br>(2) الـ <b>Hold and wait</b>، يعني process ماسكة resource واحد على الأقل ومستنية تاخد resources زيادة ماسكاها processes تانية.<br>(3) الـ <b>No preemption</b>: الـ resource مايتسابش غير بمزاج الـ process اللي ماسكاه، بعد ما تخلّص الـ task بتاعتها.<br>(4) الـ <b>Circular wait</b>: فيه مجموعة <bdi dir=\"ltr\">{P0, …, Pn}</bdi> من الـ processes المستنية فيها P0 مستنية P1، وP1 مستنية P2، …، وPn−1 مستنية Pn وPn مستنية P0."
      },
      {
       "why": "الـ Topic 7. الـ file allocation جه في كل فاينل من <bdi dir=\"ltr\">2021/22</bdi>. السؤال هنا عن الاتنين دول بس، فماتضيعش وقت في الـ indexed.",
       "ans": "<table><tr><th></th><th dir=\"ltr\">Contiguous allocation</th><th dir=\"ltr\">Linked allocation</th></tr><tr><td>الفكرة</td><td>الـ file بياخد blocks ورا بعض، والـ directory بيحتفظ بالـ start والـ length</td><td>الـ file عبارة عن linked list من blocks متفرقة على الـ disk، وكل block فيه pointer للي بعده</td></tr><tr><td>المميزات</td><td>• أحسن performance في أغلب الحالات<br>• بسيط: محتاج رقم أول block والـ length بس</td><td>• مفيش external fragmentation، فمفيش compaction<br>• مش لازم تعرف حجم الـ file من الأول<br>• أي block فاضي ينفع يتاخد</td></tr><tr><td>العيوب</td><td>• الـ external fragmentation<br>• لازم تلاقي مكان للـ file وتعرف حجمه<br>• محتاج compaction</td><td>• الـ reliability: لو pointer ضاع أو باظ، باقي الـ file بيضيع<br>• بطيء: الوصول لـ block ممكن ياخد I/Os و seeks كتير (sequential access بس)<br>• الـ pointers بتاخد مساحة</td></tr></table>"
      },
      {
       "why": "الـ Topic 8، سلايد 17 (سؤال المراجعة 5 بتاع الشابتر). 6 نقط: قلّل 3 حاجات، استخدم حاجتين، ووازن حاجة.",
       "ans": "الـ I/O عامل كبير في الـ performance: بيشغّل الـ CPU في كود الـ drivers، وبيعمل <b>context switches بسبب الـ interrupts</b>، وبيعمل <b>data copying</b>. وعشان نحسّن:<br>• <b>نقلل الـ context switches</b><br>• <b>نقلل الـ data copying</b><br>• <b>نقلل الـ interrupts</b> بـ transfers كبيرة وsmart controllers وpolling<br>• <b>نستخدم DMA</b><br>• <b>نستخدم hardware أذكى</b><br>• <b>نوازن</b> بين الـ CPU والـ memory والـ bus والـ I/O عشان أعلى throughput"
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ processes دي هي مثال الـ SRTF بتاع المحاضرة، وجت كمان في فاينل <bdi dir=\"ltr\">2024/25</bdi> (هناك الـ RR كان بـ q = 4 والمتوسط 11.75). السؤال قال \"preemption\"، فالـ SJF هنا هو الـ preemptive. لو عملته non-preemptive:<span class=\"ltr\">P1 0–8, P2 8–12, P4 12–17, P3 17–26 → 7.75</span>وفي الـ RR، الـ P4 بتوصل في نفس اللحظة اللي الـ quantum بتاع P1 بيخلص فيها (عند t = 3)، والمعتاد إن اللي لسه واصل يدخل الأول. لو حطيت P1 قبل P4، الـ P1 هتستنى 13 والـ P4 هتستنى 15، والمتوسط برضه 13.5.",
       "ans": "الـ <b>FCFS</b><table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th></tr><tr><td dir=\"ltr\">0–8</td><td dir=\"ltr\">8–12</td><td dir=\"ltr\">12–21</td><td dir=\"ltr\">21–26</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Arrival</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>0</td><td>8</td><td>8</td><td>8</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P2</td><td>1</td><td>4</td><td>12</td><td>11</td><td><b>7</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>9</td><td>21</td><td>19</td><td><b>10</b></td></tr><tr><td dir=\"ltr\">P4</td><td>3</td><td>5</td><td>26</td><td>23</td><td><b>18</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td></td><td dir=\"ltr\">61/4 = 15.25</td><td dir=\"ltr\"><b>35/4 = 8.75</b></td></tr></table>الـ <b>RR (q = 3)</b>: عند t = 3 الـ queue بيبقى P2 وP3 وP4 وبعدين P1.<table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P3</th></tr><tr><td dir=\"ltr\">0–3</td><td dir=\"ltr\">3–6</td><td dir=\"ltr\">6–9</td><td dir=\"ltr\">9–12</td><td dir=\"ltr\">12–15</td><td dir=\"ltr\">15–16</td><td dir=\"ltr\">16–19</td><td dir=\"ltr\">19–21</td><td dir=\"ltr\">21–23</td><td dir=\"ltr\">23–26</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Arrival</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>0</td><td>8</td><td>23</td><td>23</td><td><b>15</b></td></tr><tr><td dir=\"ltr\">P2</td><td>1</td><td>4</td><td>16</td><td>15</td><td><b>11</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>9</td><td>26</td><td>24</td><td><b>15</b></td></tr><tr><td dir=\"ltr\">P4</td><td>3</td><td>5</td><td>21</td><td>18</td><td><b>13</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td></td><td dir=\"ltr\">80/4 = 20</td><td dir=\"ltr\"><b>54/4 = 13.5</b></td></tr></table>الـ <b>SJF</b> بالـ preemption (يعني SRTF): عند t = 1 الـ P2 (4) أقل من اللي فاضل من P1 وهو 7، فـ P1 بتتعملها preempt. وعند t = 5 الترتيب:<span class=\"ltr\">P4 (5) &lt; P1 (7) &lt; P3 (9)</span><table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P3</th></tr><tr><td dir=\"ltr\">0–1</td><td dir=\"ltr\">1–5</td><td dir=\"ltr\">5–10</td><td dir=\"ltr\">10–17</td><td dir=\"ltr\">17–26</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Arrival</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>0</td><td>8</td><td>17</td><td>17</td><td><b>9</b></td></tr><tr><td dir=\"ltr\">P2</td><td>1</td><td>4</td><td>5</td><td>4</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>9</td><td>26</td><td>24</td><td><b>15</b></td></tr><tr><td dir=\"ltr\">P4</td><td>3</td><td>5</td><td>10</td><td>7</td><td><b>2</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td></td><td dir=\"ltr\">52/4 = 13</td><td dir=\"ltr\"><b>26/4 = 6.5</b></td></tr></table><b>أقل average waiting time</b> هو الـ SJF بالـ preemption:<span class=\"ltr\">SRTF 6.5 &lt; FCFS 8.75 &lt; RR 13.5</span>"
      },
      {
       "why": "نفس الـ string ونفس الـ 4 frames بتوع فاينل <bdi dir=\"ltr\">2023/24</bdi>، والإجابة <bdi dir=\"ltr\"><b>10 / 8 / 8</b></bdi>. الـ FIFO بيطلّع أول page دخلت، والـ Optimal بيطلّع اللي هتستخدم أبعد حاجة في المستقبل (بص يمين)، والـ LRU بيطلّع اللي بقالها أطول وقت ماتستخدمتش (بص شمال).",
       "ans": "الـ <b>FIFO</b> بيدّي <b>10 page faults</b><table><tr><th dir=\"ltr\">Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>6</th></tr><tr><td dir=\"ltr\">F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td dir=\"ltr\">F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td></tr></table><br>الـ <b>Optimal</b> بيدّي <b>8 page faults</b><table><tr><th dir=\"ltr\">Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>6</th></tr><tr><td dir=\"ltr\">F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td dir=\"ltr\">F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td></tr></table><br>الـ <b>LRU</b> بيدّي <b>8 page faults</b><table><tr><th dir=\"ltr\">Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>6</th></tr><tr><td dir=\"ltr\">F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td dir=\"ltr\">F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td></tr></table>"
      },
      {
       "why": "نفس الـ Allocation والـ Max بتوع فاينل <bdi dir=\"ltr\">2025/26</bdi>، بس بزيادة واحد من كل resource. هناك الـ Available كان <bdi dir=\"ltr\">(0,0,0)</bdi> والسيستم كان <b>unsafe</b>، وهنا <bdi dir=\"ltr\">(1,1,1)</bdi> بيخليه <b>safe</b>. فماتكتبش الإجابة من الذاكرة، امشي بالـ algorithm. وفيه ترتيبات safe تانية (مثلًا P2 الأول)، وأي واحد فيهم إثبات كامل.",
       "ans": "<span class=\"ltr\"><b>Need = Max − Allocation</b></span><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">A</th><th dir=\"ltr\">B</th><th dir=\"ltr\">C</th></tr><tr><td dir=\"ltr\">P0</td><td>0</td><td>0</td><td>0</td></tr><tr><td dir=\"ltr\">P1</td><td>2</td><td>0</td><td>2</td></tr><tr><td dir=\"ltr\">P2</td><td>0</td><td>0</td><td>1</td></tr><tr><td dir=\"ltr\">P3</td><td>1</td><td>0</td><td>0</td></tr><tr><td dir=\"ltr\">P4</td><td>0</td><td>0</td><td>2</td></tr></table>تشيك: مجموع columns الـ Allocation بيساوي <bdi dir=\"ltr\">(7, 2, 6)</bdi>، ولما نطرحه من الـ capacity:<span class=\"ltr\">(8,3,7) − (7,2,6) = (1,1,1) = Available ✓</span><b>الـ Safety algorithm</b>، والـ Work بيبدأ <bdi dir=\"ltr\">(1,1,1)</bdi>:<span class=\"ltr\">P0: (0,0,0) ≤ (1,1,1) ✓ → Work = (1,1,1) + (0,1,0) = <b>(1,2,1)</b></span><span class=\"ltr\">P1: (2,0,2) ≤ (1,2,1)? ✗ (A, C)</span><span class=\"ltr\">P2: (0,0,1) ≤ (1,2,1) ✓ → Work = (1,2,1) + (3,0,3) = <b>(4,2,4)</b></span><span class=\"ltr\">P3: (1,0,0) ≤ (4,2,4) ✓ → Work = (4,2,4) + (2,1,1) = <b>(6,3,5)</b></span><span class=\"ltr\">P4: (0,0,2) ≤ (6,3,5) ✓ → Work = (6,3,5) + (0,0,2) = <b>(6,3,7)</b></span><span class=\"ltr\">P1: (2,0,2) ≤ (6,3,7) ✓ → Work = (6,3,7) + (2,0,0) = <b>(8,3,7)</b></span><b>السيستم في safe state.</b> كل الـ processes بتخلص بالترتيب ده:<span class=\"ltr\"><b>&lt;P0, P2, P3, P4, P1&gt;</b></span>وتشيك أخير: آخر Work هو <bdi dir=\"ltr\">(8,3,7)</bdi>، وده الـ capacity ✓."
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ dual-mode operation في Topic 1 بتخلّي الـ OS يحمي نفسه وباقي المكونات: user mode وkernel mode، وبيتفرّقوا بـ mode bit في الـ hardware. والـ privileged instructions بتشتغل في الـ kernel mode بس.",
       "ow": [
        "الاتنين أسماء تانية للـ kernel mode (معلومة من الكتاب)، فده نفس الـ mode مرتين.",
        "الـ privileged mode برضه معناها kernel mode، والـ user mode ناقص.",
        "دول مش CPU modes؛ physical وlogical مصطلحات للـ addresses والملفات <bdi dir=\"ltr\">(Topics 1, 4)</bdi>.",
        null
       ]
      },
      {
       "why": "إنشاء الـ process في Topic 2: في UNIX الـ <bdi dir=\"ltr\">fork()</bdi> بتعمل process جديدة (نسخة من الـ parent)، و<bdi dir=\"ltr\">exec()</bdi> بتتستخدم بعدها عشان تحمّل برنامج جديد؛ و<bdi dir=\"ltr\">CreateProcess()</bdi> هي نداء Windows.",
       "ow": [
        "<bdi dir=\"ltr\">NTCreateProcess()</bdi> دالة في Windows NT، مش UNIX.",
        "<bdi dir=\"ltr\">process()</bdi> مش system call في UNIX <bdi dir=\"ltr\">(Topic 2)</bdi>.",
        null,
        "<bdi dir=\"ltr\">getpid()</bdi> بترجّع ID الـ process الحالية بس؛ مش بتعمل حاجة جديدة."
       ]
      },
      {
       "why": "الـ Topic 2، الـ process في الـ memory: الـ stack فيه الداتا المؤقتة (function parameters و return addresses و local variables) وبيكبر لتحت.",
       "ow": [
        "الـ text section فيه كود البرنامج (Topic 2).",
        "الـ data section فيه الـ global والـ static variables (Topic 2).",
        "الـ program counter فيه عنوان الـ instruction الجاية، مش داتا (Topic 2).",
        null
       ]
      },
      {
       "why": "Topic 2 بيسميها device queue: مجموعة الـ processes المستنية I/O device. المصطلح ده مش موجود في الاختيارات؛ والـ waiting queue ليها نفس المعنى، لأن الـ processes دي في حالة waiting.",
       "ow": [
        "مش من الـ queues بتوع المحاضرة برضه <bdi dir=\"ltr\">(Topic 2)</bdi>.",
        "الـ ready queue فيها processes مستنية الـ CPU، مش I/O device <bdi dir=\"ltr\">(Topic 2)</bdi>.",
        null,
        "مش من الـ queues بتوع المحاضرة، وهم job وready وdevice <bdi dir=\"ltr\">(Topic 2)</bdi>."
       ]
      },
      {
       "why": "في Topic 2: الـ degree of multiprogramming هو عدد الـ processes في الـ memory. الـ long-term scheduler بيتحكم فيه، والـ medium-term scheduler ممكن يقلله بالـ swapping.",
       "ow": [
        "شكلها صح، بس مش مصطلح المادة <bdi dir=\"ltr\">(Topic 2)</bdi>.",
        "الفخ: هو اللي بيتحكم في الـ degree of multiprogramming، بس مش هو العدد نفسه <bdi dir=\"ltr\">(Topic 2)</bdi>.",
        null,
        "الـ CPU (short-term) scheduler بيختار أنهي ready process تشتغل <bdi dir=\"ltr\">(Topic 2)</bdi>."
       ]
      },
      {
       "why": "اتنين بس من الأربعة volatile: الـ SRAM والـ DRAM. والـ DRAM هي الأبطأ لأن الـ cells بتاعتها محتاجة refresh. الامتحانات اللي قبل كده كانت بتسأل عن <b>more</b> speed وإجابتها SRAM، فاقرا الكلمة كويس قبل ما تختار.",
       "ow": [
        "الـ EPROM دي non-volatile، بتحتفظ بالداتا من غير كهربا (Topic 1).",
        "الـ SRAM دي volatile بس هي الأسرع، وبتستخدم في الـ cache. دي إجابة السؤال لو قال more speed (Topic 1).",
        null,
        "الـ EEPROM دي non-volatile، فغلط في نص السؤال التاني (Topic 1)."
       ]
      },
      {
       "why": "الـ interrupt latency هو الوقت من ساعة ما الـ interrupt يوصل لحد ما الـ service routine بتاعته تبدأ. والـ real-time system لازم يلحق الـ deadlines، فالوقت ده لازم يبقى أقل ما يمكن.",
       "ow": [
        "لو الـ latency كبيرة السيستم هيفوّت الـ deadlines.",
        null,
        "لازم تبقى صغيرة مهما كان الـ scheduling algorithm.",
        "الصفر مستحيل: الـ CPU لازم يخلّص الـ instruction الحالية ويحفظ الـ state الأول."
       ]
      },
      {
       "why": "الـ Topic 1، الـ computer startup: الـ bootstrap program بيتحمّل مع فتح الجهاز أو الـ reboot من الـ ROM أو الـ EPROM، وبيجهّز كل حاجة في السيستم، وبعدين يحمّل الـ kernel ويشغّله.",
       "ow": [
        "الـ dispatcher بيدّي الـ CPU للـ process اللي الـ short-term scheduler اختارها (Topic 3).",
        null,
        "الـ compiler بيترجم الكود، مش بيشغّل السيستم (Topic 1).",
        "الـ applications بتشتغل بعد ما الـ kernel يتحمّل (Topic 1)."
       ]
      },
      {
       "why": "الـ Topics 1 و8: الـ device controller بيبلّغ الـ CPU إنه خلّص أو محتاج خدمة عن طريق interrupt.",
       "ow": [
        null,
        "في الـ polling الـ CPU هو اللي بيفضل يسأل الـ device، يعني العكس (Topic 8).",
        "الـ system call طلب من برنامج، مش من device (Topic 1).",
        "«None» غلط لأن الـ interrupts مناسبة بالظبط (Topic 1)."
       ]
      },
      {
       "why": "الـ Topic 3، الـ scheduling criteria: الـ throughput هو عدد الـ processes اللي بتخلص في وحدة الزمن، وعايزينه أكبر ما يمكن.",
       "ow": [
        null,
        "الـ output مش من الـ scheduling criteria (Topic 3).",
        "الـ efficiency كلمة عامة، والـ criterion اللي بيتقاس اسمه throughput (Topic 3).",
        "الـ capacity معناها السيستم يشيل قد إيه، مش كام process بتخلص في وحدة الزمن."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الموبايلات شغالة ببطارية، فالـ processors بتاعتها أصغر وأبطأ وبتستهلك أقل. والـ Topic 1 بيقول إن الـ handheld computers مواردها قليلة ومعمولة عشان سهولة الاستخدام وعمر البطارية.",
       "ow": [
        null,
        "الجملة صح: البطارية والحرارة بيحددوا سرعة الـ processor في الموبايل."
       ]
      },
      {
       "why": "الـ SSDs بتستخدم flash memory، وهي nonvolatile: بتحتفظ بالبيانات من غير كهربا. وفي الـ storage hierarchy في Topic 1 الـ volatile هي الـ registers والـ cache والـ main memory.",
       "ow": [
        "True غلط: الـ SSD بيحتفظ ببياناته لما الكهربا تقطع <bdi dir=\"ltr\">(Topic 1)</bdi>.",
        null
       ]
      },
      {
       "why": "الكلمة المهمة هي <b>requires</b>. في الغالب كل core ليه cache بتاعته، بس ممكن الـ cores يشتركوا في cache واحدة، فده اختيار في التصميم مش شرط.",
       "ow": [
        "رسمة الـ dual-core في Topic 1 فيها cache جوّه كل core، وده بيخلي True مغرية، بس دي رسمة تصميم شائع مش قاعدة.",
        null
       ]
      },
      {
       "why": "الـ Topic 1، الـ dual mode: البرنامج في الـ user mode <i>بيطلب</i> الـ system call، فيحصل trap والـ mode bit يبقى 0. والـ system call نفسها بتتنفذ في الـ <b>kernel mode</b> بس.",
       "ow": [
        "الطلب بييجي من الـ user mode بس التنفيذ في الـ kernel mode، فكلمة either غلط (Topic 1).",
        null
       ]
      },
      {
       "why": "البرامج عادةً بتوصل للـ system calls عن طريق API عالي المستوى (Win32 وPOSIX وJava API) مش مباشرة: أسهل وأكتر portable (من الكتاب؛ المحاضرات مش بتذكر الـ API).",
       "ow": [
        null,
        "False غلط: المبرمجين عادةً بينادوا API، والـ API هو اللي بيعمل الـ system calls (Silberschatz)."
       ]
      },
      {
       "why": "الجملة معكوسة. الـ program هو الـ <b>passive</b> entity (ملف على الـ disk)، والـ process هي الـ <b>active</b> (برنامج بيتنفذ) (Topic 2).",
       "ow": [
        "الكلمتين متبدلين: الـ program هو الـ passive والـ process هي الـ active (Topic 2).",
        null
       ]
      },
      {
       "why": "الـ CPU الواحد بيشغّل process واحدة في المرة؛ والباقي ready أو waiting.",
       "ow": [
        null,
        "الجملة صح: الـ CPU core الواحد بينفذ process واحدة بس في المرة، فكل الـ processes التانية بتبقى في الـ ready أو الـ waiting state (Topic 2، جزء Process State)."
       ]
      },
      {
       "why": "ده صريح من أنشطة الـ memory-management.",
       "ow": [
        "السلايد بيحط \"allocating and deallocating memory space as needed\" كواحد من أنشطة الـ memory management بتاعة الـ OS، فالجملة غلط (Topic 1).",
        null
       ]
      },
      {
       "why": "الـ Topic 2: الـ process هي program in execution. البرنامج على الـ disk passive، وبيبقى process active لما الـ executable file يتحمّل في الـ memory.",
       "ow": [
        null,
        "الجملة صح: \"a program in execution\" هو تعريف الـ process في المحاضرة (Topic 2)."
       ]
      },
      {
       "why": "الـ context switch هو إن الـ CPU يتنقل <b>من process لـ process تانية</b>: يحفظ الـ state بتاعة القديمة في الـ PCB ويحمّل بتاعة الجديدة (Topic 2). أما blocked (waiting) لـ ready فده مجرد تغيير state لما الـ I/O أو الـ event يخلص.",
       "ow": [
        "دي حركة سهم \"I/O or event completion\" في رسمة الـ process states، والـ process هناك لسه ماخدتش الـ CPU (Topic 2).",
        null
       ]
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "why": "الـ Need عليها 2 marks: احسبها لكل row. وبعدين وضّح الـ Work vector في كل خطوة، لأن الإثبات هو اللي عليه الدرجات. ده بالظبط مثال الـ deadlock-detection في المحاضرة (P2 بتطلب C كمان واحد). لو النسخة بتاعتك فيها Max P2 بيساوي 3 0 3 (زي <bdi dir=\"ltr\">2023/24</bdi>)، يبقى Need P2 بيساوي 0 0 0 والسيستم safe، والـ Work بيمشي كده:<span class=\"ltr\">P0 → (0,1,0), P2 → (3,1,3), P3 → (5,2,4), P4 → (5,2,6), P1 → (7,2,6)</span>وده بيدّي الـ sequence <bdi dir=\"ltr\">&lt;P0, P2, P3, P4, P1&gt;</bdi>.",
       "ans": "<span class=\"ltr\"><b>Need = Max − Allocation</b></span><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">A</th><th dir=\"ltr\">B</th><th dir=\"ltr\">C</th></tr><tr><td dir=\"ltr\">P0</td><td>0</td><td>0</td><td>0</td></tr><tr><td dir=\"ltr\">P1</td><td>2</td><td>0</td><td>2</td></tr><tr><td dir=\"ltr\">P2</td><td>0</td><td>0</td><td>1</td></tr><tr><td dir=\"ltr\">P3</td><td>1</td><td>0</td><td>0</td></tr><tr><td dir=\"ltr\">P4</td><td>0</td><td>0</td><td>2</td></tr></table>تشيك: مجموع columns الـ Allocation بيساوي <bdi dir=\"ltr\">(7,&nbsp;2,&nbsp;6)</bdi>، وده الـ capacity، فالـ Available بيساوي <bdi dir=\"ltr\">(0,&nbsp;0,&nbsp;0)</bdi> ✓.<br><br><b>الـ Safety algorithm</b>، والـ Work بيبدأ (0,0,0):<span class=\"ltr\">P0: Need (0,0,0) ≤ (0,0,0) ✓ → Work = (0,0,0) + (0,1,0) = <b>(0,1,0)</b>, Finish[P0] = true</span><span class=\"ltr\">P1: (2,0,2) ≤ (0,1,0)? ✗ (A, C)</span><span class=\"ltr\">P2: (0,0,1) ≤ (0,1,0)? ✗ (C)</span><span class=\"ltr\">P3: (1,0,0) ≤ (0,1,0)? ✗ (A)</span><span class=\"ltr\">P4: (0,0,2) ≤ (0,1,0)? ✗ (C)</span>مفيش أي process تانية تقدر تكمّل، فـ <bdi dir=\"ltr\">Finish[P1…⁠P4]</bdi> بتفضل false.<br><br><b>السيستم مش في safe state (unsafe).</b> الـ P0 بس هي اللي تقدر تخلص، والـ P1 والـ P2 والـ P3 والـ P4 ممكن يدخلوا في deadlock."
      },
      {
       "why": "ده من Topic 2، جزء \"Schedulers\". أهم الفروق: كل واحد بيختار إيه، بيشتغل كل قد إيه، والـ degree of multiprogramming.",
       "ans": "<table><tr><th></th><th dir=\"ltr\">Short-term (CPU scheduler)</th><th dir=\"ltr\">Long-term (job scheduler)</th></tr><tr><td>الشغلانة</td><td>بيختار أنهي process في الـ ready queue تتنفذ بعد كده ويدّيها الـ CPU</td><td>بيختار أنهي processes تدخل الـ ready queue (الـ memory)</td></tr><tr><td>بيشتغل كل قد إيه</td><td>بيتنادى كتير جدًا (milliseconds)، فلازم يبقى سريع</td><td>بيتنادى قليل (ثواني، دقايق)، فممكن يبقى بطيء</td></tr><tr><td>بيتحكم في</td><td>أنهي process تشتغل</td><td>الـ degree of multiprogramming</td></tr><tr><td>ملحوظة</td><td>ساعات بيبقى الـ scheduler الوحيد في السيستم</td><td>لازم يختار خلطة كويسة من الـ I/O-bound والـ CPU-bound processes</td></tr></table>"
      }
     ]
    },
    {
     "items": [
      {
       "why": "ده مثال المحاضرة بالظبط (Topic 4، سلايد <bdi dir=\"ltr\">18–20</bdi>). دايمًا حدّث أحجام الـ holes بعد كل placement.",
       "ans": "الـ <b>First-fit</b> (أول hole كبير كفاية):<br>الـ 212K بيروح للـ partition اللي 500K (فاضل 288K)<br>الـ 417K بيروح للـ partition اللي 600K (فاضل 183K)<br>الـ 112K بيروح للـ hole اللي 288K (الباقي من الـ 500K) (فاضل 176K)<br>الـ 426K <b>لازم يستنى</b> (الـ holes هي <bdi dir=\"ltr\">100,&nbsp;176,&nbsp;200,&nbsp;300,&nbsp;183</bdi>)<br><br>الـ <b>Best-fit</b> (أصغر hole كبير كفاية):<br>الـ 212K بيروح للـ 300K (فاضل 88)<br>الـ 417K بيروح للـ 500K (فاضل 83)<br>الـ 112K بيروح للـ 200K (فاضل 88)<br>الـ 426K بيروح للـ 600K (فاضل 174)<br><br>الـ <b>Worst-fit</b> (أكبر hole):<br>الـ 212K بيروح للـ 600K (فاضل 388)<br>الـ 417K بيروح للـ 500K (فاضل 83)<br>الـ 112K بيروح للـ hole اللي 388K (فاضل 276)<br>الـ 426K <b>لازم يستنى</b> (أكبر hole هو 300K)<br><br>الـ <b>Best-fit</b> هو اللي بيستخدم الـ memory بأكفأ طريقة في المثال ده: هو الوحيد اللي بيحط الأربع processes."
      },
      {
       "why": "ده من Topic 7، الـ allocation methods. اكتب الفكرة والمميزات والعيوب لكل واحدة.",
       "ans": "<table><tr><th></th><th dir=\"ltr\">Linked allocation</th><th dir=\"ltr\">Indexed allocation</th></tr><tr><td>الفكرة</td><td>كل file عبارة عن linked list من disk blocks؛ كل block فيه pointer للي بعده؛ والـ file بيخلص عند null pointer</td><td>كل file ليه index block خاص بيه فيه pointers لكل الـ data blocks بتاعته</td></tr><tr><td>الـ Directory فيه</td><td>الـ start (والـ end) block</td><td>عنوان الـ index block</td></tr><tr><td>الـ Access</td><td>Sequential بس؛ الوصول لـ block محتاج I/Os وseeks كتير</td><td>Random (direct) access عن طريق الـ index</td></tr><tr><td>الـ Fragmentation</td><td>مفيش external fragmentation، مفيش compaction</td><td>مفيش external fragmentation</td></tr><tr><td>الحجم وقت الإنشاء</td><td>مش مطلوب</td><td>مش مطلوب</td></tr><tr><td>الـ Overhead / المشاكل</td><td>مساحة للـ pointers في كل block؛ الـ reliability (pointer يضيع أو يبوظ)</td><td>الـ overhead بتاع الـ index block؛ الـ files الكبيرة محتاجة linked index blocks</td></tr><tr><td dir=\"ltr\">Variant</td><td>الـ FAT بيحط الـ links في table</td><td>Linked scheme من الـ index blocks للحجم اللي مش محدود</td></tr></table>"
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ string ده فيه 14 reference. أقصر من string المحاضرة اللي فيه 22 reference (<bdi dir=\"ltr\">15/9/12</bdi>)، فماتنقلش إجابة المحاضرة. الـ FIFO بيستبدل أقدم page. الـ OPT بيستبدل الـ page اللي هتتستخدم أبعد حاجة في المستقبل: عند \"2\" الـ page 7 مش هتتستخدم تاني، عند \"3\" الـ page 1 هي الأبعد، عند \"4\" الـ page 0، وعند \"0\" الـ page 4 مش هتتستخدم تاني. الـ LRU بيستبدل الـ least recently used page. أول تلات references faults في كل الـ algorithms.",
       "ans": "<b>(1) الـ FIFO بيدّي 11 page faults</b><table><tr><th dir=\"ltr\">Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th></tr><tr><td dir=\"ltr\">F1</td><td><b>7</b></td><td>7</td><td>7</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td><b>4</b></td><td>4</td><td>4</td><td><b>0</b></td><td>0</td><td>0</td><td>0</td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td><b>3</b></td><td>3</td><td>3</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>1</b></td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>1</b></td><td>1</td><td>1</td><td>1</td><td><b>0</b></td><td>0</td><td>0</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td></tr></table><br><b><br>(2) الـ Optimal بيدّي 8 page faults</b><table><tr><th dir=\"ltr\">Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th></tr><tr><td dir=\"ltr\">F1</td><td><b>7</b></td><td>7</td><td>7</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>1</b></td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><b>4</b></td><td>4</td><td>4</td><td><b>0</b></td><td>0</td><td>0</td><td>0</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>1</b></td><td>1</td><td>1</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td></tr></table><br><b><br>(3) الـ LRU بيدّي 10 page faults</b><table><tr><th dir=\"ltr\">Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th></tr><tr><td dir=\"ltr\">F1</td><td><b>7</b></td><td>7</td><td>7</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td><b>4</b></td><td>4</td><td>4</td><td><b>0</b></td><td>0</td><td>0</td><td><b>1</b></td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>1</b></td><td>1</td><td>1</td><td><b>3</b></td><td>3</td><td>3</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td></tr></table><br>(الرقم الـ bold معناه page لسه متحمّلة؛ والـ F معناها page fault؛ والخانة الفاضية معناها hit.)"
      },
      {
       "why": "ده من Topic 8، رسمة slide 12. احفظ الست خطوات بالترتيب.",
       "ans": "(1) الـ Device driver بيتقاله ينقل داتا الـ disk لـ buffer عند address X.<br>(2) الـ Device driver بيقول للـ disk controller ينقل C bytes من الـ disk للـ buffer عند address X.<br>(3) الـ Disk controller بيبدأ الـ DMA transfer.<br>(4) الـ Disk controller بيبعت كل byte للـ DMA controller.<br>(5) الـ DMA controller بينقل الـ bytes للـ buffer X، وبيزوّد الـ memory address ويقلل C لحد ما <bdi dir=\"ltr\">C&nbsp;=&nbsp;0</bdi>.<br>(6) لما <bdi dir=\"ltr\">C&nbsp;=&nbsp;0</bdi>، الـ DMA بيعمل interrupt للـ CPU عشان يقول إن النقل خلص."
      }
     ]
    },
    {
     "items": [
      {
       "why": "كله بيوصل عند 0، فالـ WT بيساوي وقت البداية في الـ non-preemptive algorithms، والـ WT بيساوي completion − burst بشكل عام. الـ <bdi dir=\"ltr\">\"(quantum&nbsp;=&nbsp;3)\"</bdi> ده للـ RR بس. ارسم كل chart بالأوقات بتاعته، واكتب الـ WT لكل process، وبعدين المتوسط.",
       "ans": "<b>باستخدام الـ bursts المتصححة:</b><span class=\"ltr\"><b>P1 = 3, P2 = 3, P3 = 2, P4 = 1</b></span>الـ <b>FCFS</b><table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th></tr><tr><td dir=\"ltr\">0–3</td><td dir=\"ltr\">3–6</td><td dir=\"ltr\">6–8</td><td dir=\"ltr\">8–9</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>3</td><td>3</td><td>3</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P2</td><td>3</td><td>6</td><td>6</td><td><b>3</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>8</td><td>8</td><td><b>6</b></td></tr><tr><td dir=\"ltr\">P4</td><td>1</td><td>9</td><td>9</td><td><b>8</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">26/4 = 6.5</td><td dir=\"ltr\"><b>17/4 = 4.25</b></td></tr></table>الـ <b>RR</b> (والـ q بيساوي 3): كل burst ≤ 3، فكل process بتخلص في أول quantum ليها والـ chart هو نفس الـ FCFS بالظبط.<table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th></tr><tr><td dir=\"ltr\">0–3</td><td dir=\"ltr\">3–6</td><td dir=\"ltr\">6–8</td><td dir=\"ltr\">8–9</td></tr></table>ومتوسط الـ WT بيبقى <b>4.25</b><br><br>الـ <b>SJF</b> (التعادل بين P1 وP2 اللي الـ burst بتاعهم 3 بيتحل بترتيب الوصول)<table><tr><th dir=\"ltr\">P4</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th></tr><tr><td dir=\"ltr\">0–1</td><td dir=\"ltr\">1–3</td><td dir=\"ltr\">3–6</td><td dir=\"ltr\">6–9</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>3</td><td>6</td><td>6</td><td><b>3</b></td></tr><tr><td dir=\"ltr\">P2</td><td>3</td><td>9</td><td>9</td><td><b>6</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>3</td><td>3</td><td><b>1</b></td></tr><tr><td dir=\"ltr\">P4</td><td>1</td><td>1</td><td>1</td><td><b>0</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">19/4 = 4.75</td><td dir=\"ltr\"><b>10/4 = 2.5</b></td></tr></table><br><b>باستخدام الـ bursts المطبوعة:</b><span class=\"ltr\"><b>P1 = 6, P2 = 3, P3 = 5, P4 = 4</b></span>الـ <b>FCFS</b><table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th></tr><tr><td dir=\"ltr\">0–6</td><td dir=\"ltr\">6–9</td><td dir=\"ltr\">9–14</td><td dir=\"ltr\">14–18</td></tr></table>الـ WT بتاعة كل process:<span class=\"ltr\">P1 0, P2 6, P3 9, P4 14</span>والمتوسط <b><bdi dir=\"ltr\">29/4&nbsp;=&nbsp;7.25</bdi></b><br>الـ <b>RR</b> (والـ q بيساوي 3)<table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th></tr><tr><td dir=\"ltr\">0–3</td><td dir=\"ltr\">3–6</td><td dir=\"ltr\">6–9</td><td dir=\"ltr\">9–12</td><td dir=\"ltr\">12–15</td><td dir=\"ltr\">15–17</td><td dir=\"ltr\">17–18</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>6</td><td>15</td><td>15</td><td><b>9</b></td></tr><tr><td dir=\"ltr\">P2</td><td>3</td><td>6</td><td>6</td><td><b>3</b></td></tr><tr><td dir=\"ltr\">P3</td><td>5</td><td>17</td><td>17</td><td><b>12</b></td></tr><tr><td dir=\"ltr\">P4</td><td>4</td><td>18</td><td>18</td><td><b>14</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">56/4 = 14</td><td dir=\"ltr\"><b>38/4 = 9.5</b></td></tr></table>الـ <b>SJF</b><table><tr><th dir=\"ltr\">P2</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P1</th></tr><tr><td dir=\"ltr\">0–3</td><td dir=\"ltr\">3–7</td><td dir=\"ltr\">7–12</td><td dir=\"ltr\">12–18</td></tr></table>الـ WT بتاعة كل process:<span class=\"ltr\">P2 0, P4 3, P3 7, P1 12</span>والمتوسط <b><bdi dir=\"ltr\">22/4&nbsp;=&nbsp;5.5</bdi></b><br><br>في النسختين <b>الـ SJF بيدّي أقل متوسط waiting time</b>."
      },
      {
       "why": "الـ Topic 1، الـ slides 3 و7 و8. اذكر \"resource allocator\" و\"control program\" الاتنين، والـ kernel كمان.",
       "ans": "الـ operating system هو برنامج بيقف <b>وسيط بين الـ user بتاع الكمبيوتر والـ hardware</b>. مفيش تعريف واحد متفق عليه، بس:<br>• <b>الـ OS هو resource allocator</b>: بيدير كل الـ resources وبيحكم بين الطلبات المتعارضة عشان الاستخدام يبقى efficient وعادل.<br>• <b>الـ OS هو control program</b>: بيتحكم في تنفيذ البرامج عشان يمنع الأخطاء والاستخدام الغلط للكمبيوتر.<br>• \"كل حاجة الـ vendor بيبعتهالك لما تطلب operating system\" تقريب كويس (بس بيختلف جدًا).<br>• \"البرنامج الوحيد اللي شغال طول الوقت على الكمبيوتر\" هو الـ <b>kernel</b>. وأي حاجة تانية يا system program (جاي مع الـ OS) يا application program."
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ SRAM (تكنولوجيا الـ cache) هي الأسرع وvolatile. الـ DRAM volatile بس أبطأ. الـ EPROM والـ EEPROM non-volatile.",
       "ow": [
        null,
        "الـ DRAM دي volatile بس أبطأ من الـ SRAM، لأن الـ cells بتاعتها محتاجة refresh؛ بتستخدم للـ main memory، أما الـ SRAM فللـ caches (Topic 1).",
        "الـ EPROM دي read-only memory من النوع non-volatile (فيها الـ bootstrap firmware)، وأبطأ بكتير من الـ SRAM (Topic 1).",
        "الـ EEPROM دي non-volatile (بتحتفظ بالداتا من غير كهربا) وبطيئة في الكتابة، فغلط في الجزئين: لا هي الأسرع ولا هي volatile (Topic 1)."
       ]
      },
      {
       "why": "لو الـ parent خلص من غير ما يعمل <code>wait()</code>، الـ process بتبقى orphan (Topic 2).",
       "ow": [
        "الـ zombie ده العكس: الـ child هو اللي خلص والـ parent لسه عايش ومعملش <code>wait()</code> لسه (Topic 2).",
        null,
        "كلمة \"Main\" مش process state في المحاضرة؛ الـ child اللي الـ parent بتاعه خلص من غير ما يعمل <code>wait()</code> اسمه orphan (Topic 2).",
        "الـ renderer نوع من أنواع الـ processes في Chrome (بيعمل render لصفحات الويب، واحد لكل site)، مش اسم لـ child الـ parent بتاعه مات (Topic 2)."
       ]
      },
      {
       "why": "لما الـ CPU يقلب على process تانية، السيستم بيحفظ الـ state بتاعة القديمة في الـ PCB بتاعها ويحمّل الـ state المحفوظة بتاعة الجديدة؛ ده الـ context switch، والوقت بتاعه overhead صافي (Topic 2، جزء Context Switch).",
       "ow": [
        "كلمة \"Save-and-restore\" بتوصف اللي بيحصل، بس مش المصطلح اللي المحاضرة بتستخدمه؛ العملية اسمها context switch (Topic 2).",
        "كلمة \"State switch\" مش مصطلح في المحاضرة؛ الـ process بتغيّر الـ state بتاعتها (زي الـ ready والـ running والـ waiting)، لكن حفظ وتحميل الـ CPU state ده context switch (Topic 2).",
        null,
        "في اختيار صح: المحاضرة بتعرّف بالظبط عملية احفظ القديم/حمّل الجديد دي إنها context switch (Topic 2)."
       ]
      },
      {
       "why": "الـ Starvation هي المشكلة؛ والـ aging (زيادة الـ priority مع الوقت) هو الحل.",
       "ow": [
        "الـ starvation هي المشكلة نفسها (الـ low-priority processes ممكن عمرها ما تتنفذ)، مش الحل بتاعها (Topic 3، جزء Priority Scheduling).",
        "الـ ready queue بس بتشيل الـ processes اللي مستنية الـ CPU؛ إنك تدخلها مش هيمنع إن الـ low-priority process تتعدّى على طول (Topic 2).",
        "الـ wait queue فيها الـ processes اللي مستنية event زي الـ <bdi dir=\"ltr\">I/O</bdi>؛ مبتعملش حاجة عشان ترفع الـ priority بتاعة process عندها starvation (Topic 2).",
        null
       ]
      },
      {
       "why": "الـ program counter فيه عنوان الـ instruction الجاية اللي هتتنفذ.",
       "ow": [
        null,
        "الـ heap فيه الـ memory اللي بتتحجز dynamically وقت الـ run time، مش عنوان الـ instruction الجاية (Topic 2، جزء process in memory).",
        "الـ data section فيها الـ global والـ static variables، مش عنوان الـ instruction الحالية (Topic 2).",
        "الـ stack فيه data مؤقتة زي الـ function parameters والـ return addresses والـ local variables، مش قيمة الـ program counter (Topic 2)."
       ]
      },
      {
       "why": "الـ SJF بيشغّل أقصر next CPU burst الأول، والمحاضرة بتقول إنه optimal: بيدي أقل average waiting time لأي مجموعة processes (Topic 3، جزء SJF).",
       "ow": [
        "الـ FCFS بيشغّل الـ jobs بترتيب الوصول، فلو أول job طويلة كل الـ jobs القصيرة وراها بتستنى (الـ convoy effect)؛ والـ average waiting time بتاعه عادة أعلى (Topic 3).",
        null,
        "الـ round robin بيدي كل process time quantum عشان الـ response time يبقى كويس، بس الـ average waiting time بتاعه عادة أعلى من الـ SJF (Topic 3).",
        "الـ priority scheduling العادي بيقلل الـ waiting بس لما الـ priority تبقى عكس طول الـ burst، وده بالظبط الـ SJF؛ غير كده ممكن يطلع أسوأ ويعمل starvation (Topic 3)."
       ]
      },
      {
       "why": "الـ long-term (job) scheduler هو اللي بيختار أنهي processes تدخل الـ ready queue؛ بيشتغل على فترات بعيدة (ثواني، دقايق) وبيتحكم في الـ degree of multiprogramming (Topic 2، جزء Schedulers).",
       "ow": [
        "الـ short-term (CPU) scheduler بيختار أنهي process من اللي في الـ ready queue أصلًا تشتغل بعد كده على الـ CPU؛ وبيتنادى كل كام millisecond (Topic 2).",
        "الـ medium-term scheduler بيعمل swap للـ processes برا الـ memory ويرجّعها عشان يقلل الـ degree of multiprogramming؛ مبيدخّلش jobs جديدة للـ ready queue (Topic 2).",
        null,
        "في اختيار مناسب: المحاضرة بتعرّف الـ long-term (job) scheduler إنه اللي بيدخّل الـ processes للـ ready queue (Topic 2)."
       ]
      },
      {
       "why": "الـ Hard (magnetic) disks هي أشهر secondary storage. الـ RAM ده primary storage والـ tape ده tertiary.",
       "ow": [
        "الـ RAM دي الـ main (primary) memory، وهي volatile والـ CPU بيستخدمها مباشرة، مش secondary storage (Topic 1، جزء Storage Structure).",
        "الـ SSDs أسرع وبتنتشر أكتر، بس المحاضرة بتقول إن الـ hard (magnetic) disk هو أشهر secondary storage (Topic 1).",
        "الـ tape drives بطيئة و sequential، وهي <bdi dir=\"ltr\">tertiary/backup&nbsp;storage</bdi>، مش الـ secondary storage المنتشر (Topic 1).",
        null
       ]
      },
      {
       "why": "الـ process اللي خلصت والـ parent بتاعها لسه ماعملش <code>wait()</code> اسمها zombie.",
       "ow": [
        null,
        "الـ orphan ده العكس: الـ parent خلص من غير ما يعمل <code>wait()</code>، أما هنا الـ child هو اللي خلص والـ parent لسه عايش (Topic 2).",
        "كلمة \"Terminated\" دي الـ state النهائية العادية؛ الـ process اللي خلصت والـ entry بتاعها لسه موجود عشان الـ parent معملش <code>wait()</code> اسمها بالتحديد zombie (Topic 2).",
        "الـ init هي أول process بتشتغل وقت الـ boot (وفي الـ Unix بتتبنّى الـ orphans بعدين)؛ مش اسم الـ child اللي خلص والـ parent بتاعه معملش <code>wait()</code> (Topic 2)."
       ]
      },
      {
       "why": "الـ foreground process بيتحكم فيها من الـ user interface؛ والـ background processes مش على الشاشة.",
       "ow": [
        "كلمة \"Main\" مش category في سلايد الـ mobile multitasking؛ الـ app اللي على الشاشة واللي بتتحكم فيها من الـ user interface هي الـ foreground process (Topic 2).",
        null,
        "الـ background processes موجودة في الـ memory وممكن تشتغل، بس مش ظاهرة على الشاشة (Topic 2، جزء Multitasking in Mobile Systems).",
        "كلمة \"Display\" مش process category في المحاضرة؛ المحاضرة بتقسم الـ apps لـ foreground process واحدة وbackground processes (Topic 2)."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ Flash (SSD) بتبقى nonvolatile، والـ access time بتاعها حوالي <bdi dir=\"ltr\">25,000–50,000</bdi> ns مقابل <bdi dir=\"ltr\">80–250</bdi> ns للـ main memory.",
       "ow": [
        null,
        "الجملة صح: الـ flash الـ access بتاعها حوالي <bdi dir=\"ltr\">25,000–50,000</bdi> ns مقابل <bdi dir=\"ltr\">80–250</bdi> ns للـ DRAM، والـ flash دي nonvolatile، فبتحتفظ بالداتا من غير كهربا (Topic 1)."
       ]
      },
      {
       "why": "الـ program هو الـ passive entity المتخزن على الـ disk (executable file)؛ أما الـ process فهي active entity، يعني program وهو بيتنفذ وليه program counter وresources (Topic 2، جزء Process Concept).",
       "ow": [
        "ده بيبدّل الاتنين: الـ program اللي على الـ disk هو الـ passive entity، وبيبقى process active لما الـ executable يتحمّل في الـ memory (Topic 2).",
        null
       ]
      },
      {
       "why": "الـ Hardware interrupts جاية من الأجهزة؛ والـ software interrupts هي <bdi dir=\"ltr\">traps/exceptions</bdi>.",
       "ow": [
        null,
        "الجملة صح: الـ hardware interrupts جاية من الـ device controllers، والـ software interrupts (<bdi dir=\"ltr\">traps/exceptions</bdi>) جاية من errors أو requests من الـ user زي الـ system calls (Topic 1)."
       ]
      },
      {
       "why": "الـ kernel هو البرنامج الوحيد اللي شغال طول الوقت. وأي حاجة تانية system أو application program.",
       "ow": [
        "الـ kernel هو بس \"the one program running at all times\"؛ أي حاجة تانية system program أو application program، مش جزء من الـ kernel (Topic 1).",
        null
       ]
      },
      {
       "why": "الـ bootstrap متخزن في ROM أو EPROM (firmware).",
       "ow": [
        "الـ RAM دي volatile وبتبقى فاضية أول ما الجهاز يفتح، فمينفعش تشيل الـ bootstrap؛ الـ bootstrap متخزن في ROM أو EPROM (firmware) (Topic 1، جزء Computer Startup).",
        null
       ]
      },
      {
       "why": "ده صريح من أنشطة الـ memory-management.",
       "ow": [
        "السلايد بيحط \"allocating and deallocating memory space as needed\" كواحد من أنشطة الـ memory management بتاعة الـ OS، فالجملة غلط (Topic 1).",
        null
       ]
      },
      {
       "why": "المحاضرة بتقولها صريح: \"Solid-state disks – faster than hard disks, nonvolatile\". مفيهاش أجزاء بتتحرك، فمفيش seek ولا rotation delay (Topic 1، جزء Storage Structure).",
       "ow": [
        null,
        "الجملة صح: السلايد بيقول إن الـ solid-state disks أسرع من الـ hard disks (وnonvolatile)؛ ومن غير أجزاء بتتحرك مفيش seek ولا rotational delay (Topic 1)."
       ]
      },
      {
       "why": "الـ parent يا بيشتغل concurrently يا بيستنى لحد ما الـ children يخلصوا (<code>wait()</code>). ولو خلص الأول فعلًا، الـ child بيبقى orphan أو بيتقفل بالـ cascading termination، فـ\"الـ parent بيخلص الأول\" مش قاعدة.",
       "ow": [
        "دي مش قاعدة: الـ parent ممكن يشتغل concurrently مع الـ children أو يعمل <code>wait()</code> لحد ما يخلصوا؛ ولو خلص الأول، الـ child بيبقى orphan أو بيتقفل بالـ cascading termination (Topic 2).",
        null
       ]
      },
      {
       "why": "الـ CPU الواحد بيشغّل process واحدة في المرة؛ والباقي ready أو waiting.",
       "ow": [
        null,
        "الجملة صح: الـ CPU core الواحد بينفذ process واحدة بس في المرة، فكل الـ processes التانية بتبقى في الـ ready أو الـ waiting state (Topic 2، جزء Process State)."
       ]
      },
      {
       "why": "الـ Busy waiting بيضيّع CPU cycles في loop مش بيعمل أي شغل مفيد. معقول بس للأجهزة السريعة جدًا.",
       "ow": [
        "الـ busy waiting بيخلّي الـ CPU مشغول في ولا حاجة مفيدة: بيلف في loop يقرا الـ busy bit، وبيضيّع cycles كانت process تانية تقدر تستخدمها (Topic 8، جزء Polling).",
        null
       ]
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "why": "الـ Topic 2، الـ slides <bdi dir=\"ltr\">3–4</bdi>.",
       "ans": "<table><tr><th dir=\"ltr\">Program</th><th dir=\"ltr\">Process</th></tr><tr><td>كيان passive</td><td>كيان active: برنامج شغال (program in execution)</td></tr><tr><td>متخزن على الـ disk كملف executable</td><td>بتتعمل لما الـ executable يتحمّل في الـ memory</td></tr><tr><td>كود بس (instructions)</td><td>الكود (text) + الـ program counter والـ registers + الـ stack + الـ data section + الـ heap + الـ state (PCB)</td></tr><tr><td>البرنامج الواحد…</td><td>…ممكن يبقى كذا process (زي كذا user بيشغّلوا نفس البرنامج)</td></tr></table>"
      },
      {
       "why": "ارسم الـ diagram وكل transition مكتوب عليها اسمها، وبعدين عرّف الـ 5 states.",
       "ans": "<pre>        admitted            interrupt            exit\n  new ─────────► ready ◄──────────── running ─────────► terminated\n                   ▲   ───────────────►  │\n                   │   scheduler dispatch│\n   I/O or event    │                     │ I/O or event wait\n   completion      └────── waiting ◄─────┘</pre>• الـ <b>new</b>: الـ process بتتعمل.<br>• الـ <b>ready</b>: مستنية تاخد processor.<br>• الـ <b>running</b>: الـ instructions بتتنفذ.<br>• الـ <b>waiting</b>: مستنية event (إن الـ <bdi dir=\"ltr\">I/O</bdi> يخلص، أو signal).<br>• الـ <b>terminated</b>: خلصت تنفيذ."
      },
      {
       "why": "الـ Topic 4، الـ slide 21. مثال بالأرقام بياخد الدرجة كاملة.",
       "ans": "الـ <b>External fragmentation</b>: إجمالي مساحة الـ memory موجود ويكفي الطلب، بس <b>مش contiguous</b> (holes متفرقة بين الـ partitions المتخصصة). بيحصل مع الـ variable partitions والـ segmentation. بيقل بالـ <b>compaction</b> (ممكن بس مع الـ dynamic relocation وقت الـ execution).<br>الـ <b>Internal fragmentation</b>: الـ memory المتخصصة ممكن تبقى <b>أكبر شوية من المطلوب</b>؛ والفرق جوة الـ partition بس مش مستخدم. بيحصل مع الـ fixed-size blocks والـ paging، زي لما الـ page تبقى 2,048 B والـ process تبقى 72,766 B، فآخر page بتستخدم 1,086 B بس، و962 B بيضيعوا."
      },
      {
       "why": "الـ Topic 6، الـ slide 3.",
       "ans": "الـ Deadlock ممكن يحصل لو الـ 4 شروط اتحققوا <b>مع بعض في نفس الوقت</b>:<br>(1) الـ <b>Mutual exclusion</b>، يعني process واحدة بس في المرة تقدر تستخدم الـ resource.<br>(2) الـ <b>Hold and wait</b>، يعني process ماسكة resource واحد على الأقل ومستنية تاخد resources زيادة ماسكاها processes تانية.<br>(3) الـ <b>No preemption</b>: الـ resource مايتسابش غير بمزاج الـ process اللي ماسكاه، بعد ما تخلّص الـ task بتاعتها.<br>(4) الـ <b>Circular wait</b>: فيه مجموعة <bdi dir=\"ltr\">{P0, …, Pn}</bdi> من الـ processes المستنية فيها P0 مستنية P1، وP1 مستنية P2، …، وPn−1 مستنية Pn وPn مستنية P0."
      },
      {
       "why": "الـ Topic 7، الـ slides <bdi dir=\"ltr\">28–33</bdi>.",
       "ans": "الـ <b>Linked allocation</b>: كل file عبارة عن linked list من disk blocks ممكن تبقى متفرقة في أي حتة. كل block فيه pointer للي بعده والـ file بيخلص عند null pointer؛ والـ directory فيه الـ start (والـ end) block. + مفيش external fragmentation، مفيش compaction، مش محتاج تعلن الحجم. − الـ reliability (pointers تضيع أو تبوظ)، الوصول لـ block بياخد <bdi dir=\"ltr\">I/Os</bdi> وseeks كتير، مساحة للـ pointers. (نوع الـ FAT: الـ links محفوظة في table.)<br>الـ <b>Indexed allocation</b>: كل file ليه <b>index block</b> خاص بيه فيه pointers للـ data blocks بتاعته؛ والـ directory بيشاور على الـ index block. + Random access، وdynamic access من غير external fragmentation. − الـ overhead بتاع الـ index block. file حجمه 256 KB بـ blocks حجمها <bdi dir=\"ltr\">512-byte</bdi> محتاج index block واحد بس؛ والأحجام اللي مش محدودة بتستخدم linked scheme من الـ index blocks."
      },
      {
       "why": "المرجع: Topic 1 slide 20 وTopic 8 slide 11.",
       "ans": "• بيستخدم مع الـ <bdi dir=\"ltr\">I/O&nbsp;devices</bdi> السريعة اللي بتنقل بسرعة قريبة من سرعة الـ memory.<br>• بيتجنب الـ <bdi dir=\"ltr\">programmed&nbsp;I/O</bdi> (byte واحد في المرة) في نقل الداتا الكبيرة: الـ controller بينقل <b>blocks</b> مباشرة بين الجهاز والـ main memory <b>من غير تدخل الـ CPU</b> (bypasses the CPU).<br>• <b>فيه interrupt واحد بس لكل block</b> بدل واحد لكل byte، فـ interrupts وcontext switches أقل.<br>• الـ CPU بيبقى فاضي يعمل شغل تاني وقت النقل. الـ cycle stealing ليه تمن بسيط، بس برضه أكفأ بكتير."
      }
     ]
    },
    {
     "items": [
      {
       "why": "لما يبقى فيه arrival times استخدم دايمًا القانون ده:<span class=\"ltr\">WT = Completion − Arrival − Burst</span>الـ SRTF chart هو مثال المحاضرة بالظبط (<bdi dir=\"ltr\">26/4&nbsp;=&nbsp;6.5</bdi>). في الـ RR، الـ processes اللي وصلت أثناء أول quantum لـ P1 (عند <bdi dir=\"ltr\">1,&nbsp;2,&nbsp;3</bdi>) بتدخل الـ queue قبل ما P1 ترجع عند <bdi dir=\"ltr\">t&nbsp;=&nbsp;4</bdi>.",
       "ans": "الـ <b>Preemptive SJF (SRTF)</b>: عند <bdi dir=\"ltr\">t&nbsp;=&nbsp;1</bdi> الـ P2 (4) أقل من اللي فاضل من P1 وهو 7، فـ P1 بتتعملها preempt؛ وعند <bdi dir=\"ltr\">t&nbsp;=&nbsp;5</bdi> الترتيب بيبقى:<span class=\"ltr\">P4 (5) &lt; P1 (7) &lt; P3 (9)</span><table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P3</th></tr><tr><td dir=\"ltr\">0–1</td><td dir=\"ltr\">1–5</td><td dir=\"ltr\">5–10</td><td dir=\"ltr\">10–17</td><td dir=\"ltr\">17–26</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Arrival</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>0</td><td>8</td><td>17</td><td>17</td><td><b>9</b></td></tr><tr><td dir=\"ltr\">P2</td><td>1</td><td>4</td><td>5</td><td>4</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>9</td><td>26</td><td>24</td><td><b>15</b></td></tr><tr><td dir=\"ltr\">P4</td><td>3</td><td>5</td><td>10</td><td>7</td><td><b>2</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td></td><td dir=\"ltr\">52/4 = 13</td><td dir=\"ltr\"><b>26/4 = 6.5</b></td></tr></table>الـ <b>FCFS</b><table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th></tr><tr><td dir=\"ltr\">0–8</td><td dir=\"ltr\">8–12</td><td dir=\"ltr\">12–21</td><td dir=\"ltr\">21–26</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Arrival</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>0</td><td>8</td><td>8</td><td>8</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P2</td><td>1</td><td>4</td><td>12</td><td>11</td><td><b>7</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>9</td><td>21</td><td>19</td><td><b>10</b></td></tr><tr><td dir=\"ltr\">P4</td><td>3</td><td>5</td><td>26</td><td>23</td><td><b>18</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td></td><td dir=\"ltr\">61/4 = 15.25</td><td dir=\"ltr\"><b>35/4 = 8.75</b></td></tr></table>الـ <b>Priority</b> (الـ 1 هو الأعلى): الـ P1 بتشتغل الأول؛ وعند <bdi dir=\"ltr\">t&nbsp;=&nbsp;8</bdi> الـ processes الجاهزة هي:<span class=\"ltr\">P3 (2), P4 (3), P2 (5)</span><table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P2</th></tr><tr><td dir=\"ltr\">0–8</td><td dir=\"ltr\">8–17</td><td dir=\"ltr\">17–22</td><td dir=\"ltr\">22–26</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Arrival</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>0</td><td>8</td><td>8</td><td>8</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P2</td><td>1</td><td>4</td><td>26</td><td>25</td><td><b>21</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>9</td><td>17</td><td>15</td><td><b>6</b></td></tr><tr><td dir=\"ltr\">P4</td><td>3</td><td>5</td><td>22</td><td>19</td><td><b>14</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td></td><td dir=\"ltr\">67/4 = 16.75</td><td dir=\"ltr\"><b>41/4 = 10.25</b></td></tr></table>الـ <b><bdi dir=\"ltr\">RR&nbsp;(q&nbsp;=&nbsp;4)</bdi></b>: الـ queue بعد أول quantum لـ P1 بتبقى:<span class=\"ltr\">P2, P3, P4, P1</span><table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P3</th></tr><tr><td dir=\"ltr\">0–4</td><td dir=\"ltr\">4–8</td><td dir=\"ltr\">8–12</td><td dir=\"ltr\">12–16</td><td dir=\"ltr\">16–20</td><td dir=\"ltr\">20–24</td><td dir=\"ltr\">24–25</td><td dir=\"ltr\">25–26</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Arrival</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>0</td><td>8</td><td>20</td><td>20</td><td><b>12</b></td></tr><tr><td dir=\"ltr\">P2</td><td>1</td><td>4</td><td>8</td><td>7</td><td><b>3</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>9</td><td>26</td><td>24</td><td><b>15</b></td></tr><tr><td dir=\"ltr\">P4</td><td>3</td><td>5</td><td>25</td><td>22</td><td><b>17</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td></td><td dir=\"ltr\">73/4 = 18.25</td><td dir=\"ltr\"><b>47/4 = 11.75</b></td></tr></table><b>في الجزء c</b>، أقل متوسط waiting time هو <b>الـ preemptive SJF (SRTF)</b> بـ <bdi dir=\"ltr\">6.5&nbsp;ms</bdi>، والباقيين:<span class=\"ltr\">FCFS 8.75, priority 10.25, RR 11.75</span>"
      },
      {
       "why": "أول 4 pages مختلفة بيملوا الـ 4 frames (4 faults). بعد كده الـ FIFO بيطرد بترتيب التحميل (<bdi dir=\"ltr\">5,&nbsp;7,&nbsp;6,&nbsp;9,&nbsp;3…</bdi>). الـ OPT: عند \"3\" اطرد 5 (هتتستخدم أبعد حاجة)؛ عند \"4\" اطرد 6؛ عند \"6\" اطرد 4 أو 3 (مش هيتستخدموا تاني)؛ عند \"5\" اطرد واحدة مش هتتستخدم تاني. الـ LRU: عند \"3\" اطرد 5؛ عند \"4\" اطرد 6؛ عند \"6\" اطرد 4؛ عند \"5\" اطرد 3.",
       "ans": "الـ <b>FIFO</b> بيدّي <b>10 page faults</b><table><tr><th dir=\"ltr\">Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>9</th><th>6</th></tr><tr><td dir=\"ltr\">F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td dir=\"ltr\">F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td></tr></table><br>الـ <b>Optimal</b> بيدّي <b>8 page faults</b><table><tr><th dir=\"ltr\">Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>9</th><th>6</th></tr><tr><td dir=\"ltr\">F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td></tr><tr><td dir=\"ltr\">F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td></tr></table><br>الـ <b>LRU</b> بيدّي <b>8 page faults</b><table><tr><th dir=\"ltr\">Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>9</th><th>6</th></tr><tr><td dir=\"ltr\">F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td dir=\"ltr\">F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td></tr></table><br>(الرقم الـ bold معناه page لسه متحمّلة؛ والـ F معناها fault.)"
      },
      {
       "why": "اتشيك الأول: مجموع columns الـ Allocation زائد الـ Available لازم يساوي الإجماليات:<span class=\"ltr\">(2, 9, 10, 12) + (1, 5, 2, 0) = (3, 14, 12, 12) ✓</span> الـ Work في الآخر لازم يساوي الإجماليات، ودي طريقة كويسة تتأكد بيها من نفسك. فيه ترتيبات safe تانية صح (زي <bdi dir=\"ltr\">P0, P3, P2, P4, P1</bdi>). أي sequence صح ومعاها الـ Work trace بتاخد الدرجات.",
       "ans": "<span class=\"ltr\"><b>a. Need = Max − Allocation</b></span><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">A B C D</th></tr><tr><td dir=\"ltr\">P0</td><td>0 0 0 0</td></tr><tr><td dir=\"ltr\">P1</td><td>0 7 5 0</td></tr><tr><td dir=\"ltr\">P2</td><td>1 0 0 2</td></tr><tr><td dir=\"ltr\">P3</td><td>0 0 2 0</td></tr><tr><td dir=\"ltr\">P4</td><td>0 6 4 2</td></tr></table><b>b. الـ Safety algorithm</b>، والـ Work بيبدأ من الـ Available:<span class=\"ltr\">Work = Available = (1,5,2,0)</span><span class=\"ltr\">P0: (0,0,0,0) ≤ Work ✓ → Work = (1,5,2,0) + (0,0,1,2) = <b>(1,5,3,2)</b></span><span class=\"ltr\">P1: (0,7,5,0) ≤ (1,5,3,2)? ✗ (B: 7 &gt; 5)</span><span class=\"ltr\">P2: (1,0,0,2) ≤ (1,5,3,2) ✓ → Work = (1,5,3,2) + (1,3,5,4) = <b>(2,8,8,6)</b></span><span class=\"ltr\">P3: (0,0,2,0) ✓ → Work = (2,8,8,6) + (0,6,3,2) = <b>(2,14,11,8)</b></span><span class=\"ltr\">P4: (0,6,4,2) ✓ → Work = (2,14,11,8) + (0,0,1,4) = <b>(2,14,12,12)</b></span><span class=\"ltr\">P1: (0,7,5,0) ✓ → Work = (2,14,12,12) + (1,0,0,0) = <b>(3,14,12,12)</b></span>وده بيساوي إجمالي الـ instances ✓<br>كل الـ Finish بقت true، يبقى السيستم <b>في safe state</b>، والـ safe sequence هي <b><bdi dir=\"ltr\">&lt;P0, P2, P3, P4, P1&gt;</bdi></b>."
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "why": "كله بيوصل عند 0، فالـ WT بيساوي completion − burst. في الـ RR لما <bdi dir=\"ltr\">q&nbsp;=&nbsp;1</bdi>، اكتب اللفة كاملة ووضّح كل process خلصت إمتى. الـ completion times بتاعتها:<span class=\"ltr\">P4 4, P3 8, P2 11, P5 14, P1 18</span>",
       "ans": "الـ <b>SJF</b><table><tr><th dir=\"ltr\">P4</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P5</th><th dir=\"ltr\">P1</th></tr><tr><td dir=\"ltr\">0–1</td><td dir=\"ltr\">1–3</td><td dir=\"ltr\">3–6</td><td dir=\"ltr\">6–10</td><td dir=\"ltr\">10–18</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>8</td><td>18</td><td>18</td><td><b>10</b></td></tr><tr><td dir=\"ltr\">P2</td><td>3</td><td>6</td><td>6</td><td><b>3</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>3</td><td>3</td><td><b>1</b></td></tr><tr><td dir=\"ltr\">P4</td><td>1</td><td>1</td><td>1</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P5</td><td>4</td><td>10</td><td>10</td><td><b>6</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">38/5 = 7.6</td><td dir=\"ltr\"><b>20/5 = 4</b></td></tr></table>الـ <b><bdi dir=\"ltr\">RR&nbsp;(q&nbsp;=&nbsp;1)</bdi></b>: لف على <bdi dir=\"ltr\">P1 P2 P3 P4 P5</bdi>؛ والـ P4 بتخلص عند 4، وP3 عند 8، وP2 عند 11، وP5 عند 14، وبعدين P1 بتشتغل لوحدها لحد 18.<table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P5</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P5</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P5</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P5</th><th dir=\"ltr\">P1</th></tr><tr><td dir=\"ltr\">0–1</td><td dir=\"ltr\">1–2</td><td dir=\"ltr\">2–3</td><td dir=\"ltr\">3–4</td><td dir=\"ltr\">4–5</td><td dir=\"ltr\">5–6</td><td dir=\"ltr\">6–7</td><td dir=\"ltr\">7–8</td><td dir=\"ltr\">8–9</td><td dir=\"ltr\">9–10</td><td dir=\"ltr\">10–11</td><td dir=\"ltr\">11–12</td><td dir=\"ltr\">12–13</td><td dir=\"ltr\">13–14</td><td dir=\"ltr\">14–18</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>8</td><td>18</td><td>18</td><td><b>10</b></td></tr><tr><td dir=\"ltr\">P2</td><td>3</td><td>11</td><td>11</td><td><b>8</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>8</td><td>8</td><td><b>6</b></td></tr><tr><td dir=\"ltr\">P4</td><td>1</td><td>4</td><td>4</td><td><b>3</b></td></tr><tr><td dir=\"ltr\">P5</td><td>4</td><td>14</td><td>14</td><td><b>10</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">55/5 = 11</td><td dir=\"ltr\"><b>37/5 = 7.4</b></td></tr></table>الـ <b>Priority</b><table><tr><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P5</th></tr><tr><td dir=\"ltr\">0–3</td><td dir=\"ltr\">3–5</td><td dir=\"ltr\">5–13</td><td dir=\"ltr\">13–14</td><td dir=\"ltr\">14–18</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>8</td><td>13</td><td>13</td><td><b>5</b></td></tr><tr><td dir=\"ltr\">P2</td><td>3</td><td>3</td><td>3</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>5</td><td>5</td><td><b>3</b></td></tr><tr><td dir=\"ltr\">P4</td><td>1</td><td>14</td><td>14</td><td><b>13</b></td></tr><tr><td dir=\"ltr\">P5</td><td>4</td><td>18</td><td>18</td><td><b>14</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">53/5 = 10.6</td><td dir=\"ltr\"><b>35/5 = 7</b></td></tr></table><b>(3)</b> أقل متوسط waiting time هو <b>الـ SJF</b> بـ <bdi dir=\"ltr\">4&nbsp;ms</bdi>، والباقيين:<span class=\"ltr\">priority 7, RR 7.4</span>والـ FCFS كان هيبقى 9.2."
      },
      {
       "why": "مثال المحاضرة بالظبط.",
       "ans": "<table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">First-fit</th><th dir=\"ltr\">Best-fit</th><th dir=\"ltr\">Worst-fit</th></tr><tr><td dir=\"ltr\">212K</td><td>500K (فاضل 288)</td><td>300K (فاضل 88)</td><td>600K (فاضل 388)</td></tr><tr><td dir=\"ltr\">417K</td><td>600K (فاضل 183)</td><td>500K (فاضل 83)</td><td>500K (فاضل 83)</td></tr><tr><td dir=\"ltr\">112K</td><td>الـ hole اللي 288K في الـ 500K</td><td>200K (فاضل 88)</td><td>الـ hole اللي 388K في الـ 600K</td></tr><tr><td dir=\"ltr\">426K</td><td><b>لازم يستنى</b></td><td>600K (فاضل 174)</td><td><b>لازم يستنى</b></td></tr></table>الـ <b>Best-fit</b> هو الأكفأ هنا: هو الـ algorithm الوحيد اللي بيدّي مكان للأربع processes."
      },
      {
       "why": "نفس string الـ <bdi dir=\"ltr\">2024/25</bdi> من غير الـ \"9\" اللي قبل الأخير (اللي كان hit هناك)، فالأعداد زي ما هي (<bdi dir=\"ltr\">10&nbsp;/&nbsp;8&nbsp;/&nbsp;8</bdi>). وهنا الـ LRU صادف إنه يساوي الـ Optimal.",
       "ans": "الـ <b>FIFO</b> بيدّي <b>10 page faults</b><table><tr><th dir=\"ltr\">Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>6</th></tr><tr><td dir=\"ltr\">F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td dir=\"ltr\">F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td></tr></table><br>الـ <b>Optimal</b> بيدّي <b>8 page faults</b><table><tr><th dir=\"ltr\">Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>6</th></tr><tr><td dir=\"ltr\">F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td dir=\"ltr\">F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td></tr></table><br>الـ <b>LRU</b> بيدّي <b>8 page faults</b><table><tr><th dir=\"ltr\">Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>6</th></tr><tr><td dir=\"ltr\">F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td dir=\"ltr\">F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td></tr></table>"
      },
      {
       "why": "حتى لو الـ <bdi dir=\"ltr\">Available&nbsp;=&nbsp;0</bdi> السيستم ممكن يبقى safe، لأن P0 وP2 مش محتاجين حاجة زيادة وبيسيبوا الـ resources بتاعتهم. قارن بورقة <bdi dir=\"ltr\">2025/26</bdi>، اللي فيها الـ <bdi dir=\"ltr\">Max&nbsp;P2&nbsp;=&nbsp;3&nbsp;0&nbsp;4</bdi> بيخليه unsafe.",
       "ans": "<b>(1) الـ Need</b>:<span class=\"ltr\">Need = Max − Allocation</span><span class=\"ltr\">P0 (0,0,0), P1 (2,0,2), P2 (0,0,0), P3 (1,0,0), P4 (0,0,2)</span><b>(2)</b> الـ Work بيبدأ (0,0,0):<span class=\"ltr\">P0 (0,0,0) ✓ → Work = (0,1,0)</span><span class=\"ltr\">P1 (2,0,2)? ✗</span><span class=\"ltr\">P2 (0,0,0) ✓ → Work = (0,1,0) + (3,0,3) = (3,1,3)</span><span class=\"ltr\">P3 (1,0,0) ✓ → (3,1,3) + (2,1,1) = (5,2,4)</span><span class=\"ltr\">P4 (0,0,2) ✓ → (5,2,4) + (0,0,2) = (5,2,6)</span><span class=\"ltr\">P1 (2,0,2) ✓ → (5,2,6) + (2,0,0) = (7,2,6)</span>وده بيساوي الإجماليات ✓<br>السيستم <b>Safe</b>، والـ sequence هي <b><bdi dir=\"ltr\">&lt;P0, P2, P3, P4, P1&gt;</bdi></b>."
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ Topic 1، الـ slide 3.",
       "ans": "(1) <b>تشغيل برامج الـ user</b> وتسهيل حل مشاكل الـ user.<br>(2) إن الـ computer system يبقى <b>مريح (convenient)</b> في الاستخدام.<br>(3) استخدام الـ hardware بطريقة <b>efficient</b>."
      },
      {
       "why": "الـ Topic 2، الـ slides <bdi dir=\"ltr\">12–13</bdi>.",
       "ans": "<table><tr><th></th><th dir=\"ltr\">Short-term (CPU scheduler)</th><th dir=\"ltr\">Medium-term</th><th dir=\"ltr\">Long-term (job scheduler)</th></tr><tr><td>الوظيفة</td><td>بيختار أنهي ready process تتنفذ بعد كده ويدّيها الـ CPU</td><td>بيشيل processes من الـ memory للـ disk ويرجّعها بعدين عشان تكمّل (swapping)</td><td>بيختار أنهي processes تدخل الـ ready queue</td></tr><tr><td>بيشتغل كل قد إيه</td><td>كتير جدًا (ms)، فلازم يبقى سريع</td><td>من وقت للتاني</td><td>قليل (ثواني، دقايق)، فممكن يبقى بطيء</td></tr><tr><td>التأثير</td><td>بيقرر الـ CPU allocation</td><td>بيقلل الـ degree of multiprogramming</td><td>بيتحكم في الـ degree of multiprogramming</td></tr></table>"
      },
      {
       "why": "الـ Topic 7، الـ slides 26 و31–33.",
       "ans": "الأنواع هي الـ <b>contiguous</b> والـ <b>linked</b> والـ <b>indexed</b> allocation.<br><br>الـ <b>Indexed allocation</b>: كل file ليه <b><bdi dir=\"ltr\">index block(s)</bdi></b> خاص بيه، array من الـ pointers للـ data blocks بتاعته (الـ logical view هنا هو index table بتشاور على blocks متفرقة). الـ directory entry فيه رقم الـ index block، زي الـ file اللي اسمه jeep، الـ index block بتاعه رقم 19 وفيه:<span class=\"ltr\">9, 16, 1, 10, 25, −1, …</span>والـ entry رقم i بيشاور على الـ block رقم i في الـ file.<br>• محتاج index table.<br>• بيدعم <b>random (direct) access</b>.<br>• الـ dynamic access <b>من غير external fragmentation</b>، بس فيه <b>overhead الـ index block</b>.<br>• مثال: file أقصاه 256 KB بـ blocks حجمها <bdi dir=\"ltr\">512-byte</bdi>، يعني 512 block، فمحتاجين <b>index block واحد</b> بس.<br>• الـ files اللي طولها مش محدود: <b>linked scheme</b>، الـ index blocks بتتربط ببعض (من غير حد للحجم)."
      },
      {
       "why": "الـ Topic 8، الـ slide 12.",
       "ans": "(1) الـ Device driver بيتقاله ينقل داتا الـ disk لـ buffer عند address X.<br>(2) الـ Device driver بيقول للـ disk controller ينقل C bytes من الـ disk للـ buffer عند address X.<br>(3) الـ Disk controller بيبدأ الـ DMA transfer.<br>(4) الـ Disk controller بيبعت كل byte للـ DMA controller.<br>(5) الـ DMA controller بينقل الـ bytes للـ buffer X، وبيزوّد الـ memory address ويقلل C لحد ما <bdi dir=\"ltr\">C&nbsp;=&nbsp;0</bdi>.<br>(6) لما <bdi dir=\"ltr\">C&nbsp;=&nbsp;0</bdi>، الـ DMA بيعمل interrupt للـ CPU عشان يقول إن النقل خلص."
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "why": "تتبع الـ RR: اللفة الأولى P0 P1 P2 P3 P4 (<bdi dir=\"ltr\">0–10</bdi>)؛ اللفة التانية P0 P1، وبعدين P2 بتخلص عند 15، وP3، وP4 (لحد 19)؛ اللفة التالتة P0 و P1، وبعدين P3 بتخلص عند 25، وP4 عند 26؛ وبعدين P0 <bdi dir=\"ltr\">26–28</bdi>، وP1 بتخلص عند 29، وP0 بتخلص عند 31.",
       "ans": "الـ <b>FCFS</b><table><tr><th dir=\"ltr\">P0</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th></tr><tr><td dir=\"ltr\">0–10</td><td dir=\"ltr\">10–17</td><td dir=\"ltr\">17–20</td><td dir=\"ltr\">20–26</td><td dir=\"ltr\">26–31</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P0</td><td>10</td><td>10</td><td>10</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P1</td><td>7</td><td>17</td><td>17</td><td><b>10</b></td></tr><tr><td dir=\"ltr\">P2</td><td>3</td><td>20</td><td>20</td><td><b>17</b></td></tr><tr><td dir=\"ltr\">P3</td><td>6</td><td>26</td><td>26</td><td><b>20</b></td></tr><tr><td dir=\"ltr\">P4</td><td>5</td><td>31</td><td>31</td><td><b>26</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">104/5 = 20.8</td><td dir=\"ltr\"><b>73/5 = 14.6</b></td></tr></table>الـ <b>SJF</b><table><tr><th dir=\"ltr\">P2</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P0</th></tr><tr><td dir=\"ltr\">0–3</td><td dir=\"ltr\">3–8</td><td dir=\"ltr\">8–14</td><td dir=\"ltr\">14–21</td><td dir=\"ltr\">21–31</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P0</td><td>10</td><td>31</td><td>31</td><td><b>21</b></td></tr><tr><td dir=\"ltr\">P1</td><td>7</td><td>21</td><td>21</td><td><b>14</b></td></tr><tr><td dir=\"ltr\">P2</td><td>3</td><td>3</td><td>3</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P3</td><td>6</td><td>14</td><td>14</td><td><b>8</b></td></tr><tr><td dir=\"ltr\">P4</td><td>5</td><td>8</td><td>8</td><td><b>3</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">77/5 = 15.4</td><td dir=\"ltr\"><b>46/5 = 9.2</b></td></tr></table>الـ <b>Priority</b><table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P0</th></tr><tr><td dir=\"ltr\">0–7</td><td dir=\"ltr\">7–12</td><td dir=\"ltr\">12–15</td><td dir=\"ltr\">15–21</td><td dir=\"ltr\">21–31</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P0</td><td>10</td><td>31</td><td>31</td><td><b>21</b></td></tr><tr><td dir=\"ltr\">P1</td><td>7</td><td>7</td><td>7</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P2</td><td>3</td><td>15</td><td>15</td><td><b>12</b></td></tr><tr><td dir=\"ltr\">P3</td><td>6</td><td>21</td><td>21</td><td><b>15</b></td></tr><tr><td dir=\"ltr\">P4</td><td>5</td><td>12</td><td>12</td><td><b>7</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">86/5 = 17.2</td><td dir=\"ltr\"><b>55/5 = 11</b></td></tr></table>الـ <b><bdi dir=\"ltr\">RR&nbsp;(q&nbsp;=&nbsp;2)</bdi></b><table><tr><th dir=\"ltr\">P0</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P0</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P0</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P0</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P0</th></tr><tr><td dir=\"ltr\">0–2</td><td dir=\"ltr\">2–4</td><td dir=\"ltr\">4–6</td><td dir=\"ltr\">6–8</td><td dir=\"ltr\">8–10</td><td dir=\"ltr\">10–12</td><td dir=\"ltr\">12–14</td><td dir=\"ltr\">14–15</td><td dir=\"ltr\">15–17</td><td dir=\"ltr\">17–19</td><td dir=\"ltr\">19–21</td><td dir=\"ltr\">21–23</td><td dir=\"ltr\">23–25</td><td dir=\"ltr\">25–26</td><td dir=\"ltr\">26–28</td><td dir=\"ltr\">28–29</td><td dir=\"ltr\">29–31</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P0</td><td>10</td><td>31</td><td>31</td><td><b>21</b></td></tr><tr><td dir=\"ltr\">P1</td><td>7</td><td>29</td><td>29</td><td><b>22</b></td></tr><tr><td dir=\"ltr\">P2</td><td>3</td><td>15</td><td>15</td><td><b>12</b></td></tr><tr><td dir=\"ltr\">P3</td><td>6</td><td>25</td><td>25</td><td><b>19</b></td></tr><tr><td dir=\"ltr\">P4</td><td>5</td><td>26</td><td>26</td><td><b>21</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">126/5 = 25.2</td><td dir=\"ltr\"><b>95/5 = 19</b></td></tr></table><b>(3)</b> أقل متوسط waiting time هو <b>الـ SJF</b> بـ <bdi dir=\"ltr\">9.2&nbsp;ms</bdi>، والباقيين:<span class=\"ltr\">FCFS 14.6, priority 11, RR 19</span>"
      },
      {
       "why": "في الـ first-fit، الـ 130K بيروح الـ partition اللي 150K لأنه أول hole بالترتيب كبير كفاية، حتى لو الـ 270K المتبقي كمان ينفع.",
       "ans": "<table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">First-fit</th><th dir=\"ltr\">Best-fit</th><th dir=\"ltr\">Worst-fit</th></tr><tr><td dir=\"ltr\">230K</td><td>500K (فاضل 270)</td><td>300K (فاضل 70)</td><td>600K (فاضل 370)</td></tr><tr><td dir=\"ltr\">420K</td><td>600K (فاضل 180)</td><td>500K (فاضل 80)</td><td>500K (فاضل 80)</td></tr><tr><td dir=\"ltr\">130K</td><td>150K (فاضل 20)</td><td>150K (فاضل 20)</td><td>الـ hole اللي 370K في الـ 600K (فاضل 240)</td></tr><tr><td dir=\"ltr\">450K</td><td><b>لازم يستنى</b> (الـ holes 20، 270، 300، 180)</td><td>600K (فاضل 150)</td><td><b>لازم يستنى</b> (أكبر hole هو 300)</td></tr></table>الـ <b>Best-fit</b> هو اللي بيستخدم الـ memory بأكفأ طريقة: الأربع processes اتحطوا."
      },
      {
       "why": "ده string المحاضرة بس الـ pages متغيرة أساميها كده:<span class=\"ltr\">7→5, 0→8, 1→6</span>فالإجابات هي إجابات المحاضرة:<span class=\"ltr\">15 / 9 / 12</span>",
       "ans": "الـ <b>FIFO</b> بيدّي <b>15</b><table><tr><th dir=\"ltr\">Ref</th><th>5</th><th>8</th><th>6</th><th>2</th><th>8</th><th>3</th><th>8</th><th>4</th><th>2</th><th>3</th><th>8</th><th>3</th><th>8</th><th>3</th><th>2</th><th>6</th><th>2</th><th>8</th><th>6</th><th>5</th><th>8</th><th>6</th></tr><tr><td dir=\"ltr\">F1</td><td><b>5</b></td><td>5</td><td>5</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td><b>4</b></td><td>4</td><td>4</td><td><b>8</b></td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>8</b></td><td>8</td><td>8</td><td>8</td><td><b>3</b></td><td>3</td><td>3</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>8</b></td><td>8</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td><b>8</b></td><td>8</td><td>8</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>6</b></td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td></tr></table><br>الـ <b>Optimal</b> بيدّي <b>9</b><table><tr><th dir=\"ltr\">Ref</th><th>5</th><th>8</th><th>6</th><th>2</th><th>8</th><th>3</th><th>8</th><th>4</th><th>2</th><th>3</th><th>8</th><th>3</th><th>8</th><th>3</th><th>2</th><th>6</th><th>2</th><th>8</th><th>6</th><th>5</th><th>8</th><th>6</th></tr><tr><td dir=\"ltr\">F1</td><td><b>5</b></td><td>5</td><td>5</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>8</b></td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td><b>4</b></td><td>4</td><td>4</td><td><b>8</b></td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td></tr></table><br>الـ <b>LRU</b> بيدّي <b>12</b><table><tr><th dir=\"ltr\">Ref</th><th>5</th><th>8</th><th>6</th><th>2</th><th>8</th><th>3</th><th>8</th><th>4</th><th>2</th><th>3</th><th>8</th><th>3</th><th>8</th><th>3</th><th>2</th><th>6</th><th>2</th><th>8</th><th>6</th><th>5</th><th>8</th><th>6</th></tr><tr><td dir=\"ltr\">F1</td><td><b>5</b></td><td>5</td><td>5</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td><b>4</b></td><td>4</td><td>4</td><td><b>8</b></td><td>8</td><td>8</td><td>8</td><td>8</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>8</b></td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>8</b></td><td>8</td><td>8</td><td>8</td><td>8</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td><b>3</b></td><td>3</td><td>3</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td></td></tr></table>"
      },
      {
       "why": "تشيك الإجماليات: مجموع الـ Allocation زائد الـ Available:<span class=\"ltr\">(2, 9, 10) + (1, 5, 2) = (3, 14, 12) ✓</span>",
       "ans": "<b>(1) الـ Need</b>:<span class=\"ltr\">P0 (0,0,0), P1 (0,7,5), P2 (1,0,0), P3 (0,0,2), P4 (0,6,4)</span><b>(2)</b> الـ Work بيبدأ (1,5,2):<span class=\"ltr\">P0 ✓ → (1,5,3)</span><span class=\"ltr\">P1 (0,7,5)? ✗ (B)</span><span class=\"ltr\">P2 (1,0,0) ✓ → (1,5,3) + (1,3,5) = (2,8,8)</span><span class=\"ltr\">P3 (0,0,2) ✓ → (2,8,8) + (0,6,3) = (2,14,11)</span><span class=\"ltr\">P4 (0,6,4) ✓ → (2,14,11) + (0,0,1) = (2,14,12)</span><span class=\"ltr\">P1 (0,7,5) ✓ → (2,14,12) + (1,0,0) = (3,14,12)</span>وده بيساوي الإجماليات ✓<br>السيستم <b>Safe</b>، والـ sequence هي <b><bdi dir=\"ltr\">&lt;P0, P2, P3, P4, P1&gt;</bdi></b>."
      }
     ]
    },
    {
     "items": [
      {
       "why": "المرجع: Topic 1.",
       "ans": "برنامج بيقف وسيط بين الـ user والـ hardware. الـ OS هو <b>resource allocator</b> (بيدير كل الـ resources؛ وبيحكم بين الطلبات المتعارضة عشان الاستخدام يبقى efficient وعادل) و<b>control program</b> (بيتحكم في تنفيذ البرامج عشان يمنع الأخطاء والاستخدام الغلط). البرنامج الوحيد اللي شغال طول الوقت هو الـ <b>kernel</b>؛ وأي حاجة تانية system program أو application program."
      },
      {
       "why": "المرجع: Topic 2.",
       "ans": "الـ Short-term (CPU scheduler): بيختار الـ ready process الجاية للـ CPU؛ بيشتغل كل كام ms، فلازم يبقى سريع.<br>الـ Medium-term: بيعمل swap للـ processes من الـ memory للـ disk ويرجّعها تاني، عشان يقلل الـ degree of multiprogramming.<br>الـ Long-term (job scheduler): بيختار أنهي processes تدخل الـ ready queue؛ بيشتغل قليل (ثواني، دقايق)؛ وبيتحكم في الـ degree of multiprogramming."
      },
      {
       "why": "الـ Topic 3، الـ slides <bdi dir=\"ltr\">3–5</bdi>.",
       "ans": "الـ <b>Non-preemptive</b>: الـ scheduling بيحصل بس لما الـ process تتحول من running لـ waiting أو تخلص (الحالات 1 و4). أول ما الـ process تاخد الـ CPU بتفضل ماسكاه لحد ما تسيبه. أمثلة: FCFS و SJF و non-preemptive priority.<br>الـ <b>Preemptive</b>: الـ scheduling بيحصل كمان لما الـ process تروح من running لـ ready، أو من waiting لـ ready (الحالات 2 و3)، فالـ CPU ممكن يتاخد منها. أمثلة: RR و SRTF و preemptive priority. ممكن يعمل race conditions على الداتا المشتركة. بيستخدمه Windows وmacOS وLinux وUNIX."
      },
      {
       "why": "المرجع: Topic 4.",
       "ans": "<table><tr><th dir=\"ltr\">Paging</th><th dir=\"ltr\">Segmentation</th></tr><tr><td>الـ pages/frames ثابتة الحجم</td><td>الـ segments منطقية وأحجامها متغيرة</td></tr><tr><td>مش باين للـ user</td><td>بيطابق نظرة الـ user (زي الـ main والـ stack والـ functions…)</td></tr><tr><td>الـ address فيه page p و offset d، والـ page table بتعمل mapping من الـ p للـ frame</td><td>الـ address فيه segment s و offset d، والـ segment table فيها base و limit</td></tr><tr><td>مفيش external fragmentation؛ فيه internal fragmentation</td><td>مفيش internal؛ فيه external fragmentation</td></tr></table>"
      },
      {
       "why": "المرجع: Topic 6.",
       "ans": "<b>الشروط</b>: الـ mutual exclusion والـ hold and wait والـ no preemption والـ circular wait (الأربعة مع بعض في نفس الوقت).<br><b>الـ Prevention</b> (امنع شرط واحد):<br>• الـ Mutual exclusion: مش مطلوب للـ resources اللي ينفع تتشارك (read-only files)، بس لازم يتحقق للـ resources اللي ماينفعش تتشارك.<br>• الـ Hold and wait: اطلب كل الـ resources قبل التنفيذ، أو اطلب بس وإنت مش ماسك حاجة (utilization واطي، starvation).<br>• الـ No preemption: الـ process اللي مش قادرة تاخد resource طلبته بتسيب كل الـ resources اللي ماسكاها.<br>• الـ Circular wait: ترتيب كامل (total ordering) للـ resource types؛ والطلب بترتيب تصاعدي."
      },
      {
       "why": "المرجع: Topic 7.",
       "ans": "الـ <b>Contiguous</b>: الـ file بياخد blocks ورا بعض؛ الـ directory بيحتفظ بالـ start + length؛ أحسن performance؛ المشاكل: external fragmentation، لازم تعرف الحجم، compaction.<br>الـ <b>Linked</b>: عبارة عن linked list من blocks متفرقة، كل واحد فيه pointer للي بعده؛ مفيش external fragmentation، مش محتاج الحجم؛ reliability ضعيفة، access بطيء، مساحة للـ pointers (ومنه نوع الـ FAT).<br>الـ <b>Indexed</b>: فيه index block لكل file فيه pointers للـ blocks بتاعته؛ random access من غير external fragmentation؛ وفيه overhead الـ index-block."
      },
      {
       "why": "الـ Topic 8، الـ slide 16.",
       "ans": "لما interrupt يحصل، الـ process الشغالة بتتقاطع و<b>الـ state بتاعتها بتتحفظ في الـ PCB بتاعها</b>. وبعدين الـ <b>interrupt service routine</b> بتشتغل عشان تتعامل مع الـ interrupt. لما تخلص، <b>الـ state بتاعة الـ process بترجع</b> والـ process بتكمّل. فالـ overheads هي تكلفة <b>حفظ واسترجاع الـ process state</b> (context switches) وكمان تنفيذ الـ handler (ونسخ الداتا)."
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "why": "الـ Topic 1، الـ slides 12 و25.",
       "ans": "الـ <b>Interrupt</b>: غالبًا بيطلع من الـ <b>hardware</b> (زي device controller خلّص <bdi dir=\"ltr\">I/O</bdi>)؛ وهو asynchronous؛ بينقل التحكم للـ interrupt service routine عن طريق الـ interrupt vector.<br>الـ <b>Trap (exception)</b>: هو <b>interrupt جاي من الـ software</b> سببه يا <b>error</b> (القسمة على صفر، invalid memory access) يا <b>طلب من الـ user</b> لخدمة من الـ OS (system call)؛ وهو synchronous مع البرنامج اللي شغال."
      },
      {
       "why": "ده بيجمع Topic 1 (الـ dual mode، الـ timer)، وTopic 4 (الـ <bdi dir=\"ltr\">base/limit</bdi>) والـ protection. أي تلات mechanisms متشرحين كويس بياخدوا الدرجات.",
       "ans": "(1) <b>الـ Dual-mode operation أو الـ privileged instructions</b>: الـ user processes بتشتغل في الـ user mode ومش بتقدر تنفذ privileged instructions (زي الـ <bdi dir=\"ltr\">I/O</bdi> والـ timer والـ memory-management registers)؛ الـ kernel بس هو اللي يقدر.<br>(2) <b>الـ Memory protection</b>: الـ base والـ limit (relocation) registers أو الـ <bdi dir=\"ltr\">page/segment&nbsp;tables</bdi>، عشان الـ process توصل بس للـ address space بتاعها؛ وأي access تاني بيعمل trap.<br>(3) <b>حماية الـ CPU بالـ timer</b>: الـ timer بيعمل interrupt للـ process اللي بتشتغل وقت طويل أو بتلف للأبد، فالـ OS بيرجع ياخد التحكم ومفيش process تقدر تحتكر الـ CPU.<br>(وكمان: الـ <bdi dir=\"ltr\">I/O</bdi> بس عن طريق system calls؛ والتحكم في الوصول للـ files بالـ <bdi dir=\"ltr\">user/group&nbsp;IDs</bdi>.)"
      },
      {
       "why": "الـ Topic 2، الـ slide 5.",
       "ans": "<pre>new --admitted--> ready --scheduler dispatch--> running --exit--> terminated\nready <--interrupt-- running\nrunning --I/O or event wait--> waiting --I/O or event completion--> ready</pre>• الـ new: بتتعمل.<br>• الـ ready: مستنية تاخد processor.<br>• الـ running: الـ instructions بتتنفذ.<br>• الـ waiting: مستنية event.<br>• الـ terminated: خلصت."
      },
      {
       "why": "الـ Topic 2، الـ slides بتاعة الـ IPC.",
       "ans": "الـ <b>Shared memory</b>: منطقة memory متشاركة بين الـ processes اللي عايزة تتواصل. التواصل تحت تحكم الـ user processes، مش الـ OS. المشكلة الكبيرة هي الـ synchronization بين أفعالهم (زي الـ bounded-buffer producer–consumer بالـ <bdi dir=\"ltr\">in/out&nbsp;indices</bdi>، اللي يقدر يستخدم بس BUFFER_SIZE − 1 slots). وهو سريع.<br>الـ <b>Message passing</b>: الـ processes بتتواصل وتعمل synchronize من غير shared variables، باستخدام الاتنين دول على communication link:<pre>send(message)\nreceive(message)</pre> الـ link يا physical (زي الـ shared memory والـ bus والـ network) يا logical، والـ logical يا direct بـ:<pre>send(P, msg)</pre>يا indirect عن طريق mailboxes بـ:<pre>send(A, msg)</pre> والتواصل يا blocking (synchronous) يا non-blocking (asynchronous)، والـ buffering يا zero يا bounded يا unbounded."
      },
      {
       "why": "المرجع: Topic 4.",
       "ans": "الـ <b>Paging</b>:<br>• الـ pages ثابتة الحجم ومش باينة للـ user.<br>• الـ address هو <bdi dir=\"ltr\">(p, d)</bdi>، وفيه page table.<br>• فيه internal fragmentation بس.<br>الـ <b>Segmentation</b>:<br>• الـ segments منطقية وأحجامها متغيرة (نظرة الـ user).<br>• الـ address هو <bdi dir=\"ltr\">(s, d)</bdi>، والـ segment table فيها base و limit.<br>• فيه external fragmentation بس، والـ protection والمشاركة بييجوا طبيعي لكل segment."
      },
      {
       "why": "الـ Topic 6، الـ slide 3.",
       "ans": "الـ Mutual exclusion، والـ hold and wait، والـ no preemption، والـ circular wait. الأربعة لازم يتحققوا مع بعض في نفس الوقت (شوف تعريفات Topic 6)."
      },
      {
       "why": "المرجع: Topic 7.",
       "ans": "الـ Contiguous (الـ start + length؛ سريع؛ فيه external fragmentation)، والـ linked (list من blocks متفرقة بـ pointers؛ مفيش external fragmentation؛ الـ direct access بطيء، والـ reliability)، والـ indexed (index block فيه pointers؛ فيه random access؛ وفيه overhead للـ index)."
      },
      {
       "why": "المرجع: Topic 8.",
       "ans": "بينقل blocks مباشرة بين الجهاز والـ memory من غير تدخل الـ CPU؛ فيه interrupt واحد لكل block بدل لكل byte؛ بيفضّي الـ CPU لشغل تاني؛ مناسب للأجهزة السريعة اللي بتنقل بسرعة قريبة من سرعة الـ memory؛ أكفأ من الـ <bdi dir=\"ltr\">programmed&nbsp;I/O</bdi> رغم الـ cycle stealing."
      }
     ]
    },
    {
     "items": [
      {
       "why": "ده الـ data set بتاع الكتاب (Silberschatz 5.x). مثال الـ priority في المحاضرة بيستخدم نفس الـ bursts بس <bdi dir=\"ltr\">P3&nbsp;=&nbsp;4</bdi> و<bdi dir=\"ltr\">P4&nbsp;=&nbsp;5</bdi>، وده بيدّي نفس الـ chart بتاع 8.2.",
       "ans": "الـ <b>FCFS</b><table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P5</th></tr><tr><td dir=\"ltr\">0–10</td><td dir=\"ltr\">10–11</td><td dir=\"ltr\">11–13</td><td dir=\"ltr\">13–14</td><td dir=\"ltr\">14–19</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>10</td><td>10</td><td>10</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P2</td><td>1</td><td>11</td><td>11</td><td><b>10</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>13</td><td>13</td><td><b>11</b></td></tr><tr><td dir=\"ltr\">P4</td><td>1</td><td>14</td><td>14</td><td><b>13</b></td></tr><tr><td dir=\"ltr\">P5</td><td>5</td><td>19</td><td>19</td><td><b>14</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">67/5 = 13.4</td><td dir=\"ltr\"><b>48/5 = 9.6</b></td></tr></table>الـ <b>SJF</b> (فيه تعادل بين P2 و P4 لأن الاتنين 1، فالـ P2 الأول)<table><tr><th dir=\"ltr\">P2</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P5</th><th dir=\"ltr\">P1</th></tr><tr><td dir=\"ltr\">0–1</td><td dir=\"ltr\">1–2</td><td dir=\"ltr\">2–4</td><td dir=\"ltr\">4–9</td><td dir=\"ltr\">9–19</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>10</td><td>19</td><td>19</td><td><b>9</b></td></tr><tr><td dir=\"ltr\">P2</td><td>1</td><td>1</td><td>1</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>4</td><td>4</td><td><b>2</b></td></tr><tr><td dir=\"ltr\">P4</td><td>1</td><td>2</td><td>2</td><td><b>1</b></td></tr><tr><td dir=\"ltr\">P5</td><td>5</td><td>9</td><td>9</td><td><b>4</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">35/5 = 7</td><td dir=\"ltr\"><b>16/5 = 3.2</b></td></tr></table>الـ <b>Non-preemptive priority</b> (الـ P1 والـ P3 الاتنين priority 3، فبترتيب الـ FCFS الـ P1 قبل الـ P3)<table><tr><th dir=\"ltr\">P2</th><th dir=\"ltr\">P5</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th></tr><tr><td dir=\"ltr\">0–1</td><td dir=\"ltr\">1–6</td><td dir=\"ltr\">6–16</td><td dir=\"ltr\">16–18</td><td dir=\"ltr\">18–19</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>10</td><td>16</td><td>16</td><td><b>6</b></td></tr><tr><td dir=\"ltr\">P2</td><td>1</td><td>1</td><td>1</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>18</td><td>18</td><td><b>16</b></td></tr><tr><td dir=\"ltr\">P4</td><td>1</td><td>19</td><td>19</td><td><b>18</b></td></tr><tr><td dir=\"ltr\">P5</td><td>5</td><td>6</td><td>6</td><td><b>1</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">60/5 = 12</td><td dir=\"ltr\"><b>41/5 = 8.2</b></td></tr></table>الـ <b><bdi dir=\"ltr\">RR&nbsp;(q&nbsp;=&nbsp;1)</bdi></b><table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P5</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P5</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P5</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P5</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P5</th><th dir=\"ltr\">P1</th></tr><tr><td dir=\"ltr\">0–1</td><td dir=\"ltr\">1–2</td><td dir=\"ltr\">2–3</td><td dir=\"ltr\">3–4</td><td dir=\"ltr\">4–5</td><td dir=\"ltr\">5–6</td><td dir=\"ltr\">6–7</td><td dir=\"ltr\">7–8</td><td dir=\"ltr\">8–9</td><td dir=\"ltr\">9–10</td><td dir=\"ltr\">10–11</td><td dir=\"ltr\">11–12</td><td dir=\"ltr\">12–13</td><td dir=\"ltr\">13–14</td><td dir=\"ltr\">14–19</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>10</td><td>19</td><td>19</td><td><b>9</b></td></tr><tr><td dir=\"ltr\">P2</td><td>1</td><td>2</td><td>2</td><td><b>1</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>7</td><td>7</td><td><b>5</b></td></tr><tr><td dir=\"ltr\">P4</td><td>1</td><td>4</td><td>4</td><td><b>3</b></td></tr><tr><td dir=\"ltr\">P5</td><td>5</td><td>14</td><td>14</td><td><b>9</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">46/5 = 9.2</td><td dir=\"ltr\"><b>27/5 = 5.4</b></td></tr></table>أقل متوسط waiting time هو <b>SJF (3.2 ms)</b>."
      },
      {
       "why": "خلي بالك الـ partitions مختلفة عن المحاضرة (150 و250 بدل 100 و200). مع الـ first-fit، الـ 112K دلوقتي بيروح الـ partition اللي 150K (أول واحد ينفع)، مش الـ 288K المتبقي.",
       "ans": "<table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">First-fit</th><th dir=\"ltr\">Best-fit</th><th dir=\"ltr\">Worst-fit</th></tr><tr><td dir=\"ltr\">212K</td><td>500K (فاضل 288)</td><td>250K (فاضل 38)</td><td>600K (فاضل 388)</td></tr><tr><td dir=\"ltr\">417K</td><td>600K (فاضل 183)</td><td>500K (فاضل 83)</td><td>500K (فاضل 83)</td></tr><tr><td dir=\"ltr\">112K</td><td>150K (فاضل 38)</td><td>150K (فاضل 38)</td><td>الـ hole اللي 388K في الـ 600K (فاضل 276)</td></tr><tr><td dir=\"ltr\">426K</td><td><b>لازم يستنى</b> (الـ holes 38، 288، 250، 300، 183)</td><td>600K (فاضل 174)</td><td><b>لازم يستنى</b> (أكبر hole هو 300)</td></tr></table>الـ <b>Best-fit</b> هو الأكفأ: هو الوحيد اللي بيحط الأربعة."
      },
      {
       "why": "دول أول 16 reference من string المحاضرة. الـ \"0,3\" الزيادة مقارنة بـ string الـ 2026 الاتنين hits، فالأعداد بتساوي إجابات 2026 (<bdi dir=\"ltr\">11&nbsp;/&nbsp;8&nbsp;/&nbsp;10</bdi>).",
       "ans": "الـ <b>FIFO</b> بيدّي <b>11</b><table><tr><th dir=\"ltr\">Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th></tr><tr><td dir=\"ltr\">F1</td><td><b>7</b></td><td>7</td><td>7</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td><b>4</b></td><td>4</td><td>4</td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td><b>3</b></td><td>3</td><td>3</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>1</b></td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>1</b></td><td>1</td><td>1</td><td>1</td><td><b>0</b></td><td>0</td><td>0</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td></td><td dir=\"ltr\">F</td></tr></table><br>الـ <b>Optimal</b> بيدّي <b>8</b><table><tr><th dir=\"ltr\">Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th></tr><tr><td dir=\"ltr\">F1</td><td><b>7</b></td><td>7</td><td>7</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>1</b></td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><b>4</b></td><td>4</td><td>4</td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>1</b></td><td>1</td><td>1</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td></td><td dir=\"ltr\">F</td></tr></table><br>الـ <b>LRU</b> بيدّي <b>10</b><table><tr><th dir=\"ltr\">Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th></tr><tr><td dir=\"ltr\">F1</td><td><b>7</b></td><td>7</td><td>7</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td><b>4</b></td><td>4</td><td>4</td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td>0</td><td><b>1</b></td></tr><tr><td dir=\"ltr\">F2</td><td></td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td></tr><tr><td dir=\"ltr\">F3</td><td></td><td></td><td><b>1</b></td><td>1</td><td>1</td><td><b>3</b></td><td>3</td><td>3</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td></tr><tr><td dir=\"ltr\">Fault</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td></td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td dir=\"ltr\">F</td><td></td><td></td><td></td><td></td><td dir=\"ltr\">F</td></tr></table>"
      },
      {
       "why": "نفس الـ snapshot ده موجود في الـ final بتاع <bdi dir=\"ltr\">2024/25</bdi>. شوف الورقة دي عشان الـ Work vectors خطوة بخطوة.",
       "ans": "الجزء <b>a</b>، الـ <b>Need</b>:<span class=\"ltr\">P0 0000, P1 0750, P2 1002, P3 0020, P4 0642</span>الجزء <b>b</b>، الـ Work بيمشي كده:<span class=\"ltr\">Work 1520 → P0 → 1532 → P2 (1002 ≤ 1532) → 2886 → P3 (0020) → 2 14 11 8 → P4 (0642) → 2 14 12 12 → P1 (0750) → 3 14 12 12</span>السيستم <b>Safe</b>، والـ sequence هي <bdi dir=\"ltr\">&lt;P0, P2, P3, P4, P1&gt;</bdi>."
      }
     ]
    }
   ]
  },
  {
   "sections": [
    {
     "items": [
      {
       "why": "المرجع: Topic 1.",
       "ans": "وسيط بين الـ user والـ hardware؛ وهو resource allocator (بيدير الـ resources، ويحل الطلبات المتعارضة بكفاءة وعدل) وcontrol program (بيتحكم في التنفيذ عشان يمنع الأخطاء والاستخدام الغلط). الـ kernel هو البرنامج الوحيد اللي شغال طول الوقت؛ وأي حاجة تانية system program أو application program."
      },
      {
       "why": "الـ Topic 1، الـ slide 36.",
       "ans": "الـ <b>Protection</b>: أي mechanism بيتحكم في access الـ processes أو الـ users للـ resources اللي الـ OS معرّفها (زي الـ user IDs، الـ group IDs، الـ file permissions، الـ memory protection).<br>الـ <b>Security</b>: دفاع السيستم ضد الهجمات الداخلية والخارجية زي الـ denial-of-service، الـ viruses، الـ identity theft والـ theft of service."
      },
      {
       "why": "الـ Topic 2، الـ slide 12.",
       "ans": "الـ <b><bdi dir=\"ltr\">I/O-bound</bdi></b>: بيقضي وقت في الـ <bdi dir=\"ltr\">I/O</bdi> أكتر من الحسابات؛ CPU bursts قصيرة وكتير.<br>الـ <b>CPU-bound</b>: بيقضي وقت أكتر في الحسابات؛ CPU bursts قليلة وطويلة جدًا.<br>الـ long-term scheduler لازم يختار خلطة كويسة من الاتنين."
      },
      {
       "why": "الـ Topic 3، الـ slides <bdi dir=\"ltr\">7–8</bdi>.",
       "ans": "الـ CPU utilization (max)، الـ throughput (max: الـ processes اللي بتخلص في وحدة الزمن)، الـ turnaround time (min: وقت تنفيذ الـ process)، الـ waiting time (min: الوقت في الـ ready queue)، الـ response time (min: الوقت من الـ request لأول response)."
      }
     ]
    },
    {
     "items": [
      {
       "why": "كله بيوصل عند 0، فالـ WT بيساوي وقت البداية.",
       "ans": "الـ <b>FCFS</b><table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th></tr><tr><td dir=\"ltr\">0–10</td><td dir=\"ltr\">10–13</td><td dir=\"ltr\">13–15</td><td dir=\"ltr\">15–16</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>10</td><td>10</td><td>10</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P2</td><td>3</td><td>13</td><td>13</td><td><b>10</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>15</td><td>15</td><td><b>13</b></td></tr><tr><td dir=\"ltr\">P4</td><td>1</td><td>16</td><td>16</td><td><b>15</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">54/4 = 13.5</td><td dir=\"ltr\"><b>38/4 = 9.5</b></td></tr></table>الـ <b>Priority</b><table><tr><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P4</th></tr><tr><td dir=\"ltr\">0–3</td><td dir=\"ltr\">3–5</td><td dir=\"ltr\">5–15</td><td dir=\"ltr\">15–16</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>10</td><td>15</td><td>15</td><td><b>5</b></td></tr><tr><td dir=\"ltr\">P2</td><td>3</td><td>3</td><td>3</td><td><b>0</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>5</td><td>5</td><td><b>3</b></td></tr><tr><td dir=\"ltr\">P4</td><td>1</td><td>16</td><td>16</td><td><b>15</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">39/4 = 9.75</td><td dir=\"ltr\"><b>23/4 = 5.75</b></td></tr></table>"
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ Topic 1، الـ slide 4.",
       "ans": "• الـ <b>Hardware</b>: الـ resources الأساسية للحسابات، زي الـ CPU والـ memory والـ <bdi dir=\"ltr\">I/O&nbsp;devices</bdi>.<br>• الـ <b>operating system</b>: بيتحكم وينسّق استخدام الـ hardware بين الـ applications والـ users.<br>• الـ <b>application programs</b>: بتحدد إزاي الـ resources تتستخدم عشان تحل مشاكل الـ users، زي الـ word processors والـ compilers والـ browsers والـ databases والـ games.<br>• الـ <b>users</b>: ناس أو أجهزة أو كمبيوترات تانية."
      },
      {
       "why": "الـ Topic 1، الـ slides <bdi dir=\"ltr\">26–27</bdi>.",
       "ans": "الـ Dual-mode operation بتخلي الـ OS يحمي نفسه. فيه hardware <b>mode bit</b> بيفرّق بين الـ <b>kernel mode (0)</b> والـ <b>user mode (1)</b>. الـ Privileged instructions تتنفذ بس في الـ kernel mode. الـ system call بتحوّل لـ kernel mode، والرجوع بيرجّعه user mode. برامج الـ user بتشتغل في الـ user mode بـ access محدود؛ والـ OS بيشتغل في الـ kernel mode بـ access كامل."
      },
      {
       "why": "المرجع: Topic 2.",
       "ans": "الـ Short-term: بيختار الـ ready process الجاية للـ CPU؛ كتير جدًا (ms)؛ لازم يبقى سريع. الـ Long-term: بيختار أنهي processes تدخل الـ ready queue؛ قليل (ثواني، دقايق)؛ بيتحكم في الـ degree of multiprogramming."
      },
      {
       "why": "المرجع: Topic 3.",
       "ans": "الـ Non-preemptive: الـ CPU بيتساب بس لما الـ process تخلص أو تستنى (الحالات 1 و4). الـ Preemptive: الـ CPU ممكن كمان يتاخد لما الـ process تروح ready (الحالات 2 و3)، زي الـ timer أو priority أعلى؛ وممكن يعمل race conditions."
      }
     ]
    },
    {
     "items": [
      {
       "why": "في الـ RR لما <bdi dir=\"ltr\">q&nbsp;=&nbsp;1</bdi>، الـ P4 بتخلص عند 4، وP3 عند 7، وP2 عند 9، وP1 بتشتغل لوحدها من 9 لـ 16. الـ SJF (2.5) أحسن من الـ RR (5).",
       "ans": "الـ <b>SJF</b><table><tr><th dir=\"ltr\">P4</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P1</th></tr><tr><td dir=\"ltr\">0–1</td><td dir=\"ltr\">1–3</td><td dir=\"ltr\">3–6</td><td dir=\"ltr\">6–16</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>10</td><td>16</td><td>16</td><td><b>6</b></td></tr><tr><td dir=\"ltr\">P2</td><td>3</td><td>6</td><td>6</td><td><b>3</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>3</td><td>3</td><td><b>1</b></td></tr><tr><td dir=\"ltr\">P4</td><td>1</td><td>1</td><td>1</td><td><b>0</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">26/4 = 6.5</td><td dir=\"ltr\"><b>10/4 = 2.5</b></td></tr></table>الـ <b><bdi dir=\"ltr\">RR&nbsp;(q&nbsp;=&nbsp;1)</bdi></b><table><tr><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P4</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P3</th><th dir=\"ltr\">P1</th><th dir=\"ltr\">P2</th><th dir=\"ltr\">P1</th></tr><tr><td dir=\"ltr\">0–1</td><td dir=\"ltr\">1–2</td><td dir=\"ltr\">2–3</td><td dir=\"ltr\">3–4</td><td dir=\"ltr\">4–5</td><td dir=\"ltr\">5–6</td><td dir=\"ltr\">6–7</td><td dir=\"ltr\">7–8</td><td dir=\"ltr\">8–9</td><td dir=\"ltr\">9–16</td></tr></table><table><tr><th dir=\"ltr\">Process</th><th dir=\"ltr\">Burst</th><th dir=\"ltr\">Completion</th><th dir=\"ltr\">Turnaround = CT − AT</th><th dir=\"ltr\">Waiting = TAT − BT</th></tr><tr><td dir=\"ltr\">P1</td><td>10</td><td>16</td><td>16</td><td><b>6</b></td></tr><tr><td dir=\"ltr\">P2</td><td>3</td><td>9</td><td>9</td><td><b>6</b></td></tr><tr><td dir=\"ltr\">P3</td><td>2</td><td>7</td><td>7</td><td><b>5</b></td></tr><tr><td dir=\"ltr\">P4</td><td>1</td><td>4</td><td>4</td><td><b>3</b></td></tr><tr><td dir=\"ltr\"><b>Average</b></td><td></td><td></td><td dir=\"ltr\">36/4 = 9</td><td dir=\"ltr\"><b>20/4 = 5</b></td></tr></table>"
      }
     ]
    }
   ]
  }
 ]
};
// Midterm 2026/2027 (papers/os.js): Arabic for the exam and for its copies in the lecture quizzes, in the same order.
AR.os.exams.push({
 "sections": [
  {
   "items": [
    {
     "why": "الـ program counter بيحدد البرنامج واقف فين في الكود: مكان الـ instruction اللي هتتنفذ بعد كده. وبيتخزّن في الـ PCB عشان الـ process تكمّل بعد الـ context switch <bdi dir=\"ltr\">(Topic 2)</bdi>.",
     "ow": [
      "الـ stack فيه بيانات مؤقتة: الـ function parameters والـ return addresses والـ local variables <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      null,
      "الـ heap هي memory بتتحجز dynamically وقت التشغيل (new وmalloc) <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      "الـ data section فيها الـ global والـ static variables <bdi dir=\"ltr\">(Topic 2)</bdi>."
     ]
    },
    {
     "why": "الـ boot block عبارة عن disk block واحد في مكان ثابت، فالكود بتاعه لازم يبقى صغير: غالبًا بيعرف بس مكان باقي الـ bootstrap program على الـ disk وطوله (Silberschatz).",
     "ow": [
      null,
      "ممكن في بعض الأنظمة، بس مش المعتاد: block واحد صغير أوي، والسؤال بيقول «typically» (Silberschatz).",
      "هو block واحد؛ والحجم ده هو سبب إن الكود بتاعه بسيط (Silberschatz).",
      "هو block واحد، والـ cylinder أكبر بكتير من الـ block (Silberschatz)."
     ]
    },
    {
     "why": "الـ CPU scheduling بيبقى ليه لازمة بس لما processes كتير في الـ memory تتنافس على الـ CPU، وده الـ multiprogramming: لما job تستنى، الـ CPU بيروح لـ job تانية <bdi dir=\"ltr\">(Topics 1, 3)</bdi>. والجملة نفسها هي أول سطر في فصل الـ CPU Scheduling في الكتاب.",
     "ow": [
      "الـ multiprocessor systems موضوعها إن فيه أكتر من CPU؛ والـ scheduling اتعمل الأول عشان يقسّم CPU واحد على jobs كتير <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      null,
      "«None» غلط لأن الـ multiprogramming صح <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      "زيادة الـ memory ملهاش علاقة باختيار مين ياخد الـ CPU <bdi dir=\"ltr\">(Topic 3)</bdi>."
     ]
    },
    {
     "why": "معايير الـ scheduling في Topic 3: الـ turnaround time هو «الوقت اللازم لتنفيذ process معينة»، من الـ submission للـ completion. <bdi dir=\"ltr\">TAT = Completion − Arrival</bdi>؛ وعايزينه أقل ما يمكن.",
     "ow": [
      "الـ response time من الطلب لحد أول response، مش لحد ما تخلص <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      null,
      "الـ waiting time هو الوقت في الـ ready queue بس <bdi dir=\"ltr\">= turnaround − burst</bdi> <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      "كل معيار ليه تعريفه؛ والـ turnaround time بس هو اللي مطابق <bdi dir=\"ltr\">(Topic 3)</bdi>."
     ]
    },
    {
     "why": "الـ hard (magnetic) disk هو أشهر secondary storage: امتداد للـ main memory بسعة كبيرة nonvolatile <bdi dir=\"ltr\">(Topic 1)</bdi>. ونفس السؤال جه في فاينل 2025/26.",
     "ow": [
      "الـ tape بطيء وsequential access وبيستخدم للـ backups والأرشيف <bdi dir=\"ltr\">(Topic 1)</bdi>.",
      "الـ SSDs أسرع وبتنتشر، بس إجابة المادة هي الـ magnetic disk <bdi dir=\"ltr\">(Topic 1)</bdi>.",
      "الـ RAM هي الـ main memory وvolatile، مش secondary storage <bdi dir=\"ltr\">(Topic 1)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ priority scheduling في Topic 3: الـ low-priority processes ممكن متشتغلش أبدًا (starvation). والحل هو الـ aging: نزوّد الـ priority بالتدريج للـ processes اللي مستنية كتير.",
     "ow": [
      "الـ starvation هي المشكلة نفسها، مش الحل <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      "الـ wait queue فيها processes مستنية event أو I/O؛ مش بترفع الـ priority <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      "الـ low-priority processes بتجوع جوّا الـ ready queue نفسها، فمينفعش تبقى الحل <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ FCFS non-preemptive <bdi dir=\"ltr\">(Topic 3)</bdi>، والـ time-sharing لازم يبدّل الـ CPU بين المستخدمين بسرعة عشان كل واحد يتفاعل <bdi dir=\"ltr\">(Topic 1)</bdi>. process طويلة واحدة هتمسك الـ CPU والباقي مش هيلاقي response. وعبارة «particularly troublesome» من الكتاب.",
     "ow": [
      "عدد الـ CPUs مش هو اللي بيخلّي الـ non-preemption مشكلة <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      null,
      "عامة أوي: الـ FCFS نفسها طريقة بتستخدمها الـ operating systems <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      "أضعف: الـ batch multiprogramming عايز الـ CPU مشغول وبس، ومفيش مستخدمين مستنيين رد سريع <bdi dir=\"ltr\">(Topic 1)</bdi>."
     ]
    },
    {
     "why": "إنشاء الـ process في Topic 2: في UNIX الـ <bdi dir=\"ltr\">fork()</bdi> بتعمل process جديدة (نسخة من الـ parent)، و<bdi dir=\"ltr\">exec()</bdi> بتتستخدم بعدها عشان تحمّل برنامج جديد؛ و<bdi dir=\"ltr\">CreateProcess()</bdi> هي نداء Windows.",
     "ow": [
      "<bdi dir=\"ltr\">process()</bdi> مش system call في UNIX <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      null,
      "<bdi dir=\"ltr\">NTCreateProcess()</bdi> دالة في Windows NT، مش UNIX.",
      "<bdi dir=\"ltr\">getpid()</bdi> بترجّع ID الـ process الحالية بس؛ مش بتعمل حاجة جديدة."
     ]
    },
    {
     "why": "الـ FIFO (First In, First Out) اسم تاني للـ FCFS: الـ ready queue بتتخدم بترتيب الوصول، فاللي في الأول يشتغل الأول <bdi dir=\"ltr\">(Topic 3)</bdi>.",
     "ow": [
      "اللي محتاج أقل processor الأول ده SJF <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      "آخر واحد في الـ queue الأول ده LIFO، عكس FIFO.",
      "أكبر احتياج الأول ده longest-job-first؛ الـ FIFO بيبص على ترتيب الوصول مش احتياج الـ CPU.",
      null
     ]
    },
    {
     "why": "الـ dual-mode operation في Topic 1 بتخلّي الـ OS يحمي نفسه وباقي المكونات: user mode وkernel mode، وبيتفرّقوا بـ mode bit في الـ hardware. والـ privileged instructions بتشتغل في الـ kernel mode بس.",
     "ow": [
      "الاتنين أسماء تانية للـ kernel mode (معلومة من الكتاب)، فده نفس الـ mode مرتين.",
      "الـ privileged mode برضه معناها kernel mode، والـ user mode ناقص.",
      "دول مش CPU modes؛ physical وlogical مصطلحات للـ addresses والملفات <bdi dir=\"ltr\">(Topics 1, 4)</bdi>.",
      null
     ]
    },
    {
     "why": "في Topic 1: الـ kernel هو «البرنامج الوحيد اللي شغال طول الوقت على الكمبيوتر»؛ وأي حاجة تانية يا system program يا application program.",
     "ow": [
      "الـ system calls طلبات لخدمات الـ OS، مش برنامج شغال على طول <bdi dir=\"ltr\">(Topic 1)</bdi>.",
      null,
      "الـ device drivers بتدير أجهزة معينة وبتشتغل لما الـ kernel يحتاجها <bdi dir=\"ltr\">(Topics 1, 8)</bdi>.",
      "«None» غلط لأن الـ kernel صح <bdi dir=\"ltr\">(Topic 1)</bdi>."
     ]
    },
    {
     "why": "في Topic 3: كل process بتاخد time quantum؛ ولما يخلص بتتعمل preempt وتروح لآخر الـ ready queue حتى لو لسه مخلصتش. وده اللي بيخلّي الـ RR preemptive.",
     "ow": [
      null,
      "الـ non-preemptive معناها تفضل ماسكة الـ CPU لحد ما تخلص أو تستنى، زي FCFS؛ والـ RR مش بيسمح بكده <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      "«None» غلط لأن preemptive صح <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      "مينفعش algorithm تبقى preemptive وnon-preemptive مع بعض <bdi dir=\"ltr\">(Topic 3)</bdi>."
     ]
    },
    {
     "why": "في Topic 2: الـ degree of multiprogramming هو عدد الـ processes في الـ memory. الـ long-term scheduler بيتحكم فيه، والـ medium-term scheduler ممكن يقلله بالـ swapping.",
     "ow": [
      "شكلها صح، بس مش مصطلح المادة <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      "الفخ: هو اللي بيتحكم في الـ degree of multiprogramming، بس مش هو العدد نفسه <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      "الـ CPU (short-term) scheduler بيختار أنهي ready process تشتغل <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ kernel mode <bdi dir=\"ltr\">(Topic 1, dual-mode)</bdi> اسمه كمان privileged mode وsupervisor mode وsystem mode، فالتلاتة صح (الأسماء التانية من الكتاب).",
     "ow": [
      "صح لوحدها، بس التانيين كمان صح، فالإجابة الكاملة «all of the mentioned».",
      "صح لوحدها، بس التانيين كمان صح، فالإجابة الكاملة «all of the mentioned».",
      "صح لوحدها، بس التانيين كمان صح، فالإجابة الكاملة «all of the mentioned».",
      null
     ]
    },
    {
     "why": "الـ flow time اسم تاني للـ turnaround time. الـ SJF هي الـ optimal: بتدّي أقل متوسط waiting time لمجموعة processes، فالـ jobs القصيرة مش بتستنى ورا الطويلة ومتوسط الـ turnaround برضه بيبقى الأقل <bdi dir=\"ltr\">(Topic 3)</bdi>.",
     "ow": [
      "الـ Earliest Deadline First طريقة real-time هدفها تلحق الـ deadlines، مش تقلل الـ flow time.",
      "الـ FCFS مش بتبص على طول الـ job، فـ job طويلة في الأول بتخلّي القصيرة تستنى (convoy effect) <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      null,
      "الأطول الأول بتخلّي كل job قصيرة تستنى أطول وقت: أسوأ اختيار هنا."
     ]
    },
    {
     "why": "في Topic 2: الـ PCB فيه كل اللي الـ OS محتاج يعرفه عن process واحدة: الـ process state ورقمها والـ program counter والـ CPU registers ومعلومات الـ scheduling وحدود الـ memory والملفات المفتوحة.",
     "ow": [
      "قريبة بس غلط: الـ PCB بيخزّن الـ program counter بتاع الـ process بتاعته هي، مش process تانية <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      "الـ PCB بيوصف process واحدة؛ والـ queues زي الـ ready queue بتربط الـ PCBs ببعض <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      "اختيار الـ process الجاية شغل الـ CPU (short-term) scheduler؛ الـ PCB بيانات بس <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      null
     ]
    },
    {
     "why": "الـ system call طلب من المستخدم لخدمة من الـ OS: بيدخل الـ kernel mode بـ trap <bdi dir=\"ltr\">(Topic 1)</bdi>. وعبارة «interface للخدمات» هي تعريف الكتاب للـ system calls.",
     "ow": [
      null,
      "الـ shared memory واحدة من طريقتين للـ interprocess communication، لتبادل البيانات بين الـ processes <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      "الـ simulators بتقلّد نظام؛ مش طريقة البرامج لطلب خدمات الـ OS.",
      "الـ communication واحدة من الخدمات اللي الـ OS بيقدمها، مش الـ interface للوصول ليها."
     ]
    },
    {
     "why": "الـ Windows برنامج proprietary مقفول المصدر: Microsoft مش بتنشر الـ source code لأي حد يستخدمه أو يعدّله. (معلومة عامة؛ المحاضرات مش بتذكر الأنظمة الـ open source.)",
     "ow": [
      "الـ BSD UNIX بيتوزع برخصة BSD الـ open source.",
      "الـ Linux مفتوح المصدر برخصة GNU GPL.",
      null,
      "الـ PCLinuxOS توزيعة Linux، فهو open source برضه."
     ]
    },
    {
     "why": "في Topic 1 (وجهة النظر): الكمبيوتر المشترك زي الـ mainframe لازم يرضي كل المستخدمين، فالـ OS بتاعه بيركّز على استخدام الـ CPU والـ memory والـ I/O بكفاءة وعدل.",
     "ow": [
      "الـ handhelds مواردها قليلة ومتصممة للسهولة وعمر البطارية <bdi dir=\"ltr\">(Topic 1)</bdi>.",
      "الـ network operating systems بتركّز على مشاركة الملفات والاتصال بين الأجهزة.",
      "مستخدمين الـ PC عايزين الراحة وسهولة الاستخدام ومش مهتمين بالـ resource utilization <bdi dir=\"ltr\">(Topic 1)</bdi>.",
      null
     ]
    },
    {
     "why": "Topic 2 بيسميها device queue: مجموعة الـ processes المستنية I/O device. المصطلح ده مش موجود في الاختيارات؛ والـ waiting queue ليها نفس المعنى، لأن الـ processes دي في حالة waiting.",
     "ow": [
      "الـ ready queue فيها processes مستنية الـ CPU، مش I/O device <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      "مش من الـ queues بتوع المحاضرة، وهم job وready وdevice <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      "مش من الـ queues بتوع المحاضرة برضه <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      null
     ]
    },
    {
     "why": "القاعدة الأساسية في الـ real-time OS: كل task ليها وقت محدد ولازم تتخدم قبل الـ deadline. النتيجة المتأخرة بتتحسب فشل حتى لو صح.",
     "ow": [
      "العكس: الـ real-time systems بتعتمد على الـ priorities عشان الـ tasks المستعجلة تشتغل الأول <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      "مكتوبة وحش ومش خاصية في الـ real-time؛ الـ scheduling بيحصل باستمرار مع وصول الـ tasks.",
      null,
      "الـ real-time OS برضه ليه kernel بيعمل scheduling ويتعامل مع الـ interrupts."
     ]
    },
    {
     "why": "الـ real-time system بيعالج البيانات أول ما توصل من غير تأخير، عشان النتايج تطلع في حدود وقت صارمة، زي الـ air-bag والـ flight control. (تعريف عام؛ الملاحظات مش مغطية الـ real-time كويس.)",
     "ow": [
      "الـ online معناها متوصّل بكمبيوتر أو شبكة؛ مش ضمان إن مفيش تأخير.",
      null,
      "مش نوع نظام معروف؛ اختيار مضلّل مأخوذ من كلمة «instructions».",
      "العكس: البيانات بتتخزن الأول وتتعالج بعدين، زي الـ batch processing."
     ]
    },
    {
     "why": "الكتاب بيقول إن الـ preemptive priority-based scheduler بيضمن soft real-time بس: الـ process الأهم بتاخد الـ CPU الأول، لكن الـ scheduler لوحده مش بيوعد إن الـ deadlines تتلحق.",
     "ow": [
      "الـ hard real-time لازم كل task تخلص قبل الـ deadline، وده محتاج حاجات أكتر من الـ priorities والـ preemption (Silberschatz).",
      null,
      "الـ hard real-time وحماية الـ memory مش مضمونين، فمش الكل.",
      "حماية الـ memory بتتعمل بالـ hardware زي الـ base والـ limit registers <bdi dir=\"ltr\">(Topic 4)</bdi>، مش الـ CPU scheduling."
     ]
    },
    {
     "why": "في Topic 3: في الـ preemptive scheduling ممكن الـ CPU يتاخد من process شغالة وهي لسه تقدر تكمّل؛ بترجع ready وتكمّل بعدين.",
     "ow": [
      "العكس: الـ process بتفضل ماسكة الـ CPU لحد ما تخلص أو تروح waiting بنفسها <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      null,
      "الـ SJF خوارزمية معينة بتختار بطول الـ burst؛ والشكل الأساسي بتاعها non-preemptive <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      "الـ FCFS خوارزمية non-preemptive؛ الـ scheduler عمره ما بيوقّف process شغالة <bdi dir=\"ltr\">(Topic 3)</bdi>."
     ]
    },
    {
     "why": "في Topic 3: <bdi dir=\"ltr\">q large</bdi> بتتصرف زي FIFO/FCFS، لأن كل process بتخلص في slice واحدة ومفيش preempt. و<bdi dir=\"ltr\">q small</bdi> معناها context switches كتير أوي.",
     "ow": [
      "معكوسة: الـ slices الصغيرة بتعمل switching على طول؛ والكبيرة هي اللي بتدّي FCFS <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      "الـ RR مش بتبص على طول الـ burst، فمش بتبقى SJF <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      "الـ overhead بتاع الـ context switch بياخد وقت CPU أكتر، فالأداء بيقل <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      null
     ]
    },
    {
     "why": "في Topic 2: الـ medium-term scheduler بيتضاف لما الـ degree of multiprogramming لازم يقل: بيشيل process من الـ memory ويخزنها على الـ disk ويرجّعها بعدين (swapping).",
     "ow": [
      "ده الـ long-term (job) scheduler <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      "«None» غلط لأن (c) صح <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      null,
      "ده الـ short-term (CPU) scheduler <bdi dir=\"ltr\">(Topic 2)</bdi>."
     ]
    },
    {
     "why": "الـ SRAM (static RAM) volatile وأسرع الأربعة، وعشان كده بتستخدم في الـ cache <bdi dir=\"ltr\">(Topic 1, storage hierarchy)</bdi>.",
     "ow": [
      "الـ EEPROM ذاكرة read-only nonvolatile وبطيئة جدًا في الكتابة.",
      null,
      "الـ DRAM volatile برضه، بس أبطأ من الـ SRAM لأن الخلايا محتاجة refresh؛ وبتستخدم للـ main memory.",
      "الـ EPROM ذاكرة read-only nonvolatile للـ firmware زي الـ bootstrap، وأبطأ بكتير من الـ SRAM <bdi dir=\"ltr\">(Topic 1)</bdi>."
     ]
    },
    {
     "why": "الـ ROM أبسط ذاكرة non-volatile: محتواها بيتحدد وقت التصنيع. والتلاتة التانيين بيضيفوا إمكانية البرمجة أو المسح. (معلومة عامة؛ Topic 1 بيذكر الـ ROM والـ EPROM بس كمكان الـ bootstrap.)",
     "ow": [
      "الـ flash أكتر واحدة متطورة: بتتمسح وتتكتب كهربيًا بالـ blocks.",
      "الـ PROM هي ROM تقدر تبرمجها مرة واحدة بعد التصنيع، خطوة فوق الـ ROM.",
      null,
      "الـ EPROM بتتمسح بالأشعة فوق البنفسجية وتتبرمج تاني، خطوة كمان."
     ]
    },
    {
     "why": "Topic 1 بيوصف الـ OS بأدواره: وسيط بين المستخدم والـ hardware، وبيقدّم خدمات للبرامج، وresource allocator وcontrol program. فالتلات اختيارات صح.",
     "ow": [
      "صح لوحدها (intermediary)، بس التانيين كمان أدوار للـ OS <bdi dir=\"ltr\">(Topic 1)</bdi>.",
      "صح لوحدها، بس التانيين كمان أدوار للـ OS <bdi dir=\"ltr\">(Topic 1)</bdi>.",
      "صح لوحدها (resource allocator)، بس التانيين كمان أدوار للـ OS <bdi dir=\"ltr\">(Topic 1)</bdi>.",
      null
     ]
    },
    {
     "why": "في Topic 1: الـ process هي برنامج في حالة تنفيذ، وحدة الشغل في النظام. ومحتاجة موارد زي الـ CPU والـ memory والـ I/O والملفات.",
     "ow": [
      null,
      "الـ OS بيدير الـ processes؛ مش هو وحدة الشغل <bdi dir=\"ltr\">(Topic 1)</bdi>.",
      "الـ mode bit بيقول للـ CPU هو في user ولا kernel mode <bdi dir=\"ltr\">(Topic 1)</bdi>.",
      "الـ timer بيعمل interrupt بعد فترة محددة عشان محدش يمسك الـ CPU على طول <bdi dir=\"ltr\">(Topic 1)</bdi>."
     ]
    },
    {
     "why": "في Topic 3: الـ aging هو حل الـ starvation في الـ priority scheduling: الـ priority بتاع الـ process المستنية بيزيد بالتدريج، فبتشتغل وتخلص في الآخر.",
     "ow": [
      "متابعة محتوى الـ cache شغل الـ hardware؛ ملهاش علاقة بالـ priority.",
      null,
      "ده شغل الـ page table بالـ valid-invalid bits <bdi dir=\"ltr\">(Topics 4, 5)</bdi>.",
      "ده الـ reference counting زي خوارزميات page replacement <bdi dir=\"ltr\">(Topic 5)</bdi>، مش الـ aging في الـ scheduling."
     ]
    },
    {
     "why": "الـ embedded computers جوّا الأجهزة والعربيات <bdi dir=\"ltr\">(Topic 1)</bdi> ولازم ترد على الأحداث في وقت محدد، فغالبًا بتشغّل real-time OS (من الكتاب).",
     "ow": [
      "الـ Windows XP نظام desktop عام، كبير على معظم الـ embedded devices ومفيهوش ضمان deadlines.",
      "الـ network operating systems لمشاركة الملفات والاتصال بين الأجهزة.",
      "الـ clustered systems بتربط كذا كمبيوتر للـ availability أو الأداء العالي، عكس الـ embedded تمامًا <bdi dir=\"ltr\">(Topic 1)</bdi>.",
      null
     ]
    },
    {
     "why": "في Topic 2: في الـ context switch النظام بيحفظ state الـ process القديمة ويحمّل الـ state المحفوظة للجديدة. والوقت ده overhead خالص.",
     "ow": [
      "بتوصف اللي بيحصل بكلام عادي، بس مش اسم العملية <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      "مش مصطلح المادة؛ كلمة «state» معناها running وwaiting وهكذا <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      null,
      "«None» غلط لأن الـ context switch صح <bdi dir=\"ltr\">(Topic 2)</bdi>."
     ]
    },
    {
     "why": "أعلى CPU utilization بتيجي من الـ multiprogramming <bdi dir=\"ltr\">(Topic 3)</bdi>: كذا job في الـ memory، فلما واحدة تستنى الـ CPU بيروح لغيرها بدل ما يقعد فاضي <bdi dir=\"ltr\">(Topic 1)</bdi>. الـ utilization هو الهدف؛ وإن فيه process شغالة هي الطريقة.",
     "ow": [
      "صح، بس دي الطريقة؛ بتخدم هدف زيادة الـ CPU utilization <bdi dir=\"ltr\">(Topics 1, 3)</bdi>.",
      "ده مجرد الوضع اللي الـ multiprogramming بيستخدمه، مش هدفه <bdi dir=\"ltr\">(Topic 1)</bdi>.",
      "«None» غلط لأن زيادة الـ CPU utilization مناسبة <bdi dir=\"ltr\">(Topic 3)</bdi>.",
      null
     ]
    }
   ]
  },
  {
   "items": [
    {
     "why": "تعريف Topic 3 بالحرف: الـ waiting time هو الوقت اللي الـ process استنته في الـ ready queue (وعايزينه أقل ما يمكن). <bdi dir=\"ltr\">Waiting = turnaround − burst</bdi>.",
     "ow": [
      null,
      "False غلط: ده تعريف الـ waiting time في المحاضرة بالظبط <bdi dir=\"ltr\">(Topic 3)</bdi>."
     ]
    },
    {
     "why": "الـ SSDs بتستخدم flash memory، وهي nonvolatile: بتحتفظ بالبيانات من غير كهربا. وفي الـ storage hierarchy في Topic 1 الـ volatile هي الـ registers والـ cache والـ main memory.",
     "ow": [
      "True غلط: الـ SSD بيحتفظ ببياناته لما الكهربا تقطع <bdi dir=\"ltr\">(Topic 1)</bdi>.",
      null
     ]
    },
    {
     "why": "Topic 1 بيقول مفيش تعريف متفق عليه عالميًا؛ و«كل حاجة الشركة بتبعتها لما تطلب OS» تقريب كويس، بس بيختلف جدًا.",
     "ow": [
      null,
      "False غلط: المحاضرة بتقول كده صراحة <bdi dir=\"ltr\">(Topic 1)</bdi>."
     ]
    },
    {
     "why": "في Topic 2: الـ <bdi dir=\"ltr\">fork()</bdi> هي اللي بتعمل process جديدة؛ والـ <bdi dir=\"ltr\">exec()</bdi>، اللي بتيجي بعدها، بتبدّل الـ memory space ببرنامج جديد، ومفيش process جديدة بتتعمل.",
     "ow": [
      "True غلط: الـ <bdi dir=\"ltr\">exec()</bdi> بتبدّل البرنامج جوّا نفس الـ process؛ والـ <bdi dir=\"ltr\">fork()</bdi> هي اللي بتعمل واحدة <bdi dir=\"ltr\">(Topic 2)</bdi>.",
      null
     ]
    },
    {
     "why": "البرامج عادةً بتوصل للـ system calls عن طريق API عالي المستوى (Win32 وPOSIX وJava API) مش مباشرة: أسهل وأكتر portable (من الكتاب؛ المحاضرات مش بتذكر الـ API).",
     "ow": [
      null,
      "False غلط: المبرمجين عادةً بينادوا API، والـ API هو اللي بيعمل الـ system calls (Silberschatz)."
     ]
    },
    {
     "why": "في Topic 1: الـ kernel هو البرنامج الوحيد الشغال طول الوقت؛ وأي حاجة تانية يا system program يا application program، فدول منفصلين عن الـ kernel.",
     "ow": [
      "True غلط: الـ system والـ application programs هم «أي حاجة تانية»، مش جزء من الـ kernel <bdi dir=\"ltr\">(Topic 1)</bdi>.",
      null
     ]
    }
   ]
  }
 ]
});
AR.os.lectures[1].quiz.push(...[
 [
  "صح. الـ boot block عبارة عن disk block واحد في مكان ثابت، فالكود بتاعه لازم يبقى صغير: غالبًا بيعرف بس مكان باقي الـ bootstrap program على الـ disk وطوله (Silberschatz).",
  "ممكن في بعض الأنظمة، بس مش المعتاد: block واحد صغير أوي، والسؤال بيقول «typically» (Silberschatz).",
  "هو block واحد؛ والحجم ده هو سبب إن الكود بتاعه بسيط (Silberschatz).",
  "هو block واحد، والـ cylinder أكبر بكتير من الـ block (Silberschatz)."
 ],
 [
  "الـ tape بطيء وsequential access وبيستخدم للـ backups والأرشيف <bdi dir=\"ltr\">(Topic 1)</bdi>.",
  "الـ SSDs أسرع وبتنتشر، بس إجابة المادة هي الـ magnetic disk <bdi dir=\"ltr\">(Topic 1)</bdi>.",
  "الـ RAM هي الـ main memory وvolatile، مش secondary storage <bdi dir=\"ltr\">(Topic 1)</bdi>.",
  "صح. الـ hard (magnetic) disk هو أشهر secondary storage: امتداد للـ main memory بسعة كبيرة nonvolatile <bdi dir=\"ltr\">(Topic 1)</bdi>. ونفس السؤال جه في فاينل 2025/26."
 ],
 [
  "الاتنين أسماء تانية للـ kernel mode (معلومة من الكتاب)، فده نفس الـ mode مرتين.",
  "الـ privileged mode برضه معناها kernel mode، والـ user mode ناقص.",
  "دول مش CPU modes؛ physical وlogical مصطلحات للـ addresses والملفات <bdi dir=\"ltr\">(Topics 1, 4)</bdi>.",
  "صح. الـ dual-mode operation في Topic 1 بتخلّي الـ OS يحمي نفسه وباقي المكونات: user mode وkernel mode، وبيتفرّقوا بـ mode bit في الـ hardware. والـ privileged instructions بتشتغل في الـ kernel mode بس."
 ],
 [
  "الـ system calls طلبات لخدمات الـ OS، مش برنامج شغال على طول <bdi dir=\"ltr\">(Topic 1)</bdi>.",
  "صح. في Topic 1: الـ kernel هو «البرنامج الوحيد اللي شغال طول الوقت على الكمبيوتر»؛ وأي حاجة تانية يا system program يا application program.",
  "الـ device drivers بتدير أجهزة معينة وبتشتغل لما الـ kernel يحتاجها <bdi dir=\"ltr\">(Topics 1, 8)</bdi>.",
  "«None» غلط لأن الـ kernel صح <bdi dir=\"ltr\">(Topic 1)</bdi>."
 ],
 [
  "صح لوحدها، بس التانيين كمان صح، فالإجابة الكاملة «all of the mentioned».",
  "صح لوحدها، بس التانيين كمان صح، فالإجابة الكاملة «all of the mentioned».",
  "صح لوحدها، بس التانيين كمان صح، فالإجابة الكاملة «all of the mentioned».",
  "صح. الـ kernel mode <bdi dir=\"ltr\">(Topic 1, dual-mode)</bdi> اسمه كمان privileged mode وsupervisor mode وsystem mode، فالتلاتة صح (الأسماء التانية من الكتاب)."
 ],
 [
  "صح. الـ system call طلب من المستخدم لخدمة من الـ OS: بيدخل الـ kernel mode بـ trap <bdi dir=\"ltr\">(Topic 1)</bdi>. وعبارة «interface للخدمات» هي تعريف الكتاب للـ system calls.",
  "الـ shared memory واحدة من طريقتين للـ interprocess communication، لتبادل البيانات بين الـ processes <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "الـ simulators بتقلّد نظام؛ مش طريقة البرامج لطلب خدمات الـ OS.",
  "الـ communication واحدة من الخدمات اللي الـ OS بيقدمها، مش الـ interface للوصول ليها."
 ],
 [
  "True غلط: الـ SSD بيحتفظ ببياناته لما الكهربا تقطع <bdi dir=\"ltr\">(Topic 1)</bdi>.",
  "صح. الـ SSDs بتستخدم flash memory، وهي nonvolatile: بتحتفظ بالبيانات من غير كهربا. وفي الـ storage hierarchy في Topic 1 الـ volatile هي الـ registers والـ cache والـ main memory."
 ],
 [
  "الـ BSD UNIX بيتوزع برخصة BSD الـ open source.",
  "الـ Linux مفتوح المصدر برخصة GNU GPL.",
  "صح. الـ Windows برنامج proprietary مقفول المصدر: Microsoft مش بتنشر الـ source code لأي حد يستخدمه أو يعدّله. (معلومة عامة؛ المحاضرات مش بتذكر الأنظمة الـ open source.)",
  "الـ PCLinuxOS توزيعة Linux، فهو open source برضه."
 ],
 [
  "الـ handhelds مواردها قليلة ومتصممة للسهولة وعمر البطارية <bdi dir=\"ltr\">(Topic 1)</bdi>.",
  "الـ network operating systems بتركّز على مشاركة الملفات والاتصال بين الأجهزة.",
  "مستخدمين الـ PC عايزين الراحة وسهولة الاستخدام ومش مهتمين بالـ resource utilization <bdi dir=\"ltr\">(Topic 1)</bdi>.",
  "صح. في Topic 1 (وجهة النظر): الكمبيوتر المشترك زي الـ mainframe لازم يرضي كل المستخدمين، فالـ OS بتاعه بيركّز على استخدام الـ CPU والـ memory والـ I/O بكفاءة وعدل."
 ],
 [
  "صح. Topic 1 بيقول مفيش تعريف متفق عليه عالميًا؛ و«كل حاجة الشركة بتبعتها لما تطلب OS» تقريب كويس، بس بيختلف جدًا.",
  "False غلط: المحاضرة بتقول كده صراحة <bdi dir=\"ltr\">(Topic 1)</bdi>."
 ],
 [
  "العكس: الـ real-time systems بتعتمد على الـ priorities عشان الـ tasks المستعجلة تشتغل الأول <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "مكتوبة وحش ومش خاصية في الـ real-time؛ الـ scheduling بيحصل باستمرار مع وصول الـ tasks.",
  "صح. القاعدة الأساسية في الـ real-time OS: كل task ليها وقت محدد ولازم تتخدم قبل الـ deadline. النتيجة المتأخرة بتتحسب فشل حتى لو صح.",
  "الـ real-time OS برضه ليه kernel بيعمل scheduling ويتعامل مع الـ interrupts."
 ],
 [
  "الـ online معناها متوصّل بكمبيوتر أو شبكة؛ مش ضمان إن مفيش تأخير.",
  "صح. الـ real-time system بيعالج البيانات أول ما توصل من غير تأخير، عشان النتايج تطلع في حدود وقت صارمة، زي الـ air-bag والـ flight control. (تعريف عام؛ الملاحظات مش مغطية الـ real-time كويس.)",
  "مش نوع نظام معروف؛ اختيار مضلّل مأخوذ من كلمة «instructions».",
  "العكس: البيانات بتتخزن الأول وتتعالج بعدين، زي الـ batch processing."
 ],
 [
  "الـ EEPROM ذاكرة read-only nonvolatile وبطيئة جدًا في الكتابة.",
  "صح. الـ SRAM (static RAM) volatile وأسرع الأربعة، وعشان كده بتستخدم في الـ cache <bdi dir=\"ltr\">(Topic 1, storage hierarchy)</bdi>.",
  "الـ DRAM volatile برضه، بس أبطأ من الـ SRAM لأن الخلايا محتاجة refresh؛ وبتستخدم للـ main memory.",
  "الـ EPROM ذاكرة read-only nonvolatile للـ firmware زي الـ bootstrap، وأبطأ بكتير من الـ SRAM <bdi dir=\"ltr\">(Topic 1)</bdi>."
 ],
 [
  "الـ flash أكتر واحدة متطورة: بتتمسح وتتكتب كهربيًا بالـ blocks.",
  "الـ PROM هي ROM تقدر تبرمجها مرة واحدة بعد التصنيع، خطوة فوق الـ ROM.",
  "صح. الـ ROM أبسط ذاكرة non-volatile: محتواها بيتحدد وقت التصنيع. والتلاتة التانيين بيضيفوا إمكانية البرمجة أو المسح. (معلومة عامة؛ Topic 1 بيذكر الـ ROM والـ EPROM بس كمكان الـ bootstrap.)",
  "الـ EPROM بتتمسح بالأشعة فوق البنفسجية وتتبرمج تاني، خطوة كمان."
 ],
 [
  "صح لوحدها (intermediary)، بس التانيين كمان أدوار للـ OS <bdi dir=\"ltr\">(Topic 1)</bdi>.",
  "صح لوحدها، بس التانيين كمان أدوار للـ OS <bdi dir=\"ltr\">(Topic 1)</bdi>.",
  "صح لوحدها (resource allocator)، بس التانيين كمان أدوار للـ OS <bdi dir=\"ltr\">(Topic 1)</bdi>.",
  "صح. Topic 1 بيوصف الـ OS بأدواره: وسيط بين المستخدم والـ hardware، وبيقدّم خدمات للبرامج، وresource allocator وcontrol program. فالتلات اختيارات صح."
 ],
 [
  "صح. البرامج عادةً بتوصل للـ system calls عن طريق API عالي المستوى (Win32 وPOSIX وJava API) مش مباشرة: أسهل وأكتر portable (من الكتاب؛ المحاضرات مش بتذكر الـ API).",
  "False غلط: المبرمجين عادةً بينادوا API، والـ API هو اللي بيعمل الـ system calls (Silberschatz)."
 ],
 [
  "صح. في Topic 1: الـ process هي برنامج في حالة تنفيذ، وحدة الشغل في النظام. ومحتاجة موارد زي الـ CPU والـ memory والـ I/O والملفات.",
  "الـ OS بيدير الـ processes؛ مش هو وحدة الشغل <bdi dir=\"ltr\">(Topic 1)</bdi>.",
  "الـ mode bit بيقول للـ CPU هو في user ولا kernel mode <bdi dir=\"ltr\">(Topic 1)</bdi>.",
  "الـ timer بيعمل interrupt بعد فترة محددة عشان محدش يمسك الـ CPU على طول <bdi dir=\"ltr\">(Topic 1)</bdi>."
 ],
 [
  "الـ Windows XP نظام desktop عام، كبير على معظم الـ embedded devices ومفيهوش ضمان deadlines.",
  "الـ network operating systems لمشاركة الملفات والاتصال بين الأجهزة.",
  "الـ clustered systems بتربط كذا كمبيوتر للـ availability أو الأداء العالي، عكس الـ embedded تمامًا <bdi dir=\"ltr\">(Topic 1)</bdi>.",
  "صح. الـ embedded computers جوّا الأجهزة والعربيات <bdi dir=\"ltr\">(Topic 1)</bdi> ولازم ترد على الأحداث في وقت محدد، فغالبًا بتشغّل real-time OS (من الكتاب)."
 ],
 [
  "True غلط: الـ system والـ application programs هم «أي حاجة تانية»، مش جزء من الـ kernel <bdi dir=\"ltr\">(Topic 1)</bdi>.",
  "صح. في Topic 1: الـ kernel هو البرنامج الوحيد الشغال طول الوقت؛ وأي حاجة تانية يا system program يا application program، فدول منفصلين عن الـ kernel."
 ],
 [
  "صح، بس دي الطريقة؛ بتخدم هدف زيادة الـ CPU utilization <bdi dir=\"ltr\">(Topics 1, 3)</bdi>.",
  "ده مجرد الوضع اللي الـ multiprogramming بيستخدمه، مش هدفه <bdi dir=\"ltr\">(Topic 1)</bdi>.",
  "«None» غلط لأن زيادة الـ CPU utilization مناسبة <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "صح. أعلى CPU utilization بتيجي من الـ multiprogramming <bdi dir=\"ltr\">(Topic 3)</bdi>: كذا job في الـ memory، فلما واحدة تستنى الـ CPU بيروح لغيرها بدل ما يقعد فاضي <bdi dir=\"ltr\">(Topic 1)</bdi>. الـ utilization هو الهدف؛ وإن فيه process شغالة هي الطريقة."
 ]
]);
AR.os.lectures[2].quiz.push(...[
 [
  "الـ stack فيه بيانات مؤقتة: الـ function parameters والـ return addresses والـ local variables <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "صح. الـ program counter بيحدد البرنامج واقف فين في الكود: مكان الـ instruction اللي هتتنفذ بعد كده. وبيتخزّن في الـ PCB عشان الـ process تكمّل بعد الـ context switch <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "الـ heap هي memory بتتحجز dynamically وقت التشغيل (new وmalloc) <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "الـ data section فيها الـ global والـ static variables <bdi dir=\"ltr\">(Topic 2)</bdi>."
 ],
 [
  "<bdi dir=\"ltr\">process()</bdi> مش system call في UNIX <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "صح. إنشاء الـ process في Topic 2: في UNIX الـ <bdi dir=\"ltr\">fork()</bdi> بتعمل process جديدة (نسخة من الـ parent)، و<bdi dir=\"ltr\">exec()</bdi> بتتستخدم بعدها عشان تحمّل برنامج جديد؛ و<bdi dir=\"ltr\">CreateProcess()</bdi> هي نداء Windows.",
  "<bdi dir=\"ltr\">NTCreateProcess()</bdi> دالة في Windows NT، مش UNIX.",
  "<bdi dir=\"ltr\">getpid()</bdi> بترجّع ID الـ process الحالية بس؛ مش بتعمل حاجة جديدة."
 ],
 [
  "شكلها صح، بس مش مصطلح المادة <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "الفخ: هو اللي بيتحكم في الـ degree of multiprogramming، بس مش هو العدد نفسه <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "الـ CPU (short-term) scheduler بيختار أنهي ready process تشتغل <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "صح. في Topic 2: الـ degree of multiprogramming هو عدد الـ processes في الـ memory. الـ long-term scheduler بيتحكم فيه، والـ medium-term scheduler ممكن يقلله بالـ swapping."
 ],
 [
  "قريبة بس غلط: الـ PCB بيخزّن الـ program counter بتاع الـ process بتاعته هي، مش process تانية <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "الـ PCB بيوصف process واحدة؛ والـ queues زي الـ ready queue بتربط الـ PCBs ببعض <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "اختيار الـ process الجاية شغل الـ CPU (short-term) scheduler؛ الـ PCB بيانات بس <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "صح. في Topic 2: الـ PCB فيه كل اللي الـ OS محتاج يعرفه عن process واحدة: الـ process state ورقمها والـ program counter والـ CPU registers ومعلومات الـ scheduling وحدود الـ memory والملفات المفتوحة."
 ],
 [
  "الـ ready queue فيها processes مستنية الـ CPU، مش I/O device <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "مش من الـ queues بتوع المحاضرة، وهم job وready وdevice <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "مش من الـ queues بتوع المحاضرة برضه <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "صح. Topic 2 بيسميها device queue: مجموعة الـ processes المستنية I/O device. المصطلح ده مش موجود في الاختيارات؛ والـ waiting queue ليها نفس المعنى، لأن الـ processes دي في حالة waiting."
 ],
 [
  "True غلط: الـ <bdi dir=\"ltr\">exec()</bdi> بتبدّل البرنامج جوّا نفس الـ process؛ والـ <bdi dir=\"ltr\">fork()</bdi> هي اللي بتعمل واحدة <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "صح. في Topic 2: الـ <bdi dir=\"ltr\">fork()</bdi> هي اللي بتعمل process جديدة؛ والـ <bdi dir=\"ltr\">exec()</bdi>، اللي بتيجي بعدها، بتبدّل الـ memory space ببرنامج جديد، ومفيش process جديدة بتتعمل."
 ],
 [
  "ده الـ long-term (job) scheduler <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "«None» غلط لأن (c) صح <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "صح. في Topic 2: الـ medium-term scheduler بيتضاف لما الـ degree of multiprogramming لازم يقل: بيشيل process من الـ memory ويخزنها على الـ disk ويرجّعها بعدين (swapping).",
  "ده الـ short-term (CPU) scheduler <bdi dir=\"ltr\">(Topic 2)</bdi>."
 ],
 [
  "بتوصف اللي بيحصل بكلام عادي، بس مش اسم العملية <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "مش مصطلح المادة؛ كلمة «state» معناها running وwaiting وهكذا <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "صح. في Topic 2: في الـ context switch النظام بيحفظ state الـ process القديمة ويحمّل الـ state المحفوظة للجديدة. والوقت ده overhead خالص.",
  "«None» غلط لأن الـ context switch صح <bdi dir=\"ltr\">(Topic 2)</bdi>."
 ]
]);
AR.os.lectures[3].quiz.push(...[
 [
  "الـ multiprocessor systems موضوعها إن فيه أكتر من CPU؛ والـ scheduling اتعمل الأول عشان يقسّم CPU واحد على jobs كتير <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "صح. الـ CPU scheduling بيبقى ليه لازمة بس لما processes كتير في الـ memory تتنافس على الـ CPU، وده الـ multiprogramming: لما job تستنى، الـ CPU بيروح لـ job تانية <bdi dir=\"ltr\">(Topics 1, 3)</bdi>. والجملة نفسها هي أول سطر في فصل الـ CPU Scheduling في الكتاب.",
  "«None» غلط لأن الـ multiprogramming صح <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "زيادة الـ memory ملهاش علاقة باختيار مين ياخد الـ CPU <bdi dir=\"ltr\">(Topic 3)</bdi>."
 ],
 [
  "الـ response time من الطلب لحد أول response، مش لحد ما تخلص <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "صح. معايير الـ scheduling في Topic 3: الـ turnaround time هو «الوقت اللازم لتنفيذ process معينة»، من الـ submission للـ completion. <bdi dir=\"ltr\">TAT = Completion − Arrival</bdi>؛ وعايزينه أقل ما يمكن.",
  "الـ waiting time هو الوقت في الـ ready queue بس <bdi dir=\"ltr\">= turnaround − burst</bdi> <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "كل معيار ليه تعريفه؛ والـ turnaround time بس هو اللي مطابق <bdi dir=\"ltr\">(Topic 3)</bdi>."
 ],
 [
  "الـ starvation هي المشكلة نفسها، مش الحل <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "الـ wait queue فيها processes مستنية event أو I/O؛ مش بترفع الـ priority <bdi dir=\"ltr\">(Topic 2)</bdi>.",
  "الـ low-priority processes بتجوع جوّا الـ ready queue نفسها، فمينفعش تبقى الحل <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "صح. الـ priority scheduling في Topic 3: الـ low-priority processes ممكن متشتغلش أبدًا (starvation). والحل هو الـ aging: نزوّد الـ priority بالتدريج للـ processes اللي مستنية كتير."
 ],
 [
  "عدد الـ CPUs مش هو اللي بيخلّي الـ non-preemption مشكلة <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "صح. الـ FCFS non-preemptive <bdi dir=\"ltr\">(Topic 3)</bdi>، والـ time-sharing لازم يبدّل الـ CPU بين المستخدمين بسرعة عشان كل واحد يتفاعل <bdi dir=\"ltr\">(Topic 1)</bdi>. process طويلة واحدة هتمسك الـ CPU والباقي مش هيلاقي response. وعبارة «particularly troublesome» من الكتاب.",
  "عامة أوي: الـ FCFS نفسها طريقة بتستخدمها الـ operating systems <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "أضعف: الـ batch multiprogramming عايز الـ CPU مشغول وبس، ومفيش مستخدمين مستنيين رد سريع <bdi dir=\"ltr\">(Topic 1)</bdi>."
 ],
 [
  "اللي محتاج أقل processor الأول ده SJF <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "آخر واحد في الـ queue الأول ده LIFO، عكس FIFO.",
  "أكبر احتياج الأول ده longest-job-first؛ الـ FIFO بيبص على ترتيب الوصول مش احتياج الـ CPU.",
  "صح. الـ FIFO (First In, First Out) اسم تاني للـ FCFS: الـ ready queue بتتخدم بترتيب الوصول، فاللي في الأول يشتغل الأول <bdi dir=\"ltr\">(Topic 3)</bdi>."
 ],
 [
  "صح. تعريف Topic 3 بالحرف: الـ waiting time هو الوقت اللي الـ process استنته في الـ ready queue (وعايزينه أقل ما يمكن). <bdi dir=\"ltr\">Waiting = turnaround − burst</bdi>.",
  "False غلط: ده تعريف الـ waiting time في المحاضرة بالظبط <bdi dir=\"ltr\">(Topic 3)</bdi>."
 ],
 [
  "صح. في Topic 3: كل process بتاخد time quantum؛ ولما يخلص بتتعمل preempt وتروح لآخر الـ ready queue حتى لو لسه مخلصتش. وده اللي بيخلّي الـ RR preemptive.",
  "الـ non-preemptive معناها تفضل ماسكة الـ CPU لحد ما تخلص أو تستنى، زي FCFS؛ والـ RR مش بيسمح بكده <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "«None» غلط لأن preemptive صح <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "مينفعش algorithm تبقى preemptive وnon-preemptive مع بعض <bdi dir=\"ltr\">(Topic 3)</bdi>."
 ],
 [
  "الـ Earliest Deadline First طريقة real-time هدفها تلحق الـ deadlines، مش تقلل الـ flow time.",
  "الـ FCFS مش بتبص على طول الـ job، فـ job طويلة في الأول بتخلّي القصيرة تستنى (convoy effect) <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "صح. الـ flow time اسم تاني للـ turnaround time. الـ SJF هي الـ optimal: بتدّي أقل متوسط waiting time لمجموعة processes، فالـ jobs القصيرة مش بتستنى ورا الطويلة ومتوسط الـ turnaround برضه بيبقى الأقل <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "الأطول الأول بتخلّي كل job قصيرة تستنى أطول وقت: أسوأ اختيار هنا."
 ],
 [
  "الـ hard real-time لازم كل task تخلص قبل الـ deadline، وده محتاج حاجات أكتر من الـ priorities والـ preemption (Silberschatz).",
  "صح. الكتاب بيقول إن الـ preemptive priority-based scheduler بيضمن soft real-time بس: الـ process الأهم بتاخد الـ CPU الأول، لكن الـ scheduler لوحده مش بيوعد إن الـ deadlines تتلحق.",
  "الـ hard real-time وحماية الـ memory مش مضمونين، فمش الكل.",
  "حماية الـ memory بتتعمل بالـ hardware زي الـ base والـ limit registers <bdi dir=\"ltr\">(Topic 4)</bdi>، مش الـ CPU scheduling."
 ],
 [
  "العكس: الـ process بتفضل ماسكة الـ CPU لحد ما تخلص أو تروح waiting بنفسها <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "صح. في Topic 3: في الـ preemptive scheduling ممكن الـ CPU يتاخد من process شغالة وهي لسه تقدر تكمّل؛ بترجع ready وتكمّل بعدين.",
  "الـ SJF خوارزمية معينة بتختار بطول الـ burst؛ والشكل الأساسي بتاعها non-preemptive <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "الـ FCFS خوارزمية non-preemptive؛ الـ scheduler عمره ما بيوقّف process شغالة <bdi dir=\"ltr\">(Topic 3)</bdi>."
 ],
 [
  "معكوسة: الـ slices الصغيرة بتعمل switching على طول؛ والكبيرة هي اللي بتدّي FCFS <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "الـ RR مش بتبص على طول الـ burst، فمش بتبقى SJF <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "الـ overhead بتاع الـ context switch بياخد وقت CPU أكتر، فالأداء بيقل <bdi dir=\"ltr\">(Topic 3)</bdi>.",
  "صح. في Topic 3: <bdi dir=\"ltr\">q large</bdi> بتتصرف زي FIFO/FCFS، لأن كل process بتخلص في slice واحدة ومفيش preempt. و<bdi dir=\"ltr\">q small</bdi> معناها context switches كتير أوي."
 ],
 [
  "متابعة محتوى الـ cache شغل الـ hardware؛ ملهاش علاقة بالـ priority.",
  "صح. في Topic 3: الـ aging هو حل الـ starvation في الـ priority scheduling: الـ priority بتاع الـ process المستنية بيزيد بالتدريج، فبتشتغل وتخلص في الآخر.",
  "ده شغل الـ page table بالـ valid-invalid bits <bdi dir=\"ltr\">(Topics 4, 5)</bdi>.",
  "ده الـ reference counting زي خوارزميات page replacement <bdi dir=\"ltr\">(Topic 5)</bdi>، مش الـ aging في الـ scheduling."
 ]
]);

// Final revision practice questions (Arabic whys), appended in the same order as extra/os.js
AR.os.lectures["5"].extra = (AR.os.lectures["5"].extra || []).concat([
 [
  "الـ 7 دي عدد الـ LRU. الـ FIFO مابيبصش على الاستخدام القريب: عند الـ reference الخامس بيطرد الـ page 2 مع إنها لسه متستخدمة في الـ reference التالت.",
  "ده ساب الـ 3 faults بتوع ملو الـ frames الفاضية في الأول (وجه زي رقم الـ Optimal بالصدفة). ملو frame فاضي بيتحسب fault.",
  "صح. الـ faults بتحصل كده:<span class=\"ltr\">2, 3, (2 hit), 1, 5 (out 2), 2 (out 3), 4 (out 1), (5 hit), 3 (out 5), (2 hit), 5 (out 2), 2 (out 4) = 9</span>والـ out معناها الـ page اللي اتطردت.",
  "ده بيعد كل reference. الـ references رقم <bdi dir=\"ltr\">3</bdi> (page 2) و <bdi dir=\"ltr\">8</bdi> (page 5) و <bdi dir=\"ltr\">10</bdi> (page 2) بيلاقوا الـ page موجودة، يعني hits."
 ],
 [
  "صح. الـ 2 والـ 3 faults، والـ 2 hit، والـ 1 fault، والـ 5 بتطرد 3 (آخر استخدام ليها أقدم حاجة)، والـ 2 hit، والـ 4 بتطرد 1، والـ 5 hit، والـ 3 بتطرد 2، والـ 2 بتطرد 4، والـ 5 والـ 2 hits، يعني <b>7</b>.",
  "ده الـ FIFO. الـ LRU بيحتفظ بالـ page 2 عند الـ reference الخامس لأنها اتستخدمت في الـ reference التالت، فالـ reference السادس بيبقى hit.",
  "ده الـ Optimal، اللي بيبص على الـ references الجاية؛ الـ LRU بيستخدم الماضي بس.",
  "ده ساب الـ 3 faults بتوع ملو الـ frames الفاضية في الأول. دول بيتحسبوا faults."
 ],
 [
  "ده الـ LRU. عند الـ reference الخامس الـ LRU بيطرد 3 (الـ least recently used)، بس الـ 3 هتتطلب تاني في الـ reference رقم <bdi dir=\"ltr\">9</bdi>؛ والـ Optimal بيطرد 1 اللي مش هتتستخدم تاني خالص.",
  "ده الـ FIFO، اللي بيطرد حسب وقت التحميل ومابيبصش على المستقبل.",
  "ده ساب الـ 3 faults بتوع ملو الـ frames الفاضية في الأول.",
  "صح. الـ 2 والـ 3 والـ 1 faults (والـ 2 التانية hit)، والـ 5 بتطرد 1 (مش هتتستخدم تاني)، والـ 4 بتطرد 2 (استخدامها الجاي أبعد حاجة، في الـ reference رقم <bdi dir=\"ltr\">10</bdi>)، والـ 2 بتطرد 4 (مش هتتستخدم تاني)، والباقي hits، يعني <b>6</b>."
 ],
 [
  "ده العدد بـ 3 frames. مع frame رابع الـ pages بتقعد في الـ memory أطول، فالـ string ده faults بتاعه بتقل.",
  "صح. الـ 2 والـ 3 والـ 1 والـ 5 بيملوا الـ 4 frames (4 faults، والـ 2 التانية hit)، والـ 2 اللي بعدها hit، والـ 4 بتطرد 2 (اتحمّلت الأول)، والـ 5 والـ 3 hits، والـ 2 بتطرد 3، والـ 5 والـ 2 hits، يعني <b>6</b>. هنا الـ frame الرابع نزّل الـ faults من 9 لـ 6.",
  "ده الـ Optimal بـ 4 frames. الـ FIFO بيطرد الـ page 2 عند الـ reference السابع مع إنها هتتطلب تاني في الـ reference رقم <bdi dir=\"ltr\">10</bdi>.",
  "ده ساب الـ 4 faults بتوع ملو الـ frames الفاضية في الأول."
 ],
 [
  "الـ 2 كانت أول page في الـ string، بس اتطردت في الـ reference الخامس واتحمّلت تاني في السادس. الـ FIFO بيحسب من وقت التحميل الجديد.",
  "صح. الـ 5 اتحمّلت في الـ reference الخامس، والـ 2 في السادس، والـ 4 في السابع، فالـ 5 هي أقدم تحميل والـ FIFO بيطردها.",
  "الـ 4 هي أحدث تحميل (الـ reference السابع). الـ FIFO بيطرد الأقدم مش الأحدث.",
  "الـ page 3 اتطردت في الـ reference السادس، فهي مش في أي frame. الـ reference ده fault."
 ],
 [
  "ده اختيار الـ FIFO (الـ 3 اتحمّلت الأول). الـ Optimal بيبص على المستقبل بس، والـ 3 هتتطلب في تاني reference جاي.",
  "ده اختيار الـ LRU (الـ 5 آخر استخدام ليها أقدم حاجة). الـ Optimal بيبص لقدّام، والـ 5 مطلوبة في الـ reference اللي بعده على طول، فطردها هيعمل fault تاني فورًا.",
  "الـ 7 هتتستخدم في تالت reference جاي، قبل الـ 8 (الخامس). الـ Optimal بيطرد صاحب أبعد استخدام جاي.",
  "صح. الاستخدامات الجاية: الـ 5 في أول reference جاي، والـ 3 في التاني، والـ 7 في التالت، والـ 8 في الخامس. الـ Optimal بيطرد الـ page اللي استخدامها الجاي أبعد حاجة، يعني 8."
 ],
 [
  "صح. الـ counter فيه وقت آخر reference، فأصغر counter (<bdi dir=\"ltr\">9</bdi>) يبقى الـ page اللي ماتستخدمتش من أطول فترة، يعني الـ LRU victim.",
  "الـ C عندها أكبر counter، يعني اتستخدمت آخر واحدة؛ الـ LRU بيسيبها.",
  "الـ D (<bdi dir=\"ltr\">12</bdi>) تاني أصغر واحد. الـ LRU بيدوّر على أصغر قيمة counter.",
  "الـ A مجرد أول entry في الـ table. الـ counter implementation بيعمل search في الـ table كلها على أصغر counter، مش أول entry."
 ],
 [
  "الـ 2 اتعملها reference آخر حاجة، فهي فوق مش تحت.",
  "الـ 7 آخر استخدام ليها في الـ reference الرابع، فهي تانية من تحت. استخدامها الأقدم مايفرقش؛ المهم آخر استخدام بس.",
  "صح. كل reference بيطلّع الـ page لفوق، فالـ stack من فوق لتحت بيبقى <bdi dir=\"ltr\">2, 1, 0, 7, 4</bdi>. والـ page 4 (آخر استخدام ليها أول reference) تحت خالص.",
  "الـ 0 آخر استخدام ليها في الـ reference السادس، فهي في نص الـ stack."
 ],
 [
  "الـ Second chance عمره ما بيفضّل الأحدث؛ بيمشي على الـ pages بترتيب الـ FIFO من الأقدم.",
  "الفرصة التانية بتتدّي مرة واحدة: الـ bit بيبقى 0، فالمرة الجاية الـ page يبقى الـ bit بتاعها 0 وتنفع تتطرد.",
  "الـ bit بتاع الـ B برضه 1، فبيتمسح وبنعدّيها هي كمان. الـ algorithm بيقف بس عند page الـ bit بتاعها 0.",
  "صح. كل page الـ bit بتاعها 1 بنخليه 0 ونعدّيها: الـ A والـ B والـ C والـ D كلهم بيبقوا 0. ولما نرجع للـ A نلاقي الـ bit بـ 0 فبنطردها. ولو كل الـ bits بـ 1 بيشتغل زي الـ FIFO العادي."
 ],
 [
  "دي أرقام الـ FIFO، اللي هي الـ anomaly نفسها. الـ LRU مابيحصلوش Belady's anomaly.",
  "صح. الـ LRU من الـ stack algorithms: زيادة frame عمرها ما بتزوّد faults. بـ 3 frames كل الـ references faults ما عدا الـ 1 والـ 2 (الـ reference التامن والتاسع)، يعني <bdi dir=\"ltr\">10</bdi>؛ وبـ 4 frames بعد ملو الـ 4 frames الـ 5 والـ 3 والـ 4 والـ 5 بيطردوا pages، يعني <bdi dir=\"ltr\">8</bdi>.",
  "ده بيفترض إن الـ LRU بيحصله الـ anomaly. وهو كـ stack algorithm عمره ما بيعمل faults أكتر مع frames أكتر.",
  "دي أرقام الـ Optimal؛ والـ LRU مايقدرش يبقى أحسن من الـ Optimal."
 ],
 [
  "ده بالظبط اللي الـ bit بيسجله: الـ 1 معناه اتعملها reference.",
  "ده بيبان من الـ valid–invalid bit في الـ page table، مش من الـ reference bit.",
  "صح. الـ bit بيقول بس هل الـ page اتعملها reference ولا لأ، مش امتى؛ والمحاضرة بتقول إننا مانعرفش الترتيب.",
  "أي page الـ bit بتاعها 0 تنفع تتطرد؛ والـ bit بيقول للـ OS كده."
 ],
 [
  "صح. الـ 4 fault، والـ 4 hit، والـ 1 fault، والـ 4 hit، والـ 2 fault، والـ 2 والـ 1 hits، والـ 3 fault (وبتطرد 4)، يعني <b>4</b>. الـ reference المتكرر لـ page موجودة في الـ memory مش fault.",
  "ده بيعد كل reference. أربعة منهم (الـ 4 التانية والتالتة، والـ 2 التانية، والـ 1 التانية) بيلاقوا الـ page موجودة.",
  "ده بيعتبر التكرار <bdi dir=\"ltr\">4, 4</bdi> fault تاني. الـ page موجودة في frame من أول reference.",
  "ده عد الـ replacement بس (الـ 3 وهي بتطرد 4) وساب الـ 3 faults بتوع ملو الـ frames الفاضية."
 ],
 [
  "في الأول كل الـ entries بتبقى i (مش في الـ memory)؛ والـ pages بتدخل بس لما تتعملها reference.",
  "صح. في الأول كل الـ valid–invalid bits بتبقى i. وأول reference لكل page بيلاقي i ويعمل page fault."
 ],
 [
  "صح. أول خطوة في التعامل مع الـ page fault: لو الـ reference مش valid يبقى abort؛ والـ page الـ valid اللي بس مش في الـ memory هي اللي بنجيبها.",
  "ده لما الـ reference يبقى valid بس الـ page مش في الـ memory.",
  "دي آخر خطوات بعد ما page valid تتقري؛ والـ reference اللي مش valid عمره ما بيوصل لها.",
  "اختيار victim وكتابته ده page replacement، وبيتعمل بس عشان نفضّي مكان لـ page valid."
 ],
 [
  "دي آخر مرحلة (11). قبلها بنحفظ حالة الـ user التاني، ونصلّح الـ page table، والـ process تستنى الـ CPU.",
  "دي كانت المرحلة 5؛ والقراية لسه خلصانة.",
  "دي كانت المرحلة 3، بعد الـ trap الأصلي على طول.",
  "صح. دي المرحلة 8: الـ CPU كان راح لـ user تاني وقت الانتظار (المرحلة 6)، فبنحفظ حالة الـ user ده قبل ما نصلّح الـ page table (المرحلة 9)."
 ],
 [
  "الـ victim اللي اتغيّر (dirty) بس هو اللي لازم يتكتب؛ والـ clean ممكن نكتب فوقه على طول.",
  "صح. الـ victim بيتكتب على الـ disk بس لو dirty. وعشان كده الـ fault ممكن يحتاج لحد 2 page transfers، مش دايمًا 2."
 ],
 [
  "ده بيختار الـ victim لما الـ fault مايلاقيش free frame؛ مش بيحدد نصيب كل process من الـ frames.",
  "صح. هو اللي بيقرر كل process تاخد كام frame وأنهي frames تتبدّل.",
  "الـ LRU واحد من الـ page-replacement algorithms.",
  "الـ lazy swapper بيحدد بس امتى ندخّل الـ page (لما تتحتاج بس)."
 ],
 [
  "الـ count بيقول الـ page اتستخدمت كام مرة، مش امتى. والوقت من آخر استخدام ده فكرة الـ LRU.",
  "ترتيب التحميل ده قاعدة الـ FIFO؛ والـ counts مش أوقات تحميل.",
  "دي قاعدة الـ Optimal، اللي محتاجة المستقبل؛ والـ MFU بيعد الـ references اللي فاتت بس.",
  "صح. دي حجة الـ MFU في المحاضرة؛ والـ LFU بيعمل العكس وبيطرد صاحب أصغر عدد."
 ],
 [
  "صح. المحاضرة بتقول إن الـ swapper اللي بيتعامل مع pages اسمه pager؛ والـ lazy swapper هو اللي عمره ما بيدخّل page إلا لو هتتحتاج.",
  "ده تعريف الـ pager في المحاضرة نفسها."
 ],
 [
  "صح. كل برنامج بياخد memory أقل، فبرامج أكتر بتدخل مع بعض؛ والمحاضرة بتذكر الميزة دي من غير زيادة في الـ response أو الـ turnaround time.",
  "دي من مميزات الـ virtual memory المذكورة: memory أقل لكل برنامج معناها برامج أكتر في نفس الوقت."
 ]
]);
AR.os.lectures["6"].extra = (AR.os.lectures["6"].extra || []).concat([
 [
  "ده جمع الـ Allocation على الـ Max. الـ Need هو اللي لسه ناقص، يعني الـ Max ناقص اللي ماسكاه.",
  "ده الـ Max بتاع P4. هي ماسكة <bdi dir=\"ltr\">(2, 0, 0)</bdi> ولازم نطرحه.",
  "ده الـ Allocation ناقص الـ Max، يعني الطرح بالعكس. الـ Need عمره ما بيبقى سالب.",
  "صح. الحساب:<span class=\"ltr\">Need = Max − Allocation = (3,1,4) − (2,0,0) = (1,1,4)</span>"
 ],
 [
  "ده إجمالي اللي اتوزّع؛ لسه لازم نطرحه من الـ totals.",
  "صح. مجموع كل column في الـ Allocation هو <bdi dir=\"ltr\">(6, 4, 4)</bdi>، يعني:<span class=\"ltr\">Available = (8,5,6) − (6,4,4) = (2,1,2)</span>",
  "دي إجمالي الـ instances. فيه منها متوزّع، فمش كلها available.",
  "ده طرح مجموع الـ Max <bdi dir=\"ltr\">(17, 10, 14)</bdi>. الـ Available بيعتمد على اللي متوزّع، مش على أقصى الطلبات."
 ],
 [
  "الـ P1 ماتنفعش تبدأ: محتاجة <bdi dir=\"ltr\">2 B</bdi> والمتاح <bdi dir=\"ltr\">1 B</bdi> بس.",
  "بعد P3 الـ Work بيبقى <bdi dir=\"ltr\">(2,2,3)</bdi>، والـ P4 محتاجة <bdi dir=\"ltr\">4 C</bdi>. لازم تستنى لحد ما P1 و P2 يسيبوا اللي معاهم.",
  "صح. الـ Work ماشي كده:<span class=\"ltr\">(2,1,2) → P3 → (2,2,3) → P1 → (4,2,4) → P2 → (5,4,6) → P4 → (7,4,6) → P0 → (8,5,6)</span>وآخر Work بيساوي الـ totals.",
  "الـ P0 ماتنفعش تبدأ: محتاجة <bdi dir=\"ltr\">3 A</bdi> والمتاح <bdi dir=\"ltr\">2 A</bdi> بس. والـ safe sequence مش مجرد أرقام الـ processes بالترتيب."
 ],
 [
  "صح. على سبيل التجربة: الـ Available يبقى <bdi dir=\"ltr\">(1,1,1)</bdi>، والـ Allocation بتاع P4 يبقى <bdi dir=\"ltr\">(3,0,1)</bdi>، والـ Need بتاعها <bdi dir=\"ltr\">(0,1,3)</bdi>. ومفيش process تنفع: الـ P3 محتاجة <bdi dir=\"ltr\">2 A</bdi>، والـ P1 محتاجة <bdi dir=\"ltr\">2 B</bdi>، والـ P0 والـ P2 محتاجين A أكتر، والـ P4 محتاجة <bdi dir=\"ltr\">3 C</bdi>. يبقى unsafe، فالـ P4 تستنى ونرجّع الحالة القديمة.",
  "الشرطين دول بيسمحوا بس بالـ allocation التجريبي. الطلب بيتقبل بس لو الـ safety algorithm لقى الحالة safe بعدها، وهنا مش كده.",
  "الطلب <bdi dir=\"ltr\">(1, 0, 1)</bdi> أقل من أو بيساوي الـ Need بتاع P4 <bdi dir=\"ltr\">(1, 1, 4)</bdi>، فمفيش تعدّي للـ maximum claim.",
  "الطلب <bdi dir=\"ltr\">(1, 0, 1)</bdi> أقل من أو بيساوي الـ Available <bdi dir=\"ltr\">(2, 1, 2)</bdi>، فالـ instances الفاضية كفاية؛ المشكلة إن الحالة اللي هتنتج unsafe."
 ],
 [
  "الانتظار بيبقى لطلب سليم بس أكبر من الـ Available. والطلب ده وقع في الشيك اللي قبله على الـ Need.",
  "الـ safe state مابيسمحش لـ process تطلب أكتر من الـ maximum اللي أعلنته.",
  "صح. الخطوة 1 بتشيّك إن <bdi dir=\"ltr\">Request ≤ Need</bdi>: الـ Need بتاع P3 هو <bdi dir=\"ltr\">(2, 1, 1)</bdi>، و <bdi dir=\"ltr\">2 B</bdi> أكبر من <bdi dir=\"ltr\">1 B</bdi>، فده error.",
  "الـ safety algorithm بيشتغل بس بعد ما الشيكين ينجحوا؛ والطلب ده وقع في أول واحد."
 ],
 [
  "صح. الشيك <bdi dir=\"ltr\">Request ≤ Need</bdi> على <bdi dir=\"ltr\">(3, 2, 2)</bdi> بيعدّي، بس <bdi dir=\"ltr\">3 A</bdi> أكبر من الـ Available <bdi dir=\"ltr\">2 A</bdi>، فالخطوة 2 بتخلّي P0 تستنى. ومش بنوصل للـ safety algorithm أصلًا.",
  "الطلب <bdi dir=\"ltr\">(3, 0, 0)</bdi> أقل من أو بيساوي الـ Need <bdi dir=\"ltr\">(3, 2, 2)</bdi>، يعني جوه الـ claim بتاع P0.",
  "المتاح <bdi dir=\"ltr\">2 A</bdi> بس، فمانقدرش نوزّع <bdi dir=\"ltr\">3 A</bdi> ولا حتى على سبيل التجربة.",
  "الـ banker's algorithm بيمنع الـ deadlock بإنه يخلّي الـ process تستنى؛ مش بيعمل abort للـ processes."
 ],
 [
  "صح. كل process بتسيب الـ Allocation بتاعها، فآخر Work بيساوي:<span class=\"ltr\">Available + ΣAllocation = (2,1,2) + (6,4,4) = (8,5,6)</span>وده شيك كويس تتأكد بيه.",
  "لما كل الـ processes تخلص، كل اللي كانوا ماسكينه بيرجع للـ Work، فلازم يساوي الـ totals."
 ],
 [
  "الـ P2 مش طالبة حاجة، فتقدر تخلص حتى لو مفيش حاجة متاحة.",
  "صح. الـ Work بيبدأ <bdi dir=\"ltr\">(0,0,0)</bdi>: طلب P2 <bdi dir=\"ltr\">(0,0,0)</bdi> ينفع، فالـ Work يبقى <bdi dir=\"ltr\">(0,0,1)</bdi>. والـ P0 محتاجة B والـ P1 محتاجة A، وكل واحدة ماسكة اللي التانية عايزاه، فالـ Finish يفضل false للـ P0 والـ P1.",
  "الـ P2 بتسيب C بس، والـ P0 مستنية B (مع P1)، والـ P1 مستنية A (مع P0).",
  "طلب P2 صفر، فالشرط <bdi dir=\"ltr\">Request ≤ Work</bdi> بيتحقق على طول؛ دي الوحيدة اللي تقدر تخلص."
 ],
 [
  "الـ instances الكتير بتخلّي الـ deadlock احتمال بشكل عام. بس هنا الـ 2 instances بتوع R2 مع P1 و P2، وهما نفسهم مستنيين، فالـ deadlock حقيقي.",
  "صح. فيه 2 cycles:<span class=\"ltr\">P1 → R1 → P2 → R3 → P3 → R2 → P1</span><span class=\"ltr\">P2 → R3 → P3 → R2 → P2</span>والـ 2 instances بتوع R2 مع processes مستنية، فمحدش يقدر يخلص.",
  "الـ P1 مستنية R1 اللي مع P2، والـ P2 عمرها ما هتخلص، فالـ P1 واقفة هي كمان.",
  "طلب P3 هو اللي قفل الـ cycles؛ والـ P1 والـ P2 جواها برضه."
 ],
 [
  "مع instance واحد لكل resource type الـ cycle معناها deadlock؛ هنا الـ instances الزيادة هي اللي أنقذت السيستم.",
  "مفيش حاجة بتقول إنهم sharable؛ الـ cycle اتكسرت لأن فيه processes تانية ماسكة instances وتقدر تسيبها.",
  "الـ No preemption متحقق: الـ resources بتتساب بس بمزاج اللي ماسكها.",
  "صح. لما P4 تسيب الـ instance بتاع R2، الـ P3 تاخده وتخلص، وبعدها الـ P1 تقدر تكمّل."
 ],
 [
  "صح. الـ assignment edges بتروح <bdi dir=\"ltr\">Rj → Pi</bdi>، من نقطة الـ instance للـ process اللي ماسكاه.",
  "الـ request edge بيروح بالعكس <bdi dir=\"ltr\">Pi → Rj</bdi>، من الـ process لمربع الـ resource.",
  "الـ wait-for graph فيه processes بس <bdi dir=\"ltr\">(Pi → Pj)</bdi>؛ والـ resource nodes بتتشال.",
  "الاتجاهين موجودين: الـ requests من P لـ R، والـ assignments من R لـ P."
 ],
 [
  "مفيش سهم من P3 لـ P1، لأن P3 مش مستنية حاجة.",
  "الأسهم بتروح من الـ process المستنية للي هي مستنياها، يعني <bdi dir=\"ltr\">P1 → P2 → P3</bdi>.",
  "صح. لما نشيل الـ resource nodes بيبقى فيه <bdi dir=\"ltr\">P1 → P2</bdi> و <bdi dir=\"ltr\">P2 → P3</bdi>. ومفيش cycle: الـ P3 تخلص، وبعدين P2، وبعدين P1.",
  "العكس هو الصح: الـ wait-for graph هو طريقة الـ detection لما يبقى فيه instance واحد لكل resource type."
 ],
 [
  "الـ Hold and wait بنمنعه بإننا نطلب كل الـ resources من الأول أو نطلب وإحنا مش ماسكين حاجة.",
  "الـ No preemption بنمنعه بإن الـ process اللي اتمنعت تسيب كل اللي ماسكاه.",
  "الـ Circular wait بنمنعه بترتيب كامل للـ resource types.",
  "صح. الـ Mutual exclusion مش لازم للـ sharable resources، فعمرها ما تدخل في deadlock."
 ],
 [
  "الـ Mutual exclusion لازم يتحقق للـ non-sharable resources (الـ printer مايتشاركش)، فغالبًا مانقدرش نلغيه.",
  "صح. الـ sharable resources بس زي الـ read-only files هي اللي بتهرب منه؛ أما الـ non-sharable فلازم الـ mutual exclusion يتحقق."
 ],
 [
  "ده بالعكس. الـ banker's algorithm هو المعمول للـ multiple instances.",
  "الـ wait-for graph للـ detection (مع الـ single instances)، مش للـ avoidance.",
  "صح. ده تقسيم المحاضرة للـ avoidance.",
  "الترتيب الكامل بيمنع الـ circular wait؛ ودي طريقة prevention."
 ],
 [
  "قاعدة المحاضرة: الـ process اللي بتاخد كل الـ resources بتاعتها لازم ترجّعها في وقت محدود.",
  "صح. كل process بتعلن الـ maximum من الأول، وممكن تستنى، ولازم ترجّع كل الـ resources في وقت محدود."
 ],
 [
  "الـ priority هو العامل الأول في القايمة.",
  "ده العامل الخامس في القايمة.",
  "صح. الـ page faults مش في القايمة. العوامل هي الـ priority، واشتغلت قد إيه وفاضلها قد إيه، والـ resources اللي استخدمتها، واللي محتاجاها، وكام process هنقفل، و interactive ولا batch.",
  "ده العامل السادس في القايمة."
 ],
 [
  "صح. كل cycle منفصلة محتاجة process واحدة على الأقل تعمل rollback عشان تتكسر.",
  "الـ processes اللي في الـ deadlock cycles بس هي اللي ليها دعوة؛ والباقي مش في deadlock.",
  "الـ victim الواحد بيكسر cycle واحدة بس؛ وكل cycle منفصلة محتاجة واحد ليها.",
  "الـ Rollback واحد من مشاكل الـ recovery بالـ resource preemption."
 ],
 [
  "الـ process ماتقدرش تستخدم resource قبل ما تطلبه وتاخده.",
  "لما تسيب الـ resource بيرجع، فمش هتقدر تستخدمه بعدها.",
  "مفيش حاجة تتساب قبل ما الـ resource يتطلب ويتستخدم.",
  "صح. الـ process لازم تطلب الـ resource (وتستنى لو لازم)، وتستخدمه، وبعدين تسيبه."
 ],
 [
  "الـ detection مفيهوش Max ولا Need: بيستخدم الطلبات الحالية، يعني <bdi dir=\"ltr\">Request_i ≤ Work</bdi>.",
  "صح. الـ detection algorithm بيستخدم <bdi dir=\"ltr\">Request_i ≤ Work</bdi> بدل الـ Need، والـ <bdi dir=\"ltr\">Finish[i]</bdi> بتبدأ true لما <bdi dir=\"ltr\">Allocation_i = 0</bdi>."
 ]
]);
AR.os.lectures["7"].extra = (AR.os.lectures["7"].extra || []).concat([
 [
  "ده قرا الأرقام من اليمين للشمال. الـ chmod بيكتب الـ owner وبعدين الـ group وبعدين الـ public.",
  "صح. الـ R بـ 4 والـ W بـ 2 والـ X بـ 1:<span class=\"ltr\">owner 5 = 4 + 1 (R-X), group 3 = 2 + 1 (-WX), public 6 = 4 + 2 (RW-)</span>",
  "الـ digit بتاع الـ group هو 3، يعني <bdi dir=\"ltr\">2 + 1</bdi> (write و execute)؛ والـ <bdi dir=\"ltr\">RW-</bdi> تبقى 6.",
  "الـ 5 هي <bdi dir=\"ltr\">4 + 1</bdi> (read و execute)؛ والـ <bdi dir=\"ltr\">-WX</bdi> تبقى <bdi dir=\"ltr\">2 + 1 = 3</bdi>."
 ],
 [
  "ده محتاج direct access زي الـ contiguous أو الـ indexed. في الـ linked عنوان الـ block رقم i موجود بس في الـ block اللي قبله.",
  "القراية بتقف عند الـ block الرابع (<bdi dir=\"ltr\">10</bdi>)؛ والـ block <bdi dir=\"ltr\">25</bdi> مش محتاجينه.",
  "الـ directory بيدّي الأول والآخر بس؛ والـ blocks اللي في النص لازم نوصلها بالـ pointers واحد ورا التاني.",
  "صح. عنوان الـ block الرابع متخزن بس في الـ block التالت، فلازم نقرا الـ blocks <bdi dir=\"ltr\">9, 16, 1</bdi> عشان نلاقي <bdi dir=\"ltr\">10</bdi>، وبعدين نقرا <bdi dir=\"ltr\">10</bdi> نفسه. وعشان كده الـ direct access في الـ linked allocation ضعيف."
 ],
 [
  "صح. الـ entry رقم i في الـ index block بيشاور على الـ block رقم i في الـ file، يعني <bdi dir=\"ltr\">9, 16, 1</bdi> وبعدين <bdi dir=\"ltr\">10</bdi>.",
  "الـ 1 هو الـ entry التالت؛ وقفت قبله بواحد.",
  "الـ 25 هو الـ entry الخامس، آخر block في الـ file. العد من 0 بيوصّلك هنا بالغلط.",
  "الـ 19 هو الـ index block نفسه، اللي فيه الـ pointers مش داتا الـ file."
 ],
 [
  "الـ <bdi dir=\"ltr\">−1</bdi> (آخر الـ file) موجود في <bdi dir=\"ltr\">FAT[339]</bdi>، اللي هو آخر block.",
  "الـ 217 هو الـ start block، ومتخزن في الـ directory entry؛ و <bdi dir=\"ltr\">FAT[217]</bdi> فيه <bdi dir=\"ltr\">618</bdi>.",
  "صح. كل entry في الـ FAT فيه رقم الـ block الجاي في الـ file، فالـ entry بتاع الـ block <bdi dir=\"ltr\">618</bdi> فيه <bdi dir=\"ltr\">339</bdi>.",
  "الـ entry مش بيشيل رقمه هو؛ بيشيل رقم الـ block اللي بعده."
 ],
 [
  "ده تجاهل الـ reset، اللي بيرجّع الـ cp لـ 0 قبل الـ write.",
  "الـ write next برضه بيقدّم المكان:<span class=\"ltr\">write cp; cp = cp + 1</span>",
  "ده زوّد 1 قبل الكتابة. العملية بتكتب block الـ cp الأول وبعدين تزوّد الـ cp.",
  "صح. الـ reads بيقروا الـ blocks <bdi dir=\"ltr\">6</bdi> و <bdi dir=\"ltr\">7</bdi> (والـ cp يبقى <bdi dir=\"ltr\">8</bdi>)، والـ reset بيخلّي <bdi dir=\"ltr\">cp = 0</bdi>، والـ write next بيكتب block <bdi dir=\"ltr\">0</bdi> ويخلّي <bdi dir=\"ltr\">cp = 1</bdi>."
 ],
 [
  "الاسم الـ relative بيتحسب من الـ current directory، مش من الـ root.",
  "صح. الـ files والـ subdirectories الجديدة بتتعمل في الـ current directory، زي مثال المحاضرة (جوه <bdi dir=\"ltr\">/mail</bdi> كتبنا <bdi dir=\"ltr\">mkdir count</bdi>).",
  "الـ path ده من مثال الـ cd التاني؛ هنا الـ current directory هو <bdi dir=\"ltr\">/mail</bdi>.",
  "الـ mkdir بيضيف subdirectory؛ مش بيبدّل ولا بيمسح حاجة."
 ],
 [
  "الـ identifier رقم مميز بيعرّف الـ file جوه الـ file system.",
  "الـ name هو المعلومة الوحيدة المقروءة للإنسان.",
  "صح. الـ Location هو الـ pointer لمكان الـ file على الجهاز.",
  "الـ protection بيسجل مين يقدر يقرا ويكتب وينفّذ الـ file."
 ],
 [
  "صح. المحاضرة بتذكر الـ file checksum من الـ extended attributes.",
  "المحاضرة بتقول إن الـ file checksum من الـ extended attributes."
 ],
 [
  "الـ Truncate عملية تانية منفصلة في القايمة، مش repositioning.",
  "الـ <bdi dir=\"ltr\">open(Fi)</bdi> بيدوّر في الـ directory وينقل الـ entry للـ memory؛ مش بيتحرك جوه الـ file.",
  "صح. المحاضرة بتكتب العملية كده: reposition جوه الـ file (seek).",
  "الـ Append نوع من الـ access (إضافة في الآخر)، مش عملية repositioning."
 ],
 [
  "الـ file pointer (آخر مكان read أو write) بيتحفظ لكل process، فكل process ليها مكانها.",
  "صح. الـ file pointer لكل process، وكمان الـ access rights؛ والـ file-open count هو اللي بيبقى واحد للـ file كله."
 ],
 [
  "الـ Object files هي <bdi dir=\"ltr\">obj</bdi> و <bdi dir=\"ltr\">o</bdi>.",
  "الـ Executables هي <bdi dir=\"ltr\">exe, com, bin</bdi>.",
  "الـ Archives هي <bdi dir=\"ltr\">arc, zip, tar</bdi>.",
  "صح. نوع الـ library في المحاضرة هو <bdi dir=\"ltr\">lib, a, so, dll</bdi>."
 ],
 [
  "ده لما الـ file يبقى سلسلة words أو bytes من غير records.",
  "صح. الـ complex structures زي الـ formatted document أو الـ relocatable load file.",
  "الـ simple record structure معناها lines أو records ثابتة أو متغيرة الطول.",
  "الـ direct access ده access method، مش file structure."
 ],
 [
  "الـ sequential access لسه ممكن نعمله على direct-access file بالـ current position اللي اسمها cp.",
  "صح. البرنامج بيطلب block رقم n من الـ file، والـ OS بيترجمه لمكان الـ file الحقيقي.",
  "الـ n نسبي لأول الـ file، مش عنوان فعلي على الـ disk.",
  "الـ tape هو موديل الـ sequential access؛ والـ direct access للـ disks."
 ],
 [
  "الـ Efficiency معناها نلاقي الـ file بسرعة.",
  "الـ Grouping معناها تجميع الـ files حسب خصايصها، زي كل برامج الـ Java أو كل الألعاب.",
  "الـ Protection عن مين يقدر يوصل للـ file؛ ومش من التلات أهداف بتوع التنظيم.",
  "صح. هدف الـ naming هو راحة الـ users: نفس الاسم لـ files users مختلفين، وكذا اسم لـ file واحد."
 ],
 [
  "المحاضرة بتقول إن الـ directory structure والـ files الاتنين على الـ disk.",
  "صح. الـ directory structure والـ files الاتنين على الـ disk؛ والـ <bdi dir=\"ltr\">open()</bdi> بيجيب الـ entry للـ memory لما نحتاجه."
 ],
 [
  "الـ collisions دي مشكلة الـ hash table.",
  "الشرط ده بتاع الـ hash table، إلا لو استخدمنا الـ chained overflow.",
  "صح. سهل في البرمجة بس البحث فيه بطيء؛ ولو خليناه مترتب (linked list أو B+ tree) بيساعد.",
  "الـ linear list بيحفظ كل اسم file مع pointer للـ data blocks بتاعته."
 ],
 [
  "صح. الـ hash table بيقلل وقت البحث بس لازم يتعامل مع الـ collisions؛ والمحاضرة بتقول إنه كويس بس مع entries ثابتة الحجم أو بالـ chained overflow.",
  "ده شرط المحاضرة نفسها للـ hash-table directory."
 ],
 [
  "الـ device driver بيتحكم في الجهاز الفعلي.",
  "صح. الـ FCB هو الـ storage structure اللي فيه معلومات الـ file.",
  "الـ open-file table بيتابع بس أنهي files مفتوحة.",
  "الـ index block فيه pointers للـ data blocks بتاعة الـ file في الـ indexed allocation."
 ],
 [
  "الـ FAT طريقة allocation على الـ disk (linked allocation بـ table).",
  "الـ FCB فيه معلومات file واحد.",
  "صح. الـ NFS هو طريقة مشاركة الـ files على الـ network اللي المحاضرة ذكرتها.",
  "الـ chmod بيحدد الـ access modes في UNIX؛ مش بيشارك files على الـ network."
 ],
 [
  "صح. أنواع الـ access هي الـ read والـ write والـ execute والـ append والـ delete والـ list.",
  "الـ Append من أنواع الـ access.",
  "الـ List من أنواع الـ access.",
  "الـ Delete من أنواع الـ access."
 ]
]);
AR.os.lectures["8"].extra = (AR.os.lectures["8"].extra || []).concat([
 [
  "الـ expansion bus بيوصّل الأجهزة البطيئة زي الـ keyboard والـ serial والـ parallel ports.",
  "ده سلك واحد في الـ CPU بيتستخدم للـ interrupts، مش bus للـ controllers.",
  "صح. الـ PCI هو الـ bus المشهور في الـ PCs والـ servers؛ والـ graphics controller والـ SCSI controller والـ IDE disk controller والـ expansion bus interface متوصلين بيه.",
  "الـ port نقطة توصيل لجهاز واحد؛ والـ bus بيتشارك بين أجهزة كتير."
 ],
 [
  "صح. الـ vector 0 هو الـ divide error.",
  "الـ vector 14 هو الـ page fault.",
  "الـ vector 13 هو الـ general protection.",
  "الـ vectors من <bdi dir=\"ltr\">32</bdi> لـ <bdi dir=\"ltr\">255</bdi> دي الـ maskable interrupts، مش الـ divide error."
 ],
 [
  "الـ Storage واحد من التلاتة.",
  "الـ Transmission واحد من التلاتة.",
  "الـ Human-interface واحد من التلاتة.",
  "صح. التلات أنواع هما الـ storage والـ transmission والـ human-interface."
 ],
 [
  "صح. المحاضرة بتقول إن الـ controller ساعات بيبقى مدمج وساعات board لوحده، وفيه processor و microcode و private memory و bus controller.",
  "ده وصف المحاضرة للـ controller (الـ host adapter)."
 ],
 [
  "الـ Data-in الـ host بيقراه عشان ياخد input من الجهاز.",
  "صح. في الخطوة 2 من الـ handshake الـ host بيعمل set للـ write bit وينسخ الـ byte في الـ data-out.",
  "الـ status register فيه bits زي الـ busy، والـ host بيقراه.",
  "الـ control register بياخد أوامر (زي الـ command-ready)، مش الـ byte نفسه."
 ],
 [
  "الـ host لازم يستنى الأول لحد ما الـ busy يبقى 0؛ وبيعمل set للـ command-ready بس بعد ما الأمر والداتا يبقوا جاهزين.",
  "الـ controller بيعمل set للـ busy بس بعد الـ command-ready، والـ controller هو اللي بيمسحه مش الـ host.",
  "الـ controller مايقدرش ينقل قبل ما ياخد أمر: الـ write bit والـ data-out والـ command-ready ييجوا الأول.",
  "صح. دي الـ 5 خطوات بترتيب المحاضرة."
 ],
 [
  "صح. المحاضرة بتقول إن الـ memory-mapped <bdi dir=\"ltr\">I/O</bdi> بيتستخدم خصوصًا للـ address spaces الكبيرة زي الـ graphics.",
  "المحاضرة بتربط الـ memory-mapped <bdi dir=\"ltr\">I/O</bdi> بالـ address spaces الكبيرة زي الـ graphics، مش بالأجهزة الصغيرة اللي بتبعت byte في المرة.",
  "الـ disks دي block devices؛ والـ memory-mapped <bdi dir=\"ltr\">I/O</bdi> عن الـ device registers والداتا، زي الـ graphics memory.",
  "الـ interrupt vector فيه عناوين الـ handlers؛ مش device register."
 ],
 [
  "الـ handler لازم ياخد التحكم ويعالج الداتا الأول.",
  "دي أول خطوة في الـ cycle.",
  "صح. دي الخطوة 4، قبل ما الـ handler يعالج الداتا ويرجع.",
  "دي آخر خطوة، بعد ما الـ handler يرجع."
 ],
 [
  "الـ line بيتحس بعد كل instruction، فالـ CPU بيرد على طول، مش في آخر البرنامج.",
  "الـ DMA بيتجهز لما الـ OS يكتب command block؛ والـ interrupt مش بيبدأه.",
  "الـ interrupts موجودة عشان الـ CPU مايحتاجش يعمل polling على الـ busy bit.",
  "صح. بعد الـ instruction الحالية الـ CPU بيعمل state save ويروح للـ handler في عنوان ثابت."
 ],
 [
  "النسخ byte ورا byte عن طريق الـ CPU ده الـ programmed <bdi dir=\"ltr\">I/O</bdi> اللي الـ DMA بيمنعه.",
  "صح. دي الخطوة 4 في تجهيز الـ DMA؛ وبعدها الـ controller بياخد الـ bus (الـ bus mastering).",
  "الـ Data-out ده data register بيتستخدم في الـ polling، مش pointer لـ DMA command block.",
  "الـ interrupt vector فيه عناوين الـ interrupt handlers."
 ],
 [
  "الـ DMA بيعمل interrupt مرة لكل block، مش مرة واحدة للـ <bdi dir=\"ltr\">4 KB</bdi> كلهم هنا.",
  "من غير DMA الـ CPU بيدخل في كل byte، فيبقوا <bdi dir=\"ltr\">4,096</bdi> مش <bdi dir=\"ltr\">8</bdi>.",
  "صح. الـ <bdi dir=\"ltr\">4 KB = 4,096 bytes</bdi>، و <bdi dir=\"ltr\">4,096 / 512 = 8</bdi> blocks، والـ DMA بيعمل interrupt واحد لكل block بدل واحد لكل byte.",
  "ده بالعكس: الـ DMA هو اللي interrupts بتاعته أقل."
 ],
 [
  "صح. دي الخطوة 4؛ والخطوة 5 إن الـ DMA controller يكتب الـ bytes في الـ buffer X.",
  "دي الخطوة 6، لما الـ C يوصل 0.",
  "دي الخطوة 2، قبل ما النقل يبدأ.",
  "دي الخطوة 5؛ الـ bytes لازم توصل للـ DMA controller الأول."
 ],
 [
  "ده عن هل كذا process تقدر تستخدم الجهاز في نفس الوقت.",
  "ده عن توقيت النقل، مش ترتيب الوصول.",
  "صح. ده بُعد الـ sequential مقابل الـ random-access في قايمة المحاضرة.",
  "ده عن اتجاهات النقل المسموحة."
 ],
 [
  "صح. المحاضرة بتقول الاتنين: الـ driver layer بيخبّي الفروق بين الـ controllers، والأجهزة الجديدة اللي بتستخدم protocols متنفذة مش محتاجة شغل زيادة.",
  "ده بالظبط اللي المحاضرة بتقوله عن الـ device-driver layer."
 ],
 [
  "الـ demand paging بيجيب بس اللي اتعمله reference، مش الـ file كله وقت الـ open.",
  "الـ <bdi dir=\"ltr\">get()</bdi> والـ <bdi dir=\"ltr\">put()</bdi> أوامر الـ character devices.",
  "الـ polling طريقة للتعامل مع الـ device registers، مش طريقة تحميل الـ mapped file.",
  "صح. المحاضرة بتقول إن الـ file بيتعمله map على الـ virtual memory والـ clusters بتيجي بالـ demand paging."
 ],
 [
  "صح. المحاضرة بتقول إن الـ character devices (الـ keyboard والـ mouse والـ serial ports) بتستخدم <bdi dir=\"ltr\">get()</bdi> و <bdi dir=\"ltr\">put()</bdi>، والـ libraries اللي فوقيهم بتسمح بالـ line editing.",
  "المحاضرة بتقول كده بالظبط عن الـ character devices."
 ],
 [
  "دي مذكورة: الـ <bdi dir=\"ltr\">I/O</bdi> بيخلّي الـ CPU ينفّذ كود الـ driver.",
  "صح. الـ fragmentation مشكلة في الـ memory allocation (Topic 4). وتكاليف الـ <bdi dir=\"ltr\">I/O</bdi> هي وقت الـ CPU لكود الـ driver، والـ context switches بسبب الـ interrupts، والـ data copying.",
  "دي مذكورة: context switches بسبب الـ interrupts.",
  "دي مذكورة: الـ <bdi dir=\"ltr\">I/O</bdi> بيعمل data copying."
 ],
 [
  "صح. \"نقلل الـ interrupts بـ transfers كبيرة و smart controllers و polling\" موجودة في قايمة تحسين الأداء.",
  "المحاضرة بتذكر الـ polling من طرق تقليل الـ interrupts. والـ polling بيبقى تضييع بس لما يعمل busy-wait على جهاز بطيء."
 ],
 [
  "المحاضرة بتقول إن الـ cycle stealing ليه تكلفة صغيرة، بس الـ DMA برضه أكفأ بكتير من نقل byte في المرة.",
  "صح. الـ cycle stealing تكلفته صغيرة، بس الـ DMA أكفأ بكتير: interrupt واحد لكل block والـ CPU فاضي لشغل تاني."
 ],
 [
  "خدمة الـ interrupt ليها تكلفة: state save، والـ handler، و state restore.",
  "نقل الداتا من غير الـ CPU ده الـ DMA؛ في الـ interrupt-driven <bdi dir=\"ltr\">I/O</bdi> العادي الـ handler لسه بيعالج الداتا.",
  "صح. الـ busy-wait بتاع الـ polling مش كفء لما الجهاز يبقى بطيء؛ والـ interrupt بيبلّغ الـ CPU بس لما الجهاز يجهز.",
  "الـ polling ينفع مع أي جهاز؛ بس بيبقى تضييع مع الأجهزة البطيئة."
 ]
]);

// Essay drill (papers/os.js, last exam): Arabic, item by item.
AR.os.exams.push({
 "sections": [
  {
   "items": [
    {
     "why": "سؤال المراجعة 1 في Topic 7 (سلايد 3). 7 attributes، واكتب معنى قصير لكل واحد.",
     "ans": "<b>Name</b>: المعلومة الوحيدة اللي متخزنة بشكل يقراه البني آدم.<br><b>Identifier</b>: tag (رقم) unique بيميّز الـ file جوه الـ file system.<br><b>Type</b>: محتاجينه في الأنظمة اللي بتدعم أنواع مختلفة.<br><b>Location</b>: pointer لمكان الـ file على الجهاز.<br><b>Size</b>: حجم الـ file الحالي.<br><b>Protection</b>: بيحدد مين يقرا ومين يكتب ومين ينفّذ.<br><b>Time, date and user identification</b>: داتا للـ protection والـ security ومتابعة الاستخدام.<br>والمعلومات دي متخزنة في الـ <b>directory structure</b> اللي على الـ disk."
    },
    {
     "why": "سؤال المراجعة 2 في Topic 7 (سلايد 5 و6). الـ open والـ close هما اللي لازم تشرحهم.",
     "ans": "الـ file عبارة عن abstract data type وليه الـ operations دي:<br>• <b>Create</b><br>• <b>Write</b>: عند مكان الـ <b>write pointer</b><br>• <b>Read</b>: عند مكان الـ <b>read pointer</b><br>• <b>Reposition within the file</b>: الـ <b>seek</b><br>• <b>Delete</b><br>• <b>Truncate</b><br>• <b>Open(Fi)</b>: يدوّر في الـ directory structure اللي على الـ disk على الـ entry بتاعة Fi وينقل محتواها للـ memory<br>• <b>Close(Fi)</b>: ينقل محتوى الـ entry بتاعة Fi من الـ memory ويرجّعه للـ directory structure على الـ disk<br>وعشان يدير الـ open files، الـ OS بيحتفظ بالـ <b>open-file table</b>، والـ <b>file pointer</b> لكل process، والـ <b>file-open count</b>، والـ <b>access rights</b>."
    },
    {
     "why": "سؤال المراجعة 3 في Topic 7. <b>مفيش سلايد شارحه</b>: الإجابة دي من الكتاب (Silberschatz)، ومتراجعة على ملخص الطلبة \"OS (to final)\". لو جه، اكتب الفكرة والـ shared/exclusive وإن الباقي بيستنى.",
     "ans": "الـ Open-file locking بيخلّي الـ process تعمل <b>lock على file مفتوح (أو جزء منه)</b> عشان processes تانية ماتدخلش عليه في نفس الوقت، وده بيمنع إن الداتا تبوظ لو برنامجين كتبوا في نفس المكان.<br>• <b>Shared lock</b>: كذا process ممكن ياخدوه مع بعض (زي الـ reader lock).<br>• <b>Exclusive lock</b>: process واحدة بس تمسكه (زي الـ writer lock).<br>• طول ما الـ lock ممسوك، الـ processes التانية <b>تستنى لحد ما يتفك</b>.<br>• <b>Mandatory</b>: الـ OS بيفرض الـ lock على كل access (الـ Windows).<br>• <b>Advisory</b>: الـ processes هي اللي تتشيك بنفسها والـ OS مش بيمنعها (الـ UNIX)."
    },
    {
     "why": "سؤال المراجعة 4 في Topic 7 (سلايد 9 لـ 11). ارسم جدول الـ cp، دي درجات سهلة.",
     "ans": "الـ <b>Sequential access</b> (موديل الـ tape: البداية، المكان الحالي، النهاية؛ الـ read أو الـ write بيمشي لقدام والـ rewind بيرجع):<br>• read next و write next و reset<br>• مفيش read بعد آخر write (rewrite)<br>الـ <b>Direct access</b>: الـ file عبارة عن logical records طولها ثابت:<br>• read n و write n و position to n و read next و write next و rewrite n<br>• الـ n هو الـ <b>relative block number</b> (بيخلّي الـ OS يقرر يحط الـ file فين)<br>ومحاكاة الـ sequential على direct-access file بالـ cp (الـ current position) زي الجدول."
    },
    {
     "why": "سؤال المراجعة 5 في Topic 7 (سلايد 14 لـ 16). الجدول بالـ naming والـ grouping والـ search هو اللي بيجيب الدرجة.",
     "ans": "<table><tr><th></th><th>Single-level</th><th>Two-level</th></tr><tr><td>الشكل</td><td>directory واحد لـ <b>كل الـ users</b></td><td><b>directory منفصل لكل user</b> (الـ UFD تحت الـ MFD)</td></tr><tr><td>الأسامي</td><td><b>Naming problem</b>: كل الـ files لازم أساميها unique</td><td>users مختلفين ينفع يبقى عندهم <b>نفس الاسم</b>؛ والـ file بيتسمّى بـ <b>path name</b></td></tr><tr><td>الـ Grouping</td><td><b>Grouping problem</b>: مفيش تجميع منطقي</td><td><b>مفيش grouping</b> برضه</td></tr><tr><td>الـ Search</td><td>بيبطأ لما الـ directory يكبر</td><td><b>Search efficient</b></td></tr></table>والخطوة اللي بعدها: الـ <b>tree-structured</b> بيضيف الـ grouping والـ current directory والـ paths."
    },
    {
     "why": "جه في 5 امتحانات final: 2021/22 و2022/23 و2023/24 (الـ indexed بالتفصيل) و2024/25 (الـ linked والـ indexed) و2026/27 (مميزات وعيوب الـ contiguous والـ linked)، وكمان أسئلة المراجعة 6 و7. ارسم رسمة صغيرة لكل method لو الوقت يسمح.",
     "ans": "الـ allocation method هي إزاي الـ disk blocks بتتوزع على الـ files.<br><b>1. Contiguous</b>: كل file واخد blocks ورا بعض.<br>• أحسن performance في أغلب الحالات.<br>• بسيط: محتاجين بس <b>الـ start والـ length</b> (زي mail: يبدأ 19 وطوله 6).<br>• المشاكل: نلاقي مكان، لازم نعرف الحجم مقدمًا، <b>external fragmentation</b>، ومحتاجين compaction (off-line أو on-line).<br><b>2. Linked</b>: كل file عبارة عن linked list من blocks متفرقة.<br>• كل block فيه pointer للي بعده، والـ file بيخلص عند null pointer، ولما نحتاج block جديد بننادي الـ free-space management.<br>• المميزات: مفيش external fragmentation ولا compaction، ومش لازم نعلن الحجم.<br>• العيوب: الـ reliability (pointer يضيع أو يبوظ)، والوصول لـ block محتاج I/Os وseeks كتير، والـ pointers واخدة مساحة.<br>• الـ <b>FAT</b>: نفس الفكرة بس الـ links في table في أول الـ volume (test: 217 → 618 → 339).<br><b>3. Indexed</b>: كل file ليه <b>index block</b> فيه pointers لكل الـ data blocks (jeep → index block 19).<br>• <b>random access</b>، ومن غير external fragmentation، بس فيه <b>overhead الـ index block</b>.<br>• 256 KB و block = 512 byte → index block واحد. ولو الطول مش محدود → <b>linked scheme</b> نربط blocks الـ index ببعض."
    },
    {
     "why": "Final 2025/2026 سؤال 2-b. Topic 7 سلايد 28 لـ 33. جدول فيه الفكرة والـ directory entry والـ access والـ fragmentation والـ overhead.",
     "ans": "<table><tr><th></th><th dir=\"ltr\">Linked allocation</th><th dir=\"ltr\">Indexed allocation</th></tr><tr><td>الفكرة</td><td>كل file عبارة عن linked list من disk blocks؛ كل block فيه pointer للي بعده؛ والـ file بيخلص عند null pointer</td><td>كل file ليه index block خاص بيه فيه pointers لكل الـ data blocks بتاعته</td></tr><tr><td>الـ Directory فيه</td><td>الـ start (والـ end) block</td><td>عنوان الـ index block</td></tr><tr><td>الـ Access</td><td>Sequential بس؛ الوصول لـ block محتاج I/Os وseeks كتير</td><td>Random (direct) access عن طريق الـ index</td></tr><tr><td>الـ Fragmentation</td><td>مفيش external fragmentation، مفيش compaction</td><td>مفيش external fragmentation</td></tr><tr><td>الحجم وقت الإنشاء</td><td>مش مطلوب</td><td>مش مطلوب</td></tr><tr><td>الـ Overhead / المشاكل</td><td>مساحة للـ pointers في كل block؛ الـ reliability (pointer يضيع أو يبوظ)</td><td>الـ overhead بتاع الـ index block؛ الـ files الكبيرة محتاجة linked index blocks</td></tr><tr><td dir=\"ltr\">Variant</td><td>الـ FAT بيحط الـ links في table</td><td>Linked scheme من الـ index blocks للحجم اللي مش محدود</td></tr></table>"
    },
    {
     "why": "Topic 7 سلايد 30. خلي بالك: الـ \"−1\" المكتوبة تحت الـ FAT في السلايد جزء من اسم الصف \"no. of disk blocks − 1\"، والـ entry بتاعة 339 فاضية في السلايد.",
     "ans": "الـ FAT نوع من الـ <b>linked allocation</b>: بدل ما الـ pointer يبقى جوه كل data block، الـ links بتتحط في <b>table في أول الـ volume</b>، فيه <b>entry لكل disk block</b> (من 0 لـ عدد الـ blocks − 1).<br>مثال السلايد: الـ directory entry اسمه <b>test</b> وفيه <b>start block 217</b>، والسلسلة 217 → 618 → 339، والـ 339 آخر block (الـ entry بتاعته علامة نهاية الـ file؛ فاضية في السلايد وبنكتبها −1).<br>عشان توصل لأي block بتمشي في الـ FAT بدل ما تقرا كل الـ data blocks اللي قبله."
    },
    {
     "why": "Topic 7 سلايد 20 لـ 23.",
     "ans": "الـ <b>Sharing</b> في الأنظمة اللي عليها كذا user مطلوب، وبيتعمل عن طريق <b>protection scheme</b>، وفي الأنظمة الـ distributed الـ files بتتشارك على الشبكة (<b>NFS</b>). الـ <b>User IDs</b> بتميّز الـ users، والـ <b>group IDs</b> بتدّي صلاحيات لمجموعة، وكل file ليه <b>owner</b> و<b>group</b>.<br>الـ <b>Protection</b>: صاحب الـ file يتحكم <b>مين يعمل إيه</b>. أنواع الـ access: <b>read و write و execute و append و delete و list</b>.<br>في الـ <b>UNIX</b>: الـ RWX لـ 3 classes: owner = 7 (111)، group = 6 (110)، public = 1 (001) → <code>chmod 761 game</code>. والـ Windows بيستخدم <b>access-control lists</b> فيها Allow / Deny لكل user أو group."
    },
    {
     "why": "Topic 7 سلايد 12 لـ 14 و25.",
     "ans": "الـ <b>directory</b> مجموعة nodes فيها معلومات عن كل الـ files، و<b>الـ directory structure والـ files الاتنين على الـ disk</b>.<br><b>الـ Operations</b>: search و create و delete و list و rename و traverse للـ file system.<br><b>أهداف التنظيم</b>: الـ <b>Efficiency</b> (نلاقي الـ file بسرعة)، والـ <b>Naming</b> (اتنين users ينفع يستخدموا نفس الاسم، ونفس الـ file ممكن يبقى ليه كذا اسم)، والـ <b>Grouping</b> (تجميع منطقي زي كل برامج الـ Java أو كل الـ games).<br><b>التنفيذ</b>: الـ <b>Linear list</b> (سهل في البرمجة بس بطيء عشان الـ linear search، وممكن نرتبها بـ linked list أو B+ tree)، أو الـ <b>Hash table</b> (بيقلل وقت الـ search، بس فيه <b>collisions</b>، وكويس بس لو الـ entries حجمها ثابت أو نستخدم chained overflow)."
    }
   ]
  },
  {
   "items": [
    {
     "why": "جه في Final 2021/22 وFinal 2024/25؛ وسؤال المراجعة 1 في Topic 8 (سلايد 11).",
     "ans": "• بيستخدم مع الـ <bdi dir=\"ltr\">I/O&nbsp;devices</bdi> السريعة اللي بتنقل بسرعة قريبة من سرعة الـ memory.<br>• بيتجنب الـ <bdi dir=\"ltr\">programmed&nbsp;I/O</bdi> (byte واحد في المرة) في نقل الداتا الكبيرة: الـ controller بينقل <b>blocks</b> مباشرة بين الجهاز والـ main memory <b>من غير تدخل الـ CPU</b> (bypasses the CPU).<br>• <b>فيه interrupt واحد بس لكل block</b> بدل واحد لكل byte، فـ interrupts وcontext switches أقل.<br>• الـ CPU بيبقى فاضي يعمل شغل تاني وقت النقل. الـ cycle stealing ليه تمن بسيط، بس برضه أكفأ بكتير."
    },
    {
     "why": "جه في Final 2023/24 وFinal 2025/26؛ وسؤال المراجعة 3 في Topic 8 (سلايد 12). احفظ الـ 6 steps بالنص، بالـ X والـ C.",
     "ans": "(1) الـ Device driver بيتقاله ينقل داتا الـ disk لـ buffer عند address X.<br>(2) الـ Device driver بيقول للـ disk controller ينقل C bytes من الـ disk للـ buffer عند address X.<br>(3) الـ Disk controller بيبدأ الـ DMA transfer.<br>(4) الـ Disk controller بيبعت كل byte للـ DMA controller.<br>(5) الـ DMA controller بينقل الـ bytes للـ buffer X، وبيزوّد الـ memory address ويقلل C لحد ما <bdi dir=\"ltr\">C&nbsp;=&nbsp;0</bdi>.<br>(6) لما <bdi dir=\"ltr\">C&nbsp;=&nbsp;0</bdi>، الـ DMA بيعمل interrupt للـ CPU عشان يقول إن النقل خلص."
    },
    {
     "why": "سؤال المراجعة 2 في Topic 8 (سلايد 9). ملخص الطلبة سايب الإجابة دي فاضية، فاتمرّن ترسمها هنا.",
     "ans": "ارسمها عمودين: الـ <b>CPU</b> على الشمال والـ <b><bdi dir=\"ltr\">I/O&nbsp;controller</bdi></b> على اليمين، وبـ 7 أسهم مترقمين: (1) الـ device driver يبدأ الـ I/O → (2) الـ controller يبدأ الـ I/O → (3) الـ input جاهز أو الـ output خلص أو error: الـ controller يطلّع interrupt signal → (4) الـ CPU (اللي بيتشيك على الـ interrupts بين الـ instructions) يستلمه وينقل التحكم للـ handler → (5) الـ handler يعالج الداتا ويرجع من الـ interrupt → (6) الـ CPU يكمّل الـ task اللي اتقاطعت → (7) نرجع لـ 1."
    },
    {
     "why": "جه في Final 2022/23؛ وسؤال المراجعة 4 في Topic 8 (سلايد 16).",
     "ans": "لما interrupt يحصل، الـ process الشغالة بتتقاطع و<b>الـ state بتاعتها بتتحفظ في الـ PCB بتاعها</b>. وبعدين الـ <b>interrupt service routine</b> بتشتغل عشان تتعامل مع الـ interrupt. لما تخلص، <b>الـ state بتاعة الـ process بترجع</b> والـ process بتكمّل. فالـ overheads هي تكلفة <b>حفظ واسترجاع الـ process state</b> (context switches) وكمان تنفيذ الـ handler (ونسخ الداتا)."
    },
    {
     "why": "جه في Final 2026/27؛ وسؤال المراجعة 5 في Topic 8 (سلايد 17)، وكمان في لستة الدكتور \"Performance\". 6 نقط بترتيب السلايد.",
     "ans": "الـ I/O عامل كبير في الـ performance: بيشغّل الـ CPU في كود الـ drivers، وبيعمل <b>context switches بسبب الـ interrupts</b>، وبيعمل <b>data copying</b>. وعشان نحسّن:<br>• <b>نقلل الـ context switches</b><br>• <b>نقلل الـ data copying</b><br>• <b>نقلل الـ interrupts</b> بـ transfers كبيرة وsmart controllers وpolling<br>• <b>نستخدم DMA</b><br>• <b>نستخدم hardware أذكى</b><br>• <b>نوازن</b> بين الـ CPU والـ memory والـ bus والـ I/O عشان أعلى throughput"
    },
    {
     "why": "Topic 8 سلايد 7 و8.",
     "ans": "الـ <b>Polling</b> لكل byte:<br>1. الـ host يقرا الـ <b>busy bit</b> لحد ما يبقى 0.<br>2. يظبط الـ read أو الـ write bit، ولو write ينسخ الداتا في الـ data-out.<br>3. يظبط الـ <b>command-ready</b>.<br>4. الـ controller يظبط الـ busy وينفّذ.<br>5. الـ controller يمسح الـ busy والـ error والـ command-ready لما يخلص.<br>الخطوة 1 <b>busy-wait</b>: معقولة لو الجهاز سريع، بس <b>مش efficient لو الجهاز بطيء</b>.<br>الـ <b>Interrupts</b>: أحسن إن الـ controller <b>يبلّغ الـ CPU</b> لما الجهاز يجهز؛ الـ CPU بيبص على الـ interrupt-request line بعد كل instruction، ولو اتشغل يعمل save للـ state ويروح للـ handler."
    },
    {
     "why": "Topic 8 سلايد 11. ماتخلطش اللستة دي (الـ command block) بالـ 6 steps بتوع الـ transfer (سلايد 12).",
     "ans": "الـ DMA بيستخدم عشان <b>نتجنب الـ programmed I/O</b> (byte ورا byte) لما الداتا كبيرة. محتاج <b>DMA controller</b> و<b>بيعدّي من غير الـ CPU</b> وينقل الداتا مباشرة بين الجهاز والـ memory.<br>الـ OS بيكتب <b>DMA command block</b> في الـ memory: (1) الـ source والـ destination، (2) read أو write، (3) عدد الـ bytes، (4) يكتب مكان الـ command block للـ DMA controller، (5) <b>bus mastering</b>: الـ DMA controller ياخد الـ bus من الـ CPU (<b>cycle stealing</b> بس لسه أكفأ بكتير)، (6) لما يخلص يعمل <b>interrupt</b>."
    },
    {
     "why": "Topic 8 سلايد 2 لـ 5.",
     "ans": "الأجهزة بتتعامل مع الكمبيوتر بـ signals: الـ <b>port</b> نقطة توصيل الجهاز، والـ <b>bus</b> وصول مشترك (PCI وPCIe، والـ <b>expansion bus</b> للأجهزة البطيئة)، والـ <b>controller (host adapter)</b> الإلكترونيات اللي بتشغّل الـ port أو الـ bus أو الجهاز.<br>الـ <b>Device registers</b>: الـ <b>data-in</b> والـ <b>data-out</b> والـ <b>status</b> والـ <b>control</b> (1 لـ 4 bytes أو FIFO buffer).<br>الأجهزة ليها <b>addresses</b> بتتستخدم بـ <b>direct I/O instructions</b> أو بـ <b>memory-mapped I/O</b> (الـ registers متحطوطة في الـ address space بتاع الـ processor، زي الـ graphics)."
    },
    {
     "why": "Topic 8 سلايد 13 و15.",
     "ans": "الـ <b>Block devices</b> زي الـ disks: الأوامر read وwrite وseek، والـ access يا raw يا direct يا عن طريق الـ file system، وممكن memory-mapped، وبتستخدم DMA. الـ <b>Character devices</b> زي الـ keyboard والـ mouse والـ serial ports: الأوامر get() وput()، وفوقيها libraries بتسمح بالـ line editing.<br><b>الخصائص</b>: character-stream أو block، sequential أو random-access، synchronous أو asynchronous، sharable أو dedicated، السرعة، read-write أو read-only أو write-only."
    },
    {
     "why": "Topic 8 سلايد 14.",
     "ans": "الـ system calls بتاعة الـ I/O بتجمع سلوك الأجهزة في classes عامة، و<b>طبقة الـ device drivers بتخبي الفروق بين الـ controllers عن الـ kernel</b>. الترتيب: kernel → kernel I/O subsystem → device drivers (SCSI وkeyboard وmouse وPCI وfloppy وATAPI) [ده الـ software] → device controllers → الأجهزة [ده الـ hardware]."
    }
   ]
  },
  {
   "items": [
    {
     "why": "Topic 2، الـ process termination. موجود في لستة الدكتور.",
     "ans": "<table><tr><th></th><th>Zombie</th><th>Orphan</th></tr><tr><td>اللي حصل</td><td>الـ <b>child خلص</b>، بس <b>مفيش parent مستنيه</b>: الـ parent لسه ماعملش <code>wait()</code></td><td>الـ <b>parent خلص من غير ما يعمل</b> <code>wait()</code>، فالـ child فضل من غير parent</td></tr><tr><td>لسه شغال؟</td><td>لأ: خلص، والـ status بتاعه بس محفوظ لحد ما الـ parent ياخده</td><td>أيوه، ممكن يكون لسه شغال</td></tr></table>وبعض الـ OSs مش بتسمح للـ child يفضل بعد الـ parent (<b>cascading termination</b>)."
    },
    {
     "why": "جه في Final 2021/22 وFinal 2024/25 وFinal 2026/27. وده \"Process cycle\" اللي في لستة الدكتور؛ ولو قصده الـ CPU–I/O burst cycle يبقى Topic 3 سلايد 2.",
     "ans": "<pre>        admitted            interrupt            exit\n  new ─────────► ready ◄──────────── running ─────────► terminated\n                   ▲   ───────────────►  │\n                   │   scheduler dispatch│\n   I/O or event    │                     │ I/O or event wait\n   completion      └────── waiting ◄─────┘</pre>• الـ <b>new</b>: الـ process بتتعمل.<br>• الـ <b>ready</b>: مستنية تاخد processor.<br>• الـ <b>running</b>: الـ instructions بتتنفذ.<br>• الـ <b>waiting</b>: مستنية event (إن الـ <bdi dir=\"ltr\">I/O</bdi> يخلص، أو signal).<br>• الـ <b>terminated</b>: خلصت تنفيذ."
    },
    {
     "why": "جه في Final 2022/23 (والشروط لوحدها في 2021/22 و2024/25 و2026/27). موجود في لستة الدكتور.",
     "ans": "<b>الشروط</b>: الـ mutual exclusion والـ hold and wait والـ no preemption والـ circular wait (الأربعة مع بعض في نفس الوقت).<br><b>الـ Prevention</b> (امنع شرط واحد):<br>• الـ Mutual exclusion: مش مطلوب للـ resources اللي ينفع تتشارك (read-only files)، بس لازم يتحقق للـ resources اللي ماينفعش تتشارك.<br>• الـ Hold and wait: اطلب كل الـ resources قبل التنفيذ، أو اطلب بس وإنت مش ماسك حاجة (utilization واطي، starvation).<br>• الـ No preemption: الـ process اللي مش قادرة تاخد resource طلبته بتسيب كل الـ resources اللي ماسكاها.<br>• الـ Circular wait: ترتيب كامل (total ordering) للـ resource types؛ والطلب بترتيب تصاعدي."
    },
    {
     "why": "جه في Final 2022/23 و2025/26 (التعريف) وFinal 2023/24 و2026/27 (الأهداف). موجود في لستة الدكتور.",
     "ans": "الـ operating system هو برنامج بيقف <b>وسيط بين الـ user بتاع الكمبيوتر والـ hardware</b>. مفيش تعريف واحد متفق عليه، بس:<br>• <b>الـ OS هو resource allocator</b>: بيدير كل الـ resources وبيحكم بين الطلبات المتعارضة عشان الاستخدام يبقى efficient وعادل.<br>• <b>الـ OS هو control program</b>: بيتحكم في تنفيذ البرامج عشان يمنع الأخطاء والاستخدام الغلط للكمبيوتر.<br>• \"كل حاجة الـ vendor بيبعتهالك لما تطلب operating system\" تقريب كويس (بس بيختلف جدًا).<br>• \"البرنامج الوحيد اللي شغال طول الوقت على الكمبيوتر\" هو الـ <b>kernel</b>. وأي حاجة تانية يا system program (جاي مع الـ OS) يا application program.<br><br><b>الأهداف</b>: (1) <b>تشغيل برامج الـ user</b> وتسهيل حل مشاكل الـ user.<br>(2) إن الـ computer system يبقى <b>مريح (convenient)</b> في الاستخدام.<br>(3) استخدام الـ hardware بطريقة <b>efficient</b>."
    },
    {
     "why": "Topic 4 سلايد 17 لـ 20، والمسألة دي جت في 2023/24 و2025/26. \"Allocation method\" في لستة الدكتور غالبًا قصدها الـ <b>file allocation</b> (الجزء A سؤال 6 و7)، وده بتاع الـ memory احتياطي.",
     "ans": "الـ <b>Dynamic storage-allocation problem</b>: إزاي نلبّي طلب حجمه n من لستة holes فاضية؟<br>• <b>First-fit</b>: أول hole يكفي.<br>• <b>Best-fit</b>: أصغر hole يكفي (لازم ندوّر في اللستة كلها إلا لو مترتبة بالحجم)، وبيسيب أصغر باقي.<br>• <b>Worst-fit</b>: أكبر hole (ندوّر في اللستة كلها)، وبيسيب أكبر باقي.<br>الـ first-fit والـ best-fit أحسن من الـ worst-fit في السرعة والاستغلال. وفي مثال السلايد الـ <b>best-fit</b> بس هو اللي حط الـ 4 processes."
    },
    {
     "why": "جه في Midterm 2021/22. ده \"Scheduling criteria\" وغالبًا \"Optimisation\" اللي في لستة الدكتور (إيه نكبّره وإيه نصغّره). والـ SJF هو الـ optimal لأقل average waiting time.",
     "ans": "الـ CPU utilization (max)، الـ throughput (max: الـ processes اللي بتخلص في وحدة الزمن)، الـ turnaround time (min: وقت تنفيذ الـ process)، الـ waiting time (min: الوقت في الـ ready queue)، الـ response time (min: الوقت من الـ request لأول response).<br><b>الـ Optimization criteria</b>: <b>أعلى</b> CPU utilization و<b>أعلى</b> throughput، و<b>أقل</b> turnaround و<b>أقل</b> waiting و<b>أقل</b> response time."
    },
    {
     "why": "Topic 3 سلايد 3 لـ 6. \"CPU Scheduler\" في لستة الدكتور.",
     "ans": "الـ <b>CPU scheduler</b> (الـ short-term) بيختار process من الـ <b>ready queue</b> ويدّيها CPU core.<br>القرار بيتاخد لما الـ process: (1) تروح من <b>running لـ waiting</b>، (2) من <b>running لـ ready</b>، (3) من <b>waiting لـ ready</b>، (4) <b>تخلص</b>. في 1 و4 مفيش اختيار (<b>non-preemptive</b>)، وفي 2 و3 فيه اختيار (<b>preemptive</b>، وممكن يعمل race conditions).<br>الـ <b>dispatcher</b> بيسلّم الـ CPU للـ process اللي اتختارت: context switch، والتحويل لـ user mode، والقفز للمكان الصح في البرنامج. والـ <b>dispatch latency</b> = وقت إيقاف process وتشغيل التانية."
    },
    {
     "why": "جه في 2022/23 و2023/24 و2025/26 وMidterm 2021/22. موجود في لستة الدكتور.",
     "ans": "الـ Short-term (CPU scheduler): بيختار الـ ready process الجاية للـ CPU؛ بيشتغل كل كام ms، فلازم يبقى سريع.<br>الـ Medium-term: بيعمل swap للـ processes من الـ memory للـ disk ويرجّعها تاني، عشان يقلل الـ degree of multiprogramming.<br>الـ Long-term (job scheduler): بيختار أنهي processes تدخل الـ ready queue؛ بيشتغل قليل (ثواني، دقايق)؛ وبيتحكم في الـ degree of multiprogramming."
    }
   ]
  }
 ]
});

// Final 2026/2027: Arabic for its copies in the lecture quizzes, in the same order as papers/os.js.
AR.os.lectures[1].quiz.push(...[
 [
  "الـ EPROM دي non-volatile، بتحتفظ بالداتا من غير كهربا (Topic 1).",
  "الـ SRAM دي volatile بس هي الأسرع، وبتستخدم في الـ cache. دي إجابة السؤال لو قال more speed (Topic 1).",
  "صح. اتنين بس من الأربعة volatile: الـ SRAM والـ DRAM. والـ DRAM هي الأبطأ لأن الـ cells بتاعتها محتاجة refresh. الامتحانات اللي قبل كده كانت بتسأل عن <b>more</b> speed وإجابتها SRAM، فاقرا الكلمة كويس قبل ما تختار.",
  "الـ EEPROM دي non-volatile، فغلط في نص السؤال التاني (Topic 1)."
 ],
 [
  "لو الـ latency كبيرة السيستم هيفوّت الـ deadlines.",
  "صح. الـ interrupt latency هو الوقت من ساعة ما الـ interrupt يوصل لحد ما الـ service routine بتاعته تبدأ. والـ real-time system لازم يلحق الـ deadlines، فالوقت ده لازم يبقى أقل ما يمكن.",
  "لازم تبقى صغيرة مهما كان الـ scheduling algorithm.",
  "الصفر مستحيل: الـ CPU لازم يخلّص الـ instruction الحالية ويحفظ الـ state الأول."
 ],
 [
  "الـ dispatcher بيدّي الـ CPU للـ process اللي الـ short-term scheduler اختارها (Topic 3).",
  "صح. الـ Topic 1، الـ computer startup: الـ bootstrap program بيتحمّل مع فتح الجهاز أو الـ reboot من الـ ROM أو الـ EPROM، وبيجهّز كل حاجة في السيستم، وبعدين يحمّل الـ kernel ويشغّله.",
  "الـ compiler بيترجم الكود، مش بيشغّل السيستم (Topic 1).",
  "الـ applications بتشتغل بعد ما الـ kernel يتحمّل (Topic 1)."
 ],
 [
  "صح. الـ Topics 1 و8: الـ device controller بيبلّغ الـ CPU إنه خلّص أو محتاج خدمة عن طريق interrupt.",
  "في الـ polling الـ CPU هو اللي بيفضل يسأل الـ device، يعني العكس (Topic 8).",
  "الـ system call طلب من برنامج، مش من device (Topic 1).",
  "«None» غلط لأن الـ interrupts مناسبة بالظبط (Topic 1)."
 ],
 [
  "صح. الموبايلات شغالة ببطارية، فالـ processors بتاعتها أصغر وأبطأ وبتستهلك أقل. والـ Topic 1 بيقول إن الـ handheld computers مواردها قليلة ومعمولة عشان سهولة الاستخدام وعمر البطارية.",
  "الجملة صح: البطارية والحرارة بيحددوا سرعة الـ processor في الموبايل."
 ],
 [
  "رسمة الـ dual-core في Topic 1 فيها cache جوّه كل core، وده بيخلي True مغرية، بس دي رسمة تصميم شائع مش قاعدة.",
  "صح. الكلمة المهمة هي <b>requires</b>. في الغالب كل core ليه cache بتاعته، بس ممكن الـ cores يشتركوا في cache واحدة، فده اختيار في التصميم مش شرط."
 ],
 [
  "الطلب بييجي من الـ user mode بس التنفيذ في الـ kernel mode، فكلمة either غلط (Topic 1).",
  "صح. الـ Topic 1، الـ dual mode: البرنامج في الـ user mode <i>بيطلب</i> الـ system call، فيحصل trap والـ mode bit يبقى 0. والـ system call نفسها بتتنفذ في الـ <b>kernel mode</b> بس."
 ]
]);
AR.os.lectures[2].quiz.push(...[
 [
  "الـ text section فيه كود البرنامج (Topic 2).",
  "الـ data section فيه الـ global والـ static variables (Topic 2).",
  "الـ program counter فيه عنوان الـ instruction الجاية، مش داتا (Topic 2).",
  "صح. الـ Topic 2، الـ process في الـ memory: الـ stack فيه الداتا المؤقتة (function parameters و return addresses و local variables) وبيكبر لتحت."
 ],
 [
  "الكلمتين متبدلين: الـ program هو الـ passive والـ process هي الـ active (Topic 2).",
  "صح. الجملة معكوسة. الـ program هو الـ <b>passive</b> entity (ملف على الـ disk)، والـ process هي الـ <b>active</b> (برنامج بيتنفذ) (Topic 2)."
 ],
 [
  "صح. الـ Topic 2: الـ process هي program in execution. البرنامج على الـ disk passive، وبيبقى process active لما الـ executable file يتحمّل في الـ memory.",
  "الجملة صح: \"a program in execution\" هو تعريف الـ process في المحاضرة (Topic 2)."
 ],
 [
  "دي حركة سهم \"I/O or event completion\" في رسمة الـ process states، والـ process هناك لسه ماخدتش الـ CPU (Topic 2).",
  "صح. الـ context switch هو إن الـ CPU يتنقل <b>من process لـ process تانية</b>: يحفظ الـ state بتاعة القديمة في الـ PCB ويحمّل بتاعة الجديدة (Topic 2). أما blocked (waiting) لـ ready فده مجرد تغيير state لما الـ I/O أو الـ event يخلص."
 ]
]);
AR.os.lectures[3].quiz.push(...[
 [
  "صح. الـ Topic 3، الـ scheduling criteria: الـ throughput هو عدد الـ processes اللي بتخلص في وحدة الزمن، وعايزينه أكبر ما يمكن.",
  "الـ output مش من الـ scheduling criteria (Topic 3).",
  "الـ efficiency كلمة عامة، والـ criterion اللي بيتقاس اسمه throughput (Topic 3).",
  "الـ capacity معناها السيستم يشيل قد إيه، مش كام process بتخلص في وحدة الزمن."
 ]
]);
