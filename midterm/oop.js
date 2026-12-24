// Midterm scope and exam-focused summary for oop: English and Egyptian Arabic per point. Merged by build.mjs.
window.MIDTERM = window.MIDTERM || {};
MIDTERM.oop = {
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
  }
 ]
};
