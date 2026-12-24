// Final-exam revision for oop: every lecture, exam-focused summary in English and Egyptian Arabic per point. Merged by build.mjs.
window.FINAL = window.FINAL || {};
FINAL.oop = {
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
   "h": "Structured programming vs OOP",
   "ar_h": "الـ structured programming والـ OOP",
   "pts": [
    [
     "<b>Structured programming:</b> top-down; improves the clarity, quality and development time; uses selection, repetition, block structures and subroutines.",
     "الـ structured من فوق لتحت، وأدواته اختيار وتكرار و blocks و subroutines."
    ],
    [
     "<b>goto</b> is unstructured and leads to <b>spaghetti code</b>: difficult to follow and maintain.",
     "الـ goto بتعمل كود متلخبط اسمه spaghetti code."
    ],
    [
     "<b>OOP</b> = a programming <b>paradigm</b> that relies on classes and objects. Languages: C++, Java, Python.",
     "الـ OOP طريقة برمجة مش لغة، قايمة على classes و objects."
    ],
    [
     "<b>Focus:</b> process then data, against data first with no repetition. <b>Approach:</b> top-down, against every object inherits its behavior from its upper class.",
     "التركيز والأسلوب: واحدة عملية ومن فوق لتحت، والتانية بيانات ووراثة سلوك."
    ],
    [
     "<b>Security:</b> OOP is more secure (data hiding). <b>Reusability:</b> OOP is better, since structured has more function dependency.",
     "الأمان سببه إخفاء البيانات، وإعادة الاستخدام سببها قلة الاعتماد بين الـ functions."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Class and object",
   "ar_h": "الـ class والـ object",
   "pts": [
    [
     "<b>Class:</b> a family of objects that have something in common; it contains <b>attributes and methods</b>, never only one of them.",
     "الـ class عيلة objects، وفيها الاتنين: بيانات و methods."
    ],
    [
     "<b>Object:</b> an instance of a class, with its own values for the attributes.",
     "الـ object نسخة من الـ class بقيم خاصة بيه."
    ],
    [
     "<b>Create it:</b> <code>Bird b = new Bird( );</code> Steps: declaration, instantiation (new), initialization (constructor).",
     "عشان تعمله: <code>new</code> واسم الـ class والقوسين."
    ],
    [
     "<b>Reach it:</b> <code>b.age = 2;</code> for an attribute, <code>b.fly( );</code> for a method.",
     "النقطة بتوصلك للمتغير أو للـ method."
    ],
    [
     "<b>Worked example:</b> after <code>Human h1 = new Human( );</code> h1 has name null, age 0.0. After <code>h1.age = 30;</code> age is 30.0, and another object h2 is not affected.",
     "مثال: بعد الـ new الاسم null والعمر 0.0، ولما نغير عمر h1 الباقي مش بيتأثر."
    ],
    [
     "<b>UML figure of a class:</b> a rectangle with name, attributes, methods (RentalCar in the revision sheet).",
     "الرسمة مستطيل بتلات أجزاء: الاسم، والـ attributes، والـ methods."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "Java basics",
   "ar_h": "أساسيات Java",
   "pts": [
    [
     "<b>javac</b> gives platform independent <b>byte code</b>; the <b>JVM</b> interprets it. Write Once, Run Anywhere.",
     "الـ compiler بيطلع byte code، والـ JVM بتشغله على أي جهاز."
    ],
    [
     "The file name is the name of its <b>public class</b> + .java; only one public class per file; order: package, import, class.",
     "الملف باسم الـ public class، وواحدة بس في الملف، والترتيب package ثم import ثم class."
    ],
    [
     "Names begin with a letter, $ or _ ; Java is case sensitive; a keyword is not a name.",
     "الاسم ميبدأش برقم، والحروف الكبيرة والصغيرة بتفرق."
    ],
    [
     "<b>Local variable:</b> no default value. <b>Instance:</b> one copy per object. <b>Static:</b> one copy per class. Defaults: 0, false, null.",
     "الـ local من غير قيمة افتراضية، والـ instance لكل object، والـ static واحدة للكل."
    ],
    [
     "<b>Example:</b> <code>static int b; int a;</code> with objects c1 and c2: <code>c1.a = 5;</code> leaves c2.a = 0, but <code>Counter.b = 7;</code> is seen by both.",
     "مثال: تغيير a في object واحد مش بيبان في التاني، أما b المشتركة فبتبان عند الاتنين."
    ],
    [
     "Strings are immutable objects; compare them with <b>equals( )</b>. StringBuffer can be changed.",
     "الـ String مش بيتغير، والمقارنة بـ <code>equals</code>، والـ StringBuffer بيتعدل."
    ]
   ]
  },
  {
   "lec": 1,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>MCQ: create an object</b> of class Bird, Cars or Cats. Right: new + name + ( ). (Exam 2022/23 first term, Exam 2021/22; Midterm 2023/24 A and B, Midterm 2022/23 A and B)",
     "سؤال عمل الـ object اتكرر في فاينالين و 4 ميدتيرم، فمتضيعوش."
    ],
    [
     "<b>MCQ: an object of a class carries</b> properties and methods, both. (Midterm 2022/23 A and B)",
     "الـ object شايل الاتنين: properties و methods."
    ],
    [
     "<b>True or False:</b> \"Any class contains <b>only</b> shared properties\" or \"only shared methods\": False. \"Any class contains shared attributes and methods\": True. (all 5 midterms, 2022/23 and 2023/24)",
     "دور على كلمة only: لو موجودة تبقى غلط، ولو قال الاتنين تبقى صح."
    ],
    [
     "<b>Written: define an object</b> with a Java example, together with another characteristic from Lecture 2. (Exam 2024/25, Exam 2022/23 second term, Exam 2021/22)",
     "تعريف الـ object بييجي مقالي مع كود، ومعاه تعريف تاني من المحاضرة 2."
    ],
    [
     "<b>Written: what is a class, with a figure</b>, is question 3 of the revision sheet; it was not found in the papers we have.",
     "سؤال الـ class بالرسمة موجود في شيت المراجعة، ومجاش في الامتحانات اللي عندنا."
    ],
    [
     "Structured programming, Java features, operators, loops and strings: no paper we have asks them directly. Know them, but give the time to the points above.",
     "باقي المحاضرة مجاش مباشر في الامتحانات اللي عندنا: افهمه، بس وقتك الأكبر للي فوق."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "The definitions to write word for word",
   "ar_h": "التعريفات اللي تتكتب بالنص",
   "pts": [
    [
     "<b>Class:</b> stands for a family of objects that have a property or more in common. <b>Object:</b> an instance of a class.",
     "الـ class عيلة objects بينهم صفة مشتركة، والـ object نسخة منها."
    ],
    [
     "<b>Abstraction:</b> filtering out the extraneous properties of objects. <code>String name; double age;</code>",
     "الـ abstraction تصفية الصفات الزيادة."
    ],
    [
     "<b>Encapsulation:</b> no direct access is granted to the data; instead, it is hidden. To gain access to the data, you interact with the object responsible for it. <code>private int x;</code>",
     "الـ encapsulation بيانات متخبية، والوصول عن طريق الـ object المسؤول."
    ],
    [
     "<b>Polymorphism:</b> the ability of two different objects to respond to the same request message in their own unique way. Example: method overloading.",
     "الـ polymorphism نفس الطلب وكل object يرد بطريقته."
    ],
    [
     "<b>Inheritance:</b> general characteristics of a class can be inherited by children classes and also be added to. <code>extends</code>",
     "الـ inheritance الابن ياخد من الأب ويزود."
    ],
    [
     "<b>Association:</b> relation between two separate classes which establishes through their objects. Two forms: composition and aggregation.",
     "الـ association علاقة بين اتنين classes منفصلين، وليها نوعين."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Composition and aggregation",
   "ar_h": "الـ composition والـ aggregation",
   "pts": [
    [
     "<b>Composition:</b> strong; an object owns another that cannot exist without the owner; part-of. Human and heart, <b>Cars and Engine</b>.",
     "القوية: مالك ومملوك، زي القلب والمحرك."
    ],
    [
     "<b>Aggregation:</b> weak; both exist independently; has-a. Team and Player, Bank and Employee, <b>Doctors and Student</b>.",
     "الضعيفة: كل واحد مستقل، زي اللاعب والموظف والطالب."
    ],
    [
     "<b>Test:</b> delete the big object. If the small one is still there, it is aggregation; if not, it is composition.",
     "امسح الكبير في خيالك وشوف الصغير هيفضل ولا لأ."
    ],
    [
     "<b>In code:</b> composition: <code>Car( ) { engine = new Engine( ); }</code>. Aggregation: the Player is made outside and added to the team's list.",
     "في الكود: لو الجزء بيتعمل جوه الـ constructor يبقى composition، ولو جاي جاهز من بره يبقى aggregation."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "Code patterns with their results",
   "ar_h": "أكواد ونتايجها",
   "pts": [
    [
     "<b>Overloading:</b> calc_acceleration(d) returns d * 100, so 120 gives 12000.0; the version with two values returns d * seconds * 100, so (120, 30) gives 360000.0.",
     "الـ overloading: قيمة واحدة تنادي الأولى، وقيمتين تنادي التانية."
    ],
    [
     "<b>Getter and setter:</b> <code>private int age;</code> with public getAge( ) and setAge(int newAge). A get without a set makes the field read-only.",
     "المتغير private والـ methods تكون public. ولو عملت get بس يبقى للقراءة فقط."
    ],
    [
     "<b>Direct access to a private field from another class</b> does not compile: x has private access in Vehicle.",
     "لو وصلت لمتغير private من class تانية الـ compiler يرفض."
    ],
    [
     "<b>Parent reference:</b> <code>Animal a = new Deer( );</code> is legal, because a Deer IS-A Animal.",
     "متغير الأب يقدر يشاور على object من الابن."
    ],
    [
     "<b>Fix the slides:</b> the parameter and the formula need the same name (seconds), and <code>num_of_tyres = 2;</code> goes inside a constructor. ‡",
     "صلح غلطات السلايد وإنت بتكتب: اسم الـ parameter، ومكان سطر عدد الكاوتش."
    ]
   ]
  },
  {
   "lec": 2,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Essay, define two with Java examples (6 to 7 marks), in every final:</b> object and polymorphism (Exam 2024/25, Exam 2022/23 second term); abstraction and encapsulation (Exam 2023/24); polymorphism and abstraction (Exam 2022/23 first term); object and encapsulation (Exam 2021/22).",
     "المقالي ثابت في كل فاينال: تعريفين بأكوادهم. أكتر اتنين اتكرروا مع بعض هما object و polymorphism."
    ],
    [
     "<b>Essay in the midterm (4 marks):</b> abstraction (Midterm 2022/23 A), encapsulation (Midterm 2022/23 B), aggregation (Midterm 2022/23 C).",
     "في الميدتيرم تعريف واحد بـ 4 درجات، وكل نموذج كان ليه تعريف."
    ],
    [
     "<b>Cars and Engine = composition</b> (Exam 2023/24, Exam 2021/22, Midterm 2022/23 A). <b>Doctors and Student = aggregation</b> (Midterm 2022/23 B).",
     "أشهر زوجين: العربية والمحرك composition، والدكاترة والطالب aggregation."
    ],
    [
     "<b>Strong and weak:</b> strong dependency = composition (Midterm 2023/24 A, Exam 2022/23 second term); weak dependency = aggregation (Exam 2023/24); aggregation = weak association (Midterm 2023/24 B, Exam 2022/23 first term).",
     "كلمة strong معناها composition، وكلمة weak معناها aggregation."
    ],
    [
     "<b>Encapsulation protects data:</b> True or False, or MCQ, in three finals (Exam 2024/25, Exam 2022/23 second term, Exam 2021/22) and four midterms (Midterm 2023/24 A, Midterm 2022/23 A, B and C). \"Does not guarantee to protect\" is False (Exam 2024/25, Midterm 2022/23 A and B).",
     "حماية البيانات سؤال شبه ثابت. اقرا الجملة كويس لو فيها not."
    ],
    [
     "<b>Method overloading</b> is an example of polymorphism, not of inheritance (Exam 2024/25, Exam 2023/24, Midterm 2022/23 A and B).",
     "الـ overloading مع polymorphism، ولو قال inheritance تبقى غلط."
    ],
    [
     "<b>Objects of different classes communicate = association</b> (Exam 2024/25, Exam 2022/23 first term); <code>student.grade = doctor.setGrade( );</code> = association (Exam 2022/23 second term).",
     "كلمة communicate مفتاح الـ association."
    ],
    [
     "<b>Not an example of abstraction:</b> <code>student1.GPA=3;</code> (Midterm 2023/24 A, Exam 2022/23 first term, Midterm 2022/23 B).",
     "السطر اللي بيحط قيمة هو المختلف عن الباقي."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Constructor in one look",
   "ar_h": "الـ constructor في نظرة",
   "pts": [
    [
     "<b>Constructor</b> = a method with the <b>same name of the class</b> and <b>no return type</b>. It receives none or any number of parameters.",
     "الـ constructor هو method بنفس اسم الـ class <b>ومن غير return type</b>، وبتاخد أي عدد من الـ parameters أو ولا واحد."
    ],
    [
     "<b>Two usages:</b> create an object, and initialize attributes of objects.",
     "استخدامين: يعمل object، ويدي الـ attributes قيم ابتدائية."
    ],
    [
     "<b>Created automatically even when it is not written</b>, but only if the class has no constructor at all.",
     "بيتعمل لوحده لو مكتبتوش، بس لو الـ class <b>مفيهوش ولا constructor</b>."
    ],
    [
     "<b>With void it is a regular method.</b> new does not run it, so attributes stay null / 0.",
     "مع void بيبقى method عادية، و new مش بينفذها، فالقيم بتفضل null أو صفر."
    ],
    [
     "<b>To create an object:</b> new + constructor + parentheses: <code>Test t = new Test( );</code>",
     "عشان تعمل object: كلمة new وبعدها الـ constructor وبعده القوسين."
    ],
    [
     "<b>You must call it, you need not write it.</b>",
     "لازم <b>تناديه</b>، مش لازم <b>تكتبه</b>."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Can and cannot",
   "ar_h": "ينفع ومينفعش",
   "pts": [
    [
     "<b>Can:</b> be overloaded, receive parameters, be public.",
     "ينفع: overloading، وياخد parameters، ويبقى public."
    ],
    [
     "<b>Cannot:</b> be overridden, be inherited, be final, have a return type.",
     "مينفعش: override، ولا يتورث، ولا final، ولا ليه return type."
    ],
    [
     "<b>Private: False in this course</b>, although real Java compiles it ‡.",
     "الـ private: إجابة المادة <b>False</b> مع إن Java بتقبله ‡."
    ],
    [
     "<b>It does not return a value, but it returns an object: True.</b>",
     "جملة إنه مبيرجعش قيمة لكن بيرجع object إجابتها <b>True</b>."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "Overloading",
   "ar_h": "الـ overloading",
   "pts": [
    [
     "<b>Method overloading:</b> more than one method with the same name, different parameters (type, number or both), in the same class. It is an example of polymorphism.",
     "أكتر من method بنفس الاسم و parameters مختلفة في نفس الـ class، وهو مثال على الـ polymorphism."
    ],
    [
     "<b>Example:</b> <code>int add(int a, int b)</code>, <code>double add(double a, double b)</code>, <code>int add(int a, int b, int c)</code>.",
     "مثال: 3 methods اسمهم add، واحدة برقمين int، وواحدة برقمين double، وواحدة بـ 3 أرقام."
    ],
    [
     "<b>Not overloading:</b> changing only the return type or only the parameter names. Both are compile errors.",
     "مش overloading: لو غيرت الـ return type بس أو أسماء الـ parameters بس، والاتنين compile error."
    ],
    [
     "<b>Constructor overloading:</b> Human( ) gives name X, Human(String s) gives the passed name. Benefit: different initializations.",
     "الـ constructor overloading: الفاضي بيدي X، والتاني بياخد الاسم اللي بعته. الفايدة: قيم ابتدائية مختلفة."
    ],
    [
     "<b>Lost default:</b> with only Car(String s), <code>new Car( )</code> is a compile error. Add <code>Car( ) { }</code>.",
     "لو كتبت constructor بـ String بس، القوس الفاضي بقى error. ضيف <code>Car( ) { }</code>."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "From the course book",
   "ar_h": "من كتاب المادة",
   "pts": [
    [
     "<b>Method header:</b> modifier, return type, name, parameter list. <b>Signature</b> = name + parameter list.",
     "الـ header فيه الـ modifier والـ return type والاسم والـ parameters. والـ signature هي الاسم والـ parameters بس."
    ],
    [
     "<b>Pass by value:</b> the method gets copies. After swapFunction(a, b), main still has 30 and 45.",
     "التمرير بالقيمة: الـ method بتاخد نسخ، فبعد الـ swap لسه 30 و 45 في الـ main."
    ],
    [
     "<b>Varargs</b> <code>double... numbers</code>: only one, and last.",
     "الـ varargs: واحد بس، وآخر parameter."
    ],
    [
     "<b>No destructor in Java:</b> garbage collection reclaims an object when no references to it exist. finalize( ) runs just before that, do not rely on it.",
     "مفيش destructor: الـ garbage collection بتاخد الـ object اللي محدش بيشاور عليه، و finalize قبلها على طول ومتعتمدش عليها."
    ],
    [
     "<b>Recursion:</b> a method calls itself. fact(4) = 4 × 3 × 2 × 1 = 24, with the stop if (n == 1) return 1;",
     "الـ recursion: الـ method بتنادي نفسها ولازم شرط وقوف. الـ factorial بتاع 4 يساوي 24."
    ]
   ]
  },
  {
   "lec": 3,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Write a class program, 6 marks, in every midterm</b>: attributes + method that returns + constructor. 2023/24 asks two constructors and two objects in main; form C of 2022/23 asks a child class.",
     "اكتب class كامل بـ <b>6 درجات في كل midterm</b>: attributes و method بترجع قيمة و constructor. وفي 2023/24 طلبوا اتنين constructors و 2 objects في الـ main."
    ],
    [
     "<b>Define method overloading with examples, 4 marks</b> (Midterm 2023/24 A and B).",
     "عرف الـ method overloading مع أمثلة، 4 درجات (midterm 2023/24 النموذجين)."
    ],
    [
     "<b>Constructors cannot be overridden</b>, can be overloaded (Exam 2024/25, 2023/24; Midterms 2022/23 A and C, 2023/24 A).",
     "الـ constructor مينفعش override وينفع overloading، سؤال متكرر جدًا في الـ final والـ midterm."
    ],
    [
     "<b>void + the class name = regular method</b> (Exam 2024/25, 2021/22; and as a trap in the constructor forms of 2023/24 and 2022/23).",
     "كلمة void مع اسم الـ class يعني <b>method عادية</b>، بتيجي MCQ وبتيجي فخ جوه الاختيارات."
    ],
    [
     "<b>Must you create the constructor? False. Must you call it? True</b> (Exam 2022/23 both terms; Midterms 2022/23 A and B, 2023/24 A and B).",
     "لازم <b>تعمل</b> constructor؟ False. لازم <b>تناديه</b>؟ True. اقرا الفعل كويس."
    ],
    [
     "<b>Returns no value but returns an object: True</b> (Exam 2024/25, 2023/24, 2022/23 second term).",
     "مبيرجعش قيمة لكن بيرجع object إجابتها True، جت في 3 finals."
    ],
    [
     "<b>int mine( ) is overloaded by int mine(String s)</b> (Exam 2024/25).",
     "اللي تعمل overloading لـ <code>int mine( )</code> هي <code>int mine(String s)</code>، جت في final 2024/25."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Inheritance in one look",
   "ar_h": "الـ inheritance في نظرة",
   "pts": [
    [
     "<b>Inheritance</b> = a mechanism to derive a class from another class, so classes in a hierarchy share attributes and methods.",
     "الـ inheritance إنك تعمل class من class تاني، فيشتركوا في الـ attributes والـ methods."
    ],
    [
     "<b>superclass = parent class. subclass = child class.</b> Keyword: <b>extends</b>. <code>class Child extends Parent</code>",
     "الـ superclass هو الـ parent والـ subclass هو الـ child، والكلمة هي <b>extends</b>."
    ],
    [
     "<b>One parent only.</b> Without extends the class implicitly extends <b>Object</b>, the root of all hierarchies.",
     "كل class ليه <b>parent واحد بس</b>. ومن غير extends بيورث من <b>Object</b>."
    ],
    [
     "<b>Benefits:</b> code reusability; one superclass for many subclasses; avoids duplicity and data redundancy; avoids space and time complexity.",
     "الفوايد: code reusability، و superclass واحد لكذا subclass، ومنع التكرار، وتقليل المساحة والوقت."
    ],
    [
     "<b>Not inherited:</b> private members and constructors. So \"inherits ALL methods and properties\" is <b>False</b>.",
     "مش بيتورث: الـ private والـ constructors. عشان كده الجملة اللي فيها <b>ALL</b> إجابتها False."
    ],
    [
     "<b>Types:</b> single, multilevel, hierarchical by classes; multiple and hybrid through interface only.",
     "الأنواع: single و multilevel و hierarchical بالـ classes، والـ multiple والـ hybrid بالـ interface بس."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Constructors and super",
   "ar_h": "الـ constructors و super",
   "pts": [
    [
     "<b>The parent constructor runs first</b>, automatically, then the child constructor body.",
     "الـ constructor بتاع الـ parent بيتنفذ <b>الأول</b> لوحده، وبعده بتاع الـ child."
    ],
    [
     "<b>Example:</b> parent sets volt = 120. new Mobiles( ) gives 120.0. new Mobiles(200) gives 120 first, then 200.0.",
     "مثال الموبايل: الفاضي طلع 120.0 من الـ parent، والتاني اتحط له 120 وبعدين اتغير لـ 200.0."
    ],
    [
     "<b>super( )</b> calls the parent constructor (first line). <b>super.move( )</b> calls the parent version of an overridden method.",
     "كلمة <code>super( )</code> لـ constructor الـ parent، و <code>super.move( )</code> لنسخته من الـ method."
    ],
    [
     "<b>Error to know:</b> the parent has only Animal(String s) and the child does not write super(...). Correct it with <code>Animal( ) { }</code> or <code>super(\"bird\");</code>.",
     "غلطة مشهورة: الـ parent مفيهوش constructor فاضي والـ child مكتبش super. الحل تضيف الفاضي أو تكتب super بقيمة."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "Overriding",
   "ar_h": "الـ overriding",
   "pts": [
    [
     "<b>Overriding</b> = class and its parent class; same name, parameter types, number and arrangement; same return type.",
     "الـ overriding بين الـ class والـ parent: نفس الاسم والـ parameters والـ return type."
    ],
    [
     "<b>Overloading</b> = same class, same name, different parameters.",
     "الـ overloading في نفس الـ class: نفس الاسم و parameters مختلفة."
    ],
    [
     "<b>Example:</b> Animal.move( ) prints I can move; Bird.move( ) prints I can move and fly. Animal.move(int n) is overloading.",
     "مثال: الـ move في Bird عملت override، والـ move اللي بتاخد رقم في Animal دي overloading."
    ],
    [
     "<b>Cannot be overridden:</b> final methods, private methods, constructors. <b>static</b> by static only.",
     "مينفعش override: الـ final والـ private والـ constructors. والـ static بـ static بس."
    ],
    [
     "<b>Access cannot be narrower:</b> public is overridden by public only.",
     "الـ access مينفعش يضيق: الـ public بـ public بس."
    ],
    [
     "<b>Dynamic method dispatch:</b> the type of the <b>object</b> chooses the version at run time. The type of the <b>reference</b> decides what compiles.",
     "وقت التشغيل <b>نوع الـ object</b> بيختار النسخة، ووقت الـ compile <b>نوع المتغير</b> بيحدد المسموح."
    ],
    [
     "<b>Example:</b> <code>Animal b = new Dog( );</code> b.move( ) runs the version of Dog; b.bark( ) is a compile error.",
     "مثال: متغير نوعه Animal بيشاور على Dog، الـ move بتطلع نسخة Dog، والـ bark بتطلع compile error."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "IS-A and HAS-A",
   "ar_h": "الـ IS-A والـ HAS-A",
   "pts": [
    [
     "<b>IS-A</b> = inheritance: Dog IS-A Mammal, Mammal IS-A Animal, hence Dog IS-A Animal. Check it with <b>instanceof</b>.",
     "الـ IS-A هي الوراثة، وبنتأكد منها بـ instanceof اللي بترجع true أو false."
    ],
    [
     "<b>HAS-A</b> = aggregation: an attribute whose type is another class. Van HAS-A Speed, Employee HAS-A Address.",
     "الـ HAS-A هي الـ aggregation: attribute نوعه class تاني، زي الـ Employee وعنده Address."
    ]
   ]
  },
  {
   "lec": 4,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Which constructor is called first for a child object? The parent's</b> (Exam 2024/25, 2022/23 both terms).",
     "أنهي constructor بيتنادى الأول؟ بتاع الـ <b>parent</b>. جت في 3 finals."
    ],
    [
     "<b>The keyword for inheritance: extends</b> (Exam 2021/22; Midterms 2022/23 A and B, 2023/24 A and B).",
     "الكلمة اللي بتعمل inheritance هي <b>extends</b>، في final 2021/22 وفي 4 نماذج midterm."
    ],
    [
     "<b>Inherits ALL methods and properties: False</b> (Midterm 2022/23 B, 2023/24 A). Without \"all\": True (Midterm 2023/24 B).",
     "لو الجملة فيها all تبقى False، ومن غيرها الـ key بيقول True."
    ],
    [
     "<b>Code reusability = inheritance; super( ) calls the parent constructor; same name with different parameters in parent and child = none of the mentioned</b> (Exam 2021/22).",
     "في final 2021/22: الـ code reusability هي inheritance، و super بتنادي constructor الـ parent، ونفس الاسم بـ parameters مختلفة بين الاتنين إجابته none."
    ],
    [
     "<b>Define method overriding with Java code, 6 marks</b> (Exam 2022/23 second term): definition + Animal and Bird + two rules.",
     "عرف الـ method overriding بكود Java بـ 6 درجات: التعريف ومثال Animal و Bird وقاعدتين."
    ],
    [
     "<b>Write a parent and a child class, 6 marks</b> (Midterm 2022/23 C): Employee and Manager, the child constructor receives the department.",
     "اكتب parent و child بـ 6 درجات: Employee و Manager، والـ constructor بتاع الـ child بياخد القسم."
    ],
    [
     "<b>Find the errors in two classes</b> (all finals): private used in the child, private constructor, narrower access in overriding.",
     "سؤال الأخطاء في 2 classes في كل final: استخدام private في الـ child، أو constructor عليه private، أو override بـ access أضيق."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "The four modifiers",
   "ar_h": "الأربع modifiers",
   "pts": [
    [
     "<b>public</b>: widest scope, accessible from everywhere. Given to classes, attributes, constructors, methods.",
     "الـ public للكل ومن أي مكان، وبتتكتب للـ class والـ attribute والـ constructor والـ method."
    ],
    [
     "<b>private</b>: only within the class. Not even the same package, not even the child.",
     "الـ private جوه الـ class وبس، لا الجار ولا الابن."
    ],
    [
     "<b>protected</b>: the whole package + subclasses in other packages. Given to variables, methods, constructors.",
     "الـ protected للـ package كلها ومعاها الأبناء اللي بره."
    ],
    [
     "<b>default (friendly)</b>: no keyword is written; only within the same package.",
     "الـ default من غير أي كلمة، وللـ package بس."
    ],
    [
     "Order: <span class=\"ltr\">private → default → protected → public</span>",
     "الترتيب من الأضيق للأوسع:<span class=\"ltr\">private → default → protected → public</span>"
    ],
    [
     "Table by place (class / package / subclass outside / anyone outside):<pre>public     Y  Y  Y  Y\nprotected  Y  Y  Y  N\ndefault    Y  Y  N  N\nprivate    Y  N  N  N</pre>",
     "الجدول بالأماكن: الـ class، بعده الـ package، بعده ابن بره، بعده أي حد بره. كل modifier بيقف بدري خطوة عن اللي فوقه."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Class and constructor rules",
   "ar_h": "قواعد الـ class والـ constructor",
   "pts": [
    [
     "A class can be <b>public, default, final, abstract</b>. It cannot be <b>private, protected, static</b>.",
     "الـ class مينفعش private ولا protected ولا static."
    ],
    [
     "Reasons: private = only visible within the enclosing class; protected = only visible within the enclosing class and any subclasses.",
     "السبب: الكلمتين معناهم مربوط بـ class حواليه، والـ class العادي مفيش حاجة حواليه."
    ],
    [
     "Protected members do not need a protected class. A public class can be inherited.",
     "الـ protected methods بتعيش في class عادي، والـ public class بيتورث."
    ],
    [
     "Constructors cannot be private (the doctors' answer). A parent in another package needs a <b>public</b> constructor (protected also works).",
     "الـ constructor مش private، ولو الأب في package تانية خليه public."
    ],
    [
     "<code>import p1.*;</code> gives the names, not the permission. Package names are case sensitive.",
     "الـ <code>import</code> بيعرّف الأسماء بس، والحروف الكبيرة بتفرق."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "Error question: worked example",
   "ar_h": "سؤال الأخطاء: مثال محلول",
   "pts": [
    [
     "<b>Question.</b> Employee (public, package Pack1): <code>String name;</code> <code>private double salary;</code> <code>public Employee( ) { name = \"Mona\"; salary = 3000; }</code>. In Pack2: <code>private class Manager extends Employee</code> with <code>public int team;</code>, <code>Manager( ) { team = 5; }</code> and a main that prints m.name, m.salary, m.team.",
     "المثال: الأب في <code>Pack1</code> والابن في <code>Pack2</code>، يعني الـ default هيبقى مشكلة."
    ],
    [
     "Error 1: <code>private class Manager</code>. A class cannot be private. Write <code>class Manager</code>.",
     "أول غلطة في رأس الـ class، شيل private."
    ],
    [
     "Error 2: <code>m.name</code>. name is default and Manager is in another package. Write <code>public String name;</code>.",
     "تاني غلطة: <code>name</code> معمولة default ومقفولة بره <code>Pack1</code>."
    ],
    [
     "Error 3: <code>m.salary</code>. salary is private. Write <code>public double salary;</code>.",
     "تالت غلطة: <code>salary</code> معمولة private."
    ],
    [
     "Output after correction (we ran it): <pre>Mona\n3000.0\n5</pre>",
     "الناتج بعد التصحيح: Mona وبعدها <code>3000.0</code> لأنها double، وبعدها 5."
    ],
    [
     "Traps: <code>void Human( )</code> is a regular method, not an error; an unset String prints null and an unset double 0.0; static main needs an object.",
     "الفخاخ: الـ void قبل اسم الـ class مش error، والقيم الفاضية بتطلع <code>null</code> أو <code>0.0</code>، والـ main محتاجة object."
    ]
   ]
  },
  {
   "lec": 5,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Find, justify and correct errors</b> + output + class diagram, 6 to 12 marks: static class and a default attribute in another package (Exam 2024/25); private constructor and private age (Exam 2023/24, Revision sheet Essay 9); protected class, default constructor and default name (Exam 2022/23, second term).",
     "أهم سؤال: طلّع الأخطاء واكتب السبب والتصحيح والناتج وارسم الـ class diagram. جه في كل الفاينالات."
    ],
    [
     "<code>protected class Person{ }</code> gives a compilation error (Exam 2023/24). All can be access modifiers to a class except protected (Exam 2022/23, first term).",
     "الـ class الـ protected بيطلع compilation error، سؤال متكرر."
    ],
    [
     "Classes can never be private: True (Exam 2022/23, second term). private for classes, methods, constructors and attributes: False (Exam 2022/23, first term).",
     "الـ class مينفعش private، فأي جملة بتقول private للـ classes غلط."
    ],
    [
     "We write the keyword friendly: False (Exam 2024/25, Revision sheet). Protected members must exist in a protected class: False (Midterm 2022/23 Form C, Revision sheet).",
     "كلمة friendly مش بتتكتب، والـ protected methods مش محتاجة protected class."
    ],
    [
     "<code>protected int x;</code> compiles correctly (Exam 2022/23, first term). public classes cannot be inherited: False (Exam 2021/22).",
     "الـ attribute ينفع protected عادي، والـ public class بيتورث."
    ],
    [
     "private attributes of a parent can be accessed by the child when: none of the mentioned (Revision sheet MCQ 20).",
     "الابن مش بيوصل للـ private في أي حالة، فالإجابة none of the mentioned."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "static",
   "ar_h": "الـ static",
   "pts": [
    [
     "Given to <b>methods and attributes</b>. A <b>shared memory location for all objects</b>. A class cannot be static.",
     "للـ methods والـ attributes، ومكان واحد مشترك للكل، ومينفعش مع الـ class."
    ],
    [
     "Example: <code>static double salary</code>; <code>c1.salary = 1000; c2.salary = 2000;</code> both print <b>2000.0</b>. Without static: 1000.0 and 2000.0.",
     "مثال: لو static الاتنين يطبعوا <code>2000.0</code>، ومن غيرها كل واحد قيمته."
    ],
    [
     "<b>main is public and static.</b> static because no object is required to call it.",
     "الـ main لازم public و static، لأنها بتتنده من غير object."
    ],
    [
     "Static methods: call only static methods, access only static data, no <code>this</code> or <code>super</code>. Otherwise create an object.",
     "الـ static method بتتعامل مع static بس، وإلا اعمل object."
    ],
    [
     "From outside: <code>ClassName.member</code>. A static block runs once, when the class is loaded.",
     "من بره باسم الـ class، والـ static block مرة واحدة بس."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "final",
   "ar_h": "الـ final",
   "pts": [
    [
     "<b>Attribute:</b> constant, must be initialized, can not be modified. <code>final int x=100;</code> correct, <code>final int x;</code> error.",
     "الـ attribute قيمة ثابتة ولازم تتحدد، و <code>final int x;</code> لوحدها غلط."
    ],
    [
     "<b>Method:</b> can not be overridden, can be overloaded by final or non-final methods.",
     "الـ method مفيش override، بس overloading ينفع."
    ],
    [
     "<b>Class:</b> can not be inherited. It compiles normally.",
     "الـ class مينفعش يتورث، بس هو نفسه سليم."
    ],
    [
     "abstract and final together are illegal for a class.",
     "الـ abstract والـ final مع بعض مرفوضين."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "Overriding rules",
   "ar_h": "قواعد الـ overriding",
   "pts": [
    [
     "<span class=\"ltr\">private → default → protected → public</span>: the same or wider, never narrower.",
     "الابن نفس المستوى أو أوسع، ومفيش تضييق."
    ],
    [
     "private: by all four. default: by 3. protected: by 2. public: by public only.",
     "الـ private بالأربعة، والـ default بتلاتة، والـ protected باتنين، والـ public بنفسها بس."
    ],
    [
     "Example: all ways to override <code>protected void printData( )</code>: <code>protected void printData( ) { }</code> and <code>public void printData( ) { }</code>.",
     "مثال: الـ protected ليها طريقتين بس، protected و public."
    ],
    [
     "static by static only, non static by non static only. In <b>overloading</b> they may be mixed.",
     "الـ static بـ static والعادية بعادية، والـ overloading مفيهوش الشرط ده."
    ],
    [
     "abstract method: no body, ends with a semicolon, lives in an abstract class, must be overridden by the child.",
     "الـ abstract method من غير جسم، والابن لازم يكتبها."
    ]
   ]
  },
  {
   "lec": 6,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Error code:</b> Person and Customer with static salary, output 25.0, 2000.0, 2000.0 (Exam 2022/23, first term; Revision sheet Essay 16). final class Employee extended by Manager, and protected overridden by private (Exam 2021/22).",
     "سؤال الأخطاء: الـ <code>salary</code> المشتركة، والـ final class اللي حد وارث منه، والـ override الأضيق."
    ],
    [
     "<code>int mine( )</code> can be overridden by all of the mentioned (Exam 2023/24, Midterm 2022/23 Form C). <code>protected void method( )</code>: by public and protected (Exam 2022/23, first term).",
     "الـ <code>int mine( )</code> بالتلاتة، والـ protected بـ public و protected."
    ],
    [
     "<code>final int x;</code> is a compilation error (Midterm 2022/23 Form C, Exam 2021/22). final attributes must be initialized: True (Exam 2022/23, first term).",
     "الـ <code>final int x;</code> غلط compilation، اتكررت."
    ],
    [
     "The class that cannot be extended is the final one (Exam 2023/24; opposite question in Exam 2022/23, second term). <code>final class Person{ }</code> compiles correctly (Exam 2022/23, second term).",
     "الـ final class مش بيتورث، لكنه بيعمل compile عادي."
    ],
    [
     "static methods overridden by static or non-static: False (Exam 2024/25; Exam 2022/23, second term). final methods overridden by final only: False (Exam 2023/24). final methods can be overloaded: True (Exam 2022/23, second term).",
     "الـ static بـ static بس، والـ final مفيش override خالص بس overloading ينفع."
    ],
    [
     "main must be public and static (Midterm 2023/24, Forms A and B). It is static because no object is required (Exam 2022/23 both terms, Exam 2021/22). static is not a modifier for a class (Exam 2021/22). void is not a modifier of main (Midterm 2022/23 Form C).",
     "الـ main لازم public و static لأنها من غير object، والـ void مش modifier."
    ],
    [
     "public can be overridden only by public: True (Exam 2023/24, Revision sheet).",
     "الـ public بـ public بس، والجملة صح."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Interfaces",
   "ar_h": "الـ interface",
   "pts": [
    [
     "<b>Interface</b> = a blueprint of a class. It contains functions with <b>no body</b>. It is usually used in event handling. Example: ActionListener with actionPerformed.",
     "الـ interface تصميم لـ class، فيه functions من غير body، وغالبا للـ event handling."
    ],
    [
     "A class uses it with <b>implements</b> and must <b>override ALL its methods</b>. One missing method = compile error.",
     "بنستخدمه بـ implements، ولازم override لكل الـ methods مش المحتاجين بس."
    ],
    [
     "Added by the compiler: methods are <b>public abstract</b>; fields are <b>public static final</b>. So write <code>public</code> before the method in your class.",
     "الـ methods بتبقى public abstract، والـ fields بتبقى public static final. متنساش تكتب public في الـ class."
    ],
    [
     "3 reasons to use it: fully abstraction, multiple inheritance, loose coupling. An empty interface is a <b>marker</b> interface (Serializable).",
     "تلات أسباب لاستخدامه، والـ interface الفاضي اسمه marker."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Types of inheritance",
   "ar_h": "أنواع الـ inheritance",
   "pts": [
    [
     "<b>Single:</b> the class extends only one class: <code>class Test extends Parent</code>",
     "الـ single يعني extends لـ class واحد بس."
    ],
    [
     "<b>Multiple:</b> extends only one class <b>and implements</b> interfaces: <code>class Test extends Parent implements ActionListener</code>",
     "الـ multiple يعني extends لـ class واحد، ومعاه implements لـ interface أو أكتر."
    ],
    [
     "<code>class Test extends Frame, Parent</code> is an <b>error</b>. With interfaces it is possible because there is <b>no ambiguity</b>: the class writes the body itself.",
     "مينفعش اتنين classes بعد extends. مع الـ interfaces ينفع لأن مفيش لخبطة، الكود بيتكتب مرة واحدة."
    ],
    [
     "class to class: extends. interface to interface: extends. class to interface: <b>implements</b>.",
     "نفس النوع extends، والـ class مع الـ interface كلمته implements."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Abstract classes",
   "ar_h": "الـ abstract class",
   "pts": [
    [
     "<b>Abstract class</b>: keyword abstract, <b>cannot be instantiated</b>, but has fields, methods and constructors. A reference of its type is allowed.",
     "مينفعش تعمل منه object، بس فيه constructor و methods عادي، والـ reference منه مسموح."
    ],
    [
     "<b>Abstract method</b>: signature + semicolon, no braces: <code>abstract double area( );</code>",
     "الـ abstract method سطر وآخره semicolon من غير أقواس."
    ],
    [
     "Two results: the class must be abstract; a child must override the method or be abstract too.",
     "نتيجتين: الـ class يبقى abstract، والابن يعمل override أو يبقى abstract."
    ],
    [
     "Example: <code>Figure f = new Triangle(10, 8);</code> then <code>f.area( )</code> runs the Triangle version: 10 * 8 / 2 = <b>40.0</b>.",
     "مثال: الـ reference نوعه Figure بس الـ object مثلث، فالمساحة 40.0."
    ],
    [
     "Versus interface: partial abstraction (0 to 100%) against full (100%); only the abstract class has a constructor and non-abstract methods; only the interface supports multiple inheritance.",
     "الفرق: الـ abstract class تجريده جزئي وفيه constructor، والـ interface تجريده كامل وبيدعم الـ multiple inheritance."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "Events and the 3 steps",
   "ar_h": "الـ event والتلات خطوات",
   "pts": [
    [
     "<b>Event</b> = an action done by the user which needs a response from the running application: mouse click, double click, right click, keyboard stroke, screen swipe.",
     "الـ event فعل من المستخدم محتاج رد من البرنامج، زي ضغطة ماوس أو زرار كيبورد."
    ],
    [
     "<b>(1)</b> Implement the interface: <code>class Test extends Frame implements ActionListener</code>",
     "الخطوة الأولى: implements للـ interface المناسب."
    ],
    [
     "<b>(2)</b> Override ALL its methods: <code>public void actionPerformed(ActionEvent e) { }</code>",
     "الخطوة التانية: override لكل الـ methods اللي فيه."
    ],
    [
     "<b>(3)</b> Add the listener: <code>button1.addActionListener(this);</code>",
     "الخطوة التالتة: ضيف الـ listener على الزرار."
    ],
    [
     "<code>actionPerformed</code> is called <b>automatically</b>. Never call it in main.",
     "الـ method دي بتتنادى لوحدها، متناديهاش في الـ main."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "GUI methods",
   "ar_h": "الـ methods بتاعة الـ GUI",
   "pts": [
    [
     "<code>setVisible(true/false)</code> shows or hides the frame. <code>setBounds(x, y, width, height)</code> gives its place and dimensions.",
     "الـ setVisible تظهر أو تخفي، والـ setBounds مكان وأبعاد."
    ],
    [
     "<code>getSource( )</code> tells which button was pressed: <code>if(ae.getSource( )==b1)</code>. <code>getActionCommand( )</code> gives its command text.",
     "الـ getSource بتقولك أنهي زرار اتضغط، والـ getActionCommand بترجع الكلمة بتاعته."
    ],
    [
     "Registering = <b>add + interface name</b>: addActionListener, addWindowListener, addMouseListener.",
     "التسجيل كلمة add وبعدها اسم الـ interface كامل."
    ],
    [
     "Book: JButton in a <b>JPanel</b> in the ContentPane of a <b>JFrame</b>. WindowListener has <b>7</b> methods; windowClosing calls System.exit(0), the other six are empty stubs.",
     "من الكتاب: زرار جوه panel جوه frame. والـ WindowListener فيه 7 methods لازم كلهم يتكتبوا."
    ],
    [
     "JCheckBox: two states, listener ActionListener, state read with <code>isSelected( )</code>.",
     "الـ checkbox حالتين، والـ listener بتاعه ActionListener، والحالة بنعرفها بـ isSelected."
    ]
   ]
  },
  {
   "lec": 7,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "<b>Essay, 5 to 7 marks:</b> what is an event, and the steps with a code line for each (Exam 2023/24, Exam 2022/23 First Term, Revision sheet).",
     "مقالي على الـ event والخطوات مع سطر كود لكل خطوة. اكتب التعريف والأمثلة والتلات سطور."
    ],
    [
     "<b>Essay, 6 to 7 marks:</b> types of inheritance with examples (Exam 2024/25, Exam 2022/23 Second Term).",
     "مقالي على أنواع الـ inheritance، single و multiple، بمثال لكل نوع."
    ],
    [
     "<b>All methods must be overridden</b>, not only the needed ones (Exam 2024/25, 2023/24, 2022/23 both terms).",
     "سؤال \"كل الـ methods ولا المحتاجين بس؟\" جه في 4 امتحانات، والإجابة الكل و override."
    ],
    [
     "<b>implements, not extends</b>, for ActionListener; an interface gives multiple inheritance (Exam 2024/25, 2023/24, 2022/23 First Term, 2021/22).",
     "الـ ActionListener مع implements، والـ interface للـ multiple inheritance."
    ],
    [
     "<b>actionPerformed</b> runs automatically and is not called by the programmer (Exam 2024/25, 2023/24, 2022/23 Second Term).",
     "الـ actionPerformed بتشتغل لوحدها، ومبتتنادش في الـ main."
    ],
    [
     "<b>Which method...</b> setVisible (Exam 2024/25), setBounds (Exam 2023/24), getSource and addMouseListener (Exam 2022/23 Second Term).",
     "أسئلة أسامي الـ methods: احفظ الأربعة دول حرف حرف."
    ],
    [
     "<b>The word for a mouse click or button press</b> is event (Exam 2024/25, 2021/22).",
     "أي فعل من المستخدم زي ضغطة الماوس اسمه event."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "UML and the order",
   "ar_h": "الـ UML والترتيب",
   "pts": [
    [
     "UML = Unified Modelling Language: represents an object oriented software from the preliminary design till the coding.",
     "لغة رسم موحدة بتمثل البرنامج من التصميم المبدئي لحد الكود."
    ],
    [
     "Order: use case diagram, use case scenario, activity, sequence, communication, class. The order <b>is</b> important.",
     "الترتيب: use case وبعده الـ scenario وبعده activity وبعده sequence وبعده communication وآخرهم class. والترتيب <b>مهم</b>."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Use case diagram",
   "ar_h": "الـ use case diagram",
   "pts": [
    [
     "Defines <b>what to do without how</b> and the <b>external actors</b>.",
     "بيحدد إيه من غير إزاي، والـ external actors."
    ],
    [
     "Actor = stick figure outside the box. Case = oval inside the box. Plain lines, no arrows.",
     "الـ actor بره المستطيل، والـ case شكل بيضاوي جواه، والخطوط من غير أسهم."
    ],
    [
     "Method: nouns that act = actors; verbs = ovals; a shared case = one oval with two lines; \"through / from X\" = X is another actor on that oval.",
     "الطريقة: الأسماء اللي بتعمل حاجة actors، والأفعال ovals، والمشترك oval واحد بخطين، وكلمة through أو from معناها actor تاني."
    ],
    [
     "Short example: \"A guest books a room; a receptionist books a room and prints a report\" → 2 actors, 2 ovals (Book room, Print report), 3 lines.",
     "مثال قصير: الضيف يحجز أوضة، والموظف يحجز ويطبع تقرير، يبقى 2 actors واتنين ovals و 3 خطوط."
    ],
    [
     "ATM: Customer 4 cases, ATM Technician 2 cases, Bank all 6. Total 12 lines.",
     "في الـ ATM العميل 4 والفني 2 والبنك 6، المجموع 12 خط."
    ],
    [
     "&lt;&lt;include&gt;&gt; = always uses, arrow to the included case. &lt;&lt;extend&gt;&gt; = adds to, arrow to the extended case. Both dashed.",
     "الـ include بتستخدم دايمًا، والـ extend بتزود. السهمين متقطعين."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Use case scenario",
   "ar_h": "الـ use case scenario",
   "pts": [
    [
     "The detailed written steps of <b>one</b> case, in <b>3 areas</b>: header, steps performed, footer.",
     "خطوات case واحدة بالتفصيل في 3 أجزاء: header وخطوات و footer."
    ],
    [
     "Header: name, ID, area, actor, description, triggering event, trigger type.",
     "الـ header فيه الاسم والرقم والـ area والـ actor والوصف والـ event ونوعه."
    ],
    [
     "Footer: preconditions, postconditions, assumptions, requirements met, outstanding issues, priority, risk.",
     "الـ footer فيه الشروط قبل وبعد والافتراضات والأسئلة والـ priority والـ risk."
    ],
    [
     "Actor and area: <b>can</b> be the same, but not <b>must</b>. Example: area Student System, actor Student.",
     "الـ actor والـ area <b>ممكن</b> يبقوا زي بعض، بس مش <b>لازم</b>. خد بالك من الكلمة."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "Activity diagram",
   "ar_h": "الـ activity diagram",
   "pts": [
    [
     "Shows the sequence of activities (sequential and parallel) and the decisions.",
     "بيوضح تسلسل الأنشطة، ورا بعض أو مع بعض، والقرارات."
    ],
    [
     "3 benefits: locations of possible errors and how to handle them; participants and responsibilities; functions of each participant to be implemented in code.",
     "تلات فوايد: أماكن الأخطاء وحلها، والمشاركين ومسؤولياتهم، ووظايف كل مشارك للكود."
    ],
    [
     "Start = black circle. Process = rounded rectangle. Decision = diamond with [guards]. End = black circle inside a circle. Bar = fork or join (the slide calls it Database).",
     "البداية دايرة سودا، والـ process مستطيل مدور، والقرار معين، والنهاية دايرة جوه دايرة، والشريط fork أو join والسلايد مسمياه Database."
    ],
    [
     "Lanes = one vertical column for each participant. ATM: Account Holder, ATM, Bank Server.",
     "كل مشارك له عمود. في الـ ATM: صاحب الحساب والـ ATM وسيرفر البنك."
    ],
    [
     "Short example: \"check stock; if available, sell; if not, apologise\" → one diamond, guards [Available] and [Not available], both paths reach End.",
     "مثال قصير: نشوف المخزن، لو موجود نبيع ولو لأ نعتذر، يبقى معين واحد وشرطين والطريقين بيوصلوا للنهاية."
    ]
   ]
  },
  {
   "lec": 8,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Draw the use case diagram from a story, 5 to 7 marks, in <b>all 5 finals</b>: online shopping (Exam 2024/25 and 2022/23 First Term), library system (Exam 2023/24 and 2021/22), student attendance (Exam 2022/23 Second Term).",
     "رسم الـ use case diagram من قصة جه في <b>الـ 5 finals</b>: التسوق أونلاين مرتين، والمكتبة مرتين، وحضور الطلبة مرة."
    ],
    [
     "\"What does a use case diagram generally describe?\" (Exam 2024/25 and 2022/23 First Term; the same fact as MCQ in 2022/23 Second Term and 2021/22).",
     "بيسألوا كمان الرسمة بتوصف إيه عمومًا، والإجابة إيه من غير إزاي والـ external actors."
    ],
    [
     "Scenario: the area with pre- and post-conditions is the footer (Exam 2024/25); the detailed steps of each case (Exam 2023/24); its three areas (Exam 2021/22).",
     "الـ scenario: الـ footer فيه الشروط (24/25)، وخطوات كل case (23/24)، والتلات أجزاء (21/22)."
    ],
    [
     "Actor and area: <b>can</b> be the same, True (Exam 2024/25); <b>must</b> be the same, False (Exam 2023/24 and 2022/23 First Term).",
     "جملة الـ actor والـ area: مع can صح، ومع must غلط، وجت 3 مرات."
    ],
    [
     "Activity diagram: participants and functions (Exam 2024/25); lanes, True (Exam 2022/23 both terms); its benefits as an essay (Exam 2023/24).",
     "الـ activity: المشاركين ووظايفهم (24/25)، والأعمدة صح (22/23)، والفوايد التلاتة سؤال مقالي (23/24)."
    ],
    [
     "\"The order of UML diagrams is not important\": False (Exam 2022/23 First Term and 2021/22).",
     "جملة إن الترتيب مش مهم غلط، وجت مرتين."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Sequence diagram",
   "ar_h": "الـ sequence diagram",
   "pts": [
    [
     "A succession of interactions between classes or object instances <b>over time</b>; illustrates the processing described in use case scenarios.",
     "تتابع التعامل بين الـ objects <b>مع الوقت</b>، وبيوضح شغل الـ scenario."
    ],
    [
     "Box, dashed lifeline, activation bar, arrows from top to bottom, X at the end.",
     "مربع، وخط متقطع، ومستطيل رفيع، وأسهم من فوق لتحت، و X في الآخر."
    ],
    [
     "The message is a method of the class that <b>receives</b> it.",
     "الرسالة method عند اللي <b>بيستقبلها</b>."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Communication diagram and the transformation",
   "ar_h": "الـ communication والتحويل",
   "pts": [
    [
     "A <b>simplified version of the sequence diagram</b>: objects, links, <b>numbered</b> messages. No lifelines, no X.",
     "نسخة مبسطة من الـ sequence: مربعات وخطوط ورسايل <b>مرقمة</b>، من غير lifelines ولا X."
    ],
    [
     "Sequence to communication: number from top to bottom, draw each object once, one link per pair that talks, write number: name( ) with its arrow.",
     "للتحويل: رقّم من فوق لتحت، كل object مرة واحدة، خط لكل اتنين بيكلموا بعض، والرقم والاسم والسهم."
    ],
    [
     "Communication to sequence: sender of 1 at the left, lifelines, arrows in the order of the numbers, bars and X.",
     "العكس: اللي بعت 1 على الشمال، وبعدين الأسهم بترتيب الأرقام، والـ X في الآخر."
    ],
    [
     "Short example: a( ) X to Y, b( ) Y to Z, c( ) Z to Y → 2 links: X and Y (1), Y and Z (2, 3).",
     "مثال قصير: 3 رسايل بين X و Y و Z يدوا خطين، الأول عليه 1 والتاني عليه 2 و 3."
    ],
    [
     "Check: the same number of messages before and after.",
     "راجع إن عدد الرسايل واحد قبل وبعد."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "Class diagram",
   "ar_h": "الـ class diagram",
   "pts": [
    [
     "Static features and relationships, no particular processing. Three parts: name, attributes, methods.",
     "الثابت والعلاقات من غير processing. تلات أجزاء: الاسم والـ attributes والـ methods."
    ],
    [
     "Signs: + public, - private, # protected, <b>nothing</b> for default.",
     "العلامات: <code>+</code> للـ public و <code>-</code> للـ private و <code>#</code> للـ protected، والـ default من غير."
    ],
    [
     "Attribute: <code>+ age : double</code>. Method as in the sheet: <code># void printData( )</code>.",
     "الـ attribute اسمه وبعده نوعه، والـ method نوعها قبل اسمها زي الشيت."
    ],
    [
     "Short example: <code>private String name;</code> → <code>- name : String</code>.",
     "مثال قصير: attribute نوعه private بيتكتب بعلامة سالب وبعدها الاسم والنوع."
    ],
    [
     "extends → triangle: at the child in the lecture and the sheet, at the parent in standard UML ‡. Write Parent and Child. No extends → no triangle.",
     "الـ <code>extends</code> مثلث: عند الـ child في المحاضرة والشيت، وعند الـ parent في القياسي ‡. ومن غيرها مفيش مثلث."
    ],
    [
     "Empty diamond = aggregation (weak). Filled diamond = composition (strong). The diamond is at the whole.",
     "المعين الفاضي aggregation ضعيفة، والمليان composition قوية، ومكانه عند الكل."
    ]
   ]
  },
  {
   "lec": 9,
   "h": "What the doctors ask",
   "ar_h": "الدكاترة بيسألوا في إيه",
   "pts": [
    [
     "Sequence to communication: library counter (Exam 2024/25), manager, employee and order (Exam 2023/24), login (Exam 2022/23 Second Term), customer, waiter and chef (Exam 2021/22).",
     "تحويل sequence لـ communication جه في 4 finals: مكتبة، وموظف و order، و login، ومطعم."
    ],
    [
     "Communication to sequence: the event request, the same as the sheet (Exam 2022/23 First Term).",
     "العكس جه مرة في 22/23 ترم أول، وهو نفس سؤال الشيت."
    ],
    [
     "The class diagram of the corrected code (Exam 2024/25, 2023/24 and 2022/23 both terms). With extends in three of them; Person and Customer of the First Term have no inheritance.",
     "الـ class diagram للكود بعد التصليح جه في 4 finals. في تلاتة منهم فيه وراثة، والرابع Person و Customer من غير وراثة."
    ],
    [
     "The class diagram of your own code, Shapes with its child 3DShape: # method and - volume (Exam 2021/22).",
     "رسم الـ class diagram لكود بتكتبه إنت: Shapes والـ child بتاعها (21/22)."
    ],
    [
     "The signs + and #, True or False: True (Exam 2024/25 and 2021/22).",
     "جملة العلامات <code>+</code> و <code>#</code> صح، وجت مرتين."
    ]
   ]
  }
 ]
};
