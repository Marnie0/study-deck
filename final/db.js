// Final-exam revision for db: every lecture, exam-focused summary in English and Egyptian Arabic per point. Merged by build.mjs.
window.FINAL = window.FINAL || {};
FINAL.db = {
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
  10,
  11
 ],
 "scope": "All 11 lectures",
 "scope_ar": "كل الـ 11 محاضرات",
 "sections": [
  {
   "lec": 1,
   "h": "The words you must define",
   "ar_h": "التعريفات اللي لازم تحفظها",
   "pts": [
    [
     "<b>Database:</b> logically coherent collection of related data with inherent meaning; represents the <b>miniworld (UoD)</b>; built for a specific purpose.",
     "الـ database بيانات <b>مرتبطة وليها معنى</b>، بتمثل الـ <b>miniworld</b>، ومعمولة لغرض محدد."
    ],
    [
     "<b>DBMS:</b> collection of programs that enables users to <b>create and maintain</b> a database. Database + DBMS software = database system.",
     "الـ DBMS <b>مجموعة برامج</b> لعمل الـ database وصيانتها، والاتنين مع بعض اسمهم database system."
    ],
    [
     "<b>Define</b> = types, structures, constraints. <b>Construct</b> = store the data. <b>Manipulate</b> = query, update, reports. <b>Share</b> = many users at once.",
     "أربع أفعال: الـ define للشكل، والـ construct للتخزين، والـ manipulate للأسئلة والتعديل، والـ share للكل سوا."
    ],
    [
     "<b>Meta-data:</b> database definition, stored in the <b>catalog / dictionary</b>.",
     "الـ meta-data تعريف الـ database، ومكانه الـ <b>catalog</b>."
    ],
    [
     "<b>Query:</b> data is retrieved. <b>Transaction:</b> data may be read and written.",
     "الـ query قراية، والـ transaction قراية وكتابة."
    ],
    [
     "<b>Data abstraction:</b> allows <b>program-data</b> and <b>program-operation</b> independence. <b>View:</b> subset of the database, or virtual data that is derived and not stored.",
     "الـ abstraction بتسمح بنوعين من الـ independence، وهم الـ <b>program-data</b> والـ <b>program-operation</b>. والـ view جزء من الـ database أو بيانات virtual مش متخزنة."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Pairs that get mixed up",
   "ar_h": "حاجات بتتلخبط مع بعض",
   "pts": [
    [
     "<b>System protection:</b> hardware or software malfunction (crashes). <b>Security protection:</b> unauthorized or malicious access.",
     "الـ system ضد <b>الأعطال</b>، والـ security ضد <b>الناس</b> من غير صلاحية."
    ],
    [
     "<b>Isolation:</b> each transaction appears to run alone. <b>Atomicity:</b> all operations or none. Example: A = 500 sends 100 to B = 200; the result is 400 and 300, or after a crash 500 and 200.",
     "الـ isolation كأنها لوحدها، والـ atomicity الكل أو ولا حاجة. مثال: تحويل 100 يخلي الحسابين 400 و 300، ولو حصل عطل يرجعوا 500 و 200."
    ],
    [
     "<b>Normalization:</b> each item in one place. <b>Denormalization:</b> controlled redundancy for faster queries.",
     "الـ normalization من غير تكرار، والـ denormalization تكرار مقصود للسرعة."
    ],
    [
     "<b>OLTP:</b> many daily transactions. <b>OLAP:</b> analysis for decision making.",
     "الـ OLTP شغل يومي، والـ OLAP تحليل للقرارات."
    ],
    [
     "<b>Database designer</b> = actor on the scene. <b>DBMS system designer</b> = worker behind the scene.",
     "الـ database designer من الـ actors، والـ DBMS system designer من الـ workers."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Lists to write in order",
   "ar_h": "القوايم بالترتيب",
   "pts": [
    [
     "<b>Design phases:</b> (1) requirements specification and analysis, (2) conceptual: entities and relationships, ER diagram, (3) logical: relations, schema, (4) physical: implementation on the target DBMS.",
     "المراحل: (1) المتطلبات. (2) الـ conceptual وناتجه ER. (3) الـ logical وناتجه schema. (4) الـ physical وهو التنفيذ على الـ DBMS."
    ],
    [
     "<b>Actors:</b> DBA (authorize, coordinate and monitor, acquire), database designers, end users, system analysts (requirements), application programmers (programs).",
     "الـ actors خمسة: DBA و designers و end users و analysts و programmers."
    ],
    [
     "<b>End users:</b> casual, naive or parametric (bank teller), sophisticated (engineer), standalone (tax package).",
     "الـ end users أربعة: casual، و parametric زي موظف البنك، و sophisticated زي المهندس، و standalone زي برنامج الضرايب."
    ],
    [
     "<b>Behind the scene:</b> DBMS system designers and implementers, tool developers, operators and maintenance personnel.",
     "الـ workers تلاتة: اللي بيعملوا الـ DBMS، واللي بيعملوا الأدوات، واللي بيشغلوا ويصينوا."
    ],
    [
     "<b>Advantages:</b> redundancy, unauthorized access, storage structures and search techniques, backup and recovery, multiple interfaces, complex relationships, integrity constraints. Model answer: reduction of redundancy, sharing, integrity, security.",
     "المميزات سبعة في السلايد، وابدأ بأربعة الدكاترة: تكرار أقل، ومشاركة، و integrity، و security."
    ],
    [
     "<b>Disadvantages (model answer):</b> cost of hardware, software and training; regular backups needed; if security is bypassed, everything is open.",
     "العيوب تلاتة: تكلفة، و backup بانتظام، وخطر كسر الحماية."
    ],
    [
     "<b>Not a DBMS when:</b> simple and never changes; real-time; embedded with limited storage; no multiple users.",
     "منستخدمش DBMS لو: بسيط وثابت، أو real-time، أو embedded، أو مستخدم واحد."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Phases for designing a database:</b> written in both finals of 2022/2023 and in Midterm 2022/2023 (CS206 Model A, CS123 Model B); a choice question in Final 2024/2025.",
     "أكتر سؤال هو <b>مراحل التصميم</b>: مقالي في اتنين فاينال 2022/2023 واتنين ميدتيرم 2022/2023، واختيارات في Final 2024/2025."
    ],
    [
     "<b>Advantages of a DBMS:</b> Midterm 2020/2021 A, Midterm 2021/2022 A, Midterm 2022/2023 CS123 A (with the disadvantages); a choice question in Final 2024/2025.",
     "السؤال التاني <b>مميزات الـ DBMS</b>: تلات ميدتيرم، ومرة منهم مع العيوب (Midterm 2022/2023 CS123 A)، واختيارات في Final 2024/2025."
    ],
    [
     "<b>System and security protection:</b> Midterm 2020/2021 B, Midterm 2022/2023 CS206 B; a choice question in Final 2024/2025.",
     "السؤال التالت <b>system و security protection</b>: اتنين ميدتيرم، واختيارات في Final 2024/2025."
    ],
    [
     "<b>Transaction isolation and atomicity properties:</b> Final 2023/2024.",
     "سؤال <b>isolation و atomicity</b> جه في Final 2023/2024."
    ],
    [
     "<b>When not to use a DBMS:</b> Midterm 2021/2022 B.",
     "سؤال <b>إمتى منستخدمش DBMS</b> جه في Midterm 2021/2022 B."
    ],
    [
     "On the revision sheet but not asked yet in our papers: what is a DBMS, what is the meta-data, the actors on the scene.",
     "في شيت المراجعة ولسه مجوش في الامتحانات اللي معانا: تعريف الـ DBMS، والـ meta-data، والـ actors."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Data models and schemas",
   "ar_h": "الـ data models والـ schemas",
   "pts": [
    [
     "<b>Data model:</b> concepts that describe the structure of a database = data types + relationships + constraints.",
     "الـ data model مفاهيم بتوصف الشكل: أنواع وعلاقات وقيود."
    ],
    [
     "<b>Conceptual (ERD):</b> entity, attribute, relationship. <b>Representational:</b> relational; network and hierarchical (legacy); object. <b>Physical:</b> record formats, record orderings, access paths (index).",
     "تلات أنواع: conceptual فيه الـ entities، و representational فيه الـ relational والـ legacy والـ object، و physical فيه الـ access paths."
    ],
    [
     "<b>Schema</b> = description, changes rarely. <b>State or snapshot</b> = data at a moment, changes with every update.",
     "الـ schema وصف ونادرًا بيتغير، والـ state بيانات اللحظة دي وبتتغير دايمًا."
    ],
    [
     "<b>Initial state:</b> first data loaded. <b>Valid state:</b> satisfies the schema. <b>Schema evolution:</b> the schema itself changes. Example: a new student = new state; a new field = evolution.",
     "مثال يفرّق: طالب جديد يعني state جديدة، و field جديد يعني schema evolution."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Three schemas and data independence",
   "ar_h": "الـ three-schema والـ data independence",
   "pts": [
    [
     "<b>External (view):</b> part of the database for one user group. <b>Conceptual:</b> the whole database for a community of users. <b>Internal:</b> physical storage structure.",
     "فوق الـ external لمجموعة معينة، وفي النص الـ conceptual لكل الـ database، وتحت الـ internal للتخزين."
    ],
    [
     "<b>Two mappings:</b> external/conceptual and conceptual/internal. When a level changes, only the mapping changes.",
     "فيه اتنين mapping بين التلات مستويات، ولما مستوى يتغير الـ mapping بس بيتعدل."
    ],
    [
     "<b>Logical:</b> change the conceptual schema; external schemas and programs stay. Example: a new field.",
     "الـ logical: الـ <b>conceptual</b> بيتغير والبرامج زي ما هي، زي field جديد."
    ],
    [
     "<b>Physical:</b> change the internal schema; the conceptual schema stays. Example: a new index.",
     "الـ physical: الـ <b>internal</b> بيتغير والـ conceptual زي ما هي، زي index جديد."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Languages, interfaces, modules, utilities",
   "ar_h": "اللغات والـ interfaces والـ utilities",
   "pts": [
    [
     "<b>DDL</b> defines the schemas; <b>DML</b> retrieves, inserts, deletes, modifies. <b>High-level DML:</b> on its own, set-at-a-time. <b>Low-level DML:</b> embedded, record-at-a-time.",
     "الـ DDL للشكل والـ DML للبيانات. والـ DML نوعين: high-level مجموعة مرة واحدة، و low-level record ورا record."
    ],
    [
     "<b>Seven interfaces:</b> menu-based, forms-based, GUI, natural language, speech, parametric users, DBA.",
     "الـ interfaces سبعة: menu و forms و GUI و natural language و speech وللـ parametric وللـ DBA."
    ],
    [
     "<b>Modules:</b> query compiler and optimizer (casual users), precompiler and DML compiler (programmers), DDL compiler (DBA), runtime database processor, stored data manager.",
     "أجزاء الـ DBMS كتير، منها الـ compiler والـ optimizer للـ queries، و precompiler للبرامج، و DDL compiler للـ DBA، والـ runtime processor بينفذ، والـ stored data manager للـ disk."
    ],
    [
     "<b>Four utilities:</b> loading, backup (incremental = only changes since the previous backup), storage reorganization, performance monitoring (statistics to the DBA). Example: 80 GB full + 4 × 3 GB incremental = 92 GB.",
     "الـ utilities أربعة: loading و backup و storage reorganization و performance monitoring. مثال: نسخة 80 ومعاها أربع incremental كل واحدة 3 يبقى المجموع 92 GB."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "The architectures",
   "ar_h": "المعماريات",
   "pts": [
    [
     "<b>Centralized:</b> DBMS, application programs and user interface on one machine (mainframe) → hardware prices declined, PCs replaced terminals → client/server.",
     "الـ centralized كل حاجة على جهاز واحد، وبعدها الأسعار نزلت والـ PCs جت، فظهر الـ client/server."
    ],
    [
     "<b>Client/server:</b> file server, printer server, Web or e-mail server, database server; clients give interfaces and local processing power.",
     "الـ client/server فيه servers متخصصة، والـ clients عليهم الواجهة وشغل محلي."
    ],
    [
     "<b>Two-tier:</b> server = query and transaction functionality (SQL); client = user interface and application programs; connection by ODBC (API) or JDBC (Java).",
     "الـ two-tier: الـ server للـ SQL، والـ client للواجهة والبرامج، والتوصيل بـ ODBC أو JDBC."
    ],
    [
     "<b>Three-tier:</b> presentation layer (client) ↔ business logic layer (application or Web server: rules, dynamic Web pages) ↔ database services layer (database server).",
     "الـ three-tier: عرض عند الـ client، وقواعد الشغل في النص، وخدمات البيانات تحت."
    ],
    [
     "<b>N-tier:</b> divide the layers further into finer components.",
     "الـ n-tier تقسيم الطبقات لأجزاء أصغر."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Three-tier architectures for Web applications:</b> Final 2021/2022, Final 2022/2023 first term, Midterm 2020/2021 A, Midterm 2021/2022 B.",
     "أكتر سؤال هو الـ <b>three-tier</b>: اتنين فاينال (2021/2022 و 2022/2023 الترم الأول) واتنين ميدتيرم."
    ],
    [
     "<b>Two-tier client/server architectures for DBMSs:</b> Final 2022/2023 second term, Midterm 2020/2021 B, Midterm 2021/2022 A.",
     "السؤال التاني الـ <b>two-tier</b>: فاينال 2022/2023 الترم التاني واتنين ميدتيرم."
    ],
    [
     "<b>Centralized DBMSs architecture:</b> Midterm 2022/2023 CS206 A and CS123 A.",
     "سؤال الـ <b>centralized</b> جه في اتنين ميدتيرم 2022/2023 (Model A في الكودين)."
    ],
    [
     "<b>Client/server architecture:</b> Midterm 2022/2023 CS206 B and CS123 B.",
     "سؤال الـ <b>client/server</b> جه في اتنين ميدتيرم 2022/2023 (Model B في الكودين)."
    ],
    [
     "<b>Categories of data models:</b> Final 2023/2024.",
     "سؤال <b>أنواع الـ data models</b> جه في Final 2023/2024."
    ],
    [
     "On the revision sheet but not asked yet in our papers: three-schema architecture, the two types of data independence, database system utilities.",
     "في شيت المراجعة ولسه مجوش في الامتحانات اللي معانا: الـ three-schema، ونوعين الـ data independence، والـ utilities."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Definitions to write word for word",
   "ar_h": "تعريفات تتكتب بالنص",
   "pts": [
    [
     "<b>Relational model:</b> represents the database as a <b>collection of relations</b> (tables). Row = <b>tuple</b>, column = <b>attribute</b>.",
     "الداتابيز مجموعة relations، والصف اسمه tuple، والعمود اسمه attribute."
    ],
    [
     "<b>Domain:</b> a set of valid values. <b>Atomic:</b> each value in the domain is indivisible.",
     "الـ domain هو القيم المسموحة، والـ atomic قيمة مش بتتقسم."
    ],
    [
     "<b>Relation schema</b> R(A1, ..., An): name + attributes. <b>Relation state:</b> the set of tuples now. <b>Degree (arity):</b> number of attributes.",
     "الـ schema هو الوصف، والـ state هو الصفوف دلوقتي، والـ degree عدد الأعمدة."
    ],
    [
     "<b>Example:</b> STUDENT has 7 attributes and 5 tuples: degree 7. After one insert: degree 7, 6 tuples.",
     "مثال: الطلبة 7 أعمدة و 5 صفوف. زودنا صف، يفضل الـ degree زي ما هو."
    ],
    [
     "<b>NULL, 3 meanings:</b> value unknown; value exists but is not available; attribute does not apply (value undefined).",
     "معاني الـ NULL: مش معروفة، أو موجودة ومش متاحة، أو مش بتنطبق."
    ],
    [
     "<b>Relations:</b> tuples have no order; each value is atomic; no composite and no multivalued attributes (flat model).",
     "الصفوف من غير ترتيب، وكل خانة قيمة واحدة، وممنوع composite و multivalued."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Keys",
   "ar_h": "المفاتيح",
   "pts": [
    [
     "<b>Superkey:</b> no two tuples share its value (may have extras). <b>Key:</b> a <b>minimal</b> superkey.",
     "الـ superkey مش بيتكرر، والـ key زيه بس من غير أي زيادة."
    ],
    [
     "<b>Candidate keys:</b> all the keys of the relation. <b>Primary key:</b> the one we choose; underline it; never NULL, never duplicated.",
     "كل المفاتيح اسمها candidate، واللي نختاره primary وتحته خط، ولا بيتكرر ولا بيبقى NULL."
    ],
    [
     "<b>Composite key:</b> several attributes together, e.g. {Essn, Pno}.",
     "الـ composite مفتاح من أكتر من عمود، زي رقم الموظف مع رقم المشروع."
    ],
    [
     "<b>Worked example, CAR:</b> License_number is unique and minimal: key. {License_number, Make}: unique, but Make can go: superkey only. Make: Oldsmobile repeats: not a superkey.",
     "مثال: الرخصة key، والرخصة مع الماركة superkey بس، والماركة لوحدها ولا حاجة لأنها بتتكرر."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Constraints and foreign keys",
   "ar_h": "الـ constraints والـ foreign keys",
   "pts": [
    [
     "<b>3 categories:</b> implicit (in the model), explicit (in the DDL), semantic or business rules (in the application program).",
     "تلات أنواع: في الموديل، وفي الـ DDL، وفي البرنامج."
    ],
    [
     "<b>Entity integrity:</b> no primary key value can be NULL.",
     "الـ primary key ممنوع يبقى NULL."
    ],
    [
     "<b>Referential integrity:</b> a foreign key value exists as a primary key value in the other relation, or is NULL; FK and PK have the same domain.",
     "قيمة الـ foreign key موجودة في الجدول التاني أو NULL، ونفس الـ domain."
    ],
    [
     "<b>Drawing:</b> one arrow from each foreign key to the key it refers to. COMPANY has 8 arrows.",
     "سهم من كل foreign key للمفتاح، وفي الشركة 8 أسهم."
    ],
    [
     "<b>Valid state:</b> all integrity constraints hold. <b>Invalid:</b> at least one is broken.",
     "الحالة سليمة لو كل الشروط متحققة، وغلط لو واحد اتكسر."
    ],
    [
     "<b>State</b> constraint: one moment. <b>Transition</b> constraint: a change, e.g. salary can only increase.",
     "الأول لحظة واحدة، والتاني عن التغيير زي المرتب بيزيد بس."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Insert, Delete, Update",
   "ar_h": "الإضافة والمسح والتعديل",
   "pts": [
    [
     "<b>Insert</b> can break domain, key, entity and referential integrity. Default: <b>reject</b>.",
     "الإضافة ممكن تكسر الأربعة، والافتراضي الرفض."
    ],
    [
     "<b>Delete</b> can break <b>only referential integrity</b>. Options: restrict, cascade, set null, set default.",
     "المسح بيكسر الـ referential integrity بس، والحلول أربعة."
    ],
    [
     "<b>Update</b> of an ordinary attribute: no problem. Of a primary or foreign key: like Insert and Delete.",
     "تعديل عمود عادي سهل، وتعديل المفتاح زي المسح والإضافة."
    ],
    [
     "<b>Worked example:</b> departments 5, 4, 1. Insert an employee with Dno = 7: 7 is not a Dnumber and not NULL, so it is rejected by referential integrity.",
     "مثال: موظف جديد في قسم 7 والقسم مش موجود، يبقى مرفوض بسبب الـ referential integrity."
    ],
    [
     "<b>Transaction:</b> an executing program with database operations that must leave the database valid. <b>OLTP:</b> several hundred per second.",
     "الـ transaction برنامج لازم يسيب الداتابيز سليمة، والـ OLTP كذا مية في الثانية."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Choice (Final 2024/2025):</b> a domain is ______ if its elements are indivisible: <b>atomic</b>. Tables linked by matching data: <b>relational database</b>.",
     "اختيارات فاينال 2024/2025: القيم اللي مش بتتقسم atomic، والجداول المربوطة بقيم متطابقة relational database."
    ],
    [
     "<b>True/False (Final 2024/2025):</b> primary key identifies each record: <b>true</b>. Candidate key could be used as the primary key: <b>true</b>. Primary key may be duplicated: <b>false</b>.",
     "صح وغلط في نفس الفاينال: المفتاح بيميز كل صف True، والـ candidate ينفع primary يبقى True، والمفتاح يتكرر False."
    ],
    [
     "No other paper asks a direct question from this lecture, but <b>every</b> ER question continues with \"draw the referential constraints schema\": underlined keys and foreign key arrows.",
     "باقي الامتحانات مفيهاش سؤال مباشر من المحاضرة، بس رسمة الـ schema بالمفاتيح والأسهم جاية في <b>كلهم</b>."
    ],
    [
     "The course book asks the definitions of all the keys, tuple, relation, domain and null values (exercise 3.8.1).",
     "كتاب المادة طالب تعريفات المفاتيح كلها والـ tuple والـ relation والـ domain والـ NULL في تمرين 3.8.1."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Symbols and definitions",
   "ar_h": "الرموز والتعريفات",
   "pts": [
    [
     "<b>Entity</b>: a thing in the real world with independent existence. <b>Entity type</b>: entities with the same attributes. <b>Key</b>: values distinct for each entity.",
     "الـ entity حاجة ليها وجود مستقل، والـ key قيمته مختلفة لكل واحد."
    ],
    [
     "Rectangle = entity, diamond = relationship, oval = attribute, underline = key. <b>Double</b> rectangle = weak, double diamond = identifying, double oval = multivalued, double line = total.",
     "المزدوج: مستطيل weak، ومعين identifying، وبيضاوي multivalued، وخط total."
    ],
    [
     "<b>Dashed</b> oval = derived. Dashed underline = partial key. Oval with ovals attached = composite.",
     "المتقطع: البيضاوي derived، والخط تحت الاسم partial key."
    ],
    [
     "<b>Degree</b>: number of participating entity types (binary 2, ternary 3). <b>Recursive</b>: the same type twice, with role names.",
     "الدرجة عدد الأنواع المشتركة، والـ recursive نفس النوع مرتين بأدوار."
    ],
    [
     "<b>Cardinality ratio</b> = maximum (1:1, 1:N, M:N). <b>Participation</b> = minimum (total or partial).",
     "الـ cardinality أقصى عدد، والـ participation أقل عدد."
    ],
    [
     "Phases: requirements, conceptual design (ERD), logical design (tables), physical design (storage).",
     "الخطوات: متطلبات، وبعدها الرسمة، وبعدها الجداول، وبعدها التخزين."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Story to ERD in eight steps",
   "ar_h": "من القصة للرسمة في تمن خطوات",
   "pts": [
    [
     "(1) Nouns with properties = entities. (2) \"unique, identified by\" = key. (3) \"several\" = double oval, parts = composite, \"calculate\" = dashed.",
     "الاسم اللي له صفات entity، وكلمة unique يعني key، وكلمة several يعني بيضاوي مزدوج."
    ],
    [
     "(4) \"Unique among the ... of the same ...\" = weak entity. (5) Verbs = diamonds.",
     "مميز جوه نفس الـ owner بس يعني weak، والأفعال معينات."
    ],
    [
     "(6) Ask \"ONE A has how many B?\" and write the answer beside B. (7) Must every A take part? Double line beside A.",
     "الرقم يتكتب في الناحية التانية، والخط المزدوج جنب اللي لازم يشترك."
    ],
    [
     "(8) Values that depend on both entities (Hours, Quantity) go on the diamond. Write your assumptions.",
     "القيمة اللي بتعتمد على الاتنين على المعين، واكتب افتراضاتك."
    ],
    [
     "Example: \"each account belongs to exactly one branch; a branch has zero or more accounts\" <span class=\"ltr\">BRANCH ─1─ &lt;HAS&gt; ═N═ ACCOUNT</span>",
     "مثال: الحساب تبع فرع واحد بالظبط، فالـ <bdi dir=\"ltr\">1</bdi> جنب الفرع والخط المزدوج جنب الحساب."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "ERD to schema",
   "ar_h": "من الرسمة للجداول",
   "pts": [
    [
     "Entity → table. Composite → its parts. Derived → nothing. Multivalued → table (owner key*, value*).",
     "الـ entity جدول، والمركب أجزاؤه، والمحسوب ولا حاجة، والمتعدد جدول مفتاحه العمودين."
    ],
    [
     "Weak → table, key = owner key + partial key. BANK_BRANCH (Bank_Code*, Branch_No*, Branch_Name, Address).",
     "الضعيف مفتاحه مفتاح الـ owner مع الـ partial key."
    ],
    [
     "1:N → foreign key on the N side. 1:1 → foreign key on the total side. M:N → table with both keys and the attributes.",
     "علاقة <bdi dir=\"ltr\">1:N</bdi> عمود ناحية الكتير، و<bdi dir=\"ltr\">1:1</bdi> عمود ناحية الـ total، و<bdi dir=\"ltr\">M:N</bdi> جدول."
    ],
    [
     "Recursive 1:N → foreign key to the same table (Super_ssn).",
     "الـ recursive عمود بيشاور على نفس الجدول."
    ],
    [
     "Check: tables = entity types + multivalued attributes + M:N (and ternary) relationships. Bank: 5 + 0 + 2 = 7.",
     "راجع بالعدد: البنك <bdi dir=\"ltr\">5 + 0 + 2 = 7</bdi> جداول."
    ],
    [
     "Underline <b>both</b> columns of a multivalued or M:N table, and draw one arrow from each foreign key to its primary key.",
     "حط خط تحت العمودين، وسهم من كل foreign key."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "COMPANY to memorise",
   "ar_h": "الشركة اللي لازم تتحفظ",
   "pts": [
    [
     "EMPLOYEE (Fname, Minit, Lname, Ssn*, Bdate, Address, Sex, Salary, Super_ssn, Dno). DEPARTMENT (Dname, Dnumber*, Mgr_ssn, Mgr_start_date).",
     "جدول الموظف فيه المشرف والقسم، وجدول القسم فيه المدير وتاريخه."
    ],
    [
     "DEPT_LOCATIONS (Dnumber*, Dlocation*). PROJECT (Pname, Pnumber*, Plocation, Dnum).",
     "الأماكن جدول لوحدها، والمشروع فيه رقم القسم."
    ],
    [
     "WORKS_ON (Essn*, Pno*, Hours). DEPENDENT (Essn*, Dependent_name*, Sex, Bdate, Relationship).",
     "الساعات في جدول WORKS_ON، والـ DEPENDENT مفتاحه رقم الموظف مع الاسم."
    ],
    [
     "Six relationships: WORKS_FOR, MANAGES, CONTROLS, SUPERVISION, WORKS_ON, DEPENDENTS_OF. Eight arrows.",
     "ست علاقات وتمن أسهم."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>All 13 papers</b>: draw the ER model (12 to 15 marks in a final, 6 or 7 in a midterm), then its referential constraints schema (7 to 9, or 3 or 4).",
     "كل الـ <bdi dir=\"ltr\">13</bdi> امتحان: ارسم الـ ERD وبعده الـ schema، ودول أكبر درجات في الورقة."
    ],
    [
     "<b>Bank</b>, twice: (Final 2024/2025) and (Final 2021/2022). The trap is the weak BANK_BRANCH.",
     "البنك مرتين، والفخ إن الفرع weak entity."
    ],
    [
     "<b>Company</b>, five times: (Final 2022/2023 first term), (Midterm 2022/2023 CS123 A and B), (Midterm 2020/2021 A and B). Watch who has several locations.",
     "الشركة خمس مرات، وركز مين اللي عنده كذا مكان: القسم ولا المشروع."
    ],
    [
     "<b>College</b>, three times: (Final 2022/2023 second term), (Midterm 2022/2023 CS206 A), (Midterm 2021/2022 B). <b>Market</b>, twice: (Final 2023/2024), (Midterm 2022/2023 CS206 B). <b>Library</b>: (Midterm 2021/2022 A).",
     "الكلية تلات مرات، والسوبر ماركت مرتين، والمكتبة مرة."
    ],
    [
     "Market gives no relationships: the official answer makes customer with product and employee with product both M:M.",
     "السوبر ماركت مفيهوش علاقات مكتوبة، والإجابة النموذجية حاطة علاقتين <bdi dir=\"ltr\">M:M</bdi>."
    ],
    [
     "Choice and true or false questions came in (Final 2024/2025): composite attributes, the key of an M:N relationship, keys in the ER model, derived attributes, the meaning of M:N.",
     "الاختياري والصح والغلط جم في فاينال <bdi dir=\"ltr\">2024/2025</bdi> على الـ composite والـ derived ومفتاح الـ <bdi dir=\"ltr\">M:N</bdi>."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "CREATE TABLE: the question of every paper",
   "ar_h": "أمر CREATE TABLE: سؤال كل امتحان",
   "pts": [
    [
     "<b>Form:</b><pre>CREATE TABLE T (\n  col1  type  NOT NULL,\n  col2  type,\n  PRIMARY KEY (col1),\n  FOREIGN KEY (col2)\n    REFERENCES T2(key2)\n);</pre>",
     "الشكل: اسم الجدول، وسطر لكل عمود، وبعدهم المفتاح والـ foreign keys، واقفل بالقوس والـ semicolon."
    ],
    [
     "<b>Worked example:</b> PROJECT with name, number, location and its department.<pre>CREATE TABLE PROJECT (\n  Pname     VARCHAR(15) NOT NULL,\n  Pnumber   INT NOT NULL,\n  Plocation VARCHAR(15),\n  Dnum      INT NOT NULL,\n  PRIMARY KEY (Pnumber),\n  UNIQUE (Pname),\n  FOREIGN KEY (Dnum)\n    REFERENCES DEPARTMENT(Dnumber)\n);</pre>",
     "مثال محلول: جدول المشاريع من السلايدات، المفتاح رقم المشروع، والاسم UNIQUE، وسهم واحد للقسم."
    ],
    [
     "<b>Types to use:</b> names VARCHAR(15), fixed codes CHAR(9), whole numbers INT, money DECIMAL(10,2), dates DATE, one letter CHAR.",
     "الأنواع: اسم متغير، وكود ثابت، ورقم صحيح، ومبلغ DECIMAL، وتاريخ DATE، وحرف واحد CHAR."
    ],
    [
     "<b>Check yourself:</b> commas between lines and none after the last; a type for each column; a primary key; one FOREIGN KEY for each arrow; <code>);</code> at the end.",
     "راجع: الـ comma بين السطور ومش بعد الأخير، ونوع لكل عمود، والمفتاح، و foreign key لكل سهم."
    ],
    [
     "<b>Foreign key error:</b> circular reference, or a table not yet created. Add that key later with ALTER TABLE.",
     "لو الجدول التاني لسه مش موجود ضيف الـ foreign key بعدين بـ ALTER TABLE."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "ALTER TABLE and DROP",
   "ar_h": "أوامر ALTER TABLE و DROP",
   "pts": [
    [
     "<b>Add a column, worked example:</b><pre>ALTER TABLE EMPLOYEE\nADD EMail VARCHAR(30);</pre>",
     "إضافة عمود: سطرين، وماتنساش نوع البيانات."
    ],
    [
     "<b>Drop a column:</b><pre>ALTER TABLE EMPLOYEE\nDROP COLUMN EMail;</pre>",
     "حذف عمود: لازم كلمة COLUMN، ومن غير نوع."
    ],
    [
     "<b>Add a constraint:</b> ALTER TABLE T ADD FOREIGN KEY ..., ADD UNIQUE (...), ADD CHECK (...).",
     "إضافة constraint: كلمة ADD وبعدها نفس نص الـ constraint."
    ],
    [
     "The old rows get NULL in a new column that has no DEFAULT.",
     "الصفوف القديمة بتاخد NULL في العمود الجديد لو مفيش DEFAULT."
    ],
    [
     "<b>DROP TABLE T;</b> removes rows and definition. <b>DELETE</b> removes rows only. RESTRICT refuses if others refer to it; CASCADE drops those references too.",
     "الـ DROP بيشيل الجدول كله، والـ DELETE صفوف بس. و RESTRICT بيرفض لو حد بيشاور عليه."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Constraints and types to remember",
   "ar_h": "الـ constraints والأنواع للحفظ",
   "pts": [
    [
     "<b>NOT NULL</b> (required), <b>DEFAULT v</b> (value if none is given), <b>CHECK (condition)</b>, <b>PRIMARY KEY</b> (one), <b>UNIQUE</b> (alternate keys), <b>FOREIGN KEY</b>.",
     "ستة: إجباري، وقيمة افتراضية، وشرط، ومفتاح أساسي، ومفتاح تاني، وربط بجدول."
    ],
    [
     "<b>CHECK (Dnumber &gt; 0 AND Dnumber &lt; 21)</b> accepts 1 to 20.",
     "الشرط ده بيقبل من 1 لـ 20، والصفر و 21 مرفوضين."
    ],
    [
     "<b>Foreign key actions:</b> default reject; SET NULL, SET DEFAULT, CASCADE with ON DELETE or ON UPDATE.",
     "الافتراضي الرفض، والاختيارات تلاتة مع المسح أو التعديل."
    ],
    [
     "<b>CASCADE:</b> ON DELETE deletes the referencing rows; ON UPDATE copies the new key value to them.",
     "الـ CASCADE مع المسح بيمسح، ومع التعديل بينقل الرقم الجديد."
    ],
    [
     "<b>DATE</b> is YYYY-MM-DD in ten positions; <b>TIMESTAMP</b> is date + time + fractions; <b>INTERVAL</b> is a duration.",
     "التاريخ عشر خانات والسنة الأول، والـ TIMESTAMP تاريخ ووقت، والـ INTERVAL مدة."
    ],
    [
     "<b>CREATE DOMAIN SSN_TYPE AS CHAR(9);</b> easier change of type, better readability.",
     "الـ domain اسم لنوع، تغييره أسهل والقراية أوضح."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Definitions",
   "ar_h": "تعريفات",
   "pts": [
    [
     "<b>SQL:</b> Structured Query Language, both DDL and DML; a major reason for the commercial success of relational databases.",
     "الـ SQL لغة فيها DDL و DML، ومن أسباب نجاح الـ relational databases."
    ],
    [
     "<b>Schema</b> (name, owner, elements), inside a <b>catalog</b> (named collection of schemas), inside an <b>SQL environment</b> (installed RDBMS).",
     "الـ schema جوه الـ catalog، والـ catalog جوه الـ environment."
    ],
    [
     "<b>Base table:</b> stored as a file. <b>Virtual relation:</b> CREATE VIEW.",
     "الـ base table متخزن فعلًا، والـ virtual هو الـ view."
    ],
    [
     "<b>DDL:</b> CREATE, ALTER, DROP, RENAME. <b>DML:</b> SELECT, INSERT, UPDATE, DELETE.",
     "الأول للهيكل، والتاني للبيانات."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>\"Create the ... table\"</b> is in <b>all 13 papers</b>, usually 1 to 3 marks: bank and customer (Finals 2024/2025 and 2021/2022), employee (Final 2023/2024 and Final 2022/2023 first term), course, student and instructor (Final 2022/2023 second term), department, book, projects (midterms).",
     "سؤال \"اعمل الجدول\" جه في <b>الـ 13 امتحان كلهم</b>، غالبًا من درجة لتلاتة: بنك وعميل وموظف وطالب ومادة وقسم وكتاب ومشاريع."
    ],
    [
     "<b>\"Add a new attribute\"</b> with ALTER TABLE: both finals of 2022/2023. \"Attribute\" means column, so it is ALTER, not INSERT.",
     "سؤال إضافة attribute جه في الفاينالين بتوع 2022/2023. الـ attribute يعني عمود، يبقى ALTER مش INSERT."
    ],
    [
     "The table must match <b>your own</b> ER and schema drawing in the same question: same names, same key, same arrows.",
     "الجدول لازم يبقى مطابق <b>لرسمتك</b> في نفس السؤال: نفس الأسامي والمفتاح والأسهم."
    ],
    [
     "The revision sheet 2022/2023 lists \"SQL Commands: Create, Insert, Update, Delete, Select\" for these topics.",
     "شيت المراجعة 2022/2023 كاتب الأوامر المطلوبة: Create و Insert و Update و Delete و Select."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "SELECT on one table and on several",
   "ar_h": "الـ SELECT على جدول وعلى كذا جدول",
   "pts": [
    [
     "<b>Form:</b><pre>SELECT &lt;attribute list&gt;\nFROM   &lt;table list&gt;\nWHERE  &lt;condition&gt;;</pre>",
     "الترتيب ثابت: الأعمدة، وبعدين الجداول، وبعدين الشرط."
    ],
    [
     "Projection attributes = the columns after SELECT. Selection condition = the Boolean condition in WHERE.",
     "اللي بعد <code>SELECT</code> أعمدة، واللي في <code>WHERE</code> شرط على الصفوف."
    ],
    [
     "Operators: <code>= &lt; &lt;= &gt; &gt;= &lt;&gt;</code>, with AND, OR, NOT, IN, BETWEEN (both ends included), LIKE.",
     "علامات المقارنة ستة، ومعاها <code>AND</code> و<code>OR</code> و<code>NOT</code> و<code>IN</code> و<code>BETWEEN</code> و<code>LIKE</code>."
    ],
    [
     "<b>Several tables = a join condition for each link</b> (foreign key = key), then the selection condition. Example, Q1:<pre>SELECT Fname, Lname, Address\nFROM EMPLOYEE, DEPARTMENT\nWHERE Dname = 'Research'\n  AND Dnumber = Dno;</pre>",
     "كل جدولين بينهم شرط ربط. مثال: موظفين قسم Research."
    ],
    [
     "Forgetting the join condition gives the CROSS PRODUCT: 8 × 3 = 24 rows.",
     "لو نسيت الربط هيطلع cross product وصفوف كتير غلط."
    ],
    [
     "Same attribute name in two tables: <code>EMPLOYEE.Name</code>. Same table twice: aliases <code>EMPLOYEE AS E, EMPLOYEE AS S</code>.",
     "اسم عمود متكرر يبقى اكتب الجدول قبله، وجدول متكرر يبقى aliases."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Extras on the result",
   "ar_h": "إضافات على النتيجة",
   "pts": [
    [
     "<b>*</b> retrieves all the attributes. <b>DISTINCT</b> keeps one copy of identical tuples; SQL does not remove duplicates automatically, because a table is a multiset (bag).",
     "النجمة كل الأعمدة، و<code>DISTINCT</code> بتشيل التكرار لأن الـ SQL مش بيشيله لوحده."
    ],
    [
     "<b>ORDER BY</b> col ASC (default) or DESC, written last: <code>ORDER BY Dno DESC, Lname</code>.",
     "الترتيب آخر حاجة، والتصاعدي هو الأصل."
    ],
    [
     "<b>LIKE:</b> <code>%</code> = zero or more characters, <code>_</code> = one character. Born in the 1950s: <code>LIKE '__5_______'</code>.",
     "علامة النسبة أي عدد، والـ underscore حرف واحد. ومواليد الخمسينات الحرف التالت 5."
    ],
    [
     "<b>UNION, EXCEPT, INTERSECT</b> remove duplicates; with ALL they keep them. Both queries need the same attributes in the same order.",
     "عمليات المجموعات بتشيل التكرار إلا لو كتبت <code>ALL</code>، ولازم نفس الأعمدة بنفس الترتيب."
    ],
    [
     "<b>TOP</b> (SQL Server, Lab 3): <code>select top 3 * from doctor</code>.",
     "الـ <code>TOP</code> بتجيب أول كام صف في SQL Server."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "INSERT, DELETE, UPDATE",
   "ar_h": "الإضافة والمسح والتعديل",
   "pts": [
    [
     "<b>INSERT</b>, all columns in order: <pre>INSERT INTO PROJECT\nVALUES ('test', 7, 'cairo', 5);</pre>",
     "كل القيم بترتيب الأعمدة في الجدول."
    ],
    [
     "<b>INSERT</b>, some columns (the others become DEFAULT or NULL):<pre>INSERT INTO EMPLOYEE\n  (Fname, Lname, Dno, Ssn)\nVALUES ('Richard', 'Marini',\n        4, '653298653');</pre>",
     "اكتب أسماء الأعمدة لو القيم ناقصة، والباقي <code>NULL</code>."
    ],
    [
     "<b>DELETE</b> removes rows: <pre>DELETE FROM EMPLOYEE\nWHERE Dno = 5;</pre>Without WHERE: all rows go, the empty table stays. DROP TABLE removes the table itself.",
     "بيمسح صفوف. ومن غير <code>WHERE</code> الجدول بيفضى بس بيفضل موجود."
    ],
    [
     "<b>UPDATE</b> changes values; commas inside SET:<pre>UPDATE PROJECT\nSET Plocation = 'Bellaire', Dnum = 5\nWHERE Pnumber = 10;</pre>",
     "بيعدل قيم، وبين التعديلات فاصلة مش <code>AND</code>."
    ],
    [
     "Text and dates in single quotes, numbers without. Phone and SSN as text.",
     "النص والتاريخ بين علامات تنصيص، والتليفون نص عشان الصفر."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>A SELECT is in all 13 papers</b>, usually one table with no condition: \"name and address of all customers\" (Exam 2024/25), \"of all branches\" (Exam 2021/22), \"title and price of all books\" (Midterm 2021/22, Model A).",
     "الـ <code>SELECT</code> في كل الـ 13 امتحان، وغالبًا جدول واحد من غير شرط."
    ],
    [
     "<b>With a condition:</b> birth date and address of John Smith (Exam 2022/23, first term); projects at location cairo (Midterm 2020/21, Model A); employees whose first name is aly (Midterm 2020/21, Model B).",
     "بشرط واحد أو اتنين: اسم معين أو مكان معين، والنص بين علامات تنصيص."
    ],
    [
     "<b>With a join:</b> instructors who taught the \"database\" course, three tables (Exam 2022/23, second term); students' names and phones, two tables (Midterm 2022/23 CS206, Model A).",
     "بـ join: مدرسين مادة database بتلات جداول، وأسماء الطلبة وتليفوناتهم بجدولين."
    ],
    [
     "<b>INSERT a given row</b> in 8 papers: Exams 2024/25, 2023/24, 2022/23 second term, 2021/22; Midterms 2022/23 CS123 A and B, 2020/21 A and B. If the values are fewer than the columns, name the columns.",
     "إضافة صف معين جت في 8 امتحانات. لو القيم أقل من الأعمدة اكتب أسماء الأعمدة."
    ],
    [
     "<b>Choice question</b> on the word that keeps one copy of identical tuples: distinct (Exam 2024/25).",
     "اختياري: الكلمة اللي بتسيب نسخة واحدة من الصفوف المتكررة هي <code>DISTINCT</code>."
    ],
    [
     "No paper has asked UPDATE or DELETE yet, but both are on the revision sheet with Create, Insert and Select, so prepare one example of each.",
     "التعديل والمسح لسه ما جوش في امتحان، بس موجودين في الـ revision sheet، فجهز مثال لكل واحد."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "NULL, nested queries, EXISTS",
   "ar_h": "الـ NULL والـ nested queries و EXISTS",
   "pts": [
    [
     "From the course book, not in the slides. A comparison with NULL is UNKNOWN; only TRUE selects a tuple. Test with <code>IS NULL</code>.",
     "من الكتاب مش من السلايدات. المقارنة مع <code>NULL</code> ناتجها UNKNOWN، والسؤال عنها بـ <code>IS NULL</code>."
    ],
    [
     "FALSE AND UNKNOWN = FALSE. TRUE OR UNKNOWN = TRUE. NOT UNKNOWN = UNKNOWN.",
     "في <code>AND</code> الـ FALSE بتكسب، وفي <code>OR</code> الـ TRUE بتكسب."
    ],
    [
     "IN = the value is one of the results. ALL = the comparison holds for every value. ANY = SOME = for at least one.",
     "الـ <code>IN</code> موجود في النتيجة، والـ <code>ALL</code> مع الكل، والـ <code>ANY</code> مع واحد على الأقل."
    ],
    [
     "Correlated = the nested query uses an attribute of the outer query. EXISTS = at least one tuple; NOT EXISTS = none. Employees with no dependents:<pre>SELECT Fname, Lname\nFROM EMPLOYEE\nWHERE NOT EXISTS\n  (SELECT * FROM DEPENDENT\n   WHERE Ssn = Essn);</pre>",
     "مثال: الموظفين اللي مالهمش معالين بـ <code>NOT EXISTS</code>."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Joins, functions, groups",
   "ar_h": "الـ joins والدوال والتجميع",
   "pts": [
    [
     "<b>JOIN ... ON</b> in FROM keeps matching pairs. LEFT, RIGHT and FULL OUTER JOIN also keep tuples with no match, padded with NULL.<pre>SELECT Fname, Lname\nFROM EMPLOYEE JOIN DEPARTMENT\n     ON Dno = Dnumber\nWHERE Dname = 'Research';</pre>",
     "الـ <code>JOIN</code> بيسيب المتطابق بس، والـ outer بيسيب كمان اللي مالوش مقابل."
    ],
    [
     "<b>COUNT, SUM, MAX, MIN, AVG</b> give one value from many tuples. They discard NULL; COUNT(*) counts rows.",
     "خمس دوال بتطلع رقم واحد وبتتجاهل <code>NULL</code>، إلا <code>COUNT(*)</code> بتعد الصفوف."
    ],
    [
     "<b>GROUP BY</b> for \"for each\"; <b>HAVING</b> filters groups, WHERE filters tuples before grouping.<pre>SELECT Dno, COUNT(*), AVG(Salary)\nFROM EMPLOYEE\nGROUP BY Dno\nHAVING COUNT(*) &gt; 2;</pre>Gives (4, 3, 31000) and (5, 4, 33250).",
     "كلمة for each يبقى <code>GROUP BY</code>، وشرط المجموعة في <code>HAVING</code>."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Assertions, triggers, views",
   "ar_h": "الـ assertions والـ triggers والـ views",
   "pts": [
    [
     "<b>Assertion:</b> CREATE ASSERTION name CHECK (NOT EXISTS (query for the violating tuples)).",
     "الـ assertion قيد عام: مفيش صفوف مخالفة."
    ],
    [
     "<b>Trigger:</b> event (BEFORE or AFTER), condition (WHEN), action.",
     "الـ trigger تلات أجزاء: حدث، وشرط، وفعل."
    ],
    [
     "<b>View:</b> a virtual table derived from other tables, always up to date. It simplifies queries and protects data.<pre>CREATE VIEW RESEARCH_EMP\nAS SELECT Fname, Lname, Address\n   FROM EMPLOYEE\n   WHERE Dno = 5;</pre>",
     "الـ view جدول وهمي متحدث دايمًا، بيسهل وبيحمي."
    ],
    [
     "Implementation: query modification or view materialization. Update is feasible only when one possible base update gives the effect: not for joins that are ambiguous, not for SUM or COUNT.",
     "التعديل ينفع بس لو ليه طريقة واحدة على الجداول الأصلية، فمش مع الدوال."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Likely questions",
   "ar_h": "أسئلة متوقعة",
   "pts": [
    [
     "No past paper we have asks this chapter, and this year's slides do not contain it. Give your time to Lectures 5 and 6 first.",
     "مفيش امتحان معانا سأل في الشابتر ده، ومش في سلايدات السنة. وقتك الأول لمحاضرة 5 و 6."
    ],
    [
     "Useful for other lectures: a view as a security window (Lecture 9), and JOIN as another way to write the join conditions of Lecture 6.",
     "اللي هيفيدك منه: الـ view كوسيلة حماية في محاضرة 9، والـ <code>JOIN</code> كطريقة تانية للربط."
    ],
    [
     "If something is asked, the most natural questions are: define a view and create one; write a query with GROUP BY and HAVING; the difference between WHERE and HAVING; the parts of a trigger.",
     "لو سألوا، الأقرب: عرف الـ view واعمل واحد، و query فيها تجميع، والفرق بين <code>WHERE</code> و<code>HAVING</code>، وأجزاء الـ trigger."
    ],
    [
     "The book's exercises 5.6 are solved in the Q&A of this lecture.",
     "تمارين الكتاب 5.6 كلها محلولة في أسئلة المحاضرة دي."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "JDBC in short",
   "ar_h": "الـ JDBC باختصار",
   "pts": [
    [
     "<b>JDBC</b> = Java DataBase Connectivity: Java classes and interfaces (<code>java.sql</code>) for database access.",
     "الـ <b>JDBC</b> مجموعة classes و interfaces في Java بتوصل البرنامج بالـ database."
    ],
    [
     "<b>Four components:</b> application (opens and ends connections, submits SQL); driver manager (loads the driver); driver (connects, transmits, translates results and errors); data source (processes SQL).",
     "<b>أربع مكونات</b>: الـ application بيبعت، والـ driver manager بيحمّل، والـ driver بيوصل ويترجم، والـ data source بينفذ."
    ],
    [
     "<b>Three steps:</b> load the driver, connect to the data source, execute SQL statements.",
     "<b>تلات خطوات</b>: حمّل الـ driver، اتصل، نفّذ."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "The steps to connect Java to SQL Server",
   "ar_h": "خطوات توصيل Java بـ SQL Server",
   "pts": [
    [
     "<b>1.</b> SQL Server Management Studio: connect by SQL Server Authentication. <b>2.</b> Create the database. <b>3.</b> Create the tables (New Table, or New Query then Execute).",
     "(1) افتح SQL Server وادخل باليوزر والباسورد. (2) اعمل الـ database. (3) اعمل الجداول."
    ],
    [
     "<b>4.</b> NetBeans: new Java project. <b>5.</b> Libraries, Add JAR/Folder, <b>sqljdbc4.jar</b>. <b>6.</b> New Java Class (Sql). <b>7.</b> Write the code and run.",
     "(4) اعمل Java project في NetBeans. (5) ضيف <code>sqljdbc4.jar</code> في Libraries. (6) اعمل class جديد. (7) اكتب الكود وشغّله."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "The code to memorise",
   "ar_h": "الكود اللي لازم تحفظه",
   "pts": [
    [
     "Two imports: <code>java.sql.Connection</code> and <code>java.sql.DriverManager</code>. Then inside try:<pre>String url =\n  \"jdbc:sqlserver://localhost;\"\n  + \"databaseName=Company\";\nString username = \"ahmed\";\nString password = \"abas\";\ncon = DriverManager.getConnection(\n        url, username, password);\nSystem.out.println(\"CONNECTED\");</pre>",
     "اتنين imports الأول، وبعدين جوه try:<pre>String url =\n \"jdbc:sqlserver://localhost;\"\n + \"databaseName=Company\";\nString username = \"ahmed\";\nString password = \"abas\";\ncon = DriverManager.getConnection(\n  url, username, password);\nSystem.out.println(\"CONNECTED\");</pre>"
    ],
    [
     "catch (Exception e) prints <b>ERROR Connection</b>. Only the database name, username and password change.",
     "الـ catch بيطبع <b>ERROR Connection</b>. واللي بيتغير اسم الـ database واليوزر والباسورد بس."
    ],
    [
     "<b>Execute:</b> <code>Statement stmt = con.createStatement(); stmt.execute(sql);</code> and at the end <code>con.close();</code>",
     "للتنفيذ وبعده القفل:<pre>Statement stmt =\n  con.createStatement();\nstmt.execute(sql);\ncon.close();</pre>"
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Statements and results",
   "ar_h": "التنفيذ والنتايج",
   "pts": [
    [
     "Text values need single quotes inside the SQL, numbers do not: <code>insert into Employee values (12,'Mona',5000)</code>.",
     "النص محتاج single quotes والرقم لأ:<pre>insert into Employee\nvalues (12,'Mona',5000)</pre>"
    ],
    [
     "<b>executeQuery</b> returns a ResultSet; <code>while (rs.next())</code> visits the rows; getInt and getString read the columns.",
     "الـ <b>executeQuery</b> بترجع ResultSet، وبنلف عليه بـ <code>rs.next()</code> ونقرا الأعمدة بـ getInt و getString."
    ],
    [
     "<b>executeUpdate</b> returns the number of affected rows.",
     "الـ <b>executeUpdate</b> بترجع عدد الصفوف اللي اتأثرت."
    ],
    [
     "<b>Three ways:</b> Statement, PreparedStatement (fixed structure, ? filled at run-time), CallableStatement (stored procedures).",
     "<b>تلات طرق</b>: Statement و PreparedStatement (شكل ثابت والقيم مكان علامات ?) و CallableStatement للـ stored procedures."
    ],
    [
     "URL extras of Lab 4: port <b>1433</b>; integratedSecurity=false needs a username and password.",
     "زيادات Lab 4 في الـ URL: الـ port رقمه <b>1433</b>، و integratedSecurity لو false يبقى لازم يوزر وباسورد."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Write the steps and the codes using Java to connect to SQL Database</b> came in <b>all five finals</b>: Exam 2024/25, 2023/24, 2022/23 (first and second term) and 2021/22.",
     "سؤال <b>اكتب الخطوات والكود عشان توصل Java بالـ SQL</b> جه في <b>الخمس finals كلهم</b>: Exam 2024/25 و 2023/24 و 2022/23 الترمين و 2021/22."
    ],
    [
     "The given names so far: CS / modern / academy (Exam 2024/25), Future / test / password1 (Exam 2023/24), Company / test1 / test2 (Exam 2022/23 second term), Market / Modern / modern22 (Exam 2022/23 first term), University / Modern / Academy (Exam 2021/22).",
     "القيم اللي جت (الـ database ثم اليوزر ثم الباسورد)، من 2024/25 لحد 2021/22:<pre>CS / modern / academy\nFuture / test / password1\nCompany / test1 / test2\nMarket / Modern / modern22\nUniversity / Modern / Academy</pre>"
    ],
    [
     "Exam 2024/25 asked for the <b>code</b> only; the older ones ask for the <b>steps and the codes</b>. Write both to be safe.",
     "امتحان 2024/25 طلب <b>الكود</b> بس، والأقدم طلبوا <b>الخطوات والكود</b>. اكتب الاتنين عشان تضمن."
    ],
    [
     "No final has asked about the JDBC components, ResultSet or PreparedStatement yet; they are possible multiple choice items.",
     "لسه مفيش final سأل في مكونات الـ JDBC ولا الـ ResultSet ولا الـ PreparedStatement، بس ممكن ييجوا MCQ."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Definitions to write word for word",
   "ar_h": "تعريفات تتكتب بالنص",
   "pts": [
    [
     "<b>Three objectives:</b> <b>secrecy</b> (closed to unauthorized users), <b>integrity</b> (only authorized users modify data), <b>availability</b> (authorized users are not denied access).",
     "الأهداف: محدش غريب <b>يشوف</b>، ومحدش غريب <b>يعدل</b>، والمصرح له <b>ما يتمنعش</b>."
    ],
    [
     "<b>Authentication:</b> a mechanism that determines whether a user is who he claims to be.",
     "أول مفهوم: <b>إنت مين؟</b> زي الـ login بالـ password."
    ],
    [
     "<b>Authorization:</b> the granting of a right or privilege, which enables a subject to legitimately have access to a system or a system's objects.",
     "تاني مفهوم: <b>مسموحلك بإيه؟</b> زي أمر الـ GRANT."
    ],
    [
     "<b>Access control:</b> a security mechanism of a DBMS for restricting access to the database as a whole (accounts and passwords).",
     "تالت مفهوم: <b>آلية</b> في الـ DBMS بتقيد الدخول على الـ database ككل."
    ],
    [
     "<b>Threats:</b> loss of integrity, availability, confidentiality. <b>Counter-measures:</b> access control, flow control (against covert channels), encryption.",
     "تلات تهديدات وتلات إجراءات مضادة: تقييد الدخول، ومنع التسريب، والتشفير."
    ],
    [
     "<b>DBA account:</b> account creation, privilege granting, privilege revocation. <b>Audit:</b> reviewing the log for a certain time period. <b>Audit trail:</b> a log used mainly for security.",
     "الـ DBA بيعمل حسابات وبيدي ويسحب صلاحيات. والـ audit هو مراجعة الـ log لفترة معينة."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "GRANT and REVOKE",
   "ar_h": "أوامر الـ GRANT والـ REVOKE",
   "pts": [
    [
     "<code>GRANT privileges ON tables TO users [WITH GRANT OPTION];</code>",
     "الإعطاء معاه <b>TO</b>، والـ option معناها إن اللي ياخد يقدر يوزع."
    ],
    [
     "<code>REVOKE privileges ON tables FROM users;</code>",
     "السحب معاه <b>FROM</b>، وبيمشي على كل اللي خدوا من نفس السلسلة."
    ],
    [
     "<b>Levels:</b> account level (independent of the relations, such as creating tables) and relation level (one table or view).",
     "مستوى الـ account مالوش دعوة بجدول معين، ومستوى الـ relation على جدول أو view بعينه."
    ],
    [
     "<b>Some rows and columns only:</b> create a view, then <code>GRANT SELECT ON A3EMPLOYEE TO A3;</code>. <b>One column to update:</b> <code>GRANT UPDATE ON EMPLOYEE (SALARY) TO A4;</code> (standard SQL: <code>UPDATE (SALARY) ON EMPLOYEE</code>).",
     "للقراءة المحدودة اعمل <b>view</b> وادي الصلاحية عليه. وللتعديل في عمود واحد اكتب اسم العمود مع الـ UPDATE."
    ],
    [
     "<b>Book:</b> CASCADE also takes the abandoned privileges; RESTRICT refuses the command if there are any; GRANT OPTION FOR takes only the right to pass on.",
     "الـ CASCADE يسحب السلسلة، والـ RESTRICT يرفض لو فيه معتمدين، و GRANT OPTION FOR تسحب حق التوزيع بس."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "The three-users question, solved",
   "ar_h": "سؤال التلات مستخدمين محلول",
   "pts": [
    [
     "<b>X:</b><pre>GRANT INSERT, DELETE, SELECT\nON Department, Instructor\nTO Y WITH GRANT OPTION;</pre>",
     "الأمر الأول من المالك، و<b>لازم</b> WITH GRANT OPTION عشان Y هيوزع."
    ],
    [
     "<b>Y:</b><pre>GRANT INSERT, DELETE, SELECT\nON Department, Instructor\nTO Z;</pre>",
     "الأمر التاني من Y لـ Z بنفس الصلاحيات والجداول."
    ],
    [
     "<b>X:</b><pre>REVOKE INSERT ON Instructor\nFROM Z;</pre>",
     "الأمر التالت هو المطلوب في الامتحان: INSERT بس، ومن Instructor بس."
    ],
    [
     "<b>Extra line ‡:</b> in standard SQL X can cancel only what X granted, so he uses <code>REVOKE GRANT OPTION FOR INSERT ON Instructor FROM Y CASCADE;</code>",
     "سطر زيادة ‡: في الـ SQL القياسي السحب يبقى من Y بـ CASCADE، لأن Y هو اللي إدّى Z."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "DAC, MAC and encryption",
   "ar_h": "الـ DAC والـ MAC والتشفير",
   "pts": [
    [
     "<b>DAC:</b> very flexible, suits many domains. Drawback: vulnerable to malicious attacks (Trojan horse).",
     "الـ DAC مرن جدًا، وعيبه إنه يتأثر بالهجمات الخبيثة."
    ],
    [
     "<b>MAC, Bell-LaPadula (book):</b> read at your level or below, write at your level or above; TS &gt; S &gt; C &gt; U. Example: clearance S reads S, C, U and writes S, TS.",
     "مثال: اللي مستواه S يقرأ S و C و U، ويكتب في S و TS."
    ],
    [
     "<b>Symmetric:</b> same key for both sides (DES). <b>Asymmetric:</b> public key encrypts, private key decrypts (RSA); more secure but computationally expensive.",
     "المتماثل key واحد. وغير المتماثل public يشفر و private يفك، وهو أأمن وأغلى في الحسابات."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Basic concepts of database security</b>, written (Finals 2024/2025, 2022/2023 second term, 2021/2022). Write the three definitions.",
     "أكتر سؤال بيتكرر: التلات مفاهيم بتعريفاتهم."
    ],
    [
     "<b>Main objectives</b>, written (Final 2022/2023 first term) and as a choice (Final 2024/2025).",
     "الأهداف التلاتة جت مقالي مرة واختيارات مرة."
    ],
    [
     "<b>GRANT and REVOKE with three users</b> (Finals 2023/2024 and 2022/2023 first term), and it is on this year's revision slide.",
     "سؤال التلات مستخدمين جه مرتين، وموجود في سلايد المراجعة السنة دي."
    ],
    [
     "<b>True or False:</b> which command gives privileges (Final 2024/2025). GRANT gives, REVOKE takes away.",
     "جملة صح وغلط على الفرق بين الأمرين: الـ GRANT بيدي والـ REVOKE بيسحب."
    ],
    [
     "Midterms do not ask this chapter. The book parts (graphs, Bell-LaPadula, RSA) have not come in any paper we have.",
     "الميدتيرم مش بيسأل في المحاضرة دي. وأجزاء الكتاب زي الـ graphs و RSA ما جتش في أي امتحان معانا."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Redundancy: problems and solution",
   "ar_h": "التكرار: المشاكل والحل",
   "pts": [
    [
     "<b>Redundancy</b> = the same information in more than one place within a database.",
     "الـ <b>redundancy</b> نفس المعلومة في أكتر من مكان."
    ],
    [
     "Four problems: <b>redundant storage, update anomaly, insertion anomaly, deletion anomaly</b>.",
     "أربع مشاكل: <b>مساحة ضايعة</b>، و anomaly في <b>التعديل</b> وفي <b>الإضافة</b> وفي <b>المسح</b>."
    ],
    [
     "<b>Update:</b> change one copy and not all, and the data is inconsistent. <b>Insertion:</b> cannot store A without storing B. <b>Deletion:</b> deleting A also loses B.",
     "التعديل: نسخة اتغيرت والباقي لأ. الإضافة: مش عارف تخزن معلومة من غير التانية. المسح: معلومة بتضيع مع التانية."
    ],
    [
     "<b>Solution: decomposition</b> into smaller relations, guided by the functional dependencies.",
     "الحل: <b>decomposition</b> لجداول أصغر حسب الـ functional dependencies."
    ],
    [
     "Example: rating → hourly_wages, so Hourly_Emps becomes Hourly_Emps2(ssn, name, lot, rating, hours_worked) and Wages(rating, hourly_wages).",
     "مثال: الـ rating بيحدد الأجر، فنقسم:<span class=\"ltr\">Hourly_Emps2(ssn, name, lot, rating, hours_worked)</span><span class=\"ltr\">Wages(rating, hourly_wages)</span>"
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Decomposition",
   "ar_h": "الـ decomposition",
   "pts": [
    [
     "Replace R by <b>two or more</b> relations: each has a <b>proper subset</b> of the attributes, and <b>every attribute</b> of R appears.",
     "نستبدل الجدول بـ <b>جدولين أو أكتر</b>: كل واحد فيه جزء من الأعمدة، و<b>كل عمود</b> لازم يظهر."
    ],
    [
     "Problem 1: some queries become <b>more expensive</b> (join). Problem 2: we <b>may not be able to reconstruct</b> the original relation.",
     "المشكلة الأولى queries <b>أغلى</b> بسبب الـ join. والتانية ممكن <b>ما نعرفش نرجّع</b> الأصل."
    ],
    [
     "<b>Lossless join</b> = the original instance can be recovered. In a split into two relations the common attribute should be a key of one of them ‡",
     "الـ <b>lossless join</b> يعني الأصل بيرجع. والعمود المشترك المفروض يكون key في واحد من الجدولين ‡"
    ],
    [
     "<b>Tradeoff:</b> these issues versus redundancy. Sometimes we do not decompose.",
     "الـ <b>tradeoff</b>: بنوازن بين المشاكل دي والتكرار، وساعات ما بنقسمش."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "The normal forms",
   "ar_h": "الـ normal forms",
   "pts": [
    [
     "<b>1NF:</b> all attribute values are <b>atomic</b> (no composite, multivalued or nested).",
     "الـ <b>‎1NF</b>: كل القيم <b>atomic</b>."
    ],
    [
     "<b>FFD:</b> Y depends on X and not on any proper subset of X.",
     "الـ <b>FFD</b>: معتمد على X كله ومش على جزء منه."
    ],
    [
     "<b>2NF:</b> all non-key attributes are <b>FFD on the primary key</b>. A simple primary key means 2NF directly.",
     "الـ <b>‎2NF</b>: كل الـ non-key attributes معتمدة <b>FFD على الـ primary key</b>. ولو الـ key عمود واحد يبقى ‎2NF على طول."
    ],
    [
     "<b>3NF:</b> FFD on the primary key <b>and</b> all non-key attributes are <b>mutually independent</b>.",
     "الـ <b>‎3NF</b>: نفس الشرط <b>وكمان</b> الـ non-key attributes <b>مستقلة عن بعض</b>."
    ],
    [
     "<b>BCNF</b> (book only): every determinant is a candidate key.",
     "الـ <b>BCNF</b> (في الكتاب بس): كل determinant يكون candidate key."
    ]
   ]
  },
  {
   "lec": 10,
   "h": "Worked example: 1NF to 3NF",
   "ar_h": "مثال محلول: من ‎1NF لـ ‎3NF",
   "pts": [
    [
     "Employee(SSN, Pno, Name, Dno, Salary, Hours), key (SSN, Pno), one salary per department. SSN → Name, Dno, Salary; Dno → Salary; (SSN, Pno) → Hours.",
     "جدول الموظفين، والـ key عمودين، وكل قسم مرتبه واحد:<span class=\"ltr\">SSN → Name, Dno, Salary</span><span class=\"ltr\">Dno → Salary</span><span class=\"ltr\">(SSN, Pno) → Hours</span>"
    ],
    [
     "Not 2NF (Name, Dno, Salary depend on SSN alone): <b>R1</b>(SSN, Name, Dno, Salary), <b>R2</b>(SSN, Pno, Hours).",
     "مش ‎2NF لأن فيه أعمدة معتمدة على SSN بس، فنقسم:<span class=\"ltr\">R1(SSN, Name, Dno, Salary)</span><span class=\"ltr\">R2(SSN, Pno, Hours)</span>"
    ],
    [
     "R1 is not 3NF (Dno → Salary): <b>R3</b>(SSN, Name, Dno), <b>R4</b>(Dno, Salary). Final: R2, R3, R4.",
     "جدول R1 مش ‎3NF لأن القسم بيحدد المرتب، فنقسمه. النهائي R2 مع دول:<span class=\"ltr\">R3(SSN, Name, Dno)</span><span class=\"ltr\">R4(Dno, Salary)</span>"
    ],
    [
     "1NF example: department 5 has 3 locations, so make <b>DEPT_LOCATIONS</b>(Dnumber, Dlocation) with both attributes as the key.",
     "مثال الـ ‎1NF: قسم 5 له 3 أماكن، فنعمل جدول للأماكن والـ key بتاعه العمودين:<span class=\"ltr\">DEPT_LOCATIONS(Dnumber, Dlocation)</span>"
    ]
   ]
  },
  {
   "lec": 10,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>The problems of redundancy and the solution</b> (written): Exam 2024/25, 2023/24, 2022/23 first term and 2021/22. Write the four problems, one example and decomposition.",
     "سؤال <b>مشاكل الـ redundancy والحل</b> جه في Exam 2024/25 و 2023/24 و 2022/23 الترم الأول و 2021/22. اكتب الأربع مشاكل ومثال والـ decomposition."
    ],
    [
     "<b>Describe 1NF, 2NF and 3NF</b> (written): Exam 2022/23 second term and 2021/22. Definition plus the Employee example for each.",
     "سؤال <b>اشرح ‎1NF و ‎2NF و ‎3NF</b> جه في Exam 2022/23 الترم التاني و 2021/22. اكتب التعريف ومعاه مثال الموظفين."
    ],
    [
     "<b>MCQ and true/false</b> (Exam 2024/25): the definition of 3NF needs <b>both</b> conditions, and redundancy is <b>not</b> desired in a relational schema.",
     "أسئلة <b>MCQ و True/False</b> في Exam 2024/25: تعريف الـ ‎3NF محتاج <b>الشرطين</b>، والـ redundancy <b>مش</b> حاجة مرغوبة."
    ],
    [
     "In the revision sheet but not in a final yet: <b>decomposition of a relation scheme and its problems</b>.",
     "موجود في الـ revision sheet ولسه ما جاش في final: <b>الـ decomposition ومشاكله</b>."
    ]
   ]
  },
  {
   "lec": 11,
   "h": "Definitions and system types",
   "ar_h": "التعريفات وأنواع الأنظمة",
   "pts": [
    [
     "<b>Distributed database:</b> a logically interrelated collection of shared data (and a description of this data), physically distributed over a computer network.",
     "داتا <b>واحدة منطقيًا</b> و<b>متوزعة فعليًا</b> على شبكة."
    ],
    [
     "<b>DDBMS:</b> the software system that permits the management of the distributed database and makes the distribution transparent to users.",
     "الـ software اللي بيديرها ويخلي التوزيع <b>مش باين</b> للمستخدم."
    ],
    [
     "<b>Not a DDBMS:</b> a collection of files, a parallel (multiprocessor) system, data at one node only.",
     "مش DDBMS: ملفات وخلاص، أو parallel system، أو داتا على node واحدة."
    ],
    [
     "<b>Distributed processing:</b> a centralized database accessed over a network. <b>Parallel DBMS:</b> shared memory, shared disk, shared nothing.",
     "الأول داتا مركزية والدخول من الشبكة، والتاني كذا processor وله تلات معماريات."
    ],
    [
     "<b>Homogeneous:</b> same DBMS product at all sites, much easier. <b>Heterogeneous:</b> different products, integrated later, needs translations and gateways.",
     "نفس الـ DBMS في كل المواقع، أو أنواع مختلفة ومحتاجة <b>gateways</b>."
    ]
   ]
  },
  {
   "lec": 11,
   "h": "Seven advantages, seven disadvantages",
   "ar_h": "سبع مميزات وسبع عيوب",
   "pts": [
    [
     "<b>Advantages:</b> organizational structure; shareability and local autonomy; improved availability; improved reliability; improved performance; economics; modular growth.",
     "المميزات: شكل المؤسسة، والمشاركة مع الاستقلال، و availability و reliability و performance، والاقتصاد، والنمو."
    ],
    [
     "<b>Disadvantages:</b> complexity; cost; security; integrity control more difficult; lack of standards; lack of experience; database design more complex.",
     "العيوب: التعقيد، والتكلفة، والأمان، والـ integrity، وقلة الـ standards، وقلة الخبرة، وصعوبة التصميم."
    ]
   ]
  },
  {
   "lec": 11,
   "h": "Fragmentation",
   "ar_h": "الـ fragmentation",
   "pts": [
    [
     "<b>Vertical</b> = projection, attributes, rebuilt by <b>join</b>, no tuple migration. Example: (eid, name) and (eid, city).",
     "الرأسي أعمدة، ويرجع بالـ <b>join</b>، والـ key في كل جزء."
    ],
    [
     "<b>Horizontal</b> = selection, tuples by a condition, rebuilt by <b>union</b>, may need tuple migration. Example: city = 'NYC' and city = 'EDI'.",
     "الأفقي صفوف بشرط، ويرجع بالـ <b>union</b>، والصف ممكن ينتقل."
    ],
    [
     "<b>Mixed</b> = Select-Project query, rebuilt by <b>union and outer join</b>. Example: (eid, name) of the NYC rows.",
     "المختلط صفوف وأعمدة مع بعض، ويرجع بالـ union والـ outer join."
    ],
    [
     "<b>Why:</b> usage, efficiency, parallelism, security. <b>Disadvantages:</b> performance, integrity.",
     "أربع أسباب وعيبين، واكتب جملة قدام كل سبب."
    ]
   ]
  },
  {
   "lec": 11,
   "h": "Replication, concurrency and recovery",
   "ar_h": "الـ replication والـ concurrency والـ recovery",
   "pts": [
    [
     "<b>Why:</b> availability/reliability if one site fails, and parallelism (faster queries). <b>Price:</b> more overhead on updates.",
     "بننسخ عشان لو موقع وقع وعشان السرعة، والتمن إن الـ updates أغلى."
    ],
    [
     "<b>Synchronous:</b> all copies updated <b>before the commit</b>; transparent, consistent, expensive.",
     "كل النسخ تتحدث <b>قبل</b> الـ commit: متطابقة بس غالية."
    ],
    [
     "<b>Asynchronous:</b> copies periodically updated, the commit may come first; cheaper. <b>Peer-to-peer</b> (master copies) or <b>primary site</b> (only the primary is updateable).",
     "النسخ بتتحدث كل فترة، والـ commit ممكن يسبق: أرخص، ونوعين."
    ],
    [
     "<b>Example:</b> 1000 minus 200 with 3 copies: synchronous readers all see 800; asynchronous readers of another copy may still see 1000.",
     "مثال: سحبنا 200 من 1000. في الأول الكل يشوف 800، وفي التاني ممكن حد يشوف 1000 لفترة."
    ],
    [
     "<b>Five problems:</b> multiple copies, failure of sites, failure of communication links, distributed commit (two-phase commit), distributed deadlock.",
     "خمس مشاكل: النسخ، ووقوع موقع، وقطع الاتصال، والـ commit الموزع، والـ deadlock الموزع."
    ]
   ]
  },
  {
   "lec": 11,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Replication: why, and the types of updates</b> (Finals 2024/2025, 2023/2024, 2022/2023 first term, 2021/2022). The most repeated question of the chapter.",
     "سؤال الـ replication جه في <b>أربع فاينالات من خمسة</b>، فاحفظه الأول."
    ],
    [
     "<b>Advantages and disadvantages of DDBMSs</b> (Finals 2022/2023 first term and 2021/2022).",
     "المميزات والعيوب جم مرتين، واحفظ السبعة والسبعة بالترتيب."
    ],
    [
     "<b>Types of data fragmentation</b> (Final 2022/2023 second term).",
     "أنواع الـ fragmentation جت مرة مقالي."
    ],
    [
     "<b>True or False on the definitions</b> of replication and fragmentation (Final 2024/2025): copying is replication, dividing is fragmentation.",
     "صح وغلط على التعريفين: النسخ replication، والتقسيم fragmentation."
    ],
    [
     "On the revision slide but not asked yet: describe distributed databases, types of DDBMS, why fragment. Midterms do not ask this chapter.",
     "في سلايد المراجعة وما جتش لسه: وصف الـ distributed databases، وأنواع الـ DDBMS، وليه بنقسم. والميدتيرم مش بيسأل في المحاضرة دي."
    ]
   ]
  }
 ]
};
