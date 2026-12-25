// Egyptian Arabic for Software Quality Assurance, aligned item by item with qa.js and extra/qa.js.
window.AR = window.AR || {};
AR.qa = {
 "lectures": {
  "1": {
   "notes": [
    {
     "h": "يعني إيه software testing؟",
     "pts": [
      "الـ software testing هو process <b>incremental و iterative</b> بنكتشف بيها الـ defects ونتأكد إن الـ software system ماشي على الـ requirements المحددة. هو <b>جزء أساسي من الـ SDLC</b> وبيطلع الـ defects والـ flaws والـ errors اللي في الـ application.",
      "بيضمن <b>الـ quality والـ reliability ورضا الـ user</b>. لما نلاقي الـ bugs بدري بنوفر وقت وفلوس وبنزود ثقة العميل.",
      "<b>هدف الـ testing عند Miller</b>: «الهدف العام من الـ testing هو إننا <b>نأكد الـ quality</b> بتاعة الـ software systems عن طريق إننا <b>نشغّل الـ software بشكل منظم (systematically)</b> في <b>ظروف متحكم فيها بعناية</b>».",
      "<b>الـ 6 objectives بتوع الـ testing</b>:<br>(1) نتأكد إن الـ solution بيحقق الـ <b>business requirements</b>، وده بيزود ثقة العميل<br>(2) نمسك الـ bugs والـ errors والـ defects<br>(3) نتأكد إن الـ system <b>stable وجاهز</b> للاستخدام<br>(4) نحدد <b>نقط الضعف</b><br>(5) نحدد <b>درجة الـ quality</b><br>(6) نحدد <b>user acceptability</b> (المستخدم هيقبله ولا لأ).",
      "فوايده للـ organization:<br>• بيوفر وقت وفلوس، لأن الـ defects بتتلاقى بدري.<br>• المنتج بيبقى stable والـ downtime أقل.<br>• العميل بيبقى راضي."
     ]
    },
    {
     "h": "تطور الـ software testing (Gelperin & Hetzel)",
     "pts": [
      "قسّموا <b>Deve Gelperin و William C. Hetzel</b> الـ software testing على حسب <b>الـ goals والـ phases بتاعة الـ testing</b>، كده:"
     ]
    },
    {
     "h": "يعني إيه bug؟ (الـ 5 conditions)",
     "pts": [
      "الـ <b>bug</b> هو error في البرنامج ممكن يطلّع نتيجة غلط أو مش مطلوبة، أو يوقفه إنه يشتغل صح. في الـ testing، الـ bug معناه <b>أي حاجة بتأثر على الـ quality</b>.<br>أسماء تانية ليه:<span class=\"ltr\">defect, fault, problem, error, incident, anomaly, failure, variance, inconsistency</span>",
      "الـ conditions دي ممكن نطبقها على الـ calculator عشان نفهمها أحسن. إحنا عارفين إن الـ calculator المفروض يعمل عمليات <b>الجمع والطرح والضرب والقسمة</b>.",
      "<b>(1)</b> الـ software <b>مش بيعمل</b> اللي الـ specification بتقول إنه لازم يعمله. <i>في الـ calculator: زرار الـ + مش شغال.</i>",
      "<b>(2)</b> الـ software بيعمل حاجة الـ specification بتقول إنه <b>مايعملهاش</b> (عكس المطلوب). <i>الـ calculator بيعمل crash أو freeze.</i>",
      "<b>(3)</b> الـ software بيعمل حاجة الـ specification <b>ماذكرتهاش أصلًا</b>. <i>الـ calculator فيه function زيادة اسمها <bdi dir=\"ltr\">\"square\"</bdi> مش موجودة في الـ spec.</i>",
      "<b>(4)</b> الـ software مش بيعمل حاجة <b>المفروض (لازم) يعملها</b> حتى لو الـ spec ماذكرتهاش. <i>البطارية ضعيفة → إجابات غلط.</i>",
      "<b>(5)</b> الـ software <b>صعب يتفهم</b>، أو خطواته معقدة، أو <b>بطيء</b> (من وجهة نظر العميل). <i>الزراير صغيرة قوي، أو الإضاءة مزغللة لدرجة إنك مش عارف تقرا الإجابة.</i>",
      "الـ condition 5 بتجيب <b>وجهة نظر العميل (customer perspective)</b>: بتحصل لما أداء الـ software مايبقاش مقبول بالنسبة للـ user. هنا <b>الـ feedback بتاع الـ tester</b> بيبقى مهم، لأنه بيطلّع العيوب حتى قبل ما المنتج يوصل للعميل."
     ]
    },
    {
     "h": "أنواع الـ bugs وبتحصل ليه"
    },
    {
     "h": "أسباب الـ bugs وتكلفتها",
     "pts": [
      "<b>7 أسباب</b>:<br>(1) الـ <b>Human factor</b>: غلطات في الـ logic أو الـ syntax<br>(2) الـ <b>Communication failure</b> بين الـ teams<br>(3) الـ <b>Development timeframe مش واقعي</b><br>(4) الـ <b>Poor design logic</b> (research مش كفاية، أو فهم غلط للـ feasibility)<br>(5) الـ <b>Poor coding practices</b> (طرق مش كفء و<b>tools فيها مشاكل</b>)<br>(6) الـ <b>Lack of skilled testing</b>: نقص في الـ testing الماهر<br>(7) الـ <b>Change requests</b> في آخر لحظة.",
      "شرح الأسباب:<br>• الـ <b>Communication failure</b>: سوء التواصل بين الـ teams بيأدي لـ errors في الـ design أو الـ development.<br>• الـ <b>Unrealistic development timeframe</b>: الـ deadlines الضيقة بتسبب design ضعيف وتنازلات في الـ testing.<br>• الـ <b>Lack of skilled testing</b>: الـ testers اللي مش ماهرين مش بيقدروا يكتشفوا المشاكل المستخبية.<br>• الـ <b>Change requests</b>: التغييرات في الـ requirements أو الـ tools في آخر لحظة بتدخّل defects جديدة.",
      "<b>تكلفة تصليح الـ bug بتعتمد على إمتى لقيناه</b>:<br>• الـ <b>Requirement stage</b>: تكلفة <b>قليلة</b>؛ سهل نصلح الـ errors بدري.<br>• الـ <b>Coding stage</b>: تكلفة <b>متوسطة</b>؛ الـ developer يقدر يصلحها بسهولة لو اتمسكت بدري.<br>• الـ <b>Integration</b>: تكلفة <b>أعلى</b> (developer + engineers).<br>• الـ <b>Testing</b>: <b>مكلفة جدًا</b> (developers و engineers و managers وتأخير).<br>• الـ <b>Production</b>: <b>مكلفة جدًا جدًا (extremely costly)</b> (السمعة، وغرامات مالية أو قانونية).",
      "مثال حقيقي: <b>فشل الـ Patriot missile (حرب الخليج 1991)</b> كان سببه <b>timing bug</b> وأدى لموت <b>28 عسكري</b>.",
      "ده مثال حقيقي على إن <b>bug واحد بس</b> في الـ software ممكن تكون نتيجته كارثية."
     ]
    },
    {
     "h": "الـ Software development models: الـ Waterfall",
     "pts": [
      "<b>1.3 الـ Software development models</b>: الـ software development life cycle بيتكون من كذا phase، من أول فكرة المشروع لحد ما يخلص. فيه models مختلفة زي <b>Waterfall و V و Spiral و RAD و Prototyping و Agile</b> بنستخدمها على حسب الـ requirements بتاعة المشروع. وطريقة الـ testing كمان بتختلف على حسب طبيعة كل model.",
      "الـ <b>Waterfall</b> من أقدم الموديلات، وهو sequential (المراحل ورا بعض):<span class=\"ltr\">System Engineering → Analysis → Design → Coding → Testing → Maintenance</span>",
      "الـ process في الـ Waterfall بتبدأ من <b>الـ system level</b> وبعدها phases زي الـ analysis والـ design والـ coding والـ testing والـ maintenance، زي ما في Figure 1.1.",
      "الشكل <bdi dir=\"ltr\">Figure 1.1 (Waterfall Model)</bdi>: فيه 6 أشكال سداسية (hexagons) نازلة زي السلم، وكل واحد متوصل باللي بعده بسهم:<span class=\"ltr\"><b>System Engineering → Analysis → Design → Coding → Testing → Maintenance</b></span>ومن الـ Maintenance فيه خط رأسي طالع على اليمين، متوصل بأسهم بوشين (two-headed) بكل الـ phases اللي قبله (Testing و Coding و Design و Analysis و System Engineering)، يعني كل phase متأخرة ممكن ترجع (feedback) للـ phases اللي قبلها.",
      "<b>الـ 6 phases</b>:<br>• الـ <b>System Engineering</b>: بيحدد <b>الـ software requirements والـ hardware requirements الاتنين</b>.<br>• الـ <b>Analysis</b>: الـ feasibility study والـ goals والـ performance والـ interface requirements.<br>• الـ <b>Design</b>: بيحوّل الـ requirements لـ software structure، زي الـ database design، عشان يوجّه الـ coding ويضمن الـ quality.<br>• الـ <b>Coding</b>: الـ developers بيكتبوا الـ program code على أساس الـ design specifications.<br>• الـ <b>Testing</b>: بنختبر الـ software عشان نكتشف الـ bugs ونتأكد إنه ماشي على الـ requirements المذكورة.<br>• الـ <b>Maintenance</b>: بيصلح المشاكل ويعمل update للـ software لما تظهر احتياجات جديدة.",
      "<b>المميزات</b>: بسيط، ومنظم (structured)، والـ documentation واضحة، والـ requirements بتتحدد بدري، وسهل في الإدارة.<br><b>العيب</b>: الـ errors اللي بتحصل في الـ phases الأولى ممكن تنتقل للمراحل اللي بعدها، فتسبب تأخير وتكلفة أعلى، لأن المشاكل لازم <b>تتصلح في أكتر من مكان</b>."
     ],
     "figH": {
      "qa-waterfall": "الـ Waterfall Model في <bdi>Figure 1.1</bdi>، والـ phases واحدة ورا التانية",
      "qa-waterfall-flow": "الـ Waterfall وهو شغال: الشغل بينزل على الـ phases إزاي، والـ error اللي بيحصل بدري بيكلّف قد إيه"
     }
    },
    {
     "h": "الـ Spiral model",
     "pts": [
      "الـ <b>Spiral</b> model بيمشي بشكل iterative (بيكرر نفس الخطوات)، وبيحل مشاكل الـ waterfall.<br>فيه 4 phases بتتكرر في cycles:<span class=\"ltr\"><b>Planning → Risk analysis → Design engineering → Customer evaluation (testing &amp; evaluation)</b></span>وعادةً بيتعمل <b>2 أو 3 prototypes</b> قبل الـ final product.",
      "في الـ Spiral الـ phases بتتكرر في cycles <b>لحد ما كل المشاكل تتحل</b>. وكل prototype بيعدي على <b>الـ cycle كلها</b> عشان نلاقي المشاكل ونصلحها.",
      "<b>الـ 4 phases</b>:<br>• الـ <b>Planning</b>: بيحدد الـ specifications والـ objectives والـ constraints والـ strategies؛ وبنحلل كل البدائل اللي تساعد نعمل مشروع cost-effective، ونحدد كل الـ risks المحتملة في تطوير المشروع.<br>• الـ <b>Risk analysis</b>: بيحدد الـ risks المحتملة ويقيّم الحلول الـ cost-effective.<br>• الـ <b>Design engineering</b>: الـ software الحقيقي بيتعمل بشكل iterative.<br>• الـ <b>Testing & evaluation</b>: العملاء بيختبروا المنتج ويدّوا feedback عشان يتحسن؛ وفي الـ cycle دي كل الـ phases بتركز على الـ feedback اللي جاي من العميل والـ testing team عشان تحل العيوب والـ bugs اللي اتلاقت في كل prototype.",
      "الشكل <bdi dir=\"ltr\">Figure 1.2 (Spiral Model)</bdi>: <br>• <b>الأرباع</b>: فيه محورين بيقسموا الشكل لـ 4 أرباع: الـ <b>Plan</b> (فوق شمال)، والـ <b>Risk Analysis</b> (فوق يمين)، والـ <b>Design</b> (تحت يمين)، والـ <b>Testing</b> (تحت شمال).<br>• <b>المحاور</b>: المحور الرأسي سهمه لفوق ومكتوب عليه <b>Cumulative cost</b>، والمحور الأفقي سهمه للشمال ومكتوب عليه <b>Review</b>، وفيه سهم مقوس فوق اسمه <b>Progress</b> بيوضح إن الـ spiral بيلف مع عقارب الساعة وبيوسع لبره.<br>• <b>شمال المحور الرأسي</b> (من جوه لبره): الـ Requirements plan و Concept of operation و Development plan و Test plan و Release.<br>• <b>يمينه من فوق</b>: الـ Risk analysis على كل لفة، وفيه جزء متظلل بيوسع لحد <b>Prototype 1 و Prototype 2 و Operational Prototype</b>.<br>• <b>يمينه من تحت</b>: الـ Concept of requirements و Requirements و Draft و Detailed design و Code و Integration و Test و Verification & Validation (مرتين) و Implementation؛ والـ spiral بيخلص بسهم عند الـ Release.",
      "<b>المميزات</b>: بيتعامل مع الـ risks بدري، ومرن (flexible)، وفيه customer feedback و prototyping، ومناسب للمشاريع المعقدة.<br><b>العيب</b>: العيب الأساسي للـ model هو الوقت اللي بتاخده الـ iterations عشان تخلص، وده ممكن يزود التكلفة. ورغم إنه بيحسّن حل المشاكل ومشاركة العميل، الـ Spiral Model ممكن ياخد وقت ويبقى مكلف بسبب كتر الـ iterations والـ <b>continuous testing</b>."
     ],
     "figH": {
      "qa-spiral": "الـ Spiral Model في <bdi>Figure 1.2</bdi>، ربع ورا ربع"
     }
    },
    {
     "h": "الـ V-Model",
     "pts": [
      "الـ V-Model بيدمج الـ testing في <b>كل stage</b> من الـ SDLC، والـ testing بيبدأ بدري من الـ requirements phase.<br>• الـ development بينزل على الجنب الشمال، من الـ <b>high level</b> للـ <b>low level</b>.<br>• والـ testing بيطلع على الجنب اليمين، من الـ <b>low level</b> للـ <b>high level</b>.",
      "بيضمن إن فيه quality checks مستمرة طول الـ process. <b>أهم ميزة (salient aspect)</b> في الـ V model إنه بيوضح test levels منفصلة، وإزاي كل level بيغطي stage مختلفة من الـ lifecycle. الـ development activities بتبدأ بتحديد الـ business requirements. الـ model شكله زي حرف \"V\": <b>الجنب الشمال</b> بيمثل الـ development activities (من الـ business requirements لحد الـ detailed design)، و<b>الجنب اليمين</b> بيمثل الـ <b>testing phases</b> المقابلة ليها (من الـ unit testing لحد الـ acceptance testing).",
      "<b>الـ test levels</b>:<br>• الـ <b>Unit</b>: كل module لوحده.<br>• الـ <b>Integration</b>: التفاعل بين الـ modules.<br>• الـ <b>System</b>: الـ system كله ماشي على الـ design والـ performance.<br>• الـ <b>Acceptance</b>: بيعمله العميل عشان يتأكد من الـ business requirements.",
      "في الـ <b>unit design stage</b> بنحدد الـ programs أو الـ modules الفردية بتاعة الـ software كله، وعلى أساسها بنعمل الـ test cases بتاعة الـ unit testing. الـ test cases بتتعمل عشان تشيك على جوانب مختلفة من الـ software: الـ checks دي بتختبر الـ program structure الحقيقي، أو إذا كان الـ software شغال زي الـ specification ولا لأ.",
      "مثال (calculator): نختبر الـ code logic بتاع الحسابات، والـ memory لكل module، وإزاي الـ modules مربوطة ببعض، والـ efficiency العامة.",
      "<b>الميزة</b>: الـ verification والـ validation بدري بيقللوا الـ defects <b>وبيحسّنوا الـ quality</b>.<br><b>العيب</b>: أقل فعالية لما الـ requirements تكون ناقصة أو متوثقة وحش؛ ومش مناسب لكل المشاريع."
     ]
    },
    {
     "h": "الـ V-Model mapping (الشكل)",
     "pts": [
      "الشكل <bdi dir=\"ltr\">Figure 1.3 (V Model)</bdi>: الـ boxes عاملة شكل حرف V.<br>• <b>الدراع الشمال</b> (الأسهم نازلة)، والـ <b>Code</b> في القاع:<span class=\"ltr\">Requirements Specifications → Functional Specifications → System Design → Unit Design → Code</span>• <b>الدراع اليمين</b> (الأسهم طالعة):<span class=\"ltr\">Code → Unit Test → Integration Test → System Test → Acceptance Test</span>• فيه أسهم متقطعة (dashed) رايحة بالعرض من كل box في الشمال للـ box المقابل ليه في اليمين، ومكتوب على كل سهم اسم الـ plan بتاعه:<span class=\"ltr\"><b>Acceptance Test Plan, System Test Plan, Integration Test Plan</b></span>وبين الـ Unit Design والـ Unit Test مكتوب <b>Test Cases</b>."
     ],
     "figH": {
      "qa-vmodel": "الـ V Model في <bdi>Figure 1.3</bdi>، كل development stage والـ test level اللي بيختبرها"
     }
    },
    {
     "h": "الـ RAD model",
     "pts": [
      "الـ <b>RAD</b> (Rapid Application Development): بيتبني من الـ business requirements والـ project-management requirements والـ SRS. بنقارن الـ prototype بالـ requirements؛ لو فيه gap، بنعمل prototype تاني. هو <b>linear sequential</b> بـ <b>cycle قصيرة جدًا</b> و<b>reusable components</b>.",
      "لما الـ requirements تكون مفهومة ومتحددة كويس، الـ RAD process بتخلي الـ development team تعمل الـ final product في <b>وقت أقصر</b>.",
      "<b>الـ phases بتاعة الـ RAD</b>:<span class=\"ltr\">Requirements planning → Design (prototype) → Construction → Testing &amp; handover</span>• الـ <b>Requirements planning</b>: بنجمع الـ requirements بتاعة المشروع ونعمل outline.<br>• الـ <b>Design phase</b>: بنبني prototype فيه كل الـ requirements والتغييرات اللازمة.<br>• الـ <b>Construction phase</b>: بنطور ونحسّن الـ prototypes بالـ RAD tools لحد ما العميل يبقى راضي.<br>• الـ <b>Testing and handover</b>: بنستخدم reusable components عشان نقلل وقت الـ testing قبل ما نسلّم الـ final product.",
      "<b>المميزات</b>: development سريع بالـ prototypes، ومرن (flexible) مع التغييرات، وفيه customer feedback، وبيقلل الـ risk، و<b>بيضمن quality عالية</b>.<br><b>العيوب</b>: لو reusable component ناقص ممكن المشروع كله يفشل؛ ومناسب بس للمشاريع <b>الصغيرة والبسيطة</b>، مش المعقدة."
     ],
     "figH": {
      "qa-rad": "الـ RAD وهو شغال: من الـ requirements للـ prototype لحد التسليم"
     }
    },
    {
     "h": "الـ Agile model والـ XP والـ TDD",
     "pts": [
      "الـ <b>Agile</b> هو أكتر model مستخدم النهارده.<br>• هو <b>incremental</b>، يعني cycles قصيرة و releases صغيرة.<br>• فيه feedback مستمر و<b>تعاون مستمر (continuous collaboration)</b> بين العملاء والـ developers والـ testers.<br>• الـ approaches بتاعته: <b>DSDM و SCRUM و XP</b>، والـ XP هو الأشهر.",
      "على عكس الـ sequential models التقليدية زي الـ Waterfall أو الـ Spiral، الـ Agile معمول عشان يتعامل مع <b>المشاريع المعقدة اللي فيها تغييرات مستمرة</b> بإنه يستجيب بسرعة وبكفاءة. بيعتمد على <b>الـ constant feedback</b> عشان يقسم الشغل لأجزاء صغيرة ينفع تتختبر، وبتتحسن على حسب الـ input بتاع الـ user. كل release بيتبني على اللي قبله وبيتختبر كويس عشان نصلح الـ bugs بدري. والتعاون المستمر بين العملاء والـ developers والـ testers بيضمن إن الـ requirements تتحقق بدقة.<br>الـ DSDM اختصار لـ <b>Dynamic Systems Development Method</b>، والـ XP اختصار لـ <b>Extreme Programming</b>.",
      "الـ <b>XP</b>: الـ programmers بيشتغلوا <b>pairs</b> (واحد بيكتب code والتاني بيعمل <bdi dir=\"ltr\">review/test</bdi>). الـ <b>TDD</b> معناه إننا بنكتب الـ test cases <b>قبل</b> الـ code، في 5 steps:",
      "الـ TDD، وهو practice أساسي في الـ XP، بيكتب الـ test cases قبل الـ coding <b>عشان يضمن الـ quality ويقلل الـ errors</b>.<br>(1) خطوة <b>Create the test code</b>: الـ developer بيكتب automated test scripts قبل ما يكتب الـ program code الحقيقي؛ الـ tests دي بتحدد الـ software المفروض يعمل إيه.<br>(2) خطوة <b>Write or modify the functional code</b>: بعدها الـ developer بيكتب الـ code الحقيقي عشان يعدّي الـ test cases المحددة مسبقًا؛ وبيتعدل لحد ما يحقق كل الـ test requirements.<br>(3) خطوة <b>Create additional tests</b>: الـ tester بيزود tests تانية بـ inputs مختلفة على حسب تعقيد الـ module.<br>(4) خطوة <b>Test the functional code</b>: الـ functional code بيتختبر أكتر من مرة بالـ test cases اللي اتعملت لحد ما كل الـ tests تعدّي بنجاح.<br>(5) خطوة <b>Refactor the code</b>: الـ developer بيحسّن الـ code عشان يبقى أسهل في الـ maintenance والتوسيع والـ update؛ والخطوة دي بتشيل الـ code المتكرر أو اللي مش مستخدم وبتقلل التعقيد.",
      "الشكل <bdi dir=\"ltr\">Figure 1.4 (Agile Model)</bdi>: فيه 5 boxes فوق بعض، متوصلين بأسهم نازلة:<span class=\"ltr\">Create the test code → Write or modify the function code → Create additional tests → Test the functional code → Refactor the code</span>وفيه سهم راجع (loop) من <b>Test the functional code</b> لفوق لحد <b>Write or modify the function code</b>.",
      "الخلاصة: في الـ Agile approach، <b>الـ testers ليهم دور أساسي</b> في إنهم يضمنوا الـ quality والـ efficiency بتاعة الـ software عن طريق الـ continuous testing والـ feedback.",
      "<b>المميزات</b>: مرن (flexible)، وفيه feedback، وتسليم سريع، والـ quality أحسن.<br><b>العيوب</b>: محتاج العميل يكون مشارك بشكل فعّال، وصعب مع الـ teams الكبيرة، والـ scope creep."
     ],
     "figH": {
      "qa-agile": "الـ Agile وهو شغال: cycles قصيرة و releases صغيرة و feedback مستمر",
      "qa-tdd": "الـ Agile Model في <bdi>Figure 1.4</bdi>، الـ 5 steps بتوع الـ test-driven development (TDD)"
     }
    },
    {
     "h": "الخلاصة",
     "pts": [
      "<b>خلاصة الـ models</b>:<br>• الـ waterfall sequential.<br>• الـ <b>V والـ Spiral</b> بيستخدموا الـ testing كجزء أساسي، فبالتالي أكفأ من الـ waterfall.<br>• الـ Agile بيتعتبر <b>أكتر نوع متطور وكفء (most advanced and efficient)</b> من موديلات الـ software development.<br>• والـ Extreme Programming (XP) طريقة اتعملت على أساس الـ agile model، وبتستخدم الـ test driven development (TDD) عشان تطلّع software كفء جدًا.",
      "الخلاصة (1.4): الـ software testing بيوضح إن البرنامج بيعمل الـ functions المطلوبة صح؛ وهدف الـ software testing إننا نضمن إن المنتج <b>error free</b>. اكتشاف الـ bugs هو أهم جزء في الـ software testing process؛ والـ bugs دي ممكن تكون error في البرنامج أو مشاكل بتأثر على الـ quality بتاعة الـ software. الـ bugs ممكن تطلع مكلفة جدًا: بتاخد وقت عشان تتحل، وده بيأثر على الـ timelines والتكلفة بتاعة المشروع، وكمان بتسبب خساير لأن الشركة ممكن تضطر تعوّض العميل بفلوس أو تبدّل المنتج اللي فيه عيب. وممكن كمان تضر سمعة الشركة.",
      "الخلاصة (1.4): على حسب <b>نوع الـ error أو سبب الـ error</b>، الـ bugs بتتقسم لأنواع كتير زي bugs بسبب conceptual error، و math bugs، و logical bugs، و resource bugs، و co-programming bugs، و team working bugs.",
      "الخلاصة (1.4): الـ bugs في الـ software ممكن تحصل لأسباب كتير زي <b>الـ human error، وقلة التواصل (lack of communication)، والـ time lines الضيقة، والـ design logic الغلط، والـ coding practices اللي مش كفء، والـ testers اللي مش skilled</b>."
     ],
     "figH": {
      "qa-models-compare": "مقارنة الـ models: الـ testing بيحصل فين في كل واحد"
     }
    }
   ],
   "cards": [
    "هو process incremental و iterative بنكتشف بيها الـ defects ونتأكد إن الـ system ماشي على الـ requirements المحددة.",
    "إننا نأكد الـ quality بتاعة الـ software systems عن طريق تشغيل الـ software بشكل systematic في ظروف متحكم فيها بعناية.",
    "الـ Demonstration-oriented testing: نتأكد إن الـ software ماشي على الـ specifications بتاعته.",
    "الـ Destruction-oriented testing: الـ tests متصممة عشان تلاقي errors (عصر Myers).",
    "الـ Evaluation-oriented: دخّل الـ verification والـ validation.",
    "الـ Prevention-oriented: نمنع الـ defects بإننا نعمل test design و planning بدري.",
    "الـ divide-by-zero والـ overflow والـ rounding errors.",
    "الـ deadlocks والـ race conditions ومشاكل الـ concurrency.",
    "الـ documentation قديمة (outdated)، وملفات مش متطابقة (mismatched files)، والـ linking غلط (incorrect linking).",
    "الـ Requirement stage. أما الـ Production stage فمكلفة جدًا جدًا.",
    "فيه timing bug أدى لموت 28 عسكري.",
    "الـ planning والـ risk analysis والـ design engineering والـ customer evaluation، وبيتكرروا في cycles.",
    "في الـ requirements specifications stage.",
    "لو reusable component ناقص ممكن يسبب فشل؛ ومناسب بس للمشاريع الصغيرة والبسيطة.",
    "نعمل الـ test code، نكتب الـ functional code، نعمل tests زيادة، نختبر الـ functional code، نعمل refactor."
   ],
   "qa": [
    "(1) نتأكد إن الـ solution بيحقق الـ business requirements (ثقة العميل).<br>(2) نمسك الـ bugs والـ errors والـ defects.<br>(3) نتأكد إن الـ system stable وجاهز.<br>(4) نحدد نقط الضعف.<br>(5) نحدد درجة الـ quality.<br>(6) نحدد الـ user acceptability.",
    "(1) مش بيعمل اللي الـ spec بتقوله (زرار الـ + مش شغال).<br>(2) بيعمل حاجة الـ spec بتقول مايعملهاش (crash).<br>(3) بيعمل حاجة الـ spec ماذكرتهاش (function الـ square الزيادة).<br>(4) مش بيعمل حاجة المفروض يعملها حتى لو مش مذكورة (إجابات غلط لما البطارية تضعف).<br>(5) صعب يتفهم، أو معقد، أو بطيء (زراير صغيرة قوي، إضاءة مزغللة).",
    "الـ Requirement stage: تكلفة قليلة. الـ Coding: متوسطة. الـ Integration: أعلى، ومحتاجة developers و engineers. الـ Testing: مكلفة جدًا، بيدخل فيها managers وبتأخر المشروع. الـ Production: مكلفة جدًا جدًا، بتضر السمعة وممكن تجيب غرامات مالية أو قانونية (زي الـ Patriot missile 1991).",
    "الـ Waterfall linear و sequential، والـ testing بييجي قرب الآخر، بسيط ومتوثق كويس، بس الـ errors اللي بدري بتنتقل وبتبقى غالية. الـ Spiral iterative وفيه planning و risk analysis و engineering و customer evaluation في كل cycle، وبيستخدم 2 لـ 3 prototypes، وبيتعامل مع الـ risk بدري، بس بياخد وقت ومكلف.",
    "كل development stage في الشمال بتطلّع test plan للـ test level المقابل ليها في اليمين:<br>• الـ requirements بتطلّع الـ acceptance test plan.<br>• الـ functional specs بتطلّع الـ system test plan.<br>• الـ system design بيطلّع الـ integration test plan.<br>• الـ unit design بيطلّع الـ unit test cases.<br>وبكده الـ testing بيتخطط له بدري وبالتوازي مع الـ development."
   ],
   "quiz": [
    [
     "صح. الـ demonstration-oriented testing كان بيتأكد إن الـ software ماشي على الـ specifications بتاعته.",
     "ده الـ destruction-oriented testing (عصر Myers).",
     "ده الـ evaluation-oriented (verification و validation).",
     "الفترة <bdi dir=\"ltr\">1988–2000</bdi> دي الـ prevention-oriented period، وفيها كنا بنمنع الـ defects من الأول عن طريق الـ test design والـ planning بدري، مش demonstration (L1, Evolution of testing)."
    ],
    [
     "الـ Communication failure ده سوء تواصل بين الـ teams (زي developer فهم الـ requirements غلط)، مش غلطة الـ developer نفسه في الـ logic أو الـ syntax.",
     "صح. الـ developers ممكن يغلطوا في الـ logic أو الـ syntax.",
     "الـ Lack of skilled testing معناه إن الـ testers بيفوّتوا مشاكل مستخبية؛ ده بيفسر ليه الـ bugs بتعدّي، مش ليه بيحصل غلط في الـ logic أو الـ syntax.",
     "الـ unrealistic development timeframe ده عن الـ deadlines الضيقة اللي بتخلي الشغل متكلفت؛ إنما السبب اللي بيتقال على غلطات الـ <bdi dir=\"ltr\">logic/syntax</bdi> هو الـ human factor."
    ],
    [
     "صح. الـ stage اللي فوق على الشمال هي اللي بتطلّع الـ acceptance test plan.",
     "الـ functional specifications stage بتطلّع الـ system test plan، وهي مستوى تحت الـ requirements stage على الناحية الشمال من الـ V (L1, V-model mapping).",
     "الـ system design stage بتطلّع الـ integration test plan، مش الـ acceptance test plan (L1, V-model mapping).",
     "دي في جنب الـ testing، مش المكان اللي بتتكتب فيه الـ plans."
    ],
    [
     "صح. المحاضرة بتقول إن <bdi dir=\"ltr\">1988–2000</bdi> كانت prevention-oriented: بتركز على منع الـ defects عن طريق الـ test design والـ planning بدري. (‡ الـ key بتاع الـ summary معلّمها False، وده بيتعارض مع الـ slide.)",
     "جدول المحاضرة بيقول بوضوح إن الفترة من 1988 لـ 2000 هي الـ prevention-oriented."
    ],
    [
     "الـ Condition 1 إن البرنامج ما يعملش اللي الـ spec بتقوله، زي زرار الـ + مش شغال؛ إنما الـ square function دي حاجة زيادة، مش حاجة ناقصة.",
     "الـ Condition 2 إن البرنامج يعمل حاجة الـ spec بتقول ما يعملهاش (زي الـ calculator يعمل crash أو freeze)؛ أما feature زيادة مش مذكورة فدي condition 3.",
     "صح. سلوك زيادة مش متحدد في الـ spec هو condition 3.",
     "الـ Condition 5 هو وجهة نظر العميل في الـ usability."
    ],
    [
     "الـ resource bugs هي buffer overflow و access violations و uninitialized variables.",
     "الـ logical bugs هي infinite loops و conditions غلط.",
     "صح. مشاكل الـ concurrency هي co-programming bugs.",
     "دي الـ documentation القديمة والملفات المش متطابقة."
    ],
    [
     "الـ requirement stage هي أرخص مكان تصلّح فيه bug: تكلفة قليلة، وسهل تصحح الـ errors بدري (‡ مش في الـ slides: في المرحلة دي بتغيّر documents بس، من غير code ولا testers ولا customers) (L1, Cost of bugs).",
     "تصليح الـ bug وقت الـ coding تكلفته متوسطة؛ الـ developer بس اللي داخل في الموضوع ولسه مفيش حاجة اتسلّمت (L1, Cost of bugs).",
     "الـ testing stage مكلفة جدًا (developers و engineers و managers وتأخير)، بس الـ production هي المرحلة اللي تكلفتها extremely costly (L1, Cost of bugs).",
     "صح. بتضر السمعة وممكن تجيب غرامات مالية أو قانونية."
    ],
    [
     "الـ Analysis بيغطي الـ feasibility والـ goals والـ performance والـ interface requirements.",
     "صح. بيحدد الـ software والـ hardware requirements اللي محتاجينها للـ development.",
     "الـ Design بيحوّل الـ requirements لـ structure.",
     "الـ Maintenance بيصلّح ويعمل updates بعد التسليم."
    ],
    [
     "الـ Spiral model كله مبني على الـ prototypes: كل cycle فيها planning و risk analysis و engineering و evaluation بتطلّع prototype، فـ <bdi dir=\"ltr\">«None»</bdi> غلط.",
     "الـ Spiral model بيكرر الـ 4 phases بتوعه في كذا cycle، فبيبني أكتر من prototype واحد؛ والمحاضرة بتقول عادةً 2 أو 3.",
     "صح. الـ Spiral model بيلف في cycles:<span class=\"ltr\">planning → risk analysis → design engineering → customer evaluation</span>وعادةً بيطلّع 2 أو 3 prototypes قبل الـ final product (L1, Spiral model).",
     "لو عملنا 10 prototypes أو أكتر، ده هيخلّي الـ Spiral model، اللي هو أصلًا بياخد وقت ومكلف، مش عملي خالص؛ المحاضرة بتقول عادةً 2 أو 3."
    ],
    [
     "الـ functional code بييجي تاني، وبيتكتب عشان يعدّي الـ tests.",
     "صح. الـ TDD بيكتب الـ tests قبل الـ code: أول step إنك تعمل الـ test code، وبعدين تكتب الـ functional code اللي يعدّيه، تضيف tests، تعمل test، وتعمل refactor (L1, XP and TDD).",
     "الـ user manual مش من الـ 5 steps بتوع الـ TDD خالص؛ الـ TDD فكرته إنك تكتب automated tests قبل الـ functional code.",
     "الـ Refactoring هو step 5، آخر step في الـ TDD، وبيحصل بعد ما الـ functional code يعدّي الـ tests بتاعته (L1, XP and TDD)."
    ],
    [
     "الـ Spiral مناسب للمشاريع الكبيرة والمعقدة لأنه بيدير الـ risk بدري؛ عيبه إنه بياخد وقت ومكلف، مش موضوع الـ reusable components الناقصة.",
     "عيب الـ V-model هو الـ requirements الناقصة.",
     "صح. دول بالظبط العيبين بتوع الـ RAD.",
     "الـ Agile بيتعامل مع مشاريع معقدة الـ requirements بتاعتها بتتغير؛ عيوبه إنه محتاج customer involvement مستمر، و teams كبيرة، و scope creep."
    ],
    [
     "صح. ده الهدف رقم 4 في قايمة أهداف الـ software testing في الكتاب <bdi dir=\"ltr\">(Book 1.1)</bdi>.",
     "اختيار False معناه إننا بنشيل هدف من الستة المكتوبين، وكشف نقط الضعف جزء أساسي من شغل الـ testing."
    ],
    [
     "صح. مقدمة الـ unit ناقلة التعريف ده عن Myers، مؤلف كتاب <bdi dir=\"ltr\">\"The Art of Software Testing\"</bdi> <bdi dir=\"ltr\">(Book Unit 1, Introduction)</bdi>.",
     "اختيار False معناه إن الجملة لحد تاني؛ لكن جملة Millers عن تأكيد الـ quality، وجملة Hetzel عن تخطيط وتصميم وتنفيذ الـ tests."
    ],
    [
     "صح. ده نتيجة الـ unrealistic development timeframe: مع المواعيد الضيقة بيحصل تنازلات في الـ requirements أو الـ design عشان التسليم <bdi dir=\"ltr\">(Book 1.2.1)</bdi>.",
     "اختيار False بيتجاهل السبب رقم 3 من أسباب حدوث الـ bugs، والكتاب قايل الكلام ده بالنص تقريبًا."
    ],
    [
     "اختيار True مش واخد باله من الكلمة المتبدلة: الأداة الـ faulty هي اللي بتطلع code غلط، مش الـ efficient.",
     "صح. الكتاب بيقول إن الأدوات الـ <b>faulty</b> (اللي فيها عيوب) هي اللي بتطلع code غلط، مش الـ efficient <bdi dir=\"ltr\">(Book 1.2.1)</bdi>."
    ],
    [
     "اختيار True بيخلط بين مرحلتين ورا بعض: متطلبات الـ hardware والـ software بتتحدد الأول في الـ System Engineering قبل الـ Analysis.",
     "صح. في الـ Waterfall model دي مرحلة الـ <b>System Engineering</b>. أما الـ Analysis فبتعمل feasibility studies وبتحدد متطلبات الـ performance والـ interfacing <bdi dir=\"ltr\">(Book 1.3.1)</bdi>."
    ],
    [
     "دي صفات development models زي الـ Waterfall والـ RAD، مش صفة عملية الـ testing.",
     "دول طريقتين لتنفيذ الـ tests، مش طبيعة العملية اللي في التعريف.",
     "صح. المقدمة بتقول إن الـ testing عملية incremental و iterative لاكتشاف أي mismatch أو defect أو error <bdi dir=\"ltr\">(Book Unit 1, Introduction)</bdi>.",
     "دول بيفكرونا بفترتين في تاريخ الـ testing: destruction oriented و prevention oriented، مش بالتعريف."
    ],
    [
     "صح. الكتاب ذاكر الحالة دي بالنص تحت الـ Communication Failure <bdi dir=\"ltr\">(Book 1.2.1)</bdi>.",
     "نقص الـ skilled testing بيخلي الـ bugs تعدي من غير ما حد ياخد باله، وده سبب تاني في القايمة.",
     "ضيق الوقت تبع سبب الـ Unrealistic Development Timeframe، يعني المواعيد الضيقة.",
     "الـ brainstorming مذكور تحت الـ Poor Design Logic، كحاجة لازمة في تصميم الـ software المعقد."
    ],
    [
     "الـ type (زي math أو logical أو resource) بيتحدد بسبب الـ bug، مش بالمرحلة اللي اتكشف فيها.",
     "تعريف الـ bug ثابت وليه خمس conditions، ومش بيتغير مع المرحلة.",
     "الـ reason (زي human factor أو poor design) بيفسر الـ bug حصل ليه، مش إصلاحه بيختلف إزاي حسب المرحلة.",
     "صح. كل ما الـ bug يتكشف متأخر تكلفته تزيد: حوالي 1 rupee في الـ requirements، ومن 10 لـ 100 في الـ coding والـ testing، وآلاف عند العميل <bdi dir=\"ltr\">(Book 1.2.2)</bdi>."
    ],
    [
     "الـ test code بيتكتب الأول قبل الـ code الفعلي، فمش هو اللي بيستنى.",
     "صح. الـ functional code الفعلي مش بيتكتب غير لما متطلبات الـ test case تتحقق <bdi dir=\"ltr\">(Book 1.3.5)</bdi>.",
     "الـ specification مش خطوة من الخمس خطوات بتوع الـ test-driven development، ومش code مستني test.",
     "الـ refactoring آخر خطوة، بعد ما الـ functional code يكون اتكتب وعدى من الـ tests."
    ],
    [
     "صح. في الفترة دي كان الهدف التأكد إن الـ software بيحقق الـ specifications بتاعته <bdi dir=\"ltr\">(Book 1.1.1)</bdi>.",
     "دي فترة الـ Destruction Oriented: الـ test cases كانت بتتصمم بنية إيجاد الـ errors (Myers).",
     "دي فترة الـ Evaluation Oriented: الـ testing اتدمج مع الـ analysis والـ design والـ implementation.",
     "دي فترة الـ Prevention Oriented: الهدف بقى منع الـ errors."
    ],
    [
     "ده بيعمل bugs بسبب معلومات ناقصة أو غلط بين الناس والمراحل، مش بسبب الـ syntax.",
     "صح. الـ Human Factor: الـ developer بني آدم، فممكن يغلط في الـ logic أو الـ syntax أو في ربط الملفات <bdi dir=\"ltr\">(Book 1.2.1)</bdi>.",
     "ده بيخلي الـ bugs الموجودة تعدي، لكن مش هو اللي بيكتب الـ logic الغلط.",
     "المواعيد الضيقة بتؤدي لتنازلات في الـ requirements والـ design ولـ testing مش كافي."
    ],
    [
     "دي مهمة مكتوبة من مهام الـ testing: فهم الـ requirements وتجهيز خطط الـ verification والـ validation <bdi dir=\"ltr\">(Book 2.2.1)</bdi>.",
     "دي مهمة testing مكتوبة: تجهيز الـ test data وتنفيذ الـ test cases <bdi dir=\"ltr\">(Book 2.2.1)</bdi>.",
     "دي مهمة testing مكتوبة: عمل الـ test plans والـ test scenarios والـ test cases <bdi dir=\"ltr\">(Book 2.2.1)</bdi>.",
     "دي مهمة مكتوبة لوحدها في قايمة مهام الـ testing <bdi dir=\"ltr\">(Book 2.2.1)</bdi>.",
     "صح. الـ fixing شغل development (debugging) مش مهمة testing؛ الـ tester بيلاقي الـ defects ويبلغ عنها ويتابعها لحد ما تتقفل <bdi dir=\"ltr\">(Book 2.2.1)</bdi>."
    ],
    [
     "الـ agile testing بيختبر المنتج من وجهة نظر العميل في مرحلة بدري، أول ما الـ code يبقى متاح.",
     "الـ unit testing بيختبر أصغر جزء قابل للاختبار قبل أي integration.",
     "صح. الـ system testing هو اختبار الـ system بعد ما الـ units تتجمع، عشان نتأكد إن الـ specifications متحققة <bdi dir=\"ltr\">(Book Table 2.1)</bdi>.",
     "الـ acceptance testing بيعمله العميل عشان يتأكد إن المنتج محقق متطلبات الـ business."
    ]
   ],
   "extra": [
    [
     "هدف Miller إننا نأكد الـ quality، مش إننا نثبت إن مفيش bugs خالص.",
     "تصليح الـ defects ده debugging؛ هدف Miller إننا نأكد الـ quality عن طريق testing متحكم فيه.",
     "صح. ده هدف الـ testing عند Miller زي ما هو مقتبس في المحاضرة.",
     "بيأكد Miller على التشغيل <b>الـ systematic</b> في ظروف <b>متحكم فيها بعناية</b>، يعني عكس الاستخدام العشوائي."
    ],
    [
     "صح. كتابة الـ code ده development، مش objective من objectives الـ testing.",
     "تحديد نقط الضعف (Identifying areas of weakness) هو objective 4 من الـ six objectives of testing، يعني هو موجود في الليستة (L1, Objectives of testing).",
     "تحديد درجة الـ quality هو objective 5 من الـ six objectives of testing، يعني موجود في الليستة (L1, Objectives of testing).",
     "تحديد الـ user acceptability هو objective 6، آخر واحد في الـ six objectives of testing، يعني موجود في الليستة (L1, Objectives of testing)."
    ],
    [
     "الـ spec ذكرت السلوك ده فعلًا (ومنعته)، فهو مش سلوك مش مذكور.",
     "الـ Condition 5 هو وجهة نظر العميل في الـ usability والسرعة، مش سلوك ممنوع.",
     "هنا الـ spec بتغطي السلوك بشكل صريح، فالـ condition 4 مش منطبق.",
     "صح. الـ spec بتمنع المسح من غير confirmation والـ software بيعمل كده بالظبط."
    ],
    [
     "الـ resource bugs هي buffer overflows و access violations و uninitialized variables.",
     "صح. الـ divide-by-zero والـ rounding errors هما أمثلة المحاضرة على الـ math bugs.",
     "الـ co-programming bugs هي deadlocks و race conditions ومشاكل الـ concurrency.",
     "الـ team working bugs هي documentation قديمة وملفات مش متطابقة و incorrect linking."
    ],
    [
     "الـ destruction-oriented testing كان بيصمم tests عشان يلاقي errors (عصر Myers).",
     "صح. المحاضرة بتقول إن الـ evaluation-oriented testing هو اللي دخّل الـ verification والـ validation.",
     "في الفترة دي الـ testing كان معناه ببساطة debugging.",
     "الـ prevention-oriented testing ركّز على الـ test design والـ planning بدري عشان يمنع الـ defects."
    ],
    [
     "الـ Requirement هي أرخص stage، والـ integration بييجي قبل الـ testing في التكلفة.",
     "الـ Coding متوسط (أرخص من الـ integration) والـ production هو الأغلى.",
     "ده الترتيب بالعكس: الـ production هو الأغلى، مش الأرخص.",
     "صح. قليلة → متوسطة → أعلى → مكلفة جدًا → مكلفة جدًا جدًا."
    ],
    [
     "صح. الـ System design ↔ integration test plan ↔ integration test.",
     "ده بييجي من الـ requirements specifications stage.",
     "ده بييجي من الـ functional specifications stage.",
     "الـ Unit test cases بتطلع من الـ unit design stage اللي في قاع الناحية الشمال، مش من الـ system design (L1, V-model mapping)."
    ],
    [
     "بالعكس: الـ development بينزل في الجنب الشمال من الـ high level للـ low level، والـ testing بيطلع في الجنب اليمين من الـ low level للـ high level.",
     "صح. الـ development ماشي من high level لـ low level، والـ testing ماشي من low level (unit) لـ high level (acceptance)."
    ],
    [
     "دي step 1، قبل ما الـ functional code يتكتب.",
     "الـ Refactoring هو step 5، آخر خطوة؛ بعد ما تكتب الـ functional code الأول بتعمل tests زيادة وتشغّلها (L1, TDD).",
     "صح. الترتيب:<span class=\"ltr\">create test code → write/modify functional code → create additional tests → test the functional code → refactor</span>",
     "دي step 4؛ الـ additional tests بتتعمل الأول (step 3)."
    ],
    [
     "صح. المحاضرة بتديه كمثال حقيقي على تكلفة الـ bugs.",
     "المحاضرة بتقول كده بالظبط: timing bug، و28 عسكري ماتوا."
    ],
    [
     "صح. المحاضرة بتعرّف الـ testing إنه process <b>incremental و iterative</b> وجزء أساسي من الـ SDLC.",
     "غلط. الـ testing مش بيتعمل مرة واحدة في الآخر، هو incremental و iterative وجزء من الـ SDLC كله.",
     "غلط. كلمة sequential بتوصف الـ Waterfall model، مش تعريف الـ testing.",
     "غلط. الـ Miller بيقول إن الـ testing بيشغّل الـ software بشكل منظم في ظروف متحكم فيها بعناية."
    ],
    [
     "غلط. الـ Demonstration-oriented كان من <bdi dir=\"ltr\">1957–1978</bdi>، وهدفه إن الـ software يطابق الـ specifications.",
     "صح. لحد سنة <bdi dir=\"ltr\">1956</bdi> الـ testing كان debugging-oriented، يعني الـ testing معناه الـ debugging.",
     "غلط. الـ Destruction-oriented كان من <bdi dir=\"ltr\">1979–1982</bdi>، والـ tests كانت معمولة عشان تلاقي errors (عصر Myers).",
     "غلط. الـ Prevention-oriented كان من <bdi dir=\"ltr\">1988–2000</bdi>، وبيمنع الـ defects بالـ test design والـ planning بدري."
    ],
    [
     "صح. الجدول بيقول إن الفترة من <bdi dir=\"ltr\">1979–1982</bdi> كانت destruction-oriented، والـ tests معمولة عشان تلاقي errors (عصر Myers).",
     "غلط. الجملة مطابقة للجدول بالظبط، فهي صح."
    ],
    [
     "غلط. الـ Miller هو اللي قال الهدف العام من الـ testing (نأكد الـ quality)، مش التقسيم التاريخي.",
     "غلط. الـ Myers اسمه مذكور بس كعصر الـ destruction-oriented testing.",
     "صح. الـ Gelperin والـ Hetzel قسّموا الـ testing على حسب الـ goals والـ phases بتاعته.",
     "غلط. ولا واحد فيهم عمل التقسيم ده، التقسيم بتاع الـ Gelperin والـ Hetzel."
    ],
    [
     "غلط. الـ Math bugs هي القسمة على صفر والـ overflow والـ rounding errors.",
     "غلط. الـ Logical bugs هي الـ infinite loops والـ logic الغلط والـ conditions الغلط.",
     "غلط. الـ Team working bugs هي الـ documentation القديمة والملفات اللي مش متطابقة والـ linking الغلط.",
     "صح. الـ buffer overflow والـ access violations والـ variables اللي مش initialized كلها resource bugs."
    ],
    [
     "صح. الـ infinite loops والـ logic الغلط والـ conditions الغلط كلها logical bugs.",
     "غلط. الـ Conceptual bugs هي الـ syntax الغلط والـ keywords المتهجية غلط والـ design logic اللي فيه عيب.",
     "غلط. الـ Co-programming bugs هي الـ deadlocks والـ race conditions ومشاكل الـ concurrency.",
     "غلط. الـ Resource bugs هي الـ buffer overflow والـ access violations والـ variables اللي مش initialized."
    ],
    [
     "غلط. الـ Math bugs هي القسمة على صفر والـ overflow والـ rounding.",
     "صح. الـ syntax الغلط والـ keywords المتهجية غلط دي conceptual bugs.",
     "غلط. الـ Team working bugs هي الـ documentation القديمة والملفات اللي مش متطابقة والـ linking الغلط.",
     "غلط. الـ Logical bugs هي الـ infinite loops والـ conditions الغلط، مش الـ keywords المتهجية غلط."
    ],
    [
     "غلط. الـ Co-programming bugs هي الـ deadlocks والـ race conditions والـ concurrency.",
     "غلط. الـ Resource bugs هي الـ buffer overflow والـ access violations والـ variables اللي مش initialized.",
     "صح. الـ documentation القديمة والملفات اللي مش متطابقة والـ linking الغلط دي team working bugs.",
     "غلط. الـ Conceptual bugs هي الـ syntax الغلط والـ keywords المتهجية غلط."
    ],
    [
     "غلط. الـ condition 1 هي function مذكورة في الـ spec ومش شغالة، زي زرار الـ + .",
     "غلط. الـ condition 2 هي إنه يعمل حاجة ممنوعة زي الـ crash أو الـ freeze.",
     "غلط. الـ condition 3 هي feature زيادة مش مذكورة، زي الـ function اللي اسمها square.",
     "صح. إنه يشتغل صح والبطارية ضعيفة حاجة لازمة حتى لو مش مذكورة، وده مثال المحاضرة على الـ condition 4."
    ],
    [
     "صح. فيه function الـ spec بتطلبها ومش شغالة، زي زرار الـ + في الـ calculator.",
     "غلط. الـ condition 3 هي feature زيادة مش مذكورة، مش function مطلوبة وناقصة.",
     "غلط. الـ condition 4 عن حاجات مش مذكورة في الـ spec، وهنا الـ Save مذكور صراحة.",
     "غلط. الـ condition 5 عن سهولة الاستخدام والسرعة من وجهة نظر العميل."
    ],
    [
     "صح. المحاضرة بتقول إن الـ condition 5 هي وجهة نظر العميل، والـ feedback بتاع الـ tester بيطلّع العيوب دي قبل ما المنتج يوصل للعميل.",
     "غلط. ده بالظبط وصف المحاضرة للـ condition 5."
    ],
    [
     "غلط. الـ Communication failure هو سوء التواصل بين الـ teams.",
     "صح. الـ deadlines الضيقة بتسبب design ضعيف وتنازلات في الـ testing، وده الـ unrealistic development timeframe.",
     "غلط. الـ Change requests هي تغييرات في الـ requirements أو الـ tools في آخر لحظة.",
     "غلط. الـ Human factor معناه غلطات في الـ logic أو الـ syntax."
    ],
    [
     "غلط. الـ Poor design logic هو research مش كفاية أو فهم غلط للـ feasibility.",
     "غلط. السبب ده عن الـ testers اللي مش ماهرين ومش بيلاقوا المشاكل المستخبية.",
     "صح. الـ Poor coding practices فيها الطرق اللي مش كفء والـ tools اللي فيها مشاكل.",
     "غلط. الـ Communication failure هو سوء التواصل بين الـ teams."
    ],
    [
     "غلط. التكلفة في الـ coding متوسطة، وفي الـ integration أعلى لأن فيها الـ developer والـ engineers.",
     "صح. الترتيب هو الـ Requirement (قليلة) ثم الـ Coding (متوسطة) ثم الـ Integration (أعلى) ثم الـ Testing (مكلفة جدًا) ثم الـ Production (مكلفة جدًا جدًا)."
    ],
    [
     "غلط. الـ requirement stage هي الأرخص، لأن الـ errors بدري سهل تتصلح.",
     "غلط. في الـ coding التكلفة متوسطة، والـ developer يقدر يصلحها بسهولة.",
     "غلط. الـ production مكلفة جدًا جدًا بسبب السمعة والغرامات المالية أو القانونية.",
     "صح. في الـ testing التصليح مكلف جدًا، لأن فيه developers و engineers و managers وتأخير."
    ],
    [
     "صح. الـ errors اللي بدري بتنتقل للمراحل اللي بعدها، فتسبب تأخير وتكلفة أعلى لأنها لازم تتصلح في أكتر من مكان.",
     "غلط. ده العيب الأساسي بتاع الـ Spiral model.",
     "غلط. ده عيب من عيوب الـ RAD.",
     "غلط. دي عيوب الـ Agile."
    ],
    [
     "غلط. الـ System Engineering بيحدد الـ software والـ hardware requirements.",
     "صح. الـ Analysis فيه الـ feasibility study والـ goals والـ performance والـ interface requirements.",
     "غلط. الـ Design بيحوّل الـ requirements لـ software structure زي الـ database design.",
     "غلط. الـ Maintenance بيصلح المشاكل ويعمل update لما تظهر احتياجات جديدة."
    ],
    [
     "غلط. الـ Design engineering هي الـ phase التالتة، بعد الـ risk analysis.",
     "غلط. الـ Customer evaluation هي آخر phase في الـ cycle.",
     "صح. الـ cycle هي:<span class=\"ltr\">Planning → Risk analysis → Design engineering → Customer evaluation</span>",
     "غلط. الـ Coding phase في الـ Waterfall، مش من الـ 4 phases بتاعة الـ Spiral."
    ],
    [
     "صح. المحاضرة بتقول إن الـ Spiral ممكن ياخد وقت ويبقى مكلف بسبب كتر الـ iterations والـ continuous testing.",
     "غلط. ده بالظبط العيب اللي المحاضرة قالته على الـ Spiral."
    ],
    [
     "غلط. الـ acceptance test plan بييجي من الـ requirements specifications.",
     "غلط. الـ integration test plan بييجي من الـ system design.",
     "غلط. الـ test cases بتاعة الـ unit testing بتيجي من الـ unit design.",
     "صح. الـ functional specifications بيقابلها الـ system test plan والـ system test."
    ],
    [
     "صح. الـ Acceptance testing بيعمله العميل عشان يتأكد من الـ business requirements.",
     "غلط. الـ System testing بيتأكد إن الـ system كله ماشي على الـ design والـ performance.",
     "غلط. الـ Integration testing بيختبر التفاعل بين الـ modules.",
     "غلط. الـ Unit testing بيختبر كل module لوحده."
    ],
    [
     "صح. ده عيب الـ V-model في المحاضرة، وكمان مش مناسب لكل المشاريع.",
     "غلط. المحاضرة ذكرت ده بالظبط كعيب للـ V-model."
    ],
    [
     "غلط. الـ Waterfall sequential بس مفيهوش cycle قصيرة ولا reusable components.",
     "صح. الـ RAD هو linear sequential بـ cycle قصيرة جدًا و reusable components.",
     "غلط. الـ Spiral بيمشي iterative وفيه risk analysis و 2 أو 3 prototypes.",
     "غلط. الـ V-model بيدمج الـ testing في كل stage، ومش موصوف إنه cycle قصيرة."
    ],
    [
     "غلط. الـ Requirements planning بيجمع الـ requirements ويعمل outline.",
     "غلط. الـ Design phase بتبني prototype فيه كل الـ requirements والتغييرات.",
     "صح. الـ Testing and handover بتستخدم reusable components عشان تقلل وقت الـ testing قبل التسليم.",
     "غلط. الـ Construction بتطور وتحسّن الـ prototypes بالـ RAD tools لحد ما العميل يرضى."
    ],
    [
     "غلط. ده مش الاختصار اللي في المحاضرة.",
     "غلط. حرف الـ D الأول معناه Dynamic مش Distributed.",
     "غلط. الـ DSDM طريقة development، مش طريقة لاكتشاف الـ bugs.",
     "صح. الـ DSDM اختصار Dynamic Systems Development Method، والباقيين هما الـ SCRUM والـ XP."
    ],
    [
     "صح. المحاضرة بتوصف الـ pair programming في الـ XP كده، واحد بيكتب والتاني بيعمل <bdi dir=\"ltr\">review/test</bdi>.",
     "غلط. المحاضرة قالت كده بالظبط عن الـ XP."
    ],
    [
     "صح. الـ Refactor بيخلي الـ code أسهل في الـ maintenance والتوسيع وبيشيل الـ code المتكرر أو اللي مش مستخدم.",
     "غلط. دي أول خطوة، وفيها بنكتب automated tests بتحدد الـ software المفروض يعمل إيه.",
     "غلط. هنا الـ tester بيزود tests بـ inputs مختلفة.",
     "غلط. الخطوة دي بتعيد الـ tests لحد ما كلها تعدّي."
    ],
    [
     "غلط. الـ Waterfall اتوصف إنه sequential بس، والـ Agile هو الأكثر تطورًا وكفاءة.",
     "صح. الخلاصة بتقول إن الـ Agile هو الأكثر تطورًا وكفاءة، والـ V والـ Spiral أكفأ من الـ waterfall."
    ]
   ]
  },
  "2": {
   "notes": [
    {
     "h": "مصطلحات الـ software testing"
    },
    {
     "h": "الـ Black-box (functional) testing",
     "pts": [
      "اسمه كمان <b>behavioral testing</b>. بيركز على الـ functionality <b>من غير ما نعرف الـ internal logic</b>. الـ tester بيحلل <b>الـ inputs والـ expected outputs</b> ويتأكد إن الـ software ماشي على الـ requirements.",
      "الشكل <bdi dir=\"ltr\">Figure (Black-box)</bdi>: سهم <b>Input</b> نازل جوه box رمادي مقفول مكتوب عليه <b>Software</b>، وسهم <b>output</b> نازل طالع منه؛ الـ tester بيشوف الـ input والـ output بس.",
      "<b>المميزات</b>:<br>• مش محتاج تفهم الـ code<br>• الـ test cases بتتعمل بسرعة<br>• بيساعد <b>يكشف الغموض (ambiguities) في الـ specifications</b><br>• ومناسب للـ testing من وجهة نظر الـ user (الـ GUI).",
      "<b>العيوب</b>:<br>• مش هتقدر تختبر كل الـ inputs الممكنة<br>• صعب تصمم cases لو الـ requirements مش واضحة<br>• والـ bugs اللي في الأجزاء المعقدة ممكن ماتتكشفش.",
      "<b>مثال الـ ATM</b>: الـ tester بيتصرف كأنه عميل وبيختبر الـ functions من خلال الـ GUI (الشاشة بتتغير لما الكارت يتعرف عليه، الـ password بيبان نجوم (masking)، التنقل من الـ main menu لأي function) من غير ما يعرف الـ internal logic.",
      "الـ <b>Static testing</b> معناه إنك تختبر حاجة <b>مش شغالة</b> (بتفحصها وتراجعها).<br>الـ <b>Dynamic testing</b> معناه إنك تشغّل الـ software وتستخدمه."
     ],
     "figH": {
      "qa-blackbox": "الـ Black-box testing يعني input داخل و output خارج، واللي جوّه مقفول"
     }
    },
    {
     "h": "الـ Static vs dynamic black-box testing",
     "pts": [
      "الـ <b>Static black-box</b> يعني testing <b>من غير ما نشغّل</b> الـ software؛ بيركز على الـ <b>specification</b>.<br>• الهدف منه: نتأكد إنها كاملة ومناسبة.<br>• الـ document الأساسي: الـ specification (زي الـ user manual) من بدري في الـ SDLC.<br>• الهدف: documentation من غير bugs، واضحة، ومركزة على الـ user.",
      "الـ <b>Dynamic black-box</b> يعني testing عن طريق إننا <b>نشغّل</b> الـ software بـ data، من غير ما نعرف الـ code اللي جوه (وجهة نظر العميل، واسمه كمان <bdi dir=\"ltr\"><b>exploratory</b>/behavioral</bdi> testing). لازم يكون معاك الـ specification.",
      "الشكل <bdi dir=\"ltr\">Figure (Dynamic black-box)</bdi>: الـ <b>Inputs</b> بتدخل في box غامق عليه علامة <b>?</b> ومكتوب تحته <b>Software</b>، والـ <b>Outputs</b> بتطلع منه. وفيه callout بيشاور على الـ inputs مكتوب فيه <b>Exploratory Testing</b>، والـ caption اللي تحت هو <b>behavioral testing</b>.",
      "خطوات البداية في الـ DBB testing:<br>(1) يكون معاك الـ <bdi dir=\"ltr\">documents/specifications</bdi><br>(2) تحدد الـ test cases.<br>مثال (الجمع في Windows calculator):<span class=\"ltr\">0+0=0, 0+1=1, 254+1=255, 255+1=256, 256+1=257</span>",
      "<b>ابدأ بالـ test-to-pass</b> (تأكد إنه شغال عادي بـ input طبيعي) <b>وبعدين الـ test-to-fail</b> (اضغط عليه لحد أقصى حدوده بـ inputs متطرفة)."
     ],
     "figH": {
      "qa-dynamic-bb": "الـ Dynamic black-box testing: شغّل الـ software وبص على الـ inputs والـ outputs بس، وجرّب test cases الـ calculator"
     }
    },
    {
     "h": "الـ Test-to-pass vs test-to-fail",
     "pts": [
      "الـ <b>Test-to-pass</b>: نتأكد إن الـ software <b>شغال على الأقل بالحد الأدنى</b> («بالراحة عليه - kindness dealing»)؛ بنختبر في الحالات العادية بالـ boundaries والـ sub-boundaries والـ default data. مثال العربية: تسوقها عادي الأول قبل ما تعملها crash-test. ماتستغربش لو لقيت bugs حتى في الـ test-to-pass.",
      "الشكل (مثال العربية) مكتوب فيه:<span class=\"ltr\">\"Use test-to-pass to reveal bugs before you test-to-fail.\"</span>على الشمال سواق بيشاور من عربية ماشية عادي (<b>Test-to-pass</b>)؛ وعلى اليمين عربية مخبوطة والقزاز بتاعها مشروخ وطالعة بسرعة ووراها دخان (<b>Test-to-fail</b>).",
      "الـ <b>Test-to-fail</b>: بنلاقي نقط الضعف باستخدام <b>حالات مش طبيعية (abnormal cases)</b> (بنجبره يطلع error).",
      "الـ Error messages: إنك تعمل save على disk ومفيش disk متركب. الـ spec بتقول المفروض يطلع error، فده شكله test-to-pass، بس إنت كمان بتجبره يطلع error، فده test-to-fail. <b>في الآخر غالبًا هو الاتنين.</b>"
     ],
     "figH": {
      "qa-pass-fail": "مثال العربية: الـ test-to-pass قبل الـ test-to-fail"
     }
    },
    {
     "h": "الـ Equivalence partitioning (EP)",
     "pts": [
      "الـ EP بيجمع الـ test cases في categories و<b>بيقلل عدد الـ test cases من غير ما يقلل جودة الـ testing</b>. الـ equivalence class (partition) هي مجموعة test cases <b>بتختبر نفس الحاجة أو بتكشف نفس الـ bug</b>، فكفاية نختبر <b>case واحدة من كل class</b>.",
      "<b>الـ Objective</b>: نحدد الـ test cases اللي بتطلّع <b>نتايج متشابهة</b>. وبما إن الـ test cases اللي في نفس الـ class متساوية (equivalent)، فاختبار <b>case واحدة من كل class</b> كفاية عشان نكتشف الـ bugs.",
      "<b>المميزات (Benefits)</b>: بيقلل عدد الـ test cases جدًا؛ وبيوفر وقت ومجهود وفي نفس الوقت بيضمن coverage كويس.",
      "الـ Equivalence partitioning هو process إننا <b>نقلل بشكل منظم المجموعة الضخمة من الـ test cases الممكنة لمجموعة أصغر بكتير</b>. الـ <b>Partition</b>: مجموعة test cases بتختبر نفس الحاجة.",
      "الـ classes نوعين: <b>valid</b> (بتحقق الشرط) و<b>invalid</b> (مابتحققوش).<br>مثال: دي partition واحدة:<span class=\"ltr\">1+1, 1+2…</span>ودي partition تانية (ممكن تعمل overflow):<span class=\"ltr\">1+999999999999999999999999999</span>",
      "<b>مثال رخصة السواقة</b>: السن فوق 18 ولحد 60 بالكتير يبقى مستحق. الـ classes هي:<br>• الـ valid: من 18 لـ 60.<br>• الـ invalid: أقل من 18.<br>• الـ invalid: أكبر من 60.<br>يعني عندنا <b>3 classes</b>.",
      "<b>مثال البرنامج</b>: بيقبل <b>من 4 لـ 10 inputs</b>، وكل واحد <b>integer من 5 digits <bdi dir=\"ltr\">≥&nbsp;10,000</bdi></b>.<br>عدد الـ inputs:<br>• أقل من 4 (invalid، اختبر 3)<br>• من 4 لـ 10 (valid، اختبر <bdi dir=\"ltr\">4,&nbsp;7,&nbsp;10</bdi>)<br>• أكتر من 10 (invalid، اختبر 11).",
      "بنقسم الـ inputs والـ outputs بتاعة الـ system لـ <b>'equivalence sets'</b>.",
      "قيم الـ input من <bdi dir=\"ltr\">10,000–99,999</bdi>، فالـ partitions هي:<span class=\"ltr\"><b>&lt;10,000</b>, <b>10,000–99,999</b>, <b>&gt;99,999</b></span>الـ <b>6 test cases</b>:<br>• الـ 00000 (invalid special value)<br>• الـ 09999 (invalid left boundary)<br>• الـ 10000 (valid left boundary)<br>• الـ 50000 (valid mid)<br>• الـ 99999 (valid right boundary)<br>• الـ 100000 (invalid right boundary).",
      "الشكل (مثال الـ EP): فيه 2 partition bars.<br>• الـ <b>Number of input values</b>:<span class=\"ltr\">Less than 4 (Invalid) | Between 4 and 10 (Valid) | More than 10 (Invalid)</span>وفيه أسهم عند <b>3 و 4 و 7 و 10 و 11</b>.<br>• الـ <b>Input values</b>:<span class=\"ltr\">Less than 10000 (Invalid) | Between 10000 and 99999 (Valid) | More than 99999 (Invalid)</span>وفيه أسهم عند <b>9999 (BV) و 10000 و 50000 (Mid-point) و 99999 و 100000 (BV)</b>. وفيه خط أحمر مكتوب عليه <bdi dir=\"ltr\">\"Valid\"</bdi> فوق الـ partition اللي في النص في كل bar."
     ],
     "figH": {
      "qa-ep-boundary": "جرّب: اعرف الـ partition والـ boundary values لأي input"
     }
    },
    {
     "h": "الـ Data testing والـ boundary conditions",
     "pts": [
      "الـ software بيتكون من <b>data</b> (input من الكيبورد، ضغطات الماوس، ملفات على الـ disk، و printouts…)<br>وكمان <b>program</b> (الـ executable flow، الـ transitions، الـ logic، الحسابات).<br>الهدف: نقلل الـ test cases باستخدام partitions مبنية على <b>الـ boundary conditions والـ sub-boundary conditions والـ nulls والـ bad data</b>.",
      "أمثلة على الـ data:<br>• الكلام اللي بتكتبه في الـ word processor<br>• الأرقام اللي بتدخلها في الـ spreadsheet<br>• الصورة اللي بيطبعها برنامج الصور بتاعك<br>• الـ backup files اللي متخزنة على الـ floppy disk<br>• الـ data اللي الـ modem بيبعتها على خطوط التليفون.",
      "الـ <b>Boundary conditions</b>: المواقف اللي على <b>حافة الحدود التشغيلية المخططة</b>. الـ programming بيبقى معرض للمشاكل عند الأطراف بتاعته (زي حافة الجرف).",
      "الشكل <bdi dir=\"ltr\">Figure 5.5</bdi> مكتوب فيه:<span class=\"ltr\">\"A software boundary is much like the edge of a cliff\"</span>(واحد ماشي مع كلب على حافة الجرف بالظبط).",
      "<b>أمثلة على الـ boundaries</b>:<br>• الـ Text field من <bdi dir=\"ltr\">1–255</bdi> حرف: الـ valid هو 1 و 255 (و 254)؛ والـ invalid هو <b>0 و 256</b>.<br>• الـ CD-R: ملف صغير جدًا، ملف على حد سعة الـ disc بالظبط، ملف فاضي، ملف كبير زيادة.<br>• طباعة كذا صفحة في الورقة: 1 والـ maximum و 0 و <bdi dir=\"ltr\">max+1</bdi>.<br>• الـ ZIP اللي 9 digits:<span class=\"ltr\">00000-0000, 99999-9999</span>و digit زيادة أو ناقص.",
      "<b>الـ bugs بتزيد عند الـ boundaries</b>، بس إنك تختبر الأطراف بس ممكن مايكونش كفاية، فلازم نستخدم الـ equivalence partitions عشان نختبر كل الـ data اللي جوه وبره وعلى الـ boundary.<br>• اختبر: data شغالة، data مش شغالة، data على الـ boundary.<br>• مثال الـ Floppy: ملف صغير جدًا، ملف كبير جدًا بس داخل، ملف فاضي، ملف كبير زيادة.",
      "برنامج الـ floppy disk (write و read من الـ floppy disk): الـ boundary هي <b>max file و min file</b>. <b>البحث عن الـ boundaries في الـ software مهمة مهمة جدًا.</b>"
     ],
     "figH": {
      "qa-cliff": "الـ boundary في الـ software زي حافة الجبل (<bdi>Figure 5.5</bdi>)"
     }
    },
    {
     "h": "الـ Exercise 1: الـ boundary tests لحقل تاريخ",
     "pts": [
      "<b>السؤال</b>: حقل تاريخ شكله <bdi dir=\"ltr\"><b>MM/DD/YYYY</b></bdi>. حدد الـ boundary tests اللي هتعملها.",
      "الـ <b>valid days</b> بتعتمد على الشهر، فعندنا <b>4 equivalence classes</b>: شهور <b>28</b> يوم، و<b>29</b> يوم (فبراير في سنة كبيسة)، و<b>30</b> يوم، و<b>31</b> يوم.<br>والـ <b>valid months</b>: من 1 لـ 12. والـ <b>years</b>: من 0 لـ 9999 أو أي range منطقي.",
      "<b>تقرا الجدول إزاي</b>: اختار شهر من الـ class، وبعدين ركّب يوم من العمود التاني مع سنة من التالت. والأيام هي اللي على الحد واللي برّه بواحد: 0 و1 من تحت، وآخر يوم واللي بعده من فوق.",
      "الميدترم <bdi dir=\"ltr\">2026/27</bdi> سأل النسخة القصيرة: الـ boundary tests لحقل الـ <b>Day</b> لوحده، والاختيارات كانت 28 و29 و <bdi dir=\"ltr\">\"30, 31\"</bdi>. الإجابة <b>All answers</b>، لأن آخر يوم بيتغير حسب الشهر. ‡ وللشهر نفسه اختبر <bdi dir=\"ltr\">0, 1, 12, 13</bdi>."
     ]
    },
    {
     "h": "الـ State testing",
     "pts": [
      "الـ <b>Software state</b>: الحالة أو الـ mode اللي الـ software فيه دلوقتي (زي الـ pencil state مقابل الـ airbrush state في Paint). الـ <b>State testing</b> بيتأكد من الـ logic بتاع البرنامج من خلال الـ states بتاعته والـ <b>transitions</b> بينهم.",
      "الـ <b>State transition map</b> (من الـ spec أو إنت ترسمها بـ boxes وأسهم ودواير) بتوضح:<br>(1) كل state مميزة<br>(2) الـ <bdi dir=\"ltr\">input/condition</bdi> اللي بينقلك من state للتانية<br>(3) الـ conditions اللي بتتظبط والـ output اللي بيطلع لما تدخل أو تخرج من state.<br>الـ state transition map ممكن تكون موجودة في الـ specification، أو إحنا نعملها. وينفع نستخدم أي diagram <b>كل الـ team يوافق عليه</b> (زي boxes وأسهم ودواير).<br>ارسمها <b>من وجهة نظر الـ user</b>.",
      "الشكل <bdi dir=\"ltr\">Figure 5.10</bdi> (الـ state transition diagrams ممكن تترسم بطرق مختلفة)، نفس مثال الـ password مرسوم بطريقتين.<br>• <b>بـ boxes وأسهم</b>:<span class=\"ltr\">Idle → (Esc Key Pressed / Display Password Box) → <b>Waiting for password</b></span>والـ transition ده بيرجع تاني لـ Waiting for password:<span class=\"ltr\">Incorrect Password / Clear the field</span>والـ transition ده بيخرج منها:<span class=\"ltr\">Correct Password / Initiate Destruct</span>• <b>بالدواير</b>، والـ Idle دايرة مزدوجة:<span class=\"ltr\">Idle → Esc Key Pressed → <b>Wait for Password</b> → Correct Password</span>والـ Incorrect Password بيلف ويرجع لـ Wait for Password.<br>افتكر: اعمل الـ map <b>من وجهة نظر الـ user</b> للـ software.",
      "<b>5 طرق نقلل بيها الـ <bdi dir=\"ltr\">states/transitions</bdi> اللي هنختبرها</b>:<br>(1) زور كل state مرة واحدة على الأقل<br>(2) اختبر الـ transitions الأكتر شيوعًا بين الـ states<br>(3) اختبر الـ paths الأقل شيوعًا<br>(4) اختبر كل الـ error states والرجوع منها<br>(5) اختبر transitions عشوائية.",
      "اتأكد من كل الـ <b>state variables</b>.<br>الـ startup state بتاعة Paint:<br>• الـ window زي ما كانت آخر مرة<br>• بنفس الحجم بتاع آخر مرة<br>• مساحة رسم فاضية<br>• الـ tool box والـ color box والـ status bar ظاهرين<br>• الـ pencil متختار<br>• أسود على أبيض<br>• والـ document اسمه <bdi dir=\"ltr\">\"untitled\"</bdi>.",
      "الشكل <bdi dir=\"ltr\">Figure .11</bdi> (<b>شاشة فتح Windows Paint في الـ startup state</b>): فيه window عنوانها <bdi dir=\"ltr\">\"untitled&nbsp;-&nbsp;Paint\"</bdi> وفيها menu فيه File و Edit و View و Image و Colors و Help؛ الـ tool box على الشمال والـ <b>pencil</b> tool متختار؛ مساحة رسم بيضا فاضية وفيها الـ pencil cursor؛ الـ color box تحت (foreground أسود على background أبيض)، والـ status bar مكتوب فيه:<span class=\"ltr\">\"For Help, click Help Topics on the Help Menu\"</span>ومعاه مكان الـ cursor <bdi dir=\"ltr\">194,155</bdi>."
     ],
     "figH": {
      "qa-paint-states": "جرّب: الـ pencil state والـ airbrush state في Paint، والـ startup state بتاعته",
      "qa-password-states": "نفس الـ state diagram بتاع الـ password مرسوم بطريقتين (<bdi>Figure 5.10</bdi>)"
     }
    },
    {
     "h": "مثال محلول: الـ state diagram بتاع الـ media player",
     "pts": [
      "الـ media player ليه 3 operations هي <b>play و fast forward و fast play</b>. الـ play والـ fast forward بيشتغلوا بزرار الـ play وزرار الـ fast forward بالترتيب. والـ operations دي ممكن تتلغي بزرار الـ <b>stop</b>. الـ operation بتاعة الـ media player متحددة بالـ state transition diagram (الـ states هي OFF و PLAY و FAST FORWARD و FAST PLAY) اللي في الجدول اللي تحت."
     ],
     "figH": {
      "qa-media-player": "جرّب: دوس على زراير الـ media player وزور كل state"
     }
    },
    {
     "h": "إجابات الـ media player",
     "pts": [
      "<b>كل الـ states مرة واحدة على الأقل</b> (والـ minimum هو test case واحدة):<span class=\"ltr\">&lt;Off&gt; play → fast forward → fast forward</span>والـ sequence دي بتزور OFF و PLAY و FAST PLAY و FAST FORWARD.",
      "<b>كل الـ 8 transitions مرة واحدة على الأقل</b> (محتاجين 2 test cases):<span class=\"ltr\">TC1: &lt;Off&gt; play → fast forward → fast forward → stop</span><span class=\"ltr\">TC2: &lt;Off&gt; fast forward → play → fast forward → stop → stop</span>"
     ]
    }
   ],
   "cards": [
    "هل إحنا بنبني الـ product صح؟ (زي الـ code reviews والـ design checks)",
    "هل إحنا بنبني الـ product الصح؟ (user acceptance testing)",
    "الـ QA: مركز على الـ process، وقائي (preventive). الـ QC: مركز على الـ product، تصحيحي (corrective).",
    "هو document فيه الـ test objectives والـ scope.",
    "الـ Input والـ conditions والـ expected output.",
    "الـ Behavioral (functional) testing.",
    "إنك تفحص وتراجع حاجة مش شغالة.",
    "نتأكد إن الـ software شغال بالحد الأدنى باستخدام حالات عادية (<bdi dir=\"ltr\">«kindness dealing»</bdi>).",
    "نلاقي نقط الضعف بإننا نجبره يطلع errors بـ inputs مش طبيعية أو متطرفة.",
    "مجموعة test cases بتختبر نفس الحاجة أو بتكشف نفس الـ bug.",
    "المواقف اللي على حافة الحدود التشغيلية المخططة للـ software.",
    "0 و 256 حرف.",
    "الـ 6 test cases هي:<span class=\"ltr\">00000, 09999, 10000, 50000, 99999, 100000</span>",
    "الحالة أو الـ mode اللي الـ software فيه دلوقتي.",
    "كل state مميزة، والـ input اللي بينقل بين الـ states، والـ <bdi dir=\"ltr\">conditions/output</bdi> عند الدخول أو الخروج.",
    "الأيام اللي نختبرها لكل class:<span class=\"ltr\">28: 0, 1, 28, 29<br>29: 0, 1, 29, 30<br>30: 0, 1, 30, 31<br>31: 0, 1, 31, 32</span>"
   ],
   "qa": [
    "الـ Test-to-pass بيتأكد إن الـ software شغال بالحد الأدنى باستخدام input عادي و boundaries و default data. الـ Test-to-fail بيحاول يكسره باستخدام حالات مش طبيعية. دايمًا ابدأ بالـ test-to-pass. اختبار الـ error message (save من غير disk) مطلوب في الـ spec (test-to-pass) بس بيجبره يطلع error (test-to-fail)، فغالبًا هو الاتنين.",
    "الـ Partitions: أقل من 10,000 (invalid)، من 10,000 لـ 99,999 (valid)، أكتر من 99,999 (invalid).<br>الـ Test cases:<br>• الـ 00000 (invalid special value)<br>• الـ 09999 (invalid left boundary)<br>• الـ 10000 (valid left boundary)<br>• الـ 50000 (valid mid)<br>• الـ 99999 (valid right boundary)<br>• الـ 100000 (invalid right boundary).",
    "زور كل state مرة على الأقل؛ اختبر الـ transitions الأكتر شيوعًا؛ اختبر الـ paths الأقل شيوعًا؛ اختبر كل الـ error states والرجوع منها؛ اختبر state transitions عشوائية.",
    "المميزات: مش محتاج تفهم الـ code، الـ test cases بتتعمل بسرعة، بيكشف الغموض في الـ specs، ومناسب للـ testing بتاع الـ GUI ومن وجهة نظر الـ user. العيوب: مش هتقدر تختبر كل الـ inputs، صعب لو الـ requirements مش واضحة، والـ bugs في الأجزاء المعقدة ممكن ماتتكشفش.",
    "أيوه. الـ inputs اللي في class واحدة بتتعالج بنفس الطريقة، فـ test واحد لكل class بيكشف نفس الـ bugs اللي هيكشفها testing كل القيم. وده بيقلل عدد الـ cases جدًا وبيوفر وقت مع الحفاظ على coverage كويسة.",
    "آخر يوم valid بيعتمد على الشهر، فعندنا <b>4 classes</b>:<span class=\"ltr\">28-day month: 0, 1, 28, 29<br>29-day month (leap): 0, 1, 29, 30<br>30-day month: 0, 1, 30, 31<br>31-day month: 0, 1, 31, 32</span>وكل واحد بيتركّب مع السنين <bdi dir=\"ltr\">0, 2000, 9999, 10000</bdi> وسنة كبيسة. والشهور الـ valid من 1 لـ 12، فاختبر كمان 0 و13."
   ],
   "quiz": [
    [
     "صح. الـ Verification معناه «هل إحنا بنبني الـ product صح؟»، وبيتأكد منه مقارنة بالـ spec.",
     "الـ Validation بيتأكد من احتياجات الـ user («الـ product الصح»).",
     "الـ Design ده phase في الـ development، مش process للتأكد.",
     "الـ Requirements هي اللي بنقارن بيها، مش الـ process نفسها."
    ],
    [
     "صح. الـ Validation معناه «هل إحنا بنبني الـ product الصح؟» (زي الـ UAT).",
     "الـ Verification بيتأكد مقارنة بالـ specification.",
     "الـ Design ده نشاط development بيحدد الـ structure بتاع الـ software؛ مش بيشيّك الـ product على أي حاجة. التشييك على احتياجات الـ user ده اسمه validation.",
     "الـ Requirements هي الحاجة اللي بنشيّك الـ product عليها، مش عملية التشييك نفسها؛ إنك تتأكد إن الـ user's requirement اتحقق ده validation."
    ],
    [
     "ده test صحيح (invalid boundary: لازم يترفض)، بس مش هو الوحيد.",
     "ده test صحيح (أول قيمة valid)، بس مش هو الوحيد.",
     "ده test صحيح (قيمة valid عادية)، بس مش هو الوحيد.",
     "صح. الـ 9000 هي الـ invalid boundary، والـ 9001 هي الـ valid boundary، والـ 9999 قيمة valid: كلهم test cases مفيدة للـ <bdi dir=\"ltr\">BVA/EP</bdi>."
    ],
    [
     "الـ <bdi dir=\"ltr\">«Requirement testing»</bdi> مش مصطلح من المحاضرة أصلًا؛ المحاضرة بتقسّم الـ testing لـ static (من غير تشغيل) و dynamic (والـ software شغال).",
     "الـ Static testing بيفحص حاجة <b>مش</b> شغالة.",
     "الـ <bdi dir=\"ltr\">«Analysis testing»</bdi> مش مصطلح في المحاضرة؛ إنك تختبر الـ software وهو شغال ده dynamic testing، وإنك تفحصه من غير ما تشغّله ده static.",
     "صح. الـ Dynamic testing معناه إنك تشغّل الـ software وتستخدمه."
    ],
    [
     "الـ White box بيبص على الـ code، مش على وجهة نظر الـ user.",
     "الـ Automation testing بيوصف إزاي الـ tests بتتشغّل (بـ tools)، مش technique من منظور الـ user؛ كشف الغموض في الـ specification ده من مميزات الـ black-box.",
     "الـ Manual testing معناه بس إن الـ tests بتتعمل بالإيد، وممكن يبقى black-box أو white-box. المحاضرة حاطة كشف الغموض في الـ specification تحت الـ black-box.",
     "صح. الـ Black-box testing بيشتغل بس من الـ inputs والـ expected outputs والـ spec، فبيكشف الغموض والتناقض في الـ specification ومناسب للـ testing من منظور الـ user (الـ GUI) (L2, Black-box advantages)."
    ],
    [
     "الـ Test-to-pass بيتأكد بس إن الـ software شغال بالحد الأدنى مع input عادي (<bdi dir=\"ltr\">«kindness dealing»</bdi>)؛ إنك تزقّه لحدوده ده test-to-fail.",
     "صح. بيجبره يطلع errors باستخدام input متطرف أو مش طبيعي.",
     "الـ Data testing بيقسّم الـ input data (boundaries و sub-boundaries و nulls و bad data) عشان يقلل الـ test cases؛ تعريفه مش إنه يزق الـ software لحدوده.",
     "الـ State testing بيتأكد من الـ logic بتاع البرنامج من خلال الـ states بتاعته والـ transitions بينها، مش من سلوكه مع input متطرف."
    ],
    [
     "ده الـ upper boundary لشهر فبراير في السنة الكبيسة، بس مش هو الوحيد.",
     "ده الـ upper boundary لشهر فبراير، بس مش هو الوحيد.",
     "صح. آخر يوم بيعتمد على الشهر: 28 و 29 و 30 و 31 كلهم boundaries.",
     "دي boundaries لشهور تانية، بس محتاجين كمان 28 و 29."
    ],
    [
     "الـ random test طريقة لاختيار الـ test input (زي transitions عشوائية)، مش document فيه الـ test objectives والـ scope.",
     "الـ test case هو input و conditions و expected output.",
     "صح (الـ summary كاتبها <bdi dir=\"ltr\">\"test plane\"</bdi>).",
     "الـ Dynamic testing نوع من الـ testing (تشغيل الـ software)، مش document؛ الـ document اللي فيه الـ objectives والـ scope هو الـ test plan."
    ],
    [
     "الـ 1 والـ 255 جوه قاعدة <bdi dir=\"ltr\">1–255</bdi>، يعني دول الـ VALID boundary tests؛ الـ invalid هما اللي برّه الـ range على طول.",
     "صح. واحد تحت الـ minimum وواحد فوق الـ maximum.",
     "الـ 254 والـ 255 الاتنين جوه <bdi dir=\"ltr\">1–255</bdi>، يعني الاتنين valid tests؛ الـ invalid boundaries هما اللي برّه الـ range على طول: 0 و 256.",
     "الـ 128 قيمة في نص الـ valid range، مش boundary أصلًا، وهي valid؛ الـ invalid boundaries هما 0 و 256."
    ],
    [
     "الـ class الواحدة هتشيل بس الأعمار الـ valid من 18 لـ 60؛ الـ EP محتاج كمان الـ 2 invalid classes، أقل من 18 وأكتر من 60، فيبقوا 3.",
     "فيه 2 invalid classes، وزيادة عليهم واحدة valid.",
     "صح. بين 18 و 60 (valid)، أقل من 18 (invalid)، أكبر من 60 (invalid).",
     "الـ 6 ده عدد الـ test cases في مثال الـ <bdi dir=\"ltr\">5-digit</bdi>، مش عدد الـ classes هنا."
    ],
    [
     "صح. الـ sequence دي:<span class=\"ltr\">Off → play → fast forward → fast forward</span>بتزور الأربع states كلهم.",
     "محتاجين اتنين عشان نغطي كل الـ transitions، مش كل الـ states.",
     "مش محتاجين 4 test cases (واحدة لكل state)، لأن sequence واحدة بتزور الـ 4 states كلهم:<span class=\"ltr\">off → play → fast forward → fast forward</span>",
     "الـ 8 ده عدد الـ transitions في الـ media-player diagram، مش عدد الـ test cases؛ والـ sequence الواحدة بتزور كل الـ states."
    ],
    [
     "تشغيل الـ code بـ data متطرفة ده dynamic test-to-fail؛ الـ static black-box testing مش بيشغّل الـ software خالص.",
     "صح. بيختبر من غير تشغيل وهدفه documentation كاملة وواضحة.",
     "فحص الـ internal data structures محتاج معرفة بالـ code، وده white-box testing؛ الـ static black-box testing بيراجع الـ specification.",
     "الـ Server load بيتشيّك بتشغيل الـ system تحت stress (dynamic performance testing)، مش بمراجعة الـ specification."
    ],
    [
     "صح. مع «> 9000» الـ valid class بيبدأ من 9001، فالـ 9000 هي الـ invalid boundary: القيمة اللي برا الـ range على طول ولازم تترفض. ونفس مثال المحاضرة 2: لـ «≥ 10,000» الـ 09999 هي الـ invalid left boundary والـ 10000 هي الـ valid left boundary <bdi dir=\"ltr\">(L2)</bdi>.",
     "الـ 9999 أكبر من 9000، يعني valid input من الـ class المقبول <bdi dir=\"ltr\">(L2)</bdi>.",
     "الـ 10000 أكبر من 9000، يعني valid input <bdi dir=\"ltr\">(L2)</bdi>.",
     "الـ 9999 والـ 10000 valid، فمش كل الاختيارات invalid."
    ],
    [
     "بالعكس: الـ static testing بيفحص ويراجع software مش شغال <bdi dir=\"ltr\">(L2)</bdi>.",
     "مش مصطلح في المحاضرة؛ المحاضرة 2 بتقسم الاختبار لـ static (مش شغال) وdynamic (شغال).",
     "صح. المحاضرة 2: «الـ static testing = اختبار حاجة مش شغالة (بتفحصها وتراجعها). الـ dynamic testing = تشغيل البرنامج واستخدامه».",
     "مش مصطلح في المحاضرة؛ الـ Analysis مجرد phase في Waterfall/Spiral في المحاضرة 1، مش نوع اختبار."
    ],
    [
     "الـ Design نشاط تطوير بيحدد الهيكل؛ مش بيتأكد من المنتج.",
     "الـ Requirements هي اللي بنقارن بيها، مش عملية التأكد نفسها.",
     "صح. المحاضرة 2: الـ validation = «إحنا بنبني المنتج الصح؟»، يعني بتتأكد قصاد احتياج العميل (زي الـ user acceptance testing)؛ والـ verification = «إحنا بنبني المنتج صح؟»، يعني بتتأكد قصاد الـ specification. وفاينل 2025/26 جاب نفس السؤال وإجابته Validation.",
     "الـ verification بيتأكد قصاد الـ specification؛ إنما قصاد متطلبات العميل يبقى validation <bdi dir=\"ltr\">(L2)</bdi>."
    ],
    [
     "الـ validation بيتأكد قصاد متطلبات العميل؛ قصاد الـ specification يبقى verification <bdi dir=\"ltr\">(L2)</bdi>.",
     "الـ Design نشاط تطوير؛ مش بيتأكد من حاجة قصاد الـ spec.",
     "الـ Requirements هي اللي بنقارن بيها، مش عملية التأكد.",
     "صح. المحاضرة 2: الـ verification = «إحنا بنبني المنتج صح؟»، يعني بتتأكد قصاد الـ specification (code reviews وdesign checks). وفي الـ V-model الجنب الشمال النازل (من الـ requirements spec للكود) هو الـ verification <bdi dir=\"ltr\">(L1, L2)</bdi>."
    ],
    [
     "صح. جدول مصطلحات الاختبار في المحاضرة 2: «Test Plan: مستند فيه أهداف الاختبار ونطاقه» (مثال: بيوصف نطاق اختبار الـ login). و«Test plane» هي طريقة كتابة الكويز لـ test plan.",
     "الـ random test طريقة لاختيار المدخلات، مش مستند.",
     "الـ dynamic testing نوع اختبار (تشغيل البرنامج)، مش مستند <bdi dir=\"ltr\">(L2)</bdi>.",
     "الـ test case اختبار واحد: input وconditions وexpected output؛ والـ test plan هو اللي بيحدد الأهداف والنطاق لكلهم."
    ],
    [
     "boundaries الشهور اللي 30 و31 يوم، بس ناقص 28 و29 بتوع فبراير.",
     "صح. الـ boundary value analysis بيختبر أطراف كل range صحيح <bdi dir=\"ltr\">(L2)</bdi>. وآخر يوم صحيح بيعتمد على الشهر والسنة: 28 (فبراير)، 29 (فبراير في سنة كبيسة)، 30 (أبريل ويونيو وسبتمبر ونوفمبر)، 31 (باقي الشهور). وكلهم boundaries لازم تتختبر.",
     "boundary فبراير في السنة العادية بس.",
     "boundary فبراير في السنة الكبيسة بس."
    ],
    [
     "بالعكس: الـ dynamic testing بيشغّل البرنامج ويستخدمه <bdi dir=\"ltr\">(L2)</bdi>.",
     "صح. المحاضرة 2: «الـ static testing = اختبار حاجة مش شغالة (بتفحصها وتراجعها)».",
     "الـ integration testing بيشغّل الـ modules مع بعض، يعني dynamic <bdi dir=\"ltr\">(L3)</bdi>.",
     "الـ system testing بيشغّل النظام كله، يعني dynamic <bdi dir=\"ltr\">(L1)</bdi>."
    ],
    [
     "صح. ده وصف الكتاب للـ test strategy بالنص تقريبًا <bdi dir=\"ltr\">(Book 2.1)</bdi>.",
     "اختيار False كان يمشي لو الوصف ده للـ test case، اللي هو أصغر وحدة في الـ testing؛ لكن الـ strategy هي النظرة العامة من فوق."
    ],
    [
     "اختيار True بينقل عيب من الـ manual testing للـ automation، مع إن الـ automation بيقلل وقت الـ tests المتكررة.",
     "صح. الكتاب كاتب ده كأول عيب في الـ <b>manual</b> testing، مش الـ automation <bdi dir=\"ltr\">(Book 2.1.3)</bdi>."
    ],
    [
     "صح. دي أول ميزة للـ white box testing في الكتاب <bdi dir=\"ltr\">(Book 3.1.2)</bdi>.",
     "اختيار False ينفع مع الـ black box testing، لأن الـ tester فيه مش عارف الـ code الداخلي وبيعتمد على الـ specifications."
    ],
    [
     "اختيار True بيعكس الترتيب: مفيش فايدة نضغط على الـ software لأقصى حد قبل ما وظايفه العادية تشتغل.",
     "صح. الـ tester بيبدأ بالـ <b>test-to-pass</b>، ولما الـ software يعديه بييجي الـ test-to-fail <bdi dir=\"ltr\">(Book 3.2.1)</bdi>."
    ],
    [
     "اختيار True بيخلط بين تغيير الـ input وتغيير الـ code؛ الـ mutation بيغير الـ code مش الـ data.",
     "صح. ده الـ <b>bad data</b> testing. أما الـ mutation testing فبيعمل تعديلات بسيطة في الـ source code <bdi dir=\"ltr\">(Book 3.2.3, 3.2.5)</bdi>."
    ],
    [
     "مراجعة الـ source code هي الـ structural testing (white box)، والجملة نفسها مستبعداها.",
     "صح. في الـ functional testing الـ tester بيراجع الـ behavior بس ومش بيبص على الـ code الفعلي <bdi dir=\"ltr\">(Book 2.1.1)</bdi>.",
     "الـ syntax بيتراجع في الـ static testing على الـ code، زي الـ syntax check.",
     "الـ structure بتاع الـ code هو هدف الـ structural testing، النوع العكسي."
    ],
    [
     "استخدام الـ executable form هو الـ dynamic testing، لأن البرنامج بيتشغل.",
     "المقارنة بالـ expected output محتاجة تشغيل البرنامج، فهي تبع الـ dynamic testing.",
     "الـ testing tool بتشغل الـ tests في الـ automated testing؛ الـ static ممكن يستعين بأدوات، بس اللي بيتفحص هو الـ code.",
     "صح. في الـ static testing الـ developer بيراجع الـ code سطر سطر من غير ما يشغل البرنامج <bdi dir=\"ltr\">(Book 2.1.2)</bdi>."
    ],
    [
     "صح. الـ white box testing اسمه كمان glass box testing، واسمه برضه structural testing <bdi dir=\"ltr\">(Book 3.1.2)</bdi>.",
     "الـ black box testing اسمه functional أو behavioral testing، والداخل فيه مخفي.",
     "الـ manual testing معناه إن ناس بتنفذ الـ tests من غير أدوات، ومالوش علاقة برؤية الـ code.",
     "الـ dynamic testing معناه تشغيل البرنامج، وممكن يكون black box أو white box."
    ],
    [
     "كتابة الـ source code شغل الـ developer، مش جزء من الـ testing.",
     "الـ axioms حقايق بديهية عن الـ testing؛ بنسلم بيها ومش بنطورها.",
     "صح. الكتاب بيقول إن تطوير test cases كويسة ضروري جدًا، لأن إيجاد الـ bugs معتمد عليها <bdi dir=\"ltr\">(Book 3.1.1)</bdi>.",
     "الأدوات غالبًا بتتشترى من vendor، وبرضه محتاجة test cases عشان تشتغل."
    ],
    [
     "صح. الـ test cases اللي بتراجع تركيب الـ code الفعلي اسمها structural testing أو white box <bdi dir=\"ltr\">(Book 2.1.1)</bdi>.",
     "الـ functional testing بيراجع الـ behavior بس: الـ outputs لـ inputs معينة، من غير ما يبص على الـ code.",
     "الـ static testing بيحلل البرنامج من غير تشغيل، فمش بيختبر الـ code بيشتغل إزاي وهو شغال.",
     "الـ black box testing اسم تاني للـ functional testing، والـ code مخفي عن الـ tester."
    ],
    [
     "الـ static testing بيراجع صحة الـ code والـ logic من غير تشغيل، فمفيش response نشوفه.",
     "ده بيشغل البرنامج بس هدفه مسارات الـ code الداخلية، مش مجرد رد الـ system.",
     "صح. الـ dynamic testing بيتعمل عشان نشوف رد الـ system على predefined inputs <bdi dir=\"ltr\">(Book 2.1.2)</bdi>.",
     "الـ structural testing بيراجع تركيب الـ code الفعلي، مش الـ response."
    ],
    [
     "دي صفة مكتوبة في القايمة: يكون explorative ويدخل في مواقف مش معروفة <bdi dir=\"ltr\">(Book 2.2.2)</bdi>.",
     "دي صفة مكتوبة: يكون sharp وياخد باله من التغييرات الصغيرة <bdi dir=\"ltr\">(Book 2.2.2)</bdi>.",
     "دي صفة مكتوبة، ومطلوبة وهو بيقول للـ developers إن الـ software فيه نقص <bdi dir=\"ltr\">(Book 2.2.2)</bdi>.",
     "صح. دي مش موجودة في قايمة الصفات العشرة بتاعة الكتاب، فهي اختيارية للـ tester عمومًا <bdi dir=\"ltr\">(Book 2.2.2)</bdi>."
    ],
    [
     "صح. كل technique بتستهدف جزء معين: مثلًا الـ black box بيراجع الـ features والـ behavior، والـ white box بيراجع قوة الـ code وثباته <bdi dir=\"ltr\">(Book Unit 3, Introduction)</bdi>.",
     "اختيار False معناه إن technique واحدة تنفع لكل حاجة، والكتاب بيقول إن الشركات لازم تختار المناسب للي عايزة تختبره."
    ],
    [
     "صح. الكتاب شارح طريقتين للـ static black box: الـ High Level والـ Low Level Specification Test Technique <bdi dir=\"ltr\">(Book 3.2)</bdi>.",
     "اختيار False بيتجاهل إن الـ specification بتتراجع الأول من فوق (high level) وبعدها بالتفصيل (low level)."
    ],
    [
     "صح. النوعين ليهم مميزات وعيوب، والخبراء شايفين إن استخدامهم مع بعض بيدي نتيجة أحسن <bdi dir=\"ltr\">(Book 3.1.2)</bdi>.",
     "اختيار False معناه نستخدم نوع واحد بس، وساعتها يا الـ code الداخلي يا وجهة نظر المستخدم هتفضل من غير اختبار."
    ],
    [
     "دي techniques للـ dynamic black box: بتشغل الـ software بـ data.",
     "صح. الـ specification بتتختبر بالـ High Level والـ Low Level Specification Test Technique <bdi dir=\"ltr\">(Book 3.2)</bdi>.",
     "الـ random testing بيدي inputs عشوائية للـ software وهو شغال، والـ mutation بيغير الـ code؛ ولا واحد فيهم بيراجع الـ specification.",
     "الـ data testing والـ state testing هم dynamic techniques محتاجة الـ software يكون شغال."
    ],
    [
     "الـ glass box اسم تاني للـ white box testing، عكس الـ black box.",
     "الـ mutation testing بيعدل الـ source code، فمش technique للـ high level black box.",
     "صح. الـ state based testing بيستخدم في الـ high level black box testing، خصوصًا مع الـ object oriented programming <bdi dir=\"ltr\">(Book 3.2.4)</bdi>.",
     "دي static technique بتراجع تفاصيل الـ specification زي الـ completeness والـ accuracy."
    ],
    [
     "الـ state testing بيراجع الـ states والـ transitions بتاعة الـ software وهو شغال.",
     "صح. الـ equivalence partitioning بيجمع الـ test cases دي في class واحدة، فـ test case واحدة من كل class كفاية <bdi dir=\"ltr\">(Book 3.2.2)</bdi>.",
     "الـ random testing بيدي inputs عشوائية ويقارن الناتج بالمتوقع، ومش بيجمع الـ test cases في مجموعات.",
     "الهدف الأساسي للـ mutation testing هو مراجعة سلوك الـ code بعد تعديله."
    ],
    [
     "الـ white box testing بيتعمل على مستوى الـ source code، من ناحية المبرمج.",
     "الـ automation معناه تشغيل الـ tests بـ tool، ومش مرتبط بوجهة نظر المستخدم ولا بالـ specifications.",
     "الـ manual testing معناه إن ناس بتنفذ الـ tests؛ ممكن الـ tester يمثل دور المستخدم، بس الكتاب مش ناسب له الميزة دي بتاعة الـ specifications.",
     "صح. دي الميزة رقم 4 للـ black box testing <bdi dir=\"ltr\">(Book 3.1.1)</bdi>."
    ],
    [
     "الـ test to pass بيراجع التشغيل العادي، ومش بيضغط على الـ software ولا بيحاول يكسره.",
     "صح. الـ test-to-fail بيدي قيم قصوى وغلط عشان يشوف الـ software ممكن يتكسر إزاي <bdi dir=\"ltr\">(Book 3.2.1)</bdi>.",
     "الـ data testing بيختبر بيانات الـ input والـ output والقيم الوسيطة؛ جزء الـ boundary فيه بيلمس الحدود، لكن الضغط لحد الكسر هو تعريف الـ test to fail.",
     "الـ state testing بيراجع حالات الـ software والـ transitions بينها."
    ],
    [
     "اسمه التاني هو equivalence classing.",
     "الـ data testing فيه boundary و sub-boundary و nulls و bad data، والكتاب مش مديله الاسم ده.",
     "صح. الكتاب بيقول إن الـ random testing اسمه كمان Gorilla testing أو Adhoc testing <bdi dir=\"ltr\">(Book 3.2.5)</bdi>.",
     "الـ test to pass بيستخدم inputs عادية ومتخططة، عكس الاختبار من غير تخطيط."
    ]
   ],
   "extra": [
    [
     "القيمتين في نفس الـ valid class؛ والـ 2 invalid classes ماتختبروش.",
     "التلاتة من الـ valid class، فالـ invalid classes اتفوّتت.",
     "دول بيغطوا الـ 2 invalid classes بس؛ والـ valid class ناقصة.",
     "صح. الـ 3 في الـ invalid class بتاعة «أقل من 6»، والـ 8 في الـ valid class <bdi dir=\"ltr\">6–12</bdi>، والـ 15 في الـ invalid class بتاعة «أكتر من 12»."
    ],
    [
     "الـ 50 قيمة في النص؛ والـ invalid boundaries اللي هي 0 و 100 ناقصين.",
     "صح. الـ 1 والـ 99 هما الـ valid edges؛ والـ 0 والـ 100 بره على طول (زي 0 و 256 في الـ text field بتاع <bdi dir=\"ltr\">1–255</bdi>).",
     "دول الـ invalid boundaries بس؛ والـ valid edges اللي هما 1 و 99 ناقصين.",
     "دول جوه الـ range ومش هما الأطراف."
    ],
    [
     "الـ 100 هي أقل قيمة البرنامج بيقبلها، يعني هي الـ VALID left boundary (زي 10000 في المحاضرة)؛ الـ invalid هي اللي تحتها على طول.",
     "الـ 1000 هي الـ invalid <b>RIGHT</b> boundary (فوق 999 على طول).",
     "صح. هي تحت أقل قيمة valid على طول، زي 09999 في مثال المحاضرة.",
     "الـ 550 قيمة valid في النص (زي 50000 في مثال المحاضرة)، مش boundary؛ الـ invalid left boundary هي 99."
    ],
    [
     "صح. الأول اتأكد إنه شغال بالحد الأدنى بـ input عادي، وبعدين اضغط عليه بالـ test-to-fail.",
     "الـ Test-to-fail بييجي بعد الـ test-to-pass، زي ما بتعمل crash-test للعربية بعد ما تسوقها عادي بس.",
     "الـ Static testing مابيشغّلش الـ software، فهو مش approach من الـ dynamic black-box.",
     "الـ Debugging بيصلّح الـ bugs؛ مش approach للـ dynamic black-box test."
    ],
    [
     "المحاضرة بتقول إن شكله test-to-pass، بس إنت كمان بتجبره يطلع error، فغالبًا في الآخر هو الاتنين.",
     "صح. هو بيختبر error message متحددة في الـ spec (test-to-pass) بس كمان بيجبره يطلع error (test-to-fail)، فغالبًا هو الاتنين."
    ],
    [
     "صح. الفكرة إننا <b>نقلل</b> عدد الـ tests؛ والـ exhaustive testing مش واحدة من الـ 5 طرق.",
     "إنك تزور كل state مرة على الأقل ده way 1 من الـ 5 ways بتوع المحاضرة لتقليل الـ states والـ transitions، يعني هو موجود في الليستة.",
     "إنك تختبر كل الـ error states والرجوع منها ده way 4 من الـ 5 ways، يعني موجود في الليستة.",
     "إنك تختبر الـ least common paths ده way 3 من الـ 5 ways (بعد كل state مرة والـ most common transitions)، يعني موجود في الليستة."
    ],
    [
     "كل unique state ممكن الـ software يبقى فيها دي item 1 من اللي الـ state transition map بتوضحه، يعني الـ map محتاجاها.",
     "الـ input أو الـ condition اللي بتنقل الـ software من state للي بعدها دي item 2 في الـ map (الأسهم)، يعني الـ map محتاجاها.",
     "صح. الـ map بتترسم من وجهة نظر الـ user؛ وسطور الـ code دي بتاعة الـ white-box testing.",
     "الـ conditions اللي بتتعمل والـ output اللي بيطلع لما state تتدخل أو تتساب دي item 3 في الـ map، يعني الـ map محتاجاها."
    ],
    [
     "الـ stop من FAST PLAY بيروح لـ PLAY، مش OFF (الـ stop من PLAY أو FAST FORWARD بس هو اللي بيروح لـ OFF).",
     "صح. الترتيب هو:<span class=\"ltr\">OFF → FAST FORWARD → PLAY → FAST PLAY</span>والـ stop من FAST PLAY بيرجعك لـ PLAY.",
     "إنت كنت في FAST PLAY قبل آخر input؛ والـ stop بيطلعك منها.",
     "الـ play من FAST FORWARD نقلك لـ PLAY في الخطوة التانية وماارجعتلهاش تاني."
    ],
    [
     "الـ QC مركز على الـ product وتصحيحي؛ وأمثلته الـ unit والـ system testing.",
     "الـ Validation بيسأل «هل إحنا بنبني الـ product الصح؟»، زي الـ user acceptance testing.",
     "الـ Integration testing بيختبر الـ interfaces بين الـ modules.",
     "صح. الـ QA مركز على الـ process ووقائي؛ وأمثلته الـ process audits والـ checklists."
    ],
    [
     "بالعكس: إنك مش محتاج تفهم الـ code دي ميزة.",
     "صح. ده مذكور ضمن عيوب الـ black-box.",
     "المحاضرة بتعتبر سرعة عمل الـ test cases ميزة.",
     "الـ Black-box testing مناسب للـ testing من وجهة نظر الـ user (الـ GUI)."
    ],
    [
     "غلط. الـ Validation بيسأل «إحنا بنبني المنتج الصح؟» زي الـ user acceptance testing.",
     "غلط. الـ QC مركز على الـ product وهو corrective، زي الـ unit والـ system testing.",
     "صح. الـ Verification معناه إننا بنبني المنتج صح (زي الـ code reviews والـ design checks).",
     "غلط. الـ Acceptance testing بيعمله الـ user أو العميل على المنتج."
    ],
    [
     "غلط. الاتنين متبدلين.",
     "صح. الـ QA مركز على الـ process وهو preventive، والـ QC مركز على الـ product وهو corrective."
    ],
    [
     "غلط. الـ test plan هو document فيه الـ objectives والـ scope.",
     "صح. الـ test case فيها الـ input والـ conditions والـ expected output.",
     "غلط. الـ bug عيب بيطلّع نتايج مش مقصودة، زي زرار الـ login اللي مش شغال.",
     "غلط. الـ Validation بيتأكد إننا بنبني المنتج الصح للـ user."
    ],
    [
     "صح. الـ Integration testing بيختبر الـ interfaces بين الـ modules (الـ payment مع الـ billing).",
     "غلط. الـ Unit testing بيختبر أصغر component، يعني function أو module لوحده.",
     "غلط. الـ System testing بيختبر سلوك الـ system كله مع الـ specifications.",
     "غلط. الـ Acceptance testing بيعمله الـ user أو العميل."
    ],
    [
     "غلط. المحاضرة ماسمتهوش structural، هو بيركز على الـ functionality من غير الـ internal logic.",
     "غلط. الـ Static testing هو فحص حاجة مش شغالة، والـ black-box ممكن يبقى static أو dynamic.",
     "غلط. الـ Unit testing هو test level لأصغر component.",
     "صح. الـ Black-box (functional) testing اسمه كمان behavioral testing."
    ],
    [
     "صح. الـ tester بيتصرف كأنه عميل وبيختبر الـ functions من الـ GUI بس.",
     "غلط. ده بالظبط مثال الـ ATM في المحاضرة."
    ],
    [
     "غلط. إنك تشغّل الـ software وتستخدمه ده الـ dynamic testing.",
     "صح. الـ Static testing هو إنك تختبر حاجة مش شغالة (بتفحصها وتراجعها)."
    ],
    [
     "غلط. الـ Static testing مش بيشغّل الـ software.",
     "صح. الـ Dynamic black-box اسمه كمان exploratory أو behavioral testing.",
     "غلط. الـ State testing بيختبر الـ states والـ transitions، وهو technique مش اسم تاني.",
     "غلط. الـ Verification بيسأل إذا كنا بنبني المنتج صح، زي الـ code reviews."
    ],
    [
     "غلط. ده الـ test-to-fail.",
     "غلط. ده الـ static black-box testing.",
     "صح. الـ Test-to-pass «بالراحة عليه» بيستخدم حالات عادية والـ boundaries والـ sub-boundaries والـ default data.",
     "غلط. دي طريقة من طرق تقليل الـ states في الـ state testing."
    ],
    [
     "غلط. المحاضرة بتقول ماتستغربش لو لقيت bugs حتى في الـ test-to-pass.",
     "صح. الـ test-to-pass بيكشف bugs قبل الـ test-to-fail، وممكن تلاقي bugs حتى فيه."
    ],
    [
     "صح. فكفاية نختبر case واحدة من كل class.",
     "غلط. ده تعريف الـ boundary condition.",
     "غلط. ده الـ software state.",
     "غلط. ده الـ test plan."
    ],
    [
     "صح. بيقلل بشكل منظم الـ test cases الكتير لمجموعة أصغر بكتير، ومع كده الـ coverage كويس.",
     "غلط. المحاضرة قالت الميزة دي بالظبط."
    ],
    [
     "غلط. كده بنختبر الأطراف الـ valid بس، وناقص الـ invalid classes الاتنين وقيمة في النص.",
     "غلط. الـ invalid tests المفروض تبقى بره الـ range بواحد (1 و 9)، وناقص قيمة valid في النص.",
     "غلط. المثال مش بياخد واحدة بس من كل class، ده كمان بيختبر الـ valid boundaries اللي هي 2 و 8.",
     "صح. زي <bdi dir=\"ltr\">3,&nbsp;4,&nbsp;7,&nbsp;10,&nbsp;11</bdi> بالظبط: واحد تحت (invalid)، والطرف الأولاني، وقيمة في النص، والطرف التاني (valid)، وواحد فوق (invalid)."
    ],
    [
     "غلط. دي الـ valid tests بس، وناقص الـ special value والـ invalid boundaries الاتنين.",
     "غلط. ناقص الـ special value اللي هي 0000 وقيمة valid في النص.",
     "صح. الـ special value ثم الـ invalid left ثم الـ valid left ثم الـ valid mid ثم الـ valid right ثم الـ invalid right، زي مثال المحاضرة بالظبط.",
     "غلط. الـ boundaries هي القيم اللي على الطرف (1000 و 9999)، وناقص الـ invalid left اللي هي 0999."
    ],
    [
     "غلط. الـ invalid left boundary هي 09999.",
     "صح. الـ 00000 هي الـ invalid special value.",
     "غلط. الـ valid left boundary هي 10000.",
     "غلط. الـ valid mid هي 50000."
    ],
    [
     "صح. بنختبر 1 والـ maximum و 0 و <bdi dir=\"ltr\">max+1</bdi>.",
     "غلط. كده ناقص القيم الـ invalid اللي بره الحدود بواحد، اللي هي 0 و 17.",
     "غلط. قيمة في النص لوحدها مش بتختبر أي boundary.",
     "غلط. دي كلها invalid، وناقص الأطراف الـ valid اللي هي 1 و 16."
    ],
    [
     "غلط. ده الـ objective بتاع الـ equivalence partitioning.",
     "غلط. دي الـ state transitions.",
     "غلط. ده الـ test plan.",
     "صح. زي حافة الجرف، والـ bugs بتزيد عند الـ boundaries."
    ],
    [
     "غلط. الـ keyboard input متصنف data.",
     "غلط. الـ mouse clicks متصنفة data.",
     "صح. الجزء بتاع الـ program هو الـ executable flow والـ transitions والـ logic والحسابات.",
     "غلط. الـ disk files والـ printouts متصنفين data."
    ],
    [
     "غلط. الـ boundary conditions مذكورة.",
     "صح. دي طريقة لتقليل الـ state testing، مش أساس لتقسيم الـ data (اللي هو الـ boundary والـ sub-boundary والـ nulls والـ bad data).",
     "غلط. الـ nulls مذكورة.",
     "غلط. الـ bad data مذكورة."
    ],
    [
     "صح. الـ software state هي الحالة أو الـ mode اللي الـ software فيه، زي الـ pencil والـ airbrush في Paint.",
     "غلط. المحاضرة استخدمت المثال ده بالظبط."
    ],
    [
     "صح. في الـ startup الـ pencil هو اللي متختار، مش الـ airbrush.",
     "غلط. مساحة الرسم الفاضية جزء من الـ startup state.",
     "غلط. الأسود على الأبيض جزء من الـ startup state.",
     "غلط. اسم الـ document <bdi dir=\"ltr\">\"untitled\"</bdi> جزء من الـ startup state."
    ],
    [
     "غلط. المحاضرة بتقول نعمل الـ map من وجهة نظر الـ user.",
     "غلط. الـ database design مالوش علاقة بالـ state map.",
     "غلط. وجهة نظر الـ manager مش مذكورة.",
     "صح. المحاضرة بتقول اعمل الـ map من وجهة نظر الـ user للـ software."
    ],
    [
     "غلط. الـ stop بيودّي لـ OFF من PLAY ومن FAST FORWARD بس، لكن من FAST PLAY بيودّي لـ PLAY.",
     "صح. الجدول بيقول:<span class=\"ltr\">FAST PLAY + stop → PLAY</span>",
     "غلط. بنوصل لـ FAST FORWARD من FAST PLAY بزرار الـ fast forward مش الـ stop.",
     "غلط. مفيش stop بيلف على FAST PLAY نفسها."
    ],
    [
     "غلط. بنوصل لـ PLAY بعد تاني ضغطة، وفيه ضغطتين كمان بعدها.",
     "غلط. بنوصل لـ FAST PLAY بعد تالت ضغطة، والـ fast forward الأخيرة بتطلّعنا منها.",
     "صح. التتبع هو:<span class=\"ltr\">OFF -ff→ FAST FORWARD -play→ PLAY -ff→ FAST PLAY -ff→ FAST FORWARD</span>",
     "غلط. مفيش stop اتضغط، فمش هنرجع لـ OFF بعد البداية."
    ],
    [
     "غلط. الـ play من FAST FORWARD بيودّي لـ PLAY، والـ FAST PLAY بنوصلها من PLAY بالـ fast forward.",
     "صح. الجدول بيقول:<span class=\"ltr\">FAST FORWARD + play → PLAY</span>"
    ],
    [
     "غلط. test case واحدة كفاية بس عشان نزور كل الـ states، مش كل الـ transitions.",
     "صح. الـ TC1 والـ TC2 مع بعض بيغطوا الـ 8 transitions.",
     "غلط. فيه 4 states، بس الـ transitions بتتغطى بـ 2 test cases.",
     "غلط. الـ 8 هي عدد الـ transitions، مش عدد الـ test cases."
    ]
   ]
  },
  "3": {
   "notes": [
    {
     "h": "الـ white-box testing بيعمل إيه",
     "pts": [
      "تقسيمة الـ unit:<br>(1) <b>الـ Static white-box</b>: فحص الـ design والـ code، والـ formal review، والـ coding standards and guidelines، والـ code review checklist.<br>(2) <b>الـ Dynamic white-box</b>: مقارنته بالـ debugging، والـ testing the pieces، والـ data coverage، والـ code coverage.",
      "الـ White-box testing بيساعد الـ tester إنه:<br>(1) يختبر الـ <b>independent paths</b> جوه الـ unit أو الـ module<br>(2) يختبر <b>الـ logical correctness</b> (الـ conditions لما تبقى true ولما تبقى false)<br>(3) يختبر الـ <b>loops</b>، وبالذات عند الـ boundaries بتاعتها، و<b>يتأكد من الـ operational boundary correctness</b><br>(4) يختبر الـ <b>internal data structures</b> ويتأكد إنها valid.",
      "اسمه كمان <b>glass box</b> أو <b>structural</b> أو <b>open box</b> أو <b>clear box</b> testing، عشان بيفحص الشغل الداخلي.",
      "الـ <b>Static white-box</b> (فحص الـ design والـ code) ليه 3 أجزاء:<br>• الـ <b>Formal Review</b> (الـ peer review والـ walkthrough والـ inspection)<br>• الـ <b>Coding Standards and Guidelines</b><br>• الـ <b>Code Review Checklist</b>.",
      "شكل (شجرة الـ Static White Box Testing): الـ box اللي فوق <b>Static White Box Testing</b> طالع منه أسهم لتحت لـ 3 boxes، هما الـ <b>Formal Review</b> و<b>Coding Standards and Guidelines</b> و<b>Code Review Checklist</b>.<br>ومن الـ Formal Review طالعين 3 أسهم لـ <b>Peer Review</b> و<b>Walkthrough</b> و<b>Inspection</b>.<br>وعلى الشمال فيه label بالطول مكتوب فيه <bdi dir=\"ltr\">«Examining the Design and Code»</bdi>.<br>وتحت الشجرة: <bdi dir=\"ltr\">«For a successful formal review, 4 essential elements are required: 1- Identify Problems 2- Follow Rules 3- Prepare 4- Write a Report»</bdi>. والـ slide اللي بعدها بتعيد نفس الشجرة."
     ],
     "figH": {
      "qa-static-wb": "الـ Static white-box testing وأجزاؤه التلاتة وأنواع الـ formal review"
     }
    },
    {
     "h": "الـ Formal review",
     "pts": [
      "اجتماعات رسمية بين الـ programmers والـ testers عشان يفحصوا الـ design والـ code بتوع الـ software.",
      "<b>4 عناصر أساسية</b>:<br>(1) الـ <b>Identify problems</b>: نطلّع المشاكل في الـ design والـ code<br>(2) الـ <b>Follow rules</b>: مجموعة rules ثابتة، زي عدد سطور الـ code اللي بتتراجع في اليوم والوقت المستهلك<br>(3) الـ <b>Prepare</b>: كل مشارك بيحضّر وبيساهم<br>(4) الـ <b>Write a report</b>، يعني report بيلخص النتايج، ويبقى متاح للـ development team.",
      "الـ <b>Peer review</b>: فيه programmer ساعد في تصميم الـ architecture أو الـ code، ومعاه programmers أو testers تانيين بيعملوا review.",
      "الـ <b>Walkthrough</b>: الـ programmer اللي <b>كتب</b> الـ code بيعرضه على group من <b>5 أو 6</b> programmers و testers. اللي بيعرض بيقرا الـ code سطر سطر أو function function، و<b>بيشرح كل function وكل سطر code معناه إيه</b>. والـ comments والـ queries المهمة بيترد عليها خلال الـ walkthrough session.",
      "الـ <b>Inspection</b>: اللي بيعرض <b>مش هو الـ programmer الحقيقي</b>. الـ inspectors بيراجعوا الـ code من <b>وجهة نظر الـ user والـ tester</b>."
     ]
    },
    {
     "h": "الـ Coding standards and guidelines",
     "pts": [
      "الـ <b>Standards</b> هي rules <b>لازم نلتزم بيها</b> (mandatory). الـ <b>Guidelines</b> هي تعليمات <b>بتخلّي الشخص يقدر يمشي على مجموعة standards</b> (<b>مش mandatory أوي</b>).",
      "<b>3 أسباب</b> نمشي عليهم:<br>(1) الـ <b>Reliability</b>: الـ code المكتوب على أساس الـ standards والـ guidelines بيبقى reliable و secure أكتر من اللي مش مكتوب كده<br>(2) الـ <bdi dir=\"ltr\"><b>Readability / Maintainability</b></bdi>: الـ code ده أسهل في الفهم والـ maintenance<br>(3) الـ <b>Portability</b>: الـ code لازم يبقى portable كفاية إنه يشتغل على hardware مختلف و compilers مختلفة.<br><b>ولما الـ standards والـ guidelines تتطبق، بيبقى أسهل على الناس إنهم يوصلوا للـ code (access).</b>"
     ]
    },
    {
     "h": "الـ Generic code review checklist",
     "pts": [
      "<b>الـ Data reference errors</b> (كلام الـ slide): دي errors سببها استخدام variables أو constants أو arrays أو strings أو records مش متعرّفة (declared) أو متعملهاش initialize صح قبل ما نستخدمها ونعملها reference. نتأكد:<br>(أ) لو فيه أي un-initialized variables بيتعملها reference<br>(ب) لو قيم الـ subscripts (integer) بتاعة الـ arrays والـ strings جوه حدود الـ array أو الـ string dimension<br>(ج) لو فيه أي <bdi dir=\"ltr\">«off-by-one»</bdi> errors في عمليات الـ indexing أو الـ references للـ arrays<br>(د) لو فيه variable مستخدم في مكان كان الـ constant هيشتغل فيه أحسن (<b>مثال: لما بنشيك على الـ boundary بتاعة array</b>).",
      "<b>الـ Data declaration errors</b> بتحصل بسبب declaration غلط للـ variables والـ constants. نتأكد:<br>(أ) إن الـ variables واخدة الـ length والـ type والـ storage class الصح<br>(ب) لو الـ variable اتعمله initialize <b>وقت الـ declaration</b>، ونحلل كمان هل الـ initialization صح ومتوافق مع الـ type بتاعه<br>(ج) لو فيه variables أساميها شبه بعض<br>(د) لو فيه variables متعرّفة بس عمرها ما اتعملها reference أو اتعملها reference مرة واحدة بس <b>(المفروض تبقى constant)</b>.",
      "<b>الـ Computation errors</b> بتظهر بسبب errors في الحسابات، <b>يعني النتايج المتوقعة مابتطلعش بسبب حسابات غلط</b>. نتأكد:<br>(أ) لو فيه حسابات بتستخدم variables من data types مختلفة (مثال: جمع integers على floating point numbers)<br>(ب) لو فيه حسابات بتستخدم variables من نفس الـ data type بس حجمها مختلف (مثال: جمع long integers على short integers)<br>(ج) لو ممكن يحصل overflow في نص عملية حسابية<br>(د) لو ممكن الـ divisor يبقى صفر في أي وقت.",
      "الـ <b>Comparison errors</b> بتحصل في الـ boundary conditions زي:<span class=\"ltr\">'less than, greater than, equal, not equal, and true or false'</span>نتأكد:<br>(أ) إن الـ comparison صح (مثال: استخدام <bdi dir=\"ltr\">&lt;</bdi> بدل <bdi dir=\"ltr\">&lt;=</bdi>)<br>(ب) إن الـ operands بتوع الـ Boolean operator صح (مثال: نشيك لو فيه integer variable فيه قيم integer مستخدم في Boolean calculation).",
      "• الـ <b>Control flow errors</b> بتظهر بسبب سلوك غلط للـ loops والـ control structures في اللغة.<br>• الـ <b><bdi dir=\"ltr\">Input/output</bdi> errors</b> ليها علاقة بـ errors زي القراية من file، أو استقبال input من الـ keyboard أو الـ mouse، أو الكتابة على output device زي file أو الشاشة."
     ]
    },
    {
     "h": "ملحوظة على slide «الـ zero بيبقى true»",
     "pts": [
      "الـ slide بتاعة الـ Comparison Errors بتقول: «في لغة C، الـ zero بيتعتبر true والـ non-zero بيتعتبر false». والـ MCQ في الـ summary بيكرر ده وإجابته <bdi dir=\"ltr\">«C language»</bdi>.",
      "<b>في C الحقيقية الموضوع بالعكس</b>: الـ 0 هو false وأي قيمة non-zero هي true. لو الامتحان كرر جملة الـ slide، اختار <bdi dir=\"ltr\">«C language»</bdi>. المقصود من الـ slide إن خلط الـ integers بالـ Booleans مصدر لـ comparison errors."
     ]
    },
    {
     "h": "الـ Dynamic white-box testing",
     "pts": [
      "هو <b>validation check</b>: بنشغّل test cases بقيم input عشان نتأكد إن الـ application شغال حسب الـ spec طول فترة التشغيل.",
      "بيغطي:<br>(أ) testing للـ low-level functions أو procedures أو subroutines أو libraries مباشرةً<br>(ب) testing للبرنامج كله من الـ top level، ونعدل الـ test cases على حسب اللي نعرفه عن طريقة شغله<br>(ج) نقرا الـ variables والـ state information عشان نتأكد إن الـ tests بتعمل اللي اتصممت عشانه، ونجبر الـ software يعمل حاجات صعب تتختبر في الظروف العادية.",
      "<b>الـ Dynamic white-box testing مقابل الـ debugging</b>: الـ testing <b>بيلاقي</b> الـ bugs؛ والـ debugging <b>بيصلّح</b> الـ bugs اللي اتلاقت في الـ testing.",
      "الـ <b>Testing the pieces</b> معناه الـ unit والـ integration testing.<br>استراتيجيات الـ Integration testing (في الشكل): الـ <b>Bottom-up</b> و<b>Top-down</b> و<b>Umbrella approach</b>.",
      "شكل (Unit and Integration Testing): فيه box مكتوب فيه <b>Integration testing</b> طالع منه خط بيتقسم لـ 3 أسهم لتحت رايحين لـ <b>Bottom Up Testing</b> و<b>Top Down Testing</b> و<b>Umbrella Approach Testing</b>."
     ],
     "figH": {
      "qa-integration": "استراتيجيات الـ integration testing التلاتة: <bdi>bottom-up</bdi> و <bdi>top-down</bdi> و <bdi>umbrella</bdi>"
     }
    },
    {
     "h": "الـ Data coverage والـ code coverage",
     "pts": [
      "الـ <b>Data coverage</b>: الـ data بتتتبع بالكامل جوه الـ software (القيم المتخزنة في الـ variables والـ constants والـ arrays والـ data structures؛ والـ input من الكيبورد والماوس، والـ files، والـ input والـ output بتوع الشاشة، واللي بيتبعت للـ modems والـ networks وهكذا).<br>في طريقة الـ data coverage، الـ code بيتقسم لـ <b>data و states</b>، <b>مربوطة بالـ program flow</b>، وده شبه الـ black-box testing، فسهل نربط الـ white-box cases بالـ black-box cases.<br>أنواعه: <b>Data flow</b> و<b>Sub-boundaries</b> و<b>Error forcing</b>.",
      "الـ <b>Code coverage</b> ليه 3 أنواع: <b>Statement coverage</b> و<b>Path coverage</b> (branch) و<b>Condition coverage</b>.",
      "شكل (4.2.4 Code Coverage): فيه box مكتوب فيه <b>Code Coverage</b> طالع منه سهم واحد بيتقسم لـ 3 أسهم رايحين لـ <b>Statement Coverage</b> و<b>Path Coverage</b> و<b>Condition Coverage</b>. ونفس الشكل موجود في slide الـ statement coverage و slide الـ path coverage.",
      "الـ <b>Statement coverage</b>: كل statement تتنفذ مرة واحدة على الأقل. مثال: 4 سطور PRINT ورا بعض، فـ test واحد بيشغّلهم كلهم.",
      "الـ code بتاع الـ Statement coverage:<pre>1: PRINT \"Good Morning\"\n2: PRINT \"Be Positive\"\n3: PRINT \"Today is a Great Day\"\n4: END</pre>",
      "الـ <b>Path coverage</b>: كل path (الـ branch-ين بتوع كل IF). مثال:<span class=\"ltr\">IF Date$ = \"25-12-2008\" → PRINT \"MERRY CHRISTMAS\"</span>فيه 2 tests: لو <bdi dir=\"ltr\">Date&nbsp;=&nbsp;25-12-2008</bdi> بيشغّل <bdi dir=\"ltr\">1,2,3,4,5,6,7</bdi>؛ وأي تاريخ تاني بيشغّل <bdi dir=\"ltr\">1,2,5,6,7</bdi>.",
      "الـ code بتاع الـ Path coverage:<pre>1: PRINT \"Good Morning\"\n2: IF Date$ = \"25-12-2008\" then\n3: PRINT \"MERRY CHRISTMAS\"\n4: END IF\n5: PRINT \"The date id:\"; Date$\n6: PRINT \"The time:\"; Time$\n7: END</pre>"
     ],
     "figH": {
      "qa-code-coverage": "الأنواع التلاتة للـ code coverage: الـ statement والـ path والـ condition"
     }
    },
    {
     "h": "مثال محلول على الـ Condition coverage",
     "figH": {
      "qa-condition-coverage": "جرّب: شغّل الـ 4 test cases عشان توصل لـ full condition coverage"
     }
    },
    {
     "h": "الـ Test cases للـ full condition coverage"
    },
    {
     "h": "ليه الـ condition coverage محتاج cases أكتر",
     "pts": [
      "الـ Branch coverage محتاج 2 tests بس (الـ IF كله true مرة و false مرة). أما في الـ <b>full condition coverage</b> (وده جدول الـ slide اللي عنوانه <bdi dir=\"ltr\">\"Test&nbsp;cases for a Full Condition&nbsp;Coverage\"</bdi>)، المحاضرة بتختبر <b>كل combination</b> للـ 2 sub-conditions (جزء الـ Date <bdi dir=\"ltr\">true/false</bdi> مع جزء الـ Time <bdi dir=\"ltr\">true/false</bdi>)، فبيطلع <b>الـ 4 test cases</b> اللي في الجدول؛ وآخر واحد بس هو اللي بينفذ line 3:<span class=\"ltr\">(25-12-2008, 00:00:00)</span>",
      "التمرين اللي في الآخر (triangle problem) اتحل في Lecture 4."
     ]
    },
    {
     "h": "الـ Exercise 1: الـ statement coverage لـ eval()",
     "pts": [
      "<b>السؤال</b>: اكتب الـ statement coverage test cases للبرنامج اللي في النص الإنجليزي.",
      "<b>الإجابة</b>: <b>test case واحد</b> كفاية:<span class=\"ltr\"><b>X = 2, Y = 0, A = 4</b></span>(والـ A ممكن تبقى أي قيمة). بيخلّي الشرطين true، فالسطرين بيتنفذوا:<span class=\"ltr\">A = 4/2 = 2, then A = 3</span>",
      "الفكرة: عشان توصل لـ <bdi dir=\"ltr\"><b>A = A/X</b></bdi> محتاج <bdi dir=\"ltr\">X &gt; 1</bdi> <b>و</b> <bdi dir=\"ltr\">Y = 0</bdi>؛ ولو اخترت <bdi dir=\"ltr\"><b>X = 2</b></bdi> الـ IF التانية بتتحقق لوحدها. والسؤال ده جه في <bdi dir=\"ltr\"><b>final 2025/26</b></bdi> وفي <bdi dir=\"ltr\"><b>midterm 2026/27</b></bdi>."
     ]
    },
    {
     "h": "تمرين: الـ triangle problem",
     "pts": [
      "تمرين: طبّق الـ black box والـ white box على الـ triangle problem.",
      "وضّح الـ <b>Function testing</b> والـ <b>statement</b> والـ <b>Branch or condition</b> والـ <b>Path</b> coverage بتوع الـ triangle problem.",
      "الـ Pseudocode:<pre>read a,b,c;\ntype = \"scalene\";\nif (a == b or a == c or b == c)\n  type = \"isosceles\";\nif (a == b and a == c)\n  type = \"equilateral\";\nif (a &gt;= b+c or b &gt;= a+c\n    or c &gt;= a+b)\n  type = \"not a triangle\";\nif (a &lt;= 0 or b &lt;= 0 or c &lt;= 0)\n  type = \"bad inputs\";\nprint type</pre>"
     ]
    }
   ],
   "cards": [
    "الـ glass box والـ structural والـ open box والـ clear box testing.",
    "الـ Formal review، الـ coding standards and guidelines، الـ code review checklist.",
    "نحدد المشاكل (identify problems)، ونمشي على الـ rules (follow rules)، ونحضّر (prepare)، ونكتب report (write a report).",
    "الـ Peer review، الـ walkthrough، الـ inspection.",
    "اللي كتب الـ code بيعرضه سطر سطر على group من 5 أو 6 programmers و testers.",
    "اللي بيعرض مش هو اللي كتب الـ code؛ والـ inspectors بيراجعوا من وجهة نظر الـ user والـ tester.",
    "الـ Standards هي rules إلزامية (mandatory)؛ والـ guidelines تعليمات بتساعدك تمشي عليها ومش mandatory أوي.",
    "الـ reliability والـ <bdi dir=\"ltr\">readability/maintainability</bdi> والـ portability.",
    "ده computation error.",
    "ده comparison error.",
    "ده data reference error.",
    "الـ Testing بيلاقي الـ bugs؛ والـ debugging بيصلّحها.",
    "الـ bottom-up والـ top-down والـ umbrella approach.",
    "الـ data flow والـ sub-boundaries والـ error forcing.",
    "الـ statement coverage والـ path coverage (branch) والـ condition coverage.",
    "بـ test case واحد:<span class=\"ltr\"><b>X = 2, Y = 0, A = 4</b></span>"
   ],
   "qa": [
    "الـ Peer review: فيه programmer شارك في الـ design أو الـ code، ومعاه programmers أو testers تانيين كـ reviewers.<br>الـ Walkthrough: اللي كتب الـ code بيعرضه سطر سطر على 5 أو 6 programmers و testers وبيرد على الأسئلة.<br>الـ Inspection: حد غير اللي كتب الـ code هو اللي بيعرض؛ والـ inspectors بيراجعوا من وجهة نظر الـ user والـ tester. وهي الأكتر formality.",
    "• الـ data reference، زي uninitialized variable أو off-by-one.<br>• الـ data declaration، زي type أو length غلط، أو variable مش مستخدم.<br>• الـ computation، زي int زائد float، أو long زائد short، أو overflow، أو قسمة على صفر.<br>• الـ comparison، زي <code>&lt;</code> بدل <code>&lt;=</code>.<br>• الـ control flow، زي loop سلوكها مش مظبوط.<br>• الـ <bdi dir=\"ltr\">input/output</bdi>، زي قراية file، أو input من الكيبورد، أو كتابة على الشاشة.",
    "لأ. الـ dynamic white-box testing بيشغّل test cases بـ inputs عشان يلاقي bugs، كـ validation check. والـ debugging بيصلّح الـ bugs اللي اتلاقت في الـ testing. والاتنين بيستخدموا معرفة بالـ code.",
    "• الـ <bdi dir=\"ltr\">(25-12-2007,&nbsp;11:11:11)</bdi> بيشغّل <bdi dir=\"ltr\">1,2,5,6,7</bdi><br>• الـ <bdi dir=\"ltr\">(25-12-2007,&nbsp;00:00:00)</bdi> بيشغّل <bdi dir=\"ltr\">1,2,5,6,7</bdi><br>• الـ <bdi dir=\"ltr\">(25-12-2008,&nbsp;11:11:11)</bdi> بيشغّل <bdi dir=\"ltr\">1,2,5,6,7</bdi><br>• الـ <bdi dir=\"ltr\">(25-12-2008,&nbsp;00:00:00)</bdi> بيشغّل <bdi dir=\"ltr\">1,2,3,4,5,6,7</bdi>."
   ],
   "quiz": [
    [
     "صح. الـ Formal review بيشمل الـ peer review والـ walkthrough والـ inspection.",
     "الـ Peer review أخو الـ inspection (في نفس المستوى)، مش الأب بتاعه.",
     "الـ Code coverage (statement و path و condition) تبع الـ dynamic white-box testing اللي بيشغّل الـ code؛ إنما الـ inspections دي static formal review.",
     "الـ Data coverage (data flow و sub-boundaries و error forcing) جزء من الـ dynamic white-box testing؛ الـ inspection واحدة من الـ 3 formal reviews."
    ],
    [
     "الـ Scalability مش من الـ 3 أسباب بتوع اتباع الـ standards والـ guidelines، اللي هما reliability و <bdi dir=\"ltr\">readability/maintainability</bdi> و portability (L3).",
     "صح. الأسباب هي reliability و <bdi dir=\"ltr\">readability/maintainability</bdi> و portability.",
     "الـ Usability دي quality بتخص الـ user، مش من الـ 3 أسباب بتوع الـ standards والـ guidelines، وهما الـ reliability والـ <bdi dir=\"ltr\">readability/maintainability</bdi> والـ portability (L3).",
     "مش من الـ 3 أسباب (الـ portability منهم، الـ compatibility لأ)."
    ],
    [
     "الاختيار ده بيحط الـ guidelines مع الـ standards، بس الـ standards دي rules لازم تتمشي عليها، يعني mandatory؛ الـ guidelines بس هي اللي مش mandatory.",
     "الـ Standards هي الـ rules الـ mandatory اللي لازم تلتزم بيها؛ التعليمات اللي مش mandatory أوي دي الـ guidelines (L3).",
     "صح. الـ Guidelines بتساعدك تمشي على الـ standards بس مش mandatory.",
     "المحاضرة بتسمّي category واحدة بالظبط: الـ guidelines هي تعليمات بتساعدك تمشي على الـ standards ومش mandatory أوي."
    ],
    [
     "الـ Guidelines بتساعد الواحد يمشي على الـ standards بس ومش mandatory أوي؛ الـ rules الـ mandatory هي الـ standards (L3).",
     "صح. الـ Standards هي rules لازم نلتزم بيها.",
     "الـ standards بس هي الـ mandatory؛ الـ guidelines مش mandatory أوي، فإنك تختار الاتنين غلط (L3, Coding standards and guidelines).",
     "المحاضرة بتدي إجابة مباشرة: الـ standards دي rules لازم تلتزم بيها، يعني mandatory."
    ],
    [
     "صح. دول التلات أجزاء بتوع الـ static white-box testing.",
     "الـ Dynamic white-box بيغطي testing the pieces والـ data coverage والـ code coverage.",
     "الـ Static black-box testing بيراجع الـ specification (زي الـ user manual) من غير معرفة بالـ code؛ إنما الـ formal review والـ code review بيفحصوا الـ code نفسه.",
     "الـ Dynamic black-box بيشغّل الـ software من غير معرفة بالـ code."
    ],
    [
     "مع الـ AND لازم الجزئين يبقوا true؛ والاختيارين <code>X=3, y=1</code> و <code>X=2, y=1</code> فيهم <code>Y≠0</code>، فبيفوّتوا <code>A=A/X</code>، يعني مش كل الاختيارات شغالة.",
     "القيمة <code>Y=1</code> بتخلي <code>(Y=0)</code> false، فالـ AND condition تبقى false والـ <code>A=A/X</code> عمره ما يتنفذ؛ والـ statement coverage محتاجة كل statement تتنفذ.",
     "الـ <code>X&gt;1</code> متحققة بس <code>Y=1</code> بتخلي <code>(Y=0)</code> false، فالـ AND بتفشل والـ statement <code>A=A/X</code> بتتفوّت.",
     "صح. الشرطين <code>X&gt;1</code> و <code>Y=0</code> الاتنين true، فـ <code>A=A/X</code> بتتنفذ وكل statement بتتنفذ."
    ],
    [
     "ده شغال فعلًا (<code>X=2</code> بتخلي الـ OR true فـ <code>A=A+1</code> بيتنفذ)، بس مش هو الوحيد: التانيين كمان بيخلّوا الـ condition true، فالاختيار الكامل هو <bdi dir=\"ltr\">«All answers»</bdi>.",
     "ده شغال (<code>X=2</code> و <code>y&gt;1</code> الاتنين true)، بس كل الـ cases التانية كمان بتنفّذ <code>A=A+1</code>، فالإجابة الصح <bdi dir=\"ltr\">«All answers»</bdi>.",
     "ده شغال (<bdi dir=\"ltr\">y=2&nbsp;&gt;&nbsp;1</bdi> بتخلي الـ OR true)، بس الـ cases التانية كمان بتنفّذ <code>A=A+1</code>، فالإجابة الصح <bdi dir=\"ltr\">«All&nbsp;answers»</bdi>.",
     "صح. مع الـ OR، كل case بتخلي الـ condition تبقى true، فـ <code>A=A+1</code> بتتنفذ في التلاتة."
    ],
    [
     "أول IF بيبقى true، فـ <code>A=1/3</code>. والتاني: <code>X≠2</code> و <code>A=0.33</code> مش <code>&gt;1</code>، فـ <code>A=A+1</code> بتتنط.",
     "أول IF بيبقى false (<code>X&gt;1</code> مش متحققة)، فـ <code>A=A/X</code> بتتنط.",
     "مش كل الـ cases بتنفّذ الـ 2 statements: الـ case <code>X=0</code> بيفوّت <code>A=A/X</code>، والـ case <bdi dir=\"ltr\">X=3,&nbsp;Y=0,&nbsp;A=1</bdi> بتدي <code>A=1/3</code> فـ <code>A=A+1</code> بتتفوّت. والـ case <bdi dir=\"ltr\">X=2,&nbsp;Y=0,&nbsp;A=4</bdi> بس هي اللي بتنفّذ الاتنين.",
     "صح. أول IF بيبقى true، فـ <code>A=4/2=2</code>. وفي تاني IF الـ <code>X=2</code> بتبقى true، فـ <code>A=3</code>. والـ statements الاتنين بيتنفذوا."
    ],
    [
     "الـ Static black-box testing بيراجع الـ specification من غير ما يشغّل الـ software؛ لا بيشغّل tests ولا بيصلّح bugs.",
     "صح. الـ Testing بيلاقي الـ bugs؛ والـ debugging بيصلّحها.",
     "الـ Dynamic black-box testing بيشغّل الـ software عشان يلاقي bugs من غير معرفة بالـ code؛ إنما تصليح الـ bugs اللي اتلقت ده debugging (L3).",
     "الـ Dynamic white-box testing بيلاقي bugs باستخدام معرفته بالـ code؛ والمحاضرة بتفصله عن الـ debugging اللي بيصلّحها (L3)."
    ],
    [
     "الـ Control flow errors بتخص الـ loops والـ control structures لما تشتغل غلط (زي loops مش بتخلص)، مش خلط أحجام الـ data في عملية حسابية.",
     "صح. نفس الـ type بس بأحجام مختلفة ده من checks الـ computation errors.",
     "دول بيخصوا الـ uninitialized variables وحدود الـ array.",
     "الـ Comparison errors بتخص الـ boundary operators (<bdi dir=\"ltr\">&lt;</bdi> ولا <bdi dir=\"ltr\">&lt;=</bdi>) والـ Boolean operands؛ إنما جمع long integers على short integers ده computation error."
    ],
    [
     "صح. الشكل بيوضح bottom-up و top-down و umbrella تحت الـ integration testing.",
     "الـ Top-down واحد من الـ 3 integration approaches، جنب الـ umbrella؛ الـ umbrella مش نوع من الـ top-down، الاتنين تحت الـ integration testing.",
     "الـ Bottom-up واحد من الـ 3 integration approaches، جنب الـ umbrella؛ الـ umbrella تبع الـ integration testing، مش تبع الـ bottom-up.",
     "الـ Integration testing بيشغّل الأجزاء مع بعض، وده جزء من الـ dynamic white-box testing (testing the pieces)، فالـ umbrella مش static testing."
    ],
    [
     "الـ Static black-box testing لا بيشغّل الـ software ولا بيستخدم الـ code؛ ده بيراجع الـ specification.",
     "صح. المحاضرة بتعرّف الـ dynamic white-box testing على إنه validation check.",
     "الـ Dynamic black-box testing بيشغّل الـ software بس من غير ما يعرف الـ code؛ استخدام المعرفة بالـ code هو اللي بيخليه white-box.",
     "الـ formal review ده static white-box testing: ناس بتفحص الـ design والـ code في meeting من غير ما تشغّل test cases."
    ],
    [
     "الـ slide مش بتذكر Java؛ جملة الـ Comparison Errors فيها بتسمّي C. (وفي الحقيقة Java أصلًا مش بتعامل الـ integers كـ Booleans.)",
     "الـ slide بتسمّي C بس، مش <bdi dir=\"ltr\">C++</bdi>. (وفي الحقيقة في C و <bdi dir=\"ltr\">C++</bdi> الـ zero يعني false والـ non-zero يعني true، عكس الـ slide.)",
     "الـ slide بتنسب الجملة لـ C لوحدها، فـ <bdi dir=\"ltr\">«All the above»</bdi> مش مطابقة لإجابة الـ slide.",
     "دي إجابة الـ slide أو الـ summary. خد بالك: في C الحقيقية الموضوع بالعكس (الـ 0 معناها false، وأي قيمة non-zero معناها true). اختار «C» بس لو الامتحان كرر كلام الـ slide."
    ],
    [
     "إن presenter مستقل مش هو الـ author يعرض ده inspection؛ في الـ walkthrough الـ author هو اللي بيعرض (L3, Formal review).",
     "صح. اللي كتب الـ code بيعرضه على team من 5 أو 6.",
     "الـ Walkthroughs دي meetings داخلية للـ programmers والـ testers؛ الـ customer مش موجود، والـ author هو اللي بيعرض الـ code.",
     "المحاضرة بتقول إن اللي بيعرض هو الـ programmer اللي كتب الـ code، وبيعرض لـ 5 أو 6 programmers و testers، مش manager."
    ],
    [
     "سبب حقيقي، بس واحد من التلاتة؛ الـ reliability والـ maintainability كمان موجودين <bdi dir=\"ltr\">(L3)</bdi>.",
     "سبب حقيقي، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>.",
     "سبب حقيقي (readability/maintainability)، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>.",
     "صح. المحاضرة 3 بتدّي 3 أسباب لاتباع الـ coding standards والـ guidelines: (1) الـ reliability، كود أكثر اعتمادية وأمان؛ (2) الـ readability/maintainability؛ (3) الـ portability، يشتغل على hardware وcompilers مختلفة <bdi dir=\"ltr\">(L3)</bdi>."
    ],
    [
     "صح. المحاضرة 3: «الـ code coverage ليه 3 أنواع: Statement coverage وPath coverage (branch) وCondition coverage». الـ condition موجود في السلايد، والـ branch هو اسم السلايد للـ path coverage، والـ line coverage هو الاسم التاني المعروف للـ statement coverage (كل سطر يتنفذ مرة على الأقل) <bdi dir=\"ltr\">(L3)</bdi>.",
     "نوع حقيقي، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>.",
     "نوع حقيقي (statement coverage)، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>.",
     "نوع حقيقي (path coverage)، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>."
    ],
    [
     "الـ code coverage (statement وpath وcondition) ده dynamic white-box بيشغّل الكود؛ والـ inspection مراجعة static <bdi dir=\"ltr\">(L3)</bdi>.",
     "الـ data coverage (data flow وsub-boundaries وerror forcing) ده dynamic white-box <bdi dir=\"ltr\">(L3)</bdi>.",
     "صح. المحاضرة 3: الـ static white-box testing بيتقسم لـ Formal Review وCoding Standards and Guidelines وCode Review Checklist، والـ Formal Review بيتفرع لـ Peer Review وWalkthrough وInspection <bdi dir=\"ltr\">(L3)</bdi>.",
     "الـ peer review أخو الـ inspection، واحد من التلات formal reviews، مش المرحلة اللي فوقه <bdi dir=\"ltr\">(L3)</bdi>."
    ],
    [
     "الـ guidelines بتطابق التعريف بالظبط <bdi dir=\"ltr\">(L3)</bdi>.",
     "بالعكس: الـ standards هي القواعد الإجبارية <bdi dir=\"ltr\">(L3)</bdi>.",
     "الـ standards إجبارية، فالاتنين مع بعض مش «مش إجبارية» <bdi dir=\"ltr\">(L3)</bdi>.",
     "صح. المحاضرة 3: «الـ Standards قواعد لازم تتبعها (إجبارية). الـ Guidelines تعليمات بتساعدك تتبع الـ standards (مش إجبارية أوي)»."
    ],
    [
     "الـ formal review بس هو اللي بيطابق التعريف <bdi dir=\"ltr\">(L3)</bdi>.",
     "في المحاضرة 3 الـ code review هو الـ Code Review Checklist، قايمة بأنواع الأخطاء، مش الاجتماع؛ والاجتماع بيشمل الـ design كمان.",
     "مش مصطلح في المحاضرة؛ الـ data coverage اختبار dynamic، مش اجتماع.",
     "صح. المحاضرة 3 بتعرّف الـ formal review إنه «اجتماعات رسمية بين المبرمجين والـ testers لفحص الـ design والكود» <bdi dir=\"ltr\">(L3)</bdi>."
    ],
    [
     "نوع حقيقي، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>.",
     "نوع حقيقي، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>.",
     "نوع حقيقي، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>.",
     "صح. المحاضرة 3: أنواع الـ data coverage هي «Data flow وSub-boundaries وError forcing». والتلات اختيارات في القايمة <bdi dir=\"ltr\">(L3)</bdi>."
    ],
    [
     "شغال (X=2 بيخلي الـ OR true)، بس التانيين كمان شغالين.",
     "شغال (y=2 > 1 بيخلي الـ OR true)، بس التانيين كمان شغالين.",
     "شغال (الجزئين true)، بس التانيين كمان شغالين.",
     "صح. الـ statement coverage معناه كل statement يتنفذ مرة على الأقل <bdi dir=\"ltr\">(L3)</bdi>؛ والـ statement الوحيد هو A=A+1، فلازم شرط الـ OR يبقى true. <bdi dir=\"ltr\">X=2,y=0</bdi> (X=2 true) و<bdi dir=\"ltr\">X=1,y=2</bdi> (y>1 true) و<bdi dir=\"ltr\">X=2,y=2</bdi> (الاتنين true) كل واحد فيهم بيشغّله. وفاينل 2025/26 كان فيه نفس السؤال وإجابته «All answers»."
    ],
    [
     "صح. المحاضرة 3: «استراتيجيات الـ integration testing: Bottom-up وTop-down وUmbrella approach». وفي الرسمة الـ Integration testing بيتقسم لـ Bottom Up وTop Down وUmbrella Approach Testing <bdi dir=\"ltr\">(L3)</bdi>.",
     "الـ black box طريقة اختبار (من الـ spec من غير الكود؛ <bdi dir=\"ltr\">L2</bdi>)، مش استراتيجية integration.",
     "مش في قايمة المحاضرة. (الـ Big Bang، إنك تجمع كل الـ modules مرة واحدة، استراتيجية integration في الكتب، بس مش في السلايدز.)",
     "الـ static white-box بيراجع الـ design والكود من غير تشغيل؛ والـ integration testing بيشغّل الأجزاء مع بعض <bdi dir=\"ltr\">(L3)</bdi>."
    ],
    [
     "أخو الـ umbrella approach، مش اللي فوقه <bdi dir=\"ltr\">(L3)</bdi>.",
     "الـ static testing مش بيشغّل الكود؛ والـ integration testing بيشغّل الـ modules مع بعض <bdi dir=\"ltr\">(L2, L3)</bdi>.",
     "صح. رسمة المحاضرة 3: الـ Integration testing بيتقسم لـ Bottom Up Testing وTop Down Testing وUmbrella Approach Testing <bdi dir=\"ltr\">(L3)</bdi>.",
     "أخو الـ umbrella approach، مش اللي فوقه <bdi dir=\"ltr\">(L3)</bdi>."
    ],
    [
     "الـ comparison errors بتحصل عند الـ boundary conditions (<bdi dir=\"ltr\">&lt; vs &lt;=</bdi>، أو Boolean operands غلط) <bdi dir=\"ltr\">(L3)</bdi>.",
     "الـ control flow errors هي loops وcontrol structures شغالة غلط <bdi dir=\"ltr\">(L3)</bdi>.",
     "الـ computation errors حسابات غلط، زي خلط أنواع بيانات <bdi dir=\"ltr\">(L3)</bdi>.",
     "صح. المحاضرة 3، الـ Code Review Checklist: الـ data reference errors هي «أخطاء سببها استخدام variables أو constants أو arrays أو strings أو records مش متعرّفة أو متهيّأة صح» (زي variables من غير قيمة أولية، أو index برا الحدود، أو off-by-one)."
    ],
    [
     "الـ comparison errors عن عوامل المقارنة والـ Boolean operands، مش الحساب <bdi dir=\"ltr\">(L3)</bdi>.",
     "صح. المحاضرة 3، الـ Code Review Checklist، فحص (b) في الـ computation errors: حسابات بـ variables «من نفس النوع بس مختلفة في الحجم (مثال: جمع long integers على short integers)».",
     "الـ data reference errors عن variables مش متعرّفة أو متهيّأة وindex برا الحدود <bdi dir=\"ltr\">(L3)</bdi>.",
     "الـ control flow errors عن الـ loops والـ control structures <bdi dir=\"ltr\">(L3)</bdi>."
    ],
    [
     "X=0 بيخلي X>1 false، فـ <bdi dir=\"ltr\">A=A/X</bdi> مبيتنفذش.",
     "صح. الـ statement coverage محتاج <bdi dir=\"ltr\">A=A/X</bdi> و<bdi dir=\"ltr\">A=A+1</bdi> الاتنين يتنفذوا <bdi dir=\"ltr\">(L3)</bdi>. <bdi dir=\"ltr\">X=2,Y=0,A=4</bdi>: X>1 وY=0 true، فـ <bdi dir=\"ltr\">A = 4/2 = 2</bdi>؛ وبعدين X=2 true، فـ <bdi dir=\"ltr\">A = 3</bdi>. الاتنين اتنفذوا. وفاينل 2025/26 جاب نفس السؤال بنفس الإجابة.",
     "كل واحد من التانيين بيفوّت statement.",
     "<bdi dir=\"ltr\">A = 1/3 ≈ 0.33</bdi>؛ وبعدين X=2 false وA>1 false، فـ <bdi dir=\"ltr\">A=A+1</bdi> مبيتنفذش."
    ],
    [
     "الـ dynamic white-box بيشغّل الكود: testing the pieces وdata coverage وcode coverage <bdi dir=\"ltr\">(L3)</bdi>.",
     "الـ dynamic black-box بيشغّل البرنامج من غير ما يشوف الكود، زي equivalence partitioning والـ boundary values <bdi dir=\"ltr\">(L2)</bdi>.",
     "الـ static black-box بيراجع الـ specification <bdi dir=\"ltr\">(L2)</bdi>؛ إنما مراجعة الكود والـ standards بتاعته static white-box.",
     "صح. المحاضرة 3: شجرة الـ Static White Box Testing بتتقسم لـ Formal Review وCoding Standards and Guidelines وCode Review Checklist («فحص الـ Design والكود»)."
    ],
    [
     "مش من التلات أسباب <bdi dir=\"ltr\">(L3)</bdi>.",
     "صح. المحاضرة 3: التلات أسباب للـ standards والـ guidelines هما الـ reliability والـ readability/maintainability والـ portability. والـ reliability بس هي اللي في الاختيارات.",
     "مش من التلات أسباب؛ الـ usability جودة تخص المستخدم <bdi dir=\"ltr\">(L3)</bdi>.",
     "شبه الـ portability، بس كلمة السلايد portability، والـ compatibility مش موجودة <bdi dir=\"ltr\">(L3)</bdi>."
    ],
    [
     "صح. الكتاب بيقول إن الـ glass box والـ structural والـ open box والـ clear box كلها أسماء لنفس النوع، لأن الـ tester بيشوف اللي جوه الـ code <bdi dir=\"ltr\">(Book 4 Introduction)</bdi>.",
     "اختيار False غلط لأن كلمات clear وglass وopen معناها إن الـ code باين قدام الـ tester."
    ],
    [
     "اختيار True عكس كلام الكتاب، لأن اللي مش فاهم programming مش هيعرف يفرق بين الـ path الشغال واللي مش شغال.",
     "صح. لازم الـ tester يكون فاهم الـ coding والـ internal logic، يعني محتاج مهارة <bdi dir=\"ltr\">(Book 4.1)</bdi>."
    ],
    [
     "صح. الكتاب بيقول إن الـ static white box testing طريقة cost-effective، وإن فكرة إنه غالي دي misconception <bdi dir=\"ltr\">(Book 4.1.1)</bdi>.",
     "اختيار False هو نفس الفكرة الغلط اللي الكتاب رفضها، إنه بياخد وقت وغالي ومش productive."
    ],
    [
     "صح. الـ formal reviews هي أول شبكة بتصطاد الـ bugs، لأن الـ meeting بيناقش الأماكن اللي متوقع فيها defects <bdi dir=\"ltr\">(Book 4.1.2)</bdi>.",
     "اختيار False غلط لأن الـ review بيحصل قبل ما الـ code يشتغل، فمفيش test تاني بيسبقه للـ bugs."
    ],
    [
     "صح. الكتاب قال في عنصر الـ Prepare إن المشاكل غالبًا بتتلاقى وقت التحضير مش وقت الـ review نفسه <bdi dir=\"ltr\">(Book 4.1.2)</bdi>.",
     "اختيار False معناه إن الـ meeting هو اللي بيلاقي أغلب المشاكل، بس هو أساسًا بيناقش اللي كل واحد لقاه قبلها."
    ],
    [
     "صح. الـ walkthrough بيتعرض على مجموعة من خمسة أو ستة، وده أكتر من الـ peer review، فالالتزام بالـ rules بيبقى أهم <bdi dir=\"ltr\">(Book 4.1.2)</bdi>.",
     "اختيار False قلب المقارنة: الـ peer review هو الصغير والـ informal بين الـ programmer وكام زميل."
    ],
    [
     "صح. بعد ما التصليح يتراجع، إعادة الـ inspection بتتحدد على حسب الـ bug ده critical قد إيه <bdi dir=\"ltr\">(Book 4.1.2, Inspections)</bdi>.",
     "اختيار False معناه إن خطورة الـ bug مش فارقة، والكتاب خلاها هي الأساس."
    ],
    [
     "صح. الـ standards قواعد لازم نلتزم بيها، أما الـ guidelines فهي توصيات بس <bdi dir=\"ltr\">(Book 4.1.3)</bdi>.",
     "اختيار False ينطبق على الـ guidelines، لأنها best practices مفضلة مش إجبارية."
    ],
    [
     "ده دوره يكتب الـ code ويعمل debug للسطور اللي اتبلغ عنها، واللي يفكر زيه مش هيشوف غلطاته.",
     "صح. الـ case study بيوضح السبب: الـ abuse test cases بتفكر زي المهاجم، وكشفت إن الـ hacker يقدر يوصل للـ administrative accounts <bdi dir=\"ltr\">(Book 4.2, case study)</bdi>.",
     "ده اللي بيقرا الـ code سطر سطر في الـ walkthrough، يعني دور في الـ review مش طريقة تفكير تكسر الـ software.",
     "ده دور في الـ inspection بيتابع الـ review وقواعده، مش وجهة نظر للـ testing."
    ],
    [
     "دي توصيات لكتابة الـ code، مش حاجة الـ system محتاج يستحملها.",
     "دي meetings بتراجع الـ design والـ code، مش حاجة بتحصل للـ system وهو شغال.",
     "ده code مؤقت بيحل محل الـ modules الناقصة في الـ integration testing.",
     "صح. الـ system لازم يستحمل الهجوم المقصود وكمان الأعطال العادية <bdi dir=\"ltr\">(Book 4.5, answer key)</bdi>."
    ],
    [
     "صح. دول عناوين الأجزاء <bdi dir=\"ltr\">4.1.2, 4.1.3, 4.1.4</bdi> تحت الـ static white box testing <bdi dir=\"ltr\">(Book 4.1)</bdi>.",
     "دول أنواع الـ code coverage التلاتة، وده dynamic white box testing <bdi dir=\"ltr\">(Book 4.2.4)</bdi>.",
     "دول الـ strategies التلاتة بتوع الـ integration testing، وده dynamic <bdi dir=\"ltr\">(Book 4.2.2)</bdi>.",
     "دول الأسباب التلاتة للالتزام بالـ standards والـ guidelines، مش مراحل testing <bdi dir=\"ltr\">(Book 4.1.3)</bdi>."
    ],
    [
     "دي الـ peer review، المراجعة الـ informal اللي اسمها buddy review.",
     "دي الـ inspection، وهي أكتر واحدة ليها structured format.",
     "صح. الكتاب قال إن الـ walkthroughs هي الخطوة التانية في الـ formal reviews <bdi dir=\"ltr\">(Book 4.1.2)</bdi>.",
     "آخر خطوة هي الـ inspection، بعد الـ peer reviews والـ walkthroughs."
    ],
    [
     "في الـ inspection اللي بيعرض الـ code مش هو اللي كتبه أصلًا، فوجهة نظر المؤلف هي اللي بنهرب منها.",
     "صح. البص من الناحيتين بيطلع bugs مختلفة في الـ product <bdi dir=\"ltr\">(Book 4.1.2, Inspections)</bdi>.",
     "دي أدوار بياخدها بعض الـ inspectors علشان الـ review يمشي بالقواعد، مش وجهات نظر لقراية الـ code.",
     "وجهة نظر الـ hacker مكانها الـ security testing والـ abuse test cases، والكتاب ماقالهاش عن الـ inspectors."
    ],
    [
     "دي القواعد اللي لازم نلتزم بيها، ودي اسمها standards مش guidelines.",
     "دي inputs ومعاها expected results علشان نجرب الـ software، مش نصايح لكتابة الـ code.",
     "دي الحاجات اللي الـ code review checklist بيدور عليها، زي الـ data reference errors.",
     "صح. الـ guidelines هي instructions بتساعد الشخص يمشي على الـ standards <bdi dir=\"ltr\">(Book 4.1.3)</bdi>."
    ],
    [
     "ده اسم الـ static white box testing بس، مش الـ white box testing كله <bdi dir=\"ltr\">(Book 4.1.1)</bdi>.",
     "ده خليط بين الـ black box والـ white box، والـ tester بيشوف جزء بس من الـ code <bdi dir=\"ltr\">(not in the unit; general knowledge)</bdi>.",
     "صح. الكتاب قال إن الأسماء التانية هي glass box وstructural وopen box وclear box <bdi dir=\"ltr\">(Book 4 Introduction)</bdi>.",
     "ده الاسم التاني المعروف للـ black box testing، اللي مش بيبص على الـ code."
    ],
    [
     "صح. الـ data declaration errors بتحصل بسبب إن الـ variables والـ constants متعرفة غلط <bdi dir=\"ltr\">(Book 4.1.4)</bdi>.",
     "ده وصف الـ data reference errors، يعني استخدام variables مش متعرفة أو مش واخدة قيمة صح.",
     "دي الـ computation errors، لما الحسابات نفسها تبقى غلط.",
     "ده تعريف الـ control flow errors."
    ],
    [
     "صح. الـ data coverage بيتابع القيم اللي في الـ variables والـ arrays والـ data structures، فحجم الـ collection تبعه <bdi dir=\"ltr\">(Book 4.2.3)</bdi>.",
     "ده بيشوف أنهي statements وpaths وconditions اتنفذت، مش حجم الـ data.",
     "ده بيجبر variable ياخد قيمة معينة زي zero علشان نشوف الـ software هيتصرف إزاي.",
     "دي مراجعة static للـ code، ومفيش حاجة بتتشغل أو تتقاس فيها."
    ]
   ],
   "extra": [
    [
     "صح. الـ Behavioral testing اسم تاني للـ <b>BLACK-box</b> testing.",
     "مذكور كاسم تاني للـ white-box testing.",
     "مذكور كاسم تاني للـ white-box testing.",
     "مذكور كاسم تاني للـ white-box testing."
    ],
    [
     "تحديد المشاكل في الـ design والـ code ده element 1 من الـ 4 essential elements بتوع الـ formal review، يعني هو منهم.",
     "اتباع rules (زي عدد lines of code اللي بتتراجع في اليوم، والوقت المصروف) ده element 2 في الـ formal review، يعني هو منهم.",
     "كتابة report بيلخّص النتايج للـ development team ده element 4 في الـ formal review، يعني هو منهم.",
     "صح. العناصر هي identify problems و follow rules و prepare و write a report؛ وتصليح الـ code مش واحد منهم."
    ],
    [
     "في الـ walkthrough الـ programmer اللي <b>كتب</b> الـ code هو اللي بيعرضه.",
     "الـ peer review فيه programmer ساعد في تصميم الـ code، ومعاه programmers أو testers تانيين بيراجعوا.",
     "صح. في الـ inspection اللي بيعرض مش هو الـ programmer الحقيقي والـ reviewers بياخدوا وجهة نظر الـ user والـ tester.",
     "الـ Code coverage ده dynamic white-box testing، مش review."
    ],
    [
     "الـ Computation errors موضوعها الحسابات الغلط (types مختلطة، overflow، قاسم ممكن يبقى صفر).",
     "الـ Comparison errors موضوعها &lt; و &gt; و = و ≠ والـ Boolean operands.",
     "صح. <bdi dir=\"ltr\">«declared but never used or used only once»</bdi> ده check من الـ data declaration.",
     "الـ <bdi dir=\"ltr\">I/O</bdi> errors بتخص الـ files والـ input من الكيبورد أو الماوس والكتابة على file أو الشاشة."
    ],
    [
     "دول الـ uninitialized variables والـ subscripts اللي بره الحدود والـ off-by-one errors.",
     "دول موضوعهم إنك تعرّف الـ variables والـ constants بالـ type والـ length والقيمة المبدئية الصح.",
     "دول بيخصوا قراية وكتابة الـ files والـ devices.",
     "صح. الـ Control flow بيتأكد إن الـ loops بتخلص والـ branching صح."
    ],
    [
     "صح. الـ Statement coverage نوع من الـ <b>CODE</b> coverage.",
     "الـ Data flow واحد من الـ 3 أنواع بتوع الـ data coverage (data flow و sub-boundaries و error forcing)، يعني هو مذكور (L3).",
     "الـ Sub-boundaries واحد من الـ 3 أنواع بتوع الـ data coverage، يعني مذكور؛ الـ statement coverage دي code coverage.",
     "الـ Error forcing واحد من الـ 3 أنواع بتوع الـ data coverage، يعني مذكور؛ الـ statement coverage تبع الـ code coverage."
    ],
    [
     "مجرد test واحد بـ <bdi dir=\"ltr\">X&nbsp;&gt;&nbsp;10</bdi> بيشغّل كل الـ statements أصلًا، فالـ statement coverage محتاج 1 بس.",
     "صح. الـ case <bdi dir=\"ltr\">X&nbsp;=&nbsp;20</bdi> بيشغّل كل السطور (1)؛ والـ path coverage محتاج كمان case بـ false زي <bdi dir=\"ltr\">X&nbsp;=&nbsp;5</bdi> (2)، زي مثال الكريسماس.",
     "الـ test الواحد مايقدرش ياخد الـ true branch والـ false branch بتوع الـ IF مع بعض.",
     "فيه condition بسيطة واحدة بس، فالـ path coverage محتاج 2، مش 4."
    ],
    [
     "الـ case الواحدة ماتقدرش تخلي كل sub-condition تبقى true و false.",
     "الـ 2 كفاية للـ branch coverage (الـ IF كله true مرة و false مرة)، مش لجدول الـ condition coverage بتاع المحاضرة.",
     "الـ 8 جاية من:<span class=\"ltr\">8 = 2×2×2</span>ودي كانت هتحتاج 3 sub-conditions؛ الـ IF ده فيه 2 بس (Age و Member$)، فيدّي:<span class=\"ltr\">2×2 = 4 combinations</span>",
     "صح. فيه 2 sub-conditions، وكل واحد ليه قيمتين (true أو false)، يعني:<span class=\"ltr\">2 × 2 = 4 combinations</span>زي جدول الـ <bdi dir=\"ltr\">Date$/Time$</bdi>."
    ],
    [
     "صح. المحاضرة بتقول ده بالظبط عن الـ data coverage.",
     "المحاضرة بتقول ده صراحةً في جزء الـ data coverage."
    ],
    [
     "الـ Reliability معناها إن الـ code يبقى reliable و secure أكتر.",
     "ده معناه إن الـ code أسهل في الفهم والـ maintenance.",
     "صح. الـ Portability معناها إن الـ code بيشتغل على hardware و compilers مختلفة.",
     "الـ Usability مش من الـ 3 أسباب بتوع الـ standards (reliability و <bdi dir=\"ltr\">readability/maintainability</bdi> و portability)؛ إن الـ code يشتغل على hardware تاني ده portability."
    ],
    [
     "الـ Black-box testing بيبص على الـ inputs والـ outputs بس، مش على الشغل الداخلي.",
     "صح. الـ White-box testing ليه الأسامي الأربعة دي عشان بيبص جوه الـ code.",
     "الـ Integration testing جزء من الـ testing the pieces، مش اسم تاني للـ white-box.",
     "الـ Acceptance testing ده آخر مرحلة في الـ validation، مش اسم للـ white-box."
    ],
    [
     "صح. اختبار الـ logical correctness (الـ conditions وهي true ووهي false) واحد من الـ 4 حاجات اللي الـ white-box بيساعد فيها.",
     "غلط، المحاضرة بتعد الـ logical correctness (true و false) كهدف للـ white-box."
    ],
    [
     "الـ Code review checklist هي قايمة أنواع errors (زي الـ data reference والـ computation)، مش اجتماعات review.",
     "الـ Standards والـ guidelines قواعد لكتابة الـ code، مش أنواع review.",
     "الـ Data coverage تبع الـ dynamic white-box (الـ data flow والـ sub-boundaries والـ error forcing).",
     "صح. الشكل بيبين إن الـ Formal Review بيتفرع لـ Peer Review و Walkthrough و Inspection."
    ],
    [
     "الـ Formal review واحد من الـ 3 أجزاء بتوع الـ static white-box.",
     "صح. الـ Code coverage (statement و path و condition) تبع الـ dynamic white-box، مش الـ static.",
     "الـ Coding standards and guidelines واحد من الـ 3 أجزاء الـ static.",
     "الـ Code review checklist واحد من الـ 3 أجزاء الـ static."
    ],
    [
     "صح. الـ Follow rules معناه rules ثابتة زي عدد السطور اللي بتتراجع في اليوم والوقت المستهلك.",
     "الـ Prepare معناه كل مشارك يحضّر ويساهم.",
     "الـ Identify problems معناه نطلّع المشاكل في الـ design والـ code.",
     "الـ Write a report معناه نلخص النتايج للـ development team."
    ],
    [
     "غلط، المحاضرة بتقول الـ report بيبقى متاح للـ development team.",
     "صح. العنصر الرابع هو الـ Write a report اللي بيلخص النتايج ويبقى متاح للـ development team."
    ],
    [
     "عدد صغير، المحاضرة بتقول مجموعة من 5 أو 6.",
     "مش رقم المحاضرة، المجموعة 5 أو 6.",
     "صح. اللي كتب الـ code بيعرضه سطر سطر على مجموعة من 5 أو 6 programmers و testers.",
     "عدد كبير، المحاضرة بتقول مجموعة من 5 أو 6."
    ],
    [
     "صح. في الـ inspection اللي بيعرض مش الـ programmer الحقيقي، والـ inspectors بيراجعوا من وجهة نظر الـ user والـ tester.",
     "ده يناسب الـ peer review، اللي فيه الـ programmer اللي شارك في التصميم.",
     "المحاضرة مش بتذكر managers أو customers في الـ inspection.",
     "الـ compilers والـ hardware ليهم علاقة بالـ portability، مش بالـ inspection."
    ],
    [
     "غلط، ده وصف الـ walkthrough، أما في الـ inspection فاللي بيعرض مش الـ programmer الحقيقي.",
     "صح. في الـ inspection اللي بيعرض مش هو الـ programmer الحقيقي."
    ],
    [
     "غلط، الكلام معكوس.",
     "صح. الـ Standards هي الـ rules الـ mandatory، والـ guidelines بتساعد نمشي عليها ومش mandatory أوي."
    ],
    [
     "الـ Portability معناها الـ code يشتغل على hardware و compilers مختلفة.",
     "الـ Reliability معناها الـ code أكتر reliable و secure.",
     "الـ Usability مش من الـ 3 أسباب في المحاضرة.",
     "صح. الـ <bdi dir=\"ltr\">Readability / Maintainability</bdi> معناها إن الـ code ده أسهل في الفهم والـ maintenance."
    ],
    [
     "الـ Data declaration بيغطي الـ length والـ type والـ storage class والـ initialization والأسامي الشبه بعض.",
     "صح. الـ subscripts جوه حدود الـ array والـ off-by-one في الـ indexing دول checks تبع الـ data reference.",
     "الـ Computation بيغطي الـ types المختلفة والـ overflow والقسمة على صفر.",
     "الـ Control flow بيغطي السلوك الغلط للـ loops والـ control structures."
    ],
    [
     "الـ Comparison errors عن <bdi dir=\"ltr\">&lt;</bdi> و <bdi dir=\"ltr\">&lt;=</bdi> والـ Boolean operands.",
     "الـ Data reference عن الـ variables اللي مش متعملها initialize وحدود الـ arrays.",
     "صح. احتمال إن الـ divisor يبقى صفر ده check تبع الـ computation errors.",
     "الـ <bdi dir=\"ltr\">Input/output</bdi> errors عن الـ files والـ input من الكيبورد والماوس والشاشة."
    ],
    [
     "صح. الـ operands الغلط بتوع الـ Boolean operator ده check تبع الـ comparison errors.",
     "الـ Computation عن الحسابات، زي الـ types المختلفة والحجم والـ overflow والقسمة على صفر.",
     "الـ Data declaration عن طريقة تعريف الـ variables وعمل الـ initialization ليها.",
     "الـ Control flow عن الـ loops والـ control structures لما تشتغل غلط."
    ],
    [
     "الـ Control flow errors جاية من الـ loops والـ control structures.",
     "الـ Data reference errors جاية من variables مش متعرّفة أو متعملها initialize صح.",
     "صح. القراية من file، والـ input من الكيبورد والماوس، والكتابة على file أو الشاشة كلها <bdi dir=\"ltr\">Input/output</bdi> errors.",
     "الـ Computation errors جاية من حسابات غلط."
    ],
    [
     "غلط، الـ computation errors عن الحسابات (types مختلفة، overflow، قسمة على صفر).",
     "صح. الـ variable اللي مش متعمله initialize واتعمله reference ده data reference error."
    ],
    [
     "صح. الـ overflow في نص الحساب واحد من الـ 4 checks بتوع الـ computation.",
     "غلط، المحاضرة حاطة الـ overflow في نص الحساب تحت الـ computation errors."
    ],
    [
     "دول أنشطة تبع الـ static white-box (الـ formal review).",
     "دول مواضيع تانية في الـ dynamic white-box، مش الـ testing the pieces.",
     "الـ Debugging بيصلّح الـ bugs، وبيتقارن بالـ testing، مش جزء من الـ testing the pieces.",
     "صح. الـ Testing the pieces معناه الـ unit والـ integration testing."
    ],
    [
     "أنواع الـ Code coverage هي الـ statement والـ path والـ condition.",
     "صح. المحاضرة بتقول إن الـ data flow والـ sub-boundaries والـ error forcing هما أنواع الـ data coverage.",
     "استراتيجيات الـ Integration هي الـ bottom-up والـ top-down والـ umbrella.",
     "أنواع الـ Formal review هي الـ peer review والـ walkthrough والـ inspection."
    ],
    [
     "صح. شكل الـ Code Coverage بيتفرع لـ Statement و Path و Condition Coverage.",
     "أنواع الـ Data coverage هي الـ data flow والـ sub-boundaries والـ error forcing.",
     "الـ Static white-box هو الـ formal review والـ standards and guidelines والـ checklist.",
     "استراتيجيات الـ Integration testing هي الـ bottom-up والـ top-down والـ umbrella."
    ],
    [
     "الشرط <bdi dir=\"ltr\">X&lt;5</bdi> بيبقى false، فـ <bdi dir=\"ltr\">B=B*X</bdi> مش بتتنفذ.",
     "الشرط <bdi dir=\"ltr\">Y&gt;2</bdi> بيبقى false، فالـ AND كله false و <bdi dir=\"ltr\">B=B*X</bdi> مش بتتنفذ.",
     "صح. <bdi dir=\"ltr\">3&lt;5</bdi> و <bdi dir=\"ltr\">4&gt;2</bdi> الاتنين true، فـ <bdi dir=\"ltr\">B=B*X</bdi> بتتنفذ وكل الـ statements اتغطت.",
     "بس <bdi dir=\"ltr\">X=3, Y=4</bdi> هي اللي بتخلي جزئين الـ AND true."
    ],
    [
     "دي بتشتغل (<bdi dir=\"ltr\">A=1</bdi> true)، بس مش الوحيدة.",
     "دي بتشتغل (<bdi dir=\"ltr\">B&lt;0</bdi> true)، بس مش الوحيدة.",
     "دي بتشتغل (الجزئين true)، بس مش الوحيدة.",
     "صح. مع الـ OR يكفي جزء واحد true، وكل اختيار فيه جزء true على الأقل، فـ <bdi dir=\"ltr\">C=C-1</bdi> بتتنفذ فيهم كلهم."
    ],
    [
     "أول IF بيتنفذ (A بقت 7)، بس <bdi dir=\"ltr\">X=4</bdi> false و <bdi dir=\"ltr\">A&lt;0</bdi> false، فـ <bdi dir=\"ltr\">A=A*2</bdi> مش بتتنفذ.",
     "صح. <bdi dir=\"ltr\">4&gt;2</bdi> و <bdi dir=\"ltr\">Y=1</bdi>، فـ A بقت 6، وبعدين <bdi dir=\"ltr\">X=4</bdi> true فـ A بقت 12، والاتنين اتنفذوا.",
     "الشرط <bdi dir=\"ltr\">Y=1</bdi> false، فـ <bdi dir=\"ltr\">A=A-X</bdi> مش بتتنفذ، وبس تاني IF اللي بيشتغل.",
     "بس <bdi dir=\"ltr\">X=4, Y=1, A=10</bdi> هي اللي بتشغّل الـ THEN الاتنين."
    ],
    [
     "صح. أي تاريخ غير <bdi dir=\"ltr\">25-12-2008</bdi> بيخلي الـ IF يبقى false، فسطر 3 و 4 بيتنطوا.",
     "ده الـ path لما التاريخ <bdi dir=\"ltr\">25-12-2008</bdi> بس.",
     "سطر 2 (الـ IF) دايماً بيتنفذ، وسطر 5 و 6 الاتنين بيتنفذوا.",
     "سطر 3 محتاج الـ IF يبقى true، وسطر 5 و 6 دايماً بيتنفذوا."
    ],
    [
     "ده يختبر كل sub-condition مرة، مش كل توافيق الـ true والـ false.",
     "الـ 4 دي لـ 2 sub-conditions، زي مثال الـ Date والـ Time في المحاضرة.",
     "الـ 2 دي الـ branch coverage (الـ IF كله true مرة و false مرة)، مش الـ full condition coverage.",
     "صح. كل sub-condition من الـ 3 يا true يا false، فالتوافيق:<span class=\"ltr\">2 × 2 × 2 = 8</span>"
    ],
    [
     "غلط، جزء الـ Time بيبقى false، فالـ AND كله false وسطر 3 بيتنط.",
     "صح. بس الحالة <bdi dir=\"ltr\">(25-12-2008, 00:00:00)</bdi> هي اللي بتشغّل سطر 3، والحالة دي بتشغّل <bdi dir=\"ltr\">1, 2, 5, 6, 7</bdi>."
    ]
   ]
  },
  "4": {
   "notes": [
    {
     "h": "الـ V-model: الـ verification والـ validation",
     "pts": [
      "الشكل اللي في الأول بيعيد الـ V-model:<br>• الجنب الشمال وهو <b>نازل</b> ده الـ <b>verification</b>:<span class=\"ltr\">requirements spec → functional spec → system design → unit design → code</span>• والجنب اليمين وهو <b>طالع</b> ده الـ <b>validation</b>:<span class=\"ltr\">unit test → integration test → system test → acceptance test</span>",
      "الـ test plans بتربط الجنبين: الـ acceptance test plan، الـ system test plan، الـ integration test plan، والـ unit test cases.",
      "شكل 1.3 (V Model):<br>• <b>العمود الشمال</b> نازل بأسهم solid:<span class=\"ltr\"><b>Requirements Specifications → Functional Specifications → System Design → Unit Design → Code</b></span>• <b>العمود اليمين</b> طالع من الـ Code بأسهم solid:<span class=\"ltr\"><b>Unit Test → Integration Test → System Test → Acceptance Test</b></span>• فيه <b>أسهم dotted</b> بتعدّي من الشمال لليمين، ومكتوب على كل سهم اسم الـ plan بتاعه:<span class=\"ltr\">Requirements Specifications → Acceptance Test: <b>Acceptance Test Plan</b></span><span class=\"ltr\">Functional Specifications → System Test: <b>System Test Plan</b></span><span class=\"ltr\">System Design → Integration Test: <b>Integration Test Plan</b></span>• وكلمة <b>Test Cases</b> مكتوبة بين الـ Unit Design والـ Unit Test.<br>• وفيه سهم كبير نازل على الشمال مكتوب عليه <b>Verification</b>، وسهم كبير طالع على اليمين مكتوب عليه <b>Validation</b>."
     ],
     "figH": {
      "qa-v-verify": "الـ V Model (<bdi>Figure 1.3</bdi>): الـ verification نازل على الشمال والـ validation طالع على اليمين"
     }
    },
    {
     "h": "مثال محلول: الـ <code>foo()</code>"
    },
    {
     "h": "الـ Control flow graph بتاع foo",
     "pts": [
      "شكل (الـ control flow graph بتاع foo):<br>• <b>الـ Nodes</b> هي 6 دواير: 1 فوق، و2 تحتها على اليمين، و3 تحت 1، وبعدين 5 (شمال) و4 (يمين)، و6 تحت خالص.<br>• الأسهم الـ solid التقيلة <bdi dir=\"ltr\">1&nbsp;→&nbsp;2</bdi> و <bdi dir=\"ltr\">3&nbsp;→&nbsp;4</bdi> هي <b>True Branch</b>.<br>• والأسهم الـ dotted اللي هي <bdi dir=\"ltr\">1&nbsp;→&nbsp;3</bdi> و <bdi dir=\"ltr\">3&nbsp;→&nbsp;5</bdi> هي <b>False Branch</b>.<br>• والأسهم الرفيعة <bdi dir=\"ltr\">2&nbsp;→&nbsp;3</bdi> و <bdi dir=\"ltr\">4&nbsp;→&nbsp;6</bdi> و <bdi dir=\"ltr\">5&nbsp;→&nbsp;6</bdi> هي <b>Sequential Branch</b>.<br>• وفيه legend فوق على اليمين فيه True Branch و Sequential Branch و False Branch؛ والـ caption مكتوب فيه <bdi dir=\"ltr\">«control flow graph»</bdi>."
     ],
     "figH": {
      "qa-foo-cfg": "الـ control flow graph بتاع <bdi>foo()</bdi> والـ cyclomatic complexity بتاعه"
     }
    },
    {
     "h": "الـ Cyclomatic complexity والـ basis paths"
    },
    {
     "h": "التأكد من الـ test cases",
     "pts": [
      "لما <bdi dir=\"ltr\">a=2, b=0</bdi>:<br>• الشرط <bdi dir=\"ltr\">a&gt;1 && b==0</bdi> بيبقى true، فبننفذ <bdi dir=\"ltr\">x=x/2</bdi>.<br>• وبعدين <bdi dir=\"ltr\">a==2</bdi> بيبقى true، فبننفذ <bdi dir=\"ltr\">x=x+1</bdi>.<br>• والـ path هو:<span class=\"ltr\">1,2,3,4,6 ✔</span>",
      "لما <bdi dir=\"ltr\">a=2, b=1</bdi>:<br>• الشرط <bdi dir=\"ltr\">b==0</bdi> بيبقى false، فبنتنط node 2.<br>• و <bdi dir=\"ltr\">a==2</bdi> بيبقى true، فبنروح لـ node 4.<br>• والـ path هو:<span class=\"ltr\">1,3,4,6 ✔</span>",
      "لما <bdi dir=\"ltr\">a=0, b=0, x=0</bdi>:<br>• الشرط <bdi dir=\"ltr\">a&gt;1</bdi> بيبقى false، فبنتنط node 2.<br>• و <bdi dir=\"ltr\">a==2</bdi> بيبقى false و <bdi dir=\"ltr\">x&gt;1</bdi> بيبقى false، فبنروح للـ else اللي هي node 5.<br>• والـ path هو:<span class=\"ltr\">1,3,5,6 ✔</span>",
      "الـ Cyclomatic complexity بيساوي <b>عدد الـ independent (basis) paths</b>، فبيدينا عدد الـ test cases اللي محتاجينها عشان ننفذ كل basis path (<b>3 في <code>foo()</code></b>، يعني test case لكل basis path، زي ما في الـ slide). ‡ بس هو مش أقل عدد tests للـ branch coverage: الـ <code>foo()</code> بتوصل للـ branch coverage بـ 2 tests بس (<bdi dir=\"ltr\">a=2, b=0</bdi> بيخلي الـ IFs الاتنين true؛ و <bdi dir=\"ltr\">a=0, b=0, x=0</bdi> بيخليهم الاتنين false)."
     ]
    },
    {
     "h": "الـ Triangle problem: الـ functional (black-box) testing",
     "pts": [
      "تمرين: طبّق الـ black box والـ white box على الـ triangle problem. وضّح الـ <b>Function testing والـ statement والـ Path (branch) coverage</b> بتوع الـ triangle problem.",
      "الـ Pseudocode:<pre>read a,b,c;\ntype=\"scalene\";\nif (a==b or a==c or b==c)\n  type=\"isosceles\";\nif (a==b and a==c)\n  type=\"equilateral\";\nif (a&gt;=b+c or b&gt;=a+c or c&gt;=a+b)\n  type=\"not a triangle\";\nif (a&lt;=0 or b&lt;=0 or c&lt;=0)\n  type=\"bad inputs\";\nprint type</pre>",
      "الـ Domain بيتقسم لـ 3 subdomains:<br>• الـ <b>scalene</b>: مفيش أضلاع متساوية.<br>• الـ <b>isosceles</b>: ضلعين متساويين.<br>• الـ <b>equilateral</b>: كلهم متساويين.<br>وزيادة عليهم 2 error subdomains، هما الـ <b>bad inputs</b> والـ <b>not a triangle</b>.<br>كل test case لازم تقول الـ expected output بتاعها."
     ]
    },
    {
     "h": "الـ Functional test cases بتاعة المثلث"
    },
    {
     "h": "ملحوظة على صف الـ bad inputs",
     "pts": [
      "‡ الـ slide بتعتبر (1,2,4) و (3,2,5) <bdi dir=\"ltr\">«bad inputs»</bdi>، بس لو شغّلنا الـ pseudocode عليهم هيطلع <b><bdi dir=\"ltr\">\"not a triangle\"</bdi></b> (<bdi dir=\"ltr\">4&nbsp;≥&nbsp;1+2</bdi> و <bdi dir=\"ltr\">5&nbsp;≥&nbsp;3+2</bdi>)؛ ومفيش ضلع <bdi dir=\"ltr\">≤&nbsp;0</bdi>. الأمثلة الصح هتبقى <bdi dir=\"ltr\">(−1,2,4)</bdi> لـ bad input واحد و <bdi dir=\"ltr\">(0,−2,5)</bdi> لاتنين. أما (0,0,0) فصح: آخر IF بيحط <bdi dir=\"ltr\">\"bad inputs\"</bdi>."
     ]
    },
    {
     "h": "المثلث: الـ statement والـ branch coverage",
     "figH": {
      "qa-triangle-run": "جرّب: شغّل الـ triangle pseudocode بأي a و b و c"
     }
    },
    {
     "h": "أقل sets للـ coverage",
     "pts": [
      "سؤال (الـ slide): هات <b>أقل set من الـ test cases</b> تحقق <b>الـ statement والـ branch coverage</b> للـ pseudocode بتاع الـ triangle problem.",
      "الـ test <bdi dir=\"ltr\">(0,1,0)</bdi>:<br>• عشان <bdi dir=\"ltr\">a==c</bdi>، بيروح لـ isosceles (D).<br>• ومش كلهم متساويين.<br>• وعشان <bdi dir=\"ltr\">b ≥ a+c (1 ≥ 0)</bdi>، بيروح لـ not a triangle (H).<br>• وعشان <bdi dir=\"ltr\">a ≤ 0</bdi>، بيروح لـ bad inputs (J).",
      "الـ (4,4,4) معناها: isosceles (D) و equilateral (F)، ومثلث valid، والأضلاع موجبة.",
      "<b>باستخدام الـ test cases اللي في جدول الـ slide</b>، <b>أقل عدد للـ Statement coverage هو 2 tests</b>، هما <bdi dir=\"ltr\">(4,4,4)</bdi> و <bdi dir=\"ltr\">(0,1,0)</bdi>، وبيشغّلوا كل السطور من A لـ K (الـ <bdi dir=\"ltr\">(4,4,4)</bdi> بس هي اللي بتوصل لـ F، والـ <bdi dir=\"ltr\">(0,1,0)</bdi> بس هي اللي بتوصل لـ H و J).",
      "<b>باستخدام الـ test cases اللي في جدول الـ slide</b>، <b>أقل عدد للـ Branch coverage هو 3 tests</b>: ضيف (3,4,5)، وهي الـ column الوحيدة اللي بتخلي C تبقى false. الـ (0,1,0) بتخلي E تبقى false و G و I يبقوا true؛ والـ (4,4,4) بتخلي E تبقى true و G و I يبقوا false. كده كل IF بقى true و false.",
      "‡ الـ slide مابتديش إجابة. لو مسموح بـ <b>أي</b> input (مش بس الـ columns بتاعة الجدول) الأرقام بتقل: الـ (0,0,0) لوحدها بتشغّل كل السطور من A لـ K (<bdi dir=\"ltr\">0==0</bdi> بتحط isosceles و equilateral، و <bdi dir=\"ltr\">0&nbsp;≥&nbsp;0+0</bdi> بتحط not a triangle، و <bdi dir=\"ltr\">0&nbsp;≤&nbsp;0</bdi> بتحط bad inputs)، فـ <b>الـ statement coverage محتاجة test واحد</b>. والـ (0,0,0) بتخلي كل IF يبقى true، والـ (3,4,5) بتخلي كل IF يبقى false، فـ <b>الـ branch coverage محتاجة 2 tests</b> (test واحد مايقدرش يخلي الـ IF يبقى true و false مع بعض).",
      "شكل (Control flow graph for triangle program):<br>• <b>السلسلة</b>: سلسلة nodes متوصلة بأسهم نازلة على طول:<span class=\"ltr\"><b>a → c → e → g → i</b></span>• <b>الفروع</b>: الـ a كمان بتتفرع لـ <b>isosceles</b>، والـ c لـ <b>equilateral</b>، والـ e لـ <b>not a triangle</b>، والـ g لـ <b>bad inputs</b>.<br>• <b>الأسهم الراجعة</b>: كل side node طالع منه سهم راجع للـ node اللي بعدها في السلسلة:<span class=\"ltr\">isosceles → c, equilateral → e, not a triangle → g, bad inputs → i</span>"
     ],
     "figH": {
      "qa-triangle-cfg": "الـ control flow graph بتاع الـ triangle program، فرع ورا فرع"
     }
    },
    {
     "h": "الـ Triangle: الـ path coverage (8 paths)",
     "pts": [
      "الحروف هي الـ nodes بتاعة جدول الـ statement coverage. والـ T/F نتيجة الأربع IFs: الـ <b>C</b> (أي ضلعين متساويين)، والـ <b>E</b> (كلهم متساويين)، والـ <b>G</b> (مش مثلث)، والـ <b>I</b> (bad inputs).",
      "‡ <b>ليه 8 ومش <bdi dir=\"ltr\">2⁴ = 16</bdi>؟</b> فيه combinations مستحيلة: لو الـ E بـ true يبقى الـ C لازم true، ولو الـ I بـ true (ضلع أقل من أو يساوي صفر) يبقى الـ G كمان true. فالـ path coverage للبرنامج ده محتاج <b>8 test cases</b>.",
      "قارن التلاتة: الـ statement coverage محتاج <b>2</b> من جدول السلايد، والـ branch <b>3</b>، والـ path <b>8</b>. وكل واحد أقوى من اللي قبله."
     ]
    },
    {
     "h": "الـ Functional tests: مساحة المثلث من 3 نقط",
     "pts": [
      "مثال: برنامج بيحسب مساحة مثلث. الـ inputs هي <b>3 sets من الـ <bdi dir=\"ltr\">x,y</bdi> coordinates</b>. اعمل functional tests؛ والإجابة إنك تكمّل الجدول اللي تحت."
     ]
    },
    {
     "h": "الـ Exercise 1: الـ elapsed time (functional tests وstatement coverage)",
     "pts": [
      "<b>السؤال</b>: برنامج بياخد وقتين (12-hour format) ويطبع الدقايق اللي عدّت. (1) اعمل functional tests. (2) لو الوقت أقل من 24 ساعة، اختار tests لحد ما كل statement يتنفذ. (الكود في النص الإنجليزي.)",
      "<b>(1) الـ functional tests</b> لازم يبقى فيها: أقل من ساعة، وأكتر من ساعة، وأكتر من 12 ساعة، وواحد <b>محتاج استلاف ساعة (carry)</b>، وواحد <b>الوقتين فيه معكوسين</b> (أول ست صفوف).",
      "<b>(2) الـ statement coverage</b>: الشيت مستخدم تلات tests:<span class=\"ltr\">12:00 p.m. → 12:40 p.m.<br>9:57 p.m. → 11:40 p.m.<br>5:00 p.m. → 4:00 a.m.</span>الأول بينفذ سطور الـ 12 والـ pm، والتاني الاستلاف، والتالت الـ + 24. ‡ وفيه test واحد يغطيهم كلهم:<span class=\"ltr\"><b>12:50 p.m. → 12:10 p.m.</b> = 23:20</span>",
      "‡ <b>فيه غلطتين في الشيت</b> متصلحين هنا: مكتوب <bdi dir=\"ltr\"><b>min2 = min2 + 1</b></bdi>، بس استلاف ساعة بيزوّد <b>60</b> دقيقة (مع + 1 الـ <bdi dir=\"ltr\">9:57 → 11:40</bdi> بيطلع 0:44 مش 1:43)؛ وكاتب إن <bdi dir=\"ltr\">5:00 p.m. → 4:00 a.m.</bdi> بـ 12:00، وهي <b>11:00</b>."
     ]
    },
    {
     "h": "الـ OOP testing",
     "pts": [
      "الـ testing بتاع الـ object-oriented software فيه <b>شوية challenges جديدة</b>. <b>تقنيات conventional كتير لسه مناسبة</b>.",
      "الـ Functional testing للـ OO software <b>مش مختلف</b> عن الـ software العادي (conventional): الـ test cases بتيجي من الـ functionality المطلوبة في الـ requirements document. أما الـ <b>Structural</b> testing للـ OOP فمختلف جدًا.",
      "هنغطي 2 structural testing approaches: الـ <b>Method-message (MM) testing</b> والـ <b>function pair testing</b>.",
      "الـ software العادي بيستخدم coverage criteria (statement و branch و data flow). ممكن نطبقها على الـ OO، بس الـ statement والـ branch coverage <b>شكلهم مش مناسبين</b> لتعقيد الـ OO: لازم نختبر <b>الـ interactions بين الـ methods</b>.",
      "الـ <b>MM (Method-Message) testing</b>: كل method call لازم يتختبر مرة واحدة على الأقل. لو method بتنادي method تانية كذا مرة، كل call بيتختبر مرة واحدة بس. هو أبسط criterion و<b>مابيشملش (does not subsume) الـ statement coverage</b>.",
      "الـ <b>Function Pair (FP) testing</b>: كل الـ sequences الممكنة من تنفيذ الـ methods <b>اللي طولها اتنين</b> لازم تتختبر، وعادةً بتبقى مبنية على <b>state machine diagram</b>."
     ]
    },
    {
     "h": "مثال الـ Stack: الـ MM والـ FP",
     "pts": [
      "الـ states هي <b>Empty و Normal و Full</b>.<br>• الـ <b>new</b> بيودّي على الـ Empty.<br>• الـ <b>push</b>:<span class=\"ltr\">Empty→Normal, Normal→Normal, Normal→Full, Full→error</span>• الـ <b>pop</b>:<span class=\"ltr\">Empty→error, Normal→Normal, Normal→Empty, Full→Normal</span>",
      "شكل (الـ state machine بتاعة الـ stack؛ الـ slide: <bdi dir=\"ltr\">«Find MM and FP of the stack in the following figure»</bdi>):<br>• فيه 3 states هي <b>Empty</b> و<b>Normal</b> و<b>Full</b>.<br>• فيه نقطة سودا (البداية) طالع منها سهم <b>New</b> داخل على الـ Empty.<br>• الـ <b>Push</b> بيودّي من الـ Empty للـ Normal، ومن الـ Normal للـ Full.<br>• والـ <b>Pop</b> بيودّي من الـ Full للـ Normal، ومن الـ Normal للـ Empty.<br>• وتحت الـ Normal فيه loop مكتوب عليه <b>Push pop</b> بيطلع من الـ Normal ويرجعلها.<br>• وفيه سهم <b>Pop</b> طالع من الـ Empty وسهم <b>Push</b> طالع من الـ Full، والاتنين مش رايحين لأي state (دي حالات الـ error).",
      "الـ <b>MM</b>: ممكن نحقق الـ MM testing بـ sequence بسيطة من <b>create و push و pop</b>.",
      "الـ <b>FP (14 pairs)</b>:<span class=\"ltr\">(1) new-pop (empty: error)</span><span class=\"ltr\">(2) new-push</span><span class=\"ltr\">(3) push(from empty)-push</span><span class=\"ltr\">(4) push(from empty)-pop</span><span class=\"ltr\">(5) push(normal→normal)-push (لسه normal)</span><span class=\"ltr\">(6) push(normal→normal)-push (بقى full)</span><span class=\"ltr\">(7) push(normal→normal)-pop</span><span class=\"ltr\">(8) push(normal→full)-push (error)</span><span class=\"ltr\">(9) push(normal→full)-pop</span><span class=\"ltr\">(10) pop(normal→normal)-push <b>(لسه normal)</b></span><span class=\"ltr\">(11) pop(normal→normal)-pop (لسه normal)</span><span class=\"ltr\">(12) pop(normal→normal)-pop (بقى empty)</span><span class=\"ltr\">(13) pop(into empty)-push</span><span class=\"ltr\">(14) pop(into empty)-pop (error)</span>"
     ],
     "figH": {
      "qa-stack-fp": "جرّب: اعمل push و pop على الـ stack واجمع الـ 14 function pair"
     }
    },
    {
     "h": "الـ Homework: الـ MM والـ FP بتوع الـ Queue (محلول)",
     "pts": [
      "الـ state machine بتاعة الـ queue هي بتاعة الـ stack بأسامي تانية: الـ <b>insert</b> بدل push، والـ <b>delete</b> بدل pop؛ والـ states هي <bdi dir=\"ltr\"><b>Empty, Normal, Full</b></bdi>. والـ insert على Full والـ delete على Empty دي errors. والسؤال جه في <bdi dir=\"ltr\"><b>final 2025/26</b></bdi>.",
      "الـ <b>MM</b>: الـ sequence <bdi dir=\"ltr\"><b>create (new), insert, delete</b></bdi> بينادي كل method مرة.",
      "الـ <b>FP (14 pairs)</b>:<span class=\"ltr\">(1) new-delete (on empty, error)<br>(2) new-insert<br>(3) insert (from empty)-insert<br>(4) insert (from empty)-delete<br>(5) insert (normal→normal)-insert (still normal)<br>(6) insert (normal→normal)-insert (into full)<br>(7) insert (normal→normal)-delete<br>(8) insert (normal→full)-insert (error)<br>(9) insert (normal→full)-delete<br>(10) delete (normal→normal)-insert (still normal)<br>(11) delete (normal→normal)-delete (still normal)<br>(12) delete (normal→normal)-delete (into empty)<br>(13) delete (into empty)-insert<br>(14) delete (into empty)-delete (error)</span>"
     ]
    },
    {
     "h": "أسئلة المحاضرة (الإجابات)",
     "pts": [
      "سؤال <b>Q1</b>: الـ functional testing للـ OO software بيتعمل إزاي؟ زي الـ conventional بالظبط: الـ test cases من الـ functionality المطلوبة في الـ requirements document.",
      "سؤال <b>Q2</b>: هل الـ statement coverage مفيد للـ OO؟ محدود: ممكن يتطبق بس مابيختبرش الـ interactions بين الـ methods.",
      "سؤال <b>Q3</b>: هل الـ MM بيشمل (subsume) الـ statement coverage؟ <b>لأ</b>، والمحاضرة بتقول:<span class=\"ltr\">«MM testing does not subsume every-statement coverage»</span>الـ student summary بتاع lec-4 بيقول «Yes»؛ وده بيتعارض مع الـ slide.",
      "سؤال <b>Q4</b>: ميزة الـ function pair coverage؟ بيختبر sequences من تنفيذ اتنين methods، فبيمسك الـ interaction faults والـ bugs اللي معتمدة على الـ state (زي push على stack full، أو pop على stack empty) اللي الـ MM testing بتاع الـ call الواحد بيفوّتها."
     ]
    }
   ],
   "cards": [
    "القانون:<span class=\"ltr\">V(G) = E − N + 2P</span>والـ P هو عدد الـ connected components، وغالبًا 1. وبتساوي كمان عدد الـ predicate nodes زائد 1، وده نفس عدد الـ regions.",
    "الحساب:<span class=\"ltr\">7 edges − 6 nodes + 2 = 3</span>",
    "الـ basis paths هي:<span class=\"ltr\">1,2,3,4,6; 1,3,4,6; 1,3,5,6</span>",
    "عدد الـ independent (basis) paths.",
    "الشمال (نازل) هو الـ verification؛ واليمين (طالع) هو الـ validation.",
    "الـ scalene والـ isosceles والـ equilateral، وزيادة عليهم الـ error cases، هما الـ bad inputs والـ not a triangle.",
    "من الـ test cases اللي في جدول الـ slide، هما <bdi dir=\"ltr\">(4,4,4)</bdi> و <bdi dir=\"ltr\">(0,1,0)</bdi>. ‡ ولو أي input مسموح: <bdi dir=\"ltr\">(0,0,0)</bdi> لوحدها (test واحد).",
    "من الـ test cases اللي في جدول الـ slide، هما <bdi dir=\"ltr\">(3,4,5)</bdi> و <bdi dir=\"ltr\">(4,4,4)</bdi> و <bdi dir=\"ltr\">(0,1,0)</bdi>. ‡ ولو أي input مسموح: <bdi dir=\"ltr\">(0,0,0)</bdi> و <bdi dir=\"ltr\">(3,4,5)</bdi> (2 tests).",
    "كل method call بيتختبر مرة واحدة على الأقل.",
    "لأ.",
    "كل الـ sequences من تنفيذ الـ methods اللي طولها اتنين، مبنية على state machine.",
    "الـ create والـ push والـ pop.",
    "الـ Empty والـ Normal والـ Full.",
    "14.",
    "فيه <b>8</b> paths، يعني 8 test cases (والـ statement 2 والـ branch 3 من جدول السلايد).",
    "الـ sequence هو <bdi dir=\"ltr\"><b>create (new), insert, delete</b></bdi>."
   ],
   "qa": [
    "الـ nodes من 1 لـ 6، والـ edges هي:<span class=\"ltr\">1-2, 1-3, 2-3, 3-4, 3-5, 4-6, 5-6</span>فبيدّونا <bdi dir=\"ltr\">E=7</bdi> و <bdi dir=\"ltr\">N=6</bdi>، يبقى:<span class=\"ltr\">V(G)=7-6+2=3</span>وده برضه 2 predicates + 1.<br>والـ basis paths هما:<span class=\"ltr\">1,2,3,4,6 (a=2,b=0,x=0)</span><span class=\"ltr\">1,3,4,6 (a=2,b=1,x=0)</span><span class=\"ltr\">1,3,5,6 (a=0,b=0,x=0)</span>",
    "الـ MM testing بيطلب إن كل method call يتختبر مرة واحدة على الأقل (كل call مرة واحدة حتى لو بيتكرر). هو أبسط criterion ومابيشملش الـ statement coverage. أما الـ function pair testing فبيطلب كل sequence ممكنة من تنفيذ اتنين methods، وعادةً بتطلع من state machine diagram، فبيختبر الـ interactions والسلوك اللي معتمد على الـ state.",
    "باستخدام الـ test cases اللي في جدول الـ slide:<span class=\"ltr\">3,4,5 / 3,5,3 / 0,1,0 / 4,4,4</span>• الـ <b>Statement</b>: <bdi dir=\"ltr\">(4,4,4)</bdi> و <bdi dir=\"ltr\">(0,1,0)</bdi>، ودول بيوصلوا لـ isosceles و equilateral و not a triangle و bad inputs (2 tests).<br>• الـ <b>Branch</b>: ضيف <bdi dir=\"ltr\">(3,4,5)</bdi> عشان أول IF يبقى false كمان (3 tests). كده كل decision بقت true و false مرة على الأقل.<br>‡ الـ slide مابتديش إجابة؛ لو أي input مسموح، الـ <bdi dir=\"ltr\">(0,0,0)</bdi> لوحدها بتشغّل كل السطور من A لـ K، فالـ statement coverage محتاجة test واحد، والـ <bdi dir=\"ltr\">(0,0,0)</bdi> (كل IF بيبقى true) مع الـ <bdi dir=\"ltr\">(3,4,5)</bdi> (كل IF بيبقى false) بيدّوا branch coverage بـ 2 tests.",
    "الـ 14 function pairs:<span class=\"ltr\">new-pop (error)</span><span class=\"ltr\">new-push</span><span class=\"ltr\">push(from empty)-push</span><span class=\"ltr\">push(from empty)-pop</span><span class=\"ltr\">push(normal)-push (لسه normal)</span><span class=\"ltr\">push(normal)-push (بقى full)</span><span class=\"ltr\">push(normal)-pop</span><span class=\"ltr\">push(to full)-push (error)</span><span class=\"ltr\">push(to full)-pop</span><span class=\"ltr\">pop(normal)-push (لسه normal)</span><span class=\"ltr\">pop(normal)-pop (لسه normal)</span><span class=\"ltr\">pop(normal)-pop (بقى empty)</span><span class=\"ltr\">pop(into empty)-push</span><span class=\"ltr\">pop(into empty)-pop (error)</span>",
    "فيه <b>8</b> paths ممكنة:<span class=\"ltr\">3,4,5 → scalene<br>3,4,8 → not a triangle<br>0,5,6 → bad inputs<br>5,8,5 → isosceles<br>3,8,3 → not a triangle<br>0,4,0 → bad inputs<br>3,3,3 → equilateral<br>0,0,0 → bad inputs</span>",
    "الـ <b>MM</b>: <bdi dir=\"ltr\">create (new), insert, delete</bdi>.<br>والـ <b>FP</b>: نفس الـ 14 pair بتوع الـ stack بس insert بدل push وdelete بدل pop: الـ new-delete (error)، والـ new-insert، واتنين بعد insert من empty، وتلاتة بعد insert <bdi dir=\"ltr\">(normal→normal)</bdi>، واتنين بعد insert <bdi dir=\"ltr\">(normal→full)</bdi>، وتلاتة بعد delete <bdi dir=\"ltr\">(normal→normal)</bdi>، واتنين بعد delete (into empty). والقايمة الكاملة في النوتس.",
    "الـ functional tests:<span class=\"ltr\">Less than 1 hour: 10:00 a.m. → 10:40 a.m. = 0:40<br>More than 1 hour: 3:00 a.m. → 7:24 a.m. = 4:24<br>More than 12 hours: 3:00 a.m. → 9:15 p.m. = 18:15<br>Carry: 1:50 a.m. → 3:40 a.m. = 1:50<br>Carry: 9:57 p.m. → 11:40 p.m. = 1:43<br>Reversed: 5:00 p.m. → 4:00 a.m. = error</span>(أو 11:00 لو المقصود اليوم اللي بعده.)"
   ],
   "quiz": [
    [
     "صح. الـ MM testing محتاج بس إن كل method call تتختبر مرة على الأقل؛ والمحاضرة بتقول إن sequence بسيطة create و push و pop بتحقق ده للـ stack (L4, Stack example).",
     "الـ methods بتاعة الـ stack هي <bdi dir=\"ltr\">new/create</bdi> و push و pop؛ <bdi dir=\"ltr\">«insert»</bdi> مش منهم، فالـ sequence دي مش بتختبر الـ push.",
     "الـ pop عمره ما اتنادى، فواحدة من methods الـ stack ما اتختبرتش؛ الـ MM محتاج كل method call مرة على الأقل: create و push و pop.",
     "الـ <bdi dir=\"ltr\">«insert»</bdi> مش method في الـ stack والـ pop ناقص، فلا push ولا pop اتختبروا؛ الـ sequence بتاعة المحاضرة هي create و push و pop."
    ],
    [
     "الـ <bdi dir=\"ltr\">V(G)&nbsp;=&nbsp;1</bdi> بس للـ code الماشي في خط مستقيم من غير decisions؛ الـ <code>foo()</code> فيها 2 predicate nodes (1 و 3)، فـ <bdi dir=\"ltr\">V(G)&nbsp;=&nbsp;3</bdi>.",
     "الـ 2 ده عدد الـ predicate nodes (1 و 3)؛ والحساب:<span class=\"ltr\">V(G) = predicates + 1 = 3</span>أو:<span class=\"ltr\">E − N + 2 = 7 − 6 + 2 = 3</span>",
     "صح. الحساب:<span class=\"ltr\">V(G) = E − N + 2P = 7 − 6 + 2(1) = 3</span>وده نفس عدد الـ predicate nodes زائد 1 (يعني <bdi dir=\"ltr\">2&nbsp;+&nbsp;1</bdi>)، ونفس الـ 3 regions بتوع الـ graph (<bdi dir=\"ltr\">L4, foo()</bdi>).",
     "الـ 13 جاية من E + N (يعني <bdi dir=\"ltr\">7&nbsp;+&nbsp;6</bdi>)، وده مش الـ formula. الـ formula الصح:<span class=\"ltr\">V(G) = E − N + 2P = 7 − 6 + 2 = 3</span>"
    ],
    [
     "صح. بتدينا عدد الـ independent (basis) paths.",
     "الـ States والـ transitions بييجوا من الـ state machine diagram (اللي بنستخدمه في الـ function pair testing)، مش من الـ cyclomatic complexity.",
     "الـ Cyclomatic complexity بتتحسب من الـ edges والـ nodes والـ decisions بتوع الـ flow graph، مش من الـ lines؛ وبتدينا عدد الـ independent paths.",
     "فيه statements كتير ممكن تبقى على path واحد؛ الـ <bdi dir=\"ltr\">V(G)</bdi> بيعدّ الـ independent (basis) paths، يعني أقل عدد tests للـ basis path coverage."
    ],
    [
     "صح. المحاضرة بتقول إن الـ MM testing هو أبسط OO criterion ومش بيـ subsume الـ statement coverage: إنك تنادي كل method مرة مش معناه إن كل statement اتنفذت (L4, OOP testing).",
     "المحاضرة ذكرت الـ statement coverage بس.",
     "المحاضرة ما اتكلمتش عن الـ data coverage في علاقتها بالـ MM testing؛ هي قالت بس إن الـ MM مش بيـ subsume الـ statement coverage.",
     "الـ State coverage ما اتقارنتش بالـ MM في المحاضرة (الـ states تبع الـ function pair testing)؛ المعلومة المذكورة عن الـ statement coverage."
    ],
    [
     "القيم <bdi dir=\"ltr\">a=2, b=0</bdi> بتخلي أول IF true (node 2)، وبعدين <bdi dir=\"ltr\">a==2</bdi> بتودّي لـ node 4، فالـ path يبقى <bdi dir=\"ltr\">1,2,3,4,6</bdi>، وده basis path 1 في المحاضرة.",
     "الـ <bdi dir=\"ltr\">b=1</bdi> بتفوّت node 2، بس <bdi dir=\"ltr\">a==2</bdi> بتخلي تاني IF true، فـ node 4 بتتنفذ: الـ path يبقى <bdi dir=\"ltr\">1,3,4,6</bdi>، وده basis path 2.",
     "صح. أول IF بيبقى false، وبعدين <bdi dir=\"ltr\">a≠2</bdi> و <bdi dir=\"ltr\">x=0</bdi> مش <bdi dir=\"ltr\">&gt;1</bdi>، فالـ else (5) بيتنفذ.",
     "القيم <bdi dir=\"ltr\">a=3, b=0</bdi> بتخلي أول IF true (في node 2 بتبقى <bdi dir=\"ltr\">x=9/3=3</bdi>)، وبعدين <bdi dir=\"ltr\">x&gt;1</bdi> بيبقى true، فـ node 4 بتتنفذ، والـ path يبقى <bdi dir=\"ltr\">1,2,3,4,6</bdi>."
    ],
    [
     "من الـ 4 columns بتوع الجدول، الـ (4,4,4) بس هي اللي بتوصل لـ equilateral (F)، والـ (0,1,0) بس هي اللي بتوصل لـ not a triangle (H) و bad inputs (J)، فمفيش column واحدة بتشغّل كل السطور. (‡ لو أي input مسموح، الـ (0,0,0) لوحدها كانت هتعملها.)",
     "صح. الـ (4,4,4) بتنفّذ isosceles و equilateral؛ والـ (0,1,0) بتنفّذ isosceles و not a triangle و bad inputs. الاتنين مع بعض بيشغّلوا كل الـ lines من A لـ K (L4, Minimal coverage sets).",
     "جدول الـ slide فيه 4 columns، بس 2 كفاية.",
     "الـ 16 أكتر بكتير من الـ minimum؛ الـ statement coverage محتاجة بس كل line تتنفذ مرة، والـ (4,4,4) مع الـ (0,1,0) بيعملوا ده خلاص."
    ],
    [
     "الـ type بيتحط isosceles الأول (<bdi dir=\"ltr\">a==c, 0==0</bdi>)، بس الـ IFs اللي بعده بتكتب فوقه: not a triangle (<bdi dir=\"ltr\">1&nbsp;≥&nbsp;0+0</bdi>)، وبعدين bad inputs (<bdi dir=\"ltr\">a&nbsp;≤&nbsp;0</bdi>).",
     "الـ <bdi dir=\"ltr\">«not a triangle»</bdi> بيتحط عشان <bdi dir=\"ltr\">b&nbsp;≥&nbsp;a+c</bdi> (<bdi dir=\"ltr\">1&nbsp;≥&nbsp;0</bdi>)، بس آخر IF (<bdi dir=\"ltr\">a&nbsp;≤&nbsp;0</bdi>) بيكتب فوقه bad inputs قبل الـ print.",
     "صح. آخر IF (a ≤ 0) بيكتب فوق الـ type.",
     "الـ scalene دي القيمة الابتدائية بس؛ <bdi dir=\"ltr\">a==c</bdi> بتغيّرها لـ isosceles، والـ IFs اللي بعد كده بتسيبها bad inputs."
    ],
    [
     "إنك تختبر كل method call مرة ده الـ MM (method-message) coverage؛ الـ FP coverage بيختبر كل sequence من 2 method executions.",
     "صح. وعادةً بتطلع من state machine diagram.",
     "«كل statement» ده الـ statement coverage، وده criterion تقليدي المحاضرة بتقول إنه مش كفاية للـ OO؛ أما الـ FP فبيختبر pairs من الـ method executions.",
     "الـ FP فيه error pairs (زي new-pop، و push على stack full) بس هو محتاج كل الـ sequences اللي طولها 2، يعني 14 pair في مثال الـ stack."
    ],
    [
     "ده صح بالنسبة للـ <b>STRUCTURAL</b> testing، مش الـ functional.",
     "صح. الـ test cases بتيجي من الـ functionality المطلوبة.",
     "الـ Functional (black-box) testing بيطلّع الـ test cases من الـ requirements document، فمش محتاج source code.",
     "الـ Statement coverage ده structural (code-based) criterion؛ الـ functional testing للـ OO بيعتمد على الـ functionality المطلوبة، زي الـ software التقليدي بالظبط."
    ],
    [
     "الـ Validation هي الناحية اليمين الطالعة من الـ V (من الـ unit test لحد الـ acceptance test)؛ الناحية الشمال النازلة هي الـ verification.",
     "صح. الناحية الشمال النازلة هي الـ verification:<span class=\"ltr\">requirements spec → functional spec → system design → unit design → code</span>والناحية اليمين الطالعة هي الـ validation (L4, V-model).",
     "الـ Debugging مش label في رسمة الـ V-model؛ الناحيتين هما verification (شمال، نازل) و validation (يمين، طالع).",
     "الـ Maintenance دي phase في الـ Waterfall، مش label في الـ V-model؛ الناحية الشمال في الرسمة verification واليمين validation."
    ],
    [
     "صح. مثلث قائم ضلعيه 4 و 4، ومساحته:<span class=\"ltr\">½·4·4 = 8</span>",
     "الـ 16 جاية من:<span class=\"ltr\">16 = 4 × 4</span>وده ناسي الـ ½. الـ right triangle اللي ضلعيه 4 و 4 مساحته:<span class=\"ltr\">½ × 4 × 4 = 8</span>",
     "عشان يبقى Not a triangle لازم النقط تبقى على خط واحد، زي (1,1) و (1,5) و (1,10) على الخط <bdi dir=\"ltr\">x=1</bdi>؛ هنا (5,1) برّه الخط، فده triangle حقيقي.",
     "الـ 50 دي الـ expected area بتاعة حالات الـ 10 في 10، زي (10,10) و (0,10) و (10,0)؛ النقط دي ضلوعها 4، فالمساحة 8."
    ],
    [
     "صح. الـ method-message (MM) testing محتاج كل method call يتختبر مرة على الأقل. للـ stack المحاضرة 4 بتقول «تسلسل بسيط create وpush وpop ممكن يحقق الـ MM testing». والـ state diagram بتاع الـ queue (Empty وNormal وFull) بيستخدم new وinsert وdelete، فالتسلسل بتاعه create وinsert وdelete <bdi dir=\"ltr\">(L4)</bdi>.",
     "خلط بين الاتنين: الـ pop بتاع الـ stack؛ والـ queue بيشيل بـ delete.",
     "ده تسلسل الـ stack من السلايد بالظبط؛ الـ push والـ pop مش methods الـ queue.",
     "خلط بين الاتنين: الـ push بتاع الـ stack؛ والـ queue بيضيف بـ insert."
    ],
    [
     "الثابت غلط: foo() هتدّي <bdi dir=\"ltr\">7 − 6 + 3 = 4</bdi> مش 3 بتاعة المحاضرة <bdi dir=\"ltr\">(L4)</bdi>.",
     "معكوسة: foo() هتدّي <bdi dir=\"ltr\">6 − 7 + 2 = 1</bdi> <bdi dir=\"ltr\">(L4)</bdi>.",
     "صح. المحاضرة 4: <bdi dir=\"ltr\">V(G) = E − N + 2P</bdi>، و<bdi dir=\"ltr\">P = 1</bdi> لبرنامج واحد، فـ <bdi dir=\"ltr\">V(G) = E − N + 2</bdi>. لـ foo(): <bdi dir=\"ltr\">7 − 6 + 2 = 3</bdi>، زي <bdi dir=\"ltr\">predicate nodes + 1 = 2 + 1</bdi> <bdi dir=\"ltr\">(L4)</bdi>.",
     "زي أول اختيار (الكويز كاتبه مرتين): الثابت غلط <bdi dir=\"ltr\">(L4)</bdi>."
    ],
    [
     "السلايد بتقول إن الـ FP بيعتمد على state machine diagram: الرسمة هي مصدر الـ pairs، مش الحاجة اللي بتتختبر <bdi dir=\"ltr\">(L4)</bdi>.",
     "ملوش علاقة بالـ function pair في المحاضرة؛ الـ data flow نوع من الـ data coverage <bdi dir=\"ltr\">(L3)</bdi>.",
     "مستحيل، لأن الـ data flow diagram غلط.",
     "صح. المحاضرة 4: في كود الـ OO «لازم نختبر التفاعل بين الـ methods»، والـ MM والـ function pair هما الطريقتين لده. الـ function pair بيختبر «كل التسلسلات الممكنة لتنفيذ methods بطول اتنين»، وعادة بيعتمد على state machine diagram <bdi dir=\"ltr\">(L4)</bdi>."
    ],
    [
     "المحاضرة 4 مش بتقارن الـ data coverage (فكرة white-box من المحاضرة 3) بالـ MM.",
     "الـ states تبع الـ function pair testing؛ السلايد مش بتقارن الـ state coverage بالـ MM <bdi dir=\"ltr\">(L4)</bdi>.",
     "صح. المحاضرة 4: الـ MM testing «أبسط criterion ومش بيغطي (does not subsume) الـ statement coverage»: إنك تنادي كل method مرة مش معناه إن كل الـ statements جواها اتنفذت <bdi dir=\"ltr\">(L4)</bdi>.",
     "السلايد بتذكر الـ statement coverage بس <bdi dir=\"ltr\">(L4)</bdi>."
    ],
    [
     "الـ states بتيجي من state machine diagram، وده للـ function pair testing <bdi dir=\"ltr\">(L4)</bdi>.",
     "الـ V(G) بيعدّ القرارات مش السطور: كود من غير IF يبقى <bdi dir=\"ltr\">V(G) = 1</bdi> مهما كان طويل.",
     "الـ statements مبتغيرش الـ V(G) إلا لو فيها قرار؛ والـ statement coverage فكرة تانية <bdi dir=\"ltr\">(L3)</bdi>.",
     "صح. المحاضرة 4: الـ cyclomatic complexity هو «عدد الـ independent (basis) paths»، فبيدّيك عدد الـ test cases اللي محتاجها عشان تشغّل كل basis path. والـ foo() عندها <bdi dir=\"ltr\">V(G) = 3</bdi> و3 basis paths: <bdi dir=\"ltr\">1-2-3-4-6, 1-3-4-6, 1-3-5-6</bdi>."
    ]
   ],
   "extra": [
    [
     "الـ 1 جاية من:<span class=\"ltr\">1 = 8 − 7</span>ودي ناسية الـ <bdi dir=\"ltr\">+2P</bdi>. الصح:<span class=\"ltr\">V(G) = E − N + 2P = 8 − 7 + 2(1) = 3</span>",
     "صح. الحساب:<span class=\"ltr\">V(G) = E − N + 2P = 8 − 7 + 2(1) = 3</span>يعني الـ graph فيه 3 independent paths (L4, Cyclomatic complexity).",
     "ده مستخدم <bdi dir=\"ltr\">P&nbsp;=&nbsp;2</bdi>، يعني <bdi dir=\"ltr\">8&nbsp;−&nbsp;7&nbsp;+&nbsp;4</bdi>؛ والـ graph عبارة عن component واحدة.",
     "الـ 15 جاية من E + N (يعني <bdi dir=\"ltr\">8&nbsp;+&nbsp;7</bdi>)، لكن الـ nodes بتتطرح مش بتتجمع:<span class=\"ltr\">V(G) = 8 − 7 + 2 = 3</span>"
    ],
    [
     "صح. فيه 3 simple decisions (predicate nodes)، يعني:<span class=\"ltr\">V(G) = 3 + 1 = 4</span>",
     "الـ 3 ده عدد الـ predicates؛ لازم تزود 1.",
     "الـ 5 كانت هتحتاج 4 predicate nodes؛ الـ code فيه 3 IFs بس (<bdi dir=\"ltr\">x&gt;0</bdi> و <bdi dir=\"ltr\">z&gt;0</bdi> و <bdi dir=\"ltr\">y&gt;10</bdi>)، يعني:<span class=\"ltr\">V(G) = 3 + 1 = 4</span>",
     "الـ <bdi dir=\"ltr\">V(G)</bdi> مش <bdi dir=\"ltr\">2^3</bdi>؛ هي بتزيد واحد مع كل decision."
    ],
    [
     "صح. الشرط <bdi dir=\"ltr\">a&gt;1 && b==0</bdi> بيبقى true، فـ <bdi dir=\"ltr\">x = 2/3 ≈ 0.67</bdi>؛ وبعدين <bdi dir=\"ltr\">a==2</bdi> بيبقى false و <bdi dir=\"ltr\">x&gt;1</bdi> بيبقى false، فالـ else (node 5) بيتنفذ.",
     "بعد node 2 بتبقى <bdi dir=\"ltr\">x ≈ 0.67</bdi>، فـ <bdi dir=\"ltr\">x&gt;1</bdi> بيبقى false، والـ a مش 2؛ فمش هنوصل لـ node 4.",
     "أول IF بيبقى true (<bdi dir=\"ltr\">3&nbsp;&gt;&nbsp;1</bdi> و <bdi dir=\"ltr\">b&nbsp;=&nbsp;0</bdi>)، فـ node 2 بيتنفذ.",
     "أول IF بيبقى true، فمينفعش نتنط node 2."
    ],
    [
     "بيتحط الأول، بس الـ IF اللي بعده (<bdi dir=\"ltr\">4&nbsp;&gt;=&nbsp;2+2</bdi>) بيكتب فوقه.",
     "فيه ضلعين متساويين، فالـ scalene بيتكتب فوقه.",
     "كل الأضلاع موجبة، فآخر IF بيبقى false.",
     "صح. الشرط <bdi dir=\"ltr\">a==b</bdi> بيحط isosceles، بس بعدها <bdi dir=\"ltr\">c &gt;= a+b (4 &gt;= 4)</bdi> بيحط <bdi dir=\"ltr\">\"not a triangle\"</bdi>؛ ومفيش ضلع ≤ 0."
    ],
    [
     "الـ (4,4,4) والـ (0,1,0) لازم الاتنين (هما بس اللي بيوصلوا لـ equilateral و not a triangle و bad inputs)، والاتنين بيخلّوا أول IF يبقى true؛ ومن columns الجدول الـ (3,4,5) بس هي اللي بتخليه false، فالـ 2 مش كفاية. (‡ لو أي input مسموح، الـ (0,0,0) + (3,4,5) كانوا هيدّوا 2.)",
     "جدول الـ slide فيه 4 columns، بس 3 tests كفاية.",
     "صح. (4,4,4) و (0,1,0) وزيادة عليهم (3,4,5)، اللي بتخلي أول IF يبقى false.",
     "مش محتاجين test لكل subdomain عشان الـ branch coverage."
    ],
    [
     "المحاضرة بتقول إن كل call بيتختبر مرة واحدة بس حتى لو بيحصل كذا مرة.",
     "صح. كل method call بيتختبر مرة واحدة على الأقل؛ والـ calls المتكررة بتتختبر مرة واحدة بس.",
     "الـ MM مفيهوش قاعدة «اختبر مرتين»: كل call بتتختبر مرة على الأقل، والـ calls المتكررة لنفس الـ method بتتختبر مرة واحدة بس.",
     "الـ MM بيطلب إن كل method call يتختبر مرة واحدة على الأقل."
    ],
    [
     "الـ push عمره ما بينقل من Full لـ Normal؛ الـ pop هو اللي بيعمل كده.",
     "الـ push من Full ده error state في الـ diagram.",
     "صح. ده pair رقم 8: الـ push على stack full بيطلّع error.",
     "الـ Push عمره ما بيفضّي الـ stack؛ الـ Empty بنوصلها بس بـ pop من Normal. والـ push على stack Full ده error (pair 8)."
    ],
    [
     "صح. التلات نقط على نفس الخط (<bdi dir=\"ltr\">y = x</bdi>)، فهما collinear، زي <bdi dir=\"ltr\">(1,1)</bdi> و <bdi dir=\"ltr\">(1,5)</bdi> و <bdi dir=\"ltr\">(1,10)</bdi>.",
     "النقط (0,0) و (4,0) و (0,6) مش على خط واحد؛ بيعملوا right triangle ضلعيه 4 و 6، ومساحته:<span class=\"ltr\">½ × 4 × 6 = 12</span>",
     "النقط (1,1) و (5,1) و (1,4) مش collinear؛ بيعملوا right triangle ضلعيه 4 و 3، ومساحته:<span class=\"ltr\">½ × 4 × 3 = 6</span>",
     "النقط (0,0) و (3,0) و (3,3) مش collinear؛ بيعملوا right triangle ضلعيه 3 و 3، ومساحته:<span class=\"ltr\">½ × 3 × 3 = 4.5</span>"
    ],
    [
     "المحاضرة بتقول إن الـ statement والـ branch coverage شكلهم مش مناسبين لتعقيد الـ OO، عشان لازم نختبر الـ interactions بين الـ methods.",
     "صح. ممكن يتطبقوا، بس مابيختبروش الـ interactions بين الـ methods؛ وعشان كده بنستخدم الـ MM والـ FP testing."
    ],
    [
     "الـ 3 بتعدّ الـ inner regions بس؛ الـ outer region كمان بتتحسب، يعني:<span class=\"ltr\">V(G) = 3 + 1 = 4</span>وفي foo كان:<span class=\"ltr\">2 inner + 1 outer = 3</span>",
     "ده بيطرح بدل ما يزود الـ outer region.",
     "الـ 5 بتضيف 2 outer regions؛ الـ planar graph فيه outer region واحدة بالظبط، يعني:<span class=\"ltr\">V(G) = 3 + 1 = 4</span>",
     "صح. الـ <bdi dir=\"ltr\">V(G)</bdi> بيساوي عدد الـ regions، يعني:<span class=\"ltr\">3 inner + 1 outer = 4</span>والـ foo كان فيها <bdi dir=\"ltr\">2&nbsp;+&nbsp;1&nbsp;=&nbsp;3</bdi>."
    ],
    [
     "صح. السهم من الـ Requirements Specifications للـ Acceptance Test مكتوب عليه Acceptance Test Plan.",
     "الـ System Test Plan بيربط الـ Functional Specifications بالـ System Test.",
     "الـ Integration Test Plan بيربط الـ System Design بالـ Integration Test.",
     "كلمة Test Cases مكتوبة بين الـ Unit Design والـ Unit Test."
    ],
    [
     "صح. الشكل حاطط كلمة Test Cases بين الـ Unit Design والـ Unit Test.",
     "غلط، ده بالظبط مكان كلمة Test Cases في الشكل، والروابط التانية هي test plans."
    ],
    [
     "ده <bdi dir=\"ltr\">E − N</bdi> من غير ما نزود <bdi dir=\"ltr\">2P</bdi>.",
     "صح.<span class=\"ltr\">V(G) = E − N + 2P = 10 − 8 + 2(1) = 4</span>",
     "ده على أساس <bdi dir=\"ltr\">P = 2</bdi>، بس الـ graph ده component واحد، فالصح:<span class=\"ltr\">10 − 8 + 2(1) = 4</span>",
     "ده جمع الـ E والـ N بدل ما نطرح."
    ],
    [
     "ده على أساس <bdi dir=\"ltr\">P = 1</bdi>، بس هنا <bdi dir=\"ltr\">P = 2</bdi>.",
     "ده نسي الـ <bdi dir=\"ltr\">2P</bdi> خالص.",
     "صح.<span class=\"ltr\">V(G) = 9 − 9 + 2(2) = 4</span>",
     "ده زوّد 2 على الـ E بس، ولازم نطرح الـ N والـ P هنا 2."
    ],
    [
     "ده طرح 1 بدل ما يزوّد.",
     "ده نسي الـ <bdi dir=\"ltr\">+ 1</bdi>.",
     "ده ضرب في 2، والقانون بيزوّد 1 بس.",
     "صح.<span class=\"ltr\">V(G) = 4 + 1 = 5</span>"
    ],
    [
     "صح. 2 regions جوه وواحدة برة، يعني 3، زي الـ <bdi dir=\"ltr\">V(G) = 3</bdi>.",
     "الـ 2 دي الـ regions اللي جوه بس، والـ region اللي برة بتتحسب كمان.",
     "الـ <code>foo()</code> ليها 2 regions جوه، مش 3.",
     "الـ 7 ده عدد الـ edges، مش الـ regions."
    ],
    [
     "صح. الشرط الأول true فـ b بقت صفر (node 2)، وبعدين <bdi dir=\"ltr\">b==0</bdi> true فبنروح لـ node 4.",
     "أول IF بيبقى true، فـ node 2 مش بتتنط.",
     "بعد node 2 الـ b بقت صفر، فـ <bdi dir=\"ltr\">b==0</bdi> true والـ path بيروح لـ node 4 مش للـ else.",
     "الـ IF-ين الاتنين true هنا، فمفيش تنطيط لـ node 2 ولا node 4."
    ],
    [
     "ده راح لـ node 4، بس <bdi dir=\"ltr\">b = 3</bdi> مش صفر و <bdi dir=\"ltr\">a = 2</bdi> مش أكبر من 5، فالـ else هو اللي بيتنفذ.",
     "صح. الشرط الأول true فـ <bdi dir=\"ltr\">b = 3</bdi>، وبعدين الشرط التاني false فـ <bdi dir=\"ltr\">a = 4</bdi>، والـ return:<span class=\"ltr\">4 + 3 = 7 (path 1,2,3,5,6)</span>",
     "ده نط node 2 (الـ b فضلت 5)، بس أول IF بيبقى true.",
     "ده رجّع الـ b بس، والـ function بترجّع <bdi dir=\"ltr\">a + b</bdi>."
    ],
    [
     "الـ node 2 محتاجة <bdi dir=\"ltr\">b==0</bdi>، وهنا <bdi dir=\"ltr\">b = 1</bdi> فبتتنط.",
     "الـ <bdi dir=\"ltr\">x = 3 &gt; 1</bdi> بيخلي تاني IF true، فبنروح لـ node 4 مش للـ else.",
     "صح. <bdi dir=\"ltr\">b==0</bdi> false فبنتنط node 2، و <bdi dir=\"ltr\">a==2</bdi> false بس <bdi dir=\"ltr\">x&gt;1</bdi> true فبنروح لـ node 4.",
     "القرارين غلط هنا، الـ node 2 بتتنط والـ node 4 هي اللي بتتنفذ."
    ],
    [
     "ده نط node 2، بس الشرط الأول true.",
     "الـ 3 دي قيمة الـ x في الآخر، مش <bdi dir=\"ltr\">a + x</bdi>.",
     "ده راح للـ else، بس <bdi dir=\"ltr\">a==2</bdi> true فـ node 4 هي اللي بتتنفذ.",
     "صح. الـ x بقت 2 في node 2، وبعدين 3 في node 4، والـ return:<span class=\"ltr\">2 + 3 = 5</span>"
    ],
    [
     "غلط، الـ <bdi dir=\"ltr\">V(G) = 3</bdi> ده عدد tests الـ basis paths، بس الـ branch coverage لـ <code>foo()</code> محتاج 2 بس.",
     "صح. <bdi dir=\"ltr\">a=2, b=0</bdi> بيخلي الـ IF-ين true، و <bdi dir=\"ltr\">a=0, b=0, x=0</bdi> بيخليهم false، فـ 2 tests يكفوا للـ branch coverage."
    ],
    [
     "صح. الـ nodes 1 و 3 هما الـ IF-ين، فـ <bdi dir=\"ltr\">V(G) = 2 + 1 = 3</bdi>.",
     "الـ nodes 2 و 4 دول assignments.",
     "الـ node 6 هي الـ return، مش decision.",
     "الـ node 5 هي الـ assignment بتاع الـ else، مش decision."
    ],
    [
     "غلط، الـ predicate nodes في القانون التاني:<span class=\"ltr\">V(G) = predicate nodes + 1</span>",
     "صح. الـ P هو عدد الـ connected components، وغالباً بيبقى 1."
    ],
    [
     "الشرط <bdi dir=\"ltr\">7 ≥ 8</bdi> false، فمش بنروح لـ not a triangle.",
     "صح. <bdi dir=\"ltr\">a==b</bdi> بيحط isosceles، ومش كلهم متساويين، ومفيش ضلع أكبر من أو يساوي مجموع التانيين <bdi dir=\"ltr\">(7 &lt; 8)</bdi>، وكلهم موجبين.",
     "الـ Equilateral محتاج الأضلاع التلاتة متساوية، والـ c هنا 7.",
     "فيه ضلعين متساويين، فالـ type بيتغير من scalene لـ isosceles."
    ],
    [
     "الـ C و E و G و I دول الـ IFs، وكل test case بتنفذهم.",
     "الـ A والـ B والـ K بيتنفذوا مع كل test case.",
     "صح. <bdi dir=\"ltr\">(3,4,5)</bdi> بتخلي كل الـ IFs false، فبتتنط الـ D والـ F والـ H والـ J.",
     "صحيح إن F مش بتتنفذ، بس <bdi dir=\"ltr\">(3,4,5)</bdi> بتتنط كمان الـ D والـ H والـ J."
    ],
    [
     "الـ 3 دي أقل عدد للـ branch coverage من tests جدول الـ slide.",
     "الـ 2 دي أقل عدد للـ statement coverage لو مقيدين بجدول الـ slide.",
     "الـ 4 دي عدد أعمدة جدول الـ slide، مش أقل عدد.",
     "صح. <bdi dir=\"ltr\">(0,0,0)</bdi> لوحدها بتعدي على isosceles و equilateral و not a triangle و bad inputs، فبتشغّل كل السطور من A لـ K."
    ],
    [
     "ده <bdi dir=\"ltr\">base × height</bdi> من غير القسمة على 2.",
     "صح. القاعدة 6 والارتفاع 4:<span class=\"ltr\">area = ½ × 6 × 4 = 12</span>",
     "ده جمع <bdi dir=\"ltr\">6 + 4</bdi> بدل ما يحسب المساحة.",
     "النقط مش على خط واحد، فبتعمل triangle."
    ],
    [
     "صح. مفيش ضلع أقل من أو يساوي صفر، و <bdi dir=\"ltr\">4 ≥ 1+2</bdi>، فالنتيجة not a triangle.",
     "غلط، مفيش ضلع أقل من أو يساوي صفر، فشرط الـ bad inputs بيبقى false، والنتيجة not a triangle."
    ],
    [
     "دول criteria conventional ومش شكلهم مناسبين لتعقيد الـ OO.",
     "دول أنواع data coverage من الـ dynamic white-box.",
     "صح. المحاضرة بتشرح الـ MM testing والـ function pair testing.",
     "دول أنواع الـ formal review (الـ static white-box)."
    ],
    [
     "صح. المحاضرة بتقول كده بالظبط.",
     "غلط، المحاضرة بتقول إن تقنيات كتير conventional لسه مناسبة."
    ],
    [
     "الـ Control flow graph بيستخدم للـ cyclomatic complexity والـ basis paths.",
     "الـ Requirements document هو أساس الـ functional testing.",
     "الـ V-model بيربط مراحل التطوير بمستويات الـ testing، مش بالـ method pairs.",
     "صح. الـ FP testing بيغطي كل تسلسلات تنفيذ اتنين methods، وغالباً معتمد على state machine diagram."
    ],
    [
     "الـ new بيدي Empty، والـ push من Empty بيودّي Normal، فمفيش error.",
     "بعد الـ push من Empty الـ stack بقى Normal، والـ pop من Normal سليم.",
     "صح. بعد الـ pop اللي ودّى Empty، أي pop تاني بيدي error (الـ pair رقم 14).",
     "بعد الـ pop الـ stack لسه Normal، والـ push من Normal سليم."
    ],
    [
     "الـ 3 دي عدد الـ states (Empty و Normal و Full)، أو طول سلسلة الـ MM.",
     "المحاضرة فيها أكتر من 8 pairs.",
     "المحاضرة فيها 14، مش 16.",
     "صح. المحاضرة فيها 14 pair، من الـ new-pop (error) لحد الـ <bdi dir=\"ltr\">pop(into empty)-pop</bdi> (error)."
    ],
    [
     "صح. الـ pop من Normal بيودّي يا Normal يا Empty.",
     "الـ pop عمره ما يودّي Full، الـ push من Normal هو اللي ممكن.",
     "الـ pop بيدي error بس من Empty.",
     "الـ Normal أو Full ده اللي الـ push من Normal بيودّيه."
    ],
    [
     "غلط، المحاضرة بتقول إنهم ينفع يتطبقوا على الـ OO.",
     "صح. ينفع يتطبقوا، بس مش شكلهم مناسبين لأن لازم نختبر الـ interactions بين الـ methods."
    ],
    [
     "ولا واحد منهم عن كل الـ statements، والـ MM أصلاً مش بيـ subsume الـ statement coverage.",
     "صح. الـ FP بيختبر pairs من تنفيذ الـ methods، فبيمسك الـ bugs اللي بتعتمد على الـ state (زي push على Full أو pop على Empty) واللي الـ MM بيفوّتها.",
     "الـ FP محتاج tests أكتر (14 pair للـ stack) من سلسلة الـ MM البسيطة.",
     "الـ FP غالباً معتمد على state machine diagram."
    ],
    [
     "اتنين كفاية للـ statement coverage من جدول السلايد.",
     "تلاتة كفاية للـ branch coverage من جدول السلايد.",
     "الـ <bdi dir=\"ltr\">2⁴ = 16</bdi> بيحسب combinations مستحيلة، زي إن كل الأضلاع متساوية ومفيش ضلعين متساويين.",
     "صح. السلايد فيها 8 paths وtest case لكل واحد."
    ]
   ]
  },
  "5": {
   "notes": [
    {
     "h": "مقدمة وليه الـ web testing مهم",
     "pts": [
      "الأهداف:<br>• أساسيات الـ testing بتاع الـ web pages<br>• الـ black-box testing للـ web pages<br>• الـ white-box والـ gray-box testing<br>• والـ configuration والـ compatibility testing.",
      "الـ <b>web site</b> هو مجموعة من web page واحدة أو أكتر (text و graphics و links وأصوات…) متجمعين تحت <b>نفس الـ domain</b>. لازم يكون ليه <b>domain name</b> و<b>web host</b>.",
      "الأهمية: site معمول لـ Internet Explorer ممكن يبوظ على Mozilla أو Chrome أو على Linux، فالـ testing بيتأكد إن الـ site شغال على <b>كل browser وكل platform</b>."
     ],
     "figH": {
      "qa-web-site": "الـ web site يعني صفحات تحت domain واحد، وليه domain name و web host",
      "qa-browsers": "معمول لـ Internet Explorer ومش متجرب على غيره، وعشان كده بنختبر على كل browser وكل platform"
     }
    },
    {
     "h": "أساسيات الـ web page",
     "pts": [
      "<b>(1) الـ Home page</b>: الصفحة الـ default. عادةً بيبقى فيها header فوق فيه <b>الـ source name</b> بتاع الـ site (text بس، أو designs بـ graphics).",
      "<b>(2) الـ Links</b> بتربط الصفحات الـ local والـ remote بالـ home page. بنستخدمها في:<br>• التنقل لصفحات تانية<br>• توجيه الـ user لمكان مختلف<br>• تنزيل files<br>• فتح Internet tools تانية زي الـ default e-mail client (مثلًا Outlook).",
      "<b>(3) الـ Content</b> هو <b>أهم</b> جزء. أشكاله:<br>• الـ text documents<br>• الـ graphics<br>• أصوات<br>• الـ movie clips اللي ممكن تتنزل<br>• الـ fields لبيانات الـ user<br>• إعلانات بتلف (rotating)<br>• و text بيتغير dynamically."
     ],
     "figH": {
      "qa-page-parts": "الـ 3 components بتوع الـ web page هما الـ home page والـ links والـ content",
      "qa-link-uses": "الـ 4 استخدامات بتوع الـ links، دوس على كل واحد",
      "qa-content-forms": "الـ 7 أشكال بتوع الـ content شغالين على صفحة واحدة"
     }
    },
    {
     "h": "الـ 13 element بتوع الـ web site testing",
     "pts": [
      "(2) الـ <b>Instructions</b>: اتأكد إن الـ web site فيه كل الـ instructions المهمة. عشان ناس كتير بتستخدم الـ web sites، فيه منهم اللي ممكن يحتاج توضيح (clarification).",
      "(3) الـ <b>Site map</b> أو الـ navigational mapping: اختبر هل الـ site عنده map، عشان الـ users اللي عندهم خبرة غالبًا عارفين بالظبط عايزين يروحوا فين وبيتجنبوا الـ instructions الطويلة. ومثال الـ site map اللي على الـ slide هو:<span class=\"ltr\">http://www.apple.com/sitemap/</span>",
      "(4) الـ <b>Content</b>: افحص الـ plagiarism وخلّي الـ bold text والـ big fonts والـ blinking texts في أقل حدود، لأنها ممكن ماتعجبش الـ customer، وبالتالي ممكن مايرجعش للـ web site تاني."
     ],
     "figH": {
      "qa-site-map": "الـ site map testing يعني الـ checks من (a) لـ (d) على site صغير",
      "qa-13-elements": "الـ 13 element، كل واحد في صفحة بتفشل وصفحة بتعدّي"
     }
    },
    {
     "h": "الـ Black-box testing للـ web page",
     "pts": [
      "شاشة كمثال: الـ web site بتاع Infosys بيوضح العناصر الأساسية: <b>text و graphics و hyperlinks</b> (وكمان forms).",
      "الشكل <bdi dir=\"ltr\">Figure 8.5</bdi> بعنوان:<span class=\"ltr\">Website with Texts, Hyperlinks, and Graphics</span>وهو صورة شاشة للـ home page بتاع Infosys.<br>• <b>فوق على الشمال</b>: الـ logo بتاع Infosys ومعاه الـ slogan <bdi dir=\"ltr\">\"Building&nbsp;Tomorrow's&nbsp;Enterprise\"</bdi>.<br>• <b>فوق على اليمين</b>: فيه links هي:<span class=\"ltr\">Global [Change] | Contact Us | Careers | Investors | Blogs | Microsites</span>وفيه كمان صندوق Search.<br>• <b>الـ navigation bar</b> فيه: Home و Building Tomorrow's Enterprise و Offerings و Global Sourcing و Infosys Labs و Sustainability و Newsroom و About Us.<br>• <b>وتحتها</b> banner فيه صورة (إيدين بيشكّلوا قُلّة من الطين) ومكتوب عليه:<span class=\"ltr\">\"TRANSFORM. Build Tomorrow's Enterprise Today\"</span>",
      "الـ <b>Text</b>: مستوى الجمهور المستهدف، الـ terminology، عمق المحتوى، الموضوع، الدقة، الـ spelling، علامات الترقيم، وبيانات التواصل الصح (تليفونات، عناوين).",
      "الـ <b>Hyperlinks</b>: كل واحد بيروح للـ destination الصح وبيفتح في نفس الـ tab أو window جديدة حسب الـ spec (لو مفيش spec، اتأكد إنه شغال). الـ links لازم تبقى <b>واضحة</b> (text عليه underline، ومؤشر الماوس بيتغير). لو e-mail link، ابعت e-mail واتأكد إنك بيجيلك رد.",
      "الـ <b>Graphics</b>: كلها بتتحمل وبتظهر صح. أي graphic ناقصة أو اسمها غلط مش هتتحمل، والصفحة هتطلّع error مكانها.",
      "الـ <b>Forms</b> هي text boxes و list boxes و fields تانية بتخلي الـ user <b>يدخّل أو يختار معلومات</b> على الـ Web page (زي الـ sign-up form بتاع Gmail من Google). نتأكد:<br>• الـ form fields متحطة في مكانها صح؟<br>• حجم الـ fields صح؟<br>• بتقبل الـ data الصح؟<br>• بترفض الـ data الغلط؟",
      "الشكل <bdi dir=\"ltr\">Figure 8.6 (Google's Form)</bdi>: الـ sign-up form بتاع <bdi dir=\"ltr\">\"Get&nbsp;started with&nbsp;Gmail\"</bdi>. الـ fields:<br>• الـ First name<br>• الـ Last name<br>• الـ Desired Login Name، وبعده <bdi dir=\"ltr\">@gmail.com</bdi>، ومعاه زرار <bdi dir=\"ltr\">\"check&nbsp;availability!\"</bdi> والمثال:<span class=\"ltr\">\"Examples: JSmith, John.Smith\"</span>• الـ Choose a password، ومعاه مؤشر <bdi dir=\"ltr\">\"Password&nbsp;strength\"</bdi> والجملة:<span class=\"ltr\">\"Minimum of 8 characters in length\"</span>• الـ Re-enter password<br>• واتنين checkboxes متعلّم عليهم، <bdi dir=\"ltr\">\"Stay&nbsp;signed&nbsp;in\"</bdi> و <bdi dir=\"ltr\">\"Enable&nbsp;Web&nbsp;History\"</bdi>، ومعاه link <bdi dir=\"ltr\">\"Learn&nbsp;More\"</bdi>."
     ],
     "figH": {
      "qa-web-parts": "الـ text والـ hyperlinks والـ graphics في web site (<bdi>Figure 8.5</bdi>) وبنختبر إيه في كل واحد",
      "qa-gmail-form": "فورم Google (<bdi>Figure 8.6</bdi>) والـ 4 checks بتوع الـ form fields"
     }
    },
    {
     "h": "الـ White-box والـ gray-box testing للـ web site",
     "pts": [
      "الـ <b>White-box</b>: الـ tester عارف الـ internal design. العناصر اللي بنختبرها:",
      "(1) الـ <b>Dynamic content</b> يعني graphics و text بيتغيروا حسب الظروف (وقت اليوم، الطقس، الـ stock tickers).",
      "(2) الـ <b>Database-driven pages</b> زي الـ catalogs والـ inventories (في الـ e-commerce).",
      "(3) الـ <b>Programmatically created pages</b>: الـ designer بيكتب entries في database، ويعمل drag and drop للعناصر في layout program ويدوس زرار عشان يطلّع الـ HTML.",
      "(4) الـ <b>Server performance and loading</b>: المواقع المشهورة بيجيلها ملايين hits في اليوم، فلازم نعمل simulation لملايين connections و downloads.",
      "(5) الـ <b>Security</b>: هجمات الـ denial of service والـ buffer overflow.",
      "الـ <b>Gray-box testing</b>: خليط من الـ black-box والـ white-box. الهدف منه إنه <b>يعزل الـ defects اللي ليها علاقة بـ design وحش أو implementation وحش</b> للـ web. ‡ (مش في الـ slides) ممكن نعمله مع الـ web sites عشان الـ tester بيشتغل من وجهة نظر الـ user بس كمان يقدر يشوف الـ HTML والـ scripts بتوع الصفحة."
     ],
     "figH": {
      "qa-dynamic": "الـ Dynamic content: غيّر وقت اليوم والطقس وغطّي كل branch",
      "qa-db-pages": "من الـ rows في الـ database لحد صفحة الـ catalog في الـ database-driven والـ programmatically created pages",
      "qa-load": "الـ Load testing يعني simulation من connection واحد لحد ملايين",
      "qa-security": "الـ 2 security tests هما الـ denial of service والـ buffer overflow",
      "qa-box-views": "الـ black والـ white والـ gray box على نفس الصفحة، والـ gray box بيعزل الـ defect"
     }
    },
    {
     "h": "الـ Configuration والـ compatibility testing",
     "pts": [
      "الـ <b>Hardware configurations</b>:<br>(1) أنواع الـ CPU<br>(2) الـ RAM<br>(3) الـ graphics cards<br>(4) الـ video capture cards<br>(5) الـ audio cards<br>(6) الـ <bdi dir=\"ltr\">monitors/display devices</bdi><br>(7) الـ network cards.",
      "الـ <b>Compatibility</b>:<br>(1) الـ font sizes المختلفة<br>(2) الـ browsers مع الـ CSS<br>(3) الـ screen resolutions المختلفة<br>(4) الـ memory sizes المختلفة<br>(5) الـ network environments المختلفة."
     ],
     "figH": {
      "qa-config-count": "إزاي الـ configurations بتتضرب في بعض، حدد عدد الـ variants لكل factor",
      "qa-compat-view": "صفحة واحدة مع font sizes و CSS و resolutions و memory و networks مختلفة"
     }
    },
    {
     "h": "الـ Automatic web testing tools",
     "pts": [
      "الـ <b>Automatic web testing tools</b> بتختبر:<br>• الـ browser compatibility<br>• الـ load والـ stress والـ performance<br>• الـ hyperlinks المكسورة<br>• الـ web <bdi dir=\"ltr\">functional/GUI</bdi> testing<br>• الـ spelling<br>• الـ security<br>• الـ database<br>• الـ OOP<br>• الـ network<br>• والـ web applications (<b>Selenium</b> و<b>Cypress</b>).",
      "نفس السلايد بتفرّق بين النوعين: الـ <b>Jest</b> أو الـ <b>JUnit</b> للـ <b>unit testing</b>، والـ <b>Selenium</b> والـ <b>Cypress</b> للـ <b>web site testing</b>."
     ],
     "figH": {
      "qa-web-tools": "الـ 10 checks بتوع الـ automatic tools، وفي الآخر Cypress test"
     }
    }
   ],
   "cards": [
    "مجموعة من web page واحدة أو أكتر تحت نفس الـ domain؛ ومحتاج domain name و web host.",
    "الـ Home page، الـ links، الـ content.",
    "الـ Content.",
    "الـ map مناسبة، كل link موجود، الـ navigation bar موجود في كل صفحة، وكل link شغال في كل صفحة.",
    "الـ Cookies شغالة وبيانات الـ login المتخزنة encrypted.",
    "الـ input بتاع الـ user لازم يطابق الـ business rules المتحددة للـ system.",
    "الـ Text، الـ hyperlinks، الـ graphics، الـ forms.",
    "فيه text عليه underline ومؤشر الماوس بيتغير.",
    "الـ <bdi dir=\"ltr\">Graphics/text</bdi> بيتغيروا حسب الظروف: وقت اليوم، الطقس، الـ stock tickers.",
    "الـ Dynamic content، الـ database-driven pages، الـ programmatically created pages، الـ server performance and loading، الـ security.",
    "هجمات الـ Denial of service والـ buffer overflow.",
    "يعزل الـ defects اللي ليها علاقة بـ design وحش أو implementation وحش للـ web.",
    "الـ Selenium والـ Cypress.",
    "الـ unit testing: <b>Jest وJUnit</b>. والـ web testing: <b>Selenium وCypress</b>."
   ],
   "qa": [
    "الـ Text (الجمهور، الـ terminology، الدقة، الـ spelling، بيانات التواصل)، الـ hyperlinks (الـ destination الصح، نفس الـ tab أو window جديدة، واضحة، e-mail links)، الـ graphics (بتتحمل وبتظهر، مفيش صور ناقصة أو اسمها غلط) والـ forms (متحطة صح، الحجم صح، بتقبل الـ data الصح، بترفض الـ data الغلط).",
    "الـ Dynamic content، الـ database-driven pages، الـ programmatically created pages، الـ server performance and loading، والـ security (زي الـ denial of service والـ buffer overflow).",
    "‡ (مش في الـ slides) الـ web pages متبنية من HTML و scripts الـ tester يقدر يشوفها (view source) وهو لسه بيختبر من وجهة نظر الـ user، فينفع نخلط الـ black-box بالـ white-box. الهدف (اللي في الـ slide) إننا نعزل الـ defects اللي سببها design وحش أو implementation وحش.",
    "الـ Hardware: أنواع الـ CPU، الـ RAM، الـ graphics cards، الـ video capture cards، الـ audio cards، الـ monitors، الـ network cards. الـ Compatibility: الـ font sizes، الـ browsers مع الـ CSS، الـ screen resolutions، الـ memory sizes، الـ network environments."
   ],
   "quiz": [
    [
     "الـ White-box web testing بيستخدم معرفتك بالـ design الداخلي (الـ dynamic content، الـ server load، الـ security)؛ مش هدفه إنه يجرب الـ site على hardware و browsers مختلفة.",
     "الـ Black-box web testing بيفحص الـ text والـ hyperlinks والـ graphics والـ forms من وجهة نظر الـ user على setup واحد؛ إنك تشغّله على environments مختلفة ده اسمه compatibility testing.",
     "ده بيعزل الـ defects بتاعة الـ design أو الـ implementation.",
     "صح. الـ Configuration والـ compatibility testing بيغطي الـ hardware والـ browsers والـ resolutions والـ networks."
    ],
    [
     "الـ home page هي الصفحة الـ default بتاعة الـ site وفيها الـ header واسم المصدر، وهي واحدة من الـ 3 fundamentals، بس المحاضرة بتقول إن الـ content هو أهم جزء.",
     "الـ Links بتربط الصفحات ببعض وبتفتح downloads أو e-mail، وهي واحدة من الـ 3 fundamentals، بس المحاضرة بتسمي الـ content هو أهم جزء.",
     "صح. المحاضرة بتقول إن الـ content هو أهم جزء.",
     "الـ Cookies مجرد element رقم 13 في لستة الـ web testing (نتأكد إنها شغالة وإن الـ login info متشفرة)؛ أهم جزء هو الـ content."
    ],
    [
     "الـ Database-driven pages بتعرض catalogs و inventories جاية من database (زي الـ e-commerce)؛ تعريفها مش إنها بتتغير مع الوقت أو الجو.",
     "صح. أول white-box element في المحاضرة هو الـ dynamic content، وهو graphics و text بيتغيروا حسب الظروف زي وقت اليوم أو الجو أو الـ stock tickers (L5, White-box testing).",
     "دي صفحات بتتعمل من layout program.",
     "الـ Wrap-around هو web testing element رقم 8: إنك تتأكد إن الـ text بيلف صح حوالين الصور، مش content بيتغير حسب الظروف."
    ],
    [
     "الـ Spelling والـ punctuation بيتفحصوا في الـ black-box TEXT testing بتاع الصفحة، مش في الـ white-box security testing.",
     "صح. الـ Security هو خامس white-box web element، والمحاضرة بتقول إننا نختبر الـ denial of service والـ buffer overflow attacks (L5, White-box testing).",
     "الـ Font sizes هي item 1 في لستة الـ compatibility testing، مالهاش علاقة بالـ security.",
     "الـ site map هو element 3 في الـ web testing (navigation: الـ links اللي على الـ map موجودة وشغالة)؛ مالوش أي علاقة بالـ attacks."
    ],
    [
     "صح. المحاضرة بتعرّف الـ dynamic content، أول white-box web element، إنه graphics و text بيتغيروا حسب ظروف زي وقت اليوم أو الجو أو الـ stock tickers (L5).",
     "الجملة دي مطابقة لتعريف المحاضرة للـ dynamic content حرف بحرف (وقت اليوم، الجو، الـ stock tickers)، يبقى هي True."
    ],
    [
     "صح. الـ users اللي عندهم خبرة عارفين عايزين يروحوا فين وبيتجنبوا التعليمات الطويلة.",
     "المحاضرة بتأيدها: الـ user الخبير عارف هو رايح فين، والـ site map بيوصّله على طول بدل ما يقرا instructions طويلة."
    ],
    [
     "الـ Gray-box testing بيخلط طرق الـ black-box والـ white-box مع بعض؛ مش بيستبدل الـ black-box tests.",
     "صح. الـ Gray-box testing بيخلط الـ black والـ white-box، والهدف المذكور بتاعه إنه يعزل الـ defects اللي جاية من design وحش أو implementation وحش للـ web (L5, Gray-box testing).",
     "الـ Server performance and loading ده white-box element (بنعمل simulation لملايين الـ connections)؛ الـ gray-box هدفه يعزل defects الـ design والـ implementation.",
     "الـ Spelling بيتفحص في الـ black-box text testing؛ الـ gray-box testing هدفه يعزل الـ defects اللي جاية من design أو implementation وحش."
    ],
    [
     "الـ CPU types هي item 1 من الـ 7 hardware configuration checks، يعني موجودة في اللستة (L5, Configuration testing).",
     "الـ Audio cards هي item 5 من الـ 7 hardware configuration checks، يعني موجودة في اللستة.",
     "صح. الليستة هي:<span class=\"ltr\">CPU, RAM, graphics, video capture, audio, monitors, network cards</span>",
     "الـ Network cards هي item 7، آخر واحدة في الـ hardware configuration checks، يعني موجودة في اللستة."
    ],
    [
     "المحاضرة بتسمح بالـ cookies؛ والـ element 13 بيقول نختبر إنها شغالة، مش إننا نمنعها.",
     "صح. الـ element رقم 13 في الـ web testing بيقول نتأكد إن الـ cookies شغالة وإن الـ login information اللي متخزنة فيها encrypted (L5, Web site testing elements).",
     "إن الـ login data تتخزن plain text ده عكس المطلوب بالظبط؛ المحاضرة بتقول إن الـ login information في الـ cookies لازم تبقى encrypted.",
     "الـ Blinking ليه علاقة بالـ text content (قلل الـ blinking text)، مش بالـ cookies؛ الـ check بتاع الـ cookies إنها شغالة و encrypted."
    ],
    [
     "صح. لستة الـ automatic web testing tools في المحاضرة بتخلص بالـ web applications، وبتسمي Selenium و Cypress (L5, Tools).",
     "الـ Excel والـ Word برامج office للـ spreadsheets والـ documents، مش web testing tools؛ المحاضرة بتسمي Selenium و Cypress.",
     "الـ Git (version control) والـ Docker (containers) مش testing tools ومش في المحاضرة أصلًا؛ هي بتسمي Selenium و Cypress.",
     "الـ Figma والـ Balsamiq دول design و wireframing tools؛ الـ web application testing tools في المحاضرة هي Selenium و Cypress."
    ],
    [
     "الـ intranet شبكة خاصة بمؤسسة واحدة، فمش هتدي بحث على مستوى العالم.",
     "صح. الجملة غلط: الـ <b>Internet</b> هو اللي بيخلي المستخدمين في العالم كله يدوروا في أي Web site من أي كمبيوتر <bdi dir=\"ltr\">(Book 8.1)</bdi>."
    ],
    [
     "كلمة type هي اللي بتوقع الجملة: الـ header بيقول الموقع ده بتاع مين، بنص بس أو بتصميم وصور.",
     "صح. الجملة غلط: الـ header اللي فوق في الـ home page بيمثل <b>الـ source name</b> بتاع الموقع، مش نوعه <bdi dir=\"ltr\">(Book 8.1, Home Page)</bdi>."
    ],
    [
     "صح. الـ white box testing محتاج الـ tester يعرف الشغل الداخلي والكود بتاع الـ system <bdi dir=\"ltr\">(Book 8.3)</bdi>.",
     "لو غلط يبقى بنوصف الـ black box testing، اللي مش محتاج معرفة بالـ logic أو الـ design أو الكود."
    ],
    [
     "صح. الـ dynamic content هو graphics و text بيتغيروا حسب شروط زي وقت اليوم أو تفضيلات المستخدم <bdi dir=\"ltr\">(Book 8.3)</bdi>.",
     "لو غلط يبقى المحتوى ثابت لكل الناس، وده اسمه static content."
    ],
    [
     "الـ tools مش هي اللي بتحدد: الأول نعرف مجموعة العملاء الأساسية، وبعدها نختار اللي هما بيستخدموه.",
     "صح. الجملة غلط: الـ browsers والـ operating systems الأساسية بتتحدد حسب <b>الـ user group</b> بتاع الموقع <bdi dir=\"ltr\">(Book 8.4)</bdi>."
    ],
    [
     "الكود اللي في الـ browser اسمه client-side programming، زي JavaScript جوه الـ HTML.",
     "الـ site map بيعرض صفحات ولينكات الموقع بس.",
     "صح. ده اسمه server side programming، والـ tester محتاج access على الـ Web server عشان يشوف الكود <bdi dir=\"ltr\">(Book 8.3, Dynamic Content)</bdi>.",
     "الـ cookie file بيشيل نص صغير زي بيانات الـ login، مش بيشيل برامج."
    ],
    [
     "صح. تغيير حجم شباك الـ browser بيوري إذا كان الـ text لسه بيلف صح حوالين الـ graphics <bdi dir=\"ltr\">(Book 8.2.3)</bdi>.",
     "الـ wrapping بيحصل في المكان اللي الصفحة بتتعرض فيه، مش على الـ server.",
     "الـ database بتدي المحتوى بس، ومش بتعرض شكل الصفحة.",
     "الـ firewall بيحمي الشبكة من المتسللين ومش بيعرض صفحات."
    ],
    [
     "الـ graphics الكتير بتزود وقت تحميل الصفحة، لكنها مش مقياس الـ load على الـ server.",
     "اللينكات اللي في الـ site map بنراجع وجودها وصحتها، مش الـ load.",
     "الـ browser versions بتهمنا في الـ compatibility testing.",
     "صح. الـ load على الـ server بيتحدد بعدد الـ hits في وحدة الزمن <bdi dir=\"ltr\">(Book 8.1, Concurrent Users)</bdi>."
    ],
    [
     "الـ black box testing بيختبر الموقع من بره من غير معرفة بالـ design.",
     "صح. الـ gray box testing ينفع في الـ design المعقد وتحت ظروف الـ inter-operability <bdi dir=\"ltr\">(Book 8.3)</bdi>.",
     "الـ white box testing بيشتغل على الكود الداخلي، والكتاب ادى حالة الـ inter-operability للـ gray box.",
     "الـ text testing بيراجع مستوى الجمهور والمصطلحات والدقة والـ spelling."
    ],
    [
     "الـ applet برنامج صغير بيتحط جوه application تاني.",
     "الـ hyperlinks بتودي المستخدم لصفحة تانية ومش بتخزن حاجة.",
     "الـ firewall بيتحكم في الدخول للشبكة ومش بيخزن إحصائيات الموقع.",
     "صح. لما الـ cookies تخزن statistical data، لازم نتأكد إن الـ totals بتتعد صح وإن الـ cookies معمول لها encryption <bdi dir=\"ltr\">(Book 8.1, Cookies)</bdi>."
    ],
    [
     "الـ applets بتشتغل جوه الـ Web pages فعلًا: برنامج صغير بيتحط جوه application تاني.",
     "الـ Java scripts بتشتغل جوه الـ Web pages وبتخليها interactive.",
     "الـ plug-ins بتشتغل جوه الـ Web pages كـ helper applications.",
     "صح. الـ CGI scripts مش في قايمة الكتاب للي بيشتغل جوه الـ Web pages <bdi dir=\"ltr\">(Book 8.1)</bdi>، وهي بتشتغل على الـ Web server (دي معلومة عامة مش من الوحدة)."
    ],
    [
     "الـ database interfaces بتشتغل على الـ server side فعلًا، بس مش لوحدها.",
     "الـ JavaScript الكتاب حاطه في الـ server side كمان، بس مش لوحده.",
     "الـ dynamic page generators في قايمة الـ server side برضه، جنب التلاتة التانيين.",
     "الـ logging applications بتشتغل على الـ server side، بس التلاتة التانيين كمان.",
     "صح. الكتاب كاتب إن JavaScript والـ database interfaces والـ logging applications والـ dynamic page generators كلهم بيشتغلوا على الـ server side <bdi dir=\"ltr\">(Book 8.1)</bdi>."
    ],
    [
     "صح. موجودة في قايمة الـ software compatibility، مع الـ operating system versions والـ network software والـ concurrent applications والـ online services والـ firewalls <bdi dir=\"ltr\">(Book 8.4)</bdi>.",
     "الـ connection types تبع قايمة الـ hardware، باسم <bdi dir=\"ltr\">Methodology in Connection</bdi>.",
     "الـ RAM في قايمة الـ hardware configurations، مع الـ CPU types والـ graphics cards."
    ],
    [
     "صح. الـ Internet resources مش في قايمة أشكال الـ content في الكتاب، اللي هي text و graphics و sounds و movie clips و fields و advertisements <bdi dir=\"ltr\">(Book 8.1, Content)</bdi>.",
     "الـ graphics هي البند التاني في قايمة أشكال الـ content.",
     "الـ sounds هي البند التالت في قايمة أشكال الـ content.",
     "الـ movie clips اللي ينفع تتحمل هي البند الرابع في القايمة."
    ],
    [
     "الـ white box testing بيختبر الكود الداخلي زي الـ dynamic content والـ database-driven pages.",
     "الـ black box testing بيختبر الـ text والـ hyperlinks والـ graphics والـ forms من غير معرفة بالـ design.",
     "الـ gray box testing بيعزل الـ defects اللي سببها design أو implementation وحش.",
     "صح. الـ configuration and compatibility testing بيختبر الموقع على تركيبات مختلفة من الـ software والـ hardware <bdi dir=\"ltr\">(Book 8.4)</bdi>."
    ]
   ],
   "extra": [
    [
     "مواقع كتير بيبقى فيها الحاجات دي، بس شرط المحاضرة هو domain name و web host.",
     "صح. الـ web site هو صفحات متجمعة تحت نفس الـ domain، ولازم يكون ليه domain name و web host.",
     "دي عناصر اختيارية، مش شروط.",
     "الـ 13 ده عدد عناصر الـ testing، مش عدد صفحات."
    ],
    [
     "الـ Downloading files ده فعلًا استخدام من استخدامات الـ links في المحاضرة، جنب الـ navigating والـ redirecting وفتح الـ Internet tools.",
     "صح. تشفير بيانات الـ login بيتختبر تحت الـ cookies، مش استخدام من استخدامات الـ links.",
     "مذكور: الـ links ممكن تفتح Internet tools تانية زي Outlook.",
     "إنك توجّه الـ user لمكان تاني ده فعلًا من استخدامات الـ links المذكورة في المحاضرة."
    ],
    [
     "الـ images element موضوعه استخدام الصور عشان توصل رسالة، مش الـ text اللي حواليها.",
     "الـ Tables موضوعها مكانها عشان الـ users مايفضلوش يعملوا scroll.",
     "ده بيتأكد إن الـ content لسه سهل يتقري على الألوان المختارة.",
     "صح. الـ Wrap-around بيتأكد إن الـ text بيلف صح حوالين الصور."
    ],
    [
     "صح. الـ Data verification بيتأكد إن الـ input مطابق للـ business rules المتحددة.",
     "الـ Cookies موضوعها إن الـ data المتخزنة شغالة وبيانات الـ login encrypted.",
     "ده بيتأكد إن كل التعليمات المهمة موجودة.",
     "ده بيختبر الـ navigational map والـ links اللي فيها."
    ],
    [
     "الوضوح مطلوب في كل الـ links، بس الـ e-mail link لازم كمان يكون شغال فعلًا.",
     "ده شغل white-box أو gray-box، مش الـ black-box check.",
     "صح. ده الـ check المخصوص للـ e-mail links في المحاضرة.",
     "ده server performance and loading testing."
    ],
    [
     "صح. وعشان كده الـ black-box testing بيتأكد إن كل الـ graphics بتتحمل وبتظهر صح.",
     "المحاضرة بتقول ده في جزء الـ graphics في الـ black-box web testing."
    ],
    [
     "الـ Dynamic content بيتغير حسب ظروف زي وقت اليوم أو الطقس أو الـ stock tickers.",
     "دي بتتعمل بإنك تدوس زرار في layout program بعد ما تدخل الـ data وتسحب العناصر.",
     "الـ Security موضوعها الهجمات زي الـ denial of service والـ buffer overflow.",
     "صح. أمثلة المحاضرة هي الـ catalogs والـ inventories (e-commerce)."
    ],
    [
     "الـ Dynamic content هو graphics و text بيتغيروا حسب الظروف (الوقت، الجو، الـ stock tickers)؛ مش محتاج simulation لملايين الـ connections.",
     "صح. المواقع المشهورة بيجيلها ملايين hits في اليوم، فلازم نعمل simulation للـ load.",
     "ده موضوعه إزاي الصفحات بتتعمل، مش الـ load.",
     "الـ Gray-box خليط من الـ black والـ white-box وهدفه defects الـ design والـ implementation."
    ],
    [
     "الـ Various screen resolutions هي item 3 في لستة الـ compatibility، يعني مذكورة.",
     "الـ Various font sizes هي item 1 في لستة الـ compatibility، يعني مذكورة.",
     "صح. الليستة هي الـ font sizes، والـ browsers مع الـ CSS، والـ screen resolutions، والـ memory sizes، والـ network environments.",
     "الـ Different network environments هي item 5 في لستة الـ compatibility، يعني مذكورة."
    ],
    [
     "صح. ده وصف المحاضرة للـ programmatically created pages.",
     "دول بيعرضوا catalogs و inventories من database.",
     "الـ Dynamic content بيتغير حسب ظروف زي الطقس أو الوقت.",
     "الـ home page هي الصفحة الـ default بتاعة الـ site وفيها header واسم المصدر؛ إنك تعمل generate للـ HTML من layout program ده بيوصف الـ programmatically created pages."
    ],
    [
     "صح. الـ web site هو صفحات متجمعة تحت نفس الـ domain.",
     "غلط. الـ site لازم يشتغل على كل browser، والـ browser مش هو اللي بيجمع الصفحات.",
     "غلط. الـ site map ده element من الـ 13 بيساعد في التنقل، مش هو اللي بيجمع الصفحات.",
     "غلط. الـ cookies بتخزن معلومات زي بيانات الـ login، ومالهاش دعوة بتعريف الـ web site."
    ],
    [
     "غلط. المحاضرة بتقول إن site معمول لـ Internet Explorer ممكن يبوظ على Mozilla أو Chrome أو Linux.",
     "صح. وده بالظبط سبب إن الـ testing لازم يتأكد إن الـ site شغال على كل browser وكل platform."
    ],
    [
     "غلط. الـ site map هو map لصفحات الـ site والـ links، مش الصفحة الـ default.",
     "صح. الـ home page هي الصفحة الـ default وغالبًا فيها header بالـ source name.",
     "غلط. الـ content هو أهم جزء (text و graphics وأصوات…)، مش الصفحة الـ default.",
     "غلط. الـ navigation bar المفروض يبقى في كل صفحة، وهو نفسه مش الصفحة الـ default."
    ],
    [
     "غلط. الإعلانات اللي بتلف موجودة في أشكال الـ content.",
     "غلط. الـ movie clips اللي بتتنزل موجودة في أشكال الـ content.",
     "غلط. الـ text اللي بيتغير dynamically موجود في أشكال الـ content.",
     "صح. الـ buffer overflow attacks تبع الـ security في الـ white-box، مش من أشكال الـ content."
    ],
    [
     "صح. المحاضرة بتعد تنزيل الـ files وفتح الـ default e-mail client (زي Outlook) من استخدامات الـ links.",
     "غلط. الاستخدامين الاتنين موجودين في قايمة الـ links."
    ],
    [
     "غلط. المحاضرة ماجابتش سيرة الـ search engines، والسبب عندها خاص بالـ users اللي عندهم خبرة.",
     "غلط. تشفير بيانات الـ login بيتختبر تحت الـ cookies.",
     "صح. ده السبب اللي المحاضرة قالته، الـ users اللي عندهم خبرة عارفين رايحين فين وبيتجنبوا الـ instructions الطويلة.",
     "غلط. تحميل الـ graphics ده check في الـ black-box، مش هدف الـ site map."
    ],
    [
     "صح. المحاضرة بتقول إنها ممكن ماتعجبش الـ customer وبالتالي مايرجعش للـ site.",
     "غلط. الـ database connection تبع الـ Functionality ومالهاش علاقة بالـ fonts.",
     "غلط. زرار الـ submit بيتختبر تحت الـ Forms.",
     "غلط. الـ plagiarism check منفصل عن النقل، مش عن شكل الـ text."
    ],
    [
     "غلط. الـ wrap-around بيتأكد إن الـ text بيلف صح حوالين الصور.",
     "صح. الـ colors والـ backgrounds بنختبرها عشان الـ content يفضل سهل في القراءة.",
     "غلط. الـ tables بنختبرها عشان الـ users مايفضلوش يعملوا scrolling.",
     "غلط. الـ instructions بيتأكد إن كل التعليمات المهمة موجودة."
    ],
    [
     "غلط. الـ images عشان توصل رسايل (الصورة بألف كلمة).",
     "غلط. الـ user interface بيتأكد إن الـ site سهل في الاستخدام عمومًا.",
     "صح. الـ tables لازم تتحط بحيث الـ users مايفضلوش يعملوا scrolling.",
     "غلط. الـ data verification بيقارن الـ input بالـ business rules."
    ],
    [
     "غلط. الـ content عن الـ plagiarism وتقليل الـ bold والـ blinking والـ references اللي عليها links.",
     "غلط. تحميل الـ graphics ده check في الـ black-box إن الصور بتتحمل وبتظهر صح.",
     "غلط. الـ wrap-around عن لف الـ text حوالين الصور، مش استخدامها لتوصيل رسالة.",
     "صح. الـ Images element بيقول استخدم الصور عشان توصل الرسايل."
    ],
    [
     "صح. الـ Functionality في المحاضرة فيه كل الـ links والـ database connection والـ forms.",
     "غلط. التلاتة دول بالظبط هما اللي في الـ Functionality."
    ],
    [
     "صح. أول element وهو الـ User interface بيتأكد إن الـ site سهل في الاستخدام.",
     "غلط. الـ site map بيتأكد إن فيه map والـ links بتاعته شغالة وفيه navigation bar في كل صفحة.",
     "غلط. الـ cookies بيتأكد إنها شغالة وإن بيانات الـ login متشفرة.",
     "غلط. الـ links هي الوسيلة اللي بتنقلك من صفحة لصفحة."
    ],
    [
     "غلط. الـ spelling وعلامات الترقيم من checks الـ text.",
     "صح. ده تبع الـ server performance and loading في الـ white-box، مش check للـ text.",
     "غلط. التليفونات والعناوين الصح من checks الـ text.",
     "غلط. مستوى الجمهور المستهدف أول check في الـ text."
    ],
    [
     "غلط. نفس الـ tab أو window جديدة بيتحدد من الـ spec، ومش ده اللي بيخلي الـ link واضح.",
     "غلط. الـ links اللي على الـ site map بنتأكد إنها موجودة وشغالة، وده check تاني.",
     "صح. دي العلامات اللي المحاضرة قالتها للـ link الواضح.",
     "غلط. المحاضرة بتقول الـ bold والـ big fonts يبقوا في أقل حدود."
    ],
    [
     "صح. لو مفيش spec، المحاضرة بتقول نتأكد إن الـ link شغال.",
     "غلط. المحاضرة قالت صراحةً لو مفيش spec نتأكد إنه شغال."
    ],
    [
     "غلط. الـ hyperlinks بتودّي الـ user لـ destination، ومش fields لإدخال data.",
     "غلط. الـ graphics صور لازم تتحمل وتظهر صح.",
     "غلط. الـ cookies بتخزن معلومات زي الـ login، والـ user مش بيكتب فيها.",
     "صح. ده تعريف الـ forms في المحاضرة."
    ],
    [
     "صح. باسورد من 5 حروف أقل من الـ 8 المطلوبين، فالـ tester بيتأكد إن الـ form بترفض الـ data الغلط.",
     "غلط. حجم الـ field عن حجم الـ box على الصفحة، مش شرط الطول.",
     "غلط. الـ positioning عن مكان الـ fields على الصفحة.",
     "غلط. الـ check ده بيستخدم باسورد صح من 8 حروف أو أكتر."
    ],
    [
     "غلط. دول عناصر الـ white-box، مش اللي صورة Infosys بتوضحه.",
     "صح. عنوان الشكل <bdi dir=\"ltr\">Figure 8.5</bdi> هو الـ texts والـ hyperlinks والـ graphics.",
     "غلط. دول من الـ hardware configurations.",
     "غلط. دول اتنين من الـ 13 element، مش اللي الشكل بيوضحه."
    ],
    [
     "صح. المحاضرة بتعرّف الـ white-box إن الـ tester عارف الـ internal design.",
     "غلط. معرفة الـ internal design هي بالظبط اللي بتخليه white-box."
    ],
    [
     "غلط. الـ security (الـ denial of service والـ buffer overflow) هو element رقم 5 في الـ white-box.",
     "غلط. الـ dynamic content هو element رقم 1 في الـ white-box.",
     "صح. الـ wrap-around من الـ 13 element العامة، مش من عناصر الـ white-box.",
     "غلط. الـ server performance and loading هو element رقم 4 في الـ white-box."
    ],
    [
     "صح. المحاضرة بتعرّف الـ gray-box إنه خليط من الاتنين.",
     "غلط. المحاضرة قالت إن الـ gray-box هو الخليط ده بالظبط."
    ],
    [
     "غلط. الـ hardware فيه أنواع الـ CPU والـ RAM والـ cards والـ monitors، مش الـ screen resolutions.",
     "غلط. عناصر الـ white-box هي الـ dynamic content والـ database-driven والـ programmatic pages والـ server load والـ security.",
     "غلط. عناصر الـ black-box هي الـ text والـ hyperlinks والـ graphics والـ forms.",
     "صح. الـ screen resolutions هي البند رقم 3 في الـ compatibility."
    ],
    [
     "غلط. الـ RAM والـ video capture cards في قايمة الـ hardware configurations.",
     "صح. الاتنين hardware configurations، وقايمة الـ compatibility فيها الـ memory sizes مش الـ RAM."
    ],
    [
     "صح. تسجيل الـ domain name مش في قايمة الـ tools.",
     "غلط. الـ hyperlinks المكسورة موجودة في القايمة.",
     "غلط. الـ load والـ stress والـ performance موجودين في القايمة.",
     "غلط. الـ browser compatibility أول بند في القايمة."
    ],
    [
     "صح. الـ browsers مع الـ CSS هو البند رقم 2 في الـ compatibility.",
     "غلط. قايمة الـ compatibility فيها الـ browsers مع الـ CSS."
    ],
    [
     "دول أدوات الـ web testing في المحاضرة؛ بيشغّلوا الصفحات في browser.",
     "صح. السلايد: <span class=\"ltr\">\"Jest or Junit for unit testing and Selenium and cypress\"</span>",
     "دي تقنيات Six Sigma وLean <bdi dir=\"ltr\">(L8)</bdi>.",
     "دي أدوات الـ DMAIC <bdi dir=\"ltr\">(L10)</bdi>."
    ]
   ]
  },
  "6": {
   "notes": [
    {
     "h": "يعني إيه quality؟",
     "pts": [
      "التعريف: الـ quality معناها <b>conformance to requirements</b> (المطابقة للـ requirements). هي مجموعة الـ attributes <b>اللي الـ end-users بيقدّروها</b>.",
      "بتتأثر بـ <b>directly measurable factors</b> (زي الـ defects) و<b>indirectly measurable factors</b> (زي الـ maintainability والـ usability)."
     ],
     "figH": {
      "qa-measurable": "الـ quality بتتأثر بـ factors بتتقاس مباشرة وغير مباشرة: رتّب أمثلة الـ slide"
     }
    },
    {
     "h": "الـ 8 software quality factors",
     "figH": {
      "qa-eight-factors": "الـ 8 quality factors: شوف معنى كل واحد، وبعدين طابق المعنى بالـ factor"
     }
    },
    {
     "h": "الـ SQA vs الـ SQC؛ والـ testing vs الـ QA",
     "figH": {
      "qa-sqa-sqc": "الـ SQA بتمنع على مستوى الـ process، والـ SQC بتكتشف على مستوى الـ product وبتشيل الـ items اللي مش مطابقة"
     }
    },
    {
     "h": "الـ Testing vs الـ QA؛ الأدوار والمهام",
     "pts": [
      "الـ <b>Software testing</b>:<br>• جزء من الـ SQA<br>• هدفه الاكتشاف (detection-oriented)<br>• بيقيّم الـ spec والـ design والـ coding<br>• بيتعمل تحت conditions متحددة (normal و abnormal)<br>• هدفه الأساسي: يلاقي الـ bugs ويبلّغ عنها<br>• والـ testers هما اللي بيعملوه.",
      "الـ <b>QA</b>:<br>• أوسع من الـ testing<br>• بيمنع الـ defects<br>• بيضمن إن الـ processes والـ standards والـ methodologies صح<br>• وبيستخدم موديلات <b><bdi dir=\"ltr\">ISO / CMM</bdi></b>.",
      "<b>مهام الـ testing</b>:<br>(1) نختار الـ test implementation approach<br>(2) ننفذ الـ tests عشان نلاقي bugs<br>(3) نجهز الـ verification والـ validation reports<br>(4) نحضر اجتماعات الـ project والـ design review.",
      "<b>دور الـ tester</b>:<br>• يشيل مسؤولية الـ bugs اللي لقاها<br>• يتابع الـ bugs طول الـ life cycle بتاعتها<br>• ويقنع الـ development team إنهم يصلحوها.",
      "<b>مسؤوليات الـ QA</b>:<br>• يفحص الـ development process<br>• يلاقي تحسينات بتمنع الـ bugs<br>• الـ scope بتاعه أكبر من الـ testing team<br>• ويراقب ويقيّم الـ processes وأنشطة الـ testing.",
      "<b>أمثلة لمهام الـ QA</b>:<br>• يعمل standard processes<br>• يعمل guidelines (للـ requirements والـ design والـ coding)<br>• يستخدم checklists لكل stage<br>• ويحدد الـ quality metrics والـ criteria."
     ],
     "figH": {
      "qa-test-in-qa": "الـ Software testing جزء من الـ QA: الاكتشاف جوّه والمنع حواليه",
      "qa-who-does-it": "تبع الـ testing ولا الـ QA؟ رتّب الـ 14 مهمة ودور ومسؤولية"
     }
    },
    {
     "h": "الـ Quality management في الـ IT وفي الـ organizations",
     "pts": [
      "الـ Quality management في الـ IT غالبًا اسمه <b>ITSM (IT Service Management)</b>. الهدف: نقدم IT services بـ <b>مستوى quality متفق عليه (agreed-upon)</b>.",
      "الـ Categories:<br>• الـ <b>IT Service Support</b>: هي الـ processes الخاصة بـ <b>التقديم الكفء للـ IT operational services</b>.<br>• الـ <b>IT Service Delivery</b>: هي الـ processes الخاصة بـ <b>الـ planning والـ control والـ management على المدى الطويل</b> للـ IT services.",
      "الـ SQA مش testing وبس. بيشمل إننا نحط standards و methodologies، ونراقب ونقيّم الـ development process، ونصلّح الـ errors أثناء الـ development ونمنع إنها تتكرر. والـ quality metrics بتقيس إحنا حققنا الـ quality requirements لحد فين."
     ],
     "figH": {
      "qa-itsm": "الـ ITSM والـ 2 categories بتوعه: الـ Service Support والـ Service Delivery",
      "qa-not-just-testing": "الـ SQA مش testing وبس: بيشمل إيه كمان، والـ metrics بتقيس إيه"
     }
    },
    {
     "h": "الـ Test management والـ organization structures",
     "pts": [
      "الـ org chart بتاع الـ <b>small team structure</b> (slide 10): الـ <b>Development Manager</b> فوق خالص، وتحته box-ين: الـ <b>Testers</b> والـ <b>Programmers</b>.",
      "الـ org chart بتاع الـ <b>independent test team</b> <bdi dir=\"ltr\">(slide&nbsp;11)</bdi>: الـ Project Manager فوق خالص، وتحته فرعين: الـ <bdi dir=\"ltr\">Test Manager/Test Lead</bdi> وتحته الـ Testers، والـ Development Manager وتحته الـ Programmers.",
      "الـ org chart بتاع الـ <b>test group reporting to executive management</b> <bdi dir=\"ltr\">(slide&nbsp;12)</bdi>: الـ <b>Executive Manager</b> فوق خالص، وتحته 3 boxes: الـ <b><bdi dir=\"ltr\">QA/Test Managers</bdi></b>، والـ <b>Development Managers</b>، والـ <b>Project Managers</b>."
     ],
     "figH": {
      "qa-bug-path": "تابع الـ bug report وهو طالع في كل واحد من الـ 3 test organization structures",
      "qa-test-orgs": "الـ 3 test organization structures ومميزات وعيوب كل واحد"
     }
    },
    {
     "h": "الـ SQA metrics والـ indicators",
     "pts": [
      "• الـ <b>Metrics</b>: هي rules لقياس الـ software attributes (زي حجم الـ code والـ complexity).<br>• الـ <b>Indicators</b>: هي variables بتعكس نتايج الـ process (زي عدد الـ bugs اللي اتكشفت).",
      "• الـ <b>Product metrics</b> بتقيس <b>الـ quality بتاعة الـ final product</b> (زي حجم الـ code، عدد الصفحات الموثقة).<br>• الـ <b>Process metrics</b> بتقيس الـ development process (زي الوقت اللي اتاخد، الـ development methodology).",
      "<b>الـ 9 metrics المشهورين</b>:<br>• الـ code coverage<br>• الـ bugs per line of code<br>• الـ cyclomatic complexity<br>• الـ function point analysis<br>• عدد الـ classes والـ interfaces<br>• الـ cohesion<br>• الـ coupling<br>• الـ order of growth<br>• الـ source lines of code."
     ],
     "figH": {
      "qa-metric-tree": "هل ده product metric ولا process metric ولا indicator؟ رتّب أمثلة الـ slide",
      "qa-pick-metrics": "طلّع الـ 9 metrics المشهورين من وسط خليط metrics و quality indicators"
     }
    },
    {
     "h": "الـ Software quality indicators",
     "figH": {
      "qa-indicator-map": "كل واحد من الـ 9 quality indicators بيبص فين: الـ phases والـ process والوقت والـ code",
      "qa-defect-board": "سجّل defects بنفسك وشوف الـ defect indicators بتتغير"
     }
    }
   ],
   "cards": [
    "المطابقة للـ requirements (conformance to requirements)؛ مجموعة الـ attributes اللي الـ end-users بيقدّروها.",
    "الـ Direct: الـ defects. الـ Indirect: الـ maintainability والـ usability.",
    "بيأدي الـ function المقصودة بدقة.",
    "التحكم في الـ access والـ security.",
    "المجهود المطلوب عشان نلاقي الـ errors ونصلحها.",
    "المجهود المطلوب عشان نغير البرنامج.",
    "المجهود المطلوب عشان ننقل البرنامج لـ system تاني.",
    "الـ SQA بيركز على الـ process، وهدفه الـ prevention، وهو proactive.<br>الـ SQC بيركز على الـ product، وهدفه الـ detection، وهو reactive.",
    "الـ IT Service Management: تقديم IT services بمستوى quality متفق عليه.",
    "الـ Support: التقديم الكفء للـ operational services. الـ Delivery: الـ planning والـ control والـ management على المدى الطويل.",
    "الـ Metrics: هي rules لقياس الـ attributes.<br>الـ Indicators: هي variables بتعكس نتايج الـ process.",
    "الـ Product: الـ final product (حجم الـ code، الصفحات). الـ Process: الـ development (الوقت، الـ methodology).",
    "الـ Removal rate: اللي اتكشف واتحل. الـ Age profile: اللي ماتحلش، خلال فترة.",
    "بيحدد الأجزاء في الـ system اللي معرضة للـ defects (defect-prone)."
   ],
   "qa": [
    "الـ code coverage، والـ bugs per line of code، والـ cyclomatic complexity، والـ function point analysis، وعدد الـ classes والـ interfaces، والـ cohesion، والـ coupling، والـ order of growth، والـ source lines of code.",
    "الـ Testing جزء من الـ SQA، هدفه الاكتشاف، بيقيّم الـ spec والـ design والـ code تحت conditions عادية ومش عادية، بيلاقي الـ bugs ويبلّغ عنها، والـ testers هما اللي بيعملوه. الـ QA أوسع، بيمنع الـ defects، بيضمن إن الـ processes والـ standards والـ methodologies صح، وبيستخدم موديلات <bdi dir=\"ltr\">ISO/CMM</bdi>.",
    "الـ Small team تحت الـ development manager: تواصل سريع، بس الـ bug reports ممكن تتطنش.<br>الـ Independent team تحت الـ project manager: الـ feedback بتاع الـ test بيتاخد في الاعتبار، بس الـ PM هو اللي بيقرر، وده خطر في المشاريع الحساسة (critical).<br>الـ Test group اللي بيرفع تقاريره للـ executive management: فيه QA team مستقل والـ quality reports بتوصل للـ senior management على طول.",
    "الـ progress، والـ stability، والـ process compliance، والـ quality evaluation effort، والـ defect detection efficiency، والـ defect removal rate، والـ defect age profile، والـ defect density، والـ complexity."
   ],
   "quiz": [
    [
     "صح. الـ QA بيضمن الـ processes والـ standards والـ methodologies اللي بتطلّع quality.",
     "الـ QC بيفحص الـ product ويستبعد الـ defects؛ أما الـ QA فهو النشاط الأوسع على مستوى الـ organization.",
     "الـ Code coverage ده white-box testing technique وواحد من الـ 9 SQA metrics، مش activity على مستوى الـ organization كلها بتضمن الـ quality.",
     "الـ Data coverage ده dynamic white-box technique بيتتبع الـ data جوه الـ code (L3)؛ مش هو الـ activity بتاعة الـ organization اللي بتضمن الـ quality."
    ],
    [
     "ناقصة. الـ tester لازم كمان يتأكد إنها اتصلحت.",
     "الـ developers هما اللي بيصلحوا؛ والـ debugging مش دور الـ tester.",
     "صح. الدور: يشيل مسؤولية الـ bugs، يتابعها، ويقنع الـ team إنهم يصلحوها.",
     "كتابة الـ code دي شغلانة الـ developers؛ دور الـ tester إنه يلاقي الـ bugs، ويتابعها في الـ life cycle بتاعها، ويقنع الـ team إنهم يصلحوها."
    ],
    [
     "الـ SQC بيركز على الـ product وهو reactive: بيقيّم الـ product ويستبعد الحاجات اللي مش مطابقة، مش بيضمن الـ procedures.",
     "صح. الـ SQA بيضمن إن الـ standards والـ procedures بتتطبق صح.",
     "الـ Software testing جزء من الـ SQA هدفه الـ detection، بيلاقي الـ bugs ويبلّغ عنها؛ مش بيضمن إن الـ methods والـ procedures بتتطبق صح.",
     "الـ Metrics قواعد لقياس attributes زي الـ code size والـ complexity؛ هي بتقيس الـ quality، مش بتضمن إن الـ procedures بتتطبق."
    ],
    [
     "الـ Developing standard processes هو أول مثال من أمثلة مهام الـ QA في المحاضرة، يعني فعلًا بيتعمل تحت الـ SQA.",
     "عمل guidelines (للـ requirements والـ design والـ coding) ده من أمثلة مهام الـ QA في المحاضرة، يعني هو فعلًا SQA task.",
     "استخدام checklists لكل stage ده من أمثلة مهام الـ QA في المحاضرة، يعني هو فعلًا SQA task.",
     "صح. اختيار الـ test implementation approach ده task 1 من مهام الـ software TESTING، مش من أمثلة مهام الـ QA (زي الـ processes والـ guidelines والـ checklists والـ metrics) (L6, Tasks of testing)."
    ],
    [
     "الـ Process-focused و preventive (proactive) ده وصف الـ SQA؛ الـ SQC هو product-focused و detection-oriented.",
     "صح. الـ SQC بيركز على الـ product وهو reactive: بيكتشف الـ defects، بيقيّم quality الـ product ويستبعد الحاجات اللي مش مطابقة، أما الـ SQA فبيمنعها من الأول (L6, SQA vs SQC).",
     "إنك تحط standards وتتأكد إنها بتتطبق صح ده هدف الـ SQA؛ الـ SQC بيقيّم الـ product نفسه.",
     "المحاضرة بتقارن بينهم: الـ SQA بيركز على الـ process، وهدفه الـ prevention، وهو proactive؛ والـ SQC بيركز على الـ product، وهدفه الـ detection، وهو reactive."
    ],
    [
     "الـ Flexibility هي المجهود عشان نغير البرنامج.",
     "صح. في الـ 8 quality factors بتوع المحاضرة، الـ maintainability هي الـ effort اللي محتاجه عشان تلاقي الـ errors وتصلحها (L6, Software quality factors).",
     "الـ Reliability هي إنه يأدي الـ function المقصودة بدقة.",
     "الـ Portability هي النقل لـ system تاني."
    ],
    [
     "الـ Metrics هي rules لقياس attributes زي الحجم والـ complexity.",
     "صح. الـ Indicators بتعكس نتايج الـ process.",
     "الـ standard ده rule إجباري لازم تمشي عليه؛ عدد الـ bugs اللي اتكشفت ده قيمة بتعكس نتيجة process، يعني indicator.",
     "الـ KPAs (key process areas) هي مجموعات الـ activities بتاعة الـ CMM لكل maturity level (L7)، مش measures زي عدد الـ bugs."
    ],
    [
     "الـ Support هو التقديم الكفء للـ operational services.",
     "صح. الـ ITSM ليه 2 categories: الـ IT Service Support (توصيل الـ operational services بكفاءة) والـ IT Service Delivery (الـ long-term planning والـ control والـ management) (L6, Quality management in IT).",
     "الـ Quality control ده فحص الـ product (SQC)، مش واحد من الـ 2 ITSM categories، اللي هما IT Service Support و IT Service Delivery.",
     "الـ Configuration testing بيفحص الـ hardware setups للـ web sites (L5)؛ مش ITSM category."
    ],
    [
     "صح. الـ testers بيرفعوا تقاريرهم للـ development manager.",
     "العيب بتاعه إن الـ project manager هو اللي ليه القرار النهائي.",
     "لما الـ test group بيـ report للـ executive management، الـ quality team بيبقى مستقل والـ reports بتاعته بتروح للـ senior management على طول، فالـ bug reports مابتتدفنش.",
     "فيه structure فعلًا فيه العيب ده: في الـ small team، الـ testers بيـ report للـ development manager، وده ممكن يتجاهل الـ bug reports."
    ],
    [
     "الـ QA هو process و prevention؛ والـ QC هو product و detection.",
     "صح. الـ QA بيركز على الـ process وهو preventive (proactive)؛ الـ QC بيركز على الـ product وهو detection-oriented (reactive)، يعني مش نفس الحاجة (L6, SQA vs SQC)."
    ],
    [
     "الـ defect removal rate بيعد الـ defects اللي اتكشفت واتحلّت كمان في فترة معينة؛ الـ defects اللي ماتحلتش ده الـ defect age profile.",
     "صح. الـ defect age profile بيقيس الـ defects اللي ماتحلتش في فترة معينة؛ الـ removal rate بيعد اللي اتحلت (L6, Quality indicators).",
     "الـ Defect density بيحدد الأجزاء في الـ system اللي معرضة للـ defects؛ مش بيتابع كام واحد لسه ماتحلش مع الوقت.",
     "ده بيحكم هل جاهزين ننتقل للـ phase اللي بعدها."
    ],
    [
     "الاختيار c بيطابق السلايد.",
     "ناقصة: هدف الاختبار الأساسي إنه يلاقي الـ bugs ويبلّغ عنها، بس الـ tester لازم كمان يتابعها ويخليها تتصلّح <bdi dir=\"ltr\">(L6)</bdi>.",
     "صح. المحاضرة 6، دور الـ tester: يتحمّل مسؤولية الـ bugs اللي لقاها، ويتابعها في الـ life cycle بتاعها، ويقنع فريق التطوير يصلّحها. وفاينل 2025/26 جاب نفس السؤال بنفس الإجابة.",
     "المطوّرين هما اللي بيصلّحوا؛ الـ tester بيقنع الفريق يصلّح <bdi dir=\"ltr\">(L6)</bdi>."
    ],
    [
     "الـ code coverage تقنية white-box <bdi dir=\"ltr\">(L3)</bdi>، مش نشاط على مستوى المؤسسة.",
     "الـ QC بيفحص المنتج النهائي ويشيل العيوب (reactive)؛ مش نشاط الضمان على مستوى المؤسسة <bdi dir=\"ltr\">(L6)</bdi>.",
     "صح. المحاضرة 6: الـ QA مركّز على الـ process ووقائي وبيغطي المؤسسة كلها: وضع standards ومنهجيات، ومتابعة وتقييم عملية التطوير، ومنع تكرار الأخطاء. والـ QC مركّز على المنتج وبيكتشف العيوب. وفاينل 2025/26 جاب نفس السؤال وإجابته Quality Assurance.",
     "الـ data coverage تقنية white-box <bdi dir=\"ltr\">(L3)</bdi>، مش نشاط على مستوى المؤسسة."
    ],
    [
     "اختيار True عكس النص: مثلاً الـ integrity (التحكم في الـ access) مهمة في سيستم بنك أكتر بكتير من لعبة بسيطة.",
     "صح. الـ software quality خليط من factors بيختلف من application للتانية <bdi dir=\"ltr\">(Book 12.1)</bdi>."
    ],
    [
     "اختيار True بيقلب الجملة: كلام الكتاب إن الـ quality management مفيد لأي صناعة، ومنها الـ IT.",
     "صح. المبادئ دي ينفع تتطبق كمان على كل أنشطة الـ IT التانية <bdi dir=\"ltr\">(Book 12.3)</bdi>."
    ],
    [
     "اختيار True بيدي الشغل للناس الغلط: الـ test group شغله يلاقي الـ bugs ويتأكد إنها اتصلحت.",
     "صح. الـ management team بتاع الشركة هو اللي بيحط الـ quality assurance policies والـ objectives <bdi dir=\"ltr\">(Book Unit 12, Introduction)</bdi>."
    ],
    [
     "صح. ده تعريف الكتاب للـ quality assurance <bdi dir=\"ltr\">(Book Unit 12, Introduction)</bdi>.",
     "الـ configuration management بيسجل الـ configuration items وعلاقتها ببعض في الـ IT service support.",
     "الـ software testing بيشغّل السيستم في ظروف محددة عشان يلاقي bugs، وهو جزء من الـ QA بس.",
     "الـ release management بينفذ التغييرات في الـ IT services (تخطيط وتصميم وبناء واختبار)."
    ],
    [
     "الـ service continuity management بيحافظ على الـ IT services شغالة لو حصلت مشكلة كبيرة في الـ business.",
     "الـ usability دي quality factor: المجهود عشان تتعلم البرنامج وتشغّله.",
     "صح. الـ auditing الدوري والـ reporting هم الـ tools الأساسية للـ quality control، والـ audit report هو اللي بيوصل المعلومة للـ management <bdi dir=\"ltr\">(Book 12.1)</bdi>.",
     "الـ capacity management بيوفر احتياجات الـ performance الحالية والجاية للـ IT infrastructure."
    ],
    [
     "الـ problem management بيقلل تأثير الـ incidents والـ problems اللي سببها errors في الـ infrastructure.",
     "الـ change management بينظم التغييرات في الـ IT services ويتحكم فيها.",
     "الـ financial management مسؤول عن الـ budgeting والـ accounting والـ charging للـ IT services.",
     "صح. الـ service desk هو نقطة الاتصال الأساسية مع العملاء في الـ IT service support <bdi dir=\"ltr\">(Book 12.3)</bdi>."
    ],
    [
     "صح. الـ testability عن البرنامج يقدر ينفذ الـ intended function لحد فين <bdi dir=\"ltr\">(Book 12.1)</bdi>.",
     "الـ portability هي المجهود عشان تنقل البرنامج من بيئة للتانية.",
     "الـ reusability هي قد إيه ينفع تستخدم البرنامج تاني في applications تانية.",
     "الـ flexibility هي المجهود عشان تعدّل في البرنامج."
    ],
    [
     "الـ quality control بيقارن المنتج بالـ standards ويصلّح المخالفات.",
     "صح. الـ SQA بيضمن إن الـ principles والـ methods والـ procedures موجودة ومناسبة وبتتنفذ صح <bdi dir=\"ltr\">(Book 12.2.1)</bdi>.",
     "الـ testing هدفه الاكتشاف: بيلاقي الـ bugs ويتابعها لحد ما تتصلح.",
     "الـ metrics بتدي قياسات بس بتساعد في تقييم الـ process والـ product."
    ],
    [
     "الـ problem management بيقلل التأثير السيئ للـ incidents والـ problems.",
     "صح. الـ capacity management بيضمن إن الـ capacity والـ performance الحالية والجاية تتوفر في وقتها وبالتكلفة المتفق عليها <bdi dir=\"ltr\">(Book 12.3)</bdi>.",
     "الـ change management بيتحكم في تغييرات الـ IT services عشان يقلل ضررها.",
     "الـ configuration management بيحدد الـ configuration items ويسجلها ويعمل عنها reports."
    ],
    [
     "دي أول task في الـ QA tasks الأساسية في الكتاب.",
     "دي تاني task في الـ QA: guidelines لكل خطوة.",
     "دي تالت task في الـ QA: checklists لكل خطوة.",
     "صح. دي task من الـ software testing، أول واحدة في قايمته، فهي مش من الـ SQA <bdi dir=\"ltr\">(Book 12.2.1)</bdi>."
    ],
    [
     "صح. ده تعريف الـ process compliance indicator بالظبط <bdi dir=\"ltr\">(Book 13.2)</bdi>.",
     "اختيار False ينفع لو الكلام عن indicator تاني، زي progress اللي بيقيس كمية الشغل في كل phase."
    ],
    [
     "صح. الـ metrics بتبين صحة الـ process والمشروع، وبتشوف الـ quality standards اتحققت بشكل منظم ولا لأ <bdi dir=\"ltr\">(Book 13.2)</bdi>.",
     "اختيار False معناه إن المؤسسة هتعتمد على الآراء بس، والـ metrics معمولة أصلاً عشان تقلل الـ subjectivity."
    ],
    [
     "اختيار True عكس الكتاب: مفيش مقاس واحد ينفع لكل المشاريع، فالـ measures الجامدة مش هتناسب الكل.",
     "صح. الـ quality measures لازم تبقى flexible ومتعرّفة بوضوح وسهلة الحساب وسهلة الفهم <bdi dir=\"ltr\">(Book 13.2)</bdi>."
    ],
    [
     "الـ organizational structures بترتب السلطة والـ communication، مش بتدي قياسات للقرارات.",
     "الـ standards بتقول المستوى المطلوب إيه، لكن القياسات اللي بناخد عليها القرار بتيجي من الـ metrics.",
     "صح. الـ metrics اللي بنطلعها من الـ software هي الأساس لقرارات الـ testing والـ design <bdi dir=\"ltr\">(Book 13.2)</bdi>.",
     "الـ development manager بيقود الـ programmers، لكن أساس القرار هو الـ metrics."
    ],
    [
     "صح. الـ process compliance بيقيس التزام الـ developer بالـ procedures اللي اتوافق عليها في أول المشروع <bdi dir=\"ltr\">(Book 13.2)</bdi>.",
     "الـ defect density بيحدد الأجزاء اللي فيها defects كتير.",
     "الـ complexity بيقيس الكود معقد قد إيه.",
     "مفيش indicator بالاسم ده، ده خلط بين defect density وdefect detection efficiency."
    ],
    [
     "الـ defect density بيحدد الأجزاء اللي فيها defects كتير، ومالوش دعوة بفترة زمنية.",
     "الـ defect age profile بيعد الـ defects اللي <b>ماتحلتش</b> خلال فترة، يعني عكس السؤال.",
     "الـ defect detection efficiency بيعد الـ defects اللي اكتشفناها في phase معينة، مش اللي اتحلت.",
     "صح. الـ defect removal rate بيقيس عدد الـ defects اللي اتكشفت واتحلت خلال فترة <bdi dir=\"ltr\">(Book 13.2)</bdi>."
    ]
   ],
   "extra": [
    [
     "صح. وبتتوصف كمان إنها مجموعة الـ attributes اللي الـ end-users بيقدّروها.",
     "الـ Testing طريقة نختبر بيها الـ quality، مش تعريفها.",
     "عدد سطور الـ code ده metric، مش تعريف الـ quality.",
     "سرعة التسليم مش تعريف المحاضرة."
    ],
    [
     "الـ Defects هي مثال المحاضرة على factor <b>DIRECTLY</b> measurable؛ والـ maintainability والـ usability هما الـ indirect.",
     "صح. الـ Defects بتتقاس مباشرةً؛ والـ maintainability والـ usability هما أمثلة الـ indirect."
    ],
    [
     "الـ Flexibility هي المجهود المطلوب عشان نغير البرنامج.",
     "الـ Reusability هي أنهي أجزاء ممكن تتستخدم في applications تانية.",
     "صح. الـ Portability معناها المجهود المطلوب عشان ننقل البرنامج لـ system تاني.",
     "الـ Efficiency هي الاستخدام الأمثل للـ computing resources."
    ],
    [
     "الـ Reliability هي إنه يأدي الـ function المقصودة بدقة.",
     "صح. الـ Integrity معناها التحكم في الـ access والـ security.",
     "الـ Usability هي المجهود المطلوب عشان تتعلم البرنامج وتشغّله.",
     "الـ Maintainability هي المجهود المطلوب عشان نلاقي الـ errors ونصلحها."
    ],
    [
     "الـ Developing standard processes ده مثال على مهام الـ QA، مش واحدة من الـ 4 tasks بتوع الـ software testing.",
     "تحديد الـ quality metrics والـ criteria ده مثال على مهام الـ QA؛ مهام الـ testing هي اختيار الـ approach، تنفيذ الـ tests، الـ reports، والـ review meetings.",
     "عمل guidelines للـ requirements والـ design والـ coding ده مثال على مهام الـ QA، مش task من مهام الـ software testing.",
     "صح. الـ 4 testing tasks هما: اختيار الـ test approach، تنفيذ الـ tests، تحضير الـ verification والـ validation reports، وحضور الـ project و design review meetings، ودي task 4 (L6, Tasks of testing)."
    ],
    [
     "في الـ small team الـ testers بيرفعوا تقاريرهم للـ development manager.",
     "صح. الـ feedback بتاع الـ testing بيتاخد في الاعتبار، بس القرار النهائي في إيد الـ project manager.",
     "هناك الـ QA والـ development والـ project managers كلهم بيرفعوا تقاريرهم لـ executive manager.",
     "ده category من الـ ITSM، مش organization structure."
    ],
    [
     "صح. الـ Process metrics بتقيس الـ development process.",
     "الـ Product metrics بتقيس الـ final product، زي حجم الـ code أو عدد الصفحات الموثقة.",
     "الـ Quality factors هي attributes زي الـ reliability والـ usability.",
     "الـ Defect indicators (الـ removal rate والـ age profile والـ density) بتعد الـ defects أو بتحدد مكانها؛ وقت الـ development والـ methodology دول process metrics."
    ],
    [
     "الـ Coupling فعلًا واحد من الـ 9 common SQA metrics، جنب الـ cohesion، يعني موجود في اللستة.",
     "الـ Function point analysis فعلًا واحد من الـ 9 common SQA metrics المذكورة في المحاضرة.",
     "الـ Order of growth فعلًا واحد من الـ 9 common SQA metrics، ومكتوب قبل الـ source lines of code على طول.",
     "صح. الـ 9 metrics هما الـ code coverage، والـ bugs per line، والـ cyclomatic complexity، والـ function points، والـ classes and interfaces، والـ cohesion، والـ coupling، والـ order of growth، والـ SLOC؛ عدد الـ meetings مش منهم (L6)."
    ],
    [
     "الـ Progress بيقيس الشغل اللي الـ developer عمله في كل phase، مش إذا كان ماشي على الـ procedures اللي اتوافق عليها ولا لأ.",
     "الـ Stability بتحكم هل الـ products بتاعة الـ phase stable كفاية عشان نكمل.",
     "صح. بيقيس التزام الـ developer بالـ procedures اللي اتوافق عليها.",
     "الـ Defect density بتحدد الأجزاء المعرضة للـ defects في الـ system."
    ],
    [
     "استبدال الـ testers بـ tools مش موجود في المحاضرة؛ هدف الـ ITSM إنه يوصّل الـ IT services بمستوى quality متفق عليه.",
     "الـ CMM levels تبع الـ maturity model في Lecture 7؛ هدف الـ ITSM إنه يوصّل الـ IT services بمستوى quality متفق عليه.",
     "صح. ده هدف الـ ITSM اللي المحاضرة قالته.",
     "الـ ITSM موضوعه إدارة جودة الـ services، مش كتابة code."
    ],
    [
     "غلط. المحاضرة بتقول الـ attributes اللي الـ end-users بيقدّروها، مش الـ developers.",
     "غلط. الـ testers بيلاقوا الـ bugs ويبلّغوا عنها، والتعريف عن الـ end-users.",
     "صح. الـ quality هي مجموعة الـ attributes اللي الـ end-users بيقدّروها.",
     "غلط. الـ project managers بياخدوا القرار في structure معين، بس مش في التعريف."
    ],
    [
     "صح. المحاضرة بتدي الـ maintainability والـ usability كأمثلة للـ indirectly measurable factors.",
     "غلط. مثال الـ directly measurable هو الـ defects.",
     "غلط. الـ indicators زي الـ progress والـ stability والـ defect density.",
     "غلط. الـ process metrics زي الوقت والـ development methodology."
    ],
    [
     "غلط. الـ reliability معناها إنه يعمل وظيفته بدقة.",
     "صح. الـ efficiency هي الاستخدام الأمثل للـ computing resources.",
     "غلط. الـ reusability عن الأجزاء اللي تتستخدم في applications تانية.",
     "غلط. الـ integrity هي التحكم في الـ access والـ security."
    ],
    [
     "غلط. الـ efficiency عن استخدام الـ resources بشكل أمثل، مش الدقة.",
     "غلط. الـ usability هي مجهود التعلم والتشغيل.",
     "غلط. الـ flexibility هي مجهود تغيير البرنامج.",
     "صح. الـ reliability معناها إن البرنامج بيعمل وظيفته المقصودة بدقة."
    ],
    [
     "غلط. الـ maintainability هي مجهود إننا نلاقي الـ errors ونصلحها.",
     "غلط. الـ portability هي مجهود نقل البرنامج لـ system تاني.",
     "صح. الـ flexibility هي المجهود المطلوب لتغيير البرنامج.",
     "غلط. الـ usability هي مجهود التعلم والتشغيل."
    ],
    [
     "صح. الـ usability هي المجهود المطلوب للتعلم والتشغيل.",
     "غلط. الـ integrity هي التحكم في الـ access والـ security.",
     "غلط. الـ maintainability عن إننا نلاقي الـ errors ونصلحها.",
     "غلط. الـ efficiency هي الاستخدام الأمثل للـ resources."
    ],
    [
     "غلط. الـ portability نقل البرنامج كله لـ system تاني، مش استخدام جزء في application تاني.",
     "صح. الـ reusability عن الأجزاء اللي ممكن تتستخدم في applications تانية.",
     "غلط. الـ flexibility هي مجهود تغيير البرنامج.",
     "غلط. الـ reliability إنه يعمل وظيفته بدقة."
    ],
    [
     "صح. جدول المحاضرة بيقول إن الـ SQA فكرته الـ prevention وتركيزه على الـ process (proactive).",
     "غلط. الـ prevention والتركيز على الـ process هو بالظبط وصف الـ SQA."
    ],
    [
     "غلط. ده الـ goal بتاع الـ SQA.",
     "غلط. ده الـ goal بتاع الـ ITSM.",
     "غلط. دي أمثلة لمهام الـ QA.",
     "صح. الـ SQC بيركز على الـ product وبيستبعد الحاجات اللي مش مطابقة."
    ],
    [
     "صح. المحاضرة بتقول إن الـ testing جزء من الـ SQA وهدفه الاكتشاف.",
     "غلط. النقطتين موجودين في وصف الـ software testing في المحاضرة."
    ],
    [
     "صح. المحاضرة بتقول إن الـ QA بيستخدم موديلات <bdi dir=\"ltr\">ISO / CMM</bdi>.",
     "غلط. الـ Selenium والـ Cypress أدوات لاختبار الـ web applications في محاضرة 5.",
     "غلط. دول الـ categories بتوع الـ ITSM، مش موديلات الـ QA.",
     "غلط. الـ cohesion والـ coupling من الـ metrics المشهورة."
    ],
    [
     "غلط. المحاضرة بتقول إن الـ testing بيتعمل تحت conditions عادية وغير عادية.",
     "صح. الـ testing بيغطي الـ normal والـ abnormal conditions."
    ],
    [
     "غلط. عمل الـ standard processes من أمثلة مهام الـ QA.",
     "صح. الـ tester بيتابع الـ bugs طول الـ life cycle ويقنع الـ developers يصلحوها.",
     "غلط. تحديد الـ quality metrics من مهام الـ QA.",
     "غلط. فحص الـ development process من مسؤوليات الـ QA."
    ],
    [
     "غلط. تنفيذ الـ tests مهمة testing، والـ QA أوسع من كده.",
     "غلط. المحاضرة بتقول إن الـ scope بتاع الـ QA أكبر من الـ testing team.",
     "صح. دي واحدة من مسؤوليات الـ QA اللي في المحاضرة.",
     "غلط. ده وصف الـ SQC، أما الـ QA فـ proactive وبيركز على الـ process."
    ],
    [
     "غلط. تنفيذ الـ tests من مهام الـ testing.",
     "غلط. الـ verification والـ validation reports من مهام الـ testing.",
     "غلط. اختيار الـ implementation approach من مهام الـ testing.",
     "صح. استخدام checklists لكل stage من أمثلة مهام الـ QA."
    ],
    [
     "صح. دي مهمة رقم 3 من مهام الـ testing في المحاضرة.",
     "غلط. المحاضرة بتعد الـ verification والـ validation reports من مهام الـ testing."
    ],
    [
     "صح. المحاضرة بتقول إن الـ quality management في الـ IT اسمه غالبًا ITSM.",
     "غلط. الـ SQC هو الـ detection اللي بيركز على الـ product، مش اسم الـ quality management في الـ IT.",
     "غلط. الـ CMM موديل بيستخدمه الـ QA، مش اسم الـ quality management في الـ IT.",
     "غلط. الـ function point analysis واحد من الـ metrics المشهورة."
    ],
    [
     "غلط. الـ Service Delivery للـ planning والـ control والـ management على المدى الطويل.",
     "صح. الـ IT Service Support هو التقديم الكفء للـ IT operational services.",
     "غلط. الـ SQC عن اكتشاف الـ products اللي مش مطابقة، ومش category في الـ ITSM.",
     "غلط. الـ process compliance ده quality indicator."
    ],
    [
     "صح. المحاضرة بتقول إن الـ SQA مش testing وبس، وبيشمل تصليح الـ errors ومنع تكرارها.",
     "غلط. المحاضرة قالت صراحةً إن الـ SQA أكتر من الـ testing وبيشمل ده."
    ],
    [
     "غلط. دي ميزة الـ test group reporting to executive management.",
     "غلط. دي ميزة الـ independent test team.",
     "صح. في الـ small team الـ testers والـ programmers تحت development manager واحد، فالـ communication سريع.",
     "غلط. دي عيب الـ independent test team."
    ],
    [
     "غلط. في الـ small team الـ testers تحت الـ development manager.",
     "غلط. هنا الـ test lead تحت الـ project manager وهو اللي بياخد القرار الأخير.",
     "غلط. ده category في الـ ITSM، مش structure لتنظيم الـ test.",
     "صح. الـ QA والـ test managers تحت الـ executive manager، فتقارير الـ quality بتوصل للإدارة العليا على طول."
    ],
    [
     "غلط. المحاضرة بتقول إن القرار الأخير للـ project manager.",
     "صح. الـ project manager هو اللي بيقرر، وده ممكن يأثر على الـ quality في المشاريع الحرجة."
    ],
    [
     "صح. الـ product metrics بتقيس الـ quality بتاعة الـ final product زي حجم الـ code وعدد الصفحات الموثقة.",
     "غلط. الـ process metrics هي الوقت والـ development methodology.",
     "غلط. الـ indicators بتعكس نتايج الـ process زي عدد الـ bugs اللي اتكشفت.",
     "غلط. أمثلة الـ indirect في المحاضرة هي الـ maintainability والـ usability."
    ],
    [
     "غلط. الـ indicators هي variables بتعكس نتايج الـ process.",
     "صح. الـ metrics هي rules لقياس الـ software attributes.",
     "غلط. الـ guidelines مهمة من مهام الـ QA (للـ requirements والـ design والـ coding).",
     "غلط. الـ quality factors هي الـ 8 attributes زي الـ reliability والـ portability."
    ],
    [
     "غلط. الـ 30 اتكشفوا واتحلوا، ودول اللي بيعدهم الـ defect removal rate.",
     "غلط. الـ 40 هما كل اللي اتكشف، ودول تبع الـ defect detection efficiency.",
     "صح. الـ age profile بيعد الـ defects اللي ماتحلتش:<span class=\"ltr\">40 − 30 = 10</span>",
     "غلط. جمع اللي اتكشف واللي اتحل مالوش معنى في أي indicator."
    ],
    [
     "غلط. الـ removal rate بيعد الـ defects اللي اتكشفت واتحلت في فترة.",
     "غلط. الـ stability بيشوف منتجات كل phase مستقرة كفاية نكمل ولا لأ.",
     "غلط. الـ progress بيقيس الشغل اللي الـ developer عمله في كل phase.",
     "صح. الـ defect density بيحدد الأجزاء اللي فيها defects كتير في الـ system."
    ],
    [
     "صح. الـ stability بيقيس هل منتجات كل phase مستقرة كفاية إننا نكمل.",
     "غلط. ده بيقيس المجهود اللي اتصرف في الـ internal quality evaluation.",
     "غلط. الـ complexity بيقيس قد إيه الـ code معقد.",
     "غلط. الـ age profile بيعد الـ defects اللي ماتحلتش في فترة."
    ],
    [
     "صح. ده معنى الـ Progress في المحاضرة.",
     "غلط. المحاضرة بتعرّف الـ Progress كده بالظبط."
    ]
   ]
  },
  "7": {
   "notes": [
    {
     "h": "مقدمة",
     "pts": [
      "أهداف الـ unit:<br>• نشرح الـ CMM<br>• نوصف عناصر الـ ISO 9000<br>• نذكر الـ software engineering standards.",
      "الـ organizations عايزة تميّز مستدام في شغل الـ IT، <b>ومحتاجة framework مرن يواكب احتياجات الـ business اللي بتتغير</b>. بس فيه challenges زي الـ design الوحش للـ IT applications والتكاليف العالية والمشاريع المتأخرة بتعطّل التقدم. الـ quality assurance، عن طريق الـ <b>maturity models</b> والـ procedures المنظمة، بيساعد يحدد الـ organizational structures وبيحسّن الأداء.",
      "• الـ <b>CMM</b> بيساعد في إدارة الـ IT systems المعقدة بكفاءة.<br>• الـ <b>QMS</b> (quality management system) بيدي طريقة منظمة لتحسين الـ process capability، وإدارة الـ risk، وضمان رضا العميل.<br>• الـ <b>ISO 9000</b> بيشجع الـ continuous improvement، والـ product reliability، والاعتراف الدولي."
     ],
     "figH": {
      "qa-qm-intro": "من مشاكل الـ IT للـ maturity models والـ quality standards"
     }
    },
    {
     "h": "الـ Capability Maturity Model (CMM)",
     "pts": [
      "هو <b>standard framework لتقييم وتحسين الـ maturity</b> بتاعة الـ development process في شركة الـ software.",
      "اتعمل بواسطة الـ <b>Software Engineering Institute (SEI)</b> و<b>Carnegie Mellon University</b> تحت <b>U.S. Department of Defense</b>، والـ CMM بيدي <b>توجيه منظم لتحسين الـ software quality</b>.",
      "هو approach <b>incremental من خمس levels</b>: الـ organizations بتتقدم في الـ process maturity واحدة واحدة <b>من غير ما تنط levels</b>. النمو المنظم ده بيساعد الشركات <b>تتأقلم مع التغييرات بكفاءة</b>.",
      "متصمم أساسًا لـ organizations الـ software development، بس كمان بيتطبق على الـ <bdi dir=\"ltr\">software/system</bdi> engineering والـ project management والـ IT والـ risk management والـ personnel management.",
      "الـ <b>maturity model</b> بيدي levels منظمة بتوضح الـ <b>processes والـ behaviors</b> بتحقق النتايج المطلوبة لحد فين. ينفع يتستخدم <b>للتقييم وللتحسين الاتنين</b>."
     ],
     "figH": {
      "qa-cmm-climb": "جرّب: اطلع الـ CMM levels من غير ما تنط level",
      "qa-cmm-glance": "الـ CMM: مين عمله، وهو إيه، وبيتستخدم في إيه، وبيتطبق فين"
     }
    },
    {
     "h": "الـ CMM structure: الـ 6 components",
     "pts": [
      "<b>(1) الـ Maturity levels</b>: بتحدد الـ process capability بتاعة الـ organization. الـ CMM model فيه <b>خمس levels</b>:<br>• الـ initial level (Level 1) فيه processes ad-hoc و structure قليل جدًا؛<br>• والـ top level (Level 5) هو الحالة المثالية، الـ processes فيه بتتدار بشكل systematic، و optimized، وبتتحسن باستمرار.<br>التدرج المنظم ده بيساعد الـ organizations <b>تحسّن الـ process maturity بتاعتها مع الوقت</b>.",
      "<b>(2) الـ Process capability</b>: قدرة الـ organization إنها تحقق توقعات الـ quality بالـ processes الحالية بتاعتها؛ وبتساعد إننا <b>نتوقع</b> نتايج مشاريع الـ software الجاية، <b>وده بيضمن الـ consistency والـ reliability</b>.",
      "<b>(3) الـ Key Process Areas (KPA)</b>: مجموعات أنشطة مرتبطة ببعض بتحقق goals لما تتعمل مع بعض؛ وبتحدد الـ capability في كل level. مثال: الـ software project delivery planning.",
      "<b>(4) الـ Goals</b>: بتقيّم الـ practices الأساسية جوه الـ process area عشان نعرف هل الـ <b>organization أو الـ project</b> طبّقها بنجاح، <b>وبتوضح أهميتها والغرض منها</b>.",
      "<b>(5) الـ Common features</b>: خصائص بتوضح هل تطبيق الـ KPA ناجح ومستدام.",
      "<b>(6) الـ Key practices</b>: بتحدد الأفعال والـ infrastructure المطلوبين عشان يدعموا الـ KPA، <b>وده بيضمن إنها تتطبق بفعالية</b>. مثال: الـ software delivery schedule ماشي على procedure موثق."
     ],
     "figH": {
      "qa-cmm-structure": "إزاي الـ 6 components بتوع الـ CMM مرتبطين ببعض"
     }
    },
    {
     "h": "الـ 5 levels بتوع الـ CMM",
     "pts": [
      "<b>الـ Level 1 (Initial)</b>: الـ processes بتبقى unstructured و reactive ومش ثابتة، <b>وده بيخلي الـ project management مش مستقر</b>. الـ organizations في الـ level ده بتعاني عشان تحقق الـ goals بشكل مضمون.",
      "<b>الـ Level 2 (Repeatable)</b>: بيتطبق basic project management practices، وده بيدي نجاح بيتكرر. الـ organizations بتعمل <b>project planning و requirement control و product modifications</b>، وده بيضمن إدارة أحسن للتكلفة والـ schedule.",
      "<b>الـ Level 3 (Defined)</b>: فيه processes standard <b>بتتعمل وبتتحسن مع الوقت</b>. <b>الـ management بيضمن إن الـ processes ثابتة على مستوى الـ organization كلها</b>، والـ project teams بتعدل الـ processes على مقاسها بناءً على الـ standards دي.",
      "<b>الـ Level 4 (Quantitatively Managed)</b>: الـ processes متحكم فيها بـ statistical و quantitative techniques، وده بيخلي الـ organizations <b>تتوقع وتدير أداء المشروع بدقة</b>. وده بيضمن <b>software quality و maintenance مستقرين</b> مع تقليل الـ variations.",
      "<b>الـ Level 5 (Optimizing)</b>: بيركز على الـ <b>continuous process improvement</b> عن طريق تطويرات incremental و innovative. الـ organizations في الـ level ده <b>بتحسّن الـ processes بتاعتها بشكل systematic</b>، وبتستخدم <b>quantitative goals</b> عشان تحرك التحسينات <b>وتحقق business objectives طويلة المدى</b>.",
      "الشكل (الـ CMM levels): خمس ellipses فوق بعض من تحت لفوق، وبينهم أسهم طالعة لفوق:<span class=\"ltr\"><b>Level 1: Initial (Inconsistent Management)</b></span>↑ سهم من Level 1 لـ Level 2 اسمه <bdi dir=\"ltr\">\"Basic Management Control\"</bdi><span class=\"ltr\"><b>Level 2: Repeatable (Project Management)</b></span>↑ سهم من Level 2 لـ Level 3 اسمه <bdi dir=\"ltr\">\"Process Definition\"</bdi><span class=\"ltr\"><b>Level 3: Defined (Process Management)</b></span>↑ سهم من Level 3 لـ Level 4 اسمه <bdi dir=\"ltr\">\"Process Measurement\"</bdi><span class=\"ltr\"><b>Level 4: Managed (Capability Management)</b></span>↑ سهم من Level 4 لـ Level 5 اسمه <bdi dir=\"ltr\">\"Process Control\"</bdi><span class=\"ltr\"><b>Level 5: Optimizing (Change Management)</b>.</span>الشكل كاتب الـ Level 4 <bdi dir=\"ltr\">\"Managed\"</bdi> بس؛ أما كلام الـ slide والـ Table 1 فبيسموه <bdi dir=\"ltr\">\"Quantitatively Managed\"</bdi>.",
      "الـ <b>Table 1</b> (<bdi dir=\"ltr\">Capability Maturity Model Process Areas</bdi>) بيقول لكل Maturity Level إيه الـ Improvements Implemented فيه:<span class=\"ltr\"><b>5. Optimizing</b>: develop change infrastructure; assess and organize improvements; remove causes of defects.</span><span class=\"ltr\"><b>4. Quantitatively Managed</b>: supervise processes quantitatively; create capability baselines.</span><span class=\"ltr\"><b>3. Defined</b>: create enhancement infrastructure; identify required software processes; organize and manage processes; collect process-level data; provide organization-wide training; manage with non-software groups.</span><span class=\"ltr\"><b>2. Repeatable</b>: plan and track projects; manage suppliers; manage product configurations; measure projects; assist and assure policy compliance.</span><span class=\"ltr\"><b>1. Initial</b>: no required processes.</span>"
     ],
     "figH": {
      "qa-cmm-assess": "جرّب: اعرف الـ maturity level بتاع organization من الـ Table 1",
      "qa-cmm-levels": "المستويات الخمسة للـ CMM من الـ Initial لحد الـ Optimizing"
     }
    },
    {
     "h": "الـ Key Process Areas (KPA) وفوايد الـ CMM",
     "pts": [
      "<b>جوه كل maturity level فيه Key Process Areas (KPA)</b> بتشرح الـ level ده، وكل KPA ليه <b>5 aspects</b>:<br>(1) الـ <b>Goals</b>: كل KPA بيحط كذا goal فيهم الـ objectives المختلفة اللي بتساعد الـ organization تطلع للـ CMM level اللي بعده<br>(2) الـ <b>Commitment</b>: متطلبات مختلفة لازم تتحقق عشان نوصل للـ goals المحددة<br>(3) الـ <b>Ability</b>: الأنشطة اللي بتتعمل عشان الـ organization تقدر تحقق الـ commitments<br>(4) الـ <b>Measurement</b>: <b>الأنشطة اللي بتتعمل لازم تتراقب</b>، وعشان كده فيه methods لازم نمشي عليها عشان ننفذ ده<br>(5) الـ <b>Verification</b>: فيه methods مختلفة لازم نمشي عليها بتحدد الـ verification.",
      "<b>فوايد الـ CMM</b>:<br>(1) بسيط وسهل يتحلل<br>(2) فيه executives كتير عارفينه أصلًا<br>(3) بيتستخدم عشان نشرح مشاكل الـ IT الكبيرة للـ senior executives<br>(4) بيساعد نجيب funding للمشاريع (زي الـ enterprise data asset management، الـ metadata repository)<br>(5) الشركات الكبيرة والحكومات بيستخدموه عشان يقارنوا نفسهم بغيرهم."
     ],
     "figH": {
      "qa-kpa-aspects": "الـ 5 aspects بتوع الـ Key Process Area",
      "qa-cmm-benefits": "الـ 5 benefits بتوع الـ CMM وبيفيدوا مين"
     }
    },
    {
     "h": "الـ ISO 9000",
     "pts": [
      "مجموعة standards معترف بيها دوليًا نشرتها <b>International Organization for Standardization (ISO)</b>، بتحدد best practices عالمية عشان الـ organizations تحقق الـ quality requirements وتوقعات العملاء.",
      "<b>هو generic جدًا</b>: بيتطبق على <b>أي organization</b> بتقدم products أو services.",
      "كلمة \"ISO\" جاية من الكلمة اليونانية <b><bdi dir=\"ltr\">isos</bdi> ومعناها «متساوي (equal)»</b>، وده بيعكس إنه standard عالمي للـ quality assurance.",
      "الـ ISO 9000 فيه <b>20 key elements</b> بتحدد الإجراءات اللازمة عشان الـ organizations تلتزم بالـ quality assurance guidelines بتاعته. وكل element لازم يكون <b>موثق بوضوح وبالتفصيل</b> عشان نثبت الالتزام بالـ ISO 9000 standards."
     ],
     "figH": {
      "qa-iso-overview": "الـ ISO 9000 باختصار: generic وعالمي وفيه 20 element موثقين"
     }
    },
    {
     "h": "الـ 20 element بتوع الـ ISO 9000",
     "pts": [
      "<b>الـ Elements من 1 لـ 10</b>:<br>(1) الـ <b>Management Responsibility</b>: الـ management لازم يحط الـ quality policy ويوفر الـ resources.<br>(2) الـ <b>Quality Systems</b>: نحافظ على quality manual و procedures موثقين.<br>(3) الـ <b>Contract Review</b>: نحدد احتياجات العميل بوضوح ونتأكد منها.<br>(4) الـ <b>Design Control</b>: نوثق ونتحكم في تغييرات الـ design والـ engineering.<br>(5) الـ <b>Documentation &amp; Data Control</b>: تحكم صارم في إنشاء الـ documents وتعديلها.<br>(6) الـ <b>Purchasing</b>: نحدد متطلبات الـ suppliers و processes الـ compliance.<br>(7) الـ <b>Customer Supplied Product Control</b>: نتعامل مع المواد اللي العميل بيوفرها ونحميها.<br>(8) الـ <b>Product Identification &amp; Traceability</b>: نتابع الـ products من البداية للنهاية.<br>(9) الـ <b>Process Control</b>: نستخدم work instructions و quality plans و standards.<br>(10) الـ <b>Inspection &amp; Testing</b>: نعمل inspections عند الاستلام (receiving)، وأثناء الـ process (in-process)، وفي الآخر (final).",
      "<b>الـ Elements من 11 لـ 20</b>:<br>(11) الـ <b><bdi dir=\"ltr\">Inspection/Measuring Equipment</bdi></b>: نعمل calibration للأجهزة بانتظام.<br>(12) الـ <b>Inspection &amp; Test Status</b>: نحدد بوضوح الـ products اللي اتعملها inspection.<br>(13) الـ <b>Control of Non-Conforming Product</b>: نفصل الحاجات المرفوضة وندير أمرها.<br>(14) الـ <b>Corrective &amp; Preventive Action</b>: نحدد الـ root causes ونمنع defects في المستقبل.<br>(15) الـ <b><bdi dir=\"ltr\">Handling/Storage/Packaging/Delivery</bdi></b>: نحمي الـ products طول الإنتاج والشحن.<br>(16) الـ <b>Quality Records</b>: نحتفظ بـ records للـ audit trails.<br>(17) الـ <b>Internal Quality Audits</b>: نعمل audits دورية ونشارك النتايج.<br>(18) الـ <b>Training</b>: نحتفظ بـ training records و qualifications لكل الموظفين.<br>(19) الـ <b>Servicing</b>: نتأكد إن الدعم بعد التسليم بيحقق المتطلبات (لو موجود).<br>(20) الـ <b>Statistical Techniques</b>: نستخدم data و control charts وتحليل عشان نحسّن الـ quality."
     ],
     "figH": {
      "qa-iso-elements": "لف على الـ 20 element، وبعدين اختبر نفسك"
     }
    },
    {
     "h": "الـ 8 principles بتوع الـ ISO",
     "pts": [
      "الـ ISO مبني على <b>8 key principles</b> بيوجهوا الـ organizations لأداء عالي الـ quality:<br>• الـ <b>Customer Focus</b>: نفهم احتياجات العميل ونتخطاها عشان نكسب ولاءه.<br>• الـ <b>Leadership</b>: الـ leaders بيعملوا بيئة الناس فيها مشاركة بالكامل.<br>• الـ <b>Involvement of People</b>: الموظفين في كل المستويات بيساهموا في نجاح الـ organization.<br>• الـ <b>Process Approach</b>: ندير الأنشطة كـ processes عشان نوصل لنتايج ثابتة.<br>• الـ <b>System Approach to Management</b>: نظبط الـ processes المترابطة مع بعض كأنها system واحد.<br>• الـ <b>Continuous Improvement</b>: التحسين المستمر هدف دايم.<br>• الـ <b>Factual Decision Making</b>: القرارات تتبني على data وتحليل موثوق.<br>• الـ <b>Mutually Beneficial Supplier Relationships</b>: نبني علاقات قوية مع الـ suppliers بتعمل value للطرفين."
     ],
     "figH": {
      "qa-iso-principles": "لف على الـ 8 principles، وبعدين اختبر نفسك"
     }
    },
    {
     "h": "الـ CMMI قصاد الـ ISO 9001",
     "pts": [
      "<b>أربع فروق احفظهم</b>: <b>level من 1 لـ 5</b> قصاد <b>pass/fail</b>؛ و<b>practices بالتفصيل</b> قصاد <b>إيه اللي يتعمل مش إزاي</b>؛ و<b>software وIT</b> قصاد <b>أي industry</b>؛ و<b>re-appraisal</b> قصاد <b>audit كل سنة</b>. والاتنين <b>3 سنين</b>.",
      "‡ الـ PDCA يعني <bdi dir=\"ltr\">Plan, Do, Check, Act</bdi>. والـ CMMI هو اللي جه بعد الـ CMM."
     ]
    },
    {
     "h": "الـ Software engineering standards والـ SPICE",
     "pts": [
      "• الـ Software engineering standards بتضمن إن الـ development والـ testing والـ maintenance بتوع الـ software بيتعملوا صح <b>عن طريق إننا نمشي على guidelines محددة</b>.<br>• <b>فيه organizations مختلفة، منها جهات دولية ومحلية، بتعمل الـ Software Quality Assurance (SQA) standards وبتفرض تطبيقها.</b><br>• الـ organizations بتتحول أكتر وأكتر من standards <b>محلية لـ دولية</b>.<br>• الـ <b>IEEE والـ IEEE Computer Society</b> في مقدمة الحركة دي؛ ومن <b>1976</b> الـ IEEE ساهم جامد في الـ standardization، وده وصّل لـ <b>IEEE Software Engineering Standard Collection</b>، اللي <b>بقت أساس لـ international project process standards كتير</b>.",
      "الـ <b>SPICE</b> اختصار لـ <b>Software Process Improvement for Capability Determination</b>.<br>الـ SPICE project والـ <b><bdi dir=\"ltr\">ISO/IEC 15504</bdi></b> مبادرات مشتركة بين الـ ISO والـ IEC عشان يعملوا methodology standard لتقييم الـ software process. اتقدم سنة <b>1993</b>، والـ SPICE هدفه <b>يحسّن الـ international software process standards</b>.",
      "<b>الـ 3 objectives بتوع الـ SPICE</b>:<br>(1) نعمل standard framework لتقييم الـ software process<br>(2) نعمل organizational assessments للـ standards الجديدة<br>(3) نسهّل تبني تقييم الـ software process عالميًا في الصناعة."
     ],
     "figH": {
      "qa-std-timeline": "الـ software engineering standards: من محلية لدولية، من سنة 1976 لسنة 1993",
      "qa-spice": "الـ SPICE: الاختصار والـ 3 objectives بتوعه"
     }
    }
   ],
   "cards": [
    "الـ Capability Maturity Model، وهو standard framework لتقييم وتحسين الـ maturity بتاعة الـ development process في شركة الـ software.",
    "الـ SEI و Carnegie Mellon University، تحت U.S. Department of Defense.",
    "خمسة، ومينفعش ننط levels.",
    "الـ Initial والـ Repeatable والـ Defined والـ Quantitatively Managed والـ Optimizing.",
    "الـ Initial: الـ processes بتبقى ad-hoc و unstructured و reactive، ومفيش processes مطلوبة.",
    "الـ Quantitatively managed: الـ processes متحكم فيها بـ <bdi dir=\"ltr\">statistical/quantitative</bdi> techniques؛ و capability baselines.",
    "الـ Optimizing: فيه continuous process improvement، وبنشيل أسباب الـ defects.",
    "الـ Key Process Area: أنشطة مرتبطة ببعض بتحقق goals مع بعض (زي الـ delivery planning).",
    "الـ goals والـ commitment والـ ability والـ measurement والـ verification.",
    "الكلمة اليونانية <bdi dir=\"ltr\">\"isos\"</bdi> = متساوي (equal).",
    "20.",
    "الـ Control of non-conforming product (الـ element رقم 13).",
    "الـ Inspection and testing (الـ element رقم 10).",
    "الـ Software Process Improvement for Capability Determination (<bdi dir=\"ltr\">ISO/IEC&nbsp;15504</bdi>)، اتقدم سنة 1993.",
    "1976 (الـ IEEE Software Engineering Standard Collection).",
    "الـ CMMI: appraisal بيدي <b>maturity level من 1 لـ 5</b>. والـ ISO 9001: audit نتيجته <b>pass/fail</b>.",
    "الاتنين <b>3 سنين</b>. الـ CMMI محتاج re-appraisal؛ والـ ISO 9001 عليه audit كل سنة.",
    "الـ approach بتاعه process-based (<b>الـ PDCA cycle</b>) مع risk-based thinking."
   ],
   "qa": [
    "الـ Level 1 Initial: الـ processes بتبقى unstructured و reactive ومش ثابتة، وده بيخلي الـ project management مش مستقر؛ والـ goals بتتحقق بشكل مش مضمون.<br>الـ Level 2 Repeatable: الـ basic project management practices بتدي نجاح بيتكرر؛ الـ organizations بتعمل project planning و requirement control و product modifications، وده بيضمن إدارة أحسن للتكلفة والـ schedule.<br>الـ Level 3 Defined: فيه processes standard بتتعمل وبتتحسن مع الوقت؛ الـ management بيضمن إنها ثابتة على مستوى الـ organization كلها، والـ teams بتعدلها على مقاسها.<br>الـ Level 4 Quantitatively Managed: تحكم statistical و quantitative؛ أداء المشروع بيتوقع وبيتدار بدقة، و quality مستقرة و variation قليلة.<br>الـ Level 5 Optimizing: تحسين مستمر incremental و innovative بـ quantitative goals عشان نحقق business objectives طويلة المدى.",
    "الـ 20 element هما:<span class=\"ltr\">Management responsibility, quality systems, contract review, design control, documentation and data control, purchasing, customer-supplied product control, product identification and traceability, process control, inspection and testing, inspection/measuring equipment, inspection and test status, control of non-conforming product, corrective and preventive action, handling/storage/packaging/delivery, quality records, internal quality audits, training, servicing, statistical techniques.</span>",
    "الـ 8 principles هما:<span class=\"ltr\">Customer focus, leadership, involvement of people, process approach, system approach to management, continuous improvement, factual decision making, mutually beneficial supplier relationships.</span>",
    "نعمل standard framework لتقييم الـ software process؛ نعمل organizational assessments للـ standards الجديدة؛ ونسهّل تبني تقييم الـ software process عالميًا في الصناعة.",
    "بسيط وسهل يتحلل؛ الـ executives عارفينه؛ بيشرح مشاكل الـ IT للـ senior executives؛ بيساعد نجيب funding للمبادرات المهمة؛ والشركات الكبيرة والحكومات بيستخدموه عشان يعملوا benchmark لنفسهم.",
    "المقارنة (الـ CMMI الأول وبعدين الـ ISO 9001):<br>• الـ <b>Focus</b>: process improvement وmaturity في الـ software والـ IT؛ QMS يحقق احتياجات العميل والـ regulations.<br>• الـ <b>Developer</b>: الـ SEI في Carnegie Mellon؛ الـ ISO.<br>• الـ <b>Structure</b>: 5 maturity levels، staged أو continuous؛ process-based بالـ PDCA cycle مع risk-based thinking.<br>• الـ <b>Scope</b>: practices عميقة بالتفصيل؛ framework مرن بيقول إيه مش إزاي.<br>• الـ <b>Evaluation</b>: appraisal يدي level من 1 لـ 5؛ audit يدي pass/fail.<br>• الـ <b>Validity</b>: الاتنين 3 سنين؛ re-appraisal؛ annual surveillance audits.<br>• الـ <b>Industry</b>: software وdefense وaerospace؛ أي مجال.<br>• الـ <b>Cost</b>: عالية؛ متوسطة وأسرع."
   ],
   "quiz": [
    [
     "صح. كلام الـ summary: <bdi dir=\"ltr\">«CMM is the widely used and preferred software method of evaluation»</bdi>.",
     "ده quality standard عام (generic)، مش طريقة التقييم المفضلة.",
     "الـ Six Sigma ده statistical و data-driven methodology لتقليل الـ defects والـ variation (الـ DMAIC في L8)، مش هو الـ software evaluation method المفضل.",
     "مبادرة لتقييم الـ process، بس مش هي الإجابة هنا."
    ],
    [
     "الـ 3 levels دول قليلين؛ الـ CMM ليه 5 levels (L7):<span class=\"ltr\">Initial, Repeatable, Defined, Quantitatively Managed, Optimizing</span>",
     "صح، الـ 5 levels هما:<span class=\"ltr\">Initial, Repeatable, Defined, Quantitatively Managed, Optimizing</span>",
     "الـ 4 levels ناقصهم واحد؛ الـ CMM ده incremental model من 5 levels، وآخرهم Level 5 Optimizing (L7).",
     "مافيش level سادس؛ الـ CMM بيقف عند Level 5 Optimizing. الـ 6 ده عدد الـ CMM structure components، مش الـ levels."
    ],
    [
     "الـ CMM مبني من 5 maturity levels و 6 structure components، مش 20 element؛ الـ 20 element دول بتوع الـ ISO 9000.",
     "الـ Six Sigma متنظم حوالين الـ DMAIC phases، مش 20 element؛ الـ 20 key elements بتوع الـ ISO 9000.",
     "صح. الـ ISO 9000 فيه 20 key elements (من الـ management responsibility لحد الـ statistical techniques)، وكل واحد لازم يبقى documented بوضوح وبالتفصيل عشان تثبت الـ compliance (L7, ISO 9000).",
     "الـ SPICE (<bdi dir=\"ltr\">ISO/IEC&nbsp;15504</bdi>) متعرّف بـ 3 objectives للـ software process assessment، مش 20 element."
    ],
    [
     "صح. الـ SPICE اختصار لـ Software Process Improvement for Capability Determination، وهو initiative مشتركة بين الـ ISO والـ IEC (<bdi dir=\"ltr\">ISO/IEC&nbsp;15504</bdi>) للـ software process assessment (L7).",
     "الـ <bdi dir=\"ltr\">«Capability Evaluation»</bdi> شايلة معظم الاسم، والمحاضرة بتقول Determination مش Evaluation؛ والـ SPICE اختصار لـ Software Process Improvement for Capability Determination.",
     "الـ SPICE بتقول Process مش Procedure، والاختيار ده شايل <bdi dir=\"ltr\">«for Capability Determination»</bdi>؛ الاسم الكامل هو Software Process Improvement for Capability Determination.",
     "كاتبة Procedure بدل Process وشايلة <bdi dir=\"ltr\">«Capability»</bdi>؛ والـ SPICE اختصار لـ Software Process Improvement for Capability Determination."
    ],
    [
     "الـ 1985 بدري قوي؛ المحاضرة بتقول إن الـ SPICE initiative (<bdi dir=\"ltr\">ISO/IEC&nbsp;15504</bdi>) كانت سنة 1993.",
     "1995 متأخرة سنتين؛ المحاضرة بتقول إن الـ SPICE اتقدمت سنة 1993.",
     "2005 متأخرة جدًا؛ المحاضرة بتقول إن الـ SPICE اتقدمت سنة 1993.",
     "صح. المحاضرة بتقول إن الـ SPICE project، وهو initiative مشتركة بين الـ ISO والـ IEC مع الـ <bdi dir=\"ltr\">ISO/IEC&nbsp;15504</bdi> للـ software process assessment، اتقدم سنة 1993 (L7)."
    ],
    [
     "صح. الاسم جاي من الكلمة اليونانية <bdi dir=\"ltr\">\"isos\"</bdi> = متساوي.",
     "الـ ISO مش مقصورة على الـ software: هي الـ International Organization for Standardization، والـ ISO 9000 بيتطبق على أي organization.",
     "الـ ISO هيئة دولية، مش هندية؛ هي الـ International Organization for Standardization (من الكلمة اليوناني isos، ومعناها equal).",
     "الـ ISO مش هندية؛ معناها International Organization for Standardization، والـ ISO 9000 standards بتوعها معترف بيها في العالم كله."
    ],
    [
     "الـ Level 2 Repeatable بيضيف basic project management (planning و tracking و requirement control)، مش statistical control للـ processes.",
     "الـ Level 3 Defined بيعمل standardization للـ processes على مستوى الـ organization كلها؛ الـ statistical والـ quantitative control بييجي في Level 4.",
     "صح. في Level 4 Quantitatively Managed، الـ processes بتتحكم فيها بـ statistical و quantitative techniques عشان نتوقع الـ performance ونقلل الـ variation (L7, Five levels).",
     "تحسين مستمر (بيستخدم quantitative goals، بس التحكم بالـ statistics ده level 4)."
    ],
    [
     "الـ Commitment (الـ requirements اللي لازم تتحقق عشان نوصل للـ goals) فعلًا واحد من الـ 5 KPA aspects، وهما الـ goals والـ commitment والـ ability والـ measurement والـ verification.",
     "الـ Ability (الـ activities اللي بتخليك تقدر تنفذ الـ commitments) فعلًا واحد من الـ 5 KPA aspects.",
     "صح. الـ aspects هي goals و commitment و ability و measurement و verification.",
     "الـ Verification (الـ methods اللي بتحدد إزاي نعمل verification) فعلًا هو خامس KPA aspect، بعد الـ goals والـ commitment والـ ability والـ measurement."
    ],
    [
     "صح. ينفع يتستخدم للتقييم وللتحسين الاتنين.",
     "المحاضرة بتقول إن الـ maturity model ينفع يتستخدم للـ evaluation وللـ improvement الاتنين، يعني الجملة True."
    ],
    [
     "الـ Purchasing (element 6) بيحط requirements للـ suppliers؛ الـ procedures بتاعة الـ rejected materials هي element 13، الـ control of non-conforming product.",
     "صح. الـ Element 13 في الـ ISO 9000 هو الـ control of non-conforming product، وبيطلب procedures عشان نحدد الحاجات المرفوضة ونفصلها وندير التعامل معاها (L7, 20 elements).",
     "الـ Servicing (element 19) بيغطي الـ support بعد التسليم، مش التعامل مع الـ rejected materials.",
     "الـ Training (element 18) بيحتفظ بسجلات مؤهلات الموظفين؛ الـ rejected materials تبع الـ control of non-conforming product."
    ],
    [
     "الـ ISO والـ IEC عملوا مع بعض الـ SPICE، أو الـ <bdi dir=\"ltr\">ISO/IEC&nbsp;15504</bdi>؛ الـ CMM جه من الـ SEI و Carnegie Mellon تحت الـ U.S. DoD.",
     "صح. الـ CMM اتعمل في الـ Software Engineering Institute (SEI) و Carnegie Mellon University تحت الـ U.S. Department of Defense (L7, CMM).",
     "الـ IEEE عمل الـ Software Engineering Standard Collection.",
     "المحاضرة مابتقولش إن Motorola هي اللي عملت الـ CMM؛ بتنسبه للـ SEI و Carnegie Mellon University تحت الـ U.S. DoD."
    ],
    [
     "صح. اليونت بتوصفه إنه طريقة realistic and sensible بتشجع على approach منظم في تطوير المنتج <bdi dir=\"ltr\">(Book Unit 14, Introduction)</bdi>.",
     "اختيار False غلط لأن السيستم ده معمول أصلاً عشان الشغل يبقى منظم ويتحسن باستمرار."
    ],
    [
     "اختيار True بيتكلم عن حاجة تانية: الـ standards دي عن الـ software والـ processes بتاعته، مش الأجهزة.",
     "صح. الـ standards دي قواعد للـ development والـ testing والـ maintenance بتوع الـ software <bdi dir=\"ltr\">(Book 14.3)</bdi>."
    ],
    [
     "اختيار True بيتجاهل الفوايد: الشركات بتعرف بالـ CMM مستواها، وتتحسن خطوة خطوة، وتجيب تمويل للمشاريع.",
     "صح. الـ CMM بيقيس maturity الـ development process وبيوجّه الشركات إزاي تحسّن الـ software quality <bdi dir=\"ltr\">(Book 14.1)</bdi>."
    ],
    [
     "صح. الـ CMM معمول أساسًا لشركات الـ software development <bdi dir=\"ltr\">(Book 14.1)</bdi>.",
     "اختيار False مش صح: الـ CMM بينفع في مجالات قريبة زي الـ project والـ risk management، بس أساسه الـ software development."
    ],
    [
     "صح. الـ CMMI طلع في 2002 عشان يحسّن استخدام الـ maturity models في الـ software engineering <bdi dir=\"ltr\">(Book 14.1.1)</bdi>.",
     "اختيار False محتاج تاريخ أو هدف تاني، والكتاب كاتب ده بالظبط. والـ CMMI بيغطي الـ software والـ systems engineering."
    ],
    [
     "صح. في Level 1 الـ processes مش منظمة كويس وبتتغير بسرعة <bdi dir=\"ltr\">(Book 14.1.1)</bdi>.",
     "الـ internal quality audits عنصر في الـ ISO 9000، مش وصف Level 1.",
     "الـ capability baselines بتظهر في Level 4 بس، يعني Quantitatively Managed.",
     "إدارة الـ suppliers من تحسينات Level 2، يعني Repeatable."
    ],
    [
     "الـ CMM اتعمل في الـ SEI وCarnegie Mellon University تحت وزارة الدفاع الأمريكية.",
     "الـ SPICE مشروع عشان يعمل طريقة standard لتقييم الـ software process.",
     "صح. الـ ISO 9000 مجموعة standards مكتوبة نشرتها الـ International Organization for Standardization <bdi dir=\"ltr\">(Book 14.2)</bdi>.",
     "الـ CMMI هو تطوير الـ CMM في 2002 للـ software والـ systems engineering."
    ],
    [
     "الـ ISO 9000 معايير quality assurance عامة، مش مشروع لتقييم الـ process.",
     "صح. الـ SPICE يعني <bdi dir=\"ltr\">Software Process Improvement for Capability Determination</bdi>، وبيدعم الـ international standards لتقييم الـ software process <bdi dir=\"ltr\">(Book 14.3)</bdi>.",
     "الـ SEI هو المعهد اللي شارك في عمل الـ CMM.",
     "الـ CMM هو الـ maturity model بالـ 5 levels، والـ SPICE مبادرة تانية من ISO وIEC."
    ],
    [
     "صح. الـ ISO 9000 فيه 20 عنصر أساسي، من management responsibility لحد statistical techniques <bdi dir=\"ltr\">(Book 14.2)</bdi>.",
     "تمانية ده عدد الـ quality management principles، زي customer focus وleadership.",
     "خمسة ده عدد الـ maturity levels في الـ CMM.",
     "الرقم 29 ده عدد الـ processes في الـ ISO/IEC 15504."
    ],
    [
     "مستوى واحد يعني Initial بس، اللي كل المؤسسات بتبدأ منه.",
     "اتنين يعني هنقف عند Repeatable، مستوى الـ project management الأساسي.",
     "تلاتة يعني هنقف عند Defined وننسى Quantitatively Managed وOptimizing.",
     "صح. الـ CMM فيه 5 levels من Initial لحد Optimizing، وماينفعش تنط مستوى <bdi dir=\"ltr\">(Book 14.1)</bdi>."
    ],
    [
     "صح. ده الاسم الكامل في الكتاب <bdi dir=\"ltr\">(Book 14.3)</bdi>.",
     "آخر كلمة غلط: المفروض Determination مش Evaluation.",
     "فيه كلمتين غلط: المفروض Process مش Procedure، وDetermination مش Evaluation.",
     "كلمة Procedure غلط: الـ SPICE بيقيّم الـ software process."
    ],
    [
     "صح. دي الجهة اللي بتنشر الـ ISO 9000، والاسم المختصر من الكلمة اليوناني isos يعني متساوي <bdi dir=\"ltr\">(Book 14.2)</bdi>.",
     "حرف الـ S مش software: معايير ISO بتنفع لأي نوع مؤسسة.",
     "الـ ISO جهة دولية مش هندية.",
     "حرف الـ I يعني International، والجهة دي بتكتب standards مش بتدير operations."
    ],
    [
     "صح. الـ leadership ليها دور مهم جدًا في تحقيق أهداف المؤسسة (الـ principle التاني في ISO) <bdi dir=\"ltr\">(Book 14.2)</bdi>.",
     "الـ customer focus هو الـ principle الأول: عن فهم احتياجات العميل وتحقيقها، مش الصفة اللي بتوصل للأهداف.",
     "الممولين طرف من الأطراف المهتمة بس، والـ finance relations مش من مبادئ ISO.",
     "المبدأ الخاص بالموظفين هو involvement of people، والـ hiring structure مش مذكورة."
    ]
   ],
   "extra": [
    [
     "الـ Level 1 مفيهوش processes مطلوبة؛ والشركة دي بتعمل project management أصلًا.",
     "الـ Level 3 محتاج processes standard على مستوى الـ organization كلها.",
     "الـ Level 4 بيستخدم تحكم statistical و quantitative في الـ processes.",
     "صح. دي تحسينات الـ Level 2 (basic project management)؛ أما الـ processes الـ standard على مستوى الـ organization كلها فدي Level 3."
    ],
    [
     "صح. الـ processes الـ standard اللي بتتعدل على المقاس والـ training على مستوى الـ organization ده Level 3.",
     "الـ Level 2 هو basic project management من غير standards على مستوى الـ organization.",
     "التحكم الـ statistical ناقص، فلسه ماوصلتش Level 4.",
     "الـ Level 5 هو تحسين مستمر بـ change infrastructure."
    ],
    [
     "الـ Level 4 هو إننا نراقب الـ processes quantitatively ونعمل capability baselines.",
     "صح. دي تحسينات الـ Level 5 (change management).",
     "الـ Level 3 هو توحيد الـ processes على مستوى الـ organization.",
     "الـ Level 1 هو ad-hoc ومفيش processes مطلوبة."
    ],
    [
     "الـ Basic management control ده الـ label اللي على السهم من Level 1 لـ Level 2، مش من Level 2 لـ Level 3.",
     "الـ Process measurement ده label السهم من Level 3 لـ Level 4، يعني خطوة لفوق كمان.",
     "الـ Process control ده label آخر سهم، من Level 4 لـ Level 5.",
     "صح. الأسهم بين الـ levels:<span class=\"ltr\">1→2 basic management control, 2→3 process definition, 3→4 process measurement, 4→5 process control.</span>"
    ],
    [
     "الـ Maturity levels هي الـ 5 مراحل اللي بتحدد الـ process capability.",
     "الـ Common features بتوضح هل تطبيق الـ KPA ناجح ومستدام.",
     "صح. ده تعريف المحاضرة للـ process capability.",
     "الـ Goals بتقيّم الـ practices الأساسية عشان نشوف هل الـ process area اتطبقت بنجاح."
    ],
    [
     "مثال الـ KPA هو <bdi dir=\"ltr\">«software project delivery planning»</bdi>.",
     "صح. الـ Key practices هي الأفعال والـ infrastructure المطلوبين عشان يدعموا الـ KPA.",
     "الـ Maturity levels هي الـ 5 مراحل، مش فعل.",
     "الـ Process capability هي القدرة على تحقيق توقعات الـ quality."
    ],
    [
     "الـ CMM هو approach incremental من خمس levels: الـ organizations بتتقدم واحدة واحدة من غير ما تنط levels.",
     "صح. الـ organizations بتتقدم واحدة واحدة ومينفعش تنط levels."
    ],
    [
     "صح. الـ Element 14، وهو الـ corrective &amp; preventive action، بيتعامل مع إننا نلاقي الـ root causes بتاعة المشاكل عشان ماتتكررش (L7, 20 elements of ISO 9000).",
     "الـ Control of non-conforming product (element 13) بيتعامل مع الحاجات المرفوضة اللي اتلاقت خلاص، مش مع الـ root cause اللي بيمنع التكرار.",
     "الـ Audits بتختبر الـ quality system؛ أما الـ root-cause action فده element رقم 14.",
     "الـ Statistical techniques (element 20) معناها استخدام tools زي الـ control charts، مش التعامل مع الـ root cause بتاع الـ defect."
    ],
    [
     "صح. الـ 8 principles بتوع الـ ISO هما:<span class=\"ltr\">customer focus, leadership, involvement of people, process approach, system approach, continuous improvement, factual decisions and supplier relations</span>والـ profit مش منهم (L7).",
     "الـ Customer focus فعلًا واحد من الـ 8 quality management principles بتوع الـ ISO (أول واحد في اللستة).",
     "الـ Factual decision making فعلًا واحد من الـ 8 quality management principles بتوع الـ ISO.",
     "الـ Mutually beneficial supplier relationships فعلًا واحد من الـ 8 principles بتوع الـ ISO (آخر واحد في اللستة)."
    ],
    [
     "الـ ISO 9000 هو الـ quality standard العام اللي فيه 20 element.",
     "دي الـ collection بتاعة الـ IEEE (من 1976)، مش الـ SPICE.",
     "الـ CMM من الـ SEI و Carnegie Mellon، مش من الـ ISO والـ IEC.",
     "صح. الـ SPICE مع الـ <bdi dir=\"ltr\">ISO/IEC&nbsp;15504</bdi>، واتقدم سنة 1993."
    ],
    [
     "الـ ISO 9000 مجموعة quality standards عامة فيها 20 element لأي organization، مش maturity framework.",
     "الـ SPICE مبادرة الـ ISO والـ IEC لتقييم الـ software process، مش الـ maturity framework ده.",
     "صح. الـ CMM (Capability Maturity Model) هو بالظبط الـ framework ده.",
     "الـ DMAIC هي الـ methodology بتاعة الـ Six Sigma، من محاضرة 8."
    ],
    [
     "صح. الـ CMM اتعمل بواسطة الـ Software Engineering Institute (SEI) و Carnegie Mellon University.",
     "مفيش حاجة بالاسم ده في المحاضرة، الـ SEI هو الـ Software Engineering Institute.",
     "الكلمة الأولى غلط، حرف الـ S معناه Software.",
     "ده مش الاختصار اللي في المحاضرة، الـ SEI هو الـ Software Engineering Institute."
    ],
    [
     "هو متصمم أساسًا للـ software development، بس مش ليه بس.",
     "صح. بيتطبق كمان على الـ system engineering والـ project management والـ IT والـ risk management والـ personnel management."
    ],
    [
     "ده اسم الـ Level 1 (Initial).",
     "صح. الشكل كاتب الـ Level 2 على إنه Repeatable (Project Management).",
     "ده اسم الـ Level 3 (Defined).",
     "ده اسم الـ Level 5 (Optimizing)."
    ],
    [
     "السهم ده من الـ Level 1 للـ Level 2.",
     "السهم ده من الـ Level 2 للـ Level 3.",
     "السهم ده من الـ Level 4 للـ Level 5.",
     "صح. الـ Level 3 بيطلع للـ Level 4 عن طريق الـ Process Measurement."
    ],
    [
     "الـ Level 2 فيه plan و track للمشاريع وإدارة الـ suppliers والـ configurations وقياس المشاريع.",
     "الـ Level 3 بيحدد الـ processes وينظمها، ويجمع process data، ويعمل organization-wide training.",
     "صح. الـ Level 4 بيراقب الـ processes بشكل quantitative وبيعمل capability baselines.",
     "الـ Level 5 بيعمل change infrastructure، وينظم التحسينات، ويشيل أسباب الـ defects."
    ],
    [
     "الـ Level 2 تحكم على مستوى المشروع، plan و track للمشاريع وإدارة الـ suppliers والـ configurations.",
     "صح. الـ manage with non-software groups موجود في قايمة الـ Level 3 (Defined) مع الـ organization-wide training والـ process data.",
     "الـ Level 4 بس بيراقب الـ processes بشكل quantitative ويعمل capability baselines.",
     "الـ Level 1 مفيهوش processes مطلوبة أصلًا."
    ],
    [
     "صح. الـ Table 1 كاتب للـ Level 1 إنه no required processes.",
     "الـ Level 1 هو المستوى الـ ad-hoc، والـ Table 1 مش كاتب له أي حاجة مطلوبة."
    ],
    [
     "صح. الـ KPA مجموعة أنشطة مرتبطة بتحقق goals مع بعض، ومثالها الـ delivery planning.",
     "الـ key practices هي الأفعال والـ infrastructure اللي بتدعم الـ KPA، ومثالها الـ delivery schedule الماشي على procedure موثق.",
     "الـ goals بتقيّم الـ practices الأساسية عشان نعرف هل الـ process area اتطبقت بنجاح.",
     "الـ common features بتوضح هل تطبيق الـ KPA ناجح ومستدام."
    ],
    [
     "الـ goals بتقيّم الـ practices الأساسية وبتوضح أهمية الـ process area والغرض منها.",
     "الـ key practices بتحدد الأفعال والـ infrastructure المطلوبين لدعم الـ KPA.",
     "الـ process capability هي قدرة الـ organization تحقق توقعات الـ quality بالـ processes الحالية.",
     "صح. الـ common features هي الخصائص اللي بتوضح هل تطبيق الـ KPA ناجح ومستدام."
    ],
    [
     "الـ commitment هو المتطلبات اللي لازم تتحقق عشان نوصل للـ goals.",
     "صح. الـ ability هي الأنشطة اللي بتخلي الـ organization تقدر تحقق الـ commitments.",
     "الـ measurement معناه إن الأنشطة اللي بتتعمل لازم تتراقب.",
     "الـ verification هي الـ methods اللي بتحدد إزاي نعمل الـ verification."
    ],
    [
     "الوصف ده بتاع aspect تاني.",
     "صح. الـ commitment هو المتطلبات اللي لازم تتحقق عشان نوصل للـ goals، أما الأنشطة اللي بتمكّننا فهي الـ ability."
    ],
    [
     "ده هدف الـ Six Sigma في محاضرة 8.",
     "ده وصف الـ ISO 9000.",
     "صح. إنه بيساعد نجيب funding للمشاريع (زي الـ metadata repository) من الـ 5 فوايد بتوع الـ CMM.",
     "ده وصف الـ SPICE."
    ],
    [
     "صح. كلمة <bdi dir=\"ltr\">isos</bdi> معناها equal، وده بيعكس إنه standard عالمي.",
     "كلمة standard جزء من الاسم الكامل، مش معنى <bdi dir=\"ltr\">isos</bdi>.",
     "الـ quality هي موضوع الـ standard، مش معنى الكلمة.",
     "كلمة international جزء من اسم الـ organization، مش معنى الكلمة اليونانية."
    ],
    [
     "صح. المحاضرة بتقول إن الـ ISO 9000 generic جدًا لأي organization بتقدم products أو services.",
     "هو مش مقصور على شركات الـ software."
    ],
    [
     "الـ element رقم 10 بيعمل inspections عند الاستلام وأثناء الـ process وفي الآخر.",
     "صح. الـ element رقم 11 هو الـ calibration للأجهزة بانتظام.",
     "الـ element رقم 12 بيحدد بوضوح الـ products اللي اتعملها inspection.",
     "الـ element رقم 9 بيستخدم work instructions و quality plans و standards."
    ],
    [
     "الـ element رقم 17 هو عمل audits دورية ومشاركة النتايج، مش الاحتفاظ بالـ records.",
     "الـ element رقم 5 هو التحكم الصارم في إنشاء الـ documents وتعديلها.",
     "الـ element رقم 18 بيحتفظ بـ training records و qualifications للموظفين بس.",
     "صح. الـ element رقم 16 بيحتفظ بـ records للـ audit trails."
    ],
    [
     "الـ process approach بيدير الأنشطة كـ processes عشان نتايج ثابتة.",
     "الـ continuous improvement بيخلي التحسين المستمر هدف دايم.",
     "صح. الـ factual decision making معناه القرارات تتبني على data وتحليل موثوق.",
     "الـ system approach بيظبط الـ processes المترابطة كأنها system واحد."
    ],
    [
     "الصياغة دي خالطة بين مبدأين.",
     "صح. إدارة الأنشطة كـ processes هي الـ process approach، أما الـ system approach فبيظبط الـ processes المترابطة كأنها system واحد."
    ],
    [
     "صح. الـ IEEE شغال في الـ standardization من سنة 1976.",
     "سنة 1993 هي السنة اللي اتقدم فيها الـ SPICE.",
     "السنة دي مش في المحاضرة، سنة الـ IEEE هي 1976.",
     "السنة دي مش في المحاضرة."
    ],
    [
     "الاتجاه معكوس.",
     "صح. التحول بيحصل من standards محلية لـ دولية."
    ],
    [
     "ده هدف الـ Six Sigma.",
     "ده الـ ISO 9000.",
     "ده الـ CMM.",
     "صح. ده الهدف التالت للـ SPICE، مع الـ standard framework للتقييم والـ organizational assessments للـ standards الجديدة."
    ],
    [
     "الـ IEEE هو صاحب الـ Software Engineering Standard Collection، مش الـ SPICE.",
     "صح. الـ SPICE مبادرة مشتركة بين الـ ISO والـ IEC، زي ما الاسم <bdi dir=\"ltr\">ISO/IEC 15504</bdi> بيوضح."
    ],
    [
     "صح. الـ processes الـ unstructured والـ reactive والأهداف اللي مش مضمونة هي وصف الـ Level 1.",
     "الـ Level 2 فيه basic project management بيدي نجاح بيتكرر.",
     "الـ Level 3 فيه processes standard على مستوى الـ organization.",
     "الـ Level 4 بيتحكم في الـ processes إحصائيًا، عكس الـ ad-hoc."
    ],
    [
     "دي نتيجة الـ CMMI appraisal.",
     "الـ sigma levels تبع الـ Six Sigma <bdi dir=\"ltr\">(L8)</bdi>.",
     "صح. الـ certification body المعتمدة بتعمل audit ونتيجته binary.",
     "الـ function pairs تبع اختبار الـ OOP <bdi dir=\"ltr\">(L4)</bdi>."
    ],
    [
     "صح. بعدها الـ CMMI محتاج re-appraisal؛ والـ ISO 9001 عليه كمان audit كل سنة.",
     "الـ ISO 9001 لأي مجال؛ والـ CMMI هو اللي مركز على software وIT وdefense وaerospace.",
     "الـ SEI في Carnegie Mellon هي اللي عملت الـ CMMI.",
     "العكس: الـ CMMI تكلفته عالية ومحتاج موارد كتير."
    ]
   ]
  },
  "8": {
   "notes": [
    {
     "h": "مقدمة وتعريفات",
     "pts": [
      "الـ Six Sigma من أشهر مفاهيم الإدارة في الـ <b>total quality management</b>. ظهر في <b>أواخر السبعينات وأوائل التمانينات</b> وبقى مشهور لما شركات عالمية كبيرة اعتمدته.",
      "الـ Six Sigma بيخلي الشركات تتجنب أعلى نسبة ممكنة من الـ errors <b>في كل أنشطتها</b> وتقلل الـ quality defects على قد ما تقدر. برامج الـ quality control اتصممت عشان تركز على تصليح الـ defects بتاعة الـ <b>design والـ industrial والـ commercial</b>.",
      "الـ <b>Standard deviation (σ)</b> هو <b>statistical method ومؤشر</b> بيتستخدم عشان يوصف الانحراف أو الـ variance أو التشتت أو عدم التماثل في process معينة بالنسبة للأهداف المطلوبة. σ = الجذر التربيعي للـ variance.",
      "الـ 6 Sigma هو <b>systematic method</b> بيستخدم تجميع معلومات مهمة جدًا وتحليل إحصائي عشان يحدد مصادر الـ errors وطرق التخلص منها. الـ 6 Sigma بيركز على قياسات الأداء مع التحليل الإحصائي للـ errors <b>الموجودة في برامج الـ quality</b>.",
      "هو <b>statistical management system</b> بيركز على رضا العميل، وتقليل الهدر (waste)، وتحسين الـ quality، وتحسين الأداء المالي والزمني.",
      "بيقلل الـ process variation لحد ما النتيجة تبقى <b>3.4 defects لكل مليون</b> sample (opportunity) أو أقل. الهدف هو <b>zero defects</b> (مكتوبة <bdi dir=\"ltr\">\"zero default\"</bdi> على الـ slide)، يعني نقدم للعملاء product من غير أي defects."
     ]
    },
    {
     "h": "الـ Normal distribution (الشكل)",
     "pts": [
      "الشكل (<b>Normal Distribution - Gaussian Curve</b>): منحنى على شكل جرس، مركزه عند 0 (خط رأسي في النص)، والمحور الأفقي متعلّم من <bdi dir=\"ltr\">-6σ</bdi> لحد <bdi dir=\"ltr\">+6σ</bdi>؛ والـ σ الواحدة متعلّمة على إنها المسافة من خط النص لحد <bdi dir=\"ltr\">+1σ</bdi>، ومكتوب جنبها:<span class=\"ltr\"><b>Sigma = σ = Deviation (Square root of variance)</b></span>وتحت المنحنى فيه أسهم بتوضح نسبة القيم اللي بين <bdi dir=\"ltr\">±1σ, ±2σ … ±6σ</bdi>، والنتيجة بالـ ppm اللي برا الـ spec (الجدول اللي تحت)."
     ],
     "figH": {
      "qa-sigma-curve": "جرّب: الـ normal curve من <bdi>±1σ</bdi> لحد <bdi>±6σ</bdi>، وكل واحد بيسمح بكام defect في المليون"
     }
    },
    {
     "h": "الـ 3.4 مقابل الـ 0.002 ppm",
     "pts": [
      "الشكل بيوضح المنحنى وهو في النص (centred): الـ <bdi dir=\"ltr\">±6σ</bdi> بتسيب 0.002 ppm بس بره. أما الرقم المشهور <b>3.4 defects per million</b> فجاي من إننا بنسمح للـ process mean إنه <b>يزحف 1.5σ (drift)</b> على المدى الطويل، فيبقى من ناحية واحدة:<span class=\"ltr\">6 − 1.5 = 4.5σ</span>النقطة الأخيرة دي معلومة عامة عن الـ Six Sigma، مش موجودة على الـ slide.",
      "الـ <b>Background formula</b> (مش على الـ slides، مفيدة لو اتسألت):<span class=\"ltr\">DPMO = defects ÷ (units × opportunities per unit) × 1,000,000</span>مثال: 25 defects في 500 unit، وكل واحدة فيها 10 opportunities:<span class=\"ltr\">25 ÷ 5,000 × 10⁶ = <b>5,000 DPMO</b></span>يعني الـ yield بيبقى 99.5%، أو حوالي 4.1σ مع الـ shift بتاع 1.5σ. وعند 6σ، الـ DPMO بيبقى 3.4."
     ]
    },
    {
     "h": "الـ DMAIC methodology",
     "pts": [
      "<b>الـ 6 Sigma Objective</b>: الـ methodology بتاعة الـ 6 Sigma هي <b>DMAIC</b>، يعني Define و Measure و Analyze و Improve و Control.",
      "حرف الـ <b>D – Define</b>: نحدد إيه اللي محتاج <b>يتحسن ويتطور في شغل الـ organization وأنشطتها</b> عن طريق إننا نحدد بدقة المشاكل <b>اللي بتعطّل التحسين ده</b>. الـ problem statement المفروض يشمل <b>مستوى (level)</b> المشكلة، و<b>مكانها (location)</b>، و<b>تأثيرها المالي (financial impact)</b>. وكمان <b>نكوّن team</b> يحل المشكلة.",
      "حرف الـ <b>M – Measure</b>: بتركز أساسًا على إننا نخطط وننفذ قياس الأداء مقارنة بمتطلبات العملاء وتوقعاتهم، على أساس مجموعة criteria لقياس الـ defects عن طريق الـ statistical control بـ <b>أدوات علمية وإحصائية مختلفة (6 σ)</b>.",
      "حرف الـ <b>A – Analyze</b>: نحلل الـ data اللي اتجمعت بهدف إننا نحدد الـ <b>root causes</b> لكل المشاكل <b>والعوائق اللي قدام التحسين</b>، عن طريق إننا نحلل سلسلة أسباب الفشل، وبعدين نرتبها حسب تأثيرها، ونصنفها، وبعدين نتحكم فيها وندير.",
      "حرف الـ <b>I – Improve</b>: بيحصل تغيير في الـ processes عشان نضمن التخلص من الـ product defects والتكلفة الزيادة والهدر (waste) وغيرهم، <b>وده بيأكد إن احتياجات العميل وتوقعاته متحددة بدقة</b>. ندرس أسباب الفشل، نلاقي لها حلول، <b>نجرب الحلول دي على sample</b> من المنتجات، <b>نحدد النتايج</b>، ونعمل التصحيحات اللازمة.",
      "حرف الـ <b>C – Control</b>: نركز على مراقبة كل الـ processes دي ومنبطلش، <b>لأن دايمًا فيه حاجات محتاجة تتحسن</b>. ولازم ناخد في اعتبارنا:<br>• نقيس معايير الأداء باستمرار<br>• نعمل عمليات القياس<br>• ونصحح أي انحرافات، لو لقيناها، في الوقت المحدد."
     ],
     "figH": {
      "qa-dmaic": "خطوات الـ DMAIC واحدة واحدة: <span class=\"ltr\">Define, Measure, Analyze, Improve, Control</span>"
     }
    },
    {
     "h": "الـ DMADV methodology",
     "pts": [
      "الـ slide كمان بتعرض الـ <b>DMADV</b> (Define و Measure و Analyze و Design و Verify). ‡ (مش في الـ slides) الـ DMADV بيتستخدم لتصميم <bdi dir=\"ltr\">processes/products</bdi> <b>جديدة</b>؛ أما الـ DMAIC فبيحسّن الـ processes <b>الموجودة</b>.",
      "الشكل (DMADV Methodology): خمس أسهم مقوسة عاملين دورة حوالين دايرة في النص مكتوب فيها <bdi dir=\"ltr\">\"DMADV\"</bdi>، والدورة هي:<span class=\"ltr\"><b>Define</b> → <b>Measure</b> → <b>Analyze</b> → <b>Design</b> → <b>Verify</b> →</span>وبعدها الدورة بترجع لـ Define تاني. الشكل ده مغطي جزء من شكل DMAIC وراه، والظاهر منه مكتوب <bdi dir=\"ltr\">\"Control: Maint… soluti…\"</bdi> و <bdi dir=\"ltr\">\"Improve: Implement … the solution\"</bdi>."
     ],
     "figH": {
      "qa-dmadv": "دورة الـ DMADV: <span class=\"ltr\">Define, Measure, Analyze, Design, Verify</span>"
     }
    },
    {
     "h": "الـ Principles ومراحل التطبيق",
     "pts": [
      "<b>الـ Principles</b>:<br>• التركيز على العملاء<br>• قرارات مبنية على حقايق و data دقيقة<br>• التركيز على العمليات والأنشطة الداخلية<br>• إدارة فعالة مبنية على التخطيط المسبق<br>• الـ teamwork التعاوني ونتجنب المنافسة <b>عشان نحقق الـ goals المطلوبة</b>.",
      "<b>مراحل التطبيق</b>:<br>(1) نحدد ونختار المشاريع المهمة <b>اللي هنطبق عليها الـ Six Sigma methodology</b><br>(2) نخصص موظفين الـ organization <b>اللي عندهم خبرة كويسة</b> لمهام التحسين<br>(3) نجهز document مكتوب عن المشكلة أو المشروع، <b>فيه كل حاجة ليها علاقة بالمشروع</b>، وأسباب اختياره، وأهدافه، والـ scope بتاعه<br>(4) الـ training على <b>المتطلبات الخاصة بالـ Six Sigma</b>، زي القياس، والتحليل، وإعادة تصميم الـ process، والتخطيط، وحل المشاكل<br>(5) <b>ننفذ الـ process</b>، ونقدم حلول عملية ونطبقها<br>(6) نقدم الحلول."
     ]
    },
    {
     "h": "حالة عملية: حالات الرسوب في الشهادة الإعدادية",
     "pts": [
      "عنوان جدول الـ slide هو:<span class=\"ltr\"><b>Six Sigma for failure cases in the preparatory certificate</b></span>(عناوين الأعمدة على الـ slide بالعربي: المواد، المتوسط الحسابي، الإنحراف المعياري؛ وصف المؤشر الكلي مكتوب bold).",
      "جدول فيه 10 مواد (<bdi dir=\"ltr\">X1–X10</bdi>) بيدي لكل مادة الـ mean والـ standard deviation وقيمة <bdi dir=\"ltr\">\"Six sigma\"</bdi>. عمود الـ Six Sigma هو <b><bdi dir=\"ltr\">6 × standard deviation</bdi></b>، مثلًا:<span class=\"ltr\">X1: 6 × 1.22 = 7.32</span><span class=\"ltr\">X2: 6 × 0.98 = 5.88</span>والإجمالي:<span class=\"ltr\">6 × 1.07 = 6.42</span>(الـ mean الإجمالي 2.99).",
      "تطبيق الـ Six Sigma methodology، واللي ممكن نلخصه كده:<br>• الـ <b>Define</b>: نحدد الأسباب دي؛<br>• بعدين <b>Measure</b>: نقيس تأثير حجم الأسباب دي؛<br>• بعدين <b>Analyze</b>: المصادر والعناصر وغيرها؛<br>• بعدين <b>Improve</b>: <b>نطلّع حلول مناسبة من خلال الخطوات اللي قبلها (DMAIC)</b>، وده مفيد إنه يقلل حالات الرسوب وبالتالي يحسّن ويزود مستوى النجاح؛<br>• وفي الآخر <b>Control</b>: <b>نراقب عمليات التحسين باستمرار</b>."
     ],
     "figH": {
      "qa-sigma-case": "الـ Six sigma بتساوي <bdi>6 × standard deviation</bdi> لكل مادة"
     }
    },
    {
     "h": "الـ Six Sigma belts (مستويات الـ certification)",
     "pts": [
      "الشكل (<b>Levels of Six Sigma Certification</b>): راجل شايل شنطة طالع على سلم ناحية target فيه سهم في النص. الدرجات من تحت لفوق:<br>• الدرجة الأولى (Step 1) هي <b>White Belt</b><br>• الدرجة التانية (Step 2) هي <b>Yellow Belt</b><br>• الدرجة التالتة (Step 3) هي <b>Green Belt</b><br>• الدرجة الرابعة (Step 4) هي <b>Black Belt</b><br>• الدرجة الخامسة (Step 5) هي <b>Master Black Belt</b> (آخر درجة، جنب الـ target)."
     ],
     "figH": {
      "qa-belts": "مستويات الـ Six Sigma certification الخمسة من الـ White Belt لحد الـ Master Black Belt"
     }
    },
    {
     "h": "الـ Six Sigma tools and techniques",
     "pts": [
      "• الـ <b>5S</b><br>• الـ <b>Seven Wastes</b><br>• الـ <b>Value stream mapping</b><br>• الـ <b>Visual workspace</b><br>• الـ <b>Voice of Customer (VOC)</b><br>• الـ <b>Kaizen</b><br>• الـ <b>Kanban</b><br>• الـ <b>Regression analysis</b>"
     ]
    }
   ],
   "cards": [
    "يعني 3.4 defects لكل مليون opportunity أو أقل (الهدف: zero defects).",
    "الـ Standard deviation بيساوي الجذر التربيعي للـ variance.",
    "أواخر السبعينات وأوائل التمانينات.",
    "الـ Define و Measure و Analyze و Improve و Control.",
    "الـ Define و Measure و Analyze و Design و Verify (‡ مش في الـ slides: للتصميمات الجديدة).",
    "تحديد المشكلة بدقة (الـ level، الـ location، الـ financial impact) وتكوين team.",
    "نلاقي الـ root causes، نرتبها حسب التأثير، نصنفها، ونتحكم فيها.",
    "نغير الـ processes؛ نجرب الحلول على sample من المنتجات؛ ونصحح.",
    "نقيس الأداء باستمرار، نعمل القياس، ونصحح الانحرافات في وقتها.",
    "نسبة 99.73% (2,700 ppm بره الـ spec).",
    "كل الموظفين.",
    "الموظفين التنفيذيين (executive employees).",
    "الإدارة الوسطى والعليا (middle and senior management).",
    "الإدارة العليا (senior management).",
    "القانون:<span class=\"ltr\">Defects ÷ (units × opportunities) × 1,000,000</span>"
   ],
   "qa": [
    "الـ Six Sigma هو statistical management methodology بيقلل الـ process variation لـ 3.4 defects لكل مليون أو أقل، وهدفه zero defects ورضا العميل. بيستخدم الـ DMAIC:<br>• الـ <b>Define</b>: نحدد المشكلة (الـ level، الـ location، الـ financial impact) ونكوّن team.<br>• الـ <b>Measure</b>: نقيس الأداء مقارنة بمتطلبات العملاء بـ statistical tools.<br>• الـ <b>Analyze</b>: نحلل الـ data عشان نلاقي الـ root causes ونرتبها.<br>• الـ <b>Improve</b>: نحسّن الـ processes ونجرب الحلول على sample.<br>• الـ <b>Control</b>: بالمتابعة المستمرة وتصحيح الانحرافات.",
    "التركيز على العملاء؛ قرارات مبنية على حقايق و data دقيقة؛ التركيز على العمليات الداخلية؛ إدارة فعالة مبنية على التخطيط المسبق؛ teamwork تعاوني من غير منافسة.",
    "الـ Yellow: كل الموظفين. الـ Green: الموظفين التنفيذيين. الـ Black: الإدارة الوسطى والعليا. الـ Master Black: الإدارة العليا. (والشكل كمان بيبدأ بـ White Belt.)",
    "الحساب:<span class=\"ltr\">DPMO = 25 / (500 x 10) x 1,000,000</span><span class=\"ltr\">= 25 / 5,000 x 1,000,000 = 5,000 DPMO</span>يعني حوالي 4.1 sigma. ده تمرين background، مش على الـ slides."
   ],
   "quiz": [
    [
     "صح. <bdi dir=\"ltr\">«Six Sigma reduces process variation… The aim of six sigma is to reach zero default»</bdi>.",
     "الـ SPICE (<bdi dir=\"ltr\">ISO/IEC&nbsp;15504</bdi>) ده standard لتقييم الـ software process (L7)؛ مش هدفه إنه يقلل الـ variation لحد zero defects.",
     "الـ CMM ده maturity framework من خمس levels لتقييم وتحسين الـ development process (L7)، مش method لتقليل الـ variation.",
     "الـ ISO 9000 ده مجموعة generic من 20 quality element لازم يتوثقوا (L7)؛ أما تقليل الـ process variation لحد zero defects فده الـ Six Sigma."
    ],
    [
     "الـ target بتاع الـ Six Sigma هو 3.4 defects لكل <b>مليون</b> opportunity؛ والـ 3.4 لكل ألف معناها أسوأ بألف مرة.",
     "صح. الـ Six Sigma بيقلل الـ process variation لحد ما النتيجة تبقى 3.4 defects لكل مليون sample (opportunity) أو أقل، والهدف zero defects (L8, Definitions).",
     "الـ 2,700 ppm دي النسبة اللي بره الـ ±3σ في شكل الـ normal distribution، وده أعلى بكتير من الـ target بتاع الـ Six Sigma (3.4 لكل مليون).",
     "الـ 68.27% دي نسبة القيم اللي جوه الـ ±1σ في شكل الـ normal distribution، مش defect rate أصلًا."
    ],
    [
     "الـ M والـ A بس اللي صح؛ الـ D معناها Define (مش Design)، والـ I معناها Improve (مش Implement)، والـ C معناها Control (مش Check).",
     "صح. الـ DMAIC اختصار لـ Define و Measure و Analyze و Improve و Control، ودي طريقة الـ Six Sigma (‡ لتحسين الـ processes الموجودة، مش في الـ slides) (L8, DMAIC).",
     "الـ D والـ C بس اللي صح؛ الـ M معناها Measure (مش Manage)، والـ A معناها Analyze (مش Audit)، والـ I معناها Improve (مش Inspect).",
     "الـ D معناها Define (مش Develop) والـ C معناها Control (مش Close)؛ وخلي بالك إن آخر phase في الـ Six Sigma عمرها ما بتوقف المراقبة، فمش ممكن تبقى <bdi dir=\"ltr\">«close»</bdi>."
    ],
    [
     "صح. في الـ Define بنحدد المشكلة بالظبط: مستواها ومكانها وتأثيرها المالي، وبنكوّن team يحلها (L8, DMAIC).",
     "الـ Measure بيخطط وينفذ قياس الأداء.",
     "الـ Analyze بيدرس الـ data عشان يلاقي الـ root causes ويرتبها؛ أما تحديد المشكلة وتكوين الـ team فبيحصلوا قبل كده، في الـ Define.",
     "الـ Control هي آخر phase: مراقبة مستمرة وتصحيح الـ deviations بعد الـ improvement، مش تكوين الـ team."
    ],
    [
     "الـ Measure بيخطط وينفذ قياس الأداء مقارنةً بـ requirements العميل؛ لسه مفيش حلول اتلاقت أصلًا، فما بالك نختبرها.",
     "الـ Analyze بيلاقي الـ root causes بتاعة المشاكل ويرتبها؛ إننا نلاقي حلول ونجربها على sample ده بييجي في الـ Improve.",
     "صح. الـ Improve بيغيّر الـ processes عشان يشيل الـ defects والـ waste: ندرس أسباب الفشل، نلاقي حلول، نجربها على sample من المنتجات، نشوف النتايج ونصحح (L8, DMAIC).",
     "الـ Define بيحدد المشكلة (مستواها ومكانها وتأثيرها المالي) وبيكوّن الـ team؛ لسه مفيش حلول عشان نختبرها."
    ],
    [
     "الـ 68.27% دي اللي جوه الـ ±1σ (و 317,300 ppm بره)، مش الـ ±3σ.",
     "الـ 95.45% دي اللي جوه الـ ±2σ (و 45,500 ppm بره)، مش الـ ±3σ.",
     "صح. شكل الـ normal distribution بيقول إن 99.73% جوه الـ ±3σ، فبيفضل 2,700 ppm بره الـ spec (L8, Normal distribution).",
     "الـ 99.9937% دي اللي جوه الـ ±4σ (و 63 ppm بره)، يعني خطوة بعد الـ ±3σ."
    ],
    [
     "كل الموظفين بياخدوا الـ Yellow Belt؛ الـ Green Belt للموظفين التنفيذيين (executive employees) (L8, Belts).",
     "صح. في جدول الـ belts الـ Green Belt بيتطبق على الـ executive employees؛ والـ Yellow لكل الموظفين، والـ Black للـ middle والـ senior management (L8, Belts).",
     "الـ middle والـ senior management بياخدوا الـ Black Belt، وده مستوى فوق الـ Green Belt.",
     "الـ senior management بس بياخدوا الـ Master Black Belt، وده أعلى belt؛ أما الـ Green Belt فللـ executive employees."
    ],
    [
     "الـ Kaizen (تحسينات صغيرة مستمرة) <b>موجود</b> فعلًا في list الـ tools والـ techniques بتاعة الـ Six Sigma في المحاضرة.",
     "الـ Voice of Customer (VOC) <b>موجود</b> فعلًا في list الـ tools بتاعة الـ Six Sigma، جنب الـ 5S والـ Kaizen.",
     "صح. ده software metric (L6)، مش Six Sigma tool.",
     "الـ Value stream mapping <b>موجود</b> فعلًا في list الـ tools والـ techniques بتاعة الـ Six Sigma في المحاضرة."
    ],
    [
     "الـ 0.98 ده الـ σ نفسه؛ وعمود الـ Six Sigma في الجدول:<span class=\"ltr\">6 × σ = 6 × 0.98 = 5.88</span>",
     "صح. عمود الـ Six Sigma في الـ case study هو 6 × الـ standard deviation، يعني:<span class=\"ltr\">6 × 0.98 = 5.88</span>زي الـ X1 في (<bdi dir=\"ltr\">L8,&nbsp;Case&nbsp;study</bdi>) اللي قيمته:<span class=\"ltr\">X1: 6 × 1.22 = 7.32</span>",
     "الـ 6.98 جاية من:<span class=\"ltr\">6.98 = 6 + 0.98</span>يعني جمعت بدل ما تضرب؛ والصح:<span class=\"ltr\">Six Sigma = 6 × 0.98 = 5.88</span>",
     "الـ 2.94 جاية من:<span class=\"ltr\">2.94 = 3 × 0.98</span>وده three sigma؛ الجدول بيستخدم six، يعني:<span class=\"ltr\">6 × 0.98 = 5.88</span>"
    ],
    [
     "نسيت الـ 10 opportunities لكل unit (<bdi dir=\"ltr\">25/500&nbsp;×&nbsp;10⁶</bdi>).",
     "صح. الحساب:<span class=\"ltr\">DPMO = defects ÷ (units × opportunities) × 10⁶ = 25 ÷ (500 × 10) × 10⁶ = 25 ÷ 5,000 × 10⁶ = 5,000</span>والمصدر هو (L8 notes, background formula).",
     "الـ 500 أصغر من الإجابة بعشر مرات (زي لو ضربت في 10⁵ بدل 10⁶)، والصح:<span class=\"ltr\">25 ÷ 5,000 × 1,000,000 = 5,000</span>",
     "الـ 3.4 ده الـ target DPMO بتاع الـ Six Sigma، مش قيمة الـ process دي؛ الحساب:<span class=\"ltr\">25 ÷ 5,000 × 10⁶ = 5,000</span>"
    ],
    [
     "الـ principle هو الـ teamwork التعاوني، وإننا نتجنب المنافسة.",
     "صح. الـ principles بتاعة الـ Six Sigma: التركيز على العملاء، قرارات مبنية على حقائق و data دقيقة، التركيز على العمليات الداخلية، التخطيط المسبق، والـ teamwork التعاوني (L8, Principles).",
     "الحدس (intuition) عكس الـ principle بالظبط: قرارات الـ Six Sigma لازم تكون مبنية على حقائق و data دقيقة.",
     "التركيز على العملاء هو أول principle في الـ Six Sigma، والطريقة كلها هدفها رضا العميل."
    ],
    [
     "الـ Measure بيقيس الأداء قصاد متطلبات العميل بأدوات إحصائية، قبل ما يبقى فيه حل <bdi dir=\"ltr\">(L8)</bdi>.",
     "صح. المحاضرة 8: «C – Control: ركّز على مراقبة كل العمليات دي ومتوقفش»: قيس الأداء باستمرار وصلّح أي انحراف. والملخص بيكررها: «وأخيرًا Control: راقب عمليات التحسين باستمرار» <bdi dir=\"ltr\">(L8)</bdi>.",
     "الـ Improve بيلاقي الحلول ويجربها ويطبقها؛ والـ Control هو اللي بيحافظ عليها <bdi dir=\"ltr\">(L8)</bdi>.",
     "الـ Define بيحدد المشكلة (مستواها ومكانها وأثرها المالي) ويكوّن الفريق <bdi dir=\"ltr\">(L8)</bdi>.",
     "الـ Analyze بيدور على الـ root causes من البيانات اللي اتجمعت <bdi dir=\"ltr\">(L8)</bdi>."
    ],
    [
     "التباين بيعمل rework وتأخير، فبيطوّل الـ cycle time مش بيقصّره (معلومة Lean عامة).",
     "صح. المحاضرة 8: الـ Six Sigma بيركّز على رضا العميل و«بيقلل الـ process variation لحد ما النتيجة تبقى 3.4 عيب في المليون». تباين أكتر يعني نتايج أكتر برا حدود العميل، يعني عيوب أكتر وفشل أكتر في تلبية المتطلبات؛ وجدول الـ normal curve في السلايد بيوضح إن كل ما الانتشار يزيد، الـ ppm برا الـ spec بيزيد <bdi dir=\"ltr\">(L8)</bdi>.",
     "الـ 8 wastes (TIMWOODS) هما transportation وinventory وmotion وwaiting وoverproduction وover-processing وdefects وunderutilized skills (L10)؛ والـ variation هو اللي الـ Six Sigma بيقلله.",
     "المحاضرة 8 بتقول إن الـ Six Sigma بيستهدف الأخطاء «في كل الأنشطة»: design وindustrial وcommercial."
    ],
    [
     "الـ Control آخر مرحلة وبيراقب الحل عشان يفضل ثابت <bdi dir=\"ltr\">(L8)</bdi>.",
     "الـ Define بيوصف المشكلة (مستواها ومكانها وأثرها المالي) ويكوّن الفريق؛ والـ Measure هو اللي بيحط لها أرقام <bdi dir=\"ltr\">(L8)</bdi>.",
     "صح. المحاضرة 8: الـ Measure هو «تخطيط وتنفيذ قياس الأداء قصاد متطلبات وتوقعات العملاء»، وقياس العيوب بأدوات إحصائية. إنك تقيس الأداء الحالي قبل ما تغيّر حاجة ده الـ baseline، واللي بتقارن بيه التحسينات بعدين <bdi dir=\"ltr\">(L8)</bdi>.",
     "الـ Improve بيلاقي الحلول ويجربها، وبتتقيّم قصاد الـ baseline بتاع الـ Measure <bdi dir=\"ltr\">(L8)</bdi>.",
     "الـ Analyze بيدور على الـ root causes من بيانات الـ Measure <bdi dir=\"ltr\">(L8)</bdi>."
    ],
    [
     "صح. المحاضرة 8: الـ Six Sigma بيقلل التباين لحد 3.4 عيب في المليون. <bdi dir=\"ltr\">3.4 / 1,000,000 = 0.00034%</bdi> معيب، فـ <bdi dir=\"ltr\">100% − 0.00034% = 99.99966%</bdi> من غير عيوب. (الـ <bdi dir=\"ltr\">±6σ = 99.9999998%</bdi> في السلايد لـ process متمركزة تمامًا؛ والـ 3.4 في المليون بتسمح بانحراف <bdi dir=\"ltr\">1.5σ</bdi>.)",
     "حوالي 9,000 عيب في المليون، تقريبًا 3.9 sigma.",
     "حوالي 2,000 عيب في المليون، تقريبًا 4.4 sigma.",
     "حوالي 9,500 عيب في المليون، تقريبًا 3.8 sigma."
    ]
   ],
   "extra": [
    [
     "الـ 317,300 ppm دول اللي بره الـ ±1σ (68.27% جوه)، مش الـ ±2σ.",
     "الـ 2,700 ppm دول اللي بره الـ ±3σ (99.73% جوه)، مش الـ ±2σ.",
     "صح. الـ ±2σ بتغطي 95.45%، وبتسيب 45,500 ppm بره.",
     "الـ 63 ppm دول اللي بره الـ ±4σ (99.9937% جوه)، مش الـ ±2σ."
    ],
    [
     "ده بيضرب الـ variance في 6 بدل الـ σ.",
     "صح. الحساب:<span class=\"ltr\">σ = √variance = √0.25 = 0.5</span>وقيمة الـ Six Sigma في الـ case study (<bdi dir=\"ltr\">L8,&nbsp;Case&nbsp;study</bdi>) هي:<span class=\"ltr\">6 × σ = 6 × 0.5 = 3</span>",
     "الـ 0.5 جاية من <bdi dir=\"ltr\">√0.25</bdi> وده الـ σ نفسه؛ وقيمة الـ Six Sigma هي:<span class=\"ltr\">6 × 0.5 = 3</span>",
     "الـ 6.25 جاية من:<span class=\"ltr\">6.25 = 6 + 0.25</span>يعني جمعت 6 على الـ variance؛ الصح تاخد:<span class=\"ltr\">σ = √0.25 = 0.5</span>وبعدين:<span class=\"ltr\">6 × 0.5 = 3</span>"
    ],
    [
     "الـ Define بيحدد المشكلة (الـ level، الـ location، الـ financial impact) وبيكوّن الـ team.",
     "الـ Improve بيغير الـ processes وبيجرب الحلول على sample.",
     "صح. الـ Analyze بيلاقي الـ root causes، ويرتبها حسب التأثير، ويصنفها.",
     "الـ Control بيفضل يراقب ويصحح الانحرافات."
    ],
    [
     "صح. الـ Control معناه متابعة مستمرة وتصحيح الانحرافات.",
     "الـ Measure بيخطط وينفذ قياس الأداء مقارنة بمتطلبات العملاء قبل التحسين.",
     "الـ Analyze بيلاقي الـ root causes بتاعة المشاكل ويرتبها قبل الـ improvement؛ أما المراقبة المستمرة بعد الـ improvement فدي الـ Control.",
     "الـ Define بيحدد المشكلة وبيكوّن الـ team."
    ],
    [
     "الـ DMAIC (Define و Measure و Analyze و Improve و Control) بيحسّن الـ processes <b>الموجودة</b>؛ أما الـ design الجديد فبيستخدم الـ DMADV (‡ مش في الـ slides).",
     "الـ ISO 9000 ده quality standard، مش Six Sigma approach.",
     "الـ CMM ده maturity model، مش Six Sigma approach.",
     "صح. الـ DMADV لتصميم <bdi dir=\"ltr\">processes/products</bdi> جديدة (‡ مش في الـ slides؛ الـ slide بتعرض دورة الـ DMADV بس)."
    ],
    [
     "بدري قوي؛ المحاضرة بتقول أواخر السبعينات وأوائل التمانينات.",
     "صح. المحاضرة بتقول إن الـ Six Sigma ظهر في أواخر السبعينات وأوائل التمانينات، وانتشر لما شركات عالمية كبيرة اعتمدته (L8, Introduction).",
     "الـ 1993 هي السنة اللي اتقدم فيها الـ SPICE (L7)؛ الـ Six Sigma ظهر في أواخر السبعينات وأوائل التمانينات.",
     "متأخر قوي؛ ده كان مشهور مع الشركات العالمية الكبيرة من قبلها بكتير."
    ],
    [
     "الـ Yellow Belt لكل الموظفين، مش مخصوص للـ middle والـ senior management.",
     "صح. في جدول الـ belts الـ Black Belt بيتطبق على الـ middle والـ senior management؛ والـ Master Black Belt للـ senior management بس (L8, Belts).",
     "الـ Green Belt للـ executive employees، وده مستوى تحت الـ Black Belt.",
     "الـ White Belt هو step 1، مستوى البداية في شكل الـ certification، مش للـ middle والـ senior management."
    ],
    [
     "التدريب على الـ measurement والـ analysis والـ process redesign ده phase 4، بعد ما المشاريع تتختار والموظفين يتعينوا والمشكلة تتوثق.",
     "تطبيق الحلول العملية ده phase 5، قرب الآخر، قبل تقديم الحلول على طول (phase 6).",
     "تجهيز document مكتوب للمشكلة (الأسباب والأهداف والـ scope) ده phase 3، بعد اختيار المشاريع وتعيين الموظفين.",
     "صح. مراحل التطبيق:<br>(1) نحدد ونختار المشاريع المهمة<br>(2) نعيّن موظفين عندهم خبرة<br>(3) نوثّق المشكلة<br>(4) تدريب<br>(5) تطبيق<br>(6) تقديم (L8)."
    ],
    [
     "صح. الـ ±6σ بتغطي 99.9999998%، وبتسيب 0.002 ppm بره في الشكل.",
     "الشكل بيقول إن 99.9999998% جوه الـ ±6σ، يعني 0.002 ppm بره."
    ],
    [
     "صح. الترتيب:<br>(1) الـ <b>Define</b>: نحدد الأسباب.<br>(2) الـ <b>Measure</b>: نقيس تأثيرها.<br>(3) الـ <b>Analyze</b>: نحلل المصادر.<br>(4) الـ <b>Improve</b>.<br>(5) الـ <b>Control</b>.",
     "في الـ case study الـ Define بيحدد أسباب الرسوب؛ أما قياس حجم تأثيرها فده الخطوة اللي بعدها، الـ Measure.",
     "الـ Improve بيطلّع حلول لأسباب الرسوب؛ وده بييجي بعد ما تأثيرها يتقاس ومصادرها تتحلل.",
     "الـ Control هو آخر خطوة، المتابعة المستمرة بعد تطبيق الحلول، مش قياس تأثير الأسباب."
    ],
    [
     "صح. المحاضرة بتبدأ بإن الـ Six Sigma من أشهر مفاهيم الـ total quality management.",
     "الـ capability maturity فكرة الـ CMM في محاضرة 7.",
     "الـ software process assessment هو اللي الـ SPICE بيعمله standard.",
     "المحاضرة مش بتصنف الـ Six Sigma كده."
    ],
    [
     "الـ CMM هو maturity framework من خمس levels.",
     "الـ SPICE هو methodology standard لتقييم الـ software process.",
     "الـ ISO 9000 مجموعة quality standards عامة فيها 20 element.",
     "صح. المحاضرة بتعرّف الـ Six Sigma على إنه الـ statistical management system ده."
    ],
    [
     "العلاقة معكوسة.",
     "صح. الـ σ هي الجذر التربيعي للـ variance، يعني الـ variance هي مربع الـ σ."
    ],
    [
     "ده ناتج ضرب الـ variance في 6 من غير ما ناخد الجذر الأول.",
     "صح. نطلّع الـ σ وبعدين نضرب في 6:<span class=\"ltr\">σ = √0.81 = 0.9 → 6 × 0.9 = 5.4</span>",
     "ده الـ σ بس، لسه لازم نضربه في 6.",
     "ده جمع 6 على الـ variance بدل ما نضرب الـ σ في 6."
    ],
    [
     "ده ضرب في 5، والقاعدة بتضرب في 6.",
     "ده جمع 6 على الـ SD بدل الضرب.",
     "صح. نضرب الـ SD في 6:<span class=\"ltr\">6 × 1.15 = 6.90</span>",
     "ده الـ standard deviation نفسه بس."
    ],
    [
     "الـ X1 قيمته أقل من الـ X7:<span class=\"ltr\">6 × 1.22 = 7.32</span>",
     "الـ X5 قيمته أقل من الـ X7:<span class=\"ltr\">6 × 1.17 = 7.02</span>",
     "صح. الـ X7 عنده أكبر SD، فقيمته هي الأكبر:<span class=\"ltr\">6 × 1.27 = 7.62</span>",
     "الـ X9 عنده أصغر SD، فقيمته هي الأصغر:<span class=\"ltr\">6 × 0.91 = 5.46</span>"
    ],
    [
     "صح. نقسم على 6 (وده الـ X3):<span class=\"ltr\">SD = 6.24 ÷ 6 = 1.04</span>",
     "ده طرح 5 بدل القسمة على 6.",
     "ده طرح 6 بدل القسمة على 6.",
     "ده قسمة على 2 بدل 6."
    ],
    [
     "صح. صف المؤشر الكلي فيه mean قيمته 2.99 و SD قيمته 1.07، والحساب:<span class=\"ltr\">6 × 1.07 = 6.42</span>",
     "التلات أرقام مطابقين لصف المؤشر الكلي."
    ],
    [
     "الـ 2,700 ppm دول بره الـ <bdi dir=\"ltr\">±3σ</bdi>.",
     "صح. الـ <bdi dir=\"ltr\">±4σ</bdi> جواها 99.9937% وبره منها 63 ppm.",
     "الـ 0.57 ppm دول بره الـ <bdi dir=\"ltr\">±5σ</bdi>.",
     "الـ 45,500 ppm دول بره الـ <bdi dir=\"ltr\">±2σ</bdi>."
    ],
    [
     "صح. ده صف الـ <bdi dir=\"ltr\">±3σ</bdi> والحساب:<span class=\"ltr\">(100 − 99.73)% = 0.27% → 0.27 × 10,000 = 2,700 ppm</span>",
     "ده ضرب في 1,000 بدل 10,000، والـ 1% بتساوي 10,000 ppm.",
     "ده ضرب في 100,000، والـ 1% بتساوي 10,000 ppm.",
     "الـ 317,300 ppm دول بره الـ <bdi dir=\"ltr\">±1σ</bdi>."
    ],
    [
     "صح. ملاحظة المحاضرة بتشرح الـ 3.4 بالـ drift ده (معلومة عامة مش على الـ slide):<span class=\"ltr\">6 − 1.5 = 4.5σ</span>",
     "المنحنى المتمركز عند <bdi dir=\"ltr\">±6σ</bdi> بيدي 0.002 ppm بس، والـ drift هو اللي بيدي 3.4."
    ],
    [
     "ده قسمة على عدد الـ units بس من غير الـ 5 opportunities.",
     "ده لما المقام يبقى 15,000 بدل 1,500، والصح إن عدد الـ opportunities الكلي هو 1,500.",
     "الـ 3.4 هي الـ DPMO عند الـ 6σ، مش للـ process دي.",
     "صح. الحساب:<span class=\"ltr\">DPMO = 18 ÷ (300 × 5) × 10⁶ = 18 ÷ 1,500 × 10⁶ = 12,000</span>"
    ],
    [
     "الـ Measure قبل الـ Analyze مش بعدها.",
     "الـ Control آخر مرحلة، بعد الـ Improve.",
     "صح. الترتيب هو Define ثم Measure ثم Analyze ثم Improve ثم Control.",
     "الـ Design بييجي بعد الـ Analyze في الـ DMADV، مش الـ DMAIC."
    ],
    [
     "صح. الـ Measure بيخطط وينفذ قياس الأداء مقارنة بمتطلبات العملاء بأدوات إحصائية.",
     "الـ Define بيحدد المشاكل والـ level والـ location والـ financial impact ويكوّن team.",
     "الـ Analyze بيدور على الـ root causes في الـ data اللي اتجمعت.",
     "الـ Control بيفضل يراقب الـ processes ويصحح الانحرافات."
    ],
    [
     "الـ Define بيحدد المشكلة ويكوّن الـ team بس.",
     "الـ Measure بيقيس الأداء ومش بيغير الـ processes.",
     "الـ Analyze بيلاقي الـ root causes ويرتبها، والتغيير بييجي بعده.",
     "صح. في الـ Improve الـ processes بتتغير عشان نتخلص من الـ defects والتكلفة الزيادة والـ waste."
    ],
    [
     "المحاضرة بتقول عكس كده.",
     "صح. الـ Control بيراقب الـ processes ومش بيبطل، لأن دايمًا فيه حاجات محتاجة تتحسن."
    ],
    [
     "قريبة، بس الكلمة اللي على الـ slide هي Verify.",
     "صح. الـ DMADV هو Define و Measure و Analyze و Design و Verify.",
     "كلمة value موجودة في الـ value stream mapping، مش في الـ DMADV.",
     "الـ variation هي اللي الـ Six Sigma بيقللها، مش مرحلة."
    ],
    [
     "صح. ده واحد من الـ 5 principles.",
     "القايمة فيها المبدأ ده مع التركيز على العملاء والـ data والعمليات الداخلية والـ teamwork."
    ],
    [
     "الـ training هي المرحلة الرابعة.",
     "تنفيذ الـ process هي المرحلة الخامسة.",
     "صح. المرحلة السادسة والأخيرة هي تقديم الحلول.",
     "الـ document المكتوب هو المرحلة التالتة."
    ],
    [
     "الـ White Belt هو الدرجة الأولى في الشكل، بس المحاضرة بتدي كل الموظفين للـ Yellow.",
     "صح. الـ Yellow Belt لكل الموظفين.",
     "الـ Green Belt للـ executive employees.",
     "الـ Master Black Belt للـ senior management."
    ],
    [
     "صح. الدرجة الخامسة جنب الـ target هي الـ Master Black Belt، وهو للـ senior management.",
     "الجزئين مطابقين للشكل وللجدول."
    ],
    [
     "الـ contract review هو الـ element رقم 3 في الـ ISO 9000.",
     "الـ Key Process Areas من components الـ CMM.",
     "الـ capability baselines تحسين في الـ CMM Level 4.",
     "صح. الـ Kanban في القايمة مع الـ 5S والـ Seven Wastes والـ Kaizen والـ VOC وغيرهم."
    ],
    [
     "صح. المحاضرة بتذكر الأنواع التلاتة دي من الـ defects.",
     "الجملة مطابقة للمحاضرة."
    ],
    [
     "صح. الـ <bdi dir=\"ltr\">±5σ</bdi> جواها 99.999943% وبره منها 0.57 ppm.",
     "صف الـ <bdi dir=\"ltr\">±5σ</bdi> في الجدول بيقول كده بالظبط."
    ]
   ]
  },
  "9": {
   "notes": [
    {
     "h": "يعني إيه software maintenance؟",
     "pts": [
      "الـ <b>software maintenance</b> هي <b>تعديل الـ software product بعد التسليم (after delivery)</b> عشان <b>نصلّح الـ faults</b>، أو <b>نحسّن الـ performance</b> أو أي صفات تانية.",
      "هي العملية العامة لـ <b>تغيير الـ system بعد ما اتسلّم</b>.",
      "فيه <b>فكرة غلط منتشرة</b>: إن الـ maintenance مجرد <b>تصليح defects</b>. لأ، دي بتشمل كمان requirements جديدة وبيئات جديدة وتحسينات.",
      "هي <b>آخر مرحلة في الـ software life cycle</b>:<span class=\"ltr\">Requirements analysis and specification → System design → Implementation and unit test → Integration and system test → <b>Operation and maintenance</b></span>",
      "بعد الـ release، مرحلة الـ maintenance بتخلّي الـ software <b>up to date</b> مع <b>تغيّرات البيئة</b> و<b>الـ user requirements اللي بتتغير</b>.",
      "الـ maintenance مش هتتم <b>بكفاءة</b> غير لو <b>المراحل اللي قبلها اتعملت صح</b>."
     ]
    },
    {
     "h": "توزيع تكلفة الـ SDLC",
     "pts": [
      "الـ maintenance بتاخد حوالي <b>40–70%</b> من تكلفة الـ life cycle كله.",
      "الـ pie chart اللي في السلايد <bdi dir=\"ltr\">(Schach 2002)</bdi> حاططها <b>67%</b>، يعني حوالي <b>التلتين</b>. وكل مراحل الـ development مع بعض <b>33%</b> بس."
     ],
     "figH": {
      "qa-mt-cost": "الفلوس بتروح فين: الـ life cycle الأول، وبعدين جوّه الـ maintenance"
     }
    },
    {
     "h": "أسباب الـ maintenance وأهدافها والحاجة ليها",
     "pts": [
      "فيه <b>3 أسباب للـ maintenance</b>:<br>• مع الوقت الـ <b>requirements الأصلية ممكن تتغير</b> عشان تعبّر عن احتياجات العميل<br>• فيه <b>errors ما اتكشفتش وقت الـ development</b> بتظهر وقت الاستخدام ولازم تتصلّح<br>• بتظهر <b>تكنولوجيا جديدة</b>، زي hardware جديد أو operating system جديد",
      "فيه <b>4 أهداف (aims) للـ software maintenance</b>:<br>• <b>نصلّح (correct)</b> الـ errors<br>• <b>نحسّن (enhance)</b> الـ software بتغيير الـ functions بتاعته<br>• <b>نحدّث (update)</b> الـ software<br>• <b>نكيّف (adapt)</b> الـ software عشان يتعامل مع تغيّرات البيئة",
      "محتاجين <b>الـ maintenance عشان</b>:<br>• نصلّح الـ errors<br>• نمشي مع تغيّر الـ user requirements بمرور الوقت<br>• نمشي مع تغيّر الـ hardware/software environment<br>• نحسّن الـ system efficiency<br>• نعمل optimize للكود عشان يشتغل أسرع<br>• نعدّل الـ components<br>• نشيل أي side effects مش مرغوب فيها",
      "يعني الـ maintenance مطلوبة عشان نضمن إن <b>الـ system يفضل محقق الـ user requirements</b>."
     ]
    },
    {
     "h": "الأنواع الأربعة للـ software maintenance",
     "pts": [
      "النوع <b>1: Corrective</b> (الـ bug fixing):<br>• ناخد كود موجود و<b>نصلّح fault</b> مخلّيه يحيد عن الـ <b>documented requirements</b><br>• بيركز على الـ bug fixing والـ errors اللي اتبلّغ عنها؛ والـ defects غالبًا لازم تتصلّح <b>فورًا أو في القريب</b><br>• <b>تصليح fault فيه احتمال <bdi dir=\"ltr\">20–50%</bdi> إنه يدخّل fault تاني</b><br>• أمثلة: login failure، لينك بايظ (broken link)، أخطاء حسابات",
      "النوع <b>2: Adaptive</b> (الـ porting والـ migration):<br>• نغيّر في software موجود عشان <b>يتماشى مع بيئة بتتغير</b><br>• السلايد كمان بتقول إنه بيكيّف الكود الموجود عشان يقدّم features وfunctionality جديدة، وغالبًا كجزء من release جديد ومجهود development أكبر<br>• أمثلة: <b>OS updates</b> و<b>hardware upgrades</b>",
      "النوع <b>3: Perfective</b> (الـ enhancements والـ scalability):<br>• ننفذ <b>user requirements جديدة أو اتغيرت</b> ليها علاقة بـ <b>functional enhancements</b><br>• بيشمل كل مجهود لتحسين <b>جودة</b> الـ software: الـ reliability والـ efficiency وإعادة ترتيب الكود عشان يبقى مفهوم أكتر<br>• أمثلة: <b>إضافة features جديدة أو dark mode</b>، ودعم <b>كذا لغة</b>",
      "النوع <b>4: Preventive</b> (الـ documentation enhancements):<br>• <b>نتوقع المشاكل الجاية</b> ونحسّن الـ <b>maintainability</b> بحاجات زي الـ documenting والـ commenting أو حتى نعيد تنفيذ جزء<br>• مشهور أكتر باسم <b>software re-engineering</b>: الـ system القديم بيبقى هو الـ specification للجديد<br>• أمثلة: <b>performance monitoring</b> و<b>security audits</b>",
      "فيه <b>كلمات بتدلّك في الامتحان</b>: الـ bug والـ fault والـ failure تبقى <b>corrective</b>؛ والـ OS أو الـ hardware أو الـ platform الجديد يبقى <b>adaptive</b>؛ والـ feature الجديدة والسرعة والجودة <b>perfective</b>؛ والمشاكل الجاية والـ latent faults والـ re-engineering <b>preventive</b>."
     ],
     "figH": {
      "qa-mt-types": "جرّب: دي أنهي نوع maintenance؟"
     }
    },
    {
     "h": "نقارن الأنواع ونختار المناسب",
     "pts": [
      "الـ <b>reactive</b> هما الـ corrective والـ adaptive (حاجة حصلت خلاص). والـ <b>proactive</b> هما الـ perfective والـ preventive (إنت اللي بتبدأ)."
     ]
    },
    {
     "h": "توزيع مجهود الـ maintenance",
     "pts": [
      "فيه <b>نص</b> مجهود الـ maintenance رايح للـ <b>perfective</b>. وتصليح الـ bugs (corrective) حوالي <b>الخُمس</b> بس، والـ preventive <b>أصغر</b> نصيب.",
      "خلّي بالك من <b>سؤال الميدترم</b> <span class=\"ltr\">\"Which stage of SDLC typically consumes the maximum cost and effort?\"</span> واختياراته الأربع أنواع: حسب السلايد دي الإجابة <b>perfective (50%)</b>، مع إن الـ key بتاع الكويز كان preventive. وفاينل <bdi dir=\"ltr\">2026/27</bdi> كتبه بـ stages حقيقية (testing و coding و maintenance و design)، والإجابة هناك <b>maintenance</b>."
     ]
    },
    {
     "h": "الـ software كيان بيتطور",
     "pts": [
      "الـ maintenance بتشمل <b>تصليح الـ errors</b>، و<b>تحسين الـ capabilities</b>، و<b>حذف الـ capabilities اللي بقت قديمة (obsolete)</b>، والـ <b>optimization</b>.",
      "التغييرات <b>مفيش منها مفر</b>، فلازم نعمل mechanism عشان <b>نقيّم التعديلات ونتحكم فيها وننفذها</b>.",
      "وبالتالي <b>أي شغل بيغيّر الـ software بعد ما اشتغل</b> بيتحسب maintenance.",
      "مصطلح الـ <b>\"evolution\"</b> بيتستخدم مع الـ software من <b>الستينات (1960s)</b> عشان يعبّر عن الـ <b>growth dynamics</b> بتاعته."
     ]
    },
    {
     "h": "مشاكل الـ maintenance وحلولها",
     "pts": [
      "من <b>مشاكل الـ software maintenance</b>:<br>• أغلب البرامج <b>صعبة وغالية</b> في الـ maintenance<br>• تغييرات الـ software بتبقى <b>متصممة ومتنفذة وحش</b><br>• التصليح والتحسين كتير <b>بيدخّلوا bugs جديدة</b> لازم تتصلّح بعدين<br>• التغييرات كتير <b>مش متوثقة</b><br>• التغييرات كتير بتعمل <b>faults جديدة</b> في الـ system",
      "من <b>المشاكل وإحنا بنعمل maintenance</b>:<br>• كتير البرنامج <b>كاتبه شخص أو جروب تاني</b><br>• كتير <b>اللي بيغيّره مش فاهمه كويس</b><br>• الـ program listings <b>مش structured</b><br>• الموظفين <b>بيتغيروا كتير (high staff turnover)</b><br>• فيه <b>information gap</b><br>• الـ systems <b>مش متصممة للتغيير</b>",
      "فيه <b>3 حلول محتملة</b>:<br>• <b>إعادة توزيع الـ budget والـ effort</b><br>• <b>استبدال الـ system بالكامل</b><br>• <b>maintenance للـ system الموجود</b>"
     ]
    },
    {
     "h": "الـ maintenance process (بتيجي ارسم)",
     "pts": [
      "نبدأ بـ <b>تحديد الـ maintenance objective</b>: نصلّح program error، أو نضيف capabilities جديدة، أو نحذف features قديمة، أو optimization.",
      "في <b><bdi dir=\"ltr\">Phase 1: Program understanding</bdi></b>: نحلل البرنامج عشان نفهمه. والصفات المرتبطة بيها: <b>complexity وdocumentation وself-descriptiveness</b>.",
      "في <b><bdi dir=\"ltr\">Phase 2: Generating a maintenance proposal</bdi></b>: نطلّع maintenance proposal محدد عشان ننفذ الـ objective. والصفة: <b>extensibility</b>.",
      "في <b><bdi dir=\"ltr\">Phase 3: Ripple effect</bdi></b>: نحسب حساب كل الـ ripple effect اللي بيحصل نتيجة التعديلات. والصفة: <b>stability</b>.",
      "في <b><bdi dir=\"ltr\">Phase 4: Modified program testing</bdi></b>: نتأكد إن البرنامج بعد التعديل ليه <b>على الأقل نفس مستوى الـ reliability اللي كان قبل كده</b>. والصفة: <b>testability</b>.",
      "هل <b>عدّى الـ testing؟</b> لو <b>Yes</b> يبقى خلصنا. ولو <b>No</b> نرجع لفوق خالص، لتحديد الـ maintenance objective.",
      "الـ <b>Maintainability</b>: الأربع phases والـ quality attributes بتاعتهم كلهم مهمين، ومع بعض بيكوّنوا الـ maintainability. و<b>سهولة الـ maintenance بتاعة البرنامج بتعتمد على سهولة فهمه</b>."
     ],
     "figH": {
      "qa-mt-process": "الـ maintenance process مرحلة مرحلة"
     }
    },
    {
     "h": "الـ Sheet 1 (محلول)",
     "pts": [
      "سؤال <b>Q1</b>: بتغيّر في system تغيير بيسيب الـ <b>functional specification زي ما هي</b> بس بيأثر على الـ design والـ source code. ده ممكن يبقى أي نوع maintenance <b>ماعدا واحد</b>. أنهي؟<br><b>الإجابة: (c) Perfective.</b> لأنه بينفذ <b>user requirements جديدة أو اتغيرت</b> (functional enhancements)، فالـ functional specification نفسها بتتغير. أما الـ corrective فبيرجّع الكود للـ specification الموجودة، والـ adaptive بيخلّي نفس الـ functions شغالة في بيئة جديدة، والـ preventive بيحسّن الـ maintainability من غير ما يغيّر اللي الـ system بيعمله.",
      "‡ تعريف الـ adaptive في السلايد فيه كمان \"new features and functionality\"، فاكتب السبب مع إجابتك: الـ adaptive سببه <b>البيئة</b>، والـ perfective سببه <b>الـ user requirements</b>.",
      "باقي الأسئلة <b><bdi dir=\"ltr\">Q2–Q5</bdi></b> (التعريف والأسباب، ارسم الـ process، الأهداف، توزيع التكلفة) محلولين في تاب الـ <b>Q&amp;A</b> بتاع المحاضرة دي."
     ]
    }
   ],
   "cards": [
    "تعديل الـ software product <b>بعد التسليم</b> عشان نصلّح faults أو نحسّن الـ performance أو صفات تانية.",
    "من <b>40 لـ 70%</b>؛ والـ pie chart في السلايد: <b>67%</b>.",
    "هما <b>corrective وadaptive وperfective وpreventive</b>.",
    "تصليح faults مخلّية الكود يحيد عن الـ documented requirements (زي login failure أو broken link).",
    "تغيير الـ software عشان يتماشى مع <b>بيئة بتتغير</b> (OS updates أو hardware upgrades)؛ يعني porting وmigration.",
    "تنفيذ <b>user requirements</b> جديدة أو اتغيرت وتحسين الجودة (features جديدة، dark mode، لغات أكتر).",
    "توقّع <b>المشاكل الجاية</b> وتحسين الـ maintainability؛ ومشهور باسم <b>software re-engineering</b>.",
    "الـ <b>reactive</b>: corrective وadaptive. والـ <b>proactive</b>: perfective وpreventive.",
    "الـ perfective <b>50%</b>، والـ adaptive <b>25%</b>، والـ corrective <b>21%</b>، والـ preventive <b>4%</b>.",
    "من <b>20 لـ 50%</b>.",
    "أول حاجة program understanding، وبعدين generating a maintenance proposal، وبعدين الـ ripple effect، وآخر حاجة modified program testing.",
    "الـ understanding: complexity وdocumentation وself-descriptiveness. والـ proposal: <b>extensibility</b>. والـ ripple effect: <b>stability</b>. والـ testing: <b>testability</b>.",
    "إعادة توزيع الـ budget والـ effort؛ استبدال الـ system بالكامل؛ maintenance للـ system الموجود.",
    "سهولة <b>فهم</b> البرنامج.",
    "مستخدمة من <b>الستينات</b> عشان تعبّر عن الـ growth dynamics بتاعة الـ software."
   ],
   "qa": [
    "الاستثناء هو <b>(c) Perfective maintenance</b>.<br>• الـ perfective بينفذ <b>user requirements جديدة أو اتغيرت</b> (functional enhancements)، فالـ <b>functional specification نفسها بتتغير</b>.<br>• الـ <b>corrective</b>: بيصلّح fault عشان الكود يطابق الـ documented requirements الموجودة؛ والـ specification ثابتة.<br>• الـ <b>adaptive</b>: نفس الـ functions، بس تشتغل في بيئة اتغيرت (OS أو hardware).<br>• الـ <b>preventive</b>: بيحسّن الـ maintainability (documenting أو commenting أو إعادة تنفيذ جزء) من غير ما يغيّر اللي الـ system بيعمله.",
    "الـ <b>software maintenance</b> هي تعديل الـ software product <b>بعد التسليم</b> عشان نصلّح faults أو نحسّن الـ performance أو صفات تانية.<br><b>الأسباب</b>:<br>• مع الوقت الـ <b>requirements الأصلية ممكن تتغير</b> حسب احتياجات العميل<br>• <b>errors ما اتكشفتش</b> وقت الـ development بتظهر وقت الاستخدام ولازم تتصلّح<br>• <b>تكنولوجيا جديدة</b> بتظهر، زي hardware أو operating system جديد",
    "في <b>الرسم</b> (boxes من فوق لتحت بينهم أسهم):<span class=\"ltr\">Determine maintenance objective → Program understanding → Generate particular maintenance proposal → Account for ripple effect → Testing → Pass testing?</span>لو <b>Yes</b> نخرج، ولو <b>No</b> سهم راجع لأول box.<br><b>الكلام اللي على اليمين</b>:<br>• الـ objective: correct program error، add new capabilities، delete obsolete features، optimization<br>• الـ understanding: complexity، documentation، self-descriptiveness<br>• الـ proposal: extensibility<br>• الـ ripple effect: stability<br>• الـ testing: testability<br><b>الـ phases</b>:<br>(1) الـ <b>Program understanding</b>: نحلل البرنامج عشان نفهمه.<br>(2) الـ <b>Generating a maintenance proposal</b>: عشان ننفذ الـ objective.<br>(3) الـ <b>Ripple effect</b>: نحسب حساب نتايج التعديلات.<br>(4) الـ <b>Modified program testing</b>: على الأقل نفس مستوى الـ reliability اللي كان.<br>والـ phases مع الصفات بتاعتهم بيكوّنوا الـ <b>maintainability</b>.",
    "الأهداف أربعة:<br>• <b>نصلّح الـ errors</b>.<br>• <b>نحسّن (enhance)</b> الـ software بتغيير الـ functions.<br>• <b>نحدّث (update)</b> الـ software.<br>• <b>نكيّف (adapt)</b> الـ software مع تغيّرات البيئة.",
    "أغلب الفلوس بتتصرف <b>بعد التسليم</b>: الـ maintenance بتاخد حوالي <b>40–70%</b> من تكلفة الـ life cycle، و<b>67%</b> في الـ chart بتاع المحاضرة. والباقي متوزع على الـ development: requirements 2% وspecifications 5% وdesign 6% وcoding 5% وunit testing 7% وintegration 8% (مع بعض <b>33%</b>). يعني <b>بناء</b> الـ system حوالي التلت، و<b>إنه يفضل شغال ومفيد</b> حوالي التلتين.",
    "المقارنة:<br>• الـ <b>Corrective</b> (reactive): نصلّح defects بعد ما المشاكل تحصل؛ زي login failure أو broken link.<br>• الـ <b>Adaptive</b> (reactive): نحافظ على الـ compatibility لما البيئة تتغير؛ زي OS update أو hardware upgrade.<br>• الـ <b>Perfective</b> (proactive): نحسّن الـ features والـ performance في strategic planning cycles؛ زي dark mode أو كذا لغة.<br>• الـ <b>Preventive</b> (proactive): نقلل الـ risks الجاية قبل ما المشاكل تظهر؛ زي performance monitoring أو security audits؛ واسمه كمان software re-engineering.<br>المجهود: perfective 50%، adaptive 25%، corrective 21%، preventive 4%.",
    "<b>المشاكل</b>: البرنامج كاتبه حد تاني؛ واللي بيغيّره مش فاهمه كويس؛ والـ listings مش structured؛ والموظفين بيتغيروا كتير؛ وفيه information gap؛ والـ systems مش متصممة للتغيير؛ والتغييرات كتير مش متوثقة وبتدخّل bugs جديدة.<br><b>الحلول المحتملة</b>: (1) إعادة توزيع الـ budget والـ effort، (2) استبدال الـ system بالكامل، (3) maintenance للـ system الموجود."
   ],
   "quiz": [
    [
     "الـ corrective بيصلّح fault عشان الكود يطابق الـ specification الموجودة؛ والـ specification مش بتتغير.",
     "الـ adaptive بيخلّي نفس الـ functions شغالة في بيئة اتغيرت، فالـ functional specification ممكن تفضل زي ما هي.",
     "صح. الـ perfective بينفذ user requirements جديدة أو اتغيرت (functional enhancements)، فالـ functional specification نفسها بتتغير.",
     "الـ preventive بيحسّن الـ maintainability (documenting أو commenting أو إعادة تنفيذ جزء) من غير ما يغيّر اللي الـ system بيعمله."
    ],
    [
     "تحسين أو إعادة تصميم software شغال ده perfective maintenance.",
     "تصليح أخطاء حصلت فعلًا ده corrective maintenance، عكس إنك تتصرف قبل ما الخطأ يظهر.",
     "تظبيط الـ software أو البيانات على بيئة جديدة ده adaptive maintenance (migration).",
     "صح. الـ preventive maintenance بيتوقع المشاكل الجاية وبيحسّن الـ maintainability (L9)، فبيصلّح الـ latent faults قبل ما تبقى أخطاء فعلية. والتوقيت بتاعه قبل ما المشاكل تظهر."
    ],
    [
     "الـ perfective بيضيف أو يحسّن features أو أداء؛ تغيّر البيئة مش سببه.",
     "الـ corrective بيصلّح أخطاء ظهرت؛ هنا مفيش حاجة بايظة.",
     "الـ preventive بيصلّح latent faults قبل ما تبقى أخطاء؛ مش بيتعمل بسبب بيئة جديدة.",
     "صح. الـ adaptive maintenance بيغيّر في software موجود عشان يتماشى مع بيئة بتتغير؛ والـ OS updates هي مثال السلايد نفسها (L9)."
    ],
    [
     "بالعكس: الـ adaptive maintenance بيخلي الـ software شغال لما البيئة تتغير.",
     "ده الـ Coding phase، قبل الـ Testing والـ Maintenance <bdi dir=\"ltr\">(L1)</bdi>.",
     "صح. الـ software maintenance هي تعديل الـ product بعد التسليم عشان نصلّح faults أو نحسّن الـ performance أو صفات تانية (L9)؛ والتكيّف مع تغيّرات البيئة واحد من أهدافها الأربعة.",
     "دي مراحل الـ Analysis والـ Design الأولى، قبل الـ maintenance بكتير <bdi dir=\"ltr\">(L1)</bdi>."
    ],
    [
     "صح. الاختيارات أنواع maintenance، فالسؤال بيسأل أنهي نوع بياخد أكتر. رسمة المحاضرة 9 عن توزيع المجهود: perfective 50% وadaptive 25% وcorrective 21% وpreventive 4%. (والـ maintenance نفسها 67% من تكلفة الـ life cycle.)",
     "25% من مجهود الـ maintenance، نص الـ perfective (L9).",
     "أصغر نسبة، 4% (L9). ودي كانت إجابة الكويز، عكس رسمة المحاضرة نفسها.",
     "21%: أغلب المجهود في تغيير software شغال، مش تصليح أخطاء (L9)."
    ],
    [
     "تصليح الأخطاء ده corrective؛ واكتشاف الـ latent faults بدري ده preventive.",
     "الـ restructuring مذكور في سلايد الـ perfective بس كوسيلة؛ و«من غير تغيير الـ functionality» أقرب للـ preventive (الـ maintainability) (L9).",
     "التظبيط على hardware جديد ده adaptive maintenance.",
     "صح. الـ perfective maintenance بينفذ user requirements جديدة أو اتغيرت (functional enhancements) وبيحسّن الـ reliability أو الـ efficiency (L9): أداء وسرعة وfeatures جديدة. وبياخد أكبر نسبة من المجهود، 50%."
    ],
    [
     "صح. الـ corrective maintenance بياخد كود موجود ويصلّح fault مخلّيه يحيد عن الـ documented requirements؛ والسلايد كاتبة جنبه \"Bug Fixing\" (L9).",
     "الـ perfective بيحسّن الأداء أو يضيف features؛ مفيش حاجة بايظة.",
     "الـ preventive بيصلّح latent faults قبل ما تبقى أخطاء؛ هنا الـ bugs ظهرت خلاص.",
     "الـ adaptive بيظبط الـ software على بيئة اتغيرت (OS أو hardware جديد)."
    ]
   ],
   "extra": [
    [
     "دي نسبة الـ integration.",
     "دي كل حاجة ماعدا الـ maintenance:<span class=\"ltr\">2 + 5 + 6 + 5 + 7 + 8</span>",
     "دي نسبة الـ perfective <i>جوّه</i> مجهود الـ maintenance، مش نسبة الـ maintenance من الـ life cycle.",
     "صح. الـ chart <bdi dir=\"ltr\">(Schach 2002)</bdi> بيدي الـ maintenance نسبة 67%؛ والكلام بيقول 40–70%."
    ],
    [
     "الـ corrective 21%.",
     "صح. الـ perfective 50% من مجهود الـ maintenance في الرسمة بتاعة المحاضرة.",
     "الـ preventive أصغر نسبة، 4%.",
     "الـ adaptive 25%."
    ],
    [
     "مفيش حاجة بايظة؛ مفيش fault بيتصلّح.",
     "البيئة (OS أو hardware) ما اتغيرتش؛ المستخدمين هما اللي طلبوا زيادة.",
     "صح. الـ features الجديدة والـ dark modes والـ multiple languages هما أمثلة السلايد على الـ perfective.",
     "الـ preventive بيتوقع مشاكل جاية؛ مش بيضيف features."
    ],
    [
     "صح. بيدوروا على المشاكل قبل ما تظهر.",
     "أمثلة الـ corrective هي login failure وbroken link وأخطاء الحسابات.",
     "أمثلة الـ adaptive هي OS updates وhardware upgrades.",
     "أمثلة الـ perfective هي features جديدة وdark modes وكذا لغة."
    ],
    [
     "الـ corrective هو الـ bug fixing.",
     "الـ adaptive هو الـ porting والـ migration.",
     "الـ perfective هو الـ enhancements والـ scalability.",
     "صح. السلايد بتقول <span class=\"ltr\">\"More commonly known as Software Re-engineering\"</span> والـ system القديم بيبقى هو الـ specification للجديد."
    ],
    [
     "صح. الـ corrective بييجي بعد ما المشكلة تحصل، والـ adaptive لما البيئة تتغير.",
     "دول الاتنين الـ proactive.",
     "الـ preventive يبقى proactive: بيتصرف قبل ما المشاكل تظهر.",
     "الـ perfective يبقى proactive: بييجي في strategic planning cycles."
    ],
    [
     "قليلة قوي؛ التصليح فيه مخاطرة.",
     "صح. <span class=\"ltr\">\"Fixing a fault has 20 to 50% chances of introducing another fault\"</span>",
     "دي نسبة الـ maintenance من تكلفة الـ life cycle.",
     "دي نسبة الـ maintenance في الـ pie chart."
    ],
    [
     "معكوسة؛ مينفعش تختبر تغيير لسه ما اتعملش.",
     "لازم تفهم البرنامج قبل ما تقترح تغيير، والـ ripple effect قبل الـ testing.",
     "صح. دي الـ phases من 1 لـ 4 في السلايد.",
     "الـ ripple effect نتيجة للتعديل المقترح، فالـ proposal بييجي الأول."
    ],
    [
     "الـ extensibility تبع الـ maintenance proposal.",
     "الـ testability تبع الـ testing.",
     "الـ self-descriptiveness تبع الـ program understanding، مع الـ complexity والـ documentation.",
     "صح. البرنامج الـ stable بيقاوم الـ ripple effect بتاع التغييرات."
    ],
    [
     "الـ flowchart بيخرج بس من الـ \"Yes\".",
     "صح. سهم الـ \"No\" بيرجع لأول box.",
     "السهم بيروح لأول الـ flowchart، مش لـ phase 3.",
     "الاستبدال الكامل حل لمشاكل الـ maintenance عمومًا، مش خطوة في الـ flowchart ده."
    ],
    [
     "ده أول حل في القايمة.",
     "ده تاني حل في القايمة.",
     "صح. الـ high staff turnover واحدة من المشاكل، مش حل.",
     "ده تالت حل في القايمة."
    ],
    [
     "صح. ده نص كلام السلايد عن الـ phase 4.",
     "الـ testing مينفعش يثبت إن مفيش bugs، والسلايد مش طالبة كده.",
     "إضافة features دي objective، مش اللي الـ testing بيتأكد منه.",
     "الـ perfective بس هو اللي بيغيّر الـ specification."
    ],
    [
     "دي الـ \"common perception\" اللي السلايد بتصححها. الـ corrective 21% بس من المجهود.",
     "صح. الـ maintenance هي العملية العامة لتغيير الـ system بعد ما اتسلّم."
    ],
    [
     "إعادة توزيع الـ budget حل من الحلول؛ لكن السلايد رابطة الـ maintainability بالفهم.",
     "مش مذكورة في المحاضرة.",
     "الـ hardware الجديد بيعمل شغل adaptive؛ مش بيسهّل الـ maintenance.",
     "صح. <span class=\"ltr\">\"How easy is to maintain a program depends on how easy is to understand it\"</span>"
    ]
   ]
  },
  "10": {
   "notes": [
    {
     "h": "الـ Six Sigma والـ Lean: تعريفين",
     "pts": [
      "الـ <b>Six Sigma</b>: methodology بتعتمد جدًا على <b>الـ data والـ statistics</b>، ومهمتها الأساسية <b>تقليل الـ variation</b>. وهدفها جودة قريبة من الكمال بإنها تقلل الـ defects لـ <b>3.4 defects per million opportunities</b> بس، باستخدام framework من خمس خطوات اسمه <b>DMAIC</b>.",
      "الـ <b>Lean</b>: methodology بتركز على <b>تقليل الـ waste (الهدر)</b>، وهدفها <b>تسرّع الـ processes وتزوّد المرونة</b>. وفلسفتها إننا نعظّم <b>القيمة اللي بتوصل للعميل</b> بإننا نشيل أي خطوات أو أنشطة مش بتضيف قيمة حقيقية.",
      "الـ Six Sigma كمان <b>statistical management system</b> بيركز على رضا العميل وتقليل الـ waste وتحسين الجودة وتحسين الأداء المالي والزمني. والهدف <b>zero defects</b>.",
      "الـ <b>Lean Six Sigma</b> بيدمج <b>التخلص من الـ waste</b> بتاع الـ Lean مع <b>تقليل الـ defects</b> بتاع الـ Six Sigma عشان نوصل لأحسن أداء."
     ]
    },
    {
     "h": "الـ DMAIC: الهدف والأسئلة والأدوات",
     "pts": [
      "اربط كل tool بالـ stage بتاعتها:<span class=\"ltr\">VOC → Define<br>flowcharts → Measure<br>fishbone and 5 Whys → Analyze<br>brainstorming and 5S → Improve<br>SPC charts → Control</span>",
      "نفس السلايد فيها عجلة الـ <b>DMADV</b>:<span class=\"ltr\">Define, Measure, Analyze, <b>Design, Verify</b></span>وأول تلات خطوات مشتركين مع الـ DMAIC."
     ],
     "figH": {
      "qa-lean-dmaic": "الـ DMAIC مرحلة مرحلة: الهدف والسؤال والأدوات"
     }
    },
    {
     "h": "مراحل تنفيذ الـ Six Sigma وتطبيقات الـ Lean Six Sigma",
     "pts": [
      "الـ <b>Implementation phases</b>:<br>(1) نحدد ونختار <b>المشاريع المهمة</b><br>(2) نخصص <b>موظفين عندهم خبرة</b> لمهام التحسين<br>(3) نجهز <b>document مكتوب</b> للمشروع: الأسباب والأهداف والـ scope<br>(4) الـ <b>training</b>: measurement وanalysis وprocess redesign وplanning وproblem-solving<br>(5) <b>ننفذ</b> الـ process ونقدم حلول عملية ونطبقها<br>(6) <b>نسلّم</b> الحلول",
      "من <b>تطبيقات الـ Lean Six Sigma</b>:<br>• engineering وproduct development<br>• manufacturing وplant operations<br>• supply chain وlogistics<br>• sales وmarketing<br>• customer service وsupport operations",
      "بيمشي مع <b>الـ business processes اللي بتتكرر وبتتقاس</b>. إجابة \"not applicable\" في الميدترم كانت <b>اختيار أحسن موظف في السنة</b>: ‡ ده قرار بيتاخد مرة، مش process فيها defects أو waste نقيسهم."
     ]
    },
    {
     "h": "الـ Lean model",
     "pts": [
      "بيركز على <b>تعظيم القيمة للعميل</b> بالتخلص من الـ waste وتحسين الـ operational efficiency. وعكس الـ Six Sigma اللي بيستهدف الـ variation والـ defects، الـ Lean بيركز على <b>تبسيط الـ workflows</b> وشيل الأنشطة اللي مش بتضيف قيمة.",
      "أما <b>الأصل</b> فهو الـ <b>Toyota Production System (TPS)</b>؛ والسلايد بتأرّخه في <b>الـ 1980s</b>. واشتهر كفلسفة لتحقيق operational efficiency عالية.",
      "وأما <b>الهدف الأساسي</b> فهو <b>رضا العميل</b>، بإننا نسلّم منتجات عالية الجودة <b>بأقل موارد وتكلفة أقل وسرعة أحسن</b>."
     ]
    },
    {
     "h": "الـ Lean قصاد الـ Six Sigma",
     "pts": [
      "في سطر واحد: <b>الـ Lean بيخليها أسرع، والـ Six Sigma بيخليها أدق</b>، والـ Lean Six Sigma عايز الاتنين."
     ]
    },
    {
     "h": "الـ eight wastes في الـ software: الـ TIMWOODS",
     "pts": [
      "الـ wastes دي <b>بتقلل الـ efficiency وتزوّد الـ operational costs</b>. والحروف الأولى:<span class=\"ltr\"><b>T I M W O O D S</b></span>",
      "رقم <b>1: Transportation</b>: نقل الـ task أو الكود بين ناس كتير (من الـ analyst للـ designer للـ programmer للـ tester للـ project manager). وكل <b>hand-off</b> بيزوّد احتمال سوء الفهم وضياع الـ context.",
      "رقم <b>2: Excess inventory</b>: كود كتير و<b>features نص مخلصة</b> واقفة في branch من غير merge ولا test ولا release.",
      "رقم <b>3: Excess motion</b>: <b>التنقل المستمر بين كذا task</b> (multitasking)، أو اجتماعات كتير ملهاش لازمة بتكسر التركيز.",
      "رقم <b>4: Waiting</b>: استنّي رد العميل، أو موافقة الإدارة، أو build وdeployment طويل بسبب <b>قلة الـ automation</b>.",
      "رقم <b>5: Overproduction (extra features)</b>: نعمل features معقدة العميل <b>ما طلبهاش</b> ومحدش هيستخدمها.",
      "رقم <b>6: Over-processing</b>: <b>كود معقد زيادة</b> لمشكلة بسيطة، أو documentation طويلة محدش هيقراها.",
      "رقم <b>7: Defects (bugs)</b>: bugs بتظهر بسبب <b>قلة الـ automated testing</b>، فالـ team يقعد أيام أو أسابيع يصلّح بدل ما يبني.",
      "رقم <b>8: Underutilized skills</b>: نشغّل programmers شاطرين في <b>مهام روتينية</b> زي manual data entry، أو نتجاهل أفكارهم التقنية.",
      "فيه <b>حاجات سهل تتلخبط</b>: الـ overproduction يعني features محدش طلبها، والـ over-processing يعني شغل زيادة على حاجة مطلوبة. والـ transportation يعني <b>الشغل</b> هو اللي بيتنقل بين الناس، والـ motion يعني <b>الشخص</b> هو اللي بيتنقل بين الـ tasks."
     ],
     "figH": {
      "qa-lean-wastes": "جرّب: ده أنهي waste؟"
     }
    },
    {
     "h": "مثالين عمليين",
     "pts": [
      "في <b>المثال 1</b>: شركة تصنيع متوسطة عندها raw materials داخلة بانتظام، بس <b>الـ output مش زي المتوقع</b>: الـ inefficiencies عملت waste وإنتاجية ضايعة وتكلفة أعلى.",
      "في <b>المثال 2</b>: شركة متوسطة عندها حوالي <b>15% منتجات معيبة</b>، وده زوّد تكلفة الـ waste والـ rework وأثّر على سمعتها.",
      "‡ محسوبة من الجداول: الـ waste نزل 30 نقطة، والـ defect rate نزل 10.5 نقطة:<span class=\"ltr\">(45 − 15) ÷ 45 ≈ <b>67%</b><br>(15 − 4.5) ÷ 15 = <b>70%</b></span>"
     ]
    },
    {
     "h": "الـ belts والأدوات",
     "pts": [
      "الـ <b>belts</b>: الـ <b>Yellow</b> لكل الموظفين؛ والـ <b>Green</b> للـ executive employees؛ والـ <b>Black</b> للـ middle والـ senior management؛ والـ <b>Master Black</b> للـ senior management. والـ White أول درجة في رسمة الـ certification. (زي المحاضرة 8.)",
      "الـ <b>Tools and techniques</b>:<span class=\"ltr\">5S, seven wastes, value stream mapping, visual workspace, Voice of Customer (VOC), Kaizen, Kanban, regression analysis</span>",
      "قايمة الأدوات بتقول <b>seven</b> wastes، وسلايدز الـ wastes فيها <b>eight</b>. ‡ القايمة الكلاسيكية سبعة؛ والتامن، الـ underutilized skills، اتضاف بعدين."
     ]
    }
   ],
   "cards": [
    "الـ methodology اللي <b>بتقلل الـ waste</b> عشان تسرّع الـ processes وتزوّد المرونة وتعظّم القيمة للعميل.",
    "بيدمج <b>التخلص من الـ waste</b> بتاع الـ Lean مع <b>تقليل الـ defects</b> بتاع الـ Six Sigma.",
    "الـ 8 wastes بالترتيب:<span class=\"ltr\">Transportation, Inventory, Motion, Waiting, Overproduction, Over-processing, Defects, Skills</span>",
    "من الـ <b>Toyota Production System (TPS)</b>؛ والسلايد بتقول الـ 1980s.",
    "الـ Lean: نتخلص من الـ waste. والـ Six Sigma: نقلل الـ variation والـ defects.",
    "الـ Lean: تسليم أسرع. والـ Six Sigma: الـ process stability.",
    "الـ project requirements والـ <b>Voice of the Customer (VOC)</b>.",
    "الـ <b>flowcharts</b> والـ data collection sheets وحساب الـ sigma level الحالي.",
    "الـ <b>fishbone (Ishikawa)</b> diagram والـ <b>5 Whys</b>.",
    "الـ brainstorming والـ <b>5S</b> وتطبيق الـ Agile model.",
    "الـ <b>SPC charts</b> (Statistical Process Control) والـ control plan.",
    "الـ overproduction: features <b>محدش طلبها</b>. والـ over-processing: <b>شغل زيادة</b> (كود معقد أو documents طويلة) على حاجة مطلوبة.",
    "الـ transportation: <b>الـ task</b> بتتنقل بين الناس. والـ motion: <b>الـ programmer</b> بيتنقل بين tasks أو قاعد في اجتماعات ملهاش لازمة.",
    "الـ engineering وproduct development؛ والـ manufacturing؛ والـ supply chain والـ logistics؛ والـ sales والـ marketing؛ والـ customer service.",
    "الـ waste من 45% لـ <b>15%</b>؛ والـ defect rate من 15% لـ <b>4.5%</b>."
   ],
   "qa": [
    "المقارنة (الـ Lean الأول وبعدين الـ Six Sigma):<br>• الـ <b>Goal</b>: التخلص من الـ waste؛ تقليل الـ variation والـ defects.<br>• الـ <b>Focus</b>: speed وflow؛ quality وaccuracy.<br>• الـ <b>Method</b>: workflow optimization؛ statistical analysis.<br>• الـ <b>Approach</b>: waste removal؛ الـ DMAIC framework.<br>• الـ <b>Outcome</b>: تسليم أسرع؛ process stability.<br>والـ <b>Lean Six Sigma</b> بيدمج التخلص من الـ waste مع تقليل الـ defects عشان أحسن أداء.",
    "الـ 8 wastes:<br>(1) الـ <b>Transportation</b>: task بتتنقل من الـ analyst للـ designer للـ programmer للـ tester.<br>(2) الـ <b>Excess inventory</b>: features نص مخلصة واقفة في branch.<br>(3) الـ <b>Excess motion</b>: multitasking واجتماعات ملهاش لازمة.<br>(4) الـ <b>Waiting</b>: استنّي رد العميل أو الموافقات أو build بطيء.<br>(5) الـ <b>Overproduction</b>: features العميل ما طلبهاش.<br>(6) الـ <b>Over-processing</b>: كود معقد زيادة أو documents محدش بيقراها.<br>(7) الـ <b>Defects</b>: bugs بسبب قلة الـ automated testing.<br>(8) الـ <b>Underutilized skills</b>: programmers شاطرين بيعملوا manual data entry.",
    "المراحل الخمسة:<br>• الـ <b>Define</b>: نحدد المشكلة والعميل عايز إيه ونكوّن team. الأدوات: project requirements وVoice of the Customer.<br>• الـ <b>Measure</b>: نجمع data عن الوضع الحالي عشان نعرف الحجم الحقيقي للمشكلة. الأدوات: flowcharts وdata collection sheets والـ sigma level الحالي.<br>• الـ <b>Analyze</b>: نلاقي الـ root cause مش الأعراض السطحية. الأدوات: fishbone diagram و5 Whys.<br>• الـ <b>Improve</b>: نعمل وننفذ حلول تشيل الـ root causes. الأدوات: brainstorming و5S والـ Agile model.<br>• الـ <b>Control</b>: نحافظ على الحلول ونراقب الـ process. الأدوات: SPC charts وcontrol plan.",
    "الـ waste نزل 30 نقطة، يعني <b>اتشال حوالي 67% من الـ waste</b>:<span class=\"ltr\">(45 − 15) ÷ 45 ≈ 67%</span>والـ productivity راحت من <b>low لـ high</b>، والـ cost savings من <b>minimal لـ significant</b>. والمكسب جه من اكتشاف الـ inefficiencies اللي كانت مخلّية الـ output أقل من المتوقع مع إن الـ raw materials داخلة بانتظام.",
    "بيتطبق في: الـ engineering والـ product development؛ والـ manufacturing؛ والـ supply chain والـ logistics؛ والـ sales والـ marketing؛ والـ customer service.<br>ومش بيمشي مع: اختيار أحسن موظف في السنة <bdi dir=\"ltr\">(midterm 2026/27)</bdi>، لأنه قرار بيتاخد مرة ومش process بتتكرر نقدر نقيس الـ waste أو الـ defects بتاعتها ‡."
   ],
   "quiz": [
    [
     "صح. الـ Lean Six Sigma بيحسّن الـ business processes: السلايد فيها engineering وmanufacturing وsupply chain وsales وmarketing وcustomer service (L10). واختيار موظف السنة قرار بيتاخد مرة، مش process بتتكرر فيها waste أو defects تتقاس.",
     "العمليات الإدارية (موافقات، فواتير، HR) بتتكرر وتتقاس، فالـ Lean Six Sigma ينفع فيها.",
     "الرعاية الصحية من أكبر المستخدمين، زي تقليل وقت الانتظار وأخطاء الأدوية.",
     "الـ supply chain (مخزون، لوجستيات، توصيل) استخدام كلاسيكي للـ Lean."
    ],
    [
     "ميزة حقيقية: تحسين الجودة ومنتج من غير عيوب <bdi dir=\"ltr\">(L8)</bdi>.",
     "صح. الهدف الأساسي للـ Lean هو رضا العميل (L10)، والـ Six Sigma كمان بيركز على رضا العميل. فمستحيل إن نقصه يبقى ميزة.",
     "ميزة حقيقية: الهدف الأساسي، 3.4 عيب في المليون أو أقل <bdi dir=\"ltr\">(L8)</bdi>.",
     "ميزة حقيقية: مرحلة Improve في الـ DMAIC بتغيّر العمليات عشان تشيل العيوب والتكاليف والهدر <bdi dir=\"ltr\">(L8)</bdi>."
    ]
   ],
   "extra": [
    [
     "ده الـ Six Sigma.",
     "صح. الـ Lean بيشيل الخطوات اللي مش بتضيف قيمة حقيقية.",
     "ده الـ ISO 9000.",
     "ده الـ CMM."
    ],
    [
     "الـ over-processing شغل زيادة على حاجة مطلوبة، زي كود معقد زيادة.",
     "الـ inventory شغل مش مخلّص واقف قبل الـ release.",
     "صح. السلايد مسمياه <span class=\"ltr\">\"Overproduction (Extra Features)\"</span>",
     "الـ skills waste إننا ندي ناس شاطرة مهام روتينية."
    ],
    [
     "صح. الكود اللي مش مخلّص هو الـ inventory بتاع الـ software.",
     "الـ transportation إن الـ task تتنقل بين الناس.",
     "الـ overproduction features محدش طلبها؛ دي ممكن تبقى مطلوبة بس مش مخلّصة.",
     "الـ waiting وقت ضايع في انتظار رد أو موافقة أو build."
    ],
    [
     "الـ motion إن الـ programmer يتنقل بين tasks أو يقعد في اجتماعات ملهاش لازمة.",
     "المشكلة هنا في الـ hand-offs، مش وقت ضايع.",
     "الـ defects هي bugs؛ الـ hand-offs ممكن تسببها، بس الـ waste الموصوف هو التنقل نفسه.",
     "صح. كل hand-off بيزوّد احتمال سوء الفهم وضياع الـ context."
    ],
    [
     "في الـ waiting الـ programmer فاضي؛ هنا هو مشغول بالتنقل.",
     "صح. السلايد حاطة الاتنين تحت الـ excess motion: بيكسروا التركيز ويضيّعوا الطاقة الذهنية.",
     "الـ transportation بينقل الـ task بين الناس؛ والـ motion بينقل الشخص بين الـ tasks.",
     "الـ over-processing كود أو documentation معقدة زيادة."
    ],
    [
     "الـ Define بيستخدم project requirements والـ Voice of the Customer.",
     "الـ Measure بيستخدم flowcharts وdata collection sheets والـ sigma level.",
     "صح. الاتنين بيدوروا على الـ root cause بتاع المشكلة.",
     "الـ Control بيستخدم SPC charts وcontrol plan."
    ],
    [
     "الـ Measure فيه إحصاء برضه، بس أدواته flowcharts وdata sheets والـ sigma level الحالي.",
     "الـ Analyze بيستخدم الـ fishbone diagram والـ 5 Whys.",
     "الـ Improve بيستخدم brainstorming أو 5S أو الـ Agile model.",
     "صح. الـ SPC charts والـ control plan بيمنعوا المشاكل القديمة ترجع."
    ],
    [
     "صح. الـ Define بيسأل مين العميل وإيه متطلباته.",
     "الـ Measure بيجمع data عن الوضع الحالي للـ process.",
     "الـ Improve بيعمل الحلول، بعد ما المتطلبات تبقى معروفة.",
     "الـ Control بيراقب الحل."
    ],
    [
     "معكوسة.",
     "صح. الـ Lean بيشيل الـ waste فالتسليم يبقى أسرع؛ والـ Six Sigma بيقلل الـ variation فالـ process تبقى ثابتة.",
     "ده صف الـ focus، مش الـ outcome.",
     "ده صف الـ approach."
    ],
    [
     "الـ Motorola مرتبطة بالـ Six Sigma (معلومة عامة)، مش الـ Lean.",
     "الـ SEI عملت الـ CMM.",
     "صح. السلايد: الـ Lean أصله الـ Toyota Production System في الـ 1980s.",
     "الـ ISO 9000 مجموعة quality standards."
    ],
    [
     "الـ 15% كانت البداية (والـ waste بعد المثال الأول).",
     "الـ 3.4 هدف الـ Six Sigma في المليون، مش النتيجة دي.",
     "الـ 10.5 هي الفرق بالنقط:<span class=\"ltr\">15 − 4.5</span>مش النسبة الجديدة.",
     "صح. كانت 15% وبقت 4.5%."
    ],
    [
     "صح. ده الـ waste التامن، حرف الـ S في TIMWOODS.",
     "الـ over-processing شغل أكتر من اللي المشكلة محتاجاه.",
     "الـ motion تنقل بين tasks واجتماعات ملهاش لازمة.",
     "هما مش فاضيين؛ بيعملوا شغل أقل من مهاراتهم."
    ],
    [
     "الـ TIMWOODS هي:<span class=\"ltr\">transportation, inventory, motion, waiting, overproduction, over-processing, defects, skills</span>والـ variation هو اللي الـ Six Sigma بيقلله.",
     "صح. الـ variation هدف الـ Six Sigma، مش waste من بتوع الـ Lean. والميدترم استخدمها كفخ."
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
       "why": "من L7، الـ ISO 8 principles. اكتب الاسم وسطر لكل واحد. ماتلخبطهمش مع الـ 20 elements اللي جم في فاينل <bdi dir=\"ltr\">2025/26</bdi>. ‡ نسخة 2015 من الـ ISO 9001 فيها سبعة، لأنها دمجت الـ system approach في الـ process approach.",
       "ans": "الـ 8 quality management principles:<br>1. الـ <b>Customer focus</b>: افهم احتياجات العميل وحاول تعدّيها.<br>2. الـ <b>Leadership</b>: القادة بيعملوا بيئة الناس فيها مشاركة بالكامل.<br>3. الـ <b>Involvement of people</b>: الموظفين في كل المستويات بيساهموا في النجاح.<br>4. الـ <b>Process approach</b>: ندير الأنشطة كـ processes عشان النتايج تبقى ثابتة.<br>5. الـ <b>System approach to management</b>: ندير الـ processes المرتبطة ببعض كـ system واحد.<br>6. الـ <b>Continuous improvement</b>: التحسين هدف دايم.<br>7. الـ <b>Factual decision making</b>: القرارات مبنية على data وتحليل موثوق.<br>8. الـ <b>Mutually beneficial supplier relationships</b>: علاقة قوية مع الموردين بتفيد الطرفين."
      },
      {
       "why": "من L7، الـ five levels. وجه كمان في فاينل <bdi dir=\"ltr\">2025/26</bdi>. كلمة لكل level: فوضى، مشروع، process، أرقام، تحسين.",
       "ans": "الـ CMM فيه 5 levels، والمؤسسة بتطلعهم بالترتيب ومينفعش تنط واحد.<br>الـ <b>Level 1, Initial</b>: الـ processes مش منظمة وكلها ردود أفعال، فالـ project management مش مستقر.<br>الـ <b>Level 2, Repeatable</b>: فيه project management أساسي (planning و requirement control و product modifications) فالنجاح بيتكرر.<br>الـ <b>Level 3, Defined</b>: فيه processes موحدة على مستوى المؤسسة كلها، وكل مشروع بيظبطها عليه.<br>الـ <b>Level 4, Quantitatively Managed</b>: الـ processes بتتراقب بالإحصا، فنقدر نتوقع الأداء.<br>الـ <b>Level 5, Optimizing</b>: تحسين مستمر للـ process بأهداف بالأرقام، وإزالة أسباب الـ defects."
      },
      {
       "why": "من L8 و L10. السلايدات شارحة الـ DMAIC كله، بس الـ DMADV عارضة خطواته الخمسة بس، فالصفوف اللي عليها ‡ معلومات معروفة ضفناها إحنا. الجملة المهمة: الـ DMAIC بيحسّن الموجود، والـ DMADV بيصمم حاجة جديدة.",
       "ans": "<table><tr><th></th><th>DMAIC</th><th>DMADV</th></tr><tr><td>الخطوات</td><td><bdi dir=\"ltr\">Define, Measure, Analyze, <b>Improve, Control</b></bdi></td><td><bdi dir=\"ltr\">Define, Measure, Analyze, <b>Design, Verify</b></bdi></td></tr><tr><td>بنستخدمها لـ ‡</td><td>تحسين process <b>موجودة</b></td><td>عمل process أو product <b>جديد</b></td></tr><tr><td>الـ Analyze ‡</td><td>بيلاقي الـ root causes بتاعة الـ defects</td><td>بيقارن بين اختيارات الـ design</td></tr><tr><td>الخطوة الرابعة</td><td>الـ Improve: نشيل الأسباب ونجرّب الحل على sample</td><td>الـ Design: نصمم الـ process الجديدة على احتياجات العميل ‡</td></tr><tr><td>الخطوة الخامسة</td><td>الـ Control: نفضل نراقب عشان المشكلة ماترجعش</td><td>الـ Verify: نتأكد إن الـ design محقق احتياجات العميل ‡</td></tr><tr><td>مثال ‡</td><td>نقلل الـ bugs في الـ release process الحالية</td><td>خدمة دفع online جديدة</td></tr></table><b>المشترك</b>: الاتنين من الـ Six Sigma، والاتنين بيبدأوا بـ Define و Measure و Analyze، والاتنين بيعتمدوا على الـ data عشان يرضوا العميل."
      },
      {
       "why": "من L7، جدول الـ CMMI والـ ISO 9001. لو الوقت ضيق اكتب 4 صفوف: level ولا pass/fail، مفصّل ولا عام، software ولا أي مجال، re-appraisal ولا audit سنوي.",
       "ans": "<table><tr><th></th><th>CMMI</th><th>ISO 9001</th></tr><tr><td>التركيز</td><td>تحسين الـ process والـ maturity بتاعة المؤسسة</td><td>quality management system يحقق طلبات العميل والقوانين</td></tr><tr><td>مين عمله</td><td>الـ SEI في Carnegie Mellon University</td><td>الـ International Organization for Standardization</td></tr><tr><td>الشكل</td><td>5 maturity levels من Initial لـ Optimizing</td><td>مبني على الـ process والـ PDCA cycle والـ risk-based thinking</td></tr><tr><td>التفاصيل</td><td>practices مفصّلة</td><td>بيقول تعمل <b>إيه</b>، و<b>إزاي</b> دي على الشركة</td></tr><tr><td>التقييم</td><td>الـ Lead Appraiser بيدي level من <b>1 لـ 5</b></td><td>جهة اعتماد بتعمل audit: <b>pass أو fail</b></td></tr><tr><td>المدة</td><td>3 سنين وبعدها re-appraisal</td><td>3 سنين ومعاهم audit كل سنة</td></tr><tr><td>المجال</td><td>software و IT و defense و aerospace</td><td>أي مجال</td></tr><tr><td>التكلفة</td><td>عالية وبتاخد وقت أطول</td><td>متوسطة وأسرع</td></tr></table>"
      }
     ]
    },
    {
     "items": [
      {
       "why": "من L10، الـ eight wastes in software. اكتب كلمة TIMWOODS الأول، وبعدها سطر لكل حرف.",
       "ans": "الـ 8 wastes، وكلمتهم <b>TIMWOODS</b>:<br>1. الـ <b>Transportation</b>: الشغل بيتنقل بين ناس كتير، وكل hand-off ممكن يضيّع معلومة.<br>2. الـ <b>Inventory</b>: يعني features نصها خلصان، أو كود ماتعملوش merge ولا release.<br>3. الـ <b>Motion</b>: التنقل بين كذا task، أو meetings كتير.<br>4. الـ <b>Waiting</b>: مستني رد العميل أو موافقة أو build بطيء.<br>5. الـ <b>Overproduction</b>: يعني features العميل ماطلبهاش.<br>6. الـ <b>Over-processing</b>: كود معقد زيادة، أو documents محدش بيقراها.<br>7. الـ <b>Defects</b>: يعني bugs بتاخد وقت في التصليح.<br>8. الـ <b>Skills</b> اللي مش مستغلة: ناس شاطرة بتعمل شغل روتيني.<br>كلهم بيزوّدوا التكلفة ويبطّأوا الشغل من غير ما يضيفوا value للعميل."
      },
      {
       "why": "من L6، الـ nine common metrics. ونفس السؤال جه في فاينل <bdi dir=\"ltr\">2025/26</bdi>.",
       "ans": "الـ 9 metrics:<span class=\"ltr\">1. Code coverage</span><span class=\"ltr\">2. Bugs per line of code</span><span class=\"ltr\">3. Cyclomatic complexity</span><span class=\"ltr\">4. Function point analysis</span><span class=\"ltr\">5. Number of classes and interfaces</span><span class=\"ltr\">6. Cohesion</span><span class=\"ltr\">7. Coupling</span><span class=\"ltr\">8. Order of growth</span><span class=\"ltr\">9. Source lines of code</span>الـ metrics هي قواعد بنقيس بيها صفات الـ software. الـ <b>product metrics</b> بتقيس الـ product النهائي (حجم الكود)، والـ <b>process metrics</b> بتقيس طريقة التطوير (الوقت)."
      },
      {
       "why": "من L9، الـ four types وجدول المقارنة. كلمة objectives ممكن تكون هدف كل نوع أو أهداف الـ maintenance كلها، فاكتب الاتنين.",
       "ans": "الـ <b>software maintenance</b> هي تعديل الـ software بعد التسليم عشان نصلّح faults أو نحسّنه أو نخليه يناسب البيئة.<table><tr><th>النوع</th><th>يعني إيه</th><th>الهدف</th><th>مثال</th></tr><tr><td><b>Corrective</b></td><td>تصليح fault في كود موجود</td><td>نصلّح الـ defects والـ errors</td><td>الـ login مش شغال</td></tr><tr><td><b>Adaptive</b></td><td>تغيير الـ software عشان يمشي مع البيئة</td><td>يفضل compatible</td><td>OS update</td></tr><tr><td><b>Perfective</b></td><td>إضافة requirements جديدة أو متغيرة</td><td>نحسّن الـ features والـ performance</td><td>الـ dark mode</td></tr><tr><td><b>Preventive</b></td><td>نتعامل مع مشاكل المستقبل بدري (re-engineering و documenting)</td><td>نقلل مخاطر المستقبل</td><td>الـ security audit</td></tr></table><b>الأهداف العامة</b>: نصلّح الـ errors، ونحسّن الـ functions، ونعمل update للـ software، ونخليه يناسب تغييرات البيئة، عشان الـ system يفضل مرضي للـ users."
      },
      {
       "why": "من L4، الـ OOP testing ومثال الـ stack: دي رسمة المحاضرة نفسها. فاينل <bdi dir=\"ltr\">2025/26</bdi> طلب نفس الـ 14 pair على queue (insert و delete). وعشان تطلّعهم: امسك كل سهم واكتب كل method ممكن تيجي بعده.",
       "ans": "الـ OOP محتاج نختبر الـ <b>interactions بين الـ methods</b>. وفيه طريقتين:<br>1. الـ <b>Method-message (MM) testing</b>: كل method call يتجرّب مرة على الأقل. ده أبسط criterion، و does not subsume statement coverage.<br>2. الـ <b>Function pair (FP) testing</b>: نجرّب كل تتابع ممكن من <b>اتنين</b> method calls، من الـ state machine diagram.<br><br><b>التطبيق على الرسمة</b> (stack والـ states بتاعته Empty و Normal و Full):<br>الـ <b>MM</b>: التتابع <bdi dir=\"ltr\"><b>new (create), push, pop</b></bdi> بينادي كل method مرة.<br>الـ <b>FP</b>، 14 pair:<span class=\"ltr\">1. new – pop (on empty, error)</span><span class=\"ltr\">2. new – push</span><span class=\"ltr\">3. push (from empty) – push</span><span class=\"ltr\">4. push (from empty) – pop</span><span class=\"ltr\">5. push (normal→normal) – push (still normal)</span><span class=\"ltr\">6. push (normal→normal) – push (into full)</span><span class=\"ltr\">7. push (normal→normal) – pop</span><span class=\"ltr\">8. push (normal→full) – push (error)</span><span class=\"ltr\">9. push (normal→full) – pop</span><span class=\"ltr\">10. pop (normal→normal) – push (still normal)</span><span class=\"ltr\">11. pop (normal→normal) – pop (still normal)</span><span class=\"ltr\">12. pop (normal→normal) – pop (into empty)</span><span class=\"ltr\">13. pop (into empty) – push</span><span class=\"ltr\">14. pop (into empty) – pop (error)</span>"
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ CMM هو الـ standard framework لتقييم الـ maturity بتاعة الـ software process (L7). ونفس السؤال جه في فاينل <bdi dir=\"ltr\">2025/26</bdi>.",
       "ow": [
        "الـ Lean بيشيل الـ waste من الشغل (L10)، مش بيقيّم الـ software process.",
        "الـ ISO 9000 ده 20 quality element موثقين لأي مؤسسة، مش الطريقة المفضلة لتقييم الـ software (L7).",
        "الـ Six Sigma بيقلل الـ variation والـ defects بالإحصا (L8)، مش بيدي تقييم للـ software process.",
        null
       ]
      },
      {
       "why": "الـ corrective maintenance بتاخد كود موجود وتصلّح فيه fault (L9). والسلايد مسمياها Bug Fixing.",
       "ow": [
        "الـ adaptive بتمشي مع تغيير البيئة، زي operating system جديد (L9).",
        "الـ preventive بتتحرك قبل ما المشكلة تظهر (L9).",
        "الـ perfective بتضيف features أو بتحسّن الـ performance (L9).",
        null
       ]
      },
      {
       "why": "البيئة اتغيرت والـ software بيمشي وراها. والـ OS updates هي مثال السلايد نفسه على الـ adaptive (L9).",
       "ow": [
        null,
        "مفيش حاجة بايظة هنا، والـ corrective بتصلّح fault (L9).",
        "الـ user ماطلبش feature جديدة ولا سرعة أكتر، فمش perfective (L9).",
        "الـ preventive بتشتغل على مشاكل المستقبل، مش على operating system جديد نزل فعلًا (L9)."
       ]
      },
      {
       "why": "الـ perfective بتنفّذ requirements جديدة أو متغيرة من الـ user وبتحسّن جودة الـ software (L9)، يعني features وسرعة وكفاءة.",
       "ow": [
        null,
        "نقل الكود لـ hardware جديد ده adaptive، لأن البيئة هي اللي اتغيرت (L9).",
        "تصليح الـ crashes ده corrective، أو preventive لو الـ fault لسه مستخبي (L9).",
        "مغرية، لأن السلايد حاطة الـ restructuring تحت الـ perfective برضه. بس الأساس هو الـ enhancement، وده أول اختيار."
       ]
      },
      {
       "why": "الـ preventive بتتوقع مشاكل المستقبل وبتحسّن الـ maintainability (L9). والـ latent fault هو عيب موجود بس لسه ماعملش error.",
       "ow": [
        "الـ errors اللي بتحصل فعلًا شغل الـ corrective (L9).",
        "الـ interface الجديدة تعتبر enhancement، يعني perfective (L9).",
        null,
        "النقل لـ platform جديدة ده adaptive (L9)."
       ]
      },
      {
       "why": "الـ maintenance بتاخد <bdi dir=\"ltr\">40–70%</bdi> من تكلفة الـ life cycle، و<bdi dir=\"ltr\">67%</bdi> في رسمة السلايد (L9). الميدترم كان كاتب السؤال ده والاختيارات أنواع الـ maintenance الأربعة. هنا الاختيارات stages فعلًا، فالإجابة واضحة.",
       "ow": [
        "الـ unit testing بـ <bdi dir=\"ltr\">7%</bdi> والـ integration بـ <bdi dir=\"ltr\">8%</bdi> في رسمة السلايد (L9).",
        "الـ coding بـ <bdi dir=\"ltr\">5%</bdi> بس (L9).",
        null,
        "الـ design بـ <bdi dir=\"ltr\">6%</bdi> (L9)."
       ]
      },
      {
       "why": "رضا العميل هو هدف الـ Lean (L10) والـ Six Sigma (L8)، فلو قلّ عمره ما يبقى ميزة.",
       "ow": [
        "تحسين الـ process هو قلب الـ DMAIC (L8).",
        null,
        "الـ Six Sigma معمول أصلًا عشان يقلل الـ defects (L8).",
        "لما الـ defects والـ waste يقلّوا، الـ product بيبقى أحسن (L10)."
       ]
      },
      {
       "why": "الـ Six Sigma بيسمح بـ <bdi dir=\"ltr\">3.4</bdi> defects في المليون (L8):<span class=\"ltr\">3.4 ÷ 1,000,000 = 0.00034%</span><span class=\"ltr\">100 − 0.00034 = 99.99966%</span>",
       "ow": [
        "<bdi dir=\"ltr\">99.8%</bdi> معناها <bdi dir=\"ltr\">2,000</bdi> defect في المليون، أكتر بكتير من <bdi dir=\"ltr\">3.4</bdi> (L8).",
        null,
        "<bdi dir=\"ltr\">99.05%</bdi> معناها <bdi dir=\"ltr\">9,500</bdi> defect في المليون (L8).",
        "<bdi dir=\"ltr\">99.1%</bdi> معناها <bdi dir=\"ltr\">9,000</bdi> defect في المليون (L8)."
       ]
      },
      {
       "why": "الـ Lean Six Sigma بيحسّن processes بتتكرر وتتقاس (L10). واختيار أحسن موظف في السنة حكم بيحصل مرة واحدة.",
       "ow": [
        "الـ healthcare فيه processes بتتكرر وتتقاس، زي وقت الانتظار.",
        "الشغل الإداري كله processes ممكن تبقى أسرع وأنضف.",
        "السلايد كاتبة الـ supply chain and logistics في الـ applications (L10).",
        null
       ]
      },
      {
       "why": "الـ Measure بيجمع data عن الوضع الحالي ويحسب الـ sigma level الحالي (L10). الرقم ده هو الـ baseline اللي بنقارن بيه بعد كده.",
       "ow": [
        "الـ Define بيقول المشكلة إيه ويكوّن الـ team، قبل ما نجمع أي data (L8).",
        "الـ Improve بييجي بعد ما نعرف الـ baseline والأسباب (L8).",
        "الـ Analyze بيستخدم الـ data اللي اتقاست عشان يلاقي الـ root causes (L8).",
        null,
        "الـ Control بيقارن بـ baseline موجود من الأول (L8)."
       ]
      },
      {
       "why": "الـ Control بيفضل يراقب الـ process ويقيس باستمرار ويصلّح أي deviation في وقته، عشان المشكلة القديمة ماترجعش (L8 و L10).",
       "ow": [
        null,
        "الـ Measure بيبص على الوضع الحالي، قبل ما يبقى فيه حل (L8).",
        "الـ Analyze بيدوّر على الـ root causes (L8).",
        "الـ Improve بيعمل الحل ويجرّبه. متابعته مع الوقت هي الـ Control (L8).",
        "الـ Define أول خطوة: المشكلة والـ team (L8)."
       ]
      },
      {
       "why": "الـ DMAIC بيبدأ بتكوين team (L8)، والناس اللي بتعمل الشغل هي اللي عارفة الـ waste والـ defects فين ‡. والتلات اختيارات التانية غلط من المحاضرة نفسها.",
       "ow": [
        null,
        "كلمة exclusively هي الفخ. التوفير واحد من المكاسب، بس الهدف رضا العميل و waste أقل و defects أقل (L10).",
        "بيبدأوا بالمشكلة (Define). والحل بييجي بس في الـ Improve (L8).",
        "مفيش مدة ثابتة، الوقت على حسب المشكلة."
       ]
      },
      {
       "why": "كل ما الـ process تتغير أكتر، نتايج أكتر بتطلع بره اللي العميل بيقبله. عشان كده الـ Six Sigma بيقلل الـ variation (L8).",
       "ow": [
        "كل process فيها variation، حتى الخدمات والـ software.",
        "الـ variation بتخلي الـ process أصعب تتوقعها، مش أسرع.",
        null,
        "الـ 8 wastes هما TIMWOODS، والـ variation مش منهم (L10)."
       ]
      },
      {
       "why": "إنك تفحص نفس الوحدة كذا مرة ده شغل أكتر من اللي العميل محتاجه. المحاضرة مسمياه over-processing (L10)، والـ extra-processing هو نفسه.",
       "ow": [
        "الـ defect هو bug في الـ product. الـ waste هنا هو تكرار الفحص (L10).",
        "الـ overproduction إنك تعمل أكتر من المطلوب، زي features محدش طلبها (L10).",
        null,
        "الـ inventory شغل واقف ماخلصش، زي كود ماتعملوش merge (L10)."
       ]
      },
      {
       "why": "كلمة fault أو bug معناها corrective (L9).",
       "ow": [
        "الـ adaptive بتمشي مع تغيير البيئة (L9).",
        null,
        "الـ perfective بتضيف أو بتحسّن features (L9).",
        "الـ preventive بتتحرك قبل ما الـ fault يعمل مشكلة (L9)."
       ]
      },
      {
       "why": "كلمتين compatible و environment معناهم adaptive. وهدفها في جدول المحاضرة هو maintain compatibility (L9).",
       "ow": [
        "الـ corrective بتصلّح faults (L9).",
        null,
        "الـ perfective بتمشي ورا طلبات الـ users، مش البيئة (L9).",
        "الـ preventive بتقلل مخاطر المستقبل (L9)."
       ]
      },
      {
       "why": "الـ user requirements الجديدة أو المتغيرة هي تعريف الـ perfective (L9).",
       "ow": [
        "الـ corrective بترجّع الكود للـ requirements المكتوبة، ومش بتضيف جديد (L9).",
        "الـ adaptive بترد على تغيير في البيئة، مش في احتياجات الـ user (L9).",
        "الـ preventive بتجهّز لمشاكل المستقبل (L9).",
        null
       ]
      },
      {
       "why": "كلمة future معناها preventive. وهدفها في جدول المحاضرة هو reduce future risks (L9).",
       "ow": [
        "الـ corrective بتشتغل بعد ما المشكلة تحصل (L9).",
        "الـ adaptive بتشتغل لما البيئة تتغير (L9).",
        "الـ perfective بتحسّن الـ features والـ performance (L9).",
        null
       ]
      },
      {
       "why": "الـ Lean بيزوّد الـ customer value عن طريق إنه يشيل الـ waste (L10).",
       "ow": [
        null,
        "الـ Six Sigma بيشتغل على الـ variation والـ defects (L10).",
        "الـ 5S أداة واحدة بتنظّم مكان الشغل. الـ model كله هو الـ Lean.",
        "الـ Kaizen أداة واحدة: تحسينات صغيرة مستمرة. الـ model كله هو الـ Lean."
       ]
      },
      {
       "why": "كلمات statistics و variation و defects معناها Six Sigma (L8). وفي جدول المحاضرة: الـ Lean بيشيل الـ waste، والـ Six Sigma بيقلل الـ variation (L10).",
       "ow": [
        null,
        "الـ Lean بيشيل الـ waste ويسرّع الشغل (L10).",
        "الـ 5S بينظّم مكان الشغل، ومش بيستخدم إحصا.",
        "الـ Kaizen تحسينات صغيرة مستمرة، مش إحصا."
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
       "why": "الـ CMM هو الـ standard framework لتقييم الـ process maturity؛ والـ summary بيقول <bdi dir=\"ltr\">«CMM is the widely used and preferred software method of evaluation»</bdi> (L7).",
       "ow": [
        null,
        "الـ ISO 9000 ده مجموعة generic من 20 quality element موثقين لأي organization، مش الطريقة المفضلة لتقييم الـ software processes (L7).",
        "الـ Six Sigma ده method إحصائي لتقليل الـ process variation والـ defects (L8)، مش طريقة لتقييم الـ software.",
        "الـ SPICE (<bdi dir=\"ltr\">ISO/IEC&nbsp;15504</bdi>) مبادرة لتقييم الـ process من 1993، بس المحاضرة بتقول إن الـ CMM هو الـ widely used and preferred method."
       ]
      },
      {
       "why": "الـ CMM فيه خمس levels (L7):<span class=\"ltr\">Initial, Repeatable, Defined, Quantitatively Managed, Optimizing</span>",
       "ow": [
        "تلاتة قليلين؛ الـ CMM فيه خمسة (L7):<span class=\"ltr\">Initial, Repeatable, Defined, Quantitatively Managed, Optimizing</span>",
        null,
        "أربعة ناقصين واحد؛ الـ CMM ده incremental model من خمس levels آخرها Level 5 Optimizing (L7).",
        "مفيش level سادس؛ الـ 6 دي عدد الـ structure components بتاعة الـ CMM، أما الـ maturity levels فخمسة (L7)."
       ]
      },
      {
       "why": "الـ ISO 9000 فيه 20 key element (من أول الـ management responsibility والـ quality systems لحد الـ statistical techniques)، وكل واحد لازم يتوثق بشكل واضح وكامل عشان تثبت الـ compliance (L7).",
       "ow": [
        "الـ CMM مبني من 5 maturity levels و 6 structure components، مش 20 element (L7).",
        "الـ Six Sigma متنظم حوالين phases الـ DMAIC، مش 20 element (L8).",
        null,
        "الـ SPICE متعرّف بـ 3 objectives لتقييم الـ software process، مش 20 element (L7)."
       ]
      },
      {
       "why": "الـ ISO 9000 «بيشجع الـ continuous improvement والـ product reliability والاعتراف الدولي»، والـ summary بيقول <bdi dir=\"ltr\">«ensures consistent processes, reduces errors and risks, increases customer trust»</bdi>. ممكن حد يقول Six Sigma برضه (رضا العميل)، بس ده إجابة سؤال #5، فالـ ISO 9000 هو الأنسب هنا.",
       "ow": [
        "الـ CMM بيقيّم ويحسّن الـ process maturity على خمس levels؛ المحاضرة مابتوصفهوش إنه بيقلل الأخطاء ويزوّد ثقة العميل.",
        "الـ SPICE ده standard framework لتقييم الـ software process؛ مش متقال عليه إنه بيقلل الأخطاء ويبني ثقة العميل.",
        "الـ Six Sigma فعلًا بيحسّن الـ processes عشان رضا العميل، بس هدفه المميز (سؤال 5) هو تقليل الـ variation لحد zero defects؛ والـ summary بيربط الصياغة دي بالـ ISO 9000.",
        null
       ]
      },
      {
       "why": "في L8: الـ Six Sigma بيقلل الـ process variation لـ 3.4 defects لكل مليون؛ وهدفه zero defects (<bdi dir=\"ltr\">«zero&nbsp;default»</bdi>).",
       "ow": [
        null,
        "الـ SPICE (<bdi dir=\"ltr\">ISO/IEC&nbsp;15504</bdi>) ده standard لتقييم الـ software process (L7)؛ مش هدفه zero defects عن طريق تقليل الـ variation.",
        "الـ CMM ده maturity framework من خمس levels (L7)، مش method إحصائي لتقليل الـ process variation.",
        "الـ ISO 9000 مجموعة من 20 quality element موثقين (L7)؛ تقليل الـ variation لـ 3.4 defects لكل مليون ده الـ Six Sigma (L8)."
       ]
      },
      {
       "why": "الـ Verification: «هل إحنا بنبني الـ product صح؟»، وبنتأكد منه مقارنة بالـ specification (L2).",
       "ow": [
        null,
        "الـ Validation بيتأكد إن الـ software بيحقق requirements الـ <b>user</b> (<bdi dir=\"ltr\">«are we building the right product?»</bdi>)، مش الـ specification بتاعته (L2).",
        "الـ Design ده development activity بيحدد الـ structure بتاع الـ software؛ مش process للتأكد والمراجعة.",
        "الـ Requirements هي الحاجة اللي بنقارن بيها الـ software، مش process للتأكد؛ والتأكد مقارنة بالـ specification اسمه verification."
       ]
      },
      {
       "why": "الـ QA هو النشاط اللي على مستوى الـ organization كلها (بالـ processes والـ standards والـ prevention) واللي بيضمن products بـ quality (L6). أما الـ QC فبيفلتر الـ product بس.",
       "ow": [
        null,
        "الـ QC مركز على الـ product وبيشتغل reactive: بيفحص المنتج ويفلتر الـ defects، مش النشاط اللي بيضمن الجودة على مستوى الـ organization كلها (L6).",
        "الـ Code coverage ده white-box technique وواحد من الـ SQA metrics (L3 و L6)، مش quality activity على مستوى الـ organization.",
        "الـ Data coverage ده dynamic white-box technique بيتتبع الـ data جوه الـ code (L3)، مش نشاط على مستوى الـ organization."
       ]
      },
      {
       "why": "الـ Validation: «هل إحنا بنبني الـ product الصح؟»، زي الـ user acceptance testing (L2).",
       "ow": [
        null,
        "الـ Verification بيقارن الـ product بالـ <b>specification</b> بتاعته (<bdi dir=\"ltr\">«are we building the product right?»</bdi>)، مش بـ requirements الـ user (L2).",
        "الـ Design ده development activity بيحدد الـ structure بتاع الـ software؛ مش process للتأكد والمراجعة.",
        "الـ Requirements هي اللي بنقارن بيها الـ product، مش الـ process نفسها؛ والتأكد مقارنة باحتياجات الـ user اسمه validation."
       ]
      },
      {
       "why": "الـ formal review بيشمل الـ peer review والـ walkthrough والـ inspection (L3).",
       "ow": [
        null,
        "الـ Peer review ده واحد من التلات formal reviews جنب الـ inspection، مش الـ stage اللي الـ inspections تحتها (L3).",
        "الـ Code coverage (الـ statement والـ path والـ condition) ده dynamic white-box testing وبيشغّل الـ code؛ أما الـ inspection فـ static (L3).",
        "الـ Data coverage (الـ data flow والـ sub-boundaries والـ error forcing) ده dynamic white-box testing؛ أما الـ inspection فـ formal review (L3)."
       ]
      },
      {
       "why": "الـ 3 أسباب للـ standards والـ guidelines، وهما الـ reliability والـ <bdi dir=\"ltr\">readability/maintainability</bdi> والـ portability (L3).",
       "ow": [
        "الـ Scalability مش من الـ 3 أسباب بتوع الـ standards والـ guidelines، وهما الـ reliability والـ <bdi dir=\"ltr\">readability/maintainability</bdi> والـ portability (L3).",
        null,
        "الـ Usability مش من الـ 3 أسباب بتوع الـ standards والـ guidelines، وهما الـ reliability والـ <bdi dir=\"ltr\">readability/maintainability</bdi> والـ portability (L3).",
        "الـ Compatibility مش في الـ list؛ السبب القريب منها هو الـ portability (الـ code يشتغل على hardware و compilers مختلفة) (L3)."
       ]
      },
      {
       "why": "دور الـ tester: يشيل مسؤولية الـ bugs، يتابعها، ويقنع الـ developers إنهم يصلحوها (L6).",
       "ow": [
        "إنك تلاقي الـ bugs ده نص الدور بس: الـ tester لازم كمان يتابعها ويقنع الـ team يصلحوها (L6).",
        "تصليح الـ bugs ده debugging وبيعمله الـ developers؛ الـ tester بيلاقي الـ bugs ويتابعها ويتأكد إنها اتصلحت (L3 و L6).",
        null,
        "كتابة الـ code شغل الـ developers؛ هدف الـ tester إنه يلاقي الـ bugs ويتأكد إنها اتصلحت (L6)."
       ]
      },
      {
       "why": "حسب الـ BVA والـ EP:<br>• الـ 9000 هي الـ invalid boundary (لازم تترفض).<br>• الـ 9001 هي الـ valid boundary.<br>• الـ 9999 قيمة valid.<br>كلهم test cases مفيدة، وده متوافق مع الـ summary key.",
       "ow": [
        "الـ 9000 test مطلوب (الـ invalid boundary، لازم يترفض) بس مش هو الوحيد؛ الـ 9001 والـ 9999 كمان test cases valid.",
        "الـ 9001 هو الـ valid left boundary، بس مش الحالة المفيدة الوحيدة؛ الـ 9000 (invalid boundary) والـ 9999 (قيمة valid) كمان tests.",
        "الـ 9999 قيمة valid من الـ accepted class، بس الـ 9000 (invalid boundary) والـ 9001 (valid boundary) كمان tests مطلوبة.",
        null
       ]
      },
      {
       "why": "الحالة <bdi dir=\"ltr\">X=2, Y=0</bdi> بس هي اللي بتخلي جزئين الـ AND يبقوا true، فـ <bdi dir=\"ltr\">A=A/X</bdi> بتتنفذ.",
       "ow": [
        "مع الـ AND لازم الجزئين يبقوا true؛ والحالتين <bdi dir=\"ltr\">X=3, y=1</bdi> و <bdi dir=\"ltr\">X=2, y=1</bdi> فيهم <bdi dir=\"ltr\">Y≠0</bdi>، فبيعدّوا <bdi dir=\"ltr\">A=A/X</bdi>، فمش كل الاختيارات شغالة.",
        "القيمة <bdi dir=\"ltr\">Y=1</bdi> بتخلي الشرط <bdi dir=\"ltr\">(Y=0)</bdi> false، فالـ AND بيفشل والـ <bdi dir=\"ltr\">A=A/X</bdi> عمرها ما بتتنفذ؛ والـ statement coverage محتاج كل statement يتنفذ.",
        "الشرط <bdi dir=\"ltr\">X&gt;1</bdi> متحقق، بس <bdi dir=\"ltr\">Y=1</bdi> بتخلي <bdi dir=\"ltr\">(Y=0)</bdi> false، فالـ AND بيفشل والـ <bdi dir=\"ltr\">A=A/X</bdi> بتتعدّى.",
        null
       ]
      },
      {
       "why": "مع الـ OR، كل اختيار بيخلي جزء واحد على الأقل true، فـ <bdi dir=\"ltr\">A=A+1</bdi> بتتنفذ في التلاتة.",
       "ow": [
        "ده شغال (<bdi dir=\"ltr\">X=2</bdi> بتخلي الـ OR true)، بس الحالتين التانيين شغالين برضه، فـ <bdi dir=\"ltr\">«All&nbsp;answers»</bdi> هو الاختيار الكامل.",
        "ده شغال (الجزئين true)، بس الحالات التانية كمان بتنفذ <bdi dir=\"ltr\">A=A+1</bdi>، فـ <bdi dir=\"ltr\">«All answers»</bdi> هو الاختيار الكامل.",
        "ده شغال، لأن <bdi dir=\"ltr\">y=2 &gt; 1</bdi> بتخلي الـ OR true، بس الحالات التانية كمان بتنفذ <bdi dir=\"ltr\">A=A+1</bdi>، فـ <bdi dir=\"ltr\">«All answers»</bdi> هو الاختيار الكامل.",
        null
       ]
      },
      {
       "why": "مع <bdi dir=\"ltr\">X=2, Y=0, A=4</bdi> بيحصل:<span class=\"ltr\">A = 4/2 = 2</span>وبعدين <bdi dir=\"ltr\">X=2</bdi> بتبقى true فـ <bdi dir=\"ltr\">A=3</bdi>، والـ statements الاتنين بيتنفذوا.<br>الاختيار (A) بيدي <bdi dir=\"ltr\">A=1/3</bdi> والـ IF التاني بيبقى false.<br>والاختيار (B) بيخلي أول IF يبقى false.",
       "ow": [
        "أول IF بيبقى true، فـ <bdi dir=\"ltr\">A = 1/3</bdi>.<br>وفي تاني IF، <bdi dir=\"ltr\">X≠2</bdi> و <bdi dir=\"ltr\">A=0.33</bdi> مش أكبر من 1، فـ <bdi dir=\"ltr\">A=A+1</bdi> بتتعدّى؛ يعني مش كل الـ statements اتنفذت.",
        "القيمة <bdi dir=\"ltr\">X=0</bdi> بتخلي <bdi dir=\"ltr\">X&gt;1</bdi> false، فـ <bdi dir=\"ltr\">A=A/X</bdi> بتتعدّى (حتى لو <bdi dir=\"ltr\">A=4</bdi> بعد كده بتنفذ <bdi dir=\"ltr\">A=A+1</bdi>).",
        "الحالة <bdi dir=\"ltr\">X=2, Y=0, A=4</bdi> بس هي اللي بتنفذ الـ statements الاتنين؛ وكل واحدة من التانيين بتعدّي واحد، فمش كل الإجابات شغالة.",
        null
       ]
      },
      {
       "why": "الـ Dynamic testing معناه إنك تشغّل الـ software وتستخدمه (L2).",
       "ow": [
        "الـ <bdi dir=\"ltr\">«Requirement testing»</bdi> مش مصطلح من المحاضرة؛ المحاضرة بتقسم الـ testing لـ static (مش شغال) و dynamic (شغال) (L2).",
        "الـ Static testing بيفحص حاجة <b>مش</b> شغالة، زي مراجعة الـ spec أو الـ code (L2).",
        "الـ <bdi dir=\"ltr\">«Analysis testing»</bdi> مش مصطلح من المحاضرة؛ اختبار الـ software وهو شغال اسمه dynamic testing (L2).",
        null
       ]
      },
      {
       "why": "الـ Guidelines بتساعد تمشي على الـ standards ومش mandatory (L3).",
       "ow": [
        "الـ Standards هي rules إلزامية لازم نلتزم بيها، فإنك تحطها مع الـ guidelines غلط (L3).",
        "الـ Standards هي الـ rules الإلزامية؛ أما التعليمات اللي مش إلزامية أوي فهي الـ guidelines (L3).",
        null,
        "المحاضرة بتدي إجابة مباشرة: الـ guidelines بتساعدك تمشي على الـ standards ومش mandatory أوي (L3)."
       ]
      },
      {
       "why": "الـ Standards هي rules لازم نلتزم بيها (L3).",
       "ow": [
        "الـ Guidelines بتساعد الواحد يمشي على الـ standards بس، ومش mandatory أوي (L3).",
        null,
        "الـ standards بس هي اللي mandatory؛ الـ guidelines مش إلزامية أوي (L3).",
        "المحاضرة بتدي إجابة مباشرة: الـ standards هي rules لازم نلتزم بيها (L3)."
       ]
      },
      {
       "why": "في L4:<span class=\"ltr\">«a simple sequence of create, push, and pop might achieve MM testing».</span>",
       "ow": [
        null,
        "الـ stack فيه push مش insert، فالـ push عمره ما بيتختبر؛ والـ MM محتاج كل method تتنادى مرة: create و push و pop (L4).",
        "الـ pop عمرها ما بتتنادى، فيه method مش متختبرة؛ الـ MM testing محتاج create و push و pop (L4).",
        "الـ insert مش method في الـ stack والـ pop ناقصة؛ الـ MM sequence في المحاضرة هي create و push و pop (L4)."
       ]
      },
      {
       "why": "دول التلات أجزاء بتوع الـ static white-box testing (L3).",
       "ow": [
        null,
        "الـ Dynamic white-box بيغطي testing the pieces والـ data coverage والـ code coverage، ودول بيشغّلوا الـ code؛ أما الـ reviews فـ static (L3).",
        "الـ Static black-box بيراجع الـ specification (زي الـ user manual) من غير ما يعرف الـ code؛ أما الـ phases دي فبتفحص الـ code (L3).",
        "الـ Dynamic black-box بيشغّل الـ software من غير ما يعرف الـ code؛ أما الـ formal والـ code reviews فبيفحصوا الـ code من غير ما يشغّلوه (L3)."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "في L7 <bdi dir=\"ltr\">«Five Levels of CMM»</bdi> وجدول Table 1. اذكر أسامي الخمسة بالترتيب.",
       "ans": "الـ <b>Level <bdi dir=\"ltr\">1 – Initial</bdi></b> (inconsistent management): الـ processes بتبقى ad-hoc و unstructured و reactive ومش ثابتة؛ الـ project management مش مستقر؛ ومفيش processes مطلوبة.<br>الـ <b>Level <bdi dir=\"ltr\">2 – Repeatable</bdi></b> (project management): الـ basic project management (الـ planning والـ requirement control والـ product modifications) بيدي نجاح بيتكرر؛ بنخطط للمشاريع ونتابعها، وبندير الـ suppliers والـ configurations.<br>الـ <b>Level <bdi dir=\"ltr\">3 – Defined</bdi></b> (process management): فيه processes standard بتتحدد وبتتحسن على مستوى الـ organization كلها؛ والـ teams بتعدلها على مقاسها؛ و training على مستوى الـ organization.<br>الـ <b>Level <bdi dir=\"ltr\">4 – Quantitatively</bdi> Managed</b> (capability management): الـ processes متحكم فيها بـ statistical و quantitative techniques؛ الأداء ممكن نتوقعه؛ capability baselines؛ و variation قليلة جدًا.<br>الـ <b>Level <bdi dir=\"ltr\">5 – Optimizing</bdi></b> (change management): بيحصل continuous process improvement عن طريق تطويرات incremental و innovative بـ quantitative goals؛ وبنشيل أسباب الـ defects.<br>الـ levels بتتطلع بالترتيب ومينفعش ننط أي level."
      },
      {
       "why": "الـ slides بتاعة الـ DMAIC في L8. ممكن تزود الـ principles أو الـ belts عشان تفاصيل أكتر.",
       "ans": "الـ Six Sigma هو statistical management methodology بيقلل الـ process variation لـ <b>3.4 defects لكل مليون</b> أو أقل (الهدف: zero defects). بيستخدم الـ <b>DMAIC</b>:<br>الـ <b>Define</b>: نحدد المشكلة بدقة (الـ level، الـ location، الـ financial impact) ونكوّن team.<br>الـ <b>Measure</b>: نقيس الأداء مقارنة بمتطلبات العملاء بـ statistical tools.<br>الـ <b>Analyze</b>: نلاقي الـ root causes، نرتبها حسب التأثير، ونصنفها.<br>الـ <b>Improve</b>: نغير الـ processes عشان نشيل الـ defects والتكلفة والهدر؛ ونجرب الحلول على sample.<br>الـ <b>Control</b>: نراقب باستمرار، نقيس، ونصحح الانحرافات في وقتها."
      }
     ]
    },
    {
     "items": [
      {
       "why": "في L7. طريقة حفظ بالمجموعات: الإدارة (<bdi dir=\"ltr\">1–3</bdi>)، الـ design والـ docs والشرا (<bdi dir=\"ltr\">4–7</bdi>)، الـ product والـ process (<bdi dir=\"ltr\">8–13</bdi>)، التصحيح والـ logistics (<bdi dir=\"ltr\">14–15</bdi>)، السجلات والـ audits والناس (<bdi dir=\"ltr\">16–18</bdi>)، ما بعد البيع والإحصاء (<bdi dir=\"ltr\">19–20</bdi>).",
       "ans": "الـ 20 element هما:<br>(1) الـ Management responsibility<br>(2) الـ Quality systems<br>(3) الـ Contract review<br>(4) الـ Design control<br>(5) الـ Documentation &amp; data control<br>(6) الـ Purchasing<br>(7) الـ Customer-supplied product control<br>(8) الـ Product identification &amp; traceability<br>(9) الـ Process control<br>(10) الـ Inspection &amp; testing<br>(11) الـ <bdi dir=\"ltr\">Inspection/measuring</bdi> equipment<br>(12) الـ Inspection &amp; test status<br>(13) الـ Control of non-conforming product<br>(14) الـ Corrective &amp; preventive action<br>(15) الـ <bdi dir=\"ltr\">Handling/storage/packaging/delivery</bdi><br>(16) الـ Quality records<br>(17) الـ Internal quality audits<br>(18) الـ Training<br>(19) الـ Servicing<br>(20) الـ Statistical techniques."
      },
      {
       "why": "في L6 <bdi dir=\"ltr\">«Examples of Common Metrics»</bdi>.",
       "ans": "أشهر الـ metrics:<br>(1) الـ Code coverage<br>(2) الـ Bugs per line of code<br>(3) الـ Cyclomatic complexity<br>(4) الـ Function point analysis<br>(5) الـ Number of classes and interfaces<br>(6) الـ Cohesion<br>(7) الـ Coupling<br>(8) الـ Order of growth<br>(9) الـ Source lines of code.<br>(الـ Metrics هي rules لقياس الـ software attributes. الـ Product metrics بتقيس الـ final product؛ والـ process metrics بتقيس الـ development process.)"
      }
     ]
    },
    {
     "items": [
      {
       "why": "ده مثال الـ stack بتاع المحاضرة بس الـ push بقت insert والـ pop بقت delete. الـ queue diagram فيه نفس الـ states (Empty و Normal و Full) ونفس الـ transitions.",
       "ans": "الـ <b>MM</b>: الـ sequence البسيطة <b>create (new) و insert و delete</b> بتنادي كل method مرة واحدة على الأقل.<br>الـ <b>Function pairs</b> (نفس pattern الـ stack، وعددهم 14 pair):<span class=\"ltr\">(1) new – delete (على empty، error)</span><span class=\"ltr\">(2) new – insert</span><span class=\"ltr\">(3) insert (from empty) – insert</span><span class=\"ltr\">(4) insert (from empty) – delete</span><span class=\"ltr\">(5) insert (normal→normal) – insert (لسه normal)</span><span class=\"ltr\">(6) insert (normal→normal) – insert (بقى full)</span><span class=\"ltr\">(7) insert (normal→normal) – delete</span><span class=\"ltr\">(8) insert (normal→full) – insert (error)</span><span class=\"ltr\">(9) insert (normal→full) – delete</span><span class=\"ltr\">(10) delete (normal→normal) – insert (لسه normal)</span><span class=\"ltr\">(11) delete (normal→normal) – delete (لسه normal)</span><span class=\"ltr\">(12) delete (normal→normal) – delete (بقى empty)</span><span class=\"ltr\">(13) delete (into empty) – insert</span><span class=\"ltr\">(14) delete (into empty) – delete (error)</span>"
      },
      {
       "why": "في L5 الأجزاء 2 و 8.3.",
       "ans": "<b>(1) الـ Black-box</b>: الـ <b>text</b> (الجمهور، الـ terminology، الدقة، الـ spelling، بيانات التواصل)، الـ <b>hyperlinks</b> (الـ destination الصح، نفس الـ window أو window جديدة، واضحة، e-mail links)، الـ <b>graphics</b> (بتتحمل وبتظهر صح)، الـ <b>forms</b> (متحطة صح، الحجم صح، بتقبل الـ data الصح، بترفض الـ data الغلط).<br><b><br>(2) الـ Gray-box</b> ممكن عشان الـ web pages متبنية من HTML و scripts الـ tester يقدر يشوفها (view source) وهو لسه بيختبر من ناحية الـ user، فينفع نخلط الـ black-box بالـ white-box. الهدف منه إنه يعزل الـ defects اللي ليها علاقة بـ design وحش أو implementation وحش للـ web.<br><b><br>(3) الـ White-box</b>: الـ <b>dynamic content</b> (وقت اليوم، الطقس، الـ stock tickers)، الـ <b>database-driven pages</b> (catalogs الـ e-commerce)، الـ <b>programmatically created pages</b>، الـ <b>server performance and loading</b> (ملايين الـ hits)، الـ <b>security</b> (زي الـ denial of service والـ buffer overflow)."
      }
     ]
    },
    {
     "items": [
      {
       "why": "نسخة من جدول L3 اللي عنوانه:<span class=\"ltr\">«Test cases for a full condition coverage»</span>بس بالتاريخ الجديد. الـ case اللي فيها <bdi dir=\"ltr\">true/true</bdi> بس هي اللي بتطبع <bdi dir=\"ltr\">\"Happy New Year\"</bdi>.",
       "ans": "<b>الـ Branch coverage</b> (الـ IF يبقى true مرة و false مرة)، ومحتاج 2 tests هما:<table><tr><th dir=\"ltr\">Date$</th><th dir=\"ltr\">Time$</th><th dir=\"ltr\">Lines</th></tr><tr><td dir=\"ltr\">01-01-2026</td><td dir=\"ltr\">00:00:00</td><td dir=\"ltr\">1,2,3,4,5,6,7</td></tr><tr><td dir=\"ltr\">01-01-2025</td><td dir=\"ltr\">11:11:11</td><td dir=\"ltr\">1,2,5,6,7</td></tr></table><b>الـ Condition coverage</b> (كل condition تبقى true و false؛ وكل الـ combinations زي المحاضرة)، ومحتاج 4 tests هما:<table><tr><th dir=\"ltr\">Date$</th><th dir=\"ltr\">Time$</th><th dir=\"ltr\">Lines</th></tr><tr><td dir=\"ltr\">01-01-2025</td><td dir=\"ltr\">11:11:11</td><td dir=\"ltr\">1,2,5,6,7</td></tr><tr><td dir=\"ltr\">01-01-2025</td><td dir=\"ltr\">00:00:00</td><td dir=\"ltr\">1,2,5,6,7</td></tr><tr><td dir=\"ltr\">01-01-2026</td><td dir=\"ltr\">11:11:11</td><td dir=\"ltr\">1,2,5,6,7</td></tr><tr><td dir=\"ltr\">01-01-2026</td><td dir=\"ltr\">00:00:00</td><td dir=\"ltr\">1,2,3,4,5,6,7</td></tr></table>"
      },
      {
       "why": "الـ slides بتاعة المثلث في L4. الـ slide بتعتبر (1,2,4) و (3,2,5) <bdi dir=\"ltr\">«bad inputs»</bdi>، بس حسب الـ pseudocode هما بيطبعوا <bdi dir=\"ltr\">\"not a triangle\"</bdi> (مفيش ضلع <bdi dir=\"ltr\">≤&nbsp;0</bdi>)، فاستخدمنا هنا أضلاع سالبة أو صفر.",
       "ans": "<b>الـ Function (black-box) testing</b>: الـ subdomains هي الـ scalene والـ isosceles والـ equilateral والـ not a triangle والـ bad inputs:<br>• الـ scalene:<span class=\"ltr\">(3,4,5), (5,4,3), (4,5,3)</span>• الـ isosceles:<span class=\"ltr\">(5,5,8), (5,8,5), (8,5,5), (8,8,5), (8,5,8), (5,8,8)</span>• الـ equilateral:<span class=\"ltr\">(5,5,5)</span>• الـ not a triangle:<span class=\"ltr\">(6,4,2), (4,6,2), (1,2,3)</span>• الـ bad inputs:<span class=\"ltr\">(−1,2,4), (0,−2,5), (0,0,0)</span><b>الـ Statement coverage</b>، وجدول المحاضرة فيه:<span class=\"ltr\">(3,4,5), (3,5,3), (0,1,0), (4,4,4)</span>والنتايج:<span class=\"ltr\">(3,4,5) → scalene, (3,5,3) → isosceles, (4,4,4) → equilateral</span>والـ (0,1,0) بتنفذ سطور الـ not-a-triangle والـ bad-inputs الاتنين، وبتطبع <bdi dir=\"ltr\">\"bad inputs\"</bdi>.<br>من test cases جدول المحاضرة، أقل set هي <b>(4,4,4) و (0,1,0)</b>، واللي مع بعض بينفذوا كل الـ statements من A لـ K.<br>‡ لو ينفع تختار أي inputs، عدد أقل يكفي: <b>(0,0,0)</b> لوحده بينفذ كل الـ statements من A لـ K :<span class=\"ltr\">0==0 → isosceles, equilateral; 0 ≥ 0+0 → not a triangle; 0 ≤ 0 → bad inputs</span>"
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
       "why": "جدول L1 بيقول إن الفترة من 1988 لـ 2000 هي الـ prevention-oriented، يعني الـ summary key غلط.",
       "ow": [
        null,
        "جدول التطور في L1 بيحط الـ <bdi dir=\"ltr\">1988–2000</bdi> في فترة الـ prevention-oriented (نمنع الـ defects بالـ test design والـ planning بدري)، فالجملة صح."
       ]
      },
      {
       "why": "اكتشاف نقط الضعف ده objective رقم 4 من الـ 6 objectives بتوع الـ testing في L1 (مع الـ business requirements، ومسك الـ bugs، والـ stability، ودرجة الـ quality، والـ user acceptability).",
       "ow": [
        null,
        "اكتشاف نقط الضعف مذكور صراحةً كـ objective رقم 4 للـ software testing في L1، فالجملة صح."
       ]
      },
      {
       "why": "ده الـ System Engineering. أما الـ Analysis فهو الـ feasibility والـ goals والـ performance والـ interface requirements (L1).",
       "ow": [
        "تحديد الـ software والـ hardware requirements الاتنين ده phase الـ System Engineering في الـ Waterfall؛ أما الـ Analysis فبيغطي الـ feasibility والـ goals والـ performance والـ interface requirements (L1).",
        null
       ]
      },
      {
       "why": "ابدأ بالـ test-to-pass، وبعدين الـ test-to-fail (L2).",
       "ow": [
        "المحاضرة بتقول ابدأ بالـ test-to-pass (تتأكد إنه شغال على الأقل بـ input عادي)، وبعد كده بس الـ test-to-fail (L2).",
        null
       ]
      },
      {
       "why": "الـ L3 بيعدّ الأسماء التانية للـ white-box testing، وهي glass box و structural و open box و clear box testing، عشان هو بيفحص الشغل الداخلي للـ code.",
       "ow": [
        null,
        "محاضرة L3 بتدي clear box و glass box (ومعاهم structural و open box) كأسماء للـ white-box testing، فالجملة صح."
       ]
      },
      {
       "why": "الـ Black-box (behavioral) testing بيشتغل من غير ما يعرف الـ internal logic (L2)؛ والـ glass box ده اسم للـ <b>white-box</b> testing، اللي بيفحص الـ code (L3).",
       "ow": [
        "الـ Black-box testing مابيبصّش على الـ code خالص (L2)؛ والـ glass box اسم تاني للـ white-box testing (L3).",
        null
       ]
      },
      {
       "why": "الـ walkthrough بيبقى فيه group من 5 أو 6 programmers و testers (L3).",
       "ow": [
        null,
        "الـ walkthrough بيتعرض على group من 5 أو 6 programmers و testers، أما الـ peer review فبيبقى programmer مع كام reviewer بس، فالـ walkthrough عدده أكتر (L3)."
       ]
      },
      {
       "why": "في L3: الـ standards هي rules لازم نلتزم بيها (mandatory)، أما الـ guidelines فتعليمات بتساعدك تمشي عليها ومش إلزامية أوي.",
       "ow": [
        null,
        "المحاضرة بتعرّف الـ standards إنها rules لازم نلتزم بيها؛ اللي مش إلزامي أوي هو الـ guidelines (L3)."
       ]
      },
      {
       "why": "الـ BVA اتدرس كـ black-box technique (L2) وممكن يتستخدم كمان في الـ white-box testing.",
       "ow": [
        "الـ Boundary testing اتدرس كـ black-box technique في L2 (زي إنك تجرب 0 و 256 لـ field من <bdi dir=\"ltr\">1–255</bdi>)، فمش مقصور على الـ white-box.",
        null
       ]
      },
      {
       "why": "ده تعريف الـ equivalence partitioning (L2).",
       "ow": [
        null,
        "ده تعريف الـ equivalence partitioning في L2، يعني case واحدة من كل class كفاية، فبنقلل الـ test cases من غير ما الـ quality تقل."
       ]
      },
      {
       "why": "التكلفة بتزيد من الـ requirements (قليلة) لحد الـ production (مكلفة جدًا جدًا) (L1).",
       "ow": [
        "العكس هو الصح: التكلفة بتزيد من قليلة في الـ requirements، لمتوسطة في الـ coding، لمكلفة جدًا في الـ testing، لمكلفة جدًا جدًا في الـ production (L1).",
        null
       ]
      },
      {
       "why": "الـ QA هو process و prevention؛ والـ QC هو product و detection (L2 و L6).",
       "ow": [
        "الـ QA مركز على الـ process وبيمنع (preventive)؛ الـ QC مركز على الـ product وبيصحح (detection)، فهما مختلفين (L2 و L6).",
        null
       ]
      },
      {
       "why": "محاضرة L5 بتعرّف الـ dynamic content، أول white-box web element، إنه graphics و text بيتغيروا على حسب conditions زي وقت اليوم أو الطقس أو الـ stock tickers.",
       "ow": [
        null,
        "الجملة بتكرر تعريف الـ dynamic content في L5 (وقت اليوم، الطقس، الـ stock tickers)، فهي صح."
       ]
      },
      {
       "why": "محاضرة L7 بتقول إن الـ maturity model بيدي levels منظمة بتوضح الـ processes بتحقق النتايج قد إيه، وينفع يتستخدم للتقييم وللتحسين الاتنين.",
       "ow": [
        null,
        "محاضرة L7 بتقول إن الـ maturity model ينفع يتستخدم للتقييم وللتحسين الاتنين، فاستخدامه للتقييم صح."
       ]
      },
      {
       "why": "ده تعريف Myers من عصر الـ destruction-oriented (<bdi dir=\"ltr\">1979–1982</bdi>)، لما الـ tests كانت بتتصمم عشان تلاقي errors (L1, Evolution of testing).",
       "ow": [
        null,
        "ده تعريف Myers، أساس الـ destruction-oriented testing (<bdi dir=\"ltr\">1979–1982</bdi>) في L1، اللي فيه الـ tests بتتصمم عشان تلاقي errors."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ Structural testing اسم تاني للـ white-box testing، اللي بيفحص الشغل الداخلي للـ code الحقيقي (L3).",
       "ow": [
        null,
        "الـ Functional testing ده black-box: بيشيك على الـ inputs والـ outputs مقارنةً بالـ requirements من غير ما يبص على الـ code (L2).",
        "الـ Static testing بيفحص حاجة مش شغالة (زي مراجعة الـ spec)؛ مش بيختبر الـ code بيشتغل إزاي فعلًا (L2).",
        "الـ Black-box testing بيشتغل من غير ما يعرف الـ internal logic، فمش ممكن يختبر الـ code بيشتغل إزاي (L2)."
       ]
      },
      {
       "why": "الـ System testing بيختبر الـ system كله مقارنة بالـ specifications بتاعته (L2).",
       "ow": [
        "الـ Agile testing ده testing بدري ومركز على العميل جوه دورات الـ agile (sprint-based validation)، مش level بييجي بعد الـ integration (L2).",
        "الـ Unit testing بيختبر أصغر components (functions أو modules) قبل الـ integration، مش الـ system كله (L2).",
        null,
        "الـ Acceptance testing بيعمله الـ <bdi dir=\"ltr\">user/customer</bdi> عشان يتأكد من الـ business requirements؛ أما مقارنة الـ system المتجمع بالـ specifications بتاعته فده الـ system testing (L2)."
       ]
      },
      {
       "why": "الـ L3 بيعدّ الأسماء التانية للـ white-box testing، وهي glass box و structural و open box و clear box testing.",
       "ow": [
        "الـ <bdi dir=\"ltr\">«Structural analysis»</bdi> مش الاسم اللي في المحاضرة؛ الـ white-box اسمه structural <b>testing</b> أو glass box أو open box أو clear box (L3).",
        "الـ Gray-box testing ده <b>خليط</b> من الـ black-box والـ white-box (L5)، مش اسم تاني للـ white-box.",
        null,
        "الـ Functional testing ده black-box (behavioral) testing، عكس الـ white-box (L2)."
       ]
      },
      {
       "why": "ده تعريف L3. الحسابات تبع الـ computation errors، والـ loops تبع الـ control flow.",
       "ow": [
        null,
        "الـ variables اللي مش متعملها initialization بتتشيك تحت الـ data reference errors (variables مش متعرفة أو متعملها initialization صح)؛ أما تعريف الـ data declaration فهو الـ declaration الغلط (L3).",
        "الحسابات الغلط دي computation errors (أنواع متلخبطة، overflow، قسمة على صفر) في الـ checklist بتاع L3.",
        "سلوك الـ loops والـ control structures الغلط ده control flow error في الـ checklist بتاع L3."
       ]
      },
      {
       "why": "الـ CMM فيه خمس maturity levels، وهما Initial و Repeatable و Defined و Quantitatively Managed و Optimizing، وبنطلعهم من غير ما نفوّت level (L7).",
       "ow": [
        "الـ level الواحد مايبقاش model؛ الـ CMM فيه خمس levels من Initial لـ Optimizing (L7).",
        "اتنين بيوصلوا لحد Repeatable بس؛ الـ CMM بيكمل لـ Defined و Quantitatively Managed و Optimizing (خمس levels) (L7).",
        "تلاتة بيقفوا عند Defined؛ الـ CMM فيه كمان Level 4 Quantitatively Managed و Level 5 Optimizing (L7).",
        null
       ]
      },
      {
       "why": "الشكل بيوضح bottom-up و top-down و umbrella approach.",
       "ow": [
        null,
        "الـ Static white-box testing (زي الـ reviews والـ standards والـ checklists) بيفحص الـ code من غير ما يشغّله؛ مش integration strategy (L3).",
        "الـ Black-box testing ده approach عام من غير معرفة بالـ code، مش واحد من الـ integration strategies (الـ bottom-up والـ top-down والـ umbrella) (L3).",
        "الـ Code review (checklist) جزء من الـ static white-box testing، مش integration testing strategy (L3)."
       ]
      },
      {
       "why": "محاضرة L2 بتعرّف الـ static testing إنه فحص ومراجعة حاجة مش شغالة، أما الـ dynamic testing فمعناه إنك تشغّل الـ software وتستخدمه.",
       "ow": [
        "الـ Dynamic testing عكسه بالظبط: إنك تشغّل الـ software وتستخدمه (L2).",
        "الـ System testing بيشغّل الـ system المتجمع كله عشان يتأكد إنه بيحقق الـ specifications بتاعته (L2).",
        "الـ Integration testing بيشغّل الـ modules مع بعض عشان يختبر الـ interfaces بينهم (L2)، يعني الـ software شغال.",
        null
       ]
      },
      {
       "why": "الـ Data coverage بيشمل data flow و sub-boundaries و error forcing (L3).",
       "ow": [
        null,
        "الـ Code coverage (الـ statement والـ path والـ condition) بيشيك أنهي code اتنفذ؛ أما الـ sub-boundaries فنوع من الـ data coverage (L3).",
        "الـ Inspections دي formal review static للـ code بيعملها حد غير اللي كتبه، مش dynamic test لأحجام الـ data (L3).",
        "الـ walkthrough ده static review الكاتب فيه بيعرض الـ code؛ مابيختبرش الـ sub-boundaries (L3)."
       ]
      },
      {
       "why": "الـ tools بتاعة L8 هي:<span class=\"ltr\">5S, seven wastes, value stream mapping, visual workspace, VOC, Kaizen, Kanban, regression analysis</span>",
       "ow": [
        null,
        "الـ Selenium والـ Cypress دول tools لاختبار الـ web applications (L5)، مش tools بتاعة الـ Six Sigma.",
        "الـ Peer review ده formal review في الـ static white-box testing (L3)، مش tool بتاع الـ Six Sigma.",
        "الـ SPICE ده standard لتقييم الـ software process (<bdi dir=\"ltr\">ISO/IEC 15504</bdi> في L7)، مش tool بتاع الـ Six Sigma."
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
       "why": "مع «> 9000» الـ valid class بيبدأ من 9001، فالـ 9000 هي الـ invalid boundary: القيمة اللي برا الـ range على طول ولازم تترفض. ونفس مثال المحاضرة 2: لـ «≥ 10,000» الـ 09999 هي الـ invalid left boundary والـ 10000 هي الـ valid left boundary <bdi dir=\"ltr\">(L2)</bdi>.",
       "ow": [
        null,
        "الـ 9999 أكبر من 9000، يعني valid input من الـ class المقبول <bdi dir=\"ltr\">(L2)</bdi>.",
        "الـ 10000 أكبر من 9000، يعني valid input <bdi dir=\"ltr\">(L2)</bdi>.",
        "الـ 9999 والـ 10000 valid، فمش كل الاختيارات invalid."
       ]
      },
      {
       "why": "المحاضرة 2: «الـ static testing = اختبار حاجة مش شغالة (بتفحصها وتراجعها). الـ dynamic testing = تشغيل البرنامج واستخدامه».",
       "ow": [
        "بالعكس: الـ static testing بيفحص ويراجع software مش شغال <bdi dir=\"ltr\">(L2)</bdi>.",
        "مش مصطلح في المحاضرة؛ المحاضرة 2 بتقسم الاختبار لـ static (مش شغال) وdynamic (شغال).",
        null,
        "مش مصطلح في المحاضرة؛ الـ Analysis مجرد phase في Waterfall/Spiral في المحاضرة 1، مش نوع اختبار."
       ]
      },
      {
       "why": "المحاضرة 3 بتدّي 3 أسباب لاتباع الـ coding standards والـ guidelines: (1) الـ reliability، كود أكثر اعتمادية وأمان؛ (2) الـ readability/maintainability؛ (3) الـ portability، يشتغل على hardware وcompilers مختلفة <bdi dir=\"ltr\">(L3)</bdi>.",
       "ow": [
        "سبب حقيقي، بس واحد من التلاتة؛ الـ reliability والـ maintainability كمان موجودين <bdi dir=\"ltr\">(L3)</bdi>.",
        "سبب حقيقي، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>.",
        "سبب حقيقي (readability/maintainability)، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>.",
        null
       ]
      },
      {
       "why": "الـ preventive maintenance بيتوقع المشاكل الجاية وبيحسّن الـ maintainability (L9)، فبيصلّح الـ latent faults قبل ما تبقى أخطاء فعلية. والتوقيت بتاعه قبل ما المشاكل تظهر.",
       "ow": [
        "تحسين أو إعادة تصميم software شغال ده perfective maintenance.",
        "تصليح أخطاء حصلت فعلًا ده corrective maintenance، عكس إنك تتصرف قبل ما الخطأ يظهر.",
        "تظبيط الـ software أو البيانات على بيئة جديدة ده adaptive maintenance (migration).",
        null
       ]
      },
      {
       "why": "الـ method-message (MM) testing محتاج كل method call يتختبر مرة على الأقل. للـ stack المحاضرة 4 بتقول «تسلسل بسيط create وpush وpop ممكن يحقق الـ MM testing». والـ state diagram بتاع الـ queue (Empty وNormal وFull) بيستخدم new وinsert وdelete، فالتسلسل بتاعه create وinsert وdelete <bdi dir=\"ltr\">(L4)</bdi>.",
       "ow": [
        null,
        "خلط بين الاتنين: الـ pop بتاع الـ stack؛ والـ queue بيشيل بـ delete.",
        "ده تسلسل الـ stack من السلايد بالظبط؛ الـ push والـ pop مش methods الـ queue.",
        "خلط بين الاتنين: الـ push بتاع الـ stack؛ والـ queue بيضيف بـ insert."
       ]
      },
      {
       "why": "الـ adaptive maintenance بيغيّر في software موجود عشان يتماشى مع بيئة بتتغير؛ والـ OS updates هي مثال السلايد نفسها (L9).",
       "ow": [
        "الـ perfective بيضيف أو يحسّن features أو أداء؛ تغيّر البيئة مش سببه.",
        "الـ corrective بيصلّح أخطاء ظهرت؛ هنا مفيش حاجة بايظة.",
        "الـ preventive بيصلّح latent faults قبل ما تبقى أخطاء؛ مش بيتعمل بسبب بيئة جديدة.",
        null
       ]
      },
      {
       "why": "المحاضرة 8: «C – Control: ركّز على مراقبة كل العمليات دي ومتوقفش»: قيس الأداء باستمرار وصلّح أي انحراف. والملخص بيكررها: «وأخيرًا Control: راقب عمليات التحسين باستمرار» <bdi dir=\"ltr\">(L8)</bdi>.",
       "ow": [
        "الـ Measure بيقيس الأداء قصاد متطلبات العميل بأدوات إحصائية، قبل ما يبقى فيه حل <bdi dir=\"ltr\">(L8)</bdi>.",
        null,
        "الـ Improve بيلاقي الحلول ويجربها ويطبقها؛ والـ Control هو اللي بيحافظ عليها <bdi dir=\"ltr\">(L8)</bdi>.",
        "الـ Define بيحدد المشكلة (مستواها ومكانها وأثرها المالي) ويكوّن الفريق <bdi dir=\"ltr\">(L8)</bdi>.",
        "الـ Analyze بيدور على الـ root causes من البيانات اللي اتجمعت <bdi dir=\"ltr\">(L8)</bdi>."
       ]
      },
      {
       "why": "المحاضرة 3: «الـ code coverage ليه 3 أنواع: Statement coverage وPath coverage (branch) وCondition coverage». الـ condition موجود في السلايد، والـ branch هو اسم السلايد للـ path coverage، والـ line coverage هو الاسم التاني المعروف للـ statement coverage (كل سطر يتنفذ مرة على الأقل) <bdi dir=\"ltr\">(L3)</bdi>.",
       "ow": [
        null,
        "نوع حقيقي، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>.",
        "نوع حقيقي (statement coverage)، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>.",
        "نوع حقيقي (path coverage)، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>."
       ]
      },
      {
       "why": "الـ Lean Six Sigma بيحسّن الـ business processes: السلايد فيها engineering وmanufacturing وsupply chain وsales وmarketing وcustomer service (L10). واختيار موظف السنة قرار بيتاخد مرة، مش process بتتكرر فيها waste أو defects تتقاس.",
       "ow": [
        null,
        "العمليات الإدارية (موافقات، فواتير، HR) بتتكرر وتتقاس، فالـ Lean Six Sigma ينفع فيها.",
        "الرعاية الصحية من أكبر المستخدمين، زي تقليل وقت الانتظار وأخطاء الأدوية.",
        "الـ supply chain (مخزون، لوجستيات، توصيل) استخدام كلاسيكي للـ Lean."
       ]
      },
      {
       "why": "المحاضرة 3: الـ static white-box testing بيتقسم لـ Formal Review وCoding Standards and Guidelines وCode Review Checklist، والـ Formal Review بيتفرع لـ Peer Review وWalkthrough وInspection <bdi dir=\"ltr\">(L3)</bdi>.",
       "ow": [
        "الـ code coverage (statement وpath وcondition) ده dynamic white-box بيشغّل الكود؛ والـ inspection مراجعة static <bdi dir=\"ltr\">(L3)</bdi>.",
        "الـ data coverage (data flow وsub-boundaries وerror forcing) ده dynamic white-box <bdi dir=\"ltr\">(L3)</bdi>.",
        null,
        "الـ peer review أخو الـ inspection، واحد من التلات formal reviews، مش المرحلة اللي فوقه <bdi dir=\"ltr\">(L3)</bdi>."
       ]
      },
      {
       "why": "المحاضرة 3: «الـ Standards قواعد لازم تتبعها (إجبارية). الـ Guidelines تعليمات بتساعدك تتبع الـ standards (مش إجبارية أوي)».",
       "ow": [
        "الـ guidelines بتطابق التعريف بالظبط <bdi dir=\"ltr\">(L3)</bdi>.",
        "بالعكس: الـ standards هي القواعد الإجبارية <bdi dir=\"ltr\">(L3)</bdi>.",
        "الـ standards إجبارية، فالاتنين مع بعض مش «مش إجبارية» <bdi dir=\"ltr\">(L3)</bdi>.",
        null
       ]
      },
      {
       "why": "المحاضرة 3 بتعرّف الـ formal review إنه «اجتماعات رسمية بين المبرمجين والـ testers لفحص الـ design والكود» <bdi dir=\"ltr\">(L3)</bdi>.",
       "ow": [
        "الـ formal review بس هو اللي بيطابق التعريف <bdi dir=\"ltr\">(L3)</bdi>.",
        "في المحاضرة 3 الـ code review هو الـ Code Review Checklist، قايمة بأنواع الأخطاء، مش الاجتماع؛ والاجتماع بيشمل الـ design كمان.",
        "مش مصطلح في المحاضرة؛ الـ data coverage اختبار dynamic، مش اجتماع.",
        null
       ]
      },
      {
       "why": "الـ software maintenance هي تعديل الـ product بعد التسليم عشان نصلّح faults أو نحسّن الـ performance أو صفات تانية (L9)؛ والتكيّف مع تغيّرات البيئة واحد من أهدافها الأربعة.",
       "ow": [
        "بالعكس: الـ adaptive maintenance بيخلي الـ software شغال لما البيئة تتغير.",
        "ده الـ Coding phase، قبل الـ Testing والـ Maintenance <bdi dir=\"ltr\">(L1)</bdi>.",
        null,
        "دي مراحل الـ Analysis والـ Design الأولى، قبل الـ maintenance بكتير <bdi dir=\"ltr\">(L1)</bdi>."
       ]
      },
      {
       "why": "الاختيارات أنواع maintenance، فالسؤال بيسأل أنهي نوع بياخد أكتر. رسمة المحاضرة 9 عن توزيع المجهود: perfective 50% وadaptive 25% وcorrective 21% وpreventive 4%. (والـ maintenance نفسها 67% من تكلفة الـ life cycle.)",
       "ow": [
        null,
        "25% من مجهود الـ maintenance، نص الـ perfective (L9).",
        "أصغر نسبة، 4% (L9). ودي كانت إجابة الكويز، عكس رسمة المحاضرة نفسها.",
        "21%: أغلب المجهود في تغيير software شغال، مش تصليح أخطاء (L9)."
       ]
      },
      {
       "why": "المحاضرة 3: أنواع الـ data coverage هي «Data flow وSub-boundaries وError forcing». والتلات اختيارات في القايمة <bdi dir=\"ltr\">(L3)</bdi>.",
       "ow": [
        "نوع حقيقي، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>.",
        "نوع حقيقي، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>.",
        "نوع حقيقي، بس واحد من التلاتة <bdi dir=\"ltr\">(L3)</bdi>.",
        null
       ]
      },
      {
       "why": "الـ statement coverage معناه كل statement يتنفذ مرة على الأقل <bdi dir=\"ltr\">(L3)</bdi>؛ والـ statement الوحيد هو A=A+1، فلازم شرط الـ OR يبقى true. <bdi dir=\"ltr\">X=2,y=0</bdi> (X=2 true) و<bdi dir=\"ltr\">X=1,y=2</bdi> (y>1 true) و<bdi dir=\"ltr\">X=2,y=2</bdi> (الاتنين true) كل واحد فيهم بيشغّله. وفاينل 2025/26 كان فيه نفس السؤال وإجابته «All answers».",
       "ow": [
        "شغال (X=2 بيخلي الـ OR true)، بس التانيين كمان شغالين.",
        "شغال (y=2 > 1 بيخلي الـ OR true)، بس التانيين كمان شغالين.",
        "شغال (الجزئين true)، بس التانيين كمان شغالين.",
        null
       ]
      },
      {
       "why": "المحاضرة 2: الـ validation = «إحنا بنبني المنتج الصح؟»، يعني بتتأكد قصاد احتياج العميل (زي الـ user acceptance testing)؛ والـ verification = «إحنا بنبني المنتج صح؟»، يعني بتتأكد قصاد الـ specification. وفاينل 2025/26 جاب نفس السؤال وإجابته Validation.",
       "ow": [
        "الـ Design نشاط تطوير بيحدد الهيكل؛ مش بيتأكد من المنتج.",
        "الـ Requirements هي اللي بنقارن بيها، مش عملية التأكد نفسها.",
        null,
        "الـ verification بيتأكد قصاد الـ specification؛ إنما قصاد متطلبات العميل يبقى validation <bdi dir=\"ltr\">(L2)</bdi>."
       ]
      },
      {
       "why": "المحاضرة 8: الـ Six Sigma بيركّز على رضا العميل و«بيقلل الـ process variation لحد ما النتيجة تبقى 3.4 عيب في المليون». تباين أكتر يعني نتايج أكتر برا حدود العميل، يعني عيوب أكتر وفشل أكتر في تلبية المتطلبات؛ وجدول الـ normal curve في السلايد بيوضح إن كل ما الانتشار يزيد، الـ ppm برا الـ spec بيزيد <bdi dir=\"ltr\">(L8)</bdi>.",
       "ow": [
        "التباين بيعمل rework وتأخير، فبيطوّل الـ cycle time مش بيقصّره (معلومة Lean عامة).",
        null,
        "الـ 8 wastes (TIMWOODS) هما transportation وinventory وmotion وwaiting وoverproduction وover-processing وdefects وunderutilized skills (L10)؛ والـ variation هو اللي الـ Six Sigma بيقلله.",
        "المحاضرة 8 بتقول إن الـ Six Sigma بيستهدف الأخطاء «في كل الأنشطة»: design وindustrial وcommercial."
       ]
      },
      {
       "why": "المحاضرة 4: <bdi dir=\"ltr\">V(G) = E − N + 2P</bdi>، و<bdi dir=\"ltr\">P = 1</bdi> لبرنامج واحد، فـ <bdi dir=\"ltr\">V(G) = E − N + 2</bdi>. لـ foo(): <bdi dir=\"ltr\">7 − 6 + 2 = 3</bdi>، زي <bdi dir=\"ltr\">predicate nodes + 1 = 2 + 1</bdi> <bdi dir=\"ltr\">(L4)</bdi>.",
       "ow": [
        "الثابت غلط: foo() هتدّي <bdi dir=\"ltr\">7 − 6 + 3 = 4</bdi> مش 3 بتاعة المحاضرة <bdi dir=\"ltr\">(L4)</bdi>.",
        "معكوسة: foo() هتدّي <bdi dir=\"ltr\">6 − 7 + 2 = 1</bdi> <bdi dir=\"ltr\">(L4)</bdi>.",
        null,
        "زي أول اختيار (الكويز كاتبه مرتين): الثابت غلط <bdi dir=\"ltr\">(L4)</bdi>."
       ]
      },
      {
       "why": "المحاضرة 6، دور الـ tester: يتحمّل مسؤولية الـ bugs اللي لقاها، ويتابعها في الـ life cycle بتاعها، ويقنع فريق التطوير يصلّحها. وفاينل 2025/26 جاب نفس السؤال بنفس الإجابة.",
       "ow": [
        "الاختيار c بيطابق السلايد.",
        "ناقصة: هدف الاختبار الأساسي إنه يلاقي الـ bugs ويبلّغ عنها، بس الـ tester لازم كمان يتابعها ويخليها تتصلّح <bdi dir=\"ltr\">(L6)</bdi>.",
        null,
        "المطوّرين هما اللي بيصلّحوا؛ الـ tester بيقنع الفريق يصلّح <bdi dir=\"ltr\">(L6)</bdi>."
       ]
      },
      {
       "why": "المحاضرة 2: الـ verification = «إحنا بنبني المنتج صح؟»، يعني بتتأكد قصاد الـ specification (code reviews وdesign checks). وفي الـ V-model الجنب الشمال النازل (من الـ requirements spec للكود) هو الـ verification <bdi dir=\"ltr\">(L1, L2)</bdi>.",
       "ow": [
        "الـ validation بيتأكد قصاد متطلبات العميل؛ قصاد الـ specification يبقى verification <bdi dir=\"ltr\">(L2)</bdi>.",
        "الـ Design نشاط تطوير؛ مش بيتأكد من حاجة قصاد الـ spec.",
        "الـ Requirements هي اللي بنقارن بيها، مش عملية التأكد.",
        null
       ]
      },
      {
       "why": "الـ perfective maintenance بينفذ user requirements جديدة أو اتغيرت (functional enhancements) وبيحسّن الـ reliability أو الـ efficiency (L9): أداء وسرعة وfeatures جديدة. وبياخد أكبر نسبة من المجهود، 50%.",
       "ow": [
        "تصليح الأخطاء ده corrective؛ واكتشاف الـ latent faults بدري ده preventive.",
        "الـ restructuring مذكور في سلايد الـ perfective بس كوسيلة؛ و«من غير تغيير الـ functionality» أقرب للـ preventive (الـ maintainability) (L9).",
        "التظبيط على hardware جديد ده adaptive maintenance.",
        null
       ]
      },
      {
       "why": "المحاضرة 8: الـ Measure هو «تخطيط وتنفيذ قياس الأداء قصاد متطلبات وتوقعات العملاء»، وقياس العيوب بأدوات إحصائية. إنك تقيس الأداء الحالي قبل ما تغيّر حاجة ده الـ baseline، واللي بتقارن بيه التحسينات بعدين <bdi dir=\"ltr\">(L8)</bdi>.",
       "ow": [
        "الـ Control آخر مرحلة وبيراقب الحل عشان يفضل ثابت <bdi dir=\"ltr\">(L8)</bdi>.",
        "الـ Define بيوصف المشكلة (مستواها ومكانها وأثرها المالي) ويكوّن الفريق؛ والـ Measure هو اللي بيحط لها أرقام <bdi dir=\"ltr\">(L8)</bdi>.",
        null,
        "الـ Improve بيلاقي الحلول ويجربها، وبتتقيّم قصاد الـ baseline بتاع الـ Measure <bdi dir=\"ltr\">(L8)</bdi>.",
        "الـ Analyze بيدور على الـ root causes من بيانات الـ Measure <bdi dir=\"ltr\">(L8)</bdi>."
       ]
      },
      {
       "why": "المحاضرة 3: «استراتيجيات الـ integration testing: Bottom-up وTop-down وUmbrella approach». وفي الرسمة الـ Integration testing بيتقسم لـ Bottom Up وTop Down وUmbrella Approach Testing <bdi dir=\"ltr\">(L3)</bdi>.",
       "ow": [
        null,
        "الـ black box طريقة اختبار (من الـ spec من غير الكود؛ <bdi dir=\"ltr\">L2</bdi>)، مش استراتيجية integration.",
        "مش في قايمة المحاضرة. (الـ Big Bang، إنك تجمع كل الـ modules مرة واحدة، استراتيجية integration في الكتب، بس مش في السلايدز.)",
        "الـ static white-box بيراجع الـ design والكود من غير تشغيل؛ والـ integration testing بيشغّل الأجزاء مع بعض <bdi dir=\"ltr\">(L3)</bdi>."
       ]
      },
      {
       "why": "رسمة المحاضرة 3: الـ Integration testing بيتقسم لـ Bottom Up Testing وTop Down Testing وUmbrella Approach Testing <bdi dir=\"ltr\">(L3)</bdi>.",
       "ow": [
        "أخو الـ umbrella approach، مش اللي فوقه <bdi dir=\"ltr\">(L3)</bdi>.",
        "الـ static testing مش بيشغّل الكود؛ والـ integration testing بيشغّل الـ modules مع بعض <bdi dir=\"ltr\">(L2, L3)</bdi>.",
        null,
        "أخو الـ umbrella approach، مش اللي فوقه <bdi dir=\"ltr\">(L3)</bdi>."
       ]
      },
      {
       "why": "المحاضرة 4: في كود الـ OO «لازم نختبر التفاعل بين الـ methods»، والـ MM والـ function pair هما الطريقتين لده. الـ function pair بيختبر «كل التسلسلات الممكنة لتنفيذ methods بطول اتنين»، وعادة بيعتمد على state machine diagram <bdi dir=\"ltr\">(L4)</bdi>.",
       "ow": [
        "السلايد بتقول إن الـ FP بيعتمد على state machine diagram: الرسمة هي مصدر الـ pairs، مش الحاجة اللي بتتختبر <bdi dir=\"ltr\">(L4)</bdi>.",
        "ملوش علاقة بالـ function pair في المحاضرة؛ الـ data flow نوع من الـ data coverage <bdi dir=\"ltr\">(L3)</bdi>.",
        "مستحيل، لأن الـ data flow diagram غلط.",
        null
       ]
      },
      {
       "why": "الـ corrective maintenance بياخد كود موجود ويصلّح fault مخلّيه يحيد عن الـ documented requirements؛ والسلايد كاتبة جنبه \"Bug Fixing\" (L9).",
       "ow": [
        null,
        "الـ perfective بيحسّن الأداء أو يضيف features؛ مفيش حاجة بايظة.",
        "الـ preventive بيصلّح latent faults قبل ما تبقى أخطاء؛ هنا الـ bugs ظهرت خلاص.",
        "الـ adaptive بيظبط الـ software على بيئة اتغيرت (OS أو hardware جديد)."
       ]
      },
      {
       "why": "المحاضرة 4: الـ MM testing «أبسط criterion ومش بيغطي (does not subsume) الـ statement coverage»: إنك تنادي كل method مرة مش معناه إن كل الـ statements جواها اتنفذت <bdi dir=\"ltr\">(L4)</bdi>.",
       "ow": [
        "المحاضرة 4 مش بتقارن الـ data coverage (فكرة white-box من المحاضرة 3) بالـ MM.",
        "الـ states تبع الـ function pair testing؛ السلايد مش بتقارن الـ state coverage بالـ MM <bdi dir=\"ltr\">(L4)</bdi>.",
        null,
        "السلايد بتذكر الـ statement coverage بس <bdi dir=\"ltr\">(L4)</bdi>."
       ]
      },
      {
       "why": "جدول مصطلحات الاختبار في المحاضرة 2: «Test Plan: مستند فيه أهداف الاختبار ونطاقه» (مثال: بيوصف نطاق اختبار الـ login). و«Test plane» هي طريقة كتابة الكويز لـ test plan.",
       "ow": [
        null,
        "الـ random test طريقة لاختيار المدخلات، مش مستند.",
        "الـ dynamic testing نوع اختبار (تشغيل البرنامج)، مش مستند <bdi dir=\"ltr\">(L2)</bdi>.",
        "الـ test case اختبار واحد: input وconditions وexpected output؛ والـ test plan هو اللي بيحدد الأهداف والنطاق لكلهم."
       ]
      },
      {
       "why": "المحاضرة 8: الـ Six Sigma بيقلل التباين لحد 3.4 عيب في المليون. <bdi dir=\"ltr\">3.4 / 1,000,000 = 0.00034%</bdi> معيب، فـ <bdi dir=\"ltr\">100% − 0.00034% = 99.99966%</bdi> من غير عيوب. (الـ <bdi dir=\"ltr\">±6σ = 99.9999998%</bdi> في السلايد لـ process متمركزة تمامًا؛ والـ 3.4 في المليون بتسمح بانحراف <bdi dir=\"ltr\">1.5σ</bdi>.)",
       "ow": [
        null,
        "حوالي 9,000 عيب في المليون، تقريبًا 3.9 sigma.",
        "حوالي 2,000 عيب في المليون، تقريبًا 4.4 sigma.",
        "حوالي 9,500 عيب في المليون، تقريبًا 3.8 sigma."
       ]
      },
      {
       "why": "الـ boundary value analysis بيختبر أطراف كل range صحيح <bdi dir=\"ltr\">(L2)</bdi>. وآخر يوم صحيح بيعتمد على الشهر والسنة: 28 (فبراير)، 29 (فبراير في سنة كبيسة)، 30 (أبريل ويونيو وسبتمبر ونوفمبر)، 31 (باقي الشهور). وكلهم boundaries لازم تتختبر.",
       "ow": [
        "boundaries الشهور اللي 30 و31 يوم، بس ناقص 28 و29 بتوع فبراير.",
        null,
        "boundary فبراير في السنة العادية بس.",
        "boundary فبراير في السنة الكبيسة بس."
       ]
      },
      {
       "why": "المحاضرة 3، الـ Code Review Checklist: الـ data reference errors هي «أخطاء سببها استخدام variables أو constants أو arrays أو strings أو records مش متعرّفة أو متهيّأة صح» (زي variables من غير قيمة أولية، أو index برا الحدود، أو off-by-one).",
       "ow": [
        "الـ comparison errors بتحصل عند الـ boundary conditions (<bdi dir=\"ltr\">&lt; vs &lt;=</bdi>، أو Boolean operands غلط) <bdi dir=\"ltr\">(L3)</bdi>.",
        "الـ control flow errors هي loops وcontrol structures شغالة غلط <bdi dir=\"ltr\">(L3)</bdi>.",
        "الـ computation errors حسابات غلط، زي خلط أنواع بيانات <bdi dir=\"ltr\">(L3)</bdi>.",
        null
       ]
      },
      {
       "why": "المحاضرة 3، الـ Code Review Checklist، فحص (b) في الـ computation errors: حسابات بـ variables «من نفس النوع بس مختلفة في الحجم (مثال: جمع long integers على short integers)».",
       "ow": [
        "الـ comparison errors عن عوامل المقارنة والـ Boolean operands، مش الحساب <bdi dir=\"ltr\">(L3)</bdi>.",
        null,
        "الـ data reference errors عن variables مش متعرّفة أو متهيّأة وindex برا الحدود <bdi dir=\"ltr\">(L3)</bdi>.",
        "الـ control flow errors عن الـ loops والـ control structures <bdi dir=\"ltr\">(L3)</bdi>."
       ]
      },
      {
       "why": "الـ statement coverage محتاج <bdi dir=\"ltr\">A=A/X</bdi> و<bdi dir=\"ltr\">A=A+1</bdi> الاتنين يتنفذوا <bdi dir=\"ltr\">(L3)</bdi>. <bdi dir=\"ltr\">X=2,Y=0,A=4</bdi>: X>1 وY=0 true، فـ <bdi dir=\"ltr\">A = 4/2 = 2</bdi>؛ وبعدين X=2 true، فـ <bdi dir=\"ltr\">A = 3</bdi>. الاتنين اتنفذوا. وفاينل 2025/26 جاب نفس السؤال بنفس الإجابة.",
       "ow": [
        "X=0 بيخلي X>1 false، فـ <bdi dir=\"ltr\">A=A/X</bdi> مبيتنفذش.",
        null,
        "كل واحد من التانيين بيفوّت statement.",
        "<bdi dir=\"ltr\">A = 1/3 ≈ 0.33</bdi>؛ وبعدين X=2 false وA>1 false، فـ <bdi dir=\"ltr\">A=A+1</bdi> مبيتنفذش."
       ]
      },
      {
       "why": "المحاضرة 2: «الـ static testing = اختبار حاجة مش شغالة (بتفحصها وتراجعها)».",
       "ow": [
        "بالعكس: الـ dynamic testing بيشغّل البرنامج ويستخدمه <bdi dir=\"ltr\">(L2)</bdi>.",
        null,
        "الـ integration testing بيشغّل الـ modules مع بعض، يعني dynamic <bdi dir=\"ltr\">(L3)</bdi>.",
        "الـ system testing بيشغّل النظام كله، يعني dynamic <bdi dir=\"ltr\">(L1)</bdi>."
       ]
      },
      {
       "why": "المحاضرة 6: الـ QA مركّز على الـ process ووقائي وبيغطي المؤسسة كلها: وضع standards ومنهجيات، ومتابعة وتقييم عملية التطوير، ومنع تكرار الأخطاء. والـ QC مركّز على المنتج وبيكتشف العيوب. وفاينل 2025/26 جاب نفس السؤال وإجابته Quality Assurance.",
       "ow": [
        "الـ code coverage تقنية white-box <bdi dir=\"ltr\">(L3)</bdi>، مش نشاط على مستوى المؤسسة.",
        "الـ QC بيفحص المنتج النهائي ويشيل العيوب (reactive)؛ مش نشاط الضمان على مستوى المؤسسة <bdi dir=\"ltr\">(L6)</bdi>.",
        null,
        "الـ data coverage تقنية white-box <bdi dir=\"ltr\">(L3)</bdi>، مش نشاط على مستوى المؤسسة."
       ]
      },
      {
       "why": "المحاضرة 3: شجرة الـ Static White Box Testing بتتقسم لـ Formal Review وCoding Standards and Guidelines وCode Review Checklist («فحص الـ Design والكود»).",
       "ow": [
        "الـ dynamic white-box بيشغّل الكود: testing the pieces وdata coverage وcode coverage <bdi dir=\"ltr\">(L3)</bdi>.",
        "الـ dynamic black-box بيشغّل البرنامج من غير ما يشوف الكود، زي equivalence partitioning والـ boundary values <bdi dir=\"ltr\">(L2)</bdi>.",
        "الـ static black-box بيراجع الـ specification <bdi dir=\"ltr\">(L2)</bdi>؛ إنما مراجعة الكود والـ standards بتاعته static white-box.",
        null
       ]
      },
      {
       "why": "المحاضرة 4: الـ cyclomatic complexity هو «عدد الـ independent (basis) paths»، فبيدّيك عدد الـ test cases اللي محتاجها عشان تشغّل كل basis path. والـ foo() عندها <bdi dir=\"ltr\">V(G) = 3</bdi> و3 basis paths: <bdi dir=\"ltr\">1-2-3-4-6, 1-3-4-6, 1-3-5-6</bdi>.",
       "ow": [
        "الـ states بتيجي من state machine diagram، وده للـ function pair testing <bdi dir=\"ltr\">(L4)</bdi>.",
        "الـ V(G) بيعدّ القرارات مش السطور: كود من غير IF يبقى <bdi dir=\"ltr\">V(G) = 1</bdi> مهما كان طويل.",
        "الـ statements مبتغيرش الـ V(G) إلا لو فيها قرار؛ والـ statement coverage فكرة تانية <bdi dir=\"ltr\">(L3)</bdi>.",
        null
       ]
      },
      {
       "why": "المحاضرة 3: التلات أسباب للـ standards والـ guidelines هما الـ reliability والـ readability/maintainability والـ portability. والـ reliability بس هي اللي في الاختيارات.",
       "ow": [
        "مش من التلات أسباب <bdi dir=\"ltr\">(L3)</bdi>.",
        null,
        "مش من التلات أسباب؛ الـ usability جودة تخص المستخدم <bdi dir=\"ltr\">(L3)</bdi>.",
        "شبه الـ portability، بس كلمة السلايد portability، والـ compatibility مش موجودة <bdi dir=\"ltr\">(L3)</bdi>."
       ]
      },
      {
       "why": "الهدف الأساسي للـ Lean هو رضا العميل (L10)، والـ Six Sigma كمان بيركز على رضا العميل. فمستحيل إن نقصه يبقى ميزة.",
       "ow": [
        "ميزة حقيقية: تحسين الجودة ومنتج من غير عيوب <bdi dir=\"ltr\">(L8)</bdi>.",
        null,
        "ميزة حقيقية: الهدف الأساسي، 3.4 عيب في المليون أو أقل <bdi dir=\"ltr\">(L8)</bdi>.",
        "ميزة حقيقية: مرحلة Improve في الـ DMAIC بتغيّر العمليات عشان تشيل العيوب والتكاليف والهدر <bdi dir=\"ltr\">(L8)</bdi>."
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
       "why": "ده الهدف رقم 4 في قايمة أهداف الـ software testing في الكتاب <bdi dir=\"ltr\">(Book 1.1)</bdi>.",
       "ow": [
        null,
        "اختيار False معناه إننا بنشيل هدف من الستة المكتوبين، وكشف نقط الضعف جزء أساسي من شغل الـ testing."
       ]
      },
      {
       "why": "الكتاب كاتب إن الفترة <bdi dir=\"ltr\">1988-2000</bdi> هي الـ Prevention Oriented: هدف الـ testing بقى منع الـ errors مش بس اكتشافها <bdi dir=\"ltr\">(Book 1.1.1)</bdi>.",
       "ow": [
        null,
        "اختيار False بيناقض قايمة الفترات في الكتاب نفسه، ومفيش approach تاني مكتوب للفترة دي."
       ]
      },
      {
       "why": "مقدمة الـ unit ناقلة التعريف ده عن Myers، مؤلف كتاب <bdi dir=\"ltr\">\"The Art of Software Testing\"</bdi> <bdi dir=\"ltr\">(Book Unit 1, Introduction)</bdi>.",
       "ow": [
        null,
        "اختيار False معناه إن الجملة لحد تاني؛ لكن جملة Millers عن تأكيد الـ quality، وجملة Hetzel عن تخطيط وتصميم وتنفيذ الـ tests."
       ]
      },
      {
       "why": "ده نتيجة الـ unrealistic development timeframe: مع المواعيد الضيقة بيحصل تنازلات في الـ requirements أو الـ design عشان التسليم <bdi dir=\"ltr\">(Book 1.2.1)</bdi>.",
       "ow": [
        null,
        "اختيار False بيتجاهل السبب رقم 3 من أسباب حدوث الـ bugs، والكتاب قايل الكلام ده بالنص تقريبًا."
       ]
      },
      {
       "why": "الكتاب بيقول إن الأدوات الـ <b>faulty</b> (اللي فيها عيوب) هي اللي بتطلع code غلط، مش الـ efficient <bdi dir=\"ltr\">(Book 1.2.1)</bdi>.",
       "ow": [
        "اختيار True مش واخد باله من الكلمة المتبدلة: الأداة الـ faulty هي اللي بتطلع code غلط، مش الـ efficient.",
        null
       ]
      },
      {
       "why": "في الـ Waterfall model دي مرحلة الـ <b>System Engineering</b>. أما الـ Analysis فبتعمل feasibility studies وبتحدد متطلبات الـ performance والـ interfacing <bdi dir=\"ltr\">(Book 1.3.1)</bdi>.",
       "ow": [
        "اختيار True بيخلط بين مرحلتين ورا بعض: متطلبات الـ hardware والـ software بتتحدد الأول في الـ System Engineering قبل الـ Analysis.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "المقدمة بتقول إن الـ testing عملية incremental و iterative لاكتشاف أي mismatch أو defect أو error <bdi dir=\"ltr\">(Book Unit 1, Introduction)</bdi>.",
       "ow": [
        "دي صفات development models زي الـ Waterfall والـ RAD، مش صفة عملية الـ testing.",
        "دول طريقتين لتنفيذ الـ tests، مش طبيعة العملية اللي في التعريف.",
        null,
        "دول بيفكرونا بفترتين في تاريخ الـ testing: destruction oriented و prevention oriented، مش بالتعريف."
       ]
      },
      {
       "why": "الكتاب ذاكر الحالة دي بالنص تحت الـ Communication Failure <bdi dir=\"ltr\">(Book 1.2.1)</bdi>.",
       "ow": [
        null,
        "نقص الـ skilled testing بيخلي الـ bugs تعدي من غير ما حد ياخد باله، وده سبب تاني في القايمة.",
        "ضيق الوقت تبع سبب الـ Unrealistic Development Timeframe، يعني المواعيد الضيقة.",
        "الـ brainstorming مذكور تحت الـ Poor Design Logic، كحاجة لازمة في تصميم الـ software المعقد."
       ]
      },
      {
       "why": "كل ما الـ bug يتكشف متأخر تكلفته تزيد: حوالي 1 rupee في الـ requirements، ومن 10 لـ 100 في الـ coding والـ testing، وآلاف عند العميل <bdi dir=\"ltr\">(Book 1.2.2)</bdi>.",
       "ow": [
        "الـ type (زي math أو logical أو resource) بيتحدد بسبب الـ bug، مش بالمرحلة اللي اتكشف فيها.",
        "تعريف الـ bug ثابت وليه خمس conditions، ومش بيتغير مع المرحلة.",
        "الـ reason (زي human factor أو poor design) بيفسر الـ bug حصل ليه، مش إصلاحه بيختلف إزاي حسب المرحلة.",
        null
       ]
      },
      {
       "why": "الـ functional code الفعلي مش بيتكتب غير لما متطلبات الـ test case تتحقق <bdi dir=\"ltr\">(Book 1.3.5)</bdi>.",
       "ow": [
        "الـ test code بيتكتب الأول قبل الـ code الفعلي، فمش هو اللي بيستنى.",
        null,
        "الـ specification مش خطوة من الخمس خطوات بتوع الـ test-driven development، ومش code مستني test.",
        "الـ refactoring آخر خطوة، بعد ما الـ functional code يكون اتكتب وعدى من الـ tests."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "في الفترة دي كان الهدف التأكد إن الـ software بيحقق الـ specifications بتاعته <bdi dir=\"ltr\">(Book 1.1.1)</bdi>.",
       "ow": [
        null,
        "دي فترة الـ Destruction Oriented: الـ test cases كانت بتتصمم بنية إيجاد الـ errors (Myers).",
        "دي فترة الـ Evaluation Oriented: الـ testing اتدمج مع الـ analysis والـ design والـ implementation.",
        "دي فترة الـ Prevention Oriented: الهدف بقى منع الـ errors."
       ]
      },
      {
       "why": "الـ Human Factor: الـ developer بني آدم، فممكن يغلط في الـ logic أو الـ syntax أو في ربط الملفات <bdi dir=\"ltr\">(Book 1.2.1)</bdi>.",
       "ow": [
        "ده بيعمل bugs بسبب معلومات ناقصة أو غلط بين الناس والمراحل، مش بسبب الـ syntax.",
        null,
        "ده بيخلي الـ bugs الموجودة تعدي، لكن مش هو اللي بيكتب الـ logic الغلط.",
        "المواعيد الضيقة بتؤدي لتنازلات في الـ requirements والـ design ولـ testing مش كافي."
       ]
      },
      {
       "why": "الـ fixing شغل development (debugging) مش مهمة testing؛ الـ tester بيلاقي الـ defects ويبلغ عنها ويتابعها لحد ما تتقفل <bdi dir=\"ltr\">(Book 2.2.1)</bdi>.",
       "ow": [
        "دي مهمة مكتوبة من مهام الـ testing: فهم الـ requirements وتجهيز خطط الـ verification والـ validation <bdi dir=\"ltr\">(Book 2.2.1)</bdi>.",
        "دي مهمة testing مكتوبة: تجهيز الـ test data وتنفيذ الـ test cases <bdi dir=\"ltr\">(Book 2.2.1)</bdi>.",
        "دي مهمة testing مكتوبة: عمل الـ test plans والـ test scenarios والـ test cases <bdi dir=\"ltr\">(Book 2.2.1)</bdi>.",
        "دي مهمة مكتوبة لوحدها في قايمة مهام الـ testing <bdi dir=\"ltr\">(Book 2.2.1)</bdi>.",
        null
       ]
      },
      {
       "why": "في <bdi dir=\"ltr\">Figure 1.3</bdi> سهم الـ Acceptance Test Plan طالع من الـ Requirements Specifications، لأن الـ acceptance بيراجع متطلبات الـ business <bdi dir=\"ltr\">(Book 1.3.3)</bdi>.",
       "ow": [
        null,
        "المرحلة دي بيطلع منها الـ System Test Plan.",
        "المرحلة دي بيطلع منها الـ Integration Test Plan.",
        "ده مستوى test في الناحية اليمين من الـ V؛ بينفذ خطة، ومش بيعمل خطة الـ acceptance."
       ]
      },
      {
       "why": "الـ system testing هو اختبار الـ system بعد ما الـ units تتجمع، عشان نتأكد إن الـ specifications متحققة <bdi dir=\"ltr\">(Book Table 2.1)</bdi>.",
       "ow": [
        "الـ agile testing بيختبر المنتج من وجهة نظر العميل في مرحلة بدري، أول ما الـ code يبقى متاح.",
        "الـ unit testing بيختبر أصغر جزء قابل للاختبار قبل أي integration.",
        null,
        "الـ acceptance testing بيعمله العميل عشان يتأكد إن المنتج محقق متطلبات الـ business."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الجملة دي بتاعة <b>Millers</b>، وهي صحيحة لأن الـ testing فحص متخطط بيبين الـ software كويس قد إيه، مش مجرد استخدام عشوائي.<br>• تأكيد الـ <b>quality</b>: الـ testing بيتأكد إن الحل محقق متطلبات الـ business، وبيمسك الـ bugs، وبيبين إن الـ system ثابت وجاهز، وبيكشف نقط الضعف، وبيحدد درجة الـ quality وقبول المستخدم.<br>• التشغيل بشكل <b>systematic</b>: البرنامج بيتشغل بشكل incremental و iterative وبـ test cases متصممة، مش بالصدفة.<br>• الظروف الـ <b>controlled</b>: الـ inputs والـ conditions والـ expected results معروفة من الأول، فنقارن السلوك الفعلي بالـ specification، وأي فرق يبقى defect.<br>• مثال: في الـ calculator ندخل <bdi dir=\"ltr\">2 + 3</bdi> ونتوقع 5، ولو طلع رقم تاني يبقى فيه bug.<br>• النتيجة: الـ defects بتتكشف بدري، وده بيوفر وقت وفلوس وبيرضي العميل.",
       "why": "المكان <bdi dir=\"ltr\">(Book 1.1)</bdi>، هدف الـ testing عند Millers. الدرجات على شرح أجزاء الجملة التلاتة وربطها بأهداف الـ testing."
      },
      {
       "ans": "هم قسموا تطور الـ testing لـ <b>خمس فترات</b>، وكل فترة ليها هدف:<br>• لحد 1956، <b>Debugging Oriented</b>: مكانش فيه فرق بين الـ testing والـ debugging.<br>• من 1957 لـ 1978، <b>Demonstration Oriented</b>: الهدف إثبات إن الـ software محقق الـ specifications. وفي السبعينات اتقبلت فكرة إن الـ software ممكن يتعمله testing شامل (exhaustive).<br>• من 1979 لـ 1982، <b>Destruction Oriented</b>: الـ test cases بقت تتصمم بنية إيجاد الـ errors (Myers)، وبدأت أنشطة الـ verification والـ validation.<br>• من 1983 لـ 1987، <b>Evaluation Oriented</b>: الـ National Bureau of Standards طلع guidelines سنة 1983، فالـ testing اتدمج مع الـ analysis والـ design والـ implementation.<br>• من 1988 لـ 2000، <b>Prevention Oriented</b>: الهدف بقى منع الـ errors مش بس اكتشافها، مع test design بدري وتلات مراحل: test planning و test analysis و test design.",
       "why": "المكان <bdi dir=\"ltr\">(Book 1.1.1)</bdi>. درجة لكل فترة: السنين والاسم والهدف بالترتيب."
      },
      {
       "ans": "صفحة الويب ممكن يظهر فيها bugs في الوظايف والشكل والسرعة والمحتوى. وبتقسيمة الكتاب (ستة أنواع) نقدر نصنفها كده، وأمثلة الويب من المعرفة العامة:<br>• نوع الـ <b>conceptual error</b>: كلمة keyword مكتوبة غلط أو syntax غلط، فالزرار مش بيعمل حاجة.<br>• نوع الـ <b>math bug</b>: إجمالي الـ cart غلط بسبب الـ rounding، أو قسمة على صفر.<br>• نوع الـ <b>logical bug</b>: حلقة infinite loop بتوقف الصفحة، أو condition غلط بيعدي login مش صحيح.<br>• نوع الـ <b>resource bug</b>: متغير بيتستخدم قبل ما يتعمله initialize، أو input طويل بيعمل buffer overflow.<br>• نوع الـ <b>co-programming bug</b>: اتنين بيحجزوا آخر كرسي في نفس اللحظة (race condition).<br>• نوع الـ <b>team working bug</b>: لينك أو صورة رايحة لملف غلط، أو صفحة الـ help مش مطابقة للموقع.<br>وكمان الصفحة البطيئة أو الصعبة في الاستخدام تعتبر bug لأنها بتأثر على الـ quality (الـ condition رقم 5).",
       "why": "المكان <bdi dir=\"ltr\">(Book 1.2)</bdi> و <bdi dir=\"ltr\">(Book 1.2.1)</bdi>. الدرجات على الأنواع الستة ومعاهم مثال ويب لكل نوع."
      },
      {
       "ans": "كل عامل منهم يا إما <b>بيدخل</b> الـ bug في الـ software يا إما <b>بيسيبه يعدي</b> من غير ما حد ياخد باله:<br>• فشل الـ <b>communication</b>: معلومات ناقصة أو غلط بين المراحل. مثلًا الـ requirements متوصلتش صح لفريق الـ design، فالـ developers استلموا design غلط. وبيحصل برضه لما developer يعدل code حد تاني.<br>• الـ <b>unrealistic timeframe</b>: المواعيد الضيقة والموارد القليلة بتجبر الفريق على تنازلات في الـ requirements أو الـ design، وده بيطلع design ضعيف و testing مش كافي.<br>• ضعف الـ <b>design logic</b>: الـ software المعقد محتاج R&amp;D و brainstorming، وعدم فهم الـ technical feasibility للمكونات بيعمل bugs.<br>• سوء الـ <b>coding practices</b>: كود مش efficient، أو keywords غلط، أو validation غلط للـ variables. وكمان الأدوات الـ faulty ممكن تطلع code غلط.<br>• نقص الـ <b>skilled testing</b>: أي عيب في عملية الـ testing بيخلي الـ bugs تعدي.<br>والكتاب زود سببين كمان: الـ <b>human factor</b> والـ <b>change requests</b> في آخر لحظة.",
       "why": "المكان <bdi dir=\"ltr\">(Book 1.2.1)</bdi>، أسباب حدوث الـ bug. درجة لكل عامل مع شرح إزاي بيعمل الـ bug."
      },
      {
       "ans": "كل ما الـ bug يتكشف <b>متأخر</b>، تكلفة إصلاحه <b>بتزيد</b>، لأن ناس أكتر ووقت أكتر وشغل متعاد بيدخلوا في الموضوع:<br>• مرحلة الـ <b>requirements</b>: شوية وقت لإعادة كتابة الـ requirements، وسهل يتكشف ويتصلح.<br>• مرحلة الـ <b>coding</b>: الـ developer بياخد وقت في الـ debugging، بس فاهم المشكلة فبيحلها بسهولة.<br>• مرحلة الـ <b>integration</b>: لازم الأول نلاقي الجزء الغلط في الـ code أو الـ configuration، وبيشترك الـ developer والـ system engineers.<br>• مرحلة الـ <b>testing</b>: عملية iterative فيها الـ developer والـ system engineer والـ project manager، والـ bugs بتتسجل وتترتب بالأولوية، فالتكلفة بتزيد والتسليم بيتأخر.<br>• مرحلة الـ <b>production</b>: العملاء كمان بيدخلوا، وبتاخد وقت واستثمار ضخم وبتضر سمعة الشركة.<br>مثال الكتاب: الـ bug اللي تكلفته 1 rupee في الـ requirements بيبقى من 10 لـ 100 في الـ coding والـ testing، ومن آلاف لـ lakhs لو العميل هو اللي لقاه.",
       "why": "المكان <bdi dir=\"ltr\">(Book 1.2.2)</bdi>. الدرجات على المراحل الخمسة بالترتيب، ومين بيشترك، ومثال الـ rupee."
      },
      {
       "ans": "أيوه فيه فرق. الـ <b>Waterfall</b> model <b>sequential</b>، أما الـ <b>Spiral</b> فـ <b>iterative</b> واتعمل عشان يعالج عيوب الـ Waterfall.<br>• المراحل: الـ Waterfall فيه system engineering و analysis و design و coding و testing و maintenance بالترتيب. والـ Spiral فيه planning و risk analysis و design engineering و customer evaluation (testing)، وبتتكرر في cycles.<br>• المخاطر: الـ Spiral فيه مرحلة مخصوصة للـ <b>risk analysis</b>، والـ Waterfall مفيهوش.<br>• النماذج: الـ Spiral بيعمل من 2 لـ 3 <b>prototypes</b> قبل المنتج النهائي، والـ Waterfall بيطلع منتج واحد في الآخر.<br>• رأي العميل: في الـ Spiral العميل بيدي feedback في كل cycle، وفي الـ Waterfall الـ testing بييجي متأخر.<br>• الأخطاء: في الـ Waterfall الـ defects بتتنقل من مرحلة للي بعدها فبتزود التأخير والتكلفة، وفي الـ Spiral بتتحل لما المرحلة تتكرر.<br>• عيب الـ Spiral: الـ iterations بتاخد وقت كتير وده ممكن يزود التكلفة.",
       "why": "المكان <bdi dir=\"ltr\">(Book 1.3.1)</bdi> و <bdi dir=\"ltr\">(Book 1.3.2)</bdi>. الدرجات على sequential مقابل iterative، والـ risk analysis، والـ prototypes، ورأي العميل، وعيب كل واحد."
      },
      {
       "ans": "أيوه. الـ V model بيدخل الـ testing في <b>كل الـ development life cycle</b>. الناحية الشمال من الـ V هي الـ development واليمين هي الـ testing، وكل مرحلة development بتجهز الـ tests بتاعة المستوى اللي قصادها:<br>• مرحلة الـ <b>requirements specifications</b> بتجهز الـ <b>acceptance test plan</b>: العميل بيتأكد إن المنتج محقق متطلبات الـ business.<br>• مرحلة الـ <b>functional specifications</b> بتجهز الـ <b>system test plan</b>: اختبار الـ system كله، ومعاه الـ performance.<br>• مرحلة الـ <b>system design</b> بتجهز الـ <b>integration test plan</b>: كشف الأخطاء في الـ interfaces بين الـ modules.<br>• مرحلة الـ <b>unit design</b> بتجهز الـ <b>unit test cases</b>: كشف أخطاء كتابة الـ code في كل module.<br>بعدها الـ code بيتكتب، والـ tests بتتنفذ من المستوى الأقل للأعلى.<br>الميزة: الـ testers بيراجعوا الـ specification بدري، فالـ defects بتقل والـ quality بتزيد.<br>العيب: مش مناسب لو الـ requirements مش متوثقة بالكامل.",
       "why": "المكان <bdi dir=\"ltr\">(Book 1.3.3)</bdi> و <bdi dir=\"ltr\">Figure 1.3</bdi>. الدرجات على الأزواج الأربعة (رسمة V صغيرة بتفيد) والميزة والعيب."
      },
      {
       "ans": "الـ <b>Rapid Application Development (RAD)</b> هو model خطي (linear sequential) بـ cycle قصيرة جدًا، وبيعتمد على <b>reusable components</b> و <b>prototypes</b>. هنفذه في أربع مراحل:<br>• أول مرحلة <b>requirements planning</b>: نجمع الـ requirements ونخطط الشكل العام للمشروع.<br>• تاني مرحلة <b>design</b>: نجهز model أو prototype للـ system، ونكتب كل الـ requirements والتغييرات اللي حصلت.<br>• تالت مرحلة <b>construction</b>: نستخدم الـ RAD tools ونبني أول prototype ونراجعه على طلبات العميل. لو مش راضي، نعدل ونبني prototype تاني لحد ما يرضى تمامًا.<br>• رابع مرحلة <b>testing and handover</b>: الـ testing بياخد وقت قليل لأن الـ components اتعملها testing قبل كده في مشاريع تانية، وبعدها العميل بيستخدم المنتج.<br>نستخدمه إمتى: في المشاريع الصغيرة اللي الـ requirements بتاعتها مفهومة. مش مناسب للمشاريع المعقدة، ولو component ناقص ممكن المشروع كله يفشل.",
       "why": "المكان <bdi dir=\"ltr\">(Book 1.3.4)</bdi>. الدرجات على المراحل الأربعة بالترتيب، وتكرار الـ prototype، والـ reuse، والعيبين."
      },
      {
       "ans": "الكلام ده صحيح: الـ Agile بيتحكم فيه الـ <b>feedback</b> من الناس، فالتلات أطراف بيشتغلوا مع بعض في كل release.<br>• العملاء (<b>customers</b>) بيدوا feedback على كل release صغيرة، والتغييرات بتتنفذ بسرعة وسهولة.<br>• المطورين (<b>developers</b>) بيقسموا الشغل لأجزاء صغيرة وبيبنوا على وظايف الـ release اللي قبلها.<br>• المختبرين (<b>testers</b>) عارفين الـ requirements اللي بتتنفذ، فبيلاقوا بسهولة أي فرق بين الـ software والـ requirements، وكل release بتتختبر كويس قبل ما تطلع.<br>• طريقة الشغل: <b>incremental rapid cycles</b> بـ releases صغيرة، مش sequential.<br>• مثال الـ <b>Extreme Programming (XP)</b>: المبرمجين بيشتغلوا اتنين اتنين، واحد بيكتب الـ code والتاني بيراجعه ويختبره. وفي الـ <b>test-driven development</b> الـ test cases بتتكتب قبل الـ code.<br>• الفايدة: الـ bugs وسوء الفهم بيتكشفوا بدري، وده مناسب للمشاريع المعقدة اللي بتتغير باستمرار.",
       "why": "المكان <bdi dir=\"ltr\">(Book 1.3.5)</bdi>. الدرجات على الـ feedback، والـ incremental releases، ودور كل طرف، والـ XP كمثال."
      },
      {
       "ans": "مش كل الـ bugs اللي بتتلاقى بتتصلح. أغلبها بيتصلح، لكن فيه منها اللي بيتساب <b>عن قصد</b> بعد قرار مبني على الـ risk. وده <b>Axiom 5</b>. والأسباب هي:<br>• الوقت مش كفاية (<b>not enough time</b>): الـ features كتير والناس قليلة والمواعيد ضيقة.<br>• ساعات مش bug أصلًا (<b>not a bug</b>): ممكن feature تتفهم غلط على إنها bug.<br>• التصليح فيه خطورة (<b>too risky to fix</b>): تصليح bug ممكن يطلع bugs تانية، خصوصًا قبل الـ release على طول.<br>• الموضوع مش مستاهل (<b>not worth it</b>): الـ bugs اللي بتأثر على features هامشية بتتساب.<br>عشان كده الـ tester محتاج حكم كويس يرتب بيه الأولويات: اللي بيسبب خسارة فلوس أو security أو خطر على حياة الناس بيتصلح الأول. مثلًا إجمالي غلط في برنامج بنك بيتصلح فورًا، لكن icon مكانها مش مظبوط في شاشة نادرة ممكن تستنى الـ version الجاية.",
       "why": "المكان <bdi dir=\"ltr\">(Book 2.3, Axiom 5)</bdi>؛ السؤال في Unit 1 بس الأسباب في Unit 2. الدرجات على الأسباب الأربعة وترتيب الأولوية حسب الـ risk."
      },
      {
       "ans": "لأ، <b>طريقة Intel في الأول كانت غلط</b>.<br>• تجاهلت بلاغ <bdi dir=\"ltr\">Dr. Nicely</bdi> ومردتش عليه رد مناسب.<br>• قللت من المشكلة وقالت إن الغلط بيحصل مرة كل 9 مليار عملية عشوائية، مع إن الناتج كان غلط <b>كل مرة</b> مع القيم دي.<br>• عرضت تبديل الـ chips بس للي يثبت إنه محتاج دقة عالية، فالخبراء والناس والإعلام انتقدوها.<br><b>إزاي رجعت ثقة العملاء:</b><br>• أعلنت <b>تبديل مجاني</b> لأي حد يطلب.<br>• اعتذرت للعملاء وللجمهور.<br>• صرفت أكتر من <b>400 مليون دولار</b> على تبديل الـ chips.<br>• بقت تنشر <b>كل المشاكل المعروفة</b> على موقعها الرسمي، وتتابع الـ feedback بتاع العملاء بانتظام.<br>الدرس: الـ bug اللي العميل بيلاقيه هو الأغلى، فلوس وسمعة، والاعتراف بدري أرخص من التخبية.",
       "why": "دي الـ case study اللي قبل <bdi dir=\"ltr\">(Book 1.4)</bdi>، مع تكلفة الـ bugs من <bdi dir=\"ltr\">(Book 1.2.2)</bdi>. الدرجات على الغلط، وخطوات استرجاع الثقة، والدرس."
      },
      {
       "ans": "النوع هو <b>math bug</b>: نقص دقة في القيم الحسابية، في وحدة الـ <b>floating point division</b> جوه الـ chip. العملية <bdi dir=\"ltr\">4195835 / 3145727</bdi> طلعت 1.33374 بدل 1.33382، يعني خطأ نسبي حوالي <bdi dir=\"ltr\">0.006%</bdi>.<br><b>طرق حل المشكلة:</b><br>• إصلاح الـ design وتبديل الـ chips: الـ bug في الـ hardware فكل processor فيه العيب لازم يتبدل. ولحد ما ده يحصل الـ software ممكن يتجنب القسمة دي (معرفة عامة).<br>• مقارنة الناتج بمصدر موثوق: نشغل نفس العمليات على processor تاني، زي ما <bdi dir=\"ltr\">Dr. Nicely</bdi> عمل مع الـ 486، ونقارن بالقيم النظرية.<br>• اختبار inputs أكتر: نستخدم boundary values وقيم random كتير بأدوات automated، لأن مستحيل نجرب كل الـ inputs.<br>• البدء بالـ testing بدري: الـ V model بيخطط الـ tests من مراحل الـ requirements والـ design، لأن bug الـ production هو الأغلى.<br>• الاستماع للعملاء: نسجل كل بلاغ ونرتبه بالأولوية ونرد عليه.",
       "why": "دي الـ case study اللي قبل <bdi dir=\"ltr\">(Book 1.4)</bdi>؛ الـ math bugs في <bdi dir=\"ltr\">(Book 1.2.1)</bdi> والـ V model في <bdi dir=\"ltr\">(Book 1.3.3)</bdi>. الدرجات على اسم النوع وسببه، وبعدها طرق عملية."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "• الـ <b><bdi dir=\"ltr\">Ariane 5 (1996)</bdi></b>: رقم 64-bit اتحوّل لـ 16-bit integer فحصل overflow. الكود كان متاخد من Ariane 4 من غير ما يتجرب على بيانات الطيران الجديدة، والصاروخ اتدمر بعد حوالي 40 ثانية.<br>• الـ <b><bdi dir=\"ltr\">Mars Climate Orbiter (1999)</bdi></b>: فريق بيبعت القيم بوحدات pound والفريق التاني مستنيها metric، فالمركبة ضاعت. السبب <b>communication failure</b>.<br>• الـ <b><bdi dir=\"ltr\">Therac-25 (1985–1987)</bdi></b>: جهاز إشعاع إدّى مرضى جرعات ضخمة بسبب race condition، وفيه ناس ماتت. السبب poor design و testing ضعيف.<br>• صاروخ الـ <b><bdi dir=\"ltr\">Patriot (1991)</bdi></b>: غلطة تقريب صغيرة في الساعة كبرت مع التشغيل ساعات طويلة، فمقدرش يصد صاروخ جاي و28 جندي ماتوا.<br>• معالج الـ <b><bdi dir=\"ltr\">Intel Pentium (1994)</bdi></b>: خانات ناقصة في جدول القسمة طلّعت نتايج غلط (ودي الـ case study بتاعة الـ unit).<br><b>في الامتحان</b>: اكتب اتنين أو تلاتة، واربط كل واحد بسبب من أسباب الـ bugs.",
       "why": "الكتاب كاتب الـ task من غير إجابة (في الـ Unit 1 بعد <bdi dir=\"ltr\">1.2.1</bdi>)، فالأمثلة معلومات عامة، والأسباب هي اللي في الكتاب."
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
       "why": "ده وصف الكتاب للـ test strategy بالنص تقريبًا <bdi dir=\"ltr\">(Book 2.1)</bdi>.",
       "ow": [
        null,
        "اختيار False كان يمشي لو الوصف ده للـ test case، اللي هو أصغر وحدة في الـ testing؛ لكن الـ strategy هي النظرة العامة من فوق."
       ]
      },
      {
       "why": "الكتاب كاتب ده كأول عيب في الـ <b>manual</b> testing، مش الـ automation <bdi dir=\"ltr\">(Book 2.1.3)</bdi>.",
       "ow": [
        "اختيار True بينقل عيب من الـ manual testing للـ automation، مع إن الـ automation بيقلل وقت الـ tests المتكررة.",
        null
       ]
      },
      {
       "why": "دي أول ميزة للـ white box testing في الكتاب <bdi dir=\"ltr\">(Book 3.1.2)</bdi>.",
       "ow": [
        null,
        "اختيار False ينفع مع الـ black box testing، لأن الـ tester فيه مش عارف الـ code الداخلي وبيعتمد على الـ specifications."
       ]
      },
      {
       "why": "الـ tester بيبدأ بالـ <b>test-to-pass</b>، ولما الـ software يعديه بييجي الـ test-to-fail <bdi dir=\"ltr\">(Book 3.2.1)</bdi>.",
       "ow": [
        "اختيار True بيعكس الترتيب: مفيش فايدة نضغط على الـ software لأقصى حد قبل ما وظايفه العادية تشتغل.",
        null
       ]
      },
      {
       "why": "ده الـ <b>bad data</b> testing. أما الـ mutation testing فبيعمل تعديلات بسيطة في الـ source code <bdi dir=\"ltr\">(Book 3.2.3, 3.2.5)</bdi>.",
       "ow": [
        "اختيار True بيخلط بين تغيير الـ input وتغيير الـ code؛ الـ mutation بيغير الـ code مش الـ data.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "في الـ functional testing الـ tester بيراجع الـ behavior بس ومش بيبص على الـ code الفعلي <bdi dir=\"ltr\">(Book 2.1.1)</bdi>.",
       "ow": [
        "مراجعة الـ source code هي الـ structural testing (white box)، والجملة نفسها مستبعداها.",
        null,
        "الـ syntax بيتراجع في الـ static testing على الـ code، زي الـ syntax check.",
        "الـ structure بتاع الـ code هو هدف الـ structural testing، النوع العكسي."
       ]
      },
      {
       "why": "في الـ static testing الـ developer بيراجع الـ code سطر سطر من غير ما يشغل البرنامج <bdi dir=\"ltr\">(Book 2.1.2)</bdi>.",
       "ow": [
        "استخدام الـ executable form هو الـ dynamic testing، لأن البرنامج بيتشغل.",
        "المقارنة بالـ expected output محتاجة تشغيل البرنامج، فهي تبع الـ dynamic testing.",
        "الـ testing tool بتشغل الـ tests في الـ automated testing؛ الـ static ممكن يستعين بأدوات، بس اللي بيتفحص هو الـ code.",
        null
       ]
      },
      {
       "why": "الـ white box testing اسمه كمان glass box testing، واسمه برضه structural testing <bdi dir=\"ltr\">(Book 3.1.2)</bdi>.",
       "ow": [
        null,
        "الـ black box testing اسمه functional أو behavioral testing، والداخل فيه مخفي.",
        "الـ manual testing معناه إن ناس بتنفذ الـ tests من غير أدوات، ومالوش علاقة برؤية الـ code.",
        "الـ dynamic testing معناه تشغيل البرنامج، وممكن يكون black box أو white box."
       ]
      },
      {
       "why": "الكتاب بيقول إن تطوير test cases كويسة ضروري جدًا، لأن إيجاد الـ bugs معتمد عليها <bdi dir=\"ltr\">(Book 3.1.1)</bdi>.",
       "ow": [
        "كتابة الـ source code شغل الـ developer، مش جزء من الـ testing.",
        "الـ axioms حقايق بديهية عن الـ testing؛ بنسلم بيها ومش بنطورها.",
        null,
        "الأدوات غالبًا بتتشترى من vendor، وبرضه محتاجة test cases عشان تشتغل."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ test cases اللي بتراجع تركيب الـ code الفعلي اسمها structural testing أو white box <bdi dir=\"ltr\">(Book 2.1.1)</bdi>.",
       "ow": [
        null,
        "الـ functional testing بيراجع الـ behavior بس: الـ outputs لـ inputs معينة، من غير ما يبص على الـ code.",
        "الـ static testing بيحلل البرنامج من غير تشغيل، فمش بيختبر الـ code بيشتغل إزاي وهو شغال.",
        "الـ black box testing اسم تاني للـ functional testing، والـ code مخفي عن الـ tester."
       ]
      },
      {
       "why": "الـ dynamic testing بيتعمل عشان نشوف رد الـ system على predefined inputs <bdi dir=\"ltr\">(Book 2.1.2)</bdi>.",
       "ow": [
        "الـ static testing بيراجع صحة الـ code والـ logic من غير تشغيل، فمفيش response نشوفه.",
        "ده بيشغل البرنامج بس هدفه مسارات الـ code الداخلية، مش مجرد رد الـ system.",
        null,
        "الـ structural testing بيراجع تركيب الـ code الفعلي، مش الـ response."
       ]
      },
      {
       "why": "دي مش موجودة في قايمة الصفات العشرة بتاعة الكتاب، فهي اختيارية للـ tester عمومًا <bdi dir=\"ltr\">(Book 2.2.2)</bdi>.",
       "ow": [
        "دي صفة مكتوبة في القايمة: يكون explorative ويدخل في مواقف مش معروفة <bdi dir=\"ltr\">(Book 2.2.2)</bdi>.",
        "دي صفة مكتوبة: يكون sharp وياخد باله من التغييرات الصغيرة <bdi dir=\"ltr\">(Book 2.2.2)</bdi>.",
        "دي صفة مكتوبة، ومطلوبة وهو بيقول للـ developers إن الـ software فيه نقص <bdi dir=\"ltr\">(Book 2.2.2)</bdi>.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الـ <b>test strategy</b> بتقول عايزين نحقق <b>إيه</b> وبأي موارد، والـ <b>test technique</b> بتقول هندور على الـ bugs <b>إزاي</b>.<br>• الـ <b>test strategy</b>: جملة مختصرة بتوصف إزاي أهداف الـ testing هتتحقق. بتبص من فوق على الـ objectives والـ techniques والـ resources.<br>• الـ <b>test technique</b>: عملية بتضمن إن الـ application شغال بشكل منظم، وبتستهدف جزء معين عشان تلاقي الـ bugs. زي structural أو functional، و static أو dynamic، و manual أو automated.<br><b>التخطيط للـ strategy بيفيد لأنه:</b><br>• بيخلي الـ stakeholders يتفقوا على الأهداف<br>• بيظبط التوقعات<br>• بيحدد أنواع الـ tests المطلوبة في كل المستويات<br>• بينظم الـ testing وبيعمل framework لكل مرحلة في المشروع<br>• بيساعد في اختيار الـ technique والأدوات المناسبة<br>مثال: الـ strategy لصفحة login ممكن تكون اختبار كل release أوتوماتيك، والـ technique هي black box testing بـ passwords صحيحة وغلط.",
       "why": "المكان <bdi dir=\"ltr\">(Book Unit 2, Introduction)</bdi> و <bdi dir=\"ltr\">(Book 2.1)</bdi>. الدرجات على التعريفين والفرق وبعدها فوايد التخطيط."
      },
      {
       "ans": "الـ tester الكويس محتاج <b>أسلوب منظم ومنضبط</b>، ومهارات <b>تحليلية</b> قوية، ومعرفة كويسة بالـ <b>domain</b>. والصفات المطلوبة:<br>• رغبة قوية في الـ <b>quality</b><br>• روح استكشاف (<b>explorative</b>) ودخول مواقف مش معروفة<br>• إبداع وإصرار (<b>creative and relentless</b>) في اكتشاف الـ bugs<br>• لباقة ودبلوماسية (<b>tactful and diplomatic</b>) مع الـ developers وهو بيوضح النقص<br>• قدرة على فهم <b>احتياجات العميل</b><br>• موازنة بين الموارد المتاحة والتركيز على الأماكن المتوقع فيها bugs لما الوقت يكون ضيق<br>• حكم كويس (<b>judgment</b>) في تقييم الأجزاء الـ high-risk<br>• دقة ملاحظة (<b>sharp</b>) للتغييرات الصغيرة<br>• فهم كويس لعملية الـ <b>software development</b><br>• معرفة تقنية بالـ testing <b>methods</b> والـ <b>tools</b> والـ <b>criteria</b><br>مثال: لو فاضل يومين على release برنامج بنك، هبدأ باختبار تحويل الفلوس لأنه الجزء الـ high-risk.",
       "why": "المكان <bdi dir=\"ltr\">(Book 2.2.2)</bdi>. الكتاب كاتب عشر صفات، وكل واحدة عليها درجة."
      },
      {
       "ans": "لأ، <b>المعرفة بالـ domain لوحدها مش كفاية</b>. الـ tester محتاج كمان مهارات تقنية، وأهم من كده <b>soft skills</b>، لأنه بيتعامل مع developers وعملاء.<br><b>المعرفة المطلوبة:</b> الـ domain، وعملية الـ software development، والـ testing methods والـ tools والـ criteria.<br><b>الـ soft skills المطلوبة:</b><br>• اللباقة والدبلوماسية (<b>tactful</b>): يبلغ الـ developers بالعيوب من غير ما يضايقهم.<br>• الإبداع والإصرار (<b>creative and relentless</b>) في اكتشاف الـ bugs.<br>• حب الاستكشاف (<b>explorative</b>): يجرب مواقف مش معروفة.<br>• فهم العميل: يشوف المنتج بعين الـ end user.<br>• الحكم والموازنة (<b>judgment</b>): يركز على الأجزاء الـ high-risk لما الوقت والموارد يقلوا.<br>• دقة الملاحظة (<b>sharp</b>) للتغييرات الصغيرة.<br>• السلوك المهني: يمسك أعصابه (Axiom 8)، لأن الـ testers مش أكتر ناس محبوبة في المشروع.<br>مثال: يقول إن صفحة الـ login بتقع مع password فاضي ودي الخطوات، مش يقول للـ developer إن الـ code بتاعه وحش.",
       "why": "المكان <bdi dir=\"ltr\">(Book 2.2.2)</bdi> و <bdi dir=\"ltr\">(Book 2.3, Axiom 8)</bdi>. الدرجات على لأ بوضوح، وبعدها الـ soft skills مع مثال."
      },
      {
       "ans": "الـ static testing ممل ومتعب لأن <b>كل سطر في الـ software لازم الـ developers يراجعوه</b>، والبرنامج <b>مش بيتشغل</b>.<br>• مفيش تشغيل: مفيش output يدلنا على مكان الـ bug، فلازم الناس تقرا الـ code وتتابع الـ logic بنفسها.<br>• حجم كبير: الـ software المعقد فيه عدد سطور ضخم، فالمراجعة بتاخد وقت وتركيز.<br>• حاجات كتير تتراجع: الـ syntax والصحة والـ logic، عن طريق الـ feasibility review والـ code review.<br><b>إزاي المشكلة بتقل:</b> اتعملت <b>tools</b> كتير بتخلي الـ developers يعملوا الـ static test أسرع، زي الـ syntax checkers.<br><b>ليه لسه بنعمله:</b><br>• لأنه <b>preventive</b> وبيخلص في مرحلة الـ verification<br>• لأنه بيكشف الـ bugs بدري، فوقت إصلاحها أقل<br>• لأنه <b>cost effective</b> مقارنة بالـ dynamic testing، اللي بيتعمل بعد ما unit أو module أو الـ software كله يخلص",
       "why": "المكان <bdi dir=\"ltr\">(Book 2.1.2)</bdi>. الدرجات على مراجعة كل سطر من غير تشغيل، ودور الـ tools، وليه لسه مفيد."
      },
      {
       "ans": "أيوه فيه فرق. الـ <b>verification</b> بيتأكد إننا بنبني المنتج بالطريقة الصح، والـ <b>validation</b> بيتأكد إن المنتج نفسه هو اللي العميل محتاجه.<br>• السؤال: الـ verification بيسأل <bdi dir=\"ltr\">\"Are we building the product <b>right</b>?\"</bdi>، والـ validation بيسأل <bdi dir=\"ltr\">\"Are we building the <b>right product</b>?\"</bdi><br>• الوقت: الـ verification قبل ما مرحلة الـ testing تبدأ، والـ validation بعده لما المنتج الفعلي يتختبر.<br>• الأنشطة: الـ verification فيه reviews و inspections و meetings و code reviews، والـ validation فيه تشغيل الـ software.<br>• نوع الـ testing: الـ static testing تبع الـ verification (preventive)، والـ dynamic testing تبع الـ validation (curative).<br>• اللي بيتكشف: الـ verification بيكشف الـ failures المحتملة بدري، والـ validation بيكشف الـ defects اللي من اختلاف الـ functionality عن الـ specifications.<br>• علاقته بالـ quality: الـ QA أقرب للـ verification، والـ QC أقرب للـ validation.<br>مثال: مراجعة code الـ login تبقى verification، وتشغيل الصفحة بـ password غلط ومراجعة رسالة الخطأ تبقى validation.",
       "why": "المكان <bdi dir=\"ltr\">(Book 2.4)</bdi>، مع الـ static والـ dynamic من <bdi dir=\"ltr\">(Book 2.1.2)</bdi>. السؤالين المشهورين هم الجزء اللي لازم يتكتب."
      },
      {
       "ans": "ده <b>Axiom 5</b>. مهما كان المجهود اللي اتبذل في إيجاد الـ bug، ممكن ميتصلحش، لأن الفريق بيعمل <b>trade-offs</b> وبياخد <b>قرارات مبنية على الـ risk</b> لكل bug. والأسباب:<br>• الوقت مش كفاية (<b>not enough time</b>): المشروع فيه features كتير، وناس قليلة في الـ coding والـ testing، ومواعيد صارمة.<br>• مش bug أصلًا (<b>not a bug</b>): اللي اتلاقى ممكن يكون feature اتفهمت غلط.<br>• التصليح خطر (<b>too risky to fix</b>): التصليح ممكن يطلع bugs تانية، فبنتجنب تغييرات آخر لحظة قبل الـ release.<br>• مش مستاهل (<b>not worth it</b>): الـ bugs اللي في features هامشية بتتساب.<br>عشان كده الـ tester محتاج <b>حكم كويس</b> يحدد أنهي bugs الأهم.<br>مثال: قبل الـ release بيوم لقينا محاذاة مش مظبوطة في تقرير نادر الاستخدام. تعديل كود العرض المشترك ممكن يبوظ شاشات تانية، فالفريق بيسجل الـ bug ويسيبه للـ version الجاية.",
       "why": "المكان <bdi dir=\"ltr\">(Book 2.3, Axiom 5)</bdi>. درجة لكل سبب من الأربعة، ومعاهم مثال."
      },
      {
       "ans": "لأ. <b>تنفيذ</b> الـ tests بس هو اللي مش محتاج حد، لكن الناس لسه مطلوبة قبله وبعده.<br><b>اللي الـ tool بتعمله لوحدها:</b> بتشغل الـ test software حسب الـ test case، وبتدي الـ inputs، وبتقارن الـ output بالـ expected output، وبتطلع report مفصل.<br><b>اللي الناس لازم تعمله:</b><br>• كتابة الـ <b>test cases</b> وإدخالها للـ tool. الكتاب بيقول إن الأدوات محتاجة تدخل بشري في البداية لتوفير الـ test cases.<br>• اختيار الـ tool وشراها والتدريب عليها.<br>• تجهيز الـ test environment والـ test data.<br>• قراءة الـ report وتحديد هل النتيجة bug فعلًا، وبعدها إصلاحه.<br>• تحديث الـ test cases لما الـ requirements تتغير (معرفة عامة).<br>مقارنة بالـ manual testing: الـ manual محتاج ناس في <b>كل</b> مرحلة، فهو أبطأ ومعرض لأخطاء بشرية.<br>مثال: الـ tester بيكتب test للـ login مرة واحدة، والـ tool بتكرره مع كل release.",
       "why": "المكان <bdi dir=\"ltr\">(Book 2.1.3)</bdi>. الدرجات على لأ بوضوح، ودور الـ tool، والشغل البشري في البداية، وأهمه كتابة الـ test cases."
      },
      {
       "ans": "لأ، <b>هم مش mutually exclusive</b>. الاتنين جزء من إدارة الـ quality في المشروع وبيكملوا بعض. والأقرب للـ testing هو الـ <b>quality control (QC)</b>.<br>• الهدف: الـ QA <b>بيمنع</b> الـ defects، والـ QC <b>بيكتشفها ويصلحها</b>.<br>• التركيز: الـ QA على الـ <b>process</b>، والـ QC على الـ <b>product</b>.<br>• الوقت: الـ QA أثناء تطوير المنتج، والـ QC بعد تطويره.<br>• الطبيعة: الـ QA أقرب للـ verification، والـ QC أقرب للـ validation.<br>• مين بيعمله: الـ QA بيعمله manager أو حتى طرف تالت، والـ QC غالبًا فريق الـ testing.<br>• الأنشطة: الـ QA فيه process checklists و project audits و standards development، والـ QC فيه inspections و reviews و walkthroughs.<br>• المبدأ: الـ QA هو <bdi dir=\"ltr\">\"fit for purpose\"</bdi> و <bdi dir=\"ltr\">\"right the first time\"</bdi>، والـ QC هو <bdi dir=\"ltr\">\"fix the problem\"</bdi>.<br>ليه الـ QC أقرب: لأنه بيستخدم الـ unit والـ integration والـ system testing عشان يلاقي الـ bugs والـ errors. واللي الـ QC بيلاقيه بنحسن بيه الـ QA process (معرفة عامة).",
       "why": "المكان <bdi dir=\"ltr\">(Book 2.4)</bdi>، مقارنة الـ QA والـ QC. الدرجات على لأ، والمقارنة، وبعدها الـ QC مع السبب."
      },
      {
       "ans": "ده <b>Axiom 2</b>. مستحيل نختبر البرنامج بالكامل (Axiom 1)، فالـ tester لازم يسيب inputs من غير اختبار، <b>وكل input بيتساب فيه risk</b>. ممكن يكون هو اللي بيعمل failure ويسبب خسارة فلوس أو security أو حتى حياة ناس.<br><b>الـ tester لازم يوازن:</b><br>• الاختبار <b>الزيادة</b> بيرفع تكلفة التطوير.<br>• الاختبار <b>القليل</b> ممكن يخلي الـ software يفشل، وده بيكلف الشركة كتير.<br>• الـ missed bugs والـ over testing والـ under testing كلهم بيزودوا التكلفة العامة.<br><b>أحسن كمية testing</b> في النص بينهم: أكبر مجهود للأجزاء الـ high-risk، وترتيب الـ tests حسب الضرر اللي الـ failure هيسببه.<br>مثال: في الـ ATM نختبر مبالغ السحب والـ password بعمق، ونقلل الوقت على ألوان شاشة الترحيب.",
       "why": "المكان <bdi dir=\"ltr\">(Book 2.3, Axiom 2)</bdi>. الدرجات على إن مستحيل نختبر كل الـ inputs، وخطر اللي بيتساب، والزيادة مقابل القليل، ومثال."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "<b>أولًا، لو لسه متكشفتش</b>: الـ fault موجود في الـ software سواء حد شافه أو لأ. بس محدش يقدر يبلّغ عنه أو يصلّحه، فبالنسبة للـ testers <b>لسه مش bug معروف</b>. الكتاب مسميه <b>latent bug</b>: ممكن يفضل في أكتر من version ومن غير ضرر لفترة، وبعدين يظهر.<br><b>ثانيًا، لازم يكون ملحوظ؟</b> أيوه، عشان <b>نسميه</b> bug. الـ bug بيتبلّغ عنه لما حد يشوف الـ software بيتصرف غير الـ specification أو غير توقع المستخدم. واللي مش بيتشاف مينفعش يتبلّغ عنه ولا يتكرر ولا يتصلّح.<br><b>مثال من عندنا</b>: برنامج بيقع يوم 29 فبراير بس. الغلطة في الكود طول السنة، لكن بتتلاحظ في اليوم ده بس.<br><b>الخلاصة</b>: عشان كده الـ testing يقدر يثبت إن فيه bugs، ومش يقدر يثبت إن مفيش.",
       "why": "موجودة في الـ Unit 2 عند Axiom 6 والـ box بتاع الـ latent bug. الكتاب سأل السؤالين ومجاوبش عليهم مباشرة."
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
       "why": "كل technique بتستهدف جزء معين: مثلًا الـ black box بيراجع الـ features والـ behavior، والـ white box بيراجع قوة الـ code وثباته <bdi dir=\"ltr\">(Book Unit 3, Introduction)</bdi>.",
       "ow": [
        null,
        "اختيار False معناه إن technique واحدة تنفع لكل حاجة، والكتاب بيقول إن الشركات لازم تختار المناسب للي عايزة تختبره."
       ]
      },
      {
       "why": "الكتاب شارح طريقتين للـ static black box: الـ High Level والـ Low Level Specification Test Technique <bdi dir=\"ltr\">(Book 3.2)</bdi>.",
       "ow": [
        null,
        "اختيار False بيتجاهل إن الـ specification بتتراجع الأول من فوق (high level) وبعدها بالتفصيل (low level)."
       ]
      },
      {
       "why": "النوعين ليهم مميزات وعيوب، والخبراء شايفين إن استخدامهم مع بعض بيدي نتيجة أحسن <bdi dir=\"ltr\">(Book 3.1.2)</bdi>.",
       "ow": [
        null,
        "اختيار False معناه نستخدم نوع واحد بس، وساعتها يا الـ code الداخلي يا وجهة نظر المستخدم هتفضل من غير اختبار."
       ]
      },
      {
       "why": "الـ tester لازم يبدأ بالـ <b>test-to-pass</b>، ولما الـ software يعديه يعمل الـ test-to-fail <bdi dir=\"ltr\">(Book 3.2.1)</bdi>.",
       "ow": [
        "اختيار True بيعكس ترتيب الكتاب: الظروف العادية الأول، وبعدها الظروف القصوى.",
        null
       ]
      },
      {
       "why": "ده وصف الـ <b>bad data</b> testing. في الـ mutation testing الـ tester بيعدل تعديلات بسيطة في الـ source code <bdi dir=\"ltr\">(Book 3.2.3, 3.2.5)</bdi>.",
       "ow": [
        "اختيار True بيخلط بين input غلط و code متغير؛ الـ mutation تغيير زي <bdi dir=\"ltr\">!=</bdi> تبقى <bdi dir=\"ltr\">==</bdi>، مش input غريب.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ functional testing (black box) اسمه كمان behavioral testing: بيبص على الـ outputs لـ inputs مختارة <bdi dir=\"ltr\">(Book 2.1.1, 3.1.1)</bdi>.",
       "ow": [
        "الـ internal logic بيتراجع في الـ white box testing؛ وفي الـ functional الـ tester مش عارفه.",
        "الـ code clarity من الحاجات اللي الـ white box testing بيراجعها على مستوى الـ source code.",
        "الـ branching statements جوه الـ code، فهي تبع الـ white box testing.",
        null
       ]
      },
      {
       "why": "الـ specification بتتختبر بالـ High Level والـ Low Level Specification Test Technique <bdi dir=\"ltr\">(Book 3.2)</bdi>.",
       "ow": [
        "دي techniques للـ dynamic black box: بتشغل الـ software بـ data.",
        null,
        "الـ random testing بيدي inputs عشوائية للـ software وهو شغال، والـ mutation بيغير الـ code؛ ولا واحد فيهم بيراجع الـ specification.",
        "الـ data testing والـ state testing هم dynamic techniques محتاجة الـ software يكون شغال."
       ]
      },
      {
       "why": "الـ tester مش عارف الشغل الداخلي، فإيجاد الـ bugs معتمد بالكامل على الـ test cases <bdi dir=\"ltr\">(Book 3.1.1, 3.2)</bdi>.",
       "ow": [
        null,
        "الـ state diagrams بتستخدم في الـ state testing بس، والكتاب بيقول إن رسمها صعب، مش إنها أساسية لكل testing.",
        "الـ user manual مثال على specification document بيتختبر، مش حاجة الـ tester بيطورها.",
        "الـ guidelines بتيجي من الشركات أو الـ industry أو الحكومة، والـ tester بيتأكد إنها متبعة."
       ]
      },
      {
       "why": "الـ state based testing بيستخدم في الـ high level black box testing، خصوصًا مع الـ object oriented programming <bdi dir=\"ltr\">(Book 3.2.4)</bdi>.",
       "ow": [
        "الـ glass box اسم تاني للـ white box testing، عكس الـ black box.",
        "الـ mutation testing بيعدل الـ source code، فمش technique للـ high level black box.",
        null,
        "دي static technique بتراجع تفاصيل الـ specification زي الـ completeness والـ accuracy."
       ]
      },
      {
       "why": "الـ equivalence partitioning بيجمع الـ test cases دي في class واحدة، فـ test case واحدة من كل class كفاية <bdi dir=\"ltr\">(Book 3.2.2)</bdi>.",
       "ow": [
        "الـ state testing بيراجع الـ states والـ transitions بتاعة الـ software وهو شغال.",
        null,
        "الـ random testing بيدي inputs عشوائية ويقارن الناتج بالمتوقع، ومش بيجمع الـ test cases في مجموعات.",
        "الهدف الأساسي للـ mutation testing هو مراجعة سلوك الـ code بعد تعديله."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ structural testing (white box) بيشتغل على الـ source code وبيراجع الـ logic بتاعه <bdi dir=\"ltr\">(Book 3.1.2, 3.3)</bdi>.",
       "ow": [
        null,
        "الـ functional testing بيقارن الـ outputs بالمتوقع ومش بيبص على الـ code.",
        "الـ static testing معناه اختبار من غير تشغيل، وممكن يكون على specification، فمش مخصوص لاختبار الـ code بيشتغل إزاي.",
        "في الـ black box testing الـ tester مش عارف الـ internal logic بتاع الـ software."
       ]
      },
      {
       "why": "دي الميزة رقم 4 للـ black box testing <bdi dir=\"ltr\">(Book 3.1.1)</bdi>.",
       "ow": [
        "الـ white box testing بيتعمل على مستوى الـ source code، من ناحية المبرمج.",
        "الـ automation معناه تشغيل الـ tests بـ tool، ومش مرتبط بوجهة نظر المستخدم ولا بالـ specifications.",
        "الـ manual testing معناه إن ناس بتنفذ الـ tests؛ ممكن الـ tester يمثل دور المستخدم، بس الكتاب مش ناسب له الميزة دي بتاعة الـ specifications.",
        null
       ]
      },
      {
       "why": "الـ test-to-fail بيدي قيم قصوى وغلط عشان يشوف الـ software ممكن يتكسر إزاي <bdi dir=\"ltr\">(Book 3.2.1)</bdi>.",
       "ow": [
        "الـ test to pass بيراجع التشغيل العادي، ومش بيضغط على الـ software ولا بيحاول يكسره.",
        null,
        "الـ data testing بيختبر بيانات الـ input والـ output والقيم الوسيطة؛ جزء الـ boundary فيه بيلمس الحدود، لكن الضغط لحد الكسر هو تعريف الـ test to fail.",
        "الـ state testing بيراجع حالات الـ software والـ transitions بينها."
       ]
      },
      {
       "why": "الكتاب بيقول إن الـ random testing اسمه كمان Gorilla testing أو Adhoc testing <bdi dir=\"ltr\">(Book 3.2.5)</bdi>.",
       "ow": [
        "اسمه التاني هو equivalence classing.",
        "الـ data testing فيه boundary و sub-boundary و nulls و bad data، والكتاب مش مديله الاسم ده.",
        null,
        "الـ test to pass بيستخدم inputs عادية ومتخططة، عكس الاختبار من غير تخطيط."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "<b>أيوه، موافق.</b> النوع المناسب هو الـ <b>state testing</b>، وهو technique من الـ dynamic black box.<br>• الـ <b>state</b>: وضع أو حالة الـ software في أي لحظة وهو شغال.<br>• الـ <b>state transition</b>: الانتقال من state لـ state تانية.<br>• الـ <b>state diagram</b>: رسم graph فيه كل الـ states والـ transitions، وفيه start state و end state وبينهم states بتمثل الـ logical flow.<br><b>طريقة الاختبار:</b> نراجع كل state وكل transition في الرسم، لأن كل state مختلفة وكل transition عملية جديدة.<br>مثال 1: لو البرنامج لازم يروح من A لـ B ومن B لـ C، الـ tester بيشوف هل بيروح من A لـ C أو من C لـ B. الانتقال الغلط ده bug.<br>مثال 2: في برنامج Paint اختيار الـ air-brush بيغير الـ state من القلم الـ default.<br>مناسب للـ software الـ event-driven زي الـ GUI، وللـ object oriented. والصعوبة إن رسم الـ diagram ممكن يبقى معقد.",
       "why": "المكان <bdi dir=\"ltr\">(Book 3.2.4)</bdi>. الدرجات على أيوه، واسم الـ state testing، وبعدها الـ state والـ transition والـ diagram مع مثال."
      },
      {
       "ans": "المستويين بيلاقوا الـ bugs <b>جوه الـ specification</b> نفسها قبل تشغيل الـ software، فالأخطاء مش بتوصل للـ design ولا الـ code ولا المستخدم.<br><b>الـ high level (نبص على الـ specification كلها):</b><br>• نقراها <b>بعين العميل</b> ونتأكد إن مفيش حاجة ناقصة<br>• نتأكد إنها ماشية على الـ <b>standards والـ guidelines</b>: قواعد الشركة، ومتطلبات الـ industry، والحكومة، والـ GUI، والـ security<br>• نقارنها بمنتجات المنافسين في الـ complexity والـ features والـ quality والـ security<br><b>الـ low level (نراجع التفاصيل):</b><br>• نراجع الـ <b>attributes</b>: completeness و accuracy و precision/clarity و relevance و feasibility و code-free و testable<br>• ندور على <b>الكلمات المشبوهة</b> زي always و never و obviously و etc و sometimes و fast و efficient<br>مثال: جملة إن الصفحة fast مش ممكن نختبرها، لكن لو بقت خلال ثانيتين تبقى واضحة و testable.<br>النتيجة: specification صحيحة وواضحة وكاملة بتدي design أحسن و test cases أحسن ومنتج محقق توقعات العميل بتكلفة أقل.",
       "why": "المكان <bdi dir=\"ltr\">(Book 3.2)</bdi>، طريقتين الـ high level والـ low level. الدرجات على اللي كل مستوى بيراجعه، وبعدها إزاي بيحسن الـ quality."
      },
      {
       "ans": "الفرق بينهم في <b>الهدف</b> وفي <b>الـ inputs</b>، مع إن الاتنين dynamic black box techniques.<br>• الهدف: الـ test-to-pass بيتأكد إن الوظايف العادية شغالة، والـ test-to-fail بيحاول يكسر الـ software.<br>• الظروف: الـ test-to-pass في ظروف عادية، والـ test-to-fail في ظروف قصوى وبيوصل الـ software لآخره.<br>• المدخلات: الـ test-to-pass قيم عادية، والـ test-to-fail قيم قصوى وغلط.<br>• الترتيب: الـ test-to-pass <b>الأول</b>، ولما الـ software يعديه نعمل الـ test-to-fail.<br><b>مثال الكتاب:</b> calculator بيحسب المتوسط لأكتر من 1000 رقم.<br>• في الـ <b>test-to-pass</b>: ندخل كام مية رقم من غير ما نعدي الألف، ونراجع المتوسط.<br>• في الـ <b>test-to-fail</b>: ندخل أكتر من ألف وبعدها أكتر من ألفين. ده ممكن يعمل overload وبيعرفنا أقصى عدد البرنامج يستحمله.",
       "why": "المكان <bdi dir=\"ltr\">(Book 3.2.1)</bdi>. الدرجات على الهدف والظروف والـ inputs والترتيب ومثال الـ calculator."
      },
      {
       "ans": "<b>مميزات الـ black box testing:</b><br>• مش لازم الـ testers يفهموا <b>الشغل الداخلي</b>، وسهل يعملوا test cases بعين الـ end user.<br>• التعامل أغلبه مع الـ <b>GUI</b>، فالـ test cases بتتعمل بسرعة وسهولة.<br>• تصميم الـ test cases ممكن يبدأ <b>أول ما الـ specification تخلص</b>.<br>• بيكشف أي <b>غموض أو تناقض</b> في الـ specifications.<br><b>مميزات الـ white box testing:</b><br>• الـ tester عارف الـ code الداخلي، فسهل يعمل <b>test cases فعالة</b>.<br>• الاختبار على مستوى الـ code بيساعد في <b>تحسين الـ code</b>.<br>• السطور <b>الزيادة</b> اللي ممكن تعمل hidden bugs بتتشال.<br><b>الاختيار:</b> الـ black box بيجاوب سؤال الـ validation (بنبني الـ software الصح؟)، والـ white box بيجاوب سؤال الـ verification (بنبني الـ software بطريقة صح؟). واستخدام <b>الاتنين مع بعض</b> بيدي نتيجة أحسن.<br>مثال: في الـ ATM الـ black box بيراجع الشاشات والـ menus، والـ white box بيراجع الـ code اللي بيحسب الرصيد.",
       "why": "المكان <bdi dir=\"ltr\">(Book 3.1.1)</bdi> و <bdi dir=\"ltr\">(Book 3.1.2)</bdi>، قوايم المميزات: أربعة للـ black box وتلاتة للـ white box."
      },
      {
       "ans": "<b>أيوه فيه فرق.</b> الـ <b>boundary condition</b> جاية من القيم اللي المستخدم بيدخلها، والـ <b>sub-boundary condition</b> جاية من الـ system نفسه.<br>• المصدر: الـ boundary هي أقصى أو أقل قيمة الـ application بيقبلها. والـ sub-boundary قيمة مرتبطة بالـ <b>hardware</b> اللي الـ software شغال عليه.<br>• الظهور: الـ boundary تهم الـ end user. والـ sub-boundary مش بتهمه، بس لازم تتختبر وإلا هتفضل bugs مش مكتشفة.<br>• طريقة الاختبار: في الـ boundary نستخدم الحدود واللي براها على طول: <bdi dir=\"ltr\">minimum - 1</bdi> و <bdi dir=\"ltr\">maximum + 1</bdi>. وفي الـ sub-boundary نستخدم قيم زي <b>powers of two</b>.<br>مثال الـ boundary: خانة نص بتقبل من 1 لـ 255 حرف، فنختبر 1 و 255، وبعدها 254 و 256.<br>مثال الـ sub-boundary: الـ byte بيشيل من 0 لـ 255، فندخل 0 أو 1 أو 255 أو 256 ونشوف رد الـ software.<br>الاتنين جزء من الـ <b>data testing</b> مع الـ nulls والـ bad data.",
       "why": "المكان <bdi dir=\"ltr\">(Book 3.2.3)</bdi>. الدرجات على قيم المستخدم مقابل قيم الـ system، ومثال لكل واحدة."
      },
      {
       "ans": "<b>أيوه، موافق.</b> الـ <b>equivalence partitioning</b> (أو equivalence classing) بيقسم الـ test cases لـ classes. كل الـ test cases في نفس الـ class بتعمل نفس نوع الاختبار وبتطلع output شبه بعض، فـ <b>test case واحدة من كل class</b> كفاية.<br>• ليه العدد بيقل: مجموعة ضخمة من الـ inputs بتبقى عدد محدود من الـ classes.<br>• ليه الـ quality بتفضل: كل class لسه بتتختبر، سواء <b>valid</b> (محققة الشرط) أو <b>invalid</b> (مش محققاه). وباقي قيم نفس الـ class هتكرر نفس النتيجة.<br><b>مثال:</b> رخصة السواقة مسموحة من سن 18 لـ 60.<br>• الـ class الـ valid: من 18 لـ 60، نختبر 45<br>• أول class invalid: أقل من 18، نختبر 15<br>• تاني class invalid: أكبر من 60، نختبر 65<br>يعني 3 test cases بدل ما نجرب كل الأعمار.<br><b>القاعدة:</b> الـ range ليها على الأقل واحدة valid واتنين invalid؛ والقيمة المحددة أو عضو في set أو الـ Boolean ليهم واحدة valid وواحدة invalid.<br>ملحوظة: لازم الـ classes تتختار صح، ونختبر الـ boundaries كمان.",
       "why": "المكان <bdi dir=\"ltr\">(Book 3.2.2)</bdi>. الدرجات على أيوه، و test case لكل class، والـ valid والـ invalid، ومثال السن."
      },
      {
       "ans": "لأن في الـ black box testing الـ tester <b>مش عارف الشغل الداخلي</b> للـ software. الـ test cases هي الطريقة الوحيدة لإيجاد الـ bugs: بيحلل إزاي الـ <b>inputs</b> بتتحول لـ <b>outputs</b>.<br><b>الأسباب:</b><br>• مستحيل نختبر <b>كل الـ inputs</b>، فالقليل اللي بنختاره لازم يكون الأقرب إنه يكشف bugs.<br>• عملية الاختبار كلها معتمدة على الـ test cases، والضعيفة بتخلي الـ bugs <b>تعدي</b>، خصوصًا في الأجزاء المعقدة.<br>• الـ test cases الكويسة بتمنع <b>التكرار</b> اللي مالوش لازمة وبتوفر وقت.<br>• بتقارن النتيجة بالـ <b>specification</b>، فبتبين هل الـ software بيعمل المطلوب منه.<br><b>إزاي نخليها efficient:</b> نستخدم equivalence partitioning و boundary values و nulls و bad data، ونبدأ بـ test-to-pass وبعده test-to-fail.<br>مثال: الـ test case بتقول إن A و B لازم يطلعوا D. لو الـ application طلع C يبقى فشل في الـ test case وده bug.",
       "why": "المكان <bdi dir=\"ltr\">(Book 3.1.1)</bdi> وجزء الـ dynamic black box في <bdi dir=\"ltr\">(Book 3.2)</bdi>. الدرجات على إن الداخل مش معروف، ومستحيل نختبر كل الـ inputs، ومثال."
      },
      {
       "ans": "<b>المشكلة:</b> البنك كان عايز يكبر شغله ويحافظ على عملاءه، لكن الـ client-server software بتاعه محتاج upgrades مستمرة عشان دمج الـ transactions وتحسين الـ navigation والـ usability. وأي bugs ممكن تعمل مشاكل في الـ <b>availability والـ scalability والـ performance</b>، وده معناه <b>خسارة فلوس</b> كبيرة وضرر لـ <b>سمعة</b> البنك. فكان لازم تتحل قبل الـ production.<br><b>الحل كان extensive black box testing:</b><br>• فريق testers بمهارة عالية استلم المهمة.<br>• خبراء الـ <b>Subject Matter Experts</b> دربوهم على متطلبات الـ business بتاعة البنك.<br>• الفريق عمل <b>high level test plan</b> وصمم <b>business scenarios</b>.<br>• شغلوا الـ test cases في <b>configured environment</b> بعين الـ <b>end user</b> عشان يكشفوا الـ bugs الخطيرة.<br>• بناءً على النتايج اقترحوا <b>upgrades</b> للـ application.<br>وفي الآخر كل مشاكل البنك اتعالجت بنجاح.",
       "why": "دي الـ case study اللي قبل <bdi dir=\"ltr\">(Book 3.3)</bdi>. الدرجات على الخطر (availability و scalability و performance والخسارة)، وبعدها خطوات الـ testing بالترتيب."
      },
      {
       "ans": "<b>أيوه.</b> فريق الـ testing عالج كل مشاكل البنك بنجاح، لأن الـ test cases كانت <b>domain specific</b> ومتصممة بعين الـ <b>end user</b>.<br><b>ليه كان مناسب للبنك:</b><br>• المخاطر كانت في اللي العميل بيشوفه ويستخدمه: الـ transactions والـ navigation والـ availability والـ performance. والـ black box بيختبر الـ <b>behavior</b> ده بالظبط.<br>• الـ bugs الخطيرة اتكشفت <b>قبل الـ production</b>، اللي فيه بتبقى الأغلى.<br><b>اللي البنك استفاده:</b><br>• قياس <b>العوامل</b> اللي بتأثر على performance الـ application<br>• ثقة (<b>confidence</b>) في الـ performance قبل الـ deployment<br>• تحديد <b>performance standards</b> ومتابعة المؤشرات المهمة عشان نعرف أي تغيير في الأداء<br><b>الحدود:</b> الـ black box مش بيقدر يختبر كل input ولا يركز على الـ code الداخلي المعقد، فلو زودنا <b>white box testing</b> النتيجة هتبقى أقوى.",
       "why": "دي الـ case study اللي قبل <bdi dir=\"ltr\">(Book 3.3)</bdi>، مع عيوب الـ black box من <bdi dir=\"ltr\">(Book 3.1.1)</bdi>. الدرجات على أيوه، والسبب، والفوايد التلاتة المكتوبة في الحالة."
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
       "why": "الكتاب بيقول إن الـ glass box والـ structural والـ open box والـ clear box كلها أسماء لنفس النوع، لأن الـ tester بيشوف اللي جوه الـ code <bdi dir=\"ltr\">(Book 4 Introduction)</bdi>.",
       "ow": [
        null,
        "اختيار False غلط لأن كلمات clear وglass وopen معناها إن الـ code باين قدام الـ tester."
       ]
      },
      {
       "why": "لازم الـ tester يكون فاهم الـ coding والـ internal logic، يعني محتاج مهارة <bdi dir=\"ltr\">(Book 4.1)</bdi>.",
       "ow": [
        "اختيار True عكس كلام الكتاب، لأن اللي مش فاهم programming مش هيعرف يفرق بين الـ path الشغال واللي مش شغال.",
        null
       ]
      },
      {
       "why": "الكتاب بيقول إن الـ static white box testing طريقة cost-effective، وإن فكرة إنه غالي دي misconception <bdi dir=\"ltr\">(Book 4.1.1)</bdi>.",
       "ow": [
        null,
        "اختيار False هو نفس الفكرة الغلط اللي الكتاب رفضها، إنه بياخد وقت وغالي ومش productive."
       ]
      },
      {
       "why": "الـ formal reviews هي أول شبكة بتصطاد الـ bugs، لأن الـ meeting بيناقش الأماكن اللي متوقع فيها defects <bdi dir=\"ltr\">(Book 4.1.2)</bdi>.",
       "ow": [
        null,
        "اختيار False غلط لأن الـ review بيحصل قبل ما الـ code يشتغل، فمفيش test تاني بيسبقه للـ bugs."
       ]
      },
      {
       "why": "الكتاب قال في عنصر الـ Prepare إن المشاكل غالبًا بتتلاقى وقت التحضير مش وقت الـ review نفسه <bdi dir=\"ltr\">(Book 4.1.2)</bdi>.",
       "ow": [
        null,
        "اختيار False معناه إن الـ meeting هو اللي بيلاقي أغلب المشاكل، بس هو أساسًا بيناقش اللي كل واحد لقاه قبلها."
       ]
      },
      {
       "why": "الـ walkthrough بيتعرض على مجموعة من خمسة أو ستة، وده أكتر من الـ peer review، فالالتزام بالـ rules بيبقى أهم <bdi dir=\"ltr\">(Book 4.1.2)</bdi>.",
       "ow": [
        null,
        "اختيار False قلب المقارنة: الـ peer review هو الصغير والـ informal بين الـ programmer وكام زميل."
       ]
      },
      {
       "why": "بعد ما التصليح يتراجع، إعادة الـ inspection بتتحدد على حسب الـ bug ده critical قد إيه <bdi dir=\"ltr\">(Book 4.1.2, Inspections)</bdi>.",
       "ow": [
        null,
        "اختيار False معناه إن خطورة الـ bug مش فارقة، والكتاب خلاها هي الأساس."
       ]
      },
      {
       "why": "الـ standards قواعد لازم نلتزم بيها، أما الـ guidelines فهي توصيات بس <bdi dir=\"ltr\">(Book 4.1.3)</bdi>.",
       "ow": [
        null,
        "اختيار False ينطبق على الـ guidelines، لأنها best practices مفضلة مش إجبارية."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ case study بيوضح السبب: الـ abuse test cases بتفكر زي المهاجم، وكشفت إن الـ hacker يقدر يوصل للـ administrative accounts <bdi dir=\"ltr\">(Book 4.2, case study)</bdi>.",
       "ow": [
        "ده دوره يكتب الـ code ويعمل debug للسطور اللي اتبلغ عنها، واللي يفكر زيه مش هيشوف غلطاته.",
        null,
        "ده اللي بيقرا الـ code سطر سطر في الـ walkthrough، يعني دور في الـ review مش طريقة تفكير تكسر الـ software.",
        "ده دور في الـ inspection بيتابع الـ review وقواعده، مش وجهة نظر للـ testing."
       ]
      },
      {
       "why": "الـ system لازم يستحمل الهجوم المقصود وكمان الأعطال العادية <bdi dir=\"ltr\">(Book 4.5, answer key)</bdi>.",
       "ow": [
        "دي توصيات لكتابة الـ code، مش حاجة الـ system محتاج يستحملها.",
        "دي meetings بتراجع الـ design والـ code، مش حاجة بتحصل للـ system وهو شغال.",
        "ده code مؤقت بيحل محل الـ modules الناقصة في الـ integration testing.",
        null
       ]
      },
      {
       "why": "دول عناوين الأجزاء <bdi dir=\"ltr\">4.1.2, 4.1.3, 4.1.4</bdi> تحت الـ static white box testing <bdi dir=\"ltr\">(Book 4.1)</bdi>.",
       "ow": [
        null,
        "دول أنواع الـ code coverage التلاتة، وده dynamic white box testing <bdi dir=\"ltr\">(Book 4.2.4)</bdi>.",
        "دول الـ strategies التلاتة بتوع الـ integration testing، وده dynamic <bdi dir=\"ltr\">(Book 4.2.2)</bdi>.",
        "دول الأسباب التلاتة للالتزام بالـ standards والـ guidelines، مش مراحل testing <bdi dir=\"ltr\">(Book 4.1.3)</bdi>."
       ]
      },
      {
       "why": "الكتاب قال إن الـ walkthroughs هي الخطوة التانية في الـ formal reviews <bdi dir=\"ltr\">(Book 4.1.2)</bdi>.",
       "ow": [
        "دي الـ peer review، المراجعة الـ informal اللي اسمها buddy review.",
        "دي الـ inspection، وهي أكتر واحدة ليها structured format.",
        null,
        "آخر خطوة هي الـ inspection، بعد الـ peer reviews والـ walkthroughs."
       ]
      },
      {
       "why": "البص من الناحيتين بيطلع bugs مختلفة في الـ product <bdi dir=\"ltr\">(Book 4.1.2, Inspections)</bdi>.",
       "ow": [
        "في الـ inspection اللي بيعرض الـ code مش هو اللي كتبه أصلًا، فوجهة نظر المؤلف هي اللي بنهرب منها.",
        null,
        "دي أدوار بياخدها بعض الـ inspectors علشان الـ review يمشي بالقواعد، مش وجهات نظر لقراية الـ code.",
        "وجهة نظر الـ hacker مكانها الـ security testing والـ abuse test cases، والكتاب ماقالهاش عن الـ inspectors."
       ]
      },
      {
       "why": "الـ guidelines هي instructions بتساعد الشخص يمشي على الـ standards <bdi dir=\"ltr\">(Book 4.1.3)</bdi>.",
       "ow": [
        "دي القواعد اللي لازم نلتزم بيها، ودي اسمها standards مش guidelines.",
        "دي inputs ومعاها expected results علشان نجرب الـ software، مش نصايح لكتابة الـ code.",
        "دي الحاجات اللي الـ code review checklist بيدور عليها، زي الـ data reference errors.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الكتاب قال إن الأسماء التانية هي glass box وstructural وopen box وclear box <bdi dir=\"ltr\">(Book 4 Introduction)</bdi>.",
       "ow": [
        "ده اسم الـ static white box testing بس، مش الـ white box testing كله <bdi dir=\"ltr\">(Book 4.1.1)</bdi>.",
        "ده خليط بين الـ black box والـ white box، والـ tester بيشوف جزء بس من الـ code <bdi dir=\"ltr\">(not in the unit; general knowledge)</bdi>.",
        null,
        "ده الاسم التاني المعروف للـ black box testing، اللي مش بيبص على الـ code."
       ]
      },
      {
       "why": "خطوات الـ formal review هي peer reviews وwalkthroughs وinspections <bdi dir=\"ltr\">(Book 4.1.2)</bdi>.",
       "ow": [
        "دي خطوة تانية جنب الـ inspections، وهي الـ informal، مش الأصل بتاعها.",
        null,
        "ده dynamic، بيشغل الـ tests ويقيس أنهي code اتنفذ.",
        "ده dynamic، بيتابع الـ data وهي ماشية في الـ software الشغال."
       ]
      },
      {
       "why": "أسباب الالتزام بيها تلاتة: reliability، وreadability أو maintainability، وportability <bdi dir=\"ltr\">(Book 4.1.3)</bdi>.",
       "ow": [
        null,
        "دي قدرة الـ system على شغل أكتر، ومش من الأسباب التلاتة بتوع الكتاب.",
        "دي سهولة استخدام الـ product ومكانها الـ GUI testing، مش الـ coding standards.",
        "دي إن الـ software يشتغل مع software تاني، أما السبب اللي في الكتاب فهو portability على hardware وcompilers مختلفة."
       ]
      },
      {
       "why": "الـ data declaration errors بتحصل بسبب إن الـ variables والـ constants متعرفة غلط <bdi dir=\"ltr\">(Book 4.1.4)</bdi>.",
       "ow": [
        null,
        "ده وصف الـ data reference errors، يعني استخدام variables مش متعرفة أو مش واخدة قيمة صح.",
        "دي الـ computation errors، لما الحسابات نفسها تبقى غلط.",
        "ده تعريف الـ control flow errors."
       ]
      },
      {
       "why": "الـ data coverage بيتابع القيم اللي في الـ variables والـ arrays والـ data structures، فحجم الـ collection تبعه <bdi dir=\"ltr\">(Book 4.2.3)</bdi>.",
       "ow": [
        null,
        "ده بيشوف أنهي statements وpaths وconditions اتنفذت، مش حجم الـ data.",
        "ده بيجبر variable ياخد قيمة معينة زي zero علشان نشوف الـ software هيتصرف إزاي.",
        "دي مراجعة static للـ code، ومفيش حاجة بتتشغل أو تتقاس فيها."
       ]
      },
      {
       "why": "الـ strategies التلاتة هي bottom up وtop down والـ umbrella approach <bdi dir=\"ltr\">(Book 4.2.2, Figure 4.2)</bdi>.",
       "ow": [
        null,
        "الكتاب ماذكرهوش ضمن الـ strategies التلاتة، فمش هو الإجابة المطلوبة هنا.",
        "ده بيفحص الـ code من غير ما يشغله، أما الـ integration testing فبيشغل الـ modules مع بعض.",
        "دي طريقة عامة مش بتبص على الـ code، مش طريقة لتجميع الـ modules."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "<b>لأ.</b> الاتنين شكلهم قريب من بعض، بس الهدف مختلف.<br><b>أوجه الشبه</b><br>• الاتنين بيتعاملوا مع الـ <b>code</b> والـ <b>bugs</b>، وبيحصل بينهم <b>overlap</b> لما نلاقي bug.<br>• الـ tester في الـ low-level testing غالبًا بيستخدم <b>نفس الـ tools</b> بتاعة الـ programmer، زي الـ debugger علشان يتابع الـ variables ويحط break conditions.<br><b>الاختلافات</b><br>• <b>الهدف:</b> الـ dynamic white box testing <b>بيلاقي</b> الـ bugs، والـ debugging <b>بيصلّح</b> اللي اتلاقى.<br>• <b>مين:</b> الـ <b>tester</b> بيعمل الـ testing، والـ <b>programmer</b> بيعمل الـ debugging.<br>• <b>الشغل:</b> الـ tester بيكتب test cases تثبت الـ bug ويحدد السطور المشكوك فيها، والـ programmer بيعرف السبب ويصلحه.<br>• <b>الترتيب:</b> الـ testing الأول وبيبلغ عن الـ bug، وبعده الـ debugging.<br><b>مثال:</b> الـ tester يثبت إن حساب المتوسط بيقع لو مفيش عناصر ويشاور على سطر القسمة، والـ programmer يكتشف إن الـ count ممكن يبقى zero ويضيف check.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.2.1)</bdi>. الدرجات على “بيلاقي” قصاد “بيصلّح”، وعلى الـ tester قصاد الـ programmer."
      },
      {
       "ans": "<b>الـ static white box testing</b> بيفحص الـ design والـ code <b>من غير ما يشغلهم</b>، وهو cost-effective لأنه بيمسك الـ bugs وهي لسه رخيصة في التصليح.<br>• <b>الـ bugs بتتلاقى بدري</b> قبل تشغيل البرنامج، فالشغل اللي هيتعاد بعدين أقل.<br>• بيلاقي bugs <b>الـ dynamic white box testing مش بيكشفها</b>، زي code شغال بس مخالف للـ standards.<br>• بيدي الـ testers <b>أفكار أحسن للـ test cases</b>، فالـ testing بعد كده بيبقى مركز.<br>• محتاج ناس وmeetings متخططة زي <b>reviews وwalkthroughs وinspections</b>، مش برنامج خلصان.<br>• الـ code اللي ماشي على الـ standards بيبقى <b>reliable وreadable وportable</b>، فتكلفة الـ maintenance بتقل.<br>فيه teams كتير بتسيبه بسبب <b>misconception</b> إنه بياخد وقت وغالي ومش productive.<br><b>مثال:</b> الـ reviewer لاحظ loop بتلف مرة زيادة. تصليحها دلوقتي سطر واحد، إنما بعد الـ release هتبقى bug report وdebugging وretesting ونسخة جديدة.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.1, 4.1.1)</bdi>. الدرجات على إن الـ bugs بتتلاقى بدري، وعلى اللي الـ dynamic مش بيكشفه."
      },
      {
       "ans": "<b>الجملة صح.</b> الـ inspections هي <b>أكتر نوع formal</b> وماشية على <b>structured format</b>، أما الـ peer reviews والـ walkthroughs فأخف.<br>• <b>الـ peer review أو buddy review:</b> مراجعة informal بين الـ programmer وكام زميل.<br>• <b>الـ walkthrough:</b> الـ programmer اللي <b>كتب</b> الـ code بيعرضه سطر سطر أو function function على خمسة أو ستة، منهم senior programmer.<br><b>إيه المختلف في الـ inspection</b><br>• اللي بيعرض <b>مش هو اللي كتب الـ code</b>.<br>• المشاركين اسمهم <b>inspectors</b> وبيراجعوا من وجهة نظر <b>الـ user والـ tester</b>.<br>• مراجعة الـ code بتبقى <b>بالعكس</b> من الآخر للأول، علشان كله ياخد نفس الاهتمام.<br>• فيه inspectors بيشتغلوا <b>moderators وrecorders</b> علشان الالتزام بالقواعد.<br>• الـ inspectors بيعملوا <b>meeting تاني</b> لوحدهم يناقشوا الـ defects والـ rework، والـ programmer يصلح والـ moderator <b>يتأكد</b>.<br>• إعادة الـ inspection أو <b>re-inspection</b> بتتحدد على حسب خطورة الـ bug.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.1.2)</bdi>. اذكر النوعين التانيين الأول، وبعدين اللي موجود في الـ inspections بس."
      },
      {
       "ans": "<b>أيوه.</b> الـ formal reviews هي <b>أول شبكة بتصطاد الـ bugs</b>، لأن الأماكن المتوقع فيها defects في الـ design والـ code بتتناقش قبل أي تشغيل. أغلب المشاكل بتتلاقى وقت <b>التحضير</b>.<br>نجاح الـ review محتاج أربع عناصر: <b>تحديد المشاكل، والالتزام بالقواعد، والتحضير، وكتابة report</b>.<br><b>إزاي كل طريقة بتحسن الـ code</b><br>• <b>الـ peer review:</b> الزمايل بيمسكوا الغلطات البسيطة بسرعة ويقترحوا code أبسط أو module موجود نستخدمه تاني.<br>• <b>الـ walkthrough:</b> الـ programmer بيشرح كل سطر للمجموعة، فالسطور المكررة أو اللي مالهاش لازمة بتظهر وتتشال.<br>• <b>الـ inspection:</b> الـ inspectors بيقروا الـ code بالعكس من وجهة نظر الـ user والـ tester، والـ programmer يصلح والـ moderators يتأكدوا.<br>مقارنة الـ code بالـ <b>standards والـ guidelines</b> في الـ reviews بتخليه كمان reliable وreadable وportable.<br><b>مثال:</b> في walkthrough الـ team لاحظ إن نفس الـ validation مكتوب في تلات functions، فبقى function واحدة مشتركة.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.1.2, 4.1.3)</bdi>. قول إنها أول شبكة، وبعدين فايدة لكل طريقة من التلاتة."
      },
      {
       "ans": "<b>أيوه مفيدة</b>، وخصوصًا للـ <b>GUI based applications</b> اللي محتاجة early release.<br><b>هي إيه:</b> طريقة بتركز على الـ modules اللي فيها <b>تعامل كتير مع الـ user</b>.<br>• الـ <b>input modules</b> بتتجمع <b>bottom up</b>.<br>• الـ <b>output modules</b> بتتجمع <b>top down</b>.<br><b>المميزات</b><br>• إصدار بدري بـ <b>functionality محدودة</b>، فالـ users يشوفوا حاجة شغالة بسرعة.<br>• تقليل الحاجة للـ <b>stubs والـ drivers</b>، يعني code مؤقت أقل.<br><b>العيب</b><br>• بتحتاج <b>regression testing أكتر</b>.<br><b>مثال:</b> في application حجز تذاكر، الـ modules اللي بتاخد بيانات العميل تتجمع bottom up، والشاشات اللي بتعرض التذكرة تتجمع top down. كده ننزل الحجز البسيط الأول، وبعدين نزود الباقي ونعيد الـ tests القديمة كل مرة.<br>يبقى تستاهل لما تكون النسخة البدري أهم من تكلفة الـ regression tests الزيادة.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.2.2)</bdi>، الـ strategy التالتة. الـ input هو bottom up والـ output هو top down، ومعاهم ميزتين وعيب."
      },
      {
       "ans": "<b>الـ data coverage</b> معناه نتابع الـ data <b>من أول الـ software لآخره</b>. الـ code بيتبص عليه كجزئين زي الـ black box testing، فسهل نربط الـ white box test cases بالـ black box.<br>• <b>الـ data:</b> القيم في الـ variables والـ constants والـ arrays والـ data structures، والـ input من الـ keyboard والـ mouse، والـ files، واللي بيظهر على الشاشة، واللي بيتبعت للـ modems والـ networks.<br>• <b>الـ states:</b> الحالات اللي البرنامج بيتنقل بينها، يعني الـ program flow.<br><b>أنواع الـ data coverage</b><br>• <b>الـ data flow:</b> نتابع variable جوه module صغير بالـ debugger والـ watch variables.<br>• <b>الـ sub-boundaries:</b> حدود داخلية الـ bugs بتكتر عندها، زي إن الـ RAM القليلة تخلي الـ system ينقل data على الـ disk.<br>• <b>الـ formulas and equations:</b> حسابات مستخبية جوه الـ code.<br>• <b>الـ error forcing:</b> نجبر variable ياخد قيمة زي zero ونشوف الـ software هيعمل إيه.<br><b>مثال:</b> في الـ ATM، الرصيد والمبلغ هما الـ data، و“مستني الـ PIN” و“الـ PIN اتقبل” و“بيطلع الفلوس” هما الـ states.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.2.3)</bdi>. عرّف الـ data والـ states، وبعدين اذكر الأنواع الأربعة."
      },
      {
       "ans": "<b>الـ stubs والـ drivers</b> حتت <b>code صغيرة مؤقتة</b> بتحل محل modules لسه ماتعملتش، علشان الـ integration testing مايستناش.<br>• <b>الـ driver مع الـ bottom up:</b> بيحل محل الـ <b>main module</b> الناقص. هو اللي <b>بينادي</b> الـ module اللي بنختبره ويبعتله test data ويقرا النتيجة ويتأكد منها.<br>• <b>الـ stub مع الـ top down:</b> بيحل محل الـ <b>sub module</b> الناقص. الـ module اللي بنختبره <b>بيناديه</b>، وهو بيرجعله fake data.<br><b>ليه بنستخدمهم</b><br>• نبدأ الـ testing <b>بدري</b> قبل ما كل الـ modules تخلص.<br>• نختبر الـ module <b>لوحده</b>، فمكان الـ bug بيبان بسهولة.<br>• سهل نعمل test conditions ونشوف النتيجة، ونجرب قيم كتير بسرعة.<br><b>مثال:</b> لو <bdi dir=\"ltr\">calcTax()</bdi> جاهزة والـ payroll main لسه، يبقى driver ينادي <bdi dir=\"ltr\">calcTax(1000)</bdi> ويراجع النتيجة. ولو العكس، يبقى stub يرجع 100 ثابتة.<br>العيب إنهم code زيادة بيتكتب، والـ umbrella approach بيقلل ده.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.2.2, 4.4)</bdi>. الـ driver مكان الـ main module في الـ bottom up، والـ stub مكان الـ sub module في الـ top down."
      },
      {
       "ans": "<b>الـ code coverage</b> يعتبر <b>dynamic</b> لأن الـ tests <b>بتتشغل</b>، ويعتبر <b>white box</b> لأن الـ tester معاه <b>access كامل على الـ code</b> وبيصمم الـ tests منه.<br>• الـ tester بيتأكد إن الـ tests عدت على <b>entry وexit كل module</b>، و<b>كل سطر</b>، و<b>الـ logical والـ decision paths</b>.<br>• وقت التشغيل بيشوف أنهي أجزاء <b>نجحت أو فشلت أو ماوصلنالهاش خالص</b>. الـ static مش هيبين ده لأن مفيش تشغيل، والـ black box مش هيبينه لأن الـ code مستخبي.<br><b>الأنواع</b><br>• <b>الـ statement coverage:</b> كل statement يتنفذ مرة على الأقل.<br>• <b>الـ path coverage:</b> كل الـ paths تتغطى، وأبسط شكل ليه هو الـ branch coverage.<br>• <b>الـ condition coverage:</b> كل condition ياخد True وFalse.<br><b>مثال:</b> في الشرط <bdi dir=\"ltr\">IF mark &gt;= 60 THEN PRINT “Pass”</bdi> لو شغلنا <bdi dir=\"ltr\">mark = 70</bdi> كل الـ statements هتتنفذ، بس محتاجين كمان <bdi dir=\"ltr\">mark = 40</bdi> علشان الـ false branch. الـ tester عرف ده لأنه شايف الـ code وشغله.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.2.4)</bdi>. السؤال نصين: dynamic يعني بيتشغل، وwhite box يعني شايف الـ code."
      },
      {
       "ans": "<b>أيوه موافق</b>، مع إن مميزاته أكتر.<br><b>العيوب</b><br>• محتاج <b>testers شاطرين وفاهمين programming</b>، ودول أصعب تلاقيهم ومحتاجين تدريب.<br>• شغله <b>تقيل</b>: تغطية كل path وcondition في برنامج كبير محتاجة test cases كتير، وفيه teams شايفاه بطيء وغالي.<br>• <b>الـ coverage ممكن يخدعك.</b> ممكن الـ statement coverage يبقى كامل وفيه branches ماتجربتش.<br>• بيختبر اللي <b>اتكتب</b>، فالـ <b>requirement الناقص</b> سهل يفوته (معلومة عامة).<br>• الـ test cases مربوطة بالـ code، فلازم <b>تتعدل كل ما الـ code يتغير</b> (معلومة عامة).<br><b>المميزات اللي بتعادل ده</b><br>• بيلاقي <b>hidden defects</b> بدري وبيساعد في تحسين الـ code.<br>• بيختبر الـ logic والـ loops والـ boundaries والـ data structures اللي الـ black box مش شايفها.<br><b>الخلاصة:</b> الـ white box testing جزء من الشغل بس، فاستخدمه <b>مع الـ black box testing</b>.",
       "why": "الإجابة متجمعة من <bdi dir=\"ltr\">(Book 4 Introduction, 4.1.1, 4.2.4)</bdi>، لأن الكتاب مافيهوش قايمة عيوب، وفيه نقطتين معلومات عامة."
      },
      {
       "ans": "<b>الـ condition coverage</b> نوع معقد من الـ <b>path testing</b>، لأنه بيجمع الـ <b>branch coverage</b> مع تفاصيل الـ conditions جوه كل IF. لازم كل branch يتنفذ مرة على الأقل، وكل condition بسيط ياخد <b>True وFalse</b>. كل condition زيادة بيزود combinations، فعدد الـ test cases بيكبر.<br><b>مثال</b><br><bdi dir=\"ltr\">1: PRINT “Good Morning”</bdi><br><bdi dir=\"ltr\">2: IF Date$ = “25-12-2008” AND Time$ = “00:00:00” THEN</bdi><br><bdi dir=\"ltr\">3: PRINT “MERRY CHRISTMAS”</bdi><br><bdi dir=\"ltr\">4: END IF</bdi><br><bdi dir=\"ltr\">5: PRINT “The date is:”; Date$</bdi><br><bdi dir=\"ltr\">6: PRINT “The time is:”; Time$</bdi><br><bdi dir=\"ltr\">7: END</bdi><br><b>الـ test cases للـ full condition coverage</b>، ومع كل واحدة السطور اللي اتنفذت<br>• الحالة الأولى <bdi dir=\"ltr\">25-12-2007, 11:11:11 (False, False): 1, 2, 5, 6, 7</bdi><br>• الحالة التانية <bdi dir=\"ltr\">25-12-2007, 00:00:00 (False, True): 1, 2, 5, 6, 7</bdi><br>• الحالة التالتة <bdi dir=\"ltr\">25-12-2008, 11:11:11 (True, False): 1, 2, 5, 6, 7</bdi><br>• الحالة الرابعة <bdi dir=\"ltr\">25-12-2008, 00:00:00 (True, True): 1, 2, 3, 4, 5, 6, 7</bdi><br><b>هنا الـ statement coverage محتاج test case واحدة، والـ branch coverage محتاج 2، والـ full condition coverage محتاج 4.</b><br>قانون الـ basic condition coverage هو <bdi dir=\"ltr\">number of executed conditions / total number of conditions</bdi>.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.2.4)</bdi>، النوع التالت. الدرجات على البرنامج والأربع حالات والـ True/False بتاعتهم."
      },
      {
       "ans": "الـ errors بتيجي من غلط في تعريف الـ data أو استخدامها أو حسابها أو مقارنتها أو تمريرها. والـ <b>code review checklist</b> بيضمن إن مفيش نوع منهم يتنسي.<br><b>الـ errors اللي بتظهر</b><br>• <b>الـ data reference:</b> استخدام variables أو arrays مش متعرفة أو مش واخدة قيمة، وده أهم سبب للـ <b>buffer overruns</b>.<br>• <b>الـ data declaration:</b> غلط في الـ type أو الـ length أو الـ storage class.<br>• <b>الـ computation:</b> نتيجة حساب غلط، زي overflow أو قسمة على zero.<br>• <b>الـ comparison:</b> استخدام <bdi dir=\"ltr\">&lt;</bdi> بدل <bdi dir=\"ltr\">&lt;=</bdi>.<br>• <b>الـ control flow:</b> الـ loops ماشية غلط، زي خروج بدري.<br>• <b>الـ subroutine parameter:</b> تمرير data غلط من الـ subroutine أو ليها.<br>• <b>الـ input/output:</b> مشاكل file أو keyboard أو screen مش متعالجة.<br>• <b>الـ other checks:</b> زي portability وUnicode وdeprecated APIs.<br><b>ليه محتاجين الـ checklist</b><br>• يتأكد إن الـ code محقق الـ <b>design requirements</b> بجانب الـ standards.<br>• يخلي كل review <b>كامل وبنفس الطريقة</b>.<br><b>أسئلة منه:</b> هل الـ code بيعمل اللي في الـ design؟ هل فيه module شبهه نستخدمه تاني؟ هل الـ module ليه single entry وsingle exit؟",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.1.4)</bdi>. اكتب أنواع الـ errors ومثال صغير لكل نوع، وبعدين سبب الـ checklist."
      },
      {
       "ans": "<b>أيوه لازم يبقوا مع بعض</b>، لأن كل واحد فيهم بيعمل حاجة التاني مايعملهاش.<br>• <b>الـ standards</b> هي <b>قواعد لازم نلتزم بيها</b>، يعني الـ do's والـ don'ts.<br>• <b>الـ guidelines</b> هي <b>best practices وتوصيات</b> مفضلة مش إجبارية، وبتساعد الناس <b>تمشي على الـ standards</b>.<br><b>ليه الاتنين</b><br>• الـ standards لوحدها بتقول المطلوب من غير أحسن طريقة ليه، والـ guidelines لوحدها ممكن تتساب، فكل programmer يكتب بطريقته.<br>• ممكن الـ code <b>يشتغل صح ومع ذلك مش محقق الـ specification standards</b>، زي جملة إنجليزي الـ grammar بتاعها سليم ومعناها مش واصل.<br><b>الفوايد</b><br>• <b>الـ reliability:</b> الـ code موثوق وsecure أكتر.<br>• <b>الـ readability أو maintainability:</b> أسهل في الفهم والتعديل.<br>• <b>الـ portability:</b> بيشتغل على hardware وcompilers مختلفة.<br><b>مثال:</b> الـ standard يقول “كل variable ياخد قيمة وقت تعريفه”، والـ guideline تقول “يفضل الـ functions تبقى صغيرة وبتعمل حاجة واحدة”. المخالف للأول بيترفض، والتاني بيتنصح بيه.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.1.3)</bdi>. عرّف الاتنين وبعدين الأسباب التلاتة: reliability، وreadability أو maintainability، وportability."
      },
      {
       "ans": "<b>أيوه.</b> معنى “testing the pieces” إننا نختبر الـ units الصغيرة الأول ونجمعهم خطوة خطوة، بدل ما نختبر المنتج بعد ما يخلص بس.<br><b>المشكلة اللي بيحلها:</b> لو اختبرنا الـ software كله في الآخر، صعب أو مستحيل نعرف <b>أنهي جزء</b> السبب، وممكن bug <b>يخبي</b> غيره، فالـ bugs بتتراكم.<br><b>المستويات</b><br>• <b>الـ unit أو module testing:</b> أقل مستوى، بنختبر الـ units الصغيرة ونسجل الـ bugs ونصلحها.<br>• <b>الـ integration testing:</b> مجموعات modules مع بعض، سواء bottom up أو top down أو umbrella.<br>• <b>الـ system testing:</b> بنختبر الـ system الكامل.<br><b>المميزات</b><br>• مكان الـ bug بيبان <b>في مستوى أقل</b>، وده <b>بيقلل التكلفة</b>.<br>• أي bug يظهر وقت تجميع units متجربة بيبقى في <b>تعامل الـ modules مع بعض</b>.<br>• نقدر نبدأ قبل ما المنتج يخلص باستخدام <b>stubs وdrivers</b>.<br><b>مثال:</b> في موقع بيع، لو الـ cart والـ payment كل واحد ناجح لوحده وبيفشلوا مع بعض، يبقى الغلط في الـ data اللي بينهم.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.2.2)</bdi>. اذكر مشكلة التراكم، وترتيب unit ثم integration ثم system، وإن التكلفة بتقل."
      },
      {
       "ans": "<b>الـ dynamic white box testing</b> بيشغل الـ software وإحنا عارفين الـ code بتاعه. المناطق الأربعة هي:<br>• <b>أولًا، اختبار الأجزاء الـ low-level مباشرة:</b> زي functions وprocedures وsubroutines وlibraries، واسمها <b>APIs</b> في Microsoft. <b>الأهمية:</b> الـ bug بيتلاقى جوه الـ unit الصغيرة، فمكانه سهل.<br>• <b>ثانيًا، اختبار الـ software على الـ top level كبرنامج كامل:</b> بنعدل الـ test cases على حسب اللي نعرفه عن الـ code. <b>الأهمية:</b> البرنامج كله يتجرب بـ tests مختارة أحسن.<br>• <b>ثالثًا، الوصول للـ variables والـ state information:</b> <b>الأهمية:</b> نتأكد إن الـ tests بتعمل المطلوب منها، ونقدر <b>نجبر</b> الـ software يدخل في مواقف صعبة نوصلها عادي.<br>• <b>رابعًا، قياس قد إيه من الـ code وأنهي جزء الـ tests وصلتله:</b> <b>الأهمية:</b> نشيل الـ test cases <b>المكررة</b> ونزود <b>الناقصة</b>.<br><b>مثال:</b> بالـ debugger الـ tester يخلي المساحة الفاضية zero (المنطقة التالتة) بدل ما يملا الـ disk فعلًا، وبعدين يشوف سطور الـ error handling اتنفذت ولا لأ (المنطقة الرابعة).",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.2)</bdi>، النقط من a لـ d. لكل منطقة درجة ولأهميتها درجة."
      },
      {
       "ans": "<b>الغلطات في الـ incorrect code أربعة</b><br>• <b>أولًا:</b> السطر <bdi dir=\"ltr\">grade = 'A'</bdi> <b>ناقصه semicolon</b>. الصح <bdi dir=\"ltr\">grade = 'A';</bdi><br>• <b>ثانيًا:</b> السطر <bdi dir=\"ltr\">grade = 'C'</bdi> <b>ناقصه semicolon</b>. الصح <bdi dir=\"ltr\">grade = 'C';</bdi><br>• <b>ثالثًا:</b> السطر <bdi dir=\"ltr\">else if (mark &gt;= 60)</bdi> <b>ناقصه القوس <bdi dir=\"ltr\">{</bdi></b>، فالقوس <bdi dir=\"ltr\">}</bdi> اللي بعد <bdi dir=\"ltr\">grade = 'D';</bdi> قفل الـ main بدري والـ else الأخيرة بقت من غير if. الصح <bdi dir=\"ltr\">else if (mark &gt;= 60) {</bdi><br>• <b>رابعًا:</b> مفيش حاجة اسمها <b><bdi dir=\"ltr\">System.println</bdi></b>. الصح <bdi dir=\"ltr\">System.out.println(...)</bdi><br>الأربعة كلهم <b>compile-time errors</b>، يعني الـ code الغلط مش هيشتغل أصلًا، وكل test case تحت هتفشل معاه. أول حاجة بتكشفهم هي الـ code review أو الـ compiler.<br><b>الـ test cases</b> واحدة لكل branch ومعاهم الـ boundaries، وبنغير الـ mark كل مرة<br>• لو <bdi dir=\"ltr\">mark = 95</bdi> يطبع <bdi dir=\"ltr\">Your Grade is:A</bdi>، وده سطر الـ A والغلطة الأولى<br>• لو <bdi dir=\"ltr\">mark = 90</bdi> يطلع <bdi dir=\"ltr\">A</bdi>، وده boundary<br>• لو <bdi dir=\"ltr\">mark = 89</bdi> يطلع <bdi dir=\"ltr\">B</bdi>، ولو <bdi dir=\"ltr\">mark = 80</bdi> يطلع <bdi dir=\"ltr\">B</bdi><br>• لو <bdi dir=\"ltr\">mark = 79</bdi> أو <bdi dir=\"ltr\">76</bdi> أو <bdi dir=\"ltr\">70</bdi> يطلع <bdi dir=\"ltr\">C</bdi>، وده سطر الـ C والغلطة التانية<br>• لو <bdi dir=\"ltr\">mark = 69</bdi> أو <bdi dir=\"ltr\">60</bdi> يطلع <bdi dir=\"ltr\">D</bdi>، وده مكان القوس الناقص والغلطة التالتة<br>• لو <bdi dir=\"ltr\">mark = 59</bdi> أو <bdi dir=\"ltr\">0</bdi> يطلع <bdi dir=\"ltr\">F</bdi>، وده الـ else branch والغلطة التالتة<br>• مع <b>أي mark</b> زي 76 لازم السطر <bdi dir=\"ltr\">Your Grade is:C</bdi> يتطبع، ودي الغلطة الرابعة<br><b>النتيجة:</b> الـ correct code بينجح فيهم كلهم. الـ incorrect code بيطلع compile errors لحد ما الأربع غلطات يتصلحوا، وساعتها <bdi dir=\"ltr\">mark = 76</bdi> بتطبع <b><bdi dir=\"ltr\">Your Grade is:C</bdi></b>.<br>خمس قيم زي <bdi dir=\"ltr\">95, 85, 76, 65, 50</bdi> كفاية يغطوا كل statement وكل branch.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.1.4, 4.2.4)</bdi>، ومتجربة بالـ compiler على النسختين. اكتب الأربع غلطات، وبعدين test لكل branch ومعاه الـ expected output."
      },
      {
       "ans": "الـ testing هنا كان <b>risk based</b>: الأول عملوا <b>security risk analysis</b>، وده شاور على الـ transactions اللي بين الـ payment interfaces والـ application. وبعدين عملوا white box testing على كل الـ modules اللي بتستخدم الـ interfaces دي:<br>• <b>أولًا:</b> حددوا الـ <b>component interfaces</b>.<br>• <b>ثانيًا:</b> حددوا الـ <b>trust relationship boundaries</b> وتعامل الـ components مع بعض.<br>• <b>ثالثًا:</b> تابعوا الـ <b>data flows</b> بين الـ components، فظهر path فيه inputs من الـ users <b>من غير validation أو authentication</b>.<br>• <b>رابعًا:</b> كتبوا وشغلوا <b>abuse test cases</b>، زي إن anonymous user يعمل عملية دفع.<br>• <b>خامسًا:</b> جربوا تحويل فلوس من حساب خارجي لحساب الشركة <b>anonymously</b> ونجح، وده <b>critical software failure</b>.<br>• <b>سادسًا:</b> حللوا النتيجة: الـ payment component فيه <b>weak authentication</b>، فالـ hacker يقدر يوصل للـ administrative accounts ويحول الـ transactions.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.2, case study)</bdi>. الخطوات المطلوبة بالترتيب: interfaces وtrust boundaries وdata flow وabuse cases."
      },
      {
       "ans": "<b>أهمية الـ white box testing</b><br>• بيبص <b>جوه</b> الـ modules، فبيكشف <b>design assumptions وimplementation errors</b> مش هتبان من الاستخدام العادي.<br>• بيتابع الـ <b>data flow والـ trust boundaries</b>، وكده اتلاقى الـ path اللي مافيهوش validation.<br>• بيحمي <b>فلوس العملاء</b> و<b>سمعة الشركة</b>، لأنه بيلاقي المشكلة قبل الـ hacker.<br>• مع <b>risk-based approach</b> المجهود بيروح للـ modules الخطيرة الأول، ومع الـ <b>black box testing</b> النتيجة بتبقى أحسن.<br><b>الـ abuse test cases</b><br>• دي cases بتوصف إزاي الـ application ممكن <b>يتستخدم غلط</b>. الـ test case العادية بتسأل “شغال مع user سليم؟”، والـ abuse case بتسأل “هل حد يقدر يعمل حاجة ممنوعة؟”<br>• الـ tester بيفكر زي <b>الـ hacker</b>، والـ expected result إن الـ system <b>يرفض</b>.<br>• <b>في Myway:</b> جربوا دفع كـ <b>anonymous user</b>. المفروض يترفض بس نجح، وده كشف الـ <b>weak authentication</b>.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 4.2, case study)</bdi> والـ Conclusion بتاعه. عرّف الـ abuse cases واذكر مثال الدفع الـ anonymous."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "<b>الـ input</b><br>• هل الـ e-mail والـ password بيتفحصوا من ناحية الطول والحروف الممنوعة قبل الاستخدام؟<br>• هل الـ input مبيدخلش جوه commands أو queries (مفيش injection)؟ وهل input طويل جدًا ممكن يعمل buffer overrun؟<br><b>الـ password</b><br>• هل بيبقى مخفي على الشاشة، وبيتبعت على اتصال encrypted بس، ومتخزن hashed ومش plain text ولا في log؟<br><b>المحاولات</b><br>• هل عدد المحاولات الغلط محدود وبعده تأخير أو قفل؟<br>• هل رسالة الـ error مش بتقول الغلط في الـ e-mail ولا في الـ password؟<br><b>الـ session</b><br>• هل بتتعمل session جديدة بعد الـ login، وبتنتهي بعد مدة، والـ Sign out بيقفلها فعلًا؟<br>• هل فيه خطوة تانية لو الجهاز جديد؟<br><b>الكود</b><br>• هل كل الـ variables معمولها initialize وكل حدود الـ arrays والـ strings متفحوصة (data reference errors)؟<br>• هل كل path، حتى بتاع الـ errors، بينتهي بـ access denied إلا لو الفحص نجح؟",
       "why": "الكتاب كاتب الـ task من غير إجابة (في <bdi dir=\"ltr\">Unit 4, 4.1.4</bdi>). آخر مجموعة من الـ data reference checklist، والباقي معلومات security عامة."
      },
      {
       "ans": "<b>يكفي test case واحد: <bdi dir=\"ltr\">X = 2, Y = 0, A = 3</bdi></b><br>• الـ if الأولى: الشرطين <bdi dir=\"ltr\">X &gt; 1</bdi> و <bdi dir=\"ltr\">Y = 0</bdi> صح، فـ <b><bdi dir=\"ltr\">A = A / X</bdi></b> بتتنفذ وتبقى <bdi dir=\"ltr\">3 / 2 = 1</bdi> (قسمة integer).<br>• الـ if التانية: <bdi dir=\"ltr\">X = 2</bdi> صح، فـ <b><bdi dir=\"ltr\">A = A + 1</bdi></b> بتتنفذ وتبقى <bdi dir=\"ltr\">A = 2</bdi>.<br>• كل statement اتنفذت مرة، يبقى الـ statement coverage <b>100%</b> والـ expected output هو <b><bdi dir=\"ltr\">A = 2</bdi></b>.<br>الـ A ممكن تبقى أي قيمة، لأن <bdi dir=\"ltr\">X = 2</bdi> لوحدها بتخلي الشرط التاني صح.<br><b>اللي مش بيتغطى</b>: مفيش test بيخلي if تطلع false. للـ branch coverage زوّد test زي <bdi dir=\"ltr\">X = 1, Y = 0, A = 1</bdi>: الاتنين false والـ A تفضل 1.",
       "why": "موجودة في <bdi dir=\"ltr\">Unit 4, 4.2.4</bdi>. القيم من ملحوظة الكتاب نفسه، والنتيجة متجربة بتشغيل الكود. ونفس التمرين في المحاضرة 3."
      },
      {
       "ans": "<b>البرنامج</b> زي الإنجليزي فوق: بياخد الوقت الحالي ويطبعه بـ <bdi dir=\"ltr\">strftime</bdi>.<br><b>الـ statement coverage</b>: البرنامج مفيهوش if ولا loop، يعني فيه path واحد، و<b>تشغيلة واحدة</b> بتنفذ كل الـ statements، يبقى 100%.<br>الـ expected output هو تاريخ ووقت اللحظة دي، مثلًا:<br><span class=\"ltr\">Saturday, 19 December 2026, 18:37:37</span>",
       "why": "الكتاب كاتب الـ task من غير إجابة (في <bdi dir=\"ltr\">Unit 4, 4.2.4</bdi>). البرنامج من عندنا بلغة C ومتجرب، وأي لغة تنفع."
      },
      {
       "ans": "<b>البرنامج</b> زي الإنجليزي فوق: بيقرا درجة كل مادة ويطبع الـ class بتاعها.<br><b>الـ condition coverage</b>: كل condition لازم تبقى true مرة و false مرة على الأقل. أربع درجات تكفي:<br>• الدرجة 75: تبقى class 1<br>• الدرجة 55: تبقى class 2<br>• الدرجة 40: تبقى class 3<br>• الدرجة 20: تبقى fail<br><b>الحدود</b>: السؤال مقالش 60 و50 و35 بالظبط يبقوا إيه. البرنامج ده حاطط 60 في class 2 و50 في class 3 و35 في fail. والـ tester المفروض يسأل عن النقطة دي.",
       "why": "الكتاب كاتب الـ task من غير إجابة (في <bdi dir=\"ltr\">Unit 4, 4.2.4</bdi>). البرنامج من عندنا بلغة C ومتجرب بالدرجات دي، وبيقرا 3 مواد كل مرة."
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
       "why": "في الـ system testing الـ system بيتظبط في controlled environment وبنعمل فيها simulation لمواقف حقيقية <bdi dir=\"ltr\">(Book 5 Introduction)</bdi>.",
       "ow": [
        null,
        "اختيار False معناه إن الـ testing مش مهتم بالاستخدام الحقيقي، والمقدمة قالت العكس."
       ]
      },
      {
       "why": "الـ configuration testing بيراجع الـ configurations بتاعة الـ software والـ hardware اللي الـ system شغال عليهم <bdi dir=\"ltr\">(Book 5.1.3)</bdi>.",
       "ow": [
        null,
        "اختيار False بيخليه على ناحية واحدة بس، مع إن الكتاب شرح الـ software في <bdi dir=\"ltr\">5.1.2</bdi> والـ hardware في <bdi dir=\"ltr\">5.1.3</bdi>."
       ]
      },
      {
       "why": "الكتاب قال إن اسمه كمان portable testing أو hardware compatibility testing <bdi dir=\"ltr\">(Book 5.1.1)</bdi>.",
       "ow": [
        null,
        "اختيار False غلط لأن الاسم مكتوب صراحة. الأسماء اللي مش بتاعته هي usability testing وuser interface testing، ودول للـ GUI testing."
       ]
      },
      {
       "why": "ده تعريف الكتاب: الـ front-end اللي بيبقى interface لمستخدمين الكمبيوتر أو أي جهاز إلكتروني <bdi dir=\"ltr\">(Book 5.2)</bdi>.",
       "ow": [
        null,
        "اختيار False ينطبق على الـ back-end، اللي الـ user مش بيتعامل معاه مباشرة."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الكتاب قال إن الـ defects بتبقى كمان بين الروابط اللي في الـ code واسمها assemblages <bdi dir=\"ltr\">(Book 5 Introduction)</bdi>.",
       "ow": [
        "دول بيدونا رأيهم علشان نقبل الفروق في النتائج، والـ defects مش بتبقى بينهم.",
        "دي اللي بنلاقي بيها الـ defects، مش المكان اللي الـ defects فيه.",
        null,
        "دول بيصنعوا الـ hardware وعنصر من عناصر الـ configuration testing، مش جزء من الـ code."
       ]
      },
      {
       "why": "الشركة اللي بتصنع الجهاز هي اللي بتوفر الـ driver بتاعه <bdi dir=\"ltr\">(Book 5.1.1, Device Drivers)</bdi>.",
       "ow": [
        null,
        "ده بيجرب الـ software مع الـ drivers، مش هو اللي بيوفرها.",
        "ده الناس اللي شغالة معاه بتدينا معلومات للـ equivalence partitions، مش الـ drivers.",
        "ده بيستخدم الكمبيوتر بس، والـ driver بييجي مع الـ hardware من اللي صنعه."
       ]
      },
      {
       "why": "وبعدها الـ test cases بتتعمل من المعلومات دي وتتشغل على الـ hardware المناسب <bdi dir=\"ltr\">(Book 5.1.3)</bdi>.",
       "ow": [
        "دي الجهة اللي بتوفر الـ device drivers، والكتاب ماقالش إن الـ partitions بتيجي من ناسها.",
        "دول بيقيّموا النسخة الـ beta بعد الـ testing، يعني بعد وقت تخطيط الـ partitions.",
        "دول بيعملوا usability standard لو المنتج مالوش واحد، وده في الـ GUI testing.",
        null
       ]
      },
      {
       "why": "الـ ergonomics هو علم تصميم الحاجات بحيث استخدامها يبقى سهل <bdi dir=\"ltr\">(Book 5.2)</bdi>.",
       "ow": [
        "دي إن أصحاب الإعاقات يقدروا يستخدموا المنتج، وليها testing لوحدها <bdi dir=\"ltr\">(Book 5.2.2)</bdi>.",
        null,
        "دي طريقة لتقسيم الـ test cases على classes علشان عددها يقل.",
        "دي عن الشغل على hardware مختلف، وده ناحية الـ configuration testing."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ system testing نوع black box بيعمله الـ software testers، ومش محتاج معرفة بالـ design أو الـ code من جوه <bdi dir=\"ltr\">(Book 5 Introduction)</bdi>.",
       "ow": [
        null,
        "دول بيكتبوا الـ code ويصلحوا الـ defects اللي الـ testers بيبلغوا عنها.",
        "دول بيجمعوا الـ requirements ويكتبوها قبل ما الـ system يتبني.",
        "دول بيخططوا للمشروع ويوفروا الـ tools، مش بيشغلوا الـ tests."
       ]
      },
      {
       "why": "الكتاب قال التكلفة قليلة والفايدة كبيرة بسبب الـ repeated tests، وإعادة الـ tests هي الـ regression testing <bdi dir=\"ltr\">(Book 5.1)</bdi>.",
       "ow": [
        "ده النشاط الأكبر اللي بيختبر المنتج كله، مش هو سبب إن التكلفة قليلة.",
        "ده بيختبر تعامل البرامج مع بعض، يعني test مختلف مش سبب توفير.",
        null,
        "ده اسم تاني للـ GUI testing، ومالوش علاقة بإعادة tests الـ hardware."
       ]
      },
      {
       "why": "أمثلة الـ interfaces في الكتاب هي <bdi dir=\"ltr\">ISA, PCI, USB, RJ-11, RJ-45, FireWire</bdi> <bdi dir=\"ltr\">(Book 5.1.1)</bdi>.",
       "ow": [
        "دي peripheral، يعني جهاز خارجي بيتوصل بالكمبيوتر.",
        null,
        "ده component من مكونات الكمبيوتر.",
        "ده كمان من الـ components، مش من الـ interfaces."
       ]
      },
      {
       "why": "الـ criteria هي popularity وage وtype وmanufacturer، والـ popularity يعني أول 100 أو 1000 برنامج في المبيعات <bdi dir=\"ltr\">(Book 6.1.3)</bdi>.",
       "ow": [
        null,
        "ده مش من الـ criteria، والقريب منه هو الـ age، يعني برامج عمرها أقل من تلات سنين.",
        "دي اللي بتحدد محتاجين re-inspection ولا لأ في الـ formal reviews <bdi dir=\"ltr\">(Book 4.1.2)</bdi>.",
        "ده الحاجة اللي بنختار منها، مش القاعدة اللي بنختار بيها."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الـ bug يبقى <b>configuration bug</b> لما يكون مربوط بالـ <b>hardware setup</b> مش بخطوات الـ user، يعني نفس العملية شغالة على configuration وبتفشل على تانية.<br><b>إزاي نحدده</b><br>• نعمل <b>نفس الخطوات</b> على <b>أجهزة مختلفة بـ hardware مختلف</b>.<br>• لو فشل <b>بس</b> مع printer أو display card أو driver أو memory معينة، يبقى configuration bug.<br>• لو فشل على <b>كل</b> الأجهزة، غالبًا ده <b>software bug عادي</b>.<br>• نغير <b>حاجة واحدة كل مرة</b>، زي الـ device driver، علشان نوصل للسبب.<br><b>مثال:</b> في لعبة الألوان مش مظبوطة أو فيه pixels واقفة. لو اللعبة سليمة مع display cards تانية، يبقى ده <b>display adapter configuration bug</b>.<br>اكتشاف الـ bugs دي ممكن يكلف كتير، فلازم نمسكها في <b>المراحل الأولى</b> من الـ testing.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 5.1.1)</bdi>، جزء Isolating Configuration Bugs. الدرجات على “نفس الخطوات على hardware مختلف”، وزود مثال اللعبة."
      },
      {
       "ans": "<b>لأ، مش كل component.</b> المفروض يغطي الـ third-party components <b>المهمة واللي بتمثل الباقي</b>، لأن اختبار الكل مستحيل.<br><b>ليه الـ third-party مهمة</b><br>• المصنعين ساعات بيجيبوا components من <b>third parties</b>، وفيه ناس بتجمع أجهزتها من قطع <b>جاهزة في السوق</b>، يعني الـ users عندهم الـ hardware ده فعلًا.<br>• كل component ليه <b>device driver</b> وoptions خاصة بيه، وممكن يتصرف بشكل مختلف.<br><b>ليه مش كلها</b><br>• عدد الـ combinations ضخم: <bdi dir=\"ltr\">330 × 240 × 1,500 × 1,200 = 142,560,000,000</bdi> من display cards وsound cards وmodems وprinters.<br><b>البديل</b><br>• نستخدم <b>equivalence partitioning</b>: نجمع الـ hardware المتشابه ونختبر واحد أو اتنين من كل مجموعة.<br>• نختار الـ hardware اللي الـ software <b>بيستخدمه فعلًا</b>، والموديلات الموجودة.<br><b>مثال:</b> في لعبة نختبر أهم graphics cards وsound cards، ونسيب الـ printers لو اللعبة مش بتطبع.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 5.1.1)</bdi>. ابدأ بـ “لأ”، وبعدين مثال الـ combinations، وبعدين الحل بالـ equivalence partitioning."
      },
      {
       "ans": "<b>أيوه.</b> الـ <b>equivalence partitioning</b> أو equivalence classing بيقسم الـ test cases على classes، وكل class المتوقع إن اللي فيه يتصرف بنفس الطريقة، فكفاية نختبر كام واحد من كل class.<br><b>ليه بيوفر</b><br>• بيقلل عدد ضخم من الـ cases لـ <b>عدد محدود من غير ما الـ quality تقل</b>.<br>• مع 330 display card و240 sound card و1,500 modem و1,200 printer، مستحيل نجرب كل الـ combinations.<br>• بنختبر <b>أهم الـ features المختلفة عن بعض</b> بس، فبنوفر وقت وأجهزة.<br><b>بيتعمل إزاي</b><br>• بناخد معلومات من الناس اللي شغالة مع الـ <b>project manager</b> ونعمل منها الـ partitions، وبعدين نكتب الـ test cases ونشغلها على الـ hardware المناسب.<br><b>مثال:</b> نقسم الـ 1,200 printer إلى laser وinkjet وdot matrix القديمة، ونختبر موديلين مشهورين من كل نوع، يعني <b>6 printers بدل 1,200</b>.<br><b>خد بالك:</b> الـ class اللي متقسم غلط ممكن يخبي bug، فزود موديلات مشهورة وdrivers جديدة.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 5.1.1, 5.1.2, 5.1.3)</bdi>. الجملة المهمة: عدد محدود من غير ما الـ quality تقل."
      },
      {
       "ans": "<b>أيوه.</b> الـ GUI testing اسمه كمان <b>usability testing</b> أو user interface testing. الـ tester بيبقى <b>أول user</b>، فالـ labels المش واضحة والـ navigation الصعب والشاشات المختلفة عن بعض بيتصلحوا قبل الـ release. وبعدها <b>beta version</b> بتخلي users حقيقيين يقيّموا المنتج.<br><b>المستويات الأربعة</b><br>• <b>أولًا، الـ low level:</b> فيه checklist testing وnavigation.<br>• <b>ثانيًا، الـ application:</b> فيه equivalence partitioning وboundary values وdecision tables وstate transition testing.<br>• <b>ثالثًا، الـ integration:</b> فيه desktop integration وcommunication وsynchronization.<br>• <b>رابعًا، الـ non-functional:</b> فيه soak testing وcompatibility testing وplatform/environment.<br>ممكن يتعمل <b>manual</b> وده بياخد وقت، أو <b>automated</b> بـ tools زي QTP وWinRunner.<br><b>مثال:</b> في الـ low level اكتشفنا إن Esc بيقفل dialog box ومش بيقفل التاني. بعد التصليح الزرار بيعمل نفس الحاجة في كل مكان، والمنتج بقى أسهل.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 5.2, Table 5.1)</bdi>. أغلب الدرجات على الأربع stages والـ techniques بتاعة كل واحدة."
      },
      {
       "ans": "هراجع <b>الـ seven traits بتوع الـ user interface الكويس</b>، ونطبقها على موقع بيع:<br>• <b>أولًا، standards and guidelines:</b> ماشي على قواعد الـ platform في الـ icons والـ warnings والـ buttons.<br>• <b>ثانيًا، intuitive:</b> نضيف ومنظم ومش زحمة، والزائر الجديد يلاقي الـ search والـ cart على طول، والـ help بيفيد فعلًا.<br>• <b>ثالثًا، consistent:</b> نفس الكلمات والـ shortcut keys، ومكان OK وCancel ثابت في كل صفحة.<br>• <b>رابعًا، flexible:</b> أكتر من طريقة لنفس المهمة زي browse أو search، ونقدر نعدي خطوات خلصانة.<br>• <b>خامسًا، comfortable:</b> شكل مناسب، وwarning قبل عملية مهمة زي الدفع، وundo، وprogress bar.<br>• <b>سادسًا، correct:</b> بيعمل اللي بيقوله، ونراجع كلام الـ marketing والـ spelling والـ media والـ WYSIWYG.<br>• <b>سابعًا، useful:</b> كل feature ليها فايدة للـ user.<br>وهختبر كمان سهولة الـ <b>navigation</b>، والـ tab order، وعلامة الـ asterisk الحمرا على الـ mandatory fields، والـ <b>accessibility</b>.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 5.2.1, Figure 5.1)</bdi>. اذكر السبعة كلهم واربط كل واحد بالـ web application."
      },
      {
       "ans": "<b>أيوه ممكن</b>، بس يبقى <b>قرار مقصود</b> لما الـ bug يكون بسيط ونادر ومكتوب. لو خطير لازم يتصلح الأول.<br><b>ليه بيحصل</b><br>• عدد الـ hardware combinations كبير جدًا و<b>مفيش team يقدر يختبرها كلها</b>، فممكن يفضل configuration bugs محدش عارفها.<br>• الـ bug ممكن يكون في <b>third-party device driver</b> والـ team مش هيقدر يصلحه.<br><b>إمتى يبقى مقبول</b><br>• لو بيأثر على جهاز <b>نادر أو قديم</b> وفيه workaround.<br>• لو الـ client <b>فاهم الفرق وموافق عليه</b>، ومكتوب في الـ release notes أو الـ system requirements.<br><b>إمتى مش مقبول</b><br>• لو بيأثر على <b>hardware مشهور</b> أو بيضيع data أو بيوقع الـ system أو بيأثر على الأمان.<br><b>مثال:</b> لعبة ألوانها مختلفة شوية على card قديم: ننزلها بملاحظة ونعمل patch بعدين. لو بتقع على أشهر card، نأجل الـ release.<br>الاكتشاف المتأخر بيكلف كتير، فاختبر الـ configurations <b>بدري</b>.",
       "why": "الإجابة مبنية على <bdi dir=\"ltr\">(Book 5 Introduction, 5.1.1)</bdi>. مفيش رد مباشر في الـ unit، فقاعدة الـ release من المعرفة العامة."
      },
      {
       "ans": "<b>الـ de facto standard</b> هو standard الناس <b>قبلته واستخدمته فعلًا</b> من غير ما standards organization تعرّفه أو تعتمده. محدش فرض الـ GUI، ومع ذلك الكمبيوتر والموبايل والـ ATM والمواقع كلها شغالة بيه.<br><b>الخلفية:</b> أول الأجهزة كانت toggle switches ولمبات، وفي الستينات والسبعينات كانت punch cards وteletypes وpaper tapes، ودي كانت صعبة على الناس العادية.<br><b>ليه الـ GUI بقى الـ standard</b><br>• شكله <b>visual وسهل الفهم</b>.<br>• بيبقى <b>flexible</b> ومناسب لأغلب المجالات.<br>• بيساعد اللي عندهم <b>صعوبة في الـ typing</b>.<br>• بيعرض <b>multiple windows</b>، فالتعامل مع المعلومات أحسن.<br>• الـ user <b>بيتحكم في الشاشات</b> زي ما يحب.<br>• بيسهل <b>تبادل المعلومات</b> لأنه بيجمع الـ packaged والـ customized applications.<br><b>مثال:</b> اللي يشتري موبايل جديد بيستخدمه من غير manual، لأن الـ icons والـ menus مألوفة.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 5.2, 5.4)</bdi>. عرّف المصطلح وبعدين الأسباب الستة."
      },
      {
       "ans": "ضمان كامل مستحيل لأن الـ combinations كتير جدًا، بس <b>الشغل بخطوات منظمة</b> بيدينا ثقة كبيرة.<br><b>التخطيط</b><br>• نسأل أنهي <b>external hardware</b> هيشتغل مع الـ software، وإيه <b>الموديلات والـ versions</b>، وإيه <b>الـ features</b> اللي بيدعمها.<br>• نغطي manufacturers وcomponents وperipherals وinterfaces وoptions and memory و<b>device drivers</b>.<br>• نختار الـ configurations بالـ <b>equivalence partitioning</b>.<br><b>الخطوات على كل configuration</b><br>• أولًا نختار الـ object اللي هنختبره.<br>• ثانيًا نجهز الـ test configuration من القايمة.<br>• ثالثًا نشغل الـ software.<br>• رابعًا نفتح الملف <bdi dir=\"ltr\">configtest.doc</bdi>.<br>• خامسًا نتأكد إن الملف ظاهر صح.<br>• سادسًا نطبع الـ document.<br>• سابعًا نتأكد إن مفيش error messages وإن المطبوع زي الـ standard document.<br>• ثامنًا نسجل أي اختلاف كـ <b>bug</b>.<br><b>الآخر:</b> نصلح الـ bugs و<b>نعيد الـ tests لحد ما النتيجة تبقى مرضية</b>. الـ document لازم يبقى فيه fonts وأحجام وألوان وصور مختلفة علشان الطباعة تتجرب فعلًا.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 5.1.2, 5.1.3)</bdi>. التمن خطوات بالترتيب هما أساس الإجابة."
      },
      {
       "ans": "<b>أيوه.</b> ده اسمه <b>accessibility testing</b> أو <b>testing for the disabled</b>، وبيتأكد إن أصحاب الإعاقات يقدروا يستخدموا المنتج.<br><b>المجموعات الأربعة</b><br>• <b>الـ visual impairments:</b> زي العمى وعمى الألوان، وبيساعدهم screen reader زي <b>JAWS</b> أو Braille.<br>• <b>الـ motor skills:</b> صعوبة في استخدام الـ keyboard أو الـ mouse.<br>• <b>الـ hearing impairments:</b> فقد السمع كله أو جزء منه.<br>• <b>الـ cognitive abilities:</b> زي الـ dyslexia وصعوبة القراية وفقدان الذاكرة.<br><b>بيتعمل إزاي</b><br>• بـ <b>accessibility checklist</b>: كل function شغالة من الـ keyboard، والكلام باين في الـ high contrast، والصور ليها alternate text، وزراير المنتج مش بتتعارض مع الـ accessibility shortcuts.<br>• بنوعين tools: <b>inspectors أو web checkers</b>، و<b>assistive technologies</b>.<br><b>ليه ضروري النهارده</b><br>• الـ SIPP survey سنة 1997 لقى إن <b>53 مليون يعني 20%</b> في أمريكا عندهم إعاقة.<br>• خدمات زي البنوك والتعليم بقت online، فالمنتج اللي مش accessible بيستبعد الناس دي ويخسر عملاء.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 5.2.2)</bdi>. اذكر اسم الـ test والمجموعات الأربعة والـ checklist ورقم الـ survey."
      },
      {
       "ans": "المنتج يبقى <b>تصميمه وحش</b> لما الـ users مايقدروش يخلصوا شغلهم <b>بسهولة وبشكل سليم</b>، يعني لما الـ interface يخالف الـ seven traits.<br><b>أخطاء الـ user interface الممكنة</b><br>• <b>مش ماشي على الـ standards:</b> زي warning icon مع رسالة عادية.<br>• <b>مش intuitive:</b> شاشة زحمة، وfunctionality زيادة، وhelp مش بيفيد.<br>• <b>مش consistent:</b> مرة Find ومرة Search، ومكان OK وCancel بيتغير، وEsc مش دايمًا بيقفل.<br>• <b>مش flexible:</b> طريقة واحدة طويلة للمهمة ومفيش skip.<br>• <b>مش comfortable:</b> مفيش warning قبل عملية مهمة، ولا Undo، ورسايل error بتختفي بسرعة، ومفيش progress bar.<br>• <b>مش correct:</b> غلطات spelling، وصور أو أصوات بايظة، والمطبوع غير الـ preview يعني مش WYSIWYG.<br>• <b>مش useful:</b> فيه features محدش محتاجها.<br>• <b>أخطاء الـ forms:</b> حقول من غير labels، وtab order غلط، وmandatory fields مش متعلم عليها.<br>• <b>مش accessible:</b> شغال بالـ mouse بس، أو الصور من غير alternate text.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 5.2, 5.2.1, 5.2.2)</bdi>. اقلب كل trait كويسة تطلع معاك الـ error."
      },
      {
       "ans": "شركة Access' وصلت لـ testing سريع لما <b>حسنت الـ simulator</b> وعملت <b>automation</b> للـ GUI tests.<br><b>الخطوات</b><br>• الـ team <b>حلل الموقف</b> كويس.<br>• عدلوا <b>الـ simulator</b> وزودوا analysis fields للـ <b>states والـ event processing</b>، فكل language command اتنفذ <b>مرة على الأقل</b>، واتراجع شكل الشاشة مع كل state change.<br>• جربوا الـ shell على كل الأجهزة وعملوا simulation، و<b>قارنوا النتايج الحقيقية بالـ expected</b>.<br>• حددوا <b>أنواع الـ testing</b> المطلوبة وكتبوا الـ test cases.<br>• شغلوا الـ test cases على <b>الأجهزة الحقيقية</b> وجمعوا الـ tests كـ <b>scripts</b>.<br><b>النتيجة</b><br>• الـ automated tools خلت الـ testing <b>أسرع</b> ووفرت وقت.<br>• الـ <b>discrepancies</b> اتحددت والنتايج اتسجلت مع الـ test cases.<br>• الـ functionality الجديدة وتصليح الـ errors بقوا <b>واضحين</b>، والنتايج ينفع <b>نتتبعها</b>.<br>• الشركة بقى عندها <b>self testing environment</b>.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 5.2.2, case study)</bdi>. ابدأ بالنقطتين: تعديل الـ simulator والـ automated tools."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "كل test case: <b>بنعمل إيه ← والنتيجة المتوقعة</b>.<br>• <b>التركيب</b>: وصّل الـ modem ونزّل الـ driver ← الـ system يتعرف عليه من غير error.<br>• <b>التشغيل</b>: افتحه واقفله ← اللمبات تبيّن الحالة الصح.<br>• <b>الاتصال</b>: user name و password صح ← يتصل. و password غلط ← رسالة واضحة ومفيش اتصال.<br>• <b>البيانات</b>: download و upload لملف ← الملف يوصل كامل والسرعة قريبة من المكتوب.<br>• <b>شيل الكابل</b> وسط الـ download ← يبلّغ إن الاتصال قطع، ويرجع يتصل لما الكابل يرجع.<br>• <b>استخدام طويل</b>: سيبه متصل 24 ساعة ← ميقطعش.<br>• <b>الـ configuration</b>: كرر على operating systems وأجهزة و drivers مختلفة ← نفس النتايج.<br>• <b>الـ accessibility</b>: استخدم برنامج الإعداد بالـ keyboard بس، وبـ high contrast، وبـ screen reader ← كل الـ functions توصلها.<br>أي فرق عن المتوقع يتسجل bug.",
       "why": "الكتاب كاتب الـ task من غير إجابة (في الـ Unit 5 جوه الـ accessibility testing). آخر حالتين من الكتاب، والباقي من عندنا."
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
       "why": "الحاجة للـ compatibility testing عالية النهارده، لأن الناس عايزة تشارك data بين software من شركات مختلفة <bdi dir=\"ltr\">(Book 6.1)</bdi>.",
       "ow": [
        "اختيار True ينطبق على زمان، لما أغلب البرامج كانت standalone وشغالة في environment معروفة.",
        null
       ]
      },
      {
       "why": "كان زمان commercial software، إنما دلوقتي متاح ببلاش <bdi dir=\"ltr\">(Book 6.1.3)</bdi>.",
       "ow": [
        "اختيار True كان صح زمان بس. اللي لسه بفلوس هو license الـ Windows لكل virtual machine.",
        null
       ]
      },
      {
       "why": "المستويين هما الـ high-level والـ low-level standards and guidelines <bdi dir=\"ltr\">(Book 6.1.4)</bdi>.",
       "ow": [
        null,
        "اختيار False غلط لأن الكتاب قال إنهم اتنين وشرح كل مستوى."
       ]
      },
      {
       "why": "الـ low-level requirement standards هي اللي بتتعتبر extension للـ software specification <bdi dir=\"ltr\">(Book 6.1.4)</bdi>.",
       "ow": [
        "اختيار True بدّل المستويين: الـ high-level بتوجه الـ general operation والـ design والـ features بتاعة المنتج.",
        null
       ]
      },
      {
       "why": "أبسط طريقة لنقل الـ data هي إنها تتحفظ وتتفتح من storage devices، ودي أول طريقة في الـ data sharing <bdi dir=\"ltr\">(Book 6.1.5)</bdi>.",
       "ow": [
        null,
        "اختيار False معناه إن فيه طريقة أبسط، بس الـ export/import والـ clipboard والـ DDE/OLE كلهم بعدها في الكتاب."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ summary قال إنه من أحسن الاختيارات للـ compatibility testing، و<bdi dir=\"ltr\">6.1.3</bdi> استخدمه علشان يقلل شغل الـ testers <bdi dir=\"ltr\">(Book 6.1.3, 6.2)</bdi>.",
       "ow": [
        "دي بتعمل نسخة virtual من الـ operating system، زي تشغيل كذا version من IE، ومش بتقلل الـ test cases.",
        null,
        "دي من الحاجات اللي بنختبرها في الـ compatibility، مش طريقة testing.",
        "فيه شركات بتدي الـ testing لـ third party زي ApTest، وده بيحدد مين يختبر مش إزاي."
       ]
      },
      {
       "why": "الكتاب قال إنه بيتعمل في real-time environments مش virtual <bdi dir=\"ltr\">(Book 6.1.1)</bdi>.",
       "ow": [
        "الكتاب قال العكس: real-time environments مش virtual.",
        "دي أجهزة مش متوصلة بحاجة، فمفيش compatibility نختبرها أصلًا.",
        "دي كلمة الكتاب عن الـ FORTRAN constructs اللي ممكن تتشال بعدين.",
        null
       ]
      },
      {
       "why": "الكتاب قالها بنفس الكلام: استخدام البرامج القديمة تاني مع الـ standards الجديدة <bdi dir=\"ltr\">(Book 6.1.2)</bdi>.",
       "ow": [
        null,
        "دي في الاتجاه التاني: الـ software يشتغل مع الـ versions اللي جاية.",
        "دي عن تبادل الـ data بين الـ applications، مش برامج قديمة مع standard جديد.",
        "دي عن features ممكن تتشال في الـ version الجاية، يعني ضد تشغيل البرامج القديمة."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ backward compatibility يعني الـ software شغال كويس مع الـ versions القديمة <bdi dir=\"ltr\">(Book 6.1.2)</bdi>.",
       "ow": [
        null,
        "دي عن الـ versions اللي جاية، والسؤال ماذكرهاش.",
        "ده الاسم التاني للـ configuration testing، وبيتكلم عن الأجهزة مش الـ versions.",
        "الاتنين مع بعض محتاجين future versions كمان، والسؤال قال previous وpresent بس."
       ]
      },
      {
       "why": "الـ criteria هي popularity وage وtype وmanufacturer، والـ popularity يعني أول 100 أو 1000 برنامج في المبيعات <bdi dir=\"ltr\">(Book 6.1.3)</bdi>.",
       "ow": [
        null,
        "ده مش في القايمة، والقريب منه هو الـ age، يعني برامج عمرها أقل من تلات سنين.",
        "دي مش من الأربعة، والكتاب استخدمها علشان يقرر الـ re-inspection <bdi dir=\"ltr\">(Book 4.1.2)</bdi>.",
        "ده الحاجة اللي بنختارها، إنما الـ criterion هو الـ type زي accounting أو databases."
       ]
      },
      {
       "why": "الـ cut والـ copy والـ paste بينقلوا الـ data عن طريق الـ clipboard من غير ما تتحفظ على الـ disk <bdi dir=\"ltr\">(Book 6.1.5)</bdi>.",
       "ow": [
        null,
        "دي العملية كلها بتاعة مشاركة الـ data، مش البرنامج اللي في النص.",
        "دي طريقة تعامل الـ user مع الـ software، ومش بتشيل الـ data المنسوخة.",
        "ده اسم تاني للـ configuration testing <bdi dir=\"ltr\">(Book 5.1.1)</bdi>."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الـ compatibility testing بيشوف الـ software هيتعامل إزاي مع <b>software وplatforms وhardware الناس بتستخدمهم فعلًا</b>. والـ <b>real environment</b> بس، مش الـ virtual، هي اللي بتبين ده زي ما هيحصل.<br><b>الأسباب</b><br>• <b>الـ operating systems والـ browsers والـ hardware:</b> النسخة المحاكاة ممكن تتصرف غير الحقيقية. الـ IE9 بيعمل emulation للـ versions القديمة بس <b>مش دايمًا دقيق</b>.<br>• <b>الـ performance:</b> لازم نقيس سرعة الـ connection والـ bandwidth والـ hardware والـ peripherals زي ما هي.<br>• <b>الـ data sharing:</b> لازم نجرب save وimport وpaste بين البرامج الحقيقية.<br>• بيحمينا من <b>مشاكل خطيرة ومكلفة</b> بعد الـ release.<br><b>مثال:</b> انسخ جدول من web page حقيقية في browser حقيقي وحطه في word processor. لو الـ formatting ضاع، مش هيبان غير مع البرنامجين الحقيقيين.<br><b>ملحوظة:</b> الـ virtual machines زي Virtual PC بتساعد نشغل كذا version من الـ browser على جهاز واحد، بس محتاجة licenses منفصلة وresources كتير.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 6.1.1)</bdi>، ومعاها من <bdi dir=\"ltr\">(Book 6.1.3)</bdi> إن الـ emulation بتاع IE مش دايمًا دقيق."
      },
      {
       "ans": "هتأكد إن الـ files اللي الـ software <b>بيحفظها ويفتحها ويعملها export وimport</b> ماشية على الـ <b>low-level standards المنشورة</b>، علشان البرامج التانية تقدر تقراها.<br>• <b>أولًا، نكتب الـ formats</b> اللي بنستخدمها زي <bdi dir=\"ltr\">.txt, .bmp, .jpg, .gif</bdi>، والبرامج اللي بنشاركها الـ data.<br>• <b>ثانيًا، نراجع كل format على الـ standard بتاعه.</b> برنامج graphics بيحفظ <bdi dir=\"ltr\">.pict</bdi> من غير ما يلتزم بالـ standard، الـ files بتاعته مش هتتفتح في أي برنامج تاني.<br>• <b>ثالثًا، نختبر الـ save والـ load:</b> نحفظ على جهاز ونفتح على جهاز تاني وفي software مختلف.<br>• <b>رابعًا، نختبر الـ export والـ import:</b> نعمل test documents بكل format <b>بالـ software الأصلي بتاعه</b>، ونتأكد إن الـ import بيحولها صح.<br>• <b>خامسًا، نستخدم equivalence partitioning</b> على الـ documents لأن الـ formats كتير.<br>• <b>سادسًا، نجرب files من versions قديمة</b> علشان الـ backward compatibility.<br><b>مثال:</b> نحفظ صورة <bdi dir=\"ltr\">.jpg</bdi> ونفتحها في برنامجين تانيين. لازم الصورة والمقاس والألوان يبقوا زي ما هما.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 6.1.4, 6.1.5)</bdi>: الـ low-level standards، وبعدين save/load وexport/import."
      },
      {
       "ans": "هقترح <b>data sharing compatibility testing</b>، لأن الـ <b>DDE والـ OLE</b> طرق في Windows لنقل الـ data <b>بين two applications</b>، والنقل فيهم بيحصل <b>automatically</b>.<br><b>هنختبر إيه</b><br>• <b>الـ DDE:</b> لما الـ data تتغير في البرنامج المصدر، الـ data المربوطة عندنا تتحدث.<br>• <b>الـ OLE:</b> نقدر نعمل link أو embed لـ object زي spreadsheet جوه الـ document، ونفتحه ونعدله ويتحفظ صح.<br>• <b>الـ clipboard:</b> نجرب cut وcopy وpaste لـ text وصور وأصوات، ونشوف التصرف مع الأنواع اللي مش مقبولة.<br>• <b>الـ file save/load والـ export/import</b> مع البرامج التانية.<br>• <b>الـ platform:</b> نجرب Windows versions مختلفة، والـ <b>high-level standards</b> بتاعة الـ logo، والـ <b>backward والـ forward</b> compatibility للـ files.<br>نختار البرامج التانية بالـ <b>equivalence partitioning</b> حسب popularity وage وtype وmanufacturer.<br><b>مثال:</b> نعمل link لـ Excel chart جوه الـ report، ونغير رقم في Excel، ونتأكد إن الـ chart في الـ report اتغير.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 6.1.5)</bdi>، الطريقة الرابعة. المطلوب اسم data sharing compatibility، وبعدين tests لكل طريقة."
      },
      {
       "ans": "<b>الكلام صح.</b> الـ compatibility testing بيختبر <b>التعامل بين two different software</b>، والـ standalone medical device مافيهوش التعامل ده، فمفيش حاجة نختبر الـ compatibility بتاعتها.<br><b>الأسباب من الكتاب</b><br>• شغال على <b>operating system خاص بيه</b>.<br>• بيخزن الـ data في <b>memory خاصة بيه</b>.<br>• <b>مش بيتوصل بأي جهاز تاني</b>، فمفيش data بتتبادل.<br>• الـ environment بتاعته <b>معروفة وثابتة</b>.<br><b>مثال:</b> جهاز ضغط digital بسيط بيقيس ويعرض ويخزن القراءات لوحده. مش فارق معاه أي browser أو Windows version.<br><b>بس خد بالك</b><br>• باقي الـ testing <b>ضروري</b>: الـ functional والـ safety والـ reliability، لأن المرضى معتمدين عليه.<br>• لو الجهاز <b>اتوصل</b> بعدين، زي إنه يبعت القراءات لـ hospital system أو موبايل، يبقى مش standalone والـ compatibility testing <b>يبقى مطلوب</b>.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 6.1.1)</bdi>. الأسباب التلاتة هي المطلوب: operating system خاص، وmemory خاصة، ومفيش توصيل."
      },
      {
       "ans": "لأن الـ software النهارده نادر يشتغل لوحده. أغلب الناس <b>عايزة data sharing</b> بين أنواع software مختلفة من <b>شركات مختلفة</b>.<br><b>زمان:</b> أغلب البرامج كانت <b>standalone</b> وشغالة في environment معروفة بس.<br><b>النهارده</b><br>• البرامج لازم تشتغل مع <b>operating systems وWeb browsers مختلفة</b>.<br>• طول الوقت بتعمل <b>import وexport للـ data</b> مع برامج تانية على نفس الـ hardware.<br>• بتتعامل عن طريق <b>الـ Internet</b> مع أجهزة على بعد آلاف الأميال.<br>• الـ users عندهم <b>versions وscreen resolutions وسرعات نت وأجهزة</b> مختلفة.<br><b>الشركة بتكسب إيه</b><br>• ثقة إن المنتج شغال في بيئة الـ users.<br>• بتتجنب <b>مشاكل خطيرة ومكلفة</b> بعد الـ release.<br>• حتى المنتج المتصمم كويس والـ code بتاعه ممتاز <b>مش هينجح في السوق</b> لو مش شغال على أجهزة الناس.<br><b>مثال:</b> موقع بيع شغال على Chrome بس زرار الدفع مش شغال على Safari، هيخسر كل عميل بيستخدم Safari.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 6 Introduction, 6.1, 6.1.1)</bdi>. قارن بين زمان standalone والنهارده data sharing."
      },
      {
       "ans": "هعمل <b>backward وforward compatibility testing</b> للاتنين.<br><b>بالنسبة لـ Version 2.0</b><br>• <b>الـ backward:</b> لازم يفتح files وsettings معمولة بـ 1.3.4 واللي قبلها، ويشتغل على الـ platforms القديمة اللي لسه بندعمها.<br>• <b>الـ forward:</b> يمشي على الـ standards المنشورة علشان يفضل شغال مع الـ platform versions اللي جاية.<br><b>بالنسبة للـ patch بتاع 1.3.4</b><br>• <b>الـ backward:</b> يتسطب على الـ version الموجودة، والـ files القديمة تفتح، ومفيش حاجة كانت شغالة تبوظ، وده بالـ <b>regression tests</b>.<br>• <b>الـ forward:</b> الـ files اللي اتحفظت بعد الـ patch تفتح في 2.0، ولو ممكن 2.0 يحفظ بالـ format القديم.<br><b>إزاي أضمن ده</b><br>• <b>أولًا</b> نحدد الـ platform versions والـ applications اللي هنختبر معاها.<br>• <b>ثانيًا</b> نقللها بالـ <b>equivalence partitioning</b> حسب popularity وage وtype وmanufacturer.<br>• <b>ثالثًا</b> نراجع الـ <b>high-level والـ low-level standards</b>، وخصوصًا الـ file formats.<br>• <b>رابعًا</b> نختبر الـ <b>data sharing</b> في الاتجاهين: save/load وimport/export وcopy and paste.<br>• <b>خامسًا</b> نسجل الـ bugs ونصلحها ونعيد الـ tests.<br><b>مثال:</b> نعمل <bdi dir=\"ltr\">report.doc</bdi> في 1.3.4، ونفتحه ونعدله في 2.0، ونحفظه بالـ format القديم، ونفتحه تاني في 1.3.4.",
       "why": "الإجابة من <bdi dir=\"ltr\">(Book 6.1.2, 6.1.3, 6.1.4, 6.1.5)</bdi>. حدد الـ backward والـ forward لكل منتج، وبعدين الخطوات."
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
       "why": "الوحدة قايلاها بالنص: الـ documentation بيحقق هدفه بس لما المعلومات تكون لازمة وكاملة ومن غير أخطاء <bdi dir=\"ltr\">(Book 7.1)</bdi>.",
       "ow": [
        null,
        "لو قلنا غلط يبقى الـ documentation الناقص بيأدي الغرض، وهو في الحقيقة بيلخبط المستخدم وبيزود تكلفة الـ support."
       ]
      },
      {
       "why": "تفاصيل الـ EULA ساعات بتتطبع على ظرف أو علبة الـ CD، أو بتظهر كـ pop up وقت الـ installation <bdi dir=\"ltr\">(Book 7.1.1)</bdi>.",
       "ow": [
        null,
        "لو قلنا غلط نبقى نسينا إن العلبة واحد من مكانين ذكرهم الكتاب للـ license، والتاني هو الـ pop up وقت التسطيب."
       ]
      },
      {
       "why": "الجملة غلط: الـ manual المطبوع بقى فيه معلومات محدودة وأساسية بس، والـ manuals المفصلة بتتحط online <bdi dir=\"ltr\">(Book 7.1.1, User Manual)</bdi>.",
       "ow": [
        "كلمة <bdi dir=\"ltr\">entire</bdi> هي اللي بتوقع الجملة: المطبوع بيغطي الـ features الأساسية بس.",
        null
       ]
      },
      {
       "why": "الجملة غلط: الـ threat modeling طريقة منظمة لـ <b>identification</b> الـ threats يعني اكتشافها، مش تصليحها <bdi dir=\"ltr\">(Book 7.2.1)</bdi>.",
       "ow": [
        "الـ threat modeling بيكتشف الـ threats ويوثقها ويقيّمها، أما التصليح فشغل الـ development team بعد كده.",
        null
       ]
      },
      {
       "why": "في مرحلة <bdi dir=\"ltr\">Identify the Threats</bdi> الـ tester لازم يكون عارف الـ architecture كلها ونقط الضعف المحتملة، عشان يقدر يطلّع الـ threats <bdi dir=\"ltr\">(Book 7.2.1)</bdi>.",
       "ow": [
        null,
        "الـ tester اللي مش عارف الـ architecture مش هيقدر يفكر زي الـ hacker ويلاقي الـ threats."
       ]
      },
      {
       "why": "دي جملة الكتاب نفسها: تحقيق منظم بيعرف إيه اللي حصل ومين المسؤول، ومعاه دليل ينفع قدام المحكمة <bdi dir=\"ltr\">(Book 7.2.4)</bdi>.",
       "ow": [
        null,
        "التحقيق في الجريمة ومعرفة المسؤول عنها هو بالظبط شغل الـ computer forensics."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ marketing material لازم يكون دقيق وجذاب لأن دوره يخلي العميل مهتم يشتري المنتج <bdi dir=\"ltr\">(Book 7.1.1)</bdi>.",
       "ow": [
        "الـ installation instructions بتساعد واحد معاه المنتج أصلاً إنه يسطبه ويشغله.",
        null,
        "الـ warranty card بيتكلم عن شروط الاستخدام وتسجيل الـ software.",
        "الـ training material زي الـ tutorials والـ CBT بيعلّم خطوات الاستخدام بعد الشراء."
       ]
      },
      {
       "why": "المستخدم بيسجل الـ software، وفي منتجات كتير ده بيحصل وقت الـ installation <bdi dir=\"ltr\">(Book 7.1.1, Warranty/Registration)</bdi>.",
       "ow": [
        null,
        "الـ threat modeling بيعمله فريق المشروع أثناء الـ development life cycle، مش المستخدم وقت التسطيب.",
        "الـ documentation testing بيعمله الـ testers قبل ما المنتج ينزل السوق.",
        "الـ computer forensics بيحقق في جريمة إلكترونية بعد ما تحصل."
       ]
      },
      {
       "why": "الـ error messages بتظهر مع الأحداث الغريبة أو الاستثنائية، زي printer مش متوصلة <bdi dir=\"ltr\">(Book 7.1.1)</bdi>.",
       "ow": [
        "الـ wizards بتمشي مع المستخدم خطوة بخطوة في مهمة عادية زي الـ installation.",
        "الـ templates أمثلة جاهزة التنسيق بنبني عليها حاجات تانية.",
        "الـ labels والـ stickers أيقونات أو logos أو معلومات ضمان مطبوعة على المنتج أو غلافه.",
        null
       ]
      },
      {
       "why": "الـ hackers بيستغلوا الكود الضعيف عشان يهاجموا الـ software ويوقعوه، فأي vulnerability كده بتتحسب bug <bdi dir=\"ltr\">(Book 7.2)</bdi>.",
       "ow": [
        "الـ testers بيدوروا على الكود الضعيف عشان يبلغوا بيه الـ development team.",
        "الـ technical writers بيكتبوا الـ documentation وبيشاركوا في الـ threat modeling.",
        null,
        "الـ sales agents بيستخدموا الـ marketing material عشان يعرّفوا العميل بالمنتج."
       ]
      },
      {
       "why": "الـ template المشترك بيسجل وصف الـ threat والـ target والـ risk والـ attack techniques والـ countermeasures <bdi dir=\"ltr\">(Book 7.2.1, Document the Threats)</bdi>.",
       "ow": [
        "الـ buffer مساحة في الـ memory بتشترك فيها الـ processors والأجهزة، وممكن يحصل لها overrun.",
        null,
        "الـ architecture diagram بيوضح الـ subsystems والحدود والـ data flow، وبيتعمل في مرحلة قبلها.",
        "الـ license يعني الـ EULA بيحدد شروط استخدام الـ software، مش الـ threats."
       ]
      },
      {
       "why": "الـ safe string functions بتاخد كمان حجم الـ destination buffer وبتقفل كل string بـ null character <bdi dir=\"ltr\">(Book 7.2.3)</bdi>.",
       "ow": [
        "الـ error messages بتبلغ المستخدم بس إن فيه حاجة غريبة حصلت.",
        "الـ functions العادية زي strcpy و strcat مش بتراجع حجم الـ destination، وده سبب الـ overrun.",
        "الـ high level macros بتشتغل مع الـ online help عشان تساعد المستخدم في مهمة معينة.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ feedback بيكتبه المستخدم عن المنتج، ومش من الـ 11 عنصر اللي بييجوا مع الـ software <bdi dir=\"ltr\">(Book 7.1.1)</bdi>.",
       "ow": [
        "الـ labels والـ stickers رقم 5 في قايمة عناصر الـ documentation في الكتاب.",
        "الـ tutorials والـ wizards موجودين في القايمة مع الـ computer based training.",
        "الـ EULA هو الوثيقة القانونية اللي في قايمة عناصر الـ documentation.",
        null
       ]
      },
      {
       "why": "الكتاب بيعرّف الـ EULA إنه legal license document والعميل لازم يوافق على شروطه ويلتزم بيها <bdi dir=\"ltr\">(Book 7.1.1)</bdi>.",
       "ow": [
        "الـ warranty ضمان مكتوب عن المنتج، والكتاب ماسماهوش الوثيقة القانونية.",
        null,
        "الـ registration form بيسجل بيانات المستخدم بس عشان يتسجل الـ software.",
        "الـ error messages بتبلغ عن أحداث غريبة والـ software شغال."
       ]
      },
      {
       "why": "الـ online help بيتستخدم مع الـ manual ومعموله index، فالمستخدم بيوصل بسرعة للحتة اللي محتاجها <bdi dir=\"ltr\">(Book 7.1.1)</bdi>.",
       "ow": [
        "الـ tutorials بتعلّم خطوات شغلانة معينة، فهي تدريب مش manual مختصر.",
        "الـ wizard برنامج بيمشي مع المستخدم في مهمة زي تسطيب suite.",
        null,
        "الـ installation guide بيغطي خطوات الـ installation والـ setup بس لما تكون طويلة."
       ]
      },
      {
       "why": "الـ information والـ services هما أهم جانبين في الـ software security، والـ information هي اللي موجودة هنا <bdi dir=\"ltr\">(Book 7.2)</bdi>.",
       "ow": [
        "الـ cost سبب إننا نلاقي الـ threats بدري، مش الحاجة اللي الـ security بيحميها.",
        "الـ time بنوفره لما نحل الـ threats بدري، لكنه مش جانب من جوانب الـ security.",
        null,
        "الـ quality هي الهدف الأوسع، والـ security واحد من العناصر اللي بتحددها."
       ]
      },
      {
       "why": "اكتشاف الـ threats هو المرحلة 4، وتوثيقها هو المرحلة 5 <bdi dir=\"ltr\">(Book 7.2.1, Figure 7.6)</bdi>.",
       "ow": [
        "الـ <bdi dir=\"ltr\">Identify assets</bdi> هي المرحلة 1، أول خطوة خالص.",
        "الـ <bdi dir=\"ltr\">Decompose the application</bdi> هي المرحلة 3، الخطوة اللي قبل اكتشاف الـ threats على طول.",
        "الـ <bdi dir=\"ltr\">Rate the threats</bdi> هي المرحلة 6 والأخيرة، والـ threats بتتوثق قبل ما تتقيّم.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "<b>أيوه</b>، بشرط إنه يكون <b>complete و accurate و clear</b>. الـ documentation هو المعلومات المكتوبة والمصورة اللي بتوصف المنتج، والمستخدم غالبًا بيشوفها قبل المنتج نفسه.<br>• <b>قبل الشراء</b>: الـ packaging والـ marketing material بيوروا الـ features والسعر والـ system requirements.<br>• <b>وقت الـ installation</b>: الـ setup instructions والـ EULA والـ registration بيشرحوا التسطيب وشروط الاستخدام.<br>• <b>وقت الاستخدام</b>: الـ user manual والـ online help والـ tutorials والـ samples والـ error messages بيشرحوا كل feature وحل المشاكل.<br><b>مثال:</b> الـ manual بتاع الموبايل فيه رقم الموديل والـ features والزراير ونصايح الأمان، فالمستخدم بيفهم الموبايل بسهولة.<br>لو الـ documentation غلط أو ناقص، الشباك ده هيوري صورة غلط، عشان كده لازم يتعمله testing مقابل المنتج.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 7.1)</bdi> و <bdi dir=\"ltr\">(Book 7.1.1)</bdi>: نقول أيوه، والشرط إنه كامل وصح، والعناصر، ومثال."
      },
      {
       "ans": "الـ documentation <b>جزء من المنتج</b>، فيستاهل نفس مستوى الـ testing بتاع الكود. الـ testing بيفضل ناقص من غيره، لأنه بيتأكد إن المكتوب موجود في المنتج، وإن اللي المستخدم محتاجه مكتوب.<br>• <b>بيحسن الـ usability</b>: الخطوات الواضحة الصح بتخلي المستخدم يشتغل من غير صعوبة.<br>• <b>بيحسن الـ reliability</b>: المستخدم بيحكم على الـ software من المكتوب، فأي غلط فيه معناه reliability ضعيفة.<br>• <b>بيقلل الـ support cost</b>: الغلطة اللي العميل بيلاقيها بتكلف من 10 لـ 100 مرة أكتر من اللي تتلاقى قبل الـ release.<br>• <b>بيحمي الشركة</b>: الـ documents الغلط بتضر المبيعات والسمعة وممكن تعمل مشاكل قانونية.<br><b>مثال:</b> الـ software بيشتغل على 256 MB RAM، والـ installation manual كاتب 512 MB. الكود سليم، بس دي غلطة حقيقية مش هيلاقيها غير الـ documentation testing.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 7.1.2)</bdi>: الدرجات على الـ usability والـ reliability والـ support cost ومعاهم مثال الـ RAM."
      },
      {
       "ans": "<b>أيوه.</b> فيه عناصر من الـ software نفسه بتعتبر جزء من الـ documentation لأنها بتدي المستخدم معلومات عنه. أمثلة:<br>• <b>الـ error messages</b>: رسالة <bdi dir=\"ltr\">Printer Error</bdi> بتقول للمستخدم إيه المشكلة، فيراجع الكابل أو الكهربا.<br>• <b>الـ online help والـ built-in help</b>: قايمة الـ Help في Microsoft Word بترد على أسئلة المستخدم.<br>• <b>الـ wizards والـ tutorials</b>: الـ setup wizard بتاع Microsoft Office بيشرح كل خطوة في الـ installation.<br>• <b>الـ samples والـ examples والـ templates</b>: زي الـ slide templates الجاهزة في PowerPoint.<br>• <b>الـ EULA</b>: الـ license اللي بيظهر وانت بتسطب Chrome.<br>• <b>تعليمات الـ installation</b> اللي بتظهر على الشاشة وقت تسطيب Windows.<br>ولأن دي software شغال مش نص بس، الـ tester بيراجع <b>الكلام</b> و<b>السلوك</b>: مثلًا إن لينك الـ help بيفتح الصفحة الصح.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 7.1.1)</bdi>: نقول أيوه ونذكر أربع عناصر على الأقل ومع كل واحد مثال."
      },
      {
       "ans": "المقصود بالـ <b>external element</b> أي حاجة بره الـ software بتحاول تعطل شغله أو توصل لبياناته: أساسًا الـ <b>hackers</b> والـ <b>viruses</b> اللي بيستخدموها (زي الـ resident viruses: Randex و CMJ اللي بتهاجم الـ RAM)، والـ input المش موثوق اللي بيبعتوه.<br>عشان نختبر ده بنستخدم <b>risk based approach بعقلية الـ attacker</b>:<br>• نحدد الـ risks اللي الـ software معرض ليها وقت الهجوم، ونبدأ بـ risk analysis من مرحلة الـ design.<br>• نعمل <b>abuse/misuse cases</b> و test cases من الـ risks دي، على الكود اللي ممكن الهجوم ينجح فيه.<br>• نتأكد إن الـ <b>security mechanisms</b> زي الـ login والـ encryption متنفذة صح.<br>• نستخدم static analysis tools ونعمل <b>penetration testing</b> في الـ environment النهائية.<br>• نبلغ عن كل vulnerability كـ <b>bug</b> للـ development team ونختبر تاني بعد التصليح.<br><b>مثال:</b> في نظام الـ smart card بتاع بنك، نجرب نوصل لبيانات صاحب الكارت من غير هوية سليمة.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 7.2)</bdi>: الـ hackers والـ viruses، وبعدها خطوات الـ risk based testing بعقلية الـ attacker."
      },
      {
       "ans": "الـ <b>buffer overrun</b> بيحصل لما الداتا اللي بتتخزن في الـ buffer تكون أكبر منه، فالزيادة بتتكتب فوق الـ memory اللي جنبه.<br><b>المشاكل:</b><br>• البرنامج بيتصرف غلط أو الـ system بيعمل <b>crash</b>.<br>• داتا تانية في الـ buffer أو الـ stack أو الـ memory القريبة <b>بتتخرب</b>.<br>• الـ hacker ممكن يبعت داتا مش موثوقة ويكتب فوق الـ buffer <b>كود بتاعه</b> ويتحكم في الـ system.<br>• لغة C و C++ مفيهاش مراجعة جاهزة لحدود الـ array، فـ functions زي strcpy و strcat بتعمل overflow بسهولة.<br><b>الحل:</b><br>• نستخدم الـ <b>safe string functions</b>، زي RtlStringCchCopy بدل strcpy. بتاخد حجم الـ destination، وبتقفل الـ string بـ null character، وبترجع NTSTATUS.<br>• نراجع طول أي input قبل ما ننسخه.<br>• في الـ <b>white box testing</b> ندور على الـ unsafe string functions ونعمل test cases بـ input أطول من الـ buffer.<br><b>مثال:</b> نسخ string من 20 حرف في array حجمها 10.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 7.2.2)</bdi> و <bdi dir=\"ltr\">(Book 7.2.3)</bdi>: تعريف الـ overrun ومشاكل الـ crash والهجوم، وبعدها الـ safe string functions."
      },
      {
       "ans": "الـ <b>threat modeling</b> هو تقييم وتوثيق نقط ضعف الـ system قدام الـ security risks. بنكرره طول الـ life cycle لأن الـ requirements والـ design بيتغيروا، وتصليح threat في منتج خلصان بيكلف وقت وفلوس أكتر بكتير.<br><b>في كل مرحلة</b> الفريق (الـ project manager والـ developer والـ tester والـ technical writer) بيعمل نفس <b>الست خطوات</b> على الموجود لحد دلوقتي:<br>• نحدد الـ assets.<br>• نعمل architecture overview.<br>• نعمل decompose للـ application.<br>• نكتشف الـ threats.<br>• نوثق الـ threats.<br>• نقيّم الـ threats: <bdi dir=\"ltr\">Risk = Probability * Damage Potential</bdi>.<br><b>مثلًا</b> في الـ <b>requirements</b> بنكتب الـ assets زي بيانات العملاء، وفي الـ <b>design</b> بنرسم الـ architecture وندور فيها على threats، وفي الـ <b>coding</b> بنراجع نقط ضعف زي الـ buffer overrun، وفي الـ <b>testing</b> بنحول الـ threats لـ test cases. وبعد <b>كل تغيير</b> بنحدّث الـ model ونصلح أعلى risk الأول.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 7.2.1)</bdi>: السبب هو تغير الـ requirements والتكلفة، وبعده الست خطوات في كل مرحلة. التقسيم على المراحل تطبيق على كلام الكتاب مش قايمة منه."
      },
      {
       "ans": "الـ documentation الكويس بيخلي الشركة تصرف وقتها في <b>بناء المنتج</b> بدل ما تشرحه وتصلحه.<br>• <b>بيحسن الـ usability</b>: المستخدم بيتعلم من الـ manual ويشتغل من غير مساعدة من بره.<br>• <b>بيحسن الـ reliability</b>: الـ software بيعمل المكتوب، فالعميل بيثق فيه.<br>• <b>بيقلل الـ support cost</b>: عملاء متلخبطين أقل يعني مكالمات أقل. والغلطة اللي العميل يلاقيها بتكلف <b>من 10 لـ 100 مرة</b> أكتر من اللي تتلاقى قبل الـ release.<br>• <b>بيسوّق المنتج</b>: الـ packaging والـ marketing material الدقيق بيزود المبيعات ويحمي السمعة.<br>• <b>بيبعدنا عن المشاكل القانونية</b> اللي بتيجي من documents غلط أو مش واضحة.<br><b>مثال:</b> لو الـ installation guide واضح، العملاء هيسطبوا لوحدهم. ولو مش واضح، نفس السؤال هيوصل للـ support مئات المرات، والموظفين هيتعطلوا عن الـ development.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 7.1.2)</bdi>: التلات فوايد usability و reliability و support cost، ونربطهم بتوفير الوقت والفلوس."
      },
      {
       "ans": "<b>أيوه.</b> الـ security testing بيشوف الـ software محمي قد إيه من العناصر الخارجية زي الـ hackers والـ viruses، وبيلاقي الـ vulnerabilities <b>قبل الـ release</b>.<br>• <b>بيحمي الـ information والـ services</b>، وهما أهم جانبين في الـ software security.<br>• <b>بيمنع خسارة الفلوس والداتا</b> عند المستخدمين.<br>• <b>بيكشف الـ design والكود الضعيف</b> اللي الـ hackers بيستغلوه، وكل vulnerability كده هي bug.<br>• <b>بيوفر وقت وتكلفة</b>، لأن الـ threat اللي يتلاقى في الـ design أرخص من اللي يتلاقى في منتج خلصان.<br>• <b>بيحمي السمعة</b> وبيدي ثقة في المنتج.<br><b>مثال:</b> في 2008 الـ hackers جابوا أرقام الـ PIN من السيرفر الرئيسي لشركة ATM في نيويورك وسرقوا <b>180 ألف دولار</b>. والـ online banking والـ smart cards محتاجين الـ testing ده لنفس السبب.<br>خد بالك: الـ security testing غير الـ safety testing.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 7.2)</bdi>: نقول أيوه، والخساير اللي بيمنعها، والكود الضعيف كـ bug، ومثال الـ ATM."
      },
      {
       "ans": "قيمة الـ risk بتيجي من معادلة واحدة:<br>المعادلة: <b><bdi dir=\"ltr\">Risk = Probability * Damage Potential</bdi></b><br>• <b>الـ Probability</b>: احتمال حصول الـ threat، من 1 (نادر جدًا) لـ 10 (شائع وأكيد).<br>• <b>الـ Damage Potential</b>: الضرر اللي بيعمله، من 1 (بسيط) لـ 10 (كارثة على الـ system).<br>يعني الـ risk بيبقى بين 1 و 100، وبعدها الـ threat بياخد تقييم <b>high أو medium أو low</b>.<br><b>مثال</b> (موقع بيع):<br>• الـ Threat A، سرقة الـ customer database: الحساب <bdi dir=\"ltr\">7 * 9 = 63</bdi>.<br>• الـ Threat B، صفحة بطيئة بعد طلبات كتير: الحساب <bdi dir=\"ltr\">7 * 3 = 21</bdi>.<br>• الـ Threat C، غلطة نادرة في تقرير داخلي: الحساب <bdi dir=\"ltr\">2 * 2 = 4</bdi>.<br>الترتيب: A هو high وبعده B وهو medium وبعده C وهو low، فالـ development team بيصلح <b>A الأول</b>.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 7.2.1, Rate the Threats)</bdi>: المعادلة والمقياسين من 1 لـ 10 ومثال محلول والتقييم. الكتاب ماحددش أرقام فاصلة بين high و medium و low."
      },
      {
       "ans": "الـ security testing ليه <b>طريقتين</b>، وهنمشي على الاتنين:<br>• <b>الأولى: testing للـ security mechanisms</b>: نتأكد إن حاجات زي الـ login والصلاحيات والـ encryption اتنفذت صح في الـ design والـ coding.<br>• <b>التانية: risk based security testing</b>: نفكر زي الـ <b>attacker</b>، نحدد الـ risks المحتملة ونعمل لها test cases.<br><b>الشغل اللي هنعمله:</b><br>• نعمل security abuse/misuse cases.<br>• نكتب الـ normative security requirements.<br>• نعمل architectural risk analysis.<br>• نبني risk-based security test plans.<br>• نستخدم static analysis tools.<br>• ننفذ الـ security tests وبعدها penetration testing في الـ environment النهائية.<br>• ننضف بعد أي security breach.<br><b>مثال:</b> في صفحة login، الطريقة الأولى بتتأكد إن الـ password الغلط بيترفض. والتانية بتحاول تدخل من غير password خالص، مثلًا بـ input طويل زيادة يعمل buffer overrun.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 7.2)</bdi>: الطريقتين عليهم أغلب الدرجات، وبعدهم قايمة المهام التمانية."
      },
      {
       "ans": "الـ <b>threat modeling</b> بيقيّم ويوثق نقط ضعف الـ system قدام الـ security risks. المبدأ بتاعه: مش هتقدر تأمن system غير لما تعرف الـ threats اللي ممكن تواجهه. وفيه <b>ست مراحل</b>:<br>• <b>المرحلة 1، Identify assets</b>: نحدد اللي لازم نحميه زي بيانات العملاء والـ orders.<br>• <b>المرحلة 2، Create an architecture overview</b>: نوصف الـ system بـ diagrams ونكتب الـ technologies بتاعته.<br>• <b>المرحلة 3، Decompose the application</b>: ندرس الـ platform وتصميم الـ network والـ host ونعمل security profile.<br>• <b>المرحلة 4، Identify the threats</b>: نفكر زي الـ hacker ونلاقي الـ network و host و application threats.<br>• <b>المرحلة 5، Document the threats</b>: نسجل في template الوصف والـ target والـ risk والـ attack techniques والـ countermeasures. خانة الـ risk بتفضل فاضية هنا.<br>• <b>المرحلة 6، Rate the threats</b>: نحسب <bdi dir=\"ltr\">Risk = Probability * Damage Potential</bdi> وبعدها high أو medium أو low.<br>النتيجة قايمة threats متقيّمة، فالـ development team بيصلح الأخطر الأول.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 7.2.1, Figure 7.6)</bdi>: الست مراحل بالترتيب وسطر لكل واحدة. قايمة الكتاب مكررة الـ Attack Techniques، وكلام الشكل بيقول إن الصف الخامس هو الـ countermeasures."
      },
      {
       "ans": "<b>المشكلة:</b> موقع National كان فيه <b>أكتر من ست مشاكل security خطيرة</b>، والشركة اللي عملته Front End أنكرت في الأول ورفضت تصلح ببلاش. التصليح كان محتاج وقت وتكلفة كبيرة، والخلاف وصل المحكمة.<br><b>الأسباب:</b><br>• <b>الـ design الضعيف</b> من Front End في المراحل الأولى من تطوير الصفحات. وده السبب الأصلي.<br>• <b>الـ security testing كان شكلي</b>: الشركة اللي Front End جابتها شغلت كام scanning tool للمشاكل البسيطة ومادورتش على vulnerabilities حقيقية.<br>• <b>مفيش مراجعة من National</b>: شغلت الموقع 18 شهر قبل ما تراجع الـ test report أو الكود.<br><b>النتيجة:</b> الشركتين خسروا مبالغ كبيرة في المحاماة، والإنتاجية اتعطلت والسمعة اتضرت.<br><b>الدرس:</b> نعمل threat modeling و risk based testing من مرحلة الـ design، مش scan بأداة في الآخر وخلاص.",
       "why": "موجودة في الـ case study بتاعة الوحدة 7 بعد <bdi dir=\"ltr\">(Book 7.2.4)</bdi>: نذكر المشكلة، وبعدها الـ design الضعيف والـ security testing الشكلي كأسباب."
      },
      {
       "ans": "<b>أيوه، Front End هي المسؤولة الأساسية.</b><br>• <b>هي اللي عملت الـ design الضعيف</b>: المشاكل جت من الـ design اللي اختارته في أول مراحل التطوير.<br>• <b>ماعملتش testing كويس</b>: اعتمدت على شركة شغلت scanning tools بس، وماراجعتش جودة الشغل ده.<br>• <b>ادت طمأنة غلط</b>: قالت لـ National إن مفيش مشاكل security.<br>• <b>ماتعاونتش</b>: رفضت تصلح ببلاش، ورفضت تدي الـ source code بحجة الـ copyright، واعترفت بالعيوب جزئيًا بس.<br><b>شركة National عليها جزء صغير</b>: استلمت الموقع من غير security review من عندها، وماطلبتش الـ test report غير لما المشاكل ظهرت.<br>برضه تسليم software آمن واجب الـ developer، والـ vulnerability بتتحسب bug. فكان لازم Front End تصلحها، وهي كمان أكتر طرف خسر فلوس وسمعة.",
       "why": "موجودة في الـ case study بتاعة الوحدة 7 بعد <bdi dir=\"ltr\">(Book 7.2.4)</bdi>: أي رأي واضح ينفع بس لازم يتبرر من الحالة: الـ design الضعيف والـ testing الضعيف وعدم التعاون."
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
       "why": "الجملة غلط: الـ <b>Internet</b> هو اللي بيخلي المستخدمين في العالم كله يدوروا في أي Web site من أي كمبيوتر <bdi dir=\"ltr\">(Book 8.1)</bdi>.",
       "ow": [
        "الـ intranet شبكة خاصة بمؤسسة واحدة، فمش هتدي بحث على مستوى العالم.",
        null
       ]
      },
      {
       "why": "الجملة غلط: الـ header اللي فوق في الـ home page بيمثل <b>الـ source name</b> بتاع الموقع، مش نوعه <bdi dir=\"ltr\">(Book 8.1, Home Page)</bdi>.",
       "ow": [
        "كلمة type هي اللي بتوقع الجملة: الـ header بيقول الموقع ده بتاع مين، بنص بس أو بتصميم وصور.",
        null
       ]
      },
      {
       "why": "الـ white box testing محتاج الـ tester يعرف الشغل الداخلي والكود بتاع الـ system <bdi dir=\"ltr\">(Book 8.3)</bdi>.",
       "ow": [
        null,
        "لو غلط يبقى بنوصف الـ black box testing، اللي مش محتاج معرفة بالـ logic أو الـ design أو الكود."
       ]
      },
      {
       "why": "الـ dynamic content هو graphics و text بيتغيروا حسب شروط زي وقت اليوم أو تفضيلات المستخدم <bdi dir=\"ltr\">(Book 8.3)</bdi>.",
       "ow": [
        null,
        "لو غلط يبقى المحتوى ثابت لكل الناس، وده اسمه static content."
       ]
      },
      {
       "why": "الجملة غلط: الـ browsers والـ operating systems الأساسية بتتحدد حسب <b>الـ user group</b> بتاع الموقع <bdi dir=\"ltr\">(Book 8.4)</bdi>.",
       "ow": [
        "الـ tools مش هي اللي بتحدد: الأول نعرف مجموعة العملاء الأساسية، وبعدها نختار اللي هما بيستخدموه.",
        null
       ]
      },
      {
       "why": "الـ site map أو الـ navigational map بيخلي المستخدم يروح على طول للي عايزه من غير تعليمات طويلة <bdi dir=\"ltr\">(Book 8.1, Site Map or Navigational Mapping)</bdi>.",
       "ow": [
        null,
        "الوصول للصفحة المطلوبة على طول هو أصلًا هدف الـ map."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "ده اسمه server side programming، والـ tester محتاج access على الـ Web server عشان يشوف الكود <bdi dir=\"ltr\">(Book 8.3, Dynamic Content)</bdi>.",
       "ow": [
        "الكود اللي في الـ browser اسمه client-side programming، زي JavaScript جوه الـ HTML.",
        "الـ site map بيعرض صفحات ولينكات الموقع بس.",
        null,
        "الـ cookie file بيشيل نص صغير زي بيانات الـ login، مش بيشيل برامج."
       ]
      },
      {
       "why": "تغيير حجم شباك الـ browser بيوري إذا كان الـ text لسه بيلف صح حوالين الـ graphics <bdi dir=\"ltr\">(Book 8.2.3)</bdi>.",
       "ow": [
        null,
        "الـ wrapping بيحصل في المكان اللي الصفحة بتتعرض فيه، مش على الـ server.",
        "الـ database بتدي المحتوى بس، ومش بتعرض شكل الصفحة.",
        "الـ firewall بيحمي الشبكة من المتسللين ومش بيعرض صفحات."
       ]
      },
      {
       "why": "الـ load على الـ server بيتحدد بعدد الـ hits في وحدة الزمن <bdi dir=\"ltr\">(Book 8.1, Concurrent Users)</bdi>.",
       "ow": [
        "الـ graphics الكتير بتزود وقت تحميل الصفحة، لكنها مش مقياس الـ load على الـ server.",
        "اللينكات اللي في الـ site map بنراجع وجودها وصحتها، مش الـ load.",
        "الـ browser versions بتهمنا في الـ compatibility testing.",
        null
       ]
      },
      {
       "why": "الـ gray box testing ينفع في الـ design المعقد وتحت ظروف الـ inter-operability <bdi dir=\"ltr\">(Book 8.3)</bdi>.",
       "ow": [
        "الـ black box testing بيختبر الموقع من بره من غير معرفة بالـ design.",
        null,
        "الـ white box testing بيشتغل على الكود الداخلي، والكتاب ادى حالة الـ inter-operability للـ gray box.",
        "الـ text testing بيراجع مستوى الجمهور والمصطلحات والدقة والـ spelling."
       ]
      },
      {
       "why": "لما الـ cookies تخزن statistical data، لازم نتأكد إن الـ totals بتتعد صح وإن الـ cookies معمول لها encryption <bdi dir=\"ltr\">(Book 8.1, Cookies)</bdi>.",
       "ow": [
        "الـ applet برنامج صغير بيتحط جوه application تاني.",
        "الـ hyperlinks بتودي المستخدم لصفحة تانية ومش بتخزن حاجة.",
        "الـ firewall بيتحكم في الدخول للشبكة ومش بيخزن إحصائيات الموقع.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ CGI scripts مش في قايمة الكتاب للي بيشتغل جوه الـ Web pages <bdi dir=\"ltr\">(Book 8.1)</bdi>، وهي بتشتغل على الـ Web server (دي معلومة عامة مش من الوحدة).",
       "ow": [
        "الـ applets بتشتغل جوه الـ Web pages فعلًا: برنامج صغير بيتحط جوه application تاني.",
        "الـ Java scripts بتشتغل جوه الـ Web pages وبتخليها interactive.",
        "الـ plug-ins بتشتغل جوه الـ Web pages كـ helper applications.",
        null
       ]
      },
      {
       "why": "الكتاب كاتب إن JavaScript والـ database interfaces والـ logging applications والـ dynamic page generators كلهم بيشتغلوا على الـ server side <bdi dir=\"ltr\">(Book 8.1)</bdi>.",
       "ow": [
        "الـ database interfaces بتشتغل على الـ server side فعلًا، بس مش لوحدها.",
        "الـ JavaScript الكتاب حاطه في الـ server side كمان، بس مش لوحده.",
        "الـ dynamic page generators في قايمة الـ server side برضه، جنب التلاتة التانيين.",
        "الـ logging applications بتشتغل على الـ server side، بس التلاتة التانيين كمان.",
        null
       ]
      },
      {
       "why": "موجودة في قايمة الـ software compatibility، مع الـ operating system versions والـ network software والـ concurrent applications والـ online services والـ firewalls <bdi dir=\"ltr\">(Book 8.4)</bdi>.",
       "ow": [
        null,
        "الـ connection types تبع قايمة الـ hardware، باسم <bdi dir=\"ltr\">Methodology in Connection</bdi>.",
        "الـ RAM في قايمة الـ hardware configurations، مع الـ CPU types والـ graphics cards."
       ]
      },
      {
       "why": "الـ Internet resources مش في قايمة أشكال الـ content في الكتاب، اللي هي text و graphics و sounds و movie clips و fields و advertisements <bdi dir=\"ltr\">(Book 8.1, Content)</bdi>.",
       "ow": [
        null,
        "الـ graphics هي البند التاني في قايمة أشكال الـ content.",
        "الـ sounds هي البند التالت في قايمة أشكال الـ content.",
        "الـ movie clips اللي ينفع تتحمل هي البند الرابع في القايمة."
       ]
      },
      {
       "why": "الـ configuration and compatibility testing بيختبر الموقع على تركيبات مختلفة من الـ software والـ hardware <bdi dir=\"ltr\">(Book 8.4)</bdi>.",
       "ow": [
        "الـ white box testing بيختبر الكود الداخلي زي الـ dynamic content والـ database-driven pages.",
        "الـ black box testing بيختبر الـ text والـ hyperlinks والـ graphics والـ forms من غير معرفة بالـ design.",
        "الـ gray box testing بيعزل الـ defects اللي سببها design أو implementation وحش.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "<b>مقاييس مربوطة بأهداف الموقع:</b><br>• <b>عدد الـ visits</b> للموقع.<br>• <b>عدد الـ clicks</b> اللي محتاجينها في الـ basic navigation، وكل ما قل كان أحسن.<br>• <b>متوسط الوقت</b> اللي العميل المحتمل بيقضيه في الموقع.<br>• <b>نجاح الزيارة</b>: العميل بيلاقي المعلومة المطلوبة ويعمل order بسهولة ولا لأ.<br><b>مقاييس الـ performance التقني:</b><br>• <b>عدد الـ hits في وحدة الزمن</b>، وده بيحدد الـ load على الـ server.<br>• <b>الـ Web server response time</b> والـ <b>database query response time</b>.<br>• <b>سرعة تحميل الصفحة</b> على سرعات مختلفة، والـ home page لازم تكون الأسرع.<br>• <b>عدد الـ concurrent users</b> اللي الموقع يقدر يخدمهم.<br><b>الأدوات:</b> الـ Web load testing tools والـ Web robot downloading tools بتجمع الأرقام دي.<br><b>مثال:</b> لو الزائر محتاج تسع clicks عشان يعمل order وأغلب الناس بتمشي، يبقى الموقع مش محقق الفايدة المطلوبة.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 8.1)</bdi>: قايمة الأهداف (الزيارات والـ clicks ومتوسط الوقت) ونقط الـ Performance والـ Concurrent Users."
      },
      {
       "ans": "الـ Web site عبارة عن <b>client/server application</b>، فالـ tester بيبص على أكتر من الصفحات نفسها. لازم نهتم بـ:<br>• <b>التفاعل بين الصفحات</b> المعمولة بـ scripting languages.<br>• <b>اتصالات الـ TCP/IP</b> اللي بتنقل الداتا بين الأجهزة.<br>• <b>الـ Internet connections</b> بسرعات مختلفة.<br>• <b>الـ firewalls</b> اللي ممكن تمنع جزء من الـ traffic.<br>• <b>التطبيقات اللي بتشتغل جوه الـ Web pages</b>: الـ applets والـ Java scripts والـ plug-ins.<br>• <b>التطبيقات اللي بتشتغل على الـ server side</b>: الـ JavaScript والـ database interfaces والـ logging applications والـ dynamic page generators.<br>ولازم كمان ناخد بالنا من <b>الفرق بين الـ versions</b> بتاعة الـ servers والـ browsers والـ platforms، وسرعات الاتصال، والـ technologies اللي بتتغير بسرعة، وتعدد الـ standards والـ protocols.<br><b>مثال:</b> صفحة order ممكن تشتغل على شبكة سريعة و browser جديد، وتقع مع عميل عنده نت بطيء أو browser قديم أو firewall شديد. كل الحالات دي لازم تتختبر.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 8.1)</bdi>: الست نقط المرقمة، ومعاهم الفروق بين الـ versions والسرعات والـ standards."
      },
      {
       "ans": "الـ <b>site map</b> بيعرض كل صفحات الموقع، فالمستخدم الخبير بيروح لهدفه على طول والجديد بيعرف كل حاجة فين. الـ tester بيقارن الـ map بالموقع الحقيقي ويراجع:<br>• <b>مناسب</b>: الـ site map واضح ومناسب؟<br>• <b>لينكات حقيقية</b>: كل لينك على الـ map موجود فعلًا؟<br>• <b>كامل</b>: فيه لينكات في الموقع ناقصة من الـ map؟<br>• <b>الـ navigation bar موجود</b> في كل صفحة؟<br>• <b>الـ navigation bar ثابت الشكل</b> في الموقع كله؟<br>• <b>اللينكات شغالة</b> في كل صفحة ومترتبة بشكل سهل الفهم؟<br><b>الطريقة:</b> ندوس على كل لينك في الـ map ونتأكد إنه بيفتح الصفحة الصح ومفيش broken link. وبعدها نمسك صفحات الموقع واحدة واحدة ونلاقيها على الـ map.<br><b>مثال:</b> في الـ site map بتاع Apple، اختيار موضوع تحت <bdi dir=\"ltr\">About Apple</bdi> لازم يفتح الصفحة دي بالظبط.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 8.1, Site Map or Navigational Mapping)</bdi>: الست أسئلة من (a) لـ (f)."
      },
      {
       "ans": "الـ patterns والألوان الفاقعة والصور <b>بتشتت انتباه المستخدم</b> عن المحتوى وممكن تخلي الكلام صعب القراية. الحل:<br>• <b>نستخدم background قليل أو من غيره</b>، والخلفية السادة الواحدة أضمن حاجة.<br>• لو لازم background، <b>نبعد عن الألوان الفاقعة</b> والـ patterns القوية.<br>• نخلي الـ bold والخطوط الكبيرة والـ blinking text <b>في أقل حد</b>.<br>• نستخدم الصورة بس لو <b>بتضيف قيمة</b> للصفحة، لأن الصور الكبيرة كمان بتستهلك bandwidth.<br>• نظبط الـ <b>wrap-around</b> للصور، عشان الكلام اللي بيشاور عليها يفضل جنبها.<br><b>طريقة الـ testing:</b> نفتح كل صفحة على browsers و colour depths وأحجام شاشات مختلفة، ونتأكد إن كل الكلام بيتقري بسهولة.<br><b>مثال:</b> في أشكال الكتاب، الصفحة اللي من غير background (شكل 8.3) سهلة القراية، واللي فيها لون background (شكل 8.4) صعبة.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 8.1)</bdi> النقط من 4 لـ 8: الـ background القليل ومفيش ألوان فاقعة."
      },
      {
       "ans": "الـ <b>cookies</b> نصوص صغيرة الـ browser بيخزنها على كمبيوتر المستخدم. ولأن المستخدم أو أي attacker على الجهاز يقدر يوصل للملف، هنعمل الآتي:<br>• <b>نعمل encryption للـ cookies</b>، عشان محدش يقراها أو يعدلها.<br>• <b>نراجع الـ totals</b>: نتأكد إن الـ statistical data بتتعد صح، من غير زيارة ناقصة أو محسوبة مرتين.<br>• <b>نتأكد إن الـ cookies شغالة</b>: بتتعمل وتتقري وتتحدث صح.<br>• <b>نعمل encryption لبيانات الـ login</b> كمان لو متخزنة.<br><b>طريقة الـ testing:</b> نزور الموقع عدد مرات معروف ونقارن العداد بيه. وبعدها نفتح ملف الـ cookie ونتأكد إنه مش مقروء، ونغيره بإيدينا ونتأكد إن الموقع بيرفضه.<br><b>مثال:</b> بعد 5 زيارات العداد لازم يقول 5. ولو مستخدم غيّر الـ cookie لـ 500، الموقع لازم مايقبلش القيمة.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 8.1, Cookies)</bdi>: نقطتين عليهم الدرجات، الـ encryption وإن الـ totals بتتعد صح. تجربة التعديل بالإيد تطبيق عليهم."
      },
      {
       "ans": "الـ spell checker بيراجع <b>الـ text العادي</b> بس في الصفحة. وممكن يفوته الكلام اللي جوه:<br>• <b>الـ graphics</b>، زي logo أو banner فيه كلام.<br>• <b>الـ scrolling marquees</b>.<br>• <b>الـ drop down lists</b>.<br>• <b>الـ forms</b>، زي الـ labels والزراير.<br>وكمان هو بيعرف الكلمات مش المعنى، فمش هيقدر يحكم على:<br>• <b>دقة</b> المعلومات والـ e-mails وأرقام التليفون والعناوين.<br>• <b>المصطلحات</b>، وهل الكلام مناسب لمستوى الجمهور.<br>• الـ copyright وتاريخه و<b>عناوين</b> الصفحات.<br>• كلمة مكتوبة صح بس <b>مش هي المقصودة</b>، زي form بدل from.<br>عشان كده الـ tester لازم <b>يراجع الكلام بنفسه manually</b>.<br><b>مثال:</b> صورة banner مكتوب فيها <bdi dir=\"ltr\">Big Discuont</bdi> هتعدي من الـ spell checker، لأنها بالنسبة له صورة مش text.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 8.2.1)</bdi>: الكلمات المهمة graphics و scrolling marquees و drop down lists و forms، وبعدها المراجعة الـ manual."
      },
      {
       "ans": "الـ <b>dynamic content</b> بيتغير حسب شروط زي وقت اليوم أو تفضيلات المستخدم أو تصرفاته. الـ developer يقدر يعمله بالطرق دي:<br>• <b>الـ client-side programming</b>: يكتب scripting language بسيطة زي <b>JavaScript</b> ويحطها جوه الـ HTML. بتشتغل في الـ browser.<br>• <b>الـ server side programming</b>: يحط البرنامج على <b>الـ server بتاع الموقع</b>. أغلب الـ dynamic content بيتعمل كده عشان الـ efficiency.<br>• <b>الـ database-driven pages</b>: الـ HTML بيدي layout بسيط، والصور والوصف والأسعار بتيجي من database زي MySQL أو Oracle.<br>• <b>الـ programmatically created pages</b>: الـ designer بيدخل الداتا ويعمل drag and drop في layout program، والـ HTML بيتولد لوحده.<br><b>الـ testing:</b> ده شغل white box. في كود الـ server الـ tester محتاج access على الـ Web server، ويتأكد إن النتيجة زي ما الـ designer متوقع.<br><b>مثال:</b> صفحة بتقول <bdi dir=\"ltr\">Good morning</bdi> أو <bdi dir=\"ltr\">Good evening</bdi> حسب الوقت.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 8.3)</bdi> نقط الـ white box من 1 لـ 3: أساس الإجابة هو الفرق بين client-side و server side programming."
      },
      {
       "ans": "التلات استراتيجيات بيفرقوا في <b>الـ tester عارف قد إيه</b> و<b>بيدور على إيه</b>:<br>• <b>الـ black box</b>: مفيش معرفة بالـ logic أو الـ design أو الكود. بيختبر الـ text والـ hyperlinks والـ graphics والـ forms من ناحية المستخدم.<br>• <b>الـ white box</b>: معرفة كاملة بالشغل الداخلي والكود. بيختبر الـ dynamic content والـ database-driven pages والـ load على الـ server والـ security.<br>• <b>الـ gray box</b>: فهم للموقع يكفي عشان نعمل test cases و test data. هدفه يعزل الـ defects اللي سببها <b>design أو implementation وحش</b>.<br>الـ gray box كمان بينفع في الـ design المعقد وتحت ظروف الـ <b>inter-operability</b>، وبيلاقي مشاكل التانيين مش بيوصلوا لها. حدوده: مش بيغطي الـ context specific errors.<br><b>مثال</b> (form بيبعت مقالات للمستخدم): إدخال e-mails صح وغلط هو جزء الـ black box. وتحليل إزاي الـ JavaScript بيكتشف الـ e-mail الغلط ويمنع الإرسال هو جزء الـ white box. والاتنين مع بعض gray box testing.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 8.2)</bdi> و <bdi dir=\"ltr\">(Book 8.3)</bdi>: المعرفة المطلوبة والهدف والاستخدام ومثال الـ e-mail form."
      },
      {
       "ans": "الـ <b>test case</b> هو مجموعة inputs وخطوات و<b>expected result</b> بتختبر جزء واحد من الموقع. أهميته إنه:<br>• <b>بيوضح الهدف</b>: الـ tester بيقارن النتيجة الفعلية بالمتوقعة ويشوف أي فرق.<br>• <b>بيدي coverage</b>: الجوانب الـ functional والـ structural بتتختبر ومفيش حاجة بتتنسي.<br>• <b>بيستهدف الـ risks</b>: في الـ gray box بنربط الـ threats بالـ parameters ونكتب لها test cases.<br>• <b>بيتكرر</b> بعد كل تغيير، manually أو بـ tools.<br>• <b>بيدي metrics</b>: النتايج بتتكتب في report وتتوثق.<br><b>أمثلة:</b><br>• رقم موبايل من 10 أرقام يتقبل، ومن 9 أرقام يترفض.<br>• مستخدم anonymous يحاول يحول فلوس، والموقع لازم يرفض. في الـ case study بتاعة الوحدة، الـ test case ده كشف bug خطير.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 8.3)</bdi> خطوات الـ gray box من 4 لـ 7 والـ case study، و <bdi dir=\"ltr\">(Book 8.1, Data Verification)</bdi>. تعريف الـ test case معلومة عامة مش من الوحدة."
      },
      {
       "ans": "<b>أيوه، لسه محتاجين testing</b>، لأن الشغل على Windows XP بيثبت <b>environment واحدة</b> بس، والزوار بيستخدموا حاجات كتير. الـ configuration and compatibility testing بيراجع الباقي:<br>• <b>الـ operating systems</b>: زي Vista و Linux و Mac. فيه fonts و plug-ins موجودة على system واحد بس.<br>• <b>الـ browsers</b>: زي Internet Explorer و Netscape و Mozilla و Chrome بيعرضوا نفس الصفحة بشكل مختلف. والـ versions القديمة ممكن ماتدعمش SSL كويس.<br>• <b>العرض</b>: الـ resolutions والـ colour depths وأحجام الخطوط.<br>• <b>الـ hardware</b>: الـ CPU والـ RAM والـ graphics cards والـ printers.<br>• <b>سرعة الاتصال</b>: الـ modem مقابل الخطوط السريعة.<br>ومحتاجين كمان أنواع تانية زي الـ security، والـ load مع concurrent users كتير، وإعادة الـ testing بعد تحديث المحتوى.<br>ولأننا مش هنقدر نختبر كل حاجة، نحدد الأول <b>مجموعة العملاء الأساسية</b>، وبعدها نختار الـ browsers والـ operating systems اللي بيستخدموها.<br><b>مثال:</b> صورة 600x800 ممكن تبان حلوة على MAC ومش حلوة على IBM.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 8.4)</bdi> و <bdi dir=\"ltr\">(Book 8.1)</bdi>: نجاح platform واحدة مش دليل على الباقي."
      },
      {
       "ans": "الـ Web site معمول <b>للمستخدمين بتوعه</b>، فالـ tester لازم يختبره بالشكل اللي هما هيشوفوه. الجمهور هو اللي بيحدد:<br>• <b>الـ browsers والـ operating systems</b> اللي هنختبر عليها: نعرف مجموعة العملاء الأساسية، وبعدها نختار اللي بيستخدموه.<br>• <b>سرعة الاتصال</b>: المستخدمين جوه المؤسسة غالبًا عندهم سرعة عالية و browsers متشابهة. ومستخدمين الـ Internet عندهم تنوع كبير في الاتنين.<br>• <b>الـ text</b>: مستوى الجمهور والمصطلحات وعمق المحتوى.<br>• <b>سهولة الاستخدام</b>: المستخدم الجديد محتاج instructions و site map، والموقع لازم يناسب ذوي الإعاقة والمكفوفين.<br>• <b>الـ load</b>: كام مستخدم هيدخل في نفس الوقت.<br>من غير ده، المجهود بيضيع على platforms محدش بيستخدمها، والمستخدمين الحقيقيين هما اللي بيقابلوا الـ bugs.<br><b>مثال:</b> موقع داخلي لشركة ممكن يتختبر أساسًا على الـ browser الواحد بتاعها. وموقع نتايج الامتحانات لازم يتختبر على browsers كتير ونت بطيء وآلاف الطلبة مع بعض.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 8.4)</bdi> و <bdi dir=\"ltr\">(Book 8.2.1)</bdi> وآخر <bdi dir=\"ltr\">(Book 8.1)</bdi>: الـ user group بيحدد الـ browsers والـ OS، ومستوى الجمهور بيحدد الـ text."
      },
      {
       "ans": "في الـ <b>black box testing</b> الـ tester بيستخدم الموقع زي أي زائر، من غير معرفة بالـ logic أو الـ design أو الكود.<br>• <b>الـ text</b>: نراجع مستوى الجمهور والمصطلحات والدقة والـ spelling والـ punctuation، وبيانات الاتصال والـ copyright وعناوين الصفحات. ونراجع manually الكلام اللي في الـ graphics والـ lists والـ forms لأن الـ spell checker بيفوته.<br>• <b>الـ hyperlinks</b>: كل لينك بيفتح المكان الصح. اللينكات باينة وتحتها خط، ومؤشر الماوس بيتحول لإيد.<br>• <b>الـ graphics</b>: كل الصور بتحمل وتظهر. والـ text بيلف صح حواليها لما نغير حجم شباك الـ browser. والصور الكتير بتبطأ الصفحة.<br>• <b>الـ forms</b>: الـ text boxes والـ list boxes والـ fields بتقبل الداتا الصح، وزرار الـ submit شغال، والمستخدم بياخد الرد المتوقع.<br><b>مثال:</b> في الـ sign up form بتاع Google، ندخل الاسم الأول والأخير والـ login name والـ password ونعمل submit، ونتأكد إن بيانات الـ login وصلت.",
       "why": "موجودة من <bdi dir=\"ltr\">(Book 8.2.1)</bdi> لـ <bdi dir=\"ltr\">(Book 8.2.4)</bdi>: اتنين أو تلات مراجعات لكل عنصر من الأربعة."
      },
      {
       "ans": "المؤسسة استخدمت <b>high-level security risk analysis</b> وبعده <b>systematic white box testing</b>.<br>• <b>الخطوة 1، الـ risk analysis</b>: وضح إن فيه risk وقت تنفيذ الـ transaction، بين الـ payments interface والـ Web site، وهو الـ fake transactions.<br>• <b>الخطوة 2، الـ interface diagrams</b>: حددوا كل الـ module interfaces بتاعة الـ payments interface.<br>• <b>الخطوة 3، الـ trust relationship boundaries</b>: رسموا بيها التفاعل بين الـ modules.<br>• <b>الخطوة 4، الـ data flows</b>: رسموا حركة الداتا بين الـ modules.<br>• <b>الخطوة 5، الـ test cases</b>: طلعوها من المعلومات دي. واحد منهم كان بيشوف هل <b>anonymous user</b> يقدر يعمل transaction.<br><b>الـ bug اللي لقوه:</b> الـ system كان بيسمح للـ anonymous users يعملوا transactions، لأن فيه path مش بيعمل validation للـ user inputs. وتحويل تجريبي من حساب خارجي invalid لحساب الـ merchant نجح، وده أكد الـ bug.<br><b>الخلاصة:</b> الـ white box testing للـ modules المهمة بيكشف بسرعة أخطاء الـ design والـ implementation.",
       "why": "موجودة في الـ case study بتاعة الوحدة 8 بعد <bdi dir=\"ltr\">(Book 8.4)</bdi>: الـ risk analysis وبعده الـ interface diagrams والـ trust boundaries والـ data flow و test case الـ anonymous user."
      },
      {
       "ans": "الـ attacker استغل نقطتين ضعف في الموقع:<br>• <b>الأولى، مفيش input validation</b>: في path معين الـ system ماكانش بيراجع الـ user inputs، فماكانش بيعرف مين اللي بيعمل الـ transaction. فأي <b>anonymous user</b> كان يقدر يبعت تحويل من <b>unauthenticated channel</b>، وحتى التحويل من حساب خارجي invalid كان بيكمل.<br>• <b>التانية، weak authentication channel</b> في الـ payment customer service component: الـ attacker كان يقدر يدخل على حسابات الـ merchant على طول.<br><b>عمل بيها إيه:</b> بالـ access ده عمل transactions من حساب الـ merchant لحساب <b>non-merchant</b>، ففلوس العملاء كانت بتتحول بره.<br><b>الضرر:</b> خسارة فلوس للعملاء، وضياع مصداقية وسمعة الـ merchant.<br><b>الحل:</b> نطلب authentication لكل transaction، ونعمل validation لكل الـ inputs وأرقام الحسابات على الـ server، ونعيد الـ tests.",
       "why": "موجودة في الـ case study بتاعة الوحدة 8 بعد <bdi dir=\"ltr\">(Book 8.4)</bdi>: الـ path من غير validation وبعده الـ authentication الضعيف وبعده تحويل الفلوس. الحل إضافة مننا مش من الحالة."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "أي خانة العميل بيملاها هي input، يعني <b>كل واحدة تنفع black box test case</b>: ندخل قيمة ونشوف الرد من غير ما نبص على الكود.<br>• الـ <b>user name / customer ID</b>: صح، غلط، فاضي.<br>• الـ <b>password أو الـ PIN</b>: صح يدخل، غلط يترفض، غلط كذا مرة يتقفل.<br>• <b>رقم حساب المستلم</b>: صحيح، قصير، فيه حروف، حساب مش موجود.<br>• <b>المبلغ</b>: عادي، 0، سالب، حروف، قد الرصيد، أكتر من الرصيد، أعلى من الحد اليومي بشوية.<br>• <b>رقم الكارت وتاريخ الانتهاء والـ CVV</b>: صحيح، كارت منتهي، رقم ناقص.<br>• الـ <b>OTP</b>: صح، غلط، منتهي.<br>• <b>تاريخ التحويل</b>: النهارده، وتاريخ فات.<br>استخدم الـ <b>equivalence partitioning</b> والـ <b>boundary values</b>. أما البنك بيشفّر ويخزّن البيانات إزاي، فده محتاج نشوف من جوه، يعني white box.",
       "why": "الكتاب كاتب الـ task من غير إجابة (في <bdi dir=\"ltr\">Unit 8, 8.2</bdi> بعد فورم Google). القايمة من عندنا على أساس الـ black box testing للـ forms."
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
       "why": "الـ automation بيحول manual process موجودة لـ automatic، ومحتاج test cases كاملة بنتايج متوقعة يبدأ منها <bdi dir=\"ltr\">(Book 9, Introduction and 9.1)</bdi>.",
       "ow": [
        null,
        "من غير manual process محددة و test cases بتاعتها، مفيش حاجة نعملها automation."
       ]
      },
      {
       "why": "الجملة غلط: تحسين الـ accuracy من الفوايد المكتوبة، لأن الـ automated tests بتكرر نفس الخطوات بالظبط وبتسجل نتايج مفصلة <bdi dir=\"ltr\">(Book 9.1)</bdi>.",
       "ow": [
        "اللي بيغلط في الشغل الممل المتكرر هو الـ manual tester حتى لو مركز، مش الـ automated test.",
        null
       ]
      },
      {
       "why": "الـ gorilla testing موصى بيه جدًا للـ gaming software، لأن طفل ممكن يدوس على الزراير عشوائي <bdi dir=\"ltr\">(Book 9.2.1)</bdi>.",
       "ow": [
        null,
        "الكتاب موصي بيه للألعاب بالاسم، وكمان للمستخدمين اللي مايعرفوش الـ software."
       ]
      },
      {
       "why": "الجملة غلط: أول نقطة قبل التخطيط للـ beta test إن مهم نحدد مين هيعمله، فلازم نحدد نوع الـ beta tester المطلوب <bdi dir=\"ltr\">(Book 9.3.2)</bdi>.",
       "ow": [
        "الـ beta tester اللي مهتم بالـ low level operation بس مش هيبلغ عن الـ usability bugs اللي عايزين نلاقيها.",
        null
       ]
      },
      {
       "why": "بالـ smart monkey testing ممكن نأكد مشاريع testing ضخمة ونستخدم testing tools مختلفة <bdi dir=\"ltr\">(Book 9.2.2)</bdi>.",
       "ow": [
        null,
        "لو غلط يبقى الكلام أقرب للـ dumb monkey testing، اللي هو أقل مستوى ومن غير تخطيط."
       ]
      },
      {
       "why": "الجملة غلط: الكتاب بيعرّف الـ random testing إنه نوع من الـ functional testing، بنستخدمه لما المشكلة معقدة ومش هنقدر نختبر كل الـ combinations <bdi dir=\"ltr\">(Book 9.2)</bdi>.",
       "ow": [
        "الجملة دي عكس أول سطر في سكشن الـ random testing.",
        null
       ]
      },
      {
       "why": "الجملة غلط: ده تعريف الـ <b>drivers</b>. الـ stubs بتستقبل أو تعيد إرسال الداتا اللي الـ software بيبعتها <bdi dir=\"ltr\">(Book 9.1.1)</bdi>.",
       "ow": [
        "الكتاب قايل بالنص إن الـ stubs مش بتتحكم في الـ software ولا بتشغله.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ automation testing عملية بتتنفذ باستخدام software ومن غير تدخل يدوي <bdi dir=\"ltr\">(Book 9, Introduction)</bdi>.",
       "ow": [
        "الـ manual testing بيعمله بني آدم خطوة بخطوة.",
        null,
        "في الـ bug bash ناس من كل الأدوار بيدوروا على bugs في جزء معين من المنتج.",
        "الـ beta testing بيعمله عملاء مختارين بيستخدموا المنتج في الواقع."
       ]
      },
      {
       "why": "من الأربعة دول، الـ software testing بس هو اللي ممكن يتنفذ بـ automatic test program: في الـ automated testing كل الـ tests بتتعمل جوه الـ test program <bdi dir=\"ltr\">(Book 9, Introduction)</bdi>.",
       "ow": [
        "الـ bug bash معتمد على الفريق كله بيدور على bugs مع بعض.",
        "الـ beta testing معتمد على عملاء حقيقيين بيستخدموا المنتج.",
        "الـ test sharing معناه إن الـ testers يبدلوا مهام الـ testing مع بعض.",
        null
       ]
      },
      {
       "why": "الـ beta testing طريقة external: عملاء مختارين بيستخدموا الـ software في الواقع <bdi dir=\"ltr\">(Book 9.3.2)</bdi>.",
       "ow": [
        null,
        "الـ internal method لاكتشاف الـ bugs هي الـ test sharing.",
        "الـ random testing بيستخدم inputs عشوائية زي الـ gorilla والـ monkey testing.",
        "الـ white box testing محتاج معرفة بالكود، والعملاء ماعندهمش المعرفة دي."
       ]
      },
      {
       "why": "الـ semi-smart monkey testing بيعمله ناس عندهم basic knowledge في الـ testing، وبينجح أكتر في مجموعات صغيرة <bdi dir=\"ltr\">(Book 9.2.2)</bdi>.",
       "ow": [
        "الـ dumb monkey testing يقدر يعمله أي حد معرفته بالـ testing محدودة أو مش موجودة.",
        "الـ smart monkey testing هو النوع المتقدم اللي الـ testers بيستخدموه في الـ stress والـ load testing.",
        null,
        "الـ adaptive random testing مجموعة algorithms بتوزع الـ test cases بالتساوي على الـ input domain."
       ]
      },
      {
       "why": "الـ gorilla testing بيدوس على الزراير عشوائي عشان يتأكد إن البرنامج بيستحمل الـ input الغلط، وده هو الـ defensive programming <bdi dir=\"ltr\">(Book 9.2.1)</bdi>.",
       "ow": [
        "الـ regression testing بيتأكد إن التغيير ماكسرش حاجة كانت شغالة.",
        "الـ load testing بيوصل الشغل لحدود مواصفات الـ system.",
        "الـ beta testing بيخلي عملاء مختارين يأكدوا إن المنتج جاهز.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ performance testing بيحدد سرعة أو كفاءة الـ software، مثلًا بقياس الـ response time <bdi dir=\"ltr\">(Book 9.1)</bdi>.",
       "ow": [
        null,
        "الـ load testing جزء من الـ performance testing: بيقرب الشغل من حدود المواصفات.",
        "الـ stress testing بيشوف الأداء ثابت ولا لأ في ظروف قاسية وصعبة.",
        "الـ exception testing أو الـ negative testing بيتأكد إن الـ methods بتتعامل مع الـ exceptions."
       ]
      },
      {
       "why": "الـ stress and load tools بتختبر الظروف القصوى زي أكبر عدد concurrent users أو transactions <bdi dir=\"ltr\">(Book 9.1.1)</bdi>.",
       "ow": [
        null,
        "الـ stubs بتستقبل أو تعيد إرسال الداتا اللي الـ software بيبعتها، مثلًا بدل الـ printer.",
        "الـ drivers بتتحكم في الـ software وتشغله، زي الـ batch file.",
        "الـ viewers والـ monitors بتوري تفاصيل التشغيل اللي في العادي مش باينة."
       ]
      },
      {
       "why": "الـ viewer أو الـ monitor، زي الـ code coverage analyzer والـ communications analyzer، بيوري داتا المستخدم العادي مايشوفهاش <bdi dir=\"ltr\">(Book 9.1.1)</bdi>.",
       "ow": [
        "الـ stubs بتاخد مكان الأجهزة الخارجية وبتستقبل داتا الـ software.",
        "الـ drivers بتبعت keystrokes أو commands عشان تشغل الـ software، ومش بتعرض اللي جواه.",
        null,
        "الـ interference injector بيغير الـ resources عشوائي عشان يضايق الـ software."
       ]
      },
      {
       "why": "الـ bug bash جزء من الـ test management program: الـ developers والـ testers والـ managers وغيرهم بيدوروا على bugs في جزء معين <bdi dir=\"ltr\">(Book 9.3)</bdi>.",
       "ow": [
        null,
        "الـ noise generator أداة testing شبه الـ stress tools بس عشوائية أكتر.",
        "الـ interference injector من نفس فئة الأدوات العشوائية مع الـ noise generator.",
        "الـ driver بيتحكم في الـ software اللي بيتختبر ويشغله."
       ]
      },
      {
       "why": "الـ dumb monkey testing هو المستوى الأول والأقل، من غير تخطيط ومن غير معرفة بالـ testing <bdi dir=\"ltr\">(Book 9.2.2)</bdi>.",
       "ow": [
        "الـ semi-smart monkey testing هو المرحلة اللي بعد الـ dumb monkey ومحتاج basic knowledge في الـ testing.",
        null,
        "الـ gorilla testing تقنية random منفصلة بتتأكد من الـ defensive programming.",
        "الـ smart monkey testing هو النوع التالت والأقوى، مفيد في الـ stress والـ load testing بس غالي."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الـ <b>load testing</b> بيزود الشغل على الـ system واحدة واحدة لحد ما <b>يقرب من حدود مواصفاته</b>، ونشوف بيتصرف إزاي. وهو جزء من الـ <b>performance testing</b> الأوسع.<br><b>بيتعمل فين:</b><br>• في <b>المعمل</b> تحت ظروف متحكم فيها، عشان نقارن أنظمة أو نقيس system واحد بدقة.<br>• في <b>الواقع</b>، عشان ناخد فكرة عن الأداء في الاستخدام الحقيقي.<br><b>أمثلة:</b><br>• نبعت مهام كتير للـ printer في نفس الوقت.<br>• نحمّل server بكمية كبيرة من الـ e-mail traffic.<br>• نشغل applications كتير على server واحد.<br><b>ليه automation:</b> الـ tester مش هيعرف يجمع آلاف المستخدمين الحقيقيين، بس الـ tool تقدر تقلدهم، زي Load Runner من HP.<br><b>الفرق عن الـ stress testing:</b> الـ load بيقرب من الحدود المحددة، والـ stress بيستخدم ظروف قاسية بتعدي الحدود العادية.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 9.1)</bdi> النقطة 6: التعريف والمعمل والواقع والتلات أمثلة."
      },
      {
       "ans": "الـ <b>beta testing</b> طريقة <b>external</b> في الـ testing. بعد ما المنتج يخلص، مجموعة عملاء مختارة بتستخدمه في ظروف حقيقية وبتبلغ عن الـ bugs، عشان نتأكد إنه جاهز.<br><b>حاجات نحددها قبل الـ beta test:</b><br>• <b>مين هيعمله</b>: نختار نوع الـ tester المناسب للـ bugs اللي بندور عليها.<br>• <b>هل بيستخدموه فعلًا؟</b> لو مفيش bugs اتبلغت، ممكن يكون المنتج أصلًا ماستخدموهوش كفاية.<br>• <b>الـ compatibility والـ configuration bugs</b>: المشاركين لازم يمثلوا الـ target users لأن أجهزتهم مختلفة.<br>• <b>مش للـ functionality bugs</b>: بييجي في آخر الـ development، فالوقت الباقي للتصليح قليل.<br>• <b>حلول سريعة</b>: الفريق لازم يكون جاهز بـ quick fixes للـ bugs الخطيرة.<br><b>مثال:</b> شركة ادت برنامج تعديل صور جديد لـ 200 عميل بأجهزة مختلفة. شغال تمام في الشركة، بس كام عميل بلغوا إنه بيعمل crash مع graphics card معين.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 9.3.2)</bdi>: external وعملاء مختارين واستخدام حقيقي وفي آخر الـ development والخمس نقط."
      },
      {
       "ans": "الـ <b>regression testing</b> هو إننا نختبر تاني software اتختبر قبل كده، بعد تغيير زي feature جديدة أو bug fix أو patch أو configuration جديدة.<br><b>بيتأكد من حاجتين:</b><br>• الـ application <b>شغال زي المواصفات</b> بعد التغيير.<br>• التغيير <b>ماعملش bugs جديدة</b> ولا ضر functions كانت شغالة.<br><b>ليه automation:</b> نفس الـ tests بتتكرر بعد كل تغيير، وده ممل ومعرض للغلط بالإيد. الـ automated tests بتتعاد من غير تكلفة زيادة وحتى بالليل. الأدوات: SilkTest من Borland و QuickTest Professional من HP.<br><b>أهميته بتزيد</b> في الطرق اللي فيها تغييرات صغيرة ومتكررة حسب رأي المستخدم، لأن كل تغيير محتاج جولة جديدة.<br><b>مثال:</b> موقع بيع ضاف الدفع بالـ wallet. الـ tester بيختبر الدفع الجديد، وبعده يعيد الـ tests القديمة للـ login والـ cart والدفع بالكارت وإلغاء الـ order. لو الدفع بالكارت وقع، يبقى الـ regression testing كشف أثر جانبي للتغيير.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 9.1)</bdi> النقطة 2 وفي المقدمة: التعريف والحاجتين اللي بنتأكد منهم ومثال على تغيير."
      },
      {
       "ans": "الـ <b>macro</b> بيسجل حركات الـ keyboard والـ mouse ويعيدها، فهو نوع من الـ <b>driver tools</b>. وقت الـ testing هنراجع:<br>• <b>الـ playback صح</b>: بيعيد نفس الحركات المسجلة وبنفس الترتيب.<br>• <b>الـ verification</b>: الـ macro <b>مش بيراجع النتيجة لوحده</b>، فلازم إحنا نتأكد إن النتايج زي المتوقع.<br>• <b>سرعة الـ playback</b>: لو الـ application أبطأ من المتوقع، الـ macro هيدوس على الحاجة الغلط في الوقت الغلط. ولو الـ macro بطيء، الوقت بيضيع.<br>• <b>الانتظار</b>: الـ programmed macro المفروض يستنى <b>condition</b> مش وقت ثابت.<br>• <b>الـ loops والـ prompts</b>: بيكرر العدد الصح، ورسايله للـ tester واضحة.<br>• <b>الحدود</b>: مفيش variables ولا decision statements، فكل داتا مختلفة محتاجة test لوحدها.<br><b>مثال:</b> صفحة بتحمل عادة في 20 ثانية. نشغل الـ macro والصفحة بتاخد 30 ثانية، ونتأكد إنه مش بيدوس بدري.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 9.1.2)</bdi>: أهم مشكلتين إن مفيش verification وسرعة الـ playback، وبعدهم نقط الـ programmed macros."
      },
      {
       "ans": "الـ <b>monkey testing</b> تقنية random و <b>black-box</b>. أداة automated بتبعت mouse clicks و keystrokes عشوائية للـ application، زي قرد بيلعب في الـ keyboard، عشان نشوف هيقع ولا لأ. مفيش بني آدم يقدر يعمل كمية الـ input العشوائي دي، عشان كده بنستخدم أداة fully automated.<br><b>الأنواع:</b><br>• <b>الـ dumb monkey</b>: المستوى الأول والأقل. مش محتاج تخطيط ولا معرفة بالـ testing، ونتايجه سريعة.<br>• <b>الـ semi-smart monkey</b>: بيعمله ناس عندهم basic knowledge، في مجموعات صغيرة. بيفهم الـ requirements الأول وبيسجل الـ bugs.<br>• <b>الـ smart monkey</b>: الـ testers بيستخدموه في المشاريع الضخمة، ومفيد في الـ stress والـ load testing. بيتابع استخدام الـ system وبيلاقي memory و resource bugs، بس تطويره غالي جدًا.<br><b>مثال:</b> الأداة تدوس عشوائي في برنامج رسم طول الليل، والصبح الـ log يوري الحركات اللي قبل الـ crash.<br>هي تقنية مفيدة، بس مش الوحيدة اللي نعتمد عليها.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 9.2.2)</bdi>: الـ clicks والـ keystrokes العشوائية و black-box والتلات أنواع مع نقطة لكل نوع."
      },
      {
       "ans": "الأداة بتتحدد حسب نوع الـ software اللي بنختبره. اتنين مهمين هما الـ drivers والـ stubs.<br><b>الأداة 1، الـ drivers</b>: بتتحكم في الـ software اللي بيتختبر وتشغله.<br>• أمثلة: batch file أو Java أو Perl script أو الـ Windows Task Scheduler بيشغل test programs.<br>• كمبيوتر تاني ممكن ياخد مكان الـ keyboard والـ mouse ويبعت keystrokes لوحده. وده <b>non-invasive</b> لأن مفيش حاجة زيادة شغالة على الـ system اللي بيتختبر.<br><b>الأداة 2، الـ stubs</b>: بتستقبل أو تعيد إرسال الداتا اللي الـ software بيبعتها. و<b>مش</b> بتتحكم فيه.<br>• بنستخدمها لما الـ software بيكلم أجهزة خارجية، وبتخلينا نختبر من غير الـ hardware.<br>• مثال: نبدل الـ printer بكمبيوتر عليه stub software، فـ pixel واحد ناقص يتكشف بدقة.<br><b>الفرق:</b> الـ driver <b>بيدي input</b> للـ software، والـ stub <b>بياخد الـ output</b> بتاعه.<br>فيه أدوات تانية: الـ viewers and monitors والـ stress and load tools والـ interference injectors and noise generators والـ analysis tools.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 9.1.1)</bdi>: أي أداتين بتعريف ومثال لكل واحدة، والـ drivers والـ stubs أسهل اتنين نقارن بينهم."
      },
      {
       "ans": "الـ <b>functional testing</b> بيراجع الـ application <b>بيعمل إيه</b> مقابل الـ design specifications: لكل input، هل الـ output هو المكتوب في المواصفات؟<br><b>بيتعمل إزاي:</b><br>• الـ test engineers <b>بيحللوا الـ application</b> ومواصفاته.<br>• بيعملوا <b>test plan كاملة</b> بتغطي كل الـ functional areas والـ features.<br>• الـ plan فيها <b>test cases</b> بتوضح كل feature هتتختبر إزاي.<br>• بننفذ الـ tests و<b>نقارن النتايج الفعلية</b> بالمتوقعة.<br>وده من الأنواع اللي ينفع تتعمل <b>automated</b>، زي SilkTest أو QuickTest Professional. والـ random testing كمان نوع من الـ functional testing.<br><b>مثال:</b> في تطبيق بنك، نحول 500 من حساب A (رصيده 2000) لحساب B (رصيده 100). المتوقع: A يبقى 1500 و B يبقى 600. وبعدها نجرب نحول أكتر من الرصيد، والمواصفات بتقول لازم يترفض.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 9.1)</bdi> النقطة 1: المواصفات والـ test plan اللي بتغطي كل الـ features والـ test cases ومثال."
      },
      {
       "ans": "الجملة صح: الـ performance testing مش بيسأل النتيجة صح ولا لأ، بيسأل الـ system بيطلعها <b>بسرعة قد إيه وبكفاءة قد إيه</b>.<br>• <b>قياسات quantitative</b> في المعمل بتقيس السرعة: الـ response time وعدد الـ instructions في الثانية.<br>• <b>صفات qualitative</b> بتتقيّم كمان: الـ reliability والـ scalability والـ interoperability.<br>• <b>بيأكد</b> إن الـ system محقق المواصفات اللي الشركة المصنعة قالتها.<br>• <b>بيقارن</b> جهازين أو برنامجين أو أكتر في السرعة والـ data transfer rate والـ bandwidth والـ efficiency والـ reliability.<br>• <b>بيحدد مكان الاختناق</b>: تصليح component واحد بطيء غالبًا بيحسن الـ system كله.<br>الـ load testing جزء منه، وغالبًا بيتعمل مع الـ stress testing.<br><b>مثال:</b> صفحة بحث بترجع نتايج صح، بس بتاخد 12 ثانية مع 500 مستخدم. الـ functional testing هينجحها، والـ performance testing هيسقطها ويوضح إن الـ database query هي النقطة البطيئة.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 9.1)</bdi> النقطة 5: القياسات الـ quantitative والـ qualitative والمقارنة وتحديد مكان الاختناق."
      },
      {
       "ans": "الـ software test automation بيشغل الـ test tools كـ <b>test suite بتدخل قليل أو من غير تدخل من الـ tester</b>: بيدور على الـ bugs ويحللها ويسجل النتايج. والنوعين هما:<br><b>النوع 1، الـ macro recording and playback</b>: النوع الأساسي.<br>• بيسجل حركات الـ keyboard والـ mouse أول مرة ويعيدها بعد كده، زي Macro Magic على Windows.<br>• بيشيل الكتابة والـ clicks المتكررة.<br>• مشاكله: <b>مفيش verification</b> للنتايج، و<b>سرعة الـ playback</b> صعب تمشي مع الـ software.<br><b>النوع 2، الـ programmed macros</b>: نوع أحسن.<br>• الـ tester بيكتب تعليمات بسيطة بدل ما يسجل حركات.<br>• بيستنى <b>condition</b> بدل وقت ثابت فبيوفر وقت، ويقدر يسأل الـ tester عن معلومات.<br>• حدوده: بيعمل loop وتكرار بس، و<b>مفيش variables ولا decision statements</b>، ومش بيراجع النتايج لوحده.<br><b>مثال:</b> صفحة بتحمل ببطء: الـ macro المسجل ممكن يدوس بدري، والـ programmed macro بيستنى لما الصفحة تظهر.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 9.1.2)</bdi>: الـ macro recording and playback وبعده الـ programmed macros، وميزة وحدود كل واحد."
      },
      {
       "ans": "الـ <b>defensive programming</b> معناه نتوقع الـ input الغلط اللي المستخدم ممكن يدخله، ونصمم البرنامج يستحمله. والـ <b>gorilla testing</b> بيتأكد إن ده شغال فعلًا: الـ tester بيدوس على الزراير <b>عشوائي</b> ويراقب الـ software.<br><b>بنقرا النتيجة إزاي:</b><br>• ظهر <b>dialog box</b> أو error message: الـ software اتعامل كويس مع الـ input الغلط.<br>• ماظهرش رسالة: <b>الـ error handling routines محتاجة تتحسن</b>.<br>• الـ system <b>هنّج</b>: ده major defect لازم يتصلح.<br>طريقة سهلة، وموصى بيها جدًا للـ <b>gaming software</b> وللـ interfaces اللي بيستخدمها ناس مايعرفوش الـ software.<br><b>مثال:</b> طفل صغير مش عارف اللعبة بيدوس على زراير كتير مع بعض. اللعبة لازم تتجاهل الزراير الغلط أو تطلع رسالة، ومتهنجش.<br>فيه أداة اسمها <b>Fuzz</b> بتعمل ده على تطبيقات Windows، بتبعت keyboard و mouse events عشوائية صح وغلط.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 9.2.1)</bdi>: تعريف الـ defensive programming والتلات نتايج المحتملة ومثال الطفل واللعبة."
      },
      {
       "ans": "الجملة صح لأن الشركة <b>مش هتقدر يكون عندها كل التركيبات</b> بتاعة الـ hardware والـ software اللي عند العملاء. وصعب نختبر عينة كاملة من الواقع في معمل.<br>• <b>بيئات حقيقية</b>: الـ beta testers بيشغلوا المنتج على أجهزتهم و printers و operating systems وبرامج تانية عندهم.<br>• <b>مستخدمين يمثلوا الواقع</b>: المشاركين لازم يتختاروا بحيث يمثلوا الـ <b>target users</b>، فالـ bugs اللي يلاقوها هي اللي العملاء هيقابلوها.<br>• <b>توقيت مناسب</b>: المنتج كامل، فينفع يتجرب في الاستخدام اليومي.<br><b>في المقابل</b>، الـ beta testing مش بنستخدمه عشان نلاقي functionality bugs، لأنه في آخر الـ development والوقت الباقي للتصليح قليل.<br><b>مثال:</b> برنامج نجح في كل الـ tests على 10 أجهزة في الشركة. وفي الـ beta test مع 300 عميل، ماعرفش يطبع على موديل printer قديم، وظهر الكلام مكسر على نسخة لغة معينة من الـ operating system.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 9.3.2)</bdi> النقطة 3، والنقطة 4 للمقابلة: صعب ناخد عينة من الواقع، والمشاركين بيمثلوا الـ target users."
      },
      {
       "ans": "الـ <b>driver</b> بياخد مكان المستخدم: بيشغل الـ software ويديله input وينفذ الـ tests لوحده.<br><b>أمثلة:</b><br>• <b>الـ batch file</b>: في MS-DOS الـ testers كانوا بيكتبوا أسماء الـ test programs في batch file، وهو يشغلهم ورا بعض.<br>• <b>الـ scripts والـ schedulers</b>: مكان الـ batch file بقى فيه Java أو Perl script، والـ Windows Task Scheduler بيشغل الـ tests في أي وقت.<br>• <b>الـ driver computer</b>: كمبيوتر تاني بياخد مكان الـ keyboard والـ mouse، ويولد الـ keystrokes وحركات الـ mouse. مفيد لما الـ test cases محتاجة داتا كتير.<br>• <b>الـ macro recorders</b> كمان نوع من الـ drivers.<br><b>الـ invasive والـ non-invasive:</b> الـ driver computer الخارجي <b>non-invasive</b>. والـ driver program على نفس الـ system <b>invasive</b>، وممكن مايبقاش test scenario مقبول. وكمان محتاج system بيعمل multitasking.<br><b>الفرق عن الـ stubs:</b> الـ drivers بتتحكم في الـ software، والـ stubs بتستقبل أو تعيد إرسال الداتا بتاعته بس.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 9.1.1, Drivers, Figure 9.2)</bdi>: الـ batch file والـ script والـ driver computer والفرق بين invasive و non-invasive."
      },
      {
       "ans": "الـ <b>bug bash</b> بيجمع ناس من كل الأدوار يدوروا على bugs في جزء محدد من المنتج. هناخد بالنا من:<br>• <b>النقطة 1، نشرك الفريق كله</b>: الـ designers والـ business analysts والـ testers والـ developers والـ release managers وحتى المديرين الكبار. العين الجديدة بتلاقي اللي الـ testing العادي فاته.<br>• <b>النقطة 2، ندي توجيه كويس</b>، لأن ناس كتير هتشوف الـ software لأول مرة:<br>• نجهز <b>test environment</b> مستقرة و login accounts منفصلة.<br>• نجهز <b>document</b> فيه الـ core scenarios وإزاي تتنفذ.<br>• نعمل <b>bug template</b>، عشان الوقت يروح في اكتشاف الـ bugs مش في تعلم الأداة.<br>• <b>النقطة 3، نختار الوقت صح</b>: مش بدري أوي، ولا متأخر لدرجة إن المشاكل الأساسية ماتتلحقش. أحسن وقت <b>آخر الـ milestone أو الـ cycle</b>.<br>وكمان <b>نحدد الجزء</b> اللي هيتختبر، ونستخدم الـ bugs كـ feedback في قرار الـ release.<br><b>مثال:</b> في آخر الـ milestone، 20 شخص يختبروا صفحة الـ checkout ساعتين بورقة scenarios واحدة.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 9.3.1)</bdi>: التلات نصايح: الفريق كله، والتوجيه بأجزاؤه التلاتة، والتوقيت في آخر الـ milestone."
      },
      {
       "ans": "اللعبة بتاخد <b>input مش متوقع</b> من لعيبة مختلفين، ومفيش tester هيكتب كل تركيبات الزراير والحركات والتوقيت. الـ random testing مناسب هنا لأن:<br>• <b>الـ test cases كتير</b>: بيشغل عدد ضخم منها بـ <b>failure detection effectiveness</b> عالية، خصوصًا في الـ GUI testing.<br>• <b>التكلفة قليلة</b>: النتايج مش مثالية بس كويسة بالنسبة للسعر.<br>• <b>مواقف مش متخططلها</b>: بيوصل لتتابعات الـ designers ماجتش في بالهم.<br>• <b>الـ gorilla testing</b>: زراير عشوائية زي طفل صغير بيلعب، عشان نتأكد إن اللعبة مش بتهنج.<br>• <b>الـ monkey testing</b>: أداة بتدوس وتكتب عشوائي لساعات وبتلاقي crashes و memory و resource bugs.<br><b>شروط النتيجة الكويسة:</b> algorithm صح، و inputs متوزعة بالتساوي على الـ input domain، و<b>log file فيه الـ seed value</b> عشان نعرف نعيد الـ failure.<br><b>مثال:</b> input عشوائي عمل pause واللاعب بينط وفتح الـ menu مرتين، فاللعبة هنجت. الـ seed بيخلي الـ developer يعيد نفس التتابع.",
       "why": "موجودة في <bdi dir=\"ltr\">(Book 9.2)</bdi> و <bdi dir=\"ltr\">(Book 9.2.1)</bdi> و <bdi dir=\"ltr\">(Book 9.2.2)</bdi>: حالات كتير بتكلفة قليلة واكتشاف عالي للـ failures، وبعدها الـ gorilla والـ monkey في الألعاب."
      },
      {
       "ans": "الـ <b>Infosys Test Automation Accelerator (ITAA)</b> هي الطريقة اللي Infosys استخدمتها عشان تعمل automation للـ application والـ test cases في الـ <b>regression testing</b> بتاع العميل.<br><b>اتطبقت إزاي:</b><br>• بعد QA process منظمة، Infosys اقترحت automation suite للـ regression testing.<br>• عملوا <b>proof of concept (POC)</b> يشوفوا الـ automation ينفع ولا لأ، وطلع إن استخدام ITAA بيوفر <b>من 20% لـ 30%</b>.<br>• بنوا الـ suite بالـ <b>Global Delivery Model</b>، ومعاهم testing professionals و automation experts، وخلصت في الوقت والميزانية.<br><b>فوايد العميل:</b><br>• وفر حوالي <b>54%</b> من الفلوس.<br>• طريقة <b>scalable</b> جدًا وسهلة الصيانة وبتوفر وقت.<br>• <b>وقت الإنتاج</b> قل.<br>• اكتشفوا <b>functional test scenarios جديدة</b> للـ regression.<br>• دعم <b>warranty لمدة 90 يوم</b> بعد التسليم.<br><b>الدرس:</b> نثبت الفكرة بـ POC صغير الأول، وبعدها نعمل automation للـ regression tests المتكررة لأنها أكتر حاجة الـ automation بيوفر فيها.",
       "why": "موجودة في الـ case study بتاعة الوحدة 9 بعد <bdi dir=\"ltr\">(Book 9.3.3)</bdi>: يعني إيه ITAA والـ POC بتوفير 20% لـ 30% والفوايد ومنها 54%. الحالة ماشرحتش ITAA شغال إزاي من جوه."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "<b>لأ.</b> الـ automation للي بيتكرر وليه expected result واضح، والـ manual للي محتاج حكم إنسان أو بيتعمل مرة.<br><b>ينفع automated</b><br>• تحويلات ببيانات كتير: صحيحة، صفر، أكتر من الرصيد، فوق الحد.<br>• مراجعة الرصيد: المبلغ يخرج من حساب ويوصل التاني مرة واحدة بالظبط.<br>• الـ login والـ password الغلط.<br>• الـ <b>regression</b> بعد كل تغيير.<br>• الـ <b>load والـ performance</b>: آلاف التحويلات في نفس الوقت.<br>• الـ negative tests: الرسالة أو الـ exception الصح تظهر.<br><b>لازم manual</b><br>• الـ usability: شاشة التحويل واضحة؟ الرسايل مفهومة؟<br>• الشكل والـ layout، وأول تجربة لـ feature جديدة.<br>• خطوات محتاجة شخص: OTP على الموبايل، إيصال مطبوع، موافقة موظف البنك.<br>• الـ features اللي لسه بتتغير كل أسبوع.<br><b>الخلاصة</b>: الـ automation بيساعد الـ tester ومش بياخد مكانه.",
       "why": "الكتاب كاتب الـ task من غير إجابة (في <bdi dir=\"ltr\">Unit 9, 9.1</bdi> عند Functional). الجزء الـ automated ماشي على حالات <bdi dir=\"ltr\">9.1</bdi>، والـ manual معلومات testing عامة."
      },
      {
       "ans": "الـ ROI بيقارن اللي الـ automation <b>بيوفره</b> باللي <b>بيكلفه</b>:<br><span class=\"ltr\"><b>ROI = (savings − investment) ÷ investment × 100%</b></span><br><b>الـ investment</b>: تراخيص الأدوات، التدريب، كتابة الـ scripts، وتحديثها.<br><b>الـ savings</b>: ساعات الـ manual testing اللي مش هتتكرر كل cycle، و bugs بتتكشف بدري.<br><b>مثال بأرقام من عندنا</b><br>• الأداة والـ scripts بـ 8,000.<br>• الـ cycle الواحدة: 1,000 بالإيد و200 automated، يعني بنوفر 800.<br>• نقطة التعادل: <bdi dir=\"ltr\">8,000 ÷ 800 = 10</bdi> cycles.<br>• بعد 25 cycle وفرنا 20,000، فالـ ROI:<span class=\"ltr\">(20,000 − 8,000) ÷ 8,000 = <b>150%</b></span>الخلاصة: بيكسّب مع الـ tests اللي بتتكرر كتير. والكتاب بيقول إن تكلفته عالية في الأول وعائده بييجي بعد سنتين لأربع سنين.",
       "why": "موجودة في الـ Unit 9 قبل <bdi dir=\"ltr\">9.1.1</bdi>. اللينك المطبوع في الكتاب متفتحش؛ الـ formula هي المعروفة للـ ROI والأرقام من عندنا."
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
       "why": "الـ waterfall والـ spiral ممكن يبقى فيهم كذا test phase، من أول مراجعة الـ product specification لحد الـ acceptance testing <bdi dir=\"ltr\">(Book 10.3)</bdi>.",
       "ow": [
        null,
        "اختيار False ينفع مع الـ code-and-fix model، اللي عادةً فيه phase واحدة بس: اختبر لحد ما يقولوا لك وقّف."
       ]
      },
      {
       "why": "الـ strategy ممكن تحدد نجاح أو فشل عملية الـ testing كلها، عشان كده لازم testers عندهم خبرة هم اللي يقرروها <bdi dir=\"ltr\">(Book 10.4)</bdi>.",
       "ow": [
        "اختيار True عكس كلام الكتاب: قرار الـ strategy صعب ومهم لأن نتيجة الـ testing متوقفة عليه.",
        null
       ]
      },
      {
       "why": "ده نص الـ IEEE 829 نفسه: الـ scope والـ approach والـ resources والـ schedule بتوع الـ testing activities <bdi dir=\"ltr\">(Book 10.2)</bdi>.",
       "ow": [
        null,
        "اختيار False غلط لأن الجملة منقولة من الـ standard بالنص، وبعدها الـ standard بيزود الـ items والـ features والـ tasks والـ personnel والـ risks."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الهدف الأساسي من الـ testing إننا نختبر الـ effectiveness والـ efficiency بتوع الـ software <bdi dir=\"ltr\">(Book 10.1)</bdi>.",
       "ow": [
        "الـ schedule فيه تواريخ تنفيذ الـ tests، مش صفة في الـ software بنقيسها بالـ testing.",
        "الـ severity بنرتب بيها الـ bugs في الـ metrics، مش هدف الـ testing.",
        null,
        "الـ documentation هي طريقة توصيل شغل الـ testing (الـ plans والـ cases والـ reports)، مش الحاجة اللي بنقيّمها."
       ]
      },
      {
       "why": "الطريقة المباشرة إنك تعمل software test plan كاملة وشاملة، فيها unit tests وintegration tests وsystem test <bdi dir=\"ltr\">(Book 10.3)</bdi>.",
       "ow": [
        "الـ bug report بيوصف مشكلة ظهرت وإحنا بنشغّل test case، يعني بييجي بعد الـ plan.",
        null,
        "الـ resource graph بيوضح بس مجهود الـ testing بيزيد إزاي خلال المشروع لحد قبل الـ release.",
        "الـ code-and-fix ده development model فيه test phase واحدة، وده عكس التخطيط الشامل."
       ]
      },
      {
       "why": "الـ test plan بتحدد الـ items والـ features اللي هتتختبر والـ approach والـ tasks <bdi dir=\"ltr\">(Book 10.2)</bdi>.",
       "ow": [
        "الـ bug database بتتابع كل bug من ساعة ما اتلقى لحد ما يتصلح، مش بتقول نختبر إزاي.",
        "الـ schedule بيقول الـ tests هتتنفذ إمتى، مش هنختبر إيه وإزاي.",
        "الـ metric بتقيس الشغل والنتايج، مش بتوصف الـ tests.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ testing schedule فيه كل تواريخ التنفيذ مربوطة بالـ schedule بتاع المشروع كله <bdi dir=\"ltr\">(Book 10.6)</bdi>.",
       "ow": [
        "الـ plan هي الـ document الأكبر (الـ scope والـ approach والـ resources والـ schedule)، والتواريخ جزء منها بس.",
        "الـ procedure فيها خطوات تشغيل الـ test cases، مش التواريخ.",
        null,
        "الـ design specification بتنظم اختبار module معين (الـ features والـ approach والـ pass/fail criteria)."
       ]
      },
      {
       "why": "الـ test design specification فيها identifiers وfeatures to be tested وapproach وtest case identification وpass/fail criteria <bdi dir=\"ltr\">(Book 11.1.2)</bdi>.",
       "ow": [
        null,
        "الـ identifiers مكانها هنا فعلاً، بس الـ equipment من الـ resource requirements بتاعة الـ test plan <bdi dir=\"ltr\">(Book 10.5)</bdi>.",
        "الـ tracking والـ proof of testing أسباب إننا نخطط للـ test cases، مش محتويات الـ test design.",
        "دي نص الإجابة بس: كل design لازم يكون له unique identifier كمان."
       ]
      },
      {
       "why": "الـ team بيبدأ بتحليل الـ development model وتحديد الـ testing المناسب، فالـ methodology بتيجي قبل الـ design والـ schedule والـ cases <bdi dir=\"ltr\">(Book 10.3)</bdi>.",
       "ow": [
        null,
        "الـ test design بييجي بعدين، لأنه بيفصّل الـ approach اللي الـ test plan حددته.",
        "الـ schedule محتاج الـ phases والـ strategy والـ resources يتحددوا الأول.",
        "الـ test cases شغل تفصيلي بييجي بعد الـ approach والـ design."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "همشي على <b>خطوات الـ test planning</b> من أول الـ goals لحد الـ metrics:<br>• الـ <b>Goals and scope</b>: أتفق مع الـ programmers هنختبر إيه (login صح، password غلط، قفل الحساب، الـ session timeout). والبنك محتاج quality standard عالي جدًا.<br>• الـ <b>Test phases</b>: unit tests لفحص الـ password، وبعدها integration tests مع الـ customer database، وبعدها system test، وكل phase ليها <b>entrance and exit criteria</b>.<br>• الـ <b>Strategy</b>: الشاشات manual، والـ logins المتكررة بـ automated tools.<br>• الـ <b>Resources</b>: testers وأجهزة وtest database وtools.<br>• الـ <b>Schedule</b>: تواريخ relative، مثلاً test pass 1 يبدأ لما الكود يكمل.<br>• الـ <b>Test cases</b>: input وconditions وexpected result. مثال: ID صح مع password غلط، المتوقع <bdi dir=\"ltr\">\"access denied\"</bdi>، وبعد 3 محاولات غلط (لو الـ specification قايلة كده) المتوقع <bdi dir=\"ltr\">\"account locked\"</bdi>.<br>• الـ <b>Bug reporting</b>: كل case فشلت تتسجل في database وتتصلح وتتختبر تاني.<br>• الـ <b>Metrics</b>: عدد الـ bugs في اليوم، واللي لسه مفتوح، وترتيبها بالـ severity.",
       "why": "الخطوات هي سيكشن 10.2 لحد 10.9، والدرجات على إنك تكتبهم بالترتيب وتطبق كل خطوة على الـ login."
      },
      {
       "ans": "تخطيط الـ resources معناه إنك تكتب <b>كل حاجة ممكن نحتاجها</b> طول فترة الـ testing. وهم <b>6 حاجات</b>:<br>• الـ <b>People</b>: العدد والخبرة والتخصص، وfull-time ولا part-time ولا contract.<br>• الـ <b>Equipment</b>: كمبيوترات وtest hardware وطابعات وtools.<br>• الـ <b>Office and lab space</b>: المكان والمساحة والترتيب.<br>• الـ <b>Software</b>: word processors وdatabases وcustom tools، هنشتري إيه وهنكتب إيه.<br>• الـ <b>Outsource companies</b>: هنستعين بيهم ولا لأ، وهنختارهم على أساس إيه، وهيتكلفوا كام.<br>• الـ <b>Miscellaneous supplies</b>: disks وتليفونات وكتب مرجعية ومواد تدريب. الاحتياجات دي بتختلف حسب <b>المشروع والـ team والشركة</b>، ولازم تتحدد بدري لأن صعب أو مستحيل تجيب resources في آخر المشروع.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 10.5)</bdi>: الـ 6 حاجات مع مثال لكل واحدة، وليه بنخططهم بدري."
      },
      {
       "ans": "الـ <b>test case</b> هي document بتوصف الـ <b>data inputs</b> والـ <b>operating conditions</b> اللي محتاجينها عشان نشغّل test، ومعاهم الـ <b>expected results</b>. وهي قلب الـ plan لأن الـ plan بتتنفذ من خلالها:<br>• بتقول للـ tester <b>يشغّل إيه بالظبط</b>.<br>• بتدي <b>حكم واضح</b>: نقارن الـ actual results بالـ expected. لو متطابقين يبقى <b>pass</b>، ولو فيه أي اختلاف يبقى فيه error محتمل والحالة <b>fail</b>.<br>• منها بتطلع الـ <b>bug reports</b>، من الـ cases اللي فشلت.<br>• ممكن <b>تتكرر</b> بعد التصليح عشان نتأكد إن الـ bug راح.<br>• ينفع تتعد، فبتبين الـ <b>progress</b> بتاع الـ testing. <br>مثال (من Table 10.3): شغّل الـ script اللي اسمه voip1.txt على Linux، والمتوقع إنه يشتغل بنجاح والصوت يبقى كويس في التليفونين. لو ده ماحصلش تبقى الـ case fail.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 10.7)</bdi>: التعريف (inputs وconditions وexpected results) ومقارنة الـ pass/fail عليهم أغلب الدرجات."
      },
      {
       "ans": "هستخدم <b>test metrics and statistics</b> متخطط لها من الأول: الـ test plan بتحدد <b>هنجمع معلومات إيه، وهناخد بيها قرارات إيه، ومين اللي هيجمعها</b>. والـ metrics هي:<br>• عدد الـ <b>bugs اللي بتتلقى كل يوم</b> خلال المشروع (المفروض يقل قبل الـ release).<br>• عدد الـ <b>bugs اللي لسه محتاجة تصليح</b>.<br>• ترتيب الـ bugs الحالية <b>حسب الـ severity</b>.<br>• عدد الـ <b>bugs لكل tester</b>.<br>• عدد الـ <b>bugs في كل feature أو area</b> عشان نعرف الـ modules الضعيفة. الطريقة: نسجل نتيجة كل test case (pass/fail) وكل bug في <b>database</b> وندرس الـ trend. وكمان نقارن الـ bugs اللي الـ testing لقاها باللي لقاها العميل بعد الـ release: كل ما اللي هرب أقل يبقى الـ testing فعال أكتر (دي معلومة عامة). الـ metrics بتبين الـ progress، وبتساعد <b>نحط goals ونتوقع</b>، وبتدي <b>feedback</b> يحسّن الـ testing process.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 10.9)</bdi>: أمثلة الـ metrics الخمسة وفايدتها، ومقارنة الـ bugs اللي هربت إضافة."
      },
      {
       "ans": "الـ HP Quality Center إدّى Trooper <b>platform واحدة standardized وcentralized للـ test management</b> في كل العالم، بدل خليط tools <b>مختلفة عن بعضها</b>. وساعدهم في الآتي:<br>• كل الـ tests اتجمعت في <b>reusable sets</b>، فقل الـ <b>turn-around time</b> بتاع الـ set-top boxes الجديدة.<br>• الـ testing بقى centralized وفعال، فالـ <b>productivity زادت</b>.<br>• تقارير الـ <b>status عند الطلب</b> بقت إثبات للعملاء إن الـ testing اتعمل.<br>• الـ embedded systems والـ automation tools المخصصة بقى <b>سهل تتختبر</b>، وده وفّر وقت وفلوس.<br>• الـ <b>communication والتعاون</b> بين مراكز الـ research والـ development اتحسن، فمشاكل الـ quality اتحلت.<br>• الشركة <b>وفّرت 400,000 دولار في السنة</b>، والـ quality اتحسنت، وتوقعات العملاء بقت بتتحقق تقريبًا على طول.",
       "why": "الـ case study بعد سيكشن <bdi dir=\"ltr\">(Book 10.9)</bdi>: اكتب المشكلة (tools كتير) والحل (platform واحدة) والنتايج."
      },
      {
       "ans": "الجملة <b>صح</b>، لأن الـ case ذاكرة 3 تحسينات مباشرة ونتيجة متقاسة بالأرقام:<br>• الـ <b>Centralized testing</b>: قدرة testing واحدة وفعالة في كل العالم زوّدت الـ <b>productivity</b>، بعد ما كان فيه tools كتير مختلفة.<br>• الـ <b>Proof of testing</b>: تقارير الـ status عند الطلب بينت للعملاء إيه اللي اتختبر.<br>• الـ <b>testing بقى أسهل</b>: الـ embedded systems والـ automation tools المخصصة اتختبرت بسهولة، وده وفّر <b>وقت وفلوس</b>. <br>والنتيجة توفير <b>400,000 دولار في السنة</b>، وquality أعلى، وcommunication أحسن، وحل أسرع لمشاكل الـ quality. والسبب إن الـ test cases لما تتدار صح الكل يقدر <b>ينظمها ويعيد استخدامها ويتابعها</b>، وده هدف الـ test case planning.",
       "why": "التحسينات التلاتة المترقمة في الـ case (بعد سيكشن <bdi dir=\"ltr\">(Book 10.9)</bdi>) ومعاها توفير الـ 400,000 دولار."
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
       "why": "ده تعريف الـ test procedure specification: الـ test هيتشغل إزاي، والـ physical set-up، والخطوات <bdi dir=\"ltr\">(Book 11.1.4)</bdi>.",
       "ow": [
        null,
        "اختيار False معناه إن فيه document تانية فيها الخطوات، بس الـ test case specification فيها الـ inputs والـ expected outputs بس."
       ]
      },
      {
       "why": "الـ bug بياخد أشكال مختلفة خلال الـ life cycle، زي New وOpen وAssign وTest وVerified وClosed <bdi dir=\"ltr\">(Book 11.2.1)</bdi>.",
       "ow": [
        "اختيار True غلط: لو الحالة ثابتة ماحدش هيعرف الـ bug اتصلح ولا اتختبر تاني ولا اتقفل.",
        null
       ]
      },
      {
       "why": "حالة REJECTED بتتحط لما الـ developer يشوف إن الـ bug مش legitimate <bdi dir=\"ltr\">(Book 11.2.1)</bdi>.",
       "ow": [
        "اختيار True فيه غلطتين: الشخص (المفروض الـ developer) والسبب (إن الـ bug مش legitimate). الـ bug الحقيقي بيبقى OPEN.",
        null
       ]
      },
      {
       "why": "الـ standard مش بيحدد format للـ bug report، هو بس بيدي مثال لـ document بسيطة <bdi dir=\"ltr\">(Book 11.2.2)</bdi>.",
       "ow": [
        null,
        "اختيار False بيخلط بين المحتوى والشكل: الـ standard بيقول الـ Test Incident Report فيه إيه، بس مش بيفرض شكل معين."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ procedure المفصلة بتساعد الـ tester يعرف إيه بالظبط اللي هيتختبر وإزاي <bdi dir=\"ltr\">(Book 11.1.4)</bdi>.",
       "ow": [
        "الـ bug summary جملة قصيرة عن bug واحد، مش بتشرح نختبر إزاي.",
        null,
        "الـ log بيسجل النتايج والملاحظات، مش بيشرح الـ test قبل ما يبدأ.",
        "الـ test incident report بيسجل حاجة حصلت أثناء الـ testing ومحتاجة تحقيق، يعني bug."
       ]
      },
      {
       "why": "الحالة بتبقى NEW أول ما الـ bug يتسجل ولسه ماحدش قبله <bdi dir=\"ltr\">(Book 11.2.1)</bdi>.",
       "ow": [
        "الـ Open بتيجي بعد New، لما الـ project manager يوافق إن الـ bug حقيقي.",
        "الـ Test بيحطها الـ developer بعد ما يصلح الـ bug ويرجعه للـ testing team.",
        "الـ Verified معناها إن الـ tester اختبر التصليح ومالقاش الـ bug.",
        null
       ]
      },
      {
       "why": "الـ project manager بيوافق إن الـ bug حقيقي ويغيّر الحالة لـ OPEN <bdi dir=\"ltr\">(Book 11.2.1)</bdi>.",
       "ow": [
        null,
        "الـ Deferred معناها إن التصليح هيبقى في release جاية، مثلاً عشان الـ priority قليلة.",
        "الـ Closed هي آخر حالة: الـ bug اتصلح واتختبر وبقى verified وvalidated.",
        "الـ New هي الحالة قبل الموافقة، لما الـ bug لسه متسجل."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الأسباب الأربعة هي organization وrepeatability وtracking وproof of testing <bdi dir=\"ltr\">(Book 11.1)</bdi>.",
       "ow": [
        "اتنين قليل، الكتاب ذاكر 4 أسباب.",
        "تلاتة ناقصة واحد، وغالبًا اللي بيتنسي هو الـ proof of testing.",
        null,
        "مفيش سبب خامس في قايمة الكتاب."
       ]
      },
      {
       "why": "منتشر لأنه بيمثل طريقة logical and reasonable للـ test planning <bdi dir=\"ltr\">(Book 11.1.1)</bdi>.",
       "ow": [
        null,
        "الكتاب ماقالش كده، ولو اتنفذ بالحرف كل test case هتحتاج صفحة على الأقل.",
        "ده documentation standard بنمشي عليه كـ guideline، مش جزء من tool، مع إن ممكن تعمل database على أساسه.",
        "أول اختيار هو السبب اللي الكتاب كاتبه، فده ماينفعش."
       ]
      },
      {
       "why": "الاتنين موجودين في قايمة الـ procedure: identifier وpurpose وspecial requirements وprocedure steps وغيرهم <bdi dir=\"ltr\">(Book 11.1.4)</bdi>.",
       "ow": [
        "الـ environmental needs مكانها الـ test case specification.",
        null,
        "الـ identifier موجود في كل document، بس الـ input specification مكانها الـ test case specification.",
        "الـ test item مكانه الـ test case specification، والـ approach مكانه الـ test design specification."
       ]
      },
      {
       "why": "الـ DEFERRED معناها إن الـ bug غالبًا هيتصلح في releases جاية <bdi dir=\"ltr\">(Book 11.2.1)</bdi>.",
       "ow": [
        "بعد التصليح الـ developer بيغيّر الحالة لـ TEST.",
        "لو الـ bug لسه موجود بعد التصليح الـ tester بيغيّرها لـ REOPENED.",
        "الـ bug المتكرر مرتين حالته بتبقى DUPLICATE.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "بنخطط للـ test cases عشان <b>4 أسباب</b>:<br>• الـ <b>Organization</b>: حتى المشروع الصغير ممكن يبقى فيه آلاف الـ test cases كتبها كذا tester على شهور أو سنين. التخطيط الكويس بيخلي الكل يراجعها ويستخدمها صح.<br>• الـ <b>Repeatability</b>: بنشغّل نفس الـ tests كذا مرة عشان نلاقي bugs جديدة ونتأكد إن القديمة اتصلحت. من غير تخطيط ماحدش هيعرف آخر cases اتشغلت إيه واتشغلت إزاي.<br>• الـ <b>Tracking</b>: لازم نعرف كام case كانت متخططة، وكام اتشغلت على آخر release، وكام pass وكام fail، وهل فيه cases اتسابت.<br>• الـ <b>Proof of testing (or not testing)</b>: في المشاريع عالية الخطورة لازم الـ team يثبت إنه شغّل الـ tests المتخططة، ولو الـ software نزل وفيه tests متسابة ده ممكن يبقى غير قانوني وخطر.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 11.1)</bdi>: أسماء الأسباب الأربعة وسطر على كل واحد."
      },
      {
       "ans": "الـ test plan مكتوبة على مستوى عالي: بتقسم الـ software لـ modules بس مش بتقول كل module هيتختبر إزاي. الـ <b>test design specification</b> بتكمّل الحتة دي: <b>بتنظم وتوصف اختبار module معين</b>، من غير الـ cases المفصلة أو الخطوات. وفيها <b>5 أجزاء</b>:<br>• الـ <b>Identifiers</b>: رقم unique، وإشارة للـ test plan الكبيرة.<br>• الـ <b>Features to be tested</b>: زي الـ addition في الـ Calculator، وكمان إيه اللي هيتختبر بشكل غير مباشر وإيه اللي مش هيتختبر.<br>• الـ <b>Approach</b>: الـ technique المستخدمة والنتايج هتتأكد إزاي.<br>• الـ <b>Test case identification</b>: وصف عام وأرقام للـ cases والـ equivalence partitions، زي <bdi dir=\"ltr\">check the highest possible value: ID 17622</bdi>. القيم الفعلية <b>مش</b> بتتكتب هنا.<br>• الـ <b>Pass/fail criteria</b>: مثلاً pass لو كل الـ cases اتشغلت من غير bug، وfail لو 10% أو أكتر من الـ cases فشلت.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 11.1.2)</bdi>: الهدف وبعده الأجزاء الخمسة بمثال صغير."
      },
      {
       "ans": "الـ <b>bug-tracking system</b> بيسجل كل bug و<b>بيتابعه طول الـ life cycle</b> من New لحد Closed. وبيساعد الـ team كله لأن:<br>• نظرة واحدة على الشاشة بتبين <b>حالة كل الـ bugs</b>: النوع والـ component والـ priority والـ environment والـ target version والـ fix version.<br>• كل واحد عارف <b>مين عليه أنهي task</b>.<br>• الـ programmer بيسجل <b>تفاصيل التصليح</b> (رقم السطر والـ module ونوع الـ error)، فالـ tester يعرف هيختبر إيه تاني.<br>• كل تغيير متسجل، فعندنا <b>history كامل</b> للقرارات، ولو التصليح مانفعش الـ bug بيتفتح تاني.<br>• بيجاوب بسرعة على أسئلة زي <bdi dir=\"ltr\">\"how many Priority 1 bugs are left?\"</bdi>، والورق مايعملش كده غير لما تقلّب فيه كله.<br>• أهم حاجة إن <b>مفيش bug بيضيع</b>. <br>أمثلة: <bdi dir=\"ltr\">Microsoft Access, Bugzilla, FogBugz</bdi>.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 11.2.2)</bdi>: الحالة وتوزيع الـ tasks والـ history وإن مفيش bug بيضيع."
      },
      {
       "ans": "الـ <b>test procedure</b> (أو <b>test script</b>) <b>specification</b> فيها <b>تفاصيل تنفيذ الـ test cases خطوة بخطوة</b>. الـ test case بتقول نستخدم قيم إيه، والـ procedure بتقول نشغّلها إزاي. وفيها:<br>• الـ <b>Identifier</b>: بيربط الـ procedure بالـ test cases والـ test design بتوعها.<br>• الـ <b>Purpose</b>: هدف الـ procedure والـ cases اللي هتنفذها.<br>• الـ <b>Special requirements</b>: procedures تانية أو مهارات أو أجهزة خاصة.<br>• الـ <b>Procedure steps</b>، وبتشمل:<br>• الـ <b>Log</b> (النتايج هتتسجل إزاي) والـ <b>Setup</b> (التجهيز) والـ <b>Start</b><br>• الـ <b>Procedure</b> (خطوات التشغيل) والـ <b>Measure</b> (النتايج هتتحدد إزاي)<br>• الـ <b>Shut down</b> (نوقف مؤقتًا لسبب مش متوقع) والـ <b>Restart</b> (نكمل من نقطة معينة) والـ <b>Stop</b> (نوقف بشكل منظم)<br>• الـ <b>Wrap up</b> (نرجّع الـ environment زي ما كانت) والـ <b>Contingencies</b> (نعمل إيه لو حاجة مشيت غلط) <br>مثال: procedure للـ Windows Calculator بتقول للـ tester يفتحه إزاي ويكتب إيه ويقارن النتيجة إزاي.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 11.1.4)</bdi>: التعريف وقايمة المحتويات (14 بند في الكتاب)."
      },
      {
       "ans": "الكلام صح، لأن procedure زي دي بتقول نعمل <b>إيه</b> بس مش بتقول <b>إزاي</b>. الـ test procedure لازم <b>تعلّم حتى الـ tester الجديد</b> ينفذ الـ testing إزاي:<br>• من غير خطوات واضحة كل tester هيشغّل الـ cases بطريقته، فالنتايج <b>مش هينفع تتقارن أو تتكرر</b>.<br>• محتاجين خطوات الـ <b>setup والـ start</b>، وإلا الـ test ممكن يبدأ من حالة غلط.<br>• لازم الـ tester يعرف <b>يقيس النتايج ويسجلها</b> إزاي، مش يبلّغ وخلاص.<br>• لازم تقول نعمل إيه لو حاجة حصلت: <b>shut down وrestart وcontingencies</b>.<br>• بعد الـ test لازم الـ environment ترجع زي ما كانت (<b>wrap up</b>). <br>الـ <b>detailed procedure</b> بتعرّف الـ tester إيه اللي هيتختبر بالظبط وإزاي. مثال: جملة <bdi dir=\"ltr\">\"test Calculator\"</bdi> مش كفاية، لكن <bdi dir=\"ltr\">\"start Calculator, type 1+1=, check that 2 is displayed, log the result\"</bdi> كفاية.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 11.1.4)</bdi>: أهم جملة إن الـ procedure لازم تعلّم tester جديد ينفذ الـ testing إزاي."
      },
      {
       "ans": "<b>لأ.</b> مفيش software خالي تمامًا من الـ defects، وفيه bugs بنسيبها عن قصد. الأسباب:<br>• الـ <b>priority قليلة</b>: الـ bug مش مهم دلوقتي، فبيبقى <b>deferred</b>.<br>• معاد الـ <b>release قريب جدًا</b>: مفيش وقت للتصليح وإعادة الاختبار، فبيتأجل لـ release جاية.<br>• الـ bug <b>مالوش تأثير كبير</b> على الـ software.<br>• الـ bug <b>مش legitimate</b>: الـ developer بيعمله <b>reject</b>، مثلاً لأن الـ behavior ماشي مع الـ specification.<br>• الـ bug <b>duplicate</b> لـ bug تاني متسجل.<br>• التصليح نفسه <b>risky</b>: تغيير الكود ممكن يعمل bugs جديدة أسوأ.<br>• الـ bug <b>مش عارفين نكرره</b>، فسببه مش معروف (معلومة عامة). <br>مثال: غلطة إملائية نادرة في صفحة help اتلقت قبل الـ release بيوم بتتأجل، لكن crash وإنت بتعمل save لملف ماينفعش يتأجل.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 11.2.1)</bdi> (الـ Deferred والـ Rejected والـ Duplicate) و<bdi dir=\"ltr\">(Book 11.2.2)</bdi> (التصليح الـ risky) و<bdi dir=\"ltr\">(Book 10.1)</bdi> (مفيش software من غير defects)."
      },
      {
       "ans": "الـ <b>spreadsheet</b> هو الحل العملي الوسط بين الأنظمة الأربعة: in your head وpaper وspreadsheet وcustom database.<br>• بيدي <b>نظرة سريعة على حالة الـ testing</b> لأن كل تفاصيل الـ test cases في مكان واحد.<br>• سهل <b>تعمله وتستخدمه</b>.<br>• بيبقى <b>إثبات كويس إن الـ testing اتعمل</b>.<br>• بيتابع الـ <b>test suites والـ test cases</b>، كل case في صف، والأعمدة للـ ID والاسم والـ tester والتاريخ والـ pass/fail.<br>• أحسن من إنك تعتمد على دماغك، وده ماينفعش في مشروع حقيقي، وأحسن من الورق اللي ينفع للمشاريع الصغيرة جدًا بس. <br><b>العيب</b>: مع آلاف الـ test cases <b>أحسن</b> طريقة هي <b>Test Case Management Tool</b>، يعني database معمولة للـ test cases زي HP Quality Center أو Testopia. فالـ spreadsheet عملي ومفضل، بس مش الأحسن للمشاريع الكبيرة.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 11.1.5)</bdi>، النظام التالت (spreadsheet)، مع مقارنته بالتلاتة التانيين."
      },
      {
       "ans": "<b>أيوه، موافق.</b> عدد الـ test cases غالبًا بالآلاف، ومن غير طريقة لإدارتها الـ testers هيتوهوا في الـ documentation. التنظيم بيخلي الـ team يجاوب على:<br>• هنشغّل <b>أنهي test cases</b>، و<b>كام واحدة</b>، وهتاخد وقت قد إيه؟<br>• نقدر نختار <b>test suite</b> (مجموعة cases مرتبطة ببعض) لـ feature معينة؟<br>• نتيجة كل case <b>pass ولا fail</b> متسجلة؟<br>• أنهي cases من اللي فشلت <b>كانت فاشلة المرة اللي فاتت كمان</b>؟<br>• كام <b>في المية</b> من الـ cases نجحت؟ <br>وفيه <b>4 أنظمة</b>:<br>• نظام <b>In your head</b>: بس لو الـ software لاستخدامك الشخصي.<br>• نظام <b>Paper/documents</b>: للمشاريع الصغيرة جدًا، والـ checklist الممضية إثبات قانوني كويس.<br>• نظام <b>Spreadsheet</b>: مفضل وعملي وبيدي نظرة سريعة.<br>• نظام <b>Custom database</b>: أحسن طريقة، يعني test case management tool.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 11.1.5)</bdi>: الأسئلة اللي لازم نعرف نجاوبها والأنظمة الأربعة."
      },
      {
       "ans": "الـ IEEE 829 هو <b>Standard for Software Test Documentation</b>. ومنتشر لأنه بيمثل <b>طريقة logical and reasonable للـ test planning</b>:<br>• بيحدد الـ <b>documents ومحتوياتها</b>: الـ test plan والـ test design والـ test case والـ test procedure specifications والـ test incident report.<br>• اللي بيمشي عليه بيحقق <b>الأهداف الأربعة</b> للتخطيط: organization وrepeatability وtracking وproof of testing.<br>• بيدي الكل <b>نفس المصطلحات والشكل</b>، فالمراجعة بتبقى سهلة.<br>• الـ standard <b>مرن</b>: بنستخدمه كـ <b>guideline</b>، ونفس المعلومات ممكن تبقى في document أو spreadsheet أو database. <br>وبنلتزم بيه <b>بالحرف</b> بس لو نوع الـ software أو سياسة الشركة أو الصناعة بتطلب كده، زي المشاريع الحكومية. غير كده ممكن كل test case تاخد صفحة كاملة، فالـ teams بتختصر.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 11.1.1)</bdi>: جملة <bdi dir=\"ltr\">\"logical and reasonable method\"</bdi> هي اللي عليها الدرجة، و<bdi dir=\"ltr\">(Book 11.1.3)</bdi> فيه نقطة الـ guideline."
      },
      {
       "ans": "عشان العملية تبقى disciplined الـ testers بيعملوا طرق وقواعد تخليها تمشي بسلاسة. التخطيط الدقيق للـ test cases خطوة في ده، وقايم على <b>4 حاجات</b>:<br>• الـ <b>Organization</b>: آلاف الـ test cases من كذا tester بتترتب عشان الـ team كله يراجعها ويستخدمها.<br>• الـ <b>Repeatability</b>: نقدر نشغّل نفس الـ tests بالظبط تاني عشان نلاقي bugs جديدة ونتأكد من التصليحات.<br>• الـ <b>Tracking</b>: عارفين كام case متخططة، وكام اتشغلت ونجحت وفشلت واتسابت.<br>• الـ <b>Proof of testing</b>: نقدر نثبت إيه اللي اتختبر، وده مهم جدًا في المشاريع عالية الخطورة. <br>والعكس هو الـ <b>code-and-fix</b> أو الـ <b>ad hoc testing</b>، مفيش plan حقيقية، والـ testers بيخمنوا يختبروا إيه وهل اللي لقوه bug فعلاً. مثال: بعد تصليح bug، الـ team اللي مخطط بيعيد نفس الـ cases المترقمة ويقارن النتايج، واللي مش مخطط مايقدرش.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 11.1)</bdi>: نفس الأسباب الأربعة بتوع السؤال الأول، مع المقارنة بالـ code-and-fix والـ ad hoc testing."
      },
      {
       "ans": "<b>أيوه.</b> الـ life cycle <b>البسيطة</b> فيها 3 حالات: <b>Open</b> (الـ tester بلّغ) و<b>Resolved</b> (الـ programmer صلّح) و<b>Closed</b> (الـ tester اتأكد). في الواقع فيه قرارات أكتر، فمحتاجين حالات أكتر:<br>• حالة <b>New</b>: لسه متسجل لأول مرة.<br>• حالة <b>Open</b>: الـ project manager وافق إنه حقيقي.<br>• حالة <b>Assign</b>: اتسلّم لـ developer.<br>• حالة <b>Test</b>: اتصلح ورجع للـ testing team.<br>• حالة <b>Verified</b>: الـ tester أكد إنه راح.<br>• حالة <b>Closed</b>: اتصلح واتختبر وبقى verified وvalidated. <br>والتعقيد بييجي من <b>الطرق الجانبية</b>:<br>• حالة <b>Deferred</b>: هيتصلح في release جاية.<br>• حالة <b>Rejected</b>: مش bug حقيقي.<br>• حالة <b>Duplicate</b>: متكرر، أو اتنين bugs على نفس الـ feature.<br>• حالة <b>Reopened</b>: لسه موجود بعد التصليح، فبيلف الـ life cycle من تاني.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 11.2.1)</bdi>، رسمة 11.5 و11.6: قارن البسيطة بالـ 10 حالات، ورسم Figure 11.6 بيفيد."
      },
      {
       "ans": "هدف الـ <b>Test Incident Report</b> هو <bdi dir=\"ltr\">\"<b>to document any event that occurs during the testing process and which requires investigation</b>\"</bdi>، يعني باختصار <b>تسجيل bug</b>. وبيدي الـ programmer تفاصيل كفاية عشان يلاقيه ويصلحه. وفيه <b>4 أجزاء</b>:<br>• الـ <b>Identifier</b>: رقم unique بنوصل بيه للـ bug.<br>• الـ <b>Summary</b>: جملة قصيرة، ومعاها إشارة للـ software version والـ test procedure والـ test case والـ test specification.<br>• الـ <b>Incident description</b>: التاريخ والوقت، واسم الـ tester، والـ hardware والـ software configuration، والـ inputs، وخطوات الـ procedure، والـ expected results، والـ actual results، ومحاولات التكرار، وأي ملاحظات تانية.<br>• الـ <b>Impact</b>: الـ severity والـ priority، والتأثير على الـ test plan والـ specifications والـ procedures والـ cases. <br>الـ standard <b>مش</b> بيحدد format للتقرير، ممكن يبقى ورقة أو automated database.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 11.2.2)</bdi>: الهدف بالنص وبعده الأجزاء الأربعة."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "<b>الـ outline</b><br>• <b>الهدف</b>: الـ system يحسب ضريبة العقار ويسجلها ويحصّلها صح.<br>• <b>الـ features to be tested</b>: تسجيل العقار، حساب الضريبة، الدفع، غرامة التأخير، التقارير، الـ login.<br>• <b>الـ approach</b>: black box بـ equivalence classes و boundaries، و regression automated للحساب.<br>• <b>البيئة والناس والجدول</b>: test database واتنين testers ومواعيد قبل موسم الضرايب.<br>• <b>الـ pass / fail</b>: كل نتيجة تساوي المحسوبة بالإيد.<br><b>الـ test cases ← والمتوقع</b> (بافتراض الضريبة 2% من القيمة وغرامة 10%)<br>• تسجيل عقار ببيانات كاملة ← يتسجل برقم مميز.<br>• تسجيل من غير مالك ← يترفض برسالة.<br>• قيمة 500,000 ← الضريبة <b>10,000</b>.<br>• قيمة صفر أو سالبة ← تترفض.<br>• دفع 10,000 آخر يوم ← يتقبل من غير غرامة.<br>• دفع متأخر يوم ← <b>11,000</b>.<br>• دفع نفس الفاتورة مرتين ← التانية تترفض.<br>• عقار معفي ← الضريبة صفر.<br>• password غلط ← ميدخلش.<br>• التقرير السنوي ← الإجمالي يساوي مجموع الدفعات.",
       "why": "الكتاب كاتب الـ task من غير إجابة (في <bdi dir=\"ltr\">Unit 11, 11.1</bdi>). العناوين من عناصر الـ test plan في الكتاب، ونسبة 2% و10% افتراض عشان النتايج تبقى محددة."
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
       "why": "الـ software quality خليط من factors بيختلف من application للتانية <bdi dir=\"ltr\">(Book 12.1)</bdi>.",
       "ow": [
        "اختيار True عكس النص: مثلاً الـ integrity (التحكم في الـ access) مهمة في سيستم بنك أكتر بكتير من لعبة بسيطة.",
        null
       ]
      },
      {
       "why": "المبادئ دي ينفع تتطبق كمان على كل أنشطة الـ IT التانية <bdi dir=\"ltr\">(Book 12.3)</bdi>.",
       "ow": [
        "اختيار True بيقلب الجملة: كلام الكتاب إن الـ quality management مفيد لأي صناعة، ومنها الـ IT.",
        null
       ]
      },
      {
       "why": "الـ management team بتاع الشركة هو اللي بيحط الـ quality assurance policies والـ objectives <bdi dir=\"ltr\">(Book Unit 12, Introduction)</bdi>.",
       "ow": [
        "اختيار True بيدي الشغل للناس الغلط: الـ test group شغله يلاقي الـ bugs ويتأكد إنها اتصلحت.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "ده تعريف الكتاب للـ quality assurance <bdi dir=\"ltr\">(Book Unit 12, Introduction)</bdi>.",
       "ow": [
        null,
        "الـ configuration management بيسجل الـ configuration items وعلاقتها ببعض في الـ IT service support.",
        "الـ software testing بيشغّل السيستم في ظروف محددة عشان يلاقي bugs، وهو جزء من الـ QA بس.",
        "الـ release management بينفذ التغييرات في الـ IT services (تخطيط وتصميم وبناء واختبار)."
       ]
      },
      {
       "why": "الـ auditing الدوري والـ reporting هم الـ tools الأساسية للـ quality control، والـ audit report هو اللي بيوصل المعلومة للـ management <bdi dir=\"ltr\">(Book 12.1)</bdi>.",
       "ow": [
        "الـ service continuity management بيحافظ على الـ IT services شغالة لو حصلت مشكلة كبيرة في الـ business.",
        "الـ usability دي quality factor: المجهود عشان تتعلم البرنامج وتشغّله.",
        null,
        "الـ capacity management بيوفر احتياجات الـ performance الحالية والجاية للـ IT infrastructure."
       ]
      },
      {
       "why": "الـ service desk هو نقطة الاتصال الأساسية مع العملاء في الـ IT service support <bdi dir=\"ltr\">(Book 12.3)</bdi>.",
       "ow": [
        "الـ problem management بيقلل تأثير الـ incidents والـ problems اللي سببها errors في الـ infrastructure.",
        "الـ change management بينظم التغييرات في الـ IT services ويتحكم فيها.",
        "الـ financial management مسؤول عن الـ budgeting والـ accounting والـ charging للـ IT services.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ testability عن البرنامج يقدر ينفذ الـ intended function لحد فين <bdi dir=\"ltr\">(Book 12.1)</bdi>.",
       "ow": [
        null,
        "الـ portability هي المجهود عشان تنقل البرنامج من بيئة للتانية.",
        "الـ reusability هي قد إيه ينفع تستخدم البرنامج تاني في applications تانية.",
        "الـ flexibility هي المجهود عشان تعدّل في البرنامج."
       ]
      },
      {
       "why": "الـ SQA بيضمن إن الـ principles والـ methods والـ procedures موجودة ومناسبة وبتتنفذ صح <bdi dir=\"ltr\">(Book 12.2.1)</bdi>.",
       "ow": [
        "الـ quality control بيقارن المنتج بالـ standards ويصلّح المخالفات.",
        null,
        "الـ testing هدفه الاكتشاف: بيلاقي الـ bugs ويتابعها لحد ما تتصلح.",
        "الـ metrics بتدي قياسات بس بتساعد في تقييم الـ process والـ product."
       ]
      },
      {
       "why": "الـ capacity management بيضمن إن الـ capacity والـ performance الحالية والجاية تتوفر في وقتها وبالتكلفة المتفق عليها <bdi dir=\"ltr\">(Book 12.3)</bdi>.",
       "ow": [
        "الـ problem management بيقلل التأثير السيئ للـ incidents والـ problems.",
        null,
        "الـ change management بيتحكم في تغييرات الـ IT services عشان يقلل ضررها.",
        "الـ configuration management بيحدد الـ configuration items ويسجلها ويعمل عنها reports."
       ]
      },
      {
       "why": "دي task من الـ software testing، أول واحدة في قايمته، فهي مش من الـ SQA <bdi dir=\"ltr\">(Book 12.2.1)</bdi>.",
       "ow": [
        "دي أول task في الـ QA tasks الأساسية في الكتاب.",
        "دي تاني task في الـ QA: guidelines لكل خطوة.",
        "دي تالت task في الـ QA: checklists لكل خطوة.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الـ SQA واخد أهمية أكبر لأنه <b>أوسع من الـ testing</b> وبيشتغل <b>قبل ما الـ bugs تظهر</b>:<br>• الهدف: الـ testing <b>بيكتشف</b> الـ bugs ويتأكد إنها اتصلحت. الـ SQA <b>بيمنع</b> الـ defects بإنه يحسّن الـ development process.<br>• التركيز: الـ testing بيشغّل السيستم في ظروف normal وabnormal ويقيّم الـ output. الـ SQA بيغطي <b>كل خطوة في الـ process</b> بـ standards وguidelines وchecklists.<br>• الـ <b>Scope</b>: مسؤولية الـ SQA group <b>أكبر</b> من الـ testing group، والـ testing جزء منها.<br>• الطرق: الـ SQA بيستخدم models زي <b>ISO 9000 وCMM</b>.<br>• النتيجة: الـ testing مايقدرش يحط quality في منتج معمول غلط، ومنع الـ defect أرخص من إنك تلاقيه وتصلّحه بعدين. <br>مثال: الـ testing لقى نفس غلطة الـ input في 10 شاشات، فالـ SQA يضيف coding standard عشان ماتحصلش تاني.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 12.2.1)</bdi>: الـ detection قصاد الـ prevention، والـ scope الأكبر للـ SQA."
      },
      {
       "ans": "الـ factors <b>مجموعتين</b>:<br>• عوامل <b>directly measured</b>: الـ errors والـ lines of code والـ unit time.<br>• عوامل <b>indirectly measured</b>: مابتتقاسش مباشرة، زي الـ usability والـ maintainability. <br>والـ <b>indirect factors</b> هي:<br>• الـ <b>Reliability</b>: بيعمل وظيفته بالدقة المطلوبة.<br>• الـ <b>Efficiency</b>: محتاج resources وكود قد إيه.<br>• الـ <b>Integrity</b>: التحكم في الـ access للـ software.<br>• الـ <b>Usability</b>: مجهود إنك تتعلمه وتشغّله.<br>• الـ <b>Maintainability</b>: مجهود إنك تلاقي error وتصلّحه.<br>• الـ <b>Flexibility</b>: مجهود التعديل في البرنامج.<br>• الـ <b>Testability</b>: البرنامج ينفذ وظيفته المطلوبة لحد فين (بكلام الكتاب).<br>• الـ <b>Portability</b>: مجهود نقله لبيئة تانية.<br>• الـ <b>Reusability</b>: ينفع نستخدمه في applications تانية قد إيه. <br>والخليط <b>بيختلف</b>: في سيستم متابعة مرضى الـ reliability أهم حاجة، وفي البنك الـ integrity، وفي لعبة موبايل الـ usability والـ efficiency.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 12.1)</bdi>: المجموعتين والـ 9 indirect factors (في Lecture 6 على الموقع 8 بس، من غير Testability)."
      },
      {
       "ans": "الـ <b>ITSM</b> (IT Service Management) هو إدارة الـ IT infrastructure والـ IT services مع بعض. وبيضمن إن الخدمات توصل بـ <b>مستوى الـ quality المتفق عليه</b>، عن طريق نوعين: <br><b>النوع الأول Service support</b>: توصيل الخدمات <b>اليومية operational</b> بكفاءة:<br>• الـ <b>Service desk</b>: نقطة الاتصال الأساسية مع العملاء.<br>• الـ <b>Incident management</b>: بيرجّع الشغل لطبيعته بسرعة.<br>• الـ <b>Problem management</b>: بيقلل تأثير المشاكل اللي سببها الـ infrastructure.<br>• الـ <b>Configuration والـ change والـ release management</b>: تسجيل الـ items والتحكم في التغييرات وتنفيذها. <br><b>النوع التاني Service delivery</b>: <b>تخطيط وتحكم وإدارة على المدى الطويل</b>:<br>• الـ <b>Service-level والـ availability والـ capacity management</b>: الـ quality المتفق عليها والـ uptime والـ performance.<br>• الـ <b>Service continuity والـ security management</b>: خدمات ثابتة ومحمية.<br>• الـ <b>Financial والـ applications والـ software asset management</b>: التكاليف وعمر الـ applications والـ software assets. <br>وأهم الـ standards المرتبطة بيه <b>ISO 20000 وCobiT</b>.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 12.3)</bdi>، الـ ITSM processes: 6 عمليات support و8 عمليات delivery."
      },
      {
       "ans": "<b>الفكرة واحدة</b> بس <b>طريقة التطبيق مختلفة</b>. في أي صناعة الـ quality control هو <b>inspection بعد ما المنتج يخلص وقبل ما يتشحن للعميل</b>، عشان نمنع أي منتج مش مطابق. الاتنين بيقارنوا المنتج بالـ standards، وبيستخدموا audits وreports، وبيصلّحوا المخالفات. <br><b>الفرق في الـ software</b>:<br>• المنتج <b>مش حاجة ملموسة</b>، فبنفحصه بإننا <b>نشغّله</b> في ظروف controlled، سواء normal أو abnormal، مش بإننا نقيس خامات.<br>• أنشطة الـ control هي الـ <b>unit والـ integration والـ system testing</b> ومعاهم الـ inspection reviews.<br>• القياسات بتاعته software factors: الـ errors والـ reliability والـ usability والـ maintainability.<br>• المصنع بيفحص النسخ لأنها ممكن تختلف، لكن نسخ الـ software متطابقة، فالـ defects بتيجي من الـ <b>design والـ coding</b> (معلومة عامة).<br>• أي variation بتتسجل و<b>ترجع للـ development team</b>. <br>مثال: المصنع بيقيس عينات كاوتش، والـ software team بيشغّل test cases على الـ login module.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 12.1)</bdi>، جزء Software Quality Control، والمقارنة بالمصنع معلومة عامة."
      },
      {
       "ans": "غير إننا نعمل standard process، <b>باقي الـ QA tasks الأساسية</b> هي:<br>• نحط <b>guidelines لكل خطوة</b> في الـ process، زي الـ requirement templates والـ design methodologies والـ coding standards.<br>• نعمل <b>checklists لكل خطوة</b>، ونراجع نتايج كل خطوة على الـ guidelines والـ checklists.<br>• نعمل <b>quality factors وquality criteria وquality metrics</b>، ونحدد مجموعة كاملة من الـ quality factors. <br>والـ QA group كمان:<br>• بيفحص <b>الـ standards والـ methodologies</b> اللي المشروع ماشي عليها.<br>• بيتابع ويقيّم <b>الـ development process</b> ويدي <b>feedback</b> على مشاكلها.<br>• بيقرر المنتج <b>جاهز للـ release ولا لأ</b>. <br>مثال: في الـ usability testing المستخدمين اتلخبطوا بين <bdi dir=\"ltr\">\"open new window\"</bdi> و<bdi dir=\"ltr\">\"replace current window\"</bdi>، فالـ SQA team بعت الـ metric دي للـ designers و<b>الـ user interface standard اتغيّر</b>.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 12.2.1)</bdi>، الـ QA tasks من 2 لـ 4، ودور الـ QA group."
      },
      {
       "ans": "<b>أيوه، موافق.</b> أي صناعة فيها processes وعملاء وdefects محتملة، فأي صناعة تقدر توجّه الـ quality بتاعتها وتتحكم فيها. مبادئ الـ software بتتطبق كمان على كل أنشطة الـ IT، وهي مبادئ <b>عامة</b>:<br>• نحدد <b>الـ processes المهمة</b> وترتيبها.<br>• نخطط لـ <b>منع الـ defects</b> بدل ما نكتشفها بس.<br>• نستخدم <b>standards</b> عشان نوصل لمستوى التحكم المناسب.<br>• نحل <b>المشاكل</b> زي الـ bugs والـ defects والـ errors.<br>• نحدد ونكتب <b>الـ customer requirements</b>.<br>• نتابع ونقيس <b>الـ performance</b>.<br>• نضمن الـ quality لما نعمل <b>outsourcing</b>. <br>أمثلة: شركة عربيات لازم تفحص قطعها، لأن foot mat جودتها قليلة خلّت <b>Toyota</b> تسحب ملايين العربيات في 2009-2010. والمستشفى بتكتب احتياجات المرضى وتقيس خدمتها. وشركة الـ IT بتستخدم <b>ITSM</b> عشان الخدمة تفضل بالـ quality المتفق عليها. ومعايير <b>ISO 9000</b> كمان generic وتنفع لأي مؤسسة.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 12.3)</bdi>: المبادئ السبعة، ومثال Toyota في مقدمة اليونت."
      },
      {
       "ans": "تعريف التلاتة:<br>• الـ <b>Quality</b>: هي conformance to requirements (كلام Crosby سنة 1979). والـ ISO بيعرّفها إنها كل features وcharacteristics المنتج أو الخدمة اللي بتخليه يقدر يلبي stated or implied needs. يعني مفيش defects والمستخدم راضي.<br>• الـ <b>Quality control (QC)</b>: أنشطة <b>بتقيّم جودة المنتج اللي اتعمل</b>. هو inspection بعد ما المنتج يخلص وقبل الشحن، وبيصلّح المخالفات. يعني <b>detection</b> وتركيزه على الـ <b>product</b>. والـ tools الأساسية auditing وreporting. مثال: الـ system testing.<br>• الـ <b>Quality assurance (QA)</b>: خطوات متخططة ومنظمة بتضمن إن الـ standards والـ methods والـ procedures مناسبة وبتتنفذ صح. يعني <b>prevention</b> وتركيزه على الـ <b>process</b>، وبيستخدم models زي ISO 9000 وCMM. مثال: coding standards وchecklists. <br>باختصار: الـ QA بيبني الـ quality جوه المنتج، والـ QC بيتأكد إنها موجودة.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 12.1)</bdi> والمقدمة: التعريفات التلاتة والفرق بين QA وQC (زي جدول Lecture 6 على الموقع)."
      },
      {
       "ans": "الـ <b>IT service delivery</b> نوع من نوعين في الـ ITSM، والتاني service support بتاع الشغل اليومي. وفيه <b>8 processes</b>:<br>• الـ <b>Service-level management</b>: بيخطط ويتفاوض ويعمل reports ويشرف على quality الخدمات بالتكلفة المتفق عليها.<br>• الـ <b>Availability management</b>: بيحافظ على مستوى خدمة مستمر وتكلفته معقولة.<br>• الـ <b>Capacity management</b>: بيوفر الـ capacity والـ performance الحالية والجاية في وقتها.<br>• الـ <b>Service continuity management</b>: بيخلي الخدمات ثابتة حتى لو حصل توقف كبير في الـ business.<br>• الـ <b>Financial management</b>: الـ budgeting والـ accounting والـ charging عشان نتحكم في تكاليف الـ IT.<br>• الـ <b>Security management</b>: بيقلل الـ security incidents ويحمي الـ privacy والـ integrity والـ availability.<br>• الـ <b>Applications management</b>: بيدير الـ applications من أول الـ setup لحد ما تخرج من الخدمة.<br>• الـ <b>Software asset management</b>: بيتحكم في الـ software assets بتاعة المؤسسة ويحميها. <br>مثال: قبل ما نتايج الامتحانات تنزل، الـ capacity management بيزود servers عشان الموقع مايبطأش.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 12.3)</bdi>، جزء Service Delivery: الـ 8 processes وسطر لكل واحدة."
      },
      {
       "ans": "لأنها كانت <b>عندها مشاكل في الـ quality</b> ومحتاجة طريقة standard <b>تدير بيها الـ product lifecycle</b>. من غير standard metrics الشركة مش هتقدر تقيس الـ quality بنفس الطريقة في كل مكان. والـ standardized metrics بتديها:<br>• قياسات <b>للـ product life cycle كله</b>، فيها الـ base metrics واللي اتجمعت من الـ stakeholders.<br>• تعريف <b>واضح لكل metric</b> عشان الكل يفهمها بنفس المعنى.<br>• قيمة <b>لكل metric</b> بتتحدد وتتطبق على كل phase.<br>• أساس <b>لقرارات الـ management</b> عند الـ project managers.<br>• احتمال أقل <b>لتأخير الـ software releases</b> مع الحفاظ على quality عالية.",
       "why": "الـ case study في آخر سيكشن <bdi dir=\"ltr\">(Book 12.3)</bdi>: الإجابة المباشرة هي مشاكل الـ quality، وبعدها العوامل التلاتة."
      },
      {
       "ans": "الحل كان <b>test metrics framework</b> اتعمل مع شركة التأمين بالخطوات دي:<br>• تقييم <b>الوضع الحالي</b>: عن طريق <b>interview questionnaire</b> فيه <b>checklist</b> و<b>rating scale</b>.<br>• جمع <b>آراء الـ stakeholders</b> في workshop واجتماعات يومية مع الـ project team لمراجعة الـ status.<br>• الاتفاق على <b>الـ framework</b> بتاع الـ metrics.<br>• تنفيذ <b>الـ test metric solution</b>، واستخدام الـ framework في الـ <b>knowledge transfer</b> لدعم المشروع. <br><b>النتايج</b>: operational excellence بفضل الـ test metrics، والـ project managers بقوا ياخدوا قرارات على أساس quality and progress metrics، وخطر <b>تأخير الـ schedule</b> قل، والـ quality العالية للـ application فضلت موجودة.",
       "why": "الـ case study في آخر سيكشن <bdi dir=\"ltr\">(Book 12.3)</bdi>: الـ questionnaire وآراء الـ stakeholders والـ framework والتنفيذ والنتايج."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "• <b>القياس حسب احتياج العميل</b>: زي رضا العميل والشكاوى.<br>• <b>نحدد الـ metrics والـ standards الأول</b>: كل metric ليه تعريف وقيمة مستهدفة قبل الشغل.<br>• <b>نقيس الـ process مش الـ product بس</b>: process compliance و reviews و audits بتقارير منتظمة.<br>• <b>نمنع الـ defects</b> مش نكتشفها بس.<br>• <b>نقيس في الـ life cycle كلها</b>: requirements و design و code و test و service.<br>• <b>القرار بالأرقام</b>: زي الـ defect density والـ defect removal rate ومستوى الخدمة.<br>• <b>تحسين مستمر</b>: نقارن بآخر نتايج ونتصرف.<br><b>الـ standards اللي بتطبقها</b>: الـ ISO 9000 والـ CMM / CMMI والـ Six Sigma، وللـ IT services الـ ISO 20000 والـ CobiT.",
       "why": "الكتاب كاتب الـ task من غير إجابة (آخر <bdi dir=\"ltr\">12.3</bdi>). القايمة متجمعة من الـ Unit 12 والـ Unit 13 والـ Unit 14."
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
       "why": "ده تعريف الـ process compliance indicator بالظبط <bdi dir=\"ltr\">(Book 13.2)</bdi>.",
       "ow": [
        null,
        "اختيار False ينفع لو الكلام عن indicator تاني، زي progress اللي بيقيس كمية الشغل في كل phase."
       ]
      },
      {
       "why": "الـ metrics بتبين صحة الـ process والمشروع، وبتشوف الـ quality standards اتحققت بشكل منظم ولا لأ <bdi dir=\"ltr\">(Book 13.2)</bdi>.",
       "ow": [
        null,
        "اختيار False معناه إن المؤسسة هتعتمد على الآراء بس، والـ metrics معمولة أصلاً عشان تقلل الـ subjectivity."
       ]
      },
      {
       "why": "الـ quality measures لازم تبقى flexible ومتعرّفة بوضوح وسهلة الحساب وسهلة الفهم <bdi dir=\"ltr\">(Book 13.2)</bdi>.",
       "ow": [
        "اختيار True عكس الكتاب: مفيش مقاس واحد ينفع لكل المشاريع، فالـ measures الجامدة مش هتناسب الكل.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ defect density بيحدد الأجزاء اللي بتطلع defects كتير في السيستم <bdi dir=\"ltr\">(Book 13.2)</bdi>.",
       "ow": [
        "الـ defect age profile بيقيس الـ defects اللي ماتحلتش خلال فترة.",
        null,
        "الـ stability بيشوف نواتج الـ phase ثابتة كفاية عشان ننقل للي بعدها ولا لأ.",
        "الـ process compliance بيقيس التزام الـ developer بالـ procedures المعتمدة."
       ]
      },
      {
       "why": "الـ metrics اللي بنطلعها من الـ software هي الأساس لقرارات الـ testing والـ design <bdi dir=\"ltr\">(Book 13.2)</bdi>.",
       "ow": [
        "الـ organizational structures بترتب السلطة والـ communication، مش بتدي قياسات للقرارات.",
        "الـ standards بتقول المستوى المطلوب إيه، لكن القياسات اللي بناخد عليها القرار بتيجي من الـ metrics.",
        null,
        "الـ development manager بيقود الـ programmers، لكن أساس القرار هو الـ metrics."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ process compliance بيقيس التزام الـ developer بالـ procedures اللي اتوافق عليها في أول المشروع <bdi dir=\"ltr\">(Book 13.2)</bdi>.",
       "ow": [
        null,
        "الـ defect density بيحدد الأجزاء اللي فيها defects كتير.",
        "الـ complexity بيقيس الكود معقد قد إيه.",
        "مفيش indicator بالاسم ده، ده خلط بين defect density وdefect detection efficiency."
       ]
      },
      {
       "why": "الـ defect removal rate بيقيس عدد الـ defects اللي اتكشفت واتحلت خلال فترة <bdi dir=\"ltr\">(Book 13.2)</bdi>.",
       "ow": [
        "الـ defect density بيحدد الأجزاء اللي فيها defects كتير، ومالوش دعوة بفترة زمنية.",
        "الـ defect age profile بيعد الـ defects اللي <b>ماتحلتش</b> خلال فترة، يعني عكس السؤال.",
        "الـ defect detection efficiency بيعد الـ defects اللي اكتشفناها في phase معينة، مش اللي اتحلت.",
        null
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الـ structure بيحدد <b>الـ testers بيبلّغوا مين</b>، وده بيأثر على صوت الـ quality مسموع قد إيه. وفيه <b>3 أشكال مشهورة</b>:<br>• شكل <b>المشروع الصغير</b>: الـ testers والـ programmers بيبلّغوا الـ <b>development manager</b>. مستويات الإدارة قليلة فالـ communication سهل. العيب: هدف المدير إن الـ software يتعمل، فالـ bug reports ممكن يشوفها تعطيل، إلا لو عنده خبرة ومهتم بالـ quality.<br>• شكل <b>الـ test group والـ development group</b>: كل واحد له lead، والاتنين بيبلّغوا الـ <b>project manager</b>. الرأيين ليهم نفس الأهمية، بس <b>القرار الأخير للـ project manager</b>، وده مش كفاية للأنظمة الـ high-risk أو الـ mission-critical.<br>• شكل <b>الـ test أو الـ QA group اللي بيبلّغ الـ executive management</b>: مستقل عن المشروع، وبيحط standards وبيوصل الـ quality <b>للإدارة العليا مباشرة</b>. بس ماينفعش يحط أهداف quality مش منطقية. <br>ومفيش structure ينفع للكل: <b>one size does not fit all</b>.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 13.1)</bdi>، الرسومات من 13.1 لـ 13.3: ارسم أو سمّي كل structure مع ميزة وعيب."
      },
      {
       "ans": "الـ <b>quality indicators</b> بتوري الـ management حالة المشروع بالأرقام، فيقدر يتصرف بدري. والـ <b>9 indicators</b> هي:<br>• الـ <b>Progress</b>: الشغل اللي الـ developer عمله في كل phase.<br>• الـ <b>Stability</b>: نواتج الـ phase ثابتة كفاية ننقل للي بعدها ولا لأ.<br>• الـ <b>Process compliance</b>: التزام الـ developer بالـ procedures المعتمدة.<br>• الـ <b>Quality evaluation effort</b>: المجهود في التقييم الداخلي للـ quality.<br>• الـ <b>Defect detection efficiency</b>: الـ defects اللي اتكشفت في phase معينة.<br>• الـ <b>Defect removal rate</b>: الـ defects اللي اتكشفت <b>واتحلت</b> خلال فترة.<br>• الـ <b>Defect age profile</b>: الـ defects اللي <b>ماتحلتش</b> خلال فترة.<br>• الـ <b>Defect density</b>: الأجزاء اللي بتطلع defects كتير.<br>• الـ <b>Complexity</b>: تعقيد الكود. <br>كل واحد بيجاوب على سؤال عند المدير. مثال: ماشيين في المعاد؟ الإجابة في progress. أنهي module محتاج testing أكتر؟ الإجابة في defect density. الـ bugs القديمة بتتراكم؟ الإجابة في defect age profile.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 13.2)</bdi>، جزء Software Quality Indicators: الأسماء التسعة ومعنى قصير لكل واحد."
      },
      {
       "ans": "<b>لأ، مختلفين بس مرتبطين ببعض.</b><br>• الـ <b>metric</b> هي <b>قاعدة بنقيس بيها</b> صفة في الـ software، وبتطلع رقم. أمثلة: source lines of code وcyclomatic complexity وعدد صفحات الـ documentation.<br>• الـ <b>indicator</b> هو <b>variable بيتحط في حالة محددة حسب نتايج process</b>، وبيقول للـ management الوضع عامل إيه. أمثلة: progress وstability وdefect removal rate. <br>الفروق:<br>• السؤال: الـ metric بتجاوب على <b>قد إيه؟</b> والـ indicator بيجاوب على <b>ده كويس ولا وحش، ومحتاجين نتصرف؟</b><br>• الاستخدام: الـ metrics أساس قرارات الـ testing والـ design، والـ indicators بترد على <b>اهتمامات الـ management</b>.<br>• الأنواع: الـ metrics يا <b>product</b> (الحجم والصفحات) يا <b>process</b> (الوقت والـ methodology). <br>مثال: معلومة إن فيه 120 defect منهم 30 لسه مفتوحين دي من الـ metrics. لكن إن المشروع حالته مش stable وماينفعش ننقل للـ phase اللي بعدها، ده indicator.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 13.2)</bdi>: أول فقرة فيها التعريفين."
      },
      {
       "ans": "أشهر <b>9 software metrics</b> هي:<br>• الـ <b>Code coverage</b>: أنهي أجزاء من الكود الـ tests شغّلتها.<br>• الـ <b>Bugs per line of code</b>: عدد الـ bugs بالنسبة لحجم الكود.<br>• الـ <b>Cyclomatic complexity</b> (بتاعة McCabe): تعقيد الـ module.<br>• الـ <b>Function point analysis</b>: بتقدّر حجم المشروع وتقيس الـ productivity من الـ functional requirements.<br>• الـ <b>Number of classes and interfaces</b>: حجم الـ object-oriented design.<br>• الـ <b>Cohesion</b>: أجزاء الـ module الواحد مرتبطة ببعض قد إيه (العالي أحسن).<br>• الـ <b>Coupling</b>: كل module معتمد على التانيين قد إيه (القليل أحسن).<br>• الـ <b>Order of growth</b>: وقت التشغيل بيزيد إزاي مع حجم الـ input.<br>• الـ <b>Source lines of code</b>: حجم البرنامج. <br>وهي يا <b>product metrics</b> (الجاهزية والحجم) يا <b>process metrics</b> (الوقت والـ methodology والخبرة). وكل مؤسسة بتختار حسب منتجها وهدفها: شركة ألعاب ممكن تهتم بالـ order of growth، وبنك يهتم بالـ code coverage والـ bugs.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 13.2)</bdi>: الأسماء التسعة. الكتاب معرّف 4 منهم بس في سيكشن 13.4، وباقي المعاني معلومات عامة."
      },
      {
       "ans": "الـ <b>statistical quality assurance</b> معناها إننا نحسّن الـ quality من <b>بيانات الـ defects</b>، والـ quality metrics هي اللي بتدينا البيانات دي:<br>• الـ defects اللي بتظهر في <b>الـ maintenance phase</b> بتتسجل وتتعد.<br>• بنعرف <b>سبب</b> كل defect بالتفصيل، فناخد <b>الـ corrective action الصح</b>.<br>• بتبين <b>الـ defect trends</b>، وده بيساعدنا <b>نخطط للمنع</b>.<br>• بتوضح <b>صحة الـ process والمشروع</b>، والـ quality standards بتتحقق بشكل منظم ولا لأ.<br>• لأنها أرقام <b>بتقلل الـ subjectivity</b>، بس مش بتلغي حكم الإنسان. <br>مثال: اتسجل 100 defect بعد التسليم، 60 منهم من requirements مش واضحة. الـ metric شاورت على الـ requirements phase، فالـ team زوّد requirement reviews وعدّ تاني يشوف الرقم قل ولا لأ. من غير metrics كان هيبقى تخمين.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 13.2)</bdi>: سجّل، اعرف السبب، صلّح، شوف الـ trends، امنع. أرقام المثال من عندنا."
      },
      {
       "ans": "الاتنين بيطلعوا وينزلوا مع بعض: <b>المنتج عالي الجودة بيرضي العميل، والمنتج الضعيف بيزعّله</b>. عشان كده الـ quality هي أهم مقياس لنجاح المشروع.<br>• الـ quality معناها إننا نحقق متطلبات العميل، فرضاه <b>نتيجة مباشرة</b> ليها.<br>• العميل الراضي بيثق في الشركة و<b>بيشتري تاني</b>، واللي مش راضي بيبلّغ عن bugs ويطلب تصليحات ويمشي.<br>• مشاكل العملاء بعد التسليم بنقيسها بالـ metrics وبتوصلنا لـ <b>corrective actions</b> بتعلّي الـ quality تاني. <br>فالـ <b>quality measures</b> لازم تحدد المشاكل وتقترح corrective actions، وتبقى <b>flexible ومتعرّفة بوضوح وسهلة الحساب وسهلة الفهم</b>، ومتاخدش وقت كتير. <br>مثال: app توصيل بيعمل crash عند الدفع بيخسر عملاءه حتى لو شكله جميل، وبعد تصليح الـ defect التقييمات بتتحسن.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 13.2)</bdi>، آخر فقرة: جملة الـ quality العالية والضعيفة وصفات الـ measures الكويسة."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "<b>الـ quality indicators اللي في الـ unit، وهما 9</b><br>• الـ <b>progress</b>: الشغل اللي اتعمل في كل phase.<br>• الـ <b>stability</b>: الـ phase ثابتة كفاية عشان نكمل؟<br>• الـ <b>process compliance</b>: الالتزام بالـ procedures.<br>• الـ <b>quality evaluation effort</b>: مجهود التقييم الداخلي.<br>• الـ <b>defect detection efficiency</b>: عدد الـ defects اللي اتكشفت في phase.<br>• الـ <b>defect removal rate</b>: اللي اتكشف <b>واتحل</b> خلال مدة.<br>• الـ <b>defect age profile</b>: اللي <b>لسه متحلش</b> خلال مدة.<br>• الـ <b>defect density</b>: الأجزاء اللي فيها defects أكتر.<br>• الـ <b>complexity</b>: تعقيد الكود.<br><b>مقاييس الـ complexity</b>: الـ McCabe cyclomatic complexity والـ Halstead.<br><b>وفي الـ keywords كمان</b>: code coverage و coupling و function point analysis.<br><b>خد بالك</b>: الـ removal rate يعني اتحل، والـ age profile يعني لسه متحلش.",
       "why": "موجودة في <bdi dir=\"ltr\">Unit 13, 13.2</bdi> والـ keywords في <bdi dir=\"ltr\">13.4</bdi>. كل اللي في القايمة من الكتاب."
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
       "why": "اليونت بتوصفه إنه طريقة realistic and sensible بتشجع على approach منظم في تطوير المنتج <bdi dir=\"ltr\">(Book Unit 14, Introduction)</bdi>.",
       "ow": [
        null,
        "اختيار False غلط لأن السيستم ده معمول أصلاً عشان الشغل يبقى منظم ويتحسن باستمرار."
       ]
      },
      {
       "why": "الـ standards دي قواعد للـ development والـ testing والـ maintenance بتوع الـ software <bdi dir=\"ltr\">(Book 14.3)</bdi>.",
       "ow": [
        "اختيار True بيتكلم عن حاجة تانية: الـ standards دي عن الـ software والـ processes بتاعته، مش الأجهزة.",
        null
       ]
      },
      {
       "why": "الـ CMM بيقيس maturity الـ development process وبيوجّه الشركات إزاي تحسّن الـ software quality <bdi dir=\"ltr\">(Book 14.1)</bdi>.",
       "ow": [
        "اختيار True بيتجاهل الفوايد: الشركات بتعرف بالـ CMM مستواها، وتتحسن خطوة خطوة، وتجيب تمويل للمشاريع.",
        null
       ]
      },
      {
       "why": "الـ maturity model ينفع يتستخدم كـ model للـ evaluation وguide للـ analysis <bdi dir=\"ltr\">(Book 14.1)</bdi>.",
       "ow": [
        null,
        "اختيار False معناه إنه للتحسين بس، لكن المؤسسات بتستخدم الـ levels كمان عشان تقيّم وضعها الحالي."
       ]
      },
      {
       "why": "الـ CMM معمول أساسًا لشركات الـ software development <bdi dir=\"ltr\">(Book 14.1)</bdi>.",
       "ow": [
        null,
        "اختيار False مش صح: الـ CMM بينفع في مجالات قريبة زي الـ project والـ risk management، بس أساسه الـ software development."
       ]
      },
      {
       "why": "الـ CMMI طلع في 2002 عشان يحسّن استخدام الـ maturity models في الـ software engineering <bdi dir=\"ltr\">(Book 14.1.1)</bdi>.",
       "ow": [
        null,
        "اختيار False محتاج تاريخ أو هدف تاني، والكتاب كاتب ده بالظبط. والـ CMMI بيغطي الـ software والـ systems engineering."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ CMM هو طريقة التقييم المنتشرة والمفضلة للـ software <bdi dir=\"ltr\">(Book 14.1)</bdi>.",
       "ow": [
        "الـ ISO 9000 مجموعة quality standards عامة لأي مؤسسة، مش طريقة تقييم للـ software.",
        null,
        "الـ ISO/IEC 12207 هو standard للـ software life cycle processes.",
        "الـ Key Process Area جزء جوه الـ CMM: مجموعة أنشطة مرتبطة بتحقق goals."
       ]
      },
      {
       "why": "الخمسة هم Initial وRepeatable وDefined وQuantitatively Managed وOptimizing <bdi dir=\"ltr\">(Book 14.1.1)</bdi>.",
       "ow": [
        "تلاتة قليل، كده هنقف عند Defined.",
        "تمانية ده عدد الـ quality management principles في الـ ISO 9000.",
        "عشرين ده عدد الـ crucial elements في الـ ISO 9000.",
        null
       ]
      },
      {
       "why": "في Level 1 الـ processes مش منظمة كويس وبتتغير بسرعة <bdi dir=\"ltr\">(Book 14.1.1)</bdi>.",
       "ow": [
        null,
        "الـ internal quality audits عنصر في الـ ISO 9000، مش وصف Level 1.",
        "الـ capability baselines بتظهر في Level 4 بس، يعني Quantitatively Managed.",
        "إدارة الـ suppliers من تحسينات Level 2، يعني Repeatable."
       ]
      },
      {
       "why": "الـ ISO 9000 مجموعة standards مكتوبة نشرتها الـ International Organization for Standardization <bdi dir=\"ltr\">(Book 14.2)</bdi>.",
       "ow": [
        "الـ CMM اتعمل في الـ SEI وCarnegie Mellon University تحت وزارة الدفاع الأمريكية.",
        "الـ SPICE مشروع عشان يعمل طريقة standard لتقييم الـ software process.",
        null,
        "الـ CMMI هو تطوير الـ CMM في 2002 للـ software والـ systems engineering."
       ]
      },
      {
       "why": "الـ SPICE يعني <bdi dir=\"ltr\">Software Process Improvement for Capability Determination</bdi>، وبيدعم الـ international standards لتقييم الـ software process <bdi dir=\"ltr\">(Book 14.3)</bdi>.",
       "ow": [
        "الـ ISO 9000 معايير quality assurance عامة، مش مشروع لتقييم الـ process.",
        null,
        "الـ SEI هو المعهد اللي شارك في عمل الـ CMM.",
        "الـ CMM هو الـ maturity model بالـ 5 levels، والـ SPICE مبادرة تانية من ISO وIEC."
       ]
      },
      {
       "why": "الـ ISO 9000 فيه 20 عنصر أساسي، من management responsibility لحد statistical techniques <bdi dir=\"ltr\">(Book 14.2)</bdi>.",
       "ow": [
        null,
        "تمانية ده عدد الـ quality management principles، زي customer focus وleadership.",
        "خمسة ده عدد الـ maturity levels في الـ CMM.",
        "الرقم 29 ده عدد الـ processes في الـ ISO/IEC 15504."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الـ CMM فيه 5 levels من Initial لحد Optimizing، وماينفعش تنط مستوى <bdi dir=\"ltr\">(Book 14.1)</bdi>.",
       "ow": [
        "مستوى واحد يعني Initial بس، اللي كل المؤسسات بتبدأ منه.",
        "اتنين يعني هنقف عند Repeatable، مستوى الـ project management الأساسي.",
        "تلاتة يعني هنقف عند Defined وننسى Quantitatively Managed وOptimizing.",
        null
       ]
      },
      {
       "why": "ده الاسم الكامل في الكتاب <bdi dir=\"ltr\">(Book 14.3)</bdi>.",
       "ow": [
        null,
        "آخر كلمة غلط: المفروض Determination مش Evaluation.",
        "فيه كلمتين غلط: المفروض Process مش Procedure، وDetermination مش Evaluation.",
        "كلمة Procedure غلط: الـ SPICE بيقيّم الـ software process."
       ]
      },
      {
       "why": "دي الجهة اللي بتنشر الـ ISO 9000، والاسم المختصر من الكلمة اليوناني isos يعني متساوي <bdi dir=\"ltr\">(Book 14.2)</bdi>.",
       "ow": [
        null,
        "حرف الـ S مش software: معايير ISO بتنفع لأي نوع مؤسسة.",
        "الـ ISO جهة دولية مش هندية.",
        "حرف الـ I يعني International، والجهة دي بتكتب standards مش بتدير operations."
       ]
      },
      {
       "why": "مشروع SPICE بدأ في 1993 عشان يعمل طريقة standard لتقييم الـ software process <bdi dir=\"ltr\">(Book 14.3)</bdi>.",
       "ow": [
        "سنة 1985 بدري، المشروع بدأ بعدها بـ 8 سنين.",
        "سنة 1995 متأخرة سنتين، المشروع كان بدأ خلاص.",
        "سنة 2005 متأخرة أوي، ده حتى الـ CMMI (في 2002) طلع بعد SPICE.",
        null
       ]
      },
      {
       "why": "الـ leadership ليها دور مهم جدًا في تحقيق أهداف المؤسسة (الـ principle التاني في ISO) <bdi dir=\"ltr\">(Book 14.2)</bdi>.",
       "ow": [
        null,
        "الـ customer focus هو الـ principle الأول: عن فهم احتياجات العميل وتحقيقها، مش الصفة اللي بتوصل للأهداف.",
        "الممولين طرف من الأطراف المهتمة بس، والـ finance relations مش من مبادئ ISO.",
        "المبدأ الخاص بالموظفين هو involvement of people، والـ hiring structure مش مذكورة."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "ans": "الـ <b>CMM</b> (Capability Maturity Model) هو model standard <b>بيوصف ويقيس maturity الـ software development process في الشركة</b>. ومنتشر ومفضل لأنه:<br>• سهل <b>وبسيط في التحليل</b>، 5 levels واضحة من CMM1 لـ CMM5.<br>• ماشي <b>incremental</b>: الشركة بتعرف مستواها وتطلع خطوة خطوة من غير ما تنط.<br>• بينفع <b>لأي شركة software</b>، من startup لشركة كبيرة.<br>• مديرين كتير <b>عارفينه</b>، وبيشرح ليهم مشاكل الـ IT.<br>• بيساعد في <b>تمويل المشاريع</b>.<br>• الشركات الكبيرة والحكومات بتستخدمه عشان <b>تقارن نفسها</b> بغيرها.<br>• مصدره موثوق: الـ <b>SEI وCarnegie Mellon University</b> تحت وزارة الدفاع الأمريكية. <br>والكتاب بيقول إن من 1987 عدد الشركات اللي بتستخدم CMM بيتضاعف كل 5 سنين.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 14.1)</bdi>، وفوايد الـ CMM في <bdi dir=\"ltr\">(Book 14.1.1)</bdi>."
      },
      {
       "ans": "الـ <b>maturity model</b> هو مجموعة <b>structured levels بتبين الـ processes والـ practices والـ behavior بتوصل للنتيجة المطلوبة بكفاءة قد إيه</b>. وبيتستخدم كـ <b>model للـ evaluation</b> و<b>guide للـ analysis</b>. <br>والـ CMM مثال واضح، <b>أجزاؤه</b> جوه بعض:<br>• الـ <b>Maturity levels</b> (خمسة) بتبين الـ <b>process capability</b>.<br>• كل level جواه <b>Key Process Areas</b>: مجموعات أنشطة مرتبطة ببعض.<br>• كل area ليها <b>goals</b> ومتكونة من <b>common features</b> بتبين التطبيق ناجح ودايم ولا لأ.<br>• الـ common features جواها <b>key practices</b>، وهي الـ guideline الأساسية للتحسين. <br>الـ levels مترتبة: <bdi dir=\"ltr\"><b>Initial, Repeatable, Defined, Quantitatively Managed, Optimizing</b></bdi>. وكل level أساس للي بعده، فماينفعش تنط. مثال: شركة ماتقدرش تدير الـ processes بالإحصاء (level 4) قبل ما يبقى عندها standard processes تقيسها (level 3).",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 14.1)</bdi>: ملاحظة <bdi dir=\"ltr\">\"A Maturity Model\"</bdi> ورسمة 14.1."
      },
      {
       "ans": "الـ <b>5 مراحل</b> بتنقل الشركة من حالة فوضى لحالة منظمة:<br>• المرحلة الأولى <b>Initial</b>: الـ processes مش منظمة وبتتغير بسرعة. الشغل reactive، والـ project management مش ثابت، والأهداف كتير مابتتحققش.<br>• المرحلة التانية <b>Repeatable</b>: <b>project management</b> أساسي (project plan والتحكم في الـ requirements وإدارة تغييرات المنتج). والـ practices الناجحة ينفع تتكرر.<br>• المرحلة التالتة <b>Defined</b>: المؤسسة عندها <b>standard processes</b> خاصة بيها، وكل مشروع بيفصّل منها الـ process بتاعته.<br>• المرحلة الرابعة <b>Quantitatively Managed</b>: التحكم بـ <b>statistical and quantitative techniques</b>، فالـ performance متوقع.<br>• المرحلة الخامسة <b>Optimizing</b>: <b>تحسين مستمر</b> بتغييرات incremental وinnovative بتتقاس على أهداف رقمية، وبنشيل الأسباب المشتركة للـ defects. <br>والشركة لازم تعدي كل level عشان توصل للي بعده.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 14.1.1)</bdi>، رسمة 14.2: اسم الـ level وكلمته المهمة (reactive ثم project management ثم standard ثم statistics ثم improvement)."
      },
      {
       "ans": "الـ CMM بيصوّر النمو لأن الـ 5 levels <b>بتوصف المؤسسة بتتغير إزاي من حالة فوضى لحالة منظمة</b>، وإيه اللي بيختلف في كل خطوة:<br>• من <b>Level 1 لـ 2</b>: من شغل ad-hoc لـ <b>basic management control</b>: المشاريع بتتخطط وتتتابع.<br>• من <b>Level 2 لـ 3</b>: من نجاح بيتكرر في مشروع لـ <b>standard processes معرّفة</b> للمؤسسة كلها ومعاها training.<br>• من <b>Level 3 لـ 4</b>: من تحكم qualitative لتحكم <b>quantitative</b> بـ capability baselines.<br>• من <b>Level 4 لـ 5</b>: من processes ثابتة ومتوقعة لـ <b>تحسين مستمر</b> بيشيل أسباب الـ defects. <br>والـ SEI بيقول إن الـ <b>predictability والـ effectiveness والـ control</b> بيتحسنوا كل ما المؤسسة تطلع. والتغيير <b>incremental</b> ومفيش نط، فالـ level الحالي بيقول المؤسسة كبرت لحد فين وتغيّر إيه بعد كده. <br>مثال: في level 1 المشروع معتمد على developer شاطر، وفي level 3 أي team يقدر يمشي على الـ standard process.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 14.1.1)</bdi>، رسمة 14.2 وجدول 14.1: اشرح التغيير بين الـ levels مش الـ levels بس."
      },
      {
       "ans": "الـ ISO 9000 بيدي المؤسسة <b>quality practices مكتوبة ومقبولة دوليًا</b>. ولما تطبقه بتوصل للـ excellence بـ 3 طرق:<br>• عن طريق <b>الـ 20 element</b>: بتتحكم في الشغل من أوله لآخره. الـ management بيحط الـ quality policy، واحتياجات العميل بتتكتب في الـ contract review، والـ processes عليها control، والمنتجات بتتفحص، والـ defects بتتصلح وتتمنع، والموظفين بيتدربوا، وكل حاجة <b>documented</b>.<br>• عن طريق <b>الـ 8 principles</b>: customer focus وleadership وinvolvement of people وprocess approach وsystem approach و<b>continuous improvement</b> وfactual decisions وعلاقات كويسة مع الـ suppliers.<br>• عن طريق <b>audits داخلية وخارجية منتظمة</b>: بتتأكد إن القواعد ماشية، والـ reports بتتستخدم في التحسين. <br><b>النتيجة</b>: منتجات ثابتة وآمنة وreliable، وعملاء راضيين، وهدر أقل، واعتراف دولي. ولازم الـ 20 element يتجمعوا في الوقت الصح عشان يكوّنوا <b>quality system</b> واحد فعال.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 14.2)</bdi>: الـ elements والـ principles والـ audits وبعدهم النتيجة."
      },
      {
       "ans": "الـ <b>ISO 9000</b> مجموعة standards مكتوبة من الـ International Organization for Standardization. والاسم من الكلمة اليوناني <b>isos يعني متساوي</b>: هدفه إن الـ quality assurance يبقى ليها معنى واحد في العالم كله. وبيجيب quality كويسة لأنه:<br>• عام <b>generic</b>: بينفع لأي مؤسسة وأي منتج أو خدمة.<br>• الـ <b>20 element</b> بتوعه لازم يبقوا <b>documented</b> بالكامل، فالـ quality مش متوقفة على أشخاص.<br>• بيتحكم في <b>الـ purchasing والـ processes والـ inspection and testing</b>، فالأخطاء بتبان بدري.<br>• عنصر <b>Control of non-conforming product</b> بيفصل المرفوض عن المقبول، و<b>corrective and preventive action</b> بيشيل السبب الأصلي.<br>• الـ <b>internal audits والـ training والـ records</b> بيخلوا السيستم شغال على طول.<br>• العملاء بيثقوا في standard معروف، فالـ <b>satisfaction والسمعة</b> بيتحسنوا. <br>مثال: مصنع بيوصل لدفعة فيها عيب من الـ records، فيرفض الدفعة دي بس ويصلح السبب.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 14.2)</bdi>: التعريف ومعنى isos وبعدهم أمثلة من الـ 20 element."
      },
      {
       "ans": "الـ ISO فيه <b>8 quality management principles</b>، وكل واحد بيحسّن ناحية في المؤسسة:<br>• مبدأ <b>Customer focus</b>: نفهم احتياجات العميل ونحققها ونزيد عليها، فيبقى فيه loyalty ويشتري تاني.<br>• مبدأ <b>Leadership</b>: القادة بيعملوا بيئة تخلي الناس تشارك بالكامل.<br>• مبدأ <b>Involvement of people</b>: موظفين متحمسين بيشاركوا خبرتهم ويبتكروا.<br>• مبدأ <b>Process approach</b>: إدارة الأنشطة والـ resources كـ process بتدي نتايج ثابتة.<br>• مبدأ <b>System approach to management</b>: الـ processes المرتبطة بتتدار كسيستم واحد.<br>• مبدأ <b>Continuous improvement</b>: هدف دايم إن الـ performance يتحسن.<br>• مبدأ <b>Factual approach to decision making</b>: القرارات على أساس تحليل data.<br>• مبدأ <b>Mutually beneficial supplier relationships</b>: الطرفين بيكسبوا. <br>مع بعض بيغطوا العملاء والقادة والموظفين والـ processes والـ data والـ suppliers، فمفيش ناحية منسية. والكتاب بينصح نمشي عليهم <b>بالترتيب</b>، والتطبيق بيختلف حسب المؤسسة وتحدياتها.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 14.2)</bdi>، جزء Quality Management Principles in ISO: الأسماء التمانية بالترتيب وفايدة كل واحد."
      },
      {
       "ans": "أقرب element للـ testing هو <b>رقم 10، Inspection and Testing</b>. المنتجات بتتفحص وتتختبر على <b>3 مراحل</b>: <b>receiving وin-process وfinal</b> inspection، والـ records بتتحفظ كجزء من الـ quality system. <br>وفيه elements تانية بتساعد الـ testing:<br>• رقم 11، <b>Inspection, Measuring and Test Equipment</b>: الأجهزة لازم تتعمل لها calibration بانتظام وتتسجل.<br>• رقم 12، <b>Inspection and Test Status</b>: المنتج اللي اتفحص لازم يبقى سهل تعرفه.<br>• رقم 13، <b>Control of Non-Conforming Product</b>: نعمل إيه في اللي فشل.<br>• رقم 14، <b>Corrective and Preventive Action</b>: نلاقي السبب الأصلي ونمنعه يتكرر. <br>في الـ software المراحل التلاتة زي فحص component اشتريناه لما يوصل، والـ unit والـ integration testing أثناء الـ development، والـ system test قبل الـ release، والـ test status هي نتيجة الـ pass/fail (التشبيه من عندنا).",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 14.2)</bdi>، الـ elements من 10 لـ 14، والإجابة الأساسية رقم 10."
      },
      {
       "ans": "ده جزء من <b>element رقم 13، Control of Non-Conforming Product</b>. وهو عن المواد أو المنتجات اللي <b>مش مطابقة للـ specifications</b>. والـ procedure اللي هكتبها:<br>• نحدد <b>الحاجة اللي فشلت</b> في الـ inspection ونحط عليها label.<br>• نفصلها <b>عن الإنتاج المقبول</b> عشان ماتتستخدمش بالغلط.<br>• نسجلها <b>في الـ records</b>: الصنف والتاريخ ومين فحص وسبب الرفض.<br>• نقرر هنعمل إيه: <b>rework</b> ولا <b>ترجع للـ supplier</b>.<br>• نفحصها <b>تاني</b> بعد الـ rework قبل ما نقبلها. <br>ومرتبط بيه <b>element رقم 14، Corrective and Preventive Action</b>، اللي بيدور على <b>السبب الأصلي</b> عشان الرفض مايتكررش. مثال: دفعة شاشات فيها dead pixels بيتحط عليها label وتتنقل لمخزن منفصل وترجع للـ supplier.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 14.2)</bdi>، element رقم 13: نفصلها عن المقبول وبعدها rework أو ترجع للـ supplier. ونفس الإجابة في كويز Lecture 7 على الموقع."
      },
      {
       "ans": "الـ <b>software engineering standards</b> مجموعة قواعد محددة للـ <b>development والـ testing والـ maintenance</b> بتوع الـ software. وبتحسّن الشغل لأن:<br>• الكل بيمشي على <b>نفس الـ processes والـ activities والـ tasks المعترف بيها</b>، فالنتايج ثابتة.<br>• بتغطي <b>الـ life cycle كله</b> مش الـ coding بس.<br>• بتعمل <b>فهم مشترك</b> بين الشركات والعملاء والـ suppliers.<br>• فيها خبرة متجربة، فالشركة مابتكررش أخطاء معروفة.<br>• الشركات ينفع <b>تتقيّم وتتقارن</b> بنفس الطريقة في العالم كله، وده بيساعد التجارة. <br>أمثلة:<br>• مجموعة <b>IEEE Software Engineering Standard Collection</b>: الـ IEEE group بدأ سنة <b>1976</b>.<br>• معيار <b>ISO/IEC 12207</b>: الـ software life cycle processes، ومن أكتر الـ standards استخدامًا.<br>• معيار <b>ISO/IEC 15504 (SPICE)</b>: تقييم الـ software process. <br>والمؤسسات دلوقتي بتسيب الـ standards المحلية وبتمشي على <b>الـ international</b>.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 14.3)</bdi>: التعريف والأسباب والأمثلة التلاتة."
      },
      {
       "ans": "الـ <b>SPICE</b> يعني <bdi dir=\"ltr\">Software Process Improvement for Capability Determination</bdi>، وهو مبادرة من <b>ISO وIEC</b> بدأت في <b>1993</b>، والـ standard بتاعه <b>ISO/IEC 15504</b>. وجاب quality كويسة لأنه:<br>• عمل <b>طريقة standard واحدة لتقييم الـ software process</b>، فالنتايج ينفع تتقارن.<br>• بيبين كل process قدرتها قد إيه على <b>6 capability levels</b>: <bdi dir=\"ltr\">0 Incomplete, 1 Performed, 2 Managed, 3 Established, 4 Predictable, 5 Optimizing</bdi>.<br>• بيغطي <b>29 process في 5 مجالات</b>: customer-supplier وengineering وsupport وmanagement وorganization، فالأماكن الضعيفة بتبان.<br>• بيدعم <b>الـ process improvement</b>: قيّم، لاقي الضعف، حسّن، قيّم تاني.<br>• بيدعم <b>الـ capability determination</b>: المشتري يقدر يقيّم الـ process بتاعة الـ supplier قبل العقد. <br>مثال: شركة لقت الـ testing process عندها في level 1 (Performed)، فبدأت تخطط ليها وتتابعها لحد ما وصلت level 2 (Managed).",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 14.3)</bdi>: الـ ISO/IEC 15504، الـ process dimension والـ capability dimension."
      },
      {
       "ans": "الـ SPICE يعني <bdi dir=\"ltr\"><b>Software Process Improvement for Capability Determination</b></bdi>. و<b>أهدافه التلاتة</b> هي:<br>• عمل <b>framework يبقى standard</b> لتقييم الـ software process <bdi dir=\"ltr\">(set up a working frame)</bdi>.<br>• تنفيذ <b>تقييمات للمؤسسات</b> للـ standards الجديدة <bdi dir=\"ltr\">(perform organizational assessments)</bdi>، يعني نجربها في مؤسسات حقيقية.<br>• دعم <b>نقل تكنولوجيا</b> الـ software process assessment لشركات الـ software في العالم كله <bdi dir=\"ltr\">(technology transfer)</bdi>. <br>باختصار: <b>ابني</b> الـ standard، <b>جرّبه</b>، <b>انشره</b>. والمشروع بدأ في <b>1993</b> من ISO وIEC، والـ standard بتاعه <b>ISO/IEC 15504</b>.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 14.3)</bdi>: التلات نقط دول بالظبط، ونوتس Lecture 7 على الموقع كاتباهم بكلام أقصر."
      },
      {
       "ans": "الـ SPICE standard، يعني <b>ISO/IEC 15504</b>، بيتستخدم كـ guideline لأنه بيقول للمشروع <b>يعمل processes إيه وبمستوى قد إيه</b>. وله <b>بُعدين</b>:<br>• بُعد <b>الـ process</b>: فيه 29 process في 5 أنواع: customer-supplier (5) وengineering (7) وsupport (8) وmanagement (4) وorganization (5).<br>• بُعد <b>الـ capability</b>: من level 0 لـ 5، من Incomplete لـ Optimizing، وبيتحكم عليه بـ <b>9 process attributes</b> زي process performance وwork product management وprocess measurement وprocess optimization. <br>فالمشروع يقدر:<br>• يستخدم قايمة الـ processes كـ <b>checklist</b> عشان ماينساش حاجة.<br>• يقيس <b>الـ capability</b> بتاعة كل process.<br>• يحسّن <b>الأضعف الأول</b>.<br>• يقيّم <b>الـ supplier</b> قبل ما يشتغل معاه. <br>والكتاب بيقول إن تنفيذ الـ 29 process دول كويس مطلوب عشان توصل <b>capability level 5 في الـ CMM</b>.",
       "why": "سيكشن <bdi dir=\"ltr\">(Book 14.3)</bdi> وجدول 14.2: البُعدين، ومجموع الـ processes <bdi dir=\"ltr\">5+7+8+4+5 = 29</bdi>، والـ levels من 0 لـ 5."
      },
      {
       "ans": "الـ framework إدّى الشركة <b>وصف للـ process الناضجة والقادرة</b> وطريق توصلها:<br>• معرفة <b>المشاكل</b>: بطريقة الـ CMM الـ verified الخبراء عرفوا المشاكل بسرعة وعملوا <b>roadmap</b> للتحسين.<br>• التعلم: <b>CMM training</b> وlearning sessions متكررة وجلسات استشارية ساعدوا في تعريف processes جديدة وتطوير الموجودة، فالتحسين فضل مستمر.<br>• اختيار <b>الـ practices</b>: الـ integrated model حدد الـ practices المطلوبة على levels من <b>unrepeatable لحد established وwell-managed</b>.<br>• المشي على <b>طريق واضح</b>: اقترح paths معروفة للـ levels الأعلى، والـ core team كان من ناس خبرة في CMM.<br>• التفصيل <b>على الشركة</b>: الـ processes اتعدلت عشان تناسب الـ business model. <br><b>النتايج</b>: كفاءة عالية في وقت قصير، وقدرة المديرين على <b>التقييم</b> اتحسنت، والمشاريع بقى فيها <b>visibility</b> أكتر، ورسايل الشكر من العملاء زادت كتير.",
       "why": "الـ case study بعد سيكشن <bdi dir=\"ltr\">(Book 14.3)</bdi>: الـ roadmap والـ training والـ practices والطريق والنتايج."
      }
     ]
    },
    {
     "items": [
      {
       "ans": "مثال استخدام لكل principle:<br>• الـ <b>customer focus</b>: متجر أونلاين يقيس رضا العملاء ويصلّح أكتر شكوى بتتكرر.<br>• الـ <b>leadership</b>: إدارة مستشفى تحدد أهداف quality واضحة وتوفر الموارد.<br>• الـ <b>involvement of people</b>: عمال المصنع يقترحوا تحسينات ويتدربوا.<br>• الـ <b>process approach</b>: شركة software تتعامل مع الـ requirements والـ coding والـ testing كـ processes ليها inputs و outputs ومسؤول.<br>• الـ <b>system approach to management</b>: شركة طيران تدير الحجز والصيانة والأطقم كـ system واحد.<br>• الـ <b>continuous improvement</b>: بنك يراجع وقت الخدمة كل شهر ويحط هدف أحسن.<br>• الـ <b>factual approach to decision making</b>: call centre يزوّد موظفين حسب بيانات الانتظار.<br>• الـ <b>mutually beneficial supplier relationships</b>: شركة عربيات تشارك خططها مع الموردين.<br><b>النتيجة</b>: جودة ثابتة وثقة أكتر، وكل منظمة بتطبق بطريقتها.",
       "why": "المبادئ التمانية من الكتاب <bdi dir=\"ltr\">(Unit 14, 14.2)</bdi>، والأمثلة من عندنا."
      }
     ]
    }
   ]
  }
 ]
};

// Final 2026/2027: Arabic for its copies in the lecture quizzes, in the same order as papers/qa.js (after the midterm's, before the book's)
AR.qa.lectures[8].quiz.splice(15, 0, ...[
 [
  "صح. كلمات statistics و variation و defects معناها Six Sigma (L8). وفي جدول المحاضرة: الـ Lean بيشيل الـ waste، والـ Six Sigma بيقلل الـ variation (L10).",
  "الـ Lean بيشيل الـ waste ويسرّع الشغل (L10).",
  "الـ 5S بينظّم مكان الشغل، ومش بيستخدم إحصا.",
  "الـ Kaizen تحسينات صغيرة مستمرة، مش إحصا."
 ]
]);
AR.qa.lectures[9].quiz.splice(7, 0, ...[
 [
  "الـ unit testing بـ <bdi dir=\"ltr\">7%</bdi> والـ integration بـ <bdi dir=\"ltr\">8%</bdi> في رسمة السلايد (L9).",
  "الـ coding بـ <bdi dir=\"ltr\">5%</bdi> بس (L9).",
  "صح. الـ maintenance بتاخد <bdi dir=\"ltr\">40–70%</bdi> من تكلفة الـ life cycle، و<bdi dir=\"ltr\">67%</bdi> في رسمة السلايد (L9). الميدترم كان كاتب السؤال ده والاختيارات أنواع الـ maintenance الأربعة. هنا الاختيارات stages فعلًا، فالإجابة واضحة.",
  "الـ design بـ <bdi dir=\"ltr\">6%</bdi> (L9)."
 ],
 [
  "الـ adaptive بتمشي مع تغيير البيئة (L9).",
  "صح. كلمة fault أو bug معناها corrective (L9).",
  "الـ perfective بتضيف أو بتحسّن features (L9).",
  "الـ preventive بتتحرك قبل ما الـ fault يعمل مشكلة (L9)."
 ],
 [
  "الـ corrective بتصلّح faults (L9).",
  "صح. كلمتين compatible و environment معناهم adaptive. وهدفها في جدول المحاضرة هو maintain compatibility (L9).",
  "الـ perfective بتمشي ورا طلبات الـ users، مش البيئة (L9).",
  "الـ preventive بتقلل مخاطر المستقبل (L9)."
 ],
 [
  "الـ corrective بترجّع الكود للـ requirements المكتوبة، ومش بتضيف جديد (L9).",
  "الـ adaptive بترد على تغيير في البيئة، مش في احتياجات الـ user (L9).",
  "الـ preventive بتجهّز لمشاكل المستقبل (L9).",
  "صح. الـ user requirements الجديدة أو المتغيرة هي تعريف الـ perfective (L9)."
 ],
 [
  "الـ corrective بتشتغل بعد ما المشكلة تحصل (L9).",
  "الـ adaptive بتشتغل لما البيئة تتغير (L9).",
  "الـ perfective بتحسّن الـ features والـ performance (L9).",
  "صح. كلمة future معناها preventive. وهدفها في جدول المحاضرة هو reduce future risks (L9)."
 ]
]);
AR.qa.lectures[10].quiz.splice(2, 0, ...[
 [
  "صح. الـ DMAIC بيبدأ بتكوين team (L8)، والناس اللي بتعمل الشغل هي اللي عارفة الـ waste والـ defects فين ‡. والتلات اختيارات التانية غلط من المحاضرة نفسها.",
  "كلمة exclusively هي الفخ. التوفير واحد من المكاسب، بس الهدف رضا العميل و waste أقل و defects أقل (L10).",
  "بيبدأوا بالمشكلة (Define). والحل بييجي بس في الـ Improve (L8).",
  "مفيش مدة ثابتة، الوقت على حسب المشكلة."
 ],
 [
  "الـ defect هو bug في الـ product. الـ waste هنا هو تكرار الفحص (L10).",
  "الـ overproduction إنك تعمل أكتر من المطلوب، زي features محدش طلبها (L10).",
  "صح. إنك تفحص نفس الوحدة كذا مرة ده شغل أكتر من اللي العميل محتاجه. المحاضرة مسمياه over-processing (L10)، والـ extra-processing هو نفسه.",
  "الـ inventory شغل واقف ماخلصش، زي كود ماتعملوش merge (L10)."
 ],
 [
  "صح. الـ Lean بيزوّد الـ customer value عن طريق إنه يشيل الـ waste (L10).",
  "الـ Six Sigma بيشتغل على الـ variation والـ defects (L10).",
  "الـ 5S أداة واحدة بتنظّم مكان الشغل. الـ model كله هو الـ Lean.",
  "الـ Kaizen أداة واحدة: تحسينات صغيرة مستمرة. الـ model كله هو الـ Lean."
 ]
]);
